/**
 * Tadabbur long-form articles — surah 14.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "14:1": {
    "sections": [
      {
        "h": {
          "en": "A Book With a Stated Job",
          "bn": "নির্দিষ্ট কাজ নিয়ে এক কিতাব"
        },
        "p": [
          {
            "en": "Alif, lam, ra. Ibn Kathir records that the commentators differed over these disconnected letters, some leaving their meaning to Allah and others interpreting them, and he counts this verse among the openings that go straight on to speak for the Book. Then comes kitabun anzalnahu ilayka. At-Tabari, al-Baghawi and Ibn Kathir supply the word left unsaid: this is a Book which We sent down to you, O Muhammad, meaning the Qur'an. Ma'arif al-Qur'an gives the grammar: kitabun is the predicate of an implied hadha, this.",
            "bn": "আলিফ-লাম-রা। ইবন কাসীর জানান, এই বিচ্ছিন্ন অক্ষরগুলোর অর্থ নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে: কেউ এর জ্ঞান আল্লাহর হাতে ছেড়ে দিয়েছেন, কেউ ব্যাখ্যা করেছেন। কিছু সূরা এই অক্ষর দিয়ে শুরু হয়ে সঙ্গে সঙ্গে কিতাবের পক্ষে কথা বলে, আর ইবন কাসীর এ আয়াতকে সেগুলোর মধ্যে গোনেন। তারপর আসে কিতাবুন আনযালনাহু ইলাইকা। তাবারী, বাগাভী আর ইবন কাসীর না-বলা শব্দটা জুড়ে দেন: এটি এমন এক কিতাব যা আমি তোমার প্রতি নাযিল করেছি, হে মুহাম্মাদ, অর্থাৎ কুরআন। মাআরিফুল কুরআন ব্যাকরণটা বলে দেয়: কিতাবুন হলো উহ্য 'হাযা' (এটি) শব্দের বিধেয়।"
          },
          {
            "en": "The surah is Makkan. Al-Qurtubi reports that it is Makkan throughout in the view of al-Hasan, 'Ikrimah and Jabir, while Ibn 'Abbas and Qatadah except two verses as Madinan, and some say three: the passage beginning at 14:28, which he says came down about those who made war on Allah and His Messenger. Ma'arif al-Qur'an traces the surah's course: it opens with the mission of the messengers, moves to tawhid and its proofs, and in that setting brings in Ibrahim (AS), after whom it is named.",
            "bn": "সূরাটি মক্কী। কুরতুবী জানান, হাসান, ইকরিমা আর জাবিরের মতে পুরো সূরাই মক্কায় নাযিল। ইবন আব্বাস (রাঃ) আর কাতাদা দুটি আয়াতকে মাদানী বলে আলাদা রাখেন, কারও মতে তিনটি। সেটি ১৪:২৮ থেকে শুরু হওয়া অংশ, আর কুরতুবী বলেন, তা নাযিল হয়েছিল তাদের ব্যাপারে যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ করেছিল। মাআরিফুল কুরআন সূরার গতিপথ দেখায়। শুরুতে রাসূলদের দায়িত্বের বিবরণ, তারপর তাওহীদ ও তার প্রমাণ, আর সেই প্রসঙ্গেই আসে ইবরাহীম (আঃ)-এর কাহিনি। তাঁর নামেই সূরার নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed to One, Meant for All",
          "bn": "সম্বোধন একজনকে, উদ্দেশ্য সবাই"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the Book and its bearer in matching terms: the noblest Book Allah sent down from the heaven, upon the noblest Messenger He sent on the earth, to all of its people, Arabs and non-Arabs. Ma'arif al-Qur'an reads the address in two directions. Ascribing the sending down to Allah shows the greatness of the Book, since He revealed it Himself. Making the Prophet ﷺ its addressee shows his own high station, as the first to whom it was spoken.",
            "bn": "কিতাব আর তার বাহককে ইবন কাসীর একই মাপে বর্ণনা করেন। আসমান থেকে আল্লাহ যত কিতাব নাযিল করেছেন, এটি তার মধ্যে সবচেয়ে মর্যাদাবান। আর যাঁর উপর নাযিল করেছেন, পৃথিবীতে পাঠানো রাসূলদের মধ্যে তিনি সবচেয়ে মর্যাদাবান, পাঠানো হয়েছে পৃথিবীর সব মানুষের কাছে, আরব-অনারব সবার কাছে। মাআরিফুল কুরআন সম্বোধনটার দুটি দিক দেখায়। নাযিল করার কাজ আল্লাহর দিকে সম্পর্কিত, তাই কিতাবের মহত্ত্ব বোঝা যায়, কারণ তিনি নিজেই তা পাঠিয়েছেন। আর নবী ﷺ এর প্রথম সম্বোধিত ব্যক্তি, তাই বোঝা যায় তাঁর নিজের উঁচু মর্যাদাও।"
          },
          {
            "en": "The audience is then named: an-nas, people. Ma'arif al-Qur'an takes the word for humankind, all who are present and all who will come. And the verse gives the Book a purpose before it says anything else about it: li-tukhrija, so that you may bring out. Ibn Kathir's paraphrase makes the starting point plain: We sent you, O Muhammad, with this Book only so that you bring people out of what they are in, from misguidance and error, to guidance and right conduct.",
            "bn": "এরপর শ্রোতাদের নাম আসে: আন-নাস, মানুষ। মাআরিফুল কুরআন শব্দটিকে গোটা মানবজাতি অর্থে নেয়, যারা আছে আর যারা ভবিষ্যতে আসবে, সবাই। কিতাব সম্পর্কে আর কিছু বলার আগেই আয়াতটি তার উদ্দেশ্য জানিয়ে দেয়: লিতুখরিজা, যাতে তুমি বের করে আনো। ইবন কাসীরের ব্যাখ্যায় শুরুর জায়গাটা পরিষ্কার। হে মুহাম্মাদ, আমি তোমাকে এ কিতাব দিয়ে পাঠিয়েছি শুধু এজন্য, যাতে মানুষ যে অবস্থায় আছে, সেই ভ্রষ্টতা ও বিপথগামিতা থেকে তুমি তাদের বের করে আনো হিদায়াত ও সঠিক পথের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Misguidance Under Many Names",
          "bn": "ভ্রষ্টতার নানা নাম"
        },
        "p": [
          {
            "en": "Mina az-zulumati ila an-nur: out of the darknesses into the light. At-Tabari: that you may guide them by it out of the darknesses of misguidance and disbelief into the light of faith and its brightness, and by it show the people of ignorance and blindness the ways of right conduct and guidance. He cites Qatadah: from misguidance to guidance. Ibn Kathir and the Muyassar name the same pair, misguidance and error, left for guidance.",
            "bn": "মিনায যুলুমাতি ইলান নূর: অন্ধকারগুলো থেকে আলোর দিকে। তাবারী বলেন, যাতে তুমি এর মাধ্যমে তাদের পথ দেখাও, ভ্রষ্টতা আর কুফরের অন্ধকার থেকে ঈমানের আলো আর তার উজ্জ্বলতার দিকে। আর এর মাধ্যমে অজ্ঞতা ও অন্ধত্বে থাকা মানুষকে দেখিয়ে দাও সঠিক পথ ও হিদায়াতের রাস্তা। তিনি কাতাদার কথা উদ্ধৃত করেন: ভ্রষ্টতা থেকে হিদায়াতের দিকে। ইবন কাসীর আর মুয়াসসারও একই জোড়ার কথা বলেন: ভ্রষ্টতা আর বিপথ ছেড়ে হিদায়াতের দিকে।"
          },
          {
            "en": "Al-Qurtubi widens the list: out of the darknesses of disbelief, misguidance and ignorance into the light of faith and knowledge. He calls the wording a likeness, since disbelief stands in the place of darkness and Islam in the place of light. Then, under the words it is said, he adds two further pairs, from innovation to the Sunnah and from doubt to certainty, and calls the meanings close. As-Sa'di goes furthest: the darknesses of ignorance, disbelief, bad character and the kinds of sin, left for the light of knowledge, faith and good character.",
            "bn": "কুরতুবী তালিকাটা আরও বড় করেন: কুফর, ভ্রষ্টতা আর অজ্ঞতার অন্ধকার থেকে ঈমান ও জ্ঞানের আলোর দিকে। তাঁর মতে কথাটা উপমা। কুফর যেন অন্ধকার, আর ইসলাম যেন আলো। তারপর 'বলা হয়' কথাটি দিয়ে তিনি আরও দুটি জোড়া যোগ করেন: বিদআত থেকে সুন্নাহর দিকে, সন্দেহ থেকে ইয়াকীনের দিকে। আর বলেন, অর্থগুলো একটা আরেকটার কাছাকাছি। সা'দীর তালিকা সবচেয়ে বড়। তাঁর মতে অন্ধকার হলো অজ্ঞতা, কুফর, মন্দ চরিত্র আর নানা রকম গুনাহ। আর আলো হলো জ্ঞান, ঈমান আর উত্তম চরিত্র।"
          },
          {
            "en": "The glosses differ in breadth, not in direction. As-Sa'di's list, with bad character and sin in it, reaches people who already believe. Two of them also say how the bringing out is done: al-Qurtubi, by the Book, through your calling people to it; al-Baghawi, li-tad'uhum, so that you call them. The page on 2:257 treats the same phrase where Allah Himself brings the believers out and the taghut lead the other way; here the means named are a Book and a man who carries it.",
            "bn": "ব্যাখ্যাগুলোর পার্থক্য পরিসরে, দিকে নয়। সা'দীর তালিকায় মন্দ চরিত্র আর গুনাহ আছে, তাই তা এমন মানুষের কাছেও পৌঁছায় যারা আগে থেকেই ঈমান এনেছে। দুজন মুফাসসির বের করে আনার পদ্ধতিও বলেন। কুরতুবী বলেন, কিতাব দিয়ে, মানুষকে তার দিকে তোমার দাওয়াতের মাধ্যমে। বাগাভী বলেন, লিতাদউয়াহুম, যাতে তুমি তাদের ডাকো। ২:২৫৭ আয়াতের পাতায় একই বাক্যাংশ এসেছে সেখানে, যেখানে আল্লাহ নিজে মুমিনদের বের করে আনেন আর তাগূত টানে উল্টো দিকে। এখানে মাধ্যম হিসেবে নাম এসেছে একটি কিতাবের আর তার বাহক একজন মানুষের।"
          }
        ]
      },
      {
        "h": {
          "en": "Darknesses Many, Light One",
          "bn": "অন্ধকার অনেক, আলো একটাই"
        },
        "p": [
          {
            "en": "Of the commentators read for this verse, Ma'arif al-Qur'an is the one that remarks on the number of the two nouns. Az-zulumat is the plural of zulmah, darkness, and here it means the darkness of kufr and shirk and the darkness of evil deeds. It is plural, Ma'arif al-Qur'an explains, because kufr and shirk come in many kinds and shades, and evil deeds are countless. An-nur, the light of faith, is singular, because faith and truth are one and the same.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার মধ্যে দুটি বিশেষ্যের বচন নিয়ে কথা বলে মাআরিফুল কুরআন। আয-যুলুমাত হলো যুলমাহ (অন্ধকার) শব্দের বহুবচন। এখানে এর অর্থ কুফর ও শিরকের অন্ধকার, আর মন্দ আমলের অন্ধকার। মাআরিফুল কুরআনের ব্যাখ্যায় শব্দটা বহুবচন, কারণ কুফর আর শিরকের ধরন ও রূপ অনেক, আর মন্দ আমলের তো হিসাবই নেই। কিন্তু আন-নূর, অর্থাৎ ঈমানের আলো, একবচন, কারণ ঈমান আর সত্য একই জিনিস।"
          },
          {
            "en": "Ma'arif al-Qur'an adds that the darkness and light here are plainly not the kind seen with the eyes, and that the verse's next words make clear what is meant: the path of Allah. Whoever takes it does not stray like one walking in the dark. As-Sa'di reads the same link from the other side: having named the light, the verse then explains the light to which this Book guides them, ila sirati al-'aziz al-hamid. On both readings the light and the path are one thing described twice.",
            "bn": "মাআরিফুল কুরআন আরও বলে, এখানকার অন্ধকার আর আলো চোখে দেখা যায় এমন কিছু নয়, এটা স্পষ্ট। তাই আয়াতের পরের শব্দগুলো বুঝিয়ে দেয় আসলে কী বোঝানো হয়েছে: আল্লাহর পথ। যে এই পথ ধরে, সে অন্ধকারে হাঁটা মানুষের মতো পথ হারায় না। সা'দী একই সংযোগ দেখেন অন্য দিক থেকে। আলোর কথা বলার পর আয়াতটি ব্যাখ্যা করে দেয় সেই আলো কী, যার দিকে এ কিতাব তাদের পথ দেখায়: ইলা সিরাতিল আযীযিল হামীদ। দুই ব্যাখ্যাতেই আলো আর পথ একই জিনিস, দুবার দুভাবে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "By Their Lord's Permission",
          "bn": "তাদের রবের অনুমতিতে"
        },
        "p": [
          {
            "en": "Bi-idhni rabbihim: by the permission of their Lord. At-Tabari glosses it as their Lord's granting them success in it, tawfiq, and His gentleness with them. Al-Qurtubi uses the same two words and adds the grammar: the preposition bi attaches to tukhrija, so the permission governs the bringing out itself. The Muyassar joins the two terms of the verse and the gloss: by their Lord's permission and His tawfiq to them.",
            "bn": "বিইযনি রাব্বিহিম: তাদের রবের অনুমতিতে। তাবারী এর ব্যাখ্যা দেন এভাবে: তাদের রব তাদেরকে এ কাজে তাওফীক দেন, আর তাদের প্রতি কোমল আচরণ করেন। কুরতুবীও এই দুটি শব্দই ব্যবহার করেন, সঙ্গে ব্যাকরণও বলেন। 'বি' অব্যয়টি তুখরিজা ক্রিয়ার সঙ্গে যুক্ত, অর্থাৎ অনুমতিটা খাটে বের করে আনার কাজের উপরেই। মুয়াসসার আয়াতের শব্দ আর ব্যাখ্যার শব্দ একসঙ্গে রাখে: তাদের রবের অনুমতি ও তাদের প্রতি তাঁর তাওফীকে।"
          },
          {
            "en": "Others gloss the word differently. Al-Baghawi: by the command of their Lord; and, under it is said, by the knowledge of their Lord. Ibn Kathir explains the clause through decree: He is the Guide of whoever He has decreed guidance for, at the hands of His Messenger, who was sent by His command. So the commentators give tawfiq and gentleness (at-Tabari, al-Qurtubi, the Muyassar), command and knowledge (al-Baghawi) and decree (Ibn Kathir). None of them sets his gloss against another's; the readings stand side by side.",
            "bn": "অন্যরা শব্দটার ব্যাখ্যা দেন ভিন্নভাবে। বাগাভী বলেন, তাদের রবের নির্দেশে। আর 'বলা হয়' দিয়ে আনেন আরেকটি অর্থ: তাদের রবের জ্ঞানে। ইবন কাসীর বাক্যাংশটা বোঝান তাকদীর দিয়ে। যার জন্য আল্লাহ হিদায়াত নির্ধারণ করে রেখেছেন, তিনিই তাকে হিদায়াত দেন, তাঁর রাসূলের হাত দিয়ে, যাঁকে তিনি নিজের নির্দেশে পাঠিয়েছেন। তাহলে ব্যাখ্যাগুলো দাঁড়ায় এই: তাওফীক ও কোমলতা (তাবারী, কুরতুবী, মুয়াসসার), নির্দেশ ও জ্ঞান (বাগাভী), আর তাকদীর (ইবন কাসীর)। কেউ অন্যের ব্যাখ্যার বিরুদ্ধে নিজেরটা দাঁড় করান না। ব্যাখ্যাগুলো পাশাপাশি থাকে।"
          },
          {
            "en": "As-Sa'di draws a practical line from the clause. What Allah loves will not come about from people except by a will from Allah and His help, and so the verse urges servants to seek their Lord's help. Ma'arif al-Qur'an dwells on the word rabbihim, their Lord. It points, the commentary says, to no other motive for this universal favour than His lordship: the Master of all humankind has kept His mercy turned on them, though Allah owes nothing to anyone and no one can compel Him.",
            "bn": "সা'দী এ বাক্যাংশ থেকে একটা ব্যবহারিক শিক্ষা টানেন। আল্লাহ যা ভালোবাসেন, তা মানুষের কাছ থেকে আসে না আল্লাহর ইচ্ছা আর তাঁর সাহায্য ছাড়া। তাই আয়াতটি বান্দাদের উৎসাহ দেয় নিজের রবের কাছে সাহায্য চাইতে। মাআরিফুল কুরআন থামে রাব্বিহিম, তাদের রব, শব্দটায়। এর ব্যাখ্যায়, সবার জন্য এই অনুগ্রহের পেছনে তাঁর রুবূবিয়াত ছাড়া আর কোনো কারণ নেই। গোটা মানবজাতির স্রষ্টা ও মালিক সবসময় তাদের প্রতি রহমতের দৃষ্টি রেখেছেন। অথচ আল্লাহ কারও কাছে ঋণী নন, তাঁর উপর কারও হক নেই, তাঁকে কেউ বাধ্যও করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Act Is the Guiding",
          "bn": "পথ দেখানো কার কাজ"
        },
        "p": [
          {
            "en": "The verb li-tukhrija is addressed to the Prophet ﷺ: that you may bring out. At-Tabari explains why. Allah ascribed the bringing out to His Prophet, though He Himself is the Guide of His creation and grants faith to those of them He loves, because it was the Prophet ﷺ who called them to it and taught them what it held for them and against them. Al-Qurtubi: the act is ascribed to him because he is the caller, the warner and the guide.",
            "bn": "লিতুখরিজা ক্রিয়াটি নবী ﷺ-কে সম্বোধন করে: যাতে তুমি বের করে আনো। তাবারী এর কারণ ব্যাখ্যা করেন। সৃষ্টিকে হিদায়াত দেন আল্লাহ নিজে, আর তাদের মধ্যে যাকে তিনি ভালোবাসেন, তাকেই তিনি ঈমানের তাওফীক দেন। তবু বের করে আনার কাজটি তিনি তাঁর নবীর দিকে সম্পর্কিত করেছেন। কারণ নবী ﷺ-ই মানুষকে সেদিকে ডেকেছিলেন, আর তাতে তাদের লাভ কী, দায় কী, তা জানিয়ে দিয়েছিলেন। কুরতুবীও বলেন, কাজটি তাঁর দিকে সম্পর্কিত, কারণ তিনিই আহ্বানকারী, সতর্ককারী ও পথপ্রদর্শক।"
          },
          {
            "en": "At-Tabari then draws a point of belief from the wording. One and the same verse says that the Prophet ﷺ brings people out, and that this happens by their Lord's permission. For at-Tabari it shows the soundness of those who ascribe the acts of servants to the servants as something they earn, kasb, and to Allah as the One who originates and manages them. It also shows, he says, the error of some theologians, who denied that Allah has any making in those acts. The servant's act is truly his, and it never falls outside what Allah creates and directs.",
            "bn": "এরপর তাবারী আয়াতের শব্দ থেকে আকীদার একটি কথা বের করেন। একই আয়াতে বলা হলো নবী ﷺ মানুষকে বের করে আনবেন, আবার বলা হলো তা হবে তাদের রবের অনুমতিতে। তাবারীর মতে এতে প্রমাণিত হয় তাঁদের কথাই সঠিক, যাঁরা বান্দার কাজকে বান্দার দিকে সম্পর্কিত করেন অর্জন (কাসব) হিসেবে, আর আল্লাহর দিকে সম্পর্কিত করেন সৃষ্টি ও পরিচালনা হিসেবে। তিনি বলেন, এতে কিছু ধর্মতাত্ত্বিকের ভুলও প্রকাশ পায়, যারা অস্বীকার করেছিল যে ওসব কাজে আল্লাহর কোনো সৃষ্টিকর্ম আছে। বান্দার কাজ সত্যিই তার নিজের, তবু তা কখনো আল্লাহর সৃষ্টি ও পরিচালনার বাইরে যায় না।"
          },
          {
            "en": "Ma'arif al-Qur'an approaches the same tension through 28:56: you do not guide whom you love, but Allah guides whom He wills. Guidance is in reality Allah's act alone, and the words bi-idhni rabbihim remove the doubt the verb might raise, since he does it only by Allah's will. Ma'arif draws one more point. Though guidance is Allah's act, it is not received without the Prophet ﷺ as the medium, so only the sense of the Qur'an he conveyed by word or deed can be trusted.",
            "bn": "মাআরিফুল কুরআন একই টানাপোড়েনের কাছে আসে ২৮:৫৬ আয়াতের মধ্য দিয়ে: তুমি যাকে ভালোবাসো তাকে হিদায়াত দিতে পারো না, বরং আল্লাহ যাকে চান হিদায়াত দেন। আসলে হিদায়াত দেওয়া শুধু আল্লাহরই কাজ। ক্রিয়াটি যে সংশয় জাগাতে পারত, বিইযনি রাব্বিহিম শব্দগুলো তা দূর করে দেয়, কারণ নবী কাজটা করেন শুধু আল্লাহর ইচ্ছায়। মাআরিফুল কুরআন আরেকটি কথা যোগ করে। হিদায়াত আল্লাহর কাজ হলেও নবী ﷺ-এর মাধ্যম ছাড়া তা পাওয়া যায় না। তাই কুরআনের সেই ব্যাখ্যাই নির্ভরযোগ্য, যা তিনি কথায় বা কাজে আমাদের কাছে পৌঁছে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road and Its Owner",
          "bn": "পথ আর পথের মালিক"
        },
        "p": [
          {
            "en": "Ila sirati al-'azizi al-hamid: to the path of the Mighty, the Praiseworthy. At-Tabari: to the straight road of Allah, His religion which He was pleased with and laid down for His creation. Al-Baghawi: to His religion; the Muyassar: to Islam, the path of Allah. Al-Qurtubi notes that the two names follow each other with no and between them, as in saying I went out to Zayd, the wise, the virtuous, because both describe one.",
            "bn": "ইলা সিরাতিল আযীযিল হামীদ: মহাপরাক্রমশালী, প্রশংসিতের পথে। তাবারী বলেন, আল্লাহর সরল পথের দিকে, অর্থাৎ তাঁর দ্বীন, যা তিনি পছন্দ করেছেন আর তাঁর সৃষ্টির জন্য বিধান করেছেন। বাগাভী বলেন, তাঁর দ্বীনের দিকে। মুয়াসসার বলে, ইসলামের দিকে, যা আল্লাহর পথ। কুরতুবী দেখান, নাম দুটি পরপর এসেছে মাঝে 'ওয়া' (এবং) ছাড়া। যেমন কেউ বলে, আমি বুদ্ধিমান, গুণবান যায়দের কাছে গেলাম। কারণ দুটি গুণই একজনেরই।"
          },
          {
            "en": "On al-'Aziz, Ibn Kathir: He who is neither resisted nor overcome, but subdues everything besides Him. Al-Qurtubi: He who has no like and no equal; and, under it is said, He whom no victor overcomes, or He who is unassailable in His dominion and authority. Al-Baghawi: al-ghalib, the Prevailing. On al-Hamid, at-Tabari: a fa'il form turned from maf'ul, meaning He who is praised for His favours. Al-Qurtubi: praised by every tongue, glorified in every place and every state. Al-Baghawi: He who deserves praise. Ibn Kathir: praised in all His acts, words, law, commands and prohibitions.",
            "bn": "আল-আযীয প্রসঙ্গে ইবন কাসীর বলেন, যাঁকে বাধা দেওয়া যায় না, পরাস্তও করা যায় না, বরং তিনিই বাকি সবকিছুর উপর প্রবল। কুরতুবীর মতে, যাঁর কোনো তুলনা নেই, সমকক্ষও নেই। আর 'বলা হয়' দিয়ে আরও দুটি অর্থ আনেন: যাঁকে কোনো বিজয়ী হারাতে পারে না, অথবা নিজের রাজত্ব ও ক্ষমতায় যিনি অজেয়। বাগাভী বলেন, আল-গালিব, সর্বজয়ী। আল-হামীদ প্রসঙ্গে তাবারী বলেন, শব্দটি মাফউলের অর্থে ফায়ীল রূপ, মানে নিজের নিয়ামতের জন্য যিনি প্রশংসিত। কুরতুবীর মতে, প্রতিটি জিহ্বায় প্রশংসিত, সব জায়গায় সব অবস্থায় মহিমান্বিত। বাগাভীর মতে, প্রশংসার যিনি হকদার। ইবন কাসীরের মতে, তাঁর সব কাজে, কথায়, শরীয়তে, আদেশে ও নিষেধে প্রশংসিত।"
          },
          {
            "en": "As-Sa'di sees a message in where the two names are placed. They follow the mention of the path that leads to Him, and that points to the traveller: whoever walks it is mighty with the might of Allah and strong, even if he has no helpers but Allah, praised in his affairs and good in his outcome. Ma'arif al-Qur'an makes a similar point: since the One the path leads to is Mighty and deserving of all praise, one who takes it will not stumble, and the effort made on it will not go to waste.",
            "bn": "নাম দুটি কোথায় বসেছে, তাতে সা'দী একটা বার্তা দেখেন। তাঁর কাছে পৌঁছানোর পথের উল্লেখের পরেই নাম দুটি এসেছে, আর তা ইঙ্গিত করে পথিকের দিকে। যে এ পথে চলে, সে আল্লাহর ইজ্জতে ইজ্জতওয়ালা, শক্তিশালী, আল্লাহ ছাড়া তার আর কোনো সাহায্যকারী না থাকলেও। নিজের কাজকর্মে সে প্রশংসিত, তার পরিণামও ভালো। মাআরিফুল কুরআনও প্রায় একই কথা বলে। পথ যাঁর কাছে নিয়ে যায়, তিনি মহাপরাক্রমশালী, সব প্রশংসার হকদার। তাই যে এ পথ ধরে, সে হোঁচট খাবে না, আর এ পথে তার চেষ্টাও বৃথা যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Runs On",
          "bn": "বাক্য গড়ায় পরের আয়াতে"
        },
        "p": [
          {
            "en": "How is the bringing out done? Ma'arif al-Qur'an notes that the verse does not spell out the manner, but the usual way of reforming a people through a book is to spread its teachings among them. It adds recitation: wherever the Qur'an lists the Prophet's tasks, as in 3:164 and 62:2, he recites its verses to them before he purifies them and teaches them the Book and wisdom. Recitation belongs to the words, the commentary says, and their reading has its own effect on the self.",
            "bn": "বের করে আনার কাজটা হয় কীভাবে? মাআরিফুল কুরআন বলে, আয়াতে পদ্ধতির বিস্তারিত নেই। তবে কিতাব দিয়ে কোনো জাতিকে সংশোধনের সাধারণ পথ হলো, তার শিক্ষা মানুষের মধ্যে ছড়িয়ে দেওয়া। এর সঙ্গে তিলাওয়াতের কথাও আসে। ৩:১৬৪ ও ৬২:২ আয়াতের মতো যেখানেই কুরআন নবী ﷺ-এর দায়িত্বের তালিকা দিয়েছে, সেখানে প্রথমে আছে তাদের কাছে আয়াত তিলাওয়াত, তারপর পরিশুদ্ধ করা, তারপর কিতাব ও হিকমাহ শেখানো। মাআরিফুল কুরআনের মতে তিলাওয়াতের সম্পর্ক শব্দের সঙ্গে, আর শব্দ পাঠ করারও মনের উপর আলাদা প্রভাব আছে।"
          },
          {
            "en": "None of the commentators read for this verse attaches a hadith of the Prophet ﷺ to it. The sentence itself does not end at 14:1. Verse 14:2 continues with the name: Allah, to whom belongs whatever is in the heavens and whatever is on the earth, which Ibn Kathir compares with 7:158. Then 14:2 and 14:3 turn to the disbelievers, who prefer the life of this world to the Hereafter and bar others from Allah's path. That passage describes those the text describes, and licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। বাক্যটা অবশ্য ১৪:১-এ শেষ হয় না। ১৪:২ আয়াত নামটা দিয়ে কথা চালিয়ে যায়: আল্লাহ, আসমানসমূহে যা আছে আর পৃথিবীতে যা আছে, সবই যাঁর। ইবন কাসীর এর সঙ্গে ৭:১৫৮ আয়াতের তুলনা করেন। তারপর ১৪:২ ও ১৪:৩ আয়াত কথা বলে কাফিরদের নিয়ে, যারা আখিরাতের চেয়ে দুনিয়ার জীবনকে বেশি ভালোবাসে আর অন্যদের আল্লাহর পথ থেকে আটকায়। সে অংশ বর্ণনা করে সেই মানুষদেরই, যাদের কথা আয়াতে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "What the verse leaves the reader is a Book with a direction. The commentators name the darknesses in several ways, but they agree that the way out runs through what the Prophet ﷺ brought, and that it happens only by the permission of the Lord of those brought out. As-Sa'di turns that into a practice: ask Him for help. Ma'arif al-Qur'an adds the measure: the closer people come to this Book, the better their state in this world and the next.",
            "bn": "আয়াতটি পাঠকের হাতে দিয়ে যায় এমন এক কিতাব, যার একটা নির্দিষ্ট দিক আছে। অন্ধকারকে মুফাসসিররা নানাভাবে চিহ্নিত করেছেন, কিন্তু তাঁরা একমত যে বের হওয়ার পথ গেছে নবী ﷺ যা নিয়ে এসেছেন তার ভেতর দিয়ে। আর সেটা ঘটে কেবল যাদের বের করে আনা হচ্ছে, তাদের রবের অনুমতিতে। সা'দী একে বানান রোজকার আমল: তাঁর কাছে সাহায্য চান। মাআরিফুল কুরআন মাপকাঠিটাও দেয়। মানুষ এ কিতাবের যত কাছে আসবে, দুনিয়া আর আখিরাতে তাদের অবস্থা তত ভালো হবে।"
          }
        ]
      }
    ]
  },
  "14:2": {
    "sections": [
      {
        "h": {
          "en": "The Name Comes Forward",
          "bn": "এবার নামটা এল"
        },
        "p": [
          {
            "en": "The road of 14:1 ended on two descriptions of its Owner, the Mighty, the Praiseworthy. 14:2 opens with His name, Allah, says what belongs to Him, and then turns to a warning. The Book, the darknesses and those two descriptions are taken up in the reflection on 14:1, and the people under the warning are drawn, trait by trait, in the reflection on 14:3. Between them this verse has three things of its own: the Name, the ownership and the woe.",
            "bn": "১৪:১ আয়াতের পথ শেষ হয়েছিল তার মালিকের দুটি গুণ দিয়ে: মহাপরাক্রমশালী, প্রশংসিত। ১৪:২ শুরু হয় তাঁর নাম দিয়ে, আল্লাহ। তারপর বলে কী কী তাঁর, আর শেষে আসে সাবধানবাণী। কিতাব, অন্ধকার আর ওই দুই গুণের আলোচনা আছে ১৪:১ আয়াতের আলোচনায়। সাবধানবাণী যাদের উপর, তাদের স্বভাব একে একে এসেছে ১৪:৩ আয়াতের আলোচনায়। মাঝখানে এ আয়াতের নিজের তিনটি জিনিস: নাম, মালিকানা আর দুর্ভোগের কথা।"
          },
          {
            "en": "Ma'arif al-Qur'an marks the step from description to Name: after the two attributes comes Allah, that particular Being who created everything in the heavens and the earth and is its absolute Sovereign, with no partner or associate. The Muyassar lets both verses run as a single sentence, in which Islam is the road of Allah, the Prevailing, praised in every state, Allah to whom belongs what is in the heavens and the earth. The road is known by whose it is.",
            "bn": "গুণ থেকে নামে আসার এই ধাপটা মাআরিফুল কুরআন ধরিয়ে দেয়। দুই গুণের পরে এলেন আল্লাহ, সেই সত্তা যিনি আসমান-জমিনের সবকিছু সৃষ্টি করেছেন, যিনি এর একচ্ছত্র অধিপতি, যাঁর কোনো শরীক নেই। মুয়াসসার দুই আয়াতকে এক বাক্যে পড়ে যায়: ইসলাম সেই আল্লাহর পথ, যিনি সবার উপর প্রবল, সব অবস্থায় প্রশংসিত, আসমান-জমিনে যা আছে সব যাঁর। পথের পরিচয় এখানে তার মালিকের পরিচয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allahu or Allahi",
          "bn": "আল্লাহু, নাকি আল্লাহি"
        },
        "p": [
          {
            "en": "The first word of the verse is recited in two ways. With a final u, Allahu, it begins a new sentence; with a final i, Allahi, it is carried on from the two descriptions before it. At-Tabari gives Allahu to the reciters of Madina and Sham generally, and Allahi to those of Iraq, Kufa and Basra. Al-Qurtubi names Nafi' and Ibn 'Amir, with others, for Allahu; al-Baghawi names Abu Ja'far and Ibn 'Amir. Both give Allahi to the remaining reciters.",
            "bn": "আয়াতের প্রথম শব্দটা দুইভাবে তিলাওয়াত হয়। শেষে পেশ দিয়ে আল্লাহু পড়লে নতুন বাক্য শুরু হয়। যের দিয়ে আল্লাহি পড়লে আগের দুই গুণের সঙ্গে কথাটা জুড়ে থাকে। তাবারীর বর্ণনায় মদীনা ও শামের কারীরা সাধারণভাবে পড়েন আল্লাহু, আর ইরাক, কুফা ও বসরার কারীরা আল্লাহি। আল্লাহু পাঠে কুরতুবী নাম নেন নাফি' ও ইবন আমিরের, সঙ্গে আরও কয়েকজনের কথা বলেন। বাগাভী নাম নেন আবু জা'ফর ও ইবন আমিরের। দুজনেই বলেন, বাকি কারীরা পড়েন আল্লাহি।"
          },
          {
            "en": "At-Tabari does not choose. These are two well-known readings, he says, each recited by leading reciters; their meaning is one, and whoever recites either is right. He adds that a person reading Allahu may intend the same joined sense, and raise the word only because it stands apart from the verse before. His example is 9:111, which says that Allah has bought from the believers their persons and their wealth, and 9:112, which then starts afresh: those who repent, those who worship.",
            "bn": "তাবারী কোনো একটাকে বেছে নেন না। তাঁর কথায় দুটিই প্রসিদ্ধ কিরাআত, দুটিই বড় বড় কারী পড়েছেন, দুটির অর্থও এক। যে যেটাই পড়ুক, ঠিকই পড়ল। তিনি আরও বলেন, যিনি আল্লাহু পড়েন তিনিও হয়তো জোড়া অর্থটাই বোঝান, শুধু আগের আয়াত থেকে আলাদা বলে শব্দে পেশ দেন। তাঁর উদাহরণ ৯:১১১ ও ৯:১১২। প্রথমটি বলে, আল্লাহ মুমিনদের কাছ থেকে তাদের জান ও মাল কিনে নিয়েছেন। পরেরটি আবার নতুন করে শুরু হয়: তওবাকারী, ইবাদতকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Endings, Several Explanations",
          "bn": "পেশ আর যেরের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "On the reading Allahu, al-Qurtubi gives two ways to complete the sentence. Either 'to whom belongs' is itself the statement being made about Allah, or it describes Him and the statement is left unspoken: Allah, to whom belongs whatever is in the heavens and whatever is on the earth, is able to do all things. The first ends where the words end; the second leaves the listener to finish the thought.",
            "bn": "আল্লাহু পড়লে বাক্যটা কীভাবে পূর্ণ হয়, কুরতুবী তার দুটি পথ দেখান। এক, 'যাঁর মালিকানায় সবকিছু' কথাটাই আল্লাহ সম্পর্কে মূল বক্তব্য। দুই, এটি তাঁর গুণ, আর মূল বক্তব্যটা উহ্য: আসমানসমূহে যা আছে আর পৃথিবীতে যা আছে সব যাঁর, সেই আল্লাহ সবকিছু করতে সক্ষম। প্রথমটায় কথা শেষ হয় শব্দের সঙ্গে সঙ্গেই। দ্বিতীয়টায় বাকি কথাটুকু শ্রোতা নিজের মনে পূর্ণ করে নেয়।"
          },
          {
            "en": "On the reading Allahi, the explanations differ. Abu 'Amr, as al-Qurtubi and al-Baghawi cite him, held that the Name comes later in the wording but first in the sense: to the road of Allah, the Mighty, the Praiseworthy, to whom belongs what is in the heavens and on the earth. Others, al-Qurtubi reports, call the Name a substitute for the Praiseworthy and not a description, because Allah has become like a proper name, and a proper name is not used to describe. Al-Kisa'i, in at-Tabari's report, says the reader means it to be one continuous speech.",
            "bn": "আল্লাহি পাঠের ব্যাখ্যায় মত একাধিক। কুরতুবী ও বাগাভীর উদ্ধৃতিতে আবু আমর বলেন, নামটা শব্দে পরে এলেও অর্থে আগে: আল্লাহর পথে, যিনি মহাপরাক্রমশালী, প্রশংসিত, আসমানসমূহে আর পৃথিবীতে যা আছে সব যাঁর। কুরতুবী আরেক দলের মত জানান। তাঁদের কাছে নামটা 'প্রশংসিত' শব্দের গুণ নয়, তার জায়গায় বসা বদল। কারণ আল্লাহ নামটা ব্যক্তিনামের মতো হয়ে গেছে, আর ব্যক্তিনাম দিয়ে কারও গুণ বলা হয় না। তাবারীর বর্ণনায় কিসাঈর কথা সোজা: যিনি যের দেন, তিনি পুরোটাকে একটানা এক কথা হিসেবে নেন।"
          },
          {
            "en": "The choice also reaches the reciter's pause. The reciter Ya'qub, al-Qurtubi reports, read Allahu when he stopped at the Praiseworthy, the last word of 14:1, and Allahi when he went straight on. Ibn al-Anbari said that whoever reads Allahi pauses after 'and whatever is on the earth'. On that reading the road, its Owner and all that He owns are recited as a single sentence, and the warning starts after the pause.",
            "bn": "কোথায় থামতে হবে, সে প্রশ্নেও এর প্রভাব পড়ে। কুরতুবী জানান, কারী ইয়াকুব ১৪:১ আয়াতের শেষ শব্দ আল-হামীদে থামলে পড়তেন আল্লাহু, আর না থেমে এগিয়ে গেলে পড়তেন আল্লাহি। ইবনুল আম্বারী বলেছেন, যিনি আল্লাহি পড়েন তিনি থামেন 'আর পৃথিবীতে যা আছে' বলার পর। এ পাঠে পথ, পথের মালিক আর তাঁর মালিকানার সবকিছু এক বাক্যেই তিলাওয়াত হয়ে যায়। সাবধানবাণী শুরু হয় থামার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is His, and How",
          "bn": "কী তাঁর, কীভাবে তাঁর"
        },
        "p": [
          {
            "en": "Lahu: to Him belongs. At-Tabari says it plainly: He owns all that is in the heavens and all that is on the earth. Al-Qurtubi unfolds the word into four senses: it is His as property, as servants, by origination and by creation. The Muyassar has creation, ownership and disposal; as-Sa'di has dominion in creating, providing and managing. The lists differ in length, and none of them leaves a corner of either realm to a second owner.",
            "bn": "লাহু: তাঁরই। তাবারী সোজা কথায় বলেন, আসমানসমূহে যা কিছু আছে আর পৃথিবীতে যা কিছু আছে, তিনি সবটার মালিক। কুরতুবী শব্দটাকে চারটি অর্থে খুলে দেন: মালিকানায় তাঁর, বান্দা হিসেবে তাঁর, উদ্ভাবনে তাঁর, সৃষ্টিতে তাঁর। মুয়াসসার বলে সৃষ্টি, মালিকানা ও পরিচালনার কথা। সা'দী বলেন রাজত্বের কথা, সৃষ্টিতে, রিযিকে আর ব্যবস্থাপনায়। তালিকাগুলো ছোট-বড়, তবে কোনোটিতেই আসমান বা জমিনের কোনো কোণ দ্বিতীয় মালিকের জন্য খালি থাকে না।"
          },
          {
            "en": "One word in al-Qurtubi's list deserves a second look: 'abidan, as servants. Whatever is on the earth includes the person reading the verse. The same clause stands in 2:255 and 34:1, and the reflections there take up its other lessons. Here it comes after a road and before a warning, and it tells you something about yourself as you walk: you are not only heading towards the Owner of everything, you are part of what He owns.",
            "bn": "কুরতুবীর তালিকার একটা শব্দের দিকে আরেকবার তাকানো দরকার: আবীদান, বান্দা হিসেবে। পৃথিবীতে যা কিছু আছে, তার মধ্যে এ আয়াতের পাঠকও আছেন। একই কথা ২:২৫৫ ও ৩৪:১ আয়াতেও এসেছে, এর অন্য শিক্ষাগুলো সেখানকার আলোচনায় আছে। এখানে কথাটা বসেছে পথের পরে, সাবধানবাণীর আগে। চলতে চলতে তা আপনাকে নিজের পরিচয়টাও জানিয়ে দেয়। আপনি শুধু সবকিছুর মালিকের দিকে যাচ্ছেন না, আপনি নিজেও তাঁর মালিকানার অংশ।"
          },
          {
            "en": "Ibn Kathir sets the clause beside 7:158, where the Prophet ﷺ is told to present himself to all people as the Messenger of Allah, to whom belongs the dominion of the heavens and the earth. There the ownership says who stands behind the Messenger; here it says whose road the Book leads to. The reflection on 7:158 takes up that verse in full.",
            "bn": "ইবন কাসীর কথাটাকে রাখেন ৭:১৫৮ আয়াতের পাশে। সেখানে নবী ﷺ-কে বলা হয়েছে সব মানুষের সামনে নিজের পরিচয় দিতে: তিনি সেই আল্লাহর রাসূল, আসমানসমূহ ও পৃথিবীর রাজত্ব যাঁর। সেখানে মালিকানার কথা জানিয়ে দেয় রাসূলকে কে পাঠিয়েছেন। এখানে জানিয়ে দেয়, কিতাব যে পথে নিয়ে যায় সে পথ কার। ওই আয়াতের পুরো আলোচনা ৭:১৫৮-এর পাতায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ownership Settles Worship",
          "bn": "মালিক যিনি, ইবাদতও তাঁর"
        },
        "p": [
          {
            "en": "At-Tabari turns the description into the purpose of the Book. In his paraphrase Allah tells His Prophet ﷺ: We sent this Book down to you so that you call My servants to the worship of Him whose description this is. This verse has just given that description: He is the Owner of all that is in the heavens and all that is on the earth. Read with that paraphrase, the clause is not an aside between the road and the warning. It says whose worship the Book is calling people to.",
            "bn": "তাবারী এই পরিচয়ের মধ্যে কিতাব নাযিলের উদ্দেশ্য দেখতে পান। তাঁর ভাষ্যে আল্লাহ নবী ﷺ-কে বলছেন: আমি তোমার প্রতি এ কিতাব নাযিল করেছি, যাতে তুমি আমার বান্দাদের ডাকো সেই সত্তার ইবাদতের দিকে, যাঁর পরিচয় এই। পরিচয়টা এ আয়াতেই এইমাত্র এসেছে: আসমানসমূহে যা আছে আর পৃথিবীতে যা আছে, তিনি সবকিছুর মালিক। তাবারীর এ কথার সঙ্গে মিলিয়ে পড়লে মালিকানার কথাটা পথ আর সাবধানবাণীর মাঝখানে বাড়তি কিছু থাকে না। কিতাব মানুষকে কার ইবাদতের দিকে ডাকছে, এ কথা তা-ই জানিয়ে দেয়।"
          },
          {
            "en": "The Muyassar states what follows: creation, ownership and disposal are His, so worship must be for Him alone. The verse leaves no room for a second claim. Anything a person might turn to in place of Allah is itself somewhere in the heavens or on the earth, and so it is already among the things that are His. Ownership here is more than a fact about the sky. It settles whom a person may worship and call upon.",
            "bn": "এরপর যা দাঁড়ায়, মুয়াসসার তা বলে দেয়: সৃষ্টি, মালিকানা ও পরিচালনা তাঁর, তাই ইবাদতও হতে হবে একমাত্র তাঁর। দ্বিতীয় কারও দাবির জায়গা এ আয়াতে থাকে না। আল্লাহর বদলে মানুষ যার দিকেই ফিরুক, সে নিজেও আসমান বা জমিনেরই কিছু, কাজেই আগে থেকেই তাঁর মালিকানায়। মালিকানা এখানে আকাশ নিয়ে দূরের কোনো তথ্য নয়। মানুষ কার ইবাদত করবে, কাকে ডাকবে, তার ফয়সালা এতেই হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road as Evidence",
          "bn": "পথই যখন প্রমাণ"
        },
        "p": [
          {
            "en": "As-Sa'di starts from the road itself. The path of Allah, he says, is among the greatest proofs of the attributes of perfection and majesty that are His. The One who set it up for His servants is mighty in authority and praised in His words, His acts and His rulings, and He is worshipped through acts of worship that are the stations of the straight path. In this picture worship does not lie beside the road. It is the road's own stages, reached one after another.",
            "bn": "সা'দী শুরু করেন পথটা থেকেই। তাঁর কথায়, আল্লাহর যত পূর্ণতা আর মহিমার গুণ, তার সবচেয়ে বড় প্রমাণগুলোর একটি হলো তাঁর পথ। বান্দাদের জন্য যিনি এ পথ গড়েছেন, তাঁর কর্তৃত্ব পরাক্রমশালী, নিজের কথায়, কাজে ও হুকুমে তিনি প্রশংসিত। আর তাঁর ইবাদত হয় সেসব আমল দিয়ে, যেগুলো সরল পথের একেকটা মনজিল। এ ছবিতে ইবাদত পথের পাশে পড়ে থাকা কিছু নয়। ইবাদতই পথের মনজিল, একটার পর একটা পার হতে হয়।"
          },
          {
            "en": "He then draws ownership and command together. Just as the dominion of the heavens and the earth is His, in creating, providing and managing, so the right to rule His servants through the rulings of religion is His too, because they are His property, and it does not befit Him to leave them suda, untended. The reflection on 75:36 takes up that word. A command, read this way, is a sign that whoever is commanded has not been forgotten.",
            "bn": "তারপর তিনি মালিকানা আর হুকুমকে এক সুতোয় গাঁথেন। সৃষ্টি, রিযিক ও ব্যবস্থাপনায় আসমান-জমিনের রাজত্ব যেমন তাঁর, দ্বীনের বিধান দিয়ে বান্দাদের উপর হুকুম চালানোর হকও তেমনি তাঁর। কারণ তারা তাঁরই মালিকানায়, আর তাদের সুদা, মানে লাগামহীন, ছেড়ে রাখা তাঁর শানের সঙ্গে মানায় না। সুদা শব্দটির আলোচনা আছে ৭৫:৩৬ আয়াতের পাতায়। এভাবে দেখলে হুকুম পাওয়া মানে এই যে, যাকে হুকুম দেওয়া হলো তাকে ভুলে যাওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Woe, and Its Meanings",
          "bn": "ওয়াইল শব্দের অর্থ"
        },
        "p": [
          {
            "en": "Wa-waylun li-l-kafirina min 'adhabin shadid: and woe to the disbelievers from a severe punishment. Al-Qurtubi quotes az-Zajjaj: wayl is a word said for punishment and ruin, and the severe punishment, al-Qurtubi adds, is that of Jahannam. Ma'arif al-Qur'an takes the word as severe punishment and a fatal end, and the Muyassar as ruin on the Day of Resurrection. At-Tabari takes it as a place, the valley that runs with the pus of the people of Jahannam. The narration about that valley, and how it was graded, is in the reflection on 2:78 and 2:79.",
            "bn": "ওয়া ওয়াইলুল লিল কাফিরীনা মিন আযাবিন শাদীদ: আর কঠিন শাস্তির দুর্ভোগ কাফিরদের জন্য। কুরতুবী যাজ্জাজের কথা আনেন: ওয়াইল শব্দটা বলা হয় শাস্তি আর ধ্বংস বোঝাতে। কুরতুবী নিজে যোগ করেন, কঠিন শাস্তিটা জাহান্নামের। মাআরিফুল কুরআনের কাছে এর অর্থ কঠিন শাস্তি আর সর্বনাশা পরিণাম, মুয়াসসারের কাছে কিয়ামতের দিনের ধ্বংস। তাবারী শব্দটাকে নেন এক জায়গার নাম হিসেবে, যে উপত্যকায় জাহান্নামীদের পুঁজ বয়ে যায়। সে উপত্যকা নিয়ে বর্ণনাটি আর তার মান নিয়ে আলোচনা আছে ২:৭৮ ও ২:৭৯ আয়াতের পাতায়।"
          },
          {
            "en": "As-Sa'di does not try to define it. Of this woe and this punishment he says only that its measure cannot be gauged and its matter cannot be described. The verse itself supplies a single adjective, shadid, severe, and stops. The commentators read here are brief as well, and a reader loses nothing by being as brief: the word is there to be taken seriously, not to be pictured in detail.",
            "bn": "সা'দী এর সংজ্ঞা দিতে যান না। এই দুর্ভোগ আর এই শাস্তি নিয়ে তিনি শুধু বলেন, এর পরিমাণ মাপা যায় না, এর অবস্থা বর্ণনা করা যায় না। আয়াত নিজেও একটামাত্র বিশেষণ দেয়, শাদীদ, কঠিন। তারপর থেমে যায়। যে তাফসীরগুলো এখানে পড়া হয়েছে, সেগুলোও অল্প কথায় সেরেছে। পাঠকও অল্পে থামলে কিছু হারান না। শব্দটা এসেছে গুরুত্ব দিয়ে নেওয়ার জন্য, খুঁটিয়ে ছবি আঁকার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Evidence First, Then Warning",
          "bn": "আগে দলিল, পরে সাবধানবাণী"
        },
        "p": [
          {
            "en": "Why the woe? Several of the commentators tie it to a refusal. At-Tabari: it is for whoever denied Allah's oneness, worshipped another beside Him, and did not answer His Messenger's call to sincere tawhid. Ibn Kathir: woe to them on the Day of Resurrection, because they opposed you, O Muhammad, and denied you. Ma'arif al-Qur'an: they dismissed and denied the blessing of the Qur'an and preferred to go on living in their many darknesses.",
            "bn": "দুর্ভোগ কেন? একাধিক তাফসীরকার একে জুড়ে দেন কোনো না কোনো অস্বীকারের সঙ্গে। তাবারী বলেন, এটা তার জন্য যে আল্লাহর একত্ব অস্বীকার করেছে, তাঁর সঙ্গে অন্যের ইবাদত করেছে, আর খাঁটি তাওহীদের দিকে রাসূলের ডাকে সাড়া দেয়নি। ইবন কাসীর বলেন, কিয়ামতের দিন তাদের দুর্ভোগ, কারণ হে মুহাম্মাদ, তারা তোমার বিরোধিতা করেছে, তোমাকে অস্বীকার করেছে। মাআরিফুল কুরআন বলে, কুরআনের মতো নিয়ামতকে তারা উড়িয়ে দিয়েছে, অস্বীকার করেছে, আর নানা অন্ধকারেই থেকে যেতে চেয়েছে।"
          },
          {
            "en": "As-Sa'di notices the order. When Allah had made the proof and the evidence clear, he says, He then warned whoever would not yield to it. The two verses run just so: first the Book and the road, then the Name of the road's Owner and all that is His, and only after these the woe. 14:3 goes on to say what the people under it do.",
            "bn": "সা'দীর চোখ পড়ে ক্রমটার দিকে। তিনি বলেন, দলিল আর প্রমাণ স্পষ্ট করে দেওয়ার পরই আল্লাহ সাবধান করেছেন তাদের, যারা তা মেনে নেয়নি। আয়াত দুটিও ঠিক এভাবেই এগোয়। আগে কিতাব আর পথ, তারপর পথের মালিকের নাম আর তাঁর মালিকানার কথা। দুর্ভোগের কথা আসে এসবের পরে। যাদের উপর এ সাবধানবাণী, তারা কী করে, তা বলবে ১৪:৩।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Word to Throw",
          "bn": "কারও দিকে ছোড়ার শব্দ নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an says the warning is plainly for those who deny from the outset that the Qur'an is the word of Allah. It does not stop there. It goes on to those who believe in the Book and to their own dealings with it, and names three: reciting it, trying to understand it, and acting on it. At the end of a day those three become questions for oneself. When did I last recite it? Did I try to follow what it was saying? What did I do differently because of it? They are for me to answer, not to put to a neighbour.",
            "bn": "মাআরিফুল কুরআন বলে, কুরআন যে আল্লাহর কালাম, এ কথা যারা গোড়াতেই অস্বীকার করে, সাবধানবাণী স্পষ্টতই তাদের জন্য। কথা সেখানেই থামে না। এরপর আসে যারা এ কিতাবে বিশ্বাস করে তাদের কথা, কিতাবের সঙ্গে তাদের নিজেদের আচরণের কথা। তিনটি কাজের নাম আসে: তিলাওয়াত করা, বোঝার চেষ্টা করা, আমল করা। দিনশেষে এই তিনটিই নিজের কাছে প্রশ্ন হয়ে দাঁড়ায়। শেষ কবে তিলাওয়াত করেছি? কী বলা হচ্ছে, তা বোঝার চেষ্টা করেছি? এর কারণে আমার কোন কাজটা বদলেছে? উত্তরগুলো আমার নিজের দেওয়ার, প্রতিবেশীকে জিজ্ঞেস করার নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes those who refused Allah's oneness and denied His Messenger ﷺ, and it licenses nothing against any living person or community. It gives nobody the right to say 'woe to you' to someone else: the word here is Allah's, and so is the judgement. None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, and none of them reports an occasion for its revelation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে তাদের, যারা আল্লাহর একত্ব মানেনি আর তাঁর রাসূল ﷺ-কে অস্বীকার করেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে 'তোমার দুর্ভোগ হোক' বলার অধিকারও কাউকে দেয় না। শব্দটা এখানে আল্লাহর, ফয়সালাও তাঁর। যে তাফসীরগুলো এখানে পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও জানায়নি।"
          },
          {
            "en": "What remains is a relation. The heavens, the earth and the reader have one Owner, and He has sent a Book, shown a road and told people whose road it is. A few verses later, in 14:8, Musa (AS) tells his people that if they and everyone on earth were to disbelieve, Allah would still be free of need and praiseworthy. So the call is not for His benefit. It is for the one who hears it, and an answer can begin today with one line of His Book, recited, understood and lived.",
            "bn": "শেষে যা থাকে, তা একটা সম্পর্ক। আসমান, জমিন আর এ আয়াতের পাঠক, সবার মালিক একজন। তিনি কিতাব পাঠিয়েছেন, পথ দেখিয়েছেন, পথটা কার তা-ও জানিয়ে দিয়েছেন। কয়েক আয়াত পরে, ১৪:৮-এ, মূসা (আঃ) তাঁর কওমকে বলেন, তারা আর পৃথিবীর সবাই মিলে কুফরি করলেও আল্লাহ অভাবমুক্ত, প্রশংসিত। তাই এ ডাক তাঁর নিজের লাভের জন্য নয়, যে শোনে তার জন্য। সাড়া দেওয়া শুরু হতে পারে আজই, তাঁর কিতাবের একটা লাইন দিয়ে: তিলাওয়াত করে, বুঝে, জীবনে এনে।"
          }
        ]
      }
    ]
  },
  "14:3": {
    "sections": [
      {
        "h": {
          "en": "Woe, Then Its Reasons",
          "bn": "দুর্ভোগ, তারপর তার কারণ"
        },
        "p": [
          {
            "en": "The verse does not open a new subject. 14:2 closed with woe for the disbelievers from a severe punishment, and 14:3 says who they are by what they do. Ma'arif al-Qur'an reads it as naming three states in which the deniers of the Qur'an are found, three distinct traits of character: they prefer this life to the next, they turn others from Allah's way, and they seek crookedness in it. A closing clause then states where those traits lead.",
            "bn": "আয়াতটি নতুন কোনো প্রসঙ্গ শুরু করে না। ১৪:২ শেষ হয়েছিল কাফিরদের জন্য কঠিন শাস্তির দুর্ভোগের ঘোষণায়। ১৪:৩ বলে দেয় তারা কারা, তাদের কাজ দিয়ে চিনিয়ে। মাআরিফুল কুরআন এখানে কুরআন অস্বীকারকারীদের তিনটি অবস্থা দেখতে পায়, তিনটি আলাদা চারিত্রিক বৈশিষ্ট্য: তারা পরকালের চেয়ে দুনিয়ার জীবনকে বেশি পছন্দ করে, অন্যদের আল্লাহর পথ থেকে ফিরিয়ে রাখে, আর সে পথে বক্রতা খোঁজে। শেষ বাক্যটি জানায়, এই স্বভাব তাদের কোথায় নিয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi records three ways of parsing the opening word, alladhina, 'those who'. It may describe al-kafirin at the end of 14:2, making the two verses one sentence; it may be the predicate of an unstated 'they are'; or it may begin a fresh sentence whose predicate is ula'ika, 'those', in the last clause. The meaning hardly moves. On any parsing, the people under the woe of 14:2 are the people drawn here, and at-Tabari, reaching the end of the verse, names them plainly: these disbelievers who prefer the life of this world to the Hereafter.",
            "bn": "শুরুর শব্দ আল্লাযীনা, অর্থাৎ 'যারা', কীভাবে বাক্যে বসে, তার তিনটি ব্যাখ্যা কুরতুবী উল্লেখ করেন। এক, এটা ১৪:২-এর শেষ শব্দ আল-কাফিরীনের বিশেষণ, ফলে দুই আয়াত মিলে একটি বাক্য। দুই, এর আগে 'তারা হলো' কথাটা উহ্য আছে। তিন, এখান থেকে নতুন বাক্য শুরু, যার বিধেয় শেষ অংশের উলাইকা, 'ওরাই'। অর্থে তেমন কোনো ফারাক হয় না। যেভাবেই পড়া হোক, ১৪:২-এর দুর্ভোগ যাদের উপর, এখানে তাদেরই ছবি। তাবারীও আয়াতের শেষে এসে তাদের নাম সোজাসুজি বলে দেন: এরা সেই কাফির, যারা আখিরাতের চেয়ে দুনিয়ার জীবনকে বেশি পছন্দ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding This Life Dearer",
          "bn": "দুনিয়ার জীবনকে বেশি প্রিয় ভাবা"
        },
        "p": [
          {
            "en": "Yastahibbuna is built on the root of love, h-b-b, yet the commentators gloss it with verbs of choosing. At-Tabari: they choose the life of this world, its enjoyment and their acts of disobedience to Allah in it, over obedience to Allah and the deeds that bring them near His pleasure and benefit them in the Hereafter. Al-Baghawi and al-Qurtubi give the single word yakhtaruna, they choose. Al-Muyassar puts the contrast into two adjectives: they choose the passing life of this world and leave the Hereafter, which lasts.",
            "bn": "ইয়াসতাহিব্বূনা শব্দের মূল ভালোবাসার ধাতু হ-ব-ব। তবু তাফসীরকারেরা এর ব্যাখ্যা দেন বেছে নেওয়ার ক্রিয়া দিয়ে। তাবারীর ভাষায়, তারা দুনিয়ার জীবন, তার ভোগের সামগ্রী আর সেখানে আল্লাহর নাফরমানিকে বেছে নেয়। বিনিময়ে ছেড়ে দেয় আল্লাহর আনুগত্য আর সেই আমল, যা তাদের আল্লাহর সন্তুষ্টির কাছে নিয়ে যেত এবং আখিরাতে কাজে আসত। বাগাভী আর কুরতুবী একটি শব্দেই বলেন: ইয়াখতারূনা, তারা বেছে নেয়। মুয়াসসার পার্থক্যটা দুটি বিশেষণে ধরে দেয়: তারা ক্ষণস্থায়ী দুনিয়াকে বেছে নেয় আর চিরস্থায়ী আখিরাতকে ছেড়ে দেয়।"
          },
          {
            "en": "Ibn Kathir describes an active ranking: they put this life first and prefer it, they work for this world and have forgotten the Hereafter, leaving it behind their backs. As-Sa'di describes a settled state instead: they are content with it and at ease in it, and heedless of the abode to come. Ma'arif al-Qur'an traces the consequence: such people will accept any loss in the Hereafter for the sake of a worldly gain or comfort, because their craving for this life has blinded them, so they stay content in darkness.",
            "bn": "ইবন কাসীরের বর্ণনায় এটা সক্রিয় এক বাছাই: তারা দুনিয়াকে আগে রাখে, তাকেই প্রাধান্য দেয়, দুনিয়ার জন্য খাটে আর আখিরাতকে ভুলে পিঠের পেছনে ফেলে রাখে। সা'দী দেখান এক স্থির অবস্থা: তারা দুনিয়াতেই সন্তুষ্ট, তাতেই নিশ্চিন্ত, আর পরকালের ঘর সম্পর্কে উদাসীন। মাআরিফুল কুরআন এর পরিণতিটা খুলে বলে। এমন মানুষ দুনিয়ার সামান্য লাভ বা আরামের জন্য আখিরাতের যেকোনো ক্ষতি মেনে নেয়। দুনিয়ার লালসা তাদের চোখ ঢেকে দিয়েছে, তাই অন্ধকারেই তারা খুশি থাকে।"
          },
          {
            "en": "Al-Qurtubi adds a different angle under 'it is said': they seek this world by a way that is not its own, since Allah's favour is sought only through obeying Him and never through disobeying Him. At-Tabari reports that the grammarians differed over why 'ala, 'over', follows this verb. Some Basran grammarians held that the verb is joined to it as a particle standing for another, as Arabs say darabuhu fi s-sayf, 'they struck him in the sword', meaning with it. Others said the verb carries the sense of yu'thiruna, 'they prefer', which does take 'ala.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরেকটি দিক যোগ করেন: তারা দুনিয়াকে খোঁজে তার নিজের পথে নয়, ভুল পথে। কারণ আল্লাহর অনুগ্রহ কেবল তাঁর আনুগত্যের মাধ্যমেই চাওয়া যায়, তাঁর নাফরমানি করে কখনো নয়। তাবারী জানান, এই ক্রিয়ার পরে 'আলা, অর্থাৎ 'উপরে', কেন এল, তা নিয়ে আরবি ভাষাবিদদের মতভেদ আছে। বসরার কিছু ব্যাকরণবিদের মতে, একটি অব্যয় এখানে আরেকটির জায়গায় বসেছে। আরবরা যেমন বলে দারাবূহু ফিস সাইফ, 'তারা তাকে তলোয়ারে মারল', মানে তলোয়ার দিয়ে। অন্যরা বলেন, ক্রিয়াটি এখানে ইউ'সিরূনা, 'তারা প্রাধান্য দেয়', অর্থ বহন করছে, আর সেই ক্রিয়া 'আলা নিয়েই বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Barring the Road to Others",
          "bn": "অন্যের পথ আটকে দেওয়া"
        },
        "p": [
          {
            "en": "The second trait turns from the self to other people. At-Tabari explains wa-yasudduna 'an sabili llah as preventing whoever wanted to believe in Allah and follow His Messenger in what he brought from Allah. Al-Baghawi says they keep people from accepting Allah's religion, and al-Muyassar that they keep them from following it. Ibn Kathir defines the way itself as following the messengers. Al-Qurtubi says they turn people away from it, and gives as the view of Ibn 'Abbas and others that the way is the religion of Allah which the messengers brought.",
            "bn": "দ্বিতীয় স্বভাবটি নিজের গণ্ডি ছেড়ে অন্য মানুষের দিকে যায়। ওয়া ইয়াসুদ্দূনা 'আন সাবীলিল্লাহ-র ব্যাখ্যায় তাবারী বলেন, যে আল্লাহর উপর ঈমান আনতে চায় আর রসূল আল্লাহর কাছ থেকে যা এনেছেন তাতে তাঁকে অনুসরণ করতে চায়, তারা তাকে বাধা দেয়। বাগাভীর মতে তারা মানুষকে আল্লাহর দীন কবুল করা থেকে আটকায়। মুয়াসসার বলে, দীন মেনে চলা থেকে আটকায়। ইবন কাসীর পথটার সংজ্ঞা দেন: রসূলদের অনুসরণ। কুরতুবী বলেন, তারা মানুষকে সে পথ থেকে ফিরিয়ে দেয়। আর পথ মানে রসূলদের আনা আল্লাহর দীন, এটা তিনি ইবন আব্বাস ও অন্যদের মত হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di describes the way as the road Allah set up for His servants and made clear in His books and on the tongues of His messengers, and says that those who block it have openly broken with their Master in enmity and war. Ma'arif al-Qur'an reads the step from the first trait to the second as injustice heaped on injustice. Such people are content to stay in the layers of darkness they chose for themselves, and then, to hide their own error, they keep others too from the broad road of light, the way of Allah.",
            "bn": "সা'দীর বর্ণনায় এ সেই পথ, যা আল্লাহ তাঁর বান্দাদের জন্য স্থাপন করেছেন এবং তাঁর কিতাবগুলোতে ও রসূলদের মুখে স্পষ্ট করে দিয়েছেন। তিনি বলেন, যারা এ পথ আটকায়, তারা শত্রুতা আর যুদ্ধ নিয়ে নিজেদের মালিকের সঙ্গে প্রকাশ্যে সম্পর্ক ছিন্ন করেছে। মাআরিফুল কুরআন প্রথম স্বভাব থেকে দ্বিতীয়টিতে যাওয়াকে দেখে জুলুমের উপর জুলুম হিসেবে। নিজেদের বেছে নেওয়া অন্ধকারের স্তরে থাকতেই তারা রাজি। তারপর নিজেদের ভুল ঢাকতে তারা অন্যদেরও আলোর প্রশস্ত পথ থেকে, অর্থাৎ আল্লাহর পথ থেকে আটকে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting a Straight Road Bent",
          "bn": "সোজা পথকে বাঁকা দেখতে চাওয়া"
        },
        "p": [
          {
            "en": "Wa-yabghunaha 'iwajan, and they seek it crooked, draws the widest spread of readings. Ibn Kathir: they would love Allah's way to be crooked, leaning and swerving, while it is straight in itself, and neither those who oppose it nor those who abandon it can harm it. Ma'arif al-Qur'an gives a first sense which it credits to Ibn Kathir: they are always on the lookout for some crookedness or fault in the straight path, to win an occasion to raise an objection or throw a taunt. On this reading the bend exists only in their wish.",
            "bn": "ওয়া ইয়াবগূনাহা 'ইওয়াজা, আর তারা তাতে বক্রতা খোঁজে। এই অংশেই ব্যাখ্যার বৈচিত্র্য সবচেয়ে বেশি। ইবন কাসীর বলেন, তারা চায় আল্লাহর পথ বাঁকা হোক, হেলে পড়ুক, সরে যাক। অথচ পথটা নিজে সোজা, যে তার বিরোধিতা করে বা তাকে ছেড়ে যায়, কেউ তার কোনো ক্ষতি করতে পারে না। মাআরিফুল কুরআন প্রথম যে অর্থটি দেয়, তা ইবন কাসীরের বলে উল্লেখ করে: তারা সবসময় ওই সোজা পথে কোনো বাঁক বা খুঁত খুঁজে বেড়ায়, যাতে আপত্তি তোলার বা খোঁচা দেওয়ার একটা সুযোগ মেলে। এই পাঠে বক্রতাটা আছে শুধু তাদের ইচ্ছার মধ্যে।"
          },
          {
            "en": "Others place the bend in what they do to the way. At-Tabari: they seek Allah's way, which is the religion He sent His Messenger with, 'iwajan, meaning distortion and alteration by lies and falsehood. Al-Qurtubi: they seek a swerve and slant in it so that it agrees with their desires and serves their needs and aims; al-Muyassar likewise: they want it a crooked road to suit their desires. As-Sa'di reads it as a campaign of image: they are eager to make the way look disgraceful and ugly, so as to drive people away from it.",
            "bn": "অন্যরা বক্রতাটা দেখেন পথের সঙ্গে তাদের আচরণে। তাবারীর মতে, আল্লাহর পথ মানে সেই দীন, যা দিয়ে তিনি তাঁর রসূলকে পাঠিয়েছেন। তারা তাতে 'ইওয়াজ খোঁজে, অর্থাৎ মিথ্যা আর বানোয়াট কথা দিয়ে তাকে বিকৃত ও বদলে দিতে চায়। কুরতুবী বলেন, তারা তাতে এমন বাঁক আর হেলে পড়া খোঁজে, যাতে তা তাদের খেয়ালখুশির সঙ্গে মেলে আর তাদের প্রয়োজন ও উদ্দেশ্য পূরণ করে। মুয়াসসারও একই কথা বলে: নিজেদের মর্জির সঙ্গে মেলাতে তারা পথটাকে বাঁকা চায়। সা'দী একে দেখেন ভাবমূর্তি নষ্টের চেষ্টা হিসেবে। তারা পথটাকে হেয় আর কুৎসিত করে দেখাতে উঠেপড়ে লাগে, যাতে মানুষ তা থেকে দূরে সরে যায়।"
          },
          {
            "en": "Al-Baghawi first explains it as seeking the way while swerving from its true course, then records under 'it is said' that the pronoun -ha refers to this world: they seek the world by a path that bends away from the truth, towards what is forbidden. Al-Qurtubi notes that sabil, 'way', is treated as both masculine and feminine; the pronoun that points back to it here is feminine. At-Tabari and al-Qurtubi add a word note: 'iwaj, with an i, is used for religion, land and whatever does not stand upright, while 'awaj, with an a, is used for upright things such as a wall or a spear.",
            "bn": "বাগাভী প্রথমে বলেন, তারা পথটা খোঁজে আসল লক্ষ্য থেকে সরে গিয়ে। তারপর 'বলা হয়' বলে আরেকটি মত আনেন: -হা সর্বনামটি দুনিয়ার দিকে ফিরেছে। অর্থাৎ তারা দুনিয়াকে খোঁজে সত্য থেকে সরে যাওয়া পথে, হারামের দিকে। কুরতুবী মনে করিয়ে দেন, সাবীল বা 'পথ' শব্দটি পুংলিঙ্গ ও স্ত্রীলিঙ্গ দুভাবেই ব্যবহৃত হয়। এখানে তার দিকে ফেরা সর্বনামটি স্ত্রীলিঙ্গ। তাবারী আর কুরতুবী শব্দটির একটি সূক্ষ্ম দিকও দেখান। 'ইওয়াজ, প্রথম অক্ষরে ই-কার দিয়ে, বলা হয় দীন, জমি আর যা খাড়া হয়ে দাঁড়িয়ে থাকে না তার বেলায়। আর 'আওয়াজ, আ-কার দিয়ে, বলা হয় খাড়া জিনিসের বেলায়, যেমন দেয়াল বা বর্শা।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving With the Answer Ready",
          "bn": "উত্তর হাতে নিয়ে কিতাবের কাছে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives a second sense of the same phrase, which it draws from Tafsir al-Qurtubi: these people keep searching the way of Allah, meaning the Qur'an and the Sunnah, for something that agrees with their own ideas and wishes, so that they can present it as proof that their position is true. Ma'arif then describes the procedure behind it. An idea is formed first, out of a person's own error or under some outside influence; the texts are then combed for support, and any word that seems to fit is taken as a Qur'anic proof.",
            "bn": "মাআরিফুল কুরআন একই অংশের দ্বিতীয় একটি অর্থ দেয়, যা তাফসীরে কুরতুবী থেকে নেওয়া। এরা আল্লাহর পথ, মানে কুরআন ও সুন্নাহ, ঘেঁটে এমন কিছু খোঁজে, যা তাদের নিজেদের ধারণা আর ইচ্ছার সঙ্গে মেলে। উদ্দেশ্য, সেটাকে নিজেদের অবস্থান সঠিক হওয়ার দলিল হিসেবে দেখানো। তারপর মাআরিফ এর পেছনের পদ্ধতিটা বর্ণনা করে। আগে একটা ধারণা দাঁড় করানো হয়, নিজের ভুল থেকে কিংবা বাইরের কোনো প্রভাবে। তারপর সেটার সমর্থন পেতে কিতাব আর সুন্নাহ তন্ন তন্ন করে খোঁজা হয়। কোনো শব্দ একটু মিলে গেলেই সেটাকে কুরআনের দলিল ধরে নেওয়া হয়।"
          },
          {
            "en": "Ma'arif calls this method wrong in principle and states the alternative as a believer's duty: first empty the mind of personal ideas and wishes, then consult the Book of Allah and the Sunnah of His Prophet ﷺ, and let whatever is clearly established there become his creed. The point is about the order of approach, not about any named party. The first asks the text a question; the second presses it to repeat an answer already decided. On this reading, the second is what seeking the way crooked looks like.",
            "bn": "মাআরিফ বলে, এ পদ্ধতি মূলেই ভুল। মুমিনের দায়িত্ব হলো উল্টোটা। প্রথমে নিজের ধারণা আর ইচ্ছা থেকে মনকে খালি করতে হবে। তারপর আল্লাহর কিতাব আর তাঁর নবী ﷺ-এর সুন্নাহর কাছে যেতে হবে। সেখানে যা স্পষ্টভাবে প্রমাণিত হয়, সেটাই হবে তার আকীদা। কথাটা কোনো নির্দিষ্ট দলকে নিয়ে নয়, কোন ক্রমে কিতাবের কাছে যাওয়া হচ্ছে তা নিয়ে। একভাবে আমরা কিতাবকে প্রশ্ন করি আর উত্তর শুনি। অন্যভাবে আগেই ঠিক করে রাখা উত্তরটা তার মুখ থেকে বের করিয়ে নিতে চাই। এই পাঠ অনুযায়ী দ্বিতীয়টিই পথে বক্রতা খোঁজার চেহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Distance Measured From Truth",
          "bn": "সত্য থেকে মাপা দূরত্ব"
        },
        "p": [
          {
            "en": "Ula'ika fi dalalin ba'id: those are in far error. At-Tabari spells out the image of distance: they are in a going-away from the truth that is far, a course taken without guidance, a swerving from the straight line of the road. Al-Qurtubi keeps it short: a going-away from the truth, far from it. Al-Muyassar measures the distance twice: astray from the truth, and far from every means of guidance.",
            "bn": "উলাইকা ফী দালালিম বা'ঈদ: ওরাই রয়েছে বহু দূরের গোমরাহিতে। তাবারী দূরত্বের ছবিটা খুলে বলেন: তারা সত্য থেকে অনেক দূরে সরে গেছে, হিদায়াত ছাড়াই একটা পথ ধরেছে, রাস্তার সোজা রেখা থেকে বেঁকে গেছে। কুরতুবী সংক্ষেপে বলেন: সত্য থেকে সরে যাওয়া, তা থেকে বহু দূরে। মুয়াসসার দূরত্বটা দুবার মাপে: সত্য থেকে পথভ্রষ্ট, আর হিদায়াতের সব উপায় থেকে দূরে।"
          },
          {
            "en": "As-Sa'di gives the reason the distance is so great: they went astray and led others astray, and set themselves against Allah and His Messenger and fought them, so what error could be further than this? Ibn Kathir says that in seeking the way crooked they are in ignorance and in error far from the truth, and no setting right is to be hoped for them while their state is this. Ma'arif al-Qur'an says they have strayed so far that returning has become difficult. Ibn Kathir's qualifier matters: the hope is withheld for as long as that state lasts.",
            "bn": "দূরত্বটা এত বেশি কেন, সা'দী তার কারণ বলেন: তারা নিজেরা পথ হারিয়েছে, অন্যদেরও পথ হারিয়েছে, আল্লাহ ও তাঁর রসূলের বিরুদ্ধে দাঁড়িয়েছে, তাঁদের সঙ্গে লড়েছে। এর চেয়ে দূরের গোমরাহি আর কী হতে পারে? ইবন কাসীর বলেন, পথকে বাঁকা দেখার এই চেষ্টায় তারা অজ্ঞতা আর সত্য থেকে বহু দূরের গোমরাহিতে আছে। আর তাদের অবস্থা যতক্ষণ এমন, ততক্ষণ তাদের সংশোধনের আশা করা যায় না। মাআরিফুল কুরআন বলে, তারা এত দূরে চলে গেছে যে ফিরে আসা কঠিন হয়ে পড়েছে। ইবন কাসীরের শর্তটা খেয়াল করার মতো: আশা থামিয়ে রাখা হয়েছে কেবল ওই অবস্থা যতদিন থাকে, ততদিনের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Road, Walked Forward",
          "bn": "একই পথ, সামনের দিকে চলা"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment with the mirror image. The people of faith, he says, are the reverse of these: they believe in Allah and His signs, they prefer the Hereafter to this world, they call to Allah's way and present it in its best light as far as they are able, and they make its straightness plain. Each trait is answered in turn. Love of the next life replaces love of this world, inviting replaces barring, and showing the road straight replaces wanting it bent.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন উল্টো ছবিটা দেখিয়ে। ঈমানদাররা, তিনি বলেন, এদের ঠিক বিপরীত। তারা আল্লাহ ও তাঁর আয়াতের উপর ঈমান আনে, দুনিয়ার চেয়ে আখিরাতকে বেশি প্রিয় ভাবে, আল্লাহর পথের দিকে ডাকে, যতটা পারে পথটাকে সুন্দর করে তুলে ধরে, আর তার সোজা হওয়াটা মানুষের সামনে স্পষ্ট করে। তিনটি স্বভাবের প্রতিটির জবাব এখানে আছে। দুনিয়ার ভালোবাসার জায়গায় আখিরাতের ভালোবাসা, পথ আটকানোর জায়গায় পথে ডাকা, আর পথকে বাঁকা চাওয়ার জায়গায় তার সোজা রূপটা দেখানো।"
          },
          {
            "en": "The way does not depend on its defenders for its straightness. Ibn Kathir has already said that it is straight in itself and that no one who opposes or abandons it harms it. As-Sa'di, right after describing the effort to make it look ugly, answers with the wording of 9:32: but Allah refuses except to complete His light, even if the disbelievers dislike it. What the believer adds is not straightness but visibility: the call, the fair presentation, the plain showing that as-Sa'di names. The road is kept by Allah; whether others can see it clearly is partly in our hands.",
            "bn": "পথের সোজা থাকা তার রক্ষকদের উপর নির্ভর করে না। ইবন কাসীর আগেই বলেছেন, পথ নিজেই সোজা, যে তার বিরোধিতা করে বা তাকে ছেড়ে যায়, কেউ তার ক্ষতি করতে পারে না। সা'দী পথটাকে কুৎসিত দেখানোর চেষ্টার কথা বলার পরপরই ৯:৩২-এর ভাষায় জবাব দেন: কিন্তু আল্লাহ তাঁর নূরকে পূর্ণ না করে ছাড়বেন না, কাফিররা তা যতই অপছন্দ করুক। মুমিন পথটাকে সোজা বানায় না, সোজা পথটা মানুষের চোখে স্পষ্ট করে। সা'দীর ভাষায় এ কাজ হলো ডাকা, সুন্দর করে তুলে ধরা আর পরিষ্কার করে দেখানো। পথের হেফাজত আল্লাহর হাতে। অন্যরা তা স্পষ্ট দেখতে পাবে কিনা, তার কিছুটা আমাদের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Traits to Check Within",
          "bn": "নিজের ভেতরে তিন স্বভাবের খোঁজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi widens the frame: everyone who prefers this world and its glitter, loves to stay in its comforts above the comforts of the Hereafter, and turns people from Allah's way, is included in this verse. Ma'arif al-Qur'an, citing him, says the three traits are tied here to disbelievers but carry a warning for Muslims too, so a reader does well to look for them in himself first. It lists them: loving worldly life over concern for the Hereafter to the point of avoiding the light of faith; keeping people from Allah's way; and misreading the Qur'an and Sunnah to fit personal ideas and wishes.",
            "bn": "কুরতুবী পরিসরটা বড় করেন। যে-ই দুনিয়া আর তার চাকচিক্যকে প্রাধান্য দেয়, আখিরাতের নিয়ামতের চেয়ে দুনিয়ার আরামে টিকে থাকা বেশি পছন্দ করে, আর মানুষকে আল্লাহর পথ থেকে ফিরিয়ে দেয়, সে এই আয়াতের আওতায় পড়ে। মাআরিফুল কুরআন তাঁর বরাতে বলে, তিনটি স্বভাব এখানে কাফিরদের সঙ্গে জোড়া হলেও এতে মুসলিমদের জন্যও সতর্কবাণী আছে। তাই পাঠকের উচিত আগে নিজের ভেতরে এগুলো খুঁজে দেখা। তালিকাটাও সে দেয়: আখিরাতের চিন্তার উপরে দুনিয়ার ভালোবাসাকে এতটা তোলা যে ঈমানের আলো এড়িয়ে চলা শুরু হয়; মানুষকে আল্লাহর পথ থেকে আটকানো; আর নিজের ধারণা ও ইচ্ছার মাপে কুরআন-সুন্নাহর ভুল ব্যাখ্যা করা।"
          },
          {
            "en": "Al-Qurtubi supports this with a saying of the Prophet ﷺ about misguiding leaders, which he calls sound but gives without naming a collection and in slightly different wording. At-Tirmidhi records it from Thawban: \"I only fear for my Ummah from the misguiding A'immah.\" In the same entry Thawban also reports: \"There will never cease to be a group from my Ummah manifest upon the truth, they will not be harmed by those who forsake them until Allah's Decree comes.\" At-Tirmidhi grades it hasan sahih (Tirmidhi 2229). It is a general narration that al-Qurtubi brings to the verse, not one reported as attached to its revelation.",
            "bn": "কুরতুবী এর সমর্থনে পথভ্রষ্টকারী নেতাদের নিয়ে নবী ﷺ-এর একটি বাণী আনেন। তিনি একে সহীহ বলেন, তবে কোনো সংকলনের নাম বলেন না, আর তাঁর শব্দও সামান্য ভিন্ন। তিরমিযী এটি সাওবান (রাঃ) থেকে বর্ণনা করেছেন: \"আমি আমার উম্মতের ব্যাপারে কেবল পথভ্রষ্টকারী নেতাদের ভয় করি।\" (আমাদের অনুবাদ) একই বর্ণনায় সাওবান (রাঃ) আরও জানান: \"আমার উম্মতের একটি দল সবসময় সত্যের উপর প্রকাশ্যে টিকে থাকবে। যারা তাদের ছেড়ে যাবে, তারা তাদের কোনো ক্ষতি করতে পারবে না, যতক্ষণ না আল্লাহর ফয়সালা আসে।\" (আমাদের অনুবাদ) তিরমিযী একে হাসান সহীহ বলেছেন (তিরমিযী ২২২৯)। এটি একটি সাধারণ বর্ণনা, যা কুরতুবী আয়াতের সঙ্গে যুক্ত করেছেন। আয়াত নাজিলের সঙ্গে এর সম্পর্কের কোনো বর্ণনা নেই।"
          },
          {
            "en": "This needs saying plainly. The verse describes those who prefer this life and bar Allah's way, the disbelievers the text itself names, and it licenses nothing against any living person or community. Al-Qurtubi's widening and Ma'arif's list are an invitation to look inward, not a register for sorting other people. Read that way, the verse leaves three honest questions: what gives way in me when this life and the next pull against each other, whom my words and habits draw towards the road or turn back from it, and whether I come to the Qur'an to learn or to be agreed with.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে তাদের, যারা দুনিয়ার জীবনকে প্রাধান্য দেয় আর আল্লাহর পথ আটকায়, অর্থাৎ সেই কাফিরদের, যাদের কথা আয়াত নিজেই বলেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কুরতুবীর পরিসর বাড়ানো আর মাআরিফের তালিকা নিজের ভেতরে তাকানোর আহ্বান, অন্যদের বাছাই করার খাতা নয়। এভাবে পড়লে আয়াতটি তিনটি সৎ প্রশ্ন রেখে যায়। দুনিয়া আর আখিরাত যখন দুদিকে টানে, আমার ভেতরে কোনটা হার মানে? আমার কথা আর অভ্যাস কাকে পথের দিকে টানে, কাকে ফিরিয়ে দেয়? আর আমি কুরআনের কাছে যাই শিখতে, নাকি সায় পেতে?"
          }
        ]
      }
    ]
  },
  "14:4": {
    "sections": [
      {
        "h": {
          "en": "A Rule Between Two Missions",
          "bn": "দুই দায়িত্বের মাঝে এক নিয়ম"
        },
        "p": [
          {
            "en": "Wa-ma arsalna min rasulin illa bi-lisani qawmihi: and We sent no messenger except in the language of his people. The surah opened with a Book given to the Prophet ﷺ to bring mankind out of darknesses into light (14:1). The next verse, 14:5, sends Musa (AS) to bring out his own people. Between the two missions stands a rule about every messenger. At-Tabari words it as an address: to no nation before you, O Muhammad, and before your people, did We send a messenger except in that nation's own tongue.",
            "bn": "ওয়ামা আরসালনা মিন রাসূলিন ইল্লা বিলিসানি কাওমিহি: আমি কোনো রাসূলকেই তাঁর জাতির ভাষা ছাড়া পাঠাইনি। সূরার শুরুতে নবী ﷺ-কে কিতাব দেওয়া হয়েছে, যেন তিনি মানবজাতিকে অন্ধকার থেকে আলোয় আনেন (১৪:১)। পরের আয়াত ১৪:৫-এ মূসা (আঃ)-কে পাঠানো হচ্ছে তাঁর নিজের জাতিকে বের করে আনতে। এই দুই দায়িত্বের মাঝখানে এসেছে সব রাসূলের বেলায় খাটে এমন এক নিয়ম। তাবারী কথাটি সম্বোধনের ভঙ্গিতে বলেন: হে মুহাম্মাদ, আপনার আগে ও আপনার জাতির আগে যে জাতির কাছেই রাসূল পাঠিয়েছি, পাঠিয়েছি সেই জাতির নিজের ভাষায়।"
          },
          {
            "en": "Three of the commentaries read here begin with kindness. Ibn Kathir calls it part of Allah's lutf, His gentleness, towards His creation: He sends them messengers from among themselves, in their languages, so that they understand what those messengers want and what they were sent with. As-Sa'di uses the same word, lutf. Ma'arif al-Qur'an speaks of a particular blessing and ease. So before the verse says anything about who accepts and who strays, it says how near the message was brought to those who heard it.",
            "bn": "এখানে পড়া তাফসীরগুলোর তিনটি শুরু করে দয়ার কথা দিয়ে। ইবন কাসীর একে বলেন সৃষ্টির প্রতি আল্লাহর লুতফ, মানে কোমল অনুগ্রহ: তিনি মানুষের কাছে তাদেরই মধ্য থেকে, তাদেরই ভাষায় রাসূল পাঠান, যেন রাসূলেরা কী চান আর কী নিয়ে এসেছেন তা তারা বুঝতে পারে। সা'দীও একই লুতফ শব্দ ব্যবহার করেন। মাআরিফুল কুরআন বলে বিশেষ নিয়ামত ও সহজতার কথা। কে মানল আর কে পথ হারাল, সে প্রসঙ্গ আসার আগেই তাই জানা গেল, শ্রোতাদের কত কাছে বার্তা আনা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Lisan, Whichever Language It Was",
          "bn": "লিসান, সে যে ভাষাই হোক"
        },
        "p": [
          {
            "en": "Lisan is the tongue, and here the commentators take it as language. Al-Baghawi and al-Qurtubi both gloss it bi-lughatihim, in their language. Al-Qurtubi asks why the word is singular when it is attached to a whole people, and answers that language is meant, a generic noun that covers the few and the many. At-Tabari relays Qatada's gloss: in the language of his people, whatever it was. The verse names no language. It states a rule that held for each of them.",
            "bn": "লিসান মানে জিহ্বা, আর এখানে তাফসীরকারেরা এর অর্থ করেন ভাষা। বাগাভী ও কুরতুবী দুজনেই বলেন বিলুগাতিহিম, তাদের ভাষায়। কুরতুবী একটা প্রশ্ন তোলেন: শব্দটি গোটা জাতির সঙ্গে যুক্ত, তবু একবচন কেন? তাঁর জবাব, এখানে উদ্দেশ্য ভাষা, আর তা এমন জাতিবাচক শব্দ যা অল্প ও বেশি দুটোকেই ধরে। তাবারী কাতাদার ব্যাখ্যা আনেন: তাঁর জাতির ভাষায়, তা যে ভাষাই হোক। আয়াতে কোনো ভাষার নাম নেই। আছে এক নিয়ম, যা প্রত্যেক ভাষার বেলায় খেটেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives an example: the messenger sent to speakers of Hebrew spoke Hebrew. It then adds that he might be born among them, or he might be born into another language and, by Allah's arrangement, learn theirs. Its case is Lut (AS). He migrated, married among the people of his new land, and their language became his own; then Allah made him a prophet to a region there. On this account the people are given a messenger they can understand, whatever his mother tongue was.",
            "bn": "মাআরিফুল কুরআন উদাহরণ দেয়: হিব্রুভাষীদের কাছে যে রাসূল এসেছেন, তাঁর ভাষাও ছিল হিব্রু। এরপর বলে, রাসূল সেই জাতির ঘরেই জন্মাতে পারেন, আবার অন্য ভাষায় জন্মে আল্লাহর ব্যবস্থায় তাদের ভাষা শিখেও নিতে পারেন। এর নমুনা লূত (আঃ)। তিনি হিজরত করেন, নতুন দেশের মানুষের মধ্যে বিয়ে করেন, তাদের ভাষা তাঁর নিজের ভাষা হয়ে যায়। তারপর আল্লাহ তাঁকে সেখানকার এক অঞ্চলের নবী করেন। এ ব্যাখ্যায় রাসূলের মাতৃভাষা যা-ই হোক, জাতি এমন রাসূল পায় যাঁর কথা তারা বোঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Foreign to Learn First",
          "bn": "আগে ভিনভাষা শিখতে হয়নি"
        },
        "p": [
          {
            "en": "Li-yubayyina lahum: so that he makes it clear to them. Makes what clear? At-Tabari: what Allah sent him with, His commands and His prohibitions. Al-Qurtubi: the matter of their religion. The Muyassar: the law of Allah. As-Sa'di: what they need. Al-Baghawi looks at it from the listeners' side, so that they understand from him. The glosses sit close together. The shared language serves a purpose, and the purpose is that a person should know what Allah asks.",
            "bn": "লিইউবাইয়িনা লাহুম: যেন তিনি তাদের কাছে স্পষ্ট করে দেন। কী স্পষ্ট করবেন? তাবারী বলেন, আল্লাহ তাঁকে যে আদেশ ও নিষেধ দিয়ে পাঠিয়েছেন তা। কুরতুবী বলেন, তাদের দ্বীনের বিষয়। মুয়াসসার বলে, আল্লাহর শরীয়ত। সা'দী বলেন, তাদের যা প্রয়োজন। বাগাভী তাকান শ্রোতাদের দিক থেকে: যেন তারা তাঁর কাছ থেকে বুঝে নিতে পারে। ব্যাখ্যাগুলো পরস্পরের খুব কাছাকাছি। ভাষা এক হওয়ার উদ্দেশ্য আছে। উদ্দেশ্যটি হলো, আল্লাহ কী চান মানুষ যেন তা জানতে পারে।"
          },
          {
            "en": "As-Sa'di imagines the opposite case. Had the messenger spoken another language, his people would have needed to learn it first, and only then could they have understood him. Ma'arif al-Qur'an pictures the same burden as translation: they would have had to translate the injunctions before grasping them, and even then a correct understanding would have stayed in doubt. The excuse some would have raised had the Book been foreign is the subject of 41:44, and how far the Prophet's ﷺ own task of making clear extends is taken up at 16:44.",
            "bn": "সা'দী উল্টো অবস্থাটা কল্পনা করেন। রাসূলের ভাষা যদি আলাদা হতো, তাঁর জাতিকে আগে সেই ভাষা শিখতে হতো, তারপর তাঁর কথা বুঝত। মাআরিফুল কুরআন একই বোঝা দেখে অনুবাদের দিক থেকে: বিধান বোঝার আগে তাদের তা অনুবাদ করে নিতে হতো, এরপরও ঠিক বোঝা হলো কি না সে সন্দেহ থেকে যেত। কিতাব ভিনভাষার হলে কেউ কেউ যে অজুহাত তুলত, তার আলোচনা আছে ৪১:৪৪ আয়াতের লেখায়। আর নবী ﷺ-এর নিজের স্পষ্ট করে দেওয়ার দায়িত্ব কতদূর, সে কথা আছে ১৬:৪৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Tongue, a Message for All",
          "bn": "ভাষা একটি, বার্তা সবার"
        },
        "p": [
          {
            "en": "A question follows at once, and al-Baghawi asks it: how can this be, when the Prophet ﷺ was sent to all creation? The answer he records is that the Prophet ﷺ was sent from among the Arabs, in their tongue, and the rest of the people follow on from them. Then he sent envoys out to the distant regions. As we read this answer, his people here are where the message began, not where it was meant to stop.",
            "bn": "সঙ্গে সঙ্গেই একটা প্রশ্ন ওঠে, আর বাগাভী সেটা তোলেন: নবী ﷺ তো সমগ্র সৃষ্টির কাছে প্রেরিত, তাহলে এটা কীভাবে হয়? তিনি যে জবাব আনেন তা হলো, নবী ﷺ প্রেরিত হয়েছেন আরবদের মধ্য থেকে, তাদের ভাষায়, আর বাকি মানুষ এতে তাদের অনুগামী। এরপর তিনি দূরের অঞ্চলগুলোতে দূত পাঠান। এ জবাব থেকে আমরা বুঝি, এ আয়াতে তাঁর জাতি বার্তার শুরুর জায়গা, থেমে যাওয়ার জায়গা নয়।"
          },
          {
            "en": "Al-Qurtubi answers from the other end. The verse gives non-Arabs or others no argument, because whoever has the Prophet's ﷺ message translated for him in a way he understands is bound by its proof; the reflection on 12:2 sets this out with the verse he cites, 34:28. He also brings a saying of the Prophet ﷺ in Muslim (153) that warns those who hear of him and do not believe. Its wording is at 11:17, and it licenses nothing against any living person or community.",
            "bn": "কুরতুবী জবাব দেন অন্য প্রান্ত থেকে। এ আয়াতে অনারব বা অন্য কারও পক্ষে কোনো অজুহাত নেই, কারণ নবী ﷺ-এর বার্তা যার কাছে তার বোঝার মতো করে অনুবাদ হয়ে পৌঁছেছে, তার উপর প্রমাণ কায়েম হয়ে গেছে। ১২:২ আয়াতের লেখায় কথাটি বিস্তারিত আছে, সঙ্গে আছে তাঁর আনা আয়াত ৩৪:২৮। তিনি মুসলিম (১৫৩) থেকে নবী ﷺ-এর একটি কথাও আনেন: যারা তাঁর কথা শুনেও ঈমান আনে না, তাদের জন্য সতর্কবাণী। তার পাঠ আছে ১১:১৭ আয়াতের লেখায়। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "Ibn Kathir calls the rule Allah's way with His creation: each prophet conveyed his message to his own nation, and Muhammad ﷺ was singled out with a message to all people. He cites 7:158, and the hadith of Jabir (RA) in the two Sahihs about five things given to no prophet before him, one of them this very scope. Muslim's wording of it is at 72:13. Ma'arif al-Qur'an reaches further: every new nation and every new language, until the Last Day, falls within his call.",
            "bn": "ইবন কাসীর এ নিয়মকে বলেন সৃষ্টির সঙ্গে আল্লাহর রীতি: প্রত্যেক নবী বার্তা পৌঁছাতেন নিজের উম্মতের কাছে, আর মুহাম্মাদ ﷺ-কে বিশেষভাবে দেওয়া হয়েছে সকল মানুষের জন্য রিসালাত। তিনি ৭:১৫৮ আয়াত আনেন। আরও আনেন দুই সহীহ গ্রন্থে জাবির (রাঃ)-এর হাদীস, যেখানে এমন পাঁচটি জিনিসের কথা আছে যা আগের কোনো নবীকে দেওয়া হয়নি, আর এই ব্যাপকতা তারই একটি। মুসলিমের পাঠটি আছে ৭২:১৩ আয়াতের লেখায়। মাআরিফুল কুরআন আরও দূরে তাকায়: কিয়ামত পর্যন্ত প্রতিটি নতুন জাতি ও প্রতিটি নতুন ভাষা তাঁর দাওয়াতের আওতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Envoys Who Translated",
          "bn": "যে দূতেরা অনুবাদ করতেন"
        },
        "p": [
          {
            "en": "Al-Baghawi describes those envoys in a few words: they called people to Allah, mighty and exalted, and translated for them in their own tongues. To us, the rule of the verse lives on in that clause. A general narration, not attached to this verse, lets us hear the same verb from a man who did such work. In al-Bukhari (87) Abu Jamra says that he used to interpret between Ibn 'Abbas (RA) and the people.",
            "bn": "সেই দূতদের কথা বাগাভী অল্প কথায় বলেন: তাঁরা মানুষকে মহান আল্লাহর দিকে ডাকতেন, আর তাদের নিজেদের ভাষায় তাদের জন্য অনুবাদ করে দিতেন। আমাদের চোখে আয়াতের নিয়মটি এই বাক্যে বেঁচে আছে। একটি সাধারণ বর্ণনায় একই ক্রিয়া শোনা যায় এমন একজনের মুখে, যিনি এ কাজ করতেন। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। বুখারীতে (৮৭) আবু জামরা বলেন, তিনি ইবন আব্বাস (রাঃ) ও মানুষের মধ্যে দোভাষীর কাজ করতেন।"
          },
          {
            "en": "What Ibn 'Abbas (RA) went on to tell is the visit of the delegation of 'Abd al-Qays. They could reach the Prophet ﷺ only in the sacred month, so they asked for teaching they could take home. He gave them a short list of commands and prohibitions, then told them to memorize these and pass them on to the people they had left behind. A longer report of the visit, with the commands, is at 8:41. As we see it, the ones who would explain it at home were people from that home.",
            "bn": "ওই বর্ণনায় ইবন আব্বাস (রাঃ) এরপর শোনান আবদুল কায়স গোত্রের প্রতিনিধিদলের আসার কথা। হারাম মাস ছাড়া নবী ﷺ-এর কাছে আসা তাদের পক্ষে সম্ভব ছিল না। তাই তারা এমন শিক্ষা চাইল, যা বাড়ি নিয়ে যেতে পারে। তিনি তাদের অল্প কয়েকটি আদেশ ও নিষেধ দিলেন। তারপর বললেন সেগুলো মুখস্থ রাখতে, আর যাদের পেছনে রেখে এসেছে তাদের জানিয়ে দিতে। এই সফরের একটি দীর্ঘ বর্ণনা, আদেশগুলোসহ, আছে ৮:৪১ আয়াতের লেখায়। আমাদের চোখে, বাড়ি ফিরে যারা বোঝাবে, তারা সেই বাড়িরই মানুষ।"
          },
          {
            "en": "Ma'arif al-Qur'an asks why there was not a separate Qur'an in every language. Allah had the power to do it, it says, but one Messenger, one Book and one law were meant to gather people, and many originals would have opened the door to alteration and scattered them. So the Book came in one language, its translations were to spread, and the scholars of each people were to teach it in that people's own speech. The Prophet's ﷺ command to convey even one verse, which it cites here, is quoted at 27:92.",
            "bn": "মাআরিফুল কুরআন প্রশ্ন তোলে, প্রত্যেক ভাষায় আলাদা কুরআন এল না কেন? আল্লাহর পক্ষে তা কঠিন ছিল না। কিন্তু উদ্দেশ্য ছিল এক রাসূল, এক কিতাব ও এক শরীয়তে মানুষকে একত্র করা। মূল কিতাব অনেকগুলো হলে বিকৃতির দরজা খুলে যেত, মানুষও ছড়িয়ে পড়ত। তাই কিতাব এল এক ভাষায়, এর অনুবাদ ছড়িয়ে পড়ার কথা, আর প্রত্যেক জাতির আলিমরা নিজেদের মানুষের ভাষায় তা শেখাবেন। একটি আয়াত হলেও পৌঁছে দেওয়ার যে আদেশ নবী ﷺ দিয়েছেন, এখানে তা আনা হয়েছে। তার পাঠ আছে ২৭:৯২ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Arabic as Key, Not Rank",
          "bn": "আরবি এখানে চাবি, মর্যাদার সিঁড়ি নয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws from the verse a lesson about learning: the sciences of Arabic which lead to making clear the words of Allah and of His Messenger ﷺ are sought after and loved by Allah, because what was sent down is not fully known without them. He makes an exception for people who no longer need them: those raised on Arabic until it is second nature, who can receive directly as the Companions (RA) did. As we read him, Arabic's value lies in what it opens. And by al-Qurtubi's answer above, a reader who has the message in a translation they understand has truly been reached.",
            "bn": "সা'দী এখান থেকে শেখার ব্যাপারে একটি শিক্ষা নেন। তাঁর মতে আয়াতটি দেখায়, আরবি ভাষার যেসব জ্ঞান আল্লাহর কথা ও তাঁর রাসূল ﷺ-এর কথা স্পষ্ট করার দিকে নিয়ে যায়, সেগুলো কাম্য এবং আল্লাহর কাছে প্রিয়। কারণ এগুলো ছাড়া নাযিল হওয়া বাণী পুরোপুরি জানা যায় না। তবে যাদের আর এসব লাগে না, তাদের তিনি আলাদা রাখেন: যারা আরবিতেই বেড়ে উঠেছে, আরবি যাদের স্বভাব হয়ে গেছে, তারা সাহাবীদের (রাঃ) মতো সরাসরি নিতে পারে। আমরা যেমন বুঝি, এখানে আরবির মূল্য এ ভাষা যা খুলে দেয় তার মধ্যে। আর কুরতুবীর আগের জবাব অনুযায়ী, যে পাঠক বোঝার মতো অনুবাদে বার্তাটি পেয়েছেন, তাঁর কাছেও তা সত্যিই পৌঁছেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds that scholars rose among non-Arab peoples and taught the Qur'an and Sunnah in their own languages, and that the service of non-Arabs to both was no less than that of Arabs. As we read it, the verse itself sets no language and no people above another. It says that each nation's own tongue was used to make Allah's message clear, and it licenses nothing against any living person or community for the way they speak. The variety of languages is itself a sign at 30:22, and 49:13 places nobility in taqwa.",
            "bn": "মাআরিফুল কুরআন আরও বলে, অনারব জাতিগুলোর মধ্যেও এমন আলিম উঠে এসেছেন যাঁরা নিজেদের ভাষায় কুরআন ও সুন্নাহ শিখিয়েছেন, আর এ দুইয়ের সেবায় অনারবদের অবদান আরবদের চেয়ে কম নয়। আমরা যেমন পড়ি, আয়াতটি নিজে কোনো ভাষা বা কোনো জাতিকে অন্যের উপরে তোলে না। এটি বলে, প্রত্যেক জাতির নিজের ভাষাতেই আল্লাহর বার্তা স্পষ্ট করা হয়েছে। কে কীভাবে কথা বলে, তা নিয়ে জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। ৩০:২২ আয়াতে ভাষার বৈচিত্র্য নিজেই এক নিদর্শন, আর ৪৯:১৩ আয়াতে সম্মানের মাপকাঠি তাকওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Explain, Not to Mislead",
          "bn": "পাঠানো বোঝাতে, পথ ভোলাতে নয়"
        },
        "p": [
          {
            "en": "Then the sentence turns: fa-yudillu llahu man yasha'u wa-yahdi man yasha', so Allah sends astray whom He wills and guides whom He wills. Is this also a purpose of the sending? At-Tabari and al-Qurtubi answer through grammar. The verb yudillu is raised, so it starts a new statement and is not joined to li-yubayyina before it. Al-Qurtubi gives the reason in plain words: the sending was for making clear, not for leading astray. He also allows, as a point of grammar and without naming anyone who recites it so, the verb to be joined; straying is then an outcome, as in 28:8, because they disbelieved when the message came.",
            "bn": "এরপর বাক্য মোড় নেয়: ফাইউদিল্লুল্লাহু মাইঁ ইয়াশাউ ওয়া ইয়াহদী মাইঁ ইয়াশা, অতঃপর আল্লাহ যাকে ইচ্ছা পথভ্রষ্ট করেন আর যাকে ইচ্ছা পথ দেখান। এটাও কি রাসূল পাঠানোর উদ্দেশ্য? তাবারী ও কুরতুবী উত্তর দেন ব্যাকরণ দিয়ে। ইউদিল্লু ক্রিয়াটির শেষে পেশ। তাই এখান থেকে নতুন কথা শুরু, আগের লিইউবাইয়িনার সঙ্গে এটি জোড়া নয়। কুরতুবী কারণটা সোজা কথায় বলেন: রাসূল পাঠানো হয়েছে স্পষ্ট করার জন্য, পথ ভোলানোর জন্য নয়। ক্রিয়াটিকে আগের সঙ্গে জোড়ার সুযোগও তিনি রাখেন। কথাটা তিনি বলেন ব্যাকরণের দিক থেকে, এভাবে পড়েছেন এমন কারও নাম নেন না। তখন পথ হারানো হবে পরিণতি, যেমন ২৮:৮ আয়াতে, কারণ বার্তা আসার পর তারা তা অস্বীকার করেছে।"
          },
          {
            "en": "Ibn Kathir fixes the order of events. Allah sends astray and guides, he says, after the explanation and after the proof has been established over them. As-Sa'di has the same sequence: the messenger makes things clear, the proof stands, and then come these words. As we read it, then, the verse does not picture people lost because nobody told them, or because they were told in a language they could not follow.",
            "bn": "ঘটনার ক্রম ঠিক করে দেন ইবন কাসীর। তিনি বলেন, আল্লাহ পথভ্রষ্ট করেন ও পথ দেখান স্পষ্ট বর্ণনার পরে, তাদের উপর প্রমাণ কায়েম হওয়ার পরে। সা'দীর কথাতেও একই ধারা: রাসূল স্পষ্ট করে দেন, প্রমাণ দাঁড়িয়ে যায়, তারপর আসে এই কথাগুলো। আমরা যেমন পড়ি, কেউ জানায়নি বলে মানুষ হারিয়ে গেল, বা এমন ভাষায় জানানো হলো যা তারা বোঝে না, আয়াতে সে ছবি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Might and Wisdom Close It",
          "bn": "শেষে পরাক্রম ও প্রজ্ঞা"
        },
        "p": [
          {
            "en": "How do they explain whom He wills? At-Tabari speaks of help given and help withheld: success and abandonment are in Allah's hand, so He withholds from whom He wills the acceptance of what the messenger brought, and grants it to whom He wills. As-Sa'di describes the two groups: those who did not yield to guidance, and those He singled out for His mercy. Ma'arif al-Qur'an draws the limit for everyone else: bringing a person onto the right path is beyond human control.",
            "bn": "যাকে ইচ্ছা, এ কথা তাঁরা কীভাবে বোঝান? তাবারী বলেন সাহায্য দেওয়া আর সাহায্য তুলে নেওয়ার কথা: তাওফীক দেওয়া ও ছেড়ে দেওয়া আল্লাহর হাতে। রাসূল যা এনেছেন তা কবুল করার তাওফীক তিনি যাকে চান দেন না, যাকে চান দেন। সা'দী দুই দলের পরিচয় দেন: একদল হিদায়াতের সামনে নত হয়নি, আরেক দলকে আল্লাহ নিজের রহমতের জন্য বেছে নিয়েছেন। মাআরিফুল কুরআন বাকি সবার সীমা টেনে দেয়: কাউকে সঠিক পথে নিয়ে আসা মানুষের সাধ্যের বাইরে।"
          },
          {
            "en": "Wa-huwa l-'azizu l-hakim: and He is the Mighty, the Wise. For at-Tabari, al-'Aziz is He whom nothing holds back from what He wills; for Ibn Kathir, what He wills happens and what He does not will does not. Then al-Hakim. Ibn Kathir says He sends astray whoever deserves it and guides whoever is fit for it. As-Sa'di says it is part of His wisdom that He places neither guidance nor straying except where it belongs.",
            "bn": "ওয়াহুয়াল আযীযুল হাকীম: আর তিনি পরাক্রমশালী, প্রজ্ঞাময়। তাবারীর কাছে আল-আযীয তিনি, যাঁকে তাঁর ইচ্ছা থেকে কিছুই ঠেকাতে পারে না। ইবন কাসীরের কথায়, তিনি যা চান তা হয়, যা চান না তা হয় না। এরপর আল-হাকীম। ইবন কাসীর বলেন, পথ হারানো যার প্রাপ্য তাকেই তিনি পথভ্রষ্ট করেন, আর যে হিদায়াতের উপযুক্ত তাকে পথ দেখান। সা'দী বলেন, তাঁর প্রজ্ঞার অংশ এই যে হিদায়াত বা পথ হারানো কোনোটিই তিনি অনুপযুক্ত জায়গায় রাখেন না।"
          },
          {
            "en": "As we read them, the closing names answer a worry the clause might raise: His will is not random, and no one overrules it. They also leave the judging to Him. The verse describes how Allah deals with those who heard His messengers, and it gives nobody the right to point at a living person or community and call them the ones sent astray. Nor does it tell any reader that guidance is closed to them. The reflection on 35:8 meets the same words in another setting.",
            "bn": "আমরা যেমন বুঝি, এ কথায় মনে যে খটকা জাগতে পারে, শেষের দুই নাম তার জবাব দেয়: তাঁর ইচ্ছা এলোমেলো নয়, আর তা নাকচ করার কেউ নেই। বিচারের ভারও তাঁর হাতেই থাকে। যারা তাঁর রাসূলদের কথা শুনেছে, তাদের সঙ্গে আল্লাহ কী করেন আয়াতটি তার বর্ণনা দেয়। জীবিত কোনো ব্যক্তি বা সম্প্রদায়কে দেখিয়ে এরাই সেই পথভ্রষ্ট বলার অধিকার এতে কারও নেই। কোনো পাঠককেও আয়াতটি বলে না যে তার জন্য হিদায়াতের দরজা বন্ধ। ৩৫:৮ আয়াতের লেখায় একই কথা এসেছে অন্য প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Explain It in Their Words",
          "bn": "তাদের কথায় বুঝিয়ে বলুন"
        },
        "p": [
          {
            "en": "We read the first half of the verse as a pattern for anyone who teaches. A parent explaining prayer to a child, a friend answering a friend, an imam before a mixed congregation: each has to ask what language the listener lives in, and that includes simple words as well as Arabic, Bengali or English. Learning a little of another person's language, or finding someone who can carry the meaning across, follows the example al-Baghawi described.",
            "bn": "যিনি শেখান, আয়াতের প্রথম অংশকে আমরা তাঁর জন্য নমুনা হিসেবে পড়ি। মা-বাবা সন্তানকে নামায বোঝাচ্ছেন, বন্ধু বন্ধুর প্রশ্নের জবাব দিচ্ছেন, ইমাম কথা বলছেন নানা রকম মুসল্লির সামনে। প্রত্যেককেই ভাবতে হয়, শ্রোতা কোন ভাষায় বাঁচে। কথাটা শুধু আরবি, বাংলা বা ইংরেজির নয়, সহজ শব্দেরও। অন্যের ভাষা একটু শেখা, কিংবা এমন কাউকে খুঁজে নেওয়া যিনি অর্থটা পৌঁছে দিতে পারেন, এ তো বাগাভীর বর্ণনা করা সেই দূতদেরই পথ।"
          },
          {
            "en": "The second half keeps the teacher humble. After the clearest explanation, the heart is still not ours to open, so there is no place for forcing, for despair over someone, or for pride when someone listens. If Allah's words have reached us in a language we understand, we already hold what the verse calls making clear. What is left is to ask the Mighty, the Wise to guide us by it, and to act on the part we have understood.",
            "bn": "দ্বিতীয় অংশ শিক্ষককে বিনয়ী রাখে। সবচেয়ে পরিষ্কার ব্যাখ্যার পরেও অন্তর খোলা আমাদের হাতে নয়। তাই জোর করার সুযোগ নেই, কাউকে নিয়ে হতাশ হওয়ারও নয়, আর কেউ কথা শুনলে গর্ব করারও নয়। আল্লাহর বাণী যদি আমাদের বোঝার ভাষায় আমাদের কাছে পৌঁছে থাকে, তাহলে আয়াত যাকে স্পষ্ট করা বলছে তা আমরা পেয়ে গেছি। এখন বাকি আছে পরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছে এর দ্বারা হিদায়াত চাওয়া, আর যতটুকু বুঝেছি তার উপর আমল করা।"
          }
        ]
      }
    ]
  },
  "14:5": {
    "sections": [
      {
        "h": {
          "en": "As You Were Sent, Musa Was",
          "bn": "যেমন আপনি, তেমনি মূসা"
        },
        "p": [
          {
            "en": "Wa-laqad arsalna Musa bi-ayatina: and We certainly sent Musa with Our signs. The surah opened with a Book sent down to the Prophet ﷺ so that he might bring people out of the darknesses into the light (14:1). Now it names a messenger before him who carried the same charge. Ibn Kathir opens on that likeness: just as We sent you, O Muhammad, and sent down the Book to you, so We sent Musa (AS) among the Children of Israel. At-Tabari says it too: We sent Musa before you, as We sent you to your people with the like.",
            "bn": "ওয়া লাকাদ আরসালনা মূসা বিআয়াতিনা: আর আমি তো মূসাকে আমার নিদর্শনসহ পাঠিয়েছি। সূরা শুরু হয়েছিল নবী ﷺ-এর উপর নাযিল হওয়া কিতাবের কথা দিয়ে, যাতে তিনি মানুষকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনেন (১৪:১)। এবার এল তাঁর আগের এক রাসূলের নাম, যাঁর কাঁধেও ছিল একই দায়িত্ব। ইবন কাসীর এই মিল দিয়েই শুরু করেন: হে মুহাম্মাদ, যেমন আপনাকে পাঠিয়েছি আর আপনার উপর কিতাব নাযিল করেছি, তেমনি মূসা (আঃ)-কে পাঠিয়েছি বনী ইসরাঈলের মধ্যে। তাবারীর কথাও তা-ই: আপনার আগে মূসাকে পাঠিয়েছি, যেমন আপনাকেও আপনার কওমের কাছে পাঠিয়েছি একই রকম প্রমাণ দিয়ে।"
          },
          {
            "en": "As-Sa'di widens the circle. Allah commanded Musa (AS), he writes, with what He commanded His Messenger Muhammad ﷺ, and indeed with what all the messengers commanded their peoples. Ma'arif al-Qur'an stops at a single word that differs: here the command says your people, while 14:1 says mankind. It understands from this that Musa's mission was for the Children of Israel and for others in Egypt, and that the Prophet ﷺ was sent to the whole world. The errand is an old one, then, and what grows is its reach.",
            "bn": "সা'দী পরিধিটা আরও বড় করে দেখান। তিনি লেখেন, আল্লাহ তাঁর রাসূল মুহাম্মাদ ﷺ-কে যে হুকুম দিয়েছেন, মূসা (আঃ)-কেও সেই হুকুমই দিয়েছেন। শুধু তা-ই নয়, সব রাসূলই নিজের কওমকে এই হুকুম দিয়েছেন। মাআরিফুল কুরআন থামে একটিমাত্র শব্দের পার্থক্যে। এখানে বলা হয়েছে তোমার কওম, আর ১৪:১ আয়াতে বলা হয়েছে মানবজাতি। এ থেকে তাফসীরটি বোঝে, মূসা (আঃ)-এর দায়িত্ব ছিল বনী ইসরাঈল ও মিসরের অন্যদের জন্য, আর নবী ﷺ এসেছেন গোটা দুনিয়ার জন্য। কাজটা তাই পুরোনো, বড় হয়েছে তার পরিসর।"
          }
        ]
      },
      {
        "h": {
          "en": "Miracles, Proofs, or the Torah",
          "bn": "মুজিযা, প্রমাণ, নাকি তাওরাত"
        },
        "p": [
          {
            "en": "What were the signs? At-Tabari glosses them as Our evidences and Our proofs, and relays Mujahid's wordings: the clear proofs, and the nine signs, the flood and what came with it. Ibn Kathir and al-Qurtubi also give the nine in Mujahid's name. Al-Qurtubi explains the word as the miracles that point to his truthfulness, and the Muyassar says much the same: We supported him with miracles that showed he was true. Which nine they were, and how the lists differ, is set out in the reflection on 17:101.",
            "bn": "কোন নিদর্শন নিয়ে তিনি গিয়েছিলেন? তাবারীর ব্যাখ্যায়, আমার দলিল ও প্রমাণসমূহ। মুজাহিদ থেকে তিনি একাধিক ভাষ্য আনেন: সুস্পষ্ট প্রমাণ, আবার নয়টি নিদর্শন, তুফান আর তার সঙ্গে যা যা এসেছিল। ইবন কাসীর ও কুরতুবীও মুজাহিদের নামে এই নয়টির কথা বলেন। কুরতুবীর মতে আয়াত মানে সেই মুজিযাগুলো, যা তাঁর সত্যবাদিতার প্রমাণ দেয়। মুয়াসসারের কথাও প্রায় এক: আমি তাঁকে এমন সব মুজিযা দিয়ে শক্তি জুগিয়েছি, যা দেখিয়ে দেয় তিনি সত্যবাদী। নয়টি কী কী, আর তালিকাগুলো কোথায় আলাদা, তা আছে ১৭:১০১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ma'arif al-Qur'an puts another possibility first. The ayat could be the verses of the Torah, since its very purpose was to spread the light of truth. Or they are miracles, among them the staff and the shining hand; in that case, it says, no sane person who had once seen them could go on clinging to denial. Either sense suits the command that follows. A verse recited can call people towards the light, and so can a sign seen with the eyes.",
            "bn": "মাআরিফুল কুরআন আগে রাখে আরেকটি সম্ভাবনা। আয়াত বলতে তাওরাতের আয়াতও বোঝাতে পারে, কারণ সত্যের আলো ছড়ানোই ছিল তাওরাতের উদ্দেশ্য। আবার মুজিযাও হতে পারে, যেমন লাঠি আর উজ্জ্বল হাত। সে ক্ষেত্রে তাফসীরটি বলে, সুস্থ বিবেকের কেউ একবার এগুলো দেখলে আর অস্বীকার আঁকড়ে থাকতে পারে না। পরের হুকুমের সঙ্গে দুই অর্থই মানায়। তিলাওয়াত করা আয়াত মানুষকে আলোর দিকে ডাকে, চোখে দেখা নিদর্শনও ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Bring Out Is to Call",
          "bn": "বের করে আনা মানে ডাক দেওয়া"
        },
        "p": [
          {
            "en": "An akhrij qawmaka mina z-zulumati ila n-nur: bring out your people from the darknesses into the light. At-Tabari explains the bringing out as calling: call them from misguidance to guidance, and from disbelief to faith. He relays the first pair from Ibn 'Abbas and from Qatada. Al-Baghawi names the means in a word, bi-d-da'wa, by the call. Ibn Kathir has the call lead somewhere: call them to good, so that they come out of the ignorance and misguidance they had been in, to the light of guidance and the insight of faith.",
            "bn": "আন আখরিজ কাওমাকা মিনায যুলুমাতি ইলান নূর: তোমার কওমকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনো। তাবারীর কাছে এই বের করে আনার মানে ডাকা। তাদের ডাকো ভ্রষ্টতা থেকে হিদায়াতের দিকে, কুফর থেকে ঈমানের দিকে। প্রথম জোড়াটি তিনি ইবন আব্বাস (রাঃ) ও কাতাদা থেকে বর্ণনা করেন। বাগাভী উপায়টা এক শব্দে বলে দেন: বিদ-দাওয়াহ, দাওয়াতের মাধ্যমে। ইবন কাসীর দেখান সেই ডাক কোথায় নিয়ে যায়। তাদের কল্যাণের দিকে ডাকো, যাতে তারা যে অজ্ঞতা আর ভ্রষ্টতায় ছিল, তা থেকে বেরিয়ে আসে হিদায়াতের আলো আর ঈমানের অন্তর্দৃষ্টির দিকে।"
          },
          {
            "en": "As-Sa'di names what stands on each side: the darknesses of ignorance and of disbelief with its branches, and the light of knowledge and of faith with what follows from it. The Muyassar puts the task in a line: We commanded him to call them to faith, so as to bring them out of misguidance to guidance. The verse gives Musa (AS) a charge, not a power over hearts. The opening verse says outright that people come out by their Lord's permission, and the reflection on 14:1 takes that up.",
            "bn": "দুই পাশে কী আছে, সা'দী তার নাম বলে দেন। এক পাশে অজ্ঞতা, কুফর আর কুফরের শাখা-প্রশাখার অন্ধকার। অন্য পাশে ইলম, ঈমান আর ঈমানের সঙ্গে যা যা আসে, তার আলো। মুয়াসসার কাজটা এক বাক্যে বলে: আমি তাঁকে হুকুম দিয়েছি তাদের ঈমানের দিকে ডাকতে, যাতে তিনি তাদের ভ্রষ্টতা থেকে হিদায়াতে বের করে আনেন। আয়াতটি মূসা (আঃ)-কে দায়িত্ব দেয়, মানুষের অন্তরের উপর ক্ষমতা দেয় না। মানুষ যে বেরিয়ে আসে তাদের রবের অনুমতিতে, সূরার প্রথম আয়াত তা খোলাখুলি বলে দিয়েছে, আর সে আলোচনা ১৪:১ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Favours, Blows, or Both",
          "bn": "নিয়ামত, আঘাত, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Wa-dhakkirhum bi-ayyami llah: and remind them of the days of Allah. Every day is His, so which are these? Al-Baghawi and al-Qurtubi give a first answer in the names of Ibn 'Abbas, Ubayy ibn Ka'b, Mujahid and Qatada: the favours of Allah. In at-Tabari, Mujahid spells them out: He saved them from Pharaoh's people, split the sea for them, shaded them with clouds, and sent down manna and quails. At-Tabari reads the phrase this way himself: admonish them with My favours to them in the days that have passed.",
            "bn": "ওয়া যাক্কিরহুম বিআইয়ামিল্লাহ: আর তাদের আল্লাহর দিনগুলোর কথা মনে করিয়ে দাও। সব দিনই তো তাঁর, তাহলে এগুলো কোন দিন? প্রথম উত্তরটা বাগাভী ও কুরতুবী আনেন ইবন আব্বাস, উবাই ইবন কা'ব (রাঃ), মুজাহিদ ও কাতাদার নামে: আল্লাহর নিয়ামত। তাবারীর বর্ণনায় মুজাহিদ সেগুলো একে একে বলেন। তিনি তাদের ফিরআউনের লোকদের হাত থেকে বাঁচিয়েছেন, তাদের জন্য সাগর চিরে দিয়েছেন, মেঘের ছায়া দিয়েছেন, নাযিল করেছেন মান্না ও সালওয়া। তাবারী নিজেও এভাবেই পড়েন: বিগত দিনগুলোতে তাদের উপর আমার যে নিয়ামত ছিল, তা দিয়ে তাদের উপদেশ দাও।"
          },
          {
            "en": "Ibn Kathir explains the phrase the same way and names the same rescue. He also mentions a report, relayed by 'Abdullah the son of Imam Ahmad, that carries an explanation of these words back to the Prophet ﷺ, and he judges the version that stops at the Companion to be the likelier one. So it is only noted here, and nothing is built on it. The rescue itself is told in the next verse, where Musa (AS) speaks of it, and in the reflection on 14:6.",
            "bn": "ইবন কাসীরও কথাটির একই ব্যাখ্যা দেন, একই উদ্ধারের কথা বলেন। ইমাম আহমাদের ছেলে আবদুল্লাহর একটি বর্ণনার কথাও তিনি আনেন, যেখানে এ শব্দগুলোর ব্যাখ্যা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। তবে তাঁর বিচারে যে বর্ণনা সাহাবী পর্যন্ত এসে থামে, সেটাই বেশি সম্ভাব্য। তাই এখানে শুধু উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হলো না। উদ্ধারের কাহিনিটা আছে পরের আয়াতে, মূসা (আঃ)-এর নিজের মুখে, আর তার আলোচনা ১৪:৬ আয়াতের পাতায়।"
          },
          {
            "en": "The second answer hears something harder. For Ibn Zayd they are the days on which Allah took vengeance on the disobedient among the nations, recalled so that people fear meeting the same. Muqatil: what Allah brought upon past nations, which al-Qurtubi reports from Ibn 'Abbas as well. From Malik, through Ibn Wahb, he relays bala'uhu, His trials. Arabic knows this use, for a man is said to know the days of the Arabs, meaning their battles. The reflection on 10:102 meets the word on this side.",
            "bn": "দ্বিতীয় উত্তরে সুরটা কঠিন। ইবন যায়দের মতে এগুলো সেই দিন, যেদিন আল্লাহ বিভিন্ন জাতির নাফরমানদের শাস্তি দিয়েছেন। সেগুলো মনে করানো হয়, যাতে মানুষ একই পরিণতির ভয় করে। মুকাতিল বলেন, অতীতের জাতিগুলোর উপর আল্লাহ যা নামিয়ে এনেছিলেন। কুরতুবী এ কথা ইবন আব্বাস (রাঃ) থেকেও আনেন। আর ইবন ওয়াহবের সূত্রে মালিক থেকে তিনি আনেন 'বালাউহু', তাঁর পরীক্ষা। আরবিতে এমন ব্যবহার চেনা। কেউ আরবদের দিনগুলো জানে বললে বোঝায়, সে তাদের যুদ্ধের ইতিহাস জানে। ১০:১০২ আয়াতের আলোচনায় শব্দটা এই দিক থেকেই এসেছে।"
          },
          {
            "en": "Others hold both together. Al-Baghawi says what is meant is whatever those days held of favour and ordeal. The Muyassar has His favours and His punishments in His days. As-Sa'di speaks of His kindness to them and of His days among the nations who denied, so that they thank Him for His favours and beware of His punishment. Ma'arif al-Qur'an says the phrase has two senses and both can apply here. At-Tabari records a scholar of Arabic for whom it is like saying: take them with firmness and with gentleness. We settle on no side.",
            "bn": "অন্যরা দুটোকেই একসঙ্গে ধরেন। বাগাভী বলেন, উদ্দেশ্য হলো সেই দিনগুলোতে নিয়ামত আর পরীক্ষা যা কিছু ছিল, সবই। মুয়াসসারে আছে, তাঁর দিনগুলোতে তাঁর নিয়ামত ও তাঁর শাস্তি। সা'দী বলেন তাদের উপর তাঁর অনুগ্রহের কথা, আর অস্বীকারকারী জাতিগুলোর মধ্যে তাঁর দিনগুলোর কথা, যাতে তারা তাঁর নিয়ামতের শোকর করে আর তাঁর শাস্তি থেকে সাবধান থাকে। মাআরিফুল কুরআনের মতে কথাটির দুটি অর্থ, আর এখানে দুটোই খাটে। তাবারী আরবি ভাষার এক পণ্ডিতের কথা আনেন, যাঁর কাছে এটা যেন বলা: তাদের কঠোরতা আর কোমলতা দুটো দিয়েই ধরো। আমরা কোনো পক্ষ চূড়ান্ত করছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Verse Says Days",
          "bn": "আয়াতে 'দিন' বলা কেন"
        },
        "p": [
          {
            "en": "The verse does not say favours, and it does not say punishments. It says days. At-Tabari explains the economy: naming the days was enough in place of the favours, because they were days known to them, on which Allah had rescued them from Pharaoh's people, drowned their enemy, and made them heirs to land, homes and wealth. Al-Baghawi makes the same point about favour and ordeal alike. A people does not need a long account of a day it has lived through.",
            "bn": "আয়াতে নিয়ামত বলা হয়নি, শাস্তিও বলা হয়নি। বলা হয়েছে দিন। এই সংক্ষেপের কারণ তাবারী বুঝিয়ে দেন। নিয়ামতের জায়গায় শুধু দিনের কথা বলাই যথেষ্ট ছিল, কারণ দিনগুলো তাদের চেনা। সেসব দিনে আল্লাহ তাদের ফিরআউনের লোকদের হাত থেকে উদ্ধার করেছেন, তাদের শত্রুকে ডুবিয়েছেন, তাদের বানিয়েছেন জমি, ঘরবাড়ি আর সম্পদের ওয়ারিস। বাগাভী একই কথা বলেন নিয়ামত ও পরীক্ষা দুটো নিয়েই। যে দিন কোনো জাতি নিজে পার করে এসেছে, তার লম্বা বিবরণ তাদের লাগে না।"
          },
          {
            "en": "Can the word days itself mean favours? Some cited a line of the poet 'Amr ibn Kulthum, who calls his people's days bright and long, and al-Qurtubi cites it to that end. At-Tabari refuses the proof: the poet called them bright for his clan's strength in defying a king, and long because they were hard on its enemies. He keeps the reading, favours, and supports it from the early commentators instead. A sound conclusion does not make every argument offered for it sound, and he takes the trouble to say so.",
            "bn": "'দিন' শব্দের নিজের অর্থই কি নিয়ামত হতে পারে? কেউ কেউ প্রমাণ এনেছেন কবি আমর ইবন কুলসুমের একটি পঙক্তি থেকে, যেখানে তিনি নিজের কওমের দিনগুলোকে বলেন উজ্জ্বল ও দীর্ঘ। কুরতুবীও সে উদ্দেশ্যেই পঙক্তিটি আনেন। তাবারী এ প্রমাণ মানেন না। কবি দিনগুলোকে উজ্জ্বল বলেছেন, কারণ এক রাজার সামনে মাথা না নোয়ানোর শক্তি তাঁর গোত্রের ছিল। আর দীর্ঘ বলেছেন, কারণ শত্রুদের জন্য দিনগুলো ছিল কঠিন। নিয়ামতের অর্থটা তিনি ঠিকই রাখেন, তবে তার সমর্থন আনেন প্রথম যুগের মুফাসসিরদের থেকে। সিদ্ধান্ত ঠিক হলেই তার পক্ষের সব যুক্তি ঠিক হয়ে যায় না, আর তিনি কষ্ট করে সেটা বলে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Scene in a Hadith",
          "bn": "হাদীসে একই দৃশ্য"
        },
        "p": [
          {
            "en": "A hadith shows this very scene. Muslim records it in his Sahih (2380), in the second narration under that number, through Ibn 'Abbas from Ubayy ibn Ka'b (RA), who heard the Messenger of Allah ﷺ say: \"While Musa (peace be upon him) was among his people reminding them of the days of Allah, and the days of Allah are His favours and His trials\" (our translation). The published English shortens this clause, so it is given here from the Arabic. It is one clause of a long hadith; the rest is about his journey to Khadir, told at 18:60.",
            "bn": "এই দৃশ্যটাই দেখা যায় একটি হাদীসে। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন (২৩৮০), ওই নম্বরের দ্বিতীয় বর্ণনায়, ইবন আব্বাসের মাধ্যমে উবাই ইবন কা'ব (রাঃ) থেকে। তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: \"মূসা আলাইহিস সালাম যখন তাঁর কওমের মধ্যে তাদের আল্লাহর দিনগুলোর কথা স্মরণ করিয়ে দিচ্ছিলেন, আর আল্লাহর দিনগুলো হলো তাঁর নিয়ামত ও তাঁর পরীক্ষা\" (আমাদের অনুবাদ)। প্রকাশিত ইংরেজি অনুবাদে এ অংশটুকু সংক্ষেপ করা, তাই এখানে আরবি থেকে দেওয়া হলো। এটি একটি দীর্ঘ হাদীসের একটিমাত্র বাক্যাংশ। বাকি অংশ খিযিরের কাছে তাঁর সফর নিয়ে, যা আছে ১৮:৬০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi quotes this hadith under our verse. It does not say when or why the verse came down, but its words are the verse's words: his people, reminding, the days of Allah. The explanation inside it names both sides, favours and trials, the pair that the commentators above join or divide. In the commentaries read here, those who hold to a single side do not discuss this narration, so we leave their difference as it stands. What the hadith adds is a picture: Musa (AS) among his people, with this reminder on his tongue.",
            "bn": "কুরতুবী এ আয়াতের আলোচনাতেই হাদীসটি আনেন। আয়াত কখন বা কেন নাযিল হয়েছে, হাদীসে তা নেই। তবে এর শব্দগুলো আয়াতেরই শব্দ: তাঁর কওম, স্মরণ করিয়ে দেওয়া, আল্লাহর দিন। হাদীসের ভেতরের ব্যাখ্যায় দুই দিকেরই নাম আছে, নিয়ামত ও পরীক্ষা। উপরের মুফাসসিরদের কেউ এ দুটোকে এক করেন, কেউ আলাদা করেন। এখানে যে তাফসীরগুলো পড়া হয়েছে, তাতে শুধু এক দিক ধরে রাখা মুফাসসিররা এ বর্ণনা নিয়ে কথা বলেননি। তাই তাঁদের মতভেদ যেমন আছে তেমনই থাকল। হাদীসটি যোগ করে একটা ছবি: কওমের মাঝে মূসা (আঃ), মুখে এই স্মরণের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Task, Then Its Method",
          "bn": "আগে কাজ, তারপর তার পদ্ধতি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notices how the two commands fit. The Qur'an's way of reform, it says, is to tie a command to the means of acting on it. Bring them out is the command, and remind them shows how. People who disobey are brought back by fear of punishment, or by being reminded of Allah's favours, and the days of Allah can serve either: the end of past communities for the first, and for the second the clouds in the wilderness, the manna, the streams from stone.",
            "bn": "দুটি হুকুম কীভাবে একটার সঙ্গে আরেকটা মেলে, মাআরিফুল কুরআন তা খেয়াল করে। তার কথায়, কুরআনের সংশোধনের ধরন হলো হুকুমের সঙ্গেই তা পালনের উপায় জুড়ে দেওয়া। বের করে আনো, এটা হুকুম। মনে করিয়ে দাও, এটা তার উপায়। নাফরমানকে ফেরানো যায় শাস্তির ভয় দেখিয়ে, অথবা আল্লাহর নিয়ামতের কথা মনে করিয়ে দিয়ে। আল্লাহর দিনগুলো দুই কাজেই লাগে। প্রথমটির জন্য আছে অতীতের জাতিগুলোর পরিণতি। দ্বিতীয়টির জন্য আছে মরুভূমিতে মেঘের ছায়া, মান্না, আর পাথর ফেটে বেরোনো ঝরনা।"
          },
          {
            "en": "On the second way it adds that a person good at heart, reminded of what his benefactor did for him, grows ashamed of his disobedience. Al-Qurtubi draws a rule of conduct from the hadith above: admonition that softens hearts and strengthens certainty is allowed, when it is free of every innovation and clear of every error and doubt. So the tender word must also be a true one. A moving story that never happened has no place among the days of Allah.",
            "bn": "দ্বিতীয় উপায়টি নিয়ে তাফসীরটি আরও বলে, যার মনটা ভালো, উপকারীর অনুগ্রহের কথা মনে করিয়ে দিলে সে নিজের নাফরমানিতে লজ্জা পায়। উপরের হাদীস থেকে কুরতুবী একটি আচরণবিধি বের করেন। যে নসিহত অন্তর নরম করে আর ইয়াকীন মজবুত করে, তা জায়েয, যদি তা সব বিদআত থেকে মুক্ত হয়, আর সব ভ্রান্তি ও সন্দেহ থেকে পবিত্র হয়। তাই মন গলানো কথাকে সত্য কথাও হতে হবে। যে মর্মস্পর্শী কাহিনি কখনো ঘটেইনি, আল্লাহর দিনগুলোর মধ্যে তার জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Finds Signs in Them",
          "bn": "এসব দিনে নিদর্শন পায় কে"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin li-kulli sabbarin shakur: in that are signs for everyone deeply patient, deeply grateful. Al-Baghawi glosses the pair as much patience and much thanks. Ibn Kathir has patience in hardship and thanks in ease, and cites Qatada: what an excellent servant, who is patient when tried and thankful when given. The Muyassar places patience in obeying Allah, in keeping from what He forbade, and under what He decrees. The pair is worked out more fully at 42:33 and 31:31.",
            "bn": "ইন্না ফী যালিকা লাআয়াতিল লিকুল্লি সাব্বারিন শাকূর: এতে নিদর্শন আছে প্রত্যেক পরম ধৈর্যশীল, পরম কৃতজ্ঞের জন্য। বাগাভীর ব্যাখ্যায় শব্দ দুটির মানে অনেক সবর আর অনেক শোকর। ইবন কাসীর বলেন, কষ্টে সবর আর সুখে শোকর। কাতাদার কথাও তিনি আনেন: কী চমৎকার সেই বান্দা, যে পরীক্ষায় পড়লে সবর করে আর কিছু পেলে শোকর করে। মুয়াসসার সবরকে দেখে আল্লাহর আনুগত্যে, তাঁর নিষেধ থেকে দূরে থাকায়, আর তাঁর ফয়সালার সামনে। জোড়াটির বিস্তারিত আলোচনা আছে ৪২:৩৩ ও ৩১:৩১ আয়াতে।"
          },
          {
            "en": "Why name only these, when the days are there for all to hear of? Because such a person takes the lesson and is not heedless of it, say al-Qurtubi and the Muyassar, and al-Qurtubi compares 79:45, where the Prophet ﷺ warns whoever fears the Hour, though he warns everyone. Al-Baghawi hears every believer in the phrase, since both are believers' traits. Muslim's hadith on the believer, for whom ease met with thanks and hardship met with patience are both good (2999), is quoted at 14:6.",
            "bn": "দিনগুলোর কথা তো সবাই শোনে, তাহলে শুধু এদের নাম কেন? কুরতুবী ও মুয়াসসারের জবাব, এমন মানুষই তা থেকে শিক্ষা নেয়, তা থেকে গাফেল থাকে না। কুরতুবী মিলিয়ে দেখান ৭৯:৪৫ আয়াতের সঙ্গে। সেখানে নবী ﷺ সতর্ক করেন তাকে, যে কিয়ামতকে ভয় করে, যদিও তাঁর সতর্কবাণী সবার জন্য। বাগাভী এ কথায় প্রত্যেক মুমিনকেই দেখেন, কারণ দুটোই মুমিনের গুণ। মুমিনের সুখে শোকর আর দুঃখে সবর, দুটোই তার জন্য ভালো, মুসলিমের এই হাদীস (২৯৯৯) উদ্ধৃত আছে ১৪:৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Heal, Not Accuse",
          "bn": "সারানোর জন্য বলা, দোষ চাপাতে নয়"
        },
        "p": [
          {
            "en": "A plain word on limits. The days recalled here include what Pharaoh's people did and what overtook them, and the end of other nations who denied their messengers. The verse describes those events as the text describes them, and it licenses nothing against any living person or community. It names no people today as Pharaoh's heirs, hands no people today a claim from an ancient rescue, and gives no one leave to call a present disaster Allah's verdict on those it strikes.",
            "bn": "সীমার কথাটা সোজাসুজি বলা দরকার। এখানে মনে করানো দিনগুলোর মধ্যে আছে ফিরআউনের লোকেরা যা করেছিল আর তাদের যা পাকড়াও করেছিল, আর রাসূলদের অস্বীকার করা অন্য জাতিগুলোর পরিণতি। আয়াতটি সেসব ঘটনার বর্ণনা দেয়, পাঠে যেভাবে আছে সেভাবেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে এটি ফিরআউনের উত্তরসূরি বলে না, প্রাচীন সেই উদ্ধারের সূত্রে আজকের কোনো জাতির হাতে কোনো দাবিও তুলে দেয় না। আর আজকের কোনো দুর্যোগকে তার শিকার মানুষদের উপর আল্লাহর রায় বলে দেওয়ার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "What it leaves us is a practice. Each of us has days to name: a door that opened after we had stopped asking, a warning that arrived in time. Say them at the table, to a child, to a friend who has lost heart, and say whose days they were. Meet the hard ones with patience and the kind ones with thanks. The verse promises signs in such days to people who do both, again and again.",
            "bn": "আয়াতটি আমাদের হাতে রেখে যায় একটা চর্চা। বলার মতো দিন আমাদের সবারই আছে। চাওয়া ছেড়ে দেওয়ার পর যে দরজা খুলেছিল, যে সতর্কবাণী ঠিক সময়ে এসে পৌঁছেছিল। খাবার টেবিলে সেসব দিনের কথা বলুন, সন্তানকে বলুন, মনভাঙা বন্ধুকে বলুন, আর বলুন দিনগুলো কার ছিল। কঠিন দিনে সবর করুন, ভালো দিনে শোকর। যারা বারবার দুটোই করে, আয়াতটি এমন দিনগুলোর ভেতরে তাদের জন্যই নিদর্শনের কথা বলে।"
          }
        ]
      }
    ]
  },
  "14:6": {
    "sections": [
      {
        "h": {
          "en": "The Commission Carried Out",
          "bn": "দায়িত্ব পেয়ে তা পালন"
        },
        "p": [
          {
            "en": "Wa-idh qala Musa li-qawmihi: and when Musa said to his people. The verse before it, 14:5, gave him his commission: bring your people out of the darknesses into the light, and remind them of the days of Allah. This verse shows him doing it. As-Sa'di draws the link himself: the days of Allah are evidence of His perfect power, His all-embracing kindness and His complete justice and wisdom, and so Musa (AS) carried out his Lord's command and reminded his people of Allah's favours.",
            "bn": "ওয়া ইয কালা মূসা লিকাওমিহী: আর যখন মূসা তাঁর কওমকে বললেন। ঠিক আগের আয়াত ১৪:৫ তাঁকে দায়িত্ব দিয়েছিল: তোমার কওমকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনো, আর আল্লাহর দিনগুলোর কথা তাদের মনে করিয়ে দাও। এ আয়াতে দেখা যায়, তিনি সে কাজটাই করছেন। সা'দী যোগসূত্রটা নিজেই টেনে দেন। আল্লাহর দিনগুলো তাঁর পূর্ণ কুদরত, সর্বব্যাপী অনুগ্রহ, পূর্ণ ইনসাফ ও হিকমতের প্রমাণ। তাই মূসা (আঃ) রবের হুকুম পালন করলেন এবং কওমকে আল্লাহর নিয়ামতগুলো স্মরণ করিয়ে দিলেন।"
          },
          {
            "en": "Ibn Kathir reads it the same way. Who hears the story is a second question. At-Tabari takes the opening as Allah telling His Prophet Muhammad ﷺ: and remember, O Muhammad, when Musa son of 'Imran said to his people of the Children of Israel. The Muyassar frames it alike: mention, O Messenger, to your people the story of Musa. Inside the story Musa speaks to his people; in the surah, the Prophet ﷺ is told to set that scene before his own.",
            "bn": "ইবন কাসীরও আয়াতটা এভাবেই পড়েন। তবে কাহিনিটা কে শুনছে, সে প্রশ্ন আলাদা। তাবারীর মতে শুরুর কথাটা আল্লাহ বলছেন তাঁর নবী মুহাম্মাদ ﷺ-কে: হে মুহাম্মাদ, স্মরণ করুন, যখন ইমরানের পুত্র মূসা বনী ইসরাঈলের মধ্য থেকে তাঁর কওমকে বলেছিলেন। মুয়াসসারও একই কাঠামো দেয়: হে রাসূল, আপনার কওমকে মূসার কাহিনি শোনান। কাহিনির ভেতরে মূসা কথা বলছেন নিজের কওমের সঙ্গে। আর সূরার ভেতরে নবী ﷺ-কে বলা হচ্ছে, সেই দৃশ্যটা নিজের কওমের সামনে তুলে ধরতে।"
          },
          {
            "en": "The Ma'arif al-Qur'an, which treats 14:5 and 14:6 together, calls the second verse the details of what was said before it: the command to remind was general, and here is the particular blessing that changed their lives. A messenger told to remind does not start with abstractions. He picks one day his hearers cannot deny, and he names it.",
            "bn": "মাআরিফুল কুরআন ১৪:৫ ও ১৪:৬ একসঙ্গে আলোচনা করে। দ্বিতীয় আয়াতটিকে সেখানে বলা হয়েছে আগের কথার বিস্তারিত রূপ। মনে করিয়ে দেওয়ার হুকুমটা ছিল সাধারণ, আর এখানে এল সেই নির্দিষ্ট নিয়ামত, যা তাদের জীবন বদলে দিয়েছিল। যাঁকে মনে করিয়ে দেওয়ার দায়িত্ব দেওয়া হয়েছে, তিনি তত্ত্বকথা দিয়ে শুরু করেন না। শ্রোতারা অস্বীকার করতে পারবে না, এমন একটা দিন তিনি বেছে নেন, আর সেটার নাম ধরে বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour With a Date",
          "bn": "দিনক্ষণসহ এক নিয়ামত"
        },
        "p": [
          {
            "en": "Udhkuru ni'mata Allahi 'alaykum: remember the favour of Allah upon you. At-Tabari glosses it as the favour with which He favoured you, and then the verse itself says which: idh anjakum, when He saved you. At-Tabari also cites Ibn 'Uyayna on the phrase: Allah's favours among you, and His days. In that short gloss the key words of 14:5 and 14:6 meet. The days of Allah are not a separate subject from His favour; the favour is remembered through the day on which it came.",
            "bn": "উযকুরূ নি'মাতাল্লাহি আলাইকুম: তোমাদের উপর আল্লাহর নিয়ামতের কথা স্মরণ করো। তাবারীর ব্যাখ্যায়, এ সেই নিয়ামত যা দিয়ে তিনি তোমাদের অনুগ্রহ করেছেন। কোন নিয়ামত, তা আয়াত নিজেই বলে দেয়: ইয আনজাকুম, যখন তিনি তোমাদের বাঁচালেন। তাবারী এ বাক্যাংশে ইবন উয়াইনার কথাও আনেন: তোমাদের কাছে আল্লাহর অনুগ্রহগুলো, আর তাঁর দিনগুলো। এই ছোট্ট ব্যাখ্যায় ১৪:৫ আর ১৪:৬-এর মূল শব্দ দুটো এক জায়গায় মিলে যায়। আল্লাহর দিন তাঁর নিয়ামত থেকে আলাদা কোনো বিষয় নয়। নিয়ামতটা মনে রাখা হয় সেই দিনটা দিয়ে, যেদিন তা এসেছিল।"
          },
          {
            "en": "As-Sa'di adds how the remembering is to be done: remember it with your hearts and your tongues. That brief gloss makes the command more than private recollection. A favour remembered silently is a beginning; a favour spoken aloud, as Musa (AS) speaks it here, becomes something a whole people holds in common. Ibn Kathir's wording sets the same two things side by side, the days of Allah among them and His favours upon them, as though the days were the calendar of the favours.",
            "bn": "কীভাবে স্মরণ করতে হবে, সা'দী সেটাও যোগ করেন: অন্তর দিয়ে এবং জবান দিয়ে স্মরণ করো। ছোট্ট এই ব্যাখ্যা হুকুমটাকে মনে মনে ভাবার চেয়ে বেশি কিছু বানিয়ে দেয়। নীরবে মনে রাখা নিয়ামত একটা শুরু মাত্র। মূসা (আঃ) এখানে যেমন বলছেন, তেমনি মুখে বলা নিয়ামত পুরো একটা জাতির সম্মিলিত স্মৃতি হয়ে ওঠে। ইবন কাসীরের ভাষাতেও দুটি জিনিস পাশাপাশি বসে: তাদের মধ্যে আল্লাহর দিনগুলো আর তাদের উপর তাঁর নিয়ামতগুলো। যেন দিনগুলোই নিয়ামতগুলোর পঞ্জিকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Pharaoh's People by Allegiance",
          "bn": "আনুগত্যের সূত্রে ফিরআউনের লোক"
        },
        "p": [
          {
            "en": "Idh anjakum min ali Fir'awn: when He saved you from the people of Pharaoh. At-Tabari explains ali Fir'awn as the people of Pharaoh's religion and of obedience to him, ahl dini Fir'awn wa ta'atihi. The Muyassar renders it Pharaoh and his followers. Neither gloss reads the word as a family tree. On both, the people of Pharaoh are those who took his way and carried out his orders, which is why the verse lays the torment at their door and not at his alone.",
            "bn": "ইয আনজাকুম মিন আলি ফিরআউন: যখন তিনি তোমাদের ফিরআউনের লোকদের হাত থেকে বাঁচালেন। তাবারী আলে ফিরআউনের ব্যাখ্যা দেন এভাবে: যারা ফিরআউনের দ্বীনের অনুসারী আর তার আনুগত্যকারী। মুয়াসসার বলে, ফিরআউন ও তার অনুসারীরা। দুই ব্যাখ্যার কোনোটাই শব্দটাকে বংশতালিকা হিসেবে পড়ে না। দুটো অনুযায়ীই ফিরআউনের লোক তারা, যারা তার পথ ধরেছিল আর তার হুকুম তামিল করেছিল। এ কারণেই আয়াত অত্যাচারের দায় শুধু তার একার ঘাড়ে নয়, তাদের ঘাড়েও রাখে।"
          },
          {
            "en": "Yasumunakum su'a al-'adhab: they were afflicting you with the worst of torment. At-Tabari glosses the verb as making you taste severe torment. As-Sa'di glosses it as inflicting it upon you, and su' al-'adhab as its most severe form; the Muyassar likewise has them make you taste the severest torment. Ibn Kathir names two strands in what was imposed, torment and humiliation. The Ma'arif describes the condition plainly: before Musa (AS) came they lived as Pharaoh's slaves, and even as slaves they were not treated humanely.",
            "bn": "ইয়াসূমূনাকুম সূআল আযাব: তারা তোমাদের সবচেয়ে জঘন্য শাস্তি দিয়ে যাচ্ছিল। তাবারী ক্রিয়াটির অর্থ করেন, তারা তোমাদের কঠিন শাস্তির স্বাদ নিতে বাধ্য করছিল। সা'দীর ব্যাখ্যায়, তারা তা তোমাদের উপর চাপিয়ে দিচ্ছিল, আর সূআল আযাব মানে শাস্তির সবচেয়ে কঠোর রূপ। মুয়াসসারও বলে, তারা তোমাদের সবচেয়ে কঠিন শাস্তির স্বাদ দিচ্ছিল। ইবন কাসীর যা চাপানো হয়েছিল তাতে দুটি ধারা চিহ্নিত করেন: শাস্তি আর লাঞ্ছনা। মাআরিফ অবস্থাটা সোজা ভাষায় বলে: মূসা (আঃ) আসার আগে তারা ফিরআউনের দাস হয়ে ছিল, আর দাস হিসেবেও তাদের সঙ্গে মানুষের মতো আচরণ করা হতো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Letter That Adds",
          "bn": "যে অক্ষর কিছু যোগ করে"
        },
        "p": [
          {
            "en": "Then comes a detail this telling has and others lack: wa-yudhabbihuna abna'akum, and slaughtering your sons, with a waw, and, before the verb. At-Tabari explains it directly. The waw was brought in here, he says, because the intention is to report that Pharaoh's people tormented the Children of Israel with kinds of torment other than slaughter, and with slaughter as well. Read his way, the slaughter of the sons is listed as an affliction in addition to the worst of torment, not as its definition.",
            "bn": "এরপর আসে এমন এক খুঁটিনাটি, যা এই বর্ণনায় আছে কিন্তু অন্য বর্ণনায় নেই: ওয়া ইউযাব্বিহূনা আবনাআকুম, আর তোমাদের ছেলেদের জবাই করছিল। ক্রিয়ার আগে একটা ওয়াও, অর্থাৎ 'আর'। তাবারী সরাসরি এর কারণ বলেন। এখানে ওয়াও আনা হয়েছে, কারণ উদ্দেশ্য হলো এ খবর দেওয়া যে ফিরআউনের লোকেরা বনী ইসরাঈলকে জবাই ছাড়াও নানা রকম শাস্তি দিত, আবার জবাইও করত। তাঁর পাঠে ছেলেদের জবাই জঘন্যতম শাস্তির সংজ্ঞা নয়। সেটা তার উপর আরও এক বাড়তি বিপদ হিসেবে আলাদা করে গোনা হয়েছে।"
          },
          {
            "en": "He then sets this beside the places that tell it without the waw: yudhabbihuna abna'akum in 2:49, and yuqattiluna abna'akum in 7:141. There, he says, the verbs are meant to explain what the torment imposed on them consisted of. He states the rule behind both: when a sentence is to be spelled out, the detail follows it without a waw; when something else, beyond its detail, is to be joined to it, the waw comes in. Al-Baghawi gives the same explanation in al-Farra's name, as the cause that brought this waw.",
            "bn": "তারপর তিনি এটাকে মিলিয়ে দেখেন সেই জায়গাগুলোর সঙ্গে, যেখানে ওয়াও নেই: ২:৪৯ আয়াতে ইউযাব্বিহূনা আবনাআকুম, আর ৭:১৪১ আয়াতে ইউকাত্তিলূনা আবনাআকুম। তাঁর মতে সেখানে ক্রিয়াগুলোর কাজ হলো বুঝিয়ে দেওয়া, তাদের উপর চাপানো শাস্তিটা ঠিক কী ছিল। দুই ক্ষেত্রের পেছনের নিয়মটাও তিনি বলে দেন। কোনো বাক্যকে খুলে বলতে চাইলে বিস্তারিত অংশ আসে ওয়াও ছাড়া। আর তার বিস্তারিত ছাড়া অন্য কিছু তার সঙ্গে জুড়তে চাইলে ওয়াও আসে। বাগাভী একই ব্যাখ্যা দেন ফাররার নামে, এই ওয়াও আনার কারণ হিসেবে।"
          },
          {
            "en": "As-Sa'di reads the same words with a different emphasis. After glossing the worst of torment as its most severe, he says it was explained by the words that follow, and slaughtering your sons and keeping your women alive. On his reading the pair still spells out what the torment was, and he does not stop on the letter at all. The two readings are left side by side here. Al-Qurtubi adds nothing at this verse; he refers the reader back to his full treatment in al-Baqara.",
            "bn": "সা'দী একই শব্দগুলো পড়েন ভিন্ন জোর দিয়ে। জঘন্যতম শাস্তির অর্থ সবচেয়ে কঠোর শাস্তি বলার পর তিনি বলেন, পরের কথাগুলো দিয়েই এর ব্যাখ্যা দেওয়া হয়েছে: তোমাদের ছেলেদের জবাই আর মেয়েদের জীবিত রাখা। তাঁর পাঠে এ জোড়াটা তখনও শাস্তিরই বিবরণ, আর অক্ষরটা নিয়ে তিনি থামেনই না। দুই পাঠ এখানে পাশাপাশি রাখা হলো, কোনোটার পক্ষ নেওয়া হলো না। কুরতুবী এ আয়াতে নতুন কিছু বলেন না। তিনি পাঠককে ফেরত পাঠান সূরা বাকারায় তাঁর পূর্ণ আলোচনার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sparing That Was No Mercy",
          "bn": "রেহাই, তবে দয়া নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the slaughter as reaching whomever they found of the Israelites' sons, while they left their females. The Ma'arif says that boys born among them were killed at birth, and only girls were left to survive and serve. The Muyassar specifies male sons and gives the aim it understood: so that none of them would arise to take Pharaoh's kingdom from him. The sources fetched for this verse add nothing more.",
            "bn": "ইবন কাসীরের বর্ণনায়, বনী ইসরাঈলের ছেলেদের মধ্যে যাকেই তারা পেত, তাকেই জবাই করত, আর মেয়েদের রেখে দিত। মাআরিফ বলে, তাদের ঘরে ছেলে জন্মালে জন্মের সময়েই মেরে ফেলা হতো, আর শুধু মেয়েদের বাঁচিয়ে রাখা হতো খেটে খাওয়ার জন্য। মুয়াসসার নির্দিষ্ট করে বলে পুরুষ সন্তানের কথা, আর তার বোঝা উদ্দেশ্যও জানায়: যাতে তাদের মধ্য থেকে এমন কেউ না ওঠে, যে ফিরআউনের রাজত্ব দখল করবে। এ আয়াতের জন্য আনা সূত্রগুলো এর বেশি কিছু যোগ করে না।"
          },
          {
            "en": "Wa-yastahyuna nisa'akum: and keeping your women alive. At-Tabari explains the verb as letting them remain and leaving off killing them; as-Sa'di says the same, they let them remain and did not kill them. The Muyassar adds a purpose: they kept your women alive for service and degradation, li-l-khidmati wa-l-imtihan. On that gloss, being spared was not a kindness inside the torment but another part of it. A life left standing in order to be used is counted, in Musa's (AS) list, among the things Allah saved them from.",
            "bn": "ওয়া ইয়াসতাহইয়ূনা নিসাআকুম: আর তোমাদের নারীদের জীবিত রাখছিল। তাবারী ক্রিয়াটির ব্যাখ্যা করেন এভাবে: তাদের বাঁচিয়ে রাখত, হত্যা করা থেকে বিরত থাকত। সা'দীও একই কথা বলেন: তাদের রেখে দিত, মারত না। মুয়াসসার একটা উদ্দেশ্য যোগ করে: খেদমত আর হেনস্থার জন্য তারা তোমাদের নারীদের বাঁচিয়ে রাখত। এ ব্যাখ্যায় রেহাই পাওয়াটা শাস্তির ভেতরে কোনো দয়া ছিল না, বরং শাস্তিরই আরেক অংশ। কাজে খাটানোর জন্য যে জীবন টিকিয়ে রাখা হয়, মূসা (আঃ)-এর তালিকায় সেটাও গোনা হয়েছে সেসব জিনিসের মধ্যে, যা থেকে আল্লাহ তাদের বাঁচিয়েছেন।"
          },
          {
            "en": "At-Tabari illustrates the sense of istahya, to leave alive, with a narration on sparing lives in war that he relays from the Prophet ﷺ without giving a grading himself. It is a note on the meaning of the verb, it is not attached to this verse, and nothing in this article rests on it. None of the tafsirs fetched for 14:6 attaches a sound hadith to the verse itself.",
            "bn": "ইসতাহইয়া, অর্থাৎ জীবিত রেখে দেওয়া, শব্দের অর্থ বোঝাতে তাবারী যুদ্ধে প্রাণ রক্ষা নিয়ে একটি বর্ণনা আনেন, যা তিনি নবী ﷺ থেকে বর্ণনা করেন নিজে কোনো মান নির্ধারণ না করে। সেটা ক্রিয়াটির অর্থ নিয়ে একটা টীকা মাত্র। এ আয়াতের সঙ্গে তা যুক্ত নয়, আর এ লেখার কিছুই তার উপর দাঁড়িয়ে নেই। ১৪:৬ আয়াতের জন্য আনা কোনো তাফসীর আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bala': Gift or Ordeal",
          "bn": "বালা: দান, না কঠিন পরীক্ষা"
        },
        "p": [
          {
            "en": "Wa-fi dhalikum bala'un min rabbikum 'azim: and in that was a great bala' from your Lord. The word can carry a trial or a favour, and the commentators differ both over which is meant and over what that points to. At-Tabari takes that as what Pharaoh's people were doing to them, the kinds of torment, and bala' as a great testing and trial from their Lord. He then allows the other sense: bala' here may be a blessing, or it may be of the hardship that strikes people.",
            "bn": "ওয়া ফী যালিকুম বালাউম মির রব্বিকুম আযীম: আর এতে ছিল তোমাদের রবের পক্ষ থেকে মহা বালা। শব্দটা পরীক্ষাও বোঝাতে পারে, নিয়ামতও। কোনটা উদ্দেশ্য, আর 'এতে' বলতে কোন জিনিসের দিকে ইশারা, দুই প্রশ্নেই তাফসীরকারদের মত আলাদা। তাবারী 'এতে' বলতে বোঝেন ফিরআউনের লোকেরা তাদের সঙ্গে যা করছিল, সেই নানা রকম শাস্তি। আর বালা মানে তাদের রবের পক্ষ থেকে মহা যাচাই ও পরীক্ষা। তারপর তিনি অন্য অর্থটারও সুযোগ রাখেন: এখানে বালা নিয়ামতও হতে পারে, আবার মানুষের উপর আসা কষ্ট অর্থের বালাও হতে পারে।"
          },
          {
            "en": "Ibn Kathir puts the weight the other way. He first takes that as the rescue: a great favour from Him upon you, which you are unable to give due thanks for. Then, introduced with it was said, he reports the reading that that is what Pharaoh's people were doing to them, so that bala' is a great trial. He concludes that both may be meant, and Allah knows best, and quotes 7:168: We tried them with good things and bad, that they might return.",
            "bn": "ইবন কাসীর ভার রাখেন উল্টো দিকে। প্রথমে তিনি 'এতে' বলতে বোঝেন উদ্ধারকে: এ তোমাদের উপর তাঁর মহা নিয়ামত, যার যথাযথ শোকর আদায় করতে তোমরা অক্ষম। তারপর 'বলা হয়েছে' কথাটি দিয়ে তিনি অন্য পাঠটা আনেন: 'এতে' মানে ফিরআউনের লোকেরা তাদের সঙ্গে যা করত, ফলে বালা মানে মহা পরীক্ষা। শেষে তিনি বলেন, দুটোই উদ্দেশ্য হতে পারে, আর আল্লাহই ভালো জানেন। সঙ্গে উদ্ধৃত করেন ৭:১৬৮: আমি তাদের পরীক্ষা করেছি ভালো আর মন্দ দিয়ে, যাতে তারা ফিরে আসে।"
          },
          {
            "en": "As-Sa'di keeps the same two options and gives each its referent. Either that is the rescue, and bala' a great favour; or that is the torment they were made to suffer by Pharaoh and his chiefs, a great trial from Allah, to see whether they would be patient or not. The Muyassar joins the two in a single phrase: in that affliction and that rescue was a great test for you from your Lord. The disagreement is real, and it is about the referent as much as the word.",
            "bn": "সা'দীও এই দুই সম্ভাবনাই রাখেন, আর প্রত্যেকটার ইশারা কোন দিকে তা বলে দেন। হয় 'এতে' মানে উদ্ধার, আর বালা মানে মহা নিয়ামত। নয়তো 'এতে' মানে ফিরআউন ও তার সভাসদদের হাতে তারা যে শাস্তি ভোগ করেছিল, আর তা আল্লাহর পক্ষ থেকে মহা পরীক্ষা, দেখার জন্য যে তারা সবর করে কি না। মুয়াসসার দুটোকে এক বাক্যে জুড়ে দেয়: সেই বিপদ আর সেই উদ্ধার, দুটোতেই ছিল তোমাদের রবের পক্ষ থেকে মহা পরীক্ষা। মতভেদটা সত্যিকারের, আর তা শব্দটা নিয়ে যতটা, 'এতে' কোন দিকে ইশারা করছে তা নিয়েও ততটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Duties From One Word",
          "bn": "এক শব্দে দুই দায়িত্ব"
        },
        "p": [
          {
            "en": "Whichever reading is taken, the two senses point to two duties. If the rescue is the bala', it is a favour that calls for thanks; Ibn Kathir's remark that they could not give it due thanks shows how large he took it to be. If the torment is the bala', it is a trial that calls for patience, which is exactly as-Sa'di's question: whether they would be patient or not. The verse before, 14:5, had already closed on signs for everyone patient and grateful; this verse supplies material for both.",
            "bn": "যে পাঠই নেওয়া হোক, দুই অর্থ দুই দায়িত্বের দিকে ইশারা করে। উদ্ধার যদি বালা হয়, তবে তা এমন নিয়ামত যা শোকর দাবি করে। এর যথাযথ শোকর আদায়ে তারা অক্ষম, ইবন কাসীরের এ কথাই দেখায় তিনি নিয়ামতটাকে কত বড় মনে করতেন। আর শাস্তি যদি বালা হয়, তবে তা এমন পরীক্ষা যা সবর দাবি করে। সা'দীর প্রশ্নও ঠিক এটাই: তারা সবর করে কি না। আগের আয়াত ১৪:৫ শেষ হয়েছিল প্রত্যেক ধৈর্যশীল ও কৃতজ্ঞের জন্য নিদর্শনের কথা বলে। এ আয়াত দুটোরই উপকরণ জুগিয়ে দেয়।"
          },
          {
            "en": "A general narration puts the two side by side, though it is not attached to this verse; the Ma'arif cites it on 14:5. Muslim records (2999) from Suhaib that the Messenger of Allah ﷺ said: \"Strange are the ways of a believer for there is good in every affair of his and this is not the case with anyone else except in the case of a believer for if he has an occasion to feel delight, he thanks (God), thus there is a good for him in it, and if he gets into trouble and shows resignation (and endures it patiently), there is a good for him in it.\"",
            "bn": "একটি সাধারণ বর্ণনা এ দুটি বিষয়কে পাশাপাশি রাখে, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। মাআরিফ এটি এনেছে ১৪:৫ আয়াতের আলোচনায়। মুসলিম (২৯৯৯) সুহাইব (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"মুমিনের ব্যাপারটা বড় আশ্চর্যের! তার সব ব্যাপারই তার জন্য কল্যাণকর। মুমিন ছাড়া আর কারও বেলায় এমনটা হয় না। সুখ এলে সে শোকর করে, তাতে তার কল্যাণ হয়। আর দুঃখ-কষ্ট এলে সে সবর করে, তাতেও তার কল্যাণ হয়।\""
          },
          {
            "en": "The next verse, 14:7, carries the proclamation about gratitude and increase. Here the reminder stops a step earlier. Musa (AS) does not yet promise or warn; he asks his people to look back and see what they were brought out of. The Ma'arif, on 14:5, names two ways of bringing the disobedient back to the right path: putting the fear of punishment in their hearts, and reminding them of Allah's favours. This verse is the second way at work.",
            "bn": "পরের আয়াত ১৪:৭-এ আছে শোকর ও বৃদ্ধির ঘোষণা। এখানে স্মরণ করানোটা থামে এক ধাপ আগে। মূসা (আঃ) এখনো কোনো প্রতিশ্রুতি বা সতর্কবাণী দেন না। তিনি কওমকে শুধু পেছন ফিরে দেখতে বলেন, কোন অবস্থা থেকে তাদের বের করে আনা হয়েছে। মাআরিফ ১৪:৫ আয়াতের আলোচনায় নাফরমানদের সঠিক পথে ফেরানোর দুটি উপায়ের কথা বলে: অন্তরে শাস্তির ভয় জাগানো, আর আল্লাহর নিয়ামতের কথা মনে করিয়ে দেওয়া। এ আয়াতে কাজ করছে দ্বিতীয় উপায়টা।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembered, Not Avenged",
          "bn": "মনে রাখা, প্রতিশোধ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Pharaoh's people did to the Children of Israel in that time, as the Qur'an reports it, and Allah's rescue of them from it. It licenses nothing against any living person or community: not against any people today counted as heirs of the oppressors, and not against any counted as heirs of the oppressed. The Qur'an tells the story so that its hearers remember a rescue and the One who gave it, not so that they nurse a grievance against anyone alive.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআন যেভাবে জানিয়েছে, আয়াতটি সেভাবেই বর্ণনা করে সে যুগে ফিরআউনের লোকেরা বনী ইসরাঈলের সঙ্গে কী করেছিল, আর আল্লাহ কীভাবে তাদের সেখান থেকে উদ্ধার করেছিলেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ যাদের অত্যাচারীদের উত্তরসূরি ধরা হয় তাদের বিরুদ্ধেও না, আর যাদের অত্যাচারিতদের উত্তরসূরি ধরা হয় তাদের বিরুদ্ধেও না। কুরআন কাহিনিটা শোনায়, যাতে শ্রোতারা একটা উদ্ধার আর তার দাতাকে মনে রাখে। কোনো জীবিত মানুষের বিরুদ্ধে ক্ষোভ পুষে রাখার জন্য নয়।"
          },
          {
            "en": "Notice too how Musa (AS) speaks of the torment. He names it fully, the worst of torment, the sons, the women, and he names it inside a sentence whose subject is Allah's favour. The suffering is not hidden to make the memory pleasant, and it is not the point of the memory either. For a reader with hard years behind them, the verse offers that order: say what happened, then say who brought you out, and meet both what hurt and what healed as a trial from your Lord, with patience and with thanks.",
            "bn": "মূসা (আঃ) শাস্তির কথা কীভাবে বলছেন, সেটাও খেয়াল করুন। তিনি পুরোটাই বলেন: জঘন্যতম শাস্তি, ছেলেরা, নারীরা। কিন্তু বলেন এমন এক বাক্যের ভেতরে, যার মূল বিষয় আল্লাহর নিয়ামত। স্মৃতিটাকে মধুর বানাতে কষ্টটা লুকানো হয়নি, আবার কষ্টটাই স্মৃতির মূল কথাও নয়। যাঁর পেছনে কঠিন কিছু বছর আছে, তাঁর জন্য আয়াতটি এই ক্রম রেখে যায়। আগে বলুন কী ঘটেছিল, তারপর বলুন কে আপনাকে বের করে এনেছেন। আর যা কষ্ট দিয়েছিল আর যা সারিয়ে তুলেছিল, দুটোকেই আপনার রবের পরীক্ষা হিসেবে নিন, সবর আর শোকর দিয়ে।"
          }
        ]
      }
    ]
  },
  "14:7": {
    "sections": [
      {
        "h": {
          "en": "A Proclamation, Not a Remark",
          "bn": "সাধারণ কথা নয়, ঘোষণা"
        },
        "p": [
          {
            "en": "Wa idh ta'adhdhana rabbukum: and when your Lord made it known. At-Tabari explains ta'adhdhana as the form tafa''ala from adhana, to inform, noting that the Arabs sometimes set tafa''ala where af'ala would stand, as with aw'adtuhu and tawa''adtuhu. For adhana as to inform he cites a line of al-Harith ibn Hilliza: Asma' informed us of her parting. Al-Baghawi and al-Qurtubi pair the forms the same way, and al-Qurtubi reports that sense from al-Hasan and others.",
            "bn": "ওয়া ইয তাআযযানা রাব্বুকুম: আর যখন তোমাদের রব জানিয়ে দিলেন। তাবারী বলেন, তাআযযানা হলো 'আযানা' (জানানো) থেকে গড়া তাফা''আলা রূপ। আরবরা কখনো আফ'আলার জায়গায় তাফা''আলা বসায়, যেমন আও'আদতুহু আর তাওয়া''আদতুহু। আযানা মানে যে আ'লামা, অর্থাৎ জানানো, তার সাক্ষী হিসেবে তিনি হারিস ইবন হিল্লিযার একটি পঙ্‌ক্তি আনেন, যেখানে আসমা তার বিদায়ের খবর জানিয়ে দেয়। বাগাভী ও কুরতুবীও দুই রূপকে একই অর্থে জোড়া বাঁধেন। কুরতুবী জানান, এ অর্থ হাসান বসরী ও অন্যদের থেকে বর্ণিত।"
          },
          {
            "en": "Al-Qurtubi adds that the adhan comes from this root, because it is an announcement. The Muyassar renders the phrase as your Lord informed you with an emphatic informing, and as-Sa'di as He informed and promised. Ibn Kathir gives a pair of glosses: your Lord announced to you and made known His promise; or, as a possibility, your Lord swore and took an oath by His might, majesty and grandeur. For the second he points to the same opening in 7:167.",
            "bn": "কুরতুবী যোগ করেন, আযান শব্দটিও এই ধাতু থেকে, কারণ আযান মানেই ঘোষণা। মুয়াসসার অর্থ করে: তোমাদের রব তোমাদের জোর দিয়ে জানিয়ে দিলেন। সা'দী বলেন: তিনি জানালেন ও প্রতিশ্রুতি দিলেন। ইবন কাসীর জোড়া ব্যাখ্যা দেন। হয় তোমাদের রব তোমাদের কাছে তাঁর প্রতিশ্রুতি ঘোষণা করলেন ও জানিয়ে দিলেন। নয়তো, সম্ভাবনা হিসেবে, তোমাদের রব নিজের ইজ্জত, জালাল ও কিবরিয়ার কসম খেলেন। দ্বিতীয় অর্থের নজির হিসেবে তিনি ৭:১৬৭ আয়াতের একই সূচনা দেখান।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both report that Ibn Mas'ud read the phrase as wa idh qala rabbukum, and when your Lord said. Al-Qurtubi adds that the meaning is the same, and at-Tabari cites Ibn Zayd to the same effect. At-Tabari's editor, in a footnote, calls a narrator in that chain for Ibn Mas'ud, 'Abd al-'Aziz ibn Aban, a liar. On every gloss, what follows is Allah's word, announced, and not a passing remark.",
            "bn": "তাবারী ও কুরতুবী দুজনেই জানান, ইবন মাসঊদ (রাঃ) এ অংশ পড়তেন 'ওয়া ইয কালা রাব্বুকুম', আর যখন তোমাদের রব বললেন। কুরতুবী বলেন, অর্থ একই। তাবারী ইবন যায়দ থেকেও একই কথা আনেন। তবে তাবারীর সম্পাদক টীকায় ইবন মাসঊদের ওই সনদের এক বর্ণনাকারী আবদুল আযীয ইবন আবানকে মিথ্যাবাদী বলেছেন। যে ব্যাখ্যাই ধরুন, এরপর যা আসছে তা আল্লাহর কথা, একটি জাতিকে ঘোষণা দিয়ে জানানো। পথ চলতি কোনো মন্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Carries It",
          "bn": "এ কথা কে বলছেন"
        },
        "p": [
          {
            "en": "The verse sits inside a speech. In 14:5 Musa (AS) is sent to bring his people from the darknesses into the light and remind them of the days of Allah; in 14:6 he tells them to remember Allah's favour when He saved them from Pharaoh's people. Al-Qurtubi records a disagreement over 14:7. Some say it is part of what Musa said to his people; others, that it is Allah's own speech: and remember, O Muhammad, when your Lord said this.",
            "bn": "আয়াতটি একটি ভাষণের ভেতরে বসানো। ১৪:৫ আয়াতে মূসা (আঃ)-কে পাঠানো হয়, যাতে তিনি নিজের জাতিকে অন্ধকার থেকে আলোয় বের করে আনেন আর আল্লাহর দিনগুলোর কথা মনে করিয়ে দেন। ১৪:৬ আয়াতে তিনি জাতিকে বলেন, আল্লাহর সেই নিয়ামত স্মরণ কর, যখন তিনি তোমাদের ফিরআউনের লোকদের হাত থেকে বাঁচালেন। ১৪:৭ নিয়ে কুরতুবী মতভেদ উল্লেখ করেন। কেউ বলেন, এটি মূসা (আঃ)-এর কথারই অংশ। কেউ বলেন, এটি আল্লাহর নিজের কথা: হে মুহাম্মাদ, স্মরণ করুন যখন আপনার রব এ কথা বললেন।"
          },
          {
            "en": "The other commentators read here keep it inside Musa's speech. The Muyassar opens with and Musa said to them, and as-Sa'di says Musa said it to urge them to thank Allah for His favours. At-Tabari glosses it as and remember also when your Lord informed you, and he ties the promised increase to what they had already received: rescue from the people of Pharaoh and release from their torment. The thanks asked of them had a named object.",
            "bn": "এখানে পড়া বাকি তাফসীরকারেরা আয়াতটিকে মূসা (আঃ)-এর ভাষণের ভেতরেই রাখেন। মুয়াসসার শুরুই করে 'মূসা তাদের বললেন' দিয়ে। সা'দী বলেন, আল্লাহর নিয়ামতের শুকরিয়ায় উৎসাহ দিতেই মূসা (আঃ) এ কথা বলেছিলেন। তাবারীর ব্যাখ্যা: আরও স্মরণ কর, যখন তোমাদের রব তোমাদের জানিয়ে দিলেন। প্রতিশ্রুত বৃদ্ধিকে তিনি জুড়ে দেন তাদের আগেই পাওয়া জিনিসের সঙ্গে: ফিরআউনের লোকদের হাত থেকে মুক্তি, তাদের নির্যাতন থেকে রেহাই। তাদের কাছে চাওয়া শুকরিয়ার বিষয় তাই নির্দিষ্ট।"
          },
          {
            "en": "Those addressed, on this reading, are the Children of Israel of Musa's time, just after a rescue. The verse describes what it describes: a reminder from their prophet, with a promise and a warning attached. It licenses nothing for or against any living person or community, Jewish or otherwise, and it passes no verdict on anyone's present standing. Al-Qurtubi's second view turns the same words towards the Prophet ﷺ, so the promise has more than a single audience.",
            "bn": "এ পাঠ অনুযায়ী সম্বোধিত মানুষেরা মূসা (আঃ)-এর যুগের বনী ইসরাঈল, সদ্য উদ্ধার পাওয়ার পর। আয়াত ঠিক ততটুকুই বলে যতটুকু বলে: তাদের নবী তাদের মনে করিয়ে দিচ্ছেন, সঙ্গে একটি প্রতিশ্রুতি ও একটি সতর্কবাণী। এ থেকে আজকের কোনো মানুষ বা সম্প্রদায়ের পক্ষে বা বিপক্ষে কিছুই প্রমাণ হয় না, ইহুদি হোক বা অন্য কেউ। কারও বর্তমান অবস্থা নিয়েও এ আয়াত কোনো রায় দেয় না। কুরতুবীর দ্বিতীয় মত একই কথাকে নবী ﷺ-এর দিকে ফেরায়। তাই এ প্রতিশ্রুতির শ্রোতা একটিমাত্র দল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "More of What, Exactly",
          "bn": "কিসে বাড়িয়ে দেবেন"
        },
        "p": [
          {
            "en": "La-in shakartum la-azidannakum: if you are grateful, I will surely increase you. The verb names no object, and the commentators supply it. Ibn Kathir: if you thank My favour upon you, I will give you more of it. As-Sa'di: more of My blessings. Al-Qurtubi and the Muyassar: more of His bounty. Al-Baghawi: an increase in blessing. At-Tabari: more of His kindnesses and favours, beyond the rescue from Pharaoh's people already given. For most of them, what grows is the blessing itself.",
            "bn": "লাইন শাকারতুম লা-আযীদান্নাকুম: যদি তোমরা শুকর কর, আমি অবশ্যই তোমাদের বাড়িয়ে দেব। কিসে বাড়াবেন, ক্রিয়ার সঙ্গে তা বলা নেই, তাফসীরকারেরা তা পূরণ করেন। ইবন কাসীর: তোমাদের উপর আমার নিয়ামতের শুকর করলে তা আরও বাড়িয়ে দেব। সা'দী: আমার নিয়ামত থেকে আরও দেব। কুরতুবী ও মুয়াসসার: তাঁর অনুগ্রহ থেকে আরও। বাগাভী: নিয়ামতে বৃদ্ধি। তাবারী: তাঁর দান ও নিয়ামতে বৃদ্ধি, ফিরআউনের লোকদের হাত থেকে আগেই দেওয়া উদ্ধারের উপরে। অর্থাৎ তাঁদের বেশির ভাগের মতে যা বাড়ে, তা নিয়ামতই।"
          },
          {
            "en": "Others widen the frame. Al-Qurtubi reports from Ibn Abbas: if you affirm His oneness and obey, I will increase you in reward, and al-Baghawi gives a similar line, introduced with it is said. Ma'arif al-Qur'an keeps to blessings but splits the increase: it may come in their amount and volume, or in their continuity and permanence. On that last reading, a blessing that simply stays, and is not withdrawn, is already part of what was promised to the grateful.",
            "bn": "অন্যরা পরিসরটা বড় করেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: যদি তোমরা তাওহীদ মানো ও আনুগত্য কর, আমি তোমাদের সওয়াব বাড়িয়ে দেব। বাগাভীও 'বলা হয়' বলে কাছাকাছি কথা আনেন। মাআরিফুল কুরআন নিয়ামতের কথাতেই থাকে, তবে বৃদ্ধিকে ভাগ করে দেখে। বৃদ্ধি হতে পারে নিয়ামতের পরিমাণে, আবার হতে পারে তার স্থায়িত্বে। শেষ অর্থটি ধরলে, যে নিয়ামত শুধু টিকে থাকে, কেড়ে নেওয়া হয় না, সেটাও শুকরকারীকে দেওয়া প্রতিশ্রুতির অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Increase in Obedience, Disputed",
          "bn": "আনুগত্যে বৃদ্ধি: মতভেদ"
        },
        "p": [
          {
            "en": "A further answer drew a ruling. At-Tabari reports from 'Ali ibn Salih, from Sufyan and from al-Hasan: I will increase you from My obedience. Al-Qurtubi reports the same from al-Hasan. At-Tabari rejects it plainly. There is no intelligible ground for it, he says, because obedience has not been mentioned in this place, so that it could be said: thank Me for it and I will increase you in it. What has been mentioned is Allah's favour on Musa's people, so the increase must be of His favours.",
            "bn": "আরেকটি উত্তর নিয়ে স্পষ্ট মতামত এসেছে। তাবারী আলী ইবন সালিহ, সুফিয়ান ও হাসান বসরী থেকে বর্ণনা করেন: আমি তোমাদের আমার আনুগত্যে বাড়িয়ে দেব। কুরতুবীও হাসান বসরী থেকে একই কথা আনেন। তাবারী কথাটা সরাসরি নাকচ করেন। তাঁর যুক্তি, এ জায়গায় আনুগত্যের কোনো উল্লেখই নেই যে বলা যাবে: এর শুকর কর, আমি এটাই বাড়িয়ে দেব। উল্লেখ আছে মূসা (আঃ)-এর জাতির উপর আল্লাহর নিয়ামতের। তাই বৃদ্ধিও হতে হবে নিয়ামতেরই।"
          },
          {
            "en": "He leaves a door open: the reading could stand if it means, if you are grateful and so obey Me through thanking, I will increase you in the means of gratitude that help you towards it. Al-Qurtubi, setting blessing, obedience and reward side by side, says instead that the meaning of these sayings is close. Both positions are kept here without a ruling. On one point al-Qurtubi does not hedge: the verse is an explicit text that gratitude is a cause of the increase.",
            "bn": "তবু তাবারী একটা পথ খোলা রাখেন। কথাটা টিকতে পারে যদি অর্থ হয়: তোমরা শুকর কর আর শুকরের মাধ্যমে আমার আনুগত্য কর, তাহলে শুকরের সহায়ক উপকরণ আমি তোমাদের আরও দেব। কুরতুবী নিয়ামত, আনুগত্য আর সওয়াব পাশাপাশি রেখে বলেন, এ কথাগুলোর অর্থ কাছাকাছি। এখানে দুই অবস্থানই রাখা হলো, কোনোটির পক্ষে রায় ছাড়া। তবে একটি বিষয়ে কুরতুবী কোনো দ্বিধা রাখেন না: আয়াতটি স্পষ্ট দলিল যে শুকরই বৃদ্ধির কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Tongue and Use",
          "bn": "অন্তর, জবান আর ব্যবহার"
        },
        "p": [
          {
            "en": "What, then, is shukr? As-Sa'di defines it in three parts: the heart's acknowledgement of Allah's blessings, praise of Allah for them, and spending them in what pleases Him; ingratitude for a blessing, he adds, is the opposite. Al-Qurtubi's summary is close: the reality of thanks is to acknowledge the blessing as the Giver's, and not to spend it in anything but obedience to Him. At-Tabari puts the thanks of Musa's people in obeying their Lord in what He commanded and forbade.",
            "bn": "তাহলে শুকর আসলে কী? সা'দী তিনটি অংশে এর সংজ্ঞা দেন: অন্তর দিয়ে আল্লাহর নিয়ামত স্বীকার করা, সে নিয়ামতের জন্য আল্লাহর প্রশংসা করা, আর নিয়ামতকে তাঁর সন্তুষ্টির পথে খরচ করা। তিনি যোগ করেন, নিয়ামতের নাশুকরি এর ঠিক উল্টো। কুরতুবীর সারকথাও কাছাকাছি: শুকরের হাকীকত হলো নিয়ামতকে দাতার দান বলে স্বীকার করা, আর তাঁর আনুগত্যের বাইরে তা খরচ না করা। তাবারী মূসা (আঃ)-এর জাতির শুকরকে দেখেন রবের আনুগত্যে, তাঁর আদেশ ও নিষেধ মেনে চলায়।"
          },
          {
            "en": "Ma'arif al-Qur'an frames it from the other side: not wasting blessings in acts of disobedience or in what is prohibited, and trying to shape one's deeds to His pleasure. Al-Qurtubi relays the answer of an unnamed righteous man asked about gratitude to Allah: that you do not use His blessings to grow strong for disobeying Him. Al-Baghawi adds a saying, introduced with it is said: gratitude is the fetter of what is present and the snare of what is missing.",
            "bn": "মাআরিফুল কুরআন উল্টো দিক থেকে দেখে: নিয়ামতকে নাফরমানি বা হারাম কাজে নষ্ট না করা, আর নিজের আমলকে তাঁর সন্তুষ্টির মাপে গড়ার চেষ্টা করা। কুরতুবী এক নেককার মানুষের উত্তর আনেন, যাঁর নাম তিনি বলেননি। আল্লাহর শুকর সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: তাঁর নিয়ামত থেকে শক্তি নিয়ে তাঁরই নাফরমানি না করা। বাগাভী 'বলা হয়' বলে একটি উক্তি যোগ করেন: শুকর হলো যা আছে তার বাঁধন, আর যা নেই তার ফাঁদ।"
          },
          {
            "en": "Al-Qurtubi also relays, with the words it is related and with no chain, that Dawud (AS) said: my Lord, how can I thank You, when my thanks to You is itself a fresh blessing from You? And He said: O Dawud, now you have thanked Me. From it al-Qurtubi draws his definition: the acknowledgement is the thanks. Beside as-Sa'di, the parts read as a single act: the heart knows the source, the tongue praises it, and the hand uses the gift as its Giver would want.",
            "bn": "কুরতুবী 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়া, দাউদ (আঃ)-এর একটি কথাও আনেন: হে আমার রব, আমি আপনার শুকর কীভাবে করব, যখন আমার শুকরটাই আপনার পক্ষ থেকে আমার উপর নতুন নিয়ামত? তিনি বললেন: হে দাউদ, এখনই তুমি আমার শুকর করলে। কুরতুবী এ থেকেই তাঁর সংজ্ঞা টানেন: স্বীকার করাটাই শুকর। সা'দীর পাশে রাখলে অংশগুলো একই কাজ বলে মনে হয়। অন্তর জানে নিয়ামত কোথা থেকে এল, জবান তার প্রশংসা করে, আর হাত সে দানকে সেখানে লাগায় যেখানে দাতা চান।"
          }
        ]
      },
      {
        "h": {
          "en": "Covering Over and Denying",
          "bn": "ঢেকে রাখা ও অস্বীকার"
        },
        "p": [
          {
            "en": "Wa la-in kafartum: and if you are ungrateful. Ibn Kathir glosses it with a cluster of verbs: if you are ungrateful for the blessings, cover them over and deny them. Al-Baghawi: deny My blessing and do not thank Me for it. At-Tabari: deny Allah's favour by abandoning thanks for it, going against His command and prohibition, and committing sins against Him. The Muyassar: deny the blessing of Allah. In each, kufr is the denial of a blessing, the opposite of shukr, as as-Sa'di says outright.",
            "bn": "ওয়া লাইন কাফারতুম: আর যদি তোমরা নাশুকরি কর। ইবন কাসীর কয়েকটি ক্রিয়া দিয়ে অর্থ করেন: যদি নিয়ামতের নাশুকরি কর, তা ঢেকে রাখ আর অস্বীকার কর। বাগাভী: আমার নিয়ামত অস্বীকার কর আর শুকর না কর। তাবারী: শুকর ছেড়ে দিয়ে, তাঁর আদেশ-নিষেধের বিরোধিতা করে আর গুনাহে জড়িয়ে আল্লাহর নিয়ামত অস্বীকার কর। মুয়াসসার: আল্লাহর নিয়ামত অস্বীকার কর। প্রতিটিতে কুফর মানে নিয়ামতকে অস্বীকার, শুকরের উল্টো। সা'দীও এ কথা সোজাসুজি বলেন।"
          },
          {
            "en": "Al-Qurtubi gives a pair of glosses: you denied My right, and, introduced with it is said, My blessings. The first leans towards kufr as refusing what is owed to Allah, close to disbelief; the second keeps it to thanklessness. At-Tabari's gloss on the threat holds both together: I will punish you as I punish those of My creation who disbelieve in Me. So the English printed here says if you deny, the Bengali if you are ungrateful, and both have support.",
            "bn": "কুরতুবী জোড়া অর্থ দেন: তোমরা আমার হক অস্বীকার করলে, আর 'বলা হয়' বলে: আমার নিয়ামত অস্বীকার করলে। প্রথম অর্থ কুফরকে নিয়ে যায় আল্লাহর প্রাপ্য অস্বীকারের দিকে, যা কুফরির কাছাকাছি। দ্বিতীয় অর্থ তাকে নাশুকরির মধ্যেই রাখে। শাস্তির কথায় তাবারীর ব্যাখ্যা দুটোকে এক করে: আমি তোমাদের শাস্তি দেব, যেমন আমার সৃষ্টির মধ্যে যারা আমাকে অস্বীকার করে তাদের দিই। তাই এখানে ছাপা ইংরেজি অনুবাদ বলে 'যদি অস্বীকার কর', বাংলা অনুবাদ বলে 'যদি অকৃতজ্ঞ হও'। তাফসীরকারদের ব্যাখ্যায় দুটোরই ভিত্তি আছে।"
          },
          {
            "en": "The severe punishment is also spelled out. Ibn Kathir: depriving them of the blessing and punishing their ingratitude. As-Sa'di: part of it is that He removes the blessing He had given. Ma'arif al-Qur'an: in this world the blessing may be taken back suddenly, or a person may fall into circumstances that leave him unable to use it, and punishment awaits in the Hereafter as well. In all of them, the first loss named is the gift that went unthanked.",
            "bn": "কঠিন শাস্তি বলতে কী, তাফসীরকারেরা তাও খুলে বলেন। ইবন কাসীর: নিয়ামত থেকে বঞ্চিত করা, আর নাশুকরির জন্য শাস্তি দেওয়া। সা'দী: এর একটি অংশ হলো, যে নিয়ামত দিয়েছিলেন তা তুলে নেওয়া। মাআরিফুল কুরআন: দুনিয়াতে নিয়ামত হঠাৎ কেড়ে নেওয়া হতে পারে, কিংবা মানুষ এমন অবস্থায় পড়তে পারে যে নিয়ামত থাকলেও কাজে লাগাতে পারে না। আখিরাতেও শাস্তি অপেক্ষা করে। সব ব্যাখ্যাতেই প্রথম যে ক্ষতির কথা আসে, তা সেই দানটিরই, যার শুকর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn Promise, Stated Warning",
          "bn": "কসমের প্রতিশ্রুতি, বিবৃত সতর্কতা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an points to a difference in shape between the halves. The promise is emphatic, la-azidannakum, I shall certainly give you more. For the ungrateful, however, the verse does not say la-u'adhdhibannakum, I shall certainly punish you. It says instead that My punishment is severe, which Ma'arif calls a limited warning: My punishment, to whomever it reaches, is very severe. In that wording Ma'arif sees a hint that not every ungrateful person must undergo the punishment, since the likelihood of forgiveness also exists.",
            "bn": "মাআরিফুল কুরআন দুই অংশের গড়নের একটা পার্থক্য দেখায়। প্রতিশ্রুতিটি জোরালো: লা-আযীদান্নাকুম, আমি অবশ্যই তোমাদের আরও দেব। কিন্তু নাশুকরদের বেলায় আয়াত বলে না লা-উআযযিবান্নাকুম, আমি অবশ্যই তোমাদের শাস্তি দেব। বলে: আমার শাস্তি কঠিন। মাআরিফ একে বলে সীমিত সতর্কবাণী, অর্থাৎ আমার শাস্তি যার কাছে পৌঁছায়, তার জন্য তা খুবই কঠিন। এ শব্দচয়নে মাআরিফ একটা ইঙ্গিত দেখে: প্রত্যেক নাশুকরকেই যে শাস্তি পেতে হবে এমন নয়, কারণ মাফ পাওয়ার সম্ভাবনাও থাকে।"
          },
          {
            "en": "Not every commentator read here draws that out. The Muyassar paraphrases the second half as a direct pledge, that He will surely punish you with a severe punishment, and at-Tabari glosses it in Allah's own voice: I will punish you. Al-Qurtubi notes only that a punishment is promised for kufr just as the increase is promised for gratitude. Ma'arif's reading of the shape is his own, and the difference between them is kept here as it was found.",
            "bn": "এখানে পড়া সব তাফসীরকার এ ইঙ্গিত টানেন না। মুয়াসসার দ্বিতীয় অংশকে সরাসরি অঙ্গীকারের ভাষায় বলে: তিনি তোমাদের অবশ্যই কঠিন শাস্তি দেবেন। তাবারীর ব্যাখ্যাতেও আল্লাহ নিজেই বলছেন: আমি তোমাদের শাস্তি দেব। কুরতুবী শুধু বলেন, শুকরের জন্য যেমন বৃদ্ধির ওয়াদা, কুফরের জন্য তেমনি শাস্তির ওয়াদা। গড়নের যে পাঠ মাআরিফ দেয়, তা মাআরিফেরই। মতের এ পার্থক্য যেমন পাওয়া গেছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Deprived by One's Own Sin",
          "bn": "নিজের গুনাহে বঞ্চনা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one narration, introduced as it has come in the hadith, with no collection named: the servant is deprived of provision for a sin that he commits. Sunan Ibn Majah records it from Thawban, in these words: \"Nothing increases one's life span except righteousness and nothing repels the Divine decree except supplication, and a man may be deprived of provision by a sin that he commits.\" (Ibn Majah 4022). The text consulted shows no grading, and none is claimed here.",
            "bn": "ইবন কাসীর আয়াতের সঙ্গে একটি বর্ণনা জুড়ে দেন। 'হাদীসে এসেছে' বলে তিনি তা আনেন, কোনো গ্রন্থের নাম বলেন না: বান্দা যে গুনাহ করে, তার কারণে রিযক থেকে বঞ্চিত হয়। সুনান ইবন মাজাহ ছাওবান (রাঃ) থেকে তা এই ভাষায় বর্ণনা করেছে: \"নেক আচরণ ছাড়া কোনো কিছু আয়ু বাড়ায় না, দোয়া ছাড়া কোনো কিছু তাকদীর ফেরায় না। আর মানুষ নিজের করা গুনাহের কারণে রিযক থেকে বঞ্চিত হতে পারে।\" (ইবন মাজাহ ৪০২২)। যে পাঠ থেকে এটি মিলিয়ে দেখা হয়েছে, সেখানে কোনো মান উল্লেখ নেই। তাই এখানেও কোনো মান দাবি করা হচ্ছে না।"
          },
          {
            "en": "It says a man may be deprived, and it speaks to the sinner about his own account. It licenses no one to read another person's poverty, illness or loss as proof of ingratitude or sin. Hardship came to Musa's people too, and Ibn Kathir reads the great bala' of 14:6 either as a favour or as the trial of what Pharaoh did to them. A longer report he cites from Ahmad's Musnad, with his own doubts about a narrator, is not used here.",
            "bn": "বর্ণনাটি বলে, মানুষ বঞ্চিত হতে পারে, আর কথাটা গুনাহগারকে বলে তার নিজের হিসাব নিয়ে। অন্য কারও দারিদ্র্য, অসুখ বা ক্ষতিকে নাশুকরি বা গুনাহের প্রমাণ বানানোর অধিকার এ বর্ণনা কাউকে দেয় না। কষ্ট মূসা (আঃ)-এর জাতির উপরও এসেছিল। ১৪:৬ আয়াতের 'মহা বালা' কথাটিকে ইবন কাসীর দুইভাবে পড়েন: হয় নিয়ামত, নয়তো ফিরআউন তাদের সঙ্গে যা করত সেই পরীক্ষা। মুসনাদে আহমাদ থেকে ইবন কাসীর একটি দীর্ঘ ঘটনাও আনেন, যার এক বর্ণনাকারীকে নিয়ে তিনি নিজেই সংশয় তুলে ধরেন। এখানে সেটি নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks With a Named Object",
          "bn": "নাম ধরে শুকর"
        },
        "p": [
          {
            "en": "The definitions above give a check for any day. Name the blessing in the heart and know where it came from; praise Allah for it in words; then ask what it is being used for. The righteous man in al-Qurtubi set the hardest test: whether His blessing is giving you strength for something He dislikes. Musa (AS) gave his people a named blessing to thank Allah for, their rescue, and a reader's thanks can be just as specific.",
            "bn": "উপরের সংজ্ঞাগুলো থেকে যেকোনো দিনের জন্য একটা যাচাই পাওয়া যায়। অন্তরে নিয়ামতটির নাম নিন, আর জানুন তা কোথা থেকে এল। মুখে তার জন্য আল্লাহর প্রশংসা করুন। তারপর নিজেকে জিজ্ঞেস করুন, এটা কোন কাজে লাগছে। কুরতুবীর বর্ণিত নেককার মানুষটি সবচেয়ে কঠিন পরীক্ষাটা দিয়েছেন: তাঁর নিয়ামত কি আপনাকে এমন কাজের শক্তি জোগাচ্ছে, যা তিনি অপছন্দ করেন? মূসা (আঃ) জাতিকে শুকর করার জন্য নির্দিষ্ট নিয়ামতের নাম দিয়েছিলেন, তাদের উদ্ধার। আপনার শুকরও ততটাই নির্দিষ্ট হতে পারে।"
          },
          {
            "en": "2:152 has already given the bare command, be grateful to Me and do not be ungrateful; 14:7 adds what follows each choice. The next verse, 14:8, finishes Musa's words: if you and everyone on earth are ungrateful, Allah is Free of need and Praiseworthy. Ibn Kathir explains there that Allah does not need the gratitude of His servants. The increase promised here is wholly for whoever thanks, and the loss warned of falls only on whoever covers the gift over.",
            "bn": "২:১৫২ আয়াত আগেই সরল নির্দেশ দিয়েছে: আমার শুকর কর, নাশুকরি করো না। ১৪:৭ আয়াত জানিয়ে দেয় প্রতিটি পথের পরিণাম কী। পরের আয়াত ১৪:৮ মূসা (আঃ)-এর কথা শেষ করে: তোমরা আর দুনিয়ার সবাই যদি নাশুকরি কর, আল্লাহ অমুখাপেক্ষী, প্রশংসিত। ইবন কাসীর সেখানে বলেন, বান্দার শুকরের কোনো প্রয়োজন আল্লাহর নেই। তাই এখানে যে বৃদ্ধির প্রতিশ্রুতি, তার পুরোটাই শুকরকারীর জন্য। আর যে ক্ষতির সতর্কবাণী, তা পড়ে শুধু তার উপর, যে দানটিকে ঢেকে রাখে।"
          }
        ]
      }
    ]
  },
  "14:9": {
    "sections": [
      {
        "h": {
          "en": "News Pressed on the Hearer",
          "bn": "শ্রোতার সামনে চেনা খবর"
        },
        "p": [
          {
            "en": "A-lam ya'tikum naba'u alladhina min qablikum: has the news of those before you not reached you? The verse follows 14:8, where Musa (AS) tells his people that if they and everyone on earth were ungrateful, Allah is free of need and praiseworthy. The question does not ask for information. It presses on the hearers something they already hold. Al-Qurtubi glosses naba' simply as khabar, news, with the plural anba'. The news named first is that of three peoples: the people of Nuh, 'Ad and Thamud.",
            "bn": "আলাম ইয়া'তিকুম নাবাউল্লাযীনা মিন কাবলিকুম: তোমাদের আগে যারা ছিল, তাদের খবর কি তোমাদের কাছে পৌঁছায়নি? আয়াতটি এসেছে ১৪:৮-এর পরে। সেখানে মূসা (আঃ) তাঁর জাতিকে বলেন, তোমরা আর পৃথিবীর সবাই অকৃতজ্ঞ হলেও আল্লাহ অমুখাপেক্ষী, প্রশংসিত। এ প্রশ্ন কিছু জানতে চায় না। শ্রোতারা যা আগে থেকেই জানে, সেটাই তাদের সামনে চেপে ধরে। কুরতুবী নাবা শব্দের অর্থ দেন সোজাসুজি খাবার, মানে খবর, বহুবচনে আনবা। প্রথমে যে খবরের নাম আসে, তা তিনটি জাতির: নূহের জাতি, ‘আদ আর সামূদ।"
          },
          {
            "en": "At-Tabari reads the sentence in order. Those before you are the nations that passed away before you; the people of Nuh are named to explain who 'those' are, and 'Ad is joined to them. Then wa-lladhina min ba'dihim, and those after them, which at-Tabari takes as those after the people of Nuh, 'Ad and Thamud. Al-Qurtubi calls the story of the three well known, told by Allah in His Book. As-Sa'di likewise says Allah mentions their stories in His Book and sets them out at length.",
            "bn": "তাবারী বাক্যটি পড়েন ধাপে ধাপে। তোমাদের আগে যারা ছিল, মানে তোমাদের আগে যেসব জাতি গত হয়েছে। 'যারা' বলতে কারা, তা বোঝাতে নূহের জাতির নাম এসেছে, আর ‘আদকে তাদের সঙ্গে জুড়ে দেওয়া হয়েছে। তারপর ওয়াল্লাযীনা মিন বা'দিহিম, আর তাদের পরে যারা এসেছে। তাবারীর মতে এর অর্থ নূহের জাতি, ‘আদ ও সামূদের পরবর্তীরা। কুরতুবী বলেন, এই তিনটি জাতির কাহিনি সুপরিচিত, আল্লাহ তাঁর কিতাবে তা শুনিয়েছেন। সা'দীও বলেন, আল্লাহ তাঁর কিতাবে তাদের কাহিনি উল্লেখ করেছেন এবং বিস্তারিত বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Musa's Words, or a Fresh Address",
          "bn": "মূসার কথা, নাকি নতুন সম্বোধন"
        },
        "p": [
          {
            "en": "Who speaks the verse is itself disputed. At-Tabari opens his comment by saying that Allah is relating what Musa (AS) said to his people: O my people, has the news of those before you not reached you? Ibn Kathir quotes Ibn Jarir, which is at-Tabari's own name, as saying that the verse completes Musa's speech, part of his reminding them of the days of Allah, meaning His retribution on the nations that denied the messengers. Then Ibn Kathir adds that what Ibn Jarir said is open to question.",
            "bn": "আয়াতের কথাগুলো কার মুখের, তা নিয়েই মতভেদ আছে। তাবারী শুরুতেই বলেন, আল্লাহ এখানে মূসা (আঃ)-এর কথা শোনাচ্ছেন, যা তিনি নিজের জাতিকে বলেছিলেন: হে আমার জাতি, তোমাদের আগের লোকদের খবর কি তোমাদের কাছে আসেনি? ইবন কাসীর ইবন জারীরের উক্তি উদ্ধৃত করেন। ইবন জারীর তাবারীরই নাম। তাঁর কথা, আয়াতটি মূসা (আঃ)-এর বক্তব্যের শেষাংশ। মূসা (আঃ) তাদের আল্লাহর দিনগুলোর কথা মনে করিয়ে দিচ্ছিলেন, মানে রাসূলদের অস্বীকারকারী জাতিগুলোর উপর আল্লাহর প্রতিশোধ। তারপর ইবন কাসীর যোগ করেন, ইবন জারীরের এ কথা প্রশ্নসাপেক্ষ।"
          },
          {
            "en": "His own view is that the verse is a fresh statement from Allah to this community. He gives the reason with caution: it has been said that the story of 'Ad and Thamud is not in the Torah, and had Musa told it to his people, both stories would surely be there. He closes with 'and Allah knows best'. Al-Qurtubi lists three views and settles none: the words are Musa's; they are Allah's, as if the Prophet ﷺ is told to recall what his Lord said; or they open a new address from Allah. The Muyassar addresses the verse to the community of Muhammad ﷺ.",
            "bn": "ইবন কাসীরের নিজের মত, আয়াতটি এই উম্মতের প্রতি আল্লাহর নতুন বক্তব্য। কারণটা তিনি সাবধানে বলেন: বলা হয়ে থাকে, ‘আদ ও সামূদের কাহিনি তাওরাতে নেই। মূসা (আঃ) যদি নিজের জাতিকে তা শোনাতেন, তবে দুটি কাহিনিই নিশ্চয় তাওরাতে থাকত। শেষে তিনি বলেন, আল্লাহই ভালো জানেন। কুরতুবী তিনটি মত উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না। এক, কথাগুলো মূসা (আঃ)-এর। দুই, কথাগুলো আল্লাহর, যেন নবী ﷺ-কে বলা হচ্ছে, তোমার রব যা বলেছেন তা স্মরণ করো। তিন, এখান থেকে আল্লাহর নতুন সম্বোধন শুরু। মুয়াসসার আয়াতটিকে মুহাম্মাদ ﷺ-এর উম্মতের প্রতি সম্বোধন হিসেবে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known to Allah Alone",
          "bn": "যাদের চেনেন শুধু আল্লাহ"
        },
        "p": [
          {
            "en": "La ya'lamuhum illa-llah: none knows them but Allah. At-Tabari explains it as none counts their number or knows their full extent but Allah. Al-Qurtubi gives it two sides: none counts their number, and none knows their lineage, except Allah. He adds that genealogists, even when they trace descent back to Adam (AS), do not claim to have counted every nation; they trace some lines and keep silent about others. As-Sa'di names two causes: the sheer number of these peoples, and the fact that their reports have been effaced.",
            "bn": "লা ইয়া'লামুহুম ইল্লাল্লাহ: আল্লাহ ছাড়া কেউ তাদের জানে না। তাবারীর ব্যাখ্যা, তাদের সংখ্যা গুনে শেষ করা আর তারা কত ছিল তা জানা আল্লাহ ছাড়া কারও পক্ষে সম্ভব নয়। কুরতুবী কথাটির দুটি দিক দেখান। তাদের সংখ্যা আল্লাহ ছাড়া কেউ গুনতে পারে না, আর তাদের বংশও তিনি ছাড়া কেউ জানে না। তিনি যোগ করেন, বংশবিশারদেরা আদম (আঃ) পর্যন্ত বংশ টানলেও সব জাতিকে গুনে ফেলার দাবি করেন না। কিছু ধারা তাঁরা মেলান, বাকিগুলো নিয়ে চুপ থাকেন। সা'দী দুটি কারণ বলেন: এই জাতিগুলোর বিপুল সংখ্যা, আর তাদের খবর মুছে যাওয়া।"
          },
          {
            "en": "Here the commentators bring a saying of 'Abdullah ibn Mas'ud. At-Tabari carries it by four chains through Abu Ishaq from 'Amr ibn Maymun, three of them naming Ibn Mas'ud. In one, Ibn Mas'ud is described reciting the passage up to la ya'lamuhum illa-llah and then saying: the genealogists have lied. Ibn Kathir gives it through Ibn Ishaq from 'Amr ibn Maymun from 'Abdullah; al-Baghawi introduces it with 'it is narrated'; al-Qurtubi presents it as something Ibn Mas'ud used to say whenever he recited the verse.",
            "bn": "এখানে তাফসীরকারেরা আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি উক্তি আনেন। তাবারী তা এনেছেন চারটি সনদে, আবু ইসহাক থেকে, তিনি আমর ইবন মাইমূন থেকে। এর তিনটিতে ইবন মাসউদ (রাঃ)-এর নাম আছে। একটি বর্ণনায় আছে, ইবন মাসউদ (রাঃ) লা ইয়া'লামুহুম ইল্লাল্লাহ পর্যন্ত তিলাওয়াত করতেন, তারপর বলতেন: বংশবিশারদেরা মিথ্যা বলেছে। ইবন কাসীর তা এনেছেন ইবন ইসহাকের সূত্রে, আমর ইবন মাইমূন থেকে, তিনি আবদুল্লাহ (রাঃ) থেকে। বাগাভী শুরু করেন 'বর্ণিত আছে' বলে। কুরতুবী বলেন, আয়াতটি পড়লেই ইবন মাসউদ (রাঃ) এ কথা বলতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Family Lines Stop",
          "bn": "যেখানে থেমে যায় বংশতালিকা"
        },
        "p": [
          {
            "en": "Two further remarks are attached to the verse, and the books do not give them in one wording. Ibn Kathir has 'Urwa ibn az-Zubayr saying: we have found no one who knows what lies beyond Ma'add ibn 'Adnan. Al-Qurtubi, opening with 'it is narrated', has 'Urwa say that no one knows what lies between 'Adnan and Isma'il (AS). For Ibn 'Abbas, al-Qurtubi gives thirty unknown forefathers between 'Adnan and Isma'il, while al-Baghawi gives thirty generations between Ibrahim (AS) and 'Adnan whom only Allah knows. Neither cites a chain for these.",
            "bn": "আয়াতটির সঙ্গে আরও দুটি মন্তব্য যুক্ত আছে, তবে বিভিন্ন গ্রন্থে সেগুলো একই ভাষায় আসেনি। ইবন কাসীরের বর্ণনায় উরওয়া ইবনুয যুবাইর বলেন: মাআদ ইবন আদনানের পরে কী আছে, তা জানে এমন কাউকে আমরা পাইনি। কুরতুবী 'বর্ণিত আছে' বলে উরওয়ার কথা আনেন অন্যভাবে: আদনান আর ইসমাঈল (আঃ)-এর মাঝখানে কী আছে, তা কেউ জানে না। ইবন আব্বাস (রাঃ)-এর বেলায় কুরতুবী বলেন, আদনান ও ইসমাঈলের মাঝে ত্রিশজন পূর্বপুরুষ আছেন, যাদের কেউ চেনে না। বাগাভী বলেন, ইবরাহীম (আঃ) ও আদনানের মাঝে ত্রিশ প্রজন্ম, যাদের আল্লাহ ছাড়া কেউ জানে না। এসব বর্ণনার কোনো সনদ দুজনের কেউই দেননি।"
          },
          {
            "en": "Al-Baghawi adds that Malik ibn Anas disliked a person tracing his own line father by father back to Adam, and the same for the Prophet ﷺ, because no one but Allah knows those forefathers. Al-Qurtubi also records, with 'it is narrated' and no chain, a version that puts 'the genealogists have lied' in the Prophet's own mouth. It is not confirmed here in any collection, and no fetched commentary attaches a confirmed sound hadith to this verse. So these reports ground no genealogy. What they share is a limit: human records end where Allah's knowledge does not.",
            "bn": "বাগাভী যোগ করেন, মালিক ইবন আনাস পছন্দ করতেন না যে কেউ বাবার পর বাবা ধরে নিজের বংশ আদম (আঃ) পর্যন্ত টেনে নেবে। নবী ﷺ-এর বেলায়ও তিনি একই কথা বলতেন, কারণ সেই পূর্বপুরুষদের আল্লাহ ছাড়া কেউ জানে না। কুরতুবী 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়াই, এমন এক বর্ণনাও আনেন, যেখানে 'বংশবিশারদেরা মিথ্যা বলেছে' কথাটি নবী ﷺ-এর নিজের মুখে। কোনো হাদীসগ্রন্থে এখানে তা যাচাই করা যায়নি। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে যাচাই করা সহীহ হাদীস যুক্ত করেনি। তাই এসব বর্ণনা দিয়ে কোনো বংশতালিকা দাঁড় করানো যায় না। এগুলোর মিল একটা সীমায়: মানুষের লেখা ইতিহাস যেখানে ফুরায়, আল্লাহর জ্ঞান সেখানে ফুরায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs Answered With Suspicion",
          "bn": "প্রমাণের জবাবে সন্দেহ"
        },
        "p": [
          {
            "en": "Ja'athum rusuluhum bi-l-bayyinat: their messengers came to them with clear proofs. At-Tabari says the messengers came calling these nations to worship Allah sincerely, bringing proofs and indications of the truth of that call, meaning miracles. Ibn Kathir stacks the adjectives: arguments and evidences that were clear, dazzling and decisive. As-Sa'di adds a general rule, that Allah sent no messenger without giving him signs of a kind people would believe in. Yet when these proofs came, he says, the peoples did not yield to them but held themselves above them.",
            "bn": "জাআতহুম রুসুলুহুম বিল-বাইয়্যিনাত: তাদের রাসূলেরা তাদের কাছে স্পষ্ট প্রমাণ নিয়ে এসেছিলেন। তাবারী বলেন, রাসূলেরা এই জাতিগুলোকে একনিষ্ঠভাবে আল্লাহর ইবাদতের দিকে ডেকেছিলেন। সেই ডাক যে সত্য, তার দলিল ও নিদর্শনও সঙ্গে এনেছিলেন, মানে মুজিযা। ইবন কাসীর একের পর এক বিশেষণ জোড়েন: স্পষ্ট, চোখ ধাঁধানো, অকাট্য যুক্তি ও প্রমাণ। সা'দী একটা সাধারণ নিয়মের কথা বলেন। আল্লাহ যে রাসূলকেই পাঠিয়েছেন, তাঁকে এমন নিদর্শন দিয়েছেন, যা দেখে মানুষ ঈমান আনতে পারে। তবু এসব প্রমাণ যখন এল, জাতিগুলো তার সামনে মাথা নোয়াল না, বরং অহংকারে মুখ ফিরিয়ে নিল।"
          },
          {
            "en": "Then their words: inna kafarna bima ursiltum bihi, we disbelieve in what you have been sent with. Al-Qurtubi notes that 'sent' here means sent as you claim; they were not conceding that anyone had sent them. At-Tabari names what they rejected: the call to leave the worship of idols. They add wa-inna la-fi shakkin mimma tad'unana ilayhi murib, and we are in disquieting doubt about what you call us to. At-Tabari explains murib as a doubt that makes us suspicious, and al-Qurtubi gives the suspicion its content: we think you are after kingship and worldly gain.",
            "bn": "তারপর তাদের কথা: ইন্না কাফারনা বিমা উরসিলতুম বিহী, তোমাদের যা দিয়ে পাঠানো হয়েছে, আমরা তা অস্বীকার করি। কুরতুবী খেয়াল করিয়ে দেন, 'পাঠানো' মানে এখানে তোমাদের দাবি অনুযায়ী পাঠানো। কেউ তাঁদের পাঠিয়েছেন, এ কথা তারা মেনে নিচ্ছিল না। তাবারী বলেন, তারা প্রত্যাখ্যান করছিল মূর্তিপূজা ছাড়ার আহ্বান। এরপর তারা বলে, ওয়া ইন্না লাফী শাক্কিম মিম্মা তাদ‘উনানা ইলাইহি মুরীব, তোমরা আমাদের যেদিকে ডাকছ, তা নিয়ে আমরা অস্থির করা সন্দেহে আছি। তাবারীর ব্যাখ্যায় মুরীব হলো এমন সন্দেহ, যা আমাদের মনে অবিশ্বাস জাগায়। কুরতুবী সেই অবিশ্বাসের চেহারাও দেখান: আমাদের ধারণা, তোমরা রাজত্ব আর দুনিয়া চাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Fingers Bitten in Fury",
          "bn": "রাগে কামড়ানো আঙুল"
        },
        "p": [
          {
            "en": "Fa-raddu aydiyahum fi afwahihim: literally, they returned their hands into their mouths. At-Tabari opens by saying the people of interpretation differ over it, and the commentators list more readings of this clause than of any other in the verse. The first comes from Ibn Mas'ud, through Abu al-Ahwas and through Hubayra: they bit on their hands in rage. The narrations differ only in detail, on their fingers or on their fingertips, and in one the narrator says 'like this' and bites his own hand.",
            "bn": "ফারাদ্দূ আইদিয়াহুম ফী আফওয়াহিহিম: শাব্দিক অর্থে, তারা নিজেদের হাত মুখের ভেতর ফিরিয়ে দিল। তাবারী শুরুতেই বলেন, এর ব্যাখ্যায় তাফসীরবিদদের মতভেদ আছে। আসলে এ আয়াতের আর কোনো অংশে তাফসীরকারেরা এত বেশি ব্যাখ্যা আনেননি। প্রথম ব্যাখ্যা ইবন মাসউদ (রাঃ)-এর, আবুল আহওয়াস ও হুবাইরার সূত্রে: তারা রাগে নিজেদের হাত কামড়েছিল। বর্ণনাগুলোর তফাত শুধু খুঁটিনাটিতে। কোথাও আঙুল কামড়ানো, কোথাও আঙুলের ডগা। একটি বর্ণনায় বর্ণনাকারী 'এভাবে' বলে নিজের হাত কামড়ে দেখান।"
          },
          {
            "en": "The chains even keep the gesture. At-Tabari reports that Shu'ba, one of its narrators, put the fingertips of his left hand to his mouth, and that 'Affan, after him, showed it by putting the tips of his outspread fingers into his mouth. Ibn Zayd held the same reading and recited 3:119, where the hypocrites, alone, bite their fingertips in rage. At-Tabari judges this the most likely meaning, citing the same verse, and calls it the familiar usage and the understood sense of returning the hand to the mouth.",
            "bn": "সনদগুলো এমনকি ভঙ্গিটাও ধরে রেখেছে। তাবারী জানান, বর্ণনাকারীদের একজন শু‘বা তাঁর বাম হাতের আঙুলের ডগা মুখে রেখেছিলেন। তাঁর পরে আফফান হাতের আঙুল ছড়িয়ে ডগাগুলো মুখের ভেতর ঢুকিয়ে দেখিয়েছিলেন। ইবন যায়দও এই ব্যাখ্যা নিয়েছেন এবং ৩:১১৯ আয়াত পড়েছেন। সেখানে মুনাফিকেরা একা হলে রাগে আঙুলের ডগা কামড়ায়। তাবারী একই আয়াতের দলিল দিয়ে এ অর্থকেই সবচেয়ে সঠিকের কাছাকাছি বলেন। তাঁর মতে হাত মুখে ফিরিয়ে দেওয়ার পরিচিত ব্যবহার আর বোধগম্য অর্থ এটাই।"
          },
          {
            "en": "Al-Qurtubi calls this the reading with the soundest chain, and explains the rage: the messengers' message called the people foolish in their judgement and spoke against their idols. He quotes al-Qutabi as saying he never heard an Arab use the phrase for abandoning what one is told to do; it means biting the hands in fury. The Muyassar takes the same line: they bit their hands in rage and in disdain for accepting faith. A related report from Ibn 'Abbas, through al-'Awfi, says that when they heard Allah's Book they were amazed and put their hands back to their mouths.",
            "bn": "কুরতুবী বলেন, সনদের দিক থেকে এ ব্যাখ্যাই সবচেয়ে মজবুত। রাগের কারণও তিনি বলেন: রাসূলদের বার্তা তাদের বুদ্ধিকে নির্বোধ বলেছিল, আর তাদের মূর্তিগুলোর নিন্দা করেছিল। তিনি কুতাবীর কথা উদ্ধৃত করেন: আদেশ পালন না করা বোঝাতে কোনো আরবকে তিনি এ কথা বলতে শোনেননি। এর অর্থ ক্রোধে হাত কামড়ানো। মুয়াসসারও একই পথে: তারা রাগে আর ঈমান গ্রহণে নাক সিঁটকে হাত কামড়েছিল। কাছাকাছি আরেকটি বর্ণনা ইবন আব্বাস (রাঃ)-এর, আওফীর সূত্রে। আল্লাহর কিতাব শুনে তারা অবাক হয়েছিল এবং হাত মুখের কাছে ফিরিয়ে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuttal, Silencing, or Idiom",
          "bn": "প্রত্যাখ্যান, মুখ বন্ধ, না প্রবাদ"
        },
        "p": [
          {
            "en": "A second group reads the words another way. Mujahid and Qatada, with Muhammad ibn Ka'b in Ibn Kathir's list, say the peoples rebutted the messengers' words and called them liars with their mouths. On this view fi carries the sense of bi, by, and at-Tabari cites the Arab saying 'may Allah admit you by Paradise' for 'into Paradise'. He adds that Mujahid seems to take aydi as Allah's favours, which they would have had if they had accepted them. Ibn Kathir says Mujahid's reading is supported by the rest of the verse, where they state their disbelief outright.",
            "bn": "আরেক দল কথাটি পড়েন ভিন্নভাবে। মুজাহিদ ও কাতাদা, আর ইবন কাসীরের তালিকায় মুহাম্মাদ ইবন কা'বও, বলেন: জাতিগুলো রাসূলদের কথা ফিরিয়ে দিয়েছিল আর মুখে তাঁদের মিথ্যাবাদী বলেছিল। এ মতে ফী শব্দটি বি-এর অর্থে, মানে 'দিয়ে'। তাবারী আরবদের একটি কথার নজির দেন, যেখানে 'জান্নাতে প্রবেশ করান' বোঝাতে 'জান্নাত দিয়ে প্রবেশ করান' বলা হয়। তিনি যোগ করেন, মুজাহিদ সম্ভবত আইদী শব্দকে আল্লাহর নিয়ামত অর্থে নিয়েছেন, যা গ্রহণ করলে তারা পেত। ইবন কাসীর বলেন, আয়াতের বাকি অংশ মুজাহিদের ব্যাখ্যার পক্ষে যায়, কারণ সেখানে তারা নিজেরাই খোলাখুলি অস্বীকারের কথা বলেছে।"
          },
          {
            "en": "Others turn the hands toward the messengers. Al-Qurtubi gives al-Hasan and others: they put their hands on the messengers' mouths to rebut them. Muqatil, in al-Qurtubi, has them take the messengers' own hands and place them on the messengers' mouths to cut them off; in al-Baghawi he has the people's hands on the messengers' mouths. Abu Salih, in al-Qurtubi, says they pointed with their fingers to their own mouths, meaning 'be quiet', and al-Kalbi in al-Baghawi says much the same. Al-Qurtubi calls the readings of Ibn Mas'ud, Ibn 'Abbas and Abu Salih close in meaning.",
            "bn": "কেউ কেউ হাতগুলোকে রাসূলদের দিকে ঘুরিয়ে দেন। কুরতুবী আনেন হাসান ও আরও কয়েকজনের মত: তাঁদের কথা ফিরিয়ে দিতে তারা রাসূলদের মুখে হাত চাপা দিয়েছিল। কুরতুবীর বর্ণনায় মুকাতিল বলেন, তারা রাসূলদের নিজেদের হাত ধরে তাঁদেরই মুখে চেপে দিয়েছিল, যাতে তাঁদের কথা থেমে যায়। বাগাভীর বর্ণনায় মুকাতিলের কথা হলো, তারা নিজেদের হাত রাসূলদের মুখে রেখেছিল। কুরতুবীর বর্ণনায় আবু সালিহ বলেন, তারা আঙুল দিয়ে নিজেদের মুখের দিকে ইশারা করত, মানে চুপ করো। বাগাভীর বর্ণনায় কালবীর কথাও প্রায় তাই। কুরতুবী বলেন, ইবন মাসউদ, ইবন আব্বাস ও আবু সালিহের ব্যাখ্যা অর্থের দিক থেকে কাছাকাছি।"
          },
          {
            "en": "A last reading makes the phrase an idiom. Abu 'Ubayda, joined by al-Akhfash in al-Qurtubi, says the Arabs say of a man who will not answer that he returned his hand into his mouth: they simply did not respond or believe. At-Tabari rejects this as baseless, because the verse goes on to report their answer, a denial. As-Sa'di reads it as their refusing to believe or to utter a word that points to faith, and likens it to 2:19, fingers thrust in ears. At-Tabari prefers the biting, al-Qurtubi finds it the best attested, and Ibn Kathir leans toward Mujahid. The disagreement stands.",
            "bn": "শেষ ব্যাখ্যায় কথাটি একটি প্রবাদ। আবু উবাইদা বলেন, আর কুরতুবীর বর্ণনায় আখফাশও তাঁর সঙ্গে: কেউ জবাব না দিলে আরবরা বলে, সে নিজের হাত মুখে ফিরিয়ে দিয়েছে। অর্থাৎ তারা সাড়াও দেয়নি, ঈমানও আনেনি। তাবারী এ মত বাতিল করেন। কারণ আয়াত নিজেই তাদের জবাব জানিয়েছে, আর সে জবাব অস্বীকার। সা'দীর পাঠে এর অর্থ, তারা ঈমান আনেনি, ঈমানের দিকে ইঙ্গিত করে এমন একটি শব্দও মুখে আনেনি। তিনি একে তুলনা করেন ২:১৯ আয়াতের সঙ্গে, যেখানে কানে আঙুল গোঁজার কথা আছে। তাবারী কামড়ানোর ব্যাখ্যাকে অগ্রাধিকার দেন, কুরতুবী একে সবচেয়ে ভালোভাবে বর্ণিত বলেন, আর ইবন কাসীর ঝুঁকেছেন মুজাহিদের দিকে। মতভেদটা মতভেদ হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Peoples, Present Hearers",
          "bn": "অতীতের জাতি, আজকের শ্রোতা"
        },
        "p": [
          {
            "en": "The reply comes in 14:10. The messengers answer the doubt with a question of their own: is there doubt about Allah, Originator of the heavens and the earth, who calls you so that He may forgive you your sins and defer you to a stated term? The peoples answer that the messengers are only men like them. In 14:11 the messengers grant this, and say that Allah favours whom He wills and that they bring no authority except by His leave. In 14:12 they ask why they should not rely on Allah, who has guided them, and vow patience under the harm done to them.",
            "bn": "জবাব আসে ১৪:১০ আয়াতে। রাসূলেরা তাদের সন্দেহের উত্তর দেন পাল্টা প্রশ্নে: আল্লাহ সম্পর্কে সন্দেহ? যিনি আসমান ও যমীনের স্রষ্টা, যিনি তোমাদের ডাকছেন যাতে তোমাদের গুনাহ মাফ করেন আর নির্দিষ্ট সময় পর্যন্ত অবকাশ দেন? জাতিগুলো বলে, তোমরা তো আমাদেরই মতো মানুষ। ১৪:১১ আয়াতে রাসূলেরা তা মেনে নেন। তবে বলেন, আল্লাহ তাঁর বান্দাদের মধ্যে যাকে চান অনুগ্রহ করেন, আর তাঁর অনুমতি ছাড়া কোনো প্রমাণ হাজির করা তাঁদের কাজ নয়। ১৪:১২ আয়াতে তাঁরা বলেন, আমরা আল্লাহর উপর ভরসা করব না কেন, তিনিই তো আমাদের পথ দেখিয়েছেন। তোমরা যত কষ্টই দাও, আমরা সবর করব।"
          },
          {
            "en": "This needs saying plainly. The people of Nuh, 'Ad and Thamud, and the generations after them, are past peoples. The verse describes what they said and did when their messengers came, and it licenses nothing against any person or community living now. No one may be cast as their heirs, or as the people with hands at their mouths, on the strength of this verse. Its question turns toward the hearer instead: has the news not reached you? Whoever hears it is being asked.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। নূহের জাতি, ‘আদ, সামূদ এবং তাদের পরের প্রজন্মগুলো অতীতের জাতি। রাসূলেরা আসার পর তারা কী বলেছিল আর কী করেছিল, আয়াত শুধু সেটাই বর্ণনা করে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এ আয়াতের জোরে কাউকে তাদের উত্তরসূরি বানানো যায় না, কাউকে মুখে হাত চাপা দেওয়া সেই লোকদের দলে ফেলাও যায় না। আয়াতের প্রশ্নটা বরং শ্রোতার দিকেই ফেরে: খবর কি তোমাদের কাছে পৌঁছায়নি? যে শুনছে, প্রশ্নটা তাকেই করা হচ্ছে।"
          },
          {
            "en": "What the verse keeps is striking. Of generations so many that only Allah knows them, it preserves no names, no dates and no family lines, only the shape of an answer: a hand raised to the mouth in rage or refusal, a declared disbelief, and a doubt that bred suspicion of the messengers. The first lesson is humility about how little human records hold. The second is harder. A clear proof can be heard in full and still be refused, and to the one refusing, the refusal can feel like nothing more than honest doubt.",
            "bn": "আয়াত কী ধরে রেখেছে, সেটা ভাবার মতো। এত প্রজন্ম, যাদের আল্লাহ ছাড়া কেউ জানে না, অথচ তাদের কোনো নাম নেই, সময় নেই, বংশতালিকা নেই। আছে শুধু একটা জবাবের চেহারা: রাগে বা প্রত্যাখ্যানে মুখে তোলা হাত, ঘোষণা দিয়ে অস্বীকার, আর এমন সন্দেহ যা রাসূলদের প্রতিই অবিশ্বাস জাগিয়েছিল। প্রথম শিক্ষা বিনয়ের: মানুষের লেখা ইতিহাসে কত অল্পই ধরা থাকে। দ্বিতীয় শিক্ষা কঠিন। স্পষ্ট প্রমাণ পুরোটা শোনার পরেও তা ফিরিয়ে দেওয়া যায়। আর যে ফিরিয়ে দেয়, তার কাছে সেটা নিছক সৎ সন্দেহ বলেই মনে হতে পারে।"
          }
        ]
      }
    ]
  },
  "14:10": {
    "sections": [
      {
        "h": {
          "en": "The Messengers Take Their Turn",
          "bn": "এবার রসূলদের পালা"
        },
        "p": [
          {
            "en": "Qalat rusuluhum: their messengers said. The verse before ended with the peoples of Nuh, 'Ad and Thamud, and those after them, telling their messengers that they were in disquieting doubt about what they were being called to (14:9). Ibn Kathir introduces it as Allah's account of the argument that passed between the disbelievers and their messengers: when the nations met them with doubt about what they had brought, the worship of Allah alone without partner, the messengers spoke.",
            "bn": "কালাত রুসুলুহুম: তাদের রসূলগণ বললেন। আগের আয়াত শেষ হয়েছিল নূহ, আদ ও সামূদের জাতি এবং তাদের পরবর্তীদের কথায়। তারা রসূলদের বলেছিল, তোমরা যেদিকে ডাকছ, সে ব্যাপারে আমরা অস্বস্তিকর সন্দেহে আছি (১৪:৯)। ইবন কাসীর আয়াতটির পরিচয় দেন এভাবে: কাফির আর তাদের রসূলদের মধ্যে যে বিতর্ক চলেছিল, আল্লাহ তার খবর দিচ্ছেন। রসূলগণ এনেছিলেন শরীকহীন এক আল্লাহর ইবাদতের ডাক। জাতিগুলো যখন সে ডাকের সামনে সন্দেহ নিয়ে দাঁড়াল, তখনই রসূলগণ মুখ খুললেন।"
          },
          {
            "en": "At-Tabari reads the speakers broadly: the messengers of the nations to whom their messengers came. No single prophet is named. The exchange is told as a pattern repeated across many peoples, and it runs in three turns. The messengers ask a question and describe the One they call to; the peoples answer with an objection and a demand; and in 14:11 the messengers answer again.",
            "bn": "বক্তাদের তাবারী ধরেন ব্যাপক অর্থে: যেসব জাতির কাছে রসূল এসেছিলেন, সেসব জাতির রসূলগণ। কোনো একজন নবীর নাম এখানে নেই। কথোপকথনটা বলা হয়েছে এক ধাঁচ হিসেবে, যা বহু জাতির বেলায় বারবার ঘটেছে। এর তিনটি পালা। রসূলগণ একটি প্রশ্ন করেন এবং যাঁর দিকে ডাকছেন তাঁর পরিচয় দেন। জাতিগুলো জবাব দেয় একটা আপত্তি আর একটা দাবি দিয়ে। তারপর ১৪:১১ আয়াতে রসূলগণ আবার উত্তর দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Denies",
          "bn": "প্রশ্নের ভেতরে অস্বীকার"
        },
        "p": [
          {
            "en": "Afi-llahi shakkun: is there doubt about Allah? The form is a question, but the commentators agree it asks for no answer. Al-Qurtubi calls it an interrogative whose meaning is denial: there is no doubt about Allah. Al-Baghawi says it is a question in the sense of negating what they believed. They are telling the doubters that their doubt has no ground to stand on, and they put it as a question so that the hearers must face it themselves.",
            "bn": "আফিল্লাহি শাক্কুন: আল্লাহ সম্পর্কে সন্দেহ? গঠনে এটা প্রশ্ন, কিন্তু তাফসীরকারেরা একমত যে এর কোনো উত্তর চাওয়া হচ্ছে না। কুরতুবী বলেন, এ প্রশ্নের অর্থ অস্বীকার: আল্লাহ সম্পর্কে কোনো সন্দেহ নেই। বাগাভী বলেন, প্রশ্নটা করা হয়েছে তারা যা বিশ্বাস করত তা নাকচ করার অর্থে। তাঁরা সন্দেহকারীদের জানিয়ে দিচ্ছেন, এ সন্দেহের দাঁড়ানোর মতো কোনো জমি নেই। কথাটা প্রশ্নের আকারে বলেছেন, যাতে শ্রোতাকে নিজেই এর মুখোমুখি হতে হয়।"
          },
          {
            "en": "Doubt about what, though? Here the commentators divide. Ibn Kathir allows two meanings. The first is doubt about Allah's existence: human natures, he says, bear witness to it and are made to acknowledge it, though doubt and confusion may come over some of them, who then need to look at the evidence. The second is doubt about His divinity and His sole right to worship. Most nations, he says, affirmed a Maker but worshipped intermediaries alongside Him, thinking these would benefit them or bring them near to Allah.",
            "bn": "কিন্তু সন্দেহটা কী নিয়ে? এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। ইবন কাসীর দুটি অর্থের সুযোগ রাখেন। প্রথমটি হলো আল্লাহর অস্তিত্ব নিয়ে সন্দেহ। তাঁর কথায়, মানুষের ফিতরাত নিজেই তাঁর অস্তিত্বের সাক্ষী, তা স্বীকার করার স্বভাব নিয়েই সে তৈরি। তবু কারও কারও মনে সন্দেহ আর দোলাচল এসে পড়তে পারে, তখন তাকে প্রমাণের দিকে তাকাতে হয়। দ্বিতীয় অর্থ হলো তাঁর উলূহিয়্যাত আর একমাত্র তাঁরই ইবাদত পাওয়ার হক নিয়ে সন্দেহ। ইবন কাসীর বলেন, অধিকাংশ জাতি একজন স্রষ্টাকে মানত। কিন্তু তাঁর সঙ্গে মধ্যস্থতাকারীদেরও পূজা করত, ভাবত এরা উপকার করবে বা আল্লাহর কাছাকাছি পৌঁছে দেবে।"
          },
          {
            "en": "At-Tabari takes the second line alone: is there doubt that He is the one entitled to your worship and divinity, rather than any of His creation? The Muyassar has: doubt about Allah and His worship alone. Al-Qurtubi gives his own range. Qatada, he says, took it as doubt about Allah's oneness; it has been said, about obeying Him; and a third sense is possible, doubt about His power, since they agreed on that, and the verse's next words, Originator of the heavens and the earth, point to it.",
            "bn": "তাবারী শুধু দ্বিতীয় পথটাই ধরেন: সৃষ্টির আর কেউ নয়, তিনিই যে তোমাদের ইবাদত আর উলূহিয়্যাতের হকদার, এতে কি সন্দেহ আছে? মুয়াসসারের ভাষায়: আল্লাহ এবং এককভাবে তাঁর ইবাদত নিয়ে সংশয়। কুরতুবী নিজের মতো করে কয়েকটি অর্থ দেখান। তিনি বলেন, কাতাদা এটাকে আল্লাহর তাওহীদ নিয়ে সন্দেহ বলে বুঝেছেন। কেউ কেউ বলেছেন, তাঁর আনুগত্য নিয়ে সন্দেহ। আর তৃতীয় একটি অর্থও হতে পারে: আল্লাহর কুদরত নিয়ে সন্দেহ, কারণ এ বিষয়ে তারা একমত ছিল। আয়াতের পরের শব্দগুলো, আসমান ও যমীনের স্রষ্টা, সেদিকেই ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Originator, With No Model",
          "bn": "নমুনা ছাড়াই সৃষ্টি যাঁর"
        },
        "p": [
          {
            "en": "Fatiri-s-samawati wa-l-ard: Originator of the heavens and the earth. At-Tabari glosses it simply as their Creator. Ibn Kathir and the Muyassar both add that He made them without any earlier model to follow. Al-Qurtubi stacks four words, their creator, inventor, producer and bringer into being after non-existence, and gives the purpose of the description: to draw attention to His power, so that worship may be for none but Him.",
            "bn": "ফাতিরিস সামাওয়াতি ওয়াল আরদ: আসমানসমূহ ও যমীনের স্রষ্টা। তাবারী সোজা অর্থ দেন: এগুলোর সৃষ্টিকর্তা। ইবন কাসীর আর মুয়াসসার দুজনেই যোগ করেন, আগের কোনো নমুনা সামনে না রেখেই তিনি এগুলো বানিয়েছেন। কুরতুবী পরপর চারটি শব্দ ব্যবহার করেন: এগুলোর স্রষ্টা, উদ্ভাবক, নির্মাতা, আর অনস্তিত্বের পর অস্তিত্বদাতা। এ পরিচয়ের উদ্দেশ্যও তিনি বলে দেন: আল্লাহর কুদরতের দিকে মনোযোগ ফেরানো, যাতে ইবাদত তিনি ছাড়া আর কারও জন্য না হয়।"
          },
          {
            "en": "Ibn Kathir explains why this answers the doubt. The messengers, he says, were guiding their peoples to the way of knowing Allah, because the marks of having a beginning, of being created and of being made to serve are plain on the heavens and the earth, so they must have a Maker. As-Sa'di turns the point around. Allah is the most evident and clearest of things. Whoever doubts the One on whose existence the existence of everything rests can have no confidence in anything he knows, not even what he senses.",
            "bn": "এ কথা কীভাবে সন্দেহের জবাব হয়, ইবন কাসীর তা ব্যাখ্যা করেন। তাঁর মতে, রসূলগণ নিজ নিজ জাতিকে আল্লাহকে চেনার পথ দেখাচ্ছিলেন। আসমান আর যমীনের গায়ে স্পষ্ট লেখা আছে যে এদের শুরু আছে, এদের বানানো হয়েছে, এদের কাজে লাগানো হয়েছে। কাজেই এদের একজন নির্মাতা থাকতেই হবে। সা'দী কথাটাকে উল্টো দিক থেকে দেখেন। আল্লাহ সবচেয়ে প্রকাশ্য, সবচেয়ে স্পষ্ট সত্তা। সব কিছুর অস্তিত্ব যাঁর অস্তিত্বের উপর দাঁড়িয়ে, তাঁকে নিয়েই যে সন্দেহ করে, নিজের জানা কোনো কিছুর উপরই তার আর ভরসা থাকে না, এমনকি চোখে দেখা আর হাতে ছোঁয়া জিনিসের উপরও না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Caller Behind the Call",
          "bn": "ডাকের পেছনে যিনি ডাকেন"
        },
        "p": [
          {
            "en": "That, as-Sa'di says, is why the messengers spoke to them as people speak of something no doubt can touch. Then comes yad'ukum: He calls you. The messengers are the ones speaking, but the subject of the verb is Allah. At-Tabari says He calls you to His oneness and to obeying Him. Al-Qurtubi says He calls you to His obedience through the messengers and the books. The Muyassar says He calls you to faith. The messengers carry a call that is not their own.",
            "bn": "সা'দী বলেন, এ কারণেই রসূলগণ তাদের সঙ্গে এমনভাবে কথা বলেছেন, যেভাবে কেউ এমন বিষয়ে কথা বলে যাকে সন্দেহ ছুঁতেই পারে না। তারপর আসে ইয়াদউকুম: তিনি তোমাদের ডাকছেন। কথা বলছেন রসূলগণ, কিন্তু ক্রিয়ার কর্তা আল্লাহ। তাবারী বলেন, তিনি তোমাদের ডাকছেন তাঁর তাওহীদ আর আনুগত্যের দিকে। কুরতুবীর কথায়, রসূল আর কিতাবের মাধ্যমে তিনি তোমাদের ডাকছেন তাঁর আনুগত্যের দিকে। মুয়াসসার বলে, ঈমানের দিকে। রসূলগণ যে ডাক বয়ে আনছেন, সেটা তাঁদের নিজেদের ডাক নয়।"
          },
          {
            "en": "As-Sa'di reads the verb by what it aims at: He calls you to your own benefits and interests, so that He may reward you for answering with a reward both near and deferred. Then he states the point the whole clause carries: He did not call you in order to profit from your worship; the benefit returns to you. It echoes 14:8, where Musa (AS) tells his people that if they and everyone on earth disbelieve, Allah is free of need and praiseworthy.",
            "bn": "সা'দী ক্রিয়াটি পড়েন তার লক্ষ্য দিয়ে: তিনি তোমাদের ডাকছেন তোমাদেরই উপকার আর কল্যাণের দিকে, যাতে ডাকে সাড়া দেওয়ার বিনিময়ে তোমাদের প্রতিদান দেন, এখনকার প্রতিদানও, পরের প্রতিদানও। তারপর তিনি পুরো বাক্যাংশের মূল কথাটা বলে দেন: তোমাদের ইবাদত থেকে লাভবান হওয়ার জন্য তিনি তোমাদের ডাকেননি, লাভটা ফিরে আসে তোমাদেরই কাছে। কথাটা মনে করিয়ে দেয় ১৪:৮ আয়াত। সেখানে মূসা (আঃ) তাঁর জাতিকে বলেন, তোমরা আর পৃথিবীর সবাই মিলে কুফরি করলেও আল্লাহ অমুখাপেক্ষী, প্রশংসিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Some of Your Sins, or All",
          "bn": "কিছু গুনাহ, নাকি সব"
        },
        "p": [
          {
            "en": "Li-yaghfira lakum min dhunubikum: so that He may forgive you of your sins. The small word min, usually 'of' or 'from', is the point at issue. At-Tabari explains the clause without pausing on the word: He will cover for you some of your sins by pardoning them, and will not punish you for them. In his gloss the forgiveness reaches part of the sins, which is the partitive sense of min, though he names no grammatical term and does not argue for it.",
            "bn": "লিয়াগফিরা লাকুম মিন যুনূবিকুম: যাতে তিনি তোমাদের গুনাহ থেকে মাফ করেন। আলোচনার কেন্দ্রে ছোট্ট শব্দ মিন, সাধারণত যার অর্থ 'থেকে'। তাবারী শব্দটির উপর না থেমেই বাক্যাংশের ব্যাখ্যা দেন: তিনি ক্ষমা করে তোমাদের কিছু গুনাহ ঢেকে দেবেন, সেগুলোর জন্য তোমাদের শাস্তি দেবেন না। তাঁর ব্যাখ্যায় মাগফিরাত পৌঁছায় গুনাহের একাংশ পর্যন্ত। মিনের এই অর্থকেই বলে আংশিকতা বোঝানো। তবে তাবারী কোনো ব্যাকরণগত পরিভাষা ব্যবহার করেননি, এর পক্ষে যুক্তিও দেননি।"
          },
          {
            "en": "Al-Qurtubi sets out the views by name. Abu 'Ubayd, he reports, said that min here is extra, so that the meaning is simply 'your sins'. Sibawayh said it is partitive, and added that the part may be mentioned when the whole is meant. It has also been said, al-Qurtubi goes on, that min marks exchange and is neither extra nor partitive: the forgiveness is to stand in place of the sins. Al-Baghawi takes the first view outright: the meaning is your sins, and min is a connective adding no sense.",
            "bn": "কুরতুবী মতগুলো নাম ধরে সাজিয়ে দেন। তিনি জানান, আবু উবাইদ বলেছেন এখানে মিন অতিরিক্ত, ফলে অর্থ দাঁড়ায় শুধু 'তোমাদের গুনাহ'। সীবাওয়াইহ বলেছেন, মিন আংশিকতা বোঝায়। সঙ্গে তিনি যোগ করেছেন, অংশের উল্লেখ করে পুরোটাও বোঝানো যায়। কুরতুবী আরও বলেন, কারও কারও মতে মিন এখানে বদল বোঝায়, অতিরিক্তও নয়, আংশিকও নয়। অর্থাৎ গুনাহের জায়গায় আসবে মাগফিরাত। বাগাভী সরাসরি প্রথম মতটি নেন: অর্থ হলো তোমাদের গুনাহ, আর মিন এখানে কেবল সংযোগের শব্দ, আলাদা কোনো অর্থ যোগ করে না।"
          },
          {
            "en": "The Muyassar answers from the context instead: He calls you to faith so that He may forgive you the shirk you committed before. On that reading the sins in view are those already done, which answering the call would wipe away. The commentators leave the question where it stands, and so does this article: a partitive min with Sibawayh and in at-Tabari's gloss, an extra min with Abu 'Ubayd and al-Baghawi, and a min of exchange reported without a name.",
            "bn": "মুয়াসসার জবাব খোঁজে প্রসঙ্গ থেকে: তিনি তোমাদের ঈমানের দিকে ডাকছেন, যাতে আগে যে শিরক করেছ তা মাফ করে দেন। এ পাঠে আলোচনার গুনাহগুলো হলো আগেই করে ফেলা গুনাহ, ডাকে সাড়া দিলে যা মুছে যাবে। তাফসীরকারেরা প্রশ্নটা যেখানে ছিল সেখানেই রেখে দিয়েছেন, এ লেখাও তাই রাখছে। সীবাওয়াইহের মতে এবং তাবারীর ব্যাখ্যায় মিন আংশিক। আবু উবাইদ আর বাগাভীর মতে মিন অতিরিক্ত। আর কারও নাম ছাড়া বর্ণিত হয়েছে বদলের মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Until a Named Term",
          "bn": "নির্ধারিত সময় পর্যন্ত অবকাশ"
        },
        "p": [
          {
            "en": "Wa-yu'akhkhirakum ila ajalin musamma: and defer you to a named term. At-Tabari explains: He extends your terms, and does not punish you in this present life so as to destroy you, but defers you to the time He wrote in the Mother of the Book that He would take you, which is the term He named for you. Al-Qurtubi says the term means death, so that He does not punish you in this world. Al-Baghawi says until your terms are fulfilled, so that He does not hasten punishment upon you.",
            "bn": "ওয়া ইউআখখিরাকুম ইলা আজালিম মুসাম্মা: আর একটা নির্ধারিত মেয়াদ পর্যন্ত তোমাদের অবকাশ দেন। তাবারীর ব্যাখ্যা: তিনি তোমাদের আয়ু বাড়িয়ে দেন। দুনিয়াতেই শাস্তি দিয়ে তোমাদের ধ্বংস করে দেন না। বরং উম্মুল কিতাবে যে সময়ে তোমাদের তুলে নেওয়ার কথা তিনি লিখে রেখেছেন, সে সময় পর্যন্ত তোমাদের অবকাশ দেন। এটাই সেই মেয়াদ, যা তিনি তোমাদের জন্য নির্দিষ্ট করেছেন। কুরতুবী বলেন, মেয়াদ মানে মৃত্যু, ফলে দুনিয়াতে তিনি তোমাদের শাস্তি দেবেন না। বাগাভীর কথায়, তোমাদের আয়ু পূর্ণ হওয়া পর্যন্ত, তিনি তাড়াহুড়া করে তোমাদের উপর শাস্তি নামাবেন না।"
          },
          {
            "en": "The Muyassar names the punishment set aside: He repels from you the punishment of uprooting, and defers your stay in this world to a term He decreed, the end of your lifespans. Ibn Kathir divides the two promises between two worlds: the forgiveness is in the Hereafter, the deferral in this world. He cites 11:3, where the hearers are told to seek their Lord's forgiveness and turn to Him, so that He gives them good enjoyment to a named term.",
            "bn": "মুয়াসসার কোন শাস্তি সরিয়ে রাখা হচ্ছে তার নাম বলে: সমূলে উৎখাতের শাস্তি তিনি তোমাদের থেকে ঠেকিয়ে রাখবেন, আর দুনিয়াতে তোমাদের থাকার মেয়াদ পিছিয়ে দেবেন তাঁর নির্ধারিত সময় পর্যন্ত, অর্থাৎ তোমাদের আয়ুর শেষ পর্যন্ত। ইবন কাসীর দুটি প্রতিশ্রুতিকে দুই জগতে ভাগ করেন। মাগফিরাত আখিরাতে, অবকাশ দুনিয়াতে। তিনি ১১:৩ আয়াত উদ্ধৃত করেন। সেখানে শ্রোতাদের বলা হয়েছে, রবের কাছে ইস্তিগফার করো, তারপর তাঁর দিকে ফিরে এসো, তিনি একটা নির্ধারিত মেয়াদ পর্যন্ত তোমাদের উত্তম জীবন উপভোগ করতে দেবেন।"
          },
          {
            "en": "Set beside the verses that follow, the offer has weight. In 14:13 the disbelievers threaten to drive their messengers out, and Allah reveals to the messengers that He will destroy the wrongdoers. The deferral offered here is, on at-Tabari's and the Muyassar's readings, release from exactly that: a punishment that cuts a people off before their time. The messengers lead with forgiveness and time before any warning is spoken. Only after the peoples have answered with a threat does the passage speak of destruction.",
            "bn": "পরের আয়াতগুলোর পাশে রাখলে প্রস্তাবটার ওজন বোঝা যায়। ১৪:১৩ আয়াতে কাফিররা রসূলদের দেশ থেকে বের করে দেওয়ার হুমকি দেয়, আর আল্লাহ রসূলদের কাছে ওহী পাঠান যে তিনি যালিমদের ধ্বংস করবেন। তাবারী আর মুয়াসসারের পাঠ অনুযায়ী, এখানে যে অবকাশের প্রস্তাব, তা ঠিক ওই শাস্তি থেকেই মুক্তি, যে শাস্তি একটা জাতিকে সময়ের আগেই শেষ করে দেয়। কোনো সতর্কবাণী উচ্চারণের আগেই রসূলগণ সামনে রাখেন মাগফিরাত আর অবকাশ। জাতিগুলো হুমকি দিয়ে জবাব দেওয়ার পরই কেবল এ অংশে ধ্বংসের কথা আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Men Like Us",
          "bn": "আমাদেরই মতো মানুষ মাত্র"
        },
        "p": [
          {
            "en": "Qalu in antum illa basharun mithluna: they said, you are nothing but humans like us. At-Tabari specifies the likeness: in form and appearance, and you are not angels. Al-Qurtubi adds that you eat what we eat and drink what we drink. The Muyassar gives the objection its force: your traits are like ours, and you have no merit over us that would qualify you to be messengers. As-Sa'di puts it as their question: how can you be preferred over us with prophethood?",
            "bn": "কালূ ইন আনতুম ইল্লা বাশারুম মিসলুনা: তারা বলল, তোমরা তো আমাদেরই মতো মানুষ ছাড়া কিছু নও। মিলটা কোথায়, তাবারী তা স্পষ্ট করেন: চেহারায় আর গড়নে, তোমরা ফেরেশতা নও। কুরতুবী যোগ করেন, আমরা যা খাই তোমরাও তা খাও, আমরা যা পান করি তোমরাও তা পান করো। মুয়াসসার আপত্তিটার ধার দেখায়: তোমাদের গুণাবলি আমাদের মতোই, আমাদের উপর তোমাদের এমন কোনো শ্রেষ্ঠত্ব নেই যা তোমাদের রসূল হওয়ার যোগ্য করে। সা'দী তাদের কথাটা প্রশ্নের আকারে সাজান: নবুওয়াত দিয়ে তোমাদের আমাদের উপর মর্যাদা দেওয়া হবে কীভাবে?"
          },
          {
            "en": "Then comes the motive they assign: turiduna an tasudduna 'amma kana ya'budu aba'una, you want to turn us away from what our fathers used to worship. At-Tabari and al-Qurtubi name it as idols. As-Sa'di hears two questions in it: how should we leave our fathers' view and way for yours, and how should we obey you when you are humans like us? Ibn Kathir notices a shift. The peoples now argue against the station of messengership itself, on the supposition that they had conceded the first point.",
            "bn": "তারপর তারা রসূলদের উদ্দেশ্য নিয়ে কথা তোলে: তুরীদূনা আন তাসুদ্দূনা আম্মা কানা ইয়া'বুদু আবাউনা, আমাদের বাপদাদারা যার ইবাদত করত, তোমরা তা থেকে আমাদের ফিরিয়ে রাখতে চাও। তাবারী আর কুরতুবী সেটাকে মূর্তি বলে চিহ্নিত করেন। সা'দী এর মধ্যে দুটি প্রশ্ন শোনেন। বাপদাদার মত আর পথ ছেড়ে আমরা তোমাদের মত ধরব কেন? আর তোমরা আমাদেরই মতো মানুষ, তোমাদের কথা মানব কেন? ইবন কাসীর এখানে একটা মোড় লক্ষ করেন। প্রথম বিষয়টা মেনে নিয়েছে ধরে নিলেও, জাতিগুলো এবার রিসালাতের মর্যাদাটাকেই চ্যালেঞ্জ করছে।"
          },
          {
            "en": "The answer in 14:11 sits very close to this objection. The messengers do not deny the likeness: we are only humans like you, they say, but Allah confers favour on whom He wills of His servants. Ibn Kathir reads the favour as prophethood and messengership, given by His choice. The peoples had said 'humans like us' to close the matter. The messengers grant every word of it and show that it settles nothing, because the question was never who they were but who had sent them.",
            "bn": "১৪:১১ আয়াতের জবাব এ আপত্তির খুব কাছাকাছি। রসূলগণ মিলটা অস্বীকার করেন না। তাঁরা বলেন, আমরা তোমাদের মতোই মানুষ মাত্র, কিন্তু আল্লাহ তাঁর বান্দাদের মধ্যে যাকে ইচ্ছা অনুগ্রহ করেন। ইবন কাসীর এ অনুগ্রহকে বোঝেন নবুওয়াত আর রিসালাত হিসেবে, যা তিনি নিজের ইচ্ছায় দেন। জাতিগুলো 'আমাদের মতো মানুষ' বলেছিল আলোচনা শেষ করে দিতে। রসূলগণ কথাটার প্রতিটি শব্দ মেনে নেন, আর দেখিয়ে দেন যে এতে কিছুই মীমাংসা হয় না। কারণ প্রশ্নটা কখনো ছিল না তাঁরা কে, প্রশ্ন ছিল কে তাঁদের পাঠিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof Chosen by the Doubters",
          "bn": "সন্দেহকারীদের পছন্দের প্রমাণ"
        },
        "p": [
          {
            "en": "Fa'tuna bi-sultanin mubin: so bring us a clear authority. At-Tabari reads sultan as an argument that would make the truth of their claim plain, so that we know you are right, and al-Baghawi likewise as a clear proof of your claim. Ibn Kathir and as-Sa'di see more in the demand. For Ibn Kathir it means a wonder that we propose to you. As-Sa'di says they wanted a proof of their own proposing, since, as the previous verse had said, their messengers had already come to them with clear proofs.",
            "bn": "ফা'তূনা বিসুলতানিম মুবীন: তাহলে আমাদের কাছে স্পষ্ট প্রমাণ নিয়ে এসো। তাবারী সুলতানের অর্থ করেন এমন যুক্তি, যা তোমাদের দাবির সত্যতা পরিষ্কার করে দেবে, যাতে আমরা জানতে পারি তোমরা ঠিক বলছ। বাগাভীও একইভাবে বলেন, তোমাদের দাবির পক্ষে স্পষ্ট দলীল। ইবন কাসীর আর সা'দী দাবিটার মধ্যে আরও কিছু দেখেন। ইবন কাসীরের মতে এর অর্থ, আমরা যে অলৌকিক কাজের প্রস্তাব দেব, সেটা দেখাও। সা'দী বলেন, তারা চাইছিল নিজেদের প্রস্তাব করা প্রমাণ। নইলে আগের আয়াতেই তো বলা হয়েছে, রসূলগণ তাদের কাছে স্পষ্ট প্রমাণ নিয়েই এসেছিলেন।"
          },
          {
            "en": "Al-Qurtubi calls the demand absurd on their part, because the messengers never called anyone without miracles accompanying them. In 14:11 the messengers answer this too: it is not for us to bring you an authority except by Allah's permission. Ibn Kathir reads it as an authority of your choosing, which comes only when Allah grants it. The messengers claim no power of their own. Nothing in the verse or its neighbours suggests any fault on their side; the commentators locate the failing in a demand that had already been met.",
            "bn": "কুরতুবী তাদের এ দাবিকে অবান্তর বলেন, কারণ রসূলগণ কখনো মু'জিযা ছাড়া কাউকে ডাকেননি। ১৪:১১ আয়াতে রসূলগণ এরও জবাব দেন: আল্লাহর অনুমতি ছাড়া তোমাদের কাছে কোনো প্রমাণ নিয়ে আসা আমাদের কাজ নয়। ইবন কাসীর বোঝেন, তোমাদের পছন্দমতো প্রমাণ আসে কেবল তখনই, যখন আল্লাহ তা দেন। রসূলগণ নিজেদের কোনো ক্ষমতার দাবি করেন না। আয়াতে বা তার আশপাশের আয়াতে তাঁদের দিক থেকে কোনো ত্রুটির ইঙ্গিত নেই। তাফসীরকারেরা ঘাটতিটা দেখেন এমন এক দাবির মধ্যে, যা আগেই পূরণ হয়ে গিয়েছিল।"
          },
          {
            "en": "This needs saying plainly. The verse records what past peoples said to their messengers, and it licenses nothing against any person or community living now, and nobody may be cast as these peoples on its strength. None of the commentaries fetched for this verse attaches a sound hadith to it. What the verse leaves the reader is a test of hearing: whether a call to forgiveness and respite is weighed by what it says and who sent it, or dismissed because its bearer looks too ordinary.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, অতীতের কিছু জাতি তাদের রসূলদের কী বলেছিল। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এর জোরে কাউকে ওই জাতিগুলোর জায়গায় বসানো যায় না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। পাঠকের জন্য আয়াতটি রেখে যায় শোনার এক পরীক্ষা। মাগফিরাত আর অবকাশের ডাক এলে আমি কি তা মাপি তার কথা আর প্রেরকের পরিচয় দিয়ে? নাকি বাহককে খুব সাধারণ মনে হয় বলে ফিরিয়ে দিই?"
          }
        ]
      }
    ]
  },
  "14:11": {
    "sections": [
      {
        "h": {
          "en": "The Answer Comes Back",
          "bn": "এবার জবাবের পালা"
        },
        "p": [
          {
            "en": "Qalat lahum rusuluhum: their messengers said to them. The verse is the second half of an exchange that 14:10 began. There the peoples had raised two things against their messengers: you are only humans like us, and so bring us a clear authority. Here the messengers take up both, in the same order, and add a third line of their own about reliance on Allah. As-Sa'di frames the whole verse as a reply, saying the messengers spoke answering their peoples' proposal and their objection.",
            "bn": "কালাত লাহুম রুসুলুহুম: তাদের রসূলগণ তাদের বললেন। যে কথোপকথন ১৪:১০ আয়াতে শুরু হয়েছিল, এ আয়াত তার দ্বিতীয় অংশ। সেখানে জাতিগুলো রসূলদের বিরুদ্ধে দুটো কথা তুলেছিল। এক, তোমরা আমাদের মতোই মানুষ। দুই, তাহলে আমাদের কাছে সুস্পষ্ট প্রমাণ নিয়ে এসো। এখানে রসূলগণ একই ক্রমে দুটোরই জবাব দেন, তারপর আল্লাহর উপর ভরসা নিয়ে নিজেদের পক্ষ থেকে তৃতীয় একটি কথা যোগ করেন। সা'দী পুরো আয়াতটিকে জবাব হিসেবেই পড়েন। তাঁর ভাষায়, জাতিগুলোর ফরমায়েশ আর আপত্তির উত্তরে রসূলগণ এ কথা বলেছিলেন।"
          },
          {
            "en": "The Muyassar sets the scene the same way: when the messengers heard what their peoples said, they answered them. At-Tabari speaks of the nations to whom the messengers came, without naming any one people. The passage keeps that breadth. Verse 14:9 had listed the people of Nuh (AS), 'Ad and Thamud and those after them whom only Allah knows, so the reply in this verse is the voice of many messengers gathered in one sentence, not the words of a single prophet in a single town.",
            "bn": "মুয়াসসারও দৃশ্যটা এভাবেই সাজায়: জাতিগুলো যা বলল, রসূলগণ তা শুনে তাদের জবাব দিলেন। তাবারী কথা বলেন সেই জাতিগুলোকে নিয়ে, যাদের কাছে রসূলগণ এসেছিলেন। আলাদা করে কোনো একটি জাতির নাম তিনি নেন না। পুরো অংশটাও এই ব্যাপ্তি ধরে রাখে। ১৪:৯ আয়াতে নূহ (আঃ)-এর জাতি, আদ, সামূদ আর তাদের পরের সেই সব জাতির কথা এসেছে, যাদের আল্লাহ ছাড়া কেউ জানে না। তাই এ আয়াতের জবাব কোনো এক জনপদের এক নবীর কথা নয়। এখানে বহু রসূলের কণ্ঠ এক বাক্যে এসে মিলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes, Human Like You",
          "bn": "হ্যাঁ, তোমাদেরই মতো মানুষ"
        },
        "p": [
          {
            "en": "In nahnu illa basharun mithlukum: we are nothing but humans like you. The messengers repeat the peoples' own phrase from 14:10, changing only the pronoun. Every commentator fetched who glosses the phrase reads it as a concession. At-Tabari has them say: you spoke truly in what you said; we are nothing but humans of the children of Adam, people like you. Ibn Kathir: it is true that we are humans like you in humanity. As-Sa'di: it is true and real that we are humans like you. The Muyassar: truly, as you said.",
            "bn": "ইন নাহনু ইল্লা বাশারুম মিসলুকুম: আমরা তোমাদের মতো মানুষ ছাড়া আর কিছু নই। ১৪:১০ আয়াতে জাতিগুলো যে কথা বলেছিল, রসূলগণ সেটাই ফিরিয়ে বলেন, কেবল সর্বনামটা বদলে। দেখা তাফসীরগুলোর মধ্যে যাঁরা কথাটির ব্যাখ্যা দিয়েছেন, সবাই একে মেনে নেওয়া হিসেবেই পড়েন। তাবারীর বর্ণনায় রসূলগণ বলছেন: তোমরা ঠিকই বলেছ, আমরা আদম সন্তানদেরই মানুষ, তোমাদের মতো। ইবন কাসীর বলেন: সত্যিই, মানুষ হওয়ার দিক থেকে আমরা তোমাদের মতো। সা'দীর ভাষায়: সত্যি এবং বাস্তবেই আমরা তোমাদের মতো মানুষ। মুয়াসসার বলে: তোমরা যেমন বলেছ, সত্যিই তাই।"
          },
          {
            "en": "Two of them mark how far the likeness reaches. Ibn Kathir limits it to being human, humanity as such. Al-Qurtubi limits it to form and appearance, as you said. Neither reads the concession as lowering the messengers' standing. The likeness lies in the human frame they share with their hearers, and the same sentence goes on to say what sets them apart. A reader should not take 'humans like you' as the messengers belittling themselves. In the commentaries it is a plain admission of shared humanity, made to move the argument to the point that mattered.",
            "bn": "মিলটা কতদূর পর্যন্ত, দুজন তা বেঁধে দেন। ইবন কাসীর একে সীমিত রাখেন ফিল বাশারিয়্যাহ, অর্থাৎ মানুষ হওয়ার মধ্যে। কুরতুবী সীমিত রাখেন আকৃতি ও চেহারায়, যেমনটা তোমরা বলেছ। কেউই এ স্বীকারোক্তিকে রসূলদের মর্যাদা কমানো হিসেবে পড়েন না। মিল শুধু সেই মানবদেহে, যা শ্রোতাদের সঙ্গে তাঁদের অভিন্ন। আর তাঁদের আলাদা করে কী, একই বাক্য সামনে গিয়ে তা বলে দেয়। তাই 'তোমাদের মতো মানুষ' কথাটাকে রসূলদের আত্মলাঘব ভাবা ঠিক হবে না। তাফসীরে এটি অভিন্ন মানবসত্তার সোজা স্বীকৃতি, যাতে আলোচনা আসল প্রশ্নে গিয়ে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hinge Word Lakinna",
          "bn": "লাকিন্না: মোড় ঘোরানো শব্দ"
        },
        "p": [
          {
            "en": "Wa-lakinna: but. As-Sa'di makes this word carry the argument. Being human like you, he has the messengers say, contains nothing that would repel the truth we brought, for Allah confers favour on whom He wills of His servants. If Allah has favoured us with His revelation and His message, that is His grace and His kindness, and no one has the right to restrict Allah's grace or keep Him from bestowing it. The objection assumed that a human could not be chosen; the reply places the choosing with Allah.",
            "bn": "ওয়া লাকিন্না: কিন্তু। সা'দীর কাছে পুরো যুক্তির ভার এই শব্দের উপর। তাঁর বর্ণনায় রসূলগণ বলছেন, তোমাদের মতো মানুষ হওয়ায় এমন কিছু নেই, যা আমাদের আনা সত্যকে ঠেকিয়ে দেয়। কারণ আল্লাহ তাঁর বান্দাদের মধ্যে যাকে চান অনুগ্রহ করেন। তিনি যদি আমাদের ওহী আর রিসালাত দিয়ে অনুগ্রহ করে থাকেন, সেটা তাঁর দয়া ও ইহসান। আল্লাহর অনুগ্রহে বেড়া দেওয়ার বা তাঁকে দান থেকে আটকানোর অধিকার কারও নেই। আপত্তির ভেতরে ধরে নেওয়া ছিল, মানুষকে বাছাই করা যায় না। জবাব বাছাইয়ের ভার রাখে আল্লাহর হাতে।"
          },
          {
            "en": "As-Sa'di then draws out what the messengers ask of their hearers. Look at what we have brought you, he has them say: if it is true, accept it, and if it is otherwise, reject it, but do not make our condition an argument for rejecting what we brought. The test he sets is the content of the message, not the ordinariness of those who carry it. On this reading the messengers ask for no special regard for their persons. They ask only that the message be judged as a message, on what it says.",
            "bn": "এরপর সা'দী দেখান, রসূলগণ শ্রোতাদের কাছে আসলে কী চাইছেন। তাঁর বর্ণনায় তাঁরা বলছেন: আমরা যা এনেছি তা দেখো। সত্য হলে গ্রহণ করো, অন্য কিছু হলে ফিরিয়ে দাও। কিন্তু আমাদের অবস্থাকে আমাদের আনা জিনিস প্রত্যাখ্যানের যুক্তি বানিয়ো না। সা'দী যে মানদণ্ড দাঁড় করান, তা বার্তার বিষয়বস্তু, বাহকেরা কতটা সাধারণ তা নয়। এ পাঠে রসূলগণ নিজেদের জন্য বাড়তি কোনো খাতির চান না। তাঁদের চাওয়া একটাই: বার্তাকে বার্তা হিসেবে বিচার করা হোক, তার কথা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Favour Conferred",
          "bn": "অনুগ্রহটির নাম কী"
        },
        "p": [
          {
            "en": "Yamunnu 'ala man yasha'u min 'ibadihi: He confers favour on whom He wills of His servants. The commentators agree that the favour is Allah's to give, and differ on how to name it. Ibn Kathir names it messengership and prophethood. The Muyassar says Allah bestows His blessing on whom He wills and selects them for His message. Al-Baghawi names prophethood and wisdom. As-Sa'di, as above, speaks of His revelation and His message. In a reply about messengers, these readings tie the favour to the very office the doubters had questioned.",
            "bn": "ইয়ামুন্নু আলা মাই ইয়াশাউ মিন ইবাদিহী: তিনি তাঁর বান্দাদের মধ্যে যাকে চান অনুগ্রহ করেন। অনুগ্রহ দেওয়ার মালিক আল্লাহ, এ নিয়ে তাফসীরকারদের মধ্যে কোনো দ্বিমত নেই। দ্বিমত তার নাম নিয়ে। ইবন কাসীর বলেন, এ অনুগ্রহ রিসালাত ও নবুওয়াত। মুয়াসসার বলে, আল্লাহ যাকে চান নিয়ামত দেন এবং তাঁর বার্তার জন্য বেছে নেন। বাগাভী বলেন নবুওয়াত ও হিকমাহর কথা। সা'দী, আগেই যেমন দেখা গেল, বলেন ওহী আর রিসালাতের কথা। জবাবটা যেহেতু রসূলদের নিয়েই, এ পাঠগুলো অনুগ্রহকে জুড়ে দেয় ঠিক সেই পদের সঙ্গে, যা নিয়ে সন্দেহকারীরা প্রশ্ন তুলেছিল।"
          },
          {
            "en": "At-Tabari words it more widely. Allah, he says, grants His bounty to whom He wills of His creation, guiding him, granting him success towards the truth, and preferring him over many of His creation. Al-Qurtubi gives prophethood first. He then records, under the words it is said, that the favour is success granted by Allah, wisdom, knowledge and guidance. He adds the view of Sahl ibn 'Abdullah, that it is reciting the Qur'an and understanding what is in it, and remarks that this is a good saying. The commentaries leave these readings side by side, and so does this article.",
            "bn": "তাবারী কথাটা আরও বিস্তৃত করে বলেন। তাঁর ভাষায়, আল্লাহ তাঁর সৃষ্টির মধ্যে যাকে চান অনুগ্রহ দান করেন: তাকে হিদায়াত দেন, হকের পথে তাওফীক দেন, আর তাঁর বহু সৃষ্টির উপর তাকে মর্যাদা দেন। কুরতুবী প্রথমে বলেন নবুওয়াতের কথা। তারপর 'বলা হয়' কথাটি জুড়ে উল্লেখ করেন, অনুগ্রহটি হলো তাওফীক, হিকমাহ, মারিফাহ ও হিদায়াত। সাহল ইবন আবদুল্লাহর মতও তিনি আনেন: কুরআন তিলাওয়াত আর তার ভেতরের কথা বোঝা। কুরতুবী বলেন, এটি উত্তম কথা। তাফসীরগুলো এই মতগুলো পাশাপাশি রেখে দিয়েছে। এ লেখাও কোনোটিকে চূড়ান্ত বলে না।"
          },
          {
            "en": "Al-Qurtubi follows Sahl's view with a narration from Ibn 'Umar, who asked Abu Dharr for counsel, raised to the Prophet ﷺ and concerning the favours Allah bestows on His servants. He names at-Tabari as its transmitter and gives no grading, so it is mentioned here only and nothing is built on it. None of the commentaries fetched for this verse attaches a sound hadith to it. What the verse itself states is enough for the point being made: favour comes from Allah, and He gives it to whom He wills.",
            "bn": "সাহলের মতের পর কুরতুবী ইবন উমার (রাঃ)-এর একটি বর্ণনা আনেন। তিনি আবূ যার (রাঃ)-এর কাছে উপদেশ চেয়েছিলেন, আর বর্ণনাটি নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় বান্দাদের উপর আল্লাহর অনুগ্রহ। কুরতুবী এর বর্ণনাকারী হিসেবে তাবারীর নাম নেন, কিন্তু কোনো মান উল্লেখ করেন না। তাই এখানে শুধু উল্লেখটুকু রইল, এর উপর কিছু দাঁড় করানো হলো না। এ আয়াতের যত তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আয়াত নিজে যা বলে, এখানকার কথার জন্য সেটুকুই যথেষ্ট: অনুগ্রহ আসে আল্লাহর কাছ থেকে, আর তিনি যাকে চান তাকেই দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sultan in the Reply",
          "bn": "জবাবের মুখে সুলতান"
        },
        "p": [
          {
            "en": "Wa-ma kana lana an na'tiyakum bi-sultanin: it has never been for us to bring you a sultan. The word picks up the peoples' demand in 14:10, fa'tuna bi-sultanin mubin. At this verse at-Tabari reads it as an argument and a proof for what we call you to. He then relays from Mujahid, on the words of that demand, that the clear sultan is proof and evidence, and the same from Mujahid on the phrase ma lam yunazzil bihi sultanan, found at 3:151 and 22:71: evidence and proof. Al-Qurtubi reads sultan here as a proof and a sign.",
            "bn": "ওয়ামা কানা লানা আন না'তিয়াকুম বিসুলতান: তোমাদের কাছে কোনো সুলতান নিয়ে আসা আমাদের কাজ কখনো ছিল না। শব্দটি ফিরে যায় ১৪:১০ আয়াতে জাতিগুলোর দাবির দিকে: ফা'তূনা বিসুলতানিম মুবীন। এ আয়াতে তাবারী একে পড়েন সেই যুক্তি ও প্রমাণ হিসেবে, যা আমরা যেদিকে তোমাদের ডাকছি তার পক্ষে। তারপর তিনি দাবির ওই শব্দগুলো নিয়ে মুজাহিদের কথা আনেন: সুস্পষ্ট সুলতান মানে প্রমাণ ও দলীল। মা লাম ইউনাযযিল বিহী সুলতানা কথাটি নিয়েও মুজাহিদ একই কথা বলেন, যা ৩:১৫১ ও ২২:৭১ আয়াতে আছে: দলীল ও প্রমাণ। কুরতুবী এখানে সুলতানকে পড়েন প্রমাণ ও নিদর্শন হিসেবে।"
          },
          {
            "en": "Ibn Kathir narrows the word to the peoples' own terms. The messengers say they cannot bring an authority 'ala wafqi ma sa'altum, matching what you asked. The English abridgement of his commentary has an authority according to your choice, and describes the demand as a call for a miracle of their own choosing. The Muyassar likewise ties it to what was asked: the clear proof you demanded, we cannot bring. So the readings differ in scope. At-Tabari and al-Qurtubi read the word as proof in general; Ibn Kathir and the Muyassar tie it to the thing the doubters had demanded.",
            "bn": "ইবন কাসীর শব্দটিকে জাতিগুলোর নিজেদের শর্তের মধ্যে বেঁধে দেন। রসূলগণ বলছেন, আলা ওয়াফকি মা সাআলতুম, অর্থাৎ তোমাদের চাওয়ামতো কোনো প্রমাণ আমরা আনতে পারি না। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত রূপে আছে, তোমাদের পছন্দমতো প্রমাণ। সেখানে দাবিটাকেও বলা হয়েছে তাদের নিজেদের বেছে নেওয়া মুজিযার দাবি। মুয়াসসারও একে জুড়ে দেয় তাদের চাওয়ার সঙ্গে: যে সুস্পষ্ট প্রমাণ তোমরা চেয়েছ, তা আনা আমাদের সাধ্যে নেই। ফলে পাঠগুলোর পরিধি আলাদা। তাবারী ও কুরতুবী শব্দটিকে পড়েন সাধারণ প্রমাণ হিসেবে। ইবন কাসীর ও মুয়াসসার একে বাঁধেন সন্দেহকারীদের দাবি করা জিনিসটির সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not in the Messengers' Hands",
          "bn": "রসূলদের হাতে নয়"
        },
        "p": [
          {
            "en": "Illa bi-idhni llah: except by Allah's permission. At-Tabari reads it as except by Allah's command to us to do so. Ibn Kathir describes a sequence: after we ask Him, and He gives us leave for it; the English abridgement has after we beg Him and He provides us with a miracle. The Muyassar joins permission to help: we cannot, and are not able to, bring it except by Allah's permission and the success He grants. Each reading puts the decision outside the messengers. In Ibn Kathir's wording they keep one part, which is to ask.",
            "bn": "ইল্লা বিইযনিল্লাহ: আল্লাহর অনুমতি ছাড়া। তাবারী এর অর্থ করেন, আল্লাহ আমাদের সে আদেশ না দিলে। ইবন কাসীর একটা ধারাবাহিকতা দেখান: আমরা তাঁর কাছে চাওয়ার পর, আর তিনি অনুমতি দেওয়ার পর। ইংরেজি সংক্ষিপ্ত রূপে আছে, আমরা তাঁর কাছে মিনতি করলে তিনি মুজিযা দেন। মুয়াসসার অনুমতির সঙ্গে সাহায্যকেও জুড়ে দেয়: আল্লাহর অনুমতি আর তাওফীক ছাড়া তা আনা আমাদের পক্ষে সম্ভব নয়, আমাদের সে সাধ্যও নেই। প্রতিটি পাঠই সিদ্ধান্তটা রসূলদের হাতের বাইরে রাখে। ইবন কাসীরের ভাষায় তাঁদের ভাগে থাকে শুধু একটা কাজ: চাওয়া।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar. He reads the permission as Allah's will, and says that it is not within our power: we cannot bring a proof such as you demand except by His command and His power. Then he notes that the wording has the form of a statement while its meaning is a denial. The messengers are not saying they are forbidden to bring a sign. He gives the reason: no one is forbidden what he has no power to do. The sentence simply states what lies beyond them.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটা কথা যোগ করেন। অনুমতি বলতে তিনি বোঝেন আল্লাহর ইচ্ছা, আর বলেন, এটা আমাদের সাধ্যের মধ্যে নেই। তোমরা যেমন প্রমাণ চাইছ, তাঁর আদেশ ও কুদরত ছাড়া তেমন কিছু আনার ক্ষমতা আমাদের নেই। এরপর তিনি দেখান, বাক্যের গঠন সংবাদের, কিন্তু অর্থ না-বাচক। রসূলগণ বলছেন না যে নিদর্শন আনা তাঁদের জন্য নিষিদ্ধ। কারণটাও কুরতুবী বলে দেন: যার ক্ষমতা কারও নেই, তা তার জন্য নিষিদ্ধ করার প্রশ্নও ওঠে না। বাক্যটি শুধু জানিয়ে দেয়, কোন জিনিস তাঁদের সাধ্যের বাইরে।"
          },
          {
            "en": "As-Sa'di turns this back on the demand itself. Your saying, bring us a clear authority: that, he has the messengers reply, is not in our hands, and we have nothing of the matter. It is Allah who, if He wills, brings it to you, and if He wills, does not; and He does only what His wisdom and mercy require. The messengers thereby decline to bargain. They will not stake their message on a wonder they cannot command, and they do not pretend to a power they lack.",
            "bn": "সা'দী কথাটা দাবির দিকেই ঘুরিয়ে দেন। তাঁর বর্ণনায় রসূলগণ বলছেন: তোমরা যে সুস্পষ্ট প্রমাণ চাইছ, তা আমাদের হাতে নেই, এ ব্যাপারে আমাদের কোনো এখতিয়ারও নেই। আল্লাহ চাইলে তা তোমাদের কাছে আনবেন, না চাইলে আনবেন না। আর তিনি তা-ই করেন, যা তাঁর হিকমাহ ও রহমতের দাবি। ফলে রসূলগণ দর-কষাকষিতে নামেন না। যে মুজিযা তাঁদের হুকুমে আসে না, তার উপর তাঁরা নিজেদের বার্তার ভাগ্য ঝুলিয়ে দেন না। যে ক্ষমতা তাঁদের নেই, তার ভানও করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Believers Rest Their Weight",
          "bn": "মুমিনের ভরসার ঠিকানা"
        },
        "p": [
          {
            "en": "Wa-'ala llahi fal-yatawakkali l-mu'minun: and upon Allah let the believers rely. At-Tabari reads it: in Allah, then, let whoever has believed in Him and obeyed Him place his trust, for we trust in Him and rely on Him. In his wording the messengers speak of their own reliance even as they call others to it. Ibn Kathir adds the reach of the command, in all their affairs, and the Muyassar says the same: upon Allah alone the believers depend in all their affairs. Al-Qurtubi notes only that its meaning has been explained before.",
            "bn": "ওয়া আলাল্লাহি ফালইয়াতাওয়াক্কালিল মু'মিনূন: আর মুমিনরা যেন আল্লাহরই উপর ভরসা করে। তাবারী এভাবে পড়েন: যে আল্লাহর উপর ঈমান এনেছে আর তাঁর আনুগত্য করেছে, সে যেন তাঁর উপরই আস্থা রাখে, কারণ আমরাও তাঁর উপর আস্থা রাখি, তাঁরই উপর ভরসা করি। তাঁর ভাষায় রসূলগণ অন্যদের ডাকার সময় নিজেদের ভরসার কথাও বলছেন। ইবন কাসীর আদেশের পরিধি জুড়ে দেন: তাদের সব কাজে। মুয়াসসারও একই কথা বলে: মুমিনরা তাদের সব কাজে কেবল আল্লাহর উপরই নির্ভর করে। কুরতুবী শুধু বলেন, এর অর্থ আগেই আলোচিত হয়েছে।"
          },
          {
            "en": "As-Sa'di reads the order of the words: 'ala llahi, upon Allah, and not upon any other. The believers depend on Him in bringing about what benefits them and warding off what harms them, because they know His complete sufficiency, His perfect power and His all-embracing kindness, and they trust Him to make it easy. Then he adds a measure: their reliance is in proportion to the faith they have. Reliance, on his reading, is not a mood that sits beside faith. It rises and falls with faith itself.",
            "bn": "সা'দী শব্দের ক্রম থেকে অর্থ বের করেন: আলাল্লাহ, আল্লাহরই উপর, অন্য কারও উপর নয়। যা তাদের উপকার করে তা পেতে আর যা ক্ষতি করে তা ঠেকাতে মুমিনরা তাঁর উপর নির্ভর করে। কারণ তারা জানে, তিনি পুরোপুরি যথেষ্ট, তাঁর কুদরত পরিপূর্ণ, তাঁর ইহসান সবকিছু ঘিরে আছে। কাজটা সহজ করে দেওয়ার ব্যাপারেও তারা তাঁর উপর আস্থা রাখে। এরপর সা'দী একটা মাপকাঠি দেন: যার ঈমান যতটুকু, তার তাওয়াক্কুলও ততটুকু। তাঁর পাঠে তাওয়াক্কুল ঈমানের পাশে বসে থাকা কোনো মেজাজ নয়। ঈমান বাড়লে তা বাড়ে, কমলে কমে।"
          },
          {
            "en": "From this he draws a ruling. Reliance is therefore obligatory; it is a requirement of faith and one of the great acts of worship that Allah loves and is pleased with, because every other act of worship depends on it. The next verse, 14:12, carries the messengers' own reliance further and belongs to its own reading. Here the line closes a reply about proof. The messengers could not produce a sign at will, so they point themselves and the believers to the One who can.",
            "bn": "এখান থেকে সা'দী একটা বিধান টানেন। তাওয়াক্কুল তাই ওয়াজিব। এটি ঈমানের অপরিহার্য দাবি, আর আল্লাহ যেসব বড় ইবাদত ভালোবাসেন ও যাতে সন্তুষ্ট হন, তার একটি। কারণ বাকি সব ইবাদত এর উপর নির্ভর করে। পরের আয়াত, ১৪:১২, রসূলদের নিজেদের তাওয়াক্কুলের কথা আরও এগিয়ে নেয়। সে আলোচনা সেই আয়াতের জায়গায়। এখানে লাইনটি প্রমাণ নিয়ে দেওয়া এক জবাবের সমাপ্তি টানে। ইচ্ছেমতো নিদর্শন হাজির করা রসূলদের সাধ্যে ছিল না। তাই তাঁরা নিজেদের আর মুমিনদের দেখিয়ে দেন তাঁর দিকে, যিনি তা পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reply Leaves Us",
          "bn": "জবাবটি আমাদের যা দিয়ে যায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what messengers said to the nations who disbelieved in them, and the doubt those nations voiced. It describes what the text describes. It licenses nothing against any person or community living now, and no one may be cast as those nations on its strength. Nor do the commentators give any ground for reading 'humans like you' as lowering the messengers. They read it as an admission of shared humanity, and the favour that follows as the very thing that sets the messengers apart.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যেসব জাতি রসূলদের অস্বীকার করেছিল, তাদের উদ্দেশে রসূলগণ কী বলেছিলেন আর সেই জাতিগুলো কী সন্দেহ প্রকাশ করেছিল, আয়াতটি তারই বিবরণ। পাঠ যা বর্ণনা করে, আয়াত তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। এর জোরে কাউকে সেই জাতিগুলোর জায়গায় বসানোও চলে না। 'তোমাদের মতো মানুষ' কথাটিকে রসূলদের মর্যাদা খাটো করা হিসেবে পড়ার কোনো সুযোগও তাফসীরকারেরা রাখেননি। তাঁদের কাছে এটি অভিন্ন মানবসত্তার স্বীকৃতি, আর পরের অনুগ্রহটাই রসূলদের আলাদা করে।"
          },
          {
            "en": "What remains for the reader is a pair of habits. The first is to weigh a message by what it says and who sent it, the test as-Sa'di has the messengers set, rather than by how ordinary its bearer looks. The second is the messengers' honesty about their limits: they promised no sign they could not command, and named Allah's permission as the only way one could come. Both end where the verse ends, with reliance placed upon Allah, and not upon oneself or upon the wonders one might wish to show.",
            "bn": "পাঠকের জন্য থেকে যায় দুটো অভ্যাস। প্রথমটি হলো বার্তাকে মাপা তার কথা আর প্রেরক দিয়ে, বাহককে কতটা সাধারণ দেখায় তা দিয়ে নয়। সা'দীর বর্ণনায় রসূলগণ এই মানদণ্ডই দিয়েছিলেন। দ্বিতীয়টি নিজের সীমা নিয়ে রসূলদের সততা। যে নিদর্শন তাঁদের হুকুমে আসে না, তার প্রতিশ্রুতি তাঁরা দেননি। নিদর্শন আসার একমাত্র পথ হিসেবে দেখিয়েছেন আল্লাহর অনুমতি। দুটো অভ্যাসই শেষ হয় সেখানে, যেখানে আয়াত শেষ হয়: ভরসা থাকবে আল্লাহর উপর, নিজের উপর নয়, দেখাতে চাওয়া কোনো অলৌকিক কাণ্ডের উপরও নয়।"
          }
        ]
      }
    ]
  },
  "14:13": {
    "sections": [
      {
        "h": {
          "en": "Where the Argument Ended",
          "bn": "তর্ক যেখানে থামল"
        },
        "p": [
          {
            "en": "From 14:9 the surah has been replaying a long exchange between the messengers and their peoples. The peoples said they doubted; the messengers asked whether there could be doubt about Allah, Creator of the heavens and the earth. The peoples said you are only men like us; the messengers agreed they were men, and in 14:12 promised to bear patiently whatever harm was done to them. Now, in 16 Arabic words, the peoples stop arguing and start threatening, and a single sentence from the Lord of the messengers answers them.",
            "bn": "১৪:৯ আয়াত থেকে সূরাটি রাসূলগণ আর তাঁদের কওমের মধ্যে এক দীর্ঘ কথোপকথন তুলে ধরছে। কওম বলেছিল, আমরা সন্দেহে আছি। রাসূলগণ জিজ্ঞেস করেছিলেন, আসমান ও যমীনের স্রষ্টা আল্লাহকে নিয়েও কি সন্দেহ? কওম বলেছিল, তোমরা তো আমাদেরই মতো মানুষ। রাসূলগণ মেনে নিয়েছিলেন যে তাঁরা মানুষই, আর ১৪:১২ আয়াতে বলেছিলেন, তোমরা যত কষ্ট দাও, আমরা সবর করব। এবার আরবি ১৬টি শব্দে কওম যুক্তি ছেড়ে হুমকিতে নামে। আর রাসূলদের রবের একটিমাত্র বাক্য তার জবাব দেয়।"
          },
          {
            "en": "As-Sa'di reads the verse as the end-point of that story. Having told of the messengers' call, their persistence and their refusal to tire, Allah now mentions the furthest the situation reached with their peoples. He calls the threat the most extreme form of rejection there can be: after it there was no hope left in them. Al-Qurtubi notes the grammar of the oath. The lam on la-nukhrijannakum is a lam of oath, as though they said: by God, we will drive you out.",
            "bn": "সা'দী আয়াতটিকে পড়েন সেই কাহিনির শেষ সীমা হিসেবে। রাসূলদের দাওয়াত, তাতে লেগে থাকা আর ক্লান্ত না হওয়ার কথা বলার পর আল্লাহ এখানে জানাচ্ছেন, কওমের সঙ্গে ব্যাপারটা শেষমেশ কোথায় গিয়ে ঠেকেছিল। সা'দীর ভাষায়, এ হুমকি প্রত্যাখ্যানের চরম রূপ। এরপর তাদের কাছ থেকে আর কোনো আশা বাকি থাকে না। কুরতুবী কসমের ব্যাকরণের দিকে ইশারা করেন। লানুখরিজান্নাকুম শব্দের লাম হলো কসমের লাম। যেন তারা বলছে: আল্লাহর কসম, আমরা তোমাদের বের করে দেবই।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave, Unless You Conform",
          "bn": "হয় মানো, নয় বেরোও"
        },
        "p": [
          {
            "en": "At-Tabari glosses the two halves plainly. Out of our land means out of our country: we will drive you from it. Aw la-ta'udunna fi millatina means unless you return into our religion, the one we hold, the worship of idols. He then explains aw. Here, he says, it carries the sense of illa, unless, or hatta, until, as when an Arab says: I will beat you, or you confess to me. The Muyassar and al-Baghawi keep the same sense: we will expel you until you come back to our religion.",
            "bn": "তাবারী দুই অংশের অর্থ সোজাসুজি বলেন। আমাদের দেশ থেকে মানে আমাদের জনপদ থেকে, সেখান থেকে তোমাদের তাড়িয়ে দেব। আও লাতাঊদুন্না ফী মিল্লাতিনা মানে, যদি না তোমরা আমাদের ধর্মে ফেরো, যে ধর্মের উপর আমরা আছি, অর্থাৎ মূর্তিপূজা। তারপর তিনি আও শব্দটি ব্যাখ্যা করেন। তাঁর মতে এখানে এর অর্থ ইল্লা, অর্থাৎ যদি না, কিংবা হাত্তা, অর্থাৎ যতক্ষণ না। যেমন আরবরা বলে: তোমাকে মারবই, যতক্ষণ না আমার কাছে স্বীকার করো। মুয়াসসার আর বাগাভীও একই অর্থ রাখেন: আমাদের ধর্মে না ফেরা পর্যন্ত তোমাদের তাড়িয়ে দেব।"
          },
          {
            "en": "At-Tabari supports the reading with poetry. He cites Imru' al-Qays telling a weeping companion on the road to Caesar: we are only seeking a kingdom, or we die and are excused. Some Arabs, he explains, give the verb after aw a different ending from the verb before it, to show that the clause is cut off from what precedes it and means until or unless. On this reading the verse describes one sentence with an exit: expulsion is the penalty, and conformity is the only way to escape it.",
            "bn": "তাবারী এ অর্থের পক্ষে কবিতা আনেন। ইমরুল কায়সের একটি পঙক্তি তিনি উদ্ধৃত করেন। কায়সারের কাছে যাওয়ার পথে কাঁদতে থাকা সঙ্গীকে কবি বলছেন: আমরা রাজত্বের চেষ্টা করছি, নয়তো মরে গিয়ে অজুহাত পাব। তাবারী বুঝিয়ে দেন, কিছু আরব আও-এর পরের ক্রিয়াপদের শেষাংশ আগের ক্রিয়াপদ থেকে আলাদা করে পড়ে। এতে বোঝানো হয় যে বাক্যাংশটি আগের কথা থেকে বিচ্ছিন্ন, আর এর অর্থ যতক্ষণ না বা যদি না। এ পাঠে আয়াতের হুমকি একটাই শাস্তি, সঙ্গে একটা বেরোনোর পথ। শাস্তি হলো দেশছাড়া হওয়া, আর তা থেকে বাঁচার একমাত্র উপায় তাদের মতো হয়ে যাওয়া।"
          },
          {
            "en": "Al-Qurtubi reports at-Tabari's reading, until you return or unless you return, and adds that others held it too. Then he quotes Ibn al-'Arabi, who says the verse has no need of that assumed meaning: aw keeps its ordinary sense of choice. The disbelievers gave the messengers a choice between returning to their creed and being driven from their land. Ibn al-'Arabi calls this Allah's way with His messengers and His servants, and points to 17:76 and 17:77. Al-Qurtubi records both readings side by side and does not choose between them.",
            "bn": "কুরতুবী তাবারীর পাঠটি উল্লেখ করেন, অর্থাৎ যতক্ষণ না ফেরো বা যদি না ফেরো, আর জানান যে আরও অনেকে এ মত দিয়েছেন। তারপর তিনি ইবনুল আরাবীর কথা আনেন। ইবনুল আরাবীর মতে এ অনুমিত অর্থের কোনো দরকার নেই। আও তার স্বাভাবিক অর্থেই আছে, অর্থাৎ দুটির একটি বেছে নেওয়া। কাফিররা রাসূলদের সামনে দুটি পথ রেখেছিল: হয় তাদের মিল্লাতে ফেরা, নয়তো দেশ থেকে বহিষ্কৃত হওয়া। ইবনুল আরাবী একে বলেন রাসূল ও বান্দাদের ব্যাপারে আল্লাহর চিরাচরিত রীতি, আর দলিল হিসেবে দেখান ১৭:৭৬ ও ১৭:৭৭ আয়াত। কুরতুবী দুটি পাঠ পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Puzzle of Returning",
          "bn": "ফিরে আসার ধাঁধা"
        },
        "p": [
          {
            "en": "Read quickly, la-ta'udunna, you must return, could sound as if the messengers had once shared their peoples' creed. The commentators on this verse do not take the question up here. At-Tabari and the Muyassar simply gloss it as coming back to our religion, and al-Qurtubi says the meaning was already treated in al-A'raf. There, at 7:88, the people of Shu'ayb (AS) make the same threat in almost the same words, and the commentators on that verse give several answers. Each is reported below with its name, and this article takes no side.",
            "bn": "তাড়াহুড়ো করে পড়লে লাতাঊদুন্না, অর্থাৎ তোমাদের ফিরতেই হবে, শুনে মনে হতে পারে রাসূলগণ একসময় কওমের মিল্লাতে ছিলেন। এ আয়াতের তাফসীরকারেরা এখানে প্রশ্নটি তোলেন না। তাবারী আর মুয়াসসার শুধু অর্থ করেন, আমাদের ধর্মে ফিরে আসা। কুরতুবী বলেন, এর অর্থ সূরা আ'রাফে আগেই আলোচিত হয়েছে। সেখানে ৭:৮৮ আয়াতে শু'আইব (আঃ)-এর কওম প্রায় একই ভাষায় একই হুমকি দেয়। ওই আয়াতের তাফসীরে তাফসীরকারেরা কয়েকটি জবাব দিয়েছেন। নিচে প্রতিটি জবাব তার বক্তার নামসহ দেওয়া হলো। এই লেখা কোনো পক্ষ নেয় না।"
          },
          {
            "en": "Al-Qurtubi, on 7:88, gives three. First, la-ta'udunna means la-tasirunna: you must come over to our creed, with no earlier state implied. Second, introduced with it is said: Shu'ayb's followers had been disbelievers before they believed in him, so the threat means come back to us as you were. Third, he quotes az-Zajjaj: the verb of returning can mean a beginning, as in the idiom 'ada ilayya min fulan makruh, harm came to me from so-and-so, said even when no harm had come from him before.",
            "bn": "কুরতুবী ৭:৮৮ আয়াতের তাফসীরে তিনটি জবাব দেন। প্রথমত, লাতাঊদুন্না মানে লাতাসীরুন্না, অর্থাৎ তোমাদেরকে আমাদের মিল্লাতে আসতেই হবে। এতে আগের কোনো অবস্থার ইঙ্গিত নেই। দ্বিতীয়ত, 'বলা হয়' কথাটি জুড়ে তিনি আনেন: শু'আইবের অনুসারীরা তাঁর উপর ঈমান আনার আগে কুফরের উপর ছিল। তাই হুমকির অর্থ, আগে যেমন ছিলে তেমনি আমাদের দিকে ফিরে এসো। তৃতীয়ত, তিনি যাজ্জাজের কথা আনেন। ফেরার ক্রিয়াটি শুরু বোঝাতেও পারে। আরবরা বলে, আদা ইলাইয়া মিন ফুলানিন মাকরূহ, অমুকের কাছ থেকে আমার উপর কষ্ট এল। আগে তার কাছ থেকে কোনো কষ্ট না এলেও কথাটা এভাবে বলা হয়।"
          },
          {
            "en": "Ibn Kathir, on the same verse, gives a fourth answer. The words are addressed to the messenger, he says, but what is meant is his followers who were with him. When Shu'ayb (AS) replies, if we returned to your creed we would have invented a great lie against Allah, Ibn Kathir says he is speaking for his followers. These answers stand on 7:88, carried here because al-Qurtubi himself sends his reader there. Whichever one a reader finds strongest, none of these commentators says that a messenger ever held the creed he was sent to leave behind.",
            "bn": "একই আয়াতে ইবন কাসীর চতুর্থ একটি জবাব দেন। তাঁর মতে কথাটা বলা হয়েছে রাসূলকে, কিন্তু উদ্দেশ্য তাঁর সঙ্গে থাকা অনুসারীরা। শু'আইব (আঃ) যখন জবাবে বলেন, তোমাদের মিল্লাতে ফিরলে আমরা আল্লাহর উপর বিরাট মিথ্যা আরোপ করে বসব, তখন ইবন কাসীরের মতে তিনি কথা বলছেন তাঁর অনুসারীদের হয়ে। এ জবাবগুলো ৭:৮৮ আয়াতের তাফসীর থেকে নেওয়া। এখানে আনা হলো, কারণ কুরতুবী নিজেই পাঠককে সেখানে পাঠান। পাঠক যে জবাবটিকেই সবচেয়ে জোরালো মনে করুন, এই তাফসীরকারদের কেউ বলেন না যে কোনো রাসূল কখনো সেই মিল্লাতের উপর ছিলেন, যা থেকে মানুষকে ফেরাতে তাঁকে পাঠানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Land, They Said",
          "bn": "আমাদের দেশ, তারা বলল"
        },
        "p": [
          {
            "en": "As-Sa'di stops on a single word: ardina, our land. It was not enough for them to turn away from guidance, he says. They threatened the messengers with expulsion from their homes, claimed the land as their own, and asserted that the messengers had no right in it, which he counts among the greatest of wrongs. Allah brought His servants out onto the earth, commanded them to worship Him, and made the earth and all on it serve them as a help in that worship.",
            "bn": "সা'দী একটি শব্দে থামেন: আরদিনা, আমাদের দেশ। তিনি বলেন, হেদায়াত থেকে মুখ ফিরিয়ে নেওয়াই তাদের কাছে যথেষ্ট মনে হয়নি। তারা রাসূলদের ঘরবাড়ি থেকে বের করে দেওয়ার হুমকি দিল, দেশটাকে নিজেদের বলে দাবি করল, আর বলল এতে রাসূলদের কোনো হক নেই। সা'দীর চোখে এ সবচেয়ে বড় যুলমগুলোর একটি। আল্লাহই তো তাঁর বান্দাদের যমীনে এনেছেন, তাঁর ইবাদতের হুকুম দিয়েছেন। আর যমীন ও তার উপরের সবকিছু তাদের অধীন করে দিয়েছেন, যাতে তারা এর সাহায্যে তাঁর ইবাদত করতে পারে।"
          },
          {
            "en": "So, as-Sa'di reasons, whoever uses the earth to worship Allah may do so lawfully, while whoever uses it for disbelief has no clean claim to it; in truth the enemies of the messengers owned nothing of the land they threatened to expel them from. He then argues on ordinary custom as well. The messengers were people of their own countries, individuals from among their own peoples. By what right, he asks, could anyone deny them so plain a right, unless religion and common decency had been lost altogether?",
            "bn": "সা'দীর যুক্তি তাই এমন: যে যমীনকে আল্লাহর ইবাদতে কাজে লাগায়, তার জন্য তা হালাল। আর যে তা কুফর ও নাফরমানিতে লাগায়, তার জন্য তা খাঁটি নয়, হালালও নয়। কাজেই রাসূলদের শত্রুরা আসলে সেই যমীনের কিছুরই মালিক ছিল না, যেখান থেকে তারা রাসূলদের তাড়ানোর হুমকি দিচ্ছিল। এরপর তিনি সাধারণ প্রথার দিক থেকেও যুক্তি দেন। রাসূলগণ তো নিজ নিজ দেশেরই মানুষ, নিজ কওমেরই সদস্য। তাহলে এত স্পষ্ট একটা হক থেকে তাঁদের বঞ্চিত করার অধিকার কে দিল? সা'দী বলেন, দ্বীন আর ভদ্রতা পুরোপুরি হারিয়ে না গেলে এমন হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Old Threat, Often Repeated",
          "bn": "পুরোনো হুমকি, বারবার"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a report of what the disbelieving nations threatened their messengers with: expulsion from their land and banishment from their midst. He lines up the parallels. The people of Shu'ayb (AS) at 7:88, already met above; the people of Lut (AS), who said at 27:56, drive the family of Lut out of your town; the idolaters of Quraysh, who nearly unsettled the Prophet ﷺ to drive him from the land, at 17:76; and the plot at 8:30 to confine him, kill him or drive him out.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন কাফির জাতিগুলোর সেই হুমকির বিবরণ হিসেবে, যা তারা নিজেদের রাসূলদের দিয়েছিল: দেশ থেকে বের করে দেওয়া, নিজেদের মাঝ থেকে নির্বাসিত করা। তিনি একই ধরনের আয়াতগুলো পাশাপাশি রাখেন। ৭:৮৮ আয়াতে শু'আইব (আঃ)-এর কওম, যাদের কথা ওপরে এসেছে। ২৭:৫৬ আয়াতে লূত (আঃ)-এর কওম, যারা বলেছিল, লূতের পরিবারকে তোমাদের জনপদ থেকে বের করে দাও। ১৭:৭৬ আয়াতে কুরাইশের মুশরিকরা, যারা নবী ﷺ-কে দেশ থেকে উৎখাত করার উপক্রম করেছিল। আর ৮:৩০ আয়াতে তাঁকে বন্দি করা, হত্যা করা বা বের করে দেওয়ার চক্রান্ত।"
          },
          {
            "en": "Then Ibn Kathir traces what Allah did. He gave His Messenger victory, and by means of his leaving Makkah gave him helpers and supporters. He kept raising him stage by stage until He opened for him the very Makkah that had expelled him, and people entered the religion of Allah in crowds. That, says Ibn Kathir, is why Allah said: We will surely destroy the wrongdoers. The English abridgement groups 14:13 to 14:17; only its 14:13 part is used here, and it matches the Arabic.",
            "bn": "এরপর ইবন কাসীর দেখান, আল্লাহ কী করলেন। তিনি তাঁর রাসূলকে বিজয় দিলেন। মক্কা ছেড়ে যাওয়াকেই উপলক্ষ বানিয়ে তাঁকে দিলেন আনসার ও সাহায্যকারী। তাঁকে ধাপে ধাপে ওপরে তুলতে থাকলেন, শেষে সেই মক্কাই তাঁর হাতে খুলে দিলেন, যে মক্কা তাঁকে বের করে দিয়েছিল। আর মানুষ দলে দলে আল্লাহর দ্বীনে প্রবেশ করল। ইবন কাসীর বলেন, এজন্যই আল্লাহ বলেছেন: আমি জালিমদের অবশ্যই ধ্বংস করব। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ১৪:১৩ থেকে ১৪:১৭ পর্যন্ত একসঙ্গে আলোচনা করে। এখানে শুধু ১৪:১৩ আয়াতের অংশটুকু নেওয়া হয়েছে, আর তা আরবি মূলের সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply Went to the Messengers",
          "bn": "জবাব গেল রাসূলদের কাছে"
        },
        "p": [
          {
            "en": "Fa-awha ilayhim rabbuhum: so their Lord revealed to them. The pronoun points to the messengers; the Muyassar says it outright, that Allah revealed to His messengers that He would destroy those who denied Him and His messengers. The threateners are answered, but not to their faces. The reply is a word of assurance to the threatened. As-Sa'di reads the sequence as a turning point: once their plotting against the messengers had reached this state, nothing remained but for Allah to carry out His command and help His friends.",
            "bn": "ফাআওহা ইলাইহিম রব্বুহুম: তখন তাদের রব তাদের কাছে ওহি পাঠালেন। সর্বনামটি রাসূলদের দিকে ইশারা করে। মুয়াসসার সরাসরি বলে দেয়, আল্লাহ তাঁর রাসূলদের ওহি করে জানালেন যে, যারা তাঁকে ও তাঁর রাসূলদের অস্বীকার করেছে, তিনি তাদের ধ্বংস করবেন। হুমকিদাতারা জবাব পেল, কিন্তু সামনাসামনি নয়। জবাবটা আসলে হুমকির শিকারদের জন্য আশ্বাসের বাণী। সা'দী এ ধারাবাহিকতাকে মোড় ঘোরার মুহূর্ত হিসেবে পড়েন। রাসূলদের বিরুদ্ধে তাদের চক্রান্ত যখন এ পর্যায়ে পৌঁছল, তখন আল্লাহর ফয়সালা কার্যকর করা আর তাঁর বন্ধুদের সাহায্য করা ছাড়া আর কিছু বাকি রইল না।"
          },
          {
            "en": "At-Tabari gives two senses of al-zalimin. They are those who wronged themselves, bringing Allah's punishment on themselves by their disbelief. It may also be, he says, that they were called wrongdoers for worshipping idols and gods that may not be worshipped: putting worship where it does not belong is a wrong, and they were named for it. As-Sa'di adds only that the destruction came by various kinds of punishment. What follows the destruction, the promise in 14:14 to settle the believers in the land after them, is that verse's own subject.",
            "bn": "তাবারী আয-যালিমীন শব্দের দুটি অর্থ দেন। তারা নিজেদের উপর যুলম করেছে, কুফরের কারণে নিজেদের উপর আল্লাহর শাস্তি অবধারিত করেছে। আবার তাঁর মতে এমনও হতে পারে যে তাদের জালিম বলা হয়েছে মূর্তি আর এমন সব উপাস্যের পূজা করার কারণে, যাদের ইবাদত করা বৈধ নয়। ইবাদতকে তার জায়গার বাইরে রাখাই যুলম, আর সে নামেই তাদের ডাকা হয়েছে। সা'দী শুধু যোগ করেন, ধ্বংস এসেছিল নানা রকম শাস্তির মাধ্যমে। ধ্বংসের পরে কী, অর্থাৎ ১৪:১৪ আয়াতে মু'মিনদের তাদের পরে দেশে বসবাস করানোর প্রতিশ্রুতি, সেটা ওই আয়াতেরই আলোচ্য বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story, Not a Warrant",
          "bn": "কাহিনি, অনুমতিপত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes past peoples and their messengers, as the text itself describes them, and a verdict that Allah Himself announced and Himself carried out. It licenses no expulsion, no coercion and no hostility by anyone today, against any person or community, Muslim or not. No reader is made Allah's instrument by reading it. If anything, the verse condemns the very thing a reader might be tempted to borrow from it: driving people from their homes to force them into a creed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের কিছু জাতি আর তাদের রাসূলদের কথা বলে, ঠিক যেভাবে কুরআন নিজে বলেছে। আর যে ফয়সালার কথা বলে, তা আল্লাহ নিজে ঘোষণা করেছেন, নিজেই কার্যকর করেছেন। আজ কারও জন্য এতে কাউকে দেশ থেকে তাড়ানোর, জোর করার বা শত্রুতা করার কোনো অনুমতি নেই, সে মুসলিম হোক বা অমুসলিম, ব্যক্তি হোক বা গোষ্ঠী। আয়াত পড়ে কোনো পাঠক আল্লাহর হাতিয়ার হয়ে যায় না। বরং পাঠকের যে জিনিসটা ধার করার লোভ হতে পারে, আয়াতটি ঠিক সেটারই নিন্দা করে: মানুষকে তার ঘর থেকে তাড়িয়ে জোর করে কোনো ধর্মে ঢোকানো।"
          },
          {
            "en": "Two notes on sources. None of the commentaries consulted for this verse attaches a hadith to it; the one narration in the English Ibn Kathir belongs to 14:15, the obstinate tyrant, and is not used here. Ma'arif al-Qur'an treats 14:8 to 14:17 as one passage, but its entry as consulted speaks only of Musa's (AS) words in 14:8, so it contributes nothing on this verse. What the article reports comes from at-Tabari, al-Qurtubi, as-Sa'di, Ibn Kathir, al-Baghawi and the Muyassar.",
            "bn": "উৎস নিয়ে দুটি কথা। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের ইংরেজি সংস্করণে যে একটি বর্ণনা আছে, তা ১৪:১৫ আয়াতের উদ্ধত স্বৈরাচারী প্রসঙ্গে, তাই এখানে নেওয়া হয়নি। মাআরিফুল কুরআন ১৪:৮ থেকে ১৪:১৭ পর্যন্ত একসঙ্গে আলোচনা করে। কিন্তু যে অংশটুকু পাওয়া গেছে, তাতে কেবল ১৪:৮ আয়াতে মূসা (আঃ)-এর কথার ব্যাখ্যা আছে, তাই এ আয়াতে এর কোনো অবদান নেই। এ লেখার সব কথা এসেছে তাবারী, কুরতুবী, সা'দী, ইবন কাসীর, বাগাভী ও মুয়াসসার থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Firm, Without Rancour",
          "bn": "অটল থাকা, বিদ্বেষ ছাড়া"
        },
        "p": [
          {
            "en": "The pressure in this verse has a familiar shape. It comes from the many, it speaks of our land and our ways, and it offers belonging on one condition: become like us. Most readers will never be threatened with exile. But the same terms arrive at smaller scale in a family, a workplace or a circle of friends: laugh along or be left out, bend the rule or lose the post, keep your prayer out of sight. The question the verse puts to the reader is what they measure right by.",
            "bn": "এ আয়াতের চাপটা চেনা চেহারার। তা আসে সংখ্যাগরিষ্ঠের দিক থেকে। তার ভাষা: আমাদের দেশ, আমাদের রীতি। আর সে দলে জায়গা দেয় একটাই শর্তে: আমাদের মতো হয়ে যাও। বেশিরভাগ পাঠককে হয়তো কখনো দেশছাড়া হওয়ার হুমকি শুনতে হবে না। কিন্তু সেই একই শর্ত ছোট আকারে আসে পরিবারে, কর্মস্থলে, বন্ধুদের আড্ডায়। সবার সঙ্গে হাসো, নইলে একঘরে হও। নিয়মটা একটু বাঁকাও, নইলে পদ হারাও। নামাজটা লোকচক্ষুর আড়ালে রাখো। আয়াত পাঠককে জিজ্ঞেস করে: ঠিক-বেঠিক আপনি কী দিয়ে মাপেন?"
          },
          {
            "en": "The messengers' own answer came one verse earlier. In 14:12 they said: why should we not rely on Allah when He has guided us to our ways, and we will surely bear patiently whatever harm you do us. They did not threaten back, and they did not give way. The verdict in 14:13 was not theirs to issue; it came from their Lord. Holding firm, then, is not the same as holding a grudge. A believer can refuse the terms and still wish the people offering them well.",
            "bn": "রাসূলদের নিজেদের জবাব এসেছে ঠিক আগের আয়াতে। ১৪:১২ আয়াতে তাঁরা বলেছিলেন: আমরা আল্লাহর উপর ভরসা করব না কেন, তিনিই তো আমাদের পথ দেখিয়েছেন। আর তোমরা আমাদের যে কষ্টই দাও, আমরা অবশ্যই সবর করব। তাঁরা পাল্টা হুমকি দেননি, আবার মাথাও নোয়াননি। ১৪:১৩ আয়াতের ফয়সালা দেওয়ার দায়িত্ব তাঁদের ছিল না, তা এসেছে তাঁদের রবের কাছ থেকে। তাই অটল থাকা আর মনে ক্ষোভ পুষে রাখা এক জিনিস নয়। একজন মু'মিন শর্তগুলো প্রত্যাখ্যান করেও শর্তদাতাদের কল্যাণ কামনা করতে পারেন।"
          },
          {
            "en": "So the practice is modest and daily. Notice when a habit is only yours because it is everyone's. When you must refuse, refuse with patience, in few words and without contempt, so that the refusal stays about the truth and not about you. Leave the judgment of those who press you with Allah, who alone knows how each story ends. And turn the verse around once: ask whether you have ever been the voice of the many, telling someone else to fit in or step out.",
            "bn": "তাই অনুশীলনটা ছোট, প্রতিদিনের। খেয়াল করুন, কোন অভ্যাসটা আপনার শুধু এজন্য যে সবার ওটা আছে। না বলতেই যদি হয়, সবরের সঙ্গে বলুন, অল্প কথায়, অবজ্ঞা ছাড়া। তাহলে প্রত্যাখ্যানটা সত্যের ব্যাপারেই থাকবে, আপনার অহংয়ের ব্যাপার হয়ে উঠবে না। যারা চাপ দেয়, তাদের বিচার আল্লাহর হাতে ছেড়ে দিন। প্রতিটি কাহিনির শেষ কেবল তিনিই জানেন। আর একবার আয়াতটা নিজের দিকে ঘুরিয়ে দেখুন। আপনি নিজেই কি কখনো সংখ্যাগরিষ্ঠের কণ্ঠ হয়ে কাউকে বলেছেন: হয় মানিয়ে চলো, নয়তো সরে দাঁড়াও?"
          }
        ]
      }
    ]
  },
  "14:14": {
    "sections": [
      {
        "h": {
          "en": "The Second Half of the Answer",
          "bn": "যে জবাব তখনো শেষ হয়নি"
        },
        "p": [
          {
            "en": "Wa-la-nuskinannakumu l-arda min ba'dihim: and We will surely cause you to dwell in the land after them. The verse opens in the middle of a reply. In 14:13 the disbelievers told their messengers to leave our land or return to our religion, and the messengers' Lord revealed to them that He would destroy the wrongdoers. The reflection on 14:13 follows that threat and the first half of the answer. Here the same revelation carries on for ten more Arabic words: four hold a promise, and six say whom it is for.",
            "bn": "ওয়া লানুসকিনান্নাকুমুল আরদা মিন বা'দিহিম: আর তাদের পরে আমি অবশ্যই তোমাদের যমীনে বসবাস করাব। আয়াতটি শুরু হয় এক জবাবের মাঝখান থেকে। ১৪:১৩ আয়াতে কাফিররা রাসূলদের বলেছিল, আমাদের দেশ ছাড়ো, নয়তো আমাদের ধর্মে ফিরে এসো। তখন রাসূলদের রব তাঁদের কাছে ওহি পাঠালেন, তিনি জালিমদের ধ্বংস করবেন। সেই হুমকি আর জবাবের প্রথম অর্ধেকের কথা আছে ১৪:১৩ আয়াতের আলোচনায়। এখানে একই ওহি চলতে থাকে আরও দশটি আরবি শব্দে। চারটি শব্দে প্রতিশ্রুতি, আর ছয়টি শব্দে বলা আছে তা কার জন্য।"
          },
          {
            "en": "Set beside the threat, the answer meets it at its own point. We will surely drive you out of our land, the disbelievers had said; We will surely cause you to dwell in the land, Allah says. Al-Baghawi glosses the closing words briefly: after them means after their destruction. The Muyassar spells out who is being addressed. Allah will give the good outcome to the messengers and to their followers, by settling them in the land of those disbelievers once He has destroyed them. On this reading the you of the verse is wider than the messengers alone.",
            "bn": "হুমকি ছিল যে জায়গায়, জবাবও এল ঠিক সেখানে। কাফিররা বলেছিল, আমাদের দেশ থেকে তোমাদের বের করে দেবই। আল্লাহ বলছেন, যমীনে তোমাদের বসবাস করাবই। 'তাদের পরে' কথাটা বাগাভী অল্প কথায় খুলে দেন: অর্থাৎ তাদের ধ্বংসের পরে। আর কাকে বলা হচ্ছে, তা স্পষ্ট করে মুয়াসসার। আল্লাহ শুভ পরিণাম দেবেন রাসূলদের আর তাঁদের অনুসারীদের। ওই কাফিরদের ধ্বংস করার পর তাদের দেশে তিনি এঁদের বসবাস করাবেন। এ ব্যাখ্যায় আয়াতের 'তোমাদের' শুধু রাসূলগণ নন, অনুসারীরাও এর ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Pledged Under Threat",
          "bn": "হুমকির মুখে সাহায্যের ওয়াদা"
        },
        "p": [
          {
            "en": "At-Tabari names what kind of sentence this is. It is a promise from Allah, he says, to those of His prophets whom He promised help against the disbelievers among their people. Then he sets out the order of events. The messengers' nations persisted in disbelief and threatened to do them harm; Allah revealed to the messengers that He would destroy those of their nations who disbelieved in them, and He promised them help. So the promise does not reach people who have already won. It reaches them while the threat still stands.",
            "bn": "বাক্যটা কী ধরনের, তাবারী আগে সেটাই বলে দেন। এ হলো আল্লাহর ওয়াদা, তাঁর সেই নবীদের জন্য, যাঁদের তিনি নিজ নিজ জাতির কাফিরদের বিরুদ্ধে সাহায্যের কথা দিয়েছেন। এরপর তিনি ঘটনার ক্রম সাজান। রাসূলদের জাতিগুলো কুফরে অনড় রইল, রাসূলদের ক্ষতি করার হুমকি দিল। তখন আল্লাহ রাসূলদের ওহি করে জানালেন, তাঁদের জাতির যারা তাঁদের অস্বীকার করেছে তাদের তিনি ধ্বংস করবেন, আর তাঁদের সাহায্যের ওয়াদা দিলেন। কাজেই এ ওয়াদা জিতে যাওয়া মানুষের কাছে আসেনি। এসেছে এমন সময়ে, যখন হুমকি তখনো মাথার উপর।"
          },
          {
            "en": "Qatada, in a report at-Tabari gives here, hears two promises in the one clause: Allah promised them victory in this world and the Garden in the next. None of the other commentaries read here brings the Garden into this half of the verse. His line keeps the promise from ending at a piece of ground. The Muyassar and as-Sa'di use a broader term, the good outcome, and at-Tabari too speaks of outcomes: destruction for those who disbelieved, victory for the one they opposed. Ibn Kathir explains the promise by its kin, laying 37:171 to 37:173, 58:21, 21:105, 7:128 and 7:137 beside it; most of these have reflections of their own.",
            "bn": "তাবারী এখানে কাতাদার একটি বর্ণনা আনেন। কাতাদা এই এক বাক্যে দুটি ওয়াদা শোনেন: দুনিয়ায় বিজয়, আর আখিরাতে জান্নাত। যে তাফসীরগুলো এখানে দেখা হয়েছে, তার আর কোনোটি আয়াতের এ অংশে জান্নাতের কথা আনেনি। কাতাদার কথায় ওয়াদাটা একখণ্ড জমিতে এসে শেষ হয়ে যায় না। মুয়াসসার ও সা'দী ব্যবহার করেন আরও চওড়া একটি কথা, শুভ পরিণাম। তাবারীও পরিণামের কথাই বলেন: যারা কুফরি করেছে তাদের জন্য ধ্বংস, আর যাঁর বিরোধিতা তারা করেছে তাঁর জন্য বিজয়। ইবন কাসীর ওয়াদাটি বোঝান একই ধরনের আয়াত পাশে রেখে: ৩৭:১৭১ থেকে ৩৭:১৭৩, ৫৮:২১, ২১:১০৫, ৭:১২৮ ও ৭:১৩৭। এগুলোর বেশিরভাগেরই আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh Among the Hearers",
          "bn": "কুরাইশের জন্যও ছিল সতর্কবার্তা"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the words in the distant past. All of that, he writes, was from Allah a threat and a warning to the idolaters among the people of our Prophet Muhammad ﷺ, for their disbelief in him and their boldness against him. It was also meant to make Muhammad ﷺ firm, and it was a command to him to be patient with the hurt he met from them, as the resolute messengers before him had been patient. And it let him know how such matters end, by the way of Allah with those who had gone before.",
            "bn": "তাবারী কথাগুলোকে সুদূর অতীতে ফেলে রাখেন না। তিনি লেখেন, এর সবটাই ছিল আমাদের নবী মুহাম্মাদ ﷺ-এর জাতির মুশরিকদের জন্য আল্লাহর পক্ষ থেকে হুমকি আর হুঁশিয়ারি, কারণ তারা তাঁকে অস্বীকার করেছিল আর তাঁর বিরুদ্ধে দুঃসাহস দেখিয়েছিল। একই সঙ্গে তা ছিল মুহাম্মাদ ﷺ-কে অবিচল রাখার জন্য। তাদের হাতে তিনি যে কষ্ট পাচ্ছিলেন, তাতে সবর করার হুকুমও ছিল এতে, যেমন সবর করেছিলেন তাঁর আগের দৃঢ়সংকল্প রাসূলগণ। আর এতে তিনি জেনে গেলেন এসবের শেষ কোথায়, কারণ আগের লোকদের বেলায় আল্লাহর নিয়ম এটাই ছিল।"
          },
          {
            "en": "One sentence, then, has two sets of hearers in at-Tabari's reading. Those who were threatening are themselves warned. The one under threat is steadied, and the only command at-Tabari hears in it for him is patience. That is worth noticing, because a promise of victory is easily misheard as a call to strike back. How matters turned out for the Prophet ﷺ, from the day he left Makkah until it was opened to him, is sketched by Ibn Kathir, and the reflection on 14:13 retells it.",
            "bn": "তাহলে তাবারীর পাঠে এক বাক্যের শ্রোতা দুই দল। যারা হুমকি দিচ্ছিল, হুঁশিয়ারি এবার তাদেরই জন্য। আর যাঁকে হুমকি দেওয়া হচ্ছিল, তাঁর মন শক্ত করা হচ্ছে। তাঁর জন্য তাবারী এখানে একটিই হুকুম শোনেন, সবর। কথাটা খেয়াল করার মতো, কারণ বিজয়ের ওয়াদাকে পাল্টা আঘাতের ডাক বলে ভুল বোঝা সহজ। মক্কা ছেড়ে যাওয়া থেকে মক্কা বিজয় পর্যন্ত নবী ﷺ-এর বেলায় কী ঘটেছিল, তার ছবি আঁকেন ইবন কাসীর। সে কথা আছে ১৪:১৩ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where 'That' Is Pointing",
          "bn": "'এ' বলতে কোন কথা"
        },
        "p": [
          {
            "en": "Dhalika li-man khafa maqami: that is for whoever feared My standing. The pointing word is small, and the commentaries do not all point it at the same thing. The Muyassar takes it back over the whole reply: that destruction of the disbelievers, and that settling of the believers in their land, is a confirmed matter for whoever feared. As-Sa'di takes it as the good outcome which Allah gave the messengers and those who followed them, a recompense for whoever feared. At-Tabari hears a rule: this is how I act towards whoever feared, helping him against those enemies of Mine who meant him harm.",
            "bn": "যালিকা লিমান খাফা মাকামী: এ তার জন্য, যে আমার মাকামকে ভয় করেছে। 'এ' শব্দটা ছোট, কিন্তু তা দিয়ে কী বোঝানো হচ্ছে, সব তাফসীর এক কথা বলে না। মুয়াসসার একে পুরো জবাবের সঙ্গে জোড়ে: কাফিরদের সেই ধ্বংস আর তাদের দেশে মু'মিনদের সেই বসবাস, যে ভয় করেছে তার জন্য এ এক নিশ্চিত বিষয়। সা'দী বোঝেন সেই শুভ পরিণাম, যা আল্লাহ দিয়েছেন রাসূলগণ আর তাঁদের অনুসারীদের, যে ভয় করেছে তার প্রতিদান হিসেবে। তাবারী শোনেন এক নিয়মের কথা: যে ভয় করেছে, তার সঙ্গে আমার আচরণ এমনই। আমার যে শত্রুরা তার ক্ষতি চেয়েছে, তাদের বিরুদ্ধে আমি তাকে সাহায্য করি।"
          },
          {
            "en": "Ibn Kathir's Arabic turns the word the other way, towards the warning: this threat of Mine is for whoever feared the standing before Me on the Day of Resurrection and dreaded My threat. The English abridgement of his work agrees that it is the warning which is for whoever fears standing before Him. On that reading the words do not hand over a reward; they say whom the warning reaches. So there are four ways of filling in one word, and this article does not rank them.",
            "bn": "ইবন কাসীরের আরবি ভাষ্য শব্দটাকে ঘোরায় অন্য দিকে, হুঁশিয়ারির দিকে: আমার এ হুঁশিয়ারি তার জন্য, যে কিয়ামতের দিন আমার সামনে দাঁড়ানোকে ভয় করেছে আর আমার হুমকিতে শঙ্কিত হয়েছে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একমত, যে তাঁর সামনে দাঁড়ানোকে ভয় করে, হুঁশিয়ারিটাই তার জন্য। এভাবে পড়লে বাক্যটি পুরস্কার বুঝিয়ে দিচ্ছে না, বলছে হুঁশিয়ারি কার কাছে গিয়ে পৌঁছায়। তাহলে একটি শব্দের চারটি ব্যাখ্যা পাওয়া গেল। এ লেখা এর কোনোটিকে অন্যটির উপরে রাখে না।"
          },
          {
            "en": "One feature of the wording holds under all four. The sentence has just been speaking to you, yet it does not say that is for you. It says li-man khafa, for whoever feared. The promise came to messengers under threat, but the sentence turns to a quality of the heart, and not to a name, a family or a place on the map.",
            "bn": "তবে চারটি ব্যাখ্যাতেই বাক্যের একটা বৈশিষ্ট্য অটুট থাকে। এইমাত্র কথা হচ্ছিল 'তোমাদের' সঙ্গে, অথচ বলা হলো না যে এ তোমাদের জন্য। বলা হলো লিমান খাফা, যে ভয় করেছে তার জন্য। ওয়াদা এসেছিল হুমকির মুখে থাকা রাসূলদের কাছে। কিন্তু বাক্যটি মুখ ফেরাল অন্তরের এক গুণের দিকে, কোনো নাম, বংশ বা মানচিত্রের কোনো জায়গার দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "His Standing, Yet Called Mine",
          "bn": "দাঁড়াবে বান্দা, তবু 'আমার' দাঁড়ানো"
        },
        "p": [
          {
            "en": "Maqami is, word for word, My standing. Yet most of the commentaries read here make the servant the one who stands. At-Tabari says: whoever feared his standing before Me, where I make him stand for the reckoning. The Muyassar and al-Qurtubi's first gloss name the day, the Day of Resurrection, and al-Baghawi says it in brief, his standing before Me, citing 55:46. That raises a question. If it is the man who stands, how can the verse call the standing Mine?",
            "bn": "মাকামী শব্দটির সরাসরি অর্থ আমার দাঁড়ানো। অথচ এখানে দেখা বেশিরভাগ তাফসীরে যে দাঁড়ায়, সে বান্দা। তাবারী বলেন, যে আমার সামনে তার দাঁড়ানোকে ভয় করেছে, যেখানে আমি তাকে হিসাবের জন্য দাঁড় করাব। মুয়াসসার আর কুরতুবীর প্রথম ব্যাখ্যা দিনটাও বলে দেয়, কিয়ামতের দিন। বাগাভী কথাটা সারেন সংক্ষেপে, আমার সামনে তার দাঁড়ানো, আর আনেন ৫৫:৪৬ আয়াত। এখানে একটা প্রশ্ন জাগে। দাঁড়াবে যদি মানুষ, তবে আয়াত সেই দাঁড়ানোকে 'আমার' বলে কীভাবে?"
          },
          {
            "en": "At-Tabari answers from ordinary Arabic speech. The Arabs, he says, attach a deed to the one who does it and also to the one it falls upon, so a person may say I was glad of your seeing, or of my seeing you, and mean one thing. He finds the same in 56:82, where your provision means My providing for you. Al-Baghawi picks a rougher example: I regretted your beating, that is, my beating of you. Al-Qurtubi offers a reason, not an example: Allah attached the standing to Himself because it belongs to Him in particular.",
            "bn": "তাবারী জবাব দেন আরবদের রোজকার কথা থেকে। তিনি বলেন, আরবরা কোনো কাজকে যে করে তার সঙ্গেও জোড়ে, আবার যার উপর কাজটা ঘটে তার সঙ্গেও জোড়ে। তাই কেউ বলতে পারে 'তোমার দেখায় খুশি হলাম', আবার বলতে পারে 'তোমাকে আমার দেখায় খুশি হলাম', দুটোর মানে একই। ৫৬:৮২ আয়াতেও তিনি এটাই পান। সেখানে 'তোমাদের রিযিক' মানে তোমাদেরকে আমার রিযিক দেওয়া। বাগাভীর উদাহরণটা একটু রুক্ষ: 'তোমার মারের জন্য আমি অনুতপ্ত', মানে তোমাকে যে আমি মেরেছি তার জন্য। কুরতুবী উদাহরণ নয়, কারণ দেখান: এ দাঁড়ানো বিশেষভাবে আল্লাহরই, তাই তিনি একে নিজের সঙ্গে জুড়েছেন।"
          },
          {
            "en": "Other readings place the standing on Allah's side from the start. Al-Qurtubi adds that the words can mean My standing over him and My watching of him, and he quotes 13:33 on Him who stands over every soul for what it has earned. As-Sa'di reads it that way too. Al-Akhfash, as al-Qurtubi relays him, takes My standing to mean My punishment. The reflections on 55:46 and 79:40 lay out the servant's standing and Allah's standing over him at length. Here too the readings are left side by side, each under its own name.",
            "bn": "অন্য কিছু পাঠে এ দাঁড়ানো গোড়া থেকেই আল্লাহর। কুরতুবী যোগ করেন, এর অর্থ হতে পারে বান্দার উপর আমার দাঁড়ানো, তার উপর আমার নজর রাখা। সমর্থনে তিনি আনেন ১৩:৩৩ আয়াত, যেখানে আল্লাহর কথা বলা হয়েছে যে প্রত্যেক প্রাণ যা অর্জন করে, তিনি তার উপর দাঁড়িয়ে আছেন। সা'দীও এভাবেই পড়েন। কুরতুবীর উদ্ধৃতিতে আখফাশ বলেন, আমার দাঁড়ানো মানে আমার শাস্তি। বান্দার দাঁড়ানো আর বান্দার উপর আল্লাহর দাঁড়ানো, এ দুই অর্থ বিস্তারিত আছে ৫৫:৪৬ ও ৭৯:৪০ আয়াতের আলোচনায়। এখানেও পাঠগুলো যার যার নামে পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Named a Second Time",
          "bn": "ভয়ের কথা আরেকবার"
        },
        "p": [
          {
            "en": "The verse could have put both objects under one verb: whoever feared My standing and My threat. It says the verb again instead: khafa maqami wa khafa wa'id, feared My standing and feared My threat. The second object is explained in several ways. Al-Baghawi says My punishment. Ibn Kathir says My frightening and My punishment. Al-Akhfash, in al-Qurtubi, says the Qur'an and the warnings in it, and al-Qurtubi also records, as something said, that it is the punishment. The reflection on 50:14 follows the same word through Surah Qaf.",
            "bn": "আয়াতটি দুটো কথা একটি ক্রিয়াতেই সেরে ফেলতে পারত: যে আমার মাকাম আর আমার হুমকিকে ভয় করেছে। তা না করে ক্রিয়াটি আবার বলা হলো: খাফা মাকামী ওয়া খাফা ওয়াঈদ, আমার মাকামকে ভয় করেছে, আর ভয় করেছে আমার হুমকিকে। ওয়াঈদ শব্দটির ব্যাখ্যা এসেছে কয়েকভাবে। বাগাভী বলেন, আমার শাস্তি। ইবন কাসীর বলেন, আমার ভয় দেখানো আর আমার শাস্তি। কুরতুবীর উদ্ধৃতিতে আখফাশ বলেন, কুরআন আর তার সতর্কবাণী। 'বলা হয়' কথাটি জুড়ে কুরতুবী শাস্তির অর্থটিও আনেন। সূরা ক্বাফে শব্দটি কীভাবে ফিরে ফিরে আসে, তা আছে ৫০:১৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di separates the two fears by their object. The first is fear of Allah's standing over him in this world: such a person watches Allah with the watchfulness of one who knows that He sees him. The second is fear of what Allah has threatened for those who disobey Him. Then he names what this brings about in a person: holding back from what Allah dislikes, and hurrying to what He loves. At-Tabari's gloss ends in much the same place: he feared the threat, so he guarded himself by obeying Allah and kept clear of His anger.",
            "bn": "সা'দী দুই ভয়ের বিষয় আলাদা করে দেখান। প্রথমটি হলো দুনিয়ার জীবনেই বান্দার উপর আল্লাহর দাঁড়ানোকে ভয় করা। এমন মানুষ আল্লাহর ব্যাপারে সজাগ থাকে, যেমন থাকে সেই ব্যক্তি যে জানে আল্লাহ তাকে দেখছেন। দ্বিতীয়টি হলো নাফরমানদের জন্য আল্লাহ যে শাস্তির কথা বলেছেন, তার ভয়। এরপর তিনি বলেন, এতে মানুষের ভেতরে কী ঘটে: আল্লাহ যা অপছন্দ করেন তা থেকে সে থেমে যায়, আর তিনি যা ভালোবাসেন তার দিকে ছুটে যায়। তাবারীর ব্যাখ্যাও থামে প্রায় একই জায়গায়: সে হুমকিকে ভয় করেছে, তাই আল্লাহর আনুগত্য করে নিজেকে বাঁচিয়েছে আর তাঁর অসন্তোষ থেকে দূরে থেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah's Promise, Nobody's Title Deed",
          "bn": "আল্লাহর ওয়াদা, কারও দলিল নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: past peoples who threatened their messengers, and what Allah said that He Himself would do. It is He who destroys in 14:13 and He who settles in 14:14. The promise was made to messengers under threat and to those who followed them. It is no title to anyone's land, in any country, and no verdict on any people living today. It licenses nothing against any living person or community, and it appoints no reader to carry out what Allah kept in His own hands.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: অতীতের কিছু জাতি, যারা রাসূলদের হুমকি দিয়েছিল, আর আল্লাহ নিজে কী করবেন বলে জানিয়েছিলেন। ১৪:১৩ আয়াতে ধ্বংস করেন তিনি, ১৪:১৪ আয়াতে বসবাস করানও তিনি। ওয়াদাটি দেওয়া হয়েছিল হুমকির মুখে থাকা রাসূলদের আর তাঁদের অনুসারীদের। পৃথিবীর কোনো দেশে কারও জমির মালিকানার দলিল এটি নয়, আজকের কোনো জাতির বিরুদ্ধে রায়ও নয়। জীবিত কোনো ব্যক্তি বা গোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। আল্লাহ যে কাজ নিজের হাতে রেখেছেন, তা করার দায়িত্বও কোনো পাঠককে দেয় না।"
          },
          {
            "en": "The condition cannot be turned into a claim either. Fear of that standing is in the heart, and who has truly felt it is known to Allah. No reader can hold up his own fear as proof that the promise has come to him, or tell someone else that it has passed them by. As for sources, none of the commentaries read here attaches a hadith to this verse, and the narration about Hell in the English Ibn Kathir belongs to the verses that follow. Ma'arif al-Qur'an takes 14:8 to 14:17 together, but its entry as read here speaks only of 14:8.",
            "bn": "শর্তটাকেও দাবি বানানো যায় না। সেই দাঁড়ানোর ভয় থাকে অন্তরে, আর কে সত্যিই ভয় করেছে তা আল্লাহ জানেন। নিজের ভয় দেখিয়ে কেউ প্রমাণ করতে পারে না যে ওয়াদাটি তার কাছে এসে গেছে। অন্য কাউকে বলতেও পারে না যে এ ওয়াদা তার জন্য নয়। উৎসের কথা বললে, এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস জোড়েনি। ইবন কাসীরের ইংরেজি সংস্করণে জাহান্নাম নিয়ে যে বর্ণনা আছে, তা পরের আয়াতগুলোর। আর মাআরিফুল কুরআন ১৪:৮ থেকে ১৪:১৭ একসঙ্গে ধরে, তবে এখানে দেখা অংশে কেবল ১৪:৮ নিয়েই কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stops, What Hurries",
          "bn": "কোথায় থামা, কোথায় ছোটা"
        },
        "p": [
          {
            "en": "As-Sa'di's two results give the reader something to look for on an ordinary day. One is a thing stopped: the reply typed in anger and deleted, the wrong figure on a form corrected before it is sent, the story about a colleague left untold. The other is a thing hurried to: the debt paid on the day the money arrives, the prayer taken at its time, the apology made before evening. Nobody else may notice either one. That suits the verse, because the first fear, as as-Sa'di reads it, belongs to someone who knows that Allah sees him.",
            "bn": "সা'দী যে দুটি ফলের কথা বলেন, সাধারণ একটা দিনেই পাঠক তা খুঁজে দেখতে পারেন। একটি হলো থেমে যাওয়া। রাগের মাথায় লেখা জবাব না পাঠিয়ে মুছে ফেলা, ফরমের ভুল অঙ্কটা জমা দেওয়ার আগেই ঠিক করা, সহকর্মীর নামে শোনা গল্পটা আর কাউকে না বলা। অন্যটি হলো ছুটে যাওয়া। টাকা হাতে আসার দিনেই ঋণ শোধ করা, নামাজ সময়মতো পড়া, সন্ধ্যার আগেই মাফ চেয়ে নেওয়া। এর কোনোটাই হয়তো আর কারও চোখে পড়বে না। আয়াতের সঙ্গে তা মেলেও, কারণ সা'দীর ব্যাখ্যায় প্রথম ভয়টা তারই, যে জানে আল্লাহ তাকে দেখছেন।"
          },
          {
            "en": "The promise also leaves something unsaid. The messengers were told that the threat was not the last word; in these two verses they were not told when. The surah moves on in 14:15 to the asking for Allah's decision, which has its own reflection. Anyone waiting for relief from an injustice knows that gap. The verse puts no date in it. It puts a question about fear there: while I wait, whom do I fear, the people pressing me, or the Lord before whom I will stand? When help comes, and in what form, is His. Answering that question is our part.",
            "bn": "ওয়াদাটি একটা কথা না বলেও রাখে। রাসূলদের জানানো হলো, হুমকিটাই শেষ কথা নয়। কিন্তু কবে তা ঘটবে, এ দুই আয়াতে তা বলা হয়নি। সূরা এরপর ১৪:১৫ আয়াতে যায় আল্লাহর ফায়সালা চাওয়ার কথায়, তার আলোচনা সেখানেই। অন্যায় থেকে মুক্তির অপেক্ষায় যিনি আছেন, এই ফাঁকটা তিনি চেনেন। আয়াত সেখানে কোনো তারিখ বসায় না, বসায় ভয়ের প্রশ্ন: অপেক্ষার এ সময়ে আমি কাকে ভয় করছি, যারা আমাকে চেপে ধরেছে তাদের, নাকি যাঁর সামনে একদিন দাঁড়াব সেই রবকে? সাহায্য কখন আসবে আর কী রূপে আসবে, তা তাঁর হাতে। প্রশ্নটার জবাব দেওয়া আমাদের কাজ।"
          }
        ]
      }
    ]
  },
  "14:15": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Promise",
          "bn": "প্রতিশ্রুতির পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Wa-staftahu wa-khaba kullu jabbarin 'anid: and they sought a decision, and every obstinate tyrant was disappointed. Five Arabic words close a long exchange. From 14:9 to 14:12 past nations meet their messengers with suspicion, and the messengers answer them. In 14:13 the deniers threaten to drive the messengers out unless they return to the old religion, and their Lord reveals to the messengers that He will destroy the wrongdoers. The promise of 14:14, to settle them in the land afterwards, stands just before this verse.",
            "bn": "ওয়াসতাফতাহু ওয়া খাবা কুল্লু জাব্বারিন আনীদ: তারা ফায়সালা চাইল, আর প্রত্যেক উদ্ধত হঠকারী ব্যর্থ হলো। আরবিতে মাত্র পাঁচটি শব্দ, অথচ এগুলো দিয়েই শেষ হয় এক দীর্ঘ কথোপকথন। ১৪:৯ থেকে ১৪:১২ পর্যন্ত অতীতের জাতিগুলো নিজেদের রাসূলদের সন্দেহের চোখে দেখে, আর রাসূলগণ তাদের জবাব দেন। ১৪:১৩ আয়াতে অস্বীকারকারীরা হুমকি দেয়, পুরোনো ধর্মে ফিরে না এলে রাসূলদের দেশ থেকে বের করে দেবে। তখন রব রাসূলদের ওহি করে জানান, তিনি জালিমদের ধ্বংস করবেন। এর পরে তাদের দেশে বসবাস করানোর যে প্রতিশ্রুতি, তা ১৪:১৪ আয়াতে, ঠিক এ আয়াতের আগে।"
          },
          {
            "en": "The verse names no subject. They sought: but who? The nearest plural is the messengers who received the revelation, yet the deniers have been speaking throughout, and the commentators divide over whose request this was. The second half turns from the request to its outcome, and to a kind of person caught in it, the jabbar 'anid, the obstinate tyrant. What lies before him, the Hell and the drink of 14:16 and 14:17, is those verses' own subject. This article stays with the request and the loss.",
            "bn": "আয়াতে কর্তার নাম নেই। তারা চাইল, কিন্তু কারা? সবচেয়ে কাছের বহুবচন হলো রাসূলগণ, যাঁদের কাছে ওহি এসেছিল। আবার অস্বীকারকারীরাও পুরো আলোচনায় কথা বলে যাচ্ছে। তাই চাওয়াটা কার, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। আয়াতের দ্বিতীয় অংশ চাওয়া থেকে চোখ ফেরায় তার ফলাফলের দিকে, আর সেখানে এক বিশেষ ধরনের মানুষের দিকে: জাব্বার আনীদ, উদ্ধত হঠকারী। তার সামনে যে জাহান্নাম আর যে পানীয় অপেক্ষা করছে, তা ১৪:১৬ ও ১৪:১৭ আয়াতের আলোচ্য বিষয়। এ লেখা থাকবে চাওয়া আর ব্যর্থতার কথাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Allah to Open",
          "bn": "আল্লাহর কাছে খুলে দেওয়ার আবেদন"
        },
        "p": [
          {
            "en": "Istaftaha comes from the root f-t-h, which carries opening; this form asks for it. Four of the commentaries gloss it with the same word, istansaru: they sought help and victory. At-Tabari puts it so: the messengers sought victory over their peoples, asking Allah for help against them. Al-Qurtubi, al-Baghawi and Ibn Kathir open with the same gloss. Al-Qurtubi also illustrates the verb with a report about the Prophet ﷺ seeking victory, which he gives without a source; it is mentioned here only, and nothing is built on it.",
            "bn": "ইসতাফতাহা শব্দের মূল ফ-ত-হ, যার অর্থ খোলা। ক্রিয়ার এই রূপ সেই খোলাকে চেয়ে নেয়। চারটি তাফসীর শব্দটির ব্যাখ্যা দেয় একই শব্দে, ইসতানসারু: তারা সাহায্য আর বিজয় চাইল। তাবারীর ভাষায়, রাসূলগণ নিজ নিজ জাতির বিরুদ্ধে বিজয় চাইলেন, তাদের বিরুদ্ধে আল্লাহর সাহায্য প্রার্থনা করলেন। কুরতুবী, বাগাভী ও ইবন কাসীরও একই ব্যাখ্যা দিয়ে শুরু করেন। কুরতুবী শব্দটির উদাহরণ হিসেবে নবী ﷺ-এর বিজয় প্রার্থনা বিষয়ে একটি বর্ণনাও আনেন, তবে কোনো উৎস উল্লেখ করেন না। তাই এখানে শুধু তার উল্লেখটুকু রইল, তার উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "The Muyassar spells out both senses in one line: the messengers asked their Lord for victory over their enemies and for judgment between them. As-Sa'di words it as seeking Allah's fath and His furqan, His separating of His friends from His enemies. Ibn Kathir shows the same verb in use in 8:19, where Allah tells the idolaters: if you sought a decision, the decision has come to you, and if you desist, it is better for you. The word takes no side, so the verse can be read in two directions.",
            "bn": "মুয়াসসার এক বাক্যে দুটি অর্থই খুলে বলে: রাসূলগণ রবের কাছে শত্রুদের বিরুদ্ধে বিজয় চাইলেন, আর চাইলেন তাদের মাঝে ফায়সালা। সা'দী একে বলেন আল্লাহর ফাতহ আর ফুরকান চাওয়া, অর্থাৎ তাঁর বন্ধু আর শত্রুদের আলাদা করে দেওয়া। ইবন কাসীর একই ক্রিয়ার ব্যবহার দেখান ৮:১৯ আয়াতে। সেখানে আল্লাহ মুশরিকদের বলেন, তোমরা ফায়সালা চেয়েছিলে, ফায়সালা তো তোমাদের কাছে এসে গেছে। আর যদি বিরত হও, তবে তা তোমাদের জন্যই ভালো। শব্দটা নিজে কোনো পক্ষ নেয় না, তাই আয়াতটি দুই দিকে পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Messengers Ask for Help",
          "bn": "রাসূলগণ সাহায্য চাইলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the first reading to Ibn 'Abbas, Mujahid and Qatada: the messengers sought their Lord's help against their peoples. At-Tabari adopts it in his own words and says the people of interpretation spoke along the same lines. His reports bear it out. Mujahid, through several chains: the messengers, all of them; they sought help. Qatada, in two chains: the messengers sought help against their peoples. Ibn Jurayj, after relaying Mujahid, adds his own short gloss: they sought the decision against their peoples.",
            "bn": "প্রথম পাঠটি ইবন কাসীর জুড়ে দেন ইবন আব্বাস, মুজাহিদ ও কাতাদার নামে: রাসূলগণ নিজ নিজ জাতির বিরুদ্ধে রবের সাহায্য চাইলেন। তাবারী নিজের ভাষায় এ অর্থই গ্রহণ করেন, আর বলেন, তাফসীরের আলেমগণও এভাবেই বলেছেন। তাঁর উদ্ধৃত বর্ণনাগুলো তা সমর্থন করে। কয়েকটি সূত্রে মুজাহিদ বলেন: সব রাসূল, তাঁরা সাহায্য চাইলেন। দুটি সূত্রে কাতাদা বলেন: রাসূলগণ নিজেদের জাতির বিরুদ্ধে সাহায্য চাইলেন। ইবন জুরাইজ মুজাহিদের কথা উদ্ধৃত করার পর নিজের ছোট্ট ব্যাখ্যা যোগ করেন: তাঁরা নিজেদের জাতির বিরুদ্ধে ফায়সালা চাইলেন।"
          },
          {
            "en": "At-Tabari also records a longer report from Ibn 'Abbas that sets the verse inside the story. The messengers and the believers were held weak by their peoples, overpowered and called liars, and summoned to return to their creed. Allah refused to let them go back to the creed of disbelief. He ordered them to rely on Him and to seek the decision against the tyrants, and He promised to settle them in the land after them. Allah fulfilled what He had promised them, and they sought the decision as He had commanded.",
            "bn": "তাবারী ইবন আব্বাস থেকে আরেকটি দীর্ঘ বর্ণনা আনেন, যা আয়াতটিকে কাহিনির ভেতরে বসিয়ে দেয়। রাসূল আর মু'মিনদের তাঁদের জাতি দুর্বল মনে করত। তাঁদের উপর জোর খাটাত, তাঁদের মিথ্যাবাদী বলত, আর নিজেদের ধর্মে ফিরে আসতে ডাকত। কুফরের ধর্মে তাঁদের ফিরে যাওয়া আল্লাহ মেনে নেননি। তিনি তাঁদের হুকুম দিলেন তাঁর উপর ভরসা করতে, আর জালিমদের বিরুদ্ধে ফায়সালা চাইতে। ওয়াদা করলেন, তাদের পরে তাঁদের দেশে বসবাস করাবেন। আল্লাহ সে ওয়াদা পূরণ করলেন, আর তাঁরা ফায়সালা চাইলেন ঠিক যেভাবে তিনি হুকুম দিয়েছিলেন।"
          },
          {
            "en": "The Muyassar reads the verse the same way and completes the scene: the messengers took refuge with their Lord and asked Him for victory, He answered them, and every arrogant person perished. Al-Baghawi gives this reading to Mujahid and Qatada and names the moment: when the messengers despaired of their peoples believing, they sought Allah's help and prayed for punishment on them. He cites the prayers of Nuh (AS) in 71:26 and of Musa (AS) in 10:88. Al-Qurtubi adds, from Ibn 'Abbas and others, that the messengers were given permission to make this request.",
            "bn": "মুয়াসসারও আয়াতটি এভাবেই পড়ে, আর দৃশ্যটা পূর্ণ করে দেয়। রাসূলগণ রবের আশ্রয় নিলেন, তাঁর কাছে বিজয় চাইলেন। তিনি তাঁদের ডাকে সাড়া দিলেন, আর প্রত্যেক অহংকারী ধ্বংস হলো। বাগাভী এ পাঠ মুজাহিদ ও কাতাদার নামে আনেন, আর মুহূর্তটাও চিনিয়ে দেন। জাতির ঈমান আনার আশা যখন রাসূলগণ ছেড়ে দিলেন, তখন তাঁরা আল্লাহর সাহায্য চাইলেন আর তাদের উপর শাস্তির দোয়া করলেন। প্রমাণ হিসেবে তিনি আনেন ৭১:২৬ আয়াতে নূহ (আঃ)-এর দোয়া আর ১০:৮৮ আয়াতে মূসা (আঃ)-এর দোয়া। কুরতুবী ইবন আব্বাস ও অন্যদের সূত্রে যোগ করেন, এ আবেদনের অনুমতি রাসূলদের দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Nations That Dared the Verdict",
          "bn": "যারা শাস্তিকে ডেকে আনল"
        },
        "p": [
          {
            "en": "At-Tabari then records that Ibn Zayd read the verse against these reports: it was the nations who sought the decision, and they were answered. Their seeking, he said, was a seeking of calamity. They said: O Allah, if what Muhammad has brought is the truth from You, rain stones on us from the sky, or bring us a painful punishment, the words of 8:32 in his telling. The people of Hud sought it the same way in 7:70: bring us what you promise us, if you are truthful.",
            "bn": "এরপর তাবারী জানান, ইবন যায়দ এসব বর্ণনার উল্টো দিকে আয়াতটি পড়েছেন। তাঁর মতে ফায়সালা চেয়েছিল জাতিগুলো, আর তাদের চাওয়া মঞ্জুরও হয়েছিল। তিনি বলেন, তাদের চাওয়াটা ছিল বিপদ ডেকে আনা। তারা বলেছিল: হে আল্লাহ, মুহাম্মাদ যা এনেছে তা যদি সত্যিই তোমার কাছ থেকে আসা সত্য হয়, তবে আমাদের উপর আকাশ থেকে পাথর বর্ষণ করো, অথবা আমাদের যন্ত্রণাদায়ক শাস্তি দাও। তাঁর বর্ণনায় এ হলো ৮:৩২ আয়াতের কথা। হূদের জাতিও ৭:৭০ আয়াতে একইভাবে চেয়েছিল: তুমি যদি সত্যবাদী হও, তবে যার ওয়াদা করছ তা নিয়ে এসো।"
          },
          {
            "en": "So, in Ibn Zayd's words, the istiftah was the punishment itself. He goes on: when they asked for it to come down, they were told that it had a fixed term. They answered that they did not want to be put off until the Day of Resurrection, and said, in the words of 38:16, our Lord, hasten our share to us before the Day of Account.",
            "bn": "অর্থাৎ ইবন যায়দের ভাষায়, ইসতিফতাহ মানে শাস্তি চাওয়া। তিনি আরও বলেন, তারা যখন শাস্তি নামিয়ে আনতে বলল, তাদের জানানো হলো এর একটা নির্দিষ্ট সময় আছে। তারা বলল, কিয়ামত পর্যন্ত অপেক্ষা করতে তারা রাজি নয়। তারপর ৩৮:১৬ আয়াতের ভাষায় বলল: হে আমাদের রব, হিসাবের দিনের আগেই আমাদের প্রাপ্য তাড়াতাড়ি দিয়ে দাও।"
          },
          {
            "en": "Al-Baghawi gives this second reading to Ibn 'Abbas and Muqatil, with the nations saying: O Allah, if these messengers are truthful, punish us. Al-Qurtubi also reports Ibn Zayd's reading and notes that it is narrated from Ibn 'Abbas as well. As-Sa'di adopts it outright: the disbelievers were the ones who sought and hastened Allah's decision, His separating of His friends from His enemies, and what they sought came to them. Otherwise, he adds, Allah is forbearing and does not hasten punishment upon whoever disobeys Him.",
            "bn": "বাগাভী এ দ্বিতীয় পাঠটি ইবন আব্বাস ও মুকাতিলের নামে আনেন। তাঁর বর্ণনায় জাতিগুলো বলেছিল: হে আল্লাহ, এই রাসূলরা যদি সত্যবাদী হয়, তবে আমাদের শাস্তি দাও। কুরতুবীও ইবন যায়দের পাঠটি উল্লেখ করেন, আর জানান যে এটি ইবন আব্বাস থেকেও বর্ণিত। সা'দী সরাসরি এ পাঠই গ্রহণ করেন। তাঁর মতে কাফিররাই আল্লাহর ফায়সালা চেয়েছিল, তাড়াহুড়া করেছিল যেন তিনি তাঁর বন্ধু আর শত্রুদের আলাদা করে দেন। আর যা চেয়েছিল, তা-ই তাদের কাছে এল। তিনি যোগ করেন, তা না হলে আল্লাহ তো সহনশীল, যে তাঁর নাফরমানি করে তাকে শাস্তি দিতে তিনি তাড়াহুড়া করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer From Each Side",
          "bn": "দুই পক্ষেরই প্রার্থনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports a third account, again from Ibn 'Abbas, in which both sides asked. The messenger said: they have called me a liar, so open a judgment between me and them. The nations said: if these men are truthful, punish us. He sets beside it two other challenges from the Qur'an's stories: bring us Allah's punishment if you are of the truthful, and bring us what you promise us if you are of the messengers. On this account the five words gather two prayers that rose from opposite sides.",
            "bn": "কুরতুবী তৃতীয় একটি বর্ণনাও আনেন, এটিও ইবন আব্বাস থেকে। এতে দুই পক্ষই চেয়েছিল। রাসূল বললেন: তারা আমাকে মিথ্যাবাদী বলেছে, তাই আমার আর তাদের মাঝে ফায়সালার পথ খুলে দাও। আর জাতিগুলো বলল: এরা যদি সত্যবাদী হয়, তবে আমাদের শাস্তি দাও। এর পাশে কুরতুবী কুরআনের কাহিনিগুলো থেকে আরও দুটি চ্যালেঞ্জ রাখেন। একটি: তুমি সত্যবাদী হলে আমাদের উপর আল্লাহর শাস্তি নিয়ে এসো। আরেকটি: তুমি রাসূল হলে যার ওয়াদা করছ তা নিয়ে এসো। এ বর্ণনা অনুযায়ী পাঁচটি শব্দ দুই বিপরীত দিক থেকে ওঠা দুটি প্রার্থনাকে এক জায়গায় ধরে রাখে।"
          },
          {
            "en": "Ibn Kathir, after giving the first two readings, says that both may be intended. He points to Badr: the idolaters of Quraysh sought the decision against themselves that day, while the Messenger of Allah ﷺ sought it and asked for help, and Allah said to the idolaters in 8:19, if you sought a decision, the decision has come to you. So at-Tabari and the Muyassar take the messengers' side, as-Sa'di the nations', Ibn Kathir allows both, and al-Qurtubi reports all three without choosing. This article settles none of it.",
            "bn": "প্রথম দুটি পাঠ উল্লেখ করার পর ইবন কাসীর বলেন, দুটোই উদ্দেশ্য হতে পারে। উদাহরণ হিসেবে তিনি বদরের কথা বলেন। সেদিন কুরাইশের মুশরিকরা নিজেদের বিরুদ্ধেই ফায়সালা চেয়েছিল, আর আল্লাহর রাসূল ﷺ ফায়সালা চেয়েছিলেন, সাহায্য চেয়েছিলেন। তখন আল্লাহ ৮:১৯ আয়াতে মুশরিকদের বললেন, তোমরা ফায়সালা চেয়েছিলে, ফায়সালা তো এসে গেছে। মোটকথা, তাবারী ও মুয়াসসার রাসূলদের পক্ষে, সা'দী জাতিগুলোর পক্ষে, ইবন কাসীর দুটোকেই সম্ভব বলেন, আর কুরতুবী তিনটি মতই কোনোটি বেছে না নিয়ে উল্লেখ করেন। এ লেখা এর কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words, One Stance",
          "bn": "দুই শব্দে একই স্বভাব"
        },
        "p": [
          {
            "en": "At-Tabari glosses the second half in one breath: every arrogant, unjust one perished, who had turned aside from affirming the oneness of Allah and devoting worship to Him alone. He treats 'anid, 'aanid and 'anud as one meaning, and lists the noun forms built on jabbar. Mujahid, in the reports he records, defines the 'anid as one set against the truth and keeping clear of it. Ibrahim, in two reports, calls him the one who veers off from the truth.",
            "bn": "আয়াতের দ্বিতীয় অংশের ব্যাখ্যা তাবারী দেন এক নিঃশ্বাসে: ধ্বংস হলো প্রত্যেক অহংকারী অত্যাচারী, যে আল্লাহর একত্বের স্বীকৃতি আর একমাত্র তাঁরই জন্য খাঁটি ইবাদত থেকে সরে গিয়েছিল। আনীদ, আনিদ আর আনূদ, তিনটিকে তিনি একই অর্থের শব্দ ধরেন, আর জাব্বার থেকে গড়া বিশেষ্যগুলোর তালিকা দেন। তাঁর উদ্ধৃত বর্ণনায় মুজাহিদ আনীদের সংজ্ঞা দেন এভাবে: যে সত্যের বিরুদ্ধে দাঁড়ায় আর সত্য থেকে দূরে থাকে। দুটি বর্ণনায় ইবরাহীম বলেন, সে হলো সত্য থেকে পাশ কাটিয়ে সরে যাওয়া লোক।"
          },
          {
            "en": "Qatada, in at-Tabari's reports, gives the sharpest definition: the obstinate tyrant is the one who refused to say la ilaha illa llah. In another chain he adds: obstinate against the truth, turning away from it. Ibn Zayd defines the 'anid as one who leaves the road, citing an Arab saying that the worst among them is the one who strays from the path, and defines the jabbar simply as one who acts the tyrant. Muqatil, in both al-Qurtubi and al-Baghawi, says only: the arrogant.",
            "bn": "তাবারীর উদ্ধৃত বর্ণনায় কাতাদার সংজ্ঞাটি সবচেয়ে ধারালো: উদ্ধত হঠকারী সে, যে লা ইলাহা ইল্লাল্লাহ বলতে অস্বীকার করেছে। আরেক সূত্রে তিনি যোগ করেন: সত্যের বিরুদ্ধে গোঁ ধরে থাকা, সত্য থেকে মুখ ফিরিয়ে নেওয়া। ইবন যায়দের মতে আনীদ হলো যে পথ ছেড়ে বেরিয়ে যায়। এর সমর্থনে তিনি আরবদের একটি প্রবাদ আনেন: তাদের মধ্যে সবচেয়ে খারাপ সে, যে রাস্তা ছেড়ে বেরিয়ে যায়। আর জাব্বারের সংজ্ঞা দেন সংক্ষেপে: যে জোর খাটিয়ে অত্যাচারী সাজে। কুরতুবী ও বাগাভী দুজনেই মুকাতিলের কথা আনেন, যিনি শুধু বলেন: অহংকারী।"
          },
          {
            "en": "Al-Qurtubi, relaying an-Nahhas on the lexicographers, defines the jabbar as the arrogant man who sees no right of anyone over him, and derives 'anid from a word for the side: one who goes off to one side, turning away. Ibn Kaysan, as al-Qurtubi relays him, calls him the one with his nose held high. Al-Baghawi defines the jabbar as one who sees no one above him, and notes that seeking a height with nothing beyond it is a description that belongs to Allah alone. Al-Qurtubi's own judgement is that here the two words mean one thing.",
            "bn": "কুরতুবী অভিধানবিদদের মত নাহহাসের সূত্রে উদ্ধৃত করে জাব্বারের সংজ্ঞা দেন: সেই অহংকারী, যে নিজের উপর কারও কোনো হক আছে বলে মনে করে না। আর আনীদ শব্দটি তিনি টানেন 'পাশ' অর্থের একটি শব্দ থেকে: যে মুখ ফিরিয়ে এক পাশে সরে যায়। কুরতুবীর উদ্ধৃতিতে ইবন কায়সান বলেন, সে নাক উঁচু করে চলা লোক। বাগাভী জাব্বারের সংজ্ঞা দেন: যে নিজের উপরে আর কাউকে দেখে না। সঙ্গে তিনি মনে করিয়ে দেন, যে উচ্চতার উপরে আর কিছু নেই, তা চাওয়ার এই গুণ কেবল আল্লাহরই হতে পারে। কুরতুবীর নিজের মত হলো, এ আয়াতে শব্দ দুটির অর্থ একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lost, or Perished",
          "bn": "ব্যর্থ, নাকি ধ্বংস"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses it as lost, and records under 'it is said' that it means perished; at-Tabari and the Muyassar both say halaka, perished. As-Sa'di widens it to both worlds: lost in this world and the next is whoever acted the tyrant against Allah, against the truth and against Allah's servants, grew arrogant in the land, and opposed the messengers and set himself against them. Ibn Kathir joins the loss to the prayer: the tyrant failed and lost when the prophets strove in earnest supplication to their Lord, the Mighty, the Able.",
            "bn": "বাগাভী খাবা শব্দের ব্যাখ্যা দেন ক্ষতিগ্রস্ত হওয়া, আর 'বলা হয়' কথাটি জুড়ে উল্লেখ করেন যে এর অর্থ ধ্বংস হওয়া। তাবারী ও মুয়াসসার দুজনেই বলেন হালাকা, অর্থাৎ ধ্বংস হলো। সা'দী এর পরিধি দুই জগতে ছড়িয়ে দেন। দুনিয়া আর আখিরাত দুই জায়গাতেই ক্ষতিগ্রস্ত সে, যে আল্লাহর বিরুদ্ধে, সত্যের বিরুদ্ধে আর আল্লাহর বান্দাদের বিরুদ্ধে জুলুমবাজ হয়েছে, পৃথিবীতে অহংকার করেছে, রাসূলদের বিরোধিতা করেছে আর তাঁদের সঙ্গে শত্রুতা করেছে। ইবন কাসীর এই ক্ষতিকে দোয়ার সঙ্গে জুড়ে দেন: নবীগণ যখন পরাক্রমশালী, সর্বশক্তিমান রবের কাছে কাতর হয়ে দোয়ায় মগ্ন হলেন, তখনই জালিম ব্যর্থ ও ক্ষতিগ্রস্ত হলো।"
          },
          {
            "en": "Ibn Kathir sets beside the phrase 50:24 to 50:26, where every stubborn disbeliever who set up another god with Allah is cast into Hell. He then cites a narration about Hell on the Day of Resurrection that names every obstinate tyrant, without naming any collection. A report in at-Tirmidhi uses the same phrase, and at-Tirmidhi grades it hasan gharib sahih. Since its collector calls it gharib, it is mentioned here and not quoted, and neither report is attached to this verse. None of the commentaries consulted attaches a sound hadith to 14:15.",
            "bn": "ইবন কাসীর এ বাক্যের পাশে রাখেন ৫০:২৪ থেকে ৫০:২৬ আয়াত, যেখানে আল্লাহর সঙ্গে অন্য উপাস্য দাঁড় করানো প্রত্যেক হঠকারী কাফিরকে জাহান্নামে নিক্ষেপ করার কথা আছে। এরপর তিনি কিয়ামতের দিন জাহান্নাম বিষয়ে একটি বর্ণনা আনেন, যাতে প্রত্যেক উদ্ধত হঠকারীর কথা আছে, কিন্তু কোনো হাদিসগ্রন্থের নাম দেন না। তিরমিযীতে একই শব্দবন্ধসহ একটি বর্ণনা আছে, আর তিরমিযী নিজে একে হাসান গারীব সহীহ বলেছেন। সংকলক নিজেই যেহেতু একে গারীব বলেছেন, তাই এখানে শুধু উল্লেখ করা হলো, উদ্ধৃত করা হলো না। আর দুটির কোনোটিই এ আয়াতের সঙ্গে যুক্ত নয়। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ১৪:১৫ আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি।"
          },
          {
            "en": "Al-Qurtubi also records, from al-Mahdawi and under 'it is said', that the tyrant meant in the verse is Abu Jahl. The wording itself is general, every obstinate tyrant, and al-Qurtubi gives the identification only as one view among others. His own summary is wider: everyone far from the truth is a jabbar and an 'anid, that is, arrogant.",
            "bn": "কুরতুবী মাহদাভীর সূত্রে আর 'বলা হয়' কথাটি জুড়ে আরও উল্লেখ করেন যে আয়াতে যে জালিমের কথা, সে আবু জাহল। অথচ আয়াতের ভাষা সাধারণ: প্রত্যেক উদ্ধত হঠকারী। কুরতুবীও এই চিহ্নিতকরণকে কেবল একটি মত হিসেবেই আনেন। তাঁর নিজের সারকথা আরও বিস্তৃত: সত্য থেকে দূরে সরে যাওয়া প্রত্যেকেই জাব্বার ও আনীদ, অর্থাৎ অহংকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody's Warrant Against Anyone",
          "bn": "কারও বিরুদ্ধে কারও ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes past nations, their messengers and their tyrants as the text itself describes them, and a decision that Allah Himself gave. It licenses nothing against any living person or community, Muslim or not, and it makes no reader the judge of who today is a jabbar 'anid. The messengers' prayer against their peoples came, in al-Qurtubi's report, with permission, and in Ibn 'Abbas's report in at-Tabari, by command. Neither report turns it into a pattern for anyone to call down ruin on neighbours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের জাতি, তাদের রাসূল আর তাদের জালিমদের বর্ণনা দেয়, ঠিক যেভাবে কুরআন নিজে দিয়েছে। আর যে ফায়সালার কথা বলে, তা আল্লাহ নিজেই দিয়েছেন। আজকের কোনো ব্যক্তি বা গোষ্ঠীর বিরুদ্ধে, সে মুসলিম হোক বা অমুসলিম, এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কে জাব্বার আনীদ, তা ঠিক করার বিচারকও কোনো পাঠককে বানায় না। কুরতুবীর বর্ণনায় রাসূলদের দোয়া ছিল অনুমতি পেয়ে, আর তাবারীর উদ্ধৃত ইবন আব্বাসের বর্ণনায় হুকুম পেয়ে। কোনো বর্ণনাই একে প্রতিবেশীর উপর ধ্বংস ডেকে আনার আদর্শ বানায় না।"
          },
          {
            "en": "What the verse hands the reader is a mirror. The definitions gathered above describe a stance anyone can drift into: setting oneself against a truth already seen, keeping it at a distance, holding the nose high, behaving as if no one has a rightful claim on oneself. As-Sa'di's remark that Allah is forbearing and does not hasten punishment upon those who disobey Him leaves room to turn back while there is time. Before asking Allah to decide between oneself and another, it is worth asking which of the two the definitions describe.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় একটা আয়না। উপরে যে সংজ্ঞাগুলো জড়ো হলো, সেগুলো এমন এক স্বভাবের ছবি, যার দিকে যে কেউ ধীরে ধীরে গড়িয়ে যেতে পারে। দেখা সত্যের বিরুদ্ধে দাঁড়ানো, তাকে দূরে ঠেলে রাখা, নাক উঁচু করে চলা, যেন নিজের উপর কারও কোনো হক নেই। সা'দী বলেছেন, আল্লাহ সহনশীল, নাফরমানদের শাস্তি দিতে তিনি তাড়াহুড়া করেন না। এ কথায় সময় থাকতে ফিরে আসার সুযোগটা খোলা থাকে। নিজের আর অন্যের মাঝে আল্লাহর ফায়সালা চাওয়ার আগে তাই নিজেকে একবার জিজ্ঞেস করা ভালো, এই সংজ্ঞাগুলো দুজনের মধ্যে কার সঙ্গে মেলে।"
          }
        ]
      }
    ]
  },
  "14:16": {
    "sections": [
      {
        "h": {
          "en": "Seven Words About His Road",
          "bn": "তার পথ নিয়ে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Min wara'ihi jahannamu wa yusqa min ma'in sadid: ahead of him is Hell, and he is given to drink of a water that is sadid. The verse is seven Arabic words long and leans on the verse before it. Its him is the obstinate tyrant of 14:15, and Ibn Kathir and as-Sa'di both say so in their comments. The Muyassar says this disbeliever. Who that tyrant is, and why no reader may pin the words on anyone, is told in the reflection on 14:15.",
            "bn": "মিন ওয়ারাইহী জাহান্নামু ওয়া ইউসকা মিম মাইন সাদীদ: তার সামনে জাহান্নাম, আর তাকে পান করানো হবে এমন পানি যা সাদীদ। আরবিতে মাত্র সাতটি শব্দ, আর পুরোটাই আগের আয়াতের উপর ভর করে আছে। 'তার' বলতে ১৪:১৫ আয়াতের সেই উদ্ধত জালিম, ইবন কাসীর ও সা'দী দুজনেই ব্যাখ্যায় তা বলে দেন। মুয়াসসার বলে, এই কাফির। সেই জালিম কে, আর কোনো পাঠক কেন কথাটা কারও গায়ে লাগাতে পারেন না, তা আছে ১৪:১৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Two things are said of him: where he is heading, and what he is given there. The commentators spend most of their effort on the first word, wara', because it usually means behind and here most of them read it as in front. The second half turns on one word, sadid. How the drink is taken, and what follows it, belongs to 14:17 and its reflection. This one stays with the direction and the name.",
            "bn": "তার সম্পর্কে দুটি কথা বলা হলো: সে কোন দিকে যাচ্ছে, আর সেখানে তাকে কী দেওয়া হবে। তাফসীরকারেরা বেশি সময় দিয়েছেন প্রথম শব্দ ওয়ারা নিয়ে। কারণ শব্দটির চেনা অর্থ পেছনে, অথচ তাঁদের বেশির ভাগ এখানে পড়েছেন সামনে। দ্বিতীয় অংশ দাঁড়িয়ে আছে একটি শব্দের উপর, সাদীদ। পানীয়টা সে কীভাবে গিলবে আর তারপর কী হয়, তা ১৪:১৭ আয়াত ও তার আলোচনার বিষয়। এখানে থাকছে শুধু দিক আর নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Death Is Min Wara'ik",
          "bn": "মৃত্যু তোমার ওয়ারায়"
        },
        "p": [
          {
            "en": "At-Tabari takes the word as in front: ahead of every tyrant is Hell, and they will come down to it. He shows the usage from speech, where one says inna l-mawta min wara'ik, death is min wara'ik, meaning ahead of you, and from a line of old verse. Ibn Kathir and al-Baghawi give the same gloss and set 18:79 beside it, where a king who seized every ship was wara' the people of the boat, that is, ahead of them. The Muyassar also writes: in front of this disbeliever.",
            "bn": "তাবারী শব্দটিকে নেন সামনে অর্থে: প্রত্যেক জালিমের সামনে জাহান্নাম, তারা সেখানে গিয়ে পৌঁছাবে। এর প্রমাণ তিনি আনেন মুখের ভাষা থেকে। আরবরা বলে, ইন্নাল মাওতা মিন ওয়ারাইক, মৃত্যু তোমার ওয়ারায়, মানে তোমার সামনে। পুরোনো কবিতার একটি ছত্রও আনেন। ইবন কাসীর ও বাগাভী একই অর্থ দেন আর পাশে রাখেন ১৮:৭৯, যেখানে প্রতিটি নৌকা কেড়ে নেওয়া এক রাজা ছিল নৌকার লোকদের ওয়ারায়, অর্থাৎ সামনে। মুয়াসসারও লেখে: এই কাফিরের সামনে।"
          },
          {
            "en": "Al-Qurtubi records this reading too, under it is said, and names Abu 'Ubayda and Qutrub among those who held it. He brings poets to support it. One line runs: \"Ahead of you is a day you will reach; no settled man can escape it, nor any man of the desert\" (our translation). In another, the poet Labid looks ahead to old age: if his death is delayed, what is wara' him is a staff to cling to, with his fingers bent over it.",
            "bn": "কুরতুবীও 'বলা হয়' বলে এই পাঠটি আনেন, আর যাঁরা এ মত দিয়েছেন তাঁদের মধ্যে আবু উবাইদা ও কুতরুবের নাম নেন। সমর্থনে তিনি কবিদের ডাকেন। একটি ছত্র এ রকম: \"তোমার সামনে এমন এক দিন, যেখানে তুমি পৌঁছাবেই; শহরের মানুষ তা এড়াতে পারে না, মরুর মানুষও না\" (আমাদের অনুবাদ)। আরেক ছত্রে কবি লাবীদ তাকিয়ে আছেন নিজের বার্ধক্যের দিকে। মৃত্যু যদি দেরি করে, তবে তাঁর ওয়ারায় আছে একটি লাঠি, যা আঁকড়ে ধরতে হবে বাঁকা আঙুলে।"
          },
          {
            "en": "These examples share something. A day no one escapes, old age, death: each is called wara' while a person is still walking towards it. None of them is in view, and nobody in the lines has met it yet. Read this way, the verse places Hell where those poets placed what was surely coming to them. The word is weighed in other settings in the reflections on 45:10, 23:100 and 76:27, and the boat's king in the one on 18:79.",
            "bn": "উদাহরণগুলোর মধ্যে একটা মিল আছে। যে দিন এড়ানো যায় না, বার্ধক্য, মৃত্যু: মানুষ যখন এখনো সেদিকে হাঁটছে, তখনই এগুলোকে বলা হচ্ছে ওয়ারা। কোনোটাই চোখের সামনে নেই, কবিতার কেউ এখনো তার দেখা পায়নি। এভাবে পড়লে জাহান্নামকে আয়াত সেখানেই রাখছে, যেখানে কবিরা রেখেছিলেন নিজেদের নিশ্চিত ভবিষ্যৎকে। অন্য প্রসঙ্গে শব্দটির বিচার আছে ৪৫:১০, ২৩:১০০ ও ৭৬:২৭ আয়াতের আলোচনায়, আর নৌকার সেই রাজার কথা ১৮:৭৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "After Him, and Catching Up",
          "bn": "তার পরে, আর ধরে ফেলার পথে"
        },
        "p": [
          {
            "en": "The first gloss al-Qurtubi gives is a different one. Min wara'ihi, he writes, means after this disbeliever, that is, after his destruction. Here he reads the closing clause of 14:17 the same way, though on that verse itself he writes ahead of him. He supports the sense after with a line of an-Nabigha: \"and after Allah a man has nowhere to go\" (our translation). Al-Baghawi reports the same meaning from Muqatil in one word, ba'dahu, after him. On this reading the word marks time: 14:15 tells of the tyrant's loss, and 14:16 tells what comes next.",
            "bn": "কুরতুবী প্রথমে যে অর্থ দেন তা আলাদা। তিনি লেখেন, মিন ওয়ারাইহী মানে এই কাফিরের পরে, অর্থাৎ তার ধ্বংসের পরে। ১৪:১৭ আয়াতের শেষ অংশও তিনি এখানে এভাবে পড়েন, যদিও সেই আয়াতের নিজের ব্যাখ্যায় লেখেন, তার সামনে। 'পরে' অর্থের পক্ষে আনেন নাবিগার একটি ছত্র: \"আর আল্লাহর পরে মানুষের যাওয়ার কোনো জায়গা নেই\" (আমাদের অনুবাদ)। বাগাভী মুকাতিল থেকে একই অর্থ আনেন এক শব্দে, বা'দাহু, তার পরে। এ পাঠে শব্দটি সময়ের কথা বলে: ১৪:১৫ জানায় জালিমের ব্যর্থতা, আর ১৪:১৬ জানায় তার পরে কী।"
          },
          {
            "en": "Al-Akhfash, whom al-Qurtubi and al-Baghawi both quote, hears it as people say this matter is min wara'ik, meaning it will come to you. He adds a second usage: I am min wara' so-and-so, which al-Qurtubi's text explains as I am in pursuit of him and will reach him. In that picture the man is not only walking towards something. Something is on its way to him, and it does not lose the track. Neither commentator rejects this.",
            "bn": "আখফাশের কথা কুরতুবী ও বাগাভী দুজনেই আনেন। তিনি শব্দটিকে বোঝেন মানুষের এই কথার মতো: এ ব্যাপারটা তোমার ওয়ারায়, মানে তা তোমার কাছে আসবেই। আরেকটা ব্যবহারও তিনি দেখান: আমি অমুকের ওয়ারায়। কুরতুবীর পাঠে এর ব্যাখ্যা, আমি তার খোঁজে আছি, তার কাছে পৌঁছে যাব। এই ছবিতে মানুষটা শুধু কোনো কিছুর দিকে হাঁটছে না, কিছু একটা তার দিকেও আসছে, আর সে পথ হারায় না। দুই তাফসীরকারের কেউ এ কথা বাতিল করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Two Directions?",
          "bn": "এক শব্দে দুই দিক?"
        },
        "p": [
          {
            "en": "How can one word point both ways? Al-Baghawi quotes Abu 'Ubayda: it is one of the addad, words that carry a sense and its opposite. Al-Qurtubi has the same from al-Azhari, that wara' can mean behind and in front. At-Tabari reports this view without naming its owner, and beside it two explanations from grammarians. One of Basra says that what is ahead of you is called wara' because it lies beyond the state you are in now.",
            "bn": "এক শব্দ দুই দিকে ইশারা করে কীভাবে? বাগাভী আবু উবাইদার কথা আনেন: এটি আদদাদের একটি, অর্থাৎ সেই সব শব্দের, যেগুলো একটি অর্থ আর তার উল্টো অর্থ দুটোই বহন করে। কুরতুবী আযহারী থেকেও একই কথা আনেন, ওয়ারা মানে পেছনেও হয়, সামনেও হয়। তাবারী মতটি কারও নাম না বলে উল্লেখ করেন, আর তার পাশে রাখেন ব্যাকরণবিদদের দুটি ব্যাখ্যা। বসরার একজন বলেন, যা আপনার সামনে তাকে ওয়ারা বলা হয়, কারণ আপনি এখন যে অবস্থায় আছেন তা তার ওপারে।"
          },
          {
            "en": "A grammarian of Kufa, in the same passage, says this usage is mostly for times: a time passes over you, and once you have gone past it, it is behind you. An-Nahhas, in al-Qurtubi, disagrees with the whole idea of opposites. The word comes, he says, from tawara, to be hidden. Al-Qurtubi then gives the explanation Ibn al-Anbari relayed: Hell is concealed and does not appear, so it is called wara' because it is not seen. Of this al-Qurtubi says, it is good.",
            "bn": "একই জায়গায় কুফার এক ব্যাকরণবিদ বলেন, এই ব্যবহার বেশির ভাগ সময়ের বেলায় চলে। সময় আপনার উপর দিয়ে বয়ে যায়, আর আপনি তা পার হয়ে গেলে তা আপনার পেছনে পড়ে। কুরতুবীর পাঠে নাহহাস দুই উল্টো অর্থের ধারণাটাই মানেন না। তাঁর মতে শব্দটি এসেছে তাওয়ারা থেকে, মানে আড়ালে যাওয়া। এরপর কুরতুবী ইবনুল আম্বারীর আনা ব্যাখ্যাটি দেন: জাহান্নাম আড়ালে আছে, প্রকাশ পায় না, চোখে দেখা যায় না বলেই তা ওয়ারা। কুরতুবী এ সম্পর্কে বলেন, কথাটা সুন্দর।"
          },
          {
            "en": "So the commentaries leave three ways to hear the phrase: ahead of him, after him, or out of his sight. They do not cancel one another, and this reflection chooses none. All three agree on the point that matters to a reader. While he is being obstinate, the tyrant has not yet met the end of it. That he has not met it is no evidence that it is not there, and the word itself, on an-Nahhas's account, is a name for what is there and hidden.",
            "bn": "তাফসীরগুলো তাহলে কথাটা শোনার তিনটি পথ রেখে যায়: তার সামনে, তার পরে, কিংবা তার চোখের আড়ালে। একটি আরেকটিকে বাতিল করে না, আর এই আলোচনা কোনোটিকে বেছে নেয় না। পাঠকের জন্য যা জরুরি, সেখানে তিনটিই এক। জালিম যখন হঠকারিতা করছে, তখনও সে তার শেষের দেখা পায়নি। দেখা পায়নি মানে এই নয় যে জিনিসটা নেই। নাহহাসের কথা ধরলে শব্দটাই তো এমন কিছুর নাম, যা আছে, কিন্তু আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting Where the Road Ends",
          "bn": "পথের শেষে অপেক্ষায়"
        },
        "p": [
          {
            "en": "Two commentators describe Hell here with a phrase about watching a road. Ibn Kathir writes that it is for him bi-l-mirsad, lying in wait, and as-Sa'di uses the same expression of this obstinate tyrant, adding that he cannot avoid coming to it. The Qur'an says something close in 78:21: Hell has been lying in wait. The tyrant of 14:15 behaved as if nothing stood above him. The picture in these comments is of a man whose route was known all along.",
            "bn": "দুজন তাফসীরকার এখানে জাহান্নামের কথা বলেন পথ পাহারা দেওয়ার ভাষায়। ইবন কাসীর লেখেন, জাহান্নাম তার জন্য বিল-মিরসাদ, অর্থাৎ ওত পেতে আছে। সা'দীও এই উদ্ধত জালিম সম্পর্কে একই শব্দ ব্যবহার করেন, আর যোগ করেন, সেখানে না গিয়ে তার উপায় নেই। ৭৮:২১ আয়াতেও কাছাকাছি কথা আছে: জাহান্নাম ওত পেতে আছে। ১৪:১৫ আয়াতের জালিম এমনভাবে চলত, যেন তার উপরে কেউ নেই। এই ব্যাখ্যাগুলোতে যে ছবি ফোটে তা এমন এক মানুষের, যার পথ শুরু থেকেই জানা ছিল।"
          },
          {
            "en": "Ibn Kathir adds the times. The tyrant will live in Hell on the Day of Return, and until then he is shown to it morning and evening. That second point has its own verse in 40:46, about Pharaoh's people, and the reflection there gives a narration from Sahih al-Bukhari on each of the dead being shown a place. The link to 14:16 is Ibn Kathir's. The verse itself says only that Hell is wara' him and leaves the when unsaid.",
            "bn": "ইবন কাসীর সময়টাও জুড়ে দেন। প্রত্যাবর্তনের দিনে জালিম জাহান্নামে বাস করবে, আর তার আগ পর্যন্ত সকাল-সন্ধ্যা তাকে তার সামনে আনা হয়। এই দ্বিতীয় কথাটির নিজের আয়াত ৪০:৪৬, ফেরাউনের লোকদের নিয়ে। মৃতদের প্রত্যেককে তার জায়গা দেখানো নিয়ে সহীহ বুখারীর একটি বর্ণনা সেখানকার আলোচনায় আছে। ১৪:১৬ আয়াতের সঙ্গে এই সম্পর্ক টেনেছেন ইবন কাসীর। আয়াত নিজে শুধু বলে, জাহান্নাম তার ওয়ারায়। কখন, তা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Water, Then Explained",
          "bn": "নাম পানি, তারপর ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Wa yusqa min ma'in sadid: and he is given to drink of a water, sadid. At-Tabari notices the order. The verse first says water, then makes clear what that water is, and that is why the word sadid takes the same case ending as water: it is there to explain it. Al-Baghawi says it in short form, of a water that is sadid. On this reading the hearer is offered the most ordinary word for relief and then told what it means in that place.",
            "bn": "ওয়া ইউসকা মিম মাইন সাদীদ: আর তাকে পান করানো হবে এক পানি, সাদীদ। তাবারী শব্দের ক্রমটা খেয়াল করেন। আয়াত প্রথমে বলে পানি, তারপর খুলে বলে সেই পানি কী। এ কারণেই সাদীদ শব্দের শেষের হরকত পানি শব্দটির মতোই, কারণ সে এসেছে পানির পরিচয় দিতে। বাগাভী ছোট করে বলেন, এমন পানি যা সাদীদ। এ পাঠে শ্রোতা আগে শোনে স্বস্তির সবচেয়ে চেনা শব্দটি, তারপর জানতে পারে সেখানে শব্দটির মানে কী।"
          },
          {
            "en": "Al-Qurtubi begins elsewhere. He takes it as a comparison: water like sadid, the way a brave man is called a lion. After that, under it is said, he gives the view that it is sadid itself. He also records a third explanation that looks to another root: it is water the drinker loathes and turns away from, so that sadid is taken from sadd, turning away. If that view is followed, the surah has used the root already, in 14:3, of those who turn people away from Allah's road.",
            "bn": "কুরতুবী শুরু করেন অন্য জায়গা থেকে। তাঁর কাছে এটা তুলনা: সাদীদের মতো পানি, যেমন সাহসী মানুষকে সিংহ বলা হয়। তারপর 'বলা হয়' বলে তিনি সেই মত আনেন, যেখানে জিনিসটা সাদীদই। তৃতীয় আরেকটি ব্যাখ্যাও তিনি লেখেন, যা তাকায় অন্য ধাতুর দিকে: এ এমন পানি যা পানকারীর ঘৃণা লাগে, যা থেকে সে মুখ ফেরায়, তাই সাদীদ এসেছে সাদ্দ থেকে, মানে মুখ ফেরানো। এ মত ধরলে সূরাটি ধাতুটি আগেই ব্যবহার করেছে, ১৪:৩ আয়াতে, যারা মানুষকে আল্লাহর পথ থেকে ফেরায় তাদের নিয়ে।"
          },
          {
            "en": "The verb deserves a look as well. Yusqa means he is given to drink, and the verse does not say by whom. The same verb, in the plural, is used in 83:25 of the righteous, who are given to drink from what was kept sealed for them. Between the two stands a gift already in our hands. Later in this surah, in 14:32, Allah sends down water from the sky and brings out fruits with it as provision. Every cup drunk today comes from that kindness.",
            "bn": "ক্রিয়াটির দিকেও একবার তাকানো দরকার। ইউসকা মানে তাকে পান করানো হবে, কে করাবে আয়াত তা বলে না। একই ক্রিয়া বহুবচনে এসেছে ৮৩:২৫ আয়াতে, নেককারদের নিয়ে; তাঁদের পান করানো হবে এমন পানীয়, যা তাঁদের জন্য মোহর করে রাখা ছিল। এই দুইয়ের মাঝখানে আছে এক নিয়ামত, যা এখনই আমাদের হাতে। এই সূরাতেই পরে, ১৪:৩২ আয়াতে, আল্লাহ আসমান থেকে পানি নামান আর তা দিয়ে রিজিক হিসেবে ফল ফলান। আজ যে গ্লাসটা আমরা খাই, তা সেই দয়া থেকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sadid Is Said to Be",
          "bn": "সাদীদ বলতে কী বোঝানো হয়েছে"
        },
        "p": [
          {
            "en": "The early glosses lie close together. Mujahid, in at-Tabari's reports, says pus and blood, and Ibn Kathir gives the same from Mujahid and 'Ikrima. Qatada says it is what flows from the man's own flesh and skin. Another report speaks of what comes from inside the disbeliever, mixed with pus and blood; at-Tabari has it from ad-Dahhak, while Ibn Kathir gives it as a second report from Qatada. Al-Baghawi and the Muyassar speak more widely, of what comes from the bodies of the disbelievers or of the people of the Fire.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো পরস্পরের কাছাকাছি। তাবারীর বর্ণনায় মুজাহিদ বলেন, পুঁজ ও রক্ত; ইবন কাসীর একই কথা আনেন মুজাহিদ ও ইকরিমা থেকে। কাতাদা বলেন, লোকটির নিজের মাংস ও চামড়া থেকে যা ঝরে। আরেক বর্ণনায় আছে, কাফিরের ভেতর থেকে যা বের হয়, পুঁজ ও রক্ত মেশানো। তাবারী কথাটা আনেন দাহহাক থেকে, আর ইবন কাসীর আনেন কাতাদার দ্বিতীয় বর্ণনা হিসেবে। বাগাভী ও মুয়াসসার আরও ব্যাপক করে বলেন, কাফিরদের বা জাহান্নামবাসীদের শরীর থেকে যা বের হয়।"
          },
          {
            "en": "As-Sa'di does not define the word; he says the water is foul in colour, taste and smell, and extremely hot. Ibn Kathir widens the view: the only drinks there are hamim, at the limit of heat, and ghassaq, at the limit of cold and stench, as in 38:57. What those two words mean is set out in the reflection on that verse. Al-Qurtubi and al-Baghawi carry a further gloss, from Muhammad ibn Ka'b, whose detail is left in their books. The plain word is warning enough.",
            "bn": "সা'দী শব্দটির সংজ্ঞা দেন না। তিনি বলেন, সেই পানি রঙে, স্বাদে ও গন্ধে জঘন্য, আর প্রচণ্ড গরম। ইবন কাসীর দৃষ্টি আরও ছড়িয়ে দেন: সেখানে পানীয় বলতে কেবল হামীম, যা গরমের শেষ সীমায়, আর গাসসাক, যা ঠান্ডা ও দুর্গন্ধের শেষ সীমায়, যেমন ৩৮:৫৭ আয়াতে। শব্দ দুটির অর্থ সেই আয়াতের আলোচনায় আছে। মুহাম্মাদ ইবন কা'ব থেকে কুরতুবী ও বাগাভী আরেকটি ব্যাখ্যা আনেন, তার খুঁটিনাটি তাঁদের কিতাবেই থাকল। সতর্ক হওয়ার জন্য সোজা শব্দটাই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Named, Not Leaned On",
          "bn": "উল্লেখ আছে, ভরসা নয়"
        },
        "p": [
          {
            "en": "A narration about this drink is raised to the Prophet ﷺ from Abu Umama (RA); al-Qurtubi and Ibn Kathir bring it here, and its subject is what the drink does. At-Tirmidhi records it (2583) and calls it gharib, so its words are not given; the reflection on 14:17 notes it too. Ibn Kathir also relays one from Asma bint Yazid (RA), on the meaning of a term connected with the Fire, without naming a collection or a grade. It is mentioned only. The commentaries read here attach no narration to 14:16 that its collector graded sound.",
            "bn": "এই পানীয় নিয়ে আবু উমামা (রাঃ) থেকে একটি বর্ণনা নবী ﷺ পর্যন্ত পৌঁছানো হয়। কুরতুবী ও ইবন কাসীর তা এখানে আনেন, বিষয় হলো পানীয়টির প্রভাব। তিরমিযী এটি এনেছেন (২৫৮৩) আর একে গরীব বলেছেন, তাই এর কথাগুলো এখানে দেওয়া হলো না; ১৪:১৭ আয়াতের আলোচনাতেও এর উল্লেখ আছে। আসমা বিনতে ইয়াযীদ (রাঃ) থেকেও ইবন কাসীর একটি বর্ণনা আনেন, জাহান্নামের সঙ্গে জড়িত একটি শব্দের অর্থ নিয়ে, কোনো কিতাব বা মান না জানিয়ে। এটিও শুধু উল্লেখ করা হলো। এখানে পড়া তাফসীরগুলো ১৪:১৬ আয়াতের সঙ্গে এমন কোনো বর্ণনা জোড়ে না, যাকে তার সংকলক সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When Hell Asks for Your Safety",
          "bn": "জাহান্নাম যখন আপনার নিরাপত্তা চায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of the man it describes, and it licenses nothing against any living person or community. Nobody may point to a neighbour, a ruler or a people and say that Hell is ahead of them, or treat anyone roughly as though this verse had asked for it. We do not see how any life will close. Nor is it a verse for frightening a child, or someone ill or grieving. It was sent as a warning to those who can still turn.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যার পরিণতি বলছে, শুধু তার কথাই বলছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কোনো প্রতিবেশী, শাসক বা জাতিকে দেখিয়ে কেউ বলতে পারে না যে জাহান্নাম তাদের সামনে। এ আয়াতের নামে কারও সঙ্গে রূঢ় আচরণও চলে না। কার জীবন কীভাবে শেষ হবে, আমরা তা দেখি না। শিশুকে, অসুস্থ মানুষকে বা শোকে ভেঙে পড়া কাউকে ভয় দেখানোর আয়াতও এটি নয়। এ সতর্কবার্তা তাদের জন্য, যারা এখনো ফিরতে পারে।"
          },
          {
            "en": "For them there is something to say. In a general narration, which no commentary read here attaches to this verse, Anas ibn Malik (RA) reports from the Messenger of Allah ﷺ: \"Whoever asks Allah for Paradise three times, Paradise will say: 'O Allah, admit him to Paradise.' And whoever seeks protection from Hell three times, Hell will say: 'O Allah, protect him from the Fire.'\" An-Nasa'i records it (5521) without a grading. At-Tirmidhi, who has it too (2572), notes that it is also reported as Anas's own words.",
            "bn": "তাদের জন্য বলার মতো কথাও আছে। একটি সাধারণ বর্ণনা, এখানে পড়া কোনো তাফসীর যা এ আয়াতের সঙ্গে জোড়েনি। আনাস ইবন মালিক (রাঃ) রাসূলুল্লাহ ﷺ থেকে বর্ণনা করেন: \"যে ব্যক্তি আল্লাহর কাছে তিনবার জান্নাত চায়, জান্নাত বলে: 'হে আল্লাহ, তাকে জান্নাতে প্রবেশ করান।' আর যে ব্যক্তি তিনবার জাহান্নাম থেকে আশ্রয় চায়, জাহান্নাম বলে: 'হে আল্লাহ, তাকে জাহান্নাম থেকে রক্ষা করুন।'\" (আমাদের অনুবাদ) নাসাঈ এটি এনেছেন (৫৫২১), কোনো মান জানাননি। তিরমিযীও এনেছেন (২৫৭২), আর জানিয়েছেন যে কথাটা আনাসের নিজের উক্তি হিসেবেও বর্ণিত।"
          },
          {
            "en": "Set that beside the verse. Here Hell is ahead of a man who would not bend; there Hell itself asks that someone who sought refuge be kept from it. Asking takes the very humility the tyrant lacked. So ask for Paradise three times tonight, and for safety from the Fire three times, slowly. Then take one thing you can see only dimly ahead of you, a habit, a debt, a hardness towards someone, and turn a step away from where it leads.",
            "bn": "কথাটা আয়াতের পাশে রাখুন। এখানে জাহান্নাম এমন একজনের সামনে, যে কিছুতেই নত হয়নি। ওখানে জাহান্নাম নিজেই চাইছে, যে আশ্রয় চেয়েছে তাকে যেন তা থেকে বাঁচানো হয়। চাইতে গেলে সেই বিনয়টাই লাগে, যা জালিমের ছিল না। তাই আজ রাতে তিনবার জান্নাত চান, তিনবার জাহান্নাম থেকে নিরাপত্তা চান, ধীরে ধীরে। তারপর সামনে যা আবছা দেখতে পাচ্ছেন তার একটা বেছে নিন, কোনো অভ্যাস, কোনো ঋণ, কারও প্রতি মনের কঠোরতা, আর তা যেদিকে নিয়ে যাচ্ছে সেখান থেকে এক পা সরে আসুন।"
          }
        ]
      }
    ]
  },
  "14:17": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Carried Over",
          "bn": "আগের আয়াত থেকে টানা কথা"
        },
        "p": [
          {
            "en": "Yatajarra'uhu wa la yakadu yusighuh: he gulps it and can hardly swallow it. Wa ya'tihi al-mawtu min kulli makanin wa ma huwa bi-mayyit: and death comes to him from every place, yet he is not dead. Wa min wara'ihi 'adhabun ghaliz: and ahead of him is a harsh punishment. The verse begins in mid-sentence. Its \"it\" looks back to 14:16, where the drink is named and Hell is set before him, and its \"he\" looks back further still, to the obstinate tyrant of 14:15.",
            "bn": "ইয়াতাজাররাউহু ওয়া লা ইয়াকাদু ইউসীগুহ: সে তা ঢোক ঢোক করে গিলতে থাকে, অথচ গলা দিয়ে নামাতে পারে না বললেই চলে। ওয়া ইয়াতীহিল মাওতু মিন কুল্লি মাকানিন ওয়া মা হুয়া বিমাইয়িত: সব জায়গা থেকে মৃত্যু তার কাছে আসে, অথচ সে মৃত নয়। ওয়া মিন ওয়ারাইহী আযাবুন গালীয: আর তার সামনে আছে কঠিন আযাব। আয়াত শুরু হয়েছে কথার মাঝখান থেকে। 'তা' বলতে ১৪:১৬ আয়াতের সেই পানীয়, যেখানে জাহান্নামকেও তার সামনে রাখা হয়েছে। আর 'সে' বলতে আরও পেছনের, ১৪:১৫ আয়াতের উদ্ধত জালিম।"
          },
          {
            "en": "As-Sa'di says so when he reaches the last clause: he means the obstinate tyrant. The Muyassar calls him the arrogant man. What those words mean, and why no reader may pin them on anyone, belongs to the reflection on 14:15. Some commentators add further torments here, some of them drawn from other verses. Those lists are left where they are, since the words of this verse are enough to weigh.",
            "bn": "শেষ অংশে পৌঁছে সা'দী কথাটা খুলেই বলেন: এখানে উদ্দেশ্য সেই জালিম, সেই হঠকারী। মুয়াসসার তাকে বলে অহংকারী। শব্দগুলোর মানে কী, আর কোনো পাঠক কেন তা কারও গায়ে সেঁটে দিতে পারে না, সে আলোচনা ১৪:১৫ আয়াতের। কয়েকজন তাফসীরকার এখানে আরও নানা শাস্তির কথা যোগ করেছেন, তার কিছু অন্য আয়াত থেকে নেওয়া। সেই তালিকা এখানে তোলা হলো না। ভাবার জন্য এ আয়াতের নিজের কথাই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Mouthful by Mouthful",
          "bn": "এক ঢোক, তারপর আরেক ঢোক"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains the first verb as sipping in gulps and not all at once, because of the drink's bitterness and heat. Al-Baghawi says the same: not in a single go, but gulp by gulp. At-Tabari gives only the gloss the other two also use, yatahassahu, he sips it. The picture they share is of a drink that cannot be got over quickly.",
            "bn": "প্রথম ক্রিয়াটির ব্যাখ্যায় কুরতুবী বলেন, সে তা একবারে নয়, ঢোক ঢোক করে পান করে, কারণ পানীয়টা তিতা আর গরম। বাগাভীর কথাও তাই: এক দমে নয়, এক ঢোক এক ঢোক করে। তাবারী শুধু ইয়াতাহাসসাহু শব্দটি দেন, অর্থাৎ সে তাতে চুমুক দেয়। বাকি দুজনের ব্যাখ্যাতেও শব্দটি আছে। সবার কথা মিলে যে ছবি দাঁড়ায়, তা এমন পানীয়ের, যা তাড়াতাড়ি শেষ করে ফেলার উপায় নেই।"
          },
          {
            "en": "Why drink it at all? Two answers stand side by side. As-Sa'di names severe thirst, and at-Tabari too will speak of thirst in the next clause. Ibn Kathir names compulsion: he chokes on it and loathes it, and he drinks it by force and against his will. The answers do not exclude each other, and neither leaves any comfort in the cup.",
            "bn": "তাহলে সে তা পান করে কেন? দুটি জবাব পাশাপাশি আছে। সা'দী বলেন, তীব্র পিপাসায়। পরের অংশে তাবারীও পিপাসার কথাই বলবেন। ইবন কাসীর বলেন জবরদস্তির কথা: পানীয়টা তার গলায় আটকায়, সে তা ঘৃণা করে, তবু নিজের ইচ্ছার বিরুদ্ধে বাধ্য হয়ে পান করে। জবাব দুটি একে অন্যকে বাতিল করে না, আর কোনোটাতেই সেই পেয়ালায় একফোঁটা আরাম থাকে না।"
          },
          {
            "en": "The second verb, yusighuhu, is clearest by contrast. Al-Qurtubi explains that a drink is said to do this in the throat when it is smooth and easy. The same root describes milk in 16:66, pure and sa'igh, going down gently for those who drink it, and the reflection on that verse tells how. A swallow that goes down without effort is an ordinary mercy, and it is seldom noticed.",
            "bn": "দ্বিতীয় ক্রিয়া ইউসীগুহু সবচেয়ে ভালো বোঝা যায় উল্টো দিক থেকে। কুরতুবী বলেন, পানীয় মসৃণভাবে সহজে গলা দিয়ে নামলে তার বেলায় এ শব্দ বলা হয়। একই ধাতু ১৬:৬৬ আয়াতে এসেছে দুধের বর্ণনায়: খাঁটি আর সাইগ, পানকারীর গলায় যা আরামে নামে। সে কথা ওই আয়াতের আলোচনাতেই আছে। বিনা কষ্টে গলা দিয়ে নেমে যাওয়া এক ঢোক পানি রোজকার রহমত, অথচ তা আমাদের চোখেই পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardly, or Not at All",
          "bn": "কষ্টে নামে, নাকি নামেই না"
        },
        "p": [
          {
            "en": "La yakadu yusighuh: he hardly swallows it. So does he swallow it or not? At-Tabari says he does. He can scarcely get it down for sheer loathing, yet he swallows it out of severe thirst. The Arabs, he explains, say la yakadu both of what was done and of what was not. This verse is the first kind, because Allah made that a drink for them. His example of the second is 24:40, the hand held out in darkness, which its owner does not see.",
            "bn": "লা ইয়াকাদু ইউসীগুহ: তা গলা দিয়ে নামতেই চায় না। তাহলে শেষ পর্যন্ত সে তা গিলতে পারে, নাকি পারে না? তাবারী বলেন, পারে। প্রচণ্ড ঘৃণায় তা নামানো প্রায় অসম্ভব, তবু তীব্র পিপাসায় সে গিলে ফেলে। তিনি বুঝিয়ে দেন, আরবরা লা ইয়াকাদু বলে দুই জায়গাতেই, যা ঘটেছে তার বেলায়ও, যা ঘটেনি তার বেলায়ও। এ আয়াত প্রথম ধরনের, কারণ আল্লাহ ওটাকেই তাদের পানীয় বানিয়েছেন। দ্বিতীয় ধরনের উদাহরণ তিনি দেন ২৪:৪০ থেকে: অন্ধকারে বাড়িয়ে দেওয়া হাত, যা মানুষটি নিজেই দেখতে পায় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both treat yakadu as a connecting word with no added sense, and from the same remark they arrive at opposite ends. For al-Qurtubi he does swallow it, after a delay, just as the people of 2:71 hardly did what they were told and yet did it. He takes 22:20 as a further sign that the drink goes down. For al-Baghawi he does not swallow it, and the likeness he cites is 24:40, the very verse at-Tabari had used for the contrast.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই ইয়াকাদু শব্দটিকে ধরেন জোড়া দেওয়ার শব্দ হিসেবে, যা আলাদা কোনো অর্থ যোগ করে না। অথচ একই কথা থেকে তাঁরা পৌঁছান উল্টো দুই জায়গায়। কুরতুবীর মতে সে তা গিলে ফেলে, তবে দেরিতে। যেমন ২:৭১ আয়াতের লোকেরা হুকুম মানতেই চাইছিল না, তবু শেষে মেনেছিল। পানীয় যে ভেতরে নামে, তার আরেক ইশারা তিনি পান ২২:২০ আয়াতে। বাগাভীর মতে তা গলা দিয়ে নামেই না। আর তিনি মিল দেখান ২৪:৪০ আয়াতের সঙ্গে, ঠিক যে আয়াত তাবারী এনেছিলেন তফাত বোঝাতে।"
          },
          {
            "en": "The Muyassar also says that he tries, time after time, and cannot. Al-Baghawi supports his view with Ibn 'Abbas (RA): he does not let it pass. In al-Qurtubi's text, though, a saying from Ibn 'Abbas opens without the word not, so the report cannot settle the matter. Al-Baghawi adds a further view without naming its owner: he all but fails to swallow it, and yet he does. The commentators divide over it, so the question stays open here. On none of these readings does the cup bring him ease.",
            "bn": "মুয়াসসারও বলে, সে বারবার চেষ্টা করে, কিন্তু পারে না। নিজের মতের পক্ষে বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: সে তা নামতে দেয় না। কিন্তু কুরতুবীর লেখায় ইবন আব্বাসের কথাটি শুরু হয় ওই 'না' ছাড়াই। তাই এ বর্ণনা দিয়ে প্রশ্নের মীমাংসা হয় না। বাগাভী কারও নাম না বলে আরেকটি মতও জানান: সে তা প্রায় গিলতেই পারে না, তবু শেষে গিলে ফেলে। তাফসীরকারেরা নিজেরাই এখানে একমত নন, তাই প্রশ্নটা খোলাই থাকল। কোনো ব্যাখ্যাতেই এই পেয়ালা তাকে স্বস্তি দেয় না।"
          },
          {
            "en": "At-Tabari supports his reading with a narration about this very drink, from Abu Umama (RA) and raised to the Prophet ﷺ; al-Baghawi brings it with a chain of his own. At-Tirmidhi records it (2583), calls it gharib, and says he knows one of its narrators only through this hadith. So it is mentioned here and its words are not given. The Qur'an itself speaks of such a drink in 47:15 and 18:29. The commentaries consulted here attach no other narration from the Prophet ﷺ to 14:17.",
            "bn": "নিজের ব্যাখ্যার পক্ষে তাবারী এই পানীয় নিয়েই একটি বর্ণনা আনেন, যা আবু উমামা (রাঃ) নবী ﷺ পর্যন্ত পৌঁছে দেন। বাগাভীও তা আনেন নিজের সনদে। তিরমিযী এটি সংকলন করেছেন (২৫৮৩), একে গারীব বলেছেন, আর জানিয়েছেন যে এর একজন বর্ণনাকারীকে তিনি শুধু এই হাদিস থেকেই চেনেন। তাই এখানে শুধু উল্লেখ করা হলো, কথাগুলো তুলে দেওয়া হলো না। এমন পানীয়ের কথা কুরআন নিজেই বলেছে ৪৭:১৫ ও ১৮:২৯ আয়াতে। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো ১৪:১৭ আয়াতের সঙ্গে নবী ﷺ থেকে আর কোনো বর্ণনা যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Around Him, or Within Him",
          "bn": "চারপাশে, নাকি নিজের দেহে"
        },
        "p": [
          {
            "en": "Min kulli makan, from every place: which places are meant? One answer looks outward. Al-Qurtubi relays from Ibn 'Abbas that the causes of death come to him from every direction, from his right and his left, above and below, before and behind, and he sets beside it 39:16, with its layers of fire above them and beneath them. Al-Baghawi records this reading too, without naming anyone for it. On this answer the verse describes someone with no side left to turn to.",
            "bn": "মিন কুল্লি মাকান, সব জায়গা থেকে। কোন জায়গা? একটি জবাব তাকায় বাইরের দিকে। কুরতুবী ইবন আব্বাস থেকে জানান, মৃত্যুর কারণগুলো তার কাছে আসে সব দিক থেকে: ডান আর বাম, উপর আর নিচ, সামনে আর পেছনে। পাশে তিনি রাখেন ৩৯:১৬ আয়াত, যেখানে তাদের উপরেও আগুনের স্তর, নিচেও আগুনের স্তর। বাগাভীও এ ব্যাখ্যা উল্লেখ করেন, তবে কারও নাম বলেন না। এই জবাবে আয়াত এমন একজনের কথা বলে, যার মুখ ফেরানোর মতো কোনো দিক আর বাকি নেই।"
          },
          {
            "en": "The other answer looks inward. Ibrahim at-Taymi, in at-Tabari's report, says: from under every hair in his body. Al-Baghawi and al-Qurtubi relay the like from him. Ibn Kathir's own gloss is that his whole body, with all its limbs, feels the pain of it. Al-Baghawi words it as the distress of death and its pain, found in every part of him. At-Tabari joins the two answers in a single sentence: from before him and behind him, from his right and his left, and from every place in the limbs of his body.",
            "bn": "অন্য জবাবটি তাকায় ভেতরের দিকে। তাবারীর আনা বর্ণনায় ইবরাহীম আত-তাইমী বলেন: তার দেহের প্রতিটি চুলের নিচ থেকে। বাগাভী ও কুরতুবীও তাঁর কাছ থেকে প্রায় একই কথা আনেন। ইবন কাসীরের নিজের ব্যাখ্যা, সব অঙ্গপ্রত্যঙ্গ নিয়ে তার গোটা দেহ এর যন্ত্রণা টের পায়। বাগাভীর ভাষায়, মৃত্যুর দুশ্চিন্তা আর যন্ত্রণা সে পায় নিজের প্রতিটি অঙ্গে। তাবারী দুটি জবাবকে একটি বাক্যেই মিলিয়ে দেন: তার সামনে থেকে আর পেছন থেকে, ডান থেকে আর বাম থেকে, আর তার দেহের অঙ্গপ্রত্যঙ্গের প্রতিটি জায়গা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Called Death Here",
          "bn": "কাকে বলা হলো মৃত্যু"
        },
        "p": [
          {
            "en": "Then what is this death that comes? Ibn Kathir gives the answer of Ibn 'Abbas through ad-Dahhak: the kinds of punishment in the Fire, each of which would bring him death, if he could die. As-Sa'di says much the same in his own words: each kind is severe enough to reach the point of death, but Allah has decreed that they do not die.",
            "bn": "তাহলে এই যে মৃত্যু আসে, এটা কী? ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাসের জবাব আনেন: জাহান্নামের নানা রকম শাস্তি, যার প্রতিটিতেই তার মৃত্যু আসত, যদি সে মরতে পারত। সা'দী নিজের ভাষায় প্রায় একই কথা বলেন: প্রতিটি শাস্তির তীব্রতা মৃত্যু পর্যন্ত পৌঁছে যায়, কিন্তু আল্লাহর ফায়সালা হলো, তারা মরবে না।"
          },
          {
            "en": "Al-Qurtubi relays a different answer from al-Akhfash: what is meant is the afflictions that strike the disbeliever in the Fire, and they themselves have been called death. On this view death is a name given to the trials, rather than something each of them would cause. Al-Qurtubi also passes on, without a name, that pains are created in the body, each like the pain of death. These answers stand close together, and none of them is preferred here over the others.",
            "bn": "কুরতুবী আখফাশের কাছ থেকে আনেন আরেক রকম জবাব: এখানে উদ্দেশ্য সেই বিপদগুলো, যা জাহান্নামে কাফিরের উপর নেমে আসে। খোদ সেগুলোকেই মৃত্যু নাম দেওয়া হয়েছে। এ মতে মৃত্যু হলো কষ্টগুলোরই নাম, কষ্ট থেকে ঘটতে পারত এমন কিছু নয়। কারও নাম না বলে কুরতুবী আরও জানান, দেহের ভেতরে এমন সব যন্ত্রণা সৃষ্টি করা হয়, যার প্রতিটি মৃত্যুযন্ত্রণার মতো। জবাবগুলো পরস্পরের খুব কাছাকাছি। এখানে কোনোটাকে অন্যটার উপরে রাখা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Dead, and Not Released",
          "bn": "মৃত নয়, রেহাইও নেই"
        },
        "p": [
          {
            "en": "Wa ma huwa bi-mayyit: yet he is not dead. Ad-Dahhak, in al-Qurtubi, explains it briefly: he does not die and so find rest. At-Tabari, al-Baghawi and the Muyassar tie the words to rest in the same way. At-Tabari also records from Mujahid the picture of a soul held between leaving and returning; the reflection on 20:74 dwells on it. Al-Qurtubi and al-Baghawi give that picture from Ibn Jurayj, and both set beside it the words he neither dies there nor lives, found in 20:74 and 87:13.",
            "bn": "ওয়া মা হুয়া বিমাইয়িত: অথচ সে মৃত নয়। কুরতুবীর আনা বর্ণনায় দাহহাক অল্প কথায় বলেন: সে মরে না যে বিশ্রাম পাবে। তাবারী, বাগাভী আর মুয়াসসারও কথাটাকে এভাবেই বিশ্রামের সঙ্গে জোড়েন। মুজাহিদ থেকে তাবারী এমন এক প্রাণের ছবিও আনেন, যা বেরিয়ে যাওয়া আর ফিরে আসার মাঝখানে আটকে আছে। সে ছবির কথা ২০:৭৪ আয়াতের আলোচনায় বিস্তারিত আছে। কুরতুবী আর বাগাভী ছবিটি আনেন ইবন জুরাইজ থেকে। দুজনেই পাশে রাখেন এই কথা: সেখানে সে মরবেও না, বাঁচবেও না, যা আছে ২০:৭৪ ও ৮৭:১৩ আয়াতে।"
          },
          {
            "en": "Could it mean that he does die? Al-Qurtubi reports an unnamed view that ties the words to death's hardships being drawn out over him. From this, he remarks, it would appear that he dies, and he answers: it is not so. His proof is 35:36: it is not decreed for them that they should die, nor is its punishment lightened for them. Ibn Kathir's report from Ibn 'Abbas and as-Sa'di's comment rest on the same verse. Al-Qurtubi closes with the words, and Allah knows best.",
            "bn": "এর মানে কি এই যে সে সত্যিই মরে যায়? কুরতুবী নাম না বলে একটি মত জানান, যা কথাটাকে জোড়ে তার উপর মৃত্যুর কষ্ট দীর্ঘ হওয়ার সঙ্গে। তিনি মন্তব্য করেন, এ থেকে মনে হতে পারে সে মারা যায়। তারপর নিজেই জবাব দেন: ব্যাপারটা তা নয়। তাঁর দলিল ৩৫:৩৬: তাদের জন্য মৃত্যুর ফায়সালা হবে না যে তারা মরে যাবে, আর তাদের আযাবও হালকা করা হবে না। ইবন কাসীরের আনা ইবন আব্বাসের বর্ণনা আর সা'দীর কথাও এই আয়াতের উপরেই দাঁড়িয়ে। কুরতুবী শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahead of Him, Harsher Still",
          "bn": "সামনে আরও কঠিন"
        },
        "p": [
          {
            "en": "Wa min wara'ihi 'adhabun ghaliz. Wara' usually means behind, yet at-Tabari, al-Baghawi and al-Qurtubi all take it here as in front: ahead of him. The reflections on 45:10 and 23:100 weigh the word itself. Ibn Kathir reads the clause by time instead: after this state there is another punishment for him, harsher than what came before it, and the Muyassar likewise speaks of another after this. So the clause sets the punishment either before his face or next in order. Both leave it still to come.",
            "bn": "ওয়া মিন ওয়ারাইহী আযাবুন গালীয। ওয়ারা শব্দের সাধারণ অর্থ পেছন। তবু তাবারী, বাগাভী আর কুরতুবী তিনজনেই এখানে এর অর্থ ধরেন সামনে: তার সামনে আছে। শব্দটি নিয়ে আলোচনা আছে ৪৫:১০ ও ২৩:১০০ আয়াতে। ইবন কাসীর বাক্যটি পড়েন সময়ের হিসাবে: এই অবস্থার পরে তার জন্য আছে আরেক আযাব, আগেরটার চেয়েও কঠিন। মুয়াসসারও এরপর আরেক আযাবের কথা বলে। বাক্যটি তাই আযাবকে রাখে হয় তার চোখের সামনে, নয়তো এর ঠিক পরে। দুই অর্থেই তা এখনো আসা বাকি।"
          },
          {
            "en": "What makes it ghaliz, harsh? Al-Qurtubi says severe, its pains joined together without slackening. Al-Baghawi reports an unnamed view that it means remaining in the Fire for ever. Al-Fudayl ibn 'Iyad, in al-Qurtubi, says: the holding back of breaths. As-Sa'di stops short of any description. It is strong and severe, he writes, and none knows its description or its severity except Allah. That sets a limit for the reader too. What Allah alone knows is not ours to fill in with pictures.",
            "bn": "এ আযাব গালীয, অর্থাৎ কঠিন, কোন দিক থেকে? কুরতুবী বলেন, তা তীব্র, তার যন্ত্রণা একটানা, কোথাও ঢিল পড়ে না। বাগাভী কারও নাম না বলে একটি মত জানান: এর অর্থ চিরকাল জাহান্নামে থাকা। কুরতুবীর আনা বর্ণনায় ফুদাইল ইবন ইয়াদ বলেন: নিঃশ্বাস আটকে রাখা। সা'দী কোনো বর্ণনায় যানই না। তিনি লেখেন, তা শক্ত ও তীব্র, আর তার রূপ ও তীব্রতা আল্লাহ ছাড়া কেউ জানে না। পাঠকের জন্যও এখানে একটা সীমা টানা হয়ে যায়। যা শুধু আল্লাহ জানেন, কল্পনার ছবি দিয়ে তা ভরে দেওয়া আমাদের কাজ নয়।"
          },
          {
            "en": "Ibn Kathir brings his comment to rest on justice. All of this, he says, is a fitting recompense, and he ends with the words of 41:46: your Lord is not unjust to His servants. That sentence keeps the verse from being heard as cruelty without cause. The passage itself bears this out. In 14:10 the peoples are called to forgiveness and offered time, in 14:12 the messengers meet harm with patience, and only afterwards does 14:15 bring the decision.",
            "bn": "ইবন কাসীর তাঁর আলোচনা থামান ইনসাফের কথায়। তিনি বলেন, এ সবই উপযুক্ত প্রতিফল। আর শেষ করেন ৪১:৪৬ আয়াতের কথা দিয়ে: আপনার রব বান্দাদের উপর জুলুম করেন না। এই বাক্যের পর আয়াতটিকে অকারণ নিষ্ঠুরতা বলে শোনার উপায় থাকে না। আগের আয়াতগুলোও সে কথাই বলে। ১৪:১০ আয়াতে জাতিগুলোকে মাগফিরাতের দিকে ডাকা হয়, সময় দেওয়া হয়। ১৪:১২ আয়াতে রসূলগণ কষ্টের জবাব দেন ধৈর্য দিয়ে। ১৪:১৫ আয়াতে ফায়সালা আসে তারও পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge, While There Is Time",
          "bn": "সময় থাকতে আশ্রয় চাওয়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of the person it describes, and it licenses nothing against any living person or community. No one may threaten another with these words, take pleasure in anyone's suffering, or name a neighbour, a ruler or a people as the figure in this verse. No one may treat a human being harshly as though carrying it out. Judgment is Allah's alone, and He alone knows how each life will close. Nor is this a verse for frightening children or people already in distress.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যার বর্ণনা দেয়, তার পরিণতিরই বর্ণনা দেয়। বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। এ কথা দিয়ে কেউ কাউকে হুমকি দিতে পারে না, কারও কষ্টে আনন্দ পেতে পারে না। প্রতিবেশী, শাসক বা কোনো জাতিকে এ আয়াতের মানুষ বলে চিহ্নিত করতেও পারে না। আয়াত কার্যকর করার নামে কারও সঙ্গে কঠোর আচরণও করা যায় না। বিচার শুধু আল্লাহর, আর কার জীবন কীভাবে শেষ হবে তা শুধু তিনিই জানেন। শিশুদের বা আগে থেকেই কষ্টে থাকা মানুষকে ভয় দেখানোর আয়াতও এটি নয়।"
          },
          {
            "en": "What it asks for is a turning of one's own. The promise in 14:14 is for whoever fears standing before Allah and fears His warning, so the fear this verse wakes is meant to lead somewhere. In 14:10 the messengers had already said where: Allah calls people so that He may forgive them their sins, and He gives them time. A little further on, 14:23 shows another arrival, gardens and a greeting of peace. Until death comes, pride can be laid down and a wrong can be put right.",
            "bn": "আয়াতটি চায়, মানুষ নিজে ফিরে আসুক। ১৪:১৪ আয়াতের ওয়াদা তার জন্য, যে আল্লাহর সামনে দাঁড়ানোকে ভয় করে আর তাঁর সতর্কবাণীকে ভয় করে। তাই এ আয়াত যে ভয় জাগায়, তার একটা গন্তব্য আছে। গন্তব্যটা রসূলগণ আগেই বলে দিয়েছিলেন ১৪:১০ আয়াতে: আল্লাহ মানুষকে ডাকেন তাদের গুনাহ মাফ করে দেওয়ার জন্য, আর তাদের সময় দেন। একটু পরে ১৪:২৩ আয়াতে দেখা যায় আরেক রকম পৌঁছানো: জান্নাত আর সালামের সম্ভাষণ। মৃত্যু আসার আগ পর্যন্ত অহংকার নামিয়ে রাখা যায়, অন্যায় শুধরে নেওয়া যায়।"
          },
          {
            "en": "In the middle of his comment Ibn Kathir stops to seek refuge with Allah from all this, and that is the simplest part of it to copy. There is no need to imagine the drink in order to ask for safety from it. It is enough to say, in any language, O Allah, keep me from the Fire and from the pride that leads to it, and then to mend something today. And when the next mouthful of water goes down easily, al-hamdu lillah is a good answer to this verse.",
            "bn": "আলোচনার মাঝখানে ইবন কাসীর একবার থেমে এ সবকিছু থেকে আল্লাহর কাছে আশ্রয় চান। তাঁর আলোচনার এই অংশটুকু অনুসরণ করাই সবচেয়ে সহজ। নিরাপত্তা চাইতে গেলে পানীয়টার ছবি মনে আঁকতে হয় না। যেকোনো ভাষায় এটুকু বলাই যথেষ্ট: হে আল্লাহ, আমাকে জাহান্নাম থেকে বাঁচাও, আর যে অহংকার সেদিকে নিয়ে যায় তা থেকেও বাঁচাও। তারপর আজই কোনো একটা ভুল শুধরে নেওয়া। আর এরপর যখন এক ঢোক পানি সহজে গলা দিয়ে নেমে যাবে, তখন আলহামদুলিল্লাহ বলাটাই এ আয়াতের সুন্দর জবাব।"
          }
        ]
      }
    ]
  },
  "14:18": {
    "sections": [
      {
        "h": {
          "en": "After the Obstinate Tyrant",
          "bn": "উদ্ধত জালিমের পরের ছবি"
        },
        "p": [
          {
            "en": "The verse arrives straight after a hard scene. In 14:15 a decision was sought, and every obstinate tyrant was disappointed; 14:16 and 14:17 describe the Hell that lies before him, the purulent drink he gulps and can hardly swallow, and the death that comes at him from every side while he does not die. Al-Qurtubi ties 14:18 back to that disappointment in 14:15 and gives its sense in a phrase: their deeds are nullified, not accepted. The punishment has been shown; now the verse turns to what they had brought with them.",
            "bn": "আয়াতটি আসে এক কঠিন দৃশ্যের ঠিক পরে। ১৪:১৫ আয়াতে ফায়সালা চাওয়া হলো, আর প্রত্যেক উদ্ধত জালিম ব্যর্থ হলো। ১৪:১৬ ও ১৪:১৭ আয়াত তার সামনের জাহান্নামের কথা বলে। সেখানে তাকে পুঁজমেশানো পানি পান করানো হবে, সে ঢোক গিলবে কিন্তু গলা দিয়ে নামাতে পারবে না। চারদিক থেকে মৃত্যু আসবে, অথচ সে মরবে না। কুরতুবী ১৪:১৮ আয়াতকে ১৪:১৫ আয়াতের সেই ব্যর্থতার সঙ্গে জুড়ে দেন, আর অর্থটা বলেন এক কথায়: তাদের আমল বাতিল, কবুল হয়নি। শাস্তির ছবি দেখানো শেষ। এবার আয়াত তাকায় তারা সঙ্গে করে কী এনেছিল তার দিকে।"
          },
          {
            "en": "Mathalu alladhina kafaru bi-rabbihim a'maluhum ka-ramadin: the likeness of those who disbelieve in their Lord, their deeds are like ash. Al-Qurtubi defines ramad as what is left after a thing has burned. As-Sa'di calls it the finest and lightest of things. The wind grows violent upon it, ishtaddat bihi ar-rih, on a stormy day, and in the Muyassar's words leaves no trace of it behind. Ibn Jurayj, in a report at-Tabari records, gives the plainest gloss of all: the wind carried it away on a stormy day.",
            "bn": "মাসালুল্লাযীনা কাফারু বিরব্বিহিম আ'মালুহুম কারামাদ: যারা নিজেদের প্রতিপালককে অস্বীকার করে, তাদের দৃষ্টান্ত হলো, তাদের আমল ছাইয়ের মতো। কুরতুবী রামাদের সংজ্ঞা দেন এভাবে: কোনো কিছু পুড়ে যাওয়ার পর যা অবশিষ্ট থাকে। সা'দী বলেন, ছাই সবচেয়ে মিহি আর সবচেয়ে হালকা জিনিস। ঝড়ের দিনে বাতাস তার উপর প্রচণ্ড হয়ে ওঠে। মুয়াসসারের ভাষায়, বাতাস তার কোনো চিহ্নই রেখে যায় না। তাবারীর উদ্ধৃত এক বর্ণনায় ইবন জুরাইজ সবচেয়ে সরল ব্যাখ্যাটি দেন: ঝড়ের দিনে বাতাস তা উড়িয়ে নিয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Likeness of the Deeds",
          "bn": "দৃষ্টান্তটা আসলে আমলের"
        },
        "p": [
          {
            "en": "A small puzzle of grammar sits at the opening. The sentence begins with the likeness of the people and then names their deeds, so what exactly is being compared? At-Tabari reports two answers from the grammarians. Some in Basra read it as though Allah had said: among what We relate to you is the likeness of those who disbelieved, and then the explanation follows. Some in Kufa held that the likeness belongs to the deeds, but the Arabs put the persons first, as better known, and then give the report about them.",
            "bn": "শুরুতেই ব্যাকরণের ছোট্ট একটা ধাঁধা আছে। বাক্য শুরু হয় মানুষগুলোর দৃষ্টান্ত দিয়ে, তারপর আসে তাদের আমলের কথা। তাহলে তুলনাটা ঠিক কিসের সঙ্গে? তাবারী ব্যাকরণবিদদের দুটি জবাব উল্লেখ করেন। বসরার কেউ কেউ অর্থ করেছেন এভাবে, যেন আল্লাহ বলছেন: তোমাদের কাছে আমি যা বর্ণনা করি, তার মধ্যে আছে কাফিরদের দৃষ্টান্ত। তারপর আসে তার ব্যাখ্যা। কুফার কেউ কেউ বলেছেন, দৃষ্টান্তটা আসলে আমলের। কিন্তু আরবরা ব্যক্তির নাম আগে আনে, কারণ সেটাই বেশি পরিচিত, তারপর তার সম্পর্কে খবরটা দেয়।"
          },
          {
            "en": "Al-Qurtubi gathers the same discussion with names attached. Sibawayh makes mathal a subject whose predicate is understood, something like: in what is recited to you is the likeness of those who disbelieved; then a fresh sentence begins, their deeds are like ash. Al-Farra' is reported both as treating the word likeness as redundant and as reading an elided word: the likeness of the deeds of those who disbelieved. Al-Baghawi, and the Kufan view at-Tabari reports, point to 39:60 for the same shape, where those who lied against Allah come first and their blackened faces follow.",
            "bn": "কুরতুবী একই আলোচনা আনেন নাম ধরে ধরে। সিবাওয়াইহের মতে মাসাল এখানে উদ্দেশ্য, আর তার বিধেয় উহ্য। অর্থটা অনেকটা এমন: তোমাদের কাছে যা তিলাওয়াত করা হয়, তাতে আছে কাফিরদের দৃষ্টান্ত। তারপর নতুন বাক্য শুরু হয়: তাদের আমল ছাইয়ের মতো। ফাররা থেকে দুটি কথাই বর্ণিত। এক, দৃষ্টান্ত শব্দটি এখানে অতিরিক্ত। দুই, মাঝখানে একটি শব্দ উহ্য আছে, অর্থাৎ কাফিরদের আমলের দৃষ্টান্ত। বাগাভী, আর তাবারীর উল্লেখ করা কুফার মতটি, একই গঠনের নজির দেখান ৩৯:৬০ আয়াতে। সেখানে আল্লাহর উপর মিথ্যা আরোপকারীদের কথা আসে আগে, তাদের কালো হয়ে যাওয়া চেহারার কথা আসে পরে।"
          },
          {
            "en": "The commentators also pause at fi yawmin 'asif, on a stormy day, since storming belongs to wind and not to days. At-Tabari and al-Baghawi answer that a day can carry the quality of what happens in it, as one says a hot day or a cold day. A second view, which both also give, reads it as a day stormy of wind, the word wind dropped because it has just been mentioned. At-Tabari and al-Qurtubi add a third: that the word describes the wind itself and only took its case ending from the day beside it.",
            "bn": "ফী ইয়াওমিন আসিফ, অর্থাৎ ঝড়ের দিনে, এ কথাটিতেও তাফসীরকারেরা থামেন। কারণ ঝড় তো বাতাসের গুণ, দিনের নয়। তাবারী ও বাগাভীর জবাব: দিনের ভেতরে যা ঘটে, দিনকেও সেই গুণে ডাকা যায়। যেমন আমরা বলি গরমের দিন, শীতের দিন। দ্বিতীয় যে মতটি দুজনেই উল্লেখ করেন, তা হলো এর অর্থ ঝোড়ো বাতাসের দিন। বাতাস শব্দটা একটু আগেই এসেছে বলে এখানে বাদ পড়েছে। তাবারী ও কুরতুবী এর সঙ্গে তৃতীয় একটি মত যোগ করেন: শব্দটি আসলে বাতাসেরই বিশেষণ, শুধু পাশের দিন শব্দটির সঙ্গে মিল রেখে তার বিভক্তি নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Done in Whose Name",
          "bn": "কার নামে করা আমল"
        },
        "p": [
          {
            "en": "Which deeds are these? The Muyassar answers with examples: the deeds of the disbelievers in this world, such as birr, good-doing, and keeping the ties of kinship. Those are works people admire, and the verse says the wind takes them. Al-Qurtubi speaks the same way: what they cannot lay hold of in the Hereafter is the reward of the birr they did in the world, because kufr has rendered it void. On this reading the ash is not wickedness that vanishes. It is work that looked good, and found nothing beneath it on the day of need.",
            "bn": "এগুলো কোন আমল? মুয়াসসার উদাহরণ দিয়ে জবাব দেয়: দুনিয়াতে কাফিরদের করা কাজ, যেমন সৎকর্ম আর আত্মীয়তার সম্পর্ক রক্ষা। এ ধরনের কাজের প্রশংসা মানুষ করে, অথচ আয়াত বলছে বাতাস এগুলোকেই উড়িয়ে নেয়। কুরতুবীর কথাও একই রকম। আখিরাতে তারা যা হাতে পাবে না, তা হলো দুনিয়াতে করা সৎকর্মের সওয়াব, কারণ কুফর তা বাতিল করে দিয়েছে। এই ব্যাখ্যায় ছাই মানে মন্দ কাজ মুছে যাওয়া নয়। ছাই হলো সেই কাজ, যা দেখতে ভালো ছিল, কিন্তু দরকারের দিনে নিচে কোনো ভিত পায়নি।"
          },
          {
            "en": "At-Tabari puts the reason inside the deed. These are works they did in the world while claiming that by them they sought Allah; on the Day of Resurrection they find nothing of them that benefits them with Allah, because they did not do them for Allah purely, khalisan, but associated idols and images with Him in them. Al-Baghawi gives the same cause: they draw no benefit from their deeds because they associated others with Allah in them. Ibn Kathir names the people as those who worshipped others with Allah and belied His messengers, building their deeds on no sound foundation.",
            "bn": "তাবারী কারণটা খুঁজে পান আমলের ভেতরেই। দুনিয়াতে তারা এসব কাজ করত আর দাবি করত, এর মাধ্যমে তারা আল্লাহকেই চায়। কিন্তু কিয়ামতের দিন আল্লাহর কাছে কাজে লাগার মতো কিছুই তারা এর মধ্যে পাবে না। কারণ কাজগুলো তারা খালিস আল্লাহর জন্য করেনি, বরং তাতে মূর্তি আর প্রতিমাকে শরীক করেছিল। বাগাভীও একই কারণ বলেন: আমলে তারা আল্লাহর সঙ্গে অন্যকে শরীক করেছিল, তাই সেগুলো তাদের কোনো উপকারে আসবে না। ইবন কাসীর এদের পরিচয় দেন এভাবে: যারা আল্লাহর সঙ্গে অন্যের ইবাদত করেছে, তাঁর রসূলদের মিথ্যা বলেছে, আর নিজেদের আমল গড়েছে সঠিক কোনো ভিত ছাড়াই।"
          },
          {
            "en": "As-Sa'di leaves the question between two readings. The deeds may be those they did for Allah, which go and dissolve like ash, since they rest on disbelief and denial. Or they may be the works they did to plot against the truth: they strive and toil at it, but their scheming returns upon themselves, and they will not harm Allah, His messengers, His forces or the truth with them in the least. He introduces each with the word either and does not choose between them, and neither is chosen here.",
            "bn": "সা'দী প্রশ্নটা দুটি ব্যাখ্যার মাঝে খোলা রাখেন। হতে পারে এগুলো সেই আমল, যা তারা আল্লাহর জন্য করেছিল। কুফর আর মিথ্যারোপের উপর দাঁড়ানো বলে সেগুলো ছাইয়ের মতো মিলিয়ে যায়। আবার হতে পারে এগুলো সেই কাজ, যা তারা সত্যের বিরুদ্ধে চক্রান্ত করতে করেছিল। এর পেছনে তারা খাটে, পরিশ্রম করে, কিন্তু চক্রান্ত ফিরে আসে তাদের নিজেদের উপরই। আল্লাহ, তাঁর রসূলগণ, তাঁর বাহিনী আর তাঁদের সঙ্গে থাকা সত্যের তারা বিন্দুমাত্র ক্ষতি করতে পারবে না। দুটি মতই তিনি 'হয়তো' বলে আনেন, কোনোটিকে বেছে নেন না। এখানেও কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lost at the Hour of Need",
          "bn": "প্রয়োজনের মুহূর্তেই হারানো"
        },
        "p": [
          {
            "en": "Ibn Kathir places the scene on the Day of Resurrection, when they ask Allah for the reward of these deeds. They used to reckon they stood on something, he says, and they find nothing, and gain no more than is gained from ash when a storm wind blows hard on it. His sharpest phrase comes twice: they lost them when they were most in need of them. The loss does not fall when the deed is done. It falls at the reckoning, the very moment the deed was meant to serve.",
            "bn": "ইবন কাসীর দৃশ্যটি রাখেন কিয়ামতের দিনে, যখন তারা এসব আমলের প্রতিদান আল্লাহর কাছে চাইবে। তিনি বলেন, তারা ভাবত তারা কোনো কিছুর উপর আছে। কিন্তু তারা কিছুই পাবে না। ঝোড়ো বাতাস জোরে বয়ে গেলে ছাই থেকে যতটুকু হাতে থাকে, তার বেশি কিছু তাদের জুটবে না। তাঁর সবচেয়ে তীক্ষ্ণ কথাটি তিনি দুবার বলেন: যখন তাদের সবচেয়ে বেশি দরকার ছিল, ঠিক তখনই তারা তা হারাল। ক্ষতিটা কাজ করার সময় ঘটে না। ঘটে হিসাবের দিনে, যে মুহূর্তের জন্যই কাজটা করার কথা ছিল।"
          },
          {
            "en": "At-Tabari records a report from Ibn 'Abbas (RA) along the same line: those who disbelieved in their Lord and worshipped another, their deeds on the Day of Resurrection are like ash in a storm, and they have no power over anything of their deeds to benefit them, just as ash cannot be held once it is let loose on a stormy day. At-Tabari's own wording names the benefit they had hoped for: something that would save them from His punishment. The wind does not only scatter; it scatters exactly what was meant to shelter them.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ) থেকে একই ধারার একটি বর্ণনা উদ্ধৃত করেন। যারা নিজেদের প্রতিপালককে অস্বীকার করেছে আর অন্যের ইবাদত করেছে, কিয়ামতের দিন তাদের আমল ঝড়ের মুখে ছাইয়ের মতো। নিজেদের আমলের কোনো কিছুই তারা কাজে লাগাতে পারবে না, ঠিক যেমন ঝড়ের দিনে ছেড়ে দেওয়া ছাই আর ধরে রাখা যায় না। তাবারী নিজের ভাষায় বলে দেন তারা কোন উপকার আশা করেছিল: এমন কিছু, যা তাদের আল্লাহর শাস্তি থেকে বাঁচাবে। বাতাস শুধু ছড়িয়েই দেয় না। যা তাদের আশ্রয় হওয়ার কথা ছিল, ঠিক সেটাকেই ছড়িয়ে দেয়।"
          },
          {
            "en": "La yaqdiruna mimma kasabu 'ala shay': they have no power over anything of what they earned. Al-Baghawi splits the clause between two worlds: what they earned in this world, anything at all in the Hereafter. Al-Qurtubi says the same of the reward of the birr they did. Ibn Kathir lets the picture carry it: they can no more hold on to their deeds than one could gather that ash on that day. As-Sa'di presses it down to the smallest measure, adding: not even the weight of a speck of it.",
            "bn": "লা ইয়াকদিরূনা মিম্মা কাসাবূ আলা শাইয়: যা তারা উপার্জন করেছে, তার কোনো কিছুর উপরই তাদের ক্ষমতা নেই। বাগাভী বাক্যটিকে দুই জগতে ভাগ করেন। উপার্জন দুনিয়ার, আর আখিরাতে তার কিছুই হাতে নেই। কুরতুবীও একই কথা বলেন, তাদের করা সৎকর্মের সওয়াব সম্পর্কে। ইবন কাসীর কাজটা ছেড়ে দেন ছবিটির উপরেই: সেদিন সেই ছাই কুড়িয়ে জড়ো করা যতটা অসম্ভব, নিজেদের আমল ধরে রাখাও তাদের পক্ষে ততটাই অসম্ভব। সা'দী কথাটাকে নামিয়ে আনেন সবচেয়ে ছোট মাপে। তিনি যোগ করেন: এক কণা পরিমাণও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust, Frost and a Bare Rock",
          "bn": "ধুলো, তুষার আর খালি পাথর"
        },
        "p": [
          {
            "en": "Ibn Kathir sets three other verses beside it. In 25:23 Allah turns to whatever deeds they did and makes them scattered dust. In 3:117 what they spend in this worldly life is like a wind of bitter frost that strikes the harvest of a people who wronged themselves and destroys it. And in 2:264 the believers are told not to void their charity by reminders and hurt, like a man who spends to be seen and does not believe in Allah and the Last Day: his likeness is a smooth rock with dust on it, left bare by a downpour.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও তিনটি আয়াত রাখেন। ২৫:২৩ আয়াতে আল্লাহ তাদের করা আমলের দিকে এগিয়ে যান এবং সেগুলোকে বিক্ষিপ্ত ধূলিকণা বানিয়ে দেন। ৩:১১৭ আয়াতে দুনিয়ার জীবনে তারা যা খরচ করে, তার দৃষ্টান্ত তীব্র শীতল বাতাস। নিজেদের উপর জুলুমকারী এক সম্প্রদায়ের ফসলে সে বাতাস আঘাত হানে আর তা ধ্বংস করে দেয়। আর ২:২৬৪ আয়াতে মুমিনদের নিষেধ করা হয়েছে, খোঁটা আর কষ্ট দিয়ে তারা যেন নিজেদের দান নষ্ট না করে, সেই লোকের মতো, যে লোক দেখানোর জন্য খরচ করে, আর আল্লাহ ও আখিরাতে বিশ্বাস রাখে না। তার দৃষ্টান্ত মসৃণ পাথর, যার উপর কিছু মাটি জমে ছিল। প্রবল বৃষ্টি এসে তা ধুয়ে পাথরটাকে খালি করে দেয়।"
          },
          {
            "en": "The last of these shares this verse's very words. 2:264 closes with la yaqdiruna 'ala shay'in mimma kasabu, they have no power over anything they earned, the same clause found here with its parts in another order. Yet 2:264 is spoken to those who believe, as a warning about their own charity. The Qur'an gives one more picture at 24:39, which none of the commentaries here cites: the deeds of those who disbelieve are like a mirage on a plain, taken for water by the thirsty until he reaches it and finds nothing, but finds Allah there.",
            "bn": "শেষ আয়াতটিতে এ আয়াতের হুবহু শব্দই আছে। ২:২৬৪ আয়াত শেষ হয় লা ইয়াকদিরূনা আলা শাইয়িম মিম্মা কাসাবূ দিয়ে: যা তারা উপার্জন করেছে, তার কোনো কিছুর উপর তাদের ক্ষমতা নেই। এখানেও একই বাক্য, শুধু অংশগুলোর ক্রম আলাদা। অথচ ২:২৬৪ আয়াতের সম্বোধন মুমিনদের প্রতি, তাদের নিজেদের দান নিয়ে সতর্ক করতে। কুরআন আরেকটি ছবি দেয় ২৪:৩৯ আয়াতে, যদিও এখানকার কোনো তাফসীর তা উল্লেখ করেনি। কাফিরদের আমল সমতল প্রান্তরের মরীচিকার মতো। পিপাসার্ত লোক তাকে পানি ভাবে। কাছে গিয়ে দেখে সেখানে কিছুই নেই, বরং সেখানে সে আল্লাহকে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question About Ibn Jud'an",
          "bn": "ইবন জুদআনকে নিয়ে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A narration in Sahih Muslim, not tied to this verse, touches the very examples the Muyassar gives. In the published English it reads in full: 'A'isha reported: I said: Messenger of Allah, the son of Jud'an established ties of relationship, fed the poor. Would that be of any avail to him? He said: It would be of no avail to him as he did not ever say: O my Lord, pardon my sins on the Day of Resurrection. Muslim records it in his Sahih (214).",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। সহীহ মুসলিমে একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, তবে মুয়াসসারের দেওয়া উদাহরণগুলোই তাতে আছে। আয়েশা (রাঃ) বলেন: আমি বললাম, হে আল্লাহর রসূল, ইবন জুদআন জাহিলিয়াতের যুগে আত্মীয়তার সম্পর্ক রক্ষা করত আর মিসকিনকে খাওয়াত। এটা কি তার উপকারে আসবে? তিনি বললেন: 'এটা তার উপকারে আসবে না। সে কোনো দিন একবারও বলেনি: হে আমার রব, বিচারের দিনে আমার গুনাহ মাফ করে দিয়ো।' (আমাদের অনুবাদ) মুসলিম তাঁর সহীহ গ্রন্থে এটি বর্ণনা করেছেন (২১৪)।"
          },
          {
            "en": "The answer does not count the deeds or weigh them. It names what was missing beneath them: a single day of turning to his Lord, asking forgiveness with the Day of Recompense in view. That is the same ground the commentators describe, deeds done without faith in the One who rewards them. The narration records a question and the Prophet's ﷺ answer about one man, and this article adds nothing to it. It stands here only for what it shows about the foundation a deed needs.",
            "bn": "জবাবে আমলগুলো গোনা হয়নি, মাপাও হয়নি। জবাবে বলা হয়েছে তার নিচে কী অনুপস্থিত ছিল: এমন একটি দিন, যেদিন সে বিচারের দিনের কথা মনে রেখে নিজের রবের দিকে ফিরে মাফ চেয়েছে। তাফসীরকারেরা যে ভিতের কথা বলেন, এটাও সেই ভিত। প্রতিদান যিনি দেবেন, তাঁর প্রতি ঈমান ছাড়া করা আমল। বর্ণনাটিতে আছে এক ব্যক্তিকে নিয়ে একটি প্রশ্ন আর নবী ﷺ-এর জবাব। এ লেখা তার সঙ্গে কিছুই যোগ করে না। হাদীসটি এখানে আনা হয়েছে শুধু এটুকু দেখাতে যে আমলের কেমন ভিত দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Far to Retrace",
          "bn": "ফেরার পথ যেখানে নেই"
        },
        "p": [
          {
            "en": "Dhalika huwa ad-dalalu al-ba'id: that is the far straying. At-Tabari applies it to the deeds themselves: works done in the world with partners set beside Allah, done without guidance or straightness, on a swerving far from guidance. Ibn Kathir reads it of their effort and work, which had no foundation and no uprightness, so that they lost their reward when they needed it most. The Muyassar reads it as straying far from the straight path. Each names the distance between the deed and the ground it should have stood on.",
            "bn": "যালিকা হুয়াদ দালালুল বাঈদ: এটাই সুদূর পথভ্রষ্টতা। তাবারী কথাটা প্রয়োগ করেন আমলের উপরেই। দুনিয়াতে আল্লাহর সঙ্গে শরীক দাঁড় করিয়ে যে কাজ করা হয়েছে, তা হিদায়াত আর সোজা পথ ছাড়াই করা, হিদায়াত থেকে অনেক দূরে সরে গিয়ে। ইবন কাসীরের মতে এটা তাদের চেষ্টা আর কাজের কথা, যার কোনো ভিত ছিল না, সোজা পথও ছিল না। তাই যখন সবচেয়ে দরকার, তখনই তারা প্রতিদান হারাল। মুয়াসসারের ব্যাখ্যা: সরল পথ থেকে বহু দূরে সরে যাওয়া। প্রত্যেকে মাপছেন আমল আর তার যেখানে দাঁড়ানোর কথা ছিল, সেই মাটির মাঝের দূরত্ব।"
          },
          {
            "en": "Al-Qurtubi gives the word far its reason. Ad-dalal al-ba'id, he says, is the great loss, and it is called far because the chance of making it good is lost with death. A traveller who strays a little can turn back; this straying has passed the point of turning. As-Sa'di ties the phrase to the same outcome: their striving came to nothing and their work dissolved. The distance in the verse, then, is measured in time as much as in road, and the time that still remains is the life being lived.",
            "bn": "দূর শব্দটির কারণ বলেন কুরতুবী। তাঁর মতে আদ-দালালুল বাঈদ মানে বিরাট ক্ষতি। একে দূর বলা হয়েছে, কারণ মৃত্যুর সঙ্গে সঙ্গে তা পুষিয়ে নেওয়ার সুযোগ শেষ হয়ে যায়। অল্প পথ ভুল করা মুসাফির ফিরে আসতে পারে। এই পথভ্রষ্টতা ফেরার সীমা পেরিয়ে গেছে। সা'দীও কথাটাকে একই পরিণতির সঙ্গে জোড়েন: তাদের চেষ্টা বৃথা গেল, তাদের আমল মিলিয়ে গেল। তাহলে আয়াতের এই দূরত্ব শুধু পথের নয়, সময়েরও। আর যে সময়টুকু এখনো হাতে আছে, তা হলো চলমান এই জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence to Void Others",
          "bn": "অন্যের আমল বাতিল ঘোষণার অধিকার নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse strikes a likeness for the deeds of those who disbelieve in their Lord, as the text describes them, and leaves their reckoning with Allah. It licenses nothing against any living person or community. No living person's deeds may be declared void on the strength of this verse: not a neighbour's charity, not a relative's kindness, not the work of a stranger whose heart no one can see. Only Allah knows what a deed rests on and how a life will end.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যারা নিজেদের রবকে অস্বীকার করে, তাদের আমলের একটি দৃষ্টান্ত দেয়, ঠিক যেভাবে আয়াত তা বর্ণনা করেছে। তাদের হিসাব থাকে আল্লাহর হাতে। বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এ আয়াতের জোরে বেঁচে থাকা কারও আমলকে বাতিল ঘোষণা করা যায় না। প্রতিবেশীর দান নয়, আত্মীয়ের সদাচরণ নয়, এমন কোনো অচেনা মানুষের কাজও নয়, যার অন্তর কেউ দেখতে পায় না। কোন আমল কিসের উপর দাঁড়িয়ে, আর কার জীবন কীভাবে শেষ হবে, তা শুধু আল্লাহ জানেন।"
          },
          {
            "en": "The mirror points inward, and 2:264 has already shown that it can, since it carries this verse's clause to believers. Ibn Kathir's phrase about deeds built on no sound foundation is a question anyone can put to his own work, and at-Tabari's word khalisan, purely for Allah, names what that foundation is. A few verses on, at 14:24, the surah sets a firmly rooted tree beside these ashes. Before a deed, ask whom it is for; after it, make the plea the hadith names: my Lord, forgive me my sin on the Day of Recompense.",
            "bn": "আয়নাটা ঘুরে আসে নিজের দিকে। ২:২৬৪ আয়াত আগেই দেখিয়েছে তা হতে পারে, কারণ এ আয়াতের বাক্যটিই সেখানে মুমিনদের উদ্দেশে বলা। সঠিক ভিত ছাড়া গড়া আমল নিয়ে ইবন কাসীরের কথাটি যে কেউ নিজের কাজের দিকে তাকিয়ে নিজেকে জিজ্ঞেস করতে পারে। আর তাবারীর শব্দ খালিসান, অর্থাৎ শুধু আল্লাহর জন্য, বলে দেয় সেই ভিতটা কী। কয়েক আয়াত পরে, ১৪:২৪ আয়াতে, সূরাটি এই ছাইয়ের পাশে রাখে গভীর শিকড়ের এক গাছ। কাজের আগে নিজেকে জিজ্ঞেস করুন, এটা কার জন্য। কাজের পরে সেই দোয়াটি করুন, যার কথা হাদীসে আছে: হে আমার রব, বিচারের দিনে আমার গুনাহ মাফ করে দিয়ো।"
          }
        ]
      }
    ]
  },
  "14:19": {
    "sections": [
      {
        "h": {
          "en": "After the Ash, Before the Plain",
          "bn": "ছাইয়ের পরে, ময়দানের আগে"
        },
        "p": [
          {
            "en": "A-lam tara anna Allaha khalaqa s-samawati wa-l-arda bi-l-haqq: have you not seen that Allah created the heavens and the earth in truth? In yasha' yudhhibkum wa-ya'ti bi-khalqin jadid: if He wills, He can do away with you and bring a new creation. It stands between the likeness in 14:18, where the deeds of those who disbelieve in their Lord are compared to ash in a storm, and the scene of 14:21, where all come out before Allah together.",
            "bn": "আলাম তারা আন্নাল্লাহা খালাকাস সামাওয়াতি ওয়াল আরদা বিল হাক্ক: তুমি কি দেখোনি যে আল্লাহ আসমানসমূহ ও যমীন হক সহকারে সৃষ্টি করেছেন? ইন ইয়াশা' ইউযহিবকুম ওয়া ইয়া'তি বিখালকিন জাদীদ: তিনি চাইলে তোমাদের সরিয়ে দিতে পারেন এবং নতুন এক সৃষ্টি নিয়ে আসতে পারেন। এর আগে ১৪:১৮ আয়াত, যেখানে রবকে অস্বীকারকারীদের আমলকে ঝড়ের দিনের ছাইয়ের সঙ্গে তুলনা করা হয়েছে। এর পরে ১৪:২১ আয়াত, যেখানে সবাই একসঙ্গে আল্লাহর সামনে বেরিয়ে আসবে।"
          },
          {
            "en": "Between the two, the voice turns from story to argument. The narrative of messengers and their peoples, closed by the likeness of the ash, gives way to a question about the sky and the ground, and the question ends in a warning addressed to the listener. A short verse follows, 14:20, which says only that this is not hard for Allah; this article points to it and leaves it there. The verse opens with a singular you, tara, and closes with a plural you, yudhhibkum, and the commentators differ over whom the first one addresses.",
            "bn": "এ দুইয়ের মাঝখানে বক্তব্যের ধরন বদলে যায়। রসূল আর তাঁদের কওমের কাহিনি ছাইয়ের দৃষ্টান্তে এসে থামে, তারপর আসে আকাশ আর যমীন নিয়ে একটি প্রশ্ন। প্রশ্নটির শেষে শ্রোতার উদ্দেশে একটি সতর্কবাণী। এরপর ছোট্ট আয়াত ১৪:২০ শুধু এটুকু বলে যে এ কাজ আল্লাহর জন্য কঠিন নয়। এ লেখা সেদিকে ইশারা করেই থেমে যাবে। আয়াতের শুরুতে 'তুমি' একবচন: তারা। শেষে 'তোমরা' বহুবচন: ইউযহিবকুম। প্রথম 'তুমি' কাকে উদ্দেশ করে বলা, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question of Knowing",
          "bn": "জানার প্রশ্ন"
        },
        "p": [
          {
            "en": "Nobody watched the heavens being made, so what kind of seeing is asked for? At-Tabari answers in his first lines: have you not seen, O Muhammad, with the eye of your heart, so that you know that Allah brought the heavens and the earth into being. Al-Qurtubi says the same in other words: the seeing here is the seeing of the heart, because the meaning is, has your knowledge not reached it? The question is about knowing, and the sky is the evidence laid open for it.",
            "bn": "আসমান তৈরি হতে কেউ দেখেনি। তাহলে এখানে কোন দেখার কথা? তাবারী শুরুতেই জবাব দেন: হে মুহাম্মাদ, তুমি কি অন্তরের চোখে দেখোনি, যাতে জানতে পারো যে আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন? কুরতুবী একই কথা বলেন অন্যভাবে। তাঁর মতে এখানে দেখা মানে অন্তরের দেখা, কারণ প্রশ্নের অর্থ হল: তোমার জ্ঞান কি সে পর্যন্ত পৌঁছায়নি? তাহলে প্রশ্নটা জানা নিয়ে। আর আকাশ হল সে জানার জন্য খুলে রাখা প্রমাণ।"
          },
          {
            "en": "Who is being asked? At-Tabari reads the singular as spoken by Allah to His Prophet Muhammad ﷺ. The Muyassar renders the question as have you not known, O you who are addressed, and adds in parentheses that what is meant is people in general. Al-Qurtubi, reaching the plural that follows, glosses it as O people. So on at-Tabari's reading the question goes first to the Prophet ﷺ and through him to his hearers; on the Muyassar's it goes to every reader from the start. Both readings are on record, and this article settles neither.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারীর মতে একবচনের এ সম্বোধন আল্লাহর পক্ষ থেকে তাঁর নবী মুহাম্মাদ ﷺ-কে। মুয়াসসার প্রশ্নটির অর্থ করে: হে সম্বোধিত ব্যক্তি, তুমি কি জানো না? আর বন্ধনীতে যোগ করে, উদ্দেশ্য সাধারণভাবে সব মানুষ। পরের বহুবচনে পৌঁছে কুরতুবী তার ব্যাখ্যা দেন: হে মানুষ। তাবারীর পাঠে প্রশ্নটা প্রথমে নবী ﷺ-কে, তাঁর মাধ্যমে শ্রোতাদের। মুয়াসসারের পাঠে শুরু থেকেই প্রত্যেক পাঠককে। দুটো মতই তাফসীরে আছে, আর এ লেখা কোনোটিকে চূড়ান্ত বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Khalaqa, or Khaliqu",
          "bn": "খালাকা, নাকি খালিকু"
        },
        "p": [
          {
            "en": "The verb itself is read in two ways. Al-Qurtubi and al-Baghawi both report that Hamza and al-Kisa'i read khaliqu s-samawati wa-l-ard, the active participle joined to what follows, so that the earth takes the genitive: that Allah is the Creator of the heavens and the earth. Al-Baghawi adds that the other readers read khalaqa, the past tense, with the earth in the accusative: that Allah created the heavens and the earth. Both are recorded readings, and neither commentator ranks one above the other.",
            "bn": "মূল ক্রিয়াটিই দুইভাবে পড়া হয়। কুরতুবী ও বাগাভী দুজনেই জানান, হামযা ও কিসাঈ পড়েছেন 'খালিকুস সামাওয়াতি ওয়াল আরদ্বি'। এখানে কর্তাবাচক বিশেষ্য পরের শব্দের সঙ্গে যুক্ত, তাই আরদ শব্দটি সম্বন্ধপদে। অর্থ দাঁড়ায়: আল্লাহ আসমান ও যমীনের স্রষ্টা। বাগাভী যোগ করেন, বাকি কারীগণ পড়েছেন 'খালাকা', অতীতকালের ক্রিয়া, আর আরদ কর্মপদে। অর্থ: আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন। দুটোই স্বীকৃত কিরাআত। কোনো তাফসীরকারই একটিকে অন্যটির উপরে স্থান দেননি।"
          },
          {
            "en": "Al-Baghawi notes that the same two readers do the same in Surat an-Nur, reading khaliqu kulli dabbatin at 24:45, again as a joined participle, where the others read the past tense. In plain grammar the difference is one of form. Khalaqa reports an act, done and finished; khaliqu describes Allah by the act, as the One whose work the heavens and the earth are. The commentators fetched here build no argument on it, and neither does this article.",
            "bn": "বাগাভী জানান, সূরা নূরেও এ দুই কারী একই কাজ করেছেন। ২৪:৪৫ আয়াতে তাঁরা পড়েছেন 'খালিকু কুল্লি দাব্বাহ', সেখানেও যুক্ত কর্তাবাচক রূপে, আর অন্যরা পড়েছেন অতীতকালে। ব্যাকরণের দিক থেকে পার্থক্যটা রূপের। খালাকা একটি সম্পন্ন কাজের খবর দেয়। খালিকু সেই কাজ দিয়েই আল্লাহর পরিচয় দেয়: আসমান আর যমীন যাঁর সৃষ্টি, তিনি সেই স্রষ্টা। এখানে দেখা তাফসীরগুলো এ পার্থক্যের উপর কোনো যুক্তি দাঁড় করায়নি, এ লেখাও করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bi-l-Haqq: Not Made in Vain",
          "bn": "বিল হাক্ক: অনর্থক নয়"
        },
        "p": [
          {
            "en": "Bi-l-haqq, in truth, is the hinge of the first half, and each commentator turns it a little differently. Al-Baghawi puts it negatively and then positively: He did not create them in vain, batilan; He created them only for a great matter. Al-Qurtubi states the purpose briefly: so that they might serve as evidence of His power. The heavens and the earth, on his reading, are made in a way that points beyond themselves, and whoever looks at them is meant to arrive at their Maker.",
            "bn": "বিল হাক্ক, অর্থাৎ হক সহকারে, আয়াতের প্রথম অর্ধেকের কেন্দ্রবিন্দু। প্রত্যেক তাফসীরকার একে একটু ভিন্ন দিক থেকে খোলেন। বাগাভী আগে না-বাচক, পরে হ্যাঁ-বাচক ভাষায় বলেন: তিনি এ দুটোকে বাতিল, মানে অনর্থক, সৃষ্টি করেননি। সৃষ্টি করেছেন এক মহান বিষয়ের জন্য। কুরতুবী উদ্দেশ্যটা সংক্ষেপে বলেন: যাতে এগুলো দিয়ে তাঁর কুদরতের প্রমাণ নেওয়া যায়। তাঁর ব্যাখ্যায় আসমান-যমীন এমনভাবে গড়া যে নিজেদের ছাড়িয়ে আরও দূরে ইশারা করে। যে এগুলোর দিকে তাকায়, তার পৌঁছানোর কথা এগুলোর স্রষ্টা পর্যন্ত।"
          },
          {
            "en": "The Muyassar widens the purpose. Allah brought the heavens and the earth into being in the right way, the way that shows His wisdom, and did not create them as idle play, 'abathan. He created them so that they would be taken as evidence of His oneness and the completeness of His power, so that people worship Him alone and associate nothing with Him. Here the argument does not stop at power. It runs from the made thing to the Maker, and from the Maker to the worship owed to Him alone.",
            "bn": "মুয়াসসার উদ্দেশ্যটাকে আরও প্রশস্ত করে। আল্লাহ আসমান ও যমীনকে সঠিক রূপে অস্তিত্বে এনেছেন, যে রূপ তাঁর হিকমতের সাক্ষ্য দেয়। এগুলোকে তিনি খেলাচ্ছলে, আবাসান, সৃষ্টি করেননি। করেছেন এজন্য যে এগুলো দিয়ে তাঁর একত্ব আর পরিপূর্ণ কুদরতের প্রমাণ নেওয়া হবে। ফলে মানুষ শুধু তাঁরই ইবাদত করবে, তাঁর সঙ্গে কিছুকে শরীক করবে না। এখানে যুক্তি কুদরতে এসে থামে না। সৃষ্টি থেকে যায় স্রষ্টায়, আর স্রষ্টা থেকে সেই ইবাদতে, যা একমাত্র তাঁরই প্রাপ্য।"
          },
          {
            "en": "As-Sa'di gathers the most into the phrase. The heavens and the earth were created so that creatures would worship Allah and know Him, so that He would command them and forbid them, and so that from them and what they contain they would infer the attributes of perfection that belong to Him. In his account the same sky that proves power also grounds the command: a world made for a purpose is a world in which instructions are given, and in which those instructed will be asked what they did with them.",
            "bn": "সা'দী এ শব্দগুচ্ছে সবচেয়ে বেশি অর্থ জমা করেন। আসমান ও যমীন সৃষ্টি হয়েছে যাতে সৃষ্টিজগৎ আল্লাহর ইবাদত করে আর তাঁকে চেনে। যাতে তিনি তাদের আদেশ দেন, নিষেধ করেন। আর যাতে এ দুটো ও এর ভেতরের সবকিছু থেকে তারা তাঁর পরিপূর্ণ গুণাবলির প্রমাণ নেয়। তাঁর ব্যাখ্যায় যে আকাশ কুদরতের প্রমাণ, সেটাই আবার হুকুমের ভিত্তি। উদ্দেশ্য নিয়ে গড়া দুনিয়ায় নির্দেশ আসে। আর যাদের নির্দেশ দেওয়া হয়, তাদের একদিন জিজ্ঞেস করা হবে সে নির্দেশ নিয়ে তারা কী করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Larger Work Vouches",
          "bn": "বড় সৃষ্টিই সাক্ষী"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the whole verse as an argument about the next life. Allah, he says, is informing us of His power to restore bodies on the Day of Resurrection, by telling us that He created the heavens and the earth, which are greater than the creation of people. Then he lingers over the evidence: the heavens in their height, breadth and immensity, with fixed stars and moving ones; the earth with its level ground and hollows and mountains, its wastes and seas, its trees, plants and animals in all their kinds and colours.",
            "bn": "ইবন কাসীর পুরো আয়াতটিকে আখিরাতের পক্ষে একটি যুক্তি হিসেবে পড়েন। তাঁর ভাষায়, আল্লাহ এখানে কিয়ামতের দিন দেহগুলো ফিরিয়ে আনার ব্যাপারে তাঁর কুদরতের খবর দিচ্ছেন। খবরটা দিচ্ছেন এভাবে যে তিনি আসমান ও যমীন সৃষ্টি করেছেন, আর তা মানুষ সৃষ্টির চেয়ে বড়। এরপর তিনি প্রমাণগুলোর উপর একটু থামেন। আকাশের উচ্চতা, বিস্তার আর বিশালতা, তাতে স্থির তারা আর চলমান তারা। যমীন, তার সমতল আর নিচু ভূমি, পাহাড়, মরু আর সাগর। গাছপালা, উদ্ভিদ আর প্রাণী, নানা জাত আর নানা রঙে।"
          },
          {
            "en": "His point is a question: is not the One able to create all this able to give life again? He supports it with two passages. The first is 46:33, which asks whether they do not see that Allah, who created the heavens and the earth and was not wearied by creating them, is able to give life to the dead. The second is 36:77 to 36:83, the man who forgets his own creation and asks who will revive rotten bones, answered by the One who made them the first time.",
            "bn": "তাঁর বক্তব্য একটি প্রশ্নে: যিনি এসব সৃষ্টি করতে সক্ষম, তিনি কি আবার জীবন দিতে সক্ষম নন? এর সমর্থনে তিনি দুটি অংশ উদ্ধৃত করেন। প্রথমটি ৪৬:৩৩, যেখানে জিজ্ঞেস করা হয়েছে, তারা কি দেখে না যে আল্লাহ আসমান-যমীন সৃষ্টি করেছেন, তাতে ক্লান্ত হননি, তিনি মৃতকে জীবিত করতে সক্ষম? দ্বিতীয়টি ৩৬:৭৭ থেকে ৩৬:৮৩। সেখানে এক মানুষ নিজের সৃষ্টির কথা ভুলে জিজ্ঞেস করে, পচে যাওয়া হাড়কে কে জীবিত করবে? উত্তর আসে: যিনি প্রথমবার এগুলো বানিয়েছেন, তিনিই।"
          },
          {
            "en": "As-Sa'di arrives at the same place from his reading of bi-l-haqq. Among the purposes he lists is that people should know that the One who created the heavens and the earth, for all their size and breadth, is able to bring them back as a new creation, to repay them for their good and their evil, and that His power and will fall short of nothing in this. On both readings the sky is not decoration. It is the greater work that makes the promise of a second creation believable.",
            "bn": "সা'দী বিল হাক্কের ব্যাখ্যা থেকে একই জায়গায় পৌঁছান। যেসব উদ্দেশ্যের কথা তিনি বলেন, তার একটি হল মানুষ যেন জানে: যিনি এত বিশাল আর প্রশস্ত আসমান-যমীন সৃষ্টি করেছেন, তিনি তাদের নতুন সৃষ্টিরূপে ফিরিয়ে আনতে সক্ষম। ফিরিয়ে আনবেন তাদের ভালো আর মন্দের প্রতিদান দিতে। আর এ কাজে তাঁর কুদরত ও ইচ্ছা কোথাও কম পড়ে না। দুজনের ব্যাখ্যাতেই আকাশ নিছক সাজসজ্জা নয়। বড় সৃষ্টিটাই দ্বিতীয়বার সৃষ্টির প্রতিশ্রুতিকে বিশ্বাসযোগ্য করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Partner in the Making",
          "bn": "সৃষ্টিতে কোনো শরীক নেই"
        },
        "p": [
          {
            "en": "At-Tabari ties the second half to a point he draws from the first. Allah, he says, brought the heavens and the earth into being in truth, alone in bringing them into being, without a backer or a helper. Then he joins the halves: He who was alone in creating and originating that, without helper or partner, if He wills to take you away, will take you away and end you, and will bring another creation besides you in your place, renewing their creation. Solitude in the first act is his ground for ease in the second.",
            "bn": "তাবারী আয়াতের প্রথম অর্ধেক থেকে একটি কথা বের করে দ্বিতীয় অর্ধেককে তার সঙ্গে জুড়ে দেন। তাঁর ভাষায়, আল্লাহ আসমান-যমীনকে হক সহকারে অস্তিত্বে এনেছেন। এনেছেন একা, কোনো সহায়ক বা সাহায্যকারী ছাড়া। তারপর তিনি দুই অংশকে জোড়া দেন। যিনি কোনো সাহায্যকারী বা শরীক ছাড়া একাই এসব সৃষ্টি করেছেন, তিনি তোমাদের সরিয়ে দিতে চাইলে সরিয়ে দেবেন, নিঃশেষ করে দেবেন। আর তোমাদের জায়গায় তোমরা ছাড়া অন্য সৃষ্টি এনে নতুন করে গড়বেন। তাবারীর কাছে প্রথম কাজে একক হওয়াটাই দ্বিতীয় কাজ সহজ হওয়ার ভিত্তি।"
          },
          {
            "en": "Al-Qurtubi puts the same balance as a matter of power: He is able to bring to an end just as He was able to bring things into existence. And he draws the practical conclusion at once: so do not disobey Him, for if you disobey Him, He will take you away and bring a new creation. On his reading the clause is not a speculation about cosmic possibilities. It is a warning, said to people who are free to obey or refuse, and it is aimed at the refusal.",
            "bn": "কুরতুবী একই ভারসাম্যকে কুদরতের ভাষায় বলেন: তিনি যেমন সবকিছুকে অস্তিত্বে আনতে সক্ষম ছিলেন, তেমনি নিঃশেষ করতেও সক্ষম। আর সঙ্গে সঙ্গে বাস্তব সিদ্ধান্তটাও টানেন: কাজেই তাঁর নাফরমানি কোরো না। নাফরমানি করলে তিনি তোমাদের সরিয়ে দেবেন, আর নতুন সৃষ্টি নিয়ে আসবেন। তাঁর ব্যাখ্যায় বাক্যটি মহাবিশ্বের সম্ভাবনা নিয়ে কোনো জল্পনা নয়। এ এক সতর্কবাণী, তাদের উদ্দেশে যারা মানতেও পারে, অমান্যও করতে পারে। আর সতর্কবাণীর লক্ষ্য সেই অমান্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaced, or Raised Again",
          "bn": "বদলে দেওয়া, নাকি পুনরুত্থান"
        },
        "p": [
          {
            "en": "What is the new creation? One group of commentators says: another people, better in obedience. Al-Baghawi glosses it as others besides you, more obedient to Allah than you. The Muyassar says: He would bring a people other than you who obey Allah. Al-Qurtubi says better and more obedient than you, and gives a reason: if the newcomers were like the first, there would be no point in the exchange. On this reading the threat is replacement within history, one generation set aside for another.",
            "bn": "নতুন সৃষ্টি বলতে কী বোঝানো হয়েছে? একদল তাফসীরকারের মতে, অন্য এক জাতি, যারা আনুগত্যে উত্তম। বাগাভীর ব্যাখ্যা: তোমরা ছাড়া অন্য লোক, যারা তোমাদের চেয়ে আল্লাহর বেশি অনুগত। মুয়াসসার বলে: তিনি তোমাদের বদলে এমন জাতি আনবেন, যারা আল্লাহর আনুগত্য করে। কুরতুবী বলেন: তোমাদের চেয়ে উত্তম আর অধিক অনুগত। সঙ্গে একটা কারণও দেন: নতুনরা যদি আগেরদের মতোই হয়, তবে বদল করে কোনো লাভ নেই। এ পাঠে হুমকিটা ইতিহাসের ভেতরেই বদলে দেওয়ার, এক প্রজন্ম সরিয়ে আরেক প্রজন্ম আনার।"
          },
          {
            "en": "As-Sa'di keeps that meaning and sets a second one beside it. It may mean, he says, that if He wills He removes you and brings a people other than you who are more obedient to Allah. And it may mean that if He wills He ends you and then brings them back by the resurrection as a new creation. He adds that what comes after the verse, the scenes of the Day of Resurrection, points towards the second possibility. He states both and leans to the second, and he gives the reason for the lean.",
            "bn": "সা'দী এ অর্থটা রাখেন, আর তার পাশে দ্বিতীয় একটি অর্থও রাখেন। তাঁর ভাষায়, এর অর্থ হতে পারে: তিনি চাইলে তোমাদের সরিয়ে তোমাদের চেয়ে আল্লাহর বেশি অনুগত অন্য জাতি আনবেন। আবার এর অর্থ এও হতে পারে: তিনি চাইলে তোমাদের নিঃশেষ করবেন, তারপর পুনরুত্থানের মাধ্যমে নতুন সৃষ্টিরূপে আবার ফিরিয়ে আনবেন। তিনি যোগ করেন, আয়াতের পরে কিয়ামতের যে দৃশ্যগুলো আসছে, সেগুলো দ্বিতীয় সম্ভাবনার দিকে ইঙ্গিত করে। দুটোই তিনি উল্লেখ করেন, দ্বিতীয়টির দিকে ঝোঁকেন, আর ঝোঁকার কারণও জানান।"
          },
          {
            "en": "Ibn Kathir, who opened with the resurrection, explains this clause in the abridged English as replacement: if you defy His order, He takes you away and brings in your place another creation unlike you. He sets beside it 35:15 to 35:17, 47:38, 5:54 and 4:133, each speaking of Allah bringing others in the place of those addressed. This article names both readings with those who hold them, and chooses neither.",
            "bn": "ইবন কাসীর শুরু করেছিলেন পুনরুত্থান দিয়ে, কিন্তু সংক্ষিপ্ত ইংরেজি সংস্করণে এ অংশের ব্যাখ্যা দেন বদলে দেওয়া হিসেবে: তোমরা তাঁর আদেশ অমান্য করলে তিনি তোমাদের সরিয়ে দেবেন, তোমাদের জায়গায় আনবেন তোমাদের মতো নয় এমন অন্য সৃষ্টি। এর পাশে তিনি রাখেন ৩৫:১৫ থেকে ৩৫:১৭, ৪৭:৩৮, ৫:৫৪ আর ৪:১৩৩। প্রতিটিতেই সম্বোধিতদের জায়গায় আল্লাহর অন্যদের নিয়ে আসার কথা। এ লেখা দুটো মতই তার ধারকদের নামসহ উল্লেখ করছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Held in Trust, Not Owned",
          "bn": "আমানত, মালিকানা নয়"
        },
        "p": [
          {
            "en": "One limit needs stating plainly. The warning to remove you is addressed, on al-Qurtubi's reading, to those who disobey, and the verse names no people, nation or group. It describes what Allah is able to do and gives no one licence to declare that any living person or community has been, or is about to be, set aside. Whoever uses it to pronounce on others has turned a warning meant for his own heart into a verdict on someone else's, which the verse does not give him.",
            "bn": "একটা সীমা সোজাসুজি বলা দরকার। কুরতুবীর ব্যাখ্যায় সরিয়ে দেওয়ার এ সতর্কবাণী তাদের প্রতি, যারা নাফরমানি করে। আর আয়াতটি কোনো জাতি, দেশ বা দলের নাম নেয়নি। আল্লাহ কী করতে সক্ষম, আয়াত সেটুকুই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়কে সরিয়ে দেওয়া হয়েছে বা হবে, এমন ঘোষণা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। যে নিজের অন্তরের জন্য আসা সতর্কবাণী দিয়ে অন্যের উপর রায় দেয়, সে আয়াতের কাছ থেকে এমন কিছু নেয়, যা আয়াত তাকে দেয়নি।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none. What the verse offers instead is a pair of facts set side by side. The heavens and the earth were made with a purpose, and the people living under them are not indispensable to their Maker. The first gives life weight: nothing in it is idle play. The second takes away a certain kind of self-importance: no generation carries the world because the world needs it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ লেখায়ও কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটি বরং পাশাপাশি দুটি সত্য সামনে রাখে। আসমান-যমীন সৃষ্টি হয়েছে উদ্দেশ্য নিয়ে। আর এর নিচে যারা বাস করে, তারা তাদের স্রষ্টার কাছে অপরিহার্য নয়। প্রথম সত্য জীবনকে ভার দেয়: এর কিছুই খেলাচ্ছলে নয়। দ্বিতীয় সত্য এক ধরনের আত্মম্ভরিতা কেড়ে নেয়। দুনিয়ার প্রয়োজনে কোনো প্রজন্ম দুনিয়াকে বয়ে বেড়ায় না।"
          },
          {
            "en": "Together they turn the verse into a question about how one holds one's place. A role in a family, a work, a community, even a lifetime, is held as a trust and not as a possession. The commentators who read obedience into the new creation suggest what keeps a people in its place, and those who read resurrection suggest where every place is finally accounted for. Either way, the sky overhead is an argument, and the time under it is short enough to use.",
            "bn": "দুটো মিলে আয়াতটি একটি প্রশ্ন হয়ে দাঁড়ায়: নিজের জায়গাটা আমি কীভাবে ধরে রেখেছি? পরিবারে, কাজে, সমাজে কোনো ভূমিকা, এমনকি গোটা জীবনটাই আমানত, মালিকানা নয়। যে তাফসীরকারেরা নতুন সৃষ্টিতে আনুগত্যের কথা পড়েন, তাঁরা ইঙ্গিত দেন কোন জিনিস একটি জাতিকে তার জায়গায় টিকিয়ে রাখে। আর যাঁরা পুনরুত্থানের কথা পড়েন, তাঁরা দেখান প্রতিটি জায়গার শেষ হিসাব কোথায় হবে। যেভাবেই পড়া হোক, মাথার উপরের আকাশ একটি যুক্তি। আর তার নিচে আমাদের সময়টুকু এত ছোট যে কাজে লাগাতেই হয়।"
          }
        ]
      }
    ]
  },
  "14:21": {
    "sections": [
      {
        "h": {
          "en": "No Screen on the Plain",
          "bn": "ময়দানে কোনো আড়াল নেই"
        },
        "p": [
          {
            "en": "Wa-barazu lillahi jami'an: and they will come out before Allah, all together. Al-Qurtubi explains buruz as appearing, and baraz as a wide open place, named for how exposed it is; they emerge from their graves on the Day of Resurrection. The verb is past in form and future in meaning, he notes, and he ties it back to 14:15: they asked for a decision, were destroyed, and are then raised for the reckoning, standing before Allah with nothing to hide them. Lillah, he says, means at Allah's command to come out.",
            "bn": "ওয়া বারাযূ লিল্লাহি জামী'আ: আর তারা সবাই একসঙ্গে আল্লাহর সামনে বেরিয়ে আসবে। কুরতুবী বলেন, বুরূয মানে প্রকাশ পাওয়া। আর বারায হলো খোলা প্রশস্ত জায়গা, সবকিছু চোখের সামনে থাকে বলেই এই নাম। কিয়ামতের দিন তারা কবর থেকে বেরিয়ে আসবে। ক্রিয়াটি অতীতকালের, কিন্তু অর্থ ভবিষ্যতের, এটাও তিনি লক্ষ করেন। তিনি একে ১৪:১৫ আয়াতের সঙ্গে জুড়ে দেন: তারা ফায়সালা চেয়েছিল, ধ্বংস হয়েছিল, তারপর হিসাবের জন্য তাদের ওঠানো হবে। তখন আল্লাহর সামনে তাদের ঢেকে রাখার কিছুই থাকবে না। আর লিল্লাহ মানে, তাঁর মতে, বেরিয়ে আসার জন্য আল্লাহর হুকুমে।"
          },
          {
            "en": "Ibn Kathir pictures an open stretch of ground where nothing screens anyone. As-Sa'di describes the trumpet blown, people coming out of the graves to their Lord and standing on a level plain, in the words of 20:106 and 20:107, with nothing of them hidden from Him. The commentators differ on who is meant by they. Ibn Kathir says all creation, the righteous and the wicked; the Muyassar says the creatures come out to be judged. At-Tabari reads they as those who disbelieved, the people the preceding verses have been describing.",
            "bn": "ইবন কাসীরের বর্ণনায় এ এক খোলা প্রান্তর, যেখানে কেউ কারও আড়ালে থাকতে পারে না। সা'দী বলেন, শিঙায় ফুঁ দেওয়া হলে মানুষ কবর থেকে বেরিয়ে তাদের রবের দিকে যাবে। দাঁড়াবে এক সমতল ময়দানে, যার বর্ণনা ২০:১০৬ ও ২০:১০৭ আয়াতের ভাষায়। তাদের কোনো কিছুই তাঁর কাছে গোপন থাকবে না। 'তারা' কারা, এ নিয়ে মুফাসসিরদের মত আলাদা। ইবন কাসীর বলেন, সমস্ত সৃষ্টি, নেককার ও বদকার সবাই। মুয়াসসার বলে, বিচারের জন্য সৃষ্টিকুল বেরিয়ে আসবে। তাবারী কিন্তু এখানে 'তারা' বলতে বোঝেন কাফিরদের, আগের আয়াতগুলো যাদের কথা বলে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Weak Were",
          "bn": "দুর্বল বলতে কারা"
        },
        "p": [
          {
            "en": "Fa-qala al-du'afa'u li-lladhina istakbaru: then the weak will say to those who were arrogant. At-Tabari reads it as the followers speaking to the followed, who in this world were too proud to worship Allah sincerely and to follow the messengers sent to them. He cites Ibn Jurayj: the weak are the followers, the arrogant are the leaders. Al-Baghawi says the same and adds that the arrogant were proud over people, the leaders and chiefs. Ibn Kathir has followers of their chiefs, masters and great ones, who would not worship Allah alone or go along with the messengers.",
            "bn": "ফাকালাদ দু'আফাউ লিল্লাযীনাস তাকবারূ: তখন দুর্বলরা অহংকারীদের বলবে। তাবারীর ব্যাখ্যায় কথা বলছে অনুসারীরা, যাদের তারা মানত তাদের উদ্দেশে। এই মান্য লোকেরা দুনিয়ায় অহংকারবশত আল্লাহর খাঁটি ইবাদত করেনি, তাদের কাছে পাঠানো রাসূলদেরও মানেনি। তাবারী ইবন জুরাইজের কথা আনেন: দুর্বলরা হলো অনুসারী, অহংকারীরা নেতা। বাগাভীও তাই বলেন। তিনি যোগ করেন, এরা মানুষের উপর বড়াই করত, এরাই ছিল নেতা ও সর্দার। ইবন কাসীরের ভাষায় দুর্বলরা তাদের সর্দার, মনিব আর বড়দের অনুসারী। আর সেই বড়রা এক আল্লাহর ইবাদত করতে ও রাসূলদের সঙ্গে চলতে রাজি হয়নি।"
          },
          {
            "en": "As-Sa'di chooses a sharper word. The weak, he says, are al-tabi'un wa-l-muqallidun, the followers and the imitators, and the arrogant are those followed, the leaders in misguidance. On taba'an, followers, the grammarians are close: at-Tabari takes it as the plural of tabi', as ghayab is of gha'ib, and al-Baghawi and al-Qurtubi compare haras from haris. Al-Qurtubi also allows a verbal noun, meaning people of following. On every reading, what the weak put forward is simply that they followed.",
            "bn": "সা'দী এখানে আরও ধারালো শব্দ বেছে নেন। তাঁর মতে দুর্বলরা হলো আত-তাবি'ঊন ওয়াল মুকাল্লিদূন: অনুসারী আর অন্ধ অনুকরণকারী। আর অহংকারীরা হলো যাদের অনুসরণ করা হতো, গোমরাহির পথের নেতারা। তাবা'আ শব্দ নিয়ে ব্যাকরণের ব্যাখ্যাগুলো কাছাকাছি। তাবারী একে তাবি'-এর বহুবচন ধরেন, যেমন গা'ইব থেকে গায়াব। বাগাভী আর কুরতুবী তুলনা দেন হারিস থেকে হারাস শব্দের সঙ্গে। কুরতুবী একে ক্রিয়াবাচক বিশেষ্য হিসেবেও পড়ার সুযোগ রাখেন, তখন অর্থ হয় অনুসরণের লোক। যেভাবেই পড়া হোক, দুর্বলদের হাতে দেখানোর মতো একটাই জিনিস আছে: তারা অনুসরণ করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience Presented as a Claim",
          "bn": "আনুগত্যের বিনিময় দাবি"
        },
        "p": [
          {
            "en": "Inna kunna lakum taba'an: we were your followers. Ibn Kathir glosses it: whatever you ordered, we carried out. At-Tabari fills in the orders: they obeyed their leaders in worshipping idols and disbelieving in Allah, and kept away from what the leaders forbade them, which was following Allah's messengers. As-Sa'di has the weak say it more bitterly: you ordered us to misguidance, you made it look fair to us, and you led us astray. All three place the following in this world, where it was given freely.",
            "bn": "ইন্না কুন্না লাকুম তাবা'আ: আমরা তো তোমাদেরই অনুসারী ছিলাম। ইবন কাসীরের ব্যাখ্যা: তোমরা যা হুকুম করতে, আমরা তা-ই পালন করতাম। হুকুমগুলো কী ছিল, তাবারী তা খুলে বলেন। মূর্তিপূজা আর আল্লাহকে অস্বীকার করার ব্যাপারে তারা নেতাদের কথা মেনেছিল। নেতারা যা নিষেধ করত তা থেকেও দূরে থেকেছিল, আর সেই নিষিদ্ধ জিনিসটা ছিল আল্লাহর রাসূলদের অনুসরণ। সা'দীর বর্ণনায় দুর্বলদের কণ্ঠে তিক্ততা বেশি: তোমরা আমাদের গোমরাহির হুকুম দিয়েছিলে, তা আমাদের চোখে সুন্দর করে সাজিয়েছিলে, আর আমাদের পথভ্রষ্ট করেছিলে। তিনজনই অনুসরণটা রাখেন দুনিয়ায়, যেখানে তা দেওয়া হয়েছিল স্বেচ্ছায়।"
          },
          {
            "en": "Fa-hal antum mughnuna 'anna: so can you avail us anything? Al-Qurtubi separates two uses of the verb: aghna 'anhu is to push harm away from someone, while aghnahu is to bring him benefit, so the question is whether they can push anything away. At-Tabari adds one word, today. Ibn Kathir and the Muyassar both add a reminder, as you used to promise us, and as-Sa'di: even an atom's weight. The followers do not plead for mercy. They present their obedience as if it had bought them something.",
            "bn": "ফাহাল আনতুম মুগনূনা 'আন্না: তাহলে তোমরা কি আমাদের থেকে কিছু সরাতে পারবে? কুরতুবী এই ক্রিয়ার দুটি ব্যবহার আলাদা করেন। আগনা 'আনহু মানে কারও উপর থেকে কষ্ট সরিয়ে দেওয়া, আর আগনাহু মানে তার কাছে উপকার পৌঁছে দেওয়া। তাই প্রশ্নটা হলো, তারা কি কিছু ঠেকাতে পারবে। তাবারী একটা শব্দ যোগ করেন: আজ। ইবন কাসীর আর মুয়াসসার দুজনেই যোগ করেন একটা খোঁটা: যেমনটা তোমরা আমাদের কথা দিতে। সা'দী বলেন: এক কণা পরিমাণ হলেও। অনুসারীরা দয়া ভিক্ষা করছে না। তারা নিজেদের আনুগত্যকে দেখাচ্ছে এমনভাবে, যেন তা দিয়ে কিছু কেনা হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided to What?",
          "bn": "কোন পথের হিদায়াত?"
        },
        "p": [
          {
            "en": "Law hadana Allahu la-hadaynakum: had Allah guided us, we would have guided you. Al-Qurtubi lists three meanings. First: had Allah guided us to faith, we would have guided you to it. Then, each introduced with it is said: had He guided us to the road to Paradise; and had He saved us from the punishment, we would have saved you. At-Tabari takes a reading close to that last one: had Allah shown us anything by which to fend off His punishment today, we would have shown it to you, so that you could fend it off yourselves.",
            "bn": "লাও হাদানাল্লাহু লাহাদাইনাকুম: আল্লাহ আমাদের হিদায়াত দিলে আমরাও তোমাদের হিদায়াত দিতাম। কুরতুবী তিনটি অর্থ উল্লেখ করেন। প্রথমটি: আল্লাহ আমাদের ঈমানের পথ দেখালে আমরাও তোমাদের সে পথ দেখাতাম। বাকি দুটি তিনি আনেন 'বলা হয়' দিয়ে। একটি হলো, তিনি আমাদের জান্নাতের রাস্তা দেখালে আমরাও দেখাতাম। অন্যটি, তিনি আমাদের আযাব থেকে বাঁচালে আমরাও তোমাদের বাঁচাতাম। তাবারী যে অর্থ নেন তা শেষটির কাছাকাছি। আজ তাঁর আযাব ঠেকানোর মতো কিছু যদি আল্লাহ আমাদের বাতলে দিতেন, আমরা তা তোমাদেরও বাতলে দিতাম, যাতে তোমরা নিজেরাই তা ঠেকাতে পারো।"
          },
          {
            "en": "On at-Tabari's reading the leaders are answering the question they were asked, and guidance here means a way out, not the faith they refused in the world. The Muyassar takes the other road: had Allah guided us to faith we would have directed you to it, but He did not grant us success, so we went astray and led you astray. Al-Baghawi is close: we would have called you to guidance, and when He left us astray, we called you to misguidance. As-Sa'di sets beside the sentence the words we led you astray as we went astray, an echo of 28:63.",
            "bn": "তাবারীর পাঠে নেতারা ঠিক সেই প্রশ্নেরই জবাব দিচ্ছে, যা তাদের করা হয়েছিল। এখানে হিদায়াত মানে বেরোনোর রাস্তা, দুনিয়ায় যে ঈমান তারা প্রত্যাখ্যান করেছিল সেটা নয়। মুয়াসসার চলে অন্য পথে। আল্লাহ আমাদের ঈমানের পথ দেখালে আমরাও তোমাদের সে পথে ডাকতাম। কিন্তু তিনি আমাদের তাওফীক দেননি, তাই আমরা নিজেরা পথ হারিয়েছি, তোমাদেরও হারিয়েছি। বাগাভীর কথাও কাছাকাছি: আমরা তোমাদের হিদায়াতের দিকে ডাকতাম, আর তিনি যখন আমাদের পথভ্রষ্ট থাকতে দিলেন, আমরা তোমাদের ডাকলাম গোমরাহির দিকে। সা'দী এ বাক্যের পাশে বসান আরেকটি কথা: আমরা নিজেরা যেমন বিপথে গিয়েছিলাম, তোমাদেরও তেমনি বিপথে নিয়েছিলাম। কথাটি ২৮:৬৩ আয়াতের প্রতিধ্বনি।"
          },
          {
            "en": "Ibn Kathir carries the leaders' speech further in his paraphrase: but the word of our Lord has come true against us, Allah's decree went before, in us and in you, and the word of punishment is due upon the disbelievers. So the texts consulted here do not agree on what guidance means here. At-Tabari reads a way to escape; the Muyassar, al-Baghawi and al-Qurtubi's first meaning read guidance to faith; Ibn Kathir frames the reply with decree. As-Sa'di draws the plain conclusion in his own words: so none can avail another.",
            "bn": "ইবন কাসীর নিজের ভাষায় নেতাদের কথা আরও খানিকটা এগিয়ে নেন। কিন্তু আমাদের বিরুদ্ধে আমাদের রবের কথা সত্য হয়ে গেছে। আমাদের আর তোমাদের ব্যাপারে আল্লাহর তাকদীর আগেই নির্ধারিত ছিল। আর কাফিরদের উপর আযাবের বাণী অবধারিত হয়ে গেছে। তাহলে দেখা যাচ্ছে, এখানে হিদায়াত মানে কী, সে বিষয়ে সংগৃহীত তাফসীরগুলো একমত নয়। তাবারীর কাছে এটা বাঁচার পথ। মুয়াসসার, বাগাভী আর কুরতুবীর প্রথম অর্থে এটা ঈমানের পথ। আর ইবন কাসীর জবাবটাকে দেখেন তাকদীরের আলোয়। সা'দী নিজের ভাষায় সোজা উপসংহার টানেন: কাজেই কেউ কারও কোনো কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Excuse That Changes Nothing",
          "bn": "যে অজুহাতে কিছুই বদলায় না"
        },
        "p": [
          {
            "en": "None of the commentators consulted here stops to weigh the leaders' sentence as an argument, and none of them calls it a sound one; they explain what the words mean and move on. The Qur'an gives a fuller version of the same quarrel in 34:31 to 34:33, which Ibn Kathir places at the gathering. The weak say: had it not been for you, we would have been believers. The arrogant answer: did we turn you away from guidance after it had come to you? No, you were criminals. The weak reply: it was your plotting by night and day, when you ordered us to disbelieve in Allah.",
            "bn": "সংগৃহীত তাফসীরগুলোর কেউই নেতাদের এ কথাকে যুক্তি হিসেবে মেপে দেখতে থামেননি, কেউ একে গ্রহণযোগ্য যুক্তিও বলেননি। শব্দগুলোর অর্থ বুঝিয়ে দিয়েই তাঁরা এগিয়ে গেছেন। একই বিবাদের আরও পূর্ণ ছবি কুরআন দেয় ৩৪:৩১ থেকে ৩৪:৩৩ আয়াতে, আর ইবন কাসীর সেটাকে রাখেন হাশরের ময়দানে। দুর্বলরা বলে: তোমরা না থাকলে আমরা অবশ্যই মুমিন হতাম। অহংকারীরা জবাব দেয়: তোমাদের কাছে হিদায়াত আসার পর আমরা কি তোমাদের তা থেকে ফিরিয়ে রেখেছিলাম? বরং তোমরা নিজেরাই অপরাধী ছিলে। দুর্বলরা বলে: বরং দিনরাত তোমাদের চক্রান্তই ছিল, যখন তোমরা আমাদের আল্লাহকে অস্বীকার করার হুকুম দিতে।"
          },
          {
            "en": "Read beside 14:21, that exchange has each side admitting what the other says: guidance had come, and orders were given and taken. In 14:21 itself the leaders never deny being followed. Whatever their reply means, the words that follow show it changes nothing, for panic and patience are now the same to them. The next verse, 14:22, gives the speech of Satan once the matter has been decided, and it belongs to its own reading.",
            "bn": "১৪:২১ আয়াতের পাশে রেখে পড়লে দেখা যায়, সেখানে দুই পক্ষই অপরপক্ষের কথা মেনে নিচ্ছে। হিদায়াত এসেছিল, আর হুকুম দেওয়াও হয়েছিল, মানাও হয়েছিল। ১৪:২১ আয়াতে নেতারা কোথাও অস্বীকার করে না যে লোকেরা তাদের অনুসরণ করত। তাদের জবাবের অর্থ যা-ই হোক, পরের কথাগুলোই দেখিয়ে দেয় যে তাতে কিছুই বদলায় না। অস্থিরতা আর সবর এখন তাদের কাছে একই। পরের আয়াত ১৪:২২-এ আছে বিচার শেষ হওয়ার পর শয়তানের ভাষণ, সেটা আলাদা পাঠের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Fire, or Before?",
          "bn": "আগুনে, নাকি তার আগেই"
        },
        "p": [
          {
            "en": "Where does this exchange happen? Ibn Kathir says the apparent sense is that it takes place in the Fire, after they have entered it, and he lines up the sister verses. In 40:47 and 40:48 they argue within the Fire, the weak ask the arrogant to take a share of it off them, and the answer comes: we are all in it; Allah has judged between His servants. In 7:38 and 7:39 each nation that enters curses its sister, and the last asks double punishment for the first. In 33:66 to 33:68 they say: we obeyed our masters and our great ones, and they led us astray.",
            "bn": "এ কথোপকথন কোথায় ঘটবে? ইবন কাসীর বলেন, বাহ্যত মনে হয় আগুনে প্রবেশের পর সেখানেই এটা ঘটবে। এরপর তিনি একে একে সাজিয়ে দেন সমধর্মী আয়াতগুলো। ৪০:৪৭ ও ৪০:৪৮ আয়াতে তারা আগুনের ভেতরে বিতর্ক করে। দুর্বলরা অহংকারীদের বলে, আগুনের কিছু অংশ আমাদের থেকে নিয়ে নাও। জবাব আসে: আমরা সবাই তো এর মধ্যেই আছি, আল্লাহ বান্দাদের মাঝে ফায়সালা করে ফেলেছেন। ৭:৩৮ ও ৭:৩৯ আয়াতে প্রতিটি দল প্রবেশের সময় তার সমগোত্রীয় দলকে লানত দেয়, আর পরের দল আগের দলের জন্য দ্বিগুণ শাস্তি চায়। ৩৩:৬৬ থেকে ৩৩:৬৮ আয়াতে তারা বলে: আমরা আমাদের নেতা ও বড়দের কথা মেনেছিলাম, আর তারাই আমাদের পথভ্রষ্ট করেছে।"
          },
          {
            "en": "The quarrel at the gathering itself, Ibn Kathir says, is that of 34:31 to 34:33. As-Sa'di places 14:21 there too: once people have come out onto the plain, they begin to argue, each defending himself as far as he can, though that will not be granted them. The Muyassar also sets the words on the Day of Resurrection, when all appear to be judged. The texts consulted here leave the difference standing, as does this article. Another sister, 2:166 and 2:167, completes the picture: the followed disown those who followed them, and every tie between them is cut.",
            "bn": "ইবন কাসীরের মতে হাশরের ময়দানের বিবাদ হলো ৩৪:৩১ থেকে ৩৪:৩৩ আয়াতেরটি। সা'দী ১৪:২১ আয়াতকেও রাখেন সেখানেই। মানুষ যখন ময়দানে বেরিয়ে আসবে, তখন তারা তর্ক শুরু করবে, প্রত্যেকে যতটা পারে নিজেকে বাঁচানোর চেষ্টা করবে। কিন্তু সে সুযোগ তারা পাবে কোথায়? মুয়াসসারও কথাগুলো রাখে কিয়ামতের দিনে, যখন সবাই বিচারের জন্য হাজির হবে। সংগৃহীত তাফসীরগুলো এ মতভেদ মিটিয়ে দেয়নি, এ লেখাও মেটাচ্ছে না। আরও কিছু সমধর্মী আয়াত ছবিটা পূর্ণ করে, ২:১৬৬ ও ২:১৬৭। সেখানে যাদের অনুসরণ করা হতো, তারা অনুসারীদের সঙ্গে সম্পর্ক অস্বীকার করে, আর তাদের মাঝের সব বন্ধন ছিঁড়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Panic and Patience Weighed Equal",
          "bn": "অস্থিরতা আর সবর সমান ওজনের"
        },
        "p": [
          {
            "en": "Sawa'un 'alayna a-jazi'na am sabarna ma lana min mahis: it is the same for us whether we panic or are patient; there is no escape for us. Al-Qurtubi explains mahis as a place of flight and refuge, from hasa, to flee or swerve aside: we have no way to put distance between us and the Fire. At-Tabari glosses it as a place to veer off to. Ibn Kathir: there is no deliverance from what we are in, whether we bear it or rage at it. At-Tabari puts it in the leaders' mouths: we have panicked, and neither panic nor patience has helped us.",
            "bn": "সাওয়াউন 'আলাইনা আজাযি'না আম সাবারনা মা লানা মিম মাহীস: আমরা অস্থির হই বা সবর করি, দুটোই আমাদের জন্য সমান, আমাদের পালানোর কোনো জায়গা নেই। কুরতুবী বলেন, মাহীস মানে পালানোর আর আশ্রয় নেওয়ার জায়গা। শব্দটা এসেছে হা-সা থেকে, অর্থাৎ পালানো বা পাশ কাটিয়ে সরে যাওয়া। মানে দাঁড়ায়: আগুন থেকে নিজেদের দূরে সরানোর কোনো উপায় আমাদের নেই। তাবারীর ব্যাখ্যায় এটা এমন জায়গা যেদিকে সরে যাওয়া যায়। ইবন কাসীর বলেন, যে অবস্থায় আমরা আছি তা থেকে মুক্তি নেই, সবর করি বা হা-হুতাশ করি। তাবারী নেতাদের মুখে কথাটা বসান এভাবে: আমরা অস্থির হয়েছি, কিন্তু অস্থিরতাও কাজে আসেনি, সবরও না।"
          },
          {
            "en": "Some commentators carry reports of how the people of the Fire came to say this. At-Tabari gives, with his chain through Yunus and Ibn Wahb, the words of Ibn Zayd, which Ibn Kathir also quotes: they said, the people of Paradise reached it by weeping and humbling themselves before Allah, so let us weep; when that did not help, they said, they reached it by patience, so let us be patient; they showed a patience never seen, it did not help, and then they said this verse. These are Ibn Zayd's words, not a hadith.",
            "bn": "জাহান্নামীরা কীভাবে এ কথায় পৌঁছাল, সে বিষয়ে কিছু বর্ণনা মুফাসসিররা এনেছেন। তাবারী ইউনুস ও ইবন ওয়াহবের মাধ্যমে নিজের সনদে ইবন যায়দের কথা আনেন, ইবন কাসীরও তা উদ্ধৃত করেন। তারা বলল, জান্নাতীরা জান্নাত পেয়েছে আল্লাহর কাছে কান্নাকাটি আর কাকুতি-মিনতি করে, চলো আমরাও কাঁদি। তাতে কাজ হলো না। তখন বলল, তারা জান্নাত পেয়েছে সবরের কারণে, চলো আমরাও সবর করি। এমন সবর করল যা আগে কেউ দেখেনি। তাতেও কাজ হলো না। তখন তারা এ আয়াতের কথাগুলো বলল। এটা ইবন যায়দের নিজের কথা, কোনো হাদিস নয়।"
          },
          {
            "en": "A second report, from Muhammad ibn Ka'b al-Qurazi, is in at-Tabari, al-Qurtubi and al-Baghawi. In at-Tabari's version he opens it with it reached me, or was mentioned to me. The people of the Fire say that patience in obeying Allah helped others in the world, so perhaps patience will help them now. They agree on it, it lasts long, and then they panic. Al-Baghawi cites Muqatil, without a chain: panic for five hundred years, then patience for five hundred. Al-Qurtubi also has a report raised to the Prophet ﷺ, with no chain or grading, so it is only mentioned here. No tafsir consulted attaches a sound hadith to this verse.",
            "bn": "দ্বিতীয় বর্ণনাটি মুহাম্মাদ ইবন কা'ব আল-কুরাযীর, তাবারী, কুরতুবী ও বাগাভী তিনজনই এনেছেন। তাবারীর বর্ণনায় তিনি শুরু করেন এই বলে: আমার কাছে পৌঁছেছে, অথবা আমাকে বলা হয়েছে। জাহান্নামীরা বলে, দুনিয়ায় আল্লাহর আনুগত্যে সবর করে অন্যরা উপকার পেয়েছে, তাই হয়তো সবর এখন তাদেরও কাজে আসবে। তারা সবর করার ব্যাপারে একমত হয়, সবর দীর্ঘ হয়, তারপর অস্থির হয়ে পড়ে। বাগাভী কোনো সনদ ছাড়াই মুকাতিলের কথা আনেন: পাঁচশো বছর অস্থিরতা, তারপর পাঁচশো বছর সবর। কুরতুবী নবী ﷺ-এর কথা হিসেবেও একটি বর্ণনা আনেন, কিন্তু কোনো সনদ বা মান উল্লেখ করেন না, তাই এখানে শুধু উল্লেখ করা হলো। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Following While It Can Be Checked",
          "bn": "যাচাইয়ের সময় থাকতেই অনুসরণ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the Hereafter as the text describes it: a scene of that Day and a conversation among people whose outcome has already been decided. It licenses no contempt for any living person or community, and no one alive is to be labelled one of the weak or one of the arrogant because of it. While a person lives, the choice of whom to follow is still open to them. The verse is not a set of labels for sorting one's neighbours; it is a warning addressed to whoever is reading it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আখিরাতের সেই ছবিই দেখায়, যা কুরআনের ভাষায় আছে: সেদিনের একটি দৃশ্য, আর এমন কিছু মানুষের কথোপকথন যাদের পরিণাম আগেই ঠিক হয়ে গেছে। বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়কে তুচ্ছ করার অনুমতি এ আয়াত দেয় না। এ আয়াতের জোরে জীবিত কাউকে দুর্বলদের দলে বা অহংকারীদের দলে ফেলা যায় না। মানুষ যতদিন বেঁচে আছে, কার পেছনে চলবে সে পথ তার সামনে খোলা। প্রতিবেশীদের গায়ে তকমা লাগানোর তালিকা এটা নয়। এটা সতর্কবাণী, আর তা যে পড়ছে তার উদ্দেশেই।"
          },
          {
            "en": "As-Sa'di's word, al-muqallidun, the imitators, names the habit the verse is about: taking a road because someone ahead is on it, without asking where it goes. The followers in the verse never say they were forced. They say only that they followed. Everyone follows someone, a parent, a teacher, a scholar, a crowd, a screen. The question the verse leaves with the reader is whether that following is being checked against what Allah revealed and what His Messenger ﷺ taught while checking can still change something.",
            "bn": "সা'দীর ব্যবহার করা শব্দ আল-মুকাল্লিদূন, অর্থাৎ অন্ধ অনুকরণকারী। এ আয়াত যে অভ্যাসের কথা বলছে, শব্দটা ঠিক সেটাকেই চিহ্নিত করে। সামনে কেউ হাঁটছে বলে একই রাস্তা ধরা, রাস্তাটা কোথায় গেছে তা না জেনেই। আয়াতের অনুসারীরা কোথাও বলে না যে তাদের জোর করা হয়েছিল। তারা শুধু বলে, আমরা তোমাদের অনুসরণ করেছিলাম। প্রত্যেকেই কারও না কারও পেছনে চলে। বাবা-মা, শিক্ষক, আলেম, ভিড়, কিংবা মোবাইলের পর্দা। আয়াত পাঠকের হাতে যে প্রশ্ন রেখে যায় তা হলো: এই অনুসরণ কি আল্লাহর নাজিল করা বাণী আর তাঁর রাসূল ﷺ-এর শিক্ষার সঙ্গে মিলিয়ে দেখা হচ্ছে? এখনই মিলিয়ে দেখার সময়, যখন তাতে কিছু বদলানো যায়।"
          },
          {
            "en": "The verse shows the moment when I was only following is finally said aloud and buys nothing, and the ones who were followed cannot even answer for themselves. That is why the check belongs to today. Of any voice that shapes my faith or my conduct I can ask: where does this lead, and on what proof? Would this person stand for me then? And if others follow me, at home, at work or anywhere else, the verse speaks to me from the other side as well, for in it the followed stand beside their followers with nothing to give them.",
            "bn": "আয়াতটি সেই মুহূর্ত দেখায়, যখন 'আমি তো শুধু অনুসরণ করেছি' কথাটা শেষমেশ মুখে উচ্চারিত হয়, অথচ তাতে কিছুই মেলে না। আর যাদের অনুসরণ করা হয়েছিল, তারা নিজেদের দায়ও নিতে পারে না। এ কারণেই যাচাইয়ের কাজটা আজকের। আমার ঈমান বা আচরণকে যে কণ্ঠ গড়ে দিচ্ছে, তাকে আমি জিজ্ঞেস করতে পারি: এ পথ কোথায় নিয়ে যায়, আর তার দলিল কী? সেদিন কি এই মানুষটি আমার হয়ে দাঁড়াবে? আর ঘরে, কাজে বা অন্য কোথাও কেউ যদি আমার পেছনে চলে, তাহলে আয়াতটি আমাকে অন্য দিক থেকেও ডাকছে। কারণ এখানে যাদের অনুসরণ করা হতো, তারা অনুসারীদের পাশেই দাঁড়িয়ে, অথচ তাদের দেওয়ার মতো কিছুই নেই।"
          }
        ]
      }
    ]
  },
  "14:22": {
    "sections": [
      {
        "h": {
          "en": "Once Each Side Has Settled",
          "bn": "দুই দল যার যার ঠিকানায়"
        },
        "p": [
          {
            "en": "Wa-qala sh-shaytanu lamma qudiya l-amr: and Satan will say, when the matter has been decided. In 14:21 the followers turned to their leaders and got nothing from them. Now the one behind the leaders speaks. At-Tabari names him as Iblis and fixes the time: when the people of the Garden have been admitted to the Garden and the people of the Fire to the Fire, and each group has settled in its place. Al-Qurtubi, al-Baghawi, as-Sa'di and al-Muyassar explain the decided matter in the same way. The speech comes after the verdict, so nothing in it can change the outcome.",
            "bn": "ওয়া কালাশ শাইতানু লাম্মা কুদিয়াল আমর: আর ফায়সালা হয়ে গেলে শয়তান বলবে। ১৪:২১ আয়াতে অনুসারীরা নেতাদের কাছে গিয়েছিল, কিন্তু কিছুই পায়নি। এবার কথা বলছে নেতাদেরও পেছনে যে ছিল। তাবারী বলে দেন, এ হলো ইবলীস। সময়টাও তিনি ঠিক করে দেন: জান্নাতবাসীরা যখন জান্নাতে আর জাহান্নামবাসীরা জাহান্নামে প্রবেশ করেছে, আর প্রত্যেক দল নিজ নিজ ঠিকানায় থিতু হয়েছে। ফায়সালা হয়ে যাওয়ার এই একই ব্যাখ্যা দেন কুরতুবী, বাগাভী, সা'দী ও মুয়াসসার। ভাষণটা আসে রায়ের পরে, তাই এর কোনো কথায় পরিণাম আর বদলাবে না।"
          },
          {
            "en": "Ibn Kathir says it twice. Iblis stands to address them then, he writes, to add grief to their grief; and later he notes that the apparent sense puts the address after their entry into the Fire. Al-Qurtubi draws a further point from the timing. He mentions a view on which the speech is addressed to the sinful believer as well as the denier, and finds it open to question. The words when the matter has been decided show, in his reading, that Satan is speaking to the disbelievers, not to sinners who held to Allah's oneness.",
            "bn": "ইবন কাসীর কথাটা দুবার বলেন। তিনি লেখেন, ঠিক তখনই ইবলীস তাদের সামনে ভাষণ দিতে দাঁড়াবে, যাতে তাদের দুঃখের উপর দুঃখ বাড়ে। পরে আবার বলেন, আয়াতের ধারা থেকে বাহ্যত বোঝা যায়, ভাষণটি তাদের আগুনে প্রবেশের পরের। কুরতুবী এই সময় থেকে আরেকটি কথা বের করেন। একটি মত তিনি উল্লেখ করেন, যেখানে শয়তানের শ্রোতা অস্বীকারকারী কাফের আর গুনাহগার মুমিন দুজনেই। মতটি তাঁর কাছে প্রশ্নসাপেক্ষ। তাঁর মতে 'ফায়সালা হয়ে গেলে' কথাটাই দেখায়, শয়তান কথা বলছে কাফেরদের সঙ্গে, তাওহীদে বিশ্বাসী গুনাহগারদের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reports Around the Speech",
          "bn": "ভাষণটি ঘিরে যত বর্ণনা"
        },
        "p": [
          {
            "en": "The early authorities picture the scene differently. 'Amir ash-Sha'bi, in at-Tabari's reports, says that two speakers will stand on the Day of Resurrection. Iblis stands among his own party and says these words; 'Isa (AS) gives the answer recorded in 5:116 to 5:118. Muhammad ibn Ka'b al-Qurazi, whom at-Tabari and Ibn Kathir both cite, ties the speech to the verse before it. When the people of Hell have said that panic and patience are the same for them, Iblis addresses them. Hearing him, they come to loathe themselves, and then they are called with the words of 40:10.",
            "bn": "দৃশ্যটি আগের যুগের আলিমেরা একাধিকভাবে বর্ণনা করেছেন। তাবারীর আনা বর্ণনায় 'আমির শা'বী বলেন, কিয়ামতের দিন দুজন বক্তা দাঁড়াবেন। ইবলীস দাঁড়াবে নিজের দলের মাঝে, আর এই কথাগুলো বলবে। 'ঈসা (আঃ) দেবেন সেই জবাব, যা এসেছে ৫:১১৬ থেকে ৫:১১৮ আয়াতে। মুহাম্মাদ ইবন কা'ব কুরাযীর কথা তাবারী ও ইবন কাসীর দুজনেই এনেছেন। তিনি ভাষণটিকে জুড়ে দেন আগের আয়াতের সঙ্গে। জাহান্নামবাসীরা যখন বলে ফেলেছে যে অস্থিরতা আর সবর তাদের জন্য সমান, তখন ইবলীস তাদের উদ্দেশে কথা বলে। তা শুনে নিজেদের উপরই তাদের ঘৃণা ধরে যায়, আর তখন ৪০:১০ আয়াতের কথায় তাদের ডাক দেওয়া হয়।"
          },
          {
            "en": "Some reports add a setting that the verse does not mention. Al-Hasan, in at-Tabari and al-Qurtubi, and Muqatil, in al-Baghawi, speak of a pulpit of fire, or in the Fire. These are the words of early commentators, not a hadith; they are named here without a grading, and nothing is built on them. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi also carry a narration about intercession, traced to the Prophet ﷺ through 'Uqba ibn 'Amir (RA), in which this verse appears. It too is only mentioned here, ungraded.",
            "bn": "কিছু বর্ণনায় এমন দৃশ্যপট আছে, যার উল্লেখ আয়াতে নেই। তাবারী ও কুরতুবীতে হাসান, আর বাগাভীতে মুকাতিল এক মিম্বরের কথা বলেন, আগুনের তৈরি বা আগুনের ভেতরে। এগুলো আগের যুগের মুফাসসিরদের কথা, হাদীস নয়। এখানে শুধু নামসহ উল্লেখ করা হলো, মান বলা হলো না, এর উপর কোনো কথাও দাঁড় করানো হলো না। তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী শাফা'আত নিয়ে আরেকটি বর্ণনা আনেন, যা 'উকবা ইবন 'আমির (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো। তাতে এ আয়াতটি আছে। সেটিও এখানে কেবল উল্লেখ করা হলো, মান বলা ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Kept, a Promise Broken",
          "bn": "এক ওয়াদা সত্য, আরেকটি ভাঙা"
        },
        "p": [
          {
            "en": "Inna llaha wa'adakum wa'da l-haqqi wa-wa'adtukum fa-akhlaftukum: Allah promised you the promise of truth, and I promised you and failed you. What had Allah promised? Ibn Kathir answers: safety and deliverance in following His messengers, spoken on their tongues, and it was a true promise. Al-Qurtubi lists the raising of the dead, the Garden, the Fire, the reward of the obedient and the punishment of the disobedient. At-Tabari reads it more narrowly, for the audience in front of Iblis: Allah promised you followers the Fire, and He has kept His word to you. As-Sa'di names what was lost: had you obeyed Him, you would have reached the great success.",
            "bn": "ইন্নাল্লাহা ওয়া'আদাকুম ওয়া'দাল হাক্কি ওয়া ওয়া'আদতুকুম ফাআখলাফতুকুম: আল্লাহ তোমাদের সত্য ওয়াদা দিয়েছিলেন, আর আমিও ওয়াদা দিয়েছিলাম, কিন্তু তা রাখিনি। আল্লাহর ওয়াদাটা কী ছিল? ইবন কাসীরের জবাব: রাসূলদের অনুসরণে মুক্তি ও নিরাপত্তা, যা রাসূলদের মুখেই জানানো হয়েছিল, আর সে ওয়াদা ছিল সত্য। কুরতুবী গুনে দেন: পুনরুত্থান, জান্নাত, জাহান্নাম, অনুগতের সওয়াব আর অবাধ্যের শাস্তি। তাবারীর পাঠ আরও নির্দিষ্ট, ইবলীসের সামনের শ্রোতাদের জন্য: হে অনুসারীরা, আল্লাহ তোমাদের আগুনের ওয়াদা দিয়েছিলেন, আর তা পূর্ণ করেছেন। কী হাতছাড়া হলো, সা'দী সেটা বলেন: তাঁর কথা মানলে তোমরা মহাসাফল্য পেয়ে যেতে।"
          },
          {
            "en": "Satan's own promise is described in different ways. At-Tabari says he promised them help and then failed them. Al-Qurtubi and al-Muyassar say he promised that there would be no raising and no requital; al-Baghawi also reports this, as something that is said. As-Sa'di puts it broadly: he promised them good, and the false hopes he gave them did not come about and never will. Ibn Kathir sets 4:120 beside the line, on Satan's promises as nothing but delusion; the reflections on 4:118 to 4:120 and on 17:64 take that up.",
            "bn": "শয়তানের নিজের ওয়াদাটা কী ছিল, তার বর্ণনা একেক তাফসীরে একেক রকম। তাবারী বলেন, সে তাদের সাহায্যের ওয়াদা দিয়েছিল, পরে তা রাখেনি। কুরতুবী ও মুয়াসসার বলেন, তার ওয়াদা ছিল পুনরুত্থানও হবে না, প্রতিদানও হবে না। বাগাভীও কথাটা আনেন, তবে 'বলা হয়' বলে। সা'দী বলেন ব্যাপক অর্থে: সে তাদের ভালোর ওয়াদা দিয়েছিল, কিন্তু যে মিথ্যা আশা সে দেখিয়েছিল তা পূরণ হয়নি, হবেও না। ইবন কাসীর এর পাশে রাখেন ৪:১২০ আয়াত, যেখানে শয়তানের ওয়াদাকে ধোঁকা ছাড়া আর কিছু বলা হয়নি। সে কথা আছে ৪:১১৮ থেকে ৪:১২০ আর ১৭:৬৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Proof, No Compulsion",
          "bn": "না ছিল দলিল, না ছিল জোর"
        },
        "p": [
          {
            "en": "Wa-ma kana liya 'alaykum min sultan: I had no authority over you. The commentators differ over what sultan means here. At-Tabari takes it as proof: I had no argument to show you that what I promised was true. Ibn Kathir agrees and adds a contrast, that the messengers had brought you proofs and sound evidence, and you went against them. As-Sa'di also reads it as argument. Others hear force: Ibn Zayd, in at-Tabari, explains it as power to compel you. Al-Muyassar joins both senses, no strength to force you and no proof either. Al-Baghawi first gives wilaya, charge over someone, then reports the sense of proof.",
            "bn": "ওয়া মা কানা লিয়া 'আলাইকুম মিন সুলতান: তোমাদের উপর আমার কোনো সুলতান ছিল না। এখানে সুলতান মানে কী, তা নিয়ে মুফাসসিরদের মত এক নয়। তাবারীর মতে এর মানে দলিল: আমার ওয়াদা যে সত্য, তা প্রমাণ করার মতো কোনো যুক্তি আমার ছিল না। ইবন কাসীরও তাই বলেন, আর একটি তুলনা যোগ করেন: রাসূলেরা তো তোমাদের কাছে দলিল ও সঠিক প্রমাণ এনেছিলেন, তোমরা তাঁদের বিরোধিতা করেছ। সা'দীও একে যুক্তি অর্থেই নেন। অন্যরা এতে শোনেন জোরের কথা। তাবারীতে ইবন যায়দের ব্যাখ্যা: এমন ক্ষমতা, যা দিয়ে তোমাদের বাধ্য করব। মুয়াসসার দুটোকে এক করেন: আমার পেছনে চলতে বাধ্য করার শক্তিও ছিল না, দলিলও না। বাগাভী প্রথমে বলেন বিলায়াত, মানে কারও উপর কর্তৃত্ব, তারপর দলিলের অর্থটিও আনেন।"
          },
          {
            "en": "As-Sa'di then sets this beside 16:100, where Satan's sultan is said to be over those who take him as an ally. The word, he explains, carries two meanings. Denied here is the authority of proof: he has no argument at all for what he calls to, only doubts and decoration. Affirmed there is his hold over his allies, a hold they gave him themselves. He has none over those who believe and rely on their Lord, as 16:99 says. The reflections on 15:42 and 16:100 follow the word further.",
            "bn": "এরপর সা'দী কথাটিকে রাখেন ১৬:১০০ আয়াতের পাশে, যেখানে বলা হয়েছে, যারা শয়তানকে বন্ধু বানায় তাদের উপর তার সুলতান আছে। তাঁর ব্যাখ্যা, শব্দটির অর্থ দুই রকম। এখানে যা অস্বীকার করা হয়েছে তা দলিলের জোর। সে যেদিকে ডাকে, তার পক্ষে তার কোনো যুক্তিই নেই, আছে শুধু সন্দেহ আর সাজসজ্জা। ওখানে যা সাব্যস্ত হয়েছে তা নিজের বন্ধুদের উপর তার দখল, আর এ দখল তারা নিজেরাই তাকে দিয়েছে। যারা ঈমান আনে আর রবের উপর ভরসা করে, তাদের উপর তার কোনো সুলতান নেই, যেমন ১৬:৯৯ আয়াতে আছে। শব্দটি নিয়ে আরও কথা আছে ১৫:৪২ ও ১৬:১০০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only That I Called You",
          "bn": "আমি তো শুধু ডেকেছিলাম"
        },
        "p": [
          {
            "en": "Illa an da'awtukum fa-stajabtum li: except that I called you, and you answered me. At-Tabari, al-Baghawi and al-Qurtubi all note that this except does not carve anything out of what came before. It breaks away from it and means but. So the call is not a small authority he had after all; he had none, but he called. At-Tabari gives an everyday example: I did not hit him, except that he is a fool. He also fills in the content of the call: I called you to obey me and to disobey Allah.",
            "bn": "ইল্লা আন দা'আওতুকুম ফাস্তাজাবতুম লী: তবে আমি তোমাদের ডেকেছি, আর তোমরা আমার ডাকে সাড়া দিয়েছ। তাবারী, বাগাভী ও কুরতুবী তিনজনেই বলেন, এই 'তবে' আগের কথা থেকে কিছু বাদ দিয়ে আলাদা করে না। এটি আগের কথা থেকে বিচ্ছিন্ন, এর মানে 'কিন্তু'। অর্থাৎ ডাকটা এমন নয় যে শেষমেশ তার সামান্য একটু ক্ষমতা ছিল। ক্ষমতা তার ছিলই না, কিন্তু সে ডেকেছিল। তাবারী রোজকার কথা থেকে উদাহরণ দেন: আমি তাকে মারিনি, তবে সে বোকা। ডাকটা কীসের ছিল, তাও তিনি বলে দেন: আমি তোমাদের ডেকেছি আমার আনুগত্যের দিকে আর আল্লাহর নাফরমানির দিকে।"
          },
          {
            "en": "Al-Qurtubi describes how the call works: I called you by whispering, and you answered me by your own choice. As-Sa'di has Satan say that this was the most he had: I called you to what I wanted and made it look fair, and you answered, following your whims and appetites. Ibn Kathir stresses how little it took, for they answered on the bare call. In each explanation the step from hearing to doing belongs to the hearer; the reflection on 34:21 follows the same point.",
            "bn": "ডাকটা কীভাবে কাজ করে, কুরতুবী তা বলেন: আমি তোমাদের ডেকেছি কুমন্ত্রণা দিয়ে, আর তোমরা সাড়া দিয়েছ নিজেদের ইচ্ছায়। সা'দীর ভাষায় শয়তান বলছে, আমার দৌড় এতটুকুই ছিল: আমি যা চাই সেদিকে ডেকেছি, তা সুন্দর করে সাজিয়েছি, আর তোমরা নিজেদের খেয়াল ও কামনার পেছনে চলে সাড়া দিয়েছ। কত অল্পেই কাজ হয়ে গিয়েছিল, ইবন কাসীর সেদিকে নজর টানেন: শুধু ডাকটুকু শুনেই তারা সাড়া দিয়েছিল। প্রতিটি ব্যাখ্যায় শোনা থেকে করা পর্যন্ত পা ফেলাটা শ্রোতার নিজের কাজ। ৩৪:২১ আয়াতের আলোচনাও এই কথাই ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Blame Is Sent",
          "bn": "দোষের আঙুল কার দিকে"
        },
        "p": [
          {
            "en": "Fa-la talumuni wa-lumu anfusakum: so do not blame me, but blame yourselves. At-Tabari completes it: for your having answered me. Ibn Kathir gives the reason, that the fault is theirs, since they went against the proofs and followed him merely because he called them to falsehood. Al-Qurtubi: since you came to me without a proof. This explains why the followers must answer for themselves. It does not clear Satan, whom as-Sa'di calls, as he opens this verse, the cause of every evil that happens in the world. Of the two sides, as-Sa'di says, each has his share of the punishment.",
            "bn": "ফালা তালূমূনী ওয়া লূমূ আনফুসাকুম: কাজেই আমাকে দোষ দিয়ো না, নিজেদেরই দোষ দাও। তাবারী কথাটা পূর্ণ করেন: তোমরা যে আমার ডাকে সাড়া দিয়েছ, সে জন্য। কারণটা বলেন ইবন কাসীর: দোষ তাদেরই, কারণ তারা দলিলের বিরোধিতা করেছে, আর সে বাতিলের দিকে ডেকেছে বলেই তার পেছনে চলেছে। কুরতুবী বলেন, কারণ তোমরা কোনো দলিল ছাড়াই আমার কাছে এসেছিলে। অনুসারীদের কেন নিজের জবাব নিজেকে দিতে হবে, এতে সেটাই বোঝা যায়। শয়তান এতে দায়মুক্ত হয় না। এ আয়াতের ব্যাখ্যার শুরুতেই সা'দী তাকে বলেন জগতে যত মন্দ ঘটে, তার সবকিছুর কারণ। সা'দী বলেন, দুই পক্ষের প্রত্যেকেরই আযাবে ভাগ আছে।"
          },
          {
            "en": "One sound narration, which none of the commentaries read here attaches to this verse, speaks of the same blame while something can still be done. In Sahih Muslim (2577), Abu Dharr (RA) relates from the Prophet ﷺ that Allah tells His servants He forgives all sins, so let them ask His forgiveness; and at its end, that whoever finds other than good should blame only himself. Its closing words are quoted in the reflection on 41:46. There, pardon is offered first. Here, the speaker has nothing to offer.",
            "bn": "একটি সহীহ বর্ণনা একই দোষের কথা বলে, তবে এমন সময়ে, যখন এখনো কিছু করার আছে। এখানে দেখা কোনো তাফসীর একে এ আয়াতের সঙ্গে জুড়ে দেয়নি। সহীহ মুসলিমে (২৫৭৭) আবু যার (রাঃ) নবী ﷺ থেকে বর্ণনা করেন, আল্লাহ তাঁর বান্দাদের বলেন যে তিনি সব গুনাহ মাফ করেন, তাই তারা যেন তাঁর কাছে মাফ চায়। আর শেষে বলেন, যে ভালো ছাড়া অন্য কিছু পাবে, সে যেন কেবল নিজেকেই দোষ দেয়। শেষের কথাগুলোর উদ্ধৃতি আছে ৪১:৪৬ আয়াতের আলোচনায়। সেখানে আগে আসে ক্ষমার কথা। আর এখানে যে বলছে, তার দেওয়ার মতো কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Answers the Other's Cry",
          "bn": "কেউ কারও ফরিয়াদে সাড়া দেবে না"
        },
        "p": [
          {
            "en": "Ma ana bi-musrikhikum wa-ma antum bi-musrikhiyya: I cannot answer your cry for help, nor can you answer mine. Al-Qurtubi sorts out the word family: the one who cries out is asking for help, and the musrikh is the one who comes to his aid. At-Tabari explains the verb in the same way. From Ibn 'Abbas he reports the sense as: you are of no benefit to me, and I am of none to you. Ibn Kathir spells out both sides: I cannot rescue you from what you are in, and you cannot rescue me from the punishment I am in.",
            "bn": "মা আনা বিমুসরিখিকুম ওয়া মা আনতুম বিমুসরিখিয়্যা: আমি তোমাদের ফরিয়াদে সাড়া দিতে পারব না, তোমরাও আমার ফরিয়াদে পারবে না। শব্দটির পরিবার খুলে দেখান কুরতুবী: যে চিৎকার করে, সে সাহায্য চায়। আর মুসরিখ হলো সে, যে সাহায্য নিয়ে এগিয়ে আসে। তাবারীও ক্রিয়াটির একই অর্থ করেন। ইবন 'আব্বাস থেকে তিনি অর্থটা আনেন এভাবে: তোমরা আমার কোনো উপকারে আসবে না, আমিও তোমাদের কোনো উপকারে আসব না। ইবন কাসীর দুই দিকই খুলে বলেন: তোমরা যাতে আছ তা থেকে আমি তোমাদের উদ্ধার করতে পারব না, আর আমি যে আযাবে আছি তা থেকে তোমরাও আমাকে পারবে না।"
          },
          {
            "en": "Two accepted recitations of the last word are given by al-Baghawi and al-Qurtubi, bi-musrikhiyya for most reciters and bi-musrikhiyyi for Hamza, both traced to the same original form. What the clause removes is the last thing an alliance might still offer. In 14:21 the weak asked their leaders whether they could avail them anything. Here Iblis, whom they obeyed, gives his answer though nobody in the verse has asked. On at-Tabari's reading he had promised them help; that promise ends here, with the helper in need of help.",
            "bn": "শেষ শব্দটির দুটি স্বীকৃত কিরাআত বাগাভী ও কুরতুবী উল্লেখ করেন: অধিকাংশ কারীর পাঠে বিমুসরিখিয়্যা, হামযার পাঠে বিমুসরিখিয়্যি, আর দুটোরই মূল রূপ এক। জোট থেকে শেষ যেটুকু পাওয়ার আশা থাকতে পারত, এ বাক্য সেটুকুও সরিয়ে নেয়। ১৪:২১ আয়াতে দুর্বলরা নেতাদের জিজ্ঞেস করেছিল, তারা কোনো কাজে আসবে কি না। এখানে জবাব দিচ্ছে সে, যার কথা তারা মেনে চলত, অথচ আয়াতে কেউ তাকে জিজ্ঞেসও করেনি। তাবারীর পাঠে সে তাদের সাহায্যের ওয়াদা দিয়েছিল। সেই ওয়াদা এখানে এসে শেষ হয়, আর সাহায্যকারী নিজেই তখন সাহায্যের মুখাপেক্ষী।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Says He Denied",
          "bn": "সে কী অস্বীকার করছে"
        },
        "p": [
          {
            "en": "Inni kafartu bima ashraktumuni min qabl: I disbelieved in your associating me before. At-Tabari explains: I have denied being a partner to Allah in the worship you gave me, before, in the world. From Ibn 'Abbas he reports that the associating is the worship of him. Al-Baghawi has him disown being made a partner in Allah's worship, and as-Sa'di adds that obedience to him was never due. Al-Qurtubi and al-Muyassar speak of being made Allah's partner in obedience. From Ibn Jurayj, al-Qurtubi reports: today I disbelieve in the shirk you used to claim in the world.",
            "bn": "ইন্নী কাফারতু বিমা আশরাকতুমূনি মিন কাবল: তোমরা যে আগে আমাকে শরীক করেছিলে, আমি তা অস্বীকার করি। তাবারীর ব্যাখ্যা: আগে, দুনিয়ায়, তোমরা যে ইবাদত আমাকে দিয়েছিলে, তাতে আমি আল্লাহর শরীক হওয়ার কথা অস্বীকার করেছি। ইবন 'আব্বাস থেকে তিনি আনেন, এই শরীক করা মানে তার ইবাদত করা। বাগাভীর ব্যাখ্যায় আল্লাহর ইবাদতে তাকে যে শরীক বানানো হয়েছিল, সে তার সঙ্গে সম্পর্ক ছিন্ন করে। সা'দী যোগ করেন, তার আনুগত্য কখনো কারও উপর ওয়াজিব ছিল না। কুরতুবী ও মুয়াসসার বলেন আনুগত্যে আল্লাহর শরীক বানানোর কথা। ইবন জুরাইজ থেকে কুরতুবী আনেন: দুনিয়ায় তোমরা যে শিরকের দাবি করতে, আজ আমি তা অস্বীকার করি।"
          },
          {
            "en": "Qatada's view is reported in different forms. At-Tabari has from him an admission: I disobeyed Allah before you did. Al-Qurtubi has only: I disobeyed Allah. Ibn Kathir has: because of your having associated me before. Al-Hasan, in at-Tabari, and ath-Thawri, in al-Qurtubi, explain the associating as their obeying him in the world. Ibn Kathir gives more weight to at-Tabari's reading and supports it with 46:5, 46:6 and 19:82, where those who were worshipped deny that worship.",
            "bn": "কাতাদার মত ভিন্ন ভিন্ন রূপে বর্ণিত হয়েছে। তাবারী তাঁর থেকে আনেন এক স্বীকারোক্তি: তোমাদের আগে আমিই আল্লাহর নাফরমানি করেছি। কুরতুবী আনেন শুধু এটুকু: আমি আল্লাহর নাফরমানি করেছি। ইবন কাসীর আনেন: কারণ তোমরা আগে আমাকে শরীক করেছিলে। তাবারীতে হাসান আর কুরতুবীতে সাওরীর ব্যাখ্যায় এই শরীক করা মানে দুনিয়ায় তাকে মেনে চলা। ইবন কাসীরের কাছে তাবারীর পাঠই বেশি ওজনদার। তিনি এর সমর্থনে আনেন ৪৬:৫, ৪৬:৬ ও ১৯:৮২ আয়াত, যেখানে যাদের ইবাদত করা হতো তারাই সে ইবাদত অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Now, While It Helps",
          "bn": "কথাটা এখনই শোনার"
        },
        "p": [
          {
            "en": "Inna z-zalimina lahum 'adhabun alim: the wrongdoers have a painful punishment. At-Tabari reads them as those who disbelieve in Allah, Ibn Kathir as those who turned from truth to falsehood, as-Sa'di as those who wronged themselves by obeying Satan. This needs saying plainly. The verse describes people of the Hereafter, after Allah's judgement, only as the text describes them. It licenses nothing against any living person or community, and nobody alive may be named as one of them. Nor is blame yourselves a line to throw at someone who has been wronged; it is Satan's reply to those who chose to follow him.",
            "bn": "ইন্নায যালিমীনা লাহুম 'আযাবুন আলীম: যালিমদের জন্য আছে যন্ত্রণাদায়ক আযাব। তাবারীর মতে এরা আল্লাহকে অস্বীকারকারী। ইবন কাসীরের মতে এরা সত্য থেকে মুখ ফিরিয়ে বাতিলের পেছনে চলা মানুষ। সা'দীর মতে এরা শয়তানের আনুগত্য করে নিজেদের উপর যুলুম করেছে। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহর ফায়সালার পরের, আখিরাতের কিছু মানুষের বর্ণনা দেয়, আর তা ঠিক ততটুকুই, যতটুকু আয়াতে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, জীবিত কাউকে তাদের একজন বলে চিহ্নিতও করা যাবে না। 'নিজেদের দোষ দাও' কথাটাও যার উপর যুলুম হয়েছে তার দিকে ছুড়ে দেওয়ার নয়। এ হলো শয়তানের জবাব, তাদের প্রতি যারা নিজেরাই তার পেছনে চলেছিল।"
          },
          {
            "en": "Ibn Zayd calls Iblis here an evil speaker who tells the truth, and asks whether anyone has seen a truthful speaker whom his truth did not help. Al-Qurtubi makes a like point: admitting the truth in the Fire is of no use, while in this world it is. He cites 9:102, where people who confessed their sins hear that perhaps Allah will turn to them, and says that perhaps, from Allah, is certain. As-Sa'di counts the warning as Allah's kindness. So while life lasts, ask a tempting call for its proof, seek refuge with Allah, and own your answer before Him.",
            "bn": "ইবন যায়দ এখানে ইবলীসকে বলেন মন্দ অথচ সত্যবাদী বক্তা। তারপর জিজ্ঞেস করেন, এমন সত্যবাদী কি তোমরা দেখেছ, যার সত্য তার কোনো কাজে আসেনি? কুরতুবীর কথাও কাছাকাছি: আগুনে গিয়ে সত্য স্বীকার করে লাভ নেই, লাভ আছে দুনিয়ায় করলে। তিনি আনেন ৯:১০২ আয়াত, যেখানে নিজেদের গুনাহ স্বীকার করা কিছু মানুষ শোনে, হয়তো আল্লাহ তাদের তাওবা কবুল করবেন। তিনি বলেন, আল্লাহর পক্ষ থেকে এই 'হয়তো' নিশ্চিত। সা'দীর চোখে এই সতর্কবাণীটাই আল্লাহর দয়া। তাই জীবন থাকতেই লোভ দেখানো ডাকের কাছে প্রমাণ চান, আল্লাহর আশ্রয় নিন, আর তাঁর সামনে নিজের জবাবের দায় নিজে নিন।"
          }
        ]
      }
    ]
  },
  "14:24-26": {
    "sections": [
      {
        "h": {
          "en": "After the Ashes, a Tree",
          "bn": "ছাইয়ের পরে একটি গাছ"
        },
        "p": [
          {
            "en": "Earlier in the surah, 14:18 likened the deeds of those who disbelieve in their Lord to ashes that the wind blows hard on a stormy day. Al-Qurtubi reads 14:24 as the answer to that picture: having struck the parable of the disbelievers' deeds, Allah now strikes the parable of the believers' words. Between the ashes and the tree stands 14:23, where the believers enter gardens and their greeting is peace.",
            "bn": "এর আগে ১৪:১৮ আয়াতে রবকে অস্বীকারকারীদের আমলকে তুলনা করা হয়েছে ছাইয়ের সঙ্গে, ঝড়ের দিনে বাতাস যাকে প্রচণ্ড বেগে উড়িয়ে নেয়। কুরতুবী ১৪:২৪ আয়াতকে পড়েন সেই ছবির জবাব হিসেবে। কাফিরদের আমলের উপমা দেওয়ার পর আল্লাহ এবার দিচ্ছেন মুমিনদের কথার উপমা। ছাই আর গাছের মাঝখানে আছে ১৪:২৩ আয়াত। সেখানে মুমিনরা জান্নাতে প্রবেশ করে, আর তাদের অভিবাদন হয় সালাম।"
          },
          {
            "en": "The verse opens with alam tara, have you not seen. At-Tabari takes it as spoken to the Prophet ﷺ: have you not seen, O Muhammad, with the eye of your heart, and so come to know how Allah has drawn a likeness. Al-Baghawi and the Muyassar render it have you not known. Al-Baghawi defines a mathal as a saying that passes from mouth to mouth to liken one thing to another. At-Tabari adds a point of syntax: the tree is good of fruit, and the word fruit is left unsaid because naming the tree is enough for those who hear.",
            "bn": "আয়াতের শুরু আলাম তারা দিয়ে: তুমি কি দেখোনি? তাবারীর মতে কথাটি নবী ﷺ-এর প্রতি। হে মুহাম্মাদ, অন্তরের চোখে কি দেখোনি, আর জানোনি আল্লাহ কীভাবে একটি দৃষ্টান্ত দাঁড় করিয়েছেন? বাগাভী আর মুয়াসসার এর অর্থ করেন: তুমি কি জানো না? বাগাভী মাসালের সংজ্ঞাও দেন। মাসাল হলো লোকের মুখে মুখে চলা এমন কথা, যা দিয়ে এক জিনিসকে আরেক জিনিসের সঙ্গে মেলানো হয়। তাবারী ভাষার একটি সূক্ষ্ম দিকও দেখান। গাছটি উত্তম তার ফলের কারণে। তবু ফল শব্দটি বলা হয়নি, কারণ গাছের নাম শুনলেই শ্রোতা ফলের কথা বুঝে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of the Word",
          "bn": "কালিমার তিন পাঠ"
        },
        "p": [
          {
            "en": "The best-known reading comes from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha, and at-Tabari, Ibn Kathir and al-Qurtubi all relay it: the good word is the testimony that there is no god but Allah, and the good tree is the believer. Its firm root, he said, is la ilaha illallah fixed in the believer's heart, and its branch in the sky means that by it the believer's deeds are raised to heaven. Ibn Kathir adds that ad-Dahhak, Sa'id ibn Jubayr, 'Ikrima, Qatada and others took the verse as a picture of the believer, his good speech and his righteous deeds.",
            "bn": "সবচেয়ে পরিচিত ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর, আলী ইবন আবী তালহার সূত্রে। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই তা এনেছেন। তাঁর মতে উত্তম কালিমা হলো এই সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই, আর উত্তম গাছ হলো মুমিন। দৃঢ় শিকড় মানে মুমিনের অন্তরে গেঁথে থাকা লা ইলাহা ইল্লাল্লাহ। আকাশে ছড়ানো শাখা মানে, এই কালিমার জোরেই মুমিনের আমল আসমানে তুলে নেওয়া হয়। ইবন কাসীর জানান, দাহহাক, সাঈদ ইবন জুবাইর, ইকরিমা, কাতাদা ও আরও অনেকে আয়াতটিকে দেখেছেন মুমিনের ছবি হিসেবে: মুমিন নিজে, তার উত্তম কথা আর তার নেক আমল।"
          },
          {
            "en": "Al-Qurtubi reports from Mujahid and Ibn Jurayj that it is iman, faith, and at-Tabari's own gloss agrees: by good, he says, is meant faith in Allah. Ar-Rabi' ibn Anas, in at-Tabari, calls it the parable of faith, whose firm root that never passes away is sincerity to Allah and whose branch in the sky is the fear of Allah. A third reading, from 'Atiyya al-'Awfi and ar-Rabi' as al-Qurtubi lists them, makes it the believer himself, from whom good speech and righteous deeds never stop rising.",
            "bn": "কুরতুবী মুজাহিদ ও ইবন জুরাইজ থেকে আনেন, এটি ঈমান। তাবারীর নিজের ব্যাখ্যাও তাই: উত্তম বলতে আল্লাহর প্রতি ঈমান। তাবারীর বর্ণনায় রাবী ইবন আনাস একে বলেন ঈমানের দৃষ্টান্ত। তার যে দৃঢ় শিকড় কখনো মুছে যায় না, তা আল্লাহর জন্য ইখলাস। আর আকাশে তার শাখা হলো আল্লাহর ভয়। তৃতীয় ব্যাখ্যায় কালিমা হলো মুমিন নিজেই, যার থেকে উত্তম কথা আর নেক আমল উঠতেই থাকে। কুরতুবী এ মত আতিয়্যা আওফী ও রাবীর নামে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Palm or a Tree of Paradise",
          "bn": "খেজুর গাছ, নাকি জান্নাতের গাছ"
        },
        "p": [
          {
            "en": "On the tree itself there is a real difference, and at-Tabari sets out both sides. Most said it is the date palm: Anas ibn Malik, Masruq, Mujahid, 'Ikrima and Qatada among them, and Ibn Kathir adds Ibn Mas'ud (RA). 'Ikrima's reason fits in a single clause: there is never a time without some benefit in it. Shu'ayb ibn al-Habhab tells how he went with Abu al-'Aliya to visit Anas, who had a tray of fresh dates brought and said: eat, Abu al-'Aliya, for this is from the tree Allah mentioned in His Book.",
            "bn": "গাছটি কোনটি, এ নিয়ে সত্যিকারের মতভেদ আছে, আর তাবারী দুই পক্ষই তুলে ধরেন। অধিকাংশের মতে এটি খেজুর গাছ। আনাস ইবন মালিক, মাসরূক, মুজাহিদ, ইকরিমা ও কাতাদা এ মতের লোক, আর ইবন কাসীর এ তালিকায় ইবন মাসঊদ (রাঃ)-এর নামও যোগ করেন। ইকরিমার যুক্তি এক কথায়: এ গাছে উপকার কখনো ফুরায় না। শুআইব ইবন হাবহাব বলেন, তিনি আবুল আলিয়ার সঙ্গে আনাস (রাঃ)-এর কাছে গিয়েছিলেন। আনাস এক থালা তাজা খেজুর আনিয়ে বললেন: খাও, আবুল আলিয়া। এ সেই গাছের ফল, যার কথা আল্লাহ তাঁর কিতাবে বলেছেন।"
          },
          {
            "en": "The other view comes from Ibn 'Abbas through Abu Zabyan: it is a tree in Paradise. At-Tabari, al-Baghawi and Ibn Kathir all record it. Al-Qurtubi relays a further report from Ibn 'Abbas that it is the coconut, and quotes as-Suhayli rejecting a coconut report ascribed to 'Ali, because the sound hadith of Ibn 'Umar names the palm. At-Tabari weighs the palm against the tree of Paradise and chooses the palm, and he gives his reason in a phrase: the report from the Messenger of Allah ﷺ about it is sound.",
            "bn": "অন্য মতটি ইবন আব্বাস (রাঃ)-এর, আবু যাবইয়ানের সূত্রে: এটি জান্নাতের একটি গাছ। তাবারী, বাগাভী ও ইবন কাসীর তিনজনই তা লিখেছেন। কুরতুবী ইবন আব্বাস থেকে আরেকটি বর্ণনা আনেন যে গাছটি নারকেল। আবার তিনি সুহাইলীর কথাও উদ্ধৃত করেন, যিনি আলী (রাঃ)-এর নামে চলা নারকেলের বর্ণনাটি নাকচ করেছেন। কারণ ইবন উমার (রাঃ)-এর সহীহ হাদীসে গাছটির নাম খেজুর। তাবারী খেজুর গাছ আর জান্নাতের গাছ দুটি মত মিলিয়ে দেখে খেজুর গাছকেই বেছে নেন। কারণটাও তিনি সংক্ষেপে বলেন: এ বিষয়ে রাসূলুল্লাহ ﷺ থেকে আসা বর্ণনাটি সহীহ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Ibn 'Umar Kept Back",
          "bn": "ইবন উমারের না-বলা উত্তর"
        },
        "p": [
          {
            "en": "Ibn Kathir quotes this report under the verse from al-Bukhari. In Sahih al-Bukhari (4698) 'Abdullah ibn 'Umar (RA) says: We were with the Messenger of Allah ﷺ and he said, 'Tell me of a tree that resembles, or is like, the Muslim man: its leaves do not fall, and not, and not, and not, and it gives its fruit at every time.' Ibn 'Umar said: It came to my mind that it was the palm, but I saw Abu Bakr and 'Umar not speaking, so I disliked to speak. When they said nothing, the Messenger of Allah ﷺ said, 'It is the palm.'",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনায় বর্ণনাটি বুখারী থেকে উদ্ধৃত করেন। সহীহ বুখারীতে (৪৬৯৮) আবদুল্লাহ ইবন উমার (রাঃ) বলেন: আমরা রাসূলুল্লাহ ﷺ-এর কাছে ছিলাম। তিনি বললেন, আমাকে এমন এক গাছের কথা বলো, যা মুসলিম মানুষের মতো, বা মুসলিম মানুষের সদৃশ। তার পাতা ঝরে না, এবং না, এবং না, এবং না। আর সে সব সময় তার ফল দেয়। ইবন উমার বলেন: আমার মনে এল, এটা খেজুর গাছ। কিন্তু দেখলাম আবু বকর ও উমার কিছু বলছেন না, তাই আমিও কথা বলা পছন্দ করলাম না। তাঁরা কিছু না বলায় রাসূলুল্লাহ ﷺ বললেন: এটা খেজুর গাছ।"
          },
          {
            "en": "Ibn 'Umar went on: When we stood up, I said to 'Umar, 'Father, by Allah, it had come to my mind that it was the palm.' He said, 'What kept you from speaking?' I said, 'I did not see you speaking, so I disliked to speak or say anything.' 'Umar said, 'That you had said it would be dearer to me than such and such.' The report is in al-Bukhari's Sahih, his own collection of what he judged sound. Its words 'it gives its fruit at every time' are the words of 14:25 itself.",
            "bn": "ইবন উমার আরও বলেন: আমরা উঠে আসার পর আমি উমারকে বললাম, আব্বা, আল্লাহর কসম, আমার মনে এসেছিল এটা খেজুর গাছ। তিনি বললেন, তাহলে বললে না কেন? আমি বললাম, আপনাদের কাউকে কথা বলতে দেখিনি, তাই কিছু বলা বা মুখ খোলা পছন্দ করিনি। উমার বললেন, তুমি যদি বলতে, তবে তা আমার কাছে অমুক অমুক জিনিসের চেয়েও প্রিয় হতো। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, যেখানে তিনি কেবল নিজের বিচারে সহীহ হাদীস রেখেছেন। এতে নবী ﷺ-এর মুখে সব সময় ফল দেওয়ার যে কথা, তা হুবহু ১৪:২৫ আয়াতের ভাষা।"
          },
          {
            "en": "Other routes of the same report add detail. In the wording through 'Abdullah ibn Dinar, which al-Baghawi and Ibn Kathir give, the people's thoughts went to the trees of the open country, and Ibn 'Umar felt too shy to speak. In the wording through Mujahid, which at-Tabari cites for his choice and which Ibn Kathir says both al-Bukhari and Muslim collected, the Prophet ﷺ had just been brought the pith of a palm, and Ibn 'Umar kept quiet because he was the youngest of the people there.",
            "bn": "একই বর্ণনার অন্য সূত্রগুলোতে আরও খুঁটিনাটি আছে। আবদুল্লাহ ইবন দীনারের সূত্রে, যা বাগাভী ও ইবন কাসীর এনেছেন, উপস্থিত লোকদের ভাবনা চলে গিয়েছিল খোলা প্রান্তরের নানা গাছের দিকে, আর ইবন উমার লজ্জায় চুপ ছিলেন। মুজাহিদের সূত্রে, যা তাবারী নিজের মতের পক্ষে আনেন, নবী ﷺ-এর কাছে তখন খেজুর গাছের মাথি আনা হয়েছিল। ইবন উমার চুপ ছিলেন, কারণ উপস্থিতদের মধ্যে তিনিই ছিলেন সবচেয়ে ছোট। ইবন কাসীর জানান, এ সূত্রটি বুখারী ও মুসলিম দুজনই বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long Is a Hin?",
          "bn": "হীন কত দিনের"
        },
        "p": [
          {
            "en": "Tu'ti ukulaha kulla hin: it gives its fruit at every hin. Al-Baghawi notes that in the language a hin is simply a time, then records how far apart the readings fall. Mujahid and 'Ikrima said a full year, since the palm bears once a year. Sa'id ibn Jubayr, Qatada and al-Hasan said six months, from the first showing of the fruit to its harvest, and this is also reported from Ibn 'Abbas. Some said four months. Sa'id ibn al-Musayyib said two months. Ar-Rabi' ibn Anas said every morning and evening.",
            "bn": "তু'তী উকুলাহা কুল্লা হীন: প্রতি হীনে সে তার ফল দেয়। বাগাভী বলেন, ভাষায় হীন মানে কেবল একটি সময়। তারপর তিনি দেখান, এখানে এর ব্যাখ্যা কত দূরে দূরে ছড়িয়ে আছে। মুজাহিদ ও ইকরিমার মতে পুরো এক বছর, কারণ খেজুর গাছ বছরে একবার ফল দেয়। সাঈদ ইবন জুবাইর, কাতাদা ও হাসানের মতে ৬ মাস, ফল প্রথম দেখা দেওয়া থেকে কেটে তোলা পর্যন্ত। ইবন আব্বাস (রাঃ) থেকেও এ কথা বর্ণিত। কারও মতে ৪ মাস। সাঈদ ইবনুল মুসাইয়িবের মতে দুই মাস। আর রাবী ইবন আনাসের মতে প্রতি সকাল ও সন্ধ্যা।"
          },
          {
            "en": "At-Tabari lists the same sides with their chains. From Ibn 'Abbas through Abu Zabyan comes morning and evening; from ad-Dahhak, every hour of night and day, in winter and summer; from Qatada and al-Hasan, between six months and seven. Several of the answers were given to people who had sworn an oath for a hin. 'Ikrima told 'Umar ibn 'Abd al-'Aziz that there is a hin no one can measure, citing 76:1, and a hin that can be measured, citing this verse, from one year to the next.",
            "bn": "তাবারী একই মতগুলো সনদসহ সাজান। আবু যাবইয়ানের সূত্রে ইবন আব্বাস (রাঃ) থেকে আসে সকাল ও সন্ধ্যা। দাহহাক থেকে আসে রাত-দিনের প্রতিটি ঘণ্টা, শীতে ও গ্রীষ্মে। কাতাদা ও হাসান থেকে আসে ৬ থেকে ৭ মাস। এর কয়েকটি উত্তর এসেছিল এমন লোকদের প্রশ্নে, যারা কোনো কিছু এক হীন পর্যন্ত করবে না বলে কসম খেয়েছিল। ইকরিমা উমার ইবন আবদুল আযীযকে বলেছিলেন, এক হীন আছে যা কেউ মাপতে পারে না, যেমন ৭৬:১ আয়াতে। আরেক হীন মাপা যায়, যেমন এই আয়াতে: এক বছর থেকে পরের বছর।"
          },
          {
            "en": "The commentators then choose. At-Tabari prefers morning and evening and every hour, because the fruit stands for the believer's deeds and speech, which are raised to Allah every day, not once a year, and a likeness cannot differ in meaning from what it likens. Ibn Kathir reaches the same end from the context: the believer is like a tree that always has fruit, summer or winter, night or day. Al-Qurtubi keeps a year for oaths and notes that Abu Hanifa took six months, but he also quotes an-Nahhas: the sayings are close, not contradictory.",
            "bn": "এরপর মুফাসসিররা নিজেদের মত বেছে নেন। তাবারী পছন্দ করেন সকাল-সন্ধ্যা ও প্রতিটি মুহূর্তের মত। কারণ ফলটি মুমিনের আমল ও কথার প্রতীক, আর তা আল্লাহর কাছে ওঠে প্রতিদিন, বছরে একবার নয়। আর যে জিনিসের উপমা দেওয়া হয়, উপমা অর্থে তার বিপরীত হতে পারে না। ইবন কাসীরও প্রসঙ্গ দেখে একই সিদ্ধান্তে আসেন। মুমিন এমন গাছের মতো, যাতে শীতে-গ্রীষ্মে, রাতে-দিনে সব সময় ফল থাকে। কুরতুবী কসমের মাসআলায় এক বছর ধরেন, আর জানান আবু হানীফা ধরেছেন ৬ মাস। তবে তিনি নাহহাসের কথাও আনেন: মতগুলো কাছাকাছি, পরস্পরবিরোধী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Root, Trunk and Branch",
          "bn": "শিকড়, কাণ্ড আর শাখা"
        },
        "p": [
          {
            "en": "Bi-idhni rabbiha, by the leave of its Lord. At-Tabari glosses it as by its Lord's command; Ibn Kathir reads it as fruit that comes complete, good, abundant and pure. The Muyassar and as-Sa'di then carry the image across to faith. The tree of faith, as-Sa'di puts it, has its root firm in the believer's heart as knowledge and conviction. Its branches are good words, righteous deeds, pleasing character and fine manners, always rising to Allah, and what it yields benefits the believer and benefits others too.",
            "bn": "বি-ইযনি রাব্বিহা: তার রবের অনুমতিতে। তাবারী এর অর্থ করেন, রবের আদেশে। ইবন কাসীরের পাঠে এর মানে, ফল আসে পূর্ণ, সুন্দর, প্রচুর আর পবিত্র হয়ে। মুয়াসসার আর সা'দী এখান থেকে ছবিটা নিয়ে যান ঈমানের দিকে। সা'দী বলেন, ঈমানের গাছের শিকড় মুমিনের অন্তরে দৃঢ়ভাবে বসে থাকে জ্ঞান ও বিশ্বাস হয়ে। তার শাখা হলো উত্তম কথা, নেক আমল, পছন্দনীয় চরিত্র আর সুন্দর আদব, যা সব সময় আল্লাহর দিকে উঠতে থাকে। আর এ গাছ যা ফলায়, তাতে মুমিনের নিজের উপকার হয়, অন্যদেরও উপকার হয়।"
          },
          {
            "en": "Al-Baghawi explains why faith is likened to a tree at all. A tree is only a tree with three things, a deep root, a standing trunk and a high branch, and faith is only complete with three: assent in the heart, a word on the tongue and action with the limbs. He ties the rising branch to 35:10: to Him ascends the good word. The verse closes, and Allah strikes parables for people that they may remember. As-Sa'di sees a mercy in the method itself, since a parable brings what the mind grasps near through what the senses know.",
            "bn": "ঈমানকে গাছের সঙ্গে কেন তুলনা করা হলো, বাগাভী তা ব্যাখ্যা করেন। তিনটি জিনিস না থাকলে গাছ গাছ হয় না: গভীর শিকড়, খাড়া কাণ্ড আর উঁচু শাখা। ঈমানও তিনটি জিনিস ছাড়া পূর্ণ হয় না: অন্তরে বিশ্বাস, মুখে স্বীকৃতি আর অঙ্গপ্রত্যঙ্গে আমল। ওপরে ওঠা শাখাকে তিনি মেলান ৩৫:১০ আয়াতের সঙ্গে: তাঁর দিকেই ওঠে উত্তম কথা। আয়াত শেষ হয় এভাবে: আল্লাহ মানুষের জন্য দৃষ্টান্ত দেন, যাতে তারা উপদেশ নেয়। সা'দী এই পদ্ধতিতেই রহমত দেখেন। বুদ্ধি দিয়ে যা বুঝতে হয়, উপমা তাকে চোখে দেখা জিনিসের মাধ্যমে কাছে এনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Uprooted, With Nowhere to Settle",
          "bn": "উপড়ানো, থিতু হওয়ার জায়গা নেই"
        },
        "p": [
          {
            "en": "The second parable answers the first. For at-Tabari and al-Baghawi the bad word is shirk, and 'Ali ibn Abi Talha's report from Ibn 'Abbas makes shirk the word and the one who commits it the tree. The Muyassar and as-Sa'di call it the word of kufr. On the tree, most named the colocynth, at-Tabari says, and Anas called it ash-shiryan. Ibn 'Abbas, through Abu Zabyan, said it is a likeness only, a tree never created on the face of the earth. Al-Baghawi and al-Qurtubi also record garlic, and kushuth, which al-Qurtubi describes as having no leaves and no roots in the ground.",
            "bn": "দ্বিতীয় উপমাটি প্রথমটির জবাব। তাবারী ও বাগাভীর মতে মন্দ কালিমা হলো শিরক। ইবন আব্বাস (রাঃ) থেকে আলী ইবন আবী তালহার বর্ণনায় শিরক হলো কালিমা, আর শিরককারী হলো গাছ। মুয়াসসার ও সা'দী একে বলেন কুফরের কালিমা। গাছটি কোনটি? তাবারী বলেন, অধিকাংশের মতে মাকাল, আরবিতে হানযাল। আনাস (রাঃ) একে বলেছেন শারইয়ান। আবু যাবইয়ানের সূত্রে ইবন আব্বাস বলেছেন, এটি কেবলই একটি উপমা। এমন কোনো গাছ পৃথিবীর বুকে সৃষ্টিই করা হয়নি। বাগাভী ও কুরতুবী রসুন আর কুশূসের কথাও উল্লেখ করেন। কুরতুবীর বর্ণনায় কুশূসের পাতা নেই, মাটিতে শিকড়ও নেই।"
          },
          {
            "en": "A report from Anas raises both trees to the Prophet ﷺ: brought a dish of dates, he recited the two parables and said the good tree is the palm and the bad tree the colocynth. At-Tirmidhi records it (3119), then judges the version that stops at Anas more sound, adding that only Hammad ibn Salama raised it to the Prophet; al-Qurtubi passes on the same verdict. At-Tabari therefore keeps the question open: if the report is sound, no other view may be held, and if not, it is a tree with the description Allah gave it.",
            "bn": "আনাস (রাঃ)-এর একটি বর্ণনা দুটি গাছের পরিচয়ই নবী ﷺ-এর কথা হিসেবে আনে। তাঁর কাছে এক থালা খেজুর আনা হলে তিনি দুই উপমার আয়াত পড়েন, আর বলেন উত্তম গাছ খেজুর গাছ, মন্দ গাছ মাকাল। তিরমিযী বর্ণনাটি এনেছেন (৩১১৯)। তারপর তিনি রায় দেন, আনাস পর্যন্ত থেমে যাওয়া সংস্করণটিই বেশি সহীহ। তিনি আরও বলেন, হাম্মাদ ইবন সালামা ছাড়া আর কেউ একে নবী ﷺ পর্যন্ত পৌঁছাননি। কুরতুবীও তিরমিযীর এই রায় তুলে দেন। তাই তাবারী প্রশ্নটি খোলা রাখেন। বর্ণনাটি সহীহ হলে অন্য কোনো মত চলবে না। আর সহীহ না হলে এটি সেই গাছ, যার গুণ আল্লাহ বর্ণনা করেছেন।"
          },
          {
            "en": "That description is the point. Ijtuththat, at-Tabari explains, means torn out entirely, and Qatada glosses it the same way. Ma laha min qarar: it has no root in the ground on which to stand. So, at-Tabari concludes, the disbeliever's kufr and his disobedience have no firmness on earth and no ascent to heaven. Qatada tells of a man of knowledge asked about the bad word, who said: I know of no resting place for it on earth, nor any ascent in heaven, except that it clings to its speaker's neck until he meets the Resurrection with it.",
            "bn": "আসল কথা ওই গুণেই। তাবারী বলেন, ইজতুসসাত মানে সমূলে উপড়ে ফেলা, আর কাতাদাও একই অর্থ করেন। মা লাহা মিন কারার: মাটিতে তার এমন কোনো শিকড় নেই, যার ওপর সে দাঁড়াতে পারে। তাবারীর সিদ্ধান্ত, কাফিরের কুফর আর তার নাফরমানির না আছে জমিনে স্থিতি, না আছে আসমানে ওঠার পথ। কাতাদা এক আলিমের কথা বলেন, যাঁকে মন্দ কালিমা সম্পর্কে জিজ্ঞেস করা হয়েছিল। তিনি বলেছিলেন: জমিনে এর কোনো ঠাঁই আমি জানি না, আসমানে ওঠার কোনো পথও না। শুধু এটুকু জানি, এটা বক্তার গলায় লেগে থাকে, যতক্ষণ না সে তা নিয়েই কিয়ামতে হাজির হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness, Not a Label",
          "bn": "উপমা, কারও গায়ের তকমা নয়"
        },
        "p": [
          {
            "en": "Several commentators move from the word to the person. The Muyassar says the disbeliever has no firmness and no good in him, and Ibn Kathir that no deed of his ascends or is accepted. The verse describes what it describes, a word and the tree it is likened to, and it licenses nothing against any living person or community. As-Sa'di, who counts acts of disobedience alongside the word of kufr, turns the parable back on the reader's own tongue.",
            "bn": "কয়েকজন মুফাসসির কালিমা থেকে মানুষের কথায় যান। মুয়াসসার বলে, কাফিরের কোনো স্থিতি নেই, তার মধ্যে কোনো কল্যাণও নেই। ইবন কাসীর বলেন, তার কোনো আমল ওপরে ওঠে না, কবুলও হয় না। আয়াতটি কেবল তা-ই বর্ণনা করে যা তাতে আছে: একটি কালিমা, আর যে গাছের সঙ্গে তার তুলনা। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। সা'দী কুফরের কালিমার পাশে গুনাহকেও গোনেন। তাতে উপমাটি ফিরে আসে পাঠকের নিজের জিহ্বার দিকে।"
          },
          {
            "en": "The next verse carries the root into a harder season: in 14:27 Allah keeps firm those who believe with the firm word, in this life and in the Hereafter, and what is narrated on it belongs to that verse. Here the work is earlier and daily. Ibn Kathir's believer is one for whom a righteous deed is raised through the hours of the night and the ends of the day. And 'Umar's words to his son show how much a true answer, held back out of shyness, would have been worth to him.",
            "bn": "পরের আয়াত শিকড়টিকে নিয়ে যায় আরও কঠিন এক ঋতুতে। ১৪:২৭ আয়াতে আল্লাহ মুমিনদের সুদৃঢ় বাণী দিয়ে অবিচল রাখেন, দুনিয়ার জীবনেও, আখিরাতেও। সে বিষয়ে যা বর্ণিত, তা ওই আয়াতেরই প্রাপ্য। এখানকার কাজ তার আগের, আর প্রতিদিনের। ইবন কাসীরের পাঠে মুমিন সেই মানুষ, রাতের প্রহরে আর দিনের দুই প্রান্তে যার কোনো না কোনো নেক আমল ওপরে উঠতে থাকে। আর ছেলের প্রতি উমার (রাঃ)-এর কথাই বলে দেয়, লজ্জায় চেপে রাখা একটি সত্য উত্তর তাঁর কাছে কত দামি হতো।"
          }
        ]
      }
    ]
  },
  "14:27": {
    "sections": [
      {
        "h": {
          "en": "Where the Likeness Was Heading",
          "bn": "দৃষ্টান্ত যেখানে গিয়ে পৌঁছায়"
        },
        "p": [
          {
            "en": "Yuthabbitu llahu lladhina amanu bi-l-qawli th-thabit: Allah keeps firm those who believe, with the firm word. The verse comes straight after the two likenesses of 14:24 to 14:26: the good word as a tree whose root is thabit, firmly fixed, and the bad word as a tree torn up, with no qarar, nowhere to settle. The adjective that described the tree's root now describes the word itself, and a verb from the same root, th-b-t, names what Allah does with those who hold it.",
            "bn": "ইউসাব্বিতুল্লাহুল্লাযীনা আমানূ বিল-কাওলিস সাবিত: যারা ঈমান এনেছে, আল্লাহ তাদের দৃঢ় বাণী দিয়ে অটল রাখেন। আয়াতটি এসেছে ১৪:২৪ থেকে ১৪:২৬ আয়াতের দুটি দৃষ্টান্তের ঠিক পরেই। সেখানে উত্তম বাক্য এমন এক গাছ, যার মূল সাবিত, মাটিতে শক্ত করে গাঁথা। আর মন্দ বাক্য এমন গাছ, যাকে মাটি থেকে উপড়ে ফেলা হয়েছে, যার কোনো কারার নেই, থিতু হওয়ার জায়গা নেই। যে বিশেষণ দিয়ে গাছের মূলকে বোঝানো হয়েছিল, এখানে সেটাই বাণীর বিশেষণ। আর একই ধাতু স-ব-ত থেকে আসা একটি ক্রিয়া জানিয়ে দিচ্ছে, যারা এ বাণী আঁকড়ে থাকে, আল্লাহ তাদের সঙ্গে কী করেন।"
          },
          {
            "en": "What is narrated on the good word and its tree belongs to the verses before and is not retold here. This verse is where the likeness was leading: what becomes of those who hold the word, and of those who do not, in a life that ends and in what follows it. Then 14:28 and 14:29 turn to those who exchanged Allah's favour for disbelief and settled their people in the home of ruin.",
            "bn": "উত্তম বাক্য আর তার গাছ নিয়ে যা বর্ণিত আছে, তা আগের আয়াতগুলোর আলোচনা। এখানে তার পুনরাবৃত্তি হবে না। দৃষ্টান্তটি এগোচ্ছিল এ আয়াতের দিকেই। যারা বাণীটি ধরে রাখে আর যারা রাখে না, শেষ হয়ে যাওয়া এই জীবনে আর তার পরে যা আসে সেখানে, তাদের পরিণতি কী হয়। এরপর ১৪:২৮ ও ১৪:২৯ আয়াত বলে তাদের কথা, যারা আল্লাহর নিয়ামতের বদলে কুফর বেছে নিয়েছে আর নিজের জাতিকে নামিয়ে এনেছে ধ্বংসের ঘরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Word Is the Firm One",
          "bn": "দৃঢ় বাণী কোনটি"
        },
        "p": [
          {
            "en": "Al-qawl ath-thabit, the firm word, is named almost with one voice. Al-Qurtubi opens with Ibn 'Abbas (RA): it is la ilaha illa llah. Al-Baghawi calls it the word of tawhid, the saying la ilaha illa llah, and Ibn Kathir relays the same from Tawus through 'Abd ar-Razzaq. The Muyassar widens it: the true, deep-rooted word, the testimony that there is no god but Allah and that Muhammad is the Messenger of Allah, together with the true religion he brought.",
            "bn": "আল-কাওলুস সাবিত, অর্থাৎ দৃঢ় বাণী কোনটি, এ নিয়ে প্রায় সবাই একমত। কুরতুবী শুরুতেই ইবন আব্বাস (রাঃ)-এর কথা আনেন: এটি লা ইলাহা ইল্লাল্লাহ। বাগাভী একে বলেন তাওহীদের কালিমা, অর্থাৎ লা ইলাহা ইল্লাল্লাহ বলা। ইবন কাসীর আবদুর রাযযাকের সূত্রে তাউসের কাছ থেকেও একই কথা উদ্ধৃত করেন। মুয়াসসার পরিধিটা বাড়িয়ে দেয়: সত্য ও গভীরে প্রোথিত বাণী: এই সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই আর মুহাম্মাদ আল্লাহর রাসূল, সেই সঙ্গে তিনি যে সত্য দীন নিয়ে এসেছেন, তা-ও।"
          },
          {
            "en": "As-Sa'di looks first at the people who receive the firmness. Those who believe, he says, are those who have carried out what is owed of complete faith in the heart, a faith that requires the deeds of the limbs and bears them as its fruit. On his reading the promise is for a word rooted in the heart and visible in what a person does.",
            "bn": "সা'দী আগে দেখেন, দৃঢ়তা কারা পায়। তাঁর মতে ঈমানদার তারা, যারা অন্তরের পূর্ণ ঈমানের দায় আদায় করেছে। সে ঈমান অঙ্গপ্রত্যঙ্গের আমল দাবি করে, আর সেই আমলই তার ফল। তাঁর ব্যাখ্যায় প্রতিশ্রুতিটা সেই বাণীর জন্য, যা অন্তরে শিকড় গেড়েছে আর মানুষের কাজে যার চেহারা দেখা যায়।"
          },
          {
            "en": "Al-Qurtubi then records two ways of taking the verb, both under the words it is said. In the first, yuthabbitu means that Allah keeps them constantly on the firm word, and he cites a line of 'Abd Allah ibn Rawaha that uses the verb in this sense. In the second, Allah makes them firm in both abodes as a reward for the firm word. One reading makes the word the place they are kept; the other makes it the reason they are kept.",
            "bn": "এরপর কুরতুবী ক্রিয়াটি বোঝার দুটি ধরন উল্লেখ করেন, দুটোই 'বলা হয়' কথাটি দিয়ে। প্রথমটিতে ইউসাব্বিতু মানে, আল্লাহ তাদের দৃঢ় বাণীর ওপর স্থায়ীভাবে টিকিয়ে রাখেন। এর সমর্থনে তিনি আবদুল্লাহ ইবন রাওয়াহার একটি পঙক্তি আনেন, যেখানে ক্রিয়াটি এ অর্থেই এসেছে। দ্বিতীয়টিতে অর্থ হলো, দৃঢ় বাণীর প্রতিদান হিসেবে আল্লাহ তাদের দুই জগতেই অটল রাখেন। এক ব্যাখ্যায় বাণী হলো সেই জায়গা, যেখানে তাদের ধরে রাখা হয়। অন্য ব্যাখ্যায় বাণী হলো ধরে রাখার কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Divide the Firmness",
          "bn": "দৃঢ়তার দুই রকম ভাগ"
        },
        "p": [
          {
            "en": "Fi l-hayati d-dunya wa fi l-akhira: in the life of this world and in the Hereafter. Al-Baghawi gives the first division as the view of most of the commentators: in this world means before death, and in the Hereafter means in the grave. Ibn Kathir relays the same from Tawus, who said the Hereafter here is the questioning in the grave, and from Qatada: in this life Allah makes them firm with good and with righteous deeds, and in the Hereafter, in the grave.",
            "bn": "ফিল-হায়াতিদ দুনইয়া ওয়া ফিল-আখিরাহ: দুনিয়ার জীবনে ও আখিরাতে। বাগাভী প্রথম ভাগটিকে বলেন অধিকাংশ তাফসীরকারের মত। দুনিয়ায় মানে মৃত্যুর আগে, আর আখিরাতে মানে কবরে। ইবন কাসীর তাউস থেকেও একই কথা আনেন। তাঁর মতে এখানে আখিরাত হলো কবরের প্রশ্নোত্তর। কাতাদা থেকেও আনেন: দুনিয়ার জীবনে আল্লাহ তাদের অটল রাখেন কল্যাণ ও নেক আমল দিয়ে, আর আখিরাতে, অর্থাৎ কবরে।"
          },
          {
            "en": "The second division moves both halves later. Al-Qurtubi reports it from al-Qaffal and a group: in this world means in the grave, because the dead remain in the world until they are raised, and in the Hereafter means at the reckoning. Al-Mawardi, he adds, relates it from al-Bara': the worldly life is the questioning in the grave, and the Hereafter the questioning on the Day of Resurrection. Al-Baghawi lists this view under it is said, and judges the first sounder. The verse's wording carries either.",
            "bn": "দ্বিতীয় ভাগে দুটো অংশই পরের দিকে সরে যায়। কুরতুবী এ মত উদ্ধৃত করেন কাফফাল ও একদল আলেমের কাছ থেকে। দুনিয়ায় মানে কবরে, কারণ পুনরুত্থান পর্যন্ত মৃতেরা দুনিয়াতেই থাকে। আর আখিরাতে মানে হিসাবের সময়। তিনি আরও বলেন, মাওয়ার্দী এটি বারা (রাঃ)-এর কাছ থেকে বর্ণনা করেছেন: দুনিয়ার জীবন মানে কবরের জিজ্ঞাসাবাদ, আর আখিরাত মানে কিয়ামতের দিনের জিজ্ঞাসাবাদ। বাগাভী এ মত 'বলা হয়' দিয়ে উল্লেখ করেন, আর প্রথমটিকে বেশি সঠিক বলেন। আয়াতের শব্দে দুটোরই জায়গা আছে।"
          },
          {
            "en": "As-Sa'di draws the fullest map. In this life, he says, when doubts arrive Allah makes the believers firm by guiding them to certainty, and when desires present themselves, by a resolute will to put what Allah loves ahead of the self's whims and wants. In the Hereafter He makes them firm at death, by steadfastness on Islam and a good end, and in the grave at the questioning of the two angels, by guiding them to the right answer. The Muyassar places the good end at death and the questioning in the grave side by side.",
            "bn": "সবচেয়ে বিস্তারিত ছবি আঁকেন সা'দী। তাঁর কথায়, দুনিয়ার জীবনে সংশয় এলে আল্লাহ মুমিনদের অটল রাখেন ইয়াকীনের পথ দেখিয়ে। আর কামনা-বাসনা সামনে এলে অটল রাখেন দৃঢ় সংকল্প দিয়ে, যাতে তারা নফসের খেয়ালখুশির আগে আল্লাহর পছন্দকে রাখে। আখিরাতে তিনি তাদের অটল রাখেন মৃত্যুর সময়, ইসলামের ওপর স্থির রেখে আর শেষটা ভালো করে দিয়ে। আর কবরে দুই ফেরেশতার প্রশ্নের সময়, সঠিক জবাবের পথ দেখিয়ে। মুয়াসসারও মৃত্যুর সময়ের উত্তম সমাপ্তি আর কবরের প্রশ্নোত্তর পাশাপাশি রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Muslim Is Questioned",
          "bn": "মুসলিমকে যখন প্রশ্ন করা হয়"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his commentary on the verse with a narration from al-Bara' ibn 'Azib (RA). In Sahih al-Bukhari (4699) it reads: Allah's Messenger (ﷺ) said, 'When a Muslim is questioned in his grave, he will testify that none has the right to be worshipped but Allah and that Muhammad is Allah's Messenger (ﷺ), and that is what is meant by Allah's Statement:-- \"Allah will keep firm those who believe with a Word that stands firm in this world and in the Hereafter.\" (14.27)' Ibn Kathir adds that Muslim and the rest of the Group narrated it from Shu'ba.",
            "bn": "ইবন কাসীর এ আয়াতের তাফসীর শুরু করেন বারা ইবন আযিব (রাঃ)-এর একটি বর্ণনা দিয়ে। সহীহ বুখারীতে (৪৬৯৯) তা এভাবে এসেছে: আল্লাহর রাসূল ﷺ বলেছেন, \"মুসলিমকে যখন তার কবরে প্রশ্ন করা হয়, সে সাক্ষ্য দেয় যে আল্লাহ ছাড়া ইবাদতের যোগ্য কেউ নেই এবং মুহাম্মাদ আল্লাহর রাসূল ﷺ। আল্লাহর এ বাণীর অর্থ এটাই: 'যারা ঈমান এনেছে, আল্লাহ তাদের দৃঢ় বাণী দিয়ে অটল রাখেন, দুনিয়ার জীবনে ও আখিরাতে।' (১৪.২৭)\" ইবন কাসীর জানান, মুসলিম এবং সিহাহ সংকলকদের বাকি সবাই শু'বার সূত্রে এটি বর্ণনা করেছেন।"
          },
          {
            "en": "Al-Bukhari gives it a second time (1369) through another chain. There Shu'ba's added words are: 'Allah will keep firm those who believe... (14.27) was revealed concerning the punishment of the grave.' Al-Qurtubi notes that some routes in Muslim stop the report at al-Bara' as his own words, but says the sound version raises it to the Prophet ﷺ, as in Sahih Muslim and in an-Nasa'i, Abu Dawud and Ibn Majah. Al-Baghawi brings it with his own chains through both al-Bukhari and Muslim.",
            "bn": "বুখারী আরেকটি সনদে হাদীসটি দ্বিতীয়বার এনেছেন (১৩৬৯)। সেখানে শু'বার বাড়তি কথাটি এই: \"'যারা ঈমান এনেছে আল্লাহ তাদের অটল রাখেন...' (১৪.২৭) আয়াতটি নাযিল হয়েছে কবরের আযাব সম্পর্কে।\" কুরতুবী লক্ষ করেন, মুসলিমের কিছু সূত্রে বর্ণনাটি বারা (রাঃ)-এর নিজের কথা হিসেবে তাঁর কাছেই থেমে গেছে। তবে তাঁর মতে সঠিক হলো, এটি নবী ﷺ পর্যন্ত পৌঁছায়, যেমন আছে সহীহ মুসলিমে এবং নাসাঈ, আবূ দাঊদ ও ইবন মাজাহর গ্রন্থে। বাগাভী নিজের সনদে বুখারী ও মুসলিম দুজনের সূত্রেই এটি এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Footsteps Leaving the Graveside",
          "bn": "ফিরে যাওয়া পায়ের শব্দ"
        },
        "p": [
          {
            "en": "A second narration fills in the scene. Al-Baghawi brings it through al-Bukhari, and Ibn Kathir through 'Abd ibn Humayd, noting that Muslim collected it. In Sahih al-Bukhari (1374) Anas ibn Malik (RA) reports the Prophet ﷺ describing the servant laid in his grave as his companions turn away, close enough still to hear their footsteps. Two angels come, sit him up and ask what he used to say about this man, meaning Muhammad ﷺ. The believer testifies that he is Allah's servant and His Messenger, and he is shown two seats, one in the Fire that Allah has exchanged for one in Paradise, and sees both.",
            "bn": "দ্বিতীয় একটি বর্ণনা দৃশ্যটা আরও স্পষ্ট করে। বাগাভী এটি এনেছেন বুখারীর সূত্রে, আর ইবন কাসীর আবদ ইবন হুমাইদের সূত্রে, সঙ্গে জানিয়েছেন যে মুসলিমও এটি সংকলন করেছেন। সহীহ বুখারীতে (১৩৭৪) আনাস ইবন মালিক (রাঃ) জানান, নবী ﷺ বর্ণনা দিয়েছেন: বান্দাকে কবরে রেখে সঙ্গীরা যখন ফিরে যায়, তখনো সে তাদের পায়ের শব্দ শুনতে পায়। দুই ফেরেশতা এসে তাকে বসান আর জিজ্ঞেস করেন, এই মানুষটি, অর্থাৎ মুহাম্মাদ ﷺ সম্পর্কে সে কী বলত। মুমিন সাক্ষ্য দেয়, তিনি আল্লাহর বান্দা ও তাঁর রাসূল। তখন তাকে দুটি আসন দেখানো হয়। একটি জাহান্নামে, যার বদলে আল্লাহ তাকে জান্নাতে আসন দিয়েছেন। সে দুটোই দেখে।"
          },
          {
            "en": "The hypocrite or the disbeliever, asked the same question, answers that he does not know: he used to say what the people said. He is told that he neither knew nor took guidance, and is struck once with iron hammers, and his cry is heard by everything near him except jinn and humans. What fails him is a borrowed answer, a word that never took root in him.",
            "bn": "মুনাফিক বা কাফিরকে একই প্রশ্ন করা হলে সে বলে, জানি না, লোকে যা বলত আমিও তা-ই বলতাম। তাকে বলা হয়, তুমি জানোনি, পথনির্দেশও নাওনি। তারপর লোহার হাতুড়ি দিয়ে তাকে একবার আঘাত করা হয়। সে এমন চিৎকার দেয়, যা জিন আর মানুষ ছাড়া কাছের সবকিছু শুনতে পায়। তাকে ডুবিয়েছে ধার করা জবাব, এমন বাণী যা কখনো তার ভেতরে শিকড় গাড়েনি।"
          },
          {
            "en": "The commentators carry more reports, mentioned here only. Ibn Kathir relays from Imam Ahmad a long narration of al-Bara' on the taking of the soul and the questioning, and says Abu Dawud, an-Nasa'i and Ibn Majah also have it; its wording was not checked for this article. At-Tirmidhi (1071) records a report from Abu Hurayra naming the two angels and grades it hasan gharib himself. Ibn Kathir adds an ungraded report from Abu Qatada through Ibn Abi Hatim, and one through Yazid ar-Raqashi that he calls very strange, its narrator weak.",
            "bn": "তাফসীরকারেরা আরও কিছু বর্ণনা আনেন, এখানে সেগুলোর শুধু উল্লেখ থাকছে। ইবন কাসীর ইমাম আহমাদ থেকে বারা (রাঃ)-এর একটি দীর্ঘ বর্ণনা আনেন, যার বিষয় রূহ কবজ ও কবরের প্রশ্ন। তিনি বলেন, আবূ দাঊদ, নাসাঈ ও ইবন মাজাহতেও এটি আছে। তবে এ লেখার জন্য এর শব্দ মিলিয়ে দেখা হয়নি। তিরমিযী (১০৭১) আবূ হুরায়রা (রাঃ) থেকে একটি বর্ণনা এনেছেন, যাতে দুই ফেরেশতার নাম আছে। তিনি নিজেই একে হাসান গরীব বলেছেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবূ কাতাদা (রাঃ) থেকেও একটি বর্ণনা দেন, যার কোনো মান উল্লেখ নেই। আর ইয়াযীদ আর-রাকাশীর সূত্রে একটি বর্ণনা দেন, যাকে তিনি নিজেই খুবই অদ্ভুত বলেন, আর তার বর্ণনাকারীকে দুর্বল।"
          }
        ]
      },
      {
        "h": {
          "en": "Ask Firmness for Your Brother",
          "bn": "ভাইয়ের জন্য দৃঢ়তা চান"
        },
        "p": [
          {
            "en": "The living are given something to do at that hour. Sunan Abi Dawud (3221) records from 'Uthman ibn 'Affan (RA): 'Whenever the Prophet (ﷺ) became free from burying the dead, he used to stay at him (i.e. his grave) and say: Seek forgiveness for your brother, and beg steadfastness for him, for he will be questioned now.' Abu Dawud adds no grading of his own; his only note names a narrator. Ibn Kathir says Abu Dawud alone has it, and al-Baghawi gives it through his own chain from Hani', the freedman of 'Uthman.",
            "bn": "সেই মুহূর্তে জীবিতদেরও কিছু করার আছে। সুনান আবী দাঊদে (৩২২১) উসমান ইবন আফফান (রাঃ) থেকে বর্ণিত: \"নবী ﷺ মৃতকে দাফন করে অবসর হলে তার (অর্থাৎ তার কবরের) কাছে দাঁড়াতেন এবং বলতেন: তোমাদের ভাইয়ের জন্য ক্ষমা চাও, আর তার জন্য দৃঢ়তা প্রার্থনা করো, কারণ এখনই তাকে প্রশ্ন করা হবে।\" আবূ দাঊদ এখানে নিজে কোনো মান উল্লেখ করেননি, শুধু একজন বর্ণনাকারীর পুরো নাম জানিয়েছেন। ইবন কাসীর বলেন, এটি কেবল আবূ দাঊদেই আছে। বাগাভী নিজের সনদে উসমানের মুক্ত দাস হানির সূত্রে এটি এনেছেন।"
          },
          {
            "en": "The word in the Arabic is at-tathbit, the verse's own verb made into a request. Two further reports touch the hour but are only mentioned. Al-Qurtubi notes, under it is said and with no source, a report making a question from 'Umar about the grave's questioning the occasion of the verse; al-Baghawi relays, again without a source, a deathbed request of 'Amr ibn al-'As about his burial. We found no established occasion of revelation for this verse, and al-Bukhari's narrations above are enough to show what it addresses.",
            "bn": "আরবিতে শব্দটি আত-তাসবীত, অর্থাৎ আয়াতের নিজের ক্রিয়াটিই এখানে প্রার্থনা হয়ে এসেছে। এই মুহূর্ত নিয়ে আরও দুটি বর্ণনা আছে, যেগুলোর শুধু উল্লেখ থাকছে। কুরতুবী 'বলা হয়' দিয়ে, কোনো সূত্র ছাড়া, একটি বর্ণনা উল্লেখ করেন, যাতে কবরের প্রশ্ন নিয়ে উমার (রাঃ)-এর এক প্রশ্নকে আয়াত নাযিলের কারণ বলা হয়েছে। বাগাভীও কোনো সূত্র ছাড়া আমর ইবনুল আস (রাঃ)-এর মৃত্যুশয্যার একটি অনুরোধের কথা আনেন, তাঁর দাফন সম্পর্কে। এ আয়াতের কোনো প্রতিষ্ঠিত শানে নুযূল আমরা পাইনি। আয়াতটি কী নিয়ে, তা বোঝাতে ওপরে উদ্ধৃত বুখারীর বর্ণনাগুলোই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Astray From Their Own Answer",
          "bn": "নিজের জবাব থেকেই বিভ্রান্ত"
        },
        "p": [
          {
            "en": "Wa yudillu llahu z-zalimin: and Allah leaves the wrongdoers astray. Al-Qurtubi reads it of the grave: astray from their argument in their graves, as they went astray in this world by their disbelief, so that He does not prompt them with the word of truth, and when asked they say, we do not know. He adds a second view under it is said: Allah gives them respite, so that they go further astray in this world. Al-Baghawi keeps to the grave: He does not guide those who associated partners to the right answer there.",
            "bn": "ওয়া ইউদিল্লুল্লাহুয যালিমীন: আর আল্লাহ যালিমদের বিভ্রান্ত অবস্থায় ছেড়ে দেন। কুরতুবী এটিকে কবরের সঙ্গে যুক্ত করেন। দুনিয়ায় তারা যেমন কুফরের কারণে পথ হারিয়েছিল, তেমনি কবরে তারা নিজেদের যুক্তি হারিয়ে ফেলে। আল্লাহ তাদের মুখে সত্য কথা তুলে দেন না। প্রশ্ন করা হলে তারা বলে, আমরা জানি না। 'বলা হয়' দিয়ে তিনি আরেকটি মতও আনেন: আল্লাহ তাদের অবকাশ দেন, যাতে দুনিয়াতে তারা আরও পথভ্রষ্ট হয়। বাগাভী কবরেই থাকেন: যারা শিরক করেছে, সেখানে আল্লাহ তাদের সঠিক জবাবের পথ দেখান না।"
          },
          {
            "en": "As-Sa'di and the Muyassar take it wider: astray from what is right, in this world and the next. As-Sa'di adds a clause that keeps the blame where it belongs: Allah did not wrong them, but they wronged themselves. Ma'arif al-Qur'an reads the wrongdoers as the disbelievers and polytheists, who cannot answer Munkar and Nakir. Ibn Kathir relays from Ibn 'Abbas, through al-'Awfi, that the disbeliever asked in his grave returns them no answer, and Allah has made him forget it; that, he says, is how Allah leaves the wrongdoers astray.",
            "bn": "সা'দী ও মুয়াসসার অর্থটা আরও বিস্তৃত করেন: দুনিয়া ও আখিরাতে সঠিক পথ থেকে বিভ্রান্ত। সা'দী এক বাক্যে দায়টা যথাস্থানে রেখে দেন: আল্লাহ তাদের ওপর জুলুম করেননি, তারাই নিজেদের ওপর জুলুম করেছে। মাআরিফুল কুরআন এখানে যালিম বলতে কাফির ও মুশরিকদের বোঝে, যারা মুনকার ও নাকীরের প্রশ্নের সঠিক জবাব দিতে পারে না। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: কবরে কাফিরকে প্রশ্ন করা হলে সে কোনো জবাব ফিরিয়ে দিতে পারে না, আর আল্লাহ তাকে তা ভুলিয়ে দেন। তাঁর কথায়, আল্লাহ এভাবেই যালিমদের বিভ্রান্ত রাখেন।"
          },
          {
            "en": "The verse describes what it describes: the wrongdoers left astray, which these commentators read as those who disbelieve and associate partners with Allah, in the grave and beyond it. It licenses nothing against any living person or community. It tells no reader who will fail that question, and gives nobody a warrant to say it of anyone. The warning faces inward, towards the reader's own word and how deep it has gone.",
            "bn": "আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: বিভ্রান্ত অবস্থায় ছেড়ে দেওয়া যালিমদের কথা, যাদের এই তাফসীরকারেরা বুঝেছেন কাফির ও মুশরিক হিসেবে, কবরে ও তার পরে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কে সেই প্রশ্নে ব্যর্থ হবে, তা আয়াত কোনো পাঠককে জানায় না। কারও ব্যাপারে সে রায় দেওয়ার অধিকারও কাউকে দেয় না। সতর্কবাণীটা ভেতরের দিকে, পাঠকের নিজের বাণী আর তা কতটা গভীরে গেছে, সেদিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Blocks What He Wills",
          "bn": "তাঁর ইচ্ছার পথে কোনো বাধা নেই"
        },
        "p": [
          {
            "en": "Wa yaf'alu llahu ma yasha': and Allah does what He wills. Al-Qurtubi: punishing some and leaving others astray. Al-Baghawi: granting success and forsaking, making firm and leaving without firmness. The Muyassar: granting success to the people of faith and forsaking the people of disbelief and tyranny. Ma'arif al-Qur'an reads the clause as saying that no power can block His intention and His will. The firmness in the verse's opening is His to give, and so is its withholding.",
            "bn": "ওয়া ইয়াফ'আলুল্লাহু মা ইয়াশা: আর আল্লাহ যা চান তা-ই করেন। কুরতুবীর মতে, কাউকে শাস্তি দেওয়া আর কাউকে বিভ্রান্ত রাখা। বাগাভীর মতে, তাওফীক দেওয়া ও সাহায্য তুলে নেওয়া, অটল রাখা ও অটল না রাখা। মুয়াসসারের মতে, ঈমানদারদের তাওফীক দেওয়া আর কুফর ও সীমালঙ্ঘনকারীদের সাহায্য থেকে বঞ্চিত করা। মাআরিফুল কুরআন বলে, তাঁর ইচ্ছা ও সংকল্পের পথ আটকাতে পারে এমন কোনো শক্তি নেই। আয়াতের শুরুতে যে দৃঢ়তার কথা, তা দেওয়ার মালিক তিনিই, না দেওয়ারও।"
          },
          {
            "en": "Ma'arif al-Qur'an quotes Ubayy ibn Ka'b, 'Abd Allah ibn Mas'ud and Hudhayfa ibn al-Yaman (RA): a believer must believe that whatever reached him came by Allah's will and could not have missed him, and whatever missed him could not have reached him. As-Sa'di, for his part, says the verse points to the trial of the grave, its punishment and its bliss, as the texts from the Prophet ﷺ on them have come mutawatir.",
            "bn": "মাআরিফুল কুরআন উবাই ইবন কা'ব, আবদুল্লাহ ইবন মাসঊদ ও হুযাইফা ইবনুল ইয়ামান (রাঃ)-এর কথা উদ্ধৃত করে: মুমিনকে বিশ্বাস করতে হবে, যা কিছু তার কাছে পৌঁছেছে, তা আল্লাহর ইচ্ছায় পৌঁছেছে, না পৌঁছানো অসম্ভব ছিল। আর যা পৌঁছায়নি, তা পৌঁছানোও সম্ভব ছিল না। সা'দী অন্যদিকে বলেন, আয়াতটি কবরের পরীক্ষা, কবরের আযাব ও কবরের নিয়ামতের প্রমাণ বহন করে। কারণ এ বিষয়ে নবী ﷺ থেকে বর্ণনাগুলো মুতাওয়াতির।"
          },
          {
            "en": "So the verse leaves the believer two tasks. Firmness is given, not manufactured, so it is asked for, as the Prophet ﷺ taught the living to ask it for the brother just buried. And it comes with the word, so the word is lived now, against the doubt and the desire of an ordinary day, long before the question at the graveside that nobody can rehearse.",
            "bn": "তাই আয়াতটি মুমিনের হাতে দুটি কাজ তুলে দেয়। দৃঢ়তা বানিয়ে নেওয়া যায় না, দেওয়া হয়। তাই তা চাইতে হয়, যেমন নবী ﷺ জীবিতদের শিখিয়েছেন সদ্য দাফন করা ভাইয়ের জন্য তা চাইতে। আর দৃঢ়তা আসে বাণীর সঙ্গে, তাই বাণীটাকে এখনই জীবনে ধারণ করতে হয়, সাধারণ দিনের সংশয় আর কামনার মোকাবিলায়। কবরের পাশের সেই প্রশ্নের অনেক আগে, যার মহড়া কেউ দিতে পারে না।"
          }
        ]
      }
    ]
  },
  "14:28": {
    "sections": [
      {
        "h": {
          "en": "From the Word to Its Refusers",
          "bn": "কালিমার পর যারা ফিরিয়ে দিল"
        },
        "p": [
          {
            "en": "A lam tara ila lladhina baddalu ni'mata llahi kufran: have you not considered those who exchanged the favour of Allah for disbelief? The surah has just shown a good word rooted like a tree, and believers held firm by it in 14:27. Now it turns the listener's eyes to people who were offered that good and gave it up. The same opening, a lam tara, came in 14:24, but there it asked how Allah sets forth a likeness. Here it points at people and at what they did.",
            "bn": "আলাম তারা ইলাল্লাযীনা বাদ্দালূ নিমাতাল্লাহি কুফরা: আপনি কি তাদের কথা ভেবে দেখেননি, যারা আল্লাহর অনুগ্রহ বদলে কুফর নিয়েছে? সূরাটি এইমাত্র দেখিয়েছে গাছের মতো শিকড় গাড়া উত্তম কালিমা, আর ১৪:২৭ আয়াতে সেই কালিমায় অবিচল রাখা মুমিনদের। এবার শ্রোতার চোখ ফেরানো হয় এমন লোকদের দিকে, যাদের সামনে সেই কল্যাণ রাখা হয়েছিল, আর তারা তা ছেড়ে দিয়েছে। ১৪:২৪ আয়াতের শুরুতেও আলাম তারা ছিল। সেখানে প্রশ্ন ছিল আল্লাহ কীভাবে দৃষ্টান্ত দেন। এখানে আঙুল উঠেছে মানুষের দিকে, তাদের কাজের দিকে।"
          },
          {
            "en": "Who is being asked? Ibn Kathir opens with al-Bukhari's gloss: a lam tara means do you not know, as in 14:24 and 2:243. At-Tabari hears the Prophet ﷺ addressed: have you not looked, O Muhammad? The Muyassar says the words are to any listener, and that everyone is meant. So the seeing asked for is a seeing of the mind, and it is open to a reader who never met these people. The reflection on 14:1 notes that some scholars counted the passage beginning here as Madinan within a Makkan surah.",
            "bn": "প্রশ্নটা কাকে? ইবন কাসীর শুরু করেন বুখারীর ব্যাখ্যা দিয়ে: আলাম তারা মানে তুমি কি জানো না, যেমন ১৪:২৪ ও ২:২৪৩ আয়াতে। তাবারীর মতে সম্বোধন নবী ﷺ-কে: হে মুহাম্মাদ, আপনি কি তাকিয়ে দেখেননি? মুয়াসসার বলে, কথাটা যেকোনো শ্রোতাকে বলা, উদ্দেশ্য সবাই। তাই এ দেখা মনের দেখা। যে পাঠক এই লোকদের কোনো দিন দেখেননি, তাঁর জন্যও তা খোলা। ১৪:১ আয়াতের আলোচনায় আছে, সূরাটি মক্কী হলেও এখান থেকে শুরু হওয়া অংশটিকে কোনো কোনো আলেম মাদানী গণ্য করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bad Trade, Named",
          "bn": "লোকসানের এক বদল"
        },
        "p": [
          {
            "en": "The verb is baddalu, they changed one thing for another. At-Tabari explains it as ghayyaru: they altered what Allah had favoured them with and made it into disbelief in Him. Al-Baghawi uses the same word. Al-Qurtubi puts it as a substitution: in place of Allah's favour to them they set disbelief, when they called Muhammad ﷺ a liar. The Muyassar names what ought to have stood there: they took disbelief in exchange for thanking Allah for His favour.",
            "bn": "ক্রিয়াটি বাদ্দালূ, তারা এক জিনিস বদলে আরেক জিনিস নিল। তাবারী এর অর্থ করেন গায়্যারূ: আল্লাহ তাদের যে অনুগ্রহ দিয়েছিলেন, তারা তা পাল্টে ফেলল, তাকে বানিয়ে ফেলল তাঁর প্রতি কুফর। বাগাভীও একই শব্দ আনেন। কুরতুবীর কথায় ছবিটা অদলবদলের: মুহাম্মাদ ﷺ-কে মিথ্যাবাদী বলে তারা আল্লাহর অনুগ্রহের জায়গায় কুফর বসাল। সে জায়গায় কী থাকার কথা ছিল, মুয়াসসার তা বলে দেয়: আল্লাহর নিয়ামতের শুকরিয়ার বদলে তারা নিল কুফর।"
          },
          {
            "en": "These explanations lean different ways. In the first the gift itself is turned into its opposite; in the last the gift remains and the thanks are missing. The word kufr has room for both, since 14:7 sets it directly against giving thanks. Ma'arif al-Qur'an, commenting on 14:28 and 14:29 together, joins the two: Allah's gifts called for recognition, gratitude and obedience, and these people chose ingratitude and disobedience. The Qur'an uses the same verb in 2:211, warning whoever changes the favour of Allah after it has come to him.",
            "bn": "ব্যাখ্যাগুলোর ঝোঁক এক দিকে নয়। প্রথমটিতে খোদ নিয়ামতটাই উল্টে যায়। শেষটিতে নিয়ামত থাকে, থাকে না শুকরিয়া। কুফর শব্দে দুটোরই জায়গা আছে, কারণ ১৪:৭ আয়াতে শব্দটি এসেছে সরাসরি শুকরিয়ার বিপরীতে। মাআরিফুল কুরআন ১৪:২৮ ও ১৪:২৯ একসঙ্গে আলোচনা করতে গিয়ে দুই অর্থকে মেলায়: আল্লাহর দানের দাবি ছিল তাঁকে চেনা, শুকরিয়া আর আনুগত্য, আর এরা বেছে নিল অকৃতজ্ঞতা ও অবাধ্যতা। একই ক্রিয়া আছে ২:২১১ আয়াতে। সেখানে সতর্ক করা হয়েছে তাকে, যে আল্লাহর অনুগ্রহ এসে যাওয়ার পর তা বদলে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Favour Was a Person",
          "bn": "অনুগ্রহটি ছিলেন একজন মানুষ"
        },
        "p": [
          {
            "en": "Which favour? Sahih al-Bukhari (3977) carries an answer from 'Amr, who passes on Ibn 'Abbas's (RA) comment on this verse by way of 'Ata'. 'Amr says: \"They are Quraysh, and Muhammad ﷺ is the favour of Allah\" (our translation). This is a narrator's explanation, not a saying of the Prophet ﷺ. At-Tabari says the same at length: Allah favoured Quraysh with him, brought him out from among them, and sent him to them as a messenger, a mercy to them and a favour, and they disbelieved in him and called him a liar.",
            "bn": "কোন অনুগ্রহ? সহীহ বুখারীতে (৩৯৭৭) এর একটি জবাব আছে আমরের মুখে। এ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর কথা তিনি আতার সূত্রে বর্ণনা করেন। আমর বলেন: \"তারা কুরাইশ, আর মুহাম্মাদ ﷺ হলেন আল্লাহর অনুগ্রহ\" (আমাদের অনুবাদ)। এটি একজন বর্ণনাকারীর ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। তাবারী একই কথা খুলে বলেন: আল্লাহ তাঁকে দিয়ে কুরাইশের উপর অনুগ্রহ করলেন, তাদের মধ্য থেকেই তাঁকে বের করে আনলেন, তাদের কাছে রাসূল করে পাঠালেন, তাদের জন্য রহমত ও নিয়ামত হিসেবে। আর তারা তাঁকে অস্বীকার করল, মিথ্যাবাদী বলল।"
          },
          {
            "en": "As-Sa'di says what this favour carried. The Messenger ﷺ was calling them to reach the good things of this world and the next, and to be saved from the evils of both. They exchanged that by rejecting it, disbelieving in it and turning away from it. Al-Qurtubi adds a detail that sharpens the loss: Allah had sent him from them and among them. He was no stranger to those who refused him. The reflection on 16:112 tells how the sending of the Messenger ﷺ was counted the greatest of Allah's gifts to a town.",
            "bn": "এ অনুগ্রহের ভেতরে কী ছিল, সা'দী তা বলেন। রাসূল ﷺ তাদের ডাকছিলেন দুনিয়া ও আখিরাতের কল্যাণ পেতে, আর দুই জগতের অকল্যাণ থেকে বাঁচতে। তারা তা বদলে ফেলল প্রত্যাখ্যান করে, অস্বীকার করে, মুখ ফিরিয়ে নিয়ে। কুরতুবীর একটি কথায় ক্ষতিটা আরও স্পষ্ট হয়: আল্লাহ তাঁকে পাঠিয়েছিলেন তাদেরই মধ্য থেকে, তাদেরই মাঝে। যারা তাঁকে ফিরিয়ে দিল, তাদের কাছে তিনি অচেনা কেউ ছিলেন না। এক জনপদের উপর আল্লাহর সবচেয়ে বড় দান হিসেবে রাসূল ﷺ-এর আগমনকে কীভাবে গণ্য করা হয়েছে, তা আছে ১৬:১১২ আয়াতের আলোচনায়।"
          },
          {
            "en": "Other answers sit beside this one. In a report Ibn Kathir takes from Ibn Abi Hatim, 'Ali (RA) says that the favour which came to them was faith. The Muyassar counts two gifts, safety in the Haram and the sending of the Prophet ﷺ among them. Ma'arif al-Qur'an allows the widest sense: food, drink, land and home on one side, and on the other prophets, scriptures and the signs placed in creation. The narrower answers fit inside the wider one, so a reader need not choose between them to hear the charge.",
            "bn": "এর পাশে আরও উত্তর আছে। ইবন আবী হাতিম থেকে ইবন কাসীরের আনা এক বর্ণনায় আলী (রাঃ) বলেন, তাদের কাছে যে অনুগ্রহ এসেছিল, তা হলো ঈমান। মুয়াসসার গোনে দুটি দান: হারামের নিরাপত্তা, আর তাদের মাঝে নবী ﷺ-এর আগমন। মাআরিফুল কুরআন সবচেয়ে চওড়া অর্থের সুযোগ রাখে। এক দিকে খাদ্য, পানীয়, জমি আর ঘর। অন্য দিকে নবীগণ, আসমানী কিতাব আর সৃষ্টিজুড়ে ছড়ানো নিদর্শন। ছোট উত্তরগুলো বড়টির ভেতরেই ধরে যায়। তাই অভিযোগটা বুঝতে পাঠককে কোনো একটা বেছে নিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn: The Disbelievers of Quraysh",
          "bn": "কসম করে বলা এক পরিচয়"
        },
        "p": [
          {
            "en": "On who these people were, Ibn 'Abbas (RA) answers with an oath in the same entry of al-Bukhari (3977): \"They are, by Allah, the disbelievers of Quraysh\" (our translation). A shorter form, naming the disbelievers of Makkah, is told in the reflection on 14:30. In one of at-Tabari's versions the words are simply, by Allah, the people of Makkah, and Sufyan, who transmits it, adds: he means the disbelievers among them. The addition matters. A city is not being condemned, only those in it who refused.",
            "bn": "এরা কারা, সে প্রশ্নে বুখারীর একই বর্ণনায় (৩৯৭৭) ইবন আব্বাস (রাঃ) কসম করে জবাব দেন: \"আল্লাহর কসম, তারা কুরাইশের কাফিররা\" (আমাদের অনুবাদ)। মক্কার কাফিরদের কথা বলা সংক্ষিপ্ত রূপটি আছে ১৪:৩০ আয়াতের আলোচনায়। তাবারীর এক বর্ণনায় কথাটা শুধু এটুকু: আল্লাহর কসম, মক্কাবাসীরা। বর্ণনাকারী সুফিয়ান সেখানে যোগ করেন, উদ্দেশ্য তাদের মধ্যকার কাফিররা। এই যোগটুকু জরুরি। গোটা একটা শহরের নিন্দা এখানে হচ্ছে না, হচ্ছে শুধু তাদের, যারা সেখানে থেকে ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "'Ali (RA) was asked the same thing by a man named Ibn al-Kawwa'. In the report of Abu t-Tufayl he answers: the disbelievers of Quraysh on the day of Badr. At-Tabari gathers similar answers from the generations after. Mujahid says the disbelievers of Quraysh; Sa'id ibn Jubayr and ad-Dahhak say those of them who were killed at Badr; Qatada says it was related to them that these were the people of Makkah whom Allah brought to their end that day. All of these, the oath included, are the words of Companions and those after them, not of the Prophet ﷺ.",
            "bn": "আলী (রাঃ)-কে একই প্রশ্ন করেছিলেন ইবনুল কাওয়া নামে এক ব্যক্তি। আবুত তুফাইলের বর্ণনায় তাঁর জবাব: বদরের দিনের কুরাইশ কাফিররা। পরের প্রজন্মগুলোর কাছ থেকেও তাবারী এমন জবাব জড়ো করেন। মুজাহিদ বলেন কুরাইশের কাফিররা। সাঈদ ইবন জুবাইর ও দাহহাক বলেন, তাদের মধ্যে যারা বদরে নিহত হয়েছিল। কাতাদা বলেন, তাঁদের কাছে বর্ণনা করা হতো যে এরা মক্কার সেই লোকেরা, আল্লাহ যাদের সেদিন শেষ করে দিয়েছিলেন। কসম করে বলা কথাটিসহ এর সবই সাহাবী ও তাঁদের পরবর্তীদের কথা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Names, One Wider Sense",
          "bn": "ভিন্ন নাম, আরও চওড়া অর্থ"
        },
        "p": [
          {
            "en": "The reports do not all agree. By another route from the same Abu t-Tufayl, at-Tabari and Ibn Kathir both have 'Ali (RA) answer: the hypocrites of Quraysh. A different line of transmission, through al-'Awfi, has Ibn 'Abbas (RA) speak instead of a group of Arabs who went over to the Romans, and al-Qurtubi gives that view from Ibn 'Abbas and Qatada. Ibn Kathir sets the two reports from Ibn 'Abbas side by side and holds to the first, the disbelievers of Makkah, as the view well known from him.",
            "bn": "সব বর্ণনা এক কথা বলে না। সেই আবুত তুফাইল থেকেই আরেক সূত্রে তাবারী ও ইবন কাসীর দুজনেই আলী (রাঃ)-এর এই জবাব আনেন: কুরাইশের মুনাফিকরা। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে এসেছে আরেক কথা। সেখানে বলা হয়েছে একদল আরবের কথা, যারা রোমকদের দলে চলে গিয়েছিল। কুরতুবী এ মত আনেন ইবন আব্বাস ও কাতাদার নামে। ইবন কাসীর ইবন আব্বাসের দুটি বর্ণনা পাশাপাশি রাখেন, আর প্রথমটিই ধরে থাকেন, অর্থাৎ মক্কার কাফিররা। তাঁর কাছে ইবন আব্বাস থেকে এটিই সুপরিচিত।"
          },
          {
            "en": "Then the sense widens. Al-Qurtubi reports from al-Hasan that the verse is general and takes in all the idolaters. Ibn Kathir, having preferred the report about Makkah, says the meaning still covers all who disbelieve, and gives his reason: Allah sent Muhammad ﷺ as a mercy to the worlds and a favour to mankind. Whoever accepts that favour and gives thanks for it enters the Garden, and whoever rejects it and is ungrateful for it enters the Fire. The first hearers lived in a single city; the favour was never meant for that city alone.",
            "bn": "এরপর অর্থ আরও ছড়ায়। কুরতুবী হাসান থেকে বর্ণনা করেন, আয়াতটি ব্যাপক, সব মুশরিক এর মধ্যে পড়ে। ইবন কাসীর মক্কার বর্ণনাটিকে এগিয়ে রেখেও বলেন, অর্থ সব কাফিরকেই ঘিরে নেয়। কারণটাও বলেন: আল্লাহ মুহাম্মাদ ﷺ-কে পাঠিয়েছেন জগৎসমূহের জন্য রহমত আর মানুষের জন্য নিয়ামত করে। যে সেই নিয়ামত গ্রহণ করে তার শুকরিয়া আদায় করে, সে জান্নাতে যাবে। যে তা ফিরিয়ে দেয় আর তার না-শুকরি করে, সে যাবে জাহান্নামে। প্রথম শ্রোতারা ছিল এক শহরের মানুষ, কিন্তু অনুগ্রহটা কখনোই শুধু সেই শহরের জন্য ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "They Did Not Fall Alone",
          "bn": "তারা একা ডোবেনি"
        },
        "p": [
          {
            "en": "Wa-ahallu qawmahum: and they settled their people. At-Tabari and al-Qurtubi both explain the verb as anzalu, they brought them down to lodge. One group acts and another is moved. Al-Qurtubi quotes Ibn 'Abbas (RA) that the first are the leaders of the idolaters on the day of Badr, and at-Tabari has the same from Qatada and Abu Malik. The second, their people, are those of them who obeyed, in ad-Dahhak's words; al-Baghawi says those who followed them in their disbelief.",
            "bn": "ওয়া আহাল্লূ কাওমাহুম: আর তারা নিজেদের লোকদের নিয়ে তুলল। তাবারী ও কুরতুবী দুজনেই ক্রিয়াটির অর্থ করেন আনযালূ, তারা ওদের নামিয়ে এনে সেখানে থাকতে দিল। এক দল কাজটা করে, আরেক দলকে নিয়ে যাওয়া হয়। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন যে প্রথম দলটি বদরের দিনের মুশরিক নেতারা। কাতাদা ও আবু মালিক থেকে তাবারীও একই কথা আনেন। দ্বিতীয় দল, অর্থাৎ তাদের লোকেরা, দাহহাকের কথায় যারা তাদের মেনে চলেছিল। বাগাভী বলেন, যারা কুফরে তাদের পিছু নিয়েছিল।"
          },
          {
            "en": "As-Sa'di dwells on this half of the verse. Having refused the favour themselves, they barred others from it, until they brought their people to ruin by being the cause of their straying. They became a disaster for their own people, he writes, from the very side where benefit was expected of them. His example is Badr: they made marching out look attractive, to fight Allah and His Messenger, and what happened there happened, and many of their own chiefs were killed in that battle.",
            "bn": "আয়াতের এই অর্ধেকে সা'দী একটু থামেন। তারা নিজেরা অনুগ্রহ ফিরিয়ে দিয়ে অন্যদেরও আটকেছে। তাদের কারণেই লোকেরা পথ হারিয়েছে, আর এভাবেই তারা নিজেদের লোকদের ধ্বংসে পৌঁছে দিয়েছে। তিনি লেখেন, যেদিক থেকে উপকারের আশা ছিল, ঠিক সেদিক থেকেই তারা নিজেদের কাওমের জন্য বিপদ হয়ে দাঁড়াল। তাঁর উদাহরণ বদর। আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে লড়তে বেরোনোকে তারা লোকদের চোখে সুন্দর করে তুলেছিল। তারপর যা ঘটার ঘটল, আর তাদের নিজেদের বহু সরদার সেই যুদ্ধে মারা পড়ল।"
          },
          {
            "en": "Does this clear the followers? The verse speaks of what the leaders did and does not say that their people had no part in it. A few verses earlier the surah let the followers speak for themselves: in 14:21 they plead that they only followed, and it wins them nothing, and in 14:22 Satan tells those who answered him to blame themselves. So the surah holds both ends. Whoever leads is charged with where he led, and whoever follows is still asked why he went.",
            "bn": "তাহলে কি অনুসারীরা দায়মুক্ত? আয়াতটি নেতাদের কাজের কথা বলে, কিন্তু এ কথা বলে না যে তাদের লোকদের কোনো ভূমিকাই ছিল না। কয়েক আয়াত আগে সূরাটি অনুসারীদের নিজেদের মুখেই কথা বলতে দিয়েছে। ১৪:২১ আয়াতে তাদের অজুহাত, আমরা তো কেবল অনুসরণ করেছি, আর তাতে কোনো লাভ হয় না। ১৪:২২ আয়াতে শয়তান তার ডাকে সাড়া দেওয়া লোকদের বলে নিজেদেরই দোষ দিতে। সূরাটি তাই দুই দিকই ধরে রাখে। যে পথ দেখায়, কোথায় নিয়ে গেল সে দায় তার। যে পিছু নেয়, কেন গেল সে প্রশ্ন তাকেও করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Named Bawar",
          "bn": "যে ঘরের নাম বাওয়ার"
        },
        "p": [
          {
            "en": "Dar al-bawar: the home of ruin. Ibn 'Abbas (RA), in at-Tabari, explains bawar as halak, perishing. At-Tabari gives the verb: a thing is said to have gone bur when it perishes and comes to nothing. Ibn Kathir passes on al-Bukhari's note tying it to qawman bura, a ruined people, a phrase found in 25:18 and 48:12. The pictures behind the root, goods no one buys and land left unsown, are told in the reflection on 25:17 and 25:18. Here the word is joined to dar, a house, a place where people live.",
            "bn": "দারুল বাওয়ার: ধ্বংসের ঘর। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বাওয়ারের অর্থ করেন হালাক, ধ্বংস হয়ে যাওয়া। তাবারী ক্রিয়াটিও বুঝিয়ে দেন: কোনো জিনিস ধ্বংস হয়ে নিষ্ফল হয়ে গেলে তার বেলায় এ শব্দ বলা হয়। ইবন কাসীর বুখারীর একটি কথা আনেন, যেখানে শব্দটিকে মেলানো হয়েছে কাওমান বূরা, ধ্বংসপ্রাপ্ত জাতি, এই কথাটির সঙ্গে। তা আছে ২৫:১৮ ও ৪৮:১২ আয়াতে। শব্দটির পেছনের ছবি, ক্রেতাহীন পণ্য আর অনাবাদি জমি, পাওয়া যাবে ২৫:১৭ ও ২৫:১৮ আয়াতের আলোচনায়। এখানে শব্দটি জুড়েছে দার-এর সঙ্গে। দার মানে ঘর, মানুষ যেখানে বাস করে।"
          },
          {
            "en": "Which house is it? Ibn Zayd says the Fire, and argues from the text: Allah has made it clear and told you, by saying next, Hell, in which they will burn. At-Tabari likewise reads 14:29 as the explanation of the phrase, and Qatada calls it their home in the Hereafter. As-Sa'di agrees. But al-Qurtubi records another view from 'Ali (RA) and Mujahid: it is the day of Badr. Al-Baghawi, bringing the report of 'Amr through al-Bukhari, also has it as the day of Badr.",
            "bn": "কোন ঘর সেটি? ইবন যায়দ বলেন জাহান্নামের আগুন। তাঁর যুক্তি আয়াত থেকেই: আল্লাহ নিজেই তা স্পষ্ট করে জানিয়ে দিয়েছেন, কারণ পরেই বলেছেন, জাহান্নাম, যাতে তারা দগ্ধ হবে। তাবারীও ১৪:২৯ আয়াতকে এ কথার ব্যাখ্যা হিসেবে পড়েন। কাতাদা বলেন, এটি আখিরাতে তাদের ঘর। সা'দীও একমত। তবে কুরতুবী আলী (রাঃ) ও মুজাহিদ থেকে আরেকটি মত আনেন: এটি বদরের দিন। বুখারীর সূত্রে আমরের বর্ণনাটি আনতে গিয়ে বাগাভীর পাঠেও আছে বদরের দিন।"
          },
          {
            "en": "In Sahih al-Bukhari itself (3977) the wording has both: the Fire, on the day of Badr. The Muyassar joins them into a single road: the leaders caused their followers to be brought out to Badr, they were killed, and their end became the home of ruin, which is Hell. On that telling the battlefield is where the journey turned and the Fire is where it stopped. The next verse closes on al-qarar, the place of settling, the very thing the uprooted tree of 14:26 was said to lack.",
            "bn": "খোদ সহীহ বুখারীর পাঠে (৩৯৭৭) দুটোই আছে: আগুন, বদরের দিন। মুয়াসসার দুটোকে এক পথের দুই মাথা হিসেবে মেলায়। নেতাদের কারণে অনুসারীদের বদরে নিয়ে যাওয়া হলো, সেখানে তারা নিহত হলো, আর তাদের শেষ ঠিকানা হলো ধ্বংসের ঘর, অর্থাৎ জাহান্নাম। এই বর্ণনায় যুদ্ধের ময়দান সেই জায়গা যেখানে পথ মোড় নেয়, আর আগুন সেই জায়গা যেখানে পথ থামে। পরের আয়াত শেষ হয় আল-কারার শব্দে, অর্থাৎ থিতু হওয়ার জায়গা। ১৪:২৬ আয়াতের উপড়ে ফেলা গাছের ঠিক এটাই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "What We Do With the Gift",
          "bn": "নিয়ামত হাতে নিয়ে আমরা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who were given the favour of Allah, put disbelief in its place and took others down with them. It licenses nothing against any living person, tribe, city or community, and it is not a label to fix on a leader we dislike. The commentaries read here attach no saying of the Prophet ﷺ to it; what they carry are the explanations of Companions and later scholars. Who stands under these words today is known to Allah, not to us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: কিছু লোক আল্লাহর অনুগ্রহ পেয়েছিল, তার জায়গায় কুফর বসিয়েছিল, আর অন্যদেরও সঙ্গে নিয়ে ডুবেছিল। কোনো জীবিত ব্যক্তি, গোত্র, শহর বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। অপছন্দের কোনো নেতার গায়ে সেঁটে দেওয়ার তকমাও এটি নয়। এখানে পড়া তাফসীরগুলো আয়াতটির সঙ্গে নবী ﷺ-এর কোনো বাণী যুক্ত করেনি। সেখানে আছে সাহাবী ও পরের আলেমদের ব্যাখ্যা। আজ কে এ কথার আওতায় পড়ে, তা আল্লাহ জানেন, আমরা জানি না।"
          },
          {
            "en": "What it leaves with a reader is a question about exchange. If Muhammad ﷺ is the favour, then his teaching is still in our hands, and Ibn Kathir names the two things owed to it: to accept it and to give thanks for it. Neglect is quieter than denial and is not the same thing, yet it too leaves a gift unused. Ma'arif al-Qur'an ends its comment by saying that to reject the oneness of Allah is to turn what was a blessing into a punishment.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় বদলের এক প্রশ্ন। মুহাম্মাদ ﷺ-ই যদি সেই অনুগ্রহ হন, তবে তাঁর শিক্ষা তো আজও আমাদের হাতে। ইবন কাসীর এর দুটি পাওনার কথা বলেন: তা গ্রহণ করা, আর তার শুকরিয়া আদায় করা। অবহেলা অস্বীকারের মতো সরব নয়, দুটো এক জিনিসও নয়। তবু অবহেলাতেও নিয়ামত পড়ে থাকে, কাজে লাগে না। মাআরিফুল কুরআন আলোচনা শেষ করে এ কথা বলে: তাওহীদ প্রত্যাখ্যান করা মানে যা ছিল নিয়ামত, তাকে শাস্তিতে বদলে ফেলা।"
          },
          {
            "en": "The second question is about the people behind us. As-Sa'di's phrase, from the very side where benefit was expected, could be said of a parent, a teacher, an elder brother or a friend whose word is trusted. Nobody in those places has to intend harm in order to do it; it is enough to make a wrong road look fair. The same trust can carry people the other way, when the one they watch is seen to receive Allah's guidance gladly and to thank Him for it aloud.",
            "bn": "দ্বিতীয় প্রশ্নটা আমাদের পেছনের মানুষদের নিয়ে। যেদিক থেকে উপকারের আশা ছিল, ঠিক সেদিক থেকেই: সা'দীর এ কথা খাটতে পারে মা-বাবা, শিক্ষক, বড় ভাই কিংবা এমন বন্ধুর বেলায়, যার কথায় মানুষ ভরসা করে। ক্ষতি করতে হলে ক্ষতির ইচ্ছা থাকা লাগে না। ভুল পথটাকে সুন্দর করে দেখালেই যথেষ্ট। সেই একই ভরসা মানুষকে উল্টো দিকেও নিয়ে যেতে পারে। তারা যাকে দেখে শেখে, তাকে যদি দেখে খুশি মনে আল্লাহর হিদায়াত নিতে, আর মুখ ফুটে তাঁর শুকরিয়া আদায় করতে।"
          }
        ]
      }
    ]
  },
  "14:30": {
    "sections": [
      {
        "h": {
          "en": "After the Home of Ruin",
          "bn": "ধ্বংসের ঘরের পরের কথা"
        },
        "p": [
          {
            "en": "Verse 14:30 does not open a new subject; it finishes a portrait begun two verses earlier. In 14:28 the listener is asked to consider those who exchanged the favour of Allah for disbelief and settled their people in the home of ruin, which 14:29 names as Hell, a wretched place to settle. Then comes wa-ja'alu, and they made. At-Tabari draws the line between the verses himself: the ones who set up rivals to their Lord here are the same people who exchanged the favour of Allah for disbelief.",
            "bn": "১৪:৩০ আয়াত নতুন কোনো প্রসঙ্গ শুরু করে না; দুই আয়াত আগে যে ছবি আঁকা শুরু হয়েছিল, এটি তা সম্পূর্ণ করে। ১৪:২৮ আয়াতে শ্রোতাকে ভাবতে বলা হয় তাদের কথা, যারা আল্লাহর অনুগ্রহের বদলে কুফর গ্রহণ করেছে আর নিজেদের জাতিকে নামিয়ে এনেছে ধ্বংসের ঘরে। ১৪:২৯ আয়াত সেই ঘরের নাম বলে দেয়: জাহান্নাম, বসবাসের জন্য কত নিকৃষ্ট জায়গা। তারপর আসে ওয়া জাআলূ, আর তারা বানাল। দুই আয়াতের সংযোগ তাবারী নিজেই স্পষ্ট করে দেন: এখানে যারা নিজেদের রবের প্রতিদ্বন্দ্বী দাঁড় করায়, তারা সেই একই লোক, যারা আল্লাহর অনুগ্রহকে কুফর দিয়ে বদলে নিয়েছিল।"
          },
          {
            "en": "Who were they? Al-Bukhari records (no. 4700) that when Ibn 'Abbas (RA) heard 14:28 he said they were the disbelievers among the people of Makkah. That is the statement of a Companion, not a saying of the Prophet ﷺ, and it concerns 14:28 rather than this verse. At-Tabari carries many reports, most of them to the same effect, among them 'Ali (RA) naming the disbelievers of Quraysh at Badr. Ibn Kathir, in the abridged English edition, then widens the description to all disbelievers, since Muhammad ﷺ was sent as a mercy to all people.",
            "bn": "তারা কারা? বুখারী বর্ণনা করেছেন (নং ৪৭০০), ইবন আব্বাস (রাঃ) ১৪:২৮ আয়াত শুনে বলেছিলেন, এরা মক্কাবাসীদের মধ্যকার কাফিররা। এটি একজন সাহাবীর উক্তি, নবী ﷺ-এর বাণী নয়, আর তা ১৪:২৮ আয়াত নিয়ে, এই আয়াত নিয়ে নয়। তাবারী বহু বর্ণনা এনেছেন, যার অধিকাংশ একই মর্মের, তার একটিতে আলী (রাঃ) বদরের দিনের কুরাইশ কাফিরদের কথা বলেন। ইবন কাসীর, তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে, বর্ণনাটিকে সব কাফির পর্যন্ত বিস্তৃত করেন, কারণ মুহাম্মাদ ﷺ-কে সমগ্র মানবজাতির জন্য রহমত হিসেবে পাঠানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivals for One Without Equal",
          "bn": "যাঁর সমকক্ষ নেই, তাঁর প্রতিদ্বন্দ্বী"
        },
        "p": [
          {
            "en": "Andad is the plural of nidd. Ma'arif al-Qur'an defines a nidd as a like or an equal, and says idols were called andad because those who worshipped them, by their deeds, treated them as the equal of God. At-Tabari says only that they made partners for Allah, and relays from Qatada a one-word gloss: al-andad, the partners. As-Sa'di pairs two words, peers and partners. Al-Baghawi glosses the word as likenesses, and his printed text adds at once, in brackets: and Allah has no nidd.",
            "bn": "আনদাদ শব্দটি নিদ্দ-এর বহুবচন। মাআরিফুল কুরআন নিদ্দ-এর অর্থ করে সদৃশ বা সমকক্ষ, আর বলে, মূর্তিগুলোকে আনদাদ বলা হতো কারণ যারা সেগুলোর পূজা করত, তারা নিজেদের কাজের মাধ্যমে সেগুলোকে আল্লাহর সমকক্ষ গণ্য করত। তাবারী শুধু বলেন, তারা আল্লাহর জন্য শরীক বানিয়েছিল, আর কাতাদা থেকে এক শব্দের ব্যাখ্যা উদ্ধৃত করেন: আনদাদ মানে শরীকেরা। সা'দী দুটি শব্দ পাশাপাশি রাখেন: সমতুল্য ও শরীক। বাগাভী শব্দটির অর্থ করেন সদৃশসমূহ, আর তাঁর মুদ্রিত পাঠে সঙ্গে সঙ্গে বন্ধনীর ভেতরে যোগ করা আছে: অথচ আল্লাহর কোনো নিদ্দ নেই।"
          },
          {
            "en": "The commentators differ on how concrete to be. Al-Qurtubi names the thing: idols which they worshipped. He points back to al-Baqara, where he had already treated the word; that surah's 2:22 is the verse that says, do not set up andad for Allah while you know. Ibn Kathir and al-Muyassar describe the act rather than the object: they made partners for Him and worshipped them alongside Him. Ibn Kathir then adds what makes this verse heavier than a private error: and they called people to that.",
            "bn": "কতটা নির্দিষ্ট করে বলবেন, এ নিয়ে তাফসীরকারদের মধ্যে পার্থক্য আছে। কুরতুবী বস্তুটির নাম বলেন: মূর্তি, যেগুলোর তারা পূজা করত। তিনি পাঠককে সূরা বাকারায় ফিরিয়ে দেন, যেখানে শব্দটি নিয়ে আগেই আলোচনা করেছেন; সেই সূরার ২:২২ আয়াতই বলে, জেনেশুনে আল্লাহর জন্য আনদাদ দাঁড় করিও না। ইবন কাসীর ও মুয়াসসার বস্তুর বদলে কাজটির বর্ণনা দেন: তারা তাঁর জন্য শরীক বানিয়েছিল আর তাঁর সঙ্গে সেগুলোর ইবাদত করত। তারপর ইবন কাসীর এমন একটি কথা যোগ করেন, যা এ আয়াতকে ব্যক্তিগত ভুলের চেয়ে ভারী করে তোলে: আর তারা মানুষকেও সেদিকে ডাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "Li-Yudillu or Li-Yadillu",
          "bn": "লিইউদিল্লূ, নাকি লিইয়াদিল্লূ"
        },
        "p": [
          {
            "en": "Li-yudillu 'an sabilihi is read in two ways, and the commentators report both. At-Tabari says the general body of Kufan readers read li-yudillu, with the vowel u, meaning: so that they lead people astray from the path of Allah by what they did. The general body of Basran readers read li-yadillu, with a, meaning: so that those who set up the rivals themselves go astray from the path of Allah. One reading looks outward to the people misled, the other inward to the misleaders.",
            "bn": "লিইউদিল্লূ আন সাবীলিহী অংশটি দুইভাবে পড়া হয়, আর তাফসীরকারেরা দুটিই উল্লেখ করেন। তাবারী বলেন, কূফার অধিকাংশ কারী পড়েছেন লিইউদিল্লূ, উ-স্বরে, যার অর্থ: যাতে তারা নিজেদের এই কাজ দিয়ে মানুষকে আল্লাহর পথ থেকে বিপথে নেয়। বসরার অধিকাংশ কারী পড়েছেন লিইয়াদিল্লূ, আ-স্বরে, যার অর্থ: যাতে প্রতিদ্বন্দ্বী দাঁড় করানো লোকেরা নিজেরাই আল্লাহর পথ থেকে বিপথগামী হয়। একটি পাঠ তাকায় বাইরের দিকে, বিপথে নেওয়া মানুষদের দিকে; অন্যটি তাকায় ভেতরের দিকে, যারা বিপথে নেয় তাদের দিকে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi name readers rather than cities. Both say Ibn Kathir and Abu 'Amr read with a, and the others with u. This Ibn Kathir is the Qur'an reader, not the commentator quoted elsewhere in this article. Both add that the same difference occurs in al-Hajj, in Luqman and in az-Zumar, and the same phrase does stand in 22:9, 31:6 and 39:8. So the question is not peculiar to this verse; it runs through a phrase the Qur'an uses again and again.",
            "bn": "কুরতুবী ও বাগাভী শহরের বদলে কারীদের নাম বলেন। দুজনেই বলেন, ইবন কাসীর ও আবু আমর আ-স্বরে পড়েছেন, আর বাকিরা উ-স্বরে। এই ইবন কাসীর কুরআনের কারী, এ প্রবন্ধে অন্যত্র উদ্ধৃত তাফসীরকার নন। দুজনেই যোগ করেন, একই পাঠভেদ আছে সূরা হাজ্জ, সূরা লুকমান ও সূরা যুমারে, আর সত্যিই একই বাক্যাংশ পাওয়া যায় ২২:৯, ৩১:৬ ও ৩৯:৮ আয়াতে। অর্থাৎ প্রশ্নটি শুধু এই আয়াতের নয়; কুরআনে বারবার আসা একটি বাক্যাংশ জুড়েই তা বিস্তৃত।"
          },
          {
            "en": "Neither reading is set aside in the texts fetched for this verse. At-Tabari reports both as the readings of whole regions and does not choose between them here. Read together they describe one movement seen from two sides: those who appoint a rival to Allah lose the path themselves, and they take others off it with them. As-Sa'di's gloss keeps the outward side in view: they set up the rivals and called the servants of Allah to worship them.",
            "bn": "এ আয়াতের জন্য সংগৃহীত লেখাগুলোর কোথাও কোনো পাঠকে বাতিল করা হয়নি। তাবারী দুটিকেই পুরো অঞ্চলের পাঠ হিসেবে উল্লেখ করেন, আর এখানে কোনোটিকে বেছে নেন না। দুটি পাঠ একসঙ্গে পড়লে একই চলাকে দুই দিক থেকে দেখা যায়: যারা আল্লাহর প্রতিদ্বন্দ্বী দাঁড় করায়, তারা নিজেরা পথ হারায়, আর অন্যদেরও সঙ্গে নিয়ে পথ থেকে সরে যায়। সা'দীর ব্যাখ্যা বাইরের দিকটা চোখের সামনে রাখে: তারা প্রতিদ্বন্দ্বী দাঁড় করিয়েছিল আর আল্লাহর বান্দাদের সেগুলোর ইবাদতের দিকে ডেকেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Aim, or Their End?",
          "bn": "লক্ষ্য, নাকি শেষ পরিণতি?"
        },
        "p": [
          {
            "en": "The small letter li- raises a further question: does it state what they aimed at, or only where they arrived? At-Tabari glosses both readings with kay, in order that. On the Kufan reading they set up rivals in order to lead people astray; on the Basran, in order that they themselves go astray. He takes the lam as one of purpose either way, and al-Muyassar's paraphrase runs the same line: they set up partners so as to draw people away from His religion.",
            "bn": "ছোট্ট অক্ষর লি- আরেকটি প্রশ্ন তোলে: এটি কি তাদের লক্ষ্য জানায়, নাকি শুধু জানায় তারা কোথায় গিয়ে পৌঁছাল? তাবারী দুটি পাঠেরই ব্যাখ্যা করেন কাই শব্দ দিয়ে, যার অর্থ যাতে। কূফার পাঠে তারা প্রতিদ্বন্দ্বী দাঁড় করায় যাতে মানুষকে বিপথে নিতে পারে; বসরার পাঠে, যাতে তারা নিজেরাই বিপথে যায়। দুই ক্ষেত্রেই তিনি লাম-কে উদ্দেশ্যবাচক ধরেন। মুয়াসসারের ভাষ্যও একই পথে চলে: তারা শরীক দাঁড় করিয়েছিল, যাতে মানুষকে তাঁর দ্বীন থেকে দূরে সরিয়ে দিতে পারে।"
          },
          {
            "en": "Al-Qurtubi reads the Basran reading another way. Those who read it with a, he says, mean that they go astray from the path of Allah as a consequence: their end is misleading and misguidance. And he names the letter: this is lam al-'aqibah, the lam of outcome. The reasoning is easy to follow. A man does not usually set out to lose his own way, so on that reading the letter marks where a course ended rather than what was intended. Al-Baghawi reports both readings without discussing the lam.",
            "bn": "কুরতুবী বসরার পাঠটি অন্যভাবে পড়েন। তিনি বলেন, যারা আ-স্বরে পড়েন, তাদের মতে অর্থ হলো তারা পরিণামে আল্লাহর পথ থেকে বিপথে যায়: তাদের শেষ পরিণতি অন্যকে বিপথে নেওয়া আর নিজেরা পথভ্রষ্ট হওয়া। আর তিনি অক্ষরটির নাম বলে দেন: এটি লামুল আকিবা, পরিণতির লাম। যুক্তিটা বোঝা কঠিন নয়। মানুষ সাধারণত নিজের পথ হারানোর লক্ষ্য নিয়ে যাত্রা শুরু করে না, তাই এ পাঠে অক্ষরটি জানায় কোনো পথ কোথায় গিয়ে শেষ হলো, কী উদ্দেশ্য ছিল তা নয়। বাগাভী দুটি পাঠ উল্লেখ করেন, কিন্তু লাম নিয়ে কিছু বলেন না।"
          },
          {
            "en": "So the difference is real, and it stays a difference. At-Tabari reads purpose on both readings; al-Qurtubi reads outcome on the Basran reading. Either way, the verse will not treat the setting up of a rival as a private opinion without effect. Whether misguidance was the aim or only the result, the text lays it at the door of the people who made the rivals, and the next clause tells them what it will cost.",
            "bn": "অতএব পার্থক্যটি বাস্তব, আর তা পার্থক্য হিসেবেই থাকে। তাবারী দুই পাঠেই উদ্দেশ্য দেখেন; কুরতুবী বসরার পাঠে দেখেন পরিণতি। যেভাবেই পড়া হোক, আয়াতটি প্রতিদ্বন্দ্বী দাঁড় করানোকে প্রভাবহীন কোনো ব্যক্তিগত মত হিসেবে দেখে না। বিপথগামিতা লক্ষ্য ছিল, নাকি কেবল ফল, যা-ই হোক, পাঠ্যটি তার দায় চাপায় প্রতিদ্বন্দ্বী নির্মাতাদের ঘাড়েই, আর পরের বাক্যাংশ তাদের জানিয়ে দেয় এর মূল্য কী হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoy, Said as a Threat",
          "bn": "ভোগ করো, হুমকির সুরে"
        },
        "p": [
          {
            "en": "Qul tamatta'u: say, enjoy yourselves. The verb is a command, and at-Tabari is careful about what kind. Say to them, O Muhammad, enjoy the life of this world, as a threat from Allah to them: not a permission to enjoy it, and not a command given by way of worship, but rebuke, menace and warning. The next clause, he says, makes that plain, so the imperative has to be read in the light of where the sentence ends.",
            "bn": "কুল তামাত্তাঊ: বলো, ভোগ করে নাও। ক্রিয়াটি আদেশসূচক, আর কোন ধরনের আদেশ, তা নিয়ে তাবারী সতর্ক। হে মুহাম্মাদ, তাদের বলো, দুনিয়ার জীবন ভোগ করে নাও। এটি তাদের প্রতি আল্লাহর পক্ষ থেকে হুমকি: ভোগ করার অনুমতি নয়, ইবাদত হিসেবে দেওয়া আদেশও নয়, বরং তিরস্কার, ভীতিপ্রদর্শন আর সতর্কবাণী। তিনি বলেন, পরের বাক্যাংশ বিষয়টা পরিষ্কার করে দেয়, তাই আদেশটি পড়তে হবে বাক্যটি যেখানে গিয়ে শেষ হয়েছে, তার আলোয়।"
          },
          {
            "en": "Al-Qurtubi calls it wa'id, a warning of punishment, and finds more in the choice of verb: it points to how little their worldly pleasures amount to, since they are cut off. As-Sa'di supplies an object: enjoy your disbelief and your misguidance for a little while, for it will not benefit you. Al-Baghawi glosses it simply as live in the world, and Ma'arif al-Qur'an defines tamattu' as drawing a temporary benefit from something.",
            "bn": "কুরতুবী একে বলেন ওয়াঈদ, শাস্তির সতর্কবাণী, আর ক্রিয়াটির নির্বাচনে আরও কিছু দেখেন: এটি ইঙ্গিত করে, তাদের দুনিয়াবি আনন্দ কত সামান্য, কারণ তা একসময় ছিন্ন হয়ে যায়। সা'দী ক্রিয়ার একটি কর্ম জুড়ে দেন: নিজেদের কুফর আর পথভ্রষ্টতা নিয়ে অল্প কিছুদিন ভোগ করে নাও, তা তোমাদের কোনো উপকারে আসবে না। বাগাভী সহজভাবে অর্থ করেন: দুনিয়াতে জীবন কাটাও। আর মাআরিফুল কুরআন তামাত্তু-এর সংজ্ঞা দেয়: কোনো কিছু থেকে সাময়িক উপকার আদায় করা।"
          },
          {
            "en": "As-Sa'di's wording echoes 39:8, where the Qur'an uses nearly the same frame for a single man. When harm touches him he calls on his Lord; when a favour is granted he forgets, and sets up andad for Allah to lead astray from His path. Say: enjoy your disbelief a little; you are among the companions of the Fire. The plural here addresses a group, the singular there a person who forgot his Lord once his hardship lifted. The command and the end are the same.",
            "bn": "সা'দীর ভাষা মনে করিয়ে দেয় ৩৯:৮ আয়াতকে, যেখানে কুরআন প্রায় একই কাঠামো ব্যবহার করে একজন মানুষের জন্য। বিপদ ছুঁলে সে তার রবকে ডাকে; অনুগ্রহ পেলে ভুলে যায়, আর আল্লাহর পথ থেকে বিপথে নিতে তাঁর জন্য আনদাদ দাঁড় করায়। বলো: তোমার কুফর নিয়ে অল্প কিছুদিন ভোগ করে নাও; তুমি তো জাহান্নামের অধিবাসীদের একজন। এখানে বহুবচন সম্বোধন করে একটি দলকে, সেখানে একবচন সম্বোধন করে এমন এক ব্যক্তিকে, যে কষ্ট দূর হতেই তার রবকে ভুলে গেছে। আদেশ আর পরিণতি দুই জায়গায় একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Road Arrives",
          "bn": "পথ যেখানে গিয়ে পৌঁছায়"
        },
        "p": [
          {
            "en": "Fa-inna masirakum ila n-nar: for your destination is the Fire. Each commentator gives masir its own glosses. Ibn Kathir has your return and your refuge; al-Qurtubi, your being sent back and your return to the punishment of Hell. As-Sa'di gathers three, your outcome, your settling place and your abode, and adds: and wretched is the destination. The word that closed 14:29, al-qarar, the settlement, is answered here by a word for arrival at the end of a road.",
            "bn": "ফাইন্না মাসীরাকুম ইলান নার: কারণ তোমাদের গন্তব্য জাহান্নাম। প্রত্যেক তাফসীরকার মাসীর শব্দের নিজস্ব ব্যাখ্যা দেন। ইবন কাসীরের ভাষায়: তোমাদের ফেরার জায়গা ও আশ্রয়স্থল; কুরতুবীর ভাষায়: জাহান্নামের শাস্তির দিকে তোমাদের ফিরিয়ে দেওয়া ও তোমাদের প্রত্যাবর্তন। সা'দী তিনটি শব্দ একত্র করেন: তোমাদের পরিণাম, তোমাদের অবস্থানস্থল, তোমাদের ঠিকানা, আর যোগ করেন: কত নিকৃষ্ট সেই গন্তব্য। ১৪:২৯ আয়াত যে শব্দে শেষ হয়েছিল, আল-কারার, অর্থাৎ বসবাসের জায়গা, এখানে তার জবাব আসে এমন এক শব্দে, যা পথের শেষে পৌঁছানো বোঝায়।"
          },
          {
            "en": "Ibn Kathir paraphrases the whole command bluntly: whatever you are able to do in this world, do it, for whatever happens, your return is to the Fire. He sets beside it two verses. In 31:24 Allah says, We let them enjoy a little, then We drive them to a harsh punishment. In 10:70: an enjoyment in this world, then to Us is their return, then We make them taste the severe punishment for what they used to deny.",
            "bn": "ইবন কাসীর পুরো আদেশটির ভাষ্য দেন সোজাসাপ্টা: দুনিয়ায় যা কিছু করতে পারো, করে নাও, কারণ যা-ই ঘটুক, তোমাদের ফেরা জাহান্নামেই। এর পাশে তিনি দুটি আয়াত রাখেন। ৩১:২৪ আয়াতে আল্লাহ বলেন, আমি তাদের অল্প কিছুদিন ভোগ করতে দিই, তারপর তাদের ঠেলে নিয়ে যাই কঠিন শাস্তির দিকে। আর ১০:৭০ আয়াতে: দুনিয়ায় কিছু ভোগ, তারপর আমার কাছেই তাদের ফেরা, তারপর তাদের কুফরের কারণে আমি তাদের কঠোর শাস্তির স্বাদ গ্রহণ করাব।"
          },
          {
            "en": "At-Tabari and al-Muyassar add the clock. Enjoy yourselves in this life, at-Tabari writes, for it passes quickly from you, and to the Fire you will soon come, and there you will know the aftermath of your enjoyment in this world through disobedience to Allah and disbelief in Him. The pleasure is not called false or tasteless. It is called short, and it is measured by what comes after it.",
            "bn": "তাবারী ও মুয়াসসার এর সঙ্গে সময়ের হিসাব জুড়ে দেন। তাবারী লেখেন, দুনিয়ার জীবন ভোগ করে নাও, কারণ তা দ্রুত তোমাদের কাছ থেকে সরে যাবে, আর অচিরেই তোমরা জাহান্নামে পৌঁছাবে, সেখানে জানতে পারবে আল্লাহর অবাধ্যতা আর তাঁর প্রতি কুফরের মধ্য দিয়ে দুনিয়ায় যে ভোগ করেছিলে, তার পরিণাম কী। এখানে আনন্দকে মিথ্যা বা স্বাদহীন বলা হয়নি। বলা হয়েছে ক্ষণস্থায়ী, আর তার মাপ ঠিক হয় পরে যা আসে তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Favour, Another Use",
          "bn": "একই অনুগ্রহ, ভিন্ন ব্যবহার"
        },
        "p": [
          {
            "en": "The next verse turns at once. Qul li-'ibadiya alladhina amanu: tell My servants who have believed to establish prayer and spend from what We have provided them, secretly and openly, before a Day comes with no trade and no friendship. Ma'arif al-Qur'an reads the verses as a pair: the first deplores the conduct of the disbelievers and points to their evil end, and the second marks out the believers and gives them commands by which to fulfil the duty of gratitude.",
            "bn": "পরের আয়াতেই দিক বদলে যায়। কুল লিইবাদিয়াল্লাযীনা আমানূ: আমার ঈমানদার বান্দাদের বলো, তারা যেন নামায কায়েম করে আর আমি তাদের যা দিয়েছি তা থেকে গোপনে ও প্রকাশ্যে ব্যয় করে, এমন একদিন আসার আগে, যেদিন কোনো কেনাবেচা নেই, কোনো বন্ধুত্বও নেই। মাআরিফুল কুরআন আয়াত দুটিকে জোড়া হিসেবে পড়ে: প্রথমটি কাফিরদের আচরণের নিন্দা করে আর তাদের মন্দ পরিণতির দিকে ইঙ্গিত দেয়; দ্বিতীয়টি মুমিনদের আলাদা করে চিহ্নিত করে আর তাদের এমন কিছু আদেশ দেয়, যা দিয়ে তারা কৃতজ্ঞতার দায়িত্ব পালন করতে পারে।"
          },
          {
            "en": "Ma'arif makes the contrast explicit in its paraphrase: though the disbelievers of Makkah turned their backs on the favour of Allah, tell My believing servants to pray and to spend. The favour that one group exchanged for disbelief becomes, for the other, the material of thanks. Both commands begin with qul, say. One says enjoy, the other says pray and give, and the reader is left to see which use of a short life the Qur'an commends.",
            "bn": "মাআরিফ নিজের ভাষ্যে বৈপরীত্যটি স্পষ্ট করে দেয়: মক্কার কাফিররা আল্লাহর অনুগ্রহ থেকে মুখ ফিরিয়ে নিলেও, আমার ঈমানদার বান্দাদের বলো, তারা যেন নামায পড়ে আর ব্যয় করে। যে অনুগ্রহকে একদল কুফর দিয়ে বদলে নিয়েছিল, অন্যদলের কাছে সেটাই হয়ে ওঠে কৃতজ্ঞতার উপকরণ। দুটি আদেশই শুরু হয় কুল দিয়ে, অর্থাৎ বলো। একটি বলে ভোগ করো, অন্যটি বলে নামায পড়ো আর দান করো। পাঠকের উপর ছেড়ে দেওয়া হয় বোঝার ভার: অল্প এই জীবনের কোন ব্যবহারকে কুরআন প্রশংসা করে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and none reports an occasion of revelation for it. What they give is language, the two readings and the setting. The reports about 14:28 already noted, from Ibn 'Abbas (RA) and 'Ali (RA), are statements of Companions about the identity of the people described, not sayings of the Prophet ﷺ, and they belong to the verse before this.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আর কোনোটিই এর অবতরণের কোনো প্রেক্ষাপট উল্লেখ করেনি। তারা যা দেয় তা হলো ভাষা, দুটি পাঠ আর প্রসঙ্গ। ১৪:২৮ আয়াত নিয়ে আগে উল্লেখ করা বর্ণনাগুলো, ইবন আব্বাস (রাঃ) ও আলী (রাঃ) থেকে, বর্ণিত লোকেরা কারা ছিল সে সম্পর্কে সাহাবীদের উক্তি, নবী ﷺ-এর বাণী নয়, আর সেগুলো এর আগের আয়াতের সঙ্গে সম্পর্কিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Not Ours to Issue",
          "bn": "এ সতর্কবাণী আমাদের দেওয়ার নয়"
        },
        "p": [
          {
            "en": "The verse describes what it describes: a group, whom Ibn 'Abbas (RA) identified as the disbelievers of Makkah, who set up rivals to Allah, drew others from His path and were told where that would end. It licenses nothing against any living person or community. It gives no reader a way of deciding who now stands under its last clause, and no warrant to say to anyone, enjoy yourself, your destination is the Fire. That sentence was given to the Prophet ﷺ to say, by command.",
            "bn": "আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: একটি দল, যাদের ইবন আব্বাস (রাঃ) মক্কার কাফির হিসেবে চিহ্নিত করেছেন, যারা আল্লাহর প্রতিদ্বন্দ্বী দাঁড় করিয়েছিল, অন্যদের তাঁর পথ থেকে সরিয়ে নিয়েছিল, আর যাদের জানিয়ে দেওয়া হয়েছিল এর শেষ কোথায়। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজ কে এর শেষ বাক্যাংশের আওতায় পড়ে, তা ঠিক করার কোনো উপায় এটি কোনো পাঠকের হাতে দেয় না, আর কাউকে এ কথা বলার অধিকারও দেয় না যে, ভোগ করে নাও, তোমার গন্তব্য জাহান্নাম। সে বাক্য নবী ﷺ-কে বলতে দেওয়া হয়েছিল আল্লাহর আদেশে।"
          },
          {
            "en": "What the verse does hand the reader is a set of questions about himself. The commentators gloss nidd as a like, an equal, a partner; a reader can ask what in his own life has been given standing of that kind in his love, his fear or his trust. Ibn Kathir's addition, they called people to that, shows that such a rival seldom stays private. And the lam that al-Qurtubi calls the lam of outcome warns that a course may end where no one meant it to.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা হলো নিজের সম্পর্কে কিছু প্রশ্ন। তাফসীরকারেরা নিদ্দ-এর ব্যাখ্যা করেন সদৃশ, সমকক্ষ, শরীক হিসেবে; পাঠক নিজেকে জিজ্ঞেস করতে পারে, তার ভালোবাসায়, ভয়ে বা ভরসায় কোন জিনিস এমন মর্যাদা পেয়ে গেছে। ইবন কাসীরের সংযোজন, তারা মানুষকেও সেদিকে ডাকত, দেখায় যে এমন প্রতিদ্বন্দ্বী খুব কমই ব্যক্তিগত থাকে। আর কুরতুবী যে লামকে পরিণতির লাম বলেন, তা সতর্ক করে: কোনো পথ এমন জায়গায় শেষ হতে পারে, যেখানে কেউ পৌঁছাতে চায়নি।"
          },
          {
            "en": "The word tamatta'u reaches anyone who is enjoying life without thinking of its end, and at-Tabari insists it is no permission. A long stretch of comfort is not evidence of approval; in 31:24 it is the very thing that comes before the reckoning. The verse that follows shows another way to spend the same days: prayer kept up, and giving, secretly and openly, before the Day that 14:31 describes.",
            "bn": "তামাত্তাঊ শব্দটি পৌঁছে যায় এমন প্রত্যেকের কাছে, যে জীবনের শেষের কথা না ভেবে জীবন উপভোগ করছে, আর তাবারী জোর দিয়ে বলেন, এটি অনুমতি নয়। দীর্ঘ আরামের সময় সন্তুষ্টির প্রমাণ নয়; ৩১:২৪ আয়াতে ঠিক সেটাই আসে হিসাবের আগে। পরের আয়াত একই দিনগুলো কাটানোর আরেক পথ দেখায়: নামায কায়েম রাখা, আর গোপনে ও প্রকাশ্যে দান করা, সেই দিনের আগে, যার বর্ণনা ১৪:৩১ আয়াতে আছে।"
          }
        ]
      }
    ]
  },
  "14:31": {
    "sections": [
      {
        "h": {
          "en": "Turning to Those Who Believed",
          "bn": "এবার যারা ঈমান এনেছে"
        },
        "p": [
          {
            "en": "In 14:28 came people who exchanged the favour of Allah for disbelief, and 14:30 ended with the Fire. Now the Prophet ﷺ is told to speak to others: qul li-'ibadiya alladhina amanu, tell My servants who have believed. Al-Qurtubi joins both groups in a single sentence: the people of Makkah exchanged Allah's favour for disbelief, so tell those who believed and made their servanthood real to establish the prayer. The earlier verses describe the people they describe, and they license nothing against any living person or community.",
            "bn": "১৪:২৮ আয়াতে ছিল তাদের কথা, যারা আল্লাহর নিয়ামতের বদলে কুফর নিয়েছে। ১৪:৩০ শেষ হয়েছে জাহান্নামের কথায়। এবার নবী ﷺ-কে বলা হচ্ছে অন্যদের সঙ্গে কথা বলতে: কুল লিইবাদিয়াল্লাযীনা আমানূ, আমার যে বান্দারা ঈমান এনেছে তাদের বলুন। কুরতুবী দুটোকে এক বাক্যে জুড়ে দেন। মক্কাবাসী আল্লাহর নিয়ামতকে কুফর দিয়ে বদলে ফেলেছে, কাজেই যারা ঈমান এনেছে আর নিজের বন্দেগিকে সত্য করে তুলেছে, তাদের বলুন নামায কায়েম করতে। আগের আয়াতগুলো যাদের কথা বলেছে, তাদের কথাই বলেছে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে সেগুলো কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "Before any command, these people are given two descriptions. They are My servants, which Ma'arif al-Qur'an counts as a great honour. And they have believed, which at-Tabari spells out: they believed in you, O Muhammad, and affirmed that what you brought them is from Me. As-Sa'di then looks at what the command is for. It holds the fullest good for them, he says, and they are to seize the opportunity before it is no longer possible. Read with him, the command sounds like advice from a Lord who wants them to do well.",
            "bn": "আদেশের আগেই তাদের দুটি পরিচয় দেওয়া হলো। তারা ‘আমার বান্দা’, মাআরিফুল কুরআন এটিকে বড় এক সম্মান হিসেবে দেখে। আর তারা ঈমান এনেছে। তাবারী কথাটা খুলে বলেন: হে মুহাম্মাদ, তারা আপনার উপর ঈমান এনেছে, আর মেনে নিয়েছে যে আপনি যা এনেছেন তা আমার কাছ থেকেই। সা'দী তাকান আদেশটা কীসের জন্য সেদিকে। তাঁর কথায়, এতে আছে তাদের সবচেয়ে বড় কল্যাণ, আর সুযোগ হাতছাড়া হওয়ার আগেই তা কাজে লাগাতে বলা হচ্ছে। তাঁর সঙ্গে পড়লে আদেশটি উপদেশের মতো শোনায়, এমন এক রবের উপদেশ যিনি তাদের ভালো চান।"
          }
        ]
      },
      {
        "h": {
          "en": "Say It, and They Do",
          "bn": "বলুন, আর তারা করে"
        },
        "p": [
          {
            "en": "After qul, say, a listener expects the words themselves: establish the prayer. Instead comes yuqimu, they establish, with the end of the verb cut short. Why that form? Al-Qurtubi gives al-Farra's answer. A command can carry an unspoken condition, as in: obey Allah, He will admit you to the Garden. It means, if you obey Him, He will admit you. The shortened verb marks the result that follows. Al-Baghawi reports the same view from al-Farra.",
            "bn": "কুল, মানে বলুন। এরপর শ্রোতা আশা করেন সরাসরি কথাটা আসবে: নামায কায়েম করো। তার বদলে এসেছে ইউকীমূ, তারা কায়েম করে। আর ক্রিয়াটির শেষটুকু ছোট করা। কেন এমন রূপ? কুরতুবী এখানে ফাররার জবাব আনেন। আদেশের ভেতরে না-বলা একটা শর্ত থাকতে পারে। যেমন বলা হয়, আল্লাহর আনুগত্য করো, তিনি তোমাকে জান্নাতে নেবেন। মানে, যদি আনুগত্য করো, তবে নেবেন। ক্রিয়ার ছোট রূপটি বোঝায়, এটি আগের কথার ফল। বাগাভী ফাররার একই মত জানান।"
          },
          {
            "en": "Az-Zajjaj, also in al-Qurtubi, explains it differently. The sense is let them establish, and the small letter lam that says let was dropped, because qul already shows that absent people are meant. He allows another possibility: the verb answers a command left unsaid, tell them to establish the prayer, and they will establish it. At-Tabari's short note has something of both sides. The form is that of a response, he says, and the meaning is a command: tell them to establish the prayer. Al-Qurtubi sets the explanations side by side and does not choose between them.",
            "bn": "যাজ্জাজের ব্যাখ্যা অন্য রকম, সেটিও কুরতুবীতেই আছে। অর্থ হলো, তারা যেন কায়েম করে। যে ছোট্ট লাম হরফটি ‘যেন’ বোঝায়, সেটি বাদ পড়েছে, কারণ কুল শব্দেই বোঝা যায় কথাটা অনুপস্থিত লোকদের নিয়ে। তিনি আরেকটি সম্ভাবনাও রাখেন: ক্রিয়াটি না-বলা এক আদেশের জবাব। তাদের বলুন নামায কায়েম করতে, তারা কায়েম করবে। তাবারীর ছোট মন্তব্যে দুই দিকেরই কিছুটা আছে। তাঁর মতে রূপটা জবাবের, কিন্তু অর্থ আদেশের: তাদের বলুন, তারা যেন নামায কায়েম করে। কুরতুবী ব্যাখ্যাগুলো পাশাপাশি রাখেন, কোনোটি বেছে নেন না।"
          },
          {
            "en": "On each of these accounts, believers are being asked to pray and to give. Still, the form al-Farra describes leaves room for a thought, which is ours and not his. The sentence runs straight from telling to doing, as though for these servants very little stands in between. A reader can measure that distance in an ordinary day: the minutes between hearing the call to prayer and getting up for it.",
            "bn": "ব্যাখ্যা যেটিই হোক, মুমিনদের কাছে নামায আর দানই চাওয়া হচ্ছে। তবু ফাররা যে রূপের কথা বলেন, তা থেকে একটা ভাবনা আসে। ভাবনাটা আমাদের, তাঁর নয়। বাক্যটি বলা থেকে সোজা করায় চলে যায়, যেন এই বান্দাদের বেলায় দুয়ের মাঝে প্রায় কোনো ফাঁক নেই। সাধারণ একটা দিনে পাঠক নিজের ফাঁকটুকু মেপে দেখতে পারেন: আযান শোনা আর নামাযের জন্য ওঠার মাঝখানে কত মিনিট যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Outward and Inward",
          "bn": "বাইরের নামায, ভেতরের নামায"
        },
        "p": [
          {
            "en": "Yuqimu s-salah: which prayer, and what does establishing it involve? At-Tabari says the five prayers made obligatory on them, with their limits, and he gives with a chain the words of Ibn 'Abbas (RA), that it means the five prayers. Al-Qurtubi says the same. Ibn Kathir describes prayer here as the worship of Allah alone, with no partner. To establish it, he says, is to keep its time and its limits, its bowing, its humility and its prostration. As-Sa'di uses two words: outwardly and inwardly.",
            "bn": "ইউকীমুস সালাহ: কোন নামায, আর কায়েম করা বলতে কী বোঝায়? তাবারী বলেন, তাদের উপর ফরয করা পাঁচ ওয়াক্ত নামায, তার সব সীমা মেনে। সনদসহ তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: উদ্দেশ্য পাঁচ ওয়াক্ত নামায। কুরতুবীও তা-ই বলেন। ইবন কাসীর এখানে নামাযের পরিচয় দেন এক আল্লাহর ইবাদত বলে, যাঁর কোনো শরিক নেই। তাঁর মতে কায়েম করা মানে সময় ও সীমা ঠিক রাখা, রুকু, খুশু আর সিজদা ঠিক রাখা। সা'দী বলেন মাত্র দুটি কথা: বাইরে এবং ভেতরে।"
          },
          {
            "en": "Those two words sort Ibn Kathir's list, though the sorting is ours. The time, the bowing and the prostration can be seen by whoever stands beside us. Humility cannot. Someone is on time yet plans the afternoon from takbir to salam; another feels deeply and keeps postponing. The verse asks for the whole prayer. It also sets beside it a second duty that faces people, and Ibn Kathir opens with the same pair: fulfilling what is due to Allah, and doing good to His creatures.",
            "bn": "ইবন কাসীরের তালিকাটা এই দুই কথায় ভাগ হয়ে যায়, তবে ভাগটা আমাদের করা। সময়, রুকু আর সিজদা পাশে দাঁড়ানো মানুষটিও দেখতে পান। খুশু কেউ দেখে না। কেউ হয়তো ঠিক সময়ে দাঁড়ান, অথচ প্রথম তাকবীর থেকে শেষ সালাম পর্যন্ত বিকেলের কাজের ছক কষেন। আবার কারও মন গলে যায়, কিন্তু নামায পেছাতেই থাকে। আয়াতটি চায় পুরো নামায। তার পাশে রাখে আরেকটি দায়িত্ব, যার মুখ মানুষের দিকে। ইবন কাসীরও শুরু করেন এই জোড়া দিয়ে: আল্লাহর হক আদায়, আর তাঁর সৃষ্টির প্রতি সদাচার।"
          }
        ]
      },
      {
        "h": {
          "en": "Some of What We Gave",
          "bn": "আমার দেওয়া থেকেই কিছু"
        },
        "p": [
          {
            "en": "Wa-yunfiqu mimma razaqnahum: and spend from what We have provided them. At-Tabari adds that it was placed in their hands out of Allah's bounty. Which spending is it? Ibn 'Abbas (RA), in at-Tabari's report, says the zakat of their wealth, and al-Qurtubi gives that from him and others. Ibn Kathir names paying the zakat, spending on relatives and kindness to those who are not kin. As-Sa'di includes what is obligatory, zakat and the upkeep of dependants, and what is recommended, such as charity. The Muyassar also names both kinds.",
            "bn": "ওয়া ইউনফিকূ মিম্মা রাযাকনাহুম: আর আমি তাদের যা দিয়েছি তা থেকে যেন খরচ করে। তাবারী যোগ করেন, আল্লাহ নিজের অনুগ্রহে তা তাদের হাতে তুলে দিয়েছেন। কোন খরচ? তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, তাদের সম্পদের যাকাত। কুরতুবীও এ কথা তাঁর ও অন্যদের সূত্রে আনেন। ইবন কাসীর বলেন যাকাত আদায়, আত্মীয়দের জন্য খরচ আর অনাত্মীয়দের সঙ্গে সদাচারের কথা। সা'দীর হিসাবে ফরয খরচ আছে, যেমন যাকাত ও যাদের ভরণপোষণ নিজের দায়িত্বে তাদের খরচ। মুস্তাহাবও আছে, যেমন সদকা। মুয়াসসারও দুই রকমের কথাই বলেন।"
          },
          {
            "en": "As-Sa'di adds a phrase beside Allah's blessings to them: little or much. The Muyassar says some of what We gave them. No sum is named, and the verse does not scold anyone whose hand is nearly empty. Someone counting coins for the rent is not accused here, and if that rent shelters children or an aged parent, as-Sa'di has already counted the upkeep of dependants as spending. Someone with no money at all is not asked for any, as we read it, and the kindness Ibn Kathir names is still theirs to give. What leaves my hand had first been put into it.",
            "bn": "আল্লাহর দেওয়া নিয়ামতের কথায় সা'দী জুড়ে দেন আরেকটু: অল্প হোক বা বেশি। মুয়াসসার বলেন, আমি যা দিয়েছি তার কিছু অংশ। কোনো অঙ্ক বলা হয়নি, আর যার হাত প্রায় খালি তাকে আয়াতটি বকছেও না। বাড়িভাড়ার টাকা যিনি গুনে গুনে মেলাচ্ছেন, এখানে তাঁর বিরুদ্ধে কোনো অভিযোগ নেই। সেই ভাড়ায় যদি সন্তান বা বৃদ্ধ মা-বাবার মাথা গোঁজার ঠাঁই হয়, তবে সা'দী তো পোষ্যদের ভরণপোষণকেও এই খরচের মধ্যে ধরেছেন। যাঁর কাছে একেবারেই টাকা নেই, আমাদের বোঝায় তাঁর কাছে টাকা চাওয়াও হচ্ছে না। ইবন কাসীর যে সদাচারের কথা বলেন, তা তিনিও দিতে পারেন। আমার হাত থেকে যা যাচ্ছে, তা আগে আমার হাতে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words on How to Give",
          "bn": "দেওয়ার ধরন নিয়ে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Sirran wa-'alaniyatan: secretly and openly. Al-Qurtubi records two views of the pair. Most say simply that the secret is what is hidden and the open is what is seen. Al-Qasim ibn Yahya says the secret is voluntary giving and the open is obligatory giving. At-Tabari does not divide the words that way: let them pay the dues I made binding on them, he paraphrases, secretly and openly, so both words fall on what is owed. As-Sa'di and the Muyassar let obligatory and recommended giving stand under both.",
            "bn": "সিররাও ওয়া আলানিয়াতান: গোপনে ও প্রকাশ্যে। এই জোড়া নিয়ে কুরতুবী দুটি মত লেখেন। বেশির ভাগের কথা সোজা: যা আড়ালে থাকে তা গোপন, যা দেখা যায় তা প্রকাশ্য। কাসিম ইবন ইয়াহইয়া বলেন, গোপন মানে নফল দান, আর প্রকাশ্য মানে ফরয। তাবারী শব্দ দুটিকে এভাবে ভাগ করেন না। তাঁর ব্যাখ্যায়, আমি তাদের উপর যে হক ফরয করেছি, তারা যেন তা গোপনে ও প্রকাশ্যে আদায় করে। অর্থাৎ দুটি শব্দই ফরয হকের সঙ্গে যুক্ত। সা'দী আর মুয়াসসারের কথায় ফরয ও মুস্তাহাব দুই দানই দুই শব্দের আওতায় থাকে।"
          },
          {
            "en": "These are readings of two words, and no ruling is drawn from them here. Which way is better, and for which kind of giving, is discussed with 2:271; the praise of people who give in both ways is read at 2:274. On this verse Ma'arif al-Qur'an says that both are allowed. A transfer no one will hear of is one way. A first contribution to a shared collection, which makes it easier for the next person, is the other.",
            "bn": "এগুলো দুটি শব্দের ব্যাখ্যা, এখান থেকে আমরা কোনো বিধান টানছি না। কোন দান কীভাবে দেওয়া ভালো, সে আলোচনা আছে ২:২৭১ আয়াতের সঙ্গে। যারা দুভাবেই দেয়, তাদের প্রশংসা পড়া যাবে ২:২৭৪ আয়াতে। এ আয়াতের আলোচনায় মাআরিফুল কুরআন বলে, দুভাবেই দেওয়া যায়। এমনভাবে টাকা পাঠানো, যার কথা কেউ জানবে না, একটি পথ। কোনো যৌথ তহবিলে সবার আগে দেওয়া, যাতে পরের জনের দেওয়াটা সহজ হয়, এটি অন্য পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left to Trade With",
          "bn": "বিনিময়ে দেওয়ার কিছু নেই"
        },
        "p": [
          {
            "en": "Min qabli an ya'tiya yawmun la bay'un fih: before a Day comes with no trade in it. At-Tabari takes the trade as ransom. No ransom or exchange will be accepted from a soul that has earned Allah's punishment by disobeying Him in the world, so that it might be let off. Ibn Kathir says the same and sets 57:15 beside it: today no ransom will be taken from you, nor from those who disbelieved. As-Sa'di puts it more widely: there will be no way to recover what was missed, not by any exchange, buying or selling.",
            "bn": "মিন কাবলি আইঁ ইয়াতিয়া ইয়াওমুল লা বাইউন ফীহ: সেই দিন আসার আগে, যেদিন কোনো বেচাকেনা নেই। তাবারীর মতে এখানে বেচাকেনা মানে মুক্তিপণ। দুনিয়ায় রবের নাফরমানি করে যে নিজের উপর শাস্তি ডেকে এনেছে, তার কাছ থেকে এমন কোনো মুক্তিপণ বা বিনিময় নেওয়া হবে না, যা দিয়ে সে ছাড়া পেয়ে যায়। ইবন কাসীরও তা-ই বলেন, পাশে আনেন ৫৭:১৫ আয়াত: আজ তোমাদের কাছ থেকে কোনো মুক্তিপণ নেওয়া হবে না, যারা কুফর করেছে তাদের কাছ থেকেও না। সা'দীর কথা আরও ব্যাপক: যা হাতছাড়া হয়েছে তা ফিরে পাওয়ার কোনো পথ থাকবে না, কোনো বিনিময় বা কেনাবেচা দিয়েও না।"
          },
          {
            "en": "Which Day? Ibn Kathir and the Muyassar say the Day of Resurrection. Ma'arif al-Qur'an calls that the obvious meaning and adds that it may also be the day of one's death, when a person can do nothing more and wealth leaves its owner. It ties the Day to both commands, prayer and giving, and advises whoever missed prayers through neglect to make them up now; the details belong to a scholar. If years have been missed, the door is still open today, and the next prayer is a place to begin; these words are ours. The reflection on 2:254, with almost the same words, looks longer at the closing market.",
            "bn": "কোন দিন? ইবন কাসীর ও মুয়াসসার বলেন কিয়ামতের দিন। মাআরিফুল কুরআনের মতে এটাই স্পষ্ট অর্থ, তবে মৃত্যুর দিনও বোঝানো হতে পারে। তখন মানুষ আর কিছু করতে পারে না, সম্পদও মালিকের হাত ছেড়ে যায়। গ্রন্থটি দিনটিকে নামায ও দান, দুই আদেশের সঙ্গেই জুড়ে দেয়। অবহেলায় যার নামায ছুটেছে, তাকে এখনই কাযা করে নেওয়ার পরামর্শ দেয়। খুঁটিনাটি জানতে হবে আলেমের কাছে। বছরের পর বছর ছুটে গিয়ে থাকলেও দরজা আজও খোলা, শুরু করা যায় পরের নামাযটি দিয়েই। এ কথাগুলো আমাদের। প্রায় একই কথা আছে ২:২৫৪ আয়াতে, বাজার বন্ধ হওয়ার ছবিটি সেখানকার আলোচনায় আরও বিস্তারে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Khilal: What Friendship Was For",
          "bn": "খিলাল: বন্ধুত্বটা কীসের জন্য ছিল"
        },
        "p": [
          {
            "en": "Wa-la khilal: and no friendship. Ma'arif al-Qur'an allows two accounts of the word. It may be the plural of khulla, selfless friendship; al-Qurtubi too takes it as a plural. Or it may be a verbal noun for friendship that is mutual and sincere; at-Tabari, whom Ibn Kathir quotes, takes it as a verbal noun. The line is also recited in two ways. Al-Qurtubi notes on 2:254 that Ibn Kathir the reciter and Abu 'Amr read la bay'a fihi wa-la khilala here, and the others read with tanwin; the reflection on 2:254 explains the difference.",
            "bn": "ওয়া লা খিলাল: আর কোনো বন্ধুত্ব নেই। মাআরিফুল কুরআন শব্দটির দুটি ব্যাখ্যা রাখে। এটি খুল্লার বহুবচন হতে পারে, যার মানে নিঃস্বার্থ বন্ধুত্ব। কুরতুবীও একে বহুবচন ধরেন। আবার এটি মাসদার, মানে ক্রিয়ার নামরূপও হতে পারে, তখন মানে দাঁড়ায় দুই দিক থেকে আসা আন্তরিক বন্ধুত্ব। তাবারী একে মাসদার ধরেন, ইবন কাসীর তাঁর কথাই উদ্ধৃত করেন। কথাটির কিরাআতও দুই রকম। কুরতুবী ২:২৫৪ আয়াতের আলোচনায় জানান, কারী ইবন কাসীর ও আবু আমর এখানে পড়েন লা বাইআ ফীহি ওয়া লা খিলালা। বাকিরা পড়েন তানবীন দিয়ে। পার্থক্যটা কোথায়, তা বলা আছে ২:২৫৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "What exactly is denied? At-Tabari says that no friend's friendship will win a pardon there for someone who has earned punishment; there is only justice and fairness. As-Sa'di says what was missed cannot be recovered through a gift from a friend either, because each person will have enough to occupy him. Ibn Kathir draws the line by faith: no ransom, no friendship and no intercession will benefit anyone who meets Allah as a disbeliever, and he cites 2:123 and 2:254.",
            "bn": "ঠিক কী নেই বলা হচ্ছে? তাবারী বলেন, যে শাস্তির উপযুক্ত হয়েছে, কোনো বন্ধুর বন্ধুত্বের খাতিরে সেখানে তাকে মাফ করা হবে না। সেখানে আছে শুধু ন্যায় আর ইনসাফ। সা'দী বলেন, যা হাতছাড়া হয়েছে তা কোনো বন্ধুর উপহারেও ফিরবে না, কারণ প্রত্যেকে থাকবে নিজের অবস্থা নিয়ে ব্যস্ত। ইবন কাসীর সীমারেখা টানেন ঈমান দিয়ে: যে কাফির অবস্থায় আল্লাহর সামনে যাবে, মুক্তিপণ, বন্ধুত্ব বা সুপারিশ কিছুই তার কাজে আসবে না। তিনি ২:১২৩ ও ২:২৫৪ আয়াত আনেন।"
          },
          {
            "en": "Does that end every friendship? Qatada, in at-Tabari and Ibn Kathir, turns the clause into advice: let a man look at whom he befriends and on what basis he keeps company; if it is for Allah, let him continue, and if it is for other than Allah, it will be cut off. Ma'arif al-Qur'an says friendships built only on material interest will fail, while those kept for Allah's sake will still help, as servants He accepts intercede for others, and it cites 43:67, which has its own reflection. This is a question to ask about my own ties. It gives no one leave to judge another's.",
            "bn": "তাহলে কি সব বন্ধুত্বই শেষ? তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদা কথাটাকে উপদেশে নিয়ে আসেন। মানুষ দেখুক সে কাকে বন্ধু বানাচ্ছে, কীসের উপর তার সঙ্গ। আল্লাহর জন্য হলে তা ধরে রাখুক। আর অন্য কিছুর জন্য হলে তা ছিন্ন হয়ে যাবে। মাআরিফুল কুরআন বলে, শুধু দুনিয়ার স্বার্থে গড়া বন্ধুত্ব সেদিন অচল। আল্লাহর জন্য রাখা বন্ধুত্ব তখনো কাজে আসবে, কারণ তাঁর কাছে কবুল হওয়া বান্দারা অন্যদের জন্য সুপারিশ করবেন। প্রমাণ হিসেবে গ্রন্থটি আনে ৪৩:৬৭ আয়াত, যার আলোচনা আলাদা আছে। প্রশ্নটা নিজের সম্পর্কগুলো নিয়ে করার। অন্যের বন্ধুত্ব বিচার করার অনুমতি এতে কেউ পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Had Come Yesterday",
          "bn": "গতকাল যদি আসতেন"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a particular hadith to this verse, or an occasion for its revelation. Sahih al-Bukhari (1411) has a general narration, not tied to the verse. Haritha ibn Wahb (RA) heard the Prophet ﷺ saying, \"O people! Give in charity as a time will come upon you when a person will wander about with his object of charity and will not find anybody to accept it, and one (who will be requested to take it) will say, 'If you had brought it yesterday, would have taken it, but today I am not in need of it.'\" (The published English drops 'I' before 'would'.)",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদীস জুড়ে দেয় না, নাযিলের কোনো উপলক্ষও জানায় না। সহীহ বুখারীতে (১৪১১) একটি সাধারণ হাদীস আছে, আয়াতটির সঙ্গে যুক্ত নয়। হারিসা ইবন ওয়াহব (রাঃ) নবী ﷺ-কে বলতে শুনেছেন: ‘তোমরা সদকা করো। কারণ তোমাদের উপর এমন এক সময় আসবে, যখন মানুষ নিজের সদকা নিয়ে হেঁটে বেড়াবে, কিন্তু তা নেওয়ার কাউকে পাবে না। একজন বলবে, গতকাল আনলে আমি নিতাম, কিন্তু আজ আমার এর কোনো দরকার নেই।’ (আমাদের অনুবাদ) (প্রকাশিত ইংরেজি অনুবাদে এখানে ‘আমি’ শব্দটি বাদ পড়েছে।)"
          },
          {
            "en": "That hadith speaks of a time in this world, and the verse of a Day after it; placing them together is our own step. The man has the money, he is willing, and he goes looking. All he lacks is yesterday. The neighbour's medicine is wanted this week, the school fee before the term begins, and the lonely relative would welcome the visit while she can still enjoy it. Even a generous gift can arrive after the need has gone.",
            "bn": "হাদীসটি বলছে এই দুনিয়ারই এক সময়ের কথা, আর আয়াতটি বলছে তার পরের এক দিনের কথা। দুটোকে পাশাপাশি রাখাটা আমাদের কাজ। লোকটির টাকা আছে, ইচ্ছা আছে, তিনি খুঁজেও বেড়াচ্ছেন। নেই শুধু গতকালটা। প্রতিবেশীর ওষুধ লাগবে এ সপ্তাহেই, স্কুলের বেতন লাগবে ক্লাস শুরুর আগে। একা থাকা আত্মীয়াটির কাছে যেতে হবে তিনি বেড়ানোর আনন্দটুকু নিতে পারার মতো থাকতেই। মন খুলে দেওয়া দানও কখনো এমন সময়ে পৌঁছায়, যখন দরকারটাই ফুরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Greater Reckoning",
          "bn": "বড় হিসাবের আগে ছোট হিসাব"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment on the verse with advice. Let the servant send something ahead for himself, look at what he has put forward for tomorrow, go over his deeds and call himself to account, before the greater reckoning. The verse gives that review its two headings, and, as we read it, its last word suggests a third. How was today's prayer, outwardly and inwardly? What left my hand today, seen or unseen? And the people I spent the day with: did we make it easier for each other to obey Allah, or harder?",
            "bn": "সা'দী আয়াতটির আলোচনা শেষ করেন উপদেশ দিয়ে। বান্দা নিজের জন্য কিছু আগে পাঠাক, দেখুক আগামীকালের জন্য কী পাঠিয়েছে, নিজের আমল খতিয়ে দেখুক, নিজের হিসাব নিজেই নিক, বড় হিসাবের আগে। সেই হিসাবের দুটি প্রশ্ন আয়াতেই আছে, আমাদের পাঠে শেষ শব্দটি থেকে আসে তৃতীয়টি। আজকের নামায কেমন হলো, বাইরে আর ভেতরে? আজ আমার হাত থেকে কী গেল, কেউ দেখুক বা না দেখুক? আর যাদের সঙ্গে দিনটা কাটল, আমরা কি একে অপরের জন্য আল্লাহর আনুগত্য সহজ করলাম, নাকি কঠিন?"
          },
          {
            "en": "None of this needs a large beginning. Pray the next prayer near the start of its time and stay with its words. Put aside one amount, however small, before the day's other spending swallows it. Send one message to a friend whose company brings you closer to Allah. The next verse, 14:32, begins to list what He has given. O Allah, let us pray and give while we still can. (This du'a is composed here, not narrated.)",
            "bn": "এর কোনোটার জন্যই বড় করে শুরু করা লাগে না। পরের নামাযটা ওয়াক্তের শুরুর দিকে পড়ুন, মনটা কথাগুলোর সঙ্গে রাখুন। দিনের অন্য খরচে মিলিয়ে যাওয়ার আগে কিছু টাকা আলাদা করুন, যত অল্পই হোক। যে বন্ধুর সঙ্গ আপনাকে আল্লাহর কাছে টানে, তাকে একটা বার্তা পাঠান। পরের আয়াত ১৪:৩২ থেকে শুরু হয় তাঁর দেওয়া নিয়ামতের তালিকা। হে আল্লাহ, সামর্থ্য থাকতে থাকতে আমাদের নামায পড়ার আর দান করার তাওফীক দিন। (এই দোয়াটি এখানে রচিত, বর্ণিত নয়।)"
          }
        ]
      }
    ]
  },
  "14:32": {
    "sections": [
      {
        "h": {
          "en": "After the Call to Pray",
          "bn": "নামাযের ডাকের পরে"
        },
        "p": [
          {
            "en": "The verses just before draw a hard line. In 14:28 come those who exchanged the favour of Allah for disbelief and settled their people in the home of ruin, and in 14:30 those who set up rivals to Allah to lead others from His way. Then 14:31 turns to the believers: tell My servants to establish prayer and to spend, secretly and openly, from what We have provided them, before a Day comes with no trading and no friendship.",
            "bn": "ঠিক আগের আয়াতগুলো স্পষ্ট এক সীমারেখা টানে। ১৪:২৮ আয়াতে আছে তাদের কথা, যারা আল্লাহর নিয়ামতের বদলে কুফর বেছে নিয়েছে আর নিজের জাতিকে নামিয়ে এনেছে ধ্বংসের ঘরে। ১৪:৩০ আয়াতে আছে তারা, যারা মানুষকে তাঁর পথ থেকে সরাতে আল্লাহর সমকক্ষ দাঁড় করিয়েছে। তারপর ১৪:৩১ আয়াত ফেরে ঈমানদারদের দিকে: আমার বান্দাদের বলে দাও, তারা যেন নামায কায়েম করে, আর আমি যা দিয়েছি তা থেকে গোপনে ও প্রকাশ্যে খরচ করে, সেই দিন আসার আগে, যেদিন কোনো বেচাকেনা নেই, কোনো বন্ধুত্বও নেই।"
          },
          {
            "en": "That command speaks of what We have provided them, and 14:32 at once names the Provider and opens the account: Allahu alladhi, it is Allah who. The call to thank through prayer and giving is followed by the reasons. At-Tabari draws the conclusion inside his gloss: worship and sincere obedience are owed to Him whose attributes these are, not to the idols of the idolaters, which can bring neither harm nor benefit to themselves or to anyone else.",
            "bn": "সেই আদেশে কথা ছিল 'আমি যা দিয়েছি' তা নিয়ে। ১৪:৩২ আয়াত সঙ্গে সঙ্গে দাতার নাম বলে, তারপর হিসাবের খাতা খুলে দেয়: আল্লাহু আল্লাযী, তিনিই আল্লাহ, যিনি...। যে আয়াত নামায আর দানের মধ্য দিয়ে শুকরিয়া চেয়েছিল, তার পরেই এল শুকরিয়ার কারণগুলো। তাবারী নিজের ব্যাখ্যার ভেতরেই উপসংহার টেনে দেন। তাঁর কথায়, তোমাদের ইবাদত আর খাঁটি আনুগত্য পাওয়ার হক তাঁরই, যাঁর গুণ এমন। মুশরিকদের সেই মূর্তিগুলোর নয়, যারা নিজের বা অন্য কারও কোনো ক্ষতি বা উপকার করার ক্ষমতা রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof Above, a Bed Below",
          "bn": "উপরে ছাদ, নিচে বিছানা"
        },
        "p": [
          {
            "en": "The list begins with the largest things: alladhi khalaqa al-samawati wal-ard, who created the heavens and the earth. Al-Qurtubi explains khalaqa as He originated and devised them with no earlier model to follow. At-Tabari and the Muyassar both say He brought them into being from nothing. As-Sa'di stresses the word alone: Allah tells that He by Himself created them, for all their breadth and greatness. Set beside 14:30, the word is pointed: rivals were raised up beside a Creator who had no partner.",
            "bn": "তালিকা শুরু হয় সবচেয়ে বড় জিনিস দিয়ে: আল্লাযী খালাকাস সামাওয়াতি ওয়াল আরদ, যিনি আসমানসমূহ ও যমীন সৃষ্টি করেছেন। কুরতুবী খালাকা শব্দের ব্যাখ্যা দেন এভাবে: পূর্বের কোনো নমুনা ছাড়াই তিনি এগুলো উদ্ভাবন ও সৃষ্টি করেছেন। তাবারী ও মুয়াসসার দুজনেই বলেন, তিনি এগুলোকে শূন্য থেকে অস্তিত্বে এনেছেন। সা'দী জোর দেন 'একা' কথাটির উপর। আল্লাহ জানাচ্ছেন, এত বিশাল আর এত বিস্তৃত হওয়া সত্ত্বেও এগুলো তিনি একাই সৃষ্টি করেছেন। ১৪:৩০ আয়াতের পাশে রাখলে কথাটা আরও ধারালো হয়। যাঁর সৃষ্টিতে কোনো শরিক ছিল না, তাঁরই পাশে লোকেরা সমকক্ষ দাঁড় করাচ্ছিল।"
          },
          {
            "en": "Ibn Kathir reads the pair as a gift and not only as a display of power. Allah enumerates His favours to His creation, he says, in that He created the heavens for them as a guarded roof and the earth as a spread bed. People live under a roof and rest on a bed; both are words of a home. Before rain or fruit or ships are named, the verse has already given the house in which all of them are used.",
            "bn": "ইবন কাসীর এ জোড়াকে শুধু ক্ষমতার প্রদর্শনী হিসেবে পড়েন না, দান হিসেবেও পড়েন। তাঁর ভাষায়, আল্লাহ তাঁর সৃষ্টির উপর নিজের নিয়ামতগুলো গুনে গুনে বলছেন। তিনি তাদের জন্য আসমানকে বানিয়েছেন সুরক্ষিত ছাদ, আর যমীনকে বিছানো শয্যা। ছাদের নিচে মানুষ বাস করে, বিছানায় বিশ্রাম নেয়। দুটোই ঘরের শব্দ। বৃষ্টি, ফল বা নৌযানের নাম আসার আগেই আয়াত সেই ঘরটা দিয়ে দিয়েছে, যার ভেতরে এসবের ব্যবহার।"
          }
        ]
      },
      {
        "h": {
          "en": "Water From the Clouds",
          "bn": "মেঘ থেকে নামা পানি"
        },
        "p": [
          {
            "en": "Wa anzala min al-sama'i ma'an: and He sent down water from the sky. Al-Qurtubi and as-Sa'di both take al-sama' here to mean the clouds, and as-Sa'di names the water plainly as the rain Allah sends down from them. At-Tabari calls it ghayth, a relieving rain, by which He gave life to trees and crops. The Muyassar uses the same picture of life: He sent the rain from the clouds and revived the earth with it after its death.",
            "bn": "ওয়া আনযালা মিনাস সামায়ি মাআ: আর তিনি আকাশ থেকে পানি নামিয়েছেন। কুরতুবী ও সা'দী দুজনেই এখানে আস-সামা মানে নিয়েছেন মেঘ। সা'দী পানিটার নামও সোজা বলে দেন: বৃষ্টি, যা আল্লাহ মেঘ থেকে নামান। তাবারী একে বলেন গাইস, স্বস্তি আনা বৃষ্টি, যা দিয়ে তিনি গাছপালা ও ফসলকে জীবন দিয়েছেন। মুয়াসসারও জীবনের সেই ছবিই আঁকে। তিনি মেঘ থেকে বৃষ্টি নামালেন, আর তা দিয়ে মরে যাওয়া মাটিকে আবার জীবিত করলেন।"
          },
          {
            "en": "Fa-akhraja bihi min al-thamarati rizqan lakum: and by it He brought out fruits as provision for you. In at-Tabari's words, the trees and crops bore fruit as provision that you eat. Ibn Kathir widens the harvest: pairs of many kinds of plants, between fruits and crops, differing in colour and shape, in taste, scent and use. As-Sa'di adds a second set of mouths, provision for you and provision for your livestock, so the same rain that feeds a household also feeds the animals it keeps.",
            "bn": "ফাআখরাজা বিহী মিনাস সামারাতি রিযকাল লাকুম: আর তা দিয়ে তিনি তোমাদের রিযিক হিসেবে ফলফলাদি বের করে আনলেন। তাবারীর ভাষায়, গাছ আর ফসলে ফল ধরল, তোমাদের খাওয়ার রিযিক হয়ে। ইবন কাসীর ফসলের পরিধি বাড়িয়ে দেন: নানা জাতের উদ্ভিদ জোড়ায় জোড়ায়, কিছু ফল, কিছু শস্য। রঙে আর আকারে আলাদা, স্বাদে, গন্ধে আর উপকারেও আলাদা। সা'দী আরেক দল খাইয়েকে যোগ করেন: তোমাদের রিযিক, আর তোমাদের গবাদিপশুর রিযিক। যে বৃষ্টি একটা পরিবারকে খাওয়ায়, সেই বৃষ্টিই সে পরিবারের পোষা পশুগুলোকেও খাওয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Set to Serve, Not Handed Over",
          "bn": "কাজে লাগানো, মালিকানা নয়"
        },
        "p": [
          {
            "en": "Then the verb changes. Twice in this verse, and twice more in 14:33, Allah says sakhkhara lakum: He made subject for you. The Muyassar and al-Baghawi both render it dhallala, He made tractable, made easy to manage. Ma'arif al-Qur'an explains the verb in this verse as meaning that Allah has made the use of these things easy for you. Nothing in either gloss says the ships or rivers now answer to human beings as their owners.",
            "bn": "এরপর ক্রিয়া বদলে যায়। এ আয়াতে দুবার, আর ১৪:৩৩ আয়াতে আরও দুবার আল্লাহ বলেন সাখখারা লাকুম: তিনি তোমাদের জন্য অধীন করে দিয়েছেন। মুয়াসসার আর বাগাভী দুজনেই এর অর্থ করেন যাল্লালা, অর্থাৎ বশ মানিয়ে দিয়েছেন, সামলানো সহজ করে দিয়েছেন। মাআরিফুল কুরআন এ আয়াতে ক্রিয়াটির ব্যাখ্যা দেয় এভাবে: আল্লাহ এ জিনিসগুলোর ব্যবহার তোমাদের জন্য সহজ করে দিয়েছেন। কোনো ব্যাখ্যাতেই বলা নেই যে নৌযান বা নদী এখন মালিক হিসেবে মানুষের কাছে জবাবদিহি করে।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the point outright on the next verse, where the same verb governs the sun and the moon. Sakhkhara lakum, it says, does not mean that they move at your command. Were the sun subject to people in that sense, one would want it to rise two hours late because of a long night's work and another two hours early, and they would quarrel. It has been put to serve human beings at all times, under a wise divine arrangement, without its rising and setting bending to human wishes.",
            "bn": "পরের আয়াতে, যেখানে একই ক্রিয়া সূর্য আর চাঁদের বেলায় এসেছে, মাআরিফুল কুরআন কথাটা খোলাখুলি বলে। সেখানে বলা হয়েছে, সাখখারা লাকুম মানে এই নয় যে এরা তোমাদের হুকুমে চলবে। সূর্য যদি সেই অর্থে মানুষের অধীন হতো, তবে রাতে অনেক কাজ থাকায় কেউ চাইত আজ সূর্য দুই ঘণ্টা দেরিতে উঠুক। আরেকজন চাইত দুই ঘণ্টা আগে উঠুক। বিরোধ লেগেই থাকত। আসলে প্রজ্ঞাময় এক ঐশী ব্যবস্থায় একে সব সময় মানুষের সেবায় লাগিয়ে রাখা হয়েছে, কিন্তু এর ওঠা-ডোবা মানুষের ইচ্ছার অধীন নয়।"
          },
          {
            "en": "At-Tabari, on that next verse, reports from Ibn Abbas (RA) that the constancy of the sun and moon is their constancy in obedience to Allah, and he says they alternate over people for the good of their selves and their livelihood. Put together, the readings give a precise sense. These things obey Allah, and He has turned their obedience towards human benefit. People are given the use, and with it the duty to thank Him whom the ships, the rivers and the sun all obey.",
            "bn": "পরের সেই আয়াতে তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, সূর্য আর চাঁদের অবিরাম চলা মানে আল্লাহর আনুগত্যে তাদের অবিরাম থাকা। তিনি আরও বলেন, এরা পালাক্রমে মানুষের উপর আসে, তাদের নিজেদের আর জীবিকার কল্যাণে। ব্যাখ্যাগুলো মিলিয়ে পড়লে অর্থটা পরিষ্কার হয়। এ জিনিসগুলো আনুগত্য করে আল্লাহর, আর সেই আনুগত্যকে তিনি ঘুরিয়ে দিয়েছেন মানুষের উপকারের দিকে। মানুষ পেয়েছে ব্যবহারের সুযোগ। সেই সুযোগের সঙ্গে এসেছে দায়ও: তাঁর শুকরিয়া আদায় করা, যাঁর হুকুম নৌযান, নদী আর সূর্য সবাই মানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy Hulls on Moving Water",
          "bn": "চলমান পানিতে ভারী নৌকা"
        },
        "p": [
          {
            "en": "Wa sakhkhara lakumu al-fulka li-tajriya fi al-bahri bi-amrih: and He made ships subject to you, to run on the sea by His command. At-Tabari glosses al-fulk as ships, which you ride and in which you carry your goods from land to land. Al-Qurtubi says the meaning was already given in al-Baqarah, and there, on 2:164, he names the sign in them: Allah's subjecting them so that they run on the surface of the water and stay upon it, for all their weight.",
            "bn": "ওয়া সাখখারা লাকুমুল ফুলকা লিতাজরিয়া ফিল বাহরি বিআমরিহী: আর তিনি নৌযানকে তোমাদের অধীন করেছেন, যাতে তাঁর হুকুমে তা সাগরে চলে। তাবারী আল-ফুলকের অর্থ করেন সোজাসুজি: জাহাজ-নৌকা, যাতে তোমরা চড়ো আর এক দেশ থেকে আরেক দেশে মালপত্র বয়ে নাও। কুরতুবী বলেন, এর অর্থ সূরা বাকারায় আগেই বলা হয়েছে। সেখানে ২:১৬৪ আয়াতের আলোচনায় তিনি নৌযানের নিদর্শনটা চিহ্নিত করেন। এত ভারী হওয়া সত্ত্বেও আল্লাহ এগুলোকে এমনভাবে বশ করেছেন যে এরা পানির উপর দিয়ে চলে, আর পানির উপরেই ভেসে থাকে।"
          },
          {
            "en": "Ibn Kathir describes the subjection from both sides. He made the ships float on the current of the sea, running on it by the command of Allah, and He made the sea carry them, so that travellers cross from region to region, bringing what is here to there and what is there to here. As-Sa'di keeps the same two sides: Allah preserves the ships on the current of the water so that they carry you, and carry your trade and your goods to whatever land you are making for.",
            "bn": "ইবন কাসীর এই বশ করাকে দুই দিক থেকে দেখান। তিনি নৌযানগুলোকে সাগরের স্রোতের উপর ভাসিয়ে রেখেছেন, আল্লাহর হুকুমে সেগুলো তার উপর দিয়ে চলে। আর সাগরকেও বশ করেছেন, যাতে সাগর এগুলোকে বহন করে। ফলে মুসাফিররা এক অঞ্চল থেকে আরেক অঞ্চলে পার হয়, এখানের জিনিস নিয়ে যায় ওখানে, ওখানের জিনিস আনে এখানে। সা'দীও এই দুই দিক রাখেন। আল্লাহ পানির স্রোতে নৌযানকে রক্ষা করেন, যাতে তা তোমাদের বহন করে, আর তোমাদের ব্যবসার মাল ও আসবাব পৌঁছে দেয় যে দেশের দিকে তোমরা রওনা দাও।"
          },
          {
            "en": "Al-Qurtubi, on 2:164, also relays Ibn al-'Arabi's reason why the sea route matters at all. Allah set the sea in the middle of the earth and placed people on its two shores, and divided the benefits between the two sides, so that they could be fetched only by crossing it; then He made the way easy with ships. Bi-amrih, by His command, keeps the whole voyage in His hand: the hull, the current and the safe arrival.",
            "bn": "২:১৬৪ আয়াতের আলোচনায় কুরতুবী ইবনুল আরাবীর একটা কথাও উদ্ধৃত করেন, সাগরপথ আদৌ কেন জরুরি। আল্লাহ সাগরকে রেখেছেন পৃথিবীর মাঝখানে, আর মানুষকে বসিয়েছেন তার দুই তীরে। উপকারগুলো ভাগ করে দিয়েছেন দুই দিকে, ফলে সাগর পাড়ি না দিয়ে সেগুলো আনা যায় না। তারপর নৌযান দিয়ে তিনি সেই পথ সহজ করে দিয়েছেন। বিআমরিহী, তাঁর হুকুমে, কথাটি পুরো যাত্রাকেই তাঁর হাতে রাখে: জাহাজের খোল, পানির স্রোত, নিরাপদে পৌঁছানো, সবকিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Taught the Shipwright",
          "bn": "নৌকা গড়ার বিদ্যা কার দান"
        },
        "p": [
          {
            "en": "A ship, unlike rain, is something people build, and the verse still says Allah made it subject. As-Sa'di explains how: it is He who made shipbuilding easy for you and gave you the ability for it. The skill in the boatbuilder's hands is counted inside the gift, not outside it. A hull planed and sealed by a craftsman is his work, and the verse does not deny it; it asks who supplied the timber, the water and the craftsman's understanding.",
            "bn": "বৃষ্টি মানুষ বানায় না, কিন্তু নৌকা বানায়। তবু আয়াত বলছে, নৌযানকে বশ করেছেন আল্লাহ। কীভাবে, সা'দী তা বুঝিয়ে দেন। তিনিই তোমাদের জন্য নৌযান বানানো সহজ করেছেন, আর তা বানানোর সামর্থ্য তোমাদের দিয়েছেন। নৌকার কারিগরের হাতের দক্ষতা তাই দানের বাইরে নয়, ভেতরেই গোনা। কারিগর যে খোল চেঁছে মসৃণ করেছেন আর ফাঁক বন্ধ করেছেন, সেটা তাঁরই কাজ, আয়াত তা অস্বীকার করে না। আয়াতের প্রশ্ন অন্যখানে: কাঠ কে দিলেন, পানি কে দিলেন, আর কারিগরের বুঝ কোথা থেকে এল?"
          },
          {
            "en": "Ma'arif al-Qur'an presses the same point against pride. Wood and steel and the means to build ships exist, it says, but the intelligence and ability to use them well were given by Him. Those proud of having invented or made such things should think twice before claiming all the credit, since the materials were not created by them, nor could they be. Our very existence, our hands and feet, our minds and our intelligence, are not things we made.",
            "bn": "মাআরিফুল কুরআন একই কথা অহংকারের বিপরীতে দাঁড় করায়। কাঠ আছে, লোহা আছে, জাহাজ বানানোর সরঞ্জামও আছে। কিন্তু এগুলো ঠিকভাবে, দক্ষতার সঙ্গে ব্যবহারের বুদ্ধি আর সামর্থ্য, সবই তাঁর দেওয়া। যারা এমন কিছু আবিষ্কার বা তৈরি করে গর্ব করে, পুরো কৃতিত্ব নিজের ঘাড়ে নেওয়ার আগে তাদের দুবার ভাবা উচিত। কারণ যে উপকরণ দিয়ে কাজ হয়েছে, তার কোনোটাই তারা সৃষ্টি করেনি, করতেও পারত না। আমাদের অস্তিত্ব, হাত-পা, মন আর বুদ্ধি, এর কিছুই আমাদের বানানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A River for Every Land",
          "bn": "প্রতিটি জনপদের নদী"
        },
        "p": [
          {
            "en": "Wa sakhkhara lakumu al-anhar: and He made the rivers subject to you. At-Tabari's gloss is brief, their water is drink for you, and he reports Mujahid's: in every land. Ibn Kathir pictures the rivers cutting through the earth from region to region as provision for the servants, for drinking and watering and other kinds of benefit. As-Sa'di names the fields and the trees they water, and the Muyassar adds the animals: rivers for your drinking and for your livestock, your crops and all your needs.",
            "bn": "ওয়া সাখখারা লাকুমুল আনহার: আর তিনি নদীগুলোকে তোমাদের অধীন করেছেন। তাবারীর ব্যাখ্যা ছোট: এর পানি তোমাদের পানীয়। মুজাহিদের কথাও তিনি আনেন: প্রতিটি জনপদে। ইবন কাসীরের ছবিতে নদীগুলো যমীন চিরে এক অঞ্চল থেকে আরেক অঞ্চলে বয়ে যায়, বান্দাদের রিযিক হয়ে: পান করা, সেচ দেওয়া আর নানা রকম উপকারের জন্য। সা'দী উল্লেখ করেন খেত আর গাছের কথা, যেগুলোতে নদী পানি দেয়। মুয়াসসার যোগ করে পশুদের: নদী তোমাদের পানের জন্য, তোমাদের পশু আর ফসলের জন্য, আর তোমাদের সব প্রয়োজনের জন্য।"
          },
          {
            "en": "Al-Baghawi reads the subjection as something people do with the rivers: He made them tractable for you, and you make them flow wherever you wish. Al-Qurtubi takes al-anhar to mean the sweet waters, for drinking, watering and farming, and then adds the salt seas too, for the different benefits that come from different places. So the verse that opened with water sent down from the sky closes with water running across the land, which people can lead to their door.",
            "bn": "বাগাভী এই বশ করাকে দেখেন মানুষের কাজের দিক থেকে: তিনি নদীগুলোকে তোমাদের বশে এনে দিয়েছেন, ফলে তোমরা যেখানে চাও সেখানে এদের প্রবাহ নিয়ে যাও। কুরতুবী আল-আনহার মানে নেন মিঠা পানির ধারা, পান করা, সেচ দেওয়া আর চাষাবাদের জন্য। তারপর তিনি লোনা সাগরকেও যোগ করেন, কারণ ভিন্ন ভিন্ন দিক থেকে আসে ভিন্ন ভিন্ন উপকার। ফলে যে আয়াত শুরু হয়েছিল আকাশ থেকে নামা পানি দিয়ে, তা শেষ হয় যমীনের উপর বয়ে চলা পানিতে, যা মানুষ টেনে আনতে পারে নিজের দোরগোড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Water Is Pure",
          "bn": "এর পানি পবিত্র"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. On 2:164, the passage he points back to, al-Qurtubi cites a report as evidence that riding the sea is permitted, and at-Tirmidhi records it (69). Abu Hurairah (RA) narrated: a man asked Allah's Messenger ﷺ, O Messenger of Allah, we sail the seas and carry only a little water with us; if we use it for wudu we will go thirsty, so shall we perform wudu from the water of the sea? Allah's Messenger ﷺ said: its water is pure, and its dead are lawful.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কুরতুবী যে ২:১৬৪ আয়াতের দিকে ফিরে যেতে বলেন, সেখানে সাগরে চড়া জায়েয হওয়ার দলিল হিসেবে তিনি একটি বর্ণনা আনেন। তিরমিযী সেটি সংকলন করেছেন (৬৯)। আবু হুরায়রা (রাঃ) বর্ণনা করেন, এক ব্যক্তি আল্লাহর রাসূল ﷺ-কে জিজ্ঞেস করল: হে আল্লাহর রাসূল, আমরা সাগরে চলাচল করি, সঙ্গে অল্প পানি নিই। সেটা দিয়ে ওযু করলে আমরা পিপাসায় কষ্ট পাব। তাহলে কি আমরা সাগরের পানি দিয়ে ওযু করব? আল্লাহর রাসূল ﷺ বললেন: এর পানি পবিত্র, আর এর মৃত প্রাণী হালাল।"
          },
          {
            "en": "At-Tirmidhi grades it hasan sahih, and notes that most of the jurists among the Companions, Abu Bakr, Umar and Ibn Abbas among them, saw no harm in sea water, while some, Ibn Umar and Abdullah ibn Amr among them, disliked wudu with it. The report is general: it does not mention 14:32 and is not attached to the verse. It does show the verse's world as lived: sailors short of fresh water, and an answer that made the sea around them a means of purity and a source of food.",
            "bn": "তিরমিযী একে হাসান সহীহ বলেছেন। তিনি আরও জানান, সাহাবীদের মধ্যে অধিকাংশ ফকীহ, যাঁদের মধ্যে আবু বকর, উমর ও ইবন আব্বাস (রাঃ) আছেন, সাগরের পানিতে কোনো দোষ দেখতেন না। আবার ইবন উমর ও আবদুল্লাহ ইবন আমর (রাঃ)-সহ কয়েকজন এ পানিতে ওযু করা অপছন্দ করতেন। বর্ণনাটি সাধারণ। এতে ১৪:৩২ আয়াতের উল্লেখ নেই, আর এটি এ আয়াতের সঙ্গে যুক্তও নয়। তবু আয়াতের জগৎ মানুষের জীবনে কেমন ছিল, তা এতে দেখা যায়। মাঝিমাল্লাদের মিঠা পানি ফুরিয়ে আসছে, আর জবাবটা চারপাশের সাগরকেই বানিয়ে দিল পবিত্রতার উপায়, সঙ্গে খাবারের উৎসও।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for the Unremarkable",
          "bn": "সাধারণের জন্য শুকরিয়া"
        },
        "p": [
          {
            "en": "The list does not end here. The next verse adds the sun and the moon, the night and the day, and 14:34 closes the run with the favours no one could count; those verses have their own pages. What 14:32 gives on its own is a short inventory of the plainest things: a sky, ground, rain, fruit, a boat, a river. None is a marvel in the usual sense, which is why they are so easily received without thanks.",
            "bn": "তালিকা এখানে শেষ হয় না। পরের আয়াতে যোগ হয় সূর্য আর চাঁদ, রাত আর দিন, আর ১৪:৩৪ আয়াত এ ধারা শেষ করে সেই নিয়ামতের কথা বলে, যা কেউ গুনে শেষ করতে পারবে না। সেই আয়াতগুলোর আলাদা পাতা আছে। ১৪:৩২ নিজে যা দেয়, তা একেবারে সাধারণ জিনিসের ছোট্ট এক তালিকা: আকাশ, মাটি, বৃষ্টি, ফল, নৌকা, নদী। প্রচলিত অর্থে এর কোনোটাই তাক লাগানো কিছু নয়। ঠিক এ কারণেই শুকরিয়া ছাড়া এগুলো গ্রহণ করে ফেলা এত সহজ।"
          },
          {
            "en": "The verse's placement suggests a practice. Before it, 14:31 asks for prayer and for spending from what Allah provided; after it, the provision is named item by item. So thanks can be made concrete. Say al-hamdu lillah over a glass of water or a piece of fruit. On a ferry, a bus or a bridge over a river, remember whose command keeps it running. When work you built goes well, credit the One who gave the material and the mind, as the commentators above do.",
            "bn": "আয়াতটির অবস্থান থেকেই একটা অভ্যাসের ইঙ্গিত মেলে। এর আগে ১৪:৩১ আয়াত চায় নামায, আর আল্লাহর দেওয়া রিযিক থেকে খরচ। এর পরে সেই রিযিকের নাম আসে একটা একটা করে। তাই শুকরিয়াকেও হাতে-কলমে আনা যায়। এক গ্লাস পানি বা একটা ফল হাতে নিয়ে আলহামদুলিল্লাহ বলুন। ফেরিতে, বাসে বা নদীর উপরের সেতুতে মনে করুন, কার হুকুমে এগুলো চলছে। নিজের হাতে গড়া কোনো কাজ ভালোভাবে হলে কৃতিত্ব দিন তাঁকে, যিনি উপকরণ আর বুদ্ধি দিয়েছেন, ঠিক যেমন ওপরের তাফসীরকারেরা দেন।"
          },
          {
            "en": "And let the thanks reach the two acts 14:31 named. A share of the fruit, the water or the fare can go to someone who lacks it, in secret or in the open. The prayer can carry what the day held: the rain that fell, the river crossed, the meal eaten. In at-Tabari's reading the list exists to show who deserves worship, and the simplest way to agree with the verse is to give that worship to the One who sends the rain.",
            "bn": "আর সেই শুকরিয়া যেন ১৪:৩১ আয়াতে বলা দুই আমল পর্যন্ত পৌঁছায়। ফল, পানি বা ভাড়ার একটা অংশ চলে যেতে পারে এমন কারও কাছে, যার তা নেই, গোপনে হোক বা প্রকাশ্যে। নামাযে বয়ে আনা যায় দিনের ঘটনাগুলো: যে বৃষ্টি নেমেছে, যে নদী পার হয়েছি, যে খাবার খেয়েছি। তাবারীর পাঠে এ তালিকার উদ্দেশ্যই দেখানো, ইবাদতের হক কার। আয়াতের সঙ্গে একমত হওয়ার সবচেয়ে সহজ পথ হলো সেই ইবাদত তাঁকেই দেওয়া, যিনি বৃষ্টি পাঠান।"
          }
        ]
      }
    ]
  },
  "14:33": {
    "sections": [
      {
        "h": {
          "en": "Eyes Lifted From the River",
          "bn": "নদী থেকে চোখ উঠল আকাশে"
        },
        "p": [
          {
            "en": "14:32 left its listener by the water, with ships running on the sea by Allah's command and rivers set to use. Now the eyes are lifted: wa sakhkhara lakumu ash-shamsa wal-qamara da'ibayn, wa sakhkhara lakumu al-layla wan-nahar, and He made the sun and the moon subject to you, constant, and He made the night and the day subject to you. At-Tabari joins it to what came before: it is Allah who created the heavens and the earth, who did the acts already described, and who made these subject to you.",
            "bn": "১৪:৩২ আয়াত শ্রোতাকে রেখে গিয়েছিল পানির ধারে। সেখানে আল্লাহর হুকুমে সাগরে জাহাজ চলে, নদী মানুষের কাজে লাগে। এবার চোখ ওঠে উপরে: ওয়া সাখখারা লাকুমুশ শামসা ওয়াল কামারা দাইবাইন, ওয়া সাখখারা লাকুমুল লাইলা ওয়ান নাহার। তিনি তোমাদের কাজে লাগিয়েছেন সূর্য ও চাঁদকে, যারা অবিরাম চলে, আর কাজে লাগিয়েছেন রাত ও দিনকে। তাবারী একে আগের কথার সঙ্গে জুড়ে পড়েন। আল্লাহই আসমানসমূহ ও যমীন সৃষ্টি করেছেন, এতক্ষণ বলা কাজগুলো তিনিই করেছেন, আর এগুলোকেও তোমাদের কাজে লাগিয়েছেন তিনিই।"
          },
          {
            "en": "Why are they listed here? Ibn Ashur looks back to 14:30, where people set up equals to Allah. These verses, he says, are the argument against that: gifts that are general, seen and felt, which nobody is able to deny, named as a reminder that their Giver and Maker is Allah. Ar-Razi counts ten proofs of the Maker from 14:32 to 14:34. The sun and the moon are his sixth and seventh, the night and the day his eighth and ninth, and the tenth is the gift in 14:34 from all that was asked.",
            "bn": "এখানে এদের কথা কেন? ইবন আশূর পেছনে তাকান ১৪:৩০ আয়াতের দিকে, যেখানে মানুষ আল্লাহর সমকক্ষ দাঁড় করিয়েছিল। তাঁর মতে, এ আয়াতগুলো তারই বিরুদ্ধে দলিল। এখানে এমন সব নিয়ামতের নাম আসে যা সবার জন্য, যা চোখে দেখা যায়, টের পাওয়া যায়, আর যা অস্বীকার করার সাধ্য কারও নেই। মনে করিয়ে দেওয়া হয়, এসবের দাতা ও স্রষ্টা আল্লাহ। রাযী ১৪:৩২ থেকে ১৪:৩৪ পর্যন্ত স্রষ্টার দশটি প্রমাণ গোনেন। সূর্য ও চাঁদ তাঁর ষষ্ঠ ও সপ্তম, রাত ও দিন অষ্টম ও নবম। দশমটি ১৪:৩৪ আয়াতের দান: মানুষ যা যা চেয়েছে, তার সব থেকে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Keeping At It",
          "bn": "লেগে থাকার এক শব্দ"
        },
        "p": [
          {
            "en": "This verse has a word of its own for the lights: da'ibayn, a dual, said of the sun and the moon together. Al-Qurtubi defines the noun behind it, du'ub, as a thing's going on in its work by a running habit, and ar-Razi gives almost the same words. Tantawi says the root means lasting, a habit that continues in one state, and that it is said of a person who keeps at something and is earnest in it. Ma'arif al-Qur'an says that moving at all times has been made the habit of these two.",
            "bn": "এ আয়াতে দুই আলোর জন্য আছে নিজস্ব এক শব্দ: দাইবাইন। শব্দটি দ্বিবচন, সূর্য আর চাঁদের কথা একসঙ্গে বলে। এর মূলে আছে দুঊব। কুরতুবী তার সংজ্ঞা দেন: চালু অভ্যাস ধরে কোনো কিছুর নিজের কাজে এগিয়ে চলা। রাযীর কথাও প্রায় হুবহু এক। তানতাবী বলেন, মূল অর্থ স্থায়িত্ব, একই অবস্থায় চলতে থাকা অভ্যাস। কেউ কোনো কাজে লেগে থাকলে আর তাতে মন-প্রাণ দিলে আরবিতে এ শব্দ বলা হয়। মাআরিফুল কুরআন বলে, সব সময় চলাটাকেই এ দুটির অভ্যাস বানিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "The root comes six times in the Qur'an. In four of them, 3:11, 8:52, 8:54 and 40:31, it is the settled way of Pharaoh's people or of the people of Nuh (AS), and the reflection on 3:10 and 3:11 explains it there. So a habit is only as good as what it serves. At 3:11 al-Qurtubi adds a usage that reaches this verse: ad-da'iban, the two constant ones, are the night and the day. The word given here to the first pair is, in that usage, a name for the second.",
            "bn": "কুরআনে এই ধাতু এসেছে ছয়টি জায়গায়। তার চারটিতে, ৩:১১, ৮:৫২, ৮:৫৪ আর ৪০:৩১ আয়াতে, এর মানে ফেরাউনের লোকদের বা নূহ (আঃ)-এর জাতির পুরোনো চালচলন। ৩:১০ ও ৩:১১ আয়াতের আলোচনায় সে ব্যাখ্যা আছে। অভ্যাস তাই ততটাই ভালো, যতটা ভালো তার উদ্দেশ্য। ৩:১১ আয়াতে কুরতুবী এমন এক ব্যবহারের কথাও বলেন, যা এ আয়াতকে ছুঁয়ে যায়: আদ-দাইবান, অর্থাৎ অবিরাম দুজন, হলো রাত ও দিন। এখানে যে শব্দ প্রথম জোড়ার জন্য, সেই ব্যবহারে তা দ্বিতীয় জোড়ার নাম।"
          },
          {
            "en": "The remaining place is a field. In 12:47 Yusuf (AS) explains the king's dream: you will sow for seven years da'aban. Al-Qurtubi glosses this as years in unbroken succession, and records a parsing that makes it da'ibin, the word of our verse in the plural. Al-Baghawi gives habit, and then, as something said, seriousness and effort. Ar-Razi, explaining the sun and the moon here, sends his reader back to that verse. Farmers who keep sowing and lights that keep coming share a root.",
            "bn": "বাকি জায়গাটি এক ফসলের মাঠ। ১২:৪৭ আয়াতে ইউসুফ (আঃ) বাদশাহর স্বপ্নের ব্যাখ্যা দেন: তোমরা সাতটি বছর দাআবান চাষ করবে। কুরতুবী এর অর্থ করেন, একটার পর একটা বছর, মাঝে কোনো ছেদ নেই। তিনি এমন এক বিশ্লেষণও আনেন, যাতে শব্দটি দাঁড়ায় দাইবীন, অর্থাৎ আমাদের আয়াতের শব্দটিরই বহুবচন। বাগাভী অর্থ করেন অভ্যাস, এরপর 'বলা হয়' বলে যোগ করেন নিষ্ঠা ও পরিশ্রম। রাযী এখানে সূর্য ও চাঁদের ব্যাখ্যা দিতে গিয়ে পাঠককে সেই আয়াতেই ফিরিয়ে নেন। যে চাষি বীজ বুনেই চলে আর যে আলো আসতেই থাকে, দুইয়ের কথা কুরআন বলে এক ধাতুতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Constant, but in What?",
          "bn": "অবিরাম, কিন্তু কিসে?"
        },
        "p": [
          {
            "en": "The verse does not say what they are constant in, and the commentators answer differently. The first answer is the good they do. Al-Qurtubi opens with it: constant in putting right what they put right, plants and other things. Al-Baghawi says they run in what comes back to the good of the servants, and do not slacken. As-Sa'di says they neither slacken nor tire as they strive for your interests, and he lists them: the reckoning of your times, and the good of your bodies, your animals, your crops and your fruit.",
            "bn": "কিসে তারা অবিরাম, আয়াত তা খুলে বলেনি। তাফসীরকারেরা এর উত্তর দিয়েছেন ভিন্ন ভিন্নভাবে। প্রথম উত্তর: যে উপকার তারা করে, তাতে। কুরতুবী এটিকেই আগে রাখেন। গাছপালা আর অন্য যা কিছু তারা ঠিক রাখে, তা ঠিক রাখার কাজেই তারা অবিরাম। বাগাভী বলেন, যা ঘুরে এসে বান্দাদের কল্যাণে লাগে তাতেই তারা চলে, ঢিলে দেয় না। সা'দীর কথায়, তারা থামে না, ক্লান্তও হয় না, তোমাদের কল্যাণের জন্য ছুটে চলে। সে কল্যাণের তালিকাও তিনি দেন: তোমাদের সময়ের হিসাব, আর তোমাদের শরীর, পশু, ফসল ও ফলের উপকার।"
          },
          {
            "en": "A second answer is the movement itself. At-Tabari explains: constant in their alternation over you, people, by night and by day, for the good of your selves and your livelihood. Ibn Kathir says they travel and do not settle, by night or by day, and he lets other verses fill this out: 36:40, 7:54, 31:29 and 39:5, each with its own reflection. Tantawi allows both answers: constant in mending bodies, plants and the rest, or constant in the course measured out for them, with no disorder in it and no fault.",
            "bn": "দ্বিতীয় উত্তর: খোদ চলাতেই। তাবারী বলেন, হে মানুষ, রাতে ও দিনে তারা তোমাদের উপর পালা করে আসে, তোমাদের নিজেদের আর তোমাদের রুজির কল্যাণে, আর সেই পালাবদলেই তারা অবিরাম। ইবন কাসীর বলেন, তারা চলে, রাতেও থামে না, দিনেও না। বাকিটা তিনি বলান অন্য আয়াত দিয়ে: ৩৬:৪০, ৭:৫৪, ৩১:২৯ আর ৩৯:৫, যার প্রতিটির আলাদা আলোচনা আছে। তানতাবী দুটি উত্তরই রাখেন। হয় তারা শরীর, গাছপালা ইত্যাদি ঠিক রাখার কাজে অবিরাম, নয়তো নিজেদের মাপা পথে অবিরাম, যেখানে কোনো গোলমাল নেই, ত্রুটিও নেই।"
          },
          {
            "en": "Da'ibayn, says Ibn Ashur, means constant upon states that do not vary; had they varied, people could not have kept track of them, and would have fallen into confusion and doubt. So the favour is light that can be relied on. A fast, a harvest or the repayment of a debt can be planned for a day that has not yet come. The commentators read here leave these answers side by side, and none of them rejects another's.",
            "bn": "ইবন আশূরের মতে দাইবাইন মানে এমন অবস্থায় অবিরাম থাকা, যা বদলায় না। বদলালে মানুষ তার হিসাব রাখতে পারত না, পড়ে যেত দিশাহারা অবস্থায় আর সন্দেহে। নিয়ামতটা তাই শুধু আলো নয়, এমন আলো যার উপর ভরসা করা যায়। যে দিন এখনো আসেনি, রোযা, ফসল কাটা বা ঋণ শোধের পরিকল্পনা সেই দিনের জন্যও করে রাখা যায়। এখানে পড়া তাফসীরকারেরা উত্তরগুলোকে পাশাপাশি রেখেছেন, কেউ অন্যেরটা বাতিল করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Toil Is Obedience",
          "bn": "তাদের খাটুনিই আনুগত্য"
        },
        "p": [
          {
            "en": "A third reading turns from the people they serve to the One they serve. At-Tabari introduces it with it is said: the two are constant in obedience to Allah. He then reports it from Ibn 'Abbas (RA), who said of these words: their constancy is in obedience to Allah. The chain he gives passes through an unnamed man, so it is carried here only as his report. Al-Baghawi gives the same saying without a chain. Neither raises it to the Prophet ﷺ.",
            "bn": "তৃতীয় ব্যাখ্যা চোখ ফেরায় অন্যদিকে। তারা কাদের উপকারে লাগে তা নয়, তারা কার হুকুম মানে সেটাই এখানে কথা। তাবারী 'বলা হয়' বলে কথাটা আনেন: দুটিই আল্লাহর আনুগত্যে অবিরাম। এরপর তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এ শব্দ নিয়ে তিনি বলেছেন, তাদের অবিরাম লেগে থাকা আল্লাহর আনুগত্যে। তাবারীর সনদে এমন একজন আছেন যাঁর নাম বলা হয়নি, তাই এখানে তা কেবল তাবারীর বর্ণনা হিসেবেই রাখা হলো। বাগাভী একই কথা আনেন সনদ ছাড়া। দুজনের কেউই একে নবী ﷺ-এর কথা বলেননি।"
          },
          {
            "en": "Al-Qurtubi has a longer form, also with it is said: constant in travelling, in compliance with the command of Allah. The meaning, he writes, is that they run until the Day of Resurrection without flagging, and the sense of this is narrated from Ibn 'Abbas (RA). So their constancy is long, but it has an end, and the term set for it is taken up at 13:2 and 39:5. How the sun and the moon bow to Allah is the subject of 22:18.",
            "bn": "কুরতুবীর কাছে কথাটা আরেকটু লম্বা, তিনিও শুরু করেন 'বলা হয়' দিয়ে: আল্লাহর হুকুম মেনে তারা চলায় অবিরাম। তিনি লেখেন, এর মানে কিয়ামত পর্যন্ত তারা চলবে, ঢিলে দেবে না, আর এই অর্থ ইবন আব্বাস (রাঃ) থেকে বর্ণিত। তাদের এই লেগে থাকা তাই দীর্ঘ, তবে অনন্ত নয়। তার জন্য যে মেয়াদ বাঁধা, সে আলোচনা আছে ১৩:২ আর ৩৯:৫ আয়াতে। সূর্য ও চাঁদ আল্লাহকে কীভাবে সেজদা করে, সে কথা ২২:১৮ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "For You, Not Under You",
          "bn": "আপনার জন্য, আপনার হুকুমে নয়"
        },
        "p": [
          {
            "en": "Lakum, for you, is said twice here. At 13:2, 29:61, 31:29, 35:13 and 39:5 the Qur'an also says that Allah made the sun and the moon subject, and the clause stops there. Here and in 16:12 the words for you are added. The Muyassar explains the verb as dhallala, He made them tractable for you, so that benefits may be achieved through them. Ibn Ashur says their subjection is their being created in states suited to people's use of their light and the fixing of their times. Neither says that people were put in charge of them.",
            "bn": "লাকুম, অর্থাৎ তোমাদের জন্য, কথাটা এ আয়াতে দুবার আছে। আল্লাহ সূর্য ও চাঁদকে কাজে লাগিয়েছেন, এ কথা কুরআন ১৩:২, ২৯:৬১, ৩১:২৯, ৩৫:১৩ আর ৩৯:৫ আয়াতেও বলে, তবে সেসব জায়গায় বাক্যাংশ সেখানেই থামে। এখানে আর ১৬:১২ আয়াতে যোগ হয়েছে 'তোমাদের জন্য'। মুয়াসসার ক্রিয়াটির অর্থ করে যাল্লালা: তিনি তাদের তোমাদের জন্য বশ করে দিয়েছেন, যাতে তাদের দিয়ে নানা কল্যাণ সাধিত হয়। ইবন আশূর বলেন, এর মানে তাদের এমন অবস্থায় সৃষ্টি করা, যা মানুষের আলো পাওয়া আর সময় ঠিক রাখার উপযোগী। মানুষকে তাদের কর্তা বানানো হয়েছে, এমন কথা কেউই বলেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an makes that point outright at this verse: for you does not mean at your command. Its example, of people who would each want the sun at a different hour, is told in the reflection on 14:32. Its conclusion is that the two serve human beings at all times, under a wise divine arrangement, while their rising and setting follow nobody's pleasure. There is a mercy in that too. Morning comes alike to those who give orders and those who only take them, and nobody can buy it early or keep it from another.",
            "bn": "মাআরিফুল কুরআন এ আয়াতে কথাটা সরাসরি বলে: তোমাদের জন্য মানে তোমাদের হুকুমে নয়। সূর্যকে একেকজন একেক সময়ে চাইত, এই উদাহরণটি ১৪:৩২ আয়াতের আলোচনায় বলা আছে। তার সিদ্ধান্ত হলো, আল্লাহর প্রজ্ঞাময় ব্যবস্থার অধীনে এ দুটি সব সময় মানুষের সেবায় আছে, কিন্তু তাদের ওঠা-ডোবা কারও মর্জিমতো হয় না। এর মধ্যেও রহমত আছে। যে হুকুম দেয় আর যে শুধু হুকুম খাটে, সকাল দুজনের কাছেই সমান আসে। টাকা দিয়ে কেউ তাকে আগে আনতে পারে না, অন্যের কাছ থেকে আটকেও রাখতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Second Pair, a Second Verb",
          "bn": "দ্বিতীয় জোড়া, আবার সেই ক্রিয়া"
        },
        "p": [
          {
            "en": "The four gifts could have stood under one verb, as they do in 16:12. Here sakhkhara lakum is said again for the night and the day. None of the commentaries read here explains the repetition, so it is only pointed out. At-Tabari describes what this pair gives: they come to you by turns, and when this one goes that one comes, with what benefits you and keeps your affairs sound. One is for going about your livelihood and the other for rest, in which you grow still, as a mercy from Him to you.",
            "bn": "চারটি নিয়ামত এক ক্রিয়ার নিচেই থাকতে পারত, যেমন আছে ১৬:১২ আয়াতে। এখানে রাত আর দিনের জন্য সাখখারা লাকুম আবার বলা হয়েছে। যে তাফসীরগুলো এখানে পড়া হয়েছে, তার কোনোটিই এই পুনরাবৃত্তির কারণ বলে না, তাই শুধু দেখিয়ে দেওয়া হলো। দ্বিতীয় জোড়া কী দেয়, তা বলেন তাবারী। তারা তোমাদের কাছে আসে পালা করে, এ গেলে ও আসে, সঙ্গে আনে তোমাদের উপকার আর কাজকর্ম ঠিক থাকার উপায়। একটি রুজির জন্য চলাফেরার, অন্যটি বিশ্রামের, যাতে তোমরা শান্ত হও। এ তোমাদের প্রতি তাঁর রহমত।"
          },
          {
            "en": "Al-Baghawi says the two follow each other in light and darkness, and in decrease and increase. Ibn Kathir explains that second half: at times one takes from the other and grows long, and then the other takes back and the first grows short. The reflection on 31:29 follows those hours through the year. Ar-Razi passes on a remark of some theologians: night and day are qualities, and qualities are not put to work, so the wording is a figure of speech.",
            "bn": "বাগাভী বলেন, এ দুটি একে অন্যের পেছনে আসে আলো আর অন্ধকারে, কমা আর বাড়ায়। কমা-বাড়ার কথাটা খুলে বলেন ইবন কাসীর। কখনো একটি অন্যটির কাছ থেকে নিয়ে লম্বা হয়, তারপর অন্যটি ফেরত নেয়, তখন প্রথমটি ছোট হয়ে আসে। বছরজুড়ে সেই ঘণ্টাগুলোর হিসাব আছে ৩১:২৯ আয়াতের আলোচনায়। রাযী কয়েকজন কালামশাস্ত্রবিদের একটি কথা শোনান: রাত ও দিন হলো গুণ, আর গুণকে কাজে লাগানো যায় না, তাই কথাটা এখানে রূপক।"
          },
          {
            "en": "The two uses are named plainly. The Muyassar has the night for being still and resting, and the day for seeking His bounty and managing your living. As-Sa'di says much the same, and calls the day sight-giving. Al-Qurtubi supports this with 28:73, out of His mercy He made for you the night and the day, and Tantawi with 78:10 and 78:11, the night a garment and the day for livelihood. So a verse about two lights that never rest goes on to give people their rest.",
            "bn": "দুটির কাজ তাফসীরকারেরা সোজাসুজি বলে দেন। মুয়াসসারে রাত শান্ত হওয়ার আর বিশ্রামের, দিন তাঁর অনুগ্রহ খোঁজার আর জীবিকার ব্যবস্থা করার। সা'দীর কথাও প্রায় তা-ই, দিনকে তিনি বলেন দৃষ্টি দানকারী। কুরতুবী সমর্থন আনেন ২৮:৭৩ আয়াত থেকে: তাঁর রহমতেই তিনি তোমাদের জন্য রাত ও দিন করেছেন। তানতাবী আনেন ৭৮:১০ ও ৭৮:১১ আয়াত, যেখানে রাত পোশাক আর দিন জীবিকার সময়। যে আয়াত দুটি বিরামহীন আলোর কথা বলে, সেই আয়াতই তাই মানুষকে দেয় বিরাম।"
          }
        ]
      },
      {
        "h": {
          "en": "What to Say at Nightfall",
          "bn": "সন্ধ্যা নামলে যা বলা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. The words of praise and the report about Dawud (AS) that Ibn Kathir brings in this passage belong to the counting of favours in 14:34. A general narration, which none of them ties to the verse, can still be set beside it. Sahih Muslim (2723) gives by three routes what the Prophet ﷺ used to say when evening came. The reflection on 36:37 introduces it; here is the third route, from 'Abdullah (RA), whom the first route names as Ibn Mas'ud:",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না। এ অংশে ইবন কাসীর যে হামদের দোয়া আর দাঊদ (আঃ)-এর বর্ণনা আনেন, সেগুলো ১৪:৩৪ আয়াতের নিয়ামত গোনার প্রসঙ্গে। তবু সাধারণ একটি বর্ণনা আয়াতটির পাশে রাখা যায়, যদিও এঁদের কেউ তা এর সঙ্গে জোড়েননি। সন্ধ্যা হলে নবী ﷺ কী বলতেন, সহীহ মুসলিম (২৭২৩) তা তিনটি সূত্রে আনে। ৩৬:৩৭ আয়াতের আলোচনায় এর পরিচয় আছে। এখানে রইল তৃতীয় সূত্রের কথাগুলো। বর্ণনাকারী আবদুল্লাহ (রাঃ), প্রথম সূত্রে যাঁর নাম ইবন মাসঊদ:"
          },
          {
            "en": "When evening came the Messenger of Allah ﷺ would say: \"We have entered the evening, and the dominion has entered the evening belonging to Allah. Praise is for Allah. There is no god but Allah, alone, with no partner. O Allah, I ask You for the good of this night and the good of what is in it, and I seek refuge in You from its evil and the evil of what is in it. O Allah, I seek refuge in You from laziness, decrepitude, the evil of old age, the trial of this world and the punishment of the grave.\" (our translation)",
            "bn": "সন্ধ্যা হলে আল্লাহর রাসূল ﷺ বলতেন: \"আমরা সন্ধ্যায় প্রবেশ করলাম, আর রাজত্বও সন্ধ্যায় প্রবেশ করল আল্লাহরই হয়ে। সকল প্রশংসা আল্লাহর। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরিক নেই। হে আল্লাহ, আমি তোমার কাছে চাই এ রাতের কল্যাণ আর এর মধ্যে যা আছে তার কল্যাণ। আর তোমার আশ্রয় চাই এর অনিষ্ট থেকে, আর এর মধ্যে যা আছে তার অনিষ্ট থেকে। হে আল্লাহ, আমি তোমার আশ্রয় চাই অলসতা, জরা, বার্ধক্যের অনিষ্ট, দুনিয়ার ফিতনা আর কবরের আযাব থেকে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "After the third route Muslim records an addition through Zubayd: the dominion and the praise are Allah's, and He has power over all things. The second route adds that in the morning he said the same, opening with we have entered the morning, and the dominion has entered the morning belonging to Allah. The words suit the hour this verse describes, when one of the pair gives way to the other. The light changes and the ownership does not. Whoever says them asks for the good of the night before knowing what it holds.",
            "bn": "তৃতীয় সূত্রের পরে মুসলিম যুবাইদের মাধ্যমে একটি বাড়তি অংশ আনেন: রাজত্ব আল্লাহরই, প্রশংসাও তাঁরই, আর তিনি সবকিছুর উপর ক্ষমতাবান। দ্বিতীয় সূত্রে আরও আছে, সকাল হলেও তিনি এ কথাই বলতেন, শুরুটা হতো এভাবে: আমরা সকালে প্রবেশ করলাম, আর রাজত্বও সকালে প্রবেশ করল আল্লাহরই হয়ে। আয়াত যে সময়ের কথা বলে, জোড়ার একজন যখন অন্যজনকে জায়গা ছেড়ে দেয়, কথাগুলো সেই সময়েই মানায়। আলো বদলায়, মালিকানা বদলায় না। রাত কী নিয়ে এসেছে তা জানার আগেই বান্দা তার কল্যাণ চেয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Deeds on a Daily Course",
          "bn": "ছোট আমল, রোজকার পথ"
        },
        "p": [
          {
            "en": "The first thing the verse asks for is notice. Gifts that come every day without fail are the easiest to overlook; we talk about a power cut and say nothing of the sunrise. So let an ordinary change of light this week be met with al-hamdu lillah. The thanks goes to Allah and never to the light itself, and 41:37 draws the same line for worship: do not prostrate to the sun or to the moon, and prostrate to Allah, who created them.",
            "bn": "আয়াতের প্রথম দাবি, খেয়াল করা। যে নিয়ামত রোজ আসে, একদিনও বাদ যায় না, তাকেই ভুলে থাকা সবচেয়ে সহজ। বিদ্যুৎ গেলে আমরা কথা বলি, সূর্যোদয় নিয়ে কিছুই বলি না। এ সপ্তাহে তাই আলোর অন্তত একটি সাধারণ পালাবদলকে স্বাগত জানানো হোক আলহামদু লিল্লাহ বলে। শুকরিয়া আল্লাহর, আলোর নিজের নয়। ইবাদতের বেলায় ৪১:৩৭ আয়াত একই সীমা টানে: সূর্যকে সেজদা কোরো না, চাঁদকেও না, সেজদা করো আল্লাহকে, যিনি এদের সৃষ্টি করেছেন।"
          },
          {
            "en": "The next thing lies in da'ibayn. Nobody is asked to be a sun, and the verse itself gives the night for rest. But a small act can be kept. 'A'ishah (RA) narrates that the deeds most beloved to Allah are the most constant, even if they are few, and al-Bukhari's wording (6465) is quoted in the reflection on 70:22 and 70:23. Two quiet rak'ahs, a page of the Qur'an, a call to a parent on the same evening each week: which of these could I keep when nobody is watching and nobody says thank you?",
            "bn": "দ্বিতীয় শিক্ষা লুকিয়ে আছে দাইবাইন শব্দে। কাউকে সূর্য হতে বলা হয়নি, আয়াত নিজেই রাত দিয়েছে বিশ্রামের জন্য। তবে ছোট একটি আমল ধরে রাখা যায়। আয়েশা (রাঃ) বর্ণনা করেন, আল্লাহর কাছে সবচেয়ে প্রিয় আমল সেগুলো, যা সবচেয়ে নিয়মিত, পরিমাণে অল্প হলেও। বুখারীর শব্দে হাদীসটি (৬৪৬৫) আছে ৭০:২২ ও ৭০:২৩ আয়াতের আলোচনায়। নিরিবিলি দুই রাকাত নামায, কুরআনের এক পৃষ্ঠা, প্রতি সপ্তাহে একই সন্ধ্যায় মা বা বাবাকে একটা ফোন: কেউ না দেখলে, কেউ ধন্যবাদ না দিলেও এর কোনটা আমি ধরে রাখতে পারি?"
          }
        ]
      }
    ]
  },
  "14:34": {
    "sections": [
      {
        "h": {
          "en": "Where the Inventory Arrives",
          "bn": "তালিকা যেখানে এসে থামে"
        },
        "p": [
          {
            "en": "This verse closes a run of gifts. In 14:32 and 14:33 Allah names what He made and set to work for people: the heavens and the earth, rain and the fruits it brings out as provision, ships running on the sea by His command, the rivers, the sun and the moon constant in their courses, the night and the day. At-Tabari reads the opening against that list: besides all this, He gave you of everything you asked of Him.",
            "bn": "আয়াতটি একগুচ্ছ দানের শেষ কথা। ১৪:৩২ ও ১৪:৩৩ আয়াতে আল্লাহ বলেছেন কী তিনি সৃষ্টি করেছেন আর মানুষের কাজে লাগিয়ে দিয়েছেন: আসমান ও যমীন, বৃষ্টি আর তাতে জন্মানো ফল, যা মানুষের রিযিক, তাঁর হুকুমে সাগরে চলা নৌযান, নদী, নিজ পথে অবিরাম চলা সূর্য ও চাঁদ, রাত ও দিন। তাবারী এ আয়াতের শুরুটা পড়েন এই তালিকার পাশে রেখে: এতসব দেওয়ার পাশাপাশি তোমরা যা কিছু চেয়েছ, তার প্রতিটি থেকেও তিনি তোমাদের দিয়েছেন।"
          },
          {
            "en": "The list sits inside a sharper frame: 14:28 speaks of those who exchanged the favour of Allah for disbelief, and 14:30 of rivals set up to lead people from His way. Al-Qurtubi draws the line aloud. After naming hearing, sight and the shaping of the human form, he asks why people exchange such favours for disbelief instead of using them to obey Him. As-Sa'di says these verses set out Allah's favours, in summary and in detail, to call His servants to thank and remember Him.",
            "bn": "তালিকাটির চারপাশে আরও কড়া প্রেক্ষাপট আছে। ১৪:২৮ আয়াতে এসেছে তাদের কথা, যারা আল্লাহর নিয়ামতের বদলে কুফর বেছে নিয়েছিল, আর ১৪:৩০ আয়াতে মানুষকে তাঁর পথ থেকে সরাতে দাঁড় করানো সমকক্ষের কথা। কুরতুবী যোগসূত্রটা মুখে বলে দেন। শোনা, দেখা আর মানুষের গড়নের কথা বলে তিনি প্রশ্ন তোলেন: এমন নিয়ামতের বদলে মানুষ কেন কুফর নেয়, কেন এগুলোকে তাঁর আনুগত্যের কাজে লাগায় না? সা'দী বলেন, এ আয়াতগুলো কিছু সংক্ষেপে, কিছু বিস্তারে আল্লাহর নিয়ামতের কথা বলে, যাতে বান্দারা তাঁর শুকরিয়া আদায় করে আর তাঁর জিকির করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked by Word and by Need",
          "bn": "মুখের চাওয়া, অবস্থার চাওয়া"
        },
        "p": [
          {
            "en": "Wa atakum min kulli ma sa'altumuh: and He gave you of all you asked of Him. Ibn Kathir explains: He prepared for you everything you need in all your conditions, of what you ask Him by your state and by your words. As-Sa'di makes the same division, the tongue of one's state and the tongue of speech, and lists livestock, tools and crafts. Asking, read this way, is wider than du'a spoken aloud; a need never put into words still counts.",
            "bn": "ওয়া আতাকুম মিন কুল্লি মা সাআলতুমূহ: আর তোমরা তাঁর কাছে যা কিছু চেয়েছ, তার প্রতিটি থেকে তিনি তোমাদের দিয়েছেন। ইবন কাসীরের ব্যাখ্যা: তোমাদের সব অবস্থায় যা দরকার, তিনি তা তৈরি করে রেখেছেন, যা তোমরা চাও অবস্থা দিয়ে কিংবা মুখের কথায়। সা'দীও একই ভাগ করেন, অবস্থার ভাষা আর মুখের ভাষা, আর উদাহরণ দেন গবাদি পশু, যন্ত্রপাতি ও কারিগরির। এভাবে পড়লে চাওয়া মানে শুধু মুখে উচ্চারিত দোয়া নয়। যে প্রয়োজন কখনো মুখে আসেনি, সেটাও চাওয়ার মধ্যে গণ্য।"
          },
          {
            "en": "At-Tabari gathers the early glosses: Mujahid, all that you longed for from Him; al-Hasan, all that you asked. Then the grammar of min, of. The thing given is left unsaid, at-Tabari says, because min marks a part: of everything you asked, He gave you something, as the queen in 27:23 is given of everything. Al-Baghawi agrees, and al-Qurtubi gives it from al-Akhfash. At-Tabari and al-Baghawi add that every can mean a great many, as in 6:44, We opened to them the gates of every thing. Al-Qurtubi also records that min may be an added particle: He gave you all you asked.",
            "bn": "তাবারী প্রথম যুগের ব্যাখ্যাগুলো এক জায়গায় আনেন। মুজাহিদের অর্থ: যা কিছুর জন্য তোমরা তাঁর দিকে আগ্রহী হয়েছ। হাসানের অর্থ: যা কিছু তোমরা চেয়েছ। এরপর মিন শব্দের ব্যাকরণ। তাবারী বলেন, যে জিনিসটা দেওয়া হয়েছে তার নাম উহ্য, কারণ মিন অংশ বোঝায়। অর্থাৎ যা কিছু চেয়েছ, তার প্রতিটি থেকে তিনি কিছু না কিছু দিয়েছেন, যেমন ২৭:২৩ আয়াতে রানিকে সবকিছু থেকে দেওয়া হয়েছিল। বাগাভীও তাই বলেন, আর কুরতুবী মতটি আনেন আখফাশের নামে। তাবারী ও বাগাভী আরও বলেন, সবকিছু কথাটা অনেক বোঝাতেও বলা হয়, যেমন ৬:৪৪ আয়াতে: আমি তাদের জন্য সবকিছুর দরজা খুলে দিলাম। কুরতুবী আরেকটি মতও আনেন: মিন এখানে অতিরিক্ত অব্যয়, অর্থাৎ তোমরা যা চেয়েছ সবই তিনি দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts Nobody Thought to Request",
          "bn": "যা চাওয়ার কথা কারও মনে আসেনি"
        },
        "p": [
          {
            "en": "A second line of explanation widens the clause. At-Tabari reports from Rukanah ibn Hashim: what you asked and what you did not ask, and Ibn Kathir says some of the salaf held the same. Al-Qurtubi treats the missing half as understood: we never asked Him for a sun or a moon, or for many of the favours with which He began us. He compares 16:81, garments that protect you from the heat, where the cold is understood without being named.",
            "bn": "ব্যাখ্যার দ্বিতীয় ধারা বাক্যটিকে আরও প্রশস্ত করে। তাবারী রুকানা ইবন হাশিম থেকে বর্ণনা করেন: যা তোমরা চেয়েছ আর যা চাওনি। ইবন কাসীর বলেন, সালাফের কেউ কেউ এ কথাই বলেছেন। কুরতুবীর মতে বাকি অর্ধেকটা উহ্য। আমরা তো তাঁর কাছে সূর্য চাইনি, চাঁদও চাইনি, চাইনি এমন বহু নিয়ামত, যা তিনি নিজে থেকেই আমাদের দিয়ে শুরু করেছেন। তিনি তুলনা দেন ১৬:৮১ আয়াতের, যেখানে গরম থেকে বাঁচানো পোশাকের কথা আছে, আর ঠান্ডার কথা নাম না নিয়েও বোঝা যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the point: no one asked for their own existence, or raised their hands for the sky, the earth, the sun and the moon. It quotes al-Baydawi: Allah has given you everything worth asking for, even if you did not ask. Taking the literal sense too, it says what people ask is generally given, and where a request is not met as sought, there is a reason the asker does not know; withholding what would have become a curse is itself a blessing.",
            "bn": "মাআরিফুল কুরআন একই কথায় জোর দেয়। নিজের অস্তিত্ব কেউ চেয়ে নেয়নি, আসমান, যমীন, সূর্য আর চাঁদের জন্যও কেউ হাত তোলেনি। এখানে বায়যাবীর কথা উদ্ধৃত হয়েছে: চাওয়ার মতো যা কিছু আছে, আল্লাহ তোমাদের সবই দিয়েছেন, তোমরা না চাইলেও। আক্ষরিক অর্থটাও মাআরিফ নেয়। মানুষ যা চায়, সাধারণত তা পায়। যেভাবে চাওয়া হয়েছিল সেভাবে পূরণ না হলে তার পেছনে এমন কারণ থাকে, যা প্রার্থী জানে না। যা পেলে অভিশাপ হয়ে দাঁড়াত, তা না দেওয়াটাই এক নিয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "Min Kullin: The Other Reading",
          "bn": "মিন কুল্লিন: ভিন্ন কিরাআত"
        },
        "p": [
          {
            "en": "The wider sense also has a reading behind it. Al-Qurtubi reports that Ibn Abbas (RA), ad-Dahhak and others read min kullin, with tanwin, then ma sa'altumuh, and that it is narrated from al-Hasan, ad-Dahhak and Qatadah. Read so, ma is a negation: He gave you of everything, things you did not ask for, like the sun and the moon. Al-Baghawi names al-Hasan for it. At-Tabari records it as the reading of others, who do not join kull to ma.",
            "bn": "প্রশস্ত অর্থটির পেছনে একটি কিরাআতও আছে। কুরতুবী জানান, ইবন আব্বাস (রাঃ), দাহহাক ও আরও কেউ কেউ পড়েছেন মিন কুল্লিন, অর্থাৎ তানবীন দিয়ে, তারপর মা সাআলতুমূহ। তিনি বলেন, এ কিরাআত হাসান, দাহহাক ও কাতাদা থেকেও বর্ণিত। এভাবে পড়লে মা হয় না-বাচক: তিনি তোমাদের সবকিছু থেকে দিয়েছেন, এমন জিনিস যা তোমরা চাওনি, যেমন সূর্য ও চাঁদ। বাগাভী এ কিরাআতের জন্য হাসানের নাম নেন। তাবারী একে উল্লেখ করেন অন্য একদল পাঠকের কিরাআত হিসেবে, যারা কুল্লকে মা-এর সঙ্গে যুক্ত করে পড়েন না।"
          },
          {
            "en": "At-Tabari keeps ad-Dahhak's words: things you did not ask for or seek, but which I gave you by My mercy and My vastness; and, Allah spoke the truth, how many a thing He gave us that we never asked for and that never crossed our minds. Qatadah: you did not ask Him for all that He gave you. On al-Hasan the sources differ: at-Tabari's report has him say all that you asked, while al-Qurtubi and al-Baghawi tie the tanwin reading to him.",
            "bn": "তাবারী দাহহাকের নিজের কথাগুলো ধরে রেখেছেন: তোমরা যা চাওনি, খোঁজোনি, তা-ও আমি তোমাদের দিয়েছি আমার রহমত আর প্রাচুর্য থেকে। আরেক বর্ণনায়: আল্লাহ সত্য বলেছেন, এমন কত জিনিস তিনি আমাদের দিয়েছেন, যা আমরা চাইনি, যা কখনো মনেও আসেনি! কাতাদার কথা: তিনি যা দিয়েছেন, তার সবটা তোমরা তাঁর কাছে চাওনি। হাসানের বেলায় সূত্রগুলো এক কথা বলে না। তাবারীর বর্ণনায় তিনি বলেন, যা কিছু তোমরা চেয়েছ। অথচ কুরতুবী ও বাগাভী তানবীনের কিরাআতটি তাঁর সঙ্গে যুক্ত করেন।"
          },
          {
            "en": "At-Tabari then rules. The correct position, he says, is the reading of the reciters of the main cities, joining kull to ma: He gave you something of what you asked, because the authoritative reciters agreed on it and set the other aside. The tanwin reading thus stands here as reported, with at-Tabari rejecting it. The sense of asked and unasked does not rest on it, though: Rukanah and the salaf Ibn Kathir mentions draw it from the received wording.",
            "bn": "এরপর তাবারী রায় দেন। তাঁর মতে সঠিক হলো বড় বড় নগরের কারীদের কিরাআত, যেখানে কুল্লকে মা-এর সঙ্গে যুক্ত করে পড়া হয়। অর্থ: তোমরা যা চেয়েছ, তা থেকে তিনি কিছু দিয়েছেন। কারণ, নির্ভরযোগ্য কারীগণ এ কিরাআতে একমত, আর অন্যটি তাঁরা গ্রহণ করেননি। তাই তানবীনের কিরাআত এখানে আছে বর্ণনা হিসেবে, আর তাবারী তা প্রত্যাখ্যান করেন। তবে চাওয়া ও না-চাওয়ার অর্থ এর ওপর নির্ভর করে না। রুকানা আর ইবন কাসীরের উল্লেখ করা সালাফ এ অর্থ নেন প্রচলিত পাঠ থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tally With No Last Line",
          "bn": "যে হিসাবের শেষ লাইন নেই"
        },
        "p": [
          {
            "en": "Wa in ta'uddu ni'mata Allahi la tuhsuha: and if you were to count the favour of Allah, you could not enumerate it. At-Tabari: if you count, O people, the favour Allah has bestowed on you, you could not manage to number it, nor to thank for it, except with Allah's help. The Muyassar: you could not count it, reckon it or thank for it, because of its abundance and variety. Al-Baghawi likewise joins counting and thanks.",
            "bn": "ওয়া ইন তাউদ্দূ নি'মাতাল্লাহি লা তুহসূহা: আর যদি তোমরা আল্লাহর নিয়ামত গুনতে চাও, তবে তা গুনে শেষ করতে পারবে না। তাবারীর ব্যাখ্যা: হে মানুষ, আল্লাহ তোমাদের যে নিয়ামত দিয়েছেন, তোমরা তা গুনতে গেলে তার সংখ্যা নির্ণয় করতে পারবে না, শুকরিয়াও আদায় করতে পারবে না, আল্লাহর সাহায্য ছাড়া। মুয়াসসার বলে, তা এত বেশি আর এত রকমের যে তোমরা না তা গুনতে পারবে, না হিসাব করতে পারবে, না তার শুকরিয়া আদায় করতে পারবে। বাগাভীও গোনা আর শুকরিয়াকে একসঙ্গে রাখেন।"
          },
          {
            "en": "The word is singular, ni'mah, a favour. Al-Qurtubi and al-Baghawi each gloss it with the plural, ni'am Allah, the favours of Allah, as does the Muyassar's paraphrase; the sources fetched say nothing more about the singular. Al-Qurtubi's examples are hearing, sight, the right proportion of the human form, wellbeing and provision: favours past counting, too many to encompass, and all of them from Allah.",
            "bn": "শব্দটি একবচন, নি'মাহ, একটি নিয়ামত। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন বহুবচনে, নিআমুল্লাহ, আল্লাহর নিয়ামতসমূহ। মুয়াসসারের ভাষ্যেও বহুবচন। যে তাফসীরগুলো দেখা হয়েছে, একবচন নিয়ে সেগুলো এর বেশি কিছু বলে না। কুরতুবী উদাহরণ দেন: শোনা, দেখা, মানুষের সুঠাম গড়ন, সুস্থতা ও রিযিক। এসব নিয়ামত গোনা যায় না, সংখ্যায় এত বেশি যে ঘিরে ধরা যায় না, আর এর সবই আল্লাহর কাছ থেকে।"
          },
          {
            "en": "Ma'arif al-Qur'an turns the count inward. A human being, it says, is a small world, with endless blessings hidden in the eyes, ears, hands, feet, every joint and every vein. It widens what counts as a blessing too: staying safe from disease, hardship, pain, loss and sorrow is a standing blessing in its own right. Even if all people counted together, it says, the favours would remain beyond their count.",
            "bn": "মাআরিফুল কুরআন গণনাটাকে মানুষের নিজের ভেতরে ফিরিয়ে আনে। তার ভাষায়, মানুষ নিজেই এক ছোট জগৎ। চোখ, কান, হাত, পা, প্রতিটি জোড়া আর প্রতিটি শিরায় লুকিয়ে আছে অগণিত নিয়ামত। নিয়ামতের সংজ্ঞাও মাআরিফ বড় করে দেয়। রোগ, কষ্ট, ব্যথা, ক্ষতি আর দুঃখ থেকে নিরাপদ থাকাও নিজগুণে এক স্থায়ী নিয়ামত। মাআরিফ বলে, সব মানুষ একসঙ্গে বসে গুনলেও এ গণনা শেষ হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Needs Its Own Thanks",
          "bn": "শুকরিয়ার জন্যও শুকরিয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the consequence: the servants cannot count the favours, let alone rise to thanking for them. He quotes Talq ibn Habib, whose words at-Tabari also gives with a full chain: the right of Allah is heavier than the servants can fulfil, and His favours are more than they can count, but be repentant in the morning and repentant in the evening. The saying asks for no finished count, only a steady habit of tawbah.",
            "bn": "ইবন কাসীর এর ফল টেনে বলেন: বান্দারা নিয়ামত গুনতেই অক্ষম, শুকরিয়া আদায় তো দূরের কথা। তিনি তালক ইবন হাবীবের কথা উদ্ধৃত করেন, যা তাবারীও পূর্ণ সনদসহ এনেছেন: আল্লাহর হক এত ভারী যে বান্দারা তা আদায় করতে পারে না, আর তাঁর নিয়ামত এত বেশি যে তারা তা গুনে শেষ করতে পারে না। তবে সকালে তওবাকারী হও, সন্ধ্যায়ও তওবাকারী থাকো। কথাটি পুরো হিসাব মেলাতে বলে না, বলে তওবার নিয়মিত অভ্যাস গড়তে।"
          },
          {
            "en": "Ibn Kathir carries the thought further with al-Shafi'i's praise: praise be to Allah, no favour of whose can be thanked except through a fresh favour, which calls for thanks in turn. He adds a poet's lines: were every limb of mine given a tongue to praise You for the good You have done, the very increase in my thanks would be a further kindness from You. Ma'arif al-Qur'an says justice would have demanded countless thanks, yet Allah, in His grace towards human weakness, accepts the honest confession that the duty is beyond reach. The Dawud (AS) report Ibn Kathir also cites is taken up under 14:7.",
            "bn": "ইবন কাসীর ভাবনাটিকে আরও এগিয়ে নেন শাফিঈর এক হামদ দিয়ে: সব প্রশংসা আল্লাহর, যাঁর কোনো নিয়ামতের শুকরিয়া আদায় করা যায় কেবল নতুন এক নিয়ামতের মাধ্যমে, আর সেটিও আবার শুকরিয়া দাবি করে। এরপর তিনি এক কবির পঙক্তি আনেন: আমার প্রতিটি অঙ্গ যদি ভাষা পেত আর তোমার দেওয়া কল্যাণের জন্য তোমার প্রশংসা করত, তবু আমার শুকরিয়ার যে বৃদ্ধি, সেটাই হতো তোমার আরেক অনুগ্রহ। মাআরিফুল কুরআন বলে, ন্যায়ের দাবি ছিল অগণিত শুকরিয়া। কিন্তু মানুষের দুর্বলতার প্রতি দয়া করে আল্লাহ এই সৎ স্বীকারোক্তিই কবুল করেন যে দায়িত্বটা পুরো আদায় করা তার সাধ্যের বাইরে। ইবন কাসীর এখানে দাঊদ (আঃ)-এর যে বর্ণনা আনেন, তার আলোচনা আছে ১৪:৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise When the Meal Was Done",
          "bn": "খাওয়া শেষের হামদ"
        },
        "p": [
          {
            "en": "Under this clause Ibn Kathir cites from Sahih al-Bukhari a praise of the Prophet ﷺ. In al-Bukhari's wording (5458), Abu Umamah (RA) narrates that whenever the Prophet's ﷺ dining sheet was lifted, he would say: al-hamdu lillahi kathiran tayyiban mubarakan fihi, ghayra makfiyyin wa la muwadda'in wa la mustaghnan 'anhu, Rabbana. That is, praise be to Allah, abundant, good and blessed, and, in the English edition of Ibn Kathir: without being able to sufficiently thank You, nor ever wish to be cut off from You, nor ever feeling rich from relying on You; our Lord.",
            "bn": "এ বাক্যের আলোচনায় ইবন কাসীর সহীহ বুখারী থেকে নবী ﷺ-এর একটি হামদ উদ্ধৃত করেন। বুখারীর শব্দে (৫৪৫৮) আবু উমামা (রাঃ) বর্ণনা করেন, নবী ﷺ-এর দস্তরখান যখনই তুলে নেওয়া হতো, তিনি বলতেন: আলহামদু লিল্লাহি কাসীরান তায়্যিবান মুবারাকান ফীহি, গাইরা মাকফিয়্যিন ওয়ালা মুওয়াদ্দাইন ওয়ালা মুসতাগনান আনহু, রব্বানা। অর্থাৎ আল্লাহর জন্য অঢেল, পবিত্র ও বরকতময় প্রশংসা। বাকি অংশের অর্থ ইবন কাসীরের ইংরেজি সংস্করণ দেয় এভাবে: তোমার যথেষ্ট শুকরিয়া আদায় করতে না পারার স্বীকৃতিসহ, কখনো তোমার থেকে বিচ্ছিন্ন হতে না চেয়ে, আর তোমার ওপর ভরসা থেকে নিজেকে কখনো অভাবমুক্ত মনে না করে, হে আমাদের রব।"
          },
          {
            "en": "Two cautions keep this honest. The narration concerns the end of a meal and does not mention the verse; Ibn Kathir places it here as praise that knows it falls short. It is in al-Bukhari's Sahih, the collection of reports he judged sound. Ibn Kathir also quotes al-Bazzar's report of three registers on the Day of Judgement, one holding the favours, and himself calls it gharib, with a weak chain, so it is set aside. No tafsir fetched gives an occasion of revelation for the verse.",
            "bn": "উদ্ধৃতিটি সৎ রাখতে দুটি সতর্কতা। বর্ণনাটি খাওয়া শেষের, এতে এ আয়াতের উল্লেখ নেই। ইবন কাসীর এটি এখানে আনেন এমন প্রশংসার নমুনা হিসেবে, যা জানে সে পূর্ণ হতে পারে না। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, যে সংকলনে তিনি নিজের বিচারে বিশুদ্ধ বর্ণনাগুলো রেখেছেন। ইবন কাসীর বাযযারের একটি বর্ণনাও আনেন: কিয়ামতের দিন তিনটি দপ্তর বের করা হবে, তার একটিতে থাকবে নিয়ামতের হিসাব। তিনি নিজেই একে গরীব বলেন, এর সনদ দুর্বল বলেন, তাই এখানে তা নেওয়া হয়নি। দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের নাযিলের উপলক্ষ উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Meant by al-Insan",
          "bn": "আল-ইনসান বলতে কে"
        },
        "p": [
          {
            "en": "Inna al-insana la-zalumun kaffar: indeed man is much given to wrong, much given to ingratitude. At-Tabari reads al-insan as the man who exchanged the favour of Allah for disbelief, the people of 14:28. He is zalum because he thanks other than his benefactor, putting thanks where it does not belong: Allah gave and deserved sincere worship, yet he worshipped another and set up rivals. He is kaffar because he denies the favour by turning worship elsewhere and leaving the Giver's obedience.",
            "bn": "ইন্নাল ইনসানা লাযালূমুন কাফফার: নিশ্চয়ই মানুষ বড়ই যালিম, বড়ই অকৃতজ্ঞ। তাবারী আল-ইনসান বলতে বোঝেন সেই মানুষকে, যে আল্লাহর নিয়ামতের বদলে কুফর নিয়েছে, অর্থাৎ ১৪:২৮ আয়াতের লোকেরা। তাঁর মতে সে যালূম, কারণ নিয়ামতদাতাকে বাদ দিয়ে সে শুকরিয়া জানায় অন্যকে, শুকরিয়াকে রাখে তার জায়গার বাইরে। দান করেছেন আল্লাহ, তাই খাঁটি ইবাদত তাঁরই হক, অথচ সে ইবাদত করেছে অন্যের আর তাঁর সমকক্ষ দাঁড় করিয়েছে। আর সে কাফফার, কারণ ইবাদত অন্যদিকে ফিরিয়ে আর দাতার আনুগত্য ছেড়ে সে ওই নিয়ামতকেই অস্বীকার করেছে।"
          },
          {
            "en": "Al-Qurtubi narrows it: al-insan names the whole kind but means some. Ibn Abbas (RA) said Abu Jahl was meant, and it is also said all the disbelievers. As-Sa'di reads the other way: this is the nature of the human as such, wronging, bold in sins, falling short in his Lord's rights, ungrateful, neither thanking nor acknowledging the favours, except whom Allah guides. The Muyassar is general too, much wronging of himself, much denying of his Lord's favours, and al-Baghawi speaks of wronging oneself by sin.",
            "bn": "কুরতুবী আরও নির্দিষ্ট করেন। আল-ইনসান গোটা মানবজাতির নাম, কিন্তু এখানে উদ্দেশ্য কিছু মানুষ। ইবন আব্বাস (রাঃ) বলেছেন, উদ্দেশ্য আবু জাহল। আরেক মতে, সব কাফির। সা'দী পড়েন উল্টো দিক থেকে। তাঁর মতে এ হলো মানুষ হিসেবেই মানুষের স্বভাব: যালিম, গুনাহে দুঃসাহসী, রবের হক আদায়ে ত্রুটিকারী, নিয়ামতের প্রতি অকৃতজ্ঞ। সে নিয়ামতের শুকরিয়া করে না, স্বীকারও করে না, তবে আল্লাহ যাকে হেদায়াত দেন সে ছাড়া। মুয়াসসারও কথাটা সাধারণভাবে নেয়: মানুষ নিজের ওপর অনেক যুলুম করে, রবের নিয়ামত অনেক অস্বীকার করে। বাগাভীও গুনাহের মাধ্যমে নিজের ওপর যুলুমের কথা বলেন।"
          },
          {
            "en": "The difference is real and is kept as found: at-Tabari and al-Qurtubi tie the words to those who disbelieved; as-Sa'di and the Muyassar speak of the human in general, as-Sa'di excepting those whom Allah guides. Ma'arif al-Qur'an speaks of a common habit, losing patience at a little pain and forgetting Allah at a little wealth, and recalls 14:5, where, it says, sincere believers are described as sabbar and shakur, very patient and very grateful. Either way the verse describes; it licenses no reader to call any living person or community zalum or kaffar.",
            "bn": "মতভেদটি বাস্তব, আর এখানে তা যেমন পাওয়া গেছে তেমনই রাখা হলো। তাবারী ও কুরতুবী কথাটিকে যুক্ত করেন কুফরকারীদের সঙ্গে। সা'দী ও মুয়াসসার কথাটি নেন সাধারণভাবে মানুষের ব্যাপারে, আর সা'দী আলাদা করেন আল্লাহ যাদের হেদায়াত দেন তাদের। মাআরিফুল কুরআন বলে এক সাধারণ অভ্যাসের কথা: সামান্য কষ্টে ধৈর্য হারানো, সামান্য সম্পদে আল্লাহকে ভুলে যাওয়া। সে মনে করিয়ে দেয় ১৪:৫ আয়াত, যেখানে তার ভাষায় খাঁটি মুমিনদের পরিচয় সাব্বার ও শাকূর, পরম ধৈর্যশীল ও পরম কৃতজ্ঞ। যে মতই নেওয়া হোক, আয়াতটি বর্ণনা দেয় মাত্র। কোনো জীবিত মানুষ বা সম্প্রদায়কে যালূম বা কাফফার বলার অনুমতি এটি কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Count to the City",
          "bn": "গণনা থেকে নগরের দোয়ায়"
        },
        "p": [
          {
            "en": "The counting clause returns in 16:18, closing there with inna Allaha la-ghafurun rahim, indeed Allah is Forgiving, Merciful; the tafsirs fetched here do not compare the two endings, and the article on 16:18 takes that up. As-Sa'di draws the practical line: by these favours Allah urges His servants to ask Him and call on Him through the night and the day, just as His favours keep returning to them at every moment.",
            "bn": "গণনার বাক্যটি ফিরে আসে ১৬:১৮ আয়াতে, তবে সেখানে শেষ হয় ইন্নাল্লাহা লাগাফূরুর রহীম দিয়ে, নিশ্চয়ই আল্লাহ ক্ষমাশীল, দয়ালু। এখানে দেখা তাফসীরগুলো দুই সমাপ্তিকে পাশাপাশি রেখে আলোচনা করে না, সে আলোচনা আছে ১৬:১৮ আয়াতের লেখায়। সা'দী এখানে কাজের কথাটা বলে দেন। এসব নিয়ামতের মাধ্যমে আল্লাহ বান্দাদের উৎসাহ দেন, যেন তারা রাত-দিন তাঁর কাছে চায়, তাঁকে ডাকে, যেমন তাঁর নিয়ামতও প্রতিটি মুহূর্তে বারবার তাদের কাছে ফিরে আসে।"
          },
          {
            "en": "That gives a working shape. Ask, because He has given of all that was asked; notice the unasked gifts the commentators point to, the sun, the moon, existence itself; begin the count knowing it will not end; and meet the shortfall as Talq ibn Habib advised, with tawbah morning and evening. The next verse, 14:35, turns to Ibrahim (AS) asking his Lord to make this city secure and to keep him and his sons from worshipping idols.",
            "bn": "এতে পাঠক একটা কাজের ধারা পান। চাইতে থাকুন, কারণ যা চাওয়া হয়েছে তার প্রতিটি থেকে তিনি দিয়েছেন। তাফসীরকারেরা যে না-চাওয়া দানগুলোর কথা বলেন, সূর্য, চাঁদ, নিজের অস্তিত্ব, সেগুলোর দিকে চোখ রাখুন। গোনা শুরু করুন, জেনেই যে তা শেষ হবে না। আর যে ঘাটতি থেকে যায়, তার জবাব দিন তালক ইবন হাবীবের পরামর্শমতো, সকাল-সন্ধ্যার তওবা দিয়ে। পরের আয়াত ১৪:৩৫ চলে যায় ইবরাহীম (আঃ)-এর দোয়ায়: তিনি রবের কাছে চেয়েছিলেন এ নগরকে নিরাপদ করতে, আর তাঁকে ও তাঁর সন্তানদের মূর্তিপূজা থেকে দূরে রাখতে।"
          }
        ]
      }
    ]
  },
  "14:35": {
    "sections": [
      {
        "h": {
          "en": "A Forefather Called as Witness",
          "bn": "সাক্ষী হয়ে এলেন পূর্বপুরুষ"
        },
        "p": [
          {
            "en": "The verses before this one end on a hard sentence: after a list of blessings that no one can count, man is called most unjust and most ungrateful. Then the surah turns, with wa-idh, and when, to a scene from long ago. At-Tabari supplies the unspoken verb: and remember, O Muhammad, when Ibrahim said. As-Sa'di gives the scene its tone: remember Ibrahim, upon him be blessings and peace, in this beautiful state. What follows is a prayer, the first of the supplications that carry the surah on to 14:41.",
            "bn": "আগের আয়াতগুলো শেষ হয়েছে কঠিন এক বাক্যে। অগণিত নেয়ামতের তালিকার পর বলা হয়েছে, মানুষ বড়ই যালিম, বড়ই অকৃতজ্ঞ। এরপর সূরাটি ওয়া ইয, অর্থাৎ 'আর যখন', শব্দে মোড় নিয়ে চলে যায় বহু আগের এক দৃশ্যে। না-বলা ক্রিয়াটি তাবারী পূরণ করে দেন: হে মুহাম্মাদ, স্মরণ করো, যখন ইবরাহীম বলেছিলেন। সা'দী দৃশ্যটির সুর ধরিয়ে দেন: ইবরাহীম (আঃ)-কে স্মরণ করো তাঁর এই সুন্দর অবস্থায়। এরপর যা আসে তা একটি দোয়া। সূরাটি এখান থেকে ১৪:৪১ পর্যন্ত যে দোয়াগুলো বয়ে নিয়ে যায়, এটি তার প্রথমটি।"
          },
          {
            "en": "Ma'arif al-Qur'an, drawing on al-Bahr al-Muhit, explains why the story comes here. A few verses earlier, 14:28 spoke of those who exchanged Allah's favour for disbelief, and Ma'arif places them among the disbelievers of Makkah who had traded tawhid for shirk because that was what their forefathers had done. People so eager to follow their ancestors are now shown the belief and conduct of their own patriarch, in the hope, Ma'arif says, that they would look at this model and give up their disbelief.",
            "bn": "গল্পটি ঠিক এখানে কেন এল, মাআরিফুল কুরআন আল-বাহরুল মুহীতের সূত্রে তার ব্যাখ্যা দেয়। কয়েক আয়াত আগে ১৪:২৮ আয়াতে বলা হয়েছে তাদের কথা, যারা আল্লাহর নেয়ামতের বদলে কুফরি বেছে নিয়েছে। মাআরিফের মতে এরা মক্কার সেই কাফেরদের দল, যারা তাওহীদ ছেড়ে শিরক ধরেছিল কেবল এই যুক্তিতে যে বাপ-দাদারা তা-ই করত। পূর্বপুরুষের অনুসরণে যাদের এত আগ্রহ, তাদের সামনে এবার তুলে ধরা হলো তাদেরই আদি পিতার বিশ্বাস আর আচরণ। মাআরিফ বলে, আশা ছিল এই আদর্শের দিকে তাকিয়ে তারা কুফরি ছেড়ে দেবে।"
          },
          {
            "en": "Ibn Kathir reads the scene as an argument pointed the same way. Allah mentions it here, he says, as proof against the Arab idolaters that the sacred city of Makkah was founded, from its very beginning, on the worship of Allah alone with no partner, and that Ibrahim (AS), through whom it came to be inhabited and peopled, declared himself free of everyone who worshipped other than Allah. On this reading, the idolaters' own city testified against them: the man who first peopled it had prayed to be kept far from idols.",
            "bn": "ইবন কাসীরও দৃশ্যটিকে একই দিকে তাক করা যুক্তি হিসেবে পড়েন। তাঁর ভাষায়, আল্লাহ এখানে আরবের মুশরিকদের বিরুদ্ধে প্রমাণ দাঁড় করাচ্ছেন। পবিত্র নগরী মক্কার ভিত্তিই পড়েছিল একমাত্র আল্লাহর ইবাদতের উপর, যাঁর কোনো শরিক নেই। আর যে ইবরাহীম (আঃ)-এর উসিলায় নগরীটি আবাদ হলো, মানুষে ভরে উঠল, তিনি আল্লাহ ছাড়া অন্য কারও ইবাদতকারী সবার সঙ্গে সম্পর্কচ্ছেদ ঘোষণা করেছিলেন। এই পাঠে মুশরিকদের নিজেদের নগরীই তাদের বিরুদ্ধে সাক্ষী। যাঁর উসিলায় সেখানে প্রথম জনবসতি গড়ে উঠল, তিনি নিজেই মূর্তি থেকে দূরে থাকার দোয়া করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A City Already Standing",
          "bn": "নগরী তখন গড়ে উঠেছে"
        },
        "p": [
          {
            "en": "Rabbi-j'al hadha al-balada aminan: my Lord, make this city secure. Ibrahim (AS) makes a prayer close to this one at 2:126, with one difference the commentators notice. There the word is baladan, a city, without the article; here it is al-balad, the city, made definite. Ma'arif al-Qur'an, again citing al-Bahr al-Muhit, explains the difference by time. The earlier prayer belonged to a moment when Makkah was not yet inhabited, so its wording was general: make this a city of peace. The later one came when Makkah was already a populated city, and so it names the city.",
            "bn": "রব্বিজ'আল হাযাল বালাদা আমিনা: হে আমার রব, এ নগরীকে নিরাপদ করো। প্রায় এমনই একটি দোয়া ইবরাহীম (আঃ) করেছিলেন ২:১২৬ আয়াতে। তবে তাফসীরকারেরা দুটোর মধ্যে একটা পার্থক্য লক্ষ করেন। সেখানে শব্দটি বালাদান, আলিফ-লাম ছাড়া, মানে কোনো এক নগরী। এখানে আল-বালাদ, নির্দিষ্ট করে বলা, মানে এই নগরী। মাআরিফুল কুরআন আবারও আল-বাহরুল মুহীতের সূত্রে পার্থক্যটা বোঝায় সময় দিয়ে। আগের দোয়ার সময় মক্কায় তখনো জনবসতি হয়নি, তাই কথাগুলো ছিল সাধারণ: একে শান্তির নগরী বানাও। পরের দোয়া এসেছে যখন মক্কা জনপদে পরিণত হয়েছে, তাই এখানে নগরীটিকে নির্দিষ্ট করেই ডাকা হয়েছে।"
          },
          {
            "en": "Ibn Kathir reaches the same order by another path. Ibrahim made the city definite here, he says, as if he prayed this after it was built, and he finds the clue a few verses on, at 14:39, where Ibrahim praises Allah for giving him Isma'il and Ishaq in old age. It is well known, Ibn Kathir adds, that Isma'il was thirteen years older than Ishaq, so this prayer comes after both sons were given. The earlier prayer, made when he took Isma'il and his mother to the site while the boy was still nursing, is the one at 2:126.",
            "bn": "ইবন কাসীর ভিন্ন পথে একই ক্রমে পৌঁছান। তাঁর মতে ইবরাহীম (আঃ) এখানে নগরীকে নির্দিষ্ট করেছেন, যেন দোয়াটি তিনি করেছেন নগরী গড়ে ওঠার পরে। সূত্রটা তিনি পান কয়েক আয়াত পরে, ১৪:৩৯ আয়াতে। সেখানে ইবরাহীম (আঃ) বার্ধক্যে ইসমাঈল ও ইসহাককে দান করার জন্য আল্লাহর প্রশংসা করছেন। ইবন কাসীর যোগ করেন, এটা সুবিদিত যে ইসমাঈল ইসহাকের চেয়ে তেরো বছরের বড় ছিলেন। কাজেই এ দোয়া এসেছে দুই ছেলেকেই পাওয়ার পরে। আর আগের দোয়াটি, যা তিনি করেছিলেন দুধের শিশু ইসমাঈল আর তাঁর মাকে ওই জায়গায় নিয়ে যাওয়ার সময়, সেটিই ২:১২৬ আয়াতে।"
          },
          {
            "en": "Al-Muyassar frames the moment more simply: Ibrahim prayed this after he had settled his son Isma'il and Isma'il's mother Hajar in the valley of Makkah, and it does not say how long after. The story of that settling, and of the valley without crops, has its own place at 14:37. Here it is enough to see what the small word al- carries for Ibn Kathir and Ma'arif. A request first made over an empty site is made again over a living town, and the man through whom it was peopled still asks for the same security.",
            "bn": "মুয়াসসার মুহূর্তটিকে আরও সহজভাবে ধরে। তার ভাষ্যে ইবরাহীম (আঃ) এ দোয়া করেছিলেন ছেলে ইসমাঈল আর তাঁর মা হাজেরাকে মক্কার উপত্যকায় বসিয়ে আসার পরে। কত দিন পরে, তা মুয়াসসার বলে না। সেই বসিয়ে আসার কাহিনি আর ফসলহীন উপত্যকার কথা আছে ১৪:৩৭ আয়াতে, নিজের জায়গায়। এখানে শুধু এটুকু দেখার আছে যে ইবন কাসীর ও মাআরিফের কাছে ছোট্ট 'আল' কতখানি বহন করে। খালি এক প্রান্তরের উপর প্রথম যে আরজি করা হয়েছিল, প্রাণবন্ত এক জনপদের উপর তা আবার করা হলো। যাঁকে ঘিরে এ জনপদ গড়ে উঠেছে, তিনি এখনো সেই একই নিরাপত্তা চাইছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety Asked, Then Given",
          "bn": "নিরাপত্তা চাওয়া, নিরাপত্তা পাওয়া"
        },
        "p": [
          {
            "en": "What kind of security is asked for? The commentators gloss aminan in slightly different terms. At-Tabari: a city whose people and inhabitants are safe. Al-Baghawi: a place possessing safety, in which people are kept safe. Al-Muyassar: a city of security, in which everyone within it is safe. At-Tabari, al-Baghawi and as-Sa'di identify the city as al-Haram, the sanctuary, while al-Qurtubi and al-Muyassar simply name Makkah, al-Qurtubi adding that the matter was discussed under al-Baqarah. Ibn Kathir says plainly that Allah answered the prayer, and cites 29:67 and 3:96 and 3:97, which speak of the sanctuary as secure.",
            "bn": "কোন ধরনের নিরাপত্তা চাওয়া হচ্ছে? আমিনান শব্দের ব্যাখ্যা তাফসীরকারেরা দেন সামান্য ভিন্ন ভাষায়। তাবারী: এমন নগরী, যার অধিবাসী ও বাসিন্দারা নিরাপদ। বাগাভী: নিরাপত্তাওয়ালা জায়গা, যেখানে মানুষকে নিরাপদ রাখা হয়। মুয়াসসার: নিরাপত্তার নগরী, যার ভেতরে যে-ই থাকুক, সে নিরাপদ। তাবারী, বাগাভী ও সা'দী নগরীটিকে চিহ্নিত করেন আল-হারাম, অর্থাৎ সংরক্ষিত পবিত্র এলাকা বলে। কুরতুবী আর মুয়াসসার সরাসরি মক্কার নাম নেন, আর কুরতুবী জানিয়ে দেন, বিষয়টি সূরা বাকারায় আলোচিত হয়েছে। ইবন কাসীর সাফ জানান, আল্লাহ এ দোয়া কবুল করেছেন। প্রমাণ হিসেবে তিনি উল্লেখ করেন ২৯:৬৭ আর ৩:৯৬ ও ৩:৯৭ আয়াত, যেখানে হারামকে নিরাপদ বলা হয়েছে।"
          },
          {
            "en": "As-Sa'di divides the answer in two. Allah granted the prayer, he writes, both in His law and in His decree. In the law, He made the sanctuary sacred. In the decree, He made easy the means that guard its sanctity, as is well known, so that no wrongdoer has intended it with harm without Allah breaking him, as He did with the People of the Elephant and others. One answer lives in rulings that people are told to keep; the other in what Allah brings about in events.",
            "bn": "সা'দী জবাবটিকে দুই ভাগে দেখেন। তিনি লেখেন, আল্লাহ দোয়াটি কবুল করেছেন শরীয়তেও, তাকদীরেও। শরীয়তে তিনি হারামকে পবিত্র ও সংরক্ষিত ঘোষণা করেছেন। তাকদীরে তিনি এর মর্যাদা রক্ষার উপায়গুলো সহজ করে দিয়েছেন, যা সবার জানা। এমনকি কোনো জালিম খারাপ উদ্দেশ্যে এর দিকে হাত বাড়ালে আল্লাহ তাকে চূর্ণ করে দিয়েছেন, যেমন করেছেন হস্তীবাহিনীর সঙ্গে, আর অন্যদের সঙ্গেও। একটি জবাব থাকে বিধানে, যা মানুষকে মেনে চলতে বলা হয়েছে। অন্যটি থাকে ঘটনার ভেতরে, যা আল্লাহ নিজে ঘটান।"
          },
          {
            "en": "Mujahid, in a report that at-Tabari carries with its chain, gives a list of what was answered. Allah made this city safe, provided its people with fruits, made Ibrahim an imam, made from his offspring those who establish the prayer, accepted his supplication, showed him his rites of worship and turned to him in mercy. The list gathers requests from several of Ibrahim's prayers in the Qur'an, not this verse alone. Mujahid's point is that none of them went unheard.",
            "bn": "মুজাহিদের একটি বর্ণনা তাবারী সনদসহ এনেছেন। তাতে কবুল হওয়া দোয়াগুলোর একটা তালিকা আছে। আল্লাহ এ নগরীকে নিরাপদ করেছেন, এর অধিবাসীদের ফলমূল দিয়ে রিযিক দিয়েছেন, ইবরাহীম (আঃ)-কে ইমাম বানিয়েছেন, তাঁর বংশধরদের মধ্যে নামায কায়েমকারী রেখেছেন, তাঁর দোয়া কবুল করেছেন, তাঁকে ইবাদতের নিয়মকানুন দেখিয়েছেন আর রহমতের সঙ্গে তাঁর দিকে ফিরেছেন। তালিকাটিতে শুধু এই আয়াত নয়, কুরআনে ইবরাহীম (আঃ)-এর কয়েকটি দোয়ার আরজি একসঙ্গে জড়ো হয়েছে। মুজাহিদ বোঝাতে চান, এর একটিও অশ্রুত থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept on the Far Side",
          "bn": "দূরের পাশে সরিয়ে রাখা"
        },
        "p": [
          {
            "en": "Wa-jnubni wa-baniyya an na'buda al-asnam: and keep me and my sons away from worshipping idols. At-Tabari sets out the verb in three forms, janaba, jannaba and ajnaba, all meaning to keep someone away from a harm, and glosses the prayer as: put me and my sons far from the worship of idols. For the light form he quotes a line about a mother: she shakes out his cradle in tenderness for him, and keeps our unruly young she-camels away from him (our translation). Al-Qurtubi's gloss is close: make me stand to one side of their worship.",
            "bn": "ওয়াজনুবনী ওয়া বানিয়্যা আন না'বুদাল আসনাম: আর আমাকে ও আমার ছেলেদের প্রতিমা পূজা থেকে দূরে রাখো। তাবারী ক্রিয়াটির তিনটি রূপ দেখান, জানাবা, জান্নাবা আর আজনাবা। তিনটিরই মানে কাউকে কোনো ক্ষতি থেকে দূরে রাখা। দোয়াটির ব্যাখ্যা তিনি করেন এভাবে: আমাকে আর আমার ছেলেদের মূর্তিপূজা থেকে দূরে সরিয়ে দাও। হালকা রূপটির সাক্ষী হিসেবে তিনি এক মায়ের কথা বলা একটি পঙক্তি আনেন: মমতায় সে শিশুর দোলনা ঝেড়ে দেয়, আর আমাদের অবাধ্য তরুণী উটনীগুলোকে তার কাছ থেকে দূরে রাখে (আমাদের অনুবাদ)। কুরতুবীর ব্যাখ্যাও কাছাকাছি: আমাকে এর ইবাদত থেকে এক পাশে সরিয়ে রাখো।"
          },
          {
            "en": "Al-Qurtubi records that al-Jahdari and 'Isa read wa-ajnibni, with the hamza pronounced, and says the meaning is the same; al-Baghawi likewise lists the forms as one in sense, and a note in the printed at-Tabari mentions al-Farra' on regional usage. Then the object. Asnam is the plural of sanam, which at-Tabari defines as the fashioned image, and Mujahid, in the report at-Tabari carries, draws a line: the sanam is the shaped image, and whatever is not such an image is a wathan. The prayer itself names the act, that we worship, so the distance asked for is from the worship.",
            "bn": "কুরতুবী জানান, জাহদারী ও ঈসা পড়েছেন ওয়া আজনিবনী, হামযা উচ্চারণ করে, আর অর্থ একই। বাগাভীও রূপগুলোকে এক অর্থের বলে তালিকা দেন। তাবারীর ছাপা সংস্করণের এক টীকায় আঞ্চলিক ব্যবহার নিয়ে ফাররা-র কথাও আছে। এবার বস্তুটির কথা। আসনাম শব্দটি সানামের বহুবচন। তাবারী সানামের সংজ্ঞা দেন: গড়ে তোলা প্রতিমূর্তি। তাবারীর আনা বর্ণনায় মুজাহিদ একটা সীমারেখা টানেন। সানাম হলো আকৃতি দেওয়া মূর্তি, আর যা তেমন মূর্তি নয়, সেটা ওয়াসান। তবে দোয়াটি নিজেই কাজটির নাম বলে দেয়: যেন আমরা ইবাদত না করি। কাজেই দূরত্বটা চাওয়া হয়েছে ইবাদত থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Land and the Heart Together",
          "bn": "ভূমি আর অন্তর একসঙ্গে"
        },
        "p": [
          {
            "en": "As-Sa'di notices how the two halves of the verse are joined. Having prayed for the city's safety, he writes, Ibrahim (AS) prayed for safety for himself and his sons: make me and them stand on a far side from the worship of idols, and from al-ilmam bi-ha, any coming near to them. The first half asks that the people of the place be safe from harm. The second asks that they be safe in their worship, and on as-Sa'di's reading the same word, amn, safety, stretches to cover both requests.",
            "bn": "আয়াতের দুই অংশ কীভাবে জোড়া লেগেছে, সা'দী তা লক্ষ করেন। তিনি লেখেন, নগরীর নিরাপত্তার দোয়া করার পর ইবরাহীম (আঃ) নিজের আর ছেলেদের জন্যও নিরাপত্তা চাইলেন। আমাকে আর তাদেরকে মূর্তিপূজা থেকে দূরের এক পাশে রাখো, এমনকি এর ধারেকাছে যাওয়া থেকেও। প্রথম অংশের চাওয়া, জায়গাটির মানুষেরা যেন বিপদ থেকে নিরাপদ থাকে। দ্বিতীয় অংশের চাওয়া, তারা যেন তাদের ইবাদতে নিরাপদ থাকে। সা'দীর পাঠে একই শব্দ, আমন বা নিরাপত্তা, দুটো চাওয়াকেই ধারণ করে।"
          },
          {
            "en": "As-Sa'di then names what made Ibrahim (AS) afraid for himself and his sons: the great number of people who had been tempted and tried by the worship of idols, which the next verse states. Ibn Kathir reads that verse the same way, as Ibrahim noting that multitudes were seduced by idols and declaring himself free of those who worshipped them. Verse 14:36 and its closing appeal to Allah's forgiveness belong to their own study. Here they show only that the request in this verse is not abstract: it comes from a man who knew how idols had led whole peoples astray.",
            "bn": "এরপর সা'দী বলে দেন, নিজের আর ছেলেদের ব্যাপারে ইবরাহীম (আঃ)-এর ভয়ের কারণ কী ছিল। কারণ, বহু মানুষ মূর্তিপূজার ফিতনায় পড়েছে, তার পরীক্ষায় হেরেছে, আর পরের আয়াত সে কথাই বলে। ইবন কাসীরও সেই আয়াত একইভাবে পড়েন। ইবরাহীম (আঃ) জানাচ্ছেন যে অগণিত মানুষ মূর্তির মোহে পড়েছে, আর যারা তার পূজা করে তাদের সঙ্গে তিনি সম্পর্ক ছিন্ন করছেন। ১৪:৩৬ আয়াত আর তার শেষে আল্লাহর ক্ষমার দিকে ফেরার কথা আলাদা আলোচনার বিষয়। এখানে শুধু এটুকু বোঝা যায় যে এ আয়াতের চাওয়াটা কোনো তাত্ত্বিক কথা নয়। এটা এমন এক মানুষের দোয়া, যিনি জানতেন মূর্তি কীভাবে গোটা জাতিকে পথভ্রষ্ট করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Safe After the Friend?",
          "bn": "খলীলের পরে কে নিশ্চিন্ত?"
        },
        "p": [
          {
            "en": "Al-Baghawi raises the obvious question himself. Ibrahim (AS) was protected from the worship of idols, so how does such a request make sense? His answer: for Ibrahim the prayer was for an increase in that protection and in steadiness. Ma'arif al-Qur'an starts from the same ground, that prophets are protected by Allah, so shirk, idol worship or sin cannot issue from them. It offers two reasons why Ibrahim named himself: either prophets too live under a constant fear, or his main concern was his children, and he included himself to impress on them how grave the matter was.",
            "bn": "স্পষ্ট প্রশ্নটা বাগাভী নিজেই তোলেন। ইবরাহীম (আঃ) তো মূর্তিপূজা থেকে সুরক্ষিত ছিলেন, তাহলে এমন চাওয়ার মানে কী? তাঁর জবাব: ইবরাহীম (আঃ)-এর বেলায় এ দোয়া ছিল সেই হেফাজত আরও বাড়ানোর আর দৃঢ়তা চাওয়ার জন্য। মাআরিফুল কুরআনও একই জায়গা থেকে শুরু করে। নবীদের আল্লাহ হেফাজত করেন, তাই শিরক, মূর্তিপূজা বা গুনাহ তাঁদের থেকে প্রকাশ পেতে পারে না। দোয়ায় ইবরাহীম (আঃ) নিজের নাম কেন রাখলেন, মাআরিফ তার দুটি কারণ বলে। হয় নবীরাও সব সময় এক ধরনের ভয়ের মধ্যে থাকেন, নয়তো তাঁর আসল চিন্তা ছিল সন্তানদের নিয়ে। বিষয়টা কত গুরুতর, তা সন্তানদের মনে গেঁথে দিতেই তিনি নিজেকেও দোয়ায় শামিল করেছিলেন।"
          },
          {
            "en": "Ibrahim at-Taymi, who used to preach to people, drew a lesson for his hearers from the verse. At-Tabari and al-Qurtubi both record his words: who is safe from trial after Allah's Friend Ibrahim, when he says, keep me and my sons away from worshipping idols? Al-Qurtubi's version ends with the phrase as my father and my people worshipped them. At-Taymi's point is about the listener, not about Ibrahim (AS). If the one Allah took as His Friend asked to be kept, no one else can treat his own steadiness as something owed to him.",
            "bn": "ইবরাহীম আত-তাইমী মানুষকে ওয়াজ-নসীহত করতেন। এ আয়াত থেকে তিনি শ্রোতাদের জন্য একটা শিক্ষা বের করেছিলেন। তাবারী ও কুরতুবী দুজনেই তাঁর কথাটি লিখে রেখেছেন: আল্লাহর খলীল ইবরাহীম যখন বলেন, আমাকে আর আমার ছেলেদের প্রতিমা পূজা থেকে দূরে রাখো, তখন তাঁর পরে আর কে বিপদ থেকে নিশ্চিন্ত থাকতে পারে? কুরতুবীর বর্ণনায় কথাটির শেষে আছে: যেমন আমার পিতা আর আমার জাতি তার পূজা করেছিল। আত-তাইমীর কথাটা শ্রোতাকে নিয়ে, ইবরাহীম (আঃ)-কে নিয়ে নয়। আল্লাহ যাঁকে খলীল হিসেবে গ্রহণ করেছেন, তিনিই যদি টিকে থাকার জন্য দোয়া করেন, তবে আর কেউ নিজের দৃঢ়তাকে নিজের পাওনা ভাবতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "His Own Sons, or His Line?",
          "bn": "নিজের ছেলেরা, নাকি গোটা বংশ?"
        },
        "p": [
          {
            "en": "Who are the sons in baniyya? Al-Baghawi states the difficulty: many of Ibrahim's descendants did worship idols, so where is the answer? His reply is that Ibrahim meant the sons of his own loins, and none of them worshipped an idol. Al-Qurtubi says the same and counts them as eight. Mujahid, in at-Tabari, says that Allah answered the prayer in his children, and none of them worshipped an idol after it. Under it is said, al-Baghawi adds that the prayer was for the believers among his sons, and al-Qurtubi that it was for those Allah willed him to pray for.",
            "bn": "বানিয়্যা, আমার ছেলেরা, বলতে কারা? জটিলতাটা বাগাভী খুলে বলেন। ইবরাহীম (আঃ)-এর বংশধরদের অনেকেই তো মূর্তিপূজা করেছে, তাহলে দোয়া কবুল হলো কোথায়? তাঁর জবাব, ইবরাহীম (আঃ) বুঝিয়েছেন নিজের ঔরসের ছেলেদের, আর তাদের কেউ মূর্তিপূজা করেনি। কুরতুবীও একই কথা বলেন, আর জানান, তারা ছিল মোট ৮ জন। তাবারীর আনা বর্ণনায় মুজাহিদ বলেন, আল্লাহ তাঁর সন্তানদের ব্যাপারে দোয়াটি কবুল করেছেন, তাই দোয়ার পর তাদের কেউ মূর্তিপূজা করেনি। 'বলা হয়' কথাটি জুড়ে দুটি মতও এসেছে। বাগাভীর বর্ণনায়, দোয়াটি ছিল তাঁর বংশের ঈমানদারদের জন্য। কুরতুবীর বর্ণনায়, আল্লাহ যাদের জন্য তাঁকে দোয়া করাতে চেয়েছেন, তাদের জন্য।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up the harder case of Makkah, whose people were largely Ibrahim's descendants and among whom idol worship was widespread. Through al-Bahr al-Muhit it relays an answer from Sufyan ibn 'Uyayna: none of Isma'il's line truly took to idol worship. When Jurhum took Makkah and drove them from the Haram, they carried stones from it out of love for the sacred place, and kept them before them in worship or went around them, at first with no wish to turn from Allah. In time that very practice became the cause of idol worship. These readings differ, and none of them is settled here.",
            "bn": "মাআরিফুল কুরআন কঠিনতর প্রশ্নটা তোলে মক্কা নিয়ে। সেখানকার মানুষ বেশির ভাগই ইবরাহীম (আঃ)-এর বংশধর, অথচ তাদের মধ্যে মূর্তিপূজা ছিল ব্যাপক। আল-বাহরুল মুহীতের সূত্রে মাআরিফ সুফিয়ান ইবন উয়াইনার একটি জবাব আনে: ইসমাঈল (আঃ)-এর বংশের কেউ আসলে মূর্তিপূজা গ্রহণ করেনি। জুরহুম গোত্র মক্কা দখল করে তাদের হারাম থেকে বের করে দিলে তারা পবিত্র জায়গার প্রতি ভালোবাসা থেকে সেখানকার কিছু পাথর সঙ্গে নিয়ে যায়। ইবাদতের সময় তারা সেগুলো সামনে রাখত, বা সেগুলোর চারপাশে তাওয়াফ করত। শুরুতে আল্লাহ থেকে মুখ ফেরানোর কোনো ইচ্ছা তাদের ছিল না। সময়ের পরিক্রমায় সেই রীতিই মূর্তিপূজার কারণ হয়ে দাঁড়ায়। মতগুলো ভিন্ন, আর এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praying Over the Whole House",
          "bn": "গোটা পরিবারের জন্য দোয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir draws one practical rule from the verse: it is fitting for everyone who supplicates to pray for himself, his parents and his offspring. Ibrahim (AS) does exactly that across this passage. Here he asks for himself and his sons; at 14:37 he asks for the family he settled by the House, and at 14:40 and 14:41, which have their own article, for his line and his parents. The verse teaches by example: a prayer for one's children's faith, made with oneself inside it.",
            "bn": "এ আয়াত থেকে ইবন কাসীর একটি কাজের নিয়ম বের করেন: যে-ই দোয়া করে, তার উচিত নিজের জন্য, বাবা-মায়ের জন্য আর সন্তানদের জন্য দোয়া করা। এই অংশজুড়ে ইবরাহীম (আঃ) ঠিক তা-ই করেছেন। এখানে চাইছেন নিজের আর ছেলেদের জন্য। ১৪:৩৭ আয়াতে চেয়েছেন ঘরের পাশে বসিয়ে আসা পরিবারের জন্য। আর ১৪:৪০ ও ১৪:৪১ আয়াতে, যাদের আলাদা আলোচনা আছে, চেয়েছেন বংশধর আর বাবা-মায়ের জন্য। আয়াতটি শেখায় উদাহরণ দিয়ে: সন্তানের ঈমানের জন্য দোয়া, যার ভেতরে দোয়াকারী নিজেও আছেন।"
          },
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to it. Sahih Muslim (202) records the Prophet ﷺ reciting Ibrahim's words from the next verse, together with those of 'Isa (AS) in 5:118, then raising his hands and weeping for his Umma; that report belongs to 14:36. One thing remains to be said plainly. The verse describes a prophet's prayer against idol worship, and it licenses nothing against any living person or community. Its whole demand falls on the one who prays it, and on his own house.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। সহীহ মুসলিমে (২০২) আছে, নবী ﷺ পরের আয়াতে ইবরাহীম (আঃ)-এর কথা আর ৫:১১৮ আয়াতে ঈসা (আঃ)-এর কথা তিলাওয়াত করলেন, তারপর দুই হাত তুলে নিজের উম্মতের জন্য কাঁদলেন। সেই বর্ণনা ১৪:৩৬ আয়াতের। শেষে একটা কথা সোজাসুজি বলা দরকার। আয়াতটি মূর্তিপূজার বিরুদ্ধে একজন নবীর দোয়ার বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। এর পুরো দাবি যে দোয়া করে তার নিজের উপর, আর তার নিজের ঘরের উপর।"
          }
        ]
      }
    ]
  },
  "14:37": {
    "sections": [
      {
        "h": {
          "en": "Turned Towards the House",
          "bn": "ঘরের দিকে মুখ ফিরিয়ে"
        },
        "p": [
          {
            "en": "This verse sits in the middle of a chain of petitions. At 14:35 Ibrahim (AS) asks his Lord to make this city secure and to keep him and his sons from worshipping idols, and at 14:36 he says the idols have led many people astray. After our verse come 14:38, our Lord, You know what we conceal and what we declare, and 14:39, praise for Isma'il and Ishaq granted in old age. The chain then closes in 14:40 and 14:41 with requests for prayer, acceptance and forgiveness.",
            "bn": "এ আয়াত এক সারি দোয়ার ঠিক মাঝখানে। ১৪:৩৫ আয়াতে ইবরাহীম (আঃ) রবের কাছে চান, এ নগরীকে নিরাপদ করো, আর আমাকে ও আমার ছেলেদের মূর্তিপূজা থেকে দূরে রাখো। ১৪:৩৬ আয়াতে বলেন, এই মূর্তিগুলো বহু মানুষকে পথভ্রষ্ট করেছে। আমাদের আয়াতের পরে আসে ১৪:৩৮: হে আমাদের রব, আমরা যা গোপন করি আর যা প্রকাশ করি, সবই তুমি জানো। তারপর ১৪:৩৯, বার্ধক্যে ইসমাঈল ও ইসহাককে দান করার জন্য আল্লাহর প্রশংসা। সারিটা শেষ হয় ১৪:৪০ ও ১৪:৪১ আয়াতে, নামায, কবুল আর মাগফিরাতের প্রার্থনা দিয়ে।"
          },
          {
            "en": "The address shifts as the chain reaches this verse. The two verses before it open with rabbi, my Lord; this one opens with rabbana, our Lord, and repeats it before naming the purpose. The verse falls into two halves. First comes a report: I have settled some of my offspring in a valley without crops, beside Your sacred House. Then come the purpose and the requests: that they establish prayer, that hearts incline towards them, that fruit be provided, and that they give thanks.",
            "bn": "এ আয়াতে এসে সম্বোধন বদলে যায়। আগের দুই আয়াত শুরু হয়েছে রাব্বি দিয়ে, অর্থাৎ হে আমার রব। এটি শুরু হয় রাব্বানা দিয়ে, হে আমাদের রব। আর উদ্দেশ্যের কথা বলার আগে শব্দটি আবার আসে। আয়াতের দুটি ভাগ। প্রথম ভাগে একটা খবর: তোমার সম্মানিত ঘরের পাশে, শস্যহীন এক উপত্যকায়, আমি আমার বংশের একাংশকে বসিয়ে দিয়েছি। দ্বিতীয় ভাগে উদ্দেশ্য আর চাওয়া: তারা যেন নামায কায়েম করে, অন্তরগুলো যেন তাদের দিকে ঝোঁকে, ফলমূলের রিযিক যেন আসে, আর তারা যেন শুকরিয়া আদায় করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Has Allah Ordered This?",
          "bn": "এ কি আল্লাহর আদেশ?"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari 3364 preserves a long narration from Ibn 'Abbas (RA) about the mother of Isma'il, and al-Qurtubi and al-Baghawi both quote it under this verse. In it Ibrahim (AS) brings her and her nursing son to a place near the House, under a tree above the spot of Zamzam, when nobody lived in Makkah and there was no water. He leaves them a bag of dates and a skin of water and sets off. She follows him, asking again and again where he is going and why he leaves them, and he does not look back.",
            "bn": "সহীহ বুখারীর ৩৩৬৪ নম্বরে ইবন আব্বাস (রাঃ)-এর একটি দীর্ঘ বর্ণনা আছে, ইসমাঈলের মাকে নিয়ে। কুরতুবী ও বাগাভী দুজনেই এ আয়াতের আলোচনায় বর্ণনাটি উদ্ধৃত করেন। সেখানে ইবরাহীম (আঃ) তাঁকে আর তাঁর দুধের শিশুকে নিয়ে আসেন ঘরের কাছে, যমযমের জায়গার উপরে একটা গাছের নিচে। তখন মক্কায় কেউ থাকত না, পানিও ছিল না। এক থলে খেজুর আর এক মশক পানি রেখে তিনি রওনা দেন। মা পেছন পেছন যান, বারবার জিজ্ঞেস করেন, কোথায় যাচ্ছেন, কেন আমাদের রেখে যাচ্ছেন। তিনি ফিরেও তাকান না।"
          },
          {
            "en": "Then, in al-Bukhari's wording: \"Then she asked him, 'Has Allah ordered you to do so?' He said, 'Yes.' She said, 'Then He will not neglect us,' and returned while Abraham proceeded onwards, and on reaching the Thaniya where they could not see him, he faced the Ka'ba, and raising both hands, invoked Allah saying the following prayers,\" and the narration gives this verse, to its last word. This part is Ibn 'Abbas's own telling; at other points in the same long narration he quotes the Prophet ﷺ directly.",
            "bn": "এরপর বুখারীর ভাষায়: \"তখন তিনি তাঁকে জিজ্ঞেস করলেন, 'আল্লাহ কি আপনাকে এ আদেশ দিয়েছেন?' তিনি বললেন, 'হ্যাঁ।' তিনি বললেন, 'তাহলে তিনি আমাদের বিনষ্ট হতে দেবেন না।' এই বলে তিনি ফিরে গেলেন। ইবরাহীম সামনে এগিয়ে চললেন। সানিয়্যায় পৌঁছে, যেখান থেকে তারা তাঁকে আর দেখতে পাচ্ছিল না, তিনি কাবার দিকে মুখ ফেরালেন, দুই হাত তুললেন এবং এই দোয়াগুলো করলেন।\" তারপর বর্ণনায় এ আয়াতটি শেষ শব্দ পর্যন্ত এসেছে। এ অংশটুকু ইবন আব্বাস (রাঃ)-এর নিজের বর্ণনা। একই দীর্ঘ বর্ণনার অন্য কয়েক জায়গায় তিনি সরাসরি নবী ﷺ-এর কথা উদ্ধৃত করেন।"
          },
          {
            "en": "At-Tabari records the account by other routes. In one, she asks, to what are you leaving us, to food, to drink, and he makes no reply until she asks whether Allah commanded it; he then stands on the pass of Kada', faces the valley and prays this verse. In another, from Sa'id ibn Jubayr from Ibn 'Abbas, when Ibrahim turned away he said our Lord, You know what we conceal, meaning the grief. The same report ends by noting that between this verse and the praise of 14:39 lay a number of years that 'Ata did not remember.",
            "bn": "তাবারী ঘটনাটি আরও কয়েকটি সূত্রে বর্ণনা করেন। একটি বর্ণনায় মা জিজ্ঞেস করেন, কার ভরসায় আমাদের রেখে যাচ্ছেন? খাবারের ভরসায়? পানির ভরসায়? তিনি কোনো উত্তর দেন না, যতক্ষণ না মা জানতে চান এ আল্লাহর আদেশ কি না। এরপর তিনি কাদা গিরিপথে উঠে উপত্যকার দিকে মুখ করে এ আয়াতের দোয়া করেন। আরেক বর্ণনায়, সাঈদ ইবন জুবাইর থেকে ইবন আব্বাস (রাঃ) সূত্রে, ইবরাহীম (আঃ) পিঠ ফিরিয়ে বলেছিলেন: হে আমাদের রব, আমরা যা গোপন করি তুমি জানো। গোপন জিনিসটা হলো মনের দুঃখ। সেই বর্ণনার শেষে আছে, এ আয়াত আর ১৪:৩৯ আয়াতের প্রশংসার মাঝে কয়েক বছরের ব্যবধান ছিল, যার সংখ্যা আতা মনে রাখতে পারেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Not Yet Raised",
          "bn": "যে ঘর তখনো ওঠেনি"
        },
        "p": [
          {
            "en": "At-Tabari raises a difficulty himself. How could Ibrahim (AS) say beside Your sacred House, when the reports he has just cited say that he built the House some while later? He points to answers he gave under al-Baqarah. One is that it means the House as it stood before Allah raised it from the earth in the days of the Flood. Another is that it means sacred against any violation of Allah's sanctities there. Al-Qurtubi reads the phrase as showing that the House was ancient, standing, as is reported, before the Flood.",
            "bn": "প্রশ্নটা তাবারী নিজেই তোলেন। তিনি এইমাত্র যেসব বর্ণনা এনেছেন, সেগুলো বলছে ঘরটি ইবরাহীম (আঃ) বানিয়েছিলেন এর বেশ কিছুকাল পরে। তাহলে তিনি কীভাবে বললেন, তোমার সম্মানিত ঘরের পাশে? উত্তরের জন্য তাবারী সূরা বাকারায় দেওয়া তাঁর আলোচনার দিকে ইঙ্গিত করেন। একটি মত: এখানে সেই ঘরের কথা, যা প্লাবনের সময় আল্লাহ জমিন থেকে তুলে নেওয়ার আগে দাঁড়িয়ে ছিল। আরেক মত: আল্লাহর নিষেধগুলো সেখানে লঙ্ঘন করা যাবে না, সেই অর্থে ঘরটি সম্মানিত। কুরতুবীর মতে কথাটি দেখায়, ঘরটি প্রাচীন, বর্ণনা অনুযায়ী প্লাবনের আগেও ছিল।"
          },
          {
            "en": "The word al-muharram is itself read in several ways. Al-Baghawi: He called it sacred because what is forbidden near it is not forbidden elsewhere. Al-Qurtubi: He ascribes the House to Himself because no one else owns it, and calls it sacred because things permitted elsewhere are forbidden in it. He adds, under it is said, that it is forbidden to tyrants and protected from having its sanctity violated, a view he gives from Qatada and others. At-Tabari: the House You made forbidden to all Your creation to treat as lawful.",
            "bn": "আল-মুহাররাম শব্দটিরও একাধিক ব্যাখ্যা আছে। বাগাভী বলেন, একে হারাম বা সম্মানিত বলা হয়েছে, কারণ অন্য জায়গায় যা নিষিদ্ধ নয়, এর কাছে তা নিষিদ্ধ। কুরতুবী বলেন, আল্লাহ ঘরটিকে নিজের দিকে সম্বন্ধ করেছেন, কারণ তিনি ছাড়া এর মালিক কেউ নয়। আর একে সম্মানিত বলেছেন, কারণ অন্যত্র যা বৈধ, এখানে তা নিষিদ্ধ। 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি মত আনেন, কাতাদা ও অন্যদের থেকে: ঘরটি জালিমদের নাগালের বাইরে, এর মর্যাদা লঙ্ঘন থেকে সুরক্ষিত। তাবারীর ভাষায়: সেই ঘর, যাকে তুমি তোমার সমগ্র সৃষ্টির জন্য হালাল গণ্য করা নিষিদ্ধ করেছ।"
          },
          {
            "en": "Ibn Kathir reads the timing differently. His comment, as fetched for this verse, opens in mid-argument: this shows, he says, that it is a second supplication, after the first he made when he turned away from Hajar and her son. That first came before the House was built and this after it, made as emphasis and longing towards Allah, and that is why he says beside Your sacred House. The narration in al-Bukhari places the words of this verse at the pass, as he walked away. The two accounts are left here as they stand.",
            "bn": "সময়ের প্রশ্নে ইবন কাসীরের পাঠ আলাদা। এ আয়াতের জন্য তাঁর যে মন্তব্য পাওয়া গেছে, তা শুরু হয়েছে যুক্তির মাঝখান থেকে। তিনি বলেন, এ থেকে বোঝা যায় এটা দ্বিতীয় দোয়া। প্রথম দোয়াটি তিনি করেছিলেন হাজার ও তাঁর ছেলের কাছ থেকে ফিরে যাওয়ার সময়, ঘর নির্মাণের আগে। আর এটি নির্মাণের পরে, আল্লাহর কাছে জোর দিয়ে ও আকুল হয়ে চাওয়া। এ কারণেই তিনি বলেছেন, তোমার সম্মানিত ঘরের পাশে। অন্যদিকে বুখারীর বর্ণনা এ আয়াতের কথাগুলোকে রাখে সেই গিরিপথে, চলে যাওয়ার মুহূর্তে। দুটি বিবরণ এখানে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Isma'il Here, Ishaq Elsewhere",
          "bn": "ইসমাঈল এখানে, ইসহাক অন্যত্র"
        },
        "p": [
          {
            "en": "Min dhurriyyati: of my offspring. Al-Baghawi says the min was brought in to mark a part, the sense being: I have settled a child of my offspring. Al-Qurtubi agrees that it marks a part, meaning Isma'il and his mother, since Ishaq was in Syria, and then records a second view, that the min is merely connective, meaning my offspring. As-Sa'di keeps the first reading: not all my offspring, for Ishaq was in Syria and so were his other sons; only Isma'il and his descendants were settled in Makkah.",
            "bn": "মিন যুররিয়্যাতী: আমার বংশধরদের মধ্য থেকে। বাগাভী বলেন, এখানে মিন এসেছে অংশ বোঝাতে। অর্থাৎ আমি আমার বংশের একটি সন্তানকে বসিয়ে দিয়েছি। কুরতুবীও বলেন মিন অংশবাচক, উদ্দেশ্য ইসমাঈল ও তাঁর মা, কারণ ইসহাক তখন শামে। তারপর তিনি দ্বিতীয় একটি মত উল্লেখ করেন: মিন এখানে কেবল সংযোগের অব্যয়, তাহলে অর্থ দাঁড়ায় গোটা বংশধর। সা'দী প্রথম পাঠটিই রাখেন। সব বংশধর নয়, কারণ ইসহাক শামে ছিলেন, তাঁর অন্য ছেলেরাও সেখানে। মক্কায় বসতি পেয়েছিলেন কেবল ইসমাঈল (আঃ) ও তাঁর বংশধরেরা।"
          },
          {
            "en": "The valley is Makkah, al-Baghawi says, a valley between two mountains, and at-Tabari reports from Qatada that Makkah had no crops in those days. Two commentaries then read the wording in opposite directions. At-Tabari draws from it that there was no water there at the time, since a place with water would not have been described as without crops. Ma'arif al-Qur'an, citing al-Bahr al-Muhit, reads the choice of words as deliberate: he said without crops, not without water, because the command had made him certain that Allah would not let them perish. So he asked for fruit.",
            "bn": "বাগাভী বলেন, উপত্যকাটি মক্কা, দুই পাহাড়ের মাঝখানের এক উপত্যকা। তাবারী কাতাদা থেকে বর্ণনা করেন, সে সময় মক্কায় কোনো ফসল ছিল না। এরপর দুই তাফসীর একই শব্দকে দুই উল্টো দিকে পড়ে। তাবারীর সিদ্ধান্ত, তখন সেখানে পানিও ছিল না, কারণ যেখানে পানি আছে তাকে শস্যহীন উপত্যকা বলা হতো না। মাআরিফুল কুরআন আল-বাহরুল মুহীতের বরাতে শব্দ বাছাইকে ইচ্ছাকৃত মনে করে। তিনি পানিহীন না বলে শস্যহীন বলেছেন, কারণ আদেশ থেকেই তিনি নিশ্চিত হয়ে গিয়েছিলেন যে আল্লাহ তাদের ধ্বংস হতে দেবেন না। তাই তিনি চেয়েছেন ফলমূল।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Named Before Provision",
          "bn": "রিযিকের আগে নামায"
        },
        "p": [
          {
            "en": "Rabbana li-yuqimu as-salah: our Lord, that they may establish prayer. At-Tabari paraphrases: I did that, our Lord, so that the prayers You made binding on them be performed at Your sacred House. Ibn Kathir reports Ibn Jarir as tying the clause to al-muharram: You made it sacred only so that its people could establish prayer there. Al-Qurtubi says the lam is most plainly a lam of purpose, attached to I have settled, and may also be a lam of command, as if he longed for Allah to grant them success in establishing prayer.",
            "bn": "রাব্বানা লিইউকীমুস সালাহ: হে আমাদের রব, যাতে তারা নামায কায়েম করে। তাবারী অর্থ খুলে বলেন: হে আমাদের রব, আমি এটা করেছি, যাতে তুমি তাদের উপর যে নামায ফরয করেছ, তা তোমার সম্মানিত ঘরে আদায় হয়। ইবন কাসীর ইবন জারীরের মত উল্লেখ করেন এভাবে: বাক্যাংশটি আল-মুহাররাম শব্দের সঙ্গে যুক্ত। অর্থাৎ তুমি ঘরটিকে সম্মানিত করেছ, যাতে এর বাসিন্দারা সেখানে নামায কায়েম করতে পারে। কুরতুবী বলেন, এখানকার লাম সবচেয়ে স্পষ্টভাবে উদ্দেশ্যবাচক, যুক্ত আছে 'আমি বসিয়েছি' ক্রিয়ার সঙ্গে। আবার এটি আদেশবাচক লামও হতে পারে, যেন তিনি আল্লাহর কাছে মিনতি করছেন, তিনি যেন তাদের নামায কায়েমের তাওফীক দেন।"
          },
          {
            "en": "Why prayer, out of the whole religion? Al-Qurtubi says he singled it out for its excellence and its place in the religion. As-Sa'di calls it among the most particular and best acts of worship, so that whoever establishes it has established his religion. Ma'arif al-Qur'an notes that this was the first thing he asked after naming the helplessness of the mother and her child, and draws the lesson: there is no greater care for children's good than that they keep their prayer.",
            "bn": "গোটা দ্বীনের মধ্য থেকে নামাযই কেন? কুরতুবী বলেন, নামাযের মর্যাদা আর দ্বীনে এর অবস্থানের কারণেই তিনি একে আলাদা করে উল্লেখ করেছেন। সা'দীর মতে নামায সবচেয়ে বিশেষ ও শ্রেষ্ঠ ইবাদতগুলোর একটি। যে নামায কায়েম করল, সে তার দ্বীনকেই কায়েম করল। মাআরিফুল কুরআন লক্ষ করে, মা ও শিশুর অসহায় অবস্থার কথা বলার পর এটিই ছিল তাঁর প্রথম চাওয়া। সেখান থেকে শিক্ষা টানে: সন্তানের কল্যাণের জন্য এর চেয়ে বড় চিন্তা আর নেই যে তারা নামায ধরে রাখুক।"
          },
          {
            "en": "Al-Qurtubi also draws from the clause that prayer in Makkah is better than prayer elsewhere, and then records a disagreement over Makkah and Madinah. He names ash-Shafi'i, 'Ata and the scholars of Makkah and Kufa among those who give Makkah and its mosque the preference, while the well-known position of Malik and the people of Madinah prefers Madinah, and the scholars of Basra and Baghdad were divided.",
            "bn": "কুরতুবী এ বাক্যাংশ থেকে আরও বের করেন, মক্কায় নামায অন্য জায়গার নামাযের চেয়ে উত্তম। তারপর মক্কা না মদীনা, এ নিয়ে মতভেদের কথা লেখেন। যাঁরা মক্কা ও তার মসজিদকে অগ্রাধিকার দেন, তাঁদের মধ্যে তিনি নাম করেন শাফিঈ, আতা এবং মক্কা ও কূফার আলিমদের। অন্যদিকে মালিক ও মদীনাবাসীর প্রসিদ্ধ মত মদীনাকে অগ্রাধিকার দেয়। বসরা ও বাগদাদের আলিমরা এ প্রশ্নে বিভক্ত ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts That Lean Towards Them",
          "bn": "যে অন্তর তাদের দিকে ঝোঁকে"
        },
        "p": [
          {
            "en": "Af'ida is the plural of fu'ad, the heart, as al-Qurtubi and al-Baghawi both say, and al-Qurtubi also records a view that it is the plural of wafd, a delegation. Tahwi ilayhim means to incline towards them. Al-Qurtubi ties the verb to a she-camel that runs so hard she seems to be dropping down a well, and al-Baghawi glosses it as to long and yearn for them.",
            "bn": "আফইদা শব্দটি ফুআদের বহুবচন, অর্থ অন্তর। কুরতুবী ও বাগাভী দুজনেই এ কথা বলেন। কুরতুবী আরেকটি মতও আনেন: শব্দটি ওয়াফদের বহুবচন, অর্থাৎ প্রতিনিধিদল। তাহবী ইলাইহিম মানে তাদের দিকে ঝুঁকে পড়া। কুরতুবী ক্রিয়াটিকে মিলিয়ে দেখান সেই উটনীর সঙ্গে, যে এত জোরে ছোটে যেন কুয়ার ভেতর নেমে পড়ছে। বাগাভীর ব্যাখ্যা: তাদের জন্য ব্যাকুল হওয়া, তাদের টানে আকুল হওয়া।"
          },
          {
            "en": "Then the small word min: hearts from among the people, not the hearts of the people. At-Tabari records Mujahid: had it been the hearts of the people, Persia and Rome would have crowded upon it. From Sa'id ibn Jubayr: the Jews, the Christians and the Magians would have made pilgrimage, but he said from among the people, so they are the Muslims. From Ibn 'Abbas (RA), by way of Sa'id: the Jews, the Christians and all people would have made pilgrimage to it. Ibn Kathir gathers the three names and concludes that it was thus reserved for the Muslims.",
            "bn": "এরপর ছোট্ট শব্দ মিন: মানুষের মধ্য থেকে কিছু অন্তর, সব মানুষের অন্তর নয়। তাবারী মুজাহিদের কথা বর্ণনা করেন: যদি বলা হতো মানুষের অন্তরগুলো, তবে পারস্য আর রোম সেখানে ভিড় করে ফেলত। সাঈদ ইবন জুবাইর থেকে: ইহুদি, খ্রিস্টান আর অগ্নিপূজকেরাও হজ্জ করতে আসত, কিন্তু তিনি বলেছেন মানুষের মধ্য থেকে, তাই এরা মুসলিমরা। ইবন আব্বাস (রাঃ) থেকে, সাঈদের সূত্রে: ইহুদি, খ্রিস্টান এবং সব মানুষ এর হজ্জ করত। ইবন কাসীর তিনজনের নাম একসঙ্গে এনে সিদ্ধান্ত টানেন, এভাবে এটি মুসলিমদের জন্য নির্দিষ্ট হয়ে গেল।"
          },
          {
            "en": "What the hearts incline to is read in two ways. At-Tabari's own reading is a prayer that they be granted pilgrimage to His House, and he records 'Ikrima, 'Ata and Tawus answering in a word: the Hajj. He then gives a second reading from Ibn 'Abbas, that some people would love to live in Makkah, and al-Qurtubi reports that too. As-Sa'di sees the answer in the Hajj that Allah made obligatory, and in a secret placed in the House that draws hearts: the more often a servant returns to it, the greater his longing grows.",
            "bn": "অন্তরগুলো কীসের দিকে ঝুঁকবে, এর দুই রকম ব্যাখ্যা আছে। তাবারীর নিজের পাঠে এটা এক দোয়া, আল্লাহ যেন তাদের তাঁর ঘরের হজ্জ নসিব করেন। তিনি ইকরিমা, আতা ও তাউসের উত্তরও আনেন, এক শব্দে: হজ্জ। এরপর ইবন আব্বাস (রাঃ) থেকে দ্বিতীয় একটি পাঠ দেন: কিছু মানুষ যেন মক্কায় বসবাস করতে ভালোবাসে। কুরতুবীও এটি বর্ণনা করেন। সা'দী দোয়ার জবাব দেখেন আল্লাহর ফরয করা হজ্জে, আর ঘরের ভেতর রাখা এক রহস্যে, যা অন্তরকে টানে। বান্দা যত বেশি সেখানে ফিরে যায়, তার আকুলতা তত বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit From Beyond the Valley",
          "bn": "উপত্যকার বাইরে থেকে ফল"
        },
        "p": [
          {
            "en": "Wa-rzuqhum min ath-thamarat: and provide them with fruits. At-Tabari: fruits of plants and trees, as You provide the people of the countryside and the villages that have water and rivers, though You settled them in a valley without crops or water; and Allah did provide them. Ibn Kathir adds a purpose, that it be a help to them in obeying You, and sees the answer in 28:57, a secure sanctuary to which the fruits of all things are brought. Makkah has no fruit-bearing tree, he notes, yet the fruits of the lands around it are carried there.",
            "bn": "ওয়ারযুকহুম মিনাস সামারাত: আর তাদের ফলমূলের রিযিক দাও। তাবারীর ব্যাখ্যা: গাছপালা আর শস্যের ফল, যেমন তুমি পানি ও নদীর দেশের গ্রাম-জনপদের মানুষকে দিয়ে থাকো। যদিও তুমি তাদের রেখেছ এমন উপত্যকায়, যেখানে ফসল নেই, পানিও নেই। আর আল্লাহ তাদের সে রিযিক দিয়েছেন। ইবন কাসীর এর উদ্দেশ্য যোগ করেন: যাতে তা তোমার আনুগত্যে তাদের সহায় হয়। দোয়া কবুলের প্রমাণ তিনি দেখেন ২৮:৫৭ আয়াতে, সেই নিরাপদ হারাম, যেখানে সব কিছুর ফল আনা হয়। তিনি লক্ষ করেন, মক্কায় ফল দেওয়া একটা গাছও নেই, তবু আশপাশের সব ফল সেখানে পৌঁছে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an points out that thamara can also mean any produce or outcome, and that 28:57 says the fruits of every thing, not of every tree. In the same long narration in al-Bukhari, on a later visit, Ibrahim (AS) prays that their meat and water be blessed, and the Prophet ﷺ said: \"At that time they did not have grain, and if they had grain, he would have also invoked Allah to bless it.\" The request then ends not on fruit but on thanks: la'allahum yashkurun, that they may thank You for what You provide them, at-Tabari says.",
            "bn": "মাআরিফুল কুরআন মনে করিয়ে দেয়, সামারা শব্দের অর্থ যে কোনো উৎপন্ন জিনিস বা ফলাফলও হতে পারে। আর ২৮:৫৭ আয়াতে বলা হয়েছে সব জিনিসের ফল, সব গাছের ফল নয়। বুখারীর সেই দীর্ঘ বর্ণনাতেই আছে, পরে এক সফরে এসে ইবরাহীম (আঃ) তাদের গোশত আর পানিতে বরকতের দোয়া করেন। নবী ﷺ বলেছেন: \"তখন তাদের কাছে শস্য ছিল না। শস্য থাকলে তিনি তাতেও বরকতের দোয়া করতেন।\" তবে চাওয়াটা শেষ হয় ফলে নয়, শুকরিয়ায়: লাআল্লাহুম ইয়াশকুরূন। তাবারীর ভাষায়, যাতে তুমি যা দিয়েছ তার জন্য তারা তোমার শুকরিয়া আদায় করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Trust Is Not Abandonment",
          "bn": "ভরসা মানে ফেলে যাওয়া নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a warning. No one may take this verse as grounds for leaving his child and family in a barren land, relying on Allah and imitating Ibrahim (AS), as some extremists have claimed about the reality of trust. Ibrahim did it by Allah's command, as the narration shows: Has Allah ordered you? Yes. The verse describes a prophet carrying out a specific command, and it licenses no one to abandon those who depend on him.",
            "bn": "কুরতুবী এখানে একটা সতর্কবার্তা দেন। আল্লাহর উপর ভরসার নামে আর ইবরাহীম (আঃ)-এর অনুসরণের দোহাই দিয়ে কেউ নিজের সন্তান ও পরিবারকে কোনো জনশূন্য বিরান জায়গায় ফেলে রেখে যেতে পারবে না, যেমনটা তাওয়াক্কুলের প্রকৃত রূপ নিয়ে কিছু বাড়াবাড়িকারী দাবি করেছে। ইবরাহীম (আঃ) এ কাজ করেছিলেন আল্লাহর আদেশে, বর্ণনাতেই তা স্পষ্ট: আল্লাহ কি আপনাকে এ আদেশ দিয়েছেন? হ্যাঁ। আয়াতটি একজন নবীর একটি নির্দিষ্ট আদেশ পালনের বর্ণনা দেয়। যারা কারও উপর নির্ভরশীল, তাদের ফেলে যাওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          },
          {
            "en": "Ma'arif al-Qur'an sees two things held together here: he obeyed at once, without pausing even to comfort her, and he did not neglect their right, praying for them as soon as they were out of sight. Al-Baqarah carries related prayers, 2:126 for security and fruits and 2:127 to 2:129 as the House was raised. Here the order stands plain: prayer, then hearts, then provision, then gratitude.",
            "bn": "মাআরিফুল কুরআন এখানে দুটি জিনিস একসঙ্গে দেখে। তিনি সঙ্গে সঙ্গে আদেশ পালন করেছেন, স্ত্রীকে দুটো সান্ত্বনার কথা বলার জন্যও থামেননি। আবার তাদের হকও ভোলেননি। চোখের আড়াল হতেই তাদের জন্য দোয়া করেছেন। সূরা বাকারায় এর সঙ্গে সম্পর্কিত দোয়া আছে: ২:১২৬ আয়াতে নিরাপত্তা ও ফলের জন্য, আর ২:১২৭ থেকে ২:১২৯ আয়াতে ঘর নির্মাণের সময়। এখানে ক্রমটা স্পষ্ট: আগে নামায, তারপর অন্তর, তারপর রিযিক, শেষে শুকরিয়া।"
          }
        ]
      }
    ]
  },
  "14:38": {
    "sections": [
      {
        "h": {
          "en": "A Prayer That Stops Asking",
          "bn": "চাওয়া থামিয়ে একটি কথা"
        },
        "p": [
          {
            "en": "Rabbana innaka ta'lamu ma nukhfi wa ma nu'lin: our Lord, You know what we conceal and what we declare. In the verse before, Ibrahim (AS) made his requests: that hearts lean towards the family he had settled in the valley, and that they be provided with fruits. That story is told in the reflection on 14:37. In the verse after, he praises Allah for the sons given to him in old age. Between the asking and the praise stands this sentence, which begins with the same call, our Lord, and then makes no request in so many words.",
            "bn": "রাব্বানা ইন্নাকা তা'লামু মা নুখফী ওয়া মা নু'লিন: হে আমাদের রব, আমরা যা গোপন করি আর যা প্রকাশ করি, সবই তুমি জানো। আগের আয়াতে ইবরাহীম (আঃ) চেয়েছিলেন, উপত্যকায় বসিয়ে আসা পরিবারের দিকে যেন মানুষের অন্তর ঝোঁকে, আর তারা যেন ফলের রিযিক পায়। সেই কাহিনি ১৪:৩৭ আয়াতের আলোচনায় আছে। পরের আয়াতে তিনি বার্ধক্যে পাওয়া সন্তানদের জন্য আল্লাহর প্রশংসা করেন। চাওয়া আর প্রশংসার মাঝখানে এই বাক্য। শুরুটা একই ডাক দিয়ে, হে আমাদের রব। কিন্তু মুখ ফুটে এখানে কিছু চাওয়া হয়নি।"
          },
          {
            "en": "What he says instead is something about his Lord. First comes a pair, the concealed and the declared. Then comes a sentence with no edge to it: wa ma yakhfa 'ala Allahi min shay'in fi al-ardi wa la fi as-sama', and nothing is hidden from Allah on the earth or in the heaven. The commentaries read here are brief on the verse, yet they leave two questions open. What did Ibrahim have in mind when he spoke of things concealed? And who speaks the closing sentence, Ibrahim or Allah? None of them attaches a hadith of the Prophet ﷺ to it.",
            "bn": "চাওয়ার বদলে তিনি তাঁর রব সম্পর্কে একটি কথা বলেন। প্রথমে আসে এক জোড়া: যা গোপন, আর যা প্রকাশ্য। তারপর এমন এক বাক্য, যার কোনো সীমানা নেই: ওয়া মা ইয়াখফা আলাল্লাহি মিন শাইইন ফিল আরদি ওয়া লা ফিস সামা, যমীনে বা আসমানে কোনো কিছুই আল্লাহর কাছে গোপন নয়। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো এ আয়াতে সংক্ষিপ্ত। তবু দুটি প্রশ্ন তারা খোলা রাখে। গোপন বিষয় বলতে ইবরাহীম (আঃ)-এর মনে কী ছিল? আর শেষ বাক্যটি কার, ইবরাহীমের, নাকি আল্লাহর? কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah as Witness to His Aim",
          "bn": "নিয়তের সাক্ষী আল্লাহ"
        },
        "p": [
          {
            "en": "At-Tabari hears testimony in the verse. It is, he says, Allah's report of how His Friend Ibrahim called on Him to witness what he had intended by his supplication, and he names the supplication he means, that of 14:35: make this city secure and keep me and my sons from worshipping idols. By it Ibrahim sought only that Allah be pleased with him, in his love that his children be people of obedience to Allah, and that they worship Him as sincerely as he did. The words had been spoken already. Here he points to what stood behind them.",
            "bn": "তাবারী এ আয়াতে সাক্ষ্যের সুর শোনেন। তাঁর কথায়, আল্লাহ এখানে জানাচ্ছেন, তাঁর খলীল ইবরাহীম নিজের দোয়ার নিয়তের উপর তাঁকেই সাক্ষী মেনেছিলেন। কোন দোয়া, তা-ও তাবারী বলে দেন: ১৪:৩৫ আয়াতের দোয়া, এ নগরীকে নিরাপদ করো, আর আমাকে ও আমার ছেলেদের মূর্তিপূজা থেকে দূরে রাখো। সে দোয়ায় ইবরাহীম (আঃ) চেয়েছিলেন শুধু আল্লাহর সন্তুষ্টি। তাঁর ভালোবাসা ছিল এই যে, সন্তানেরা আল্লাহর অনুগত হোক, আর তাঁর নিজের মতোই খাঁটি মনে আল্লাহর ইবাদত করুক। কথাগুলো আগেই বলা হয়ে গেছে। এখানে তিনি দেখিয়ে দিচ্ছেন, কথার পেছনে কী ছিল।"
          },
          {
            "en": "Ibn Kathir takes his comment on this verse from Ibn Jarir, who is at-Tabari, and gives it in Ibrahim's own voice: You know my purpose in my supplication, and what I wanted by praying for the people of this city; it is only to seek Your pleasure and to be sincere to You. The two wordings name different people, the children in one and the townspeople in the other, but the purpose is the same. On this reading a prayer for other people's safety and faith was, at its root, an act of devotion to Allah, and he asks Allah alone to vouch for that.",
            "bn": "ইবন কাসীর এ আয়াতের ব্যাখ্যা নেন ইবন জারীর থেকে, অর্থাৎ তাবারী থেকেই। কথাটা তিনি সাজান ইবরাহীম (আঃ)-এর নিজের জবানিতে: আমার দোয়ার উদ্দেশ্য তুমি জানো, এ নগরীর মানুষের জন্য দোয়া করে আমি কী চেয়েছি তা-ও জানো; তা কেবল তোমার সন্তুষ্টি চাওয়া আর তোমার প্রতি একনিষ্ঠ থাকা। দুই ভাষ্যে মানুষ আলাদা, একটিতে সন্তানেরা, অন্যটিতে নগরবাসী। উদ্দেশ্য কিন্তু একই। এই পাঠে অন্যের নিরাপত্তা আর ঈমানের জন্য করা দোয়াও গোড়ায় ছিল আল্লাহরই ইবাদত। আর সে কথার সাক্ষী হিসেবে তিনি ডাকেন একা আল্লাহকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart While the Tongue Asks",
          "bn": "মুখে দোয়া, মনে যা থাকে"
        },
        "p": [
          {
            "en": "At-Tabari then opens up each half of the pair. What we conceal is what our hearts hide at the moment we ask You for what we ask, and in our other states as well. What we declare is the supplication we say aloud, and the rest of our deeds besides. So the pair begins inside the prayer itself: one person asking has a voice that others can hear and a heart that they cannot. From there it spreads to everything else he does. The hidden half, on this reading, is no guilty secret. It is simply the part of a prayer that only Allah hears.",
            "bn": "এরপর তাবারী জোড়াটির দুই দিক খুলে দেখান। আমরা যা গোপন করি, তা হলো তোমার কাছে চাওয়ার মুহূর্তে আমাদের অন্তর যা লুকিয়ে রাখে, আর অন্য সব অবস্থাতেও যা রাখে। আমরা যা প্রকাশ করি, তা হলো শব্দ করে করা দোয়া, আর আমাদের বাকি সব আমল। তার মানে জোড়াটির শুরু দোয়ার ভেতরেই। একজন মানুষ চাইছে; তার কণ্ঠ অন্যেরা শুনতে পায়, অন্তর পায় না। সেখান থেকে কথাটি ছড়িয়ে যায় তার বাকি সব কাজে। এ পাঠে গোপন অংশটি কোনো অপরাধের কথা নয়। দোয়ার যে অংশ শুধু আল্লাহ শোনেন, এ হলো সেটুকু।"
          },
          {
            "en": "Others leave the pair as wide as the words are. Al-Baghawi's first gloss is two words long, of our affairs. Al-Qurtubi's first is that nothing of our states is hidden from You. Al-Muyassar has: You know all that we hide and all that we show. The same pair turns up elsewhere in the Qur'an with other listeners. At 2:77 it rebukes people who said one thing in company and another in private, and the reflection there follows that use. Here a prophet says it to his Lord in the plural, we, counting himself in, and he says it willingly.",
            "bn": "অন্যরা জোড়াটিকে শব্দের মতোই খোলা রাখেন। বাগাভীর প্রথম ব্যাখ্যা মাত্র দুই শব্দের: আমাদের বিষয়গুলোর মধ্যে। কুরতুবীর প্রথম ব্যাখ্যা, আমাদের কোনো অবস্থাই তোমার কাছে গোপন নয়। মুয়াসসারে আছে: আমরা যা কিছু লুকাই আর যা কিছু দেখাই, সবই তুমি জানো। কুরআনের অন্য জায়গায় একই জোড়া এসেছে অন্য শ্রোতাদের সামনে। ২:৭৭ আয়াতে তা এমন লোকদের তিরস্কার, যারা সবার সামনে এক কথা বলত আর আড়ালে আরেক কথা; সেখানকার আলোচনায় তার বিবরণ আছে। এখানে একজন নবী কথাটি বলছেন তাঁর রবকে, 'আমরা' বলে নিজেকেও তার মধ্যে রেখে, আর বলছেন নিজে থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Feeling for the Two Left Behind",
          "bn": "রেখে আসা দুজনের জন্য টান"
        },
        "p": [
          {
            "en": "A second reading gives the hidden thing a face. Al-Qurtubi and al-Baghawi both report from Ibn 'Abbas (RA) and Muqatil that it was wajd, what Ibrahim (AS) felt in his heart over Isma'il and his mother, when he had settled them in a valley without crops. In al-Qurtubi's wording the feeling fills both halves of the pair: You know all that I conceal and all that I declare of it. So some of it showed and some of it did not, and he counts neither part as unknown to Allah. Al-Baghawi gives the same gloss in fewer words.",
            "bn": "দ্বিতীয় একটি পাঠ গোপন বিষয়টিকে একটা চেহারা দেয়। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) ও মুকাতিল থেকে বর্ণনা করেন, তা ছিল ওয়াজদ, অর্থাৎ ইসমাঈল ও তাঁর মায়ের জন্য ইবরাহীম (আঃ)-এর মনের ভেতরের টান, যখন তিনি তাঁদের শস্যহীন উপত্যকায় বসিয়ে এসেছিলেন। কুরতুবীর ভাষ্যে সেই অনুভূতি জোড়াটির দুই দিকেই আছে: এর যতটা আমি গোপন করি আর যতটা প্রকাশ করি, সবই তুমি জানো। তার মানে কিছুটা বাইরে ধরা পড়েছিল, কিছুটা পড়েনি। কোনোটাই যে আল্লাহর অজানা নয়, তিনি সেটাই বলছেন। বাগাভী একই ব্যাখ্যা দেন আরও কম কথায়।"
          },
          {
            "en": "At-Tabari records something close to this, though under the previous verse and not here. It is a report from Sa'id ibn Jubayr from Ibn 'Abbas (RA), given with its chain and without a grading, and it explains what was concealed as grief. The reflection on 14:37 tells it. On 14:38 itself at-Tabari speaks only of the intention behind the prayer. None of the commentaries read here sets the two readings against each other, so this question stays open.",
            "bn": "এর কাছাকাছি একটি কথা তাবারী এনেছেন, তবে এখানে নয়, আগের আয়াতের আলোচনায়। সেটি সাঈদ ইবন জুবাইর থেকে ইবন আব্বাস (রাঃ) সূত্রে একটি বর্ণনা। তাবারী সনদসহ তা দিয়েছেন, কিন্তু মান সম্পর্কে কিছু বলেননি। বর্ণনাটির ব্যাখ্যায় গোপন বিষয়টি হলো মনের দুঃখ। ১৪:৩৭ আয়াতের আলোচনায় তা বলা হয়েছে। আর ১৪:৩৮ আয়াতে এসে তাবারী শুধু দোয়ার পেছনের নিয়তের কথাই বলেন। এখানে দেখা কোনো তাফসীর দুই পাঠের একটিকে অন্যটির বিপক্ষে দাঁড় করায়নি। তাই প্রশ্নটি খোলাই থাকে।"
          },
          {
            "en": "Nothing in these reports turns the feeling into a complaint. In the report under 14:37 Ibrahim had left them there at his Lord's command, and he had already turned to go when he said these words. What he does with the grief is to say that Allah knows it. On this reading, obeying Allah and feeling the cost of it were present in the same man at the same time.",
            "bn": "এসব বর্ণনায় এমন কিছু নেই, যা সেই অনুভূতিকে অভিযোগ বানায়। ১৪:৩৭ আয়াতের অধীনে আনা বর্ণনায় ইবরাহীম (আঃ) তাঁদের সেখানে রেখেছিলেন তাঁর রবের আদেশে, আর কথাগুলো বলেছিলেন ফিরে যাওয়ার পথ ধরে। দুঃখটা নিয়ে তিনি যা করেন তা হলো, আল্লাহ তা জানেন, এটুকু বলা। এ পাঠে আল্লাহর হুকুম মানা আর তার কষ্ট টের পাওয়া, দুটোই একই মানুষের মধ্যে একই সময়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Closes the Verse?",
          "bn": "শেষ বাক্যটি কার মুখের?"
        },
        "p": [
          {
            "en": "The second question is about the closing sentence, and nothing is hidden from Allah. The first half spoke to Him, You know; this half speaks about Him by name. Al-Qurtubi gives two views, each introduced only by it is said. These may still be Ibrahim's words. Or they may be Allah's: when Ibrahim said, our Lord, You know what we conceal and what we declare, Allah said, and nothing is hidden from Allah on the earth or in the heaven. Al-Qurtubi reports both and does not choose.",
            "bn": "দ্বিতীয় প্রশ্নটি শেষ বাক্য নিয়ে: আর কোনো কিছুই আল্লাহর কাছে গোপন নয়। প্রথম অংশে কথা বলা হচ্ছিল সরাসরি তাঁকে, তুমি জানো। এ অংশে তাঁর নাম নিয়ে তাঁর সম্পর্কে বলা হচ্ছে। কুরতুবী দুটি মত আনেন, দুটির আগেই শুধু 'বলা হয়'। এক মতে এগুলো তখনো ইবরাহীম (আঃ)-এর কথা। অন্য মতে কথাটি আল্লাহর: ইবরাহীম যখন বললেন, হে আমাদের রব, আমরা যা গোপন করি আর যা প্রকাশ করি তুমি জানো, তখন আল্লাহ বললেন, যমীনে বা আসমানে কোনো কিছুই আল্লাহর কাছে গোপন নয়। কুরতুবী দুটিই জানান, কোনোটি বেছে নেন না।"
          },
          {
            "en": "Al-Baghawi says where the majority stands. It is said, he writes, that this continues Ibrahim's speech, but most have said that Allah Himself says it. At-Tabari goes the other way without arguing the point: he keeps the whole sentence inside the prayer and turns it back into direct address, nothing is hidden from You, our Lord. Ibn Kathir, passing on his comment, keeps the same address. If Ibrahim is speaking, he moves from his own heart to the whole of creation. If Allah is speaking, a servant's trust is met at once with confirmation. The meaning stands either way, and the question is left open here.",
            "bn": "বাগাভী জানান, বেশির ভাগ কোন মতে। তিনি লেখেন, বলা হয় এটি ইবরাহীমের কথারই বাকি অংশ, তবে বেশির ভাগের মতে কথাটি আল্লাহ নিজে বলছেন। তাবারী কোনো তর্কে না গিয়ে অন্য দিকে যান। পুরো বাক্যটিকে তিনি দোয়ার ভেতরে রাখেন, আর আবার সরাসরি সম্বোধনে ফিরিয়ে আনেন: হে আমাদের রব, তোমার কাছে কিছুই গোপন নয়। তাঁর ব্যাখ্যা তুলে ধরতে গিয়ে ইবন কাসীরও সেই সম্বোধনই রাখেন। বক্তা ইবরাহীম (আঃ) হলে তিনি নিজের অন্তর থেকে পৌঁছে যাচ্ছেন গোটা সৃষ্টিতে। বক্তা আল্লাহ হলে বান্দার আস্থার জবাবে সঙ্গে সঙ্গেই সমর্থন আসছে। দুভাবেই অর্থ ঠিক থাকে, আর প্রশ্নটি এখানে খোলাই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Maker Is Not Kept Out",
          "bn": "যিনি গড়েছেন, তাঁর অজানা কী"
        },
        "p": [
          {
            "en": "Why can nothing be hidden from Him? At-Tabari gives the reason in the voice of the prayer: because all of it is open to You, plain and in full view, since You are the One who manages it and the One who created it, so how could it be hidden from You? A thing owes its existence to Allah and is kept in order by Him, and so it never had a side turned away from Him. The Qur'an puts a similar question at 67:14: does He who created not know?",
            "bn": "তাঁর কাছে কেন কিছুই গোপন থাকতে পারে না? তাবারী কারণটা বলেন দোয়ার ভাষাতেই: এর সবকিছুই তোমার সামনে খোলা, স্পষ্ট, প্রকাশ্য। কারণ তুমিই এর পরিচালক, তুমিই এর স্রষ্টা। তাহলে তা তোমার কাছে গোপন থাকে কী করে? প্রতিটি জিনিস আছে আল্লাহর সৃষ্টিতে, চলছে তাঁরই ব্যবস্থাপনায়। তাই তার এমন কোনো দিক কখনো ছিলই না, যা তাঁর আড়ালে। কাছাকাছি একটি প্রশ্ন কুরআন তুলেছে ৬৭:১৪ আয়াতে: যিনি সৃষ্টি করেছেন, তিনি কি জানেন না?"
          },
          {
            "en": "The reach of the sentence matches that reason. It says min shay', any thing at all, and names the earth and the heaven; al-Muyassar explains that nothing of all that exists, in either, is absent from Allah's knowledge. Nearly the same words stand at 3:5, just before the verse about being formed in the womb, and the reflection on 3:6 takes them up. Here they follow a father's prayer. A few lines later, at 14:42, the surah warns against thinking Allah unaware of what wrongdoers do. The knowledge that steadies one person is a warning to another.",
            "bn": "বাক্যটির বিস্তারও সেই কারণের সঙ্গে মেলে। এখানে আছে মিন শাই, অর্থাৎ যেকোনো কিছু, আর নাম নেওয়া হয়েছে যমীন ও আসমানের। মুয়াসসার বুঝিয়ে বলে, এ দুইয়ে যা কিছু আছে তার কোনোটিই আল্লাহর জ্ঞানের বাইরে নয়। প্রায় একই কথা আছে ৩:৫ আয়াতে, মায়ের গর্ভে আকৃতি দেওয়ার আয়াতের ঠিক আগে; ৩:৬ আয়াতের আলোচনায় তা এসেছে। এখানে কথাটি এসেছে একজন বাবার দোয়ার পরে। কয়েক আয়াত পরেই, ১৪:৪২ আয়াতে, সূরাটি সাবধান করে: জালিমরা যা করে, আল্লাহকে সে ব্যাপারে বেখবর ভেবো না। যে জ্ঞান একজনকে স্থির রাখে, আরেকজনের জন্য সেটাই সতর্কবার্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Beyond What We Know",
          "bn": "যা জানি না, তা-ও চাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di hears a request inside the statement after all. You know us better than we know ourselves, he paraphrases, so we ask You, in Your managing and nurturing of us, to make easy for us, among the matters we know and the matters we do not know, what Your knowledge and mercy call for. This is a prayer that admits its own limits. The one praying asks to be given according to what Allah knows, not according to what he has managed to name.",
            "bn": "সা'দী কিন্তু এই বাক্যের ভেতরে একটা চাওয়াই শুনতে পান। তাঁর ব্যাখ্যা এ রকম: আমরা নিজেদের যতটা জানি, তুমি আমাদের তার চেয়ে বেশি জানো। তাই তোমার পরিচালনা ও প্রতিপালনের কাছে আমরা চাই, আমাদের জানা আর অজানা বিষয়গুলোর মধ্যে তোমার জ্ঞান ও রহমত যা দাবি করে, তা আমাদের জন্য সহজ করে দাও। এ দোয়া নিজের সীমা মেনে নেয়। যে চাইছে, সে চায় আল্লাহর জানা অনুযায়ী, নিজে যতটুকু বলতে পেরেছে ততটুকু অনুযায়ী নয়।"
          },
          {
            "en": "He then brings the closing sentence back to the man who was praying. Among the things not hidden from Allah, as-Sa'di says, is this very supplication, by which the Friend of Allah intended nothing but good and abundant thanks to Allah, the Lord of all worlds. So as-Sa'di, like at-Tabari, ends at the intention, though he words it differently: at-Tabari speaks of Allah's pleasure and sincere worship, as-Sa'di of good and of thanks.",
            "bn": "এরপর শেষ বাক্যটিকে তিনি ফিরিয়ে আনেন সেই মানুষটির কাছে, যিনি দোয়া করছিলেন। সা'দী বলেন, আল্লাহর কাছে যা যা গোপন নয়, এই দোয়াটিও তার মধ্যে পড়ে। খলীল এতে কল্যাণ আর বিশ্বজগতের রব আল্লাহর প্রচুর শুকরিয়া ছাড়া আর কিছুই চাননি। তাই তাবারীর মতো সা'দীও এসে থামেন নিয়তের কাছে, যদিও ভাষা আলাদা। তাবারী বলেন আল্লাহর সন্তুষ্টি আর খাঁটি ইবাদতের কথা, সা'দী বলেন কল্যাণ আর শুকরিয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left to Explain",
          "bn": "বুঝিয়ে বলার কিছু বাকি নেই"
        },
        "p": [
          {
            "en": "The verse can be used as it was first used, in the middle of a prayer. After asking for a child, a parent or a town, stop and say it: our Lord, You know what we conceal and what we declare. It checks the intention, because Allah already knows whether the asking is for Him or for how it sounds. It also gives rest. A good motive that others misread, or a sorrow carried quietly while doing what is right, does not have to be proved to anyone before it counts as known.",
            "bn": "আয়াতটি প্রথমে যেভাবে বলা হয়েছিল, সেভাবেই কাজে লাগানো যায়, দোয়ার মাঝখানে। সন্তান, মা-বাবা বা নিজের এলাকার জন্য চাওয়ার পর একটু থামুন, বলুন: হে আমাদের রব, আমরা যা গোপন করি আর যা প্রকাশ করি, সবই তুমি জানো। এতে নিয়তটা যাচাই হয়ে যায়। কারণ আল্লাহ আগেই জানেন এ চাওয়া তাঁর জন্য, নাকি লোকে শুনবে বলে। এতে মনও হালকা হয়। যে ভালো নিয়ত অন্যেরা ভুল বুঝেছে, কিংবা ঠিক কাজটা করতে গিয়ে যে কষ্ট চুপচাপ বয়ে বেড়াতে হচ্ছে, আল্লাহর কাছে তা জানা। আগে কারও কাছে প্রমাণ করতে হয় না।"
          }
        ]
      }
    ]
  },
  "14:40-41": {
    "sections": [
      {
        "h": {
          "en": "Praise Before the Last Requests",
          "bn": "শেষ চাওয়ার আগে হামদ"
        },
        "p": [
          {
            "en": "These two verses close a run of Ibrahim's (AS) petitions that begins at 14:35, where he asks his Lord to make this city secure and to keep him and his sons from worshipping idols. In 14:37 he says he has settled some of his offspring in a valley without crops beside the Sacred House, so that they would establish prayer. Ma'arif al-Qur'an, on that verse, notes that this was the first thing he asked for them after naming their helplessness, and draws the lesson that there is no greater concern for children than that they keep their prayer.",
            "bn": "ইবরাহীম (আঃ)-এর দোয়ার যে ধারা ১৪:৩৫ আয়াতে শুরু, এ দুই আয়াতে তা শেষ হয়। সেখানে তিনি রবের কাছে চান, এই নগরীকে নিরাপদ করো, আর আমাকে ও আমার সন্তানদের মূর্তিপূজা থেকে দূরে রাখো। ১৪:৩৭ আয়াতে তিনি জানান, নিজের বংশের একাংশকে তিনি রেখে এসেছেন সম্মানিত ঘরের পাশে, ফসলহীন এক উপত্যকায়, যেন তারা নামায কায়েম করে। মাআরিফুল কুরআন সে আয়াতের আলোচনায় দেখায়, তাদের অসহায় অবস্থার কথা বলার পর এটাই ছিল তাঁর প্রথম চাওয়া। সেখান থেকে শিক্ষাও টানে: সন্তানের জন্য এর চেয়ে বড় চিন্তা আর নেই যে তারা নামাযে যত্নবান থাকুক।"
          },
          {
            "en": "Then, in 14:39, the asking pauses for praise: praise be to Allah, who granted me Isma'il and Ishaq in old age; indeed my Lord is the Hearer of supplication. Ibn Kathir's abridged English commentary reads that last clause as thanks for a request already granted, since Allah had accepted his invocation when he asked for offspring. So 14:40 is spoken by a man who has been answered once, and his next request is the one he made in 14:37, now for himself first and then for his line.",
            "bn": "তারপর ১৪:৩৯ আয়াতে চাওয়া থামে, আসে প্রশংসা: সব প্রশংসা আল্লাহর, যিনি বার্ধক্যে আমাকে ইসমাঈল ও ইসহাককে দান করেছেন, আমার রব অবশ্যই দোয়া শোনেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর শেষ বাক্যটিকে পড়ে কবুল হওয়া দোয়ার শুকরিয়া হিসেবে। সন্তান চেয়ে তিনি দোয়া করেছিলেন, আল্লাহ তা কবুল করেছিলেন। কাজেই ১৪:৪০ আয়াতের কথাগুলো এমন একজনের মুখে, যাঁর দোয়া একবার কবুল হয়েছে। আর এবার তিনি চাইছেন সেই জিনিসই, যা ১৪:৩৭ আয়াতে চেয়েছিলেন। শুধু এবার আগে নিজের জন্য, তারপর বংশের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Settled Keeper of Prayer",
          "bn": "নামাযে অবিচল এক বান্দা"
        },
        "p": [
          {
            "en": "Rabbi ij'alni muqim as-salah: my Lord, make me an establisher of prayer. The word muqim is an active participle of the fourth verb form, from the root q-w-m, the root of standing and setting upright. He does not ask to be allowed a single prayer; he asks to be made a certain kind of person. The commentators fetched for this verse each say what that person does, and their glosses differ in what they stress.",
            "bn": "রাব্বিজ আলনী মুকীমাস সালাহ: হে আমার রব, আমাকে নামায কায়েমকারী বানাও। মুকীম শব্দটি চতুর্থ ক্রিয়ারূপের কর্তৃবাচক বিশেষ্য, ধাতু ক-ও-ম। এই ধাতুর মূল অর্থ দাঁড়ানো, খাড়া করে রাখা। তিনি একবেলা নামায পড়ার সুযোগ চাইছেন না। চাইছেন, তাঁকে যেন বিশেষ এক ধরনের মানুষ বানানো হয়। এই আয়াতের যে তাফসীরগুলো সামনে আছে, সেগুলোর প্রতিটি বলে দেয় সেই মানুষ কী করে। তবে কোনটি কোন দিকে জোর দেয়, তাতে ফারাক আছে।"
          },
          {
            "en": "Ibn Kathir: guarding it and keeping its limits, muhafizan 'alayha, muqiman li-hududiha. At-Tabari: performing what You made binding on me of the prayer You prescribed for me. Al-Baghawi: among those who establish prayer with its pillars and guard it. Al-Muyassar joins time and quality: constant in performing the prayer in its most complete form. Taken together, the request covers keeping the prayer up, keeping it whole, and, in at-Tabari's words, carrying it out as an obligation owed to Allah.",
            "bn": "ইবন কাসীর বলেন: নামাযের হেফাজত করা, তার সীমারেখা ঠিক রাখা। তাবারীর ভাষায়: তুমি আমার উপর যে নামায ফরয করেছ, তা আদায় করা। বাগাভী বলেন: যারা রুকনসহ নামায কায়েম করে আর তার হেফাজত করে, তাদের একজন। মুয়াসসার সময় আর মান দুটোকে এক করে বলে: সবচেয়ে পূর্ণ রূপে নিয়মিত নামায আদায় করে যাওয়া। সব মিলিয়ে চাওয়াটা তিনটি জিনিসের। নামায জারি রাখা, পূর্ণাঙ্গ রাখা, আর তাবারীর কথামতো আল্লাহর ফরয হিসেবে তা আদায় করা।"
          },
          {
            "en": "Al-Qurtubi reads the phrase more widely: of those who stay firm upon Islam and hold to its rulings. On his gloss the phrase reaches past the prayer itself: to ask to be muqim as-salah is to ask for steadiness in the whole religion and its rulings. The request comes at the end of a long life of obedience, and it asks for what that life had already shown. A record of worship, however long, is not treated here as a reason to stop asking for it.",
            "bn": "কুরতুবী কথাটিকে আরও প্রশস্ত অর্থে নেন: যারা ইসলামের উপর অটল থাকে এবং তার বিধান মেনে চলে, তাদের একজন। তাঁর ব্যাখ্যায় কথাটা নামাযের গণ্ডি ছাড়িয়ে যায়। মুকীমুস সালাহ হতে চাওয়া মানে গোটা দ্বীন আর তার বিধানের উপর অবিচল থাকতে চাওয়া। দোয়াটি আসছে আনুগত্যে কাটানো দীর্ঘ এক জীবনের শেষে। সেই জীবন যা দেখিয়ে দিয়েছে, তিনি চাইছেন ঠিক সেটাই। ইবাদতের খতিয়ান যত লম্বাই হোক, তা চাওয়া বন্ধ করার কারণ হয়ে দাঁড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portion of His Line",
          "bn": "বংশের একাংশের জন্য"
        },
        "p": [
          {
            "en": "Wa min dhurriyyati: and of my offspring. The commentators supply the unspoken verb in two slightly different ways. Ibn Kathir: make them likewise establishers of prayer. At-Tabari: make also, from my offspring, establishers of prayer for You. Al-Qurtubi and al-Baghawi spell out the partitive: make, from my offspring, those who establish it; al-Muyassar has those who guard it. On their wording he asks for some of his descendants rather than claiming all of them, and the English translation used here, [many] from my descendants, also stops short of all.",
            "bn": "ওয়া মিন যুররিয়্যাতী: আর আমার বংশধরদের মধ্য থেকেও। এখানে যে ক্রিয়াটি উহ্য, তাফসীরকারেরা তা পূরণ করেন সামান্য ভিন্ন দুইভাবে। ইবন কাসীর বলেন: তাদেরকেও একইভাবে নামায কায়েমকারী বানাও। তাবারী বলেন: আমার বংশধরদের মধ্য থেকেও তোমার জন্য নামায কায়েমকারী বানাও। কুরতুবী ও বাগাভী 'মধ্য থেকে' অর্থটা খুলে বলেন: আমার বংশধরদের মধ্যে এমন লোক বানাও, যারা নামায কায়েম করবে। মুয়াসসারের ভাষায়: যারা নামাযের হেফাজত করবে। তাঁদের ভাষায় তিনি বংশের সবাইকে দাবি করছেন না, চাইছেন একাংশকে। এখানে ব্যবহৃত ইংরেজি অনুবাদও 'আমার বংশধরদের [অনেককে]' বলে সবার কথা বলেনি।"
          },
          {
            "en": "The same two words, wa min dhurriyyati, appear in 2:124. There Ibrahim (AS) is told that he will be made a leader for the people, asks, and of my descendants?, and is answered: My covenant does not include the wrongdoers. The commentaries fetched for 14:40 do not draw a line between the two verses, so it is noted here only as the Qur'an's own echo. At 2:128, which has its own article, he and Isma'il (AS) ask for a submitting nation from their descendants.",
            "bn": "ঠিক এই দুটি শব্দ, ওয়া মিন যুররিয়্যাতী, আছে ২:১২৪ আয়াতেও। সেখানে ইবরাহীম (আঃ)-কে বলা হয়, তাঁকে মানুষের নেতা বানানো হবে। তিনি জিজ্ঞেস করেন, আর আমার বংশধরদের মধ্য থেকেও? জবাব আসে: আমার অঙ্গীকারে যালিমরা শামিল নয়। ১৪:৪০ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো দুই আয়াতের মধ্যে কোনো যোগসূত্র টানেনি। তাই এখানে বিষয়টা কেবল কুরআনের নিজের প্রতিধ্বনি হিসেবে উল্লেখ করা হলো। ২:১২৮ আয়াতে, যার আলাদা প্রবন্ধ আছে, তিনি ও ইসমাঈল (আঃ) নিজেদের বংশ থেকে একটি অনুগত উম্মত চান।"
          },
          {
            "en": "The same partitive stands earlier in this prayer, in 14:37: asakantu min dhurriyyati, I have settled some of my offspring. Ma'arif al-Qur'an notes there that only a mother and her infant were left in the valley, yet the prayer is in the plural, which tells it that Ibrahim (AS) knew a city would grow there and the child's line would flourish. None of the fetched commentaries on 14:40 says why he asked for some of his descendants rather than all, so no reason is supplied here.",
            "bn": "'মধ্য থেকে' অর্থের এই শব্দটি এই দোয়াতেই আগে একবার এসেছে, ১৪:৩৭ আয়াতে: আসকানতু মিন যুররিয়্যাতী, আমি আমার বংশের একাংশকে বসতি করিয়েছি। মাআরিফুল কুরআন সেখানে লক্ষ করে, উপত্যকায় তখন রেখে আসা হয়েছিল কেবল এক মা আর তাঁর দুধের শিশুকে। অথচ দোয়াটি বহুবচনে। এ থেকে মাআরিফ বুঝে নেয়, ইবরাহীম (আঃ) জানতেন সেখানে একদিন নগর গড়ে উঠবে, আর এই শিশুর বংশ বিস্তার লাভ করবে। কিন্তু তিনি কেন বংশের সবার জন্য না চেয়ে একাংশের জন্য চাইলেন, ১৪:৪০ আয়াতের কোনো তাফসীরে তার কারণ বলা নেই। তাই এখানেও কোনো কারণ জুড়ে দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Receive What I Have Asked",
          "bn": "যা চেয়েছি, কবুল করো"
        },
        "p": [
          {
            "en": "Within the verse itself the address changes. He opened with rabbi, my Lord; now he says rabbana, our Lord, and asks wa taqabbal du'a, and accept my supplication. Having asked to be made a keeper of prayer and to have keepers of prayer among his offspring, he asks that the asking itself be received. Ibn Kathir reads the clause at face value and widens its reach: accept it in all that I have asked You for. His abridged English gives the same: all of the invocation he made here.",
            "bn": "আয়াতের ভেতরেই সম্বোধন বদলে যায়। শুরুতে ছিল রাব্বি, হে আমার রব। এবার তিনি বলেন রাব্বানা, হে আমাদের রব, আর চান: ওয়া তাকাব্বাল দুআ, আমার দোয়া কবুল করো। নিজে নামাযে অবিচল হতে চেয়েছেন, বংশেও নামায কায়েমকারী চেয়েছেন। এখন চাইছেন, এই চাওয়াটাই যেন কবুল হয়। ইবন কাসীর বাক্যটিকে সরল অর্থে নেন, তবে পরিসর বাড়িয়ে দেন: তোমার কাছে যা কিছু চেয়েছি, তার সবকিছুতে কবুল করো। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরেও একই কথা: এখানে তিনি যত দোয়া করেছেন, তার সবই।"
          },
          {
            "en": "Others take du'a in a wider sense. At-Tabari: accept my deeds that I do for You and my worship of You. Al-Qurtubi: my worship, citing 40:60, call on Me and I will answer you. Al-Baghawi: my deeds and my worship, adding that worship is here named du'a; then, under it is said, he records the plain reading, answer my supplication. Al-Muyassar keeps both senses in a single line: answer my supplication and accept my worship. The readings stand side by side, and he does not choose between them.",
            "bn": "অন্যরা দুআ শব্দটিকে আরও প্রশস্ত অর্থে নেন। তাবারী বলেন: তোমার জন্য যে আমল করি আর তোমার যে ইবাদত করি, তা কবুল করো। কুরতুবী বলেন: আমার ইবাদত। প্রমাণ হিসেবে আনেন ৪০:৬০ আয়াত: আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব। বাগাভী বলেন: আমার আমল ও ইবাদত। সঙ্গে যোগ করেন, এখানে ইবাদতকেই দুআ বলা হয়েছে। তারপর 'বলা হয়' কথাটি দিয়ে সরল অর্থটিও উল্লেখ করেন: আমার দোয়ায় সাড়া দাও। মুয়াসসার এক বাক্যে দুই অর্থই রাখে: আমার দোয়ায় সাড়া দাও, আমার ইবাদত কবুল করো। দুই ব্যাখ্যা পাশাপাশি থাকে, মুয়াসসার কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Supplication Called Worship",
          "bn": "দোয়াই যখন ইবাদত"
        },
        "p": [
          {
            "en": "At-Tabari supports his reading with a narration, which he calls a parallel: the report that the Messenger of Allah ﷺ said supplication is worship, and then recited 40:60. At-Tirmidhi records it, 2969: \"Narrated An-Nu'man bin Bashir: from the Prophet (ﷺ) regarding Allah's saying: Your Lord said: Invoke Me, I shall respond to you - he said: 'The supplication is the worship.' And he recited: 'Your Lord said: Invoke Me, I shall respond to you,' up to His saying: 'in humiliation.'\" At-Tirmidhi grades it hasan sahih.",
            "bn": "তাবারী নিজের ব্যাখ্যার সমর্থনে একটি বর্ণনা আনেন, আর বলেন এটি তারই সমতুল্য: রাসূলুল্লাহ ﷺ বলেছেন, দোয়াই ইবাদত, তারপর ৪০:৬০ আয়াত তিলাওয়াত করেছেন। ইমাম তিরমিযী এটি বর্ণনা করেছেন, হাদীস নং ২৯৬৯: \"নুমান ইবন বাশীর (রাঃ) থেকে বর্ণিত, নবী ﷺ আল্লাহর বাণী 'তোমাদের রব বলেছেন, আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব' প্রসঙ্গে বলেছেন: 'দোয়াই ইবাদত।' তারপর তিনি তিলাওয়াত করেন: 'তোমাদের রব বলেছেন, আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব', 'লাঞ্ছিত হয়ে' পর্যন্ত।\" তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi quote a different wording: supplication is the marrow of worship. At-Tirmidhi records that too, 3371, from Anas ibn Malik, and calls it gharib by this route, saying he knows it only through Ibn Lahi'a; this article does not lean on it. The first narration the Prophet ﷺ himself tied to 40:60. Neither is a report about 14:40, and none of the fetched commentaries gives this verse an occasion of revelation.",
            "bn": "কুরতুবী ও বাগাভী ভিন্ন শব্দে বর্ণনা উদ্ধৃত করেন: দোয়া ইবাদতের মগজ। তিরমিযী এটিও বর্ণনা করেছেন, হাদীস নং ৩৩৭১, আনাস ইবন মালিক (রাঃ) থেকে। তবে তিনি একে এই সূত্রে গরীব বলেছেন, আর জানিয়েছেন, ইবন লাহীআর বর্ণনা ছাড়া অন্য কোনো পথে তিনি এটি জানেন না। তাই এ প্রবন্ধ এর উপর ভর করে না। প্রথম বর্ণনাটিকে নবী ﷺ নিজেই ৪০:৬০ আয়াতের সঙ্গে যুক্ত করেছেন। কোনোটিই ১৪:৪০ আয়াত সম্পর্কে বর্ণনা নয়। আর সামনে থাকা কোনো তাফসীর এ আয়াতের শানে নুযূলও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Himself First, Then the Believers",
          "bn": "আগে নিজে, তারপর মুমিনরা"
        },
        "p": [
          {
            "en": "Then 14:41: rabbana ighfir li wa li-walidayya wa lil-mu'minin, our Lord, forgive me and my parents and the believers. He begins with himself. Al-Muyassar glosses the request plainly: forgive me what has come from me of the things no human being is free of. As-Sa'di, reading both verses together, says Allah answered him in all of it, with a single exception taken up below. The man who has just asked to be made steadfast in prayer asks next to be forgiven.",
            "bn": "এরপর ১৪:৪১: রাব্বানাগফির লী ওয়া লিওয়ালিদাইয়া ওয়া লিলমু'মিনীন, হে আমাদের রব, আমাকে, আমার পিতা-মাতাকে আর মুমিনদের ক্ষমা করো। শুরু করেন নিজেকে দিয়ে। মুয়াসসার এই চাওয়ার সাদামাটা ব্যাখ্যা দেয়: মানুষ হিসেবে যা থেকে কেউ মুক্ত নয়, আমার থেকে তেমন যা কিছু ঘটেছে, তা ক্ষমা করো। সা'দী দুই আয়াত একসঙ্গে পড়ে বলেন, আল্লাহ এর সবকিছুতেই তাঁর দোয়া কবুল করেছেন, কেবল একটিমাত্র ব্যতিক্রম ছাড়া, যার কথা সামনে আসছে। যিনি এইমাত্র নামাযে অবিচল হওয়ার দোয়া করলেন, তিনিই পরের কথায় ক্ষমা চাইছেন।"
          },
          {
            "en": "The believers are read in two widths. At-Tabari: the believers in You who followed me on the religion I am upon and obeyed You in Your command and prohibition. Al-Qurtubi reports from Ibn 'Abbas: from the community of Muhammad ﷺ; he then gives the view that it means all the believers, and calls that the more apparent. Ibn Kathir, al-Baghawi and al-Muyassar also say all of them. On Ibn 'Abbas's reading, the request reaches a community that came long after him.",
            "bn": "মুমিনদের পরিসর নিয়ে দুই রকম পাঠ আছে। তাবারী বলেন: তোমার প্রতি যারা ঈমান এনেছে, আমি যে দ্বীনের উপর আছি তাতে আমার অনুসরণ করেছে, আর তোমার আদেশ-নিষেধে তোমার আনুগত্য করেছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: মুহাম্মাদ ﷺ-এর উম্মতের মুমিনরা। তারপর আরেকটি মত আনেন, সব মুমিন, আর সেটিকেই বেশি স্পষ্ট বলেন। ইবন কাসীর, বাগাভী ও মুয়াসসারও বলেন, সবাই। ইবন আব্বাসের ব্যাখ্যায় এই দোয়া পৌঁছে যায় এমন এক উম্মত পর্যন্ত, যারা এসেছে তাঁর অনেক পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Matter Became Clear",
          "bn": "বিষয়টি স্পষ্ট হওয়ার আগে"
        },
        "p": [
          {
            "en": "He also asks forgiveness for his parents, and the commentators fetched raise the question themselves. Al-Baghawi puts it outright: how did he seek forgiveness for his parents when they were not believers? The answer most of them give is one of timing. Ibn Kathir: this was before he declared himself free of his father, which he did once it became clear to him that his father was an enemy of Allah. Al-Muyassar adds the same in brackets, and al-Qurtubi and al-Baghawi record it among the views.",
            "bn": "তিনি পিতা-মাতার জন্যও ক্ষমা চান। প্রশ্নটা তাফসীরকারেরা নিজেরাই তোলেন। বাগাভী সরাসরি জিজ্ঞেস করেন: তাঁর পিতা-মাতা তো মুমিন ছিলেন না, তবু তিনি তাঁদের জন্য কীভাবে ক্ষমা চাইলেন? বেশির ভাগ তাফসীরের জবাব সময় নিয়ে। ইবন কাসীর বলেন: এ দোয়া তার আগের, যখন পিতা আল্লাহর শত্রু বলে তাঁর কাছে স্পষ্ট হয়ে যায় আর তিনি পিতার সঙ্গে সম্পর্ক ছিন্ন করেন। মুয়াসসার বন্ধনীর ভেতরে একই কথা যোগ করে। কুরতুবী ও বাগাভীও নানা মতের মধ্যে এটি উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari answers from the Qur'an. He quotes 9:114: the asking of forgiveness of Ibrahim for his father was only because of a promise he had made him, and when it became clear to him that he was an enemy of Allah, he declared himself free of him; Ibrahim was tender-hearted and forbearing. Al-Baghawi says Allah set out the excuse of His Khalil in Surat at-Tawba. As-Sa'di's exception is this: all was answered except the prayer for his father, which rested on a promise.",
            "bn": "তাবারী জবাব দেন কুরআন থেকেই। তিনি ৯:১১৪ আয়াত উদ্ধৃত করেন: ইবরাহীম তাঁর পিতার জন্য যে ক্ষমা চেয়েছিলেন, তা ছিল কেবল পিতাকে দেওয়া এক প্রতিশ্রুতির কারণে। যখন তাঁর কাছে স্পষ্ট হলো যে সে আল্লাহর শত্রু, তিনি তার সঙ্গে সম্পর্ক ছিন্ন করলেন। ইবরাহীম ছিলেন কোমলহৃদয়, সহনশীল। বাগাভী বলেন, আল্লাহ তাঁর খলীলের এই ইস্তিগফারের ওজর সূরা তাওবায় বর্ণনা করেছেন। সা'দীর বলা ব্যতিক্রমটিও এটাই: সব দোয়াই কবুল হয়েছে, কেবল পিতার জন্য দোয়া ছাড়া, যা ছিল এক প্রতিশ্রুতির কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Readings of His Parents",
          "bn": "পিতা-মাতা নিয়ে আরও মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi record further views under it is said. That his mother had accepted Islam: al-Baghawi gives it, and al-Qurtubi cites al-Qushayri, who finds it not far-fetched, since Allah gave the excuse for the father and not for the mother. That the prayer was conditional: al-Baghawi, if they accepted Islam and repented; al-Qurtubi, on condition that they became Muslim, or out of hope for their faith. Al-Qurtubi also records that he meant Adam and Hawwa, adding a report he gives without a chain.",
            "bn": "কুরতুবী ও বাগাভী 'বলা হয়' কথাটি দিয়ে আরও কয়েকটি মত উল্লেখ করেন। এক মত হলো, তাঁর মা ইসলাম গ্রহণ করেছিলেন। বাগাভী মতটি আনেন, আর কুরতুবী উদ্ধৃত করেন কুশাইরীকে, যিনি একে অসম্ভব মনে করেন না। কারণ আল্লাহ পিতার জন্য ইস্তিগফারের ওজর বলেছেন, মায়ের জন্য বলেননি। আরেক মত, দোয়াটি ছিল শর্তসাপেক্ষ। বাগাভীর ভাষায়: যদি তাঁরা ইসলাম গ্রহণ করেন ও তওবা করেন। কুরতুবীর ভাষায়: মুসলিম হওয়ার শর্তে, অথবা তাঁদের ঈমান আনার আশায়। কুরতুবী আরও একটি মত আনেন যে এখানে আদম ও হাওয়া উদ্দেশ্য, সঙ্গে একটি বর্ণনাও, যার কোনো সনদ তিনি দেননি।"
          },
          {
            "en": "Two readings change the word itself. Ibn Kathir notes that some read it in the singular, and al-Qurtubi gives Sa'id ibn Jubayr's reading, meaning his father. He also reports that Ibrahim an-Nakha'i, and Yahya ibn Ya'mar likewise, read my two sons, citing al-Mawardi and an-Nahhas. Al-Qurtubi lists these without ranking them, and this article ranks none of the views. The verse concerns one father whom the Qur'an itself describes; it licenses no judgement about the parents of anyone living today.",
            "bn": "দুটি পাঠ শব্দটাকেই বদলে দেয়। ইবন কাসীর জানান, কেউ কেউ শব্দটি একবচনে পড়েছেন। কুরতুবী সাঈদ ইবন জুবাইরের পাঠ উল্লেখ করেন, যার অর্থ তাঁর পিতা। তিনি আরও জানান, ইবরাহীম নাখাঈ, আর একইভাবে ইয়াহইয়া ইবন ইয়া'মার, পড়েছেন 'আমার দুই পুত্র'। সূত্র হিসেবে তিনি মাওয়ারদী ও নাহহাসের নাম নেন। কুরতুবী মতগুলো কোনো ক্রম ছাড়াই তুলে ধরেন, এ প্রবন্ধও কোনোটিকে প্রাধান্য দেয় না। আর আয়াতটি একজন পিতার কথা বলে, যার বিবরণ কুরআন নিজেই দিয়েছে। আজ বেঁচে থাকা কারও পিতা-মাতা সম্পর্কে রায় দেওয়ার কোনো অনুমতি এ থেকে মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day the Account Stands",
          "bn": "যেদিন হিসাব কায়েম হবে"
        },
        "p": [
          {
            "en": "The prayer ends on a time: yawma yaqumu al-hisab, the Day the account is established. At-Tabari reads it as the Day people stand for the reckoning, the people being left unsaid because the meaning is understood. Al-Baghawi gives that as a second view; his first is that yaqumu here means appears and becomes manifest. Al-Muyassar: the Day people stand for reckoning and recompense. Ibn Kathir: the Day You reckon Your servants and repay their deeds, good with good and evil with evil.",
            "bn": "দোয়ার শেষে আসে একটি সময়ের কথা: ইয়াওমা ইয়াকূমুল হিসাব, যেদিন হিসাব কায়েম হবে। তাবারীর ব্যাখ্যায়: যেদিন মানুষ হিসাবের জন্য দাঁড়াবে। মানুষের কথা উহ্য রাখা হয়েছে, কারণ অর্থটা এমনিতেই বোঝা যায়। বাগাভী এটিকে দ্বিতীয় মত হিসেবে আনেন। তাঁর প্রথম মত, ইয়াকূমু এখানে প্রকাশ পাওয়া, স্পষ্ট হয়ে ওঠা অর্থে। মুয়াসসার বলে: যেদিন মানুষ হিসাব ও প্রতিদানের জন্য দাঁড়াবে। ইবন কাসীর বলেন: যেদিন তুমি বান্দাদের হিসাব নেবে আর আমলের প্রতিদান দেবে, ভালোর বদলে ভালো, মন্দের বদলে মন্দ।"
          },
          {
            "en": "The verb yaqumu comes from the same root, q-w-m, as muqim at the opening of 14:40. The prayer starts by asking that worship be kept standing in this life and closes on the Day the reckoning will stand. Between those two points Ibrahim (AS) asks for himself, his offspring, his parents and the believers, and asks that all of it be received. What he asks for at the end of a long life is the prayer, and then forgiveness.",
            "bn": "ইয়াকূমু ক্রিয়াটি এসেছে ক-ও-ম ধাতু থেকে। ১৪:৪০ আয়াতের শুরুর মুকীম শব্দটিও এই ধাতুরই। দোয়ার শুরুতে চাওয়া ছিল, দুনিয়ার জীবনে ইবাদত যেন দাঁড়িয়ে থাকে। শেষ হয় সেই দিনের কথায়, যেদিন হিসাব দাঁড়াবে। এই দুই প্রান্তের মাঝে ইবরাহীম (আঃ) চেয়েছেন নিজের জন্য, বংশের জন্য, পিতা-মাতা ও মুমিনদের জন্য। আর চেয়েছেন, সব চাওয়া যেন কবুল হয়। দীর্ঘ জীবনের শেষে তাঁর চাওয়া তাই নামায, তারপর ক্ষমা।"
          }
        ]
      }
    ]
  },
  "14:42": {
    "sections": [
      {
        "h": {
          "en": "From Ibrahim's Prayer to Makka",
          "bn": "ইবরাহীমের দোয়া থেকে মক্কায়"
        },
        "p": [
          {
            "en": "Wa-la tahsabanna llaha ghafilan 'amma ya'malu az-zalimun, innama yu'akhkhiruhum li-yawmin tashkhasu fihi al-absar: and never think that Allah is unaware of what the wrongdoers do; He only delays them for a Day when eyes will stare. The verse has thirteen Arabic words. Seven forbid a thought, and the remaining six explain the delay that could have given rise to it. In 14:41 Ibrahim (AS) was asking forgiveness for himself, his parents and the believers on the Day the account stands. That Day stays in view, but the people spoken of are now those who do wrong.",
            "bn": "ওয়া লা তাহসাবান্নাল্লাহা গাফিলান আম্মা ইয়া'মালুয যালিমূন, ইন্নামা ইউআখখিরুহুম লিইয়াওমিন তাশখাসু ফীহিল আবসার: যালিমরা যা করছে, আল্লাহ সে ব্যাপারে বেখবর, এমনটা কখনো মনে করবেন না। তিনি তাদের সময় দিচ্ছেন শুধু সেই দিন পর্যন্ত, যেদিন চোখ স্থির হয়ে যাবে। আরবিতে আয়াতটি ১৩ শব্দের। ৭টি শব্দ একটা ভাবনাকে নিষেধ করে, আর বাকি ৬টি বুঝিয়ে দেয় সেই অবকাশের কথা, যা দেখে ভাবনাটা মাথায় আসতে পারত। ১৪:৪১ আয়াতে ইবরাহীম (আঃ) হিসাবের দিনে নিজের জন্য, মা-বাবার জন্য আর মুমিনদের জন্য ক্ষমা চাইছিলেন। সেই দিনটা এখনো চোখের সামনেই আছে, তবে কথা এবার যালিমদের নিয়ে।"
          },
          {
            "en": "Al-Qurtubi still hears Ibrahim (AS) in the background. The verse, he says, consoles the Prophet ﷺ after he had been struck by what the idolaters did and by how they went against the religion of Ibrahim. He draws an instruction from it: be patient as Ibrahim was patient. Then he adds something for the idolaters themselves to be told: the punishment is not delayed because Allah is pleased with their deeds. It is Allah's way, rather, to give the disobedient respite for a time.",
            "bn": "কুরতুবী এখানেও ইবরাহীম (আঃ)-এর রেশ শুনতে পান। মুশরিকদের কাজকর্ম আর ইবরাহীমের দ্বীনের বিরুদ্ধে তাদের চলা দেখে নবী ﷺ বিস্মিত হয়েছিলেন। কুরতুবী বলেন, এ আয়াত তারপর তাঁকে সান্ত্বনা দেয়। সেখান থেকে তিনি একটা নির্দেশও বের করেন: ইবরাহীম যেমন সবর করেছিলেন, আপনিও তেমনি সবর করুন। এরপর মুশরিকদের জানিয়ে দেওয়ার মতো একটা কথা যোগ করেন: আযাব পিছিয়ে আছে বলে আল্লাহ তাদের কাজে সন্তুষ্ট, তা নয়। বরং নাফরমানদের কিছুকাল অবকাশ দেওয়াই আল্লাহর রীতি।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the verse at the head of the surah's last section. The surah had told of prophets and their peoples, of the evil end of those who opposed them, and of Ibrahim (AS), who built the House and whose children were settled around it in peace and plenty. Now, it says, the same people of Makka are urged to take a lesson from what happened to earlier peoples, and are warned of the Day of Resurrection if they do not come to their senses.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে দেখে সূরার শেষ অংশের শুরু হিসেবে। সূরায় এর আগে এসেছে নবীদের আর তাঁদের জাতিগুলোর কথা, বিরোধিতাকারীদের মন্দ পরিণতির কথা। এসেছে ইবরাহীম (আঃ)-এর কথাও, যিনি কাবাঘর নির্মাণ করেছিলেন, আর যাঁর সন্তানেরা সেই ঘরের চারপাশে শান্তি ও সচ্ছলতায় বসতি পেয়েছিল। মাআরিফ বলে, এবার সেই মক্কাবাসীদেরই ডাকা হচ্ছে আগের জাতিগুলোর পরিণতি থেকে শিক্ষা নিতে। হুঁশ না ফিরলে কিয়ামতের দিনের জন্য তৈরি থাকতে বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thought He Never Had",
          "bn": "যে ভাবনা তাঁর ছিল না"
        },
        "p": [
          {
            "en": "To whom is la tahsabanna said? At-Tabari and Ibn Kathir both supply the name, O Muhammad, and al-Muyassar writes, O Messenger. At-Tabari keeps that address in the second half as well: your Lord, O Muhammad, only delays these wrongdoers who call you a liar and deny your prophethood. Heard this way, the verse is spoken to the very man they were wronging. Al-Qurtubi and al-Muyassar name its purpose with the same word, tasliya, consolation. The prohibition is there to steady him, not to correct him.",
            "bn": "লা তাহসাবান্না কথাটা কাকে বলা? তাবারী আর ইবন কাসীর দুজনেই সম্বোধনটা খুলে লেখেন: হে মুহাম্মাদ। মুয়াসসার লেখে: হে রাসূল। তাবারী আয়াতের পরের অংশেও এই সম্বোধন ধরে রাখেন: হে মুহাম্মাদ, এই যে যালিমরা আপনাকে মিথ্যাবাদী বলছে, আপনার নবুয়ত অস্বীকার করছে, আপনার রব তাদের কেবল সময় দিচ্ছেন। এভাবে শুনলে কথাটা বলা হচ্ছে ঠিক তাঁকেই, যাঁর উপর তারা যুলম করছিল। কুরতুবী আর মুয়াসসার আয়াতের উদ্দেশ্য বোঝান একই শব্দে: তাসলিয়া, সান্ত্বনা। নিষেধটা এসেছে তাঁর মন শক্ত রাখতে, তাঁকে শুধরে দিতে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an begins elsewhere. The address, it says, is obviously to every person whom his own negligence and Shaytan have tricked into believing such a thing. If the Prophet ﷺ himself is the one addressed, the purpose is still to let the negligent among his community hear it and be warned, because there is no possibility that he would ever think Allah unaware of, or indifferent to, what is happening. It should be said just as plainly here: these words do not report a thought of his. He never held it.",
            "bn": "মাআরিফুল কুরআন শুরু করে অন্য জায়গা থেকে। তার মতে, সম্বোধনটা স্পষ্টতই এমন প্রত্যেক মানুষের প্রতি, যাকে নিজের গাফিলতি আর শয়তান মিলে এ রকম একটা কথা বিশ্বাস করিয়ে ফেলেছে। আর যদি নবী ﷺ-কেই সম্বোধন করা হয়ে থাকে, তবু উদ্দেশ্য একটিই: উম্মতের গাফেল লোকেরা যেন শোনে আর সাবধান হয়। কারণ যা ঘটছে আল্লাহ তা জানেন না বা তাতে তাঁর কিছু আসে যায় না, নবী ﷺ এমন ভাববেন, তার কোনো সম্ভাবনাই নেই। এখানেও কথাটা ততটাই সোজাসুজি বলা দরকার: আয়াত তাঁর মনের কোনো ভাবনার খবর দিচ্ছে না। এমন ভাবনা তাঁর কখনো ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Two Hearers",
          "bn": "এক বাক্য, দুই শ্রোতা"
        },
        "p": [
          {
            "en": "Two of the commentaries read here carry the same short saying. At-Tabari brings it with a chain, through Ja'far ibn Burqan from Maymun ibn Mihran, and al-Qurtubi gives it from Maymun without one. Of this verse Maymun said: it is a threat to the wrongdoer and a comfort to the wronged, wa'idun li-z-zalim wa-ta'ziyatun li-l-mazlum. It is his own explanation, not a hadith of the Prophet ﷺ. It tells no story and adds no detail. It only points out that a single sentence is being heard by two people.",
            "bn": "এখানে পড়া তাফসীরগুলোর মধ্যে দুটিতে একই ছোট্ট একটা উক্তি আছে। তাবারী সেটি আনেন সনদসহ, জা'ফর ইবন বুরকানের মাধ্যমে মাইমূন ইবন মিহরান থেকে। কুরতুবী আনেন মাইমূনের নামেই, তবে সনদ ছাড়া। আয়াতটি সম্পর্কে মাইমূন বলেছিলেন: এ হলো যালিমের জন্য হুমকি আর মাযলুমের জন্য সান্ত্বনা, ওয়াঈদুন লিযযালিম ওয়া তা'যিয়াতুন লিলমাযলূম। কথাটা তাঁর নিজের ব্যাখ্যা, নবী ﷺ-এর হাদীস নয়। এতে কোনো ঘটনা নেই, বাড়তি কোনো তথ্যও নেই। শুধু এটুকু ধরিয়ে দেয় যে একটি বাক্য একসঙ্গে দুজন মানুষ শুনছে।"
          },
          {
            "en": "Others say much the same in their own words. Al-Baghawi puts the wronged first: the verse is to console the wronged and to threaten the wrongdoer. As-Sa'di calls it a severe threat to the wrongdoers and a consolation for the wronged. Ma'arif al-Qur'an widens the circle of those comforted to the Prophet ﷺ and the oppressed of the world. The verse then releases its threat, it says, against all oppressors, so that they do not grow carefree because Allah has given them respite.",
            "bn": "অন্যরাও প্রায় একই কথা বলেন নিজের নিজের ভাষায়। বাগাভী মাযলুমকে আগে আনেন: আয়াতটি মাযলুমকে সান্ত্বনা দিতে আর যালিমকে ভয় দেখাতে। সা'দীর কথায়, এ হলো যালিমদের জন্য কঠিন হুমকি আর মাযলুমদের জন্য সান্ত্বনা। মাআরিফুল কুরআন সান্ত্বনার পরিধিটা বড় করে: তা নবী ﷺ-এর জন্য, আর দুনিয়ার সব নিপীড়িত মানুষের জন্যও। তারপর হুমকিটা যায় সব নিপীড়কের দিকে, যাতে আল্লাহ অবকাশ দিয়েছেন বলে তারা নিশ্চিন্ত হয়ে না পড়ে।"
          },
          {
            "en": "How can the same words do both? The sentence promises the wronged no date and describes to the wrongdoer no particular penalty. It states a fact: Allah is not unaware. To someone whose complaint was never believed, that fact says that what happened was seen. To someone relying on nobody having noticed, it says exactly the same thing. Nothing in the wording has to change for comfort to become threat. What changes is where the hearer stands, and each hearer may learn something about himself from the way it lands.",
            "bn": "একই কথা দুই কাজ করে কীভাবে? বাক্যটি মাযলুমকে কোনো তারিখ দেয় না, যালিমকেও নির্দিষ্ট কোনো শাস্তির বিবরণ শোনায় না। একটা সত্য জানায় শুধু: আল্লাহ বেখবর নন। যার অভিযোগ কেউ বিশ্বাস করেনি, তাকে এ সত্য বলে, যা ঘটেছে তা দেখা হয়েছে। আর যে ভরসা করে আছে কেউ টের পায়নি, তাকেও হুবহু এই কথাই বলে। সান্ত্বনা থেকে হুমকি হতে একটা শব্দও বদলাতে হয় না। বদলায় শুধু শ্রোতার দাঁড়ানোর জায়গা। কথাটা কার মনে কীভাবে বাজল, তা থেকে প্রত্যেকে নিজের সম্পর্কেও কিছু জেনে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Unaware, Never Neglectful",
          "bn": "বেখবর নন, উদাসীনও নন"
        },
        "p": [
          {
            "en": "The word denied of Allah is ghafil. Al-Baghawi defines the noun: ghafla is something that keeps a person from grasping the reality of matters. At-Tabari glosses ghafil here as sahi, inattentive, and then says what is true instead. Allah knows them and knows their deeds. He keeps count of those deeds against them, to repay them at the time in which, by His prior knowledge, He is to repay them. On this explanation the delay is itself something known. Its end was settled in His knowledge, even when nobody on earth could see it coming.",
            "bn": "আল্লাহর ব্যাপারে যে শব্দটা নাকচ করা হচ্ছে তা হলো গাফিল। বাগাভী এর মূল বিশেষ্যটির সংজ্ঞা দেন: গাফলাত এমন কিছু, যা মানুষকে বিষয়ের আসল রূপ ধরতে দেয় না। তাবারী এখানে গাফিলের অর্থ করেন সাহী, অমনোযোগী। তারপর বলেন আসল কথাটা কী। আল্লাহ তাদের জানেন, তাদের কাজও জানেন। তিনি সেসব কাজ তাদের বিরুদ্ধে গুনে রাখছেন, যাতে তাঁর জ্ঞানে আগে থেকেই ঠিক হয়ে থাকা সময়ে তার বদলা দেন। এ ব্যাখ্যায় দেরিটাও আল্লাহর জানা জিনিস। পৃথিবীর কেউ যখন শেষটা দেখতে পাচ্ছিল না, তখনও তাঁর জ্ঞানে তা স্থির ছিল।"
          },
          {
            "en": "Ibn Kathir shows that the forbidden thought has two layers. Do not suppose, he explains, because He has given them respite and put off their term, that He is ghafil of them, or that He is neglecting them and will not punish them for what they do. The first would be not knowing. The second would be knowing and letting it go. He answers both with the picture of a tally: rather, He keeps account of it against them and counts it out in full.",
            "bn": "ইবন কাসীর দেখান, নিষিদ্ধ ভাবনাটার দুটি স্তর আছে। তাঁর ব্যাখ্যা এ রকম: আল্লাহ তাদের অবকাশ দিয়েছেন, মেয়াদ পিছিয়ে দিয়েছেন, তাই বলে ভাববেন না যে তিনি তাদের ব্যাপারে গাফিল। এ-ও ভাববেন না যে তিনি তাদের এমনিই ছেড়ে রেখেছেন, কাজের কোনো শাস্তি দেবেন না। প্রথমটা হতো না জানা। দ্বিতীয়টা হতো জেনেও ছেড়ে দেওয়া। দুটোরই জবাব তিনি দেন হিসাবের ছবি দিয়ে: বরং আল্লাহ তাদের বিরুদ্ধে সব হিসাব রাখছেন, একে একে পুরোটা গুনে রাখছেন।"
          },
          {
            "en": "Al-Baghawi's definition speaks of a human being, and that is worth staying with. People miss things. We sleep, we forget, we are told half a story, and a wrong done in a closed room may never reach anyone who could put it right. It is easy to carry that experience upward and imagine that what escaped us escaped Him. The verse stops the thought at its first step. It does not say that Allah will find out in the end. It says that He is not unaware now, while the wrong is being done.",
            "bn": "বাগাভীর সংজ্ঞায় কথাটা মানুষকে নিয়ে, আর এখানে একটু থামা দরকার। মানুষের চোখ এড়িয়ে যায় অনেক কিছু। আমরা ঘুমাই, ভুলে যাই, অর্ধেক কাহিনি শুনি। বন্ধ ঘরের ভেতরে হওয়া অন্যায়ের খবর হয়তো এমন কারও কাছে পৌঁছায়ই না, যে তার প্রতিকার করতে পারত। নিজেদের এই অভিজ্ঞতা আল্লাহর উপর চাপিয়ে দেওয়া সহজ: আমাদের চোখ এড়িয়েছে যা, তা বুঝি তাঁরও চোখ এড়িয়েছে। আয়াত ভাবনাটাকে গোড়াতেই থামিয়ে দেয়। বলে না যে আল্লাহ একদিন জেনে যাবেন। বলে, অন্যায়টা যখন হচ্ছে, তখনই তিনি বেখবর নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Wrong Is Meant Here?",
          "bn": "এখানে কার যুলমের কথা?"
        },
        "p": [
          {
            "en": "At-Tabari names them by where they stood: these idolaters of your people, he has the verse say to the Prophet ﷺ, who call you a liar and reject your prophethood. Al-Qurtubi reads the pronoun of yu'akhkhiruhum the same way, the idolaters of Makka, whose punishment He puts off. Al-Muyassar lists the deeds: denying him and the other messengers, harming the believers, and other sins besides. These readings tie the verse to the people who first opposed him.",
            "bn": "তাবারী তাদের চিনিয়ে দেন তাদের অবস্থান দিয়ে। তাঁর ব্যাখ্যায় নবী ﷺ-কে বলা হচ্ছে, এরা আপনার কওমের মুশরিক, যারা আপনাকে মিথ্যাবাদী বলে আর আপনার নবুয়ত মানে না। ইউআখখিরুহুম শব্দের 'তাদের' বলতে কুরতুবীও বোঝেন মক্কার মুশরিকদের, যাদের আযাব আল্লাহ পিছিয়ে দিচ্ছেন। মুয়াসসার কাজগুলোর তালিকা দেয়: তাঁকে আর অন্য রাসূলদের অস্বীকার করা, মুমিনদের কষ্ট দেওয়া, সেই সঙ্গে আরও গুনাহ। এসব ব্যাখ্যা আয়াতটিকে জুড়ে দেয় সেই লোকদের সঙ্গে, যারা প্রথম তাঁর বিরোধিতা করেছিল।"
          },
          {
            "en": "As-Sa'di opens the word out. Zulm here, he says, covers the wrong between a servant and his Lord and the wrong he does to Allah's servants. Ma'arif al-Qur'an, though it places the passage among the people of Makka, also speaks of all oppressors. Both readings are left standing. The verse itself says only az-zalimun, those who do wrong, and names no town. On as-Sa'di's reading, a wage held back or a good name damaged in conversation would come under its second kind. Those examples are ours; he gives the category.",
            "bn": "সা'দী শব্দটাকে ছড়িয়ে দেন। তাঁর মতে, এখানে যুলমের মধ্যে পড়ে বান্দা আর তার রবের মধ্যকার যুলম, আবার আল্লাহর বান্দাদের উপর করা যুলমও। মাআরিফুল কুরআন অংশটিকে মক্কাবাসীদের প্রসঙ্গে রাখলেও সব নিপীড়কের কথাই বলে। দুই ব্যাখ্যাই এখানে নিজ নিজ জায়গায় থাকল। আয়াত নিজে শুধু বলে আয-যালিমূন, যারা যুলম করে। কোনো শহরের নাম নেয় না। সা'দীর ব্যাখ্যা ধরলে কারও মজুরি আটকে রাখা, কিংবা কথায় কথায় কারও সুনাম নষ্ট করা পড়বে দ্বিতীয় ধরনের মধ্যে। উদাহরণগুলো আমাদের, তিনি দিয়েছেন শুধু শ্রেণিটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Time Given Is Not Approval",
          "bn": "সময় পাওয়া মানে সম্মতি নয়"
        },
        "p": [
          {
            "en": "Innama yu'akhkhiruhum: He only delays them. At-Tabari says what is delayed: their punishment, and the sending down of torment on them, until the Day of Resurrection. As-Sa'di describes how the delay looks from outside. Allah gives them respite, pours out provision for them, and leaves them to move about the lands safe and at ease. Nothing in this, he says, shows that their condition is good.",
            "bn": "ইন্নামা ইউআখখিরুহুম: তিনি তাদের কেবল সময় দিচ্ছেন। কী পিছিয়ে দেওয়া হচ্ছে, তাবারী তা বলে দেন: তাদের শাস্তি, তাদের উপর আযাব নামানো, কিয়ামতের দিন পর্যন্ত। বাইরে থেকে এই অবকাশ কেমন দেখায়, তার বর্ণনা দেন সা'দী। আল্লাহ তাদের সময় দেন, অঢেল রিযিক দেন, নিরাপদে নিশ্চিন্তে দেশে দেশে ঘুরে বেড়াতে দেন। তিনি বলেন, এর কোনোটাই প্রমাণ করে না যে তাদের অবস্থা ভালো।"
          },
          {
            "en": "What is the respite for? As-Sa'di says Allah gives the wrongdoer time so that he increases in sin, until, when He seizes him, He does not let him escape, and he recites 11:102 on the painful, severe seizure of towns that do wrong. Ma'arif al-Qur'an says that Allah gives them respite in His mercy and wisdom. The two explanations are set side by side here without weighing them. The reflection on 3:178 deals with the first at length.",
            "bn": "এই অবকাশ কিসের জন্য? সা'দী বলেন, আল্লাহ যালিমকে সময় দেন যাতে তার গুনাহ বাড়ে। শেষে যখন পাকড়াও করেন, তখন আর পালাতে দেন না। এরপর তিনি তিলাওয়াত করেন ১১:১০২, যেখানে আছে যালিম জনপদের উপর বেদনাদায়ক, কঠিন পাকড়াওয়ের কথা। মাআরিফুল কুরআন বলে, আল্লাহ তাদের অবকাশ দেন তাঁর রহমত আর হিকমত থেকে। দুটি ব্যাখ্যা এখানে পাশাপাশি রাখা হলো, কোনোটাকে ওজন করা হলো না। প্রথমটি নিয়ে বিস্তারিত কথা আছে ৩:১৭৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, and none gives an occasion for its revelation. As-Sa'di's words about no escape are close to a hadith in al-Bukhari, number 4686, which says that Allah gives the wrongdoer respite and does not release him once He takes him. That hadith ends with 11:102, not with this verse. Its full wording is in the reflection on 11:20.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। নাযিল হওয়ার কোনো উপলক্ষও কেউ উল্লেখ করেনি। পালাতে না দেওয়ার যে কথা সা'দী বলেছেন, তা বুখারীর একটি হাদীসের কাছাকাছি, নম্বর ৪৬৮৬। তাতে আছে, আল্লাহ যালিমকে অবকাশ দেন, আর একবার ধরলে তাকে ছাড়েন না। সেই হাদীস শেষ হয়েছে ১১:১০২ আয়াত দিয়ে, এ আয়াত দিয়ে নয়। পুরো ভাষ্যটি আছে ১১:২০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Lifted and Held Open",
          "bn": "উপরে তোলা, খোলা চোখ"
        },
        "p": [
          {
            "en": "Li-yawmin tashkhasu fihi al-absar: for a Day when eyes will stare. Al-Qurtubi gives al-Farra's gloss, that they do not close, from the terror of what they see that Day, and then explains the usage: when a gaze does this, it rises and strains upward. Al-Baghawi has both senses, first that the eyes do not close, then, under the words it is said, that they rise and leave their places. Al-Muyassar joins them: their eyes rise and do not shut. As-Sa'di says they do not blink.",
            "bn": "লিইয়াওমিন তাশখাসু ফীহিল আবসার: সেই দিন পর্যন্ত, যেদিন চোখ স্থির হয়ে যাবে। কুরতুবী ফাররার ব্যাখ্যা আনেন: সেদিন যা দেখবে তার আতঙ্কে চোখ বন্ধ হবে না। তারপর শব্দটার ব্যবহার বুঝিয়ে দেন: দৃষ্টির বেলায় এ কথা বললে বোঝায়, তা উপরে উঠে গেছে, টান টান হয়ে আছে। বাগাভীর কাছে দুটি অর্থই আছে। প্রথমে বলেন চোখ বন্ধ হবে না, তারপর 'বলা হয়' বলে আনেন, চোখ উপরে উঠে নিজের জায়গা থেকে সরে যাবে। মুয়াসসার দুটোকে এক করে: তাদের চোখ উপরে উঠবে, আর বুজবে না। সা'দী বলেন, পলক পড়বে না।"
          },
          {
            "en": "Whose eyes? The verse says only al-absar, the eyes. At-Tabari says the eyes of creation, and al-Qurtubi relays from Ibn 'Abbas (RA) that the eyes of all creatures will be fixed on the air that Day in their intense bewilderment. Qatada, in at-Tabari, says by Allah, their eyes stared, and al-Muyassar too has their eyes. The difference is left as it is. The reflection on 75:7 follows that dazzled sight further, and the rest of the scene belongs to 14:43.",
            "bn": "কার চোখ? আয়াত শুধু বলে আল-আবসার, চোখগুলো। তাবারী বলেন, সৃষ্টির চোখ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, সেদিন প্রচণ্ড দিশেহারা অবস্থায় সব সৃষ্টির চোখ শূন্যের দিকে স্থির হয়ে থাকবে। তাবারীর বর্ণনায় কাতাদা আল্লাহর কসম খেয়ে বলেন, তাদের চোখ স্থির হয়ে গেছে। মুয়াসসারও বলে তাদের চোখ। পার্থক্যটা যেমন আছে তেমনই রাখা হলো। ধাঁধিয়ে যাওয়া সেই দৃষ্টির কথা আরও আছে ৭৫:৭ আয়াতের আলোচনায়, আর দৃশ্যের বাকি অংশ ১৪:৪৩ আয়াতের।"
          },
          {
            "en": "One observation here is our own; the commentaries read here do not make it. In 21:97, too, eyes are staring, the eyes of those who disbelieved, and they cry out that they had been in ghafla of this, then add: rather, we were wrongdoers. Two more roots of 14:42 return there, that of ghafil in ghafla and that of az-zalimun in zalimin. The heedlessness that must never be supposed of Allah is what those people say of themselves. The reflection on 21:97 takes up their confession.",
            "bn": "এখানে একটা পর্যবেক্ষণ আমাদের নিজেদের, এখানে পড়া তাফসীরগুলো এ কথা বলে না। ২১:৯৭ আয়াতেও চোখ স্থির হয়ে আছে, যারা কুফরি করেছিল তাদের চোখ। তারা আর্তনাদ করে বলে, এ ব্যাপারে তারা গাফলাতে ছিল। তারপর যোগ করে: বরং আমরা যালিমই ছিলাম। ১৪:৪২ আয়াতের আরও দুটি ধাতু সেখানে ফিরে আসে: গাফিলের ধাতু গাফলাত শব্দে, আর আয-যালিমূনের ধাতু যালিমীন শব্দে। যে গাফলাতের কথা আল্লাহ সম্পর্কে কখনো ভাবাই যাবে না, ওই লোকেরা নিজেদের সম্পর্কে সেটাই বলে। তাদের সেই স্বীকারোক্তি নিয়ে কথা আছে ২১:৯৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Delay Still Runs",
          "bn": "অবকাশ ফুরানোর আগে"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes wrongdoers, their respite and the Day they are kept for, and it licenses nothing against any living person or community. No one may point at a neighbour's comfort and call it the delay, or at someone's ruin and call it the seizure. As-Sa'di says that ease does not prove a person's state is good. He does not say it proves the opposite, and neither does the verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যালিমদের কথা, তাদের পাওয়া অবকাশের কথা আর যে দিনের জন্য তাদের রেখে দেওয়া হচ্ছে তার কথা বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর আরাম দেখিয়ে কেউ বলতে পারে না, এ সেই অবকাশ। কারও সর্বনাশ দেখিয়েও বলতে পারে না, এ সেই পাকড়াও। সা'দী বলেছেন, আরামে থাকা ভালো অবস্থার প্রমাণ নয়। উল্টোটার প্রমাণ, এ কথা তিনি বলেননি, আয়াতও বলে না।"
          },
          {
            "en": "To the wronged, the verse gives what Maymun called comfort: the wrong is known, and it is counted. None of these commentaries turns that into a reason to stay silent or to give up a right. To the wrongdoer, the threat is spoken while there is still time. In 14:44 people beg on that Day for a little more of it. Whoever hears this verse today can return what was taken, ask pardon of the person who was hurt, and turn back to Allah.",
            "bn": "মাযলুমকে আয়াতটি দেয় সেই জিনিস, মাইমূন যাকে বলেছিলেন সান্ত্বনা: অন্যায়টা জানা আছে, আর তা গোনা হচ্ছে। এই তাফসীরগুলোর কোনোটিই একে চুপ করে থাকার বা নিজের হক ছেড়ে দেওয়ার কারণ বানায়নি। আর যালিমকে হুমকিটা শোনানো হচ্ছে সময় থাকতেই। ১৪:৪৪ আয়াতে মানুষ সেদিন আর একটু সময়ের জন্য মিনতি করবে। আজ যে এ আয়াত শুনছে, সে এখনো পারে যা নিয়েছিল তা ফিরিয়ে দিতে, যাকে কষ্ট দিয়েছিল তার কাছে মাফ চাইতে, আর তওবা করে আল্লাহর দিকে ফিরতে।"
          }
        ]
      }
    ]
  },
  "14:43": {
    "sections": [
      {
        "h": {
          "en": "Four Strokes of One Picture",
          "bn": "এক ছবির চার টান"
        },
        "p": [
          {
            "en": "Muhti'ina muqni'i ru'usihim, la yartaddu ilayhim tarfuhum, wa-af'idatuhum hawa': hastening, their heads raised, their glance not returning to them, and their hearts empty. The verse has nine Arabic words and does not begin a new sentence. 14:42 ended on a Day when eyes will stare, and these words go on describing the people in that scene: how they move, then the head, then the glance, then the heart. For three of the four, the commentators give more than one sense.",
            "bn": "মুহতিঈনা মুকনিঈ রুঊসিহিম, লা ইয়ারতাদ্দু ইলাইহিম তারফুহুম, ওয়া আফইদাতুহুম হাওয়া: তারা ছুটছে, মাথা উপরে তোলা, দৃষ্টি নিজেদের দিকে ফিরছে না, আর তাদের অন্তর শূন্য। আরবিতে আয়াতটি ৯ শব্দের, আর এখানে নতুন কোনো বাক্য শুরু হয়নি। ১৪:৪২ আয়াত শেষ হয়েছিল সেই দিনের কথায়, যেদিন চোখ স্থির হয়ে যাবে। সেই দৃশ্যের মানুষগুলোর কথাই এখানে এগোয়: প্রথমে তাদের চলা, তারপর মাথা, তারপর দৃষ্টি, শেষে অন্তর। এই চারটির তিনটিতেই তাফসীরকারেরা একটির বেশি অর্থ দিয়েছেন।"
          },
          {
            "en": "Who are they? The verse has only pronouns, their heads, their glance, their hearts, and names no one. Al-Muyassar supplies the word from 14:42: the Day the wrongdoers, az-zalimun, rise from their graves, hastening to answer the caller. Ibn Kathir says that Allah now mentions how they rise from their graves and come to the standing of the gathering. Whose wrong that word covers, and what the delay means, is discussed in the reflection on 14:42.",
            "bn": "এরা কারা? আয়াতে আছে শুধু সর্বনাম: তাদের মাথা, তাদের দৃষ্টি, তাদের অন্তর। কারও নাম নেই। মুয়াসসার শব্দটা নিয়ে আসে ১৪:৪২ আয়াত থেকে: যেদিন আয-যালিমূন, অর্থাৎ যালিমরা, কবর থেকে উঠবে, আহ্বানকারীর ডাকে সাড়া দিতে ছুটবে। ইবন কাসীর বলেন, তারা কীভাবে কবর থেকে উঠে হাশরের ময়দানে দাঁড়াতে আসবে, আল্লাহ এবার সে কথা বলছেন। যালিম বলতে কাদের বোঝায়, আর অবকাশেরই বা অর্থ কী, সে আলোচনা ১৪:৪২ আয়াতের লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Running, or Staring?",
          "bn": "ছুটছে, নাকি তাকিয়ে আছে?"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over muhti'in. Some said: hurrying. He brings this from Sa'id ibn Jubayr, who named a gait, nasalan, a trot or something short of a trot, the narrator being unsure which, and who added that they trot while looking. Qatada said it in a single word, hurrying, and in another report: setting off, making for the caller. Al-Qurtubi lists al-Hasan together with these two. Ibn Kathir, as-Sa'di and al-Muyassar explain the word as hurrying as well.",
            "bn": "তাবারী শুরুতেই জানিয়ে দেন, মুহতিঈন শব্দের অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। একদল বলেছেন: তারা ছুটছে। তাবারী এ কথা আনেন সাঈদ ইবন জুবাইর থেকে। তিনি নাসালান নামে এক রকম চলনের কথা বলেন, যা দুলকি চালে দৌড়, কিংবা তার চেয়ে একটু ধীর। কোনটি, তা নিয়ে বর্ণনাকারীর সন্দেহ ছিল। সাঈদ আরও বলেন, তারা দৌড়াবে তাকিয়ে থাকা অবস্থায়। কাতাদা এক শব্দে বলেছেন, ছুটছে। আরেক বর্ণনায় বলেছেন, রওনা দিয়েছে আহ্বানকারীকে লক্ষ্য করে। কুরতুবী এই দুজনের সঙ্গে হাসানের নামও রাখেন। ইবন কাসীর, সা'দী আর মুয়াসসারও শব্দটির অর্থ করেন ছুটে চলা।"
          },
          {
            "en": "Others said: keeping the gaze fixed. At-Tabari reports from Ibn 'Abbas (RA) that ihta' is looking without blinking, from ad-Dahhak that it is an intense look that does not blink, and from Mujahid that their gaze is constant. The reports from Abu d-Duha and Tamim ibn Hadhlam use a rarer word, tahmij, and the first adds that it is lasting and unblinking. Al-Qurtubi records a gloss of the muhti' as one who looks in lowliness and humility, again without blinking, and names Ibn 'Abbas (RA) for it.",
            "bn": "অন্যরা বলেছেন: তারা একটানা তাকিয়ে আছে। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন, ইহতা মানে পলক না ফেলে তাকানো। দাহহাক বলেন, এমন তীব্র দৃষ্টি যাতে পলক পড়ে না। মুজাহিদ বলেন, তাদের দৃষ্টি একটানা। আবুদ দুহা আর তামীম ইবন হাযলামের বর্ণনায় এসেছে কম চেনা একটি শব্দ, তাহমীজ। প্রথম বর্ণনায় সঙ্গে আছে, তা একটানা, তাতে পলক পড়ে না। কুরতুবী একটি ব্যাখ্যা আনেন, যেখানে মুহতি সেই ব্যক্তি, যে হীন ও বিনীত হয়ে তাকায়। এখানেও পলক পড়ে না, আর কথাটির সঙ্গে তিনি ইবন আব্বাস (রাঃ)-এর নাম বলেন।"
          },
          {
            "en": "A third reading has a single holder in the commentaries read here. Ibn Zayd said the muhti' is the one who does not raise his head; at-Tabari and al-Qurtubi both report it from him. The next two words of the verse speak of heads raised, and at-Tabari reports from the same Ibn Zayd that the muqni' is the one who does raise his head. Neither commentator explains how the two sayings fit together.",
            "bn": "তৃতীয় ব্যাখ্যাটি এখানে পড়া তাফসীরগুলোতে একজনেরই। ইবন যায়দ বলেন, মুহতি সেই ব্যক্তি, যে মাথা তোলে না। তাবারী ও কুরতুবী দুজনেই তাঁর নামে এ কথা আনেন। আয়াতের পরের দুই শব্দে আছে মাথা তোলার কথা। তাবারী সেই ইবন যায়দ থেকেই আনেন, মুকনি হলো যে মাথা তোলে। দুটি কথা কীভাবে মেলে, দুই তাফসীরকারের কেউ তা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed by Arab Usage",
          "bn": "আরবদের ব্যবহারে যাচাই"
        },
        "p": [
          {
            "en": "At-Tabari does not settle this first dispute with the formal verdict he gives later in the verse. He makes a remark about usage: in the speech of the Arabs, ihta' in the sense of hurrying is better known, ashhar, than in the sense of a constant gaze, and he cites two lines of poetry for hurrying. Al-Qurtubi relays something close from an-Nahhas: what is known in the language is that ahta'a is said of someone who hurries.",
            "bn": "আয়াতের শেষ দিকে তাবারী যেমন স্পষ্ট রায় দেন, এই প্রথম মতভেদে তেমন কিছু দেননি। তিনি বলেন শব্দের ব্যবহারের কথা: আরবদের ভাষায় ইহতা শব্দটি একটানা তাকিয়ে থাকার চেয়ে ছুটে চলার অর্থেই বেশি পরিচিত, আশহার। ছুটে চলার পক্ষে তিনি দুটি কবিতার চরণও আনেন। কুরতুবী নাহহাস থেকে কাছাকাছি একটি কথা আনেন: ভাষায় চেনা ব্যবহার হলো, কেউ ছুটলে তাকে বলা হয় আহতাআ।"
          },
          {
            "en": "Al-Qurtubi then gives Abu 'Ubayd's view that both may be meant at once, hurrying with a constant gaze. Sa'id ibn Jubayr's words had already joined them. Al-Baghawi, after quoting both glosses, describes the sense of ihta' through what such people miss: they do not turn right or left, and do not know where their feet are falling. The word occurs in 54:8 and 70:36 too. The reflection on 54:8 follows the root further.",
            "bn": "কুরতুবী এরপর আবূ উবাইদের মত আনেন: দুটো অর্থ একসঙ্গেও হতে পারে, অর্থাৎ একটানা তাকিয়ে থেকে ছুটে চলা। সাঈদ ইবন জুবাইরের কথায় দুটো আগেই মিলে গিয়েছিল। বাগাভী দুটি ব্যাখ্যা উদ্ধৃত করে ইহতার অর্থ বোঝান অন্যভাবে, তাদের কী খেয়াল থাকে না তা দিয়ে: তারা ডানে-বাঁয়ে ফেরে না, পা কোথায় পড়ছে তা-ও জানে না। শব্দটি ৫৪:৮ আর ৭০:৩৬ আয়াতেও আছে। ৫৪:৮ আয়াতের আলোচনা এর ধাতু নিয়ে আরও এগোয়।"
          },
          {
            "en": "The verse does not say what they are hurrying towards. Qatada, as-Sa'di and al-Muyassar supply the caller, and Ibn Kathir brings other verses beside it: 54:8, 20:108 to 20:111, and 70:43. Each of those scenes has its own reflection, as does 54:7, where the eyes are lowered. What belongs to 14:43 is its order: it begins with movement and ends, two short phrases later, at the heart.",
            "bn": "কিসের দিকে তারা ছুটছে, আয়াত তা বলে না। কাতাদা, সা'দী আর মুয়াসসার সেখানে আহ্বানকারীর কথা বলেন। ইবন কাসীর পাশে রাখেন অন্য কয়েকটি আয়াত: ৫৪:৮, ২০:১০৮ থেকে ২০:১১১, আর ৭০:৪৩। প্রতিটি দৃশ্যের নিজের আলোচনা আছে, ৫৪:৭ আয়াতেরও, যেখানে চোখ নত। ১৪:৪৩ আয়াতের নিজস্ব দিক হলো এর ক্রম: শুরু চলা দিয়ে, তারপর ছোট দুটি কথা পেরিয়ে শেষ অন্তরে এসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aqna'a, Up or Down",
          "bn": "আকনাআ: উপরে, না নিচে"
        },
        "p": [
          {
            "en": "Muqni'i ru'usihim: raising their heads. At-Tabari gives only this meaning, and brings it from Ibn 'Abbas (RA), Mujahid, ad-Dahhak, Qatada, Sa'id ibn Jubayr and Ibn Zayd. He supports it with two lines of poetry. Al-Qurtubi and al-Baghawi add al-Qutabi's definition, in which the muqni' raises his head and turns his gaze to what is in front of him.",
            "bn": "মুকনিঈ রুঊসিহিম: মাথা উপরে তুলে। তাবারী শুধু এই অর্থটিই দেন, আর তা আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক, কাতাদা, সাঈদ ইবন জুবাইর ও ইবন যায়দ থেকে। পক্ষে তিনি দুটি কবিতার চরণও আনেন। কুরতুবী ও বাগাভী কুতাবীর সংজ্ঞা যোগ করেন: মুকনি সেই ব্যক্তি, যে মাথা তোলে আর সামনে যা আছে তার দিকে দৃষ্টি ফেরায়।"
          },
          {
            "en": "Al-Qurtubi also records, under the words it is said, the opposite: lowering their heads. He quotes al-Mahdawi that aqna'a is said of raising the head and also of bending it down in abasement and submission, and that the verse can bear both. He names al-Mubarrad for this as well, and then notes that the first view is better known in the language. Both senses are left here as he reports them.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে উল্টো অর্থটাও লেখেন: মাথা নিচু করে। তিনি মাহদাবীর কথা আনেন, আকনাআ বলা হয় মাথা তুললে, আবার হীন ও অনুগত হয়ে মাথা নোয়ালেও, আর আয়াতে দুটো অর্থই চলে। এ মতের সঙ্গে তিনি মুবাররাদের নামও নেন। তারপর জানান, ভাষায় প্রথম মতটিই বেশি চেনা। দুটি অর্থই এখানে তাঁর বর্ণনামতো রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Tarf Means a Look",
          "bn": "তারফ মানে দৃষ্টি কেন"
        },
        "p": [
          {
            "en": "La yartaddu ilayhim tarfuhum: their glance does not come back to them. At-Tabari explains that their sight does not return to them because of the intensity of the looking, and reports from Ibn 'Abbas (RA) that their eyes are fixed. Al-Qurtubi explains the noun: tarafa is said when a man closes one eyelid upon the other, and looking came to be called tarf because it happens with that. Ibn Kathir's gloss suits the definition, for he says they go on looking and do not blink for a moment.",
            "bn": "লা ইয়ারতাদ্দু ইলাইহিম তারফুহুম: তাদের দৃষ্টি তাদের দিকে ফিরে আসে না। তাবারী বলেন, এত তীব্রভাবে তাকিয়ে থাকে যে চোখ আর তাদের দিকে ফেরে না। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন, তাদের চোখ স্থির হয়ে আছে। কুরতুবী শব্দটা খুলে বলেন। এক পাতা আরেক পাতার উপর বন্ধ করলে বলা হয় তারাফা। তাকানোর সঙ্গে পলকের এই ওঠানামা থাকে বলেই দৃষ্টির নাম হয়েছে তারফ। ইবন কাসীরের ব্যাখ্যা এর সঙ্গে মেলে। তিনি বলেন, তারা একটানা তাকিয়ে থাকবে, এক মুহূর্তের জন্যও পলক ফেলবে না।"
          },
          {
            "en": "What does such a gaze take in? Al-Muyassar says they see nothing, because of the terror of that standing. Al-Baghawi says that what lies before them has occupied them. Al-Hasan, quoted by at-Tabari, al-Qurtubi and al-Baghawi, speaks of people in general: on the Day of Resurrection their faces are towards the sky, and no one looks at anyone else. Hadiths on the gathering say something close to that last clause. The reflection on 80:37 quotes them, and none of the commentaries read here attaches one to this verse.",
            "bn": "এমন দৃষ্টিতে কী ধরা পড়ে? মুয়াসসার বলে, সেই দাঁড়ানোর ভয়ে তারা কিছুই দেখবে না। বাগাভী বলেন, সামনে যা আছে তা-ই তাদের ব্যস্ত করে রেখেছে। তাবারী, কুরতুবী আর বাগাভী তিনজনই হাসানের একটি উক্তি আনেন, যাতে কথাটা সাধারণভাবে মানুষকে নিয়ে: কিয়ামতের দিন মানুষের মুখ থাকবে আকাশের দিকে, কেউ কারও দিকে তাকাবে না। হাশরের কিছু হাদীসে এই শেষ কথাটির কাছাকাছি বক্তব্য আছে। ৮০:৩৭ আয়াতের আলোচনায় সেগুলো উদ্ধৃত হয়েছে। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে সেগুলোর একটিও জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hawa' in Three Accounts",
          "bn": "হাওয়া নিয়ে তিন কথা"
        },
        "p": [
          {
            "en": "Wa-af'idatuhum hawa': and their hearts are hawa'. Here at-Tabari records a second dispute, with three answers. The first is emptiness. Murra said the hearts are torn through and retain nothing; one version adds, of good. Ibn 'Abbas (RA) said there is nothing of good in them, so they are like a ruin. Mujahid compared them to a house with nothing in it, of which people say, it is only hawa'. Ibn Zayd said there is no reason in them and no benefit, and Abu Salih said, nothing of good.",
            "bn": "ওয়া আফইদাতুহুম হাওয়া: আর তাদের অন্তর হাওয়া। এখানে তাবারী দ্বিতীয় একটি মতভেদ লেখেন, তাতে তিনটি উত্তর। প্রথমটি শূন্যতা। মুররা বলেন, সেই অন্তর ছিদ্র হয়ে গেছে, কিছুই ধরে রাখে না। এক বর্ণনায় আছে, ভালো কিছুই ধরে রাখে না। ইবন আব্বাস (রাঃ) বলেন, তাতে ভালো বলতে কিছু নেই, তাই তা পোড়ো জায়গার মতো। মুজাহিদ তুলনা দেন এমন ঘরের সঙ্গে, যাতে কিছুই নেই। লোকে সে ঘর নিয়ে বলে, এ তো শুধু হাওয়া। ইবন যায়দ বলেন, তাতে না আছে বুদ্ধি, না কোনো উপকার। আবূ সালিহ বলেন, ভালো কিছুই নেই।"
          },
          {
            "en": "The second answer is restlessness. Sa'id ibn Jubayr said the hearts move about inside them, with no place where they can settle, and al-Baghawi carries his words too. The third is that the hearts have left their places and risen to the throat. At-Tabari reports it from Abu d-Duha and Qatada, and al-Qurtubi from as-Suddi. The Qur'an itself speaks of hearts at the throats in 33:10 and 40:18, and the reflections there ask whether it is literal. In this verse the phrase is the commentators', not the text's.",
            "bn": "দ্বিতীয় উত্তর অস্থিরতা। সাঈদ ইবন জুবাইর বলেন, অন্তর তাদের ভেতরে এদিক-ওদিক করবে, স্থির হওয়ার জায়গা পাবে না। বাগাভীও তাঁর এ কথা আনেন। তৃতীয় উত্তর হলো, অন্তর নিজের জায়গা ছেড়ে গলা পর্যন্ত উঠে এসেছে। তাবারী এটি আনেন আবুদ দুহা আর কাতাদা থেকে, কুরতুবী আনেন সুদ্দী থেকে। অন্তর গলায় উঠে আসার কথা কুরআন নিজেই বলেছে ৩৩:১০ আর ৪০:১৮ আয়াতে। কথাটা আক্ষরিক কি না, সে প্রশ্ন ওই দুই আয়াতের আলোচনায় আছে। আর এ আয়াতে কথাটা তাফসীরকারদের, আয়াতের নিজের শব্দ নয়।"
          },
          {
            "en": "This time at-Tabari chooses openly. The first of these sayings, he writes, is the most correct: the hearts are empty, with nothing of good in them, and understand nothing, because the Arabs call every hollow, empty thing hawa'. Two lines of poetry follow as evidence. Al-Baghawi has the same usage from al-Akhfash, and his text adds that the space between sky and earth is called hawa' because it is empty. The preference is his own; this article takes no side.",
            "bn": "এবার তাবারী খোলাখুলি একটি মত বেছে নেন। তাঁর কাছে প্রথম কথাটিই সবচেয়ে সঠিক: অন্তর শূন্য, তাতে ভালো কিছু নেই, আর তা কিছুই বোঝে না। কারণ আরবরা ফাঁপা ও খালি সব জিনিসকেই হাওয়া বলে। প্রমাণ হিসেবে তিনি দুটি কবিতার চরণ আনেন। বাগাভী এই একই ব্যবহার আনেন আখফাশ থেকে। তাঁর লেখায় আরও আছে, আকাশ আর পৃথিবীর মাঝের জায়গাটাকেও হাওয়া বলা হয়, কারণ তা খালি। এ পছন্দ তাবারীর নিজের। এ লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Empty of What, Full of What",
          "bn": "কী নেই, কী আছে"
        },
        "p": [
          {
            "en": "Others join what at-Tabari keeps apart. Ibn Kathir says the hearts are empty, with nothing in them, from so much fear, and then brings Qatada and a group for the view that their places are vacant because the hearts have risen. As-Sa'di agrees that they have risen, but adds something no one else here says: they are full, of every worry, grief, sorrow and unease. On his reading, then, hawa' is not numbness.",
            "bn": "তাবারী যা আলাদা রাখেন, অন্যরা তা মিলিয়ে দেন। ইবন কাসীর বলেন, প্রচণ্ড ভয়ে অন্তর খালি, তাতে কিছুই নেই। তারপর কাতাদা ও আরও কয়েকজনের মত আনেন: অন্তর উপরে উঠে গেছে বলেই তার জায়গাটা ফাঁকা। সা'দীও বলেন অন্তর উঠে এসেছে, তবে এমন একটি কথা যোগ করেন যা এখানে আর কেউ বলেননি: সেই অন্তর সব রকম দুশ্চিন্তা, দুঃখ, শোক আর অস্থিরতায় ভরা। তাঁর ব্যাখ্যা ধরলে হাওয়া মানে অনুভূতি হারানো নয়।"
          },
          {
            "en": "Al-Qurtubi places another heart beside these. In 28:10 the heart of the mother of Musa (AS) became farigh, empty, which he explains as empty of everything except concern for Musa. That verse goes on to say that Allah made her heart firm. So an emptied heart is not, by itself, a verdict on anyone. A person whose heart feels bare from grief, illness or fear for a child is not being described by 14:43.",
            "bn": "কুরতুবী এর পাশে আরেকটি অন্তরের কথা রাখেন। ২৮:১০ আয়াতে মূসা (আঃ)-এর মায়ের অন্তর হয়ে গিয়েছিল ফারিগ, খালি। কুরতুবীর ব্যাখ্যায়, মূসার চিন্তা ছাড়া আর সবকিছু থেকে খালি। সেই আয়াতেই এরপর আছে, আল্লাহ তাঁর অন্তরকে দৃঢ় করে দিয়েছিলেন। তাই অন্তর খালি হয়ে যাওয়া মানেই কারও বিরুদ্ধে রায় নয়। শোকে, অসুখে বা সন্তানের চিন্তায় যার অন্তর ফাঁকা লাগে, ১৪:৪৩ আয়াত তার বর্ণনা দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts That Can Still Lean",
          "bn": "যে অন্তর এখনো ঝুঁকতে পারে"
        },
        "p": [
          {
            "en": "The surah has spoken of af'ida before. In 14:37 Ibrahim (AS) prays that the hearts of some people lean, tahwi, towards his offspring. Explaining that verb there, al-Qurtubi mentions a she-camel running so hard that she seems to be in the hawa', the hollow, of a well. Setting his remark beside the hawa' of this verse is our own step, not a commentator's, and we claim no shared meaning. There, hearts lean towards something. Here, they are called hawa'. In the life between, a heart learns what to lean towards.",
            "bn": "আফইদা, অর্থাৎ অন্তরের কথা এ সূরায় আগেও এসেছে। ১৪:৩৭ আয়াতে ইবরাহীম (আঃ) দোয়া করেন, কিছু মানুষের অন্তর যেন তাঁর বংশধরদের দিকে ঝোঁকে, তাহওয়ী। সেখানে ক্রিয়াটি বোঝাতে কুরতুবী এমন এক উটনীর কথা বলেন, যে এত জোরে ছোটে যেন সে কুয়ার হাওয়ায়, অর্থাৎ কুয়ার ফাঁকা গহ্বরে আছে। তাঁর এ কথা এই আয়াতের হাওয়া শব্দের পাশে রাখা আমাদের নিজেদের কাজ, কোনো তাফসীরকারের নয়। দুটির অর্থ এক, এমন দাবিও আমরা করছি না। সেখানে অন্তর কোনো কিছুর দিকে ঝোঁকে। এখানে অন্তরকে বলা হলো হাওয়া। মাঝখানের এই জীবনে অন্তর শেখে কোন দিকে ঝুঁকতে হয়।"
          },
          {
            "en": "This has to be said plainly. The verse describes wrongdoers on the Day of Resurrection, and it licenses nothing against any living person or community. It gives no one the right to look at a neighbour's face, fear or confusion and read a judgement there. The commentaries read here attach no hadith of the Prophet ﷺ to it and give no occasion for its revelation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনে যালিমদের অবস্থার বর্ণনা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর মুখ, ভয় বা দিশেহারা ভাব দেখে তার ভেতর রায় পড়ে নেওয়ার অধিকারও কাউকে দেয় না। এখানে পড়া তাফসীরগুলো এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি, নাযিল হওয়ার কোনো উপলক্ষও বলেনি।"
          },
          {
            "en": "The next verse, 14:44, opens with a command to warn people, and a warning is given to those who can still act on it. Whoever is reading this has that time now. In 39:53 Allah tells His servants who have gone to excess against themselves not to despair of His mercy, for He forgives all sins. So a heart that seems empty tonight can still be brought to Him, with a prayer, a wrong put right, and a plain request to be forgiven.",
            "bn": "পরের আয়াত ১৪:৪৪ শুরু হয় মানুষকে সতর্ক করার আদেশ দিয়ে। আর সতর্ক তো তাকেই করা হয়, যার এখনো কিছু করার আছে। যিনি এ লেখা পড়ছেন, তাঁর হাতে সেই সময় এখন আছে। ৩৯:৫৩ আয়াতে আল্লাহ তাঁর সেই বান্দাদের ডাকেন, যারা নিজেদের উপর বাড়াবাড়ি করেছে। বলেন, তাঁর রহমত থেকে নিরাশ না হতে, কারণ তিনি সব গুনাহ মাফ করেন। তাই আজ রাতে যে অন্তর খালি মনে হয়, তাকেও তাঁর কাছে আনা যায়: নামাযে দাঁড়িয়ে, একটা অন্যায় শুধরে নিয়ে, আর সোজা কথায় মাফ চেয়ে।"
          }
        ]
      }
    ]
  },
  "14:44": {
    "sections": [
      {
        "h": {
          "en": "The Scene Becomes a Warning",
          "bn": "দৃশ্য থেকে সতর্কবাণী"
        },
        "p": [
          {
            "en": "Wa-andhiri an-nasa yawma ya'tihimu al-'adhab: and warn the people of the Day the punishment comes to them. The two verses before it drew that Day as a scene: eyes that stare, heads raised, hearts left empty. This verse turns the scene into a message for whoever hears it. Ibn Kathir makes the link in so many words: because of the severity of what Allah had told about them, He said to His Messenger, warn the people. Ma'arif al-Qur'an reads the order the same way: once the shape of what is coming has been stated, the address turns to the Prophet ﷺ.",
            "bn": "ওয়া আনযিরিন নাসা ইয়াওমা ইয়া'তীহিমুল আযাব: আর মানুষকে সেই দিনের ব্যাপারে সতর্ক করুন, যেদিন তাদের উপর আযাব আসবে। আগের দুই আয়াতে সেই দিনটা আঁকা হয়েছিল একটা দৃশ্যের মতো: স্থির চোখ, উঁচু মাথা, শূন্য হৃদয়। এ আয়াত সেই দৃশ্যকে শ্রোতার জন্য বার্তায় বদলে দেয়। ইবন কাসীর যোগসূত্রটা স্পষ্ট করে বলেন: তাদের ব্যাপারে আল্লাহ যে ভয়াবহ খবর দিয়েছেন, তার কঠোরতার কারণেই তিনি তাঁর রাসূলকে বললেন, মানুষকে সতর্ক করুন। মাআরিফুল কুরআনও ক্রমটা এভাবেই পড়ে। যা আসছে তার চেহারা বলে দেওয়ার পর সম্বোধন ঘুরে যায় নবী ﷺ-এর দিকে।"
          },
          {
            "en": "Who are the people to be warned? At-Tabari answers broadly: warn, O Muhammad, the people to whom I sent you calling to Islam, of what is coming down on them on the day Allah's punishment reaches them at the Resurrection. Al-Muyassar keeps almost the same wording, the people to whom I sent you. Al-Qurtubi relays from Ibn 'Abbas a narrower reading: the people of Mecca were meant. Ibn 'Abbas names the audience the verse first reached; at-Tabari's wording reaches everyone the call was sent to. The verse itself says only an-nas, the people.",
            "bn": "কাদের সতর্ক করতে বলা হচ্ছে? তাবারীর উত্তর ব্যাপক। হে মুহাম্মাদ, যাদের কাছে আমি আপনাকে ইসলামের দিকে আহ্বানকারী করে পাঠিয়েছি, সেই মানুষদের সতর্ক করুন, কিয়ামতে যেদিন আল্লাহর আযাব আসবে সেদিন তাদের উপর কী নেমে আসছে সে ব্যাপারে। মুয়াসসার প্রায় একই কথা রাখে: যাদের কাছে আমি আপনাকে পাঠিয়েছি। কুরতুবী ইবন আব্বাস (রাঃ) থেকে একটি সংকীর্ণ পাঠ বর্ণনা করেন: এখানে উদ্দেশ্য মক্কাবাসী। ইবন আব্বাস (রাঃ) সেই শ্রোতাদের নাম বলছেন, যাদের কাছে আয়াতটি প্রথম পৌঁছেছিল। তাবারীর ভাষা পৌঁছে যায় তাদের সবার কাছে, যাদের কাছে দাওয়াত পাঠানো হয়েছে। আয়াত নিজে শুধু বলে আন-নাস, মানুষ।"
          },
          {
            "en": "Qatadah, in at-Tabari, fixes the time of the warning rather than of the Day: warn them in this world, before the punishment comes to them. Al-Qurtubi asks why the Day is named by its punishment when it is also the day of reward, and answers that the sentence comes out as a threat to the one who disobeys. As-Sa'di widens the task: describe that state to them, and warn them away from the deeds that make the punishment due. A warning, on his reading, is more than a picture of the end; it also names the road that leads there.",
            "bn": "কাতাদা, তাবারীর বর্ণনায়, দিনটার নয়, সতর্ক করার সময়টা ঠিক করে দেন: দুনিয়াতেই তাদের সতর্ক করুন, আযাব আসার আগে। কুরতুবী একটা প্রশ্ন তোলেন। সেদিন তো পুরস্কারেরও দিন, তবু দিনটাকে আযাবের নামে ডাকা হলো কেন? তাঁর উত্তর: কথাটা এসেছে নাফরমানের প্রতি হুমকি হিসেবে। সা'দী কাজটাকে আরও বড় করে দেখেন। তাদের সামনে সেই অবস্থার বর্ণনা দিন, আর যে আমলগুলো আযাব অবধারিত করে, সেগুলো থেকে তাদের সাবধান করুন। তাঁর পাঠে সতর্কবাণী শুধু শেষ পরিণতির ছবি নয়। কোন পথ সেখানে নিয়ে যায়, সেটাও দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day, or Its Sight",
          "bn": "কোন দিন, কোন মুহূর্ত"
        },
        "p": [
          {
            "en": "Most of the commentators fetched here name the Day outright. Mujahid, in at-Tabari's chain through Ibn Jurayj, says: the Day of Resurrection. At-Tabari's own gloss places Allah's punishment at the Resurrection. Al-Qurtubi says it is the Day of Resurrection, meaning, make them fear that day, and al-Baghawi and al-Muyassar say the same. On this reading the plea in the verse is spoken after the world has closed, by people who have already met what they denied, and who now ask to go back to a place that has ended.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তার বেশিরভাগই দিনটার নাম সরাসরি বলে দেয়। ইবন জুরাইজ হয়ে তাবারীর সনদে মুজাহিদ বলেন: কিয়ামতের দিন। তাবারীর নিজের ব্যাখ্যাতেও আল্লাহর আযাব আসছে কিয়ামতে। কুরতুবী বলেন, এ হলো কিয়ামতের দিন, মানে সেই দিনের ভয় তাদের মনে ঢুকিয়ে দিন। বাগাভী ও মুয়াসসারও একই কথা বলেন। এই পাঠে আয়াতের মিনতিটা উচ্চারিত হয় দুনিয়ার পাট চুকে যাওয়ার পর। যারা অস্বীকার করেছিল, তারা তখন তার মুখোমুখি হয়ে গেছে, আর চাইছে এমন জায়গায় ফিরে যেতে, যার পালা শেষ।"
          },
          {
            "en": "Ibn Kathir frames the moment by what the speakers see: Allah tells of the words of those who wronged themselves when they behold the punishment with their own eyes. He then sets this plea beside others like it. Two are made at death: 23:99 and 23:100, and 63:10. The next, 32:12, he introduces as Allah telling of them in the state of their gathering; then come 6:27 and 6:28, held over the Fire, and 35:37, crying out within it. He lines them up side by side and does not say which of them this verse belongs with.",
            "bn": "ইবন কাসীর মুহূর্তটাকে চেনান বক্তারা কী দেখছে তা দিয়ে। যারা নিজেদের উপর যুলম করেছিল, আযাব নিজের চোখে দেখার সময় তারা কী বলবে, আল্লাহ সেই খবর দিচ্ছেন। তারপর তিনি এই মিনতির পাশে এর মতো আরও কয়েকটি রাখেন। দুটি মিনতি মৃত্যুর সময়ের: ২৩:৯৯ ও ২৩:১০০, আর ৬৩:১০। পরেরটি ৩২:১২, যার আগে তিনি বলেন, হাশরের ময়দানে তাদের অবস্থার কথা আল্লাহ জানাচ্ছেন। তারপর আসে ৬:২৭ ও ৬:২৮, যেখানে তাদের জাহান্নামের সামনে দাঁড় করানো হয়েছে, আর ৩৫:৩৭, যেখানে তারা তার ভেতরে আর্তনাদ করছে। সবগুলো তিনি পাশাপাশি সাজিয়ে দেন। এ আয়াত এর কোনটির সঙ্গে যায়, সে কথা আলাদা করে বলেন না।"
          },
          {
            "en": "Al-Qurtubi also relays, from al-Bayhaqi, a report from Muhammad ibn Ka'b al-Qurazi that places this plea among several made by the people of the Fire, and adds that Ibn al-Mubarak gave it at greater length. It is the saying of a Successor, not words of the Prophet ﷺ, and al-Qurtubi attaches no grading to it, so it is only mentioned here and nothing is built on it. None of the tafsirs fetched for this verse attaches a sound hadith to it.",
            "bn": "কুরতুবী বায়হাকী থেকে মুহাম্মাদ ইবন কা'ব আল-কুরাযীর একটি বর্ণনাও আনেন। তাতে এই মিনতিকে জাহান্নামবাসীদের কয়েকটি মিনতির একটি হিসেবে রাখা হয়েছে। কুরতুবী আরও বলেন, ইবনুল মুবারক এটি আরও দীর্ঘ আকারে এনেছেন। কথাটা একজন তাবেয়ীর, নবী ﷺ-এর বাণী নয়, আর কুরতুবী এর কোনো মান উল্লেখ করেননি। তাই এখানে শুধু উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হলো না। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Their Wrong Was",
          "bn": "তাদের যুলমটা কী ছিল"
        },
        "p": [
          {
            "en": "Fa-yaqulu alladhina zalamu: then those who did wrong will say. The commentators give the wrong a content. At-Tabari: those who disbelieved in their Lord, and by that wronged their own selves. Al-Baghawi says it with a single word, ashraku, they associated partners with Allah. Al-Muyassar: those who wronged themselves through disbelief. As-Sa'di is the widest: wrong by disbelief, by denial, and by kinds of disobedience, and he adds that they speak in regret for what they did. Ibn Kathir uses the fuller phrase that 14:45 itself has: those who wronged themselves.",
            "bn": "ফা ইয়াকূলুল্লাযীনা যালামূ: তখন যারা যুলম করেছিল তারা বলবে। তাফসীরকারেরা যুলমটার ভেতরের কথা খুলে বলেন। তাবারী বলেন, এরা নিজেদের রবকে অস্বীকার করেছিল, আর তা করে নিজেদেরই উপর যুলম করেছিল। বাগাভী এক শব্দে বলেন: আশরাকূ, তারা শিরক করেছিল। মুয়াসসার বলে, যারা কুফর করে নিজেদের উপর যুলম করেছিল। সা'দীর ব্যাখ্যা সবচেয়ে বিস্তৃত: কুফর, মিথ্যা প্রতিপন্ন করা আর নানা রকম নাফরমানির যুলম। তিনি যোগ করেন, নিজেদের কাজের জন্য অনুতপ্ত হয়েই তারা এ কথা বলবে। ইবন কাসীর সেই পূর্ণ শব্দবন্ধটা ব্যবহার করেন, যা ১৪:৪৫ আয়াতেই আছে: যারা নিজেদের উপর যুলম করেছিল।"
          },
          {
            "en": "At-Tabari pauses on the grammar of fa-yaqulu. The verb is in the indicative, he says, because it is joined to ya'tihim, the punishment comes to them; it is not the answer to the command, warn. Had it been that answer, both the indicative and the subjunctive would have been allowed, and he cites a line of verse for the second. The point is small, but it keeps the order of the sentence clear. On his parsing, their speaking is tied to the coming of the punishment, not to the warning they were given.",
            "bn": "ফা ইয়াকূলু শব্দের ব্যাকরণে তাবারী একটু থামেন। তাঁর মতে ক্রিয়াটির শেষে পেশ, কারণ এটি জুড়ে আছে ইয়া'তীহিম শব্দের সঙ্গে, অর্থাৎ আযাব তাদের কাছে আসবে। 'সতর্ক করুন' আদেশের জবাব হিসেবে এটি আসেনি। জবাব হলে পেশ ও যবর দুটোই চলত, আর যবরের পক্ষে তিনি একটি কবিতার চরণ উদ্ধৃত করেন। বিষয়টা ছোট, কিন্তু বাক্যের ক্রমটা এতে পরিষ্কার থাকে। তাঁর বিশ্লেষণে তাদের এই কথা বলাটা বাঁধা আছে আযাব আসার সঙ্গে, তাদের যে সতর্ক করা হয়েছিল তার সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Put Us Off a Little",
          "bn": "আর একটু সময় দাও"
        },
        "p": [
          {
            "en": "Rabbana akhkhirna ila ajalin qarib: our Lord, delay us to a near term. Read with 14:42, the verb lands heavily. There Allah said innama yu'akhkhiruhum: He only delays them for a Day when eyes will stare. The same Arabic root, a-kh-r, now returns in their own mouths. The delay they had was given until that Day; on that Day they ask for another. The verse does not comment on the echo. It lets the two verbs stand two verses apart and leaves the listener to hear them together.",
            "bn": "রাব্বানা আখখিরনা ইলা আজালিন কারীব: হে আমাদের রব, আমাদের একটা কাছের মেয়াদ পর্যন্ত সময় দাও। ১৪:৪২ আয়াতের সঙ্গে মিলিয়ে পড়লে ক্রিয়াটা ভারী হয়ে বাজে। সেখানে আল্লাহ বলেছিলেন, ইন্নামা ইউআখখিরুহুম: তিনি তাদের সময় দিচ্ছেন শুধু সেই দিন পর্যন্ত, যেদিন চোখ স্থির হয়ে যাবে। আরবিতে একই ধাতু, আ-খ-র, এবার ফিরে আসে তাদের নিজেদের মুখে। যে অবকাশ তারা পেয়েছিল, তা ছিল সেই দিন পর্যন্ত। আর সেই দিনে এসে তারা চাইছে আরেকটা অবকাশ। আয়াত এই প্রতিধ্বনি নিয়ে কিছু বলে না। দুই আয়াতের ব্যবধানে দুটি ক্রিয়া রেখে দেয়, শ্রোতা নিজেই মিলিয়ে শুনুক।"
          },
          {
            "en": "The commentators gloss the request in plain terms. At-Tabari: delay Your punishment from us and give us respite. Al-Qurtubi, al-Baghawi and al-Muyassar all render it amhilna, grant us time. But time for what, and where? Mujahid, through at-Tabari, says the near term is a span from the world in which they would act. Al-Baghawi says outright that this is their asking to be returned to the world: send us back to it. Al-Qurtubi: they asked to go back to the world when the truth had appeared in the Hereafter.",
            "bn": "তাফসীরকারেরা অনুরোধটা সহজ ভাষায় খুলে বলেন। তাবারী: আমাদের থেকে তোমার আযাব পিছিয়ে দাও, আমাদের অবকাশ দাও। কুরতুবী, বাগাভী আর মুয়াসসার সবাই এর অর্থ করেন আমহিলনা, আমাদের সময় দাও। কিন্তু কিসের জন্য সময়, আর কোথায়? তাবারীর বর্ণনায় মুজাহিদ বলেন, কাছের মেয়াদ মানে দুনিয়ার এমন একটা সময়, যাতে তারা আমল করবে। বাগাভী সরাসরি বলেন, এ হলো দুনিয়ায় ফেরত পাঠানোর আবেদন: আমাদের সেখানে ফিরিয়ে দাও। কুরতুবী বলেন, আখিরাতে সত্য প্রকাশ হয়ে যাওয়ার পর তারা দুনিয়ায় ফিরে যাওয়ার আবদার করেছিল।"
          },
          {
            "en": "As-Sa'di reads the plea as a return too: send us back to the world, for we have now seen. Then he adds the phrase that carries the weight of the verse: they are asking for the return at a time that is not its time, fi ghayri waqtiha. Ma'arif al-Qur'an pictures them left with no choice but to call their Lord for more time, to go back to the world they knew and this time say yes to the call of the prophets. The plea is reasonable in its form. It comes at the wrong hour.",
            "bn": "সা'দীও মিনতিটাকে ফিরে যাওয়ার আবেদন হিসেবেই পড়েন: আমাদের দুনিয়ায় ফিরিয়ে দাও, এখন তো আমরা দেখে নিয়েছি। তারপর তিনি এমন একটি কথা যোগ করেন, যাতে আয়াতের পুরো ভার এসে পড়ে: তারা ফিরে যেতে চাইছে অসময়ে, ফী গাইরি ওয়াকতিহা। মাআরিফুল কুরআনের ছবিতে তাদের হাতে তখন আর কোনো উপায় নেই। রবের কাছে আরও সময় চাওয়া ছাড়া কিছুই করার থাকে না, যাতে চেনা দুনিয়ায় ফিরে গিয়ে এবার নবীদের ডাকে সাড়া দিতে পারে। চাওয়াটা চেহারায় যুক্তিসংগত। শুধু সময়টা ভুল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Pledges Offered at the Gate",
          "bn": "দরজায় দাঁড়িয়ে দুই ওয়াদা"
        },
        "p": [
          {
            "en": "Nujib da'wataka wa-nattabi' ar-rusul: we will answer Your call and follow the messengers. At-Tabari unfolds both halves. Answer Your call: the call of truth, so that we believe in You and associate nothing with You. Follow the messengers: we will affirm Your messengers and follow them in what You called us to, obedience to You and following Your command. Al-Muyassar puts it in two short verbs: we will believe in You and affirm Your messengers. Al-Qurtubi names the call in a single phrase: to Islam.",
            "bn": "নুজিব দা'ওয়াতাকা ওয়া নাত্তাবি'ইর রুসুল: আমরা তোমার ডাকে সাড়া দেব আর রাসূলদের অনুসরণ করব। তাবারী দুটি অংশই খুলে বলেন। তোমার ডাকে সাড়া দেব মানে সত্যের ডাকে সাড়া দেব, তোমার উপর ঈমান আনব, তোমার সঙ্গে কাউকে শরীক করব না। রাসূলদের অনুসরণ করব মানে তোমার রাসূলদের সত্য বলে মানব, আর তুমি যার দিকে ডেকেছ, অর্থাৎ তোমার আনুগত্য আর তোমার হুকুম মেনে চলা, তাতে তাঁদের পেছনে চলব। মুয়াসসার কথাটা দুই ক্রিয়ায় বলে দেয়: আমরা তোমার উপর ঈমান আনব, তোমার রাসূলদের সত্য বলে মানব। কুরতুবী ডাকটার নাম বলেন এক কথায়: ইসলামের দিকে।"
          },
          {
            "en": "As-Sa'di recalls whose call it was: Allah calls to the Abode of Peace, in the wording of 10:25. Then he judges the pledge itself. All of it is said only to escape the painful punishment; otherwise they are liars in this promise. He quotes 6:28 for it: were they sent back, they would return to what they were forbidden. Ibn Kathir cites the same passage, 6:27 and 6:28, among his parallels, though he does not apply it to this pledge in words of his own. The promise is answered in the verse, not accepted.",
            "bn": "ডাকটা কার ছিল, সা'দী তা মনে করিয়ে দেন: আল্লাহ ডাকেন দারুস সালামের দিকে, ১০:২৫ আয়াতের ভাষায়। তারপর তিনি ওয়াদাটারই বিচার করেন। এসব কথা শুধু যন্ত্রণাদায়ক আযাব থেকে ছাড়া পাওয়ার জন্য। নইলে এই ওয়াদায় তারা মিথ্যাবাদী। এর পক্ষে তিনি ৬:২৮ উদ্ধৃত করেন: তাদের ফিরিয়ে দিলেও যা থেকে নিষেধ করা হয়েছিল, তারা আবার তা-ই করত। ইবন কাসীরও তাঁর তুলনীয় আয়াতগুলোর মধ্যে এই অংশ, ৬:২৭ ও ৬:২৮, এনেছেন। তবে নিজের ভাষায় তিনি একে এই ওয়াদার উপর প্রয়োগ করেননি। আয়াতে ওয়াদাটা গৃহীত হয় না, তার জবাব আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oath Brought Back",
          "bn": "ফিরিয়ে আনা কসম"
        },
        "p": [
          {
            "en": "Awa-lam takunu aqsamtum min qabl: had you not sworn before? The verse does not name who answers. Ibn Kathir does: Allah said, refuting them in this saying of theirs. Ma'arif al-Qur'an likewise has the answer come from Allah Ta'ala. Al-Qurtubi and al-Baghawi keep the verse's reticence with a passive, fa-yujabun, and they are answered. Al-Muyassar and as-Sa'di also use the passive, and both name its tone: it is said to them in rebuke.",
            "bn": "আওয়া লাম তাকূনূ আকসামতুম মিন কাবল: তোমরা কি আগে কসম খাওনি? জবাবটা কে দিচ্ছেন, আয়াত তা বলে না। ইবন কাসীর বলেন: তাদের এই কথার খণ্ডন করে আল্লাহ বললেন। মাআরিফুল কুরআনও বলে, জবাব আসবে আল্লাহ তাআলার পক্ষ থেকে। কুরতুবী আর বাগাভী আয়াতের এই নীরবতাটুকু রেখে দেন কর্মবাচ্যে: ফা ইউজাবূন, তখন তাদের জবাব দেওয়া হবে। মুয়াসসার আর সা'দীও কর্মবাচ্য রাখেন, তবে সুরটা চিনিয়ে দেন: ভর্ৎসনা করে তাদের বলা হবে।"
          },
          {
            "en": "Min qabl, before: in the abode of the world, say al-Qurtubi and al-Baghawi; before this state, says Ibn Kathir. Which oath? Al-Qurtubi gives two attributions. Mujahid: the oath of Quraysh that they would not be raised. Ibn Jurayj: what Allah relates of them in 16:38, that they swore by Allah their strongest oaths that Allah will not raise anyone who dies. Al-Baghawi and Ibn Kathir quote 16:38 here too. Ibn Kathir then closes the reply in his own words: so taste this for that. As-Sa'di adds: your breaking of your oaths has now become clear, and your lying in what you claim.",
            "bn": "মিন কাবল, আগে: কুরতুবী আর বাগাভী বলেন, দুনিয়ার জীবনে। ইবন কাসীর বলেন, এই অবস্থায় আসার আগে। কোন কসম? কুরতুবী দুজনের কথা আনেন। মুজাহিদ বলেন, এ হলো কুরাইশের কসম যে তাদের আর ওঠানো হবে না। ইবন জুরাইজ বলেন, এ সেই কসম যার কথা আল্লাহ ১৬:৩৮ আয়াতে জানিয়েছেন: তারা আল্লাহর নামে কঠিনতম কসম খেয়ে বলেছিল, যে মারা যায় আল্লাহ তাকে আর জীবিত করবেন না। বাগাভী আর ইবন কাসীরও এখানে ১৬:৩৮ উদ্ধৃত করেন। ইবন কাসীর জবাবটা শেষ করেন নিজের ভাষায়: তবে এর বদলে এবার এটার স্বাদ নাও। সা'দী যোগ করেন: কসম ভাঙার কথা এখন তোমাদের সামনে স্পষ্ট, আর তোমাদের দাবির মিথ্যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Oath Denied",
          "bn": "কসমে কী অস্বীকার ছিল"
        },
        "p": [
          {
            "en": "Ma lakum min zawal: there would be no zawal for you. What did the oath deny? Mujahid's reading, relayed by both Ibn Kathir and al-Qurtubi, glosses zawal as intiqal, moving: no moving from the world to the Hereafter, which al-Qurtubi explains as, you will not be raised or gathered. Al-Baghawi: no passing from it, the world, meaning you will not be raised. Al-Muyassar and as-Sa'di give the same sense, a denial of the move from this life to the next.",
            "bn": "মা লাকুম মিন যাওয়াল: তোমাদের কোনো যাওয়াল নেই। কসমে আসলে কী অস্বীকার করা হয়েছিল? মুজাহিদের পাঠ ইবন কাসীর ও কুরতুবী দুজনেই আনেন। তিনি যাওয়ালের অর্থ করেন ইনতিকাল, স্থানান্তর: দুনিয়া থেকে আখিরাতে কোনো যাত্রা নেই। কুরতুবী এর ব্যাখ্যা দেন এভাবে: তোমাদের আর ওঠানো হবে না, একত্র করাও হবে না। বাগাভী বলেন, দুনিয়া থেকে কোনো বিদায় নেই, অর্থাৎ তোমাদের পুনরুত্থান হবে না। মুয়াসসার আর সা'দীও একই অর্থ দেন। এই জীবন থেকে পরের জীবনে যাওয়ার কথাটাই তারা অস্বীকার করেছিল।"
          },
          {
            "en": "Ibn Kathir's own gloss is broader: you used to swear, before this state, that there was no passing for you from what you were in, and that there was no return and no recompense. On this gloss the oath denies change itself, and the denial of the Resurrection comes with it. Ma'arif al-Qur'an takes that line further: you swore that your wealth and power would never part from you, that you would go on living in the world in comfort forever, and you rejected the idea of living again.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা আরও ব্যাপক। এই অবস্থার আগে তোমরা কসম খেয়ে বলতে, যে অবস্থায় আছ তা থেকে তোমাদের কোনো সরে যাওয়া নেই, কোনো ফিরে আসা নেই, কোনো প্রতিদানও নেই। এই ব্যাখ্যায় কসমটা অস্বীকার করে পরিবর্তনকেই, আর তার সঙ্গে আসে পুনরুত্থানের অস্বীকার। মাআরিফুল কুরআন কথাটা আরও এগিয়ে নেয়। তোমরা কসম খেয়েছিলে, তোমাদের ধনসম্পদ আর ক্ষমতা কখনো হাতছাড়া হবে না, দুনিয়ায় আরামে চিরকাল এভাবেই থাকবে। আর আবার জীবিত হওয়ার কথাটাই তোমরা নাকচ করেছিলে।"
          },
          {
            "en": "Al-Qurtubi, after Mujahid's reading, records a second interpretation without naming who held it: no zawal, that is, from the punishment. He does not expand it. These readings are kept here as each commentator gives them, without choosing between them. Most of them share one thread: the oath denied that the life they knew would ever end, and the Day of the verse is where that denial is answered.",
            "bn": "মুজাহিদের পাঠের পর কুরতুবী দ্বিতীয় একটি ব্যাখ্যা লেখেন, কার মত তা না বলে: কোনো যাওয়াল নেই, অর্থাৎ আযাব থেকে। এর বেশি তিনি খোলেন না। প্রত্যেক তাফসীরকার যেভাবে বলেছেন, পাঠগুলো এখানে সেভাবেই রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না। তবে বেশিরভাগ পাঠে একটা সুতো মিলে যায়। তাদের কসম অস্বীকার করেছিল যে চেনা জীবনটার কখনো শেষ আছে। আর আয়াতের সেই দিনেই সেই অস্বীকারের জবাব আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Delay Is Ours",
          "bn": "অবকাশ যখন হাতে"
        },
        "p": [
          {
            "en": "The reply does not end with the oath. In the translation used here it runs on through 14:45: you lived in the dwellings of those who wronged themselves, and it became clear to you how We dealt with them. Then 14:46 turns to their plotting. Those verses carry their own discussion. This verse describes what it describes, deniers on the Day of punishment, and licenses nothing against any living person or community, nor does it place anyone in this world beyond the call.",
            "bn": "কসমের কথায় জবাব শেষ হয় না। এখানে ব্যবহৃত অনুবাদে তা ১৪:৪৫ পর্যন্ত গড়ায়: তোমরা তো তাদের বাসভূমিতেই বাস করেছিলে, যারা নিজেদের উপর যুলম করেছিল, আর তোমাদের কাছে স্পষ্ট হয়ে গিয়েছিল তাদের সঙ্গে আমি কী করেছি। তারপর ১৪:৪৬ আয়াত ফেরে তাদের চক্রান্তের দিকে। সেসব আয়াতের আলোচনা আলাদা। এ আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: আযাবের দিনে অস্বীকারকারীদের অবস্থা। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। দুনিয়ার কাউকে দাওয়াতের নাগালের বাইরে বলেও ঘোষণা করে না।"
          },
          {
            "en": "Qatadah's gloss is the one that turns the verse toward the reader: warn them in this world, before the punishment comes. Mujahid described what they would beg for as a span of the world in which to act. That span is the life of whoever reads the verse now. The two pledges they would make, to answer the call and to follow the messengers, can still be kept today, in prayer and obedience, while the delay is a gift and not yet a plea.",
            "bn": "কাতাদার ব্যাখ্যাই আয়াতটাকে পাঠকের দিকে ফিরিয়ে দেয়: দুনিয়াতেই তাদের সতর্ক করুন, আযাব আসার আগে। মুজাহিদ বলেছিলেন, তারা মিনতি করবে দুনিয়ার এমন একটা সময়ের জন্য, যাতে আমল করা যায়। সেই সময়টাই তো আজ যে আয়াতটা পড়ছে তার জীবন। তারা যে দুটি ওয়াদা করবে, ডাকে সাড়া দেওয়া আর রাসূলদের অনুসরণ, আজও তা রক্ষা করা যায়, নামাযে আর আনুগত্যে। অবকাশটা এখনো একটা দান, মিনতি হয়ে ওঠেনি।"
          }
        ]
      }
    ]
  },
  "14:46": {
    "sections": [
      {
        "h": {
          "en": "Whose Plot, Against Whom",
          "bn": "কার চক্রান্ত, কার বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Wa-qad makaru makrahum, wa-'inda llahi makruhum, wa-in kana makruhum li-tazula minhu l-jibal: and they had plotted their plot, and with Allah is their plot, even if their plot were such that mountains would move from it. The verse follows 14:44 and 14:45, where those who once swore they would never decline are reminded that they lived in the dwellings of peoples who wronged themselves. At-Tabari opens his comment exactly there: these who wronged themselves, in whose homes you settled after them, had plotted their plot.",
            "bn": "ওয়া কাদ মাকারূ মাকরাহুম, ওয়া ইনদাল্লাহি মাকরুহুম, ওয়া ইন কানা মাকরুহুম লিতাযূলা মিনহুল জিবাল: তারা তাদের চক্রান্ত করেছিল, আর তাদের চক্রান্ত আল্লাহর কাছে, যদিও তাদের চক্রান্ত এমন হয় যে তাতে পাহাড় সরে যায়। আয়াতটি এসেছে ১৪:৪৪ ও ১৪:৪৫-এর পরে। সেখানে যারা একদিন কসম খেয়ে বলেছিল তাদের কোনো পতন নেই, তাদের মনে করিয়ে দেওয়া হচ্ছে: তোমরা তো নিজেদের উপর যুলমকারী জাতিগুলোর ঘরবাড়িতেই বাস করেছিলে। তাবারী তাঁর আলোচনা ঠিক সেখান থেকেই শুরু করেন। যারা নিজেদের উপর যুলম করেছিল, যাদের পরে তোমরা তাদের ঘরে এসে বসত গড়েছ, তারাই তাদের চক্রান্ত করেছিল।"
          },
          {
            "en": "What was the plot? Al-Qurtubi answers from Ibn 'Abbas and others: they plotted by associating partners with Allah, denying the messengers and stubborn opposition. As-Sa'di says the plotters are those who denied the messengers, and their plot was whatever their will reached and their power allowed. Ma'arif al-Qur'an offers two possibilities without choosing: the plots of peoples destroyed in the past, such as Nimrud, Pharaoh, 'Ad and Thamud, or the far-reaching conspiracies of the idolaters of Arabia against the Prophet ﷺ, all of them foiled.",
            "bn": "চক্রান্তটা কী ছিল? কুরতুবী ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে জবাব দেন: আল্লাহর সঙ্গে শরীক করা, রসূলদের মিথ্যা বলা আর জেদ ধরে বিরোধিতা করা, এই ছিল তাদের চক্রান্ত। সা'দী বলেন, চক্রান্তকারীরা হলো রসূলদের অস্বীকারকারীরা। তাদের ইচ্ছা যতদূর পৌঁছেছে আর সামর্থ্য যতটা দিয়েছে, ততটাই তারা করেছে। মাআরিফুল কুরআন দুটি সম্ভাবনা রাখে, কোনোটিকে বেছে নেয় না। হতে পারে এ অতীতে ধ্বংস হওয়া জাতিগুলোর চক্রান্ত, যেমন নমরূদ, ফিরআউন, আদ ও সামূদ। আবার হতে পারে নবী ﷺ-এর বিরুদ্ধে আরবের মুশরিকদের গভীর ষড়যন্ত্র, যার সবই আল্লাহ ব্যর্থ করে দিয়েছেন।"
          },
          {
            "en": "Al-Muyassar is the most specific: the idolaters devised evil against the Messenger ﷺ, planning to kill him. So the commentators divide. At-Tabari, by his opening, has the past nations in view; as-Sa'di speaks of the deniers of the messengers in general; al-Muyassar points to the plot against the Prophet ﷺ; Ma'arif keeps both the past nations and the idolaters of Arabia open. The verse itself names no one. These readings are set side by side here, and this article does not choose among them.",
            "bn": "মুয়াসসার সবচেয়ে নির্দিষ্ট করে বলে: মুশরিকরা রসূল ﷺ-কে হত্যার ফন্দি করে তাঁর বিরুদ্ধে অনিষ্টের আয়োজন করেছিল। তাহলে তাফসীরকারদের মধ্যে ভাগ আছে। তাবারীর শুরুর কথায় চোখ অতীতের জাতিগুলোর দিকে। সা'দী বলেন সাধারণভাবে রসূলদের অস্বীকারকারীদের কথা। মুয়াসসার দেখায় নবী ﷺ-এর বিরুদ্ধে ষড়যন্ত্রের দিকে। মাআরিফুল কুরআন অতীতের জাতি আর আরবের মুশরিক, দুটোই খোলা রাখে। আয়াত নিজে কারও নাম নেয় না। এখানে মতগুলো পাশাপাশি রাখা হলো, এ লেখা কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, Encircled and Repaid",
          "bn": "জানা, ঘেরা, প্রতিদানের অপেক্ষায়"
        },
        "p": [
          {
            "en": "Wa-'inda llahi makruhum: and with Allah is their plot. As-Sa'di reads the phrase as encompassing: Allah surrounds their plot in knowledge and in power, and so it came back upon them. He brings in 35:43, that the evil plot encloses none but its own people. Al-Muyassar says much the same in fewer words: their plot is with Allah, He encompasses it, and it has returned on them. On this reading the phrase is not a delay but a containment: the scheme never left the space where Allah sees and rules.",
            "bn": "ওয়া ইনদাল্লাহি মাকরুহুম: আর তাদের চক্রান্ত আল্লাহর কাছে। সা'দী কথাটা বোঝেন ঘিরে রাখার অর্থে। আল্লাহ জ্ঞানে ও ক্ষমতায় তাদের চক্রান্ত ঘিরে রেখেছেন, তাই তা ফিরে এসেছে তাদেরই উপর। এখানে তিনি ৩৫:৪৩ টেনে আনেন: মন্দ চক্রান্ত তার হোতাদেরই ঘিরে ধরে। মুয়াসসারও কম কথায় প্রায় একই কথা বলে: তাদের চক্রান্ত আল্লাহর কাছে, তিনি তা ঘিরে রেখেছেন, আর তা তাদের দিকেই ফিরে গেছে। এই পড়ায় বাক্যটি দেরির কথা বলে না, বলে আটকে রাখার কথা। ফন্দিটা কখনো সেই সীমা পেরোয়নি, যেখানে আল্লাহ দেখেন আর আল্লাহই হুকুম চালান।"
          },
          {
            "en": "Others hear recompense in it. Al-Baghawi glosses the phrase in two words: the recompense of their plot. Al-Qurtubi relays two options from al-Qushayri: Allah knows it and will therefore repay them, or the recompense of their plot is with Allah, with the word recompense left unsaid. At-Tabari joins knowledge and punishment: with Allah is the knowledge of their shirk and of what they fabricated against Him, and He will punish them with the punishment they deserve. Knowledge, power and repayment are layers of one short phrase.",
            "bn": "কেউ কেউ এতে প্রতিদানের কথা শোনেন। বাগাভী দুই শব্দে ব্যাখ্যা দেন: তাদের চক্রান্তের প্রতিফল। কুরতুবী কুশাইরীর দুটি ব্যাখ্যা উদ্ধৃত করেন। একটি হলো, আল্লাহ তা জানেন, তাই তাদের প্রতিফল দেবেন। অন্যটি হলো, তাদের চক্রান্তের প্রতিফল আল্লাহর কাছে, 'প্রতিফল' শব্দটি উহ্য। তাবারী জ্ঞান আর শাস্তি একসঙ্গে জোড়েন: তাদের শিরক আর আল্লাহর নামে বানানো মিথ্যার জ্ঞান আল্লাহর কাছে, আর তিনি তাদের প্রাপ্য শাস্তিই তাদের দেবেন। ছোট্ট এক বাক্যে তাই তিন স্তর: জ্ঞান, ক্ষমতা আর প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Li-Tazula or La-Tazulu",
          "bn": "লিতাযূলা, নাকি লাতাযূলু"
        },
        "p": [
          {
            "en": "The last clause turns on the vowel of a single letter. The general body of readers of the Hijaz, Madina and Iraq, at-Tabari reports, read li-tazula, the first lam under kasra and the verb in the subjunctive. Al-Qurtubi calls it the lam of denial, and the clause then negates: their plot was not such that mountains would move from it. Al-Kisa'i read la-tazulu, opening the first lam and giving the verb damma. Al-Qurtubi names Ibn Muhaysin and Ibn Jurayj with him, and at-Tabari and Ibn Kathir report that Mujahid recited it this way.",
            "bn": "শেষ বাক্যটির অর্থ ঘুরে যায় একটিমাত্র অক্ষরের হরকতে। তাবারী জানান, হিজায, মদীনা ও ইরাকের অধিকাংশ কারী পড়েছেন লিতাযূলা। প্রথম লামে যের, ক্রিয়াটি যবরযুক্ত। কুরতুবী একে বলেন অস্বীকারের লাম। তখন বাক্যটি না-বাচক হয়: তাদের চক্রান্ত এমন ছিল না যে তাতে পাহাড় সরে যাবে। কিসাঈ পড়েছেন লাতাযূলু, প্রথম লামে যবর আর ক্রিয়ায় পেশ দিয়ে। কুরতুবী তাঁর সঙ্গে ইবন মুহাইসিন ও ইবন জুরাইজের নাম নেন। তাবারী আর ইবন কাসীর জানান, মুজাহিদও এভাবে পড়তেন।"
          },
          {
            "en": "On that second reading, al-Qurtubi explains, in is lightened from inna and the lam is a lam of emphasis, lam al-ibtida', and the sense becomes a magnifying of their plot: it grew so great that the mountains almost moved from it. At-Tabari prefers the first reading and gives two reasons. Were the first lam opened, the sentence would say their plot moved the mountains, yet had the mountains moved they would not stand firm, and their standing shows they did not. And the authoritative readers agree on the first. Al-Qurtubi and al-Baghawi, by contrast, set out both readings with their meanings and reject neither.",
            "bn": "কুরতুবী বুঝিয়ে দেন, এই দ্বিতীয় পড়ায় 'ইন' হলো 'ইন্না'-র হালকা রূপ, আর লামটি জোর দেওয়ার লাম, লামুল ইবতিদা। তখন অর্থ দাঁড়ায় চক্রান্তের বিশালতা বোঝানো: তা এত বড় হয়ে উঠেছিল যে পাহাড় প্রায় সরে যাচ্ছিল। তাবারী প্রথম পড়াটিকে বেছে নেন, কারণ দেখান দুটি। প্রথম লামে যবর দিলে বাক্য বলবে, তাদের চক্রান্ত পাহাড় সরিয়ে দিয়েছে। কিন্তু পাহাড় সরে গেলে তা অটল থাকত না, আর পাহাড় আজও স্থির, অর্থাৎ সরেনি। দ্বিতীয় কারণ, নির্ভরযোগ্য কারীরা প্রথম পড়াতেই একমত। কুরতুবী আর বাগাভী অবশ্য দুই পড়াই অর্থসহ তুলে ধরেন, কোনোটিকে বাতিল করেন না।"
          },
          {
            "en": "A third wording, wa-in kada makruhum, their plot nearly, with dal in place of nun, is reported from 'Ali and Ibn Mas'ud by al-Baghawi and from 'Umar and Ubayy by Ibn Kathir, and Qatada says it stood in Ibn Mas'ud's copy, as at-Tabari relays. It is not the text of the mushaf. At-Tabari says it may not be recited, since the mushafs are written with nun and no one may alter their script. Al-Qurtubi relays Abu Bakr al-Anbari: a report carrying it is no argument against the Muslims' mushaf. It is noted here only as a non-canonical reading.",
            "bn": "তৃতীয় আরেকটি শব্দরূপ আছে: ওয়া ইন কাদা মাকরুহুম, অর্থাৎ তাদের চক্রান্ত প্রায়। এতে নূনের জায়গায় দাল। বাগাভী এটি আলী (রাঃ) ও ইবন মাসঊদ (রাঃ) থেকে উল্লেখ করেন, ইবন কাসীর উমর (রাঃ) ও উবাই (রাঃ) থেকে। তাবারীর বর্ণনায় কাতাদা বলেন, ইবন মাসঊদের মুসহাফে এভাবেই ছিল। তবে এটি মুসহাফের পাঠ নয়। তাবারী সাফ বলেন, এভাবে তিলাওয়াত করা জায়েয নয়, কারণ মুসহাফে লেখা আছে নূন দিয়ে, আর সেই লিপি বদলানোর অধিকার কারও নেই। কুরতুবী আবু বকর আল-আনবারীর কথা আনেন: এমন শব্দরূপ বহনকারী কোনো বর্ণনা মুসলমানদের মুসহাফের বিপক্ষে দলিল হতে পারে না। এখানে এটি শুধু মুসহাফের বাইরের এক পাঠ হিসেবে উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Frail to Shift a Hill",
          "bn": "পাহাড় নাড়ানোর জোর নেই"
        },
        "p": [
          {
            "en": "On the majority reading, in means ma, not. Ibn Kathir reports from Ibn 'Abbas, through al-'Awfi: their plot was not such that the mountains would move from it, and he says al-Hasan al-Basri said the same. At-Tabari's chains to al-Hasan carry sharper wording: their plot was feebler and weaker than that mountains should move from it; and in another, it was too slight and small before Allah for that. Al-Muyassar: their plot would move neither mountains nor anything else, because of its weakness and frailty.",
            "bn": "অধিকাংশের পড়ায় 'ইন' মানে 'মা', অর্থাৎ না। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তাদের চক্রান্ত এমন ছিল না যে তাতে পাহাড় সরে যাবে। তিনি জানান, হাসান বসরীও একই কথা বলেছেন। হাসানের কাছে পৌঁছানো তাবারীর সনদগুলোতে কথাটা আরও ধারালো। একটিতে আছে, তাদের চক্রান্ত এতই নড়বড়ে আর দুর্বল যে তাতে পাহাড় সরার প্রশ্নই ওঠে না। আরেকটিতে আছে, আল্লাহর কাছে তা এত তুচ্ছ আর ছোট যে তাতে পাহাড় নড়ে না। মুয়াসসার বলে, দুর্বলতা আর ভঙ্গুরতার কারণে তাদের চক্রান্ত পাহাড় তো দূরের কথা, কিছুই নড়াতে পারত না।"
          },
          {
            "en": "At-Tabari then reads the whole verse in this light. Those who wronged themselves associated partners with their Lord and fabricated lies against Him; with Allah is the knowledge of that, and He will punish them for it; and their shirk and fabrication were not such as to move the mountains. They harmed no one but themselves, and the evil they intended came back on them alone. Ibn Kathir sets this beside 17:37, where the arrogant walker is told he will never tear the earth apart nor reach the mountains in height.",
            "bn": "তারপর তাবারী এই আলোয় পুরো আয়াতটি পড়েন। যারা নিজেদের উপর যুলম করেছিল, তারা তাদের রবের সঙ্গে শরীক করেছে আর তাঁর নামে মিথ্যা বানিয়েছে। আল্লাহর কাছে তার জ্ঞান আছে, আর তিনি এর শাস্তি দেবেন। তাদের শিরক আর মিথ্যা বানানো এমন কিছু ছিল না যে তাতে পাহাড় সরে যাবে। ক্ষতি তারা করেছে শুধু নিজেদেরই, আর যে অনিষ্ট তারা চেয়েছিল তা ফিরে এসেছে কেবল তাদেরই উপর। ইবন কাসীর এর পাশে রাখেন ১৭:৩৭। সেখানে দম্ভভরে হাঁটা মানুষকে বলা হয়েছে, তুমি কখনো মাটি ফাটিয়ে দিতে পারবে না, উচ্চতায় পাহাড়ের সমানও হতে পারবে না।"
          },
          {
            "en": "Al-Qurtubi counts five places in the Qur'an where in carries the sense of ma: this verse, 10:94, 21:17, 43:81 and 46:26. At-Tabari carries the same list from al-Hasan, who named four, with 10:94 added in a second report through 'Amr ibn Asbat. The list matters for this reading because it shows the particle doing the same work elsewhere. Read this way, the verse does not measure the plot against the mountains so much as belittle it: the most these people could devise was never in the same scale as what Allah has set firm.",
            "bn": "কুরতুবী গুনে দেখান, কুরআনে পাঁচটি জায়গায় 'ইন' এসেছে 'মা' অর্থে: এই আয়াত, ১০:৯৪, ২১:১৭, ৪৩:৮১ আর ৪৬:২৬। তাবারীও একই তালিকা আনেন হাসান থেকে। হাসান বলেছিলেন চারটি জায়গার কথা, আর আমর ইবন আসবাতের সূত্রে আরেক বর্ণনায় যোগ হয়েছে ১০:৯৪। এই পড়ার জন্য তালিকাটা গুরুত্বপূর্ণ, কারণ এতে দেখা যায় শব্দটি অন্য জায়গাতেও একই কাজ করছে। এভাবে পড়লে আয়াতটি চক্রান্তকে পাহাড়ের সঙ্গে মাপে না, বরং তাকে তুচ্ছ করে দেখায়। এই লোকেরা সর্বোচ্চ যা ফাঁদতে পেরেছে, আল্লাহ যা অটল করে রেখেছেন তার পাল্লায় তা কখনো ওঠেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy Enough to Shake Peaks",
          "bn": "পাহাড় টলানোর মতো ভারী"
        },
        "p": [
          {
            "en": "As-Sa'di takes the clause the other way. The plot of the disbelievers against the truth and against whoever brought it was, for its sheer size, such that the firmly anchored mountains would move from their places because of it. He glosses it with 71:22, they plotted a tremendous plot, one beyond measuring, and adds that Allah turned their scheming back into their own throats. Ma'arif al-Qur'an reads it in the same direction: their plots were so precise and deadly that they would have made mountains back away, yet nothing worked against Allah's perfect power.",
            "bn": "সা'দী বাক্যটিকে নেন উল্টো দিকে। সত্যের বিরুদ্ধে আর সত্য যিনি নিয়ে এসেছেন তাঁর বিরুদ্ধে কাফিরদের চক্রান্ত এত বিশাল ছিল যে তার ধাক্কায় মাটিতে গেঁথে থাকা পাহাড়ও জায়গা থেকে সরে যেত। তিনি এর ব্যাখ্যায় আনেন ৭১:২২: তারা ভয়ানক এক চক্রান্ত করেছিল, যার মাপ করা যায় না। তারপর যোগ করেন, আল্লাহ তাদের ফন্দি তাদেরই গলায় ফিরিয়ে দিয়েছেন। মাআরিফুল কুরআনও একই দিকে পড়ে। তাদের ষড়যন্ত্র ছিল এত সূক্ষ্ম আর মারাত্মক যে পাহাড়ও জায়গা ছেড়ে পিছিয়ে যেত। তবু আল্লাহর পূর্ণ ক্ষমতার সামনে কিছুই কাজে আসেনি।"
          },
          {
            "en": "Al-Baghawi gives this sense for al-Kisa'i's reading: even if their plot grew great enough to reach the point of moving mountains, they could not remove the affair of Muhammad ﷺ. Al-Qurtubi says the same, that it was a great plot by which mountains would move, but Allah protected His Messenger ﷺ. He too cites 71:22, and adds a note on the language: the mountains do not move, but this is how speech magnifies a thing. So the two readings meet. One says the plot was small; the other says it was huge and still failed. On both, it never reached its aim.",
            "bn": "কিসাঈর পড়ার এই অর্থই দেন বাগাভী: তাদের চক্রান্ত যদি বেড়ে বেড়ে পাহাড় সরানোর পর্যায়েও পৌঁছাত, তবু মুহাম্মাদ ﷺ-এর কাজকে তারা সরাতে পারত না। কুরতুবীও বলেন, এ ছিল এমন বিশাল চক্রান্ত যাতে পাহাড় সরে যায়, কিন্তু আল্লাহ তাঁর রসূল ﷺ-কে রক্ষা করেছেন। তিনিও ৭১:২২ উদ্ধৃত করেন, আর ভাষা নিয়ে একটি কথা যোগ করেন: পাহাড় সরে না, কিন্তু কোনো কিছুর বিশালতা বোঝাতে কথা এভাবেই বলা হয়। এখানে দুই পড়া এসে মেলে। একটি বলে চক্রান্ত ছিল তুচ্ছ, অন্যটি বলে তা ছিল বিশাল, তবু ব্যর্থ। দুই পড়াতেই তা লক্ষ্যে পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Plot Is Shirk",
          "bn": "চক্রান্ত যখন শিরক"
        },
        "p": [
          {
            "en": "A third line of explanation names the plot itself. Ibn Kathir reports from Ibn 'Abbas, through 'Ali ibn Abi Talha, that their plot here is their shirk, as in 19:90 and 19:91, where the heavens almost burst, the earth splits and the mountains fall in ruin because they ascribed a son to the Most Merciful. He says ad-Dahhak and Qatada said the same, and at-Tabari's report from Qatada makes it explicit: that was when they claimed a son for Allah. Al-Baghawi gives Qatada's version too: even if their shirk were such that mountains would move from it.",
            "bn": "ব্যাখ্যার তৃতীয় ধারা চক্রান্তটির নামই বলে দেয়। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এখানে তাদের চক্রান্ত মানে তাদের শিরক। যেমন ১৯:৯০ ও ১৯:৯১ আয়াতে আছে: দয়াময়ের সন্তান আছে বলে দাবি করায় আসমান প্রায় ফেটে পড়ে, যমীন বিদীর্ণ হয়, পাহাড় ভেঙে চুরমার হয়ে যায়। তিনি জানান, দাহহাক ও কাতাদাও একই কথা বলেছেন। তাবারীতে কাতাদার বর্ণনা আরও খোলাখুলি: এ সেই সময়ের কথা, যখন তারা আল্লাহর সন্তান আছে বলে দাবি করেছিল। বাগাভীও কাতাদার ব্যাখ্যা আনেন: যদিও তাদের শিরক এমন যে তাতে পাহাড় সরে যায়।"
          },
          {
            "en": "What, then, are the mountains? Al-Qurtubi relays two views from al-Mawardi: the mountains of the earth, or Islam and the Qur'an, likened to mountains for their firmness and depth. Al-Qushayri, also in al-Qurtubi, makes the mountains a likeness for the affair of the Prophet ﷺ. Al-Baghawi reports, as one view, that their plot cannot remove the affair of Muhammad ﷺ, which stands as firm as mountains. Ma'arif al-Qur'an, on the negating reading, says the mountain here is the Prophet's ﷺ high determination, which none of their moves could shake.",
            "bn": "তাহলে পাহাড় বলতে কী বোঝানো হয়েছে? কুরতুবী মাওয়ার্দী থেকে দুটি মত আনেন। এক, পৃথিবীর পাহাড়ই। দুই, ইসলাম ও কুরআন, যা অটলতা আর গভীরতায় পাহাড়ের মতো। কুরতুবীতেই কুশাইরী পাহাড়কে বলেন নবী ﷺ-এর কাজের উপমা। বাগাভী একটি মত হিসেবে আনেন: তাদের চক্রান্ত মুহাম্মাদ ﷺ-এর কাজকে সরাতে পারে না, যা পাহাড়ের মতোই অটল। মাআরিফুল কুরআন না-বাচক পড়া ধরে বলে, এখানে পাহাড় মানে নবী ﷺ-এর দৃঢ় সংকল্প, যা তাদের কোনো চালেই একটুও টলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report the Tafsirs Carry",
          "bn": "তাফসীরে আসা এক বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi, al-Baghawi and at-Tabari all carry a long report, through Abu Ishaq from 'Abd ar-Rahman ibn Dabil, in which 'Ali tells of a tyrant who tried to rise towards the sky. The names attached to it differ. In Ibn Kathir's wording he is the one who disputed with Ibrahim (AS) about his Lord; he is Nimrud according to 'Ikrima in Ibn Kathir, ath-Tha'labi in al-Qurtubi, and Sa'id ibn Jubayr in at-Tabari; Mujahid makes him Bukhtnassar. Al-Mawardi, in al-Qurtubi, relays from Ibn 'Abbas a version that turns on a tower.",
            "bn": "ইবন কাসীর, কুরতুবী, বাগাভী আর তাবারী সবাই আবু ইসহাকের সূত্রে আবদুর রহমান ইবন দাবিল থেকে একটি দীর্ঘ বর্ণনা আনেন। তাতে আলী (রাঃ) এক অত্যাচারী শাসকের কথা বলেন, যে আকাশের দিকে উঠতে চেয়েছিল। তার সঙ্গে জোড়া নামগুলো এক নয়। ইবন কাসীরের ভাষায় সে হলো সেই লোক, যে ইবরাহীম (আঃ)-এর সঙ্গে তাঁর রবকে নিয়ে তর্ক করেছিল। ইবন কাসীরে ইকরিমার মতে, কুরতুবীতে সা'লাবীর মতে আর তাবারীতে সাঈদ ইবন জুবাইরের মতে সে নমরূদ। মুজাহিদ বলেন সে বুখতনসর। কুরতুবীতে মাওয়ার্দী ইবন আব্বাস (রাঃ) থেকে একটি ভিন্ন রূপ আনেন, যার কেন্দ্রে এক উঁচু মিনার।"
          },
          {
            "en": "This article tells none of its details as fact. It is a report the tafsirs carry, not a narration from the Prophet ﷺ, and the names attached to it already disagree. Al-Anbari's remark, quoted above, was made about this very report and the wording it carries. No hadith of the Prophet ﷺ is attached to this verse in any of the tafsirs read for it. What the verse itself gives is enough: a plot, its place with Allah, and the mountains that stayed where they stood.",
            "bn": "এ লেখা বর্ণনাটির কোনো খুঁটিনাটিকে ঘটনা হিসেবে বলছে না। এটি তাফসীরে আসা একটি বর্ণনা, নবী ﷺ-এর কোনো হাদীস নয়, আর তার সঙ্গে জোড়া নামগুলোই পরস্পরের সঙ্গে মেলে না। আগে উদ্ধৃত আনবারীর মন্তব্যটি ছিল ঠিক এই বর্ণনা আর এতে থাকা শব্দরূপ নিয়েই। এ আয়াতের জন্য পড়া কোনো তাফসীরেই নবী ﷺ-এর কোনো হাদীস এ আয়াতের সঙ্গে যুক্ত নেই। আয়াত নিজে যা দেয়, তা-ই যথেষ্ট: একটি চক্রান্ত, আল্লাহর কাছে তার অবস্থান, আর যে পাহাড়গুলো যেখানে ছিল সেখানেই রয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Plots That Turn Homeward",
          "bn": "যে ফন্দি ঘরে ফেরে"
        },
        "p": [
          {
            "en": "As-Sa'di widens the circle: the verse takes in everyone among the opponents of the messengers who plots to support a falsehood or to overturn a truth, and its point is that their plotting availed them nothing. They did not harm Allah at all; they harmed only themselves. Al-Muyassar closes on almost the same words, and at-Tabari's reading ends there too. The next verse, 14:47, turns to the other side of the scale: never think that Allah will fail in His promise to His messengers.",
            "bn": "সা'দী পরিধিটা বড় করেন। রসূলদের বিরোধীদের মধ্যে যে-ই কোনো মিথ্যাকে জেতাতে বা কোনো সত্যকে বাতিল করতে ফন্দি আঁটে, সে-ই এ আয়াতের আওতায়। আর আয়াতের মূল কথা, তাদের ফন্দি তাদের কোনো কাজে আসেনি। আল্লাহর তারা কোনো ক্ষতিই করতে পারেনি, ক্ষতি করেছে শুধু নিজেদের। মুয়াসসার প্রায় একই কথায় শেষ করে, তাবারীর ব্যাখ্যাও শেষ হয় সেখানেই। পরের আয়াত ১৪:৪৭ তাকায় পাল্লার অন্য দিকে: কখনো ভেবো না যে আল্লাহ তাঁর রসূলদের দেওয়া ওয়াদা ভঙ্গ করবেন।"
          },
          {
            "en": "This verse describes what it describes: people who denied the messengers and plotted against the truth, and what became of their plotting. It names no living person, and it licenses nothing against any living person or community; no one may borrow it to brand a neighbour, a rival or a people as plotters. Its edge turns inward. A reader who believes every plan is with Allah has two things to do: make no plan he would need to hide from Him, and stop dreading the schemes of others as though they had slipped out of His knowledge.",
            "bn": "এ আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে: যারা রসূলদের অস্বীকার করেছিল আর সত্যের বিরুদ্ধে চক্রান্ত করেছিল, তাদের চক্রান্তের পরিণতি কী হলো। আয়াতে কোনো জীবিত মানুষের নাম নেই। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতিকে ষড়যন্ত্রকারী বলে দাগাতে এ আয়াত ধার করার অধিকার কারও নেই। এর ধার বরং নিজের দিকে ফেরে। যে পাঠক বিশ্বাস করেন সব পরিকল্পনাই আল্লাহর কাছে, তাঁর করণীয় দুটি। এমন কোনো পরিকল্পনা করবেন না যা তাঁর কাছে লুকাতে হয়। আর অন্যের ফন্দিকে এমনভাবে ভয় পাবেন না, যেন তা তাঁর জ্ঞানের বাইরে চলে গেছে।"
          }
        ]
      }
    ]
  },
  "14:48": {
    "sections": [
      {
        "h": {
          "en": "Where the Promise Lands",
          "bn": "ওয়াদা যেখানে পূর্ণ হয়"
        },
        "p": [
          {
            "en": "Yawma tubaddalu al-ardu ghayra al-ardi wa-s-samawat: on the Day the earth is changed into another earth, and the heavens. It leans on the verse just before, 14:47: never think that Allah will fail His promise to His messengers; Allah is Mighty, Owner of Retribution. Ibn Kathir reads the link through the promise: this promise of His comes to pass on the Day the earth is changed. At-Tabari reads it through the retribution. For him the Day belongs to the word intiqam, retribution taken from the idolaters of Quraysh and from all who denied.",
            "bn": "ইয়াওমা তুবাদ্দালুল আরদু গাইরাল আরদি ওয়াস সামাওয়াত: যেদিন এই পৃথিবীকে বদলে অন্য পৃথিবী করা হবে, আসমানগুলোকেও। আয়াতটি ভর দেয় ঠিক আগের আয়াতে, ১৪:৪৭-এ: কক্ষনো ভেবো না আল্লাহ তাঁর রসূলদের দেওয়া ওয়াদা ভঙ্গ করবেন; আল্লাহ মহাপরাক্রমশালী, প্রতিশোধ গ্রহণকারী। ইবন কাসীর সংযোগটা দেখেন ওয়াদার দিক থেকে। তাঁর কথায়, তাঁর এই ওয়াদা বাস্তবে ঘটবে সেদিন, যেদিন পৃথিবী বদলে যাবে। তাবারী দেখেন প্রতিশোধের দিক থেকে। তাঁর মতে 'দিন' শব্দটি জুড়ে আছে ইনতিকাম শব্দের সঙ্গে, অর্থাৎ কুরাইশের মুশরিকদের এবং যারাই অস্বীকার করেছে তাদের কাছ থেকে নেওয়া প্রতিশোধের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi offers two other links. It may mean remember the Day the earth is changed, tied to what precedes; or, as some said, it describes the Day the reckoning is established, yawma yaqumu al-hisab, the words that close Ibrahim's prayer at 14:41. The Muyassar joins the two verses in a single sentence: Allah's retribution on His enemies on the Day of Resurrection, the Day this earth is changed. As-Sa'di: when He wills to take retribution from anyone, that person does not escape Him or outrun Him, and that is on the Day of Resurrection.",
            "bn": "কুরতুবী শব্দটিকে আগের কথার সঙ্গে জোড়ার আরও দুটি পথ দেখান। এক, এর অর্থ হতে পারে: স্মরণ করো সেই দিনকে, যেদিন পৃথিবী বদলে যাবে। তখন এটি আগের আয়াতের সঙ্গে যুক্ত। দুই, কেউ কেউ বলেছেন, এটি সেই দিনেরই বিশেষণ, যেদিন হিসাব কায়েম হবে। ইয়াওমা ইয়াকূমুল হিসাব, ১৪:৪১-এ ইবরাহীম (আঃ)-এর দোয়া এ কথাতেই শেষ হয়েছিল। মুয়াসসার দুই আয়াতকে একটি বাক্যে বেঁধে দেয়: কিয়ামতের দিন আল্লাহ তাঁর শত্রুদের থেকে প্রতিশোধ নেবেন, যেদিন এই পৃথিবী বদলে যাবে। সা'দীর ভাষায়, তিনি যখন কারও থেকে প্রতিশোধ নিতে চান, সে তাঁর হাত ফসকে যেতে পারে না, তাঁকে অক্ষমও করতে পারে না। আর তা ঘটবে কিয়ামতের দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "This Ground, Reshaped",
          "bn": "এই মাটিই, নতুন চেহারায়"
        },
        "p": [
          {
            "en": "What does the change consist of? Al-Qurtubi says plainly that it was disputed: ikhtulifa fi kayfiyyati tabdil al-ard. Many, he reports, held that it means a change in the earth's attributes: its hills levelled, its mountains blown away, its ground stretched out. As-Sa'di takes this side in so many words: tabdilu sifat, la tabdilu dhat, a change of attributes, not of essence. The earth will be levelled and stretched like a hide, everything on its back, mountain and landmark alike, cast off, until it is a bare, level plain in which you see no crookedness and no rise.",
            "bn": "বদলটা আসলে কী ধরনের? কুরতুবী সোজাসুজি বলেন, পৃথিবী কীভাবে বদলাবে তা নিয়ে মতভেদ আছে। তাঁর বর্ণনায় অনেকে বলেছেন, এর অর্থ পৃথিবীর গুণাবলির বদল: টিলাগুলো সমান হবে, পাহাড় উড়িয়ে দেওয়া হবে, জমিন টেনে বিছিয়ে দেওয়া হবে। সা'দী এ মতটাই নেন স্পষ্ট ভাষায়। তাবদীলু সিফাত, লা তাবদীলু যাত: গুণের বদল, সত্তার বদল নয়। পৃথিবীকে সমান করে চামড়ার মতো টেনে বিছানো হবে। পিঠের উপর যা আছে, পাহাড় হোক বা চিহ্ন, সব ফেলে দেওয়া হবে। শেষে তা হবে এক ধু-ধু সমতল ময়দান, যেখানে কোনো বাঁক বা উঁচু জায়গা চোখে পড়বে না।"
          },
          {
            "en": "Al-Baghawi records the same reading under qila, it has been said: a change from one form to another, its mountains moved, its rivers filled in, its valleys levelled, its trees cut down. For the heavens he lists the sun wound up, the moon eclipsed, the stars scattered, the sky one time like dihan and another like molten metal. Ibn Kathir's Arabic gloss leans the same way: it is this very earth, but not in its familiar, known description.",
            "bn": "বাগাভী একই মত আনেন 'বলা হয়েছে' কথাটি দিয়ে। পৃথিবী এক চেহারা থেকে আরেক চেহারায় যাবে: পাহাড় সরানো হবে, নদী ভরাট হবে, উপত্যকা সমান হবে, গাছ কেটে ফেলা হবে। আসমানের বেলায় তিনি গুনে দেখান: সূর্য গুটিয়ে নেওয়া হবে, চাঁদ আলো হারাবে, তারারা ঝরে পড়বে, আকাশ কখনো হবে দিহানের মতো, কখনো গলিত ধাতুর মতো। ইবন কাসীরের আরবি ব্যাখ্যাও এদিকেই ঝোঁকে। তাঁর কথায়, এটা এই পৃথিবীই, তবে চেনা-জানা রূপে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Silver, Fire, or Bread",
          "bn": "রুপা, আগুন, নাকি রুটি"
        },
        "p": [
          {
            "en": "The other side reads another earth as another earth in substance. At-Tabari opens his list with 'Abdullah ibn Mas'ud (RA), through several chains: an earth like silver, pure, on which no blood was shed and no sin committed. One chain adds that the caller will make them all hear, sight will take them all in, and they will stand barefoot and naked as they were created, until sweat bridles them. Ibn Kathir carries the same report, and the Muyassar draws the same picture in its own words: this earth will be exchanged for another, white and pure like silver, and the heavens for others.",
            "bn": "অন্য পক্ষ 'অন্য পৃথিবী' কথাটিকে পড়েন সত্তার দিক থেকেই অন্য এক পৃথিবী হিসেবে। তাবারী তাঁর তালিকা শুরু করেন আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কথা দিয়ে, কয়েকটি সূত্রে: রুপার মতো এক পরিষ্কার জমিন, যেখানে কোনো রক্ত ঝরেনি, কোনো গুনাহ হয়নি। এক সূত্রে আরও আছে: আহ্বানকারী সবাইকে শোনাবেন, দৃষ্টি সবাইকে দেখে নেবে। মানুষ দাঁড়িয়ে থাকবে খালি পায়ে, বস্ত্রহীন, যেমন তাদের সৃষ্টি করা হয়েছিল, যতক্ষণ না ঘাম তাদের মুখ পর্যন্ত পৌঁছে লাগামের মতো আটকে দেয়। ইবন কাসীরও এ বর্ণনা আনেন। মুয়াসসারও নিজের ভাষায় একই ছবি আঁকে: এ পৃথিবীর বদলে আসবে রুপার মতো সাদা, পরিষ্কার আরেক পৃথিবী, আসমানগুলোর বদলেও অন্য আসমান।"
          },
          {
            "en": "At-Tabari then gives other sayings under their own headings. Some said fire: Ibn Mas'ud is reported saying the whole earth will be fire on the Day of Resurrection, with Paradise beyond it in view. Some said silver: 'Ali (RA) is reported saying the earth will be of silver and Paradise of gold, while al-Qurtubi and al-Baghawi give his words as the earth of silver and the sky of gold. Some said bread: Sa'id ibn Jubayr, a white loaf the believer eats from beneath his feet. Al-Qurtubi calls 'Ali's reading a change of the essence itself.",
            "bn": "এরপর তাবারী অন্য মতগুলো আলাদা শিরোনামে আনেন। কেউ বলেছেন আগুন। ইবন মাসঊদ (রাঃ) থেকে বর্ণিত, কিয়ামতের দিন গোটা পৃথিবী হবে আগুন, আর তার ওপাশে জান্নাত দেখা যাবে। কেউ বলেছেন রুপা। আলী (রাঃ) থেকে বর্ণিত, পৃথিবী হবে রুপার আর জান্নাত সোনার। কুরতুবী ও বাগাভী অবশ্য তাঁর কথা আনেন এভাবে: পৃথিবী রুপার, আকাশ সোনার। কেউ বলেছেন রুটি। সাঈদ ইবন জুবাইরের কথায়, এক সাদা রুটি, মুমিন নিজের পায়ের নিচ থেকে তা খাবে। আলী (রাঃ)-এর মতকে কুরতুবী বলেন খোদ সত্তারই বদল।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways of Weighing It",
          "bn": "মাপার তিন রকম পাল্লা"
        },
        "p": [
          {
            "en": "Al-Qurtubi does choose. He says he set the question out at length in his book at-Tadhkira, and that the sound view is the removal of this earth, as established from the Prophet ﷺ. His evidence is the narrations in which the Prophet ﷺ is asked where people will be on the Day the earth is changed, and he places them at the bridge. These hadiths, he concludes, state that the heavens and the earth will be changed and removed, and that Allah will create another earth on which people will be after they have been on the bridge.",
            "bn": "কুরতুবী একটা পক্ষ বেছে নেন। তিনি জানান, নিজের আত-তাযকিরা গ্রন্থে প্রশ্নটি বিস্তারিত আলোচনা করেছেন। তাঁর মতে সঠিক কথা হলো, এই পৃথিবী সরিয়ে দেওয়া হবে, যেমনটা নবী ﷺ থেকে প্রমাণিত। দলিল হিসেবে তিনি সেই বর্ণনাগুলো আনেন, যেখানে নবী ﷺ-কে জিজ্ঞেস করা হয়, পৃথিবী যেদিন বদলে যাবে সেদিন মানুষ কোথায় থাকবে। উত্তরে তিনি তাদের রাখেন পুলের কাছে বা পুলের উপর। কুরতুবীর সিদ্ধান্ত: এ হাদীসগুলো স্পষ্ট বলে, আসমান ও জমিন বদলে সরিয়ে দেওয়া হবে, আর আল্লাহ আরেকটি পৃথিবী সৃষ্টি করবেন। পুল পার হওয়ার পর মানুষ থাকবে সেই পৃথিবীর উপর।"
          },
          {
            "en": "At-Tabari chooses too, but less. The soundest saying, he writes, is that the earth we stand on today will be replaced on the Day of Resurrection by another, and the heavens likewise, as Allah said. The new earth may be silver, it may be fire, it may be bread, it may be something else. There is no report of the kind that must be accepted saying which, so nothing can be said soundly beyond what the plain wording of the revelation shows. He affirms another earth and stops short of naming its material.",
            "bn": "তাবারীও একটা মত বেছে নেন, তবে কম দূর পর্যন্ত যান। তিনি লেখেন, সবচেয়ে সঠিক কথা হলো, আজ আমরা যে পৃথিবীর উপর আছি, কিয়ামতের দিন তার বদলে আসবে অন্য পৃথিবী, আসমানগুলোর বেলাতেও তাই, যেমন আল্লাহ বলেছেন। নতুন পৃথিবী রুপার হতে পারে, আগুনের হতে পারে, রুটির হতে পারে, অন্য কিছুরও হতে পারে। কোনটা হবে, সে বিষয়ে এমন কোনো বর্ণনা নেই যা মেনে নেওয়া বাধ্যতামূলক। তাই আয়াতের বাহ্যিক শব্দ যা দেখায়, তার বাইরে সঠিকভাবে কিছু বলা যায় না। অন্য পৃথিবীর কথা তিনি মানেন, কিন্তু তা কী দিয়ে তৈরি, সে কথায় যান না।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the readings side by side: some narrations point to a change of features, others to a change of the thing itself. It reports Maulana Ashraf Thanavi in Bayan al-Qur'an saying there is no contradiction, since the present earth's features may change when the first Horn is blown, and people may then be moved to another earth for the reckoning. It closes by saying the reality is known to Allah alone. As-Sa'di speaks of attributes, al-Qurtubi of essence, and both are reading the same words; this article reports the difference and does not settle it.",
            "bn": "মাআরিফুল কুরআন দুই মতকে পাশাপাশি রাখে। কিছু বর্ণনা ইঙ্গিত দেয় চেহারার বদলের দিকে, কিছু খোদ জিনিসটার বদলের দিকে। এরপর বায়ানুল কুরআন থেকে মাওলানা আশরাফ থানভীর কথা আনে: এখানে কোনো বিরোধ নেই। প্রথম শিঙায় ফুঁ দেওয়ার সময় বর্তমান পৃথিবীর চেহারা বদলে যেতে পারে, তারপর হিসাবের জন্য মানুষকে নেওয়া হতে পারে অন্য এক পৃথিবীতে। শেষে মাআরিফুল কুরআন বলে, আসল ব্যাপার আল্লাহই জানেন। সা'দী বলেন গুণের বদলের কথা, কুরতুবী বলেন সত্তার বদলের কথা, অথচ দুজনেই পড়ছেন একই শব্দ। এ লেখা মতভেদটা তুলে ধরে, মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sirat and the Bridge",
          "bn": "সিরাত আর পুল"
        },
        "p": [
          {
            "en": "Two narrations in Sahih Muslim take up the verse directly. 'A'isha (RA) said: 'I asked the Messenger of Allah ﷺ about the words of Allah, Mighty and Majestic: On the Day the earth is changed into another earth, and the heavens. Where will the people be on that Day, O Messenger of Allah? He said: On the Sirat.' That is Muslim's wording (2791). Ibn Kathir notes that Muslim recorded it and al-Bukhari did not, and al-Qurtubi and al-Baghawi both cite it under this verse.",
            "bn": "সহীহ মুসলিমের দুটি বর্ণনা সরাসরি এ আয়াত নিয়ে কথা বলে। আয়েশা (রাঃ) বলেন: 'আমি রাসূলুল্লাহ ﷺ-কে মহান আল্লাহর এ বাণী সম্পর্কে জিজ্ঞেস করলাম: যেদিন এই পৃথিবীকে বদলে অন্য পৃথিবী করা হবে, আসমানগুলোকেও। হে আল্লাহর রাসূল, সেদিন মানুষ কোথায় থাকবে? তিনি বললেন: সিরাতের উপর।' এ হলো মুসলিমের ভাষ্য (২৭৯১)। ইবন কাসীর জানান, এটি মুসলিম বর্ণনা করেছেন, বুখারী করেননি। কুরতুবী ও বাগাভী দুজনেই এ আয়াতের আলোচনায় হাদীসটি এনেছেন।"
          },
          {
            "en": "The second is longer. Thawban (RA), the freed slave of the Messenger of Allah ﷺ, describes a Jewish rabbi who came with a string of questions, and Muslim records it in full (315). The first question was this verse: 'Where will people be on the Day the earth is changed into another earth, and the heavens?' The Messenger of Allah ﷺ said: 'They will be in the darkness, short of the Bridge.' The rest of the narration turns to other questions, outside this verse. Ma'arif al-Qur'an draws from it that people will be moved from this earth to the other by way of the Sirat.",
            "bn": "দ্বিতীয় বর্ণনাটি দীর্ঘ। রাসূলুল্লাহ ﷺ-এর আযাদকৃত গোলাম সাওবান (রাঃ) বর্ণনা করেন, ইহুদিদের এক আলেম একগুচ্ছ প্রশ্ন নিয়ে এসেছিল। মুসলিম পুরো ঘটনাটি বর্ণনা করেছেন (৩১৫)। প্রথম প্রশ্নটি ছিল এ আয়াত নিয়েই: 'যেদিন এই পৃথিবীকে বদলে অন্য পৃথিবী করা হবে, আসমানগুলোকেও, সেদিন মানুষ কোথায় থাকবে?' রাসূলুল্লাহ ﷺ বললেন: 'তারা থাকবে অন্ধকারে, পুলের এপারে।' বর্ণনার বাকি অংশ অন্য প্রশ্নের দিকে যায়, যা এ আয়াতের বিষয় নয়। মাআরিফুল কুরআন এখান থেকে বুঝে নেয়, মানুষ এই পৃথিবী থেকে অন্য পৃথিবীতে যাবে সিরাতের পথ ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plain Without Landmarks",
          "bn": "চিহ্নহীন এক ময়দান"
        },
        "p": [
          {
            "en": "A third narration describes the ground itself. Sahl ibn Sa'd (RA) reported that the Messenger of Allah ﷺ said: 'People will be gathered on the Day of Resurrection on a white earth with a reddish tinge, like a loaf of pure flour, with no landmark on it for anyone.' That is Muslim's wording (2790). Al-Bukhari records the same report (6521), but there the last clause, no landmark on it for anyone, is given as the words of Sahl or someone else. Ibn Kathir cites it from both Sahihs, and al-Qurtubi and al-Baghawi from Muslim.",
            "bn": "তৃতীয় একটি বর্ণনা খোদ মাটির ছবি আঁকে। সাহল ইবন সা'দ (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: 'কিয়ামতের দিন মানুষকে একত্র করা হবে লালচে আভার সাদা এক জমিনে, মিহি ময়দার রুটির মতো, সেখানে কারও জন্য কোনো চিহ্ন থাকবে না।' এ হলো মুসলিমের ভাষ্য (২৭৯০)। বুখারীও একই বর্ণনা এনেছেন (৬৫২১), তবে সেখানে শেষ বাক্যটি, কারও জন্য কোনো চিহ্ন না থাকার কথা, সাহল কিংবা অন্য কারও কথা বলে উল্লেখ আছে। ইবন কাসীর হাদীসটি আনেন দুই সহীহ থেকে, কুরতুবী ও বাগাভী মুসলিম থেকে।"
          },
          {
            "en": "Ibn Kathir also marks the edge of these reports. Ibn Mas'ud's words about a white earth on which no blood was shed reach him through chains that stop at Ibn Mas'ud. Al-Bazzar recorded a version raising them to the Prophet ﷺ, then said no one is known to have raised it except Jarir ibn Ayyub, who is not strong. So the saying stands as a Companion's. Ma'arif al-Qur'an cites al-Bayhaqi for a version from the Prophet ﷺ; that source was not fetched here, so Ibn Kathir's caution is kept.",
            "bn": "এসব বর্ণনার সীমাও ইবন কাসীর চিহ্নিত করে দেন। রক্ত না ঝরা সাদা জমিনের কথাটি তাঁর কাছে পৌঁছায় এমন সূত্রে, যা থেমে যায় ইবন মাসঊদ (রাঃ)-এ। বাযযার একটি ভাষ্যে কথাটিকে নবী ﷺ পর্যন্ত পৌঁছে দেন, তারপর নিজেই বলেন, জারীর ইবন আইয়ুব ছাড়া আর কেউ একে নবী ﷺ পর্যন্ত নিয়েছেন বলে জানা নেই, আর তিনি মজবুত নন। তাই কথাটি থাকে একজন সাহাবীর কথা হিসেবে। মাআরিফুল কুরআন বায়হাকীর সূত্রে নবী ﷺ থেকে একটি ভাষ্য আনে। সে উৎস এখানে যাচাই করা হয়নি, তাই ইবন কাসীরের সতর্কতাই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of the Graves, Into View",
          "bn": "কবর থেকে খোলা ময়দানে"
        },
        "p": [
          {
            "en": "Wa-barazu li-llah: and they come out before Allah. The commentators fetched here agree on the core of it. At-Tabari: they appear, zaharu, to Allah, coming from their graves alive for the standing of the Resurrection. Ibn Kathir: all creatures come out of their graves for Allah. Al-Baghawi: they come out of their graves. The Muyassar joins the two senses: creatures come out of their graves alive and visible, for the meeting with Allah. As-Sa'di adds where they come out to: a place in which nothing of them is hidden from Allah.",
            "bn": "ওয়া বারাযূ লিল্লাহ: আর তারা বেরিয়ে আসবে আল্লাহর সামনে। এখানে যাঁদের তাফসীর দেখা হয়েছে, মূল কথায় তাঁরা একমত। তাবারী বলেন, তারা আল্লাহর সামনে প্রকাশিত হবে, যাহারূ, কিয়ামতের অবস্থানের জন্য কবর থেকে জীবিত হয়ে উঠে আসবে। ইবন কাসীরের কথায়, সব সৃষ্টি আল্লাহর জন্য কবর থেকে বেরিয়ে আসবে। বাগাভী বলেন, তারা কবর থেকে বের হবে। মুয়াসসার দুটি অর্থকে এক করে: সৃষ্টিকুল কবর থেকে জীবিত ও দৃশ্যমান হয়ে বেরিয়ে আসবে আল্লাহর সাক্ষাতের জন্য। সা'দী যোগ করেন তারা কোথায় বেরোবে: এমন জায়গায়, যেখানে তাদের কিছুই আল্লাহর কাছে গোপন থাকবে না।"
          },
          {
            "en": "Every gloss turns on one idea: being out in plain view. Set beside Sahl's report of a plain with no landmark for anyone, the picture is of a ground with nothing to step behind: no wall, no hill, no house that marks a person as its owner. On such ground, whatever a person was before, they stand there as themselves.",
            "bn": "প্রতিটি ব্যাখ্যা ঘুরছে একটি কথাকে ঘিরে: সবার চোখের সামনে বেরিয়ে আসা। এর পাশে রাখুন সাহল (রাঃ)-এর বর্ণনা, যেখানে ময়দানে কারও জন্য কোনো চিহ্ন নেই। তখন ছবিটা দাঁড়ায় এমন এক জমিনের, যেখানে আড়াল হওয়ার কিছু নেই। কোনো দেয়াল নেই, টিলা নেই, এমন কোনো ঘর নেই যা দেখে বোঝা যায় এটা কার। এমন মাটিতে মানুষ আগে যা-ই থাকুক, সেখানে দাঁড়াবে নিজের আসল রূপে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Subdues All",
          "bn": "যিনি সবকিছুকে বশ করেন"
        },
        "p": [
          {
            "en": "Then the two names: al-Wahid al-Qahhar, the One, the Prevailing. At-Tabari explains them together: the One alone in lordship, al-munfarid bi-r-rububiyya, who subdues everything, overcomes it and turns it as He wills, gives His creation life when He wills and death when He wills, and whom nothing overcomes. Ibn Kathir: the One who subdued everything and overcame it, to whom the necks have yielded and the minds have humbled themselves. As-Sa'di: alone in His greatness, names, attributes and mighty acts, subduing all the worlds, so that nothing moves and nothing rests except by His leave.",
            "bn": "এরপর দুটি নাম: আল-ওয়াহিদ, আল-কাহহার, এক ও প্রবল। তাবারী দুটিকে একসঙ্গে ব্যাখ্যা করেন। তিনি রুবূবিয়্যাতে একমাত্র ও একক, আল-মুনফারিদ বির-রুবূবিয়্যাহ। তিনি সবকিছুকে বশ করেন, পরাজিত করেন, যেভাবে চান সেভাবে ঘোরান। যখন চান সৃষ্টিকে জীবন দেন, যখন চান মৃত্যু দেন, আর কোনো কিছুই তাঁকে পরাজিত করতে পারে না। ইবন কাসীরের কথায়, তিনি সবকিছুকে বশ করেছেন, সবকিছুর উপর জয়ী হয়েছেন। সব ঘাড় তাঁর সামনে নত, সব বুদ্ধি তাঁর কাছে বিনীত। সা'দী বলেন, তিনি নিজের মহত্ত্বে, নামে, গুণে ও মহান কাজে একক। সব জগৎ তাঁর বশে, তাঁর অনুমতি ছাড়া কোনো কিছু নড়ে না, থামেও না।"
          },
          {
            "en": "None of the commentators fetched here says in so many words why these two names close this verse. What their glosses supply is the fit. The verse before called Him Mighty and Owner of Retribution, and at-Tabari, on that verse, explains Mighty as one whom nothing prevents from punishing whom He wills, able over everyone He seeks, whom no one escapes by flight. A Day on which every creature comes out of its grave into open ground, before One who subdues everything, is the Day that description is seen.",
            "bn": "কেন এ আয়াত এই দুটি নামেই শেষ হলো, এখানে দেখা তাফসীরগুলোর কোনোটিই তা সরাসরি বলে না। তাঁদের ব্যাখ্যা থেকে যা মেলে, তা হলো দুটির মানানসই হওয়া। আগের আয়াতে তাঁকে বলা হয়েছে মহাপরাক্রমশালী, প্রতিশোধ গ্রহণকারী। সে আয়াতে তাবারী 'আযীয'-এর ব্যাখ্যা দেন এভাবে: তিনি যাকে শাস্তি দিতে চান, কোনো কিছু তাঁকে বাধা দিতে পারে না। যাকে খোঁজেন, তার উপর তিনি সক্ষম, পালিয়ে কেউ তাঁকে এড়াতে পারে না। যেদিন প্রতিটি সৃষ্টি কবর থেকে খোলা ময়দানে বেরিয়ে আসবে সবকিছুকে বশকারী একমাত্র সত্তার সামনে, সেদিনই এ বর্ণনা চোখে দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Building on Ground That Crosses",
          "bn": "যে ভিত সঙ্গে পার হয়"
        },
        "p": [
          {
            "en": "The next verse, 14:49, turns to the criminals bound together in fetters, and an article on it already ships; this article stops at the open plain. The verse names no person and no people. The Muyassar speaks of Allah's retribution on His enemies, and at-Tabari names the idolaters of Quraysh among those first meant, but the verse describes a Day that every creature reaches. It licenses nothing against any living person or community. Ma'arif al-Qur'an ends its own comment with the servant's part: to live by his commitment to Allah rather than go searching into the causes of His workings.",
            "bn": "পরের আয়াত, ১৪:৪৯, শিকলে একসঙ্গে বাঁধা অপরাধীদের কথা বলে, আর সে আয়াতের লেখা আগেই প্রকাশিত হয়েছে। এ লেখা খোলা ময়দানে এসে থামে। এ আয়াত কোনো ব্যক্তি বা কোনো জাতির নাম নেয় না। মুয়াসসার আল্লাহর শত্রুদের থেকে প্রতিশোধের কথা বলে, তাবারী প্রথম লক্ষ্য হিসেবে কুরাইশের মুশরিকদের নাম নেন। কিন্তু আয়াতটি এমন এক দিনের বর্ণনা দেয়, যেখানে প্রতিটি সৃষ্টিই পৌঁছাবে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। মাআরিফুল কুরআন নিজের আলোচনা শেষ করে বান্দার করণীয় দিয়ে: আল্লাহর কাছে দেওয়া অঙ্গীকার মেনে চলা, তাঁর কাজের কারণ খুঁজে বেড়ানো নয়।"
          },
          {
            "en": "A person's sense of who they are rests on familiar ground: a home, a city, a name others recognise. The verse says that ground will be replaced, and Sahl's report says the new one will hold no landmark for anyone. What reaches the other earth is the person and their deeds, and there they stand before their Lord. Living now for that Day means building on what can cross: prayer that is kept, wrongs set right while the people wronged are still within reach, and a heart that turns to the One before it is brought before Him.",
            "bn": "মানুষ নিজেকে যে পরিচয়ে চেনে, তা দাঁড়িয়ে আছে চেনা মাটির উপর: একটা বাড়ি, একটা শহর, লোকে চেনে এমন একটা নাম। আয়াত বলছে, এই মাটি বদলে যাবে। আর সাহল (রাঃ)-এর বর্ণনা বলছে, নতুন মাটিতে কারও জন্য কোনো চিহ্ন থাকবে না। অন্য পৃথিবীতে পৌঁছাবে মানুষ নিজে আর তার আমল, আর সেখানেই সে দাঁড়াবে তার রবের সামনে। সেদিনের জন্য আজ বাঁচার মানে, যা পার হতে পারে তার উপর ভিত গড়া। নিয়মিত নামায, যাদের উপর অন্যায় করেছি তারা নাগালে থাকতেই সে অন্যায় শুধরে নেওয়া, আর এমন এক হৃদয়, যা তাঁর সামনে হাজির করার আগেই সেই একক সত্তার দিকে ফিরে যায়।"
          }
        ]
      }
    ]
  },
  "14:49": {
    "sections": [
      {
        "h": {
          "en": "Six Words on a Changed Earth",
          "bn": "বদলে যাওয়া পৃথিবীতে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Wa-tara al-mujrimina yawma'idhin muqarranina fi al-asfad: and you will see the criminals that Day bound together in fetters. In Arabic the verse is six words long, and it does not stand alone. It opens with and, which joins it to the verse before, where the earth is changed into another earth, and the heavens too, and all come out before Allah, the One, the Prevailing. That Day, yawma'idhin, points back to the Day just named, and al-Qurtubi glosses it simply as the Day of Resurrection.",
            "bn": "ওয়া তারাল মুজরিমীনা ইয়াওমাইযিন মুকাররানীনা ফিল আসফাদ: আর সেদিন তুমি অপরাধীদের দেখবে শিকলে একসঙ্গে বাঁধা। আরবিতে আয়াতটি মাত্র ছয়টি শব্দের, আর এটি একা দাঁড়িয়ে নেই। শুরুর একটি ছোট্ট শব্দ, 'ওয়া' (আর), একে আগের আয়াতের সঙ্গে জুড়ে দেয়। সেখানে পৃথিবী বদলে অন্য পৃথিবী হয়ে যায়, আসমানগুলোও বদলে যায়, আর সবাই বেরিয়ে আসে এক ও প্রবল পরাক্রান্ত আল্লাহর সামনে। 'ইয়াওমাইযিন', সেদিন, ইঙ্গিত করে সদ্য উল্লেখ করা সেই দিনের দিকে। কুরতুবী সোজা কথায় বলেন, এর মানে কিয়ামতের দিন।"
          },
          {
            "en": "This article keeps to the six words and says so whenever it borrows. Three things come from the neighbouring verses and serve here only as setting. From 14:48, the changed earth. From 14:50, the garments of pitch and the Fire covering their faces. From 14:51, the reason given for the whole scene: that Allah may repay every soul for what it earned. At-Tabari comments on the fetters of this verse and the garments of 14:50 together, as one scene of the Day when the earth is changed.",
            "bn": "এ লেখা ওই ছয়টি শব্দের মধ্যেই থাকবে, আর আশপাশের আয়াত থেকে কিছু নিলে তা খোলাখুলি বলবে। পাশের আয়াতগুলো থেকে তিনটি জিনিস এসেছে, শুধু পটভূমি হিসেবে। ১৪:৪৮ থেকে বদলে যাওয়া পৃথিবী। ১৪:৫০ থেকে আলকাতরার পোশাক আর আগুনে ঢাকা মুখ। ১৪:৫১ থেকে গোটা দৃশ্যের কারণ: আল্লাহ যেন প্রত্যেককে তার কামাইয়ের প্রতিদান দেন। তাবারী এ আয়াতের বেড়ি আর ১৪:৫০ আয়াতের পোশাকের কথা একসঙ্গে আলোচনা করেন, পৃথিবী বদলে যাওয়ার দিনের একই দৃশ্য হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Sees, and Who Is Seen",
          "bn": "কে দেখেন, কাদের দেখা যায়"
        },
        "p": [
          {
            "en": "Wa-tara, and you will see, is spoken to one listener. Ibn Kathir names him: you, O Muhammad, will see them that Day. The Muyassar says the same with a title, O Messenger. So the scene is first shown to the Prophet ﷺ, and through the recitation it reaches everyone who hears the verse. The Day is still ahead, yet the verse puts it as something to be seen rather than something reported. The listener is placed in front of the scene, not told about it from a distance.",
            "bn": "'ওয়া তারা', আর তুমি দেখবে, কথাটা একজন শ্রোতাকে বলা। ইবন কাসীর তাঁর নাম বলে দেন: হে মুহাম্মাদ, সেদিন তুমি তাদের দেখবে। মুয়াসসারও একই কথা বলে, তবে উপাধি দিয়ে: হে রাসূল। দৃশ্যটা তাই প্রথমে দেখানো হচ্ছে নবী ﷺ-কে, আর তিলাওয়াতের মাধ্যমে তা পৌঁছে যায় আয়াতটি যে-ই শোনে তার কাছে। দিনটি এখনো সামনে, তবু আয়াত একে খবর হিসেবে দেয় না, দেয় চোখে দেখার জিনিস হিসেবে। শ্রোতাকে দূর থেকে গল্প শোনানো হচ্ছে না, দাঁড় করানো হচ্ছে দৃশ্যের সামনে।"
          },
          {
            "en": "Who are al-mujrimun, the criminals? The commentators consulted here give three glosses. Ibn Kathir: those who committed crimes through their disbelief and their corruption, bi-kufrihim wa-fasadihim. Al-Qurtubi: they are al-mushrikun, those who ascribe partners to Allah. As-Sa'di: those whose description is crime and a great number of sins. The first two tie the word to disbelief; as-Sa'di defines it by what marks a person's conduct. None of them names an individual or a people. Each defines the word by a description, and that matters for how the verse may be used.",
            "bn": "আল-মুজরিমূন, অপরাধীরা, কারা? যে তাফসীরগুলো সামনে আছে, সেগুলোতে তিনটি ব্যাখ্যা পাওয়া যায়। ইবন কাসীর বলেন, যারা কুফর আর ফাসাদের মাধ্যমে অপরাধ করেছে, বি-কুফরিহিম ওয়া ফাসাদিহিম। কুরতুবী বলেন, এরা মুশরিক, যারা আল্লাহর সঙ্গে শরিক করে। সা'দীর ভাষায়, যাদের পরিচয়ই অপরাধ আর গুনাহের আধিক্য। প্রথম দুজন শব্দটিকে কুফরের সঙ্গে জুড়েছেন। সা'দী সংজ্ঞা দিয়েছেন মানুষের আচরণের চিহ্ন দিয়ে। তাঁদের কেউই কোনো ব্যক্তি বা জাতির নাম নেননি। প্রত্যেকে শব্দটির পরিচয় দিয়েছেন গুণ দিয়ে। আয়াতটি কীভাবে ব্যবহার করা যায়, সে প্রশ্নে এ কথাটা গুরুত্বপূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to One Another",
          "bn": "একে অন্যের সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "Muqarranin means joined, and al-Baghawi notes that a rope is called qarn from the same root. The commentators agree that the criminals are bound; they do not agree on what each is bound to, and this article reports their readings without choosing among them. Al-Qurtubi's first gloss is a single word, mashdudin, tied fast, without saying to what. Al-Baghawi's first gloss is the plainest: bound tightly to one another, mashdudina ba'duhum bi-ba'd. On this reading the chain runs from one criminal to the next.",
            "bn": "মুকাররানীন মানে জোড়া লাগানো। বাগাভী জানান, একই ধাতু থেকে দড়িকে বলা হয় কারন। অপরাধীরা যে বাঁধা থাকবে, এ নিয়ে তাফসীরকারদের মধ্যে মতভেদ নেই। মতভেদ হলো, প্রত্যেকে কার সঙ্গে বাঁধা। এ লেখা তাঁদের ব্যাখ্যাগুলো তুলে ধরবে, কোনোটিকে বেছে নেবে না। কুরতুবীর প্রথম ব্যাখ্যা একটিমাত্র শব্দ: মাশদূদীন, শক্ত করে বাঁধা। কার সঙ্গে, তা তিনি বলেন না। বাগাভীর প্রথম ব্যাখ্যা সবচেয়ে সরল: একে অন্যের সঙ্গে শক্ত করে বাঁধা, মাশদূদীনা বা'দুহুম বি-বা'দ। এ পাঠে শিকল এক অপরাধী থেকে আরেক অপরাধী পর্যন্ত চলে গেছে।"
          },
          {
            "en": "Ibn Kathir sharpens it: some joined to others, the peers and those of a like kind gathered together, each sort with its sort. He supports this with other verses. Gather those who did wrong and their azwaj, their counterparts (37:22). And when the souls are paired (81:7). And when they are thrown into a narrow place of it, bound together, they will cry out there for destruction (25:13). And the devils, every builder and diver, and others bound together in fetters (38:37 and 38:38), where the very phrase muqarranina fi al-asfad occurs again.",
            "bn": "ইবন কাসীর কথাটা আরও স্পষ্ট করেন: একে অন্যের সঙ্গে জোড়া, সমগোত্রীয় আর একই ধরনের লোকদের একত্র করা হবে, প্রত্যেক শ্রেণিকে তার শ্রেণির সঙ্গে। এর সমর্থনে তিনি অন্য আয়াত আনেন। যারা যুলম করেছে তাদের আর তাদের আযওয়াজ, তাদের সমগোত্রীয়দের একত্র করো (৩৭:২২)। আর যখন আত্মাগুলোকে জোড়া বাঁধা হবে (৮১:৭)। আর যখন তাদের একসঙ্গে বেঁধে জাহান্নামের কোনো সংকীর্ণ জায়গায় ফেলা হবে, তখন তারা সেখানে ধ্বংস কামনা করবে (২৫:১৩)। আর শয়তানদের, প্রত্যেক নির্মাতা ও ডুবুরিকে, আর শিকলে একসঙ্গে বাঁধা অন্যদের (৩৮:৩৭ ও ৩৮:৩৮)। এখানে হুবহু এই বাক্যাংশটিই আবার এসেছে: মুকাররানীনা ফিল আসফাদ।"
          },
          {
            "en": "A second reading binds each one to a companion of another kind. Al-Qurtubi and al-Baghawi both give it under qila, it is said: every disbeliever is joined with a devil, in al-Qurtubi's wording in one collar, in al-Baghawi's with his own devil in a chain. Both cite the same 37:22 and explain azwajahum there as their close companions from among the devils. So one verse serves two readings: for Ibn Kathir the azwaj are their likes, for this reported view their devils. Al-Qurtubi adds a further qila: the disbelievers are gathered in fetters just as they gathered in this world upon sins.",
            "bn": "দ্বিতীয় এক ব্যাখ্যায় প্রত্যেককে বাঁধা হয় ভিন্ন জাতের এক সঙ্গীর সঙ্গে। কুরতুবী ও বাগাভী দুজনেই কথাটা আনেন 'কীলা', বলা হয়, দিয়ে: প্রত্যেক কাফিরকে জুড়ে দেওয়া হবে এক শয়তানের সঙ্গে। কুরতুবীর ভাষায় এক বেড়ির মধ্যে, বাগাভীর ভাষায় নিজের শয়তানের সঙ্গে এক শিকলে। দুজনেই একই আয়াত ৩৭:২২ আনেন, আর সেখানে 'আযওয়াজাহুম'-এর ব্যাখ্যা করেন শয়তানদের মধ্য থেকে তাদের ঘনিষ্ঠ সঙ্গী। ফলে একটি আয়াত দুই ব্যাখ্যার কাজে লাগছে। ইবন কাসীরের কাছে আযওয়াজ মানে তাদের মতো লোক, আর এই বর্ণিত মতে তাদের শয়তান। কুরতুবী আরও একটি 'কীলা' যোগ করেন: দুনিয়ায় কাফিরেরা যেমন গুনাহের উপর একজোট হয়েছিল, তেমনি তাদের শিকলে একজোট করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands, Necks and Chains",
          "bn": "হাত, গলা আর শিকল"
        },
        "p": [
          {
            "en": "A third reading looks at the body rather than at a partner. At-Tabari gives it in his own voice: their hands and feet are bound to their necks with al-asfad, a bond of collar or chain. Al-Baghawi reports it, again under qila: their hands and feet are joined to their necks with fetters and shackles. The Muyassar takes a similar line in its own words: bound with shackles, their hands and feet joined by chains, in humiliation and disgrace. On this view what is joined together is a person's own limbs.",
            "bn": "তৃতীয় এক ব্যাখ্যা সঙ্গীর দিকে নয়, শরীরের দিকে তাকায়। তাবারী এটি বলেন নিজের কথা হিসেবে: তাদের হাত-পা আসফাদ দিয়ে গলার সঙ্গে বাঁধা থাকবে, আর আসফাদ হলো বেড়ি বা শিকলের বাঁধন। বাগাভী এটিও আনেন 'কীলা' দিয়ে: তাদের হাত-পা বেড়ি আর শিকল দিয়ে গলার সঙ্গে জুড়ে দেওয়া হবে। মুয়াসসার নিজের ভাষায় কাছাকাছি কথা বলে: বেড়িতে বাঁধা, হাত-পা শিকলে জোড়া, অপমান আর লাঞ্ছনার মধ্যে। এ ব্যাখ্যায় যা জোড়া লাগানো হয়, তা মানুষের নিজেরই হাত-পা।"
          },
          {
            "en": "As-Sa'di joins the two ideas of grouping and chaining. Every group of the criminals who shared one kind of deed, kull ahli 'amal, is chained with chains of fire, and they are led to the punishment in the most abject and hideous form. Ma'arif al-Qur'an, in a passage covering the verses around this one, says the culprits will be shackled together in chains, each group huddled separately and then shackled together. Here the bond is neither a single partner nor one's own limbs, but the others who did the same work.",
            "bn": "সা'দী দল বাঁধা আর শিকল পরানো, দুটি ধারণা একসঙ্গে আনেন। অপরাধীদের মধ্যে যারা একই ধরনের আমল করেছে, কুল্লু আহলি 'আমাল, প্রত্যেক এমন দলকে আগুনের শিকলে বাঁধা হবে। তারপর তাদের টেনে নেওয়া হবে আযাবের দিকে, সবচেয়ে লাঞ্ছিত ও বীভৎস চেহারায়। মাআরিফুল কুরআন এ আয়াতের আশপাশের আয়াতগুলো একসঙ্গে আলোচনা করতে গিয়ে বলে, অপরাধীদের শিকলে একসঙ্গে বাঁধা হবে: প্রতিটি দলকে আলাদা করে জড়ো করে তারপর একসঙ্গে বাঁধা হবে। এখানে বাঁধন কোনো একক সঙ্গীর সঙ্গে নয়, নিজের হাত-পায়ের সঙ্গেও নয়, বরং যারা একই কাজ করেছে তাদের সঙ্গে।"
          },
          {
            "en": "None of the commentators consulted here weighs one of these readings against another. Al-Qurtubi and al-Baghawi each set a plain gloss first and then list the others with it is said, and Ibn Kathir gives his own without discussing the rest. The article leaves them side by side as the sources do. Bound to one another, to a like, to a devil, hands to neck, or group by deed: each is a reading of the same six words, and the reader is not asked here to decide between them.",
            "bn": "যেসব তাফসীর সামনে আছে, তার কোনোটিই এসব ব্যাখ্যার একটিকে অন্যটির উপর প্রাধান্য দেয়নি। কুরতুবী ও বাগাভী দুজনেই আগে একটি সরল ব্যাখ্যা দিয়েছেন, তারপর বাকিগুলো 'বলা হয়' বলে পাশে রেখেছেন। ইবন কাসীর নিজের ব্যাখ্যা দিয়েছেন, অন্যগুলো নিয়ে আলোচনা করেননি। উৎসগুলো যেভাবে রেখেছে, এ লেখাও সেভাবে ব্যাখ্যাগুলো পাশাপাশি রাখছে। একে অন্যের সঙ্গে, সমগোত্রীয়ের সঙ্গে, শয়তানের সঙ্গে, হাত গলার সঙ্গে, কিংবা একই আমলের দলের সঙ্গে। সবই একই ছয়টি শব্দের ব্যাখ্যা, আর পাঠককে কোনোটি বেছে নিতে হবে, এমন দায় এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asfad, the Fetters",
          "bn": "আসফাদ: বেড়ি আর শিকল"
        },
        "p": [
          {
            "en": "Ibn Kathir defines al-asfad as al-quyud, shackles, and names those who said so: Ibn 'Abbas, Sa'id ibn Jubayr, al-A'mash and 'Abd al-Rahman ibn Zayd. The word is well known in the language, he adds, and quotes a line of the poet 'Amr ibn Kulthum in which his side came home with kings musaffadin, in fetters. Al-Qurtubi gives al-asfad a pair of meanings, al-aghlal wa-al-quyud, collars and shackles, with the singular safad.",
            "bn": "ইবন কাসীর আল-আসফাদের অর্থ বলেন আল-কুয়ূদ, বেড়ি। আর যারা এ কথা বলেছেন তাঁদের নামও দেন: ইবন আব্বাস, সাঈদ ইবন জুবাইর, আ'মাশ আর আবদুর রহমান ইবন যায়দ। তিনি যোগ করেন, ভাষায় শব্দটি সুপরিচিত। প্রমাণ হিসেবে কবি আমর ইবন কুলসূমের একটি পঙক্তি আনেন, যেখানে কবির পক্ষ রাজাদের বেড়ি পরিয়ে, মুসাফফাদীন অবস্থায়, ঘরে ফিরেছিল। কুরতুবী আল-আসফাদের দুটি অর্থ দেন: আল-আগলাল ওয়াল কুয়ূদ, গলার বেড়ি আর শিকল। এর একবচন সাফাদ।"
          },
          {
            "en": "The grammarians' notes follow. Al-Qurtubi: safadtuhu safdan means I fettered him, and to express more of it, one says saffadtuhu tasfidan, with the doubled letter. Al-Baghawi: whoever you bind with a firm binding, you have fettered him. He cites Abu 'Ubayda for the two participles, masfud and musaffad. Al-Qurtubi also quotes Hassan ibn Thabit on every captive whose safad, his collar, is tied tight. The picture the lexicon builds is not of a light restraint but of something fastened hard and meant to hold.",
            "bn": "তারপর আসে ভাষাবিদদের কথা। কুরতুবী বলেন, সাফাদতুহু সাফদান মানে আমি তাকে বেড়ি পরালাম। আর মাত্রা বাড়িয়ে বলতে চাইলে বলা হয় সাফফাদতুহু তাসফীদান, অক্ষর দ্বিগুণ করে। বাগাভী বলেন, কাউকে শক্ত বাঁধনে বাঁধলে তুমি তাকে সাফাদ করলে। এর দুটি রূপের জন্য তিনি আবু উবাইদার বরাত দেন: মাসফূদ আর মুসাফফাদ। কুরতুবী হাসসান ইবন সাবিতের একটি পঙক্তিও আনেন, যেখানে প্রত্যেক বন্দির সাফাদ, তার গলার বেড়ি, কষে বাঁধা। অভিধান যে ছবি আঁকে, তা হালকা কোনো আটকে রাখা নয়। শক্ত করে লাগানো বাঁধন, যা ধরে রাখার জন্যই তৈরি।"
          },
          {
            "en": "Then al-Qurtubi turns the word over. Asfadtuhu isfadan, he writes, means I gave to him, and some say both forms serve for fettering and for giving alike. He quotes al-Nabigha using safad for a gift, and gives the reason: the gift is called safad because it binds and makes a servant of the one who receives it. He closes with Abu al-Tayyib: I bound myself in your shelter out of love, and whoever finds kindness a fetter is fettered by it. This is a note on the word, not his reading of the verse, and the article treats it that way.",
            "bn": "এরপর কুরতুবী শব্দটিকে উল্টো দিক থেকে দেখান। তিনি লেখেন, আসফাদতুহু ইসফাদান মানে আমি তাকে দান করলাম। কেউ কেউ বলেন, দুটো রূপই বেড়ি পরানো আর দান করা, দুই অর্থেই চলে। নাবিগার একটি পঙক্তিতে সাফাদ মানে উপহার, আর কুরতুবী কারণও বলেন: উপহারকে সাফাদ বলা হয়, কারণ তা গ্রহীতাকে বেঁধে ফেলে, তাকে দাতার বান্দা বানিয়ে দেয়। শেষে তিনি আবুত তাইয়িবের পঙক্তি আনেন: ভালোবাসার টানে তোমার ছায়ায় নিজেকে বেঁধেছি, যে দয়াকে বেড়ি হিসেবে পায়, সে তাতে বাঁধা পড়ে। এটা শব্দ নিয়ে তাঁর মন্তব্য, আয়াতের ব্যাখ্যা নয়। এ লেখাও একে সেভাবেই দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added to the Picture",
          "bn": "ছবিতে বাড়তি রং নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse, so none is quoted here. Ibn Kathir's abridged English commentary does cite a narration collected by Muslim, but it sits under the next verse's garments of pitch and is not attached to this one, so it is left aside. At-Tabari's reports here are glosses on the word al-asfad, from Ibn Abbas (RA), ad-Dahhak, Qatada, al-A'mash and Ibn Zayd, and none of them is a saying of the Prophet ﷺ. Nothing is borrowed to fill in what this verse leaves unsaid.",
            "bn": "সামনে থাকা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস উদ্ধৃত করা হচ্ছে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে মুসলিমের সংকলিত একটি বর্ণনা আছে ঠিকই, তবে সেটি এসেছে পরের আয়াতের আলকাতরার পোশাকের আলোচনায়, এ আয়াতের সঙ্গে জোড়া নয়। তাই সেটি বাদ রাখা হলো। তাবারী এখানে যে বর্ণনাগুলো আনেন, সেগুলো আসফাদ শব্দের ব্যাখ্যা, ইবন আব্বাস (রাঃ), দাহহাক, কাতাদা, আ'মাশ ও ইবন যায়দ থেকে। তার কোনোটিই নবী ﷺ-এর বাণী নয়। এ আয়াত যা বলেনি, তা ভরাট করতে বাইরে থেকে কিছু টেনে আনা হয়নি।"
          },
          {
            "en": "What the verse gives is spare: a sight, a Day, people bound, and fetters. It does not give the length of the chains, their metal or their number, and neither do the commentators on this verse. Ibn Kathir's evidence is other verses; al-Qurtubi's and al-Baghawi's is the language and its poetry. Ma'arif al-Qur'an, in its passage on this group of verses, pauses on a caution: the reality of these things is known to Allah alone, and a servant's part is to live by his commitment to Him rather than to go searching for the causes of His workings.",
            "bn": "আয়াত যা দেয়, তা খুবই সংক্ষিপ্ত: একটি দৃশ্য, একটি দিন, বাঁধা মানুষ, আর শিকল। শিকল কত লম্বা, কোন ধাতুর, কতগুলো, আয়াত তা বলে না। এ আয়াতের তাফসীরকারেরাও বলেননি। ইবন কাসীরের প্রমাণ অন্য আয়াত। কুরতুবী আর বাগাভীর প্রমাণ আরবি ভাষা আর তার কবিতা। মাআরিফুল কুরআন এই আয়াতগুচ্ছের আলোচনায় এক জায়গায় থেমে সতর্ক করে: এসব বিষয়ের প্রকৃত অবস্থা কেবল আল্লাহই জানেন। বান্দার কাজ তাঁর প্রতি নিজের অঙ্গীকার নিয়ে বেঁচে থাকা, তাঁর কাজের কারণ খুঁজে বেড়ানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living Name in It",
          "bn": "এতে জীবিত কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the Hereafter as the text describes it: a scene on a Day that has not yet come, shown to the Prophet ﷺ and to whoever hears it. It names no living person and no community. It licenses no contempt for anyone, and it gives no one the right to point at a neighbour, a rival or a people and call them al-mujrimun. The commentators defined the word by description, not by name, and the judgement on that Day belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আখিরাতের বর্ণনা দেয়, ঠিক যেভাবে আয়াতের ভাষা দেয়: এমন এক দিনের দৃশ্য যা এখনো আসেনি, দেখানো হয়েছে নবী ﷺ-কে আর যে-ই আয়াতটি শোনে তাকে। এতে কোনো জীবিত মানুষের নাম নেই, কোনো সম্প্রদায়েরও নয়। কাউকে তুচ্ছ করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির দিকে আঙুল তুলে তাদের 'আল-মুজরিমূন' বলার অধিকারও কাউকে দেয় না। তাফসীরকারেরা শব্দটির পরিচয় দিয়েছেন গুণ দিয়ে, নাম দিয়ে নয়। আর সেদিনের বিচার একমাত্র আল্লাহর হাতে।"
          },
          {
            "en": "The warning points the other way, at the one reading. Several of the readings above set people beside those who resembled them or kept them company: each sort with its sort, a disbeliever with the devil who was his close companion, each group of one kind of deed chained together. One says outright that they are gathered in fetters as they once gathered upon sins. If that is the picture, the verse is not asking me to find the criminals around me. It is asking me whom I am gathering with, and upon what, while the gathering is still mine to choose.",
            "bn": "সতর্কবাণীর মুখ উল্টো দিকে, যে পড়ছে তার দিকে। উপরের কয়েকটি ব্যাখ্যা মানুষকে দাঁড় করায় তাদের পাশে, যাদের সঙ্গে তার মিল ছিল বা যাদের সঙ্গ সে ধরে রেখেছিল: প্রত্যেক শ্রেণি তার শ্রেণির সঙ্গে, কাফির তার ঘনিষ্ঠ সঙ্গী শয়তানের সঙ্গে, একই আমলের প্রতিটি দল একসঙ্গে বাঁধা। একটি ব্যাখ্যা তো খোলাখুলিই বলে, দুনিয়ায় তারা যেমন গুনাহের উপর একজোট হয়েছিল, শিকলেও তেমনি একজোট হবে। ছবিটা যদি এমন হয়, তবে আয়াত আমাকে আশপাশের অপরাধীদের খুঁজে বের করতে বলছে না। আয়াত জিজ্ঞেস করছে, আমি কাদের সঙ্গে জোট বাঁধছি, কিসের উপর, যখন জোট বাছাইয়ের সুযোগ এখনো আমার হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bonds Chosen Now",
          "bn": "এখন যে বাঁধন বেছে নিই"
        },
        "p": [
          {
            "en": "Few bonds in a life are tied in one moment. Most are tied a little at a time: the friends I sit with most evenings, the group chat I open first, the jokes I laugh along with, the habits I return to when no one is watching. None of these feels like a chain while it is being tied. The verse shows what a bond looks like when it can no longer be loosened. That is a reason to look at my own bonds today, while loosening one still takes only a decision and some effort.",
            "bn": "জীবনের খুব কম বাঁধনই এক মুহূর্তে বাঁধা হয়। বেশিরভাগ বাঁধা পড়ে একটু একটু করে: যাদের সঙ্গে প্রায় প্রতি সন্ধ্যায় বসি, যে গ্রুপ চ্যাট সবার আগে খুলি, যে ঠাট্টায় সবার সঙ্গে হেসে উঠি, কেউ না দেখলে যে অভ্যাসে ফিরে যাই। বাঁধার সময় এগুলোর কোনোটিকেই শিকল মনে হয় না। আয়াতটি দেখায়, বাঁধন যখন আর খোলা যায় না, তখন তা কেমন দেখায়। আজই নিজের বাঁধনগুলোর দিকে তাকানোর কারণ এটাই। এখনো একটা বাঁধন খুলতে লাগে শুধু সিদ্ধান্ত আর কিছুটা চেষ্টা।"
          },
          {
            "en": "Al-Qurtubi's note on the word leaves a second thought. Safad is a fetter, and it is also a gift, because kindness binds whoever receives it. Not every bond is a chain to be feared. Good company, a friend who reminds me of Allah, a gathering where His name is mentioned, kindness given and received for His sake: these bind too, and they are bonds worth choosing. The verse sets the fetters of that Day before the reader, and leaves the reader free, today, to choose which ties to loosen and which to tighten.",
            "bn": "শব্দটি নিয়ে কুরতুবীর মন্তব্য আরেকটি ভাবনা রেখে যায়। সাফাদ মানে বেড়ি, আবার সাফাদ মানে উপহারও, কারণ দয়া গ্রহীতাকে বেঁধে ফেলে। সব বাঁধনই ভয় পাওয়ার মতো শিকল নয়। ভালো মানুষের সঙ্গ, এমন বন্ধু যে আল্লাহর কথা মনে করিয়ে দেয়, এমন মজলিস যেখানে তাঁর জিকির হয়, তাঁর সন্তুষ্টির জন্য দেওয়া-নেওয়া দয়া, এগুলোও বাঁধে। আর এসব বাঁধনই বেছে নেওয়ার মতো। আয়াত সেদিনের শিকল পাঠকের সামনে রাখে, আর আজ পাঠককে স্বাধীন রাখে: কোন বাঁধন ঢিলে করবেন, কোনটা আরও শক্ত করবেন, তা বেছে নেওয়ার জন্য।"
          }
        ]
      }
    ]
  },
  "14:50": {
    "sections": [
      {
        "h": {
          "en": "What They Wear, What Covers Them",
          "bn": "গায়ে যা, মুখ ঢাকে যা"
        },
        "p": [
          {
            "en": "Sarabiluhum min qatiranin wa-taghsha wujuhahumu n-nar: their garments are of pitch, and the Fire covers their faces. In Arabic the verse is six words long, the same length as the one before it, and it carries on the same sight. The Prophet ﷺ has just been told that he will see the criminals that Day bound together in fetters (14:49). The word their, in their garments and their faces, points back to them. Two things are said of them here: what they wear, and what covers their faces.",
            "bn": "সারাবীলুহুম মিন কাতিরানিন ওয়া তাগশা উজূহাহুমুন নার: তাদের জামা আলকাতরার, আর আগুন তাদের মুখ ঢেকে ফেলছে। আরবিতে আয়াতটিতে ছয়টি শব্দ, ঠিক আগের আয়াতের সমান। দৃশ্যটাও একই, সেখান থেকেই চলছে। নবী ﷺ-কে একটু আগে বলা হয়েছে, সেদিন তিনি অপরাধীদের শিকলে একসঙ্গে বাঁধা দেখবেন (১৪:৪৯)। এখানে 'তাদের' বলতে সেই অপরাধীরাই। তাদের সম্পর্কে এ আয়াত দুটি কথা বলে: গায়ে কী আছে, আর মুখ কীসে ঢাকা পড়ছে।"
          },
          {
            "en": "At-Tabari, opening this passage, says who they are: those who disbelieved in Allah and so, in this world, committed the crime of shirk. How they are bound, and to whom, is the subject of the reflection on 14:49, and the changed earth has its own at 14:48; neither is retold here. This article stays with the two things the verse names and with what the commentators say about its words. It adds nothing of its own to the picture, because the verse itself stops after six words.",
            "bn": "এরা কারা, তাবারী এ অংশের শুরুতেই তা বলে দেন: যারা আল্লাহকে অস্বীকার করেছে, আর এভাবে দুনিয়ায় শিরকের অপরাধ করেছে। তারা কীভাবে বাঁধা, কার সঙ্গে বাঁধা, সে আলোচনা আছে ১৪:৪৯ আয়াতের লেখায়। বদলে যাওয়া পৃথিবীর কথা আছে ১৪:৪৮ আয়াতের লেখায়। এখানে সেসব আবার বলা হচ্ছে না। আয়াত যে দুটি জিনিসের নাম নিয়েছে, আর তাফসীরকারেরা এর শব্দগুলো নিয়ে যা বলেছেন, এ লেখা তাতেই থাকবে। ছবিতে নিজে থেকে কিছু যোগ করবে না, কারণ আয়াত নিজেই ছয়টি শব্দে থেমে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sirbal, an Ordinary Shirt",
          "bn": "সিরবাল মানে সাধারণ জামা"
        },
        "p": [
          {
            "en": "Sarabil is the plural of sirbal. At-Tabari explains it as the shirts they wear, and relays the same from Ibn Zayd: the sarabil are shirts. As proof he quotes half a line of Imru' al-Qays in which the poet forgets his own sirbal. Al-Baghawi gives the same meaning and the same singular. Al-Qurtubi credits it to Ibn Durayd and others, and adds the verbs that come from it: tasarbaltu, I put on a sirbal, and sarbaltu, I put one on someone else.",
            "bn": "সারাবীল শব্দটি সিরবালের বহুবচন। তাবারী এর অর্থ করেন, যে জামা তারা গায়ে দেয়। ইবন যায়দ থেকেও তিনি একই কথা আনেন: সারাবীল মানে জামা। প্রমাণ হিসেবে তোলেন ইমরুউল কায়সের আধখানা পঙ্‌ক্তি, যেখানে কবি নিজের সিরবালের কথাই ভুলে যান। বাগাভীও একই অর্থ আর একই একবচন দেন। কুরতুবী অর্থটি আনেন ইবন দুরাইদ ও অন্যদের থেকে। সঙ্গে এ শব্দের ক্রিয়াও দেখান: তাসারবালতু, আমি সিরবাল পরলাম, আর সারবালতু, আমি অন্যকে পরালাম।"
          },
          {
            "en": "Al-Qurtubi's own witness is a line of Ka'b ibn Malik about the band around the Prophet ﷺ, whose sarabil in battle are of the weaving of Dawud (AS), the prophet whom Allah taught to make armour (21:80). Others use a wider word: Ibn Kathir, as-Sa'di and al-Muyassar all say thiyab, their clothes. So nothing in the word itself is strange or frightening. It is what a person pulls on in the morning, or what a fighter wears for safety. What frightens comes in the next two words, min qatiran, of pitch.",
            "bn": "কুরতুবী নিজে সাক্ষী আনেন কা'ব ইবন মালিক (রাঃ)-এর একটি পঙ্‌ক্তি। সেখানে নবী ﷺ-এর চারপাশের দলটির কথা, যুদ্ধে যাদের গায়ের সারাবীল দাউদ (আঃ)-এর বোনা। এই নবীকেই আল্লাহ বর্ম বানানো শিখিয়েছিলেন (২১:৮০)। অন্যরা আরও সাধারণ একটা শব্দ নেন: ইবন কাসীর, সা'দী আর মুয়াসসার তিন জায়গাতেই আছে সিয়াব, মানে কাপড়চোপড়। তাই শব্দটার নিজের মধ্যে ভয়ের কিছু নেই। সকালে মানুষ যা গায়ে দেয়, কিংবা যোদ্ধা যা পরে প্রাণ বাঁচাতে, সিরবাল সেটাই। ভয়টা আসে পরের দুই শব্দে: মিন কাতিরান, আলকাতরার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Once a Gift",
          "bn": "একই শব্দ, যেখানে তা নিয়ামত"
        },
        "p": [
          {
            "en": "The word sarabil stands in only two verses of the Qur'an, and the other is 16:81. There it comes twice, and both times as a favour: Allah made for you garments that guard you from the heat, and garments that guard you in your fighting. The reflection on 16:81 goes through those gifts one by one. Setting that verse beside this one is this article's own step; none of the commentaries read here takes it. But the two verses share a rare word, and the contrast between them is plain.",
            "bn": "সারাবীল শব্দটি কুরআনে আছে মাত্র দুটি আয়াতে। অন্যটি ১৬:৮১। সেখানে শব্দটি এসেছে দুবার, আর দুবারই নিয়ামত হিসেবে: আল্লাহ তোমাদের জন্য এমন জামা দিয়েছেন যা গরম থেকে বাঁচায়, আর এমন জামা যা লড়াইয়ে বাঁচায়। ১৬:৮১ আয়াতের লেখায় সেই নিয়ামতগুলোর কথা একে একে আছে। আয়াত দুটিকে পাশাপাশি রাখা এ লেখার নিজের কাজ, এখানে পড়া কোনো তাফসীরে তা নেই। তবে এমন বিরল একটা শব্দ দুই জায়গায় এলে তফাতটা চোখে পড়েই।"
          },
          {
            "en": "In 16:81 the garment stands between the body and what would hurt it. Here the garment is of qatiran, and on either explanation of that word it guards from nothing. For the people of this verse, what was given in the world as a shield is no longer one. A related picture comes in 22:19, with the other word, thiyab: garments of fire cut out for those who disbelieved. Both verses take one of the plainest comforts a person has, being clothed, and show a Day on which it gives no comfort at all.",
            "bn": "১৬:৮১ আয়াতে জামা দাঁড়ায় শরীর আর কষ্টের মাঝখানে। এখানে জামা কাতিরানের। এ শব্দের যে ব্যাখ্যাই নেওয়া হোক, সে জামা কিছুই ঠেকায় না। দুনিয়ায় যা ঢাল হিসেবে দেওয়া হয়েছিল, এ আয়াতের মানুষগুলোর জন্য তা আর ঢাল নয়। কাছাকাছি একটা ছবি আছে ২২:১৯ আয়াতে, অন্য শব্দটি দিয়ে, সিয়াব: যারা কুফরি করেছে তাদের জন্য কাটা আগুনের পোশাক। গায়ে কাপড় থাকা মানুষের সবচেয়ে সাধারণ আরামগুলোর একটি। দুই আয়াতই এমন এক দিন দেখায়, যেদিন তাতে কোনো আরাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Tar Kept for Camels",
          "bn": "উটের গায়ে মাখার আলকাতরা"
        },
        "p": [
          {
            "en": "What is qatiran? The first answer is something the Arabs kept for their animals: the tar smeared on camels. At-Tabari gives this as his own explanation and supports it from al-Hasan, who says it is the qatiran of camels, and in another chain explains it as the salve put on them. Al-Qurtubi also names al-Hasan for this view. Al-Baghawi states it without naming anyone. Ibn Kathir says it is what camels are coated with, and credits that to Qatada.",
            "bn": "কাতিরান কী? প্রথম উত্তরটা আরবদের পশুপালনের জিনিস: উটের গায়ে যে আলকাতরা মাখানো হয়। তাবারী নিজের ব্যাখ্যা হিসেবে এটাই দেন, আর সমর্থন আনেন হাসান থেকে। হাসান বলেন, এ হলো উটের কাতিরান। আরেক সনদে তিনি এর অর্থ করেন উটের গায়ে দেওয়ার মলম। কুরতুবীও এ মত আনেন হাসানের নামে। বাগাভী কারও নাম না নিয়ে একই কথা বলেন। ইবন কাসীর বলেন, উটের গায়ে যা লেপা হয় তা-ই কাতিরান, আর কথাটি তিনি কাতাদার বলে জানান।"
          },
          {
            "en": "Why that substance? Ibn Kathir's text says that nothing clings to fire more closely. Al-Qurtubi says it makes the fire blaze in them more strongly. As-Sa'di mentions three things: how fiercely the fire flares, its heat, and its foul smell. Al-Muyassar calls it highly flammable, and Ma'arif al-Qur'an describes a tar-like oil that would catch fire instantly. These are the commentators' reasons, and they are given here as theirs. The verse itself names the material and leaves it at that.",
            "bn": "এত কিছু থাকতে এ জিনিস কেন? ইবন কাসীরের কিতাবে আছে, আগুনের সঙ্গে এর চেয়ে বেশি লেগে থাকে এমন কিছু নেই। কুরতুবী বলেন, এতে তাদের গায়ে আগুন আরও জোরে জ্বলে। সা'দী তিনটি কথা বলেন: আগুনের তীব্র জ্বলে ওঠা, তার উত্তাপ আর তার দুর্গন্ধ। মুয়াসসার একে বলে অত্যন্ত দাহ্য। মাআরিফুল কুরআনের ভাষায় এ আলকাতরার মতো এক তেল, যাতে মুহূর্তেই আগুন ধরে যায়। কারণগুলো তাফসীরকারদের, এখানে তাঁদের কথা হিসেবেই রাখা হলো। আয়াত শুধু জিনিসটার নাম নিয়েছে, আর কিছু বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Copper, Melted and Hot",
          "bn": "নাকি গলানো গরম তামা"
        },
        "p": [
          {
            "en": "The second answer is copper. At-Tabari introduces it with the words some of them said, and gives chains to Mujahid, to Ibn 'Abbas through Ibn Jurayj, and to Qatada. Ibn Kathir writes that Ibn 'Abbas used to say the qatiran is molten copper, and that hot copper at the limit of its heat is also related from Mujahid, 'Ikrima, Sa'id ibn Jubayr, al-Hasan and Qatada. Al-Qurtubi has it through Hammad. Beside molten copper he recalls 18:96, where qitr is called for to be poured, and both he and al-Baghawi recall the scalding water of 55:44.",
            "bn": "দ্বিতীয় উত্তর তামা। 'কেউ কেউ বলেছেন' বলে তাবারী কথাটি তোলেন, আর সনদ দেন মুজাহিদ, ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ), আর কাতাদা পর্যন্ত। ইবন কাসীর লেখেন, ইবন আব্বাস (রাঃ) বলতেন, কাতিরান হলো গলানো তামা। উত্তাপের শেষ সীমায় পৌঁছা গরম তামার কথা মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, হাসান আর কাতাদা থেকেও বর্ণিত। কুরতুবী তা আনেন হাম্মাদের সূত্রে। গলানো তামার প্রসঙ্গে তিনি মনে করান ১৮:৯৬ আয়াত, যেখানে ঢালার জন্য কিতর চাওয়া হয়। আর তিনি ও বাগাভী দুজনেই আনেন ৫৫:৪৪ আয়াতের ফুটন্ত পানির কথা।"
          },
          {
            "en": "The two answers do not divide neatly by name. Al-Hasan stands for camel tar in at-Tabari and al-Qurtubi, and for hot copper in Ibn Kathir's list. Qatada stands for the tar in Ibn Kathir and for copper in at-Tabari, and Ibn Kathir names him for copper as well. At-Tabari's own explanation is the tar, yet he records the copper without arguing against that meaning. This article leaves both standing. They meet on one point: tar that takes fire, or metal at its hottest, is a shirt that does the opposite of a shirt's work.",
            "bn": "নাম ধরে দুই মতকে পরিষ্কার দুই ভাগ করা যায় না। তাবারী আর কুরতুবীর কিতাবে হাসান আছেন উটের আলকাতরার পক্ষে, অথচ ইবন কাসীরের তালিকায় তিনি গরম তামার পক্ষে। কাতাদা ইবন কাসীরের কাছে আলকাতরার পক্ষে, তাবারীর কাছে তামার পক্ষে, আবার ইবন কাসীরও তামার বেলায় তাঁর নাম নেন। তাবারীর নিজের ব্যাখ্যা আলকাতরা, তবু তামার অর্থটা তিনি তুলে ধরেন কোনো আপত্তি ছাড়াই। এ লেখাও দুটোকেই রেখে দিচ্ছে। একটা জায়গায় দুটো মিলে যায়: আগুন ধরে যাওয়া আলকাতরা হোক বা চরম গরম ধাতু, এ জামা করে জামার কাজের ঠিক উল্টোটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Over the Noblest Part",
          "bn": "সবচেয়ে সম্মানের অঙ্গটি"
        },
        "p": [
          {
            "en": "Wa-taghsha wujuhahumu n-nar: and the Fire covers their faces. The commentators explain the verb in words that are close but not the same. Al-Baghawi: it rises over them. Al-Qurtubi: it strikes their faces and so covers them. At-Tabari and al-Muyassar: it scorches their faces and burns them. Ibn Kathir compares 23:104, where the Fire scorches their faces. As-Sa'di: it surrounds them, and they burn in it from every side. From the same root comes al-Ghashiya, the Covering, the name in 88:1, which has its own reflection.",
            "bn": "ওয়া তাগশা উজূহাহুমুন নার: আর আগুন তাদের মুখ ঢেকে ফেলছে। ক্রিয়াটির ব্যাখ্যায় তাফসীরকারদের কথা কাছাকাছি, তবে এক নয়। বাগাভী: আগুন মুখের উপরে উঠে আসে। কুরতুবী: আগুন মুখে আঘাত করে, আর এভাবে ঢেকে ফেলে। তাবারী ও মুয়াসসার: আগুনের আঁচ মুখে লাগে আর তা পুড়িয়ে দেয়। ইবন কাসীর মিলিয়ে দেখেন ২৩:১০৪ আয়াতের সঙ্গে, যেখানে আগুন তাদের মুখ ঝলসে দেয়। সা'দী: আগুন মুখকে ঘিরে ফেলে, আর সব দিক থেকে তা পোড়ে। একই ধাতু থেকে এসেছে আল-গাশিয়া, যা ঢেকে ফেলে। নামটি আছে ৮৮:১ আয়াতে, তার আলাদা লেখাও আছে।"
          },
          {
            "en": "Why are the faces named, when the garment is already on the body? As-Sa'di answers in passing: the face is the noblest part of the body, and what is said of it holds for the rest all the more. The face and the Fire meet in 21:39 too, where those who disbelieved cannot hold it back from their faces, and in 39:24, where a man shields himself with his face from the worst of the punishment. Each of those verses has its own reflection. The point here is short: the shirt guards nothing, and no shield for the face is mentioned.",
            "bn": "জামা তো শরীরে আছেই, তাহলে আলাদা করে মুখের কথা কেন? সা'দী কথার ফাঁকে উত্তরটা দিয়ে দেন: মুখ শরীরের সবচেয়ে সম্মানিত অঙ্গ, তাই মুখের যে অবস্থা, বাকি শরীরের বেলায় তা আরও বেশি খাটে। মুখ আর আগুনের কথা একসঙ্গে আছে ২১:৩৯ আয়াতেও, যেখানে কাফিররা মুখ থেকে আগুন সরাতে পারবে না। আছে ৩৯:২৪ আয়াতে, যেখানে মানুষ কঠিন আযাব ঠেকাতে চায় নিজের মুখ দিয়ে। দুটি আয়াতেরই আলাদা লেখা আছে। এখানে কথাটা ছোট: জামা কিছুই ঠেকায় না, আর মুখের জন্য কোনো ঢালের কথা আয়াতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Repaid, Not Wronged",
          "bn": "জুলুম নয়, নিজের কামাই"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment by turning from the scene to its justice. This, he says, is no wrong done to them by Allah; it is only the recompense for what they sent ahead and earned. The next verse, 14:51, gives that reason in the Qur'an's own words: so that Allah may repay every soul for what it earned. At-Tabari reads it as the reason for what comes before it. Allah did this to them as a recompense for the sins they earned in the world, and He repays the doer of good for his good and the doer of evil for his evil.",
            "bn": "সা'দী শেষ করেন দৃশ্য থেকে ইনসাফের দিকে ফিরে। তিনি বলেন, এ আল্লাহর পক্ষ থেকে তাদের উপর কোনো জুলুম নয়। তারা আগে যা পাঠিয়েছে আর যা কামাই করেছে, এ শুধু তারই প্রতিদান। পরের আয়াত ১৪:৫১ কারণটা বলে কুরআনের নিজের ভাষায়: যাতে আল্লাহ প্রত্যেককে তার কামাইয়ের প্রতিদান দেন। তাবারীও একে আগের কথার কারণ হিসেবেই পড়েন। দুনিয়ায় যে গুনাহ তারা কামাই করেছিল, আল্লাহ তারই বদলা দিলেন। যে ভালো করেছে তাকে তিনি দেন ভালোর প্রতিদান, আর যে মন্দ করেছে তাকে মন্দের।"
          },
          {
            "en": "That changes how the garment looks. It was not handed to them by accident on the Day. In as-Sa'di's words it answers to what they themselves sent ahead from the life they lived here. The picture that follows is this article's own: a person dresses for that Day a little at a time, with each thing he does and each thing he refuses to turn back from. And 14:51 leaves the other side open as well. Every soul is repaid for what it earned, and that includes the soul that spent its days earning good.",
            "bn": "এভাবে দেখলে জামাটার মানে বদলে যায়। সেদিন হঠাৎ করে তা তাদের হাতে ধরিয়ে দেওয়া হয়নি। সা'দীর কথায়, এখানকার জীবন থেকে তারা নিজেরা আগে যা পাঠিয়েছিল, এ তারই জবাব। এরপরের ছবিটা এ লেখার নিজের: মানুষ সেদিনের পোশাক গায়ে তোলে একটু একটু করে, প্রতিটি কাজ দিয়ে, আর যা থেকে সে ফিরে আসতে চায় না তা দিয়ে। ১৪:৫১ আয়াত অন্য দিকটাও খোলা রাখে। প্রত্যেকে তার কামাইয়ের প্রতিদান পাবে। যে মানুষ সারা জীবন নেকি কামাই করেছে, সে-ও তো এই প্রত্যেকের মধ্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "If She Does Not Repent",
          "bn": "যদি তওবা না করে"
        },
        "p": [
          {
            "en": "One hadith in Sahih Muslim (934) uses two of this verse's words, sirbal and qatiran, and Ibn Kathir and al-Qurtubi both set it beside the verse. Abu Malik al-Ash'ari relates it. The Prophet ﷺ named four customs from before Islam that his community would not abandon, wailing among them, and warned that a wailing woman who does not repent before she dies will be made to stand on the Day of Resurrection in a garment of pitch. Its full wording is in the reflection on 26:76. Ibn Kathir adds a similar report from Abu Umama with no collection or grading, so it is only mentioned.",
            "bn": "সহীহ মুসলিমের একটি হাদীসে (৯৩৪) এ আয়াতের দুটি শব্দ আছে, সিরবাল আর কাতিরান। ইবন কাসীর ও কুরতুবী দুজনেই হাদীসটি এ আয়াতের পাশে রাখেন। বর্ণনা করেছেন আবু মালিক আশআরী (রাঃ)। নবী ﷺ জাহিলিয়াতের চারটি অভ্যাসের নাম নেন, যা তাঁর উম্মত ছাড়বে না। বিলাপ করা তার একটি। তিনি সতর্ক করেন, যে বিলাপকারিণী মৃত্যুর আগে তওবা করে না, কিয়ামতের দিন তাকে দাঁড় করানো হবে আলকাতরার জামা গায়ে। পুরো বর্ণনা আছে ২৬:৭৬ আয়াতের লেখায়। আবু উমামা (রাঃ) থেকে কাছাকাছি আরেকটি বর্ণনা ইবন কাসীর আনেন, কিন্তু কোন সংকলনের বা কোন মানের তা বলেন না। তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "The weight of the hadith lies in its condition: if she does not repent before she dies. While she lives, repentance is still open to her. Nor is this a word against grief itself. The reflection on 53:38 keeps tears that cannot be held back apart from the formal wailing that was forbidden, and the reflection on 60:12 tells of the women who pledged to give that wailing up. So the verse shows a garment on a Day when nothing can be changed, and the hadith speaks of the time before it, when something can.",
            "bn": "হাদীসটির ভার তার শর্তে: যদি মৃত্যুর আগে তওবা না করে। যতদিন সে বেঁচে আছে, তওবার পথ তার জন্য খোলা। আর এ কথা শোকের বিরুদ্ধেও নয়। যে কান্না চেপে রাখা যায় না, আর যে আনুষ্ঠানিক বিলাপ নিষেধ করা হয়েছে, দুটো যে আলাদা, তা আছে ৫৩:৩৮ আয়াতের লেখায়। আর যে নারীরা সেই বিলাপ ছেড়ে দেওয়ার অঙ্গীকার করেছিলেন, তাঁদের কথা আছে ৬০:১২ আয়াতের লেখায়। আয়াত দেখায় এমন এক দিনের জামা, যেদিন আর কিছুই বদলানো যায় না। হাদীস বলে তার আগের সময়টার কথা, যখন বদলানো যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Clothes Are Fixed",
          "bn": "পোশাক বদলানোর সময় থাকতে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the criminals of 14:49, on the Day of Resurrection, under Allah's judgement. It licenses nothing against any living person or community: no insult, no threat, no harm, and no guessing at who will wear this garment. The hadith gives no such licence either. It is not a weapon to use on a woman weeping for her dead, or on women as a group; someone in grief needs gentleness. Who will stand among these criminals is known to Allah, and the verse names no one.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে তা এই: ১৪:৪৯ আয়াতের অপরাধীরা, কিয়ামতের দিন, আল্লাহর বিচারের সামনে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অপমান নয়, হুমকি নয়, ক্ষতি নয়, এ জামা কার গায়ে উঠবে তা নিয়ে অনুমানও নয়। হাদীসটিও তেমন কোনো অনুমতি দেয় না। আপনজন হারিয়ে যে নারী কাঁদছেন, তাঁর বিরুদ্ধে বা নারীজাতির বিরুদ্ধে এ কোনো অস্ত্র নয়। শোকের মানুষের দরকার নরম ব্যবহার। এই অপরাধীদের মধ্যে কে থাকবে তা আল্লাহ জানেন, আয়াত কারও নাম নেয়নি।"
          },
          {
            "en": "Then why show the scene at all? The reflection on 14:52 gives the answer Ma'arif al-Qur'an draws from the surah's last verse: it was described to warn people, so that whoever has some sense left would give up shirk while there was still time. Those inside the scene can change nothing in it. Those who hear it now can still change a great deal, and it is told to them for that reason.",
            "bn": "তাহলে এ দৃশ্য দেখানো কেন? সূরার শেষ আয়াত থেকে মাআরিফুল কুরআন যে উত্তর দেয়, তা আছে ১৪:৫২ আয়াতের লেখায়: এ দৃশ্যের কথা বলা হয়েছে মানুষকে সতর্ক করার জন্য, যাতে যার মধ্যে কিছুটা বোধবুদ্ধি বাকি আছে, সে সময় থাকতেই শিরক ছেড়ে দেয়। দৃশ্যের ভেতরে যারা আছে, তারা সেখানে কিছুই বদলাতে পারে না। যারা আজ তা শুনছে, তারা এখনো অনেক কিছু বদলাতে পারে। তাদের শোনানো হচ্ছে সেজন্যই।"
          },
          {
            "en": "So a small habit may be worth keeping. A shirt goes on every morning, and the face is washed in every wudu. Each can carry one quiet question: what am I earning today, and what should I turn back from before night? The Qur'an speaks of another garment too, the garment of taqwa, and calls it better (7:26). It is put on in ordinary hours, by what a person does and by what he leaves for Allah's sake. The garment of this verse is seen on that Day, but what leads to it, or away from it, is chosen here.",
            "bn": "তাই ছোট একটা অভ্যাস গড়ে নেওয়া যায়। জামা তো রোজ সকালেই পরি, মুখও ধুই প্রতিবার ওযুতে। এর যেকোনোটার সঙ্গে জুড়ে যেতে পারে একটা নীরব প্রশ্ন: আজ আমি কী কামাই করছি, আর রাত নামার আগে কোন জিনিস থেকে আমার ফিরে আসা দরকার? কুরআন আরেক পোশাকের কথাও বলে, তাকওয়ার পোশাক, আর তাকেই বলে উত্তম (৭:২৬)। সে পোশাক গায়ে ওঠে সাধারণ দিনগুলোতেই, মানুষ যা করে আর আল্লাহর জন্য যা ছেড়ে দেয় তা দিয়ে। এ আয়াতের জামা দেখা যাবে সেদিন। কিন্তু সেদিকে যাওয়া বা তা থেকে সরে আসা, বেছে নেওয়া হয় এখানেই।"
          }
        ]
      }
    ]
  },
  "14:51": {
    "sections": [
      {
        "h": {
          "en": "The Reason After the Scene",
          "bn": "দৃশ্যের পরে কারণ"
        },
        "p": [
          {
            "en": "Li-yajziya llahu kulla nafsin ma kasabat, inna llaha sari'u l-hisab: so that Allah may repay every soul for what it earned; Allah is swift in reckoning. In Arabic it is ten words. Three verses have just shown the Day itself: the earth changed and everyone standing before Allah (14:48), the criminals bound together (14:49), the garments and the Fire (14:50). Each has its own reflection, and none of it is retold here. This verse adds no new picture. It says what the pictures were for.",
            "bn": "লিয়াজযিয়াল্লাহু কুল্লা নাফসিম মা কাসাবাত, ইন্নাল্লাহা সারীউল হিসাব: যাতে আল্লাহ প্রত্যেককে তার কামাইয়ের প্রতিদান দেন; আল্লাহ দ্রুত হিসাব নেন। আরবিতে মোট দশটি শব্দ। আগের তিনটি আয়াতে সেই দিনটাই দেখানো হয়েছে: বদলে যাওয়া পৃথিবী আর আল্লাহর সামনে সবার দাঁড়ানো (১৪:৪৮), একসঙ্গে বাঁধা অপরাধীরা (১৪:৪৯), তাদের পোশাক আর আগুন (১৪:৫০)। প্রতিটির আলাদা আলোচনা আছে, এখানে তার পুনরাবৃত্তি নেই। এ আয়াত নতুন কোনো ছবি আঁকে না। ছবিগুলো কেন দেখানো হলো, সে কথাই বলে।"
          },
          {
            "en": "Both halves of the verse are heard elsewhere. Every soul and what it earned, in these same words, also stand in 2:281, 3:25 and 3:161, where the soul is paid in full and no one is wronged. Eight verses of the Qur'an, this one among them, end on the words swift in reckoning. In 3:199 they follow a promise of reward, and in 24:39 a picture of deeds that came to nothing. Here they follow the Fire, and the next verse, 14:52, closes the surah.",
            "bn": "আয়াতের দুটি অংশই কুরআনের অন্য জায়গায় শোনা যায়। প্রত্যেক প্রাণ আর তার কামাই, হুবহু এই শব্দে এসেছে ২:২৮১, ৩:২৫ আর ৩:১৬১ আয়াতেও। সেখানে প্রত্যেককে পুরোপুরি দিয়ে দেওয়া হয়, কারও উপর জুলুম হয় না। আর 'দ্রুত হিসাব গ্রহণকারী' কথাটি দিয়ে শেষ হয়েছে কুরআনের আটটি আয়াত, এটি তার একটি। ৩:১৯৯ আয়াতে কথাটি আসে পুরস্কারের ওয়াদার পরে, ২৪:৩৯ আয়াতে আসে নিষ্ফল আমলের ছবির পরে। এখানে এসেছে আগুনের কথার পরে। এর পরের আয়াত ১৪:৫২ দিয়েই সূরা শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the 'So That' Hangs On",
          "bn": "'যাতে' কথাটি কার সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "The verse opens with li, so that, and a so that must belong to something already said. At-Tabari ties it to the punishment just described: Allah did that to them as a recompense for the sins they earned in the world, so as to repay every soul. The Muyassar begins in nearly the same words, and al-Baydawi supplies the same link: He does that to them in order to repay. The Jalalayn looks further back, to barazu in 14:48, they shall come forth. People come out of their graves so that each may be repaid.",
            "bn": "আয়াতের শুরু 'লি' দিয়ে, মানে 'যাতে'। এমন কথা আগের কোনো কথার সঙ্গেই জোড়া থাকে। তাবারী একে জোড়েন সদ্য বলা শাস্তির সঙ্গে: দুনিয়ায় তারা যে গুনাহ কামাই করেছিল, তার বদলা হিসেবে আল্লাহ তাদের সঙ্গে এমন করলেন, যাতে প্রত্যেককে প্রতিদান দেন। মুয়াসসারের শুরুটাও প্রায় একই কথায়। বাইদাবীও একই সম্পর্ক দেখান: তাদের সঙ্গে তা করা হবে প্রতিদান দেওয়ার জন্য। জালালাইন তাকায় আরও পেছনে, ১৪:৪৮ আয়াতের 'বারাযূ' শব্দের দিকে, অর্থাৎ তারা বেরিয়ে আসবে। মানুষ কবর থেকে বেরিয়ে আসবে, যাতে প্রত্যেকে প্রতিদান পায়।"
          },
          {
            "en": "Ibn 'Ashur works from the other end and asks what the Day in 14:48 belongs to. He allows several answers, and two of them lead here. The Day may belong to swift in reckoning, placed first because of the weight of what happens in it: on the Day the earth is changed, Allah is swift in reckoning. Or it may belong to an unspoken verb that this verse points to: Allah will repay every soul on that Day. Either way the passage that began with a changed earth finds its completion in these words.",
            "bn": "ইবন আশূর শুরু করেন উল্টো দিক থেকে। তাঁর প্রশ্ন, ১৪:৪৮ আয়াতের 'যেদিন' কথাটি কার সঙ্গে যুক্ত? তিনি কয়েকটি উত্তর সম্ভব মনে করেন, তার দুটি এসে পৌঁছায় এখানে। একটি হলো, 'যেদিন' যুক্ত 'দ্রুত হিসাব গ্রহণকারী'-র সঙ্গে। সেদিনের ঘটনা এত গুরুতর বলেই কথাটি আগে এসেছে: যেদিন পৃথিবী বদলে যাবে, সেদিন আল্লাহ দ্রুত হিসাব নেবেন। অন্যটি হলো, এখানে একটি ক্রিয়া উহ্য আছে, আর এ আয়াতই তার ইশারা দেয়: সেদিন আল্লাহ প্রত্যেককে প্রতিদান দেবেন। যেভাবেই পড়ুন, বদলে যাওয়া পৃথিবীর কথা পূর্ণতা পায় এই আয়াতে এসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Soul, or Every Guilty One",
          "bn": "প্রত্যেকে, নাকি প্রত্যেক অপরাধী"
        },
        "p": [
          {
            "en": "Who is every soul? The commentators differ. Ar-Razi reports al-Wahidi's view that the souls of the disbelievers are meant, because what was just described could not fittingly be the recompense of people of faith. Az-Zamakhshari and al-Baydawi give a narrow reading first, every guilty soul, and then a wider reading: every soul, guilty or obedient. The wide reading, they explain, still fits the scene. When it is made known that the guilty are punished for their guilt, it is also known that the obedient are rewarded for their obedience.",
            "bn": "এই 'প্রত্যেকে' কারা? তাফসীরকারদের মত এখানে এক নয়। রাযী ওয়াহিদীর মত তুলে ধরেন: এখানে কাফিরদের প্রাণই উদ্দেশ্য, কারণ একটু আগে যা বলা হলো তা ঈমানদারদের প্রতিদান হিসেবে মানায় না। যামাখশারী আর বাইদাবী আগে দেন সংকীর্ণ অর্থটি, প্রত্যেক অপরাধী প্রাণ। তারপর দেন ব্যাপক অর্থ: অপরাধী হোক বা অনুগত, প্রত্যেক প্রাণ। তাঁদের ব্যাখ্যায় ব্যাপক অর্থটিও দৃশ্যের সঙ্গে মেলে। অপরাধীরা অপরাধের শাস্তি পায়, এটা জানা গেলে এটাও জানা হয়ে যায় যে অনুগতরা আনুগত্যের পুরস্কার পাবে।"
          },
          {
            "en": "Ar-Razi answers al-Wahidi along the same line. The wording can be left general, he says, because it tells us that Allah repays each person with what suits his work and his earning: for those who earned disbelief and disobedience, the punishment just mentioned; for those who earned faith and obedience, reward. At-Tabari had already read it so: every soul for the good and the evil it earned, the doer of good for his good and the doer of evil for his evil. Al-Baghawi, as-Sa'di, the Muyassar and the Jalalayn all say of good and evil.",
            "bn": "রাযী ওয়াহিদীকে জবাব দেন একই পথে। তিনি বলেন, শব্দটিকে ব্যাপক রাখা যায়। কারণ আয়াত জানাচ্ছে, আল্লাহ প্রত্যেককে তার আমল আর কামাইয়ের সঙ্গে মানানসই প্রতিদান দেন। যারা কুফর আর নাফরমানি কামাই করেছে, তাদের জন্য একটু আগে বলা শাস্তি। যারা ঈমান আর আনুগত্য কামাই করেছে, তাদের জন্য সওয়াব। তাবারী আগেই এভাবে পড়েছেন: ভালো হোক বা মন্দ, প্রত্যেকে নিজের কামাইয়ের প্রতিদান পাবে। যে ভালো করেছে সে ভালোর, যে মন্দ করেছে সে মন্দের। বাগাভী, সা'দী, মুয়াসসার আর জালালাইন, সবাই বলেন ভালো আর মন্দ দুটির কথাই।"
          },
          {
            "en": "The two questions meet in one remark of al-Baydawi. If so that is tied to they shall come forth, he says, then the wide reading is the only one left. The reason is easy to see: everyone comes out on that Day. The Jalalayn, which makes that very link, does read good and evil. Ibn Kathir reaches the same breadth through another verse. He explains the words as on the Day of Resurrection and sets beside them 53:31, where Allah repays those who did evil for what they did and those who did good with the best.",
            "bn": "বাইদাবীর একটি মন্তব্যে দুটি প্রশ্ন এসে মেলে। তিনি বলেন, 'যাতে' কথাটি যদি 'তারা বেরিয়ে আসবে'-র সঙ্গে জোড়া হয়, তবে ব্যাপক অর্থটিই কেবল বাকি থাকে। কারণটা বোঝা সহজ: সেদিন তো সবাই বেরিয়ে আসবে। জালালাইন ঠিক এই সম্পর্কটিই ধরে, আর অর্থও করে ভালো আর মন্দ দুটি মিলিয়ে। ইবন কাসীর একই ব্যাপকতায় পৌঁছান আরেক আয়াত ধরে। তাঁর ব্যাখ্যায় কথাটি কিয়ামতের দিনের। পাশে তিনি রাখেন ৫৩:৩১, যেখানে আল্লাহ মন্দকারীদের দেন তাদের কাজের প্রতিদান, আর যারা ভালো করেছে তাদের দেন সবচেয়ে ভালোটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid by One's Own Earning",
          "bn": "নিজের কামাই, নিজের পাওনা"
        },
        "p": [
          {
            "en": "Ma kasabat is, word for word, what it earned. Al-Qurtubi fills in the small word that the sense needs: bima kasabat, for what it earned. As-Sa'di adds how the payment is made: with justice and fairness, in which there is no wrong of any kind. At-Tabari, at the end of his comment, adds how far it reaches. Allah will repay them for all of it, the small and the great. So the measure is the person's own work, and none of it is too slight to be counted.",
            "bn": "'মা কাসাবাত'-এর আক্ষরিক অর্থ, যা সে কামাই করেছে। অর্থ পরিষ্কার করতে কুরতুবী ছোট একটি শব্দ বসিয়ে দেন: 'বিমা কাসাবাত', অর্থাৎ যা সে কামাই করেছে তার বদলে। প্রতিদান কীভাবে দেওয়া হবে, সা'দী সেটা যোগ করেন: পূর্ণ ইনসাফের সঙ্গে, যাতে কোনো দিক থেকেই কোনো জুলুম নেই। আর তা কতদূর পৌঁছাবে, তাবারী বলেন আলোচনার শেষে: ছোট হোক বা বড়, সব কিছুরই প্রতিদান আল্লাহ তাদের দেবেন। মাপকাঠি তাই মানুষের নিজের আমল। এতটুকু বলে কোনোটাই বাদ পড়ে না।"
          },
          {
            "en": "Ar-Razi hears this justice in the closing words as well. He explains swift in reckoning to mean that Allah does not wrong them and does not add to the punishment they deserve. That is a striking thing to be told at this exact point. The reader has just seen chains and fire, and might fear that on such a Day anything could happen to anyone. The verse says otherwise. What comes to a soul is measured by what it earned, and it stops there.",
            "bn": "আয়াতের শেষ কথাটিতেও রাযী এই ইনসাফ শুনতে পান। তাঁর ব্যাখ্যায়, দ্রুত হিসাব নেওয়ার মানে আল্লাহ তাদের উপর জুলুম করেন না, যতটুকু শাস্তি তাদের প্রাপ্য তার উপর কিছু বাড়ানও না। ঠিক এ জায়গায় কথাটা বিশেষভাবে মনে লাগে। পাঠক এইমাত্র শিকল আর আগুন দেখে এসেছেন। তাঁর ভয় হতে পারে, এমন দিনে যে কারও সঙ্গে যা খুশি ঘটে যেতে পারে। আয়াত বলছে, তা নয়। যার কাছে যা আসবে, তা তার কামাইয়ের মাপে আসবে, এর বেশি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Count Without Counting",
          "bn": "না গুনেই হিসাব"
        },
        "p": [
          {
            "en": "Why is the reckoning swift? At-Tabari's answer is knowledge. Allah knows the work of everyone who works, so He needs no counting on the hand and no labour to tally their deeds; He has encompassed them in knowledge, and not one of them escapes Him. Al-Qurtubi draws the contrast with human reckoners: they count, they keep numbers on their fingers, they think it through, and Allah needs none of it. He quotes 21:47, We are sufficient as reckoners. Mujahid, in Ibn Kathir, explains the phrase with one word, ihsa', keeping count.",
            "bn": "হিসাব দ্রুত কেন? তাবারীর উত্তর: জ্ঞান। প্রত্যেকের কাজ আল্লাহ জানেন। তাই তাদের আমল গুনতে তাঁর আঙুলে হিসাব রাখতে হয় না, কোনো কষ্টও করতে হয় না। সবকিছু তাঁর জ্ঞানের ঘেরে, একটি আমলও তাঁর আড়ালে যায় না। কুরতুবীও মানুষের সঙ্গে এই তফাতটা দেখান। মানুষ হিসাব করতে বসলে গোনে, আঙুলে ধরে রাখে, ভেবে দেখে। আল্লাহর এর কোনোটাই লাগে না। তিনি আনেন ২১:৪৭: হিসাব নিতে আমিই যথেষ্ট। ইবন কাসীরের বর্ণনায় মুজাহিদ কথাটির ব্যাখ্যা করেন এক শব্দে: ইহসা, গুনে রাখা।"
          },
          {
            "en": "Al-Qurtubi then gives the reason behind the reason. The use of a reckoning is to know how a matter truly stands, and Allah already knows what is owed to His servants and what is owed by them. He has nothing to recall and nothing to work out. A human account is slow because whoever keeps it does not yet know the answer. Here the answer is known before the account opens. What is left is for the servant to be shown it, and al-Qurtubi takes that up as well.",
            "bn": "কারণের পেছনের কারণটাও কুরতুবী বলে দেন। হিসাব করা হয় আসল অবস্থাটা জানার জন্য। আর বান্দার কী পাওনা, কী দেনা, আল্লাহ তা আগে থেকেই জানেন। তাঁকে কিছু মনে করতে হয় না, ভেবে বেরও করতে হয় না। মানুষের হিসাবে সময় লাগে, কারণ যে হিসাব করছে সে নিজেই তখনো উত্তর জানে না। এখানে খাতা খোলার আগেই উত্তর জানা। বাকি থাকে শুধু বান্দাকে তা দেখানো। সে কথাও কুরতুবী বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Told What They Had Forgotten",
          "bn": "ভুলে যাওয়া কাজের খবর"
        },
        "p": [
          {
            "en": "If Allah knows already, what is the reckoning for? Al-Qurtubi defines it from the servant's side. It is Allah making known to His servants the measures of the recompense for their deeds, and reminding them of what they had forgotten. His proof is 58:6: on the Day Allah raises them all and informs them of what they did; Allah has kept count of it, while they forgot it. That verse has its own reflection. Here it turns the reckoning into something told to a person, about himself.",
            "bn": "আল্লাহ যদি আগে থেকেই জানেন, তবে হিসাব কেন? কুরতুবী হিসাবের সংজ্ঞা দেন বান্দার দিক থেকে। আমলের প্রতিদান কার কতটুকু, আল্লাহ বান্দাদের তা জানিয়ে দেবেন, আর তারা যা ভুলে গিয়েছিল তা মনে করিয়ে দেবেন। এটাই হিসাব। তাঁর দলিল ৫৮:৬: যেদিন আল্লাহ তাদের সবাইকে ওঠাবেন, তারপর জানিয়ে দেবেন তারা কী করেছিল; আল্লাহ তা গুনে রেখেছেন, আর তারা ভুলে গেছে। সে আয়াতের আলাদা আলোচনা আছে। এখানে তা বুঝিয়ে দেয়, হিসাব মানে মানুষকে তার নিজের কথাই শোনানো।"
          },
          {
            "en": "This changes what a person might prepare for. We tend to picture an account as an argument, with two sides and a chance to explain. In al-Qurtubi's description nothing is argued. A life is given back to the person who lived it, with the missing parts restored. Some of what returns will be a harm he stopped thinking about long ago. Some may be a kindness he never counted. How gently this can be done is the subject of 84:8, the easy reckoning, and the reflection there gathers what the Prophet ﷺ said of it.",
            "bn": "কথাটা ভাবলে প্রস্তুতির ধরনটাও বদলে যায়। হিসাব বলতে আমরা সাধারণত তর্ক-বিতর্ক ভাবি, যেখানে দুই পক্ষ থাকে, নিজের কথা বোঝানোর সুযোগ থাকে। কুরতুবীর বর্ণনায় কোনো তর্ক নেই। যার জীবন, তার হাতেই তা ফিরিয়ে দেওয়া হচ্ছে, হারানো অংশগুলোসহ। ফিরে আসবে এমন কোনো ক্ষতির কথা, যা নিয়ে ভাবা সে বহু আগেই ছেড়ে দিয়েছে। আসতে পারে এমন কোনো উপকারের কথাও, যা সে কখনো হিসাবেই ধরেনি। এ কাজ কত কোমলভাবে হতে পারে, সেটা ৮৪:৮ আয়াতের বিষয়, সহজ হিসাব। নবী ﷺ এ নিয়ে যা বলেছেন, তা সেখানকার আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Quick, Near, or All at Once",
          "bn": "দ্রুত, নিকট, নাকি একসঙ্গে"
        },
        "p": [
          {
            "en": "Swift has been heard in other ways too, and the reflection on 40:17 sets out the main two. Ibn Kathir allows that it means near, as in 21:1, people's reckoning has drawn close while they turn away in heedlessness. He also allows that it means quickly done, since all creatures, before His power, are like one (31:28), and he says both may be intended. As-Sa'di gives the same pair: He reckons with creation in one hour, as He provides for them and manages their affairs in one moment, with no matter distracting Him from another. Al-Baydawi says briefly: no reckoning keeps Him from another.",
            "bn": "'দ্রুত' কথাটি আরও কয়েকভাবে বোঝা হয়েছে। প্রধান দুটি অর্থ ৪০:১৭ আয়াতের আলোচনায় আছে। ইবন কাসীরের মতে এর মানে 'নিকট' হতে পারে, যেমন ২১:১ আয়াতে: মানুষের হিসাব কাছে এসে গেছে, অথচ তারা গাফলতিতে মুখ ফিরিয়ে আছে। আবার মানে হতে পারে, কাজটা দ্রুত শেষ হয়। কারণ তাঁর কুদরতের সামনে সব সৃষ্টি একজনেরই মতো (৩১:২৮)। তিনি বলেন, দুটি অর্থই উদ্দেশ্য হতে পারে। সা'দীও এই দুটি অর্থই দেন। আল্লাহ এক মুহূর্তে সবাইকে রিযিক দেন, তাদের সব কিছু চালান, এক কাজ তাঁকে আরেক কাজ থেকে ব্যস্ত রাখে না। তেমনি এক ঘণ্টায় তিনি সবার হিসাব নেবেন। বাইদাবী সংক্ষেপে বলেন: এক হিসাব তাঁকে আরেক হিসাব থেকে আটকে রাখে না।"
          },
          {
            "en": "Al-Qurtubi collects more. Some said swift in repaying; some, that when He has reckoned with one He has reckoned with all. Al-Hasan said His reckoning is quicker than the blink of an eye. 'Ali ibn Abi Talib (RA) was asked how Allah would reckon with the servants in a single day, and he answered: as He provides for them in a single day. Al-Qurtubi and the Jalalayn also mention a report on how long it will take, without naming its source or grading it, so nothing is built on it here. His verdict on the meanings is that all are possible.",
            "bn": "কুরতুবী আরও কিছু মত জড়ো করেন। কেউ বলেছেন, তিনি দ্রুত প্রতিদান দেন। কেউ বলেছেন, একজনের হিসাব নেওয়া মানেই তাঁর সবার হিসাব নেওয়া হয়ে যাওয়া। হাসান বলেছেন, তাঁর হিসাব চোখের পলকের চেয়েও দ্রুত। আলী ইবন আবী তালিব (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, এক দিনে আল্লাহ সব বান্দার হিসাব কীভাবে নেবেন? তিনি বললেন, যেভাবে এক দিনে তাদের রিযিক দেন। হিসাবে কত সময় লাগবে, এ নিয়ে কুরতুবী আর জালালাইন একটি বর্ণনার কথাও বলেন। কিন্তু তার উৎস বা মান কেউ জানাননি, তাই এখানে তার উপর কিছু দাঁড় করানো হয়নি। অর্থগুলো নিয়ে কুরতুবীর রায়: সবগুলোই সম্ভব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Called at the Trench",
          "bn": "খন্দকের দিনে এই নামে ডাকা"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings a hadith with a named source to explain this verse. Al-Qurtubi does quote the opening of a supplication in which the Prophet ﷺ called on Allah by these very words, Revealer of the Book, swift in reckoning. Al-Bukhari records it (4115, and also 2933) from 'Abdullah ibn Abi Awfa (RA): it was said against the confederate clans, and it asks Allah to defeat them and shake them. It was not said about this verse. The reflection on 33:25 gives its wording.",
            "bn": "এখানে পড়া কোনো তাফসীরেই এ আয়াতের ব্যাখ্যায় উৎসের নামসহ কোনো হাদীস আনা হয়নি। তবে কুরতুবী একটি দোয়ার শুরুটুকু উদ্ধৃত করেন, যেখানে নবী ﷺ আল্লাহকে ডেকেছিলেন ঠিক এই নামে: কিতাব নাযিলকারী, দ্রুত হিসাব গ্রহণকারী। বুখারী এটি বর্ণনা করেছেন (৪১১৫, আবার ২৯৩৩) আবদুল্লাহ ইবন আবী আওফা (রাঃ) থেকে। সম্মিলিত গোত্রগুলোর বিরুদ্ধে করা এ দোয়ায় চাওয়া হয়েছে, আল্লাহ যেন তাদের পরাজিত করেন আর কাঁপিয়ে দেন। দোয়াটি এ আয়াত প্রসঙ্গে বলা হয়নি। এর পুরো কথা আছে ৩৩:২৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "What follows is this article's own thought. In the middle of a siege, Allah was called on as the One whose reckoning is swift, so the name is not only a warning. For whoever has been wronged and has no court to go to, it is somewhere to turn. The reflection on 14:42 tells how one sentence can threaten the wrongdoer and comfort the wronged, and this verse works in a similar way. Every soul includes the one who hurt you, and it includes you. Neither account depends on who was believed.",
            "bn": "এরপরের ভাবনাটা এ লেখার নিজের। অবরোধের ভেতরে থেকে যখন আল্লাহকে দ্রুত হিসাব গ্রহণকারী বলে ডাকা হয়, তখন বোঝা যায়, নামটা শুধু ভয় দেখানোর নয়। যার উপর জুলুম হয়েছে, অথচ বিচার চাওয়ার কোনো জায়গা নেই, এ নাম তার আশ্রয়। একই বাক্য কীভাবে জালিমকে ভয় দেখায় আর মজলুমকে সান্ত্বনা দেয়, সে কথা আছে ১৪:৪২ আয়াতের আলোচনায়। এ আয়াতও অনেকটা তেমন। যে আপনাকে কষ্ট দিয়েছে, 'প্রত্যেকে'-র মধ্যে সে আছে, আপনিও আছেন। মানুষ কার কথা বিশ্বাস করেছিল, তার উপর কারও হিসাবই নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Making That Account Lighter",
          "bn": "সেদিনের হিসাব হালকা করা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: Allah's own repayment, on a Day that belongs to Him. It licenses nothing against any living person or community. It gives nobody the right to punish in Allah's name, to call another's hardship his repayment, or to announce how someone's account will end. The verse names who repays, and it is Allah. A person who was wronged may still seek justice here by rightful means, and the verse takes nothing away from that.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বলছে তা-ই বলছে: আল্লাহর নিজের দেওয়া প্রতিদান, এমন এক দিনে যা কেবল তাঁর। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আল্লাহর নাম নিয়ে কাউকে শাস্তি দেওয়ার, কারও বিপদকে তার কর্মফল বলার, কিংবা কার হিসাবের শেষ কী হবে তা ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। প্রতিদান কে দেবেন, আয়াতেই তাঁর নাম আছে: আল্লাহ। যার উপর অন্যায় হয়েছে, সে ন্যায্য পথে এখানে বিচার চাইতে পারে। এ আয়াত তার সেই পথ বন্ধ করে না।"
          },
          {
            "en": "Al-Qurtubi ends with advice. Since all the meanings are possible, he writes, let the servant take himself in hand and lighten his reckoning by righteous deeds; the reckoning in the Hereafter is light only for whoever called himself to account in this world. That can be a few minutes at night. What did I earn today? Whom do I owe an apology, a debt or a thank-you? What did I do that I would rather not remember? Asked now, the questions still have answers we can change, and the day is not yet closed.",
            "bn": "কুরতুবী শেষ করেন উপদেশ দিয়ে। তিনি লেখেন, সব অর্থই যখন সম্ভব, তখন বান্দা যেন নিজের ব্যাপারে সজাগ হয় আর নেক আমল দিয়ে নিজের হিসাব হালকা করে। আখিরাতে হিসাব হালকা হবে কেবল তারই, যে দুনিয়ায় নিজের হিসাব নিজে নিয়েছে। এর জন্য রাতের কয়েক মিনিটই যথেষ্ট হতে পারে। আজ আমি কী কামাই করলাম? কার কাছে মাফ চাওয়া বাকি, কার দেনা বাকি, কাকে ধন্যবাদ দেওয়া হয়নি? কোন কাজটার কথা মনে করতে চাই না? আজ প্রশ্নগুলো করলে উত্তর এখনো বদলানো যায়। দিনটা তো এখনো ফুরিয়ে যায়নি।"
          }
        ]
      }
    ]
  },
  "14:52": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Last Thirteen Words",
          "bn": "সূরার শেষ তেরোটি শব্দ"
        },
        "p": [
          {
            "en": "Hadha balaghun li-n-nasi wa-li-yundharu bihi wa-li-ya'lamu annama huwa ilahun wahidun wa-li-yadhdhakkara ulu l-albab. In Arabic it is thirteen words, and it is the last verse of Surat Ibrahim. At-Tabari, al-Qurtubi, as-Sa'di and Ibn Kathir each close their commentary on the surah directly after it. It follows 14:48 to 14:51, the scenes of the Day when the earth is changed and every soul is repaid for what it earned, and it turns from those scenes to whoever has just read them.",
            "bn": "হাযা বালাগুল লিন-নাসি ওয়া লিয়ুনযারূ বিহী ওয়া লিয়া'লামূ আন্নামা হুয়া ইলাহুন ওয়াহিদুন ওয়া লিয়াযযাক্কারা উলুল আলবাব। আরবিতে তেরোটি শব্দ, আর এটিই সূরা ইবরাহীমের শেষ আয়াত। তাবারী, কুরতুবী, সা'দী আর ইবন কাসীর, চারজনই এর পরপরই সূরার তাফসীর শেষ করেছেন। আয়াতটি আসে ১৪:৪৮ থেকে ১৪:৫১-এর পরে। সেখানে কিয়ামতের দিনের ছবি: পৃথিবী বদলে যাচ্ছে, প্রত্যেক প্রাণ তার কামাইয়ের প্রতিদান পাচ্ছে। সেই ছবি থেকে এবার আয়াতটি মুখ ফেরায় তার দিকে, যে এইমাত্র ছবিগুলো পড়ে উঠল।"
          },
          {
            "en": "The verse names one thing and three purposes for it. The thing is a balagh, and it is given to an-nas, people. The purposes follow as a chain of clauses: that they be warned by it, that they know He is one God, and that those with minds take heed. The surah opened in 14:1 by giving its Book a stated job, to bring people out of the darknesses into the light. Its last verse states the job again from the side of those who receive it.",
            "bn": "আয়াতে একটি জিনিসের কথা, আর তার তিনটি উদ্দেশ্যের কথা। জিনিসটি হলো বালাগ, আর তা দেওয়া হয়েছে আন-নাস, মানুষকে। উদ্দেশ্যগুলো আসে একের পর এক বাক্যাংশে: যাতে তারা এর দ্বারা সতর্ক হয়, যাতে জানে যে তিনি একমাত্র ইলাহ, আর যাতে বুদ্ধিমানেরা উপদেশ নেয়। সূরার শুরুতে ১৪:১ আয়াত কিতাবের কাজ ঠিক করে দিয়েছিল: মানুষকে অন্ধকাররাশি থেকে আলোর দিকে বের করে আনা। শেষ আয়াতে সেই কাজের কথাই আবার আসে, এবার যারা বার্তা পায় তাদের দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hadha Points Back To",
          "bn": "হাযা: ইঙ্গিত কোন দিকে"
        },
        "p": [
          {
            "en": "Hadha, this, is the verse's first word, and the commentators supply what it refers to. At-Tabari opens his gloss with it: this Qur'an is a conveyance to people. He closes with a report from Ibn Zayd, through Yunus and Ibn Wahb: on hadha balaghun li-n-nas Ibn Zayd said, the Qur'an, and on wa-li-yundharu bihi, by the Qur'an. Ibn Kathir and al-Baghawi gloss the word the same way, and the Muyassar makes the addressee explicit: this Qur'an which We sent down to you, O Messenger.",
            "bn": "হাযা, অর্থাৎ এটা, আয়াতের প্রথম শব্দ। এটা বলতে কী বোঝানো হয়েছে, তাফসীরকারেরা তা খুলে বলেন। তাবারী শুরুতেই বলেন: এই কুরআন মানুষের জন্য পৌঁছে দেওয়া বার্তা। আলোচনার শেষে তিনি ইউনুস ও ইবন ওয়াহবের সূত্রে ইবন যায়দের বক্তব্য আনেন। হাযা বালাগুল লিন-নাস সম্পর্কে ইবন যায়দ বলেছেন: কুরআন। আর ওয়া লিয়ুনযারূ বিহী সম্পর্কে: কুরআন দিয়ে। ইবন কাসীর আর বাগাভীও শব্দটির ব্যাখ্যা দেন এই কুরআন বলে। মুয়াসসার সম্বোধনটাও স্পষ্ট করে দেয়: এই কুরআন, যা হে রাসূল, আমরা আপনার প্রতি নাযিল করেছি।"
          },
          {
            "en": "Al-Qurtubi words it more loosely: this which We sent down to you. As-Sa'di frames the verse as a sequel. Once Allah had made the clear explanation plain in this Qur'an, he writes, He said in its praise: this is a balagh for people. On that reading hadha looks back over what has just been laid out, and the verse is a word of praise for the Book that laid it out. Ma'arif al-Qur'an ties it more tightly to the passage just before.",
            "bn": "কুরতুবীর ভাষা একটু খোলা: এটা, যা আমরা আপনার প্রতি নাযিল করেছি। সা'দী আয়াতটিকে দেখেন আগের কথার ধারাবাহিকতায়। তাঁর ভাষায়, এই কুরআনে আল্লাহ যখন সুস্পষ্ট বয়ান পরিষ্কার করে দিলেন, তখন এর প্রশংসায় বললেন: এ হলো মানুষের জন্য বালাগ। এ পাঠে হাযা পেছনে ফিরে তাকায়, এইমাত্র যা খুলে বলা হলো তার দিকে। আর আয়াতটি হয়ে ওঠে সেই কিতাবের প্রশংসা, যে কিতাব তা খুলে বলেছে। মাআরিফুল কুরআন আয়াতটিকে বাঁধে আরও কাছ থেকে, ঠিক আগের অংশটির সঙ্গে।"
          },
          {
            "en": "In its account, the last verse makes clear that the description of what people will face on the Day of Resurrection, given in 14:48 to 14:51, was meant to warn them, so that they would realise that no being is worthy of worship and obedience except Allah. So the sides are these: the Qur'an as a whole, named outright by at-Tabari, Ibn Kathir, al-Baghawi and the Muyassar, with Ibn Zayd's report behind them; and the scenes just finished, which Ma'arif al-Qur'an makes the matter of the warning. Both are given here as their authors give them.",
            "bn": "তার বর্ণনায়, শেষ আয়াতটি পরিষ্কার করে দেয় যে ১৪:৪৮ থেকে ১৪:৫১-এ কিয়ামতের দিনে মানুষ যা দেখবে তার যে বিবরণ, তা দেওয়া হয়েছিল তাদের সতর্ক করতে, যাতে তারা বোঝে যে আল্লাহ ছাড়া ইবাদত ও আনুগত্যের যোগ্য আর কেউ নেই। তাহলে দুই দিক দাঁড়াল এই। এক দিকে পুরো কুরআন: তাবারী, ইবন কাসীর, বাগাভী আর মুয়াসসার সরাসরি এ নামই নেন, পেছনে আছে ইবন যায়দের বক্তব্য। অন্য দিকে এইমাত্র শেষ হওয়া দৃশ্যগুলো, যাকে মাআরিফুল কুরআন সতর্কবাণীর বিষয় বানায়। দুটোই এখানে রাখা হলো, যেভাবে তাঁরা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Delivered, With No Excuse Left",
          "bn": "পৌঁছে গেছে, অজুহাত আর নেই"
        },
        "p": [
          {
            "en": "Balagh comes from the root b-l-gh, the root of reaching. Al-Baghawi and al-Qurtubi gloss it with the same two words, tabligh wa-'izah: a conveyance and an admonition. The Muyassar pairs it differently, balagh wa-i'lam, a conveyance and a notification, and gives the reason in the same breath: to counsel people and to make them afraid. On these glosses the word names a message that has been carried all the way to its hearers and that speaks to them as it arrives.",
            "bn": "বালাগ শব্দটি এসেছে ব-ল-গ ধাতু থেকে, যার মূলে আছে পৌঁছানো। বাগাভী আর কুরতুবী একই দুই শব্দে এর ব্যাখ্যা দেন, তাবলীগ ওয়া ইযাহ: পৌঁছে দেওয়া এবং উপদেশ। মুয়াসসার জোড়াটা বাঁধে অন্যভাবে, বালাগ ওয়া ই'লাম: পৌঁছে দেওয়া এবং জানিয়ে দেওয়া। কারণটাও সে সঙ্গে সঙ্গে বলে দেয়: মানুষকে নসীহত করা আর ভয় দেখানো। এসব ব্যাখ্যায় শব্দটি এমন এক বার্তার নাম, যা শ্রোতাদের কাছে পুরোপুরি পৌঁছে গেছে, আর পৌঁছেই তাদের সঙ্গে কথা বলছে।"
          },
          {
            "en": "At-Tabari puts the weight on what the delivery does to the hearers' case. By it, he writes, Allah conveyed to them the proof against them, and a'dhara ilayhim, left them no excuse, through the admonitions and lessons He sent down in it. Ibn Kathir turns to how far the message travels. He compares 6:19, la-undhirakum bihi wa-man balagha, that I may warn you by it and whomever it reaches, and says it is a conveyance to all creation, humans and jinn alike, as the surah said at its opening in 14:1.",
            "bn": "তাবারী জোর দেন অন্য জায়গায়: বার্তা পৌঁছানোর পর শ্রোতাদের অবস্থা কী দাঁড়ায়। তাঁর ভাষায়, এর মাধ্যমে আল্লাহ তাদের কাছে তাদের বিরুদ্ধে প্রমাণ পৌঁছে দিয়েছেন। আর এতে নাযিল করা নসীহত ও শিক্ষা দিয়ে আ'যারা ইলাইহিম, তাদের জন্য কোনো অজুহাত বাকি রাখেননি। ইবন কাসীরের নজর বার্তার নাগালের দিকে। তিনি ৬:১৯ আয়াতের সঙ্গে মেলান: লিউনযিরাকুম বিহী ওয়া মান বালাগা, যাতে আমি এর দ্বারা তোমাদের সতর্ক করি এবং যার কাছে এটা পৌঁছায় তাকেও। তাঁর মতে এ বার্তা সমস্ত সৃষ্টির জন্য, মানুষ ও জিন সবার জন্য, যেমন সূরার শুরুতে ১৪:১ আয়াতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision for the Climb",
          "bn": "উপরে ওঠার পাথেয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads balagh from another side of the root. Yatabalaghuna bihi wa-yatazawwaduna, he writes: they make it their sufficiency and their provision on the way, until they arrive at the highest stations and the finest honours. The Book can do this, he explains, because it holds the roots and the branches, and all the kinds of knowledge that servants need. In his reading the word looks forward, to where the reader may yet go, and not only back to the moment the message arrived.",
            "bn": "সা'দী বালাগ শব্দটিকে পড়েন ধাতুর আরেক দিক থেকে। তাঁর ভাষায়: ইয়াতাবাল্লাগূনা বিহী ওয়া ইয়াতাযাওয়াদূন। অর্থাৎ মানুষ একে নিজেদের যথেষ্ট সম্বল বানায়, পথের পাথেয় বানায়, যতক্ষণ না সবচেয়ে উঁচু মর্যাদা আর সেরা সম্মানে পৌঁছে যায়। কিতাব তা পারে, কারণ তাঁর ব্যাখ্যায় এতে আছে মূলনীতি আর শাখা-প্রশাখা, বান্দাদের যত রকম জ্ঞান দরকার তার সবই। তাঁর পাঠে শব্দটি শুধু পেছনে, বার্তা পৌঁছানোর মুহূর্তের দিকে তাকায় না। তাকায় সামনেও, পাঠক যতদূর যেতে পারে সেদিকে।"
          },
          {
            "en": "The two lines of gloss do different work. At-Tabari's balagh closes a case: the proof has reached them, and no one can now say they were never told. As-Sa'di's balagh opens a road: what has reached them is enough to carry them a long way. The same message can do both at once. For the one who sets it aside, it ends every excuse. For the one who takes it up, it is food for a journey whose end, in as-Sa'di's words, is the highest of stations.",
            "bn": "দুই ধারার ব্যাখ্যা দুই রকম কাজ করে। তাবারীর বালাগ একটা মামলা বন্ধ করে দেয়। প্রমাণ পৌঁছে গেছে, কেউ আর বলতে পারবে না যে তাকে জানানো হয়নি। সা'দীর বালাগ একটা পথ খুলে দেয়। যা পৌঁছেছে, তা দিয়েই অনেক দূর যাওয়া যায়। একই বার্তা দুটো কাজ একসঙ্গে করতে পারে। যে একে সরিয়ে রাখে, তার সব অজুহাত এতে শেষ। আর যে একে হাতে তুলে নেয়, তার জন্য এ এক সফরের খাবার। সা'দীর ভাষায় সে সফরের শেষ মাথায় আছে সবচেয়ে উঁচু মর্যাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned of What Is Coming",
          "bn": "সামনে যা আসছে, তার হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Wa-li-yundharu bihi: and so that they may be warned by it. At-Tabari glosses: so that they be warned of Allah's punishment and, by it, be wary of His retributions. Al-Qurtubi has them made to fear Allah's punishment, and al-Baghawi says simply, that they be made to fear. As-Sa'di names what in the Book does the warning: its deterring from evil deeds, and its account of the punishment Allah has prepared for those who do them. Ibn Kathir glosses the verb differently: so that they take admonition from it.",
            "bn": "ওয়া লিয়ুনযারূ বিহী: আর যাতে এর দ্বারা তাদের সতর্ক করা হয়। তাবারীর ব্যাখ্যা: যাতে তারা আল্লাহর শাস্তি সম্পর্কে সতর্ক হয়, আর এর মাধ্যমে তাঁর প্রতিশোধ থেকে বেঁচে চলে। কুরতুবীর কথায়, যাতে তারা আল্লাহর শাস্তিকে ভয় করে। বাগাভী শুধু বলেন: যাতে তাদের ভয় দেখানো হয়। কিতাবের কোন জিনিসটা সতর্ক করে, সা'দী তার নাম বলেন: মন্দ কাজ থেকে ভয় দেখিয়ে ফেরানো, আর মন্দকারীদের জন্য আল্লাহ যে শাস্তি তৈরি রেখেছেন তার বিবরণ। ইবন কাসীর ক্রিয়াটির ব্যাখ্যা দেন ভিন্নভাবে: যাতে তারা এ থেকে উপদেশ নেয়।"
          },
          {
            "en": "Al-Qurtubi adds two short notes here, one on reading and one on grammar. He reports, without naming who read it, a reading wa-li-yandharu, with fatha on the ya and the dhal, and explains the verb: to learn of a thing and make ready for it. And he says the lam in all three clauses, li-yundharu, li-ya'lamu and li-yadhdhakkara, attaches to something left unsaid, which he supplies as: and for that We sent it down.",
            "bn": "এখানে কুরতুবী ছোট্ট দুটি কথা যোগ করেন, একটি কিরাআত নিয়ে, অন্যটি ব্যাকরণ নিয়ে। কে পড়েছেন তা না বলে তিনি একটি কিরাআত উল্লেখ করেন: ওয়া লিয়ানযারূ, ইয়া আর যাল-এ যবর দিয়ে। ক্রিয়াটির অর্থও বলে দেন: কোনো বিষয় জেনে তার জন্য প্রস্তুত হওয়া। আর বলেন, লিয়ুনযারূ, লিয়া'লামূ আর লিয়াযযাক্কারা, তিনটির লাম যুক্ত হয়েছে এক উহ্য অংশের সঙ্গে, যা তিনি পূরণ করেন এভাবে: আর এ জন্যই আমরা তা নাযিল করেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Oneness Known Through Proofs",
          "bn": "প্রমাণের পথ ধরে তাওহীদ"
        },
        "p": [
          {
            "en": "Wa-li-ya'lamu annama huwa ilahun wahid: and so that they may know that He is only one God. Five of the commentators read for this verse say how that knowledge comes: by proofs. At-Tabari: so that they know, by the proofs He set out against them in the Qur'an, that He is one God and not many gods, as those who associate partners with Allah say. Al-Qurtubi: so that they know Allah's oneness through the proofs and demonstrations He established. Al-Baghawi: so that they reason from these verses to Allah's oneness.",
            "bn": "ওয়া লিয়া'লামূ আন্নামা হুয়া ইলাহুন ওয়াহিদ: আর যাতে তারা জানে যে তিনিই একমাত্র ইলাহ। এ আয়াতের জন্য পড়া তাফসীরকারদের পাঁচজন বলে দেন এই জানা আসে কোন পথে: প্রমাণের পথে। তাবারী বলেন, যাতে কুরআনে তাদের সামনে তিনি যে প্রমাণগুলো দাঁড় করিয়েছেন, তা দিয়ে তারা জানে যে তিনি এক ইলাহ। অনেক ইলাহ নয়, যেমনটা আল্লাহর সঙ্গে শরীককারীরা বলে। কুরতুবী বলেন, যাতে তিনি যে দলিল-প্রমাণ কায়েম করেছেন, তা দিয়ে তারা আল্লাহর একত্ব জানে। বাগাভী বলেন, যাতে এসব আয়াত থেকে তারা আল্লাহর একত্বের দলিল নেয়।"
          },
          {
            "en": "Ibn Kathir uses the same verb as al-Baghawi: so that they draw the inference, from the arguments and indications in it, that there is no god but He. As-Sa'di says Allah varied in the Qur'an the proofs and demonstrations of His divinity and His oneness until the matter became haqq al-yaqin, certainty itself. The Muyassar carries the knowing straight into practice: so that they be certain that Allah is the one God, and so worship Him alone, with no partner beside Him.",
            "bn": "ইবন কাসীরও বাগাভীর মতো একই ক্রিয়া ব্যবহার করেন: যাতে এর যুক্তি আর নিদর্শন থেকে তারা এই সিদ্ধান্তে পৌঁছে যে তিনি ছাড়া কোনো ইলাহ নেই। সা'দী বলেন, আল্লাহ কুরআনে তাঁর উলূহিয়্যাত আর একত্বের দলিল-প্রমাণ নানা রূপে ঘুরিয়ে ফিরিয়ে এনেছেন, শেষে বিষয়টি হয়ে গেছে হাক্কুল ইয়াকীন, একেবারে নিশ্চিত সত্য। মুয়াসসার জানাটাকে সোজা আমলে নিয়ে যায়: যাতে তারা দৃঢ় বিশ্বাস করে যে আল্লাহই একমাত্র ইলাহ, আর তাই শরীকহীনভাবে শুধু তাঁরই ইবাদত করে।"
          },
          {
            "en": "At-Tabari then lists what that one God has done. He is the One to whom belongs what is in the heavens and the earth, who subjected the sun and the moon, the night and the day, sent down water from the sky and brought out fruits by it as provision, made the ships run on the sea by His command, and subjected the rivers. Each favour on that list, from the sun and moon to the rivers, is among the blessings counted earlier in this same surah, at 14:32 and 14:33.",
            "bn": "এরপর তাবারী সেই এক ইলাহের কাজের একটা তালিকা দেন। আসমান ও জমিনে যা আছে সবই তাঁর। তিনি সূর্য-চাঁদ আর রাত-দিনকে বশ করে দিয়েছেন। আকাশ থেকে পানি নামিয়ে তা দিয়ে রিযিক হিসেবে ফলমূল বের করেছেন। তাঁর হুকুমে জাহাজকে সাগরে চলার উপযোগী করেছেন, আর নদীগুলোকেও বশ করে দিয়েছেন। সূর্য-চাঁদ থেকে নদী পর্যন্ত এ তালিকার প্রতিটি নিয়ামত এই সূরাতেই আগে গোনা হয়েছে, ১৪:৩২ ও ১৪:৩৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Albab Do With It",
          "bn": "আলবাব এ দিয়ে কী করে"
        },
        "p": [
          {
            "en": "Wa-li-yadhdhakkara ulu l-albab: and so that those of understanding may take heed. At-Tabari says what the heed is about. The people of intellect remember and take admonition from the proofs Allah set out in this Qur'an, and so hold back from making another god beside Him or joining anything to Him in worship. They are the people of reflection and recollection, he says, unlike those without minds or understanding, who are like cattle, nay further astray from the path, in the wording of 25:44.",
            "bn": "ওয়া লিয়াযযাক্কারা উলুল আলবাব: আর যাতে বোধসম্পন্ন মানুষেরা উপদেশ গ্রহণ করে। উপদেশটা কী নিয়ে, তাবারী তা বলে দেন। বুদ্ধিমানেরা এই কুরআনে আল্লাহর দাঁড় করানো প্রমাণগুলো স্মরণ করে, তা থেকে উপদেশ নেয়। ফলে তাঁর সঙ্গে আর কোনো ইলাহ বানানো থেকে, বা তাঁর ইবাদতে কাউকে শরীক করা থেকে বিরত থাকে। তাবারীর ভাষায়, এরাই চিন্তা আর স্মরণের মানুষ। যাদের বুদ্ধি-বিবেচনা নেই তারা এদের মতো নয়। ২৫:৪৪ আয়াতের ভাষায় তারা চতুষ্পদ জন্তুর মতো, বরং পথ থেকে তার চেয়েও বেশি বিচ্যুত।"
          },
          {
            "en": "Ibn Kathir glosses ulu l-albab as those with minds, and the Muyassar as people of sound minds. As-Sa'di describes what such a mind does with the Book. Complete minds recall what benefits them and do it, and what harms them and leave it, and that is how they came to be people of minds and insight. Through the Qur'an, he writes, their knowledge and judgement grew and their thinking was lit, because they took it fresh, and it calls only to the highest character and deeds and argues only by the strongest and clearest proofs.",
            "bn": "ইবন কাসীর উলুল আলবাবের অর্থ করেন বুদ্ধিমান লোকেরা, আর মুয়াসসার করে সুস্থ বিবেকের অধিকারীরা। এমন বুদ্ধি কিতাব নিয়ে কী করে, সা'দী তার ছবি আঁকেন। পূর্ণ বুদ্ধি মনে রাখে কোনটা তার উপকার করে, তাই সে তা করে। আর কোনটা ক্ষতি করে, তাই সে তা ছেড়ে দেয়। এভাবেই তারা বুদ্ধি ও অন্তর্দৃষ্টির মানুষ হয়ে উঠেছে। সা'দী লেখেন, কুরআনের মাধ্যমে তাদের জ্ঞান আর বিবেচনা বেড়েছে, চিন্তা আলোকিত হয়েছে। কারণ তারা একে নিয়েছে টাটকা অবস্থায়, আর কুরআন ডাকে শুধু সবচেয়ে উঁচু চরিত্র ও আমলের দিকে, যুক্তি দেয় শুধু সবচেয়ে শক্ত ও সবচেয়ে পরিষ্কার প্রমাণ দিয়ে।"
          },
          {
            "en": "As-Sa'di ends his commentary on the surah with a rule for the reader: when an intelligent servant trains himself by this principle, he keeps rising and climbing, without pause, in every praiseworthy trait. Ma'arif al-Qur'an makes the last clause just as practical. Its purpose, in that commentary's words, is that whoever has some sense left would desist from shirk while there was still the time to do so. On both readings, understanding shows itself in what a person then does.",
            "bn": "সা'দী সূরার তাফসীর শেষ করেন পাঠকের জন্য একটা নিয়ম রেখে: কোনো বুদ্ধিমান বান্দা যখন এ নীতিতে নিজেকে গড়ে তোলে, তখন প্রতিটি প্রশংসনীয় গুণে সে অবিরাম উপরে উঠতেই থাকে। মাআরিফুল কুরআনও শেষ বাক্যাংশটিকে একইরকম বাস্তব করে তোলে। তার ভাষায় উদ্দেশ্য হলো, যার মধ্যে কিছুটা বিবেক এখনো বাকি আছে, সে যেন সময় থাকতে থাকতেই শিরক থেকে ফিরে আসে। দুই পাঠেই বুদ্ধির পরিচয় মেলে মানুষ পরে কী করে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports, and No Hadith",
          "bn": "দুটি বর্ণনা, হাদীস নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays two reports at the end of the surah, and both are given here only as reports. He says Yaman ibn Ri'ab narrated that this verse came down about Abu Bakr as-Siddiq (RA). He gives no chain, no grading and no detail, and nothing in this article is built on it. He also records that one of them was asked whether the Book of Allah has a title, an 'unwan. The answer was yes, and when asked where it is, he named this verse, from hadha balaghun li-n-nas to its end.",
            "bn": "সূরার শেষে কুরতুবী দুটি বর্ণনা আনেন। এখানে দুটোই শুধু বর্ণনা হিসেবে রাখা হলো। তিনি বলেন, ইয়ামান ইবন রিআব বর্ণনা করেছেন যে আয়াতটি আবু বকর সিদ্দীক (রাঃ)-কে নিয়ে নাযিল হয়েছিল। কুরতুবী এর কোনো সনদ দেন না, মান নির্ণয় করেন না, বিস্তারিতও বলেন না। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। তিনি আরও উল্লেখ করেন, তাঁদের একজনকে জিজ্ঞেস করা হয়েছিল, আল্লাহর কিতাবের কি কোনো শিরোনাম, উনওয়ান আছে? তিনি বললেন, হ্যাঁ। কোথায়, জানতে চাইলে তিনি এই আয়াতটির কথা বললেন, হাযা বালাগুল লিন-নাস থেকে শেষ পর্যন্ত।"
          },
          {
            "en": "As for hadith, none of the commentators read for this verse attaches a saying of the Prophet ﷺ to it. The narrations Ma'arif al-Qur'an gives in the same passage concern 14:48 and the changed earth, not this verse. That is the full record. The commentators read it instead through other verses: 6:19 and 14:1 with Ibn Kathir, 25:44 with at-Tabari.",
            "bn": "হাদীসের কথা বললে, এ আয়াতের জন্য পড়া তাফসীরকারদের কেউই নবী ﷺ-এর কোনো বাণী এর সঙ্গে যুক্ত করেননি। মাআরিফুল কুরআন একই আলোচনায় যে বর্ণনাগুলো আনে, সেগুলো ১৪:৪৮ আর বদলে যাওয়া পৃথিবী নিয়ে, এ আয়াত নিয়ে নয়। রেকর্ড এটুকুই। তাফসীরকারেরা বরং আয়াতটিকে পড়েছেন অন্য আয়াতের আলোয়: ইবন কাসীর ৬:১৯ ও ১৪:১ দিয়ে, তাবারী ২৫:৪৪ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Notice Reaches You",
          "bn": "নোটিশ যখন আপনার হাতে"
        },
        "p": [
          {
            "en": "A balagh puts its reader on the receiving end. The verse does not say the message is for scholars or for the people of one town; it says li-n-nas, for people, and Ibn Kathir widens it to all creation. Whoever hears it is among those it has reached. At-Tabari's gloss then applies directly: the proof has arrived, and the excuse of not having been told is gone.",
            "bn": "বালাগ তার পাঠককে দাঁড় করায় প্রাপকের জায়গায়। আয়াত বলে না যে বার্তাটি আলেমদের জন্য, বা কোনো এক শহরের মানুষের জন্য। বলে লিন-নাস, মানুষের জন্য। ইবন কাসীর একে বিস্তৃত করেন সমস্ত সৃষ্টি পর্যন্ত। যে-ই এটা শোনে, সে তাদেরই একজন যাদের কাছে বার্তা পৌঁছে গেছে। তখন তাবারীর ব্যাখ্যা সরাসরি খাটে: প্রমাণ এসে গেছে, জানানো হয়নি বলার অজুহাত আর নেই।"
          },
          {
            "en": "The warning here looks back to the scenes of 14:48 to 14:51, and those scenes describe what the text describes. They license nothing against any living person or community, and they hand no reader a verdict on anyone else. The three purposes turn on the one who reads: to be warned himself, to know for himself that Allah is one God, and to take heed in what he does next. The surah's last words are ulu l-albab, and the place to show one belongs among them is the day after reading it.",
            "bn": "এখানকার সতর্কবাণী ফিরে তাকায় ১৪:৪৮ থেকে ১৪:৫১-এর দৃশ্যগুলোর দিকে। সেসব দৃশ্য ঠিক ততটুকুই বলে, যতটুকু পাঠ বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না। কোনো পাঠকের হাতে অন্য কারও বিরুদ্ধে রায়ও তুলে দেয় না। তিনটি উদ্দেশ্যই ফেরে পাঠকের নিজের দিকে: নিজে সতর্ক হওয়া, আল্লাহ যে এক ইলাহ তা নিজে জানা, আর পরের কাজে উপদেশটা মেনে চলা। সূরার শেষ শব্দ উলুল আলবাব। তাদের একজন হওয়ার প্রমাণ দেওয়ার জায়গা হলো পড়া শেষের পরের দিনটি।"
          }
        ]
      }
    ]
  }
});
