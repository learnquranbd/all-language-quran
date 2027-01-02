/**
 * Tadabbur long-form articles — surah 50.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "50:1": {
    "sections": [
      {
        "h": {
          "en": "Three Words at the Threshold",
          "bn": "শুরুর দরজায় তিন শব্দ"
        },
        "p": [
          {
            "en": "Surah Qaf opens with three Arabic words: Qaf, wa-l-Qur'ani l-majid, Qaf, and by the glorious Qur'an. A single letter stands alone, and then comes an oath whose object is the Book itself. Nothing in the verse names what is being sworn to; that is left to the verses that follow, and the commentators differ over where it lands. The next verse, 50:2, turns at once to the deniers' surprise that a warner had come to them from among themselves.",
            "bn": "সূরা ক্বাফ শুরু হয় আরবি তিনটি শব্দে: ক্বাফ, ওয়াল কুরআনিল মাজীদ। অর্থাৎ ক্বাফ, আর মহিমান্বিত কুরআনের শপথ। প্রথমে একটি হরফ একা দাঁড়িয়ে, তারপর শপথ, আর শপথ করা হচ্ছে কিতাবটিরই নামে। কোন কথার উপর শপথ, আয়াত নিজে তা বলে না। সে ভার পরের আয়াতগুলোর, আর জবাবটা ঠিক কোথায়, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। পরের আয়াত ৫০:২ সঙ্গে সঙ্গে চলে যায় অস্বীকারকারীদের বিস্ময়ে: তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছেন!"
          },
          {
            "en": "Al-Qurtubi begins with the surah's setting. It is Makki in its entirety in the view of al-Hasan, 'Ata', 'Ikrima and Jabir, while Ibn 'Abbas (RA) and Qatada except one verse, 50:38, on the creation of the heavens and the earth. He also records how the letter was voiced: most readers gave it a silent final letter, and a few gave it a kasra, a fatha or a damma instead. Ibn Kathir and al-Baghawi simply call the surah Makki.",
            "bn": "কুরতুবী শুরু করেন সূরাটির পরিচয় দিয়ে। হাসান, আতা, ইকরিমা ও জাবিরের মতে পুরো সূরাই মক্কী। ইবন আব্বাস (রাঃ) ও কাতাদা একটি আয়াত বাদ রাখেন: ৫০:৩৮, আসমান-জমিন সৃষ্টির আয়াত। হরফটি কীভাবে উচ্চারিত হয়েছে, সে খবরও তিনি দেন। অধিকাংশ কারী শেষ হরফে সাকিন দিয়ে পড়েছেন, আর অল্প কয়েকজন পড়েছেন যের, যবর বা পেশ দিয়ে। ইবন কাসীর আর বাগাভী শুধু বলেন, সূরাটি মক্কী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter, or a Name",
          "bn": "হরফ, নাকি নাম"
        },
        "p": [
          {
            "en": "What Qaf means is the first open question, and the commentators kept it open. Ibn Kathir says it is one of the letters of the alphabet that begin certain surahs, like Sad, Nun and Alif Lam Mim, as Mujahid and others said, and he calls this what is established from Mujahid. The Muyassar simply sends the reader back to what it said on the separated letters at the start of al-Baqara. On this reading Qaf stands in the row of the other opening letters, and is explained where they are explained.",
            "bn": "ক্বাফ মানে কী, এটাই প্রথম খোলা প্রশ্ন, আর তাফসীরকারেরা প্রশ্নটা খোলাই রেখেছেন। ইবন কাসীর বলেন, এটি বর্ণমালার সেসব হরফের একটি, যা দিয়ে কিছু সূরা শুরু হয়, যেমন সোয়াদ, নূন, আলিফ লাম মীম। মুজাহিদ ও অন্যরা এ কথা বলেছেন, আর ইবন কাসীরের ভাষায় মুজাহিদ থেকে প্রমাণিত মত এটিই। মুয়াসসার সরাসরি পাঠককে পাঠিয়ে দেয় সূরা বাকারার শুরুতে, যেখানে বিচ্ছিন্ন হরফ নিয়ে কথা হয়েছে। এ মতে ক্বাফ শুরুর অন্য হরফগুলোর সারিতেই দাঁড়িয়ে, আর সেগুলোর ব্যাখ্যা যেখানে, এর ব্যাখ্যাও সেখানে।"
          },
          {
            "en": "Others read the letter as a name. At-Tabari reports, through 'Ali from Ibn 'Abbas (RA), that Qaf, Nun and letters like them are an oath Allah swore, and a name among His names. Qatada, in at-Tabari, called it a name of the Qur'an, and al-Qurtubi gives that view from Ibn 'Abbas as well. Al-Baghawi adds, with it is said, that it is a name of the surah, and al-Qurtubi quotes ash-Sha'bi: the opening of the surah. Al-Qurazi took it as the first letter of His names: Qadir, Qahir, Qarib, Qadi and Qabid, in al-Qurtubi's list.",
            "bn": "অন্যরা হরফটিকে নাম হিসেবে পড়েছেন। তাবারী আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ক্বাফ, নূন আর এ ধরনের হরফ আল্লাহর করা শপথ, আর এটি তাঁর নামগুলোর একটি। তাবারীতে কাতাদা বলেছেন, এটি কুরআনের একটি নাম, আর কুরতুবী এ মত ইবন আব্বাস (রাঃ) থেকেও আনেন। বাগাভী 'বলা হয়' বলে যোগ করেন, এটি সূরার নাম। কুরতুবী শা'বী থেকে আনেন: সূরার সূচনা। আর কুরাযী একে ধরেছেন আল্লাহর নামগুলোর প্রথম হরফ হিসেবে। কুরতুবীর তালিকায় নামগুলো হলো কাদীর, কাহির, কারীব, কাদী ও কাবিদ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Standing for a Sentence",
          "bn": "একটি হরফে গোটা বাক্য"
        },
        "p": [
          {
            "en": "A further reading treats Qaf as the first letter of a sentence left unsaid. Az-Zajjaj, in al-Qurtubi, glossed it as qudiya al-amr, the matter has been decreed, just as Ha Mim was glossed as humma al-amr. At-Tabari gives the same idea from some Kufan grammarians, qada wallahi, and al-Qurtubi names al-Farra'. Both cite a line of verse: I said to her, stop for us; she said, qaf, meaning, I have stopped. A single letter did the work of a whole word, and al-Qurtubi's text calls this a good approach.",
            "bn": "আরেকটি মতে ক্বাফ না-বলা একটি বাক্যের প্রথম হরফ। কুরতুবীর বর্ণনায় যাজ্জাজ এর অর্থ করেছেন 'কুদিয়াল আমর', বিষয়টির ফয়সালা হয়ে গেছে, ঠিক যেমন হা-মীমের অর্থ করা হয়েছে 'হুম্মাল আমর'। একই কথা তাবারী আনেন কূফার কিছু ব্যাকরণবিদ থেকে, 'কাদা ওয়াল্লাহ', আর কুরতুবী নাম বলেন ফাররার। দুজনেই কবিতার একটি চরণ উদ্ধৃত করেন: আমি তাকে বললাম, আমাদের জন্য থামো; সে বলল, ক্বাফ। অর্থাৎ, আমি থেমেছি। একটিমাত্র হরফ পুরো শব্দের কাজ করেছে। কুরতুবীর পাঠে একে বলা হয়েছে উত্তম ব্যাখ্যা।"
          },
          {
            "en": "Ibn Kathir is not persuaded. He records the reading, the matter has been decreed, by Allah, with the same line of verse, and then writes that it needs examination: words are dropped from speech only when something points to them, and from where, he asks, would anyone understand this from the mention of a single letter? Al-Qurtubi and at-Tabari keep the view without raising that objection. The disagreement is about method as much as meaning, and it stays a disagreement here.",
            "bn": "ইবন কাসীর এ ব্যাখ্যায় সন্তুষ্ট নন। একই কবিতার চরণসহ তিনি মতটি উল্লেখ করেন, 'কুদিয়াল আমরু ওয়াল্লাহ', তারপর লেখেন, এ ব্যাখ্যা প্রশ্নসাপেক্ষ। কথার কোনো অংশ বাদ দেওয়া চলে তখনই, যখন বাদ পড়া অংশের দিকে কোনো ইঙ্গিত থাকে। তাঁর প্রশ্ন: কেবল একটি হরফ উচ্চারণ করলে এ অর্থ কোথা থেকে বোঝা যাবে? কুরতুবী আর তাবারী এ আপত্তি তোলেন না, মতটি রেখে দেন। মতভেদটা যতটা অর্থ নিয়ে, ততটাই পদ্ধতি নিয়ে, আর এখানে তা মতভেদ হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mountain at the World's Edge",
          "bn": "পৃথিবী-ঘেরা পাহাড়ের বর্ণনা"
        },
        "p": [
          {
            "en": "Some early reports made Qaf the name of a mountain encircling the earth. Al-Qurtubi gives this from Ibn Zayd, 'Ikrima and ad-Dahhak, and says Abu l-Jawza' reported it from Ibn 'Abbas (RA); al-Baghawi gives it from 'Ikrima and ad-Dahhak, and at-Tabari mentions it under others said, with no name. Al-Farra', in both at-Tabari and al-Qurtubi, raised a point of grammar against it: if Qaf were the name of a mountain, it would show a case ending, since it would then be a noun and not a spelled-out letter.",
            "bn": "প্রথম যুগের কিছু বর্ণনায় ক্বাফকে বলা হয়েছে পৃথিবী ঘিরে থাকা এক পাহাড়ের নাম। কুরতুবী এ মত আনেন ইবন যায়দ, ইকরিমা ও দাহহাক থেকে, আর বলেন, আবুল জাওযা এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন। বাগাভী আনেন ইকরিমা ও দাহহাক থেকে। তাবারী কারও নাম না নিয়ে 'অন্যরা বলেছেন' বলে উল্লেখ করেন। তাবারী আর কুরতুবী দুজনের কিতাবেই ফাররা এর বিরুদ্ধে ব্যাকরণের যুক্তি তোলেন: ক্বাফ যদি কোনো পাহাড়ের নাম হতো, তবে শব্দটির শেষে বিভক্তির চিহ্ন দেখা যেত। কারণ তখন এটি হতো বিশেষ্য, বানান করে পড়া হরফ নয়।"
          },
          {
            "en": "Ibn Kathir's verdict is the sharpest. The mountain report, he says, seems, and Allah knows best, to be among the tales of the Children of Israel that some people took from them; narrating from them was allowed only in what reason can accept. Ibn Abi Hatim's longer report from Ibn 'Abbas he calls strange, its chain not sound and broken. The established reports, he adds, point elsewhere. This is a judgement on the reliability of a report. It licenses nothing against any Jewish or Christian person or community living today.",
            "bn": "সবচেয়ে কড়া রায় ইবন কাসীরের। তাঁর মতে, আল্লাহই ভালো জানেন, পাহাড়ের এ বর্ণনা সম্ভবত বনী ইসরাঈলের সেসব কাহিনির একটি, যা কিছু মানুষ তাদের কাছ থেকে নিয়েছে। তাদের থেকে বর্ণনার অনুমতি ছিল কেবল সেসব বিষয়ে, যা বুদ্ধি মেনে নিতে পারে। ইবন আব্বাস (রাঃ) থেকে ইবন আবী হাতিমের দীর্ঘ বর্ণনাটিকে তিনি বলেন গরীব, যার সনদ সহীহ নয়, বরং বিচ্ছিন্ন। তিনি যোগ করেন, প্রমাণিত বর্ণনাগুলো অন্য দিকে ইঙ্গিত করে। এটি একটি বর্ণনার নির্ভরযোগ্যতা নিয়ে রায়। আজকের কোনো ইহুদি বা খ্রিস্টান মানুষ বা সম্প্রদায়ের বিরুদ্ধে এখান থেকে কিছুই টানার অনুমতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorious in Worth, Not Count",
          "bn": "গুণে মহান, গণনায় নয়"
        },
        "p": [
          {
            "en": "Then the oath: wa-l-Qur'ani l-majid. At-Tabari glosses majid with a single word, al-karim, the noble, and supports it with Sa'id ibn Jubayr, who glossed it so. Al-Qurtubi's first gloss is rafi' al-qadr, lofty in rank, and he gives al-karim from al-Hasan. Al-Baghawi joins two senses: noble and honoured with Allah, and of much good. The Muyassar says Allah swore by the noble Qur'an, possessor of glory and honour. Ibn Kathir has the noble, the mighty, and sets beside it 41:42: falsehood cannot approach it from before it or from behind it.",
            "bn": "তারপর শপথ: ওয়াল কুরআনিল মাজীদ। তাবারী মাজীদের অর্থ করেন এক শব্দে, আল-কারীম, সম্মানিত, আর সমর্থনে আনেন সাঈদ ইবন জুবাইরকে, যিনি একই অর্থ করেছেন। কুরতুবীর প্রথম অর্থ 'রাফীউল কদর', মর্যাদায় উঁচু। হাসান থেকে তিনি আনেন 'কারীম'। বাগাভী দুটি অর্থ মিলিয়ে বলেন: সম্মানিত, আল্লাহর কাছে মর্যাদাবান, আর অঢেল কল্যাণে ভরা। মুয়াসসার বলে, আল্লাহ শপথ করেছেন সম্মানিত কুরআনের, যা গৌরব আর মর্যাদার অধিকারী। ইবন কাসীর বলেন সম্মানিত, মহান, আর পাশে রাখেন ৪১:৪২: বাতিল এর কাছে আসতে পারে না, সামনে থেকেও না, পেছন থেকেও না।"
          },
          {
            "en": "Al-Qurtubi records a third sense: much, but much in worth and standing, not in number, as one says that someone counts for much in people's hearts. Ibn Bahr explains it from a proverb of the Arabs: in every tree there is fire, and the markh and the 'afar have the most. The proverb's verb, istamjada, comes from the same root as majid. These two kinds of tree took a larger share of fire than all the others. Majid, on this reading, is not about size. It names what yields more than others of the very thing it is prized for.",
            "bn": "কুরতুবী তৃতীয় একটি অর্থও আনেন: অনেক। তবে অনেক মানে মূল্য আর মর্যাদায়, সংখ্যায় নয়, যেমন বলা হয়, মানুষের মনে অমুকের অনেক দাম। ইবন বাহর এটি বোঝান আরবদের একটি প্রবাদ দিয়ে: প্রতিটি গাছেই আগুন আছে, তবে মারখ আর আফারে আছে সবচেয়ে বেশি। প্রবাদের ক্রিয়াপদ 'ইসতামজাদা' এসেছে মাজীদের একই ধাতু থেকে। এ দুটি গাছ অন্য সব গাছের চেয়ে আগুনের বেশি ভাগ পেয়েছে। এ অর্থে মাজীদ আকারের কথা নয়। যে গুণের জন্য কোনো জিনিসের কদর, সে গুণ যে অন্যদের চেয়ে বেশি দেয়, মাজীদ তারই নাম।"
          },
          {
            "en": "As-Sa'di widens the word furthest. Majid, he says, means vast and great in meanings, many-sided, rich in blessings and abundant in kindness; majd itself is the breadth and greatness of a thing's qualities. The speech most deserving of the word, he writes, is this Qur'an, which holds the knowledge of the first and the last, the most complete eloquence, the weightiest words and the widest and finest meanings. Then he draws the consequence: this calls for following it completely, yielding to it quickly, and thanking Allah for the favour of it.",
            "bn": "সা'দী শব্দটিকে সবচেয়ে প্রশস্ত করেন। তাঁর মতে মাজীদ মানে অর্থে বিস্তৃত ও মহান, বহু দিকসম্পন্ন, বরকতে ভরা, কল্যাণে অঢেল। মাজদ নিজেই হলো কোনো কিছুর গুণের ব্যাপ্তি আর মহত্ত্ব। তিনি লেখেন, এ গুণের সবচেয়ে যোগ্য কালাম এই কুরআন। এতে আছে আগের ও পরের মানুষের জ্ঞান, পূর্ণতম বাগ্মিতা, সবচেয়ে ওজনদার শব্দ, আর সবচেয়ে ব্যাপক ও সুন্দর অর্থ। তারপর তিনি ফলাফল টানেন: এ কারণেই একে পুরোপুরি মানা, দেরি না করে এর কাছে মাথা নোয়ানো, আর এ নিয়ামতের জন্য আল্লাহর শোকর আদায় করা জরুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Places for One Answer",
          "bn": "এক জবাবের সাত ঠিকানা"
        },
        "p": [
          {
            "en": "An oath in Arabic normally has an answer, the statement it guarantees, and here none is spelled out at once. At-Tabari reports that some Basran grammarians placed it in 50:4, We know what the earth takes away from them. He rejects this, because qad is not known to open an oath's answer: oaths are answered with la-, inna, ma or la, or the answer is dropped. He prefers the Kufan view that the sworn meaning lies within Qaf itself, decreed, by Allah. Al-Qurtubi keeps 50:4 in play by reading an understood la-: la-qad 'alimna.",
            "bn": "আরবিতে শপথের সাধারণত একটি জবাব থাকে, অর্থাৎ যে কথার উপর শপথ। এখানে সে জবাব সঙ্গে সঙ্গে বলা হয়নি। তাবারী জানান, বসরার কিছু ব্যাকরণবিদ জবাব ধরেছেন ৫০:৪ আয়াতে: আমি জানি, মাটি তাদের কতটুকু ক্ষয় করে। তিনি এ মত নাকচ করেন, কারণ 'কাদ' দিয়ে শপথের জবাব শুরু হওয়ার নজির জানা নেই। শপথের জবাব আসে লাম, ইন্না, মা বা লা দিয়ে, নয়তো জবাবটা উহ্য থাকে। তিনি পছন্দ করেন কূফার মতটি: শপথের বিষয় ক্বাফের ভেতরেই আছে, ফয়সালা হয়ে গেছে, আল্লাহর কসম। কুরতুবী ৫০:৪-এর মতকে টিকিয়ে রাখেন একটি উহ্য লাম ধরে নিয়ে: লাকাদ আলিমনা।"
          },
          {
            "en": "Other answers sit further along the surah. Al-Qurtubi and al-Baghawi report a different Kufan answer, 50:2, rather, they wondered. Al-Akhfash held that it is dropped, as if to say, you will surely be raised, which 50:3 points to. Ibn Kaysan placed it at 50:18, he utters no word. Muhammad ibn 'Ali at-Tirmidhi, in al-Qurtubi, placed it at 50:37, in that is a reminder. For him Qaf is an oath by Allah's power; the surah then recounts what that power brought out, from the heavens and the earth to the Garden and the Fire, and the oath falls on that reminder.",
            "bn": "অন্য মতগুলো জবাব খোঁজে সূরার আরও সামনে। কুরতুবী ও বাগাভী কূফাবাসীদের ভিন্ন একটি মত আনেন: জবাব ৫০:২, বরং তারা বিস্মিত হলো। আখফাশের মতে জবাব উহ্য, যেন বলা হয়েছে, তোমাদের অবশ্যই আবার ওঠানো হবে, আর ৫০:৩ সে দিকেই ইঙ্গিত করে। ইবন কাইসান জবাব ধরেছেন ৫০:১৮ আয়াতে: সে যে কথাই উচ্চারণ করে। কুরতুবীর বর্ণনায় মুহাম্মাদ ইবন আলী তিরমিযী জবাব ধরেছেন ৫০:৩৭ আয়াতে: এতে আছে উপদেশ। তাঁর ব্যাখ্যায় ক্বাফ আল্লাহর কুদরতের নামে শপথ। এরপর সূরাটি জানায় সে কুদরত থেকে কী কী এসেছে, আসমান-জমিন থেকে জান্নাত-জাহান্নাম পর্যন্ত, আর শপথ গিয়ে পড়ে সেই উপদেশের উপর।"
          },
          {
            "en": "Ibn Kathir also finds the 50:4 view weak, and gives his own: the answer is the content of what follows, the affirmation of prophethood and of the return, even where no answer is stated in words, as often in the Qur'an's oaths; he compares 38:1 and 38:2. The article on 50:2 takes that view further. Al-Baghawi lists seven particles that open an oath's answer, and qad is among them, with 91:9 as his example, while at-Tabari, as seen, says qad is not known there. Both positions stand side by side.",
            "bn": "৫০:৪-এর মতে ইবন কাসীরও দুর্বলতা দেখেন, আর নিজের মত দেন: জবাব হলো শপথের পরের কথার সারবস্তু, অর্থাৎ নবুওয়াত আর পুনরুত্থানের প্রতিষ্ঠা, শব্দে জবাব না থাকলেও। কুরআনের শপথে এমন প্রায়ই ঘটে, আর তিনি তুলনা টানেন ৩৮:১ ও ৩৮:২ আয়াতের সঙ্গে। ৫০:২-এর আলোচনায় এ মত আরও বিস্তারিত আছে। বাগাভী শপথের জবাব শুরু করার সাতটি অব্যয়ের তালিকা দেন, আর তাতে 'কাদ'-ও আছে, উদাহরণ ৯১:৯। অথচ তাবারী, যেমন আগে এসেছে, বলেন 'কাদ' দিয়ে জবাব শুরুর নজির নেই। দুটি মতই এখানে পাশাপাশি থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at the Two Eids",
          "bn": "দুই ঈদের তিলাওয়াত"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a hadith that explains this verse's words; the narrations concern the surah as a whole. The Friday minbar report of Umm Hisham (RA) is told in the article on 50:2. Ibn Kathir adds one from Ahmad, which he says Muslim and the four compilers of the Sunan also recorded. In Sahih Muslim, number 891: 'Umar ibn al-Khattab (RA) asked Abu Waqid al-Laythi (RA) what the Messenger of Allah ﷺ used to recite in al-Adha and al-Fitr. He said: He used to recite in them Qaf, wa-l-Qur'ani l-majid, and Iqtarabati s-sa'atu wa-nshaqqa l-qamar (our translation).",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের শব্দের ব্যাখ্যায় কোনো হাদিস যুক্ত করেনি। বর্ণনাগুলো পুরো সূরা নিয়ে। জুমার মিম্বার থেকে শোনা উম্মু হিশাম (রাঃ)-এর বর্ণনাটি ৫০:২-এর আলোচনায় আছে। ইবন কাসীর আহমাদ থেকে আরও একটি বর্ণনা আনেন, আর বলেন, মুসলিম ও সুনানের চারজন সংকলকও এটি বর্ণনা করেছেন। সহীহ মুসলিম, ৮৯১ নম্বর: উমর ইবনুল খাত্তাব (রাঃ) আবু ওয়াকিদ লাইসী (রাঃ)-কে জিজ্ঞেস করলেন, রাসূলুল্লাহ ﷺ ঈদুল আযহা ও ঈদুল ফিতরে কী তিলাওয়াত করতেন। তিনি বললেন, এ দুই ঈদে তিনি পড়তেন 'ক্বাফ, ওয়াল কুরআনিল মাজীদ' আর 'ইকতারাবাতিস সাআতু ওয়ানশাক্কাল কামার' (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Qurtubi adds a report from Jabir ibn Samura (RA) without naming a collection; it is in Sahih Muslim, number 458: \"Jabir b. Samura reported: The Apostle of Allah (ﷺ) used to recite in the morning prayer 'Qaf. By the Glorious Quran.' and his prayer afterward shortened.\" Muslim gives neither narration any further grading of his own. Ibn Kathir's reason for reciting it at such large gatherings is given with 50:2.",
            "bn": "কুরতুবী কোনো সংকলনের নাম না নিয়ে জাবির ইবন সামুরা (রাঃ)-এর একটি বর্ণনা আনেন। সেটি সহীহ মুসলিমে আছে, ৪৫৮ নম্বর: জাবির ইবন সামুরা (রাঃ) বলেন, আল্লাহর রাসূল ﷺ ফজরের নামাজে পড়তেন 'ক্বাফ, ওয়াল কুরআনিল মাজীদ', আর পরে তাঁর নামাজ হালকা হয়ে যায় (আমাদের অনুবাদ)। মুসলিম এ দুটি বর্ণনার কোনোটির আলাদা মান উল্লেখ করেননি। এমন বড় সমাবেশে এ সূরা পড়ার কারণ নিয়ে ইবন কাসীরের ব্যাখ্যা ৫০:২-এর আলোচনায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Mufassal Begins",
          "bn": "মুফাসসালের শুরু কোথায়"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with a point about its place. On the correct view, he says, Qaf is the first surah of the Mufassal, the final section in the Companions' division of the Qur'an. It has also been said that the Mufassal begins at al-Hujurat. The claim, common among ordinary people, that it begins at 'Amma has no basis, he says, and no recognised scholar held it as far as he knows. His proof is a narration from Aws ibn Hudhayfa (RA), which he cites from Abu Dawud, Ibn Majah and Ahmad.",
            "bn": "ইবন কাসীর সূরার শুরুতে এর অবস্থান নিয়ে একটি কথা বলেন। তাঁর মতে সঠিক কথা হলো, ক্বাফ মুফাসসালের প্রথম সূরা। মুফাসসাল হলো সাহাবিদের করা কুরআনের ভাগগুলোর শেষ ভাগ। এ কথাও বলা হয়েছে যে মুফাসসাল শুরু হয় সূরা হুজুরাত থেকে। আর সাধারণ মানুষের মধ্যে প্রচলিত কথা, এটি 'আম্মা থেকে শুরু, তিনি বলেন, তার কোনো ভিত্তি নেই, আর তাঁর জানামতে নির্ভরযোগ্য কোনো আলেম তা বলেননি। প্রমাণ হিসেবে তিনি আনেন আওস ইবন হুযাইফা (রাঃ)-এর একটি বর্ণনা, যা তিনি আবু দাউদ, ইবন মাজাহ ও আহমাদ থেকে উদ্ধৃত করেন।"
          },
          {
            "en": "In it Aws asked the Companions how they divided the Qur'an into portions, and they answered, in the Arabic: three, five, seven, nine, eleven, thirteen, and the Mufassal on its own (our translation). Counting from al-Baqara, Ibn Kathir shows, those groups take 48 surahs and end at al-Hujurat, so the next, Qaf, opens the Mufassal. The narration is in Abu Dawud, number 1393, and Ibn Majah, number 1345; neither collector grades it there.",
            "bn": "সে বর্ণনায় আওস সাহাবিদের জিজ্ঞেস করেন, তাঁরা কুরআনকে কীভাবে ভাগ করে পড়েন। আরবি পাঠে তাঁদের জবাব: ৩, ৫, ৭, ৯, ১১, ১৩টি সূরার ভাগ, আর মুফাসসাল আলাদা এক ভাগ (আমাদের অনুবাদ)। ইবন কাসীর হিসাব করে দেখান, বাকারা থেকে গুনলে এ ভাগগুলোতে পড়ে ৪৮টি সূরা, শেষ হয় হুজুরাতে। তাই পরের সূরা ক্বাফ দিয়েই মুফাসসালের শুরু। বর্ণনাটি আবু দাউদে ১৩৯৩ নম্বরে আর ইবন মাজাহতে ১৩৪৫ নম্বরে আছে। সেখানে কোনো সংকলকই এর মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the First Argument",
          "bn": "প্রথম যুক্তির আগে"
        },
        "p": [
          {
            "en": "The surah will soon argue from the sky and the earth, from rain and gardens, and from the nations that came before. But it begins with a letter whose meaning the scholars never settled and an oath by the Book itself. Whatever one makes of Qaf, the reader is not asked to master it before listening. The commentators kept their readings side by side, named who said what, and turned away the reports they could not trust. That too is a small lesson in how to hold what is not yet clear.",
            "bn": "সূরাটি একটু পরেই যুক্তি দেবে আকাশ আর জমিন থেকে, বৃষ্টি আর বাগান থেকে, আগের জাতিগুলোর পরিণতি থেকে। কিন্তু শুরু হয় এমন এক হরফ দিয়ে, যার অর্থ আলেমরা কখনো চূড়ান্ত করেননি, আর কিতাবটির নিজের নামে শপথ দিয়ে। ক্বাফের অর্থ যা-ই ধরুন, শোনার আগে তা আয়ত্ত করার শর্ত পাঠকের উপর নেই। তাফসীরকারেরা মতগুলো পাশাপাশি রেখেছেন, কে কী বলেছেন তা নাম ধরে বলেছেন, আর যে বর্ণনায় ভরসা করা যায় না তা ফিরিয়ে দিয়েছেন। যা এখনো স্পষ্ট নয়, তা কীভাবে ধরে রাখতে হয়, এটাও তার একটা ছোট শিক্ষা।"
          },
          {
            "en": "The word majid puts a question to the reader. If the Qur'an's worth is measured, as Ibn Bahr's proverb has it, by what it yields and not by how much of it there is, then a verse read with attention may give more than many pages read in haste. The Messenger ﷺ recited this surah on the Friday minbar and at the two Eids. What he brought to the largest gatherings deserves more than a passing ear.",
            "bn": "মাজীদ শব্দটি পাঠকের দিকে একটা প্রশ্ন ছুড়ে দেয়। ইবন বাহরের প্রবাদ অনুযায়ী কুরআনের মূল্য যদি মাপা হয় সে কী দেয় তা দিয়ে, কতখানি আছে তা দিয়ে নয়, তবে মন দিয়ে পড়া একটি আয়াত তাড়াহুড়োয় পড়া অনেক পৃষ্ঠার চেয়ে বেশি দিতে পারে। রাসূলুল্লাহ ﷺ এ সূরা পড়েছেন জুমার মিম্বারে আর দুই ঈদে। সবচেয়ে বড় সমাবেশে যে সূরা তিনি নিয়ে গেছেন, তা আধো মনোযোগে শোনার জিনিস নয়।"
          }
        ]
      }
    ]
  },
  "50:2": {
    "sections": [
      {
        "h": {
          "en": "Eleven Words After an Oath",
          "bn": "শপথের পরে এগারো শব্দ"
        },
        "p": [
          {
            "en": "The verse has 11 Arabic words and moves in two steps. Bal 'ajibu an ja'ahum mundhirun minhum: rather, they wondered that a warner had come to them from among themselves. Then fa-qala al-kafiruna hadha shay'un 'ajib: so the disbelievers said, this is an amazing thing. The first clause reports a reaction; the second puts it into words. The verse follows directly on 50:1, Qaf, and the oath by the glorious Qur'an. It is followed by 50:3, where the deniers' next question begins, and that verse is left to its own place.",
            "bn": "আয়াতটিতে আরবি শব্দ ১১টি, আর কথা এগোয় দুই ধাপে। বাল আজিবূ আন জাআহুম মুনযিরুম মিনহুম: বরং তারা বিস্মিত হলো যে তাদের কাছে তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছেন। তারপর ফাকালাল কাফিরূনা হাযা শাইউন আজীব: তখন কাফিররা বলল, এ তো এক আজব ব্যাপার! প্রথম অংশে মনের প্রতিক্রিয়া, দ্বিতীয় অংশে সেই প্রতিক্রিয়া মুখের কথা হয়ে বেরিয়ে আসে। আয়াতটি এসেছে ৫০:১ আয়াতের ঠিক পরে, যেখানে আছে ক্বাফ আর মহিমান্বিত কুরআনের শপথ। এর পরে ৫০:৩ আয়াতে অস্বীকারকারীদের পরের প্রশ্নটি শুরু হয়। সে আয়াতের আলোচনা তার নিজের জায়গাতেই হবে।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement, says of Qaf only that it is one of the letters that open some surahs, as Mujahid and several others said, and refers the reader to his discussion at the start of al-Baqarah. On the oath, he says its subject is not stated in words but is understood from what follows: an emphasis on prophethood and resurrection, affirming that both are true. He sets beside it 38:1 and 38:2, Sad, by the Qur'an full of reminding; rather, those who disbelieve are in pride and opposition, where an oath on the Qur'an is likewise followed at once by bal.",
            "bn": "ইংরেজি সংক্ষিপ্ত ইবন কাসীরে ক্বাফ সম্পর্কে শুধু এটুকু আছে: এটি সেসব হরফের একটি, যা দিয়ে কিছু সূরা শুরু হয়। মুজাহিদসহ আরও কয়েকজন এ কথা বলেছেন, আর বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা বাকারার শুরুর দিকে পাঠান। শপথ নিয়ে তাঁর কথা হলো, কী বিষয়ে শপথ, তা শব্দে বলা হয়নি, তবে পরের কথা থেকে বোঝা যায়। বিষয়টি নবুওয়াত আর পুনরুত্থান, দুটোই যে সত্য তার জোরালো ঘোষণা। পাশে তিনি রাখেন ৩৮:১ ও ৩৮:২ আয়াত: সোয়াদ, উপদেশে ভরা কুরআনের শপথ; বরং যারা কুফরি করেছে তারা অহংকার আর বিরোধিতায় ডুবে আছে। সেখানেও কুরআনের শপথের পরপরই এসেছে 'বাল'।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Rather Sets Aside",
          "bn": "'বরং' যে কথা সরিয়ে দেয়"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as Allah speaking to His Prophet ﷺ, and he spells out what the bal turns away from. The polytheists of your people, Muhammad, did not deny you because they did not know that you were truthful and in the right. Rather, they denied you out of wonder that a warner had come to them from among themselves, warning them of Allah's punishment. In his paraphrase the word dismisses one supposed reason, ignorance of the Prophet's truthfulness, and puts the real one in its place: surprise at who the warner was.",
            "bn": "তাবারীর পাঠে আয়াতটি নবী ﷺ-কে উদ্দেশ করে আল্লাহর কথা। 'বাল' কোন কথাকে সরিয়ে দিচ্ছে, তাও তিনি খুলে বলেন। হে মুহাম্মাদ, তোমার কওমের মুশরিকরা এ কারণে তোমাকে মিথ্যাবাদী বলেনি যে তারা জানত না তুমি সত্যবাদী ও হকের উপর আছ। বরং তারা তোমাকে অস্বীকার করেছে বিস্ময় থেকে: তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছেন, যিনি তাদের আল্লাহর শাস্তির ভয় দেখান। তাঁর ব্যাখ্যায় শব্দটি একটা ধরে নেওয়া কারণকে বাতিল করে দেয়: তারা নাকি নবী ﷺ-এর সত্যবাদিতা জানত না। আর তার জায়গায় বসিয়ে দেয় আসল কারণ: সতর্ককারী কে, সেটা দেখেই তারা অবাক।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar. The clause an ja'ahum stands in the accusative position, with an understood li-, so that it means because a warner had come to them. As-Sa'di approaches the bal from another side. He introduces the verse by observing that most people do not value Allah's favours as they deserve, and that this is why Allah said, rather, they wondered. In his reading what comes before the bal is a favour, and what follows it is a favour left unrecognised.",
            "bn": "কুরতুবী এখানে একটি ব্যাকরণের কথা যোগ করেন। 'আন জাআহুম' অংশটি নসবের অবস্থানে আছে, আগে একটি 'লি' উহ্য ধরে নিতে হয়। অর্থ দাঁড়ায়: কারণ তাদের কাছে একজন সতর্ককারী এসেছেন। সা'দী 'বাল'-কে দেখেন অন্য দিক থেকে। আয়াতের আলোচনা তিনি শুরু করেন এ কথা দিয়ে যে বেশির ভাগ মানুষ আল্লাহর নিয়ামতের যথাযথ কদর করে না, আর সে জন্যই আল্লাহ বললেন, বরং তারা বিস্মিত হলো। তাঁর পাঠে 'বাল'-এর আগে আছে এক নিয়ামত, আর পরে আছে সেই নিয়ামতকে না চেনার কাহিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warner Known by Lineage",
          "bn": "বংশে চেনা এক সতর্ককারী"
        },
        "p": [
          {
            "en": "The commentators gloss mundhir in slightly different ways. Al-Baghawi gives a single word, mukhawwif, one who makes people afraid. At-Tabari and the Muyassar both say he warned them of Allah's punishment. As-Sa'di widens it: he warns them of what harms them and commands them to what benefits them. Read together, the glosses show a warner as someone who looks ahead on behalf of others.",
            "bn": "মুনযির শব্দের ব্যাখ্যায় তাফসীরকারদের ভাষা একটু একটু আলাদা। বাগাভী একটিমাত্র শব্দ দেন: মুখাওয়িফ, অর্থাৎ যে ভয় দেখায়। তাবারী আর মুয়াসসার দুজনেই বলেন, তিনি তাদের আল্লাহর শাস্তির ভয় দেখাতেন। সা'দী অর্থটা আরও ছড়িয়ে দেন। তাঁর ভাষায়, যা তাদের ক্ষতি করবে তা থেকে তিনি সাবধান করেন, আর যা তাদের উপকারে আসবে তার আদেশ দেন। সব ব্যাখ্যা মিলিয়ে পড়লে বোঝা যায়, সতর্ককারী এমন মানুষ, যিনি অন্যদের হয়ে আগেভাগে সামনের দিকে তাকান।"
          },
          {
            "en": "Then minhum, from among themselves. Al-Qurtubi names the warner as Muhammad ﷺ. Al-Baghawi explains the word by what they already knew: they knew his lineage, his truthfulness and his trustworthiness. As-Sa'di says he was of their own kind, so that they were able to receive from him and to come to know his circumstances and his truthfulness. Both commentators treat the closeness as a ground for trust. The very feature that the deniers found strange is, in these two readings, what made it possible to test the man and to believe him.",
            "bn": "এরপর মিনহুম, তাদেরই মধ্য থেকে। কুরতুবী সতর্ককারীর নাম বলেন: মুহাম্মাদ ﷺ। বাগাভী শব্দটি ব্যাখ্যা করেন তাদের জানা কথা দিয়ে। তাঁর বংশ তারা চিনত, তাঁর সত্যবাদিতা আর আমানতদারিও জানত। সা'দী বলেন, তিনি ছিলেন তাদেরই জাতের মানুষ, যাতে তারা তাঁর কাছ থেকে শিখতে পারে, তাঁর অবস্থা আর সত্যবাদিতা নিজেরাই জেনে নিতে পারে। দুজনের কাছেই এই নৈকট্য আস্থার ভিত্তি। যে বৈশিষ্ট্য দেখে অস্বীকারকারীরা অবাক হয়েছিল, এ দুই ব্যাখ্যায় সেটাই ছিল মানুষটিকে যাচাই করার আর বিশ্বাস করার পথ।"
          },
          {
            "en": "At-Tabari puts the other side of the contrast. A human being had come to them, one of the children of Adam, and no angel had brought them a message from Allah. He cites 25:7: why was an angel not sent down to him, to be a warner with him? His text has halla, and an editor's footnote gives the recited lawla. Ibn Kathir sets beside the verse 10:2, is it a wonder for people that We revealed to a man from among them? This is not strange, he says, for Allah chooses messengers from the angels and from people.",
            "bn": "তুলনার অন্য দিকটা তুলে ধরেন তাবারী। তাদের কাছে এসেছেন একজন মানুষ, আদমসন্তানদেরই একজন। আল্লাহর কাছ থেকে বার্তা নিয়ে কোনো ফেরেশতা আসেনি। তিনি উদ্ধৃত করেন ২৫:৭ আয়াত: তার কাছে কোনো ফেরেশতা কেন নাজিল হলো না, যে তার সঙ্গে সতর্ককারী হতো? তাবারীর পাঠে শুরুর শব্দটি 'হাল্লা', আর সম্পাদকের পাদটীকা জানায় যে তিলাওয়াতের শব্দ 'লাওলা'। ইবন কাসীর পাশে রাখেন ১০:২ আয়াত: মানুষের কাছে কি এটা আশ্চর্যের বিষয় যে আমি তাদেরই একজনের কাছে ওহি পাঠিয়েছি? তিনি বলেন, এতে আশ্চর্যের কিছু নেই, কারণ আল্লাহ ফেরেশতাদের মধ্য থেকেও রাসূল বাছাই করেন, মানুষের মধ্য থেকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Pronoun First, Then a Name",
          "bn": "প্রথমে সর্বনাম, পরে নাম"
        },
        "p": [
          {
            "en": "The verse begins with a pronoun, they wondered, and ends with a noun, the disbelievers said. Al-Qurtubi records two views of who the pronoun means. In the first, it refers to the disbelievers. In the second, introduced with it is said, it refers to the believers and the disbelievers together. On that second view, the next clause draws the line between them. Allah did not say fa-qalu, so they said, which would have kept the pronoun; He said fa-qala al-kafiruna, so the disbelievers said, naming the speakers by what they had done.",
            "bn": "আয়াতের শুরুতে সর্বনাম, 'তারা বিস্মিত হলো', আর শেষে নাম, 'কাফিররা বলল'। সর্বনামটি কাদের বোঝায়, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। প্রথম মতে, সর্বনামটি কাফিরদের কথা বলছে। দ্বিতীয় মতটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে: এখানে মুমিন আর কাফির উভয়েই উদ্দেশ্য। এ মত ধরলে পরের অংশটিই দুই দলকে আলাদা করে দেয়। আল্লাহ 'ফাকালূ' (তারা বলল) বলেননি; তা বললে সর্বনামটাই থেকে যেত। তিনি বলেছেন 'ফাকালাল কাফিরূন', কাফিররা বলল। বক্তাদের তিনি চিনিয়ে দিলেন তাদের নিজেদের কাজ দিয়েই।"
          },
          {
            "en": "Al-Qurtubi explains why. The wording, he says, shows how ugly their state and their act were, and describes them by their disbelief. He compares it to an ordinary sentence: so-and-so came to me and made me hear what I dislike, and the wrongdoer said to me, you are such and such. At-Tabari, without discussing the pronoun, names the speakers directly: those of Quraysh who denied Allah and His Messenger, when a warner from among themselves came to them.",
            "bn": "কেন এমন, কুরতুবী তাও বলেন। এ শব্দচয়ন তাদের অবস্থা আর কাজের কদর্যতা প্রকাশ করে, আর তাদের পরিচয় দেয় তাদের কুফরি দিয়ে। তিনি এর তুলনা দেন রোজকার একটা বাক্যের সঙ্গে: অমুক আমার কাছে এসে আমাকে অপ্রিয় কথা শোনাল, ওই ফাসিক আমাকে বলল, তুমি এই, তুমি সেই। তাবারী সর্বনামের আলোচনায় যান না, সরাসরি বক্তাদের পরিচয় দেন: কুরাইশের সেসব লোক, যারা আল্লাহ ও তাঁর রাসূলকে অস্বীকার করেছিল, যখন তাদেরই মধ্য থেকে একজন সতর্ককারী তাদের কাছে এলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shades of a Marvel",
          "bn": "আজব শব্দের নানা রং"
        },
        "p": [
          {
            "en": "The key word of the verse is 'ajib, and al-Qurtubi lays out its family. Al-'ajib is the matter that one wonders at. 'Ujab, with a damma on the first letter, means the same. 'Ujjab, with the middle letter doubled, is stronger still, and u'juba, a marvel, belongs with them. In his account it is the doubled form that adds intensity. In this verse the disbelievers use the plain form, shay'un 'ajib, an amazing thing.",
            "bn": "আয়াতের মূল শব্দ আজীব, আর কুরতুবী এর পুরো পরিবারটা সাজিয়ে দেখান। আল-আজীব মানে এমন বিষয়, যা দেখে মানুষ অবাক হয়। প্রথম অক্ষরে পেশ দিয়ে উজাব, একই অর্থ। মাঝের অক্ষরে তাশদীদ দিয়ে উজ্জাব, এতে অর্থ আরও জোরালো। উ'জূবা, অর্থাৎ তাজ্জব ব্যাপার, এটাও একই পরিবারের। তাঁর বর্ণনায় অর্থের জোর বাড়ায় তাশদীদওয়ালা রূপটি। এ আয়াতে কাফিররা ব্যবহার করেছে সাধারণ রূপটি: শাইউন আজীব, এক আজব ব্যাপার।"
          },
          {
            "en": "Al-Baghawi glosses the word as gharib, strange. The Muyassar renders it as mustaghrab yuta'ajjab minhu, something regarded as strange and wondered at, and as-Sa'di also uses mustaghrab. All three glosses put the weight on strangeness, on something that falls outside what the speaker expects. At-Tabari unpacks the demonstrative hadha, this, in the speakers' own terms: the coming of a man from among us, of the children of Adam, with Allah's message to us. On his reading, the thing they called strange was the messenger's humanity.",
            "bn": "বাগাভী শব্দটির অর্থ করেন 'গারীব', অর্থাৎ অদ্ভুত। মুয়াসসার বলে মুস্তাগরাব ইউতাআজ্জাবু মিনহু, এমন বিষয়, যাকে লোকে অদ্ভুত মনে করে আর যা দেখে অবাক হয়। সা'দীও মুস্তাগরাব শব্দটিই ব্যবহার করেন। তিনজনের ব্যাখ্যাতেই জোর পড়ে অদ্ভুততার উপর, অর্থাৎ যা বক্তার প্রত্যাশার বাইরে। 'হাযা', অর্থাৎ 'এটা', কথাটি তাবারী খুলে বলেন বক্তাদের নিজেদের ভাষায়: আমাদেরই মধ্যকার একজন মানুষ, আদমসন্তান, আল্লাহর বার্তা নিয়ে আমাদের কাছে এসেছে। তাঁর ব্যাখ্যায় তারা যাকে অদ্ভুত বলেছিল, তা হলো রাসূলের মানুষ হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Part Startled Them",
          "bn": "খটকাটা ঠিক কোথায়"
        },
        "p": [
          {
            "en": "Not every early authority located the surprise in the same place, and al-Qurtubi records three answers. Qatada said their wonder was that they had been called to a single God. Another view, given with it is said, holds that it came from being warned of the resurrection and the raising of the dead. Al-Qurtubi then states his own preference: what the Qur'an has stated explicitly is more fitting, namely that a warner had come to them from among themselves.",
            "bn": "বিস্ময়ের উৎস সবাই একই জায়গায় খোঁজেননি। কুরতুবী তিনটি উত্তর উল্লেখ করেন। কাতাদা বলেন, তাদের অবাক হওয়ার কারণ ছিল এক ইলাহর দিকে আহ্বান। আরেকটি মত তিনি আনেন 'বলা হয়' দিয়ে: পুনরুত্থান আর কবর থেকে ওঠানোর ব্যাপারে সতর্ক করাতেই তাদের বিস্ময়। এরপর কুরতুবী নিজের পছন্দ জানান। কুরআন যা স্পষ্ট করে বলেছে, সেটাই বেশি উপযুক্ত, অর্থাৎ তাদেরই মধ্য থেকে একজন সতর্ককারী আসা।"
          },
          {
            "en": "The resurrection view points ahead to 50:3, where the deniers ask how they could return once they have died and become dust. Ibn Kathir, in the English abridgement, moves to that question by saying the disbelievers also wondered about the resurrection, so in his grouping the two surprises sit side by side. As-Sa'di, meanwhile, turns the wonder back on those who felt it. They wondered, he says, at a matter they had no business wondering at; rather, the mind of whoever found it strange is what deserves wonder.",
            "bn": "পুনরুত্থানের মতটি ইঙ্গিত করে ৫০:৩ আয়াতের দিকে। সেখানে অস্বীকারকারীরা প্রশ্ন তোলে, মরে মাটি হয়ে যাওয়ার পর আবার ফেরা কীভাবে সম্ভব। ইংরেজি সংক্ষিপ্ত ইবন কাসীর সে প্রশ্নে যান এ কথা বলে যে কাফিররা পুনরুত্থান নিয়েও বিস্মিত হয়েছিল। ফলে তাঁর আলোচনায় দুটি বিস্ময় পাশাপাশি বসে আছে। এদিকে সা'দী বিস্ময়ের তীর ঘুরিয়ে দেন যারা অবাক হয়েছিল তাদের দিকেই। তিনি বলেন, তারা এমন বিষয়ে অবাক হয়েছে, যাতে অবাক হওয়া তাদের সাজে না। বরং অবাক হতে হয় তার বুদ্ধি দেখে, যে এতে অবাক হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Honest Surprise or Pretence",
          "bn": "সরল বিস্ময়, নাকি ভান"
        },
        "p": [
          {
            "en": "As-Sa'di then reads the second clause closely. The disbelievers said what they said because their disbelief and denial carried them to it, he writes, not because of any deficiency in their intelligence or their judgement. He then sets out two possibilities. Either they were sincere in their surprise, and that shows extreme ignorance and weak understanding: like a madman who finds the words of a sane man strange, a coward amazed that a horseman rides out against horsemen, or a miser who finds the generosity of the generous strange.",
            "bn": "এরপর সা'দী দ্বিতীয় অংশটি খুঁটিয়ে পড়েন। কাফিররা যা বলেছে, তা বলিয়েছে তাদের কুফরি আর অস্বীকার, তাদের বুদ্ধি বা বিচারবোধের কোনো ঘাটতি নয়, এ কথা তিনি স্পষ্ট করেন। তারপর দুটি সম্ভাবনা সামনে রাখেন। হয় তারা সত্যিই অবাক হয়েছিল। তাহলে তা চরম অজ্ঞতা আর দুর্বল বোধের প্রমাণ। ঠিক যেমন পাগল সুস্থ মানুষের কথাকে অদ্ভুত মনে করে, ভীরু লোক অবাক হয় এক ঘোড়সওয়ারকে আরও অনেক ঘোড়সওয়ারের মোকাবিলায় নামতে দেখে, আর কৃপণ দানশীলদের দানশীলতাকে আজব ভাবে।"
          },
          {
            "en": "What harm, he asks, comes to anyone from the wonder of a person in that state? His wonder proves nothing except his own wrongdoing and ignorance. Or else they wondered while knowing that they were mistaken, and that, as-Sa'di says, is among the gravest and ugliest kinds of wrong. What the analysis shows is that a person can say this is strange about something true, and the strangeness he reports may describe his own position more than the thing in front of him.",
            "bn": "তিনি প্রশ্ন করেন, এমন অবস্থার মানুষের বিস্ময়ে কার কী ক্ষতি হয়? তার বিস্ময় তো কেবল তার নিজের জুলুম আর অজ্ঞতারই প্রমাণ। নয়তো তারা অবাক হওয়ার ভাব করেছে জেনেশুনেই, নিজেদের ভুল তারা জানত। সা'দীর মতে সেটা সবচেয়ে বড় আর সবচেয়ে জঘন্য জুলুমগুলোর একটি। এ বিশ্লেষণ থেকে বোঝা যায়, মানুষ সত্য কোনো বিষয়কে 'আজব' বলতে পারে। আর যে অদ্ভুততার কথা সে বলে, তা অনেক সময় সামনের বিষয়ের চেয়ে তার নিজের অবস্থানকেই বেশি তুলে ধরে।"
          },
          {
            "en": "This needs saying plainly. The verse reports the words of a particular group, the deniers of Quraysh whom at-Tabari names, spoken about the Prophet ﷺ in his own time. It speaks only of what it names, and it licenses nothing against any living person or community. As-Sa'di's comparisons explain the logic of that surprise; they are not names to call anyone today who doubts, questions, or has not yet accepted the message, nor anyone descended from those who first said it. The surah goes on to answer their remark; it does not hand the reader a label.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি নির্দিষ্ট দলের কথা জানায়, তাবারী যাদের পরিচয় দিয়েছেন কুরাইশের অস্বীকারকারী বলে। নবী ﷺ-এর নিজের যুগে তাঁকে নিয়েই তারা এ কথা বলেছিল। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। সা'দীর উপমাগুলো সেই বিস্ময়ের যুক্তি ব্যাখ্যা করে। আজ যে সন্দেহ করে, প্রশ্ন তোলে বা এখনো বার্তাটি গ্রহণ করেনি, তাকে এসব নামে ডাকার জন্য উপমাগুলো নয়। যারা প্রথম এ কথা বলেছিল, তাদের বংশধরদের জন্যও নয়। সূরাটি সামনে এগিয়ে তাদের মন্তব্যের জবাব দেয়, কিন্তু পাঠকের হাতে কোনো তকমা তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard From the Friday Minbar",
          "bn": "জুমার মিম্বার থেকে শোনা"
        },
        "p": [
          {
            "en": "None of the tafsir texts consulted for this verse attaches a hadith to 50:2 itself. Ibn Kathir, in the English abridgement, and Ma'arif al-Qur'an both bring a narration about the surah as a whole, which Muslim collected. In Sahih Muslim, the second narration under number 873, Umm Hisham bint Haritha ibn an-Nu'man (RA) said: Our oven and the oven of the Messenger of Allah ﷺ were one for two years, or a year and part of a year. I took Qaf, by the glorious Qur'an, only from the tongue of the Messenger of Allah ﷺ, who recited it every Friday on the minbar when he addressed the people.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৫০:২ আয়াতের সঙ্গে সরাসরি কোনো হাদিস যুক্ত করেনি। ইংরেজি সংক্ষিপ্ত ইবন কাসীর আর মাআরিফুল কুরআন দুটোই পুরো সূরা সম্পর্কে একটি বর্ণনা আনে, যা ইমাম মুসলিম সংকলন করেছেন। সহীহ মুসলিমে ৮৭৩ নম্বরের অধীনে দ্বিতীয় বর্ণনায় উম্মু হিশাম বিনতু হারিসা ইবনুন নু'মান (রাঃ) বলেন: দুই বছর, কিংবা এক বছর আর আরেক বছরের কিছু অংশ, আমাদের চুলা আর রাসূলুল্লাহ ﷺ-এর চুলা ছিল একটাই। 'ক্বাফ, ওয়াল কুরআনিল মাজীদ' আমি রাসূলুল্লাহ ﷺ-এর মুখ থেকেই শিখেছি। প্রতি জুমায় মানুষের সামনে খুতবা দেওয়ার সময় তিনি মিম্বারে দাঁড়িয়ে এটি তিলাওয়াত করতেন।"
          },
          {
            "en": "The narration is in Muslim's Sahih, and he gives it no further grading of his own. It concerns the surah, not this verse in particular, and it is offered here only on that footing. Ibn Kathir explains the practice: the Messenger ﷺ recited this surah at large gatherings, such as the Eids and the Friday sermons, because it contains news of the beginning of creation, the resurrection, the return, the standing before Allah, the reckoning, Paradise and the Fire, reward and punishment, encouragement and warning.",
            "bn": "বর্ণনাটি ইমাম মুসলিমের সহীহ গ্রন্থে আছে, এর বাইরে আলাদা কোনো মান তিনি উল্লেখ করেননি। বর্ণনাটি পুরো সূরা নিয়ে, বিশেষভাবে এ আয়াত নিয়ে নয়। এখানে তা আনা হয়েছে কেবল সে হিসেবেই। এ রীতির ব্যাখ্যা দেন ইবন কাসীর। ঈদ আর জুমার খুতবার মতো বড় সমাবেশে রাসূল ﷺ এ সূরা তিলাওয়াত করতেন, কারণ এতে আছে সৃষ্টির সূচনা, পুনরুত্থান, প্রত্যাবর্তন, আল্লাহর সামনে দাঁড়ানো, হিসাব, জান্নাত ও জাহান্নাম, পুরস্কার ও শাস্তি, উৎসাহ আর সতর্কবাণীর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "When Nearness Looks Strange",
          "bn": "নৈকট্য যখন অচেনা ঠেকে"
        },
        "p": [
          {
            "en": "What the deniers found strange, a human warner, known to them and of their own people, is exactly what al-Baghawi and as-Sa'di list as reasons to trust him: a lineage they knew, a record of truthfulness and trustworthiness, a man they could approach and learn from. As-Sa'di frames the whole verse as a favour that went unvalued. The surprise did not uncover a flaw in the message. It turned a gift into an objection, and then gave the objection a word, 'ajib, that closed the question instead of exploring it.",
            "bn": "অস্বীকারকারীরা অবাক হয়েছিল একজন মানুষ সতর্ককারী দেখে, যিনি তাদের চেনা, তাদেরই কওমের লোক। অথচ বাগাভী আর সা'দীর কাছে ঠিক এগুলোই তাঁকে বিশ্বাস করার কারণ: চেনা বংশ, সত্যবাদিতা আর আমানতদারির পরিচয়, এমন একজন মানুষ যাঁর কাছে যাওয়া যায়, যাঁর কাছ থেকে শেখা যায়। সা'দী গোটা আয়াতকে দেখেন কদর না পাওয়া এক নিয়ামত হিসেবে। বিস্ময় বার্তার কোনো ত্রুটি খুঁজে বের করেনি। বরং নিয়ামতকে বানিয়ে দিয়েছে আপত্তি, তারপর সে আপত্তির গায়ে লাগিয়ে দিয়েছে একটি শব্দ, আজীব। প্রশ্নটা খতিয়ে দেখার বদলে সে শব্দ প্রশ্নটাই বন্ধ করে দিয়েছে।"
          },
          {
            "en": "The verse leaves the reader with a question worth asking honestly. When something true strikes me as strange, do I stop to ask why it strikes me so, or do I let the feeling decide? Guidance often arrives in an ordinary voice: a parent, a neighbour, a familiar verse heard again at a Friday prayer. As-Sa'di's line still applies to anyone who reads it. Sometimes the wonder worth examining is not at the message, but at the mind that found the message hard to believe.",
            "bn": "আয়াতটি পাঠকের সামনে একটি প্রশ্ন রেখে যায়, যার সৎ উত্তর খোঁজা দরকার। কোনো সত্য যখন আমার কাছে অদ্ভুত লাগে, আমি কি থেমে ভাবি কেন এমন লাগছে? নাকি অনুভূতিটাকেই রায় দিতে দিই? হেদায়াত প্রায়ই আসে সাধারণ কণ্ঠে। মা-বাবা, প্রতিবেশী, কিংবা জুমার নামাজে আবার শোনা চেনা কোনো আয়াত। সা'দীর কথাটি আজও যে কোনো পাঠকের বেলায় খাটে। অনেক সময় যাচাই করার মতো বিস্ময়টা বার্তা নিয়ে নয়, সেই মন নিয়ে, যার কাছে বার্তাটি বিশ্বাস করা কঠিন ঠেকেছে।"
          }
        ]
      }
    ]
  },
  "50:4": {
    "sections": [
      {
        "h": {
          "en": "Nine Words Against a Doubt",
          "bn": "এক সংশয়ের জবাবে নয় শব্দ"
        },
        "p": [
          {
            "en": "Qad 'alimna ma tanqusu al-ardu minhum, wa-'indana kitabun hafiz: We know what the earth diminishes of them, and with Us is a retaining record. Nine Arabic words, placed straight after the claim of 50:3, where the deniers asked whether, once dead and turned to dust, they would come back, and called that a distant return. Ibn Kathir opens his comment with the words: Allah the Exalted said, answering them. The verse is a reply, and it does not open with power, as a reader might expect. It opens with knowledge.",
            "bn": "কাদ আলিমনা মা তানকুসুল আরদু মিনহুম, ওয়া ইনদানা কিতাবুন হাফীয: মাটি তাদের কতটুকু ক্ষয় করে, আমি তা জানি, আর আমার কাছে আছে এক সংরক্ষণকারী কিতাব। আরবিতে মোট নয়টি শব্দ। এর ঠিক আগে ৫০:৩ আয়াতে অস্বীকারকারীরা প্রশ্ন তুলেছিল: মরে মাটি হয়ে যাওয়ার পর আবার ফিরে আসব? এ ফেরা তো বহু দূরের কথা। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন এভাবে: আল্লাহ তাআলা তাদের জবাবে বললেন। আয়াতটি তাই একটি জবাব। পাঠক হয়তো ভাববেন, জবাব শুরু হবে ক্ষমতার কথা দিয়ে। কিন্তু শুরু হয় জ্ঞানের কথা দিয়ে।"
          },
          {
            "en": "The verse has two clauses. The first speaks of what Allah knows, the second of what is kept with Him. Ma'arif al-Qur'an heads its comment Removal of a Doubt relating to Resurrection, and states the doubt in full: the deniers thought it impossible that bodies dead, disintegrated and torn apart could be brought back to their first shape. As-Sa'di names the line of argument in a single sentence. This, he says, is reasoning from the perfection of Allah's knowledge, and its breadth that none but He encompasses, to His power to bring the dead to life.",
            "bn": "আয়াতে দুটি অংশ। প্রথমটি আল্লাহর জ্ঞানের কথা বলে, দ্বিতীয়টি তাঁর কাছে যা সংরক্ষিত আছে তার কথা। মাআরিফুল কুরআন এ আয়াতের আলোচনার শিরোনাম দিয়েছে: পুনরুত্থান নিয়ে এক সংশয়ের নিরসন। সংশয়টাও সেখানে পুরোপুরি তুলে ধরা হয়েছে। অস্বীকারকারীদের ধারণা ছিল, যে দেহ মরে গেছে, পচে গলে ছিন্নভিন্ন হয়ে গেছে, তাকে আগের আকৃতিতে ফিরিয়ে আনা অসম্ভব। সা'দী যুক্তির ধারাটা এক বাক্যে বলে দেন। তাঁর ভাষায়, এখানে আল্লাহর জ্ঞানের পূর্ণতা দিয়ে প্রমাণ দেওয়া হচ্ছে মৃতকে জীবিত করার ক্ষমতার। সে জ্ঞান এত বিস্তৃত যে, তিনি ছাড়া আর কেউ তার পরিধি জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ground Eats Away",
          "bn": "মাটি যা খেয়ে ফেলে"
        },
        "p": [
          {
            "en": "Tanqusu means to diminish, to make less. Less of what? The reading most commentators give is the plainest: what the earth eats away of the bodies of the dead. At-Tabari puts it in his own words: We know what the earth eats of their bodies after their death. Al-Baghawi lists their flesh, their blood and their bones, and adds that nothing escapes His knowledge. Al-Muyassar pairs the verb with another: what the earth diminishes and wears away of their bodies. As-Sa'di places it in time, over the length of their stay in the barzakh.",
            "bn": "তানকুসু মানে কমিয়ে দেওয়া, ক্ষয় করা। কিসের ক্ষয়? বেশির ভাগ তাফসীরকার সবচেয়ে সোজা অর্থটাই নেন: মৃতদের দেহ থেকে মাটি যা খেয়ে ফেলে। তাবারী নিজের ভাষায় বলেন: মৃত্যুর পর মাটি তাদের দেহের যা খেয়ে ফেলে, আমি তা জানি। বাগাভী গুনে গুনে বলেন তাদের গোশত, রক্ত আর হাড়ের কথা, সঙ্গে যোগ করেন, তাঁর জ্ঞান থেকে কিছুই আড়াল হয় না। মুয়াসসার ক্রিয়াটির পাশে আরেকটি ক্রিয়া বসায়: মাটি তাদের দেহের যা কমিয়ে দেয় আর নিঃশেষ করে। সা'দী একে সময়ের সঙ্গে বাঁধেন: বারযাখে তাদের অবস্থানের পুরো সময় জুড়ে।"
          },
          {
            "en": "At-Tabari says the people of interpretation said the same, and gives their words with chains. From Ibn 'Abbas, by the route Ibn Kathir names as al-'Awfi's: what the earth eats of their flesh, their skins, their bones and their hair. From Mujahid, more briefly: of their bones. From Qatada, by the route of Sa'id: what the earth eats of them. From ad-Dahhak: what the earth has eaten of them, and We know it, and they are with Me, together with My knowledge of them, in a kitab hafiz. Ibn Kathir names Mujahid, Qatada and ad-Dahhak after Ibn 'Abbas, and adds: and others.",
            "bn": "তাবারী বলেন, তাফসীরের আলেমরাও এমনই বলেছেন, আর সনদসহ তাঁদের কথা তুলে ধরেন। ইবন আব্বাস (রাঃ) থেকে, যে সূত্রকে ইবন কাসীর আওফীর সূত্র বলে উল্লেখ করেন: মাটি তাদের গোশত, চামড়া, হাড় আর চুলের যা খেয়ে ফেলে। মুজাহিদ আরও সংক্ষেপে বলেন: তাদের হাড় থেকে। কাতাদা সাঈদের সূত্রে বলেন: মাটি তাদের যা খেয়ে ফেলে। দাহহাকের বর্ণনায় আছে, মাটি তাদের যা খেয়েছে, আমি তা জানি। আর তারা আমার কাছে আছে, তাদের সম্পর্কে আমার জ্ঞানসহ, এক কিতাবে হাফীয। ইবন কাসীরও ইবন আব্বাস (রাঃ)-এর পর মুজাহিদ, কাতাদা আর দাহহাকের নাম নেন, তারপর বলেন: আরও অনেকে।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Bahr al-Muhit, says this reading is reported from Ibn 'Abbas, Mujahid and the majority of the interpreters. It also matches the doubt it answers. The deniers had spoken of becoming dust, and the reply speaks of exactly what the dust took from them. Their complaint was that the body would be gone. The answer is that every part of it, at every stage of its going, was within the knowledge of Him who would bring it back.",
            "bn": "মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে জানায়, এ ব্যাখ্যা ইবন আব্বাস (রাঃ), মুজাহিদ আর অধিকাংশ তাফসীরকার থেকে বর্ণিত। যে সংশয়ের জবাব, তার সঙ্গেও এ ব্যাখ্যা খাপ খায়। অস্বীকারকারীরা বলেছিল মাটি হয়ে যাওয়ার কথা। জবাবে বলা হলো, মাটি তাদের ঠিক কী কী নিয়ে গেছে, সেই কথা। তাদের আপত্তি ছিল, দেহটাই তো আর থাকবে না। জবাব হলো, দেহের প্রতিটি অংশ, ক্ষয়ের প্রতিটি ধাপে, সেই সত্তার জ্ঞানের ভেতরেই ছিল, যিনি তা আবার ফিরিয়ে আনবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fewer Among the Living",
          "bn": "জীবিতদের সংখ্যা কমে আসা"
        },
        "p": [
          {
            "en": "Two other readings are recorded beside it. As-Suddi, quoted by al-Qurtubi and al-Baghawi, takes the diminishing to be death itself: We know who of them dies and who remains. Al-Qurtubi gives the reasoning behind it. Whoever dies is buried, and so it is as though the earth were taking away from the people. On this reading the verse speaks of a generation thinning, one burial at a time, rather than of a single body wearing away. At-Tabari records a wording of Qatada that holds both readings at once, with the narrator unsure which of the two he heard.",
            "bn": "এর পাশে আরও দুটি ব্যাখ্যা বর্ণিত আছে। কুরতুবী ও বাগাভী সুদ্দীর কথা উদ্ধৃত করেন। তাঁর মতে এখানে ক্ষয় মানে মৃত্যু: তাদের কে মারা যায় আর কে বেঁচে থাকে, আমি জানি। কুরতুবী এর পেছনের যুক্তিও দেন। যে মারা যায়, তাকে দাফন করা হয়। তাই যেন মাটিই মানুষের সংখ্যা কমিয়ে আনছে। এ ব্যাখ্যায় আয়াত একটি দেহের ক্ষয়ের কথা বলছে না, বলছে এক প্রজন্মের ধীরে ধীরে কমে আসার কথা, একেকটি দাফনের সঙ্গে। তাবারী কাতাদার এমন এক বর্ণনা আনেন, যাতে দুই ব্যাখ্যাই আছে। বর্ণনাকারী নিশ্চিত নন, কাতাদা দুটির কোনটি বলেছিলেন।"
          },
          {
            "en": "That wording, by the route of Ma'mar, reads: it means death, who of them dies; or he said, what the earth eats of them when they die. A third reading appears in al-Qurtubi alone, from Ibn 'Abbas: it refers to those of the idolaters who enter Islam. So Ibn 'Abbas stands behind two readings in these books, the eating of bodies by al-'Awfi's route and this one in al-Qurtubi. The commentators set the readings down side by side. At-Tabari and Ibn Kathir put the eating of the body first, and this page leaves the matter where they left it.",
            "bn": "মা'মারের সূত্রে বর্ণনাটি এমন: এর মানে মৃত্যু, তাদের মধ্যে কে মারা যায়। অথবা তিনি বলেছিলেন, মারা গেলে মাটি তাদের যা খেয়ে ফেলে। তৃতীয় একটি ব্যাখ্যা আছে শুধু কুরতুবীতে, ইবন আব্বাস (রাঃ) থেকে: মুশরিকদের মধ্যে যারা ইসলামে প্রবেশ করে, তারাই উদ্দেশ্য। ফলে এসব গ্রন্থে ইবন আব্বাস (রাঃ)-এর নামে দুটি ব্যাখ্যা পাওয়া যায়। আওফীর সূত্রে দেহ খেয়ে ফেলার কথা, আর কুরতুবীতে এই কথা। তাফসীরকারেরা ব্যাখ্যাগুলো পাশাপাশি রেখে গেছেন। তাবারী ও ইবন কাসীর দেহ খেয়ে ফেলার ব্যাখ্যাকে আগে এনেছেন। এ লেখাও বিষয়টি সেখানেই রাখছে, যেখানে তাঁরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattered Yet Never Lost",
          "bn": "ছড়িয়ে গেছে, হারায়নি"
        },
        "p": [
          {
            "en": "Ibn Kathir spells out what the knowledge covers in three short questions: where the bodies were scattered, where they went, and what they became. We know that, he says, and none of it is hidden from Us. Ma'arif al-Qur'an follows the same line: where and how the bodies disintegrated, what they turned into, what they have become. Al-Qurtubi states the consequence that matters for the argument. Nothing of them strays from Allah, so that the return could become impossible for Him.",
            "bn": "জ্ঞানের পরিধি কতদূর, ইবন কাসীর তা খুলে বলেন তিনটি ছোট প্রশ্নে: দেহগুলো কোথায় ছড়িয়ে পড়ল, কোথায় গেল, শেষে কী হয়ে গেল। তিনি বলেন, আমি তা জানি, এর কিছুই আমার কাছে গোপন নয়। মাআরিফুল কুরআনও একই পথে চলে: দেহ কোথায় কীভাবে পচে গলে গেল, কিসে রূপ নিল, এখন কী অবস্থায় আছে। কুরতুবী যুক্তির দিক থেকে আসল ফলাফলটা বলে দেন। তাদের কিছুই আল্লাহর কাছ থেকে হারিয়ে যায় না, যাতে ফিরিয়ে আনা তাঁর পক্ষে অসম্ভব হয়ে পড়ে।"
          },
          {
            "en": "Al-Qurtubi then sets beside the verse a passage from Surat Ta Ha, 20:51 and 20:52. Pharaoh asked Musa (AS) about the generations of old, and Musa answered that their knowledge is with his Lord in a record, and his Lord neither errs nor forgets. Al-Qurtubi's own gloss on 50:4 uses the same verb as that answer: nothing strays from Us, la yadillu. Both passages pair knowledge with a record, and neither lets anything slip, whether a past generation or the dust of a single body.",
            "bn": "এরপর কুরতুবী আয়াতটির পাশে রাখেন সূরা তাহার ২০:৫১ ও ২০:৫২ আয়াত। ফিরআউন মূসা (আঃ)-কে আগের যুগের মানুষদের কথা জিজ্ঞেস করেছিল। মূসা (আঃ) জবাব দেন, তাদের জ্ঞান আমার রবের কাছে এক কিতাবে আছে, আমার রব ভুল করেন না, ভুলেও যান না। ৫০:৪-এর ব্যাখ্যায় কুরতুবী নিজে যে ক্রিয়াটি ব্যবহার করেন, মূসা (আঃ)-এর জবাবেও সেই ক্রিয়া: লা ইয়াদিল্লু, কিছুই আমার কাছ থেকে হারায় না। দুই জায়গাতেই জ্ঞান আর কিতাব পাশাপাশি। কোনোটি থেকেই কিছু ফসকে যায় না, হোক তা এক অতীত প্রজন্ম, কিংবা একটি দেহের ধুলো।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a reflection of its own. Even the body of a living person, it says, is made of countless particles that Allah has joined together from different places. Whatever a person takes in as food or medicine is drawn from different parts of the earth and becomes part of the body. Why then should it be hard for Him to gather those parts again after they have come apart? The point is about the One who assembles, not about the chemistry of decay, and it is offered here as Ma'arif's reflection, no more.",
            "bn": "মাআরিফুল কুরআন এখানে নিজের একটি ভাবনা যোগ করে। জীবিত মানুষের দেহও অগণিত কণা দিয়ে গড়া, আর আল্লাহ সেগুলো নানা জায়গা থেকে এনে জুড়ে দিয়েছেন। মানুষ খাবার বা ওষুধ হিসেবে যা গ্রহণ করে, তা আসে পৃথিবীর নানা প্রান্ত থেকে, আর তা দেহেরই অংশ হয়ে যায়। তাহলে সেই অংশগুলো ছড়িয়ে পড়ার পর আবার একত্র করা তাঁর জন্য কঠিন হবে কেন? কথাটা যিনি জোড়া লাগান তাঁকে নিয়ে, পচনের রসায়ন নিয়ে নয়। এখানে এটি মাআরিফুল কুরআনের ভাবনা হিসেবেই উল্লেখ করা হলো, এর বেশি কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Record That Never Fades",
          "bn": "যে লেখা কখনো মোছে না"
        },
        "p": [
          {
            "en": "Wa-'indana kitabun hafiz: and with Us is a retaining record. At-Tabari reads it closely with the first clause. With Us, he says, is a book of what the earth eats and wears away of their bodies, a book written for them alongside Our knowledge of it, keeping all of it. Then he explains the word. Allah called it hafiz because what is written in it does not wear away, and does not change or alter.",
            "bn": "ওয়া ইনদানা কিতাবুন হাফীয: আর আমার কাছে আছে এক সংরক্ষণকারী কিতাব। তাবারী এ অংশকে প্রথম অংশের সঙ্গে মিলিয়ে পড়েন। তাঁর ব্যাখ্যায়, আমার কাছে এমন এক কিতাব আছে, যাতে লেখা আছে মাটি তাদের দেহের কী খেয়েছে আর কী নিঃশেষ করেছে। আমার জ্ঞানের পাশাপাশি তাদের জন্য লেখা এ কিতাব সবকিছু সংরক্ষণ করে। তারপর তিনি শব্দটির ব্যাখ্যা দেন। আল্লাহ একে হাফীয বলেছেন, কারণ এতে যা লেখা আছে তা মুছে যায় না, বদলায় না, পাল্টেও যায় না।"
          },
          {
            "en": "Others widen what the record holds. Al-Muyassar calls it a book guarded from change and alteration, holding everything that happens to them in their lives and after their deaths, and as-Sa'di says much the same. Ibn Kathir reads hafiz as keeping all of that, and draws the two clauses together: the knowledge is comprehensive, and the book too has everything in it precisely set down. The English abridgement of his tafsir calls it the Book of decrees. Ma'arif al-Qur'an names it the Preserved Tablet, where every person's course, before and after death, was recorded before he was created.",
            "bn": "অন্যরা কিতাবের পরিধি আরও বড় করে দেখেন। মুয়াসসারের ভাষায়, এ কিতাব পরিবর্তন ও রদবদল থেকে সুরক্ষিত, আর তাদের জীবনে ও মৃত্যুর পরে যা কিছু ঘটে, সবই তাতে আছে। সা'দীও প্রায় একই কথা বলেন। ইবন কাসীর হাফীয মানে করেন: এসব কিছুর সংরক্ষণকারী। তারপর দুই অংশকে এক জায়গায় আনেন: জ্ঞান সবকিছু ঘিরে আছে, আর কিতাবেও সবকিছু নিখুঁতভাবে লেখা। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে একে বলা হয়েছে তাকদীরের কিতাব। মাআরিফুল কুরআন একে বলে লাওহে মাহফুজ। সেখানে প্রতিটি মানুষের সৃষ্টির আগেই লেখা হয়ে আছে, জীবনে ও মৃত্যুর পরে সে কোন কোন অবস্থা পার হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping or Being Kept",
          "bn": "রক্ষা করে, নাকি রক্ষিত"
        },
        "p": [
          {
            "en": "The form hafiz can face two ways: a record that keeps, or a record that is kept. Al-Qurtubi gives the first sense first. The book keeps their number and their names, and hafiz here, he says, carries the active meaning: the keeper. Al-Baghawi gives the other sense first: guarded from the devils, and from wearing away and changing, and that is the Preserved Tablet. He then adds, as something said, that it keeps their number and their names. Al-Qurtubi also reports the Preserved Tablet reading, guarded from the devils, or a tablet in which everything is kept.",
            "bn": "হাফীয শব্দটি দুই দিকে ঘুরতে পারে। এমন কিতাব যা সংরক্ষণ করে, অথবা এমন কিতাব যা নিজেই সংরক্ষিত। কুরতুবী প্রথম অর্থটি আগে আনেন। কিতাবটি তাদের সংখ্যা আর নাম সংরক্ষণ করে। তাঁর মতে এখানে হাফীয কর্তার অর্থে এসেছে, অর্থাৎ যে সংরক্ষণ করে। বাগাভী দ্বিতীয় অর্থটি আগে আনেন: শয়তানদের থেকে সুরক্ষিত, মুছে যাওয়া আর বদলে যাওয়া থেকেও সুরক্ষিত, আর তা হলো লাওহে মাহফুজ। তারপর তিনি 'বলা হয়' বলে যোগ করেন, এটি তাদের সংখ্যা ও নাম সংরক্ষণ করে। কুরতুবীও লাওহে মাহফুজের ব্যাখ্যা উল্লেখ করেন: শয়তানদের থেকে সুরক্ষিত, অথবা যাতে সবকিছু সংরক্ষিত।"
          },
          {
            "en": "Al-Qurtubi reports two more views under it is said. One takes the book as a figure of speech for knowledge and counting, as one says I wrote this against you, meaning I kept it in mind. He rejects this one plainly: it leaves the apparent sense without any necessity. The other takes it as a book keeping the deeds of the children of Adam, so that He may hold them to account by it. Al-Qurtubi and al-Baghawi lead with different senses without arguing the other down, and this page decides between none of these readings.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও দুটি মত উল্লেখ করেন। একটি মতে কিতাব এখানে জ্ঞান ও গণনার রূপক। যেমন কেউ বলে, আমি এটা তোমার নামে লিখে রেখেছি, মানে মনে রেখেছি। কুরতুবী এ মত সোজাসুজি নাকচ করেন। তাঁর কথায়, এতে কোনো প্রয়োজন ছাড়াই আয়াতের বাহ্যিক অর্থ ছেড়ে দেওয়া হয়। অন্য মতে এটি আদম সন্তানদের আমলের কিতাব, যাতে তিনি সে অনুযায়ী তাদের হিসাব নেন। কুরতুবী আর বাগাভী দুজন দুই অর্থ আগে এনেছেন, কেউ অন্যজনের মত খণ্ডন করেননি। এ লেখাও এসব ব্যাখ্যার কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bone the Earth Leaves",
          "bn": "যে হাড় মাটি রেখে দেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings one hadith to this verse, introduced with the words in the Sahih. It is in Sahih Muslim, number 2955b, and the English of the edition consulted reads in full: Abu Huraira reported Allah's Messenger (ﷺ) as saying: The earth would consume all of the son of Adam except his tailbone. From it he was created, and from it he will be recreated (on the Day of Resurrection). The Arabic name of the bone is 'ajb adh-dhanab. Muslim placed the report in his Sahih, which is the collector's own judgement of it, and nothing more is claimed here.",
            "bn": "কুরতুবী এ আয়াতের আলোচনায় একটি হাদীস আনেন, শুরু করেন 'সহীহ গ্রন্থে আছে' বলে। হাদীসটি সহীহ মুসলিম ২৯৫৫খ-এ আছে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: আদম সন্তানের সবটুকুই মাটি খেয়ে ফেলবে, শুধু তার মেরুদণ্ডের শেষ প্রান্তের হাড়টুকু ছাড়া। তা থেকেই তাকে সৃষ্টি করা হয়েছে, আর তা থেকেই (কিয়ামতের দিন) তাকে আবার গড়া হবে। আরবিতে হাড়টির নাম আজবুয যানাব। ইমাম মুসলিম বর্ণনাটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। এটাই সংকলকের নিজের বিচার, এর বেশি কোনো দাবি এখানে করা হচ্ছে না।"
          },
          {
            "en": "The hadith is not reported as an explanation of this verse; al-Qurtubi places it here because both speak of what the earth eats. Read side by side, the verse says that whatever the earth takes is known to Allah, and the hadith says that the earth does not take everything. Al-Qurtubi follows it with a further statement of his own about the bodies of prophets, awliya' and martyrs, giving no source in this place and referring the reader to his book at-Tadhkira. It is noted here as his and not built upon. None of the tafsirs consulted gives an occasion of revelation for the verse.",
            "bn": "হাদীসটি এ আয়াতের ব্যাখ্যা হিসেবে বর্ণিত হয়নি। কুরতুবী একে এখানে এনেছেন, কারণ দুটিই মাটি যা খায় তার কথা বলে। পাশাপাশি পড়লে আয়াত বলে, মাটি যা কিছু নেয়, আল্লাহ তা জানেন। আর হাদীস বলে, মাটি সবকিছু নিয়ে নেয় না। এরপর কুরতুবী নবী, ওলী ও শহীদদের দেহ সম্পর্কে নিজের পক্ষ থেকে আরেকটি কথা যোগ করেন। এখানে তিনি কোনো সূত্র দেন না, পাঠককে নিজের আত-তাযকিরা গ্রন্থের দিকে পাঠান। কথাটি এখানে তাঁর কথা হিসেবেই উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির শানে নুযূল উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Safe Until the Return",
          "bn": "ফিরে আসা পর্যন্ত গচ্ছিত"
        },
        "p": [
          {
            "en": "The verse answers people who denied the return and said so in the words 50:3 quotes. It describes their doubt and Allah's reply to it, and nothing more. It is not a label for any person or community today, and it licenses nothing against anyone living. The surah moves on at once: 50:5 turns from the argument to the arguers, who denied the truth when it came and so are in a confused affair, and 50:12 and 50:13 later name peoples before them who also denied.",
            "bn": "আয়াতটি সেই লোকদের জবাব, যারা ফিরে আসাকে অস্বীকার করেছিল, আর ৫০:৩ আয়াতে উদ্ধৃত কথায় তা বলেছিল। আয়াত তাদের সংশয় আর তার উপর আল্লাহর জবাব বর্ণনা করে, এর বেশি কিছু নয়। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের গায়ে লাগানোর তকমা এটি নয়। কোনো জীবিত মানুষের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। সূরাটি সঙ্গে সঙ্গে সামনে এগোয়। ৫০:৫ আয়াত যুক্তি থেকে সরে যুক্তিদাতাদের দিকে ফেরে: সত্য আসার পর তারা তা অস্বীকার করেছে, তাই তারা এক এলোমেলো অবস্থায় পড়ে আছে। পরে ৫০:১২ ও ৫০:১৩ আয়াত তাদের আগের এমন জাতিগুলোর নাম নেয়, যারা একইভাবে অস্বীকার করেছিল।"
          },
          {
            "en": "For a reader who believes, the verse speaks first to grief. Most of us have stood at a grave and watched the earth close over someone loved, and felt that the person had gone somewhere past all reach. The verse does not deny what the earth does. It names it plainly: the earth diminishes them. But it sets beside that fact a larger truth. What the earth takes, Allah knows, part by part, and with Him is a record that neither fades nor changes. Loss is real in our sight, and not in His.",
            "bn": "যে পাঠক ঈমান রাখেন, তাঁর কাছে আয়াতটি প্রথমে কথা বলে শোকের ভাষায়। আমাদের অনেকেই কবরের পাশে দাঁড়িয়ে দেখেছি, প্রিয় কারও উপর মাটি চাপা পড়ছে। মনে হয়েছে, মানুষটা এমন কোথাও চলে গেল, যেখানে আর নাগাল পাওয়া যায় না। মাটি যা করে, আয়াত তা অস্বীকার করে না, সোজাসুজি বলে দেয়: মাটি তাদের ক্ষয় করে। কিন্তু এর পাশে রাখে আরও বড় এক সত্য। মাটি যা নেয়, আল্লাহ তার প্রতিটি অংশ জানেন। আর তাঁর কাছে এমন কিতাব আছে, যা মোছে না, বদলায়ও না। হারানোটা সত্যি, তবে আমাদের চোখে, তাঁর কাছে নয়।"
          },
          {
            "en": "The same verse also speaks to the careless. Al-Muyassar and as-Sa'di describe the record as holding everything that happens to people in their lives as well as after their deaths. If the knowledge reaches the dust of a body scattered through the ground, it reaches the hours of a life spent above it. The question the verse leaves with the reader is a quiet one. Not whether Allah can bring back what the earth has taken, since that was the deniers' question, but what the unfading record will hold when He does.",
            "bn": "একই আয়াত উদাসীনকেও কিছু বলে। মুয়াসসার ও সা'দীর বর্ণনায়, মানুষের জীবনে আর মৃত্যুর পরে যা কিছু ঘটে, সবই সেই কিতাবে আছে। যে জ্ঞান মাটির ভেতরে ছড়িয়ে পড়া দেহের ধুলো পর্যন্ত পৌঁছে, সে জ্ঞান মাটির উপরে কাটানো জীবনের প্রতিটি প্রহরেও পৌঁছে। আয়াত পাঠকের কাছে একটি নিঃশব্দ প্রশ্ন রেখে যায়। মাটি যা নিয়েছে, আল্লাহ তা ফিরিয়ে আনতে পারেন কি না, সে প্রশ্ন ছিল অস্বীকারকারীদের। পাঠকের প্রশ্ন অন্য: তিনি যখন ফিরিয়ে আনবেন, সেই অমলিন কিতাবে তখন কী লেখা পাওয়া যাবে?"
          }
        ]
      }
    ]
  },
  "50:5": {
    "sections": [
      {
        "h": {
          "en": "What the Argument Was Hiding",
          "bn": "যুক্তির আড়ালে যা ছিল"
        },
        "p": [
          {
            "en": "Bal kadhdhabu bi-l-haqqi lamma ja'ahum fa-hum fi amrin marij: rather, they denied the truth when it came to them, so they are in a confused affair. The verse has nine Arabic words. In 50:3 the deniers had called a return after death far-fetched, and 50:4 had answered them from Allah's knowledge. Now the surah leaves the objection and speaks about the objectors. A bal, rather, had already opened 50:2, where it introduced their wonder at a warner. The bal of this verse goes further in and names what they did.",
            "bn": "বাল কাযযাবূ বিলহাক্কি লাম্মা জাআহুম ফাহুম ফী আমরিম মারীজ: বরং সত্য যখন তাদের কাছে এল, তারা তা অস্বীকার করল, তাই তারা এক এলোমেলো অবস্থায় পড়ে আছে। আরবিতে নয়টি শব্দ। ৫০:৩ আয়াতে অস্বীকারকারীরা মৃত্যুর পর ফিরে আসাকে বহু দূরের কথা বলেছিল। ৫০:৪ আয়াত আল্লাহর জ্ঞানের কথা দিয়ে তার জবাব দিয়েছে। এবার সূরা আপত্তি ছেড়ে আপত্তিকারীদের কথা তোলে। ৫০:২ আয়াতও শুরু হয়েছিল 'বাল' বা 'বরং' দিয়ে, সেখানে ছিল সতর্ককারীকে দেখে তাদের বিস্ময়। এ আয়াতের 'বরং' আরও ভেতরে ঢোকে, আর তারা আসলে কী করেছে তা নাম ধরে বলে।"
          },
          {
            "en": "At-Tabari hears the bal as a judgement on that earlier speech. These idolaters, who asked whether they would return once they were dust, were not right in what they said; rather, they denied the truth. As-Sa'di says the talk that came from them was only stubbornness and denial. Ibn Kathir says that Allah here makes plain the cause of their disbelief, their obstinacy, and their treating as far what is not far. On all three readings, the question about dust was not the root of the matter. The denial was.",
            "bn": "তাবারী এই 'বাল'-এ শোনেন তাদের আগের কথার উপর একটি রায়। মাটি হয়ে যাওয়ার পর আবার ফেরা হবে কি না, এ প্রশ্ন যে মুশরিকরা তুলেছিল, তাদের কথা ঠিক ছিল না; বরং তারা সত্যকে অস্বীকার করেছে। সা'দী বলেন, তাদের মুখ থেকে যা বেরিয়েছে, তা নিছক জেদ আর অস্বীকার। ইবন কাসীরের ভাষায়, আল্লাহ এখানে খুলে বলেছেন কেন তাদের এই কুফরি, এই জেদ, আর যা দূরের নয় তাকে দূরের ভাবা। তিনজনের ব্যাখ্যা থেকেই বোঝা যায়, মাটি হওয়ার প্রশ্নটা গোড়ার কথা ছিল না। গোড়ায় ছিল অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Truth at the Door",
          "bn": "দুয়ারে এসে দাঁড়ানো সত্য"
        },
        "p": [
          {
            "en": "Which truth did they deny? At-Tabari answers that it is the Qur'an, and he brings Qatada saying the same: they denied the Qur'an. Al-Baghawi and the Muyassar agree. Al-Qurtubi relays from al-Mawardi that this is everyone's view, yet he goes on to record two others, each introduced with qila, it is said: that the truth here is Islam, and that it is Muhammad ﷺ. He does not argue for or against either. In practice the three are hard to pull apart, since the Messenger ﷺ brought the Book, and the Book calls to Islam.",
            "bn": "কোন সত্য তারা অস্বীকার করেছিল? তাবারীর উত্তর, কুরআন। কাতাদার কথাও তিনি আনেন: তারা কুরআনকে অস্বীকার করেছে। বাগাভী আর মুয়াসসারও তা-ই বলেন। কুরতুবী মাওয়ার্দীর বরাতে জানান, এটাই সবার মত। তবু এরপর তিনি 'বলা হয়' কথা দিয়ে আরও দুটি মত তুলে ধরেন: সত্য মানে এখানে ইসলাম, আর সত্য মানে মুহাম্মাদ ﷺ। কোনোটির পক্ষে বা বিপক্ষে তিনি যুক্তি দেন না। বাস্তবে তিনটিকে আলাদা করাও কঠিন। রাসূল ﷺ কিতাব নিয়ে এসেছেন, আর কিতাব ডাকে ইসলামের দিকে।"
          },
          {
            "en": "As-Sa'di describes this truth as the highest kind of truthfulness. To the words when it came to them, at-Tabari adds a short phrase: from Allah. What follows is this article's own observation, not a commentator's. The verse places the denial at the moment of arrival. It mentions no pause in which the message was weighed, tested and found wanting. The truth came, and they denied it. A refusal that quick tells us something about the one who refuses. It does not show any fault in what was refused.",
            "bn": "সা'দী এ সত্যকে বলেন সত্যবাদিতার সবচেয়ে উঁচু স্তর। 'যখন তাদের কাছে এল' অংশে তাবারী ছোট্ট একটি কথা জুড়ে দেন: আল্লাহর কাছ থেকে। এরপরের কথাটুকু কোনো তাফসীরকারের নয়, এ লেখার নিজের পর্যবেক্ষণ। আয়াতটি অস্বীকারকে বসায় ঠিক আগমনের মুহূর্তে। মাঝখানে এমন কোনো বিরতির কথা নেই, যখন বার্তাটি ভেবে দেখা হয়েছে, যাচাই করা হয়েছে, তারপর তাতে ভুল পাওয়া গেছে। সত্য এল, আর তারা অস্বীকার করে বসল। এত দ্রুত ফিরিয়ে দেওয়া থেকে জানা যায় যে ফেরাল তার কথা। যা ফেরানো হলো, তাতে কোনো খুঁত এতে প্রমাণ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Glosses for Marij",
          "bn": "মারীজের সাত অর্থ"
        },
        "p": [
          {
            "en": "The verse then says where that left them: fi amrin marij. The commentators explain marij with a whole family of words. Ibn Zayd, in at-Tabari, says it means mukhtalit, mixed up. Sa'id ibn Jubayr and Mujahid say multabis, unclear. At-Tabari's own paraphrase joins the two: they are in an affair that is mixed up and unclear to them, and they do not know what is true in it from what is false. Al-Qurtubi gives the sense of unclear from al-Hasan too, and from Qatada he gives mukhtalif, differing.",
            "bn": "এরপর আয়াত জানায়, এতে তারা কোথায় গিয়ে পড়ল: ফী আমরিম মারীজ। মারীজ বোঝাতে তাফসীরকারেরা একগুচ্ছ শব্দ আনেন। তাবারীর বর্ণনায় ইবন যায়দ বলেন মুখতালিত, মিশে একাকার। সাঈদ ইবন জুবাইর আর মুজাহিদ বলেন মুলতাবিস, অস্পষ্ট ও ঘোলাটে। তাবারীর নিজের ব্যাখ্যায় দুটি অর্থ এক হয়ে যায়: তারা এমন এক ব্যাপারে পড়ে আছে, যা তাদের কাছে মিশে ঘোলাটে হয়ে গেছে; তার কোনটা হক আর কোনটা বাতিল, তারা চেনে না। কুরতুবী হাসান থেকেও অস্পষ্ট অর্থটি আনেন, আর কাতাদা থেকে আনেন মুখতালিফ, নানা রকম।"
          },
          {
            "en": "From Ibn 'Abbas (RA) at-Tabari records three answers through three chains. In one, marij is munkar, a thing strange and not recognised. In another it is mukhtalif, differing. In the third, they are in an affair of dalala, straying. Al-Qurtubi relays a fourth from him through 'Imran ibn Abi 'Ata': mixed up. He also gives fasid, corrupt, from Abu Hurayra (RA), and mutaghayyir, changing, under it is said. Ma'arif al-Qur'an explains how corrupt fits: a thing mixed up with different elements generally becomes spoiled.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে তাবারী তিন সনদে তিনটি উত্তর আনেন। একটিতে মারীজ মানে মুনকার, অচেনা ও অদ্ভুত জিনিস। আরেকটিতে মুখতালিফ, নানা রকম। তৃতীয়টিতে তারা আছে দালালায়, মানে পথহারা অবস্থায়। কুরতুবী ইমরান ইবন আবি আতার সূত্রে তাঁর থেকে চতুর্থ একটি উত্তর আনেন: মিশে একাকার। আবু হুরায়রা (রাঃ) থেকে তিনি আনেন ফাসিদ, নষ্ট; আর 'বলা হয়' দিয়ে আনেন মুতাগাইয়ির, বদলে যাওয়া। নষ্ট অর্থটি কীভাবে খাপ খায়, মাআরিফুল কুরআন তা বুঝিয়ে দেয়: নানা উপাদান মিশে গেলে জিনিস সাধারণত নষ্ট হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Steps to One Meaning",
          "bn": "চার ধাপে এক অর্থ"
        },
        "p": [
          {
            "en": "At-Tabari does not ask the reader to choose. The expressions differ, he says, but their meanings are close, and he shows how one leads to the next. A thing that is differing and unclear has a meaning that is hard to make out. If it is like that, it is munkar, unrecognised, because what is recognised, the ma'ruf, is plain and evident. And if it is not recognised, it is without doubt straying, because guidance is plain and has no unclearness in it.",
            "bn": "তাবারী পাঠককে এর মধ্যে একটি বেছে নিতে বলেন না। তাঁর কথা হলো, শব্দ আলাদা হলেও অর্থগুলো কাছাকাছি। একটি থেকে আরেকটিতে কীভাবে পৌঁছানো যায়, তাও তিনি দেখান। যে জিনিস নানা রকম আর ঘোলাটে, তার অর্থ বোঝা কঠিন। এমন হলে তা মুনকার বা অচেনা, কারণ যা চেনা, যাকে মারূফ বলে, তা তো স্পষ্ট ও পরিষ্কার। আর যা চেনা নয়, তা নিঃসন্দেহে পথহারা অবস্থা, কারণ হিদায়াত স্পষ্ট, তাতে ঘোলাটে কিছু নেই।"
          },
          {
            "en": "Al-Qurtubi comes to a similar place in fewer words: after mixed, differing and unclear, he says that the meaning is close. Ibn Kathir sets several of the glosses together as one definition: what is differing, disturbed, unclear and strange. So the list describes one condition from several sides. The surah comes back to it in 50:15, where the deniers are fi labsin, in confusion, about a new creation. Labs shares its root with multabis, the gloss of Sa'id ibn Jubayr and Mujahid; that link is this article's own.",
            "bn": "কুরতুবী আরও অল্প কথায় কাছাকাছি জায়গায় পৌঁছান: মিশে একাকার, নানা রকম আর অস্পষ্ট, এই অর্থগুলো দিয়ে তিনি বলেন, অর্থ কাছাকাছি। ইবন কাসীর কয়েকটি অর্থ মিলিয়ে একটিই সংজ্ঞা দেন: যা নানা রকম, অস্থির, ঘোলাটে আর অচেনা। তালিকাটি তাই একই অবস্থাকে কয়েক দিক থেকে দেখায়। ৫০:১৫ আয়াতে সূরা আবার এ কথায় ফেরে, সেখানে অস্বীকারকারীরা নতুন সৃষ্টি নিয়ে 'ফী লাবস', মানে বিভ্রান্তিতে। লাবস আর মুলতাবিস একই ধাতুর শব্দ, আর মুলতাবিস হলো সাঈদ ইবন জুবাইর ও মুজাহিদের দেওয়া অর্থ। এ যোগসূত্রটুকু এ লেখার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ring on a Thinned Finger",
          "bn": "শুকনো আঙুলে ঢিলে আংটি"
        },
        "p": [
          {
            "en": "Behind the glosses is a root with a picture in it. The origin of marj, al-Qurtubi says, is disturbance and looseness. People say it of a ring: marija al-khatam fi isba'i, the ring has come loose on my finger, when the finger has grown thin. They say it too of people's affairs and of the affair of religion. At-Tabari has the same expression for people, marija amr an-nas, said when their affair becomes mixed up and is left untended.",
            "bn": "এসব অর্থের পেছনে আছে এক ধাতু, আর সেই ধাতুর ভেতরে আছে একটি ছবি। কুরতুবী বলেন, মারজ শব্দের মূল অর্থ অস্থিরতা আর নড়বড়ে হওয়া। আংটির বেলায় বলা হয়, মারিজাল খাতামু ফী ইসবাঈ: আঙুল শুকিয়ে যাওয়ায় আংটিটা আমার আঙুলে ঢিলে হয়ে গেছে। মানুষের অবস্থা আর দ্বীনের অবস্থার বেলায়ও কথাটি চলে। তাবারীও মানুষের বেলায় একই কথা আনেন, মারিজা আমরুন নাস। মানুষের ব্যাপার যখন মিশে একাকার হয় আর দেখাশোনা ছাড়া পড়ে থাকে, তখন এমন বলা হয়।"
          },
          {
            "en": "The image is worth a moment, as a reflection and not as tafsir. The ring in that saying is the same ring it always was. What has changed is the finger, which no longer holds it firmly. In other verses the root describes other things: a flame of fire in 55:15, and two seas let loose in 55:19, each treated in its own reflection. Here it describes people whose own affair no longer sits firmly in its place.",
            "bn": "ছবিটার কাছে একটু থামা যায়, তবে তাফসীর হিসেবে নয়, ভাবনা হিসেবে। আংটিটা আগে যেমন ছিল, তেমনই আছে। বদলে গেছে আঙুল, সে আর আংটিকে শক্ত করে ধরে রাখতে পারছে না। একই ধাতু অন্য আয়াতে অন্য জিনিস বোঝায়: ৫৫:১৫ আয়াতে আগুনের শিখা, ৫৫:১৯ আয়াতে ছেড়ে দেওয়া দুই সাগর। সেগুলোর আলোচনা সেখানেই আছে। এখানে কথাটি এমন মানুষদের নিয়ে, যাদের নিজেদের ব্যাপারই আর জায়গামতো স্থির নেই।"
          },
          {
            "en": "Al-Qurtubi also points to a hadith that uses the word. Abu Dawud has it in two versions from 'Abdullah ibn 'Amr (RA), numbers 4342 and 4343, and gives no grading with either. Its subject is a time when people's covenants become marijat, and the Prophet ﷺ interlaced his fingers to show it. Al-Qurtubi's wording matches neither version exactly. The report shows the word in use; it is not a comment on this verse. None of the commentaries read here brings a hadith that explains 50:5.",
            "bn": "কুরতুবী এমন একটি হাদিসের কথাও বলেন, যেখানে শব্দটি এসেছে। আবু দাউদে আবদুল্লাহ ইবন আমর (রাঃ) থেকে এর দুটি বর্ণনা আছে, নম্বর ৪৩৪২ ও ৪৩৪৩। কোনোটির সঙ্গেই তিনি হাদিসের মান উল্লেখ করেননি। বিষয়টি এমন এক সময়, যখন মানুষের অঙ্গীকার মারিজাত হয়ে যাবে; তা বোঝাতে নবী ﷺ এক হাতের আঙুল আরেক হাতের আঙুলে ঢুকিয়ে দেখান। কুরতুবীর শব্দ দুটির কোনোটির সঙ্গেই হুবহু মেলে না। এ বর্ণনা শব্দটির ব্যবহার দেখায়, আয়াতের ব্যাখ্যা দেয় না। এ লেখার জন্য পড়া কোনো তাফসীরেই ৫০:৫ আয়াতের ব্যাখ্যায় কোনো হাদিস আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name Stayed Put",
          "bn": "কোনো নামই টিকল না"
        },
        "p": [
          {
            "en": "What did this mixed-up affair look like? The commentators point to the names the deniers used. Ad-Dahhak and Ibn Zayd, in al-Qurtubi, say that they called the Prophet ﷺ a sorcerer one time, a poet another and a soothsayer another. As-Sa'di lists sorcerer, madman and poet. The reflections on 21:5 and 51:9 take up those labels, so here they are only mentioned. Ibn Kathir finds the same state in 51:8: you are in speech that differs.",
            "bn": "এই এলোমেলো অবস্থাটা দেখতে কেমন ছিল? তাফসীরকারেরা দেখান, অস্বীকারকারীরা কত নামে ডাকছিল। কুরতুবীর বর্ণনায় দাহহাক আর ইবন যায়দ বলেন, নবী ﷺ-কে তারা একবার বলত জাদুকর, একবার কবি, একবার গণক। সা'দীর তালিকায় আছে জাদুকর, পাগল আর কবি। ২১:৫ ও ৫১:৯ আয়াতের আলোচনায় এসব নামের কথা আছে, তাই এখানে শুধু উল্লেখটুকুই থাকল। ইবন কাসীর একই অবস্থা দেখতে পান ৫১:৮ আয়াতে: তোমরা তো নানা রকম কথার মধ্যে পড়ে আছ।"
          },
          {
            "en": "The Book was treated the same way. Al-Baghawi relays from az-Zajjaj that they called the Qur'an magic one time, rajaz verse another and an invention another, so their affair was mixed up and unclear to them. As-Sa'di ties this to their breaking the Qur'an into pieces, which 15:91 speaks of, each saying about it what his own corrupt opinion required. The Muyassar sums up the result: they do not stay firm on anything, and nothing settles for them. What kept changing was the description, not the thing described.",
            "bn": "কিতাবের সঙ্গেও একই আচরণ হয়েছে। বাগাভী যাজ্জাজের বরাতে জানান, কুরআনকে তারা একবার বলত জাদু, একবার রাজায ছন্দের কবিতা, একবার বানানো কথা। ফলে তাদের ব্যাপারটা তাদের কাছেই মিশে ঘোলাটে হয়ে গিয়েছিল। সা'দী একে মেলান কুরআনকে টুকরো টুকরো করার সঙ্গে, যার কথা আছে ১৫:৯১ আয়াতে: প্রত্যেকের নিজের ভ্রান্ত মত যা চেয়েছে, কুরআন নিয়ে সে তা-ই বলেছে। ফলাফলটা মুয়াসসার অল্প কথায় বলে দেয়: তারা কোনো কিছুতেই অটল থাকে না, কোথাও থিতু হতে পারে না। বারবার বদলেছে তাদের বর্ণনা। যার বর্ণনা, তা বদলায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial First, Disorder After",
          "bn": "আগে অস্বীকার, পরে বিশৃঙ্খলা"
        },
        "p": [
          {
            "en": "The order of the verse matters. The denial is named first, and the confused state follows it with fa, so. Al-Baghawi brings two early authorities who state that order as a rule. Qatada said of this verse: whoever leaves the truth, his affair becomes mixed up for him and his religion becomes unclear to him. Al-Hasan said that no people ever left the truth without their affair falling into disorder. Neither of them offers the confusion as the reason for the denial. In both sayings it is what comes after.",
            "bn": "আয়াতে কথার ক্রমটা খেয়াল করার মতো। আগে অস্বীকারের কথা, তারপর 'ফা' বা 'তাই' দিয়ে এলোমেলো অবস্থার কথা। বাগাভী আগের যুগের দুজন আলেমের কথা আনেন, যাঁরা এই ক্রমকেই একটি নিয়ম হিসেবে বলেছেন। এ আয়াত সম্পর্কে কাতাদা বলেন, যে হক ছেড়ে দেয়, তার ব্যাপার তার কাছে এলোমেলো হয়ে যায় আর তার দ্বীন তার কাছে ঘোলাটে হয়ে যায়। হাসান বলেন, যে সম্প্রদায়ই হক ছেড়েছে, তাদের ব্যাপার এলোমেলো হয়ে গেছে। বিভ্রান্তিকে দুজনের কেউই অস্বীকারের কারণ হিসেবে দেখাননি। দুজনের কথাতেই তা আসে পরে।"
          },
          {
            "en": "Later commentators keep the rule. Ibn Kathir says that this is the state of everyone who departs from the truth: whatever he says after that is false. As-Sa'di says that whoever denies the truth is in a mixed-up affair, with no direction or resting place to be known for it, so that you see his affairs contradicting each other. Someone might expect that dropping a demanding truth would make life simpler. These sayings point the other way. In this article's own words, each new excuse has to carry the weight the truth was carrying, and none of them holds for long.",
            "bn": "পরের তাফসীরকারেরাও নিয়মটি ধরে রাখেন। ইবন কাসীর বলেন, হক থেকে যে-ই বেরিয়ে যায়, তার অবস্থা এমনই: এরপর সে যা-ই বলুক, তা বাতিল। সা'দী বলেন, যে-ই হককে অস্বীকার করে, সে এক এলোমেলো অবস্থায় থাকে, তার কোনো দিক বা স্থিরতা বোঝা যায় না; দেখবেন, তার এক বিষয় আরেক বিষয়ের উল্টো। কেউ ভাবতে পারে, কঠিন একটা সত্য ঝেড়ে ফেললে জীবন সহজ হয়ে যাবে। এসব কথা উল্টো দিকটাই দেখায়। এ লেখার নিজের ভাষায় বললে, সত্য যে ভার বইছিল, এবার প্রতিটি নতুন অজুহাতকে তা বইতে হয়, আর কোনোটিই বেশি দিন টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Honest Question Is Not This",
          "bn": "সৎ প্রশ্ন এই অস্বীকার নয়"
        },
        "p": [
          {
            "en": "These words have a setting. At-Tabari names the people meant as the idolaters who spoke in 50:3, and Ibn Kathir's English abridgement notes that the surah was revealed in Makkah. The verse describes what they did when the Qur'an reached them. It licenses nothing against any living person or community, and it gives no one the right to tell a confused or doubting neighbour that this verse is about them. The rule in the sayings above is best kept for testing oneself, not for sorting other people.",
            "bn": "এ কথাগুলোর একটা প্রেক্ষাপট আছে। তাবারী বলে দেন কাদের কথা হচ্ছে: ৫০:৩ আয়াতের কথাটি যে মুশরিকরা বলেছিল, তারা। আর ইবন কাসীরের ইংরেজি সংক্ষিপ্ত রূপে আছে, সূরাটি মক্কায় নাযিল হয়েছে। কুরআন তাদের কাছে পৌঁছালে তারা কী করেছিল, আয়াতটি তারই বর্ণনা। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। দ্বিধায় বা সংশয়ে থাকা কোনো প্রতিবেশীকে 'আয়াতটা তোমাকে নিয়েই' বলার অধিকারও কাউকে দেয় না। উপরের কথাগুলোর নিয়মটি নিজেকে যাচাই করার জন্য রাখাই ভালো, অন্যদের ভাগ করার জন্য নয়।"
          },
          {
            "en": "An honest question is also a different thing from this denial. Someone who asks how the dead can be raised because they want to know, and who is ready to accept an answer, has not refused a truth on its arrival. The next verse, 50:6, asks the deniers themselves whether they have not looked at the sky above them. A believer who meets a sincere questioner can answer patiently, admit what they do not know, and go with them to someone who does. Being unsure on the way to the truth is not the confusion of having left it.",
            "bn": "তা ছাড়া সৎ প্রশ্ন আর এই অস্বীকার এক জিনিস নয়। মৃতেরা কীভাবে আবার উঠবে, কেউ যদি জানার ইচ্ছা থেকে এ প্রশ্ন করে আর উত্তর মেনে নিতে তৈরি থাকে, সে তো কাছে আসা সত্যকে ফিরিয়ে দেয়নি। পরের আয়াত ৫০:৬ খোদ অস্বীকারকারীদেরই জিজ্ঞেস করে, তারা কি মাথার উপরের আকাশের দিকে তাকিয়ে দেখেনি? আন্তরিক প্রশ্নকারীর দেখা পেলে একজন মুমিন ধৈর্য ধরে উত্তর দিতে পারেন, যা জানেন না তা স্বীকার করতে পারেন, আর যিনি জানেন তাঁর কাছে তাকে সঙ্গে নিয়ে যেতে পারেন। সত্যের দিকে যেতে যেতে দ্বিধায় থাকা এক কথা, সত্য ছেড়ে এসে বিভ্রান্ত হওয়া আরেক কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "When Deeds Match the Words",
          "bn": "কথার সঙ্গে কাজের মিল"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at the deniers. He gives the other half of the picture in the same sentence: whoever follows the truth and believes in it, his affair has become straight, his path has become balanced, and his deed bears out his word. On one side is a life whose parts contradict each other. On the other is a life in which the tongue and the hand say the same thing. His sentence says nothing about temperament. It ties the steadiness to what a person follows.",
            "bn": "সা'দী অস্বীকারকারীদের কথা বলেই থামেন না। একই বাক্যে ছবির অন্য অর্ধেকটাও দেখান। যে হকের অনুসরণ করে আর তাকে সত্য বলে মানে, তার ব্যাপার সোজা হয়ে যায়, তার পথ ভারসাম্য পায়, আর তার কাজ তার কথাকে সত্য প্রমাণ করে। একদিকে এমন জীবন, যার এক অংশ আরেক অংশের উল্টো। অন্যদিকে এমন জীবন, যেখানে মুখ আর হাত একই কথা বলে। কার মেজাজ কেমন, সে কথা তিনি তোলেন না। মানুষ কিসের অনুসরণ করছে, স্থিরতাকে তিনি তার সঙ্গেই জুড়ে দেন।"
          },
          {
            "en": "His last phrase gives a test that is easy to use: does what I do bear out what I say? A person may notice that they explain a missed prayer one way to a friend, another way to a parent and a third way to themselves. When the explanations keep changing, something true may have been heard and put aside. Going back is then shorter than finding a better excuse. Return to what was put aside, do the next small part of it, and ask Allah to set your affair straight.",
            "bn": "তাঁর শেষ কথাটি থেকে নিজেকে যাচাই করার একটা সহজ প্রশ্ন পাওয়া যায়: আমার কাজ কি আমার কথাকে সত্য প্রমাণ করে? কেউ হয়তো খেয়াল করল, নামাজ ছুটে যাওয়ার কারণ সে বন্ধুকে বলে একরকম, মা-বাবাকে আরেক রকম, আর নিজেকে তৃতীয় রকম। অজুহাত যখন বারবার বদলায়, তখন হতে পারে কোনো সত্য কথা শোনা হয়েছিল, তারপর সরিয়ে রাখা হয়েছে। তখন আরও ভালো অজুহাত খোঁজার চেয়ে ফিরে যাওয়ার পথটাই ছোট। সরিয়ে রাখা সত্যটার কাছে ফিরে যান, তার পরের ছোট কাজটুকু করুন, আর আল্লাহর কাছে চান, তিনি যেন আপনার ব্যাপার সোজা করে দেন।"
          }
        ]
      }
    ]
  },
  "50:7": {
    "sections": [
      {
        "h": {
          "en": "Eyes Lowered to the Earth",
          "bn": "আকাশ থেকে চোখ নামে মাটিতে"
        },
        "p": [
          {
            "en": "Surah Qaf has just recorded a doubt. In 50:3 those who denied asked: when we have died and become dust, is that not a distant return? The reply does not open with an argument about bodies. In 50:6 it asks whether they have not looked at the sky above them, how it was built and adorned and has no rifts. Our verse, 50:7, then lowers the eyes from the sky to the ground: wa-l-arda madadnaha wa-alqayna fiha rawasiya wa-anbatna fiha min kulli zawjin bahij.",
            "bn": "সূরা কাফ এইমাত্র একটি সন্দেহের কথা তুলে ধরেছে। ৫০:৩ আয়াতে অস্বীকারকারীরা বলেছিল: আমরা মরে মাটি হয়ে গেলে আবার ফিরে আসব? এ তো বহু দূরের কথা! জবাবটা কিন্তু দেহ নিয়ে তর্ক দিয়ে শুরু হয়নি। ৫০:৬ আয়াত প্রশ্ন করে, তারা কি মাথার উপরের আকাশের দিকে তাকায়নি? দেখেনি, কীভাবে তা বানানো হয়েছে, সাজানো হয়েছে, আর তাতে কোনো ফাটল নেই? তারপর আমাদের আয়াত, ৫০:৭, চোখ আকাশ থেকে নামিয়ে আনে মাটিতে: ওয়াল আরদা মাদাদনাহা ওয়া আলকাইনা ফীহা রাওয়াসিয়া ওয়া আমবাতনা ফীহা মিন কুল্লি যাওজিম বাহীজ।"
          },
          {
            "en": "The verse is eleven Arabic words carried by three verbs, each in the first person plural: madadna, We spread; alqayna, We cast; anbatna, We made grow. Every act is Allah's alone, and every one can be checked by anyone who steps outside. As-Sa'di reads the verse as continuing the question of 50:6 and supplies the link in his own words: and to the earth, how We spread it out. On his reading, the looking that 50:6 asks for does not stop at the sky; it carries on down to the earth.",
            "bn": "আরবিতে আয়াতটি ১১টি শব্দের, আর তা দাঁড়িয়ে আছে তিনটি ক্রিয়ার উপর। তিনটিতেই আল্লাহ নিজে বলছেন ‘আমি’: মাদাদনা, আমি বিছিয়েছি; আলকাইনা, আমি ফেলে দিয়েছি; আমবাতনা, আমি উদ্গত করেছি। প্রতিটি কাজ একমাত্র আল্লাহর। আবার প্রতিটিই এমন, যে কেউ ঘর থেকে বেরোলেই নিজের চোখে মিলিয়ে নিতে পারে। সা'দী আয়াতটিকে ৫০:৬-এর প্রশ্নেরই ধারাবাহিকতা হিসেবে পড়েন, আর সংযোগটা নিজের ভাষায় জুড়ে দেন: আর পৃথিবীর দিকে, কীভাবে আমি তা বিছিয়েছি। তাঁর পাঠে ৫০:৬ যে তাকানোর কথা বলেছে, তা আকাশে গিয়ে থেমে যায় না, নেমে আসে পৃথিবী পর্যন্ত।"
          },
          {
            "en": "Why point to sky and earth when the dispute was about the dead? The English abridgement of Ibn Kathir, which treats 50:6 to 50:11 as one passage, answers that Allah shows His power by creating what is bigger than the thing they wondered at and thought impossible. Later in the same passage it cites 40:57: the creation of the heavens and the earth is greater than the creation of mankind. The earth of this verse is offered as evidence, not as scenery. Verse 50:8 then names whom the evidence serves, and the page on 50:9 follows that thread.",
            "bn": "বিতর্ক ছিল মৃতদের নিয়ে, তাহলে আকাশ আর পৃথিবীর দিকে আঙুল তোলা কেন? ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৫০:৬ থেকে ৫০:১১ পর্যন্ত আয়াতগুলোকে একসঙ্গে আলোচনা করে, আর এর জবাব দেয় এভাবে: তারা যে বিষয়ে অবাক হয়েছিল আর যাকে অসম্ভব ভেবেছিল, আল্লাহ তার চেয়েও বড় জিনিস সৃষ্টি করে নিজের কুদরত দেখিয়ে দিয়েছেন। একই আলোচনায় পরে সেখানে ৪০:৫৭ আয়াত উদ্ধৃত হয়েছে: আকাশমণ্ডলী ও পৃথিবীর সৃষ্টি মানুষের সৃষ্টির চেয়ে বড়। তাই এ আয়াতের পৃথিবী নিছক দৃশ্য নয়, প্রমাণ। এ প্রমাণ কার কাজে আসে, ৫০:৮ আয়াত তা বলে দেয়, আর ৫০:৯-এর পাতা সে সূত্র ধরে এগিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Widened and Laid Out",
          "bn": "চওড়া করে বিছানো জমিন"
        },
        "p": [
          {
            "en": "Madadnaha: We spread it out. The glosses gather around two ideas, width and laying out. At-Tabari says basatnaha, We laid it out. Ibn Kathir says wassa'naha wa-farashnaha, We made it wide and spread it as a floor, and the Muyassar uses the same pair. On this verse al-Qurtubi says only that its explanation came earlier, in Surah ar-Ra'd. There, on 13:3, he glosses the same verb as basata l-arda tulan wa-'ardan, He spread the earth in length and breadth, and notes that the earth's signs follow the heavens' signs, the order Qaf keeps here.",
            "bn": "মাদাদনাহা: আমি তাকে বিছিয়েছি। তাফসীরকারদের ব্যাখ্যা ঘুরেফিরে দুটি কথায় এসে দাঁড়ায়: প্রশস্ততা আর বিছিয়ে দেওয়া। তাবারী বলেন, বাসাতনাহা, আমি তাকে বিছিয়ে দিয়েছি। ইবন কাসীর বলেন, ওয়াসসা'নাহা ওয়া ফারাশনাহা, আমি তাকে প্রশস্ত করেছি আর মেঝের মতো পেতে দিয়েছি। মুয়াসসারও একই জোড়া শব্দ ব্যবহার করে। এ আয়াতে কুরতুবী শুধু এটুকু বলেন যে, এর ব্যাখ্যা আগে সূরা রা'দে এসে গেছে। সেখানে ১৩:৩ আয়াতে তিনি একই ক্রিয়ার অর্থ করেন: তিনি পৃথিবীকে দৈর্ঘ্যে ও প্রস্থে বিছিয়ে দিয়েছেন। তিনি এটাও লক্ষ করেন যে, আকাশের নিদর্শনের পরেই আসে পৃথিবীর নিদর্শন। সূরা কাফও এখানে সেই ক্রমই রেখেছে।"
          },
          {
            "en": "As-Sa'di measures the width by what it allows. Allah widened the earth, he says, until every living creature could dwell on it, settle there and make ready for all its needs. The English abridgement of Ibn Kathir has: We made it spacious and spread it out. On these readings the spreading is not a fact about distance for its own sake. It is room: ground laid out to walk on, build on and plant in, given before any of its people asked for it, and so ordinary that it is almost never noticed.",
            "bn": "সা'দী এই প্রশস্ততা মাপেন তা দিয়ে কী কী সম্ভব হয়েছে, সেই হিসাবে। তিনি বলেন, আল্লাহ পৃথিবীকে এতটা প্রশস্ত করেছেন যে প্রতিটি প্রাণী তাতে বাস করতে পারে, থিতু হতে পারে আর নিজের সব প্রয়োজনের জোগাড় করতে পারে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণেও আছে: আমি তাকে প্রশস্ত করেছি আর বিছিয়ে দিয়েছি। এই ব্যাখ্যাগুলোর আলোয় বিছানোটা নিছক দূরত্বের কোনো তথ্য নয়। এ হলো জায়গা: হাঁটার, ঘর তোলার আর চাষ করার জন্য পেতে রাখা জমিন। এর বাসিন্দারা চাওয়ার আগেই তা দেওয়া হয়েছে। আর জিনিসটা এত সাধারণ যে প্রায় কারও চোখেই পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Said It Rests On",
          "bn": "জমিন কিসের উপর, তাঁদের কথায়"
        },
        "p": [
          {
            "en": "Two commentators add a detail the verse does not state. Al-Baghawi says basatnaha 'ala wajhi l-ma', We spread it on the face of the water. Ibn Kathir, explaining the mountains, says the earth rests upon the current of the water that surrounds it on every side, and that is why it needed them to keep it from swaying.",
            "bn": "দুজন তাফসীরকার এমন একটি কথা যোগ করেন, যা আয়াতে বলা নেই। বাগাভী বলেন, আমি তাকে পানির উপরিভাগে বিছিয়েছি। ইবন কাসীর পাহাড়ের ব্যাখ্যায় বলেন, পৃথিবী স্থির হয়ে আছে চারদিক থেকে ঘিরে রাখা পানির স্রোতের উপর, আর এ কারণেই দুলে ওঠা ঠেকাতে পাহাড়ের প্রয়োজন হয়েছে।"
          },
          {
            "en": "These are their statements, made in their own centuries, and they are reported here as theirs. The wording of 50:7 is madadnaha, We spread it, and on what that gives the earth's people the commentators agree: room and ground laid out to live on. None of the other commentaries consulted for this verse raises the question of what lies beneath, and this page takes no side on it. The verse's own question, in 50:6, is about looking, and what it asks a person to see is the ground beneath them.",
            "bn": "এগুলো তাঁদের কথা। নিজ নিজ যুগে তাঁরা এসব কথা বলেছেন, আর এখানে তাঁদের কথা হিসেবেই উল্লেখ করা হলো। ৫০:৭ আয়াতের শব্দ মাদাদনাহা, আমি তাকে বিছিয়েছি। এতে পৃথিবীর বাসিন্দারা কী পায়, সে ব্যাপারে তাফসীরকারেরা একমত: থাকার মতো জায়গা আর বসবাসের জন্য পেতে রাখা জমিন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার আর কোনোটি পৃথিবীর নিচে কী আছে, সে প্রশ্ন তোলেনি। এ পাতাও সে বিষয়ে কোনো পক্ষ নিচ্ছে না। আয়াতের নিজের প্রশ্ন, ৫০:৬-এ, তাকানো নিয়ে। আর মানুষকে সে দেখতে বলে পায়ের নিচের মাটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains Cast to Hold It Still",
          "bn": "স্থির রাখতে ফেলা পাহাড়"
        },
        "p": [
          {
            "en": "Wa-alqayna fiha rawasiya: and We cast into it firm ones. The noun is left unsaid, and every commentator supplies it. At-Tabari: We placed in it firmly fixed mountains that rasat, stood firm, in the earth. Qatada, in a report at-Tabari carries, says simply that the rawasi are the mountains, and al-Baghawi writes jibalan thawabit, firm mountains. At 13:3 al-Qurtubi gives the singular, rasiya, and the reason for the name: the earth tarsu by them, is made firm by them, and irsa' means firmness. He cites lines of Arabic poetry for that usage.",
            "bn": "ওয়া আলকাইনা ফীহা রাওয়াসিয়া: আর আমি তাতে ফেলে দিয়েছি অটল জিনিস। বিশেষ্যটি আয়াতে উহ্য, তাফসীরকারেরা সবাই তা পূরণ করে দেন। তাবারী বলেন: আমি তাতে স্থাপন করেছি এমন অটল পাহাড়, যা জমিনে গেড়ে বসেছে। তাবারীর সনদে কাতাদা সোজা বলে দেন, রাওয়াসি মানে পাহাড়। বাগাভীও লেখেন, জিবালান সাওয়াবিত, অটল পাহাড়। ১৩:৩ আয়াতে কুরতুবী এর একবচন দেন রাসিয়া, আর নামের কারণও বলেন: পাহাড় দিয়ে পৃথিবী তারসূ, অর্থাৎ স্থির হয়। ইরসা মানে স্থিরতা। এ ব্যবহারের পক্ষে তিনি আরবি কবিতার পঙ্‌ক্তিও উদ্ধৃত করেন।"
          },
          {
            "en": "Three of them then give the purpose, and each names the people who live on the earth. Ibn Kathir: li-alla tamida bi-ahliha wa-tadtarib, so that it does not sway with its people and be shaken. The Muyassar: so that it does not tilt with its people. As-Sa'di: Allah anchored it with the mountains so that it would settle and not quake or heave like waves. The English abridgement of Ibn Kathir: to save the earth from shaking along with its inhabitants. The steadiness is described for the sake of those standing on it.",
            "bn": "এরপর তিনজন তাফসীরকার এর উদ্দেশ্য বলে দেন, আর প্রত্যেকেই পৃথিবীর বাসিন্দাদের কথা আনে। ইবন কাসীর বলেন, যাতে তা বাসিন্দাদের নিয়ে দুলে না ওঠে, কেঁপে না যায়। মুয়াসসার বলে, যাতে বাসিন্দাদের নিয়ে তা হেলে না পড়ে। সা'দী বলেন, আল্লাহ পাহাড় দিয়ে একে নোঙর করেছেন, যাতে তা স্থির থাকে, কাঁপতে না থাকে, ঢেউয়ের মতো দুলতে না থাকে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণও বলে, যাতে পৃথিবী বাসিন্দাদের নিয়ে কেঁপে না ওঠে। অর্থাৎ এই স্থিরতার কথা বলা হয়েছে তাদের জন্যই, যারা এর উপর দাঁড়িয়ে আছে।"
          },
          {
            "en": "Notice the verb. The verse says alqayna fiha, We cast into it: the mountains are spoken of as placed into the earth by Allah, not as something the earth produced of itself. Set beside the spreading, the verse gives two gifts that need each other. Ground that is wide but unsteady could not be lived on, and ground that is steady but cramped would leave no room. Room and stillness are both given, and neither was earned by those who walk on it today, under every house and every road.",
            "bn": "ক্রিয়াটির দিকে খেয়াল করুন। আয়াত বলছে আলকাইনা ফীহা, আমি তাতে ফেলে দিয়েছি। অর্থাৎ পাহাড়ের কথা এসেছে আল্লাহর রেখে দেওয়া জিনিস হিসেবে, পৃথিবী নিজে থেকে যা বের করেছে তেমন কিছু হিসেবে নয়। বিছানোর পাশে রাখলে আয়াতে দুটি দান পাওয়া যায়, যার একটি অন্যটি ছাড়া চলে না। জমিন চওড়া কিন্তু টলমল হলে সেখানে বাস করা যেত না। আবার স্থির কিন্তু সংকীর্ণ হলে জায়গাই থাকত না। জায়গা আর স্থিরতা দুটোই দান। আজ যারা এর উপর হাঁটে, প্রতিটি ঘর আর প্রতিটি রাস্তার নিচে, তাদের কেউ তা অর্জন করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kind, Colour or Pair",
          "bn": "প্রজাতি, রং, না জোড়া"
        },
        "p": [
          {
            "en": "Wa-anbatna fiha min kulli zawjin: and We made grow in it of every zawj. On this verse the commentators read zawj as a kind. At-Tabari: of every naw', kind, of beautiful plant. Al-Qurtubi and the Muyassar also say naw'. As-Sa'di says sinf, class: every class among the classes of plants. Ibn Kathir widens the list to all crops, fruits, plants and kinds. At 22:5, where the same words min kulli zawjin bahij close a verse about dry earth stirred by rain, al-Qurtubi glosses zawj as lawn, a colour or variety.",
            "bn": "ওয়া আমবাতনা ফীহা মিন কুল্লি যাওজ: আর আমি তাতে উদ্গত করেছি প্রত্যেক যাওজ থেকে। এ আয়াতে তাফসীরকারেরা যাওজের অর্থ করেন প্রকার বা প্রজাতি। তাবারী বলেন, সুন্দর উদ্ভিদের প্রত্যেক নাও', অর্থাৎ প্রজাতি থেকে। কুরতুবী আর মুয়াসসারও বলেন নাও'। সা'দী বলেন সিনফ, শ্রেণি: উদ্ভিদের সব শ্রেণির প্রতিটি থেকে। ইবন কাসীর তালিকাটা বড় করেন: সব রকমের শস্য, ফল, উদ্ভিদ আর প্রজাতি। ২২:৫ আয়াতের শেষে হুবহু এই শব্দগুলো আছে, মিন কুল্লি যাওজিম বাহীজ, যেখানে বৃষ্টিতে শুকনো মাটি জেগে ওঠার কথা। সেখানে কুরতুবী যাওজের অর্থ করেন লাওন, অর্থাৎ রং বা বৈচিত্র্য।"
          },
          {
            "en": "Ibn Kathir then sets 51:49 beside the verse: wa-min kulli shay'in khalaqna zawjayn la'allakum tadhakkarun, and of everything We created pairs, that you may remember. He quotes it without further comment, but it brings the word's other sense, pair, into view. At 13:3, on the dual zawjayn, al-Qurtubi records a disagreement. Abu 'Ubayda said a zawj is one and can also be two. Al-Farra' said the two there are male and female, and al-Qurtubi calls that against the text. A third reading, given with qila, makes them two types, such as sweet and sour.",
            "bn": "এরপর ইবন কাসীর আয়াতটির পাশে রাখেন ৫১:৪৯: আর প্রত্যেক জিনিস আমি জোড়ায় জোড়ায় সৃষ্টি করেছি, যাতে তোমরা উপদেশ গ্রহণ করো। তিনি আয়াতটি উদ্ধৃত করেই থামেন, আর কিছু বলেন না। তবে এতে শব্দটির আরেক অর্থ, জোড়া, সামনে চলে আসে। ১৩:৩ আয়াতে দ্বিবচন যাওজাইন নিয়ে কুরতুবী একটি মতভেদ উল্লেখ করেন। আবু উবায়দা বলেন, যাওজ মানে একটিও হয়, দুটিও হয়। ফাররা বলেন, সেখানে দুটি মানে পুরুষ ও স্ত্রী। কুরতুবীর মতে এ কথা আয়াতের বক্তব্যের বিপরীত। 'বলা হয়' দিয়ে আনা তৃতীয় এক মতে দুটি মানে দুই ধরন, যেমন মিষ্টি আর টক।"
          },
          {
            "en": "That discussion belongs to 13:3, and it is reported here only to show the range the word carries. On 50:7 itself the commentators consulted agree on kind, and the weight of the phrase falls on kull, every. The verse does not list species. It gathers them all into a single word and then leaves the reader to fill it from what they have seen: grain and grass, palm and vine, the weed at the roadside and the tree in the courtyard, each a kind of its own, and each counted.",
            "bn": "ওই আলোচনা ১৩:৩ আয়াতের। এখানে তা আনা হলো শুধু এটুকু দেখাতে যে, শব্দটি কত দূর পর্যন্ত অর্থ বহন করে। ৫০:৭ আয়াতে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো প্রকার অর্থেই একমত। আর বাক্যাংশের ভার পড়েছে কুল্লি শব্দে: প্রত্যেক। আয়াত প্রজাতির তালিকা দেয় না। সবগুলোকে এক শব্দে জড়ো করে পাঠকের হাতে ছেড়ে দেয়, যেন নিজের দেখা জিনিস দিয়ে তিনি তা ভরে নেন। ধান আর ঘাস, খেজুর আর আঙুরলতা, রাস্তার ধারের আগাছা আর উঠানের গাছ। প্রত্যেকটি আলাদা এক প্রকার, আর প্রত্যেকটিই হিসাবের মধ্যে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Beauty That Gladdens the Eye",
          "bn": "যে সৌন্দর্যে চোখ জুড়ায়"
        },
        "p": [
          {
            "en": "Bahij closes the verse, and at-Tabari says it plainly: every kind of beautiful plant, and that is the bahij. He adds that the people of interpretation said the same, and gives three reports. By a chain to Ibn Abbas: bahij, he says, means hasan, beautiful. From Qatada: of every beautiful zawj. And Ibn Wahb asked Ibn Zayd whether al-bahij is that which is beautiful to look at. He said yes. The earliest glosses on record here are brief, and the word they keep returning to is beauty.",
            "bn": "আয়াতের শেষ শব্দ বাহীজ। তাবারী সোজা কথায় বলেন: সুন্দর উদ্ভিদের প্রত্যেক প্রকার, আর সেটাই বাহীজ। তিনি যোগ করেন, তাফসীরবিদেরাও এমনই বলেছেন, আর তিনটি বর্ণনা উল্লেখ করেন। এক সনদে ইবন আব্বাস (রাঃ) থেকে: বাহীজ মানে হাসান, সুন্দর। কাতাদা থেকে: প্রত্যেক সুন্দর যাওজ থেকে। আর ইবন ওয়াহব ইবন যায়দকে জিজ্ঞেস করেছিলেন, বাহীজ কি সেই জিনিস, যা দেখতে সুন্দর? তিনি বলেছিলেন, হ্যাঁ। এখানে পাওয়া প্রাচীনতম ব্যাখ্যাগুলো সংক্ষিপ্ত, আর সেগুলো বারবার ফিরে আসে একই শব্দে: সৌন্দর্য।"
          },
          {
            "en": "The later commentators keep the word and add the viewer. Ibn Kathir: hasan nadir, beautiful and fresh. Al-Qurtubi: beautiful, gladdening those who look at it. Al-Baghawi: beautiful and noble, a thing people are delighted by, that is, made glad. At 22:5 al-Qurtubi takes hasan from Qatada, adds that it delights whoever sees it, and gives the usage abhajani, it pleased me by its beauty. So bahij is defined by what it does to the viewer. On these glosses, the gladness a plant gives whoever sees it is part of the sign.",
            "bn": "পরের তাফসীরকারেরা শব্দটি রাখেন, সঙ্গে যোগ করেন দর্শককে। ইবন কাসীর বলেন, হাসান নাদির: সুন্দর ও সতেজ। কুরতুবী বলেন: সুন্দর, যারা দেখে তাদের মন খুশি করে। বাগাভী বলেন: সুন্দর ও উৎকৃষ্ট, যা দেখে মানুষ আনন্দ পায়, অর্থাৎ খুশি হয়। ২২:৫ আয়াতে কুরতুবী কাতাদা থেকে হাসান অর্থটি নেন, যোগ করেন যে, যে-ই দেখে তাকেই তা আনন্দ দেয়, আর আরবদের ব্যবহার দেখান: আবহাজানী, অর্থাৎ এর সৌন্দর্য আমাকে মুগ্ধ করেছে। তাই বাহীজের সংজ্ঞা দর্শকের উপর তার প্রভাব দিয়ে। এই ব্যাখ্যাগুলো অনুযায়ী, দেখে মনে যে খুশি জাগে, সেটাও নিদর্শনের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Delight First, Then Food",
          "bn": "আগে আনন্দ, পরে আহার"
        },
        "p": [
          {
            "en": "Two commentators hold beauty and use in one sentence. The Muyassar: every kind that is hasan al-manzar nafi', beautiful to look at and useful, pleasing and delighting whoever looks at it. As-Sa'di heaps up the verbs of seeing: plants that gladden their viewer, amaze their beholder and cool the eye of whoever gazes at them. Only then does he name the use: for the food of the children of Adam, the food of their livestock and their other benefits.",
            "bn": "দুজন তাফসীরকার সৌন্দর্য আর উপকার এক বাক্যে ধরে রাখেন। মুয়াসসার বলে: প্রত্যেক প্রকার, যা দেখতে সুন্দর আর কাজেও লাগে, যে তাকায় তাকে খুশি করে, আনন্দ দেয়। সা'দী দেখার ক্রিয়া একটার পর একটা সাজান: এমন উদ্ভিদ, যা দর্শকের মন খুশি করে, যে দেখে তাকে বিস্মিত করে, আর যে চেয়ে থাকে তার চোখ জুড়িয়ে দেয়। এরপরই তিনি উপকারের কথা আনেন: আদম সন্তানের আহার, তাদের পশুর আহার আর তাদের অন্যান্য প্রয়োজন।"
          },
          {
            "en": "As-Sa'di's comment then runs on into the following verses, naming grapes, pomegranates, citron and apples, tall palms, and reaped grain of wheat, barley, maize, rice and millet. Those belong to 50:9 and 50:10 and their page. What matters here is the order of his sentence: delight first, food after, and neither cancelling the other. The verse itself gives the plants a single quality, bahij. Provision is named two verses later, in 50:11, as rizq for the servants.",
            "bn": "এরপর সা'দীর আলোচনা গড়িয়ে যায় পরের আয়াতগুলোতে। সেখানে তিনি আঙুর, ডালিম, উতরুজ্জ নামের বড় লেবু আর আপেলের নাম নেন, উঁচু খেজুর গাছের কথা বলেন, আর কাটা শস্যের মধ্যে গম, যব, ভুট্টা, চাল ও বাজরার নাম নেন। সেসব ৫০:৯ ও ৫০:১০ আয়াতের বিষয়, তাদের পাতায় আলোচিত। এখানে যা দেখার, তা তাঁর বাক্যের ক্রম: আগে আনন্দ, পরে আহার, আর কোনোটি অন্যটিকে বাতিল করে না। আয়াত নিজে উদ্ভিদের একটিমাত্র গুণের নাম নেয়: বাহীজ। রিযকের কথা আসে দুই আয়াত পরে, ৫০:১১-এ, বান্দাদের জীবিকা হিসেবে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none reports an occasion of revelation; they read it as one step in the surah's reply to the doubt of 50:3. So no narration is quoted here. Their work on the verse is almost wholly about words: what madd, rawasi, zawj and bahij mean, and what each of them gives the people who live on the earth.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনোটি শানে নুযূলও বর্ণনা করেনি। তাঁরা আয়াতটিকে পড়েছেন ৫০:৩-এর সন্দেহের জবাবে সূরার একটি ধাপ হিসেবে। তাই এখানে কোনো বর্ণনা উদ্ধৃত হয়নি। আয়াত নিয়ে তাঁদের কাজ প্রায় পুরোটাই শব্দ নিয়ে: মাদ্দ, রাওয়াসি, যাওজ আর বাহীজের অর্থ কী, আর এর প্রতিটি পৃথিবীর বাসিন্দাদের কী দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Under Their Feet",
          "bn": "জবাব ছিল পায়ের নিচে"
        },
        "p": [
          {
            "en": "The English abridgement of Ibn Kathir closes the passage, after the dead land revived in 50:11, with a judgement: this sign of Allah's ability, seen and witnessed, is greater than the denial of those who think the resurrection unlikely. The earth of our verse is where that chain of signs begins. The verse asks for nothing rare. It points to the ground, a ridge of hills, a field in its season. The deniers of 50:3 stood on that ground while they asked their question, and the answer was already under their feet, spread, steadied and green.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৫০:১১-এর মৃত জমিন জীবিত হওয়ার কথার পর আলোচনাটি শেষ করে এক সিদ্ধান্ত দিয়ে: আল্লাহর ক্ষমতার এই নিদর্শন, যা চোখে দেখা যায়, যার সাক্ষী সবাই, তা পুনরুত্থানকে অসম্ভব ভাবা লোকদের অস্বীকারের চেয়ে বড়। নিদর্শনের সেই ধারা শুরু হয় আমাদের আয়াতের পৃথিবী থেকেই। আয়াত দুর্লভ কিছু দেখতে বলে না। দেখায় মাটি, পাহাড়ের সারি, মৌসুমের মাঠ। ৫০:৩-এর অস্বীকারকারীরা প্রশ্নটা করার সময় দাঁড়িয়ে ছিল সেই মাটিতেই। বিছানো, স্থির আর সবুজ সেই মাটিতে জবাবটা আগে থেকেই তাদের পায়ের নিচে ছিল।"
          },
          {
            "en": "Three gifts sit in the verse, given before anyone asked: room to live, ground that holds still, and beauty growing out of it. The question of 50:6, have they not looked, still stands for whoever reads it. To answer it is to look on purpose: to let a hill bring to mind the One who set it there, and a green verge the One who made it bahij. The verses that follow carry the reader from that ground to the return.",
            "bn": "আয়াতে তিনটি দান আছে, কেউ চাওয়ার আগেই দেওয়া: থাকার জায়গা, স্থির জমিন, আর তা থেকে জন্মানো সৌন্দর্য। ৫০:৬-এর প্রশ্ন, তারা কি তাকায়নি, যে-ই পড়ে তার সামনেই এখনো দাঁড়িয়ে আছে। এর জবাব দেওয়া মানে জেনেবুঝে তাকানো। একটা টিলা দেখে মনে পড়ুক তাঁর কথা, যিনি সেটাকে সেখানে রেখেছেন। রাস্তার ধারের সবুজ দেখে মনে পড়ুক তাঁর কথা, যিনি তাকে বাহীজ করেছেন। পরের আয়াতগুলো পাঠককে সেই মাটি থেকে নিয়ে যায় ফিরে আসার কথায়।"
          }
        ]
      }
    ]
  },
  "50:9": {
    "sections": [
      {
        "h": {
          "en": "Downward After the Spread Earth",
          "bn": "বিছানো জমিনের পর নিচে নামা"
        },
        "p": [
          {
            "en": "Surah Qaf opens on a doubt voiced in 50:3: when we have died and become dust, is that not a distant return? The answer does not begin with argument. It begins with a gaze. In 50:6 the reader is asked to look at the sky above, built and adorned and without rifts. In 50:7 the earth is spread out, firm mountains are cast upon it, and every beautiful kind of plant is made to grow there. Then 50:8 names the purpose: insight and a reminder for every servant who turns to Allah.",
            "bn": "সূরা ক্বাফের শুরুতেই এক সংশয়, ৫০:৩ আয়াতে: মরে মাটি হয়ে যাওয়ার পর ফিরে আসা, সে তো বহু দূরের কথা! জবাবটা তর্ক দিয়ে শুরু হয় না, শুরু হয় তাকানো দিয়ে। ৫০:৬ আয়াতে পাঠককে বলা হয় মাথার উপরের আকাশ দেখতে: আল্লাহ তা বানিয়েছেন, সাজিয়েছেন, তাতে কোনো ফাটল নেই। ৫০:৭ আয়াতে তিনি জমিন বিছিয়ে দেন, তাতে গেড়ে দেন অটল পাহাড়, আর উদ্গত করেন সব রকমের সুদৃশ্য উদ্ভিদ। তারপর ৫০:৮ আয়াত উদ্দেশ্যটা বলে দেয়: আল্লাহর দিকে ফেরা প্রত্যেক বান্দার জন্য চোখ খুলে দেওয়া নিদর্শন আর উপদেশ।"
          },
          {
            "en": "Our verse, 50:9, follows that list with a new movement, downward. Wa-nazzalna min as-sama'i ma'an mubarakan: and We sent down from the sky blessed water. Then fa-anbatna bihi: and We made grow by it jannatin wa-habba l-hasid, gardens and the grain of the harvest. The next verse adds tall palms with layered clusters, and 50:11 calls all of it provision for the servants before saying that the same water gives life to a dead land. Thus, it says, is the emergence. That last sentence is where the whole passage is heading.",
            "bn": "আলোচ্য আয়াত ৫০:৯ এই তালিকার পর নতুন দিকে মোড় নেয়, এবার উপর থেকে নিচে। ওয়া নাযযালনা মিনাস সামায়ি মাআম মুবারাকা: আর আমি আকাশ থেকে নামিয়েছি বরকতময় পানি। তারপর ফাআমবাতনা বিহী জান্নাতিউ ওয়া হাব্বাল হাসীদ: আর তা দিয়ে উদ্গত করেছি বাগান আর কাটার উপযোগী শস্যদানা। পরের আয়াতে আসে উঁচু খেজুর গাছ, যার গুচ্ছ থরে থরে সাজানো। ৫০:১১ আয়াত এসবকে বলে বান্দাদের রিযক। তারপর বলে, এই পানি দিয়েই আল্লাহ মরা জমিনকে জীবিত করেন। আর বলে, এভাবেই হবে বের হওয়া। গোটা অংশটা আসলে এই শেষ বাক্যের দিকেই এগোচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Water of Much Good",
          "bn": "অনেক কল্যাণের পানি"
        },
        "p": [
          {
            "en": "Ma'an mubarakan: water that is blessed. What does blessed mean here? The commentaries consulted for this verse answer in different words that point the same way. Ibn Kathir glosses it as nafi'an, beneficial. The Muyassar renders it as rain kathir al-manafi', of many benefits. Al-Qurtubi says kathir al-baraka, of much blessing. Al-Baghawi says kathir al-khayr, of much good, and adds a clause: wa-fihi hayatu kulli shay', and in it is the life of everything. Then he names it plainly: it is the rain.",
            "bn": "মাআম মুবারাকা: বরকতময় পানি। এখানে বরকতময় বলতে কী বোঝায়? এ আয়াতের যে তাফসীরগুলো সামনে আছে, সেগুলো ভিন্ন ভিন্ন শব্দে একই দিকে ইশারা করে। ইবন কাসীর এর অর্থ করেন নাফিআন, উপকারী। মুয়াসসার বলে, এ এমন বৃষ্টি যার উপকার অনেক। কুরতুবী বলেন, কাসীরুল বারাকাহ, অনেক বরকতের। বাগাভী বলেন, কাসীরুল খাইর, অনেক কল্যাণের। সঙ্গে তিনি যোগ করেন: ওয়া ফীহি হায়াতু কুল্লি শাই, এতে আছে সব কিছুর জীবন। তারপর সোজা নাম বলে দেন: এ হলো বৃষ্টি।"
          },
          {
            "en": "At-Tabari likewise reads the water as rain, matar mubarak, blessed rain, and moves at once to what it produced. Al-Qurtubi adds a gloss on the first phrase: min as-sama'i, from the sky, means here from the clouds. Across every gloss consulted here, the blessing is described through what the water brings: benefit, good, many uses, life. None of them explains baraka as something hidden behind the rain. On their account, blessed water is water whose good reaches far beyond the moment it falls.",
            "bn": "তাবারীও এই পানিকে বৃষ্টি বলেই পড়েন: মাতারুম মুবারাক, বরকতময় বৃষ্টি। তারপর সঙ্গে সঙ্গে চলে যান তা থেকে কী জন্মাল সেই কথায়। কুরতুবী প্রথম শব্দগুচ্ছেরও ব্যাখ্যা দেন: মিনাস সামা, আকাশ থেকে, মানে এখানে মেঘ থেকে। এখানে দেখা প্রতিটি ব্যাখ্যায় বরকত চেনা যায় পানি কী নিয়ে আসে তা দিয়ে: উপকার, কল্যাণ, নানা কাজে লাগা, জীবন। কেউই বরকতকে বৃষ্টির আড়ালে লুকানো কোনো রহস্য বলেননি। তাঁদের কথামতো বরকতময় পানি সেই পানি, যার কল্যাণ ঝরে পড়ার মুহূর্ত ছাড়িয়ে বহু দূর পৌঁছায়।"
          },
          {
            "en": "This gives a reader a usable definition. On the readings above, baraka in a thing is measured by the good that keeps coming out of it. The verse itself traces the line: water comes down, gardens and grain come up, and 50:11 names them provision for the servants. The word is spent on something as ordinary as weather. Perhaps that is part of the lesson, since the most familiar provision is the one most easily received without a thought for where it came from.",
            "bn": "এখান থেকে পাঠক কাজে লাগার মতো একটা সংজ্ঞা পান। ওপরের ব্যাখ্যাগুলো ধরলে কোনো জিনিসের বরকত মাপা হয় তা থেকে বারবার বেরিয়ে আসা কল্যাণ দিয়ে। আয়াত নিজেই ধারাটা দেখিয়ে দেয়: পানি নামে, বাগান আর শস্য ওঠে, আর ৫০:১১ আয়াত এগুলোকে বলে বান্দাদের রিযক। বরকতের মতো এত বড় শব্দ এসেছে আবহাওয়ার মতো সাধারণ এক জিনিসের বেলায়। হয়তো শিক্ষার একটা অংশ সেখানেই। যে রিযক সবচেয়ে চেনা, সেটাই আমরা সবচেয়ে সহজে নিয়ে নিই, কোথা থেকে এল একবারও না ভেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards Crowded With Trees",
          "bn": "গাছে ঠাসা বাগিচা"
        },
        "p": [
          {
            "en": "Fa-anbatna bihi jannatin: and We made grow by it gardens. The commentators keep the word on the earth and fill it with trees. Ibn Kathir explains it as hada'iq min basatin wa-nahwiha, gardens of orchards and the like. At-Tabari says basatin ashjaran, orchards of trees. The Muyassar describes them as basatin kathirat al-ashjar, orchards with many trees. The English abridgement of Ibn Kathir renders the word as special and public parks and gardens. The picture is consistent: green ground thick with growth.",
            "bn": "ফাআমবাতনা বিহী জান্নাত: আর তা দিয়ে উদ্গত করেছি বাগান। তাফসীরকারেরা শব্দটিকে এই দুনিয়ার মাটিতেই রাখেন, আর তা ভরে দেন গাছপালায়। ইবন কাসীরের ব্যাখ্যায় এ হলো হাদায়িক মিন বাসাতীন ওয়া নাহবিহা, ফলের বাগান ও এ জাতীয় বাগিচা। তাবারী বলেন, বাসাতীন আশজারা, গাছের বাগান। মুয়াসসার এগুলোকে বলে প্রচুর গাছে ভরা বাগান। ইবন কাসীরের ইংরেজি সংক্ষেপে শব্দটির অর্থ দাঁড়ায় ব্যক্তিগত ও সর্বসাধারণের পার্ক আর বাগান। ছবিটা সবখানে একই: গাছগাছালিতে ঘন সবুজ জমি।"
          },
          {
            "en": "The verse sets two kinds of growth side by side. The gardens, on these readings, are orchards full of trees. The grain, as the next section shows, is a crop that is cut down and gathered. One is left standing, the other is reaped. Both come from the same water. The verse after this adds a third, the tall palm with its clusters set in layers, and then names all of them together as rizq, provision for the servants of Allah.",
            "bn": "আয়াতটি পাশাপাশি রাখে দুই ধরনের ফলন। এ ব্যাখ্যাগুলো অনুযায়ী বাগান মানে গাছে ভরা বাগিচা। আর শস্যদানা, পরের অংশে যেমন আসছে, এমন ফসল যা কেটে ঘরে তোলা হয়। একটা দাঁড়িয়ে থাকে, অন্যটা কাটা পড়ে। দুটোই আসে একই পানি থেকে। পরের আয়াত যোগ করে তৃতীয়টি, উঁচু খেজুর গাছ, যার গুচ্ছ স্তরে স্তরে সাজানো। তারপর সবগুলোকে একসঙ্গে নাম দেয় রিযক, আল্লাহর বান্দাদের জীবিকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Wheat, Barley and Every Grain",
          "bn": "গম, যব আর সব দানা"
        },
        "p": [
          {
            "en": "Wa-habba l-hasid: and the grain of the harvest. Al-Qurtubi defines al-hasid as everything that is reaped. Ibn Kathir explains the phrase as crops grown for the sake of their grain and for storing it: al-zar' alladhi yuradu li-habbihi wa-iddikharihi. The English abridgement puts it as grains harvested for food and for storage for later use. So the phrase carries two ideas at once, food for now and a reserve laid by. The Muyassar keeps closest to the wording: the grain of the reaped crop.",
            "bn": "ওয়া হাব্বাল হাসীদ: আর কাটার উপযোগী শস্যদানা। কুরতুবীর সংজ্ঞায় আল-হাসীদ হলো যা কিছু কাটা হয়। ইবন কাসীর বলেন, এ সেই ফসল যা চাষ করা হয় দানার জন্য আর তা জমিয়ে রাখার জন্য: আয-যার আল্লাযী ইউরাদু লি-হাব্বিহী ওয়া ইদ্দিখারিহী। ইংরেজি সংক্ষেপে কথাটা এমন: কেটে তোলা দানা, খাওয়ার জন্য আর পরে কাজে লাগাতে মজুত রাখার জন্য। তাহলে এই শব্দগুচ্ছে দুটি ভাবনা একসঙ্গে আছে। এক, এখনকার খাবার। দুই, ভবিষ্যতের জন্য তুলে রাখা সঞ্চয়। মুয়াসসার শব্দের সবচেয়ে কাছে থাকে: কাটা ফসলের দানা।"
          },
          {
            "en": "At-Tabari names the grains. He reads the phrase as the grain of the reaped crop, of wheat and barley and all other kinds of grain, and supports it with narrations. By two chains he reports from Qatada that it is wheat and barley, and through Ibn Abi Najih he reports from Mujahid that it is al-hinta, wheat. Al-Qurtubi reports from ad-Dahhak the same pair, wheat and barley. Al-Baghawi says wheat and barley and the other grains that are reaped.",
            "bn": "তাবারী দানাগুলোর নাম বলেন। তাঁর পাঠে এ হলো কাটা ফসলের দানা: গম, যব আর অন্য সব রকমের শস্য। কথাটার পক্ষে তিনি বর্ণনাও আনেন। দুটি সনদে তিনি কাতাদা থেকে বর্ণনা করেন, এ হলো গম ও যব। আর ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে বর্ণনা করেন, এ হলো আল-হিনতা, অর্থাৎ গম। কুরতুবী দাহহাক থেকে একই জোড়া উল্লেখ করেন, গম ও যব। বাগাভী বলেন, গম, যব আর অন্যান্য দানা যা কাটা হয়।"
          },
          {
            "en": "Al-Qurtubi also records a wider reading, introduced with qila, it is said: every grain that is harvested, stored and eaten as a staple. The named grains and the wider definition do not pull against each other, and at-Tabari himself holds both together, wheat and barley and all other kinds of grain. The early narrations give examples familiar to their hearers. The general statements keep the phrase open to whatever grain a people reap, store and live on.",
            "bn": "কুরতুবী আরেকটু প্রশস্ত একটি ব্যাখ্যাও আনেন, কীলা বা 'বলা হয়' কথাটি দিয়ে: যে দানাই কাটা হয়, জমিয়ে রাখা হয় আর প্রধান খাবার হিসেবে খাওয়া হয়, সবই এর মধ্যে পড়ে। নির্দিষ্ট দানার নাম আর এই প্রশস্ত সংজ্ঞার মধ্যে কোনো টানাপোড়েন নেই। তাবারী নিজেই দুটো একসঙ্গে ধরেছেন: গম, যব আর অন্য সব রকমের শস্য। পূর্বসূরিদের বর্ণনায় এসেছে শ্রোতাদের চেনা উদাহরণ। আর সাধারণ ব্যাখ্যাগুলো শব্দটিকে খোলা রাখে সেই সব দানার জন্য, যা কোনো জনপদ কাটে, জমায় আর খেয়ে বাঁচে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Joined to Itself",
          "bn": "নিজের সঙ্গে জোড়া শব্দ"
        },
        "p": [
          {
            "en": "A small grammatical question sits inside habba l-hasid. Al-Baghawi says plainly that the verse joins the grain to the harvest in a possessive construction: the grain of the reaped. But if the grain is itself what is reaped, how can a thing be joined to itself? Al-Qurtubi sets out the answers and names the schools behind them. The Basrans, he says, assume a word left unsaid, habba n-nabti l-hasid, the grain of the reaped plant, and the reaped plant is everything that is harvested.",
            "bn": "হাব্বাল হাসীদ কথাটার ভেতরে ব্যাকরণের ছোট একটা প্রশ্ন আছে। বাগাভী সোজাসুজি বলেন, আয়াতটি দানাকে কাটা ফসলের সঙ্গে সম্বন্ধসূচক গঠনে জুড়ে দিয়েছে: কাটা জিনিসের দানা। কিন্তু দানা নিজেই যদি কাটা জিনিস হয়, তবে কোনো জিনিস নিজের সঙ্গেই জোড়া লাগে কী করে? কুরতুবী উত্তরগুলো সাজিয়ে দেন, সঙ্গে জানান কোন মত কাদের। তাঁর বর্ণনায় বসরার ব্যাকরণবিদেরা ধরে নেন এখানে একটি শব্দ উহ্য আছে: হাব্বান নাবতিল হাসীদ, কাটা উদ্ভিদের দানা। আর কাটা উদ্ভিদ মানে যা কিছু কাটা হয়।"
          },
          {
            "en": "The Kufans read it otherwise, as a thing joined to itself, a pattern the language allows, and al-Qurtubi lists their examples: masjid al-jami', rabi' al-awwal, haqq al-yaqin and habl al-warid. The last of these, the jugular vein, appears in this very surah at 50:16. He quotes al-Farra' on how it works: the original was al-habb al-hasid, the reaped grain; the definite article was dropped and the described noun was joined to the word describing it.",
            "bn": "কুফার ব্যাকরণবিদেরা অন্যভাবে পড়েন। তাঁদের মতে এখানে একটি জিনিসকে নিজের সঙ্গেই জোড়া হয়েছে, আর ভাষায় এমন রীতি আছে। কুরতুবী তাঁদের উদাহরণগুলো তুলে ধরেন: মাসজিদুল জামি, রবীউল আউয়াল, হাক্কুল ইয়াকীন আর হাবলুল ওয়ারীদ। শেষেরটি, অর্থাৎ ঘাড়ের শিরা, এই সূরাতেই আছে, ৫০:১৬ আয়াতে। ব্যাপারটা কীভাবে ঘটে, তা বোঝাতে তিনি ফাররার কথা আনেন: মূলে ছিল আল-হাব্বুল হাসীদ, কাটা দানা। নির্দিষ্টবাচক আলিফ-লাম বাদ দিয়ে বিশেষ্যকে তার বিশেষণের সঙ্গে জুড়ে দেওয়া হয়েছে।"
          },
          {
            "en": "At-Tabari records the second view without naming a school: some of the people of Arabic held that the grain is the harvest, joined to itself, as in inna hadha la-huwa haqqu l-yaqin, which is 56:95. Al-Baghawi gives both. He says the grain was joined to the harvest though the two are the same thing, because the two words differ; then, with qila, he gives the other reading, the grain of the reaped plant. Neither commentator settles it, and both readings arrive at grain that is reaped.",
            "bn": "তাবারী দ্বিতীয় মতটি উল্লেখ করেন কোনো ঘরানার নাম না নিয়ে। তিনি বলেন, আরবি ভাষার কিছু পণ্ডিতের মতে দানাই এখানে কাটা ফসল, শব্দটিকে নিজের সঙ্গেই জুড়ে দেওয়া হয়েছে। যেমন ইন্না হাযা লাহুওয়া হাক্কুল ইয়াকীন, অর্থাৎ ৫৬:৯৫ আয়াত। বাগাভী দুটো মতই আনেন। তিনি বলেন, দানা আর কাটা ফসল একই জিনিস হলেও দানাকে কাটা ফসলের সঙ্গে জুড়ে দেওয়া হয়েছে, কারণ শব্দ দুটি আলাদা। তারপর কীলা দিয়ে আনেন অন্য পাঠটি: কাটা উদ্ভিদের দানা। তাঁদের কেউই বিষয়টার মীমাংসা করেননি, তবে দুই পাঠই শেষে পৌঁছায় কাটা শস্যদানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Power, Wisdom, Mercy, Oneness",
          "bn": "কুদরত, হিকমত, রহমত, তাওহিদ"
        },
        "p": [
          {
            "en": "As-Sa'di's comment on this verse opens with wa-hasilu hadha, the upshot of this, and sums up what the signs of the passage prove. The dazzling creation in it, with its strength and force, is evidence of the perfection of Allah's power. Its beauty, precision and wonderful making are evidence that He is the wisest of judges and knows everything. And the benefits and interests it holds for the servants, he says, are evidence of Allah's mercy that encompasses everything, and of His generosity that reaches every living thing.",
            "bn": "এ আয়াতে সা'দীর আলোচনা শুরু হয় ওয়া হাসিলু হাযা দিয়ে, অর্থাৎ এর সারকথা হলো। তারপর তিনি সংক্ষেপে বলেন, এই অংশের নিদর্শনগুলো কী প্রমাণ করে। এখানে আছে চোখ ধাঁধানো সৃষ্টি, তার মজবুতি আর শক্তি, আর তা আল্লাহর পরিপূর্ণ কুদরতের দলিল। এর সৌন্দর্য, নিখুঁত গড়ন আর অপূর্ব নির্মাণ দলিল যে তিনি বিচারকদের মধ্যে সবচেয়ে প্রজ্ঞাবান, আর সব কিছু জানেন। বান্দাদের জন্য এতে যত উপকার আর কল্যাণ রাখা আছে, তা আল্লাহর সেই রহমতের দলিল, যা সব কিছুকে ঘিরে আছে। দলিল তাঁর সেই দানশীলতারও, যা প্রতিটি প্রাণীর কাছে পৌঁছে যায়।"
          },
          {
            "en": "He goes on: the greatness of this creation and its marvellous order are evidence that Allah is the One, the Unique, the Self-Sufficient, who has taken neither consort nor child and has no equal, so that worship and humble submission are fit for none but Him. Read this way, rain is never only weather. The water that grows the grain points to power, wisdom, mercy and oneness all at once, and the grain on the table becomes a standing reason to worship the One who sent it.",
            "bn": "তিনি আরও বলেন, এই সৃষ্টির বিশালতা আর তার অপূর্ব শৃঙ্খলা দলিল যে আল্লাহ এক, অদ্বিতীয়, অমুখাপেক্ষী। তিনি স্ত্রী বা সন্তান গ্রহণ করেননি, তাঁর সমকক্ষ কেউ নেই। তাই ইবাদত আর বিনয়ী আনুগত্যের একমাত্র হকদার তিনিই। এভাবে পড়লে বৃষ্টি কখনোই নিছক আবহাওয়া থাকে না। যে পানি শস্য জন্মায়, তা একসঙ্গে ইশারা করে কুদরত, হিকমত, রহমত আর তাওহিদের দিকে। যিনি তা পাঠিয়েছেন, থালার শস্যদানা তখন হয়ে যায় তাঁর ইবাদত করার এক স্থায়ী কারণ।"
          },
          {
            "en": "As-Sa'di ends his summary with the step the passage itself takes. The reviving of the earth after its death, he says, is evidence that Allah will revive the dead to recompense them for their deeds, and that is why the verse says, and We gave life by it to a dead land; thus is the emergence. Ibn Kathir, in the English abridgement, says the same of barren land stirred to life by rain, and cites 41:39: He who gives the earth life gives life to the dead.",
            "bn": "সা'দী তাঁর সারকথা শেষ করেন সেই ধাপে, যা আয়াতগুলো নিজেরাই নেয়। তিনি বলেন, মরে যাওয়ার পর জমিনকে জীবিত করা দলিল যে আল্লাহ মৃতদের জীবিত করবেন, তাদের আমলের প্রতিদান দেওয়ার জন্য। এ কারণেই আয়াত বলে: আর তা দিয়ে আমি মরা জমিনকে জীবিত করেছি, এভাবেই হবে বের হওয়া। ইংরেজি সংক্ষেপে ইবন কাসীরও একই কথা বলেন অনুর্বর জমি নিয়ে, যা বৃষ্টিতে জেগে ওঠে। তিনি ৪১:৩৯ আয়াত উদ্ধৃত করেন: যিনি জমিনকে জীবন দেন, তিনিই মৃতদের জীবন দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes for Those Who Turn",
          "bn": "যারা ফেরে, তাদের দেখার চোখ"
        },
        "p": [
          {
            "en": "Verse 50:8 has already said for whom these signs are set out: tabsiratan wa-dhikra li-kulli 'abdin munib, insight and a reminder for every servant who turns. Ibn Kathir, in the English abridgement, explains that observing the creation of the heavens and earth, and what is placed in them, gives insight, proof and a lesson to the penitent servant who submits to Allah in humbleness, fear and awe. Everyone eats the grain of 50:9. The insight, on this reading, belongs to those who turn.",
            "bn": "কাদের জন্য এই নিদর্শনগুলো, ৫০:৮ আয়াত তা আগেই বলে দিয়েছে: তাবসিরাতাও ওয়া যিকরা লিকুল্লি আবদিম মুনীব, ফিরে আসা প্রত্যেক বান্দার জন্য চোখ খুলে দেওয়া নিদর্শন আর উপদেশ। ইংরেজি সংক্ষেপে ইবন কাসীর ব্যাখ্যা করেন, আসমান-জমিনের সৃষ্টি আর তাতে রাখা সব কিছু খেয়াল করে দেখলে অন্তর্দৃষ্টি, দলিল আর শিক্ষা পায় সেই তওবাকারী বান্দা, যে ভয় আর সম্ভ্রম নিয়ে বিনয়ের সঙ্গে আল্লাহর কাছে নত হয়। ৫০:৯ আয়াতের শস্য সবাই খায়। কিন্তু এই পাঠ অনুযায়ী অন্তর্দৃষ্টি তাদেরই, যারা আল্লাহর দিকে ফেরে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here, and none of them reports an occasion of revelation for it; they read it as part of the passage's argument. Their work on it is almost entirely about words: what blessed means, what the gardens are, which grains are meant, how a pair of words is joined. That restraint teaches something too. The sign is already in plain view, and the task is to look at it with the right question.",
            "bn": "এ আয়াতের যে তাফসীরগুলো সামনে আছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। কোনোটি এর নাজিলের কোনো উপলক্ষও বর্ণনা করেনি। তাঁরা আয়াতটি পড়েন পুরো অংশের যুক্তির অংশ হিসেবে। তাঁদের আলোচনা প্রায় পুরোটাই শব্দ নিয়ে: বরকতময় মানে কী, বাগান বলতে কী, কোন দানার কথা, দুটি শব্দ কীভাবে জোড়া লেগেছে। এই সংযমেরও একটা শিক্ষা আছে। নিদর্শন তো চোখের সামনেই আছে। কাজ শুধু সঠিক প্রশ্ন নিয়ে তার দিকে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Bread That Began as Rain",
          "bn": "রুটির শুরু বৃষ্টিতে"
        },
        "p": [
          {
            "en": "Put the verse beside an ordinary day. Bread, rice, porridge: every staple that fits al-Qurtubi's wider gloss, grain that is reaped, stored and eaten to live on, comes back to water sent down. The verbs of the verse belong to Allah alone: nazzalna, We sent down, and anbatna, We made grow. The farmer, the mill and the shop are real, yet the verse does not mention them. It names the Sender of the water and the One who made the seed rise.",
            "bn": "আয়াতটিকে একটা সাধারণ দিনের পাশে রাখুন। রুটি, ভাত, জাউ: কুরতুবীর প্রশস্ত ব্যাখ্যায় যে দানা কাটা হয়, জমানো হয় আর খেয়ে মানুষ বাঁচে, তার সবই শেষ পর্যন্ত গিয়ে মেলে আকাশ থেকে নামানো পানিতে। আয়াতের ক্রিয়াগুলো কেবল আল্লাহর: নাযযালনা, আমি নামিয়েছি, আর আমবাতনা, আমি উদ্গত করেছি। কৃষক, চাকি আর দোকান সবই সত্যি, তবু আয়াত তাদের কথা বলে না। আয়াত নাম নেয় তাঁর, যিনি পানি পাঠান আর বীজকে মাটি ফুঁড়ে তোলেন।"
          },
          {
            "en": "That is the gratitude the verse invites: following each meal back past every human hand to the rain, and the rain back to its Sender. Then comes the step towards the hereafter, which this page leaves the following verses to make. The doubt of 50:3 asked how dust could live again. The answer in 50:9 to 50:11 is a field: water sent down, gardens and grain brought up, a dead land given life. Gratitude for the grain and certainty about the return grow from the same water.",
            "bn": "আয়াতটি এই শুকরিয়ার দিকেই ডাকে: প্রতিটি খাবারের পেছনে যত মানুষের হাত, সব পেরিয়ে বৃষ্টি পর্যন্ত পৌঁছানো, আর বৃষ্টি থেকে তাঁর কাছে, যিনি তা পাঠান। তারপর আসে আখিরাতের দিকের ধাপ। এ লেখা সে ধাপ পরের আয়াতগুলোর হাতেই ছেড়ে দিচ্ছে। ৫০:৩ আয়াতের সংশয় ছিল, মাটি আবার জীবিত হবে কী করে? ৫০:৯ থেকে ৫০:১১ আয়াতের জবাব একটা মাঠ: পানি নামে, বাগান আর শস্য ওঠে, মরা জমিন প্রাণ পায়। শস্যের জন্য শুকরিয়া আর ফিরে আসার ব্যাপারে ইয়াকীন, দুটোই জন্মায় একই পানি থেকে।"
          }
        ]
      }
    ]
  },
  "50:10": {
    "sections": [
      {
        "h": {
          "en": "Palms Added to the Harvest",
          "bn": "শস্যের পাশে খেজুরগাছ"
        },
        "p": [
          {
            "en": "Surah Qaf answers a doubt voiced in 50:3, whether people who have died and turned to dust can return. The reply begins with looking: the sky built without rifts in 50:6, the earth spread out and planted in 50:7, rain sent down in 50:9 to grow gardens and the grain of the harvest. Our verse, five Arabic words, adds one more growing thing: wa n-nakhla basiqatin laha tal'un nadid, and the palms, tall, with tal' layered one upon another. Then 50:11 calls all of it provision for the servants and turns it toward the return.",
            "bn": "সূরা কাফ ৫০:৩ আয়াতে ওঠা এক সন্দেহের জবাব দেয়: মরে মাটি হয়ে যাওয়া মানুষ কি আবার ফিরে আসবে? জবাবের শুরু তর্ক দিয়ে নয়, তাকানো দিয়ে। ৫০:৬ আয়াতে ফাটলহীন করে বানানো আকাশ। ৫০:৭ আয়াতে বিছিয়ে দেওয়া, গাছপালায় ভরা পৃথিবী। ৫০:৯ আয়াতে নেমে আসা বৃষ্টি, যা দিয়ে জন্মায় বাগান আর কেটে আনার শস্য। আমাদের আয়াতটি আরবিতে মাত্র পাঁচ শব্দ, আর তা এই তালিকায় আরও একটি জিনিস যোগ করে: ওয়ান-নাখলা বাসিকাতিন লাহা তাল'উন নাদীদ, আর উঁচু খেজুরগাছ, যার তাল' থরে থরে সাজানো। এরপর ৫০:১১ আয়াত এসব কিছুকে বলে বান্দাদের রিযক, আর সেখান থেকেই কথাটাকে ঘুরিয়ে দেয় ফিরে যাওয়ার দিকে।"
          },
          {
            "en": "The commentators read the palms as still governed by the verb of the verse before. At-Tabari paraphrases: and We made grow, by the water We sent down from the sky, the palms, tall. Al-Qurtubi gives the grammar behind that reading. An-nakhl is in the accusative, joined back to wa-habba l-hasid, the grain of the harvest, so it is a further object of fa-anbatna, We made grow. Basiqat, he says, is a hal, a word that describes the palms' state. The Muyassar's one line keeps the same frame: We made the palms grow tall, with tal' stacked one above another.",
            "bn": "তাফসীরকারেরা খেজুরগাছকে আগের আয়াতের ক্রিয়ার অধীনেই পড়েন। তাবারী কথাটা খুলে বলেন এভাবে: আকাশ থেকে যে পানি নামিয়েছি, তা দিয়ে আমি জন্মিয়েছি খেজুরগাছ, উঁচু উঁচু। এই পড়ার পেছনের ব্যাকরণ দেন কুরতুবী। আন-নাখল শব্দটি যবর দিয়ে পড়া হয়, কারণ তা ফিরে গিয়ে জুড়েছে ওয়া হাব্বাল হাসীদ, অর্থাৎ কেটে আনার শস্যের সঙ্গে। ফলে এটিও ফা-আনবাতনা, আমি জন্মিয়েছি, ক্রিয়ার আরেকটি কর্ম। তাঁর মতে বাসিকাত হলো হাল, যা খেজুরগাছের অবস্থা বর্ণনা করে। মুয়াসসারও এক লাইনে একই কাঠামো রাখে: আমি খেজুরগাছকে উঁচু করে জন্মিয়েছি, যার তাল' একটার উপর আরেকটা সাজানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Tall, Upright or Laden",
          "bn": "দীর্ঘ, সোজা, নাকি ফলভারী"
        },
        "p": [
          {
            "en": "Basiqat comes from the root b-s-q, and most of the early authorities explain it as tall. Ibn Kathir glosses it tiwalan shahiqat, tall and towering, and names Ibn 'Abbas, Mujahid, 'Ikrima, al-Hasan, Qatada and as-Suddi among those who said al-basiqat are the tall ones. At-Tabari, who takes the same sense, gives the chains: from Ibn 'Abbas by two routes, from 'Ikrima, from Mujahid, from Qatada by two routes, and from Ibn Zayd, who said al-busuq is length. Al-Baghawi reports tall from Mujahid, 'Ikrima and Qatada, and the Muyassar and as-Sa'di both say tiwal.",
            "bn": "বাসিকাত শব্দের মূল ব-স-ক, আর প্রথম যুগের অধিকাংশ আলেম এর অর্থ করেছেন দীর্ঘ, উঁচু। ইবন কাসীর লেখেন তিওয়ালান শাহিকাত, দীর্ঘ ও আকাশছোঁয়া। যারা বলেছেন আল-বাসিকাত মানে দীর্ঘগুলো, তাদের মধ্যে তিনি নাম নেন ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, হাসান, কাতাদা ও সুদ্দীর। তাবারীও এই অর্থই নেন এবং সনদগুলো সাজিয়ে দেন: ইবন আব্বাস (রাঃ) থেকে দুই সূত্রে, ইকরিমা থেকে, মুজাহিদ থেকে, কাতাদা থেকে দুই সূত্রে, আর ইবন যায়দ থেকে, যিনি বলেছেন আল-বুসূক মানে দৈর্ঘ্য। বাগাভী মুজাহিদ, ইকরিমা ও কাতাদা থেকে দীর্ঘ অর্থটি বর্ণনা করেন। মুয়াসসার আর সা'দী দুজনেই বলেন তিওয়াল, উঁচু।"
          },
          {
            "en": "A second group puts the weight on how the height stands. At-Tabari reports from 'Abdullah ibn Shaddad: busuquha, its basq, is tuluha fi iqama, its length in standing upright. Al-Qurtubi gives this as the view of Qatada and 'Abdullah ibn Shaddad, in his wording istiqamatuha fi t-tul, its straightness in height. Al-Qurtubi and al-Baghawi both report Sa'id ibn Jubayr: mustawiyat, even and straight. These readers do not set the height aside. They describe its shape: a trunk that rises in one straight line rather than spreading or leaning.",
            "bn": "দ্বিতীয় একদল জোর দেন উচ্চতাটা কীভাবে দাঁড়িয়ে আছে, তার উপর। তাবারী আবদুল্লাহ ইবন শাদ্দাদ থেকে বর্ণনা করেন: বুসূকুহা, অর্থাৎ তার বাসক, হলো তূলুহা ফী ইকামা, খাড়া হয়ে দাঁড়ানো অবস্থায় তার দৈর্ঘ্য। কুরতুবী এটিকে কাতাদা ও আবদুল্লাহ ইবন শাদ্দাদের মত হিসেবে আনেন, তাঁর ভাষায় ইসতিকামাতুহা ফিত-তূল, উচ্চতায় তার সোজা থাকা। কুরতুবী ও বাগাভী দুজনেই সাঈদ ইবন জুবাইর থেকে আনেন: মুসতাওয়িয়াত, সমান ও সোজা। এঁরা উচ্চতার কথা বাদ দেন না। তাঁরা উচ্চতার গড়নটা বলেন: কাণ্ড উঠে গেছে একটি সোজা রেখায়, ছড়িয়ে পড়েনি, হেলেও পড়েনি।"
          },
          {
            "en": "A third reading moves from the trunk to its load. Al-Qurtubi reports from al-Hasan, from 'Ikrima as well, and from al-Farra' that basiqat means mawaqir hawamil, heavily laden and bearing. He supports it from usage: a ewe is said to have basaqat when she gives birth, and a she-camel absaqat when milk comes into her udder before she delivers. Then he weighs the two: the first sense, tall, is the more frequent and better known in the language. Al-Hasan and 'Ikrima thus appear on both sides, in Ibn Kathir's list and in al-Qurtubi's, and the sources leave both reports standing.",
            "bn": "তৃতীয় এক পড়া কাণ্ড ছেড়ে চলে যায় তার বোঝার দিকে। কুরতুবী হাসান থেকে, ইকরিমা থেকেও, আর ফাররা থেকে বর্ণনা করেন যে বাসিকাত মানে মাওয়াকির হাওয়ামিল, ফলের ভারে ভারী, বহনকারী। ভাষার ব্যবহার থেকে তিনি এর পক্ষে প্রমাণ আনেন: ভেড়ি বাচ্চা দিলে আরবরা বলে বাসাকাত, আর উটনীর বাচ্চা হওয়ার আগেই ওলানে দুধ এলে বলে আবসাকাত। তারপর তিনি দুই অর্থ মেপে দেখেন: প্রথম অর্থ, অর্থাৎ দীর্ঘ, ভাষায় বেশি চালু ও বেশি পরিচিত। ফলে হাসান আর ইকরিমার নাম দুই দিকেই আসে, ইবন কাসীরের তালিকায়ও, কুরতুবীর তালিকায়ও। সূত্রগুলো দুটি বর্ণনাই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Height That Lengthens Benefit",
          "bn": "যে উচ্চতা উপকার দীর্ঘ করে"
        },
        "p": [
          {
            "en": "At-Tabari explains al-basiq simply as the tall one, and notes that a tall mountain is called basiq as well. He cites a line that Abu Nawfal addressed to Ibn Hubayra, praising those by whose merit Qays basaqat, rose above, Fazara (our translation), and al-Qurtubi records the same extension: basaqa fulan 'ala ashabihi, someone rose above his companions. Al-Qurtubi also quotes a poet on palms that 'went up into the sky in height, and their fruit escaped the hands of the pickers' (our translation). The word, then, carries height that is noticed, the kind that stands out above its surroundings.",
            "bn": "তাবারী আল-বাসিক শব্দের অর্থ করেন সোজা কথায় দীর্ঘ, আর বলেন উঁচু পাহাড়কেও বাসিক বলা হয়। তিনি আবু নাওফালের একটি পঙক্তি আনেন, যা তিনি ইবন হুবাইরাকে উদ্দেশ করে বলেছিলেন। তাতে প্রশংসা আছে তাদের, যাদের মর্যাদার জোরে কায়স বাসাকাত, অর্থাৎ ফাযারার উপরে উঠে গেছে (আমাদের অনুবাদ)। কুরতুবীও শব্দের এই বিস্তার উল্লেখ করেন: বাসাকা ফুলান আলা আসহাবিহি, অমুক তার সঙ্গীদের ছাড়িয়ে উঠেছে। খেজুরগাছ নিয়ে এক কবির কথাও কুরতুবী আনেন: 'উচ্চতায় তারা আকাশে উঠে গেছে, আর তাদের ফল পেড়ে আনা হাতের নাগাল ছাড়িয়ে গেছে' (আমাদের অনুবাদ)। তাহলে শব্দটি এমন উচ্চতার কথা বলে, যা চোখে পড়ে, যা আশপাশের সব কিছুর উপরে মাথা তুলে থাকে।"
          },
          {
            "en": "As-Sa'di explains the palms in his comment on 50:7, where he gathers the whole passage. Al-basiqat, he says, are the tall ones, allati yatulu naf'uha, whose benefit lasts long, rising toward the sky until they reach a height that many trees never reach. From the layered tal' in their qinwan, their clusters, they bring out provision for the servants: staple food, relish and fruit, which people eat and store, they and their livestock. In his reading the height is not only something to admire. It goes together with how long the tree keeps giving.",
            "bn": "খেজুরগাছ নিয়ে সা'দীর ব্যাখ্যা পাওয়া যায় ৫০:৭ আয়াত নিয়ে তাঁর আলোচনায়, যেখানে তিনি পুরো অনুচ্ছেদ একসঙ্গে ধরেছেন। তিনি বলেন, আল-বাসিকাত হলো দীর্ঘ গাছগুলো, আল্লাতী ইয়াতূলু নাফ'উহা, যাদের উপকার দীর্ঘদিন টেকে। তারা আকাশের দিকে উঠতে উঠতে এমন উচ্চতায় পৌঁছায়, যেখানে বহু গাছ কখনো পৌঁছায় না। তাদের কিনওয়ান, অর্থাৎ ঝুলন্ত কাঁদির ভেতরের থরে থরে সাজানো তাল' থেকে বের হয় বান্দাদের রিযক: প্রধান খাবার, রুটির সঙ্গে খাওয়ার তরকারি আর ফল। মানুষ ও তাদের পশু তা খায়, জমিয়েও রাখে। তাঁর পড়ায় উচ্চতা শুধু দেখে মুগ্ধ হওয়ার জিনিস নয়। গাছটি কত দীর্ঘ সময় ধরে দিয়ে যায়, উচ্চতা তার সঙ্গে জড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sheath Before It Splits",
          "bn": "ফেটে যাওয়ার আগের খোসা"
        },
        "p": [
          {
            "en": "Laha tal'un: it has tal'. At-Tabari identifies the tal' as al-kufurra, the sheath that holds the palm's fruit. Al-Qurtubi defines it as the first thing to come out of the fruit of the palm; it is said tala'a t-tal'u, the tal' came out, and atla'at an-nakhla, the palm put forth its tal'. A palm's tal', he adds, is its kufurra before it splits open. Al-Baghawi calls it fruit and load, thamar wa haml, and gives the reason for the name: it is called tal' because it yatla'u, it emerges. It is the first thing that appears, before it splits.",
            "bn": "লাহা তাল'উন: তার আছে তাল'। তাবারী বলেন, তাল' হলো আল-কুফুর্রা, যে খোসার ভেতরে খেজুরের ফল থাকে। কুরতুবী এর সংজ্ঞা দেন: খেজুরগাছের ফলের মধ্যে প্রথম যা বের হয়। বলা হয় তালা'আত-তাল'উ, তাল' বেরিয়ে এল, আর আতলা'আতিন-নাখলা, গাছ তাল' বের করল। তিনি আরও বলেন, গাছের তাল' হলো ফেটে যাওয়ার আগের কুফুর্রা। বাগাভী একে বলেন ফল ও বোঝা, সামার ওয়া হামল। নামের কারণও তিনি দেন: একে তাল' বলা হয়, কারণ তা ইয়াতলা'উ, বেরিয়ে আসে। ফেটে যাওয়ার আগে প্রথম যা দেখা দেয়, সেটাই তাল'।"
          },
          {
            "en": "So the word catches the fruit at its earliest stage, while the cluster is still sealed. The English abridgement of Ibn Kathir renders the phrase as arranged clusters, and as-Sa'di speaks of the tal' hanging in clusters. The Arabic glosses press back to the moment before any of that is visible: a closed case near the crown of a tall trunk, holding what the season will later bring down. None of the commentators adds more botany than this, and nothing more is added here.",
            "bn": "অর্থাৎ শব্দটি ফলকে ধরে তার একেবারে প্রথম অবস্থায়, যখন কাঁদিটা তখনো বন্ধ। ইবন কাসীরের ইংরেজি সংক্ষেপে বাক্যাংশটির অনুবাদ সাজানো কাঁদি, আর সা'দী বলেন ঝুলন্ত কাঁদির ভেতরের তাল'-এর কথা। আরবি ব্যাখ্যাগুলো আরও পেছনে ফিরে যায়, সেই মুহূর্তে, যখন এসবের কিছুই চোখে পড়ে না। উঁচু কাণ্ডের মাথার কাছে একটি বন্ধ খোসা, যার ভেতরে আছে সেই সব কিছু, যা মৌসুম এলে নিচে নেমে আসবে। উদ্ভিদবিদ্যার কথা তাফসীরকারেরা এর বেশি বলেননি, এখানেও এর বেশি কিছু যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Packed Close While Hidden",
          "bn": "আড়ালে গায়ে গায়ে সাজানো"
        },
        "p": [
          {
            "en": "Nadid describes how the tal' is set. At-Tabari explains it as mandud ba'duhu 'ala ba'd mutarakib, set one part upon another, stacked. He reports the same from Ibn 'Abbas, ba'duhu 'ala ba'd, some upon some; from Mujahid, al-munaddad, the arranged; and from Qatada by two chains, one part laid on another. Ibn Kathir says simply mandud, arranged in layers. The Muyassar says mutarakib ba'duhu fawqa ba'd, stacked one above another, and al-Qurtubi gives mutarakib, qad nudida ba'duhu 'ala ba'd, layered with one part set on another.",
            "bn": "নাদীদ শব্দটি বলে তাল' কীভাবে সাজানো। তাবারী এর ব্যাখ্যা দেন মানদূদ বা'দুহু আলা বা'দ মুতারাকিব, একটার উপর আরেকটা রাখা, স্তূপ করে সাজানো। একই কথা তিনি বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে, বা'দুহু আলা বা'দ, একটার উপর আরেকটা। মুজাহিদ থেকে, আল-মুনাদ্দাদ, সাজানো। আর কাতাদা থেকে দুই সূত্রে, একটা অংশের উপর আরেকটা অংশ রাখা। ইবন কাসীর শুধু বলেন মানদূদ, স্তরে স্তরে সাজানো। মুয়াসসার বলে মুতারাকিব বা'দুহু ফাওকা বা'দ, একটার উপরে আরেকটা চাপানো। কুরতুবী বলেন মুতারাকিব, কাদ নুদিদা বা'দুহু আলা বা'দ, এক অংশের উপর আরেক অংশ বসিয়ে থরে থরে সাজানো।"
          },
          {
            "en": "Two commentators add a limit to the word. Al-Qurtubi cites a gloss from al-Bukhari: an-nadid is the kufurra as long as it stays in its akmam, its sheaths; its meaning is layered one upon another, and once it comes out of its sheaths it is no longer nadid. Al-Baghawi says the same in his own words: stacked, heaped and layered in its sheaths, and when it comes out of them it is not nadid. On this reading the word does not describe the clusters as they hang at harvest. It describes them packed inside, before anyone has seen them.",
            "bn": "দুজন তাফসীরকার শব্দটির একটি সীমা টেনে দেন। কুরতুবী বুখারী থেকে একটি শব্দব্যাখ্যা আনেন: আন-নাদীদ হলো কুফুর্রা, যতক্ষণ তা তার আকমাম, অর্থাৎ খোসার ভেতরে থাকে। এর অর্থ একটার উপর আরেকটা সাজানো, আর খোসা থেকে বেরিয়ে এলে তা আর নাদীদ থাকে না। বাগাভী নিজের ভাষায় একই কথা বলেন: খোসার ভেতরে স্তূপ করা, জমাট, থরে থরে সাজানো, আর সেখান থেকে বেরিয়ে এলে তা নাদীদ নয়। এই পড়া অনুযায়ী শব্দটি ফসল তোলার সময় ঝুলে থাকা কাঁদির বর্ণনা দেয় না। বর্ণনা দেয় ভেতরে গুছিয়ে রাখা অবস্থার, কেউ দেখার আগের।"
          },
          {
            "en": "There is a quiet point in this. The verse names the fruit at a stage when no one can eat it, see it or count it, and its order is already complete before it is visible. A reader may take from this that Allah's arranging of provision is finished while it is still hidden, and that the wait for it to open belongs to the gift rather than delaying it. That is a reflection drawn from the gloss, not a claim the commentators make.",
            "bn": "এর মধ্যে একটা নীরব শিক্ষা আছে। আয়াতটি ফলের নাম নিচ্ছে এমন সময়ে, যখন কেউ তা খেতে পারে না, দেখতে পারে না, গুনতেও পারে না। অথচ চোখে পড়ার আগেই তার সাজানো সম্পূর্ণ। পাঠক এখান থেকে ভাবতে পারেন, আল্লাহ রিযক সাজিয়ে রাখেন তা আড়ালে থাকতেই, আর খোলার জন্য অপেক্ষাটাও দানেরই অংশ, দানকে পিছিয়ে দেওয়া নয়। এটি ব্যাখ্যা থেকে টানা একটি চিন্তা, তাফসীরকারদের কোনো দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verse Heard at Dawn",
          "bn": "ভোরের নামাযে শোনা আয়াত"
        },
        "p": [
          {
            "en": "One sound narration brings this verse into the Prophet's prayer ﷺ. Muslim records in his Sahih, at 457, from Qutba ibn Malik: 'I prayed, and the Messenger of Allah ﷺ led us in prayer. He recited Qaf, wa l-Qur'ani l-majid, until he recited wa n-nakhla basiqat. I began repeating it, and I did not know what he had said' (our translation). In a second chain under the same number, Qutba heard him recite in the Fajr prayer the whole verse, wa n-nakhla basiqatin laha tal'un nadid.",
            "bn": "একটি সহীহ বর্ণনা এই আয়াতকে নবী ﷺ-এর নামাযের ভেতরে নিয়ে যায়। মুসলিম তাঁর সহীহ গ্রন্থে ৪৫৭ নম্বরে কুতবা ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: 'আমি নামায পড়লাম, আর আল্লাহর রাসূল ﷺ আমাদের ইমামতি করলেন। তিনি পড়লেন কাফ, ওয়াল-কুরআনিল মাজীদ, পড়তে পড়তে পৌঁছালেন ওয়ান-নাখলা বাসিকাত পর্যন্ত। আমি সেটা বারবার আওড়াতে লাগলাম, অথচ জানতাম না তিনি কী বললেন' (আমাদের অনুবাদ)। একই নম্বরের দ্বিতীয় সনদে কুতবা (রাঃ) তাঁকে ফজরের নামাযে পুরো আয়াতটি পড়তে শোনেন: ওয়ান-নাখলা বাসিকাতিন লাহা তাল'উন নাদীদ।"
          },
          {
            "en": "A third chain there runs from Ziyad ibn 'Ilaqa from his uncle, who prayed the dawn prayer with the Prophet ﷺ and heard him recite in the first rak'a wa n-nakhla basiqatin laha tal'un nadid; the narrator sometimes said instead that he recited Qaf. These are three wordings under one number, and each is described separately here. Muslim also records, at 458, from Jabir ibn Samura that the Prophet ﷺ used to recite Qaf in the Fajr prayer. That report concerns the whole surah and is not attached to this verse in particular.",
            "bn": "সেখানে তৃতীয় একটি সনদ এসেছে যিয়াদ ইবন ইলাকা থেকে, তিনি বর্ণনা করেছেন তাঁর চাচা থেকে। চাচা নবী ﷺ-এর সঙ্গে ফজরের নামায পড়েছিলেন এবং প্রথম রাকাতে তাঁকে পড়তে শুনেছিলেন ওয়ান-নাখলা বাসিকাতিন লাহা তাল'উন নাদীদ। বর্ণনাকারী কখনো কখনো এর বদলে বলতেন, তিনি সূরা কাফ পড়েছিলেন। একই নম্বরে এ হলো তিনটি ভাষ্য, আর এখানে প্রতিটি আলাদা করে বলা হলো। মুসলিম ৪৫৮ নম্বরে জাবির ইবন সামুরা (রাঃ) থেকেও বর্ণনা করেন যে নবী ﷺ ফজরের নামাযে সূরা কাফ পড়তেন। সে বর্ণনা পুরো সূরা নিয়ে, বিশেষ করে এই আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Al-Qurtubi notes that ath-Tha'labi relays a report from Qutba about how the word was pronounced, with no grading given, and sets beside it what Sahih Muslim has from Qutba, the report above; nothing is built on ath-Tha'labi's version here. No tafsir consulted gives an occasion of revelation for the verse. What the sound report keeps is a human moment: a man at prayer catching one phrase about tall palms and holding on to it, repeating it, before he had understood it.",
            "bn": "কুরতুবী উল্লেখ করেন, সা'লাবী কুতবা (রাঃ) থেকে শব্দটির উচ্চারণ নিয়ে একটি বর্ণনা আনেন, যার কোনো মান উল্লেখ নেই। এর পাশেই কুরতুবী রাখেন সহীহ মুসলিমে কুতবা (রাঃ) থেকে যা আছে, অর্থাৎ উপরের বর্ণনাটি। সা'লাবীর ভাষ্যের উপর এখানে কিছুই দাঁড় করানো হয়নি। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের নাযিলের কোনো উপলক্ষ বলে না। সহীহ বর্ণনাটি যা ধরে রাখে, তা এক মানবিক মুহূর্ত: নামাযে দাঁড়ানো এক মানুষ উঁচু খেজুরগাছের একটি বাক্যাংশ শুনে আঁকড়ে ধরেছেন, বারবার আওড়াচ্ছেন, তখনো তার অর্থ বোঝার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Than What They Deny",
          "bn": "অস্বীকারের চেয়েও বড় নিদর্শন"
        },
        "p": [
          {
            "en": "Why palms in an argument about the grave? The commentators answer from the passage as a whole. Ibn Kathir, in the English abridgement, says Allah makes known His power by creating what is bigger than what the deniers wondered at and whose possibility they discounted. Of the land revived by rain he says this should provide proof of resurrection after death and disintegration, and he cites 40:57, 46:33 and 41:39 for the same reasoning. Ma'arif al-Qur'an opens the group of verses with the same point.",
            "bn": "কবরের প্রশ্নের মধ্যে খেজুরগাছ কেন? তাফসীরকারেরা জবাব দেন পুরো অনুচ্ছেদ থেকে। ইবন কাসীরের ইংরেজি সংক্ষেপে আছে, অস্বীকারকারীরা যে বিষয়ে অবাক হয়েছিল আর যার সম্ভাবনাই উড়িয়ে দিয়েছিল, আল্লাহ তার চেয়েও বড় কিছু সৃষ্টি করে নিজের কুদরত জানিয়ে দেন। বৃষ্টিতে জীবিত হয়ে ওঠা জমি সম্পর্কে তিনি বলেন, মৃত্যু ও মিশে যাওয়ার পর পুনরুত্থানের প্রমাণ এখানেই থাকা উচিত। একই যুক্তির জন্য তিনি ৪০:৫৭, ৪৬:৩৩ ও ৪১:৩৯ আয়াত উল্লেখ করেন। মাআরিফুল কুরআনও আয়াতগুলোর আলোচনা শুরু করে একই কথা দিয়ে।"
          },
          {
            "en": "As-Sa'di's summary of the passage, already set out on the page for 50:9, reads its signs as pointing to power, wisdom, mercy and oneness, and ends with the step the passage itself takes: the reviving of the earth after its death is evidence that Allah will revive the dead to recompense them. The palm belongs to that chain. It rises from land the rain revived, and its fruit is part of the provision that 50:11 names before it says: thus is the emergence.",
            "bn": "সা'দী পুরো অনুচ্ছেদের যে সারকথা বলেছেন, তা ৫০:৯ আয়াতের পাতায় আগেই এসেছে। তাঁর মতে এর নিদর্শনগুলো ইশারা করে আল্লাহর কুদরত, হিকমত, রহমত ও একত্বের দিকে। আর তিনি শেষ করেন সেই ধাপ দিয়ে, যা অনুচ্ছেদ নিজেই নেয়: মরে যাওয়া জমিকে আবার জীবিত করা প্রমাণ করে যে আল্লাহ মৃতদের জীবিত করবেন, তাদের আমলের প্রতিদান দিতে। খেজুরগাছ এই শিকলেরই একটি কড়া। বৃষ্টিতে জেগে ওঠা জমি থেকেই সে মাথা তোলে, আর তার ফল সেই রিযকের অংশ, যার নাম ৫০:১১ আয়াত নেয়, তারপর বলে: এভাবেই হবে বেরিয়ে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifting the Eyes to a Palm",
          "bn": "খেজুরগাছের দিকে চোখ তোলা"
        },
        "p": [
          {
            "en": "Put the verse beside an ordinary hour. The passage has asked the reader to look at the sky, then at the ground, then at the rain. Here the eye goes up again, to the crown of a palm above the field, where fruit forms in closed cases. Verse 50:8 has already said who gains from such looking: every servant who turns to Allah, munib. The signs stand open to everyone, and the insight is for the one who turns.",
            "bn": "আয়াতটিকে একটি সাধারণ দিনের পাশে রাখুন। অনুচ্ছেদ পাঠককে প্রথমে আকাশের দিকে, তারপর মাটির দিকে, তারপর বৃষ্টির দিকে তাকাতে বলেছে। এখানে চোখ আবার উপরে ওঠে, খেতের উপরে মাথা তোলা খেজুরগাছের চূড়ায়, যেখানে বন্ধ খোসার ভেতরে ফল তৈরি হচ্ছে। এমন তাকানো থেকে কে লাভবান হয়, ৫০:৮ আয়াত তা আগেই বলে দিয়েছে: প্রত্যেক মুনীব বান্দা, যে আল্লাহর দিকে ফেরে। নিদর্শন সবার সামনেই খোলা, কিন্তু অন্তর্দৃষ্টি পায় সে, যে ফেরে।"
          },
          {
            "en": "A date in the hand is the end of a long line: rain sent down, a trunk raised high, a sheath packed out of sight and then split open. None of those steps were ours. The verse asks for gratitude that follows food back to its Giver, and for a calmer trust about what is still unseen. Qutba ibn Malik kept repeating a phrase he had not yet understood. A reader can carry the tall palm into the day in the same way, and let it lift the eyes toward the return.",
            "bn": "হাতের একটি খেজুর এক দীর্ঘ পথের শেষ মাথা। বৃষ্টি নেমেছে, কাণ্ড উঁচু হয়েছে, চোখের আড়ালে খোসার ভেতরে ফল গুছিয়ে রাখা হয়েছে, তারপর খোসা ফেটেছে। এর কোনো ধাপই আমাদের হাতে ছিল না। আয়াতটি এমন কৃতজ্ঞতা চায়, যা খাবারকে অনুসরণ করে তার দাতা পর্যন্ত পৌঁছে যায়। আর চায়, যা এখনো অদেখা, তা নিয়ে আরেকটু শান্ত ভরসা। কুতবা ইবন মালিক (রাঃ) একটি বাক্যাংশ বারবার আওড়াচ্ছিলেন, যার অর্থ তখনো বোঝেননি। পাঠকও তেমনি উঁচু খেজুরগাছের ছবিটা দিনের মধ্যে বয়ে নিতে পারেন, আর তা যেন চোখ তুলে দেয় ফিরে যাওয়ার দিকে।"
          }
        ]
      }
    ]
  },
  "50:12-13": {
    "sections": [
      {
        "h": {
          "en": "After the Rain, Six Names",
          "bn": "বৃষ্টির পরে ছয়টি নাম"
        },
        "p": [
          {
            "en": "The verses before these look up at a sky without a crack, down at an earth spread wide, and out at rain that raises gardens, grain and tall palms, until 50:11 closes: thus will be the coming forth. Then, without a pause, the surah turns from the land to the past. Seven Arabic words in 50:12 and four in 50:13 give six names of those who denied before. Maududi calls the passage a reasoning from history for the Hereafter: the earlier verses argued that a raising is possible, and these show what became of nations that denied it.",
            "bn": "এর আগের আয়াতগুলো চোখ ফেরায় ফাটলহীন আকাশের দিকে, বিছিয়ে দেওয়া জমিনের দিকে, আর সেই বৃষ্টির দিকে যা বাগান, শস্য আর উঁচু খেজুরগাছ জন্মায়। ৫০:১১ শেষ হয় এই কথায়: এভাবেই হবে বের হয়ে আসা। তারপর কোনো বিরতি ছাড়াই সূরাটি মাটি থেকে মুখ ফেরায় অতীতের দিকে। ৫০:১২-এ সাতটি আরবি শব্দ আর ৫০:১৩-এ চারটি, এতেই ছয়টি নাম, যারা আগে অস্বীকার করেছিল তাদের। মওদূদী অংশটিকে বলেন আখিরাতের পক্ষে ইতিহাস থেকে আনা যুক্তি। আগের আয়াতগুলো দেখিয়েছে, আবার জীবিত করা সম্ভব। আর এ আয়াতগুলো দেখায়, যে জাতিগুলো তা অস্বীকার করেছিল তাদের কী হয়েছিল।"
          },
          {
            "en": "Kadhdhabat qablahum qawmu Nuhin: before them the people of Noah denied. Al-Jalalayn notes that the verb is feminine because qawm, a people, carries a feminine sense. No story follows any name. Al-Qurtubi says he has told their stories elsewhere, and Ibn Kathir sends the reader back to Surat al-Furqan for ar-Rass. Nor does the list stop at 50:13. Al-Muyassar reads it on into 50:14, through the people of the thicket and of Tubba', to the verdict that closes it: all denied the messengers.",
            "bn": "কাযযাবাত কাবলাহুম কাওমু নূহ: তাদের আগে নূহের জাতি অস্বীকার করেছিল। জালালাইন খেয়াল করিয়ে দেন, ক্রিয়াটি স্ত্রীবাচক, কারণ কাওম শব্দের অর্থে স্ত্রীবাচক ভাব আছে। কোনো নামের পরেই কাহিনি আসেনি। কুরতুবী শুধু বলেন, এদের কাহিনি তিনি অন্য জায়গায় বলে এসেছেন। আর রাসবাসীদের জন্য ইবন কাসীর পাঠককে ফেরত পাঠান সূরা ফুরকানে। তালিকাটা ৫০:১৩-এ থেমেও যায় না। মুয়াসসার একটানা পড়ে যান ৫০:১৪ পর্যন্ত। সেখানে আসে আইকাবাসী আর তুব্বার জাতি, তারপর সমাপ্তির রায়: এরা সবাই রাসূলদের অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning and a Comfort",
          "bn": "একই তালিকায় হুঁশিয়ারি ও সান্ত্বনা"
        },
        "p": [
          {
            "en": "Before them: before whom? At-Tabari answers at once. Before these polytheists of his own people who denied Muhammad ﷺ. Ibn Kathir names them and states the purpose. Allah is threatening the disbelievers of Quraysh with what He brought on their likes, their peers and their counterparts among the deniers before them: the blows of vengeance and the painful punishment in this world. On his reading the list is held up in front of Makka. Those who hear it are meant to recognise their own conduct in it, and to fear the same end.",
            "bn": "তাদের আগে: কাদের আগে? তাবারী সঙ্গে সঙ্গে জবাব দেন। নবী মুহাম্মাদ ﷺ-এর নিজের জাতির যে মুশরিকরা তাঁকে অস্বীকার করেছিল, তাদের আগে। ইবন কাসীর তাদের নাম বলেন, উদ্দেশ্যটাও বলেন। আল্লাহ কুরাইশের কাফিরদের হুঁশিয়ার করছেন সেই পরিণতি দেখিয়ে, যা তিনি নামিয়েছিলেন তাদের আগের অস্বীকারকারীদের উপর, যারা ছিল তাদেরই মতো, তাদেরই সমগোত্রীয়। দুনিয়াতেই এসেছিল প্রতিশোধের আঘাত আর যন্ত্রণাদায়ক শাস্তি। তাঁর পাঠে তালিকাটা মক্কার সামনে তুলে ধরা হয়েছে, যাতে শ্রোতারা এতে নিজেদের আচরণ চিনতে পারে আর একই পরিণতির ভয় করে।"
          },
          {
            "en": "Al-Qurtubi puts the same point as a likeness. As these deny, so those denied, and the punishment came down on them; He reminded them of the news of the deniers before them and made them fear what had seized them. Ma'arif al-Qur'an hears a second voice in the list. The preceding verses told how the disbelievers rejected the prophethood of the Prophet ﷺ and the Hereafter, and this, it says, upset him. So Allah consoles him with the stories of earlier prophets and their peoples, so that he should not lose heart.",
            "bn": "কুরতুবী একই কথা বলেন তুলনা দিয়ে। এরা যেমন অস্বীকার করছে, ওরাও তেমনি অস্বীকার করেছিল, আর শাস্তি ওদের উপর নেমে এসেছিল। আল্লাহ এদের শুনিয়েছেন আগের অস্বীকারকারীদের খবর, আর ভয় দেখিয়েছেন সেই পাকড়াওয়ের, যা ওদের ধরেছিল। মাআরিফুল কুরআন তালিকার ভেতরে আরেকটি সুর শোনে। আগের আয়াতগুলোতে এসেছে, কাফিররা রাসূল ﷺ-এর নবুওয়াত আর আখিরাত দুটোই অস্বীকার করেছিল। তার ভাষায়, এতে তিনি কষ্ট পেয়েছিলেন। তাই আল্লাহ আগের নবীদের আর তাঁদের জাতির কাহিনি শুনিয়ে তাঁকে সান্ত্বনা দেন, যেন তিনি ভেঙে না পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied What, Exactly",
          "bn": "ঠিক কী অস্বীকার করেছিল"
        },
        "p": [
          {
            "en": "The verb kadhdhabat has no object in 50:12. The sentence says they denied and leaves the reader to supply what. As-Sa'di supplies the messengers: the nations before them denied their noble messengers and their great prophets. He then pairs each name with its prophet. Noah's people denied Noah (AS), Thamud denied Salih (AS), 'Ad denied Hud (AS), and the brothers of Lut denied Lut (AS). Tanwir al-Miqbas, a commentary attributed to Ibn 'Abbas, adds that Pharaoh and his folk denied Musa (AS). The list's own closing line in 50:14 agrees: all denied the messengers.",
            "bn": "৫০:১২-এ কাযযাবাত ক্রিয়ার কোনো কর্ম নেই। বাক্যটি শুধু বলে, তারা অস্বীকার করেছিল। কী অস্বীকার করেছিল, তা পাঠককে বুঝে নিতে হয়। সাদী বসান রাসূলদের কথা: আগের জাতিগুলো তাদের সম্মানিত রাসূল আর মহান নবীদের অস্বীকার করেছিল। তারপর তিনি প্রতিটি নামের পাশে তার নবীকে বসিয়ে দেন। নূহের জাতি নূহ (আঃ)-কে, সামূদ সালিহ (আঃ)-কে, ‘আদ হূদ (আঃ)-কে, আর লূতের ভাইয়েরা লূত (আঃ)-কে অস্বীকার করেছিল। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানভীরুল মিকবাস যোগ করে, ফেরাউন ও তার লোকেরা অস্বীকার করেছিল মূসা (আঃ)-কে। তালিকার নিজের সমাপ্তিবাক্যও, ৫০:১৪-এ, একই কথা বলে: সবাই রাসূলদের অস্বীকার করেছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an fills the gap differently in its rendering of the verse: it, the resurrection, was rejected before them. That fits a list placed straight after the coming forth of 50:11. Maududi, commenting on the verdict that closes the list, joins the two readings. They denied, he writes, the apostleship of their messengers as well as the news those messengers gave, that they would be raised back to life after death.",
            "bn": "মাআরিফুল কুরআন আয়াতের অনুবাদে ফাঁকটা পূরণ করে অন্যভাবে: তাদের আগে তা, অর্থাৎ পুনরুত্থান, অস্বীকার করা হয়েছিল। তালিকাটা বসেছে ঠিক ৫০:১১-এর বের হয়ে আসার কথার পরে, তাই এ পাঠ জায়গামতো মানিয়ে যায়। মওদূদী তালিকার শেষের রায়টির ব্যাখ্যায় দুই পাঠকে মিলিয়ে দেন। তাঁর ভাষায়, এরা রাসূলদের রিসালাতকেও অস্বীকার করেছিল, আর তাঁদের দেওয়া সেই খবরটাকেও, যে মৃত্যুর পর আবার জীবিত করে ওঠানো হবে।"
          },
          {
            "en": "Ibn Kathir, commenting on the verdict in 50:14, takes the point further. Each nation denied its own messenger, yet whoever denies even one messenger is as if he had denied them all. He cites 26:105, where the people of Noah are said to have denied the messengers, in the plural, though only one was sent to them. Maududi reasons the same way. The message all the messengers brought was one, so to deny one was to deny every one; and these nations, he adds, rejected the very idea that a human being could be sent by Allah.",
            "bn": "৫০:১৪-এর রায়ের ব্যাখ্যায় ইবন কাসীর কথাটা আরেক ধাপ এগিয়ে নেন। প্রতিটি জাতি অস্বীকার করেছিল নিজের রাসূলকে। কিন্তু যে একজন রাসূলকেও অস্বীকার করে, সে যেন সব রাসূলকেই অস্বীকার করল। প্রমাণ হিসেবে তিনি আনেন ২৬:১০৫, যেখানে বলা হয়েছে নূহের জাতি রাসূলদের অস্বীকার করেছিল। শব্দটা বহুবচন, অথচ তাদের কাছে এসেছিলেন একজনই। মওদূদীর যুক্তিও একই। সব রাসূল একটিই বার্তা এনেছিলেন, তাই একজনকে অস্বীকার করা মানে সবাইকে অস্বীকার করা। তিনি আরও বলেন, এ জাতিগুলো এই ধারণাটাই মানতে রাজি ছিল না যে আল্লাহ কোনো মানুষকে রাসূল করে পাঠাতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Well, and Whose It Was",
          "bn": "কূপ আর তার বাসিন্দারা"
        },
        "p": [
          {
            "en": "The second name is the hardest. Ashab ar-Rass appear in 25:38 as well, again only inside a list. Ma'arif al-Qur'an notes that rass has several meanings in Arabic, the best known being a well not built up with bricks or stones. Al-Muyassar renders the name simply as the companions of the well, and at-Tabari carries Mujahid's gloss in a single word: a well. Al-Tustari says the same. Whatever else they were, these people are named after a well.",
            "bn": "দ্বিতীয় নামটাই সবচেয়ে কঠিন। আসহাবুর রাস ২৫:৩৮ আয়াতেও এসেছে, সেখানেও শুধু এক তালিকার ভেতরে। মাআরিফুল কুরআন জানায়, আরবিতে রাস শব্দের কয়েকটি অর্থ আছে। সবচেয়ে পরিচিত অর্থ এমন কূপ, যা ইট বা পাথর দিয়ে বাঁধানো নয়। মুয়াসসার নামটার অর্থ করেন সোজাসুজি কূপবাসী, আর তাবারী মুজাহিদের ব্যাখ্যা আনেন এক শব্দে: কূপ। তুস্তারীও তা-ই বলেন। এরা আর যা-ই হোক, এদের নাম এসেছে একটা কূপ থেকে।"
          },
          {
            "en": "Who they were is another matter. At-Tabari repeats what he had said earlier: they were a people who rassu their prophet in a well, that is, sank him into it, a reading he carries from 'Ikrima. From ad-Dahhak he relays that ar-Rass is the well in which the companion of Ya-Sin was killed, the man who came running in 36:20. Al-Jalalayn says ar-Rass was the name of a well around which they lived with their livestock, worshipping idols. It is said, he adds, that their prophet was Hanzala ibn Safwan, while others name someone else.",
            "bn": "কিন্তু এরা কারা ছিল, সে প্রশ্ন আলাদা। তাবারী আগে যা বলে এসেছেন তা আবার বলেন: এরা এমন এক জাতি, যারা নিজেদের নবীকে কূপে ‘রাস্‌সু’ করেছিল, অর্থাৎ কূপে ডুবিয়ে দিয়েছিল। এ পাঠ তিনি আনেন ইকরিমা থেকে। দাহহাক থেকে তিনি বর্ণনা করেন, রাস সেই কূপ, যাতে সূরা ইয়াসীনের সেই ব্যক্তিকে হত্যা করা হয়েছিল, ৩৬:২০ আয়াতে যিনি দৌড়ে এসেছিলেন। জালালাইন বলেন, রাস ছিল একটা কূপের নাম। তার চারপাশে তারা পশুপাল নিয়ে বাস করত আর মূর্তিপূজা করত। তিনি যোগ করেন, বলা হয়, তাদের নবী ছিলেন হানযালা ইবন সাফওয়ান। আবার কেউ কেউ অন্য একজনের নাম বলেন।"
          },
          {
            "en": "A third line ties the name to Shu'ayb (AS). Tanwir al-Miqbas places ar-Rass near al-Yamama and says its people were the folk of Shu'ayb, who denied him. At-Tabari carries Qatada's report that the people of the thicket and the people of ar-Rass were two nations to whom Allah sent one prophet, Shu'ayb, and that He punished them with two different punishments. Al-Muyassar names the people of the thicket in 50:14 as Shu'ayb's people, but says nothing about who was sent to ar-Rass. The reports do not agree, and none of them closes the question.",
            "bn": "তৃতীয় এক ধারা নামটাকে জুড়ে দেয় শুআইব (আঃ)-এর সঙ্গে। তানভীরুল মিকবাস রাসকে বসায় ইয়ামামার কাছে, আর বলে এর অধিবাসীরা ছিল শুআইবের জাতি, যারা তাঁকে অস্বীকার করেছিল। তাবারী আনেন কাতাদার বর্ণনা: আইকাবাসী আর রাসবাসী ছিল দুটি আলাদা জাতি। আল্লাহ দুজাতির কাছে একজন নবীই পাঠিয়েছিলেন, শুআইবকে, আর তাদের শাস্তি দিয়েছিলেন দুই রকম শাস্তিতে। মুয়াসসার ৫০:১৪-এর আইকাবাসীদের বলেন শুআইবের জাতি, কিন্তু রাসের কাছে কে এসেছিলেন সে বিষয়ে কিছু বলেন না। বর্ণনাগুলো মেলে না, আর কোনোটাই প্রশ্নটার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Full Story or None",
          "bn": "পুরো কাহিনি, নাকি কিছুই না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, citing ad-Dahhak and other commentators, gives a full narrative. When the people of Salih (AS) were destroyed, a remnant of about 4,000 who had believed in him escaped. They left their homeland for Hadramawt in Yemen, with Salih among them, and settled by a well. In later generations their descendants took to idols; a prophet was sent to them, and they killed him. They were destroyed, the well their lives depended on fell useless, and their dwellings lay empty. Ma'arif links this to 22:45: many an abandoned well, and many a lofty palace.",
            "bn": "মাআরিফুল কুরআন দাহহাক ও অন্য তাফসীরকারদের সূত্রে পুরো একটা কাহিনি দেয়। সালিহ (আঃ)-এর জাতি যখন ধ্বংস হলো, তাঁর প্রতি ঈমান আনা প্রায় ৪,০০০ মানুষের একটি অবশিষ্ট দল রক্ষা পেয়েছিল। তারা নিজেদের দেশ ছেড়ে ইয়েমেনের হাদরামাউতে চলে যায়, সালিহ (আঃ)-ও ছিলেন তাদের সঙ্গে। সেখানে এক কূপের পাশে তারা বসতি গড়ে। পরের প্রজন্মে তাদের বংশধরেরা মূর্তিপূজায় জড়িয়ে পড়ে। তাদের কাছে একজন নবী পাঠানো হলে তারা তাঁকে হত্যা করে। তারা ধ্বংস হয়, যে কূপের উপর তাদের জীবন নির্ভর করত তা অকেজো হয়ে যায়, ঘরবাড়ি পড়ে থাকে জনশূন্য। মাআরিফুল কুরআন এর সঙ্গে জুড়ে দেয় ২২:৪৫: কত পরিত্যক্ত কূপ, কত সুউচ্চ প্রাসাদ।"
          },
          {
            "en": "Maududi takes the opposite course. Ar-Rass, he notes, is mentioned in 25:38 and here only among nations that rejected their prophets, with no further detail. Arab tradition knows two places of that name, one in Najd and one in northern Hijaz, and it is hard to say which was their home. No reliable detail of their story, he writes, survives in any tradition; the most that can be said with certainty is that they threw their prophet into a well. He adds that so brief an allusion suggests the Arabs of that time knew of them.",
            "bn": "মওদূদী হাঁটেন উল্টো পথে। তিনি খেয়াল করান, ২৫:৩৮ আয়াতে আর এখানে রাসবাসীদের নাম এসেছে শুধু নবীদের প্রত্যাখ্যানকারী জাতিগুলোর সারিতে, এর বেশি কোনো বিবরণ নেই। আরবের ঐতিহ্যে রাস নামে দুটি জায়গা পরিচিত, একটি নজদে, অন্যটি উত্তর হিজাযে। এদের বাসস্থান কোনটি ছিল, তা বলা কঠিন। তাঁর ভাষায়, কোনো বর্ণনাতেই এদের কাহিনির নির্ভরযোগ্য বিবরণ টিকে নেই। নিশ্চিত করে বড়জোর এটুকু বলা যায় যে তারা নিজেদের নবীকে কূপে ফেলে দিয়েছিল। তিনি আরও বলেন, এত সংক্ষিপ্ত ইঙ্গিত দেখে মনে হয়, সে যুগের আরবরা এদের কথা জানত।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamud, 'Ad and One King",
          "bn": "সামূদ, ‘আদ আর এক রাজা"
        },
        "p": [
          {
            "en": "The next names are better known. Thamud, says Ma'arif al-Qur'an, were the people of Salih (AS), whose story the Qur'an repeats several times. 'Ad, it says, were proverbial for their size, their physical strength and their power, and for the strength that came to them through their children. Hud (AS) was sent to them, and in the end they were destroyed by the punishment of a windstorm. As-Sa'di, as noted, gives each its prophet: Thamud denied Salih, and 'Ad denied Hud. Ibn Kathir names both inside the list and adds nothing to them here.",
            "bn": "পরের নামগুলো বেশি পরিচিত। মাআরিফুল কুরআন বলে, সামূদ ছিল সালিহ (আঃ)-এর জাতি, যাদের কাহিনি কুরআনে বারবার এসেছে। আর ‘আদ ছিল প্রবাদতুল্য, দেহের আকারে, শারীরিক শক্তিতে আর ক্ষমতায়, সেই সঙ্গে সন্তানসন্ততি থেকে পাওয়া শক্তিতেও। তাদের কাছে পাঠানো হয়েছিল হূদ (আঃ)-কে। শেষে ঝড়ো বাতাসের শাস্তিতে তারা ধ্বংস হয়ে যায়। আগেই যেমন এসেছে, সাদী প্রত্যেকের পাশে তার নবীকে বসান: সামূদ অস্বীকার করেছিল সালিহকে, ‘আদ অস্বীকার করেছিল হূদকে। ইবন কাসীর এখানে দুটো নাম তালিকার ভেতরে উল্লেখ করেন, এর বেশি কিছু যোগ করেন না।"
          },
          {
            "en": "Then comes Fir'awn, and with him the list changes shape: every other name in the two verses is a people, and this one is a single man. Ma'arif al-Qur'an explains the word as the title of the Egyptian king, notorious for his tyranny. Maududi pauses on the change. Pharaoh alone is named, he writes, because he had so dominated his people that they had no opinion or will of their own, and so he was held responsible for their deviation. Yet that does not absolve them, he adds: they answer for the weakness that let one man rule them so completely.",
            "bn": "তারপর আসে ফেরাউন, আর তালিকার চেহারা বদলে যায়। দুই আয়াতের বাকি সব নাম একেকটি জাতির, এটি একজন মানুষের। মাআরিফুল কুরআন শব্দটির ব্যাখ্যা দেয়: মিসরের রাজার উপাধি, যে তার জুলুমের জন্য কুখ্যাত। মওদূদী এই বদলটাতেই থামেন। তাঁর মতে, শুধু ফেরাউনের নাম এসেছে, কারণ সে নিজের জাতির উপর এমনভাবে চেপে বসেছিল যে তাদের নিজস্ব মত বা ইচ্ছা বলে কিছু ছিল না। তাই তাদের বিপথে যাওয়ার দায় চাপানো হয়েছে তার ঘাড়ে। তবে এতে জাতি দায়মুক্ত হয় না, তিনি যোগ করেন। একজন মানুষকে নিজেদের উপর এতটা চেপে বসতে দেওয়ার দুর্বলতার জবাব তাদেরই দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flood and a Foul Lake",
          "bn": "মহাপ্লাবন আর দুর্গন্ধময় হ্রদ"
        },
        "p": [
          {
            "en": "The two verses open and close on the best-known endings. For the people of Noah (AS), Ibn Kathir recalls the drowning Allah sent on them, a flood that covered all the people of the earth. Ma'arif al-Qur'an recalls instead the length of the call: Nuh preached to his people for 950 years, and in answer they not only rejected him but put him through many hardships. The first name on the list is a people given a very long time to listen, who still refused.",
            "bn": "দুই আয়াত শুরু আর শেষ হয়েছে সবচেয়ে পরিচিত দুই পরিণতি দিয়ে। নূহ (আঃ)-এর জাতির বেলায় ইবন কাসীর মনে করিয়ে দেন সেই ডুবিয়ে মারার কথা, যা আল্লাহ তাদের উপর পাঠিয়েছিলেন, এমন প্লাবন যা পৃথিবীর সব মানুষকে ঘিরে ফেলেছিল। মাআরিফুল কুরআন বরং মনে করায় দাওয়াতের দৈর্ঘ্য। নূহ (আঃ) ৯৫০ বছর তাঁর জাতিকে দাওয়াত দিয়েছিলেন। জবাবে তারা শুধু তাঁকে প্রত্যাখ্যানই করেনি, নানা কষ্টও দিয়েছিল। তালিকার প্রথম নামটি তাই এমন এক জাতির, যারা শোনার জন্য দীর্ঘ সময় পেয়েছিল, তবু ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "The last name is ikhwan Lut, the brothers of Lut. Ibn Kathir explains them as the nation to whom he was sent, the people of Sodom and the settlements around it in the low valley. Allah, he writes, made the earth swallow them and turned their land into a foul, stinking lake, because of their disbelief, their tyranny and their opposition to the truth. Ma'arif al-Qur'an and Tanwir al-Miqbas both read the phrase plainly as the people of Lut (AS). None of the commentaries fetched for these verses pauses on the word brothers, and this article does not guess at it.",
            "bn": "শেষ নামটি ইখওয়ানু লূত, লূতের ভাইয়েরা। ইবন কাসীর ব্যাখ্যা করেন, এরা সেই জাতি যাদের কাছে তাঁকে পাঠানো হয়েছিল: নিচু উপত্যকার সাদুম আর তার আশপাশের জনপদের অধিবাসীরা। তাঁর ভাষায়, আল্লাহ তাদেরসহ মাটি ধসিয়ে দেন আর তাদের দেশকে বানিয়ে দেন এক নোংরা, দুর্গন্ধময় হ্রদ। কারণ ছিল তাদের কুফর, সীমালঙ্ঘন আর সত্যের বিরোধিতা। মাআরিফুল কুরআন আর তানভীরুল মিকবাস দুটোই কথাটার সরল অর্থ করে: লূত (আঃ)-এর জাতি। এ দুই আয়াতের জন্য সংগৃহীত কোনো তাফসীর ভাইয়েরা শব্দটা নিয়ে আলাদা করে থামেনি, তাই এ প্রবন্ধও তা নিয়ে অনুমান করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name for Anyone Living",
          "bn": "আজকের কারও নাম এ তালিকায় নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. These verses name nations that denied their messengers, and the next verse says that Allah's threat fell due on them. They describe exactly that and nothing more. The judgement was Allah's own, carried out on peoples long gone. The commentaries fetched here identify no living people with ar-Rass, with Sodom or with any other name on the list, and no reader should. The verses give no licence to any person or group to call another community the heirs of these nations, or to treat anyone as marked for their fate.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ দুই আয়াত সেই জাতিগুলোর নাম বলে, যারা নিজেদের রাসূলদের অস্বীকার করেছিল। আর পরের আয়াত জানায়, আল্লাহর হুঁশিয়ারি তাদের উপর সত্য হয়ে নেমেছিল। আয়াতগুলো ঠিক এটুকুই বলে, এর বেশি নয়। ফয়সালা ছিল আল্লাহর নিজের, আর তা কার্যকর হয়েছিল বহু আগে বিলীন হয়ে যাওয়া জাতিগুলোর উপর। এখানে সংগৃহীত তাফসীরগুলো আজকের কোনো জনগোষ্ঠীকে রাসবাসী, সাদুমবাসী বা তালিকার অন্য কোনো নামের সঙ্গে মিলিয়ে দেয়নি, আর কোনো পাঠকেরও তা করা উচিত নয়। কোনো জাতিকে এদের উত্তরসূরি বলে দাগানোর, বা কাউকে এদের পরিণতির যোগ্য ঠাওরানোর কোনো অনুমতি এ আয়াত কোনো মানুষ বা দলকে দেয় না।"
          },
          {
            "en": "The denial, in every case, belongs to the people who heard; the verses record nothing against the messengers sent to them. On hadith, none of the commentaries fetched for 50:12 and 50:13 attaches a narration to these two verses. The reports the commentators bring nearby, on Tubba' in 50:14 and on the raising again in 50:15, belong to those verses and are left to them. No occasion of revelation is given for these lines in the sources fetched either. What stands here is the Qur'an's own list, read by its commentators.",
            "bn": "প্রতিটি ক্ষেত্রে অস্বীকারের দায় তাদের, যারা শুনেছিল। যে রাসূলদের পাঠানো হয়েছিল, তাঁদের বিরুদ্ধে আয়াতগুলো কিছুই লেখে না। হাদীসের কথা বললে, ৫০:১২ ও ৫০:১৩-এর জন্য সংগৃহীত কোনো তাফসীর এ দুই আয়াতের সঙ্গে কোনো বর্ণনা জুড়ে দেয়নি। তাফসীরকারেরা আশপাশে যে বর্ণনাগুলো আনেন, ৫০:১৪-এ তুব্বা নিয়ে আর ৫০:১৫-এ আবার সৃষ্টি করা নিয়ে, সেগুলো ওই আয়াতগুলোরই, সেখানেই থাকুক। সংগৃহীত সূত্রে এ দুই আয়াতের কোনো শানে নুযূলও আসেনি। এখানে যা আছে, তা কুরআনের নিজের তালিকা আর তার তাফসীরকারদের পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Finding My Own Line",
          "bn": "তালিকায় নিজের লাইন খোঁজা"
        },
        "p": [
          {
            "en": "Each of these peoples once had a messenger standing in front of it, speaking plainly, and each is remembered now by little more than a name, a well, a flood or a lake. The Prophet ﷺ heard the list as comfort; his deniers were meant to hear it as warning. A reader today can hear it as both: the warning while it is still only a warning, and the comfort on the day doing right is mocked. A few verses on, the surah names what a reminder like this needs to land: a heart, or a hearing given with full attention (50:37).",
            "bn": "এই জাতিগুলোর প্রত্যেকটির সামনে একদিন একজন রাসূল দাঁড়িয়ে সোজা কথায় সত্য বলেছিলেন। আজ তাদের মনে রাখা হয় প্রায় শুধু একটা নাম দিয়ে, একটা কূপ, একটা প্লাবন বা একটা হ্রদ দিয়ে। নবী ﷺ তালিকাটা শুনেছিলেন সান্ত্বনা হিসেবে, আর তাঁর অস্বীকারকারীদের তা শোনার কথা ছিল হুঁশিয়ারি হিসেবে। আজকের পাঠক দুটো হিসেবেই শুনতে পারেন। হুঁশিয়ারি, যতক্ষণ তা শুধু হুঁশিয়ারি হয়ে আছে। আর সান্ত্বনা, যেদিন ঠিক কাজ করার জন্য ঠাট্টা শুনতে হয়। কয়েক আয়াত পরে সূরাটি বলে দেয়, এমন উপদেশ কাজে লাগাতে কী লাগে: একটা হৃদয়, অথবা পুরো মনোযোগ দিয়ে কান পাতা (৫০:৩৭)।"
          }
        ]
      }
    ]
  },
  "50:14": {
    "sections": [
      {
        "h": {
          "en": "The Roll Reaches Its Verdict",
          "bn": "তালিকা পৌঁছায় রায়ে"
        },
        "p": [
          {
            "en": "Wa-ashabu l-aykati wa-qawmu Tubba': and the people of the thicket and the people of Tubba'. Nine Arabic words finish a list that began two verses back with the people of Noah. Six names came before, and these two close the roll. The last five words then give the sentence the whole list was moving towards: kullun kadhdhaba r-rusula fa-haqqa wa'id, each denied the messengers, so My threat fell due. Al-Muyassar reads 50:12 to 50:14 as one continuous statement that ends on this verdict.",
            "bn": "ওয়া আসহাবুল আইকাতি ওয়া কাওমু তুব্বা: আর আইকাবাসী ও তুব্বার জাতি। দুই আয়াত আগে নূহের জাতিকে দিয়ে যে তালিকা শুরু হয়েছিল, আরবি নয়টি শব্দে তা শেষ হয়। আগে এসেছে ছয়টি নাম, এ দুটি দিয়ে তালিকা বন্ধ হলো। এরপর শেষ পাঁচ শব্দে আসে সেই বাক্য, পুরো তালিকা যার দিকে এগোচ্ছিল: কুল্লুন কাযযাবার রুসুলা ফাহাক্কা ওয়াঈদ, প্রত্যেকেই রাসূলদের মিথ্যা বলেছিল, ফলে আমার হুমকি সত্য হয়ে নেমেছিল। মুয়াসসার ৫০:১২ থেকে ৫০:১৪ পর্যন্ত একটানা একটি বক্তব্য হিসেবে পড়ে, যা এই রায়ে গিয়ে থামে।"
          },
          {
            "en": "Al-Muyassar also says before whom the list is held up: before these polytheists of Quraysh, these peoples had denied. The two names in this verse are the least familiar of the eight, and the surah adds nothing to them here: no story, no prophet's name, no account of how they ended. What the commentators supply about each comes next, kept to what the texts fetched for this verse actually say. The first six names are treated in the article on 50:12 and 50:13.",
            "bn": "তালিকাটা কাদের সামনে তুলে ধরা হচ্ছে, মুয়াসসার সেটাও বলে দেয়: কুরাইশের এই মুশরিকদের আগে এ জাতিগুলো অস্বীকার করেছিল। আটটি নামের মধ্যে এ আয়াতের দুটিই সবচেয়ে কম পরিচিত। অথচ সূরা এখানে তাদের নিয়ে আর কিছু যোগ করে না। কোনো কাহিনি নেই, কোনো নবীর নাম নেই, কীভাবে তাদের শেষ হলো তারও বর্ণনা নেই। তাফসীরকারেরা প্রত্যেকের সম্পর্কে যা দেন, তা সামনে আসছে, আর তা সীমিত থাকবে এ আয়াতের জন্য সংগ্রহ করা লেখায় যা সত্যিই আছে তার মধ্যে। প্রথম ছয়টি নামের আলোচনা আছে ৫০:১২ ও ৫০:১৩ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Named for Trees",
          "bn": "গাছের নামে পরিচিত এক জাতি"
        },
        "p": [
          {
            "en": "Ayka is a word for trees. Qatada, in a report that at-Tabari brings, explains it as trees grown into one another. Ma'arif al-Qur'an renders it a dense bush, a wood or a forest, and says these people lived in such a place. Al-Jalalayn calls it a small forest. The name tells where they lived before it tells anything they did, much as the people of ar-Rass, earlier in the list, are known by a well.",
            "bn": "আইকা শব্দটা গাছের সঙ্গে জড়িত। তাবারী কাতাদার একটি বর্ণনা এনেছেন, সেখানে আইকার ব্যাখ্যা: একটার সঙ্গে আরেকটা জড়িয়ে যাওয়া গাছপালা। মাআরিফুল কুরআন এর অর্থ করে ঘন ঝোপ, বন বা জঙ্গল, আর বলে এরা এমনই এক জায়গায় বাস করত। জালালাইন বলে, ছোট একটি বন। তাদের কাজের কথা বলার আগে নামটা জানিয়ে দেয় তারা কোথায় থাকত। তালিকার আগের দিকে রাস্‌সের লোকেরাও যেমন পরিচিত একটি কূপের নামে।"
          },
          {
            "en": "Whose people they were, the commentaries agree. Ibn Kathir says they are the nation of Shu'ayb (AS), and al-Muyassar says the same. As-Sa'di puts it as a plain sentence: the people of the thicket denied Shu'ayb. Ma'arif al-Qur'an adds that Shu'ayb was sent to them, that they disobeyed him, and that they were destroyed by divine punishment. Qatada's further report, that the thicket and ar-Rass were two nations sent one prophet, is given in the article on 50:12 and 50:13.",
            "bn": "এরা কার জাতি, এ নিয়ে তাফসীরগুলো একমত। ইবন কাসীর বলেন, এরা শুআইব (আঃ)-এর জাতি, মুয়াসসারও তা-ই বলে। সা'দী সোজা এক বাক্যে বলেন: আইকাবাসী শুআইবকে মিথ্যা বলেছিল। মাআরিফুল কুরআন যোগ করে, শুআইবকে তাদের কাছে পাঠানো হয়েছিল, তারা তাঁর অবাধ্য হয়েছিল, আর আল্লাহর শাস্তিতে ধ্বংস হয়েছিল। কাতাদার আরেকটি বর্ণনা আছে: আইকা আর রাস্‌স ছিল দুটি জাতি, যাদের কাছে একজন নবীই পাঠানো হয়েছিল। সে আলোচনা আছে ৫০:১২ ও ৫০:১৩ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "The Qur'an tells their story elsewhere. In 26:176 the same people are said to have denied the messengers, in the plural, and the verses after it give Shu'ayb's (AS) call and their answer, ending in 26:189 with the punishment of the day of the overshadowing cloud. Sahl at-Tustari, commenting under 50:12, adds an inner reading beside the plain one: the dwellers in the wood are those who chase their desires. He offers it as an inner meaning, not as a replacement for the plain sense.",
            "bn": "তাদের কাহিনি কুরআন অন্য জায়গায় বলেছে। ২৬:১৭৬ আয়াতে এই লোকদের সম্পর্কেই বলা হয়েছে, তারা রাসূলদের মিথ্যা বলেছিল, সেখানেও বহুবচনে। পরের আয়াতগুলোতে আছে শুআইব (আঃ)-এর দাওয়াত আর তাদের জবাব, যা শেষ হয় ২৬:১৮৯ আয়াতে, মেঘের ছায়ার দিনের শাস্তিতে। সাহল তুসতারী ৫০:১২ আয়াতের আলোচনায় সরল অর্থের পাশে একটি ভেতরের অর্থও দেন: বনের বাসিন্দারা হলো প্রবৃত্তির পেছনে ছোটা লোকেরা। তিনি একে ভেতরের অর্থ হিসেবেই বলেন, সরল অর্থের বদলে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Tubba', Name or Title",
          "bn": "তুব্বা: নাম, না উপাধি"
        },
        "p": [
          {
            "en": "The second name is a people known through its king. Ibn Kathir says only that Tubba' is the Yemeni, and that he has told his story in Surat ad-Dukhan and need not repeat it. Ma'arif al-Qur'an also sends the reader to 44:37, the one other verse that names the people of Tubba'. Al-Muyassar calls him Tubba' the Himyari, that is, of the people of Himyar, and al-Baghawi says the same and gives his name as As'ad Abu Karib.",
            "bn": "দ্বিতীয় নামটি এমন এক জাতির, যাদের চেনা যায় তাদের রাজার নামে। ইবন কাসীর শুধু বলেন, তুব্বা হলেন ইয়ামানী, তাঁর কাহিনি তিনি সূরা দুখানে বলে এসেছেন, এখানে আর দোহরানোর দরকার নেই। মাআরিফুল কুরআনও পাঠককে পাঠায় ৪৪:৩৭ আয়াতে। তুব্বার জাতির নাম কুরআনে আর ওই একটি আয়াতেই আছে। মুয়াসসার তাঁকে বলে হিময়ারী তুব্বা, অর্থাৎ হিময়ার গোত্রের। বাগাভীও তা-ই বলেন, আর তাঁর নাম জানান আসআদ আবু কারিব।"
          },
          {
            "en": "Others treat the word as a title. As-Sa'di says a Tubba' was any king who ruled Yemen in the time before Islam, and Ma'arif al-Qur'an calls it the title of the king of Yemen. Tanwir al-Miqbas, a commentary attributed to Ibn 'Abbas, explains the word: he was called Tubba' for the great number of his followers, his atba'. Here the commentators part. Al-Baghawi names one man, while as-Sa'di holds that Allah did not tell us which Tubba' is meant. The difference is left where it stands.",
            "bn": "কেউ কেউ শব্দটাকে উপাধি হিসেবে দেখেন। সা'দী বলেন, ইসলামের আগের যুগে যে-ই ইয়ামানের রাজা হতেন, তিনিই তুব্বা। মাআরিফুল কুরআনও বলে, এটা ইয়ামানের রাজার উপাধি। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানভীরুল মিকবাস নামটার কারণও বলে: অনুসারী, অর্থাৎ আতবা, অনেক বেশি ছিল বলে তাঁকে তুব্বা বলা হতো। এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। বাগাভী একজন নির্দিষ্ট মানুষের নাম বলেন। আর সা'দীর মতে, কোন তুব্বা উদ্দেশ্য, আল্লাহ তা আমাদের জানাননি। মতভেদটা যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "His People, Not the King",
          "bn": "দায় জাতির, রাজার নয়"
        },
        "p": [
          {
            "en": "One detail in the wording draws comment. The verse does not count Tubba' among the deniers; it names his people. Al-Baghawi carries Qatada's remark on exactly this: Allah blamed the people of Tubba' and did not blame Tubba'. Al-Jalalayn gives the reason. Tubba', it says, had submitted to God and called his people to the same submission, and they denied him. Tanwir al-Miqbas also describes him as one who surrendered to Allah. On these readings the king and his nation stand on opposite sides of the verdict.",
            "bn": "আয়াতের শব্দচয়নের একটি খুঁটিনাটি তাফসীরকারদের নজর কেড়েছে। আয়াত তুব্বাকে অস্বীকারকারীদের মধ্যে গোনে না, নাম নেয় তাঁর জাতির। বাগাভী ঠিক এ বিষয়ে কাতাদার কথা আনেন: আল্লাহ নিন্দা করেছেন তুব্বার জাতির, তুব্বার নয়। কারণটা জালালাইনে আছে। তুব্বা নিজে আল্লাহর কাছে আত্মসমর্পণ করেছিলেন, জাতিকেও সেদিকে ডেকেছিলেন, আর তারা তাঁকে অস্বীকার করেছিল। তানভীরুল মিকবাসও তাঁকে আল্লাহর কাছে আত্মসমর্পণকারী বলে। এসব ব্যাখ্যায় রাজা আর তাঁর জাতি রায়ের দুই বিপরীত দিকে দাঁড়িয়ে।"
          },
          {
            "en": "At-Tabari adds from Ibn Ishaq that the people of Tubba' worshipped idols. He then relays longer reports, from 'Abdullah ibn Salam and from Ibn Ishaq, of a trial by fire in Yemen over Tubba' and his faith. None of them is traced to the Prophet ﷺ, and they are not retold here. He also relays, through Ibn Lahi'a, a saying attributed to the Prophet ﷺ about Tubba'. It carries no grading in the sources fetched here, so it is only mentioned.",
            "bn": "তাবারী ইবন ইসহাক থেকে যোগ করেন, তুব্বার জাতি মূর্তিপূজা করত। এরপর তিনি আরও দীর্ঘ কিছু বর্ণনা আনেন, আব্দুল্লাহ ইবন সালাম (রাঃ) থেকে এবং ইবন ইসহাক থেকে। সেগুলোর বিষয় ইয়ামানে আগুনের এক পরীক্ষা, তুব্বা আর তাঁর দ্বীনকে ঘিরে। এর কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায় না, তাই এখানে সেগুলো আবার বলা হলো না। ইবন লাহীআর সূত্রে তাবারী তুব্বা সম্পর্কে নবী ﷺ-এর নামে একটি কথাও আনেন। এখানে সংগ্রহ করা উৎসে এর কোনো মান নির্ণয় নেই, তাই শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Left Unnamed",
          "bn": "যে রাসূলের নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di stops on what the verse leaves out. The people of Tubba', he writes, denied the messenger Allah sent to them, and Allah did not tell us who that messenger was, nor which of the Tubba's is meant. His explanation, offered with \"and Allah knows best\", is that the matter was well known to the Arabs. These were among the ancient Arabs, whose affairs did not escape the Arabs, least of all so great an event as this. For the first hearers the name alone called up the story.",
            "bn": "আয়াত যা বলেনি, সা'দী সেখানে থামেন। তিনি লেখেন, তুব্বার জাতি সেই রাসূলকে অস্বীকার করেছিল, যাঁকে আল্লাহ তাদের কাছে পাঠিয়েছিলেন। কিন্তু সে রাসূল কে ছিলেন, আর তুব্বাদের মধ্যে কোন তুব্বা উদ্দেশ্য, আল্লাহ আমাদের জানাননি। কারণ হিসেবে তিনি বলেন, আর আল্লাহই ভালো জানেন: আরবদের কাছে বিষয়টা সুপরিচিত ছিল। এরা ছিল প্রাচীন খাঁটি আরবদের অন্তর্ভুক্ত, যাদের ঘটনাবলি আরবদের অজানা থাকত না, বিশেষত এত বড় একটি ঘটনা। প্রথম শ্রোতাদের কাছে শুধু নামটুকুই পুরো কাহিনি মনে করিয়ে দিত।"
          },
          {
            "en": "That reserve is worth keeping. The sources fetched here name Tubba' himself in more than one way, but none names the messenger sent to his people, and this article does not supply one. What the verse fixes is enough: a messenger came, the people heard him, they denied him, and the threat fell due. The same holds for every name on the list, whether the Qur'an tells the story at length elsewhere, as with the thicket, or, as with Tubba', leaves nearly all of it to its first hearers.",
            "bn": "এই সংযম ধরে রাখার মতো। এখানে সংগ্রহ করা উৎসগুলো তুব্বার পরিচয় নানাভাবে দেয়, কিন্তু তাঁর জাতির কাছে পাঠানো রাসূলের নাম কোনোটিই বলে না। এ প্রবন্ধও কোনো নাম জুড়ে দেবে না। আয়াত যা নিশ্চিত করে, তা-ই যথেষ্ট। একজন রাসূল এসেছিলেন, লোকেরা তাঁর কথা শুনেছিল, তাঁকে অস্বীকার করেছিল, আর হুমকি সত্য হয়ে নেমেছিল। তালিকার প্রতিটি নামের বেলায় একই কথা। আইকার মতো কারও কাহিনি কুরআন অন্যত্র বিস্তারিত বলেছে, আবার তুব্বার মতো কারও প্রায় সবটুকুই ছেড়ে দিয়েছে প্রথম শ্রোতাদের জানার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Nation, Every Messenger",
          "bn": "প্রতিটি জাতি, সব রাসূল"
        },
        "p": [
          {
            "en": "Kullun kadhdhaba: each one denied. The word kull is singular in form and the verb with it is singular too, so the sentence takes the nations one at a time. Ibn Kathir reads it so: each of these nations and these generations denied its messenger. Al-Qurtubi says each of these denying nations denied the messengers, and al-Baghawi, each of those mentioned. No nation on the list is a bystander to another's denial. Each answers for its own.",
            "bn": "কুল্লুন কাযযাবা: প্রত্যেকেই অস্বীকার করেছিল। আরবিতে কুল্লুন শব্দটি রূপে একবচন, তার সঙ্গের ক্রিয়াটিও একবচন। ফলে বাক্যটা জাতিগুলোকে একটা একটা করে ধরে। ইবন কাসীরও এভাবে পড়েন: এই জাতিগুলো আর এই প্রজন্মগুলোর প্রত্যেকে নিজ নিজ রাসূলকে মিথ্যা বলেছিল। কুরতুবী বলেন, এই অস্বীকারকারী জাতিগুলোর প্রত্যেকে রাসূলদের মিথ্যা বলেছিল। বাগাভী বলেন, উল্লিখিতদের প্রত্যেকে। তালিকার কোনো জাতি অন্যের অস্বীকারের নিছক দর্শক নয়। প্রত্যেকে জবাবদিহি করবে নিজেরটার।"
          },
          {
            "en": "Yet the object is plural: ar-rusul, the messengers. Ibn Kathir explains that whoever denies one messenger is as if he had denied them all, a point the article on 50:12 and 50:13 sets out with his proof from 26:105. He adds one more step here: had all the messengers come to them, they would have denied every one. The thicket fits the pattern exactly. In 26:176 they too are said to have denied the messengers, and the verses after it name only Shu'ayb (AS) as speaking to them.",
            "bn": "অথচ কর্মটি বহুবচন: আর-রুসুল, রাসূলগণ। ইবন কাসীর ব্যাখ্যা করেন, যে একজন রাসূলকে অস্বীকার করে, সে যেন সব রাসূলকেই অস্বীকার করল। ২৬:১০৫ আয়াত দিয়ে তাঁর এ যুক্তির আলোচনা আছে ৫০:১২ ও ৫০:১৩ আয়াতের প্রবন্ধে। এখানে তিনি আরও এক ধাপ এগোন: সব রাসূলও যদি তাদের কাছে আসতেন, তারা প্রত্যেককেই অস্বীকার করত। আইকাবাসীরা ঠিক এই ছকেই পড়ে। ২৬:১৭৬ আয়াতে তাদের সম্পর্কেও বলা হয়েছে, তারা রাসূলদের মিথ্যা বলেছিল। অথচ পরের আয়াতগুলোতে তাদের সঙ্গে কথা বলতে দেখা যায় শুধু শুআইব (আঃ)-কে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Threat Fell Due",
          "bn": "যখন হুমকি সত্য হলো"
        },
        "p": [
          {
            "en": "Fa-haqqa wa'id: so My threat fell due. At-Tabari explains: the threat We made them for their disbelief in Allah became binding on them, and the punishment and the vengeance came down on them. Al-Baghawi says simply, My punishment became binding on them. Al-Qurtubi spells the word out with its pronoun, wa'idi, My threat, and pairs it with My punishment. Al-Muyassar keeps the same line: the threat Allah had made them for their disbelief fell due.",
            "bn": "ফাহাক্কা ওয়াঈদ: ফলে আমার হুমকি সত্য হয়ে নেমেছিল। তাবারী ব্যাখ্যা করেন: আল্লাহর প্রতি কুফরির কারণে তাদের যে হুমকি আমি দিয়েছিলাম, তা তাদের উপর অবধারিত হয়ে গেল, আর আযাব ও প্রতিশোধ তাদের উপর নেমে এল। বাগাভী সংক্ষেপে বলেন, আমার শাস্তি তাদের জন্য অবধারিত হলো। কুরতুবী শব্দটাকে তার সর্বনামসহ পুরো লেখেন, ওয়াঈদী, আমার হুমকি, আর পাশে জোড়েন আমার শাস্তি। মুয়াসসারও একই পথে: কুফরির কারণে আল্লাহ তাদের যে হুমকি দিয়েছিলেন, তা তাদের উপর সত্য হলো।"
          },
          {
            "en": "The word wa'id runs through the surah. Here it is a threat already carried out on nations of the past. In 50:20 the Horn is blown, and that is the Day of the threat. In 50:45, the surah's last verse, the Prophet ﷺ is told to remind with the Qur'an whoever fears My threat. The first fell on others in history, the second waits for everyone, and the third names who gains from hearing of both. Mujahid, in at-Tabari, says what they were destroyed by is told to frighten these.",
            "bn": "ওয়াঈদ শব্দটা পুরো সূরা জুড়ে ফিরে ফিরে আসে। এখানে তা এমন হুমকি, যা অতীতের জাতিগুলোর উপর আগেই কার্যকর হয়ে গেছে। ৫০:২০ আয়াতে শিঙায় ফুঁ দেওয়া হয়, আর সেটাই হুমকির দিন। সূরার শেষ আয়াত ৫০:৪৫-এ নবী ﷺ-কে বলা হয়, যে আমার হুমকিকে ভয় করে, তাকে কুরআন দিয়ে উপদেশ দিন। প্রথমটা ইতিহাসে অন্যদের উপর নেমেছে, দ্বিতীয়টা সবার জন্য অপেক্ষা করছে, আর তৃতীয়টা বলে দেয় দুটোর কথা শুনে কে লাভবান হয়। তাবারীর বর্ণনায় মুজাহিদ বলেন, যা দিয়ে তাদের ধ্বংস করা হয়েছিল, তা বলা হয়েছে এদের ভয় দেখাতে।"
          },
          {
            "en": "At-Tabari states the purpose outright. Allah described His punishment of these deniers to frighten the polytheists of Quraysh, and to let them know that if they did not turn back from denying His Messenger Muhammad ﷺ, He would bring on them the like of what He brought on those. The verb at-Tabari uses for turning back, yunibu, is from the same root as munib in 50:8, the servant who turns to Allah, for whom the signs of the earth were laid out a few verses earlier.",
            "bn": "উদ্দেশ্যটা তাবারী খোলাখুলি বলেন। এই অস্বীকারকারীদের উপর নিজের শাস্তির বর্ণনা আল্লাহ দিয়েছেন কুরাইশের মুশরিকদের ভয় দেখাতে। তিনি তাদের জানিয়ে দিচ্ছিলেন, তাঁর রাসূল মুহাম্মাদ ﷺ-কে অস্বীকার করা থেকে তারা ফিরে না এলে, ওদের উপর যা নামিয়েছিলেন, এদের উপরও তেমনটাই নামাবেন। ফিরে আসা বোঝাতে তাবারী যে ক্রিয়া ব্যবহার করেন, ইউনীবু, তার ধাতু আর ৫০:৮ আয়াতের মুনীব শব্দের ধাতু একই। মুনীব হলো আল্লাহর দিকে ফেরা বান্দা, যার জন্য কয়েক আয়াত আগে পৃথিবীর নিদর্শনগুলো সাজিয়ে দেখানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Better Than Those Before",
          "bn": "আগের জাতিগুলোর চেয়ে উত্তম নয়"
        },
        "p": [
          {
            "en": "As-Sa'di turns the warning to its hearers directly. You who deny Muhammad ﷺ, he writes, are not better than them, nor are their messengers more honoured with Allah than yours; so beware their crime, lest what struck them strike you. Ibn Kathir reaches the same end: let those addressed beware of meeting what those nations met, for they have denied their messenger as those denied theirs. The question of 44:37, whether these are better or the people of Tubba', asks the same thing.",
            "bn": "সা'দী সতর্কবাণীটা সরাসরি শ্রোতাদের দিকে ঘুরিয়ে দেন। মুহাম্মাদ ﷺ-কে যারা অস্বীকার করছিল, তাদের উদ্দেশে তিনি লেখেন: তারা ওই জাতিগুলোর চেয়ে ভালো নয়, আর ওদের রাসূলগণও আল্লাহর কাছে তাদের রাসূলের চেয়ে বেশি সম্মানিত নন। কাজেই তারা যেন ওদের অপরাধ থেকে সাবধান হয়, যাতে ওদের উপর যা নেমেছিল তা তাদের উপর না নামে। ইবন কাসীরও একই সিদ্ধান্তে পৌঁছান: সম্বোধিত লোকেরা সাবধান হোক, ওই জাতিগুলোর যা ঘটেছিল তা যেন তাদের না ঘটে, কারণ ওরা যেমন নিজেদের রাসূলকে মিথ্যা বলেছিল, এরাও তেমনি বলেছে। ৪৪:৩৭ আয়াতের প্রশ্নও একই কথা জিজ্ঞেস করে: এরা ভালো, নাকি তুব্বার জাতি?"
          },
          {
            "en": "Al-Jalalayn hears a second note, meant for the Prophet ﷺ himself: those nations denied as your tribe Quraysh have denied you, so do not be grieved by their disbelief. Maududi, commenting on 50:12 to 50:14 together, calls the passage a reasoning from history for the Hereafter. Every nation that denied it, he argues, sank into moral ruin and was removed, and when evil results follow a course of action again and again, that proves the course runs against the truth.",
            "bn": "জালালাইন এখানে আরেকটি সুরও শোনে, যা নবী ﷺ-এর নিজের জন্য: আপনার গোত্র কুরাইশ যেমন আপনাকে অস্বীকার করেছে, ওই জাতিগুলোও তেমনি অস্বীকার করেছিল, তাই তাদের কুফরিতে দুঃখ পাবেন না। মওদূদী ৫০:১২ থেকে ৫০:১৪ একসঙ্গে আলোচনা করে অংশটাকে বলেন আখিরাতের পক্ষে ইতিহাস থেকে যুক্তি। তাঁর যুক্তি, যে জাতিই আখিরাত অস্বীকার করেছে, সে নৈতিক অধঃপতনে ডুবেছে আর দুনিয়া থেকে মুছে গেছে। কোনো পথে চললে যদি বারবার মন্দ ফলই আসে, তবে সেটাই প্রমাণ যে পথটা সত্যের বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Aloud Before the Verdict",
          "bn": "রায়ের আগেই শোনানো তালিকা"
        },
        "p": [
          {
            "en": "Two things need saying plainly. The verse describes what it describes: nations long gone that denied their messengers, and a punishment Allah carried out on them. The denial was theirs; the verse records no failing in the messengers. It identifies no people living today, in Yemen or anywhere else, and no community of any faith, with the thicket or with Tubba', and it licenses no one to treat any present people as marked for their fate. And no commentary fetched for this verse attaches a graded hadith to it.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বলে, যতটুকু বলে: বহু আগে বিলুপ্ত কিছু জাতি তাদের রাসূলদের অস্বীকার করেছিল, আর আল্লাহ তাদের উপর শাস্তি কার্যকর করেছিলেন। অস্বীকার ছিল তাদেরই, রাসূলদের কোনো ত্রুটির কথা আয়াতে নেই। আজকের কোনো জাতিকে, ইয়ামানে হোক বা অন্য কোথাও, কিংবা কোনো ধর্মের কোনো সম্প্রদায়কে আয়াত আইকাবাসী বা তুব্বার জাতির সঙ্গে এক করে না। বর্তমানের কোনো জাতিকে তাদের পরিণতির জন্য চিহ্নিত ভাবার অনুমতিও কাউকে দেয় না। আর এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে মান নির্ণীত কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "The list was read first to people doing exactly what it describes, and it asked them to find themselves in it before the verdict became theirs as well. A reader today stands where they stood, on the near side of the threat. Most of us have heard such reminders so often that they no longer sound addressed to us. The verse answers that habit with its plainest word, each: each nation, each hearing, each its own account. The warning is still only a warning, and turning back is still open.",
            "bn": "তালিকাটা প্রথম শোনানো হয়েছিল এমন লোকদের, যারা হুবহু সেই কাজই করছিল যার কথা এতে আছে। তাদের কাছে চাওয়া হয়েছিল, রায় তাদের উপরও নেমে আসার আগেই তারা যেন এর মধ্যে নিজেদের খুঁজে পায়। আজকের পাঠকও দাঁড়িয়ে আছেন সেখানেই, হুমকির এপারে। আমরা অনেকেই এমন উপদেশ এত বেশি শুনেছি যে এখন আর মনে হয় না কথাগুলো আমাদেরকেই বলা হচ্ছে। এ অভ্যাসের জবাব আয়াত দেয় তার সবচেয়ে সাদামাটা শব্দে: প্রত্যেকে। প্রত্যেক জাতি, প্রত্যেক শ্রোতা, প্রত্যেকের নিজের হিসাব। সতর্কবাণী এখনো শুধু সতর্কবাণী, আর ফিরে আসার পথ এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "50:16": {
    "sections": [
      {
        "h": {
          "en": "An Answer to Their Confusion",
          "bn": "সংশয়ের জবাবে"
        },
        "p": [
          {
            "en": "Surah Qaf has just asked a question with its answer built in: did We fail at the first creation? Rather, they are in confusion about a new creation (50:15). The verses before it looked outward, to rain sent down and a dead land brought back to life, and 50:11 said: thus is the emergence. Now 50:16 turns to the doubter himself. Wa laqad khalaqna al-insana: We have created man, and We know what his own soul whispers to him.",
            "bn": "সূরা কাফ এইমাত্র এমন প্রশ্ন করেছে, যার উত্তর প্রশ্নের ভেতরেই আছে: প্রথম সৃষ্টিতে কি আমি অক্ষম হয়ে পড়েছিলাম? বরং নতুন সৃষ্টি নিয়ে তারা সংশয়ে পড়ে আছে (৫০:১৫)। এর আগের আয়াতগুলো দৃষ্টি ফিরিয়েছিল বাইরের দিকে, আকাশ থেকে নামা বৃষ্টি আর মরা জমিনের নতুন প্রাণের দিকে। ৫০:১১ বলেছে: এভাবেই হবে বের হওয়া। এবার ৫০:১৬ তাকায় সংশয়ী মানুষটির নিজের দিকে। ওয়া লাকাদ খালাকনাল ইনসানা: আমি মানুষকে সৃষ্টি করেছি, আর তার নফস তাকে যা কুমন্ত্রণা দেয়, তাও আমি জানি।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the link this way. The deniers measured Allah's knowledge and power against their own, and asked how bodies that had died, crumbled to dust and been scattered over the earth could be gathered and made whole again. The preceding verses answered that His knowledge reaches every particle, so collecting them is not hard for Him. This verse, it says, carries the point further: He knows not only the scattered particles of a man but every thought that crosses his mind.",
            "bn": "মাআরিফুল কুরআন যোগসূত্রটা এভাবে দেখায়। অস্বীকারকারীরা আল্লাহর জ্ঞান ও কুদরতকে মেপেছিল নিজেদের জ্ঞান আর শক্তির মাপে। তাই তাদের প্রশ্ন ছিল: মরে ধুলো হয়ে দুনিয়াময় ছড়িয়ে পড়া দেহ আবার কীভাবে জোড়া লেগে আগের আকারে ফিরবে? আগের আয়াতগুলো জবাব দিয়েছে, তাঁর জ্ঞান প্রতিটি কণা পর্যন্ত পৌঁছে যায়, কাজেই সেগুলো আবার জড়ো করা তাঁর জন্য কঠিন নয়। মাআরিফের মতে এই আয়াত কথাটা আরও এগিয়ে নেয়। মানুষের ছড়ানো কণাগুলোই শুধু নয়, তার মনে যে চিন্তা উঁকি দেয়, তাও তিনি পুরোপুরি জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Human Is Meant",
          "bn": "কোন মানুষের কথা"
        },
        "p": [
          {
            "en": "Who is al-insan here? Al-Qurtubi reads it first as people in general, and records another, introduced with 'it was said': that it means Adam (AS). On that second view, he says, what his soul whispered to him concerned the eating from the tree, and the verse then holds for his children after him. As-Sa'di takes the word as the whole human kind, male and female, and says Allah tells here that He alone created it.",
            "bn": "এখানে আল-ইনসান মানে কে? কুরতুবী প্রধান অর্থ হিসেবে বলেন সাধারণভাবে মানুষ। 'বলা হয়েছে' কথাটি দিয়ে তিনি আরেকটি মতও আনেন: এর অর্থ আদম (আঃ)। সেই মতে, তিনি বলেন, তাঁর নফস যে কুমন্ত্রণা দিয়েছিল তা ছিল গাছ থেকে খাওয়ার ব্যাপারে, আর তারপর আয়াতটি তাঁর সন্তানদের সবার বেলায় খাটে। সা'দী শব্দটিকে নেন গোটা মানবজাতি অর্থে, নারী-পুরুষ সবাই। তাঁর ভাষায়, আল্লাহ এখানে জানাচ্ছেন যে এ জাতিকে তিনি একাই সৃষ্টি করেছেন।"
          },
          {
            "en": "Ibn Kathir opens on the same pairing of making and knowing. Allah tells here of His power over the human being, he says: He is his Creator, and His knowledge encompasses all of his affairs, to the point that He knows what the souls of the children of Adam whisper to them, whether of good or of evil. The verse holds the two facts together with a single wa, and: We created, and We know. Whoever grants the first has, in the same breath, been handed the second.",
            "bn": "ইবন কাসীরও শুরু করেন সৃষ্টি আর জ্ঞানের এই জোড় দিয়ে। তাঁর ভাষায়, আল্লাহ এখানে মানুষের উপর নিজের কুদরতের কথা জানাচ্ছেন। তিনিই তার স্রষ্টা, আর তাঁর জ্ঞান তার সব ব্যাপার ঘিরে রেখেছে। এমনকি আদমসন্তানদের নফস তাদের ভালো-মন্দ যা কিছু কুমন্ত্রণা দেয়, তাও তিনি জানেন। আয়াতটি দুটি সত্যকে বেঁধে রেখেছে একটিমাত্র 'ওয়া' দিয়ে: আমি সৃষ্টি করেছি, আর আমি জানি। প্রথমটা যে মেনে নিল, দ্বিতীয়টাও সে একই নিঃশ্বাসে মেনে নিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech That Makes No Sound",
          "bn": "শব্দহীন কথা"
        },
        "p": [
          {
            "en": "Ma tuwaswisu bihi nafsuhu: what his soul whispers to him. At-Tabari glosses the verb as tuhaddithu, what his soul tells him, and adds that his secrets and the hidden thoughts of his heart are not concealed from Allah; al-Baghawi says nearly the same of what his heart tells him. Al-Qurtubi widens it to whatever stirs in a person's secret, heart and conscience. He defines waswasah as the talk of the soul, standing in the place of hidden speech, and cites a line of al-A'sha in which a woman's ornaments make a waswas as she turns away.",
            "bn": "মা তুওয়াসউইসু বিহী নাফসুহু: তার নফস তাকে যা কুমন্ত্রণা দেয়। তাবারী ক্রিয়াটির ব্যাখ্যা করেন তুহাদ্দিসু দিয়ে, অর্থাৎ তার মন তাকে যা বলে। সঙ্গে যোগ করেন, তার গোপন কথা আর অন্তরের লুকানো ভাবনা আল্লাহর কাছে গোপন থাকে না। বাগাভীও প্রায় একই কথা বলেন: তার অন্তর তাকে যা বলে। কুরতুবী অর্থটা আরও ছড়িয়ে দেন, মানুষের গোপন মনে, অন্তরে ও বিবেকে যা কিছু নড়ে ওঠে সবই এর মধ্যে। তাঁর সংজ্ঞায় ওয়াসওয়াসা হলো মনের কথা, যা চাপা কথার মতো। প্রমাণে তিনি কবি আ'শার একটি চরণ আনেন, যেখানে এক নারী ফিরে যাওয়ার সময় তার গয়নায় ওয়াসওয়াস, মানে মৃদু রিনিঝিনি শব্দ ওঠে।"
          },
          {
            "en": "As-Sa'di places the whisper in the chest: Allah knows a person's states, what he keeps secret and what whispers within his breast. Ibn Kathir adds that it may be of good or of evil. Al-Qurtubi draws one consequence: in this is a deterrent from the sins a person commits in hiding. The hiding is aimed at people, and the verse has just said that the One who made him already knows the thought before the deed. The same knowledge reaches the good intention that nobody else saw, since Ibn Kathir counts good thoughts in it too.",
            "bn": "সা'দী কুমন্ত্রণার জায়গা দেখান বুকের ভেতরে। মানুষের অবস্থা, সে যা গোপন রাখে আর তার বুকে যা ফিসফিস করে, সবই আল্লাহ জানেন। ইবন কাসীর যোগ করেন, এ কুমন্ত্রণা ভালোরও হতে পারে, মন্দেরও। কুরতুবী এখান থেকে একটি শিক্ষা টানেন: এতে আছে লুকিয়ে করা গুনাহ থেকে সাবধানবাণী। মানুষ লুকায় মানুষের চোখ থেকে। অথচ আয়াত এইমাত্র বলেছে, যিনি তাকে সৃষ্টি করেছেন, কাজের আগের চিন্তাটুকুও তিনি জানেন। আবার কেউ দেখেনি এমন ভালো নিয়তও একই জ্ঞানের আওতায় পড়ে, কারণ ইবন কাসীর ভালো ভাবনাকেও এর মধ্যে গুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardoned While It Stays Inside",
          "bn": "ভেতরে থাকলে মাফ"
        },
        "p": [
          {
            "en": "Straight after the whisper, Ibn Kathir writes that it is established in the Sahih from the Messenger of Allah ﷺ that Allah has overlooked for his ummah what their souls tell them, as long as they do not say it or act on it. The wording in Sahih Muslim (127a), narrated by Abu Huraira, reads in full: 'Verily Allah forgave my people the evil promptings which arise within their hearts as long as they did not speak about them or did not act upon them.'",
            "bn": "কুমন্ত্রণার কথার ঠিক পরেই ইবন কাসীর লেখেন, সহীহ গ্রন্থে রাসূলুল্লাহ ﷺ থেকে প্রমাণিত আছে: আল্লাহ তাঁর উম্মতের মনের কথা মাফ করে দিয়েছেন, যতক্ষণ তারা তা মুখে না বলে বা কাজে না করে। সহীহ মুসলিমে (১২৭ক) আবু হুরায়রা (রাঃ)-এর বর্ণনায় পুরো কথাটি এই: 'নিশ্চয়ই আল্লাহ আমার উম্মতের অন্তরে জাগা মন্দ কুমন্ত্রণাগুলো মাফ করে দিয়েছেন, যতক্ষণ তারা সে বিষয়ে কথা না বলে কিংবা সে অনুযায়ী কাজ না করে।'"
          },
          {
            "en": "Muslim placed it in his Sahih and attached no separate grading. Al-Bukhari records a version of the same saying from Abu Huraira (5269), followed there by a remark of Qatada that a divorce pronounced only in one's mind has no effect. Read beside the verse, the report sets two facts side by side without blurring either: the whisper is fully known to Allah, and while it stays unspoken and undone it is pardoned for this ummah. Knowing is one thing; holding to account is another.",
            "bn": "মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি। বুখারীও আবু হুরায়রা (রাঃ) থেকে একই কথার একটি রূপ এনেছেন (৫২৬৯), আর সেখানে এর পরে আছে কাতাদার একটি মন্তব্য: কেউ শুধু মনে মনে তালাক দিলে তা কার্যকর হয় না। আয়াতের পাশে রাখলে হাদীসটি দুটি সত্যকে আলাদা রেখেই পাশাপাশি দাঁড় করায়। কুমন্ত্রণা আল্লাহ পুরোপুরি জানেন। আবার যতক্ষণ তা মুখে আসেনি, কাজে গড়ায়নি, ততক্ষণ এই উম্মতের জন্য তা মাফ। জানা এক কথা, হিসাব ধরা আরেক কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Vein With Two Names",
          "bn": "এক শিরার দুই নাম"
        },
        "p": [
          {
            "en": "Habl al-warid is usually rendered the jugular vein, and the commentators locate it with care. At-Tabari calls it habl al-'atiq and defines al-warid as a vein between the throat and the two sinews of the neck; al-Baghawi gives the same place and adds that it branches through the body. At-Tabari reports Ibn 'Abbas: the vein of the neck; and Mujahid: the one that is in the throat. Al-Qurtubi has it run from the throat towards the shoulder, one on each side, reports this from Ibn 'Abbas and others, and calls it the known meaning in the language.",
            "bn": "হাবলুল ওয়ারীদকে সাধারণত গলার শিরা বলা হয়, আর মুফাসসিররা এর জায়গাটা যত্ন করে চিনিয়ে দেন। তাবারী একে বলেন হাবলুল আতিক, আর ওয়ারীদের সংজ্ঞা দেন: কণ্ঠনালি আর ঘাড়ের দুই রগের মাঝখানের একটি শিরা। বাগাভী একই জায়গার কথা বলেন, সঙ্গে যোগ করেন যে শিরাটি সারা দেহে ছড়িয়ে গেছে। তাবারী ইবন আব্বাস থেকে আনেন: ঘাড়ের শিরা। মুজাহিদ থেকে আনেন: যা থাকে গলায়। কুরতুবীর বর্ণনায় শিরাটি গলার পাশ থেকে কাঁধের দিকে গেছে, একটি ডানে, একটি বাঁয়ে। এ অর্থ তিনি ইবন আব্বাস ও অন্যদের থেকে আনেন এবং বলেন, ভাষায় এটাই পরিচিত অর্থ।"
          },
          {
            "en": "Others tie it to the heart. Al-Qurtubi reports al-Hasan's view that al-warid is al-watin, a vein suspended from the heart, and the Muyassar calls it a vein in the neck joined to the heart. Why habl and warid together? At-Tabari, al-Qurtubi and al-Baghawi answer alike: al-habl is al-warid, joined to itself in a possessive because the two names differ in form. As-Sa'di calls it the nearest thing to a person, and Ma'arif al-Qur'an notes that whichever vessel is meant, life depends on it.",
            "bn": "কেউ কেউ শিরাটিকে হৃৎপিণ্ডের সঙ্গে জোড়েন। কুরতুবী হাসানের মত আনেন: ওয়ারীদ হলো ওয়াতীন, হৃৎপিণ্ডের সঙ্গে ঝুলে থাকা শিরা। মুয়াসসার বলে, এটি ঘাড়ের একটি শিরা, যা হৃৎপিণ্ডের সঙ্গে যুক্ত। কিন্তু হাবল আর ওয়ারীদ একসঙ্গে কেন? তাবারী, কুরতুবী ও বাগাভী একই জবাব দেন: হাবল আর ওয়ারীদ একই জিনিস, শব্দ দুটি আলাদা বলে একটিকে অন্যটির সঙ্গে জুড়ে দেওয়া হয়েছে। সা'দী একে বলেন মানুষের সবচেয়ে কাছের জিনিস। মাআরিফুল কুরআন মনে করিয়ে দেয়, যে শিরাই বোঝানো হোক, প্রাণ তার উপরই নির্ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearer by Knowledge and Power",
          "bn": "জ্ঞান ও কুদরতে নিকটে"
        },
        "p": [
          {
            "en": "What, then, of wa nahnu aqrabu ilayhi, and We are nearer to him? Al-Baghawi glosses aqrabu as a'lamu bihi, more knowing of him, and gives the reason: a person's parts and members screen one another, and nothing screens the knowledge of Allah. At-Tabari reports that the scholars of Arabic differed over the phrase. Some said it means We have more possession of him and are nearer to him in power over him; others said it is nearness by knowledge of what his soul whispers. He sets down both sayings.",
            "bn": "তাহলে ওয়া নাহনু আকরাবু ইলাইহি, আমি তার আরও নিকটে, এর মানে কী? বাগাভী আকরাবুর ব্যাখ্যা করেন আ'লামু বিহী দিয়ে, অর্থাৎ তার সম্পর্কে বেশি জানি। কারণও বলেন: মানুষের অঙ্গপ্রত্যঙ্গ একটা আরেকটাকে আড়াল করে, কিন্তু আল্লাহর জ্ঞানকে কিছুই আড়াল করে না। তাবারী জানান, আরবি ভাষাবিদেরা কথাটির অর্থে মতভেদ করেছেন। কেউ বলেছেন: আমি তার উপর বেশি অধিকার রাখি, তার উপর ক্ষমতায় আমি তার বেশি কাছে। অন্যরা বলেছেন: তার নফস যা কুমন্ত্রণা দেয়, তা জানার দিক থেকে নিকটে। তাবারী দুটি মতই লিখে রাখেন।"
          },
          {
            "en": "Al-Qurtubi calls the phrase a tamthil, an image of nearness, and not nearness of distance. He lists readings: that We have more possession of him than his own vein, for all its hold on him; or that We know what his soul whispers more nearly than the vein that is part of him, a vein that mixes with the heart, so that the Lord's knowledge is nearer to him than the heart's own, a sense he reports from Muqatil. He sums up: this nearness is of knowledge and power, for nothing veils Allah's knowledge.",
            "bn": "কুরতুবী কথাটিকে বলেন তামসীল, নৈকট্যের একটি উপমা, দূরত্বের হিসাবে নৈকট্য নয়। তারপর তিনি কয়েকটি ব্যাখ্যা সাজান। এক, শিরাটি মানুষকে যতই আঁকড়ে রাখুক, তার চেয়েও বেশি অধিকার আমার। দুই, তার নফস যা কুমন্ত্রণা দেয়, তা আমি জানি তার নিজের শরীরের ওই শিরার চেয়েও কাছ থেকে। শিরাটি হৃৎপিণ্ডের সঙ্গে মিশে আছে, অথচ রবের জ্ঞান তার কাছে অন্তরের নিজের জ্ঞানের চেয়েও নিকটে। এ অর্থ তিনি মুকাতিল থেকে বর্ণনা করেন। শেষে তাঁর সারকথা: এই নৈকট্য জ্ঞান ও কুদরতের নৈকট্য, কারণ আল্লাহর জ্ঞানকে কিছুই আড়াল করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an says that by consensus of scholars the closeness is all-encompassing knowledge, not physical nearness. It then reports a further reading, which it ascribes to the Sufis and to Tafsir Mazhari: a special bond whose reality no one knows, held to exist without asking how, which a believer draws closer to through obligatory and voluntary deeds. For this it points to 96:19, and prostrate and draw near, and keeps it distinct from the general relation between Allah and every person, believer or not.",
            "bn": "মাআরিফুল কুরআন বলে, আলেমদের ঐকমত্যে এই নৈকট্য মানে সবকিছু ঘিরে রাখা জ্ঞান, শারীরিক নৈকট্য নয়। এরপর সে আরেকটি ব্যাখ্যা উল্লেখ করে, যা সে সূফিদের ও তাফসীরে মাযহারীর দিকে সম্বন্ধ করে: এক বিশেষ সম্পর্ক, যার প্রকৃত রূপ কেউ জানে না, তবে 'কেমন' প্রশ্ন ছাড়াই তা আছে বলে ধরা হয়। মুমিন ফরজ ও নফল আমলের মাধ্যমে এর দিকে এগোয়। প্রমাণে মাআরিফ ৯৬:১৯ আয়াতের দিকে ইশারা করে: সিজদা করো এবং নিকটবর্তী হও। আর একে আলাদা রাখে আল্লাহর সঙ্গে প্রত্যেক মানুষের সাধারণ সম্পর্ক থেকে, সে মুমিন হোক বা না হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "When We Means the Angels",
          "bn": "নাহনু যখন ফেরেশতারা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the phrase differently. And We are nearer to him than his jugular vein, he says, means that His angels are nearer to a person than that vein. He takes up the knowledge reading directly: those who interpreted it as knowledge did so, in his words, to avoid any implication of indwelling or union, both of which he says are rejected by consensus. But the wording does not require that, he argues, since Allah did not say, and I am nearer to him, but, and We are nearer to him.",
            "bn": "ইবন কাসীর কথাটি পড়েন ভিন্নভাবে। তাঁর মতে, আমি তার গলার শিরার চেয়েও নিকটে, এর অর্থ: আল্লাহর ফেরেশতারা মানুষের কাছে ওই শিরার চেয়েও নিকটে। জ্ঞানের ব্যাখ্যাটি নিয়েও তিনি সরাসরি কথা বলেন। তাঁর ভাষায়, যাঁরা একে জ্ঞান অর্থে নিয়েছেন, তাঁরা তা করেছেন হুলুল বা ইত্তিহাদ, অর্থাৎ অনুপ্রবেশ বা একাকার হয়ে যাওয়ার ধারণা এড়াতে, আর তাঁর কথায় এ দুটিই ঐকমত্যে প্রত্যাখ্যাত। কিন্তু শব্দ এমন ব্যাখ্যা দাবি করে না, এই তাঁর যুক্তি। কারণ আল্লাহ বলেননি 'ওয়া আনা আকরাবু', আর আমি একা নিকটে। বলেছেন 'ওয়া নাহনু আকরাবু', আর আমরা নিকটে।"
          },
          {
            "en": "He supports this from two other verses. Of the dying man, 56:85 says: and We are nearer to him than you, but you do not see, which he takes to refer to His angels. And 15:9 says: it is We who sent down the Reminder, and We will surely guard it; the angels, he notes, brought the Qur'an down by Allah's leave. In the same way, he concludes, the angels are nearer to a person than his own vein, through the power Allah gives them, and the angel has a touch upon a person as the devil has one.",
            "bn": "এর সমর্থনে তিনি আরও দুটি আয়াত আনেন। মৃত্যুশয্যার মানুষ সম্পর্কে ৫৬:৮৫ বলে: আর আমি তোমাদের চেয়ে তার বেশি নিকটে, কিন্তু তোমরা দেখতে পাও না। তাঁর মতে এখানেও উদ্দেশ্য আল্লাহর ফেরেশতারা। আর ১৫:৯ বলে: আমিই যিকর নাযিল করেছি, আর আমিই তার হেফাজতকারী। তিনি মনে করিয়ে দেন, কুরআন নিয়ে নেমেছিলেন ফেরেশতারা, আল্লাহর অনুমতিতে। তাঁর উপসংহার: একইভাবে ফেরেশতারা আল্লাহর দেওয়া ক্ষমতায় মানুষের কাছে তার শিরার চেয়েও নিকটে। শয়তানের যেমন মানুষের উপর একটা ছোঁয়া আছে, ফেরেশতারও তেমনি আছে।"
          },
          {
            "en": "The disagreement stays as the sources leave it. Al-Baghawi, al-Qurtubi and Ma'arif al-Qur'an read nearness by knowledge and power, and at-Tabari records power and knowledge as the two sayings of the scholars of Arabic. Ibn Kathir reads the We as the angels, and Ma'arif, though it calls its own view the consensus, itself records his as a third interpretation. His reading also explains why his commentary turns at once to the two angels of 50:17, with the words: that is why He says here.",
            "bn": "মতভেদটা এখানে রাখা হলো, উৎসগুলো যেভাবে রেখেছে সেভাবেই। বাগাভী, কুরতুবী ও মাআরিফুল কুরআন নৈকট্যকে পড়েন জ্ঞান ও কুদরতের নৈকট্য হিসেবে, আর তাবারী আরবি ভাষাবিদদের দুটি মত হিসেবে লিখে রাখেন ক্ষমতা ও জ্ঞান। ইবন কাসীর 'নাহনু' বলতে বোঝেন ফেরেশতাদের। মাআরিফ নিজের মতকে ঐকমত্য বললেও ইবন কাসীরের ব্যাখ্যাকে তৃতীয় ব্যাখ্যা হিসেবে নিজেই উল্লেখ করেছে। এই পাঠ থেকে আরও বোঝা যায়, ইবন কাসীরের আলোচনা কেন সঙ্গে সঙ্গে ৫০:১৭ আয়াতের দুই ফেরেশতার দিকে মোড় নেয়, এই কথা বলে: এজন্যই তিনি এখানে বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Receivers, Right and Left",
          "bn": "ডানে ও বাঁয়ে দুই গ্রহণকারী"
        },
        "p": [
          {
            "en": "The next two verses continue the sentence. When the two receivers receive, seated on the right and on the left (50:17); he utters no word but there is a watcher with him, ready (50:18). Ibn Kathir explains the receivers as the two angels who receive and record a person's deeds, and the ready watcher as a scribe whose task is to write it down, leaving no word or movement unrecorded. He joins this to 82:10, 82:11 and 82:12: over you are guardians, noble scribes, who know whatever you do.",
            "bn": "পরের দুটি আয়াত বাক্যটিকে এগিয়ে নেয়। যখন দুই গ্রহণকারী গ্রহণ করে, ডানে ও বাঁয়ে বসে (৫০:১৭)। সে যে কথাই উচ্চারণ করে, তার কাছে থাকে প্রস্তুত এক প্রহরী (৫০:১৮)। ইবন কাসীর বলেন, দুই গ্রহণকারী হলেন সেই দুই ফেরেশতা, যাঁরা মানুষের আমল গ্রহণ করে লিখে রাখেন। আর প্রস্তুত প্রহরী হলেন এমন লেখক, যাঁর কাজই লিখে রাখা, কোনো কথা বা নড়াচড়া তিনি বাদ দেন না। এর সঙ্গে তিনি জোড়েন ৮২:১০, ৮২:১১ ও ৮২:১২: তোমাদের উপর আছেন তত্ত্বাবধায়ক, সম্মানিত লেখক, তোমরা যা করো তাঁরা জানেন।"
          },
          {
            "en": "How much is written? Ibn Kathir says, following al-Hasan and Qatada, that the scribe records every word spoken, and calls this the apparent meaning of the verse; he also cites a report on a single word that wins Allah's pleasure or His anger, which is not quoted here. As-Sa'di's counsel is to keep the noble recording angels in mind, honour them, and beware of doing or saying what is written down and does not please the Lord of the worlds. Then come death's stupor (50:19), the Horn (50:20), and the companion's ready record (50:23).",
            "bn": "কতটুকু লেখা হয়? ইবন কাসীর হাসান ও কাতাদার ব্যাখ্যা অনুসরণ করে বলেন, লেখক উচ্চারিত প্রতিটি কথাই লিখে রাখেন, আর এটাই আয়াতের বাহ্যিক অর্থ। এখানে তিনি এমন একটি কথা নিয়ে আরেকটি বর্ণনাও আনেন, যা আল্লাহর সন্তুষ্টি বা ক্রোধ ডেকে আনে। সেটি এখানে উদ্ধৃত করা হয়নি। সা'দীর উপদেশ: সম্মানিত লেখক ফেরেশতাদের কথা মনে রাখুন, তাঁদের সম্মান করুন, আর এমন কিছু করা বা বলা থেকে সাবধান থাকুন, যা লেখা হয়ে যায় অথচ রাব্বুল আলামীনকে খুশি করে না। এরপর আসে মৃত্যুর ঘোর (৫০:১৯), শিঙ্গা (৫০:২০), আর সঙ্গীর প্রস্তুত আমলনামা (৫০:২৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Ashamed to Be Seen There",
          "bn": "যেখানে দেখা দিতে লজ্জা"
        },
        "p": [
          {
            "en": "As-Sa'di gives the verse's practical aim in a single sentence. This, he says, calls a person to muraqabah of his Creator, who sees into his conscience and his inner self and is near to him in all his states, so that he is ashamed for Allah to see him where He has forbidden him, or to miss him where He has commanded him. The two halves name both ways of failing: being present at what is forbidden, and absent from what is commanded.",
            "bn": "সা'দী আয়াতের ব্যবহারিক লক্ষ্যটা এক বাক্যে বলে দেন। তাঁর ভাষায়, এ আয়াত মানুষকে ডাকে তার স্রষ্টার মুরাকাবার দিকে, যিনি তার বিবেক ও ভেতরের খবর দেখেন, সব অবস্থায় তার নিকটে। ফলে আল্লাহ যেখানে নিষেধ করেছেন সেখানে তাঁর চোখে পড়তে তার লজ্জা হয়, আর যেখানে আদেশ করেছেন সেখানে অনুপস্থিত পাওয়া যেতেও লজ্জা হয়। দুই অংশে ব্যর্থতার দুই রূপই ধরা পড়ে: নিষিদ্ধ জায়গায় হাজির থাকা, আর আদিষ্ট জায়গায় না থাকা।"
          },
          {
            "en": "The passage gives the reflection its order. It starts from the least visible thing, the whisper of the soul, which the hadith says is pardoned while it stays unspoken and undone; the next verses move to the word that leaves the mouth, where a watcher is ready. Between the two lies the moment before speaking or acting, and that moment belongs to the person. Before a hidden act, recall that the thought behind it is already known; and when a grief has no one to hear it, recall that the One who made you knows what your soul tells you.",
            "bn": "আয়াতগুলো এই ভাবনাকে একটা ক্রম দেয়। শুরু হয় সবচেয়ে অদৃশ্য জিনিস থেকে, নফসের কুমন্ত্রণা, যা হাদীস অনুযায়ী মুখে না আসা ও কাজে না গড়ানো পর্যন্ত মাফ। পরের আয়াতগুলো চলে যায় মুখ থেকে বেরোনো কথায়, যেখানে প্রহরী প্রস্তুত। এ দুইয়ের মাঝখানে আছে বলার বা করার আগের মুহূর্তটি, আর সেটি মানুষের নিজের হাতে। গোপন কোনো কাজের আগে মনে রাখুন, তার পেছনের চিন্তাটুকুও জানা হয়ে গেছে। আর যে কষ্ট শোনার কেউ নেই, তার বেলায় মনে রাখুন, যিনি আপনাকে সৃষ্টি করেছেন, আপনার মন আপনাকে কী বলে তা তিনি জানেন।"
          }
        ]
      }
    ]
  },
  "50:17": {
    "sections": [
      {
        "h": {
          "en": "The Moment of That Nearness",
          "bn": "সেই নৈকট্যের মুহূর্ত"
        },
        "p": [
          {
            "en": "Idh yatalaqqa l-mutalaqqiyani 'ani l-yamini wa 'ani sh-shimali qa'id: when the two receivers receive, seated on the right and on the left. There are eight Arabic words, and the first, idh, when, leans on what came before. At-Tabari reads straight on from 50:16: We are nearer to man than the vein of his throat when the two angels receive, and they are the two receivers. Al-Qurtubi joins the verses in the same way. So this is not a new subject. It names the moment at which that nearness is being spoken of.",
            "bn": "ইয ইয়াতালাক্কাল মুতালাক্কিয়ানি আনিল ইয়ামীনি ওয়া আনিশ শিমালি কাঈদ: যখন দুই গ্রহণকারী গ্রহণ করে, ডানে ও বাঁয়ে বসে। আরবিতে আটটি শব্দ। প্রথম শব্দ ইয, মানে যখন, ভর দিয়ে আছে আগের কথার উপর। তাবারী ৫০:১৬ থেকে একটানা পড়েন: আমি মানুষের গলার শিরার চেয়েও তার কাছে, যখন দুই ফেরেশতা গ্রহণ করেন, আর তাঁরাই সেই দুই গ্রহণকারী। কুরতুবীও আয়াত দুটিকে এভাবেই জোড়েন। তাই এখানে নতুন প্রসঙ্গ শুরু হয়নি। যে নৈকট্যের কথা চলছিল, তারই মুহূর্তটি বলে দেওয়া হলো।"
          },
          {
            "en": "How that nearness is understood, by knowledge and power or through the angels, is set out in the reflection on 50:16. How much is written, every word or only the weighty ones, belongs to 50:18. Between them this verse does something smaller. It says that there are two, that they receive, that there is one on each side, and that they are qa'id. It does not itself call them angels, say what they take, or mention writing. The commentators supply those points, and it helps to notice which words are the verse's and which are theirs.",
            "bn": "সেই নৈকট্য জ্ঞান ও কুদরতের, নাকি ফেরেশতাদের মাধ্যমে, সে আলোচনা আছে ৫০:১৬ আয়াতের লেখায়। কতটুকু লেখা হয়, সব কথা নাকি শুধু ভারী কথা, তা ৫০:১৮ আয়াতের বিষয়। মাঝখানে এ আয়াতের কাজ ছোট। সে জানায়, তাঁরা দুজন, তাঁরা গ্রহণ করেন, প্রতি পাশে একজন, আর তাঁরা কাঈদ। তাঁরা যে ফেরেশতা, কী গ্রহণ করেন, বা লেখার কথা, এসব আয়াতের নিজের শব্দে নেই। তাফসীরকারেরা সেগুলো যোগ করেন। কোনটা আয়াতের শব্দ আর কোনটা তাঁদের ব্যাখ্যা, খেয়াল রাখলে বোঝা সহজ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Receiving What a Person Sends",
          "bn": "মানুষ যা পাঠায়, তাঁরা তা নেন"
        },
        "p": [
          {
            "en": "The verse could have said that they write, or watch. It says that they receive, and it says so twice, once as a verb and once as their name. Ma'arif al-Qur'an explains talaqqi as taking, accepting, receiving or learning, and points to 2:37, where Adam (AS) received some words from his Lord. Al-Baghawi sets a plainer verb beside it, ya'khudhu, he takes: the two angels put in charge of a person receive and take his deeds and his speech, and they keep them and write them down.",
            "bn": "আয়াত বলতে পারত, তাঁরা লেখেন, বা পাহারা দেন। বলেছে, তাঁরা গ্রহণ করেন। কথাটা এসেছে দুবার, একবার ক্রিয়া হয়ে, একবার তাঁদের নাম হয়ে। মাআরিফুল কুরআনের ব্যাখ্যায় তালাক্কী মানে নেওয়া, কবুল করা, গ্রহণ করা বা শেখা। উদাহরণ ২:৩৭, যেখানে আদম (আঃ) তাঁর রবের কাছ থেকে কিছু কথা পেয়েছিলেন। বাগাভী পাশে বসান আরও সহজ একটি ক্রিয়া, ইয়া'খুযু, নিয়ে নেন। মানুষের দায়িত্বে থাকা দুই ফেরেশতা তার আমল ও কথা গ্রহণ করেন, নিয়ে নেন, তারপর তা সংরক্ষণ করেন ও লিখে রাখেন।"
          },
          {
            "en": "On who they are, the commentaries read here do not differ. At-Tabari calls them the two angels, and al-Qurtubi carries the same from al-Hasan, Mujahid and Qatada: two angels who receive your deeds. As-Sa'di says they receive from the servant all of his deeds, and his small word from is worth keeping. In his wording the deed sets out from the person and the angels take in what arrives. Read that way, the verse leaves the first move with us. What they take in is what we have sent.",
            "bn": "তাঁরা কারা, এ নিয়ে এখানে পড়া তাফসীরগুলোতে কোনো মতভেদ নেই। তাবারী বলেন, দুই ফেরেশতা। কুরতুবী একই কথা আনেন হাসান, মুজাহিদ ও কাতাদা থেকে: দুই ফেরেশতা, যাঁরা তোমার আমল গ্রহণ করেন। সা'দী বলেন, তাঁরা বান্দার কাছ থেকে তার সব আমল গ্রহণ করেন। 'কাছ থেকে' কথাটুকু মনে রাখার মতো। তাঁর ভাষায় আমল রওনা হয় মানুষের দিক থেকে, আর যা এসে পৌঁছায় ফেরেশতারা তা-ই নেন। এভাবে পড়লে প্রথম পদক্ষেপটা আমাদের হাতে। আমরা যা পাঠাই, তাঁরা তা-ই তুলে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Writers, If He Knows",
          "bn": "তিনি তো জানেনই, তবু লেখক কেন"
        },
        "p": [
          {
            "en": "The verse before has just said that Allah knows what a person's own soul whispers. Why, then, appoint anyone to record him? Al-Qurtubi answers in the voice of the verse: We know his states best, so We need no angel to bring Us news, but the two were put in charge of him ilzaman li-l-hujjah, to make the proof binding, and to confirm the matter upon him. He then brings Mujahid saying the same: Allah, for all His knowledge of a person's states, set angels over him to keep his deeds, so that the proof is binding.",
            "bn": "আগের আয়াতেই বলা হলো, মানুষের মন তাকে কী ফিসফিস করে বলে, আল্লাহ তা জানেন। তাহলে তার আমল লিখতে কাউকে নিয়োগ কেন? কুরতুবী জবাব দেন আয়াতের সুরেই: তার অবস্থা আমিই সবচেয়ে ভালো জানি, খবর এনে দেওয়ার জন্য কোনো ফেরেশতা আমার দরকার নেই। তবু দুজনকে তার দায়িত্বে রাখা হয়েছে ইলযামান লিল হুজ্জাহ, যাতে প্রমাণ অকাট্য হয় আর বিষয়টি তার উপর পাকা হয়ে যায়। এরপর মুজাহিদ থেকেও একই কথা আনেন: মানুষের সব অবস্থা জানা সত্ত্বেও আল্লাহ তার আমল সংরক্ষণে ফেরেশতা রেখেছেন, যাতে প্রমাণ অকাট্য থাকে।"
          },
          {
            "en": "So the record fills no gap in what Allah knows. Whom does it serve? Al-Qurtubi goes on to al-Hasan, who says that when you die the page of your deeds is folded, and on the Day of Resurrection you are told to read your own book, in the words of 17:14. Al-Hasan calls that justice, since you are made the reckoner of yourself. His fuller address is told in the reflection on 50:18. On this account whoever filled the page is also its reader, and he will not have to take anybody else's word for what it says.",
            "bn": "কাজেই আল্লাহর জানায় কোনো ফাঁক আছে আর এই লেখা তা পূরণ করে, এমন নয়। তাহলে লেখাটা কার কাজে লাগে? কুরতুবী এরপর হাসানের কথা আনেন। তুমি মারা গেলে তোমার আমলের পাতা ভাঁজ করা হয়, আর কিয়ামতের দিন তোমাকে বলা হয় নিজের কিতাব নিজে পড়তে, ১৭:১৪ আয়াতের ভাষায়। হাসান একে বলেন ইনসাফ, কারণ তোমার হিসাব নেওয়ার ভার তোমাকেই দেওয়া হলো। তাঁর পুরো ভাষণ আছে ৫০:১৮ আয়াতের লেখায়। এ ব্যাখ্যায় পাতা যে ভরেছে, পড়বেও সে-ই। সেখানে কী লেখা, তা নিয়ে অন্য কারও মুখের কথা তাকে মেনে নিতে হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good on One Side, Wrong Opposite",
          "bn": "এক পাশে নেকি, অন্য পাশে গুনাহ"
        },
        "p": [
          {
            "en": "The verse names two sides and does not say what each is for. That comes from the early commentators. Al-Hasan, Mujahid and Qatada, in al-Qurtubi, say that the one on your right writes your good deeds and the one on your left your bad deeds. Al-Baghawi, as-Sa'di, the Muyassar and Ma'arif al-Qur'an all give the same division, and none of the commentaries read here reports another. Mujahid adds a count: two angels by night and two by day. The wider counts, with guards before and behind, are in the reflections on 13:11 and 6:61.",
            "bn": "আয়াত দুটি পাশের নাম নেয়, কিন্তু কোন পাশে কী কাজ, তা বলে না। সে কথা আসে প্রথম যুগের তাফসীরকারদের কাছ থেকে। কুরতুবীর বর্ণনায় হাসান, মুজাহিদ ও কাতাদা বলেন, ডানের জন তোমার নেকি লেখেন, বাঁয়ের জন লেখেন গুনাহ। বাগাভী, সা'দী, মুয়াসসার ও মাআরিফুল কুরআনেও একই ভাগ, আর এখানে পড়া কোনো তাফসীরে ভিন্ন কিছু নেই। মুজাহিদ সংখ্যাও বলেন: রাতে দুজন, দিনে দুজন। সামনে ও পেছনের পাহারাদারসহ আরও বড় হিসাব আছে ১৩:১১ ও ৬:৬১ আয়াতের লেখায়।"
          },
          {
            "en": "The two sides are not described as equals. Sufyan, in al-Qurtubi, says it reached him that the writer of good deeds is a trustee over the writer of bad ones, and asks him not to hurry when a person sins. That pause is told more fully in the reflection on 50:18. Al-Qurtubi adds that its sense is also narrated from Abu Umama (RA) as the words of the Prophet ﷺ. He gives that narration no chain and no grading, so it is only mentioned here. What Sufyan passes on is an early saying, and he does not name its source.",
            "bn": "দুই পাশের দুজনকে সমান করে দেখানো হয়নি। কুরতুবীর বর্ণনায় সুফিয়ান বলেন, তাঁর কাছে এ কথা পৌঁছেছে যে নেকির লেখক গুনাহের লেখকের উপর আমানতদার, আর বান্দা গুনাহ করলে তিনি অন্যজনকে তাড়াহুড়ো করতে মানা করেন। এই অপেক্ষার কথা বিস্তারিত আছে ৫০:১৮ আয়াতের লেখায়। কুরতুবী জানান, এ অর্থের একটি বর্ণনা আবু উমামা (রাঃ) থেকে নবী ﷺ-এর কথা হিসেবেও এসেছে। তিনি তার সনদ দেননি, মানও বলেননি, তাই এখানে শুধু উল্লেখটুকু থাকল। আর সুফিয়ান যা শোনান তা আগের যুগের একটি উক্তি, কার কাছ থেকে পেয়েছেন সে নাম তিনি বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Angels, One Singular Word",
          "bn": "ফেরেশতা দুজন, শব্দটি একবচন"
        },
        "p": [
          {
            "en": "The receivers are two, yet the last word is singular: qa'id, seated, where a listener might expect qa'idan. One answer is that a word has been left out. The sense is, on the right one seated and on the left one seated, and one mention was enough for both. Al-Baghawi gives this to the people of Basra, at-Tabari to some of the Basran grammarians, and al-Qurtubi to Sibawayh. Al-Mubarrad, in al-Qurtubi, agrees that something is dropped but turns the order round: the word we recite belongs to the first side and was moved to the end.",
            "bn": "গ্রহণকারী দুজন, অথচ শেষ শব্দটি একবচন: কাঈদ, উপবিষ্ট। শ্রোতা হয়তো আশা করতেন কাঈদান, অর্থাৎ দুজন উপবিষ্ট। এক জবাব হলো, এখানে একটি শব্দ উহ্য আছে। অর্থ দাঁড়ায়, ডানে একজন বসা, বাঁয়ে একজন বসা, আর একবার বলাতেই দুজনের কথা বোঝা গেছে। বাগাভী এ মত দেন বসরাবাসীদের নামে, তাবারী বসরার কোনো কোনো ব্যাকরণবিদের নামে, কুরতুবী সীবাওয়াইহর নামে। কুরতুবীর বর্ণনায় মুবাররাদও মানেন যে কিছু উহ্য আছে, তবে ক্রমটা উল্টে দেন: যে শব্দটি আমরা পড়ি তা আসলে প্রথম পাশের, সেটিকে শেষে আনা হয়েছে।"
          },
          {
            "en": "The other answer is that nothing is missing. The Kufans, in at-Tabari and al-Baghawi, take qa'id as a form that serves for two or for many, as rasul, messenger, does in 26:16, where Musa and Harun (AS) together say, we are the messenger of the Lord of the worlds. Al-Qurtubi gives this view to al-Akhfash and al-Farra', and quotes al-Jawhari, who adds 66:4, where the angels are called a helper, in the singular. At-Tabari sets out both answers and does not choose. He also uses this verse to explain a singular in 20:117. Either way, two are seated.",
            "bn": "অন্য জবাব হলো, কিছুই উহ্য নেই। তাবারী ও বাগাভীর বর্ণনায় কুফাবাসীদের মতে কাঈদ এমন শব্দ, যা দুজন বা অনেকের বেলাতেও চলে। যেমন ২৬:১৬ আয়াতে মূসা ও হারুন (আঃ) দুজনে মিলে বলেন, আমরা রাব্বুল আলামীনের রাসূল, আর সেখানে রাসূল শব্দটি একবচন। কুরতুবী এ মত দেন আখফাশ ও ফাররার নামে। তিনি জাওহারীর কথাও আনেন, যিনি ৬৬:৪ যোগ করেন, সেখানে ফেরেশতাদের বলা হয়েছে সাহায্যকারী, একবচনে। তাবারী দুটি জবাবই তুলে ধরেন, কোনোটি বেছে নেন না। ২০:১১৭ আয়াতের একবচন বোঝাতেও তিনি এ আয়াতটি আনেন। যেভাবেই পড়ি, বসে আছেন দুজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seated, or Always at Hand",
          "bn": "বসে আছেন, নাকি সঙ্গ ছাড়েন না"
        },
        "p": [
          {
            "en": "What does qa'id say about them? The first answer is the plain one: al-Baghawi glosses it as qa'id with a long a, one who sits. At-Tabari reports from Mujahid a single word, rasad, a watcher in waiting, and Ibn Kathir and the Muyassar use words from the same root. As-Sa'di puts two thoughts side by side: each of the two is ready for the work he was prepared for, and each keeps close to the person. On these readings the sitting is not rest. It is the posture of someone who has a task and has settled down to it.",
            "bn": "কাঈদ শব্দটি তাঁদের সম্পর্কে কী বলে? প্রথম জবাবটা সোজা। বাগাভী অর্থ করেন কা'ইদ, যে বসে আছে। তাবারী মুজাহিদ থেকে একটিমাত্র শব্দ আনেন, রাসাদ, যে নজর রেখে অপেক্ষায় থাকে। ইবন কাসীর ও মুয়াসসারের শব্দও একই ধাতুর। সা'দী দুটি কথা পাশাপাশি রাখেন: দুজনের প্রত্যেকে সেই কাজের জন্য প্রস্তুত, যার জন্য তাঁকে তৈরি রাখা হয়েছে, আর প্রত্যেকে মানুষটির সঙ্গে লেগে থাকেন। এভাবে বুঝলে এ বসা বিশ্রামের বসা নয়। যাঁর হাতে দায়িত্ব আছে আর যিনি তাতে মন দিয়ে বসেছেন, এ তাঁর বসা।"
          },
          {
            "en": "The second answer sets the chair aside. Al-Qurtubi says that what is meant here is the one who stays and is constant, not the opposite of standing, and al-Baghawi records the same under it is said: one who does not leave. Ma'arif al-Qur'an explains that the word is used for someone who accompanies another whether he sits, stands or moves, and so it suits angels who are with a person awake and asleep. It excepts moments of bodily privacy. The narrations on that exception, with what was said of their chains, are in the reflection on 82:11.",
            "bn": "দ্বিতীয় জবাবে বসার ভঙ্গিটা আর মুখ্য থাকে না। কুরতুবী বলেন, এখানে উদ্দেশ্য সেই জন, যে লেগে থাকে ও অটল থাকে, দাঁড়ানোর বিপরীত অর্থে বসা নয়। বাগাভীও 'বলা হয়' কথাটি দিয়ে একই মত আনেন: যে ছেড়ে যায় না। মাআরিফুল কুরআন বোঝায়, কেউ বসে থাকুক, দাঁড়াক বা চলুক, যে তার সঙ্গে থাকে তার জন্যই শব্দটি চলে। তাই জাগরণে ও ঘুমে সঙ্গে থাকা ফেরেশতাদের বেলায় তা মানায়। শরীরের একান্ত গোপনীয়তার মুহূর্তগুলো এ তাফসীর বাদ রাখে। সেই ব্যতিক্রমের বর্ণনা আর তার সনদ নিয়ে কী বলা হয়েছে, তা আছে ৮২:১১ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat the Verse Leaves Open",
          "bn": "বসার জায়গা আয়াত খোলা রাখে"
        },
        "p": [
          {
            "en": "Some early Muslims wondered where exactly the two sit. Al-Qurtubi relays from ad-Dahhak that their seat is beneath the teeth, and says that 'Awf passed on the same from al-Hasan, who liked to keep the small tuft of hair beneath his lower lip clean. He also mentions a report from 'Ali (RA), raised to the Prophet ﷺ, on where the angels sit. He introduces it only with it is narrated and gives no chain and no grading, so its words are not repeated here and nothing is built on it.",
            "bn": "দুজন ঠিক কোথায় বসেন, আগের যুগের কেউ কেউ তা নিয়ে ভেবেছেন। কুরতুবী দাহহাক থেকে আনেন, তাঁদের বসার জায়গা দাঁতের নিচে। তিনি বলেন, আওফ একই কথা হাসান থেকে বর্ণনা করেছেন, আর হাসান নিচের ঠোঁটের নিচের ছোট দাড়িটুকু পরিষ্কার রাখতে পছন্দ করতেন। ফেরেশতারা কোথায় বসেন, সে বিষয়ে আলী (রাঃ) থেকে নবী ﷺ-এর নামে একটি বর্ণনার কথাও কুরতুবী বলেন। তিনি তা শুরু করেন শুধু 'বর্ণিত হয়েছে' বলে। সনদ দেননি, মানও বলেননি। তাই এর কথাগুলো এখানে আনা হলো না, এর উপর কিছু দাঁড় করানোও হলো না।"
          },
          {
            "en": "What the verse gives is a direction, right and left, and no more. The angels belong to the unseen, and so does their writing. Ma'arif al-Qur'an says of the record itself that it is not made of ordinary paper, and that its true nature is known only to Allah. The same restraint suits the seat. Al-Hasan's habit still has something to teach, wherever that seat may be: he did not turn the thought of the two into dread. He let it make him a little more careful of the company he was in.",
            "bn": "আয়াত দেয় শুধু দিক, ডান আর বাঁ, এর বেশি নয়। ফেরেশতারা গায়েবের জগতের, তাঁদের লেখাও তাই। আমলনামা সম্পর্কে মাআরিফুল কুরআন বলে, তা সাধারণ কাগজে তৈরি নয়, তার আসল রূপ জানেন শুধু আল্লাহ। বসার জায়গা নিয়েও এই সংযমটুকু মানায়। জায়গাটা যেখানেই হোক, হাসানের অভ্যাস থেকে তবু শেখার আছে। দুজনের কথা ভেবে তিনি আতঙ্কে কুঁকড়ে যাননি। কাদের সঙ্গে আছেন, সে কথা মনে রেখে আরেকটু যত্নবান হয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Angels Spoke Up",
          "bn": "ফেরেশতারা যখন আরজ করলেন"
        },
        "p": [
          {
            "en": "No commentary read here brings a hadith on this verse together with a collector's grading. A general narration, not attached to 50:17, shows angels at work of this kind. In Sahih Muslim (129) Abu Hurayrah (RA) passes on several sayings of the Messenger of Allah ﷺ, and one of them reads: \"The angels said: Lord, that servant of Yours wants to do an evil deed (and He sees him better). He said: Watch him. If he does it, write it for him as one like it; and if he leaves it, write it for him as a good deed, for he left it only for My sake\" (our translation).",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতে এমন হাদীস আনে না, যার সঙ্গে সংকলকের দেওয়া মান আছে। তবে একটি সাধারণ বর্ণনায় ফেরেশতাদের এমন কাজেই দেখা যায়। সেটি ৫০:১৭ আয়াতের সঙ্গে যুক্ত নয়। সহীহ মুসলিমে (১২৯) আবু হুরায়রা (রাঃ) রাসূলুল্লাহ ﷺ-এর কয়েকটি কথা শোনান, তার একটি: \"ফেরেশতারা বললেন, হে রব, আপনার ওই বান্দা একটি মন্দ কাজ করতে চায় (অথচ তিনি তাকে আরও ভালো দেখেন)। তিনি বললেন, তাকে নজরে রাখো। সে যদি কাজটি করে, তবে তার জন্য ঠিক ততটুকুই লেখো। আর যদি ছেড়ে দেয়, তবে তার জন্য একটি নেকি লেখো, কারণ সে তা ছেড়েছে কেবল আমারই জন্য\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "Two things in it meet what al-Qurtubi said above. The angels bring their report, and the hadith at once adds that Allah sees the servant better, so the report is not for His information. Then comes the order, and it leans towards mercy: a wrong is entered as one and no more, while a wrong given up for His sake is entered as a good deed. Nobody else may have known that the person was tempted or that he turned back. Yet the angels were told to write it. The reflection on 12:24 touches the same narration.",
            "bn": "এর দুটি কথা কুরতুবীর উপরের ব্যাখ্যার সঙ্গে মিলে যায়। ফেরেশতারা খবর পেশ করেন, আর হাদীস সঙ্গে সঙ্গেই জানায়, আল্লাহ বান্দাকে আরও ভালো দেখেন। অর্থাৎ খবরটা তাঁকে জানানোর জন্য নয়। তারপর আসে হুকুম, আর তা ঝুঁকে আছে রহমতের দিকে। গুনাহ লেখা হয় একটিই, তার বেশি নয়। আর তাঁর জন্য ছেড়ে দেওয়া গুনাহ লেখা হয় নেকি হিসেবে। মানুষটির মনে লোভ জেগেছিল, সে আবার ফিরেও এসেছে, এ কথা হয়তো আর কেউ জানে না। তবু ফেরেশতাদের তা লিখতে বলা হয়েছে। একই বর্ণনার কথা আছে ১২:২৪ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Something Good to Hand Over",
          "bn": "তুলে দেওয়ার মতো ভালো কিছু"
        },
        "p": [
          {
            "en": "It is easy to hear this verse only as a warning. Its own words are calmer than that: two receive, and they stay. A person who lives alone, or works a night shift, or looks after someone who can no longer say thank you, is not unaccompanied, and the patience no one praised has been received. The verse also gives no one the post of watching other people. That work has been assigned, and not to us. What is left to us is the sending: one kind act before sleep, one wrong put down for Allah's sake, one honest request for forgiveness.",
            "bn": "এ আয়াতকে শুধু সতর্কবার্তা হিসেবে শোনা সহজ। অথচ তার নিজের শব্দগুলো শান্ত: দুজন গ্রহণ করেন, আর তাঁরা থাকেন। যে একা থাকে, যে রাতের পালায় কাজ করে, যে এমন কারও সেবা করে যিনি আর ধন্যবাদটুকুও বলতে পারেন না, সে সঙ্গীহীন নয়। যে ধৈর্যের প্রশংসা কেউ করেনি, তা-ও গ্রহণ করা হয়েছে। অন্যের উপর নজরদারির দায়িত্বও এ আয়াত কাউকে দেয় না। সে কাজের দায়িত্ব অন্যদের দেওয়া আছে, আমাদের নয়। আমাদের হাতে আছে শুধু পাঠানোটুকু: ঘুমের আগে একটি ভালো কাজ, আল্লাহর জন্য ছেড়ে দেওয়া একটি গুনাহ, মন থেকে একবার ইস্তিগফার।"
          }
        ]
      }
    ]
  },
  "50:18": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Receivers",
          "bn": "দুই গ্রহণকারীর পরে আটটি শব্দ"
        },
        "p": [
          {
            "en": "Ma yalfizu min qawlin illa ladayhi raqibun 'atid: he utters no word except that with him is a watcher, ready. In Arabic it is eight words. The sentence began two verses earlier, at 50:16, where Allah says He knows what a person's soul whispers to him and is nearer to him than his jugular vein. 50:17 then places the two receivers, seated on the right and on the left. This verse narrows the lens from the whole person to what leaves him: his speech. After it come the stupor of death (50:19), the Horn (50:20) and the companion's ready record (50:23).",
            "bn": "মা ইয়ালফিযু মিন কাওলিন ইল্লা লাদাইহি রাকীবুন আতীদ: সে যে কথাই উচ্চারণ করে, তার কাছে একজন প্রহরী হাজির থাকে, প্রস্তুত। আরবিতে আটটি শব্দ। বাক্যটা শুরু হয়েছিল দুই আয়াত আগে, ৫০:১৬-এ। সেখানে আল্লাহ বলেছেন, মানুষের মন তাকে কী কুমন্ত্রণা দেয় তা তিনি জানেন, আর তিনি তার গলার শিরার চেয়েও কাছে। ৫০:১৭ এরপর দুই গ্রহণকারীকে বসিয়ে দেয় ডানে আর বামে। এই আয়াত চোখটা গোটা মানুষ থেকে সরিয়ে আনে তার ভেতর থেকে যা বেরিয়ে আসে সেদিকে: তার কথা। এরপর আসে মৃত্যুর যন্ত্রণা (৫০:১৯), শিঙ্গা (৫০:২০) আর সঙ্গীর প্রস্তুত আমলনামা (৫০:২৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Cast Out Like a Mouthful",
          "bn": "মুখ থেকে ফেলে দেওয়া গ্রাস"
        },
        "p": [
          {
            "en": "The verb is yalfizu, from the root l-f-z. Al-Qurtubi explains that it is taken from lafz at-ta'am, the casting of food out of the mouth. Al-Baghawi says the same in his own words: he speaks a word and yalfizuhu, that is, throws it from his mouth. The image is physical. A word is not imagined here as a thought that drifts away, but as something that has left the body, the way a mouthful does once it has been spat out. It is now outside, where it can be seen and taken hold of.",
            "bn": "ক্রিয়াটি ইয়ালফিযু, ল-ফ-য ধাতু থেকে। কুরতুবী বলেন, শব্দটি এসেছে লাফযুত তাআম থেকে, অর্থাৎ মুখ থেকে খাবার বের করে ফেলা। বাগাভী নিজের ভাষায় একই কথা বলেন: সে কথা বলে আর তা ছুড়ে ফেলে, মানে মুখ থেকে বের করে দেয়। ছবিটা শরীরী। এখানে কথাকে ভাবা হয়নি এমন চিন্তা হিসেবে, যা ভেসে মিলিয়ে যায়। কথা যেন শরীর ছেড়ে বেরিয়ে যাওয়া জিনিস, মুখ থেকে ফেলে দেওয়া গ্রাসের মতো। এখন তা বাইরে, যেখানে তাকে দেখা যায়, ধরা যায়।"
          },
          {
            "en": "Min qawlin, of any word, keeps the net wide. Ibn Kathir glosses it as he does not speak a single word, kalimah, and at-Tabari as whatever word a person utters and speaks. Al-Muyassar gives the plain sense in one line: whatever a person says, there is an angel with him who watches his speech and writes it, present and prepared for that. Set beside 50:16, the contrast is clear. There the whisper of the soul was known to Allah; here the word that has left the mouth is met by a recorder.",
            "bn": "মিন কাওলিন, অর্থাৎ যেকোনো কথা, জালটাকে চওড়া রাখে। ইবন কাসীর এর ব্যাখ্যা করেন: সে একটি শব্দও উচ্চারণ করে না। তাবারী বলেন: মানুষ যে কথাই মুখে আনে ও বলে। মুয়াসসার এক লাইনে সরল অর্থটা দেয়: মানুষ যা-ই বলে, তার কাছে একজন ফেরেশতা থাকেন, যিনি তার কথার উপর নজর রাখেন ও লেখেন, সে কাজের জন্য হাজির ও প্রস্তুত। ৫০:১৬-এর পাশে রাখলে পার্থক্যটা পরিষ্কার হয়। সেখানে মনের কুমন্ত্রণা আল্লাহর জানা ছিল। এখানে মুখ থেকে বেরিয়ে যাওয়া কথাকে গ্রহণ করছে একজন লেখক।"
          }
        ]
      },
      {
        "h": {
          "en": "Follower, Keeper and Witness",
          "bn": "অনুসরণকারী, সংরক্ষক, সাক্ষী"
        },
        "p": [
          {
            "en": "Raqib is the first of the two closing words. Al-Qurtubi lists three ways of reading it. It is he who follows a person's affairs; it is the guardian or keeper, al-hafiz, which he attributes to as-Suddi; and it is the witness, which he attributes to ad-Dahhak. At-Tabari and al-Baghawi both gloss it as hafiz, a keeper who preserves what is said. As-Sa'di puts it as a watcher over him. The three readings are not rivals: whoever follows the words keeps them, and whoever keeps them can testify.",
            "bn": "শেষের দুটি শব্দের প্রথমটি রাকীব। কুরতুবী এটি পড়ার তিনটি দিক উল্লেখ করেন। এক, যে মানুষের কাজকর্মের পিছু পিছু থাকে। দুই, রক্ষক বা সংরক্ষক, আল-হাফিয, এ মত তিনি সুদ্দীর নামে বলেন। তিন, সাক্ষী, এ মত দাহহাকের। তাবারী ও বাগাভী দুজনেই এর অর্থ করেন হাফিয, যে বলা কথা সংরক্ষণ করে। সা'দী বলেন: যে তার উপর নজর রাখে। তিনটি অর্থ পরস্পরবিরোধী নয়। যে কথার পিছু নেয়, সে-ই তা সংরক্ষণ করে, আর যে সংরক্ষণ করে, সে-ই সাক্ষ্য দিতে পারে।"
          },
          {
            "en": "'Atid also has two readings in al-Qurtubi: present and never absent, or a keeper made ready either for keeping or for witness. He cites al-Jawhari that al-'atid is the thing present and prepared, and the verb a'tadat in 12:31, where a banquet was made ready. His own judgement is that all of it returns to the sense of presence, and he quotes a line of poetry to show it. At-Tabari gives mu'add, prepared; al-Baghawi, present wherever the person is; as-Sa'di, present to his state. The same word closes 50:23, where the record itself is presented as 'atid.",
            "bn": "আতীদ শব্দেরও কুরতুবীর কাছে দুটি অর্থ: যে হাজির থাকে, কখনো অনুপস্থিত হয় না; অথবা সংরক্ষক, যাকে প্রস্তুত রাখা হয়েছে হয় হেফাজতের জন্য, নয়তো সাক্ষ্যের জন্য। তিনি জাওহারীর উদ্ধৃতি দেন: আল-আতীদ মানে হাজির ও প্রস্তুত জিনিস। সঙ্গে আনেন ১২:৩১-এর আ'তাদাত ক্রিয়া, যেখানে ভোজের আসন প্রস্তুত করা হয়েছিল। তাঁর নিজের মত, সব অর্থই শেষ পর্যন্ত উপস্থিতির দিকে ফেরে, আর তা দেখাতে তিনি একটি কবিতার লাইন উদ্ধৃত করেন। তাবারী বলেন মুআদ্দ, প্রস্তুত। বাগাভী বলেন, মানুষ যেখানেই থাকুক, সে হাজির। সা'দী বলেন, তার অবস্থার কাছে হাজির। একই শব্দে শেষ হয় ৫০:২৩, যেখানে খোদ আমলনামাকেই আতীদ বলে পেশ করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Word, or Only the Weighty",
          "bn": "সব কথা, নাকি শুধু ভারী কথা"
        },
        "p": [
          {
            "en": "How much does the watcher write? The early commentators split into two camps, and the tafsirs keep both. On one side, every word. At-Tabari reports al-Hasan and Qatada: nothing a person speaks but it is written against him. Ibn Zayd, also in at-Tabari, says that Allah placed with him one who writes everything he utters. Al-Qurtubi relays Abu l-Jawza' and Mujahid that everything is written against a person, even his groaning in illness, and al-Baghawi has the same from Mujahid.",
            "bn": "প্রহরী কতটুকু লেখেন? প্রথম যুগের তাফসীরকারেরা দুই দলে ভাগ হয়ে যান, আর তাফসীরগ্রন্থগুলো দুটো মতই ধরে রেখেছে। এক দিকে, প্রতিটি কথা। তাবারী হাসান বসরী ও কাতাদার মত আনেন: মানুষ যা-ই বলে, তা তার নামে লেখা হয়। তাবারীতেই ইবন যায়দ বলেন, আল্লাহ তার সঙ্গে এমন একজনকে রেখেছেন, যে তার মুখের প্রতিটি কথা লেখে। কুরতুবী আবুল জাওযা ও মুজাহিদের কথা আনেন: মানুষের সবকিছুই লেখা হয়, অসুখে তার কাতরানি পর্যন্ত। বাগাভীতেও মুজাহিদ থেকে একই কথা আছে।"
          },
          {
            "en": "On the other side, only what counts. 'Ikrima, as at-Tabari, al-Qurtubi and al-Baghawi all report him, held that the two write only what brings reward or sin, the good and the evil. Ibn Kathir names Ibn 'Abbas for this second view, and Ma'arif al-Qur'an follows him in doing so. Ibn Kathir then gives his own weighing: the apparent sense of the verse is the first view, because its words are general, he utters no word at all except that a watcher is with him. Ma'arif records that preference too.",
            "bn": "অন্য দিকে, শুধু যা হিসাবে ধরা হয়। ইকরিমার মত, তাবারী, কুরতুবী ও বাগাভী তিনজনেই যা উল্লেখ করেন: দুই ফেরেশতা শুধু সেটুকুই লেখেন, যাতে সওয়াব বা গুনাহ আছে, ভালো বা মন্দ। ইবন কাসীর এ দ্বিতীয় মতের সঙ্গে ইবন আব্বাস (রাঃ)-এর নাম জোড়েন, মাআরিফুল কুরআনও তাঁর অনুসরণে তাই বলে। এরপর ইবন কাসীর নিজের বিচার দেন। তাঁর মতে আয়াতের বাহ্যিক অর্থ প্রথম মতের পক্ষে, কারণ শব্দগুলো ব্যাপক: সে কোনো কথাই বলে না, যার কাছে প্রহরী নেই। মাআরিফুল কুরআনও তাঁর এ পছন্দ উল্লেখ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Written, Then Sifted on Thursday",
          "bn": "লেখা হয়, বৃহস্পতিবার বাছাই"
        },
        "p": [
          {
            "en": "A third report brings the two together. Ibn Kathir relays it from 'Ali ibn Abi Talha, from Ibn 'Abbas: everything a person says is written, good or evil, so that even his saying I ate, I drank, I went, I came, I saw is written. Then on Thursday his words and deeds are presented, and what in it was good or evil is confirmed, and the rest is thrown aside. Ibn 'Abbas connects this to 13:39: Allah erases what He wills and confirms, and with Him is the Mother of the Book.",
            "bn": "তৃতীয় একটি বর্ণনা দুই মতকে এক জায়গায় আনে। ইবন কাসীর তা আনেন আলী ইবন আবী তালহা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। মানুষ যা বলে, ভালো হোক বা মন্দ, সবই লেখা হয়, এমনকি তার এই কথাটুকুও: খেলাম, পান করলাম, গেলাম, এলাম, দেখলাম। তারপর বৃহস্পতিবারে তার কথা ও কাজ পেশ করা হয়। এর মধ্যে যা ভালো বা মন্দ, তা বহাল রাখা হয়, আর বাকিটা ফেলে দেওয়া হয়। ইবন আব্বাস (রাঃ) একে মেলান ১৩:৩৯-এর সঙ্গে: আল্লাহ যা চান মুছে দেন, যা চান বহাল রাখেন, আর তাঁর কাছেই রয়েছে মূল কিতাব।"
          },
          {
            "en": "Ma'arif al-Qur'an presents this report as the way both views can be accommodated: first all is recorded, then only what bears on reward or sin is kept. Its English names the narrator as Abu Talhah, but Ibn Kathir's Arabic, which it is following, has 'Ali ibn Abi Talha. Al-Qurtubi carries a similar idea under the word qila, it has been said: all that a person speaks is written, and at the end of the day the merely permissible is erased, such as go, sit, eat, which carries neither reward nor burden.",
            "bn": "মাআরিফুল কুরআন এ বর্ণনাকে দুই মতের মধ্যে সমন্বয়ের পথ হিসেবে দেখায়: আগে সবকিছু লেখা হয়, তারপর শুধু সওয়াব বা গুনাহের সঙ্গে যুক্ত কথাগুলো রাখা হয়। এর ইংরেজি পাঠে বর্ণনাকারীর নাম এসেছে আবু তালহা, কিন্তু যে ইবন কাসীরকে এটি অনুসরণ করছে, তাঁর আরবি পাঠে আছে আলী ইবন আবী তালহা। কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে কাছাকাছি একটি ধারণা আনেন। মানুষ যা বলে সবই লেখা হয়, আর দিনের শেষে নিছক মুবাহ কথাগুলো মুছে ফেলা হয়, যেমন: চলো, বসো, খাও, যাতে সওয়াবও নেই, গুনাহও নেই।"
          },
          {
            "en": "Ibn Kathir closes his comment with a story introduced only by it is mentioned, about Imam Ahmad and groaning during his illness. It comes without a chain, so it is noted here and nothing is built on it. What the reconciling report does offer is a measure of relief. The ordinary talk of a day, asking for water or saying where one is going, is not a sin to be anxious about. The weight falls on the words that carry good or harm, and those are kept.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন একটি ঘটনা দিয়ে, যার শুরুতে শুধু আছে 'উল্লেখ করা হয়'। ঘটনাটা ইমাম আহমাদ আর তাঁর অসুখের সময়ের কাতরানি নিয়ে। এর কোনো সনদ দেওয়া হয়নি, তাই এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না। সমন্বয়ের বর্ণনাটি বরং কিছুটা স্বস্তি দেয়। দিনের সাধারণ কথাবার্তা, পানি চাওয়া বা কোথায় যাচ্ছি তা বলা, এমন গুনাহ নয় যা নিয়ে দুশ্চিন্তা করতে হবে। ভার পড়ে সেই কথাগুলোর উপর, যাতে কল্যাণ বা ক্ষতি আছে। সেগুলো রেখে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing Where It Reaches",
          "bn": "কোথায় পৌঁছায়, জানা নেই"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir cites a hadith of Bilal ibn al-Harith al-Muzani, from Imam Ahmad, and notes that at-Tirmidhi, an-Nasa'i and Ibn Majah also collected it. In Jami' at-Tirmidhi (2319) the Prophet ﷺ says: 'Indeed one of you says a statement pleasing to Allah, not realizing that you have achieved what you have achieved. Then for it, Allah writes for him His pleasure until the Day of Meeting Him. And one of you says a statement angering Allah, not realizing that you have achieved what you have achieved. Then for it, Allah writes for him His anger until the Day of Meeting with Him.'",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর ইমাম আহমাদ থেকে বিলাল ইবনুল হারিস আল-মুযানী (রাঃ)-এর একটি হাদীস আনেন, আর জানান যে তিরমিযী, নাসাঈ ও ইবন মাজাহও তা সংকলন করেছেন। জামে তিরমিযীতে (২৩১৯) নবী ﷺ বলেন: 'তোমাদের কেউ আল্লাহর সন্তুষ্টির এমন কথা বলে, যা কতদূর পৌঁছাবে সে ধারণাও করে না। অথচ সে কারণে আল্লাহ তার জন্য তাঁর সাথে সাক্ষাতের দিন পর্যন্ত নিজের সন্তুষ্টি লিখে দেন। আর তোমাদের কেউ আল্লাহর অসন্তুষ্টির এমন কথা বলে, যা কতদূর পৌঁছাবে সে ধারণাও করে না। অথচ সে কারণে আল্লাহ তার বিরুদ্ধে তাঁর সাথে সাক্ষাতের দিন পর্যন্ত নিজের অসন্তুষ্টি লিখে দেন।' (আমাদের অনুবাদ)"
          },
          {
            "en": "At-Tirmidhi grades it hasan sahih and adds that there is a report on the topic from Umm Habiba. Ibn Kathir also mentions a witness to it in the Sahih, without quoting it. Under Ahmad's chain, the narrator 'Alqama used to say, as Ibn Kathir's English renders it, 'How many words did I not utter because of the Hadith that Bilal bin Al-Harith narrated.' In Ibn Majah (3969), where Ibn Majah himself gives no grading, 'Alqama ibn Waqqas tells the hadith to a man of standing who visited the rulers and spoke before them, and says he had himself held back words because of it.",
            "bn": "তিরমিযী একে হাসান সহীহ বলেছেন, আর যোগ করেছেন যে এ বিষয়ে উম্মে হাবীবা (রাঃ) থেকেও বর্ণনা আছে। ইবন কাসীর সহীহ গ্রন্থে এর একটি সমর্থক বর্ণনার কথাও বলেন, তবে তা উদ্ধৃত করেন না। আহমাদের সনদে বর্ণনাকারী আলকামা বলতেন, ইবন কাসীরের ইংরেজি পাঠ অনুযায়ী: 'বিলাল ইবনুল হারিসের বর্ণিত হাদীসের কারণে কত কথাই না আমি মুখে আনিনি!' (আমাদের অনুবাদ) ইবন মাজাহর (৩৯৬৯) বর্ণনায়, যেখানে ইবন মাজাহ নিজে কোনো মান উল্লেখ করেননি, আলকামা ইবন ওয়াক্কাস হাদীসটি শোনান এমন এক সম্মানিত ব্যক্তিকে, যিনি শাসকদের কাছে যাতায়াত করতেন আর তাদের সামনে কথা বলতেন। সঙ্গে জানান, এ হাদীসের কারণে তিনি নিজেও অনেক কথা বলা থেকে বিরত থেকেছেন।"
          },
          {
            "en": "The hadith sits naturally beside the verse. The verse says a watcher is ready at every word; the hadith says the speaker often has no idea how far a word will carry. Both halves matter. A word of Allah's pleasure, said lightly and soon forgotten, may be written for a person until he meets his Lord, and so may a careless word of the opposite kind. 'Alqama did not take this as a reason to stop speaking, but as a reason to weigh what he said, above all in the presence of power.",
            "bn": "হাদীসটি আয়াতের পাশে স্বাভাবিকভাবেই বসে যায়। আয়াত বলে, প্রতিটি কথার কাছে প্রহরী প্রস্তুত। হাদীস বলে, যে বলছে সে প্রায়ই জানে না কথাটা কতদূর যাবে। দুটো দিকই জরুরি। আল্লাহর সন্তুষ্টির একটা কথা, হালকাভাবে বলা আর তাড়াতাড়ি ভুলে যাওয়া, রবের সাথে সাক্ষাৎ পর্যন্ত তার নামে লেখা থাকতে পারে। উল্টো দিকের একটা বেখেয়াল কথাও তাই। আলকামা একে কথা বন্ধ করার কারণ হিসেবে নেননি। নিয়েছেন কথা মেপে বলার কারণ হিসেবে, বিশেষ করে ক্ষমতাবানদের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hold Off, Perhaps He Repents",
          "bn": "থামো, হয়তো সে তওবা করবে"
        },
        "p": [
          {
            "en": "Several early figures describe a pause between the slip and the writing. Ibn Kathir relays from al-Ahnaf ibn Qays, through Ibn Abi Hatim, that the companion of the right writes the good and is set in command over the companion of the left. When the servant commits a wrong, he tells him: hold. If the servant asks Allah's forgiveness, he forbids him to write it; if he refuses, it is written. At-Tabari has Ibrahim at-Taymi: the companion of the right says to the other, hold off, perhaps he will repent.",
            "bn": "প্রথম যুগের কয়েকজন ভুল হওয়া আর লেখার মাঝখানে একটা বিরতির কথা বলেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আহনাফ ইবন কায়স থেকে আনেন: ডান দিকের সঙ্গী ভালো লেখেন, আর তাঁকে বাম দিকের সঙ্গীর উপর আমীর বানানো হয়েছে। বান্দা কোনো ভুল করলে তিনি তাঁকে বলেন: থামো। বান্দা আল্লাহর কাছে ইস্তিগফার করলে তিনি তা লিখতে নিষেধ করেন। আর সে অস্বীকার করলে তা লেখা হয়। তাবারীতে ইবরাহীম তাইমীর কথা আছে: ডান দিকের সঙ্গী অন্যজনকে বলেন, থামো, হয়তো সে তওবা করবে।"
          },
          {
            "en": "Sufyan, in at-Tabari, says it reached him that the writer of good deeds is in command over the writer of bad ones, and when a person sins he says: do not hurry, perhaps he will seek forgiveness. These are their own sayings, not words of the Prophet ﷺ. Some commentators also relay reports raised to him on this theme: al-Baghawi one from Abu Umama through ath-Tha'labi's chain, and al-Qurtubi others, one of which he himself calls gharib. None is graded sound there, so none is quoted here.",
            "bn": "তাবারীতে সুফিয়ান বলেন, তাঁর কাছে খবর পৌঁছেছে যে নেকি-লেখক গুনাহ-লেখকের উপর আমীর। মানুষ গুনাহ করলে তিনি বলেন: তাড়াহুড়া কোরো না, হয়তো সে ইস্তিগফার করবে। এগুলো তাঁদের নিজেদের কথা, নবী ﷺ-এর বাণী নয়। কয়েকজন তাফসীরকার এ বিষয়ে নবী ﷺ পর্যন্ত পৌঁছানো কিছু বর্ণনাও আনেন। বাগাভী আনেন সা'লাবীর সনদে আবু উমামা (রাঃ) থেকে একটি, আর কুরতুবী আনেন আরও কয়েকটি, যার একটিকে তিনি নিজেই গরীব বলেছেন। সেখানে কোনোটিকেই সহীহ বলা হয়নি, তাই এখানে কোনোটিই উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Page Spread Out for You",
          "bn": "আপনার জন্য বিছানো পাতা"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri recited 50:17 and then addressed his listeners, in words that at-Tabari and Ibn Kathir both preserve. Son of Adam, a page has been spread out for you, and two noble angels have been put in charge of you, one on your right and one on your left. The one on your right keeps your good deeds and the one on your left keeps your bad deeds. So do what you will, little or much, until, when you die, your page is folded.",
            "bn": "হাসান বসরী ৫০:১৭ তিলাওয়াত করে শ্রোতাদের উদ্দেশে যা বলেছিলেন, তাবারী ও ইবন কাসীর দুজনেই তা সংরক্ষণ করেছেন। হে আদম সন্তান, তোমার জন্য একটি পাতা বিছিয়ে দেওয়া হয়েছে, আর তোমার উপর নিযুক্ত করা হয়েছে দুজন সম্মানিত ফেরেশতা, একজন তোমার ডানে, অন্যজন বামে। ডানেরজন তোমার নেকিগুলো সংরক্ষণ করেন, বামেরজন তোমার গুনাহগুলো। তাই যা খুশি করো, কম বা বেশি। শেষে যখন তুমি মারা যাবে, তোমার পাতা গুটিয়ে নেওয়া হবে।"
          },
          {
            "en": "It is placed on your neck, with you in your grave, until you come out on the Day of Resurrection. At that point, he says, come the words of 17:13 and 17:14: every person's fate has been fastened to his neck, and a book will be brought out for him which he will find spread open; read your book; sufficient is your own self against you this Day as accountant. Al-Hasan then adds his own verdict: by Allah, He who made you the reckoner of your own self has dealt with you justly.",
            "bn": "তারপর তা তোমার গলায় বেঁধে দেওয়া হবে, কবরে তোমার সঙ্গেই থাকবে, যতক্ষণ না কিয়ামতের দিন তুমি বের হও। তিনি বলেন, তখনই আসবে ১৭:১৩ ও ১৭:১৪-এর কথা: প্রত্যেক মানুষের ভাগ্য তার গলায় জুড়ে দেওয়া হয়েছে, আর তার জন্য বের করা হবে এক কিতাব, যা সে খোলা অবস্থায় পাবে। তোমার কিতাব পড়ো, আজ তোমার হিসাব নেওয়ার জন্য তুমি নিজেই যথেষ্ট। এরপর হাসান বসরী নিজের রায় জুড়ে দেন: আল্লাহর কসম, যিনি তোমাকে তোমার নিজের হিসাবরক্ষক বানিয়েছেন, তিনি তোমার প্রতি ন্যায়বিচারই করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Next Sentence",
          "bn": "পরের বাক্যের আগে"
        },
        "p": [
          {
            "en": "The verse does not ask for silence. It asks for presence of mind, since the watcher is present. Before speaking, a simple test helps: is this word one I would be glad to find written? Much of what we regret is said in anger, in mockery, in passing on what we heard about someone, or in a promise made too easily. Much of what we fail to say is small and good: a word of thanks, an apology, advice given sincerely, a remembrance of Allah when the tongue is idle.",
            "bn": "আয়াতটি চুপ থাকতে বলে না। বলে সজাগ থাকতে, কারণ প্রহরী হাজির। কথা বলার আগে একটা সহজ পরীক্ষা কাজে দেয়: এ কথাটা লেখা অবস্থায় পেলে আমি কি খুশি হব? যে কথার জন্য আমরা পরে আফসোস করি, তার বেশিরভাগ বেরোয় রাগে, ঠাট্টায়, কারও সম্পর্কে শোনা কথা ছড়াতে গিয়ে, কিংবা খুব সহজে দেওয়া ওয়াদায়। আর যা বলা হয়ে ওঠে না, তার বেশিরভাগ ছোট আর ভালো: একটা শুকরিয়া, ক্ষমা চাওয়া, আন্তরিক পরামর্শ, জিহ্বা অলস থাকলে আল্লাহর জিকির।"
          },
          {
            "en": "Bilal's hadith turns both lists into something serious. The careless word may travel further than its speaker meant, and so may the good one. The scholars' difference about everyday talk need not trouble anyone, because on every view the words that carry good or harm are kept. And the early counsel about the pause before writing leaves a door in plain sight: when a word has gone wrong, ask forgiveness while the page is still open. The next sentence has not yet been spoken; it can still be one worth keeping.",
            "bn": "বিলাল (রাঃ)-এর হাদীস দুটো তালিকাকেই গুরুতর করে তোলে। বেখেয়ালে বলা কথা বক্তার ইচ্ছার চেয়ে দূরে যেতে পারে, ভালো কথাও তাই। রোজকার কথাবার্তা নিয়ে আলেমদের মতভেদে কারও দুশ্চিন্তার কারণ নেই, কারণ সব মতেই কল্যাণ বা ক্ষতির কথাগুলো রেখে দেওয়া হয়। আর লেখার আগে বিরতি নিয়ে প্রথম যুগের সেই পরামর্শ একটা দরজা চোখের সামনে খোলা রাখে: কোনো কথা ভুল হয়ে গেলে পাতা খোলা থাকতেই ইস্তিগফার করুন। পরের বাক্যটা এখনো বলা হয়নি। সেটা এখনো রেখে দেওয়ার মতো কথা হতে পারে।"
          }
        ]
      }
    ]
  },
  "50:19": {
    "sections": [
      {
        "h": {
          "en": "Between the Pen and the Horn",
          "bn": "কলম আর শিঙ্গার মাঝখানে"
        },
        "p": [
          {
            "en": "Wa-ja'at sakratu l-mawti bi-l-haqq, dhalika ma kunta minhu tahid: and the stupor of death comes with the truth; that is what you used to turn away from. In Arabic the verse is nine words. Just before it, in 50:18, no word leaves a person's mouth without a watcher ready beside him. Just after it, in 50:20, the Horn is blown. Al-Qurtubi ties the verse to what came before: as long as a person is alive, his words and deeds are written down so that he may answer for them, and then death comes to him.",
            "bn": "ওয়া জাআত সাকরাতুল মাওতি বিল হাক্ক, যালিকা মা কুনতা মিনহু তাহীদ: মৃত্যুর ঘোর সত্য নিয়ে আসে, এটাই তো সেই জিনিস, যা থেকে তুমি সরে থাকতে। আরবিতে আয়াতটি নয়টি শব্দের। এর ঠিক আগে, ৫০:১৮ আয়াতে, মানুষের মুখ থেকে এমন কোনো কথা বেরোয় না, যার জন্য পাশে এক প্রহরী তৈরি নেই। ঠিক পরে, ৫০:২০ আয়াতে, শিঙ্গায় ফুঁ দেওয়া হয়। আগের কথার সঙ্গে আয়াতটিকে কুরতুবী এভাবে জোড়েন: মানুষ যতদিন বেঁচে থাকে, তার কথা আর কাজ লেখা হতে থাকে, যাতে সে এর হিসাব দেয়। তারপর তার কাছে মৃত্যু আসে।"
          },
          {
            "en": "Something else shifts here, and this is our own observation, not a commentator's. 50:16 speaks about a person from the outside: We created man, We know what his soul whispers to him, We are nearer to him than his jugular vein. 50:18 still says with him. Then 50:19 turns and says you. The person who was being described is now being spoken to. What he is told is brief, and it paints no scene: no room, no face, no hour. There is only the stupor, the truth that comes with it, and a turning away that is now over.",
            "bn": "এখানে আরেকটা জিনিস বদলে যায়। এ কথা কোনো তাফসীরকারের নয়, আমাদের নিজেদের লক্ষ করা। ৫০:১৬ আয়াতে মানুষের কথা বলা হচ্ছে বাইরে থেকে: আমি মানুষকে সৃষ্টি করেছি, তার মন তাকে ফিসফিস করে কী বলে তা জানি, আমি তার ঘাড়ের শিরার চেয়েও কাছে। ৫০:১৮ আয়াতেও বলা হচ্ছে 'তার কাছে'। তারপর ৫০:১৯ আয়াত ঘুরে দাঁড়িয়ে বলে 'তুমি'। এতক্ষণ যার কথা বলা হচ্ছিল, এবার কথা হচ্ছে তারই সঙ্গে। কথাটা ছোট, আর তাতে কোনো দৃশ্য আঁকা নেই। ঘর নেই, মুখ নেই, সময়ের উল্লেখও নেই। আছে শুধু সেই ঘোর, তার সঙ্গে আসা সত্য, আর এতদিনের সরে থাকার শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Sakra Holds",
          "bn": "সাকরা শব্দের ভেতরে কী"
        },
        "p": [
          {
            "en": "At-Tabari explains sakrat al-mawt as the severity of death and its overpowering of a person's understanding, like the sakra that comes from sleep or from drink. The comparison is about the mind: something comes over a person and covers clear thought. Al-Baghawi is close to him: it is the engulfing and the severity of death, which covers a person and overcomes his reason. Al-Qurtubi and the Muyassar use the same two words, engulfing and severity. Al-Qurtubi adds that sakra is the singular of sakarat, the form found in the hadith told further on.",
            "bn": "তাবারীর ব্যাখ্যায় সাকরাতুল মাওত হলো মৃত্যুর তীব্রতা, যা মানুষের বোধশক্তিকে কাবু করে ফেলে। ঘুম বা নেশার পানীয় থেকে যে সাকরা আসে, এ তারই মতো। তুলনাটা মনের অবস্থা নিয়ে: মানুষের উপর কিছু একটা নেমে আসে, আর পরিষ্কার চিন্তাকে ঢেকে দেয়। বাগাভীর কথাও এর কাছাকাছি: এ হলো মৃত্যুর আচ্ছন্নতা ও তীব্রতা, যা মানুষকে ঢেকে ফেলে, তার বুদ্ধির উপর প্রবল হয়ে ওঠে। কুরতুবী ও মুয়াসসারও ওই দুটি শব্দই ব্যবহার করেন, আচ্ছন্নতা আর তীব্রতা। কুরতুবী আরও জানান, সাকরা একবচন, বহুবচনে সাকারাত। সামনে যে হাদীস আসছে, সেখানে আছে এই বহুবচনটিই।"
          },
          {
            "en": "Ma'arif al-Qur'an says the phrase denotes both the agony and the daze that a dying person experiences. So one word carries hardship and a clouding of awareness together. The commentaries explain the word; none of those read here says how it will be for any particular person, how long it lasts, or what someone sitting nearby should conclude from it. In our own reading, that silence matters to anyone who has lost someone. The verse names the stupor, but it does not hand us a measure for another person's last hour, and this article does not offer one.",
            "bn": "মাআরিফুল কুরআন বলে, কথাটি দিয়ে মুমূর্ষু মানুষের কষ্ট আর ঘোর, দুটিই বোঝায়। একটি শব্দে তাই যন্ত্রণা আর চেতনার ঝাপসা হয়ে আসা একসঙ্গে ধরা আছে। তাফসীরগুলো শব্দটির অর্থ বলে। কিন্তু নির্দিষ্ট কোনো মানুষের বেলায় এটি কেমন হবে, কতক্ষণ থাকবে, কিংবা পাশে বসা মানুষ তা থেকে কী বুঝবে, এখানে পড়া কোনো তাফসীর সে কথা বলে না। আমাদের নিজেদের পাঠে, যিনি প্রিয়জন হারিয়েছেন, তাঁর জন্য এই নীরবতার দাম আছে। আয়াতটি ঘোরের নাম নেয়, কিন্তু আরেকজনের শেষ সময় মাপার কোনো মাপকাঠি আমাদের হাতে দেয় না। এ লেখাও দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Truth That Comes With It",
          "bn": "ঘোরের সঙ্গে আসা সত্য"
        },
        "p": [
          {
            "en": "Bi-l-haqq, with the truth: which truth? At-Tabari gives two ways of taking it and does not choose between them here. On the first, the stupor comes with the truth about the Hereafter, so that it becomes clear to a person, and he is sure of it and knows it. On the second, it comes with the reality of death itself. Al-Baghawi puts these in the other order: the reality of death first, and then, introduced with it is said, the truth of the Hereafter, which the person comes to see with his own eyes.",
            "bn": "বিল হাক্ক, সত্য নিয়ে। কোন সত্য? তাবারী এর দুটি ব্যাখ্যা দেন, আর এখানে কোনোটিকে বেছে নেন না। প্রথম ব্যাখ্যায় ঘোরটা আসে আখিরাতের সত্য নিয়ে। মানুষের কাছে তা তখন স্পষ্ট হয়ে যায়, সে নিশ্চিত হয়, চিনে নেয়। দ্বিতীয় ব্যাখ্যায় তা আসে স্বয়ং মৃত্যুর বাস্তবতা নিয়ে। বাগাভী ক্রমটা উল্টে দেন। তাঁর কাছে আগে মৃত্যুর বাস্তবতা। তারপর 'বলা হয়' বলে তিনি আনেন আখিরাতের সত্যের কথা, যা মানুষ তখন নিজের চোখে দেখতে পায়।"
          },
          {
            "en": "Al-Baghawi adds a third, again with it is said: it comes with what a person's affair ends in, happiness or misery. Al-Qurtubi's own explanation is that the person then sees the truth becoming manifest in what Allah had promised him and what He had warned him of. Both are there, the promise as well as the warning. He also relays a view that the truth here is death itself, so named either because it is due or because of the passing over to dar al-haqq, the abode of truth. In that last phrase, as we read it, death is a crossing, and not only an ending.",
            "bn": "বাগাভী তৃতীয় একটি মতও যোগ করেন, এবারও 'বলা হয়' বলে: তা আসে মানুষের শেষ পরিণতি নিয়ে, সৌভাগ্য হোক বা দুর্ভাগ্য। কুরতুবীর নিজের ব্যাখ্যা হলো, আল্লাহ যে ওয়াদা দিয়েছিলেন আর যে বিষয়ে সতর্ক করেছিলেন, মানুষ তখন তার সত্য প্রকাশ পেতে দেখে। দুটিই সেখানে আছে, সতর্কবাণীর সঙ্গে ওয়াদাও। তিনি আরেকটি মতও আনেন: এখানে সত্য মানে মৃত্যু নিজেই। এ নাম হয় এই কারণে যে মৃত্যু অবধারিত, নয়তো এই কারণে যে এর মধ্য দিয়ে দারুল হাক্ক, অর্থাৎ সত্যের ঘরে পাড়ি দেওয়া হয়। আমাদের পাঠে, শেষ কথাটিতে মৃত্যু শুধু সমাপ্তি নয়, পারাপারও।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty Where Doubt Had Been",
          "bn": "সন্দেহের জায়গায় নিশ্চিত জ্ঞান"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the phrase by what the stupor does: it uncovers for you, he says to the human being, the certainty that you used to doubt. As-Sa'di and the Muyassar look at another side of the same truth: it cannot be turned back, and there is no escape from it. Ma'arif al-Qur'an, citing the commentary Mazhari, comes near to joining the two: the pangs of death bring forth things that are true and real, which none can avoid.",
            "bn": "ইবন কাসীর কথাটির ব্যাখ্যা দেন ঘোরটা কী করে তা দিয়ে। মানুষকে সম্বোধন করে তিনি বলেন, যে নিশ্চিত বিষয়ে তুমি সন্দেহ করতে, এটি তোমার সামনে তা উন্মোচন করে দেয়। সা'দী ও মুয়াসসার দেখেন ওই সত্যের আরেকটি দিক: তাকে ফেরানো যায় না, তা থেকে পালানোরও পথ নেই। মাযহারী তাফসীরের বরাতে মাআরিফুল কুরআন দুটিকে প্রায় মিলিয়ে দেয়: মৃত্যুর যন্ত্রণা এমন সত্য ও বাস্তব জিনিস সামনে আনে, যা কেউ এড়াতে পারে না।"
          },
          {
            "en": "What comes, then, is not new. This is our own reflection, though the surah supports it. In 50:5 the truth had already come to people and they denied it; in 50:19 it comes again, and this time it is not up for argument. The reflection on 50:42 follows the phrase through the whole of Qaf, and the lifting of the cover belongs to 50:22. Al-Qurtubi's mention of a promise leaves a gentle thought here. For someone who trusted what Allah promised without seeing it, what arrives at the end is the truth he had been waiting for.",
            "bn": "যা আসে, তা তাহলে নতুন কিছু নয়। এ আমাদের নিজেদের ভাবনা, তবে সূরার ভেতরেই এর ভিত্তি আছে। ৫০:৫ আয়াতে সত্য আগেই মানুষের কাছে এসেছিল, তারা তা অস্বীকার করেছিল। ৫০:১৯ আয়াতে সত্য আবার আসে, এবার আর তর্কের সুযোগ থাকে না। গোটা সূরা কাফে এই শব্দটি কোথায় কোথায় এসেছে, ৫০:৪২ আয়াতের আলোচনায় তা দেখানো হয়েছে। আর পর্দা সরে যাওয়ার কথা ৫০:২২ আয়াতের। কুরতুবী যে ওয়াদার কথা তুলেছেন, তা এখানে কোমল এক ভাবনা রেখে যায়। যে মানুষ না দেখেই আল্লাহর ওয়াদায় ভরসা করেছিল, শেষে যে সত্য আসে, সে তো তারই অপেক্ষায় ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Verse Calls You",
          "bn": "আয়াতে 'তুমি' বলা হলো কাকে"
        },
        "p": [
          {
            "en": "Ibn Kathir reports that the commentators differed over the person addressed. The sound view, in his judgement, is that it is the human being as such; it is also said to be the disbeliever, and other things are said besides. At-Tabari and the Muyassar both gloss the clause with O human being. Al-Baghawi and al-Qurtubi say it is spoken to whoever the stupor of death has come to, and Ma'arif al-Qur'an says the verse apparently addresses all mankind. As-Sa'di reads it more narrowly: the stupor comes to this heedless person who denies the signs of Allah.",
            "bn": "ইবন কাসীর জানান, কাকে সম্বোধন করা হচ্ছে তা নিয়ে তাফসীরকারদের মতভেদ আছে। তাঁর বিচারে সঠিক মত হলো, সম্বোধন মানুষকে, মানুষ হিসেবেই। কাফিরের কথাও বলা হয়েছে, আরও কিছু মতও আছে। তাবারী ও মুয়াসসার দুজনেই ব্যাখ্যায় বলেন, হে মানুষ। বাগাভী ও কুরতুবীর মতে কথাটা বলা হয় তাকে, যার কাছে মৃত্যুর ঘোর এসেছে। মাআরিফুল কুরআন বলে, বাহ্যত আয়াতটি গোটা মানবজাতিকে সম্বোধন করছে। সা'দীর পাঠ আরও নির্দিষ্ট: ঘোরটা আসে এই গাফেল মানুষটির কাছে, যে আল্লাহর আয়াতগুলো অস্বীকার করে।"
          },
          {
            "en": "The difference is left here as they left it. One thing should still be said plainly. The verse describes what the text describes, a stupor that comes and a truth that comes with it, and it licenses nothing against any living person or community. Nor is it a report about anyone we have buried. On the reading Ibn Kathir calls sound, a reader who looks for the you in this verse finds himself.",
            "bn": "মতভেদটা তাঁরা যেভাবে রেখেছেন, এখানেও সেভাবেই থাকল। তবু একটা কথা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে যা এর কথায় আছে: এক ঘোর আসে, তার সঙ্গে আসে সত্য। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যাঁদের আমরা কবরে রেখে এসেছি, তাঁদের কারও সম্পর্কে এটি কোনো খবরও নয়। ইবন কাসীর যে মতকে সঠিক বলেন, তাতে আয়াতের 'তুমি'-কে খুঁজতে গিয়ে পাঠক নিজেকেই পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Daughter Beside Her Father",
          "bn": "বাবার পাশে মেয়ে"
        },
        "p": [
          {
            "en": "Several of the commentaries tell here of the last illness of Abu Bakr (RA). At-Tabari has it through Abu Wa'il, al-Qurtubi and Ma'arif al-Qur'an through Ibn al-Anbari from Masruq, and Ibn Kathir from Ibn Abi ad-Dunya by two routes. None of them gives a grading, so only the gist is told. His daughter 'A'isha (RA) was with him, and a line of poetry came to her. In most of these reports it is a line about the chest growing tight at the end of life; in the first of Ibn Kathir's it is another, about tears. Her father answered with this verse.",
            "bn": "কয়েকটি তাফসীর এখানে আবু বকর (রাঃ)-এর শেষ অসুস্থতার কথা বলে। তাবারী তা এনেছেন আবু ওয়াইলের সূত্রে। কুরতুবী ও মাআরিফুল কুরআন এনেছে ইবনুল আনবারীর মাধ্যমে, মাসরূক থেকে। ইবন কাসীর এনেছেন ইবন আবিদ দুনিয়া থেকে, দুটি সূত্রে। কেউ এর মান উল্লেখ করেননি, তাই এখানে শুধু সারকথাটুকু থাকল। মেয়ে আয়েশা (রাঃ) তাঁর কাছে ছিলেন, আর তাঁর মুখে এল কবিতার একটি পঙ্‌ক্তি। বেশির ভাগ বর্ণনায় পঙ্‌ক্তিটি জীবনের শেষে বুক সংকীর্ণ হয়ে আসা নিয়ে। ইবন কাসীরের প্রথম সূত্রে সেটি অন্য এক পঙ্‌ক্তি, চোখের পানি নিয়ে। বাবা জবাব দিলেন এই আয়াত দিয়ে।"
          },
          {
            "en": "The details vary. In one report she is sitting by his head, and he raises it and calls her my little daughter; in another he uncovers his face before he speaks. What stays the same is a daughter reaching for words and a father answering with the Qur'an. On one reading the you of this verse is a denier, yet here a man of deep faith takes it up at his own death, as something simply true. That remark is ours. Ibn Kathir only places the story after his view that the verse speaks to the human being as such.",
            "bn": "খুঁটিনাটিতে বর্ণনাগুলো আলাদা। এক বর্ণনায় মেয়ে তাঁর মাথার কাছে বসে আছেন, তিনি মাথা তুলে তাঁকে ডাকেন 'আমার ছোট্ট মেয়ে' বলে। আরেক বর্ণনায় কথা বলার আগে তিনি মুখ থেকে কাপড় সরান। যা বদলায় না তা হলো, মেয়ে কথা খুঁজছেন, আর বাবা জবাব দিচ্ছেন কুরআন দিয়ে। একটি ব্যাখ্যায় এ আয়াতের 'তুমি' একজন অস্বীকারকারী। অথচ এখানে গভীর ঈমানের একজন মানুষ নিজের মৃত্যুর সময় আয়াতটি মুখে নেন, সহজ এক সত্য হিসেবে। এ মন্তব্য আমাদের। ইবন কাসীর শুধু ঘটনাটি রেখেছেন তাঁর এই মতের পরে যে, আয়াতটি মানুষকে মানুষ হিসেবেই সম্বোধন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Said Over the Water",
          "bn": "পানির পাত্রের পাশে তাঁর কথা"
        },
        "p": [
          {
            "en": "Al-Bukhari records in his Sahih (6510), here in the published English: Narrated `Aisha: There was a leather or wood container full of water in front of Allah's Messenger (ﷺ) (at the time of his death). He would put his hand into the water and rub his face with it, saying, \"None has the right to be worshipped but Allah! No doubt, death has its stupors.\" Then he raised his hand and started saying, \"(O Allah!) with the highest companions.\" (See Qur'an 4:69) (and kept on saying it) till he expired and his hand dropped.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৬৫১০) বর্ণনা করেছেন, আয়েশা (রাঃ) বলেন: আল্লাহর রাসূল ﷺ-এর সামনে (তাঁর ইন্তেকালের সময়) চামড়া বা কাঠের পানিভর্তি একটি পাত্র ছিল। তিনি পানিতে হাত ডুবিয়ে তা দিয়ে মুখমণ্ডল মুছতেন আর বলতেন, \"আল্লাহ ছাড়া কোনো ইলাহ নেই! নিঃসন্দেহে মৃত্যুর আছে নানা ঘোর।\" তারপর তিনি হাত তুলে বলতে লাগলেন, \"(হে আল্লাহ!) সর্বোচ্চ সঙ্গীদের সাথে।\" (দেখুন কুরআন ৪:৬৯) (তিনি তা বলতেই থাকলেন,) যতক্ষণ না তাঁর ইন্তেকাল হলো আর তাঁর হাত নেমে এল।"
          },
          {
            "en": "The words in brackets are the translator's. Al-Qurtubi quotes this hadith under the verse and names al-Bukhari for it, and Ma'arif al-Qur'an brings its first part without naming a collection. The word rendered stupors is sakarat, the plural of the verse's own word. So what the verse names came to the Messenger of Allah ﷺ as well, and he spoke of it aloud, after la ilaha illa Allah. His last request, for the highest company, is taken up in the reflections on 12:101 and on 26:83 to 26:85.",
            "bn": "বন্ধনীর কথাগুলো অনুবাদকের। কুরতুবী এ আয়াতের আলোচনায় হাদীসটি উদ্ধৃত করেন, বুখারীর নামও নেন। মাআরিফুল কুরআন এর প্রথম অংশটুকু আনে, কোনো গ্রন্থের নাম ছাড়া। যে শব্দের অর্থ করা হলো ঘোর, আরবিতে তা সাকারাত, আয়াতের শব্দটিরই বহুবচন। আয়াত যার নাম নেয়, তা তাহলে আল্লাহর রাসূল ﷺ-এর কাছেও এসেছিল। তিনি মুখ ফুটে সে কথা বলেছেন, লা ইলাহা ইল্লাল্লাহ বলার পর। তাঁর শেষ চাওয়া ছিল সর্বোচ্চ সঙ্গ। সে আলোচনা আছে ১২:১০১ আয়াতে, আর ২৬:৮৩ থেকে ২৬:৮৫ আয়াতে।"
          },
          {
            "en": "Two things here may steady a grieving reader, and they are our own reading. That hour was not light even for the Messenger of Allah ﷺ, so its hardness is, by itself, no sign against anyone. And 'A'isha (RA), who tells us this, had lost him, and she did not leave the difficulty out. The report describes what he did and said. It does not say that a person who could not speak, or was too tired for words, has missed something, and no family should be left carrying that thought.",
            "bn": "এখানে দুটি জিনিস শোকাহত পাঠককে একটু স্থির করতে পারে। এ আমাদের নিজেদের পাঠ। সেই সময়টা আল্লাহর রাসূল ﷺ-এর জন্যও হালকা ছিল না। কষ্টটুকু তাই নিজে থেকে কারও বিরুদ্ধে কোনো আলামত নয়। আর আমাদের যিনি এ কথা জানাচ্ছেন, সেই আয়েশা (রাঃ) তাঁকে হারিয়েছেন, তবু কষ্টের কথাটা বাদ দেননি। বর্ণনাটি বলে তিনি কী করেছিলেন, কী বলেছিলেন। যে মানুষ কথা বলতে পারেননি, কিংবা কথা বলার শক্তি যাঁর ছিল না, তিনি কিছু হারালেন, এমন কথা এতে নেই। কোনো পরিবারকে যেন সেই ভাবনা বয়ে বেড়াতে না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Shying From Slippery Ground",
          "bn": "পিছল মাটি দেখে সরে যাওয়া"
        },
        "p": [
          {
            "en": "Tahid comes from hayd, and al-Baghawi says its root sense is leaning: a person says hidtu of a thing when he has leaned away from it. He relays two glosses, al-Hasan's, you flee, and Ibn 'Abbas's (RA), you dislike. At-Tabari has fleeing from it and slipping aside from it; as-Sa'di has hanging back and drawing away. Al-Qurtubi ends with a line of the poet Tarafa, about shying as a camel shies from slippery ground. The words run from a quiet dislike to open flight, and most of us know the steps between.",
            "bn": "তাহীদ এসেছে হাইদ থেকে। বাগাভী বলেন, এর মূল অর্থ হেলে যাওয়া। কোনো কিছু থেকে কেউ হেলে সরে গেলে সে বলে, হিদতু। তিনি দুটি ব্যাখ্যা উদ্ধৃত করেন। হাসান বলেন, তুমি পালাও। ইবন আব্বাস (রাঃ) বলেন, তুমি অপছন্দ করো। তাবারীর ভাষায় তা থেকে পালানো, পাশ কাটিয়ে যাওয়া। সা'দীর ভাষায় পিছিয়ে থাকা, গুটিয়ে যাওয়া। কুরতুবী শেষ করেন কবি তারাফার একটি পঙ্‌ক্তি দিয়ে, উট যেভাবে পিছল মাটি দেখে সরে যায় সেভাবে সরে যাওয়ার কথা। শব্দগুলো নীরব অপছন্দ থেকে খোলাখুলি পালানো পর্যন্ত ছড়ানো। মাঝের ধাপগুলো আমাদের অনেকেরই চেনা।"
          },
          {
            "en": "The small word ma can be read in two ways, and Ibn Kathir records both. It may mean that which: what you used to turn from, keep far from and flee has come down on you and settled in your courtyard. Or it may be a negation: that is something you had no power to flee or turn aside from. His own first gloss on the clause follows the first reading, and at-Tabari words it that way too: this stupor is the thing you used to flee from.",
            "bn": "ছোট্ট 'মা' শব্দটি দুভাবে পড়া যায়, ইবন কাসীর দুটিই উল্লেখ করেন। এর অর্থ হতে পারে 'যা': যা থেকে তুমি সরে থাকতে, দূরে থাকতে, পালাতে, তা তোমার উপর নেমে এসেছে, তোমার উঠানে এসে থেমেছে। আবার এটি না-বোধকও হতে পারে: এ এমন জিনিস, যা থেকে পালানোর বা সরে যাওয়ার সাধ্য তোমার ছিল না। বাক্যটির যে ব্যাখ্যা তিনি নিজে শুরুতে দিয়েছেন, তা প্রথম পাঠ অনুযায়ী। তাবারীর কথাও সেরকম: এই ঘোরই সেই জিনিস, যা থেকে তুমি পালাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear That Is No Sin",
          "bn": "যে ভয় গুনাহ নয়"
        },
        "p": [
          {
            "en": "Is the verse, then, a rebuke for being afraid? Ma'arif al-Qur'an answers gently. Every person, it says, is naturally afraid of the thought of death; life is dear to him, and so he makes plans to get away from it. From the point of view of the Shari'ah this is not wrong, nor a sin. But death is inevitable, and the purport of the verse is that this wish will not be completely fulfilled. What Ma'arif says about stepping away from ordinary dangers is told in the reflection on 62:8.",
            "bn": "তাহলে ভয় পাওয়ার জন্যই কি এ আয়াতের তিরস্কার? মাআরিফুল কুরআনের জবাব কোমল। তার কথায়, মৃত্যুর চিন্তায় ভয় পাওয়া প্রত্যেক মানুষের স্বভাব। জীবন তার কাছে প্রিয়, তাই মৃত্যু থেকে দূরে থাকার নানা উপায় সে খোঁজে। শরিয়তের দৃষ্টিতে এটা অন্যায় নয়, গুনাহও নয়। কিন্তু মৃত্যু অনিবার্য। আয়াতের বক্তব্য এটুকুই যে, মানুষের এই ইচ্ছা পুরোপুরি পূরণ হবে না। সাধারণ বিপদ থেকে সরে দাঁড়ানো নিয়ে মাআরিফুল কুরআন যা বলে, তা আছে ৬২:৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The rest is our own reflection. On this reading a frightened heart is not being scolded, and neither is anyone who wanted one more year with someone they loved. What the verse takes away is only the idea that looking elsewhere will keep the hour from coming. To hear this while there is time is a kindness: a debt can be returned, a quarrel ended, a prayer taken up again. And for those who went before us in faith, the Qur'an gives words we can still say, in 59:10: our Lord, forgive us and our brothers who preceded us in faith.",
            "bn": "বাকি কথাটুকু আমাদের নিজেদের ভাবনা। এ ব্যাখ্যায় ভয় পাওয়া মনকে বকা হচ্ছে না। প্রিয় মানুষটির সঙ্গে যিনি আর একটি বছর চেয়েছিলেন, তাঁকেও নয়। আয়াতটি শুধু একটা ধারণা সরিয়ে দেয়: অন্যদিকে তাকিয়ে থাকলে সেই সময় আর আসবে না। হাতে সময় থাকতে এ কথা শুনতে পাওয়াও এক দয়া। ঋণ ফেরত দেওয়া যায়, ঝগড়া মিটিয়ে ফেলা যায়, ছেড়ে দেওয়া নামাজ আবার ধরা যায়। আর ঈমান নিয়ে যাঁরা আমাদের আগে চলে গেছেন, তাঁদের জন্য কুরআন এমন কথা শিখিয়েছে, যা আমরা আজও বলতে পারি, ৫৯:১০ আয়াতে: হে আমাদের রব, আমাদের ক্ষমা করুন, আর আমাদের সেই ভাইদেরও, যাঁরা ঈমানে আমাদের আগে গেছেন।"
          }
        ]
      }
    ]
  },
  "50:20": {
    "sections": [
      {
        "h": {
          "en": "From the Deathbed to the Horn",
          "bn": "মৃত্যুশয্যা থেকে শিঙ্গা পর্যন্ত"
        },
        "p": [
          {
            "en": "Surah Qaf moves fast here. In 50:19 the stupor of death arrives with the truth, and the one dying is told: that is what you used to turn away from. The abridged English Ibn Kathir explains the clause as the end a person tried to escape, which has now come, leaving neither shelter nor refuge from it. Then, without a word about burial or the years in between, 50:20 opens: wa-nufikha fi s-sur, and the Horn is blown. One verse closes a single life; the next opens the Day for everyone.",
            "bn": "সূরা কাফ এখানে খুব দ্রুত এগোয়। ৫০:১৯ আয়াতে মৃত্যুর যন্ত্রণা সত্য নিয়ে হাজির হয়, আর মৃত্যুপথযাত্রীকে বলা হয়: এ-ই তো সেই জিনিস, যা থেকে তুমি সরে থাকতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর ব্যাখ্যা দেয় এভাবে: যে পরিণতি থেকে মানুষ পালাতে চেয়েছিল, তা এসে গেছে, এখন আর কোনো আশ্রয় নেই, লুকানোর জায়গাও নেই। এরপর দাফন বা মাঝের বছরগুলোর কোনো কথা না বলেই ৫০:২০ শুরু হয়: ওয়া নুফিখা ফিস সূর, আর শিঙ্গায় ফুঁ দেওয়া হবে। এক আয়াতে একজন মানুষের জীবন শেষ হয়, পরের আয়াতে সবার জন্য সেই দিন শুরু হয়।"
          },
          {
            "en": "The same English edition sets these verses under one heading that names the stupor of death, the blast of the Trumpet and the Day of Gathering together, and the joining is worth noticing. Death comes to each person on a separate day, in a separate room. The blowing is one event, and it gathers all those separate endings into a single appointment. The verse itself is only six words in Arabic, split by a pause mark into two short sentences: the first reports an event, and the second tells the listener what that event means.",
            "bn": "ইবন কাসীরের ওই ইংরেজি সংস্করণ এ আয়াতগুলোকে একটিমাত্র শিরোনামের নিচে রাখে, যেখানে মৃত্যুর যন্ত্রণা, শিঙ্গার ফুঁ আর সমবেত হওয়ার দিন একসঙ্গে উল্লেখ আছে। এই জোড়া দেওয়াটা খেয়াল করার মতো। মৃত্যু প্রত্যেকের কাছে আসে আলাদা দিনে, আলাদা ঘরে। ফুঁ কিন্তু একটিই ঘটনা, আর সেই আলাদা আলাদা সমাপ্তিকে তা এক জায়গায় এনে মেলায়। আরবিতে আয়াতটি মাত্র ৬ শব্দের। মাঝখানে থামার চিহ্ন দিয়ে তা দুটি ছোট বাক্যে ভাগ হয়েছে। প্রথম বাক্য একটি ঘটনার খবর দেয়, দ্বিতীয় বাক্য শ্রোতাকে জানিয়ে দেয় সেই ঘটনার মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Horn in the Sources",
          "bn": "তাফসীরের ভাষায় শিঙ্গা"
        },
        "p": [
          {
            "en": "The verb nufikha is passive and comes in the past form, though the English renders it as something that will happen. The verse does not say who blows; it says only that the blowing takes place. For as-sur, the Muyassar gives a one-word gloss, al-qarn, the horn, which is the sense the translations here carry. At-Tabari does not explain the word again on this verse. He says he has already set out the meaning of as-sur and how it is blown, with the views of those who differed and the one he holds most correct, so he need not repeat it.",
            "bn": "নুফিখা ক্রিয়াটি কর্মবাচ্যে, আর আরবিতে তা অতীত কালের রূপে এসেছে, যদিও ইংরেজি অনুবাদ একে ভবিষ্যতের ঘটনা হিসেবে লিখেছে। কে ফুঁ দেবে, আয়াত তা বলে না। শুধু জানায়, ফুঁ দেওয়া হবে। আস-সূর শব্দের ব্যাখ্যায় মুয়াসসার একটিমাত্র শব্দ দেয়: আল-কারন, অর্থাৎ শিঙ্গা। এখানকার অনুবাদগুলোও এ অর্থই ধরেছে। তাবারী এ আয়াতে শব্দটির ব্যাখ্যা আর দেন না। তিনি বলেন, সূর কী এবং তাতে কীভাবে ফুঁ দেওয়া হবে, সে বিষয়ে মতভেদকারীদের মত আর তাঁর কাছে সবচেয়ে সঠিক মতটি তিনি আগেই বলে এসেছেন। তাই এখানে আবার বলার দরকার নেই।"
          },
          {
            "en": "Al-Qurtubi does the same, noting that the discussion of the blowing has already been given in full. Ibn Kathir also refers back: his discussion of the report about the blowing in the Horn, the terror, the swoon and the raising has come before, and that, he adds, is the Day of Resurrection. This article stays inside what was consulted for this verse, so it does not supply those earlier discussions from memory. The Horn belongs to the unseen. What the sources say about it here is short, and the article keeps it short.",
            "bn": "কুরতুবীও একই কাজ করেন। তিনি জানান, শিঙ্গায় ফুঁ দেওয়ার আলোচনা আগেই পূর্ণাঙ্গভাবে হয়ে গেছে। ইবন কাসীরও পেছনের দিকে ইঙ্গিত করেন। শিঙ্গায় ফুঁ, আতঙ্ক, বেহুঁশ হয়ে পড়া আর পুনরুত্থান নিয়ে বর্ণনার আলোচনা আগেই এসেছে, আর তিনি যোগ করেন, সেটাই কিয়ামতের দিন। এই লেখা কেবল এ আয়াতের জন্য সংগ্রহ করা তাফসীরের ভেতরেই থাকে, তাই আগের সেই আলোচনাগুলো স্মৃতি থেকে জুড়ে দেয় না। শিঙ্গা গায়েবের বিষয়। তাফসীরগুলো এখানে এ নিয়ে অল্প কথা বলেছে, এ লেখাও তা অল্পই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Blowing Is Meant",
          "bn": "এটি কোন ফুঁ"
        },
        "p": [
          {
            "en": "Three of the commentaries consulted for this verse say plainly which blowing is meant. The Muyassar calls it nafkhat al-ba'th ath-thaniya, the second blowing, the blowing of resurrection. Al-Qurtubi says it is an-nafkha al-akhira lil-ba'th, the last blowing, for the raising. Al-Baghawi says simply that it means nafkhat al-ba'th, the blowing of resurrection. Their words differ a little, second in one and last in another, but all three tie this blowing to the raising of the dead.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরের তিনটি স্পষ্ট করে বলে দেয় এটি কোন ফুঁ। মুয়াসসার একে বলে নাফখাতুল বা'সিস সানিয়া: দ্বিতীয় ফুঁ, পুনরুত্থানের ফুঁ। কুরতুবী বলেন, এটি আন-নাফখাতুল আখিরা লিল-বা'স: শেষ ফুঁ, যা মানুষকে জীবিত করে তোলার জন্য। বাগাভী সংক্ষেপে বলেন, এর অর্থ নাফখাতুল বা'স, পুনরুত্থানের ফুঁ। তাঁদের শব্দে সামান্য তফাত আছে। একজন বলেন দ্বিতীয়, আরেকজন বলেন শেষ। কিন্তু তিনজনই এই ফুঁকে মৃতদের জীবিত হয়ে ওঠার সঙ্গে যুক্ত করেন।"
          },
          {
            "en": "None of the texts consulted for this verse identifies it as the first blowing. At-Tabari and Ibn Kathir give no number here at all, since both send the reader back to their earlier discussions, and as-Sa'di moves straight to the meaning of the Day. So on the question a reader might bring, which blast this is, the commentators who answer agree, and those who do not answer leave it open rather than contradict them. There is no dispute here for this article to record, and none has been invented to fill the space.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরই একে প্রথম ফুঁ বলে চিহ্নিত করেনি। তাবারী ও ইবন কাসীর এখানে কোনো সংখ্যাই বলেন না, কারণ দুজনেই পাঠককে তাঁদের আগের আলোচনার দিকে পাঠিয়ে দেন। সা'দী সরাসরি চলে যান দিনটির অর্থে। তাই পাঠকের মনে যে প্রশ্ন আসতে পারে, এটি কোন ফুঁ, সে প্রশ্নের যাঁরা জবাব দিয়েছেন তাঁরা একমত। যাঁরা জবাব দেননি, তাঁরা বিষয়টি খোলা রেখেছেন, বিরোধিতা করেননি। এখানে লিপিবদ্ধ করার মতো কোনো মতভেদ নেই, আর জায়গা ভরাতে কোনো মতভেদ বানানোও হয়নি।"
          },
          {
            "en": "Ibn Kathir's brief reference does name, alongside the blowing, al-faza', the terror, as-sa'q, the swoon, and al-ba'th, the raising, and he adds that this is the Day of Resurrection. The article reports those words as he gives them and goes no further, since the details sit in a discussion he wrote elsewhere, which was not consulted here. Read beside 50:19, the verse makes its point without them: after each private death comes a shared raising, and nobody is left out of it.",
            "bn": "তবে ইবন কাসীরের সংক্ষিপ্ত ইঙ্গিতে শিঙ্গার ফুঁ-এর সঙ্গে আরও তিনটি শব্দ আছে: আল-ফাযা', অর্থাৎ আতঙ্ক; আস-সা'ক, অর্থাৎ বেহুঁশ হয়ে পড়া; আর আল-বা'স, অর্থাৎ পুনরুত্থান। সঙ্গে তিনি যোগ করেন, সেটাই কিয়ামতের দিন। এ লেখা শব্দগুলো তিনি যেভাবে দিয়েছেন সেভাবেই জানাচ্ছে, এর বেশি এগোচ্ছে না। কারণ বিস্তারিত আছে তাঁর অন্য জায়গার আলোচনায়, যা এখানে সংগ্রহ করা হয়নি। ৫০:১৯ আয়াতের পাশে রেখে পড়লে বিস্তারিত ছাড়াই আয়াতের কথাটা স্পষ্ট হয়। প্রত্যেকের একান্ত মৃত্যুর পর আসে সবার একসঙ্গে জীবিত হওয়া, আর তা থেকে কেউ বাদ পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Already Given",
          "bn": "আগেই দেওয়া হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "The second sentence, dhalika yawmu l-wa'id, names the day. At-Tabari explains it this way: this day on which the blowing happens is the Day of the threat, the threat Allah made to the disbelievers that He would punish them on it. Al-Qurtubi gives almost the same words, and al-Baghawi repeats them as well. For these three, wa'id is a warning that was spoken beforehand, and the day the verse names is the day on which that spoken warning is carried out.",
            "bn": "দ্বিতীয় বাক্য, যালিকা ইয়াওমুল ওয়াঈদ, দিনটির নাম জানিয়ে দেয়। তাবারী এর ব্যাখ্যা করেন এভাবে: যে দিনে ফুঁ দেওয়া হবে, সেটাই হুঁশিয়ারির দিন। আল্লাহ কাফিরদের হুঁশিয়ার করেছিলেন যে সেদিন তিনি তাদের শাস্তি দেবেন। কুরতুবী প্রায় একই কথা বলেন, বাগাভীও তা-ই পুনরাবৃত্তি করেন। এই তিনজনের কাছে ওয়াঈদ মানে আগেই মুখে উচ্চারিত এক সতর্কবাণী। আর আয়াত যে দিনের নাম নিচ্ছে, তা সেই দিন, যেদিন উচ্চারিত সেই সতর্কবাণী কার্যকর হয়।"
          },
          {
            "en": "Al-Baghawi then adds a line from Muqatil: by al-wa'id is meant the punishment, that is, the day on which the threat comes to pass. The Muyassar reads it the same way: that blowing is on the day the threat with which Allah threatened the disbelievers takes place. The word shifts slightly here. In at-Tabari's gloss it is the warning as spoken; in Muqatil's it is the punishment itself, the thing the warning was about. Both readings arrive at the same day, but they let the reader hear the word from two sides.",
            "bn": "বাগাভী এরপর মুকাতিলের একটি কথা যোগ করেন: আল-ওয়াঈদ বলে বোঝানো হয়েছে শাস্তি, অর্থাৎ যে দিনে হুঁশিয়ারি বাস্তবে ঘটে। মুয়াসসারও একইভাবে পড়ে: ওই ফুঁ সেই দিনে, যেদিন আল্লাহ কাফিরদের যে হুঁশিয়ারি দিয়েছিলেন তা ঘটে যায়। এখানে শব্দটির অর্থ একটু সরে যায়। তাবারীর ব্যাখ্যায় এটি উচ্চারিত সতর্কবাণী। মুকাতিলের ব্যাখ্যায় এটি খোদ শাস্তি, যে বিষয়ে সতর্ক করা হয়েছিল। দুই পাঠই একই দিনে গিয়ে পৌঁছায়, তবে পাঠক শব্দটিকে দুই দিক থেকে শুনতে পান।"
          },
          {
            "en": "The English translation printed with the verse, the Day of [carrying out] the threat, brackets the same idea, and the Bengali translation adds that it is the day people were warned about. So the word is not a vague mood of dread. In every gloss above it points back to something said clearly and in advance, by the One who will carry it out. A blow that falls without notice would be a different thing altogether. This one, as the commentators describe it, was announced long before it arrives.",
            "bn": "আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদ বন্ধনীর ভেতরে একই কথা যোগ করেছে: হুঁশিয়ারি কার্যকর করার দিন। বাংলা অনুবাদও যোগ করেছে, এ সেই দিন যে সম্পর্কে মানুষকে সতর্ক করা হয়েছিল। তাই শব্দটি কোনো অস্পষ্ট ভয়ের আবহ নয়। ওপরের প্রতিটি ব্যাখ্যায় তা ফিরে যায় এমন এক কথার দিকে, যা স্পষ্ট করে আগেভাগে বলা হয়েছিল, আর বলেছেন তিনিই, যিনি তা কার্যকর করবেন। কোনো খবর না দিয়ে হঠাৎ নেমে আসা আঘাত হতো সম্পূর্ণ আলাদা জিনিস। তাফসীরকারদের বর্ণনায় এই দিনটির ঘোষণা এসেছে তা আসার অনেক আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Threat and Promise on One Day",
          "bn": "এক দিনে হুঁশিয়ারি ও প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "As-Sa'di explains the day differently in one respect. He says it is the day on which what Allah threatened the wrongdoers with, of punishment, reaches them, and what He promised the believers, of reward, reaches them too. His sentence sets two verbs from the same root side by side: aw'adahum for the threat to the wrongdoers and wa'adahum for the promise to the believers. The word in the verse is the first of these, but in his gloss the one day settles both accounts at once.",
            "bn": "একটি দিক থেকে সা'দী দিনটির ব্যাখ্যা দেন ভিন্নভাবে। তিনি বলেন, এ সেই দিন, যেদিন আল্লাহ জালিমদের যে শাস্তির হুঁশিয়ারি দিয়েছিলেন তা তাদের কাছে পৌঁছে যায়। আর মুমিনদের যে পুরস্কারের প্রতিশ্রুতি দিয়েছিলেন, তাও তাদের কাছে পৌঁছে যায়। তাঁর বাক্যে একই ধাতুর দুটি ক্রিয়া পাশাপাশি বসেছে: জালিমদের জন্য হুঁশিয়ারি বোঝাতে আও'আদাহুম, আর মুমিনদের জন্য প্রতিশ্রুতি বোঝাতে ওয়া'আদাহুম। আয়াতের শব্দটি প্রথমটির, তবু তাঁর ব্যাখ্যায় এক দিনেই দুই হিসাব মিটে যায়।"
          },
          {
            "en": "This is a difference of emphasis, not a contradiction. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar keep to the word wa'id and name its addressees, the disbelievers; as-Sa'di speaks of the wrongdoers and sets the believers' reward beside it. The article takes no side between them. One caution belongs here. The verse names no group, and when commentators name the addressees of a threat, they speak only of what they name. That licenses nothing against any living person or community, and it makes no reader a judge of who belongs where.",
            "bn": "এটা জোর দেওয়ার পার্থক্য, পরস্পরবিরোধিতা নয়। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার ওয়াঈদ শব্দেই থাকেন এবং কাদের উদ্দেশে হুঁশিয়ারি, তা বলেন: কাফিররা। সা'দী বলেন জালিমদের কথা, আর তার পাশে রাখেন মুমিনদের পুরস্কার। এ লেখা তাঁদের কারও পক্ষ নিচ্ছে না। তবে এখানে একটা সতর্কতা জরুরি। আয়াত কোনো দলের নাম নেয়নি। তাফসীরকারেরা যখন বলেন হুঁশিয়ারি কাদের উদ্দেশে, তখন তাঁরা আয়াত যা বর্ণনা করে তা-ই বর্ণনা করেন। এতে আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুই করার অনুমতি মেলে না। কোনো পাঠকও এতে বিচারক হয়ে যান না যে কে কোন দলে, তা ঠিক করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Runs Through Qaf",
          "bn": "সূরা কাফ জুড়ে একটি শব্দ"
        },
        "p": [
          {
            "en": "The word wa'id is not isolated in this surah. In 50:14, after naming peoples who denied their messengers, the verse ends fa-haqqa wa'id: so My threat was justly fulfilled. Here in 50:20 it is yawmu l-wa'id, the Day of the threat. In 50:28 Allah says: do not dispute before Me, when I had already sent the threat on ahead to you. And the surah closes in 50:45 with a command to the Prophet ﷺ: so remind, by the Qur'an, whoever fears My threat.",
            "bn": "এ সূরায় ওয়াঈদ শব্দটি একা নয়। ৫০:১৪ আয়াতে রাসূলদের অস্বীকারকারী জাতিগুলোর নাম বলার পর আয়াত শেষ হয় ফাহাক্কা ওয়াঈদ দিয়ে: ফলে আমার হুঁশিয়ারি যথার্থভাবে সত্য হলো। এখানে ৫০:২০ আয়াতে তা ইয়াওমুল ওয়াঈদ, হুঁশিয়ারির দিন। ৫০:২৮ আয়াতে আল্লাহ বলেন: আমার সামনে বিবাদ কোরো না, আমি তো আগেই তোমাদের কাছে হুঁশিয়ারি পাঠিয়ে দিয়েছিলাম। আর ৫০:৪৫ আয়াতে সূরা শেষ হয় নবী ﷺ-কে দেওয়া এক নির্দেশে: যে আমার হুঁশিয়ারিকে ভয় করে, তাকে কুরআন দিয়ে উপদেশ দিন।"
          },
          {
            "en": "Read together, these four verses trace one line: a threat fulfilled on past peoples, a day on which it falls, a reminder that it was sent ahead of time, and a command to remind with the Qur'an those who fear it. This is the article's own observation from the surah's text, not a reading drawn from the commentators. The peoples of 50:14 are spoken of only as the text speaks of them, and that verse, like this one, licenses no judgement on any living person. The warning is addressed to whoever is listening now.",
            "bn": "চারটি আয়াত পাশাপাশি পড়লে একটা ধারা চোখে পড়ে। অতীতের জাতিগুলোর উপর হুঁশিয়ারি সত্য হয়েছে। একটা দিন আছে, যেদিন তা নেমে আসে। মনে করিয়ে দেওয়া হয়েছে যে হুঁশিয়ারি আগেভাগেই পাঠানো হয়েছিল। আর নির্দেশ এসেছে, যারা তা ভয় করে তাদের কুরআন দিয়ে উপদেশ দিতে। এটা সূরার আয়াত থেকে এ লেখার নিজের পর্যবেক্ষণ, তাফসীরকারদের কাছ থেকে নেওয়া ব্যাখ্যা নয়। ৫০:১৪ আয়াতের জাতিগুলোর কথা এখানে ততটুকুই, যতটুকু আয়াত বলে। ওই আয়াতও, এই আয়াতও, আজকের কোনো জীবিত মানুষের উপর রায় দেওয়ার অনুমতি দেয় না। সতর্কবাণীটি তাঁর জন্য, যিনি এখন শুনছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Can I Be at Ease",
          "bn": "কীভাবে নিশ্চিন্ত থাকি"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one narration to this verse. In his Arabic, the Messenger of Allah ﷺ asks how he could feel at ease while the bearer of the Horn has already taken it to his lips, bowed his forehead and waits to be given leave. Asked what they should say, he tells them to say hasbuna Allahu wa ni'ma l-wakil, and the people say it. His Arabic names no collection; the abridged English edition cites Tuhfat al-Ahwadhi, a commentary on at-Tirmidhi's Jami'.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে একটি বর্ণনা যুক্ত করেন। তাঁর আরবি পাঠে রাসূলুল্লাহ ﷺ জিজ্ঞেস করেন, আমি কীভাবে নিশ্চিন্তে থাকি, যখন শিঙ্গাওয়ালা শিঙ্গা মুখে তুলে নিয়েছে, কপাল ঝুঁকিয়ে দিয়েছে আর অনুমতির অপেক্ষা করছে? সাহাবীরা জানতে চাইলেন তাঁরা কী বলবেন। তিনি বললেন, বলো: হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল। আর লোকেরা তা-ই বলল। ইবন কাসীরের আরবি পাঠে কোনো হাদিসগ্রন্থের নাম নেই। সংক্ষিপ্ত ইংরেজি সংস্করণ তুহফাতুল আহওয়াযীর বরাত দেয়, যা তিরমিযীর জামি'র একটি ব্যাখ্যাগ্রন্থ।"
          },
          {
            "en": "At-Tirmidhi records it (3243) from Abu Sa'id al-Khudri (RA). In full: the Messenger of Allah ﷺ said, How can I be at ease, when the bearer of the Horn has taken the Horn to his lips, bowed his forehead and inclined his ear, waiting to be commanded to blow, so that he blows? The Muslims said: Then what should we say, O Messenger of Allah? He said: Say, Allah is sufficient for us, and how excellent a Guardian He is; we have put our trust in Allah, our Lord. At-Tirmidhi grades it hasan.",
            "bn": "তিরমিযী ৩২৪৩ নম্বরে আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনাটি এনেছেন। পুরোটা এই: রাসূলুল্লাহ ﷺ বললেন, আমি কীভাবে নিশ্চিন্তে থাকি, যখন শিঙ্গাওয়ালা শিঙ্গা ঠোঁটে তুলে নিয়েছে, কপাল ঝুঁকিয়ে দিয়েছে আর কান পেতে রেখেছে, অপেক্ষা করছে কখন ফুঁ দেওয়ার হুকুম আসবে আর সে ফুঁ দেবে? মুসলিমরা বললেন, তাহলে আমরা কী বলব, হে আল্লাহর রাসূল? তিনি বললেন, বলো: আল্লাহই আমাদের জন্য যথেষ্ট, আর তিনি কত উত্তম কর্মবিধায়ক। আমরা আমাদের রব আল্লাহর উপর ভরসা করেছি। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "He records it again at 2431 through another line of narrators from Abu Sa'id, and grades it hasan too; there the narrator adds that the matter seemed to weigh heavily on the Companions. Two things in the narration bear on this verse. The Prophet ﷺ speaks of the bearer of the Horn as already in position, close enough to take away his ease. And he does not leave his Companions holding the weight. He gives them words of reliance, so that fear is handed over to Allah rather than dismissed or allowed to paralyse.",
            "bn": "তিরমিযী ২৪৩১ নম্বরে আবু সাঈদ (রাঃ) থেকে আরেকটি সনদে হাদিসটি আবার এনেছেন, আর সেটিকেও হাসান বলেছেন। সেখানে বর্ণনাকারী যোগ করেন, কথাটা সাহাবীদের কাছে খুব ভারী মনে হয়েছিল। এ আয়াত বোঝার জন্য বর্ণনাটির দুটি দিক গুরুত্বপূর্ণ। নবী ﷺ শিঙ্গাওয়ালার কথা বলেন এমনভাবে, যেন সে প্রস্তুত হয়েই আছে, আর সেই কথাই তাঁর নিশ্চিন্ত থাকা কেড়ে নেয়। আবার তিনি সাহাবীদের সেই ভার নিয়ে একা ফেলে রাখেন না। তাঁদের হাতে তুলে দেন ভরসার কিছু কথা। ভয়কে উড়িয়ে দেওয়া নয়, ভয়ে অবশ হয়ে পড়াও নয়, বরং ভয়টা আল্লাহর হাতে সঁপে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Horn Sounds",
          "bn": "ফুঁ দেওয়ার আগের সময়টুকু"
        },
        "p": [
          {
            "en": "The verses that follow move on to the gathering itself, and they are a subject of their own. This verse stops at the threshold: the blowing, and the name of the day. That is enough to work with. A warning given in advance is still useful to anyone it reaches, because it can still be acted on. Every reader of 50:20 stands on the near side of that blowing, with the notice already delivered and the time to answer it not yet over.",
            "bn": "পরের আয়াতগুলো চলে যায় সমবেত হওয়ার দৃশ্যে, সেগুলো আলাদা আলোচনার বিষয়। এ আয়াত থেমে থাকে দোরগোড়ায়: শিঙ্গার ফুঁ আর দিনটির নাম। কাজ করার জন্য এটুকুই যথেষ্ট। আগেভাগে দেওয়া সতর্কবাণী যার কাছে পৌঁছায়, তার কাজে লাগে, কারণ তখনো তা মেনে চলার সুযোগ থাকে। ৫০:২০ আয়াতের প্রত্যেক পাঠক এখনো সেই ফুঁয়ের আগের সময়ে দাঁড়িয়ে আছেন। খবর হাতে পৌঁছে গেছে, আর জবাব দেওয়ার সময় এখনো ফুরোয়নি।"
          },
          {
            "en": "So the verse asks for a response that is neither numbness nor despair. Numbness hears the word wa'id so often that it stops meaning anything. Despair hears it and stops acting. The narration Ibn Kathir attaches points between them: let the day weigh on you, then say hasbuna Allahu wa ni'ma l-wakil and do the next right thing. Repair a wrong, return what is owed, pray the prayer you were putting off. The Horn has not yet been blown, and that is the whole of the opportunity.",
            "bn": "তাই আয়াতটি এমন সাড়া চায়, যা অসাড়তাও নয়, হতাশাও নয়। অসাড় মন ওয়াঈদ শব্দটা এত বেশি শোনে যে শেষে তার আর কোনো মানে থাকে না। হতাশ মন শুনেই হাত গুটিয়ে নেয়। ইবন কাসীর যে বর্ণনাটি যুক্ত করেছেন, তা দেখায় এ দুয়ের মাঝের পথ। দিনটির ভার মনে অনুভব করুন, তারপর বলুন হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল, আর এরপর যে ভালো কাজটি সামনে, তা করুন। কোনো অন্যায় শুধরে নিন, কারও পাওনা ফিরিয়ে দিন, যে নামাজ পিছিয়ে রাখছিলেন তা আদায় করুন। শিঙ্গায় এখনো ফুঁ দেওয়া হয়নি, আর এটাই আমাদের হাতে থাকা পুরো সুযোগ।"
          }
        ]
      }
    ]
  },
  "50:21": {
    "sections": [
      {
        "h": {
          "en": "Death Came, Now They Come",
          "bn": "আগে এল মৃত্যু, এবার মানুষ"
        },
        "p": [
          {
            "en": "Wa-ja'at kullu nafsin ma'aha sa'iqun wa shahid: and every soul will come, with it a driver and a witness. The verse has six Arabic words. In 50:20 the Horn is blown and the Day of the threat is named; here the people of that Day begin to arrive. At-Tabari sets the coming on the day the Horn is blown, and says to whom: every soul comes to its Lord. The verse before announces a Day. This one shows someone arriving on it, and not arriving unaccompanied.",
            "bn": "ওয়া জাআত কুল্লু নাফসিম মাআহা সাইকুওঁ ওয়া শাহীদ: প্রত্যেক প্রাণ আসবে, তার সঙ্গে থাকবে একজন চালক ও একজন সাক্ষী। আরবীতে শব্দ ছয়টি। ৫০:২০ আয়াতে শিঙায় ফুঁ দেওয়া হলো, শাস্তির ওয়াদার দিনটির নামও বলা হলো। এখানে সেই দিনের মানুষেরা আসতে শুরু করেছে। তাবারী বলেন, এ আগমন শিঙায় ফুঁ দেওয়ার দিনে, আর প্রত্যেক প্রাণ আসবে তার রবের কাছে। আগের আয়াত একটা দিনের ঘোষণা দিয়েছিল। এ আয়াতে দেখা যায়, সেদিন কেউ একজন এসে পৌঁছাচ্ছে, আর সে সঙ্গীহীন নয়।"
          },
          {
            "en": "The surah has used this verb before. In 50:19 it is death that comes: wa-ja'at sakratu l-mawt, and the stupor of death comes. Two verses later the same wa-ja'at opens the sentence, and the one who comes is the soul itself. None of the commentaries read here draws the two together, so the link is our own. In 50:19 a person is told of what he used to turn away from, and it reached him all the same. In 50:21 nothing more is on its way to him. He is the one on the way.",
            "bn": "এ ক্রিয়াটি সূরায় আগেও এসেছে। ৫০:১৯ আয়াতে আসে মৃত্যু: ওয়া জাআত সাকরাতুল মাওত, মৃত্যুর ঘোর এসে পড়ল। দুই আয়াত পরে সেই একই ওয়া জাআত দিয়ে কথা শুরু হয়, তবে এবার যে আসে সে মানুষ নিজে। এখানে পড়া কোনো তাফসীর দুটিকে এভাবে পাশাপাশি রাখেনি, মিলটা আমাদের নিজেদের চোখে পড়া। ৫০:১৯ আয়াতে মানুষকে বলা হয় সেই জিনিসের কথা, যা থেকে সে সরে থাকতে চাইত। তবু তা তার কাছে পৌঁছে গেছে। ৫০:২১ আয়াতে তার দিকে আর কিছু এগিয়ে আসছে না। এখন পথে আছে সে নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Who Walks Behind",
          "bn": "যে চলে পেছন থেকে"
        },
        "p": [
          {
            "en": "Who is a sa'iq? Ma'arif al-Qur'an explains the word from ordinary life: a driver is whoever stays behind a herd of animals, or behind a group of people, and drives them to a particular place. So the picture is not of a guide in front, whom a traveller may follow slowly or lose sight of. As-Sa'di draws out what this means for whoever is being driven. The driver takes the soul to the standing place of the Resurrection, he says, and it is not possible for it to hang back.",
            "bn": "সাইক কাকে বলে? মাআরিফুল কুরআন শব্দটি বোঝায় চেনা জীবন থেকে: যে লোক পশুর পাল বা একদল মানুষের পেছনে থেকে তাদের নির্দিষ্ট জায়গার দিকে হাঁকিয়ে নিয়ে যায়, সে-ই সাইক। তাহলে ছবিটা সামনে চলা কোনো পথপ্রদর্শকের নয়, যার পেছনে ধীরে হাঁটা যায়, কিংবা যাকে হারিয়েও ফেলা যায়। যাকে হাঁকানো হচ্ছে তার জন্য এর মানে কী, সা'দী তা খুলে বলেন। চালক তাকে কিয়ামতের দাঁড়ানোর জায়গায় নিয়ে যাবে, সেখান থেকে পিছিয়ে থাকা তার পক্ষে সম্ভব হবে না।"
          },
          {
            "en": "Driven to where? The glosses name the destination in different ways. At-Tabari says to Allah. Mujahid, as at-Tabari relays him, says to the command of Allah. Qatada is reported with two wordings, to its Lord and to its reckoning. Ibn Kathir, al-Baghawi and the Muyassar say to the place of gathering, and Ibn Zayd adds that the angel drives a person until he actually reaches it. As we read them, these do not compete. Some name the place, some what happens there, and some the Lord before whom it happens.",
            "bn": "হাঁকিয়ে নেবে কোথায়? গন্তব্যের কথা ব্যাখ্যাগুলোতে নানাভাবে এসেছে। তাবারী বলেন, আল্লাহর দিকে। তাবারীর বর্ণনায় মুজাহিদ বলেন, আল্লাহর হুকুমের দিকে। কাতাদা থেকে দুই রকম কথা এসেছে: তার রবের দিকে, আর তার হিসাবের দিকে। ইবন কাসীর, বাগাভী ও মুয়াসসার বলেন, হাশরের মাঠের দিকে। ইবন যায়দ যোগ করেন, মানুষটি সেখানে না পৌঁছানো পর্যন্ত ফেরেশতা তাকে হাঁকিয়ে নিয়ে যাবে। আমাদের পড়ায় এসব কথার মধ্যে বিরোধ নেই। কেউ বলছেন জায়গাটার নাম, কেউ বলছেন সেখানে কী হবে, আর কেউ বলছেন কার সামনে হবে।"
          },
          {
            "en": "The same root drives two crowds in 39:71 and 39:73, one to the Fire and one to the Garden, and the reflections there describe each road. Here the roads have not yet parted, and the driving is for every soul. The root has a gentler use too. In 7:57 and 35:9 Allah drives clouds to a dead land and brings it to life with rain, and both verses then say that the dead are raised in the same way. Setting those verses beside this one is our own step: He who sends the rain where it is needed also brings each person where they must stand.",
            "bn": "একই ধাতুর ক্রিয়ায় ৩৯:৭১ ও ৩৯:৭৩ আয়াতে দুই দলকে হাঁকিয়ে নেওয়া হয়, এক দল আগুনের দিকে, আরেক দল জান্নাতের দিকে। কোন পথ কেমন, সে কথা ওই দুই আয়াতের আলোচনায় আছে। এখানে পথ এখনো আলাদা হয়নি, হাঁকিয়ে আনা হচ্ছে প্রত্যেককে। এ ধাতুর কোমল ব্যবহারও আছে। ৭:৫৭ ও ৩৫:৯ আয়াতে আল্লাহ মেঘকে হাঁকিয়ে নেন মৃত জমিনের দিকে, বৃষ্টি দিয়ে তাকে জীবিত করেন। তারপর দুই আয়াতই বলে, মৃতদের ওঠানো হবে এভাবেই। আয়াতগুলোকে পাশাপাশি রাখা আমাদের নিজেদের কাজ। যিনি দরকারের জায়গায় বৃষ্টি পৌঁছে দেন, তিনিই প্রত্যেক মানুষকে পৌঁছে দেবেন তার দাঁড়ানোর জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "'Uthman Explains It in a Sermon",
          "bn": "খুতবায় উসমান (রাঃ)-এর ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari relays by two chains that 'Uthman ibn 'Affan (RA) was heard reciting this verse in a sermon and explaining it. In the first, through Yahya ibn Rafi', he says: \"A driver who drives it to Allah, and a witness who testifies about it to what it did\" (our translation). In the second, through Abu 'Isa, the driving is to the command of Allah. Ibn Kathir repeats the first. Al-Qurtubi places him on the minbar, and in his version the driver is called an angel, a word that neither of at-Tabari's two reports contains.",
            "bn": "তাবারী দুটি সূত্রে বর্ণনা করেন, উসমান ইবন আফফান (রাঃ)-কে খুতবায় এ আয়াত পড়তে ও ব্যাখ্যা করতে শোনা গেছে। প্রথমটি ইয়াহইয়া ইবন রাফির সূত্রে। সেখানে তিনি বলেন: \"একজন চালক, যে তাকে আল্লাহর দিকে হাঁকিয়ে নেবে, আর একজন সাক্ষী, যে তার কৃতকর্মের সাক্ষ্য দেবে\" (আমাদের অনুবাদ)। দ্বিতীয়টি আবু ঈসার সূত্রে, সেখানে হাঁকিয়ে নেওয়া হয় আল্লাহর হুকুমের দিকে। ইবন কাসীর প্রথমটিই এনেছেন। কুরতুবী বলেন, উসমান (রাঃ) তখন মিম্বরে ছিলেন। তাঁর আনা ভাষ্যে চালককে ফেরেশতা বলা হয়েছে, তাবারীর দুই বর্ণনার কোনোটিতে শব্দটি নেই।"
          },
          {
            "en": "Ibn Kathir adds that Mujahid, Qatada and Ibn Zayd said the same, and at-Tabari has it from al-Hasan and ar-Rabi' ibn Anas as well. Al-Qurtubi calls 'Uthman's explanation the sounder one. He supports it with a long report from Jabir ibn 'Abdullah (RA) about the angels charged with a person, which Abu Nu'aym recorded and himself called gharib, a report known by a single line. It is only mentioned here, and nothing in this reflection rests on it. The other commentaries read here attach no saying of the Prophet ﷺ to this verse.",
            "bn": "ইবন কাসীর জানান, মুজাহিদ, কাতাদা ও ইবন যায়দও একই কথা বলেছেন। তাবারী একই ব্যাখ্যা আনেন হাসান ও রাবী ইবন আনাস থেকেও। কুরতুবীর মতে উসমান (রাঃ)-এর ব্যাখ্যাটিই বেশি সহীহ। এর পক্ষে তিনি জাবির ইবন আবদুল্লাহ (রাঃ)-এর সূত্রে লম্বা একটি বর্ণনা আনেন, মানুষের দায়িত্বে থাকা ফেরেশতাদের নিয়ে। বর্ণনাটি আবু নুআইমের সংকলনের, আর তিনি নিজেই একে গরীব বলেছেন, অর্থাৎ একক সূত্রের বর্ণনা। তাই এখানে কেবল উল্লেখটুকু থাকল, এর উপর কোনো কথা দাঁড় করানো হয়নি। এখানে পড়া অন্য তাফসীরগুলো এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Witness Beside Me",
          "bn": "আমার পাশের সাক্ষীটি কে"
        },
        "p": [
          {
            "en": "'Uthman's (RA) words leave one thing open: who is it that testifies? The first answer is an angel. Ibn Kathir explains the verse as an angel who drives a person to the gathering and an angel who testifies to his deeds. He calls this the apparent sense and reports it as at-Tabari's choice, though at-Tabari's own sentence speaks only of a driver and a witness. The Muyassar says plainly that they are two angels. Al-Qurtubi reports the same from Mujahid, and al-Baghawi from others he does not name.",
            "bn": "উসমান (রাঃ)-এর কথায় একটা প্রশ্ন খোলা থেকে যায়: সাক্ষ্যটা দেবে কে? প্রথম উত্তর, একজন ফেরেশতা। ইবন কাসীর আয়াতের ব্যাখ্যা করেন এভাবে: এক ফেরেশতা মানুষকে হাশরের দিকে হাঁকিয়ে নেবে, আরেক ফেরেশতা তার আমলের সাক্ষ্য দেবে। তাঁর মতে আয়াতের প্রকাশ্য অর্থ এটাই, আর তিনি জানান তাবারীও এটি বেছে নিয়েছেন। তবে তাবারীর নিজের বাক্যে আছে শুধু চালক ও সাক্ষীর কথা। মুয়াসসার সোজাসুজি বলে, এরা দুজন ফেরেশতা। কুরতুবী একই মত আনেন মুজাহিদ থেকে, আর বাগাভী আনেন অন্যদের থেকে, যাঁদের নাম তিনি বলেননি।"
          },
          {
            "en": "The second answer is the deed. From Abu Hurayra (RA), in both Ibn Kathir and al-Qurtubi, the driver is the angel and the witness is what the person did; Ibn Kathir names ad-Dahhak and as-Suddi beside him. The third answer is the person. At-Tabari relays from Ibn 'Abbas (RA), through al-'Awfi, that the witness over him is from himself. Ibn Kathir understands this as the human being testifying about himself. Al-Qurtubi and al-Baghawi give the same narration as the hands and the feet, and the Jalalayn says the hands, the feet and others.",
            "bn": "দ্বিতীয় উত্তর, মানুষের আমল। ইবন কাসীর ও কুরতুবী দুজনেই আবু হুরায়রা (রাঃ) থেকে আনেন: চালক হলো ফেরেশতা, আর সাক্ষী হলো মানুষটি যা করেছে তা-ই। ইবন কাসীর তাঁর সঙ্গে দাহহাক ও সুদ্দীর নামও বলেন। তৃতীয় উত্তর, মানুষ নিজে। তাবারী আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, সাক্ষী আসবে তার নিজের ভেতর থেকেই। ইবন কাসীর এর অর্থ করেন, মানুষ নিজের ব্যাপারে নিজেই সাক্ষ্য দেবে। কুরতুবী ও বাগাভী একই বর্ণনা আনেন হাত-পায়ের কথা হিসেবে। জালালাইনে আছে হাত, পা ও অন্যান্য অঙ্গ।"
          },
          {
            "en": "The names do not divide neatly. Ibn Kathir lists ad-Dahhak under the deed and again under the person himself, while at-Tabari has him say that the witness is from themselves, the hands and the feet, and then add: the angels too are witnesses over them. That last clause shows that the answers need not shut each other out, at least as ad-Dahhak saw it. How the limbs speak is told at 36:65 and 24:24, and the self as its own witness at 75:14. This reflection leaves the disagreement where the commentators left it.",
            "bn": "কে কোন দিকে, তা গুছিয়ে ভাগ করা যায় না। ইবন কাসীর দাহহাকের নাম আনেন আমলের মতের সঙ্গে, আবার মানুষ নিজেই সাক্ষী, এ মতের সঙ্গেও। তাবারীর বর্ণনায় দাহহাক বলেন, সাক্ষী তাদের নিজেদেরই হাত-পা। তারপর যোগ করেন: ফেরেশতারাও তাদের উপর সাক্ষী। শেষ কথাটুকু থেকে বোঝা যায়, অন্তত দাহহাকের চোখে এক উত্তর মানলে আরেকটি বাদ দিতে হয় না। হাত-পা কীভাবে কথা বলবে, তা আছে ৩৬:৬৫ ও ২৪:২৪ আয়াতের আলোচনায়। মানুষ কীভাবে নিজের সাক্ষী, তা আছে ৭৫:১৪ আয়াতে। তাফসীরকারেরা মতভেদ যেখানে রেখেছেন, এখানেও তা সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Angels, or Others",
          "bn": "চেনা ফেরেশতা, নাকি অন্য কেউ"
        },
        "p": [
          {
            "en": "If both are angels, have we met them already? In 50:17 and 50:18 two receivers sit at a person's right and left, and no word goes unwatched. Ma'arif al-Qur'an mentions the possibility that the driver and the witness are these same scribes, who kept a person company all through life, and the possibility that they are other angels. It does not settle the matter. At-Tabari has a short saying from Mujahid, the two angels, a writer and a witness. He also has Ibn Zayd's: one angel was put in charge of counting a person's deeds, and another drives him to the gathering.",
            "bn": "দুজনই যদি ফেরেশতা হন, তাহলে তাঁদের কথা কি আমরা আগেই শুনেছি? ৫০:১৭ ও ৫০:১৮ আয়াতে মানুষের ডানে-বাঁয়ে দুজন গ্রহণকারী বসে আছেন, কোনো কথাই নজরের বাইরে যায় না। মাআরিফুল কুরআন একটা সম্ভাবনার কথা বলে: চালক ও সাক্ষী হয়তো সেই দুই লেখকই, যাঁরা সারা জীবন মানুষের সঙ্গে ছিলেন। আবার তাঁরা অন্য ফেরেশতাও হতে পারেন। কোনটি ঠিক, তা সেখানে চূড়ান্ত করা হয়নি। তাবারী মুজাহিদের ছোট একটি কথা আনেন: দুই ফেরেশতা, একজন লেখক ও একজন সাক্ষী। ইবন যায়দের কথাও আনেন: এক ফেরেশতার দায়িত্ব মানুষের আমল গুনে রাখা, আরেকজন তাকে হাশরের মাঠে হাঁকিয়ে নেয়।"
          },
          {
            "en": "About the driver there is far less to discuss. Ma'arif al-Qur'an says the traditions agree that he is an angel. Al-Qurtubi does record one different voice, which he gives under the name Ibn Muslim: the driver is the person's companion from among the devils, called a driver because he follows behind him, even if he does not urge him on. Al-Qurtubi adds no support for it, and it is 'Uthman's (RA) explanation that he calls sounder. The companion who speaks in 50:23, and the one who speaks in 50:27, have reflections of their own.",
            "bn": "চালককে নিয়ে আলোচনার তেমন কিছু নেই। মাআরিফুল কুরআন বলে, বর্ণনাগুলো এ ব্যাপারে একমত যে তিনি ফেরেশতা। কুরতুবী অবশ্য ভিন্ন একটি কথাও লিখে রাখেন, ইবন মুসলিম নামে একজনের: চালক হলো শয়তানদের মধ্য থেকে মানুষটির সঙ্গী। সে পেছনে পেছনে চলে বলেই তাকে চালক বলা হয়েছে, তাড়া না দিলেও। এর পক্ষে কুরতুবী কোনো দলিল আনেননি, আর যে ব্যাখ্যাকে তিনি বেশি সহীহ বলেন সেটি উসমান (রাঃ)-এর। ৫০:২৩ আয়াতে যে সঙ্গী কথা বলে আর ৫০:২৭ আয়াতে যে সঙ্গী কথা বলে, তাদের আলোচনা আছে ওই দুই জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Question, Three Scholars",
          "bn": "এক প্রশ্ন, তিন আলেমের কাছে"
        },
        "p": [
          {
            "en": "Does every soul mean everyone? At-Tabari takes the question together with the verses around it, and relays how Ya'qub ibn 'Abd ar-Rahman az-Zuhri carried it from scholar to scholar. Zayd ibn Aslam told him that the Messenger of Allah ﷺ is meant. Salih ibn Kaysan first wanted to know whom he had already asked, then said it is the disbeliever, and told him to read what comes after. Husayn ibn 'Abdullah heard both answers and differed with both: the righteous and the wicked are meant alike, and the cover is lifted from each of them.",
            "bn": "প্রত্যেক প্রাণ মানে কি সবাই? তাবারী প্রশ্নটি তোলেন আশপাশের আয়াতগুলোকে একসঙ্গে ধরে। তিনি বর্ণনা করেন, ইয়াকুব ইবন আবদুর রহমান যুহরী এ প্রশ্ন নিয়ে একে একে কয়েকজন আলেমের কাছে গিয়েছিলেন। যায়দ ইবন আসলাম বলেন, এখানে আল্লাহর রাসূল ﷺ-এর কথা বলা হয়েছে। সালিহ ইবন কায়সান আগে জানতে চান, আর কাকে জিজ্ঞেস করা হয়েছে। তারপর বলেন, এ হলো কাফিরের কথা, পরের আয়াতগুলো পড়ে দেখো। হুসাইন ইবন আবদুল্লাহ দুজনের উত্তর শুনে দুজনের সঙ্গেই দ্বিমত করেন। তাঁর মতে নেককার ও পাপী দুজনের কথাই বলা হয়েছে, পর্দা সরে যাবে দুজনেরই।"
          },
          {
            "en": "At-Tabari also has ad-Dahhak saying that the idolaters are meant. His own choice is the widest answer, and his reason lies earlier in the surah. The passage opens in 50:16 with \"We have already created man\", and man there, he says, means all people, with no group singled out from another. What follows must then be about all of them. Al-Qurtubi reports the same division in two lines: the verse is general, for the Muslim and the disbeliever, and that is the view of the majority; or it is about the disbeliever in particular, as ad-Dahhak said.",
            "bn": "তাবারী দাহহাকের কথাও আনেন, তাঁর মতে এখানে মুশরিকদের কথা বলা হয়েছে। তাবারী নিজে বেছে নেন সবচেয়ে বিস্তৃত উত্তরটি, আর তার কারণ খুঁজে পান সূরার আগের অংশে। ৫০:১৬ আয়াতে প্রসঙ্গটা শুরু হয় 'আমি মানুষকে সৃষ্টি করেছি' বলে। তাঁর মতে সেখানে মানুষ মানে সব মানুষ, কাউকে বাদ দিয়ে কাউকে আলাদা করা হয়নি। কাজেই পরের কথাগুলোও সবাইকে নিয়ে। কুরতুবী একই মতভেদ দুই লাইনে বলেন। এক মতে আয়াতটি মুসলিম ও কাফির সবার জন্য, আর বেশিরভাগ আলেমের মত এটাই। অন্য মতে এটি বিশেষভাবে কাফিরের ব্যাপারে, যেমনটি দাহহাক বলেছেন।"
          },
          {
            "en": "One thing should be said plainly. Even where a commentator reads the verse of the disbeliever, it describes what the text describes, an arrival on that Day before Allah. It licenses nothing against any living person or community, and it gives no one the witness's place over a neighbour. On the reading most hold, there is no one to point at in any case. Every soul includes the one who recites the verse, the one who explains it and the one who is only listening.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। কোনো তাফসীরকার যখন আয়াতটিকে কাফিরের ব্যাপারে পড়েন, তখনও আয়াত শুধু তা-ই বলে যা এর কথায় আছে: সেদিন আল্লাহর সামনে হাজির হওয়া। আজ জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর উপর সাক্ষী সেজে বসার অধিকারও কাউকে দেয় না। আর বেশিরভাগ আলেম যেভাবে পড়েছেন, তাতে আঙুল তোলার মতো আলাদা কেউ থাকেই না। যে আয়াতটি তিলাওয়াত করছে, যে বোঝাচ্ছে আর যে শুধু শুনছে, প্রত্যেক প্রাণের মধ্যে তারা সবাই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Deeds Are Witnessed Too",
          "bn": "নেক কাজেরও সাক্ষী থাকে"
        },
        "p": [
          {
            "en": "It is easy to hear the word witness and think only of an accuser. The commentators do not. At-Tabari says the witness testifies to what the soul did in the world of good or evil; the Muyassar says of good and evil; as-Sa'di says to its deeds, the good of them and the bad. So the same voice that a person may dread will also speak of the debt quietly forgiven, the prayer in an empty room, the sharp reply that was swallowed. Nobody else may have known of these. The witness did.",
            "bn": "সাক্ষী শব্দটা শুনলে অনেকের মনে শুধু অভিযোগকারীর ছবি আসে। তাফসীরকারেরা কিন্তু তা বলেন না। তাবারী বলেন, দুনিয়াতে মানুষ ভালো বা মন্দ যা করেছে, সাক্ষী তারই সাক্ষ্য দেবে। মুয়াসসারেও আছে ভালো ও মন্দ দুটোর কথা। সা'দী বলেন, তার আমলের সাক্ষ্য দেবে, ভালোটারও, মন্দটারও। তাহলে যে কণ্ঠকে মানুষ ভয় পায়, সেই কণ্ঠই বলবে চুপচাপ মাফ করে দেওয়া পাওনার কথা, ফাঁকা ঘরে পড়া নামাযের কথা, মুখে এসেও গিলে ফেলা কড়া জবাবের কথা। আর কেউ হয়তো এসব জানেনি। সাক্ষী জানে।"
          },
          {
            "en": "Elsewhere the Qur'an says that people come to Allah alone, in 6:94 and 19:95. That does not clash with this verse, as we read it: at-Tabari explains alone in 19:95 as having no helper and no defender, and the two in 50:21 are neither. They escort and they testify. Yet testimony can be in a person's favour. A general narration in Sahih al-Bukhari (609), not attached to this verse and quoted in the reflection on 5:58, says that whoever hears the call to prayer will be a witness for the one who gave it.",
            "bn": "কুরআন অন্য জায়গায় বলে, মানুষ আল্লাহর কাছে আসবে একা, যেমন ৬:৯৪ ও ১৯:৯৫ আয়াতে। আমাদের পড়ায় এর সঙ্গে এ আয়াতের বিরোধ নেই। ১৯:৯৫ আয়াতে একা মানে কী, তাবারী তা বলেছেন: তার কোনো সাহায্যকারী নেই, পক্ষ নিয়ে লড়ারও কেউ নেই। ৫০:২১ আয়াতের দুজন এর কোনোটিই নয়। তারা পৌঁছে দেয় আর সাক্ষ্য দেয়। তবে সাক্ষ্য মানুষের পক্ষেও যেতে পারে। সহীহ বুখারীর (৬০৯) একটি সাধারণ বর্ণনায় আছে, আযান যে-ই শোনে, সে আযানদাতার পক্ষে সাক্ষী হবে। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়, পুরো ভাষ্য আছে ৫:৫৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Escort That Shows Care",
          "bn": "এ পাহারায় আছে যত্নও"
        },
        "p": [
          {
            "en": "As-Sa'di ends somewhere a reader may not expect. The verse, he says, shows Allah's care for His servants, His keeping of their deeds, and His repaying them with justice. Care is his first word, before the record and before the recompense. To be sent for, accompanied and given a witness is the opposite of being forgotten. He then adds that a servant must keep this matter in mind, but most people are heedless. The next verse, 50:22, takes up exactly that heedlessness.",
            "bn": "সা'দী কথা শেষ করেন এমন জায়গায়, যা পাঠক হয়তো ভাবেননি। তিনি বলেন, এ আয়াত থেকে বোঝা যায় বান্দাদের প্রতি আল্লাহর যত্ন, তাদের আমল সংরক্ষণ করা আর ইনসাফের সঙ্গে তাদের প্রতিদান দেওয়া। আমলনামা আর প্রতিদানের আগে তিনি বলেন যত্নের কথা। যাকে ডেকে আনা হয়, সঙ্গে লোক দেওয়া হয়, যার কাজের সাক্ষী রাখা হয়, তাকে তো কেউ ভুলে যায়নি। এরপর তিনি যোগ করেন, ব্যাপারটা বান্দার মনে রাখা জরুরি, কিন্তু বেশিরভাগ মানুষ গাফেল। ঠিক এই গাফলতির কথাই আসে পরের আয়াতে, ৫০:২২-এ।"
          },
          {
            "en": "Keeping it in mind can be a small habit, and what follows is our suggestion. Before sleep, go over the day as a witness would tell it, without excuses and without leaving out what was good. Thank Allah for the good. For the rest, turn back to Him, and put right what can be put right tomorrow. Further on in this surah the verb of this verse returns once more, in 50:33, for someone who came with a heart that turns back to Allah. The driver and the witness are given to every soul. That heart is something to bring.",
            "bn": "মনে রাখাটা ছোট একটা অভ্যাস হতে পারে। নিচের কথাটা আমাদের পরামর্শ। ঘুমানোর আগে দিনটাকে একবার দেখে নিন, একজন সাক্ষী যেভাবে বলত সেভাবে। অজুহাত নয়, আবার ভালোটুকু বাদ দেওয়াও নয়। ভালোর জন্য আল্লাহর শোকর করুন। বাকিটার জন্য তওবা করুন, আর যা শুধরে নেওয়া যায় তা কাল শুধরে নিন। এ সূরাতেই এ আয়াতের ক্রিয়াটি আরেকবার ফিরে আসে, ৫০:৩৩ আয়াতে। সেখানে একজন এসেছে আল্লাহর দিকে ফেরা অন্তর নিয়ে। চালক আর সাক্ষী দেওয়া হবে প্রত্যেককেই। সেই অন্তরটা নিয়ে আসতে হয় নিজেকে।"
          }
        ]
      }
    ]
  },
  "50:22": {
    "sections": [
      {
        "h": {
          "en": "Between the Escort and the Record",
          "bn": "চালক ও আমলনামার মাঝখানে"
        },
        "p": [
          {
            "en": "Laqad kunta fi ghaflatin min hadha: you were certainly unmindful of this. The sentence is spoken in the middle of a scene. In 50:21 every soul arrives with a driver and a witness, and in 50:23 the companion comes forward with what he has ready. Between the two, the person who has just been brought is spoken to directly, in twelve Arabic words. They say three things in order: what he was, what has been done to him, and what he is able to do now.",
            "bn": "লাকাদ কুনতা ফী গাফলাতিম মিন হাযা: তুমি তো এ ব্যাপারে গাফেল ছিলে। কথাটা বলা হয় একটা দৃশ্যের মাঝখানে। ৫০:২১ আয়াতে প্রত্যেক প্রাণ হাজির হয় একজন চালক আর একজন সাক্ষী নিয়ে। ৫০:২৩ আয়াতে সঙ্গী এগিয়ে আসে তার কাছে যা প্রস্তুত আছে তা নিয়ে। এই দুইয়ের মাঝখানে সদ্য হাজির করা মানুষটিকে সরাসরি কিছু কথা বলা হয়, আরবীতে বারোটি শব্দে। তাতে পরপর তিনটি কথা আছে: সে কেমন ছিল, তার সঙ্গে কী করা হলো, আর এখন সে কী পারে।"
          },
          {
            "en": "The verse does not begin with \"he said\". At-Tabari supplies yuqalu lahu, it is said to him, and as-Sa'di opens with the same passive verb; then, in a second reading, he calls it an address from Allah to the servant. Yet the sentence does carry a We inside it, in the verb kashafna, We have removed. The person did not lift his own cover. That remark on the wording is ours, and it will matter at the end.",
            "bn": "আয়াতের শুরুতে 'তিনি বললেন' জাতীয় কিছু নেই। তাবারী কথাটা পূরণ করেন ইউকালু লাহু দিয়ে, অর্থাৎ তাকে বলা হবে। সা'দীও শুরু করেন একই কর্মবাচ্যের ক্রিয়া দিয়ে। তারপর দ্বিতীয় এক ব্যাখ্যায় তিনি বলেন, এ হলো বান্দার প্রতি আল্লাহর সম্বোধন। তবে বাক্যের ভেতরেই একটা 'আমি' আছে, কাশাফনা ক্রিয়ায়: আমি সরিয়ে দিয়েছি। মানুষটি নিজের পর্দা নিজে সরায়নি। শব্দ দেখে করা এ মন্তব্যটা এ লেখার নিজের। শেষে গিয়ে এটা কাজে লাগবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to One, or to All",
          "bn": "একজনকে বলা, নাকি সবাইকে"
        },
        "p": [
          {
            "en": "Who is being told this? At-Tabari sets out the answers. The first is the disbeliever. He relays it from Ibn 'Abbas (RA), from Mujahid, who says it is for the disbeliever on the Day of Resurrection, and from Sufyan. Ibn Kathir adds ad-Dahhak and Salih ibn Kaysan to this side. Al-Qurtubi gives Ibn 'Abbas and ad-Dahhak as saying that those who associated partners with Allah are meant, who were heedless of where their affairs would end. As-Sa'di's first reading belongs here too: the words are a rebuke to the denier who turned away.",
            "bn": "কথাটা বলা হচ্ছে কাকে? তাবারী উত্তরগুলো একে একে সাজিয়ে দেন। প্রথম উত্তর, কাফিরকে। তিনি এটি বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে, মুজাহিদ থেকে, আর সুফিয়ান থেকে। মুজাহিদের ভাষায়, এটি কিয়ামতের দিন কাফিরের জন্য। ইবন কাসীর এ পক্ষে আরও দুজনের নাম যোগ করেন, দাহহাক ও সালিহ ইবন কায়সান। কুরতুবী ইবন আব্বাস ও দাহহাকের মত আনেন এভাবে: এখানে মুশরিকদের কথা বলা হয়েছে, যারা নিজেদের কাজের পরিণতি নিয়ে গাফেল ছিল। সা'দীর প্রথম ব্যাখ্যাও এ দিকেই। তাঁর মতে কথাগুলো সেই মানুষের প্রতি তিরস্কার, যে অস্বীকার করেছিল আর মুখ ফিরিয়ে নিয়েছিল।"
          },
          {
            "en": "The second answer is everyone. At-Tabari relays that al-Husayn ibn 'Abdullah was asked about the verse and said it means the righteous and the wicked: the cover is lifted from both, and each sees what he is going to. Al-Qurtubi calls this the view of most commentators, and both he and Ibn Kathir report it as at-Tabari's own choice. Ibn Kathir holds it himself: the words are addressed to the human being as such. Ma'arif al-Qur'an prefers it too. As-Sa'di's second reading, an address to the servant, sits beside it.",
            "bn": "দ্বিতীয় উত্তর, সবাইকে। তাবারীর বর্ণনায় হুসাইন ইবন আবদুল্লাহকে এ আয়াত নিয়ে জিজ্ঞেস করা হয়েছিল। তিনি বলেন, এখানে নেককার ও পাপী দুজনের কথাই বলা হয়েছে। পর্দা সরে যাবে দুজনেরই, আর প্রত্যেকে দেখবে সে কোথায় যাচ্ছে। কুরতুবীর মতে বেশিরভাগ তাফসীরকারের কথা এটাই। তিনি ও ইবন কাসীর দুজনেই জানান, তাবারী নিজেও এ মত বেছে নিয়েছেন। ইবন কাসীরেরও একই মত: সম্বোধনটা মানুষকে, মানুষ হিসেবেই। মাআরিফুল কুরআনও এটাকে অগ্রাধিকার দেয়। সা'দীর দ্বিতীয় ব্যাখ্যা, বান্দার প্রতি সম্বোধন, এর কাছাকাছি।"
          },
          {
            "en": "A third view, relayed from Ibn Zayd, takes the words as said to the Prophet ﷺ about the time before revelation came to him; Ibn Kathir says the apparent sense of the context is against it. So the main question stays between the first two answers, and this reflection does not decide it. It only notices that the verse just before, 50:21, says every soul. On either answer the person addressed has reached the same moment: what he gave no thought to is now standing in front of him.",
            "bn": "তৃতীয় একটি মত ইবন যায়দ থেকে বর্ণিত, যেখানে কথাগুলোকে ধরা হয় নবী ﷺ-এর প্রতি বলা, তাঁর কাছে ওহী আসার আগের সময় নিয়ে। ইবন কাসীর বলেন, আয়াতের প্রসঙ্গ থেকে যা স্পষ্ট বোঝা যায় তা এ মতের বিপরীত। তাই মূল প্রশ্নটা থাকে প্রথম দুই উত্তরের মাঝে, আর এ লেখা তার ফয়সালা করছে না। শুধু এটুকু খেয়াল করছে যে ঠিক আগের আয়াত ৫০:২১ বলেছে প্রত্যেক প্রাণের কথা। যে উত্তরই ধরা হোক, মানুষটি পৌঁছেছে একই মুহূর্তে। যে বিষয় নিয়ে সে ভাবেনি, তা এখন তার সামনে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Had Slipped From View",
          "bn": "যা নজর এড়িয়ে গিয়েছিল"
        },
        "p": [
          {
            "en": "Unmindful of what? The verse says only min hadha, of this, and the commentators fill the word in differently. For at-Tabari it is the terrors and hardships the person has now seen with his own eyes. For al-Baghawi and Ibn Kathir it is this Day. Al-Qurtubi relays, under \"it is said\", a narrower answer taken from the verse before: you were unmindful that every soul has a driver and a witness with it, since this is known only through divine texts. That reason is worth keeping. Some things are missed because no eye could have found them unaided.",
            "bn": "কোন ব্যাপারে গাফেল? আয়াতে আছে শুধু মিন হাযা, 'এ ব্যাপারে'। তাফসীরকারেরা 'এ' কথাটাকে নানাভাবে খোলেন। তাবারীর মতে এ হলো সেই ভয়াবহতা আর কষ্ট, যা মানুষটি এখন নিজের চোখে দেখেছে। বাগাভী ও ইবন কাসীরের মতে এ হলো এই দিনটি। কুরতুবী 'বলা হয়' দিয়ে আরও নির্দিষ্ট একটি উত্তর আনেন, আগের আয়াত থেকে নেওয়া: প্রত্যেক প্রাণের সঙ্গে যে চালক আর সাক্ষী থাকে, তুমি সে ব্যাপারে গাফেল ছিলে, কারণ এ কথা জানা যায় কেবল আল্লাহর পাঠানো বাণী থেকে। কারণটা মনে রাখার মতো। কিছু জিনিস চোখ এড়িয়ে যায়, কারণ চোখ একা সেগুলো খুঁজে পেতেই পারে না।"
          },
          {
            "en": "As-Sa'di describes how the unmindfulness showed itself. In his first reading the person denied this and gave up working for it. In his second he was, in this world, heedless of what he was created for. The phrase fi ghaflatin min hadha returns word for word in 21:97, where those who disbelieved say it of themselves: \"we had been unmindful of this; rather, we were wrongdoers.\" Here it is said to a person; there it is confessed. Setting the two side by side is this reflection's own step, and the reflection on 21:97 takes up that confession.",
            "bn": "এই গাফলতি বাস্তবে কেমন ছিল, সা'দী তা বলে দেন। তাঁর প্রথম ব্যাখ্যায় মানুষটি একে অস্বীকার করত, এর জন্য কাজ করাও ছেড়ে দিয়েছিল। দ্বিতীয় ব্যাখ্যায় সে দুনিয়াতে গাফেল ছিল তার সৃষ্টির উদ্দেশ্য নিয়ে। ফী গাফলাতিম মিন হাযা কথাটা হুবহু ফিরে আসে ২১:৯৭ আয়াতে। সেখানে কাফিররা নিজেদের সম্পর্কেই বলে: আমরা তো এ ব্যাপারে গাফেল ছিলাম, বরং আমরা ছিলাম যালিম। এখানে কথাটা একজনকে বলা হচ্ছে, সেখানে তা স্বীকারোক্তি। কথা দুটিকে পাশাপাশি রাখা এ লেখার নিজের কাজ। সেই স্বীকারোক্তির আলোচনা আছে ২১:৯৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Cover, and Its Lifting",
          "bn": "তোমার পর্দা, আর তা সরে যাওয়া"
        },
        "p": [
          {
            "en": "Fa-kashafna 'anka ghita'aka: so We have removed from you your cover. What had it covered? As-Sa'di and the Muyassar say the heart. Al-Baghawi says the heart, the hearing and the sight, in the world. Al-Qurtubi explains the cover as the person's blindness. At-Tabari describes the removal from the other side: We made it clear to you and showed it to your eyes, until you saw it, and the unmindfulness left you. The noun ghita' comes in one other verse, 18:101, about eyes that had been under a cover from the remembrance of Allah.",
            "bn": "ফাকাশাফনা আনকা গিতাআকা: তাই আমি তোমার ওপর থেকে তোমার পর্দা সরিয়ে দিয়েছি। পর্দাটা ছিল কিসের ওপর? সা'দী ও মুয়াসসার বলেন, অন্তরের ওপর। বাগাভী বলেন, দুনিয়াতে তা ছিল অন্তর, কান ও চোখের ওপর। কুরতুবী পর্দার অর্থ করেন মানুষটির অন্ধত্ব। তাবারী পর্দা সরানোর কথাটা বলেন অন্য দিক থেকে: আমি তোমার কাছে তা স্পষ্ট করেছি, তোমার চোখের সামনে এনে দিয়েছি, শেষে তুমি তা দেখেছ, আর তোমার গাফলতি কেটে গেছে। গিতা শব্দটি আর একটিমাত্র আয়াতে আছে, ১৮:১০১। সেখানে বলা হয়েছে এমন চোখের কথা, যা আল্লাহর স্মরণ থেকে পর্দায় ঢাকা ছিল।"
          },
          {
            "en": "When was it lifted? Al-Qurtubi gathers several answers. As-Suddi thinks of the womb: the person was inside his mother, and then was born. Another answer is the grave, from which he is raised, and al-Qurtubi calls this the sense of what Ibn 'Abbas said. Mujahid's answer is the time of being presented at the Resurrection. At-Tabari has a report from Ibn 'Abbas (RA) that points the same way as the answer of the grave: life after death. Qatada's comment, also in at-Tabari, is brief: he saw the Hereafter with his own eyes.",
            "bn": "পর্দা সরল কখন? কুরতুবী কয়েকটি উত্তর আনেন। সুদ্দীর চোখে এ হলো মায়ের গর্ভের কথা: মানুষটি মায়ের পেটে ছিল, তারপর জন্ম নিল। আরেকটি উত্তর কবর, যেখান থেকে তাকে ওঠানো হয়। কুরতুবীর মতে ইবন আব্বাসের কথার অর্থ এটাই। মুজাহিদের উত্তর হলো কিয়ামতের দিন সামনে পেশ করার সময়। তাবারীর কাছে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আছে, যা কবরের উত্তরটির দিকেই যায়: মৃত্যুর পরের জীবন। কাতাদার মন্তব্যও তাবারীতেই আছে, খুব সংক্ষেপে: সে নিজের চোখে আখিরাত দেখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sharp in Heart or Eye",
          "bn": "তীক্ষ্ণতা অন্তরে, নাকি চোখে"
        },
        "p": [
          {
            "en": "Fa-basaruka al-yawma hadid: so your sight today is sharp. Is this the sight of the heart or of the eye? At-Tabari reads it as knowledge: today your sight goes through, and you know what you were unmindful of in the world. He points to ordinary speech, where someone is called basir in a matter when he has knowledge of it. Al-Qurtubi relays this reading under \"it is said\", with the example of a person who is basir in fiqh.",
            "bn": "ফাবাসারুকাল ইয়াওমা হাদীদ: তাই আজ তোমার দৃষ্টি তীক্ষ্ণ। এ কি অন্তরের দৃষ্টি, নাকি চোখের? তাবারী একে জ্ঞান অর্থে নেন: আজ তোমার দৃষ্টি ভেদ করে যায়, দুনিয়াতে যে ব্যাপারে গাফেল ছিলে তা তুমি এখন জানো। তিনি সাধারণ কথাবার্তার উদাহরণ দেন। কোনো বিষয়ে কারও জ্ঞান থাকলে আরবীতে তাকে সে বিষয়ে বাসীর বলা হয়। কুরতুবী 'বলা হয়' দিয়ে এ ব্যাখ্যা আনেন, আর উদাহরণ দেন ফিকহে বাসীর এমন একজনের।"
          },
          {
            "en": "The other reading takes it as the eye itself, and al-Qurtubi calls this the apparent sense: the sight of your eye today is strong and piercing, and sees what had been veiled from you. Ibn Kathir explains hadid as strong, and the Muyassar as strong and intense in what you now witness. Al-Baghawi has piercing, and adds what it falls on: you see what you used to deny in the world. The two readings may not be far apart. In at-Tabari's own account the thing is first shown to the person's eyes, and what comes of it is that he knows.",
            "bn": "অন্য ব্যাখ্যায় এ হলো চোখেরই দৃষ্টি। কুরতুবীর মতে আয়াতের বাহ্যিক অর্থ এটাই: আজ তোমার চোখের দৃষ্টি শক্তিশালী ও ভেদকারী, যা তোমার আড়ালে ছিল তা-ও সে দেখে। ইবন কাসীর হাদীদ শব্দের অর্থ করেন শক্তিশালী। মুয়াসসার বলে, যা এখন তুমি দেখছ তাতে তোমার দৃষ্টি শক্তিশালী ও প্রখর। বাগাভী বলেন ভেদকারী, আর জুড়ে দেন সে দৃষ্টি কিসের ওপর পড়ে: দুনিয়াতে তুমি যা অস্বীকার করতে, তা-ই এখন দেখছ। দুই ব্যাখ্যার মধ্যে হয়তো খুব বেশি দূরত্ব নেই। তাবারীর নিজের বর্ণনায় আগে জিনিসটা মানুষটির চোখের সামনে আনা হয়, আর তার ফলেই সে জানতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pointer of Your Own Scale",
          "bn": "নিজের দাঁড়িপাল্লার কাঁটা"
        },
        "p": [
          {
            "en": "One early explanation is strikingly concrete. Al-Baghawi and al-Qurtubi relay from Mujahid that the sharp sight is your looking at the tongue of your balance when your good and bad deeds are weighed, and al-Qurtubi says that ad-Dahhak held it too. The tongue, lisan al-mizan, is the pointer that shows whether the two pans hang level; the reflection on 55:9 describes it at an ordinary scale. On this reading the eye is fixed on one small needle, the looker's own.",
            "bn": "প্রথম যুগের একটি ব্যাখ্যা আশ্চর্য রকম বাস্তব। বাগাভী ও কুরতুবী মুজাহিদ থেকে বর্ণনা করেন, তীক্ষ্ণ দৃষ্টি মানে তোমার নেকি ও গুনাহ মাপার সময় নিজের পাল্লার কাঁটার দিকে তোমার তাকিয়ে থাকা। কুরতুবী বলেন, দাহহাকেরও একই মত। এই কাঁটার আরবী নাম লিসানুল মীযান। পাল্লার দুই দিক সমান আছে কি না, কাঁটাই তা দেখায়। ৫৫:৯ আয়াতের লেখায় সাধারণ দাঁড়িপাল্লার প্রসঙ্গে এর কথা আছে। এ ব্যাখ্যায় চোখ আটকে আছে ছোট্ট একটা কাঁটায়, যে কাঁটা তাকিয়ে থাকা মানুষটির নিজের।"
          },
          {
            "en": "At-Tabari has the saying from ad-Dahhak in a shorter form, just the words \"the tongue of the balance\", and he explains it with care: I suppose he meant by it. On his account it is a likeness. A person's knowledge of what he did in the world is a just witness over him, and it resembles the pointer by which a weight is known to be right, or over, or short. So the sharp sight becomes a person's own knowledge of his deeds, giving evidence. In 75:14 man \"against himself, will be a witness\"; that link is ours, not at-Tabari's.",
            "bn": "তাবারীর কাছে দাহহাকের কথাটা এসেছে আরও সংক্ষেপে, শুধু 'পাল্লার কাঁটা' এটুকু। তিনি এর ব্যাখ্যা দেন সাবধানে, এই বলে যে আমার ধারণা তিনি এটাই বোঝাতে চেয়েছেন। তাঁর মতে এটি একটি উপমা। দুনিয়াতে মানুষ যা করেছে, সে সম্পর্কে তার নিজের জ্ঞানই তার ব্যাপারে ন্যায়পরায়ণ সাক্ষী। পাল্লার কাঁটা যেমন জানিয়ে দেয় ওজন ঠিক আছে, বেশি হয়েছে নাকি কম, এ জ্ঞানও তেমনি। তাহলে তীক্ষ্ণ দৃষ্টি দাঁড়ায় নিজের আমল সম্পর্কে মানুষের নিজের জ্ঞান, যা সাক্ষ্য দিচ্ছে। ৭৫:১৪ আয়াতে মানুষ নিজেই নিজের ব্যাপারে সাক্ষী। এই যোগসূত্রটা এ লেখার, তাবারীর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing Straight, Too Late",
          "bn": "ঠিকই দেখা, তবে দেরিতে"
        },
        "p": [
          {
            "en": "Ibn Kathir draws out the hardest part of the verse. On the Day of Resurrection, he says, everyone will see; even those who disbelieved in the world will be set straight that Day, but it will not benefit them. He brings two verses. In 19:38 Allah says how clearly they will hear and see on the Day they come to Him. In 32:12 the wrongdoers hang their heads and say, \"Our Lord, we have seen and heard, so return us [to the world]; we will work righteousness.\" Nothing is wrong with their sight by then. What they ask for is time.",
            "bn": "আয়াতের সবচেয়ে কঠিন দিকটা সামনে আনেন ইবন কাসীর। তিনি বলেন, কিয়ামতের দিন প্রত্যেকেই দেখতে পাবে। দুনিয়াতে যারা কুফরি করেছিল, সেদিন তারাও সোজা হয়ে যাবে, কিন্তু তাতে তাদের কোনো লাভ হবে না। তিনি দুটি আয়াত আনেন। ১৯:৩৮ আয়াতে আল্লাহ বলেন, যেদিন তারা তাঁর কাছে আসবে, সেদিন কত স্পষ্টই না তারা শুনবে আর দেখবে। ৩২:১২ আয়াতে অপরাধীরা মাথা নিচু করে বলে: হে আমাদের রব, আমরা দেখলাম ও শুনলাম, এবার আমাদের ফেরত পাঠান, আমরা নেক কাজ করব। তখন তাদের দৃষ্টিতে কোনো ত্রুটি নেই। তারা চাইছে সময়।"
          },
          {
            "en": "As-Sa'di says much the same in the language of time. The servant wakes up on that Day, but at a moment when he can neither make good what was neglected nor recover what was missed. All of this, he adds, is Allah putting His servants in fear, by telling them what will come upon those who denied. Al-Qurtubi also relays, under \"it is said\", that the disbeliever is gathered with sharp sight and afterwards goes blind; the blindness of that Day is discussed in the reflection on 20:124. For the reader, the warning has arrived early, and that is its kindness.",
            "bn": "সা'দীর কথাও প্রায় একই, তবে তিনি বলেন সময়ের ভাষায়। সেদিন বান্দা জেগে উঠবে, কিন্তু এমন এক সময়ে, যখন অবহেলা করা কাজ পূরণ করার উপায় নেই, হারানো সুযোগ ফিরে পাওয়ারও উপায় নেই। তিনি যোগ করেন, এ সবই বান্দাদের প্রতি আল্লাহর ভয় দেখানো, অস্বীকারকারীদের কী হবে তা জানিয়ে দিয়ে। কুরতুবী 'বলা হয়' দিয়ে আরও একটি কথা আনেন: কাফিরকে তীক্ষ্ণ দৃষ্টি নিয়ে হাশরে তোলা হবে, পরে সে অন্ধ হয়ে যাবে। সেদিনের অন্ধত্বের আলোচনা আছে ২০:১২৪ আয়াতের লেখায়। পাঠকের কাছে সতর্কবার্তাটা এসেছে আগেভাগে, আর সেটাই এর দয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Waking From a Dream",
          "bn": "যেন স্বপ্ন ভেঙে জেগে ওঠা"
        },
        "p": [
          {
            "en": "Ibn Kathir records the reason given for reading the verse of everyone: beside this world, the Hereafter is like waking, and this world is like a dream. Ma'arif al-Qur'an develops the comparison. In a dream a person's eyes are closed, and he does not perceive the realities of the next world. When the bodily eyes close at death, the dream ends, wakefulness begins, and he can make those realities out. As-Sa'di uses the same picture in both his readings: the denier's heart was covered and his sleep was long; the servant wakes on that Day and his drowsiness leaves him.",
            "bn": "আয়াতটি সবার জন্য, এ মতের পেছনের যুক্তিটা ইবন কাসীর লিখে রাখেন: দুনিয়ার তুলনায় আখিরাত হলো জেগে থাকার মতো, আর দুনিয়া স্বপ্নের মতো। মাআরিফুল কুরআন তুলনাটাকে আরও খুলে বলে। স্বপ্নের ভেতরে মানুষের চোখ বন্ধ থাকে, পরের জগতের বাস্তবতা সে টের পায় না। মৃত্যুতে যখন শরীরের চোখ বন্ধ হয়, তখন স্বপ্ন শেষ, জেগে থাকা শুরু, আর সে ওই বাস্তবতা দেখতে পায়। সা'দীর দুই ব্যাখ্যাতেই একই ছবি আছে। প্রথমটিতে অস্বীকারকারীর অন্তর ছিল পর্দায় ঢাকা, তার ঘুম ছিল দীর্ঘ। দ্বিতীয়টিতে বান্দা সেদিন জেগে ওঠে, আর তার ঘুমের ঘোর কেটে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an then gives a saying that scholars have formulated: people are asleep, and when they die they wake up. It presents this as an aphorism of scholars, so it should be passed on as that and not as a hadith. None of the commentaries read here attaches a hadith to this verse; the narrations in the abridged English Ibn Kathir belong to the verses before it. Nor should the picture be pushed too far. A dream leaves nothing behind, while 50:18 speaks of every word being watched and 50:23 of something kept and ready.",
            "bn": "এরপর মাআরিফুল কুরআন আলেমদের তৈরি একটি প্রবাদ আনে: মানুষ ঘুমিয়ে আছে, মৃত্যু হলে তারা জেগে উঠবে। সেখানে কথাটা আলেমদের উক্তি হিসেবেই দেওয়া হয়েছে। তাই অন্যকে বলার সময়ও সেভাবেই বলা উচিত, হাদিস হিসেবে নয়। এ লেখার জন্য পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে যে বর্ণনাগুলো আছে, সেগুলো আগের আয়াতগুলোর প্রসঙ্গে। উপমাটাকে বেশি দূর টানাও ঠিক নয়। স্বপ্ন পেছনে কিছু রেখে যায় না, অথচ ৫০:১৮ বলছে প্রতিটি কথার ওপর নজর রাখা হচ্ছে, আর ৫০:২৩ বলছে প্রস্তুত করে রাখা কিছুর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking While Looking Helps",
          "bn": "দেখে লাভ থাকতে থাকতে দেখা"
        },
        "p": [
          {
            "en": "The first reading names the disbeliever, and the verses that follow give the verdict on people of a certain description. What the text describes belongs to that Day, and the judgement is Allah's own. The verse licenses nothing against any living person or community, and it gives nobody the right to tell another that their heart is covered. We cannot see anyone's cover, and the verse says who removes it. A reader can use it nearer home, as a mirror for their own unmindfulness: the prayer said without attention, the debt not thought about, the relative not called for months.",
            "bn": "প্রথম ব্যাখ্যায় কাফিরের কথা বলা হয়েছে, আর পরের আয়াতগুলো নির্দিষ্ট বৈশিষ্ট্যের মানুষের ওপর রায় শোনায়। আয়াত যা বর্ণনা করছে তা সেদিনের কথা, আল্লাহর নিজের বিচার। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও মুখের ওপর 'তোমার অন্তরে পর্দা পড়ে আছে' বলার অধিকারও কাউকে দেয় না। অন্যের পর্দা আমরা দেখতে পাই না, আর পর্দা কে সরান তা আয়াতেই বলা আছে। পাঠক বরং একে নিজের কাজে লাগাতে পারেন, নিজের গাফলতির আয়না হিসেবে: মন ছাড়া পড়া নামায, ভুলে থাকা ঋণ, মাসের পর মাস খোঁজ না নেওয়া আত্মীয়।"
          },
          {
            "en": "A practical step follows, and it is our suggestion, not a commentator's. Choose one thing you already know will matter on that Day and have been managing not to look at: a wrong not put right, a duty put off, a habit with a better name than it deserves. Say plainly what you see, and ask Allah to show it to you as it is, since the lifting in this verse is His. Then act on part of it today. The people in 32:12 see, and ask only to be sent back to do good; whoever reads their words has not yet left.",
            "bn": "এখান থেকে একটা কাজের কথা আসে। পরামর্শটা আমাদের, কোনো তাফসীরকারের নয়। এমন একটা বিষয় বেছে নিন, যা সেদিন গুরুত্ব পাবে বলে আপনি এখনই জানেন, অথচ যেদিকে তাকানো এড়িয়ে চলছেন। হতে পারে কারও প্রতি করা অন্যায়, যা এখনো শোধরানো হয়নি, কিংবা পিছিয়ে দেওয়া কোনো দায়িত্ব, কিংবা ভালো নামের আড়ালে লুকানো কোনো বদভ্যাস। যা দেখছেন, নিজের কাছে সোজাসুজি বলুন। আল্লাহর কাছে চান, তিনি যেন জিনিসটা যেমন, তেমনই দেখিয়ে দেন, কারণ এ আয়াতে পর্দা সরান তিনিই। তারপর আজই তার একটা অংশ নিয়ে কাজে নামুন। ৩২:১২ আয়াতের মানুষগুলো দেখতে পায়, আর চায় শুধু ফিরে গিয়ে নেক কাজ করতে। তাদের কথা যিনি পড়ছেন, তিনি এখনো এখান থেকে যাননি।"
          }
        ]
      }
    ]
  },
  "50:23": {
    "sections": [
      {
        "h": {
          "en": "Six Words at the Gathering",
          "bn": "হাশরের মাঠে ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Wa qala qarinuhu hadha ma ladayya 'atid: and his companion will say, this is what is with me, ready. The verse has six Arabic words, and it arrives at a precise moment in the scene. Just before it, 50:21 says that every soul will come with a driver and a witness, and 50:22 tells a person that the cover over him has been lifted and his sight is sharp today. Now the companion who came with him speaks, and what he says is short.",
            "bn": "ওয়া কালা কারীনুহু হাযা মা লাদাইয়া আতীদ: আর তার সঙ্গী বলবে, এই যে আমার কাছে যা আছে, প্রস্তুত। আরবীতে আয়াতটি মাত্র ছয়টি শব্দের, আর তা আসে দৃশ্যের একেবারে নির্দিষ্ট এক মুহূর্তে। এর আগে ৫০:২১ বলেছে, প্রত্যেক প্রাণ আসবে একজন চালক আর একজন সাক্ষী সঙ্গে নিয়ে। তারপর ৫০:২২ মানুষটিকে জানিয়েছে, তার চোখের পর্দা সরিয়ে দেওয়া হয়েছে, আজ তার দৃষ্টি তীক্ষ্ণ। এবার কথা বলে সেই সঙ্গী, যে তার সঙ্গে এসেছে। তার কথা খুব সংক্ষিপ্ত।"
          },
          {
            "en": "The English abridgement of Ibn Kathir heads this passage with the words: the angel will bear witness. That is the verse's work in the surah, testimony given at the moment of arrival. This article stays with these six words. What follows in 50:24 and after belongs to its own verses and is not developed here. The verse raises two questions, and the commentators answer each of them in several ways: who is the companion, and what exactly is it that he has ready?",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই অংশের শিরোনাম দিয়েছে: ফেরেশতা সাক্ষ্য দেবে। সূরার ভেতরে আয়াতটির কাজ এটাই, হাজির হওয়ার মুহূর্তে সাক্ষ্য। এ লেখা এই ছয়টি শব্দের মধ্যেই থাকবে। ৫০:২৪ ও তার পরের আয়াতগুলোর আলোচনা তাদের নিজেদের জায়গায়, এখানে তা টানা হবে না। আয়াতটি দুটি প্রশ্ন তোলে, আর তাফসীরকারেরা দুটিরই জবাব দেন নানাভাবে। সঙ্গীটি কে? আর তার কাছে প্রস্তুত জিনিসটা আসলে কী?"
          }
        ]
      },
      {
        "h": {
          "en": "The Angel Set Over Him",
          "bn": "যে ফেরেশতা তার দায়িত্বে"
        },
        "p": [
          {
            "en": "Most of the commentators consulted here identify the qarin as an angel. At-Tabari reports from Qatadah, on this verse, a single word: the angel. Al-Qurtubi gives the angel entrusted with the person, al-malak al-muwakkal bihi, as the saying of al-Hasan, Qatadah and ad-Dahhak, and al-Baghawi opens with the same phrase. The Muyassar is more specific: the writing angel who is a witness against him. Ibn Kathir says Allah is telling of the angel entrusted with the deeds of the son of Adam, who will testify against him on the Day of Resurrection to what he did.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগই কারীন বলতে ফেরেশতা বোঝায়। তাবারী এ আয়াতে কাতাদা থেকে একটিমাত্র শব্দ বর্ণনা করেন: ফেরেশতা। কুরতুবী বলেন, সে হলো মানুষটির দায়িত্বে নিযুক্ত ফেরেশতা, আল-মালাকুল মুওয়াক্কালু বিহী। এটাকে তিনি হাসান, কাতাদা ও দাহহাকের মত বলে উল্লেখ করেন। বাগাভীও শুরু করেন ঠিক এই কথা দিয়ে। মুয়াসসার আরও নির্দিষ্ট করে বলে: সেই লেখক ফেরেশতা, যে তার বিরুদ্ধে সাক্ষী। ইবন কাসীর বলেন, আল্লাহ এখানে সেই ফেরেশতার খবর দিচ্ছেন যাকে আদমসন্তানের আমলের দায়িত্ব দেওয়া হয়েছে। কিয়ামতের দিন সে তার কৃতকর্মের ব্যাপারে তার বিরুদ্ধে সাক্ষ্য দেবে।"
          },
          {
            "en": "As-Sa'di widens the angel's charge. The companion, he says, is from the angels whom Allah entrusted with guarding the person and guarding his deeds; he brings him on the Day of Resurrection, brings his deeds, and speaks. Ma'arif al-Qur'an calls the qarin the recording angel who accompanies a person all the time, and recalls that two angels record deeds. On its reading the two are given different tasks on the Day: one drives people to the place of gathering, and the other carries the record of deeds and speaks these words.",
            "bn": "সা'দী ফেরেশতার দায়িত্বকে আরও বিস্তৃত করে দেখেন। তাঁর মতে এই সঙ্গী সেই ফেরেশতাদের একজন, যাদের আল্লাহ মানুষটিকে হেফাজত করার এবং তার আমল সংরক্ষণের ভার দিয়েছেন। কিয়ামতের দিন সে তাকে হাজির করবে, তার আমলও হাজির করবে, তারপর এ কথা বলবে। মাআরিফুল কুরআনের মতে কারীন সেই লেখক ফেরেশতা, যে সব সময় মানুষের সঙ্গে থাকে। সেখানে মনে করিয়ে দেওয়া হয়েছে, আমল লেখেন দুজন ফেরেশতা। সেদিন দুজনের কাজ হবে আলাদা। একজন মানুষকে হাঁকিয়ে নেবে হাশরের মাঠের দিকে। অন্যজন বহন করবে আমলনামা, আর এই কথাগুলো বলবে সে-ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Driver, Witness, or Both",
          "bn": "চালক, সাক্ষী, নাকি দুজনই"
        },
        "p": [
          {
            "en": "A second line of reports makes the speaker the driver. At-Tabari cites Ibn Zayd: this is his driver, who was entrusted with him, and Ibn Zayd then recited 50:21, every soul will come with a driver and a witness. Ibn Kathir brings Mujahid to the same effect: these are the words of the driving angel, who says, this is the son of Adam You entrusted to me; I have brought him. On this reading the companion is the escort whose duty was to deliver the person, and he announces that the duty is done.",
            "bn": "আরেক ধারার বর্ণনায় বক্তা হলো চালক ফেরেশতা। তাবারী ইবন যায়দের কথা উদ্ধৃত করেন: এ তার চালক, যাকে তার দায়িত্ব দেওয়া হয়েছিল। এরপর ইবন যায়দ তিলাওয়াত করেন ৫০:২১, প্রত্যেক প্রাণ আসবে একজন চালক আর একজন সাক্ষী নিয়ে। ইবন কাসীর মুজাহিদ থেকে একই অর্থের কথা আনেন: এ হলো হাঁকিয়ে আনা ফেরেশতার কথা। সে বলবে, এই সেই আদমসন্তান, যার দায়িত্ব আপনি আমাকে দিয়েছিলেন, আমি তাকে হাজির করেছি। এ ব্যাখ্যায় সঙ্গী হলো সেই পাহারাদার, যার কাজ ছিল মানুষটিকে পৌঁছে দেওয়া। কাজ শেষ, সে তা-ই ঘোষণা করছে।"
          },
          {
            "en": "At-Tabari's own gloss names both figures: the companion of this person, who comes on the Day of Resurrection with a driver and a witness alongside him. Ibn Kathir reports that Ibn Jarir, that is at-Tabari, chose to make the word cover both the driver and the witness, and adds that this view has a sound direction and strength. Ma'arif al-Qur'an reports the same of Ibn Jarir, next to its own reading that the speaker is the witness. These are different identifications, and this article sets them side by side without choosing among them.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় দুজনেরই উল্লেখ আছে: এই মানুষটির সঙ্গী, যে কিয়ামতের দিন আসবে সঙ্গে চালক ও সাক্ষী নিয়ে। ইবন কাসীর জানান, ইবন জারীর, অর্থাৎ তাবারী, শব্দটিকে চালক ও সাক্ষী দুজনের জন্যই ব্যাপক ধরেছেন। ইবন কাসীর সঙ্গে এও বলেন, এ মতের পেছনে যুক্তি আছে, জোরও আছে। মাআরিফুল কুরআনও ইবন জারীরের এই মত উল্লেখ করে, যদিও তার নিজের ব্যাখ্যায় বক্তা হলো সাক্ষী ফেরেশতা। পরিচয় নিয়ে এগুলো ভিন্ন ভিন্ন মত। এ লেখা এগুলোকে পাশাপাশি রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "What the readings share is the voice of a commission completed. In Mujahid's wording, as Ibn Kathir, al-Qurtubi and al-Baghawi all give it, the companion says: this is the one You entrusted to me, wakkaltani. As-Sa'di has him say: I have brought what I was set over. In at-Tabari, Ibn Zayd calls the driver the one who was entrusted with him. Whoever the companion is, he speaks as an appointed agent reporting back to the One who appointed him.",
            "bn": "সব ব্যাখ্যায় একটা জিনিস মেলে: দায়িত্ব শেষ করে জবাবদিহির সুর। ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই মুজাহিদের যে ভাষ্য আনেন, তাতে সঙ্গী বলে: এই সেই মানুষ, যার দায়িত্ব আপনি আমাকে দিয়েছিলেন, ওয়াক্কালতানী। সা'দীর ভাষ্যে সে বলে: যার ভার আমাকে দেওয়া হয়েছিল, তা আমি হাজির করেছি। তাবারী ইবন যায়দের যে বর্ণনা আনেন, তাতে চালক সেই, যাকে মানুষটির দায়িত্ব দেওয়া হয়েছিল। সঙ্গী যে-ই হোক, সে কথা বলে নিযুক্ত প্রতিনিধির মতো, যিনি নিয়োগ দিয়েছেন তাঁর কাছে হিসাব বুঝিয়ে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report That Names Shaytan",
          "bn": "যে বর্ণনায় শয়তানের কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records something further. After giving Mujahid's reading, in which the companion brings the person and the register of his deeds, he adds: and from Mujahid also, his companion is the one assigned to him from among the devils. So a single authority is reported with both identifications, and al-Qurtubi preserves the second without weighing it. This matters because the same word, qarinuhu, returns four verses later, in 50:27, where the companion says: our Lord, I did not make him transgress.",
            "bn": "কুরতুবী আরও একটি কথা লিখে রাখেন। মুজাহিদের যে ব্যাখ্যায় সঙ্গী মানুষটিকে আর তার আমলের খাতা হাজির করে, তা উল্লেখ করার পর তিনি যোগ করেন: মুজাহিদ থেকে এও বর্ণিত, তার সঙ্গী হলো শয়তানদের মধ্য থেকে তার জন্য নিযুক্ত করা সঙ্গী। তাহলে একই ব্যক্তি থেকে দুই রকম পরিচয়ই বর্ণিত হয়েছে। দ্বিতীয়টিকে কুরতুবী কোনো মূল্যায়ন ছাড়াই রেখে দেন। কথাটা গুরুত্বপূর্ণ, কারণ কারীনুহু শব্দটি চারটি আয়াত পরে ৫০:২৭-এ আবার আসে। সেখানে সঙ্গী বলে: হে আমাদের রব, আমি তাকে সীমালঙ্ঘনে ঠেলে দিইনি।"
          },
          {
            "en": "Ibn Kathir's English abridgement, on 50:27, says that companion is the devil entrusted to every man, according to 'Abdullah ibn 'Abbas, Mujahid, Qatadah and several others. By that reading, two companions stand in view within a few verses: an angel who speaks in 50:23 and a devil who speaks in 50:27. Apart from the report al-Qurtubi preserves, every commentary consulted on 50:23 speaks of an angel here. This article records both reports as they stand and does not decide which companion speaks in this verse.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫০:২৭-এর আলোচনায় বলে, সেখানকার সঙ্গী হলো সেই শয়তান, যাকে প্রত্যেক মানুষের সঙ্গে লাগিয়ে দেওয়া হয়েছে। এ মত আবদুল্লাহ ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও আরও অনেকের। এ পাঠ ধরলে অল্প কয়েক আয়াতের মধ্যে দুজন সঙ্গী চোখে পড়ে: ৫০:২৩-এ কথা বলে একজন ফেরেশতা, আর ৫০:২৭-এ একজন শয়তান। কুরতুবীর রেখে দেওয়া ওই বর্ণনাটি বাদ দিলে, ৫০:২৩-এর যত তাফসীর দেখা হয়েছে, সবগুলোই এখানে ফেরেশতার কথা বলে। এ লেখা দুটি বর্ণনাই যেমন আছে তেমন রাখছে। এ আয়াতে কোন সঙ্গী কথা বলছে, সে ফয়সালা এখানে করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Record or the Man",
          "bn": "আমলনামা, নাকি মানুষটি নিজে"
        },
        "p": [
          {
            "en": "The second question is the phrase ma ladayya, what is with me. Several readings make it the record. Al-Qurtubi glosses it as what I have of the writing of his deeds, prepared and preserved. The Muyassar gives what I have of the register of his deeds, diwan 'amalih. Ma'arif al-Qur'an translates with a bracket: this is what I have with me, ready to be presented as his record of deeds. At-Tabari's gloss leaves the object unnamed: this which is with me is prepared and kept.",
            "bn": "দ্বিতীয় প্রশ্ন মা লাদাইয়া কথাটি নিয়ে, অর্থাৎ আমার কাছে যা আছে। কয়েকটি ব্যাখ্যায় এর মানে আমলনামা। কুরতুবীর ব্যাখ্যা: তার আমলের যে লিখিত হিসাব আমার কাছে আছে, তা প্রস্তুত ও সংরক্ষিত। মুয়াসসার বলে: তার আমলের দফতর, দীওয়ানু আমালিহ, যা আমার কাছে আছে। মাআরিফুল কুরআন বন্ধনী দিয়ে অনুবাদ করে: আমার কাছে যা আছে, তা প্রস্তুত, তার আমলনামা হিসেবে পেশ করার জন্য। তাবারীর ব্যাখ্যায় জিনিসটির নাম নেই: আমার কাছে যা আছে, তা প্রস্তুত ও সংরক্ষিত।"
          },
          {
            "en": "Mujahid's report reads it as the person. In Ibn Kathir's wording the driver says: this is the son of Adam You entrusted to me; I have brought him. Al-Qurtubi and al-Baghawi give Mujahid with an addition: I have brought him, and brought the register of his deeds. Al-Baghawi also records a view, introduced with it is said, that ma here carries the sense of man, who, the word used for persons. As-Sa'di holds both together: I have brought what I was set over, guarding him and guarding his deeds.",
            "bn": "মুজাহিদের বর্ণনায় এর মানে মানুষটি নিজে। ইবন কাসীরের ভাষায় চালক বলবে: এই সেই আদমসন্তান, যার দায়িত্ব আপনি আমাকে দিয়েছিলেন, আমি তাকে হাজির করেছি। কুরতুবী ও বাগাভী মুজাহিদের কথা আনেন একটু বাড়তি অংশসহ: আমি তাকে হাজির করেছি, তার আমলের দফতরও হাজির করেছি। বাগাভী 'বলা হয়' দিয়ে আরেকটি মতও উল্লেখ করেন: এখানে মা শব্দটি মান অর্থে এসেছে। মান মানে 'যে', মানুষের বেলায় এ শব্দই ব্যবহৃত হয়। সা'দী দুটোকে একসঙ্গে ধরেন: আমাকে যার ভার দেওয়া হয়েছিল, তা আমি হাজির করেছি। আমার ভার ছিল তাকে হেফাজত করা, তার আমলও হেফাজত করা।"
          },
          {
            "en": "Al-Qurtubi adds a further reading under it is said, with no name attached: the meaning is, this is what I have of punishment, present. It sits apart from the others, and he gives it without comment. So the phrase has been read as a record, as a person, as both, and as punishment made ready. The texts consulted for this verse do not settle the matter, and this article does not settle it either.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে আরও একটি ব্যাখ্যা যোগ করেন, কারও নাম ছাড়া: অর্থ হলো, আমার কাছে যে শাস্তি আছে, তা হাজির। ব্যাখ্যাটি বাকিগুলো থেকে আলাদা, আর তিনি এ নিয়ে কোনো মন্তব্য করেন না। তাহলে কথাটির পাঠ দাঁড়াল চার রকম: আমলনামা, মানুষটি, দুটোই একসঙ্গে, আর প্রস্তুত শাস্তি। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো বিষয়টির মীমাংসা করে না। এ লেখাও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added, Nothing Missing",
          "bn": "বাড়তিও নেই, ঘাটতিও নেই"
        },
        "p": [
          {
            "en": "'Atid is the verse's last word, and the commentators gloss it with words of readiness. Al-Baghawi has mu'add muhdar, prepared and brought forward. The Muyassar has prepared, preserved and present. Ibn Kathir has mu'tad muhdar, then adds the phrase that gives the word its weight: bila ziyadah wa la nuqsan, without addition and without deficit. His English abridgement renders it as prepared and completed without addition or deletion. Nothing has been slipped in to make the account heavier, and nothing has fallen out to make it lighter.",
            "bn": "আতীদ আয়াতের শেষ শব্দ। তাফসীরকারেরা এর ব্যাখ্যা দেন প্রস্তুতির শব্দ দিয়ে। বাগাভী বলেন মুআদ্দ মুহদার, অর্থাৎ তৈরি করা এবং সামনে হাজির। মুয়াসসার বলে: প্রস্তুত, সংরক্ষিত, উপস্থিত। ইবন কাসীর বলেন মু'তাদ মুহদার, তারপর এমন একটি কথা যোগ করেন যা শব্দটিকে ভারী করে তোলে: বিলা যিয়াদাতিন ওয়া লা নুকসান, কিছু বাড়তি নেই, কিছু ঘাটতিও নেই। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: প্রস্তুত ও পূর্ণাঙ্গ, কিছু যোগও হয়নি, বাদও পড়েনি। হিসাব ভারী করতে কিছু ঢোকানো হয়নি, হালকা করতে কিছু খসেও পড়েনি।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, reads 'atid of the person rather than a page: the person he has taken hold of, whom the driver and the guardian, al-hafiz, brought along together. That gloss keeps the person between his escorts at the moment of handing over. The other glosses keep to the record. Either way the word describes something finished, held ready, waiting only to be presented. The companion is not still gathering evidence when he speaks. Whatever he holds, the gathering was done before the Day began.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ আতীদ শব্দটিকে কাগজ নয়, মানুষটির ওপর প্রয়োগ করেন: যাকে সে ধরে এনেছে, যাকে চালক আর হাফিয, অর্থাৎ রক্ষক, দুজনে মিলে সঙ্গে করে নিয়ে এসেছে। এ ব্যাখ্যায় হস্তান্তরের মুহূর্তে মানুষটি থাকে তার দুই প্রহরীর মাঝখানে। বাকি ব্যাখ্যাগুলো আমলনামার দিকেই থাকে। যেভাবেই পড়া হোক, শব্দটি এমন কিছুর কথা বলে যা সম্পূর্ণ, প্রস্তুত, শুধু পেশ করার অপেক্ষায়। কথা বলার সময় সঙ্গী আর প্রমাণ জোগাড় করছে না। তার হাতে যা-ই থাকুক, জোগাড়ের কাজ সেদিন শুরুর আগেই শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Texts Stop",
          "bn": "তাফসীর যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "This is a scene from the unseen, and the article claims nothing about it beyond what the tafsirs consulted here say. Who the companion is, what the record looks like and how it is handed over are known to us only through these words and the explanations quoted above. No commentary consulted here attaches a hadith to this verse. Ibn Kathir's English abridgement does quote a narration from Imam Ahmad within the passage, but it is placed on the verses about those thrown into the Fire, not on 50:23, so it is not used here.",
            "bn": "এ দৃশ্য গায়েবের জগতের। ওপরে যেসব তাফসীর উদ্ধৃত হয়েছে, তার বাইরে এ লেখা এ নিয়ে কিছুই দাবি করে না। সঙ্গী কে, আমলনামা দেখতে কেমন, কীভাবে তা হস্তান্তর হয়, এসব আমরা জানি শুধু এই শব্দগুলো আর উদ্ধৃত ব্যাখ্যাগুলোর মাধ্যমে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এ অংশের ভেতরে ইমাম আহমাদের একটি বর্ণনা আছে ঠিকই। তবে সেটি রাখা হয়েছে জাহান্নামে নিক্ষিপ্তদের আয়াতগুলোর সঙ্গে, ৫০:২৩-এর সঙ্গে নয়। তাই এখানে তা আনা হয়নি।"
          },
          {
            "en": "As-Sa'di describes the man in this verse as hadha al-mukadhdhib al-mu'rid, this denier who turned away, and the verses after it pass sentence on a described type. That is what the text describes, on that Day, by Allah's own judgment. It licenses nothing against any living person or community, and gives no reader the place of the companion who testifies. The verse is better read as a mirror. In 50:21 every soul comes with a driver and a witness, and every soul includes the reader.",
            "bn": "সা'দী এ আয়াতের মানুষটিকে বলেছেন হাযাল মুকাযযিবুল মু'রিদ, অর্থাৎ এই অস্বীকারকারী, যে মুখ ফিরিয়ে নিয়েছিল। পরের আয়াতগুলো এমন বৈশিষ্ট্যের মানুষের ওপর রায় শোনায়। সেটা সেদিনের কথা, আল্লাহর নিজের বিচারে, যেমন আয়াতে বলা আছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো পাঠককে সাক্ষ্যদাতা সঙ্গীর আসনেও বসায় না। আয়াতটি বরং আয়না হিসেবে পড়াই ভালো। ৫০:২১ বলছে, প্রত্যেক প্রাণ আসবে চালক আর সাক্ষী নিয়ে। সেই প্রত্যেকের মধ্যে পাঠকও আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Filling the File Today",
          "bn": "আজকের পাতা আজই"
        },
        "p": [
          {
            "en": "Read from this side of the Day, the verse turns a future scene into a present fact. On most of the readings above, something is being kept now, by a companion who is with the person, and it will be presented without addition and without deficit. That cuts both ways. Nothing good will be lost from it, however small or unseen by others. Nothing hidden will be missing from it either. The question the verse leaves is not really about the angel. It is about what is being handed to him, day by day.",
            "bn": "সেই দিন আসার আগে, এ পাশ থেকে পড়লে, ভবিষ্যতের দৃশ্যটি হয়ে ওঠে আজকের বাস্তবতা। ওপরের বেশিরভাগ ব্যাখ্যা অনুযায়ী কিছু একটা এখনই সংরক্ষিত হচ্ছে, মানুষের সঙ্গে থাকা এক সঙ্গীর হাতে। আর তা পেশ হবে কোনো বাড়তি বা ঘাটতি ছাড়া। কথাটা দুই দিকেই খাটে। কোনো নেক আমল সেখান থেকে হারাবে না, যত ছোটই হোক, যত লোকচক্ষুর আড়ালেই হোক। আবার লুকানো কিছুও সেখান থেকে বাদ পড়বে না। তাই আয়াতটি যে প্রশ্ন রেখে যায়, তা আসলে ফেরেশতাকে নিয়ে নয়। প্রশ্নটা হলো, দিনের পর দিন আমরা তার হাতে কী তুলে দিচ্ছি।"
          },
          {
            "en": "A practical habit follows from this. Before sleep, ask what today added to the file: words spoken, duties met or missed, kindness given or held back. What was wrong can still be met with tawbah and with repair while the record is open, and what was good can be quietly continued tomorrow. Readiness is the companion's word in the verse, and it can become the reader's word too: to live so that whatever is presented, by whichever companion, is something a person would be content to see.",
            "bn": "এখান থেকে একটা সহজ অভ্যাস তৈরি হয়। ঘুমানোর আগে নিজেকে জিজ্ঞেস করুন, আজ খাতায় কী যোগ হলো। কোন কথা বলেছি, কোন দায়িত্ব পালন করেছি বা এড়িয়ে গেছি, কোথায় দয়া দেখিয়েছি আর কোথায় হাত গুটিয়ে রেখেছি। খাতা যতক্ষণ খোলা, ভুলের জবাব তওবা দিয়ে আর ক্ষতিপূরণ দিয়ে দেওয়া যায়। আর ভালো যা হয়েছে, কাল চুপচাপ তা চালিয়ে যাওয়া যায়। আয়াতে 'প্রস্তুত' কথাটি সঙ্গীর মুখে। পাঠকও কথাটিকে নিজের করে নিতে পারেন: এমনভাবে জীবন কাটানো, যাতে যে সঙ্গীই পেশ করুক, যা পেশ হবে তা দেখে মন সন্তুষ্ট থাকে।"
          },
          {
            "en": "The companion's own conduct offers a second lesson. He returns what he was given charge of, complete, and says so plainly. Each of us has been handed things to keep in the same way: a family, a task at work, a promise, a secret, a portion of wealth. The verse pictures a trust delivered without addition and without deficit. That is a fair measure for our own trusts as well, long before anyone asks us to account for them.",
            "bn": "সঙ্গীর নিজের আচরণেও আরেকটা শিক্ষা আছে। যার দায়িত্ব তাকে দেওয়া হয়েছিল, তা সে পুরোপুরি ফিরিয়ে দেয়, আর সোজাসুজি তা বলেও দেয়। আমাদের প্রত্যেকের হাতেও এভাবে কিছু না কিছু আমানত রাখা আছে: পরিবার, কাজের দায়িত্ব, কোনো ওয়াদা, কারও গোপন কথা, কিছু সম্পদ। আয়াতটি এমন এক আমানতের ছবি আঁকে, যা ফেরত যায় কোনো বাড়তি বা ঘাটতি ছাড়া। কেউ হিসাব চাওয়ার অনেক আগেই নিজের আমানতগুলোকে এই মাপকাঠিতে মেপে দেখা যায়।"
          }
        ]
      }
    ]
  },
  "50:24": {
    "sections": [
      {
        "h": {
          "en": "Sentence After the Testimony",
          "bn": "সাক্ষ্যের পরেই রায়"
        },
        "p": [
          {
            "en": "Alqiya fi jahannama kulla kaffarin 'anid: throw, you two, into Hell every obstinate disbeliever. These are six Arabic words, and they follow directly on 50:23, where the companion presents what he holds, ready. Ibn Kathir names the moment: at that point Allah judges among the creation with justice, and says this. The Muyassar gives the same order of events. Allah says it to the two angels, the driver and the witness, after He has decided between the creatures. The testimony comes first, and the sentence follows it.",
            "bn": "আলকিয়া ফী জাহান্নামা কুল্লা কাফফারিন আনীদ: তোমরা দুজন প্রত্যেক অবাধ্য কাফিরকে জাহান্নামে ছুড়ে ফেলো। আরবিতে মাত্র ছয়টি শব্দ। ঠিক আগের আয়াতে, ৫০:২৩-এ, সঙ্গী তার কাছে যা আছে তা প্রস্তুত অবস্থায় হাজির করেছে। তার পরপরই এই কথা। মুহূর্তটা কোনটি, ইবন কাসীর তা বলে দেন: তখন আল্লাহ সৃষ্টিকুলের মধ্যে ইনসাফের সঙ্গে ফয়সালা করেন এবং এ কথা বলেন। মুয়াসসারেও ঘটনার ক্রম একই। সৃষ্টির মধ্যে মীমাংসা শেষ করার পর আল্লাহ দুই ফেরেশতাকে, চালক আর সাক্ষীকে, এ হুকুম দেন। আগে সাক্ষ্য, তারপর রায়।"
          },
          {
            "en": "At-Tabari notes that something is left unsaid at the start, dropped because the plain sense shows it: it will be said, throw, or, the Exalted said, throw. As-Sa'di frames it the same way: it will be said to the one who has earned the Fire. The verse opens a short run. 50:25 continues the description of the man, and 50:26 repeats the command with the same dual verb, fa-alqiyahu, so throw him, this time into the severe punishment.",
            "bn": "তাবারী বলেন, আয়াতের শুরুতে একটা কথা উহ্য আছে। বাহ্যিক অর্থই তা বুঝিয়ে দেয় বলে সেটা বলার দরকার পড়েনি: বলা হবে, ছুড়ে ফেলো; অথবা, মহান আল্লাহ বললেন, ছুড়ে ফেলো। সা'দীও একইভাবে ধরেন: যে জাহান্নামের যোগ্য হয়েছে, তার ব্যাপারে বলা হবে। এখান থেকে কয়েকটি আয়াতের একটি ছোট ধারা শুরু। ৫০:২৫ লোকটির বর্ণনা চালিয়ে যায়। ৫০:২৬ সেই একই দ্বিবচন ক্রিয়ায় হুকুমটা আবার দেয়, ফাআলকিয়াহু, তাকে ছুড়ে ফেলো, এবার কঠিন আযাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Angels Given the Order",
          "bn": "দুই ফেরেশতার প্রতি হুকুম"
        },
        "p": [
          {
            "en": "The first question the commentators raise is grammatical. Alqiya is an imperative in the dual, and Ma'arif al-Qur'an notes that it is addressed to two persons. Ibn Kathir reports that the grammarians differed over it, then gives his own judgement: the apparent meaning is that it addresses the driver and the witness. The driver brought the man to the plain of reckoning, and once the witness had testified against him, Allah ordered the two of them to cast him into the fire of Jahannam, an evil destination.",
            "bn": "তাফসীরকারেরা প্রথম যে প্রশ্ন তোলেন, তা ব্যাকরণের। আলকিয়া দ্বিবচনের আদেশসূচক ক্রিয়া। মাআরিফুল কুরআন জানায়, হুকুমটা দুজনকে লক্ষ্য করে। ইবন কাসীর বলেন, ব্যাকরণবিদেরা এ নিয়ে মতভেদ করেছেন। তারপর নিজের মত দেন: বাহ্যত সম্বোধন চালক আর সাক্ষীর প্রতি। চালক লোকটিকে হিসাবের ময়দানে হাজির করেছে। সাক্ষী যখন তার বিরুদ্ধে সাক্ষ্য দিয়ে শেষ করল, তখন আল্লাহ দুজনকে হুকুম দিলেন তাকে জাহান্নামের আগুনে নিক্ষেপ করতে। কত নিকৃষ্ট সেই ঠিকানা!"
          },
          {
            "en": "Several others hold the same reading. The Muyassar names the two angels outright, the driver and the witness. Ma'arif says it appears Allah will say these words to the Sa'iq and Shahid angels, and adds that some other scholars explain it differently. Al-Baghawi reports az-Zajjaj: this is a command to the driver and the witness. Al-Qurtubi allows that the dual may be meant literally, Allah addressing the two angels, and records under it is said that the words go to the driver and the keeper, al-hafiz.",
            "bn": "আরও কয়েকজন এ মতেই আছেন। মুয়াসসার সরাসরি দুই ফেরেশতার নাম নেয়: চালক আর সাক্ষী। মাআরিফুল কুরআনের ভাষায়, মনে হয় আল্লাহ এ কথা বলবেন সায়িক ও শাহীদ ফেরেশতাদ্বয়কে। সঙ্গে এটাও জানায় যে অন্য কিছু আলেম ভিন্ন ব্যাখ্যা দিয়েছেন। বাগাভী যাজ্জাজের মত আনেন: এটা চালক আর সাক্ষীর প্রতি আদেশ। কুরতুবী সম্ভাবনা রাখেন যে দ্বিবচনটা আক্ষরিক অর্থেই, অর্থাৎ আল্লাহ দুই ফেরেশতাকে সম্বোধন করছেন। 'বলা হয়' দিয়ে তিনি আরেকটি মতও লিখেছেন: কথাটা চালক আর রক্ষক, আল-হাফিযের প্রতি।"
          },
          {
            "en": "Al-Baghawi adds one more identification, also under it is said: the two are al-mutalaqqiyan, the two receivers, the same word the surah uses in 50:17 for the pair who take down what a person does. On this reading the two who recorded are the two who carry out the sentence. Whether the companion of 50:23 is the driver, the witness or both is set out in that verse's own article and is not retold here.",
            "bn": "বাগাভী 'বলা হয়' দিয়ে আরও একটি পরিচয় যোগ করেন: এরা দুজন আল-মুতালাক্কিয়ান, দুই গ্রহণকারী। সূরাটি ৫০:১৭-তে ঠিক এ শব্দই ব্যবহার করেছে সেই দুজনের জন্য, যারা মানুষের কাজ লিখে নেয়। এ ব্যাখ্যায় যারা লিখে রেখেছিল, রায় কার্যকরও করছে তারাই। ৫০:২৩-এর সঙ্গী চালক, সাক্ষী, নাকি দুজনই, সে আলোচনা ওই আয়াতের নিজস্ব লেখায় আছে, এখানে আর বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Speaking to One as Two",
          "bn": "একজনকে দুজনের ভাষায় ডাকা"
        },
        "p": [
          {
            "en": "A second group of readings takes the dual as addressed to one person. Al-Qurtubi reports al-Khalil and al-Akhfash: it is eloquent Arab speech to address a single man with the wording for two, as when one says to him, in the dual, saddle her and drive her on. Al-Baghawi calls it the custom of the Arabs and gives the same kind of example. Ibn Kathir records that some grammarians called it the usage of certain Arabs, and that al-Hajjaj is reported to have said to a single guard, strike his neck, with the verb in the dual.",
            "bn": "আরেক দল ব্যাখ্যা বলে, দ্বিবচন হলেও সম্বোধন একজনের প্রতি। কুরতুবী খলীল ও আখফাশের কথা আনেন: একজন মানুষকে দুজনের শব্দে সম্বোধন করা আরবদের বিশুদ্ধ ভাষারীতি। যেমন একজনকেই দ্বিবচনে বলা হয়, উটনীর পিঠে হাওদা চাপাও, ওকে হাঁকাও। বাগাভী একে আরবদের অভ্যাস বলেন এবং একই রকম উদাহরণ দেন। ইবন কাসীর জানান, কিছু ব্যাকরণবিদের মতে এটা কোনো কোনো আরব গোত্রের ভাষারীতি। বর্ণিত আছে, হাজ্জাজ একজন প্রহরীকে বলতেন, এর গর্দান মারো, আর ক্রিয়াটা থাকত দ্বিবচনে।"
          },
          {
            "en": "Al-Farra', as al-Qurtubi and al-Baghawi both report him, gives a reason from desert life. The fewest helpers a man has with his camels and sheep are two, and on a journey his company is the same, so speech to one ran on as if to his two companions. That, he says, is why poets open with khalilayya, my two friends. At-Tabari and al-Qurtubi both quote Imru' al-Qays: my two friends, take me past Umm Jundab. The address to two had become a way of speaking to one.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ফাররার কথা আনেন। তিনি এর কারণ খোঁজেন মরুজীবনে। উট আর ভেড়া চরাতে একজন মানুষের সবচেয়ে কম সাহায্যকারীও দুজন। সফরেও তার সঙ্গী অন্তত এ কজনই। তাই একজনের সঙ্গে কথা বললেও ভাষা চলত যেন তার দুই সঙ্গীকে বলা হচ্ছে। তাঁর মতে এ কারণেই কবিরা শুরু করেন খালীলাইয়া, হে আমার দুই বন্ধু, বলে। তাবারী ও কুরতুবী দুজনেই ইমরুল কায়সের পঙক্তি উদ্ধৃত করেন: হে আমার দুই বন্ধু, আমাকে উম্মে জুনদুবের পাশ দিয়ে নিয়ে চলো। দুজনকে ডাকার রীতি এভাবে একজনকে ডাকার ভাষা হয়ে গিয়েছিল।"
          },
          {
            "en": "At-Tabari gives this as the second of his two ways of reading the verse. He takes it from one of the scholars of Arabic, who said he had heard such speech from the Arabs themselves and cited lines of poetry for it. Before setting out either way, at-Tabari frames the problem in one sentence: the command went out to the companion, a word singular in form, in wording that addresses two. On this second way there is no second angel to look for. The meaning of the command is unchanged, but its hearer becomes one.",
            "bn": "তাবারী একে আয়াত বোঝার তাঁর দুটি পথের দ্বিতীয়টি হিসেবে দেন। কথাটা তিনি নেন আরবি ভাষার এক পণ্ডিতের কাছ থেকে, যিনি বলেছেন আরবদের মুখেই এমন কথা শুনেছেন, আর এর পক্ষে কবিতার পঙক্তিও উদ্ধৃত করেছেন। দুটি পথ খোলার আগে তাবারী সমস্যাটা এক বাক্যে বলে নেন: হুকুমটা গিয়েছে সঙ্গীর প্রতি, শব্দটা একবচনের, অথচ সম্বোধন দুজনের রূপে। এই দ্বিতীয় পথে আর কোনো দ্বিতীয় ফেরেশতা খোঁজার দরকার পড়ে না। হুকুমের অর্থ বদলায় না, শুধু শ্রোতা দাঁড়ায় একজনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Throw, Then Throw Again",
          "bn": "ছুড়ে ফেলো, আবারও ছুড়ে ফেলো"
        },
        "p": [
          {
            "en": "At-Tabari's first way starts from the word qarin itself. A companion, he says, can carry the sense of two, like rasul, messenger, a noun whose single form serves for one, for two and for many. The dual verb then follows the meaning rather than the form of the word. Al-Qurtubi records the same idea under it is said: the word qarin is used for a group and for a pair.",
            "bn": "তাবারীর প্রথম পথ শুরু হয় কারীন শব্দটি থেকেই। তিনি বলেন, সঙ্গী শব্দে দুজনের অর্থও থাকতে পারে, যেমন রাসূল। এমন বিশেষ্যের একবচনের রূপই একজন, দুজন ও বহুজন সবার জন্য চলে। তখন দ্বিবচন ক্রিয়াটি শব্দের রূপ নয়, অর্থের অনুসরণ করে। কুরতুবীও 'বলা হয়' দিয়ে একই কথা লিখেছেন: কারীন শব্দ দল আর জোড়া দুটোর জন্যই ব্যবহৃত হয়।"
          },
          {
            "en": "A third explanation makes the doubling itself the point. Al-Qurtubi reports al-Mazini: alqiya points to alqi alqi, throw, throw. Al-Mubarrad says the same more fully: it is a dual of emphasis, its meaning is throw, throw, and the one dual verb stands in place of the repetition. On this reading the form carries a command given twice over, packed into a single word, and the number of hearers is no longer the question. What the dual adds, on this view, is emphasis: the order is said once and heard as if repeated.",
            "bn": "তৃতীয় ব্যাখ্যায় দ্বিগুণ রূপটাই মূল কথা। কুরতুবী মাযিনীর মত আনেন: আলকিয়া বোঝায় আলকি আলকি, ছুড়ে ফেলো, ছুড়ে ফেলো। মুবাররাদ আরেকটু খুলে বলেন: এটা জোর দেওয়ার দ্বিবচন। অর্থ হলো ছুড়ে ফেলো, ছুড়ে ফেলো, আর একটিমাত্র দ্বিবচন ক্রিয়া পুনরাবৃত্তির জায়গা নিয়েছে। এ মতে দুবার দেওয়া হুকুম একটি শব্দে গুটিয়ে আছে, আর কজন শুনছে, সে প্রশ্ন তখন আর থাকে না। এ দৃষ্টিতে দ্বিবচনের কাজ জোর দেওয়া: আদেশ বলা হয় একবার, কানে বাজে দুবারের মতো।"
          },
          {
            "en": "The fourth explanation reads the final alif as a nun of emphasis. Al-Qurtubi records under it is said that the original form was alqiyan, with the light nun, which turns into an alif when one pauses, and that the connected reading followed the pause. He adds that al-Hasan read alqiyan with the light nun, comparing wa-la-yakunan min as-saghirin in 12:32 and la-nasfa'an in 96:15. Ibn Kathir reports this view too and calls it far-fetched, because that change happens only in pause. So two commentators weigh the same proposal differently.",
            "bn": "চতুর্থ ব্যাখ্যা শেষের আলিফকে জোর দেওয়ার নূন হিসেবে পড়ে। কুরতুবী 'বলা হয়' দিয়ে লিখেছেন: মূল রূপ ছিল আলকিয়ান, হালকা নূনসহ। থেমে পড়লে সে নূন আলিফ হয়ে যায়, আর মিলিয়ে পড়াকেও থামার নিয়মে পড়া হয়েছে। তিনি জানান, হাসান এখানে হালকা নূনসহ আলকিয়ান পড়েছেন। তুলনা হিসেবে তিনি আনেন ১২:৩২-এর ওয়া লাইয়াকূনান মিনাস সাগিরীন আর ৯৬:১৫-এর লানাসফাআন। ইবন কাসীরও এ মত উল্লেখ করেন, তবে একে দূরবর্তী বলেন, কারণ এমন বদল কেবল থামার সময়েই ঘটে। একই প্রস্তাবকে দুই মুফাসসির দুইভাবে মাপেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Human Companion, Too",
          "bn": "মানুষ সঙ্গীর কথাও আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment on the verse with a different identification. Ibn Zayd, in the narration of Ibn Wahb from him, said the companion here is the man's companion from among humans, and Allah says to that companion: throw. Al-Qurtubi relays it without weighing it, and then moves straight to the grammar. It stands beside the other readings as one more view, attributed to Ibn Zayd alone in the texts consulted here, and nothing further is built on it in this article.",
            "bn": "কুরতুবী এ আয়াতের আলোচনা শুরু করেন ভিন্ন এক পরিচয় দিয়ে। ইবন ওয়াহবের বর্ণনায় ইবন যায়দ বলেছেন, এখানে সঙ্গী মানে মানুষদের মধ্য থেকে তার সঙ্গী, আর আল্লাহ সেই সঙ্গীকেই বলেন: ছুড়ে ফেলো। কুরতুবী মতটা উল্লেখ করেন, মাপজোখ করেন না, তারপর সোজা ব্যাকরণের আলোচনায় চলে যান। অন্য ব্যাখ্যাগুলোর পাশে এটাও একটি মত। এখানে দেখা তাফসীরগুলোর মধ্যে কেবল ইবন যায়দের নামেই এটি এসেছে, আর এ লেখা এর উপর আর কিছু দাঁড় করায় না।"
          },
          {
            "en": "Laid side by side, the readings fall into four groups. One hears two angels, the driver and the witness, and Ibn Kathir calls it the apparent sense, with the Muyassar, Ma'arif and az-Zajjaj beside him. One lets the word companion stand for more than one, as in at-Tabari's first way. One hears a single addressee spoken to in the dual, as al-Khalil, al-Akhfash and al-Farra' describe Arab usage. The last hears emphasis, whether a doubled verb or a nun turned into alif. Each side rests on usage the commentators cite. None of the texts consulted here settles the question by a report, and this article leaves it open.",
            "bn": "পাশাপাশি রাখলে ব্যাখ্যাগুলো চারটি ভাগে পড়ে। এক দল শোনে দুই ফেরেশতাকে, চালক আর সাক্ষী। ইবন কাসীর একে বাহ্যিক অর্থ বলেন, আর তাঁর পাশে আছে মুয়াসসার, মাআরিফুল কুরআন ও যাজ্জাজ। আরেক দল তাবারীর প্রথম পথের মতো সঙ্গী শব্দটিকেই একাধিকের অর্থে নেয়। আরেক দল শোনে একজন শ্রোতাকে, যাকে দ্বিবচনে ডাকা হয়েছে, খলীল, আখফাশ ও ফাররা যেমন আরবদের ভাষারীতির কথা বলেন। শেষ দল শোনে জোর, দ্বিগুণ ক্রিয়া হোক বা আলিফ হয়ে যাওয়া নূন। প্রতিটি মতের পেছনে আছে মুফাসসিরদের উদ্ধৃত ভাষারীতি। এখানে দেখা কোনো তাফসীর কোনো বর্ণনা দিয়ে প্রশ্নটার মীমাংসা করেনি, তাই এ লেখাও প্রশ্নটা খোলা রাখে।"
          },
          {
            "en": "What the readings share is larger than what divides them. On each of them, the command comes from Allah, after the record has been presented and the testimony given, and its content is the same: the person described is cast into Jahannam. The grammar decides who carries out the order. It does not decide whether the order is carried out.",
            "bn": "যেখানে ব্যাখ্যাগুলো মেলে, তা তাদের মতভেদের চেয়ে বড়। প্রতিটি মতেই হুকুম আসে আল্লাহর কাছ থেকে, আমলনামা পেশ আর সাক্ষ্য দেওয়ার পরে। আর হুকুমের বিষয়ও এক: যার বর্ণনা দেওয়া হলো, তাকে জাহান্নামে নিক্ষেপ। ব্যাকরণ ঠিক করে আদেশটা কারা পালন করবে। আদেশ পালন হবে কি না, সে প্রশ্ন ব্যাকরণের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial Grown Into Habit",
          "bn": "অস্বীকার যখন অভ্যাস"
        },
        "p": [
          {
            "en": "The commentators read kaffar as a word of abundance. Ibn Kathir glosses it as much in disbelief and in denying the truth. The Muyassar describes everyone who denies that Allah is the true God, much in disbelief and denial. As-Sa'di has much in disbelief and in stubbornness against the signs of Allah. At-Tabari puts it briefly: every denier of the oneness of Allah. Each describes a settled pattern rather than a passing doubt, a denial repeated until it became the person.",
            "bn": "তাফসীরকারেরা কাফফার শব্দটিকে আধিক্যের অর্থে পড়েন। ইবন কাসীরের ব্যাখ্যায় সে কুফর আর সত্য অস্বীকারে অনেক বেশি। মুয়াসসার বলে, সে এমন প্রত্যেকে, যে অস্বীকার করে যে আল্লাহই সত্য ইলাহ, কুফর আর মিথ্যা প্রতিপন্ন করায় যে সীমাহীন। সা'দীর ভাষায়, কুফরে অনেক বেশি, আল্লাহর আয়াতের বিরুদ্ধে জেদেও অনেক বেশি। তাবারী সংক্ষেপে বলেন: আল্লাহর একত্ব অস্বীকারকারী প্রত্যেকে। কোনোটিই ক্ষণিকের সন্দেহ নয়, সবগুলোই বলে স্থায়ী এক ধরনের কথা, এমন অস্বীকার যা বারবার হতে হতে মানুষটার পরিচয় হয়ে গেছে।"
          },
          {
            "en": "The description continues past this verse. 50:25 and 50:26 add further traits and end with the command repeated, and those verses carry their own discussion. As for narrations, Ibn Kathir's English abridgement, after 50:26, relays from Imam Ahmad a report of Abu Sa'id al-Khudri about the Fire on the Day of Resurrection, with no grading; it is mentioned here only. At-Tirmidhi records one on the same subject from Abu Hurayra (2574), grading it hasan gharib sahih; given the gharib, it too is only mentioned, and no tafsir consulted attaches it to this verse. No sound hadith is attached to 50:24 here.",
            "bn": "বর্ণনা এ আয়াতে থামে না। ৫০:২৫ ও ৫০:২৬ আরও কিছু বৈশিষ্ট্য যোগ করে, শেষে আবার সেই হুকুম। ওই আয়াতগুলোর আলোচনা তাদের নিজেদের জায়গায়। এবার বর্ণনার কথা। ইবন কাসীরের ইংরেজি সংক্ষেপে ৫০:২৬-এর পরে ইমাম আহমাদ থেকে আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা আনা হয়েছে, বিষয় কিয়ামতের দিনের জাহান্নাম। কোনো মান উল্লেখ নেই, তাই এখানে শুধু উল্লেখটুকুই। তিরমিযী (২৫৭৪) একই বিষয়ে আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা এনেছেন এবং একে হাসান গরীব সহীহ বলেছেন। গরীব থাকায় সেটারও শুধু উল্লেখ। দেখা কোনো তাফসীর একে এ আয়াতের সঙ্গে যুক্ত করেনি। মোট কথা, এখানে দেখা উৎসে ৫০:২৪-এর সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Opposing a Truth One Knows",
          "bn": "জেনেশুনে সত্যের বিরোধিতা"
        },
        "p": [
          {
            "en": "'Anid is glossed with more variety. Ibn Kathir: stubborn against the truth, opposing it with falsehood while knowing it. Al-Qurtubi gives Mujahid and 'Ikrima's single word, mu'anid, obstinate. Al-Baghawi gives their wording as one who keeps away from the truth, obstinate towards Allah, and his own gloss is disobedient, turning away from the truth. At-Tabari: the one who swerves from the truth and the path of guidance. As-Sa'di adds a practical edge: much given to sins, daring towards what is forbidden and what is sinful.",
            "bn": "আনীদ শব্দের ব্যাখ্যায় বৈচিত্র্য বেশি। ইবন কাসীর বলেন: সত্যের বিরুদ্ধে গোঁ ধরা, জেনেশুনে বাতিল দিয়ে সত্যের মোকাবেলা করা। কুরতুবী মুজাহিদ ও ইকরিমার এক শব্দের ব্যাখ্যা আনেন: মুআনিদ, হঠকারী। বাগাভী তাঁদের কথা আনেন এভাবে: যে সত্য থেকে দূরে সরে থাকে, আল্লাহর বিরুদ্ধে হঠকারী। বাগাভীর নিজের ব্যাখ্যা: নাফরমান, সত্য থেকে মুখ ফিরিয়ে নেওয়া মানুষ। তাবারীর ভাষায়: যে সত্য আর হিদায়াতের পথ থেকে সরে যায়। সা'দী যোগ করেন বাস্তব জীবনের একটা দিক: গুনাহে ডুবে থাকা, হারাম আর অন্যায়ের ব্যাপারে দুঃসাহসী।"
          },
          {
            "en": "Al-Qurtubi's lexical note makes the knowing explicit. 'Anada ya'nidu 'unudan means he went against the truth and rejected it while recognising it, and such a person is called 'anid; the plural of 'anid is 'unud, like raghif and rughuf. He also records, from some, that the 'anid is whoever turns away from the truth. Read with Ibn Kathir's while knowing it, these two glosses do not describe someone who never met the truth. They describe someone who met it and set himself against it.",
            "bn": "কুরতুবীর শব্দতাত্ত্বিক টীকা জানার দিকটাকে স্পষ্ট করে দেয়। আনাদা ইয়ানিদু উনূদান মানে, সে সত্য চিনেও তার বিরোধিতা করল, তা ফিরিয়ে দিল। এমন লোককে বলা হয় আনীদ। এর বহুবচন উনুদ, যেমন রাগীফ থেকে রুগুফ। কিছু আলেমের মত হিসেবে তিনি এটাও লেখেন: আনীদ সে, যে সত্য থেকে মুখ ফিরিয়ে নেয়। ইবন কাসীরের 'জেনেশুনে' কথাটার সঙ্গে মিলিয়ে পড়লে এ দুটি ব্যাখ্যা এমন কারও কথা বলে না, যে সত্যের দেখাই পায়নি। বলে তার কথা, যে সত্যের দেখা পেয়েছে, তারপর তার বিরুদ্ধে দাঁড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Type, Not a Name",
          "bn": "স্বভাবের ছবি, কারও নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a kind of person by his traits, at a judgement that belongs to Allah alone and comes after testimony, on the Day. It is a description of a type, not a label for anyone living. It licenses no one to call a particular person kaffar 'anid, to treat anyone today as already sentenced, or to act against any person or community on its basis. The scene then moves on: the companion's denial in 50:27, which Ibn Kathir's abridgement links to 14:22, the question put to Hell in 50:30, and the Garden brought near in 50:31.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বৈশিষ্ট্য দিয়ে এক ধরনের মানুষের বর্ণনা দেয়, এমন এক বিচারে যা শুধু আল্লাহর, যা হয় সাক্ষ্যের পরে, কিয়ামতের দিনে। এটা একটি স্বভাবের বর্ণনা, জীবিত কারও গায়ে লাগানোর তকমা নয়। নির্দিষ্ট কাউকে কাফফার আনীদ বলার, আজকের কাউকে আগেই দণ্ডিত ধরে নেওয়ার, কিংবা এর ভিত্তিতে কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত কাউকে দেয় না। দৃশ্যটা এরপর এগিয়ে যায়। ৫০:২৭-এ সঙ্গী দায় অস্বীকার করে, যাকে ইবন কাসীরের সংক্ষেপ ১৪:২২-এর সঙ্গে মেলায়। ৫০:৩০-এ জাহান্নামকে প্রশ্ন, আর ৫০:৩১-এ জান্নাতকে কাছে আনা।"
          },
          {
            "en": "For the reader, the two words name two directions a heart can take, and both begin small. Kaffar is denial repeated until it has become a habit. 'Anid is refusing a truth already recognised, keeping up the argument because yielding would cost something. In this verse the sentence falls after the record and the testimony. Before that Day, the record is still being written, and each time a truth is seen and accepted it is written differently. The time to yield to a known truth is while yielding still counts.",
            "bn": "পাঠকের জন্য শব্দ দুটি হৃদয়ের দুটি গতিপথের নাম, আর দুটোরই শুরু ছোট থেকে। কাফফার হলো সেই অস্বীকার, যা বারবার হতে হতে অভ্যাস হয়ে গেছে। আনীদ হলো চিনে ফেলা সত্যকে ফিরিয়ে দেওয়া, মেনে নিলে কিছু হারাতে হবে বলে তর্ক চালিয়ে যাওয়া। এ আয়াতে রায় আসে আমলনামা আর সাক্ষ্যের পরে। সেই দিনের আগে আমলনামা এখনো লেখা হচ্ছে। যতবার কোনো সত্য চোখে পড়ে আর মানুষ তা মেনে নেয়, লেখাটা ততবার অন্যরকম হয়। যা জানি, তার সামনে মাথা নত করার সময় এখনই, যখন মাথা নত করার মূল্য আছে।"
          }
        ]
      }
    ]
  },
  "50:25": {
    "sections": [
      {
        "h": {
          "en": "A Description Still Running",
          "bn": "বর্ণনা তখনো চলছে"
        },
        "p": [
          {
            "en": "Manna'in lil-khayri mu'tadin murib: a withholder of good, a transgressor, a doubter. The verse is four Arabic words long and carries no verb. It leans on the verse before it, where the command is given to throw into Hell every obstinate disbeliever, and it goes on describing that same man. The Muyassar, whose comment covers 50:24 to 50:26 together, reads it in this way: one speech from Allah, adding one trait to another until the command is repeated. Who receives the command is discussed in the reflection on 50:24.",
            "bn": "মান্নাইল লিল খাইরি মু'তাদিম মুরীব: কল্যাণ আটকে রাখে, সীমা ছাড়ায়, সন্দেহে থাকে। আয়াতটিতে শব্দ মাত্র চারটি, আর এতে কোনো ক্রিয়াপদ নেই। এটি দাঁড়িয়ে আছে আগের আয়াতের উপর। সেখানে প্রত্যেক একগুঁয়ে কাফিরকে জাহান্নামে ছুড়ে ফেলার হুকুম এসেছে, আর এ আয়াত সেই একই মানুষের বর্ণনা চালিয়ে যায়। মুয়াসসারের ব্যাখ্যা ৫০:২৪ থেকে ৫০:২৬ আয়াত একসঙ্গে ধরে, আর সেখানেও এভাবেই পড়া হয়েছে: আল্লাহর একটানা কথা, একটির পর একটি স্বভাব যোগ হচ্ছে, শেষে হুকুমটি আবার আসছে। হুকুমটি কাকে দেওয়া হলো, সে আলোচনা ৫০:২৪ আয়াতের লেখায় আছে।"
          },
          {
            "en": "What this verse adds is how the man lived: what he did with the good he had, how he treated others, and what he was unsure of. The same opening words, manna'in lil-khayri mu'tadin, come again in 68:12, where the last word is athim, sinful, in the place that murib holds here. So it is the ending that sets this verse apart. That comparison is ours, drawn from the wording of the two verses.",
            "bn": "এ আয়াত যা যোগ করে, তা হলো মানুষটি কীভাবে জীবন কাটিয়েছে: হাতের কল্যাণ নিয়ে সে কী করেছে, অন্যদের সঙ্গে কেমন আচরণ করেছে, আর কোন বিষয়ে তার মন স্থির ছিল না। শুরুর এই কথাগুলোই, মান্নাইল লিল খাইরি মু'তাদিন, আবার এসেছে ৬৮:১২ আয়াতে। তবে এখানে যেখানে মুরীব, সেখানে শেষ শব্দটি আসীম, অর্থাৎ গুনাহগার। তাই শেষ শব্দটিই এ আয়াতকে আলাদা করে। এই তুলনা আমাদের নিজেদের, দুটি আয়াতের শব্দ পাশাপাশি রেখে করা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Duty or Every Due",
          "bn": "একটি ফরজ, নাকি সব পাওনা"
        },
        "p": [
          {
            "en": "At-Tabari opens with Qatada, who said that the good in this place is the obligatory zakah. He passes the saying on with its chain and then gives his own judgement. What is right, in his view, is that it means every due owed to Allah, or to a human being, in the man's wealth, and he adds that the good in this place is wealth. Zakah is itself a due on wealth, so the two part only over whether the phrase names one duty or all of them.",
            "bn": "তাবারী শুরু করেন কাতাদার কথা দিয়ে। কাতাদা বলেছেন, এখানে কল্যাণ মানে ফরজ জাকাত। তাবারী কথাটি সনদসহ বর্ণনা করেন, তারপর নিজের মত দেন। তাঁর মতে সঠিক কথা হলো, মানুষটির সম্পদে আল্লাহর বা কোনো মানুষের যত হক পাওনা আছে, সবই এর মধ্যে পড়ে। তিনি আরও বলেন, এখানে কল্যাণ মানে সম্পদ। জাকাত নিজেও সম্পদের উপর একটি হক, তাই দুটি মতের তফাত শুধু এখানে: কথাটি একটি ফরজ বোঝায়, নাকি সব কটি পাওনা।"
          },
          {
            "en": "His argument comes from the general wording. Allah, he writes, said of the man that he withholds good, and did not single out one part of it over another. So the words cover every good that can be withheld from the one who seeks it. That seeker, talibuhu, is worth noticing: a due has someone at the other end of it. The reflection on 100:8 looks at khayr as a word for wealth; here the question is who was left waiting.",
            "bn": "তাঁর যুক্তি আয়াতের সাধারণ শব্দ থেকে। তিনি লেখেন, আল্লাহ বলেছেন মানুষটি কল্যাণ আটকে রাখে, কোনো একটি অংশকে আলাদা করে দেখাননি। কাজেই যে কল্যাণ চাওয়ার মানুষের কাছ থেকে আটকে রাখা যায়, তার সবই এ কথার ভেতরে। এই চাওয়ার মানুষটি, তালিবুহু, খেয়াল করার মতো: প্রতিটি পাওনার ওপাশে একজন কেউ থাকে। খাইর শব্দটি সম্পদ অর্থে কীভাবে আসে, তা ১০০:৮ আয়াতের লেখায় আছে। এখানে প্রশ্ন হলো, কাকে অপেক্ষায় রাখা হয়েছিল।"
          },
          {
            "en": "Others give both answers together. Al-Qurtubi writes that it means the obligatory zakah and every binding due. Al-Baghawi says it is for the obligatory zakah and every due that became binding in his wealth. The Muyassar does not mention zakah by name: the man keeps back the payment of the dues he owes in his wealth. So these texts run from one duty to every duty, and all of them speak of something owed.",
            "bn": "অন্যেরা দুটি উত্তরই একসঙ্গে দেন। কুরতুবী লেখেন, এর মানে ফরজ জাকাত এবং প্রতিটি ওয়াজিব হক। বাগাভী বলেন, ফরজ জাকাত এবং তার সম্পদে যত হক ওয়াজিব হয়েছে সবই। মুয়াসসার জাকাতের নাম নেয় না, শুধু বলে, সম্পদে যেসব হক তার দেওয়ার কথা, তা সে দেয় না। তাহলে এই ব্যাখ্যাগুলো একটি ফরজ থেকে সব পাওনা পর্যন্ত ছড়ানো, আর সবখানেই কথাটা পাওনা জিনিস নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Money Kept Back",
          "bn": "শুধু টাকা আটকে রাখা নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the circle wider. The man does not discharge the dues upon him, and there is in him no kindness, no keeping of ties and no charity: la birra fihi wa-la silata wa-la sadaqah. The first clause is about obligation. The rest is about the ordinary good that passes between people, to relatives and to those in need. The unpaid due is still there, but it now belongs to a larger picture.",
            "bn": "ইবন কাসীর বৃত্তটা আরও বড় করেন। মানুষটি তার উপর থাকা হকগুলো আদায় করে না, আর তার মধ্যে নেই কোনো সদাচার, নেই আত্মীয়তার সম্পর্ক রক্ষা, নেই কোনো সদকা: লা বিররা ফীহি ওয়ালা সিলাতা ওয়ালা সাদাকাহ। প্রথম কথাটি ফরজ দায়িত্ব নিয়ে। বাকিটা সেই সাধারণ ভালোটুকু নিয়ে, যা এক মানুষ থেকে আরেক মানুষের কাছে যায়, আত্মীয়ের কাছে, অভাবীর কাছে। না-দেওয়া পাওনা তো আছেই, তবে ছবিটা এখন আরও বড়।"
          },
          {
            "en": "As-Sa'di does not begin with money. The man withholds the good that is with him, and the greatest of it is faith in Allah, His Books and His messengers. After that he says the man holds back the benefit of his wealth and of his body. Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas, reads the good as Islam, which the man kept from his sons and grandchildren, his brother's children, his family and his kin; it does not name him. These answers stand beside the earlier ones, and this reflection does not choose between them.",
            "bn": "সা'দী টাকা দিয়ে শুরু করেন না। মানুষটি তার কাছে থাকা কল্যাণ আটকে রাখে, আর সেই কল্যাণের সবচেয়ে বড়টি হলো আল্লাহ, তাঁর কিতাব ও তাঁর রাসূলদের প্রতি ঈমান। এরপর তিনি বলেন, সে নিজের সম্পদ ও শরীরের উপকারও আটকে রাখে। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানভীরুল মিকবাসে কল্যাণ মানে ইসলাম: মানুষটি তা থেকে আটকে রেখেছিল নিজের ছেলেদের ও নাতি-নাতনিদের, ভাইয়ের সন্তানদের, পরিবার ও আত্মীয়দের। সেখানে তার নাম বলা হয়নি। এই উত্তরগুলো আগেরগুলোর পাশেই থাকে, এ লেখা কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "With the Tongue, With the Hand",
          "bn": "মুখ দিয়ে, আবার হাত দিয়ে"
        },
        "p": [
          {
            "en": "Mu'tad is someone who oversteps, and at-Tabari says against whom and with what. The man transgresses against people: with his tongue, through foulness and indecency in speech, and with his hand, through assault and violence, unjustly. The tongue is named first, and the insult is counted as an overstepping in the same sentence as the blow. Both of them fall on other people.",
            "bn": "মু'তাদ মানে যে সীমা ছাড়ায়। কার উপর আর কী দিয়ে, তা তাবারী খুলে বলেন। মানুষটি অন্যদের উপর সীমা ছাড়ায়: মুখ দিয়ে, নোংরা ও অশ্লীল কথায়, আর হাত দিয়ে, অন্যায়ভাবে চড়াও হয়ে ও জোর খাটিয়ে। মুখের কথা আগে এসেছে, আর গালি ও আঘাত দুটোকেই এক বাক্যে সীমা ছাড়ানো বলা হয়েছে। দুটোই গিয়ে পড়ে অন্য মানুষের উপর।"
          },
          {
            "en": "As support he quotes Qatada: a transgressor in his speech, his conduct and his affairs. Ibn Kathir reports the same words from Qatada, and al-Qurtubi gives them without a name and adds one word, zalim, a wrongdoer. Al-Baghawi also says wrongdoer and then ties it to belief: one who does not affirm the oneness of Allah. As-Sa'di and the Muyassar name two directions, against the servants of Allah and against His limits.",
            "bn": "সমর্থনে তিনি কাতাদার কথা আনেন: সে সীমা ছাড়ায় কথায়, চালচলনে ও কাজকর্মে। ইবন কাসীরও কাতাদার নামে একই কথা বর্ণনা করেন। কুরতুবী নাম ছাড়াই কথাটি আনেন, সঙ্গে একটি শব্দ যোগ করেন: জালিম। বাগাভীও জালিম বলেন, তারপর সেটিকে বিশ্বাসের সঙ্গে জুড়ে দেন: যে আল্লাহর একত্ব স্বীকার করে না। সা'দী ও মুয়াসসার দুটি দিকের কথা বলেন, আল্লাহর বান্দাদের উপর আর তাঁর সীমারেখার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Closed Hand That Overspends",
          "bn": "আটকানো হাতেই বাড়াবাড়ি খরচ"
        },
        "p": [
          {
            "en": "Before he quotes Qatada, Ibn Kathir takes the word somewhere else. The man is a transgressor, he says, in what he spends and disburses: he goes past the limit in it. This is a different overstepping from at-Tabari's. There it falls on other people, through words and force. Here it lies in the man's own handling of what he has, and nobody else is mentioned. Both readings are on the page, one in Ibn Kathir's own voice and one in Qatada's, and he does not say that one cancels the other.",
            "bn": "কাতাদার কথা আনার আগে ইবন কাসীর শব্দটিকে অন্য দিকে নিয়ে যান। তিনি বলেন, মানুষটি সীমা ছাড়ায় তার খরচে, টাকা কোথায় কীভাবে ঢালে তাতে। তাবারী যে সীমা ছাড়ানোর কথা বলেন, এটি তার থেকে আলাদা। সেখানে তা গিয়ে পড়ে অন্য মানুষের উপর, কথায় ও জোরে। এখানে তা মানুষটির নিজের সম্পদ নাড়াচাড়ার ভেতরে, অন্য কারও উল্লেখ নেই। দুটি ব্যাখ্যাই তাঁর লেখায় আছে, একটি তাঁর নিজের কথায়, আরেকটি কাতাদার কথায়। একটি অন্যটিকে বাতিল করে, এমন কিছু তিনি বলেন না।"
          },
          {
            "en": "Set beside his reading of the first phrase, this makes a striking picture, though joining the two is our observation and not his. The same man does not pay what he owes, and goes past the limit in what he spends. Holding back and overspending look like opposites, yet they fit in one person when the only question he asks is what he wants.",
            "bn": "প্রথম কথাটির ব্যাখ্যার পাশে এটি রাখলে একটা চোখে পড়ার মতো ছবি দাঁড়ায়। তবে দুটিকে জোড়া দেওয়াটা আমাদের পর্যবেক্ষণ, তাঁর নয়। একই মানুষ পাওনা মেটায় না, আবার খরচ করে সীমা ছাড়িয়ে। আটকে রাখা আর বাড়তি খরচ দেখতে উল্টো, কিন্তু একই মানুষের মধ্যে দুটোই এঁটে যায়, যখন তার একমাত্র প্রশ্ন হয় সে নিজে কী চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Was Unsure Of",
          "bn": "কী নিয়ে তার সন্দেহ ছিল"
        },
        "p": [
          {
            "en": "On murib the commentators share one gloss, shakk, one who doubts, and then name different things that he doubts. At-Tabari: the oneness of Allah, and His power over whatever He wills. Al-Qurtubi: tawhid, a reading he attributes to al-Hasan and Qatada, and al-Baghawi too writes that he doubts tawhid. As-Sa'di and the Muyassar name something else, the promise of Allah and His threat. In at-Tabari's own report from Qatada the explanation is a single word, doubting, with nothing said about what is doubted; the object comes from al-Qurtubi's relay.",
            "bn": "মুরীব শব্দে তাফসীরকারদের মূল অর্থ একটাই: শাক্ক, অর্থাৎ যে সন্দেহ করে। তবে কী নিয়ে সন্দেহ, সেখানে তাঁরা আলাদা আলাদা জিনিসের কথা বলেন। তাবারী বলেন, আল্লাহর একত্ব নিয়ে, আর তিনি যা চান তা করার ক্ষমতা নিয়ে। কুরতুবী বলেন তাওহীদ নিয়ে, আর কথাটি তিনি আল-হাসান ও কাতাদার বলে উল্লেখ করেন। বাগাভীও লেখেন, তাওহীদ নিয়ে সন্দেহ। সা'দী ও মুয়াসসার বলেন অন্য কথা: আল্লাহর ওয়াদা ও তাঁর সতর্কবাণী নিয়ে। তাবারী নিজে কাতাদা থেকে যা বর্ণনা করেন, তাতে আছে একটিমাত্র শব্দ, সন্দেহকারী। কী নিয়ে সন্দেহ, তা সেখানে নেই। সেটুকু আসে কুরতুবীর বর্ণনা থেকে।"
          },
          {
            "en": "Both answers fit the surah around them, though the link is ours. In 50:3 the deniers ask whether they will return once they have died and become dust, and that is a doubt about power. In 50:28 Allah says that He had already sent them the warning, al-wa'id, the same word as-Sa'di and the Muyassar use for the threat this man doubts. A person unsure of either has less to hold him back from keeping what is owed or going past the limit.",
            "bn": "দুটি উত্তরই আশপাশের আয়াতের সঙ্গে মেলে, তবে যোগসূত্রটা আমাদের টানা। ৫০:৩ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করে, মরে মাটি হয়ে গেলেও কি তারা আবার ফিরবে? এ সন্দেহ আল্লাহর ক্ষমতা নিয়ে। আর ৫০:২৮ আয়াতে আল্লাহ বলেন, তিনি আগেই তাদের সতর্কবাণী, আল-ওয়াঈদ, পাঠিয়েছিলেন। এই মানুষটি যে সতর্কবাণীতে সন্দেহ করে, তার জন্য সা'দী ও মুয়াসসার এই একই শব্দ ব্যবহার করেন। যে এর কোনো একটি নিয়ে সন্দেহে থাকে, পাওনা আটকে রাখতে বা সীমা ছাড়াতে তার বাধা কমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Doubt Reaches Other People",
          "bn": "সন্দেহ যখন অন্যের মনে ছড়ায়"
        },
        "p": [
          {
            "en": "Ibn Kathir gives murib two sides. The man is doubting in his own affair, and he is murib to whoever looks into his affair. The English abridgement, in a passage that covers 50:23 to 50:29, renders this: he doubts and raises doubts in those who scrutinize his behavior. Al-Qurtubi records the usage behind the second side: it is said araba ar-rajul, and the man is murib, when he brings something that causes suspicion. Al-Baghawi stays with the first side and explains the word as someone who has entered into doubt.",
            "bn": "ইবন কাসীর মুরীব শব্দের দুটি দিক দেখান। মানুষটি নিজের ব্যাপারে সন্দেহে আছে, আবার যে তার ব্যাপারটি খতিয়ে দেখে, তার মনেও সে সন্দেহ জাগায়। ইংরেজি সংক্ষেপটি ৫০:২৩ থেকে ৫০:২৯ আয়াত একসঙ্গে আলোচনা করে, আর সেখানেও এই দুই দিকই আছে: সে সন্দেহ করে, আর যারা তার আচরণ খুঁটিয়ে দেখে তাদের মনে সন্দেহ তোলে। দ্বিতীয় দিকটির পেছনের ব্যবহার কুরতুবী লিখে রাখেন: আরাবার রাজুলু বলা হয়, আর লোকটিকে মুরীব বলা হয়, যখন সে সন্দেহ জাগানোর মতো কিছু করে। বাগাভী থাকেন প্রথম দিকটিতেই। তাঁর ব্যাখ্যায় শব্দটির মানে, যে সন্দেহের ভেতরে ঢুকে পড়েছে।"
          },
          {
            "en": "Elsewhere in the Qur'an the word describes a doubt and not a doubter. It comes with shakk, doubt, in 11:62, 11:110, 14:9, 34:54, 41:45 and 42:14, and the reflections on 11:62 and 34:54 explain what it adds there. Here no shakk stands before it, and the word is said of a person. That is our observation from the wording of the verses, and it sits well beside Ibn Kathir's second side.",
            "bn": "কুরআনের অন্য জায়গায় শব্দটি সন্দেহের বিশেষণ, সন্দেহকারীর নয়। ১১:৬২, ১১:১১০, ১৪:৯, ৩৪:৫৪, ৪১:৪৫ ও ৪২:১৪ আয়াতে এটি এসেছে শাক্ক, অর্থাৎ সন্দেহ শব্দের সঙ্গে। সেখানে শব্দটি কী যোগ করে, তা ১১:৬২ ও ৩৪:৫৪ আয়াতের লেখায় আছে। এখানে আগে কোনো শাক্ক নেই, শব্দটি বলা হয়েছে একজন মানুষকে নিয়ে। আয়াতগুলোর শব্দ দেখে এ পর্যবেক্ষণ আমাদের নিজেদের, আর ইবন কাসীরের দ্বিতীয় দিকটির পাশে এটি ভালোই মানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Portrait, No Living Name",
          "bn": "একটাই ছবি, জীবিত কারও নাম নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends by saying who this is: he is the idolater, and the words of 50:26 point to it, the one who set up another god with Allah. As-Sa'di gathers the whole figure into a sentence: no faith and no good-doing, but disbelief and aggression, doubt and suspicion, miserliness, and taking gods besides the Most Merciful. The traits belong to one portrait. In the comments on this verse read here, no individual is named, no occasion of revelation is given, and no hadith is attached to it.",
            "bn": "কুরতুবী শেষে বলে দেন মানুষটি কে: সে মুশরিক, আর ৫০:২৬ আয়াতের কথাই তা দেখিয়ে দেয়, যে আল্লাহর সঙ্গে অন্য ইলাহ বানিয়েছিল। সা'দী গোটা মানুষটিকে এক বাক্যে তুলে ধরেন: না আছে ঈমান, না আছে ইহসান। আছে কুফর ও সীমালঙ্ঘন, সন্দেহ ও সংশয়, কৃপণতা, আর রহমানকে ছেড়ে অন্য ইলাহ ধরা। স্বভাবগুলো মিলে একটাই ছবি। এ আয়াতের যে ব্যাখ্যাগুলো এখানে পড়া হয়েছে, তাতে কোনো ব্যক্তির নাম নেই, নাজিল হওয়ার কোনো উপলক্ষ নেই, আর আয়াতটির সঙ্গে কোনো হাদীসও জোড়া হয়নি।"
          },
          {
            "en": "The verse describes a type of man at a judgement that belongs to Allah alone, and it licenses nothing against any living person or community. It gives nobody the right to pin these words on a relative, a neighbour or a rival, and this reflection draws from it no ruling about a person who has not paid zakah. Nor does it speak against someone who is troubled by a question of faith and is looking for the answer. The man in this passage is an obstinate denier, and his doubt is named together with that.",
            "bn": "আয়াতটি এক ধরনের মানুষের বর্ণনা দেয়, এমন এক বিচারে যা শুধু আল্লাহর হাতে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আত্মীয়, প্রতিবেশী বা প্রতিপক্ষের গায়ে এই শব্দগুলো সেঁটে দেওয়ার অধিকারও কারও নেই। যে জাকাত দেয়নি, তার ব্যাপারে কোনো বিধানও এ লেখা এখান থেকে বের করছে না। ঈমানের কোনো প্রশ্ন নিয়ে যিনি কষ্টে আছেন আর উত্তর খুঁজছেন, আয়াতটি তাঁর বিরুদ্ধেও কথা বলে না। এখানকার মানুষটি একগুঁয়ে অস্বীকারকারী, আর তার সন্দেহের কথা এসেছে সেই অস্বীকারের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Asking Is Over",
          "bn": "চাওয়ার সময় ফুরানোর আগে"
        },
        "p": [
          {
            "en": "Turned inward, the first phrase asks what is with me that someone else is waiting for. At-Tabari's every due makes the question concrete. The examples are ours: zakah that has fallen due, a worker's wage, a loan the lender is too shy to mention, a share of inheritance nobody has divided. As-Sa'di's mention of the body adds what never shows in a bank balance, such as an hour with a sick parent or a hand with a heavy load.",
            "bn": "নিজের দিকে ফেরালে প্রথম কথাটি জিজ্ঞেস করে, আমার কাছে এমন কী আছে যার জন্য আরেকজন অপেক্ষায়? তাবারীর 'প্রতিটি হক' কথাটি প্রশ্নটাকে হাতের কাছে নিয়ে আসে। উদাহরণগুলো আমাদের: যে জাকাত ফরজ হয়ে গেছে, শ্রমিকের মজুরি, যে ধারের কথা পাওনাদার লজ্জায় তুলতে পারছে না, মিরাসের যে ভাগ আজও বাঁটোয়ারা হয়নি। সা'দী শরীরের কথাও বলেন, আর তাতে যোগ হয় এমন কিছু যা ব্যাংকের হিসাবে ধরা পড়ে না: অসুস্থ মা-বাবার পাশে একটি ঘণ্টা, ভারী বোঝায় একটু হাত লাগানো।"
          },
          {
            "en": "The second word asks where I overstep: in what I say when I am angry, in how I treat someone who cannot answer back, in what I spend on myself. The third asks what I have left unsettled in my own heart, and what my conduct teaches others to doubt. The man in this passage is already at his judgement. The reader is not there yet. The due can still be paid, the harsh word taken back, and the question carried to someone who can help.",
            "bn": "দ্বিতীয় শব্দটি জিজ্ঞেস করে, আমি কোথায় সীমা ছাড়াই: রাগের মাথায় বলা কথায়, যে পাল্টা জবাব দিতে পারে না তার সঙ্গে ব্যবহারে, নাকি নিজের পেছনে খরচে? তৃতীয়টি জিজ্ঞেস করে, নিজের মনে কোন প্রশ্ন ঝুলিয়ে রেখেছি, আর আমার আচরণ দেখে অন্যেরা কী নিয়ে সন্দেহ করতে শিখছে? এ আয়াতের মানুষটি বিচারের সামনে পৌঁছে গেছে। পাঠক এখনো সেখানে পৌঁছাননি। পাওনা এখনো শোধ করা যায়, কড়া কথা ফিরিয়ে নেওয়া যায়, আর প্রশ্নটা নিয়ে যাওয়া যায় এমন কারও কাছে যিনি সাহায্য করতে পারেন।"
          }
        ]
      }
    ]
  },
  "50:27": {
    "sections": [
      {
        "h": {
          "en": "A Denial Before the Accusation",
          "bn": "অভিযোগের আগেই অস্বীকার"
        },
        "p": [
          {
            "en": "Qala qarinuhu rabbana ma atghaytuhu wa lakin kana fi dalalin ba'id: his companion will say, our Lord, I did not make him transgress, but he was himself in far error. The verse has ten Arabic words, and it comes at a fixed point in the hearing of Surah Qaf. In 50:21 every soul arrives with a driver and a witness. In 50:23 a companion says the record is ready. In 50:24 to 50:26 comes the command to throw into Hell the stubborn disbeliever who set up another god beside Allah. Now a companion speaks again, and this time he denies.",
            "bn": "কালা কারীনুহু রব্বানা মা আতগাইতুহু ওয়ালাকিন কানা ফী দালালিম বাঈদ: তার সঙ্গী বলবে, হে আমাদের রব, আমি তাকে সীমালঙ্ঘনকারী বানাইনি, বরং সে নিজেই ছিল বহু দূরের গুমরাহিতে। আরবিতে আয়াতটি ১০ শব্দের। সূরা কাফের বিচারদৃশ্যে এর জায়গা নির্দিষ্ট। ৫০:২১ আয়াতে প্রত্যেক প্রাণ আসে একজন চালক আর একজন সাক্ষী নিয়ে। ৫০:২৩ আয়াতে এক সঙ্গী জানায়, আমলনামা প্রস্তুত। ৫০:২৪ থেকে ৫০:২৬ আয়াতে নির্দেশ আসে, আল্লাহর সঙ্গে অন্য ইলাহ দাঁড় করানো অবাধ্য কাফিরকে জাহান্নামে ফেলে দাও। এবার আবার এক সঙ্গী মুখ খোলে, তবে এবার অস্বীকার করতে।"
          },
          {
            "en": "The verse records only the reply, and the commentators supply what it answers. Ma'arif al-Qur'an says that when the order is given to throw the person into Hell, it seems he will claim the devil led him astray, and that otherwise he would have done righteous deeds; the devil then disowns him. The English abridgement of Ibn Kathir gives the man's words: O Lord, this devil misguided me away from the Remembrance after it came to me. The articles on 50:23 and 50:29 take up the record and the closing verdict. This article stays with the denial.",
            "bn": "আয়াতে আছে শুধু জবাবটা। কিসের জবাব, তা তাফসীরকারেরা পূরণ করে দেন। মাআরিফুল কুরআন বলে, যখন লোকটাকে জাহান্নামে ফেলার হুকুম হবে, মনে হয় সে দাবি করবে, শয়তানই তাকে বিপথে নিয়েছে, নইলে সে নেক আমল করত। তখন শয়তান তার থেকে নিজেকে আলাদা করে নেয়। ইবন কাসীরের ইংরেজি সংক্ষেপে লোকটার কথাও আছে: হে রব, উপদেশ আমার কাছে আসার পর এই শয়তানই আমাকে তা থেকে বিপথে নিয়ে গেছে। আমলনামা আর শেষ রায়ের আলোচনা আছে ৫০:২৩ ও ৫০:২৯ আয়াতের প্রবন্ধে। এই প্রবন্ধ থাকবে অস্বীকারটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Devil Allotted to Him",
          "bn": "তার জন্য নিযুক্ত শয়তান"
        },
        "p": [
          {
            "en": "Most of the commentators consulted identify this companion as a devil. At-Tabari says in his own voice that the companion of this disbeliever, the hinderer of good, is his devil who was assigned to him in the world, kana muwakkalan bihi fi d-dunya. He then gives the reports. From Ibn 'Abbas: his companion is his devil. From Mujahid: the devil allotted to him. From Qatadah, through two chains: his companion is the devil. From ad-Dahhak: his devil. From Ibn Zayd: his companion from the jinn. At-Tabari closes by saying that the people of interpretation spoke along the same lines.",
            "bn": "যাঁদের তাফসীর দেখা হয়েছে, তাঁদের বেশির ভাগের মতে এই সঙ্গী এক শয়তান। তাবারী নিজের ভাষায় বলেন, কল্যাণে বাধা দেওয়া এই কাফিরের সঙ্গী হলো তার শয়তান, দুনিয়াতে যাকে তার সঙ্গে লাগিয়ে দেওয়া হয়েছিল: কানা মুওয়াক্কালান বিহী ফিদ দুনইয়া। তারপর তিনি বর্ণনাগুলো আনেন। ইবন আব্বাস (রাঃ) থেকে: তার সঙ্গী তার শয়তান। মুজাহিদ থেকে: যে শয়তানকে তার জন্য নির্ধারণ করা হয়েছিল। কাতাদা থেকে দুই সূত্রে: তার সঙ্গী শয়তান। দাহহাক থেকে: তার শয়তান। ইবন যায়দ থেকে: জিনদের মধ্য থেকে তার সঙ্গী। শেষে তাবারী বলেন, তাফসীরবিদেরাও এ রকমই বলেছেন।"
          },
          {
            "en": "The other commentaries follow. Ibn Kathir names Ibn 'Abbas, Mujahid, Qatadah and others for the devil who was assigned to him, alladhi wukkila bihi. Al-Qurtubi and al-Baghawi both open with the devil allotted to this disbeliever. The Muyassar has his devil who was with him in the world, and as-Sa'di simply writes: the devil. Ma'arif al-Qur'an explains the word itself. Qarin means one who keeps company with another; in 50:23 it referred to the recording angels, and just as angels accompany a person, a devil is entrusted to every person to call him toward sins. Here, it says, the qarin is that devil.",
            "bn": "অন্য তাফসীরগুলোও একই পথে। ইবন কাসীর ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও আরও কয়েকজনের নাম নিয়ে বলেন, এ সেই শয়তান যাকে তার উপর নিযুক্ত করা হয়েছিল: আল্লাযী উক্কিলা বিহী। কুরতুবী আর বাগাভী দুজনেই শুরু করেন এই কাফিরের জন্য নির্ধারিত শয়তান দিয়ে। মুয়াসসারে আছে: দুনিয়াতে যে শয়তান তার সঙ্গে ছিল। সা'দী লেখেন শুধু: শয়তান। মাআরিফুল কুরআন শব্দটাই খুলে বলে। কারীন মানে যে কারও সঙ্গে সঙ্গে থাকে। ৫০:২৩ আয়াতে শব্দটি বোঝাত আমল লেখার ফেরেশতাদের। ফেরেশতারা যেমন মানুষের সঙ্গে থাকে, তেমনি প্রত্যেক মানুষের উপর একটি শয়তান নিযুক্ত থাকে, যে তাকে গুনাহর দিকে ডাকে। মাআরিফ বলে, এখানে কারীন সেই শয়তান।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Scribe Defending His Pen",
          "bn": "নাকি কলমের পক্ষে লেখক ফেরেশতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi then writes that the companion here is his devil without disagreement, bi-ghayri khtilaf, and attributes that statement to al-Mahdawi. In the very next line he reports a disagreement. Ath-Tha'labi, he says, related from Ibn 'Abbas and Muqatil that the companion is the angel. He adds Sa'id ibn Jubayr's explanation: the disbeliever says, Lord, he added to what he wrote against me, and the angel answers, our Lord, I did not make him transgress, meaning I added nothing against him in the writing.",
            "bn": "এরপর কুরতুবী লেখেন, এখানে সঙ্গী মানে তার শয়তান, এতে কোনো মতভেদ নেই: বিগাইরিখতিলাফ। কথাটা তিনি মাহদাভীর বলে উল্লেখ করেন। ঠিক পরের লাইনেই তিনি একটি ভিন্নমত আনেন। সা'লাবী, তাঁর ভাষ্যে, ইবন আব্বাস (রাঃ) ও মুকাতিল থেকে বর্ণনা করেছেন যে সঙ্গী হলেন ফেরেশতা। সাথে সাঈদ ইবন জুবায়রের ব্যাখ্যাও দেন। কাফির বলবে, হে রব, সে আমার বিরুদ্ধে লেখায় বাড়িয়ে দিয়েছে। ফেরেশতা জবাব দেবেন, হে আমাদের রব, আমি তাকে সীমালঙ্ঘনে ফেলিনি। অর্থাৎ লেখায় তার বিরুদ্ধে আমি কিছুই বাড়াইনি।"
          },
          {
            "en": "Al-Baghawi records the same reading under the names of Ibn 'Abbas, Sa'id ibn Jubayr and Muqatil, with a fuller reply: I added nothing against him, and wrote only what he said and did. So Ibn 'Abbas is reported on both sides, for the devil in at-Tabari's chain and in Ibn Kathir, for the angel in al-Baghawi and in al-Qurtubi's relay. On the second reading the scene runs straight on from 50:23: the scribe presents the record, the man disputes it, and the scribe defends it. Most texts read here give the devil, two relay the angel, and this article leaves both side by side.",
            "bn": "বাগাভীও একই মত আনেন ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবায়র ও মুকাতিলের নামে। সেখানে ফেরেশতার জবাব আরও পূর্ণ: আমি তার বিরুদ্ধে কিছু বাড়াইনি, সে যা বলেছে আর যা করেছে, তা-ই শুধু লিখেছি। ফলে ইবন আব্বাস (রাঃ)-এর নাম দুই দিকেই পাওয়া যায়। তাবারীর সনদে আর ইবন কাসীরে তিনি শয়তানের পক্ষে, বাগাভীতে আর কুরতুবীর উদ্ধৃতিতে ফেরেশতার পক্ষে। দ্বিতীয় মত ধরলে দৃশ্যটা ৫০:২৩ থেকে সোজা এগিয়ে চলে। লেখক ফেরেশতা আমলনামা পেশ করেন, লোকটা আপত্তি তোলে, আর ফেরেশতা নিজের লেখার পক্ষে দাঁড়ান। এ আয়াতে পড়া বেশির ভাগ তাফসীর বলে শয়তান, দুটি তাফসীর ফেরেশতার মত উদ্ধৃত করে। এই প্রবন্ধ দুটো মতই পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Made Whom a Taghi",
          "bn": "কে কাকে তাগী বানাল"
        },
        "p": [
          {
            "en": "Ma atghaytuhu is the heart of the denial. At-Tabari spells it out: I am not the one who made him a taghi, someone who oversteps toward what is not his, and he adds that the overstepping meant here is disbelief in Allah. Ibn Kathir and the Muyassar gloss the verb more simply as ma adlaltuhu, I did not lead him astray. Al-Baghawi doubles it: I did not lead him astray, and I did not seduce him. Ma'arif al-Qur'an renders it: I did not cause him to rebel. On the angel reading the same verb turns toward the page, and means I did not exceed against him in what I wrote.",
            "bn": "অস্বীকারের মূল কথা মা আতগাইতুহু। তাবারী খুলে বলেন: আমি তাকে তাগী বানাইনি, অর্থাৎ এমন লোক যে নিজের সীমা পেরিয়ে যা তার নয় তার দিকে যায়। তিনি যোগ করেন, এখানে সীমা পেরোনো মানে আল্লাহর সঙ্গে কুফরি। ইবন কাসীর আর মুয়াসসার ক্রিয়াটির অর্থ দেন আরও সহজে: মা আদলালতুহু, আমি তাকে পথভ্রষ্ট করিনি। বাগাভী দুটো শব্দ পাশাপাশি রাখেন: আমি তাকে পথভ্রষ্ট করিনি, ফুসলিয়েও নিইনি। মাআরিফুল কুরআনের অনুবাদ: আমি তাকে বিদ্রোহী বানাইনি। ফেরেশতার মত ধরলে একই ক্রিয়া ঘুরে যায় খাতার দিকে। তখন অর্থ দাঁড়ায়: লেখায় আমি তার বিরুদ্ধে সীমা ছাড়াইনি।"
          },
          {
            "en": "On the devil reading, the denial is not a claim of innocence in every sense. Al-Qurtubi's gloss carries the devil's own words further: he was a transgressor by his own choice, and I only called him and he answered me, innama da'awtuhu fa-stajaba li. As-Sa'di gives the reason behind it: I had no authority over him, no proof and no evidence. The devil admits to the calling and denies the making. In al-Qurtubi's phrase he disowned the man and gave him the lie, kadhdhabahu. The companion the man meant to blame answers him before he can press the charge, and answers before Allah.",
            "bn": "শয়তানের মত ধরলে এই অস্বীকার মানে সব দিক থেকে নির্দোষ হওয়ার দাবি নয়। কুরতুবী তাঁর ব্যাখ্যায় শয়তানের মুখের কথাটা আরও খানিকটা এগিয়ে নেন: সে নিজের ইচ্ছাতেই সীমালঙ্ঘনকারী ছিল, আমি শুধু ডেকেছি আর সে আমার ডাকে সাড়া দিয়েছে। ইন্নামা দাআওতুহু ফাসতাজাবা লী। সা'দী এর কারণ বলেন: তার উপর আমার কোনো ক্ষমতা ছিল না, কোনো যুক্তি বা প্রমাণও না। শয়তান ডাকার কথা মানে, বানানোর কথা মানে না। কুরতুবীর ভাষায়, সে লোকটার দায় ঝেড়ে ফেলল আর তাকে মিথ্যা বলে উড়িয়ে দিল: কাযযাবাহু। লোকটা যাকে দোষ দিতে চেয়েছিল, অভিযোগ জোরালো হওয়ার আগেই জবাব আসে তার কাছ থেকে, আর আসে আল্লাহর সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Road That Bent Far Off",
          "bn": "যে পথ বহু দূরে বেঁকে গেল"
        },
        "p": [
          {
            "en": "Wa lakin kana fi dalalin ba'id: but he was in far error. At-Tabari pictures a road: he was on a way that swerved from the path of guidance, and swerved far. The Muyassar keeps the same picture, a road far from the path of guidance. Ibn Kathir describes the man rather than the road: he was astray in himself, receptive to falsehood and stubborn against the truth. As-Sa'di puts the weight on the will: he is the one who went astray and went far from the truth by his own choice, bi-khtiyarih. Al-Qurtubi uses the same word, choice, for his transgression.",
            "bn": "ওয়ালাকিন কানা ফী দালালিম বাঈদ: বরং সে নিজেই ছিল বহু দূরের গুমরাহিতে। তাবারী একটা পথের ছবি আঁকেন। সে চলছিল এমন রাস্তায়, যা হিদায়াতের পথ থেকে সরে গেছে, আর সরে গেছে অনেক দূর। মুয়াসসারও সেই ছবিই রাখে: হিদায়াতের পথ থেকে দূরের এক রাস্তা। ইবন কাসীর রাস্তার বদলে মানুষটার বর্ণনা দেন। সে নিজেই ছিল পথহারা, বাতিল কবুল করতে প্রস্তুত, হকের বিরুদ্ধে একগুঁয়ে। সা'দী জোর দেন ইচ্ছার উপর: সে নিজেই পথ হারিয়েছে আর হক থেকে দূরে সরে গেছে, নিজের ইচ্ছায়, বিখতিয়ারিহী। কুরতুবীও তার সীমালঙ্ঘনের বেলায় একই শব্দ ব্যবহার করেন: ইচ্ছা।"
          },
          {
            "en": "On the angel reading the phrase is read as a road that lasts. Al-Baghawi glosses it as long, an error from which he does not come back to the truth. Ibn Kathir and as-Sa'di both set 14:22 beside the verse, where Satan, once the matter is decided, tells his followers that he had no authority over them except to call, and they answered, so blame yourselves. The article on 50:29 has already set that verse beside this hearing. What it adds here is that the devil's defence is the same in both places: he called, and the answering belonged to them.",
            "bn": "ফেরেশতার মত ধরলে কথাটির অর্থ হয় দীর্ঘ এক পথ। বাগাভীর ব্যাখ্যা: লম্বা গুমরাহি, যেখান থেকে সে আর হকের দিকে ফেরে না। ইবন কাসীর আর সা'দী দুজনেই আয়াতটির পাশে ১৪:২২ রাখেন। সেখানে ফয়সালা হয়ে যাওয়ার পর শয়তান তার অনুসারীদের বলে, তোমাদের উপর আমার কোনো ক্ষমতা ছিল না, আমি শুধু ডেকেছি আর তোমরা সাড়া দিয়েছ, তাই নিজেদেরই দোষ দাও। ৫০:২৯ আয়াতের প্রবন্ধ এই বিচারদৃশ্যের পাশে আয়াতটি আগেই রেখেছে। এখানে তা যা যোগ করে তা হলো, দুই জায়গাতেই শয়তানের সাফাই এক। ডাক এসেছিল তার কাছ থেকে, সাড়া দেওয়াটা ছিল তাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Told So That We Would Know",
          "bn": "জানিয়ে রাখা হলো আগেভাগে"
        },
        "p": [
          {
            "en": "At-Tabari asks why Allah reports this exchange at all, and answers: as a notice to His servants that on the Day of Resurrection they will disown one another. He supports it with two short reports. Ibn Zayd said of the words our Lord, I did not make him transgress: he disowned him. Abu 'Imran said the same in the same Arabic, tabarra'a minhu. As-Sa'di adds what the disowning does: the devil clears himself of the man while loading the man's sin back onto him, hamilan 'alayhi ithmahu. The bond that once worked so closely ends in a single sentence of separation.",
            "bn": "আল্লাহ এই কথোপকথন জানালেন কেন, তাবারী নিজেই সে প্রশ্ন তোলেন। তাঁর উত্তর: বান্দাদের জানিয়ে রাখার জন্য যে কিয়ামতের দিন তারা একে অপরের দায় অস্বীকার করবে। সমর্থনে তিনি দুটি ছোট বর্ণনা আনেন। হে আমাদের রব, আমি তাকে সীমালঙ্ঘনকারী বানাইনি, এ কথা সম্পর্কে ইবন যায়দ বলেছেন: সে তার দায় ঝেড়ে ফেলল। আবু ইমরানের ভাষাও হুবহু এক: তাবাররাআ মিনহু। সা'দী যোগ করেন, এই দায় ঝাড়ার ফল কী। শয়তান নিজেকে মুক্ত করে, আর লোকটার গুনাহ ফিরিয়ে চাপিয়ে দেয় তারই ঘাড়ে: হামিলান আলাইহি ইসমাহু। এত ঘনিষ্ঠ সম্পর্ক শেষ হয় বিচ্ছেদের একটিমাত্র বাক্যে।"
          },
          {
            "en": "Then 50:28: qala la takhtasimu ladayya, He will say, do not dispute before Me, when I had already sent you the warning ahead. The English abridgement of Ibn Kathir says this is addressed to the man and his devil companion together, who are arguing before Him. Al-Qurtubi's text, after the angel reading, leads into the same verse with the words: and then Allah the Exalted will say. On either identification, the next word belongs to Allah, and it closes the quarrel. What the warning was, and what follows it in 50:29, is treated in the article on that verse.",
            "bn": "তারপর ৫০:২৮: কালা লা তাখতাসিমূ লাদাইয়া, তিনি বলবেন, আমার সামনে বিবাদ করো না, আমি তো আগেই তোমাদের কাছে সতর্কবাণী পাঠিয়েছিলাম। ইবন কাসীরের ইংরেজি সংক্ষেপ বলে, কথাটা বলা হবে লোকটা আর তার সঙ্গী শয়তান দুজনকেই, যারা তাঁর সামনে ঝগড়া করছে। কুরতুবীর লেখাতেও ফেরেশতার মত বলার পর এই আয়াতে যাওয়া হয় এ কথায়: তখন আল্লাহ তাআলা বলবেন। সঙ্গী যে-ই হোক, পরের কথাটা আল্লাহর, আর সে কথাতেই বিবাদ থেমে যায়। সতর্কবাণী কী ছিল আর ৫০:২৯ আয়াতে এরপর কী আসে, তা আছে সেই আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration on the Word Qarin",
          "bn": "কারীন শব্দ নিয়ে একটি হাদীস"
        },
        "p": [
          {
            "en": "Sahih Muslim (2814) records from 'Abdullah ibn Mas'ud that the Messenger of Allah ﷺ said: There is none amongst you with whom is not an attache from amongst the jinn (devil). They (the Companions) said: Allah's Messenger, with you too? Thereupon he said: Yes, but Allah helps me against him and so I am safe from his hand and he does not command me but for good. The Arabic word for that attache is qarinuhu, the same word as in this verse. Muslim included the hadith in his Sahih.",
            "bn": "সহীহ মুসলিমে (২৮১৪) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন: তোমাদের প্রত্যেকের সঙ্গেই জিনদের মধ্য থেকে একজন সঙ্গী লাগিয়ে দেওয়া হয়েছে। সাহাবিরা বললেন, হে আল্লাহর রাসূল, আপনার সঙ্গেও? তিনি বললেন, হ্যাঁ, তবে আল্লাহ তার বিরুদ্ধে আমাকে সাহায্য করেন, তাই আমি তার হাত থেকে নিরাপদ, আর সে আমাকে কল্যাণ ছাড়া অন্য কিছুর আদেশ দেয় না। হাদীসে এই সঙ্গীর জন্য যে আরবি শব্দ এসেছে, তা কারীনুহু। এ আয়াতের শব্দও ঠিক তা-ই। ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন।"
          },
          {
            "en": "None of the tafsirs read for this verse quotes this hadith on it, and none reports an occasion of revelation for it. The narration is general, about every person, and is not attached to 50:27. It shows that the word qarin was used for such a companion, nothing more. Muslim also notes that in Sufyan's transmission the wording adds: and his companion from the angels. That variant mentions both companions at once, so it does not settle which of the two speaks in this verse, and this article does not use it to settle the matter.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এখানে এই হাদীস উদ্ধৃত করেনি। কোনোটি আয়াতের শানে নুযূলও উল্লেখ করেনি। হাদীসটি সাধারণ, প্রত্যেক মানুষ সম্পর্কে, ৫০:২৭ আয়াতের সঙ্গে যুক্ত নয়। এ থেকে শুধু এটুকু বোঝা যায় যে এমন সঙ্গীর জন্য কারীন শব্দটি ব্যবহৃত হয়েছে। মুসলিম আরও জানান, সুফইয়ানের বর্ণনায় শব্দ একটু বেশি: এবং ফেরেশতাদের মধ্য থেকে তার সঙ্গী। এই বর্ণনায় দুই সঙ্গীর কথাই একসঙ্গে এসেছে। তাই এ আয়াতে কে কথা বলছে, তার মীমাংসা এটি দিয়ে হয় না, আর এই প্রবন্ধও এটি দিয়ে মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Within Its Scene",
          "bn": "দৃশ্যের সীমার ভেতরেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a man condemned in 50:24 to 50:26 as a stubborn disbeliever who set up another god with Allah, and his companion, on the Day of Resurrection, before Allah's judgement. It licenses nothing against any living person or community. It names nobody in this world, and it gives no reader the standing to point at another person and declare whose companion is speaking for him, or which of the people around us will stand in that hearing.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে, যা এর শব্দে আছে। কিয়ামতের দিন, আল্লাহর বিচারের সামনে, একজন মানুষ, যাকে ৫০:২৪ থেকে ৫০:২৬ আয়াতে আল্লাহর সঙ্গে অন্য ইলাহ দাঁড় করানো অবাধ্য কাফির বলা হয়েছে, আর তার সঙ্গী। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। দুনিয়ার কারও নাম এতে নেই। কারও দিকে আঙুল তুলে কোন সঙ্গী তার হয়ে কথা বলছে, কিংবা আশপাশের কে সেই বিচারে দাঁড়াবে, তা ঘোষণা করার অধিকারও এটি কোনো পাঠককে দেয় না।"
          },
          {
            "en": "The scene also belongs to the unseen. What the companion is, how he was assigned and how he will speak are known only through the verse and the explanations quoted here, and the article claims nothing beyond them. Nor does the verse tell a reader that wrongs done to him by other people do not count. It records one exchange, in which a condemned man and his companion each try to make the other carry the load. Its lesson is aimed at the one who reads it, about the load he carries himself.",
            "bn": "এ দৃশ্য গায়েবেরও অংশ। সঙ্গী আসলে কী, কীভাবে তাকে নিযুক্ত করা হয়েছিল, কীভাবে সে কথা বলবে, তা জানা যায় শুধু আয়াত থেকে আর এখানে উদ্ধৃত ব্যাখ্যাগুলো থেকে। এই প্রবন্ধ এর বাইরে কিছু দাবি করে না। আবার অন্যরা কারও উপর যে অন্যায় করেছে, তা হিসাবে আসবে না, এমন কথাও আয়াতটি বলে না। এতে আছে একটিমাত্র কথোপকথন। দণ্ডিত এক মানুষ আর তার সঙ্গী, দুজনেই চায় বোঝাটা অন্যজনের ঘাড়ে যাক। এর শিক্ষা পাঠকের নিজের জন্য, তার নিজের কাঁধের বোঝা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answering Was Ours",
          "bn": "সাড়াটা ছিল নিজেরই"
        },
        "p": [
          {
            "en": "Read from this side of the Day, the verse removes an excuse before it is needed. On the devil reading, the one who called will deny that he made anything happen, and al-Qurtubi and as-Sa'di name the man's part in one word: his own choice. On the angel reading, the record will be defended as exact, written from what he said and did. Either way, the defence that someone else is to blame does not survive the hearing. The time to give it up is now, while giving it up can still change what is written.",
            "bn": "এ পাড়ের জীবন থেকে পড়লে আয়াতটি প্রয়োজন হওয়ার আগেই একটা অজুহাত সরিয়ে দেয়। শয়তানের মত ধরলে, যে ডেকেছিল সে-ই অস্বীকার করবে যে সে কিছু ঘটিয়েছে। আর লোকটার ভূমিকা কুরতুবী ও সা'দী বলেন এক শব্দে: তার নিজের ইচ্ছা। ফেরেশতার মত ধরলে, আমলনামাকে নির্ভুল বলে রক্ষা করা হবে, কারণ তা লেখা হয়েছে তার কথা আর কাজ থেকেই। যেভাবেই পড়ি, দোষ অন্য কারও, এই সাফাই বিচারে টেকে না। তা ছেড়ে দেওয়ার সময় এখনই, যখন ছেড়ে দিলে লেখাটা এখনো বদলাতে পারে।"
          },
          {
            "en": "A practical habit follows. When a fault comes to light, notice the first sentence that forms, and whether it begins with someone else's name. Friends, family, a mood or a whisper may truly have called, and the narration in Muslim says every person has such a companion. Calling, in the devil's words as al-Qurtubi and as-Sa'di gloss them, is all he had. So name the call honestly, then own the answer: make tawbah to Allah, repair what can be repaired with the person it touched, and keep a distance from the voice that called.",
            "bn": "এ থেকে একটা অভ্যাস দাঁড়ায়। কোনো ভুল ধরা পড়লে মনে প্রথম যে বাক্যটা তৈরি হয়, সেটা খেয়াল করুন। তা কি অন্য কারও নাম দিয়ে শুরু হচ্ছে? বন্ধু, পরিবার, মেজাজ বা কোনো কুমন্ত্রণা হয়তো সত্যিই ডেকেছিল। মুসলিমের হাদীস বলে, প্রত্যেক মানুষের সঙ্গেই এমন সঙ্গী আছে। কিন্তু কুরতুবী ও সা'দীর ব্যাখ্যায় শয়তান নিজেই বলছে, ডাকা ছাড়া তার হাতে আর কিছু ছিল না। তাই ডাকটাকে সৎভাবে চিনে নিন, তারপর সাড়ার দায় নিজের কাঁধে নিন। আল্লাহর কাছে তওবা করুন, যার ক্ষতি হয়েছে তার সঙ্গে যতটা পারা যায় মিটিয়ে নিন, আর যে কণ্ঠ ডেকেছিল তার থেকে দূরে থাকুন।"
          }
        ]
      }
    ]
  },
  "50:29": {
    "sections": [
      {
        "h": {
          "en": "A Quarrel Cut Short",
          "bn": "মাঝপথে থেমে যাওয়া ঝগড়া"
        },
        "p": [
          {
            "en": "In the verses just before, Surah Qaf stages a hearing. In 50:23 a companion says the record is with him, prepared. In 50:24 to 50:26 comes the command to throw into Hell every stubborn disbeliever, the hinderer of good, the transgressor, the doubter who set up another god beside Allah. Then in 50:27 a second companion speaks, and he disowns: Our Lord, I did not make him transgress, but he was himself far astray. In 50:28 Allah answers: do not dispute before Me, when I had already sent you the warning ahead.",
            "bn": "এর আগের আয়াতগুলোতে সূরা কাফ এক বিচারসভার ছবি আঁকে। ৫০:২৩ আয়াতে এক সঙ্গী বলে, আমলনামা তার কাছে প্রস্তুত। ৫০:২৪ থেকে ৫০:২৬ আয়াতে আসে নির্দেশ: প্রত্যেক অবাধ্য কাফিরকে জাহান্নামে নিক্ষেপ কর। সে কল্যাণের পথে বাধা দিত, সীমা ছাড়াত, সন্দেহে ডুবে ছিল, আর আল্লাহর সঙ্গে অন্য ইলাহ দাঁড় করিয়েছিল। এরপর ৫০:২৭ আয়াতে কথা বলে আরেক সঙ্গী, আর সে দায় অস্বীকার করে: হে আমাদের রব, আমি তাকে বিদ্রোহী বানাইনি, সে নিজেই ছিল বহু দূরের গোমরাহিতে। ৫০:২৮ আয়াতে আল্লাহ জবাব দেন: আমার সামনে বাদানুবাদ করো না, সতর্কবাণী তো আমি আগেই পাঠিয়ে দিয়েছিলাম।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement, identifies the companion of 50:27 as the devil assigned to every person, on the authority of Ibn Abbas, Mujahid, Qatadah and several others, and pictures the man saying: Lord, this devil led me away from the Reminder after it had come to me. At-Tabari reads 50:29 as Allah's speech on the Day of Resurrection to the idolaters and their companions from the jinn, at the moment when each disowns the other. The verse is the last word in a quarrel, and it has two clauses: the word is not changed with Me, and I am not unjust to the servants.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৫০:২৭ আয়াতের সঙ্গীকে চিহ্নিত করে সেই শয়তান হিসেবে, যাকে প্রত্যেক মানুষের সঙ্গে লাগিয়ে রাখা হয়েছে। এ কথা তিনি আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও আরও কয়েকজনের সূত্রে। মানুষটির মুখে তিনি তুলে দেন এই অভিযোগ: হে রব, উপদেশ আমার কাছে আসার পরও এই শয়তান আমাকে তা থেকে সরিয়ে নিয়েছে। তাবারী ৫০:২৯ আয়াতকে পড়েন কিয়ামতের দিন মুশরিক আর তাদের জিন সঙ্গীদের প্রতি আল্লাহর বাণী হিসেবে, ঠিক যখন একে অপরের দায় অস্বীকার করছে। ঝগড়ার শেষ কথা এই আয়াত। এর দুটি অংশ: আমার কাছে কথা বদলায় না, আর আমি বান্দাদের প্রতি যুলমকারী নই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Word Stays Unchanged",
          "bn": "কোন কথা বদলায় না"
        },
        "p": [
          {
            "en": "Ma yubaddalu l-qawlu ladayya: the word is not changed with Me. The verb is passive, and the noun carries the definite article: not My word, but the word. What that word is, the commentators answer in more than one way. At-Tabari reports Mujahid's gloss through two chains, and Ibn Kathir repeats it: qad qadaytu ma ana qadin, I have decreed what I decree. On this reading the word is the judgement itself, and the hearing does not reopen it. Ma'arif al-Qur'an paraphrases in the same direction: My decision will certainly be implemented, and it will never be changed.",
            "bn": "মা ইউবাদ্দালুল কাওলু লাদাইয়া: আমার কাছে কথা বদলানো হয় না। কে বদলায়, ক্রিয়াটি তা বলে না। আর শব্দটি হলো নির্দিষ্ট 'কথা', 'আমার কথা' নয়। সেই কথা কোনটি, তাফসীরকারেরা এর একাধিক উত্তর দেন। তাবারী দুটি সনদে মুজাহিদের ব্যাখ্যা উদ্ধৃত করেন, ইবন কাসীরও তা উল্লেখ করেন: কাদ কাদাইতু মা আনা কাদিন, যা ফয়সালা করার তা আমি ফয়সালা করে ফেলেছি। এ পাঠে কথাটি হলো রায় নিজেই। বিচারসভা তা আর নতুন করে খোলে না। মাআরিফুল কুরআনও একই দিকে যায়: আমার সিদ্ধান্ত অবশ্যই কার্যকর হবে, তা কখনো বদলাবে না।"
          },
          {
            "en": "At-Tabari then names the word in his own voice. It is what I said to you in the world, la-amla'anna jahannama mina l-jinnati wa-n-nasi ajma'in, I will surely fill Hell with jinn and people all together, and also My decree that I decreed concerning them in it. Al-Baghawi gives the same identification and labels the quotation as from Surat as-Sajdah; the sentence stands in 32:13. Al-Qurtubi lists this reading as well, introducing it with qila, it is said, and setting another candidate beside it rather than choosing between them.",
            "bn": "এরপর তাবারী নিজের ভাষায় কথাটির নাম বলেন। এ সেই কথা, যা আমি দুনিয়ায় তোমাদের বলেছিলাম: লা-আমলাআন্না জাহান্নামা মিনাল জিন্নাতি ওয়ান্নাসি আজমাঈন, আমি অবশ্যই জিন ও মানুষ মিলিয়ে জাহান্নাম ভরে দেব। সঙ্গে আছে তাদের ব্যাপারে আমার নেওয়া ফয়সালাও। বাগাভীও একই কথা বলেন, আর উদ্ধৃতিটিকে চিহ্নিত করেন সূরা সাজদার আয়াত হিসেবে। বাক্যটি আছে ৩২:১৩ আয়াতে। কুরতুবীও এ পাঠ উল্লেখ করেন 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে শুরু করে। তবে পাশাপাশি আরেকটি সম্ভাবনাও রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "That other reading, also under qila, makes the word Allah's statement in 6:160: whoever comes with a good deed will have its like tenfold, and whoever comes with an evil deed will be recompensed only with its like. The two candidates sound different, one a sentence of punishment and the other a scale of reward, yet al-Qurtubi records both without preferring either, and so does this article. As-Sa'di keeps the clause general: what Allah has said and told cannot possibly fail to come true, for none is truer in speech than Allah, and none truer in what he reports.",
            "bn": "সেই দ্বিতীয় পাঠও 'কীলা' দিয়েই আসে। এতে কথাটি হলো ৬:১৬০ আয়াতে আল্লাহর ঘোষণা: যে নেকি নিয়ে আসবে, সে পাবে তার দশ গুণ, আর যে গুনাহ নিয়ে আসবে, তাকে প্রতিফল দেওয়া হবে শুধু তার সমপরিমাণ। দুটি সম্ভাবনার সুর আলাদা। একটি শাস্তির রায়, অন্যটি প্রতিদানের মাপকাঠি। তবু কুরতুবী দুটিই লেখেন, কোনোটিকে প্রাধান্য দেন না। এ লেখাও তাই কোনোটি বেছে নেয় না। সা'দী অংশটিকে রাখেন ব্যাপক অর্থে: আল্লাহ যা বলেছেন আর যে খবর দিয়েছেন, তার খেলাপ হওয়া অসম্ভব। কারণ কথায় আল্লাহর চেয়ে সত্যবাদী কেউ নেই, খবরেও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No False Word Before Him",
          "bn": "তাঁর সামনে মিথ্যা অচল"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both record a further reading, and it shifts the question from what Allah has said to what is said in His presence. Al-Qurtubi gives it from al-Farra': ma yukdhabu 'indi, no lie is told before Me; nothing is added to what is said and nothing is taken from it, because of My knowledge of the unseen. Al-Baghawi attributes it to a group, calls it the view of al-Kalbi and the choice of al-Farra', and words it this way: no lie is told before Me, and speech is not turned from its true face, because I know the unseen.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই আরেকটি পাঠ উল্লেখ করেন। এতে প্রশ্নটা সরে যায় আল্লাহ কী বলেছেন তা থেকে, তাঁর সামনে কী বলা হচ্ছে সেদিকে। কুরতুবী এটি আনেন ফাররার সূত্রে: মা ইউকযাবু ইনদী, আমার কাছে মিথ্যা বলা যায় না। বলা কথায় কিছু যোগ হয় না, কিছু বাদও পড়ে না, কারণ গায়েবের জ্ঞান আমার আছে। বাগাভী একে একদল আলিমের মত বলে উল্লেখ করেন। তাঁর ভাষায় এটি কালবীর মত, আর ফাররা এটিকেই গ্রহণ করেছেন: আমার কাছে মিথ্যা বলা যায় না, কথাকে তার আসল চেহারা থেকে ঘোরানোও যায় না, কারণ আমি গায়েব জানি।"
          },
          {
            "en": "Al-Baghawi also gives al-Farra''s reason, and it is grammatical. The verse says ma yubaddalu l-qawlu ladayya, the word is not changed in My presence; it does not say ma yubaddalu qawli, My word is not changed. Read this way, the clause answers the quarrel just described: the man's excuse and the companion's denial are both spoken before One who knows what happened, and no rewording will pass. Al-Baghawi puts the first reading in his own voice and this reading under the names of those who held it, and he refutes neither. Both stand side by side here, as they do in his text.",
            "bn": "ফাররার যুক্তিও বাগাভী তুলে ধরেন, আর সে যুক্তি ব্যাকরণের। আয়াতে আছে মা ইউবাদ্দালুল কাওলু লাদাইয়া, আমার সামনে কথা বদলানো হয় না। আয়াত বলেনি মা ইউবাদ্দালু কাওলী, আমার কথা বদলানো হয় না। এভাবে পড়লে অংশটি সরাসরি জবাব দেয় সদ্য বর্ণিত ঝগড়ার। মানুষের অজুহাত আর সঙ্গীর অস্বীকার, দুটোই বলা হচ্ছে এমন একজনের সামনে, যিনি জানেন আসলে কী ঘটেছিল। কথা ঘুরিয়ে বলে সেখানে পার পাওয়া যাবে না। প্রথম পাঠটি বাগাভী দেন নিজের ভাষায়, আর এটি দেন এর প্রবক্তাদের নামে। কোনোটিকেই খণ্ডন করেন না। তাঁর লেখায় যেমন, এখানেও দুটি পাঠ পাশাপাশি থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned Before the Hearing",
          "bn": "শুনানির আগেই সতর্কবাণী"
        },
        "p": [
          {
            "en": "The first clause leans on the verse before it. Wa-qad qaddamtu ilaykum bi-l-wa'id: I had already sent you the warning ahead. Ibn Kathir, in the English abridgement, spells out what that sending was: I have given you sufficient proof through the words of the Messengers, and I have sent down the Divine Books; the evidences, signs and proofs have been established against you. So the word that does not change, on any of the readings above, is not sprung on anyone at the end. It was announced and carried by messengers long before anyone stood up to argue.",
            "bn": "প্রথম অংশটি ভর করে আগের আয়াতের উপর। ওয়া কাদ কাদ্দামতু ইলাইকুম বিল-ওয়াঈদ: সতর্কবাণী তো আমি আগেই তোমাদের কাছে পাঠিয়েছিলাম। সেই পাঠানো কেমন ছিল, ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ তা খুলে বলে। রাসূলদের কথার মাধ্যমে আমি তোমাদের যথেষ্ট প্রমাণ দিয়েছি, আসমানী কিতাব নাজিল করেছি। দলিল, নিদর্শন আর প্রমাণ সবই তোমাদের বিরুদ্ধে প্রতিষ্ঠিত হয়ে গেছে। তাই উপরের যে পাঠই ধরা হোক, যে কথা বদলায় না তা শেষ মুহূর্তে হঠাৎ কারও উপর চাপানো হয়নি। তর্ক করতে কেউ দাঁড়ানোর অনেক আগেই রাসূলরা তা পৌঁছে দিয়েছিলেন।"
          },
          {
            "en": "Three of the commentaries make the condition explicit when they reach the second clause. Ibn Kathir in Arabic and the Muyassar use almost the same sentence: I punish no one except for his own sin, after the proof has been established against him, ba'da qiyami l-hujjati 'alayh. Ma'arif al-Qur'an renders the same thought in English and adds that this is an absolutely fair and just decision. In these texts the warning of 50:28 and the justice of 50:29 belong together. The proof comes first, and only after it does the reckoning come.",
            "bn": "দ্বিতীয় অংশে এসে তিনটি তাফসীর শর্তটা স্পষ্ট করে দেয়। আরবি ইবন কাসীর আর মুয়াসসার প্রায় একই বাক্য ব্যবহার করে: আমি কাউকে শাস্তি দিই না তার নিজের গুনাহ ছাড়া, আর তা-ও তার বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হওয়ার পর, বা'দা কিয়ামিল হুজ্জাতি আলাইহ। মাআরিফুল কুরআন ইংরেজিতে একই কথা বলে, সঙ্গে যোগ করে: এ পুরোপুরি ন্যায়সংগত ও ইনসাফপূর্ণ সিদ্ধান্ত। এসব লেখায় ৫০:২৮ আয়াতের সতর্কবাণী আর ৫০:২৯ আয়াতের ইনসাফ একসঙ্গে বাঁধা। আগে প্রমাণ, তারপর হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Injustice That Is Denied",
          "bn": "যে যুলম অস্বীকার করা হলো"
        },
        "p": [
          {
            "en": "Wa ma ana bi-zallamin li-l-'abid: and I am not unjust to the servants. The Qur'an speaks here in Allah's own first person and denies injustice outright. What exactly is denied, the commentators spell out in concrete terms. At-Tabari: I do not punish any of My creatures for the crime of another, nor do I load on any of them the sin of another and then punish him for it. Ibn Kathir in Arabic and the Muyassar say the same more briefly: I do not punish anyone for another person's sin, but only for his own.",
            "bn": "ওয়া মা আনা বিযাল্লামিল লিল-আবীদ: আর আমি বান্দাদের প্রতি যুলমকারী নই। এখানে আল্লাহ নিজেই 'আমি' বলে কথা বলছেন, আর যুলমকে সরাসরি নাকচ করছেন। ঠিক কোন যুলম নাকচ হলো, তাফসীরকারেরা তা খুলে বলেন বাস্তব ভাষায়। তাবারীর ব্যাখ্যা: আমার কোনো সৃষ্টিকে অন্যের অপরাধে শাস্তি দিই না। কারও কাঁধে অন্যের গুনাহ চাপিয়ে তার জন্য তাকে শাস্তিও দিই না। আরবি ইবন কাসীর আর মুয়াসসার একই কথা বলে আরও সংক্ষেপে: অন্যের গুনাহর জন্য আমি কাউকে শাস্তি দিই না, শাস্তি দিই শুধু তার নিজের গুনাহর জন্য।"
          },
          {
            "en": "Al-Qurtubi gives a slightly different gloss and names its source: I do not punish one who committed no crime, a reading he attributes to Ibn Abbas. Al-Baghawi ties the clause to a consequence: I am not unjust, such that I would punish them without a crime. Taken together, these readings close two doors. No one is punished for nothing, and no one is punished for what someone else did. In a scene where a man and his companion are each trying to shift the weight onto the other, both doors matter, and the verse shuts them in a single sentence.",
            "bn": "কুরতুবীর ব্যাখ্যা একটু ভিন্ন, আর তিনি সূত্রও জানান: যে কোনো অপরাধ করেনি, আমি তাকে শাস্তি দিই না। এ ব্যাখ্যা তিনি ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন। বাগাভী অংশটিকে জুড়ে দেন একটি পরিণতির সঙ্গে: আমি যুলমকারী নই যে বিনা অপরাধে তাদের শাস্তি দেব। এসব ব্যাখ্যা মিলিয়ে দুটি দরজা বন্ধ হয়ে যায়। বিনা কারণে কেউ শাস্তি পাবে না, আর অন্যের কাজের জন্যও কেউ শাস্তি পাবে না। যে দৃশ্যে মানুষ আর তার সঙ্গী দুজনেই বোঝা অন্যের ঘাড়ে ঠেলে দিতে চাইছে, সেখানে দুটি দরজাই জরুরি। আয়াতটি এক বাক্যেই দুটো বন্ধ করে দেয়।"
          },
          {
            "en": "As-Sa'di turns the clause toward the scale: rather, I recompense them for what they did, good and evil; nothing is added to their bad deeds, and nothing is taken from their good deeds. The verse's word is zallam, not the simpler zalim. Why it uses that form is a question the commentaries read for this verse do not take up, and al-Qurtubi only refers back to an earlier discussion of the phrase without repeating it here. This article leaves the question where they leave it, and does not supply an answer of its own or open a debate they did not open.",
            "bn": "সা'দী অংশটিকে ঘুরিয়ে দেন মাপকাঠির দিকে: বরং ভালো-মন্দ যা তারা করেছে, আমি তারই প্রতিদান দিই। তাদের গুনাহর সঙ্গে কিছু যোগ হয় না, তাদের নেকি থেকে কিছু কমানোও হয় না। আয়াতের শব্দটি যাল্লাম, সাধারণ জালিম নয়। কেন এই রূপটি এল, এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে তার কোনোটিই সে প্রশ্নে যায় না। কুরতুবী শুধু জানান যে এর অর্থ নিয়ে আগে আলোচনা হয়ে গেছে, এখানে তার পুনরাবৃত্তি করেন না। এ লেখাও প্রশ্নটিকে সেখানেই রেখে দিচ্ছে। নিজের কোনো উত্তর বানাচ্ছে না, তাঁরা যে বিতর্ক খোলেননি তা-ও খুলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Answers for His Own",
          "bn": "যার যার দায় তার তার"
        },
        "p": [
          {
            "en": "Set these glosses beside the quarrel and the scene sharpens. The man, in Ibn Kathir's picture, blames his devil: this devil led me astray. The devil blames the man: I did not make him transgress; he was himself far astray, accepting falsehood and stubborn against the truth. Ibn Kathir places 14:22 beside the passage, where Satan, once the matter is decided, tells his followers that he had no authority over them except that he called and they answered, so do not blame me, blame yourselves. Each party is trying to make the other carry the load.",
            "bn": "এই ব্যাখ্যাগুলো ঝগড়ার পাশে রাখলে দৃশ্যটা আরও স্পষ্ট হয়। ইবন কাসীরের বর্ণনায় মানুষটি দোষ দেয় তার শয়তানকে: এ-ই আমাকে পথভ্রষ্ট করেছে। শয়তান দোষ দেয় মানুষটিকে: আমি তাকে বিদ্রোহী বানাইনি। সে নিজেই ছিল বহু দূরে পথ হারিয়ে, মিথ্যাকে গ্রহণ করে আর সত্যের বিরুদ্ধে জেদ ধরে। ইবন কাসীর এর পাশে রাখেন ১৪:২২ আয়াত। সেখানে ফয়সালা হয়ে যাওয়ার পর শয়তান তার অনুসারীদের বলে, তোমাদের উপর আমার কোনো ক্ষমতা ছিল না, আমি শুধু ডেকেছিলাম আর তোমরা সাড়া দিয়েছিলে। কাজেই আমাকে দোষ দিয়ো না, নিজেদের দোষ দাও। দুই পক্ষই বোঝাটা অন্যের ঘাড়ে চাপাতে চাইছে।"
          },
          {
            "en": "The answer of 50:29, as at-Tabari, Ibn Kathir and the Muyassar read it, is that the load does not pass from one to another. At-Tabari says the word and the decree stand concerning both parties to the quarrel. This is not a theory of how human choice and divine decree fit together, and the commentators read here offer none on this verse. It is the plainer statement that in this court no one stands in for anyone else, and no one is charged with what he did not do.",
            "bn": "তাবারী, ইবন কাসীর ও মুয়াসসারের পাঠে ৫০:২৯ আয়াতের জবাব হলো, এই বোঝা একজনের কাঁধ থেকে আরেকজনের কাঁধে যায় না। তাবারীর কথায়, কথা আর ফয়সালা ঝগড়ার দুই পক্ষের ব্যাপারেই বহাল থাকে। মানুষের ইচ্ছা আর আল্লাহর তাকদীর কীভাবে মেলে, এ নিয়ে কোনো তত্ত্ব এখানে নেই। এ আয়াতের যেসব তাফসীর পড়া হয়েছে, সেগুলোও এমন কোনো তত্ত্ব দেয় না। কথাটা আরও সরল: এই আদালতে কেউ কারও জায়গায় দাঁড়ায় না, আর যা কেউ করেনি তার দায় তার উপর চাপে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Hearing Does Not License",
          "bn": "এ বিচারদৃশ্য যে অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a hearing on the Day of Resurrection between those condemned in 50:24 to 50:26 and their companions, and it describes only what the text describes. It licenses nothing against any living person or community. It names nobody in this world, and it gives no reader the standing to decide which of the people around them belong to that scene. The sentence in it is spoken by Allah, on a Day that He alone convenes; repeating its words at a neighbour is not the same thing as hearing them for yourself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের এক বিচারদৃশ্যের বর্ণনা দেয়। একদিকে ৫০:২৪ থেকে ৫০:২৬ আয়াতে দণ্ডিত লোকেরা, অন্যদিকে তাদের সঙ্গীরা। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। দুনিয়ার কারও নাম এতে নেই। আশপাশের কোন মানুষ ওই দৃশ্যের অংশ, তা ঠিক করার অধিকারও কোনো পাঠককে এ আয়াত দেয় না। রায় দেন আল্লাহ, এমন এক দিনে যা শুধু তিনিই কায়েম করবেন। এর শব্দ প্রতিবেশীর দিকে ছুড়ে মারা আর নিজে কান পেতে শোনা এক কথা নয়।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith to 50:29 itself, and none reports an occasion of revelation for it, so this article quotes no narration. The abridged Ibn Kathir does cite a report from Imam Ahmad within the same passage, but he gives it on the earlier verses about the stubborn disbeliever, not on this one, and it is left aside here. What the verse offers is its own wording, eight words long in Arabic, and the readings of those who explained it, each given under his own name and none of them silently preferred.",
            "bn": "এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই ৫০:২৯ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করে না, কোনো শানে নুযূলও উল্লেখ করে না। তাই এ লেখায় কোনো বর্ণনা উদ্ধৃত হচ্ছে না। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ একই আলোচনার ভেতরে ইমাম আহমাদের একটি বর্ণনা আনে বটে, তবে তা আগের আয়াতগুলোর প্রসঙ্গে, অবাধ্য কাফিরের আলোচনায়, এ আয়াতে নয়। তাই সেটিও এখানে বাদ রাখা হলো। আয়াতের সম্বল তার নিজের শব্দ, আরবিতে আটটি শব্দ, আর ব্যাখ্যাকারীদের পাঠ। প্রত্যেকটি এসেছে তার প্রবক্তার নামে, কোনোটিকেই চুপচাপ প্রাধান্য দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing It Before That Day",
          "bn": "সেই দিনের আগেই শোনা"
        },
        "p": [
          {
            "en": "For the reader, the order of the two verses matters. The warning of 50:28 was sent ahead, which means it reaches the living. The word that does not change on that Day can be heard now, while hearing it can still change something. Whichever reading of al-qawl a reader follows, Mujahid's settled decree, at-Tabari's stated sentence, the scale of 6:160 that al-Qurtubi records, or al-Farra''s word that cannot be falsified, the time to act on it is before the hearing, not during it, when the only thing left to say is an excuse.",
            "bn": "পাঠকের জন্য আয়াত দুটির ক্রমটাই গুরুত্বপূর্ণ। ৫০:২৮ আয়াতের সতর্কবাণী আগেভাগে পাঠানো হয়েছে, মানে তা জীবিতদের কাছেই পৌঁছায়। যে কথা সেই দিনে বদলাবে না, তা আজই শোনা যায়, আর আজ শুনলে এখনো কিছু বদলানো যায়। আল-কাওল বলতে কেউ বোঝেন মুজাহিদের স্থির ফয়সালা, কেউ তাবারীর উল্লেখ করা রায়, কেউ কুরতুবীর বর্ণিত ৬:১৬০ আয়াতের মাপকাঠি, কেউ ফাররার সেই কথা যা মিথ্যা দিয়ে বদলানো যায় না। যে পাঠই ধরুন, সে অনুযায়ী কাজ করার সময় শুনানির আগে, শুনানির মধ্যে নয়। তখন বলার মতো থাকে শুধু অজুহাত।"
          },
          {
            "en": "The second clause gives a quiet steadiness. The same sentence that closes every excuse also closes every fear of being wronged. If, as as-Sa'di puts it, nothing will be added to a person's bad deeds and nothing taken from the good, then today's effort is not wasted, and the record of 50:23, which Ibn Kathir describes as complete without addition or deletion, is a record kept truly. The response the verse invites is ownership: to stop rehearsing the defence, to call your own fault yours, and to do it while the warning is still only a warning.",
            "bn": "দ্বিতীয় অংশ মনে এক শান্ত স্থিরতা দেয়। যে বাক্য সব অজুহাতের পথ বন্ধ করে, সেই বাক্যই যুলমের শিকার হওয়ার সব ভয়ও দূর করে। সা'দীর কথামতো যদি কারও গুনাহর সঙ্গে কিছু যোগ না হয় আর নেকি থেকে কিছু না কমে, তবে আজকের চেষ্টা বৃথা যায় না। ৫০:২৩ আয়াতের আমলনামা, ইবন কাসীর যাকে বলেন কোনো যোগ-বিয়োগ ছাড়া সম্পূর্ণ, সত্যিকারের হিসাবই রাখে। আয়াতটি তাই ডাকে দায় নেওয়ার দিকে। আত্মপক্ষ সমর্থনের মহড়া থামান। নিজের দোষকে নিজের বলে নাম দিন। আর তা করুন এখনই, যতক্ষণ সতর্কবাণী শুধু সতর্কবাণী হয়ে আছে।"
          }
        ]
      }
    ]
  },
  "50:30": {
    "sections": [
      {
        "h": {
          "en": "The Question Put to Hell",
          "bn": "জাহান্নামকে করা প্রশ্ন"
        },
        "p": [
          {
            "en": "Yawma naqulu li-jahannama hali mtala'ti wa-taqulu hal min mazid: on the Day We say to Hell, are you filled? and it says, is there any more? In Arabic it is nine words, with a question on each side. Just before it, a hearing has ended, with the quarrel closed in 50:28 and 50:29. Just after it, in 50:31, Paradise is brought near. Between the two, Allah speaks to the place itself, and it answers. Al-Qurtubi and al-Baghawi report that Nafi' and Abu Bakr recite yaqulu, He says, for naqulu; either way the speaker is Allah.",
            "bn": "ইয়াওমা নাকূলু লি-জাহান্নামা হালিমতালা'তি ওয়া তাকূলু হাল মিন মাযীদ: সেদিন আমি জাহান্নামকে বলব, তুমি কি ভরে গেছ? সে বলবে, আরও কি আছে? আরবিতে নয়টি শব্দ, দুই পাশে দুটি প্রশ্ন। ঠিক আগেই এক বিচারসভা শেষ হয়েছে, ৫০:২৮ ও ৫০:২৯ আয়াতে ঝগড়ার ইতি টানা হয়েছে। ঠিক পরে ৫০:৩১ আয়াতে জান্নাত কাছে আনা হয়। এই দুইয়ের মাঝখানে আল্লাহ কথা বলেন খোদ জায়গাটির সঙ্গে, আর সে জবাব দেয়। কুরতুবী ও বাগাভী জানান, নাফি' ও আবু বকর নাকূলুর জায়গায় পড়েন ইয়াকূলু, তিনি বলবেন। দুই পাঠেই বক্তা আল্লাহ।"
          },
          {
            "en": "The sentence opens with a time, and the commentators ask what that time belongs to. At-Tabari joins it to the words just before: I am not unjust to the servants, on the Day We say to Hell, are you filled? Al-Qurtubi joins it to the other half of 50:29, the word is not changed with Me on that Day, and also records that a verb may be understood: warn them of the Day. The Muyassar supplies one as well: mention to your people, O Messenger, the Day.",
            "bn": "বাক্যের শুরুতেই একটা সময়ের কথা। সময়টা কিসের সঙ্গে জুড়বে, তাফসীরকারেরা সে প্রশ্ন তোলেন। তাবারী একে জোড়েন ঠিক আগের কথার সঙ্গে: আমি বান্দাদের প্রতি যুলমকারী নই, সেই দিনে, যেদিন জাহান্নামকে বলব, তুমি কি ভরে গেছ? কুরতুবী জোড়েন ৫০:২৯ আয়াতের অন্য অংশের সঙ্গে: সেদিন আমার কাছে কথা বদলাবে না। তিনি এ কথাও আনেন যে এখানে একটা ক্রিয়া উহ্য থাকতে পারে: তাদের সতর্ক করুন সেই দিনের ব্যাপারে। মুয়াসসারও একটা ক্রিয়া বসায়: হে রাসূল, আপনার জাতিকে সেই দিনের কথা বলুন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Keeps a Promise",
          "bn": "ওয়াদা পূরণের প্রশ্ন"
        },
        "p": [
          {
            "en": "What is the question for? Al-Qurtubi answers in four parts: it confirms what Allah had reported, it makes His promise good, it rebukes His enemies, and it alerts all His servants. Al-Baghawi gives the first two. At-Tabari puts the reason in a clause: because of the promise already made to Hell, that He would fill it with jinn and people all together. Ibn Kathir opens his comment the same way. So the question looks back to a word already given.",
            "bn": "প্রশ্নটা কিসের জন্য? কুরতুবীর উত্তরে চারটি অংশ। আল্লাহ যে খবর দিয়েছিলেন, প্রশ্নটা তা সত্য প্রমাণ করে। তাঁর ওয়াদা বাস্তব করে। তাঁর শত্রুদের তিরস্কার করে। আর তাঁর সব বান্দাকে সজাগ করে। বাগাভী বলেন প্রথম দুটি। তাবারী কারণটা বলেন এক কথায়: জাহান্নামকে আগেই ওয়াদা দেওয়া হয়েছিল যে জিন ও মানুষ সবাইকে দিয়ে তা ভরা হবে। ইবন কাসীরও আলোচনা শুরু করেন একইভাবে। প্রশ্নটা তাই ফিরে তাকায় আগে দেওয়া এক কথার দিকে।"
          },
          {
            "en": "As-Sa'di quotes the promise itself here: la-amla'anna jahannama mina l-jinnati wa-n-nasi ajma'in, I will surely fill Hell with jinn and people all together. Those words stand in 32:13, and they also close 11:119. In 38:85 the same promise is spoken to Iblis: with you, and with those of them who follow you. Does all together mean every jinn and every human? The reflection on 32:13 gives at-Tabari's gloss, the people of sins and disbelief among them, and the reflection on 38:85 follows the word follow.",
            "bn": "সা'দী এখানে ওয়াদার শব্দগুলোই তুলে আনেন: লাআমলাআন্না জাহান্নামা মিনাল জিন্নাতি ওয়ান্নাসি আজমাঈন, আমি অবশ্যই জাহান্নাম ভরব জিন ও মানুষ সবাইকে দিয়ে। কথাটা আছে ৩২:১৩ আয়াতে, আবার ১১:১১৯ আয়াতও শেষ হয় এই শব্দে। ৩৮:৮৫ আয়াতে একই ওয়াদা শোনানো হয় ইবলীসকে: তোমাকে দিয়ে, আর তাদের মধ্যে যারা তোমার পিছু নেবে তাদের দিয়ে। সবাই মানে কি প্রতিটি জিন, প্রতিটি মানুষ? ৩২:১৩ আয়াতের আলোচনায় তাবারীর ব্যাখ্যা আছে: তাদের মধ্যে যারা গুনাহ ও কুফরের লোক। আর ৩৮:৮৫ আয়াতের আলোচনা এগোয় পিছু নেওয়া কথাটা ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Given More",
          "bn": "আরও চাওয়ার পাঠ"
        },
        "p": [
          {
            "en": "Is hal min mazid a request? One reading says it is: give me more. At-Tabari sets it out as the second of two views, and under it he places a report from Anas, in which Hell says these words three times, and one from Ibn Zayd. Al-Baghawi gives the reading to Ibn 'Abbas, in the narration of Abu Salih, and names no one else for it. As-Sa'di explains the verse this way too. Hell, he says, goes on seeking an increase of the guilty and the disobedient, out of anger for its Lord and rage at the disbelievers.",
            "bn": "হাল মিন মাযীদ কি চাওয়ার কথা? এক পাঠ বলে, হ্যাঁ: আমাকে আরও দাও। তাবারী দুই মতের মধ্যে এটিকে রাখেন দ্বিতীয় স্থানে। এর নিচে তিনি আনেন আনাসের একটি বর্ণনা, যেখানে জাহান্নাম কথাটা বলে তিনবার, আর ইবন যায়দের একটি বর্ণনা। বাগাভী এই পাঠ দেন আবু সালিহের বর্ণনায় ইবন আব্বাসের নামে, আর কারও নাম করেন না। সা'দীও আয়াতটি এভাবেই বোঝান। তাঁর কথায়, জাহান্নাম অপরাধী ও নাফরমানদের আরও চাইতেই থাকে, নিজের রবের জন্য রাগে আর কাফিরদের উপর ক্ষোভে।"
          },
          {
            "en": "This is at-Tabari's own choice. Of the two sayings, he writes, the one closer to what is right is that it means seeking an increase: is there anything I can be given more of? His reason is the sound report from the Prophet ﷺ, and above all the phrase in it, la tazalu, it does not cease. That phrase, he argues, shows saying following upon saying, so the words are a request and not a denial. Ibn Kathir calls this the apparent sense from the flow of the verse, says the hadiths point to it, and notes that at-Tabari chose it.",
            "bn": "তাবারীর নিজের পছন্দ এটিই। তিনি লেখেন, দুই মতের মধ্যে সঠিক হওয়ার বেশি কাছাকাছি হলো বাড়তি চাওয়ার অর্থ: এমন কিছু কি আছে, যা আমাকে আরও দেওয়া যায়? তাঁর দলিল নবী ﷺ থেকে আসা সহীহ বর্ণনা, বিশেষ করে তার এই কথাটি: লা তাযালু, সে থামে না। তাঁর যুক্তি, এতে বোঝা যায় একটা কথার পর আরেকটা কথা চলছে, কাজেই এটা চাওয়া, না বলা নয়। ইবন কাসীর বলেন, আয়াতের ধারা থেকে এই অর্থই স্পষ্ট, হাদিসগুলোও এদিকেই ইশারা করে। তিনি জানান, তাবারী এটিই বেছে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Place Left in Me",
          "bn": "আর কোনো জায়গা নেই"
        },
        "p": [
          {
            "en": "The other reading hears a no. At-Tabari puts it first: some said the meaning is ma min mazid, there is no more, spoken when Hell is so full that its parts press against each other. He brings it from Ibn 'Abbas by two chains, and from Mujahid, whose version is a short exchange. Allah had promised to fill it, and He says: have I not kept My promise to you? It answers: is there any way in? Al-Baghawi calls it a question of denial, meaning I am full and no spot in me is unfilled, and gives it to 'Ata', Mujahid and Muqatil ibn Sulayman.",
            "bn": "অন্য পাঠ এখানে শোনে একটা না। তাবারী এটিকে রাখেন প্রথমে: কেউ কেউ বলেছেন, এর অর্থ মা মিন মাযীদ, আর বাড়ার কিছু নেই। কথাটা বলা হয় তখন, যখন জাহান্নাম এত ভরা যে তার এক অংশ আরেক অংশে চেপে বসেছে। তিনি এটি আনেন ইবন আব্বাস থেকে দুই সনদে, আর মুজাহিদ থেকে। মুজাহিদের বর্ণনা ছোট্ট এক কথোপকথন। আল্লাহ ওয়াদা করেছিলেন তাকে ভরবেন, তাই বলেন: আমি কি তোমাকে দেওয়া কথা রাখিনি? সে জবাব দেয়: ঢোকার কোনো পথ কি আছে? বাগাভী একে বলেন অস্বীকারের প্রশ্ন, মানে আমি ভরে গেছি, আমার কোনো জায়গা খালি নেই। তিনি এটি দেন আতা, মুজাহিদ ও মুকাতিল ইবন সুলায়মানের নামে।"
          },
          {
            "en": "Ibn Kathir lists for this side Ibn 'Abbas through 'Ikrima, 'Ikrima in his own name, and Mujahid: is there any place in me for more, is there a single way in, I am full. Al-Qurtubi also mentions this sense first, nothing is left in me for any increase, and then allows the other as possible, is there more, so that I may grow? He explains how one phrase can bear both: there is a kind of denial inside a question. Between the two senses he states no preference.",
            "bn": "এ পক্ষে ইবন কাসীর নাম করেন ইকরিমার সূত্রে ইবন আব্বাসের, ইকরিমার নিজের, আর মুজাহিদের: আমার ভেতরে কি আর কিছু রাখার জায়গা আছে? একটা ঢোকার পথও কি আছে? আমি তো ভরে গেছি। কুরতুবীও আগে এই অর্থই বলেন, বাড়তি কিছুর জন্য আমার ভেতরে জায়গা বাকি নেই। তারপর অন্য অর্থটাকেও সম্ভব বলেন: আরও কি আছে, যাতে আমি বাড়ি? একই কথায় দুই অর্থ কীভাবে আঁটে, তা-ও তিনি বোঝান: প্রশ্নের ভেতরে এক ধরনের না লুকিয়ে থাকে। দুই অর্থের কোনটি তাঁর পছন্দ, তা তিনি বলেন না।"
          },
          {
            "en": "Some names stand on both sides: al-Baghawi gives Ibn 'Abbas to the request, and Ibn Kathir counts Ibn Zayd with those who hear that Hell is full. The readings also place the question at different moments. If Hell is asking for more, al-Baghawi says, then are you filled is said before all its people have entered. If it is saying there is no room, Ibn Kathir explains, the question comes at the end, once it has drawn in on itself. The Muyassar's paraphrase holds both moments in turn: is there any increase of jinn and humans, and then, enough, I am full, there is no more room in me.",
            "bn": "কিছু নাম দুই দিকেই আছে: বাগাভী চাওয়ার পাঠটি দেন ইবন আব্বাসের নামে, আর ইবন কাসীর ইবন যায়দকে রাখেন তাঁদের সঙ্গে, যাঁদের মতে জাহান্নাম বলছে সে ভরে গেছে। দুই পাঠে প্রশ্নের মুহূর্তটাও আলাদা। বাগাভী বলেন, জাহান্নাম যদি আরও চায়, তবে তুমি কি ভরে গেছ কথাটা বলা হয় তার সব বাসিন্দা ঢোকার আগে। আর সে যদি বলে জায়গা নেই, তবে ইবন কাসীরের ব্যাখ্যায় প্রশ্নটা আসে শেষে, যখন সে নিজের ভেতরে গুটিয়ে গেছে। মুয়াসসারের ব্যাখ্যায় দুই মুহূর্তই আসে পরপর: জিন ও মানুষের মধ্যে বাড়তি কেউ কি আছে? তারপর: যথেষ্ট, আমি ভরে গেছি, আমার ভেতরে আর জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech, or a Likeness of Speech",
          "bn": "সত্যিই কথা, নাকি উপমা"
        },
        "p": [
          {
            "en": "Does Hell really speak? Among the commentaries read here, al-Qurtubi alone raises this on the verse. He records a saying that nothing is uttered: the words come by way of a likeness, and Hell's visible state is as good as speech, just as a poet has a filled basin say, enough for me, gently now, you have filled my belly. He adds that this is the explanation of Mujahid and others: is there any way into me, I am full. The other saying holds that Allah makes the Fire speak until it says this, as the limbs will be made to speak.",
            "bn": "জাহান্নাম কি সত্যিই কথা বলবে? এখানে যে তাফসীরগুলো পড়া হয়েছে, তার মধ্যে এ আয়াতে প্রশ্নটা তোলেন শুধু কুরতুবী। তাঁর আনা এক মতে, মুখে উচ্চারিত কোনো কথা নেই। কথাটা এসেছে উপমা হিসেবে, জাহান্নামের চোখে দেখা অবস্থাই যেন তার কথা। যেমন এক কবি ভরা হাউজের মুখে কথা বসিয়েছেন: আমার যথেষ্ট হয়েছে, ধীরে, তুমি আমার পেট ভরে দিয়েছ। তিনি যোগ করেন, এটি মুজাহিদ ও অন্যদের ব্যাখ্যা: আমার ভেতরে কি কোনো পথ আছে, আমি তো ভরে গেছি। অন্য মতে, আল্লাহ আগুনকে বাকশক্তি দেবেন, আর সে এ কথা বলবে, যেমন অঙ্গপ্রত্যঙ্গকে কথা বলানো হবে।"
          },
          {
            "en": "He judges the second the sounder, and points back to what he wrote on Surat al-Furqan. There, on 25:12, where the Fire sees people from a distant place and they hear its fury, he likewise judges it sounder that it is the Fire itself that sees them, not its keepers. The speaking of the limbs belongs to other verses, and the reflections on 24:24 and 36:65 follow it. The other commentaries simply report that Allah asks and Hell answers.",
            "bn": "তাঁর বিচারে দ্বিতীয় মতটিই বেশি সঠিক। এ জন্য তিনি সূরা ফুরকানে নিজের আলোচনার দিকে ফিরে তাকাতে বলেন। সেখানে ২৫:১২ আয়াতে আগুন দূর থেকে মানুষকে দেখে, আর তারা তার ক্রোধের আওয়াজ শোনে। সেখানেও তাঁর বিচারে বেশি সঠিক হলো, যে দেখে সে খোদ আগুন, তার প্রহরীরা নয়। অঙ্গপ্রত্যঙ্গের কথা বলার প্রসঙ্গ অন্য আয়াতের, ২৪:২৪ ও ৩৬:৬৫ আয়াতের আলোচনায় তা আছে। অন্য তাফসীরগুলো শুধু জানায়, আল্লাহ জিজ্ঞেস করেন আর জাহান্নাম জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrated as It Came",
          "bn": "যেভাবে এসেছে সেভাবেই"
        },
        "p": [
          {
            "en": "Ibn Kathir cites what al-Bukhari recorded in explaining this very verse. Sahih al-Bukhari 4848, from Anas (RA), that the Prophet ﷺ said: \"The people will be thrown into the (Hell) Fire and it will say: \"Are there any more (to come)?' (50.30) till Allah puts His Foot over it and it will say, 'Qati! Qati! (Enough Enough!)'\" The brackets belong to the published English. The report stands in al-Bukhari's Sahih.",
            "bn": "এ আয়াতের ব্যাখ্যায় বুখারী যা এনেছেন, ইবন কাসীর তা উদ্ধৃত করেন। সহীহ বুখারী ৪৮৪৮, আনাস (রাঃ) থেকে, নবী ﷺ বলেছেন: \"মানুষকে (জাহান্নামের) আগুনে ফেলা হবে, আর সে বলবে: আরও কি (আসার) আছে? (৫০.৩০) যতক্ষণ না আল্লাহ তার উপর তাঁর কদম রাখেন, আর সে বলবে: কাতি! কাতি! (যথেষ্ট, যথেষ্ট!)\" (আমাদের অনুবাদ)। বন্ধনীর কথাগুলো প্রকাশিত ইংরেজি অনুবাদের। বর্ণনাটি আছে বুখারীর সহীহ গ্রন্থে।"
          },
          {
            "en": "At-Tirmidhi's own remark on such narrations comes after a long hadith (2557) that he grades hasan sahih. Many reports like it have come from the Prophet ﷺ, he writes, and among the things they mention is the Foot. The way of the people of knowledge among the imams, such as Sufyan ath-Thawri, Malik ibn Anas, Ibn al-Mubarak, Ibn 'Uyayna, Waki' and others, is that they narrated these things and then said: \"These hadiths are narrated, and we believe in them, and it is not said: how?\" (our translation).",
            "bn": "এ ধরনের বর্ণনা নিয়ে তিরমিযীর নিজের মন্তব্য আছে এক লম্বা হাদিসের (২৫৫৭) পরে, যাকে তিনি বলেন হাসান সহীহ। তিনি লেখেন, নবী ﷺ থেকে এ রকম অনেক বর্ণনা এসেছে, আর সেগুলোতে যা যা উল্লেখ আছে, তার মধ্যে কদমও আছে। সুফিয়ান সাওরী, মালিক ইবন আনাস, ইবনুল মুবারক, ইবন উয়ায়না, ওয়াকী' ও তাঁদের মতো অন্য আলেম ইমামদের পথ হলো, তাঁরা এসব বর্ণনা করেছেন, তারপর বলেছেন: \"এ হাদিসগুলো বর্ণনা করা হয়, আমরা এগুলোতে ঈমান রাখি, আর বলা হয় না: কেমন করে?\" (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "Filled, With No One Wronged",
          "bn": "ভরবে, অথচ কারও উপর যুলম নয়"
        },
        "p": [
          {
            "en": "At-Tabari tied this Day to I am not unjust to the servants, and a narration Ibn Kathir brings here carries the same thought. In Sahih al-Bukhari 4850, from Abu Hurayra (RA), Paradise and the Fire argue, each is told that it will have its fill, and the telling adds that Allah wrongs no one He has created. Part of its wording is quoted in the reflection on 50:31. So the filling of Hell is spoken of together with justice, in the surah and in the hadith alike.",
            "bn": "তাবারী এই দিনকে জুড়েছিলেন আমি বান্দাদের প্রতি যুলমকারী নই কথাটির সঙ্গে। ইবন কাসীর এখানে যে বর্ণনা আনেন, তাতেও একই ভাব। সহীহ বুখারী ৪৮৫০, আবু হুরায়রা (রাঃ) থেকে। সেখানে জান্নাত ও জাহান্নাম তর্ক করে, দুজনকেই জানানো হয় যে তারা ভরবে, আর বর্ণনায় আছে, আল্লাহ তাঁর সৃষ্টির কারও উপর যুলম করেন না। এর কিছু অংশ উদ্ধৃত আছে ৫০:৩১ আয়াতের আলোচনায়। জাহান্নাম ভরার কথা তাই ইনসাফের কথার সঙ্গেই আসে, সূরাতেও, হাদিসেও।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a question and an answer between Allah and Hell on the Day of Resurrection. It licenses nothing against any living person or community. It names no one for whom the Fire is waiting. As-Sa'di's words, the guilty and the disobedient, describe what people did, and give no reader a list. Who among the living will be there is known to Allah alone. To tell a neighbour that Hell is asking for him is to claim a knowledge this verse never put in our hands.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতে যা আছে, আয়াত শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন আল্লাহ ও জাহান্নামের মধ্যে একটি প্রশ্ন ও একটি জবাব। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আগুন কার অপেক্ষায় আছে, তার কোনো নাম এতে নেই। সা'দীর কথা, অপরাধী ও নাফরমান, মানুষের কাজের বর্ণনা, পাঠকের হাতে তুলে দেওয়া কোনো তালিকা নয়। জীবিতদের মধ্যে কে সেখানে থাকবে, তা জানেন শুধু আল্লাহ। প্রতিবেশীকে যদি বলি, জাহান্নাম তোমাকেই চাইছে, তবে এমন জ্ঞানের দাবি করি, যা এ আয়াত আমাদের হাতে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of More",
          "bn": "দুই রকমের আরও"
        },
        "p": [
          {
            "en": "As-Sa'di says at the outset why the scene is told: Allah says this to put fear into His servants. The question goes to Hell, but it is told so that we hear it. Take either reading, and the answer leaves no comfort in numbers. If Hell asks for more, the crowd ahead of me has not used up its room. If it says there is no room, the time for turning back has passed. Fear that comes this early is a kindness, because something can still be done with it.",
            "bn": "দৃশ্যটা কেন শোনানো হলো, সা'দী তা শুরুতেই বলে দেন: আল্লাহ এ কথা বলছেন তাঁর বান্দাদের ভয় দেখাতে। প্রশ্ন করা হচ্ছে জাহান্নামকে, কিন্তু শোনার কথা আমাদের। যে পাঠই ধরুন, ভিড়ের মধ্যে গা ঢাকা দেওয়ার সান্ত্বনা এতে নেই। জাহান্নাম যদি আরও চায়, তবে আমার আগের ভিড় তার জায়গা শেষ করে ফেলেনি। আর যদি বলে জায়গা নেই, তবে ফিরে আসার সময়ও পেরিয়ে গেছে। এত আগে যে ভয় আসে, তা এক রকম দয়া। এ ভয় নিয়ে এখনো কিছু করা যায়।"
          },
          {
            "en": "The surah does not leave the listener with fear alone. The next five verses, 50:31 to 50:35, turn to the mindful. Paradise is brought near to them. It is promised to everyone who keeps returning to Allah and keeps faith with Him, who feared the Most Merciful unseen and came with a heart turned to Him. They are told to enter it in peace, and there they have whatever they wish. The reflections on 50:31, 50:33 and 50:34 follow these verses. So the question put to Hell and the welcome into Paradise stand side by side, and we hear both while we can still turn back.",
            "bn": "সূরাটি শ্রোতাকে শুধু ভয়ের মধ্যে রেখে দেয় না। পরের পাঁচ আয়াত, ৫০:৩১ থেকে ৫০:৩৫, মুত্তাকীদের কথায় যায়। জান্নাত তাদের কাছে আনা হয়। সেই জান্নাতের ওয়াদা এমন প্রত্যেকের জন্য, যে বারবার আল্লাহর দিকে ফেরে আর তাঁর সঙ্গে করা অঙ্গীকার রক্ষা করে, যে না দেখেই দয়াময়কে ভয় করেছে আর তাঁর দিকে ফেরা অন্তর নিয়ে হাজির হয়েছে। তাদের বলা হয় শান্তির সঙ্গে প্রবেশ করতে, আর সেখানে তারা যা চাইবে তা-ই পাবে। ৫০:৩১, ৫০:৩৩ ও ৫০:৩৪ আয়াতের আলোচনায় এসব কথা আছে। জাহান্নামকে করা প্রশ্ন আর জান্নাতে ডেকে নেওয়া তাই পাশাপাশি আছে, আর দুটোই আমরা শুনছি ফিরে আসার সময় থাকতে।"
          },
          {
            "en": "The passage on Paradise also ends on the word that ended Hell's answer. In 50:35 Allah says, and with Us is more, mazid. The reflection on 50:31 hears that echo between Hell's question and Allah's gift. For a reader the two leave something to weigh: what do I keep wanting more of, and towards which of the two is it carrying me? The Qur'an gives words to ask with as well. In 25:65 the servants of the Most Merciful say: Our Lord, turn away from us the punishment of Hell. No commentary read here ties that supplication to this verse; it stands here as close in subject.",
            "bn": "জান্নাতের কথাও শেষ হয় সেই শব্দে, যে শব্দে জাহান্নামের কথা শেষ হয়েছিল। ৫০:৩৫ আয়াতে আল্লাহ বলেন, আর আমার কাছে আছে আরও, মাযীদ। জাহান্নামের প্রশ্ন আর আল্লাহর দানের মাঝে এই মিল নিয়ে কথা আছে ৫০:৩১ আয়াতের আলোচনায়। দুটো মিলে পাঠকের জন্য ভাবার একটা বিষয় রেখে যায়। আমি বারবার কিসের আরও চাই? সেই চাওয়া আমাকে দুইয়ের কোনটির দিকে নিয়ে যাচ্ছে? আল্লাহর কাছে চাওয়ার ভাষাও কুরআন দিয়েছে। ২৫:৬৫ আয়াতে দয়াময়ের বান্দারা বলে: হে আমাদের রব, আমাদের থেকে জাহান্নামের শাস্তি সরিয়ে দিন। এখানে পড়া কোনো তাফসীর এ দোয়াকে এই আয়াতের সঙ্গে জোড়েনি। বিষয়ে কাছাকাছি বলেই এটি এখানে রাখা হলো।"
          }
        ]
      }
    ]
  },
  "50:31": {
    "sections": [
      {
        "h": {
          "en": "After Hell Asks for More",
          "bn": "জাহান্নাম আরও চাওয়ার পর"
        },
        "p": [
          {
            "en": "Wa-uzlifati al-jannatu lil-muttaqina ghayra ba'id: and Paradise will be brought near to the mindful, not far. In Arabic it is five words. The verses before it have followed the denier from the blast of the Horn to the judgement: the driver and the witness, the companion who disowns him, the quarrel that Allah cuts short in 50:28 and 50:29. Then 50:30 turns to Hell, asked whether it is full and answering with a question of its own. This verse is the turn to the other side.",
            "bn": "ওয়া উযলিফাতিল জান্নাতু লিল মুত্তাকীনা গাইরা বাঈদ: আর মুত্তাকীদের জন্য জান্নাতকে কাছে আনা হবে, দূরে নয়। আরবিতে মাত্র পাঁচটি শব্দ। আগের আয়াতগুলো অস্বীকারকারীকে অনুসরণ করেছে শিঙ্গার ফুঁ থেকে বিচার পর্যন্ত। সঙ্গে আছে চালক আর সাক্ষী, আছে সেই সঙ্গী যে তার দায় অস্বীকার করে। ৫০:২৮ ও ৫০:২৯ আয়াতে আল্লাহ বাদানুবাদ থামিয়ে দেন। তারপর ৫০:৩০ আয়াত জাহান্নামের দিকে ফেরে। তাকে জিজ্ঞেস করা হয় সে ভরেছে কি না, আর সে উল্টো প্রশ্ন করে। এই আয়াতে এসে দৃশ্য ঘোরে অন্য দিকে।"
          },
          {
            "en": "The same four opening words stand in 26:90, in Surat ash-Shu'ara, and there the next verse, 26:91, lays the Fire open for those who strayed. Here the order is reversed: the Fire has already spoken, and the garden comes after it, with two words added, ghayra ba'id, not far. The verb is passive and its doer is not named, and its form is past although the scene belongs to the Day still to come. Ibn Kathir places it plainly on the Day of Resurrection.",
            "bn": "প্রথম চারটি শব্দ হুবহু আছে সূরা শুআরার ২৬:৯০ আয়াতে। সেখানে পরের আয়াত, ২৬:৯১, পথভ্রষ্টদের সামনে জাহান্নাম উন্মুক্ত করে দেয়। এখানে ক্রম উল্টো। জাহান্নাম আগেই কথা বলেছে, বাগান আসছে তার পরে, আর সঙ্গে যোগ হয়েছে দুটি শব্দ: গাইরা বাঈদ, দূরে নয়। ক্রিয়াটি কর্মবাচ্যে, কে কাছে আনছে তার নাম নেই। রূপটিও অতীতকালের, যদিও দৃশ্যটা আগামী দিনের। ইবন কাসীর স্পষ্ট করে একে কিয়ামতের দিনের ঘটনা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Uzlifat, Drawn Close",
          "bn": "উযলিফাত: কাছে টেনে আনা"
        },
        "p": [
          {
            "en": "Uzlifat comes from the root z-l-f, nearness. The Qur'an uses its noun in 38:25, where Allah says of Dawud (AS) that he has with Us zulfa, nearness, and a good place of return. The commentators gloss the verb with plain words for closeness. At-Tabari writes udniyat wa qurribat, it was brought close and made near, for those who were mindful of their Lord. Al-Baghawi gives the same two verbs in the other order, al-Qurtubi gives qurribat minhum, brought near to them, and al-Muyassar simply qurribat.",
            "bn": "উযলিফাত এসেছে য-ল-ফ ধাতু থেকে, যার মূল অর্থ নৈকট্য। এই ধাতুর বিশেষ্যটি কুরআনে আছে ৩৮:২৫ আয়াতে। সেখানে আল্লাহ দাউদ (আঃ) সম্পর্কে বলেন, আমার কাছে তাঁর জন্য আছে যুলফা, অর্থাৎ নৈকট্য, আর উত্তম প্রত্যাবর্তনস্থল। তাফসীরকারেরা ক্রিয়াটির ব্যাখ্যা দেন কাছে আনার সাদামাটা শব্দে। তাবারী লেখেন উদনিয়াত ওয়া কুররিবাত: কাছে আনা হলো, নিকটবর্তী করা হলো, তাদের জন্য যারা নিজেদের রবকে ভয় করে চলেছে। বাগাভী একই দুটি ক্রিয়া দেন উল্টো ক্রমে। কুরতুবী বলেন কুররিবাত মিনহুম, তাদের কাছে আনা হলো। আর মুয়াসসার শুধু বলে কুররিবাত।"
          },
          {
            "en": "At-Tabari adds that the people of interpretation said much the same, and he gives one report with its chain, from Qatada through Sa'id, Yazid and Bishr: uzlifat means udniyat, it was brought close. Ibn Kathir names three early authorities for the gloss, Qatada, Abu Malik and as-Suddi: it was brought close and made near to the mindful. On the meaning of the word itself there is no dispute. Every source fetched for this verse reads it as nearness. The question they answer differently is what kind of nearness.",
            "bn": "তাবারী যোগ করেন, তাফসীরের আলেমরা প্রায় একই কথা বলেছেন। প্রমাণ হিসেবে তিনি সনদসহ একটি বর্ণনা দেন, কাতাদা থেকে সাঈদ, ইয়াযীদ ও বিশরের সূত্রে: উযলিফাত মানে উদনিয়াত, কাছে আনা হলো। ইবন কাসীর এই ব্যাখ্যার জন্য প্রথম যুগের তিনজনের নাম নেন: কাতাদা, আবু মালিক ও সুদ্দী। তাঁদের ভাষায়, মুত্তাকীদের কাছে জান্নাতকে এগিয়ে আনা হলো, নিকটে আনা হলো। শব্দটির অর্থ নিয়ে কোনো মতভেদ নেই। এ আয়াতের জন্য সংগৃহীত প্রতিটি তাফসীর একে নৈকট্যই বলে। মতভেদ অন্য জায়গায়: নৈকট্যটা কোন ধরনের।"
          },
          {
            "en": "The verb returns in the same form in 81:13, among the events of the Day in Surat at-Takwir: and when Paradise is brought near. There the line stands alone in a list of upheavals. Here it is tied to a group, lil-muttaqin, for the mindful, and to a measure, ghayra ba'id. That pairing is what the commentators work on. Is the nearness one of place, so that the garden can be seen, or one of time, so that the Day is close? The next sections take the readings in turn.",
            "bn": "একই রূপে ক্রিয়াটি আবার এসেছে ৮১:১৩ আয়াতে, সূরা তাকবীরে কিয়ামতের ঘটনাগুলোর তালিকায়: আর যখন জান্নাতকে কাছে আনা হবে। সেখানে বাক্যটি একা দাঁড়িয়ে, নানা উলটপালটের ভিড়ে একটি ঘটনা হিসেবে। এখানে তার সঙ্গে যুক্ত হয়েছে একটি দল, লিল মুত্তাকীন, মুত্তাকীদের জন্য। যুক্ত হয়েছে একটি মাপও: গাইরা বাঈদ। তাফসীরকারেরা কাজ করেছেন এই জোড়টি নিয়েই। নৈকট্যটা কি জায়গার, যাতে বাগানটা চোখে দেখা যায়? নাকি সময়ের, যাতে দিনটাই কাছে? পরের অংশগুলো একে একে মতগুলো দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Enough to Be Seen",
          "bn": "চোখে দেখার মতো কাছে"
        },
        "p": [
          {
            "en": "Al-Muyassar reads it as place. Paradise is brought near to the mindful, makanan ghayra ba'id, a place not far from them, so that they watch it, ziyadatan fil-masarra, as an increase in their joy. As-Sa'di says the same with more colour: it is brought near so that it is seen and what is in it is looked upon, an-na'im al-muqim, the lasting bliss, together with al-habra and as-surur, delight and gladness. He adds that it was brought near li-ajl al-muttaqin, for the sake of the mindful.",
            "bn": "মুয়াসসার একে জায়গার নৈকট্য হিসেবে পড়ে। মুত্তাকীদের জন্য জান্নাতকে কাছে আনা হয়, মাকানান গাইরা বাঈদ, এমন জায়গায় যা তাদের থেকে দূরে নয়। তারা তা দেখতে থাকে, আর এই দেখা তাদের আনন্দ আরও বাড়িয়ে দেয়। সা'দী একই কথা বলেন আরও রং মিশিয়ে। জান্নাতকে কাছে আনা হয় যাতে তা দেখা যায়, আর তার ভেতরের সবকিছু চোখে পড়ে: স্থায়ী নিয়ামত, আনন্দ আর খুশি। তিনি আরও বলেন, এই কাছে আনা মুত্তাকীদেরই খাতিরে।"
          },
          {
            "en": "Al-Baghawi puts the same reading in a short clause: ghayra ba'id, yanzuruna ilayha qabla an yadkhuluha, they look at it before they enter it. On this reading the joy of the garden begins at its edge. The mindful are not left to wonder what waits for them; they see it, and the seeing is itself part of the reward. The next verses then address them: this is what you were promised, in 50:32, and enter it in peace, in 50:34. Those words reach people already in sight of the garden.",
            "bn": "বাগাভী একই মত বলেন ছোট্ট এক বাক্যে: গাইরা বাঈদ, ইয়ানযুরূনা ইলাইহা কাবলা আন ইয়াদখুলূহা। ঢোকার আগেই তারা জান্নাতের দিকে তাকিয়ে দেখবে। এই পাঠে বাগানের আনন্দ শুরু হয় তার কিনারা থেকেই। ভেতরে কী অপেক্ষা করছে, তা নিয়ে মুত্তাকীদের অনুমান করতে হয় না। তারা নিজ চোখে দেখে, আর দেখাটাই পুরস্কারের অংশ। পরের আয়াতগুলো তখন তাদের উদ্দেশে কথা বলে: ৫০:৩২ আয়াতে, এটাই তোমাদের প্রতিশ্রুতি দেওয়া হয়েছিল, আর ৫০:৩৪ আয়াতে, শান্তির সঙ্গে প্রবেশ কর। কথাগুলো পৌঁছায় এমন মানুষের কাছে, যাদের চোখের সামনেই বাগান।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Far, Because It Comes",
          "bn": "আসবেই, তাই দূরে নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads ghayra ba'id another way. After the gloss from Qatada, Abu Malik and as-Suddi, he writes: wa dhalika yawm al-qiyama, wa laysa bi-ba'id, and that is the Day of Resurrection, and it is not far. His reason follows at once: li-annahu waqi'un la mahala, because it will happen without fail, wa kullu ma huwa atin atin, and everything that is coming is coming. In this reading what is not far is the Day itself, and the nearness is measured in time.",
            "bn": "ইবন কাসীর গাইরা বাঈদ পড়েন অন্যভাবে। কাতাদা, আবু মালিক ও সুদ্দীর ব্যাখ্যা উল্লেখের পর তিনি লেখেন: ওয়া যালিকা ইয়াওমুল কিয়ামাহ, ওয়া লাইসা বিবাঈদ। অর্থাৎ সেটা কিয়ামতের দিন, আর তা দূরে নয়। কারণও তিনি সঙ্গে সঙ্গে বলে দেন: লিআন্নাহু ওয়াকিউন লা মাহালা, কেননা তা ঘটবেই, কোনো সন্দেহ নেই। ওয়া কুল্লু মা হুয়া আতিন আতিন, আর যা কিছু আসছে, তা আসবেই। এই পাঠে দূরে নয় খোদ দিনটাই, আর নৈকট্য মাপা হয় সময় দিয়ে।"
          },
          {
            "en": "The two readings measure from different places. The first stands at the Day, beside the mindful, and measures the steps to the gate. The second stands here, in the listener's life, and measures the time left before the Day. Ibn Kathir's closing phrase carries the second: what is certain to arrive is near, however long the wait seems. Nothing in the fetched texts sets the two against each other, and this article does not choose between them. Each asks something of a reader who is still on this side.",
            "bn": "দুটি পাঠ দূরত্ব মাপে দুই জায়গা থেকে। প্রথমটি দাঁড়িয়ে আছে কিয়ামতের দিনে, মুত্তাকীদের পাশে, আর মাপছে দরজা পর্যন্ত কয় কদম। দ্বিতীয়টি দাঁড়িয়ে আছে এখানে, শ্রোতার জীবনের ভেতরে, আর মাপছে সেই দিন আসতে কত সময় বাকি। ইবন কাসীরের শেষ বাক্যটিই দ্বিতীয় পাঠের ভার বহন করে: যা নিশ্চিত আসবে, তা কাছেই, অপেক্ষা যত লম্বাই মনে হোক। সংগৃহীত কোনো তাফসীর দুটিকে পরস্পরের বিরুদ্ধে দাঁড় করায় না। এই লেখাও কোনো একটিকে বেছে নেয় না। দুটিই এপারে থাকা পাঠকের কাছে কিছু না কিছু চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi's Before and After",
          "bn": "কুরতুবীর আগে ও পরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi first gives the plain gloss, qurribat minhum, it was brought near to them. Then he records two further sayings, each introduced with qila, it is said, and names no one for either. In the first, this nearness comes before entering, in this world: Paradise was brought near to their hearts when they were told to avoid sins. In the second, it comes after entering: their places in it are brought close to them, so that none is far off. He gives no preference between the two.",
            "bn": "কুরতুবী প্রথমে সাদামাটা ব্যাখ্যাটি দেন: কুররিবাত মিনহুম, তাদের কাছে আনা হলো। তারপর তিনি আরও দুটি মত উল্লেখ করেন। দুটিই শুরু হয় কীলা দিয়ে, অর্থাৎ বলা হয়, আর কোনোটির সঙ্গেই কারও নাম নেই। প্রথম মতে এই নৈকট্য প্রবেশের আগে, দুনিয়াতেই। যখন তাদের বলা হলো গুনাহ থেকে দূরে থাকো, তখন জান্নাতকে তাদের অন্তরের কাছে আনা হলো। দ্বিতীয় মতে তা প্রবেশের পরে। জান্নাতে তাদের থাকার জায়গাগুলো তাদের কাছে এনে দেওয়া হয়, যাতে কোনোটাই দূরে না থাকে। দুটির কোনোটিকে তিনি অগ্রাধিকার দেন না।"
          },
          {
            "en": "He ends with the two added words: ghayra ba'id, ay minhum, not far, that is, from them, wa hadha ta'kid, and this is emphasis. For him the phrase repeats the nearness to press it home rather than adding a new claim. Set side by side, the fetched sources hold four readings: near in place on the Day, near in time, near to the heart in this life, and near in its dwellings after entry. The commentators leave them standing together, and so does this article. None of them is set against another.",
            "bn": "শেষে তিনি যোগ হওয়া দুটি শব্দের কথা বলেন: গাইরা বাঈদ, আই মিনহুম, অর্থাৎ তাদের থেকে দূরে নয়। ওয়া হাযা তা'কীদ, আর এটি জোর দেওয়ার জন্য। তাঁর মতে শব্দ দুটি নতুন কোনো দাবি যোগ করে না, বরং নৈকট্যের কথাটাই আরেকবার বলে তা মজবুত করে। পাশাপাশি রাখলে সংগৃহীত তাফসীরগুলোতে চারটি পাঠ পাওয়া যায়। কিয়ামতের দিনে জায়গার নৈকট্য, সময়ের নৈকট্য, দুনিয়ার জীবনে অন্তরের নৈকট্য, আর প্রবেশের পর বাসস্থানের নৈকট্য। তাফসীরকারেরা চারটিকেই পাশাপাশি রেখে দিয়েছেন, এই লেখাও তাই করে। কোনোটিকে অন্যটির বিরুদ্ধে দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mindful of What, Exactly",
          "bn": "মুত্তাকী বলতে কাদের বোঝায়"
        },
        "p": [
          {
            "en": "The garden is brought near lil-muttaqin, and the commentators describe these people in different terms. At-Tabari: alladhina ittaqaw rabbahum, those who were mindful of their Lord, fa-khafu 'uqubatahu, and so feared His punishment, bi-ada'i fara'idihi wa-ijtinabi ma'asihi, by carrying out what He made obligatory and keeping away from disobeying Him. Al-Baghawi reads it more narrowly, as those who guarded against shirk. As-Sa'di joins the two: they left shirk, small and great, followed their Lord's commands and submitted to Him.",
            "bn": "বাগানটি কাছে আনা হয় লিল মুত্তাকীন, মুত্তাকীদের জন্য। তারা কারা, তাফসীরকারেরা তা বলেন ভিন্ন ভিন্ন ভাষায়। তাবারীর ভাষায়, যারা নিজেদের রবকে ভয় করে চলেছে, ফলে তাঁর শাস্তিকে ভয় করেছে। সে ভয়ের প্রকাশ ঘটেছে তাঁর ফরজগুলো আদায়ে আর তাঁর নাফরমানি থেকে দূরে থাকায়। বাগাভী অর্থটা আরও সীমিত করে পড়েন: যারা শিরক থেকে বেঁচে থেকেছে। সা'দী দুটিকে একসঙ্গে বলেন। তারা ছোট-বড় সব শিরক ছেড়েছে, রবের আদেশ মেনেছে, তাঁর কাছে নিজেদের সঁপে দিয়েছে।"
          },
          {
            "en": "The verse names a quality, not a list. Who is among the muttaqin is known to Allah, and the verse gives no one licence to pronounce on any living person, for or against. The surah describes them further in the verses that follow: every awwab hafiz in 50:32, one who keeps turning back and keeps faith, and in 50:33 whoever feared the Most Merciful unseen and came with a heart that turns to Him. Those verses are treated on their own. Here they only complete the sentence that this verse begins.",
            "bn": "আয়াতটি একটি গুণের নাম বলে, কোনো তালিকা দেয় না। কে মুত্তাকীদের দলে, তা আল্লাহই জানেন। জীবিত কোনো মানুষ সম্পর্কে পক্ষে বা বিপক্ষে রায় দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। পরের আয়াতগুলোতে সূরাটি তাদের আরও পরিচয় দেয়। ৫০:৩২ আয়াতে আছে আওয়াব হাফীয, যে বারবার আল্লাহর দিকে ফেরে আর তাঁর সঙ্গে করা অঙ্গীকার রক্ষা করে। ৫০:৩৩ আয়াতে আছে সেই ব্যক্তি, যে না দেখেই দয়াময়কে ভয় করেছে আর আল্লাহমুখী অন্তর নিয়ে হাজির হয়েছে। সেসব আয়াতের আলোচনা আলাদা জায়গায়। এখানে তারা শুধু এই আয়াতের শুরু করা বাক্যটি পূর্ণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Left in Paradise",
          "bn": "জান্নাতে ফাঁকা থাকা জায়গা"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a narration to it. Ibn Kathir's abridged English commentary treats 50:30 to 50:35 as one passage, and under 50:30, Hell's question, he cites hadith about the Fire and Paradise. One of them is in Sahih al-Bukhari (4850), narrated by Abu Hurayra (RA). It belongs to 50:30, not to this verse, and much of it speaks of the Fire, which belongs with that verse. Only its words about Paradise are quoted here.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫০:৩০ থেকে ৫০:৩৫ আয়াতকে এক অংশ হিসেবে আলোচনা করে। সেখানে ৫০:৩০ আয়াত, অর্থাৎ জাহান্নামের প্রশ্নের প্রসঙ্গে, তিনি জাহান্নাম ও জান্নাত বিষয়ে কয়েকটি হাদীস আনেন। তার একটি সহীহ বুখারীতে আছে (৪৮৫০), আবু হুরায়রা (রাঃ)-এর বর্ণনায়। হাদীসটি ৫০:৩০ আয়াতের সঙ্গে সম্পর্কিত, এ আয়াতের সঙ্গে নয়। তার বড় অংশ জাহান্নাম নিয়ে, যার আলোচনা আলাদা জায়গায়। এখানে শুধু জান্নাত সম্পর্কিত অংশটুকু উদ্ধৃত হলো।"
          },
          {
            "en": "In it the Prophet ﷺ said that Paradise and the Fire argued, and the narration continues: \"Paradise said, 'What is the matter with me? Why do only the weak and the humble among the people enter me?' On that, Allah said to Paradise. 'You are My Mercy which I bestow on whoever I wish of my servants.'\" Near its close it says: \"As regards Paradise, Allah will create a new creation to fill it with.\" Al-Bukhari includes it in his Sahih, so its grading is his.",
            "bn": "এতে নবী ﷺ বলেছেন, জান্নাত ও জাহান্নাম বিতর্ক করল। বর্ণনাটি এগিয়ে যায়: \"জান্নাত বলল, আমার কী হলো? মানুষের মধ্যে কেবল দুর্বল আর নিচু অবস্থার লোকেরাই কেন আমার ভেতরে প্রবেশ করে? তখন আল্লাহ জান্নাতকে বললেন, তুমি আমার রহমত, আমার বান্দাদের মধ্যে যাকে চাই তাকে আমি তোমার মাধ্যমে রহমত দান করি।\" (আমাদের অনুবাদ) শেষের দিকে আছে: \"আর জান্নাতের বেলায়, আল্লাহ তা পূর্ণ করার জন্য নতুন সৃষ্টি তৈরি করবেন।\" (আমাদের অনুবাদ) বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন, তাই এর মান তাঁরই নির্ধারিত।"
          },
          {
            "en": "The narration does not explain the word uzlifat, and it should not be read into this verse as if it did. What it shares with the passage is the pairing the surah itself makes, Hell and Paradise one after the other. In it Paradise is named Allah's mercy, and it is not short of room. Ibn Kathir also relays, through Ahmad, a narration from Anas on the same pairing and says that Muslim recorded it; its wording was not confirmed in a text read for this verse, so it is left as a mention.",
            "bn": "হাদীসটি উযলিফাত শব্দের ব্যাখ্যা দেয় না, তাই এটাকে এ আয়াতের ব্যাখ্যা বলে পড়া ঠিক হবে না। সূরাটির সঙ্গে এর মিল একটি জোড়ে: জাহান্নাম আর জান্নাত, একটার পর আরেকটা। হাদীসে জান্নাতকে বলা হয়েছে আল্লাহর রহমত, আর সেখানে জায়গার কোনো অভাব নেই। ইবন কাসীর আহমাদের সূত্রে আনাস (রাঃ) থেকে একই জোড় নিয়ে আরেকটি বর্ণনা আনেন, আর বলেন মুসলিমও তা সংকলন করেছেন। এ আয়াতের জন্য সংগৃহীত কোনো পাঠে সেই বর্ণনার শব্দ যাচাই করা যায়নি, তাই এখানে শুধু তার উল্লেখই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward a Near Garden",
          "bn": "কাছের বাগানের দিকে জীবন"
        },
        "p": [
          {
            "en": "The passage closes on a word that echoes 50:30. Hell asked hal min mazid, is there more; of the people of the garden Allah says in 50:35 wa ladayna mazid, and with Us is more. Between the two words for more stands this verse, with Paradise drawn near. Whichever reading one follows, the verse closes a distance. The mindful do not travel far at the end, and the Day they were told about does not lie far ahead. The surah keeps both in view.",
            "bn": "অংশটি শেষ হয় এমন এক শব্দে, যা ৫০:৩০ আয়াতের প্রতিধ্বনি। জাহান্নাম জিজ্ঞেস করেছিল, হাল মিন মাযীদ, আরও আছে কি? আর জান্নাতবাসীদের সম্পর্কে ৫০:৩৫ আয়াতে আল্লাহ বলেন, ওয়া লাদাইনা মাযীদ, আমার কাছে আছে আরও বেশি। আরও শব্দের এই দুই ব্যবহারের মাঝখানে দাঁড়িয়ে এ আয়াত, যেখানে জান্নাতকে কাছে আনা হয়েছে। যে পাঠই নিই, আয়াতটি একটা দূরত্ব ঘুচিয়ে দেয়। শেষ মুহূর্তে মুত্তাকীদের দীর্ঘ পথ হাঁটতে হয় না। আর যে দিনের কথা তাদের বলা হয়েছিল, তা খুব দূরেও নয়। সূরাটি দুটোকেই চোখের সামনে রাখে।"
          },
          {
            "en": "For a reader on this side of the Day, at-Tabari's definition is the practical part: the mindful feared His punishment, so they did what He made obligatory and kept away from disobeying Him. That is done today, not on the Day. If the Day is near, as Ibn Kathir reads it, the time for it is short. If the garden is near enough to be seen, as al-Muyassar and as-Sa'di read it, the reward stands close behind the effort. Either way, the distance worth closing is between knowing this and acting on it.",
            "bn": "কিয়ামতের এপারে থাকা পাঠকের জন্য কাজের কথাটা আছে তাবারীর সংজ্ঞায়। মুত্তাকীরা আল্লাহর শাস্তিকে ভয় করেছে, তাই তাঁর ফরজ আদায় করেছে আর তাঁর নাফরমানি থেকে দূরে থেকেছে। এ কাজ আজকের, কিয়ামতের দিনের নয়। ইবন কাসীরের পাঠ অনুযায়ী দিনটা যদি কাছে হয়, তবে হাতে সময় কম। মুয়াসসার আর সা'দীর পাঠ অনুযায়ী বাগানটা যদি চোখে দেখার মতো কাছে থাকে, তবে চেষ্টার ঠিক পেছনেই পুরস্কার দাঁড়িয়ে। যেভাবেই দেখি, আসল দূরত্বটা ঘোচানোর মতো: জানা আর সে অনুযায়ী আমল করার মাঝের দূরত্ব।"
          }
        ]
      }
    ]
  },
  "50:32": {
    "sections": [
      {
        "h": {
          "en": "The Promise, Now in View",
          "bn": "ওয়াদা এখন চোখের সামনে"
        },
        "p": [
          {
            "en": "Hadha ma tu'aduna li-kulli awwabin hafiz: this is what you are promised, for everyone who keeps returning and keeps watch. In Arabic it is six words. In 50:31 Paradise was brought near to the mindful; here they are spoken to about it. At-Tabari completes the sentence: this is what you are promised, you who are mindful, that you enter it and live in it. Al-Baghawi adds the eyes: this that you see is what you were promised on the tongues of the prophets, peace be upon them.",
            "bn": "হাযা মা তূআদূনা লিকুল্লি আওয়াবিন হাফীয: এ-ই সেই জিনিস, যার ওয়াদা তোমাদের দেওয়া হয়, এমন প্রত্যেকের জন্য যে বারবার ফিরে আসে আর আগলে রাখে। আরবিতে ছয়টি শব্দ। ৫০:৩১ আয়াতে জান্নাতকে মুত্তাকীদের কাছে আনা হয়েছে, এখানে সে জান্নাত নিয়েই তাদের সঙ্গে কথা। তাবারী বাক্যটা পূর্ণ করে দেন: হে মুত্তাকীরা, এ-ই সেই জিনিস যার ওয়াদা তোমাদের দেওয়া হয়, তোমরা এতে ঢুকবে আর এতেই থাকবে। বাগাভী যোগ করেন চোখে দেখার কথা: তোমরা এই যা দেখছ, নবীদের (আঃ) মুখে এরই ওয়াদা তোমরা পেয়েছিলে।"
          },
          {
            "en": "What does this point to? As-Sa'di says the garden and everything in it that souls desire and eyes delight in. Al-Qurtubi says the recompense, promised to you in the world on the tongues of the messengers. As-Sa'di also hears the tone: it is said to them by way of congratulation. He, al-Qurtubi, al-Baghawi and al-Muyassar all write that it is said to them, and none of the four names the speaker.",
            "bn": "'এ' বলতে কী বোঝানো হচ্ছে? সা'দী বলেন, এই জান্নাত, আর তার ভেতরের সবকিছু, মন যা চায় আর চোখ যাতে জুড়ায়। কুরতুবী বলেন, এই প্রতিদান, দুনিয়ায় রাসূলদের মুখে যার ওয়াদা তোমরা পেয়েছিলে। কথার সুরটাও সা'দী ধরিয়ে দেন: তাদের এ কথা বলা হবে মোবারকবাদ হিসেবে। তিনি, কুরতুবী, বাগাভী আর মুয়াসসার, চারজনই লেখেন 'তাদের বলা হবে'। কে বলবেন, সে নাম কেউ নেন না।"
          },
          {
            "en": "The word promised is recited in two ways. Al-Baghawi says that Ibn Kathir read it with ya, they are promised, and the others with ta, you are promised. This is Ibn Kathir the reciter, not the commentator of the same name quoted below. Al-Qurtubi explains each: with ta the words are spoken to the people themselves, and with ya they report about them, since the mindful have just been mentioned. The reflection on 38:53 follows the same pair of readings there.",
            "bn": "'ওয়াদা দেওয়া হয়' কথাটি দুভাবে পড়া হয়। বাগাভী জানান, ইবন কাসীর পড়েছেন ইয়া দিয়ে, মানে 'তাদের ওয়াদা দেওয়া হয়'। বাকিরা পড়েছেন তা দিয়ে, মানে 'তোমাদের ওয়াদা দেওয়া হয়'। ইনি কারী ইবন কাসীর, নিচে একই নামের যে তাফসীরকারের কথা আসবে তিনি নন। কুরতুবী দুটোই বুঝিয়ে দেন। তা দিয়ে পড়লে কথাটা সরাসরি তাদেরই বলা হচ্ছে। ইয়া দিয়ে পড়লে তাদের সম্পর্কে খবর দেওয়া হচ্ছে, কারণ একটু আগেই মুত্তাকীদের কথা এসেছে। ৩৮:৫৩ আয়াতেও এই দুই পাঠ আছে, সে কথা ওই আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Falling, Then Coming Back",
          "bn": "পড়ে গিয়ে আবার ফেরা"
        },
        "p": [
          {
            "en": "The first description is awwab. At-Tabari explains it as everyone who returns from disobeying Allah to obeying Him, repenting of his sins. Ibn Kathir uses three words in a row: one who returns, repents and gives the sin up. His abridged English edition adds the intention not to repeat it. Ibn Zayd, in at-Tabari, says the awwab is the tawwab, much given to repentance, who comes back to obeying Allah; al-Baghawi has the one word tawwab from ad-Dahhak. The traveller's homecoming inside this word is told in the reflection on 17:25.",
            "bn": "প্রথম পরিচয় আওয়াব। তাবারীর ব্যাখ্যায় সে এমন প্রত্যেক মানুষ, যে আল্লাহর নাফরমানি ছেড়ে তাঁর আনুগত্যে ফেরে, নিজের গুনাহ থেকে তওবা করে। ইবন কাসীর পরপর তিনটি শব্দ বসান: যে ফিরে আসে, তওবা করে, আর গুনাহটা ছেড়ে দেয়। তাঁর সংক্ষেপিত ইংরেজি সংস্করণে আরও আছে গুনাহটা আবার না করার নিয়ত। তাবারীর বর্ণনায় ইবন যায়দ বলেন, আওয়াব মানে তাওয়াব, অনেক তওবা করে এমন মানুষ, যে আল্লাহর আনুগত্যে ফিরে আসে। বাগাভী দাহহাক থেকেও এই একটি শব্দ আনেন: তাওয়াব। শব্দটির ভেতরে মুসাফিরের ঘরে ফেরার যে ছবি, তা আছে ১৭:২৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Does a person who falls again still belong here? Two early answers say so. Al-Baghawi quotes Sa'id ibn al-Musayyib: the one who sins, then repents, then sins, then repents. Al-Qurtubi gives the same sense from ad-Dahhak and others: one who returns to Allah from his sins, then goes back and sins, then returns. They do not praise the falling, and Ibn Kathir's description still includes giving the sin up. The hadith in al-Bukhari of a servant forgiven again and again is quoted at 5:71.",
            "bn": "যে আবারও পড়ে যায়, সে কি তবু এই দলে থাকে? প্রথম যুগের দুটি জবাব বলে, থাকে। বাগাভী সাঈদ ইবনুল মুসাইয়িবের কথা আনেন: যে গুনাহ করে, তারপর তওবা করে, আবার গুনাহ করে, আবার তওবা করে। কুরতুবী একই অর্থের কথা আনেন দাহহাক ও অন্যদের থেকে: যে গুনাহ ছেড়ে আল্লাহর দিকে ফেরে, তারপর আবার গুনাহ করে বসে, তারপর আবার ফেরে। পড়ে যাওয়ার প্রশংসা এখানে নেই, আর ইবন কাসীরের বর্ণনায় গুনাহ ছেড়ে দেওয়ার কথা তো আছেই। যে বান্দাকে বারবার মাফ করা হয়, বুখারীর সেই হাদীস উদ্ধৃত আছে ৫:৭১ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di widens the word beyond sin. His awwab returns to Allah at all times: by remembering and loving Him, by seeking His help and calling on Him, by fearing Him and hoping in Him. On this reading nobody has to wait for a fault before coming back. To add two examples of our own, a word of thanks on an ordinary afternoon is a return, and so is a request whispered before a difficult meeting.",
            "bn": "সা'দী শব্দটিকে গুনাহের গণ্ডি ছাড়িয়ে নিয়ে যান। তাঁর আওয়াব আল্লাহর দিকে ফেরে সব সময়: তাঁর জিকির ও ভালোবাসায়, তাঁর কাছে সাহায্য চেয়ে ও দোয়া করে, তাঁকে ভয় করে ও তাঁর উপর আশা রেখে। এভাবে পড়লে ফিরে আসার জন্য কোনো ভুলের অপেক্ষায় থাকতে হয় না। আমাদের তরফ থেকে দুটি উদাহরণ দিই। সাধারণ এক বিকেলে একটি শুকরিয়ার কথাও ফিরে আসা, কঠিন কোনো বৈঠকের আগে চুপিচুপি কিছু চাওয়াও তা-ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorifying, Praying, Relying",
          "bn": "তাসবীহ, নামায, তাওয়াক্কুল"
        },
        "p": [
          {
            "en": "Others heard praise in the word. At-Tabari relates from Ibn 'Abbas (RA), through Sa'id ibn Jubayr, that the promise is for everyone who glorifies Allah, and one report from Mujahid says the same. Al-Qurtubi and al-Baghawi give this view to Ibn 'Abbas and 'Ata', and tie it to 34:10, where the mountains are told to echo with Dawud (AS) in a verb of the same family. At-Tabari says plainly that the interpreters differed, some saying the one who glorifies and some the one who repents.",
            "bn": "কেউ কেউ শব্দটিতে তাসবীহ শুনেছেন। তাবারী সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, ওয়াদাটা এমন প্রত্যেকের জন্য যে আল্লাহর তাসবীহ পড়ে। মুজাহিদ থেকেও একটি বর্ণনায় এ কথাই আছে। কুরতুবী ও বাগাভী মতটি দেন ইবন আব্বাস ও আতার নামে। তাঁরা একে জোড়েন ৩৪:১০ আয়াতের সঙ্গে, যেখানে পাহাড়কে বলা হয় দাঊদ (আঃ)-এর সঙ্গে সুর মেলাতে, আর ক্রিয়াটি এই শব্দেরই পরিবারের। তাবারী সোজাসুজি জানান, ব্যাখ্যাকারদের মত এখানে এক নয়। কেউ বলেন যে তাসবীহ পড়ে, কেউ বলেন যে তওবা করে।"
          },
          {
            "en": "The list goes on. Qatada, in al-Baghawi, says whoever prays. Al-Hakam ibn 'Utayba, in at-Tabari and al-Qurtubi, says whoever remembers Allah when he is alone. Al-Qurtubi adds two more: Abu Bakr al-Warraq says whoever relies on Allah in good times and in hard ones, and al-Qasim says whoever is occupied with nothing but Allah. Al-Qurtubi sets these side by side without choosing.",
            "bn": "তালিকা আরও লম্বা। বাগাভীর বর্ণনায় কাতাদা বলেন, যে নামায পড়ে। তাবারী ও কুরতুবীর বর্ণনায় হাকাম ইবন উতাইবা বলেন, যে নির্জনে আল্লাহকে স্মরণ করে। কুরতুবী আরও দুজনের কথা যোগ করেন। আবু বকর আল-ওয়াররাক বলেন, যে সুখে-দুঃখে আল্লাহর উপর ভরসা রাখে। কাসিম বলেন, আল্লাহ ছাড়া আর কিছুতে যে মগ্ন হয় না। কুরতুবী এগুলো পাশাপাশি রেখে দেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Old Faults in a Quiet Hour",
          "bn": "নিরিবিলিতে পুরোনো ভুল"
        },
        "p": [
          {
            "en": "One reading has more names behind it than most. Ash-Sha'bi says the awwab is the person who remembers his sins when alone and asks forgiveness for them. Al-Qurtubi and al-Baghawi give the same saying to Mujahid, and al-Qurtubi adds that it is the view of Ibn Mas'ud (RA); Ma'arif al-Qur'an names the same three. In at-Tabari, Mujahid's own words are that he recalls his sins and seeks forgiveness for them, without mention of being alone. So Mujahid is quoted there for two readings, this one and the one about glorifying.",
            "bn": "একটি মতের পেছনে নাম তুলনায় বেশি। শা'বী বলেন, আওয়াব সেই মানুষ যে একা হলে নিজের গুনাহগুলো মনে করে আর সেগুলোর জন্য মাফ চায়। কুরতুবী ও বাগাভী একই কথা মুজাহিদের নামেও আনেন। কুরতুবী যোগ করেন, এটি ইবন মাসউদ (রাঃ)-এরও মত। মাআরিফুল কুরআনও এই তিনজনের নাম নেয়। তাবারীর বর্ণনায় মুজাহিদের কথাটা এমন: সে নিজের গুনাহ মনে করে আর তার জন্য মাফ চায়। একা থাকার উল্লেখ সেখানে নেই। তাই তাবারীর কিতাবে মুজাহিদের নামে দুটি মতই পাওয়া যায়, একটি এটি, অন্যটি তাসবীহ পড়ার।"
          },
          {
            "en": "Why alone? None of these texts gives a reason, so what follows is only a reflection. In company, owning up to a fault can turn into a story told for effect. In an empty room there is nobody to impress. The next verse, 50:33, praises fear of the Most Merciful unseen, and its own reflection takes that up. Notice also where each of these sayings ends. The memory is not left to lie there as gloom; it moves on to asking.",
            "bn": "একা কেন? এসব বর্ণনায় কারণ বলা নেই, তাই এরপরের কথাটুকু নিছক ভাবনা। মানুষের সামনে নিজের দোষ স্বীকার করাটাও কখনো কখনো বাহবা পাওয়ার গল্প হয়ে যায়। ফাঁকা ঘরে মুগ্ধ করার মতো কেউ নেই। পরের আয়াত, ৫০:৩৩, না দেখে দয়াময়কে ভয় করার প্রশংসা করে। সে কথা আছে ওই আয়াতের আলোচনায়। আরেকটা জিনিস চোখে পড়ে, এই কথাগুলোর প্রতিটি কোথায় গিয়ে থামে। গুনাহের স্মৃতি মন ভার করে পড়ে থাকে না, তা এগিয়ে যায় মাফ চাওয়ার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Before Getting Up",
          "bn": "ওঠার আগে একটি কথা"
        },
        "p": [
          {
            "en": "'Ubayd ibn 'Umayr places the word in company instead. In Ibn Kathir and al-Qurtubi he says the awwab is the person who does not sit in a gathering without asking Allah's forgiveness before it ends. In a second report al-Qurtubi has him say: we used to be told that the awwab hafiz is whoever, on rising from his place, glorifies and praises Allah and asks forgiveness for whatever he fell into while sitting there. This is an early teacher's saying, not a hadith.",
            "bn": "উবাইদ ইবন উমাইর শব্দটিকে নিয়ে আসেন মানুষের মজলিসে। ইবন কাসীর ও কুরতুবীর বর্ণনায় তিনি বলেন, আওয়াব সে, যে কোনো মজলিসে বসলে আল্লাহর কাছে মাফ না চেয়ে তা শেষ করে না। কুরতুবীর আরেক বর্ণনায় তাঁর কথা: আমাদের বলা হতো, আওয়াব হাফীয সেই মানুষ, যে বসার জায়গা থেকে ওঠার সময় আল্লাহর তাসবীহ ও প্রশংসা করে, আর সেখানে বসে যা কিছু ভুল করেছে তার জন্য মাফ চায়। এটি প্রথম যুগের এক শিক্ষকের কথা, হাদীস নয়।"
          },
          {
            "en": "Al-Qurtubi then recalls the hadith about the words said on rising from a gathering and adds that the Prophet ﷺ used to say them; its texts are in the reflections on 52:48 and 37:182. A different report, with a shorter form of the prayer, is general and not tied to this verse. An-Nasa'i (1344) records it from 'A'isha (RA) and gives no grading of his own. In it the same short sentence serves a good conversation and a careless one alike. It follows whole, in the published English.",
            "bn": "এরপর কুরতুবী মজলিস থেকে ওঠার সময়ের দোয়ার হাদীসটি আনেন, আর বলেন নবী ﷺ নিজেও তা পড়তেন। সেই হাদীসের পাঠ আছে ৫২:৪৮ ও ৩৭:১৮২ আয়াতের আলোচনায়। দোয়াটির আরও ছোট এক পাঠ নিয়ে আলাদা একটি বর্ণনা আছে, যা সাধারণ, এ আয়াতের সঙ্গে জোড়া নয়। নাসাঈ (১৩৪৪) তা এনেছেন আয়েশা (রাঃ) থেকে, আর নিজে এর কোনো মান বলেননি। তাতে একই ছোট বাক্য ভালো আলাপেরও কাজে লাগে, বেখেয়াল আলাপেরও। পরের অনুচ্ছেদে পুরো হাদীসটি দেওয়া হলো।"
          },
          {
            "en": "\"It was narrated from Aishah that: When the Messenger of Allah (ﷺ) sat in a gathering or prayed, he said some words, and 'Aishah asked him about those words. He said: 'If he has spoken some good words (and he says this statement of remembrance), it will be a seal for them to preserve them until the Day of Resurrection, and if he has said something other than that, it (these words) will be an expiation for him: 'Subhanak Allahumma wa bihamdika, astaghfiruka wa atubu ilayk (Glory and praise be to You, O Allah, I seek Your forgiveness and I repent to You.)''\"",
            "bn": "\"আয়েশা (রাঃ) থেকে বর্ণিত: রাসূলুল্লাহ ﷺ যখন কোনো মজলিসে বসতেন বা নামায পড়তেন, তখন কিছু কথা বলতেন। আয়েশা তাঁকে সেই কথাগুলো সম্পর্কে জিজ্ঞেস করলেন। তিনি বললেন: কেউ ভালো কথা বলে থাকলে এগুলো কিয়ামতের দিন পর্যন্ত সেই কথাগুলোর উপর মোহর হয়ে থাকবে, আর অন্য কিছু বলে থাকলে এগুলো হবে তার কাফফারা: সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, আসতাগফিরুকা ওয়া আতূবু ইলাইক।\" (আমাদের অনুবাদ) কথাগুলোর অর্থ: হে আল্লাহ, আপনার প্রশংসাসহ আপনার পবিত্রতা ঘোষণা করছি, আপনার কাছে ক্ষমা চাইছি আর আপনার দিকেই তওবা করে ফিরছি।"
          },
          {
            "en": "Al-Qurtubi also keeps a scruple about the last phrase. Some scholars said: I like to say, I ask Your forgiveness and I ask You for repentance; I do not like to say, and I turn to You in repentance, unless it is truly so. He answers that this is a personal preference, and that following the hadith is better. His answer leaves the words as they were taught, and the heart can be asked to catch up with them.",
            "bn": "শেষ কথাটুকু নিয়ে একটা দ্বিধার কথাও কুরতুবী লিখে রেখেছেন। কোনো কোনো আলেম বলেছেন: আমি বলতে পছন্দ করি, আপনার কাছে ক্ষমা চাই আর আপনার কাছে তওবা চাই। 'আপনার দিকে তওবা করে ফিরছি', এ কথা সত্যি সত্যি না হলে বলতে আমার ভালো লাগে না। কুরতুবীর জবাব: এটা ব্যক্তিগত পছন্দ, হাদীসের অনুসরণই উত্তম। এ জবাব শেখানো কথাগুলোকে যেমন আছে তেমনই রাখে। মনকে তখন বলা যায়, তুমিও এবার কথার সঙ্গে এসে মেলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Things Given Over to Keep",
          "bn": "যা আগলে রাখতে দেওয়া হয়েছে"
        },
        "p": [
          {
            "en": "The second description is hafiz, a keeper or guard. What is kept? At-Tabari relates that at-Tamimi asked Ibn 'Abbas (RA) about the awwab hafiz, and he said: he kept his sins until he turned back from them. Al-Baghawi's version adds that he asks forgiveness for them, and Ma'arif al-Qur'an explains that he remembers them so as to return to Allah. Keeping here means not letting the sin slide out of mind while it is still unsettled. Al-Qurtubi and al-Baghawi also relate from him: a person who keeps Allah's command.",
            "bn": "দ্বিতীয় পরিচয় হাফীয, যে আগলে রাখে বা পাহারা দেয়। কী আগলে রাখে? তাবারী বর্ণনা করেন, তামীমী ইবন আব্বাস (রাঃ)-কে আওয়াব হাফীয সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি বললেন: সে নিজের গুনাহগুলো মনে ধরে রেখেছে, যতক্ষণ না সেগুলো থেকে ফিরে এসেছে। বাগাভীর বর্ণনায় আরও আছে, সে সেগুলোর জন্য মাফ চায়। মাআরিফুল কুরআন বুঝিয়ে দেয়, সে গুনাহ মনে রাখে আল্লাহর দিকে ফেরার জন্যই। আগলে রাখা মানে এখানে হিসাব না মেটা পর্যন্ত গুনাহটাকে মন থেকে পিছলে যেতে না দেওয়া। কুরতুবী ও বাগাভী তাঁর থেকে আরেকটি কথাও আনেন: যে আল্লাহর হুকুম রক্ষা করে।"
          },
          {
            "en": "Others name something handed over. Qatada says he keeps what Allah entrusted to him of His right and His favour. Mujahid, in al-Qurtubi, takes them in turn: he keeps Allah's right by acknowledging it, and His favours by giving thanks. Ad-Dahhak, also in al-Qurtubi, says he keeps Allah's counsel by accepting it. Ibn Kathir says he keeps the covenant and neither breaks nor betrays it.",
            "bn": "অন্যরা এমন জিনিসের নাম নেন যা হাতে সঁপে দেওয়া হয়েছে। কাতাদা বলেন, আল্লাহ তাঁর হক ও নেয়ামতের যা কিছু তার কাছে আমানত রেখেছেন, সে তা রক্ষা করে। কুরতুবীর বর্ণনায় মুজাহিদ দুটোকে আলাদা করেন: সে আল্লাহর হক রক্ষা করে তা স্বীকার করে, আর তাঁর নেয়ামত রক্ষা করে শুকরিয়া আদায় করে। সেখানেই দাহহাক বলেন, সে আল্লাহর উপদেশ রক্ষা করে তা মেনে নিয়ে। ইবন কাসীর বলেন, সে অঙ্গীকার রক্ষা করে, ভাঙেও না, তাতে খেয়ানতও করে না।"
          },
          {
            "en": "A third group speaks of the person's own watchfulness. In al-Baghawi, ad-Dahhak says he keeps guard over himself and attends to himself, ash-Sha'bi says the watchful, and Sahl ibn 'Abdullah says whoever holds to acts of obedience and to commands. As-Sa'di describes how the keeping is done: with sincerity, in the most complete way, and with care for the limits Allah has set.",
            "bn": "তৃতীয় একদল বলেন মানুষের নিজের সজাগ থাকার কথা। বাগাভীর বর্ণনায় দাহহাক বলেন, সে নিজের উপর পাহারা রাখে, নিজের খোঁজ নেয়। শা'বী বলেন, যে সতর্ক নজর রাখে। সাহল ইবন আবদুল্লাহ বলেন, যে ইবাদত ও হুকুমগুলো নিয়মিত ধরে রাখে। আগলে রাখার কাজটা কীভাবে হয়, সা'দী তা বলেন: ইখলাসের সঙ্গে, সবচেয়ে পূর্ণাঙ্গভাবে, আর আল্লাহর বেঁধে দেওয়া সীমাগুলোর খেয়াল রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wide Word, Left Wide",
          "bn": "যেমন ব্যাপক, তেমনই থাক"
        },
        "p": [
          {
            "en": "At-Tabari does weigh the answers on hafiz. Allah, he says, described this returning penitent as a keeper and did not limit it to keeping one kind of obedience and not another. So the word must be left general, as Allah left it. Such a person keeps everything that brings him near his Lord, the obligations and other acts of obedience, and he keeps his past sins in view so as to repent of them and seek forgiveness. Al-Muyassar follows the first part of this closely.",
            "bn": "হাফীয নিয়ে মতগুলো তাবারী যাচাই করেন। তাঁর কথা: আল্লাহ এই ফিরে আসা তওবাকারীকে হাফীয বলেছেন, কিন্তু এক ধরনের ইবাদত রক্ষা করা বুঝিয়ে অন্যটা বাদ দেননি। তাই আল্লাহ শব্দটিকে যেমন ব্যাপক রেখেছেন, তেমনই রাখতে হবে। এমন মানুষ রক্ষা করে সবকিছু, যা তাকে রবের কাছে নিয়ে যায়: ফরয আর অন্য সব ইবাদত। পেছনের গুনাহগুলোও সে নজরে রাখে, তওবা করার আর মাফ চাওয়ার জন্য। মুয়াসসার এর প্রথম অংশটুকু প্রায় একইভাবে বলে।"
          },
          {
            "en": "The surah has used hafiz once already. In 50:3 the deniers call a return from dust far-fetched, and in 50:4 Allah answers that He knows what the earth takes of them and that with Him is kitabun hafiz, a book that keeps, or, as others explain it, one that is kept; the reflection on 50:4 has both. Here a human being does the keeping. No commentary read for this verse makes that link, so take it as this article's observation. The two descriptions also seem to need each other, since a keeper will fail some day and want the way back.",
            "bn": "হাফীয শব্দটি এ সূরায় আগেও একবার এসেছে। ৫০:৩ আয়াতে অস্বীকারকারীরা বলে, মাটি হয়ে যাওয়ার পর ফিরে আসা সুদূরের কথা। জবাবে ৫০:৪ আয়াতে আল্লাহ বলেন, জমিন তাদের কতটুকু ক্ষয় করে তা তিনি জানেন, আর তাঁর কাছে আছে কিতাবুন হাফীয: এমন এক কিতাব যা সংরক্ষণ করে, কিংবা অন্যদের ব্যাখ্যায়, যা নিজেই সংরক্ষিত। দুটি অর্থই আছে ৫০:৪ আয়াতের আলোচনায়। এখানে আগলে রাখার কাজটা করে একজন মানুষ। এ আয়াতের জন্য পড়া কোনো তাফসীর এই মিলের কথা বলেনি, তাই একে এই প্রবন্ধের নিজের পর্যবেক্ষণ বলেই ধরুন। পরিচয় দুটিরও যেন একে অন্যকে দরকার। যে আগলে রাখে, সে-ও একদিন ভুল করবে, তখন তার ফেরার পথ লাগবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everyone, and No One Named",
          "bn": "প্রত্যেকে, কিন্তু নাম নেই"
        },
        "p": [
          {
            "en": "One report is only noted here. Al-Qurtubi closes with words raised to the Prophet ﷺ, which he takes from al-Mawardi, through Makhul from Abu Hurayra (RA), linking these two titles to a prayer early in the day. Ma'arif al-Qur'an repeats it from him. Neither gives a grading, so nothing is built on it. On prayer at that hour, the reflection on 15:97 quotes a hadith from Abu Dawud, and that on 38:18 quotes Muslim's on the prayer of the awwabin.",
            "bn": "একটি বর্ণনার শুধু উল্লেখ থাকল। কুরতুবী শেষে নবী ﷺ-এর নামে বর্ণিত একটি কথা আনেন। তিনি তা নিয়েছেন মাওয়ারদী থেকে, মাকহূলের সূত্রে, আবু হুরায়রা (রাঃ) থেকে। তাতে এই দুই পরিচয়কে জোড়া হয়েছে দিনের শুরুর একটি নামাযের সঙ্গে। মাআরিফুল কুরআন কুরতুবী থেকেই তা আবার উল্লেখ করে। কেউই এর মান বলেননি, তাই এর উপর এখানে কিছু দাঁড় করানো হচ্ছে না। ওই সময়ের নামায নিয়ে অন্য হাদীস আছে। আবু দাউদের একটি উদ্ধৃত হয়েছে ১৫:৯৭ আয়াতের আলোচনায়, আর আওয়াবীনের নামায নিয়ে মুসলিমের হাদীস ৩৮:১৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The promise is li-kulli, for everyone. The verse gives two qualities and no name, lineage or rank, and who truly has them is known to Allah. It therefore licenses nobody to declare a living person inside this promise or outside it. It should also slow us down before we hold someone's old sins against them. By Ibn al-Musayyib's description, the person who fell, came back, fell and came back again may be exactly whom these words describe.",
            "bn": "ওয়াদাটা 'লিকুল্লি', এমন প্রত্যেকের জন্য। আয়াত দেয় দুটি গুণ। কোনো নাম, বংশ বা পদমর্যাদা দেয় না। কার মধ্যে সত্যিই এ গুণ আছে, তা আল্লাহ জানেন। তাই জীবিত কোনো মানুষকে এই ওয়াদার ভেতরে বা বাইরে বলে ঘোষণা করার অনুমতি এ আয়াত কাউকে দেয় না। কারও পুরোনো গুনাহ ধরে তাকে বিচার করার আগেও আমাদের একটু থামা উচিত। ইবনুল মুসাইয়িবের বর্ণনা ধরলে, যে মানুষ পড়ে গিয়ে ফিরেছে, আবার পড়ে আবার ফিরেছে, এই কথাগুলো হয়তো ঠিক তাকে নিয়েই।"
          },
          {
            "en": "The readings also hand over some small practices, whichever of them one prefers. Keep a few minutes alone today, let one old fault come to mind, and ask forgiveness for it. Say the taught words before leaving a gathering. Choose one thing left in your care, a prayer, a promise, a person, and look after it properly this week. If you drop it, that is the moment to come back.",
            "bn": "যে মতই কারও বেশি মনে ধরুক, এগুলো থেকে ছোট ছোট কিছু আমল পাওয়া যায়। আজ কয়েক মিনিট একা থাকুন। পুরোনো একটা ভুল মনে আসতে দিন, আর তার জন্য মাফ চান। মজলিস ছেড়ে ওঠার আগে শেখানো কথাগুলো বলুন। আপনার জিম্মায় থাকা একটা জিনিস বেছে নিন, কোনো নামায, কোনো ওয়াদা, কোনো মানুষ, আর এ সপ্তাহে ঠিকমতো তার যত্ন নিন। হাত ফসকে গেলে সেটাই ফিরে আসার মুহূর্ত।"
          }
        ]
      }
    ]
  },
  "50:33": {
    "sections": [
      {
        "h": {
          "en": "Who the Promise Was For",
          "bn": "ওয়াদাটা ছিল কাদের জন্য"
        },
        "p": [
          {
            "en": "In 50:31 Paradise is brought near to the God-fearing, not far. Ibn Kathir, in the abridged English, takes uzlifat as brought close and near, after Qatada, Abu Malik and as-Suddi, and says not far points to the Day of Resurrection, which is itself not far off. In 50:32 a voice says: this is what you were promised, for every awwab and hafiz. Ibn Kathir explains them as those who return in sincere repentance and those who keep their covenant with Allah.",
            "bn": "৫০:৩১ আয়াতে মুত্তাকীদের জন্য জান্নাতকে কাছে আনা হয়, দূরে নয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কাতাদা, আবু মালিক ও সুদ্দীর বরাতে উযলিফাত-এর অর্থ নেয় কাছে ও নিকটে আনা। আর দূরে নয় কথাটি তাঁর মতে কিয়ামতের দিনের দিকে ইঙ্গিত, যে দিন নিজেও দূরে নয়। ৫০:৩২ আয়াতে একটি কণ্ঠ বলে: এ-ই তোমাদের ওয়াদা, প্রত্যেক আওয়াব ও হাফীযের জন্য। ইবন কাসীর ব্যাখ্যা করেন, এরা খাঁটি তওবা নিয়ে ফিরে আসে আর আল্লাহর সঙ্গে করা অঙ্গীকার রক্ষা করে।"
          },
          {
            "en": "Then 50:33 says, in seven Arabic words, who these people were: whoever feared the Most Merciful unseen and came with a heart that turns. The Muyassar reads 50:32 and 50:33 as a single sentence addressed to the God-fearing: this is what you were promised, for everyone who repents of his sins and guards what draws him near to his Lord, one who feared Allah in this world and met Him on the Day of Resurrection with a heart repenting of its sins. Two acts fill in the two titles: a fear, and an arrival.",
            "bn": "তারপর ৫০:৩৩ আয়াত সাতটি আরবি শব্দে জানিয়ে দেয় এরা কারা: যে না দেখে দয়াময়কে ভয় করেছে আর ফেরা অন্তর নিয়ে এসেছে। মুয়াসসার ৫০:৩২ ও ৫০:৩৩ আয়াতকে মুত্তাকীদের উদ্দেশে বলা একটিমাত্র বাক্য হিসেবে পড়ে। তার ভাষায়: এ-ই তোমাদের ওয়াদা, প্রত্যেকের জন্য যে নিজের গুনাহ থেকে তওবা করে, যা কিছু তাকে রবের কাছে নেয় তা রক্ষা করে, দুনিয়াতে আল্লাহকে ভয় করেছে আর কিয়ামতের দিন গুনাহ থেকে তওবাকারী অন্তর নিয়ে তাঁর সঙ্গে সাক্ষাৎ করেছে। দুটি উপাধির ভেতরটা ভরে দেয় দুটি কাজ: একটি ভয়, আর একটি আগমন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence or a New Start",
          "bn": "আগের বাক্য, নাকি নতুন শুরু"
        },
        "p": [
          {
            "en": "The grammarians ask how the opening word man, whoever, attaches to what comes before. At-Tabari gives two analyses. It can be in the genitive, following kull in li-kulli awwabin: for every returner, whoever feared. Or it can be in the nominative, as a fresh start carrying the sense of a condition: whoever feared the Most Merciful unseen, it will be said to him, enter Paradise. Then enter it in peace, in 50:34, is the answer to that condition, with it will be said understood before it.",
            "bn": "শুরুর শব্দ মান, অর্থাৎ যে, আগের কথার সঙ্গে কীভাবে যুক্ত, ব্যাকরণবিদেরা তা নিয়ে প্রশ্ন তোলেন। তাবারী দুটি বিশ্লেষণ দেন। শব্দটি জের-যুক্ত হতে পারে, লি-কুল্লি আওয়াবিন-এর কুল্ল-এর অনুসরণে: প্রত্যেক প্রত্যাবর্তনকারীর জন্য, যে ভয় করেছে। অথবা পেশ-যুক্ত হতে পারে, শর্তের অর্থ বহনকারী নতুন বাক্যের শুরু হিসেবে: যে না দেখে দয়াময়কে ভয় করেছে, তাকে বলা হবে, জান্নাতে প্রবেশ কর। তখন ৫০:৩৪ আয়াতের 'শান্তির সঙ্গে এতে প্রবেশ কর' হবে সেই শর্তের জবাব, যার আগে 'বলা হবে' কথাটি উহ্য।"
          },
          {
            "en": "Al-Qurtubi adds a further option. In the genitive, man is either a substitute for li-kulli awwabin hafiz or a description of awwab. The nominative is also allowed, as a fresh start, with enter it as the predicate and the answer of the condition dropped: so it will be said to them, enter it. Al-Baghawi names only one analysis, the genitive as a description of awwab. On every analysis the verse describes the same people as 50:32 and stands between the promise and the door of 50:34.",
            "bn": "কুরতুবী আরেকটি সম্ভাবনা যোগ করেন। জের-যুক্ত হলে মান হয় লি-কুল্লি আওয়াবিন হাফীয-এর বদল, নয়তো আওয়াব-এর বিশেষণ। পেশও বৈধ, নতুন বাক্যের শুরু হিসেবে। তখন 'এতে প্রবেশ কর' হবে বিধেয়, আর শর্তের জবাব থাকবে উহ্য: অতএব তাদের বলা হবে, এতে প্রবেশ কর। বাগাভী শুধু একটি বিশ্লেষণ উল্লেখ করেন: জের, আওয়াব-এর বিশেষণ হিসেবে। যে বিশ্লেষণই নিন, আয়াতটি ৫০:৩২ আয়াতের সেই মানুষদেরই বর্ণনা দেয়, আর দাঁড়িয়ে থাকে ওয়াদা ও ৫০:৩৪ আয়াতের দরজার মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Before the Meeting",
          "bn": "সাক্ষাতের আগের ভয়"
        },
        "p": [
          {
            "en": "What does bil-ghayb, in the unseen, mean here? A first line of reading takes the unseen to be Allah Himself and the meeting that has not yet come. At-Tabari says: whoever feared Allah in this world, before he meets Him, and so obeyed Him and followed His command. Al-Baghawi: whoever feared the Most Merciful and obeyed Him in the unseen, without having seen Him. Al-Qurtubi: fear in the unseen is that you fear Him while you have not seen Him. The Muyassar keeps to this world: whoever feared Allah in the dunya.",
            "bn": "এখানে বিল-গাইব, অর্থাৎ অদৃশ্যে, কথাটির মানে কী? এক ধারার ব্যাখ্যায় অদৃশ্য হলেন স্বয়ং আল্লাহ, আর সেই সাক্ষাৎ যা এখনো আসেনি। তাবারী বলেন: যে দুনিয়াতে, তাঁর সঙ্গে সাক্ষাতের আগেই, আল্লাহকে ভয় করেছে, ফলে তাঁর আনুগত্য করেছে আর তাঁর হুকুম মেনে চলেছে। বাগাভী বলেন: যে দয়াময়কে ভয় করেছে আর অদৃশ্যে তাঁর আনুগত্য করেছে, তাঁকে না দেখেই। কুরতুবী বলেন: অদৃশ্যে ভয় মানে তাঁকে না দেখেও তাঁকে ভয় করা। মুয়াসসার দুনিয়ার কথাতেই থাকে: যে দুনিয়াতে আল্লাহকে ভয় করেছে।"
          },
          {
            "en": "As-Sa'di gives this reading a sharper edge. Fearing Allah in the unseen, he says, may be meant the way believing in the unseen is meant, as the opposite of the witnessed: the state in which faith and fear become compelled rather than chosen, when the punishment is seen with the eyes and the signs of Allah arrive. He adds: and this is the apparent meaning. On his account the verse praises a fear chosen while nothing forced it.",
            "bn": "সা'দী এ ব্যাখ্যাকে আরও ধারালো করেন। তাঁর মতে, অদৃশ্যে আল্লাহকে ভয় করার অর্থ হতে পারে অদৃশ্যে ঈমান আনার মতোই, অর্থাৎ প্রত্যক্ষের বিপরীত। প্রত্যক্ষ সেই অবস্থা, যখন শাস্তি চোখের সামনে দেখা যায় আর আল্লাহর নিদর্শনগুলো এসে পড়ে। তখন ঈমান আর ভয় আর বেছে নেওয়ার বিষয় থাকে না, বাধ্যতামূলক হয়ে যায়। তিনি যোগ করেন: এটাই আয়াতের বাহ্যিক অর্থ। তাঁর হিসাবে আয়াতটি প্রশংসা করছে সেই ভয়ের, যা কোনো চাপ ছাড়াই মানুষ নিজে বেছে নিয়েছিল।"
          },
          {
            "en": "Read this way, the verse points back across the surah. In 50:22 a man at the gathering is told that he was heedless of this, that his covering has been removed, and that his sight today is sharp. The fear that counts in 50:33 is the fear that came before the covering was removed. That link between the two verses is this article's own reading, not as-Sa'di's; he names no verse. The same fear, felt a moment too late, is no longer fear of the unseen.",
            "bn": "এভাবে পড়লে আয়াতটি সূরার পেছনের দিকে ইঙ্গিত করে। ৫০:২২ আয়াতে হাশরের এক মানুষকে বলা হয়, সে এ বিষয়ে উদাসীন ছিল, তার পর্দা সরিয়ে দেওয়া হয়েছে, আর আজ তার দৃষ্টি তীক্ষ্ণ। ৫০:৩৩ আয়াতে যে ভয়ের দাম, তা পর্দা সরার আগের ভয়। দুই আয়াতের এই সংযোগ এ প্রবন্ধের নিজস্ব পাঠ, সা'দীর নয়। তিনি কোনো আয়াতের নাম নেন না। একই ভয় এক মুহূর্ত দেরিতে এলে তা আর অদৃশ্যের ভয় থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Curtain Is Lowered",
          "bn": "পর্দা নামানোর পর"
        },
        "p": [
          {
            "en": "A second line of reading takes the unseen to be the eyes of people. Ibn Kathir says: whoever feared Allah in his secret, where no one sees him except Allah. Al-Baghawi and al-Qurtubi both relay from ad-Dahhak and as-Suddi: it means in seclusion, when no one sees him. Both also relay al-Hasan, who puts it as a scene: when he lets down the curtain and shuts the door. Both set this report beside their own gloss of fearing Him unseen, so the two readings sit side by side.",
            "bn": "দ্বিতীয় ধারার ব্যাখ্যায় অদৃশ্য মানে মানুষের চোখের আড়াল। ইবন কাসীর বলেন: যে গোপনে আল্লাহকে ভয় করেছে, যেখানে আল্লাহ ছাড়া কেউ তাকে দেখে না। বাগাভী ও কুরতুবী দুজনেই দাহহাক ও সুদ্দী থেকে বর্ণনা করেন: এর মানে নির্জনে, যখন কেউ তাকে দেখছে না। দুজনেই হাসান থেকেও বর্ণনা আনেন, যিনি কথাটিকে একটি দৃশ্যে বলেন: যখন সে পর্দা নামিয়ে দেয় আর দরজা বন্ধ করে। বাগাভী ও কুরতুবী এ বর্ণনা রাখেন তাঁদের নিজেদের ব্যাখ্যার পাশে, যেখানে অর্থ তাঁকে না দেখে ভয় করা। তাই তাঁদের কাছে দুটি পাঠ পাশাপাশিই থাকে।"
          },
          {
            "en": "As-Sa'di also gives this reading, before the reading he calls apparent. Fear in the unseen, he says, is fear while hidden from people's eyes, and this is real fear. Fear shown while people look on and are present may be for show and for reputation, and then it proves nothing. The fear that benefits is fear of Allah in the unseen and the witnessed alike. As-Sa'di thus holds both, calling the previous section's reading the apparent sense; Ibn Kathir and the reports from ad-Dahhak, as-Suddi and al-Hasan give only this reading.",
            "bn": "সা'দীও এ পাঠটি দেন, যেটিকে তিনি বাহ্যিক অর্থ বলেন তার আগেই। তাঁর ভাষায়, অদৃশ্যে ভয় মানে মানুষের চোখের আড়ালে থাকা অবস্থায় ভয়, আর এটাই আসল ভয়। মানুষ যখন দেখছে, সামনে উপস্থিত আছে, তখনকার ভয় লোক দেখানো আর সুনামের জন্যও হতে পারে। তখন তা ভয়ের প্রমাণ দেয় না। উপকারী ভয় হল অদৃশ্যে ও প্রকাশ্যে, দুই অবস্থাতেই আল্লাহকে ভয় করা। অর্থাৎ সা'দী দুটিই রাখেন, তবে বাহ্যিক অর্থের মর্যাদা দেন আগের অংশের পাঠটিকে। ইবন কাসীর এবং দাহহাক, সুদ্দী ও হাসানের বর্ণনা দেয় শুধু এই পাঠটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearing the One Who Is Merciful",
          "bn": "যিনি দয়াময়, তাঁকেই ভয়"
        },
        "p": [
          {
            "en": "The verse calls the Lord who is feared ar-Rahman, the Most Merciful. Of the commentaries fetched for this verse, none stops to say why this name stands here. At-Tabari, Ibn Kathir and the Muyassar simply restate the phrase as whoever feared Allah. As-Sa'di comes closest. He glosses man khashiya ar-Rahman as a person who feared Him in the manner of someone who knows his Lord and hopes for His mercy. In his gloss the fear already carries hope inside it.",
            "bn": "আয়াতটি যাঁকে ভয় করা হয়, তাঁর নাম নেয় আর-রহমান, পরম দয়াময়। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই থেমে বলে না, এখানে ঠিক এ নামটি কেন। তাবারী, ইবন কাসীর ও মুয়াসসার কথাটিকে সোজা বলে দেন: যে আল্লাহকে ভয় করেছে। সবচেয়ে কাছে আসেন সা'দী। মান খাশিয়ার রহমান-এর ব্যাখ্যায় তিনি বলেন: যে তাঁকে ভয় করেছে এমনভাবে, যেভাবে করে সেই লোক যে নিজের রবকে চেনে আর তাঁর রহমতের আশা রাখে। তাঁর ব্যাখ্যায় ভয়ের ভেতরেই আশা বসে আছে।"
          },
          {
            "en": "What follows is this article's own observation, not a commentator's. The verse could have named a name of might or of punishment; it names the name of mercy. Fear of a merciful Lord is not the dread of a tyrant. It looks more like the fear of losing what has been given, or of meeting kindness with ingratitude. And a fear that knows its Lord is merciful is the kind that can turn back to Him instead of running away, which is exactly what the second half of the verse describes.",
            "bn": "এরপরের কথাটুকু এ প্রবন্ধের নিজস্ব পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। আয়াতটি চাইলে প্রতাপ বা শাস্তির কোনো নাম নিতে পারত। নিয়েছে রহমতের নাম। দয়াময় রবের ভয় কোনো জালিমের আতঙ্ক নয়। তা বরং অনেকটা পাওয়া জিনিস হারানোর ভয়, কিংবা দয়ার জবাবে অকৃতজ্ঞতা দেখানোর ভয়। আর যে ভয় জানে তার রব দয়াময়, সে ভয় পালিয়ে যায় না, তাঁর দিকে ফিরে আসে। আয়াতের দ্বিতীয় অংশ ঠিক এটাই বর্ণনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tears in an Empty Room",
          "bn": "নির্জন ঘরের অশ্রু"
        },
        "p": [
          {
            "en": "On whoever feared the Most Merciful unseen, Ibn Kathir adds: as in his saying, peace be upon him, and a man who remembered Allah alone, and his eyes overflowed. He quotes only that clause. It belongs to a longer hadith in Sahih al-Bukhari, number 660, narrated by Abu Hurayrah: \"Allah will give shade, to seven, on the Day when there will be no shade but His.\" The seventh of them, in that narration, is \"a person who remembers Allah in seclusion and his eyes are then flooded with tears.\"",
            "bn": "যে না দেখে দয়াময়কে ভয় করেছে, এ কথার ব্যাখ্যায় ইবন কাসীর যোগ করেন: যেমন তাঁর বাণী, তাঁর উপর শান্তি বর্ষিত হোক, আর এক ব্যক্তি যে নির্জনে আল্লাহকে স্মরণ করল আর তার দুচোখ উপচে পড়ল। তিনি শুধু এ অংশটুকুই উদ্ধৃত করেন। অংশটি সহীহ বুখারীর ৬৬০ নম্বর হাদীসের, যা আবু হুরায়রা (রাঃ) বর্ণনা করেছেন: \"যেদিন আল্লাহর ছায়া ছাড়া আর কোনো ছায়া থাকবে না, সেদিন আল্লাহ সাত ব্যক্তিকে তাঁর ছায়া দেবেন।\" সে বর্ণনায় এই সাতটি শ্রেণির সপ্তম হল \"এমন ব্যক্তি, যে নির্জনে আল্লাহকে স্মরণ করে আর তার দুচোখ অশ্রুতে ভেসে যায়।\""
          },
          {
            "en": "Two cautions. The hadith itself does not mention this verse; the link is Ibn Kathir's comparison, not a report that the Prophet ﷺ explained the verse with it. No other fetched commentary attaches a hadith to 50:33. And the same narration also counts a man who refuses a woman of rank and beauty and says, I am afraid of Allah, and a man who gives charity so secretly that his left hand does not know what his right hand gives. That these too are fear in the unseen is this article's observation; Ibn Kathir cites only the man who wept.",
            "bn": "দুটি সতর্কতা। হাদীসটি নিজে এ আয়াতের কথা বলে না। সংযোগটা ইবন কাসীরের তুলনা, এমন কোনো বর্ণনা নয় যে নবী ﷺ এ হাদীস দিয়ে আয়াতটি ব্যাখ্যা করেছেন। সংগৃহীত আর কোনো তাফসীর ৫০:৩৩ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না। আর একই বর্ণনায় আরও আছে সেই ব্যক্তি, যাকে উচ্চ মর্যাদার সুন্দরী নারী ডাকে আর সে বলে, আমি আল্লাহকে ভয় করি। আছে সেই ব্যক্তিও, যে এত গোপনে সদকা করে যে তার ডান হাত কী দিল বাঁ হাত জানে না। এরাও অদৃশ্যে ভয়ের নমুনা, এটা এ প্রবন্ধের পর্যবেক্ষণ। ইবন কাসীর উদ্ধৃত করেন শুধু সেই কান্নারত ব্যক্তিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart That Turns Back",
          "bn": "যে অন্তর ফিরে আসে"
        },
        "p": [
          {
            "en": "Then the second act: wa-ja'a bi-qalbin munib, and came with a heart that turns. At-Tabari explains: he came to Allah with a heart repenting of its sins, returning from what Allah dislikes to what pleases Him. He relays from Qatada that munib means turning to his Lord, facing towards Him. The Muyassar has a heart repenting of its sins. As-Sa'di describes a heart marked by turning to its Master, whose motives are drawn towards what pleases Him. The word in their hands is about direction: away from sin and towards Allah, again and again.",
            "bn": "এরপর দ্বিতীয় কাজ: ওয়া জাআ বিকালবিম মুনীব, আর সে এল ফেরা অন্তর নিয়ে। তাবারী ব্যাখ্যা করেন: সে আল্লাহর কাছে এল এমন অন্তর নিয়ে, যা নিজের গুনাহ থেকে তওবা করেছে, আল্লাহ যা অপছন্দ করেন তা ছেড়ে ফিরে এসেছে যা তাঁকে খুশি করে তার দিকে। তিনি কাতাদা থেকে বর্ণনা করেন: মুনীব মানে নিজের রবের দিকে ফেরা, তাঁর দিকে মুখ করা। মুয়াসসারে আছে গুনাহ থেকে তওবাকারী অন্তর। সা'দী বর্ণনা দেন এমন অন্তরের, যার পরিচয় নিজের মালিকের দিকে ফিরে যাওয়া, আর যার সব টান তাঁর সন্তুষ্টির দিকে। তাঁদের হাতে শব্দটি দিকের কথা বলে: গুনাহ থেকে সরে আল্লাহর দিকে, বারবার।"
          },
          {
            "en": "Al-Qurtubi gives two glosses: turned towards obedience, and, it is said, sincere. Al-Baghawi joins them: sincere, turned towards the obedience of Allah. Al-Qurtubi then quotes Abu Bakr al-Warraq, and Ma'arif al-Qur'an quotes him too: the sign of the munib is that he knows the sanctity owed to Allah, holds to Him as his patron, is humble before His majesty, and leaves the desire of his own self. That last clause is the practical test. A turning heart is known by what it lets go of, not only by what it says.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন: আনুগত্যের দিকে মুখ করা, আর বলা হয়েছে, মুখলিস বা খাঁটি। বাগাভী দুটিকে জুড়ে দেন: খাঁটি, আল্লাহর আনুগত্যের দিকে মুখ করা। এরপর কুরতুবী আবু বকর আল-ওয়াররাকের কথা উদ্ধৃত করেন, আর মাআরিফুল কুরআনও তাঁকে উদ্ধৃত করে: মুনীবের আলামত হল, সে আল্লাহর মর্যাদা চেনে, তাঁকেই অভিভাবক বলে আঁকড়ে থাকে, তাঁর মহিমার সামনে বিনয়ী থাকে, আর নিজের নফসের খেয়ালখুশি ছেড়ে দেয়। শেষ কথাটাই হাতে-কলমে কাজের। ফেরা অন্তর চেনা যায় সে কী ছেড়ে দেয় তা দিয়ে, শুধু মুখের কথা দিয়ে নয়।"
          },
          {
            "en": "The surah has used this word before. In 50:8 the heavens, the earth and the rain are called insight and a reminder for every servant who is munib. The same word now describes the heart that arrives. And awwab in 50:32 is also a word of returning. Reading these three as one thread through Qaf is this article's observation, not a commentator's. It suggests that the heart which turned at the signs is the heart which is welcomed at the end.",
            "bn": "সূরাটি এ শব্দ আগেও ব্যবহার করেছে। ৫০:৮ আয়াতে আকাশ, পৃথিবী আর বৃষ্টিকে বলা হয়েছে প্রত্যেক মুনীব বান্দার জন্য অন্তর্দৃষ্টি ও উপদেশ। একই শব্দ এখন বর্ণনা করছে সেই অন্তরকে যা এসে পৌঁছায়। আর ৫০:৩২ আয়াতের আওয়াব শব্দটিও ফিরে আসার শব্দ। সূরা কাফের ভেতর দিয়ে এ তিনটিকে একই সুতোয় পড়া এ প্রবন্ধের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। পড়াটা ইঙ্গিত দেয়, যে অন্তর নিদর্শন দেখে ফিরেছিল, শেষে সে অন্তরকেই স্বাগত জানানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming to Him With It",
          "bn": "সেই অন্তর নিয়ে তাঁর কাছে"
        },
        "p": [
          {
            "en": "Came where, and when? Ibn Kathir says: he met Allah on the Day of Resurrection with a sound heart, turning to Him, humble before Him. The Muyassar also places the arrival at the meeting on the Day of Resurrection, and at-Tabari says he came to Allah. Al-Qurtubi, speaking in his own voice, adds that the turning heart may be the sound heart of 26:89, except whoever comes to Allah with a sound heart, and closes with and Allah knows best. So two commentators set the two adjectives, munib and salim, side by side.",
            "bn": "কোথায় এল, কখন? ইবন কাসীর বলেন: সে কিয়ামতের দিন আল্লাহর সঙ্গে সাক্ষাৎ করল সুস্থ অন্তর নিয়ে, যা তাঁর দিকে ফেরা, তাঁর সামনে বিনীত। মুয়াসসারও আগমনটিকে রাখে কিয়ামতের দিনের সাক্ষাতে, আর তাবারী বলেন, সে আল্লাহর কাছে এল। কুরতুবী নিজের পক্ষ থেকে যোগ করেন, ফেরা অন্তর হয়তো ২৬:৮৯ আয়াতের সুস্থ অন্তরই, যেখানে বলা হয়েছে, তবে যে আল্লাহর কাছে সুস্থ অন্তর নিয়ে আসে। আর তিনি শেষ করেন 'আল্লাহই ভালো জানেন' বলে। এভাবে দুজন তাফসীরকার মুনীব আর সালীম, দুটি বিশেষণকে পাশাপাশি রাখেন।"
          },
          {
            "en": "Then comes 50:34: enter it in peace; this is the Day of eternity. Ibn Kathir, in the abridged English, says they will have security from the punishment of Allah and the angels will greet them with salam, according to Qatada's explanation, and that they will remain in Paradise forever. So 50:33 sits between the promise and the invitation. What a person carries to that door was built before the Day; the verse only reads out what is already there.",
            "bn": "তারপর আসে ৫০:৩৪ আয়াত: শান্তির সঙ্গে এতে প্রবেশ কর, এটা চিরস্থায়িত্বের দিন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কাতাদার ব্যাখ্যা অনুসারে বলে, তারা আল্লাহর শাস্তি থেকে নিরাপত্তা পাবে আর ফেরেশতারা তাদের সালাম জানাবে। সেখানে এও আছে যে তারা চিরকাল জান্নাতে থাকবে। অর্থাৎ ৫০:৩৩ আয়াত বসেছে ওয়াদা আর আমন্ত্রণের মাঝখানে। সেই দরজায় মানুষ যা বয়ে নিয়ে যায়, তা তৈরি হয়েছিল ওই দিনের আগেই। আয়াতটি শুধু পড়ে শোনায় যা আগে থেকেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear No One Can Inspect",
          "bn": "যাচাইয়ের বাইরের ভয়"
        },
        "p": [
          {
            "en": "Because the fear this verse praises is by its nature hidden, the verse gives no one a way to grade another person's fear, or to say which living person belongs to the company it describes. As-Sa'di's warning cuts the other way: fear put on display, where people are watching, may be for show. The verse is a mirror for whoever reads it. Its question is not whether others fear Allah in private, but whether I do.",
            "bn": "আয়াতটি যে ভয়ের প্রশংসা করে, তা স্বভাবতই গোপন। তাই অন্যের ভয় মাপার কোনো উপায় আয়াতটি কাউকে দেয় না। কোন জীবিত মানুষ তার বর্ণিত দলের অন্তর্ভুক্ত, তা বলার অধিকারও দেয় না। সা'দীর সতর্কবাণী বরং উল্টো দিকে কাটে: মানুষের চোখের সামনে প্রদর্শিত ভয় লোক দেখানোও হতে পারে। আয়াতটি পাঠকের জন্য আয়না। তার প্রশ্ন এ নয় যে অন্যরা গোপনে আল্লাহকে ভয় করে কি না। প্রশ্ন হল, আমি করি কি না।"
          },
          {
            "en": "In practice, the verse asks for two things that only the self can see. One is the shut door: a room, a screen, an hour where no one would ever know, and the choice made there for Allah's sake alone. The other is the turning: not a heart that never slips, but one that comes back quickly when it does, leaving the desire it was following. The verse puts both in the past tense; they are built now. Fear the Most Merciful there, hoping in His mercy, and keep returning, so that the heart you bring is one that has practised turning.",
            "bn": "বাস্তবে আয়াতটি দুটি জিনিস চায়, যা শুধু নিজেই দেখা যায়। একটি হল বন্ধ দরজা: একটি ঘর, একটি পর্দা, একটি সময়, যখন কেউ কোনোদিন জানবে না। সেখানে শুধু আল্লাহর জন্য যে সিদ্ধান্ত নেওয়া হয়, সেটাই। অন্যটি হল ফিরে আসা। এমন অন্তর নয় যে কখনো পিছলায় না, বরং পিছলালে দ্রুত ফিরে আসে আর যে খেয়ালের পেছনে ছুটছিল তা ছেড়ে দেয়। আয়াত দুটিকেই বলে অতীত কালে, অথচ দুটিই গড়া হয় এখন। সেখানে দয়াময়কে ভয় করুন তাঁর রহমতের আশা রেখে, আর বারবার ফিরে আসুন, যাতে যে অন্তর নিয়ে যাবেন তা ফিরে আসায় অভ্যস্ত।"
          }
        ]
      }
    ]
  },
  "50:34": {
    "sections": [
      {
        "h": {
          "en": "Words Heard at the Threshold",
          "bn": "দোরগোড়ায় শোনা কথা"
        },
        "p": [
          {
            "en": "Udkhuluha bi-salam, dhalika yawm al-khulud: enter it in peace; this is the Day of eternity. Five Arabic words close a short passage that began in 50:31, where Paradise is brought near to the God-conscious, not far off. In 50:32 they are told that this is what they were promised, for every returner and keeper, and 50:33 describes them further: whoever feared the Most Merciful unseen and came with a turning heart. This verse is what those people hear. How the opening word of 50:33 attaches to it was taken up in that verse's article and is not repeated here.",
            "bn": "উদখুলূহা বিসালাম, যালিকা ইয়াওমুল খুলূদ: শান্তির সঙ্গে এতে প্রবেশ করো, এটা চিরস্থায়িত্বের দিন। আরবিতে মাত্র পাঁচ শব্দ, আর এতেই শেষ হয় ছোট একটি অংশ, যার শুরু ৫০:৩১ আয়াতে। সেখানে জান্নাতকে মুত্তাকীদের কাছে আনা হয়, একটুও দূরে নয়। ৫০:৩২ আয়াতে তাদের বলা হয়, এটাই সেই জিনিস যার ওয়াদা তোমাদের দেওয়া হয়েছিল, প্রত্যেক ফিরে আসা ও হেফাজতকারীর জন্য। ৫০:৩৩ আয়াত তাদের আরও চিনিয়ে দেয়: যে না দেখে পরম দয়াময়কে ভয় করেছে আর ফিরে আসা অন্তর নিয়ে হাজির হয়েছে। এ আয়াত সেই মানুষদের কানে পৌঁছানো কথা। ৫০:৩৩ আয়াতের প্রথম শব্দটি এর সঙ্গে কীভাবে জোড়া লাগে, তা ওই আয়াতের প্রবন্ধে আলোচিত হয়েছে, এখানে আবার বলা হচ্ছে না।"
          },
          {
            "en": "Who says it? The verse does not say. Al-Qurtubi and al-Baghawi both open their comment with a passive: it will be said to the people of these qualities, enter it. The Muyassar uses the same form, it will be said to these believers, and as-Sa'di has it will be said to these pious and righteous ones. None of the four names a speaker for the command itself, and this article keeps the same reserve. Who greets them is a separate question, and the answer one early authority gives to it comes below.",
            "bn": "কথাটা কে বলবেন? আয়াত তা বলে না। কুরতুবী ও বাগাভী দুজনেই কর্তা উহ্য রেখে ব্যাখ্যা শুরু করেন: এই গুণের অধিকারীদের বলা হবে, এতে প্রবেশ করো। মুয়াসসারও একই ধাঁচে বলে, এই মুমিনদের বলা হবে। সা'দী লেখেন, এই মুত্তাকী ও নেককারদের বলা হবে। চারজনের কেউই আদেশটির বক্তার নাম বলেননি, আর এ প্রবন্ধও সেই সংযম মেনে চলবে। তাদের সালাম কে দেবেন, সেটা আলাদা প্রশ্ন। প্রথম যুগের একজন ব্যাখ্যাকার তার যে জবাব দেন, তা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Whoever, Many Who Enter",
          "bn": "বর্ণনা একবচনে, প্রবেশ বহুবচনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on a point of grammar. The passage began with man khashiya, whoever feared: a singular verb after a word that is singular in form. Yet the command here is udkhuluha, plural: enter it, all of you. His explanation is brief. He says man can carry the meaning of a plural. In form the word points to one person at a time, while in sense it covers everyone it describes, so the verse can move from whoever to all of you with no break in the sentence. Among the commentaries fetched for this verse, al-Qurtubi alone raises the point.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি বিষয়ে থামেন। অংশটির শুরু হয়েছিল মান খাশিয়া দিয়ে, অর্থাৎ যে ভয় করেছে। শব্দটি গঠনে একবচন, ক্রিয়াটিও একবচন। অথচ এখানে আদেশটি উদখুলূহা, বহুবচন: তোমরা সবাই এতে প্রবেশ করো। তাঁর ব্যাখ্যা ছোট্ট। তিনি বলেন, মান শব্দটি বহুবচনের অর্থ বহন করতে পারে। গঠনে সে একজন একজন করে মানুষকে দেখায়, কিন্তু অর্থে যাদের বর্ণনা দেয় তাদের সবাইকে ধরে। তাই বাক্য না ভেঙেই আয়াত যে থেকে তোমরা সবাই-তে চলে যেতে পারে। এ আয়াতের জন্য আনা তাফসীরগুলোর মধ্যে কেবল কুরতুবীই প্রসঙ্গটি তুলেছেন।"
          },
          {
            "en": "The it in udkhuluha is Paradise. Ibn Kathir, al-Baghawi and the Muyassar say so outright, and at-Tabari paraphrases enter this Paradise. The pronoun reaches back to al-janna in 50:31, the Paradise brought near. That the description in 50:33 is singular, a fear and a heart that each person carries alone, while the entry is plural, is this article's own observation. Each comes with a heart of his own, and they go in together. The grammar does not make that point by itself; it only lets a reader notice it.",
            "bn": "উদখুলূহা শব্দের হা, অর্থাৎ এতে, বলতে জান্নাত। ইবন কাসীর, বাগাভী ও মুয়াসসার সরাসরি তা বলেন, আর তাবারী ব্যাখ্যায় লেখেন: এই জান্নাতে প্রবেশ করো। সর্বনামটি ফিরে যায় ৫০:৩১ আয়াতের আল-জান্নাহ শব্দে, যে জান্নাতকে কাছে আনা হয়েছে। ৫০:৩৩ আয়াতের বর্ণনা একবচনে, কারণ ভয় আর অন্তর প্রত্যেকে একা বয়ে আনে। কিন্তু প্রবেশ বহুবচনে। এই পর্যবেক্ষণ প্রবন্ধের নিজের। প্রত্যেকে আসে নিজের অন্তর নিয়ে, আর ঢোকে সবাই একসঙ্গে। ব্যাকরণ নিজে এ কথা বলে না, শুধু পাঠককে তা খেয়াল করার সুযোগ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From What Came Before",
          "bn": "পেছনের সব কষ্ট থেকে নিরাপদ"
        },
        "p": [
          {
            "en": "At-Tabari reads bi-salam as security, aman, and lists what it secures them from: worry, anger and punishment, and the hardships you used to meet in the world. The last item looks backward. The door of Paradise is where punishment is held off, and on his reading it is also where the ordinary griefs of a lifetime stop. He then gives Qatada's gloss with his own chain: they were safe from Allah's punishment, and greeting was given to them. In at-Tabari's wording the verb of that second clause has no stated subject.",
            "bn": "তাবারী বিসালাম পড়েন নিরাপত্তা, আমান অর্থে, আর কী থেকে নিরাপত্তা তার তালিকাও দেন: দুশ্চিন্তা, ক্রোধ ও শাস্তি থেকে, আর দুনিয়ায় তোমরা যেসব কষ্টের মুখোমুখি হতে তা থেকে। শেষ কথাটা পেছনে ফিরে তাকায়। জান্নাতের দরজায় শাস্তি তো থেমে যায়ই, তাঁর ব্যাখ্যায় সেখানেই থেমে যায় সারা জীবনের সাধারণ দুঃখগুলোও। এরপর তিনি নিজের সনদে কাতাদার ব্যাখ্যা আনেন: তারা আল্লাহর শাস্তি থেকে নিরাপদ রইল, আর তাদের সালাম দেওয়া হলো। তাবারীর শব্দে দ্বিতীয় বাক্যাংশের ক্রিয়াটির কর্তা উল্লেখ নেই।"
          },
          {
            "en": "Ibn Kathir cites the same Qatada with the subject filled in: they were safe from Allah's punishment, and the angels of Allah greeted them. The abridged English of his commentary gives the same two halves, security from the torment and the angels' salam, according to Qatada's explanation. So in Qatada's reading, as both commentators relay it, the word does two jobs at once: it removes a danger and it brings a greeting. Neither commentator sets it against any other reading or adds a reading of his own.",
            "bn": "ইবন কাসীর একই কাতাদার কথা আনেন, তবে কর্তাসহ: তারা আল্লাহর শাস্তি থেকে নিরাপদ রইল, আর আল্লাহর ফেরেশতারা তাদের সালাম দিলেন। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই দুই অংশ আছে, কাতাদার ব্যাখ্যা অনুযায়ী আজাব থেকে নিরাপত্তা আর ফেরেশতাদের সালাম। অর্থাৎ দুই তাফসীরকারের বর্ণনায় কাতাদার পাঠে শব্দটি একসঙ্গে দুটি কাজ করে। বিপদ সরিয়ে দেয়, আবার অভ্যর্থনাও নিয়ে আসে। তাঁদের কেউই একে অন্য কোনো পাঠের মুখোমুখি দাঁড় করাননি, নিজের কোনো পাঠও যোগ করেননি।"
          },
          {
            "en": "The Muyassar and as-Sa'di use almost the same sentence: an entry joined to safety from blights and evils, in which every hardship is kept away. As-Sa'di then adds his own clause: there is no break in their bliss, and nothing to muddy or spoil it. That pair names something most joys in this world carry, a small shadow that comes in with them, and he says it will be absent. Where at-Tabari counted the griefs that are left outside, as-Sa'di describes the joy that is let in.",
            "bn": "মুয়াসসার ও সা'দী প্রায় একই বাক্য ব্যবহার করেন: এমন প্রবেশ, যার সঙ্গে আছে সব আপদ ও অনিষ্ট থেকে নিরাপত্তা, আর যেখানে সব অপ্রিয় জিনিস থেকে তারা নিরাপদ। সা'দী তারপর নিজের একটি বাক্য জোড়েন: তাদের নিয়ামতে কোনো ছেদ নেই, তাকে ঘোলা বা বিস্বাদ করার কিছুও নেই। দুনিয়ার বেশিরভাগ আনন্দের সঙ্গে একটা হালকা ছায়া লেগে থাকে। সা'দী বলছেন, সেখানে সেই ছায়া থাকবে না। তাবারী গুনেছেন কোন দুঃখগুলো বাইরে পড়ে থাকবে, আর সা'দী বর্ণনা দেন ভেতরে ঢোকা আনন্দের।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety, Greeting, or Lasting Gift",
          "bn": "নিরাপত্তা, সালাম, নাকি অফুরান নিয়ামত"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi set out the word's range in nearly identical lines. First, with safety from punishment; al-Baghawi adds, and from worries. Then, introduced by qila, it has been said: with salam from Allah and His angels upon them. Then a third, again with qila: with safety from the blessings ever passing away. Neither scholar names who held each view, and neither picks among them. The form qila marks them as reported opinions, set side by side, and the article leaves them that way.",
            "bn": "কুরতুবী ও বাগাভী প্রায় একই ভাষায় শব্দটির অর্থের পরিসর তুলে ধরেন। প্রথমত, শাস্তি থেকে নিরাপত্তাসহ। বাগাভী সঙ্গে যোগ করেন, দুশ্চিন্তা থেকেও। তারপর কীলা, অর্থাৎ বলা হয়েছে, এই শব্দ দিয়ে আনেন: তাদের প্রতি আল্লাহ ও তাঁর ফেরেশতাদের সালামসহ। তারপর তৃতীয় অর্থ, আবারও কীলা দিয়ে: নিয়ামত কখনো ফুরিয়ে যাওয়া থেকে নিরাপত্তাসহ। কোন মত কার, তা তাঁরা কেউ বলেননি, কোনোটিকে বেছেও নেননি। কীলা শব্দটি বুঝিয়ে দেয় যে এগুলো বর্ণিত মত, পাশাপাশি রাখা। প্রবন্ধও এগুলোকে সেভাবেই রেখে দিচ্ছে।"
          },
          {
            "en": "Two English-language sources frame the word the same way, as a choice between meanings. Al-Jalalayn gives secure from every fear, or else with a greeting, and explains the second as greet and enter. Sayyid Abul A'la Maududi says that if salam is taken as peace and security, the sense is enter safe from every grief, sorrow and anxiety; if it is taken as the greeting itself, the sense is enter welcomed with salam by Allah and His angels. He too leaves both standing.",
            "bn": "ইংরেজিতে পাওয়া দুটি সূত্রও শব্দটিকে একইভাবে দেখে, কয়েকটি অর্থের মধ্যে বাছাইয়ের প্রশ্ন হিসেবে। জালালাইন বলে, সব ভয় থেকে নিরাপদ হয়ে, নয়তো সালামসহ। দ্বিতীয়টির ব্যাখ্যা দেয় এভাবে: সালাম দাও আর প্রবেশ করো। সাইয়্যেদ আবুল আ'লা মওদূদী বলেন, সালাম যদি শান্তি ও নিরাপত্তা অর্থে ধরা হয়, তাহলে মানে দাঁড়ায় সব দুঃখ, শোক ও উদ্বেগ থেকে মুক্ত হয়ে প্রবেশ করো। আর যদি সালাম মানে অভিবাদনই হয়, তবে অর্থ হবে আল্লাহ ও তাঁর ফেরেশতাদের সালামে স্বাগত হয়ে প্রবেশ করো। তিনিও দুটোকেই রেখে দেন।"
          },
          {
            "en": "This article does not decide among them, and the sources give it no reason to. One remark only. Qatada's gloss, as at-Tabari and Ibn Kathir relay it, already holds two of the meanings together, safety and greeting, so the readings need not exclude each other. That is an observation about how the sources overlap, not a ruling between them. The third reading, safety from the blessings ever passing, is taken up again below, because it is the one that leans toward the second half of the verse.",
            "bn": "এ প্রবন্ধ এদের মধ্যে কোনো রায় দিচ্ছে না, সূত্রগুলোও তেমন কোনো কারণ দেয় না। শুধু একটি কথা। তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদার ব্যাখ্যায় দুটি অর্থ আগে থেকেই একসঙ্গে আছে, নিরাপত্তা আর সালাম। কাজেই পাঠগুলো একে অন্যকে বাতিল করে দেয়, এমন নয়। এটা সূত্রগুলো কোথায় মিলে যায় তার পর্যবেক্ষণ, তাদের মধ্যে ফয়সালা নয়। তৃতীয় পাঠটি, নিয়ামত ফুরিয়ে যাওয়া থেকে নিরাপত্তা, নিচে আবার আসবে, কারণ এটাই আয়াতের দ্বিতীয় অর্ধের দিকে ঝুঁকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Death, No Moving On",
          "bn": "মৃত্যু নেই, স্থানান্তরও নেই"
        },
        "p": [
          {
            "en": "Dhalika yawm al-khulud: that is the Day of eternity. At-Tabari reads the pointer dhalika back over the whole scene. In his paraphrase Allah says: this that I have described to you, people, of My bringing into Paradise whomever I bring in, is the day of people's entry into Paradise, remaining in it without end. On his reading the day takes its name from what begins on it. The entry happens once, at a moment; what it opens onto has no last moment at all.",
            "bn": "যালিকা ইয়াওমুল খুলূদ: এটা চিরস্থায়িত্বের দিন। তাবারী যালিকা শব্দের ইশারা পুরো দৃশ্যের উপর ফিরিয়ে নেন। তাঁর ব্যাখ্যায় আল্লাহ বলছেন: হে মানুষ, যাকে আমি জান্নাতে প্রবেশ করাই তাকে প্রবেশ করানোর যে বিবরণ তোমাদের দিলাম, সেটা মানুষের জান্নাতে প্রবেশের দিন, যেখানে তারা থাকবে সীমাহীন কাল। তাঁর পাঠে দিনটির নাম হয়েছে সেদিন যা শুরু হয় তা দিয়ে। প্রবেশ ঘটে একবার, নির্দিষ্ট এক মুহূর্তে। কিন্তু যার দিকে তা খোলে, তার কোনো শেষ মুহূর্ত নেই।"
          },
          {
            "en": "He then quotes Qatada, who swears to it: they have been made eternal, by Allah, so they do not die; they have settled, so they do not move on; they have been blessed, so they do not fall into misery. Each clause sets a gift against the loss that ends it in this world. A life here ends in death; a home here is left for another; comfort here gives way to hardship. Qatada names all three losses and shuts each of them out.",
            "bn": "এরপর তাবারী কাতাদার কথা আনেন, যিনি কসম খেয়ে বলেন: আল্লাহর কসম, তাদের চিরস্থায়ী করা হয়েছে, তাই তারা মরবে না। তারা স্থায়ী হয়েছে, তাই অন্য কোথাও সরে যাবে না। তারা নিয়ামত পেয়েছে, তাই কখনো দুর্দশায় পড়বে না। প্রতিটি বাক্য এক একটি দানকে দাঁড় করায় সেই ক্ষতির বিপরীতে, যা দুনিয়ায় ওই দানকে শেষ করে দেয়। এখানে জীবন শেষ হয় মৃত্যুতে, ঘর ছেড়ে যেতে হয় অন্য ঘরে, আরাম বদলে যায় কষ্টে। কাতাদা তিনটি ক্ষতির নামই নেন, আর প্রতিটির পথ বন্ধ করে দেন।"
          },
          {
            "en": "Ibn Kathir's wording runs close: they remain in Paradise forever, never dying, never moving away, and they do not seek any change from it. That last phrase, la yabghuna 'anha hiwala, is word for word the close of 18:108, though Ibn Kathir does not cite that verse here. As-Sa'di calls it the day that has no ending and no death, and none of the things that cloud a life. The Muyassar says simply: that is the Day of eternity, without interruption.",
            "bn": "ইবন কাসীরের ভাষাও কাছাকাছি: তারা চিরকাল জান্নাতে থাকবে, কখনো মরবে না, কখনো সেখান থেকে সরবে না, আর সেখান থেকে কোনো বদলও চাইবে না। শেষ কথাটি, লা ইয়াবগূনা আনহা হিওয়ালা, হুবহু ১৮:১০৮ আয়াতের শেষাংশ। তবে ইবন কাসীর এখানে ওই আয়াতের উল্লেখ করেননি। সা'দী বলেন, এ এমন দিন যার কোনো অবসান নেই, মৃত্যু নেই, জীবন ঘোলা করার মতো কিছুই নেই। মুয়াসসার সংক্ষেপে বলে: এটাই চিরস্থায়িত্বের দিন, কোনো ছেদ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Days Named in Qaf",
          "bn": "সূরা কাফে নাম পাওয়া তিন দিন"
        },
        "p": [
          {
            "en": "The words dhalika yawm, that is the Day of, occur three times in this surah. In 50:20 the horn is blown: that is the Day of the threat. Here: that is the Day of eternity. In 50:42 they hear the Blast in truth: that is the Day of coming forth. The article on 50:20 already set the threat beside the promise, so a pointer back to it is enough. The pattern itself is the article's own observation from the surah's text; none of the commentaries fetched for this verse draws it.",
            "bn": "যালিকা ইয়াওম, অর্থাৎ এটা অমুক দিন, কথাটি এ সূরায় তিনবার এসেছে। ৫০:২০ আয়াতে শিঙায় ফুঁ দেওয়া হয়: এটা হুঁশিয়ারির দিন। এখানে: এটা চিরস্থায়িত্বের দিন। ৫০:৪২ আয়াতে তারা সত্যসহ মহানাদ শুনবে: এটা বের হয়ে আসার দিন। হুঁশিয়ারি আর প্রতিশ্রুতিকে পাশাপাশি রাখার কাজটি ৫০:২০ আয়াতের প্রবন্ধে হয়ে গেছে, তাই সেদিকে শুধু ইশারাই যথেষ্ট। এই মিলটুকু সূরার পাঠ থেকে প্রবন্ধের নিজের পর্যবেক্ষণ। এ আয়াতের জন্য আনা কোনো তাফসীর তা দেখায়নি।"
          },
          {
            "en": "Within the verse, the command comes before the name. People are first told to enter in peace, and only then told what day it is. If the peace includes, as the third reported reading in al-Qurtubi and al-Baghawi has it, safety from the blessings ever passing away, then the name that follows says the same thing a second time, as a fact about the day rather than a promise about the gift. As-Sa'di's gloss on the name, no ending and no death, points the same way. The link between the halves is this article's reading.",
            "bn": "আয়াতের ভেতরে আদেশ আগে, নাম পরে। মানুষকে প্রথমে বলা হয় শান্তির সঙ্গে প্রবেশ করো, তারপর জানানো হয় এটা কোন দিন। কুরতুবী ও বাগাভীর উদ্ধৃত তৃতীয় মতে শান্তির মধ্যে যদি নিয়ামত কখনো না ফুরানোর নিরাপত্তাও থাকে, তবে পরের নামটি সেই কথাই দ্বিতীয়বার বলে। একবার দানের প্রতিশ্রুতি হিসেবে, আরেকবার দিনটির পরিচয় হিসেবে। দিনটির নামের ব্যাখ্যায় সা'দীর কথা, কোনো অবসান নেই, মৃত্যু নেই, একই দিকে ইশারা করে। দুই অংশের এই সংযোগ প্রবন্ধের নিজের পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration on This Verse",
          "bn": "এ আয়াতে কোনো বর্ণনা নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The reports nearby belong to neighbouring verses. In the abridged English of Ibn Kathir, the narrations about Hell asking for more stand on 50:30, and the man who remembered Allah alone and wept is cited on 50:33, whose article discusses it. On 50:35, the next verse, Ibn Kathir compares and with Us is more to 10:26 and mentions a report in Muslim, from Suhayb, about the word more. That belongs to the next verse's discussion and is left there.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কাছাকাছি যেসব বর্ণনা আছে, সেগুলো পাশের আয়াতগুলোর। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে জাহান্নামের আরও চাওয়ার বর্ণনাগুলো ৫০:৩০ আয়াতের আলোচনায়। নির্জনে আল্লাহকে স্মরণ করে কেঁদে ফেলা মানুষের কথা এসেছে ৫০:৩৩ আয়াতে, আর সেটা ওই আয়াতের প্রবন্ধে আলোচিত। পরের আয়াত ৫০:৩৫-এ ইবন কাসীর আমার কাছে আরও আছে কথাটিকে ১০:২৬ আয়াতের সঙ্গে মিলিয়ে দেখেন, আর আরও শব্দটি নিয়ে সুহাইব (রাঃ) থেকে মুসলিমের একটি বর্ণনার উল্লেখ করেন। সেটা পরের আয়াতের আলোচনা, তাই সেখানেই থাকুক।"
          },
          {
            "en": "One caution follows from the verse's shape. The words are addressed to people described by their qualities in 50:32 and 50:33, not by name, family or group. The verse tells the reader what will be said to such people. It gives no one the standing to say it now about another person, or to withhold it from anyone. What a reader can do with the verse is the subject of the last section: to ask what he is carrying toward that door, and what he will still be carrying when he reaches it.",
            "bn": "আয়াতের গড়ন থেকেই একটা সতর্কতা আসে। কথাগুলো বলা হয়েছে ৫০:৩২ ও ৫০:৩৩ আয়াতে গুণ দিয়ে চেনানো মানুষদের, নাম, বংশ বা দল দিয়ে নয়। আয়াত পাঠককে জানায়, এমন মানুষদের কী বলা হবে। অন্য কারও ব্যাপারে আজই সে কথা ঘোষণা করার, বা কাউকে তা থেকে বঞ্চিত বলে দেওয়ার অধিকার কাউকে দেয় না। পাঠক এ আয়াত নিয়ে কী করতে পারেন, সেটা শেষ অংশের বিষয়। নিজেকে জিজ্ঞেস করা, ওই দরজার দিকে আমি কী বয়ে নিয়ে যাচ্ছি, আর সেখানে পৌঁছানোর সময়ও কী আমার সঙ্গে থেকে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rehearsing the Word Salam",
          "bn": "সালাম শব্দের মহড়া"
        },
        "p": [
          {
            "en": "Read with at-Tabari, the verse names what will be left outside: worry, anger, punishment, the hardships of the world. Most readers can name the ones they carry today. The verse does not ask anyone to pretend those away. It sets them, limited and dated, before a day that has no end, and a worry that feels total grows smaller against a horizon that long. That is not a promise about any one person's outcome. It is a sense of proportion the verse offers to whoever believes it.",
            "bn": "তাবারীর ব্যাখ্যা ধরে পড়লে আয়াতটি বলে দেয়, কী কী বাইরে পড়ে থাকবে: দুশ্চিন্তা, ক্রোধ, শাস্তি, দুনিয়ার কষ্ট। আজ নিজে কোনগুলো বয়ে বেড়াচ্ছেন, বেশিরভাগ পাঠকই তা বলতে পারবেন। আয়াত সেগুলোকে না দেখার ভান করতে বলে না। বরং সীমিত, মেয়াদি সেই কষ্টগুলোকে দাঁড় করায় এমন এক দিনের সামনে যার কোনো শেষ নেই। এত দীর্ঘ দিগন্তের পাশে যে দুশ্চিন্তাকে সব কিছু মনে হয়, সেটাও ছোট হয়ে আসে। এটা কোনো একজন মানুষের পরিণতি নিয়ে প্রতিশ্রুতি নয়। এ হলো অনুপাতের বোধ, যা আয়াতটি বিশ্বাসী যে কাউকে দেয়।"
          },
          {
            "en": "Two smaller habits follow, and both are this article's application, not a commentator's. One is to let as-Sa'di's phrase, a bliss with nothing to muddy it, loosen the grip on joys that do end, so that they are enjoyed without the demand that they last. The other is the word salam itself. A believer says it many times a day, at doors and in gatherings. Saying it with intent, as a real wish for the other person's safety, is a small rehearsal of the word that, on some of the readings above, will be heard at the last door.",
            "bn": "এখান থেকে দুটি ছোট অভ্যাস আসে, আর দুটোই এ প্রবন্ধের প্রয়োগ, কোনো তাফসীরকারের কথা নয়। একটি হলো সা'দীর সেই কথা, যে নিয়ামতকে ঘোলা করার কিছু নেই, তা দিয়ে ফুরিয়ে যাওয়া আনন্দগুলোর উপর মুঠো আলগা করা। তখন সেগুলো উপভোগ করা যায়, স্থায়ী হওয়ার দাবি ছাড়াই। অন্যটি সালাম শব্দটি নিজেই। একজন মুমিন দিনে বহুবার তা বলেন, দরজায়, মজলিসে। অন্যের নিরাপত্তার সত্যিকারের কামনা নিয়ে মন থেকে বলা সালাম যেন সেই শব্দের ছোট্ট মহড়া, যা ওপরের কয়েকটি পাঠ অনুযায়ী শেষ দরজায় শোনা যাবে।"
          }
        ]
      }
    ]
  },
  "50:36": {
    "sections": [
      {
        "h": {
          "en": "From the Garden Back to Earth",
          "bn": "জান্নাতের কথা থেকে মাটির পৃথিবীতে"
        },
        "p": [
          {
            "en": "Wa kam ahlakna qablahum min qarnin hum ashaddu minhum batshan fa-naqqabu fi l-biladi hal min mahis: how many a generation We destroyed before them, mightier than these in striking power, and they searched through the lands: is there any place of escape? Just before this the righteous were in the Garden, with whatever they wish and more besides (50:35). Now, in fifteen Arabic words, the surah comes back to the ground under its listeners' feet, and to the people who lived on it before them.",
            "bn": "ওয়া কাম আহলাকনা কাবলাহুম মিন কারনিন হুম আশাদ্দু মিনহুম বাতশান ফানাক্কাবূ ফিল বিলাদি হাল মিম মাহীস: এদের আগে আমি কত প্রজন্মকে ধ্বংস করেছি, যারা শক্তিতে এদের চেয়ে প্রবল ছিল, আর তারা দেশে দেশে চষে বেড়িয়েছিল; পালানোর কোনো জায়গা আছে কি? ঠিক আগের আয়াতে মুত্তাকীরা ছিলেন জান্নাতে। যা চান তা-ই পাচ্ছেন, আছে তারও বেশি (৫০:৩৫)। এবার আরবির পনেরোটি শব্দে সূরা ফিরে এল শ্রোতাদের পায়ের নিচের মাটিতে, তাদের আগে এখানে যারা বাস করে গেছে তাদের কাছে।"
          },
          {
            "en": "Before them means before the first listeners. At-Tabari names these as the polytheists of Quraysh who denied Muhammad ﷺ, and al-Muyassar agrees. Al-Qurtubi has the words spoken to the Prophet ﷺ himself: how many nations We destroyed, O Muhammad, before your people. In 50:12 to 50:14 the surah had listed ruined nations by name. Here nobody is named. The same opening, how many a generation We destroyed before them, also begins 19:74 and 19:98, and the reflection on 19:74 sets the three side by side.",
            "bn": "'এদের আগে' মানে প্রথম শ্রোতাদের আগে। তাবারী এদের পরিচয় দেন কুরাইশের মুশরিক বলে, যারা মুহাম্মদ ﷺ-কে অস্বীকার করেছিল। মুয়াসসারও তা-ই বলে। কুরতুবীর ব্যাখ্যায় কথাটা সরাসরি নবী ﷺ-কেই বলা: হে মুহাম্মদ, আপনার কওমের আগে কত জাতিকে আমি ধ্বংস করেছি! ৫০:১২ থেকে ৫০:১৪ আয়াতে সূরা ধ্বংস হওয়া জাতিগুলোর নাম ধরে ধরে বলেছিল। এখানে কারও নাম নেই। 'এদের আগে আমি কত প্রজন্মকে ধ্বংস করেছি', এই একই সূচনা আছে ১৯:৭৪ ও ১৯:৯৮ আয়াতেও। ১৯:৭৪ আয়াতের আলোচনায় তিনটিকে পাশাপাশি রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Granted Every Advantage but One",
          "bn": "সবই ছিল, শুধু রেহাই ছিল না"
        },
        "p": [
          {
            "en": "The comparison turns on batsh. Al-Muyassar explains it with two words, strength and overpowering force. As-Sa'di explains it as strength and the traces they left on the earth. Ibn Kathir widens the gap: they were more numerous than these, stronger, and they worked the land and built on it more than these have. His wording stays close to 30:9, where the comparison is made at greater length, and the reflection on that verse looks at the ploughing and the building.",
            "bn": "তুলনাটা দাঁড়িয়ে আছে 'বাতশ' শব্দের ওপর। মুয়াসসার এর অর্থ করে দুটি শব্দে: শক্তি আর দাপট। সা'দীর ব্যাখ্যায় এটি শক্তি, সেই সঙ্গে জমিনে রেখে যাওয়া তাদের নিদর্শন। ইবন কাসীর ব্যবধানটা আরও বড় করে দেখান: তারা সংখ্যায় এদের চেয়ে বেশি ছিল, শক্তিতেও বেশি, জমিন চষেছে ও আবাদ করেছে এদের চেয়ে বেশি। তাঁর ভাষা ৩০:৯ আয়াতের খুব কাছাকাছি, যেখানে একই তুলনা এসেছে আরও বিস্তারিতভাবে। সেই চাষ আর নির্মাণের কথা আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "Notice how the argument is built. It does not say that the earlier peoples were weak and so they fell. It grants them the very strength the living were proud of, and more of it. Ibn Kathir and as-Sa'di both join the next clause to this one with the same phrase, and for this reason He said: they were that strong, and so they did in the lands what they did. Their reach across the earth showed their power. The end of the verse asks how far that reach could carry them.",
            "bn": "যুক্তিটা কীভাবে সাজানো, খেয়াল করুন। আয়াত বলছে না যে আগের লোকেরা দুর্বল ছিল বলে শেষ হয়ে গেছে। জীবিতরা যে শক্তি নিয়ে গর্ব করত, তা-ই তাদের ছিল, বরং বেশিই ছিল। ইবন কাসীর ও সা'দী দুজনেই পরের অংশটাকে এর সঙ্গে জোড়েন একই কথা দিয়ে: 'এ জন্যই তিনি বলেছেন'। অর্থাৎ এত শক্তি ছিল বলেই তারা দেশে দেশে যা করেছে তা করতে পেরেছে। জমিনজুড়ে তাদের নাগালেই ধরা পড়ে তাদের শক্তি। সেই নাগাল তাদের কত দূর নিতে পারল, আয়াতের শেষটুকু সে প্রশ্নই তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Bores Through",
          "bn": "যে ক্রিয়া ছিদ্র করে এগোয়"
        },
        "p": [
          {
            "en": "Fa-naqqabu comes from a root about holes. Al-Qurtubi says naqb is piercing a thing and going into it. A hole made in a wall has that name, and so, he relays from Ibn as-Sikkit, does a road through a mountain. At-Tabari's paraphrase keeps the picture: they pierced the lands, travelled in them, went around them and pushed on to their furthest parts. Ma'arif al-Qur'an says the word literally means to make a hole, and is used for journeying through distant country.",
            "bn": "'ফানাক্কাবূ' যে মূল থেকে এসেছে, তার সঙ্গে ছিদ্রের সম্পর্ক। কুরতুবী বলেন, নাকব মানে কোনো কিছু ফুঁড়ে তার ভেতরে ঢোকা। দেয়ালে করা গর্তেরও এ নাম। ইবনুস সিক্কীতের বরাতে তিনি আনেন, পাহাড়ের ভেতরের পথকেও নাকব বলে। তাবারীর ব্যাখ্যায় ছবিটা অটুট থাকে: তারা দেশ ফুঁড়ে এগিয়েছে, তাতে চলেছে, ঘুরেছে, ঢুকে গেছে একেবারে দূরতম প্রান্তে। মাআরিফুল কুরআন বলে, শব্দটির আক্ষরিক অর্থ ছিদ্র করা, আর ব্যবহারে তা দূর দেশে সফর করা বোঝায়।"
          },
          {
            "en": "Al-Baghawi starts from the road instead of the hole. Naqb is a road, he writes, so it is as though they had taken every road there is. Al-Qurtubi has one more picture, with no name attached: they left their mark on the lands as iron marks what it bores into. The root is rare in the Qur'an. Besides this verse it appears in 5:12, in naqib, a leader, and in 18:97, where Ya'juj and Ma'juj could not make a naqb, a hole, through the barrier. There a wall could not be pierced. Here whole lands were, and the question of a way out remained.",
            "bn": "বাগাভী শুরু করেন গর্ত থেকে নয়, পথ থেকে। তিনি লেখেন, নাকব মানে পথ, যেন তারা কোনো পথই বাদ রাখেনি। কুরতুবী আরেকটি ছবি দেন, তবে কার কথা তা বলেন না: লোহা যা ফুঁড়ে যায় তাতে যেমন দাগ রাখে, তারাও দেশে দেশে তেমন দাগ রেখে গেছে। কুরআনে এ মূলের শব্দ খুব কম। এ আয়াত ছাড়া আছে ৫:১২ আয়াতে 'নাকীব', অর্থাৎ নেতা, আর ১৮:৯৭ আয়াতে। সেখানে ইয়াজুজ ও মাজুজ প্রাচীরে কোনো নাকব, অর্থাৎ ছিদ্র, করতে পারেনি। সেখানে একটা দেয়ালও ফোঁড়া যায়নি। এখানে দেশের পর দেশ ফুঁড়ে যাওয়া হলো, তবু বেরোনোর পথের প্রশ্নটা রয়েই গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Travelled Far, or Left Traces",
          "bn": "দূরে সফর, নাকি রেখে যাওয়া চিহ্ন"
        },
        "p": [
          {
            "en": "For some of the early authorities the verb is movement. Mujahid, as Ibn Kathir gives him, said they journeyed through the land; in at-Tabari's report he keeps to the word itself, they did that boring through in the lands. Qatada said they travelled, in Ibn Kathir, and went all around, in al-Qurtubi. Al-Qurtubi has two more names: an-Nadr ibn Shumayl, they circled round, and al-Mu'arrij, they went far off. Al-Baghawi sets down a run of such verbs: they travelled, journeyed, moved about and went round.",
            "bn": "প্রথম যুগের কারও কারও কাছে ক্রিয়াটি চলাফেরার। ইবন কাসীরের উদ্ধৃতিতে মুজাহিদ বলেন, তারা জমিনে সফর করেছে। তাবারীর বর্ণনায় তিনি শব্দটির কাছেই থাকেন: তারা দেশে দেশে সেই 'নাকব'-এর কাজই করেছে। কাতাদার কথা ইবন কাসীরে এসেছে 'তারা চলেছে', কুরতুবীতে 'তারা ঘুরে বেড়িয়েছে'। কুরতুবী আরও দুজনের নাম আনেন। নাদর ইবন শুমাইলের মতে তারা চক্কর দিয়েছে, মুআররিজের মতে তারা বহু দূরে চলে গেছে। বাগাভী এমন কয়েকটি ক্রিয়া পরপর বসান: তারা সফর করেছে, পথ চলেছে, এদিক-ওদিক গেছে, ঘুরে বেড়িয়েছে।"
          },
          {
            "en": "For others it is about what stayed behind. Ibn 'Abbas (RA), in at-Tabari, Ibn Kathir and al-Qurtubi alike, said aththaru, they left traces. As-Sa'di describes such traces and does not mention travel: they built strong forts and high dwellings, planted trees, made rivers flow, sowed, built up and tore down. The first reading shows a people always on the road, the second what they put on the land where they stopped. At-Tabari lists the word of Ibn 'Abbas among those who said much the same as he did, which suggests that he heard no quarrel between them.",
            "bn": "অন্যদের কাছে কথাটা পেছনে যা রয়ে গেল তা নিয়ে। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনেই ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন 'আসসারূ', তারা চিহ্ন রেখে গেছে। সা'দী এমন চিহ্নেরই বর্ণনা দেন, সফরের কথা তোলেন না: তারা মজবুত দুর্গ আর উঁচু ঘরবাড়ি বানিয়েছে, গাছ লাগিয়েছে, নদী বইয়েছে, ফসল বুনেছে, গড়েছে, ভেঙেছে। প্রথম ব্যাখ্যায় দেখি সারাক্ষণ পথে থাকা মানুষ, দ্বিতীয়টিতে দেখি তারা যেখানে থেমেছে সেখানে কী রেখে গেছে। তাবারী ইবন আব্বাস (রাঃ)-এর কথাটা রাখেন তাঁদের মধ্যে, যাঁরা তাঁর নিজের মতোই বলেছেন। এতে মনে হয়, দুটোর মধ্যে তিনি বিরোধ দেখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Trade Routes, or Escape Routes",
          "bn": "ব্যবসার পথ, নাকি পালানোর পথ"
        },
        "p": [
          {
            "en": "Why were they on the move? Ibn Kathir explains Qatada's word, they travelled, by saying that they went about the lands seeking provision, trade and earnings, more than you have gone about in them. Ma'arif al-Qur'an also says trade and business. On this reading the searching was ordinary life, only very busy. The same lands return in 3:196, where the free movement of deniers through them is not to deceive anyone, and the reflection on that verse takes up the warning.",
            "bn": "তারা ঘুরছিল কেন? কাতাদার কথা 'তারা চলেছে', আর ইবন কাসীর তা খুলে বলেন: তারা দেশে দেশে ঘুরেছে রিজিক, ব্যবসা আর উপার্জনের খোঁজে, তোমরা যত ঘুরেছ তার চেয়েও বেশি। মাআরিফুল কুরআনও ব্যবসা-বাণিজ্যের কথাই বলে। এ ব্যাখ্যায় এই চষে বেড়ানো ছিল সাধারণ জীবন, তবে খুব ব্যস্ত জীবন। দেশে দেশে চলাফেরার কথা আবার আছে ৩:১৯৬ আয়াতে। সেখানে বলা হয়েছে, অস্বীকারকারীদের অবাধ বিচরণ যেন কাউকে ধোঁকায় না ফেলে। সেই সতর্কবাণীর আলোচনা আছে ওই আয়াতের পাতায়।"
          },
          {
            "en": "Others hear fear in the verb. Al-Qurtubi's first gloss is that they went through the lands seeking a place to flee to. Al-Muyassar says it more fully: they went around the lands and took every road, seeking to escape destruction. Further on, al-Qurtubi reports both purposes, each under the words it is said. First: they toured the furthest lands seeking trade, and did they find any escape from death? Then: they toured the lands looking for an escape from death. He sets the two side by side and does not rule between them.",
            "bn": "অন্যরা ক্রিয়াটির ভেতরে ভয়ের আওয়াজ পান। কুরতুবীর প্রথম ব্যাখ্যাই হলো, তারা দেশে দেশে গেছে পালানোর জায়গার খোঁজে। মুয়াসসার আরও খুলে বলে: ধ্বংস থেকে বাঁচতে তারা দেশে দেশে ঘুরেছে, সব পথেই হেঁটেছে। পরে কুরতুবী দুটি উদ্দেশ্যই আনেন, 'বলা হয়েছে' কথাটি দিয়ে। প্রথমে: তারা ব্যবসার খোঁজে দূরতম দেশগুলো ঘুরেছে, কিন্তু মৃত্যু থেকে বাঁচার জায়গা কি পেয়েছে? তারপর: তারা ঘুরেছেই মৃত্যু থেকে বাঁচার জায়গা খুঁজতে। তিনি দুটি কথা পাশাপাশি রাখেন, কোনোটির পক্ষে রায় দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Poets Use the Verb",
          "bn": "দুই কবির মুখে একই ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Qurtubi all bring a line of Imru' al-Qays to show how the Arabs used the verb. In at-Tabari's wording: laqad naqqabtu fi l-afaqi hatta raditu mina l-ghanimati bi-l-iyab, \"I ranged the horizons until, for my share of the spoils, I was content with coming home\" (our translation). The line is there as a witness for a word. It also sits well beside the verse: a man goes as far as he can, and what he has left to want is the way back.",
            "bn": "আরবরা ক্রিয়াটি কীভাবে ব্যবহার করত, তা দেখাতে তাবারী, ইবন কাসীর ও কুরতুবী তিনজনেই ইমরুল কায়সের একটি পঙ্‌ক্তি আনেন। তাবারীর পাঠে সেটি এমন: লাকাদ নাক্কাবতু ফিল আফাকি হাত্তা রাদীতু মিনাল গানীমাতি বিল ইয়াব, \"দিগন্তে দিগন্তে ঘুরে বেড়ালাম, শেষে গনিমতের ভাগ হিসেবে ঘরে ফিরতে পারাতেই আমি খুশি\" (আমাদের অনুবাদ)। পঙ্‌ক্তিটি আনা হয়েছে শুধু শব্দের সাক্ষী হিসেবে। তবু আয়াতের পাশে তা বেশ মানায়: একজন মানুষ যত দূর পারে যায়, শেষে তার চাওয়ার থাকে শুধু ফেরার পথটুকু।"
          },
          {
            "en": "Al-Qurtubi adds a second line, from al-Harith ibn Hilliza, straight after the reading about fear: naqqabu fi l-biladi min hadhari l-mawti wa-jalu fi l-ardi kulla majal, \"they searched through the lands in dread of death, and roamed the earth in every way of roaming\" (our translation). It has the verse's own phrase, naqqabu fi l-bilad, and it states a reason that the verse leaves unsaid. So the words could carry flight to an Arab ear. That does not prove the verse means flight, and al-Qurtubi does not claim that it does.",
            "bn": "ভয়ের ব্যাখ্যাটির ঠিক পরেই কুরতুবী আনেন দ্বিতীয় পঙ্‌ক্তি, হারিস ইবন হিল্লিযার: নাক্কাবূ ফিল বিলাদি মিন হাযারিল মাওতি ওয়া জালূ ফিল আরদি কুল্লা মাজাল, \"মৃত্যুর ভয়ে তারা দেশে দেশে চষে বেড়াল, জমিনে ঘুরল যত রকমে ঘোরা যায়\" (আমাদের অনুবাদ)। আয়াতের নিজের কথাটাই এখানে আছে, 'নাক্কাবূ ফিল বিলাদ'। সঙ্গে আছে এমন এক কারণ, যা আয়াত খুলে বলেনি। তাহলে বোঝা যায়, আরবের কানে এ শব্দে পালানোর অর্থও ধরত। তবে এতে প্রমাণ হয় না যে আয়াতের অর্থ পালানোই। কুরতুবীও তেমন দাবি করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Question Is It?",
          "bn": "প্রশ্নটা আসলে কার"
        },
        "p": [
          {
            "en": "Hal min mahis: is there any place of escape? The verse does not mark who says it. At-Tabari reads it as Allah asking about them: did their boring through the lands give them any way round death, any rescue from destruction, when Our command came to them? A word for was, he says, is left unspoken here, as in 47:13, where no helper for them means that they had none when they were destroyed. Ibn Kathir words it likewise, was there any place for them to flee, and asks whether what they had gathered benefited them.",
            "bn": "হাল মিম মাহীস: পালানোর কোনো জায়গা আছে কি? কথাটা কে বলছে, আয়াত তা দাগিয়ে দেয় না। তাবারীর ব্যাখ্যায় প্রশ্নটা তাদের সম্পর্কে, আল্লাহর: আমার আদেশ যখন তাদের কাছে এল, তখন দেশে দেশে এত ঘোরা কি তাদের মৃত্যু এড়ানোর পথ দিয়েছিল, ধ্বংস থেকে বাঁচাতে পেরেছিল? তিনি বলেন, 'ছিল' অর্থের একটা শব্দ এখানে উহ্য আছে। যেমন ৪৭:১৩ আয়াতে 'তাদের কোনো সাহায্যকারী নেই' মানে, ধ্বংসের সময় তাদের কোনো সাহায্যকারী ছিল না। ইবন কাসীরও একইভাবে বলেন, তাদের পালানোর কোনো জায়গা ছিল কি? আর জিজ্ঞেস করেন, যা তারা জমিয়েছিল তা কি কাজে লেগেছে?"
          },
          {
            "en": "Al-Jalalayn explains the verb as they searched, and runs the question straight on from the search: is there any escape from death, for them or for others? They found none. Its published English has the searchers wondering this themselves. Ma'arif al-Qur'an hears Allah putting a rhetorical question to the unbelievers in this verse, and adds that no land could give those earlier people shelter. So the same three Arabic words may be read as the thought of people on the run, a verdict on them afterwards, or a challenge to those who came next. The commentaries give these separately, and none of those read here argues against the others.",
            "bn": "জালালাইন ক্রিয়াটির অর্থ করে 'তারা খুঁজেছে', আর প্রশ্নটা জুড়ে দেয় ঠিক সেই খোঁজার সঙ্গেই: তাদের বা অন্য কারও জন্য মৃত্যু থেকে পালানোর কোনো জায়গা আছে কি? তারা পায়নি। এর প্রকাশিত ইংরেজি অনুবাদে সেই সন্ধানীরা নিজেরাই মনে মনে এ কথা ভাবছে। মাআরিফুল কুরআনের মতে এ আয়াতে আল্লাহ অবিশ্বাসীদের সামনে এমন প্রশ্ন রাখেন যার জবাব প্রশ্নেই আছে। সঙ্গে বলে, কোনো দেশই আগের সেই মানুষদের আশ্রয় দিতে পারেনি। তাহলে আরবির এই তিনটি শব্দকে পড়া যায় নানাভাবে: হতে পারে পলাতক মানুষের মনের কথা, হতে পারে পরে তাদের সম্পর্কে দেওয়া রায়, আবার হতে পারে পরবর্তীদের প্রতি চ্যালেঞ্জ। তাফসীরগুলো এসব আলাদা আলাদাভাবে বলে। এখানে পড়া কোনো তাফসীর অন্যটির বিরুদ্ধে যুক্তি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "They Swerved, It Overtook Them",
          "bn": "তারা পাশ কাটাল, তবু ধরা পড়ল"
        },
        "p": [
          {
            "en": "Mahis comes from hasa, which al-Qurtubi explains as turning aside and veering off. Qatada, in two reports that at-Tabari carries, builds his comment on that verb. In one, the wicked swerved and found Allah's command following them. In the other, the enemies of Allah swerved and found Allah's command overtaking them. Ibn Zayd says simply: is there any rescue? The word pictures a sidestep, the quick move of someone who hopes that what is coming will pass by. It did not pass them by.",
            "bn": "'মাহীস' এসেছে 'হাসা' থেকে। কুরতুবী এর অর্থ বলেন সরে যাওয়া, পাশ কাটানো। তাবারীর আনা দুটি বর্ণনায় কাতাদা এই ক্রিয়াটি দিয়েই তাঁর ব্যাখ্যা গড়েন। একটিতে: পাপাচারীরা পাশ কাটাল, আর দেখল আল্লাহর আদেশ তাদের পিছু নিয়েছে। অন্যটিতে: আল্লাহর শত্রুরা পাশ কাটাল, আর দেখল আল্লাহর আদেশ তাদের ধরে ফেলেছে। ইবন যায়দ বলেন শুধু এটুকু: বাঁচার কোনো উপায় আছে কি? শব্দটায় আছে ঝট করে একপাশে সরে যাওয়ার ছবি, যে সরে সে আশা করে বিপদটা পাশ দিয়ে চলে যাবে। তাদের বেলায় যায়নি।"
          },
          {
            "en": "Escape from what? The answers differ a little. At-Tabari says death and destruction. Ibn Kathir says Allah's decree, and His punishment when it came because they had denied the messengers. As-Sa'di says Allah's punishment when it came down on them, and lists what was no help: their strength, their wealth, their children. Al-Baghawi has Allah's command first, and then, under the words it is said, death. However it is named, no one in these commentaries says that any of them found a way out.",
            "bn": "কিসের হাত থেকে পালানো? জবাবগুলোয় সামান্য তফাত আছে। তাবারী বলেন মৃত্যু আর ধ্বংস। ইবন কাসীর বলেন আল্লাহর ফয়সালা ও তাকদির, আর রাসূলদের অস্বীকার করার কারণে তাদের ওপর আসা আল্লাহর আযাব। সা'দী বলেন তাদের ওপর নেমে আসা আল্লাহর আযাব। কী কী কাজে আসেনি তা-ও তিনি গুনে দেন: তাদের শক্তি, তাদের সম্পদ, তাদের সন্তান। বাগাভী প্রথমে বলেন আল্লাহর আদেশ, তারপর 'বলা হয়েছে' বলে আনেন মৃত্যুর কথা। নাম যা-ই দেওয়া হোক, এসব তাফসীরের কোথাও নেই যে তাদের কেউ বেরোনোর পথ পেয়েছিল।"
          },
          {
            "en": "Mahis occurs five times in the Qur'an, and the other four are statements. In 4:121 some will find no mahis from Hell. In 14:21 people say on the Last Day, we have no mahis. In 41:48 the deniers realise that they have none, and 42:35 says the same of those who dispute about Allah's signs. Only in our verse does the word come inside a question. This is our own observation, but it may help a reader: a statement closes a matter, while a question waits for whoever hears it.",
            "bn": "কুরআনে 'মাহীস' শব্দটি এসেছে পাঁচবার। বাকি চারটি সোজা বিবৃতি। ৪:১২১ আয়াতে কিছু লোক জাহান্নাম থেকে কোনো মাহীস পাবে না। ১৪:২১ আয়াতে শেষ দিনে মানুষ বলবে, আমাদের কোনো মাহীস নেই। ৪১:৪৮ আয়াতে অস্বীকারকারীরা বুঝে যায় তাদের মাহীস নেই। ৪২:৩৫ আয়াতে একই কথা তাদের সম্পর্কে, যারা আল্লাহর আয়াত নিয়ে বিতর্ক করে। শুধু আমাদের আয়াতেই শব্দটি এসেছে প্রশ্নের ভেতরে। এটি আমাদের নিজেদের লক্ষ করা বিষয়, তবে পাঠকের কাজে লাগতে পারে। বিবৃতি কথা শেষ করে দেয়, আর প্রশ্ন শ্রোতার জবাবের অপেক্ষায় থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked While Roads Are Open",
          "bn": "পথ খোলা থাকতেই যে প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir ends by turning to the listeners: you too have no place to flee, nowhere to veer and no refuge. Al-Baghawi has the people of Makkah in view: they are on the same path as those before them and will find no escape from death. Two limits belong here. The verse speaks of past generations, names none of them, points to no country or people of today as sharing their fate, and licenses nothing against any living person or community. And none of the commentaries read here attaches a hadith to it or gives an occasion for its revelation.",
            "bn": "ইবন কাসীর শেষে শ্রোতাদের দিকে ফেরেন: তোমাদেরও পালানোর জায়গা নেই, পাশ কাটানোর উপায় নেই, আশ্রয় নেই। বাগাভীর চোখে মক্কাবাসী: তারা আগের লোকদের পথেই আছে, মৃত্যু থেকে পালানোর জায়গা তারাও পাবে না। এখানে দুটি সীমা মনে রাখা দরকার। আয়াতটি অতীতের কিছু প্রজন্মের কথা বলে, কারও নাম বলে না। আজকের কোনো দেশ বা জাতিকে তাদের পরিণতির ভাগীদার বলে দেখায় না, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আর এখানে পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও বলেনি।"
          },
          {
            "en": "Travel, trade and building are not blamed in this verse; it asks only how far they can take a person. A bedtime prayer taught by the Prophet ﷺ, given in the reflection on 11:43, shows the one direction left: from Allah there is no refuge except towards Him. That link is ours, not the commentators'. The next verse, 50:37, says who gains from the reminder, whoever has a heart or listens with full presence. The generations in our verse met the answer when the command had already come. We are asked while the way back is open.",
            "bn": "সফর, ব্যবসা বা নির্মাণকে এ আয়াত দোষ দেয় না। শুধু জিজ্ঞেস করে, এগুলো মানুষকে কত দূর নিতে পারে। নবী ﷺ ঘুমের আগে পড়ার একটি দোয়া শিখিয়েছেন, তা আছে ১১:৪৩ আয়াতের আলোচনায়। সেখানে বাকি থাকা একমাত্র দিকটা দেখা যায়: আল্লাহর হাত থেকে আশ্রয় নেই, তাঁর দিকে যাওয়া ছাড়া। এ মিলটা আমাদের টানা, তাফসীরকারদের নয়। পরের আয়াত ৫০:৩৭ জানায় এ উপদেশে কার লাভ: যার অন্তর আছে, কিংবা যে মন হাজির রেখে শোনে। আমাদের আয়াতের প্রজন্মগুলো জবাব পেয়েছিল আদেশ এসে যাওয়ার পর। আমাদের জিজ্ঞেস করা হচ্ছে ফেরার পথ খোলা থাকতেই।"
          }
        ]
      }
    ]
  },
  "50:37": {
    "sections": [
      {
        "h": {
          "en": "After the Ruined Generations",
          "bn": "ধ্বংস হওয়া প্রজন্মের পরে"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-dhikra li-man kana lahu qalbun aw alqa as-sam'a wa huwa shahid: indeed in that is a reminder for whoever has a heart, or who casts his hearing while he is present. The verse comes straight after 50:36, where Allah asks how many a generation He destroyed before them, mightier than them in striking power, who searched through the lands: was there any place of escape? The thirteen Arabic words that follow that question say who will be able to make use of it.",
            "bn": "ইন্না ফী যালিকা লাযিকরা লিমান কানা লাহু কলবুন আও আলকাস সাম'আ ওয়া হুয়া শাহীদ: নিশ্চয়ই এতে উপদেশ আছে তার জন্য, যার অন্তর আছে, কিংবা যে মন হাজির রেখে কান পেতে দেয়। আয়াতটি এসেছে ৫০:৩৬ আয়াতের ঠিক পরে। সেখানে আল্লাহ জিজ্ঞেস করেন, তাদের আগে কত প্রজন্মকে তিনি ধ্বংস করেছেন, যারা শক্তিতে এদের চেয়ে প্রবল ছিল, দেশে দেশে চষে বেড়িয়েছিল। পালানোর কোনো জায়গা কি ছিল? প্রশ্নটার পরে আরবির তেরোটি শব্দ জানিয়ে দেয়, এ প্রশ্ন থেকে কে লাভ তুলতে পারবে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, describes the destroyed as more numerous and mightier than the deniers being addressed, and as having built on the earth more than they did. On fa-naqqabu fi l-bilad he gives Ibn Abbas, they left traces throughout the land, and Qatada, they travelled it seeking provision through trade. Could they find refuge, he asks, from Allah's decision and decree? The verse describes what the text describes, peoples destroyed after denying their messengers, and it licenses nothing against any living person or community.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে ধ্বংস হওয়া জাতিগুলো সংখ্যায় বেশি, শক্তিতে প্রবল। যাদের সম্বোধন করা হচ্ছে, সেই অস্বীকারকারীদের চেয়ে তারা জমিনে গড়েছিলও বেশি। ফানাক্কাবূ ফিল বিলাদ প্রসঙ্গে তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা: তারা দেশজুড়ে চিহ্ন রেখে গিয়েছিল। কাতাদার কথা: ব্যবসা-বাণিজ্যে রিজিকের খোঁজে তারা দেশ ঘুরে বেড়িয়েছিল। তাঁর প্রশ্ন, আল্লাহর ফয়সালা আর তাকদির থেকে তারা কি কোনো আশ্রয় পেয়েছিল? আয়াতটি কেবল সেটুকুই বলে যা পাঠে আছে: রাসূলদের অস্বীকার করার পর ধ্বংস হওয়া কিছু জাতির কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What That Points Back To",
          "bn": "'এতে' কিসের দিকে ইশারা"
        },
        "p": [
          {
            "en": "The demonstrative dhalika, that, needs something to point at, and the commentators fetched for this verse draw its circle at different sizes. At-Tabari keeps it close: in Our destroying the generations We destroyed before Quraysh there is a reminder by which to remember. The Muyassar says the same in its plain line: in the destruction of the past generations there is a lesson. On this reading the reminder is 50:36 itself, and the verse goes on to name who will draw the lesson from it.",
            "bn": "যালিকা, অর্থাৎ 'ওটা' বা 'এতে', ইঙ্গিতবাচক শব্দ। কোনো কিছুর দিকে তাকে ইশারা করতেই হয়। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এই ইশারার পরিধি টানে ভিন্ন ভিন্ন মাপে। তাবারী পরিধিটা কাছেই রাখেন: কুরাইশের আগে যে প্রজন্মগুলোকে আমি ধ্বংস করেছি, তাদের ধ্বংসের মধ্যেই আছে স্মরণ করার মতো উপদেশ। মুয়াসসারও সাদামাটা ভাষায় একই কথা বলে: অতীত প্রজন্মগুলোর ধ্বংসে শিক্ষা আছে। এ ব্যাখ্যায় উপদেশটা খোদ ৫০:৩৬ আয়াত। আর আয়াতটি এরপর বলে দেয়, সেই শিক্ষা কে নেবে।"
          },
          {
            "en": "Al-Qurtubi widens the circle to the whole surah: in what We have mentioned in this surah there is a reminder and an admonition. That takes in all of Qaf's case, from the sky and the earth to the recording angels and the Day of the Horn. Al-Baghawi holds both together, glossing that as what I have mentioned of lessons and of the destruction of towns. Ibn Kathir reads dhikra as 'ibra, an example to learn from. The texts set these ranges side by side without disputing each other.",
            "bn": "কুরতুবী পরিধিটা বাড়িয়ে গোটা সূরায় নিয়ে যান: এই সূরায় আমি যা কিছু উল্লেখ করেছি, তাতেই আছে উপদেশ ও নসীহত। তাহলে সূরা কাফের পুরো যুক্তিটাই এর ভেতরে আসে: আকাশ ও জমিন থেকে শুরু করে আমল লেখার ফেরেশতা, শিঙার দিন পর্যন্ত। বাগাভী দুটোকেই একসঙ্গে ধরেন। তাঁর ব্যাখ্যায় 'এতে' মানে আমি যে শিক্ষাগুলোর কথা বলেছি আর জনপদগুলোর ধ্বংসের যে বিবরণ দিয়েছি। ইবন কাসীর যিকরার অর্থ করেন ইবরা, অর্থাৎ যা থেকে শিক্ষা নেওয়া যায়। তাফসীরগুলো এই পরিধিগুলো পাশাপাশি রাখে, একটা দিয়ে আরেকটাকে খণ্ডন করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whoever Has a Heart",
          "bn": "যার অন্তর আছে"
        },
        "p": [
          {
            "en": "Li-man kana lahu qalb: for whoever has a heart. Since everyone listening has a heart in the body, the commentators read the word for what it does. Ibn Kathir glosses it as an inner core with which he takes in what he hears, and gives Mujahid's word for it: intellect. Al-Baghawi has Ibn Abbas saying the same. Al-Qurtubi gives an intellect with which he reflects, attributing the sense to Mujahid and others, and explains the figure: the heart stands for the intellect because it is the intellect's seat.",
            "bn": "লিমান কানা লাহু কলব: যার অন্তর আছে, তার জন্য। বুকের ভেতরে হৃৎপিণ্ড তো প্রত্যেক শ্রোতারই আছে। তাই তাফসীরকারেরা শব্দটা পড়েন তার কাজ দিয়ে। ইবন কাসীরের ব্যাখ্যায় এ হলো ভেতরের সেই বোধ, যা দিয়ে মানুষ শোনা কথা ধারণ করে। মুজাহিদের শব্দটাও তিনি আনেন: আকল, অর্থাৎ বুদ্ধি। বাগাভী ইবন আব্বাস (রাঃ) থেকে একই কথা বর্ণনা করেন। কুরতুবী বলেন, এমন বুদ্ধি যা দিয়ে সে চিন্তা করে, আর অর্থটা মুজাহিদ ও অন্যদের দিকে সম্বন্ধ করেন। রূপকটাও তিনি খুলে বলেন: অন্তর বলে বুদ্ধিকে বোঝানো হয়েছে, কারণ অন্তরই বুদ্ধির আসন।"
          },
          {
            "en": "At-Tabari defends the reading from ordinary speech. The heart in this place, he says, is the intellect, as when people say a man has no heart, or his heart is not with him, meaning his mind; or ask, where has your heart gone, meaning your sense. Al-Baghawi cites the grammarian al-Farra' for the same idiom as sound Arabic. Ma'arif al-Qur'an follows Ibn Abbas too, adding that whoever lacks this understanding cannot benefit from the advice and lesson of the Qur'an.",
            "bn": "তাবারী এ ব্যাখ্যার পক্ষে প্রমাণ আনেন মানুষের রোজকার কথা থেকে। তিনি বলেন, এখানে অন্তর মানে বুদ্ধি। লোকে বলে, অমুকের অন্তর নেই, কিংবা তার অন্তর তার সঙ্গে নেই, মানে তার বুদ্ধি ঠিক জায়গায় নেই। কাউকে জিজ্ঞেস করা হয়, তোমার অন্তর কোথায় গেল? অর্থাৎ তোমার বুদ্ধি কোথায় গেল। বাগাভী ব্যাকরণবিদ ফাররার বরাতে জানান, আরবিতে এমন প্রয়োগ শুদ্ধ। মাআরিফুল কুরআনও ইবন আব্বাস (রাঃ)-এর মত নেয়। সঙ্গে যোগ করে, এই বোধ যার নেই, কুরআনের নসীহত আর শিক্ষা থেকে সে উপকার পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart Still Alive",
          "bn": "যে অন্তর এখনো জীবিত"
        },
        "p": [
          {
            "en": "A second line of reading takes the heart as life itself. At-Tabari reports from Qatada, through two chains, that the verse means whoever has a heart from this community, and in one of them the report glosses the heart meant as the living heart. Al-Qurtubi records the view that it means whoever has life and a discerning self, the living self being called a heart because the heart is its homeland and the source of its life. Ma'arif al-Qur'an reports some scholars saying the same.",
            "bn": "ব্যাখ্যার দ্বিতীয় ধারায় অন্তর মানে জীবন নিজেই। তাবারী দুটি সূত্রে কাতাদা থেকে বর্ণনা করেন, আয়াতের অর্থ এই উম্মতের মধ্যে যার অন্তর আছে। এর একটি বর্ণনায় অন্তরের ব্যাখ্যা দেওয়া হয়েছে: জীবিত অন্তর। কুরতুবী একটি মত উল্লেখ করেন: যার জীবন আছে, ভালোমন্দ চিনতে পারে এমন সত্তা আছে। জীবিত সত্তাকে অন্তর বলা হয়েছে, কারণ অন্তরই তার বাসভূমি, তার জীবনের উৎস। মাআরিফুল কুরআনও কিছু আলেমের এই মত বর্ণনা করে।"
          },
          {
            "en": "For this sense al-Qurtubi cites a line of Imru' al-Qais, in which the heart does whatever the beloved commands, and then a verse of the Qur'an, 36:70: that he may warn whoever is alive. As-Sa'di describes the heart meant here as great, living, intelligent and pure: when any of Allah's signs comes to it, it is reminded by it, benefits and rises. Al-Baghawi adds, under the words it is said, a heart that is present with Allah.",
            "bn": "এই অর্থের পক্ষে কুরতুবী ইমরুল কায়সের একটি কবিতার চরণ আনেন। সেখানে প্রিয়জন যা হুকুম করে, অন্তর তা-ই করে। তারপর আনেন কুরআনের আয়াত ৩৬:৭০: যাতে তিনি সতর্ক করেন তাকে, যে জীবিত। সা'দীর বর্ণনায় এখানে উদ্দিষ্ট অন্তর মহৎ, জীবিত, বুদ্ধিমান ও পবিত্র। আল্লাহর কোনো নিদর্শন তার কাছে এলে সে তা থেকে উপদেশ নেয়, উপকৃত হয়, উপরে ওঠে। বাগাভী 'বলা হয়' কথাটি জুড়ে আরেকটি অর্থ আনেন: এমন অন্তর, যা আল্লাহর সঙ্গে হাজির থাকে।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, ties the heart to the verse before it: a heart that understands what it has heard of the accounts Allah gave of the nations that disobeyed Him. Al-Qurtubi also brings a saying of Yahya ibn Mu'adh that hearts are of two kinds: a heart so stuffed with the business of this world that it does not know what to do when a matter of the next world arrives, and a heart so full of the terrors of the next world that it is lost when a worldly matter comes, its heart having gone into the next world.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ অন্তরকে জুড়ে দেন আগের আয়াতের সঙ্গে: এমন অন্তর, যে বোঝে আল্লাহ তাঁর নাফরমান জাতিগুলোর যে কাহিনি শুনিয়েছেন। কুরতুবী ইয়াহইয়া ইবন মুআযের একটি কথাও আনেন: অন্তর দুই রকম। এক অন্তর দুনিয়ার ব্যস্ততায় এমন ঠাসা যে আখিরাতের কোনো বিষয় সামনে এলে সে বুঝতে পারে না কী করবে। আরেক অন্তর আখিরাতের ভয়াবহতায় এমন ভরা যে দুনিয়ার কোনো বিষয় এলে সে দিশা হারায়, কারণ তার মন পড়ে আছে আখিরাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Casting the Hearing",
          "bn": "শ্রবণ ছুড়ে দেওয়া"
        },
        "p": [
          {
            "en": "The second half opens with aw alqa as-sam': or cast the hearing. Al-Qurtubi and al-Baghawi both give the Arab idiom alqi ilayya sam'aka, cast me your hearing, meaning listen to me, and both take the hearing here as listening to the Qur'an; al-Baghawi adds listening to what is said to him. Ad-Dahhak, reported by at-Tabari and Ibn Kathir, says the Arabs use the phrase when a man listens with his ears while present, not absent. Ibn Kathir adds that ath-Thawri and several others said the same.",
            "bn": "আয়াতের দ্বিতীয় অংশ শুরু হয় আও আলকাস সাম' দিয়ে: অথবা শ্রবণ ছুড়ে দেয়। কুরতুবী ও বাগাভী দুজনেই আরবদের একটি বাগধারা আনেন: আলকি ইলাইয়া সাম'আক, আমার দিকে তোমার শ্রবণ ছুড়ে দাও, মানে আমার কথা শোনো। দুজনের মতেই এখানে শোনা মানে কুরআন শোনা। বাগাভী যোগ করেন, তাকে যা বলা হয় তা শোনাও। দাহহাকের কথা তাবারী ও ইবন কাসীর দুজনেই আনেন: আরবরা কথাটা বলে, যখন কেউ কান দিয়ে শোনে আর মনে হাজির থাকে, অনুপস্থিত থাকে না। ইবন কাসীর জানান, সাওরী ও আরও অনেকে এমনই বলেছেন।"
          },
          {
            "en": "At-Tabari keeps the listening on the destroyed nations: he gave ear to Our telling him about these generations We destroyed, and heard how We dealt with them when they disbelieved in their Lord and disobeyed His messengers. Ibn Zayd makes it hearing of what the listener never saw with his own eyes, the accounts of nations long gone and how Allah punished them. Mujahid names the inner condition: he does not talk to himself. Al-Qurtubi refers the manner of listening, and its fruit, back to his commentary on Surah Ta-Ha.",
            "bn": "তাবারী শোনাটাকে ধ্বংস হওয়া জাতিগুলোর কাহিনিতেই বেঁধে রাখেন। তাঁর ব্যাখ্যায় সে কান পেতেছে আমার দেওয়া খবরের দিকে, যে প্রজন্মগুলোকে আমি ধ্বংস করেছি তাদের কথায়। শুনেছে, রবকে অস্বীকার করে রাসূলদের নাফরমানি করার পর তাদের সঙ্গে আমি কী করেছি। ইবন যায়দের মতে এ হলো এমন কিছু শোনা যা শ্রোতা নিজের চোখে দেখেনি: বহু আগে চলে যাওয়া জাতিগুলোর কাহিনি, আল্লাহ তাদের কীভাবে শাস্তি দিয়েছেন। মুজাহিদ ভেতরের শর্তটা বলে দেন: সে মনে মনে নিজের সঙ্গে কথা বলে না। শোনার ধরন আর তার ফল নিয়ে কুরতুবী পাঠককে পাঠান সূরা ত্বা-হার তাফসীরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Present in Heart, or Witness",
          "bn": "হাজির মন, নাকি সাক্ষী"
        },
        "p": [
          {
            "en": "Wa huwa shahid: and he is shahid. Most of the readings fetched take the word as present. Mujahid, in at-Tabari and Ibn Kathir, says present in heart. At-Tabari glosses it as understanding what he is told about them and bearing witness to it in his heart, neither heedless of it nor forgetful. Al-Qurtubi cites az-Zajjaj: his heart is present in what he hears. The Muyassar, al-Baghawi and as-Sa'di give the same sense, present of heart; Ma'arif al-Qur'an says the heart is present and not absent.",
            "bn": "ওয়া হুয়া শাহীদ: আর সে শাহীদ। যে তাফসীরগুলো দেখা হয়েছে, তার বেশিরভাগ শব্দটির অর্থ করে উপস্থিত। তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন, অন্তর দিয়ে হাজির। তাবারীর ব্যাখ্যা: তাদের সম্পর্কে যা জানানো হচ্ছে সে তা বোঝে, অন্তর দিয়ে তার সাক্ষী থাকে, উদাসীনও নয়, ভুলোও নয়। কুরতুবী যাজ্জাজের কথা আনেন: সে যা শোনে, তাতে তার অন্তর হাজির। মুয়াসসার, বাগাভী আর সা'দীও একই অর্থ দেন: অন্তর হাজির। মাআরিফুল কুরআন বলে, অন্তর উপস্থিত, অনুপস্থিত নয়।"
          },
          {
            "en": "Sufyan describes the state the verse rules out. In at-Tabari, he hears what is said while his heart is on something other than what he hears; al-Qurtubi gives Sufyan as saying he should not be present with his heart absent. Then at-Tabari opens a second reading: others said shahid here comes from testimony. Qatada, in two reports, makes it the People of the Book, a witness to what he reads in Allah's Book of the sending of Muhammad ﷺ, finding him written there. Abu Salih says: the believer hears the Qur'an and is a witness to it.",
            "bn": "আয়াত যে অবস্থাটা বাদ দেয়, সুফিয়ান তার ছবি আঁকেন। তাবারীর বর্ণনায়: সে যা বলা হচ্ছে তা শোনে, অথচ তার অন্তর পড়ে আছে শোনা কথার বাইরে অন্য কিছুতে। কুরতুবীর বর্ণনায় সুফিয়ানের কথা: এমন যেন না হয় যে সে উপস্থিত, অথচ অন্তর অনুপস্থিত। এরপর তাবারী দ্বিতীয় ব্যাখ্যাটি আনেন: কেউ কেউ বলেছেন, শাহীদ এখানে সাক্ষ্য থেকে। কাতাদা দুটি বর্ণনায় একে আহলে কিতাবের কথা বলেন: আল্লাহর কিতাবে মুহাম্মাদ ﷺ-এর আগমনের যে কথা সে পড়ে, তার সাক্ষী। সে নবীকে সেখানে লেখা অবস্থায় পায়। আবু সালিহ বলেন: মুমিন কুরআন শোনে আর তার সাক্ষী থাকে।"
          },
          {
            "en": "Who the verse has in view is disputed too. Al-Qurtubi reports that it concerns the People of the Book, crediting Mujahid and Qatada; that al-Hasan said it is about the Jews and Christians specifically; and that Muhammad ibn Ka'b and Abu Salih said it is about the people of the Qur'an specifically. At-Tabari carries a different report from al-Hasan, through Ma'mar: he is a hypocrite who listened to the words and did not benefit. The sources leave these views standing apart, and this article takes no side. None of them is a label for any listener today.",
            "bn": "আয়াতটি কাদের লক্ষ্য করে, তা নিয়েও মতভেদ আছে। কুরতুবী জানান, এটি আহলে কিতাব সম্পর্কে, মুজাহিদ ও কাতাদার মত এটাই। হাসান বলেছেন, এটি বিশেষভাবে ইহুদি ও খ্রিস্টানদের কথা। মুহাম্মাদ ইবন কা'ব ও আবু সালিহ বলেছেন, এটি বিশেষভাবে কুরআনের অনুসারীদের কথা। তাবারী মা'মারের সূত্রে হাসানের ভিন্ন একটি বর্ণনা আনেন: সে মুনাফিক, কথা শুনেছে কিন্তু উপকার নেয়নি। তাফসীরগুলো মতগুলোকে আলাদা আলাদাই রেখেছে, এ লেখাও কোনো পক্ষ নেয় না। আজকের কোনো শ্রোতার গায়ে এর কোনোটিই তকমা হিসেবে লাগানোর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Doors to the Reminder",
          "bn": "উপদেশের দুটি দরজা"
        },
        "p": [
          {
            "en": "The little word aw, or, makes two kinds of listener out of the verse, and two of the fetched commentaries say so outright. Ma'arif al-Qur'an, under the title channels of acquiring knowledge, writes that two types benefit: a person with the mind and intellect to understand and accept, and a person who gives his ear and listens to the divine verses with an attentive heart, present and not absent. It reports that Mazhari calls the first the thoroughly proficient, and the second their followers and sincere seekers.",
            "bn": "ছোট্ট শব্দ আও, অর্থাৎ 'অথবা', আয়াত থেকে দুই রকম শ্রোতা বের করে আনে। যে তাফসীরগুলো দেখা হয়েছে, তার দুটি সে কথা সরাসরি বলে। মাআরিফুল কুরআন 'জ্ঞান অর্জনের পথ' শিরোনামে লেখে, দুই ধরনের মানুষ উপকার পায়। এক, যার বুদ্ধি ও বোধ আছে, সে মনে বোঝে আর মেনে নেয়। দুই, যে কান পেতে মনোযোগী অন্তরে আল্লাহর আয়াত শোনে, অন্তর উপস্থিত, অনুপস্থিত নয়। মাআরিফুল কুরআন জানায়, মাযহারী প্রথম দলকে বলেন পূর্ণতাপ্রাপ্ত, আর দ্বিতীয় দলকে বলেন তাঁদের অনুসারী ও আন্তরিক সত্যসন্ধানী।"
          },
          {
            "en": "As-Sa'di draws the same line. The living heart, reached by Allah's signs, is reminded and rises; and likewise whoever casts his hearing towards the signs and listens in search of guidance, with his heart present, finds in them a reminder and an admonition, healing and guidance. Then he names the figure the verse leaves out: the person who turns away and does not cast his hearing towards the signs gains nothing from them, because there is no acceptance in him, and Allah's wisdom does not call for guiding someone so described.",
            "bn": "সা'দীও একই রেখা টানেন। জীবিত অন্তরে আল্লাহর নিদর্শন পৌঁছালে সে উপদেশ নেয়, উপরে ওঠে। একইভাবে যে হেদায়েতের খোঁজে নিদর্শনগুলোর দিকে কান পেতে শোনে, অন্তর হাজির রেখে, তার জন্যও তাতে আছে উপদেশ, নসীহত, শিফা ও হেদায়েত। তারপর তিনি সেই মানুষটির কথা বলেন, যাকে আয়াত বাইরে রেখেছে: যে মুখ ফিরিয়ে নেয়, নিদর্শনের দিকে কান দেয় না, সে এগুলো থেকে কিছুই পায় না। কারণ তার ভেতরে গ্রহণ করার কিছু নেই। আর এমন যার স্বভাব, তাকে হেদায়েত দেওয়া আল্লাহর হিকমতের দাবি নয়।"
          },
          {
            "en": "At-Tabari also carries a report from Ibn Abbas on the whole verse: if he listens to the reminder and is witness to its matter, then, Ibn Abbas said, it is enough for him if he grasps it. None of the fetched commentaries attaches a hadith to 50:37. The narrations Ibn Kathir quotes in this passage are attached to 50:39 and 50:40, about the prayers before sunrise and sunset and the glorification after prayer, so this article quotes none for this verse.",
            "bn": "তাবারী গোটা আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনেন: সে যদি উপদেশ শোনে আর তার বিষয়ের সাক্ষী থাকে, তবে ইবন আব্বাস (রাঃ) বলেন, সে তা বুঝে নিলেই তার জন্য যথেষ্ট। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৫০:৩৭ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। এ অংশে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো জোড়া ৫০:৩৯ ও ৫০:৪০ আয়াতের সঙ্গে: সূর্যোদয় ও সূর্যাস্তের আগের নামায আর নামাযের পরের তাসবীহ নিয়ে। তাই এ লেখা এ আয়াতের জন্য কোনো হাদীস উদ্ধৃত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reminder Leads",
          "bn": "উপদেশ যেদিকে নিয়ে যায়"
        },
        "p": [
          {
            "en": "The verses that follow carry the reminder forward. 50:38 says Allah created the heavens and the earth and what is between them in six days, and no weariness touched Him. Ibn Kathir reads it as emphasis on the resurrection, since He who created them without fatigue is able to raise the dead, and cites 46:33. 50:39 tells the Prophet ﷺ to bear patiently what they say and to glorify his Lord before sunrise and before sunset; Ibn Kathir reads the patience as patience with those who denied him.",
            "bn": "এরপরের আয়াতগুলো উপদেশটাকে সামনে এগিয়ে নেয়। ৫০:৩৮ বলে, আল্লাহ আকাশ, জমিন আর দুয়ের মাঝের সবকিছু ছয়টি দিনে সৃষ্টি করেছেন, আর কোনো ক্লান্তি তাঁকে স্পর্শ করেনি। ইবন কাসীর এতে দেখেন পুনরুত্থানের ওপর জোর: যিনি এসব সৃষ্টি করে ক্লান্ত হননি, মৃতকে জীবিত করতেও তিনি সক্ষম। সঙ্গে তিনি ৪৬:৩৩ আয়াত উদ্ধৃত করেন। ৫০:৩৯ নবী ﷺ-কে বলে, তারা যা বলে তাতে ধৈর্য ধরতে, আর সূর্য ওঠার আগে ও ডোবার আগে প্রশংসাসহ রবের পবিত্রতা ঘোষণা করতে। ইবন কাসীরের মতে এ ধৈর্য তাঁকে যারা অস্বীকার করেছিল, তাদের ব্যাপারে।"
          },
          {
            "en": "50:40 adds glorification in part of the night and after the prostrations. Ibn Kathir reports from Ibn Abbas that the latter means glorifying Allah after the prayers, and from others that it means the two rak'ahs after Maghrib. The surah has already named the heart in this stretch: in 50:33 the person admitted to the Garden feared the Most Merciful unseen and came with a heart that turns back to Him. 50:37 names the kind of heart, and the kind of hearing, that a reminder can reach before that Day.",
            "bn": "৫০:৪০ যোগ করে রাতের একাংশে আর সিজদার পরে তাসবীহ। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, সিজদার পরে মানে নামাযের পর আল্লাহর তাসবীহ পড়া। অন্যদের থেকে বর্ণনা করেন, এর মানে মাগরিবের পরের দুই রাকাত। এই অংশে সূরাটি অন্তরের কথা আগেও বলেছে। ৫০:৩৩ আয়াতে জান্নাতে প্রবেশকারী না দেখেই দয়াময়কে ভয় করেছে, আর এসেছে আল্লাহর দিকে ফিরে আসা অন্তর নিয়ে। ৫০:৩৭ বলে দেয়, সেই দিনের আগে উপদেশ কেমন অন্তরে, কেমন শ্রবণে পৌঁছাতে পারে।"
          },
          {
            "en": "What the verse asks of a reader is concrete. The reminder is already on the page: ruined generations who searched the lands and found no escape, a record kept, a Day announced. What it waits for is a heart that understands and is alive, or, failing that, an ear deliberately given while the heart stays in the room. Before reading Qaf, or any surah, stop the talk you are holding with yourself, as Mujahid put it, and let the account of those generations land on a listener who is actually present.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তা একেবারে হাতে-কলমে। উপদেশ তো পাতাতেই আছে: দেশ চষে বেড়িয়েও যারা পালানোর জায়গা পায়নি সেই প্রজন্মগুলো, লিখে রাখা আমলনামা, ঘোষিত এক দিন। অপেক্ষা শুধু এমন অন্তরের, যা বোঝে আর জীবিত। তা না হলে অন্তত এমন কানের, যা ইচ্ছা করে পেতে দেওয়া, আর অন্তর থাকে সেখানেই হাজির। সূরা কাফ বা যেকোনো সূরা পড়ার আগে মনের ভেতরের নিজের সঙ্গে কথোপকথন থামান, মুজাহিদ যেমন বলেছেন। তারপর সেই প্রজন্মগুলোর কাহিনি পৌঁছাক এমন শ্রোতার কাছে, যে সত্যিই উপস্থিত।"
          }
        ]
      }
    ]
  },
  "50:38": {
    "sections": [
      {
        "h": {
          "en": "A Larger Work Than You",
          "bn": "আপনার চেয়েও বড় এক সৃষ্টি"
        },
        "p": [
          {
            "en": "Wa-laqad khalaqna as-samawati wal-arda wa-ma baynahuma fi sittati ayyam, wa-ma massana min lughub: We created the heavens and the earth and what is between them in six days, and no weariness touched Us. Thirteen Arabic words make two statements. The first tells what was made, and in how long. The second tells what the making did not do to the Maker. Seven verses of the Qur'an mention these six days, and this is the only one of them that goes on to deny tiredness.",
            "bn": "ওয়া লাকাদ খালাকনাস সামাওয়াতি ওয়াল আরদা ওয়ামা বাইনাহুমা ফী সিত্তাতি আইয়্যাম, ওয়ামা মাসসানা মিন লুগূব: আমি আসমান, যমীন আর এ দুয়ের মাঝে যা আছে তা ছয়টি দিনে সৃষ্টি করেছি, আর কোনো ক্লান্তি আমাকে স্পর্শ করেনি। আরবির তেরোটি শব্দে দুটি কথা। প্রথমটি জানায় কী সৃষ্টি হলো, আর কত সময়ে। দ্বিতীয়টি জানায়, এই সৃষ্টি স্রষ্টার উপর কোন ছাপটা ফেলেনি। কুরআনের সাতটি আয়াতে এই ছয় দিনের কথা আছে। তার মধ্যে শুধু এই একটি আয়াতই এরপর ক্লান্তির কথা নাকচ করে।"
          },
          {
            "en": "Al-Biqa'i, in Nazm ad-Durar, hears it joined to 50:16, which opened with the same two words, wa-laqad khalaqna, about the human being. Having spoken of a person, the surah now speaks of what is larger than a person in measure, and the emphatic opening, he says, is there to wake those who deny the rising. Ibn 'Ashur reaches back to 50:6, where the deniers were asked whether they had not looked at the sky above them and how it was built. For him this verse completes that description, so as to arrive at its own closing clause.",
            "bn": "বিকাঈ তাঁর নাযমুদ দুরার কিতাবে এ আয়াতকে জুড়ে দেন ৫০:১৬ আয়াতের সঙ্গে। সেটিও শুরু হয়েছিল এই দুটি শব্দেই, ওয়া লাকাদ খালাকনা, তবে সেখানে কথা ছিল মানুষকে নিয়ে। মানুষের কথার পর সূরা এবার বলছে আকারে মানুষের চেয়ে বড় সৃষ্টির কথা। শুরুতে এত জোর কেন? তিনি বলেন, যারা পুনরুত্থান মানে না, তাদের জাগিয়ে দিতে। ইবন আশূর ফিরে যান ৫০:৬ আয়াতে। সেখানে প্রশ্ন ছিল, তারা কি তাদের উপরের আকাশের দিকে তাকায়নি, কীভাবে তা বানানো হয়েছে? তাঁর মতে এ আয়াত সেই বর্ণনা পূর্ণ করে, আর তা করে নিজের শেষ বাক্যটিতে পৌঁছানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever Lies in the Middle",
          "bn": "মাঝখানে যা কিছু আছে"
        },
        "p": [
          {
            "en": "What is between them? At-Tabari says the created beings between the seven heavens and the earth, and the Muyassar says the various kinds of creatures. Al-Biqa'i describes the middle by what it does: it holds the things without which life could not keep its order, as causes lead to their effects. None of them draws up a list. We can add, as our own note, that the middle is our address. The air we breathe, the cloud and the bird are all in that short phrase, and nothing we meet in a day falls outside what was made without weariness.",
            "bn": "এ দুয়ের মাঝে কী আছে? তাবারী বলেন, সাতটি আসমান আর যমীনের মাঝের সৃষ্টিকুল। মুয়াসসার বলে, নানা জাতের সৃষ্টি। বিকাঈ মাঝখানটা চেনান তার কাজ দিয়ে: কারণ থেকে ফল, এই নিয়মে জীবন চলে, আর যেসব জিনিস না থাকলে সেই শৃঙ্খলা টিকত না, সেগুলো এখানেই। কেউই কোনো তালিকা দেননি। আমাদের নিজেদের একটা কথা যোগ করা যায়: এই মাঝখানটাই আমাদের ঠিকানা। যে বাতাসে শ্বাস নিই, যে মেঘ আর যে পাখি দেখি, সবই এই ছোট্ট কথাটুকুর ভেতরে। সারা দিনে যা কিছুর দেখা পাই, তার কোনোটাই ক্লান্তিহীন সেই সৃষ্টির বাইরে নয়।"
          },
          {
            "en": "On the six days the comments are short, and they differ. As-Sa'di says the first was Sunday and the last Friday. Ad-Dahhak, in at-Tabari, gives each the measure of a thousand years of our counting. Ar-Razi reasons that a day in ordinary speech runs from sunrise to sunset, and before the heavens there was no sun, so he takes the six days as pointing to six stages. This page sets the views side by side and chooses none; the reflections on 10:3, 32:4 and 41:12 tell more. The verse gives the number and moves on to what it came to say.",
            "bn": "ছয় দিন নিয়ে মুফাসসিরদের কথা এখানে সংক্ষিপ্ত, আর সবার কথা এক নয়। সা'দী বলেন, প্রথম দিনটি রবিবার, শেষটি শুক্রবার। তাবারীর বর্ণনায় দাহহাক প্রতিটি দিনের মাপ ধরেন আমাদের গণনার এক হাজার বছর। রাযীর যুক্তি অন্য: সাধারণ ভাষায় দিন মানে সূর্যোদয় থেকে সূর্যাস্ত, অথচ আসমান সৃষ্টির আগে সূর্যই ছিল না। তাই তিনি ছয় দিনকে ধরেন ছয়টি পর্যায়ের ইঙ্গিত হিসেবে। এখানে মতগুলো পাশাপাশি রাখা হলো, কোনোটি বেছে নেওয়া হয়নি। আরও কথা আছে ১০:৩, ৩২:৪ ও ৪১:১২ আয়াতের আলোচনায়। আয়াত সংখ্যাটা বলে দিয়েই এগিয়ে যায় তার আসল কথার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lughub, a Rare Word",
          "bn": "লুগূব, এক বিরল শব্দ"
        },
        "p": [
          {
            "en": "The word for weariness here is lughub, and the Qur'an uses it in only two verses, this one and 35:35. Al-Qurtubi explains it as tiredness and exhaustion and gives its verb, laghaba, yalghubu. Al-Mawardi quotes a line of rajaz verse in which a driver's mounts are described, with a word from the same root, as worn out. Ibn 'Ashur is the most exact: lughub is the exhaustion that comes from running and from hard labour. It is a word, then, for creatures whose strength has an edge, and who have come up against it.",
            "bn": "এখানে ক্লান্তির জন্য এসেছে লুগূব শব্দটি। কুরআনে এর ব্যবহার কেবল দুটি আয়াতে, এখানে আর ৩৫:৩৫ আয়াতে। কুরতুবী এর অর্থ করেন ক্লান্তি ও অবসাদ, আর ক্রিয়াটাও জানিয়ে দেন: লাগাবা, ইয়ালগুবু। মাওয়ার্দী রাজায ছন্দের একটি পঙ্‌ক্তি আনেন, যেখানে এক চালকের বাহনগুলোকে একই মূলের একটি শব্দে ক্লান্ত বলা হয়েছে। সবচেয়ে মাপা কথা ইবন আশূরের: দৌড়ানো আর কঠিন খাটুনি থেকে যে অবসাদ আসে, তা-ই লুগূব। অর্থাৎ শব্দটা সেই সৃষ্টির, যার শক্তির একটা সীমা আছে, আর সে সেই সীমায় গিয়ে ঠেকেছে।"
          },
          {
            "en": "The early explanations in at-Tabari touch different sides of it. Mujahid says nasab, fatigue, and so does Ibn 'Abbas (RA) in one report. Ibn Zayd says 'ana', toil. Sufyan says sa'ama, being weary of a thing, as when someone has simply had enough of it. Ibn 'Atiyya gathers exhaustion, fatigue and that weariness of a thing into a single definition. Strength can run out, and so can willingness. Taken together, these glosses deny both: making the heavens and the earth neither drained their Maker nor made Him weary of His work.",
            "bn": "তাবারীর আনা প্রথম যুগের ব্যাখ্যাগুলো শব্দটির আলাদা আলাদা দিক ছোঁয়। মুজাহিদ বলেন নাসাব, মানে শ্রান্তি। একটি বর্ণনায় ইবন আব্বাস (রাঃ)-ও তা-ই বলেন। ইবন যায়দ বলেন আনা, মানে খাটুনির কষ্ট। সুফিয়ান বলেন সাআমা, মানে কোনো কিছুতে মন উঠে যাওয়া, যখন মানুষ বলে, আর ভালো লাগছে না। অবসাদ, শ্রান্তি আর এই মন উঠে যাওয়া, ইবন আতিয়্যা তিনটিকেই এক সংজ্ঞায় ধরেন। শক্তি ফুরাতে পারে, আগ্রহও ফুরাতে পারে। সব মিলিয়ে দেখলে দুটোই এখানে নাকচ: আসমান-যমীন গড়তে গিয়ে স্রষ্টার ক্ষমতায় টান পড়েনি, আর নিজের কাজে তাঁর বিরক্তিও আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied Down to a Touch",
          "bn": "সামান্য ছোঁয়াটুকুও নেই"
        },
        "p": [
          {
            "en": "Why say that weariness did not touch, when it could have said, We did not tire? Ibn 'Ashur answers from the verb. Mass, he says, is at root a light laying of the hand on something, unlike a push or a slap. To deny the touch is to deny the faintest way a thing can reach someone, so its stronger forms are denied all the more. Al-Alusi hears the same thing in the last word, whose indefinite ending makes it small: any weariness at all. The verb and the noun are both brought down to their least, and even that least is absent.",
            "bn": "'আমি ক্লান্ত হইনি' বললেই তো হতো, তাহলে 'ক্লান্তি স্পর্শ করেনি' বলা কেন? ইবন আশূর উত্তর খোঁজেন ক্রিয়াটিতে। তিনি বলেন, মাস-এর আসল অর্থ কোনো কিছুর উপর আলতো করে হাত রাখা, ধাক্কা বা চড়ের মতো নয়। কোনো কিছু কারও কাছে পৌঁছানোর সবচেয়ে হালকা ধরন হলো ছোঁয়া। সেটাই যখন নেই, তখন জোরালো কিছু তো আরও নেই। আলূসী একই কথা শোনেন শেষ শব্দটিতে। এর অনির্দিষ্ট রূপ অর্থকে ছোট করে আনে: এতটুকু ক্লান্তিও নয়। ক্রিয়া আর বিশেষ্য দুটোকেই নামিয়ে আনা হয়েছে সবচেয়ে অল্পে, আর সেই অল্পটুকুও নেই।"
          },
          {
            "en": "The small wa before the clause matters too. Abu Hayyan allows two ways of taking it, as a description of the state in which the creating happened, or as a fresh statement. Ibn 'Ashur holds to the first and gives it great weight here: so vast a creation, in so short a span, while its Creator was not fatigued. On that reading the verse does more than report that nothing was felt afterwards. At no point while the heavens were being made was there any strain in the making.",
            "bn": "বাক্যটির আগের ছোট্ট ওয়াও অক্ষরটিরও গুরুত্ব আছে। আবু হাইয়ান একে দুই অর্থে নেওয়ার সুযোগ রাখেন: হয় এটা বলছে কোন অবস্থায় সৃষ্টির কাজটা হলো, নয়তো এখান থেকে নতুন একটা কথা শুরু। ইবন আশূর প্রথমটি ধরেন, আর এখানে একে খুব ওজনদার মনে করেন: এত বিশাল সৃষ্টি, এত অল্প সময়ে, আর তাতে স্রষ্টার কোনো ক্লান্তি নেই। এভাবে পড়লে আয়াত শুধু এটুকু বলে না যে কাজের শেষে ক্লান্তি আসেনি। আসমান যখন সৃষ্টি হচ্ছিল, তখনও কোনো মুহূর্তে তাতে কোনো কষ্ট ছিল না।"
          },
          {
            "en": "None of this invites us to picture how He creates. We know work from the inside as something that costs us, and 42:11 says there is nothing like Him. The commentators keep to denial: as-Sa'di stacks up four words, no tiredness, no fatigue, no weariness, no exhaustion, and offers no picture. What the verse says of the making, 2:255 says of the keeping, that guarding the heavens and the earth does not burden Him, and the reflection there explains that phrase.",
            "bn": "তিনি কীভাবে সৃষ্টি করেন, তা কল্পনা করার ডাক এখানে নেই। আমাদের কাছে কাজ মানেই নিজের কিছু খরচ হয়ে যাওয়া। অথচ ৪২:১১ আয়াত বলে, তাঁর মতো কিছুই নেই। মুফাসসিরেরা থাকেন নাকচ করার মধ্যেই। সা'দী একের পর এক চারটি শব্দ বসান: ক্লান্তি নেই, শ্রান্তি নেই, অবসন্নতা নেই, অবসাদ নেই। কোনো ছবি তিনি আঁকেন না। এ আয়াত সৃষ্টি করা নিয়ে যা বলে, ২:২৫৫ আয়াত তা বলে রক্ষা করা নিয়ে: আসমান-যমীনের হেফাজত তাঁর উপর ভারী হয় না। কথাটির ব্যাখ্যা আছে সেখানকার আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying That Is Answered",
          "bn": "যে কথার জবাব এসেছে"
        },
        "p": [
          {
            "en": "Many commentators say the closing words answer a claim. In at-Tabari and Ibn Kathir, Qatada relates it as a claim made among Jews of that time: that Allah created the heavens and the earth in six days and then rested on the seventh, the Sabbath. Allah, he says, showed this to be untrue: no weariness touched Us. Al-Qurtubi has it from Qatada and al-Kalbi, and Ibn al-Jawzi from the commentators at large. Al-Baghawi and at-Tabari also carry a report of a conversation with the Prophet ﷺ about what was made on which day. Neither grades it, so it is only mentioned here.",
            "bn": "অনেক মুফাসসির বলেন, শেষের কথাটা একটা দাবির জবাব। তাবারী ও ইবন কাসীরে কাতাদার বর্ণনা আছে: সে সময়ের ইহুদিদের মধ্যে একটা দাবি ছিল, আল্লাহ ছয়টি দিনে আসমান ও যমীন সৃষ্টি করে সপ্তম দিনে, অর্থাৎ শনিবারে, বিশ্রাম নিয়েছেন। কাতাদা বলেন, আল্লাহ জানিয়ে দিলেন কথাটা সত্য নয়: কোনো ক্লান্তি আমাকে স্পর্শ করেনি। কুরতুবী এটি আনেন কাতাদা ও কালবী থেকে, ইবনুল জাওযী সাধারণভাবে মুফাসসিরদের থেকে। কোন দিনে কী সৃষ্টি হয়েছে, তা নিয়ে নবী ﷺ-এর সঙ্গে এক কথোপকথনের বর্ণনাও আছে বাগাভী ও তাবারীতে। দুজনের কেউই এর মান জানাননি, তাই এখানে শুধু উল্লেখটুকুই থাকল।"
          },
          {
            "en": "Where was it said? Qatada and al-Kalbi speak of Madinah. Ibn 'Atiyya places the saying in Makkah, before the Hijra. Ibn 'Ashur speaks of some Jews in Makkah, and thinks the Madinah view strained, because the surah is held to be Makkan and Jews used to travel there. The reflection on 50:1 records an opinion that sets this one verse apart from the rest. The question stays open here. What the verse corrects is a sentence about Allah. It describes what was said then, and it licenses nothing against any living person or community.",
            "bn": "কথাটা বলা হয়েছিল কোথায়? কাতাদা ও কালবী বলেন মদীনার কথা। ইবন আতিয়্যার মতে তা মক্কায়, হিজরতের আগে। ইবন আশূর বলেন মক্কার কিছু ইহুদির কথা। মদীনার মতটা তাঁর কাছে টেনে আনা ব্যাখ্যা মনে হয়, কারণ সূরাটিকে মক্কী বলেই ধরা হয়, আর ইহুদিরা মক্কাতেও যাতায়াত করত। ৫০:১ আয়াতের আলোচনায় এমন একটি মতও আছে, যা শুধু এই একটি আয়াতকে সূরার বাকি অংশ থেকে আলাদা ধরে। প্রশ্নটা এখানে খোলাই থাকল। আয়াত শুধরে দিচ্ছে আল্লাহকে নিয়ে বলা একটা কথা। তখন যা বলা হয়েছিল, আয়াত তারই বর্ণনা দেয়। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Doubt About the Rising",
          "bn": "নাকি পুনরুত্থান নিয়ে সংশয়"
        },
        "p": [
          {
            "en": "Ar-Razi knows that account and passes it on, and then says what seems to him the apparent sense: the reply is to the idolater, and the heavens and the earth are brought as evidence. We did not tire at the first creation, he paraphrases, so as to be unable to repeat it. He sets it beside 50:15, where Allah asks, were We wearied by the first creation? The doubt itself was voiced near the start of the surah. In 50:3 the deniers spoke of dying and becoming dust, and called the return far-fetched.",
            "bn": "রাযী ওই বর্ণনা জানেন, উল্লেখও করেন। তারপর বলেন, তাঁর কাছে যে অর্থটা বেশি প্রকাশ্য: জবাবটা মুশরিককে দেওয়া, আর আসমান-যমীন আনা হয়েছে প্রমাণ হিসেবে। নিজের ভাষায় তিনি অর্থ করেন, প্রথমবার সৃষ্টি করতে গিয়ে আমি এমন ক্লান্ত হইনি যে আবার তা করতে পারব না। পাশে রাখেন ৫০:১৫ আয়াত, যেখানে আল্লাহ জিজ্ঞেস করেন, প্রথমবার সৃষ্টি করে আমি কি ক্লান্ত হয়ে পড়েছি? সংশয়টা উঠেছিল সূরার শুরুর দিকেই। ৫০:৩ আয়াতে অস্বীকারকারীরা বলেছিল মরে মাটি হয়ে যাওয়ার কথা, আর ফিরে আসাকে বলেছিল সুদূর ব্যাপার।"
          },
          {
            "en": "Ibn Kathir opens with the same point: the verse establishes the return, since whoever could create the heavens and the earth without tiring is all the more able to give life to the dead. As-Sa'di and the Muyassar reason in the same way. Ibn Kathir supports it with 46:33 and 40:57, whose own reflections follow that argument, and then relates Qatada's account as well. Ibn 'Ashur too keeps both, saying that the deniers' objection came down to imagining Allah's power as too narrow for the task. This page chooses neither over the other.",
            "bn": "ইবন কাসীর শুরুই করেন এই কথা দিয়ে: আয়াতটি পুনরুত্থান সাব্যস্ত করে। যিনি ক্লান্ত না হয়ে আসমান-যমীন সৃষ্টি করতে পারেন, মৃতকে জীবিত করা তো তিনি আরও বেশি পারেন। সা'দী ও মুয়াসসারের যুক্তিও এটাই। ইবন কাসীর সমর্থনে আনেন ৪৬:৩৩ ও ৪০:৫৭, আর সে যুক্তির বিস্তার আছে ওই দুই আয়াতের আলোচনায়। এরপর তিনি কাতাদার বর্ণনাও আনেন। ইবন আশূরও দুটো কথাই রাখেন। তিনি বলেন, অস্বীকারকারীদের আপত্তির গোড়ায় ছিল একটা ধারণা, এ কাজের জন্য আল্লাহর ক্ষমতা যেন যথেষ্ট প্রশস্ত নয়। এ লেখা কোনোটিকে অন্যটির উপরে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Trace in the Work",
          "bn": "সৃষ্টিতে ক্লান্তির ছাপ নেই"
        },
        "p": [
          {
            "en": "Al-Biqa'i offers a way to test the claim by looking. Had there been any exhaustion, he reasons, it would have meant weakness, and weakness would have meant spoiling. Some part of creation would then have come out other than He willed, handled differently from the rest. Yet you see the whole of it on one level, he says, the command carried through and the handling complete. He ends with the root of the word: the Arabs also call a poor, spoiled feather lughab.",
            "bn": "দাবিটা চোখে দেখে মিলিয়ে নেওয়ার একটা পথ দেখান বিকাঈ। তাঁর যুক্তি, অবসাদ যদি থাকত, তাহলে দুর্বলতা আসত, আর দুর্বলতা থেকে আসত খুঁত। তখন সৃষ্টির কোনো না কোনো অংশ হতো তাঁর ইচ্ছার চেয়ে অন্য রকম, বাকিগুলোর সঙ্গে তার মিল থাকত না। অথচ আপনারা দেখছেন সবকিছু সমান: সবখানে হুকুম কার্যকর, সবখানে নিয়ন্ত্রণ পূর্ণ। শেষে তিনি যান শব্দটির মূলে। আরবরা বাজে, নষ্ট পালককেও বলে লুগাব।"
          },
          {
            "en": "Anyone who has worked late knows what he means. Our tiredness shows in what we make: the last rows of stitching wander, the final page is copied carelessly. That comparison is ours, and it is about us only. In 67:3 the Qur'an invites the same kind of look, saying that you will see no unevenness in what the Most Merciful has created, and telling the reader to turn the eyes back and check. Looking that way, we might add, the nearest leaf is as complete in its making as the farthest star.",
            "bn": "রাত জেগে যিনি কাজ করেছেন, তিনি কথাটা বুঝবেন। আমাদের ক্লান্তি ধরা পড়ে আমাদের কাজে: শেষ দিকের সেলাই বেঁকে যায়, শেষ পাতাটা লেখা হয় অযত্নে। তুলনাটা আমাদের, আর তা কেবল আমাদের নিয়েই। ৬৭:৩ আয়াতে কুরআন এমন করেই তাকাতে বলে: পরম দয়াময়ের সৃষ্টিতে আপনি কোনো অসামঞ্জস্য দেখবেন না, আবার চোখ ফিরিয়ে দেখুন। সেভাবে তাকিয়ে আমরা বলতে পারি, হাতের কাছের পাতাটির সৃষ্টি যতটা পূর্ণ, সবচেয়ে দূরের তারাটির সৃষ্টিও ততটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "When You Are Worn Out",
          "bn": "আপনি যখন আর পারছেন না"
        },
        "p": [
          {
            "en": "None of the commentaries read here explains this verse with a hadith whose grading it gives. A general one, not tied to it, speaks of our side of tiredness. Al-Bukhari (1151) records from 'A'isha (RA): \"A woman from the tribe of Bani Asad was sitting with me and Allah's Apostle (p.b.u.h) came to my house and said, 'Who is this?' I said, '(She is) So and so. She does not sleep at night because she is engaged in prayer.' The Prophet (ﷺ) said disapprovingly: Do (good) deeds which is within your capacity as Allah never gets tired of giving rewards till you get tired of doing good deeds.\"",
            "bn": "এখানে দেখা কোনো তাফসীর মান জানিয়ে কোনো হাদীস দিয়ে এ আয়াতের ব্যাখ্যা করেনি। তবে আমাদের দিকের ক্লান্তি নিয়ে একটি সাধারণ হাদীস আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী (১১৫১) আয়েশা (রাঃ) থেকে বর্ণনা করেন: \"আমার কাছে বনী আসাদ গোত্রের এক মহিলা বসে ছিলেন। তখন রাসূলুল্লাহ ﷺ আমার ঘরে এলেন, বললেন, 'ইনি কে?' আমি বললাম, 'অমুক। তিনি রাতে ঘুমান না।' তারপর তাঁর নামাযের কথা বলা হলো। তিনি বললেন, 'থামো! যতটুকু আমল তোমাদের সাধ্যে কুলায়, ততটুকুই করো। কারণ আল্লাহ (সওয়াব দিতে) ক্লান্ত হন না, যতক্ষণ না তোমরা (আমল করতে) ক্লান্ত হয়ে পড়ো।'\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The Arabic says only that Allah does not weary until you weary; the words about rewards and good deeds come from the published English. Nothing in it is taken here as ascribing tiredness to Allah. Our own reading, beside this verse, is that the tiredness in that sentence belongs to people alone, since no weariness touches Him. She was spending her nights in prayer, and the Prophet ﷺ spoke of taking on what one is able to carry. So, as we understand it, being worn out is no sign that your faith has failed. You were made with a limit, and the Prophet's ﷺ advice takes that limit into account.",
            "bn": "আরবিতে শুধু এটুকু আছে: আল্লাহ ক্লান্ত হন না, যতক্ষণ না তোমরা ক্লান্ত হও। সওয়াব আর আমলের কথা এসেছে প্রকাশিত ইংরেজি অনুবাদ থেকে, আমাদের অনুবাদে সেগুলো বন্ধনীতে। আল্লাহ ক্লান্ত হন, এমন কোনো অর্থ এখানে নেওয়া হচ্ছে না। এ আয়াতের পাশে রেখে আমাদের নিজেদের উপলব্ধি হলো, ওই বাক্যের ক্লান্তি কেবল মানুষেরই, কারণ তাঁকে কোনো ক্লান্তি স্পর্শ করে না। মহিলাটি রাত কাটাতেন নামাযে। নবী ﷺ বললেন ততটুকু আমলের কথা, যতটুকু বয়ে নেওয়া যায়। তাই আমরা বুঝি, ক্লান্ত হয়ে পড়া মানে ঈমান হেরে যাওয়া নয়। আপনাকে একটা সীমা দিয়েই বানানো হয়েছে, আর নবী ﷺ-এর উপদেশ সে সীমার খেয়াল রেখেই দেওয়া।"
          },
          {
            "en": "The hope that follows is our own reading. If illness, a newborn, caring for someone, work or grief has emptied you, the One you call on tonight has not been emptied by anything. Your request does not reach Him at the end of a long day. Ask again for what you have already asked, and sleep without shame, for rest is a human need and no fault. Keep one small good deed that you can still manage tomorrow. The next verse, 50:39, turns to patience with what people say and to praise at both edges of the day, and its reflection takes up the thread.",
            "bn": "এরপর যে আশার কথা, তা আমাদের নিজেদের উপলব্ধি। অসুখ, কোলের নবজাতক, কারও সেবা, কাজের চাপ কিংবা শোক যদি আপনাকে নিঃশেষ করে দিয়ে থাকে, আজ রাতে যাঁকে ডাকছেন, কোনো কিছুই তাঁকে নিঃশেষ করেনি। আপনার চাওয়া তাঁর কাছে কোনো দীর্ঘ দিনের শেষে গিয়ে পৌঁছায় না। যা আগেও চেয়েছেন, আবার চান। লজ্জা না রেখে ঘুমান, কারণ বিশ্রাম মানুষের প্রয়োজন, কোনো দোষ নয়। আর এমন একটি ছোট নেক আমল ধরে রাখুন, যা কালও করতে পারবেন। পরের আয়াত ৫০:৩৯ বলে মানুষের কথায় ধৈর্য ধরতে, আর দিনের দুই প্রান্তে তাসবীহ পড়তে। সেখানকার আলোচনা কথাটা ওখান থেকেই ধরে।"
          }
        ]
      }
    ]
  },
  "50:39": {
    "sections": [
      {
        "h": {
          "en": "Twelve Words After Six Days",
          "bn": "ছয় দিনের পরে বারো শব্দ"
        },
        "p": [
          {
            "en": "Fa-sbir 'ala ma yaquluna wa sabbih bi-hamdi rabbika qabla tulu'i sh-shamsi wa qabla l-ghurub: so be patient over what they say, and glorify with the praise of your Lord before the rising of the sun and before the setting. The verse is twelve Arabic words carrying two commands. Its opening fa, so, ties it to what came before. The previous verse, 50:38, spoke of the heavens and the earth created in six days with no weariness touching their Maker; this verse turns to the Prophet ﷺ and what he has to carry.",
            "bn": "ফাসবির আলা মা ইয়াকূলূনা ওয়া সাব্বিহ বিহামদি রাব্বিকা কাবলা তুলূইশ শামসি ওয়া কাবলাল গুরূব: ওরা যা বলে তাতে ধৈর্য ধরো, আর সূর্য ওঠার আগে ও ডোবার আগে তোমার রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো। আরবিতে বারোটি শব্দ, তাতে দুটি হুকুম। শুরুর 'ফা', অর্থাৎ 'কাজেই', আয়াতটিকে আগের কথার সঙ্গে বেঁধে দেয়। আগের আয়াত ৫০:৩৮ বলেছে, আসমান-জমিন আর এ দুয়ের মাঝের সব কিছু ছয়টি দিনে সৃষ্টি হয়েছে, অথচ স্রষ্টাকে কোনো ক্লান্তি ছোঁয়নি। এ আয়াত সেখান থেকে ফিরে আসে নবী ﷺ-এর দিকে, তাঁকে যা বইতে হচ্ছে তার দিকে।"
          },
          {
            "en": "Ibn Kathir reads the passage as one line of thought. Generations stronger than these deniers were destroyed; that is a reminder for whoever has a heart; the One who made the heavens and earth without fatigue is able to raise the dead; and then the Messenger is told to bear with those who deny him and to glorify his Lord. The next verse, 50:40, carries the glorifying into the night and after the prostrations, and 50:41 opens the scene of the Caller. This article stays with the two commands of 50:39.",
            "bn": "ইবন কাসীর পুরো অংশটিকে একটানা এক চিন্তা হিসেবে পড়েন। আগের যুগে এদের চেয়ে শক্তিশালী জাতি ধ্বংস হয়েছে। যার অন্তর আছে, তার জন্য এতে উপদেশ। যিনি ক্লান্তি ছাড়াই আসমান-জমিন বানিয়েছেন, মৃতকে জীবিত করা তাঁর পক্ষে সম্ভব। এরপর রসূলকে বলা হলো, যারা তাঁকে মিথ্যা বলে তাদের কথা সয়ে নিতে আর রবের তাসবীহ করতে। পরের আয়াত ৫০:৪০ এই তাসবীহকে টেনে নেয় রাতের ভেতরে আর সিজদার পরে, আর ৫০:৪১ খুলে দেয় আহ্বানকারীর দৃশ্য। এ লেখা থাকবে ৫০:৩৯-এর দুই হুকুমের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Saying, Which Saying",
          "bn": "কার কথা, কোন কথা"
        },
        "p": [
          {
            "en": "What they say: the verse does not name the speakers, and the commentators fill the gap in two ways. Most take them to be the deniers. Ibn Kathir says the verse means those who belie, and glosses the command: be patient with them and leave them with a gracious leaving. Al-Muyassar has: be patient, O Messenger, over what the deniers say, for Allah is lying in wait for them. Al-Qurtubi names the mushriks and adds the sense of the command: make their affair light upon yourself.",
            "bn": "'ওরা যা বলে': বক্তা কারা, আয়াত তা বলেনি। তাফসীরকারেরা এই ফাঁক দুইভাবে পূরণ করেন। বেশির ভাগের মতে এরা অস্বীকারকারীরা। ইবন কাসীর বলেন, এখানে উদ্দেশ্য যারা মিথ্যা বলে উড়িয়ে দেয়। হুকুমটির ব্যাখ্যা দেন এভাবে: তাদের কথা সয়ে নাও, আর সুন্দরভাবে তাদের থেকে সরে থাকো। মুয়াসসারের ভাষায়: হে রসূল, অস্বীকারকারীরা যা বলে তাতে ধৈর্য ধরুন, আল্লাহ তাদের জন্য ওত পেতে আছেন। কুরতুবী বক্তাদের বলেন মুশরিক, আর হুকুমের অর্থ করেন: ওদের ব্যাপারটা নিজের কাছে হালকা করে নিন।"
          },
          {
            "en": "As-Sa'di spells out the content: what they say in blame of you and in denial of what you brought. Al-Baghawi says simply: of their lies. At-Tabari reads the clause differently. For him the speakers are the Jews: be patient, O Muhammad, over what these Jews say, over what they forge against Allah and the lies they tell about Him, for Allah is lying in wait for them. Al-Qurtubi records a related reading under it is said: be patient over the Jews' saying that Allah rested on the Sabbath.",
            "bn": "সা'দী কথাগুলোর ধরন খুলে বলেন: আপনার নিন্দা, আর আপনি যা নিয়ে এসেছেন তাকে মিথ্যা বলা। বাগাভী শুধু বলেন: তাদের মিথ্যাচার। তাবারী আয়াতটি পড়েন অন্যভাবে। তাঁর মতে বক্তারা ইহুদি: হে মুহাম্মাদ, এই ইহুদিরা যা বলে, আল্লাহর নামে যা বানায়, তাঁর সম্পর্কে যে মিথ্যা বলে, তাতে ধৈর্য ধরুন, আল্লাহ তাদের জন্য ওত পেতে আছেন। কুরতুবী 'বলা হয়' দিয়ে এর কাছাকাছি একটি মত আনেন: ইহুদিদের এই কথায় ধৈর্য ধরুন যে আল্লাহ শনিবারে বিশ্রাম নিয়েছিলেন।"
          },
          {
            "en": "That last reading reaches back to 50:38, whose words no weariness touched Us answer exactly such a claim; Ibn Kathir relays Qatada saying so on that verse. Both readings stand in the sources, and this article does not choose between them. Where the Jews are meant, the verse speaks of a particular claim made in the Prophet's ﷺ time, as at-Tabari and al-Qurtubi report it. It describes what was said then, and it licenses no hostility toward any person or community living now.",
            "bn": "এই শেষ মতটি ফিরে যায় ৫০:৩৮-এ। সেখানে 'আমাকে কোনো ক্লান্তি ছোঁয়নি' কথাটি ঠিক এমন দাবিরই জবাব। ইবন কাসীর ওই আয়াতের আলোচনায় কাতাদার এই কথা উদ্ধৃত করেছেন। দুটি মতই উৎসে আছে, এ লেখা কোনোটি বেছে নেয় না। যেখানে ইহুদিদের কথা ধরা হয়েছে, সেখানে আয়াত বলছে নবী ﷺ-এর যুগে তোলা নির্দিষ্ট একটি দাবির কথা, তাবারী ও কুরতুবী যেভাবে জানিয়েছেন। আয়াত সে সময়ে যা বলা হয়েছিল তারই বর্ণনা দেয়। আজকের কোনো মানুষ বা জনগোষ্ঠীর প্রতি বৈরিতার কোনো অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed Before the Fighting",
          "bn": "লড়াইয়ের হুকুমের আগে নাযিল"
        },
        "p": [
          {
            "en": "Was this patience a stage, or a standing rule? Al-Qurtubi gives the first answer in his own voice: the verse came down before the command to fight, so it is abrogated. Al-Baghawi makes the same observation more briefly, noting that this was before the command to fight them, without using the word abrogated. Al-Qurtubi then sets a second view beside his first, under it is said: the command stands fixed for the Prophet ﷺ and for his community.",
            "bn": "এই ধৈর্য কি একটা পর্যায়ের হুকুম, নাকি স্থায়ী নিয়ম? প্রথম উত্তরটি কুরতুবী দেন নিজের ভাষায়: আয়াতটি নাযিল হয়েছে লড়াইয়ের হুকুমের আগে, তাই এটি মানসূখ, রহিত। বাগাভীও একই কথা বলেন আরও সংক্ষেপে: এটা ছিল তাদের সঙ্গে লড়াইয়ের হুকুম আসার আগের কথা। তবে 'মানসূখ' শব্দটি তিনি ব্যবহার করেননি। এরপর কুরতুবী প্রথম মতের পাশে 'বলা হয়' দিয়ে দ্বিতীয় একটি মত রাখেন: হুকুমটি নবী ﷺ আর তাঁর উম্মতের জন্য বহাল আছে।"
          },
          {
            "en": "So the disagreement is real, and both sides are named here without a verdict. What the abrogation view concerns is the stance toward the deniers, bearing with them rather than confronting them; none of these commentators extends it to the glorifying in the second half of the verse. As-Sa'di, who does not raise abrogation at all, gives the practical line: occupy yourself away from them, and let the obedience of your Lord and His glorification take you from them, at the start of the day and at its end.",
            "bn": "মতভেদটা তাই সত্যিকারের। দুই পক্ষের নাম এখানে রাখা হলো, রায় দেওয়া হলো না। রহিত হওয়ার মতটি যে বিষয়ে, তা হলো অস্বীকারকারীদের প্রতি আচরণ: মুখোমুখি না হয়ে তাদের কথা সয়ে যাওয়া। আয়াতের দ্বিতীয় অংশ, অর্থাৎ তাসবীহের হুকুম পর্যন্ত এঁদের কেউই রহিত হওয়ার কথা টানেননি। সা'দী রহিত হওয়ার প্রসঙ্গই তোলেন না। তিনি দেন কাজের কথা: ওদের ছেড়ে নিজেকে ব্যস্ত রাখুন। দিনের শুরুতে আর শেষে রবের আনুগত্য আর তাঁর তাসবীহে এমনভাবে ডুবে থাকুন, যাতে ওদের কথা মন থেকে সরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorifying That Means Praying",
          "bn": "যে তাসবীহ মানে নামাজ"
        },
        "p": [
          {
            "en": "Wa sabbih bi-hamdi rabbika: and glorify with the praise of your Lord. Ma'arif al-Qur'an explains the root: tasbih is declaring Allah free of every imperfection, and the word covers both the spoken declaration and acts of worship such as prayer. At-Tabari takes the second sense directly: pray, with the praise of your Lord, the morning prayer before sunrise and the 'Asr prayer before sunset. Al-Baghawi glosses it as pray, praising Allah, and al-Muyassar as pray to your Lord, praising Him.",
            "bn": "ওয়া সাব্বিহ বিহামদি রাব্বিকা: আর তোমার রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো। মাআরিফুল কুরআন শব্দের মূলটা বুঝিয়ে দেয়। তাসবীহ মানে আল্লাহকে সব ত্রুটি থেকে পবিত্র ঘোষণা করা। মুখের ঘোষণা যেমন এর ভেতরে পড়ে, নামাজের মতো ইবাদতও তেমনি পড়ে। তাবারী সরাসরি দ্বিতীয় অর্থটি নেন: রবের প্রশংসাসহ সূর্য ওঠার আগে ফজরের নামাজ আর সূর্য ডোবার আগে আসরের নামাজ আদায় করো। বাগাভীর ব্যাখ্যা: আল্লাহর প্রশংসা করতে করতে নামাজ পড়ো। মুয়াসসারের ব্যাখ্যা: রবের প্রশংসা করে তাঁর জন্য নামাজ পড়ো।"
          },
          {
            "en": "Which prayers, then? The largest group names two. At-Tabari reports it from Qatada, before sunrise for Fajr and before its setting for 'Asr, and from Ibn Zayd: before sunrise, the morning prayer; before setting, 'Asr. Al-Qurtubi gives the same from Abu Salih, and al-Baghawi and al-Muyassar state it as the meaning. Ma'arif al-Qur'an says that according to the majority of commentators, tasbih in this verse refers to prayer, and it too names the morning prayer and 'Asr.",
            "bn": "তাহলে কোন নামাজ? সবচেয়ে বড় দলটি দুটি নামাজের নাম বলে। তাবারী কাতাদা থেকে জানান: সূর্য ওঠার আগে মানে ফজর, ডোবার আগে মানে আসর। ইবন যায়দ থেকেও একই কথা: সূর্য ওঠার আগে ফজর, ডোবার আগে আসর। কুরতুবী একই কথা আনেন আবু সালিহ থেকে। বাগাভী আর মুয়াসসার এটাকেই আয়াতের অর্থ হিসেবে বলেন। মাআরিফুল কুরআন জানায়, অধিকাংশ তাফসীরকারের মতে এ আয়াতে তাসবীহ মানে নামাজ। সে-ও ফজর আর আসরের নাম নেয়।"
          },
          {
            "en": "Two other answers are recorded. Al-Qurtubi reports Ibn Abbas (RA) saying that before the setting means Zuhr and 'Asr together, and al-Baghawi relays the same from him with ruwiya, it is reported. Al-Qurtubi also lists, under it is said, that the five prayers are meant. As-Sa'di names no prayer at all: obedience and glorification at the beginning of the day and its end. The sources leave all these answers standing side by side, and so does this article.",
            "bn": "আরও দুটি উত্তর পাওয়া যায়। কুরতুবী জানান, ইবন আব্বাস (রাঃ) বলেছেন: সূর্য ডোবার আগে মানে যোহর আর আসর দুটোই। বাগাভীও তাঁর কাছ থেকে একই কথা আনেন 'বর্ণিত আছে' বলে। কুরতুবী 'বলা হয়' দিয়ে আরেকটি মতও রাখেন: এখানে উদ্দেশ্য পাঁচ ওয়াক্ত নামাজ। সা'দী কোনো নামাজের নামই নেন না। তাঁর কথা শুধু দিনের শুরু আর শেষে আনুগত্য ও তাসবীহ। সবগুলো উত্তরই উৎসে পাশাপাশি দাঁড়িয়ে আছে। এ লেখাও সেগুলোকে সেভাবেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Prayers Before the Isra'",
          "bn": "ইসরার আগের দুই ফরজ নামাজ"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a piece of history to the verse. In his account, before the Isra', the Night Journey, the obligatory prayer was two: one before sunrise at the time of Fajr, and one before sunset at the time of 'Asr. Standing in prayer at night, he says, was obligatory on the Prophet ﷺ and on his community for a year, and then its obligation was lifted for the community. After that, on the night of the Isra', Allah replaced all of it with five prayers.",
            "bn": "ইবন কাসীর আয়াতটির সঙ্গে ইতিহাসের একটি টুকরো জুড়ে দেন। তাঁর বর্ণনামতে ইসরা, অর্থাৎ রাতের সফরের আগে ফরজ নামাজ ছিল দুটি। একটি সূর্য ওঠার আগে, ফজরের সময়ে। আরেকটি সূর্য ডোবার আগে, আসরের সময়ে। তিনি বলেন, রাতে নামাজে দাঁড়ানো নবী ﷺ আর তাঁর উম্মতের উপর এক বছর ফরজ ছিল। এরপর উম্মতের জন্য তার বাধ্যবাধকতা তুলে নেওয়া হয়। তারপর ইসরার রাতে আল্লাহ এ সব কিছুর জায়গায় দিলেন পাঁচ ওয়াক্ত নামাজ।"
          },
          {
            "en": "Among the five, he notes, are the morning prayer and 'Asr, and these are the prayers before sunrise and before the setting. This is Ibn Kathir's account and is given here as his; the other commentators fetched for this verse do not set out the sequence, and this article does not present it as settled beyond his report. What his reading offers is a thread: the two hours this verse names were kept inside the five. For the night prayer itself, 17:79 and the next verse, 50:40, carry the discussion.",
            "bn": "তিনি মনে করিয়ে দেন, পাঁচ ওয়াক্তের মধ্যেও আছে ফজর আর আসর, আর এ দুটোই সূর্য ওঠার আগের ও ডোবার আগের নামাজ। এটি ইবন কাসীরের বর্ণনা, এখানে তাঁর নামেই রাখা হলো। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার আর কোনোটিতে এই ধারাক্রম নেই। তাই তাঁর বর্ণনার বাইরে এ লেখা এটাকে প্রতিষ্ঠিত সত্য বলে দাবি করে না। তাঁর পাঠ থেকে একটা সুতো অবশ্য পাওয়া যায়: এ আয়াত যে দুই সময়ের নাম নেয়, পাঁচ ওয়াক্তের ভেতরেও সে দুটি রয়ে গেছে। রাতের নামাজের আলোচনা ১৭:৭৯ আর পরের আয়াত ৫০:৪০-এর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fourteenth Night's Moon",
          "bn": "চৌদ্দ তারিখের রাতের চাঁদ"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both bring the narration of Jarir ibn 'Abdullah (RA) under this verse. Ibn Kathir cites it through Imam Ahmad and says that al-Bukhari, Muslim and the rest of the Group recorded it through Isma'il; al-Qurtubi calls it agreed upon, in Muslim's wording. Ma'arif al-Qur'an quotes its closing part by way of al-Qurtubi. Al-Bukhari records it more than once, and in one of his wordings (4851) it is the Prophet ﷺ himself who recites the verse at the end.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এ আয়াতের আলোচনায় জারীর ইবন আবদুল্লাহ (রাঃ)-এর বর্ণনা আনেন। ইবন কাসীর এটি আনেন ইমাম আহমাদের সূত্রে, আর বলেন, বুখারী, মুসলিম ও বাকি সংকলকেরা ইসমাঈলের সূত্রে এটি বর্ণনা করেছেন। কুরতুবী একে বলেন বুখারী-মুসলিম উভয়ের সর্বসম্মত বর্ণনা, শব্দ মুসলিমের। মাআরিফুল কুরআন কুরতুবীর হাত ধরে এর শেষ অংশটুকু উদ্ধৃত করে। বুখারী এটি একাধিক জায়গায় এনেছেন। তাঁর একটি পাঠে (৪৮৫১) শেষে আয়াতটি তিলাওয়াত করেন নবী ﷺ নিজেই।"
          },
          {
            "en": "That wording runs: \"We were in the company of the Prophet (ﷺ) on a fourteenth night (of the lunar month), and he looked at the (full) moon and said, 'You will see your Lord as you see this moon, and you will have no trouble in looking at Him. So, whoever can, should not miss the offering of prayers before sunrise (Fajr prayer) and before sunset ('Asr prayer).' Then the Prophet (ﷺ) recited: And celebrate the praises of your Lord before the rising of the sun and before (its) setting.\"",
            "bn": "সেই পাঠটি এরকম: \"আমরা চান্দ্রমাসের চৌদ্দ তারিখের রাতে নবী ﷺ-এর সঙ্গে ছিলাম। তিনি পূর্ণিমার চাঁদের দিকে তাকিয়ে বললেন: 'তোমরা তোমাদের রবকে দেখবে, যেমন এই চাঁদকে দেখছ। তাঁকে দেখতে তোমাদের কোনো কষ্ট হবে না। কাজেই যে পারে, সে যেন সূর্য ওঠার আগের নামাজ (ফজর) আর সূর্য ডোবার আগের নামাজ (আসর) ছুটে যেতে না দেয়।' তারপর নবী ﷺ তিলাওয়াত করলেন: আর সূর্য ওঠার আগে ও ডোবার আগে তোমার রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো।\""
          },
          {
            "en": "In Muslim's wording (633) the explanation meaning 'Asr and Fajr follows the Prophet's ﷺ words, and it is Jarir who then recites, with the words before its setting, as the verse reads in 20:130, where this report is discussed. The narration speaks of the believers seeing their Lord; it is reported here as the hadith states it, with nothing added. What ties it to 50:39 is the pair of prayers it names, and the advice not to be overcome in them.",
            "bn": "মুসলিমের পাঠে (৬৩৩) নবী ﷺ-এর কথার পরে ব্যাখ্যা আসে: অর্থাৎ আসর ও ফজর। তারপর আয়াত তিলাওয়াত করেন জারীর নিজে, আর তাঁর তিলাওয়াতে শব্দ 'ডোবার আগে' নয়, 'তার ডোবার আগে', যেমনটি আছে ২০:১৩০ আয়াতে। ওই আয়াতের আলোচনায় বর্ণনাটি বিস্তারিত এসেছে। হাদীসটি মুমিনদের রবকে দেখার কথা বলে। হাদীস যেমন বলেছে, এখানে তেমনই জানানো হলো, কিছু যোগ করা হলো না। ৫০:৩৯-এর সঙ্গে এর বাঁধন হলো ওই দুই নামাজ, আর সেগুলোতে হেরে না যাওয়ার উপদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Kept at Dawn and Dusk",
          "bn": "ভোর আর সন্ধ্যার বাঁধা কথা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an grants that most commentators take this tasbih as prayer, then adds that the general word also takes in the invocations authentic hadiths encourage at morning and evening. Its first narration from Abu Hurayrah (RA), which Muslim records (2692), runs: \"He who recites in the morning and in the evening (these words): 'Exalted is Allah (He is free from imperfection) and all praise is due to Him' one hundred times, he would not bring on the Day of Resurrection anything excellent than this except one who utters these words or utters more than these words.\"",
            "bn": "মাআরিফুল কুরআন মেনে নেয় যে অধিকাংশ তাফসীরকার এখানে তাসবীহ বলতে নামাজ বুঝেছেন। তবু সে যোগ করে, শব্দটি ব্যাপক, তাই সকাল-সন্ধ্যার যেসব জিকিরে সহীহ হাদীস উৎসাহ দিয়েছে, সেগুলোও এর ভেতরে পড়ে। আবু হুরায়রা (রাঃ) থেকে তার প্রথম বর্ণনাটি মুসলিম এনেছেন (২৬৯২): \"যে সকালে ও সন্ধ্যায় একশ বার বলে: 'আল্লাহ পবিত্র, আর সব প্রশংসা তাঁরই', কিয়ামতের দিন সে যা নিয়ে আসবে তার চেয়ে উত্তম কিছু কেউ আনতে পারবে না। তবে যে একই কথা ততবার বা তার বেশি বলেছে, সে ছাড়া।\""
          },
          {
            "en": "Ma'arif, citing Tafsir Mazhari, gives both of its narrations to al-Bukhari and Muslim; the morning-and-evening wording was confirmed here in Muslim, and that is how it is cited. The second narration, which al-Bukhari records (6405), speaks of saying Subhan Allah wa bihamdihi a hundred times in a day, with sins forgiven even if they were as much as the foam of the sea. It names no hour, so it is not tied to this verse; Ma'arif sets it beside the first as part of the same wider sense of tasbih.",
            "bn": "তাফসীরে মাযহারীর সূত্রে মাআরিফুল কুরআন দুটি বর্ণনাকেই বুখারী ও মুসলিমের বলে উল্লেখ করেছে। সকাল-সন্ধ্যার পাঠটি এখানে মুসলিমে মিলিয়ে দেখা হয়েছে, তাই উদ্ধৃতিও মুসলিমের নামে। দ্বিতীয় বর্ণনাটি বুখারী এনেছেন (৬৪০৫)। তাতে বলা হয়েছে, দিনে একশ বার 'সুবহানাল্লাহি ওয়া বিহামদিহী' বললে গুনাহ মাফ হয়ে যায়, তা সাগরের ফেনার সমান হলেও। এতে কোনো সময়ের উল্লেখ নেই, তাই এটি এ আয়াতের সঙ্গে বাঁধা নয়। মাআরিফুল কুরআন তাসবীহের সেই ব্যাপক অর্থের অংশ হিসেবেই একে প্রথমটির পাশে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Fed by Praise",
          "bn": "প্রশংসায় পুষ্ট ধৈর্য"
        },
        "p": [
          {
            "en": "Set the two halves of the verse side by side and the pairing explains itself. The first half names a burden, words of blame and denial that will not stop because they are answered. The second does not offer an answer to them. It offers a place to go, twice a day, at the two edges of daylight. As-Sa'di's line fits this exactly: be busy away from them with your Lord. Glorification here is not an escape from the patience; it is what keeps the patience supplied.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখলে জোড়াটার মানে নিজেই খুলে যায়। প্রথম অংশ একটা বোঝার নাম বলে: নিন্দা আর অস্বীকারের কথা, যা জবাব দিলেও থামে না। দ্বিতীয় অংশ সেসব কথার কোনো জবাব দেয় না। দেয় যাওয়ার একটা জায়গা, দিনে দুবার, দিনের আলোর দুই কিনারে। সা'দীর কথাটা এখানে ঠিক খাপ খায়: ওদের ছেড়ে রবকে নিয়ে ব্যস্ত থাকুন। এখানে তাসবীহ ধৈর্য থেকে পালানোর পথ নয়। ধৈর্যের রসদ আসে এখান থেকেই।"
          },
          {
            "en": "The practice is close at hand. Guard Fajr before the sun rises and 'Asr before it sets, and let neither be the first thing a hard day pushes aside. Keep a few words of praise at morning and evening, without waiting to feel calm first. When someone's words follow you through the day, bring them to these two appointments instead of rehearsing replies. 50:42, a few verses on, speaks of the Day they will hear the blast in truth; until then, what they say is borne, and the Lord is praised.",
            "bn": "কাজটা হাতের নাগালেই। সূর্য ওঠার আগে ফজর আর ডোবার আগে আসর আগলে রাখুন। কঠিন দিনে যেন এ দুটিই সবার আগে বাদ না পড়ে। সকাল-সন্ধ্যায় প্রশংসার কয়েকটি কথা নিয়ম করে বলুন, মন শান্ত হওয়ার অপেক্ষা না করেই। কারও কথা যদি সারাদিন পিছু নেয়, মনে মনে জবাব সাজানোর বদলে সেগুলো নিয়ে যান এই দুই সাক্ষাতের সময়ে। কয়েক আয়াত পরে ৫০:৪২ বলে সেই দিনের কথা, যেদিন তারা সত্যিই এক বিকট ধ্বনি শুনবে। ততদিন ওদের কথা সয়ে যাওয়া, আর রবের প্রশংসা করে যাওয়া।"
          }
        ]
      }
    ]
  },
  "50:40": {
    "sections": [
      {
        "h": {
          "en": "Patience Carried Into Night",
          "bn": "রাত অবধি গড়ানো ধৈর্য"
        },
        "p": [
          {
            "en": "Wa mina l-layli fa-sabbihhu wa adbara s-sujud: and in part of the night glorify Him, and after the prostrations. The verse is five Arabic words, and cannot be read without the verse before it. In 50:39 the Prophet ﷺ is told to be patient over what they say, and to glorify with the praise of his Lord before the rising of the sun and before its setting. Ibn Kathir reads that command as addressed to him about those who denied him: bear with them, and turn away from them in a good way.",
            "bn": "ওয়া মিনাল লাইলি ফাসাব্বিহহু ওয়া আদবারাস সুজূদ: আর রাতের একাংশে তাঁর তাসবীহ করো, আর সিজদাগুলোর পরেও। আরবিতে আয়াতটি মাত্র পাঁচ শব্দের। আগের আয়াত বাদ দিয়ে একে পড়াই যায় না। ৫০:৩৯ আয়াতে নবী ﷺ-কে বলা হয়েছে, ওরা যা বলে তাতে ধৈর্য ধরো, আর সূর্য ওঠার আগে ও ডোবার আগে রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করো। ইবন কাসীরের ব্যাখ্যায় এ হুকুম তাঁকে দেওয়া হয়েছে তাঁকে অস্বীকারকারীদের প্রসঙ্গে। অর্থাৎ ওদের কথা সয়ে যাও, আর সুন্দরভাবে ওদের এড়িয়ে চলো।"
          },
          {
            "en": "So 50:40 completes a small timetable. The neighbouring verse named the two edges of the day; this one adds the night, and the moments behind the prayer itself. Al-Muyassar reads the two verses as a single instruction: be patient, O Messenger, over what the deniers say, for Allah is watching them; pray the dawn prayer before sunrise and the afternoon prayer before sunset; pray in the night; and glorify your Lord with praise after the prayers. As-Sa'di gives the reason in a line: remembering Allah consoles the soul, keeps it company, and makes patience easy to bear.",
            "bn": "তাই ৫০:৪০ আয়াত একটা ছোট্ট সময়সূচি পূর্ণ করে। পাশের আয়াত দিনের দুই প্রান্তের কথা বলেছে। এ আয়াত তার সঙ্গে যোগ করে রাত, আর নামাজের ঠিক পরের মুহূর্তগুলো। মুয়াসসার দুই আয়াতকে একটানা এক নির্দেশ হিসেবে পড়ে। হে রাসূল, মিথ্যা প্রতিপন্নকারীরা যা বলে তাতে ধৈর্য ধরুন, আল্লাহ তাদের উপর নজর রাখছেন। সূর্য ওঠার আগে ফজরের নামাজ আর ডোবার আগে আসরের নামাজ পড়ুন। রাতে নামাজ পড়ুন। আর নামাজগুলোর পরে প্রশংসাসহ রবের তাসবীহ করুন। সা'দী কারণটা বলেন এক লাইনে: আল্লাহর জিকির মনকে সান্ত্বনা দেয়, তার সঙ্গী হয়, আর ধৈর্যকে সহজ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Hours of the Night",
          "bn": "রাতের কোন প্রহর"
        },
        "p": [
          {
            "en": "Ibn Kathir explains fa-sabbihhu as fa-salli lahu: pray to Him. He sets beside it 17:79, and in part of the night keep vigil with it as an extra for you; perhaps your Lord will raise you to a praised station. For him, then, the night glorification is prayer, and the verse he pairs it with is the verse of tahajjud. Al-Baghawi begins elsewhere. He says the phrase means the Maghrib and 'Isha prayers, and then reports Mujahid: of the night means the night prayer, at whatever hour it is prayed.",
            "bn": "ইবন কাসীর ফাসাব্বিহহু-র ব্যাখ্যা দেন ফাসাল্লি লাহু দিয়ে, অর্থাৎ তাঁর জন্য নামাজ পড়ো। পাশে তিনি রাখেন ১৭:৭৯ আয়াত: আর রাতের একাংশে তা দিয়ে তাহাজ্জুদ পড়ো, এটা তোমার জন্য অতিরিক্ত। আশা করা যায় তোমার রব তোমাকে প্রশংসিত স্থানে পৌঁছে দেবেন। তাঁর কাছে তাই রাতের তাসবীহ মানে নামাজ, আর যে আয়াতের সঙ্গে তিনি একে মেলান সেটি তাহাজ্জুদের আয়াত। বাগাভী শুরু করেন অন্য জায়গা থেকে। তাঁর মতে এখানে মাগরিব ও ইশার নামাজ বোঝানো হয়েছে। তারপর তিনি মুজাহিদের মত আনেন: রাতের একাংশ মানে রাতের নামাজ, যে প্রহরেই পড়া হোক।"
          },
          {
            "en": "At-Tabari says openly that the people of interpretation disagreed. Ibn Zayd said it was al-'atama, the late evening prayer. Mujahid said: of the whole night. At-Tabari judges Mujahid's word nearer the truth, because Allah did not limit the command to a particular hour, so it covers all the night's hours. On that footing, he adds, the verse looks more like a command to pray Maghrib and 'Isha, since both are prayed at night, than a command to pray al-'atama alone.",
            "bn": "তাবারী খোলাখুলি বলেন, তাফসীরকারদের মধ্যে এ নিয়ে মতভেদ হয়েছে। ইবন যায়দ বলেছেন, এটা আতামা, অর্থাৎ রাতের ইশার নামাজ। মুজাহিদ বলেছেন: গোটা রাতের যে কোনো সময়। তাবারীর বিচারে মুজাহিদের কথাই সত্যের বেশি কাছে। কারণ আল্লাহ রাতের কোনো নির্দিষ্ট প্রহর বেঁধে দেননি, তাই হুকুমটা রাতের সব প্রহরেই খাটে। এর ভিত্তিতে তিনি যোগ করেন, আয়াতটি শুধু আতামার নামাজের হুকুম হওয়ার চেয়ে মাগরিব ও ইশা দুটোরই হুকুম হওয়ার সঙ্গে বেশি মেলে, কেননা দুটোই রাতে পড়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi's Four Sayings",
          "bn": "কুরতুবীর চারটি উক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi first glosses the night glorification as the two evening prayers, Maghrib and 'Isha, then lists four sayings on the whole phrase. It is glorifying Allah in the night, said Abu al-Ahwas. It is the prayer of the whole night, said Mujahid. It is the two rak'as of Fajr, said Ibn Abbas (RA). It is the last 'Isha, said Ibn Zayd. The range is wide: spoken tasbih, voluntary prayer through the night, an obligatory evening prayer, and the sunnah before dawn.",
            "bn": "কুরতুবী প্রথমে রাতের তাসবীহর অর্থ করেন সন্ধ্যা ও রাতের দুই নামাজ, মাগরিব আর ইশা। তারপর পুরো বাক্যাংশ একসঙ্গে ধরে চারটি উক্তি উল্লেখ করেন। আবুল আহওয়াস বলেছেন, এটা রাতে আল্লাহর তাসবীহ পাঠ। মুজাহিদ বলেছেন, এটা সারা রাতের নামাজ। ইবন আব্বাস (রাঃ) বলেছেন, এটা ফজরের দুই রাকাত। ইবন যায়দ বলেছেন, এটা শেষ ইশা। মতগুলোর পরিসর তাই অনেক বড়। মুখে পড়া তাসবীহ, রাতভর নফল নামাজ, রাতের একটি ফরজ নামাজ, আবার ফজরের আগের সুন্নতও।"
          },
          {
            "en": "He then cites Ibn al-'Arabi on what supports each. Whoever says it is tasbih in the night is backed, Ibn al-'Arabi says, by a narration he calls sahih about the words said on waking in the night; it is not quoted here. Whoever says it is prayer by night notes that prayer is called tasbih because of the tasbih inside it, as the mid-morning prayer is called subhat ad-duha. And whoever says Fajr or 'Isha does so because both belong to the night's prayers, 'Isha the more clearly.",
            "bn": "এরপর তিনি ইবনুল আরাবীর কথা আনেন, কোন মতের পক্ষে কী আছে। যাঁরা বলেন এটা রাতের তাসবীহ, ইবনুল আরাবীর মতে তাঁদের পক্ষে আছে রাতে ঘুম ভাঙার সময়ের দোয়া নিয়ে একটি বর্ণনা, যাকে তিনি সহীহ বলেন। সেটি এখানে উদ্ধৃত করা হয়নি। যাঁরা বলেন এটা রাতের নামাজ, তাঁরা দেখান যে নামাজের ভেতরে তাসবীহ থাকে বলেই নামাজকে তাসবীহ বলা হয়। যেমন চাশতের নামাজকে বলা হয় সুবহাতুদ দুহা। আর যাঁরা ফজর বা ইশার কথা বলেন, তাঁদের যুক্তি হলো দুটোই রাতের নামাজের অন্তর্ভুক্ত, তবে ইশার বেলায় তা বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Backs of Prayer",
          "bn": "নামাজের পিঠে পিঠে"
        },
        "p": [
          {
            "en": "Then wa adbara s-sujud. At-Tabari glosses it: glorify with the praise of your Lord after the prostrations of your prayer. Sujud here stands for the prayer, and Ma'arif al-Qur'an reports Mujahid taking it to mean the five obligatory prayers. What the glorifying behind them consists of is the verse's second disagreement, and at-Tabari sets it out in three groups. The first says it is a prayer, namely the two rak'as prayed after Maghrib.",
            "bn": "তারপর ওয়া আদবারাস সুজূদ। তাবারী এর অর্থ করেন: তোমার নামাজের সিজদাগুলোর পরে রবের প্রশংসাসহ তাসবীহ করো। সুজূদ বা সিজদা এখানে নামাজের প্রতীক। মাআরিফুল কুরআন জানায়, মুজাহিদ এখানে পাঁচ ওয়াক্তের ফরজ নামাজ বুঝেছেন। সেই নামাজগুলোর পরের তাসবীহ আসলে কী, তা নিয়েই এ আয়াতের দ্বিতীয় মতভেদ। তাবারী মতগুলো সাজিয়েছেন তিনটি দলে। প্রথম দলের মতে এটা একটা নামাজ, অর্থাৎ মাগরিবের পরের দুই রাকাত।"
          },
          {
            "en": "Ibn Kathir reports it from Umar, Ali and his son al-Hasan, Ibn Abbas, Abu Hurayrah and Abu Umamah (RA), and as the saying of Mujahid, Ikrimah, ash-Sha'bi, an-Nakha'i, al-Hasan al-Basri and Qatadah. Al-Qurtubi adds al-Awza'i and az-Zuhri. At-Tabari gives chain after chain from Ali (RA), and reports that al-Awza'i, asked about the two rak'as after Maghrib, answered that they are in the Book of Allah and recited this verse. Al-Baghawi calls it the view of most of the commentators.",
            "bn": "ইবন কাসীর এটা বর্ণনা করেন উমর, আলী ও তাঁর ছেলে হাসান, ইবন আব্বাস, আবু হুরায়রা আর আবু উমামা (রাঃ) থেকে। মুজাহিদ, ইকরিমা, শা'বী, নাখঈ, হাসান বসরী ও কাতাদারও এই মত। কুরতুবী এর সঙ্গে যোগ করেন আওযাঈ আর যুহরীর নাম। তাবারী আলী (রাঃ) থেকে একের পর এক সনদ আনেন। তিনি এটাও বর্ণনা করেন যে আওযাঈকে মাগরিবের পরের দুই রাকাত সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, এ দুটো আল্লাহর কিতাবে আছে, তারপর এ আয়াত পড়ে শোনান। বাগাভী বলেন, অধিকাংশ তাফসীরকারের মত এটাই।"
          },
          {
            "en": "The second group says it is tasbih in words after the obligatory prayers, not a prayer after them. At-Tabari reports this from Ibn Abbas through Mujahid: it is the tasbih after the prayer, after all the prayers. Al-Baghawi reports it from Mujahid as tasbih with the tongue after the obligatory prayers, and al-Qurtubi from Abu al-Ahwas. The third group, from Ibn Zayd, says it is the voluntary prayers after the obligatory ones; al-Qurtubi's report of him adds two rak'as after each. Al-Qurtubi also records from Ibn Abbas that it is the witr.",
            "bn": "দ্বিতীয় দলের মতে এটা ফরজ নামাজের পরে মুখে পড়া তাসবীহ, পরে আলাদা কোনো নামাজ নয়। তাবারী এটা বর্ণনা করেন মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) থেকে: এটা নামাজের পরের তাসবীহ, সব নামাজের পরে। বাগাভী মুজাহিদ থেকে আনেন, ফরজ নামাজগুলোর পরে জিহ্বা দিয়ে তাসবীহ। কুরতুবী একই কথা আনেন আবুল আহওয়াস থেকে। তৃতীয় দলের মত ইবন যায়দের: এটা ফরজের পরের নফল নামাজ। কুরতুবীর বর্ণনায় তাঁর কথায় যোগ আছে, প্রতিটি ফরজের পরে দুই রাকাত। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি মতও লিখে রাখেন, এটা বিতরের নামাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name, Two Answers",
          "bn": "একই নাম, দুই জবাব"
        },
        "p": [
          {
            "en": "Ibn Abbas (RA) appears on both sides: at-Tabari has him through 'Ikrimah, and al-Qurtubi and al-Baghawi through al-'Awfi, saying it is the two rak'as after Maghrib, while at-Tabari also has him through Mujahid saying it is tasbih. Mujahid too is on both sides, reported by at-Tabari as saying two rak'as after Maghrib, and by al-Baghawi and Ma'arif al-Qur'an as meaning the tasbih after prayers. The reports were handed on as they came, and this article keeps them so, without deciding between them.",
            "bn": "ইবন আব্বাস (রাঃ)-কে পাওয়া যায় দুই দিকেই। তাবারী ইকরিমার সূত্রে, আর কুরতুবী ও বাগাভী আওফীর সূত্রে তাঁর মুখে আনেন যে এটা মাগরিবের পরের দুই রাকাত। আবার তাবারীই মুজাহিদের সূত্রে তাঁর মুখে আনেন, এটা তাসবীহ। মুজাহিদও দুই দিকেই আছেন। তাবারী তাঁর মুখে আনেন মাগরিবের পরের দুই রাকাত, আর বাগাভী ও মাআরিফুল কুরআন আনে নামাজের পরের তাসবীহ। বর্ণনাগুলো যেভাবে এসেছে সেভাবেই পৌঁছেছে। কোনটি অগ্রগণ্য, সে রায় না দিয়ে এ লেখাও সেগুলো সেভাবেই রাখছে।"
          },
          {
            "en": "The scholars who weighed the views did not agree either. At-Tabari judges the two rak'as after Maghrib most correct, because the authorities of interpretation agree on it; were it not for that agreement, he says, he would hold Ibn Zayd's view, since Allah did not single out one prayer but spoke of the backs of all of them. Al-Qurtubi cites an-Nahhas making a similar point: the apparent wording indicates Ibn Zayd's view, but following the majority is better, and that view is soundly reported from Ali (RA).",
            "bn": "যাঁরা মতগুলো মেপে দেখেছেন, তাঁরাও একমত হননি। তাবারীর বিচারে মাগরিবের পরের দুই রাকাতের মতই সবচেয়ে সঠিক, কারণ তাফসীরের প্রামাণ্য আলেমরা এতে একমত। তিনি বলেন, এই ঐকমত্য না থাকলে তিনি ইবন যায়দের মত নিতেন। কেননা আল্লাহ কোনো একটি নামাজকে আলাদা করেননি, বরং সব নামাজের পরের কথাই বলেছেন। কুরতুবী নাহহাসের প্রায় একই কথা আনেন। আয়াতের বাহ্যিক শব্দ ইবন যায়দের মতের দিকে ইঙ্গিত করে, তবে অধিকাংশের অনুসরণই উত্তম, আর সেই মত আলী (রাঃ) থেকে সহীহভাবে বর্ণিত।"
          },
          {
            "en": "Ibn al-'Arabi, in al-Qurtubi, goes the other way: the tasbih view is the strongest on reflection. Ibn Kathir places that view first and says a hadith in the two Sahihs supports it, then gives the two rak'as after Maghrib as the second view. Al-Qurtubi also records, under the words it is said, that the command was abrogated by the obligatory prayers, so that nothing beyond the five is binding on anyone. The disagreement stands; this article takes no side and gives no ruling.",
            "bn": "কুরতুবীর বইয়ে ইবনুল আরাবী উল্টো দিকে যান। তাঁর মতে চিন্তা করে দেখলে তাসবীহর মতটাই সবচেয়ে মজবুত। ইবন কাসীর এ মতকে রাখেন প্রথমে, আর বলেন বুখারী ও মুসলিমের একটি হাদিস একে সমর্থন করে। তারপর দ্বিতীয় মত হিসেবে আনেন মাগরিবের পরের দুই রাকাত। কুরতুবী 'বলা হয়' কথাটি জুড়ে আরও লিখে রাখেন যে ফরজ নামাজ আসার পর এ হুকুম রহিত হয়ে গেছে, তাই পাঁচ ওয়াক্ত ছাড়া কারও উপর আর কিছু বাধ্যতামূলক নয়। উৎসগুলো মতভেদটা যেখানে রেখেছে, সেখানেই তা থাকছে। এ লেখা কোনো পক্ষ নেয় না, নিজের কোনো ফতোয়াও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Idbar or Adbar",
          "bn": "ইদবার, নাকি আদবার"
        },
        "p": [
          {
            "en": "The readers differ over a single vowel. At-Tabari reports that most readers of the Hijaz and Kufa, apart from Asim and al-Kisa'i, read wa idbara s-sujud with a kasra, the verbal noun of adbara, to turn and depart. Asim, al-Kisa'i and Abu Amr read wa adbara with a fatha, the plural of dubur, the back or end of a thing, and at-Tabari's own choice is the fatha. Al-Qurtubi names Nafi', Ibn Kathir the reader and Hamza for the kasra, and says the fatha was the reading of Ali and Ibn Abbas (RA).",
            "bn": "কারীদের মধ্যে মতভেদ মাত্র একটি স্বরচিহ্ন নিয়ে। তাবারী জানান, হিজায ও কুফার বেশির ভাগ কারী, আসিম ও কিসাঈ বাদে, পড়েছেন ওয়া ইদবারাস সুজূদ, যেরসহ। তখন শব্দটি আদবারা ক্রিয়ার মাসদার। আদবারা মানে মুখ ফিরিয়ে চলে যাওয়া। আসিম, কিসাঈ ও আবু আমর পড়েছেন ওয়া আদবারা, যবরসহ। তখন এটি দুবুর শব্দের বহুবচন, অর্থাৎ কোনো কিছুর পিঠ বা শেষ ভাগ। তাবারী নিজে যবরের পাঠই বেছে নেন। কুরতুবী যেরের পাঠের জন্য নাম করেন নাফি', কারী ইবন কাসীর ও হামযার, আর বলেন যবরের পাঠ ছিল আলী ও ইবন আব্বাস (রাঃ)-এর।"
          },
          {
            "en": "Either way the sense lands close by: at the departing of the prostrations, or at their backs, which is to say when the prayer is over. Al-Qurtubi notes that the Arabs used the word as a time phrase, as in I came to you at the dubur of the prayer. He adds that nobody disputes the kasra at the end of at-Tur, wa idbara n-nujum in 52:49, the fading of the stars' light when the second dawn rises. At-Tabari reports Ibrahim pairing the two phrases with the two rak'as before Subh and the two after Maghrib, and Shu'bah admitting he did not know which was which.",
            "bn": "যেভাবেই পড়া হোক, অর্থ কাছাকাছি থাকে। হয় সিজদাগুলো বিদায় নেওয়ার সময়, নয়তো সেগুলোর পিঠে, মানে নামাজ শেষ হওয়ার পরে। কুরতুবী দেখান, আরবরা শব্দটিকে সময় বোঝাতে ব্যবহার করত, যেমন: আমি নামাজের দুবুরে তোমার কাছে এসেছিলাম। তিনি আরও বলেন, সূরা তূরের শেষে ৫২:৪৯ আয়াতের ওয়া ইদবারান নুজূম যে যেরসহ পড়া হয়, তাতে কোনো মতভেদ নেই। সেখানে অর্থ হলো দ্বিতীয় ফজর উদিত হলে তারাদের আলো নিভে যাওয়া। তাবারী জানান, ইবরাহীম এই দুই বাক্যাংশকে সুবহের নামাজের আগের দুই রাকাত আর মাগরিবের পরের দুই রাকাতের সঙ্গে মিলিয়েছেন। আর শু'বা স্বীকার করেছেন, কোনটা কোনটার সঙ্গে, তা তিনি জানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Poor Complained",
          "bn": "গরিব সাহাবিদের অভিযোগ"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the tasbih reading with a report he places in both Sahihs, from Abu Hurayrah (RA). In al-Bukhari's wording (843), when poor people complained that the wealthy prayed and fasted as they did and had money besides, the Prophet ﷺ said: \"Shall I not tell you a thing upon which if you acted you would catch up with those who have surpassed you? Nobody would overtake you and you would be better than the people amongst whom you live except those who would do the same. Say 'Subhana l-lah', 'Al hamdu li l-lah' and 'Allahu Akbar' thirty three times each after every (compulsory) prayer.\"",
            "bn": "তাসবীহর মতের পক্ষে ইবন কাসীর আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন, যা তাঁর কথায় বুখারী ও মুসলিম দুই গ্রন্থেই আছে। বুখারীর ভাষ্যে (৮৪৩) গরিব লোকেরা এসে অভিযোগ করলেন, ধনীরা আমাদের মতোই নামাজ পড়ে, রোজা রাখে, তার উপর তাদের টাকাপয়সাও আছে। তখন নবী ﷺ বললেন: \"আমি কি তোমাদের এমন একটা কাজ বলে দেব না, যা করলে তোমরা তোমাদের অগ্রগামীদের ধরে ফেলবে? তোমাদের পরে কেউ তোমাদের ছাড়িয়ে যেতে পারবে না, আর যাদের মাঝে তোমরা আছ তাদের মধ্যে তোমরাই হবে সেরা, তবে যে একই কাজ করবে সে ছাড়া। প্রতিটি (ফরজ) নামাজের পরে 'সুবহানাল্লাহ', 'আলহামদু লিল্লাহ' আর 'আল্লাহু আকবার', এই তিনটি বাক্যের প্রতিটি ৩৩ বার করে বলো।\""
          },
          {
            "en": "Al-Bukhari's report closes with the Companions differing over whether the last phrase should be said 34 times, and the Prophet ﷺ telling them to say all three phrases until each reached 33. Muslim's version (595), which Ibn Kathir's own wording follows, ends instead with the wealthy hearing of it and doing the same, and the Prophet ﷺ saying: \"This is Allah's Grace which He gives to whom He wishes.\" Both compilers placed the report in the collections they called Sahih.",
            "bn": "বুখারীর বর্ণনার শেষে আছে, শেষ বাক্যটি ৩৪ বার বলতে হবে কি না, তা নিয়ে সাহাবিদের মধ্যে মতভেদ হয়। নবী ﷺ তখন বলেন, তিনটি বাক্যই এমনভাবে বলো যাতে প্রতিটি ৩৩ বার হয়। মুসলিমের বর্ণনা (৫৯৫), যার শব্দ ইবন কাসীরের উদ্ধৃতির সঙ্গে মেলে, শেষ হয় অন্যভাবে। ধনীরা খবর পেয়ে তারাও একই কাজ শুরু করে, আর নবী ﷺ বলেন: \"এটা আল্লাহর অনুগ্রহ, তিনি যাকে ইচ্ছা দান করেন।\" দুই সংকলকই বর্ণনাটি রেখেছেন নিজেদের সহীহ নামের সংকলনে।"
          },
          {
            "en": "Al-Baghawi and Ma'arif al-Qur'an both bring a second narration from Abu Hurayrah (RA). Muslim records it (597): \"If anyone extols Allah after every prayer thirty-three times, and praises Allah thirty-three times, and declares His Greatness thirty-three times, ninety-nine times in all, and says to complete a hundred: 'There is no god but Allah, having no partner with Him, to Him belongs sovereignty and to Him is praise due, and He is Potent over everything,' his sins will be forgiven even If these are as abundant as the foam of the sea.\"",
            "bn": "বাগাভী ও মাআরিফুল কুরআন দুটোই আবু হুরায়রা (রাঃ)-এর আরেকটি বর্ণনা আনে। মুসলিম তা সংকলন করেছেন (৫৯৭): \"যে ব্যক্তি প্রতিটি নামাজের পরে ৩৩ বার আল্লাহর তাসবীহ করে, ৩৩ বার আল্লাহর প্রশংসা করে আর ৩৩ বার আল্লাহর বড়ত্ব ঘোষণা করে, তিনটি মিলিয়ে মোট ৯৯ বার, আর একশ পূর্ণ করতে বলে: 'আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরীক নেই, রাজত্ব তাঁরই, প্রশংসাও তাঁরই, আর তিনি সব কিছুর উপর ক্ষমতাবান', তার গুনাহ মাফ করে দেওয়া হয়, যদিও তা সমুদ্রের ফেনার মতো অগণিত হয়।\""
          },
          {
            "en": "For the two-rak'a reading, Ibn Kathir cites Ali (RA) through Ahmad, Abu Dawud and an-Nasa'i. Abu Dawud records it (1275): \"The Messenger of Allah (ﷺ) would offer two rak'ahs after every obligatory prayer except the dawn and the 'Asr prayer.\" Ibn Kathir also cites a report from Ibn Abbas (RA) on the same subject. He notes that at-Tirmidhi called it gharib, known only by this route, that its narrator Rishdin ibn Kurayb is weak, and that it may be Ibn Abbas's own words. It is not relied on here.",
            "bn": "দুই রাকাতের মতের পক্ষে ইবন কাসীর আলী (রাঃ)-এর একটি বর্ণনা আনেন আহমাদ, আবু দাউদ ও নাসাঈর সূত্রে। আবু দাউদের ভাষ্য (১২৭৫): \"রাসূলুল্লাহ ﷺ ফজর ও আসর ছাড়া প্রতিটি ফরজ নামাজের পরে দুই রাকাত নামাজ পড়তেন।\" ইবন কাসীর একই বিষয়ে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। সঙ্গে তিনি জানান, তিরমিযী একে গরীব বলেছেন, অর্থাৎ এই একটি সূত্র ছাড়া এটি জানা যায় না। এর বর্ণনাকারী রিশদীন ইবন কুরাইব দুর্বল, আর হয়তো এটা ইবন আব্বাসের নিজের কথা। তাই এখানে এর উপর ভর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise That Bears the Load",
          "bn": "যে প্রশংসা ভার বয়"
        },
        "p": [
          {
            "en": "What reaches a reader, before any ruling, is the shape of the two verses. Patience over what people say comes first, and the cure set beside it is glorification: at the day's two edges, in part of the night, and behind every prostration. Whichever reading is followed, the night and the moment a prayer ends are both named as times that belong to Allah. As-Sa'di's line explains why the command sits next to patience: remembrance consoles the soul, keeps it company, and makes the burden lighter.",
            "bn": "কোনো ফিকহি রায়ের আগে পাঠকের কাছে যা পৌঁছায়, তা হলো দুই আয়াতের গড়ন। আগে আসে মানুষের কথায় ধৈর্যের হুকুম। আর তার পাশে যে ওষুধ রাখা হয়েছে তা তাসবীহ। দিনের দুই প্রান্তে, রাতের একাংশে, আর প্রতিটি সিজদার পরে। যে মতই মানা হোক, রাত আর নামাজ শেষের মুহূর্ত, দুটোকেই আল্লাহর জন্য রাখা সময় হিসেবে নাম ধরে বলা হয়েছে। হুকুমটা কেন ধৈর্যের পাশে বসানো, সা'দীর কথাতেই তার জবাব। জিকির মনকে সান্ত্বনা দেয়, তার সঙ্গী হয়, আর বোঝাটা হালকা করে দেয়।"
          },
          {
            "en": "The practice can begin small. Stay seated after the salam long enough to say the words the hadith teaches, instead of rising at once. Keep some part of the night, even a short one, for prayer or for glorifying your Lord. Which voluntary prayers are meant, and how many rak'as, belongs to the books of fiqh, and the commentators' disagreement is not settled here. The verse asks for something that comes before any of that: that the day's hard words be answered with the praise of the One who hears them all.",
            "bn": "আমলটা শুরু হতে পারে ছোট করে। সালাম ফেরানোর পরেই উঠে না পড়ে, হাদিসে শেখানো বাক্যগুলো পড়ার মতো সময়টুকু বসে থাকুন। রাতের কিছু অংশ, অল্প হলেও, নামাজ বা রবের তাসবীহর জন্য রেখে দিন। কোন নফল নামাজ বোঝানো হয়েছে আর কয় রাকাত, সে আলোচনার জায়গা ফিকহের কিতাব। তাফসীরকারদের মতভেদের মীমাংসাও এখানে করা হচ্ছে না। আয়াতটি এসবের আগের একটা জিনিস চায়। দিনের কঠিন কথাগুলোর জবাব দিন তাঁর প্রশংসা দিয়ে, যিনি সব কথাই শোনেন।"
          }
        ]
      }
    ]
  },
  "50:42": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After the Call",
          "bn": "ডাকের পরের সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Yawma yasma'una as-sayhata bi-l-haqq; dhalika yawmu l-khuruj: the Day they hear the Shout in truth; that is the Day of coming out. The verse has seven Arabic words, split by a pause mark into two sentences. The first says what is heard, and the second names the day. It opens with the same word as 50:41, yawma, on the Day. That verse commanded listening: and listen, on the Day the caller calls from a near place. This one turns from the single caller to the many who hear him.",
            "bn": "ইয়াওমা ইয়াসমাঊনাস সাইহাতা বিল-হাক্ক, যালিকা ইয়াওমুল খুরূজ: যেদিন তারা সত্যিই সেই প্রচণ্ড আওয়াজ শুনবে, সেটাই বের হওয়ার দিন। আরবিতে শব্দ সাতটি। মাঝখানে একটি ওয়াকফের চিহ্ন আয়াতটিকে দুই বাক্যে ভাগ করেছে। প্রথম বাক্য বলে কী শোনা যাবে, দ্বিতীয়টি দিনটির নাম দেয়। আয়াত শুরু হয়েছে ৫০:৪১ আয়াতের শব্দ দিয়েই, ইয়াওমা, যেদিন। সে আয়াতে শোনার আদেশ এসেছিল: কান পেতে শোন, যেদিন ঘোষণাকারী কাছের এক জায়গা থেকে ডাকবে। এ আয়াতে দৃষ্টি সরে যায় একজন ডাকদাতা থেকে অগণিত শ্রোতার দিকে।"
          },
          {
            "en": "The Muyassar reads the two verses as one sentence: listen, O Messenger, on the Day the angel calls by blowing into the horn from a near place, the Day they hear the shout of resurrection in truth. Who the caller is and where he stands is the business of 50:41. Ma'arif al-Qur'an relays there, through Mazhari, a report from Ibn 'Asakir that names him and his place, with a saying of 'Ikrima and a view it cites from al-Qurtubi. None is graded in the texts consulted, and this article builds nothing on them.",
            "bn": "মুয়াসসার দুই আয়াতকে এক বাক্যে পড়ে: হে রাসূল, শুনুন, যেদিন ফেরেশতা কাছের এক জায়গা থেকে শিঙ্গায় ফুঁ দিয়ে ডাকবে, যেদিন তারা সত্যিই পুনরুত্থানের আওয়াজ শুনবে। ডাকদাতা কে, কোথায় দাঁড়াবেন, সে আলোচনা ৫০:৪১ আয়াতের। মাআরিফুল কুরআন সেখানে মাযহারীর মাধ্যমে ইবন আসাকিরের একটি বর্ণনা আনে, যাতে তাঁর নাম ও জায়গার কথা আছে। সঙ্গে আছে ইকরিমার একটি উক্তি, আর কুরতুবীর বরাতে আরেকটি মত। যেসব লেখা দেখা হয়েছে, তার কোনোটিতে এগুলোর মান বলা নেই। তাই এ লেখা এগুলোর উপর কিছুই দাঁড় করায় না।"
          },
          {
            "en": "So the movement across the two verses runs from one voice to every ear. The Prophet ﷺ is told to listen now, while listening is still an act he performs. On that Day everyone listens, and no one has to be told. The difference between those two kinds of hearing, the one chosen and the one that simply happens, runs under this whole verse, and the article returns to it at the end.",
            "bn": "দুই আয়াত মিলে গতিটা তাই একটি কণ্ঠ থেকে সব কানের দিকে। নবী ﷺ-কে বলা হচ্ছে এখনই শুনতে, যখন শোনা এখনো নিজের করা একটি কাজ। সেদিন সবাই শুনবে, কাউকে বলে দিতে হবে না। এ দুই রকম শোনার ফারাক, একটি বেছে নেওয়া আর অন্যটি নিজে থেকেই ঘটে যাওয়া, পুরো আয়াতের নিচ দিয়ে বয়ে চলেছে। লেখার শেষে আবার সে কথায় ফিরব।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Shout",
          "bn": "আওয়াজটির পরিচয়"
        },
        "p": [
          {
            "en": "The English translation printed with the verse gives as-sayha as the blast [of the Horn], and the Bengali as a terrible sound. The commentators agree on what this sound is, though each words it a little differently. Ibn Kathir says it means an-nafkha fi s-sur, the blowing in the Horn. At-Tabari calls it sayhat al-ba'th mina l-qubur, the shout of raising from the graves. Al-Qurtubi and the Muyassar both say sayhat al-ba'th, the shout of resurrection.",
            "bn": "আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে আস-সাইহা হলো শিঙ্গার প্রচণ্ড ধ্বনি, আর বাংলা অনুবাদে এক ভয়ংকর ধ্বনি। এ আওয়াজ আসলে কী, সে ব্যাপারে তাফসীরকারেরা একমত, যদিও প্রত্যেকের ভাষা একটু আলাদা। ইবন কাসীর বলেন, এর মানে আন-নাফখা ফিস সূর, শিঙ্গায় ফুঁ। তাবারী বলেন সাইহাতুল বা'স মিনাল কুবূর, কবর থেকে উঠিয়ে আনার আওয়াজ। কুরতুবী আর মুয়াসসার দুজনেই বলেন সাইহাতুল বা'স, পুনরুত্থানের আওয়াজ।"
          },
          {
            "en": "Al-Baghawi adds one word: wa-hiya as-sayha al-akhira, and it is the last shout. As-Sa'di describes how it lands rather than what it is: al-muz'ija al-mahula, alarming and terrifying. Which blowing of the Horn is meant was taken up in the article on 50:20, where the Muyassar, al-Qurtubi and al-Baghawi tie that blowing to the raising of the dead. The readings on this verse point the same way, with at-Tabari's from the graves and al-Baghawi's last, so that discussion is not repeated here.",
            "bn": "বাগাভী একটি শব্দ যোগ করেন: ওয়া হিয়াস সাইহাতুল আখীরা, এটি শেষ আওয়াজ। সা'দী বলেন আওয়াজটি কেমন লাগবে, কী তা নয়: আল-মুযইজা আল-মাহূলা, অস্থির করে দেওয়া, আতঙ্কে ভরা। শিঙ্গার কোন ফুঁ এখানে উদ্দেশ্য, সে আলোচনা ৫০:২০ আয়াতের লেখায় হয়ে গেছে। সেখানে মুয়াসসার, কুরতুবী ও বাগাভী ফুঁটিকে মৃতদের উঠিয়ে আনার সঙ্গে যুক্ত করেছেন। এ আয়াতের ব্যাখ্যাগুলোও একই দিকে ইশারা করে। তাবারী বলেন কবর থেকে, বাগাভী বলেন শেষ। তাই সে আলোচনা এখানে আর ফিরিয়ে আনা হলো না।"
          },
          {
            "en": "On this verse the commentators name the shout's purpose, which is raising, its place in the order, which is last, and its effect on whoever hears it, which is alarm. What it says, if it says anything, is given only in reports attached to 50:41 and to other verses, and those are left aside. The verse tells the listener that the sound will be heard, that it carries the truth, and what follows it.",
            "bn": "এ আয়াতে তাফসীরকারেরা আওয়াজটির তিনটি দিক বলেন। উদ্দেশ্য: মৃতদের উঠিয়ে আনা। ক্রমে তার জায়গা: সবার শেষে। শ্রোতার উপর প্রভাব: আতঙ্ক। আওয়াজটি কোনো কথা বলবে কি না, বললে কী বলবে, তা এসেছে কেবল ৫০:৪১ ও অন্যান্য আয়াতের সঙ্গে যুক্ত বর্ণনায়। সেগুলো এখানে সরিয়ে রাখা হলো। আয়াত শ্রোতাকে জানায়, আওয়াজটি শোনা যাবে, তা সত্য বয়ে আনবে, আর তারপর কী ঘটবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Creature Within Earshot",
          "bn": "কোনো সৃষ্টিই বাদ যাবে না"
        },
        "p": [
          {
            "en": "Yasma'una: they hear. Who are they? The nearest they in the passage are the people of 50:39, whose words the Prophet ﷺ is told to bear with patience, and the same pronoun returns in 50:45: We know best what they say. At-Tabari does not keep it to them. His paraphrase reads yawma yasma'u l-khala'iq, the Day the creatures hear. As-Sa'di says it outright: kullu l-khala'iq, all creatures, hear that shout. The Muyassar and Ibn Kathir leave the pronoun as the verse has it.",
            "bn": "ইয়াসমাঊন: তারা শুনবে। তারা কারা? এই অংশে সবচেয়ে কাছের তারা হলো ৫০:৩৯ আয়াতের লোকেরা, যাদের কথায় নবী ﷺ-কে ধৈর্য ধরতে বলা হয়েছে। একই সর্বনাম আবার আসে ৫০:৪৫ আয়াতে: তারা যা বলে, আমি তা ভালো করেই জানি। তাবারী সর্বনামটিকে তাদের মধ্যে আটকে রাখেন না। তাঁর ব্যাখ্যা: ইয়াওমা ইয়াসমাউল খালাইক, যেদিন সৃষ্টিকুল শুনবে। সা'দী সরাসরি বলেন: কুল্লুল খালাইক, সব সৃষ্টি সে আওয়াজ শুনবে। মুয়াসসার ও ইবন কাসীর সর্বনামটি আয়াতের মতোই রেখে দেন।"
          },
          {
            "en": "On their reading the hearing has no exceptions. Whoever called the return distant in 50:3 hears it, and so does whoever waited for it all his life. The verb asks nothing of the hearer, neither attention, nor intention, nor a heart that is present. On that Day hearing is simply what happens to everyone. This point is the article's own, drawn from setting the verse beside the others in the passage, and the last section takes it up again.",
            "bn": "তাঁদের ব্যাখ্যায় এ শোনার কোনো ব্যতিক্রম নেই। ৫০:৩ আয়াতে যে ফিরে আসাকে বহু দূরের কথা বলেছিল, সেও শুনবে। আর যে সারা জীবন এর অপেক্ষায় ছিল, সেও শুনবে। ক্রিয়াটি শ্রোতার কাছে কিছুই চায় না। মনোযোগ না, নিয়ত না, হাজির দিলও না। সেদিন শোনাটা সবার সঙ্গে এমনিই ঘটে যাবে। কথাটা এ লেখার নিজের, এই অংশের অন্য আয়াতগুলোর পাশে আয়াতটিকে রেখে পাওয়া। শেষ অংশে আবার এর কাছে ফিরব।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Confirmed, or a Summons",
          "bn": "সত্যের প্রমাণ, নাকি তলব"
        },
        "p": [
          {
            "en": "Bi-l-haqq, in truth or with the truth, is read in three ways in the texts consulted. Ibn Kathir says the blowing comes bi-l-haqqi lladhi kana aktharuhum fihi yamtarun, with the truth about which most of them used to argue in doubt. The abridged English edition renders it the truth that most of them discounted and denied. On his reading the haqq is a content: the raising itself, which they disputed, now arriving as a fact no one can dispute.",
            "bn": "বিল-হাক্ক, সত্যিই বা সত্য নিয়ে। যেসব লেখা দেখা হয়েছে, তাতে এর তিনটি পাঠ আছে। ইবন কাসীর বলেন, শিঙ্গার ফুঁ আসবে বিল-হাক্কিল্লাযী কানা আকসারুহুম ফীহি ইয়ামতারূন, সেই সত্য নিয়ে, যা নিয়ে তাদের বেশিরভাগ সন্দেহে তর্ক করত। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: যে সত্যকে তাদের বেশিরভাগ উড়িয়ে দিয়েছিল আর অস্বীকার করেছিল। তাঁর পাঠে হাক্ক একটি বিষয়বস্তু। পুনরুত্থান নিজেই, যা নিয়ে তারা বিতর্ক করত, এবার এমন বাস্তব হয়ে আসছে, যা নিয়ে আর কেউ বিতর্ক করতে পারবে না।"
          },
          {
            "en": "The Muyassar and as-Sa'di share one phrase: bi-l-haqqi lladhi la shakka fihi wa-la mtira', with the truth in which there is no doubt and no wavering. They use the root Ibn Kathir uses, m-r-y, but turn it around. He speaks of people who doubted; they speak of a truth that leaves no room for doubt. At-Tabari reads the words differently again: bi-l-haqq, ya'ni bi-l-amri bi-l-ijabati lillahi ila mawqifi l-hisab, meaning with the command to answer Allah and come to the place of reckoning.",
            "bn": "মুয়াসসার ও সা'দীর ভাষা একই: বিল-হাক্কিল্লাযী লা শাক্কা ফীহি ওয়া লামতিরা, এমন সত্য নিয়ে, যাতে কোনো সন্দেহ নেই, কোনো দোদুল্যমানতাও নেই। ইবন কাসীর যে ধাতু ব্যবহার করেছেন, ম-র-ই, তাঁরাও সেটিই ব্যবহার করেন, তবে উল্টো দিক থেকে। ইবন কাসীর বলেন সন্দেহকারী মানুষের কথা। তাঁরা বলেন এমন সত্যের কথা, যেখানে সন্দেহের জায়গাই নেই। তাবারী আবার অন্যভাবে পড়েন: বিল-হাক্ক, ইয়া'নী বিল-আমরি বিল-ইজাবাতি লিল্লাহি ইলা মাওকিফিল হিসাব। অর্থাৎ আল্লাহর ডাকে সাড়া দিয়ে হিসাবের জায়গায় হাজির হওয়ার আদেশ নিয়ে।"
          },
          {
            "en": "So for Ibn Kathir, the Muyassar and as-Sa'di, the haqq is what the shout confirms; for at-Tabari it is what the shout commands. None of the texts sets one reading against the other, and they need not cancel out, but they are different readings and the article keeps both without choosing. One caution belongs here. Ibn Kathir's most of them are people who denied the raising. The verse describes what it describes, and it licenses nothing against any living person or community.",
            "bn": "তাহলে ইবন কাসীর, মুয়াসসার ও সা'দীর কাছে হাক্ক হলো সেই সত্য, যা আওয়াজটি প্রমাণ করে দেয়। আর তাবারীর কাছে তা আওয়াজটির দেওয়া আদেশ। কোনো লেখাই এক পাঠকে অন্য পাঠের বিপরীতে দাঁড় করায়নি। দুটি একে অন্যকে বাতিলও করে না। তবু পাঠ দুটি আলাদা, আর এ লেখা কোনোটিকে বেছে না নিয়ে দুটিই রাখে। একটি সতর্কতা এখানে দরকার। ইবন কাসীরের তাদের বেশিরভাগ বলতে বোঝায় পুনরুত্থান অস্বীকারকারীদের। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bi-l-Haqq Three Times in Qaf",
          "bn": "সূরা কাফে তিনবার বিল-হাক্ক"
        },
        "p": [
          {
            "en": "The phrase bi-l-haqq occurs three times in Surah Qaf. In 50:5 they denied the truth, kadhdhabu bi-l-haqqi, when it came to them, and so they are in a confused state. In 50:19 the stupor of death comes bi-l-haqq. Here the Shout is heard bi-l-haqq. Read in order, the truth is first offered and refused, then arrives at each person's death, then is heard by everyone at once. This line is the article's own reading of the surah's text; none of the commentaries consulted draws it.",
            "bn": "সূরা কাফে বিল-হাক্ক কথাটি এসেছে তিনবার। ৫০:৫ আয়াতে: তাদের কাছে সত্য আসার পর তারা তা অস্বীকার করল, কাযযাবূ বিল-হাক্ক, ফলে তারা এক বিভ্রান্ত অবস্থায় পড়ে আছে। ৫০:১৯ আয়াতে মৃত্যুর ঘোর আসে বিল-হাক্ক। আর এখানে প্রচণ্ড আওয়াজটি শোনা যায় বিল-হাক্ক। ক্রম ধরে পড়লে দেখা যায়, সত্য প্রথমে সামনে আনা হয় আর ফিরিয়ে দেওয়া হয়। তারপর তা প্রত্যেকের মৃত্যুর সময় এসে হাজির হয়। শেষে সবাই একসঙ্গে তা শোনে। এ ধারা সূরার ভাষা থেকে এ লেখার নিজের পাঠ। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এ কথা বলেনি।"
          },
          {
            "en": "Ibn Kathir's gloss fits that line without saying so. The truth most of them doubted, in his wording, is the truth the surah's opening records them refusing, when the disbelievers called a warner from among themselves a strange thing (50:2) and the return distant (50:3). The article on 50:44 sets that distant return beside the easy gathering. The point here is narrower: what was refused as a claim comes back as a sound, and a sound cannot be argued with.",
            "bn": "ইবন কাসীরের ব্যাখ্যা এ ধারার সঙ্গে মিলে যায়, যদিও তিনি নিজে তা বলেননি। তাঁর ভাষায় যে সত্য নিয়ে তাদের বেশিরভাগ সন্দেহ করত, সূরার শুরুতেই তাদের সে সত্য ফিরিয়ে দেওয়ার কথা আছে। ৫০:২ আয়াতে কাফিররা নিজেদের মধ্য থেকে আসা সতর্ককারীকে বলেছিল আজব ব্যাপার। ৫০:৩ আয়াতে ফিরে আসাকে বলেছিল বহু দূরের কথা। ৫০:৪৪ আয়াতের লেখা সেই দূরের ফেরাকে সহজ সমাবেশের পাশে রেখেছে। এখানকার কথাটা আরও ছোট। যে সত্যকে দাবি বলে ফিরিয়ে দেওয়া হয়েছিল, তা ফিরে আসে আওয়াজ হয়ে। আর আওয়াজের সঙ্গে তর্ক চলে না।"
          },
          {
            "en": "The exact words as-sayhatu bi-l-haqq occur in one other place in the Qur'an, 23:41: so the Shout seized them in truth, and We made them as stubble. There the words end one people; here they raise all people. Other verses also name the Shout that seized earlier peoples, such as 11:67 and 15:83. These are the Qur'an's accounts of what befell those it names, the comparison is this article's own, and neither licenses anything against any living person or community.",
            "bn": "আস-সাইহাতু বিল-হাক্ক, হুবহু এই শব্দগুলো কুরআনে আর মাত্র একটি জায়গায় আছে, ২৩:৪১ আয়াতে: অতঃপর সত্যিই এক প্রচণ্ড আওয়াজ তাদের পাকড়াও করল, আর আমি তাদের খড়কুটোর মতো করে দিলাম। সেখানে এ শব্দগুলো এক জাতিকে শেষ করে দেয়। এখানে তা সব মানুষকে উঠিয়ে আনে। আরও কিছু আয়াতে আগের জাতিদের পাকড়াও করা আওয়াজের কথা আছে, যেমন ১১:৬৭ ও ১৫:৮৩। এগুলো কুরআনের বিবরণ, যাদের নাম সে নিয়েছে তাদের কী হয়েছিল তার বিবরণ। তুলনাটা এ লেখার নিজের। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এর কোনোটিই কোনো অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of the Graves, Toward Reckoning",
          "bn": "কবর থেকে বেরিয়ে হিসাবের পথে"
        },
        "p": [
          {
            "en": "Dhalika yawmu l-khuruj: that is the Day of coming out. Every commentary consulted says from where. Ibn Kathir: mina l-ajdath, from the tombs. At-Tabari: yawmu khuruji ahli l-qubur min quburihim, the Day the people of the graves come out of their graves, and the Muyassar repeats his words exactly. Al-Baghawi and as-Sa'di say mina l-qubur, from the graves. The day takes its name from one movement, made by everyone who has ever been buried.",
            "bn": "যালিকা ইয়াওমুল খুরূজ: সেটাই বের হওয়ার দিন। কোথা থেকে বের হওয়া, যেসব তাফসীর দেখা হয়েছে তার প্রতিটি তা বলে দেয়। ইবন কাসীর: মিনাল আজদাস, সমাধি থেকে। তাবারী: ইয়াওমু খুরূজি আহলিল কুবূরি মিন কুবূরিহিম, যেদিন কবরবাসীরা নিজেদের কবর থেকে বের হবে। মুয়াসসার হুবহু তাঁর কথাই বলে। বাগাভী ও সা'দী বলেন মিনাল কুবূর, কবর থেকে। দিনটির নাম এসেছে একটিমাত্র গতি থেকে, যা করবে কবরে রাখা প্রতিটি মানুষ।"
          },
          {
            "en": "Al-Qurtubi gives that plain sense too, the Day of coming out of the graves, but first adds a sentence: wa-ma'na l-khuruji l-ijtima'u ila l-hisab, and the meaning of the coming out is the gathering to the reckoning. On his reading the word looks past the moment of leaving the ground to where people are headed. As-Sa'di adds a different note: the coming out is alladhi nfarada bihi l-qadiru 'ala kulli shay', a work that He who has power over everything does alone. Neither addition contradicts the others.",
            "bn": "কুরতুবীও সহজ অর্থটা দেন, কবর থেকে বের হওয়ার দিন। তবে তার আগে একটি বাক্য যোগ করেন: ওয়া মা'নাল খুরূজিল ইজতিমাউ ইলাল হিসাব, বের হওয়ার মানে হিসাবের জন্য একত্র হওয়া। তাঁর পাঠে শব্দটি মাটি ছেড়ে ওঠার মুহূর্ত পেরিয়ে দেখে, মানুষ কোথায় যাচ্ছে। সা'দী যোগ করেন অন্য একটি দিক: এই বের করে আনা এমন কাজ, আল্লাযী ইনফারাদা বিহিল কাদিরু আলা কুল্লি শাই, যা সর্বশক্তিমান একাই করেন। দুটি সংযোজনের কোনোটিই অন্যদের কথার বিরোধী নয়।"
          },
          {
            "en": "As-Sa'di's phrase leans on what comes next. Verse 50:43 says it is We who give life and cause death, and to Us is the destination, and 50:44 calls the gathering easy for Us; both have their own discussion. The surah prepared the word earlier too: in 50:11 rain revives a dead land, and kadhalika l-khuruj, thus is the coming out. The article on 50:44 traced that thread, and 50:34's article set this day beside the two other days Qaf names.",
            "bn": "সা'দীর কথা ভর দেয় পরের আয়াতগুলোর উপর। ৫০:৪৩ আয়াত বলে, আমিই জীবন দিই, আমিই মৃত্যু দিই, আর আমার কাছেই ফিরে আসা। ৫০:৪৪ আয়াত এই সমাবেশকে বলে আমার জন্য সহজ। দুটিরই আলাদা আলোচনা আছে। সূরা এ শব্দের জন্য আগেই জমি তৈরি করেছে। ৫০:১১ আয়াতে বৃষ্টি মৃত জমিকে জীবিত করে, তারপর: কাযালিকাল খুরূজ, এভাবেই হবে বের হওয়া। ৫০:৪৪ আয়াতের লেখা এ সূত্র ধরে এগিয়েছে। আর ৫০:৩৪ আয়াতের লেখা এ দিনকে সূরা কাফের নাম দেওয়া অন্য দুই দিনের পাশে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Shout, Other Surahs",
          "bn": "অন্য সূরায় একই আওয়াজ"
        },
        "p": [
          {
            "en": "The Qur'an names this moment elsewhere with the same noun. In 36:53: it will be but one shout, and at once they are all brought present before Us. Al-Qurtubi, commenting on that verse, says that this is the meaning of 50:42, so the link between the two is his, not only the reader's. And 30:25 joins the call to the same verb: then, when He calls you with a single call from the earth, at once you come forth, takhrujun, from the root of khuruj.",
            "bn": "কুরআন অন্য জায়গাতেও একই শব্দে এ মুহূর্তের কথা বলে। ৩৬:৫৩ আয়াতে: মাত্র একটি প্রচণ্ড আওয়াজ হবে, আর তক্ষুনি তাদের সবাইকে আমার সামনে হাজির করা হবে। কুরতুবী সে আয়াতের ব্যাখ্যায় ৫০:৪২ আয়াত উদ্ধৃত করে বলেন, এ আয়াতের অর্থও এটাই। তাই দুই আয়াতের সংযোগ কেবল পাঠকের মনে আসা কথা নয়, তাঁরও কথা। আর ৩০:২৫ আয়াত ডাকের সঙ্গে একই ক্রিয়া জুড়ে দেয়: তারপর যখন তিনি তোমাদের মাটি থেকে একটি ডাক দেবেন, তক্ষুনি তোমরা বেরিয়ে আসবে, তাখরুজূন। শব্দটি খুরূজের ধাতু থেকেই।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement of his commentary on 50:41 to 50:45, cites two more verses for the answer that follows the call: 54:8, hastening towards the caller, and 17:52, the Day He calls you and you respond with His praise. Both belong to the hastening of 50:44. None of the commentaries consulted attaches a hadith to this verse. The narration through Anas that Ibn Kathir gives in the same passage stands on 50:44, and is discussed in that verse's article.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৫০:৪১ থেকে ৫০:৪৫ আয়াতের আলোচনায় ডাকের পরের সাড়া নিয়ে আরও দুটি আয়াত এসেছে। ৫৪:৮, তারা আহ্বানকারীর দিকে ছুটে আসবে। আর ১৭:৫২, যেদিন তিনি তোমাদের ডাকবেন আর তোমরা তাঁর প্রশংসা করতে করতে সাড়া দেবে। দুটিই ৫০:৪৪ আয়াতের ছুটে চলার প্রসঙ্গ। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীর একই আলোচনায় আনাস (রাঃ)-এর সূত্রে যে বর্ণনা আনেন, তা ৫০:৪৪ আয়াতের, আর সে আয়াতের লেখায় তার আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening While It Is Still Chosen",
          "bn": "শোনা যখন এখনো নিজের হাতে"
        },
        "p": [
          {
            "en": "Three words from the root of hearing, s-m-', sit within six verses at the close of Qaf. In 50:37 the reminder is for whoever alqa s-sam'a wa-huwa shahid, lends his hearing while present. In 50:41 the Prophet ﷺ is told wa-stami', listen. In 50:42 they all yasma'un, hear. The first two are acts a person chooses; the third is something that happens to everyone. The pairing is this article's own observation from the text, not a commentator's.",
            "bn": "সূরা কাফের শেষ দিকে ছয়টি আয়াতের ভেতরে শোনার ধাতু স-ম-আ থেকে তিনটি শব্দ এসেছে। ৫০:৩৭ আয়াতে উপদেশ তার জন্য, যে আলকাস সাম'আ ওয়া হুয়া শাহীদ, মন হাজির রেখে কান পেতে শোনে। ৫০:৪১ আয়াতে নবী ﷺ-কে বলা হয়েছে ওয়াসতামি', শোন। আর ৫০:৪২ আয়াতে সবাই ইয়াসমাঊন, শুনবে। প্রথম দুটি মানুষ নিজে বেছে নেয়। তৃতীয়টি সবার সঙ্গে এমনিই ঘটে। এ মিল দেখানোটা সূরার ভাষা থেকে এ লেখার নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের কথা নয়।"
          },
          {
            "en": "That is the practical edge of the verse. The Shout needs no attentive listener. Everything said before it does. A recitation of the Qur'an, a reminder from someone who cares, a warning from the conscience: each can be heard or let pass. The verse does not shame the reader for what was missed. It tells him that a day of hearing without choice is coming, while the days of chosen hearing are still running, and each of them can still be used.",
            "bn": "আয়াতের ব্যবহারিক শিক্ষাটা এখানেই। সেই আওয়াজের জন্য মনোযোগী শ্রোতা লাগবে না। কিন্তু তার আগে যা কিছু বলা হয়, সবকিছুর জন্য লাগে। কুরআনের তিলাওয়াত, শুভাকাঙ্ক্ষী কারও নসিহত, নিজের বিবেকের সতর্ক করা, প্রতিটিই শোনা যায়, আবার পাশ কাটিয়েও যাওয়া যায়। যা শোনা হয়নি, তার জন্য আয়াত পাঠককে লজ্জা দেয় না। শুধু জানিয়ে দেয়, এমন এক দিন আসছে, যেদিন শোনা আর ইচ্ছার উপর থাকবে না। আর বেছে নিয়ে শোনার দিনগুলো এখনো চলছে, তার প্রতিটি এখনো কাজে লাগানো যায়।"
          },
          {
            "en": "So the verse asks for one small habit. Before reading or hearing the Qur'an, take a moment to be present, as 50:37 puts it, rather than merely in the room. And when a truth one has quietly kept at a distance comes to mind, a truth, in the Muyassar's words, with no doubt in it, treat it now as what it will be then. The Shout will settle every question at once. The listener today can settle some of them first.",
            "bn": "তাই আয়াত একটি ছোট অভ্যাস চায়। কুরআন পড়া বা শোনার আগে এক মুহূর্ত থেমে মনকে হাজির করুন, যেমন ৫০:৩৭ আয়াত বলে, শুধু শরীরটা ঘরে বসিয়ে রাখবেন না। আর যে সত্যকে চুপচাপ দূরে সরিয়ে রেখেছেন, তা মনে এলে, মুয়াসসারের ভাষায় যে সত্যে কোনো সন্দেহ নেই, সেদিন তা যা হবে, আজই তাকে তা-ই ধরে নিন। সেই আওয়াজ একসঙ্গে সব প্রশ্নের মীমাংসা করে দেবে। আজকের শ্রোতা তার আগেই কিছু প্রশ্নের মীমাংসা নিজে করে নিতে পারেন।"
          }
        ]
      }
    ]
  },
  "50:44": {
    "sections": [
      {
        "h": {
          "en": "When the Ground Lets Go",
          "bn": "মাটি যখন ছেড়ে দেয়"
        },
        "p": [
          {
            "en": "The verse has nine Arabic words in two clauses. Yawma tashaqqaqu al-ardu 'anhum sira'an: on the Day the earth splits away from them, hastening. Then dhalika hashrun 'alayna yasir: that is a gathering, easy for Us. It closes a short run that began at 50:41 with a command to listen for the Day the caller calls from a near place. Verse 50:42 names the Shout heard in truth and calls that the Day of emergence, and 50:43 says: it is We who give life and cause death, and to Us is the destination.",
            "bn": "আয়াতে আরবি শব্দ নয়টি, বাক্যাংশ দুটি। ইয়াওমা তাশাক্কাকুল আরদু আনহুম সিরাআ: যেদিন পৃথিবী ফেটে গিয়ে তাদের থেকে সরে যাবে, আর তারা দ্রুত বেরিয়ে আসবে। তারপর যালিকা হাশরুন আলাইনা ইয়াসীর: এই সমবেত করা আমার জন্য সহজ। ছোট একটি ধারাবাহিকতার শেষ কথা এটি। শুরু ৫০:৪১ আয়াতে, যেখানে আদেশ এসেছে: কান পেতে শোন সেই দিনের জন্য, যেদিন ঘোষণাকারী কাছের এক জায়গা থেকে ডাকবে। ৫০:৪২ আয়াত বলে, সেদিন তারা সত্যিই সেই প্রচণ্ড আওয়াজ শুনবে, আর সেটাই বের হওয়ার দিন। ৫০:৪৩ আয়াত বলে: আমিই জীবন দিই, আমিই মৃত্যু দিই, আর আমার কাছেই সবার ফিরে আসা।"
          },
          {
            "en": "Read in that order, the verse is the scene the previous lines were building towards. The call comes, the Shout is heard, life is given back, and now the ground itself opens. The Muyassar reads 50:43 and 50:44 as a single passage: Allah gives life to creation and causes it to die in this world, and all return to Him on the Day of Resurrection for reckoning and recompense, on the Day the earth cracks open from the dead buried in it and they come out hurrying towards the caller.",
            "bn": "এই ক্রমে পড়লে বোঝা যায়, আগের আয়াতগুলো যে দৃশ্যের দিকে এগোচ্ছিল, এ আয়াত সেই দৃশ্য। ডাক আসে, আওয়াজ শোনা যায়, প্রাণ ফিরিয়ে দেওয়া হয়, আর এবার মাটি নিজেই খুলে যায়। মুয়াসসার ৫০:৪৩ ও ৫০:৪৪ আয়াতকে একসঙ্গে ব্যাখ্যা করেছে। আল্লাহ দুনিয়াতে সৃষ্টিকে জীবন দেন, আবার মৃত্যু দেন। কিয়ামতের দিন হিসাব আর প্রতিদানের জন্য সবাইকে তাঁর কাছেই ফিরতে হবে। সেদিন মাটি ফেটে যাবে তার ভেতরে কবর দেওয়া মৃতদের উপর থেকে, আর তারা আহ্বানকারীর দিকে দ্রুত বেরিয়ে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Split Away From Them",
          "bn": "তাদের উপর থেকে ফেটে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari glosses tashaqqaqu with one verb, tasadda'u, it cracks apart from them. The Muyassar uses the same verb and names whom the earth opens from: al-mawta al-maqburin biha, the dead who are buried in it. As-Sa'di explains the pronoun 'anhum in the same way: from the dead. Al-Qurtubi records two recitations of the word. The Kufans read tashaqqaqu, with a light shin, one of the two letters ta having been dropped; the rest merge the ta into the shin and read tashshaqqaqu. He records this as a matter of recitation and draws no difference of meaning from it.",
            "bn": "তাশাক্কাকু: পৃথিবী ফেটে যাবে। তাবারী এর ব্যাখ্যা দেন এক শব্দে, তাসাদ্দাউ, অর্থাৎ তাদের উপর থেকে মাটি চৌচির হয়ে যাবে। মুয়াসসারও একই ক্রিয়া ব্যবহার করে, আর বলে দেয় কাদের উপর থেকে: আল-মাওতা আল-মাকবূরীনা বিহা, মাটিতে কবর দেওয়া মৃতরা। সা'দীও আনহুম সর্বনামের ব্যাখ্যা দেন এভাবে: মৃতদের থেকে। কুরতুবী শব্দটির দুটি কিরাআত উল্লেখ করেছেন। কূফার কারীরা পড়েন তাশাক্কাকু, শীন হালকা করে, দুটি তা-এর একটি বাদ দিয়ে। বাকিরা তা-কে শীনের সঙ্গে মিলিয়ে পড়েন তাশ্‌শাক্কাকু। তিনি বিষয়টি তিলাওয়াতের প্রসঙ্গ হিসেবেই উল্লেখ করেন, অর্থের কোনো পার্থক্য টানেন না।"
          },
          {
            "en": "Sira'an, hastening, gets a short note from at-Tabari on its grammar. It is in the accusative as a hal, a word describing the state of those meant by the pronoun in 'anhum. The meaning, he says, is: on the Day the earth splits from them and they come out of it hastening. The verse leaves the coming out unsaid, because the splitting of the earth already points to it. Al-Baghawi says sira'an is the plural of sari', quick, and supplies the same missing verb: yakhrujuna sira'an, they come out quickly.",
            "bn": "সিরাআ, অর্থাৎ দ্রুত। তাবারী এর ব্যাকরণ নিয়ে ছোট একটি মন্তব্য করেছেন। শব্দটি হাল হিসেবে যবরযুক্ত, আনহুম সর্বনামে যাদের কথা বলা হয়েছে, তাদের অবস্থার বর্ণনা। তাঁর মতে অর্থ দাঁড়ায়: যেদিন মাটি তাদের উপর থেকে ফেটে যাবে, আর তারা সেখান থেকে দ্রুত বেরিয়ে আসবে। বেরিয়ে আসার কথাটা আয়াত মুখে বলেনি, কারণ মাটি ফেটে যাওয়ার কথাতেই তা বোঝা যায়। বাগাভী বলেন, সিরাআ হলো সারী শব্দের বহুবচন, যার অর্থ দ্রুতগামী। তিনিও অনুক্ত ক্রিয়াটি জুড়ে দেন: ইয়াখরুজূনা সিরাআ, তারা দ্রুত বেরিয়ে আসবে।"
          },
          {
            "en": "The verb the commentators supply is one the passage has already used. Verse 50:42 called this the yawm al-khuruj, the Day of coming out, from the same root as yakhrujun. The word sira'an returns elsewhere in the Qur'an for the same moment. In 70:43 they come out of the graves sira'an, as if racing towards a set mark, and 36:51 has them hastening from the graves to their Lord once the Horn is blown.",
            "bn": "তাফসীরকারেরা যে ক্রিয়াটি জুড়ে দেন, এই অংশেই তা আগে এসেছে। ৫০:৪২ আয়াত দিনটির নাম দিয়েছে ইয়াওমুল খুরূজ, বের হওয়ার দিন। ইয়াখরুজূন শব্দও এসেছে একই ধাতু থেকে। কুরআনের অন্য জায়গাতেও এই মুহূর্তের জন্য সিরাআ শব্দটি ফিরে এসেছে। ৭০:৪৩ আয়াতে তারা কবর থেকে বের হবে সিরাআ, যেন কোনো লক্ষ্যের দিকে ছুটে যাচ্ছে। ৩৬:৫১ আয়াতে শিঙ্গায় ফুঁ দেওয়ার পর তারা কবর থেকে তাদের রবের দিকে ছুটে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastening, but Towards What",
          "bn": "ছুটে চলা, কিন্তু কোন দিকে"
        },
        "p": [
          {
            "en": "The verse says how they come out but not where they go, and the commentators fill the gap. As-Sa'di: they hasten to answer the caller who summons them, to the standing-place of the Resurrection. The Muyassar: they come out hurrying towards the caller. Ibn Kathir: they rise to the station of reckoning hastening, mubadirin ila amri llah, rushing to the command of Allah. He supports this with 54:8: racing ahead towards the Caller, while the disbelievers say, this is a difficult Day.",
            "bn": "আয়াতটি বলে তারা কীভাবে বের হবে, কিন্তু কোথায় যাবে তা বলে না। এ ফাঁকটুকু তাফসীরকারেরা পূরণ করেন। সা'দী বলেন: যিনি তাদের ডাকছেন, তাঁর ডাকে সাড়া দিতে তারা ছুটবে কিয়ামতের ময়দানের দিকে। মুয়াসসার বলে: তারা আহ্বানকারীর দিকে দ্রুত বেরিয়ে আসবে। ইবন কাসীর বলেন: তারা হিসাবের জায়গার দিকে দ্রুত উঠে দাঁড়াবে, মুবাদিরীনা ইলা আমরিল্লাহ, আল্লাহর হুকুমের দিকে তাড়াহুড়া করে। এর সমর্থনে তিনি ৫৪:৮ আয়াত আনেন: তারা আহ্বানকারীর দিকে ছুটে আসবে, আর কাফিররা বলবে, এ তো কঠিন দিন।"
          },
          {
            "en": "Ibn Kathir also cites 17:52: on the Day He will call you, and you will respond with praise of Him and think you had stayed only a little while. At-Tabari, on the second half of the verse, places the gathering in mawqif al-hisab, the station of reckoning, which is where Ibn Kathir sends them too. Across these readings the call comes and the answer follows at once.",
            "bn": "ইবন কাসীর ১৭:৫২ আয়াতও উদ্ধৃত করেন: যেদিন তিনি তোমাদের ডাকবেন, আর তোমরা তাঁর প্রশংসা করতে করতে সাড়া দেবে, আর মনে করবে খুব অল্প সময়ই ছিলে। আয়াতের দ্বিতীয় অংশের ব্যাখ্যায় তাবারী সমাবেশের জায়গা বলেছেন মাওকিফুল হিসাব, হিসাবের জায়গা। ইবন কাসীরও তাদের সেখানেই পাঠান। এসব ব্যাখ্যায় ডাক আসে আর সঙ্গে সঙ্গে সাড়াও আসে।"
          },
          {
            "en": "Two of the texts name a place. Al-Qurtubi says they hasten ila al-munadi, to the caller, sahib as-sur, the one who holds the Horn, ila Bayt al-Maqdis, to Jerusalem. Ma'arif al-Qur'an says the Prophetic tradition indicates the hurrying will be towards Syria, where the Dome of the Rock stands, and that Israfil (AS) will stand on it and call the people. The narration Ma'arif quotes in support points towards Syria but does not itself mention the Dome. The other commentaries consulted name no place and speak only of the station.",
            "bn": "দুটি গ্রন্থে একটি জায়গার নাম এসেছে। কুরতুবী বলেন, তারা ছুটবে ইলাল মুনাদী, আহ্বানকারীর দিকে, সাহিবুস সূর, অর্থাৎ শিঙ্গাধারীর দিকে, ইলা বাইতিল মাকদিস, বাইতুল মাকদিসের দিকে। মাআরিফুল কুরআন বলে, হাদিস থেকে বোঝা যায় এই ছুটে চলা হবে শামের দিকে, যেখানে কুব্বাতুস সাখরা অবস্থিত। ইসরাফীল (আঃ) তার উপর দাঁড়িয়ে মানুষকে ডাকবেন। তবে সমর্থনে মাআরিফ যে বর্ণনাটি উদ্ধৃত করে, তাতে শামের দিকে ইশারা আছে, কুব্বার উল্লেখ নেই। যে অন্য তাফসীরগুলো দেখা হয়েছে, সেগুলো কোনো জায়গার নাম বলে না, শুধু দাঁড়ানোর জায়গার কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Then the Souls Return",
          "bn": "বৃষ্টি, তারপর রূহের ফেরা"
        },
        "p": [
          {
            "en": "Ibn Kathir describes how the splitting comes about: rain sent down from the sky by which the bodies grow in their graves as seeds grow in moist soil, then the blowing of the Horn, the souls returning to their bodies, and the earth splitting from them as they rise, hastening, to the reckoning. In the passage on this verse he names no narrator and no collection for this account, so it is given here only as his description, and nothing rests on its details. A reader of Qaf will hear in it the rain of 50:9 to 50:11, which ended: thus is the emergence.",
            "bn": "মাটি কীভাবে ফেটে যাবে, ইবন কাসীর তার একটি বিবরণ দেন: আকাশ থেকে বৃষ্টি নামবে, তাতে কবরের ভেতরে দেহগুলো গজিয়ে উঠবে, যেমন ভেজা মাটিতে বীজ গজায়; তারপর শিঙ্গায় ফুঁ, রূহগুলো নিজ নিজ দেহে ফিরে আসা, আর মাটি ফেটে তারা দ্রুত হিসাবের দিকে উঠে দাঁড়াবে। এ আয়াতের আলোচনায় তিনি এ বিবরণের কোনো বর্ণনাকারী বা হাদীসগ্রন্থের নাম বলেননি। তাই এটি এখানে কেবল তাঁর বিবরণ হিসেবে রইল, এর খুঁটিনাটির উপর কিছু দাঁড়িয়ে নেই। সূরা কাফের পাঠক এখানে ৫০:৯ থেকে ৫০:১১ আয়াতের বৃষ্টির কথা মনে করবেন, যার শেষ কথা ছিল: এভাবেই হবে বের হওয়া।"
          },
          {
            "en": "Al-Qurtubi relays a long report transmitted by 'Ali ibn Ma'bad from Abu Hurayra (RA) about the blowing of resurrection, close in wording to Ibn Kathir's account. He gives it no grading here, none of the texts consulted grades it, and it could not be checked against a hadith collection for this article. It is mentioned only as what he relays, not as established hadith, and its wording is not quoted.",
            "bn": "কুরতুবী আলী ইবন মা'বাদের সূত্রে আবু হুরায়রা (রাঃ) থেকে পুনরুত্থানের শিঙ্গা ফুঁ দেওয়া নিয়ে একটি দীর্ঘ বর্ণনা আনেন, যার ভাষা ইবন কাসীরের বিবরণের কাছাকাছি। তিনি এখানে এর কোনো মান উল্লেখ করেননি, যেসব লেখা দেখা হয়েছে তার কোনোটিও এর মান বলেনি, আর এই লেখার জন্য কোনো হাদীস সংকলনে তা মিলিয়ে দেখা যায়নি। তাই এটি কেবল তাঁর আনা বর্ণনা হিসেবে উল্লেখ করা হলো, প্রতিষ্ঠিত হাদীস হিসেবে নয়, আর এর শব্দ উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The First the Earth Releases",
          "bn": "মাটি যাঁকে প্রথম ছেড়ে দেবে"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one line of hadith to the verse. He cites it from Sahih Muslim through Anas (RA): the Messenger of Allah ﷺ said, ana awwalu man tanshaqqu 'anhu al-ard, I am the first for whom the earth splits open. The verb is the verse's own, from the root sh-q-q. The chain through Anas could not be checked in a text read for this article. The line itself, however, appears in two narrations that could be checked, one in al-Bukhari and one in Muslim.",
            "bn": "ইবন কাসীর আয়াতটির সঙ্গে একটি হাদিসের বাক্য জুড়ে দেন। তিনি সহীহ মুসলিম থেকে আনাস (রাঃ)-এর সূত্রে উদ্ধৃত করেন: রাসূলুল্লাহ ﷺ বলেছেন, আনা আওয়ালু মান তানশাক্কু আনহুল আরদ, আমিই প্রথম, যাঁর উপর থেকে মাটি ফেটে যাবে। ক্রিয়াটি আয়াতেরই ক্রিয়া, শ-ক-ক ধাতু থেকে। আনাসের সূত্রটি এ লেখার জন্য খোলা কোনো পাঠে যাচাই করা যায়নি। তবে বাক্যটি এমন দুটি বর্ণনায় আছে, যা যাচাই করা গেছে। একটি বুখারীতে, অন্যটি মুসলিমে।"
          },
          {
            "en": "Al-Bukhari (2412) narrates from Abu Sa'id al-Khudri (RA) that a Jew complained that one of the Ansar had slapped him for swearing by the One who chose Moses over humankind. The Prophet ﷺ said: \"Do not give a prophet superiority over another, for on the Day of Resurrection all the people will fall unconscious and I will be the first to emerge from the earth, and will see Moses standing and holding one of the legs of the Throne. I will not know whether Moses has fallen unconscious or the first unconsciousness was sufficient for him.\"",
            "bn": "বুখারী (২৪১২) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন: এক ইহুদি অভিযোগ করল, আনসারের এক ব্যক্তি তাকে চড় মেরেছে, কারণ সে কসম খেয়েছিল সেই সত্তার নামে, যিনি মূসাকে সব মানুষের উপর মনোনীত করেছেন। নবী ﷺ বললেন: \"নবীদের একজনকে আরেকজনের উপর শ্রেষ্ঠত্ব দিয়ো না। কিয়ামতের দিন সব মানুষ বেহুঁশ হয়ে পড়বে, আর আমিই প্রথম, যাঁর উপর থেকে মাটি ফেটে যাবে। তখন দেখব, মূসা আরশের একটি পায়া ধরে দাঁড়িয়ে আছেন। আমি জানি না, তিনি বেহুঁশ হওয়াদের মধ্যে ছিলেন, নাকি প্রথম বেহুঁশ হওয়াই তাঁর জন্য যথেষ্ট গণ্য হয়েছে।\""
          },
          {
            "en": "Muslim (2278) narrates from Abu Hurayra (RA) that the Messenger of Allah ﷺ said: \"I am the master of the children of Adam on the Day of Resurrection, the first for whom the grave splits open, the first to intercede, and the first whose intercession is accepted.\" Neither collector places these words under 50:44; the link is Ibn Kathir's. Notice where the first narration put the honour. It came in the course of calming a quarrel, together with an instruction not to rank the prophets against one another.",
            "bn": "মুসলিম (২২৭৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"কিয়ামতের দিন আমি আদম সন্তানদের নেতা। আমিই প্রথম, যাঁর উপর থেকে কবর ফেটে যাবে। আমিই প্রথম সুপারিশকারী, আর আমার সুপারিশই প্রথম কবুল হবে।\" দুই সংকলকের কেউই এ কথাগুলো ৫০:৪৪ আয়াতের অধীনে আনেননি। সংযোগটা ইবন কাসীরের। প্রথম বর্ণনায় মর্যাদার কথাটা কোথায় এসেছে, তা লক্ষ করার মতো। একটি ঝগড়া থামানোর সময় তিনি কথাটি বলেছেন, আর সঙ্গে নির্দেশ দিয়েছেন নবীদের একজনকে আরেকজনের বিপরীতে দাঁড় করিয়ে মর্যাদা মাপতে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Riding, Walking, on Their Faces",
          "bn": "আরোহী, পদচারী, মুখে ভর দিয়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his hadith note with a sentence of his own: wa-qad zadat as-sunnatu hadhihi al-ayata bayanan, the Sunna has added clarity to this verse. He cites at-Tirmidhi from Mu'awiya ibn Hayda (RA): the Prophet ﷺ pointed with his hand towards ash-Sham and said, from here to here you will be gathered, riding and walking, and dragged on your faces on the Day of Resurrection. Ma'arif al-Qur'an quotes the same narration from Jami' at-Tirmidhi under this verse.",
            "bn": "কুরতুবী তাঁর হাদিসের আলোচনা শুরু করেন নিজের একটি বাক্য দিয়ে: ওয়া কাদ যাদাতিস সুন্নাতু হাযিহিল আয়াতা বায়ানা, সুন্নাহ এ আয়াতকে আরও স্পষ্ট করেছে। তিনি তিরমিযী থেকে মুআবিয়া ইবন হাইদা (রাঃ)-এর বর্ণনা আনেন: নবী ﷺ হাত দিয়ে শামের দিকে ইশারা করে বললেন, এখান থেকে ওখানে তোমাদের সমবেত করা হবে, কেউ আরোহী, কেউ পায়ে হেঁটে, আর কিয়ামতের দিন তোমাদের মুখের উপর টেনে নেওয়া হবে। মাআরিফুল কুরআনও এ আয়াতের ব্যাখ্যায় জামি' তিরমিযী থেকে একই বর্ণনা উদ্ধৃত করেছে।"
          },
          {
            "en": "The wording fetched for this article is at-Tirmidhi (2424), through Bahz ibn Hakim from his father from his grandfather: \"You shall be gathered walking, riding, and dragged upon your faces.\" At-Tirmidhi grades it hasan. This short wording has no gesture towards ash-Sham; that detail belongs to the longer form al-Qurtubi gives. Like 54:8, the narration describes conditions on that Day. It gives no one a licence to assign any living person or community to any of them.",
            "bn": "এ লেখার জন্য যে পাঠটি খুলে দেখা হয়েছে, তা তিরমিযী (২৪২৪), বাহয ইবন হাকীম থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে: \"তোমাদের সমবেত করা হবে পায়ে হাঁটা অবস্থায়, আরোহী অবস্থায়, আর মুখের উপর টেনে নেওয়া অবস্থায়।\" তিরমিযী একে হাসান বলেছেন। এই ছোট পাঠে শামের দিকে ইশারার কথা নেই। সে অংশটুকু কুরতুবীর উদ্ধৃত দীর্ঘ পাঠের। ৫৪:৮ আয়াতের মতো এ বর্ণনাও সেদিনের অবস্থার বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়কে এর কোনো এক দলে বসিয়ে দেওয়ার অধিকার এটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Light Work for Their Lord",
          "bn": "তাঁর কাছে যা একেবারে হালকা"
        },
        "p": [
          {
            "en": "Dhalika hashrun 'alayna yasir: that is a gathering, easy for Us. At-Tabari explains it as their being gathered, jam'uhum, in the station of reckoning, which is easy and simple for Us. Al-Baghawi glosses hashr with a single word, jam', a bringing together. Al-Qurtubi says hayyin sahl, light and easy. As-Sa'di says it is easy for Allah, la ta'aba fihi wa-la kulfa, with no fatigue in it and no burden.",
            "bn": "যালিকা হাশরুন আলাইনা ইয়াসীর: এই সমবেত করা আমার জন্য সহজ। তাবারী ব্যাখ্যা করেন: হিসাবের জায়গায় তাদের একত্র করা, জাম'উহুম, আমার জন্য সহজ ও হালকা। বাগাভী হাশরের অর্থ বলেন এক শব্দে, জাম', একত্র করা। কুরতুবী বলেন হাইয়িন সাহল, হালকা ও সহজ। সা'দী বলেন, এটি আল্লাহর জন্য সহজ, লা তাআবা ফীহি ওয়া লা কুলফা, এতে কোনো ক্লান্তি নেই, কোনো কষ্টও নেই।"
          },
          {
            "en": "Ibn Kathir reads hashr from a slightly different side: tilka i'adatun sahlatun 'alayna, that is a restoration easy for Us. His gloss looks at the remaking of the dead; at-Tabari's looks at their assembly. The two glosses sit together without strain, since the verse has just shown both, bodies brought out of the ground and a crowd on the move. Ibn Kathir supports his reading with 54:50, Our command is but one, like a glance of the eye, and 31:28, your creation and your resurrection are only as that of a single soul.",
            "bn": "ইবন কাসীর হাশর শব্দটিকে একটু অন্য দিক থেকে দেখেন: তিলকা ই'আদাতুন সাহলাতুন আলাইনা, এ পুনর্গঠন আমার জন্য সহজ। তাঁর দৃষ্টি মৃতদের নতুন করে গড়ার দিকে, আর তাবারীর দৃষ্টি তাদের এক জায়গায় জড়ো করার দিকে। দুটি ব্যাখ্যা পাশাপাশি অনায়াসে চলে, কারণ আয়াত এইমাত্র দুটোই দেখিয়েছে: মাটি থেকে দেহ বেরিয়ে আসছে, আর এক বিশাল জনতা ছুটে চলেছে। ইবন কাসীর এর সমর্থনে আনেন ৫৪:৫০ আয়াত, আমার আদেশ তো একটিই, চোখের পলকের মতো। আর ৩১:২৮ আয়াত, তোমাদের সবার সৃষ্টি ও পুনরুত্থান একজন মানুষের মতোই।"
          },
          {
            "en": "As-Sa'di's phrase, no fatigue, sounds like the surah talking to itself. Verse 50:38 ended: and no weariness touched Us, and 50:15 asked, did We fail at the first creation? The English abridgement of Ibn Kathir, at 50:43, adds that Allah begins creation and then brings it back, and that the second is easier for Him, which is the wording of 30:27. The ease named at the end of 50:44 is the close of an argument Qaf has been making since its opening verses.",
            "bn": "সা'দীর কথা, কোনো ক্লান্তি নেই, যেন সূরাটির নিজেরই প্রতিধ্বনি। ৫০:৩৮ আয়াতের শেষ কথা: আর কোনো ক্লান্তি আমাকে স্পর্শ করেনি। ৫০:১৫ আয়াত প্রশ্ন করেছে, আমি কি প্রথম সৃষ্টিতে অক্ষম হয়ে পড়েছিলাম? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫০:৪৩ আয়াতে যোগ করে, আল্লাহ সৃষ্টির সূচনা করেন, তারপর তা ফিরিয়ে আনেন, আর দ্বিতীয়টি তাঁর জন্য আরও সহজ। এ কথা ৩০:২৭ আয়াতেরই ভাষা। ৫০:৪৪ আয়াতের শেষে যে সহজতার কথা, তা আসলে সেই যুক্তির উপসংহার, যা সূরা কাফ শুরু থেকেই দিয়ে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Distant to Them, Easy for Him",
          "bn": "তাদের কাছে দূর, তাঁর কাছে সহজ"
        },
        "p": [
          {
            "en": "Set 50:44 beside 50:3. The deniers said: when we have died and become dust? Dhalika raj'un ba'id, that is a distant return. Near the end of the surah comes a sentence that opens with the same word: dhalika hashrun 'alayna yasir. One dhalika weighs the return by human reckoning and calls it far; the other weighs it by Allah's and calls it easy. Between them stand 50:11, kadhalika al-khuruj, thus is the emergence, and 50:42, dhalika yawm al-khuruj. This pairing is a reading of the surah's own text, not a statement from the commentaries.",
            "bn": "৫০:৪৪ আয়াতকে ৫০:৩ আয়াতের পাশে রাখুন। অস্বীকারকারীরা বলেছিল: আমরা মরে মাটি হয়ে যাওয়ার পর? যালিকা রাজ'উন বাঈদ, এ ফিরে আসা তো বহু দূরের কথা। সূরার শেষের দিকে আরেকটি বাক্য শুরু হয় একই শব্দে: যালিকা হাশরুন আলাইনা ইয়াসীর। প্রথম যালিকা ফিরে আসাকে মাপে মানুষের হিসাবে, তাই দূর বলে। দ্বিতীয়টি মাপে আল্লাহর হিসাবে, তাই সহজ বলে। এ দুইয়ের মাঝে আছে ৫০:১১ আয়াত, কাযালিকাল খুরূজ, এভাবেই হবে বের হওয়া, আর ৫০:৪২ আয়াত, যালিকা ইয়াওমুল খুরূজ। এই জোড়া মেলানো সূরার নিজের ভাষা থেকে করা পাঠ, তাফসীরগ্রন্থের কোনো বক্তব্য নয়।"
          },
          {
            "en": "On that Day no one chooses to hasten; the ground opens and everyone runs. The choice lies on this side of the grave, in what a person hurries towards while the earth still covers nothing of him. The next verse, 50:45, turns to the Prophet ﷺ and tells him to remind by the Qur'an whoever fears the threat. This verse is part of that reminder, given early enough to be acted on.",
            "bn": "সেদিন ছুটবে কি না, সে সিদ্ধান্ত কারও থাকবে না। মাটি খুলবে, আর সবাই ছুটবে। সিদ্ধান্তের জায়গা কবরের এপারে। মাটি এখনো যখন তাকে ঢেকে ফেলেনি, তখন সে কিসের দিকে ছুটছে, সেটাই আসল প্রশ্ন। পরের আয়াত, ৫০:৪৫, নবী ﷺ-কে সম্বোধন করে বলে: যে আমার সতর্কবাণীকে ভয় করে, তাকে কুরআন দিয়ে উপদেশ দাও। এ আয়াতও সেই উপদেশেরই অংশ, যা এসেছে এত আগে, যাতে এখনই তার উপর আমল করা যায়।"
          }
        ]
      }
    ]
  },
  "50:45": {
    "sections": [
      {
        "h": {
          "en": "The Last Line of Qaf",
          "bn": "সূরা কাফের শেষ কথা"
        },
        "p": [
          {
            "en": "Nahnu a'lamu bi-ma yaqulun, wa-ma anta 'alayhim bi-jabbar, fa-dhakkir bi-l-Qur'ani man yakhafu wa'id: We know best what they say, and you are not a compeller over them, so remind with the Qur'an whoever fears My threat. Thirteen Arabic words in three clauses end the surah. The first tells the Prophet ﷺ who knows, the second what he is not, and the third what he is to do.",
            "bn": "নাহনু আ'লামু বিমা ইয়াকূলূন, ওয়া মা আনতা আলাইহিম বিজাব্বার, ফাযাক্কির বিল কুরআনি মান ইয়াখাফু ওয়াঈদ: তারা যা বলে আমি তা সবচেয়ে ভালো জানি, আপনি তাদের উপর জোর খাটানোর কেউ নন, তাই যে আমার সতর্কবাণীকে ভয় করে তাকে কুরআন দিয়ে মনে করিয়ে দিন। তেরোটি আরবি শব্দে, তিনটি বাক্যাংশে সূরা শেষ। প্রথমটি নবী ﷺ-কে জানায় কে জানেন, দ্বিতীয়টি জানায় তিনি কী নন, তৃতীয়টি জানায় তাঁর কাজ কী।"
          },
          {
            "en": "Two threads of the surah are tied off here. In 50:39 he was told to be patient over what they say, 'ala ma yaqulun. The same words come back as bi-ma yaqulun, and now what he had to bear is something his Lord knows. And the surah that opened in 50:1 with an oath by the glorious Qur'an closes by naming the Qur'an as the means of reminding. Both links are this page's own reading of the surah's text.",
            "bn": "সূরার দুটি সুতো এখানে এসে গিঁট খায়। ৫০:৩৯ আয়াতে তাঁকে বলা হয়েছিল, তারা যা বলে তাতে ধৈর্য ধরুন, আলা মা ইয়াকূলূন। সেই শব্দই ফিরে এসেছে বিমা ইয়াকূলূন হয়ে। যা তাঁকে সইতে হচ্ছিল, এবার জানানো হলো তাঁর রব তা জানেন। আর যে সূরা ৫০:১ আয়াতে মহিমান্বিত কুরআনের কসম দিয়ে শুরু হয়েছিল, তা শেষ হচ্ছে মনে করিয়ে দেওয়ার উপায় হিসেবে সেই কুরআনেরই নাম নিয়ে। দুটি মিলই সূরার পাঠ থেকে এ লেখার নিজস্ব পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Said Is Known",
          "bn": "তাদের কথা তাঁর জানা"
        },
        "p": [
          {
            "en": "What were they saying? The verse does not repeat it, and the commentators supply it. At-Tabari lists three things: what they forge against Allah, their denial of His signs, and their refusal to accept that He has power to raise the dead. Al-Qurtubi looks at what was aimed at the Prophet ﷺ himself: their calling you a liar and their abuse of you. Al-Baghawi names the speakers as the disbelievers of Makkah, in their denial of you.",
            "bn": "তারা কী বলছিল? আয়াত তা আর উচ্চারণ করে না, তাফসীরকারেরা বলে দেন। তাবারী তিনটি জিনিস গোনেন: আল্লাহর নামে তাদের বানানো কথা, তাঁর আয়াত অস্বীকার করা, আর মৃত্যুর পর জীবিত করার ক্ষমতা যে তাঁর আছে তা না মানা। কুরতুবীর চোখ সেই কথার দিকে, যা সরাসরি নবী ﷺ-কে লক্ষ্য করে বলা: আপনাকে মিথ্যাবাদী বলা আর আপনাকে গালমন্দ করা। বক্তা কারা, বাগাভী তা বলে দেন: মক্কার কাফিররা, আপনাকে অস্বীকার করার বেলায়।"
          },
          {
            "en": "Ibn Kathir hears comfort in the clause. Our knowledge, he paraphrases, takes in all that the idolaters say to you in denial, so do not let it trouble you. Beside it he sets 15:97 to 15:99, where Allah says He knows that the Prophet's ﷺ chest grows tight at what they say, and then tells him to glorify, to prostrate and to worship until the certain end comes. The reflection on 15:97 stays with that tightness, so it is only pointed to here.",
            "bn": "এ বাক্যে ইবন কাসীর সান্ত্বনা শুনতে পান। তাঁর ভাষায় কথাটা এ রকম: মুশরিকরা আপনাকে অস্বীকার করে যা কিছু বলে, আমার জ্ঞান তার সবটুকু ঘিরে আছে, তাই তা যেন আপনাকে বিচলিত না করে। পাশে তিনি রাখেন ১৫:৯৭ থেকে ১৫:৯৯। সেখানে আল্লাহ বলেন, তাদের কথায় নবী ﷺ-এর বুক যে সংকুচিত হয়ে আসে তা তিনি জানেন। তারপর তাঁকে বলেন তাসবীহ পড়তে, সিজদা করতে আর নিশ্চিত পরিণতি আসা পর্যন্ত ইবাদত করে যেতে। সেই সংকোচের কথা ১৫:৯৭-এর আলোচনায় আছে, এখানে শুধু ইশারা করা হলো।"
          },
          {
            "en": "As-Sa'di draws the comfort out furthest. If We know best the hurtful things they say to you, he writes, then you have learned how We care for you, ease your affairs and help you. So let your heart be glad and your soul be at rest, and know that We are more merciful and tender to you than you are to yourself. What remains for you, he says, is to wait for Allah's promise and to follow the example of the messengers of firm resolve.",
            "bn": "সান্ত্বনাটা সবচেয়ে বেশি খুলে বলেন সা'দী। তিনি লেখেন, আপনাকে কষ্ট দেওয়া তাদের কথাগুলো যখন আমিই সবচেয়ে ভালো জানি, তখন আপনি বুঝতেই পারছেন আমি আপনার কতটা যত্ন নিই, কীভাবে আপনার কাজ সহজ করি আর আপনাকে সাহায্য করি। তাই আপনার অন্তর খুশি হোক, মন শান্ত হোক। জেনে রাখুন, আপনার নিজের চেয়েও আমি আপনার প্রতি বেশি দয়ালু, বেশি কোমল। তাঁর মতে এখন শুধু বাকি আল্লাহর ওয়াদার অপেক্ষা করা আর দৃঢ়সংকল্প রাসূলদের পথ ধরে চলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Placed in Power",
          "bn": "কর্তৃত্ব দিয়ে বসানো হয়নি"
        },
        "p": [
          {
            "en": "Wa-ma anta 'alayhim bi-jabbar. At-Tabari explains jabbar with one word, musallat: you are not someone given power over them. Al-Baghawi, al-Qurtubi and the Muyassar use the same word and complete the thought: so as to compel them to Islam. Al-Baghawi adds that you were sent only to remind, and the Muyassar that you were sent only to convey. As-Sa'di also says musallat, and continues in the words of 13:7: you are only a warner, and for every people there is a guide.",
            "bn": "ওয়া মা আনতা আলাইহিম বিজাব্বার। তাবারী জাব্বার শব্দের ব্যাখ্যা দেন এক শব্দে, মুসাল্লাত: আপনি এমন কেউ নন যাকে তাদের উপর ক্ষমতা দেওয়া হয়েছে। বাগাভী, কুরতুবী আর মুয়াসসারও একই শব্দ নেন, তারপর কথাটা পুরো করেন: যাতে আপনি তাদের ইসলাম মানতে বাধ্য করেন। বাগাভী যোগ করেন, আপনাকে পাঠানো হয়েছে শুধু উপদেশদাতা করে। মুয়াসসার বলে, শুধু বাণী পৌঁছে দিতে। সা'দীও মুসাল্লাত বলেন, তারপর ১৩:৭ আয়াতের ভাষায় এগিয়ে যান: আপনি তো কেবল সতর্ককারী, আর প্রত্যেক জাতির জন্য আছে পথপ্রদর্শক।"
          },
          {
            "en": "Ibn Kathir words it as a matter of assignment. It is not you who forces these people to guidance, he writes, and that is not what you were charged with. A little later he says it again: you are not their compeller to faith, you are only a conveyer. Read this way, the clause marks the edge of the work: whether the listeners believed was never the measure of whether the Messenger ﷺ had done it.",
            "bn": "ইবন কাসীর কথাটা বলেন দায়িত্বের ভাষায়। তিনি লেখেন, এদের জোর করে হিদায়াতে আনার লোক আপনি নন, আর সে দায়িত্ব আপনাকে দেওয়াও হয়নি। একটু পরে আবার বলেন, তাদের ঈমান আনতে বাধ্য করা আপনার কাজ নয়, আপনি কেবল পৌঁছে দেবেন। এভাবে পড়লে বাক্যটি কাজের সীমানা এঁকে দেয়। রাসূল ﷺ নিজের কাজ করেছেন কি না, শ্রোতারা ঈমান আনল কি আনল না তা দিয়ে কখনোই সেটা মাপা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Statement or an Instruction",
          "bn": "খবর, নাকি নির্দেশ"
        },
        "p": [
          {
            "en": "Some of the earliest readers heard the clause as an instruction. At-Tabari reports from Mujahid: la tatajabbar 'alayhim, do not be overbearing towards them. From Qatada he reports that Allah disliked al-jabriyya, domineering, and forbade it, and gave notice of that in advance. Ibn Kathir gives the same reading to Mujahid, Qatada and ad-Dahhak. In this sense the words are about manner.",
            "bn": "একেবারে প্রথম যুগের কয়েকজন বাক্যটিকে নির্দেশ হিসেবে বুঝেছেন। তাবারী মুজাহিদ থেকে বর্ণনা করেন: লা তাতাজাব্বার আলাইহিম, তাদের উপর দাপট দেখাবেন না। কাতাদা থেকে তাঁর বর্ণনা: আল্লাহ জাবরিয়্যা অর্থাৎ দাপট খাটানো অপছন্দ করেছেন, তা নিষেধ করেছেন, আর এ বিষয়ে আগেই জানিয়ে রেখেছেন। ইবন কাসীর একই ব্যাখ্যা মুজাহিদ, কাতাদা ও দাহহাকের বলে উল্লেখ করেন। এ অর্থে কথাটা আচরণ নিয়ে।"
          },
          {
            "en": "Ibn Kathir weighs the two and prefers the first. Had the meaning been what they said, he argues, the words would have been wa-la takun jabbaran 'alayhim, do not be a jabbar over them; but the verse says you are not. At-Tabari gives his own gloss and then the two reports, with no word about a conflict. This page does not choose: the first reading describes an authority he was not given, the second a manner he was told to keep away from.",
            "bn": "ইবন কাসীর দুটি মত পাশাপাশি রেখে প্রথমটিকে এগিয়ে রাখেন। তাঁর যুক্তি: তাঁরা যা বলেছেন অর্থ যদি তা-ই হতো, তাহলে শব্দগুলো হতো ওয়া লা তাকুন জাব্বারান আলাইহিম, তাদের উপর জাব্বার হবেন না। অথচ আয়াত বলছে, আপনি তা নন। তাবারী আগে নিজের ব্যাখ্যা দেন, তারপর বর্ণনা দুটি আনেন, কোনো বিরোধের কথা বলেন না। এ লেখা কোনোটি বেছে নিচ্ছে না: এক ব্যাখ্যায় আছে সেই কর্তৃত্বের কথা যা তাঁকে দেওয়া হয়নি, অন্যটিতে সেই আচরণের কথা যা থেকে তাঁকে দূরে থাকতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Farra' Listens to the Arabs",
          "bn": "আরবদের মুখে ফাররা যা শুনলেন"
        },
        "p": [
          {
            "en": "Can jabbar mean a person who compels others at all? At-Tabari quotes al-Farra' at length on this. The word stands here in the place of ruler, al-Farra' says, and he cites verses in which al-jabbar is a king, al-Mundhir. Arabs do not normally build this pattern from verbs shaped like ajbara, to compel. Yet he had heard some of them say jabarahu 'ala l-amr, he forced him to the matter, and from that usage, he says, the word is sound, in the sense of overpowering and compelling them.",
            "bn": "জাব্বার শব্দের অর্থ কি আদৌ 'যে অন্যকে বাধ্য করে' হতে পারে? এ নিয়ে তাবারী ফাররার লম্বা বক্তব্য তুলে দেন। ফাররার মতে শব্দটি এখানে শাসকের জায়গায় বসেছে। প্রমাণ হিসেবে তিনি এমন কবিতা আনেন, যেখানে আল-জাব্বার মানে এক রাজা, আল-মুনযির। আজবারা (বাধ্য করা) ধাঁচের ক্রিয়া থেকে আরবরা সাধারণত এ গড়নের শব্দ বানায় না। তবে তিনি কিছু আরবকে বলতে শুনেছেন জাবারাহু আলাল আমর, সে তাকে কাজটিতে বাধ্য করল। তাঁর মতে এ ব্যবহার ধরলে শব্দটি ঠিকই আছে: যে তাদের কাবু করে আর বাধ্য করে।"
          },
          {
            "en": "Al-Qurtubi carries the argument further. An-Nahhas records the meaning you do not compel them and calls it a mistake, because of the word's form. Tha'lab says that a few such words do exist, though they are irregular, and lists jabbar in the sense of compeller among them. Al-Qurtubi also gives, under it was said, the gloss musaytir, the controller of 88:22. The quarrel is over grammar, and nobody in it claims that he was given power to force belief. What the word says of tyrants is told at 26:130.",
            "bn": "কুরতুবী তর্কটা আরও এগিয়ে নেন। নাহহাস 'আপনি তাদের বাধ্য করেন না' অর্থটি উল্লেখ করে একে ভুল বলেন, কারণ শব্দের গড়ন তা মানে না। সা'লাব বলেন, নিয়মের বাইরে হলেও এমন কয়েকটি শব্দ আছে, আর বাধ্যকারী অর্থে জাব্বারকে তিনি সেই তালিকায় রাখেন। 'বলা হয়েছে' বলে কুরতুবী আরেকটি অর্থও দেন, মুসাইতির, অর্থাৎ ৮৮:২২ আয়াতের সেই নিয়ন্ত্রণকারী। ঝগড়াটা ব্যাকরণের। ঈমান আনতে বাধ্য করার ক্ষমতা তাঁকে দেওয়া হয়েছিল, এমন দাবি এখানে কেউ করেননি। অত্যাচারীদের বেলায় শব্দটি কী বলে, তা ২৬:১৩০-এর আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted by a Later Command?",
          "bn": "পরের আদেশে কি রহিত?"
        },
        "p": [
          {
            "en": "Straight after his gloss, al-Qurtubi adds a consequence: so the verse is abrogated by the command to fight. He gives it in his own voice and names no earlier authority for it here. At-Tabari, al-Baghawi, Ibn Kathir, as-Sa'di and the Muyassar say nothing of abrogation in their comments on this verse. His view is recorded as his, and this page does not rule on it. The same question over you are not a controller over them is set out at 88:23, and the wider one about compulsion in religion at 2:256.",
            "bn": "নিজের ব্যাখ্যার ঠিক পরেই কুরতুবী একটি ফল টানেন: তাহলে যুদ্ধের আদেশ দিয়ে আয়াতটি মানসূখ বা রহিত। কথাটা তিনি নিজের ভাষায় বলেন, এখানে আগের কারও নাম নেন না। তাবারী, বাগাভী, ইবন কাসীর, সা'দী ও মুয়াসসার এ আয়াতের আলোচনায় রহিত হওয়ার কোনো কথা তোলেননি। মতটি তাই তাঁর মত হিসেবেই লেখা থাকল, এ লেখা কোনো রায় দিচ্ছে না। 'আপনি তাদের নিয়ন্ত্রণকারী নন' কথাটি নিয়ে একই প্রশ্ন ৮৮:২৩-এর আলোচনায় আছে, আর দ্বীনের ব্যাপারে জবরদস্তির বড় প্রশ্নটি আছে ২:২৫৬-এ।"
          },
          {
            "en": "Ibn Kathir goes a different way and gathers the verse's companions. 13:40: your part is only to convey, and the reckoning is Ours. 88:21 and 88:22: remind, for you are only a reminder. 2:272: their guidance is not upon you; Allah guides whom He wills. 28:56: you do not guide whom you love; Allah guides whom He wills. That is why, he says, the words came here as they did. Across the set, the Messenger ﷺ delivers, while the guiding and the reckoning belong to Allah.",
            "bn": "ইবন কাসীর যান অন্য পথে, তিনি আয়াতটির সঙ্গীদের জড়ো করেন। ১৩:৪০: আপনার কাজ কেবল পৌঁছে দেওয়া, হিসাব নেওয়া আমার কাজ। ৮৮:২১ ও ৮৮:২২: উপদেশ দিন, আপনি তো কেবল উপদেশদাতা। ২:২৭২: তাদের হিদায়াতের দায় আপনার নয়, আল্লাহ যাকে চান হিদায়াত দেন। ২৮:৫৬: আপনি যাকে ভালোবাসেন তাকে হিদায়াত দিতে পারেন না, আল্লাহ যাকে চান হিদায়াত দেন। তাঁর মতে এ কারণেই এখানে কথাটা এভাবে এসেছে। সব মিলিয়ে কথাটা এই: রাসূল ﷺ পৌঁছে দেন, হিদায়াত আর হিসাব আল্লাহর হাতে।"
          },
          {
            "en": "One thing needs saying plainly. They, in this verse, are the people who denied the Prophet ﷺ in his own time, and the verse describes what they said and where his charge over them stopped. It licenses nothing against any living person or community: no contempt, no pressure, no harm over what someone believes. Nor does it let a speaker decide, from a listener's silence, that here is a heart without fear.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াতে 'তারা' মানে সেই লোকেরা, যারা নবী ﷺ-কে তাঁর নিজের সময়ে অস্বীকার করেছিল। তারা কী বলত আর তাদের উপর তাঁর দায়িত্ব কোথায় গিয়ে থামত, আয়াত সেটুকুই জানায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: কারও বিশ্বাসের কারণে তাকে ঘৃণা করা নয়, চাপ দেওয়া নয়, ক্ষতি করাও নয়। শ্রোতা চুপ থাকল, আর তা দেখে বক্তা ধরে নিলেন এ অন্তরে কোনো ভয় নেই, সে সুযোগও আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remind, and With What",
          "bn": "মনে করিয়ে দিন, কী দিয়ে"
        },
        "p": [
          {
            "en": "Fa-dhakkir bi-l-Qur'ani man yakhafu wa'id. At-Tabari: remind, O Muhammad, with this Qur'an that I sent down to you, whoever fears the threat I have made to those who disobey Me and go against My command. Al-Baghawi and al-Qurtubi say that what was threatened is the punishment, and al-Qurtubi adds the pair: wa'id is punishment, wa'd is reward. The same word closed 50:14 and 50:20.",
            "bn": "ফাযাক্কির বিল কুরআনি মান ইয়াখাফু ওয়াঈদ। তাবারী বলেন: হে মুহাম্মাদ, আপনার উপর নাযিল করা এই কুরআন দিয়ে তাকে মনে করিয়ে দিন, যে আমার সেই সতর্কবাণীকে ভয় করে, যা আমি আমার অবাধ্য ও আমার আদেশ অমান্যকারীদের দিয়েছি। বাগাভী ও কুরতুবীর মতে যার ভয় দেখানো হয়েছে তা আযাব। কুরতুবী জোড়াটিও মিলিয়ে দেন: ওয়াঈদ মানে শাস্তি, ওয়াদ মানে পুরস্কার। এ শব্দেই শেষ হয়েছিল ৫০:১৪ ও ৫০:২০।"
          },
          {
            "en": "Are the others left out? Ma'arif al-Qur'an says no: the message is to be conveyed to all humankind, but only those who fear Allah will remember and heed. Ibn Kathir has the same order: deliver your Lord's message, for the one who takes it to heart is the one who fears Allah and His threat and hopes for His promise. For a person who does not fear it, as-Sa'di writes, the reminder still does something. It establishes the proof, so that he cannot say, in the words of 5:19, no bringer of good news and no warner came to us.",
            "bn": "বাকিরা কি তাহলে বাদ? মাআরিফুল কুরআন বলে, না। বাণী পৌঁছাতে হবে সব মানুষের কাছে, তবে মনে রাখবে আর মানবে কেবল তারাই, যারা আল্লাহকে ভয় করে। ইবন কাসীরের কথাও একই ধারায়: আপনার রবের বাণী পৌঁছে দিন, কারণ তা মনে নেয় সে-ই, যে আল্লাহকে ও তাঁর সতর্কবাণীকে ভয় করে আর তাঁর ওয়াদার আশা রাখে। যে ভয় করে না, সা'দীর মতে তার বেলায়ও উপদেশ বৃথা যায় না। তার সামনে দলিল দাঁড়িয়ে যায়, যাতে সে ৫:১৯ আয়াতের ভাষায় বলতে না পারে, আমাদের কাছে কোনো সুসংবাদদাতা আসেনি, কোনো সতর্ককারীও না।"
          },
          {
            "en": "As-Sa'di also says what reminding is. It is to remind people of what is already settled in their minds and in the nature they were created with: to love good, prefer it and do it, and to hate evil and keep away from it. On that account the one who reminds is calling up what the listener, somewhere, already knows. 51:55 speaks of the same work from the side of its result: the reminder benefits the believers.",
            "bn": "মনে করিয়ে দেওয়া জিনিসটা কী, সা'দী তা-ও বলেন। মানুষের বিবেকে আর যে ফিতরাতের উপর তাকে সৃষ্টি করা হয়েছে তাতে যা আগে থেকেই গাঁথা আছে, সেটাই মনে করিয়ে দেওয়া: ভালোকে ভালোবাসা, তাকে বেছে নেওয়া ও করা, আর মন্দকে ঘৃণা করা ও তা থেকে দূরে থাকা। তাহলে শ্রোতা মনের কোথাও যা আগে থেকেই জানে, উপদেশদাতা সেটাকেই জাগিয়ে তুলছেন। একই কাজের ফল কী, তা বলে ৫১:৫৫: উপদেশ মুমিনদের উপকারে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Knelt to Eat",
          "bn": "হাঁটু গেড়ে খেতে বসা"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi relay from Ibn 'Abbas (RA) that some people asked the Messenger of Allah ﷺ to put fear into them, and that this closing command then came down. At-Tabari has it through 'Amr al-Mula'i from Ibn 'Abbas, and again through a chain that stops at 'Amr ibn Qays and has them ask to be reminded. None of the three grades it, so it is mentioned here as what they relay, not as an established occasion.",
            "bn": "বাগাভী ও কুরতুবী ইবন আব্বাস (রাঃ) থেকে উল্লেখ করেন, কিছু লোক রাসূলুল্লাহ ﷺ-এর কাছে চেয়েছিল তিনি যেন তাদের ভয় দেখান, আর তখন শেষের এ আদেশটি নাযিল হয়। তাবারী এটি আনেন আমর আল-মুলাঈর সূত্রে ইবন আব্বাস থেকে। আরেকটি সনদ গিয়ে থামে আমর ইবন কাইসের কাছে, সেখানে তারা মনে করিয়ে দিতে বলেছিল। তিনজনের কেউই এর মান বলেননি। তাই এখানে এটি উল্লেখ করা হলো শুধু তাঁদের বর্ণনা হিসেবে, প্রমাণিত শানে নুযূল হিসেবে নয়।"
          },
          {
            "en": "No commentary read here attaches a saying of the Prophet ﷺ to this verse. One general narration uses its word jabbar, and it is not tied to 50:45. Ibn Majah (3263) gives it from 'Abdullah ibn Busr (RA), without a grading: \"I gave the Prophet (ﷺ) a gift of a sheep, and the Messenger of Allah (ﷺ) sat on his knees to eat. A Bedouin said: ‘What is this sitting?’ He said: ‘Allah has made me a humble and generous slave (of Allah) and has not made me arrogant and stubborn.’\"",
            "bn": "এখানে পড়া কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস এ আয়াতের সঙ্গে জোড়েনি। সাধারণ একটি বর্ণনায় আয়াতের জাব্বার শব্দটি আছে, তবে তা ৫০:৪৫-এর সঙ্গে যুক্ত নয়। ইবন মাজাহ (৩২৬৩) এটি আনেন আবদুল্লাহ ইবন বুসর (রাঃ) থেকে, কোনো মান উল্লেখ না করে: \"আমি নবী ﷺ-কে একটি ভেড়া হাদিয়া দিলাম। রাসূলুল্লাহ ﷺ হাঁটু গেড়ে বসে খেতে লাগলেন। এক বেদুইন বলল, এ আবার কেমন বসা? তিনি বললেন, আল্লাহ আমাকে উদার এক বান্দা বানিয়েছেন, দাপুটে ও একগুঁয়ে বানাননি।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Where the published English has arrogant and stubborn, the Arabic reads jabbaran 'anida, with the very noun of this verse. A man questions how he sits at a meal, and his answer names what he is before what he is not: a servant. Setting it beside the verse is this page's own step. The one who was told he was not a jabbar over people said of himself that Allah had not made him one, on his knees, over a meal.",
            "bn": "বর্ণনাটির আরবিতে আছে জাব্বারান আনীদা, ঠিক এ আয়াতেরই শব্দ। একজন মানুষ তাঁর খেতে বসার ভঙ্গি নিয়ে প্রশ্ন তুলল। জবাবে তিনি কী নন তা বলার আগে বললেন তিনি কী: একজন বান্দা। আয়াতের পাশে কথাটা রাখার কাজটুকু এ লেখার নিজের। যাঁকে বলা হয়েছিল আপনি মানুষের উপর জাব্বার নন, তিনি নিজের সম্পর্কে বললেন, আল্লাহ তাঁকে তা বানাননি। বললেন খাবার সামনে নিয়ে, হাঁটু গেড়ে বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Words After Qaf",
          "bn": "সূরা কাফের পর কাতাদার দোয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir closes the surah with a prayer that Qatada used to say: O Allah, make us among those who fear Your threat and hope for what You have promised, O Kind One, O Merciful (our translation). Ma'arif al-Qur'an relays it too, and al-Qurtubi in a shorter form. It is the prayer of an early scholar, not a narration from the Prophet ﷺ. Qatada did not ask who the fearful might be. He asked to be among them, and put hope beside the fear.",
            "bn": "ইবন কাসীর সূরাটি শেষ করেন একটি দোয়া দিয়ে, যা কাতাদা করতেন: হে আল্লাহ, আমাদের তাদের মধ্যে রাখুন, যারা আপনার সতর্কবাণীকে ভয় করে আর আপনার ওয়াদার আশা রাখে, হে পরম সদয়, হে পরম দয়ালু (আমাদের অনুবাদ)। মাআরিফুল কুরআনও এটি উল্লেখ করে, কুরতুবী আনেন আরেকটু ছোট করে। এটি প্রথম যুগের একজন আলেমের দোয়া, নবী ﷺ-এর হাদীস নয়। কারা ভয় করে, কাতাদা সে খোঁজে যাননি। তিনি নিজেই তাদের একজন হতে চেয়েছেন, আর ভয়ের পাশে রেখেছেন আশা।"
          },
          {
            "en": "So the verse leaves three things to practise. When words about you sting, leave them with the One who knows them best, and do not spend the evening drafting replies. When someone you love will not listen, check whether your care has turned into force, and let the force go without letting go of the person. And when you do remind, at a table or on a phone call, let a verse carry it, read kindly, and read first to yourself.",
            "bn": "আয়াতটি তাই অভ্যাস করার মতো তিনটি জিনিস রেখে যায়। কারও কথা যখন বুকে বেঁধে, তা ছেড়ে দিন তাঁর কাছে, যিনি সে কথা সবচেয়ে ভালো জানেন। জবাব সাজাতে সাজাতে সন্ধ্যাটা পার করবেন না। আপনজন যখন কিছুতেই শুনছে না, দেখুন আপনার দরদ জোরাজুরি হয়ে গেছে কি না। জোরটা ছাড়ুন, মানুষটাকে ছাড়বেন না। আর যখন মনে করিয়ে দেবেন, খাবার টেবিলে হোক বা ফোনে, কথাটা বলুক কুরআনের একটি আয়াত। পড়ুন দরদ দিয়ে, আর সবার আগে পড়ুন নিজেকে শুনিয়ে।"
          }
        ]
      }
    ]
  }
});
