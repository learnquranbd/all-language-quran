/**
 * Tadabbur long-form articles — surah 27.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "27:1": {
    "sections": [
      {
        "h": {
          "en": "Two Letters, Then a Claim",
          "bn": "দুই হরফ, তারপর এক দাবি"
        },
        "p": [
          {
            "en": "Ta Sin. Tilka ayatu al-Qur'ani wa-kitabin mubin: these are the verses of the Qur'an and of a clear Book. The verse that opens Surat an-Naml is six Arabic words long, the letter pair Ta Sin counted as a single word. Al-Qurtubi records that the surah is Makkan in its entirety by the statement of all, with ninety-three verses, though some put it at ninety-four. Al-Baghawi also marks it Makkan. The sentence does not stop where the verse ends. It runs straight on into the next: guidance and good tidings for the believers (27:2).",
            "bn": "ত্বা-সীন। তিলকা আয়াতুল কুরআনি ওয়া কিতাবিম মুবীন: এগুলো কুরআনের আয়াত, আর এক সুস্পষ্ট কিতাবের আয়াত। সূরা নামলের প্রথম এই আয়াতে আরবি শব্দ ছয়টি, ত্বা-সীন হরফ জোড়াকে একটি শব্দ ধরে। কুরতুবী জানান, সবার কথামতোই সূরাটি পুরোপুরি মক্কী, আয়াত ৯৩টি, যদিও কেউ কেউ ৯৪টি বলেছেন। বাগাভীও একে মক্কী বলেছেন। আয়াত শেষ হলেও বাক্য থামে না, সোজা গিয়ে মেশে পরের আয়াতে: মুমিনদের জন্য হিদায়াত ও সুসংবাদ (২৭:২)।"
          },
          {
            "en": "Where the verse sits is part of what it means. The next verses name the believers the promise is for, then turn to those who do not believe in the Hereafter, and 27:6 tells the Prophet ﷺ from whom the Qur'an reaches him. Verses 27:3 and 27:6 have their own reflections. This reflection stays with the opening sentence and two things it says about the Book: that it bears two names at once, and that it is mubin, clear. Al-Qurtubi, al-Baghawi and Ibn Kathir all gloss tilka, literally those, as these. Al-Qurtubi adds that what is pointed to is this surah.",
            "bn": "আয়াতটি কোথায় বসেছে, সেটাও তার অর্থের অংশ। পরের আয়াতগুলো প্রথমে বলে দেয় প্রতিশ্রুতিটা কোন মুমিনদের জন্য, তারপর ফেরে আখিরাতে অবিশ্বাসীদের দিকে। আর ২৭:৬ আয়াত নবী ﷺ-কে জানায়, কুরআন তাঁর কাছে কার কাছ থেকে আসে। ২৭:৩ ও ২৭:৬ আয়াতের আলাদা আলোচনা আছে। এখানে আমরা থাকব শুরুর বাক্যটির সঙ্গে, আর কিতাব সম্পর্কে তার দুটি কথার সঙ্গে: কিতাবের দুটি নাম একসঙ্গে, আর তা মুবীন, সুস্পষ্ট। তিলকা শব্দের আক্ষরিক অর্থ 'ওগুলো', কিন্তু কুরতুবী, বাগাভী ও ইবন কাসীর তিনজনই এর অর্থ করেছেন 'এগুলো'। কুরতুবী যোগ করেন, ইঙ্গিতটা এই সূরার দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "By the Hearing, the Subtle",
          "bn": "সর্বশ্রোতা, সূক্ষ্মদর্শীর শপথ"
        },
        "p": [
          {
            "en": "On the letters themselves, most of the commentaries fetched for this verse point back. Al-Muyassar and al-Qurtubi refer the reader to what was said at the opening of al-Baqara; Ibn Kathir's English abridgement does the same, and his Arabic text reprints his general list of views. The reflection on 26:1, which opens with Ta Sin Mim, has already walked through that list, and it is not retold here. At-Tabari also says he has explained these letters earlier in his book. What he adds at this verse is one report, and a consequence he draws from it.",
            "bn": "হরফগুলোর অর্থ নিয়ে এ আয়াতের জন্য আনা তাফসীরগুলোর বেশিরভাগ পাঠককে পেছনে ফেরত পাঠায়। মুয়াসসার আর কুরতুবী বলেন, এ আলোচনা সূরা বাকারার শুরুতে হয়ে গেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও তা-ই করে, আর তাঁর আরবি পাঠে মতামতের পুরো তালিকাটি আবার ছাপা আছে। ত্বা-সীন-মীম দিয়ে শুরু হওয়া ২৬:১ আয়াতের আলোচনায় সেই তালিকা একবার ঘুরে দেখা হয়েছে, এখানে আর তার পুনরাবৃত্তি হবে না। তাবারীও জানান, নিজের কিতাবের আগের অংশে তিনি এ হরফগুলোর কথা বলে এসেছেন। এ আয়াতে তিনি নতুন যা আনেন তা হলো একটি বর্ণনা, আর তা থেকে টানা একটি সিদ্ধান্ত।"
          },
          {
            "en": "He gives the report with its chain, through 'Ali ibn Abi Talha from Ibn 'Abbas (RA): Ta Sin is an oath Allah swore, and it is among the names of Allah. Al-Baghawi relays from Ibn 'Abbas only that it is a name of Allah. On this view, at-Tabari says, the meaning must be: by the All-Hearing, the Subtle, these verses that I have sent down to you, O Muhammad, are the verses of the Qur'an and the verses of a clear Book. He does not say which letter stands for which name. Read this way, the verse is a sworn statement about what the Book is.",
            "bn": "বর্ণনাটি তিনি সনদসহ আনেন, আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে: ত্বা-সীন একটি শপথ, যা আল্লাহ করেছেন, আর এটি আল্লাহর নামগুলোর একটি। বাগাভী ইবন আব্বাস (রাঃ) থেকে শুধু এটুকু আনেন যে এটি আল্লাহর একটি নাম। তাবারী বলেন, এ মত মানলে অর্থ দাঁড়াবে: সর্বশ্রোতা, সূক্ষ্মদর্শীর শপথ, হে মুহাম্মাদ, তোমার কাছে আমি যে আয়াতগুলো নাযিল করেছি, সেগুলো কুরআনের আয়াত, এক সুস্পষ্ট কিতাবের আয়াত। কোন হরফ কোন নামের জায়গায়, তা তিনি বলেন না। এভাবে পড়লে আয়াতটি হয়ে যায় শপথ করে বলা একটি কথা, আর সে কথা কিতাবটি আসলে কী, তা নিয়েই।"
          },
          {
            "en": "Ibn Kathir, after his list, relays that Ibn Jarir went on to explain each view and to show that none excludes another. The letters can be names of surahs and also names of Allah with which He opens them, each letter pointing to a name and an attribute of His. Nothing prevents one letter, Ibn Jarir is reported to say, from pointing to a name, an attribute and a span of time, since one word can carry many meanings. His example is umma: a religion (43:22), a man obedient to Allah (16:120), a group of people (28:23 and 16:36), and a span of time (12:45).",
            "bn": "ইবন কাসীর মতামতের তালিকা শেষ করে জানান, ইবন জারীর প্রতিটি মতের ব্যাখ্যা দিয়ে দেখিয়েছেন যে কোনোটি অন্যটিকে বাতিল করে না। হরফগুলো সূরার নামও হতে পারে, আবার আল্লাহর নামও, যা দিয়ে তিনি সূরা শুরু করেন। প্রতিটি হরফ তাঁর কোনো নাম ও গুণের দিকে ইঙ্গিত করে। ইবন জারীরের বলে বর্ণিত কথা হলো, একই হরফ একসঙ্গে নাম, গুণ আর সময়ের মেয়াদ বোঝালে কোনো বাধা নেই, কারণ একটি শব্দ অনেক অর্থ বহন করতে পারে। তাঁর উদাহরণ উম্মাহ শব্দটি: দ্বীন (৪৩:২২), আল্লাহর অনুগত মানুষ (১৬:১২০), মানুষের দল (২৮:২৩ ও ১৬:৩৬), আর সময়ের একটি পর্ব (১২:৪৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book Called by Two Names",
          "bn": "দুই নামে ডাকা এক কিতাব"
        },
        "p": [
          {
            "en": "The verse gives the Book two names in a single breath, al-Qur'an and kitab. Al-Muyassar puts it plainly: the Qur'an is the Book, and Allah joined the two names for it. Al-Qurtubi notices something in the grammar. Al-Qur'an comes with the definite article and kitabin mubin comes without it, yet both are definite in meaning. He compares it to saying of a man that he is a man of reason, or that he is the man of reason. Whichever form the speaker uses, the same man is meant, and the same Book is meant here.",
            "bn": "আয়াতটি একই নিঃশ্বাসে কিতাবকে দুটি নামে ডাকে: আল-কুরআন আর কিতাব। মুয়াসসার সোজা কথায় বলেন, কুরআনই সেই কিতাব, আল্লাহ এর জন্য দুটি নাম একসঙ্গে এনেছেন। কুরতুবী নজর দেন ব্যাকরণে। আল-কুরআন এসেছে নির্দিষ্টবাচক 'আল' সহ, আর কিতাবিম মুবীন এসেছে তা ছাড়া, অথচ অর্থে দুটোই নির্দিষ্ট। তাঁর তুলনাটা এমন: কারও সম্পর্কে বলা যায় 'অমুক বুদ্ধিমান এক লোক', আবার বলা যায় 'অমুক সেই বুদ্ধিমান লোক'। যেভাবেই বলা হোক, মানুষটি একই। এখানেও কিতাব একটিই।"
          },
          {
            "en": "Why two names? Al-Qurtubi's answer is brief: because it is something that appears by being written and appears by being recited. He leaves the derivation of the two words to his discussion of al-Baqara, and the point needs little more. The same revelation reaches people through the ear and through the eye. It travels in recitation and is kept in writing. The verse names both at its very opening, so neither the reciter's voice nor the written page can be treated as an afterthought to the other.",
            "bn": "দুই নাম কেন? কুরতুবীর জবাব ছোট: কারণ এটি এমন জিনিস, যা প্রকাশ পায় লেখার মাধ্যমে, আবার প্রকাশ পায় পাঠের মাধ্যমে। শব্দ দুটির উৎপত্তির আলোচনা তিনি রেখে এসেছেন সূরা বাকারায়, আর কথাটা বুঝতে এর বেশি লাগেও না। একই ওহি মানুষের কাছে পৌঁছায় কান দিয়ে, আবার চোখ দিয়েও। তিলাওয়াতে তা মুখে মুখে চলে, লেখায় তা সংরক্ষিত থাকে। আয়াত একেবারে শুরুতেই দুটোর নাম নিয়েছে। তাই কারির কণ্ঠ কিংবা লেখা পাতা, কোনোটিকেই অন্যটির তুলনায় গৌণ ভাবার সুযোগ নেই।"
          },
          {
            "en": "Al-Qurtubi then points to al-Hijr, which opens tilka ayatu al-kitabi wa-qur'anin mubin (15:1). There the order is reversed: the Book comes first and definite, the Qur'an second and indefinite. His explanation is that each of the two names can serve either as a definite name or as a description. At-Tabari adds the grammar of an-Naml's own phrase: kitabin is in the genitive because it is joined to al-Qur'an. So the verses are the verses of the Qur'an and the verses of a clear Book, which is how al-Qurtubi and al-Baghawi spell the phrase out.",
            "bn": "এরপর কুরতুবী দেখান সূরা হিজরের শুরু: তিলকা আয়াতুল কিতাবি ওয়া কুরআনিম মুবীন (১৫:১)। সেখানে ক্রম উল্টো। কিতাব আগে এবং নির্দিষ্টবাচক, কুরআন পরে এবং অনির্দিষ্ট। তাঁর ব্যাখ্যা, দুটি নামের যেকোনোটিকে নির্দিষ্ট নাম হিসেবেও আনা যায়, বিশেষণ হিসেবেও। নামলের বাক্যাংশের ব্যাকরণটা ধরিয়ে দেন তাবারী: কিতাবিন শব্দটি আল-কুরআনের সঙ্গে যুক্ত বলেই যের-যুক্ত, মাজরূর। অর্থাৎ আয়াতগুলো কুরআনের আয়াত, আবার এক সুস্পষ্ট কিতাবেরও আয়াত। কুরতুবী আর বাগাভী বাক্যাংশটি ঠিক এভাবেই খুলে বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear to the One Who Ponders",
          "bn": "যে ভেবে দেখে, তার কাছে স্পষ্ট"
        },
        "p": [
          {
            "en": "Mubin is read in two directions in the commentaries fetched here. For al-Muyassar and Ibn Kathir it means clear, plain in itself. For at-Tabari it means making something plain to a reader, and he says what. It shows whoever ponders it and thinks on it with understanding that it is from Allah, that He sent it down to the Prophet ﷺ, and that neither he nor anyone else among Allah's creatures made it up. His reason: no creature is able to bring its like, even if jinn and humankind backed each other in the attempt. The wording recalls 17:88.",
            "bn": "মুবীন শব্দটি এখানকার তাফসীরগুলোতে দুই দিক থেকে ব্যাখ্যা পেয়েছে। মুয়াসসার আর ইবন কাসীরের কাছে এর অর্থ নিজেই স্পষ্ট, পরিষ্কার। তাবারীর কাছে এর অর্থ পাঠকের সামনে কিছু স্পষ্ট করে দেওয়া, আর কী স্পষ্ট করে তাও তিনি বলে দেন। যে এ কিতাব নিয়ে ভাবে, বুঝে বুঝে চিন্তা করে, তার কাছে এটি পরিষ্কার করে দেয় যে এটি আল্লাহর কাছ থেকে এসেছে, তিনিই নবী ﷺ-এর কাছে তা নাযিল করেছেন। নবী ﷺ নিজে তা বানাননি, আল্লাহর সৃষ্টির আর কেউও না। কারণ সৃষ্টির কেউ এর মতো কিছু আনতে পারে না, জিন আর মানুষ পরস্পরের সাহায্যকারী হলেও। কথাটা মনে করিয়ে দেয় ১৭:৮৮ আয়াত।"
          },
          {
            "en": "Notice the condition at-Tabari builds into it. The Book shows where it comes from to whoever ponders it, man tadabbarahu, and who thinks on it with understanding. That is the verb from which this module takes its name. The clarity belongs to the Book itself. But in at-Tabari's wording the seeing of it comes to the reader who turns the verses over, asks what they mean and stays with them. A glance passing quickly across the page is not what he describes, and it is not what the verse rewards.",
            "bn": "তাবারী এখানে যে শর্তটি জুড়ে দেন, সেটা খেয়াল করুন। কিতাব তার উৎস দেখিয়ে দেয় সেই পাঠককে, যে তা নিয়ে তাদাব্বুর করে, মান তাদাব্বারাহু, আর বুঝে চিন্তা করে। এই তাদাব্বুর শব্দ থেকেই এ আলোচনা-মালার নাম। স্পষ্টতা কিতাবেরই গুণ। কিন্তু তাবারীর ভাষায় তা চোখে পড়ে সেই পাঠকের, যে আয়াতগুলো উল্টে-পাল্টে দেখে, অর্থ জানতে চায়, আর সেখানে কিছুক্ষণ থামে। পাতার ওপর দিয়ে তাড়াহুড়ো করে চোখ বুলিয়ে যাওয়ার কথা তিনি বলেননি, আয়াতও সে পাঠের পুরস্কার দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Command, Promise and Proof",
          "bn": "আদেশ, প্রতিশ্রুতি আর প্রমাণ"
        },
        "p": [
          {
            "en": "The other commentators name what has been made plain. For al-Qurtubi it is called mubin because in it He has made plain His command and His prohibition, the lawful and the forbidden, His promise and His threat. Al-Muyassar calls its verses clear in meaning and plain in what they point to, regarding the knowledge, wisdom and laws the Book holds, and names it al-kitab al-'aziz, the mighty Book. Ibn Kathir's gloss is the shortest of all: bayyin wadih, plain and evident. His English abridgement renders it the same way and moves on to the next verse.",
            "bn": "বাকি তাফসীরকারেরা বলেন, কী কী স্পষ্ট করা হয়েছে। কুরতুবীর মতে একে মুবীন বলা হয়েছে, কারণ আল্লাহ এতে তাঁর আদেশ ও নিষেধ, হালাল ও হারাম, প্রতিশ্রুতি ও হুঁশিয়ারি খোলাখুলি বলে দিয়েছেন। মুয়াসসার বলেন, এর আয়াতগুলো অর্থে সুস্পষ্ট, আর কিতাবে যে জ্ঞান, হিকমত ও বিধান আছে, সেদিকে ইঙ্গিতেও পরিষ্কার। কিতাবটিকে তিনি বলেন আল-কিতাবুল আযীয, মহাপরাক্রান্ত কিতাব। সবচেয়ে ছোট ব্যাখ্যা ইবন কাসীরের: বাইয়িন ওয়াদিহ, সুস্পষ্ট ও পরিষ্কার। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণও একই অর্থ দিয়ে পরের আয়াতে চলে যায়।"
          },
          {
            "en": "Put side by side, these readings describe two kinds of clarity. At-Tabari's is clarity about the source: a reader who reflects comes to see that no human being composed this. Al-Qurtubi's and al-Muyassar's is clarity about the content: what to do and what to leave, what is promised and what is warned of. The first answers whether the Book can be trusted; the second answers what it asks once it is trusted. The reflection on 15:1 sets out what at-Tabari and al-Baghawi said of mubin at that verse. The readings here are those given at this verse.",
            "bn": "পাশাপাশি রাখলে এখানে দুই রকম স্পষ্টতা দেখা যায়। তাবারীরটা উৎস নিয়ে: যে পাঠক ভাবে, সে বুঝতে পারে কোনো মানুষ এ বাণী রচনা করেনি। কুরতুবী আর মুয়াসসারেরটা বিষয়বস্তু নিয়ে: কী করতে হবে, কী ছাড়তে হবে, কিসের প্রতিশ্রুতি, কিসের হুঁশিয়ারি। প্রথমটি জবাব দেয়, এ কিতাবে আস্থা রাখা যায় কি না। দ্বিতীয়টি জবাব দেয়, আস্থা রাখার পর কিতাব কী চায়। ১৫:১ আয়াতের আলোচনায় সেখানে তাবারী ও বাগাভী মুবীন নিয়ে যা বলেছেন, তা এসেছে। এখানে যা বলা হলো, তা এই আয়াতেরই ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs as Plain as the Sun",
          "bn": "সূর্যের মতো স্পষ্ট নিদর্শন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse first for its tone. Allah, he says, alerts His servants to the greatness of the Qur'an and points to it with a pointing that signals honour. Then he opens the word ayat. These are the highest of signs, the strongest of proofs and the clearest of indications, pointing to the noblest aims, the best of deeds and the purest of character. They carry truthful reports and good commands, and they forbid every harmful deed and every blameworthy trait.",
            "bn": "সা'দী প্রথমে আয়াতের সুরটা ধরেন। তিনি বলেন, আল্লাহ এখানে বান্দাদের কুরআনের মহত্ত্বের দিকে সজাগ করছেন, আর তার দিকে এমনভাবে ইশারা করছেন যাতে সম্মান বোঝা যায়। তারপর তিনি আয়াত শব্দটি খুলে বলেন। এগুলো সর্বোচ্চ নিদর্শন, সবচেয়ে মজবুত প্রমাণ, সবচেয়ে পরিষ্কার দলিল। এগুলো পথ দেখায় সবচেয়ে মহৎ লক্ষ্য, সেরা আমল আর সবচেয়ে পবিত্র চরিত্রের দিকে। এতে আছে সত্য সংবাদ আর উত্তম আদেশ, আর আছে প্রতিটি ক্ষতিকর কাজ ও প্রতিটি নিন্দনীয় স্বভাবের নিষেধ।"
          },
          {
            "en": "His most vivid line is about their clarity. To an insight that has light in it, these verses are as plain as the sun is to the eyes. They tell of the unseen, past and future, just as it was and as it will be. They call to knowing the Mighty Lord through His beautiful names, His lofty attributes and His perfect acts. And they have made His messengers and His close friends known to us, describing them until it is as though we were looking at them with our own eyes.",
            "bn": "স্পষ্টতা নিয়ে তাঁর বাক্যটিই সবচেয়ে উজ্জ্বল। যে অন্তর্দৃষ্টিতে আলো আছে, তার কাছে এ আয়াতগুলো ততটাই স্পষ্ট, যতটা চোখের কাছে সূর্য। এগুলো অতীত আর ভবিষ্যতের গায়েবের খবর দেয়, যা ঘটেছে আর যা ঘটবে ঠিক সেভাবেই। এগুলো ডাকে মহান রবকে চিনতে, তাঁর সুন্দর নাম, উঁচু গুণাবলি আর পূর্ণাঙ্গ কাজের ভেতর দিয়ে। আর এগুলো আমাদের চিনিয়েছে তাঁর রাসূলদের ও তাঁর প্রিয় বান্দাদের। এমনভাবে তাঁদের বর্ণনা দিয়েছে, যেন আমরা নিজের চোখে তাঁদের দেখছি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Not All Took",
          "bn": "যে আলো সবাই নেয়নি"
        },
        "p": [
          {
            "en": "Then as-Sa'di turns. For all this, he says, many people did not benefit from these verses, nor were the obstinate guided by them. He gives the reason in a phrase: to guard the verses from anyone in whom there is no good, and in whose heart there is no soundness and no purity. Only those whom Allah singled out for faith were guided by them, those whose hearts were lit by it and whose inner selves were made clear.",
            "bn": "তারপর সা'দীর কথা মোড় নেয়। তিনি বলেন, এত কিছুর পরও বহু মানুষ এ আয়াতগুলো থেকে উপকার পায়নি, আর একগুঁয়েরা এগুলো থেকে হিদায়াত পায়নি। কারণটা তিনি এক কথায় বলেন: আয়াতগুলোকে হেফাজত করা এমন লোক থেকে, যার মধ্যে কোনো কল্যাণ নেই, যার অন্তরে নেই সততা, নেই পবিত্রতা। হিদায়াত পেয়েছে কেবল তারা, যাদের আল্লাহ ঈমানের জন্য বেছে নিয়েছেন, যাদের অন্তর তাতে আলোকিত হয়েছে আর ভেতরটা পরিষ্কার হয়েছে।"
          },
          {
            "en": "The next verse says something close in its own words: the Book is guidance and good tidings for the believers (27:2). As-Sa'di's reading does not settle how Allah's singling out and a person's own turning meet, and this reflection does not try to. It does place the question where a reader can act on it. A Book as plain as the sun, by his description, lacks nothing in light. What stays open is the state of the heart that receives it.",
            "bn": "ঠিক পরের আয়াতও নিজের ভাষায় কাছাকাছি কথা বলে: কিতাবটি মুমিনদের জন্য হিদায়াত ও সুসংবাদ (২৭:২)। আল্লাহর বেছে নেওয়া আর মানুষের নিজের ফিরে আসা কীভাবে মেলে, সে প্রশ্নের মীমাংসা সা'দীর এ ব্যাখ্যায় নেই, এ আলোচনাও তা করতে যাবে না। তবে প্রশ্নটাকে তা এমন জায়গায় রাখে, যেখানে পাঠকের করার কিছু আছে। তাঁর বর্ণনায় যে কিতাব সূর্যের মতো স্পষ্ট, তাতে আলোর কোনো ঘাটতি নেই। খোলা থাকে শুধু সেই অন্তরের অবস্থা, যার কাছে আলোটা পৌঁছায়।"
          },
          {
            "en": "Two further points keep the passage in proportion. As-Sa'di describes how the Book has been received; his words license no verdict against any living person or community who has not yet taken it, and what is in any heart is known to Allah. And the guarding he speaks of is Allah's own, not a task handed to readers. Those who do not believe in the Hereafter are taken up from 27:4, and that verse is left to its own reflection.",
            "bn": "কথাটা যাতে মাত্রা না ছাড়ায়, সেজন্য দুটি বিষয় মনে রাখা দরকার। সা'দী বলছেন, মানুষ কিতাবটিকে কীভাবে নিয়েছে। কোনো জীবিত মানুষ বা জনগোষ্ঠী এখনো তা গ্রহণ করেনি বলে তাদের বিরুদ্ধে রায় দেওয়ার অনুমতি তাঁর কথায় নেই। কার অন্তরে কী আছে, তা আল্লাহই জানেন। আর যে হেফাজতের কথা তিনি বলেন, তা আল্লাহর নিজের কাজ, পাঠকের হাতে তুলে দেওয়া কোনো দায়িত্ব নয়। আখিরাতে অবিশ্বাসীদের প্রসঙ্গ শুরু হয় ২৭:৪ থেকে, সে আয়াতের আলোচনা তার নিজের জায়গায় হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited, Read, and Shown",
          "bn": "তিলাওয়াত, পাঠ, আর দেখা"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, and none is offered here. What the verse gives instead is a way of coming to the Book. It is Qur'an, so it is to be recited and listened to. It is kitab, so it is to be read, kept and returned to on the page. Both names belong to one revelation, and a believer who only recites it, or only studies it, has met it under one of its two names.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানেও হাদীস আনা হয়নি। হাদীসের বদলে আয়াতটি দেয় কিতাবের কাছে আসার একটা পথ। এটি কুরআন, তাই তিলাওয়াত করতে হয়, কান পেতে শুনতে হয়। এটি কিতাব, তাই পড়তে হয়, যত্নে রাখতে হয়, বারবার পাতায় ফিরে আসতে হয়। দুটি নামই একই ওহির। যে শুধু তিলাওয়াত করে, কিংবা শুধু অধ্যয়ন করে, সে এর দুই নামের একটির সঙ্গেই পরিচিত হয়েছে।"
          },
          {
            "en": "It is also mubin, and each reading of that word asks something of the reader: at-Tabari's a mind that ponders, al-Qurtubi's a readiness to take a command as a command and a promise as a promise, as-Sa'di's a heart with some good in it, ready to be lit. The surah that opens here soon brings prophets before the reader: Musa (AS) at the fire, Sulayman (AS) among the birds and the ants. As-Sa'di's line, as though we were looking at them, can be tested on those very pages.",
            "bn": "কিতাবটি মুবীনও, আর এ শব্দের প্রতিটি ব্যাখ্যা পাঠকের কাছে কিছু চায়। তাবারীরটা চায় ভাবনাশীল মন। কুরতুবীরটা চায় আদেশকে আদেশ আর প্রতিশ্রুতিকে প্রতিশ্রুতি হিসেবে নেওয়ার প্রস্তুতি। সা'দীরটা চায় এমন অন্তর, যাতে কিছু কল্যাণ আছে, যা আলো নিতে তৈরি। এ আয়াত দিয়ে যে সূরার শুরু, তা অল্প পরেই নবীদের পাঠকের সামনে আনে: আগুনের কাছে মূসা (আঃ), পাখি আর পিঁপড়ার মাঝে সুলাইমান (আঃ)। সা'দীর কথাটা, যেন আমরা নিজের চোখে তাঁদের দেখছি, পাঠক সেই পাতাগুলোতেই যাচাই করে নিতে পারেন।"
          }
        ]
      }
    ]
  },
  "27:3": {
    "sections": [
      {
        "h": {
          "en": "Three Marks After the Promise",
          "bn": "প্রতিশ্রুতির পরেই তিন চিহ্ন"
        },
        "p": [
          {
            "en": "The two verses before this one have named the Qur'an guidance and good news for the believers. This verse does not pause; it tells you at once who those believers are. Ibn Kathir reads 27:1 to 27:3 as one movement: the guidance and glad tidings of the Qur'an are reached by whoever believes in it, follows it, affirms it, and acts on what is in it. Then he lists the very acts the verse lists. The promise of 27:2 is not left hanging in the air; it is handed a face.",
            "bn": "আগের দুই আয়াত কুরআনকে বলেছে মু'মিনদের জন্য পথের দিশা ও সুসংবাদ। এ আয়াত আর থামে না, সঙ্গে সঙ্গে বলে দেয় সেই মু'মিনরা কারা। ইবন কাসীর ২৭:১ থেকে ২৭:৩ কে এক টানে পড়েন: কুরআনের দিশা ও সুসংবাদ পায় সে-ই, যে এতে বিশ্বাস করে, এর অনুসরণ করে, একে সত্য মানে আর এর ভেতরের কথা অনুযায়ী আমল করে। এরপর তিনি সেই আমলগুলোই গোনেন যা আয়াত গোনে। ২৭:২-এর প্রতিশ্রুতি শূন্যে ঝুলে থাকে না, তাকে একটা চেহারা ধরিয়ে দেওয়া হয়।"
          },
          {
            "en": "So the three marks are not a random checklist. They are the Qur'an's own answer to a question the good news raises: good news for whom? Ibn Kathir names the content of that certainty too, the resurrection after death, the recompense for every deed good and bad, Paradise and Hell. He ties the passage to 41:44, where this same Qur'an is guidance and healing for those who believe and heaviness in the ears of those who do not. The believer is defined by response, not by nearness to the Book.",
            "bn": "তাই তিনটি চিহ্ন এলোমেলো কোনো তালিকা নয়। সুসংবাদ যে প্রশ্ন তোলে, এ তারই জবাব: সুসংবাদ কাদের জন্য? ইবন কাসীর সেই নিশ্চয়তার বিষয়বস্তুও বলে দেন, মৃত্যুর পর পুনরুত্থান, প্রতিটি ভালো-মন্দ কাজের প্রতিদান, জান্নাত আর জাহান্নাম। তিনি আয়াতটিকে জুড়ে দেন ৪১:৪৪-এর সঙ্গে, যেখানে এই একই কুরআন বিশ্বাসীদের জন্য দিশা ও শিফা, আর অবিশ্বাসীদের কানে বোঝা। মু'মিনকে চেনানো হয় তার সাড়া দিয়ে, কিতাবের কাছাকাছি থাকা দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim That Needs Proof",
          "bn": "দাবি নয়, প্রমাণ লাগে"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment with an objection he raises against himself. Suppose many people claim to be believers, is the claim accepted from anyone who makes it, or must there be evidence? Evidence, he answers, and that is the truth. So Allah states the mark of the believers. On this reading the verse is quietly answering a challenge: faith is not established by saying 'I believe.' The Giver of the good news sets out what a believer looks like, and that picture is made of deeds and firm conviction, not of mere assertion.",
            "bn": "সাদী তাঁর আলোচনা শুরু করেন নিজের দিকেই একটা আপত্তি তুলে। ধরুন অনেকেই দাবি করল তারা মু'মিন। যে-ই দাবি করবে, তার কথাই কি মেনে নেওয়া হবে, নাকি প্রমাণ লাগবে? তাঁর জবাব: প্রমাণ লাগবে, আর সেটাই সত্য। তাই আল্লাহ মু'মিনদের চিহ্ন বলে দিলেন। এভাবে পড়লে আয়াতটি নীরবে একটা চ্যালেঞ্জের জবাব দিচ্ছে: 'আমি বিশ্বাস করি' বললেই ঈমান প্রমাণ হয়ে যায় না। সুসংবাদ যিনি দেন, মু'মিন দেখতে কেমন তা তিনিই এঁকে দেন। সেই ছবি গড়া আমল আর দৃঢ় বিশ্বাস দিয়ে, শুধু মুখের দাবি দিয়ে নয়।"
          },
          {
            "en": "That is why the verse reaches for the two most public acts and the one most private certainty. Prayer and zakah can be seen; the certainty of the Hereafter cannot. Between them they cover the whole person, the body that bows and the hand that gives, and the heart that knows where it is going. A claim that stops at the tongue leaves all three untested. As-Sa'di's point is that the Qur'an refuses to let faith stay a claim; it asks the claim to show itself in a life.",
            "bn": "এ কারণেই আয়াতটি বেছে নেয় সবচেয়ে প্রকাশ্য দুটি আমল আর সবচেয়ে গোপন একটি নিশ্চয়তা। নামাজ আর যাকাত চোখে দেখা যায়, আখিরাতের নিশ্চয়তা দেখা যায় না। তিনটি মিলে গোটা মানুষটাকেই ধরে: যে দেহ রুকু করে, যে হাত দান করে, আর যে অন্তর জানে সে কোথায় চলেছে। দাবি যদি মুখেই থেমে যায়, এই তিনটির কোনোটাই যাচাই হয় না। সাদীর কথা হলো, কুরআন ঈমানকে শুধু দাবি হয়ে থাকতে দেয় না; সে চায়, দাবিটা জীবনে ফুটে উঠুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing the Prayer",
          "bn": "নামাজ কায়েম করা"
        },
        "p": [
          {
            "en": "The verb is yuqimun, from iqama, to set a thing upright and keep it standing. At-Tabari reads it as establishing the prescribed prayer bi-hududiha, within its limits, its times, its conditions, the bounds Allah set on it. The word is not 'they pray'; it is 'they stand the prayer up.' A prayer can be performed and still not stand, the way a wall can be built and still lean. To establish it is to give it its full form and keep it from collapsing into habit.",
            "bn": "ক্রিয়াটি 'ইউকীমূন', এসেছে 'ইকামা' থেকে। এর মানে কোনো জিনিসকে সোজা করে দাঁড় করানো আর দাঁড় করিয়ে রাখা। তাবারী এর অর্থ করেন ফরজ নামাজ কায়েম করা 'বিহুদূদিহা', মানে তার সীমা মেনে: তার সময়, তার শর্ত, আল্লাহর বেঁধে দেওয়া সব সীমা। শব্দটা 'তারা নামাজ পড়ে' নয়; 'তারা নামাজকে দাঁড় করায়'। নামাজ পড়া হয়ে গেলেও তা সোজা হয়ে না-ও দাঁড়াতে পারে, যেমন দেয়াল গাঁথা হলেও হেলে থাকতে পারে। কায়েম করা মানে নামাজকে তার পুরো রূপ দেওয়া, আর তাকে নিছক অভ্যাস হয়ে ভেঙে পড়তে না দেওয়া।"
          },
          {
            "en": "As-Sa'di takes the standing in two directions at once. Outwardly, whoever establishes the prayer performs its visible acts, its pillars, its conditions, its obligations, down to what is merely recommended. Inwardly, he brings its spirit, which as-Sa'di calls khushu': a stillness of heart that comes from being present to the nearness of Allah and weighing what the worshipper is saying and doing. The outward without the inward is a body without breath; the inward is, in his words, the very soul of the prayer.",
            "bn": "সাদী এই কায়েম করাকে একসঙ্গে দুই দিক থেকে দেখেন। বাইরের দিক: যে নামাজ কায়েম করে, সে তার চোখে-দেখা সব কাজ আদায় করে, রুকন, শর্ত, ওয়াজিব, এমনকি মুস্তাহাব পর্যন্ত। ভেতরের দিক: সে নামাজে আনে তার প্রাণ, সাদী যাকে বলেন খুশু। খুশু হলো অন্তরের এক স্থিরতা। তা জন্মায় যখন বান্দা মনে রাখে আল্লাহ কত কাছে, আর যা বলছে ও করছে তা ভেবে-বুঝে বলে ও করে। ভেতর ছাড়া বাইরেটা যেন নিঃশ্বাসহীন দেহ; তাঁর ভাষায় ভেতরটাই নামাজের আসল রুহ।"
          },
          {
            "en": "Put the two together and 'establish' stops being a formality. It asks for a prayer offered on time and in form, and offered awake, with the mind inside the words rather than running ahead of them. This is the first mark because it is the most repeated act of a Muslim's day; five times over, it either stands or sags. As-Sa'di's reading makes it a daily test of whether faith has reached the heart or stayed on the limbs.",
            "bn": "দুটি দিক এক করলে 'কায়েম' আর নিছক নিয়মরক্ষা থাকে না। এ চায় সময়মতো, নিয়ম মেনে আদায় করা নামাজ, আর সেই নামাজ সজাগ মনে পড়া: মন থাকবে কথাগুলোর ভেতরে, কথার আগে আগে ছুটবে না। প্রথম চিহ্ন এটিই, কারণ মুসলিমের দিনে এই আমলটাই সবচেয়ে বেশিবার ফিরে আসে। দিনে পাঁচবার নামাজ হয় সোজা দাঁড়ায়, নয়তো ঝুলে পড়ে। সাদীর ব্যাখ্যায় তাই নামাজ রোজকার এক পরীক্ষা: ঈমান অন্তরে পৌঁছেছে, নাকি শুধু হাত-পায়েই আটকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Zakah to a Rightful Hand",
          "bn": "যাকাত পৌঁছে হকদারের হাতে"
        },
        "p": [
          {
            "en": "The second mark is wa-yu'tuna az-zakah: and they give the zakah. At-Tabari reads it as paying the obligatory charity; al-Muyassar adds the detail the word carries, the prescribed zakah handed to those entitled to it, li-mustahiqqiha, its rightful recipients. The verb is i'ta', actual giving, a hand that opens. As-Sa'di too marks it as the obligatory zakah paid to those who deserve it. The mark is not a good intention about wealth but wealth that has actually left you and reached someone the law of Allah named.",
            "bn": "দ্বিতীয় চিহ্ন 'ওয়া ইউ'তূনায যাকাত', আর তারা যাকাত দেয়। তাবারীর ব্যাখ্যায় এর মানে ফরজ যাকাত আদায় করা। মুয়াসসার শব্দটার ভেতরের খুঁটিনাটিটাও বলে দেন: নির্ধারিত যাকাত তুলে দিতে হবে তার হকদারদের হাতে, 'লিমুসতাহিক্কিহা'। ক্রিয়াটি 'ঈতা', মানে সত্যি সত্যি দেওয়া, হাত খুলে দেওয়া। সাদীও বলেন, এ হলো হকদারকে দেওয়া ফরজ যাকাত। তাই চিহ্নটা সম্পদ নিয়ে কোনো ভালো নিয়ত নয়। চিহ্ন হলো সেই সম্পদ, যা সত্যিই আপনার হাত থেকে বেরিয়ে এমন কারও কাছে পৌঁছেছে, আল্লাহর বিধান যার কথা বলে দিয়েছে।"
          },
          {
            "en": "At-Tabari also preserves a second reading of the word, introduced with wa-qila, 'and it is said': that it means purifying the body from the filth of sins. He notes he has explained this elsewhere and does not press it here. Reported as a minority view, it is worth keeping as the commentators kept it, a reminder that zakah shares a root with tazkiya, purification. On either reading the point converges: the second mark is something the self gives up, whether wealth from the hand or sin from the body.",
            "bn": "শব্দটার আরেকটা অর্থও তাবারী রেখে দিয়েছেন, 'ওয়া কীলা', অর্থাৎ 'আর বলা হয়' দিয়ে শুরু করে: এর মানে গুনাহের ময়লা থেকে দেহকে পাক করা। তিনি জানান, এ নিয়ে অন্য জায়গায় আলোচনা করেছেন, এখানে আর জোর দেন না। মতটা অল্প কয়েকজনের, তবু তাফসীরকারেরা যেমন রেখেছেন তেমন রেখে দেওয়ার মতো। এটা মনে করিয়ে দেয়, যাকাত আর তাজকিয়া, মানে পরিশুদ্ধি, একই মূল থেকে এসেছে। যে অর্থই ধরুন, কথা এক জায়গায় গিয়ে মেলে: দ্বিতীয় চিহ্ন এমন কিছু, যা মানুষকে নিজের কাছ থেকে ছেড়ে দিতে হয়, হাত থেকে সম্পদ হোক বা দেহ থেকে গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty as the Engine",
          "bn": "নিশ্চয়তাই মূল চালিকাশক্তি"
        },
        "p": [
          {
            "en": "Now the third mark, and the verse's hinge: wa-hum bil-akhirati hum yuqinun, and of the Hereafter they are certain. At-Tabari draws the line explicitly. Along with their establishing the prayer and giving the obligatory zakah, he says, they are certain of the return to Allah after death. And because of that certainty they humble themselves in obedience to Him, out of hope for His abundant reward and fear of His severe punishment. The certainty is not a fourth item on the list; it is why the first two happen.",
            "bn": "এবার তৃতীয় চিহ্ন, পুরো আয়াত যার ওপর ঘোরে: 'ওয়া হুম বিল আখিরাতি হুম ইউকিনূন', আর আখিরাত নিয়ে তারা নিশ্চিত। তাবারী সম্পর্কটা স্পষ্ট করে দেখান। তাঁর কথায়, তারা নামাজ কায়েম করে, ফরজ যাকাত দেয়, আর সেই সঙ্গে নিশ্চিত জানে যে মৃত্যুর পর আল্লাহর কাছে ফিরতে হবে। এই নিশ্চয়তার কারণেই তারা বিনয়ের সঙ্গে তাঁর আনুগত্য করে, তাঁর বিপুল প্রতিদানের আশায় আর কঠিন শাস্তির ভয়ে। তাই নিশ্চয়তা তালিকার চতুর্থ কোনো জিনিস নয়। প্রথম দুটি যে ঘটে, তার কারণই এই নিশ্চয়তা।"
          },
          {
            "en": "He makes the point sharper by its opposite. Such people, he writes, are not like those who deny the resurrection and do not care whether they did well or ill, obeyed or disobeyed, because the denier, if he does good, hopes for no reward, and if he does evil, fears no punishment. Strip certainty of the Hereafter out, and the motive for both prayer and charity falls away with it. The engine is removed and the machine coasts to a stop.",
            "bn": "উল্টো দিকটা দেখিয়ে তিনি কথাটা আরও ধারালো করেন। তিনি লেখেন, এরা তাদের মতো নয় যারা পুনরুত্থান অস্বীকার করে। ওরা ভালো করল না মন্দ, আনুগত্য করল না নাফরমানি, তার কোনো পরোয়াই করে না। কারণ অস্বীকারকারী ভালো কাজ করলেও কোনো প্রতিদানের আশা রাখে না, মন্দ কাজ করলেও কোনো শাস্তির ভয় করে না। আখিরাতের নিশ্চয়তা সরিয়ে নিন, নামাজ আর দানের তাগিদও তার সঙ্গে হারিয়ে যায়। ইঞ্জিন খুলে নিলে গাড়ি খানিক গড়িয়ে গিয়ে থেমে যায়।"
          },
          {
            "en": "As-Sa'di reaches the same place by another road. Their certainty of the Hereafter, he writes, requires the perfection of their striving for it and their wariness of whatever brings on punishment, and then he adds a line that could stand over the whole verse: wa-hadha aslu kulli khayr, and this is the root of all good. Make the return to God certain and good works follow as fruit follows a root. This is why the verse saves certainty for last: it is the ground the other two grow from.",
            "bn": "সাদী অন্য পথ ধরে একই জায়গায় পৌঁছান। তিনি লেখেন, আখিরাতে নিশ্চিত বিশ্বাসের দাবি হলো, তার জন্য পুরো চেষ্টা করা আর যা শাস্তি ডেকে আনে তা থেকে সাবধান থাকা। তারপর তিনি এমন এক কথা যোগ করেন, যা গোটা আয়াতের শিরোনাম হতে পারে: 'ওয়া হাজা আসলু কুল্লি খাইর', আর এটাই সব কল্যাণের মূল। আল্লাহর কাছে ফেরার বিশ্বাস পাকা হলে নেক আমল আসবেই, যেমন শিকড় থেকে ফল আসে। এ কারণেই আয়াত নিশ্চয়তাকে রেখেছে সবার শেষে: এটাই সেই মাটি, যেখান থেকে বাকি দুটি জন্মায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Moves You",
          "bn": "যে জ্ঞান নাড়িয়ে দেয়"
        },
        "p": [
          {
            "en": "It is worth asking what yaqin names, since the verse chose it over the plainer word for belief. As-Sa'di defines it: faith that has climbed to the degree of certainty, which he calls al-'ilm at-tamm, complete knowledge that reaches all the way into the heart and there calls to action. Not every knowledge moves the one who holds it; a man can know a fact and sit still. Yaqin is the kind that cannot sit still, knowledge that has arrived in the heart and set the hands working.",
            "bn": "আয়াত বিশ্বাসের সহজ শব্দটা না নিয়ে 'ইয়াকীন' বেছে নিয়েছে, তাই প্রশ্ন জাগে: ইয়াকীন আসলে কী? সাদী এর সংজ্ঞা দেন: যে ঈমান নিশ্চয়তার স্তরে উঠে গেছে। তিনি একে বলেন 'আল-ইলমুত তাম্ম', পূর্ণ জ্ঞান, যা একেবারে অন্তরে পৌঁছে যায় আর সেখান থেকে আমলের দিকে ডাকে। সব জ্ঞান মানুষকে নাড়া দেয় না; একটা কথা জেনেও মানুষ চুপচাপ বসে থাকতে পারে। ইয়াকীন সেই জ্ঞান, যা বসে থাকতে দেয় না। অন্তরে পৌঁছে তা হাত দুটোকে কাজে লাগিয়ে দেয়।"
          },
          {
            "en": "That is the difference between the two groups the passage will set side by side. The believer's certainty reaches the heart and shows in the limbs. The denier's refusal, at-Tabari said, leaves him indifferent to good and evil alike. One knows the return and lives braced for it; the other does not and drifts. The verse does not ask only whether you believe the Hereafter is coming. It asks whether that belief has travelled from your head to your heart to your hands.",
            "bn": "সামনের আয়াতগুলো যে দুই দলকে পাশাপাশি দাঁড় করাবে, তাদের তফাত এখানেই। মু'মিনের নিশ্চয়তা অন্তরে পৌঁছায়, আর তার ছাপ পড়ে হাত-পায়ের কাজে। আর তাবারী যেমন বলেছেন, অস্বীকারকারী মানে না বলেই ভালো-মন্দ দুটোতেই উদাসীন থাকে। একজন জানে তাকে ফিরতে হবে, তাই প্রস্তুত হয়ে বাঁচে; অন্যজন তা জানে না, তাই ভেসে বেড়ায়। আখিরাত আসবে, এ কথা আপনি বিশ্বাস করেন কিনা, আয়াত শুধু এটুকু জিজ্ঞেস করে না। সে জিজ্ঞেস করে, সেই বিশ্বাস কি আপনার মাথা থেকে অন্তরে, আর অন্তর থেকে হাতে পৌঁছেছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Religion in One Sitting",
          "bn": "এক বৈঠকে পুরো দ্বীন"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a particular hadith to it, so what follows is a sound narration that illuminates the three marks rather than a narration tied to the verse. In Sahih al-Bukhari, Abu Hurayra reports that the angel Jibril came to the Prophet ﷺ and asked him what faith is. He answered that faith is to believe in Allah, His angels, the meeting with Him, His messengers, and to believe in the resurrection. Then Jibril asked what Islam is.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর নির্দিষ্ট কোনো হাদিস এর সঙ্গে জোড়েনি, তাই নিচের হাদিসটি তিনটি চিহ্নকে আলোকিত করে বটে, আয়াতের সঙ্গে বাঁধা নয়। সহীহ বুখারীতে আবু হুরায়রা (রাঃ) বর্ণনা করেন, জিবরীল (আঃ) নবী ﷺ-এর কাছে এসে জিজ্ঞেস করলেন ঈমান কী। তিনি বললেন, ঈমান হলো আল্লাহর প্রতি, তাঁর ফেরেশতাদের প্রতি, তাঁর সাক্ষাতের প্রতি, তাঁর রাসূলদের প্রতি বিশ্বাস রাখা আর পুনরুত্থানে বিশ্বাস রাখা। এরপর জিবরীল (আঃ) জিজ্ঞেস করলেন ইসলাম কী।"
          },
          {
            "en": "Islam, the Prophet ﷺ answered, is to worship Allah alone, to establish the prayer, to pay the obligatory zakah, and to fast Ramadan. Set the two answers beside our verse and the fit is exact. The two public acts the verse names, standing the prayer and giving the zakah, are named here under Islam; the certainty the verse names is named here under faith, as belief in the meeting with Allah and the resurrection. At the end the Prophet ﷺ said this was Jibril, come to teach the people their religion.",
            "bn": "নবী ﷺ বললেন, ইসলাম হলো এক আল্লাহর ইবাদত করা, নামাজ কায়েম করা, ফরজ যাকাত আদায় করা আর রমজানের রোজা রাখা। দুটি জবাব আমাদের আয়াতের পাশে রাখুন, দেখবেন হুবহু মিলে যায়। আয়াত যে দুটি প্রকাশ্য আমলের কথা বলে, নামাজ কায়েম আর যাকাত দেওয়া, হাদিসে তা এসেছে ইসলামের মধ্যে। আর আয়াত যে নিশ্চয়তার কথা বলে, হাদিসে তা এসেছে ঈমানের মধ্যে, আল্লাহর সাক্ষাৎ আর পুনরুত্থানে বিশ্বাস হিসেবে। শেষে নবী ﷺ বললেন, ইনি জিবরীল, মানুষকে তাদের দ্বীন শেখাতে এসেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Three Marks",
          "bn": "তিন চিহ্ন বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "This is not a verse about anyone else. It describes the believer, and al-Qurtubi notes that the same description opened Surah al-Baqara, where he says its meaning was already set out. The portrait recurs because it is the Qur'an's standing picture of a believer. Read here, at the head of an-Naml, it hands the good news of 27:2 its conditions. The question it leaves is not about the deniers of the next verse but about the reader: do these three marks describe me?",
            "bn": "এ আয়াত অন্য কাউকে নিয়ে নয়। এ আঁকে মু'মিনের ছবি। কুরতুবী মনে করিয়ে দেন, সূরা বাকারার শুরুতেও ঠিক এই বর্ণনা এসেছে, আর তাঁর মতে এর অর্থ সেখানেই বলা হয়ে গেছে। ছবিটা বারবার ফিরে আসে, কারণ মু'মিনের এটাই কুরআনের স্থায়ী ছবি। সূরা আন-নামলের শুরুতে এটি পড়লে দেখা যায়, ২৭:২-এর সুসংবাদের শর্তগুলো এ-ই বলে দিচ্ছে। শেষে যে প্রশ্নটা থেকে যায়, তা পরের আয়াতের অস্বীকারকারীদের নিয়ে নয়, পাঠককে নিয়ে: এই তিন চিহ্ন কি আমার মধ্যে আছে?"
          },
          {
            "en": "The verse gives a way to check. Take the certainty first, since it is the root: is the return to Allah real enough to me to change what I do today? Then look for its fruit. Does my prayer stand, upright and awake, or merely get done? Does my zakah leave my hand and reach a rightful one? As-Sa'di called certainty of the Hereafter the root of all good. The test of whether I have it is whether anything at all is growing from it.",
            "bn": "আয়াত মিলিয়ে দেখার একটা পথও দেয়। আগে নিন নিশ্চয়তাটা, যেহেতু এটিই মূল: আল্লাহর কাছে ফেরা কি আমার কাছে এতটা সত্য যে তা আজকের কাজ বদলে দেয়? তারপর তার ফল খুঁজুন। আমার নামাজ কি দাঁড়ায়, সোজা ও জাগ্রত, নাকি শুধু আদায় হয়ে যায়? আমার যাকাত কি হাত থেকে বেরিয়ে কোনো হকদারের কাছে পৌঁছায়? সাদী আখিরাতের নিশ্চয়তাকে বললেন সকল কল্যাণের মূল। আমার তা আছে কিনা তার পরীক্ষা হলো, তা থেকে কিছু গজাচ্ছে কিনা।"
          }
        ]
      }
    ]
  },
  "27:4": {
    "sections": [
      {
        "h": {
          "en": "After Those Who Are Certain",
          "bn": "দৃঢ় বিশ্বাসীদের ঠিক পরে"
        },
        "p": [
          {
            "en": "The surah opens by calling its verses a clear Book (27:1) and guidance and good news for the believers (27:2), then describes those believers in 27:3, closing on their certainty about the Hereafter. With no pause it turns to the opposite company: inna-lladhina la yu'minuna bil-akhira, those who do not believe in the Hereafter. Ten Arabic words carry the whole verse. They name a people by what they deny, state what Allah did with their deeds, and give the result, joined by a single fa: fa-hum ya'mahun, so they wander blindly.",
            "bn": "সূরাটি শুরু হয়েছে নিজের আয়াতগুলোকে সুস্পষ্ট কিতাব (২৭:১) এবং মু'মিনদের জন্য পথনির্দেশ ও সুসংবাদ (২৭:২) বলে। তারপর ২৭:৩ আয়াতে সেই মু'মিনদের পরিচয়, যার শেষ কথা আখিরাতের প্রতি তাদের দৃঢ় বিশ্বাস। এরপর কোনো বিরতি ছাড়াই আয়াত ফিরে তাকায় উল্টো দলের দিকে: ইন্নাল্লাযীনা লা ইউ'মিনূনা বিল-আখিরাহ, যারা আখিরাতে বিশ্বাস করে না। মাত্র দশটি আরবি শব্দে পুরো আয়াত। শব্দগুলো একটি দলকে চেনায় তারা কী অস্বীকার করে তা দিয়ে, জানায় আল্লাহ তাদের আমলের সঙ্গে কী করেছেন, তারপর একটি মাত্র 'ফা' দিয়ে জুড়ে দেয় ফল: ফাহুম ইয়া'মাহূন, ফলে তারা অন্ধের মতো ঘুরে বেড়ায়।"
          },
          {
            "en": "The next verse completes the thought: 'Those are the ones for whom there will be the worst of punishment, and in the Hereafter they are the greatest losers' (27:5). So 27:4 stands between good news and a warning, and its own subject is neither. It describes what happens inside a person before any punishment arrives: how his deeds look to him, and how he moves among them. Between them, the commentators fetched for this verse take up three things in turn: the denial, the adorning and the wandering.",
            "bn": "পরের আয়াত কথাটা শেষ করে: 'এরাই হল যাদের জন্য রয়েছে কঠিন শাস্তি আর এরাই আখিরাতে সবচেয়ে ক্ষতিগ্রস্ত' (২৭:৫)। তাহলে ২৭:৪ দাঁড়িয়ে আছে সুসংবাদ আর সতর্কবাণীর মাঝখানে, অথচ তার নিজের বিষয় এ দুটির কোনোটিই নয়। শাস্তি আসার আগে মানুষের ভেতরে কী ঘটে, আয়াতটি সেটাই দেখায়। তার আমল তার চোখে কেমন দেখায়, আর সেই আমলের মধ্যে সে কীভাবে চলাফেরা করে। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো মিলে তিনটি বিষয় একে একে খুলে বলে: অস্বীকার, সাজিয়ে দেওয়া আর দিশাহীন ঘোরা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Denial Contains",
          "bn": "অস্বীকারের ভেতরে কী আছে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the Hereafter as a single word. Those who do not believe in it, he writes, are those who do not affirm the abode of the Hereafter, the rising of the Hour, the return to Allah after death, and the reward and the punishment. Al-Qurtubi compresses it to one item: they do not affirm the resurrection. Ibn Kathir, in the Arabic text, names the inner posture: they call it a lie and think it unlikely ever to happen.",
            "bn": "তাবারী আখিরাতকে একটি শব্দের মধ্যে আটকে রাখেন না। তাঁর ব্যাখ্যায় যারা আখিরাতে বিশ্বাস করে না, তারা হলো সেই লোক যারা পরকালের ঘর, কিয়ামতের সংঘটন, মৃত্যুর পর আল্লাহর কাছে ফিরে যাওয়া এবং পুরস্কার ও শাস্তি, এসবের কোনোটাকেই সত্য বলে মানে না। কুরতুবী একটি কথাতেই সেরে নেন: তারা পুনরুত্থানকে সত্য বলে মানে না। আরবি পাঠে ইবন কাসীর তাদের ভেতরের অবস্থাটা ধরেন: তারা একে মিথ্যা বলে, আর এটা কোনোদিন ঘটবে বলে মনে করে না।"
          },
          {
            "en": "Two of the commentators widen the circle. As-Sa'di adds that they deny the Hereafter and deny whoever came to establish it. Al-Muyassar adds a practical clause: they do not affirm the abode of the Hereafter, and they do not work for it. That second half gives every reader a question to put to himself, without moving the verse off its own subject. Does the way my week is planned show that I expect the meeting, or only my words?",
            "bn": "দুজন তাফসীরকার পরিধিটা আরও বড় করেন। সা'দী যোগ করেন, তারা আখিরাতকে অস্বীকার করে, আর যিনি তা প্রমাণ করতে এসেছেন তাঁকেও অস্বীকার করে। মুয়াসসার জুড়ে দেন একটি কাজের কথা: তারা পরকালের ঘরকে সত্য মানে না, আর তার জন্য আমলও করে না। এই দ্বিতীয় অংশটা আয়াতকে তার নিজের বিষয় থেকে সরায় না, তবু প্রত্যেক পাঠকের হাতে একটা প্রশ্ন তুলে দেয়। আমার সপ্তাহটা যেভাবে সাজানো, তাতে কি বোঝা যায় যে আমি সাক্ষাতের অপেক্ষায় আছি? নাকি সেটা শুধু আমার মুখের কথা?"
          }
        ]
      },
      {
        "h": {
          "en": "Which Deeds Were Adorned",
          "bn": "কোন আমল সাজানো হলো"
        },
        "p": [
          {
            "en": "Zayyanna lahum a'malahum: We have made their deeds fair-seeming to them. Which deeds? Al-Qurtubi sets out three answers and does not choose between them. The first, introduced with qila, it is said: their evil deeds were made attractive to them until they saw them as good. The second, also introduced with qila: their good deeds were made attractive to them, and they did not do them. The third he names: az-Zajjaj said, We made their recompense for their disbelief that We adorned for them what they are in.",
            "bn": "যাইয়্যান্না লাহুম আ'মালাহুম: আমি তাদের আমলকে তাদের চোখে সুশোভিত করেছি। কোন আমল? কুরতুবী তিনটি জবাব সাজিয়ে দেন, আর কোনোটিকে বেছে নেন না। প্রথমটি আসে 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে: তাদের মন্দ আমল তাদের কাছে আকর্ষণীয় করা হয়েছে, শেষে তারা সেগুলোকে ভালো দেখেছে। দ্বিতীয়টিও 'বলা হয়' দিয়ে: তাদের ভালো আমল তাদের সামনে আকর্ষণীয় করে রাখা হয়েছিল, কিন্তু তারা তা করেনি। তৃতীয়টির বক্তার নাম তিনি বলেন। যাজ্জাজ বলেছেন: তাদের কুফরের প্রতিফল আমি এই করেছি যে, তারা যে অবস্থায় আছে, তা-ই তাদের চোখে সুন্দর করে দিয়েছি।"
          },
          {
            "en": "The three readings look in different directions. On the first, the adornment rests on wrong, and the wrong now wears a pleasing face. On the second, the good was set before them in its beauty, and the failure lies in their walking past it. On az-Zajjaj's reading the weight falls on the cause: the adorning is itself a recompense, the consequence of a disbelief already there. Al-Qurtubi lists the three side by side, and this article keeps them side by side, settling none. Ma'arif al-Qur'an's weighing of the first two is set out in the article on 27:6.",
            "bn": "তিনটি ব্যাখ্যা তিন দিকে তাকায়। প্রথমটিতে সাজসজ্জা পড়েছে অন্যায়ের ওপর, ফলে অন্যায় এখন মনোহর চেহারা নিয়ে হাজির। দ্বিতীয়টিতে ভালো কাজ তার পুরো সৌন্দর্য নিয়ে তাদের সামনে ছিল, ব্যর্থতা হলো তারা পাশ কাটিয়ে চলে গেছে। যাজ্জাজের ব্যাখ্যায় ভার পড়ে কারণের ওপর: সাজিয়ে দেওয়াটাই প্রতিফল, আগে থেকে থাকা কুফরের পরিণাম। কুরতুবী তিনটিকে পাশাপাশি রাখেন। এ লেখাও তিনটিকে পাশাপাশিই রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না। প্রথম দুটির মধ্যে মাআরিফুল কুরআন কীভাবে তুলনা করেছে, তা ২৭:৬ আয়াতের লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Endeared and Made Easy",
          "bn": "প্রিয় করা, সহজ করা"
        },
        "p": [
          {
            "en": "At-Tabari takes the first path and spells it out with two verbs of his own. Zayyanna, he says, means: We made their ugly deeds beloved to them, and We made that easy for them. The first verb touches the heart, the second touches the hand. A deed can be loved and still be hard to do, or easy and still be disliked. At-Tabari's gloss joins the two, so the wrong is both wanted and within reach. Love removes the inner reluctance, and ease removes the outer friction.",
            "bn": "তাবারী প্রথম পথটি ধরেন, আর নিজের দুটি ক্রিয়া দিয়ে তা খুলে বলেন। তাঁর মতে যাইয়্যান্না মানে: আমি তাদের কাছে তাদের কুৎসিত আমলকে প্রিয় করে দিয়েছি, আর সেটা তাদের জন্য সহজ করে দিয়েছি। প্রথম ক্রিয়ার সম্পর্ক অন্তরের সঙ্গে, দ্বিতীয়টির সম্পর্ক হাতের সঙ্গে। কোনো কাজ প্রিয় হয়েও করতে কঠিন হতে পারে, আবার সহজ হয়েও অপছন্দের হতে পারে। তাবারীর ব্যাখ্যা দুটোকে এক করে, ফলে অন্যায়টা কাম্যও, হাতের নাগালেও। ভালোবাসা ভেতরের দ্বিধা সরিয়ে দেয়, সহজতা সরিয়ে দেয় বাইরের বাধা।"
          },
          {
            "en": "Al-Baghawi and al-Muyassar read the clause the same way, in fewer words. Al-Baghawi supplies the adjective the verse leaves unsaid: their ugly deeds, until they saw them as good. Al-Muyassar writes that their evil deeds were made fair to them, so they saw them as good. Neither says the deeds became good. What changes in both is the seeing: ra'awha hasana, they saw them as good. The deed keeps its nature; what shifts is the eye that judges it, and the rest of the verse follows from that shift.",
            "bn": "বাগাভী আর মুয়াসসারও বাক্যটিকে একই অর্থে পড়েন, আরও কম কথায়। আয়াত যে বিশেষণটা উহ্য রেখেছে, বাগাভী তা বসিয়ে দেন: তাদের কুৎসিত আমল, শেষে তারা সেগুলোকে ভালো দেখেছে। মুয়াসসার লেখেন, তাদের মন্দ আমল তাদের চোখে সুন্দর করা হয়েছে, ফলে তারা সেগুলোকে ভালো দেখেছে। দুজনের কেউই বলেন না যে আমলগুলো ভালো হয়ে গেছে। দুজনের কথায় বদলায় শুধু দেখাটা: রাআওহা হাসানাহ, তারা সেগুলোকে ভালো দেখেছে। কাজ তার আসল চরিত্রেই থাকে। বদলে যায় সেই চোখ, যা কাজটার বিচার করে। আয়াতের বাকি অংশ এই বদল থেকেই আসে।"
          },
          {
            "en": "Ibn Kathir, in the Arabic text, words it more widely. He writes: We made what they are in look good to them, and We extended them in their error, so they wander lost in their misguidance. His object is not only their deeds but ma hum fihi, the whole condition they are in, and he adds a second act, madadna, the extending, which lets them go on in it. The abridged English Ibn Kathir carries the same lines, and the article on 27:6 has already used them.",
            "bn": "আরবি পাঠে ইবন কাসীর কথাটা আরও বিস্তৃত করে বলেন। তিনি লেখেন: তারা যে অবস্থায় আছে, তা আমি তাদের চোখে সুন্দর করে দিয়েছি, আর তাদের বিভ্রান্তিতে তাদের ঢিল দিয়েছি, ফলে তারা নিজেদের গোমরাহির মধ্যে দিশাহারা হয়ে ঘুরছে। তাঁর কথায় সাজানোর বিষয় শুধু আমল নয়, 'মা হুম ফীহি', তারা যে পুরো অবস্থার মধ্যে আছে তা। সঙ্গে তিনি আরেকটি কাজ যোগ করেন, 'মাদাদনা', ঢিল দেওয়া, যাতে তারা সেই অবস্থায় চলতেই থাকে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা আছে, আর ২৭:৬ আয়াতের লেখা তা আগেই ব্যবহার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorning That Comes as Recompense",
          "bn": "সাজানো যখন প্রতিফল"
        },
        "p": [
          {
            "en": "The verb has Allah as its subject: zayyanna, We adorned. A careful reader asks how this sits with a people being blamed for what they do. The commentators fetched here do not answer with a theory; they answer with an order of events. Ibn Kathir, in the Arabic text, writes that this was a recompense for their denying the abode of the Hereafter, and he cites 6:110. Az-Zajjaj, as al-Qurtubi relays him, frames it the same way: We made their recompense for their disbelief that We adorned for them what they are in.",
            "bn": "ক্রিয়ার কর্তা আল্লাহ: যাইয়্যান্না, আমি সাজিয়েছি। মনোযোগী পাঠক প্রশ্ন করেন, তাহলে নিজেদের কাজের জন্য একটি দলকে দোষ দেওয়া হচ্ছে কীভাবে? এখানে যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো কোনো তত্ত্ব দিয়ে জবাব দেয় না। জবাব দেয় ঘটনার ক্রম দিয়ে। আরবি পাঠে ইবন কাসীর লেখেন, এটা ছিল পরকালের ঘরকে অস্বীকার করার প্রতিফল, আর তিনি ৬:১১০ আয়াত উদ্ধৃত করেন। কুরতুবী যাজ্জাজের যে কথা উদ্ধৃত করেন, তাতেও একই কাঠামো: তাদের কুফরের প্রতিফল আমি এই করেছি যে, তারা যে অবস্থায় আছে, তা-ই তাদের চোখে সুন্দর করে দিয়েছি।"
          },
          {
            "en": "On both readings the denial comes first and the adorning comes after it, as its outcome. The verse's own wording keeps that order: it names the people by their denial before it says anything about their deeds. Neither commentator describes a compulsion that pushed anyone into denial against his will. How Allah's decree and a person's choice meet is a question some theologians have argued at length, and this article does not try to settle it. It notes only what these two say: the adorning came as a recompense for a denial that was already there.",
            "bn": "দুটি ব্যাখ্যাতেই অস্বীকার আগে, আর সাজিয়ে দেওয়া আসে তার পরে, তার পরিণাম হিসেবে। আয়াতের নিজের শব্দবিন্যাসও এই ক্রম মেনে চলে। আমলের কথা বলার আগেই সে দলটিকে চেনায় তাদের অস্বীকার দিয়ে। দুজনের কেউই এমন কোনো জোরজবরদস্তির কথা বলেন না, যা কাউকে তার ইচ্ছার বিরুদ্ধে অস্বীকারের দিকে ঠেলে দিয়েছে। আল্লাহর তাকদীর আর মানুষের ইচ্ছা কীভাবে মেলে, তা নিয়ে কিছু ধর্মতাত্ত্বিক দীর্ঘ বিতর্ক করেছেন। এ লেখা সে বিতর্ক মীমাংসার চেষ্টা করে না। শুধু এ দুজন যা বলেন তা জানায়: সাজিয়ে দেওয়া এসেছে প্রতিফল হিসেবে, আগে থেকেই থাকা অস্বীকারের বিনিময়ে।"
          },
          {
            "en": "The same verb returns later in the surah with a different subject. In 27:24 the hoopoe reports of the queen and her people: wa-zayyana lahumu ash-shaytanu a'malahum, and Satan made their deeds pleasing to them. That verse has its own article. None of the commentaries fetched for 27:4 sets the two verses side by side or explains how the two subjects relate, so this article only notes the echo and leaves it there.",
            "bn": "একই ক্রিয়া সূরার পরের দিকে আবার আসে, তবে ভিন্ন কর্তা নিয়ে। ২৭:২৪ আয়াতে হুদহুদ রানী ও তার সম্প্রদায়ের খবর দেয়: ওয়া যাইয়্যানা লাহুমুশ শাইতানু আ'মালাহুম, আর শয়তান তাদের আমলকে তাদের চোখে শোভন করে দিয়েছে। সে আয়াতের আলাদা লেখা আছে। ২৭:৪ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর দুটি আয়াতকে পাশাপাশি রাখে না, দুই কর্তার সম্পর্কও ব্যাখ্যা করে না। তাই এ লেখা শুধু প্রতিধ্বনিটার দিকে ইঙ্গিত করে থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Busy, and Lost",
          "bn": "ব্যস্ত, তবু পথহারা"
        },
        "p": [
          {
            "en": "Fa-hum ya'mahun: so they wander blindly. Al-Qurtubi gathers the early glosses of the verb. From Ibn Abbas: they waver back and forth in their foul deeds and in their misguidance. Abu l-'Aliya: they persist. Qatada: they play. Al-Hasan: they are bewildered. Each catches a different face of the same state. Wavering is motion without arrival; persisting is going on without stopping to look; playing is treating the matter as if it were not serious; bewilderment is the confusion beneath all of them. Together they describe a person who is busy, and lost.",
            "bn": "ফাহুম ইয়া'মাহূন: ফলে তারা অন্ধের মতো ঘুরে বেড়ায়। কুরতুবী ক্রিয়াটির প্রাচীন ব্যাখ্যাগুলো এক জায়গায় আনেন। ইবন আব্বাস (রাঃ) থেকে: তারা নিজেদের নোংরা আমল আর গোমরাহির মধ্যে এদিক-ওদিক দোল খায়। আবুল আলিয়া: তারা লেগেই থাকে। কাতাদা: তারা খেলা করে। আল-হাসান: তারা দিশাহারা। প্রত্যেকে একই অবস্থার আলাদা একটি দিক ধরেন। দোল খাওয়া মানে চলা আছে, পৌঁছানো নেই। লেগে থাকা মানে থেমে না দেখে চলতেই থাকা। খেলা মানে বিষয়টাকে গুরুতর না ভাবা। আর দিশাহারা হওয়া হলো এ সবের নিচে চাপা বিভ্রান্তি। মিলিয়ে দেখলে ছবিটা দাঁড়ায় এমন এক মানুষের, যে ব্যস্ত, অথচ পথহারা।"
          },
          {
            "en": "Al-Qurtubi then cites a line of rajaz by Ru'ba to show the word in use. It pictures a far desert whose edges open onto another such desert, and it closes on bil-ha'irina l-'umahi, among the bewildered who wander blind (our rendering). The image fits the verse: a waste with no landmark, where every direction looks like every other. The same verb closes 2:15, 6:110 and 7:186, each time of people left in their transgression.",
            "bn": "এরপর কুরতুবী শব্দটির ব্যবহার দেখাতে কবি রু'বার রাজায ছন্দের একটি পঙক্তি উদ্ধৃত করেন। তাতে আছে দূরের এক মরুভূমির ছবি, যার কিনারা গিয়ে মিশেছে আরেক মরুভূমিতে। পঙক্তিটা শেষ হয় 'বিল-হাইরীনাল উমাহ' শব্দে, অর্থাৎ অন্ধের মতো ঘুরে বেড়ানো দিশাহারাদের মাঝে (আমাদের অনুবাদ)। ছবিটা আয়াতের সঙ্গে মেলে। এমন বিরান প্রান্তর, যেখানে কোনো চিহ্ন নেই, সব দিক একই রকম দেখায়। একই ক্রিয়া দিয়ে শেষ হয়েছে ২:১৫, ৬:১১০ ও ৭:১৮৬ আয়াত, প্রতিবারই তাদের কথায়, যাদের নিজেদের অবাধ্যতার মধ্যে ছেড়ে রাখা হয়েছে।"
          },
          {
            "en": "At-Tabari ties the verb back to the adorning. They go back and forth, bewildered, he writes, in the misguidance of their ugly deeds which We made fair to them, yahsabuna annahum yuhsinun, thinking that they are doing well. Al-Baghawi and al-Muyassar give the same picture briefly: they waver in their deeds, bewildered. At-Tabari's last clause is the sharpest. The wandering of this verse is not that of someone who knows he is lost and is looking for the road. It is the confident walk of someone who believes he is already on it.",
            "bn": "তাবারী ক্রিয়াটিকে আবার সাজিয়ে দেওয়ার সঙ্গে জুড়ে দেন। তিনি লেখেন, যে কুৎসিত আমল আমি তাদের চোখে সুন্দর করেছি, তার গোমরাহির মধ্যেই তারা দিশাহারা হয়ে আসা-যাওয়া করে, ইয়াহসাবূনা আন্নাহুম ইউহসিনূন, ভাবে যে তারা ভালো কাজই করছে। বাগাভী আর মুয়াসসার সংক্ষেপে একই ছবি দেন: তারা আমলের মধ্যে দিশাহারা হয়ে দোল খায়। তাবারীর শেষ বাক্যাংশটাই সবচেয়ে ধারালো। এ আয়াতের ঘুরে বেড়ানো সেই মানুষের নয়, যে জানে সে পথ হারিয়েছে আর রাস্তা খুঁজছে। এ হলো তার আত্মবিশ্বাসী হাঁটা, যে ভাবে সে ঠিক রাস্তাতেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Realities Turn Over",
          "bn": "যখন সত্য-মিথ্যা উল্টে যায়"
        },
        "p": [
          {
            "en": "As-Sa'di gives the verse its deepest diagnosis in a single sentence. They are bewildered and wavering, he writes, preferring Allah's displeasure to His pleasure: qad inqalabat 'alayhim al-haqa'iq, the realities have been turned over on them, so they saw falsehood as truth and truth as falsehood. The phrase works in both directions at once. It is not only that the wrong looks right to them. The right, when it is set before them, now looks wrong, so the call that could bring them back is received as though it were the error.",
            "bn": "সা'দী একটিমাত্র বাক্যে আয়াতের গভীরতম রোগটা ধরিয়ে দেন। তিনি লেখেন, তারা দিশাহারা, দোদুল্যমান, আল্লাহর সন্তুষ্টির চেয়ে তাঁর অসন্তুষ্টিকেই বেছে নেয়: কাদ ইনকালাবাত আলাইহিমুল হাকাইক, তাদের সামনে বাস্তবতাগুলো উল্টে গেছে, ফলে তারা বাতিলকে হক আর হককে বাতিল দেখেছে। কথাটা একসঙ্গে দুই দিকে কাজ করে। শুধু যে ভুল তাদের কাছে ঠিক মনে হয়, তা নয়। ঠিকটাও যখন তাদের সামনে রাখা হয়, তখন তা ভুল মনে হয়। ফলে যে ডাক তাদের ফিরিয়ে আনতে পারত, সেটাকেই তারা গ্রহণ করে ভুল বলে।"
          },
          {
            "en": "Read beside the verse's fa, so, as-Sa'di's sentence shows the chain. Once the measure is reversed, every step taken by it leads further from where it promises to lead. His other phrase, preferring Allah's displeasure to His pleasure, describes the wandering from its moral side. It is not pictured as innocent confusion. It is a preference, and the bewilderment travels with it. On his reading, the people of the verse are not merely mistaken about which is which; their preference is part of the picture.",
            "bn": "আয়াতের 'ফা', অর্থাৎ 'ফলে' শব্দটির পাশে রেখে পড়লে সা'দীর বাক্যে পুরো শিকলটা দেখা যায়। মাপকাঠি একবার উল্টে গেলে সেই মাপে নেওয়া প্রতিটি পদক্ষেপ মানুষকে গন্তব্য থেকে আরও দূরে নিয়ে যায়। তাঁর অন্য কথাটা, আল্লাহর সন্তুষ্টির চেয়ে অসন্তুষ্টিকে বেছে নেওয়া, এই ঘোরাঘুরির নৈতিক দিকটা দেখায়। একে নিরীহ বিভ্রান্তি হিসেবে আঁকা হয়নি। এটা একটা পছন্দ, আর দিশাহারা অবস্থা চলে তার সঙ্গে সঙ্গে। তাঁর ব্যাখ্যায় আয়াতের লোকেরা কোনটা কী, শুধু তা নিয়েই ভুল করছে না। তাদের পছন্দটাও এই ছবির অংশ।"
          },
          {
            "en": "For a reader the lesson is unsettling and useful. The feeling that a deed is right is not, on its own, evidence that it is right; the people of this verse had that feeling in full. The safeguard the surah sets beside them is a measure that stands outside a person's own taste: the clear Book of 27:1, and the certainty about the Hereafter named in 27:3. When taste and that measure disagree, a reader who meets Allah's word with the thought that it does not feel right to him has a reason to stop and look again.",
            "bn": "পাঠকের জন্য শিক্ষাটা অস্বস্তিকর, তবে কাজের। কোনো কাজ ঠিক মনে হচ্ছে, শুধু এ অনুভূতিটুকু তা ঠিক হওয়ার প্রমাণ নয়। এ আয়াতের লোকদের মধ্যে সে অনুভূতি পুরোমাত্রায় ছিল। সূরাটি তাদের পাশে যে রক্ষাকবচ রাখে, তা নিজের রুচির বাইরে দাঁড়ানো এক মাপকাঠি: ২৭:১ আয়াতের সুস্পষ্ট কিতাব, আর ২৭:৩ আয়াতে বলা আখিরাতের দৃঢ় বিশ্বাস। রুচি আর সেই মাপকাঠির মধ্যে অমিল দেখা দিলে, যে পাঠক আল্লাহর বাণীর সামনে মনে মনে বলে 'কিন্তু আমার তো ঠিক লাগছে না', তার থেমে আরেকবার দেখার কারণ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pointing the Verse Inward",
          "bn": "আয়াতকে নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those who do not believe in the Hereafter, as the text describes them, and it licenses nothing against any living person or community. No reader may point at a neighbour, a rival or a group and declare whose deeds have been made fair-seeming to them; that knowledge is Allah's, and the verse does not hand it to anyone. The commentaries fetched for this verse attach no hadith to it, so none is brought in here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তাদের বর্ণনা দেয়, যারা আখিরাতে বিশ্বাস করে না, ঠিক যেভাবে পাঠ তাদের বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো দলের দিকে আঙুল তুলে কেউ ঘোষণা করতে পারে না যে কার আমল তার চোখে সাজিয়ে দেওয়া হয়েছে। সে জ্ঞান আল্লাহর, আর আয়াতটি তা কারও হাতে তুলে দেয় না। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এখানেও কোনো হাদীস আনা হয়নি।"
          },
          {
            "en": "The right use of 27:4 runs inward. A reader can ask, honestly, where in his own life something wrong has become comfortable and easy, where he keeps going without stopping to look, and where a reminder from the Book has felt mistaken only because it disturbed something he liked. The verse begins with what lies underneath all of this: not believing in the Hereafter. Keeping the Hereafter in view, as the believers of 27:3 do, is the plainest way to keep the measure the right way up.",
            "bn": "২৭:৪ আয়াতের সঠিক ব্যবহার নিজের দিকে ফেরে। পাঠক সৎভাবে নিজেকে জিজ্ঞেস করতে পারেন: আমার জীবনে কোন ভুলটা আরামদায়ক আর সহজ হয়ে গেছে? কোথায় আমি থেমে না দেখে চলতেই থাকি? আর কিতাবের কোন উপদেশ আমার কাছে ভুল মনে হয়েছে শুধু এ জন্য যে, তা আমার পছন্দের কিছুতে টান দিয়েছে? এ সবের নিচে যা আছে, আয়াতটি তা দিয়েই শুরু হয়: আখিরাতে বিশ্বাস না করা। ২৭:৩ আয়াতের মু'মিনদের মতো আখিরাতকে চোখের সামনে রাখাই মাপকাঠিকে সোজা রাখার সবচেয়ে সরল উপায়।"
          }
        ]
      }
    ]
  },
  "27:6": {
    "sections": [
      {
        "h": {
          "en": "After the Two Companies",
          "bn": "দুই দলের কথার পরে"
        },
        "p": [
          {
            "en": "Surah an-Naml opens with the letters Ta Sin and a claim about itself: these are the verses of the Qur'an and of a clear Book, guidance and good tidings for the believers. Verse 27:3 describes those believers, who establish the prayer, give zakah and are certain of the Hereafter. Verses 27:4 and 27:5 then describe the opposite company, those who do not believe in the Hereafter. Verse 27:6 closes this opening passage, and it does so by turning away from both groups to speak to one person.",
            "bn": "সূরা নামল শুরু হয় তা-সীন বর্ণ দিয়ে, আর নিজের সম্পর্কে একটি দাবি দিয়ে: এগুলো কুরআনের আয়াত, এক সুস্পষ্ট কিতাবের আয়াত, মুমিনদের জন্য হিদায়াত ও সুসংবাদ। ২৭:৩ আয়াত সেই মুমিনদের পরিচয় দেয়। তারা নামায কায়েম করে, যাকাত দেয়, আর আখিরাতের ব্যাপারে নিশ্চিত থাকে। ২৭:৪ ও ২৭:৫ আয়াত বলে উল্টো দলের কথা, যারা আখিরাতে ঈমান আনে না। সূচনার এ অংশ শেষ হয় ২৭:৬ আয়াতে এসে। আর শেষটা হয় দুই দলের কোনোটির দিকে নয়, একজন মানুষের দিকে মুখ ফিরিয়ে।"
          },
          {
            "en": "Wa-innaka la-tulaqqa al-Qur'ana min ladun hakimin 'alim: and indeed you are given the Qur'an from the presence of Him who is Wise and Knowing. The verse is seven Arabic words long. Ibn Kathir and at-Tabari name the addressee with the words O Muhammad, and al-Muyassar with the words O Messenger. The sentence is built for emphasis, with inna at its head and the lam of emphasis on the verb, so that it reaches the Prophet ﷺ as a settled assurance rather than as a piece of news.",
            "bn": "ওয়া ইন্নাকা লাতুলাক্কাল কুরআনা মিল লাদুন হাকীমিন আলীম: আর নিশ্চয় তোমাকে কুরআন দেওয়া হচ্ছে এক প্রজ্ঞাময়, সর্বজ্ঞের কাছ থেকে। আরবিতে আয়াতটি মাত্র সাতটি শব্দের। কাকে বলা হচ্ছে, ইবন কাসীর ও তাবারী তা বলে দেন 'হে মুহাম্মাদ' লিখে, আর মুয়াসসার লেখে 'হে রাসূল'। বাক্যের গাঁথুনিটাই জোর দেওয়ার। শুরুতে ইন্না, আর ক্রিয়ার গায়ে জোরের লাম। ফলে কথাটা নবী ﷺ-এর কাছে পৌঁছায় নিছক খবর হয়ে নয়, পাকা আশ্বাস হয়ে।"
          },
          {
            "en": "Placed here, the verse gives the surah's opening claim its source. The first verse said what the Book is; this verse says where it comes from and how it reaches the Messenger. Between those two statements stand the believers who accept the Book and the deniers who wander from it. Read in that order, the passage moves from the Book, to its two audiences, to the Messenger who carries it, and then to the Giver behind him. The stories begin straight after.",
            "bn": "এখানে বসে আয়াতটি সূরার প্রথম দাবির উৎস জানিয়ে দেয়। প্রথম আয়াত বলেছিল কিতাবটি কী। এ আয়াত বলে, তা আসছে কোথা থেকে, আর রাসূলের কাছে পৌঁছাচ্ছে কীভাবে। এ দুই কথার মাঝখানে দাঁড়িয়ে আছে দুই দল: যে মুমিনরা কিতাব গ্রহণ করে, আর যে অস্বীকারকারীরা তা থেকে সরে গিয়ে দিশাহারা ঘোরে। এ ক্রমে পড়লে অংশটি এগোয় কিতাব থেকে তার দুই শ্রোতার দিকে, তারপর বাহকের দিকে, আর শেষে বাহকের পেছনে যিনি দাতা, তাঁর দিকে। ঠিক এর পরেই কাহিনিগুলোর শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Made to Look Fair",
          "bn": "যা চোখে সুন্দর করে দেখানো হলো"
        },
        "p": [
          {
            "en": "The abridged English Ibn Kathir, which treats 27:1 to 27:6 together, explains those who do not believe in the Hereafter as people who deny it and think it will never happen. On We have made their deeds fair-seeming to them, he writes that what they do is made to seem good to them and they are left to continue in their misguidance, lost and confused. He calls this the recompense for their disbelief, and cites 6:110 on hearts and eyes turned away because they refused to believe the first time.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৭:১ থেকে ২৭:৬ পর্যন্ত এক অংশ ধরে আলোচনা করে। সেখানে যারা আখিরাতে ঈমান আনে না, তাদের পরিচয়: তারা আখিরাত অস্বীকার করে, ভাবে তা কখনো ঘটবে না। 'তাদের আমল তাদের চোখে সুন্দর করে দিয়েছি' অংশের ব্যাখ্যায় তিনি বলেন, তারা যা করে তা তাদের কাছে ভালো মনে হয়, আর তাদের ছেড়ে দেওয়া হয় নিজেদের গোমরাহিতে, ফলে তারা দিশাহারা ঘোরে। তাঁর মতে এটা আখিরাত অস্বীকারের প্রতিফল। প্রমাণে তিনি আনেন ৬:১১০ আয়াত: প্রথমবার ঈমান আনতে অস্বীকার করায় তাদের অন্তর ও দৃষ্টি ঘুরিয়ে দেওয়া হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, which takes 27:4 to 27:6 together, records two readings of the same clause. On the first, their bad deeds are made to look adorned, so they feel pleased with them and stay sunk in wrong. Some commentators, it reports, took their deeds to mean good deeds: Allah set good deeds before them with all their attraction, and they paid no attention. Ma'arif prefers the first, because the Qur'an mostly uses adornment for bad actions, as in 3:14 and 2:212, and rarely for good, as in 49:7.",
            "bn": "মাআরিফুল কুরআন ২৭:৪ থেকে ২৭:৬ একসঙ্গে আলোচনা করে, আর একই বাক্যের দুটি ব্যাখ্যা উল্লেখ করে। প্রথম ব্যাখ্যায় তাদের মন্দ আমলকেই তাদের চোখে সুশোভিত করা হয়েছে, তাই তারা তাতে খুশি থাকে আর অন্যায়ে ডুবে থাকে। কিছু মুফাসসির, মাআরিফ জানায়, 'তাদের আমল' বলতে বুঝেছেন নেক আমল। আল্লাহ নেক আমল তার সব আকর্ষণসহ তাদের সামনে রেখেছিলেন, কিন্তু তারা ফিরেও তাকায়নি। মাআরিফ প্রথম ব্যাখ্যাকে বেশি সংগত মনে করে। কারণ কুরআন সৌন্দর্যায়নের কথা বেশির ভাগ বলে মন্দ কাজের বেলায়, যেমন ৩:১৪ ও ২:২১২ আয়াতে। ভালো কাজের বেলায় বলে কদাচিৎ, যেমন ৪৯:৭ আয়াতে।"
          },
          {
            "en": "Set beside 27:6, the passage shows two ways of standing before the same Book: wandering inside one's own adorned deeds, or receiving guidance from Him who knows. These verses describe what the text describes, a people who deny the Hereafter. They license nothing against any living person or community, and they give no reader the right to declare whose deeds have been made fair-seeming to him. The fitting use of 27:4 is as a question each reader puts to himself first.",
            "bn": "২৭:৬ আয়াতের পাশে রাখলে অংশটি একই কিতাবের সামনে দাঁড়ানোর দুটি রূপ দেখায়। একটি হলো নিজের সাজানো আমলের ভেতরে দিশাহারা ঘোরা, অন্যটি সর্বজ্ঞের কাছ থেকে হিদায়াত গ্রহণ করা। আয়াতগুলো কেবল সেটুকুই বর্ণনা করে, যা পাঠ বলে: আখিরাত অস্বীকারকারী এক দলের কথা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। কার আমল তার চোখে সুন্দর করে দেওয়া হয়েছে, সে রায় দেওয়ার অধিকারও কোনো পাঠককে দেয় না। ২৭:৪ আয়াতের সঠিক ব্যবহার হলো, প্রত্যেক পাঠক আগে নিজেকে প্রশ্নটা করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Tulaqqa, Given and Taken",
          "bn": "তুলাক্কা: দেওয়া আর নেওয়া"
        },
        "p": [
          {
            "en": "The key word is tulaqqa, a passive verb: you are made to receive. The verb does not name the Giver; He appears only at the end of the verse, as Wise and Knowing. Al-Baghawi glosses it with two passives of his own, tu'ta al-Qur'ana wa tulaqqan: you are given the Qur'an and you are taught it. Al-Muyassar turns it active, la-tatalaqqa al-Qur'ana min 'indillah: you receive the Qur'an from Allah. Each wording keeps the Prophet ﷺ on the receiving side of the exchange.",
            "bn": "মূল শব্দ তুলাক্কা, কর্মবাচ্য ক্রিয়া: তোমাকে গ্রহণ করানো হচ্ছে। দাতার নাম ক্রিয়ার ভেতরে নেই। তিনি আসেন আয়াতের একেবারে শেষে, প্রজ্ঞাময় ও সর্বজ্ঞ পরিচয়ে। বাগাভী এর ব্যাখ্যা দেন নিজের দুটি কর্মবাচ্য ক্রিয়া দিয়ে, তু'তাল কুরআনা ওয়া তুলাক্কান: তোমাকে কুরআন দেওয়া হচ্ছে, আর তোমাকে তা শেখানো হচ্ছে। মুয়াসসার একে কর্তৃবাচ্যে আনে, লাতাতালাক্কাল কুরআনা মিন ইন্দিল্লাহ: তুমি আল্লাহর কাছ থেকে কুরআন গ্রহণ করছ। যে শব্দেই বলা হোক, নবী ﷺ থাকেন গ্রহণকারীর জায়গায়।"
          },
          {
            "en": "Ibn Kathir brings a gloss from Qatadah: la-tulaqqa means la-ta'khudh, you take. The abridged English renders Qatadah's word as are receiving. At-Tabari reads the verb as an act of keeping: you memorise the Qur'an and learn it, la-tahfazu al-Qur'ana wa ta'lamuh. Taking points to the moment the revelation arrives. Memorising and learning point to what the Prophet ﷺ does with it afterwards, holding it in his memory and knowing its meaning. The two glosses do not compete, but they put the weight in different places.",
            "bn": "ইবন কাসীর কাতাদা থেকে একটি ব্যাখ্যা আনেন: লাতুলাক্কা মানে লাতা'খুয, তুমি নিচ্ছ। সংক্ষিপ্ত ইংরেজি সংস্করণ কাতাদার শব্দটির অনুবাদ করেছে 'গ্রহণ করছ'। তাবারী ক্রিয়াটিকে পড়েন ধরে রাখার কাজ হিসেবে: তুমি কুরআন মুখস্থ করছ আর শিখছ, লাতাহফাযুল কুরআনা ওয়া তা'লামুহ। নেওয়ার কথা ইঙ্গিত করে ওহি আসার মুহূর্তের দিকে। মুখস্থ করা আর শেখা ইঙ্গিত করে তার পরের কাজের দিকে, নবী ﷺ যখন তা স্মৃতিতে ধরে রাখেন আর এর অর্থ জানেন। দুই ব্যাখ্যায় বিরোধ নেই, তবে জোর পড়েছে দুই জায়গায়।"
          },
          {
            "en": "As-Sa'di uses a pair of verbs close in sound, tatalaqqafuhu wa tatalaqqanuhu: you take it up and you are taught it. He makes the Qur'an the subject of his sentence: this Qur'an that is sent down upon you, which you take up and are taught, comes down from Him who is Wise and Knowing. Gathered together, the commentators' glosses describe the whole of receiving: being given, taking hold, being taught, and keeping by memory. None of them makes the Prophet ﷺ the source of what he carries.",
            "bn": "সা'দী কাছাকাছি উচ্চারণের দুটি ক্রিয়া পাশাপাশি রাখেন, তাতালাক্কাফুহু ওয়া তাতালাক্কানুহু: তুমি তা তুলে নিচ্ছ, আর তোমাকে তা শেখানো হচ্ছে। তাঁর বাক্যে কর্তা কুরআন নিজেই। তোমার ওপর যে কুরআন নাযিল হচ্ছে, যা তুমি তুলে নিচ্ছ আর শিখছ, তা নামছে প্রজ্ঞাময়, সর্বজ্ঞের কাছ থেকে। মুফাসসিরদের ব্যাখ্যাগুলো একসঙ্গে রাখলে গ্রহণের পুরো ছবিটা পাওয়া যায়: দেওয়া হওয়া, হাতে নেওয়া, শেখানো হওয়া, আর স্মৃতিতে ধরে রাখা। তাঁদের কেউই নবী ﷺ-কে তাঁর বহন করা বাণীর উৎস বানান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Cast Down, Then Caught",
          "bn": "নামিয়ে দেওয়া, তারপর ধরে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the most complete picture of the exchange in one line: yulqa 'alayka fa-talaqqahu wa ta'allamuhu wa ta'khudhuh. It is cast upon you, and you receive it, learn it and take it. His gloss has two movements. Something is cast onto the Messenger, and then the Messenger receives it, as a hand meets what is thrown to it. The verb tulaqqa holds both at once: the act of the One who sends, and the readiness of the one who is sent the word.",
            "bn": "কুরতুবী এক লাইনেই এ আদান-প্রদানের সবচেয়ে পূর্ণ ছবি দেন: ইউলকা আলাইকা ফাতালাক্কাহু ওয়া তাআল্লামুহু ওয়া তা'খুযুহ। তা তোমার ওপর অর্পণ করা হয়, আর তুমি তা গ্রহণ করো, শেখো, ধরে নাও। তাঁর ব্যাখ্যায় দুটি ধাপ। কিছু একটা রাসূলের ওপর অর্পণ করা হয়। তারপর রাসূল তা গ্রহণ করেন, যেমন ছুড়ে দেওয়া জিনিস হাত বাড়িয়ে ধরা হয়। তুলাক্কা ক্রিয়াটি দুটোকেই একসঙ্গে ধারণ করে: যিনি পাঠান তাঁর কাজ, আর যাঁর কাছে বাণী পাঠানো হয় তাঁর প্রস্তুতি।"
          },
          {
            "en": "The same verb of receiving meets the reader early in the Qur'an. In 2:37, fa-talaqqa Adamu min rabbihi kalimatin: then Adam received from his Lord some words, and He accepted his repentance. There, too, words pass from the Lord to a servant who takes them. The parallel is noted only for the shared verb. In 27:6 what is received is the whole Qur'an, and the one receiving it is the Messenger who will carry it to the two companies the surah has just described.",
            "bn": "গ্রহণের এই একই ক্রিয়ার সঙ্গে পাঠকের দেখা হয় কুরআনের শুরুর দিকেই। ২:৩৭ আয়াতে আছে ফাতালাক্কা আদামু মির রাব্বিহী কালিমাত: তারপর আদম (আঃ) তাঁর রবের কাছ থেকে কিছু বাণী পেলেন, আর আল্লাহ তাঁর তওবা কবুল করলেন। সেখানেও বাণী যায় রবের কাছ থেকে এক বান্দার কাছে, যিনি তা গ্রহণ করেন। মিলটা এখানে উল্লেখ করা হলো শুধু ক্রিয়ার মিলের জন্য। ২৭:৬ আয়াতে যা গ্রহণ করা হচ্ছে তা পুরো কুরআন। আর গ্রহণ করছেন সেই রাসূল, যিনি তা পৌঁছে দেবেন সূরার এইমাত্র বর্ণিত দুই দলের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Grasped Like a Bell Ringing",
          "bn": "ঘণ্টাধ্বনির মতো, তবু আত্মস্থ"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it. A general narration in Sahih al-Bukhari (hadith 2), not tied to 27:6, shows what receiving was like. 'Aisha reports that al-Harith ibn Hisham asked the Messenger of Allah ﷺ how the revelation came to him, and he replied: \"Sometimes it is (revealed) like the ringing of a bell, this form of Inspiration is the hardest of all and then this state passes off after I have grasped what is inspired. Sometimes the Angel comes in the form of a man and talks to me and I grasp whatever he says.\"",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। সহীহ বুখারীর একটি সাধারণ বর্ণনা (হাদীস ২), যা ২৭:৬ আয়াতের সঙ্গে যুক্ত নয়, দেখায় ওহি গ্রহণের অভিজ্ঞতা কেমন ছিল। আয়েশা (রাঃ) বর্ণনা করেন, হারিস ইবন হিশাম (রাঃ) রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করলেন, আপনার কাছে ওহি কীভাবে আসে? তিনি বললেন: \"কখনো তা আমার কাছে আসে ঘণ্টার ঝনঝন শব্দের মতো, আর এটাই আমার জন্য সবচেয়ে কঠিন। তারপর তা আমার কাছ থেকে সরে যায়, আর তিনি যা বলেছেন তা আমি আত্মস্থ করে ফেলেছি। আবার কখনো ফেরেশতা মানুষের রূপে আমার সামনে আসেন, আমার সঙ্গে কথা বলেন, আর তিনি যা বলেন আমি তা আত্মস্থ করি।\""
          },
          {
            "en": "'Aisha adds in the same report that she saw the revelation come down on him on a bitterly cold day, and when it left him his forehead was running with sweat. The verb in his reply, wa'aytu, I have taken it in, sits well beside the commentators' glosses on tulaqqa. Receiving cost him effort: he calls one form of it the hardest on him, and each ends with the words held in full. The narration describes revelation in general, and no commentator fetched here connects it to 27:6.",
            "bn": "একই বর্ণনায় আয়েশা (রাঃ) যোগ করেন, তিনি দেখেছেন প্রচণ্ড শীতের দিনে তাঁর ওপর ওহি নাযিল হচ্ছে, আর ওহি শেষ হলে তাঁর কপাল বেয়ে ঘাম ঝরছে। তাঁর উত্তরে যে ক্রিয়া আছে, ওয়াআইতু, আমি আত্মস্থ করেছি, তা তুলাক্কা শব্দের ব্যাখ্যায় মুফাসসিরদের কথার সঙ্গে ভালোভাবে মেলে। গ্রহণ করতে তাঁকে কষ্ট সইতে হতো। এক রূপকে তিনি নিজেই বলেছেন সবচেয়ে কঠিন, আর প্রতিটি রূপ শেষ হতো বাণী পুরোপুরি ধরে রাখার মধ্য দিয়ে। বর্ণনাটি ওহির সাধারণ বিবরণ। এখানে আনা কোনো মুফাসসির একে ২৭:৬ আয়াতের সঙ্গে যুক্ত করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Min Ladun, From His Presence",
          "bn": "মিল লাদুন: তাঁর কাছ থেকে"
        },
        "p": [
          {
            "en": "The Qur'an is received min ladun, from the presence of the Giver. Al-Qurtubi gives the word's grammar: ladun has the meaning of 'inda, with, except that it is indeclinable and does not take case endings, because it is not a fully flexible noun. He adds that it has several dialect forms, which he says he set out under surah al-Kahf. Those forms are not in the text fetched for this verse, so they are not repeated here. What matters for 27:6 is the plain sense he gives first: from with Him.",
            "bn": "কুরআন গ্রহণ করা হচ্ছে মিল লাদুন, দাতার একান্ত কাছ থেকে। কুরতুবী শব্দটির ব্যাকরণ জানান। লাদুন অর্থে ইন্দা, অর্থাৎ কাছে। পার্থক্য এটুকু যে, শব্দটি অপরিবর্তনীয়, বিভক্তির চিহ্ন নেয় না, কারণ এটি পুরোপুরি নমনীয় বিশেষ্য নয়। তিনি আরও বলেন, এর কয়েকটি আঞ্চলিক রূপ আছে, যা তিনি সূরা কাহফের আলোচনায় উল্লেখ করেছেন। সে রূপগুলো এ আয়াতের জন্য আনা পাঠে নেই, তাই এখানে সেগুলো আনা হলো না। ২৭:৬ আয়াতের জন্য জরুরি হলো তাঁর দেওয়া প্রথম সরল অর্থটি: তাঁর কাছ থেকে।"
          },
          {
            "en": "The other commentators agree on that sense. Ibn Kathir and at-Tabari both gloss it as min 'indi, from with, before naming the attributes. Al-Muyassar supplies the name the verse leaves out: from Allah, the Wise in His creation and His management. Al-Baghawi adds one word that names the channel: wahyan min 'indillah, as revelation from Allah, the Wise, the Knowing. The verse itself names no one. It identifies the Giver only by what He is, wise and knowing, and lets the reader draw the conclusion.",
            "bn": "বাকি মুফাসসিররাও এ অর্থে একমত। ইবন কাসীর ও তাবারী দুজনেই গুণ দুটি বলার আগে এর ব্যাখ্যা দেন মিন ইন্দি, কাছ থেকে। আয়াত যে নাম উহ্য রেখেছে, মুয়াসসার তা বলে দেয়: আল্লাহর কাছ থেকে, যিনি তাঁর সৃষ্টি ও পরিচালনায় প্রজ্ঞাময়। বাগাভী একটি শব্দ যোগ করেন, যা পথটির নাম জানায়: ওয়াহইয়ান মিন ইন্দিল্লাহ, আল্লাহর পক্ষ থেকে ওহি হিসেবে, যিনি প্রজ্ঞাময়, সর্বজ্ঞ। আয়াত নিজে কারও নাম নেয় না। দাতাকে চেনায় কেবল তাঁর গুণ দিয়ে, প্রজ্ঞাময় ও সর্বজ্ঞ, আর সিদ্ধান্তটা পাঠকের হাতে ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wise in Command, Knowing in Full",
          "bn": "হুকুমে প্রজ্ঞা, জ্ঞানে পূর্ণতা"
        },
        "p": [
          {
            "en": "The two names that close the verse each carry readings that differ. For hakim, Ibn Kathir looks to the law: wise in His commands and prohibitions. At-Tabari looks to creation: wise in the managing of His creation, bi-tadbiri khalqihi, and al-Muyassar likewise writes wise in His creation and His management. As-Sa'di defines the wisdom itself: He puts things in their places and sets them in their proper stations. The readings differ in scope, the revealed command or the ordering of the world, and each stands in its author's own text.",
            "bn": "আয়াতের শেষের দুটি নামের প্রতিটিরই একাধিক ব্যাখ্যা আছে। হাকীম শব্দে ইবন কাসীর তাকান শরীয়তের দিকে: তিনি তাঁর আদেশ ও নিষেধে প্রজ্ঞাময়। তাবারী তাকান সৃষ্টির দিকে: সৃষ্টির পরিচালনায় প্রজ্ঞাময়, বিতাদবীরি খালকিহী। মুয়াসসারও লেখে, তিনি তাঁর সৃষ্টি ও পরিচালনায় প্রজ্ঞাময়। সা'দী প্রজ্ঞারই সংজ্ঞা দেন: তিনি প্রতিটি জিনিস তার জায়গায় রাখেন, প্রতিটিকে তার যথাযোগ্য স্থানে বসান। ব্যাখ্যাগুলোর পরিধি আলাদা। কারও নজর নাযিল করা হুকুমে, কারও জগতের বিন্যাসে। প্রতিটিই আছে তার লেখকের নিজের পাঠে।"
          },
          {
            "en": "For 'alim, Ibn Kathir writes knowing all matters, the great of them and the slight. At-Tabari spells out what the knowledge covers: the news of His creation and what is good for them, what presently exists in their affairs, what has passed of their history, and what is newly happening. As-Sa'di stresses depth: knowing the secrets of matters and their inner sides just as He knows their outward sides. Al-Muyassar puts it in the Qur'an's own phrasing: He who has encompassed everything in knowledge.",
            "bn": "আলীম শব্দে ইবন কাসীর লেখেন, তিনি সব বিষয় জানেন, বড়টাও, তুচ্ছটাও। তাবারী খুলে বলেন জ্ঞানটা কী কী জুড়ে আছে: তাঁর সৃষ্টির খবর আর তাদের কল্যাণ, তাদের বিষয়ে এখন যা আছে, তাদের অতীতের যা ঘটে গেছে, আর নতুন করে যা ঘটছে। সা'দী জোর দেন গভীরতায়: বিষয়ের প্রকাশ্য দিক যেমন জানেন, তেমনি জানেন তার রহস্য আর ভেতরের দিক। মুয়াসসার কথাটা বলে কুরআনেরই ভাষায়: তিনি সেই সত্তা, যিনি জ্ঞানে সবকিছু পরিবেষ্টন করে আছেন।"
          },
          {
            "en": "Two commentators draw a conclusion from the pair. Ibn Kathir reasons that His report is therefore pure truth and His ruling complete justice, and cites 6:115: the word of your Lord has been fulfilled in truth and in justice. As-Sa'di reasons that if the Qur'an comes from Him who is Wise and Knowing, it is known to be wholly wisdom and benefit for His servants, and he asks who could know better what serves them. Ibn Kathir's inference rests on truth and justice; as-Sa'di's rests on benefit.",
            "bn": "দুজন মুফাসসির এ জোড়া নাম থেকে সিদ্ধান্ত টানেন। ইবন কাসীরের যুক্তি: তাই তাঁর দেওয়া খবর খাঁটি সত্য, আর তাঁর হুকুম পূর্ণ ইনসাফ। প্রমাণে তিনি আনেন ৬:১১৫ আয়াত: সত্য ও ইনসাফে তোমার রবের বাণী পূর্ণ হয়েছে। সা'দীর যুক্তি: কুরআন যদি প্রজ্ঞাময়, সর্বজ্ঞের কাছ থেকে আসে, তবে জানা কথা যে এর পুরোটাই প্রজ্ঞা আর বান্দাদের কল্যাণ। তারপর তিনি প্রশ্ন রাখেন, তাদের জন্য কী ভালো, তা এর চেয়ে ভালো কে জানতে পারে? ইবন কাসীরের সিদ্ধান্ত দাঁড়িয়ে আছে সত্য ও ইনসাফের ওপর, সা'দীর সিদ্ধান্ত কল্যাণের ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Laid for the Stories",
          "bn": "কাহিনির জন্য জমি প্রস্তুত"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the verse's work in the surah: hadhihi al-ayatu bisatun wa tamhid. This verse is a ground spread out and a preparation for the stories He means to relate, and for what they hold of the subtleties of His wisdom and the fine points of His knowledge. The next verse opens the first of them, with Musa (AS) and the fire. The surah then turns to Dawud and Sulayman (AS) from 27:15, to Salih (AS) and Thamud from 27:45, and to Lut (AS) from 27:54.",
            "bn": "সূরায় আয়াতটির কাজ কী, কুরতুবী তা বলে দেন: হাযিহিল আয়াতু বিসাতুন ওয়া তামহীদ। এ আয়াত বিছিয়ে দেওয়া জমিন, প্রস্তুতি সেই কাহিনিগুলোর জন্য, যা তিনি এরপর শোনাতে চান। আর সেগুলোর ভেতরে তাঁর প্রজ্ঞার যে সূক্ষ্মতা আর তাঁর জ্ঞানের যে গভীর দিক আছে, তার জন্যও। পরের আয়াতেই প্রথম কাহিনির শুরু, মূসা (আঃ) আর আগুনের ঘটনা। এরপর সূরা ২৭:১৫ আয়াত থেকে দাউদ ও সুলাইমান (আঃ)-এর কথা বলে, ২৭:৪৫ আয়াত থেকে সালিহ (আঃ) ও সামূদের কথা, আর ২৭:৫৪ আয়াত থেকে লূত (আঃ)-এর কথা।"
          },
          {
            "en": "Al-Qurtubi's line ties the two names to what follows: the stories carry His wisdom and His knowledge, so the reader meets them already told whose they are. They are not a pastime set beside the guidance but part of it. The reader also stands where the verse places the Prophet ﷺ, though at a remove, receiving the Qur'an through him. What the commentators describe him doing is open to every reader in their own measure: to take it, to learn it, to keep it, and to trust its Giver.",
            "bn": "কুরতুবীর কথাটি গুণ দুটিকে পরের অংশের সঙ্গে জুড়ে দেয়। কাহিনিগুলো বহন করে তাঁর প্রজ্ঞা ও জ্ঞান। তাই পাঠক সেগুলোর কাছে পৌঁছান আগে থেকেই জেনে যে, এ কাহিনি কার। এগুলো হিদায়াতের পাশে রাখা সময় কাটানোর গল্প নয়, হিদায়াতেরই অংশ। পাঠকও দাঁড়িয়ে আছেন সেখানে, যেখানে আয়াতটি নবী ﷺ-কে দাঁড় করিয়েছে, তবে এক ধাপ দূরে। তিনি কুরআন পান নবী ﷺ-এর মাধ্যমে। মুফাসসিররা নবী ﷺ-কে যা করতে দেখান, তা প্রত্যেক পাঠকের জন্য নিজের সাধ্যমতো খোলা: নেওয়া, শেখা, ধরে রাখা, আর দাতার ওপর ভরসা করা।"
          }
        ]
      }
    ]
  },
  "27:7": {
    "sections": [
      {
        "h": {
          "en": "Lost on a Winter Road",
          "bn": "শীতের রাতে পথহারা"
        },
        "p": [
          {
            "en": "The scene opens on a journey. After years in Madyan, Mūsā (AS) set out with his family toward Egypt, and somewhere along the way the road was lost. At-Tabari and as-Sa'di place the moment on a dark, cold night; al-Baghawi says it fell in the depth of winter. As-Sa'di reads the verse's own wording as proof of their state: a man wandering off the track, he and his family gripped by a biting cold. Nothing here is grand. A family is simply lost and freezing in the dark.",
            "bn": "ঘটনাটা শুরু হয় এক সফর দিয়ে। মাদইয়ানে কয়েক বছর কাটিয়ে মূসা (আঃ) পরিবার নিয়ে মিসরের দিকে রওনা দেন, আর পথে কোথাও গিয়ে রাস্তা হারিয়ে যায়। তাবারী ও সা'দী বলেন, তখন ছিল অন্ধকার, শীতের রাত; বাগভী বলেন, সময়টা ছিল কনকনে শীতের মাঝামাঝি। সা'দী আয়াতের শব্দ থেকেই তাঁদের অবস্থা বুঝে নেন: একজন মানুষ পথ ভুলে ঘুরছেন, আর তিনি ও তাঁর পরিবার তীব্র শীতে কাঁপছেন। এখানে বড় কিছু নেই। শুধু একটি পরিবার, অন্ধকারে পথ হারিয়ে শীতে জমে যাচ্ছে।"
          },
          {
            "en": "Just before this, the verse told the Prophet ﷺ that he receives the Qur'ān from One Wise and Knowing (27:6). At-Tabari notes that the opening word here, idh, hangs on that very description, and al-Qurtubi spells out the invitation behind it: take, Muhammad, from the traces of His wisdom and knowledge this account of Mūsā. So the story arrives not as idle history but as a sample of what the Wise and Knowing chooses to disclose. It begins, deliberately, with a man at his lowest and least remarkable.",
            "bn": "এর ঠিক আগের আয়াত নবী ﷺ-কে বলেছে, তিনি কুরআন পাচ্ছেন মহাবিজ্ঞ ও সর্বজ্ঞ এক সত্তার কাছ থেকে (২৭:৬)। তাবারী বলেন, এখানে শুরুর শব্দ 'ইয' সেই গুণের সঙ্গেই জুড়ে আছে। কুরতুবী এর পেছনের আহ্বানটা খুলে বলেন: হে মুহাম্মাদ, তাঁর হিকমত ও ইলমের নিদর্শন থেকে মূসার এই কাহিনি গ্রহণ করো। তাই কাহিনিটা নিছক পুরোনো দিনের গল্প নয়। মহাবিজ্ঞ, সর্বজ্ঞ আল্লাহ যা জানাতে চান, এ তারই একটা নমুনা। আর তা ইচ্ছা করেই শুরু হয় এমন এক মানুষকে দিয়ে, যিনি তখন সবচেয়ে অসহায়, সবচেয়ে সাধারণ অবস্থায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire Far Off",
          "bn": "দূরে দেখা আগুন"
        },
        "p": [
          {
            "en": "Then comes the word that carries the whole mood: ānastu nāran, I have perceived a fire. Al-Qurtubi glosses it as seeing it from a distance, at-Tabari as either seeing or sensing it. Ibn Kathir fills in the picture: from the side of the mountain Mūsā made out a fire blazing and flaring in the dark. A cold, lost traveller does not merely register a flame on the horizon; he fastens on to it. Whatever he had been feeling a moment before, the fire turns him outward toward hope, and everything he says next is built on it.",
            "bn": "এরপর আসে সেই শব্দ, যার মধ্যে পুরো আবহটা ধরা আছে: আনাসতু নারান, আমি একটা আগুন দেখতে পেয়েছি। কুরতুবী এর অর্থ করেন দূর থেকে দেখা, তাবারী বলেন দেখা কিংবা টের পাওয়া। ইবন কাসীর ছবিটা পূর্ণ করেন: পাহাড়ের এক পাশে মূসা অন্ধকারে দাউদাউ করে জ্বলা এক আগুন দেখতে পান। শীতে কাতর, পথহারা মুসাফির দিগন্তে আগুন দেখে শুধু চোখ বুলিয়ে যায় না; মন দিয়ে আঁকড়ে ধরে। এক মুহূর্ত আগে মনে যা-ই চলুক, আগুন তাঁর মনকে আশার দিকে ঘুরিয়ে দেয়। এরপর তিনি যা যা বলেন, সবই এই আশার ওপর দাঁড়িয়ে।"
          },
          {
            "en": "A fire in an empty night promises two things at once. It is heat, and it is a sign that someone is near who might know the road. That is exactly how the commentators read what follows. Al-Muyassar paraphrases his hope as news that would point them to the way, and warmth to drive off the cold. Mūsā has not reached the fire yet; he is still looking at it from far off. Yet already his mind runs to what he can carry back to the people waiting behind him in the dark.",
            "bn": "খালি রাতে আগুন একসঙ্গে দুটি জিনিসের আশ্বাস দেয়। তা তাপ, আবার তা এই ইঙ্গিতও যে কাছেই কেউ আছে যে পথ চেনে। পরের কথাগুলো তাফসীরকারেরা ঠিক এভাবেই পড়েন। মুয়াসসার তাঁর আশাকে ব্যাখ্যা করেন এভাবে: এমন খবর যা পথ দেখাবে, আর শীত তাড়ানোর মতো তাপ। মূসা তখনো আগুনের কাছে পৌঁছাননি; তিনি তা দূর থেকেই দেখছেন। তবু এখনই তাঁর মন ছুটছে সেদিকে, অন্ধকারে পেছনে অপেক্ষারত মানুষগুলোর কাছে তিনি কী নিয়ে ফিরতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "News of the Way",
          "bn": "আগে পথের খবর"
        },
        "p": [
          {
            "en": "Notice the order of his two hopes. The first thing he names is not warmth but news: sa-ātīkum minhā bi-khabarin, I will bring you from it some news. Ibn Kathir and al-Baghawi agree on what that news is about, the way. They had lost the road, al-Baghawi says, so Mūsā tells his family to stay put while he goes to bring back word of it. The most pressing thing for a lost family is not comfort. It is direction. He reaches for that first.",
            "bn": "খেয়াল করুন, তাঁর দুটি আশা কোন ক্রমে আসে। প্রথমে তিনি তাপের কথা বলেন না, বলেন খবরের কথা: সাআতীকুম মিনহা বিখাবার, আমি সেখান থেকে তোমাদের জন্য কোনো খবর নিয়ে আসব। এই খবর যে পথের খবর, এ ব্যাপারে ইবন কাসীর ও বাগভী একমত। বাগভী বলেন, তাঁরা পথ হারিয়ে ফেলেছিলেন, তাই মূসা পরিবারকে এক জায়গায় থাকতে বলে পথের খবর আনতে যান। পথহারা পরিবারের কাছে সবচেয়ে জরুরি জিনিস আরাম নয়, দিশা। তিনি আগে সেদিকেই হাত বাড়ান।"
          },
          {
            "en": "There is a quiet confidence in how he says it. Not perhaps I will find something, but I will bring you news from it, a settled hope spoken to frightened people who needed steadying. At-Tabari supplies the implied instruction folded into the promise: stay where you are. He asks them to hold still and trust him to return. A man who is himself lost and cold still carries the weight of those depending on him, and his first move is to calm them and go looking on their behalf.",
            "bn": "কথাটা তিনি বলেন শান্ত আত্মবিশ্বাস নিয়ে। 'হয়তো কিছু পাব' নয়, বরং 'আমি সেখান থেকে তোমাদের জন্য খবর আনব'। ভয় পাওয়া মানুষগুলোর মনে জোর দরকার ছিল, আর এ কথায় আছে স্থির এক আশা। তাবারী দেখান, এই প্রতিশ্রুতির ভেতরে একটা নির্দেশও লুকিয়ে আছে: তোমরা এখানেই থাকো। তিনি তাঁদের স্থির থাকতে বলেন, আর ভরসা রাখতে বলেন যে তিনি ফিরে আসবেন। নিজে পথহারা আর শীতে কাতর হয়েও তিনি নির্ভরশীল মানুষগুলোর ভার বয়ে চলেন। তাঁর প্রথম কাজ তাঁদের শান্ত করা, তারপর তাঁদের হয়ে খুঁজতে বেরোনো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Brand for the Cold",
          "bn": "শীত তাড়ানোর মশাল"
        },
        "p": [
          {
            "en": "His second hope he calls a shihāb qabas, a burning brand. Al-Qurtubi explains both words: a shihāb is anything giving light, a star or a kindled stick, while a qabas is what you take from live embers. Al-Baghawi cites that a qabas is a piece of fire, and quotes az-Zajjāj that the Arabs called any bright white thing a shihāb. At-Tabari renders the phrase as a flame of fire he would kindle and carry. The image is homely: a lost man hoping to scoop up a glowing ember and bring it home.",
            "bn": "তাঁর দ্বিতীয় আশাকে তিনি বলেন শিহাব কাবাস, জ্বলন্ত এক মশাল। কুরতুবী দুটো শব্দই বুঝিয়ে দেন: শিহাব মানে আলো দেয় এমন যেকোনো কিছু, তারা হোক বা জ্বলন্ত কাঠি, আর কাবাস হলো জীবন্ত অঙ্গার থেকে যা তুলে নেওয়া হয়। বাগভী বলেন কাবাস মানে আগুনের টুকরো, আর যাজ্জাজ থেকে আনেন যে আরবরা যেকোনো উজ্জ্বল সাদা জিনিসকে শিহাব বলত। তাবারী বাক্যটির অর্থ করেন আগুনের শিখা, যা তিনি জ্বালিয়ে বয়ে আনবেন। ছবিটা একেবারে ঘরোয়া: এক পথহারা মানুষ আশা করছেন জ্বলন্ত অঙ্গার তুলে ঘরে নিয়ে যেতে।"
          },
          {
            "en": "Here the reciters divide, and the commentators keep the difference as a difference. At-Tabari and al-Qurtubi record that the Kūfan readers voweled the phrase so that qabas describes the brand, while the Madinan and Baṣran readers joined the words so it means a flame taken from an ember. Both are established readings, at-Tabari says, and whoever recites either is correct; the two senses sit close together. It is the kind of careful preserving of variants the early scholars did not smooth over, and the meaning survives both ways: a scrap of living fire.",
            "bn": "এখানে ক্বারীদের পাঠে ভিন্নতা আছে, আর তাফসীরকারেরা সেই ভিন্নতাকে ভিন্নতা হিসেবেই রেখে দিয়েছেন। তাবারী ও কুরতুবী জানান, কুফার ক্বারীরা এমন হরকত দিয়ে পড়েন যাতে কাবাস শব্দটা মশালের বিশেষণ হয়। আর মদীনা ও বসরার ক্বারীরা শব্দ দুটো জুড়ে পড়েন, তাতে অর্থ দাঁড়ায় অঙ্গার থেকে নেওয়া শিখা। তাবারী বলেন, দুটি পাঠই প্রতিষ্ঠিত, যে যেটাই পড়ুক ঠিক পড়েছে; দুই অর্থও খুব কাছাকাছি। আগেকার আলিমরা পাঠভেদকে এভাবেই যত্নে ধরে রাখতেন, মসৃণ করে মুছে দিতেন না। আর দুই পাঠেই অর্থ টিকে থাকে: জ্বলন্ত আগুনের এক টুকরো।"
          },
          {
            "en": "The clause ends with laʿallakum taṣṭalūn, that you may warm yourselves. Every commentator reads it the same plain way: to take the chill off the body. Al-Qurtubi lingers on it with a line of old verse — fire is the fruit of winter, and whoever would eat winter's fruit, let him warm himself at it. The detail keeps the whole scene human. Before there is any prophet or any voice from the fire, there is a father promising his family that he will bring back something to stop their shivering.",
            "bn": "বাক্যটি শেষ হয় লাআল্লাকুম তাসতালূন দিয়ে, যাতে তোমরা আগুন পোহাতে পার। প্রত্যেক তাফসীরকার এটিকে একইভাবে সাদামাটা পড়েন: শরীর থেকে শীত তাড়ানো। কুরতুবী এর উপর একটু থামেন পুরোনো এক কবিতার লাইন এনে, আগুন শীতের ফল, আর যে শীতের ফল খেতে চায় সে যেন তাতে ওম নেয়। এই খুঁটিনাটি গোটা দৃশ্যটাকে মানবিক রাখে। কোনো নবী বা আগুন থেকে আসা কোনো আওয়াজ আসার আগে এখানে আছেন এক বাবা, যিনি পরিবারকে কথা দিচ্ছেন কাঁপুনি থামানোর মতো কিছু নিয়ে ফিরবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Means and Reliance Together",
          "bn": "চেষ্টা আর ভরসা একসাথে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'ān draws the first lesson out of all this plainly: taking the natural means to meet a need is not opposed to trusting Allah. Mūsā faced two necessities, it says, to recover the road he had forgotten and to warm himself against the cold, and he acted, setting off toward the fire. Yet he made no boast of success. His words breathe servitude and hope in Allah, not confidence in his own cleverness. The striving is real, but the reliance underneath it rests on Allah, not on the effort itself.",
            "bn": "মাআরিফুল কুরআন এ সবকিছু থেকে প্রথম শিক্ষাটি সোজা করে টেনে আনে: প্রয়োজন মেটাতে স্বাভাবিক উপায় ধরা আল্লাহর উপর ভরসার বিরোধী নয়। মাআরিফ বলে, মূসার সামনে ছিল দুটি প্রয়োজন, ভুলে যাওয়া পথ খুঁজে পাওয়া আর শীত থেকে বাঁচতে একটু তাপ নেওয়া, আর তিনি কাজে নামেন, আগুনের দিকে পা বাড়ান। তবু তিনি সফলতার কোনো দম্ভ করেননি। তাঁর কথায় ঝরে বান্দাসুলভ বিনয় আর আল্লাহর উপর আশা, নিজের চতুরতায় ভরসা নয়। চেষ্টা সত্যি, কিন্তু তার নিচে যে নির্ভরতা তা আল্লাহর উপর, চেষ্টার উপর নয়।"
          },
          {
            "en": "Ma'arif adds a thought it credits to an earlier commentary: perhaps the wisdom in showing him the fire was that this single sight answered both his needs at once — it stood at the place where he would be given the road, and it was fire to warm by. What looked like a small mercy on a cold night was quietly arranged to carry far more than warmth. A man takes a step toward meeting an ordinary need, and finds the step was laid for him.",
            "bn": "মাআরিফ আগেকার এক তাফসীরের বরাতে একটি ভাবনা যোগ করে: হয়তো তাঁকে আগুন দেখানোর হিকমত এই যে এই একটি দৃশ্যই তাঁর দুই প্রয়োজন একসঙ্গে মিটিয়ে দিল। আগুনটা ছিল ঠিক সেই জায়গায় যেখানে তাঁকে পথ দেওয়া হবে, আর তা ছিল পোহানোর মতো আগুনও। শীতের রাতে যাকে মনে হয়েছিল ছোট এক রহমত, তা নীরবে এমনভাবে সাজানো ছিল যে ওম ছাড়াও আরও অনেক বেশি কিছু বয়ে আনল। মানুষ এক সাধারণ প্রয়োজনের দিকে এক কদম বাড়ায়, আর দেখে কদমটা তার জন্যই বিছিয়ে রাখা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent for a Spark",
          "bn": "স্ফুলিঙ্গের খোঁজে গিয়ে"
        },
        "p": [
          {
            "en": "And it turned out just as he said, but far beyond what he meant. Ibn Kathir writes that Mūsā came back from that fire with tremendous news and kindled from it a tremendous light. He had gone hoping for directions and an ember; he returned carrying revelation and the light of prophethood. The small words he spoke to his family, news and a burning brand, were answered in a currency he had not imagined. The errand was real, and it was also the doorway to the single greatest meeting of his life.",
            "bn": "আর ঘটলও ঠিক তাই, যা তিনি বলেছিলেন, তবে তাঁর ভাবনার চেয়ে অনেক বড় হয়ে। ইবন কাসীর লেখেন, মূসা সেই আগুন থেকে ফিরলেন বিশাল এক খবর নিয়ে, আর সেখান থেকে জ্বালিয়ে আনলেন বিশাল এক আলো। তিনি গিয়েছিলেন পথের খোঁজ আর এক টুকরো অঙ্গারের আশায়; ফিরলেন ওহি আর নবুয়তের আলো নিয়ে। পরিবারকে তিনি ছোট্ট দুটি কথা বলেছিলেন, খবর আর জ্বলন্ত মশাল। তার জবাব এল এমনভাবে, যা তিনি কল্পনাও করেননি। কাজটা সত্যিই ছিল, আবার সেটাই হয়ে গেল তাঁর জীবনের সবচেয়ে বড় সাক্ষাতের দরজা।"
          },
          {
            "en": "As-Sa'di and Ibn Kathir both frame this verse as the threshold of everything that follows: the beginning of revelation to Mūsā, his being chosen as a messenger, and Allah speaking to him directly. What the fire itself turned out to be, and the words that came from it, belong to the verses just ahead. For now the point is only the shape of it. Allah drew His chosen servant to the greatest encounter of his life through the most ordinary human wants: warmth, and the way home on a dark road.",
            "bn": "সা'দী ও ইবন কাসীর দুজনেই এই আয়াতকে দেখেন সামনের সবকিছুর দোরগোড়া হিসেবে: মূসার কাছে ওহির শুরু, তাঁকে রাসূল হিসেবে বেছে নেওয়া, আর আল্লাহর সরাসরি তাঁর সঙ্গে কথা বলা। আগুনটা আসলে কী ছিল, আর সেখান থেকে কী কথা এল, তা সামনের আয়াতগুলোর বিষয়। এখানে শুধু ঘটনার ধরনটা খেয়াল করার মতো। আল্লাহ তাঁর বাছাই করা বান্দাকে জীবনের সবচেয়ে বড় সাক্ষাতের দিকে টেনে আনলেন মানুষের সবচেয়ে সাধারণ দুটি প্রয়োজনের ভেতর দিয়ে: একটু ওম, আর অন্ধকার পথে ঘরে ফেরার দিশা।"
          }
        ]
      },
      {
        "h": {
          "en": "How He Named His Wife",
          "bn": "স্ত্রীকে যেভাবে সম্বোধন"
        },
        "p": [
          {
            "en": "There is a smaller courtesy tucked into the wording. Ma'arif al-Qur'ān notices that Mūsā speaks to his family in the plural, stay, that you may warm yourselves, although the commentary holds that only his wife, a daughter of Shuʿayb (AS), was with him. The plural here is a mark of respect, the way dignified people will address a single person in the plural. Ma'arif notes that the Prophet ﷺ too would speak to his wives in such terms. Even cold and lost, Mūsā's speech keeps its gentleness.",
            "bn": "শব্দচয়নের ভেতরে লুকিয়ে আছে এক ছোট ভদ্রতা। মাআরিফুল কুরআন লক্ষ করে, মূসা পরিবারকে বহুবচনে সম্বোধন করেন, থাকো, যাতে তোমরা আগুন পোহাতে পার, যদিও তাফসীর বলে তাঁর সঙ্গে ছিলেন কেবল স্ত্রী, শুআইব (আঃ)-এর এক কন্যা। এখানে বহুবচন সম্মানের চিহ্ন, যেভাবে মর্যাদাবান মানুষ একজনকেও বহুবচনে সম্বোধন করেন। মাআরিফ বলে, নবী ﷺ-ও স্ত্রীদের এমন ভাষায় কথা বলতেন। শীতার্ত আর পথহারা হয়েও মূসার কথায় কোমলতা অটুট থাকে।"
          },
          {
            "en": "Ma'arif draws a second observation from the word ahl, family. The verse could have named his wife, but it uses the broader word for his household instead. From this the commentary takes a point of manners: when a man speaks of his wife among others, it is finer to refer to her obliquely, my family is of such a view, than to use her name in a gathering. It is a small thing, but it shows how much the Qur'ān's wording teaches even where it seems only to be telling a story.",
            "bn": "'আহল', মানে পরিবার, এই শব্দ থেকেও মাআরিফ আরেকটা কথা বের করে। আয়াত চাইলে তাঁর স্ত্রীর কথা সরাসরি বলতে পারত, কিন্তু বলেছে গোটা পরিবার বোঝায় এমন বড় শব্দটা দিয়ে। এ থেকে তাফসীরে আদবের একটা কথা আসে: লোকজনের মাঝে নিজের স্ত্রীর কথা বলতে হলে মজলিসে তার নাম না নিয়ে ঘুরিয়ে বলা বেশি শোভন, যেমন 'আমার পরিবারের মত এই'। ছোট ব্যাপার, তবু এতে বোঝা যায় কুরআনের শব্দ কত কিছু শেখায়, এমনকি যেখানে মনে হয় সে শুধু কাহিনি বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bird That Flies Out",
          "bn": "যে পাখি উড়ে বেরোয়"
        },
        "p": [
          {
            "en": "None of the commentaries attaches a specific hadith to this verse, so what follows is a general narration on the attitude the verse displays, not a report tied to the event. At-Tirmidhi records from ʿUmar ibn al-Khaṭṭāb (RA) that the Prophet ﷺ said: if you relied upon Allah as He should be relied upon, He would provide for you as He provides for the birds — they go out in the morning hungry and come back in the evening full. At-Tirmidhi graded it hasan ṣaḥīḥ and said he knew it only by this chain.",
            "bn": "কোনো তাফসীরই এই আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিস জোড়েনি, তাই যা আসছে তা আয়াতের দেখানো মনোভাব নিয়ে একটি সাধারণ বর্ণনা, ঘটনার সঙ্গে বাঁধা কোনো রেওয়ায়েত নয়। তিরমিযী উমর ইবনুল খাত্তাব (রাঃ) থেকে বর্ণনা করেন যে নবী ﷺ বলেছেন: তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তিনি তোমাদের রিজিক দিতেন যেভাবে পাখিদের দেন, তারা সকালে খালি পেটে বেরোয় আর সন্ধ্যায় ভরা পেটে ফেরে। তিরমিযী একে হাসান সহীহ বলেছেন আর বলেছেন তিনি এটি কেবল এই সূত্রেই জানেন।"
          },
          {
            "en": "The point of the image is easy to miss. The bird is provided for, but it does not wait in the nest; it flies out at dawn and returns filled at dusk. Reliance on Allah is not stillness; it is going out to look, as Mūsā went out toward the fire, while the heart leans on the Provider rather than on the wings that carry it. That is the balance this verse holds. Do the plain work your need requires, and leave its outcome, small or staggering, to Allah.",
            "bn": "ছবিটার আসল কথা সহজে চোখ এড়িয়ে যায়। পাখির রিজিকের ব্যবস্থা আছে, তবু সে বাসায় বসে থাকে না; ভোরে উড়ে বেরোয়, সন্ধ্যায় ভরা পেটে ফেরে। আল্লাহর ওপর ভরসা মানে বসে থাকা নয়। ভরসা মানে খুঁজতে বেরোনো, যেমন মূসা আগুনের দিকে বেরিয়েছিলেন, আর মনটা রাখা রিজিকদাতার ওপর, যে ডানা উড়িয়ে নেয় তার ওপর নয়। এই ভারসাম্যটাই আয়াতে ধরা আছে। প্রয়োজন মেটাতে যে সাধারণ কাজটুকু দরকার, তা করুন, আর তার ফল ছোট হোক বা বিরাট, আল্লাহর হাতে ছেড়ে দিন।"
          }
        ]
      }
    ]
  },
  "27:9-10": {
    "sections": [
      {
        "h": {
          "en": "A Name Given at the Fire",
          "bn": "আগুনের ধারে নিজের পরিচয়"
        },
        "p": [
          {
            "en": "These two verses stand between a fire and a commission. In 27:7 Musa (AS) sees a fire and walks towards it; in 27:8 he reaches it and is called: Blessed is whoever is at the fire and whoever is around it, and exalted is Allah, Lord of the worlds. Then come six Arabic words: Ya Musa innahu ana Allahu l-'Azizu l-Hakim, O Musa, it is I, Allah, the Mighty, the Wise. Before anything is asked of him, he is told who is speaking.",
            "bn": "এই দুই আয়াত দাঁড়িয়ে আছে একটি আগুন আর একটি দায়িত্বের মাঝখানে। ২৭:৭ আয়াতে মূসা (আঃ) আগুন দেখে সেদিকে এগিয়ে যান। ২৭:৮ আয়াতে সেখানে পৌঁছালে তাঁকে ডাকা হয়: বরকতময় যে আগুনের মধ্যে আছে আর যে আছে তার চারপাশে, আর পবিত্র আল্লাহ, জগৎসমূহের রব। এরপর আরবিতে মাত্র ছয়টি শব্দ: ইয়া মূসা ইন্নাহু আনাল্লাহুল আযীযুল হাকীম, হে মূসা, আমিই আল্লাহ, মহাপরাক্রমশালী, প্রজ্ঞাময়। তাঁর কাছে কিছু চাওয়ার আগেই তাঁকে জানানো হলো, কে কথা বলছেন।"
          },
          {
            "en": "Ibn Kathir reads the verse in just that way: Allah let him know that the One addressing him and speaking to him in confidence was his Lord, Allah. Al-Baghawi: then He made Himself known to Musa by His attributes. As-Sa'di and al-Muyassar add what the name carries, that He is Allah who alone deserves worship, and as-Sa'di points to the fuller wording of the same moment in 20:14. The staff, the snake and the mission all come after the name.",
            "bn": "ইবন কাসীর আয়াতটি ঠিক এভাবেই পড়েন। আল্লাহ তাঁকে জানিয়ে দিলেন, যিনি তাঁকে সম্বোধন করছেন আর একান্তে কথা বলছেন, তিনি তাঁর রব আল্লাহ। বাগাভী এক কথায় বলেন: তারপর তিনি নিজের গুণাবলি দিয়ে মূসার কাছে নিজের পরিচয় দিলেন। সা'দী আর মুয়াসসার নামটির ভেতরের কথাটা যোগ করেন: তিনিই আল্লাহ, একমাত্র তিনিই ইবাদতের হকদার। সা'দী একই মুহূর্তের আরও পূর্ণ বাক্যের দিকে ইঙ্গিত করেন ২০:১৪ আয়াতে। লাঠি, সাপ আর দায়িত্ব, সবই এসেছে এই নামের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Small Word Before the Name",
          "bn": "নামের আগের ছোট্ট শব্দটি"
        },
        "p": [
          {
            "en": "Before ana Allah, I am Allah, the verse places innahu, literally indeed it. At-Tabari reports two views of that -hu: some Arabists call it a ha' of 'imad, a support that is a noun never shown, while some Kufan grammarians call it the unknown ha', meaning the matter and the case is: I am Allah. Al-Qurtubi assigns 'imad, not a pronoun, to the Kufans and calls the matter-and-case reading correct; al-Baghawi lists both.",
            "bn": "আনাল্লাহ, আমি আল্লাহ, কথাটির আগে আয়াতে বসেছে ইন্নাহু, শাব্দিক অর্থে নিশ্চয় এটা। তাবারী এই হু নিয়ে দুটি মত জানান: কিছু আরবি ভাষাবিদ একে বলেন ইমাদ বা ঠেকনা হিসেবে আসা হা, এমন এক বিশেষ্য যা কখনো দেখা যায় না; আর কূফার কিছু ব্যাকরণবিদ একে বলেন অজ্ঞাত হা, যার অর্থ: বিষয় ও ব্যাপার এই যে, আমিই আল্লাহ। কুরতুবী ইমাদের মতটি কূফাবাসীদের বলে উল্লেখ করেন, সেখানে হা সর্বনাম নয়, আর বিষয় ও ব্যাপারের মতটিকে সঠিক বলেন। বাগাভী দুটিই উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi then records, under qila, it has been said, a reading that turns the word into an answer. Musa (AS) asked, O Lord, who is it that called? and was told innahu, meaning: the one calling you is I, Allah. On that reading the it points back to the caller he had asked about. Either way, the sentence lands on ana Allah, and the scene rests on those two words.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি ব্যাখ্যা আনেন, যেখানে শব্দটি হয়ে যায় একটি প্রশ্নের জবাব। মূসা (আঃ) জিজ্ঞেস করেছিলেন, হে রব, কে ডাকলেন? তাঁকে বলা হলো ইন্নাহু, অর্থাৎ যে তোমাকে ডাকছে, সে আমি, আল্লাহ। এই ব্যাখ্যায় হু ফিরে যায় সেই ডাকদাতার দিকে, যাঁর কথা তিনি জানতে চেয়েছিলেন। যেভাবেই পড়া হোক, বাক্যটি গিয়ে থামে আনাল্লাহ শব্দ দুটিতে, আর পুরো দৃশ্য দাঁড়িয়ে আছে এর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty Enough to Lean On",
          "bn": "যাঁর উপর ভর করা যায়"
        },
        "p": [
          {
            "en": "The closing two names are glossed with small differences. At-Tabari: mighty in His vengeance on His enemies, wise in His management of His creation. Ibn Kathir: the Mighty who overpowered, subdued and prevailed over all things, wise in His acts and His words. Al-Qurtubi: the Overcoming, like whom there is nothing, wise in His command and His act. As-Sa'di: He who subdued all things, to whom every creature yields. Al-Muyassar keeps at-Tabari's two glosses.",
            "bn": "আয়াতের শেষের দুটি নামের ব্যাখ্যায় তাফসীরকারদের মধ্যে ছোট ছোট পার্থক্য আছে। তাবারীর মতে, তিনি শত্রুদের শাস্তি দেওয়ায় পরাক্রমশালী, আর সৃষ্টির ব্যবস্থাপনায় প্রজ্ঞাময়। ইবন কাসীর বলেন, তিনি সেই পরাক্রমশালী যিনি সবকিছুকে পরাভূত ও বশীভূত করেছেন, আর তাঁর কাজে ও কথায় প্রজ্ঞাময়। কুরতুবীর মতে, তিনি প্রবল, যাঁর মতো কিছুই নেই, আর তাঁর আদেশে ও কাজে প্রজ্ঞাময়। সা'দী বলেন, তিনি সবকিছুকে বশ করেছেন, প্রতিটি সৃষ্টি তাঁর কাছে মাথা নত করে। মুয়াসসার তাবারীর দুটি ব্যাখ্যাই রেখেছে।"
          },
          {
            "en": "As-Sa'di then turns the names towards Musa (AS) himself. Of His wisdom, he says, is that He sent His servant Musa son of 'Imran, whom Allah knew to be fit for His message, His revelation and His speech. Of His might is that you rely on Him and do not feel lonely at being alone, nor at the number and tyranny of your enemies, for their forelocks are in Allah's hand. One man is about to be sent to Pharaoh and his people (27:12).",
            "bn": "সা'দী এরপর নাম দুটিকে মূসা (আঃ)-এর নিজের দিকে ঘুরিয়ে দেন। তিনি বলেন, তাঁর প্রজ্ঞার একটি দিক হলো, তিনি তাঁর বান্দা ইমরানের পুত্র মূসাকে পাঠালেন, যাঁকে আল্লাহ জানতেন তাঁর রিসালাত, ওহি আর কথোপকথনের যোগ্য হিসেবে। আর তাঁর পরাক্রমের দাবি হলো, আপনি তাঁর উপরই ভরসা রাখবেন। একা পড়ে গেছেন বলে, কিংবা শত্রুর সংখ্যা আর দাপট দেখে নিজেকে নিঃসঙ্গ ভাববেন না, কারণ তাদের কপালের চুল আল্লাহর হাতে। একজন মানুষকে পাঠানো হচ্ছে ফিরআউন আর তার সম্প্রদায়ের কাছে (২৭:১২)।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Wordings of One Call",
          "bn": "এক ডাক, চার রকম শব্দ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an lines up the call as the Qur'an tells it in three surahs: It is Me, your Lord (20:12); it is I, Allah, the Mighty, the Wise (27:9); I am Allah, there is no god but I (20:14); and I am Allah, the Lord of the worlds (28:30). It suggests the call may have been repeated, now in one wording, now in another. The tellings differ in their words, while the event and its subject are one.",
            "bn": "মাআরিফুল কুরআন তিনটি সূরায় বর্ণিত ডাকটিকে পাশাপাশি সাজায়। ২০:১২ আয়াতে: আমিই তোমার রব। ২৭:৯ আয়াতে: আমিই আল্লাহ, মহাপরাক্রমশালী, প্রজ্ঞাময়। ২০:১৪ আয়াতে: আমিই আল্লাহ, আমি ছাড়া কোনো ইলাহ নেই। আর ২৮:৩০ আয়াতে: আমিই আল্লাহ, জগৎসমূহের রব। তাফসীরটির মতে, হতে পারে ডাকটি বারবার এসেছিল, কখনো এক শব্দে, কখনো আরেক শব্দে। বর্ণনার শব্দ আলাদা, কিন্তু ঘটনা আর তার মূল কথা একই।"
          },
          {
            "en": "It also explains why every telling presses tawhid. The voice was heard from a fire or a tree, and in such a setting, it says, people are commonly led into error and into worshipping idols; so in each telling the Oneness of Allah is stated alongside, here through exalted is Allah in 27:8, in Ta-Ha through there is no god but I. The fire, Ma'arif concludes, was shown to Musa (AS) because he needed fire and light; it had no connection with Allah's essence and was a creature like others.",
            "bn": "প্রতিটি বর্ণনায় তাওহীদের উপর এত জোর কেন, তাফসীরটি তারও কারণ বলে। আওয়াজটি শোনা গিয়েছিল আগুন বা গাছের দিক থেকে। এমন অবস্থায় মানুষ সাধারণত ভুলে জড়িয়ে পড়ে, মূর্তিপূজায় নেমে যায়। তাই প্রতিটি বর্ণনায় সঙ্গে সঙ্গে আল্লাহর একত্বের কথা মনে করিয়ে দেওয়া হয়েছে: এই সূরায় ২৭:৮ আয়াতের 'পবিত্র আল্লাহ' কথাটি দিয়ে, সূরা ত্বা-হায় 'আমি ছাড়া কোনো ইলাহ নেই' দিয়ে। মাআরিফের উপসংহার: আগুনটি মূসা (আঃ)-কে দেখানো হয়েছিল, কারণ তাঁর তখন আগুন আর আলোর প্রয়োজন ছিল। আল্লাহর সত্তার সঙ্গে সেই আগুনের কোনো সম্পর্ক ছিল না। সেটা ছিল আর দশটা সৃষ্টির মতোই একটি সৃষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Throw Down the Staff",
          "bn": "লাঠি ফেলার আদেশ কেন"
        },
        "p": [
          {
            "en": "The second verse opens with a command, wa-alqi 'asak, and throw down your staff, then moves straight to what Musa (AS) saw. At-Tabari and al-Qurtubi both point to the gap: something is left unsaid because what is said makes it plain, namely so he threw it and it became a snake. Why the command at all? Al-Qurtubi relays from Wahb ibn Munabbih that Musa thought Allah had commanded him to discard the staff, and so he discarded it.",
            "bn": "দ্বিতীয় আয়াত শুরু হয় একটি আদেশ দিয়ে: ওয়া আলকি আসাক, আর তোমার লাঠি ফেলে দাও। তারপর সোজা চলে যায় মূসা (আঃ) কী দেখলেন সেখানে। তাবারী আর কুরতুবী দুজনেই মাঝের ফাঁকটি দেখিয়ে দেন। একটি কথা উহ্য রাখা হয়েছে, কারণ যা বলা হয়েছে তা থেকেই সেটা বোঝা যায়: তিনি লাঠি ফেললেন, আর তা সাপ হয়ে গেল। কিন্তু আদেশটা কেন? কুরতুবী ওয়াহব ইবন মুনাব্বিহ থেকে বর্ণনা করেন, মূসা ভেবেছিলেন আল্লাহ তাঁকে লাঠিটা ত্যাগ করতে বলছেন, তাই তিনি তা ছেড়ে দিলেন।"
          },
          {
            "en": "Al-Qurtubi then gives another explanation under qila: the command came so that Musa would know that the One speaking to him was Allah and that he was His messenger, for every prophet must have a sign in himself by which he knows his prophethood. Ibn Kathir's reason is close: to show him a clear proof that He is the Doer who acts by choice and is able to do all things. Al-Baghawi says He showed Musa a sign of His power. The messenger saw the proof before Pharaoh did.",
            "bn": "এরপর কুরতুবী 'বলা হয়' দিয়ে আরেকটি কারণ আনেন। আদেশটি এসেছিল যাতে মূসা নিশ্চিত হন, যিনি তাঁর সঙ্গে কথা বলছেন তিনি আল্লাহ, আর তিনি নিজে আল্লাহর রাসূল। কারণ প্রত্যেক নবীর নিজের মধ্যেই একটি নিদর্শন থাকা দরকার, যা দিয়ে তিনি নিজের নবুওয়াত চিনতে পারেন। ইবন কাসীরের কারণও কাছাকাছি: তাঁকে স্পষ্ট প্রমাণ দেখানো যে, আল্লাহই সেই কর্তা যিনি নিজ ইচ্ছায় করেন, আর সবকিছুর উপর ক্ষমতাবান। বাগাভী বলেন, তিনি মূসাকে নিজের কুদরতের একটি নিদর্শন দেখালেন। ফিরআউনের আগে প্রমাণটা দেখলেন রাসূল নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Jann, and the Snakes of Houses",
          "bn": "জান্ন, আর ঘরের সাপ"
        },
        "p": [
          {
            "en": "The staff moved, tahtazzu, as if it were jann, and the commentators differ on what kind of snake the word names. Al-Qurtubi calls it the light snake with a small body, and al-Baghawi the small snake that writhes a great deal; al-Kalbi, in al-Qurtubi, says neither small nor large. At-Tabari glosses it as a great snake, and as-Sa'di as the male snake, quick to move. Al-Qurtubi also records, under qila, that it became now a small snake, now a hayya that moves, the female, and now a thu'ban, the large male.",
            "bn": "লাঠিটা নড়ছিল, তাহতাযযু, যেন তা জান্ন। এই শব্দটি কোন ধরনের সাপ বোঝায়, তা নিয়ে তাফসীরকারদের মত আলাদা। কুরতুবীর মতে, এটি হালকা, ছোট দেহের সাপ। বাগাভীর মতে, ছোট সাপ যা খুব ছটফট করে। কুরতুবী কালবী থেকে আনেন: ছোটও নয়, বড়ও নয়। তাবারীর ব্যাখ্যায় এটি বিশাল সাপ, আর সা'দীর ব্যাখ্যায় দ্রুতগামী পুরুষ সাপ। কুরতুবী 'বলা হয়' দিয়ে আরও আনেন, লাঠিটা একবার হয়েছিল ছোট সাপ, আরেকবার চলমান হাইয়্যা, যা স্ত্রী সাপ, আরেকবার সু'বান, বড় পুরুষ সাপ।"
          },
          {
            "en": "At-Tabari says a rajaz poet meant this kind of snake in a line on necks of jinnan lifted by night. Jinnan is the plural, al-Qurtubi notes; he and Ibn Kathir both mention the hadith on house jinnan. Al-Bukhari's Sahih carries it (3312): \"Narrated Nafi`: Ibn `Umar used to kill snakes but when Abu Lubaba informed him that the Prophet (ﷺ) had forbidden the killing of snakes living in houses, he gave up killing them.\" Its Arabic has jinnan al-buyut; it is not about this verse, but shows the word in use.",
            "bn": "তাবারী বলেন, রাজায ছন্দের এক কবি রাতের বেলা জিন্নানের ঘাড় উঁচু করার কথা বলতে গিয়ে এই জাতের সাপকেই বুঝিয়েছেন। কুরতুবী জানান, জান্ন শব্দের বহুবচন জিন্নান। তিনি আর ইবন কাসীর দুজনেই ঘরের জিন্নান সম্পর্কিত হাদীসটির উল্লেখ করেন। সহীহ বুখারীতে (৩৩১২) হাদীসটি আছে: \"নাফি' বলেন, ইবন উমার সাপ মারতেন। কিন্তু আবু লুবাবা যখন তাঁকে জানালেন যে নবী ﷺ ঘরে বাস করা সাপ মারতে নিষেধ করেছেন, তখন তিনি সেগুলো মারা ছেড়ে দিলেন।\" (আমাদের অনুবাদ) হাদীসের আরবিতে শব্দটি জিন্নানুল বুয়ূত। এই বর্ণনা এ আয়াত নিয়ে নয়; এটি শুধু শব্দটির ব্যবহার দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Glance Behind Him",
          "bn": "পেছনে একবারও না তাকিয়ে"
        },
        "p": [
          {
            "en": "Walla mudbiran wa-lam yu'aqqib: he turned his back in flight and did not yu'aqqib. Mujahid and Ibn Zayd, in at-Tabari, gloss it as he did not come back, and Qatada as he did not turn to look. At-Tabari derives it from the saying 'aqqaba fulan, used when someone goes back on his heel to where he began; al-Baghawi adds that everyone who returns is a mu'aqqib. Ibn Kathir: he did not turn round, from the intensity of his dread.",
            "bn": "ওয়াল্লা মুদবিরান ওয়া লাম ইউআক্কিব: তিনি পেছন ফিরে পালালেন, আর ইউআক্কিব করলেন না। তাবারীর বর্ণনায় মুজাহিদ ও ইবন যায়দ এর অর্থ করেন, তিনি ফিরে এলেন না। কাতাদার অর্থ, তিনি ফিরে তাকালেন না। তাবারী শব্দটির উৎস দেখান আরবদের কথা 'আক্কাবা ফুলান' থেকে: কেউ যখন গোড়ালির উপর ভর দিয়ে যেখান থেকে শুরু করেছিল সেখানে ফিরে যায়। বাগাভী যোগ করেন, যে-ই ফিরে আসে, সে-ই মুআক্কিব। ইবন কাসীরের ব্যাখ্যা: ভয়ের তীব্রতায় তিনি ঘুরে তাকাননি।"
          },
          {
            "en": "None of these commentators treats the flight as a fault. Al-Qurtubi calls him afraid, as is the way of human beings; as-Sa'di, alarmed at the snake he saw, as human nature requires; al-Baghawi says he fled out of fear, and at-Tabari, in fear of it. The staff he leaned on (20:18) was suddenly alive at his feet. The Qur'an records the reaction without softening it, and records the answer straight after: O Musa, do not fear.",
            "bn": "এই তাফসীরকারদের কেউই পালানোটাকে দোষ হিসেবে দেখেন না। কুরতুবী বলেন, তিনি ভয় পেয়েছিলেন, মানুষের যেমন স্বভাব। সা'দী বলেন, যে সাপ দেখলেন তাতে তিনি আঁতকে উঠেছিলেন, মানুষের প্রকৃতি যেমন দাবি করে। বাগাভী বলেন, তিনি ভয়ে পালালেন, আর তাবারী বলেন, সাপের ভয়ে। যে লাঠিতে তিনি ভর দিতেন (২০:১৮), তা হঠাৎ তাঁর পায়ের কাছে জীবন্ত হয়ে উঠেছে। কুরআন প্রতিক্রিয়াটা একটুও নরম না করে বর্ণনা করে, আর ঠিক তার পরেই বলে দেয় জবাবটা: হে মূসা, ভয় পেয়ো না।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, tells the calming in stages. When the staff became a snake, Musa (AS) was terrified and distressed. Allah said, in My presence the messengers do not fear, and he was not reassured by that. He said, come forward and do not fear, you are among the secure (28:31), and still nothing steadied him, until He said, We will return it to its first state (20:21). Then he looked, and it was a staff as before; he went back and took it, and later grew strong enough to send it against Pharaoh and take it back. This is Ibn Zayd's account, not a hadith.",
            "bn": "তাবারীর আনা এক বর্ণনায় ইবন যায়দ ধাপে ধাপে শান্ত হওয়ার কথা বলেন। লাঠি সাপ হয়ে গেলে মূসা (আঃ) ভীষণ ভয় পেলেন, অস্থির হয়ে পড়লেন। আল্লাহ বললেন, আমার কাছে রাসূলরা ভয় পায় না, কিন্তু তাতে তিনি আশ্বস্ত হলেন না। তিনি বললেন, সামনে এসো, ভয় পেয়ো না, তুমি নিরাপদদের একজন (২৮:৩১)। তখনও কিছুই তাঁকে স্থির করতে পারল না। শেষে তিনি বললেন, আমি একে আগের অবস্থায় ফিরিয়ে দেব (২০:২১)। তখন তিনি তাকিয়ে দেখলেন, সেটা আগের মতোই লাঠি। তিনি ফিরে গিয়ে তা তুলে নিলেন। পরে তিনি এতটা শক্ত হলেন যে লাঠিটা ফিরআউনের দিকে ছেড়ে দিতেন, আবার তুলে নিতেন। এটি ইবন যায়দের নিজের বর্ণনা, হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fear That Stays",
          "bn": "যে ভয় থেকে যায়"
        },
        "p": [
          {
            "en": "Then comes the reason: inni la yakhafu ladayya l-mursalun, in My presence the messengers do not fear. Ibn Kathir: do not fear what you see, for I want to choose you as a messenger and make you a prophet of high standing. As-Sa'di reads it more widely: every fear falls within His decree and His command, so those He chose for His message and His revelation should fear nothing besides Allah, above all when brought near and honoured with His speech.",
            "bn": "এরপর আসে কারণটি: ইন্নী লা ইয়াখাফু লাদাইয়াল মুরসালূন, আমার কাছে রাসূলরা ভয় পায় না। ইবন কাসীরের ব্যাখ্যা: যা দেখছ তাকে ভয় পেয়ো না, কারণ আমি তোমাকে রাসূল হিসেবে বেছে নিতে আর মর্যাদাবান নবী বানাতে চাই। সা'দী কথাটিকে আরও বড় পরিসরে পড়েন। সব ভয়ই আল্লাহর ফয়সালা আর আদেশের অধীন। তাই যাঁদের তিনি নিজের রিসালাত আর ওহির জন্য বেছে নিয়েছেন, আল্লাহ ছাড়া আর কিছুকে ভয় করা তাঁদের সাজে না। বিশেষ করে যখন তাঁরা তাঁর আরও কাছে আসেন, তাঁর সঙ্গে কথা বলার সম্মান পান।"
          },
          {
            "en": "Al-Baghawi draws a line between two fears. The verse means, he says, that when I give them safety, they do not fear; but the fear that is a condition of faith never leaves them. He supports this with a saying of the Prophet ﷺ about his own fear of Allah, naming no collection. On his reading the verse lifts one fear and leaves the other where it was.",
            "bn": "বাগাভী দুই রকম ভয়ের মধ্যে রেখা টানেন। তাঁর মতে আয়াতের অর্থ: আমি যখন তাদের নিরাপত্তা দিই, তারা ভয় পায় না। কিন্তু যে ভয় ঈমানের শর্ত, তা কখনো তাঁদের ছেড়ে যায় না। এর সমর্থনে তিনি নবী ﷺ-এর একটি কথা আনেন, যেখানে তিনি আল্লাহর প্রতি নিজের ভয়ের কথা বলেছেন। তবে কোন সংকলনে আছে, তা বলেননি। তাঁর পাঠে আয়াতটি একটি ভয় সরিয়ে দেয়, আর অন্যটিকে আগের জায়গাতেই রেখে দেয়।"
          },
          {
            "en": "Al-Bukhari (5063) has a hadith in that sense. Anas reports that three men, thinking their worship too little beside the Prophet's ﷺ, vowed to pray all night, fast every day and never marry. He came to them and said: \"Are you the same people who said so-and-so? By Allah, I am more submissive to Allah and more afraid of Him than you; yet I fast and break my fast, I do sleep and I also marry women. So he who does not follow my tradition in religion, is not from me (not one of my followers).\" It is not a report about this verse.",
            "bn": "এই অর্থের একটি হাদীস আছে সহীহ বুখারীতে (৫০৬৩)। আনাস (রাঃ) বর্ণনা করেন, তিনজন লোক নবী ﷺ-এর ইবাদতের খবর জেনে নিজেদের ইবাদত কম মনে করল। একজন বলল সারা রাত নামায পড়বে, একজন বলল সারা বছর রোযা রাখবে, আর একজন বলল কখনো বিয়ে করবে না। তিনি তাদের কাছে এসে বললেন: \"তোমরাই কি এমন এমন কথা বলেছ? আল্লাহর কসম, আমি তোমাদের মধ্যে আল্লাহকে সবচেয়ে বেশি ভয় করি, সবচেয়ে বেশি তাকওয়া রাখি। তবু আমি রোযা রাখি, আবার ছেড়েও দিই, নামায পড়ি, আবার ঘুমাই, আর নারীদের বিয়েও করি। যে আমার সুন্নাত থেকে মুখ ফিরিয়ে নেয়, সে আমার দলের নয়।\" (আমাদের অনুবাদ) এটি এ আয়াত সম্পর্কিত বর্ণনা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Except Whoever Wronged",
          "bn": "তবে যে যুলুম করেছে"
        },
        "p": [
          {
            "en": "The next verse begins illa man zalama: except whoever wronged, then exchanged good after evil (27:11). At-Tabari reads it as an exception from the messengers themselves: My messengers do not fear in My presence, except one of them who wronged and did other than what he was permitted. He brings Ibn Jurayj: Allah does not frighten the prophets except for a sin one of them commits. And from al-Hasan, in Allah's voice: I only frightened you for your killing the soul.",
            "bn": "পরের আয়াত শুরু হয় ইল্লা মান যলামা দিয়ে: তবে যে যুলুম করেছে, তারপর মন্দের পরে তা বদলে ভালো করেছে (২৭:১১)। তাবারী একে পড়েন খোদ রাসূলদের থেকে ব্যতিক্রম হিসেবে: আমার রাসূলরা আমার কাছে ভয় পায় না, তবে তাদের মধ্যে যে একজন যুলুম করেছে, যে কাজের অনুমতি ছিল তার বাইরে কিছু করেছে, সে ছাড়া। তিনি ইবন জুরাইজের কথা আনেন: আল্লাহ নবীদের ভয় দেখান না, তবে তাঁদের কোনো একজনের গুনাহ হয়ে গেলে ভিন্ন কথা। আল-হাসান থেকে আনেন, আল্লাহর জবানিতে: আমি তোমাকে ভয় দেখিয়েছি কেবল তোমার প্রাণহত্যার কারণে।"
          },
          {
            "en": "Others close the sentence before the exception. Al-Qurtubi, after the messengers do not fear, writes: and the speech is complete. Ibn Kathir, in the English abridgement, calls it an exception of the exclusionary type and reads 27:11 as good news for mankind: whoever does evil, then gives it up and repents, Allah accepts his repentance, as in 20:82. Al-Muyassar: whoever oversteps the limit with a sin, then repents and replaces the ugliness of the sin with the beauty of repentance, I am Forgiving to him, so let no one despair of Allah's mercy.",
            "bn": "অন্যরা ব্যতিক্রমের আগেই বাক্য শেষ ধরেন। কুরতুবী 'রাসূলরা ভয় পায় না' কথাটির পরে লেখেন: কথা এখানে পূর্ণ হলো। ইবন কাসীর, তাঁর তাফসীরের ইংরেজি সংক্ষেপে, একে বলেন বিচ্ছিন্ন ধরনের ব্যতিক্রম, আর ২৭:১১ আয়াতকে পড়েন সব মানুষের জন্য সুসংবাদ হিসেবে: যে মন্দ কাজ করে, তারপর তা ছেড়ে দিয়ে তওবা করে, আল্লাহ তার তওবা কবুল করেন, যেমন ২০:৮২ আয়াতে আছে। মুয়াসসার বলে: যে গুনাহ করে সীমা ছাড়িয়েছে, তারপর তওবা করে গুনাহর কদর্যতার জায়গায় তওবার সৌন্দর্য এনেছে, আমি তার প্রতি ক্ষমাশীল। কাজেই কেউ যেন আল্লাহর রহমত থেকে নিরাশ না হয়।"
          },
          {
            "en": "At-Tabari adds that the Arabic grammarians differ over how illa works here, since an exception should state the opposite of what precedes it. This article chooses none of the readings. Whichever is taken, 27:11 itself ends on forgiveness for whoever exchanges good after evil. And in the verse before it, the fear of Musa (AS) is answered with a call by name: O Musa, do not fear.",
            "bn": "তাবারী আরও জানান, এখানে ইল্লা কীভাবে কাজ করছে তা নিয়ে আরবি ব্যাকরণবিদদের মধ্যে মতভেদ আছে, কারণ ব্যতিক্রমের পরের অংশ আগের অংশের উল্টো কথা বলার কথা। এই লেখা কোনো মতকেই বেছে নিচ্ছে না। যে মতই নেওয়া হোক, ২৭:১১ আয়াত নিজে শেষ হয় ক্ষমার কথায়, যে মন্দের পরে ভালো এনেছে তার জন্য। আর তার আগের আয়াতে মূসা (আঃ)-এর ভয়ের জবাব এসেছে নাম ধরে এক ডাকে: হে মূসা, ভয় পেয়ো না।"
          }
        ]
      }
    ]
  },
  "27:12": {
    "sections": [
      {
        "h": {
          "en": "Into the Fold of the Garment",
          "bn": "জামার ফাঁকে হাত"
        },
        "p": [
          {
            "en": "After the staff, a second sign. God tells Moses (AS), wa-adkhil yadaka fi jaybika, and put your hand into your jayb, the opening of your garment at the breast. At-Tabari explains why that opening and not a sleeve: Moses wore a midraʿa of wool, and on the authority of Mujahid, he was to put the palm alone into the jayb because the garment reached only partway down his arm. Had it had a full sleeve, at-Tabari adds, he would have been told to put his hand there instead.",
            "bn": "লাঠির পরে দ্বিতীয় নিদর্শন। আল্লাহ মূসা (আঃ)-কে বলেন, ওয়াআদখিল ইয়াদাকা ফী জাইবিক, অর্থাৎ তোমার জামার বুকের ফাঁকে হাত ঢুকাও। তাবারী ব্যাখ্যা করেন, কেন আস্তিন নয়, বরং এই ফাঁক। মূসা পরেছিলেন পশমের তৈরি এক আঙরাখা। মুজাহিদের সূত্রে তিনি বলেন, হাতের তালুটাই জামার ফাঁকে ঢোকানোর কথা, কারণ জামাটা হাতের অর্ধেক পর্যন্তই নামত। তাবারী যোগ করেন, পুরো আস্তিন থাকলে আল্লাহ সেখানেই হাত ঢোকাতে বলতেন।"
          },
          {
            "en": "Al-Baghawi draws the same picture: the woolen garment had no sleeve and no fastenings, so the breast-opening was the natural place for the hand to go. At-Tabari also records, from Ibn Masʿud (RA), that Moses came before Pharaoh in a woolen cloak of this kind. The detail matters. The sign is not worked with a hidden instrument or a far-off wonder. It is his own hand, drawn from his own clothing, in plain sight, so that no onlooker could claim a trick.",
            "bn": "বাগাভীও একই ছবি আঁকেন। পশমি জামাটার কোনো আস্তিন ছিল না, কোনো বোতামও ছিল না, তাই হাত ঢোকানোর স্বাভাবিক জায়গা ছিল বুকের ফাঁক। তাবারী ইবনে মাসঊদ (রাঃ)-এর সূত্রে আরও বলেন, মূসা এমন পশমি আলখাল্লা পরেই ফেরাউনের সামনে এসেছিলেন। খুঁটিনাটিটা গুরুত্বপূর্ণ। নিদর্শনটা কোনো লুকানো যন্ত্র দিয়ে বা দূরের কোনো বিস্ময় দিয়ে ঘটানো হয় না। এ তাঁর নিজের হাত, নিজের পোশাক থেকে বের করা, সবার চোখের সামনে, যাতে কেউ একে কারসাজি বলতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "White, and Free of Harm",
          "bn": "শুভ্র, কোনো রোগ নয়"
        },
        "p": [
          {
            "en": "Then the promise: takhruj bayḍaʾa min ghayri suʾ, it will come out white, without any harm. At-Tabari reads bayḍaʾ as coming out white, unlike Moses's own colour, and he glosses min ghayri suʾ in a single word: min ghayri baraṣ, without leprosy. That gloss is the heart of the verse. He keeps the two ideas carefully apart: the colour changes, but the hand stays sound. White is the sign, and harm is precisely what the sign is not. The whiteness could be mistaken for the pallor of disease, so the Qur'an states at once what it is not.",
            "bn": "তারপর প্রতিশ্রুতি: তাখরুজ বাইদাআ মিন গাইরি সূ, অর্থাৎ হাত বেরিয়ে আসবে সাদা হয়ে, কোনো দোষ ছাড়াই। তাবারী বলেন, হাত বের হয় সাদা হয়ে, মূসার গায়ের রঙের মতো নয়। আর মিন গাইরি সূ কথাটির মানে তিনি এক শব্দে দেন: মিন গাইরি বারাস, অর্থাৎ কুষ্ঠ ছাড়া। আয়াতের প্রাণ এই ব্যাখ্যাতেই। তিনি দুটি কথা যত্ন করে আলাদা রাখেন: রঙ বদলায়, কিন্তু হাত সুস্থ থাকে। সাদা রঙটাই নিদর্শন, আর দোষ বা রোগের সঙ্গে এর কোনো সম্পর্ক নেই। কেউ এই সাদাকে রোগের ফ্যাকাশে ভাব ভেবে ভুল করতে পারত, তাই কুরআন সঙ্গে সঙ্গে বলে দেয় এটা কী নয়।"
          },
          {
            "en": "As-Sa'di is emphatic: no leprosy and no defect, but rather a whiteness whose radiance dazzles whoever looks at it. Al-Muyassar says the hand comes out white as snow, with no baraṣ. Al-Baghawi has it flashing like lightning, and Ibn Kathir describes it coming out white and shining as if it were a piece of the moon, gleaming like a sudden flash of lightning. Snow, the moon, a flash of lightning: the commentators reach for different images, but each of them is an image of brilliance, and none is an image of sickness. The verse hands the reader light, and takes the language of disease away.",
            "bn": "সাদীর কথা জোরালো। কুষ্ঠ নয়, কোনো খুঁতও নয়, বরং এমন শুভ্রতা যার ঝলক দেখা মানুষকে চমকে দেয়। মুয়াসসার বলেন, হাত বরফের মতো সাদা হয়ে বের হয়, কোনো কুষ্ঠ ছাড়া। বাগাভীর বর্ণনায় তা বিদ্যুতের মতো ঝিলিক দেয়। ইবনে কাসীর বলেন, হাত বের হয় সাদা ও উজ্জ্বল হয়ে, যেন চাঁদের একটা টুকরো, হঠাৎ চমকে ওঠা বিদ্যুতের মতো। বরফ, চাঁদ, বিদ্যুতের ঝিলিক, তাফসীরকারেরা আলাদা আলাদা ছবি বেছে নেন, তবে প্রতিটিই উজ্জ্বলতার ছবি, রোগের নয়। আয়াত পাঠকের হাতে আলো তুলে দেয়, আর কেড়ে নেয় রোগের ভাষা।"
          },
          {
            "en": "So let it be said plainly, in case the old misreading ever returns: the white hand of Moses (AS) is a shining miracle, a mark of honour and divine power, and not leprosy, not a blemish, not disease of any kind. The clause min ghayri suʾ exists for exactly this reason, to close the door on that error before it can open. A sign of God is guarded even in its very wording.",
            "bn": "তাই সোজা কথায় বলে রাখা ভালো, পুরনো ভুল ব্যাখ্যা যদি কখনো ফিরে আসে। মূসা (আঃ)-এর শুভ্র হাত এক ঝলমলে মুজিজা, সম্মান ও আল্লাহর কুদরতের নিদর্শন। এটা কুষ্ঠ নয়, খুঁত নয়, কোনো রকম রোগও নয়। মিন গাইরি সূ কথাটা ঠিক এই কারণেই রাখা, যাতে ভুলটা মাথা তোলার আগেই দরজা বন্ধ হয়ে যায়। আল্লাহর নিদর্শন তার শব্দের মধ্যেও সুরক্ষিত থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Among the Nine",
          "bn": "নয়ের মধ্যে দুটি"
        },
        "p": [
          {
            "en": "The verse places the hand fi tisʿi ayat, among nine signs. Ibn Kathir reads the sentence directly: these two, the staff of the previous verse and this hand, are two of nine signs with which God supports Moses and which He makes a proof, a burhan, for him before Pharaoh and his people. The sign is never given for its own sake. It is credentials, handed to a man about to stand before a king.",
            "bn": "আয়াত হাতটিকে রাখে ফী তিসঈ আয়াত, অর্থাৎ নয়টি নিদর্শনের মধ্যে। ইবনে কাসীর বাক্যটা সরাসরি পড়েন, এই দুটি, আগের আয়াতের লাঠি আর এই হাত, সেই নয়টি নিদর্শনের দুটি, যা দিয়ে আল্লাহ মূসাকে শক্তি জোগান আর ফেরাউন ও তার সম্প্রদায়ের সামনে তাঁর জন্য প্রমাণ, বুরহান, বানান। নিদর্শন কখনো নিজের জন্য দেওয়া হয় না। এ যেন পরিচয়পত্র, এক বাদশাহর সামনে দাঁড়াতে যাওয়া মানুষের হাতে তুলে দেওয়া।"
          },
          {
            "en": "On the grammar, al-Qurtubi cites an-Nahhas: the best of what was said is that this one sign is counted as included within nine. Al-Qurtubi gathers other readings of the particle fi but settles on the plain sense, that the hand is one of a set of nine. Al-Mahdawi gives the sense as: throw down your staff and put in your hand, so these are two signs among the nine. The grammar is discussed, yet the reading itself is agreed. Ibn Kathir ties the set to another verse, 17:101, where God says He gave Moses nine clear signs. The number, then, is fixed by revelation at nine.",
            "bn": "ব্যাকরণ নিয়ে কুরতুবী নাহহাসের বরাত দেন, সবচেয়ে ভালো কথা এই যে এই একটি নিদর্শন নয়ের ভেতরে ধরা। কুরতুবী ফী অব্যয়টির অন্য পাঠগুলোও জড়ো করেন, তবে সাদামাটা অর্থেই থামেন, হাত নয়টির একটি দলভুক্ত। মাহদাভী অর্থটা দেন এভাবে, তোমার লাঠি ফেলো আর হাত ঢোকাও, এই দুটি নয়টির মধ্যে দুটি নিদর্শন। ব্যাকরণ নিয়ে আলোচনা হলেও পাঠ নিয়ে মতৈক্য আছে। ইবনে কাসীর এই দলটিকে আরেক আয়াতের সঙ্গে জোড়েন, ১৭:১০১, যেখানে আল্লাহ বলেন তিনি মূসাকে নয়টি সুস্পষ্ট নিদর্শন দিয়েছেন। সুতরাং সংখ্যাটা ওহির মাধ্যমে নয়টিতেই স্থির।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Scholars Counted",
          "bn": "যা তাঁরা গুনেছেন"
        },
        "p": [
          {
            "en": "What those nine are, the commentators do not fully agree on, and it is worth seeing the disagreement rather than inventing a tidy list. At-Tabari reports from Ibn Zayd that the nine are the staff, the hand, the locusts, the lice, the frogs, the flood, the blood, the stone, and the ṭams, the blotting-out that struck Pharaoh's people in their property. Ibn Zayd adds that these are the very signs God names across the Qur'an, each recorded in its own place. At-Tabari presents the list as this report and not as the only possible count, and that restraint is itself deliberate.",
            "bn": "সেই নয়টি কী, তা নিয়ে তাফসীরকারেরা পুরোপুরি একমত নন, আর একটা গোছানো তালিকা বানিয়ে নেওয়ার চেয়ে মতপার্থক্যটা দেখে নেওয়াই ভালো। তাবারী ইবনে যায়েদের সূত্রে বলেন, নয়টি হলো লাঠি, হাত, পঙ্গপাল, উকুন, ব্যাঙ, তুফান, রক্ত, পাথর, আর তামস, অর্থাৎ ফেরাউনের লোকদের সম্পদে পড়া ধ্বংসের ছাপ। ইবনে যায়েদ যোগ করেন, এগুলো সেই নিদর্শন যা আল্লাহ কুরআনের নানা জায়গায় উল্লেখ করেছেন, প্রতিটি তার নিজের জায়গায় লেখা। তাবারী তালিকাটা এই বর্ণনা হিসেবে তোলেন, একমাত্র সম্ভব গণনা হিসেবে নয়, আর এই সংযমও ইচ্ছাকৃত।"
          },
          {
            "en": "Al-Qurtubi counts the hand as one of ten and names the remaining nine as the splitting, the staff, the locusts, the lice, the flood, the blood, the frogs, the years of famine, and the ṭams. Al-Muyassar gives yet another set: with the hand, the staff, the famine-years, the loss of crops, the flood, the locusts, the lice, the frogs, and the blood. Set the lists beside each other and a shared spine appears: the staff, the flood, the locusts, the lice, the frogs, and the blood recur in every version, while the stone, the splitting, the famine-years, and the lost crops come and go.",
            "bn": "কুরতুবী হাতকে দশটির একটি ধরে বাকি নয়টির নাম দেন: ফালাক, লাঠি, পঙ্গপাল, উকুন, তুফান, রক্ত, ব্যাঙ, দুর্ভিক্ষের বছরগুলো আর তামস। মুয়াসসারের তালিকা আবার অন্য রকম: হাতের সঙ্গে লাঠি, দুর্ভিক্ষের বছর, ফসলের ক্ষতি, তুফান, পঙ্গপাল, উকুন, ব্যাঙ আর রক্ত। তালিকাগুলো পাশাপাশি রাখলে একটা অভিন্ন কাঠামো চোখে পড়ে। লাঠি, তুফান, পঙ্গপাল, উকুন, ব্যাঙ আর রক্ত প্রতিটি তালিকাতেই আছে; পাথর, ফালাক, দুর্ভিক্ষের বছর আর নষ্ট ফসল কোথাও আছে, কোথাও নেই।"
          },
          {
            "en": "A sound report adds a different sense of the phrase altogether. At-Tirmidhi records, grading it hasan sahih, that when two Jews asked the Prophet ﷺ about the nine signs, he listed nine commands: do not associate anything with God, do not steal, do not commit unlawful intercourse, and the like. That narration explains the words of 17:101, and the commentators here do not place it on this verse. It shows the inventory is a matter of reported views. The honest reading keeps the number and leaves the list open.",
            "bn": "একটি সহীহ বর্ণনা কথাটির একদম আলাদা একটা মানে যোগ করে। তিরমিযী নিজে একে হাসান সহীহ বলে বর্ণনা করেন, দুই ইহুদি নবী ﷺ-কে নয়টি নিদর্শন সম্পর্কে জিজ্ঞেস করলে তিনি নয়টি আদেশ গুনে দেন, আল্লাহর সঙ্গে কিছু শরিক করো না, চুরি করো না, ব্যভিচার করো না, এমন আরও। এই বর্ণনা ১৭:১০১ আয়াতের কথা ব্যাখ্যা করে, আর এখানকার তাফসীরকারেরা একে এই আয়াতের সঙ্গে জোড়েন না। এতে বোঝা যায়, তালিকাটা বর্ণিত নানা মতের ব্যাপার। খাঁটি পাঠ সংখ্যাটা ধরে রাখে, তালিকাটা খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof Meant to Overwhelm",
          "bn": "যে প্রমাণ অকাট্য"
        },
        "p": [
          {
            "en": "Ibn Kathir calls this hand a dalil bahir, a dazzling and overpowering proof of God's power to do whatever He wills, and a confirmation of the truth of him to whom the miracle is given. A proof, in that sense, is not merely an argument offered to the mind; it is a fact set before the eyes, something that simply happens and cannot be talked away. Read it beside the staff and the pattern is clear. God does not send Moses to Pharaoh with a claim and an argument alone. He equips him first, and the equipping is itself proof that speaks for itself.",
            "bn": "ইবনে কাসীর এই হাতকে বলেন দালীল বাহির, অর্থাৎ আল্লাহ যা চান তা-ই করার কুদরতের চোখধাঁধানো, অকাট্য প্রমাণ, আর যাঁকে মুজিজা দেওয়া হয়েছে তাঁর সত্যতার সাক্ষ্য। এই অর্থে প্রমাণ মানে শুধু বুদ্ধির সামনে রাখা যুক্তি নয়। এ চোখের সামনে ঘটে যাওয়া এক বাস্তব, যাকে কথার মারপ্যাঁচে উড়িয়ে দেওয়া যায় না। লাঠির পাশে রেখে পড়লে ধারাটা পরিষ্কার হয়। আল্লাহ মূসাকে শুধু দাবি আর যুক্তি দিয়ে ফেরাউনের কাছে পাঠান না। আগে তাঁকে প্রস্তুত করে দেন, আর সেই প্রস্তুতিই এমন প্রমাণ, যা নিজেই নিজের কথা বলে।"
          },
          {
            "en": "This is the quiet lesson of the verse. The messenger's task is enormous, so the proof is made enormous to match it. God's own description of these signs, as Ibn Kathir frames the story, is of mighty and dazzling signs and overwhelming proof, sent ahead of the confrontation. A proof of that weight leaves no honest excuse. Whatever answer a heart might give, it cannot honestly say that it was shown too little.",
            "bn": "এটাই আয়াতের চাপা শিক্ষা। রাসূলের কাজটা বিশাল, তাই প্রমাণটাও তার মাপে বিশাল করে দেওয়া হয়। ইবনে কাসীর যেভাবে কাহিনিটা তোলেন, আল্লাহর নিজের বর্ণনায় এগুলো শক্তিশালী ও চমকপ্রদ নিদর্শন, অকাট্য প্রমাণ, মুখোমুখি হওয়ার আগেই পাঠানো। এত ভারী প্রমাণের পর সৎ কোনো অজুহাত আর টেকে না। অন্তর যা-ই জবাব দিক, সৎভাবে এ কথা বলতে পারে না যে তাকে যথেষ্ট দেখানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Face Power",
          "bn": "ক্ষমতার মুখোমুখি পাঠানো"
        },
        "p": [
          {
            "en": "ila firʿawna wa-qawmihi, to Pharaoh and his people. Al-Farra', as both at-Tabari and al-Qurtubi record, notes that the sentence has an implied verb the listener is trusted to supply: you are sent, you are dispatched, to Pharaoh and his people. The words lean on what the hearer already knows. At-Tabari illustrates the device with a line of old Arabic verse in which a word is dropped because the listener supplies it without any effort. The ellipsis is a mark of eloquence, not of haste. Arabic speech does this often, and the Qur'an leaves the gap open because no one could miss what fills it.",
            "bn": "ইলা ফিরআউনা ওয়া কাওমিহি, অর্থাৎ ফেরাউন ও তার সম্প্রদায়ের কাছে। তাবারী ও কুরতুবী দুজনেই ফাররার কথা উদ্ধৃত করেন: বাক্যে একটা ক্রিয়া উহ্য আছে, শ্রোতা নিজেই তা বুঝে নেবে বলে ধরে নেওয়া হয়েছে। অর্থাৎ, তোমাকে পাঠানো হচ্ছে ফেরাউন ও তার সম্প্রদায়ের কাছে। কথাটা শ্রোতার আগে থেকে জানা জিনিসের ওপর ভর করে। তাবারী পুরোনো এক আরবি কবিতার পঙ্‌ক্তি দিয়ে এই রীতি দেখান, যেখানে একটা শব্দ বাদ দেওয়া হয়েছে, কারণ শ্রোতা অনায়াসে তা বসিয়ে নেয়। এই উহ্য রাখা তাড়াহুড়ার ছাপ নয়, বাগ্মিতার চিহ্ন। আরবি ভাষায় এমন প্রায়ই হয়, আর কুরআন ফাঁকটা খোলা রাখে, কারণ সেখানে কী বসবে তা কারও বুঝতে বাকি থাকে না।"
          },
          {
            "en": "Stand back and see the scale. One man in a coarse woolen cloak is sent to the most powerful ruler of his age, and not to the ruler alone but to a whole people behind him. He carries no army and no court. He carries signs. The smallness of the messenger against the size of the errand is answered entirely by the size of what God has placed in his hand.",
            "bn": "একটু দূরে দাঁড়িয়ে ব্যাপারটার মাপ দেখুন। মোটা পশমি আলখাল্লা পরা একজন মানুষকে পাঠানো হচ্ছে তাঁর যুগের সবচেয়ে ক্ষমতাধর শাসকের কাছে, শুধু শাসকের কাছে নয়, তার পেছনের গোটা জাতির কাছেও। তাঁর সঙ্গে কোনো সৈন্য নেই, কোনো দরবার নেই। সঙ্গে আছে শুধু নিদর্শন। দায়িত্ব এত বিশাল, দূত এত সামান্য; এই ফারাক পুরোটাই পূরণ করে দেয় আল্লাহ তাঁর হাতে যা তুলে দিয়েছেন, তার বিশালতা।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Who Broke Faith",
          "bn": "যে জাতি হক ছাড়ল"
        },
        "p": [
          {
            "en": "The verse ends with a verdict: innahum kanu qawman fasiqin, they were a people defiantly disobedient. At-Tabari explains fasiqin here as kafirin, disbelievers in God, meaning Pharaoh and his people, the Copts. Al-Qurtubi reads it as those who had left the obedience of God. As-Sa'di unfolds it: they transgressed through their idolatry, their insolence, their lording it over God's servants, and their arrogance in the land without any right. The word itself names a going-out, a stepping outside the bounds of obedience, which is exactly how the tyrant behaves, setting his own will above every law he did not make and above every servant he could reach.",
            "bn": "আয়াত শেষ হয় এক রায় দিয়ে: ইন্নাহুম কানূ কাওমান ফাসিকীন, তারা ছিল এক নাফরমান সম্প্রদায়। তাবারী এখানে ফাসিকীন মানে বলেন কাফিরীন, অর্থাৎ আল্লাহকে অস্বীকারকারী; এরা হলো ফেরাউন আর তার কিবতি সম্প্রদায়। কুরতুবীর ব্যাখ্যায় এরা সেই লোক, যারা আল্লাহর আনুগত্য ছেড়ে বেরিয়ে গেছে। সাদী কথাটা খুলে বলেন: তারা সীমা ছাড়িয়েছিল শিরক করে, ঔদ্ধত্য দেখিয়ে, আল্লাহর বান্দাদের ওপর প্রভুত্ব খাটিয়ে, আর অন্যায়ভাবে জমিনে অহংকার করে। শব্দটার মূল অর্থই বেরিয়ে যাওয়া, আনুগত্যের সীমার বাইরে পা রাখা। জালিম শাসক ঠিক এটাই করে। যে আইন সে বানায়নি, তার ওপরে নিজের ইচ্ছাকে বসায়, আর হাতের নাগালে যত বান্দা পায়, সবার ওপরেও।"
          },
          {
            "en": "This must be said as plainly as the matter of the white hand. The verse describes the people it describes, a named ruler and his court, in their own time, and it licenses nothing against any living person or community. Fasiq here is God's own judgement on a specific tyranny that He Himself named. It is not a word for anyone to pin on a neighbour, a rival, or a people they happen to dislike, and to borrow the verdict for that is to misuse it.",
            "bn": "শুভ্র হাতের ব্যাপারটার মতো এ কথাটাও সোজাসুজি বলে রাখা দরকার। আয়াত যাদের কথা বলছে, তাদেরই বর্ণনা দেয়: নির্দিষ্ট এক শাসক আর তার দরবার, তাদের নিজেদের যুগে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এখানে 'ফাসিক' এক নির্দিষ্ট জুলুমের ওপর আল্লাহর নিজের রায়, যে জুলুমের নাম তিনি নিজেই নিয়েছেন। এ শব্দ প্রতিবেশী, প্রতিদ্বন্দ্বী বা অপছন্দের কোনো জাতির গায়ে সেঁটে দেওয়ার জন্য নয়। সে কাজে এই রায় ধার করা মানে তার অপব্যবহার।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sign Is Shown",
          "bn": "নিদর্শন সামনে এলে"
        },
        "p": [
          {
            "en": "Set the pieces together and the verse becomes a pattern, not just a scene. God chooses a man, equips him with signs that argue for themselves, names their nature so they cannot be twisted, and only then sends him to confront power. The equipping comes before the command. None of the commentators consulted attaches a particular hadith to this verse itself, so the weight of it rests on the signs the verse names.",
            "bn": "টুকরোগুলো একসঙ্গে রাখলে আয়াতটা আর শুধু একটা দৃশ্য থাকে না, হয়ে ওঠে একটা ধারা। আল্লাহ একজন মানুষকে বেছে নেন। তাঁকে এমন নিদর্শন দেন, যা নিজেই নিজের পক্ষে যুক্তি দেয়। সেগুলোর স্বরূপও বলে দেন, যাতে কেউ বিকৃত করতে না পারে। তারপরই তাঁকে ক্ষমতার মুখোমুখি হতে পাঠান। প্রস্তুতি আসে আদেশের আগে। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে আলাদা কোনো হাদিস জোড়েনি, তাই আয়াতের ভার থাকে তার নাম নেওয়া নিদর্শনগুলোর ওপরেই।"
          },
          {
            "en": "That leaves the reader with a plain and personal question. When a truth is set before you as clearly as a hand lit white in the dark, the test is no longer whether the proof is enough, for it was made to be enough. The test is honesty: whether you will follow what you have been shown, or spend your effort looking for a reason not to. The verse does not ask whether the proof was strong, for it was overwhelming by design; it asks what you will do once you can no longer pretend you did not see. The sign was given so that nothing honest could refuse it.",
            "bn": "এতে পাঠকের সামনে থাকে সোজা, ব্যক্তিগত একটা প্রশ্ন। কোনো সত্য যখন অন্ধকারে জ্বলে ওঠা শুভ্র হাতের মতো পরিষ্কার হয়ে আপনার সামনে আসে, তখন প্রশ্ন আর এটা থাকে না যে প্রমাণ যথেষ্ট কিনা; প্রমাণ তো যথেষ্ট করেই দেওয়া হয়েছে। তখন পরীক্ষা সততার: যা দেখানো হলো তা মানবেন, নাকি না মানার অজুহাত খুঁজতে শক্তি খরচ করবেন। প্রমাণ জোরালো ছিল কিনা, আয়াত তা জিজ্ঞেস করে না, কারণ তাকে ইচ্ছা করেই অকাট্য করা হয়েছিল। আয়াত জিজ্ঞেস করে, না-দেখার ভান করার উপায় যখন আর নেই, তখন আপনি কী করবেন। নিদর্শন দেওয়াই হয়েছিল এজন্য, যাতে সৎ কোনো অন্তর তা ফিরিয়ে দিতে না পারে।"
          }
        ]
      }
    ]
  },
  "27:15": {
    "sections": [
      {
        "h": {
          "en": "From Pharaoh's Ruin to Two Kings",
          "bn": "ফেরাউনের পরিণাম থেকে দুই বাদশাহ"
        },
        "p": [
          {
            "en": "The verse turns a page. Just before it, 27:13 and 27:14 close the account of Pharaoh and his people: they called the clear signs obvious magic and rejected them while their own selves were certain of them, out of wrongdoing and haughtiness, and the hearer is told to look at how the corrupters ended. Then, with the emphatic wa-laqad, and We certainly, the surah opens a second story about power. Two men of immense authority are given a gift, and the first thing recorded of them is that they thanked.",
            "bn": "আয়াতটি যেন নতুন পাতা ওল্টায়। ঠিক আগে ২৭:১৩ ও ২৭:১৪ আয়াতে ফেরাউন ও তার কওমের কথা শেষ হয়েছে। স্পষ্ট নিদর্শনগুলোকে তারা বলেছিল প্রকাশ্য জাদু, আর অন্তরে সেগুলোর সত্যতায় নিশ্চিত থেকেও জুলুম ও অহংকারের বশে সেগুলো অস্বীকার করেছিল। শ্রোতাকে বলা হয়েছে, দেখো ফাসাদকারীদের পরিণাম কী হয়েছিল। এরপর জোর দিয়ে ওয়া লাকাদ, আর নিশ্চয়ই আমি, বলে সূরা শুরু করে ক্ষমতার আরেকটি কাহিনি। বিপুল ক্ষমতার অধিকারী দুজন মানুষকে একটি দান দেওয়া হয়, আর তাঁদের সম্পর্কে প্রথম যে কথাটি জানানো হয় তা হলো, তাঁরা শুকরিয়া আদায় করেছিলেন।"
          },
          {
            "en": "Ibn Kathir opens his commentary by naming the scale of what follows. Allah tells, he writes, of what He bestowed on His two servants and prophets, Dawud and his son Sulayman (AS): abundant favours, noble gifts and fine qualities, and the joining for them of happiness in this world and the next, kingship and full establishment in the world, and prophethood and messengership in religion. That is why, he says, Allah said this verse. In his reading the verse is the heading over a whole passage of gifts.",
            "bn": "ইবন কাসীর তাঁর তাফসীরের শুরুতেই সামনে যা আসছে তার পরিসর জানিয়ে দেন। তিনি লেখেন, আল্লাহ এখানে তাঁর দুই বান্দা ও নবী দাঊদ (আঃ) এবং তাঁর পুত্র সুলাইমান (আঃ)-কে যা দিয়েছিলেন তার খবর দিচ্ছেন। প্রচুর নেয়ামত, মহৎ দান, সুন্দর গুণাবলি। দুনিয়া ও আখিরাতের সৌভাগ্য তাঁদের জন্য একত্র করা হয়েছিল। দুনিয়াতে ছিল রাজত্ব ও পূর্ণ প্রতিষ্ঠা, আর দ্বীনে নবুওয়ত ও রিসালাত। এ কারণেই, তাঁর ভাষায়, আল্লাহ এ আয়াত বলেছেন। তাঁর পাঠে আয়াতটি দানের পুরো এক অধ্যায়ের শিরোনাম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Knowledge Left Undefined",
          "bn": "সংজ্ঞাহীন রেখে দেওয়া জ্ঞান"
        },
        "p": [
          {
            "en": "The gift is a single word, 'ilman, knowledge, and it stands without the definite article and without any description. As-Sa'di reads the bare noun as telling in itself: Allah recalls His favour on Dawud and Sulayman with knowledge that was wide and abundant, by the evidence of the indefinite form. He then points to 21:78 and 21:79, where the two judged the case of the field and Allah says of both, each We gave judgement and knowledge. That episode has its own page. Here it serves as-Sa'di only as proof of how much they had been given.",
            "bn": "দানটি একটিমাত্র শব্দ, ইলমান, অর্থাৎ জ্ঞান। শব্দটির আগে নির্দিষ্টবাচক আল নেই, পরে কোনো বিশেষণও নেই। সা'দী এই খালি বিশেষ্যকেই অর্থবহ মনে করেন। তাঁর ব্যাখ্যায়, আল্লাহ দাঊদ ও সুলাইমান (আঃ)-এর উপর বিস্তৃত ও প্রচুর জ্ঞানের অনুগ্রহের কথা স্মরণ করাচ্ছেন, আর তার প্রমাণ শব্দটির অনির্দিষ্ট রূপ। এরপর তিনি ২১:৭৮ ও ২১:৭৯ আয়াতের দিকে ইঙ্গিত করেন, যেখানে দুজনে শস্যক্ষেতের মামলার ফয়সালা করেছিলেন আর আল্লাহ উভয়ের সম্পর্কে বলেছেন, প্রত্যেককেই আমি দিয়েছিলাম প্রজ্ঞা ও জ্ঞান। সে ঘটনার আলোচনা আলাদা জায়গায় আছে। এখানে সা'দী তা আনেন কেবল এটুকু দেখাতে যে তাঁদের কতটা দেওয়া হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi begins with a one-word gloss: 'ilman means fahm, understanding, and he credits this to Qatada. Understanding is not the same as a store of information. It is the grasp that lets a person see what a matter requires and where a judgement should fall. On this reading the verse praises not only how much the two knew but how they knew it. Al-Qurtubi does not stop at Qatada, though, and the wider range he records comes next.",
            "bn": "কুরতুবী শুরু করেন একটিমাত্র শব্দের ব্যাখ্যা দিয়ে: ইলমান মানে ফাহম, বোঝার ক্ষমতা। মতটি তিনি কাতাদার বলে উল্লেখ করেন। বোঝা আর তথ্যের ভাণ্ডার এক জিনিস নয়। বোঝা হলো সেই ধরার শক্তি, যা দিয়ে মানুষ দেখতে পায় কোনো বিষয় কী দাবি করছে আর ফয়সালা কোথায় গিয়ে পড়া উচিত। এভাবে পড়লে আয়াতটি শুধু তাঁরা দুজন কতটা জানতেন তার প্রশংসা করে না, কীভাবে জানতেন তারও প্রশংসা করে। তবে কুরতুবী কাতাদাতেই থামেন না। তিনি আরও যেসব মত উল্লেখ করেন, সেগুলো আসছে পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Birds, Verdicts and Coats of Mail",
          "bn": "পাখির ভাষা, ফয়সালা ও বর্ম"
        },
        "p": [
          {
            "en": "At-Tabari names the knowledge concretely: it is the knowledge of the speech of birds and beasts, and other things that Allah singled them out to know. Al-Baghawi gives a longer list in a single line: knowledge of judging, the speech of birds and beasts, the subjugation of the devils, and the glorification of the mountains. Their lists anticipate 27:16, where Sulayman announces that they were taught the speech of birds.",
            "bn": "তাবারী জ্ঞানটির নাম দেন সুনির্দিষ্টভাবে: পাখি ও জীবজন্তুর ভাষার জ্ঞান, আর এমন আরও কিছু যা জানার জন্য আল্লাহ তাঁদের বিশেষভাবে বেছে নিয়েছিলেন। বাগাভী এক লাইনেই আরও লম্বা তালিকা দেন: বিচার-ফয়সালার জ্ঞান, পাখি ও জীবজন্তুর ভাষা, শয়তানদের বশীভূত করা আর পাহাড়ের তাসবীহ। দুজনের তালিকাই আগাম ইঙ্গিত দেয় ২৭:১৬ আয়াতের দিকে, যেখানে সুলাইমান (আঃ) ঘোষণা করেন যে তাঁদের পাখির ভাষা শেখানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi, after Qatada, records two further views under it is said. One holds that the knowledge was of religion, of judgement and of other things, as Allah says of Dawud in 21:80, and We taught him the making of coats of mail for you. The other holds that it was the craft of alchemy. Al-Qurtubi calls that view shadhdh, aberrant, and sets against it what he holds Allah actually gave them: prophethood, succession in the land, and the Zabur. A gift that comes in one word is not left open to any meaning a reader likes.",
            "bn": "কাতাদার পর কুরতুবী 'বলা হয়েছে' বলে আরও দুটি মত আনেন। একটি মতে জ্ঞানটি ছিল দ্বীনের, বিচারের এবং আরও কিছু বিষয়ের। যেমন ২১:৮০ আয়াতে আল্লাহ দাঊদ (আঃ) সম্পর্কে বলেন, আর আমি তাঁকে তোমাদের জন্য বর্ম তৈরির কৌশল শিখিয়েছিলাম। অন্য মতে সেটা ছিল কিমিয়া বা আলকেমি। এ মতকে কুরতুবী বলেন শায, অর্থাৎ বিচ্ছিন্ন ও অগ্রহণযোগ্য। এর বিপরীতে তিনি বলেন, আল্লাহ তাঁদের যা দিয়েছিলেন তা হলো নবুওয়ত, পৃথিবীতে খিলাফত আর যাবুর। এক শব্দে দেওয়া দানকে তাই পাঠকের যেমন খুশি তেমন অর্থে ছেড়ে দেওয়া হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the broad line. The knowledge was, it says, the special knowledge given to prophets about their functions and obligations as prophets, and it may also include other sciences and arts, as Dawud (AS) was given the art of making armour. Set side by side, these lists widen one another more than they compete. Understanding, judgement, the speech of birds, a craft of the hands, prophethood and a scripture: the single indefinite word holds all of them, and al-Qurtubi's one rejection marks where its edge lies.",
            "bn": "মাআরিফুল কুরআন বিস্তৃত পথ ধরে। এর মতে, এ জ্ঞান ছিল নবীদের বিশেষ জ্ঞান, নবী হিসেবে তাঁদের দায়িত্ব ও কর্তব্য সম্পর্কে। সঙ্গে অন্য বিদ্যা ও শিল্পও এর মধ্যে পড়তে পারে, যেমন দাঊদ (আঃ)-কে বর্ম বানানোর শিল্প দেওয়া হয়েছিল। তালিকাগুলো পাশাপাশি রাখলে দেখা যায়, এরা একে অপরের সঙ্গে প্রতিযোগিতা করে না, বরং পরিসর বাড়ায়। বোঝার ক্ষমতা, বিচার, পাখির ভাষা, হাতের কারিগরি, নবুওয়ত আর আসমানি কিতাব, সবই ধরে আছে ওই একটি অনির্দিষ্ট শব্দ। আর কুরতুবীর একমাত্র নাকচ দেখিয়ে দেয় তার সীমা কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise as the First Reply",
          "bn": "প্রথম জবাব হামদ"
        },
        "p": [
          {
            "en": "Wa-qala: and the two of them said. The verb is dual, and the verse gives no gap between the gift and the words. As-Sa'di describes them speaking as men giving thanks to their Lord for His greatest favour, His teaching them. The Muyassar, in its plain paraphrase, adds one verb the verse leaves unspoken: We gave Dawud and Sulayman knowledge, and they acted on it, and they said, praise be to Allah who favoured us by this. In that paraphrase the praise follows practice, and the knowledge it thanks for is knowledge already put to work.",
            "bn": "ওয়া কালা: আর তাঁরা দুজন বললেন। ক্রিয়াটি দ্বিবচন, আর দান ও কথার মাঝে আয়াত কোনো ফাঁক রাখে না। সা'দীর বর্ণনায় তাঁরা কথাটি বলছিলেন রবের সবচেয়ে বড় অনুগ্রহের শুকরিয়া হিসেবে, আর সে অনুগ্রহ হলো তাঁদের শিক্ষা দেওয়া। মুয়াসসার তার সহজ ব্যাখ্যায় এমন একটি ক্রিয়া যোগ করে, যা আয়াতে উচ্চারিত নেই: আমি দাঊদ ও সুলাইমানকে জ্ঞান দিয়েছিলাম, আর তাঁরা সে অনুযায়ী আমল করেছিলেন, এবং বলেছিলেন, সব প্রশংসা আল্লাহর, যিনি এর দ্বারা আমাদের মর্যাদা দিয়েছেন। এ ব্যাখ্যায় হামদ আসে আমলের পরে। যে জ্ঞানের জন্য শুকরিয়া, তা আগেই কাজে লাগানো হয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir then relays a report from Ibn Abi Hatim, who introduces it with the words it was mentioned from, through Ibrahim ibn Yahya ibn Tammam, his father and his grandfather. 'Umar ibn 'Abd al-'Aziz wrote that Allah never grants a servant a favour for which he praises Allah, except that his praise is better than the favour itself. Even if you knew that only from the revealed Book of Allah, he went on, and he quoted this verse.",
            "bn": "এরপর ইবন কাসীর ইবন আবী হাতিমের সূত্রে একটি বর্ণনা আনেন। ইবন আবী হাতিম বর্ণনাটি শুরু করেন 'উল্লেখ করা হয়েছে' কথাটি দিয়ে, ইবরাহীম ইবন ইয়াহইয়া ইবন তাম্মাম থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে। উমর ইবন আবদুল আযীয লিখেছিলেন, আল্লাহ কোনো বান্দাকে কোনো নেয়ামত দেন আর সে তার জন্য আল্লাহর হামদ করে, তাহলে তার সেই হামদ নেয়ামতের চেয়ে উত্তম হয়ে যায়। এ কথা যদি কেবল আল্লাহর নাযিল করা কিতাব থেকেও জানতে, তিনি লিখলেন, তারপর এ আয়াতটি উদ্ধৃত করলেন।"
          },
          {
            "en": "'Umar ibn 'Abd al-'Aziz closed with a question: and what favour is better than what Dawud and Sulayman were given? The rest follows. If the knowledge given to two prophets is among the greatest of favours, and if the praise that answers a favour outranks the favour, then the sentence they spoke was worth more than all they had received. The verse, on this reading, records the gift in one word and the reply in a full sentence, and the reply is the greater of the two.",
            "bn": "উমর ইবন আবদুল আযীয তাঁর কথা শেষ করেন একটি প্রশ্ন দিয়ে: দাঊদ ও সুলাইমান (আঃ)-কে যা দেওয়া হয়েছিল, তার চেয়ে উত্তম নেয়ামত আর কী আছে? বাকিটা এমনিই বেরিয়ে আসে। দুই নবীকে দেওয়া জ্ঞান যদি সবচেয়ে বড় নেয়ামতের একটি হয়, আর নেয়ামতের জবাবে করা হামদ যদি নেয়ামতের চেয়েও উঁচু হয়, তবে তাঁদের মুখের ওই বাক্যটির মূল্য তাঁদের পাওয়া সবকিছুর চেয়ে বেশি। এ পাঠে আয়াতটি দানের কথা বলে এক শব্দে, আর জবাবের কথা পুরো এক বাক্যে। দুটির মধ্যে জবাবটিই বড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Many, and Not Every One",
          "bn": "বহুজনের উপর, সবার উপর নয়"
        },
        "p": [
          {
            "en": "Their words carry a restraint that is easy to read past: 'ala kathirin, over many. At-Tabari paraphrases the sentence with two limits. Dawud and Sulayman said, in his wording, praise be to Allah who favoured us by the knowledge He singled us out with, beyond the rest of His creation of the children of Adam in this time of ours, over many of His believing servants in our age. In at-Tabari's reading the comparison is bounded twice, once by the word many and once by their own generation.",
            "bn": "তাঁদের কথায় এমন এক সংযম আছে, যা সহজেই চোখ এড়িয়ে যায়: আলা কাসীরিন, বহুজনের উপর। তাবারী বাক্যটির ব্যাখ্যায় দুটি সীমা টানেন। তাঁর ভাষায় দাঊদ ও সুলাইমান (আঃ) বলেছিলেন, সব প্রশংসা আল্লাহর, যিনি আমাদের বিশেষভাবে দেওয়া জ্ঞানের দ্বারা আমাদের এই যুগের সমস্ত আদমসন্তানের মধ্যে, আমাদের এই কালের বহু মুমিন বান্দার উপর মর্যাদা দিয়েছেন। তাবারীর পাঠে তুলনাটি দুবার বাঁধা। একবার 'বহু' শব্দ দিয়ে, আরেকবার তাঁদের নিজেদের প্রজন্ম দিয়ে।"
          },
          {
            "en": "As-Sa'di explains the word many by a ladder. The believers, he writes, are of four ranks without doubt: the righteous, above them the martyrs, above them the truthful, and above them the prophets. Dawud and Sulayman are among the elite of the messengers, though below the rank of those of firm resolve, yet they are among the noble and excellent messengers whom Allah praised highly in His Book. On his reading the word many is simply accurate. There were messengers above them, those of firm resolve, and the two said as much in their own praise.",
            "bn": "'বহু' শব্দটি সা'দী বোঝান একটি সিঁড়ি দিয়ে। তিনি লেখেন, মুমিনদের নিঃসন্দেহে চারটি স্তর: সালিহীন বা নেককার, তাঁদের উপরে শহীদগণ, তাঁদের উপরে সিদ্দীকগণ, আর সবার উপরে নবীগণ। দাঊদ ও সুলাইমান (আঃ) রাসূলদের বিশিষ্টজনদের অন্তর্ভুক্ত, যদিও উলুল আযম রাসূলদের স্তরের নিচে। তবু তাঁরা সেই সম্মানিত ও শ্রেষ্ঠ রাসূলদের একজন, যাঁদের কথা আল্লাহ তাঁর কিতাবে উঁচু প্রশংসার সঙ্গে উল্লেখ করেছেন। তাঁর পাঠে 'বহু' শব্দটি একেবারে যথাযথ। তাঁদের উপরেও রাসূল ছিলেন, উলুল আযম রাসূলগণ, আর নিজেদের হামদেই দুজন সে কথা স্বীকার করেছেন।"
          },
          {
            "en": "Neither commentator draws a lesson in modesty from the word many itself, but the words carry that lesson anyway. Two prophets, with a kingdom, the speech of birds and hosts of jinn under command, chose a sentence that leaves room above them. They also named themselves by a modest title. As-Sa'di says they praised Allah for making them among the believers, the people of felicity, and among their elite. The phrase they used is 'ibadihi al-mu'minin, His believing servants. Whatever else they were, the first thing they called themselves was servants.",
            "bn": "দুই মুফাসসিরের কেউই 'বহু' শব্দ থেকে সরাসরি বিনয়ের শিক্ষা টানেননি, তবু শব্দগুলো নিজেরাই সে উপদেশ বহন করে। দুজন নবী, যাঁদের ছিল রাজত্ব, পাখির ভাষার জ্ঞান আর জিনদের বাহিনী, তাঁরা বেছে নিলেন এমন এক বাক্য যা তাঁদের উপরে জায়গা খালি রাখে। নিজেদের পরিচয়ও দিলেন সাদামাটা এক নামে। সা'দী বলেন, আল্লাহ তাঁদের মুমিনদের অন্তর্ভুক্ত করেছেন, সৌভাগ্যবানদের দলে রেখেছেন, এমনকি তাঁদের বিশিষ্টজনদের মধ্যে রেখেছেন, এজন্য তাঁরা হামদ করেছেন। তাঁদের ব্যবহৃত শব্দ ইবাদিহিল মুমিনীন, তাঁর মুমিন বান্দারা। আর যা-ই হোন, নিজেদের প্রথম পরিচয় তাঁরা দিয়েছেন বান্দা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Gift Traced to Its Giver",
          "bn": "প্রতিটি দানের উৎস দাতা"
        },
        "p": [
          {
            "en": "As-Sa'di draws the general lesson himself. This, he writes, is the mark of a servant's felicity: that he be thankful to Allah for His favours in religion and in the world, and that he see every favour as coming from his Lord. Then he does not boast of them or grow pleased with himself because of them. Rather, he sees that they lay on him a debt of much gratitude. The sentence of the two prophets is that attitude spoken aloud.",
            "bn": "সাধারণ শিক্ষাটি সা'দী নিজেই বের করে আনেন। তিনি লেখেন, বান্দার সৌভাগ্যের আলামত এই যে, সে দ্বীন ও দুনিয়ার নেয়ামতের জন্য আল্লাহর শুকরিয়া আদায় করবে, আর প্রতিটি নেয়ামতকে দেখবে তার রবের পক্ষ থেকে আসা দান হিসেবে। তখন সে এগুলো নিয়ে গর্ব করে না, নিজের উপর মুগ্ধও হয় না। বরং দেখে, এগুলো তার কাঁধে অনেক শুকরিয়ার ঋণ চাপিয়ে দিয়েছে। দুই নবীর বাক্যটি সেই মনোভাবেরই মুখে উচ্চারিত রূপ।"
          },
          {
            "en": "The verse before held up the opposite picture. Pharaoh's people rejected the signs zulman wa-'uluwwan, out of wrongdoing and haughtiness, and 'uluww is the urge to rise above others. Dawud and Sulayman had far more power to rise above others, and they spent their words lowering themselves before their Lord. Verse 27:14 describes Pharaoh's people as the text describes them, and it licenses nothing against any living person or community. The contrast is held up for the hearer to examine in himself.",
            "bn": "আগের আয়াতে ছিল এর উল্টো ছবি। ফেরাউনের কওম নিদর্শনগুলো অস্বীকার করেছিল জুলমান ওয়া উলুওয়ান, জুলুম ও অহংকারের বশে। উলুও মানে অন্যদের ছাড়িয়ে উপরে ওঠার তাড়না। অন্যদের উপরে ওঠার ক্ষমতা দাঊদ ও সুলাইমান (আঃ)-এর হাতে ছিল অনেক বেশি, অথচ তাঁরা নিজেদের কথা খরচ করলেন রবের সামনে নিজেদের নত করতে। ফেরাউনের কওম সম্পর্কে ২৭:১৪ আয়াত কেবল সেটুকুই বলে যা কুরআনের ভাষ্যে আছে। আজকের কোনো ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। তুলনাটি রাখা হয়েছে, যাতে শ্রোতা নিজের ভেতরে তা পরখ করে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Learned Stand",
          "bn": "জ্ঞানীদের আসন কোথায়"
        },
        "p": [
          {
            "en": "The Muyassar ends with a single sentence of comment: the verse contains evidence of the nobility of knowledge and the elevation of its people. Al-Qurtubi says the same at greater length. The verse is proof of the nobility of knowledge, the eminence of its place and the precedence of its bearers, and the favour of knowledge is among the greatest of favours and the most generous of portions. Whoever is given it, he adds, has been given a favour over many of Allah's believing servants, and he cites 58:11: Allah raises by degrees those of you who believe and those given knowledge.",
            "bn": "মুয়াসসার শেষ করে একটিমাত্র মন্তব্যে: আয়াতটিতে জ্ঞানের মর্যাদা আর জ্ঞানীদের উচ্চ অবস্থানের প্রমাণ আছে। কুরতুবী একই কথা বলেন আরও বিস্তারে। তাঁর মতে আয়াতটি জ্ঞানের মর্যাদা, তার স্থানের উচ্চতা আর তার বাহকদের অগ্রাধিকারের প্রমাণ। জ্ঞানের নেয়ামত সবচেয়ে বড় নেয়ামতগুলোর একটি, সবচেয়ে উদার ভাগগুলোর একটি। তিনি যোগ করেন, যাকে তা দেওয়া হয়েছে, তাকে আল্লাহর বহু মুমিন বান্দার উপর মর্যাদা দেওয়া হয়েছে। এরপর তিনি ৫৮:১১ আয়াত উদ্ধৃত করেন: তোমাদের মধ্যে যারা ঈমান এনেছে আর যাদের জ্ঞান দেওয়া হয়েছে, আল্লাহ তাদের মর্যাদায় উন্নীত করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi, notes that among all the graces of the two, knowledge is mentioned first, a clear hint that it stands above the rest. As-Sa'di observes that after praising the two together, Allah singled out Sulayman for his great kingdom, and so the next verse says Sulayman inherited Dawud. Ibn Kathir, in the abridged English, reads that inheritance as kingship and prophethood, not wealth, since an inheritance of wealth would not have singled Sulayman out from among Dawud's sons. That verse has its own page.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর বরাতে বলে, দুজনের সব নেয়ামতের মধ্যে জ্ঞানের কথা এসেছে সবার আগে। এ এক স্পষ্ট ইঙ্গিত যে জ্ঞানের স্থান বাকি সবকিছুর উপরে। সা'দী লক্ষ করেন, দুজনের একত্র প্রশংসার পর আল্লাহ সুলাইমান (আঃ)-কে আলাদা করে তাঁর বিশাল রাজত্বের কথা বলেছেন। তাই পরের আয়াতে আসে, সুলাইমান দাঊদের উত্তরাধিকারী হলেন। সংক্ষিপ্ত ইংরেজি ইবন কাসীরে এ উত্তরাধিকার মানে রাজত্ব ও নবুওয়ত, সম্পদ নয়। কারণ সম্পদের উত্তরাধিকার হলে দাঊদ (আঃ)-এর পুত্রদের মধ্যে কেবল সুলাইমানকে আলাদা করে বলা হতো না। সে আয়াতের আলোচনা আলাদা জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs Who Inherit No Coin",
          "bn": "যে উত্তরাধিকারে দিনার নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A general narration, which none of them ties to it, speaks to its theme. Abu Dawud (3641) records that Kathir ibn Qays was sitting with Abu al-Darda' in the mosque of Damascus when a man arrived from the city of the Messenger ﷺ, saying he had come for one hadith alone. Abu al-Darda' said he heard the Messenger of Allah ﷺ say: \"If anyone travels on a road in search of knowledge, Allah will cause him to travel on one of the roads of Paradise.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা আয়াতের বিষয়ের সঙ্গে মেলে, যদিও কোনো মুফাসসির একে এ আয়াতের সঙ্গে জোড়েননি। আবু দাউদ (৩৬৪১) বর্ণনা করেন, কাসীর ইবন কায়স দামেশকের মসজিদে আবুদ দারদা (রাঃ)-এর সঙ্গে বসে ছিলেন। তখন রাসূল ﷺ-এর শহর থেকে এক লোক এসে বলল, সে কেবল একটি হাদীসের জন্য এসেছে, আর কোনো কাজে নয়। আবুদ দারদা (রাঃ) বললেন, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: \"যে ব্যক্তি জ্ঞানের খোঁজে কোনো পথে চলে, আল্লাহ তাকে জান্নাতের পথগুলোর একটি পথে চালান।"
          },
          {
            "en": "The angels will lower their wings in their great pleasure with one who seeks knowledge, the inhabitants of the heavens and the Earth and the fish in the deep waters will ask forgiveness for the learned man. The superiority of the learned man over the devout is like that of the moon, on the night when it is full, over the rest of the stars. The learned are the heirs of the Prophets, and the Prophets leave neither dinar nor dirham, leaving only knowledge, and he who takes it takes an abundant portion.\"",
            "bn": "জ্ঞান অন্বেষণকারী একজনের প্রতি সন্তুষ্টিতে ফেরেশতারা তাদের ডানা বিছিয়ে দেন। আসমান ও জমিনে যারা আছে, এমনকি পানির গভীরে মাছেরাও, আলিমের জন্য মাগফিরাত চায়। আবিদের উপর আলিমের শ্রেষ্ঠত্ব যেমন পূর্ণিমার রাতে বাকি সব তারার উপর চাঁদের শ্রেষ্ঠত্ব। আলিমরা নবীদের উত্তরাধিকারী। নবীরা দিনার বা দিরহাম উত্তরাধিকার হিসেবে রেখে যাননি, রেখে গেছেন কেবল জ্ঞান। যে তা গ্রহণ করল, সে বিপুল অংশ লাভ করল।\""
          },
          {
            "en": "Abu Dawud adds no comment after it. At-Tirmidhi records the same hadith (2682) by another chain and remarks that he knows it only through 'Asim ibn Raja' ibn Haywa, that this chain of his is not connected in his view, and that the version through al-Walid ibn Jamil from Kathir ibn Qays is more correct. It is held here with that caution. Its last line sits naturally beside a verse in which two prophet-kings give thanks for knowledge, and name no other part of their kingdom.",
            "bn": "আবু দাউদ এর পরে নিজে কোনো মন্তব্য করেননি। তিরমিযী একই হাদীস (২৬৮২) অন্য সনদে বর্ণনা করেন। তিনি বলেন, আসিম ইবন রাজা ইবন হাইওয়ার সূত্র ছাড়া তিনি এটি জানেন না, তাঁর নিজের এ সনদটি তাঁর বিচারে মুত্তাসিল নয়, আর আল-ওয়ালীদ ইবন জামীল থেকে কাসীর ইবন কায়স হয়ে আসা বর্ণনাটি বেশি সঠিক। তাই হাদীসটি এখানে সেই সতর্কতা মাথায় রেখেই আনা হলো। এর শেষ বাক্যটি স্বাভাবিকভাবেই মেলে এমন এক আয়াতের সঙ্গে, যেখানে নবী ও বাদশাহ দুজন শুকরিয়া জানান কেবল জ্ঞানের জন্য, রাজত্বের আর কোনো অংশের নাম নেন না।"
          }
        ]
      }
    ]
  },
  "27:16": {
    "sections": [
      {
        "h": {
          "en": "Two Names, Then One",
          "bn": "দুই নামের পর এক নাম"
        },
        "p": [
          {
            "en": "Wa-waritha Sulaymanu Dawud: and Sulayman inherited Dawud. The verse before gave knowledge to both and let both praise Allah; now a single name holds the sentence. What follows has four parts: an inheritance stated in three words, an address to the people, two gifts announced in the plural, and a verdict on all of it, inna hadha la-huwa al-fadl al-mubin, this indeed is the evident bounty. Then 27:17 shows the result: and gathered for Sulayman were his hosts of jinn and men and birds.",
            "bn": "ওয়া ওয়ারিসা সুলাইমানু দাঊদ: আর সুলাইমান দাঊদের উত্তরাধিকারী হলেন। আগের আয়াতে জ্ঞানও ছিল দুজনের, প্রশংসাও দুজনের। এবার বাক্যে একটিই নাম। এরপর আয়াতের চারটি ভাগ। প্রথমে তিনটি শব্দে উত্তরাধিকারের খবর, তারপর মানুষের প্রতি সম্বোধন। এরপর বহুবচনে দুটি নিয়ামতের ঘোষণা, আর শেষে সব কিছুর উপর এক রায়: ইন্না হাযা লাহুয়াল ফাদলুল মুবীন, নিশ্চয়ই এ হলো সুস্পষ্ট অনুগ্রহ। পরের আয়াত ২৭:১৭ দেখায় এর ফল: আর সুলাইমানের জন্য সমবেত করা হলো তাঁর বাহিনী, জিন, মানুষ ও পাখিদের থেকে।"
          },
          {
            "en": "The verse names no object for the inheritance: not a house, a treasury or a throne. 27:15 has just named knowledge as the gift the two shared, and the verses after it show a kingdom, an army and a bird sent on errands. The commentators ask what passed from father to son that the rest of the family did not receive, and they do not all answer alike.",
            "bn": "উত্তরাধিকারে ঠিক কী এল, আয়াত তার নাম বলে না। ঘর, কোষাগার বা সিংহাসন, কোনোটারই উল্লেখ নেই। ইঙ্গিত মেলে আশপাশের আয়াতে। ২৭:১৫ সবে জানিয়েছে, দুজনের মিলিত নিয়ামত ছিল জ্ঞান। আর এর পরের আয়াতগুলোতে দেখা যায় রাজ্য, সেনাবাহিনী, আর খবর আনতে পাঠানো এক পাখি। ব্যাখ্যাকারেরা খোঁজেন, পরিবারের বাকিরা যা পায়নি, পিতা থেকে পুত্রের হাতে এমন কী গেল। আর তাঁদের উত্তর সবখানে এক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Passed to the Son",
          "bn": "পুত্রের হাতে যা এল"
        },
        "p": [
          {
            "en": "Ibn Kathir answers in a phrase: in kingship and prophethood, fi al-mulk wa-n-nubuwwa. At-Tabari answers with knowledge and kingship. Sulayman inherited from his father, he writes, the knowledge Allah had given Dawud in his lifetime and the kingship He had singled him out with over the rest of his people, and Allah made it his after his father, duna sa'iri waladi abihi, to the exclusion of his father's other children. The Muyassar names three: prophethood, knowledge and kingship.",
            "bn": "ইবন কাসীরের উত্তর ছোট একটি বাক্যাংশে: রাজত্বে ও নবুওয়াতে, ফিল মুলকি ওয়ান নুবুওয়াহ। তাবারীর উত্তর জ্ঞান আর রাজত্ব। তিনি লেখেন, আল্লাহ দাঊদ (আঃ)-কে জীবদ্দশায় যে জ্ঞান দিয়েছিলেন, আর কওমের সবার মধ্যে কেবল তাঁকে যে রাজত্ব দিয়েছিলেন, সুলাইমান (আঃ) পিতার কাছ থেকে তা-ই পেলেন। পিতার পরে আল্লাহ তা তাঁকেই দিলেন, দূনা সাইরি ওয়ালাদি আবীহি, অর্থাৎ পিতার অন্য সন্তানদের বাদ দিয়ে। মুয়াসসার তিনটির নাম নেয়: নবুওয়াত, জ্ঞান ও রাজত্ব।"
          },
          {
            "en": "Al-Baghawi gives the same three, to the exclusion of Dawud's other children, and adds that Sulayman was given the kingship Dawud had been given, with more besides: the wind and the devils made subject to him. As-Sa'di names knowledge and prophethood, so that his father's knowledge was joined to his own. Perhaps, he says, Sulayman learned his father's knowledge on top of what he already had in Dawud's day, as shown earlier in fa-fahhamnaha Sulayman (21:79).",
            "bn": "বাগাভীও এই তিনটির কথা বলেন, দাঊদ (আঃ)-এর অন্য সন্তানদের বাদ দিয়ে। তিনি যোগ করেন, দাঊদ (আঃ)-কে যে রাজত্ব দেওয়া হয়েছিল সুলাইমান (আঃ) তা পেলেন, সঙ্গে আরও কিছু: বাতাস আর শয়তানদের তাঁর অধীন করে দেওয়া হলো। সা'দী বলেন জ্ঞান আর নবুওয়াতের কথা। এতে পিতার জ্ঞান এসে মিশল পুত্রের নিজের জ্ঞানের সঙ্গে। তাঁর ধারণা, পিতার জীবদ্দশাতেই সুলাইমান (আঃ)-এর নিজের যে জ্ঞান ছিল, তার উপর হয়তো তিনি পিতার জ্ঞানও শিখে নিয়েছিলেন। সেই আগের জ্ঞানের কথা এসেছে ফাফাহহামনাহা সুলাইমান (২১:৭৯) আয়াতে।"
          },
          {
            "en": "Ibn al-'Arabi, cited by al-Qurtubi, names wisdom and prophethood: Allah singled Sulayman out with the wisdom and prophethood that had been Dawud's, and added from His bounty a kingdom befitting no one after him (38:35). The lists overlap without matching. In their glosses on this word, Ibn Kathir does not name knowledge and as-Sa'di does not name kingship. What every list holds is something a father cannot divide among his sons.",
            "bn": "কুরতুবী ইবনুল আরাবীর যে কথা আনেন, তাতে নিয়ামতটি হিকমাহ ও নবুওয়াত। দাঊদ (আঃ)-এর হিকমাহ ও নবুওয়াত দিয়ে আল্লাহ সুলাইমান (আঃ)-কে বিশেষিত করলেন, আর নিজ অনুগ্রহে বাড়িয়ে দিলেন এমন রাজত্ব, যা তাঁর পরে আর কারও জন্য শোভা পায় না (৩৮:৩৫)। তালিকাগুলো একটা আরেকটার সঙ্গে মেলে, তবে হুবহু নয়। এই শব্দের ব্যাখ্যায় ইবন কাসীর জ্ঞানের নাম নেন না, সা'দী নেন না রাজত্বের নাম। তবু প্রতিটি তালিকায় যা আছে, পিতা তা ছেলেদের মধ্যে ভাগ করে দিতে পারেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nineteen Sons, a Hundred Wives",
          "bn": "উনিশ সন্তান, এক শ স্ত্রী"
        },
        "p": [
          {
            "en": "Why not property? The commentators argue from the size of the family. Al-Kalbi, in al-Qurtubi, says Dawud had nineteen children, and from among them Sulayman inherited his prophethood and his kingship; had it been an inheritance of wealth, all his children would have shared in it equally. Ibn al-'Arabi says the same: an inheritance of wealth would have been divided by their number. Al-Baghawi and Ma'arif al-Qur'an give the figure as nineteen sons.",
            "bn": "সম্পদ নয় কেন? ব্যাখ্যাকারেরা যুক্তি টানেন পরিবারের আকার থেকে। কুরতুবীতে কালবী বলেন, দাঊদ (আঃ)-এর উনিশটি সন্তান ছিল, আর তাদের মধ্য থেকে সুলাইমান (আঃ) পেলেন তাঁর নবুওয়াত ও রাজত্ব। সম্পদের উত্তরাধিকার হলে সব সন্তান তাতে সমান অংশ পেত। ইবনুল আরাবীও একই কথা বলেন: সম্পদ হলে তা মাথাপিছু ভাগ হয়ে যেত। বাগাভী আর মাআরিফুল কুরআনে সংখ্যাটা উনিশ ছেলে।"
          },
          {
            "en": "Ibn Kathir reaches the same point from another figure. Dawud had a hundred wives, he says, so had wealth been meant, Sulayman would not have been singled out from among Dawud's children. Ibn Kathir then gives the reason property was not meant at all: the wealth of prophets is not inherited, as the Messenger of Allah ﷺ said. He and al-Qurtubi both cite the saying in a wording that speaks of the prophets as a body, and neither names a collection.",
            "bn": "ইবন কাসীর একই জায়গায় পৌঁছান আরেকটি সংখ্যা ধরে। তিনি বলেন, দাঊদ (আঃ)-এর এক শ স্ত্রী ছিলেন। তাই সম্পদ বোঝানো হলে তাঁর সন্তানদের মধ্যে কেবল সুলাইমান (আঃ)-কে আলাদা করা হতো না। এরপর ইবন কাসীর মূল কারণটা দেন: নবীদের সম্পদের উত্তরাধিকার হয় না, যেমনটা রাসূলুল্লাহ ﷺ বলেছেন। তিনি ও কুরতুবী দুজনেই কথাটি আনেন এমন শব্দে, যেখানে নবীদের এক দল হিসেবে উল্লেখ করা হয়েছে। কেউই কোনো হাদীসগ্রন্থের নাম দেন না।"
          },
          {
            "en": "The form confirmed here is al-Bukhari's. He records (6727) from 'A'isha that the Prophet ﷺ said: \"Our (Apostles') property should not be inherited, and whatever we leave, is to be spent in charity.\" It stands in his Sahih. Ma'arif adds the narration that calls scholars the heirs of the prophets; 27:15 treats it, with at-Tirmidhi's caution about its chain. Ibn Kathir also relays from Ahmad, through Abu Hurayra, a report raised to the Prophet ﷺ on Dawud's death and the birds; the text gives no grading, and nothing here rests on it.",
            "bn": "এখানে যাচাই করা রূপটি বুখারীর। তিনি (৬৭২৭) আয়িশা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"লা নূরাসু, মা তারাকনা সাদাকাহ: আমাদের উত্তরাধিকার হয় না, আমরা যা রেখে যাই তা সাদাকা।\" (আমাদের অনুবাদ) হাদীসটি তাঁর সহীহ গ্রন্থে আছে। মাআরিফুল কুরআন সেই বর্ণনাটিও আনে, যাতে আলেমদের নবীদের ওয়ারিস বলা হয়েছে। ২৭:১৫ আয়াতের আলোচনায় তা এসেছে, সনদ নিয়ে তিরমিযীর সতর্কতাসহ। ইবন কাসীর ইমাম আহমাদ থেকে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনাও আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো, দাঊদ (আঃ)-এর মৃত্যু আর পাখিদের প্রসঙ্গে। যে পাঠ দেখা হয়েছে তাতে এর কোনো মান বলা নেই, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Inheritance in a Loose Sense",
          "bn": "রূপক অর্থে মীরাস"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records a looser reading. Ibn 'Atiyya writes that Dawud was a king, and Sulayman inherited his kingship and his rank in prophethood: it came to him after his father's death, and so it was called inheritance tajawwuzan, by extension of the word. He then suggests that the saying about prophets not being inherited from may describe their usual way, even though one of them, Zakariyya (AS) on the best-known view, had his property inherited.",
            "bn": "কুরতুবী আরেকটি ঢিলেঢালা পাঠও তুলে ধরেন। ইবন আতিয়্যা লেখেন, দাঊদ (আঃ) ছিলেন বাদশাহ, আর সুলাইমান (আঃ) পেলেন তাঁর রাজত্ব আর নবুওয়াতে তাঁর মর্যাদা। পিতার মৃত্যুর পর এসব তাঁর হাতে এসেছে, তাই একে উত্তরাধিকার বলা হয়েছে তাজাওউযান, শব্দের প্রসারিত অর্থে। এরপর তিনি একটি সম্ভাবনার কথা বলেন। নবীদের উত্তরাধিকার না হওয়ার কথাটি হয়তো তাঁদের সাধারণ রীতির বর্ণনা। যদিও সবচেয়ে প্রসিদ্ধ মত অনুযায়ী তাঁদের একজন, যাকারিয়া (আঃ), এমন ছিলেন যাঁর সম্পদের উত্তরাধিকার হয়েছিল।"
          },
          {
            "en": "He illustrates from ordinary speech. A man may say: we Muslims, worship keeps us busy, meaning that is true of most of us; and Sibawayh relates: we Arabs are the most hospitable of people. Al-Qurtubi answers him directly. He has dealt with this in Surah Maryam, he says, and the sound view is the first, because the hadith is general and nothing is taken out of it without evidence. Both positions are left here as they stand.",
            "bn": "তিনি উদাহরণ দেন সাধারণ কথাবার্তা থেকে। কেউ বলতে পারে: আমরা মুসলিমরা, ইবাদতই আমাদের ব্যস্ত রাখে। উদ্দেশ্য, আমাদের বেশির ভাগের অবস্থা এমন। সিবাওয়াইহও একটি বাক্য বর্ণনা করেছেন: আমরা আরবরা মেহমানদারিতে সবার সেরা। কুরতুবী সরাসরি এর জবাব দেন। তিনি বলেন, সূরা মারইয়ামে বিষয়টি আগেই এসেছে, আর সঠিক মত প্রথমটিই। কারণ হাদীসটি সাধারণ, দলিল ছাড়া এর আওতা থেকে কিছুই বাদ যায় না। দুটি মতই এখানে যেমন আছে তেমন রাখা হলো।"
          },
          {
            "en": "Muqatil, cited by al-Qurtubi and al-Baghawi, weighed the two: Sulayman greater in kingship and sounder in judgement, Dawud more devoted in worship; al-Baghawi's text goes on to call Sulayman thankful for Allah's favours. That weighing is Muqatil's. The verse before gives knowledge and the same praise to both, and this page ranks neither prophet above the other.",
            "bn": "কুরতুবী ও বাগাভী মুকাতিলের একটি তুলনা আনেন: রাজত্বে সুলাইমান (আঃ) দাঊদ (আঃ)-এর চেয়ে বড় ছিলেন, বিচার-ফয়সালাতেও বেশি পারদর্শী। আর ইবাদতে দাঊদ (আঃ) ছিলেন বেশি নিমগ্ন। বাগাভীর পাঠে এরপর আছে, সুলাইমান (আঃ) আল্লাহর নিয়ামতের শোকরগুজার ছিলেন। এ মাপজোখ মুকাতিলের। ঠিক আগের আয়াতেই কুরআন দুজনকেই জ্ঞান দিয়েছে, দুজনের মুখেই একই প্রশংসা। এ লেখা কোনো নবীকে অন্যজনের উপরে স্থান দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sounds That Carry Meaning",
          "bn": "যে আওয়াজে অর্থ থাকে"
        },
        "p": [
          {
            "en": "'Ullimna mantiq at-tayr: we have been taught the speech of birds. At-Tabari glosses it as fuhhimna kalamaha, we were made to understand their speech, and explains the word: the birds' sound became for him like a man's speech, since he understood it. Al-Baghawi says their sound is called mantiq because understanding comes from it, as it comes from people's talk. Al-Qurtubi says Allah favoured them by letting them grasp, from the birds' sounds, the meanings in their souls.",
            "bn": "উল্লিমনা মানতিকাত তাইর: আমাদের পাখির ভাষা শেখানো হয়েছে। তাবারী এর ব্যাখ্যা দেন ফুহহিমনা কালামাহা, আমাদের তাদের কথা বুঝিয়ে দেওয়া হয়েছে। শব্দটির কারণও তিনি বলেন: তিনি বুঝতেন বলে পাখির আওয়াজ তাঁর কাছে মানুষের কথার মতোই হয়ে গিয়েছিল। বাগাভী বলেন, পাখির আওয়াজকে মানতিক বলা হয়েছে, কারণ মানুষের কথা থেকে যেমন বোঝা যায়, এ থেকেও তেমনি বোঝা যায়। কুরতুবীর ভাষায়, আল্লাহ তাঁদের উপর অনুগ্রহ করেছেন এভাবে: পাখির আওয়াজ শুনে তাঁরা পাখির মনের ভেতরের অর্থ ধরতে পারতেন।"
          },
          {
            "en": "As-Sa'di points to the scenes that show it: Sulayman understood what the birds said, as when he and the hoopoe spoke back and forth, and as he understood the ant's words to the ants, both still to come in the surah. Ibn Kathir says Allah made him understand what birds say to each other as they fly, and what animals of every kind utter. In each gloss the wonder sits on the hearer's side. The birds kept their own sounds; Sulayman was given to understand them.",
            "bn": "সা'দী সেই দৃশ্যগুলোর দিকে ইঙ্গিত করেন, যেখানে এর প্রমাণ মেলে। পাখিরা যা বলত সুলাইমান (আঃ) তা বুঝতেন। হুদহুদের সঙ্গে তাঁর কথা চালাচালি হয়েছে, পিঁপড়াদের উদ্দেশে এক পিঁপড়ার কথাও তিনি বুঝেছেন। দুটি ঘটনাই সূরার সামনের অংশে আসছে। ইবন কাসীর বলেন, উড়তে উড়তে পাখিরা পরস্পর কী বলে, আর নানা জাতের প্রাণী কী বলে, আল্লাহ সুলাইমান (আঃ)-কে তা বুঝিয়ে দিয়েছিলেন। প্রতিটি ব্যাখ্যায় বিস্ময়টা শ্রোতার দিকে। পাখিরা ডেকেছে নিজেদের আওয়াজেই, আর সুলাইমান (আঃ)-কে দেওয়া হয়েছিল তা বোঝার ক্ষমতা।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both list what each bird was heard saying, through Ka'b, Makhul and Farqad as-Sabakhi; in Ka'b's report the peacock says: as you treat others, so you will be treated. Al-Qurtubi also carries lines on birds raised to the Prophet ﷺ, one from al-Hasan with no Companion named, one from al-Hasan ibn 'Ali with no chain, and ties two birds to a prohibition he attributes to the Prophet ﷺ, naming no collection. Nothing here is built on any of it.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই তালিকা দেন, কোন পাখি কী বলত, কা'ব, মাকহুল আর ফারকাদ সাবাখীর সূত্রে। কা'বের বর্ণনায় যেমন ময়ূর বলে: যেমন আচরণ করবে, তেমন আচরণ পাবে। কুরতুবী পাখি নিয়ে এমন কিছু কথাও আনেন যা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। একটি হাসান থেকে, মাঝে কোনো সাহাবীর নাম নেই। আরেকটি হাসান ইবন আলী থেকে, কোনো সনদ ছাড়া। দুটি পাখির সঙ্গে তিনি নবী ﷺ-এর নামে একটি নিষেধাজ্ঞাও জুড়ে দেন, কোনো হাদীসগ্রন্থের নাম না বলে। এখানে এসবের কোনোটির উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Birds Only, or All That Lives",
          "bn": "শুধু পাখি, নাকি সব প্রাণী"
        },
        "p": [
          {
            "en": "Did the gift cover birds alone? Al-Qurtubi sets out the sides. Qatada and ash-Sha'bi held that it concerned birds only, because the verse says birds, and they counted the ant as a bird, since ants can have wings; ash-Sha'bi said this ant had two. Another party said it covered all animals. Birds are named, on their reading, because they served among Sulayman's troops, shading him from the sun and carrying his errands, so they came up often, while his dealings with other animals were rare.",
            "bn": "নিয়ামতটি কি শুধু পাখির বেলায়? কুরতুবী পক্ষগুলো সাজিয়ে দেন। কাতাদা ও শা'বীর মতে এটা কেবল পাখির ব্যাপার, কারণ আয়াতে পাখির কথাই আছে। পিঁপড়াকেও তাঁরা পাখির মধ্যে ধরেছেন, কেননা পিঁপড়ার ডানা হতে পারে। শা'বী বলেন, এই পিঁপড়াটির দুটি ডানা ছিল। আরেক দলের মতে এ ক্ষমতা ছিল সব প্রাণীর বেলায়। তাঁদের ব্যাখ্যায় পাখির নাম এসেছে, কারণ পাখিরা সুলাইমান (আঃ)-এর বাহিনীতে কাজ করত। রোদে ছায়া দিত, নানা কাজে তাদের পাঠানো হতো, তাই তাদের প্রসঙ্গ বারবার আসত। অন্য প্রাণীর সঙ্গে তাঁর কাজ পড়ত কালেভদ্রে।"
          },
          {
            "en": "Others widen the word itself. Abu Ja'far an-Nahhas says mantiq can apply to what is understood without words, and Allah knows best what He meant. Ibn al-'Arabi is sharper: to say Sulayman knew only the speech of birds is a great shortfall, since people agree he understood even plants, each telling him its name, its use and its harm; so what of animals? Ma'arif al-Qur'an says birds are named because of the hoopoe's story, and the ant shows he understood the rest.",
            "bn": "কেউ কেউ শব্দটিকেই প্রশস্ত করে পড়েন। আবু জা'ফর নাহহাস বলেন, কথা ছাড়াও যা বোঝা যায় তাকেও মানতিক বলা চলে, আর আল্লাহ কী বুঝিয়েছেন তা তিনিই ভালো জানেন। ইবনুল আরাবী আরও কড়া। তাঁর মতে, সুলাইমান (আঃ) কেবল পাখির ভাষা জানতেন বলা মানে বড় এক ঘাটতি। কারণ সবাই একমত, তিনি গাছপালার কথাও বুঝতেন। প্রতিটি গাছ তাঁকে নিজের নাম বলত, আর বলত কিসে তার উপকার, কিসে ক্ষতি। তাহলে প্রাণীর কথা আর কী বলা! মাআরিফুল কুরআন বলে, পাখির নাম এসেছে হুদহুদের ঘটনার কারণে, আর পিঁপড়ার ঘটনা দেখায় তিনি বাকিদের ভাষাও বুঝতেন।"
          },
          {
            "en": "Whether anyone shared the gift, two commentators answer firmly. Ibn Kathir says no other human was given it, as far as we know from what Allah and His Messenger have told. The claim of 'the ignorant and the rabble' that animals spoke like humans before Sulayman he calls speech without knowledge: if everyone heard and understood birds and beasts, naming Sulayman for it would serve no purpose. As-Sa'di says simply that it belonged to no one but Sulayman.",
            "bn": "এ নিয়ামতে আর কেউ শরিক ছিল কি না, এর জবাবে দুজন ব্যাখ্যাকার দৃঢ়। ইবন কাসীর বলেন, আল্লাহ ও তাঁর রাসূলের জানানো খবর থেকে আমরা যতটুকু জানি, আর কোনো মানুষকে এটা দেওয়া হয়নি। কিছু লোক দাবি করে, সুলাইমান (আঃ)-এর আগে প্রাণীরা মানুষের মতোই কথা বলত। তিনি একে বলেন অজ্ঞ ও আমজনতার কথা, জ্ঞানহীন বক্তব্য। সবাই যদি পাখি আর পশুর কথা শুনে বুঝত, তবে এ জন্য সুলাইমান (আঃ)-কে আলাদা করে উল্লেখের কোনো মানে থাকত না। সা'দী সোজা বলেন, এ ক্ষমতা সুলাইমান (আঃ) ছাড়া আর কারও ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Say It Aloud",
          "bn": "সবাইকে শুনিয়ে বলা কেন"
        },
        "p": [
          {
            "en": "Ya ayyuha an-nas, O people: Sulayman does not keep the gift to himself. At-Tabari says he spoke to his people, and al-Qurtubi names them as the Children of Israel, adding that he spoke by way of thanks for Allah's favours. As-Sa'di gives the motive in three phrases: shukran lillah, in thanks to Allah; tabajjuhan bi-ihsanihi, rejoicing in His kindness; and tahadduthan bi-ni'matihi, speaking of His favour. At the verse's end he says Sulayman acknowledged Allah's favour in the most complete way.",
            "bn": "ইয়া আইয়ুহান নাস, হে মানুষেরা: সুলাইমান (আঃ) নিয়ামতের কথা নিজের মধ্যে চেপে রাখেননি। তাবারী বলেন, তিনি কথাটা বলেছিলেন নিজের কওমকে। কুরতুবী তাদের পরিচয় দেন বনী ইসরাঈল বলে, আর যোগ করেন, তিনি বলেছিলেন আল্লাহর নিয়ামতের শোকর হিসেবে। সা'দী উদ্দেশ্যটা বলেন তিনটি শব্দবন্ধে: শুকরান লিল্লাহ, আল্লাহর শোকর হিসেবে; তাবাজ্জুহান বিইহসানিহি, তাঁর অনুগ্রহে আনন্দিত হয়ে; আর তাহাদ্দুসান বিনি'মাতিহি, তাঁর নিয়ামতের কথা বলে। আয়াতের শেষে গিয়ে তিনি বলেন, সুলাইমান (আঃ) আল্লাহর নিয়ামত স্বীকার করেছিলেন সবচেয়ে পূর্ণাঙ্গভাবে।"
          },
          {
            "en": "Speaking of a favour is the language of 93:11: and as for the favour of your Lord, speak of it. What separates it from a boast is where the sentence points. Sulayman's gifts come in passive verbs, 'ullimna and utina, we were taught and we were given, so the Giver is present before His name is spoken, and the last word is fadl, bounty, something given rather than earned. Ibn Kathir's gloss keeps the same direction: this is the plain favour of Allah upon us.",
            "bn": "নিয়ামতের কথা বলা ৯৩:১১ আয়াতের ভাষা: আর তোমার রবের নিয়ামতের কথা বলো। বড়াই থেকে একে আলাদা করে বাক্যটা কোন দিকে ইশারা করে, সেটা। সুলাইমান (আঃ)-এর ক্রিয়াগুলোতে দাতার নাম নেই: উল্লিমনা আর উতীনা, আমাদের শেখানো হয়েছে, আমাদের দেওয়া হয়েছে। নাম মুখে আসার আগেই তাই দাতা উপস্থিত। আর শেষ শব্দটি ফাদল, অনুগ্রহ, যা অর্জন নয়, দান। ইবন কাসীরের ব্যাখ্যাও একই দিকে যায়: এ আমাদের উপর আল্লাহর সুস্পষ্ট অনুগ্রহ।"
          },
          {
            "en": "Why 'we', when he was one man? Ma'arif al-Qur'an calls it a regal idiom, used to impress his subjects so that they would not grow slack in obeying Allah and in following him. Ma'arif draws a ruling from it: rulers and officials may speak of themselves in the plural among those they govern, for the dignity of the office, provided it is not from arrogance. The 'we' upheld the office; the verbs still gave the credit away.",
            "bn": "তিনি একা মানুষ, তবু 'আমরা' কেন? মাআরিফুল কুরআন বলে, এটা রাজকীয় বাকরীতি। উদ্দেশ্য ছিল প্রজাদের মনে প্রভাব ফেলা, যাতে আল্লাহর আনুগত্যে আর তাঁর অনুসরণে তারা ঢিলেমি না করে। মাআরিফুল কুরআন এ থেকে একটি বিধানও বের করে: শাসক ও দায়িত্বশীলেরা অধীনদের মাঝে পদের মর্যাদার খাতিরে নিজেদের বেলায় বহুবচন ব্যবহার করতে পারেন, শর্ত হলো তা অহংকার থেকে হবে না। 'আমরা' তুলে ধরেছে পদের মর্যাদা, আর ক্রিয়াগুলো কৃতিত্ব দিয়ে দিয়েছে দাতাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything a Kingdom Needs",
          "bn": "রাজ্য চালাতে যা লাগে"
        },
        "p": [
          {
            "en": "Wa-utina min kulli shay': and we have been given from everything. Ibn Kathir reads it as all that a king needs, and the Muyassar as all that need calls for. Ma'arif al-Qur'an says kull here is not universal but tied to a purpose, the things a government needs. At-Tabari reads it as every kind of good thing. Al-Baghawi says it means what is given to prophets and kings, and reports Ibn 'Abbas: the affairs of this world and the next.",
            "bn": "ওয়া উতীনা মিন কুল্লি শাইয়িন: আর আমাদের সব কিছু থেকে দেওয়া হয়েছে। ইবন কাসীর পড়েন, একজন বাদশাহর যা কিছু লাগে। মুয়াসসার বলে, প্রয়োজন যা কিছু দাবি করে। মাআরিফুল কুরআন বলে, এখানে কুল্ল শব্দটি সর্বব্যাপী নয়, একটি উদ্দেশ্যে সীমিত: রাষ্ট্র চালাতে যা দরকার। তাবারীর পাঠে এর অর্থ সব রকমের কল্যাণ। বাগাভী বলেন, নবী ও বাদশাহদের যা দেওয়া হয় তা-ই, আর ইবন আব্বাস (রাঃ)-এর কথা আনেন: দুনিয়া ও আখিরাতের বিষয়াদি।"
          },
          {
            "en": "Muqatil, in al-Baghawi, lists prophethood, kingship and the subjection of jinn, devils and winds. As-Sa'di says Allah gave him favours, means of rule and power such as He gave no other human, which is why he prayed as he did in 38:35. Then the verdict, al-fadl al-mubin. At-Tabari reads it as favour over all the people of their age, mubin because it is plain to whoever reflects on it. Al-Baghawi calls it the evident increase over what others were given.",
            "bn": "বাগাভীতে মুকাতিল গুনে দেন নবুওয়াত, রাজত্ব, আর জিন, শয়তান ও বাতাসকে অধীন করে দেওয়া। সা'দী বলেন, আল্লাহ তাঁকে নিয়ামত, শাসনের উপকরণ আর ক্ষমতা এমনভাবে দিয়েছিলেন, যেমন আর কোনো মানুষকে দেননি। এ কারণেই ৩৮:৩৫ আয়াতে তাঁর সেই দোয়া। এরপর রায়: আল-ফাদলুল মুবীন। তাবারীর পাঠে এ হলো সমকালের সব মানুষের উপর শ্রেষ্ঠত্ব, আর মুবীন কারণ যে ভেবে দেখে তার কাছে তা স্পষ্ট। বাগাভী একে বলেন, অন্যদের যা দেওয়া হয়েছে তার উপর প্রকাশ্য বাড়তি।"
          },
          {
            "en": "The verse begins with an inheritance no brother could share and ends with a bounty no one could claim to have earned. Its question for the reader touches both ends: what we will leave that heirs cannot divide, and whether, when we speak of our gifts, the sentence ends on ourselves or on the Giver.",
            "bn": "আয়াত শুরু হয় এমন উত্তরাধিকার দিয়ে, যা কোনো ভাই ভাগ করে নিতে পারেনি। আর শেষ হয় এমন অনুগ্রহে, যা কেউ নিজের অর্জন বলে দাবি করতে পারে না। পাঠকের সামনে আয়াতের প্রশ্ন দুই প্রান্ত ছুঁয়ে যায়। আমরা কী রেখে যাব, যা ওয়ারিসেরা ভাগ করতে পারবে না? আর নিজের নিয়ামতের কথা বলার সময় বাক্যটা কি শেষ হয় আমাদের নিজেদের উপর, নাকি দাতার উপর?"
          }
        ]
      }
    ]
  },
  "27:18": {
    "sections": [
      {
        "h": {
          "en": "The Column Reaches the Valley",
          "bn": "বাহিনী পৌঁছাল উপত্যকায়"
        },
        "p": [
          {
            "en": "The verse opens with hatta, until, so it carries on a movement already under way. In 27:17 the soldiers of Sulayman (AS), from the jinn, men and birds, are gathered and held in their ranks, fa-hum yuza'un. Now that column arrives: hatta idha ataw 'ala wadi an-naml, until, when they came upon the valley of the ants. At-Tabari restates it without ornament: until Sulayman and his soldiers came upon the valley of the ants. Ibn Kathir, in the Arabic, says that Sulayman passed over the valley with the armies and troops who were with him.",
            "bn": "আয়াতটি শুরু হয় হাত্তা দিয়ে, যার অর্থ 'অবশেষে' বা 'যতক্ষণ না'। তাই এটি আগে থেকে চলতে থাকা এক যাত্রারই ধারাবাহিকতা। ২৭:১৭ আয়াতে সুলাইমান (আঃ)-এর জিন, মানুষ আর পাখির সৈন্যদের জড়ো করা হয়, তারপর সারিতে বেঁধে রাখা হয়: ফাহুম ইউযা‘ঊন। এবার সেই বাহিনী এসে পৌঁছায়: হাত্তা ইযা আতাও আলা ওয়াদিন নামল, অবশেষে যখন তারা পিঁপড়ার উপত্যকায় এল। তাবারী কোনো অলংকার ছাড়াই কথাটা আবার বলেন: অবশেষে সুলাইমান ও তাঁর সৈন্যরা পিঁপড়ার উপত্যকায় এসে পৌঁছাল। ইবন কাসীর আরবি তাফসীরে বলেন, সুলাইমান তাঁর সঙ্গের সেনাদল ও বাহিনী নিয়ে সেই উপত্যকা পার হচ্ছিলেন।"
          },
          {
            "en": "Then the verse turns from the army to the ground. Qalat namlatun: an ant said. The noun is indefinite, one ant among many, and her words fill the rest of the verse: O ants, enter your dwellings, lest Sulayman and his soldiers crush you while they do not perceive. Ibn Kathir names what she feared: that the horses would crush the ants under their hooves. So she ordered them into their dwellings, and Sulayman understood that from her. The great procession of the verse before is now seen from below, through the eyes of a creature no one in it was looking at.",
            "bn": "এরপর আয়াতের দৃষ্টি বাহিনী থেকে নেমে আসে মাটিতে। কালাত নামলাতুন: একটি পিঁপড়া বলল। শব্দটি অনির্দিষ্ট, অসংখ্য পিঁপড়ার মধ্যে একটি। আয়াতের বাকি অংশ জুড়ে তারই কথা: হে পিঁপড়ার দল, তোমাদের ঘরে ঢুকে পড়ো, যাতে সুলাইমান ও তাঁর সৈন্যরা তোমাদের পিষে না ফেলে, অথচ তারা টেরও পাবে না। তার ভয়টা কী ছিল, ইবন কাসীর তা বলে দেন: ঘোড়াগুলো খুর দিয়ে পিঁপড়াদের পিষে ফেলবে। তাই সে তাদের ঘরে ঢুকতে বলল, আর সুলাইমান তার কথা বুঝে নিলেন। আগের আয়াতের সেই জাঁকালো মিছিল এবার দেখা হচ্ছে নিচ থেকে, এমন এক প্রাণীর চোখ দিয়ে, যার দিকে মিছিলের কেউ তাকিয়ে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Voice Across a Colony",
          "bn": "এক ডাকে গোটা দল"
        },
        "p": [
          {
            "en": "As-Sa'di describes her as munabbihatan li-rufqatiha wa bani jinsiha, alerting her companions and her own kind. He then asks how one ant's warning could reach a valley full of ants, and leaves two answers open. Either she made them all hear by herself, in which case Allah had given the ants a hearing beyond the ordinary, since alerting a whole valley with the voice of a single ant would be among the most wondrous of wonders. Or she told the ants around her, and the news ran from one to the next until it reached them all.",
            "bn": "সা'দী তাকে বলেন মুনাব্বিহাতান লি-রুফকাতিহা ওয়া বানী জিনসিহা: নিজের সঙ্গীদের আর স্বজাতিকে সে সজাগ করছিল। এরপর তিনি প্রশ্ন তোলেন, একটি পিঁপড়ার সতর্কবাণী পিঁপড়ায় ভরা গোটা উপত্যকায় পৌঁছাল কীভাবে? দুটি উত্তরই তিনি খোলা রাখেন। হয়তো সে একাই সবাইকে শুনিয়েছিল। তা হলে আল্লাহ পিঁপড়াদের স্বাভাবিকের বাইরে শোনার ক্ষমতা দিয়েছিলেন, কারণ একটিমাত্র পিঁপড়ার আওয়াজে পুরো উপত্যকাকে সতর্ক করা আশ্চর্যের মধ্যেও সবচেয়ে আশ্চর্য ব্যাপার। নয়তো সে আশপাশের পিঁপড়াদের জানিয়েছিল, তারপর খবরটা একজন থেকে আরেকজনে ছড়াতে ছড়াতে সবার কাছে পৌঁছে গিয়েছিল।"
          },
          {
            "en": "Either way, as-Sa'di's word for what she did is fa-nasahat: she gave sincere counsel. She made the ants hear, told them to beware, and pointed them to the way out, which was to enter their homes. Al-Muyassar renders her verb as la yuhlikannakum, lest Sulayman and his soldiers destroy you, while they know nothing of it. Al-Qurtubi records al-Mahdawi's view that Allah gave the ant this understanding so that it would be a miracle for Sulayman. He also notes the word itself: the ant is called namlah from tanammul, its constant movement and little rest.",
            "bn": "যেভাবেই হোক, সা'দী তার কাজটিকে বলেন ফানাসাহাত: সে আন্তরিকভাবে কল্যাণের পরামর্শ দিল। সে পিঁপড়াদের শুনিয়েছিল, সাবধান হতে বলেছিল, আর বাঁচার পথও দেখিয়ে দিয়েছিল: নিজেদের ঘরে ঢুকে পড়া। মুয়াসসার তার ক্রিয়াটির অর্থ করে লা ইউহলিকান্নাকুম, যাতে সুলাইমান ও তাঁর সৈন্যরা তোমাদের ধ্বংস না করে, অথচ তারা এর কিছুই জানবে না। কুরতুবী মাহদাভীর মত উল্লেখ করেন: আল্লাহ পিঁপড়াটিকে এ বোধ দিয়েছিলেন, যাতে তা সুলাইমানের জন্য মুজিযা হয়। শব্দটি নিয়েও তিনি একটি কথা বলেন। পিঁপড়াকে নামলা বলা হয় তানাম্মুল থেকে, অর্থাৎ সারাক্ষণ নড়াচড়া করা আর খুব কম স্থির থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Like People",
          "bn": "মানুষের ভাষায় সম্বোধন"
        },
        "p": [
          {
            "en": "Her call uses a form usually kept for people. She says udkhulu, enter, in the masculine plural, and not udkhulna, the feminine form. Al-Baghawi gives the reason: since they were given speech like that of human beings, they were addressed as human beings are addressed. Al-Qurtubi says the same, that the ants here were treated as people are because they spoke as people speak. So the grammar of the verse quietly honours its speaker. For the length of one sentence, a colony of ants is spoken of in the language used for persons.",
            "bn": "তার ডাকে এমন একটি রূপ আছে, যা সাধারণত মানুষের জন্য রাখা হয়। সে বলে উদখুলূ, ঢুকে পড়ো, পুরুষবাচক বহুবচনে। স্ত্রীবাচক রূপ উদখুলনা সে বলেনি। বাগাভী কারণটা বলেন: তাদের যেহেতু মানুষের মতো কথা বলার ক্ষমতা দেওয়া হয়েছিল, তাই তাদের সম্বোধনও করা হয়েছে মানুষের মতো করে। কুরতুবীও একই কথা বলেন। পিঁপড়ারা এখানে মানুষের মতো কথা বলেছে, তাই তাদের সাথে আচরণও হয়েছে মানুষের মতো। আয়াতের ব্যাকরণ এভাবে নিঃশব্দে বক্তাকে সম্মান দেয়। একটি বাক্যের জন্য এক দল পিঁপড়ার কথা বলা হচ্ছে সেই ভাষায়, যা মানুষের জন্য ব্যবহৃত হয়।"
          },
          {
            "en": "Al-Qurtubi also records how others read these words. Sulayman at-Taymi, reciting in Makkah, read namlah and naml with a fatha on the nun and a damma on the mim, and is also reported to have put a damma on both. Shahr ibn Hawshab read maskanakum, your dwelling, in the singular. The codex of Ubayy had masakinakunna la yahtimannakum, and Sulayman at-Taymi read masakinakum la yahtimannakunna, as an-Nahhas mentioned. These are reported readings kept by al-Qurtubi; the recited text has udkhulu masakinakum la yahtimannakum.",
            "bn": "কুরতুবী আরও জানান, অন্যরা এ শব্দগুলো কীভাবে পড়েছেন। সুলাইমান আত-তাইমী মক্কায় তিলাওয়াতের সময় নামলা ও নামল পড়েছেন নূনে যবর আর মীমে পেশ দিয়ে। তাঁর থেকে দুটো অক্ষরেই পেশ দিয়ে পড়ার কথাও বর্ণিত আছে। শাহর ইবন হাওশাব পড়েছেন মাসকানাকুম, একবচনে, তোমাদের ঘর। উবাই (রাঃ)-এর মুসহাফে ছিল মাসাকিনাকুন্না লা ইয়াহতিমান্নাকুম। আর সুলাইমান আত-তাইমী পড়েছেন মাসাকিনাকুম লা ইয়াহতিমান্নাকুন্না, নাহহাস যেমন উল্লেখ করেছেন। এগুলো কুরতুবীর সংরক্ষিত বর্ণিত পাঠ। প্রচলিত তিলাওয়াতে আছে উদখুলূ মাসাকিনাকুম লা ইয়াহতিমান্নাকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning That Holds No Grudge",
          "bn": "সতর্কবাণীতে নেই কোনো অভিযোগ"
        },
        "p": [
          {
            "en": "La yahtimannakum: at-Tabari glosses the verb as lest they break you and kill you, and al-Baghawi defines al-hatm as breaking. Then come the closing words, wa hum la yash'urun. At-Tabari reads them plainly: while they do not know that they are crushing you. As-Sa'di draws out what the clause does. The ant knew the condition of Sulayman and his soldiers and the greatness of his rule, and she made an excuse for them, i'tadharat 'anhum: if they crush you, it will not be by their intention, nor with their awareness.",
            "bn": "লা ইয়াহতিমান্নাকুম: তাবারী ক্রিয়াটির ব্যাখ্যা করেন এভাবে, যাতে তারা তোমাদের ভেঙে না ফেলে, মেরে না ফেলে। বাগাভী বলেন, হাতম মানে ভাঙা। এরপর আসে শেষ কথাগুলো: ওয়াহুম লা ইয়াশ‘উরূন। তাবারী সরল অর্থ করেন: অথচ তারা জানবেই না যে তোমাদের পিষে ফেলছে। বাক্যাংশটি আসলে কী কাজ করছে, সা'দী তা খুলে দেখান। সুলাইমান ও তাঁর সৈন্যদের অবস্থা আর তাঁর রাজত্বের বিশালতা পিঁপড়াটির জানা ছিল। তাই সে তাদের পক্ষ থেকে ওজর পেশ করল, ই‘তাযারাত আনহুম: তারা যদি তোমাদের পিষেও ফেলে, তা হবে ইচ্ছা ছাড়া, টের না পেয়ে।"
          },
          {
            "en": "Al-Baghawi reports a statement from the people of tafsir: the ant knew that Sulayman was a prophet in whom there was no tyranny and no injustice. He then gives the sense of the whole verse: if you do not enter your dwellings, they will tread on you without being aware of you. So the warning and the defence sit in one sentence. She names the danger plainly, and she names the people it comes from, yet she will not lay malice at their door. Her fear is real, and her fairness is just as real.",
            "bn": "বাগাভী তাফসীরবিদদের একটি কথা উল্লেখ করেন: পিঁপড়াটি জানত, সুলাইমান একজন নবী, তাঁর মধ্যে না আছে জবরদস্তি, না জুলুম। তারপর তিনি গোটা আয়াতের মর্ম বলেন: তোমরা ঘরে না ঢুকলে তারা তোমাদের মাড়িয়ে যাবে, তোমাদের অস্তিত্ব টেরও পাবে না। এভাবে সতর্কবাণী আর পক্ষ সমর্থন একই বাক্যে এসে বসে। সে বিপদের কথা সোজাসুজি বলে, বিপদ কাদের দিক থেকে আসছে তাদের নামও নেয়। কিন্তু তাদের ঘাড়ে মন্দ নিয়তের দায় চাপায় না। তার ভয় যেমন সত্যি, তার ন্যায্যতাও ঠিক ততটাই সত্যি।"
          },
          {
            "en": "The next verse, 27:19, takes up what Sulayman (AS) did on hearing her, and its own article treats his smile and his prayer. Al-Baghawi closes his comment here with a report introduced only as yurwa, it is narrated: that when Sulayman reached the valley he held back his soldiers until the ants had gone into their homes. It carries no chain in his text. What the verse itself shows is enough: she spoke of a king and his army, about a harm that might come from them, and still guarded their name.",
            "bn": "পরের আয়াত, ২৭:১৯, বলে তার কথা শুনে সুলাইমান (আঃ) কী করলেন। সে আয়াতের আলাদা প্রবন্ধে তাঁর মুচকি হাসি আর দোয়ার আলোচনা আছে। বাগাভী এখানে তাঁর ব্যাখ্যা শেষ করেন একটি বর্ণনা দিয়ে, যার শুরুতে শুধু বলা আছে ইউরওয়া, অর্থাৎ বর্ণিত আছে: সুলাইমান উপত্যকায় পৌঁছে নিজের সৈন্যদের থামিয়ে রাখলেন, যতক্ষণ না পিঁপড়ারা ঘরে ঢুকে গেল। তাঁর পাঠে এর কোনো সনদ নেই। আয়াত নিজে যা দেখায়, সেটুকুই যথেষ্ট। পিঁপড়াটি এক বাদশাহ আর তাঁর বাহিনীর কথা বলেছে, তাদের দিক থেকে আসতে পারে এমন ক্ষতির কথা বলেছে, তবু তাদের সুনাম রক্ষা করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Believer's Turn of Thought",
          "bn": "এক মুমিনের মনের টান"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the closing clause a name. Wa hum la yash'urun, he says, is iltifatat mu'min, a believer's turn of thought. Its sense is that, given the justice and excellence of Sulayman and the excellence of his soldiers, they would not crush an ant, or anything larger, except without knowing it. He calls the clause a pointer to religion, justice and compassion. When he weighs the reports that this ant had a name, the passage he quotes allows that, if they are sound, she was singled out for her speech and her faith, and by her faith it means exactly this sentence.",
            "bn": "শেষ বাক্যাংশটিকে কুরতুবী একটি নাম দেন। ওয়াহুম লা ইয়াশ‘উরূন, তাঁর ভাষায়, ইলতিফাতাতু মুমিন: এক মুমিনের মনের টান। মর্ম এই যে সুলাইমানের ন্যায়পরায়ণতা ও মর্যাদা আর তাঁর সৈন্যদের মর্যাদার কারণে তারা একটি পিঁপড়া, বা তার চেয়ে বড় কিছুকে, না জেনে ছাড়া পিষে ফেলবে না। কুরতুবী বলেন, বাক্যাংশটি দীন, ইনসাফ আর দয়ার দিকে ইঙ্গিত করে। পিঁপড়াটির নাম ছিল, এমন বর্ণনা যাচাই করতে গিয়ে তিনি যে আলোচনা উদ্ধৃত করেন, তাতে বলা হয়: বর্ণনা সঠিক হলে কথা বলা আর ঈমানের কারণেই তাকে আলাদা করা হয়েছিল। আর তার ঈমান বলতে বোঝানো হয়েছে ঠিক এই বাক্যটিকেই।"
          },
          {
            "en": "He then sets the verse beside another. In 48:25 Allah speaks of believing men and women in Makkah whom the Muslims did not know, lest they tread on them and a blame fall on the Muslims because of it bi-ghayri 'ilm, without knowledge. Al-Qurtubi calls this the counterpart of the ant's words: a pointer that those soldiers too had no intention of letting a believer's blood be lost. The difference he draws is in who speaks. Sulayman's army is praised by the ant, by Allah's leave; the army of Muhammad ﷺ is praised by Allah Himself, which for al-Qurtubi reflects that army's rank.",
            "bn": "এরপর তিনি আয়াতটিকে আরেকটি আয়াতের পাশে রাখেন। ৪৮:২৫ আয়াতে আল্লাহ মক্কার সেই মুমিন নারী-পুরুষদের কথা বলেন, যাদের মুসলমানেরা চিনত না। আশঙ্কা ছিল, তারা তাদের মাড়িয়ে ফেলবে, আর বিগাইরি ইলম, না জেনেই সে কারণে মুসলমানদের উপর দোষ এসে পড়বে। কুরতুবী একে পিঁপড়ার কথার জোড়া বলেন। এখানেও ইঙ্গিত আছে যে সেই সৈন্যদেরও কোনো মুমিনের রক্ত বৃথা যেতে দেওয়ার ইচ্ছা ছিল না। তিনি পার্থক্য দেখান বক্তার জায়গায়। সুলাইমানের বাহিনীর প্রশংসা করেছে পিঁপড়া, আল্লাহর অনুমতিতে। আর মুহাম্মাদ ﷺ-এর বাহিনীর প্রশংসা করেছেন আল্লাহ নিজে। কুরতুবীর মতে এতে সেই বাহিনীর মর্যাদা ফুটে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Storytellers Added",
          "bn": "গল্পকারদের জুড়ে দেওয়া কথা"
        },
        "p": [
          {
            "en": "Where was the valley? The reports differ, and none of them comes from the Prophet ﷺ. Al-Qurtubi relays from Qatada, with the words 'it was mentioned to us', that it lay in the land of Sham, and from Ka'b that it was at at-Ta'if; al-Baghawi gives Sham from Qatada and Muqatil and at-Ta'if from Ka'b. Al-Qurtubi also cites al-Kalbi placing it in Yemen. Al-Baghawi opens with a long account, narrated from Wahb ibn Munabbih from Ka'b, of Sulayman's travelling kitchens and a journey past Madinah. This article builds nothing on any of it.",
            "bn": "উপত্যকাটি কোথায় ছিল? বর্ণনাগুলো ভিন্ন ভিন্ন কথা বলে, আর তার কোনোটিই নবী ﷺ থেকে আসেনি। কুরতুবী কাতাদা থেকে আনেন, 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে, যে উপত্যকাটি ছিল শাম দেশে। আর কা‘ব থেকে আনেন, সেটি তায়েফে। বাগাভী শামের কথা আনেন কাতাদা ও মুকাতিল থেকে, তায়েফের কথা কা‘ব থেকে। কুরতুবী কালবীর মতও উল্লেখ করেন, তাঁর মতে উপত্যকাটি ছিল ইয়েমেনে। বাগাভী তাঁর আলোচনা শুরু করেন ওয়াহব ইবন মুনাব্বিহ থেকে, তিনি কা‘ব থেকে বর্ণিত এক লম্বা কাহিনি দিয়ে: সুলাইমানের সাথে চলা রান্নাঘর, আর মদীনার পাশ দিয়ে এক যাত্রা। এ প্রবন্ধ এসবের কোনোটির উপর কিছু দাঁড় করায় না।"
          },
          {
            "en": "The ants' size draws still more variety. At-Tabari has a report from 'Awf that Sulayman's ants were like flies, and al-Baghawi cites Nawf al-Himyari for the same; others in al-Qurtubi say they were the size of wolves, or of ewes. Ash-Sha'bi said this ant had two wings, and several reports make her lame. Her name is given as Tahiya, Jirma, Harmiya or, in a report Ibn Kathir carries through Ibn 'Asakir, Haras, depending on who tells it. Al-Baghawi's verdict is short: al-mashhur, the well-known view, is that they were the small ant.",
            "bn": "পিঁপড়াগুলোর আকার নিয়ে মতের ভিন্নতা আরও বেশি। তাবারী আওফ থেকে একটি বর্ণনা আনেন: সুলাইমানের পিঁপড়াগুলো ছিল মাছির মতো। বাগাভী নাওফ আল-হিমইয়ারী থেকেও একই কথা আনেন। কুরতুবীর উদ্ধৃত অন্য কেউ বলেছেন, সেগুলো ছিল নেকড়ের মতো বড়, কেউ বলেছেন ভেড়ির মতো। শা‘বী বলেছেন, এ পিঁপড়াটির দুটি ডানা ছিল। কয়েকটি বর্ণনায় সে খোঁড়া। তার নাম কেউ বলেছেন তাহিয়া, কেউ জিরমা, কেউ হারমিয়া। ইবন কাসীর ইবন আসাকিরের সূত্রে একটি বর্ণনা আনেন, যাতে নাম হারাস। কে বলছেন, তার উপর নাম বদলায়। বাগাভীর রায় সংক্ষিপ্ত: আল-মাশহূর, অর্থাৎ প্রসিদ্ধ মত হলো, এগুলো ছিল ছোট পিঁপড়া।"
          },
          {
            "en": "Al-Qurtubi tests two of these claims himself. He quotes as-Suhayli, who could not see how an ant could carry a proper name at all, since ants do not name one another and people cannot tell one from another; the passage allows only that, if the report were sound, Allah might have named her in an earlier scripture. And al-Qurtubi notes that the verb la yahtimannakum supports al-Kalbi's view that she was an ordinary small ant: had they been the size of wolves or ewes, treading would not have crushed them. The verse's own wording, in his reading, is the check on the stories.",
            "bn": "এর দুটি দাবি কুরতুবী নিজে যাচাই করেন। তিনি সুহাইলীর কথা উদ্ধৃত করেন। সুহাইলী বুঝতে পারেননি, একটি পিঁপড়ার নিজস্ব নাম থাকে কী করে। পিঁপড়ারা তো একে অন্যের নাম রাখে না, আর মানুষও একটিকে আরেকটি থেকে আলাদা করে চিনতে পারে না। উদ্ধৃত আলোচনা শুধু এটুকু সম্ভাবনা রাখে: বর্ণনা সঠিক হলে হয়তো আল্লাহ আগের কোনো আসমানি কিতাবে তার নাম দিয়েছিলেন। আর কুরতুবী লক্ষ করেন, লা ইয়াহতিমান্নাকুম ক্রিয়াটি কালবীর মতকেই সমর্থন করে যে সে ছিল সাধারণ ছোট পিঁপড়া। সেগুলো নেকড়ে বা ভেড়ির মতো বড় হলে পায়ের চাপে পিষে যেত না। তাঁর পাঠে আয়াতের নিজের শব্দই গল্পগুলো যাচাইয়ের মাপকাঠি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nation That Glorifies Allah",
          "bn": "তাসবিহ পড়া এক উম্মত"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a sound hadith to it. A general narration, not about this verse, shows how the Prophet ﷺ spoke of ants. In Sahih al-Bukhari (3019), Abu Hurairah (RA) said: I heard Allah's Messenger ﷺ saying, 'An ant bit a Prophet amongst the Prophets, and he ordered that the place of the ants be burnt. So, Allah inspired to him, \"It is because one ant bit you that you burnt a nation amongst the nations that glorify Allah?\"' Al-Bukhari placed it in his Sahih. It names no prophet and does not tie itself to Sulayman (AS).",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটি আয়াতটির সাথে কোনো সহীহ হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াত নিয়ে নয়। তাতে দেখা যায়, নবী ﷺ পিঁপড়ার কথা কীভাবে বলেছেন। সহীহ বুখারীতে (৩০১৯) আবু হুরায়রা (রাঃ) বলেন: আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, 'নবীদের মধ্যে একজন নবীকে একটি পিঁপড়া কামড় দিল। তিনি পিঁপড়াদের বাসা পুড়িয়ে দিতে আদেশ দিলেন, আর তা পুড়িয়ে দেওয়া হলো। তখন আল্লাহ তাঁর কাছে ওহি পাঠালেন: একটি পিঁপড়া তোমাকে কামড়েছে বলে তুমি উম্মতসমূহের মধ্যে এমন এক উম্মতকে পুড়িয়ে দিলে, যারা আল্লাহর তাসবিহ পড়ে?' বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন। বর্ণনায় কোনো নবীর নাম নেই, সুলাইমান (আঃ)-এর সাথেও একে যুক্ত করা হয়নি।"
          },
          {
            "en": "What the narration lends this verse is a word, ummah, a nation, used for a colony of ants, and a description: they glorify Allah. Al-Qurtubi, on this verse, relays Muhammad ibn 'Ali at-Tirmidhi: the sounds of birds and beasts are their speech, and in that speech are meanings of glorification, as Allah says in 17:44, there is nothing but glorifies His praise, but you do not understand their glorification. Ma'arif al-Qur'an adds that animals and birds have sense and intelligence to a degree, though not developed far enough to be bound by the Shari'ah.",
            "bn": "এ আয়াতের পাশে বর্ণনাটি একটি শব্দ রেখে যায়: উম্মাহ, এক জাতি, এক দল পিঁপড়াকে এ নামে ডাকা হয়েছে। সাথে আছে তাদের পরিচয়: তারা আল্লাহর তাসবিহ পড়ে। কুরতুবী এ আয়াতের আলোচনায় মুহাম্মাদ ইবন আলী আত-তিরমিযীর কথা আনেন। পাখি আর পশুর আওয়াজই তাদের ভাষা, আর সে ভাষার ভেতরে আছে তাসবিহর অর্থ। যেমন আল্লাহ ১৭:৪৪ আয়াতে বলেন, এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবিহ পড়ে না, কিন্তু তোমরা তাদের তাসবিহ বোঝো না। মাআরিফুল কুরআন যোগ করে, পশুপাখির মধ্যেও কিছু মাত্রায় বোধ ও বুদ্ধি আছে। তবে তা এতটা পূর্ণ নয় যে তাদের শরীয়তের বিধান মানতে বাধ্য করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Live Underfoot",
          "bn": "পায়ের নিচে যাদের বাস"
        },
        "p": [
          {
            "en": "The verse is short, and most of it is the ant's own voice. Staying with what the commentators drew from it, three things stand out. She saw the danger and spoke for the whole colony instead of slipping away alone; as-Sa'di's word for it is counsel. She told them what to do, not only what to fear. And she spoke of the powerful fairly, warning against their heedlessness while refusing to call it cruelty. Each of these is a habit a believer can carry into a home, a workplace or a street, wherever one person sees a danger first.",
            "bn": "আয়াতটি ছোট, আর তার বেশির ভাগই পিঁপড়াটির নিজের কথা। তাফসীরকারেরা এ থেকে যা টেনেছেন, তার মধ্যে থাকলেও তিনটি জিনিস চোখে পড়ে। সে বিপদ দেখেছিল, আর একা চুপচাপ সরে না গিয়ে পুরো দলের হয়ে কথা বলেছিল। সা'দী একে বলেন কল্যাণকামনা। সে শুধু কী ভয়ের তা বলেনি, কী করতে হবে তাও বলেছিল। আর ক্ষমতাবানদের ব্যাপারে সে ন্যায্য কথা বলেছিল: তাদের অসাবধানতা থেকে সতর্ক করেছে, কিন্তু তাকে নিষ্ঠুরতা বলেনি। এর প্রতিটিই এমন অভ্যাস, যা একজন মুমিন ঘরে, কর্মস্থলে বা রাস্তায় নিয়ে যেতে পারেন, যেখানেই কেউ একজন বিপদটা সবার আগে দেখতে পায়।"
          },
          {
            "en": "There is also a mirror here for those who march in columns. Sulayman's soldiers were, in the ant's words, people who would not perceive. Numbers, power and purpose can make anyone heedless of what lies underfoot, and a harm done without intent is still a harm to the one it falls on. The verse that follows shows a prophet who heard, understood and turned to his Lord. Read first, this verse leaves a plain question: whose small voice is calling out ahead of me, and am I listening for it?",
            "bn": "যারা দল বেঁধে সারি করে চলে, তাদের জন্যও এখানে একটা আয়না আছে। পিঁপড়াটির কথায় সুলাইমানের সৈন্যরা ছিল এমন লোক, যারা টেরও পাবে না। সংখ্যা, ক্ষমতা আর লক্ষ্যের ব্যস্ততা যে কাউকে পায়ের নিচের জিনিস সম্পর্কে বেখেয়াল করে দিতে পারে। আর ইচ্ছা ছাড়া হওয়া ক্ষতিও যার উপর পড়ে, তার জন্য ক্ষতিই। পরের আয়াত দেখায় এমন এক নবীকে, যিনি শুনলেন, বুঝলেন, আর নিজের রবের দিকে ফিরলেন। তার আগে এ আয়াত একটি সোজা প্রশ্ন রেখে যায়: কার ছোট্ট কণ্ঠ আমার সামনে থেকে ডাক দিচ্ছে, আর আমি কি তা শোনার জন্য কান পেতে আছি?"
          }
        ]
      }
    ]
  },
  "27:19": {
    "sections": [
      {
        "h": {
          "en": "Knowledge Before the Valley",
          "bn": "উপত্যকার আগে জ্ঞান"
        },
        "p": [
          {
            "en": "The verse closes a passage that opens with a gift. In 27:15 Allah says He gave Dawud and Sulayman (AS) knowledge, and both answered with praise: all praise is for Allah, who has favoured us over many of His believing servants. In 27:16 Sulayman inherits Dawud; Ibn Kathir, in the abridged English, says this meant kingship and prophethood, not wealth, or Sulayman would not have been singled out among Dawud's sons. Sulayman then announces that they were taught the speech of birds and given from everything, and calls it the evident bounty.",
            "bn": "আয়াতটি এমন এক অংশের শেষে এসেছে, যার শুরু একটি দানের কথা দিয়ে। ২৭:১৫ আয়াতে আল্লাহ বলেন, তিনি দাঊদ ও সুলাইমান (আঃ)-কে জ্ঞান দিয়েছিলেন। দুজনেই তার জবাব দিয়েছিলেন প্রশংসায়: সব প্রশংসা আল্লাহর, যিনি তাঁর বহু মুমিন বান্দার উপর আমাদের মর্যাদা দিয়েছেন। ২৭:১৬ আয়াতে সুলাইমান দাঊদের উত্তরাধিকারী হন। ইবন কাসীর সংক্ষিপ্ত ইংরেজি ভাষ্যে বলেন, এ উত্তরাধিকার রাজত্ব ও নবুওয়াতের, সম্পদের নয়। সম্পদের হলে দাঊদের এত ছেলের মধ্যে শুধু সুলাইমানের নাম আলাদা করে আসত না। এরপর সুলাইমান ঘোষণা করেন, তাঁদের পাখির ভাষা শেখানো হয়েছে, সব কিছু থেকে দেওয়া হয়েছে, আর এটাই সুস্পষ্ট অনুগ্রহ।"
          },
          {
            "en": "In 27:17 his hosts of jinn, men and birds are gathered, fa-hum yuza'un. Ibn Kathir explains that the first and the last of them were held together so that none stepped out of place, and cites Mujahid that officers were set over each group to keep it in line. Then 27:18: the column reaches the valley of the ants, and one ant calls out, O ants, enter your dwellings, lest Sulayman and his soldiers crush you while they perceive not. Ibn Kathir's summary of what follows is brief: Sulayman understood what she said.",
            "bn": "২৭:১৭ আয়াতে তাঁর জিন, মানুষ ও পাখির বাহিনী সমবেত হয়, ফাহুম ইউযা‘ঊন। ইবন কাসীর ব্যাখ্যা করেন, বাহিনীর সামনের আর পেছনের অংশকে একসাথে ধরে রাখা হতো, যাতে কেউ নিজের জায়গা ছেড়ে বেরিয়ে না যায়। তিনি মুজাহিদের কথাও আনেন: প্রতিটি দলের উপর লোক নিযুক্ত ছিল, তারা সারি ঠিক রাখত। তারপর ২৭:১৮ আয়াত। বাহিনী পিঁপড়ার উপত্যকায় পৌঁছায়, আর একটি পিঁপড়া ডেকে বলে: হে পিঁপড়ার দল, নিজেদের ঘরে ঢুকে পড়ো, যেন সুলাইমান ও তাঁর সৈন্যরা না জেনে তোমাদের পিষে না ফেলে। এরপর কী হলো, ইবন কাসীর তা ছোট্ট করে বলেন: সুলাইমান তার কথা বুঝলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleared in the Same Breath",
          "bn": "সতর্ক করার সাথেই দায়মুক্তি"
        },
        "p": [
          {
            "en": "Her last clause, wa hum la yash'urun, is where the commentators linger. Al-Muyassar renders it plainly: while they do not know of it. Al-Qurtubi draws a judgement from it. The ant, he says, praised Sulayman and told her people the best she could about him: if they crush you, they will not have perceived it, and they will not do it deliberately. So she cleared them of injustice. For that reason, he continues, killing ants was forbidden, and killing the hoopoe too, which was Sulayman's guide to water and his messenger to Bilqis.",
            "bn": "তার শেষ বাক্যাংশ, ওয়াহুম লা ইয়াশ‘উরূন, এখানেই তাফসীরকারেরা থামেন। মুয়াসসার সোজা অর্থ দেয়: অথচ তারা এ ব্যাপারে জানবে না। কুরতুবী এখান থেকে একটি বিধান টানেন। তাঁর মতে পিঁপড়াটি সুলাইমানের প্রশংসা করেছিল, আর নিজের জাতিকে তাঁর সম্পর্কে যতটা ভালো বলা যায় ততটাই বলেছিল: তারা তোমাদের পিষে ফেললেও তা টের না পেয়েই ঘটবে, ইচ্ছা করে তারা এমন করবে না। এভাবে সে তাঁদের থেকে জুলুমের অপবাদ সরিয়ে দিল। কুরতুবী বলেন, এ কারণেই পিঁপড়া মারতে নিষেধ করা হয়েছে। হুদহুদ মারতেও নিষেধ করা হয়েছে, কারণ সে ছিল পানির খোঁজে সুলাইমানের পথপ্রদর্শক আর বিলকীসের কাছে তাঁর দূত।"
          },
          {
            "en": "The prohibition he means is a narration from Ibn Abbas that he cites through Abu Dawud. In Sunan Abu Dawud (5267) Ibn Abbas says: the Prophet ﷺ forbade the killing of four creatures: the ant, the bee, the hoopoe and the surad (shrike). Abu Dawud gives no grading of his own in the text fetched; al-Qurtubi reports that Abu Muhammad Abd al-Haqq judged it sound. The narration's wording is general and does not mention this verse; it is al-Qurtubi who links it to the ant's fair words.",
            "bn": "কুরতুবী যে নিষেধের কথা বলছেন, তা ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা, যা তিনি আবু দাউদ থেকে আনেন। সুনানে আবু দাউদে (৫২৬৭) ইবন আব্বাস বলেন: নবী ﷺ চারটি প্রাণী মারতে নিষেধ করেছেন: পিঁপড়া, মৌমাছি, হুদহুদ আর সুরাদ (শ্রাইক পাখি)। যে পাঠটি আনা হয়েছে, তাতে আবু দাউদ নিজে কোনো মান উল্লেখ করেননি। কুরতুবী জানান, আবু মুহাম্মাদ আবদুল হক একে সহীহ বলেছেন। বর্ণনার শব্দগুলো সাধারণ, এ আয়াতের কোনো উল্লেখ তাতে নেই। পিঁপড়ার ন্যায্য কথার সাথে একে জুড়েছেন কুরতুবী নিজে।"
          },
          {
            "en": "Al-Qurtubi also asks whose unawareness the clause describes. It can describe Sulayman and his soldiers, tied to the crushing: they would crush you without perceiving it. It can describe the moment of her speaking, tied to she said: she spoke while the soldiers were heedless, as in the saying, I stood while the people were unaware. Or it can belong to the ants, meaning they did not perceive that Sulayman understood her words. Al-Qurtubi calls that last reading remote.",
            "bn": "কুরতুবী আরও প্রশ্ন তোলেন, বাক্যাংশটি কার অজ্ঞতার কথা বলছে। এক হতে পারে সুলাইমান ও তাঁর সৈন্যদের অবস্থা, পিষে ফেলার সাথে যুক্ত: তারা টের না পেয়েই তোমাদের পিষে ফেলবে। আবার হতে পারে পিঁপড়াটির কথা বলার মুহূর্তের বর্ণনা, 'সে বলল'-এর সাথে যুক্ত: সৈন্যরা যখন অমনোযোগী, তখনই সে কথাটা বলল, যেমন বলা হয়, লোকজন যখন বেখেয়াল, তখন আমি উঠে দাঁড়ালাম। তৃতীয় সম্ভাবনা, এটি পিঁপড়াদের অবস্থা: তারা জানত না যে সুলাইমান তার কথা বুঝতে পারেন। শেষ ব্যাখ্যাটিকে কুরতুবী দূরবর্তী বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Made Him Smile",
          "bn": "হাসি এল কোন কথায়"
        },
        "p": [
          {
            "en": "The verse says only that he smiled min qawliha, at her words. The commentators name what in her words did it. As-Sa'di says it was admiration at her eloquence, her sincere counsel to her people and the beauty of her expression. Al-Muyassar points to her understanding, and to how she was guided to warn the ants. Al-Baghawi cites Muqatil: Sulayman's laughter at the ant was wonder, because a person who sees something he has never met before wonders and laughs. Al-Qurtubi's single word is muta'ajjiban, in wonder.",
            "bn": "আয়াত শুধু এটুকু বলে: তিনি হাসলেন মিন কাওলিহা, তার কথায়। কথার ঠিক কোন জিনিসটি তাঁকে হাসাল, তাফসীরকারেরা তা খুলে বলেন। সা'দী বলেন, পিঁপড়াটির বাকপটুতা, নিজের জাতির প্রতি তার আন্তরিক কল্যাণকামনা আর সুন্দর করে বলার ধরন দেখে তিনি মুগ্ধ হয়েছিলেন। মুয়াসসার জোর দেয় তার বোধের উপর, আর পিঁপড়াদের সতর্ক করার যে পথ সে পেয়েছিল তার উপর। বাগাভী মুকাতিলের কথা আনেন: সুলাইমানের হাসি ছিল বিস্ময়ের হাসি, কারণ মানুষ অচেনা কিছু দেখলে অবাক হয়, আর হেসে ফেলে। কুরতুবী একটি শব্দেই বলেন: মুতা‘আজ্জিবান, বিস্মিত হয়ে।"
          },
          {
            "en": "Three of them carry the smile straight into the prayer. Al-Muyassar says he felt the favour of Allah upon him and turned to Him in supplication. Muqatil, in al-Baghawi, says that Sulayman then praised his Lord for what He had bestowed on him. As-Sa'di introduces the du'a as thanks to Allah, who had brought him to this state, and ends by calling the verse a model Allah gives of Sulayman's condition on hearing the ant's address and her call. In their reading the smile and the prayer are one movement.",
            "bn": "তিনজন তাফসীরকার হাসি থেকে সরাসরি দোয়ায় চলে যান। মুয়াসসার বলে, তিনি নিজের উপর আল্লাহর নিয়ামত অনুভব করলেন, আর দোয়া নিয়ে তাঁর দিকে ফিরলেন। বাগাভীর উদ্ধৃতিতে মুকাতিল বলেন, এরপর সুলাইমান তাঁকে দেওয়া নিয়ামতের জন্য রবের প্রশংসা করলেন। সা'দী দোয়াটিকে পরিচয় করান আল্লাহর প্রতি শোকর হিসেবে, যিনি তাঁকে এ অবস্থায় পৌঁছে দিয়েছেন। শেষে তিনি বলেন, পিঁপড়ার সম্বোধন আর ডাক শুনে সুলাইমানের অবস্থা কেমন ছিল, আল্লাহ এখানে তার একটি নমুনা তুলে ধরেছেন। তাঁদের পাঠে হাসি আর দোয়া একই টানে আসে।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, puts the point in one line: the purpose is that Sulayman understood her words and smiled at them, and this is a very great matter. He is impatient with the details that gathered around the scene. Those who said the valley was in Syria or elsewhere, or that this ant had two wings like a fly, offer, he says, nothing of substance. He even corrects a report from Nawf al-Bikali that Sulayman's ants were like wolves, dhi'ab: the word, he says, is a misreading of dhubab, flies.",
            "bn": "ইবন কাসীর আরবি তাফসীরে মূল কথাটা একটি বাক্যেই বলেন: উদ্দেশ্য হলো, সুলাইমান তার কথা বুঝেছিলেন এবং তাতে মুচকি হেসেছিলেন, আর এটা খুবই বড় ব্যাপার। দৃশ্যটির চারপাশে জমে ওঠা খুঁটিনাটিতে তাঁর ধৈর্য নেই। কেউ বলেছে উপত্যকাটি শামে বা অন্য কোথাও, কেউ বলেছে পিঁপড়াটির মাছির মতো দুটি ডানা ছিল। তাঁর মতে এসব কথায় কোনো লাভ নেই। নাওফ আল-বিকালী থেকে বর্ণিত হয়েছে, সুলাইমানের পিঁপড়াগুলো ছিল নেকড়ের (যি'আব) মতো। ইবন কাসীর এটাও শুধরে দেন: শব্দটি আসলে যুবাব, মানে মাছি, লিখতে গিয়ে নুকতা বদলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Smile at Its Fullest",
          "bn": "মুচকি হাসির পূর্ণ মাত্রা"
        },
        "p": [
          {
            "en": "Fa-tabassama dahikan pairs a verb of smiling with a word of laughing, and al-Qurtubi works through it. In the common reading dahikan is a hal, describing the subject of tabassama, and the sense is that he smiled to the measure of laughter. Laughter takes in the smile, he explains: the smile is less than laughter and is its beginning, and when laughter grows and a man loses hold of himself it is called qahqaha. Ibn as-Sumayfa' read dahkan, a verbal noun; for that reading al-Qurtubi gives Sibawayh's view that a verb is implied.",
            "bn": "ফাতাবাসসামা দাহিকান: এখানে মুচকি হাসির ক্রিয়ার সাথে জুড়ে আছে হাসির শব্দ, আর কুরতুবী বিষয়টি খুলে দেখান। প্রচলিত পাঠে দাহিকান হলো হাল, তাবাসসামা-র কর্তার অবস্থা বোঝায়। অর্থ দাঁড়ায়: তিনি হাসির মাত্রা পর্যন্ত মুচকি হাসলেন। কুরতুবী বোঝান, হাসি মুচকি হাসিকে নিজের ভেতরে ধারণ করে। মুচকি হাসি হাসির চেয়ে কম, আর তার শুরু। হাসি বাড়তে বাড়তে মানুষ যখন নিজেকে আর সামলাতে পারে না, তখন তাকে বলে কাহকাহা, অট্টহাসি। ইবন আস-সুমায়ফা‘ পড়েছেন দাহকান, ক্রিয়াবাচক বিশেষ্য হিসেবে। সে পাঠের ব্যাপারে কুরতুবী সীবাওয়াইহের মত আনেন: এখানে একটি ক্রিয়া উহ্য আছে।"
          },
          {
            "en": "Al-Baghawi cites az-Zajjaj: most of the prophets' laughter is smiling. He glosses dahikan as smiling, and adds, as a reported view, that it began as a smile and ended as laughter. Al-Qurtubi says smiling is the laughter of the prophets in most of their states. As-Sa'di makes it a matter of adab: the prophets' laughter goes no further than a smile, as most of the Messenger's ﷺ laughter was smiling. Loud laughter, he says, shows lightness of mind and poor manners, while never smiling at what deserves wonder shows harshness and tyranny, and the messengers are free of both.",
            "bn": "বাগাভী যাজ্জাজের কথা আনেন: নবীদের হাসির বেশির ভাগই মুচকি হাসি। দাহিকান শব্দের অর্থ তিনি করেন মুচকি হেসে। একটি বর্ণিত মতও তিনি যোগ করেন: শুরুটা ছিল মুচকি হাসি, শেষটা হাসি। কুরতুবী বলেন, বেশির ভাগ সময় মুচকি হাসিই ছিল নবীদের হাসি। সা'দী একে আদবের বিষয় বানান: নবীদের হাসি মুচকি হাসির বেশি যায় না, যেমন রাসূল ﷺ-এর হাসির বেশির ভাগই ছিল মুচকি হাসি। তাঁর মতে অট্টহাসি বুদ্ধির হালকামি আর বেআদবির লক্ষণ। আবার বিস্ময়ের জিনিস দেখেও কখনো না হাসা রুক্ষ স্বভাব আর দাম্ভিকতার লক্ষণ। রাসূলগণ দুটো থেকেই মুক্ত।"
          },
          {
            "en": "Al-Baghawi supports the point with a narration he gives through al-Bukhari's own chain. In Sahih al-Bukhari (6092) Aisha says: I never saw the Prophet ﷺ laughing with abandon, so that I could see the back of his throat; he would only smile. Al-Bukhari placed it in his Sahih. Al-Qurtubi adds that the Prophet ﷺ smiled in most of his states, laughed more than a smile at other times, and only rarely, when his wonder was great, laughed until his back teeth showed; and that the scholars disliked laughing much.",
            "bn": "বাগাভী কথাটির সমর্থনে একটি হাদীস আনেন বুখারীর নিজের সনদ ধরে। সহীহ বুখারীতে (৬০৯২) আয়েশা (রাঃ) বলেন: আমি নবী ﷺ-কে কখনো এমন প্রাণখোলা হাসি হাসতে দেখিনি যে তাঁর গলার ভেতরটা দেখা যায়। তিনি শুধু মুচকি হাসতেন। বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। কুরতুবী যোগ করেন, নবী ﷺ বেশির ভাগ সময় মুচকি হাসতেন। অন্য কিছু সময় মুচকি হাসির চেয়ে একটু বেশি হাসতেন। খুব বেশি অবাক হলে কদাচিৎ এমন হাসতেন যে পেছনের দাঁত দেখা যেত। আর আলেমরা বেশি হাসা অপছন্দ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Awzi'ni, Held to Thanks",
          "bn": "আওযি‘নী: শোকরে বেঁধে রাখো"
        },
        "p": [
          {
            "en": "Then he speaks: rabbi awzi'ni an ashkura ni'mataka. At-Tabari glosses awzi'ni as alhimni, inspire me, and says the people of interpretation said the same. He reports Ibn Abbas reading it as ij'alni, make me. From Ibn Zayd he gives a point of Arabic usage: the Arabs say awza'a fulanun bi-fulan, meaning he urged him on. So Ibn Zayd's gloss is alhimni wa harridni, inspire me and urge me on to thank Your favour. As-Sa'di and al-Muyassar pair the inspiration with tawfiq: inspire me and grant me success.",
            "bn": "তারপর তিনি বলেন: রব্বি আওযি‘নী আন আশকুরা নি‘মাতাকা। তাবারী আওযি‘নী-র অর্থ করেন আলহিমনী, আমার অন্তরে ঢেলে দাও। তিনি বলেন, তাফসীরের আলেমরাও এ কথাই বলেছেন। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন ইজ‘আলনী, আমাকে বানিয়ে দাও। ইবন যায়দ থেকে আনেন আরবি ভাষার একটি ব্যবহার: আরবরা বলে আওযা‘আ ফুলানুন বিফুলান, অর্থাৎ তাকে কোনো কাজে উসকে দিল। তাই ইবন যায়দের ব্যাখ্যা: আলহিমনী ওয়া হাররিদনী, আমার অন্তরে ঢেলে দাও আর তোমার নিয়ামতের শোকরে আমাকে উৎসাহ দাও। সা'দী ও মুয়াসসার এর সাথে তাওফীক জোড়েন: অন্তরে ঢেলে দাও, আর সামর্থ্য দাও।"
          },
          {
            "en": "Al-Qurtubi also gives alhimni, then traces the word to its origin in waza'a, so that the plea becomes: hold me back from what angers You. The same root stood two verses earlier in fa-hum yuza'un, which Ibn Kathir explains as the army held together so that none stepped out of place. What is asked for is the capacity to thank. As-Sa'di says Sulayman asked his Lord for success in carrying out thanks for His favour, religious and worldly, and Ibn Kathir names that favour: teaching him the speech of birds and animals.",
            "bn": "কুরতুবীও আলহিমনী অর্থ দেন। তারপর শব্দটির মূল খুঁজে পান ওয়াযা‘আ ধাতুতে। তখন দোয়ার অর্থ দাঁড়ায়: যা তোমাকে অসন্তুষ্ট করে, তা থেকে আমাকে ফিরিয়ে রাখো। দুই আয়াত আগে ফাহুম ইউযা‘ঊন কথাটিতে এই ধাতুই ছিল। ইবন কাসীর সেখানে ব্যাখ্যা করেছেন, বাহিনীকে এমনভাবে একসাথে ধরে রাখা হতো যে কেউ জায়গা ছেড়ে বেরোত না। চাওয়া হচ্ছে শোকর করার সামর্থ্য। সা'দী বলেন, সুলাইমান রবের কাছে তাঁর দীনি ও দুনিয়াবি নিয়ামতের শোকর আদায়ের তাওফীক চেয়েছিলেন। ইবন কাসীর সেই নিয়ামতের নাম বলেন: পাখি ও প্রাণীর ভাষা বুঝতে শেখানো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour Reaching Two Generations",
          "bn": "দুই প্রজন্মে পৌঁছানো নিয়ামত"
        },
        "p": [
          {
            "en": "Wa 'ala walidayya: and upon my parents. Ibn Kathir names the favour on them as Islam to Allah and faith in Him; the abridged English renders it, by making them Muslims who believe in You. As-Sa'di states the principle beneath the phrase: the favour on the parents is a favour on the child. That is how a son can give thanks for a gift that first reached someone else. What was given to his father and mother reached him too, and he counts it among the favours he must thank for.",
            "bn": "ওয়া ‘আলা ওয়ালিদাইয়া: আর আমার পিতামাতার উপর। ইবন কাসীর তাঁদের উপর নিয়ামতটির নাম বলেন: আল্লাহর কাছে আত্মসমর্পণ আর তাঁর উপর ঈমান। সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটি এভাবে এসেছে: তাঁদের তুমি বানিয়েছ মুসলিম, যারা তোমার উপর ঈমান রাখে। সা'দী এ শব্দের পেছনের নীতিটা বলে দেন: পিতামাতার উপর নিয়ামত মানে সন্তানের উপরও নিয়ামত। এ কারণেই ছেলে এমন দানের জন্যও শোকর করতে পারে, যা প্রথমে অন্য কারও কাছে পৌঁছেছিল। বাবা-মাকে যা দেওয়া হয়েছিল, তা তাঁর কাছেও এসেছে। তাই শোকরের তালিকায় তিনি সেটাকেও গোনেন।"
          },
          {
            "en": "The father is named in the passage itself. In 27:15 Dawud and Sulayman (AS) share the gift of knowledge and the praise that answered it, and in 27:16 Sulayman inherits Dawud, in kingship and prophethood as Ibn Kathir explains. The son's prayer at the valley stands beside the father's praise: both look at a favour and turn it back to Allah. Of his mother the fetched commentaries say nothing firm. Al-Qurtubi records only a claim that Ibn Ishaq attributes to the People of the Book, and defers it to Surah Sad; it is not repeated here.",
            "bn": "বাবার নাম এ অংশেই আছে। ২৭:১৫ আয়াতে দাঊদ ও সুলাইমান (আঃ) একসাথে জ্ঞানের দান পান, একসাথে প্রশংসাও করেন। ২৭:১৬ আয়াতে সুলাইমান দাঊদের উত্তরাধিকারী হন, ইবন কাসীরের ব্যাখ্যায় রাজত্ব ও নবুওয়াতে। উপত্যকায় ছেলের দোয়া তাই বাবার প্রশংসার পাশেই দাঁড়ায়। দুটোতেই নিয়ামতের দিকে তাকিয়ে তা আল্লাহর দিকে ফিরিয়ে দেওয়া হয়েছে। মায়ের ব্যাপারে আনা তাফসীরগুলো নিশ্চিত কিছু বলে না। কুরতুবী শুধু একটি দাবি উল্লেখ করেন, যা ইবন ইসহাক আহলে কিতাবের বলে জানিয়েছেন, আর বিস্তারিত আলোচনা রেখে দেন সূরা সাদের জন্য। এখানে সেটি আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deed He Would Accept",
          "bn": "যে আমল তিনি কবুল করেন"
        },
        "p": [
          {
            "en": "The second request rides on the same verb: wa an a'mala salihan tardahu, and that I do righteous work You are pleased with. At-Tabari reads it as, and inspire me to act in obedience to You and in what pleases You. Ibn Kathir: a deed You love and are pleased with. As-Sa'di explains what makes a deed pleasing: it agrees with Your command, is done sincerely, and is safe from what spoils it or lessens it.",
            "bn": "দ্বিতীয় চাওয়াটিও একই ক্রিয়ার উপর দাঁড়িয়ে: ওয়া আন আ‘মালা সালিহান তারদাহু, আর যেন এমন নেক আমল করি, যাতে তুমি সন্তুষ্ট। তাবারীর পাঠে: আমার অন্তরে ঢেলে দাও, যেন তোমার আনুগত্যের কাজ আর তোমার পছন্দের কাজ করি। ইবন কাসীর বলেন: এমন আমল, যা তুমি ভালোবাসো এবং যাতে তুমি খুশি। কোন আমল আল্লাহকে সন্তুষ্ট করে, সা'দী তা ব্যাখ্যা করেন: যা তাঁর হুকুমের সাথে মেলে, যা ইখলাসের সাথে করা হয়, আর যা নষ্ট বা ক্ষতিগ্রস্ত করার মতো জিনিস থেকে মুক্ত।"
          },
          {
            "en": "Ma'arif al-Qur'an takes rida here to mean acceptance. Citing Ruh al-Ma'ani, it argues that a righteous deed is not accepted as a matter of course, since acceptance depends on conditions, and that this is why the prophets prayed for acceptance. Its example is Ibrahim and Isma'il (AS) raising the House in 2:127: rabbana taqabbal minna, our Lord, accept from us. The lesson it draws is that whoever has done good should not grow complacent, but ask Allah to accept it.",
            "bn": "মাআরিফুল কুরআন এখানে রিদা-র অর্থ নেয় কবুল। রূহুল মাআনী থেকে সেখানে যুক্তি দেওয়া হয়েছে, নেক আমল আপনাআপনি কবুল হয়ে যায় না। কবুল হওয়া কিছু শর্তের উপর নির্ভর করে, আর এ কারণেই নবীরা আমল কবুলের জন্য দোয়া করতেন। উদাহরণ হিসেবে আসে ২:১২৭ আয়াত: ইবরাহীম ও ইসমাঈল (আঃ) কাবাঘরের ভিত তুলছেন আর বলছেন, রব্বানা তাকাব্বাল মিন্না, হে আমাদের রব, আমাদের পক্ষ থেকে কবুল করো। মাআরিফুল কুরআনের শিক্ষা: নেক কাজ করার পর নিশ্চিন্ত হয়ে বসে থাকা চলে না, বরং আল্লাহর কাছে তা কবুলের দোয়া করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "By Your Mercy, Among Them",
          "bn": "তোমার রহমতে, তাঁদের দলে"
        },
        "p": [
          {
            "en": "The last plea is wa adkhilni bi-rahmatika fi 'ibadika-s-salihin. At-Tabari reads fi as with: admit me with Your righteous servants, whom You chose for Your message and selected for Your revelation, meaning admit me into Paradise where they enter. Ibn Zayd, in at-Tabari, says: with Your righteous servants, the prophets and the believers. Ibn Kathir places the request at death: when You take me, join me with the righteous among Your servants and the Highest Companion among Your friends.",
            "bn": "শেষ প্রার্থনা: ওয়া আদখিলনী বিরাহমাতিকা ফী ‘ইবাদিকাস সালিহীন। তাবারী ফী-র অর্থ করেন সাথে: তোমার নেক বান্দাদের সাথে আমাকে দাখিল করো, যাঁদের তুমি রিসালাতের জন্য বেছে নিয়েছ আর ওহির জন্য বাছাই করেছ। অর্থাৎ জান্নাতে তাঁরা যেখানে প্রবেশ করবেন, আমাকেও সেখানে প্রবেশ করাও। তাবারীর উদ্ধৃতিতে ইবন যায়দ বলেন: তোমার নেক বান্দাদের সাথে, মানে নবী ও মুমিনদের সাথে। ইবন কাসীর চাওয়াটিকে মৃত্যুর সময়ে রাখেন: যখন আমাকে মৃত্যু দেবে, তখন তোমার বান্দাদের মধ্যে নেককারদের সাথে, আর তোমার বন্ধুদের মধ্যে সর্বোচ্চ সঙ্গীদের সাথে আমাকে মিলিয়ে দিও।"
          },
          {
            "en": "Al-Baghawi reads it as belonging: admit me into their number, record my name with theirs, gather me in their company. He cites Ibn Abbas: he means with Ibrahim, Isma'il, Ishaq, Ya'qub and the prophets after them. Then, as it is said, a second view: admit me into Paradise by Your mercy. Al-Qurtubi gives Ibn Zayd's with and the view that it means among Your righteous servants. As-Sa'di says this mercy includes Paradise, and is appointed for the righteous across their differing ranks.",
            "bn": "বাগাভী একে দেখেন দলভুক্ত হওয়া হিসেবে: তাঁদের দলে আমাকে দাখিল করো, তাঁদের নামের সাথে আমার নাম লিখে রাখো, তাঁদের দলের সাথে আমার হাশর করো। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: এখানে উদ্দেশ্য ইবরাহীম, ইসমাঈল, ইসহাক, ইয়াকূব আর তাঁদের পরের নবীরা। এরপর 'বলা হয়েছে' বলে দ্বিতীয় মত আনেন: তোমার রহমতে আমাকে জান্নাতে দাখিল করো। কুরতুবী আনেন ইবন যায়দের 'সাথে' অর্থটি, আর এ মতও যে অর্থ হলো তোমার নেক বান্দাদের অন্তর্ভুক্ত করো। সা'দী বলেন, এই রহমতের মধ্যে জান্নাতও আছে, আর রহমত রাখা হয়েছে নেককারদের জন্য, তাঁদের মর্যাদার স্তর যত ভিন্নই হোক।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the means the verse names: even with good deeds done and accepted, entry into Paradise depends on Allah's grace. It cites, through Ruh al-Ma'ani, a narration that no one enters Paradise by his deeds alone, without naming a collection, so it is not quoted here. The story then moves on: in 27:20 he looks for the hoopoe, and in 27:40, before the throne, he says, this is from the favour of my Lord, to test me whether I am grateful.",
            "bn": "আয়াত যে মাধ্যমের নাম নিয়েছে, মাআরিফুল কুরআন তার উপর জোর দেয়: নেক আমল করা হলেও, এমনকি কবুল হলেও, জান্নাতে প্রবেশ আল্লাহর অনুগ্রহের উপর নির্ভর করে। রূহুল মাআনী থেকে সেখানে একটি বর্ণনা আনা হয়েছে যে কেউ শুধু নিজের আমলের জোরে জান্নাতে যাবে না। কোনো হাদীসগ্রন্থের নাম দেওয়া হয়নি, তাই এখানে তা উদ্ধৃত হলো না। এরপর কাহিনি সামনে এগোয়। ২৭:২০ আয়াতে তিনি হুদহুদকে খোঁজেন। আর ২৭:৪০ আয়াতে সিংহাসন সামনে দেখে বলেন: এটা আমার রবের অনুগ্রহ, আমাকে পরীক্ষা করার জন্য, আমি শোকর করি কি না।"
          }
        ]
      }
    ]
  },
  "27:21": {
    "sections": [
      {
        "h": {
          "en": "A Gap in the Ranks",
          "bn": "সারিতে এক শূন্যস্থান"
        },
        "p": [
          {
            "en": "The scene opens in 27:20. Sulayman (AS) inspects the birds that served him and asks: why do I not see the hoopoe, or is he among the absent? Al-Muyassar explains that he had a particular, well-known hoopoe and did not find it, and when it became clear that the bird was away, he said the words of this verse. As-Sa'di says that he then grew angry with it and threatened it. Al-Baghawi puts it briefly: then he threatened it for its absence.",
            "bn": "দৃশ্যের শুরু ২৭:২০ আয়াতে। সুলাইমান (আঃ) তাঁর অধীন পাখিদের খোঁজখবর নিলেন, তারপর বললেন: কী ব্যাপার, হুদহুদকে দেখছি না যে? নাকি সে অনুপস্থিতদের দলে? মুয়াসসার ব্যাখ্যা করে, তাঁর কাছে ছিল বিশেষ একটি হুদহুদ, যাকে সবাই চিনত। সেটিকে তিনি খুঁজে পেলেন না। যখন পরিষ্কার হলো যে পাখিটি সত্যিই নেই, তখন তিনি এ আয়াতের কথাগুলো বললেন। সা'দী বলেন, এরপর তিনি তার উপর রাগান্বিত হলেন এবং তাকে হুমকি দিলেন। বাগাভী এক কথায় সারেন: তারপর অনুপস্থিতির জন্য তিনি তাকে শাস্তির ভয় দেখালেন।"
          },
          {
            "en": "In Arabic the verse is nine words, built on three verbs sealed with the heavy nun of emphasis: la-u'adhdhibannahu 'adhaban shadidan, I will surely punish him with a severe punishment; aw la-adhbahannahu, or I will surely slaughter him; aw la-ya'tiyanni bi-sultanin mubin, or he will surely bring me a clear authority. At-Tabari reads the opening as an oath: once Sulayman was told the hoopoe had not come and was absent, he swore. The third clause, as the commentators show, is of another kind.",
            "bn": "আরবিতে আয়াতটি নয়টি শব্দের। ভর তিনটি ক্রিয়ার উপর, আর প্রতিটির শেষে জোর দেওয়ার ভারী নূন: লা-উআযযিবান্নাহু আযাবান শাদীদা, আমি অবশ্যই তাকে কঠিন শাস্তি দেব; আও লা-আযবাহান্নাহু, অথবা অবশ্যই তাকে জবাই করব; আও লা-ইয়া'তিয়ান্নী বিসুলতানিম মুবীন, অথবা সে অবশ্যই আমার কাছে স্পষ্ট প্রমাণ নিয়ে আসবে। তাবারী শুরুর অংশকে কসম হিসেবে পড়েন। সুলাইমানকে যখন জানানো হলো যে হুদহুদ হাজির হয়নি, সে অনুপস্থিত, তখন তিনি কসম করলেন। তবে তাফসীরকারেরা দেখান, তৃতীয় অংশটির ধরন আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Feathers, Sun and Ants",
          "bn": "পালক, রোদ আর পিঁপড়া"
        },
        "p": [
          {
            "en": "What was the severe punishment? At-Tabari says that, as was reported of him, Sulayman's way of punishing a bird was to pluck its feathers, and that the people of interpretation said the same. He gives it from Ibn Abbas through Sa'id ibn Jubayr, and from Qatada and ad-Dahhak. Mujahid, in Ibn Abi Najih's report, says all of its feathers; in Ibn Jurayj's report from him, all the hoopoe's feathers, so that it could not doze for a moment. Yazid ibn Ruman speaks of plucking the wing, or in al-Qurtubi's wording, both wings.",
            "bn": "কঠিন শাস্তিটা কী ছিল? তাবারী বলেন, তাঁর সম্পর্কে যা বর্ণিত আছে, সে অনুযায়ী কোনো পাখিকে শাস্তি দিতে হলে সুলাইমান তার পালক ছিঁড়ে ফেলতেন। তাফসীরবিদেরাও একই কথা বলেছেন। এ মত তিনি আনেন সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর কাতাদা ও দাহহাক থেকে। ইবন আবী নাজীহের বর্ণনায় মুজাহিদ বলেন, সব পালক। ইবন জুরাইজের বর্ণনায় তাঁর কথা আরও স্পষ্ট: হুদহুদের সব পালক ছিঁড়ে ফেলা, যাতে সে এক মুহূর্তও ঝিমোতে না পারে। ইয়াযীদ ইবন রূমান বলেন ডানার পালক ছেঁড়ার কথা, কুরতুবীর ভাষ্যে দুই ডানার।"
          },
          {
            "en": "Others add the sun. At-Tabari has Ibn Abbas, by two chains, one through Mujahid, say: plucking him and setting him in the sun, and Husayn ibn Abi Shaddad says the same. Ibn Kathir gives it from 'Abdullah ibn Shaddad, then reports from several of the early generation that he would pluck its feathers and leave it lying for the small ants and the ants to eat. These are all words of the Companions and those after them; the verse itself leaves the punishment unnamed.",
            "bn": "কেউ কেউ এর সঙ্গে রোদের কথা যোগ করেন। তাবারীতে ইবন আব্বাস (রাঃ) দুটি সনদে, যার একটি মুজাহিদের মাধ্যমে, বলেন: পালক ছিঁড়ে রোদে ফেলে রাখা। হুসাইন ইবন আবী শাদ্দাদও একই কথা বলেন। ইবন কাসীর কথাটি আনেন আবদুল্লাহ ইবন শাদ্দাদ থেকে। তারপর সালাফের কয়েকজনের মত উল্লেখ করেন: পালক ছিঁড়ে তাকে ফেলে রাখা হবে, ছোট পিঁপড়া আর পিঁপড়া তাকে খেয়ে ফেলবে। এগুলো সবই সাহাবি ও তাঁদের পরবর্তীদের কথা। আয়াত নিজে শাস্তির নাম বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Cage, Tar or Dismissal",
          "bn": "খাঁচা, আলকাতরা, না বরখাস্ত"
        },
        "p": [
          {
            "en": "Al-Baghawi says plainly that they differed over the punishment he threatened. The most apparent of the sayings, in his judgement, is that he would pluck its feathers and tail and cast it bare in the sun, defenceless against ants and the creeping things of the earth. He then gives Muqatil and Ibn Hayyan: I will smear him with tar and set him in the sun. Then, as things that were said, three more: I will lock him in a cage; I will part him from his mate; I will imprison him with his opposite.",
            "bn": "বাগাভী খোলাখুলি বলেন, যে শাস্তির হুমকি দেওয়া হয়েছিল, তা নিয়ে মতভেদ আছে। তাঁর বিচারে সবচেয়ে স্পষ্ট মত হলো: পালক ও লেজ ছিঁড়ে পাখিটিকে ন্যাড়া অবস্থায় রোদে ফেলে রাখা হবে, পিঁপড়া আর মাটির পোকামাকড় থেকে বাঁচার কোনো উপায় তার থাকবে না। এরপর তিনি মুকাতিল ও ইবন হাইয়ানের কথা আনেন: আমি তার গায়ে আলকাতরা মাখিয়ে রোদে রাখব। তারপর 'বলা হয়েছে' বলে আরও তিনটি মত: তাকে খাঁচায় বন্দি করব; তাকে তার সঙ্গী থেকে আলাদা করব; তাকে তার বিপরীত স্বভাবের কারও সঙ্গে আটকে রাখব।"
          },
          {
            "en": "Al-Qurtubi's list, also under it was said, runs further. The punishment was to place him with his opposites, and he cites a saying: the narrowest of prisons is the company of opposites. Or to bind him to serving his peers; or the cage; or the sun after plucking; or sending him away from my service, for kings discipline by withdrawal. The readings stand side by side, and beyond al-Baghawi's preference neither commentator decides between them. Nor does this reflection.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা, সেটিও 'বলা হয়েছে' দিয়ে। শাস্তি হলো তাকে বিপরীত স্বভাবের সঙ্গীদের মাঝে রাখা। এখানে তিনি একটি উক্তি আনেন: সবচেয়ে সংকীর্ণ কারাগার হলো বিপরীত স্বভাবের লোকের সঙ্গে বসবাস। অথবা সমকক্ষদের সেবায় তাকে বাধ্য করা; অথবা খাঁচা; অথবা পালক ছেঁড়ার পর রোদ; অথবা নিজের খেদমত থেকে তাকে দূরে সরিয়ে দেওয়া, কারণ রাজারা দূরে সরিয়ে রেখেই আদব শেখান। মতগুলো পাশাপাশি দাঁড়িয়ে আছে। বাগাভীর পছন্দটুকু ছাড়া কোনো তাফসীরকার এগুলোর মধ্যে ফয়সালা করেননি। এ লেখাও করবে না।"
          },
          {
            "en": "The second clause is glossed alike. At-Tabari reads aw la-adhbahannahu as or I will kill him, and ad-Dahhak says the same there; Ibn Kathir has killing him, and al-Baghawi, I will cut his throat. As-Sa'di places the first threat below the second: a severe punishment short of killing. A scholar in Ibn Zayd's report reasons the same way. Asked what the severe punishment could be, if the second is slaughter, he answered: plucking its feathers and leaving it a quivering scrap of flesh.",
            "bn": "দ্বিতীয় অংশের ব্যাখ্যা সবার কাছে একই রকম। তাবারী আও লা-আযবাহান্নাহুর অর্থ করেন: অথবা তাকে হত্যা করব। সেখানে দাহহাকও তা-ই বলেন। ইবন কাসীর বলেন, অর্থাৎ তাকে মেরে ফেলা; বাগাভী বলেন, তার গলা কেটে ফেলব। সা'দী প্রথম হুমকিকে রাখেন দ্বিতীয়টির নিচে: হত্যার চেয়ে কম, তবে কঠিন শাস্তি। ইবন যায়দের বর্ণনায় এক আলিমও একইভাবে ভাবেন। তাঁকে জিজ্ঞেস করা হয়েছিল, দ্বিতীয়টি যদি জবাই হয়, তবে কঠিন শাস্তিটা কী? তিনি বলেন: পালক ছিঁড়ে তাকে কাঁপতে থাকা এক টুকরো মাংস বানিয়ে ফেলে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hearing Inside the Threat",
          "bn": "হুমকির ভেতরেই শুনানি"
        },
        "p": [
          {
            "en": "Then comes the third clause: or he will bring me a clear authority. As-Sa'di sees in it the measure of the man. It was, he says, from the completeness of Sulayman's scrupulousness and fairness that he did not swear to punishment or killing alone, because that is only for a sin, and the absence might have had a clear excuse. So he made the exception, out of his scrupulousness and his acumen. The threat carried its own hearing inside it.",
            "bn": "এরপর তৃতীয় অংশ: অথবা সে আমার কাছে স্পষ্ট প্রমাণ নিয়ে আসবে। সা'দী এর মধ্যে মানুষটির মাপ দেখতে পান। তিনি বলেন, সুলাইমানের পরহেজগারি আর ইনসাফ ছিল পূর্ণাঙ্গ। তাই তিনি শুধু শাস্তি বা হত্যার কসম করেননি, কারণ এমন সাজা কেবল গুনাহর জন্যই হয়। আর হতে পারে, অনুপস্থিতির পেছনে স্পষ্ট কোনো ওজর ছিল। এই পরহেজগারি আর বিচক্ষণতা থেকেই তিনি ব্যতিক্রমটি রেখে দিলেন। হুমকির ভেতরেই ছিল শুনানির ব্যবস্থা।"
          },
          {
            "en": "Al-Muyassar gives each clause its reason: a severe punishment for his absence, as discipline; or slaughter as a penalty, since he had neglected the task he was made to serve; or a manifest proof that holds an excuse for his absence. Ma'arif al-Qur'an draws the counsel for anyone in charge. There is, it says, a subtle hint that when someone falters, a ruler or administrator should investigate thoroughly before punishing; the punishment should be enforced only when the guilt is established, and otherwise the person should be forgiven.",
            "bn": "মুয়াসসার প্রতিটি অংশের সঙ্গে কারণ জুড়ে দেয়। কঠিন শাস্তি অনুপস্থিতির জন্য, আদব শেখাতে। জবাই সাজা হিসেবে, কারণ যে কাজে তাকে নিয়োজিত করা হয়েছিল, তাতে সে গাফিলতি করেছে। আর স্পষ্ট প্রমাণ, যার মধ্যে থাকবে অনুপস্থিতির ওজর। মাআরিফুল কুরআন এখান থেকে দায়িত্বশীলদের জন্য নসিহত বের করে। তার মতে আয়াতে সূক্ষ্ম ইঙ্গিত আছে: কেউ কাজে ত্রুটি করলে শাসক বা প্রশাসকের উচিত শাস্তির আগে ভালো করে তদন্ত করা। দোষ প্রমাণিত হলেই কেবল শাস্তি কার্যকর হবে, নইলে তাকে মাফ করে দিতে হবে।"
          },
          {
            "en": "Ma'arif also calls it part of political sagacity to punish an absentee after due scrutiny. The story keeps that order. The threat is spoken while the hoopoe is away, yet nothing is done before it returns and speaks. Even after its report, Sulayman (AS) says in 27:27: we will see whether you have told the truth or are of the liars. The excuse is heard first, and then it is tested.",
            "bn": "মাআরিফুল কুরআন আরও বলে, যথাযথ যাচাইয়ের পরই অনুপস্থিতকে শাস্তি দেওয়া রাজনৈতিক প্রজ্ঞার অংশ। কাহিনিও এই ক্রম মেনে চলে। হুমকি দেওয়া হয় হুদহুদের অনুপস্থিতিতে, অথচ সে ফিরে এসে কথা বলার আগে কিছুই করা হয় না। তার খবর শোনার পরও সুলাইমান (আঃ) ২৭:২৭ আয়াতে বলেন: আমরা দেখব, তুমি সত্য বলেছ, নাকি তুমি মিথ্যাবাদীদের একজন। আগে ওজর শোনা হয়, তারপর তা যাচাই করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Sultan Means Proof",
          "bn": "সুলতান যখন দলিল"
        },
        "p": [
          {
            "en": "Sultan is often rendered authority, as in the translation here; the commentators read it as proof. At-Tabari glosses it as a proof whose soundness and truth are plain to whoever hears it. He relays from Ibn Abbas, through Sa'id ibn Jubayr, that every sultan in the Qur'an is a proof, and the same from 'Ikrima. In another report 'Ikrima heard Ibn Abbas say it and add: the hoopoe had a sultan.",
            "bn": "সুলতান শব্দের অনুবাদ প্রায়ই করা হয় কর্তৃত্ব বা অনুমোদন; তাফসীরকারেরা এখানে একে পড়েন প্রমাণ হিসেবে। তাবারীর ব্যাখ্যায় এর অর্থ এমন দলিল, যার সত্যতা আর বাস্তবতা শ্রোতার কাছে পরিষ্কার। তারপর তিনি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: কুরআনে যেখানেই সুলতান, সেখানেই তার অর্থ দলিল। ইকরিমা থেকেও একই কথা আনেন। আরেক বর্ণনায় ইকরিমা ইবন আব্বাস (রাঃ)-কে এ কথা বলতে শোনেন, সঙ্গে এটুকুও: হুদহুদের কাছে সুলতান ছিল।"
          },
          {
            "en": "In a further report in at-Tabari, Ibn Abbas says: a clear evidence by which I would excuse him, and compares the words of 40:35, those who dispute about the signs of Allah without any sultan, that is, without evidence. Ad-Dahhak makes the same comparison. Qatada says: a clear excuse. Wahb ibn Munabbih: a proof that excuses him in his absence. Ibn Zayd: an excuse for which I would excuse him. Ibn Kathir: a clear, evident excuse.",
            "bn": "তাবারীর আরেক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: এমন স্পষ্ট প্রমাণ, যার ভিত্তিতে আমি তার ওজর মেনে নিতে পারি। সঙ্গে তিনি তুলনা টানেন ৪০:৩৫ আয়াতের সঙ্গে: যারা কোনো সুলতান ছাড়াই আল্লাহর আয়াত নিয়ে বিতর্ক করে, অর্থাৎ কোনো প্রমাণ ছাড়া। দাহহাকও একই তুলনা টানেন। কাতাদা বলেন: স্পষ্ট ওজর। ওয়াহব ইবন মুনাব্বিহ বলেন: এমন দলিল, যা তার অনুপস্থিতির ওজর হবে। ইবন যায়দ বলেন: এমন ওজর, যা আমি মেনে নেব। ইবন কাসীর বলেন: পরিষ্কার, সুস্পষ্ট ওজর।"
          },
          {
            "en": "So the authority Sulayman (AS) asks for is not a rank but an argument, and he names it before he knows whether it exists. In the same breath as the oath, he sets the terms on which he will accept an answer. When the bird returns in 27:22 with certain news, the remark of Ibn Abbas holds true: the hoopoe had a sultan.",
            "bn": "তাহলে সুলাইমান (আঃ) যে সুলতান চাইছেন, তা কোনো পদমর্যাদা নয়, একটি যুক্তি। আর তা আদৌ আছে কি না জানার আগেই তিনি সেটির নাম বলে দিচ্ছেন। কসমের সঙ্গে একই নিঃশ্বাসে তিনি ঠিক করে দেন, কোন শর্তে জবাব গ্রহণ করবেন। ২৭:২২ আয়াতে পাখিটি যখন নিশ্চিত খবর নিয়ে ফেরে, তখন ইবন আব্বাস (রাঃ)-এর কথাটিই সত্য হয়ে ওঠে: হুদহুদের কাছে সুলতান ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Did He Make an Exception?",
          "bn": "তিনি কি ব্যতিক্রম রেখেছেন?"
        },
        "p": [
          {
            "en": "Ibn Kathir relays a short exchange from Sufyan ibn 'Uyayna and 'Abdullah ibn Shaddad. When the hoopoe came back, the birds said to it: what kept you? Sulayman has vowed your blood. It asked: did he make an exception? They said yes, and recited his words to the end: or he will bring me a clear authority. The hoopoe said: then I am saved. At-Tabari has a shorter form from 'Abdullah ibn Shaddad: the birds met it and told it, and it said, did he not make an exception?",
            "bn": "ইবন কাসীর সুফইয়ান ইবন উয়াইনা ও আবদুল্লাহ ইবন শাদ্দাদ থেকে ছোট্ট একটি কথোপকথন আনেন। হুদহুদ ফিরে এলে পাখিরা তাকে বলল: কিসে তোমাকে আটকে রেখেছিল? সুলাইমান তো তোমার রক্ত ঝরানোর মানত করেছেন! সে জিজ্ঞেস করল: তিনি কি কোনো ব্যতিক্রম রেখেছেন? তারা বলল, হ্যাঁ, আর শেষ পর্যন্ত তাঁর কথাগুলো শুনিয়ে দিল: অথবা সে আমার কাছে স্পষ্ট প্রমাণ নিয়ে আসবে। হুদহুদ বলল: তাহলে আমি বেঁচে গেছি। তাবারীতে আবদুল্লাহ ইবন শাদ্দাদ থেকে আরও সংক্ষিপ্ত রূপ আছে: পাখিরা তার সঙ্গে দেখা করে খবরটা দিল, আর সে বলল, তিনি কি ব্যতিক্রম রাখেননি?"
          },
          {
            "en": "This is a report from the early generation, not from the Prophet ﷺ, and it is told as such. Its point already sits in the verse. The bird does not ask how angry the king was or how severe the threat; it asks whether the sentence left a door. It trusts that the words of Sulayman (AS) will be kept as spoken, the exception included.",
            "bn": "এটি সালাফের বর্ণনা, নবী ﷺ থেকে নয়, আর এখানে সেভাবেই বলা হলো। এর মূল কথাটা অবশ্য আয়াতেই আছে। পাখিটি জানতে চায় না রাজা কতটা রেগে আছেন, বা হুমকি কতটা কঠিন। সে শুধু জানতে চায়, বাক্যে কোনো দরজা খোলা আছে কি না। তার ভরসা, সুলাইমান (আঃ)-এর কথা যেমন বলা হয়েছে, তেমনই রাখা হবে, ব্যতিক্রমটুকুসহ।"
          },
          {
            "en": "Two more things are attached to this moment. Ibn Kathir relays from Mujahid, and al-Qurtubi from 'Ikrima through the book Nawadir al-Usul, a saying that links the hoopoe's escape to how it treated its mother, or its parents. It is their word, not a word of the Prophet ﷺ, and nothing is built on it here. Al-Baghawi tells a long story of where the hoopoe went and how it was brought back, introduced only as what the scholars mentioned, with no chain. It is not retold here.",
            "bn": "এ মুহূর্তের সঙ্গে আরও দুটি বিষয় জুড়ে আছে। ইবন কাসীর মুজাহিদ থেকে, আর কুরতুবী নাওয়াদিরুল উসূল গ্রন্থের সূত্রে ইকরিমা থেকে একটি উক্তি আনেন, যা হুদহুদের রেহাই পাওয়াকে তার মায়ের, বা মা-বাবার, প্রতি আচরণের সঙ্গে জুড়ে দেয়। এটি তাঁদের কথা, নবী ﷺ-এর কথা নয়, আর এর উপর এখানে কিছু দাঁড় করানো হয়নি। বাগাভী এক দীর্ঘ কাহিনি বলেন: হুদহুদ কোথায় গিয়েছিল আর কীভাবে তাকে ফিরিয়ে আনা হলো। কাহিনিটি তিনি আনেন শুধু 'আলিমরা যা উল্লেখ করেছেন' বলে, কোনো সনদ ছাড়া। এখানে তা আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed by the Fault",
          "bn": "দোষের মাপে শাস্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with a ruling: the verse shows that a penalty is set by the size of the fault, not the size of the body, though whoever is punished is treated gently in its timing and manner. He explains why Sulayman (AS) took this line with the hoopoe: as sternness towards the disobedient, and as a penalty for neglecting his turn of duty and his rank. Then, closing with Allah knows best, he adds that it is as though Allah permitted this to him, as He permitted slaughtering cattle and birds for food and other benefits.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন একটি বিধান দিয়ে: আয়াতটি দেখায়, শাস্তি নির্ধারিত হয় দোষের পরিমাণ অনুযায়ী, শরীরের আকার অনুযায়ী নয়। তবে যাকে শাস্তি দেওয়া হয়, তার প্রতি সময় ও পদ্ধতিতে নরম আচরণ করা হয়। সুলাইমান (আঃ) কেন হুদহুদের প্রতি এমন অবস্থান নিলেন, তাও তিনি বলেন: নাফরমানদের প্রতি কঠোরতা দেখাতে, আর নিজের পালা ও পদের দায়িত্বে গাফিলতির সাজা হিসেবে। তারপর 'আল্লাহই ভালো জানেন' বলে শেষ করার আগে তিনি যোগ করেন: যেন আল্লাহ তাঁকে এর অনুমতি দিয়েছিলেন, যেমন খাদ্য ও অন্যান্য উপকারের জন্য গবাদি পশু আর পাখি জবাইয়ের অনুমতি দিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an relays the point from al-Qurtubi and carries it into practice. The permission given to Sulayman (AS), it says, resembles the permission, still valid, to slaughter animals for their flesh, bones and skin. Likewise, if domestic animals such as the cow, horse, camel or donkey fail in their normal work, it is permissible even now to discipline them moderately. Punishing animals other than domestic ones, it adds, is not permissible under Islamic law.",
            "bn": "মাআরিফুল কুরআন কথাটি কুরতুবী থেকে এনে বাস্তব জীবনে নিয়ে যায়। তার মতে সুলাইমান (আঃ)-কে দেওয়া অনুমতি সেই অনুমতির মতো, যা আজও বহাল: মাংস, হাড় ও চামড়া কাজে লাগানোর জন্য পশু জবাই করা। তেমনি গরু, ঘোড়া, উট বা গাধার মতো গৃহপালিত পশু যদি তাদের স্বাভাবিক কাজ না করে, তবে আদব শেখাতে এখনো তাদের পরিমিত শাস্তি দেওয়া জায়েয। তবে গৃহপালিত নয় এমন প্রাণীকে শাস্তি দেওয়া, মাআরিফ যোগ করে, ইসলামী শরীয়তে জায়েয নয়।"
          },
          {
            "en": "Al-Qurtubi also pauses on the third verb. The lam of la-ya'tiyanni, he says, is not the lam of an oath, because Sulayman (AS) cannot swear to what the hoopoe will do; but because it follows la-u'adhdhibannahu, which can be sworn to, it is treated the same way. He and al-Baghawi both note that Ibn Kathir the reciter, a different man from the commentator, alone read la-ya'tiyannani with two nuns; the others read one doubled nun.",
            "bn": "কুরতুবী তৃতীয় ক্রিয়াটির ব্যাকরণেও থামেন। তিনি বলেন, লা-ইয়া'তিয়ান্নীর লাম কসমের লাম নয়, কারণ হুদহুদ কী করবে, তার উপর সুলাইমান (আঃ) কসম খেতে পারেন না। তবে লা-উআযযিবান্নাহুর ঠিক পরে এসেছে বলে, যার উপর কসম খাওয়া যায়, একে সেটির মতোই ধরা হয়েছে। কুরতুবী ও বাগাভী দুজনই জানান, কারী ইবন কাসীর, যিনি তাফসীরকার ইবন কাসীর নন, একাই পড়েছেন লা-ইয়া'তিয়ান্নানী, দুটি নূন দিয়ে। বাকিরা পড়েছেন তাশদীদযুক্ত একটি নূন দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Threat Does Not Permit",
          "bn": "এ হুমকি যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what a prophet-king said about a single bird in his own host, under a permission that al-Qurtubi, hedging with as though, ascribes to Allah. It gives no one today leave to torment animals; Ma'arif al-Qur'an limits even moderate discipline to domestic animals that fail their work. Nor does it license punishing a person on suspicion. Its own third clause, as as-Sa'di and Ma'arif read it, makes the verdict wait on the excuse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, এক নবী-রাজা তাঁর নিজের বাহিনীর একটি পাখি সম্পর্কে কী বলেছিলেন, এমন এক অনুমতির অধীনে, যাকে কুরতুবী 'যেন' শব্দে সাবধানে আল্লাহর দিকে সম্পর্কিত করেন। আজ কাউকে প্রাণী নির্যাতনের অনুমতি এ আয়াত দেয় না। মাআরিফুল কুরআন পরিমিত আদব শেখানোকেও সীমিত রাখে সেই গৃহপালিত পশুর মধ্যে, যারা নিজের কাজ করে না। সন্দেহের বশে কোনো মানুষকে শাস্তি দেওয়ার অনুমতিও এতে নেই। সা'দী ও মাআরিফের পাঠে আয়াতের নিজের তৃতীয় অংশই রায়কে ওজরের অপেক্ষায় রাখে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it; what they give are the words of the Companions and those after them. A narration about not killing the hoopoe is discussed with 27:24 and is not repeated here. The story's own sequel is the better commentary: the bird comes back with certain news, and the threat gives way to a hearing.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। সেগুলোতে যা আছে, তা সাহাবি ও তাঁদের পরবর্তীদের কথা। হুদহুদকে হত্যা না করা নিয়ে যে বর্ণনা আছে, তার আলোচনা ২৭:২৪ আয়াতে, এখানে তা আর আনা হলো না। কাহিনির নিজের পরের অংশই সবচেয়ে ভালো ব্যাখ্যা: পাখিটি নিশ্চিত খবর নিয়ে ফেরে, আর হুমকির জায়গা নেয় শুনানি।"
          },
          {
            "en": "So the verse leaves a habit to practise. Firmness about duty is not the fault here; a king who counts his birds is right to ask after a missing bird. The question is whether firmness has room inside it for what has not yet been heard. Before deciding what someone's absence means, we can do what this sentence does: name the consequence, name in the same breath what would clear them, and then wait to see which arrives.",
            "bn": "তাই আয়াতটি চর্চা করার মতো একটি অভ্যাস রেখে যায়। দায়িত্বের ব্যাপারে দৃঢ়তা এখানে দোষের কিছু নয়। যে রাজা নিজের পাখিদের গুনে দেখেন, হারানো পাখির খোঁজ নেওয়া তাঁর জন্য ঠিকই। প্রশ্ন হলো, সেই দৃঢ়তার ভেতরে এখনো না-শোনা কথার জন্য জায়গা আছে কি না। কারও অনুপস্থিতির মানে ঠিক করার আগে আমরাও এই বাক্যের মতো করতে পারি: পরিণতির কথা বলি, একই নিঃশ্বাসে বলি কী পেলে সে দায়মুক্ত হবে, তারপর অপেক্ষা করি, কোনটি আসে।"
          }
        ]
      }
    ]
  },
  "27:23": {
    "sections": [
      {
        "h": {
          "en": "Three Facts From Sheba",
          "bn": "সাবা থেকে তিনটি খবর"
        },
        "p": [
          {
            "en": "The hoopoe had come back late to a king who had sworn to punish it unless it brought a clear proof (27:21). It opened with a bold claim: I have encompassed what you have not, and I bring you certain news from Saba' (27:22). Al-Qurtubi and al-Baghawi both picture Sulayman (AS) answering with a question: and what is that? This verse is the reply. As-Sa'di puts it in a phrase: here the bird explains the news it had promised.",
            "bn": "হুদহুদ ফিরেছিল দেরি করে। রাজা আগেই কসম খেয়ে বলেছিলেন, স্পষ্ট প্রমাণ না আনলে তাকে শাস্তি দেবেন (২৭:২১)। ফিরে এসে সে শুরু করল এক সাহসী দাবি দিয়ে: আপনি যা জানেন না, আমি তা জেনে এসেছি, আর সাবা থেকে আপনার জন্য নিশ্চিত খবর এনেছি (২৭:২২)। কুরতুবী ও বাগাভী দুজনেই দেখান, সুলাইমান (আঃ) তখন জানতে চাইলেন: সেটা কী? এ আয়াত সেই প্রশ্নেরই জবাব। সা'দী এক কথায় বলেন, যে খবরের কথা পাখি দিয়েছিল, এখানে সে তা খুলে বলছে।"
          },
          {
            "en": "The answer comes in three short clauses. Inni wajadtu imra'atan tamlikuhum: I found a woman ruling them. Wa-utiyat min kulli shay': and she has been given of everything. Wa-laha 'arshun 'azim: and she has a great throne. Al-Muyassar keeps the same order in its paraphrase: a woman governing the people of Saba', given everything among the means of this world, with a seat of great worth on which she sits to run her kingdom. Who rules, what she holds, where she sits: the bird reports these and stops. Their worship waits for the next verse.",
            "bn": "জবাবটা তিনটি ছোট বাক্যে। ইন্নী ওয়াজাদতু ইমরাআতান তামলিকুহুম: আমি দেখলাম, এক নারী তাদের শাসন করছেন। ওয়া উতিয়াত মিন কুল্লি শাই: তাঁকে সব কিছু থেকেই দেওয়া হয়েছে। ওয়া লাহা আরশুন আজীম: আর তাঁর আছে বিরাট সিংহাসন। মুয়াসসারের ব্যাখ্যাও একই ক্রমে চলে। এক নারী সাবাবাসীকে শাসন করেন, দুনিয়ার সব উপকরণ তাঁকে দেওয়া হয়েছে, আর আছে মহা মর্যাদার এক আসন, যাতে বসে তিনি রাজ্য চালান। কে শাসন করে, তাঁর হাতে কী আছে, তিনি বসেন কোথায়, পাখি এটুকু জানিয়েই থামে। তাদের ইবাদতের কথা আসবে পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the News Saved It",
          "bn": "যে খবরে হুদহুদ রক্ষা পেল"
        },
        "p": [
          {
            "en": "Why should this news count as an excuse? At-Tabari answers directly. Sulayman (AS), he says, did not think anyone on earth held a kingdom alongside his own, and striving and campaigning in Allah's path had been made dear to him. So when the hoopoe pointed him to a kingdom elsewhere on earth belonging to someone else, and to an unbelieving people worshipping other than Allah, with great reward in the hereafter for striving against them and another kingdom joined to his own, the bird's excuse held and its plea for its absence stood.",
            "bn": "এই খবর অজুহাত হিসেবে টিকল কেন? তাবারী সরাসরি উত্তর দেন। তাঁর ভাষ্যে, সুলাইমান (আঃ) মনে করতেন না যে পৃথিবীতে তাঁর পাশাপাশি আর কারও রাজত্ব আছে। তা ছাড়া আল্লাহর পথে জিহাদ ও অভিযান তাঁর কাছে প্রিয় করে দেওয়া হয়েছিল। হুদহুদ তাঁকে পৃথিবীর অন্য প্রান্তে অন্যের হাতে থাকা এক রাজ্যের সন্ধান দিল। খবর দিল এমন কাফির জাতির, যারা আল্লাহ ছাড়া অন্যের ইবাদত করে, যাদের বিরুদ্ধে জিহাদে আখিরাতে বিপুল সওয়াব, আর যাদের রাজ্য তাঁর রাজ্যের সঙ্গে যুক্ত হতে পারে। তখনই পাখির ওজর টিকে গেল, অনুপস্থিতির পক্ষে তার যুক্তিও খাটল।"
          },
          {
            "en": "At-Tabari is reading the story of one prophet and the mission given to him in his own time, and the text shows where it led: a letter, an invitation, a gift sent back, and a queen who in the end submitted with Sulayman to Allah, Lord of the worlds (27:44). His explanation is history read by a commentator, not an instruction to anyone today, and it gives no warrant for any political or military act against any people now. What it does show is why the news mattered to this king: it touched the mission he carried.",
            "bn": "তাবারী এখানে একজন নবীর কাহিনি পড়ছেন, তাঁর নিজের যুগে তাঁকে দেওয়া দায়িত্বের আলোয়। আর কাহিনি কোথায় গিয়ে থেমেছে, কুরআনই তা দেখায়: একটি চিঠি, একটি দাওয়াত, ফেরত পাঠানো উপহার, আর শেষে এক রানি, যিনি সুলাইমানের সঙ্গে জগতসমূহের রব আল্লাহর কাছে আত্মসমর্পণ করলেন (২৭:৪৪)। তাবারীর এই ব্যাখ্যা একজন মুফাসসিরের ইতিহাসপাঠ, আজকের কারও জন্য নির্দেশ নয়। আজ কোনো জাতির বিরুদ্ধে কোনো রাজনৈতিক বা সামরিক পদক্ষেপের বৈধতা এখান থেকে মেলে না। এ থেকে শুধু বোঝা যায়, খবরটা এই রাজার কাছে কেন জরুরি ছিল: তা ছুঁয়ে গিয়েছিল তাঁর বহন করা দায়িত্বকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden Three Days Away",
          "bn": "তিন দিনের পথ, তবু অজানা"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a question a careful reader might ask. How could her place have been hidden from Sulayman (AS), when the distance between his camp and her country was short, a journey of three days, between San'a and Ma'rib? His answer: Allah hid it from him for a purpose, as He hid the place of Yusuf (AS) from Ya'qub (AS). A king who, a few verses earlier, speaks of being taught the speech of birds, and who has jinn, men and birds gathered in his ranks (27:16 and 27:17), did not know what lay a few days away.",
            "bn": "কুরতুবী এমন একটি প্রশ্ন তোলেন, যা মনোযোগী পাঠকের মনে আসতেই পারে। সুলাইমান (আঃ)-এর শিবির থেকে রানির দেশ তো খুব দূরে ছিল না, ৩ দিনের পথ, সানআ আর মা'রিবের মাঝে। তাহলে জায়গাটি তাঁর অজানা রইল কীভাবে? তাঁর উত্তর: আল্লাহ কোনো কল্যাণের জন্য তা তাঁর কাছে গোপন রেখেছিলেন, যেমন ইয়াকুব (আঃ)-এর কাছে গোপন রেখেছিলেন ইউসুফ (আঃ)-এর ঠিকানা। কয়েক আয়াত আগেই যিনি বলেছেন, তাঁকে পাখির ভাষা শেখানো হয়েছে, যাঁর বাহিনীতে জিন, মানুষ আর পাখি সমবেত (২৭:১৬ ও ২৭:১৭), তিনিও জানতেন না কয়েক দিনের দূরত্বে কী আছে।"
          },
          {
            "en": "This is no fault in a prophet. Al-Qurtubi presents it as Allah's own concealment, and the hoopoe's opening words in 27:22 say the same thing from below: I have encompassed what you have not. Even the knowledge of a king given what Sulayman (AS) was given had edges, and Allah set them where He willed. Ya'qub (AS) mourned a son who was alive; Sulayman (AS) ruled within reach of a kingdom he had not heard of. In both stories the gap served a purpose, and in both it was closed at the time Allah chose.",
            "bn": "এতে নবীর কোনো ত্রুটি নেই। কুরতুবী একে দেখান আল্লাহর নিজের গোপন রাখা হিসেবে। ২৭:২২ আয়াতে হুদহুদের প্রথম কথাও নিচ থেকে সেই একই কথা বলে: আপনি যা জানেন না, আমি তা জেনেছি। সুলাইমান (আঃ)-কে যা দেওয়া হয়েছিল, এমন রাজার জ্ঞানেরও সীমা ছিল, আর সে সীমা আল্লাহ যেখানে চেয়েছেন সেখানেই টেনেছেন। ইয়াকুব (আঃ) শোক করেছেন এমন ছেলের জন্য, যে বেঁচে ছিল। সুলাইমান (আঃ) রাজত্ব করেছেন এমন রাজ্যের নাগালের মধ্যে, যার কথা তিনি শোনেননি। দুই কাহিনিতেই এই না-জানার পেছনে উদ্দেশ্য ছিল, আর দুই ক্ষেত্রেই আল্লাহর বেছে নেওয়া সময়ে তার অবসান হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Queen of Contested Names",
          "bn": "নাম নিয়ে বর্ণনার বিরোধ"
        },
        "p": [
          {
            "en": "The verse gives her no name; the commentators do, and their reports do not agree. Al-Hasan al-Basri, in Ibn Kathir, calls her Bilqis bint Sharahil, queen of Saba', and al-Qurtubi and al-Baghawi use the same name, while Ibn Jurayj calls her Bilqis bint Dhi Sharkh. Several reports make her mother a jinn and then differ on who that was: Far'a for Zuhayr ibn Muhammad, Bal'ama bint Shaysan in a report al-Qurtubi relays from 'Uthman ibn Hadir, Rayhana bint as-Sakan in al-Baghawi. Al-Baghawi also cites an unnamed 'hadith' on her parentage, giving no collection and no grading.",
            "bn": "আয়াতে রানির নাম নেই। নাম দিয়েছেন মুফাসসিররা, আর তাঁদের বর্ণনা একমত নয়। ইবন কাসীরের উদ্ধৃতিতে হাসান বসরী তাঁকে বলেন বিলকিস বিনতে শারাহীল, সাবার রানি। কুরতুবী ও বাগাভীও এই নামই নেন। আবার ইবন জুরাইজ বলেন বিলকিস বিনতে যী শারখ। কয়েকটি বর্ণনায় তাঁর মাকে জিন বলা হয়েছে, কিন্তু সেই মা কে, তা নিয়ে আবার ভিন্নতা। যুহাইর ইবন মুহাম্মাদের মতে ফারআ, কুরতুবীর উদ্ধৃত উসমান ইবন হাদিরের বর্ণনায় বালআমা বিনতে শাইসান, বাগাভীর মতে রাইহানা বিনতে সাকান। বাগাভী তাঁর বংশপরিচয় নিয়ে নামহীন একটি 'হাদীস'-এর কথাও বলেন, কিন্তু কোন গ্রন্থের, কোন মানের, তা জানাননি।"
          },
          {
            "en": "Names that contradict each other cannot all be right, and nothing in the verse rests on any of them. Al-Qurtubi relays from Ibn 'Atiyya the sentence that keeps a reader honest: what the verse requires is only that she was a woman who ruled the cities of Yemen, with a great kingdom and a great throne, and that she was an unbeliever from an unbelieving people. Al-Baghawi also tells, without a chain, how she came to power by a ruse against a corrupt king. That tale is left aside here, as are the arguments about jinn that some commentators attach at this point.",
            "bn": "পরস্পরবিরোধী সব নাম একসঙ্গে সঠিক হতে পারে না, আর আয়াতের কোনো কথাই এগুলোর উপর নির্ভর করে না। কুরতুবী ইবন আতিয়্যার একটি কথা উদ্ধৃত করেন, যা পাঠককে সংযত রাখে। আয়াত থেকে কেবল এটুকুই আবশ্যিকভাবে আসে: তিনি ছিলেন এক নারী, যিনি ইয়ামানের নগরগুলো শাসন করতেন, তাঁর ছিল বিশাল রাজত্ব আর বিরাট সিংহাসন, আর তিনি ছিলেন কাফির জাতির এক কাফির নারী। বাগাভী কোনো সনদ ছাড়াই আরও বলেন, এক দুশ্চরিত্র রাজার বিরুদ্ধে কৌশল খাটিয়ে তিনি কীভাবে ক্ষমতায় এলেন। সে কাহিনি এখানে বাদ রাখা হলো। কোনো কোনো মুফাসসির এখানে জিন নিয়ে যে বিতর্ক জুড়ে দেন, সেটিও।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything a Monarch Needed",
          "bn": "রাজার যা যা লাগে"
        },
        "p": [
          {
            "en": "Wa-utiyat min kulli shay': she has been given of everything. None of the commentators read for this verse takes it to mean everything without exception. At-Tabari reads it as all that a king is given in the immediate life of this world, the equipment and gear such rulers keep, and al-Hasan, in at-Tabari, says every matter of this world. Ibn Kathir says the worldly goods an established king needs, al-Baghawi the gear and provisions kings require, and as-Sa'di lists wealth, weapons, troops, fortresses and citadels.",
            "bn": "ওয়া উতিয়াত মিন কুল্লি শাই: তাঁকে সব কিছু থেকেই দেওয়া হয়েছে। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর অর্থ করে না ব্যতিক্রমহীন সব কিছু। তাবারীর মতে, দুনিয়ার এই জীবনে একজন রাজাকে যা যা দেওয়া হয়, রাজাদের কাছে যে সাজসরঞ্জাম আর উপকরণ থাকে, সেসব। তাবারীর উদ্ধৃতিতে হাসান বলেন, দুনিয়ার সব বিষয়। ইবন কাসীর বলেন, প্রতিষ্ঠিত রাজার যা দরকার, দুনিয়ার এমন সব সামগ্রী। বাগাভী বলেন, রাজাদের প্রয়োজনীয় সরঞ্জাম ও রসদ। আর সা'দী তালিকা দেন: ধনসম্পদ, অস্ত্র, সৈন্য, দুর্গ ও কেল্লা।"
          },
          {
            "en": "Al-Qurtubi calls the phrase mubalagha, an emphatic way of saying she had what a kingdom needs, and records a second reading: she was given something of everything that existed in her time, the word 'something' left unsaid because the context points to it. Ma'arif al-Qur'an draws the plain consequence. Things not yet invented were not hers, and their absence does not conflict with the verse. 'Everything' here is the full equipment of a ruler of her age, no more.",
            "bn": "কুরতুবী বাক্যটিকে বলেন মুবালাগা, অর্থাৎ জোর দিয়ে বলা: রাজত্বের যা কিছু দরকার, সবই তাঁর ছিল। তিনি আরেকটি ব্যাখ্যাও আনেন। তাঁর যুগে যা যা ছিল, তার প্রত্যেকটি থেকে কিছু না কিছু তাঁকে দেওয়া হয়েছিল। বাক্যে 'কিছু' শব্দটি বলা হয়নি, কারণ প্রসঙ্গ থেকেই তা বোঝা যায়। মাআরিফুল কুরআন এর সহজ ফলটা টানে। যা তখনো আবিষ্কার হয়নি, তা তাঁর কাছে ছিল না, আর তা না থাকা আয়াতের সঙ্গে সাংঘর্ষিক নয়। এখানে 'সব কিছু' মানে সেই যুগের একজন শাসকের পূর্ণ সাজসরঞ্জাম, এর বেশি নয়।"
          },
          {
            "en": "The early reports also try to count her power. In Ibn Kathir, Ibn Abi Hatim relays from Ibn Abbas that she had a thousand commanders, each over a hundred thousand fighters, and al-A'mash relays from Mujahid twelve thousand commanders, each over a hundred thousand. Qatada, through 'Abd ar-Razzaq, gives a smaller court: she came from a royal house, her counsellors were 312 men, each over ten thousand, and her land was Ma'rib, three miles from San'a. Ibn Kathir judges Qatada's report the nearest, though even that, he adds, is a lot for the kingdom of Yemen.",
            "bn": "প্রাচীন বর্ণনাগুলো তাঁর শক্তি গুনেও দেখতে চায়। ইবন কাসীরে আছে, ইবন আবী হাতিম ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তাঁর ছিল এক হাজার সেনাপতি, প্রত্যেকের অধীনে এক লাখ যোদ্ধা। আ'মাশ মুজাহিদ থেকে বর্ণনা করেন ১২ হাজার সেনাপতির কথা, প্রত্যেকের অধীনে এক লাখ। আব্দুর রাযযাকের সূত্রে কাতাদা ছোট এক দরবারের ছবি দেন। তিনি ছিলেন রাজবংশের মেয়ে, তাঁর পরামর্শদাতা ছিল ৩১২ জন, প্রত্যেকের অধীনে ১০ হাজার মানুষ, আর তাঁর দেশ ছিল মা'রিব, সানআ থেকে ৩ মাইল দূরে। ইবন কাসীর কাতাদার বর্ণনাকেই সবচেয়ে কাছাকাছি মনে করেন, যদিও তাঁর মতে ইয়ামানের রাজত্বের জন্য এটাও অনেক বেশি।"
          },
          {
            "en": "Ma'arif al-Qur'an, describing her journey to Sulayman (AS) under 27:38, is blunter about the largest figure. It says the huge number given for her army comes from Israelite traditions and is highly exaggerated on the face of it, and it relays al-Alusi's view that the report giving such a number seems to be a lie. The plain point survives the arithmetic: she ruled a real kingdom with real counsellors, and in 27:32 she turns to them for advice.",
            "bn": "সুলাইমান (আঃ)-এর কাছে রানির যাত্রার আলোচনায়, ২৭:৩৮ আয়াতের অধীনে, মাআরিফুল কুরআন সবচেয়ে বড় সংখ্যাটি নিয়ে আরও স্পষ্ট। সেখানে বলা আছে, তাঁর বাহিনীর বিশাল সংখ্যাটি ইসরাঈলী বর্ণনা থেকে নেওয়া, আর দেখামাত্রই বোঝা যায় তা অনেক বাড়িয়ে বলা। আলূসীর মতও সেখানে আছে: এত বড় সংখ্যার বর্ণনাটি মিথ্যা বলেই মনে হয়। হিসাব বাদ দিলেও মূল কথাটা টিকে থাকে। তিনি সত্যিকারের এক রাজ্য শাসন করতেন, তাঁর সত্যিকারের পরামর্শদাতা ছিল, আর ২৭:৩২ আয়াতে তিনি তাদের কাছেই পরামর্শ চান।"
          }
        ]
      },
      {
        "h": {
          "en": "Great in Worth, Not Breadth",
          "bn": "আকারে নয়, মর্যাদায় বিরাট"
        },
        "p": [
          {
            "en": "Wa-laha 'arshun 'azim: and she has a great throne. At-Tabari glosses 'arsh as kursi, a seat, and is exact about the adjective: great here means great in its worth and the weight of its standing, not in size and breadth. Al-Qurtubi spreads the greatness over both, great in its form and in the rank of rule it carried, and as-Sa'di draws a lesson: great thrones point to a great kingdom, strong authority and many men of counsel.",
            "bn": "ওয়া লাহা আরশুন আজীম: আর তাঁর আছে বিরাট সিংহাসন। তাবারী আরশের অর্থ করেন কুরসি, অর্থাৎ আসন। বিশেষণটি নিয়ে তিনি খুব নির্দিষ্ট: এখানে বিরাট মানে মূল্যে আর মর্যাদার ভারে বিরাট, আকারে বা প্রশস্ততায় নয়। কুরতুবী বিরাটত্বকে দুই দিকেই ছড়িয়ে দেন। গড়নেও বিরাট, যে রাজক্ষমতা তা বহন করত তার মর্যাদাতেও। আর সা'দী এ থেকে শিক্ষা টানেন: বিরাট সিংহাসন বোঝায় বিশাল রাজত্ব, শক্ত শাসন আর বহু পরামর্শদাতা।"
          },
          {
            "en": "Some said 'arsh here means her rule, al-Qurtubi notes, but he calls the first meaning sounder, citing Sulayman's later words, which of you will bring me her throne? (27:38). The reports paint the seat in gold and jewels. At-Tabari relays from Ibn Abbas a noble couch of fine workmanship, made of gold, its legs of jewels and pearls. Ibn Kathir describes gold, gems and pearls; al-Baghawi adds red rubies, green chrysolite and seven chambers, each behind a locked door.",
            "bn": "কুরতুবী জানান, কেউ কেউ বলেছেন এখানে আরশ মানে রাজত্ব। তবে প্রথম অর্থটিকেই তিনি বেশি সঠিক বলেন, আর দলিল হিসেবে আনেন সুলাইমান (আঃ)-এর পরের কথা: তোমাদের মধ্যে কে তার সিংহাসন আমার কাছে নিয়ে আসবে? (২৭:৩৮)। বর্ণনাগুলো আসনটিকে আঁকে সোনা আর রত্নে। তাবারী ইবন আব্বাস (রাঃ) থেকে উদ্ধৃত করেন: সুন্দর কারুকাজের এক অভিজাত পালঙ্ক, সোনার তৈরি, পায়াগুলো রত্ন ও মুক্তার। ইবন কাসীর বলেন সোনা, নানা রত্ন আর মুক্তার কথা। বাগাভী যোগ করেন লাল ইয়াকুত, সবুজ যবরজদ আর সাতটি কক্ষ, প্রতিটির দরজায় তালা।"
          },
          {
            "en": "On its size the reports cannot agree, even when they cite the same man. Al-Qurtubi gives from Ibn Abbas eighty cubits by forty, and thirty high, and Ma'arif al-Qur'an relays the same; al-Baghawi gives from him thirty each way; Muqatil makes it eighty each way. Such figures settle nothing. Az-Zamakhshari, in al-Qurtubi, supplies the proportion: her throne is called great beside the thrones of kings like her, and Allah's Throne beside the heavens and the earth (27:26).",
            "bn": "আকার নিয়ে বর্ণনাগুলো একমত হতে পারে না, একই ব্যক্তির নামে বলা হলেও। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: দৈর্ঘ্যে আশি হাত, প্রস্থে চল্লিশ, উচ্চতায় ত্রিশ। মাআরিফুল কুরআনও একই মাপ উদ্ধৃত করে। বাগাভী তাঁর থেকেই আনেন সব দিকে ত্রিশ হাত। মুকাতিলের মতে সব দিকেই আশি। এমন সংখ্যা কোনো কিছুর মীমাংসা করে না। কুরতুবীর উদ্ধৃতিতে যামাখশারী অনুপাতটা ঠিক করে দেন: রানির সিংহাসন বিরাট তাঁর মতো রাজাদের সিংহাসনের তুলনায়, আর আল্লাহর আরশ বিরাট আসমান ও জমিনের তুলনায় (২৭:২৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying About Khosrau's Daughter",
          "bn": "কিসরার কন্যা প্রসঙ্গে এক বাণী"
        },
        "p": [
          {
            "en": "Three commentators bring a hadith to this verse. Al-Qurtubi and Ma'arif al-Qur'an cite it from al-Bukhari as narrated by Ibn Abbas; al-Baghawi gives it with his own chain through al-Bukhari, from al-Hasan from Abu Bakra. The entry in Sahih al-Bukhari (4425) is narrated by Abu Bakra, as al-Baghawi has it. It opens with Abu Bakra's note that these words later benefited him, then reads: 'When Allah's Messenger (ﷺ) was informed that the Persians had crowned the daughter of Khosrau as their ruler, he said, \"Such people as ruled by a lady will never be successful.\"'",
            "bn": "তিনজন মুফাসসির এ আয়াতের আলোচনায় একটি হাদীস আনেন। কুরতুবী ও মাআরিফুল কুরআন বুখারী থেকে তা উদ্ধৃত করেন ইবন আব্বাস (রাঃ)-এর বর্ণনা বলে। বাগাভী নিজের সনদে বুখারীর মাধ্যমে হাদীসটি আনেন, হাসান থেকে, তিনি আবু বাকরা (রাঃ) থেকে। সহীহ বুখারীতে (৪৪২৫) হাদীসটির বর্ণনাকারী আবু বাকরা (রাঃ), যেমনটি বাগাভী বলেছেন। শুরুতে আবু বাকরা (রাঃ) জানান, এই কথাটি পরে তাঁর উপকারে এসেছিল। তারপর আছে: রাসূলুল্লাহ ﷺ-এর কাছে যখন খবর পৌঁছাল যে পারস্যবাসী কিসরার কন্যাকে তাদের শাসক বানিয়েছে, তিনি বললেন, 'যে জাতি নিজেদের কর্তৃত্ব এক নারীর হাতে দেয়, তারা কখনো সফল হবে না' (আমাদের অনুবাদ)।"
          },
          {
            "en": "The saying was not spoken about this verse or about the queen of Saba'; it answers one report, about the Persians and Khosrau's daughter. Ma'arif al-Qur'an, after citing it, makes a point about the queen herself: her reign over Saba' does not make a religious ruling, unless it were proven that Sulayman (AS) married her and then kept her as queen, and no authentic narration fit to ground a law proves that. Al-Qurtubi and Ma'arif then record what jurists said about women and high office; that is a question of law with its own books, and this reflection leaves it there.",
            "bn": "বাণীটি এ আয়াত বা সাবার রানি সম্পর্কে বলা হয়নি। এটি একটি নির্দিষ্ট খবরের জবাব, পারস্যবাসী আর কিসরার কন্যার খবর। হাদীসটি উদ্ধৃত করার পর মাআরিফুল কুরআন রানি সম্পর্কে আলাদা একটি কথা বলে। সাবায় তাঁর রাজত্ব থেকে শরীয়তের কোনো বিধান দাঁড়ায় না, যদি না প্রমাণিত হয় যে সুলাইমান (আঃ) তাঁকে বিয়ে করে রানি হিসেবে বহাল রেখেছিলেন। আর বিধানের ভিত্তি হওয়ার মতো কোনো সহীহ বর্ণনায় তা প্রমাণিত নয়। এরপর কুরতুবী ও মাআরিফুল কুরআন নারী ও উচ্চ পদ নিয়ে ফকীহদের আলোচনা তুলে ধরেন। সেটি ফিকহের প্রশ্ন, তার আলাদা গ্রন্থ আছে। এই আলোচনা সেদিকে যাবে না।"
          },
          {
            "en": "The boundaries need saying plainly. The verse describes, as the hoopoe saw it, a woman who ruled a wealthy unbelieving people; the fault the bird names, in the next verse, is their worship of the sun, and the story ends with her own submission to Allah (27:44). The verse licenses nothing against women or against any community living today, and neither it nor the hadith brought beside it is a comment on any present-day state, government or ruler.",
            "bn": "সীমারেখাটা সোজাসুজি বলা দরকার। হুদহুদ যেমন দেখেছে, আয়াতটি তেমনই বর্ণনা দেয়: এক নারী, যিনি এক ধনী কাফির জাতিকে শাসন করতেন। পাখি যে দোষের কথা বলে, তা আসে পরের আয়াতে: তাদের সূর্যপূজা। আর কাহিনি শেষ হয় আল্লাহর কাছে রানির নিজের আত্মসমর্পণে (২৭:৪৪)। নারীদের বিরুদ্ধে বা আজকের কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতটি বা তার পাশে আনা হাদীসটি আজকের কোনো রাষ্ট্র, সরকার বা শাসক সম্পর্কে কোনো মন্তব্যও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Thing at Its True Size",
          "bn": "যার যা মাপ, তা-ই"
        },
        "p": [
          {
            "en": "The phrase min kulli shay' has been heard before in this surah: in 27:16 Sulayman (AS) says, wa-utina min kulli shay', and we have been given of everything. None of the commentators read for this verse links the two; the echo is the text's own. The king who said it of himself now hears it said of a queen he never knew. Both gifts were real, and neither was the whole of what Allah gives.",
            "bn": "মিন কুল্লি শাই কথাটি এই সূরায় আগেও এসেছে। ২৭:১৬ আয়াতে সুলাইমান (আঃ) বলেন, ওয়া উতীনা মিন কুল্লি শাই: আমাদের সব কিছু থেকে দেওয়া হয়েছে। এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটি দুটিকে মেলায়নি। এই প্রতিধ্বনি কুরআনের নিজের। যে রাজা নিজের সম্পর্কে কথাটি বলেছিলেন, এখন তিনিই শোনেন অচেনা এক রানি সম্পর্কে একই কথা। দুজনের পাওয়াই সত্য, কিন্তু কোনোটিই আল্লাহর দানের সবটুকু নয়।"
          },
          {
            "en": "The bird also kept an order worth keeping. It named what was truly there, power, wealth and a great throne, before it named the fault, and the fair account made the judgement that followed easier to trust. Then, three verses on, it set every throne beside the one that matters most: a queen's throne can be great, and still be small before the Lord of the Great Throne.",
            "bn": "পাখিটি একটি ক্রমও মেনে চলেছে, যা মেনে চলার মতো। দোষের কথা বলার আগে সে বলেছে যা সত্যিই সেখানে ছিল: ক্ষমতা, সম্পদ, বিরাট সিংহাসন। ন্যায্য বর্ণনা আগে আসায় পরের রায়টাও বিশ্বাস করা সহজ হয়েছে। তারপর তিনটি আয়াত পরে সে প্রতিটি সিংহাসনকে রেখেছে সবচেয়ে বড় আরশের পাশে। রানির সিংহাসন বিরাট হতে পারে, তবু মহান আরশের রবের সামনে তা ছোট।"
          }
        ]
      }
    ]
  },
  "27:24": {
    "sections": [
      {
        "h": {
          "en": "News From a Far Country",
          "bn": "দূর দেশ থেকে খবর"
        },
        "p": [
          {
            "en": "The hoopoe had been missing at the muster, and Sulayman (AS) had promised a reckoning. Then, Ibn Kathir notes, the bird was gone only a short while before it returned with a claim: I have grasped what you have not grasped, and I bring certain news from Sheba. Sheba, he adds, was Himyar, a kingdom in Yemen. A bird that owed its king an account opens not with an excuse but with intelligence its king lacked. The small creature has crossed a border and seen a whole civilisation at prayer.",
            "bn": "পাখিদের হাজিরার সময় হুদহুদকে পাওয়া যায়নি, আর সুলাইমান (আঃ) তাকে জবাবদিহির কথা বলেছিলেন। ইবন কাসীর বলেন, পাখিটা বেশিক্ষণ অনুপস্থিত থাকেনি, অল্প সময়েই ফিরে এসে বলল: আপনি যা জানেন না আমি তা জেনে এসেছি, সাবা থেকে নিশ্চিত খবর নিয়ে এসেছি। সাবা ছিল হিমইয়ার, ইয়েমেনের এক রাজ্য। যে পাখির উপর বাদশাহর কাছে জবাব দেওয়ার দায়, সে অজুহাত দিয়ে শুরু করল না, বরং এমন খবর দিল যা বাদশাহরই অজানা। ছোট্ট প্রাণীটা সীমানা পেরিয়ে গোটা এক সভ্যতাকে উপাসনায় রত দেখে এসেছে।"
          },
          {
            "en": "What it found, al-Hasan al-Basri says in Ibn Kathir's telling, was a woman ruling that people, given every advantage a monarch could want, seated on a tremendous throne of gold and jewels. The bird does not dwell on her wealth. In this verse it moves straight to what her wealth is bent toward. She and her nation, it reports, bow down to the sun in place of Allah. The richest court the hoopoe has ever seen is organised around the wrong direction of worship.",
            "bn": "ইবন কাসীর হাসান বসরীর কথা তুলে ধরেন: পাখিটা দেখল, এক নারী সেই জাতির ওপর রাজত্ব করছে। একজন রাজার যা যা সুবিধা লাগে, তার সবই তাকে দেওয়া হয়েছে, আর সে বসে আছে সোনা-জহরতে গড়া বিশাল এক সিংহাসনে। পাখিটা তার ঐশ্বর্য নিয়ে বেশি কথা বলে না। এই আয়াতে সে সোজা চলে যায় আসল কথায়: এত ঐশ্বর্য কোন দিকে ঝুঁকে আছে। সে জানায়, ওই নারী আর তার জাতি আল্লাহকে বাদ দিয়ে সূর্যকে সেজদা করে। হুদহুদ এত জাঁকালো দরবার আর কখনো দেখেনি, অথচ সেই দরবারের গোটা ইবাদত ভুল দিকে ফেরানো।"
          },
          {
            "en": "The verse is the hoopoe's own speech, and it is unusually complete. It states what the people do, names who dressed it for them, and traces what that dressing did to them, all in a single breath: Satan adorned their deeds, so he barred them from the way, so they are not guided. Before Sulayman (AS) will act, before any letter is sent, the bird has laid out not only a sin but the mechanism by which a sin keeps its hold. The rest of this reflection follows that chain.",
            "bn": "আয়াতটি হুদহুদের নিজের মুখের কথা, আর তা অস্বাভাবিকভাবে পূর্ণাঙ্গ। এক নিঃশ্বাসে সে বলে দেয় তিনটি জিনিস: লোকেরা কী করছে, কে তাদের জন্য সেটা সাজিয়ে দিয়েছে, আর সেই সাজানো তাদের কী করেছে। শয়তান তাদের আমল শোভন করে দিয়েছে, তাই সে তাদের পথ থেকে আটকে দিয়েছে, তাই তারা পথ পায় না। সুলাইমান (আঃ) কিছু করার আগে, কোনো চিঠি পাঠানোর আগেই পাখিটা শুধু একটা গুনাহ নয়, গুনাহ যে কৌশলে মানুষকে ধরে রাখে সেটাও খুলে দিয়েছে। এই ভাবনার বাকিটা সেই শিকল ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nation Facing the Sun",
          "bn": "সূর্যের দিকে ফেরা এক জাতি"
        },
        "p": [
          {
            "en": "At-Tabari reads the opening plainly: the hoopoe found this woman, the queen of Sheba, and her people of Sheba, prostrating to the sun, worshipping it in place of Allah. Ibn Kathir passes on what the historians described of their setting. The queen's palace was pierced with windows along the east wall and the west, built so that the sun would enter at its rising and depart at its setting, and the people would prostrate to it morning and evening. The architecture itself had been turned into an instrument of the error.",
            "bn": "তাবারী শুরুর কথাটা সোজাভাবে পড়েন: হুদহুদ এই নারীকে, অর্থাৎ সাবার রানিকে, আর তার জাতিকে দেখল আল্লাহকে বাদ দিয়ে সূর্যকে সেজদা করতে, সূর্যেরই ইবাদত করতে। তাদের পরিবেশ নিয়ে ঐতিহাসিকেরা যা বলেছেন, ইবন কাসীর তা তুলে ধরেন। রানির প্রাসাদের পুব আর পশ্চিম দেয়ালে এমনভাবে জানালা কাটা ছিল যে সূর্য উঠত এক দিক দিয়ে ঢুকে, আর ডুবত অন্য দিক দিয়ে বেরিয়ে, আর লোকেরা সকাল-সন্ধ্যায় তাকে সেজদা করত। স্থাপত্যটাকেই বানানো হয়েছিল ভুলের যন্ত্র করে।"
          },
          {
            "en": "The commentators do not agree on the exact creed. Al-Qurtubi relays that it was said they worshipped the sun because, as narrated, they were heretics, and that it was also said they were Magians who worshipped the lights. Ma'arif al-Qur'an records that they were star-worshippers, and that some held them to be Zoroastrians who revere fire and every form of light. The reports differ on the label; they agree on the direction. A created, blazing thing had been given the place that belongs to its Creator alone.",
            "bn": "তাদের ধর্ম ঠিক কী ছিল, তা নিয়ে তাফসীরকারেরা একমত নন। কুরতুবী জানান, কেউ বলেছেন তারা সূর্যপূজা করত, কারণ বর্ণনামতে তারা ছিল যিনদিক; আবার কেউ বলেছেন তারা ছিল মাজুসি, আলোর উপাসক। মাআরিফুল কুরআন লেখে, তারা ছিল তারকাপূজারি, আর কারও মতে তারা ছিল জরথুস্ত্রপন্থী, যারা আগুন ও সব রকম আলোকে ভক্তি করে। নামের ব্যাপারে বিবরণ আলাদা, কিন্তু দিকের ব্যাপারে সবাই এক। সৃষ্ট এক জ্বলন্ত বস্তুকে বসানো হয়েছিল সেই আসনে, যা কেবল তার স্রষ্টার।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Deed Was Dressed",
          "bn": "আমল যেভাবে সাজানো হলো"
        },
        "p": [
          {
            "en": "The spine of the verse is a single verb: wa-zayyana lahum ash-shaytan a'malahum, and Satan adorned their deeds for them. At-Tabari unpacks it with two words of his own. Iblis beautified their worship of the sun and their prostration to it in place of Allah, and he made it beloved to them. Beautified, and made beloved: the work is done not against their will but through their liking. The enemy did not drag them to the sun. He made the sun look worth facing.",
            "bn": "পুরো আয়াত দাঁড়িয়ে আছে একটিমাত্র ক্রিয়ার ওপর: ওয়া যায়্যানা লাহুমুশ শায়ত্বানু আমালাহুম, আর শয়তান তাদের জন্য তাদের আমল সাজিয়ে দিয়েছে। তাবারী নিজের দুটি শব্দে এর ব্যাখ্যা দেন। আল্লাহকে বাদ দিয়ে তাদের সূর্যপূজা আর সূর্যকে সেজদা করাটা ইবলিস তাদের চোখে সুন্দর করে দিয়েছে, আর তাদের কাছে প্রিয় করে তুলেছে। সুন্দর করা, আবার প্রিয় করা: কাজটা তাদের ইচ্ছার বিরুদ্ধে হয়নি, হয়েছে তাদের পছন্দের পথ ধরেই। শত্রু তাদের টেনেহিঁচড়ে সূর্যের কাছে নিয়ে যায়নি। সে সূর্যকেই এমনভাবে দেখিয়েছে, যেন তার দিকেই মুখ করা উচিত।"
          },
          {
            "en": "Notice what Satan did not do. Al-Muyassar says plainly that he beautified for them the evil deeds they were doing. He did not relabel their worship as good while they knew it to be evil; he changed how the evil itself appeared, so the same act now wore a pleasing face. This is the quiet method the verse exposes. Falsehood is rarely sold as falsehood. It is dressed, lit well, and set at the angle where it looks like devotion.",
            "bn": "খেয়াল করুন, শয়তান কী করেনি। মুয়াসসার সাফ বলে, তারা যে মন্দ আমল করছিল, শয়তান সেগুলোকেই তাদের চোখে সুন্দর করে দিয়েছে। নিজেদের যে উপাসনাকে তারা মন্দ বলে জানত, সেটাকে সে ভালো বলে চালিয়ে দেয়নি। সে বদলে দিয়েছে মন্দটার চেহারাই, ফলে একই কাজ এখন মনভোলানো চেহারা নিয়ে হাজির। আয়াত এই নীরব কৌশলটাই ধরিয়ে দেয়। মিথ্যাকে খুব কমই মিথ্যা বলে বেচা হয়। তাকে সাজানো হয়, ভালো আলোয় রাখা হয়, আর এমন কোণে বসানো হয় যেখান থেকে তাকে ইবাদত বলে মনে হয়।"
          },
          {
            "en": "That is why the trap is so hard to see from inside it. A person who knows he is sinning still has a thread to pull; his conscience has not gone silent. But when the deed has been adorned, the alarm that should sound has been switched off at the source. The people of Sheba were not wringing their hands over a guilt they could feel. They were content, even devout, bowing to a thing that could neither hear them nor see them.",
            "bn": "এ কারণেই ফাঁদের ভেতরে থেকে ফাঁদটা চেনা এত কঠিন। যে জানে সে গুনাহ করছে, তার হাতে অন্তত ধরে টানার মতো একটা সুতো থাকে। তার বিবেক তখনো চুপ হয়ে যায়নি। কিন্তু আমল একবার সেজে উঠলে যে সতর্কঘণ্টা বাজার কথা, সেটাই গোড়া থেকে বন্ধ হয়ে যায়। সাবার লোকেরা টের পাওয়া কোনো অপরাধবোধে ছটফট করছিল না। তারা বরং তৃপ্ত ছিল, এমনকি ভক্তিভরে মাথা নোয়াচ্ছিল এমন এক জিনিসের সামনে, যা তাদের কথা শুনতেও পায় না, তাদের দেখতেও পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Beauty Becomes a Barrier",
          "bn": "সৌন্দর্য যখন বাধা হয়"
        },
        "p": [
          {
            "en": "The verse does not leave the adorning as a private feeling. It draws a consequence: fa-saddahum ani s-sabil, so he barred them from the way. At-Tabari makes the link explicit. By that very adorning, Satan prevented them from following the straight road, which is the religion of Allah that He sent His prophets to carry. The beauty was not decoration laid beside the road; it was the thing standing across it. What made the sin attractive is precisely what kept the truth out.",
            "bn": "সাজানোর ব্যাপারটাকে আয়াত নিছক মনের ভেতরের অনুভূতি বলে ছেড়ে দেয় না। এর পরিণতিও জানিয়ে দেয়: ফাসাদ্দাহুম আনিস সাবীল, তাই সে তাদের পথ থেকে আটকে দিয়েছে। তাবারী যোগসূত্রটা খোলাখুলি বলেন। ঠিক ওই সাজানো দিয়েই শয়তান তাদের সোজা পথে চলতে দেয়নি। সেই পথ হলো আল্লাহর দ্বীন, যা দিয়ে তিনি নবীদের পাঠিয়েছেন। সৌন্দর্যটা পথের পাশে রাখা কোনো সাজসজ্জা ছিল না। সেটাই পথের ওপর আড়াআড়ি দাঁড়িয়ে ছিল। যে জিনিস গুনাহকে লোভনীয় করেছিল, ঠিক সেটাই সত্যকে ঢুকতে দেয়নি।"
          },
          {
            "en": "And which way is it? Al-Qurtubi answers: the way of tawhid, the oneness of God, and he draws a sharp conclusion from it. By this, he says, Allah made clear that whatever is not the path of tawhid is not, in truth, a path that benefits at all. Ibn Kathir reads sabil the same way, as the way of truth. A road that does not lead to the Creator is not a slower road to Him. In the verse's logic it is no road home.",
            "bn": "আর কোন পথ সেটা? কুরতুবী জবাব দেন: তাওহিদের পথ, আল্লাহর একত্বের পথ। এ থেকে তিনি একটা ধারালো সিদ্ধান্তে পৌঁছান। তিনি বলেন, এর মাধ্যমে আল্লাহ বুঝিয়ে দিলেন, তাওহিদের পথ ছাড়া অন্য যা কিছু, তা সত্যিকার অর্থে কোনো কাজে আসা পথই নয়। ইবন কাসীরও সাবীলকে একইভাবে পড়েন, সত্যের পথ হিসেবে। যে পথ স্রষ্টার কাছে পৌঁছায় না, তা তাঁর দিকে যাওয়ার ধীর কোনো পথ নয়। আয়াতের যুক্তিতে সেটা ঘরে ফেরার পথই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mistaking the Wrong for Truth",
          "bn": "ভুলকে সত্য ভেবে বসা"
        },
        "p": [
          {
            "en": "As-Sa'di reaches the heart of it in a single line. These people, he says, are idolaters who worship the sun; and when Satan adorned their deeds, the result was that they saw what they were upon as the truth. That is the hinge of the whole verse. The problem is no longer that they are doing wrong. It is that the wrong has been so dressed that it now reads to them as right, and a person defends what he believes is right with a clear conscience.",
            "bn": "সাদী এক বাক্যেই আসল জায়গায় হাত রাখেন। তিনি বলেন, এরা মুশরিক, সূর্যের পূজা করে। শয়তান যখন তাদের আমল সাজিয়ে দিল, ফল দাঁড়াল এই: তারা যে অবস্থায় আছে, সেটাকেই তারা সত্য বলে দেখল। গোটা আয়াত এই কথাটার ওপরই ঘোরে। সমস্যা আর এটা নয় যে তারা অন্যায় করছে। সমস্যা হলো, অন্যায়টাকে এমন সাজে সাজানো হয়েছে যে তাদের কাছে এখন সেটাই ঠিক বলে মনে হয়। আর মানুষ যাকে ঠিক বলে বিশ্বাস করে, নিশ্চিন্ত বিবেকে তার পক্ষেই লড়ে।"
          },
          {
            "en": "From this as-Sa'di draws the verse's hardest sentence. They are not guided, he explains, because whoever sees that what he is upon is the truth holds no prospect of guidance until his very belief changes. Guidance here is not blocked by stubbornness about a known fault. It is blocked by sincerity aimed in the wrong direction. You cannot correct a man's course by pointing out his error when he has been persuaded his error is the destination.",
            "bn": "এখান থেকেই সাদী আয়াতের সবচেয়ে কঠিন কথাটা বের করেন। তিনি বলেন, তারা পথ পায় না কারণ যে নিজের অবস্থানকেই সত্য ভাবে, তার বিশ্বাস না বদলানো পর্যন্ত তার হেদায়েতের কোনো আশা নেই। এখানে হেদায়েত কোনো জানা দোষ নিয়ে একগুঁয়েমির কারণে আটকায় না। আটকায় ভুল দিকে তাক করা আন্তরিকতার কারণে। যাকে বোঝানো হয়েছে তার ভুলটাই তার গন্তব্য, তাকে ভুল ধরিয়ে দিয়ে পথ শোধরানো যায় না।"
          },
          {
            "en": "At-Tabari describes the same closed loop from another side. Because Satan had adorned the sun-prostration and the disbelief for them, he writes, they do not find the way of truth and do not walk it; instead they keep wavering inside their misguidance. The adornment does not only stop them leaving. It keeps them circling, mistaking motion for progress. A heart that has lost the ability to name its own fault cannot repent of what it no longer counts as a fault.",
            "bn": "তাবারী একই বদ্ধ চক্রটা আরেক দিক থেকে আঁকেন। তিনি লেখেন, শয়তান যেহেতু তাদের কাছে সূর্যকে সেজদা করা আর কুফরকে সাজিয়ে দিয়েছিল, তাই তারা সত্যের পথ খুঁজে পায় না, সে পথে চলেও না, বরং নিজেদের ভ্রষ্টতার ভেতরেই ঘুরপাক খেতে থাকে। সাজানোটা শুধু বেরিয়ে যাওয়া ঠেকায় না। সেটা তাদের চক্কর কাটায়, নড়াচড়াকেই এগিয়ে যাওয়া ভাবায়। যে মন নিজের দোষের নাম আর বলতে পারে না, সে যাকে দোষ বলেই গোনে না, তা থেকে তওবা করবে কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bird That Named Shirk",
          "bn": "যে পাখি শিরক চিনল"
        },
        "p": [
          {
            "en": "There is a quiet rebuke in who carries this report. A nation with a throne of gold cannot tell that the sun is only a lamp, yet a small bird knows at a glance that prostration belongs to Allah alone. Ibn Kathir connects the verse to another: among His signs are the night and the day, the sun and the moon; do not prostrate to the sun or the moon, but prostrate to Allah who created them, if it is truly Him you worship (41:37). The hoopoe had grasped what a kingdom had missed.",
            "bn": "এই খবর কে বয়ে আনল, তাতেই একটা চুপচাপ ভর্ৎসনা আছে। সোনার সিংহাসনওয়ালা এক জাতি বুঝতে পারে না যে সূর্য নিছক একটা প্রদীপ, অথচ এক ছোট্ট পাখি এক নজরেই জানে সেজদা কেবল আল্লাহরই প্রাপ্য। ইবন কাসীর আয়াতটিকে আরেক আয়াতের সঙ্গে মেলান: তাঁর নিদর্শনের মধ্যে আছে রাত ও দিন, সূর্য ও চাঁদ; সূর্য বা চাঁদকে সেজদা কোরো না, বরং সেজদা করো সেই আল্লাহকে যিনি এগুলো সৃষ্টি করেছেন, যদি সত্যিই তাঁরই ইবাদত করে থাকো (৪১:৩৭)। গোটা এক রাজ্য যা ধরতে পারেনি, হুদহুদ তা ধরে ফেলেছে।"
          },
          {
            "en": "Ibn Kathir adds that because the hoopoe was calling to what is good, to the worship of Allah alone, it would have been wrong to kill it. He cites a narration recorded by Abu Dawud (no. 5267), from Ibn Abbas, that the Prophet (ﷺ) forbade the killing of four creatures: ants, bees, hoopoes, and sparrow-hawks. The bird the king had threatened to slaughter turns out to be, in the law that came later, protected. Its instinct for the truth earned the small creature a dignity the verse quietly honours.",
            "bn": "ইবন কাসীর যোগ করেন, হুদহুদ যেহেতু ভালোর দিকে ডাকছিল, কেবল আল্লাহর ইবাদতের দিকে, তাই তাকে মেরে ফেলা ঠিক হতো না। তিনি আবু দাউদ (নং ৫২৬৭) থেকে ইবন আব্বাসের বর্ণনা আনেন: নবী ﷺ চারটি প্রাণী মারতে নিষেধ করেছেন, পিঁপড়া, মৌমাছি, হুদহুদ আর শিকরে বাজ। যে পাখিকে বাদশাহ জবাই করার হুমকি দিয়েছিলেন, পরে আসা শরিয়তে সেই পাখিই সুরক্ষিত। সত্যকে চিনে নেওয়ার সহজাত বোধই ছোট্ট পাখিটিকে এমন মর্যাদা এনে দিয়েছে, আয়াত নীরবে যার সম্মান জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Verse Does Not Allow",
          "bn": "এ আয়াত যা অনুমোদন করে না"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes what the hoopoe saw: a particular people, at a particular time, prostrating to the sun, and the heart-mechanism by which Satan held them there. It condemns the shirk, the worship of a creature in place of the Creator. It does not license contempt for any living person or community, and nothing in it may be turned into a weapon against a neighbour, a nation, or a faith tradition today. The verse indicts an act and its hidden engine, not a people as such.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত বলছে হুদহুদ কী দেখেছিল: এক নির্দিষ্ট জাতি, এক নির্দিষ্ট সময়ে, সূর্যকে সেজদা করছে। আর বলছে, অন্তরের কোন কৌশলে শয়তান তাদের সেখানে আটকে রেখেছিল। আয়াত নিন্দা করে শিরকের, অর্থাৎ স্রষ্টাকে ছেড়ে সৃষ্টির উপাসনার। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীকে তুচ্ছ করার অনুমতি এ আয়াত দেয় না। এর কোনো কথাকেই আজ কোনো প্রতিবেশী, জাতি বা ধর্মের বিরুদ্ধে অস্ত্র বানানো চলে না। আয়াত দোষ দেয় একটা কাজকে আর তার পেছনের গোপন চালককে, কোনো জাতিকে জাতি হিসেবে নয়।"
          },
          {
            "en": "The story itself guards against that misuse. This same people of Sheba does not stay where the hoopoe found them; the surah goes on to their queen's own turning, and the door the verse seems to shut is not sealed. Misguidance here is a present state that Satan's adorning produced, not a sentence pronounced on a race. As-Sa'di's note cuts both ways: guidance waits on a change of belief, and belief can change. The verse names a condition precisely so that it can be left behind.",
            "bn": "এই অপব্যবহার থেকে কাহিনিটা নিজেই পাহারা দেয়। হুদহুদ সাবার এই জাতিকে যে অবস্থায় পেয়েছিল, তারা সেখানেই থেমে থাকে না। সূরা সামনে গিয়ে তাদের রানির নিজের ফিরে আসার কথা বলে। আয়াত যে দরজা বন্ধ করছে বলে মনে হয়, তা চিরকালের জন্য বন্ধ নয়। এখানে পথভ্রষ্টতা হলো শয়তানের সাজানোর ফলে তৈরি একটা বর্তমান অবস্থা, কোনো জাতির ওপর ঘোষিত রায় নয়। সাদীর কথার দুটো দিকই আছে: হেদায়েত বিশ্বাস বদলের অপেক্ষায় থাকে, আর বিশ্বাস বদলাতে পারে। আয়াত অবস্থাটার নাম ঠিক এজন্যই বলে দেয়, যাতে তা পেছনে ফেলে আসা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mirror of a Dressed Fault",
          "bn": "সাজানো দোষের আয়না"
        },
        "p": [
          {
            "en": "Turned toward ourselves, the verse stops being about sun-worshippers far away. Few of us bow to a star. But all of us are capable of the thing underneath it: letting a fault be dressed until it reads as a virtue. The temper we call honesty, the hoarding we call prudence, the neglect we call being busy, the pride we call having standards. Satan's oldest craft is not to make us love what we know is wrong. It is to retitle the wrong so the conscience files it under right.",
            "bn": "নিজেদের দিকে ফেরালে আয়াতটা আর দূরের সূর্য-উপাসকদের গল্প থাকে না। আমাদের খুব কম জনই কোনো তারাকে সেজদা করি। কিন্তু এর তলার জিনিসটা আমরা সবাই করতে পারি: কোনো দোষকে সাজাতে সাজাতে এমন জায়গায় নিয়ে যাওয়া যে সেটাকে গুণ বলে মনে হয়। মেজাজ দেখানোকে বলি সততা, জমিয়ে রাখার লোভকে বলি হিসেবি হওয়া, অবহেলাকে বলি ব্যস্ততা, অহংকারকে বলি মান বজায় রাখা। শয়তানের সবচেয়ে পুরোনো কৌশল এই নয় যে, যাকে আমরা অন্যায় বলে জানি, সেটাকেই সে আমাদের প্রিয় করে তোলে। তার কৌশল হলো অন্যায়ের নামটাই বদলে দেওয়া, যাতে বিবেক তাকে ঠিকের খাতায় তুলে রাখে।"
          },
          {
            "en": "The escape is the very thing adornment works to prevent: an honest second look. Ask what a fair outsider would call the habit I have given a flattering name, and whether I have waved away the people who tried to tell me. The people of Sheba were devout and content and entirely lost. May Allah keep us from the comfort of a sin we have stopped being able to see, and return us to the way that leads to Him alone.",
            "bn": "বেরোনোর পথ সেটাই, সাজানো যেটা ঠেকাতে চায়: সৎভাবে আরেকবার তাকানো। নিজেকে জিজ্ঞেস করুন, যে অভ্যাসকে আমি সুন্দর একটা নাম দিয়েছি, নিরপেক্ষ কেউ তাকে কী বলত? আর যারা আমাকে কথাটা বলতে চেয়েছিল, তাদের আমি উড়িয়ে দিইনি তো? সাবার লোকেরা ভক্ত ছিল, তৃপ্ত ছিল, আর পুরোপুরি পথহারা ছিল। যে গুনাহ আমরা আর দেখতেই পাই না, তার আরাম থেকে আল্লাহ আমাদের রক্ষা করুন, আর আমাদের ফিরিয়ে আনুন সেই পথে, যা কেবল তাঁরই দিকে নিয়ে যায়।"
          }
        ]
      }
    ]
  },
  "27:26": {
    "sections": [
      {
        "h": {
          "en": "The Report's Final Line",
          "bn": "খবরের শেষ বাক্য"
        },
        "p": [
          {
            "en": "Allahu la ilaha illa huwa, rabbu al-'arshi al-'azim: Allah, there is no god but He, Lord of the Great Throne. Eight Arabic words close the hoopoe's account to Sulayman (AS). It had come back from Saba' with certain news (27:22), told of a woman ruling them with a great throne (27:23), named the worship of the sun that 27:24 records, and spoken of Him who brings forth what is hidden (27:25). This verse is where the report stops.",
            "bn": "আল্লাহু লা ইলাহা ইল্লা হুওয়া, রাব্বুল আরশিল আযীম: আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই, তিনি মহান আরশের রব। আরবিতে আটটি শব্দ, আর এগুলো দিয়েই সুলাইমান (আঃ)-এর কাছে হুদহুদের বিবরণ শেষ হয়। পাখিটা সাবা থেকে নিশ্চিত খবর নিয়ে ফিরেছিল (২৭:২২)। বলেছিল এক নারীর কথা, যে তাদের উপর রাজত্ব করে আর যার আছে বিরাট সিংহাসন (২৭:২৩)। ২৭:২৪ আয়াতে যে সূর্যপূজার কথা আছে, তার নামও সে নিয়েছিল। তারপর বলেছিল সেই সত্তার কথা, যিনি লুকানো জিনিস বের করে আনেন (২৭:২৫)। এ আয়াতে এসে খবরটা থামে।"
          },
          {
            "en": "Al-Baghawi marks the spot in four words: here the hoopoe's speech is complete. Sulayman's reply follows in the next verse. The sentence sounds like a creed, and its placement is deliberate. A bird that had been threatened with punishment for its absence (27:21) does not end with a plea for itself. It ends by naming whom the queen and her people ought to be bowing to, and by setting her throne beneath a far greater Throne.",
            "bn": "বাগাভী জায়গাটা চিহ্নিত করেন চারটি শব্দে: এখানে হুদহুদের কথা শেষ। পরের আয়াতে শুরু হয় সুলাইমান (আঃ)-এর জবাব। বাক্যটা শুনতে ঈমানের ঘোষণার মতো, আর এর অবস্থানও ভেবেচিন্তে বসানো। অনুপস্থিতির জন্য যে পাখিকে শাস্তির হুমকি দেওয়া হয়েছিল (২৭:২১), সে নিজের পক্ষে কোনো আর্জি দিয়ে কথা শেষ করে না। সে শেষ করে এই কথা বলে যে রানি আর তার লোকদের আসলে কার সামনে মাথা নত করা উচিত। আর রানির সিংহাসনকে সে রেখে দেয় অনেক বড় এক আরশের নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Throne and His",
          "bn": "রানির সিংহাসন, রবের আরশ"
        },
        "p": [
          {
            "en": "Three verses earlier the hoopoe said of the queen, wa-laha 'arshun 'azim: and she has a great throne (27:23). Now it says of Allah, rabbu al-'arshi al-'azim. The noun is the same, 'arsh, and so is the adjective, 'azim. Ibn Kathir, in his abridged English rendering, describes the queen's throne as a tremendous chair adorned with gold, jewels and pearls. The hoopoe does not deny that it was great. It simply places another Throne beside it, and lets the reader do the measuring.",
            "bn": "তিনটি আয়াত আগে রানির ব্যাপারে হুদহুদ বলেছিল, ওয়া লাহা আরশুন আযীম: আর তার আছে বিরাট সিংহাসন (২৭:২৩)। এখন আল্লাহর ব্যাপারে বলছে, রাব্বুল আরশিল আযীম। বিশেষ্য একই, আরশ। বিশেষণও একই, আযীম। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে রানির সিংহাসনের বর্ণনা আছে: সোনা, নানা রকম রত্ন আর মুক্তায় সাজানো এক বিশাল আসন। হুদহুদ অস্বীকার করে না যে সেটা বিরাট ছিল। সে শুধু তার পাশে আরেকটা আরশ রেখে দেয়, আর মাপার কাজটা পাঠকের হাতে ছেড়ে দেয়।"
          },
          {
            "en": "At-Tabari draws the comparison out in so many words. Rabb here means malik, owner: the Owner of the Great Throne, beneath which every throne, however great, falls short, and which no throne resembles, neither the throne of the queen of Saba' nor any other. Al-Baghawi says it more bluntly. The throne of the queen of Saba', even if it was great, is small and insignificant beside the Throne of Allah, Mighty and Majestic. Both read the verse as an answer to 27:23.",
            "bn": "তাবারী তুলনাটা স্পষ্ট ভাষায় খুলে বলেন। এখানে রব মানে মালিক: মহান আরশের মালিক। যত বড়ই হোক, প্রতিটি সিংহাসন তার চেয়ে নিচে। কোনো সিংহাসন তার মতো নয়, সাবার রানির সিংহাসনও নয়, অন্য কারও সিংহাসনও নয়। বাগাভী কথাটা বলেন আরও সরাসরি। সাবার রানির সিংহাসন বিরাট হলেও মহিমাময় আল্লাহর আরশের পাশে তা ছোট ও তুচ্ছ। দুজনেই আয়াতটিকে পড়েন ২৭:২৩ আয়াতের জবাব হিসেবে।"
          },
          {
            "en": "Al-Qurtubi records a variant that shifts where the greatness sits. Ibn Muhaysin read al-'azimu with the ending -u, as a description of Allah, so that 'the Great' is said of the Lord rather than of the Throne. The other readers read al-'azimi with -i, as a description of the Throne. Al-Qurtubi gives the reason the Throne is singled out: it is the greatest of created things, and everything besides it is enclosed within it and held in its grasp. On either reading, the queen's 'great' has met a greater.",
            "bn": "কুরতুবী এক ভিন্ন কিরাআতের কথা লেখেন, যাতে মহত্ত্বের বিশেষণটা অন্য জায়গায় গিয়ে বসে। ইবন মুহাইসিন আল-আযীমু পড়েছেন পেশ দিয়ে, আল্লাহর গুণ হিসেবে। তখন মহান বিশেষণটা আরশের নয়, আরশের রবের। বাকি কারীগণ পড়েছেন আল-আযীমি, যের দিয়ে, আরশের গুণ হিসেবে। আরশকে আলাদা করে উল্লেখের কারণও কুরতুবী বলেন: এটি সৃষ্টির মধ্যে সবচেয়ে বড়, আর বাকি সব কিছু এর ভেতরে ঘেরা, এর আওতায় ধরা। যে কিরাআতই ধরা হোক, রানির বিরাটত্ব এখানে তার চেয়ে বড় কিছুর মুখোমুখি।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Worship Fits",
          "bn": "ইবাদত যাঁর জন্যই মানায়"
        },
        "p": [
          {
            "en": "Before the Throne comes the creed itself. At-Tabari glosses Allah as He for whom alone worship is fitting: there is no god but He, no object of worship besides Him to whom worship is fitting. Then he draws the command out of the statement. So make your worship sincere to Him, single Him out in obedience, and associate nothing with Him. The Muyassar keeps it short: Allah, besides whom there is no object of worship that deserves worship, Lord of the Great Throne.",
            "bn": "আরশের আগে আসে মূল ঘোষণাটা। তাবারী আল্লাহ নামের ব্যাখ্যা করেন এভাবে: তিনিই সেই সত্তা, যাঁর জন্য ছাড়া আর কারও জন্য ইবাদত মানায় না। তিনি ছাড়া কোনো ইলাহ নেই, এমন কোনো উপাস্য নেই যার জন্য ইবাদত শোভা পায়। তারপর এই বিবরণ থেকেই তিনি আদেশটা বের করে আনেন। তাই ইবাদত খাঁটিভাবে তাঁর জন্যই করুন, আনুগত্যে তাঁকেই একক রাখুন, তাঁর সঙ্গে কিছুকে শরিক করবেন না। মুয়াসসার কথাটা ছোট করে বলে: আল্লাহ, যিনি ছাড়া ইবাদতের যোগ্য আর কোনো উপাস্য নেই, মহান আরশের রব।"
          },
          {
            "en": "As-Sa'di widens what worship includes. Worship, turning back in repentance, humility and love are fitting for no one but Him, because He is al-ma'luh, rightly worshipped, for the perfect attributes He has and the favours He gives that call for it. Ibn Kathir puts it as a matter of whom a person calls on: it is He who is called upon, Allah, besides whom there is no god. In the hoopoe's mouth the sentence answers 27:24 directly. The sun has none of these claims.",
            "bn": "সা'দী ইবাদতের পরিধিটা বড় করে দেখান। ইবাদত, তাঁর দিকে ফিরে আসা, বিনয় আর ভালোবাসা তিনি ছাড়া কারও প্রাপ্য নয়। কারণ তিনিই আল-মা'লূহ, যাঁর ইবাদত করা হক। তাঁর আছে পূর্ণাঙ্গ গুণাবলি, আর তিনি দেন এমন সব নিয়ামত, যা এই ইবাদতকে অনিবার্য করে। ইবন কাসীর কথাটা রাখেন ডাকার দিক থেকে: তিনিই সেই সত্তা যাঁকে ডাকা হয়, আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই। হুদহুদের মুখে বাক্যটা সরাসরি ২৭:২৪ আয়াতের জবাব। এর কোনোটার দাবিই সূর্যের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Roof Over All Creation",
          "bn": "সমস্ত সৃষ্টির ছাদ"
        },
        "p": [
          {
            "en": "What is the Throne? The commentators fetched here say only a little, and say it plainly. Ibn Kathir: there is nothing in all of creation greater than it. Al-Qurtubi, as above: the greatest of created things, with everything else enclosed within it. As-Sa'di: it is the roof of created things, and it encompasses the earth and the heavens. All three speak of it as something created, and as the largest thing that has been created.",
            "bn": "আরশ কী? এখানে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এ নিয়ে অল্প কথা বলে, তবে সোজা ভাষায় বলে। ইবন কাসীর বলেন, সমস্ত সৃষ্টির মধ্যে এর চেয়ে বড় কিছু নেই। কুরতুবী, আগেই যেমন বলা হলো, একে বলেন সৃষ্টির মধ্যে সবচেয়ে বড়, বাকি সব যার ভেতরে ঘেরা। সা'দী বলেন, এটি সৃষ্টিজগতের ছাদ, যা আসমান ও যমীনকে বেষ্টন করে আছে। তিনজনই একে সৃষ্ট বস্তু হিসেবে দেখেন, আর সৃষ্টির মধ্যে সবচেয়ে বিশাল বস্তু হিসেবে।"
          },
          {
            "en": "This article goes no further than that. Questions about the Throne's nature belong to a longer discussion. None of the texts consulted for this verse takes them up here, so neither does this page. What the commentators do draw from it is practical. As-Sa'di concludes that this King, mighty in authority and great in standing, is He before whom the servant is humbled, to whom he submits, and for whom he prostrates and bows. The size of the Throne becomes a reason for the size of the servant's humility.",
            "bn": "এ লেখা এর বাইরে যাবে না। আরশের প্রকৃতি নিয়ে প্রশ্নগুলো আরও দীর্ঘ আলোচনার বিষয়। এ আয়াতের জন্য যে লেখাগুলো দেখা হয়েছে, সেগুলোর কোনোটি এখানে সে আলোচনায় যায়নি, তাই এ লেখাও যাবে না। তাফসীরকারেরা আয়াত থেকে যা বের করেন, তা আমলের কথা। সা'দীর উপসংহার: ক্ষমতায় প্রবল আর মর্যাদায় মহান এই বাদশাহই সেই সত্তা, যাঁর সামনে মানুষ নত হয়, যাঁর কাছে আত্মসমর্পণ করে, যাঁর জন্য সেজদা আর রুকু করে। আরশ যত বড়, বিনয়ও তত বড় হওয়ার কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Bird, King, or Revelation",
          "bn": "পাখি, নবী, নাকি ওহি"
        },
        "p": [
          {
            "en": "Who is speaking in 27:25 and 27:26? At-Tabari relays Ibn Zayd: from 'I have encompassed what you have not encompassed' (27:22) to 'Lord of the Great Throne', all of it is the hoopoe's speech, and he adds that Ibn Ishaq said much the same. Al-Baghawi, as seen, ends the hoopoe's words here. Ibn Kathir, explaining the hidden thing of 27:25 as water, calls that reading fitting for the hoopoe's speech, since Ibn Abbas and others mention that it sees water running deep in the earth.",
            "bn": "২৭:২৫ ও ২৭:২৬ আয়াতে কথা বলছে কে? তাবারী ইবন যায়দের মত উদ্ধৃত করেন: 'আমি যা অবগত হয়েছি আপনি তা অবগত নন' (২৭:২২) থেকে 'মহান আরশের রব' পর্যন্ত পুরোটাই হুদহুদের কথা। তিনি আরও জানান, ইবন ইসহাকও প্রায় একই কথা বলেছেন। বাগাভীও, আগেই যেমন দেখা গেল, হুদহুদের কথা এখানে এসে শেষ করেন। ইবন কাসীর ২৭:২৫ আয়াতের লুকানো জিনিসকে পানি বলে ব্যাখ্যা করেন। তাঁর মতে এ ব্যাখ্যা হুদহুদের কথার সঙ্গে মানানসই, কারণ ইবন আব্বাস (রাঃ) প্রমুখ বলেছেন, এ পাখি মাটির গভীরে বয়ে চলা পানি দেখতে পায়।"
          },
          {
            "en": "Al-Qurtubi sets out the other side through Ibn 'Atiyya. It is said to be the hoopoe's speech up to al-'azim, the view of Ibn Zayd and Ibn Ishaq; against this it is objected that the hoopoe is not under obligation, so how would it speak of a matter of law? It may be Sulayman's words, once the hoopoe had told him about the people. Or it may be Allah's, an interjection between the two speeches, and Ibn 'Atiyya calls this the firmer view on reflection. Al-Jurjani names all three possibilities.",
            "bn": "কুরতুবী অন্য পক্ষটা তুলে ধরেন ইবন আতিয়্যার মাধ্যমে। বলা হয়, আল-আযীম পর্যন্ত এটা হুদহুদের কথা। এটা ইবন যায়দ ও ইবন ইসহাকের মত। এর বিরুদ্ধে আপত্তি ওঠে: হুদহুদ তো শরিয়তের দায়িত্বপ্রাপ্ত নয়, তাহলে শরিয়তের বিষয়ে সে কথা বলবে কীভাবে? হতে পারে এটা সুলাইমান (আঃ)-এর কথা, হুদহুদ যখন তাঁকে ওই সম্প্রদায়ের খবর দিল। আবার হতে পারে এটা আল্লাহর কথা, দুই বক্তব্যের মাঝখানে বসানো। ইবন আতিয়্যার মতে ভেবে দেখলে এটাই বেশি মজবুত। জুরজানী তিনটি সম্ভাবনারই উল্লেখ করেন।"
          },
          {
            "en": "Ibn 'Atiyya ties the question to how the verse is read: the doubled alla gives the words to the hoopoe, and the light ala rules that out. Al-Qurtubi adds a second clue in 27:25. Read with ya, yukhfuna, what they conceal, the verse is the hoopoe's, and Allah gave it a knowledge of His oneness that minds seldom reach. Read with ta, tukhfuna, what you conceal, as Hafs and al-Kisa'i read it, it is Allah addressing the community of Muhammad (ﷺ). The commentators leave both sides standing.",
            "bn": "ইবন আতিয়্যা প্রশ্নটাকে জুড়ে দেন আয়াত পড়ার ধরনের সঙ্গে। তাশদীদওয়ালা আল্লা পড়লে কথাটা হুদহুদের হয়, আর হালকা আলা পড়লে তা আর হুদহুদের থাকে না। কুরতুবী ২৭:২৫ আয়াতে আরেকটা সূত্র দেখান। ইয়া দিয়ে ইউখফূনা, অর্থাৎ তারা যা গোপন করে, পড়লে আয়াতটা হুদহুদের কথা। তখন বুঝতে হয়, আল্লাহ তাকে তাওহীদের এমন জ্ঞান দিয়েছিলেন, যার নাগাল বুদ্ধিমান মানুষও সহজে পায় না। আর তা দিয়ে তুখফূনা, অর্থাৎ তোমরা যা গোপন কর, পড়লে, যেমন হাফস ও কিসাঈ পড়েছেন, এটা মুহাম্মাদ ﷺ-এর উম্মতের প্রতি আল্লাহর সম্বোধন। তাফসীরকারেরা দুই মতই খোলা রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call Inside Alā",
          "bn": "আলা শব্দে লুকানো ডাক"
        },
        "p": [
          {
            "en": "The first word of 27:25 is read two ways, and at-Tabari sets them side by side. Some readers of Makkah, Madinah and Kufa read ala, light: ala ya ha'ula'i usjudu, O you people, prostrate, with the word for the people left unspoken because the vocative ya points to it. He cites the Arabs' own speech for this, and a verse of al-Akhtal. The general body of readers in Madinah, Kufa and Basra read alla, doubled: Satan adorned their deeds so that they would not prostrate to Allah.",
            "bn": "২৭:২৫ আয়াতের প্রথম শব্দটি দুইভাবে পড়া হয়, আর তাবারী দুটিকে পাশাপাশি রাখেন। মক্কা, মদীনা ও কূফার কিছু কারী পড়েছেন হালকা আলা: আলা ইয়া হাউলাই উসজুদূ, ওহে লোকেরা, সেজদা কর। সম্বোধনের ইয়া নিজেই ইঙ্গিত দেয় বলে লোকদের নামটা উহ্য থাকে। এর পক্ষে তিনি আরবদের মুখের ভাষা থেকে দৃষ্টান্ত আনেন, আনেন কবি আখতালের একটি পঙ্‌ক্তিও। মদীনা, কূফা ও বসরার সাধারণ কারীরা পড়েছেন তাশদীদ দিয়ে আল্লা: শয়তান তাদের আমল সুন্দর করে দেখিয়েছে, যাতে তারা আল্লাহকে সেজদা না করে।"
          },
          {
            "en": "At-Tabari's verdict is that both are widespread readings in the cities, each read by learned reciters, and both meanings are sound. Al-Qurtubi names Abu 'Amr, Nafi', 'Asim and Hamza for the doubled reading, and az-Zuhri and al-Kisa'i for the light reading; al-Kisa'i said he heard the elders read it only light, meaning a command. Al-Baghawi adds that on the light reading ala is an aside outside the story, from the hoopoe or from Sulayman, and that Abu 'Ubayda took it as a fresh command from Allah.",
            "bn": "তাবারীর সিদ্ধান্ত: দুটিই বিভিন্ন শহরে প্রচলিত কিরাআত, প্রতিটিই বিজ্ঞ কারীরা পড়েছেন, আর দুটির অর্থই সঠিক। কুরতুবী তাশদীদের পক্ষে আবু আমর, নাফে, আসিম ও হামযার নাম বলেন, আর হালকা পড়ার পক্ষে যুহরী ও কিসাঈর নাম। কিসাঈ বলেছেন, তিনি মুরব্বিদের মুখে আদেশের অর্থে কেবল হালকা পড়াই শুনেছেন। বাগাভী যোগ করেন, হালকা পড়লে আলা হয় কাহিনির বাইরের এক ফাঁকের কথা, হুদহুদের কিংবা সুলাইমান (আঃ)-এর। আর আবু উবায়দা একে ধরেছেন আল্লাহর পক্ষ থেকে নতুন করে দেওয়া আদেশ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi also reports the case for each. Abu Hatim and Abu 'Ubayda preferred the doubled reading, because it keeps the report about Saba' running on without a break, while the light reading interrupts the story and then returns to it. As-Sa'di glosses ala as halla, why do they not: why do they not prostrate to Allah who brings forth the hidden? Either way, the sentence that closes in 27:26 turns the report toward the One to whom prostration belongs.",
            "bn": "কুরতুবী দুই পক্ষের যুক্তিও জানান। আবু হাতিম ও আবু উবায়দা তাশদীদের কিরাআত বেছে নিয়েছেন, কারণ তাতে সাবার খবর কোনো বিরতি ছাড়া একটানা চলে। হালকা পড়লে কাহিনি মাঝপথে থেমে যায়, পরে আবার ফিরে আসে। সা'দী আলা শব্দের অর্থ করেন হাল্লা, অর্থাৎ কেন তারা করে না: কেন তারা সেই আল্লাহকে সেজদা করে না, যিনি লুকানো জিনিস বের করে আনেন? যেভাবেই পড়া হোক, ২৭:২৬ আয়াতে এসে শেষ হওয়া বাক্যটা খবরের মুখ ঘুরিয়ে দেয় তাঁর দিকে, সেজদা যাঁর প্রাপ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reciter Bows",
          "bn": "যেখানে তিলাওয়াতকারী সেজদা করেন"
        },
        "p": [
          {
            "en": "In the mushaf the sign of prostration stands at the end of this verse. Al-Qurtubi records that the two readings were thought to bear on it. On the doubled reading, he writes, it would not be a place of prostration, since it reports that they left prostration off; az-Zajjaj tied the prostration to the light reading alone. Az-Zamakhshari answered that it holds on both, because places of prostration are a command to prostrate, praise of those who do, or blame of those who refuse.",
            "bn": "মুসহাফে এ আয়াতের শেষে সেজদার চিহ্ন আছে। কুরতুবী লিখেছেন, দুই কিরাআতের সঙ্গে এর সম্পর্ক নিয়েও কথা হয়েছে। তাঁর ভাষায়, তাশদীদের কিরাআতে এটা সেজদার জায়গা হয় না, কারণ সেখানে কেবল এই খবর দেওয়া হচ্ছে যে তারা সেজদা ছেড়ে দিয়েছে। যাজ্জাজ সেজদাকে কেবল হালকা কিরাআতের সঙ্গে যুক্ত করেছেন। যামাখশারী জবাবে বলেছেন, সেজদা দুই কিরাআতেই আছে। কারণ সেজদার জায়গাগুলো হয় সেজদার আদেশ, নয়তো যারা সেজদা করে তাদের প্রশংসা, নয়তো যারা করে না তাদের নিন্দা।"
          },
          {
            "en": "The first reading, he says, is a command to prostrate and the other is blame of those who leave it, and al-Qurtubi reports that he set az-Zajjaj's view aside. This page gives no ruling on the prostration itself. What it notices is the shape of the moment. A report of a whole court bowing to the sun ends on Allah and His Throne, and whoever is reciting it is asked, at that very word, to put his own forehead down before Him whom the hoopoe named.",
            "bn": "যামাখশারীর কথায়, এক কিরাআতে আছে সেজদার আদেশ, অন্যটিতে যারা সেজদা ছাড়ে তাদের নিন্দা। কুরতুবী জানান, যামাখশারী যাজ্জাজের মত গ্রহণ করেননি। সেজদার বিধান নিয়ে এ লেখা কোনো সিদ্ধান্ত দিচ্ছে না। এখানে যা চোখে পড়ে, তা মুহূর্তটার গড়ন। সূর্যের সামনে গোটা এক দরবারের মাথা নোয়ানোর খবর শেষ হয় আল্লাহ আর তাঁর আরশের নামে। আর যিনি তিলাওয়াত করছেন, ঠিক সেই শব্দে এসে তাঁকেও কপাল নামাতে বলা হয় সেই সত্তার সামনে, যাঁর নাম হুদহুদ নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Words for a Hard Hour",
          "bn": "কঠিন মুহূর্তের কথা"
        },
        "p": [
          {
            "en": "Beyond the narration about the hoopoe mentioned below, no tafsir fetched for this verse attaches a hadith to it. The phrase Lord of the Great Throne does appear in a general narration, not tied to this verse. Sahih al-Bukhari (no. 6346) records from Ibn Abbas that the Messenger of Allah (ﷺ) used to say in distress: 'There is no god but Allah, the Great, the Forbearing. There is no god but Allah, Lord of the Great Throne. There is no god but Allah, Lord of the heavens, Lord of the earth, and Lord of the Noble Throne.'",
            "bn": "নিচে হুদহুদ নিয়ে যে বর্ণনার কথা আসছে, তা ছাড়া এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে মহান আরশের রব কথাটা এক সাধারণ বর্ণনায় আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ বুখারী (নং ৬৩৪৬) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বিপদের সময় বলতেন: 'আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান, সহনশীল। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান আরশের রব। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি আসমানের রব, যমীনের রব, সম্মানিত আরশের রব।'"
          },
          {
            "en": "Ibn Kathir ends his comment on this verse with the narration against killing the hoopoe, which belongs with 27:24 and is not repeated here. As-Sa'di closes on the bird's fate in a single line: the hoopoe was spared when it delivered this great news, and Sulayman wondered how it had escaped him. A creature facing a threat of punishment for its absence came back carrying words the Prophet (ﷺ) would later echo in his own hours of distress.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনা শেষ করেন হুদহুদ হত্যার নিষেধাজ্ঞা নিয়ে বর্ণনাটি দিয়ে। সেটির জায়গা ২৭:২৪ আয়াতে, তাই এখানে আর আনা হলো না। সা'দী পাখিটার পরিণতির কথা বলেন এক লাইনে: এই মহান খবর পৌঁছে দিয়ে হুদহুদ রেহাই পেল, আর সুলাইমান (আঃ) অবাক হলেন, এ খবর তাঁর অজানা রইল কী করে। অনুপস্থিতির জন্য শাস্তির হুমকির মুখে থাকা একটা প্রাণী ফিরে এসেছিল এমন কথা নিয়ে, যার প্রতিধ্বনি পরে শোনা যায় বিপদের সময় নবী ﷺ-এর মুখে।"
          },
          {
            "en": "One thing must be said plainly. The verse describes what the hoopoe reported about one people at one time: the queen's people of Saba', bowing to the sun. It licenses nothing against any living person or community, and it may not be turned against a neighbour, a nation or a faith today. What it asks of the reader is quieter. Measure every great throne you meet against the Lord of the Great Throne, and give the humility and love that belong to Him to no one else.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, এক সময়ের এক সম্প্রদায় সম্পর্কে হুদহুদ কী খবর দিয়েছিল: সাবার রানির লোকেরা সূর্যকে সেজদা করত। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, কোনো জাতি বা কোনো ধর্মের মানুষের বিরুদ্ধে একে হাতিয়ার বানানো চলে না। পাঠকের কাছে এর চাওয়াটা আরও নিভৃত। চোখের সামনে যত বড় সিংহাসনই আসুক, তাকে মাপুন মহান আরশের রবের সামনে রেখে। আর যে বিনয় ও ভালোবাসা তাঁর পাওনা, তা আর কাউকে দেবেন না।"
          }
        ]
      }
    ]
  },
  "27:29": {
    "sections": [
      {
        "h": {
          "en": "Cast Down Before a Queen",
          "bn": "রানির সামনে ফেলা চিঠি"
        },
        "p": [
          {
            "en": "In 27:28 Sulayman (AS) had told the hoopoe: take this letter of mine, cast it to them, then draw back and see what they return. Our verse opens with the errand already done. At-Tabari, in his comment filed under 27:30, carries ad-Dahhak's account: the hoopoe went on with the letter until, coming level with the queen as she sat on her throne, it cast the letter to her. Al-Muyassar adds the steps the verse leaves out: she read it and gathered the nobles of her people.",
            "bn": "২৭:২৮ আয়াতে সুলাইমান (আঃ) হুদহুদকে বলেছিলেন: আমার এই চিঠি নিয়ে যাও, তাদের কাছে ফেলে দাও, তারপর সরে গিয়ে দেখো তারা কী জবাব দেয়। আমাদের আয়াত শুরু হয় কাজটা সারা হয়ে যাওয়ার পর। তাবারীর যে আলোচনা এপিআই ২৭:৩০-এর ঘরে রেখেছে, সেখানে তিনি দাহহাকের বর্ণনা আনেন। হুদহুদ চিঠি নিয়ে উড়ে চলল। রানি তখন সিংহাসনে বসা। তাঁর বরাবর পৌঁছে পাখিটা চিঠি তাঁর দিকে ফেলে দিল। আয়াত যে ধাপগুলো বাদ রেখেছে, মুয়াসসার তা জুড়ে দেয়: রানি চিঠি পড়লেন, তারপর নিজের সম্প্রদায়ের অভিজাতদের এক জায়গায় ডাকলেন।"
          },
          {
            "en": "Al-Qurtubi names the gap outright. There is an ellipsis in the speech, he says, and the sense is that the bird went, cast the letter to them, and heard her saying, O chiefs. The Qur'an skips the flight and the landing and comes straight to her first words. Who were al-mala'? At-Tabari and al-Baghawi agree: the nobles of her people, its great men. Ibn Kathir names them: her commanders, her ministers and the leading men of her kingdom.",
            "bn": "কুরতুবী এই ফাঁকটার কথা সরাসরি বলেন। তাঁর মতে এখানে কথার একটা অংশ উহ্য আছে। অর্থ দাঁড়ায়: পাখিটা গেল, চিঠি তাদের কাছে ফেলল, আর শুনল রানি বলছেন, হে সভাসদগণ। কুরআন ওড়া আর নামার বিবরণ ছেড়ে দিয়ে সোজা চলে আসে তাঁর প্রথম কথায়। আল-মালা কারা? তাবারী আর বাগাভী একই কথা বলেন: তাঁর সম্প্রদায়ের অভিজাত ও নেতৃস্থানীয় লোকেরা। ইবন কাসীরের তালিকায় আছেন তাঁর সেনাপতি, মন্ত্রী আর রাজ্যের বড় বড় মানুষ।"
          },
          {
            "en": "Her verb is passive: ulqiya ilayya, it has been cast to me. It shares its root with the command fa-alqih, cast it, in 27:28, so the errand ordered in one verse is reported done in the next by the one who received it. In her sentence the letter is described before its sender is named; the name Sulayman comes only in 27:30. What she tells her council first is not who wrote, but what kind of letter it is.",
            "bn": "রানির ক্রিয়াপদটা কর্মবাচ্যে: উলকিয়া ইলাইয়্যা, আমার কাছে ফেলা হয়েছে। ২৭:২৮ আয়াতের আদেশ ফাআলকিহ, ফেলে দাও, একই ধাতু থেকে এসেছে। ফলে এক আয়াতে যে কাজের হুকুম হলো, পরের আয়াতে তা সম্পন্ন হওয়ার খবর এল প্রাপকের নিজের মুখে। তাঁর বাক্যে প্রেরকের নামের আগেই চিঠির পরিচয় আসে। সুলাইমান নামটা আসে ২৭:৩০ আয়াতে গিয়ে। সভাসদদের তিনি প্রথমে জানান না কে লিখেছে, জানান চিঠিটা কেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Through a Window at Sunrise",
          "bn": "সূর্য ওঠার মুহূর্তে জানালা দিয়ে"
        },
        "p": [
          {
            "en": "The Qur'an does not say how the bird delivered it; what at-Tabari collects are reports. One comes through Ibn Ishaq, from some people of knowledge, from Wahb ibn Munabbih. In it the letter was addressed to Bilqis bint Dhi Sarh and her people. The hoopoe carried it in its foot. She had an opening in her chamber through which she watched the sun rise and bowed to it. The bird blocked the opening with its wings until the sun was up, then dropped the letter through it, and it fell upon her.",
            "bn": "পাখিটা চিঠি কীভাবে পৌঁছাল, কুরআন তা বলে না। তাবারী এ নিয়ে যা জড়ো করেছেন, তা বর্ণনামাত্র। একটি এসেছে ইবন ইসহাকের সূত্রে, কিছু জ্ঞানী লোক থেকে, তাঁরা ওয়াহব ইবন মুনাব্বিহ থেকে। এ বর্ণনায় চিঠির প্রাপক ছিলেন বিলকিস বিনতে যী সারহ ও তাঁর সম্প্রদায়। হুদহুদ পায়ে চিঠি নিয়ে উড়ে গেল। রানির ঘরে একটা ফোকর ছিল। সূর্য উঠলে তিনি সেদিকে তাকাতেন আর সূর্যকে সেজদা করতেন। পাখিটা ডানা মেলে ফোকরটা ঢেকে রাখল, রানি টেরও পেলেন না, আর এর মধ্যে সূর্য উপরে উঠে গেল। তারপর সেই ফোকর দিয়ে চিঠি ফেলল, আর তা গিয়ে পড়ল ঠিক তাঁর উপর।"
          },
          {
            "en": "A second report, from Qatada, begins with balaghani, it has reached me: she was a woman called Bilqis, and the narrator adds, I think he said, daughter of Sharahil. Her land was Ma'rib. The doors were locked when the hoopoe came; she would lock them and keep the keys under her head. The bird entered through a window and cast the sheet upon her, and she read it.",
            "bn": "দ্বিতীয় বর্ণনাটি কাতাদার। তিনি শুরু করেন বালাগানী দিয়ে, অর্থাৎ আমার কাছে খবর পৌঁছেছে। তাঁর কথায়, রানির নাম বিলকিস। বর্ণনাকারী যোগ করেন, আমার মনে হয় তিনি বলেছিলেন শারাহীলের কন্যা। তাঁর দেশ মারিব। হুদহুদ যখন পৌঁছায়, দরজাগুলো বন্ধ ছিল। রানি দরজা বন্ধ করে চাবি মাথার নিচে রাখতেন। পাখিটা একটা জানালা দিয়ে ঢুকে কাগজখানা তাঁর উপর ফেলল, আর রানি তা পড়লেন।"
          },
          {
            "en": "So the reports give her father two names, and Qatada's own wording marks his as hearsay; none of these details is in the verse. They also show, as 27:24 had, a queen and a people who bowed to the sun. That describes what the text describes, at a particular time and place, and it licenses nothing against any living person or community. Nor does the story leave her there. The same queen ends the surah's account saying: I submit with Sulayman to Allah, Lord of the worlds (27:44).",
            "bn": "অর্থাৎ বর্ণনাগুলোতে রানির পিতার দুই রকম নাম পাওয়া যায়, আর কাতাদার নিজের শব্দই বলে দেয় যে তাঁর খবরটা শোনা কথা। এসব খুঁটিনাটির কোনোটাই আয়াতে নেই। ২৭:২৪ আয়াতের মতো এগুলোও এমন এক রানি আর জাতির ছবি দেখায়, যারা সূর্যকে সেজদা করত। এ হলো নির্দিষ্ট সময় আর নির্দিষ্ট জায়গার এক বিবরণ, পাঠ যা বলে ঠিক ততটুকুই। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কাহিনিও তাঁকে সেখানে রেখে দেয় না। সূরায় তাঁর কাহিনি শেষ হয় তাঁরই এই কথায়: আমি সুলাইমানের সঙ্গে জগৎসমূহের রব আল্লাহর কাছে আত্মসমর্পণ করলাম (২৭:৪৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed, or Noble in Its Sender",
          "bn": "মোহরের গুণে, নাকি প্রেরকের"
        },
        "p": [
          {
            "en": "Why karim? At-Tabari says plainly that the people of knowledge differed over why she described the letter so. Some said: because it was sealed. Others said: because it came from a king, so she called it noble for the nobility of its author, and among those who held this was Ibn Zayd. The report he gives from Ibn Zayd is brief: it is the letter of Sulayman, when he wrote to her. He sets the two views side by side and does not choose.",
            "bn": "কারীম কেন? তাবারী সোজাসুজি বলেন, রানি কেন চিঠিটাকে এই বিশেষণ দিলেন, তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। কেউ বলেছেন, কারণ চিঠিটা মোহর করা ছিল। অন্যরা বলেছেন, কারণ চিঠি এসেছিল এক বাদশাহর কাছ থেকে, তাই প্রেরকের মর্যাদার কারণে তিনি চিঠিকেও মর্যাদাবান বললেন। এই মত যাঁদের, তাঁদের একজন ইবন যায়দ। ইবন যায়দ থেকে তাবারী যে বর্ণনা আনেন তা ছোট: এ হলো সুলাইমানের চিঠি, যখন তিনি তাঁকে লিখলেন। দুই মত পাশাপাশি রেখে দেন তাবারী, কোনোটাকে বেছে নেন না।"
          },
          {
            "en": "Al-Baghawi adds names and more readings. 'Ata' and ad-Dahhak: she called it karim because it was sealed. Qatada and Muqatil: karim means good, and this was the choice of az-Zajjaj, who said, good in what it contains. From Ibn 'Abbas it is narrated: karim means honoured, by its sender's honour. And it was said: because it was headed with In the name of Allah, the Entirely Merciful, the Especially Merciful. In al-Baghawi alone the nobility sits in four places: the seal, the content, the sender and the opening.",
            "bn": "বাগাভী আরও নাম আর আরও ব্যাখ্যা যোগ করেন। আতা ও দাহহাক বলেন, মোহর করা ছিল বলে রানি একে কারীম বলেছেন। কাতাদা ও মুকাতিলের মতে কারীম মানে সুন্দর। যাজ্জাজও এটাই গ্রহণ করেছেন, তাঁর কথায়: ভেতরে যা লেখা, তা সুন্দর। ইবন আব্বাস (রাঃ) থেকে বর্ণিত, কারীম মানে সম্মানিত, প্রেরকের সম্মানে সম্মানিত। আরেকটি মত বলা হয়েছে: চিঠির শুরুতে ছিল বিসমিল্লাহির রাহমানির রাহীম। শুধু বাগাভীতেই তাহলে মর্যাদার চারটি উৎস পাওয়া গেল: মোহর, বিষয়বস্তু, প্রেরক আর শুরুর বাক্য।"
          },
          {
            "en": "The same names do not always stand behind the same reading. Ma'arif al-Qur'an counts Ibn 'Abbas and Qatada among those who read karim as sealed, while al-Baghawi has Qatada for good and Ibn 'Abbas for the sender's honour. As-Sa'di and al-Muyassar fold the reasons into the sender. As-Sa'di: of great worth, from among the greatest of the kings of the earth. Al-Muyassar has her say: a letter of great worth has reached me from a person of great standing.",
            "bn": "একই নামের পেছনে সব সময় একই ব্যাখ্যা থাকে না। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) ও কাতাদাকে সেই দলে রাখে, যাঁরা কারীম অর্থ করেছেন মোহর করা। অথচ বাগাভীতে কাতাদার মত সুন্দর অর্থে, আর ইবন আব্বাস (রাঃ)-এর মত প্রেরকের সম্মানের অর্থে। সা'দী ও মুয়াসসার সব কারণকে প্রেরকের মধ্যেই গুটিয়ে আনেন। সা'দীর কথায়: অতি মূল্যবান, পৃথিবীর সবচেয়ে বড় বাদশাহদের একজনের কাছ থেকে আসা। মুয়াসসারে রানি বলছেন: এক মহান ব্যক্তির কাছ থেকে আমার কাছে অতি মূল্যবান এক চিঠি এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Courier No King Commands",
          "bn": "যে বাহক কোনো রাজার নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir finds the nobility somewhere else: in how the letter came. By calling it karim, he says, she meant the wonder she had seen in it. A bird brought it, cast it to her, then turned away out of courtesy, and this is a thing no king is able to do, nor has any way to. Only then, in his account, did she read it out to them. On this reading the courier itself made the letter noble.",
            "bn": "ইবন কাসীর মর্যাদার উৎস খোঁজেন অন্য জায়গায়: চিঠিটা যেভাবে এসেছে, তাতে। তাঁর মতে কারীম বলে রানি বোঝাতে চেয়েছেন চিঠির সঙ্গে দেখা আশ্চর্য ব্যাপারটা। একটা পাখি চিঠি নিয়ে এল, তাঁর দিকে ফেলল, তারপর আদব রক্ষা করে সরে গেল। কোনো বাদশাহর এমন ক্ষমতা নেই, এমন কিছু করার কোনো পথও তাদের নেই। তাঁর বর্ণনায় এরপরই রানি চিঠিটা সভাসদদের পড়ে শোনান। এই ব্যাখ্যায় বাহকই চিঠিকে মর্যাদা দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi gathers the widest list. It came from one great in her eyes and theirs, so she honoured it out of reverence for Sulayman, the view of Ibn Zayd. Or she pointed to its being stamped with a seal. Or, it was said, because it began with the name of Allah. Or because its writer began with himself, which only the great do. Or she imagined it had come from heaven, since its bearer was a bird.",
            "bn": "সবচেয়ে লম্বা তালিকা দেন কুরতুবী। চিঠি এসেছিল এমন একজনের কাছ থেকে, যিনি রানি আর তাঁর লোকদের চোখে মহান। তাই সুলাইমান (আঃ)-এর প্রতি সম্ভ্রমে রানি চিঠিটাকে সম্মান দিলেন। এ মত ইবন যায়দের। অথবা রানি ইঙ্গিত করছিলেন যে চিঠির উপর মোহর লাগানো ছিল। অথবা, বলা হয়েছে, চিঠির শুরু আল্লাহর নামে। অথবা লেখক শুরু করেছেন নিজের নাম দিয়ে, আর এমনটা কেবল বড় মানুষেরাই করেন। অথবা বাহক পাখি দেখে রানি ভেবেছিলেন চিঠিটা আসমান থেকে এসেছে।"
          },
          {
            "en": "Last he gives the reading he prefers. She described it so for what it held: gentle words and counsel in calling to the worship of Allah, a kindly appeal with no abuse or cursing, nothing to sour the soul, nothing low and nothing obscure, after the way of the messengers. He cites 16:125, call to the way of your Lord with wisdom and good counsel, and Allah's word to Musa and Harun (AS) in 20:44, speak to him a gentle word. All of these are fine readings, he says, and this is the finest.",
            "bn": "শেষে তিনি সেই ব্যাখ্যা দেন, যা তাঁর কাছে সবচেয়ে পছন্দের। রানি এ বিশেষণ দিয়েছিলেন চিঠির ভেতরের কথার জন্য। আল্লাহর ইবাদতের দিকে ডাকতে গিয়ে তাতে ছিল নরম কথা আর নসিহত, ছিল আন্তরিক আবেদন। কোনো গালি নেই, অভিশাপ নেই, মন বিগড়ে দেওয়ার মতো কিছু নেই। নেই কোনো হীন কথা, নেই দুর্বোধ্য কথা। রাসূলদের পথ এমনই। তিনি উদ্ধৃত করেন ১৬:১২৫: হিকমত ও সুন্দর নসিহতের মাধ্যমে তোমার রবের পথে ডাকো। আর ২০:৪৪ আয়াতে মূসা ও হারূন (আঃ)-কে আল্লাহর নির্দেশ: তার সঙ্গে নরম কথা বলো। কুরতুবী বলেন, এ সবই ভালো ব্যাখ্যা, আর এটাই সবচেয়ে ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Honour Kept by a Seal",
          "bn": "মোহর যে সম্মান রক্ষা করে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains the seal reading. Karim literally means respectable or honoured, it says, and idiomatically the word was used for a letter when it was sealed. That is why Ibn 'Abbas, Qatada, Zuhair and others read the phrase as the sealed letter, which indicates that Sulayman (AS) had put his seal on it. Sealing a letter, it says, shows respect to the letter and to its addressee, and today an envelope does the same work.",
            "bn": "মাআরিফুল কুরআন মোহরের ব্যাখ্যাটা বুঝিয়ে বলে। কারীম শব্দের আক্ষরিক অর্থ সম্মানযোগ্য, মর্যাদাবান। আর প্রচলিত ব্যবহারে চিঠি মোহর করা হলে তাকে এই শব্দে ডাকা হতো। সে কারণেই ইবন আব্বাস (রাঃ), কাতাদা, যুহাইর প্রমুখ এর অর্থ করেছেন মোহর করা চিঠি। এ থেকে বোঝা যায়, সুলাইমান (আঃ) চিঠিতে নিজের মোহর লাগিয়েছিলেন। তার কথায়, চিঠিতে মোহর দেওয়া মানে চিঠির প্রতি, আর যাকে পাঠানো হচ্ছে তার প্রতিও সম্মান দেখানো। আজকের খাম সেই কাজটাই করে।"
          },
          {
            "en": "No fetched tafsir attaches a sound hadith to this verse. The sound narration on sealing is general, and Ma'arif and al-Qurtubi both point to it. Al-Qurtubi notes that scholars agreed on writing the name of Allah at the head of letters and on sealing them, since a seal keeps a letter further from suspicion. The narration is in al-Bukhari, from Anas ibn Malik:",
            "bn": "সংগৃহীত কোনো তাফসীর এই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। মোহর নিয়ে সহীহ বর্ণনাটি সাধারণ, আয়াতের সঙ্গে বাঁধা নয়। মাআরিফুল কুরআন আর কুরতুবী দুজনেই সেদিকে ইঙ্গিত করেন। কুরতুবী জানান, চিঠির শুরুতে আল্লাহর নাম লেখা আর চিঠিতে মোহর দেওয়ার ব্যাপারে আলেমরা একমত হয়েছেন, কারণ মোহর চিঠিকে সন্দেহ থেকে দূরে রাখে। বুখারী আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন:"
          },
          {
            "en": "'Once the Prophet (ﷺ) wrote a letter or had an idea of writing a letter. The Prophet (ﷺ) was told that they (rulers) would not read letters unless they were sealed. So the Prophet (ﷺ) got a silver ring made with \"Muhammad Allah's Messenger (ﷺ)\" engraved on it. As if I were just observing its white glitter in the hand of the Prophet.' (Sahih al-Bukhari 65).",
            "bn": "'নবী ﷺ একটি চিঠি লিখলেন, অথবা লেখার ইচ্ছা করলেন। তাঁকে বলা হলো, তারা মোহর ছাড়া কোনো চিঠি পড়ে না। তখন তিনি রুপার একটি আংটি বানালেন, যার উপর খোদাই করা ছিল: মুহাম্মাদ রাসূলুল্লাহ। আমি যেন এখনো তাঁর হাতে আংটিটার শুভ্র ঝলক দেখতে পাচ্ছি।' (সহীহ বুখারী ৬৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Few Lines, Nothing Added",
          "bn": "অল্প কয়েক লাইন, বাড়তি কিছু নেই"
        },
        "p": [
          {
            "en": "The next verses give the letter as she read it: it is from Sulayman, and it is, In the name of Allah, the Entirely Merciful, the Especially Merciful; do not rise above me, but come to me in submission (27:30 and 27:31). Qatada, in at-Tabari, remarks: so the prophets used to write, not at length; they wrote only a few sentences. Ibn Jurayj says Sulayman added nothing to what Allah relates in His Book. Ibn Kathir calls it the utmost in brevity and eloquence.",
            "bn": "পরের আয়াত দুটিতে আছে রানি চিঠিতে যা পড়লেন: এটা সুলাইমানের কাছ থেকে, আর তা হলো, পরম দয়ালু, অতি দয়াময় আল্লাহর নামে; আমার উপর বড় হতে চেয়ো না, অনুগত হয়ে আমার কাছে এসো (২৭:৩০ ও ২৭:৩১)। তাবারীতে কাতাদা বলেন: নবীরা এভাবেই লিখতেন, কথা টেনে লম্বা করতেন না, লিখতেন অল্প কয়েকটা বাক্য। ইবন জুরাইজ বলেন, আল্লাহ তাঁর কিতাবে যা জানিয়েছেন, সুলাইমান তার বেশি কিছু লেখেননি। ইবন কাসীরের মতে চিঠিটা সংক্ষেপ আর বাগ্মিতার চূড়ান্ত নমুনা।"
          },
          {
            "en": "Al-Qurtubi adds a report, given with ruwiya, it is narrated, that no one wrote In the name of Allah before Sulayman; it stands as a report. He also records that the early custom was for a writer to begin with himself, from so-and-so to so-and-so. Abu al-Layth, whom he quotes, preferred in his own time to begin with the addressee, lest beginning with oneself seem to slight him. The form of address could change with the age; the name of Allah at the head was agreed on.",
            "bn": "কুরতুবী 'রুবিয়া', অর্থাৎ বর্ণিত আছে, বলে একটা খবর আনেন: সুলাইমান (আঃ)-এর আগে কেউ বিসমিল্লাহির রাহমানির রাহীম লেখেনি। এটা বর্ণনা হিসেবেই থাকে। তিনি আরও জানান, আগের যুগের রীতি ছিল লেখক নিজের নাম দিয়ে শুরু করবেন: অমুকের পক্ষ থেকে অমুকের প্রতি। তিনি আবুল লাইসের মত উদ্ধৃত করেন। তাঁর মতে নিজের যুগে প্রাপকের নাম দিয়ে শুরু করাই ভালো, কারণ নিজের নাম আগে লিখলে তা প্রাপককে তুচ্ছ করা বলে ধরা হতে পারে। সম্বোধনের ধরন যুগে যুগে বদলাতে পারে। কিন্তু শুরুতে আল্লাহর নাম লেখার ব্যাপারে সবাই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Fairly Before Her Council",
          "bn": "সভার সামনে ন্যায্য নাম"
        },
        "p": [
          {
            "en": "Look at what the queen does with a letter that asks her to submit. She does not hide it from her council. She calls her chiefs, names the letter karim before them, and reads it out. The verses after (27:32 and 27:33) show her asking their counsel and refusing to settle the matter without them. The verse itself records only her words, and they are words of fair description. Whatever she would decide, she began by giving the thing before her its proper name.",
            "bn": "যে চিঠি রানিকে আনুগত্যের দিকে ডাকছে, তা নিয়ে তিনি কী করলেন, লক্ষ করুন। তিনি সভাসদদের কাছ থেকে চিঠিটা লুকাননি। নেতাদের ডেকে আনলেন, তাঁদের সামনে চিঠিকে কারীম বললেন, তারপর পড়ে শোনালেন। পরের দুই আয়াতে (২৭:৩২ ও ২৭:৩৩) দেখা যায়, তিনি তাঁদের পরামর্শ চাইছেন আর তাঁদের ছাড়া সিদ্ধান্ত নিতে রাজি নন। আয়াতটি নিজে কেবল তাঁর কথাগুলো ধরে রেখেছে, আর সে কথা ন্যায্য বর্ণনার কথা। সিদ্ধান্ত যা-ই হোক, সামনে যা এসেছে, তিনি শুরু করলেন তাকে তার ঠিক নামে ডেকে।"
          },
          {
            "en": "A letter that arrives also asks for something back. Al-Qurtubi's fourth point is that whoever receives a letter of greeting should answer it, because a letter from someone absent is like a greeting from someone present. He reports that Ibn 'Abbas held answering a letter to be obligatory, as returning a greeting is. The queen's answer would come first as a gift sent to see what the messengers bring back (27:35), and, in the end, as her own submission (27:44).",
            "bn": "যে চিঠি আসে, সে কিছু ফেরতও চায়। কুরতুবীর চতুর্থ কথা হলো, কারও কাছে সালাম বা এ রকম কিছু নিয়ে চিঠি এলে তার জবাব দেওয়া উচিত। কারণ অনুপস্থিত মানুষের চিঠি উপস্থিত মানুষের সালামের মতো। তিনি জানান, ইবন আব্বাস (রাঃ) চিঠির জবাব দেওয়াকে ওয়াজিব মনে করতেন, যেমন সালামের জবাব দেওয়া ওয়াজিব। রানির জবাব প্রথমে আসবে উপহারের আকারে, দূতেরা কী নিয়ে ফেরে তা দেখার জন্য (২৭:৩৫)। আর শেষ পর্যন্ত আসবে তাঁর নিজের আত্মসমর্পণ হয়ে (২৭:৪৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Letters Worth the Word",
          "bn": "যে চিঠি সেই শব্দের যোগ্য"
        },
        "p": [
          {
            "en": "The verse leaves a reader two tests. The first is fairness. A king had told her to come to him in submission, and her first word for his letter was noble. Disagreeing with a sender is no reason to misname what he sent. The second test is the letter itself. Nearly every reason the commentators gave for its nobility is something a writer chooses: to seal what is private, to open with the name of Allah, to say what is needed and no more, and to call without insult.",
            "bn": "আয়াতটি পাঠকের সামনে দুটি পরীক্ষা রেখে যায়। প্রথমটি ন্যায্যতার। এক বাদশাহ তাঁকে অনুগত হয়ে নিজের কাছে আসতে বলেছিলেন। তবু চিঠি সম্পর্কে রানির প্রথম কথা ছিল, এটা সম্মানিত। প্রেরকের সঙ্গে মতের অমিল থাকলেই তার পাঠানো জিনিসকে ভুল নামে ডাকা যায় না। দ্বিতীয় পরীক্ষা চিঠিটা নিজেই। তাফসীরকারেরা এর মর্যাদার যত কারণ দেখিয়েছেন, তার প্রায় সবই লেখকের নিজের হাতে। গোপন কথা মোহর করে রাখা, আল্লাহর নামে শুরু করা, যতটুকু দরকার ততটুকুই বলা, আর গালমন্দ ছাড়া ডাকা।"
          },
          {
            "en": "Much of what we send today is unsealed, hurried and opened with nothing. Ma'arif's envelope is a small reminder that care for a letter is care for the person who will read it, and al-Qurtubi's preferred reading places the honour in gentleness, the way of the messengers. Sulayman's letter was read aloud to a gathered room by the queen it called to submit, and she still called it karim. If what we write were read out the same way, what would the room call it?",
            "bn": "আজ আমরা যা পাঠাই, তার অনেকটাই খোলা, তাড়াহুড়োয় লেখা, শুরুতে কিছুই নেই। মাআরিফুল কুরআনের খামের কথাটা ছোট্ট এক মনে করিয়ে দেওয়া: চিঠির যত্ন মানে যে পড়বে তার যত্ন। আর কুরতুবীর পছন্দের ব্যাখ্যা মর্যাদা খুঁজে পায় কোমলতায়, যা রাসূলদের পথ। সুলাইমান (আঃ)-এর চিঠি ভরা সভায় পড়ে শোনানো হয়েছিল তাঁরই মুখে, যাঁকে চিঠিটা আনুগত্যের দিকে ডাকছিল। তবু তিনি তাকে কারীম বললেন। আমরা যা লিখি, তা যদি এভাবে পড়ে শোনানো হতো, সভা তাকে কী নামে ডাকত?"
          }
        ]
      }
    ]
  },
  "27:31": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Name",
          "bn": "আল্লাহর নামের পর পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "The queen of Sheba has her chiefs around her and a letter in her hand. In 27:29 she called it noble, and in 27:30 she named its sender and read its opening: In the name of Allah, the Entirely Merciful, the Especially Merciful. Our verse is the rest of the letter, and in Arabic the rest is five words: alla ta'lu 'alayya wa'tuni muslimin, do not rise above me, and come to me in submission. That is all a king whose hosts of jinn, men and birds were gathered before him (27:17) chose to send.",
            "bn": "সাবার রানির চারপাশে তাঁর সভাসদেরা, হাতে একটি চিঠি। ২৭:২৯ আয়াতে তিনি চিঠিটিকে সম্মানিত বলেছেন, ২৭:৩০ আয়াতে প্রেরকের নাম জানিয়ে পড়ে শুনিয়েছেন তার শুরু: পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে। আমাদের আয়াতে চিঠির বাকি অংশ, আর আরবিতে সেই বাকিটুকু মাত্র পাঁচ শব্দ: আল্লা তা'লূ আলাইয়া ওয়া'তূনী মুসলিমীন। আমার ওপরে উঠো না, অনুগত হয়ে আমার কাছে চলে এসো। যাঁর সামনে জিন, মানুষ আর পাখির বাহিনী সমবেত করা হতো (২৭:১৭), সেই রাজা এর বেশি কিছু পাঠাননি।"
          },
          {
            "en": "At-Tabari first settles how the words hang on what came before. He reads them as the continuation of the queen's report: a noble letter has been cast to me, that you do not rise above me. The particle an, he says, can be taken two ways in Arabic grammar. Made a substitute for the letter, it takes the letter's own case, and the letter simply is this message. Or it can be read as attached to the letter, in the accusative, as what the letter carries.",
            "bn": "শব্দগুলো আগের কথার সঙ্গে কীভাবে জোড়া, তাবারী আগে সেটা ঠিক করে নেন। তাঁর পাঠে এটা রানির কথারই ধারাবাহিকতা: আমার কাছে একটি সম্মানিত চিঠি ফেলা হয়েছে, যে তোমরা আমার ওপরে উঠো না। তিনি বলেন, আরবি ব্যাকরণে 'আন' অব্যয়টিকে দুই রকমভাবে নেওয়া যায়। চিঠির বদল ধরলে সে চিঠির কারকই নেয়, তখন চিঠি মানেই এই বার্তা। আবার চিঠির সঙ্গে যুক্ত করে কর্মকারকে পড়া যায়, তখন বার্তাটি চিঠির বহন করা বিষয়।"
          },
          {
            "en": "Why the letter is so short has been asked already. The article on 27:29 gathered the remarks that the prophets wrote in sentences and did not run on, and the ruling on the basmala at the head of a letter belongs with 27:30. Here the question is what these five words say and ask. As-Sa'di's verdict on them is the place to begin: this, he writes, is the utmost of concision joined to complete clarity, and the sections below take it clause by clause.",
            "bn": "চিঠি এত ছোট কেন, সে প্রশ্ন আগেই উঠেছে। নবীরা বাক্য কয়েকটায় লিখতেন, কথা টেনে লম্বা করতেন না, এ মন্তব্যগুলো ২৭:২৯ আয়াতের প্রবন্ধে জড়ো করা আছে। আর চিঠির মাথায় বিসমিল্লাহ লেখার বিধান ২৭:৩০ আয়াতের আলোচনা। এখানে প্রশ্ন হলো, এই পাঁচ শব্দ কী বলে আর কী চায়। শুরু করা যায় সা'দীর রায় দিয়ে। তিনি লেখেন, এ হলো সংক্ষেপের চূড়ান্ত রূপ, আর সঙ্গে আছে পূর্ণ স্পষ্টতা। নিচের অংশগুলো বাক্যাংশগুলোকে একে একে ধরে এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising as a Refusal",
          "bn": "সাড়া না দেওয়াও ওপরে ওঠা"
        },
        "p": [
          {
            "en": "What does it mean to rise above him? At-Tabari's answer has an object: do not be proud and do not make yourselves great, 'amma da'awtukum ilayh, against what I have called you to. The Muyassar repeats his words. Al-Baghawi gives Ibn 'Abbas as saying: do not be proud towards me, and he adds an unnamed reading, do not hold yourselves great or lofty over me. Read this way the fault is not only a mood of the heart. It is a stance towards a call that has been made.",
            "bn": "তাঁর ওপরে ওঠার মানে কী? তাবারীর উত্তরে একটা লক্ষ্য আছে: অহংকার কোরো না, নিজেদের বড় ভেবো না, আম্মা দা'আওতুকুম ইলাইহি, আমি তোমাদের যেদিকে ডেকেছি তার বিপরীতে। মুয়াসসার তাঁর কথাটাই আবার বলে। বাগাভী ইবন আব্বাস (রাঃ)-এর মত আনেন: আমার প্রতি অহংকার কোরো না। সঙ্গে নাম ছাড়া আরেকটি মত যোগ করেন: আমার ওপর নিজেদের বড় বা উঁচু মনে কোরো না। এভাবে পড়লে দোষটা শুধু মনের একটা অবস্থা নয়। এটা এমন এক ডাকের প্রতি অবস্থান, যে ডাক এসে গেছে।"
          },
          {
            "en": "Al-Baghawi then states the sense outright: do not refuse to answer, for leaving the answer is itself rising and pride. Ibn Zayd says the same in at-Tabari's chain: do not refuse what I have called you to. Ibn Wahb, in at-Tabari's chain, asked him: do not rise above me, meaning do not be proud towards me? Yes, he said. Ibn Kathir carries Ibn Zayd's gloss in a shorter form: do not refuse and do not be proud towards me. Silence, on this reading, can be the proudest reply of all.",
            "bn": "তারপর বাগাভী অর্থটা খোলাখুলি বলেন: জবাব দিতে অস্বীকার কোরো না, কারণ জবাব না দেওয়াটাই ওপরে ওঠা আর অহংকার। তাবারীর সনদে ইবন যায়দও একই কথা বলেন: আমি যেদিকে ডেকেছি তা থেকে নিজেদের সরিয়ে রেখো না। তাবারীর সনদের ইবন ওয়াহব তাঁকে জিজ্ঞেস করেন, আমার ওপরে উঠো না মানে কি আমার প্রতি অহংকার কোরো না? তিনি বলেন, হ্যাঁ। ইবন কাসীর ইবন যায়দের ব্যাখ্যা আনেন সংক্ষেপে: অস্বীকার কোরো না, আমার প্রতি অহংকারও কোরো না। এ পাঠে চুপ করে থাকাই হতে পারে সবচেয়ে অহংকারী জবাব।"
          },
          {
            "en": "Al-Qurtubi, in his comment filed under 27:30, records a different reading of the verb. Al-Ashhab al-'Uqayli and Muhammad ibn as-Samayfa' recited alla taghlu, with the letter ghayn, and it is narrated from Wahb ibn Munabbih. It comes from ghala yaghlu, used of one who oversteps a bound and grows proud. Al-Qurtubi adds that it returns to the meaning of the reading of the majority. Whether the word is rising or overstepping, the fault it names is the same.",
            "bn": "কুরতুবী ২৭:৩০ আয়াতের অধীনে রাখা আলোচনায় ক্রিয়াপদটির আরেকটি পাঠ উল্লেখ করেন। আল-আশহাব আল-উকাইলী আর মুহাম্মাদ ইবন আস-সামাইফা' পড়েছেন 'আল্লা তাগলূ', গাইন হরফ দিয়ে, আর এ পাঠ ওয়াহব ইবন মুনাব্বিহ থেকেও বর্ণিত। শব্দটি এসেছে গালা ইয়াগলূ থেকে। যে সীমা ছাড়িয়ে যায় আর অহংকারী হয়, তার বেলায় এটা বলা হয়। কুরতুবী যোগ করেন, অর্থের দিক থেকে এ পাঠ অধিকাংশের পাঠেই ফিরে আসে। শব্দটা ওপরে ওঠা হোক বা সীমা ছাড়ানো, যে দোষের নাম নেওয়া হচ্ছে তা একই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Queen Understood",
          "bn": "রানি যা বুঝে নিলেন"
        },
        "p": [
          {
            "en": "Ibn Zayd's gloss in at-Tabari does not stop at refusal. It goes on: if you refuse, I will strive against you. Ibn Kathir, in his comment filed under 27:30, describes how the letter landed: they knew it was from Allah's prophet Sulayman (AS), and that they had no power to stand against him. The verses that follow show what she did with that knowledge. In 27:32 and 27:33 she asks her chiefs for counsel and they offer her their strength, and the article on 27:34 takes up her answer.",
            "bn": "তাবারীতে ইবন যায়দের ব্যাখ্যা অস্বীকারের কথায় থামে না। তিনি আরও বলেন: তোমরা যদি অস্বীকার করো, আমি তোমাদের বিরুদ্ধে লড়ব। চিঠিটা ওদের ওপর কী প্রভাব ফেলল, ইবন কাসীর ২৭:৩০ আয়াতের অধীনে রাখা আলোচনায় তা বলেন। ওরা বুঝল চিঠিটা আল্লাহর নবী সুলাইমান (আঃ)-এর কাছ থেকে এসেছে, আর তাঁর মোকাবেলা করার শক্তি ওদের নেই। এই জ্ঞান নিয়ে রানি কী করলেন, পরের আয়াতগুলো তা দেখায়। ২৭:৩২ ও ২৭:৩৩ আয়াতে তিনি সভাসদদের পরামর্শ চান, আর ওরা নিজেদের শক্তির কথা জানায়। তাঁর জবাব নিয়ে আলোচনা আছে ২৭:৩৪ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "This needs saying plainly. The letter was written by a prophet to one queen, in one story the Qur'an narrates, and Ibn Zayd's gloss explains what it meant in that case. It gives no present-day ruler, state, movement or person any licence to demand the submission of another people, to threaten them, or to treat their refusal of a faith as grounds for war. Sulayman (AS) acted as a prophet in a matter the Qur'an reports. No one after him inherits his letter as a mandate.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। চিঠিটা একজন নবী লিখেছিলেন একজন রানিকে, কুরআনে বর্ণিত একটি কাহিনিতে। ইবন যায়দের ব্যাখ্যা বলে সেই ঘটনায় এর অর্থ কী ছিল। আজকের কোনো শাসক, রাষ্ট্র, আন্দোলন বা ব্যক্তিকে এ আয়াত কোনো অনুমতি দেয় না যে সে অন্য কোনো জাতির কাছে আনুগত্য দাবি করবে, তাদের হুমকি দেবে, কিংবা কোনো ধর্ম গ্রহণ না করাকে যুদ্ধের কারণ বানাবে। সুলাইমান (আঃ) যা করেছেন, নবী হিসেবে করেছেন, আর কুরআন সেটা বর্ণনা করেছে। তাঁর পরে কেউ তাঁর চিঠিকে নিজের জন্য হুকুমনামা হিসেবে উত্তরাধিকারে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Muslimin, Read Two Ways",
          "bn": "মুসলিমীন, দুই অর্থে"
        },
        "p": [
          {
            "en": "The last word, muslimin, carries the weight of the letter, and the commentators do not read it alike. Al-Baghawi glosses it as believing and obedient, and then sets the question out in two short lines: it was said, it is from islam; and it was said, it is from istislam. The first is the surrender of faith, the religion of Islam. The second is yielding, laying down resistance. Al-Baghawi names no one for either line and does not choose between them.",
            "bn": "শেষ শব্দ মুসলিমীন, চিঠির ভার এর ওপরেই, আর তাফসীরকারেরা একে একভাবে পড়েন না। বাগাভী এর ব্যাখ্যা দেন ঈমানদার ও অনুগত হিসেবে। তারপর প্রশ্নটা দুই ছোট বাক্যে সাজান: বলা হয়েছে, এটা ইসলাম থেকে; আবার বলা হয়েছে, এটা ইস্তিসলাম থেকে। প্রথমটি ঈমানের আত্মসমর্পণ, ইসলাম ধর্ম। দ্বিতীয়টি মাথা নোয়ানো, প্রতিরোধ ছেড়ে দেওয়া। বাগাভী কোনো মতের পেছনে কারও নাম দেন না, দুটোর মধ্যে বেছেও নেন না।"
          },
          {
            "en": "Several glosses lean towards faith. Ibn Kathir reports Ibn 'Abbas: muwahhidin, people who affirm the oneness of God; and others: mukhlisin, sincere. At-Tabari explains the clause as come to me yielding to Allah in His oneness and in obedience, and the Muyassar follows him, adding muslims to Him. Al-Qurtubi's gloss is yielding, obedient and believing. On these readings the letter asks the queen to come to Sulayman (AS) as one who has already turned to Allah.",
            "bn": "কয়েকটি ব্যাখ্যা ঝোঁকে ঈমানের দিকে। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: মুওয়াহহিদীন, যারা আল্লাহর একত্ব মানে। অন্যদের মত: মুখলিসীন, খাঁটি অন্তরের মানুষ। তাবারী বাক্যাংশটির ব্যাখ্যা দেন এভাবে: আল্লাহর একত্ব আর আনুগত্য মেনে নিয়ে আমার কাছে এসো। মুয়াসসার তাঁকেই অনুসরণ করে, আর যোগ করে: তাঁর প্রতি আত্মসমর্পিত হয়ে। কুরতুবীর ব্যাখ্যা: বশ্যতা স্বীকারকারী, অনুগত, ঈমানদার। এসব পাঠে চিঠি রানিকে সুলাইমান (আঃ)-এর কাছে আসতে বলছে এমন একজন হয়ে, যিনি আগেই আল্লাহর দিকে ফিরেছেন।"
          },
          {
            "en": "Other glosses lean towards obedience. Ibn Kathir gives Sufyan ibn 'Uyayna: ta'i'in, obedient. As-Sa'di reads the whole verse as a matter of standing: do not be above me, but humble yourselves beneath my authority, yield to my commands and come to me as muslimin, and in his list of what the letter holds he also names the call to Islam. So some glosses keep the two senses apart and some fold them together. The disagreement is real, and this article leaves it where the commentators leave it.",
            "bn": "আরও কয়েকটি ব্যাখ্যা ঝোঁকে আনুগত্যের দিকে। ইবন কাসীর সুফইয়ান ইবন উয়াইনার কথা আনেন: তা'ইঈন, অনুগত। সা'দী পুরো আয়াতটিকে পড়েন অবস্থানের প্রশ্ন হিসেবে: আমার ওপরে থেকো না, বরং আমার শাসনের নিচে নত হও, আমার আদেশ মেনে নাও, আর মুসলিম হয়ে আমার কাছে এসো। চিঠিতে কী কী আছে তার তালিকায় তিনি ইসলামের দাওয়াতের কথাও বলেন। তাহলে কোনো ব্যাখ্যা দুই অর্থকে আলাদা রাখে, কোনোটি দুটোকে এক করে। মতভেদটা সত্যিকারের, আর তাফসীরকারেরা যেখানে রেখেছেন এ প্রবন্ধও সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything Folded Into a Line",
          "bn": "এক লাইনে ভাঁজ করা সব কথা"
        },
        "p": [
          {
            "en": "As-Sa'di unpacks the five words into a list. They forbid the queen and her people to rise above him, and forbid them to remain in the state they are in. They command them to yield to his order and to enter under his obedience. They summon them to come to him. And they call them to Islam. He then adds that the letter shows it is recommended to open letters with the basmala in full and to put the name first at the head of the letter, a point that belongs with 27:30.",
            "bn": "সা'দী পাঁচটি শব্দ খুলে একটা তালিকা বানান। এ শব্দগুলো রানি ও তাঁর লোকদের নিষেধ করে তাঁর ওপরে উঠতে, আর এখন যে অবস্থায় আছে তাতেই থেকে যেতে। আদেশ করে তাঁর হুকুম মেনে নিতে, তাঁর আনুগত্যের ভেতরে ঢুকতে। ডাকে তাঁর কাছে চলে আসতে। আর দাওয়াত দেয় ইসলামের দিকে। তারপর তিনি যোগ করেন, এ চিঠি থেকে বোঝা যায় পূর্ণ বিসমিল্লাহ দিয়ে চিঠি শুরু করা আর চিঠির শিরোনামের শুরুতে নাম রাখা মুস্তাহাব। এ প্রসঙ্গের জায়গা অবশ্য ২৭:৩০ আয়াত।"
          },
          {
            "en": "Ibn Kathir, in the comment filed under 27:30, calls the letter the utmost in eloquence, brevity and clarity, for it reached its meaning by the easiest and finest expression. Ma'arif al-Qur'an finds in its few sentences every important matter put together, high eloquence kept alongside royal dignity before people who did not yet believe, the attributes of Allah, an invitation to Islam, and a condemnation of conceit and arrogance. It calls the letter a specimen of the marvel of the Qur'an.",
            "bn": "২৭:৩০ আয়াতের অধীনে রাখা আলোচনায় ইবন কাসীর চিঠিটিকে বলেন বাগ্মিতা, সংক্ষেপ আর স্পষ্টতার চূড়ান্ত নমুনা। কারণ সবচেয়ে সহজ আর সবচেয়ে সুন্দর ভাষায় চিঠিটি তার অর্থে পৌঁছে গেছে। মাআরিফুল কুরআন এর অল্প কয়েকটি বাক্যে সব জরুরি কথা একত্র দেখতে পায়। যারা তখনো ঈমান আনেনি তাদের সামনে রাজকীয় মর্যাদা বজায় রেখেও উঁচু মানের ভাষা, আল্লাহর গুণাবলি, ইসলামের দাওয়াত, আর আত্মম্ভরিতা ও অহংকারের নিন্দা। মাআরিফুল কুরআন চিঠিটিকে কুরআনের বিস্ময়ের এক নমুনা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Read in Another Court",
          "bn": "আরেক দরবারে পড়া চিঠি"
        },
        "p": [
          {
            "en": "No fetched tafsir attaches a sound hadith to this verse. Ibn Kathir, under 27:30, relays through Ibn Abi Hatim a narration about the basmala and the verse before ours; he himself calls it gharib with a weak chain, so it is not used here. Ma'arif al-Qur'an points instead to a practice: the Prophet ﷺ began his letters with From Muhammad, the slave of Allah and His messenger, and the letters he sent to kings who were not Muslim carried verses of the Qur'an.",
            "bn": "সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর ২৭:৩০ আয়াতের অধীনে ইবন আবী হাতিমের সূত্রে বিসমিল্লাহ আর আমাদের আগের আয়াত নিয়ে একটি বর্ণনা আনেন। তিনি নিজেই একে গরীব বলেন, আর এর সনদকে দুর্বল। তাই এখানে সেটা নেওয়া হয়নি। মাআরিফুল কুরআন বরং একটা রীতির দিকে ইঙ্গিত করে। নবী ﷺ চিঠি শুরু করতেন এভাবে: আল্লাহর বান্দা ও তাঁর রাসূল মুহাম্মাদের পক্ষ থেকে। আর অমুসলিম রাজাদের কাছে পাঠানো তাঁর চিঠিতে কুরআনের আয়াত থাকত।"
          },
          {
            "en": "One such letter is recorded in al-Bukhari's Sahih, no. 7, in a long report from Ibn 'Abbas, from Abu Sufyan. It is a general narration and is not attached to this verse. Heraclius had the letter read: 'In the name of Allah the Beneficent, the Merciful (This letter is) from Muhammad the slave of Allah and His Apostle to Heraclius the ruler of Byzantine. Peace be upon him, who follows the right path. Furthermore I invite you to Islam, and if you become a Muslim you will be safe, and Allah will double your reward.'",
            "bn": "এমন একটি চিঠি আছে সহীহ বুখারীতে, ৭ নম্বর হাদীসে, ইবন আব্বাস (রাঃ)-এর সূত্রে আবু সুফইয়ান থেকে বর্ণিত দীর্ঘ এক বর্ণনায়। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। হিরাক্লিয়াস চিঠিটি পড়ালেন: 'বিসমিল্লাহির রাহমানির রাহীম। আল্লাহর বান্দা ও তাঁর রাসূল মুহাম্মাদের পক্ষ থেকে রোমের প্রধান হিরাক্লিয়াসের প্রতি। যে হিদায়াতের অনুসরণ করে, তার ওপর শান্তি। অতঃপর, আমি আপনাকে ইসলামের দাওয়াত দিচ্ছি। আপনি মুসলিম হলে নিরাপদ থাকবেন, আল্লাহ আপনাকে দ্বিগুণ প্রতিদান দেবেন।'"
          },
          {
            "en": "The letter goes on to warn him of his subjects' sin if he turns away, and ends with 3:64, whose closing words are bear witness that we are muslimun. Ma'arif draws one ruling from both letters: Sulayman (AS) sent the basmala to a queen who was not yet a believer, so a paper carrying a verse may be handed to a non-Muslim, since such a paper is not the Qur'an itself. The likeness is in the form, the name of Allah first, a few words and an open call, with no insult anywhere in it.",
            "bn": "চিঠিটি এরপর সতর্ক করে, তিনি মুখ ফিরিয়ে নিলে প্রজাদের গুনাহও তাঁর ঘাড়ে পড়বে। শেষ হয় ৩:৬৪ আয়াত দিয়ে, যার শেষ কথা: সাক্ষী থাকো, আমরা মুসলিম। দুটো চিঠি থেকে মাআরিফুল কুরআন একটা বিধান টানে। সুলাইমান (আঃ) তখনো ঈমান না আনা এক রানির কাছে বিসমিল্লাহ পাঠিয়েছিলেন। তাই আয়াত লেখা কাগজ অমুসলিমের হাতে দেওয়া যায়, কারণ এমন কাগজ নিজে কুরআন নয়। দুই চিঠির মিল তাদের গড়নে: আগে আল্লাহর নাম, অল্প কয়েকটি শব্দ, খোলা ডাক, আর কোথাও কোনো অপমান নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pride That Stays Seated",
          "bn": "যে অহংকার বসেই থাকে"
        },
        "p": [
          {
            "en": "Al-Baghawi's line, that leaving the answer is itself rising and pride, reaches well past a queen's court. We tend to picture arrogance as loud: the raised voice, the open sneer. The letter names a quieter kind. A reminder arrives from a friend, a verse is recited that speaks to exactly what we are doing, a correction comes at work, and we neither argue nor obey. We simply stay where we were. Nothing in us has risen visibly, and yet we have held ourselves above the call.",
            "bn": "জবাব না দেওয়াটাই ওপরে ওঠা আর অহংকার, বাগাভীর এ কথা রানির দরবার ছাড়িয়ে বহুদূর যায়। অহংকারের ছবি আমরা সাধারণত আঁকি জোরালো করে: চড়া গলা, প্রকাশ্য তাচ্ছিল্য। চিঠিটা নাম নেয় আরেকটু নিঃশব্দ এক রূপের। বন্ধুর কাছ থেকে একটা স্মরণ আসে। এমন একটা আয়াত তিলাওয়াত হয়, যা ঠিক আমাদের কাজের কথাই বলে। কর্মস্থলে কেউ ভুল ধরিয়ে দেয়। আমরা তর্কও করি না, মেনেও নিই না। যেখানে ছিলাম, সেখানেই থেকে যাই। বাইরে থেকে কিছুই উঁচু দেখায় না, তবু ডাকের ওপরে নিজেকে রেখে দিয়েছি।"
          },
          {
            "en": "The verse turns this into a mirror, not a weapon. It does not hand the reader a script for demanding that others come to him. It asks what he does when a clear call to Allah reaches him. The surah has already shown the opposite of that pride in Sulayman (AS) himself, who met his gifts with thanks in 27:19. The letter he sent asks of others the same thing he practised: to know where we stand before Allah and to answer when called.",
            "bn": "আয়াতটি এ কথাকে অস্ত্র নয়, আয়না বানায়। অন্যদের নিজের কাছে আসতে বলার কোনো পাঠ এটা পাঠকের হাতে তুলে দেয় না। বরং জিজ্ঞেস করে, আল্লাহর দিকে স্পষ্ট ডাক যখন তার কাছে পৌঁছায়, তখন সে কী করে। এ সূরা সেই অহংকারের উল্টো ছবি আগেই দেখিয়েছে সুলাইমান (আঃ)-এর মধ্যেই। ২৭:১৯ আয়াতে তিনি নিজের পাওয়া নিয়ামতের জবাব দিয়েছেন শুকরিয়া দিয়ে। যে চিঠি তিনি পাঠালেন, তাতে অন্যদের কাছে তিনি তা-ই চাইলেন, যা নিজে করতেন: আল্লাহর সামনে নিজের জায়গা চেনা, আর ডাক এলে সাড়া দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming, and to Whom",
          "bn": "আসা, আর কার কাছে"
        },
        "p": [
          {
            "en": "Wa'tuni asks for movement, come to me, and the commentators leave open whether the coming is first of all to Sulayman's rule or to his Lord. The surah does not leave the queen there. In 27:44, standing in his palace, she says: I have submitted with Sulayman to Allah, Lord of the worlds. Whatever sense is given to muslimin in our verse, her own last word in the story makes her surrender something she shares with Sulayman (AS), and directs it to Allah, Lord of the worlds.",
            "bn": "ওয়া'তূনী নড়াচড়া চায়: আমার কাছে এসো। আর এ আসা আগে সুলাইমান (আঃ)-এর শাসনের দিকে নাকি তাঁর রবের দিকে, তাফসীরকারেরা সে প্রশ্ন খোলা রাখেন। সূরাটি রানিকে সেখানে ফেলে রাখে না। ২৭:৪৪ আয়াতে তাঁর প্রাসাদে দাঁড়িয়ে রানি বলেন: আমি সুলাইমানের সঙ্গে জগতসমূহের রব আল্লাহর কাছে আত্মসমর্পণ করলাম। আমাদের আয়াতে মুসলিমীনের যে অর্থই নেওয়া হোক, কাহিনিতে তাঁর নিজের শেষ কথায় এ আত্মসমর্পণ সুলাইমান (আঃ)-এর সঙ্গে মিলে করা, আর তার গন্তব্য জগতসমূহের রব আল্লাহ।"
          },
          {
            "en": "That is where the five words leave a reader. Every call to Allah that reaches us asks for the same pair of things the letter asked: do not hold yourself above it, and come. The coming may be a prayer we have been putting off, a wrong we need to admit, or a duty we have kept at arm's length. The verse does not ask us to be impressive. It asks us to stop rising, and to move towards Allah, whose name stands at the head of the letter.",
            "bn": "পাঁচটি শব্দ পাঠককে এখানে এনে দাঁড় করায়। আল্লাহর দিকে যে ডাকই আমাদের কাছে আসে, তা চিঠির মতোই দুটো জিনিস চায়: এর ওপরে নিজেকে রেখো না, আর চলে এসো। এ আসা হতে পারে এমন কোনো নামাজ, যা আমরা পিছিয়ে চলেছি। হতে পারে এমন কোনো ভুল, যা স্বীকার করা দরকার। কিংবা এমন কোনো দায়িত্ব, যাকে আমরা দূরে ঠেলে রেখেছি। আয়াতটি আমাদের চমক দেখাতে বলে না। বলে ওপরে ওঠা থামিয়ে আল্লাহর দিকে এগিয়ে যেতে, চিঠির মাথায় যাঁর নাম।"
          }
        ]
      }
    ]
  },
  "27:32": {
    "sections": [
      {
        "h": {
          "en": "From the Letter to the Room",
          "bn": "চিঠি থেকে সভার দিকে"
        },
        "p": [
          {
            "en": "The letter has been read out. In 27:29 to 27:31 the queen of Sheba called it noble before her court and recited its demand: do not rise above me, and come to me in submission. Now she turns from the letter to the people in the room: ya ayyuha al-mala'u, O chiefs. Al-Qurtubi defines al-mala' as the nobles of a people. At-Tabari has her speaking to the nobles of her people, and the Muyassar's paraphrase opens the same way, O nobles. She turns to them before any answer goes back to Sulayman (AS).",
            "bn": "চিঠি পড়া শেষ। ২৭:২৯ থেকে ২৭:৩১ আয়াতে সাবার রানী দরবারের সামনে চিঠিটাকে সম্মানিত বলেছেন, আর তার দাবিটা পড়ে শুনিয়েছেন: আমার উপর বড় হতে চেয়ো না, অনুগত হয়ে আমার কাছে চলে এসো। এবার তিনি চিঠি থেকে চোখ তুলে তাকান সভায় বসা মানুষগুলোর দিকে: ইয়া আইয়ুহাল মালাউ, ওহে সভাসদগণ। কুরতুবী আল-মালা শব্দের অর্থ বলেন জাতির সম্ভ্রান্ত লোকেরা। তাবারীও বলেন, রানী কথা বলছিলেন তাঁর জাতির অভিজাতদের সঙ্গে। মুয়াসসারের ব্যাখ্যাও একইভাবে শুরু হয়: ওহে অভিজাতরা। সুলাইমান (আঃ)-এর কাছে কোনো জবাব যাওয়ার আগে রানী ফেরেন এদের দিকেই।"
          },
          {
            "en": "Ibn Kathir ties the two moments together. When she had read Sulayman's letter to them, he says, she consulted them about her affair and about what had come down upon her, ma qad nazala biha, and that is why she spoke as she did. The letter had arrived unasked, and now it was hers to answer. Al-Qurtubi also records, from Ibn Abbas and from an unnamed report beside it, how many lesser kings stood under her. Those figures belong with 27:23, where the hoopoe first describes her rule, and they are left there.",
            "bn": "ইবন কাসীর দুটি মুহূর্তকে জুড়ে দেন। তিনি বলেন, সুলাইমানের চিঠি সভাসদদের পড়ে শোনানোর পর রানী নিজের ব্যাপারে আর তাঁর উপর যা এসে পড়েছে সে ব্যাপারে তাদের পরামর্শ চাইলেন। ইবন কাসীরের ভাষায়, মা কাদ নাযালা বিহা, যা তাঁর উপর নেমে এসেছে। এ কারণেই তিনি এ কথা বলেছিলেন। চিঠিটা এসেছিল না চাইতেই, আর এখন তার জবাব দেওয়ার দায় তাঁর। কুরতুবী ইবন আব্বাস (রাঃ) থেকে, আর পাশে নামহীন আরেকটা বর্ণনা থেকে, এটাও উল্লেখ করেন যে কতজন ছোট রাজা তাঁর অধীনে ছিল। সেই সংখ্যাগুলোর জায়গা ২৭:২৩ আয়াতে, যেখানে হুদহুদ প্রথম তাঁর রাজত্বের বিবরণ দেয়। এখানে সেগুলো তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Aftuni, Asking for a Verdict",
          "bn": "আফতূনী: রায় চাওয়ার ভাষা"
        },
        "p": [
          {
            "en": "Her request is a single Arabic word: aftuni, give me your fatwa. Ma'arif al-Qur'an explains that the word comes from fatwa, which means answering some specific issue, and that here it means giving counsel or expressing one's views. At-Tabari makes the same move and names it. He glosses aftuni as ashiru 'alayya, advise me, and then adds a short remark of his own: she made consultation a fatwa, fa-ja'alat al-mashura futya. The Muyassar keeps only the plain sense: advise me in this matter.",
            "bn": "রানীর অনুরোধ আরবিতে একটিমাত্র শব্দ: আফতূনী, আমাকে তোমাদের ফতোয়া দাও। মাআরিফুল কুরআন বলে, শব্দটা এসেছে ফতোয়া থেকে, যার মানে নির্দিষ্ট কোনো প্রশ্নের জবাব দেওয়া। এখানে এর অর্থ পরামর্শ দেওয়া বা নিজের মত জানানো। তাবারীও একই কাজ করেন, আর ব্যাপারটার নামও দিয়ে দেন। আফতূনীর ব্যাখ্যায় তিনি লেখেন আশীরূ আলাইয়া, আমাকে পরামর্শ দাও। তারপর নিজে ছোট একটা মন্তব্য জোড়েন: রানী পরামর্শকে ফতোয়া বানিয়ে নিলেন, ফা-জাআলাতিল মাশূরাতা ফুতইয়া। মুয়াসসার কেবল সোজা অর্থটুকু রাখে: এ বিষয়ে আমাকে পরামর্শ দাও।"
          },
          {
            "en": "Al-Baghawi's gloss carries two verbs. Advise me in what has come up for me, he writes, and answer me in what I consult you about. The second verb keeps the shape of the word the queen chose, since a fatwa is an answer to a question put. Read this way, she is not asking her chiefs to feel included in a general way. She sets a defined case before them, the letter and its demand, and asks them to answer it. She expects from them something she can act on.",
            "bn": "বাগভীর ব্যাখ্যায় দুটি ক্রিয়া আছে। তিনি লেখেন, আমার সামনে যা এসেছে তাতে আমাকে পরামর্শ দাও, আর যে বিষয়ে তোমাদের মত চাইছি তার জবাব দাও। দ্বিতীয় ক্রিয়াটা রানীর বেছে নেওয়া শব্দের আসল চেহারা ধরে রাখে, কারণ ফতোয়া মানেই করা প্রশ্নের জবাব। এভাবে পড়লে বোঝা যায়, সভাসদদের শুধু খুশি রাখতে তিনি তাদের ডাকেননি। তিনি তাদের সামনে রেখেছেন একটা নির্দিষ্ট বিষয়: চিঠি আর তার দাবি। আর চেয়েছেন সেই বিষয়ের জবাব। তিনি তাদের কাছে এমন কিছু আশা করছেন যার উপর ভর করে কাজে নামা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Yield, or What Else?",
          "bn": "মেনে নেব, নাকি অন্য কিছু?"
        },
        "p": [
          {
            "en": "What exactly was she asking? At-Tabari defines her affair, amri, as the affair that had come upon her from the writer of the letter cast before her. As-Sa'di spells the question out in full and puts it in her mouth as a set of options: tell me what we should answer him. Shall we come under his obedience and yield? Or what shall we do? In his telling the first option is the very thing the letter demanded, named without disguise, and the question is left open.",
            "bn": "রানী আসলে কী জানতে চাইছিলেন? তাবারী আমরী, আমার ব্যাপার, কথাটার ব্যাখ্যা দেন এভাবে: তাঁর সামনে ফেলে যাওয়া চিঠির লেখকের পক্ষ থেকে যে ব্যাপারটা তাঁর কাছে এসে পড়েছে। সা'দী প্রশ্নটা পুরো খুলে বলেন, রানীর মুখে কয়েকটা পথ সাজিয়ে দেন: বলো, আমরা তাঁকে কী জবাব দেব? আমরা কি তাঁর আনুগত্যে ঢুকে পড়ব, মেনে নেব? নাকি কী করব? সা'দীর বর্ণনায় প্রথম পথটাই চিঠির দাবি, কোনো আড়াল ছাড়াই বলা। তারপর প্রশ্নটা খোলা রাখা হয়।"
          },
          {
            "en": "As-Sa'di also explains why the scene unfolds this way. It was part of her prudence and her good sense, he says, that she gathered the great men of her state and the men of her kingdom before answering. His paraphrase puts her question in the plural: what shall we answer, shall we yield. The letter had been cast to her alone, as she says in 27:29, but the reply she seeks is framed as a reply her realm will give together. A decision that would bind them all is set before them all.",
            "bn": "দৃশ্যটা কেন এভাবে এগোয়, সা'দী তার কারণও বলেন। তাঁর মতে এটা ছিল রানীর দূরদর্শিতা আর বুদ্ধির পরিচয় যে জবাব দেওয়ার আগে তিনি রাজ্যের বড় বড় কর্তা আর রাজত্বের লোকজনকে এক জায়গায় জড়ো করলেন। সা'দীর ব্যাখ্যায় প্রশ্নটা বহুবচনে: আমরা কী জবাব দেব, আমরা কি মেনে নেব। ২৭:২৯ আয়াতে রানী নিজেই বলেছেন, চিঠি ফেলা হয়েছে তাঁরই কাছে। তবু যে জবাব তিনি খুঁজছেন, সেটাকে দাঁড় করান গোটা রাজ্যের সম্মিলিত জবাব হিসেবে। যে সিদ্ধান্ত সবাইকে বাঁধবে, তা রাখা হলো সবার সামনেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Qati'a, the Hand That Closes",
          "bn": "কাতিআ: যে হাত বিষয় চুকায়"
        },
        "p": [
          {
            "en": "Then comes her standing rule: ma kuntu qati'atan amran hatta tashhadun. The key word is qati'a. At-Tabari explains it as qadiya, deciding: I would not be deciding a matter in this until you are present, so that I may consult you about it. He then cites Ibn Zayd, whose report begins, she called her people to consult them, and who hears the phrase as ordinary speech. In everyday talk, Ibn Zayd says, people say: I would not cut off a matter without you, nor decide a matter. That is why she said qati'atan amran, meaning deciding.",
            "bn": "এরপর আসে রানীর বাঁধা নিয়ম: মা কুনতু কাতিআতান আমরান হাত্তা তাশহাদূন। মূল শব্দ কাতিআ। তাবারী এর ব্যাখ্যা দেন কাদিয়া, অর্থাৎ ফয়সালাকারী: তোমরা উপস্থিত না হওয়া পর্যন্ত আমি এ ব্যাপারে কোনো ফয়সালা করব না, যাতে তোমাদের সঙ্গে পরামর্শ করে নিতে পারি। তারপর তিনি ইবন যায়দের কথা আনেন। ইবন যায়দ শুরু করেন এই বলে যে রানী পরামর্শের জন্য তাঁর লোকদের ডাকলেন। আয়াতের কথাটাকে তিনি দেখেন রোজকার কথার ধরন হিসেবে। মানুষ বলে, তোমাকে বাদ দিয়ে আমি কোনো বিষয় কেটে দিই না, কোনো ফয়সালাও করি না। সেজন্যই রানী বললেন কাতিআতান আমরান, অর্থাৎ ফয়সালাকারী।"
          },
          {
            "en": "Al-Baghawi gives two words for it, qadiya wa fasila, deciding and settling. The Muyassar uses that second verb: I would not settle a matter except in your presence and with your counsel. Ma'arif al-Qur'an renders the clause, I am not the one who decides a matter absolutely unless you are present with me. Every gloss here names the final step, deciding or settling, and none names the thinking that comes before it. What she withholds without her chiefs is the closing of the matter, the point where a choice becomes final and is hard to undo.",
            "bn": "বাগভী এর জন্য দুটি শব্দ দেন: কাদিয়া ওয়া ফাসিলা, ফয়সালা করা আর নিষ্পত্তি করা। মুয়াসসার দ্বিতীয় ক্রিয়াটাই ব্যবহার করে: তোমাদের উপস্থিতি আর পরামর্শ ছাড়া কোনো বিষয়ের নিষ্পত্তি আমি করি না। মাআরিফুল কুরআন বাক্যটার অনুবাদ করে এভাবে: আমি এমন একজন নই যে তোমরা আমার সঙ্গে উপস্থিত না থাকলেও কোনো বিষয়ের চূড়ান্ত সিদ্ধান্ত নিয়ে ফেলি। এখানে প্রতিটি ব্যাখ্যাই শেষ ধাপটার নাম, ফয়সালা বা নিষ্পত্তি। তার আগের ভাবনার কথা কোনোটাতেই নেই। সভাসদদের ছাড়া রানী যা করেন না, তা হলো বিষয়টা চুকিয়ে দেওয়া। সেই মুহূর্ত, যখন সিদ্ধান্ত চূড়ান্ত হয়ে যায় আর ফেরানো কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Present, and Speaking Up",
          "bn": "উপস্থিত, আর মুখে মত"
        },
        "p": [
          {
            "en": "The clause ends on hatta tashhadun. The verb comes from the root of witnessing, and the English translation quoted above keeps that sense: until you witness [for] me. The commentators read it as presence. Al-Baghawi's gloss is a single word, tahdurun, you are present. At-Tabari's paraphrase, quoted above, ties the presence to its purpose: they are to be there so that she may consult them. Nobody in these glosses pictures the chiefs as an audience gathered to hear a ruling announced. They are summoned because the ruling is not yet made.",
            "bn": "বাক্যটা শেষ হয় হাত্তা তাশহাদূন দিয়ে। ক্রিয়াটার মূল সাক্ষ্য দেওয়ার ধাতু। উপরে উদ্ধৃত ইংরেজি অনুবাদেও সেই অর্থটা রয়ে গেছে: যতক্ষণ না তোমরা আমার পক্ষে সাক্ষী হও। তাফসীরকারেরা এটাকে পড়েন উপস্থিতি হিসেবে। বাগভীর ব্যাখ্যা একটিমাত্র শব্দ, তাহদুরূন, তোমরা উপস্থিত হও। তাবারীর যে ব্যাখ্যা আগে এসেছে, তা উপস্থিতিকে তার উদ্দেশ্যের সঙ্গে বেঁধে দেয়: তারা থাকবে, যাতে রানী তাদের সঙ্গে পরামর্শ করতে পারেন। এসব ব্যাখ্যায় কেউই সভাসদদের এমন শ্রোতা হিসেবে দেখেন না, যারা জড়ো হয়েছে ঘোষিত রায় শুনতে। তাদের ডাকা হয়েছে কারণ রায় তখনো হয়নি।"
          },
          {
            "en": "Ibn Kathir goes a step further and joins two verbs: hatta tahdurun wa tushirun, until you are present and give counsel. The English abridgement of his tafsir puts it as, until you come together and offer me your advice. The Muyassar's paraphrase does the same with nouns: in your presence and with your counsel. On this reading she is not asking for silent witnesses lined up to approve a decision already taken. She is asking for presence that speaks. The chiefs are to be in the room, and they are to say what they think.",
            "bn": "ইবন কাসীর আরেক ধাপ এগিয়ে দুটি ক্রিয়া পাশাপাশি বসান: হাত্তা তাহদুরূনা ওয়া তুশীরূন, যতক্ষণ না তোমরা উপস্থিত হও আর পরামর্শ দাও। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এমন: যতক্ষণ না তোমরা একত্র হও আর আমাকে তোমাদের পরামর্শ দাও। মুয়াসসারও একই কাজ করে বিশেষ্য দিয়ে: তোমাদের উপস্থিতিতে আর তোমাদের পরামর্শে। এভাবে পড়লে রানী নীরব সাক্ষী চাইছেন না, যারা সারি বেঁধে দাঁড়িয়ে আগে থেকে নেওয়া সিদ্ধান্তে সায় দেবে। তিনি চাইছেন এমন উপস্থিতি, যা মুখ খোলে। সভাসদরা ঘরে থাকবে, আর মনে যা ভাবছে তা বলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Rule in Every Matter",
          "bn": "সব বিষয়ে রানীর রীতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the verse as an act of good manners. She took up husn al-adab, fine courtesy, with her people, he says, and consulted them in her affair, and she let them know that this was her settled practice in every matter that came up. His word for that practice is muttarid, constant, running on without a break. Then he draws out the argument folded inside her sentence: if she decided nothing without them in ordinary matters, how much more so in this great event, hadhihi al-nazila al-kubra.",
            "bn": "কুরতুবী আয়াতটাকে পড়েন সুন্দর আচরণের দৃষ্টান্ত হিসেবে। তিনি বলেন, রানী তাঁর লোকদের সঙ্গে হুসনুল আদব, অর্থাৎ চমৎকার শিষ্টাচার দেখালেন, নিজের ব্যাপারে তাদের পরামর্শ চাইলেন, আর জানিয়ে দিলেন যে যেকোনো বিষয় সামনে এলে এটাই তাঁর বাঁধা রীতি। এই রীতির জন্য কুরতুবীর শব্দ মুত্তারিদ: সব সময় চলে আসা, কোনো ছেদ ছাড়া। তারপর রানীর বাক্যের ভেতরে লুকানো যুক্তিটা তিনি বের করে আনেন। সাধারণ বিষয়েই যদি তিনি তাদের ছাড়া কিছু চূড়ান্ত না করেন, তবে এই বড় ঘটনায় তো আরও বেশি। কুরতুবীর ভাষায়, হাযিহিন নাযিলাতুল কুবরা।"
          },
          {
            "en": "That turns the clause from a promise into a record. Ma kuntu, I was not one to, looks back over how she had always governed, and al-Qurtubi takes it in exactly that sense. As-Sa'di's gloss points the same way: I am not one to act alone, mustabidda, on a matter without your view and your counsel. Al-Qurtubi's word for the crisis, nazila, comes from the same root as Ibn Kathir's phrase about what had come down upon her. A habit kept on quiet days is what gives her request its weight on this day.",
            "bn": "এতে বাক্যটা আর প্রতিশ্রুতি থাকে না, হয়ে যায় অতীতের একটা হিসাব। মা কুনতু, আমি এমন একজন ছিলাম না, কথাটা পেছন ফিরে দেখায় রানী বরাবর কীভাবে রাজ্য চালিয়েছেন। কুরতুবীও ঠিক এ অর্থেই নেন। সা'দীর ব্যাখ্যাও একই দিকে যায়: তোমাদের মত আর পরামর্শ ছাড়া কোনো বিষয়ে আমি একা সিদ্ধান্ত নিই না। তাঁর শব্দ মুসতাবিদ্দা, যে একা চলে। সংকটের জন্য কুরতুবীর শব্দ নাযিলা। ইবন কাসীর যে বলেছিলেন রানীর উপর কিছু নেমে এসেছে, সেই কথারও মূল একই। শান্ত দিনগুলোয় মেনে চলা অভ্যাসই আজকের দিনে রানীর জিজ্ঞাসাকে ভার দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fine Exchange, All Round",
          "bn": "দুই পক্ষের সুন্দর আলাপ"
        },
        "p": [
          {
            "en": "The next verse gives the chiefs' reply, and al-Qurtubi reads it together with her request as a single scene. In 27:33 they say: we are men of strength and of great might, but the command is yours, so see what you will command. Al-Qurtubi says they answered her with what would gladden her eye, telling her of their strength and their might, and then they surrendered the matter to her judgement. He closes with a verdict on the whole conversation: hadhihi muhawara hasana min al-jami', this is a fine exchange from all of them.",
            "bn": "পরের আয়াতে আছে সভাসদদের জবাব, আর কুরতুবী রানীর প্রশ্ন আর এই জবাবকে একটাই দৃশ্য হিসেবে পড়েন। ২৭:৩৩ আয়াতে তারা বলে: আমরা শক্তির অধিকারী, কঠোর যোদ্ধা, তবে হুকুম আপনারই, কাজেই ভেবে দেখুন কী আদেশ করবেন। কুরতুবী বলেন, তারা রানীকে এমন জবাব দিল যাতে তাঁর চোখ জুড়ায়। নিজেদের শক্তি আর দাপটের কথা জানাল, তারপর বিষয়টা তুলে দিল তাঁর বিবেচনার হাতে। গোটা আলাপ নিয়ে কুরতুবী শেষে একটা রায়ও দেন: হাযিহি মুহাওয়ারাতুন হাসানাতুন মিনাল জামী, এ হলো সবার দিক থেকে সুন্দর এক কথোপকথন।"
          },
          {
            "en": "His praise falls on both sides of the room. She asked without pretending the decision was theirs, and they answered without taking it from her. The word amr, matter or command, runs through the two verses and traces the movement. It is fi amri, in my affair, when she asks, and qati'atan amran, deciding a matter, when she states her rule. Then the chiefs reply wa-l-amru ilayki, the matter is yours, and madha ta'murin, what you will command, a verb from the same root. The matter goes round the council and comes back to her.",
            "bn": "কুরতুবীর প্রশংসা পড়ে ঘরের দুই দিকেই। রানী জিজ্ঞেস করলেন, অথচ ভান করলেন না যে সিদ্ধান্তটা তাদের। সভাসদরা জবাব দিল, অথচ সিদ্ধান্তটা তাঁর হাত থেকে কেড়ে নিল না। দুই আয়াত জুড়ে আমর শব্দটা ঘুরে আসে, যার মানে বিষয় বা হুকুম, আর এই আসা-যাওয়াটা দেখিয়ে দেয়। রানী যখন জিজ্ঞেস করেন, তখন ফী আমরী, আমার ব্যাপারে। নিজের রীতি বলার সময় কাতিআতান আমরান, কোনো বিষয়ের ফয়সালা। তারপর সভাসদদের জবাবে ওয়াল আমরু ইলাইকি, বিষয়টা আপনার হাতে। আর মা-যা তা'মুরীন, আপনি কী হুকুম দেবেন, একই মূলের ক্রিয়া। বিষয়টা সভা ঘুরে আবার রানীর কাছেই ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counsel as a Measure of Resolve",
          "bn": "পরামর্শে মাপা মনোবল"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second point steps back from the scene. This verse, he says, is evidence that consultation is sound. He cites 3:159, where the Prophet ﷺ is told to consult them in the matter, and gives two ways of reading the command: either as drawing help from people's opinions, or as gentle courtesy towards allies. He cites 42:38, where God praises the virtuous with the words, and their affair is consultation among them. And consultation, he adds, is an ancient practice, especially in war. He argues here from verses, and none of the commentaries consulted for this verse attaches a hadith to it.",
            "bn": "কুরতুবীর দ্বিতীয় কথাটা দৃশ্য থেকে একটু সরে দাঁড়িয়ে বলা। তিনি বলেন, এ আয়াত প্রমাণ করে পরামর্শ করা সঠিক কাজ। তিনি ৩:১৫৯ আয়াতের উল্লেখ করেন, যেখানে নবী ﷺ-কে বলা হয়েছে, কাজে-কর্মে তাদের সঙ্গে পরামর্শ করুন। এই আদেশ পড়ার দুটি ধরনও তিনি দেন: হয় মানুষের মতামত থেকে সাহায্য নেওয়া, নয়তো সঙ্গী-সাথিদের প্রতি কোমল সৌজন্য। তিনি ৪২:৩৮ আয়াতেরও উল্লেখ করেন, যেখানে আল্লাহ সৎকর্মশীলদের প্রশংসা করেছেন এই বলে: তাদের কাজ চলে নিজেদের মধ্যে পরামর্শে। আর তিনি যোগ করেন, পরামর্শ বহু পুরোনো রীতি, বিশেষ করে যুদ্ধের বেলায়। এখানে তাঁর দলিল আয়াত। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি।"
          },
          {
            "en": "Then he turns to the queen as his proof that the practice is old, and he describes her plainly: this is Bilqis, a woman of the Jahiliyya who worshipped the sun. He also gives her reasons. She asked, he says, in order to test their resolve to resist their enemy, their firmness in what would keep their affairs standing, and their readiness to carry through in obedience to her. She knew that unless they gave their lives, their wealth and their blood for her, she had no strength to meet her enemy.",
            "bn": "তারপর রীতিটা যে পুরোনো, তার প্রমাণ হিসেবে কুরতুবী রানীর কথা আনেন, আর কোনো রাখঢাক ছাড়াই তাঁর পরিচয় দেন: ইনি বিলকীস, জাহিলিয়াতের এক নারী, যিনি সূর্যের পূজা করতেন। রানীর কারণগুলোও তিনি বলেন। তাঁর মতে রানী জিজ্ঞেস করেছিলেন সভাসদদের পরখ করতে। শত্রুর মোকাবিলায় তাদের সংকল্প কতটা, যে কাজে তাদের ব্যাপার টিকে থাকবে তাতে তারা কতটা অটল, আর তাঁর আনুগত্যে শেষ পর্যন্ত তারা কতটা অবিচল থাকবে। রানী জানতেন, তারা যদি তাঁর জন্য নিজেদের জীবন, সম্পদ আর রক্ত ঢেলে না দেয়, তবে শত্রুর সামনে দাঁড়ানোর শক্তি তাঁর নেই।"
          },
          {
            "en": "Al-Qurtubi goes on. If their purpose and determination were not joined, that would help their enemy against them. If she did not test what they had and learn the measure of their resolve, she would not see their position clearly. Acting alone on her own opinion might put a weakness into their obedience, while consulting them would add to their force and their defence. Do you not see, he asks, what they said in reply: we are men of strength and great might? This is a test of her council, not of Sulayman (AS); the test by gift comes in 27:35.",
            "bn": "কুরতুবী আরও বলেন, তাদের উদ্দেশ্য আর দৃঢ়তা যদি এক না হয়, তবে তা শত্রুকেই সাহায্য করবে। রানী যদি তাদের ভেতরের অবস্থা পরখ না করেন, তাদের সংকল্পের মাপ না জানেন, তবে তাদের ব্যাপারে তাঁর দৃষ্টি পরিষ্কার থাকবে না। একা নিজের মতে সিদ্ধান্ত নিলে তাদের আনুগত্যে দুর্বলতা ঢুকতে পারে। আর তাদের সঙ্গে পরামর্শ করলে তাদের শক্তি আর প্রতিরোধ আরও বাড়বে। কুরতুবী প্রশ্ন রাখেন, দেখছেন না, জবাবে তারা কী বলল: আমরা শক্তির অধিকারী, কঠোর যোদ্ধা? এ পরীক্ষা রানীর নিজের সভার, সুলাইমান (আঃ)-এর নয়। উপহার দিয়ে পরীক্ষার কথা আসে ২৭:৩৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Matter Is Closed",
          "bn": "বিষয় চুকানোর আগে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports the words of a queen to her council, in a kingdom that worshipped the sun, within a story the Qur'an tells. It honours the way she sought counsel, and the commentators praise her for it. It licenses nothing against any person or community today, neither against those who worship as her people then worshipped nor against anyone else. What a reader takes from it is a matter of personal conduct: how a person asks before deciding, and how those who are asked reply.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুরআনের বলা একটি কাহিনির ভেতরে এক রানীর কথা তুলে ধরে, যা তিনি বলেছিলেন সূর্যপূজারি এক রাজ্যে নিজের সভাসদদের। রানী যেভাবে পরামর্শ চেয়েছেন, আয়াত তার মর্যাদা দেয়, আর তাফসীরকারেরা এ জন্য তাঁর প্রশংসা করেন। কিন্তু আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যারা আজ সেভাবে উপাসনা করে যেভাবে তখন তাঁর জাতি করত, তাদের বিরুদ্ধেও না, অন্য কারও বিরুদ্ধেও না। পাঠক এখান থেকে নেবেন ব্যক্তিগত আচরণের শিক্ষা: সিদ্ধান্তের আগে মানুষ কীভাবে জিজ্ঞেস করে, আর যাদের জিজ্ঞেস করা হয় তারা কীভাবে জবাব দেয়।"
          },
          {
            "en": "The verse leaves the reader a few quiet questions. Do I bring people in before a matter is closed, or only afterwards, to approve it? Do I ask in ordinary weeks, so that my asking means something when a hard week comes? When I ask, do I set out the option I fear as plainly as the ones I like? And when I am the person asked, do I answer honestly and then leave the decision with whoever must carry it? She did not close the matter alone, and her chiefs did not take it from her.",
            "bn": "আয়াতটা পাঠকের জন্য কয়েকটা শান্ত প্রশ্ন রেখে যায়। বিষয়টা চুকে যাওয়ার আগেই কি আমি মানুষকে ডাকি, নাকি পরে, শুধু সায় নেওয়ার জন্য? সাধারণ সপ্তাহগুলোতেও কি জিজ্ঞেস করি, যাতে কঠিন সপ্তাহ এলে আমার জিজ্ঞাসার একটা দাম থাকে? জিজ্ঞেস করার সময় যে পথটাকে ভয় পাই, সেটাও কি পছন্দের পথগুলোর মতো সোজাসুজি সামনে রাখি? আর আমাকে যখন জিজ্ঞেস করা হয়, আমি কি সৎভাবে জবাব দিয়ে সিদ্ধান্তটা তার হাতেই ছেড়ে দিই, যাকে এর ভার বইতে হবে? রানী একা বিষয়টা চুকিয়ে দেননি, আর সভাসদরাও তা তাঁর হাত থেকে কেড়ে নেয়নি।"
          }
        ]
      }
    ]
  },
  "27:34": {
    "sections": [
      {
        "h": {
          "en": "A Queen Answers Her Chiefs",
          "bn": "সভাসদদের জবাবে রানী"
        },
        "p": [
          {
            "en": "In 27:33 the chiefs of Sheba answer their queen bluntly: we are men of strength and great might, but the command is yours, so see what you will command. They are offering her war. At-Tabari reads her reply in 27:34 against exactly that offer. She spoke, he says, to the leading men of her people after they had presented themselves to fight Sulayman if she gave the word. Al-Baghawi frames her words the same way, as an answer to their readiness for battle. She does not take what they offer.",
            "bn": "২৭:৩৩ আয়াতে সাবার সভাসদরা রানীকে সাফ জানিয়ে দেয়: আমরা শক্তিশালী, কঠোর যোদ্ধা, তবে সিদ্ধান্ত আপনারই, ভেবে দেখুন কী হুকুম দেবেন। আসলে তারা যুদ্ধের প্রস্তাব দিচ্ছে। তাবারী ২৭:৩৪-এ রানীর জবাবটা পড়েন ঠিক এই প্রস্তাবের জবাব হিসেবেই। তিনি বলেন, রানী এ কথা বলেছিল তার জাতির প্রধানদের, যখন তারা নিজেরাই এগিয়ে এসে জানিয়েছিল, সে হুকুম দিলেই তারা সুলাইমানের বিরুদ্ধে লড়বে। বাগভীও তার কথাকে একইভাবে দেখেন, লড়াইয়ের জন্য তাদের ওই প্রস্তুতির জবাব হিসেবে। তারা যা দিতে চাইছে, রানী তা নেয় না।"
          },
          {
            "en": "Al-Qurtubi notices what her chiefs have just done. For all the strength and ferocity they displayed, they handed the decision back to her, and she alone will weigh it. In her speech al-Qurtubi hears three things at once: fear for her people, caution, and a reckoning with how grave Sulayman's affair truly is. She is not posturing. She is a ruler measuring a threat she may not be able to meet, and refusing to let her soldiers' confidence make the choice for her. Al-Qurtubi's point is that her words are weighed, not panicked; she respects the gravity of the matter enough to slow down and think.",
            "bn": "কুরতুবী খেয়াল করেন, সভাসদরা এইমাত্র কী করল। এত শক্তি আর দাপট দেখিয়েও তারা সিদ্ধান্তটা রানীর হাতেই ফিরিয়ে দিল, এখন ওজন করবে সে একা। তার কথায় কুরতুবী একসঙ্গে তিনটি জিনিস শোনেন: জাতির জন্য ভয়, সতর্কতা, আর সুলাইমানের ব্যাপারটা আসলে কত গুরুতর তার হিসাব। সে লোক দেখানো কিছু করছে না। সে এমন এক শাসক, যে এমন এক বিপদ মাপছে যা হয়তো তার সামলানোর সাধ্যের বাইরে, আর সেনাদের আত্মবিশ্বাসকে সে নিজের হয়ে সিদ্ধান্ত নিতে দিচ্ছে না। কুরতুবীর কথা হলো, তার কথাগুলো মেপে বলা, আতঙ্কে বলা নয়। ব্যাপারটার গুরুত্ব সে এতটাই বোঝে যে থেমে ভেবে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Kings Enter a City",
          "bn": "রাজারা জনপদে ঢুকলে"
        },
        "p": [
          {
            "en": "Her sentence opens with a law of conquest. Kings, when they enter a city, ruin it. At-Tabari glosses the entering as coming anwatan wa-ghalaba, by force and by overpowering, and the ruin as plain wreckage: afsaduha means kharrabuha, they lay the place waste. He cites Ibn Abbas for the same reading, that to enter a town by force is to destroy it. Al-Baghawi and the Muyassar both keep that word anwa in view, so the picture is not a king arriving in peace but an army breaking in.",
            "bn": "রানীর কথার শুরুতেই আছে বিজয়ের এক নিয়ম: রাজারা যখন কোনো জনপদে ঢোকে, সেটাকে ধ্বংস করে ছাড়ে। তাবারী এই ঢোকার ব্যাখ্যা দেন আনওয়াতান ওয়া গালাবা বলে, অর্থাৎ জোর খাটিয়ে, দখল করে ঢোকা। আর ধ্বংস মানে সোজা বিনাশ: আফসাদূহা মানে খাররাবূহা, তারা জায়গাটাকে বিরান করে দেয়। একই অর্থে তিনি ইবন আব্বাসের বরাত দেন: জোর করে কোনো জনপদে ঢোকা মানেই তাকে ধ্বংস করা। বাগভী আর মুয়াসসার দুজনেই আনওয়া শব্দটাকে চোখের সামনে রাখেন। তাই ছবিটা শান্তিতে আসা কোনো রাজার নয়, দরজা ভেঙে ঢুকে পড়া এক বাহিনীর।"
          },
          {
            "en": "The Muyassar reads a purpose into the pattern. This, it says, is the settled, unbroken habit of kings, done so that people will fear them. As-Sadi fills in what the ruin looks like on the ground: killing, taking captives, plundering wealth, and tearing down homes. None of this is rhetoric from a frightened woman. It is an accurate forecast of what a victorious army did to a conquered city in her world, set out so her council can see the price of the fight they are urging. She is not describing a distant horror but the ordinary arithmetic of conquest her advisers know as well as she does.",
            "bn": "মুয়াসসার এই ধারার পেছনের উদ্দেশ্যও ধরিয়ে দেয়: এটা রাজাদের বাঁধা, চিরাচরিত অভ্যাস, যাতে মানুষ তাদের ভয় পায়। সা'দী খুলে বলেন, মাটিতে এই ধ্বংস দেখতে কেমন: হত্যা, বন্দি করা, সম্পদ লুট, আর ঘরবাড়ি গুঁড়িয়ে দেওয়া। এর কোনোটাই ভয় পাওয়া কোনো নারীর বাড়িয়ে বলা কথা নয়। তার যুগে বিজয়ী বাহিনী পরাজিত জনপদের সঙ্গে যা করত, এ তারই নিখুঁত পূর্বাভাস। সে এটা খুলে বলছে যাতে তার সভা দেখতে পায়, যে লড়াইয়ের জন্য তারা চাপ দিচ্ছে তার দাম কত। সে দূরের কোনো বিভীষিকার ছবি আঁকছে না। এ বিজয়ের সেই চেনা হিসাব, যা তার উপদেষ্টারা তার মতোই ভালো জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Honoured Brought Low",
          "bn": "সম্মানিতরা হয় অপমানিত"
        },
        "p": [
          {
            "en": "The second half of the verse names the human cost: and they render the honoured of its people humbled. At-Tabari explains this as enslaving the free, taking free people and making them slaves. Ibn Kathir is sharper still: the conquerors single out the rulers and soldiers who held the town and humiliate them utterly, whether by killing them or by dragging them off as captives. The dignity that had stood highest is the dignity deliberately broken. The target is chosen with care: not the common people first, but the chiefs, the officers, the men whose standing could rally a resistance. Break them, and the rest fall quiet.",
            "bn": "আয়াতের দ্বিতীয় অংশ মানুষের দামটা বলে দেয়: আর তারা সেখানকার সম্মানিতদের অপমানিত করে ছাড়ে। তাবারীর ব্যাখ্যায় এর মানে স্বাধীন মানুষকে দাস বানানো, মুক্ত মানুষদের ধরে গোলাম করা। ইবন কাসীর আরও কড়া করে বলেন: বিজয়ীরা বেছে বেছে ধরে সেই শাসক আর যোদ্ধাদের, যারা জনপদটা ধরে রেখেছিল। তারপর তাদের চরম অপমান করে, হয় মেরে ফেলে, নয়তো বন্দি করে টেনে নিয়ে যায়। যে মর্যাদা ছিল সবার উপরে, ইচ্ছা করেই সেটাকে ভাঙা হয়। নিশানাটা বাছা হয় ভেবেচিন্তে। আগে সাধারণ মানুষ নয়, আগে প্রধানেরা, কর্মকর্তারা, যাদের মর্যাদা দেখে মানুষ প্রতিরোধে জড়ো হতে পারত। তাদের ভেঙে দিলে বাকিরা এমনিতেই চুপ হয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi add the motive behind the cruelty. The nobles and the great men are humbled, they say, so that the affair will fall into order for the conquerors, and none are left with the standing to resist them. As-Sadi puts the same point another way: the chiefs and lords, the honoured of a people, are made the lowest among them. Bilqis is telling her council that a lost war does not only cost lives; it unmakes the whole rank of a society. Those who might have led a recovery are silenced first, so that defeat becomes not a single lost battle but the collapse of a people's standing.",
            "bn": "এই নিষ্ঠুরতার পেছনের উদ্দেশ্যটা কুরতুবী আর বাগভী যোগ করেন। তাঁরা বলেন, সম্ভ্রান্ত আর বড় মানুষদের অপমান করা হয়, যাতে বিজয়ীদের জন্য সব কিছু গুছিয়ে আসে, আর বাধা দেওয়ার মতো মর্যাদা কারও হাতে না থাকে। সা'দী একই কথা অন্যভাবে বলেন: জাতির নেতা আর সর্দারেরা, যারা ছিল সম্মানিত, তাদেরই বানানো হয় সবচেয়ে নিচু। বিলকীস তার সভাকে বলছে, হেরে যাওয়া যুদ্ধ কেবল প্রাণ কাড়ে না, গোটা সমাজের মান-মর্যাদার কাঠামোটাই ভেঙে দেয়। যারা ঘুরে দাঁড়ানোর নেতৃত্ব দিতে পারত, তাদেরই সবার আগে চুপ করিয়ে দেওয়া হয়। ফলে পরাজয় আর একটা হেরে যাওয়া লড়াই থাকে না, হয়ে দাঁড়ায় গোটা জাতির মর্যাদার ধস।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Says Thus",
          "bn": "শেষ কথা কার মুখে"
        },
        "p": [
          {
            "en": "The verse closes with wa-kadhalika yafalun, and thus do they do, and the commentators split over whose voice that is. On the first reading it is still Bilqis speaking, rounding off her own point. Al-Qurtubi reports this view and names Ibn Shajara for it: the whole sentence is hers, and its sense is that Sulayman too will do this if he enters our land. On this reading the closing words are her warning driven home, not a new speaker at all. Ibn Shajara fixes the stop after the closing words, so the warning and its echo both belong to the queen, pressing her chiefs to weigh the danger.",
            "bn": "আয়াত শেষ হয় ওয়া কাযালিকা ইয়াফআলূন দিয়ে, আর এরাও তাই করে। এ কথা কার মুখের, তা নিয়ে তাফসীরকারেরা দুই ভাগ। প্রথম পাঠে এটা তখনো বিলকীসেরই কথা, নিজের বক্তব্যটা সে গুছিয়ে শেষ করছে। কুরতুবী এই মত উল্লেখ করেন এবং এর জন্য ইবন শাজারার নাম নেন: গোটা বাক্যটাই রানীর, আর এর মানে, সুলাইমানও আমাদের দেশে ঢুকলে তাই করবে। এই পাঠে শেষ কথাগুলো নতুন কোনো বক্তার নয়, রানীর সতর্কবাণীরই জোরালো সমাপ্তি। ইবন শাজারা থামার জায়গা রাখেন একেবারে শেষ কথাগুলোর পরে। ফলে সতর্কবাণী আর তার প্রতিধ্বনি দুটোই রানীর, আর তা দিয়ে সে সভাসদদের বিপদটা ভেবে দেখতে চাপ দেয়।"
          },
          {
            "en": "On the second reading her report ends a beat earlier, at the honoured people humbled, and the closing words are God's own confirmation of what she said. At-Tabari takes this line: the account from the woman of Sheba stops there, and then God says, and thus do they do, meaning kings do just as she described. Al-Baghawi says simply that God confirmed her words. Ibn Kathir records from Ibn Abbas that Bilqis said her part, and then the Lord said, and thus do they do.",
            "bn": "দ্বিতীয় পাঠে তার বর্ণনা শেষ হয় একটু আগেই, সম্মানিত মানুষদের অপমানিত করার কথায়, আর শেষ কথাগুলো তখন আল্লাহর নিজের সত্যায়ন, রানী যা বলেছে তারই সমর্থন। তাবারী এই পথ ধরেন, সাবার নারীর বর্ণনা সেখানেই থামে, তারপর আল্লাহ বলেন, আর এরাও তাই করে, অর্থাৎ রাজারা ঠিক তেমনটাই করে যেমন সে বলেছে। বাগভী সহজ করে বলেন, আল্লাহ তার কথাকে সত্য বলে মেনে নিয়েছেন। ইবন কাসীর ইবন আব্বাস থেকে আনেন যে বিলকীস তার অংশটুকু বলল, তারপর রব বললেন, আর এরাও তাই করে।"
          },
          {
            "en": "Al-Qurtubi strengthens the second reading with a point about the pause. Ibn al-Anbari holds that the honoured made humbled is a complete stop, after which God speaks to confirm her. He likens it to Surah al-Araf, where Pharaoh's chiefs finish accusing Musa and then a new speaker, Pharaoh himself, asks what they command in 7:110. Ibn Abbas, also in al-Qurtubi, reads the divine words as teaching the Prophet ﷺ and his community this truth about kings. This article names these readings and settles between them nowhere; each rests on careful attention to the text.",
            "bn": "থামার জায়গা নিয়ে একটি কথা টেনে কুরতুবী দ্বিতীয় পাঠটিকে আরও মজবুত করেন। ইবন আনবারী মনে করেন, সম্মানিতদের অপমানিত করার কথায় এসে বাক্য পুরোপুরি থামে, এরপর আল্লাহ কথা বলেন রানীর কথাকে সত্যায়ন করতে। তিনি এর সঙ্গে মিল দেখান সূরা আরাফের: সেখানে ফেরাউনের সভাসদরা মূসার বিরুদ্ধে অভিযোগ শেষ করে, তারপর নতুন বক্তা, খোদ ফেরাউন, ৭:১১০ আয়াতে জিজ্ঞেস করে, তারা কী পরামর্শ দেয়। কুরতুবীতে ইবন আব্বাসের মতও আছে: এই ঐশী কথা নবী ﷺ ও তাঁর উম্মতকে রাজাদের সম্পর্কে এই সত্যটা শেখায়। এই লেখা মতগুলো তুলে ধরে, কোথাও কোনো পক্ষ নেয় না। প্রতিটি পাঠই দাঁড়িয়ে আছে আয়াতের প্রতি যত্নশীল মনোযোগের ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Test Before the Sword",
          "bn": "তরবারির আগে যাচাই"
        },
        "p": [
          {
            "en": "Why does she refuse the war her generals offer? As-Sadi reads the whole speech as persuasion: she is talking her council down from their opinion and laying bare the evil end of fighting. The Muyassar agrees, calling her words a warning against meeting Sulayman with open hostility. She is not frozen by fear. She has looked at what a war would do to Sheba, found the plan unsound, and said so to the very men who proposed it, which takes a steadier nerve than ordering the attack would have.",
            "bn": "সেনাপতিরা যে যুদ্ধের প্রস্তাব দিল, রানী কেন তা ফিরিয়ে দেয়? সা'দীর চোখে গোটা বক্তব্যটাই বোঝানোর চেষ্টা: সে সভাকে তাদের মত থেকে সরিয়ে আনছে, আর যুদ্ধের খারাপ পরিণতিটা খুলে দেখাচ্ছে। মুয়াসসারও একমত। তার কথায়, রানীর বক্তব্য সুলাইমানের সঙ্গে খোলা শত্রুতায় নামার বিরুদ্ধে সতর্কবাণী। রানী ভয়ে জমে যায়নি। যুদ্ধ সাবার কী দশা করবে, সে তা দেখে নিয়েছে, পরিকল্পনাটা অসার বুঝেছে, আর যারা প্রস্তাবটা দিয়েছিল তাদের মুখের ওপরই তা বলে দিয়েছে। এর জন্য আক্রমণের হুকুম দেওয়ার চেয়ে ঢের বেশি স্থির মাথা লাগে।"
          },
          {
            "en": "And she has a plan in place of war. As-Sadi reports her reasoning: she will not submit to this man before she has tested him, sending someone to uncover his situation and weigh it, so that she and her people act with clear sight rather than in the dark. In 27:35 she announces the test itself, that she will send to them and watch what her messengers bring back. The decision to verify before committing is the hinge the whole story turns on. As-Sadi's word for her aim is clarity, basira, acting on insight rather than on guesswork or on the heat of the moment.",
            "bn": "আর যুদ্ধের বদলে তার হাতে একটা পরিকল্পনা আছে। সা'দী তার যুক্তিটা তুলে ধরেন: এই লোককে যাচাই না করে সে তার কাছে নতি স্বীকার করবে না। কাউকে পাঠিয়ে তার অবস্থা জেনে নেবে, তারপর তা ভেবে দেখবে, যাতে সে আর তার জাতি অন্ধকারে হাতড়ে নয়, চোখ খোলা রেখে পদক্ষেপ নিতে পারে। ২৭:৩৫ আয়াতে সে যাচাইয়ের ঘোষণাটাই দেয়: সে তাদের কাছে পাঠাবে, আর দেখবে তার দূতেরা কী নিয়ে ফেরে। ঝাঁপিয়ে পড়ার আগে যাচাই করে নেওয়ার এই সিদ্ধান্তেই গোটা কাহিনির মোড় ঘোরে। সা'দীর ভাষায় তার লক্ষ্য হলো বাসীরা, অর্থাৎ স্পষ্ট দৃষ্টি: অনুমান বা মুহূর্তের উত্তেজনায় নয়, বুঝে-শুনে কাজ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Trust in Being Asked",
          "bn": "পরামর্শ চাওয়ার আমানত"
        },
        "p": [
          {
            "en": "Her restraint grows out of a habit the surah has already shown: she consults. In 27:32 she tells her chiefs she decides no matter until they are present with her, and Maarif al-Quran notes that she reassured them this way before asking their counsel, which won their loyalty. Qatadah, whom Maarif relays from al-Qurtubi, put her council at 313 men, each standing for 10,000 others. Consultation, Maarif adds, is a Sunnah; even the Prophet ﷺ, who received revelation, was told in 3:159 to consult his companions.",
            "bn": "তার এই সংযম এসেছে এমন এক অভ্যাস থেকে, যা সূরা আগেই দেখিয়েছে: সে পরামর্শ করে। ২৭:৩২ আয়াতে সে সভাসদদের বলে, তারা উপস্থিত না থাকলে সে কোনো বিষয়ে সিদ্ধান্ত নেয় না। মাআরিফুল কুরআন বলে, পরামর্শ চাওয়ার আগে এভাবে আশ্বস্ত করেই সে তাদের আনুগত্য আদায় করে নিয়েছিল। মাআরিফ কুরতুবীর বরাতে কাতাদার কথা আনে: তার সভায় ছিল ৩১৩ জন, প্রত্যেকে আরও ১০,০০০ জনের প্রতিনিধি। মাআরিফ আরও বলে, পরামর্শ করা সুন্নত। এমনকি নবী ﷺ, যাঁর কাছে ওহি আসত, তাঁকেও ৩:১৫৯ আয়াতে সাহাবিদের সঙ্গে পরামর্শ করতে বলা হয়েছে।"
          },
          {
            "en": "The Prophet ﷺ gave that duty of counsel its weight in a hadith recorded by at-Tirmidhi, no. 2822, from Abu Hurayrah: whoever is consulted is a trustee. At-Tirmidhi graded the report hasan. The saying cuts in both directions. The adviser carries a trust and owes an honest view, while the leader who asks, as this queen does, treats her people as worth consulting rather than as tools to command. Bilqis asks, she listens, and only then does she decide, and the Quran lets her wisdom stand. The hadith lifts asking for counsel above mere courtesy into a bond of trust between a leader and the people.",
            "bn": "পরামর্শের এই দায়িত্বকে নবী ﷺ কতটা ভারী করেছেন, তা দেখা যায় তিরমিযীর (নং ২৮২২) এক হাদিসে, আবু হুরায়রা থেকে: যার কাছে পরামর্শ চাওয়া হয়, সে আমানতদার। তিরমিযী বর্ণনাটিকে হাসান বলেছেন। কথাটা দুই দিকেই খাটে। পরামর্শদাতার কাঁধে আমানত, তাকে সৎ মত দিতেই হবে। আর যে নেতা জিজ্ঞেস করে, যেমন এই রানী করছে, সে নিজের মানুষদের হুকুম তামিলের হাতিয়ার নয়, পরামর্শের যোগ্য বলে মানে। বিলকীস জিজ্ঞেস করে, শোনে, তারপরই সিদ্ধান্ত নেয়, আর কুরআন তার এই প্রজ্ঞাকে খারিজ করে না। হাদিসটি পরামর্শ চাওয়াকে নিছক ভদ্রতার ঊর্ধ্বে তুলে নেতা আর মানুষের মধ্যে আস্থার বন্ধন বানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Prudence as an Open Door",
          "bn": "বিচক্ষণতা যে দরজা খোলে"
        },
        "p": [
          {
            "en": "The Quran does not hide its admiration for her. Qatadah, as Ibn Kathir relays, said: may God have mercy on her and be pleased with her, how wise she was as a Muslim, and how wise she had been before that as an idolater. Her caution is honoured, not excused. It was never cowardice. It was a refusal to let wounded pride, or the eagerness of her soldiers, make a decision that would fall on the heads of her whole people. That the praise falls on a ruler still outside the faith makes it sharper, not softer; the text honours her judgement on its own terms.",
            "bn": "কুরআন রানীর প্রতি নিজের মুগ্ধতা লুকায় না। ইবন কাসীরের বরাতে কাতাদা বলেছেন: আল্লাহ তার উপর রহম করুন, তার উপর সন্তুষ্ট হোন। মুসলিম হয়ে সে কতই না বিচক্ষণ ছিল, আর তার আগে মূর্তিপূজারি থাকা অবস্থাতেও কত বিচক্ষণ ছিল! তার সতর্কতা এখানে সম্মানের জিনিস, ক্ষমা করে দেওয়ার মতো দুর্বলতা নয়। এটা কখনোই কাপুরুষতা ছিল না। এটা ছিল এক দৃঢ় সিদ্ধান্ত: আহত অহংকার বা সেনাদের উৎসাহকে সে এমন সিদ্ধান্ত নিতে দেবে না, যার ভার গিয়ে পড়বে তার গোটা জাতির মাথায়। প্রশংসাটা এমন এক শাসকের, যে তখনো ঈমানের বাইরে। এতে কথাটা নরম হয় না, বরং আরও ধারালো হয়। আয়াত তার বিচারবুদ্ধিকে তার নিজের জায়গা থেকেই সম্মান জানায়।"
          },
          {
            "en": "And here the lesson opens outward. The very restraint that spared Sheba a war became the road she travelled toward the truth. Because she chose to verify rather than to fight, she kept open the path that would, later in the surah, bring her to faith instead of to ruin. A rash war would have closed that door along with the city gates. Prudence held it open. Her wisdom was not merely good politics; under God's arrangement it was the first step of her guidance.",
            "bn": "আর এখানেই শিক্ষাটা বাইরের দিকে খুলে যায়। যে সংযম সাবাকে যুদ্ধ থেকে বাঁচাল, সেটিই হয়ে উঠল সত্যের দিকে তার হাঁটার পথ। লড়াই না বেছে যাচাই বেছে নেওয়ায় সে সেই পথটা খোলা রাখল, যা সূরার পরের দিকে তাকে ধ্বংসের বদলে ঈমানের কাছে নিয়ে আসবে। হঠকারী যুদ্ধ শহরের ফটকের সঙ্গে সেই দরজাটাও বন্ধ করে দিত। বিচক্ষণতা তা খোলা রাখল। তার প্রজ্ঞা নিছক ভালো রাজনীতি ছিল না, আল্লাহর ব্যবস্থাপনায় তা ছিল তার হেদায়েতের প্রথম ধাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "What Her Caution Asks",
          "bn": "তার সতর্কতা যা চায়"
        },
        "p": [
          {
            "en": "The verse hands the reader a way to weigh a decision. Before answering force with force, count the ruin it brings: the land wrecked, the honoured dragged low, a whole order of life unmade. Bilqis names that cost out loud, in front of the people most eager to pay it, before anyone lifts a weapon. In our own far smaller quarrels the cost is rarely spoken at all; we reach for the response and discover the wreckage only afterward. The verse models saying the price first. Naming the cost aloud is itself an act of leadership, because it forces everyone present to own the choice together.",
            "bn": "আয়াতটি পাঠকের হাতে সিদ্ধান্ত ওজন করার উপায় তুলে দেয়। শক্তির জবাব শক্তি দিয়ে দেওয়ার আগে তার ধ্বংসের হিসাব করুন, বিধ্বস্ত জনপদ, সম্মানিতদের টেনে নামানো, গোটা জীবনব্যবস্থার ভেঙে পড়া। বিলকীস সেই দাম মুখে বলে দেয়, যারা তা দিতে সবচেয়ে উদগ্রীব তাদের সামনেই, কেউ অস্ত্র তোলার আগে। আমাদের নিজেদের ঢের ছোট ঝগড়ায় দামটা প্রায় মুখেই আসে না, আমরা জবাব দিতে ঝাঁপাই, ধ্বংসটা টের পাই পরে। আয়াত শেখায়, দামটা আগে বলে নিতে। দাম মুখে বলে দেওয়া নিজেই নেতৃত্বের কাজ, কারণ এতে উপস্থিত সবাই মিলে সিদ্ধান্তের দায় নিতে বাধ্য হয়।"
          },
          {
            "en": "It also sets counsel and testing before action. She gathered her advisers, then verified her reading of the man before she moved, and only then committed. This is not weakness or endless delay; it is disciplined patience. Seek the counsel you owe the people around you, test what you think you know of a person or a situation, and refuse to let either your pride or the loudest voices in the room make the choice. Her true strength was that she could have fought, and chose first to understand.",
            "bn": "আয়াত কাজের আগে পরামর্শ আর যাচাইকেও জায়গা দেয়। রানী প্রথমে উপদেষ্টাদের ডাকে, তারপর পা বাড়ানোর আগে লোকটা সম্পর্কে নিজের ধারণা যাচাই করে নেয়, আর তারপরই সিদ্ধান্তে নামে। এটা দুর্বলতা বা অনন্ত দেরি নয়, এটা নিয়ম মেনে চলা ধৈর্য। চারপাশের মানুষকে পরামর্শে শরিক করুন, এটা তাদের হক। কোনো মানুষ বা পরিস্থিতি সম্পর্কে যা জানেন বলে ভাবছেন, তা যাচাই করে নিন। আর নিজের অহংকার কিংবা ঘরের সবচেয়ে চড়া গলাগুলোকে আপনার হয়ে সিদ্ধান্ত নিতে দেবেন না। তার আসল শক্তি এখানেই: সে লড়তে পারত, তবু আগে বুঝে নিতে চাইল।"
          }
        ]
      }
    ]
  },
  "27:37": {
    "sections": [
      {
        "h": {
          "en": "Sent Home With the Gift",
          "bn": "উপঢৌকনসহ ফেরত যাত্রা"
        },
        "p": [
          {
            "en": "Irji' ilayhim: go back to them. The verse opens with a single command, and the commentators agree on what travels back with it. Ibn Kathir, al-Qurtubi and al-Baghawi all gloss it the same way, go back to them with their gift, and as-Sa'di has go back with your gift. At-Tabari names the speaker and the hearer: this is the saying of Sulayman (AS) to the woman's messenger. In 27:36 he had turned the present aside with a question, do you supply me with wealth? Now the refusal becomes an instruction.",
            "bn": "ইরজি' ইলাইহিম: তাদের কাছে ফিরে যাও। আয়াত শুরু হয় একটিমাত্র আদেশে। এ আদেশের সঙ্গে কী ফেরত যাচ্ছে, তা নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর, কুরতুবী ও বাগাভী একই ব্যাখ্যা দেন: তাদের উপঢৌকনসহ তাদের কাছে ফিরে যাও। সা'দী বলেন, তোমার উপঢৌকন নিয়ে ফিরে যাও। কে বলছেন আর কাকে বলছেন, তাবারী তা স্পষ্ট করেন: এ হলো রানির দূতের প্রতি সুলাইমান (আঃ)-এর কথা। ২৭:৩৬ আয়াতে তিনি এক প্রশ্নেই উপহারটা সরিয়ে রেখেছিলেন: তোমরা কি আমাকে ধনসম্পদ দিয়ে সাহায্য করতে চাও? এবার সেই প্রত্যাখ্যান হলো নির্দেশ।"
          },
          {
            "en": "Why turn it away? Ibn Kathir's abridged commentary reads the question in 27:36 as a rebuke: are you trying to flatter me with wealth, so that I will leave you alone with your shirk and your kingdom? What Allah had given him of power, wealth and troops, he says, was better than what they held. At-Tabari relays from Wahb ibn Munabbih, through Ibn Ishaq and an unnamed link, a list of what the gift contained. Al-Baghawi, on this same episode, names Wahb together with others from the people of the earlier scriptures, and this article builds nothing on the list.",
            "bn": "উপহারটা ফিরিয়ে দিলেন কেন? ইবন কাসীরের সংক্ষিপ্ত তাফসীর ২৭:৩৬-এর প্রশ্নটিকে ধমক হিসেবে পড়ে। অর্থাৎ, তোমরা কি সম্পদ দিয়ে আমাকে খুশি করতে চাও, যাতে আমি তোমাদের শিরক আর রাজত্ব নিয়ে তোমাদের ছেড়ে দিই? তাঁর ব্যাখ্যায়, আল্লাহ তাঁকে যে ক্ষমতা, সম্পদ ও সৈন্য দিয়েছেন, তা তাদের হাতে যা আছে তার চেয়ে উত্তম। উপহারে কী কী ছিল, তার একটা তালিকা তাবারী বর্ণনা করেন ওয়াহব ইবন মুনাব্বিহ থেকে, ইবন ইসহাক ও এক অনামা বর্ণনাকারীর মাধ্যমে। বাগাভী এই একই ঘটনার আলোচনায় ওয়াহবের নাম নেন পূর্ববর্তী কিতাবের জ্ঞানধারী অন্যদের সঙ্গে এক কাতারে। এ লেখা সেই তালিকার উপর কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Envoy, No Letter",
          "bn": "এক দূত, চিঠি ছাড়াই"
        },
        "p": [
          {
            "en": "The command is singular, irji', go back, though 27:35 spoke of messengers in the plural, al-mursalun. Two commentators explain the shift by naming one man. Al-Qurtubi says Sulayman (AS) spoke to al-Mundhir ibn 'Amr, the amir of the delegation, and al-Baghawi gives the same name and the same role. Neither gives a chain for the name, so it is best held lightly. The grammar is clear without it: the reply goes to the one who will answer for it on his return.",
            "bn": "আদেশটি একবচন, ইরজি', ফিরে যাও। অথচ ২৭:৩৫ আয়াতে দূতদের কথা এসেছিল বহুবচনে, আল-মুরসালূন। দুজন তাফসীরকার এর ব্যাখ্যা দেন একজন মানুষের নাম বলে। কুরতুবী বলেন, সুলাইমান (আঃ) কথা বলেছিলেন প্রতিনিধিদলের প্রধান আল-মুনযির ইবন আমরের সঙ্গে। বাগাভীও একই নাম আর একই পদের কথা বলেন। নামটির পক্ষে দুজনের কেউই কোনো সনদ দেননি, তাই একে হালকাভাবেই ধরা ভালো। নাম ছাড়াও ব্যাকরণ পরিষ্কার: জবাব যায় তার কাছে, ফিরে গিয়ে যাকে জবাবদিহি করতে হবে।"
          },
          {
            "en": "As-Sa'di notices something else: Sulayman sent no second letter. He charged the messenger by word of mouth, as-Sa'di says, because he had seen the man's intelligence and knew he would carry the words back exactly as they were spoken. The message that follows is a heavy one, and it was trusted to a single listener. As-Sa'di then closes the circle. The envoy went back and delivered what Sulayman had said, and his people made ready to travel to Sulayman. The words reached Sheba intact, and they did their work.",
            "bn": "সা'দী আরেকটি জিনিস লক্ষ করেন: সুলাইমান (আঃ) দ্বিতীয় কোনো চিঠি পাঠাননি। সা'দীর ভাষায়, তিনি দূতকে মুখে মুখে বার্তা বুঝিয়ে দিলেন। কারণ লোকটির বুদ্ধি তিনি দেখেছিলেন, আর জানতেন, কথাগুলো যেমন বলা হয়েছে ঠিক তেমনই সে পৌঁছে দেবে। পরের বার্তাটি ভারী, অথচ তা সঁপে দেওয়া হলো একজন শ্রোতার কাছে। সা'দী এরপর ঘটনার বৃত্ত পূর্ণ করেন। দূত ফিরে গিয়ে সুলাইমানের কথা জানিয়ে দিল, আর তার লোকেরা সুলাইমানের কাছে যাওয়ার প্রস্তুতি নিল। কথাগুলো অবিকৃত অবস্থায় সাবায় পৌঁছেছিল, আর নিজের কাজটা করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Pressed Twice",
          "bn": "দুবার কসমের জোর"
        },
        "p": [
          {
            "en": "Fa-la-na'tiyannahum, then we will surely come to them; wa-la-nukhrijannahum, and we will surely drive them out. Both verbs carry the same armour, a lam at the front and a doubled nun at the end. Al-Qurtubi identifies the first as the lam of the oath, and says the nun is bound to it, so the two always arrive together. The Muyassar brings that oath into the open when it paraphrases the verse: go back to them, for by Allah, we will come to them with hosts.",
            "bn": "ফালানা'তিয়ান্নাহুম: তবে অবশ্যই আমরা তাদের কাছে আসব। ওয়ালানুখরিজান্নাহুম: আর অবশ্যই আমরা তাদের বের করে দেব। দুটি ক্রিয়ার গায়েই একই বর্ম, শুরুতে একটি লাম আর শেষে তাশদীদযুক্ত নূন। কুরতুবী প্রথমটিকে চিহ্নিত করেন কসমের লাম হিসেবে। তিনি বলেন, নূন এর সঙ্গে বাঁধা, তাই দুটি সবসময় একসঙ্গে আসে। মুয়াসসার আয়াতের ব্যাখ্যায় কসমটা খোলাখুলি বলে দেয়: তাদের কাছে ফিরে যাও, আল্লাহর কসম, আমরা অবশ্যই বাহিনী নিয়ে তাদের কাছে আসব।"
          },
          {
            "en": "Al-Qurtubi then records a grammarians' dispute over the label. An-Nahhas reports hearing Abu al-Hasan ibn Kaysan say that it is a lam of emphasis, because in his view there are only three lams at all: of emphasis, of command and of the genitive. Al-Qurtubi calls this the position of the most skilled grammarians, who trace a thing back to its root, and says it is open only to someone trained in Arabic. Whether it is called oath or emphasis, either label marks a statement pressed home, not a remark made in passing.",
            "bn": "এরপর কুরতুবী নামকরণ নিয়ে ব্যাকরণবিদদের এক মতভেদ উল্লেখ করেন। নাহহাস বলেন, তিনি আবুল হাসান ইবন কায়সানকে বলতে শুনেছেন, এটি তাকীদ বা জোর দেওয়ার লাম। কারণ তাঁর মতে লাম মোটে তিনটি: তাকীদের লাম, আদেশের লাম আর যেরের লাম। কুরতুবী একে দক্ষ ব্যাকরণবিদদের মত বলেন, যাঁরা প্রতিটি জিনিসকে তার মূলে ফিরিয়ে নেন। তিনি আরও বলেন, আরবিতে পোক্ত না হলে এ কথা ধরা যায় না। কসম বলুন বা তাকীদ, দুই নামই বোঝায় যে কথাটা জোর দিয়ে বলা, হালকা মন্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hosts Beyond Their Strength",
          "bn": "সাধ্যের বাইরের বাহিনী"
        },
        "p": [
          {
            "en": "Bi-junudin la qibala lahum biha: with hosts they have no qibal against. At-Tabari glosses it as no strength against them and no ability to push them back from what they wanted of them, and he cites Abu Salih for the shorter gloss, no strength against them. Ibn Kathir has no strength to fight them, al-Qurtubi no capacity against them. The Muyassar has no strength to resist them or to meet them face to face, and its word for the second, muqabala, keeps the picture of the phrase in view: nothing in Sheba could stand in front of these hosts.",
            "bn": "বিজুনূদিল লা কিবালা লাহুম বিহা: এমন বাহিনী নিয়ে, যার সামনে তাদের কোনো কিবাল নেই। তাবারী ব্যাখ্যা করেন: তাদের বিরুদ্ধে কোনো শক্তি নেই, আর তারা যা চায় তা থেকে তাদের ঠেকিয়ে রাখার সামর্থ্যও নেই। আরও সংক্ষিপ্ত ব্যাখ্যার জন্য তিনি আবূ সালিহকে উদ্ধৃত করেন: তাদের বিরুদ্ধে কোনো শক্তি নেই। ইবন কাসীর বলেন, তাদের সঙ্গে লড়ার শক্তি নেই। কুরতুবী বলেন, এর মোকাবিলায় তাদের কোনো সামর্থ্য নেই। মুয়াসসার বলে, প্রতিরোধ করার বা মুখোমুখি দাঁড়ানোর শক্তি নেই। দ্বিতীয়টির জন্য সে যে শব্দ নেয়, মুকাবালা, তাতে বাক্যাংশের ছবিটা চোখের সামনে থাকে। সাবার কোনো কিছুই এ বাহিনীর সামনে দাঁড়াতে পারত না।"
          },
          {
            "en": "Whose hosts were these? The surah has already shown them. In 27:17 the hosts of Sulayman (AS) were gathered for him from jinn, men and birds, and kept in ordered ranks. Ibn Kathir, on 27:36, counts troops beside power and wealth among what Allah had given him. So the we of the verse is not the bluster of an ordinary king. Sulayman is naming forces the Qur'an has already described as Allah's gift to him.",
            "bn": "বাহিনীটা কার? সূরা আগেই তা দেখিয়েছে। ২৭:১৭ আয়াতে জিন, মানুষ ও পাখি থেকে সুলাইমান (আঃ)-এর বাহিনী তাঁর জন্য একত্র করা হয়েছিল, সারিবদ্ধ শৃঙ্খলায়। ইবন কাসীর ২৭:৩৬-এর আলোচনায় আল্লাহর দেওয়া ক্ষমতা ও সম্পদের পাশে সৈন্যকেও গণনা করেন। তাই আয়াতের এই আমরা কোনো সাধারণ রাজার দম্ভ নয়। সুলাইমান এমন বাহিনীর কথা বলছেন, কুরআন যাকে আগেই আল্লাহর দান বলে পরিচয় দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Sheba, Brought Low",
          "bn": "সাবা থেকে, অপদস্থ হয়ে"
        },
        "p": [
          {
            "en": "Wa-la-nukhrijannahum minha: and we will drive them out from it. From what? Ibn Kathir says from their country, and al-Baghawi from their land and territory, which is Sheba. Al-Qurtubi first says from their land, then adds a second view introduced with it is said: from the town of Sheba. He ties that view to the word qarya in 27:34, where the queen had warned her council that kings who enter a town ruin it. On this reading the minha of Sulayman (AS) points back to the very place she was afraid for.",
            "bn": "ওয়ালানুখরিজান্নাহুম মিনহা: আর আমরা অবশ্যই তাদের সেখান থেকে বের করে দেব। কোথা থেকে? ইবন কাসীর বলেন, তাদের দেশ থেকে। বাগাভী বলেন, তাদের ভূমি ও এলাকা থেকে, আর তা হলো সাবা। কুরতুবী প্রথমে বলেন, তাদের ভূমি থেকে। তারপর 'বলা হয়' বলে আরেকটি মত আনেন: সাবা জনপদ থেকে। এ মতটিকে তিনি যুক্ত করেন ২৭:৩৪ আয়াতের কারইয়া শব্দের সঙ্গে। সেখানে রানি তাঁর সভাসদদের সতর্ক করেছিলেন, রাজারা কোনো জনপদে ঢুকলে তা বরবাদ করে দেয়। এ ব্যাখ্যায় সুলাইমান (আঃ)-এর মিনহা ঠিক সেই জায়গাটির দিকেই ইঙ্গিত করে, যার জন্য রানির ভয় ছিল।"
          },
          {
            "en": "Then two words of loss. Adhillatan, humbled: al-Qurtubi explains it as stripped of their kingdom and their honour. Wa-hum saghirun, while they are brought low: he glosses it as despised and abased, from sighar, which he defines as dhull, abasement. Ibn Kathir has despised and driven back. The first word names what would be taken from them, their standing; the second names the state they would be left in. And adhillatan is the very word the queen herself used in 27:34 for what conquering kings make of a town's honoured people.",
            "bn": "তারপর ক্ষতির দুটি শব্দ। আযিল্লাতান, অপমানিত: কুরতুবীর ব্যাখ্যায়, রাজত্ব আর মর্যাদা দুটোই কেড়ে নেওয়া অবস্থায়। ওয়াহুম সাগিরূন, আর তারা হবে লাঞ্ছিত: তিনি এর অর্থ করেন হেয় ও অপদস্থ। শব্দটি এসেছে সিগার থেকে, আর সিগারের সংজ্ঞা তিনি দেন যুল্ল, অর্থাৎ হীনতা। ইবন কাসীর বলেন, হেয় ও বিতাড়িত। প্রথম শব্দ জানায় তাদের কাছ থেকে কী কেড়ে নেওয়া হবে, অর্থাৎ তাদের মর্যাদা। দ্বিতীয়টি জানায় তারপর তারা কোন অবস্থায় পড়ে থাকবে। আর আযিল্লা ঠিক সেই শব্দ, যা রানি নিজে ২৭:৩৪ আয়াতে বলেছিলেন: বিজয়ী রাজারা জনপদের সম্মানিত লোকদের এ অবস্থাই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Unless They Come in Submission",
          "bn": "যদি না অনুগত হয়ে আসে"
        },
        "p": [
          {
            "en": "The verse states the threat without a condition, yet four of the commentators supply one when they gloss its second half. At-Tabari: we will drive those who sent you out of their land, humbled and brought low, if they do not come to me as Muslims. Al-Baghawi has the same words, if they do not come to me as Muslims, and al-Qurtubi has if they do not submit. The Muyassar spells the condition out most fully: if they do not yield to the religion of Allah alone and leave the worship of anything besides Him.",
            "bn": "আয়াতে হুমকিটা এসেছে কোনো শর্ত ছাড়াই। অথচ এর দ্বিতীয় অংশের ব্যাখ্যায় চারজন তাফসীরকার একটি শর্ত জুড়ে দিয়েছেন। তাবারী বলেন: যারা তোমাদের পাঠিয়েছে, তাদের আমরা অপমানিত ও লাঞ্ছিত করে তাদের দেশ থেকে বের করে দেব, যদি তারা মুসলিম হয়ে আমার কাছে না আসে। বাগাভীর কথাও হুবহু এক: যদি তারা মুসলিম হয়ে আমার কাছে না আসে। কুরতুবী বলেন, যদি তারা ইসলাম গ্রহণ না করে। মুয়াসসার শর্তটা সবচেয়ে বিস্তারিত বলে: যদি তারা এক আল্লাহর দীনের অনুগত না হয় এবং তিনি ছাড়া অন্যদের ইবাদত ত্যাগ না করে।"
          },
          {
            "en": "The condition is not brought in from outside the story. It is the letter's own demand in 27:31, come to me in submission, and it returns in the very next verse, 27:38, where Sulayman (AS) asks for her throne before they come to me in submission. At-Tabari's report from Wahb, through the same chain as before, gives the alternative in so many words: or she will come to me in submission, she and her people. Read this way, the threat and the invitation are a single message, spoken from two sides.",
            "bn": "শর্তটি কাহিনির বাইরে থেকে আনা নয়। ২৭:৩১ আয়াতে চিঠির দাবিই ছিল এটি: অনুগত হয়ে আমার কাছে এসো। ঠিক পরের আয়াত ২৭:৩৮-এ তা আবার ফিরে আসে, যেখানে সুলাইমান (আঃ) রানির সিংহাসন চান তারা অনুগত হয়ে আমার কাছে আসার আগেই। আগের সেই সনদেই ওয়াহব থেকে তাবারীর বর্ণনা বিকল্পটা স্পষ্ট ভাষায় বলে দেয়: নতুবা সে অনুগত হয়ে আমার কাছে আসবে, সে আর তার জাতি। এভাবে পড়লে হুমকি আর দাওয়াত আসলে একটিই বার্তা, দুই দিক থেকে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "The March That Never Came",
          "bn": "যে অভিযান আর হয়নি"
        },
        "p": [
          {
            "en": "What did the words do? Ibn Kathir answers at once. When her messengers came back to her with her gift and with what Sulayman (AS) had said, she and her people listened and obeyed. She set out towards him with her troops, submissive and humbled, honouring Sulayman and intending to follow him in Islam. When Sulayman was sure they were coming, he was glad. As-Sa'di agrees in brief: they made ready to travel to Sulayman, and he knew that they were certain to come.",
            "bn": "কথাগুলোর ফল কী হলো? ইবন কাসীর সঙ্গে সঙ্গে জবাব দেন। দূতেরা যখন উপঢৌকন আর সুলাইমান (আঃ)-এর কথা নিয়ে রানির কাছে ফিরল, তিনি ও তাঁর জাতি শুনলেন এবং মেনে নিলেন। নিজের সৈন্যদল নিয়ে তিনি সুলাইমানের দিকে রওনা হলেন, বিনীত ও নত হয়ে, সুলাইমানকে সম্মান জানিয়ে, ইসলামে তাঁকে অনুসরণ করার নিয়ত নিয়ে। সুলাইমান যখন নিশ্চিত হলেন যে তারা আসছে, তিনি খুশি হলেন। সা'দীও সংক্ষেপে একই কথা বলেন: তারা সুলাইমানের কাছে যাওয়ার প্রস্তুতি নিল, আর তিনি জানতেন, তারা আসবেই।"
          },
          {
            "en": "Al-Baghawi relays from Wahb and others from the people of the earlier scriptures that the queen, hearing the reply, said that by Allah she now knew he was no king. He and al-Qurtubi add how she locked her throne away and how many chiefs rode with her; those details are set aside here. The Qur'an itself records no battle at all. Its next scene, in 27:38, is a throne fetched before the travellers arrive, and the story closes in 27:44 with her own words: I submit with Sulayman to Allah, Lord of the worlds. The hosts were named, and never needed.",
            "bn": "বাগাভী ওয়াহব ও পূর্ববর্তী কিতাবের জ্ঞানধারী আরও কয়েকজন থেকে বর্ণনা করেন যে জবাব শুনে রানি বললেন, আল্লাহর কসম, তিনি এখন বুঝেছেন, ইনি রাজা নন। রানি কীভাবে সিংহাসন তালাবদ্ধ করে রাখলেন আর কতজন সর্দার তাঁর সঙ্গে চলল, সে বিবরণও তিনি ও কুরতুবী যোগ করেন। এখানে সেগুলো বাদ রাখা হলো। কুরআন নিজে কোনো যুদ্ধের কথাই বলে না। ২৭:৩৮ আয়াতে এর পরের দৃশ্য হলো মুসাফিরেরা পৌঁছানোর আগেই সিংহাসন আনিয়ে নেওয়া। আর ২৭:৪৪ আয়াতে কাহিনি শেষ হয় রানির নিজের কথায়: আমি সুলাইমানের সঙ্গে জগতসমূহের রব আল্লাহর কাছে আত্মসমর্পণ করলাম। বাহিনীর নাম নেওয়া হয়েছিল, কাজে লাগানোর দরকার পড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Gift Is a Price",
          "bn": "উপহার যখন দাম"
        },
        "p": [
          {
            "en": "The returned gift raises a question Ma'arif al-Qur'an takes up: may a Muslim accept presents from those who do not believe? It notes that the refusal of Sulayman (AS) might suggest such gifts are not allowed, or not preferable, and then gives what it calls the correct position, citing Ruh al-Ma'ani. If accepting would weaken one's own standing or that of the Muslims, or run against their interest, it is prudent to decline. If the interest lies in accepting, for instance where it may lead the giver to accept Islam or ward off a danger to Islam, it is permitted.",
            "bn": "ফেরত পাঠানো উপহার একটা প্রশ্ন তোলে, মাআরিফুল কুরআন যার আলোচনা করে: যারা ঈমান আনেনি, তাদের উপহার কি একজন মুসলিম নিতে পারে? মাআরিফ বলে, সুলাইমান (আঃ)-এর প্রত্যাখ্যান থেকে মনে হতে পারে এমন উপহার নেওয়া জায়েয নয়, বা অন্তত পছন্দনীয় নয়। তারপর রূহুল মাআনীর বরাতে যে মতকে সে সঠিক বলে, তা জানায়। উপহার নিলে যদি নিজের বা মুসলিমদের অবস্থান দুর্বল হয়, কিংবা তাদের স্বার্থের বিরুদ্ধে যায়, তবে না নেওয়াই বিচক্ষণতা। আর স্বার্থ যদি নেওয়ার পক্ষে থাকে, যেমন এতে দাতা ইসলাম গ্রহণের দিকে আসতে পারে বা ইসলামের উপর আসন্ন কোনো বিপদ টলে যেতে পারে, তবে নেওয়া জায়েয।"
          },
          {
            "en": "Among the reports Ma'arif cites is one at-Tirmidhi records, no. 1577, from 'Iyad ibn Himar: that he gave the Prophet ﷺ a gift or a camel, so the Prophet ﷺ said: have you accepted Islam? He said: no. He said: then I have been prohibited from the zabd of the idolaters. At-Tirmidhi grades it hasan sahih and explains zabd as their gifts. He adds that the Prophet ﷺ is also reported to have accepted such gifts, and that this prohibition may have come later. The narration is general and is not attached to this verse.",
            "bn": "মাআরিফ যেসব বর্ণনা উল্লেখ করে, তার একটি তিরমিযী লিপিবদ্ধ করেছেন, নং ১৫৭৭, ইয়াদ ইবন হিমার (রাঃ) থেকে। তিনি নবী ﷺ-কে একটি উপহার অথবা একটি উটনী দিয়েছিলেন। তখন নবী ﷺ বললেন: তুমি কি ইসলাম গ্রহণ করেছ? তিনি বললেন: না। নবী ﷺ বললেন: তাহলে মুশরিকদের যাবদ থেকে আমাকে নিষেধ করা হয়েছে। তিরমিযী একে হাসান সহীহ বলেছেন এবং যাবদের অর্থ করেছেন তাদের উপহার। তিনি আরও বলেন, নবী ﷺ মুশরিকদের উপহার গ্রহণ করতেন বলেও বর্ণিত আছে, আর এ নিষেধ হয়তো তার পরে এসেছিল। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Ma'arif relays further reports in both directions from 'Umdat al-Qari, which this article does not quote. Its last word on the episode matters more. Bilqis, it says, took the rejection of her presents as a sign of his prophethood, and not because gifts from unbelievers are forbidden. She had sent them on purpose as a bribe, to save herself from his attack. That is why the gift had to go back. It was never a courtesy between neighbours. It was a price offered for leaving the call unanswered, and a prophet's call was not for sale.",
            "bn": "মাআরিফ উমদাতুল কারী থেকে দুই দিকেরই আরও কিছু বর্ণনা আনে, এ লেখায় সেগুলো উদ্ধৃত করা হয়নি। ঘটনাটি নিয়ে তার শেষ কথাটাই বেশি গুরুত্বপূর্ণ। মাআরিফ বলে, বিলকীস উপহার ফেরত আসাকে নবুওয়াতের নিদর্শন হিসেবে নিয়েছিলেন। কারণ এটা নয় যে কাফিরদের উপহার নেওয়া হারাম। বরং তিনি জেনেবুঝে ঘুষ হিসেবেই উপহার পাঠিয়েছিলেন, যাতে সুলাইমানের আক্রমণ থেকে বাঁচা যায়। এ কারণেই উপহারটা ফেরত যাওয়া জরুরি ছিল। এটা প্রতিবেশীর সৌজন্য ছিল না, ছিল দাওয়াতের জবাব না দেওয়ার বিনিময়ে দেওয়া দাম। আর নবীর দাওয়াত বিক্রির জিনিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Charter for Conquest",
          "bn": "দখলদারির কোনো সনদ নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse reports the words of one prophet, Sulayman (AS), to one queen's envoy, in one episode the Qur'an tells and closes. It describes what it describes and licenses nothing today: no war, no invasion, no conquest, and no driving of any people from their land or into humiliation. The people of Sheba in this story stand for no living nation, faith or community. No ruler, movement or person inherits the station of a prophet, and whoever cites this verse to justify expelling or degrading anyone has used a story that ended without a battle to start one.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি একজন নবী সুলাইমান (আঃ)-এর কথা জানায়, এক রানির দূতের উদ্দেশে, এমন এক ঘটনায় যা কুরআন বলেছে এবং শেষ করেছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের দিনে কোনো কিছুর অনুমতি দেয় না। যুদ্ধ, আক্রমণ, দখল, কিংবা কোনো জাতিকে তার দেশ থেকে তাড়ানো বা অপমানিত করা, কোনোটারই নয়। এ কাহিনির সাবাবাসী আজকের কোনো জাতি, ধর্ম বা সম্প্রদায়ের প্রতিনিধি নয়। কোনো শাসক, আন্দোলন বা ব্যক্তি নবীর মর্যাদার উত্তরাধিকারী নয়। কেউ যদি কাউকে উচ্ছেদ বা হেয় করার পক্ষে এ আয়াত টেনে আনে, তবে যে কাহিনি যুদ্ধ ছাড়াই শেষ হয়েছিল, তা দিয়ে সে নিজেই এক যুদ্ধ শুরু করল।"
          },
          {
            "en": "What the verse does hand the reader is quieter. A truth can be offered a price, and the price usually arrives looking like a gift. Sulayman's answer shows the response: send it back without bargaining, and keep the original call standing. It shows a firm word paired with an open door, since four commentators heard an unless inside the threat. And it shows a messenger trusted to carry words exactly as spoken. Each of these is a test that ordinary days set, with no army anywhere in sight.",
            "bn": "পাঠকের হাতে আয়াতটি যা তুলে দেয়, তা অনেক শান্ত জিনিস। সত্যের সামনেও দাম হাজির হতে পারে, আর সে দাম সাধারণত আসে উপহারের চেহারায়। সুলাইমান (আঃ)-এর জবাব দেখায়, এর উত্তর হলো দরকষাকষি ছাড়া উপহারটা ফিরিয়ে দেওয়া, আর আসল দাওয়াতকে যেমন ছিল তেমনই রাখা। আয়াতটি দেখায় দৃঢ় কথার সঙ্গে খোলা দরজা, কেননা চারজন তাফসীরকার হুমকির ভেতরে একটি 'যদি না' শুনেছেন। আর দেখায় এমন এক দূত, যার উপর ভরসা ছিল যে সে কথাগুলো হুবহু পৌঁছে দেবে। এর প্রতিটিই এমন পরীক্ষা, যা সাধারণ দিনগুলোতেই আসে, কোথাও কোনো বাহিনী ছাড়াই।"
          }
        ]
      }
    ]
  },
  "27:39": {
    "sections": [
      {
        "h": {
          "en": "The First Voice to Answer",
          "bn": "প্রথম যে জবাব দিল"
        },
        "p": [
          {
            "en": "Qala 'ifritun mina l-jinn: an 'ifrit of the jinn said. The verse answers a question put in the verse before, when Sulayman (AS) asked his assembly, \"which of you will bring me her throne before they come to me in submission?\" (27:38). The first reply comes from the jinn, and it has three parts: a promise, ana atika bihi, I will bring it to you; a deadline, before you rise from your place; and a description of the speaker himself, strong and trustworthy for the task.",
            "bn": "কালা ইফরীতুম মিনাল জিন্ন: জ্বিনদের এক ইফরীত বলল। প্রশ্নটা এসেছিল ঠিক আগের আয়াতে। সুলাইমান (আঃ) সভাসদদের কাছে জানতে চেয়েছিলেন: \"তারা আমার কাছে আত্মসমর্পণ করে আসার আগে তোমাদের মধ্যে কে তার সিংহাসন আমার নিকট নিয়ে আসবে?\" (২৭:৩৮)। প্রথম জবাবটা এল জ্বিনদের দিক থেকে, আর তাতে তিনটি অংশ। এক, প্রতিশ্রুতি: আনা আতীকা বিহী, আমি তা আপনার কাছে এনে দেব। দুই, সময়সীমা: আপনি নিজের জায়গা থেকে ওঠার আগেই। তিন, প্রস্তাবদাতার নিজের পরিচয়: এ কাজে সে শক্তিমান ও বিশ্বস্ত।"
          },
          {
            "en": "What happened next has its own verse. Sulayman's (AS) reply and the second offer, measured by the return of a glance, belong to 27:40, where the purpose behind bringing the throne is also discussed. This article stays with the speaker of 27:39: what the commentators say an 'ifrit is, how long the sitting he named would have lasted, and what his two claims about himself were understood to cover. On each point the sources keep differing views, and they are kept here as they stand.",
            "bn": "এরপর কী ঘটল, তার জন্য আলাদা আয়াত আছে। সুলাইমান (আঃ)-এর জবাব, আর চোখের পলক ফেরার মাপে দেওয়া দ্বিতীয় প্রস্তাব, দুটোই ২৭:৪০ আয়াতের বিষয়। সিংহাসন আনানোর উদ্দেশ্য নিয়ে আলোচনাও সেখানেই। এই লেখা থাকছে ২৭:৩৯ আয়াতের বক্তাকে ঘিরে। তাফসীরকারদের মতে ইফরীত কে, যে বৈঠকের কথা সে বলল তা কতক্ষণ চলত, আর নিজের সম্পর্কে তার দুটি দাবি কী কী বোঝায়। প্রতিটি প্রশ্নে সূত্রগুলো ভিন্ন ভিন্ন মত রেখেছে। সেগুলো এখানেও যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebellious, Cunning or Coarse",
          "bn": "অবাধ্য, ধূর্ত, না রূঢ়"
        },
        "p": [
          {
            "en": "The early authorities gloss the word 'ifrit in differing ways. At-Tabari gives Mujahid's reading with its chain: a marid of the jinn, a rebellious one. He adds, through Ma'mar, that Qatada and others said the same, and Ibn Kathir also opens with Mujahid's marid. Then, through Ma'mar again, at-Tabari reports that some of Ma'mar's own companions said dahiya, a cunning one. Al-Qurtubi gives that same word, dahiya, to Qatada himself, so the two books do not report Qatada alike.",
            "bn": "ইফরীত শব্দের ব্যাখ্যা আগের যুগের আলেমরা একেকজন একেকভাবে দিয়েছেন। তাবারী সনদসহ মুজাহিদের ব্যাখ্যা আনেন: জ্বিনদের এক মারিদ, মানে অবাধ্য। মা'মারের সূত্রে তিনি যোগ করেন, কাতাদা ও আরও কেউ কেউ একই কথা বলেছেন। ইবন কাসীরও শুরু করেন মুজাহিদের 'মারিদ' দিয়ে। এরপর মা'মারের সূত্রেই তাবারী জানান, মা'মারের কয়েকজন সঙ্গী বলেছেন দাহিয়া, মানে ধূর্ত। কুরতুবী আবার এই দাহিয়া শব্দটাই দিয়েছেন খোদ কাতাদার নামে। ফলে দুই কিতাবে কাতাদার বক্তব্য এক রকম আসেনি।"
          },
          {
            "en": "Al-Baghawi gathers the widest range. In his own words the 'ifrit is al-marid al-qawi, the strong rebel. He then reports Ibn 'Abbas (RA): the 'ifrit is the dahiya; ad-Dahhak: the vile one, al-khabith; ar-Rabi': the coarse one, al-ghaliz; and al-Farra': the strong and severe one. As-Sa'di keeps to force alone, the very strong and very energetic one. The Muyassar folds three words together: a rebellious, strong and severe one of the jinn.",
            "bn": "সবচেয়ে বেশি মত জড়ো করেছেন বাগাভী। তাঁর নিজের ভাষায় ইফরীত হলো আল-মারিদুল কাবী, শক্তিশালী অবাধ্য। এরপর তিনি ইবন আব্বাস (রাঃ)-এর মত আনেন: ইফরীত মানে দাহিয়া। দাহহাক বলেন, সে খাবীস, মানে নিকৃষ্ট। রাবী' বলেন, গালীয, মানে রূঢ়। আর ফাররা বলেন, শক্তিশালী ও কঠোর। সা'দী শুধু শক্তির দিকটাই রাখেন: যে খুব শক্তিশালী, খুব উদ্যমী। মুয়াসসার তিনটি শব্দ একসঙ্গে জুড়ে দেয়: জ্বিনদের একজন অবাধ্য, শক্তিশালী ও কঠোর সদস্য।"
          },
          {
            "en": "The glosses fall into two families. One describes force: strong, severe, energetic, coarse. The other describes disposition: rebellious, cunning, vile. Some hold the two together, as al-Baghawi's strong rebel does. That matters, because this same speaker goes on to call himself trustworthy. The verse records his claim, the commentators describe the kind of creature making it, and the story never puts his offer to the test.",
            "bn": "ব্যাখ্যাগুলো মোটামুটি দুই ভাগে পড়ে। এক ভাগ শক্তির কথা বলে: শক্তিশালী, কঠোর, উদ্যমী, রূঢ়। অন্য ভাগ স্বভাবের কথা বলে: অবাধ্য, ধূর্ত, নিকৃষ্ট। কেউ কেউ দুটোকে একসঙ্গে ধরেছেন, যেমন বাগাভীর 'শক্তিশালী অবাধ্য'। কথাটা জরুরি, কারণ এই একই বক্তা এরপর নিজেকে বিশ্বস্ত বলে দাবি করছে। আয়াত তার দাবিটা লিখে রেখেছে, আর তাফসীরকারেরা বলেছেন সে কেমন প্রকৃতির। কাহিনিতে তার প্রস্তাব কখনো যাচাইয়ের সুযোগই পায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Malice Built Into the Word",
          "bn": "শব্দের ভেতরেই অনিষ্ট"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings in the lexicographers. He cites an-Nahhas: a strong person is called 'ifr, 'ifriya or 'ifrit, among other forms, when malice and cunning go along with the strength. Among the devils, al-Qurtubi says, the 'ifrit is the strong and rebellious kind, and the final ta' of the word is an added letter, not part of the root. People say ta'affara r-rajul of a man who takes on a character given to harming others. After the words it is said, he also records that 'ifrit means a chief.",
            "bn": "কুরতুবী এখানে ভাষাবিদদের কথা টেনে আনেন। নাহহাসের বরাতে তিনি বলেন, শক্তিশালী কারও সঙ্গে যখন অনিষ্ট আর ধূর্ততা থাকে, তখন তাকে বলা হয় ইফর, ইফরিয়া, ইফরীত, এ রকম আরও কিছু রূপে। কুরতুবীর মতে শয়তানদের মধ্যে ইফরীত সে-ই, যে শক্তিশালী ও অবাধ্য। শব্দের শেষের 'তা' বর্ণটি বাড়তি, মূল ধাতুর অংশ নয়। কেউ অন্যকে কষ্ট দেওয়ার স্বভাব রপ্ত করলে আরবরা বলে, তা'আফফারার রাজুল। 'বলা হয়' কথাটি জুড়ে তিনি আরেকটি মতও আনেন: ইফরীত মানে নেতা।"
          },
          {
            "en": "The reading varies too. Al-Qurtubi notes that most read 'ifrit, while Abu Raja' and 'Isa ath-Thaqafi read 'ifriya, a reading also reported from Abu Bakr (RA); through Ibn 'Atiyya he records a group who read 'ifr. He adds a report, introduced only as being in the hadith, in which the word 'ifriya occurs; he names no collection and gives no grading, so it is only mentioned here. He also quotes two lines of verse, one by Dhu r-Rumma: as though it were a star in pursuit of an 'ifriya, swooping through the black of night (our translation).",
            "bn": "পাঠও এক রকম নয়। কুরতুবী জানান, অধিকাংশ কারী পড়েছেন ইফরীত। আবু রাজা ও ঈসা সাকাফী পড়েছেন ইফরিয়া, আর এই পাঠ আবু বকর (রাঃ) থেকেও বর্ণিত। ইবন আতিয়্যার বরাতে তিনি একদল কারীর পাঠ আনেন: ইফর। এরপর শুধু 'হাদীসে আছে' বলে তিনি একটি বর্ণনা আনেন, যাতে ইফরিয়া শব্দটি এসেছে। কোন সংকলনের বা কোন মানের, কিছুই বলেননি, তাই এখানে কেবল উল্লেখটুকু থাকল। অর্থ বোঝাতে তিনি কবিতার দুটি পঙক্তিও আনেন। যুর রুম্মার একটি পঙক্তি এমন: যেন সে এক তারা, এক ইফরিয়ার পিছু ধেয়ে রাতের কালো অন্ধকার চিরে নেমে আসছে (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountain-Sized, Variously Named",
          "bn": "পাহাড়সম দেহ, নানা নাম"
        },
        "p": [
          {
            "en": "The verse gives no size, but some reports do. Ibn Kathir cites Abu Salih: it was as if he were a mountain. Al-Baghawi, in a report he introduces with it is said, has an image of the same kind: he was like a mountain, setting his foot down at the furthest point his eye could reach. Neither description is traced to the Prophet ﷺ in the texts fetched here. Both are what the commentators pass on, and the verse itself supplies neither.",
            "bn": "আয়াত তার আকারের কথা বলে না, কিছু বর্ণনা বলে। ইবন কাসীর আবু সালিহের কথা আনেন: সে ছিল যেন একটা পাহাড়। বাগাভী 'বলা হয়' কথাটি জুড়ে একটি বর্ণনা আনেন, সেখানেও একই রকম ছবি: সে ছিল পাহাড়ের মতো, চোখ যতদূর যায় সেখানে গিয়ে পা ফেলত। এখানে সংগৃহীত লেখাগুলোতে এই দুই বর্ণনার কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায়নি। দুটোই তাফসীরকারদের বয়ে আনা কথা। আয়াত নিজে এর কোনোটিই বলে না।"
          },
          {
            "en": "The reports also give him a name, and they do not agree. Ibn Kathir and at-Tabari have Kawzan, from Shu'ayb al-Jaba'i and Ibn Ishaq among others. Al-Qurtubi has Kawdan from Wahb ibn Munabbih, Da'wan from Shu'ayb, Dhakwan from as-Suhayli and Sakhr from Ibn 'Abbas; al-Baghawi has Kawdha from Wahb. The same narrators carry different names, so the name stays a report, and nothing here rests on it.",
            "bn": "বর্ণনাগুলো তার একটা নামও দেয়, কিন্তু নাম নিয়ে মিল নেই। ইবন কাসীর ও তাবারী আনেন কাওযান, অন্যদের পাশাপাশি শুআইব আল-জাবাঈ ও ইবন ইসহাকের বরাতে। কুরতুবীতে ওয়াহব ইবন মুনাব্বিহ থেকে কাওদান, শুআইব থেকে দা'ওয়ান, সুহাইলী থেকে যাকওয়ান, আর ইবন আব্বাস থেকে সাখর। বাগাভীতে ওয়াহব থেকে কাওযা। একই বর্ণনাকারীর নামে ভিন্ন ভিন্ন নাম আসছে। তাই নামটা বর্ণনা হয়েই থাকে, এখানে কোনো কথা তার উপর দাঁড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Session Held From Morning",
          "bn": "সকাল থেকে বসা বিচারসভা"
        },
        "p": [
          {
            "en": "Before you rise from your place: most of the commentators make the place the session in which Sulayman (AS) judged. At-Tabari explains it as the sitting he held to judge between people, adding that, as is mentioned, he used to sit until midday; he reports Qatada and others to the same effect, and Wahb as saying simply his sitting. Ibn Kathir gives Mujahid's word maq'ad, a seat. Al-Qurtubi, al-Baghawi and the Muyassar likewise make it the sitting in which he judged.",
            "bn": "আপনি নিজের জায়গা থেকে ওঠার আগে: অধিকাংশ তাফসীরকারের মতে এই জায়গা মানে সেই বৈঠক, যেখানে সুলাইমান (আঃ) বিচার করতেন। তাবারী বলেন, এটা মানুষের মাঝে ফয়সালা করার জন্য তাঁর বসার আসর। সঙ্গে যোগ করেন, বর্ণনা অনুযায়ী তিনি দুপুর পর্যন্ত বসতেন। কাতাদা ও আরও কয়েকজনের কাছ থেকেও তিনি একই কথা আনেন, আর ওয়াহবের কাছ থেকে শুধু 'তাঁর বৈঠক'। ইবন কাসীর মুজাহিদের শব্দটি আনেন: মাক'আদ, মানে বসার জায়গা। কুরতুবী, বাগাভী ও মুয়াসসারও একে বিচারের বৈঠকই বলেছেন।"
          },
          {
            "en": "How long such a session lasted is reported in differing ways. Ibn Kathir cites as-Suddi and others: Sulayman (AS) sat for the people, for judgements, rulings and meals, from the start of the day until the sun passed its height. At-Tabari's midday agrees with that. Al-Baghawi, however, reports from Ibn 'Abbas (RA) that every morning he held a sitting in which he judged until the end of the day. Noon and the day's end are not the same measure, and the sources leave the difference standing.",
            "bn": "এমন বৈঠক কতক্ষণ চলত, সে বিষয়ে বর্ণনা ভিন্ন ভিন্ন। ইবন কাসীর সুদ্দী ও অন্যদের কথা আনেন: দিনের শুরু থেকে সূর্য মাথার উপর থেকে হেলে পড়া পর্যন্ত সুলাইমান (আঃ) মানুষের জন্য বসতেন, বিচার, ফয়সালা আর খাবারের জন্য। তাবারীর 'দুপুর পর্যন্ত' এর সঙ্গে মিলে যায়। কিন্তু বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, প্রতিদিন সকালে তাঁর একটি বৈঠক বসত, আর তাতে তিনি দিনের শেষ পর্যন্ত বিচার করতেন। দুপুর আর দিনের শেষ এক মাপ নয়। সূত্রগুলো এই পার্থক্য যেমন আছে তেমনই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Months Against a Morning",
          "bn": "চার মাসের পথ, এক সকালে"
        },
        "p": [
          {
            "en": "As-Sa'di measures the offer against the distance. It appears, he says, that Sulayman (AS) was then in Sham, so that between him and Saba' lay a journey of about four months, two going and two returning. Even so, this 'ifrit binds himself to bring the throne, for all its size, its weight and its distance, before Sulayman rises from the sitting he is in. As-Sa'di adds that long sittings usually take up most of the forenoon, around a third of a day; that is the usual limit, though it may be shorter or longer.",
            "bn": "সা'দী প্রস্তাবটাকে দূরত্বের সঙ্গে মেপে দেখেন। তাঁর ভাষায়, বাহ্যত সুলাইমান (আঃ) তখন শামে ছিলেন। তাহলে তাঁর আর সাবার মাঝে প্রায় ৪ মাসের পথ: যেতে ২ মাস, ফিরতে ২ মাস। তবু এই ইফরীত দায় নিচ্ছে, সিংহাসনটা যত বড়, যত ভারী, যত দূরেই থাকুক, সুলাইমান (আঃ) যে বৈঠকে বসে আছেন সেখান থেকে ওঠার আগেই এনে দেবে। সা'দী যোগ করেন, লম্বা বৈঠক সাধারণত সকালের বেশির ভাগ সময় জুড়ে চলে, মোটামুটি দিনের তিন ভাগের এক ভাগ। সাধারণ নিয়মে এটাই শেষ সীমা, যদিও কখনো কম বা বেশিও হয়।"
          },
          {
            "en": "The reckoning shows the size of the promise: a journey of months, to be covered within a single sitting. As-Sa'di does not say how the 'ifrit would have done it, and the verse does not either; it reports only what he undertook. What was in fact done, and by whom, is the matter of the next verse, and this article leaves the throne's journey there. Here the interest is the scale of the undertaking and the two words he chose to back it.",
            "bn": "হিসাবটা দেখায় প্রতিশ্রুতি কত বড়। কয়েক মাসের পথ, পেরোতে হবে একটিমাত্র বৈঠকের মধ্যে। ইফরীত কীভাবে তা করত, সা'দী বলেননি, আয়াতও বলেনি। আয়াত শুধু জানায় সে কী দায় নিয়েছিল। আসলে কী ঘটেছিল আর কে ঘটিয়েছিল, সেটা পরের আয়াতের বিষয়, তাই সিংহাসনের যাত্রা সেখানেই রইল। এখানে দেখার বিষয় দায়টা কত বড়, আর তা কাঁধে নিতে সে কোন দুটি শব্দ বেছে নিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength to Carry, Trust Within",
          "bn": "বইবার শক্তি, ভেতরের আমানত"
        },
        "p": [
          {
            "en": "Wa inni 'alayhi la-qawiyyun amin: and I am, for it, strong and trustworthy. The commentators divide the two words between two jobs. Ibn Kathir reports Ibn 'Abbas (RA): strong enough to carry it, trustworthy over the jewels it holds. At-Tabari reads amin the same way, over the jewels in it, and puts the meaning in the 'ifrit's own voice: I will not betray anything of it. Al-Baghawi makes 'alayhi refer to the carrying and the trust to the jewels, and al-Qurtubi has trustworthy over what is in it.",
            "bn": "ওয়া ইন্নী আলাইহি লাকাবিয়্যুন আমীন: আর এ কাজে আমি শক্তিমান, বিশ্বস্ত। তাফসীরকারেরা শব্দ দুটিকে দুই কাজে ভাগ করে দেন। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: বয়ে আনার শক্তি তার আছে, আর সিংহাসনের রত্নের ব্যাপারে সে বিশ্বস্ত। তাবারীও আমীন শব্দটি একইভাবে বোঝেন, ভেতরের রত্নের ব্যাপারে বিশ্বস্ত। অর্থটা তিনি ইফরীতের নিজের মুখে বসিয়ে দেন: এর কিছুতেই আমি খিয়ানত করব না। বাগাভীর মতে 'আলাইহি' মানে বয়ে আনার কাজ, আর বিশ্বস্ততা রত্নের ব্যাপারে। কুরতুবী বলেন, ভেতরে যা আছে তার ব্যাপারে বিশ্বস্ত।"
          },
          {
            "en": "The Muyassar spells out what that trust means in practice: I will bring it as it is, neither reducing anything of it nor altering it. There is also a second gloss. At-Tabari gives the jewels first, as his own explanation, and then, after the words it has been said, the reading that the trust concerned the woman's honour, citing his chain to Ibn 'Abbas (RA). Al-Qurtubi relays the same from Ibn 'Abbas through al-Mahdawi. So Ibn 'Abbas is reported with both readings, and the books keep them side by side.",
            "bn": "মুয়াসসার এই বিশ্বস্ততার বাস্তব মানে খুলে বলে: যেমন আছে তেমনই এনে দেব, এর কিছুই কমাব না, কিছুই বদলাব না। এর পাশে আরেকটি ব্যাখ্যাও আছে। তাবারী প্রথমে নিজের ব্যাখ্যা হিসেবে রত্নের কথাই বলেন। তারপর 'বলা হয়েছে' কথাটি জুড়ে আনেন সেই মত, যাতে বিশ্বস্ততা ওই নারীর সম্ভ্রমের ব্যাপারে, আর নিজের সনদে তা পৌঁছান ইবন আব্বাস (রাঃ) পর্যন্ত। কুরতুবীও মাহদাভীর মাধ্যমে ইবন আব্বাস থেকে একই কথা আনেন। ফলে ইবন আব্বাসের নামে দুটি ব্যাখ্যাই এসেছে, আর কিতাবগুলো দুটোকে পাশাপাশি রেখেছে।"
          },
          {
            "en": "Read through these glosses, the two words answer two separate questions about any errand. Strength answers whether the load can be carried at all. Trust answers whether it will arrive as it left, nothing taken and nothing changed, and the speaker claims both. The same pair, al-qawiyy al-amin, appears at 28:26, said of Musa (AS) by one of the two women. Here the speaker says it of himself, and the verse keeps his claim exactly as he made it.",
            "bn": "এই ব্যাখ্যাগুলোর আলোয় দেখলে শব্দ দুটি যেকোনো দায়িত্বের দুটি আলাদা প্রশ্নের জবাব দেয়। শক্তি জবাব দেয়, বোঝাটা আদৌ বওয়া যাবে কি না। বিশ্বস্ততা জবাব দেয়, যেমন রওনা হয়েছিল তেমনই পৌঁছাবে কি না, কিছু না সরিয়ে, কিছু না বদলে। বক্তা দুটোরই দাবি করছে। এই একই জোড়া শব্দ, আল-কাবিয়্যুল আমীন, এসেছে ২৮:২৬ আয়াতেও। সেখানে দুই নারীর একজন কথাটা বলেছিলেন মূসা (আঃ) সম্পর্কে। এখানে বক্তা বলছে নিজের সম্পর্কে, আর আয়াত তার দাবিটা ঠিক যেভাবে সে করেছিল সেভাবেই রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An 'Ifrit at the Prophet's Prayer",
          "bn": "নবী ﷺ-এর নামাযে এক ইফরীত"
        },
        "p": [
          {
            "en": "None of the commentaries fetched here attaches a hadith to this verse itself. Al-Qurtubi, explaining the word, cites a narration of Abu Hurayra (RA) from the Sahih and notes that al-Bukhari's wording has tafallata, broke loose upon me. It speaks of an 'ifrit, not of this verse or this story, and it is given here whole in al-Bukhari's wording, as it stands in his Sahih (Sahih al-Bukhari 461).",
            "bn": "এখানে সংগৃহীত কোনো তাফসীরই এ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি। কুরতুবী শব্দটি ব্যাখ্যা করতে গিয়ে সহীহ থেকে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন, আর জানান যে বুখারীর ভাষায় শব্দটি তাফাল্লাতা, মানে হঠাৎ ঝাঁপিয়ে পড়ল। হাদীসটি এক ইফরীতের কথা বলে, এ আয়াত বা এ কাহিনির কথা নয়। এখানে তা পুরোটা দেওয়া হলো বুখারীর ভাষায়, তাঁর সহীহ গ্রন্থে যেমন আছে (সহীহ বুখারী ৪৬১)।"
          },
          {
            "en": "Abu Hurayra (RA) narrates: \"The Prophet (ﷺ) said, 'Last night a big demon (afreet) from the Jinns came to me and wanted to interrupt my prayers (or said something similar) but Allah enabled me to overpower him. I wanted to fasten him to one of the pillars of the mosque so that all of you could See him in the morning but I remembered the statement of my brother Solomon (as stated in Quran): My Lord! Forgive me and bestow on me a kingdom such as shall not belong to anybody after me (38.35).' The sub narrator Rauh said, 'He (the demon) was dismissed humiliated.'\"",
            "bn": "আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"গত রাতে জ্বিনদের এক ইফরীত হঠাৎ আমার উপর ঝাঁপিয়ে পড়ল (অথবা এর কাছাকাছি কোনো শব্দ বললেন), যাতে আমার নামায ভেঙে দিতে পারে। আল্লাহ আমাকে তার উপর ক্ষমতা দিলেন। আমি চাইলাম তাকে মসজিদের একটি খুঁটির সঙ্গে বেঁধে রাখি, যাতে সকালে তোমরা সবাই তাকে দেখতে পাও। তখন আমার ভাই সুলাইমানের কথা মনে পড়ল: 'হে আমার রব, আমাকে এমন রাজত্ব দান করুন, যা আমার পরে আর কারও জন্য শোভা পায় না' (সূরা ৩৮, আয়াত ৩৫)।\" বর্ণনাকারী রাওহ বলেন, তিনি তাকে লাঞ্ছিত করে ফিরিয়ে দিলেন। (আমাদের অনুবাদ)"
          },
          {
            "en": "The narration is quoted for the word, yet it belongs to the same world as the story: an 'ifrit of the jinn whom Allah enabled the Prophet ﷺ to overpower, and the Prophet ﷺ letting him go when he remembered the prayer of Sulayman (AS) at 38:35. Al-Qurtubi also cites from the Muwatta' a report of Yahya ibn Sa'id, given without a Companion's name, about an 'ifrit on the Night Journey and words of refuge. It is mentioned here only, and nothing is built on it.",
            "bn": "হাদীসটি আনা হয়েছে শব্দটির জন্য, তবু কাহিনির জগতের সঙ্গে এর মিল আছে। জ্বিনদের এক ইফরীত, যাকে কাবু করার ক্ষমতা আল্লাহ নবী ﷺ-কে দিয়েছিলেন। আর ৩৮:৩৫ আয়াতে সুলাইমান (আঃ)-এর দোয়ার কথা মনে পড়তেই নবী ﷺ তাকে ছেড়ে দিলেন। কুরতুবী মুয়াত্তা থেকে ইয়াহইয়া ইবন সাঈদের একটি বর্ণনাও আনেন, যাতে কোনো সাহাবীর নাম নেই। বিষয়: ইসরার রাতে এক ইফরীত, আর আশ্রয় চাওয়ার কিছু বাক্য। এখানে শুধু উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Questions Before Volunteering",
          "bn": "এগিয়ে যাওয়ার আগে দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse describes what one jinni offered in Sulayman's (AS) court, and the commentators describe his kind. It licenses nothing against any living person or community, and it opens no door to guessing about the jinn beyond what the texts carry. The offer is recorded as he made it. Whether he could have kept it, the story does not say, and the sources fetched here do not claim to know. What remains for the reader is the shape of what he promised.",
            "bn": "আয়াতটি বলছে সুলাইমান (আঃ)-এর দরবারে জ্বিনদের একজন কী প্রস্তাব দিয়েছিল, আর তাফসীরকারেরা বলছেন সে কোন প্রকৃতির। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। সূত্রের বাইরে গিয়ে জ্বিনদের নিয়ে অনুমান করারও কোনো দরজা খোলে না। প্রস্তাবটা যেমন ছিল তেমনই লেখা আছে। সে তা রাখতে পারত কি না, কাহিনি বলে না, আর এখানে সংগৃহীত সূত্রগুলোও তা জানার দাবি করে না। পাঠকের জন্য থেকে যায় তার প্রতিশ্রুতির গড়নটুকু।"
          },
          {
            "en": "Read through the glosses, anyone who puts themselves forward for a task makes two promises at once: that they can carry it, and that what arrives will be what was entrusted, nothing reduced and nothing altered. The first is the easier to display. The second shows only when the load is set down and checked against what was sent. Before saying I can, it is worth putting the second question to oneself as honestly as the first.",
            "bn": "ব্যাখ্যাগুলোর আলোয় দেখলে, কেউ কোনো দায়িত্ব নিতে এগিয়ে এলে একসঙ্গে দুটি কথা দেয়। এক, সে তা বইতে পারবে। দুই, যা হাতে তুলে দেওয়া হলো ঠিক তা-ই পৌঁছাবে, কিছু না কমিয়ে, কিছু না বদলে। প্রথমটা দেখানো সহজ। দ্বিতীয়টা ধরা পড়ে কেবল তখন, যখন বোঝা নামিয়ে পাঠানো জিনিসের সঙ্গে মিলিয়ে দেখা হয়। তাই 'পারব' বলার আগে দ্বিতীয় প্রশ্নটাও প্রথমটার মতোই সততার সঙ্গে নিজেকে করা ভালো।"
          }
        ]
      }
    ]
  },
  "27:40": {
    "sections": [
      {
        "h": {
          "en": "Faster Than the Jinn",
          "bn": "জ্বিনের চেয়েও দ্রুত"
        },
        "p": [
          {
            "en": "The verse completes a scene that opens at 27:38. Sulayman (AS) asks his assembly which of them will bring him the queen's throne before her people come to him in submission, and in 27:39 an 'ifrit of the jinn offers to bring it before he rises from his place, calling himself strong and trustworthy for the task. Ibn Kathir, citing Ibn 'Abbas (RA), glosses that measure as before you get up from where you are sitting.",
            "bn": "দৃশ্যটা শুরু হয়েছে ২৭:৩৮ আয়াতে, শেষ হচ্ছে এখানে। সুলাইমান (আঃ) সভাসদদের জিজ্ঞেস করলেন, রানির লোকজন আত্মসমর্পণ করে আসার আগেই কে তার সিংহাসন এনে দিতে পারবে। ২৭:৩৯ আয়াতে এক ইফরীত জ্বিন বলল, আপনি আসন ছেড়ে ওঠার আগেই এনে দেব, আর এ কাজে আমি শক্তিমান, বিশ্বস্তও। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর বরাতে এই সময়ের মাপ বোঝান এভাবে: আপনি যেখানে বসে আছেন, সেখান থেকে ওঠার আগে।"
          },
          {
            "en": "Sulayman's reply is that he wants it faster than that. Ibn Kathir gives the words, and at-Tabari carries them through ad-Dahhak: uridu a'jala min dhalik. Ibn Kathir reads a purpose into the wish: to show the greatness of the power Allah had granted him, so that it would stand as proof of his prophethood before Bilqis and her people, her throne brought before they could reach it, though it lay hidden behind locked doors. Into that pause steps a second speaker, and his measure is the return of a glance.",
            "bn": "সুলাইমান (আঃ) জানালেন, তিনি এর চেয়েও দ্রুত চান। কথাটা ইবন কাসীর এনেছেন, তাবারীও দাহহাকের সূত্রে এনেছেন: উরীদু আ'জালা মিন যালিক। ইবন কাসীর এই চাওয়ার পেছনে একটা উদ্দেশ্য দেখেন। আল্লাহ তাঁকে যে বিরাট ক্ষমতা দিয়েছিলেন, তা দেখানো, যাতে বিলকীস ও তার কওমের সামনে এটি তাঁর নবুওয়াতের প্রমাণ হয়। তারা পৌঁছানোর আগেই সিংহাসনটা চলে আসবে, অথচ সেটা লুকানো ছিল তালাবন্ধ দরজার ভেতরে। এই বিরতির মধ্যেই কথা বলে দ্বিতীয় জন, আর তার মাপ চোখের পলক ফেরার সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Speaker, Many Names",
          "bn": "একজন বক্তা, বহু নাম"
        },
        "p": [
          {
            "en": "The Qur'an describes the speaker without naming him: alladhi 'indahu 'ilmun mina-l-kitab. Al-Baghawi opens with wa-khtalafu fihi, they differed about him. The reading most often reported is that he was a man named Asaf ibn Barkhiya. Al-Baghawi calls it the view of most commentators; al-Qurtubi quotes Ibn 'Atiyya that the majority hold he was a righteous man of the Children of Israel by that name; as-Sa'di gives it as what the commentators say. In Ibn Kathir, Ibn 'Abbas calls him Asaf, Sulayman's scribe, and Ibn Ishaq's report from Yazid ibn Ruman calls him a truthful man who knew the Greatest Name.",
            "bn": "কুরআন বক্তার নাম বলেনি, শুধু পরিচয় দিয়েছে: আল্লাযী ইনদাহু ইলমুম মিনাল কিতাব, যার কাছে কিতাবের কিছু জ্ঞান ছিল। বাগাভী শুরুই করেন এই কথায়: তাঁর ব্যাপারে আলিমদের মতভেদ আছে। সবচেয়ে বেশি যে বর্ণনা আসে, তা হলো তিনি আসফ ইবন বারখিয়া নামের একজন মানুষ। বাগাভী একে অধিকাংশ মুফাসসিরের মত বলেছেন। কুরতুবী ইবন আতিয়্যার উক্তি আনেন যে জমহুরের মতে তিনি ছিলেন বনী ইসরাঈলের ওই নামের এক নেককার ব্যক্তি। সা'দী একে মুফাসসিরদের কথা হিসেবে উল্লেখ করেন। ইবন কাসীরে ইবন আব্বাস তাঁকে বলেছেন সুলাইমানের কাতিব আসফ, আর ইয়াযীদ ইবন রূমান থেকে ইবন ইসহাকের বর্ণনায় আছে, তিনি ছিলেন সত্যনিষ্ঠ মানুষ, ইসমে আযম জানতেন।"
          },
          {
            "en": "Among those who make him human, other names appear. At-Tabari reports from Qatadah that his name was Balikha, and Ibn Kathir adds Mujahid's name for him, Ustum, and Zuhayr ibn Muhammad's report of a man from al-Andalus called Dhu an-Nur. Ibn Zayd, in at-Tabari, speaks of a worshipper from an island in the sea. Al-Baghawi records two readings in which he was not human at all: some said he was Jibril, and it was also said he was an angel by whom Allah supported His prophet. Ibn Kathir notes that 'Abdullah ibn Lahi'a claimed he was al-Khidr, and calls that very strange.",
            "bn": "যাঁরা তাঁকে মানুষ বলেন, তাঁদের বর্ণনায় আরও নাম আসে। তাবারী কাতাদা থেকে বর্ণনা করেন, তাঁর নাম ছিল বালীখা। ইবন কাসীর মুজাহিদের দেওয়া নাম উসতূমের কথা বলেন, আর যুহাইর ইবন মুহাম্মাদের বর্ণনায় আন্দালুসের এক লোকের কথা, যাঁকে যুন নূর বলা হতো। তাবারীতে ইবন যায়দ বলেন, সেদিন সাগরের এক দ্বীপ থেকে এক ইবাদতগুজার মানুষ বেরিয়ে এসেছিলেন। বাগাভী দুটি মত আনেন, যেখানে তিনি মানুষই নন। কেউ বলেছেন তিনি জিবরীল (আঃ), আবার বলা হয়েছে তিনি একজন ফেরেশতা, যাঁকে দিয়ে আল্লাহ তাঁর নবীকে সাহায্য করেছিলেন। ইবন কাসীর জানান, আবদুল্লাহ ইবন লাহীআর দাবি তিনি খিযির, আর ইবন কাসীর একে খুবই অদ্ভুত বলেছেন।"
          },
          {
            "en": "One more reading makes the speaker Sulayman (AS) himself. Al-Qurtubi quotes al-Qushayri that those who denied the karamat of the awliya' said the one with knowledge was Sulayman, addressing the 'ifrit. Al-Baghawi reports from Muhammad ibn al-Munkadir that it was Sulayman: a scholar of the Children of Israel spoke the words, then told him that no one had more standing with Allah than a prophet son of a prophet, so Sulayman prayed and the throne came at once. Ma'arif al-Qur'an lists Sulayman as one possibility. The verse names no one, and this article chooses none.",
            "bn": "আরেকটি মতে বক্তা স্বয়ং সুলাইমান (আঃ)। কুরতুবী কুশাইরীর উক্তি আনেন যে, যারা আওলিয়ার কারামত অস্বীকার করত, তারা বলত কিতাবের জ্ঞানওয়ালা ছিলেন সুলাইমান, আর তিনি কথাটা বলেছিলেন ইফরীতকে। বাগাভী মুহাম্মাদ ইবনুল মুনকাদির থেকে বর্ণনা করেন, তিনি সুলাইমানই। বনী ইসরাঈলের এক আলিম কথাটা বলে তাঁকে জানান, নবীপুত্র নবীর চেয়ে আল্লাহর কাছে বেশি মর্যাদার কেউ নেই। তখন সুলাইমান দোয়া করলেন, আর সঙ্গে সঙ্গে সিংহাসন এসে গেল। মাআরিফুল কুরআন সুলাইমানকে একটি সম্ভাবনা হিসেবে উল্লেখ করে। আয়াত কারও নাম নেয়নি, এই লেখাও কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Drawn From the Book",
          "bn": "কিতাব থেকে পাওয়া জ্ঞান"
        },
        "p": [
          {
            "en": "What was the knowledge? At-Tabari glosses it plainly as knowledge from the Book of Allah. Al-Qurtubi gives three senses: the books Allah revealed, the Preserved Tablet, or, as it was said, the letter Sulayman wrote to Bilqis. In at-Tabari, Mujahid has the man say: I look into the Book of my Lord, then bring it. Many reports tie the knowledge to a name of Allah. Qatadah, in at-Tabari, says he knew the name by which Allah answers when He is called, and ad-Dahhak glosses the knowledge as that name.",
            "bn": "জ্ঞানটা কী ছিল? তাবারী সোজা কথায় বলেন, আল্লাহর কিতাবের জ্ঞান। কুরতুবী তিনটি অর্থ দেন: আল্লাহর নাযিল করা কিতাবসমূহের জ্ঞান, লওহে মাহফূযের জ্ঞান, আর 'বলা হয়েছে' বলে আনা তৃতীয়টি, বিলকীসকে লেখা সুলাইমানের চিঠির জ্ঞান। তাবারীতে মুজাহিদের বর্ণনায় লোকটি বলেন, আমি আমার রবের কিতাবে দেখব, তারপর এনে দেব। অনেক বর্ণনা এই জ্ঞানকে আল্লাহর একটি নামের সঙ্গে জুড়ে দেয়। তাবারীতে কাতাদা বলেন, তিনি সেই নাম জানতেন, যা দিয়ে ডাকলে আল্লাহ সাড়া দেন। দাহহাকও এই জ্ঞানের ব্যাখ্যা দেন সেই নাম দিয়ে।"
          },
          {
            "en": "Ibn Ishaq, in at-Tabari, says Asaf knew the Greatest Name, by which Allah answers when called and gives when asked. As-Sa'di reports this from the commentators, then adds: Allah knows best whether this is meant, or whether he had knowledge from the Book by which he could bring what is far. The tafsirs also report what he said. In Ibn Kathir Mujahid gives it as Ya Dha-l-Jalali wa-l-Ikram, and al-Baghawi has the same from Mujahid and Muqatil. Al-Baghawi has al-Kalbi give Ya Hayyu ya Qayyum, and adds that this is narrated from 'A'isha (RA). These are the tafsirs' reports, and the tafsirs give them without grading.",
            "bn": "তাবারীতে ইবন ইসহাক বলেন, আসফ ইসমে আযম জানতেন, যা দিয়ে ডাকলে আল্লাহ সাড়া দেন, চাইলে দেন। সা'দী মুফাসসিরদের এই কথা উল্লেখ করে যোগ করেন: আল্লাহই ভালো জানেন, এটাই উদ্দেশ্য কি না, নাকি তাঁর কাছে কিতাবের এমন জ্ঞান ছিল যা দিয়ে দূরের জিনিস কাছে আনা যায়। লোকটি কী বলেছিলেন, তাফসীরগুলো তাও বর্ণনা করে। ইবন কাসীরে মুজাহিদ বলেন, তিনি পড়েছিলেন: ইয়া যাল জালালি ওয়াল ইকরাম। বাগাভী একই কথা আনেন মুজাহিদ ও মুকাতিল থেকে। বাগাভীতে কালবী বলেন: ইয়া হাইয়ু ইয়া কাইয়ূম, আর বাগাভী জানান এটি আয়েশা (রাঃ) থেকেও বর্ণিত। এগুলো তাফসীরের বর্ণনা, আর তাফসীরগুলো এগুলোর মান যাচাই করে বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring a Glance",
          "bn": "এক পলকের মাপ"
        },
        "p": [
          {
            "en": "The promise is qabla an yartadda ilayka tarfuk, before your glance returns to you, and at-Tabari records two readings. Sa'id ibn Jubayr took it as before the farthest person you can see comes back to you; Wahb ibn Munabbih took it as before your glance reaches its limit. At-Tabari prefers before your glance comes back to you from the farthest reach of its trace. Al-Qurtubi records a reading that it is the time to open the eye and blink, and calls it the likelier reading.",
            "bn": "প্রতিশ্রুতিটা হলো: কাবলা আঁই ইয়ারতাদ্দা ইলাইকা তারফুক, আপনার দৃষ্টি আপনার দিকে ফেরার আগে। তাবারী এর দুটি ব্যাখ্যা আনেন। সাঈদ ইবন জুবাইরের মতে, যত দূর চোখ যায়, সেখানে থাকা মানুষটি আপনার কাছে আসার আগে। ওয়াহব ইবন মুনাব্বিহের মতে, আপনার দৃষ্টি তার শেষ সীমায় পৌঁছানোর আগে। তাবারী পছন্দ করেন এই অর্থ: দৃষ্টি তার শেষ প্রান্ত থেকে আপনার দিকে ফেরার আগে। কুরতুবী আরেকটি মত আনেন, চোখ খুলে পলক ফেলতে যতটুকু সময় লাগে, আর এটিকেই তিনি বেশি সংগত বলেন।"
          },
          {
            "en": "At-Tabari notes words left unsaid that the context supplies: he prayed to Allah, and it was brought. How it came, the reports differ. At-Tabari has Ibn 'Abbas say it welled up from under the earth, and Wahb's report that Asaf made wudu, prayed two rak'as, and the throne sank where it stood and rose before Sulayman. Al-Qurtubi adds Mujahid's report that it came through the air, and ends: Allah knows best which it was. Al-Baghawi says it was carried from Ma'rib to Sham in the span of a glance.",
            "bn": "তাবারী দেখান, আয়াতে কিছু কথা উহ্য আছে, প্রসঙ্গ থেকে যা বোঝা যায়: তিনি আল্লাহর কাছে দোয়া করলেন, আর সিংহাসন এসে গেল। কীভাবে এল, তা নিয়ে বর্ণনা ভিন্ন। তাবারীতে ইবন আব্বাস বলেন, সেটা মাটির নিচ থেকে উঠে এসেছিল। ওয়াহবের বর্ণনায় আসফ অজু করে দুই রাকআত নামায পড়লেন, তারপর সিংহাসন নিজের জায়গায় মাটিতে ডুবে গিয়ে সুলাইমানের সামনে উঠে এল। কুরতুবী মুজাহিদের এই বর্ণনাও আনেন যে সেটা বাতাসে ভেসে এসেছিল, তারপর বলেন: এর কোনটা ঘটেছিল, আল্লাহই ভালো জানেন। বাগাভী বলেন, এক পলকের মধ্যে সেটা মা'রিব থেকে শামে বয়ে আনা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wonder Through a Companion",
          "bn": "সঙ্গীর হাতে অলৌকিক ঘটনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a rule from the dispute over the speaker. If the deed was Sulayman's, it was a mu'jiza, a prophet's miracle; if it was Asaf's or another of Allah's awliya', it was a karama, an honour; and the karama of a wali, he says, is the miracle of the prophet. Ma'arif al-Qur'an makes a similar point: the unusual acts of saints reflect the perfections of their prophets. It insists that both happen only by the will and act of Allah, not at anyone's wish or command, and cites 8:17: you did not throw when you threw, but Allah threw.",
            "bn": "বক্তা নিয়ে মতভেদ থেকে কুরতুবী একটা নীতি বের করেন। কাজটা সুলাইমানের হলে সেটা মু'জিযা, নবীর অলৌকিক নিদর্শন। আসফের বা আল্লাহর অন্য কোনো ওলীর হলে সেটা কারামত, এক সম্মান। আর তাঁর ভাষায়, ওলীর কারামত আসলে নবীরই মু'জিযা। মাআরিফুল কুরআনও প্রায় একই কথা বলে: ওলীদের অস্বাভাবিক কাজে তাঁদের নবীর পূর্ণতার ছায়া পড়ে। সেখানে জোর দিয়ে বলা হয়েছে, দুটোই ঘটে কেবল আল্লাহর ইচ্ছা ও কাজে, কারও খেয়াল বা হুকুমে নয়। প্রমাণ হিসেবে আনা হয়েছে ৮:১৭: আপনি যখন নিক্ষেপ করেছিলেন, তখন আপনি নিক্ষেপ করেননি, আল্লাহই নিক্ষেপ করেছিলেন।"
          },
          {
            "en": "Ma'arif also asks why the wonder came this way. If the speaker was Sulayman, it says, the aim was that Bilqis should witness a prophet's miracle and be left with no doubt. If it was Asaf, Sulayman may have judged it wiser to let it appear through a man of his own people, which would leave a deeper impression on her. It reports Ibn al-'Arabi's view that the deed was a tasarruf, a power of the mind, and sets it aside, since the Qur'an ties the deed to knowledge from the Book.",
            "bn": "ঘটনাটা এভাবে কেন ঘটল, মাআরিফুল কুরআন সে প্রশ্নও তোলে। বক্তা সুলাইমান হলে উদ্দেশ্য ছিল, বিলকীস নবীর মু'জিযা নিজের চোখে দেখুক, যাতে তার মনে কোনো সন্দেহ না থাকে। আসফ হলে হয়তো সুলাইমান ভেবেছিলেন, তাঁর নিজের লোকের হাতে এটা ঘটলে বিলকীসের মনে দাগ কাটবে আরও গভীরভাবে। ইবনুল আরাবীর মত ছিল, এটা তাসাররুফ, মনের এক ধরনের শক্তি। মাআরিফুল কুরআন সেই মত উল্লেখ করে তা গ্রহণ করেনি, কারণ কুরআন কাজটিকে জুড়েছে কিতাবের জ্ঞানের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gift Named and Weighed",
          "bn": "দানের উৎস, দানের পরীক্ষা"
        },
        "p": [
          {
            "en": "Fa-lamma ra'ahu mustaqirran 'indahu: when Sulayman (AS) saw it settled before him. His first words name the source: hadha min fadli rabbi, this is from the favour of my Lord. At-Tabari spells out what hadha takes in: the sight, the power, the kingship and the authority I stand in, so that this woman's throne was carried to me from Ma'rib to Sham in the span of a glance, all from the favour my Lord has shown me. Al-Qurtubi reads it as this victory and empowerment; the Muyassar adds, my Lord who created me and the whole universe.",
            "bn": "ফালাম্মা রাআহু মুসতাকিররান ইনদাহু: সুলাইমান (আঃ) যখন দেখলেন সেটা তাঁর সামনে স্থির হয়ে আছে। তাঁর মুখের প্রথম কথাই উৎসের নাম: হাযা মিন ফাদলি রাব্বী, এটা আমার রবের অনুগ্রহ। 'এটা' বলতে কী বোঝায়, তাবারী তা খুলে বলেন। এই দৃষ্টিশক্তি, এই সামর্থ্য, এই রাজত্ব ও ক্ষমতা, যার জোরে এই নারীর সিংহাসন এক পলকে মা'রিব থেকে শামে আমার কাছে চলে এল, সবই আমার রবের অনুগ্রহ। কুরতুবীর ব্যাখ্যায় 'এটা' মানে এই বিজয় ও প্রতিষ্ঠা। মুয়াসসার যোগ করে: সেই রব, যিনি আমাকে আর গোটা জগৎকে সৃষ্টি করেছেন।"
          },
          {
            "en": "Then the purpose: liyabluwani, to test me. At-Tabari glosses it as to try me and examine me, whether I thank Him for what He has done for me, or am ungrateful for His blessing by leaving off thanks. Al-Qurtubi notes that the root sense of ibtila' is testing; he records al-Akhfash's reading, so that He may see whether I give thanks, and another, that He may hold me to His worship, which he calls figurative. As-Sa'di says Sulayman was not deceived by his kingship, as ignorant kings are; he knew it was a test and feared falling short of its thanks.",
            "bn": "তারপর উদ্দেশ্য: লিইয়াবলুওয়ানী, আমাকে পরীক্ষা করার জন্য। তাবারী বলেন, আমাকে যাচাই করার জন্য, আমি তাঁর এই দানের শোকর করি, নাকি শোকর ছেড়ে দিয়ে তাঁর নিয়ামতের নাশোকরি করি। কুরতুবী জানান, ইবতিলা শব্দের মূল অর্থ পরীক্ষা। তিনি আখফাশের ব্যাখ্যা আনেন, যাতে তিনি দেখেন আমি শোকর করি কি না। আরেকটি ব্যাখ্যা আনেন, যাতে তিনি আমাকে তাঁর ইবাদতে বেঁধে রাখেন, আর একে তিনি রূপক অর্থ বলেন। সা'দী বলেন, অজ্ঞ রাজাদের যা স্বভাব, সুলাইমান সেভাবে নিজের রাজত্ব আর ক্ষমতায় ভুলে যাননি। তিনি জানতেন এটা রবের পরীক্ষা, আর ভয় পেয়েছিলেন, এই নিয়ামতের শোকর হয়তো ঠিকমতো আদায় হবে না।"
          },
          {
            "en": "At-Tabari records one more reading, which he introduces with qad qila, it has been said. Ibn 'Abbas took the test as whether I give thanks for the throne now that it has been brought to me, or am ungrateful now that I have seen someone beneath me in worldly rank who knows more than I do. In this reading the test lies not only in what was given to him, but also in watching a man of lesser rank show greater knowledge. Earlier in the surah, 27:19 shows Sulayman asking his Lord to inspire him to be grateful.",
            "bn": "তাবারী আরও একটি ব্যাখ্যা আনেন, 'বলা হয়েছে' কথাটি দিয়ে। ইবন আব্বাস পরীক্ষাটা বুঝেছেন এভাবে: সিংহাসন আমার কাছে আনা হলো, এর জন্য আমি শোকর করি, নাকি দুনিয়ার মর্যাদায় যে আমার নিচে, তাকে আমার চেয়ে বেশি জ্ঞানী দেখে নাশোকরি করি। এই ব্যাখ্যায় পরীক্ষা শুধু পাওয়া জিনিসে নয়, কম মর্যাদার একজনকে বেশি জ্ঞানের পরিচয় দিতে দেখাতেও। এই সূরারই আগে ২৭:১৯ আয়াতে সুলাইমান (আঃ) রবের কাছে চেয়েছেন, তিনি যেন তাঁকে শোকর করার তাওফীক দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Returns Home",
          "bn": "শোকর ফিরে আসে নিজের কাছে"
        },
        "p": [
          {
            "en": "Then a general rule: wa man shakara fa-innama yashkuru li-nafsih, whoever gives thanks gives thanks only for himself. At-Tabari explains that he gives thanks seeking his own benefit, because he benefits no one by it but himself. Allah needs none of His creation; He called them to thank Him to open the way to their own benefit, not to draw benefit to Himself. Ibn Kathir sets the clause beside 41:46, whoever does good, it is for himself, and whoever does evil, it is against himself, and beside 30:44.",
            "bn": "এরপর একটি সাধারণ নিয়ম: ওয়া মান শাকারা ফাইন্নামা ইয়াশকুরু লিনাফসিহ, যে শোকর করে, সে নিজের জন্যই শোকর করে। তাবারী ব্যাখ্যা করেন, সে শোকর করে নিজের লাভের আশায়, কারণ এতে সে নিজেকে ছাড়া আর কাউকে লাভবান করে না। আল্লাহর তাঁর কোনো সৃষ্টির প্রয়োজন নেই। তিনি বান্দাদের শোকরের দিকে ডেকেছেন তাদেরই লাভের পথ খুলে দিতে। তাদের শোকর দিয়ে নিজের কোনো লাভ টানা তাঁর উদ্দেশ্য নয়। ইবন কাসীর এ অংশটিকে মিলিয়ে দেখান ৪১:৪৬ আয়াতের সঙ্গে: যে সৎকাজ করে, নিজের জন্যই করে, আর যে মন্দ করে, তার দায় তার নিজের উপর। সঙ্গে আনেন ৩০:৪৪ আয়াতও।"
          },
          {
            "en": "Al-Qurtubi says the benefit returns to him alone, since by his thanks he earns the completion of the blessing, its lasting and its increase; and he adds a saying: thanks is the tether of the blessing you have, and by it the blessing you lack is reached. Al-Baghawi pairs it more sharply: thanks is the qayd, the tether, of the present blessing and the sayd, the catch, of the missing one. As-Sa'di puts it plainly: thanking Him for His blessings calls for more of them, and denying them calls for their loss.",
            "bn": "কুরতুবী বলেন, লাভটা ফেরে কেবল তার নিজের কাছেই, কারণ শোকরের মাধ্যমে সে নিয়ামতের পূর্ণতা, তার স্থায়িত্ব আর আরও বেশি পাওয়ার হকদার হয়। সঙ্গে তিনি একটা কথা আনেন: শোকর হাতে থাকা নিয়ামতের বাঁধন, আর এর দ্বারাই হাতছাড়া নিয়ামত পাওয়া যায়। বাগাভী কথাটা আনেন আরও ধারালো জোড়ায়: শোকর হলো বর্তমান নিয়ামতের কাইদ, অর্থাৎ বাঁধন, আর হারানো নিয়ামতের সাইদ, অর্থাৎ শিকার। সা'দী সোজা কথায় বলেন, নিয়ামতের শোকর আরও নিয়ামত ডেকে আনে, আর নাশোকরি ডেকে আনে তার বিলুপ্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rich, and Generous Still",
          "bn": "অভাবমুক্ত, তবু দানশীল"
        },
        "p": [
          {
            "en": "Wa man kafara fa-inna rabbi ghaniyyun karim. At-Tabari: whoever is ungrateful for His blessings has wronged his own soul and cheated it of its share; Allah has no need of his thanks, and no one's ingratitude harms Him. Of His generosity, at-Tabari adds, is that He grants favour even to the one who makes His blessings a means to disobey Him. Al-Qurtubi: free of need of thanks, generous in giving. Ibn Kathir: free of need of His servants and their worship, generous in Himself even if no one worshipped Him, and he cites Musa's words in 14:8.",
            "bn": "ওয়া মান কাফারা ফাইন্না রাব্বী গানিয়্যুন কারীম। তাবারী বলেন, যে তাঁর নিয়ামতের নাশোকরি করে, সে নিজের উপরই যুলম করে, নিজের পাওনা থেকে নিজেকে ঠকায়। তার শোকরের কোনো প্রয়োজন আল্লাহর নেই, কারও নাশোকরি তাঁর কোনো ক্ষতি করে না। তাবারী আরও বলেন, তাঁর দানশীলতার একটা দিক হলো, যে তাঁর নিয়ামতকে তাঁরই নাফরমানির উপায় বানায়, তাকেও তিনি অনুগ্রহ করেন। কুরতুবীর ভাষায়, তিনি শোকরের মুখাপেক্ষী নন, দানে উদার। ইবন কাসীর বলেন, তিনি বান্দা ও তাদের ইবাদতের মুখাপেক্ষী নন, কেউ তাঁর ইবাদত না করলেও তিনি আপন সত্তায় মহান দাতা। সঙ্গে তিনি আনেন ১৪:৮ আয়াতে মূসা (আঃ)-এর কথা।"
          },
          {
            "en": "Ibn Kathir then attaches a hadith qudsi. Sahih Muslim (2577) has it from Abu Dharr (RA), from the Prophet ﷺ, relating from Allah; in Muslim's wording, part of the long hadith reads: \"O My servants, were the first of you and the last of you, the human of you and the jinn of you to be as pious as the most pious heart of any one man of you, that would not increase My dominion in anything... O My servants, it is but your deeds that I record for you and then recompense you for.\"",
            "bn": "ইবন কাসীর এরপর একটি হাদীসে কুদসী আনেন। সহীহ মুসলিম (২৫৭৭) এটি আবু যর (রাঃ) থেকে বর্ণনা করে, নবী ﷺ তাঁর রবের পক্ষ থেকে বলেছেন। দীর্ঘ হাদীসটির একটি অংশ মুসলিমের ভাষায় এমন: \"হে আমার বান্দারা, তোমাদের প্রথম থেকে শেষ জন পর্যন্ত, মানুষ ও জ্বিন সবাই যদি তোমাদের সবচেয়ে মুত্তাকী মানুষটির অন্তরের মতো হয়ে যায়, তাতে আমার রাজত্বে কিছুই বাড়বে না... হে আমার বান্দারা, এগুলো তো তোমাদেরই আমল, যা আমি তোমাদের জন্য গুনে রাখি, তারপর তোমাদের পুরোপুরি প্রতিদান দিই।\""
          },
          {
            "en": "The Muyassar and as-Sa'di describe Karim as a generosity whose good reaches the grateful and the ungrateful alike in this world, and the Muyassar adds that He then reckons with them and repays them in the Hereafter. Later in the surah, 27:62 asks who answers the distressed when he calls. A throne crossed a kingdom in a glance, and the verse closes on Him who needs none of it, and gives all the same.",
            "bn": "মুয়াসসার আর সা'দী কারীম নামের এমন দানশীলতার কথা বলেন, যার কল্যাণ দুনিয়ায় শোকরকারী আর নাশোকর দুজনের কাছেই পৌঁছে। মুয়াসসার যোগ করে, এরপর আখিরাতে তিনি তাদের হিসাব নেবেন, প্রতিদান দেবেন। এই সূরারই পরে ২৭:৬২ আয়াত প্রশ্ন করে, বিপন্ন মানুষ ডাকলে কে তার ডাকে সাড়া দেন। এক পলকে সিংহাসন এক রাজ্য পেরিয়ে এল, অথচ আয়াত শেষ হলো তাঁর কথায়, যাঁর এর কিছুরই প্রয়োজন নেই, তবু যিনি দিয়েই চলেন।"
          }
        ]
      }
    ]
  },
  "27:42": {
    "sections": [
      {
        "h": {
          "en": "She Walks Into the Test",
          "bn": "তিনি পা রাখলেন পরীক্ষায়"
        },
        "p": [
          {
            "en": "When she arrives, the throne is already waiting for her, and it is not quite the throne she left behind. On Sulayman's order it had been disguised, nakkirū lahā 'arshahā. Ibn Kathir reports the commentators on what this meant. Ibn Abbas said some of its adornments were removed; Mujahid said its colours were switched, so that red was made yellow and green made red; Qatadah said it was turned about, with things added and things taken away. Then the question is put to her, as the verse records it, a-hākadhā 'arshuki, is your throne like this?",
            "bn": "যখন তিনি এসে পৌঁছালেন, সিংহাসনটি তখন তাঁর জন্য অপেক্ষা করছে, আর তা ঠিক সেই সিংহাসন নয় যা তিনি রেখে এসেছিলেন। সুলাইমানের নির্দেশে তার আকৃতি বদলে দেওয়া হয়েছিল, নাক্কিরূ লাহা আরশাহা। ইবন কাসীর এ নিয়ে তাফসীরকারদের কথা তুলে ধরেন। ইবন আব্বাস বলেন, এর কিছু সাজসজ্জা সরিয়ে নেওয়া হয়েছিল। মুজাহিদ বলেন, এর রং পাল্টে দেওয়া হয়েছিল, লাল করা হয়েছিল হলুদ আর সবুজ করা হয়েছিল লাল। কাতাদা বলেন, একে উল্টেপাল্টে দেওয়া হয়েছিল, কিছু জুড়ে আর কিছু সরিয়ে। তারপর তাঁকে প্রশ্ন করা হলো, যেমন আয়াত বলছে, আহাকাযা আরশুকি, তোমার সিংহাসন কি এমনই?"
          },
          {
            "en": "Ibn Kathir explains the purpose. Sulayman wanted to see whether she would recognise the throne and how composed she would be before it, whether she would rush to say it was hers or rush to say it was not. The question looks simple and is not. The thing in front of her has been altered on purpose, so a flat yes would be wrong and a flat no would be wrong. Everything now turns on a single thing: how a careful person answers when both of the plain words have been closed off to her.",
            "bn": "উদ্দেশ্যটা ইবন কাসীর খুলে বলেন। সুলাইমান দেখতে চেয়েছিলেন, রানি সিংহাসনটি চিনতে পারেন কি না, আর তার সামনে তিনি কতটা স্থির থাকেন। তিনি কি তাড়াহুড়ো করে বলবেন এটা তাঁরই, নাকি তাড়াহুড়ো করে বলবেন এটা তাঁর নয়। প্রশ্নটা দেখতে সহজ, আসলে নয়। সামনের জিনিসটা ইচ্ছে করেই বদলে দেওয়া হয়েছে, তাই সরাসরি হ্যাঁ ভুল হতো, সরাসরি না-ও ভুল হতো। এখন সবকিছু নির্ভর করছে একটা বিষয়ের উপর, সতর্ক মানুষ কী বলে যখন দুটো সোজা জবাবই তার জন্য বন্ধ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Both Cases",
          "bn": "দুই দিকেই সত্য যে কথা"
        },
        "p": [
          {
            "en": "Her answer is two words in the Arabic, ka-annahu huwa, as though it were it. At-Tabari glosses the phrase simply, shabbahathu bihi, she likened it to the throne, she said it was like the thing she knew. He records Qatadah saying the same, that she merely drew the resemblance, and he adds a detail that matters, wa-kānat qad tarakathu khalfahā, she had left it behind her, back in her own land. The throne she knew was far away, and the thing before her resembled it but had been changed. So she reached for a word that fit the resemblance without settling the fact.",
            "bn": "তাঁর জবাব আরবিতে দুটি শব্দের, কাআন্নাহু হুয়া, এ যেন সেটাই। তাবারী কথাটার সহজ ব্যাখ্যা দেন, শাব্বাহাতহু বিহি, তিনি সিংহাসনটিকে ওর সঙ্গে মিলিয়ে বললেন, বললেন এটা তাঁর চেনা জিনিসটার মতো। তিনি কাতাদা থেকেও একই কথা আনেন, যে রানি কেবল মিলটুকু দেখিয়েছিলেন, আর একটা জরুরি কথা জুড়ে দেন, ওয়া কানাত কাদ তারাকাতহু খালফাহা, তিনি সিংহাসনটি নিজের দেশে পেছনে ফেলে এসেছিলেন। যে সিংহাসন তাঁর চেনা তা বহু দূরে, আর সামনের জিনিসটা তার মতো হলেও বদলে দেওয়া। তাই তিনি এমন এক কথা বেছে নিলেন, যা মিল বোঝায় অথচ সত্যকে চূড়ান্ত করে না।"
          },
          {
            "en": "As-Sa'di draws out the care in it. She did not say huwa, it is it, because she could see the alteration and disguise in it. Nor did she deny that it was it, because she recognised it all the same. Instead, in his words, she brought a wording that could carry both possibilities and stayed truthful in either case, lafẓin muḥtamilin li'l-amrayn ṣādiqin 'alā'l-ḥālayn. If it was her throne, she had not lied; if it was not, she had not lied. The sentence was built to survive whatever turned out to be true.",
            "bn": "এর ভেতরের সতর্কতা আস-সাদি টেনে বের করেন। তিনি বলেননি হুয়া, এটাই সেটা, কারণ তাতে বদল আর ছদ্মবেশ তাঁর চোখে পড়ছিল। আবার এটা যে সেটাই, তা অস্বীকারও করেননি, কারণ এর পরও তিনি একে চিনতে পারছিলেন। বরং আস-সাদির ভাষায়, তিনি এমন এক কথা আনলেন যা দুই সম্ভাবনাই ধারণ করে আর দুই অবস্থাতেই সত্য থাকে, লাফযিন মুহতামিলিন লিল-আমরাইন সাদিকিন আলাল-হালাইন। সিংহাসন তাঁর হলেও তিনি মিথ্যা বলেননি, না হলেও মিথ্যা বলেননি। কথাটা এমনভাবেই গড়া, শেষে যা-ই সত্য হোক, কথাটা টিকে যায়।"
          },
          {
            "en": "Ibn Kathir frames the same restraint from two sides. She did not hurry to say this was her throne, li-bu'di masāfatihi 'anhā, because of how far hers lay from where she now stood. And she did not hurry to say it was something else, because of the marks and features she still saw in it, even though it had been changed and disguised. So she said ka-annahu huwa, it resembles it, it is close to it. Between two hasty claims she found the single honest word that matched what she actually knew.",
            "bn": "ইবন কাসীর একই সংযমকে দুই দিক থেকে দেখান। রানি তাড়াহুড়ো করে বলেননি এটা তাঁর সিংহাসন, লি-বুদি মাসাফাতিহি আনহা, কারণ তাঁর সিংহাসন যেখানে ছিল তা এখান থেকে বহু দূর। আবার তাড়াহুড়ো করে বলেননি এটা অন্য কিছু, কারণ বদল আর ছদ্মবেশ দেওয়ার পরও তিনি তাতে চেনা ছাপ আর গুণ দেখতে পাচ্ছিলেন। তাই বললেন কাআন্নাহু হুয়া, এটা ওর মতো, ওর কাছাকাছি। দুটি তাড়াহুড়ো দাবির মাঝখানে তিনি সেই একটিমাত্র সৎ কথা খুঁজে নিলেন, যা তাঁর সত্যিকার জানার সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why They Call It Intelligence",
          "bn": "একে কেন বুদ্ধি বলা হয়"
        },
        "p": [
          {
            "en": "The commentators do not treat this as a lucky dodge; they treat it as a mark of mind. Ibn Kathir says of her that she had steadiness and reason, understanding and shrewdness and firm resolve, thabāt wa-'aql wa-lubb wa-dahā' wa-ḥazm. Of the answer itself he says, hādhā ghāyatun fi'dh-dhakā' wa'l-ḥazm, this is the very height of intelligence and resolve. The praise is striking. A short, hedged sentence, spoken by someone under pressure in a foreign court, is read by the commentator as the sharpest thing she could have said.",
            "bn": "তাফসীরকারেরা একে ভাগ্যের জোরে বেঁচে যাওয়া বলে দেখেন না, দেখেন বুদ্ধির ছাপ হিসেবে। ইবন কাসীর তাঁর সম্পর্কে বলেন, তাঁর ছিল স্থিরতা আর বিবেক, বোধ আর চতুরতা আর দৃঢ় সংকল্প, সাবাত ওয়া আকল ওয়া লুব্ব ওয়া দাহা ওয়া হাযম। আর জবাবটি নিয়ে তিনি বলেন, হাযা গায়াতুন ফিয-যাকা ওয়াল-হাযম, এ হলো বুদ্ধি আর সংকল্পের চূড়ান্ত নমুনা। প্রশংসাটা চমকে দেওয়ার মতো। ভিন দেশের দরবারে চাপের মুখে বলা এক ছোট, মেপে বলা কথাকে তাফসীরকার পড়ছেন তাঁর বলা সবচেয়ে ধারালো কথা হিসেবে।"
          },
          {
            "en": "Others say the same in their own words. As-Sa'di calls the answer min dhakā'ihā wa-fiṭnatihā, a product of her intelligence and quick understanding. Al-Qurtubi writes that because she neither affirmed nor denied, fa-'alima Sulaymān kamāla 'aqlihā, Sulayman came to know the completeness of her reason. Al-Qurtubi also cites Ikrima, who said simply, kānat ḥakīma, she was wise. On this the sources agree. The test was not only of whether she would be guided, but of what kind of mind was being brought to the truth, and the mind proved to be a serious mind.",
            "bn": "অন্যরাও নিজেদের ভাষায় একই কথা বলেন। আস-সাদি এই জবাবকে বলেন মিন যাকাইহা ওয়া ফিতনাতিহা, তাঁর বুদ্ধি আর তীক্ষ্ণ বোঝার ফসল। কুরতুবী লেখেন, যেহেতু তিনি স্বীকারও করেননি, অস্বীকারও করেননি, ফা-আলিমা সুলাইমান কামালা আকলিহা, সুলাইমান তাঁর বুদ্ধির পূর্ণতা বুঝে নিলেন। কুরতুবী ইকরিমা থেকেও আনেন, যিনি সোজা বলেন, কানাত হাকীমা, তিনি ছিলেন বিচক্ষণ। এ জায়গায় সূত্রগুলো একমত। পরীক্ষাটা শুধু এই ছিল না যে তিনি হেদায়েত পাবেন কি না। দেখার বিষয় ছিল, কেমন এক মন সত্যের কাছে আসছে। আর দেখা গেল, সেটি সত্যিই গভীর, ভারী এক মন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Fears, One Answer",
          "bn": "দুই ভয়, এক জবাব"
        },
        "p": [
          {
            "en": "Al-Baghawi gives the answer a moral shape, through Ikrima. She did not say na'am, yes, lam taqul na'am khawfan an takdhib, for fear that she would be lying, since the throne had been changed and she could not be certain. And she did not say la, no, khawfan min at-takdhīb, for fear of being shown false, since it might after all be hers. Two different fears pulled at the two easy answers, and both answers were closed to an honest speaker. What was left was the true middle, it is as though it were it.",
            "bn": "বাগাভী ইকরিমার মাধ্যমে এই জবাবকে একটা নৈতিক রূপ দেন। রানি বলেননি নাআম, হ্যাঁ, লাম তাকুল নাআম খাওফান আন তাকযিব, এই ভয়ে যে তাহলে মিথ্যা বলা হতো, কারণ সিংহাসন বদলে গেছে আর তিনি নিশ্চিত হতে পারছিলেন না। আবার বলেননি লা, না, খাওফান মিন আত-তাকযীব, মিথ্যুক প্রমাণিত হওয়ার ভয়ে, কারণ এটা শেষ পর্যন্ত তাঁরই হতে পারত। দুই আলাদা ভয় দুই সোজা জবাবকে টেনে ধরছিল, আর সৎ মানুষের জন্য দুটো জবাবই বন্ধ ছিল। বাকি রইল সত্যিকারের মাঝপথ, এ যেন সেটাই।"
          },
          {
            "en": "There is a second reading of the same words. Al-Baghawi and al-Qurtubi both report Muqatil saying 'arafathu wa-lākin shabbahat 'alayhim kamā shabbahū 'alayhā, she recognised it, but she clouded her answer to them just as they had clouded the throne for her, giving back ambiguity for ambiguity. Al-Baghawi notes a further view, introduced with qīl, it is said, that the throne genuinely confused her because she had left it locked away at home. Whether she was matching their game or honestly unsure, the wording she chose is the same, and it binds her to nothing she cannot stand behind.",
            "bn": "একই কথার আরেকটি পাঠও আছে। বাগাভী আর কুরতুবী দুজনেই মুকাতিল থেকে আনেন, আরাফাতহু ওয়া লাকিন শাব্বাহাত আলাইহিম কামা শাব্বাহূ আলাইহা: তিনি সিংহাসনটা চিনেছিলেন, কিন্তু তারা যেমন তাঁর কাছে সিংহাসনটাকে ঘোলাটে করেছিল, তিনিও তাদের কাছে জবাবটাকে তেমনি ঘোলাটে করলেন, ধোঁয়াশার বদলে ধোঁয়াশা ফিরিয়ে দিলেন। বাগাভী আরেকটি মতও উল্লেখ করেন, যা কীল, অর্থাৎ বলা হয়, দিয়ে শুরু: সিংহাসনটা সত্যিই তাঁকে ধন্দে ফেলেছিল, কারণ তিনি সেটি দেশে তালাবন্ধ করে রেখে এসেছিলেন। তিনি তাদের চালের জবাবে পাল্টা চাল দিচ্ছিলেন, নাকি সত্যিই নিশ্চিত ছিলেন না, যেটাই হোক, বেছে নেওয়া কথাটা একই। আর সেই কথা তাঁকে এমন কিছুতে বাঁধে না, যার পক্ষে তিনি দাঁড়াতে পারবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Is Speaking",
          "bn": "কথাটা আসলে কার মুখের"
        },
        "p": [
          {
            "en": "The verse then adds a sentence whose speaker the commentators genuinely dispute, wa-ūtīnā'l-'ilma min qablihā wa-kunnā muslimīn, and we were given the knowledge before her, and we were submitters. On one reading it is Sulayman speaking. At-Tabari reports it from Mujahid, Sulaymān yaqūluhu, Sulayman says it, and Ibn Kathir carries the same from Mujahid. On this reading Sulayman marvels at her and gives thanks: the knowledge of Allah and of His power over whatever He wills was given to us before this queen, and we had already submitted to Him before her.",
            "bn": "এরপর আয়াত আরেকটি বাক্য যোগ করে, যার বক্তা কে তা নিয়ে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে: ওয়া-উতীনাল-ইলমা মিন কাবলিহা ওয়া কুন্না মুসলিমীন, আর তার আগেই আমাদের জ্ঞান দেওয়া হয়েছিল, আর আমরা ছিলাম আত্মসমর্পণকারী। এক পাঠে এটা সুলাইমানের কথা। তাবারী মুজাহিদ থেকে আনেন, সুলাইমান ইয়াকূলুহু, অর্থাৎ সুলাইমান এটা বলছেন। ইবন কাসীরও মুজাহিদ থেকে একই কথা আনেন। এই পাঠে সুলাইমান রানিকে দেখে বিস্মিত হন আর শোকর আদায় করেন: আল্লাহকে জানার জ্ঞান, আর তিনি যা চান তার ওপর তাঁর ক্ষমতার জ্ঞান এই রানির আগেই আমাদের দেওয়া হয়েছিল, আর রানির আগেই আমরা আল্লাহর কাছে আত্মসমর্পণ করেছিলাম।"
          },
          {
            "en": "On a second reading the words are hers. Al-Qurtubi reports, qīla huwa min qawl Bilqīs, it is said this is from the speech of Bilqis: we were given knowledge of the truth of Sulayman's prophethood before this sign in the throne, and we had become submissive to his command. As-Sa'di offers the same as a possibility, that she means she had learned of Sulayman's kingdom and his power before the moment she saw the throne consulted from afar, so she yielded and came submitting. On this reading the sentence is her own confession of a dawning faith.",
            "bn": "দ্বিতীয় পাঠে কথাগুলো তাঁরই। কুরতুবী আনেন, কীলা হুয়া মিন কাওল বিলকীস, বলা হয় এটা বিলকীসের কথা, সিংহাসনের এই নিদর্শনের আগেই আমাদের সুলাইমানের নবুয়্যতের সত্যতার জ্ঞান দেওয়া হয়েছিল, আর আমরা তাঁর নির্দেশের অনুগত হয়ে গিয়েছিলাম। আস-সাদিও এটাকে এক সম্ভাবনা হিসেবে রাখেন, যে রানি বোঝাচ্ছেন সুলাইমানের রাজ্য আর ক্ষমতার কথা তিনি দূর থেকে সিংহাসন আনার এই মুহূর্তের আগেই জেনেছিলেন, তাই নত হয়ে আত্মসমর্পণ করতে এসেছিলেন। এই পাঠে বাক্যটি তাঁর ভেতরে জেগে ওঠা ঈমানের নিজের স্বীকারোক্তি।"
          },
          {
            "en": "Al-Qurtubi lists still more: that the words belong to Sulayman's people, or that the knowledge meant is knowledge of her own coming in submission, given before she arrived. He closes the question where an honest commentator closes it, wallāhu a'lam, and Allah knows best. The point for a reader is not to force a verdict the scholars themselves withheld. Whether the voice is the prophet's gratitude or the queen's first confession, the same truth stands inside the sentence: knowledge came first, and the submission followed from it.",
            "bn": "কুরতুবী আরও কিছু মত উল্লেখ করেন: কথাগুলো সুলাইমানের লোকদের, অথবা এখানে যে জ্ঞানের কথা, তা হলো রানি যে নত হয়ে আসবেন সেই জ্ঞান, যা তাঁর পৌঁছানোর আগেই দেওয়া হয়েছিল। সৎ তাফসীরকার যেখানে প্রশ্নটা থামান, তিনিও সেখানেই থামেন: ওয়াল্লাহু আলাম, আল্লাহই ভালো জানেন। আলেমরা নিজেরাই যে রায় দেননি, পাঠকের কাজ জোর করে সেই রায় টানা নয়। বক্তা নবীর কৃতজ্ঞতা হোক বা রানির প্রথম স্বীকারোক্তি, বাক্যের ভেতরে একই সত্য দাঁড়িয়ে থাকে: জ্ঞান এসেছে আগে, আর আত্মসমর্পণ এসেছে তারই পথ ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Handed as a Gift",
          "bn": "জ্ঞান এলো দান হয়ে"
        },
        "p": [
          {
            "en": "Whoever the speaker, the verb is worth pausing on: ūtīnā, we were given, not we earned or we acquired. Knowledge here arrives as something handed over. Al-Muyassar reads the scene this way: it became clear to Sulayman that she had hit the mark in her answer, and she had already come to know the power of Allah and the soundness of Sulayman's prophethood, 'alimat qudrata'llāh wa-ṣiḥḥata nubuwwati Sulaymān. Her careful honesty did not manufacture that knowledge on its own; it received it, recognised it, and refused to overstate it.",
            "bn": "বক্তা যিনিই হোন, ক্রিয়াটা নিয়ে একটু থামা দরকার: উতীনা, আমাদের দেওয়া হয়েছিল। আমরা অর্জন করেছি বা জোগাড় করেছি, এমন নয়। জ্ঞান এখানে আসে হাতে তুলে দেওয়া জিনিসের মতো। মুয়াসসার দৃশ্যটা এভাবে পড়েন: সুলাইমানের কাছে স্পষ্ট হলো, রানির জবাব একেবারে ঠিক হয়েছে, আর তিনি আগেই আল্লাহর ক্ষমতা আর সুলাইমানের নবুয়্যতের সত্যতা জেনে গিয়েছিলেন, আলিমাত কুদরাতাল্লাহ ওয়া সিহহাতা নুবুওয়্যাতি সুলাইমান। রানির সতর্ক সততা নিজে থেকে সেই জ্ঞান তৈরি করেনি। সে জ্ঞানকে গ্রহণ করেছে, চিনে নিয়েছে, আর তা নিয়ে বাড়িয়ে বলেনি।"
          },
          {
            "en": "The Prophet ﷺ tied understanding of the religion to that same giving hand. In Sahih al-Bukhari he said, man yuridi'llāhu bihi khayran yufaqqihhu fi'd-dīn, when Allah wills good for someone, He gives him understanding of the religion, and then, innamā anā qāsim wa'llāhu yu'ṭī, I am only a distributor, and it is Allah who gives. Understanding is His gift, not a trophy of the clever. That frame fits the verse exactly. The queen's intelligence was real, and the commentators praised it, yet the knowledge that moved her toward the truth was given, and the Giver of it is thanked.",
            "bn": "নবী ﷺ দীনের বোঝাপড়াকেও সেই একই দানকারী হাতের সঙ্গে বেঁধেছেন। সহীহ বুখারীতে তিনি বলেন, মান ইউরিদিল্লাহু বিহি খায়রান ইউফাক্কিহহু ফিদ-দীন, আল্লাহ যার কল্যাণ চান, তাকে দীনের বুঝ দান করেন। এরপর বলেন, ইন্নামা আনা কাসিম ওয়াল্লাহু ইউতী, আমি তো কেবল বণ্টনকারী, আর দেন আল্লাহ। বোঝাপড়া তাঁর দান, চালাক মানুষের জিতে নেওয়া পুরস্কার নয়। এই কাঠামো আয়াতের সঙ্গে হুবহু মেলে। রানির বুদ্ধি সত্যিই ছিল, তাফসীরকারেরা তার প্রশংসাও করেছেন। তবু যে জ্ঞান তাঁকে সত্যের দিকে এগিয়ে নিল, তা ছিল দান, আর শোকর তাঁরই, যিনি তা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Steps Before the Surrender",
          "bn": "আত্মসমর্পণের আগের ধাপগুলো"
        },
        "p": [
          {
            "en": "Read as a sequence, her small choices make a road. First she refuses the two easy lies and tells the exact truth she can stand behind. Then she lets herself recognise what she is seeing, the power behind the throne and the prophethood it points to, instead of arguing it away. The verse records knowledge given and submission following. None of this is yet her final word, and the account is not finished here; what matters is the shape of the approach. Careful honesty clears the ground, honest recognition builds on it, and only then does surrender become possible.",
            "bn": "পরপর সাজিয়ে পড়লে তাঁর ছোট ছোট সিদ্ধান্তগুলো মিলে একটা পথ তৈরি হয়। প্রথমে তিনি দুটি সহজ মিথ্যা এড়িয়ে ঠিক ততটুকু সত্য বলেন, যার পক্ষে তিনি দাঁড়াতে পারেন। তারপর যা দেখছেন, তা তর্ক করে উড়িয়ে না দিয়ে মেনে নেন: সিংহাসনের পেছনের ক্ষমতা, আর সেই ক্ষমতা যে নবুয়্যতের দিকে ইশারা করে। আয়াত বলছে, জ্ঞান দেওয়া হলো, আর আত্মসমর্পণ এলো তার পেছনে। এর কোনোটাই এখনো তাঁর শেষ কথা নয়, কাহিনিও এখানে শেষ হয়নি। আসল কথা হলো এগিয়ে আসার ধরনটা। সতর্ক সততা জমি সাফ করে, সৎভাবে চিনে নেওয়া তার ওপর গড়ে ওঠে, আর কেবল তখনই আত্মসমর্পণ সম্ভব হয়।"
          },
          {
            "en": "This is why the order in the sentence repays attention: knowledge before, submission after. Faith in the Qur'an is rarely a leap in the dark; it is more often a yielding to what a person has been given to see. A person who will not lie about small things, who will not claim certainty he lacks or deny what he half knows, has already begun to keep faith with the truth. The queen's road runs through exactly that discipline. Her story continues beyond this verse, but here the lesson is that honesty and received knowledge are the steps, and in that order.",
            "bn": "এ কারণেই বাক্যের ক্রম মন দিয়ে দেখার মতো, জ্ঞান আগে, আত্মসমর্পণ পরে। কুরআনে ঈমান খুব কমই অন্ধকারে ঝাঁপ দেওয়া। বরং প্রায়ই তা হলো যা দেখার সুযোগ দেওয়া হয়েছে তার কাছে নত হওয়া। যে মানুষ ছোট ছোট বিষয়ে মিথ্যা বলে না, যে নিজের নেই এমন নিশ্চয়তা দাবি করে না আর যা আধা-চেনা তা অস্বীকারও করে না, সে সত্যের সঙ্গে ওয়াদা রাখা শুরু করে দিয়েছে। রানির পথ ঠিক এই নিয়মের ভেতর দিয়ে যায়। তাঁর গল্প এই আয়াতের পরেও চলে, তবে এখানকার শিক্ষা হলো, সততা আর দান-করা জ্ঞানই ধাপ, আর এই ক্রমেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Her Caution Leaves Us",
          "bn": "তাঁর সতর্কতা আমাদের যা শেখায়"
        },
        "p": [
          {
            "en": "For a reader, the first gift of this verse is permission to say I am not sure. The queen is praised, by every commentator who touches the line, for a sentence that declines to overclaim. We are trained to fear the hedged answer as weakness, yet here it is the mark of the strongest mind in the room. When the honest answer can only be a qualified answer, that qualified answer is the honest response, and giving it is not timidity but discipline. Refusing the easy yes and the false no is a habit worth building long before any throne is set in front of you.",
            "bn": "পাঠকের জন্য এই আয়াতের প্রথম দান হলো, নিশ্চিত নই বলার অনুমতি। যে তাফসীরকারই এই পঙ্‌ক্তি ছুঁয়েছেন, তিনিই রানির প্রশংসা করেছেন এমন এক কথার জন্য, যা বাড়িয়ে বলতে রাজি নয়। আমাদের শেখানো হয় মেপে বলা জবাবকে দুর্বলতা বলে ভয় পেতে, অথচ এখানে তা দরবারের সবচেয়ে শক্ত মনের ছাপ। যখন সৎ জবাবটাই কেবল শর্তসাপেক্ষ হতে পারে, তখন সেই শর্তসাপেক্ষ জবাবই সৎ জবাব, আর তা দেওয়া ভীরুতা নয়, সংযম। সহজ হ্যাঁ আর মিথ্যা না এড়িয়ে চলা এমন এক অভ্যাস, যা সামনে সিংহাসন রাখার অনেক আগেই গড়ে তোলা দরকার।"
          },
          {
            "en": "The second gift is the reminder of where knowledge comes from. The clever answer did not save her; the given knowledge drew her. If understanding is on loan, then the response to learning something true is not pride but gratitude, and the response to not yet knowing is not bluffing but patience. Hold what you have been shown honestly, name only what you are sure of, and let what you are given lead where it leads. That is the posture the verse praises, and it quietly asks the same of anyone who reads it.",
            "bn": "দ্বিতীয় দান হলো জ্ঞান কোথা থেকে আসে তা মনে করিয়ে দেওয়া। চালাক জবাব তাঁকে বাঁচায়নি, দান-করা জ্ঞানই তাঁকে টেনেছিল। বোঝাপড়া যদি ধার হয়, তবে সত্য কিছু জানতে পারলে তার জবাব অহংকার নয়, শোকর; আর এখনো না জানলে তার জবাব ভান নয়, ধৈর্য। যা দেখানো হয়েছে তা সততার সঙ্গে ধরে রাখুন, কেবল যে বিষয়ে নিশ্চিত তা-ই বলুন, আর যা দেওয়া হয়েছে, তা আপনাকে যেখানে নিয়ে যায় সেখানে যেতে দিন। আয়াত এই ভঙ্গিরই প্রশংসা করে, আর যে একে পড়ে তার কাছেও চুপিসারে এটাই চায়।"
          }
        ]
      }
    ]
  },
  "27:45": {
    "sections": [
      {
        "h": {
          "en": "After the Queen, Thamud",
          "bn": "রানির পরে সামূদ"
        },
        "p": [
          {
            "en": "The verse before closes a long story with a ruler's surrender. The queen of Saba, having seen the throne and the glass floor, says in 27:44: my Lord, I have wronged myself, and I submit with Sulaiman to Allah, Lord of the worlds. Then, with wa-laqad arsalna, and We had certainly sent, the surah opens a new account. The scene moves from a palace to a whole people, and from one woman weighing signs to a tribe hearing a single command from one of its own.",
            "bn": "আগের আয়াতটি এক দীর্ঘ কাহিনি শেষ করে এক শাসকের আত্মসমর্পণ দিয়ে। সিংহাসন আর কাঁচের মেঝে দেখার পর সাবার রানি ২৭:৪৪ আয়াতে বলেন: হে আমার রব, আমি নিজের উপর যুলম করেছি, আর আমি সুলাইমানের সঙ্গে বিশ্বজগতের রব আল্লাহর কাছে আত্মসমর্পণ করলাম। এরপর ওয়া লাকাদ আরসালনা, আর নিশ্চয়ই আমি পাঠিয়েছিলাম, এই কথায় সূরা নতুন বিবরণ শুরু করে। দৃশ্য সরে যায় প্রাসাদ থেকে গোটা এক জাতির কাছে। একজন নারী নিদর্শন যাচাই করছিলেন, এবার একটি গোত্র নিজেদেরই একজনের মুখে একটিমাত্র আদেশ শুনছে।"
          },
          {
            "en": "Thirteen Arabic words carry the whole opening: who was sent, to whom, with what, and what happened next. The surah does not stop to describe Thamud's land or wealth here. It names the people, names the messenger as their brother, gives his message in one short clause, an u'budu Allah, worship Allah, and then reports the result. The story of the she-camel, told in ash-Shu'ara' and elsewhere, is not retold in this passage; an-Naml goes straight from the call to the split that followed it.",
            "bn": "পুরো সূচনাটা তেরোটি আরবি শব্দে: কে প্রেরিত, কার কাছে, কী নিয়ে, আর তারপর কী ঘটল। সামূদের দেশ বা সম্পদের বর্ণনায় সূরা এখানে থামে না। জাতির নাম বলে, রাসূলকে তাদের ভাই বলে পরিচয় দেয়, তাঁর বার্তা একটি ছোট বাক্যাংশে জানায়: আনি'বুদুল্লাহ, আল্লাহর ইবাদত কর। তারপর ফলাফল জানিয়ে দেয়। উটনীর কাহিনি সূরা শুআরা ও অন্যান্য জায়গায় এসেছে, এই অংশে তা আর বলা হয়নি। সূরা নামল ডাক থেকে সোজা চলে যায় সেই ভাঙনে, যা ডাকের পরপরই দেখা দিল।"
          },
          {
            "en": "The two stories sit side by side without comment, and the contrast lies in the surah's own arrangement. The queen came from a court that bowed to the sun, as 27:24 reports; she received a letter, sent a gift, travelled, and ended by submitting with Sulaiman. Thamud were addressed by a man of their own blood, in their own land, with a single plain command, and the first thing reported of them is that they split. Nearness to a messenger did not settle the matter. What each listener did with the call settled it.",
            "bn": "দুটি কাহিনি পাশাপাশি বসানো, কোনো মন্তব্য ছাড়াই। বৈপরীত্যটা সূরার নিজের বিন্যাসে। রানি এসেছিলেন এমন এক দরবার থেকে, যেখানে সূর্যকে সিজদা করা হতো, ২৭:২৪ আয়াত যেমন জানায়। তিনি চিঠি পেলেন, উপহার পাঠালেন, সফর করলেন, আর শেষে সুলাইমানের সঙ্গে আত্মসমর্পণ করলেন। আর সামূদকে ডাকলেন তাদেরই রক্তের একজন, তাদেরই দেশে, একটিমাত্র সহজ আদেশ দিয়ে। অথচ তাদের সম্পর্কে প্রথম যে খবর আসে, তা হলো তারা ভাগ হয়ে গেল। রাসূলের কাছাকাছি থাকা বিষয়টার মীমাংসা করেনি। মীমাংসা করেছে, প্রত্যেক শ্রোতা ডাকটাকে নিয়ে কী করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Alone, With No Partner",
          "bn": "একক, কোনো শরিক ছাড়া"
        },
        "p": [
          {
            "en": "As-Sa'di reads the opening plainly. Allah sent to Thamud, the well-known tribe, their brother in lineage, Salih, and commanded them to worship Allah alone and to leave the rivals and idols they set beside Him. The word brother, then, ties Salih to them by descent; the message is what separated him from them. At-Tabari adds the same limit to the command: worship Allah alone, with no partner, and set up no other god with Him. It is the call Salih gives in fuller words in 7:73 and 11:61: worship Allah, you have no god other than Him.",
            "bn": "সা'দী শুরুটা সহজভাবে পড়েন। আল্লাহ সুপরিচিত গোত্র সামূদের কাছে পাঠালেন বংশের দিক থেকে তাদের ভাই সালিহ (আঃ)-কে। তিনি আদেশ দিলেন, একমাত্র আল্লাহর ইবাদত কর, আর তাঁর সঙ্গে যেসব প্রতিদ্বন্দ্বী ও মূর্তি দাঁড় করিয়েছ, সেগুলো ছেড়ে দাও। ভাই শব্দটি তাই সালিহ (আঃ)-কে তাদের সঙ্গে বাঁধে রক্তের সম্পর্কে। তাদের থেকে আলাদা করেছে তাঁর বার্তা। তাবারীও আদেশের সঙ্গে একই সীমা জুড়ে দেন: একমাত্র আল্লাহর ইবাদত কর, তাঁর কোনো শরিক নেই, তাঁর সঙ্গে অন্য কোনো ইলাহ বানিও না। ৭:৭৩ ও ১১:৬১ আয়াতে সালিহ (আঃ) এই ডাকই দেন আরও পূর্ণ ভাষায়: আল্লাহর ইবাদত কর, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই।"
          },
          {
            "en": "The Muyassar puts the command in a single verb, wahhidu Allah, single out Allah, and frames what follows as a sequence: when Salih came to them calling to Allah's oneness and His sole worship, his people became two groups. At-Tabari uses the same frame, when Salih came to them calling them to Allah, his people became two parties over what he called them to. The verse's own wording is shorter: fa-idha hum fariqani, and at once they were two parties. No interval is described between the call and the division.",
            "bn": "মুয়াসসার আদেশটাকে এক ক্রিয়ায় বলে: ওয়াহহিদুল্লাহ, আল্লাহকে একক বলে মান। তারপর ঘটনাকে সাজায় ধাপে ধাপে। সালিহ (আঃ) যখন আল্লাহর তাওহীদ ও একমাত্র তাঁরই ইবাদতের দিকে ডাকলেন, তাঁর জাতি দুই দলে ভাগ হয়ে গেল। তাবারীর কাঠামোও একই। সালিহ (আঃ) যখন তাদের আল্লাহর দিকে ডাকলেন, যে বিষয়ে ডাকলেন তা নিয়ে তাঁর জাতি দুই পক্ষ হয়ে গেল। আয়াতের নিজের ভাষা আরও ছোট: ফাইযা হুম ফারীকানি, আর সঙ্গে সঙ্গে তারা দুই দল। ডাক আর ভাঙনের মাঝে কোনো বিরতির কথা আয়াতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid Names the Camps",
          "bn": "মুজাহিদের মুখে দুই দলের নাম"
        },
        "p": [
          {
            "en": "Who were the two parties? The answer that runs through every commentary fetched here goes back to Mujahid: mu'min wa-kafir, a believer and a disbeliever. At-Tabari reports it from him by two routes, one through Ibn Abi Najih and one through Ibn Jurayj, with the same two words in each. Ibn Kathir and al-Qurtubi both quote it under Mujahid's name, and al-Baghawi gives the identical gloss, believer and disbeliever, as his own explanation without naming anyone.",
            "bn": "দুই দল কারা? এখানে আনা প্রতিটি তাফসীরে যে উত্তর পাওয়া যায়, তার উৎস মুজাহিদ: মু'মিন ওয়া কাফির, একজন মুমিন আর একজন কাফির। তাবারী কথাটি তাঁর থেকে দুই সূত্রে বর্ণনা করেন, একটি ইবন আবী নাজীহের মাধ্যমে, অন্যটি ইবন জুরাইজের মাধ্যমে। দুই সূত্রেই একই দুই শব্দ। ইবন কাসীর ও কুরতুবী দুজনেই মুজাহিদের নামে এটি উদ্ধৃত করেন। বাগাভী কারও নাম না নিয়ে নিজের ব্যাখ্যা হিসেবে হুবহু একই কথা বলেন: মুমিন আর কাফির।"
          },
          {
            "en": "At-Tabari's longer report from Mujahid gives the content of each side's position in a few words: their saying, Salih is sent, and their saying, Salih is not sent. At-Tabari's own paraphrase matches it. One party affirmed Salih and believed in him; the other called him a liar and disbelieved in what he brought. He adds that the people of interpretation said much the same, and Mujahid's chains then follow under the heading of those who said so, as support rather than as a rival view.",
            "bn": "মুজাহিদ থেকে তাবারীর দীর্ঘ বর্ণনায় দুই পক্ষের অবস্থান কয়েক শব্দে ধরা আছে। একদলের কথা: সালিহ প্রেরিত। অন্যদলের কথা: সালিহ প্রেরিত নন। তাবারীর নিজের ব্যাখ্যাও তাই। একটি দল সালিহ (আঃ)-কে সত্য বলে মেনে তাঁর উপর ঈমান আনল। অন্যদল তাঁকে মিথ্যাবাদী বলল, তিনি যা এনেছেন তা অস্বীকার করল। তাবারী যোগ করেন, ব্যাখ্যাকারেরা প্রায় এমনই বলেছেন। তারপর 'যারা এমন বলেছেন' শিরোনামে মুজাহিদের সূত্রগুলো আসে, সমর্থন হিসেবে, ভিন্নমত হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di adds a detail about size that the others do not give: among them was the believer and among them the disbeliever, and the disbelievers were most of them. So two parties does not mean two equal halves. The Muyassar describes the same pair, one believing in Salih and the other rejecting his call, and then adds a clause that becomes important below: each of them claimed that the truth was with him.",
            "bn": "সা'দী আকারের একটা তথ্য যোগ করেন, যা অন্যরা দেন না: তাদের মধ্যে মুমিন ছিল, কাফিরও ছিল, আর কাফিররাই ছিল সংখ্যায় বেশি। তাই দুই দল মানে সমান দুই ভাগ নয়। মুয়াসসারও একই জোড়ার কথা বলে। একদল সালিহ (আঃ)-এর উপর ঈমান আনল, অন্যদল তাঁর দাওয়াত প্রত্যাখ্যান করল। তারপর একটি কথা যোগ করে, যা সামনে গুরুত্বপূর্ণ হয়ে উঠবে: প্রত্যেকেই দাবি করত, সত্য তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Quarrel on Record",
          "bn": "ঝগড়ার লিখিত বিবরণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports Mujahid going further: the dispute is what Allah narrates in al-A'raf, from do you know that Salih is sent from his Lord to disbelievers, that is 7:75 and 7:76. Ibn Kathir sets the same two verses beside 27:45 as a parallel. Those verses name the sides. The arrogant chiefs of his people speak to those counted weak, the ones who believed: do you know Salih is sent? The believers answer, we believe in what he was sent with. The arrogant reply, we disbelieve in what you believe.",
            "bn": "কুরতুবী মুজাহিদের আরেকটু বিস্তারিত কথা আনেন: ঝগড়াটা সেটাই, যা আল্লাহ সূরা আ'রাফে বর্ণনা করেছেন, 'তোমরা কি জানো সালিহ তাঁর রবের প্রেরিত' থেকে 'কাফির' পর্যন্ত, অর্থাৎ ৭:৭৫ ও ৭:৭৬। ইবন কাসীরও এই দুই আয়াতকে ২৭:৪৫ আয়াতের পাশে মিল হিসেবে রাখেন। সেখানে দুই পক্ষের নাম আছে। তাঁর জাতির অহংকারী সর্দাররা কথা বলে দুর্বল বলে গণ্য লোকদের সঙ্গে, যারা ঈমান এনেছিল: তোমরা কি জানো সালিহ প্রেরিত? মুমিনরা বলে, তিনি যা নিয়ে প্রেরিত, আমরা তাতে ঈমান রাখি। অহংকারীরা বলে, তোমরা যাতে ঈমান এনেছ, আমরা তা অস্বীকার করি।"
          },
          {
            "en": "Al-Baghawi cites Muqatil for the same identification with a longer range: their disputing is what is mentioned in al-A'raf, from 7:75 up to O Salih, bring us what you promise us, if you are of the messengers, which is 7:77. On Mujahid's range the quarrel is between the two camps. On Muqatil's, it runs one verse further, to the point where the deniers stop answering the believers and turn to Salih himself with a challenge. The two do not conflict; one simply carries the scene further.",
            "bn": "বাগাভী মুকাতিলের বরাতে একই কথা বলেন, তবে পরিসর আরেকটু বড়: তাদের ঝগড়া সূরা আ'রাফে যা এসেছে তা-ই, ৭:৭৫ থেকে 'হে সালিহ, তুমি আমাদের যার প্রতিশ্রুতি দিচ্ছ তা নিয়ে এসো, যদি তুমি রাসূলদের একজন হও' পর্যন্ত, অর্থাৎ ৭:৭৭। মুজাহিদের পরিসরে ঝগড়াটা দুই দলের মধ্যে। মুকাতিলের পরিসরে তা এক আয়াত সামনে গড়ায়। সেখানে অস্বীকারকারীরা মুমিনদের জবাব দেওয়া থামিয়ে সরাসরি সালিহ (আঃ)-কে চ্যালেঞ্জ করে। দুই বক্তব্যে কোনো বিরোধ নেই, একটি শুধু দৃশ্যটাকে আরেকটু এগিয়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi then records a second description, introduced with wa-qila, and it was said: their disputing was that each faction said, we are on the truth and you are not. The Muyassar's closing clause says the same. This reading locates the quarrel less in one recorded exchange than in the rival claims themselves. Al-Qurtubi places it after Mujahid's without choosing between them, so both are given here as he gives them.",
            "bn": "এরপর কুরতুবী 'ওয়া কীলা', বলা হয়েছে, দিয়ে দ্বিতীয় একটি বিবরণ আনেন: তাদের ঝগড়া ছিল এই যে প্রত্যেক দল বলত, সত্যের উপর আমরা, তোমরা নও। মুয়াসসারের শেষ কথাটিও তাই। এই ব্যাখ্যায় ঝগড়াটা কোনো একটি লিখিত কথোপকথনে যতটা, তার চেয়ে বেশি দুই পক্ষের পাল্টাপাল্টি দাবিতে। কুরতুবী এটিকে মুজাহিদের কথার পরে রাখেন, কোনোটিকে বেছে নেন না। তাই এখানে দুটিই রাখা হলো, যেভাবে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Parties, Many Voices",
          "bn": "দুই দল, অনেক কণ্ঠ"
        },
        "p": [
          {
            "en": "A small feature of the wording is worth seeing. Fariqani, two parties, is a dual noun, but the verb that follows, yakhtasimun, is plural rather than dual. The verse counts the camps as two and then describes the quarrelling as something many people were doing. None of the commentaries fetched for this verse remarks on the grammar, so it is offered only as what the text shows: the division was not a tidy debate between two spokesmen but a people arguing among themselves.",
            "bn": "শব্দচয়নের একটি ছোট দিক খেয়াল করার মতো। ফারীকানি, দুই দল, দ্বিবচন বিশেষ্য। কিন্তু পরের ক্রিয়া ইয়াখতাসিমূন দ্বিবচন নয়, বহুবচন। আয়াত দল গোনে দুটি, আর ঝগড়াকে দেখায় বহু মানুষের কাজ হিসেবে। এ আয়াতের জন্য আনা কোনো তাফসীর এই ব্যাকরণ নিয়ে কিছু বলেনি। তাই কথাটা শুধু পাঠের দেখা অংশ হিসেবেই রাখা হলো: ভাঙনটা দুই মুখপাত্রের পরিপাটি বিতর্ক ছিল না, ছিল গোটা জাতির নিজেদের মধ্যে বিবাদ।"
          },
          {
            "en": "What were they disputing about? In at-Tabari's report from Mujahid, yakhtasimun is glossed as yakhtalifun, they differed. Al-Baghawi specifies the subject: they disputed fi al-din, about the religion. So the quarrel was not over land, water or leadership; it was over whether Salih was sent and whether Allah alone was to be worshipped. In the commentaries the parties to it are the two camps. Salih enters the quarrel directly only in Muqatil's longer range, where the deniers address their challenge to him.",
            "bn": "ঝগড়াটা কী নিয়ে? মুজাহিদ থেকে তাবারীর বর্ণনায় ইয়াখতাসিমূনের ব্যাখ্যা ইয়াখতালিফূন, তারা মতভেদ করল। বাগাভী বিষয়টা নির্দিষ্ট করে দেন: তারা ঝগড়া করেছিল দ্বীন নিয়ে। তাই বিবাদ জমি, পানি বা নেতৃত্ব নিয়ে ছিল না। প্রশ্ন ছিল, সালিহ (আঃ) প্রেরিত কি না, আর ইবাদত কি একমাত্র আল্লাহর। তাফসীরগুলোতে এ ঝগড়ার পক্ষ দুই দল। সালিহ (আঃ) সরাসরি এতে আসেন শুধু মুকাতিলের বড় পরিসরে, যেখানে অস্বীকারকারীরা তাদের চ্যালেঞ্জ তাঁর দিকেই ছোড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering a Split With Istighfar",
          "bn": "ভাঙনের জবাবে ইস্তিগফার"
        },
        "p": [
          {
            "en": "The next verse shows how Salih met the division, and it is not with a closing argument. In 27:46 he says: O my people, why do you hasten the evil before the good? Why do you not seek Allah's forgiveness, that you may receive mercy? Ma'arif al-Qur'an explains that the deniers had demanded he bring the divine punishment on them in this world, as proof that he was truthful. Evil here is that punishment, and good is their repentance and turning to Allah's mercy.",
            "bn": "পরের আয়াতে দেখা যায়, সালিহ (আঃ) ভাঙনের মুখে কী করলেন। তিনি তর্কের শেষ যুক্তি দেননি। ২৭:৪৬ আয়াতে তিনি বলেন: হে আমার জাতি, কল্যাণের আগে তোমরা অকল্যাণকে তাড়াতাড়ি ডেকে আনছ কেন? আল্লাহর কাছে ক্ষমা চাও না কেন, যাতে তোমাদের উপর রহম করা হয়? মাআরিফুল কুরআন ব্যাখ্যা করে, অস্বীকারকারীরা দাবি করেছিল, তাঁর সত্যবাদিতার প্রমাণ হিসেবে তিনি যেন দুনিয়াতেই আল্লাহর আযাব নিয়ে আসেন। এখানে অকল্যাণ মানে সেই আযাব। আর কল্যাণ মানে তাদের তওবা আর আল্লাহর রহমতের দিকে ফেরা।"
          },
          {
            "en": "Ibn Kathir reads it the same way: why are you praying for the punishment to come, and not asking Allah for His mercy? Their reply in 27:47, we see an ill omen in you and in those with you, confirms that the believing party had become a known group around him. Beyond that the passage moves to the plotters of 27:48 and 27:49, who belong to other verses. None of the commentaries fetched for 27:45 attaches a hadith to it, and none is offered here.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন: তোমরা আযাব আসার জন্য দোয়া করছ কেন, আল্লাহর কাছে তাঁর রহমত চাইছ না কেন? ২৭:৪৭ আয়াতে তাদের জবাব, আমরা তোমাকে আর তোমার সঙ্গীদের অশুভ মনে করি। এ কথা থেকে বোঝা যায়, মুমিনদের দলটি তাঁর চারপাশে পরিচিত এক দল হয়ে উঠেছিল। এরপর অংশটি চলে যায় ২৭:৪৮ ও ২৭:৪৯ আয়াতের ষড়যন্ত্রকারীদের দিকে, যারা অন্য আয়াতের বিষয়। ২৭:৪৫ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past Division, Not a Map",
          "bn": "অতীতের ভাঙন, আজকের মানচিত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one people, Thamud, long past, dividing when their prophet called them to Allah, in an account that ends with the destruction of the plotters and their people in 27:51 and the rescue of the believers in 27:53. It licenses nothing against any living person or community. It gives no reader the right to name today's two parties, or to place a neighbour, a family, a group or a nation in the deniers' camp.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: বহু আগের একটি জাতি, সামূদ, নবী আল্লাহর দিকে ডাকলে দুই ভাগ হয়ে গেল। এ বিবরণ শেষ হয় ২৭:৫১ আয়াতে ষড়যন্ত্রকারী ও তাদের জাতির ধ্বংসে, আর ২৭:৫৩ আয়াতে মুমিনদের রক্ষায়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের দুই দল কারা, তা ঠিক করে দেওয়ার অধিকার কোনো পাঠককে এটি দেয় না। প্রতিবেশী, পরিবার, কোনো দল বা জাতিকে অস্বীকারকারীদের দলে বসানোর অধিকারও দেয় না।"
          },
          {
            "en": "The Muyassar's small clause stands against that use of the verse. Each party claimed the truth was with it. The deniers of Salih did not think of themselves as deniers of the truth; they thought they were right and the others mistaken. A feeling of being in the right camp is therefore exactly what both camps had, and it proves nothing. The verse is better read as a question the reader puts to himself than as a verdict he hands to anyone else.",
            "bn": "মুয়াসসারের ছোট কথাটিই আয়াতের এমন ব্যবহারের বিরুদ্ধে দাঁড়ায়। প্রত্যেক দল দাবি করত, সত্য তাদের সঙ্গে। সালিহ (আঃ)-কে যারা অস্বীকার করেছিল, তারা নিজেদের সত্য অস্বীকারকারী ভাবেনি। তারা ভেবেছিল, তারাই ঠিক, অন্যরা ভুল। ঠিক দলে থাকার অনুভূতি তাই দুই দলেরই ছিল, এ অনুভূতি কিছুই প্রমাণ করে না। আয়াতটিকে তাই অন্য কারও উপর রায় হিসেবে না পড়ে নিজের কাছে প্রশ্ন হিসেবে পড়াই ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Call Reaches You",
          "bn": "ডাক যখন আপনার কাছে আসে"
        },
        "p": [
          {
            "en": "The call itself was short and not harsh: worship Allah. What divided Thamud was not its tone but the fact that it asked for an answer. The verse places the split straight after the call, so the camps formed by how people responded. The same happens on a small scale whenever a reminder of Allah's right reaches someone, in a verse, a sermon or a friend's word. Two camps can form inside one heart: the part that wants to answer and the part that wants to argue.",
            "bn": "ডাকটা ছিল ছোট, কঠোরও নয়: আল্লাহর ইবাদত কর। সামূদকে ভাগ করেছিল তার সুর নয়, বরং এই যে ডাকটা জবাব চাইছিল। আয়াত ভাঙনকে রাখে ডাকের ঠিক পরে। অর্থাৎ দল তৈরি হয়েছে মানুষ কীভাবে সাড়া দিল তা দিয়ে। ছোট পরিসরে একই জিনিস ঘটে, যখনই আল্লাহর হকের কথা কারও কাছে পৌঁছায়, কোনো আয়াতে, খুতবায় বা বন্ধুর কথায়। এক অন্তরের ভেতরেই দুই দল তৈরি হতে পারে: একটা অংশ সাড়া দিতে চায়, আরেকটা অংশ তর্ক করতে চায়।"
          },
          {
            "en": "A quarrel can feel like taking religion seriously. Thamud's deniers talked a great deal about Salih, whether he was sent, what he promised, what omen he brought. Talking about the messenger is not the same as answering the message. Salih's own reply to the split points to the better course: seek Allah's forgiveness, that you may receive mercy. He moved the conversation from who was right to who would turn back to Allah.",
            "bn": "ঝগড়াকে অনেক সময় দ্বীনকে গুরুত্ব দেওয়া বলে মনে হয়। সামূদের অস্বীকারকারীরা সালিহ (আঃ)-কে নিয়ে অনেক কথা বলেছিল। তিনি প্রেরিত কি না, কীসের প্রতিশ্রুতি দেন, কোন অশুভ বয়ে আনেন। কিন্তু রাসূলকে নিয়ে কথা বলা আর বার্তার জবাব দেওয়া এক নয়। ভাঙনের মুখে সালিহ (আঃ)-এর নিজের জবাবই ভালো পথ দেখায়: আল্লাহর কাছে ক্ষমা চাও, যাতে রহম পাও। আলাপটাকে তিনি সরিয়ে নিলেন কে ঠিক সেই প্রশ্ন থেকে, কে আল্লাহর দিকে ফিরবে সেই প্রশ্নে।"
          },
          {
            "en": "So before defending a position in any religious disagreement, it is worth asking whether the part that is not in dispute has been done: worshipping Allah alone, leaving what is set beside Him, seeking His forgiveness. That much both of Thamud's camps were called to, and only one answered. Which camp others belong to is Allah's to judge. Which one is forming in me, when the call comes, is the question this verse leaves on my side of the page.",
            "bn": "তাই দ্বীনি কোনো মতভেদে নিজের অবস্থান রক্ষা করার আগে একবার জিজ্ঞেস করা ভালো: যে অংশ নিয়ে কোনো বিরোধ নেই, তা কি পালন করেছি? একমাত্র আল্লাহর ইবাদত, তাঁর সঙ্গে যা দাঁড় করানো হয় তা ছেড়ে দেওয়া, তাঁর কাছে ক্ষমা চাওয়া। সামূদের দুই দলকেই এর দিকে ডাকা হয়েছিল, সাড়া দিয়েছিল শুধু একদল। অন্যরা কোন দলে, তার বিচার আল্লাহর। ডাক এলে আমার ভেতরে কোন দল গড়ে উঠছে, এ প্রশ্নটাই আয়াত আমার হাতে রেখে যায়।"
          }
        ]
      }
    ]
  },
  "27:46": {
    "sections": [
      {
        "h": {
          "en": "Two Questions Into a Quarrel",
          "bn": "ঝগড়ার মাঝে দুটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Qala ya qawmi lima tasta'jiluna bi-s-sayyi'ati qabla l-hasana: he said, O my people, why do you hasten the evil before the good? Lawla tastaghfiruna Allaha la'allakum turhamun: why do you not seek Allah's forgiveness, that you may receive mercy? Twelve Arabic words carry two questions and no argument. The verse before reported that Thamud split into two quarrelling parties as soon as Salih (AS) called them to worship Allah. This is what he said into that quarrel, and the commentators read both of its questions closely.",
            "bn": "কালা ইয়া কাওমি লিমা তাসতা'জিলূনা বিস-সাইয়্যিআতি কাবলাল হাসানাহ: তিনি বললেন, হে আমার জাতি, কল্যাণের আগে তোমরা অকল্যাণকে তাড়াতাড়ি ডেকে আনছ কেন? লাওলা তাসতাগফিরূনাল্লাহা লাআল্লাকুম তুরহামূন: আল্লাহর কাছে ক্ষমা চাও না কেন, যাতে তোমাদের উপর রহমত হয়? বারোটি আরবি শব্দে দুটি প্রশ্ন, যুক্তিতর্কের কোনো বিস্তার নেই। আগের আয়াত জানিয়েছে, সালিহ (আঃ) আল্লাহর ইবাদতের দিকে ডাকতেই সামূদ দুই দলে ভাগ হয়ে ঝগড়ায় নামল। সেই ঝগড়ার মধ্যেই তিনি এ কথাগুলো বললেন। তাফসীরকারেরা দুটি প্রশ্নই খুঁটিয়ে পড়েছেন।"
          },
          {
            "en": "At-Tabari introduces the verse simply: Salih said to his people. Al-Baghawi has Salih saying it to them. Al-Muyassar is more exact about the audience: Salih said to the disbelieving party, li-l-fariqi l-kafir. The words themselves still begin ya qawmi, O my people, so the side that had set itself against him is addressed as his own. What the commentators do not agree on is the charge the first question carries. Did these people ask for the punishment itself, or did they only run toward what earns it? The next two sections set out each answer.",
            "bn": "তাবারী আয়াতটি শুরু করেন সাদামাটাভাবে: সালিহ তাঁর জাতিকে বললেন। বাগাভীতেও সালিহ কথাটা বলছেন তাদেরকে। শ্রোতা কারা, মুয়াসসার তা আরও নির্দিষ্ট করে: সালিহ বললেন কাফির দলটিকে, লিল-ফারীকিল কাফির। তবু আয়াতের শুরু ইয়া কাওমি, হে আমার জাতি। যে দল তাঁর বিরুদ্ধে দাঁড়িয়েছিল, তাদেরও তিনি ডাকছেন নিজের লোক বলে। প্রথম প্রশ্নে অভিযোগটা ঠিক কী, এ নিয়ে তাফসীরকারেরা একমত নন। এরা কি আযাবটাই চেয়েছিল, নাকি শুধু আযাব ডেকে আনে এমন কাজের দিকে ছুটছিল? পরের দুই অংশে দুটি জবাব আলাদা করে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling the Punishment Down",
          "bn": "আযাব নামিয়ে আনার দাবি"
        },
        "p": [
          {
            "en": "The first answer goes back to Mujahid. At-Tabari reports him through Ibn Abi Najih: as-sayyi'a, the evil, is the punishment, and qabla l-hasana, before the good, means before the mercy. At-Tabari's own paraphrase follows that line: Salih said to his people, for what reason do you hasten Allah's punishment before the mercy? A second chain, through Ibn Jurayj, keeps the punishment and names the good differently: al-'afiya, well-being. Al-Qurtubi quotes Mujahid in the first form, the punishment before the mercy.",
            "bn": "প্রথম জবাবের উৎস মুজাহিদ। তাবারী ইবন আবী নাজীহের সূত্রে তাঁর কথা বর্ণনা করেন: আস-সাইয়্যিআহ, অকল্যাণ, মানে আযাব; আর কাবলাল হাসানাহ, কল্যাণের আগে, মানে রহমতের আগে। তাবারীর নিজের ব্যাখ্যাও এ পথেই চলে: সালিহ তাঁর জাতিকে বললেন, কোন কারণে তোমরা রহমতের আগে আল্লাহর আযাব তাড়াতাড়ি চাইছ? ইবন জুরাইজের সূত্রে আরেকটি বর্ণনায় আযাব একই থাকে, তবে কল্যাণের নাম বদলে যায়: আল-আফিয়া, নিরাপদ সুস্থ অবস্থা। কুরতুবী মুজাহিদকে উদ্ধৃত করেন প্রথম রূপে: রহমতের আগে আযাব।"
          },
          {
            "en": "Al-Baghawi joins the two words for the good into a pair. The evil is al-bala' wa-l-'uquba, affliction and penalty; the good is al-'afiya wa-r-rahma, well-being and mercy. Ibn Kathir, in the Arabic, puts the question this way: why do you call for the punishment to come, and do not ask Allah for His mercy? His English abridgement carries the same line. On this reading the evil and the good are two things that can come upon a people from Allah, and Thamud asked for the wrong one to arrive first.",
            "bn": "বাগাভী কল্যাণের দুটি নাম একসঙ্গে জুড়ে দেন। তাঁর ব্যাখ্যায় অকল্যাণ হলো আল-বালা ওয়াল-উকূবা, বিপদ আর শাস্তি। কল্যাণ হলো আল-আফিয়া ওয়ার-রহমা, নিরাপত্তা আর রহমত। ইবন কাসীর আরবি তাফসীরে প্রশ্নটা সাজান এভাবে: তোমরা আযাব হাজির হওয়ার জন্য ডাকছ কেন, আর আল্লাহর কাছে তাঁর রহমত চাইছ না কেন? তাঁর ইংরেজি সংক্ষেপেও একই কথা আছে। এ পাঠে অকল্যাণ আর কল্যাণ দুটোই আল্লাহর পক্ষ থেকে কোনো জাতির উপর নেমে আসার মতো বিষয়। সামূদ ভুলটাকেই আগে আসতে বলেছিল।"
          },
          {
            "en": "Al-Qurtubi gives the occasion in one clause: the unbelievers used to say, out of the extremity of their denial, i'tina bi-l-'adhab, bring us the punishment. The Qur'an records a demand of that kind from Thamud in 7:77, made after the she-camel was hamstrung. Ma'arif al-Qur'an also reads 27:46 as Salih's answer to such a demand, and takes the good there as their repentance. On this side, the haste was a dare spoken aloud.",
            "bn": "কুরতুবী একটিমাত্র বাক্যে প্রেক্ষাপটটা জানান: কাফিররা অস্বীকারে সীমা ছাড়িয়ে বলত, ই'তিনা বিল-আযাব, আমাদের উপর আযাব নিয়ে এসো। সামূদের মুখে এ ধরনের দাবির কথা কুরআন জানিয়েছে ৭:৭৭ আয়াতে, উটনীর পায়ের রগ কেটে ফেলার পরে। মাআরিফুল কুরআনও ২৭:৪৬ আয়াতকে এমন দাবির জবাব হিসেবে পড়ে, আর সেখানে কল্যাণ মানে তাদের তওবা। এ পক্ষের মতে তাড়াহুড়াটা ছিল মুখ ফুটে দেওয়া এক চ্যালেঞ্জ।"
          }
        ]
      },
      {
        "h": {
          "en": "Racing Toward What Earns It",
          "bn": "আযাব যা আনে, তার দিকে দৌড়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records the other side himself, with wa-qila, and it was said: why do you do that by which you deserve the punishment? He completes the sentence with a denial: la annahum iltamasu ta'jil al-'adhab, not that they sought to have the punishment hastened. On this reading nobody in the verse calls the punishment down. The evil is the conduct that leads to it, and the haste is the eagerness with which they did it. The same commentator who reported the dare also reports a reading that rules it out.",
            "bn": "অন্য পক্ষটিও কুরতুবী নিজেই লিখে রাখেন, ওয়া কীলা, আর বলা হয়েছে, এই শব্দে: তোমরা এমন কাজ কেন করছ, যার কারণে আযাবের যোগ্য হয়ে যাও? বাক্যটা তিনি শেষ করেন একটি অস্বীকৃতি দিয়ে: লা আন্নাহুমুলতামাসূ তা'জীলাল আযাব, এমন নয় যে তারা আযাব তাড়াতাড়ি চেয়েছিল। এ পাঠে আয়াতের কেউ আযাব ডেকে আনছে না। অকল্যাণ হলো সেই আচরণ, যা আযাবের দিকে নিয়ে যায়। আর তাড়াহুড়া হলো সে আচরণে তাদের আগ্রহ। যে তাফসীরকার চ্যালেঞ্জের কথা জানালেন, তিনিই এমন এক পাঠও জানালেন যা সেই চ্যালেঞ্জকে নাকচ করে।"
          },
          {
            "en": "Al-Muyassar takes this side without mentioning the other. Its gloss: why do you hurry to disbelief and the doing of evil deeds, which brings the punishment upon you, and put off faith and the doing of good deeds, which brings you the reward? The two words become deeds, and qabla becomes a matter of order: what a person brings forward and what he keeps postponing. Al-Qurtubi's own statement of the meaning, given just after Mujahid, runs close to it: why do you delay the faith that brings you reward, and put first the disbelief that requires penalty?",
            "bn": "মুয়াসসার অন্য পাঠের উল্লেখ না করেই এই পক্ষ নেয়। তার ব্যাখ্যা: কুফর আর গুনাহের কাজের দিকে তোমরা কেন ছুটে যাও, যা তোমাদের উপর আযাব টেনে আনে? আর ঈমান ও নেক আমল কেন পিছিয়ে রাখো, যা তোমাদের সওয়াব এনে দেয়? এখানে দুটি শব্দই হয়ে যায় আমল। আর কাবলা, আগে, শব্দটা হয়ে যায় ক্রমের প্রশ্ন: মানুষ কোনটা আগে টেনে আনে, কোনটা বারবার পেছায়। মুজাহিদের কথার ঠিক পরে কুরতুবী নিজে অর্থটা যেভাবে বলেন, তা এর খুব কাছাকাছি: যে ঈমান সওয়াব আনে তা কেন পিছিয়ে রাখো, আর যে কুফর শাস্তি অবধারিত করে তা কেন আগে বাড়াও?"
          },
          {
            "en": "As-Sa'di reads it the same way and sharpens it. His gloss runs: why do you rush to do evil deeds and covet them, before the good deeds by which your condition improves and your affairs of religion and of this world are set right? Then comes a clause the others do not have: wa-l-halu annahu la mujiba lakum, when nothing obliges you to go and do evil. On his account the haste is neither forced nor accidental. It is chosen, and chosen over the very deeds that would have set their own affairs right.",
            "bn": "সা'দী একই পথে পড়েন, তবে কথাটা আরও ধারালো করেন। তাঁর ব্যাখ্যায় প্রশ্নটা এই: নেক কাজের আগে কেন তোমরা গুনাহের কাজের দিকে ছুটে যাও, তার জন্য লালায়িত হও? অথচ নেক কাজ দিয়েই তোমাদের অবস্থা ভালো হয়, দ্বীন-দুনিয়ার কাজ ঠিক হয়ে যায়। তারপর এমন একটি বাক্যাংশ আসে, যা অন্যদের কাছে নেই: ওয়াল-হালু আন্নাহূ লা মূজিবা লাকুম, অথচ গুনাহের দিকে যেতে কোনো কিছুই তোমাদের বাধ্য করছে না। তাঁর বিবরণে তাড়াহুড়াটা চাপিয়ে দেওয়া নয়, হঠাৎ ঘটে যাওয়াও নয়। এটা বেছে নেওয়া। আর বেছে নেওয়া হয়েছে ঠিক সেই কাজগুলোর বদলে, যা তাদের নিজেদের অবস্থা ঠিক করে দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings Left Open",
          "bn": "দুই পাঠ, দুটিই খোলা"
        },
        "p": [
          {
            "en": "Set side by side, the two readings differ on what kind of thing the evil and the good are. On the first, they come to a people from Allah: punishment or affliction, or else mercy or well-being. On the second, they are what a people do: disbelief and sins, or faith and good deeds. Mujahid, at-Tabari, al-Baghawi and Ibn Kathir stand with the first; al-Muyassar and as-Sa'di with the second. Al-Qurtubi gives material for both and closes with a qila that denies the dare, without saying which he prefers. The question stays where he left it.",
            "bn": "দুটি পাঠ পাশাপাশি রাখলে দেখা যায়, মতভেদটা অকল্যাণ আর কল্যাণের ধরন নিয়ে। প্রথম পাঠে এ দুটি আল্লাহর পক্ষ থেকে কোনো জাতির উপর আসে: একদিকে আযাব বা বিপদ, অন্যদিকে রহমত বা নিরাপত্তা। দ্বিতীয় পাঠে এ দুটি মানুষের নিজের কাজ: কুফর আর গুনাহ, অথবা ঈমান আর নেক আমল। মুজাহিদ, তাবারী, বাগাভী ও ইবন কাসীর প্রথম পাঠের পক্ষে। মুয়াসসার আর সা'দী দ্বিতীয়টির পক্ষে। কুরতুবী দুই পক্ষেরই উপাদান দেন, শেষে আনেন এক কীলা, যা চ্যালেঞ্জের কথা নাকচ করে। কোনটা তাঁর পছন্দ, তা তিনি বলেন না। প্রশ্নটা এখানেও সেখানেই থাকল, যেখানে তিনি রেখে গেছেন।"
          },
          {
            "en": "The readings share more than they divide. Both keep the order that qabla builds into the verse: something good was already within reach, and the people reached past it. On the first they passed over mercy to call for the blow; on the second they passed over faith to rush into what brings it. The same phrase, bi-s-sayyi'ati qabla l-hasana, with the same verb, appears in 13:6, said of those who pressed the Prophet ﷺ, and that verse goes on to say both things: your Lord is the possessor of forgiveness for people despite their wrongdoing, and your Lord is severe in penalty.",
            "bn": "দুই পাঠের মিল অবশ্য অমিলের চেয়ে বেশি। কাবলা শব্দ আয়াতে যে ক্রম তৈরি করে, দুটি পাঠই তা ধরে রাখে: কল্যাণ আগে থেকেই হাতের নাগালে ছিল, আর মানুষগুলো তা ডিঙিয়ে অন্যদিকে হাত বাড়াল। প্রথম পাঠে তারা রহমত পাশ কাটিয়ে আঘাত ডেকে এনেছিল। দ্বিতীয় পাঠে তারা ঈমান পাশ কাটিয়ে সেই কাজে ছুটেছিল, যা আঘাত টেনে আনে। বিস-সাইয়্যিআতি কাবলাল হাসানাহ, এই একই কথা একই ক্রিয়ার সঙ্গে আছে ১৩:৬ আয়াতে। সেখানে কথাটা তাদের সম্পর্কে, যারা নবী ﷺ-কে তাড়া দিত। আর সে আয়াত এগিয়ে গিয়ে দুটো কথাই বলে: মানুষের যুলম সত্ত্বেও আপনার রব তাদের প্রতি ক্ষমাশীল, আবার আপনার রব শাস্তিদানেও কঠোর।"
          }
        ]
      },
      {
        "h": {
          "en": "From Lima to Lawla",
          "bn": "লিমা থেকে লাওলা"
        },
        "p": [
          {
            "en": "The second question changes its opening word. Lima asked why they did what they were doing; lawla asks why they do not do something else. At-Tabari, al-Qurtubi and al-Baghawi each gloss lawla with hal-la, why not, and al-Muyassar uses the same word. In every gloss the question asks for something still within their power. Ibn Kathir ties the two questions together: why do you call for the punishment and not ask Allah for His mercy? Wa-li-hadha qala, and that is why he said: why do you not seek Allah's forgiveness?",
            "bn": "দ্বিতীয় প্রশ্নের শুরুর শব্দটা বদলে যায়। লিমা জানতে চেয়েছিল, তারা যা করছে তা কেন করছে। লাওলা জানতে চায়, অন্য কাজটা কেন করছে না। তাবারী, কুরতুবী আর বাগাভী তিনজনই লাওলার অর্থ করেন হাল্লা দিয়ে, মানে কেন নয়। মুয়াসসারও একই শব্দ ব্যবহার করে। প্রতিটি ব্যাখ্যায় প্রশ্নটা এমন কিছু চায়, যা তখনো তাদের সাধ্যের মধ্যে। ইবন কাসীর দুই প্রশ্নকে এক সুতোয় বাঁধেন: তোমরা আযাব ডাকছ কেন, আল্লাহর কাছে তাঁর রহমত চাইছ না কেন? ওয়া লিহাযা কালা, আর এজন্যই তিনি বললেন: আল্লাহর কাছে ক্ষমা চাও না কেন?"
          },
          {
            "en": "What would the istighfar be? The commentators tie it to repentance, not to a phrase on the tongue alone. At-Tabari: why do you not turn in repentance to Allah from your disbelief? Al-Qurtubi: repent to Allah from shirk. Al-Baghawi: by repentance from your disbelief. As-Sa'di names two parts: that you repent of your shirk and your disobedience, and call on Him to forgive you. Al-Muyassar sets asking forgiveness and repenting side by side and adds one word, ibtida'an, at the very outset. Read beside the first question, that word can be heard reversing its order: forgiveness first, where they had put the evil first.",
            "bn": "এখানে ইস্তিগফার মানে কী? তাফসীরকারেরা একে তওবার সঙ্গে বাঁধেন, শুধু মুখের একটা বাক্যের সঙ্গে নয়। তাবারী: তোমাদের কুফর থেকে আল্লাহর দিকে তওবা করে ফেরো না কেন? কুরতুবী: শিরক থেকে আল্লাহর কাছে তওবা করো। বাগাভী: তোমাদের কুফর থেকে তওবার মাধ্যমে। সা'দী দুটি অংশের কথা বলেন: শিরক আর নাফরমানি থেকে তওবা করা, আর তাঁকে ডেকে ক্ষমা চাওয়া। মুয়াসসার ক্ষমা চাওয়া আর তওবা পাশাপাশি রাখে, তারপর একটি শব্দ যোগ করে: ইবতিদাআন, একেবারে শুরুতেই। প্রথম প্রশ্নের পাশে রেখে পড়লে শব্দটা যেন ক্রমটা উল্টে দেয়। তারা আগে রেখেছিল অকল্যাণকে, এখানে আগে রাখা হলো ক্ষমাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Great Crime, Still Pardoned",
          "bn": "বড় অপরাধ, তবু ক্ষমা"
        },
        "p": [
          {
            "en": "At-Tabari spells out what the forgiveness would reach. Repentance, in his paraphrase, would be met thus: fa-yaghfira lakum rabbukum 'azima jurmikum, so that your Lord forgives you your great crime, pardoning you His punishment of you for the great sin you have committed. He calls the sin great twice and does not soften it, and in the same sentence says forgiveness reaches it. On the first reading, the punishment they were hurrying is the very thing he says would be waived. On the second, it is what their deeds were earning, and the same pardon would cover it.",
            "bn": "ক্ষমা কতদূর পৌঁছাবে, তাবারী তা খুলে বলেন। তাঁর ব্যাখ্যায় তওবার জবাব আসত এভাবে: ফা-ইয়াগফিরা লাকুম রব্বুকুম আযীমা জুরমিকুম, যাতে তোমাদের রব তোমাদের বিরাট অপরাধ ক্ষমা করেন। আর যে মহা অন্যায় তোমরা করেছ, তার শাস্তি থেকে তোমাদের রেহাই দেন। গুনাহটাকে তিনি দুবার বড় বলেন, একটুও হালকা করেন না। আবার একই বাক্যে বলেন, ক্ষমা সেখানেও পৌঁছায়। প্রথম পাঠে, যে আযাবের জন্য তারা তাড়াহুড়া করছিল, তাবারী বলছেন সেটাই মাফ হয়ে যেত। দ্বিতীয় পাঠে সেটাই তাদের কাজের অর্জিত পাওনা, আর সেই ক্ষমা তাকেও ঢেকে দিত।"
          },
          {
            "en": "Then la'allakum turhamun. At-Tabari: that your Lord may have mercy on you through your seeking His forgiveness from your disbelief. Al-Qurtubi: li-kay turhamu, so that you may be shown mercy, adding only that the phrase has been discussed earlier. Al-Muyassar renders it raja'a an turhamu, in hope of being shown mercy. The first two state the mercy as the aim of the istighfar; al-Muyassar keeps it as a hope. Salih's call in Hud has the same pairing in a fuller form: so ask forgiveness of Him, then repent to Him; indeed, my Lord is near and responsive (11:61).",
            "bn": "তারপর লাআল্লাকুম তুরহামূন। তাবারী: যাতে তোমাদের কুফর থেকে তাঁর কাছে ক্ষমা চাওয়ার কারণে তোমাদের রব তোমাদের উপর রহম করেন। কুরতুবী: লিকাই তুরহামূ, যাতে তোমাদের উপর রহম করা হয়। সঙ্গে শুধু এটুকু যোগ করেন যে কথাটা আগেই আলোচিত হয়েছে। মুয়াসসার অর্থ করে রাজাআন আন তুরহামূ, রহমতের আশায়। প্রথম দুজন রহমতকে ইস্তিগফারের লক্ষ্য হিসেবে বলেন, মুয়াসসার রাখে আশা হিসেবে। সূরা হূদে সালিহ (আঃ)-এর ডাকেও এই জোড়া আছে, আরও পূর্ণ রূপে: তাঁর কাছে ক্ষমা চাও, তারপর তাঁর দিকে তওবা করে ফেরো; নিশ্চয়ই আমার রব কাছে আছেন, ডাকে সাড়া দেন (১১:৬১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Near to Those Who Do Good",
          "bn": "রহমত সৎকর্মশীলদের কাছে"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment with a reason. Fa-inna rahmata Allahi ta'ala qaribun mina l-muhsinin, wa-t-ta'ibu mina dh-dhunubi huwa mina l-muhsinin: for Allah's mercy is near to the doers of good, and the one who repents of sins is among the doers of good. The first half uses the words of 7:56, which ends: indeed, the mercy of Allah is near to the doers of good. As-Sa'di does not cite that verse here; the wording is simply the same. His second half supplies the link this verse needs: repenting is itself counted as doing good.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন একটি কারণ দেখিয়ে: ফা-ইন্না রহমাতাল্লাহি তাআলা কারীবুম মিনাল মুহসিনীন, ওয়াত-তাইবু মিনায-যুনূবি হুয়া মিনাল মুহসিনীন। অর্থাৎ আল্লাহর রহমত সৎকর্মশীলদের কাছে, আর যে গুনাহ থেকে তওবা করে, সেও সৎকর্মশীলদের একজন। প্রথম অংশটা বলা হয়েছে ৭:৫৬ আয়াতের শব্দেই, যার শেষে আছে: নিশ্চয়ই আল্লাহর রহমত সৎকর্মশীলদের নিকটবর্তী। সা'দী এখানে আয়াতটির উল্লেখ করেন না, শব্দগুলো কেবল একই। দ্বিতীয় অংশে তিনি সেই যোগসূত্রটা দেন, যা এ আয়াতের দরকার: তওবা করাটাই সৎকর্ম হিসেবে গণ্য।"
          },
          {
            "en": "That gives the verse a turn the quarrel seemed to rule out. On al-Muyassar's account the words were said to the disbelieving party; on al-Qurtubi's report, to people saying bring us the punishment. Yet the same breath that names their haste tells them how near mercy stands, and what single step would place them among those it is near to. In a story that moves on to a night plot and ends in empty houses, the door Salih (AS) held open in this verse was one every listener could still have walked through.",
            "bn": "এতে আয়াতটা এমন এক দিকে মোড় নেয়, ঝগড়ার মধ্যে যা অসম্ভব মনে হচ্ছিল। মুয়াসসারের বিবরণে কথাগুলো বলা হয়েছিল কাফির দলকে। কুরতুবীর বর্ণনায় তাদেরকে, যারা বলছিল আযাব নিয়ে এসো। তবু যে নিঃশ্বাসে তাদের তাড়াহুড়ার কথা উঠল, সেই নিঃশ্বাসেই তাদের জানানো হলো রহমত কত কাছে। জানানো হলো, কোন একটি পদক্ষেপ তাদের সেই মানুষদের দলে তুলে দেবে, যাদের কাছে রহমত থাকে। এ কাহিনি এগিয়ে যায় রাতের ষড়যন্ত্রের দিকে, শেষ হয় জনশূন্য ঘরবাড়িতে। তবু এ আয়াতে সালিহ (আঃ) যে দরজা খোলা রেখেছিলেন, শ্রোতাদের প্রত্যেকেই তখনো তা দিয়ে ঢুকতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamud Then, the Reader Now",
          "bn": "তখন সামূদ, এখন পাঠক"
        },
        "p": [
          {
            "en": "Their reply is the next verse, 27:47: they said, we see an ill omen in you and in those with you. He said, your omen is with Allah; rather, you are a people being tested. The offer of forgiveness was answered with talk of an omen, and the passage then moves on to the nine men of 27:48 and to the plan and counter-plan of 27:50. None of the commentaries fetched for 27:46 attaches a hadith to it, and none is offered here.",
            "bn": "তাদের জবাব পরের আয়াতে, ২৭:৪৭: তারা বলল, আমরা তোমাকে আর তোমার সঙ্গীদের অশুভ লক্ষণ মনে করি। তিনি বললেন, তোমাদের অশুভ লক্ষণ আল্লাহর কাছে; বরং তোমরা এমন এক জাতি, যাদের পরীক্ষা করা হচ্ছে। ক্ষমার প্রস্তাবের জবাব এল অশুভ লক্ষণের কথা দিয়ে। তারপর বিবরণ এগিয়ে যায় ২৭:৪৮ আয়াতের নয়জনের দিকে, আর ২৭:৫০ আয়াতের চক্রান্ত ও পাল্টা কৌশলের দিকে। ২৭:৪৬ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হলো না।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: Salih (AS) speaking to the deniers among Thamud, a people long past. It licenses nothing against any living person or community, and it gives no reader the right to decide who today is hastening the evil, or to call anyone else Thamud. Its two questions are put to whoever hears them. The only place a reader is entitled to bring them down is on himself, and both readings of the first question make that easy to do.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: বহু আগের জাতি সামূদের অস্বীকারকারীদের সঙ্গে সালিহ (আঃ)-এর কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কে অকল্যাণ ডেকে আনছে, তা ঠিক করার অধিকার কোনো পাঠককে এটি দেয় না। অন্য কাউকে সামূদ বলে ডাকার অধিকারও দেয় না। আয়াতের দুটি প্রশ্ন যে শোনে, তার জন্যই। পাঠক প্রশ্ন দুটি কেবল নিজের উপর রাখতে পারেন, আর প্রথম প্রশ্নের দুই পাঠই সে কাজ সহজ করে দেয়।"
          },
          {
            "en": "On the first reading the haste is a dare, and a dare can be quiet: I will believe it when I see it; if it is coming, let it come. On the second it is commoner still: hurrying to a wrong that, in as-Sa'di's words, nothing obliges, while the good that would set life right waits for later. The second question answers both. It asks for forgiveness now, with repentance behind it, and it names a mercy that is near, not far, to whoever turns back.",
            "bn": "প্রথম পাঠে তাড়াহুড়াটা এক চ্যালেঞ্জ, আর চ্যালেঞ্জ চুপচাপও হতে পারে: দেখলে তবে বিশ্বাস করব; আসার হলে আসুক। দ্বিতীয় পাঠের চেহারা আরও চেনা: এমন গুনাহর দিকে দৌড়, সা'দীর ভাষায় যার জন্য কিছুই বাধ্য করে না। আর যে নেক কাজ জীবন ঠিক করে দিত, তা পড়ে থাকে পরের জন্য। দ্বিতীয় প্রশ্ন দুটিরই জবাব। সে এখনই ক্ষমা চাইতে বলে, পেছনে তওবা নিয়ে। আর যে রহমতের কথা বলে, তা দূরে নয়, যে ফিরে আসে তার কাছেই।"
          }
        ]
      }
    ]
  },
  "27:48-49": {
    "sections": [
      {
        "h": {
          "en": "Nine Men in Salih's City",
          "bn": "সালিহের শহরে নয়জন"
        },
        "p": [
          {
            "en": "Wa-kana fi l-madinati tis'atu rahtin yufsiduna fi l-ardi wa-la yuslihun: and in the city were nine men who spread corruption in the land and did not set things right. Then 27:49 gives their own words: swear to each other by Allah that we will fall on him and his household by night, then tell his next of kin that we did not witness the destruction of his household, and we are truthful. The two verses are read together here because in the second, the men of the first are speaking.",
            "bn": "ওয়া কানা ফিল মাদীনাতি তিস'আতু রাহতিন ইউফসিদূনা ফিল আরদি ওয়া লা ইউসলিহূন: আর সেই শহরে ছিল নয়জন লোক, যারা দেশে ফাসাদ ছড়াত, কিছুই ঠিক করত না। পরের আয়াত ২৭:৪৯ শোনায় তাদের নিজেদের কথা: তোমরা আল্লাহর নামে একে অপরের কাছে কসম খাও, আমরা রাতে তাঁর আর তাঁর পরিবারের উপর হামলা করব। তারপর তাঁর অভিভাবককে বলব, তাঁর পরিবার যখন ধ্বংস হয়, আমরা সেখানে ছিলাম না, আর আমরা সত্যই বলছি। দুটি আয়াত এখানে একসঙ্গে পড়া হচ্ছে, কারণ দ্বিতীয়টিতে কথা বলছে প্রথম আয়াতের সেই লোকেরাই।"
          },
          {
            "en": "The story of Thamud opened three verses earlier. In 27:45 Salih (AS) called his people to worship Allah and they split into two quarrelling parties; in 27:47 they called him and those with him a bad omen. Now the view narrows from a whole people to a handful. At-Tabari names the city as Salih's city, the Hijr of Thamud. Al-Muyassar places al-Hijr in the north-west of the Arabian Peninsula, while Ma'arif al-Qur'an calls Hijr a well-known city of Syria, and al-Qurtubi relays from al-Mawardi that it lay in the land of al-Sham.",
            "bn": "সামূদের কাহিনি শুরু হয়েছে তিনটি আয়াত আগে। ২৭:৪৫ আয়াতে সালিহ (আঃ) তাঁর কওমকে আল্লাহর ইবাদতের দিকে ডাকলেন, আর তারা দুই দলে ভাগ হয়ে বিবাদে জড়াল। ২৭:৪৭ আয়াতে তারা তাঁকে আর তাঁর সঙ্গীদের অশুভ লক্ষণ বলে দিল। এবার দৃষ্টি গোটা জাতি থেকে সরে আসে হাতে গোনা কয়েকজনের উপর। তাবারী শহরটির পরিচয় দেন সালিহের শহর, সামূদের হিজর বলে। মুয়াসসার হিজরকে রাখে আরব উপদ্বীপের উত্তর-পশ্চিমে। মাআরিফুল কুরআন আবার হিজরকে বলে শামের এক পরিচিত শহর, আর কুরতুবী মাওয়ার্দী থেকে উদ্ধৃত করেন যে তা ছিল শাম অঞ্চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raht: A Chief and His Band",
          "bn": "রাহত: সর্দার আর তার দল"
        },
        "p": [
          {
            "en": "Tis'atu rahtin. Ibn Kathir glosses it as nine nafar, nine persons; at-Tabari as nine anfus, nine souls; al-Muyassar simply as nine men. Yet raht is not the ordinary word for an individual. Al-Qurtubi explains that raht is a name for a group, and draws the consequence: it is as if they were chiefs, each of whom had a band, a raht, following him. Ma'arif al-Qur'an agrees: each had his own following, so nine groups.",
            "bn": "তিস'আতু রাহতিন। ইবন কাসীর এর ব্যাখ্যা দেন নয় নাফার, অর্থাৎ নয়জন মানুষ। তাবারী বলেন নয়টি প্রাণ, আর মুয়াসসার সোজা বলে নয়জন পুরুষ। কিন্তু রাহত শব্দটা সাধারণত একজন ব্যক্তিকে বোঝায় না। কুরতুবী জানান, রাহত মানে একটা দল। সেখান থেকে তিনি সিদ্ধান্ত টানেন: তারা যেন একেকজন সর্দার ছিল, আর প্রত্যেকের পেছনে ছিল নিজের একটা দল, একটা রাহত। মাআরিফুল কুরআনও একমত: প্রত্যেকের আলাদা অনুসারী ছিল, তাই নয়টি দল।"
          },
          {
            "en": "Who were they in the town? Al-Qurtubi and al-Baghawi both call them sons of the nobles of Thamud. Al-Qurtubi adds from ad-Dahhak that these nine were the great men of the city, and concludes that what the verse requires is what ad-Dahhak and others said: they were among the most prominent of the people, the best provided and the wealthiest, and people of disbelief and many sins. Ma'arif al-Qur'an says they were known as the chiefs of Hijr. These are not drifters at the edge of town; they stand at its centre.",
            "bn": "শহরে তাদের অবস্থান কী ছিল? কুরতুবী আর বাগাভী দুজনেই বলেন, তারা ছিল সামূদের অভিজাতদের সন্তান। কুরতুবী দাহহাক থেকে যোগ করেন, এই নয়জন ছিল শহরের সবচেয়ে বড় মানুষ। তারপর তিনি সিদ্ধান্ত দেন, আয়াত থেকে যা অবশ্যই বোঝা যায় তা দাহহাক ও অন্যদের কথাই: তারা ছিল কওমের সবচেয়ে গণ্যমান্য, সবচেয়ে সম্পদশালী, আর কুফর ও অজস্র গুনাহে ডুবে থাকা লোক। মাআরিফুল কুরআন বলে, তারা হিজরের সর্দার হিসেবে পরিচিত ছিল। এরা শহরের কিনারায় ঘুরে বেড়ানো ভবঘুরে নয়, এরা দাঁড়িয়ে আছে শহরের ঠিক মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why These Nine Are Singled Out",
          "bn": "কেন আলাদা করে এই নয়জন"
        },
        "p": [
          {
            "en": "At-Tabari raises the question himself. Every disbeliever is a corrupter in the land, so why does Allah single out these nine with that description? Because, as has reached us, he answers, they were the ones who strove to hamstring the she-camel, helped one another in it, and swore an alliance to kill Salih from among all the people of Thamud. Their corruption, he says, was their disbelief in Allah and their disobedience to Him. What set them apart from the rest was that they led the deed.",
            "bn": "প্রশ্নটা তাবারী নিজেই তোলেন। প্রত্যেক কাফিরই তো দেশে ফাসাদকারী, তাহলে আল্লাহ এই নয়জনকে আলাদা করে এ বিশেষণ দিলেন কেন? তাঁর জবাব, আমাদের কাছে যা পৌঁছেছে সে অনুযায়ী, এরাই উটনীকে মেরে ফেলার চেষ্টায় নেমেছিল, এ কাজে একে অপরকে সাহায্য করেছিল, আর গোটা সামূদ জাতির মধ্য থেকে এরাই সালিহকে হত্যার শপথে জোট বেঁধেছিল। তাদের ফাসাদ বলতে তিনি বোঝান আল্লাহর সঙ্গে কুফর আর তাঁর নাফরমানি। বাকিদের থেকে তাদের আলাদা করেছে একটাই জিনিস: কাজটায় নেতৃত্ব দিয়েছিল তারাই।"
          },
          {
            "en": "Ibn Kathir comes at it from another side. These men prevailed over the affairs of Thamud because they were its great ones and its heads, and they called their people to misguidance, disbelief and the denial of Salih. From al-'Awfi he relays Ibn 'Abbas: these are the ones who hamstrung the she-camel, which Ibn Kathir explains as meaning that it came from their opinion and their counsel. The hand that struck belonged to one man, Qudar ibn Salif, whom al-Baghawi calls their head. That part of the story is told at 54:29 and 91:12.",
            "bn": "ইবন কাসীর বিষয়টা দেখেন আরেক দিক থেকে। সামূদের সব ব্যাপারে এদের কথাই চলত, কারণ এরাই ছিল জাতির বড় মানুষ ও মাথা। কওমকে তারা ডাকত গোমরাহি, কুফর আর সালিহকে মিথ্যা বলার দিকে। আওফীর সূত্রে তিনি ইবন আব্বাসের কথা আনেন: উটনীকে যারা মেরেছিল, তারা এরাই। ইবন কাসীর এর অর্থ খুলে বলেন, কাজটা হয়েছিল তাদেরই মত আর পরামর্শে। আঘাত হেনেছিল একজনের হাত, কুদার ইবন সালিফের, যাকে বাগাভী বলেন তাদের সর্দার। কাহিনির সে অংশ এসেছে ৫৪:২৯ ও ৯১:১২ আয়াতে।"
          },
          {
            "en": "The commentators also try to name the nine. Ibn Kathir gives one list through as-Suddi, ascribed to Ibn 'Abbas. Al-Qurtubi sets out several more, from al-Ghaznawi, from Ibn Ishaq, from Wahb ibn Munabbih by way of az-Zamakhshari, and from al-Mawardi, and they do not agree. He quotes as-Suhayli saying that such naming cannot be pinned down by any report and is offered as conjecture. Only Qudar ibn Salif appears in every list. The names are left out here; the Qur'an gives a number and a deed.",
            "bn": "তাফসীরকারেরা এই নয়জনের নামও বলার চেষ্টা করেছেন। ইবন কাসীর সুদ্দীর সূত্রে ইবন আব্বাসের নামে একটা তালিকা দেন। কুরতুবী আরও কয়েকটা তালিকা আনেন: গাযনাবী থেকে, ইবন ইসহাক থেকে, যামাখশারীর মাধ্যমে ওয়াহব ইবন মুনাব্বিহ থেকে, আর মাওয়ার্দী থেকে। তালিকাগুলো একটা আরেকটার সঙ্গে মেলে না। কুরতুবী সুহাইলীর কথা উদ্ধৃত করেন যে এসব নাম কোনো বর্ণনা দিয়ে নিশ্চিত করা যায় না, এগুলো অনুমান। শুধু কুদার ইবন সালিফের নাম আছে প্রতিটি তালিকায়। তাই নামগুলো এখানে রাখা হলো না। কুরআন দিয়েছে একটা সংখ্যা আর একটা কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoiling Without Ever Mending",
          "bn": "ভাঙে, কিন্তু জোড়া দেয় না"
        },
        "p": [
          {
            "en": "Yufsiduna fi l-ardi wa-la yuslihun. As-Sa'di reads the pairing as a full portrait: corruption in the land was their description, and they had neither the intention nor the act of setting anything right. Al-Muyassar puts it in a line: their concern was corruption with nothing of good mixed into it. A person can do harm and still repair some of it. These men are described as having no mending side at all, and that is why the verse needs both halves.",
            "bn": "ইউফসিদূনা ফিল আরদি ওয়া লা ইউসলিহূন। সা'দী এই জোড়াকে পড়েন এক পূর্ণ ছবি হিসেবে: দেশে ফাসাদ ছড়ানোই ছিল তাদের পরিচয়, আর কিছু শোধরানোর না ছিল নিয়ত, না ছিল কাজ। মুয়াসসার এক বাক্যে বলে: তাদের কাজই ছিল এমন ফাসাদ, যার সঙ্গে ভালোর ছিটেফোঁটাও মেশানো নেই। মানুষ ক্ষতি করেও কিছুটা মেরামত করতে পারে। এদের বর্ণনায় মেরামতের দিকটাই নেই, তাই আয়াতের দুটি অংশই দরকার।"
          },
          {
            "en": "As-Sa'di then gives the corruption its content. They had readied themselves to oppose Salih, to attack his religion and to call their people to do the same. He quotes here Salih's own warning from 26:150 to 26:152: so fear Allah and obey me, and do not obey the command of the extravagant, who spread corruption in the land and do not reform. The closing words are the very ones of this verse, so the earlier warning and this portrait describe men of the same stamp.",
            "bn": "এরপর সা'দী ফাসাদের ভেতরের কথাটা বলেন। তারা সালিহের বিরোধিতা করতে, তাঁর দ্বীনকে আক্রমণ করতে আর কওমকেও সেদিকে ডাকতে কোমর বেঁধে নেমেছিল। এখানে তিনি উদ্ধৃত করেন ২৬:১৫০ থেকে ২৬:১৫২ আয়াতে সালিহের নিজের সতর্কবাণী: অতএব আল্লাহকে ভয় করো আর আমার আনুগত্য করো। সীমালঙ্ঘনকারীদের হুকুম মেনো না, যারা দেশে ফাসাদ ছড়ায় আর সংশোধন করে না। শেষ কথাগুলো হুবহু এই আয়াতের কথা। আগের সতর্কবাণী আর এখানকার ছবি একই ধাঁচের মানুষের কথা বলে।"
          },
          {
            "en": "Others look for the corruption in deeds. 'Ata and Sa'id ibn al-Musayyib, as Ibn Kathir and al-Qurtubi relay, found it in clipping coins, a detail the commentary on 27:52 has already taken up. Ibn Kathir also points to a narration in Abu Dawud about breaking coins; it concerns coinage in general, not this verse, and Abu Dawud gives it no grading. Al-Qurtubi notes a view, introduced with \"it is said\", that their corruption was tracking people's private faults and not covering them. Ibn Kathir's summary takes in all of it: corruption by every road they could reach.",
            "bn": "কেউ কেউ ফাসাদ খুঁজেছেন নির্দিষ্ট কাজে। ইবন কাসীর ও কুরতুবীর বর্ণনায় আতা আর সাঈদ ইবনুল মুসাইয়িব তা পেয়েছেন মুদ্রা কেটে নেওয়ার মধ্যে। এ প্রসঙ্গ ২৭:৫২ আয়াতের আলোচনায় আগেই এসেছে। ইবন কাসীর মুদ্রা ভাঙা নিয়ে আবু দাউদের একটি বর্ণনার দিকেও ইঙ্গিত করেন। সেটা সাধারণভাবে মুদ্রা নিয়ে, এই আয়াত নিয়ে নয়, আর আবু দাউদ এর কোনো মান উল্লেখ করেননি। কুরতুবী 'বলা হয়' বলে একটা মত আনেন: তাদের ফাসাদ ছিল মানুষের গোপন দোষ খুঁজে বেড়ানো আর তা ঢেকে না রাখা। ইবন কাসীরের সারকথায় সবই আছে: যে পথে পারত, সে পথেই তারা ফাসাদ ছড়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Taken in His Name",
          "bn": "তাঁরই নামে কসম"
        },
        "p": [
          {
            "en": "Qalu taqasamu billah. At-Tabari explains it as: make a sworn alliance by Allah, O people, let each of you swear to the other. Al-Muyassar says the same, that each should swear to the others. As-Sa'di frames it as the outcome of everything before: they kept on in that ugly state until, out of their enmity, each swore to the other. Al-Baghawi gives tahalafu, they made a pact, and tawathaqu, they bound themselves by covenant. The form is mutual. Every man's oath ties him to the rest.",
            "bn": "কালূ তাকাসামূ বিল্লাহ। তাবারী এর ব্যাখ্যা দেন এভাবে: হে লোকেরা, আল্লাহর নামে শপথ করে জোট বাঁধো, তোমাদের প্রত্যেকে অন্যের কাছে কসম খাও। মুয়াসসারও তাই বলে: প্রত্যেকে বাকিদের কাছে কসম খাবে। সা'দী একে দেখেন আগের সবকিছুর পরিণতি হিসেবে। সেই জঘন্য অবস্থায় তারা লেগেই ছিল, শেষে শত্রুতার তাড়নায় একে অপরের কাছে কসম খেল। বাগাভী অর্থ দেন তাহালাফূ, তারা চুক্তি করল, আর তাওয়াসাকূ, তারা অঙ্গীকারে নিজেদের বেঁধে নিল। কসমটা পারস্পরিক। প্রত্যেকের শপথ তাকে বাকিদের সঙ্গে বেঁধে রাখে।"
          },
          {
            "en": "The grammar allows two readings, which at-Tabari, al-Qurtubi and al-Baghawi all set out. Taqasamu may be a command, one man telling the rest: swear. Or it may be a past verb describing their state: they spoke, having sworn together. For the second, at-Tabari and al-Qurtubi cite the reading of 'Abdullah, which runs straight on from wa-la yuslihuna to taqasamu billah with no qalu. The verb after it is read by most with nun, we will attack him; al-Qurtubi gives Hamza and al-Kisa'i with ta, the plotters addressing one another. At-Tabari holds all correct and prefers the nun.",
            "bn": "ব্যাকরণে দুই রকম পড়া চলে, তাবারী, কুরতুবী ও বাগাভী তিনজনই তা দেখিয়েছেন। তাকাসামূ হতে পারে আদেশ: একজন বাকিদের বলছে, কসম খাও। আবার হতে পারে অতীত কালের ক্রিয়া, যা তাদের অবস্থা বোঝায়: তারা একসঙ্গে কসম খেয়ে বলল। দ্বিতীয় অর্থের পক্ষে তাবারী ও কুরতুবী আবদুল্লাহর কিরাআত দেখান, যেখানে কালূ শব্দটি নেই, ওয়া লা ইউসলিহূনের পরেই সরাসরি তাকাসামূ বিল্লাহ। পরের ক্রিয়াটি বেশিরভাগ পড়েন নূন দিয়ে, আমরা তাঁর উপর হামলা করব। কুরতুবী জানান, হামযা ও কিসাঈ পড়েছেন তা দিয়ে, যেন চক্রান্তকারীরা একে অপরকে সম্বোধন করছে। তাবারী সবগুলোকে শুদ্ধ মানেন, তবে নূনের পড়াই তাঁর পছন্দ।"
          },
          {
            "en": "However it is parsed, the oath is by Allah. Men whom at-Tabari describes as disbelieving in Allah and disobeying Him still reached for His name when they needed a bond strong enough to hold a killing together. The commentaries fetched for these verses do not stop on this, so it is offered as a reflection, not as anyone's reported reading. The name that should have halted their hands became the seal on their plan. An oath does not clean what it is sworn to; it only shows how firmly a person has chosen it.",
            "bn": "যেভাবেই পড়া হোক, কসমটা আল্লাহর নামে। তাবারী যাদের বর্ণনা দেন আল্লাহর সঙ্গে কুফরকারী ও তাঁর নাফরমান হিসেবে, একটা খুনকে বেঁধে রাখার মতো শক্ত বন্ধনের দরকার পড়তেই তারা হাত বাড়াল তাঁরই নামের দিকে। এ আয়াতগুলোর যেসব তাফসীর এখানে দেখা হয়েছে, সেগুলো এ বিষয়ে থামেনি। তাই কথাটা এখানে ভাবনা হিসেবেই রাখা হলো, কারও বর্ণিত ব্যাখ্যা হিসেবে নয়। যে নাম তাদের হাত থামিয়ে দেওয়ার কথা, সেটাই হয়ে গেল তাদের ছকের সিলমোহর। কসম কোনো কাজকে পবিত্র করে না। শুধু দেখিয়ে দেয়, মানুষ কতটা পাকাপোক্তভাবে সে কাজ বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bayat, the Strike by Night",
          "bn": "বায়াত, রাতের হানা"
        },
        "p": [
          {
            "en": "La-nubayyitannahu wa-ahlahu. Al-Qurtubi defines al-bayat as taking an enemy by surprise at night; al-Baghawi glosses it as killing him by night. Ibn Kathir adds ghilatan, by stealth, and in his reading the pact was that whoever met the Prophet Salih at night would kill him. Wa-ahlahu, and his household: al-Baghawi takes it as his people who had believed with him. The target was not one man but the small community of faith around him.",
            "bn": "লানুবাইয়িতান্নাহূ ওয়া আহলাহূ। কুরতুবীর সংজ্ঞায় বায়াত মানে রাতে শত্রুর উপর অতর্কিতে চড়াও হওয়া। বাগাভী বলেন, রাতে তাঁকে হত্যা করা। ইবন কাসীর যোগ করেন গীলাতান, চুপিসারে। তাঁর ব্যাখ্যায় চুক্তি ছিল, রাতে আল্লাহর নবী সালিহকে যে পাবে, সে-ই তাঁকে মেরে ফেলবে। ওয়া আহলাহূ, আর তাঁর পরিবার: বাগাভী এর অর্থ নেন তাঁর সেই লোকজন, যারা তাঁর সঙ্গে ঈমান এনেছিল। নিশানা তাই একজন মানুষ নয়, তাঁকে ঘিরে থাকা ঈমানদারদের ছোট্ট দলটি।"
          },
          {
            "en": "Ibn Ishaq's report, which at-Tabari and Ibn Kathir both carry, gives the nine's reasoning after the she-camel was killed: if Salih is truthful about the punishment due after three days, we hasten him before us; if he is lying, we send him after his camel. The report adds that they came by night and angels struck them with stones; Mujahid says they never reached him before they and their people perished. How the plot was answered belongs to 27:50 and 27:51, and the cave report to the commentary on 27:52.",
            "bn": "ইবন ইসহাকের একটা বর্ণনা তাবারী ও ইবন কাসীর দুজনেই এনেছেন। উটনী মেরে ফেলার পর নয়জনের যুক্তি ছিল এই: তিনটি দিন পার হলে আযাব আসার কথায় সালিহ যদি সত্যবাদী হয়, তবে তার আগেই আমরা তাকে শেষ করব। আর মিথ্যাবাদী হলে তাকে তার উটনীর কাছে পাঠিয়ে দেব। বর্ণনায় আছে, তারা রাতে এলে ফেরেশতারা তাদের পাথর মেরে শেষ করে দেন। মুজাহিদ বলেন, তাঁর কাছে পৌঁছানোর আগেই তারা আর তাদের কওম সবাই ধ্বংস হয়ে যায়। চক্রান্তের জবাব কীভাবে এল, তা ২৭:৫০ ও ২৭:৫১ আয়াতের বিষয়। গুহার বর্ণনাটি এসেছে ২৭:৫২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Truthful on a Technicality",
          "bn": "কৌশলে সাজানো সত্য"
        },
        "p": [
          {
            "en": "Thumma la-naqulanna li-waliyyihi. The wali, al-Qurtubi explains, is Salih's kin who hold the right over his blood; al-Baghawi calls him the guardian of his blood, al-Muyassar the avenger of blood from among his relatives and Ibn Kathir his near kinsmen. The plan assumes a family will rise to claim the killing and prepares the answer in advance: ma shahidna mahlika ahlihi, we were not present at the destruction of his household. Al-Qurtubi and al-Baghawi add the unspoken rest: and we do not know who killed him.",
            "bn": "সুম্মা লানাকূলান্না লিওয়ালিয়্যিহী। কুরতুবী বলেন, এই ওয়ালী মানে সালিহের সেই আত্মীয়েরা, যাদের হাতে তাঁর রক্তের দাবির অধিকার। বাগাভী বলেন তাঁর রক্তের অভিভাবক, মুয়াসসার বলে আত্মীয়দের মধ্যে যে রক্তের দাবিদার, আর ইবন কাসীর বলেন তাঁর নিকটাত্মীয়েরা। ছকটা ধরে নিয়েছে, পরিবারের কেউ না কেউ খুনের বিচার চাইতে দাঁড়াবে। তাই জবাব আগেই তৈরি: মা শাহিদনা মাহলিকা আহলিহী, তাঁর পরিবার যখন ধ্বংস হয়, আমরা সেখানে ছিলাম না। কুরতুবী আর বাগাভী না বলা বাকিটুকু জুড়ে দেন: আর কে তাঁকে মেরেছে, তা আমরা জানি না।"
          },
          {
            "en": "Wa-inna la-sadiqun. At-Tabari makes the claim precise: we are truthful that we did not witness the destruction of his household. As-Sa'di says that when the guardian rose against them and accused them, they would deny it, reject it and swear that they were truthful. Ma'arif al-Qur'an draws out the device inside it. In the dark no one could know who had killed whom, so they could deny the killing and deny knowing the killer, and count themselves as having spoken the truth.",
            "bn": "ওয়া ইন্না লাসাদিকূন। তাবারী দাবিটাকে নির্দিষ্ট করে দেন: আমরা সত্যবাদী এই অর্থে যে তাঁর পরিবারের ধ্বংস আমরা চোখে দেখিনি। সা'দী বলেন, অভিভাবক যখন দাঁড়িয়ে তাদের বিরুদ্ধে অভিযোগ আনবে, তারা অস্বীকার করবে, উড়িয়ে দেবে, আর কসম খেয়ে বলবে, আমরা সত্য বলছি। মাআরিফুল কুরআন এর ভেতরের কৌশলটা খুলে দেখায়। অন্ধকারে কে কাকে মেরেছে, কেউ জানতে পারত না। তাই তারা হত্যার কথা অস্বীকার করতে পারত, খুনিকে চেনার কথাও অস্বীকার করতে পারত, আর ভাবতে পারত যে তারা সত্যই বলেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an then makes an observation of its own. Men given over to disbelief, killing and plunder were still careful not to be caught in a lie, and it takes this as a sign of how grave the sin of falsehood is, that even the doers of heinous crimes shun it for their self-respect. It also asks why the wali himself was to be spared, and offers two possibilities: an heir by lineage who sided with them, or a believer of standing whose killing could spark an uprising. It closes: Allah knows best.",
            "bn": "এরপর মাআরিফুল কুরআন নিজের একটা পর্যবেক্ষণ দেয়। কুফর, হত্যা আর লুটপাটে ডুবে থাকা লোকেরাও খেয়াল রাখছিল, যেন মিথ্যায় ধরা না পড়ে। এ থেকে সে বোঝে মিথ্যা কত বড় গুনাহ, জঘন্য অপরাধীরাও নিজেদের মানসম্মানের খাতিরে তা এড়িয়ে চলে। সে আরও প্রশ্ন তোলে, ওয়ালীকে নিজে কেন রেহাই দেওয়া হচ্ছিল। দুটি সম্ভাবনা দেখায়: হয়তো সে বংশের সূত্রে উত্তরাধিকারী, কিন্তু নিজে ছিল কাফিরদের দলে। নয়তো সে ছিল প্রভাবশালী এক মুমিন, যাকে মারলে বিদ্রোহ আর প্রতিশোধের ঝুঁকি ছিল। শেষে বলে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Alibi That Hides Nothing",
          "bn": "যে অজুহাত কিছুই ঢাকে না"
        },
        "p": [
          {
            "en": "These verses describe nine men of Thamud, whom the Qur'an names by what they did, and they license nothing against any present-day group, city or people. No one may hold them up against a neighbour, a party or a town as though it were the Hijr of Thamud. The answer to the nine comes in the next verse: they plotted and We planned, while they did not perceive (27:50). No commentator fetched here attaches a sound hadith to these two verses, so the reflection rests on the text.",
            "bn": "আয়াত দুটি সামূদের নয়জন লোকের কথা বলে, কুরআন যাদের পরিচয় দিয়েছে তাদের কাজ দিয়ে। আজকের কোনো দল, শহর বা জাতির বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো প্রতিবেশী, দল বা জনপদকে সামূদের হিজর বানিয়ে তার গায়ে এ আয়াত সেঁটে দেওয়ার অধিকার কারও নেই। নয়জনের জবাব এসেছে পরের আয়াতেই: তারা চক্রান্ত করল, আর আমিও কৌশল করলাম, অথচ তারা টেরও পেল না (২৭:৫০)। এখানে দেখা কোনো তাফসীর এ দুই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, তাই ভাবনাটা দাঁড়িয়ে আছে আয়াতের নিজের কথার উপর।"
          },
          {
            "en": "What the verses leave with the reader is a mirror. The nine kept the outward forms: an oath in Allah's name, a sentence true in its words. Ma'arif's remark cuts both ways, for even they felt a lie was shameful, yet they built a truth to carry one. Where do I say things that are accurate and still mislead, or bring Allah's name into a promise He would never accept? Truthfulness is not sentences that pass inspection but an intent that could bear the light.",
            "bn": "আয়াত দুটি পাঠকের হাতে রেখে যায় একটা আয়না। নয়জন বাইরের খোলসটা ঠিক রেখেছিল: আল্লাহর নামে কসম, আর এমন এক বাক্য, যা শব্দে সত্য। মাআরিফুল কুরআনের পর্যবেক্ষণ দুই দিকেই কাটে। মিথ্যাকে তারাও লজ্জার জিনিস মনে করত, অথচ একটা মিথ্যাকে বয়ে নেওয়ার জন্য তারা সত্য দিয়ে বাহন বানাল। কোথায় আমি নির্ভুল কথা বলেও মানুষকে ভুল বোঝাই? কোথায় এমন প্রতিজ্ঞায় আল্লাহর নাম টেনে আনি, যা তিনি কখনো কবুল করবেন না? সত্যবাদিতা মানে যাচাইয়ে টিকে যাওয়া বাক্য নয়, এমন নিয়ত যা আলোয় দাঁড়াতে পারে।"
          }
        ]
      }
    ]
  },
  "27:50": {
    "sections": [
      {
        "h": {
          "en": "Seven Words Against an Oath",
          "bn": "শপথের জবাবে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "The nine men of Thamud have just sworn their oath by Allah in 27:49: to fall on Salih (AS) and his household by night, then meet his kin with a careful denial. The next verse does not narrate that night. It answers the oath in seven Arabic words, half the length of the verse that carries it: wa-makaru makran wa-makarna makran wa-hum la yash'uruna, and they plotted a plot, and We planned a plan, while they did not perceive.",
            "bn": "২৭:৪৯ আয়াতে সামূদের নয়জন লোক সবে আল্লাহর নামে শপথ নিয়েছে: রাতের আঁধারে সালিহ (আঃ) আর তাঁর পরিবারের উপর হামলা করবে, তারপর তাঁর আত্মীয়দের সামনে সাজানো অস্বীকৃতি নিয়ে দাঁড়াবে। পরের আয়াত সেই রাতের ঘটনা শোনায় না। শপথের জবাব দেয় মাত্র সাতটি আরবি শব্দে, শপথের আয়াতটির ঠিক অর্ধেক দৈর্ঘ্যে: ওয়া মাকারু মাকরান ওয়া মাকারনা মাকরান ওয়া হুম লা ইয়াশউরূন। তারা এক চক্রান্ত করল, আর আমিও এক কৌশল করলাম, অথচ তারা টেরও পেল না।"
          },
          {
            "en": "The verse turns on a single verb used twice. Makaru, they plotted, and makarna, We planned, come from the same root, each followed by its own makran. A translation usually needs two words, plot and plan, where the Arabic repeats the same word, and the commentators spend their effort on what makes the two sides different. The verb also changes its speaker, from they to We: the nine had talked at length in the verse before, and now Allah speaks. The last clause, wa-hum la yash'uruna, turns from deeds to awareness.",
            "bn": "পুরো আয়াত দাঁড়িয়ে আছে একটি ক্রিয়ার উপর, যা দুবার এসেছে। মাকারু, তারা চক্রান্ত করল; মাকারনা, আমি কৌশল করলাম। দুটোই একই ধাতু থেকে, আর দুটোর পরেই আছে নিজ নিজ মাকরান। অনুবাদে সাধারণত দুটি আলাদা শব্দ লাগে, চক্রান্ত আর কৌশল, অথচ আরবিতে শব্দটা একই। তাফসীরকারদের মনোযোগও তাই এই প্রশ্নে: দুই দিকের পার্থক্য কোথায়। বক্তাও বদলে যায়। আগের আয়াতে নয়জন অনেক কথা বলেছে, এবার কথা বলছেন আল্লাহ, 'আমি' বলে। শেষ অংশ, ওয়া হুম লা ইয়াশউরূন, কাজ থেকে নজর সরিয়ে আনে জানা আর না-জানার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Treachery Laid by Night",
          "bn": "রাতের আঁধারে বিশ্বাসঘাতকতা"
        },
        "p": [
          {
            "en": "What was their makr? At-Tabari answers with a word for betrayal: the nine who spread corruption in the land acted treacherously (ghadara) against Salih, going to him by night to kill him and his household, while Salih did not perceive it. Al-Baghawi glosses makaru makran the same way, ghadaru ghadran, they betrayed with a betrayal, when they set out to take Salih by night and murder him. Al-Muyassar calls it a stratagem (hila) they devised to destroy Salih and his family.",
            "bn": "তাদের মাকর কী ছিল? তাবারী জবাব দেন বিশ্বাসঘাতকতার শব্দে। যে নয়জন দেশে ফাসাদ ছড়াত, তারা সালিহ (আঃ)-এর সঙ্গে গাদর, অর্থাৎ বিশ্বাসঘাতকতা করল। রাতে তাঁর কাছে গেল তাঁকে আর তাঁর পরিবারকে হত্যা করতে, আর সালিহ তার কিছুই টের পাননি। বাগাভীও মাকারু মাকরান-এর ব্যাখ্যা দেন একইভাবে: গাদারু গাদরান, তারা চরম বিশ্বাসঘাতকতা করল, যখন রাতের আঁধারে সালিহকে ধরে খুন করার মতলব আঁটল। মুয়াসসার একে বলে হীলা, সালিহ ও তাঁর পরিবারকে ধ্বংস করতে তাদের বানানো এক ফন্দি।"
          },
          {
            "en": "As-Sa'di adds a detail the others leave out. They arranged their affair, he says, to kill Salih and his household in secret, hidden even from their own people, out of fear of his kin. Al-Qurtubi fixes the time: the pact was made at the start of the three days after the she-camel was hamstrung, once Salih had told them the punishment was coming, an account he attributes to Mujahid and others. The oath's wording and the planned alibi are read closely at 27:48 and 27:49.",
            "bn": "সা'দী এমন একটি খুঁটিনাটি যোগ করেন, যা অন্যরা বলেননি। তাঁর ভাষায়, তারা সালিহ আর তাঁর পরিবারকে গোপনে হত্যার ছক কষেছিল, এমনকি নিজেদের লোকদের কাছ থেকেও লুকিয়ে, কারণ তাঁর আত্মীয়স্বজনকে তারা ভয় পেত। কুরতুবী সময়টা ঠিক করে দেন। উটনীকে হত্যার পর যে তিনটি দিন বেঁধে দেওয়া হয়েছিল, আর সালিহ যখন তাদের আযাব আসার খবর জানিয়ে দিয়েছেন, সেই দিনগুলোর শুরুতেই তারা এই চুক্তি করে। কুরতুবী বর্ণনাটি আনেন মুজাহিদ ও অন্যদের সূত্রে। শপথের ভাষা আর পরিকল্পিত অজুহাতের খুঁটিনাটি আলোচনা হয়েছে ২৭:৪৮ ও ২৭:৪৯ আয়াতে।"
          },
          {
            "en": "At-Tabari also lists a brief saying on makr and treachery attributed to 'Ali (RA), but its chain passes through a man left unnamed, so it is noted here and not built on. Put together, the readings above describe a plan that had to hide twice: from its victim, who was to be taken in the night, and from the plotters' own town, where his kin might rise for him. That double hiding is offered as a reflection on the texts, not as any commentator's reading.",
            "bn": "তাবারী মাকর আর বিশ্বাসঘাতকতা নিয়ে আলী (রাঃ)-এর নামে একটি ছোট উক্তিও আনেন। কিন্তু তার সনদের মাঝে আছেন এমন এক ব্যক্তি, যাঁর নাম বলা হয়নি। তাই উক্তিটির কথা এখানে শুধু উল্লেখ করে রাখছি, এর উপর কিছু দাঁড় করাচ্ছি না। ওপরের ব্যাখ্যাগুলো একসঙ্গে রাখলে দেখা যায়, পরিকল্পনাটাকে দুদিক থেকে লুকাতে হয়েছিল। একদিকে যাঁকে মারবে তাঁর কাছ থেকে, যাতে রাতে অসতর্ক অবস্থায় ধরা যায়। অন্যদিকে নিজেদের জনপদের কাছ থেকে, যেখানে তাঁর আত্মীয়রা তাঁর পক্ষে রুখে দাঁড়াতে পারত। এই দুমুখো গোপনীয়তার কথাটা তাফসীরগুলো পড়ে আমাদের ভাবনা, কোনো তাফসীরকারের বক্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Unaware Were the Plotters",
          "bn": "বেখবর ছিল চক্রান্তকারীরাই"
        },
        "p": [
          {
            "en": "At-Tabari's gloss sets up a reversal that the verse completes. The nine came by night, he says, while Salih did not perceive it. The verse closes on the same verb turned around: wa-hum la yash'uruna, and they did not perceive, which at-Tabari fills out as bi-makrina, Our plan. The man they meant to catch unaware was not the one caught. Ibn Zayd, as at-Tabari relays him, states the balance outright: they did not perceive Our plan, and We perceived theirs.",
            "bn": "তাবারীর ব্যাখ্যায় একটা উল্টো ছবি তৈরি হয়, আয়াত নিজেই যা পূর্ণ করে। তিনি বলেন, নয়জন রাতে এল, আর সালিহ (আঃ) তা টের পাননি। আয়াত শেষ হয় সেই একই ক্রিয়া দিয়ে, কিন্তু এবার উল্টো দিকে ঘোরানো: ওয়া হুম লা ইয়াশউরূন, আর তারা টের পেল না। তাবারী সঙ্গে জুড়ে দেন বি-মাকরিনা, আমার কৌশল। যাঁকে তারা অসতর্ক অবস্থায় ধরতে চেয়েছিল, ধরা পড়লেন না তিনি, ধরা পড়ল তারাই। তাবারীর সূত্রে ইবন যায়দ কথাটা সোজাসুজি বলেন: তারা আমার কৌশল টের পায়নি, আর আমি তাদের চক্রান্ত টের পেয়েছি।"
          },
          {
            "en": "Ibn Zayd's opening words carry the same balance: ihtalu li-amrihim, wa-htala Allahu lahum, they contrived for their affair, and Allah contrived for them. His report then goes on to the cave account read at 27:52. Al-Muyassar gives the closing clause as: they did not expect Our scheme against them. In every version the plotters' strength was concealment, and concealment is exactly what they never had. Nothing in the dark of that night was dark to Him who was answering them.",
            "bn": "ইবন যায়দের শুরুর কথাতেও সেই ভারসাম্য: ইহতালু লি-আমরিহিম, ওয়াহতালাল্লাহু লাহুম। তারা নিজেদের কাজের জন্য ফন্দি আঁটল, আর আল্লাহও তাদের জন্য ব্যবস্থা নিলেন। এরপর তাঁর বর্ণনা গুহার ঘটনায় চলে যায়, যা ২৭:৫২ আয়াতের আলোচনায় এসেছে। মুয়াসসার শেষ অংশের অর্থ করে এভাবে: আমি যে তাদের বিরুদ্ধে কৌশল করছি, তারা তা আশাও করেনি। প্রতিটি বর্ণনায় চক্রান্তকারীদের ভরসা ছিল গোপনীয়তা, আর ঠিক সেই গোপনীয়তাই তাদের কখনো ছিল না। সেই রাতের অন্ধকারের কিছুই অন্ধকার ছিল না তাঁর কাছে, যিনি তাদের জবাব দিচ্ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Requital and Rescue",
          "bn": "প্রতিফল আর উদ্ধার"
        },
        "p": [
          {
            "en": "What, then, is Allah's makr in this verse? The commentators fetched for it answer by naming what Allah did. At-Tabari: We seized them with Our punishment and hastened the torment upon them. Al-Qurtubi, in a single sentence: Allah's makr is His requiting them for that. Al-Baghawi: We requited them for their plot by hastening their punishment. Al-Muyassar: We seized them unawares, as recompense for their scheming. Ibn Kathir uses kada, to outwit: Allah outmanoeuvred them and turned the reversal (ad-da'ira) against them.",
            "bn": "তাহলে এ আয়াতে আল্লাহর মাকর কী? এখানে দেখা তাফসীরগুলো জবাব দেয় আল্লাহ কী করেছেন তা বলে। তাবারী: আমি তাদের শাস্তি দিয়ে পাকড়াও করলাম আর আযাব দ্রুত নামিয়ে দিলাম। কুরতুবী এক বাক্যে বলেন: আল্লাহর মাকর হলো তাদের ওই কাজের প্রতিফল দেওয়া। বাগাভী: তাদের শাস্তি ত্বরান্বিত করে আমি তাদের চক্রান্তের প্রতিফল দিলাম। মুয়াসসার: তাদের অজান্তে আমি তাদের পাকড়াও করলাম, তাদের চক্রান্তের প্রতিদান হিসেবে। ইবন কাসীর আনেন কাদা ক্রিয়া, যার অর্থ কৌশলে হারিয়ে দেওয়া: আল্লাহ তাদের কৌশলে পরাস্ত করলেন আর বিপদের চাকা তাদের দিকেই ঘুরিয়ে দিলেন।"
          },
          {
            "en": "As-Sa'di reads the same clause from the other side. Allah's plan, he says, was His help for His prophet Salih (AS), the easing of his affair, and the destruction of his people who denied him. Al-Muyassar holds both sides together: We helped Our prophet Salih, and seized them unawares. The readings therefore carry two emphases rather than a quarrel. For the plotters, the plan was a punishment arriving unseen; for Salih, the same plan was rescue, and 27:53 adds that those who believed were saved.",
            "bn": "সা'দী একই অংশ পড়েন অন্য দিক থেকে। তাঁর মতে আল্লাহর কৌশল ছিল তাঁর নবী সালিহ (আঃ)-কে সাহায্য করা, তাঁর কাজ সহজ করে দেওয়া, আর তাঁকে অস্বীকারকারী সম্প্রদায়কে ধ্বংস করা। মুয়াসসার দুটি দিক একসঙ্গে ধরে: আমি আমার নবী সালিহকে সাহায্য করলাম, আর তাদের অজান্তে পাকড়াও করলাম। তাই এখানে মতবিরোধ নেই, আছে দুটি ভিন্ন জোর। চক্রান্তকারীদের কাছে এই কৌশল ছিল না-দেখা পথে আসা শাস্তি। সালিহ (আঃ)-এর কাছে সেই একই কৌশল ছিল উদ্ধার। ২৭:৫৩ আয়াত যোগ করে, যারা ঈমান এনেছিল তাদের রক্ষা করা হয়েছিল।"
          },
          {
            "en": "How a word like makr is said of Allah is a question this article leaves to the theologians; it takes no side. What the fetched texts allow is narrower. Each commentator here explains the divine makr in this verse as an answer: requital for treachery, help for a threatened prophet. The verse orders it the same way, their plot first and Allah's plan second, and al-Muyassar's word for it, jaza', recompense, says that the second exists because of the first.",
            "bn": "আল্লাহর ক্ষেত্রে মাকরের মতো শব্দ কীভাবে বলা হয়, সে প্রশ্ন এ লেখা আকীদার আলেমদের হাতেই ছেড়ে দিচ্ছে, কোনো পক্ষ নিচ্ছে না। এখানে দেখা তাফসীরগুলো থেকে যতটুকু বলা যায়, তা আরও সীমিত। এখানকার প্রত্যেক তাফসীরকার এ আয়াতে আল্লাহর মাকরকে জবাব হিসেবেই ব্যাখ্যা করেন: বিশ্বাসঘাতকতার প্রতিফল, বিপন্ন নবীর জন্য সাহায্য। আয়াতের ক্রমও তা-ই বলে, আগে তাদের চক্রান্ত, পরে আল্লাহর কৌশল। মুয়াসসার যে শব্দটি ব্যবহার করে, জাযা বা প্রতিদান, তাতেও বোঝা যায় দ্বিতীয়টি এসেছে প্রথমটির কারণেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken in Heedlessness",
          "bn": "গাফিল অবস্থায় পাকড়াও"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at this verse. He refers back to where he had already explained what Allah's makr against a person means, and summarises it: it is His seizing whom He seizes unawares ('ala ghirra), or His drawing on (istidraj) whom He draws on in disbelief and disobedience, and then bringing the punishment down on him unawares and in heedlessness. He adds that the people of interpretation said the like. Both senses rest on the same fact: the punished do not see it coming.",
            "bn": "তাবারী এ আয়াতেই থেমে থাকেন না। আল্লাহর মাকর বলতে কী বোঝায়, তা তিনি আগেই অন্য জায়গায় ব্যাখ্যা করেছেন, এখানে সেদিকে ইঙ্গিত করে সারকথা দেন। এক অর্থে, যাকে তিনি পাকড়াও করেন, অপ্রস্তুত অবস্থায় করেন। আরেক অর্থে, কুফর আর নাফরমানির মধ্যেই কাউকে ধাপে ধাপে ছাড় দিয়ে এগিয়ে নেন, যাকে বলে ইস্তিদরাজ, তারপর তার গাফিল অবস্থায় হঠাৎ শাস্তি নামিয়ে দেন। তিনি বলেন, তাফসীরের আলেমরাও এমনটাই বলেছেন। দুটি অর্থের ভিত্তি একই: শাস্তি যার উপর আসে, সে তা আসতে দেখে না।"
          },
          {
            "en": "The second sense is the more sobering for a reader. Nothing in the plotters' days felt like a warning. Their oath held, their plan was settled, and the night arrived on time. Read beside at-Tabari's definition, ease of that kind proves nothing about safety; this is offered as a reflection, not as his words. The question it leaves is not about Thamud at all: where in my own life has the absence of consequences started to feel like permission?",
            "bn": "পাঠকের জন্য দ্বিতীয় অর্থটাই বেশি ভাবনার। চক্রান্তকারীদের দিনগুলোতে কিছুই সতর্কবার্তার মতো লাগেনি। শপথ টিকে ছিল, পরিকল্পনা পাকা ছিল, রাতও এল ঠিক সময়ে। তাবারীর সংজ্ঞার পাশে রেখে পড়লে বোঝা যায়, এমন স্বস্তি নিরাপত্তার কোনো প্রমাণ নয়। কথাটা আমাদের ভাবনা, তাঁর নিজের বক্তব্য নয়। আর এর রেখে যাওয়া প্রশ্নটা সামূদকে নিয়ে নয়, আমাকে নিয়ে: আমার জীবনের কোন জায়গায় মন্দ ফল না আসাটাকে আমি অনুমতি বলে ধরে নিতে শুরু করেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Will Not Settle",
          "bn": "যে বর্ণনাগুলো মেলে না"
        },
        "p": [
          {
            "en": "How the plan reached the nine the verse does not say, and the reports the commentators carry do not agree. Al-Qurtubi relays from Ibn Abbas (RA) that Allah sent angels that night until Salih's house was filled with them. The nine came to the house with their swords drawn, and the angels killed them by pelting them with stones. They could see the stones, the report says, but not who was throwing them.",
            "bn": "পরিকল্পনাটা নয়জনের উপর কীভাবে এসে পড়ল, আয়াত তা বলে না। আর তাফসীরকারেরা যে বর্ণনাগুলো আনেন, সেগুলোও এক কথা বলে না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: সে রাতে আল্লাহ ফেরেশতা পাঠালেন, সালিহ (আঃ)-এর ঘর তাঁদের দিয়ে ভরে গেল। নয়জন খোলা তলোয়ার হাতে সেই ঘরে এল, আর ফেরেশতারা পাথর ছুড়ে তাদের মেরে ফেললেন। বর্ণনা অনুযায়ী তারা পাথর দেখতে পাচ্ছিল, কিন্তু কে ছুড়ছে তা দেখতে পাচ্ছিল না।"
          },
          {
            "en": "Qatada's report reaches us in several wordings. In Ibn Kathir, it was told that while the nine were hurrying to Salih to assassinate him, Allah sent a rock upon them that left them lifeless. At-Tabari's chain from Qatada says only that Allah set a rock upon them and it killed them. Al-Qurtubi's wording from Qatada puts the rock in an angel's hand. As-Suddi, in al-Qurtubi, has no rock at all: they halted on a bank of earth, it gave way beneath them, and Allah destroyed them under it.",
            "bn": "কাতাদার বর্ণনা পাওয়া যায় কয়েক রকম ভাষায়। ইবন কাসীরে আছে, আমাদের কাছে বলা হয়েছে: নয়জন যখন সালিহকে গুপ্তহত্যা করতে তাঁর দিকে ছুটে যাচ্ছিল, তখন আল্লাহ তাদের উপর এক পাথর পাঠালেন, যা তাদের নিথর করে দিল। কাতাদা থেকে তাবারীর সনদে শুধু এটুকু আছে যে আল্লাহ তাদের উপর এক পাথর চাপিয়ে দিলেন, আর তা তাদের মেরে ফেলল। কুরতুবীর বর্ণনায় কাতাদা পাথরটা রেখেছেন এক ফেরেশতার হাতে। আর কুরতুবীতে সুদ্দীর বর্ণনায় পাথরের কথাই নেই: তারা মাটির এক খাড়া পাড়ের উপর থেমেছিল, পাড়টা ধসে পড়ল, আর আল্লাহ তাদের তার নিচে ধ্বংস করে দিলেন।"
          },
          {
            "en": "A further account, which al-Qurtubi introduces with qila, it is said, and which Ibn Kathir and at-Tabari carry through Ibn Abi Hatim and Ibn Zayd, has the nine caught in a cave by a rock; it is read at 27:52. None of these is a hadith; each is a report from an early authority, and the commentators set them side by side without choosing. This article does not choose either. The verse names the plan and leaves its instrument unnamed, and the reader loses nothing by leaving it there.",
            "bn": "আরেকটি বর্ণনা কুরতুবী আনেন 'কীলা', অর্থাৎ 'বলা হয়' বলে, আর ইবন কাসীর ও তাবারী তা আনেন যথাক্রমে ইবন আবী হাতিম ও ইবন যায়দের সূত্রে। সেখানে নয়জন এক গুহায় পাথরের কবলে পড়ে। সে আলোচনা হয়েছে ২৭:৫২ আয়াতে। এগুলোর কোনোটিই হাদীস নয়। প্রতিটি প্রথম যুগের কোনো আলেমের বর্ণনা, আর তাফসীরকারেরা কোনোটিকে বেছে না নিয়ে পাশাপাশি রেখে দেন। এ লেখাও বেছে নিচ্ছে না। আয়াত কৌশলের কথা বলে, কিন্তু কোন উপায়ে তা ঘটল তা বলে না। পাঠক বিষয়টা সেখানেই রেখে দিলে কিছুই হারান না।"
          }
        ]
      },
      {
        "h": {
          "en": "His Clan Stood Armed",
          "bn": "অস্ত্র হাতে তাঁর গোত্র"
        },
        "p": [
          {
            "en": "Ibn Kathir carries from Muhammad ibn Ishaq an account that goes on past the night itself. When the nine were slow to come back, their companions went to Salih's house and found them crushed, struck down by stones. They said to Salih: you killed them, and they moved against him. Then his clan stood in front of him and put on their weapons. By Allah, they told the others, you will never kill him.",
            "bn": "ইবন কাসীর মুহাম্মাদ ইবন ইসহাক থেকে একটি বর্ণনা আনেন, যা সেই রাত পেরিয়ে আরও এগোয়। নয়জনের ফিরতে দেরি দেখে তাদের সঙ্গীরা সালিহ (আঃ)-এর বাড়িতে এল, আর দেখল তারা পাথরের আঘাতে থেঁতলে পড়ে আছে। তারা সালিহকে বলল, তুমিই এদের মেরেছ, তারপর তাঁর দিকে তেড়ে গেল। তখন তাঁর গোত্রের লোকেরা অস্ত্র পরে তাঁর সামনে দাঁড়িয়ে গেল, আর ওদের বলল: আল্লাহর কসম, তোমরা কখনোই তাঁকে হত্যা করতে পারবে না।"
          },
          {
            "en": "Their reasoning is recorded too. He has promised you that the punishment will come down on you in three days. If he is truthful, do not add to your Lord's anger against you; if he is lying, you will have what you want. And the others went away from them that night. The three days are those of 11:65, enjoy yourselves in your homes for three days, which Ibn Abi Hatim's report quotes. The account is Ibn Ishaq's narrative, relayed by Ibn Kathir; it is not a hadith.",
            "bn": "তাদের যুক্তিটাও বর্ণনায় আছে। তিনি তো তোমাদের কথা দিয়েছেন, তিন দিনের মধ্যে তোমাদের উপর আযাব নামবে। তিনি সত্যবাদী হলে নিজেদের উপর রবের ক্রোধ আর বাড়িয়ো না। আর মিথ্যাবাদী হলে তোমরা যা চাও তা তো পেয়েই যাবে। সে রাতে অন্যরা তাদের ছেড়ে ফিরে গেল। এই তিনটি দিন হলো ১১:৬৫ আয়াতের সেই সময়: তোমরা নিজেদের ঘরে তিন দিন ভোগ করে নাও। ইবন আবী হাতিমের বর্ণনায় আয়াতটি উদ্ধৃত আছে। পুরো বর্ণনাটি ইবন ইসহাকের, ইবন কাসীর তা এনেছেন। এটি হাদীস নয়।"
          },
          {
            "en": "Set beside as-Sa'di's note, the account gains an edge. The nine hid their plan, he says, for fear of Salih's kin; in Ibn Ishaq's telling, that kin is exactly who stood armed at his door. And the clan argued with the same two branches, truthful or lying, that the nine had used to justify the killing, as read at 27:48 and 27:49, now turned to stop a killing. The fetched commentators do not join these threads, so the link is our reflection.",
            "bn": "সা'দীর কথার পাশে রাখলে বর্ণনাটা আরও ধারালো হয়ে ওঠে। তাঁর মতে নয়জন পরিকল্পনা লুকিয়েছিল সালিহ (আঃ)-এর আত্মীয়দের ভয়ে। আর ইবন ইসহাকের বর্ণনায় ঠিক সেই আত্মীয়রাই অস্ত্র হাতে তাঁর দরজায় দাঁড়াল। গোত্রের লোকেরা যুক্তিও দিল সেই দুই শাখায়, সত্যবাদী নয়তো মিথ্যাবাদী, যে দুই শাখা দিয়ে নয়জন হত্যাকে জায়েজ বানাতে চেয়েছিল। সে আলোচনা ২৭:৪৮ ও ২৭:৪৯ আয়াতে। এবার সেই যুক্তিই দাঁড়াল একটি হত্যা ঠেকাতে। এখানে দেখা তাফসীরগুলো এই সুতোগুলো জোড়া দেয়নি, তাই এই যোগসূত্র আমাদের নিজেদের ভাবনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Mirrors, No Target",
          "bn": "দুই আয়না, কোনো নিশানা নয়"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a sound hadith of the Prophet ﷺ to it, so the reflection rests on the verse and its readings. The verse concerns nine men of Thamud and what was done to them, and it licenses nothing against any person, group, city or people today. No one may name a present-day community as the likeness of the nine, and no flood, earthquake or collapse in our time may be read as such a plan against those who suffer it.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি। তাই এই ভাবনা দাঁড়িয়ে আছে আয়াত আর তার ব্যাখ্যার উপর। আয়াতটি সামূদের নয়জন লোক আর তাদের পরিণতির কথা বলে। আজকের কোনো ব্যক্তি, দল, শহর বা জাতির বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জনগোষ্ঠীকে ওই নয়জনের প্রতিরূপ বলার অধিকার কারও নেই। আর আমাদের সময়ের কোনো বন্যা, ভূমিকম্প বা ধসকে, যারা তাতে কষ্ট পায় তাদের বিরুদ্ধে এমন কোনো কৌশল বলে পড়া যাবে না।"
          },
          {
            "en": "What the verse does leave is a pair of mirrors. The first faces whoever is being schemed against: a plot hatched in secret was seen whole, and the man it targeted was guarded even while he knew nothing of it. The second faces whoever is tempted to scheme. The cleverest plan still depends on not being seen, and the verse says plainly that it was the planners who did not see. 27:51 then gives the outcome: look how was the outcome of their plan, that We destroyed them and their people, all.",
            "bn": "আয়াতটি যা রেখে যায়, তা দুটি আয়না। প্রথমটি তার দিকে মুখ করা, যার বিরুদ্ধে চক্রান্ত চলছে: গোপনে আঁটা চক্রান্তও পুরোটা দেখা হয়েছিল, আর যাঁকে নিশানা করা হয়েছিল তিনি কিছু না জেনেও সুরক্ষিত ছিলেন। দ্বিতীয়টি তার দিকে, যার মনে চক্রান্তের লোভ জাগে। সবচেয়ে চতুর পরিকল্পনাও টিকে থাকে লোকচক্ষুর আড়ালে থাকার উপর, আর আয়াত সাফ জানিয়ে দেয়, দেখতে পায়নি পরিকল্পনাকারীরাই। এরপর ২৭:৫১ আয়াত পরিণতি জানায়: অতঃপর দেখ তাদের চক্রান্তের পরিণতি কেমন হয়েছিল, আমিই তাদের ও তাদের সম্প্রদায়কে, সকলকে ধ্বংস করে দিয়েছিলাম।"
          },
          {
            "en": "For the reader in between, wa-hum la yash'uruna is a question. Where am I surest that no one sees? Which of my plans would I drop if it were spoken aloud among my own people? The nine took care to hide from Salih and from his kin. They never thought to hide from the One by whose name they had sworn, and that was the only concealment that mattered, and the only one impossible.",
            "bn": "আর যে পাঠক দুইয়ের মাঝখানে, তার জন্য ওয়া হুম লা ইয়াশউরূন একটি প্রশ্ন। কোথায় আমি সবচেয়ে নিশ্চিত যে কেউ দেখছে না? আমার কোন পরিকল্পনাটা নিজের লোকদের সামনে মুখে উচ্চারণ করলে আমি নিজেই বাদ দিতাম? নয়জন সালিহ (আঃ) আর তাঁর আত্মীয়দের কাছ থেকে লুকানোর ব্যাপারে খুব সতর্ক ছিল। কিন্তু যাঁর নামে শপথ করেছিল, তাঁর কাছ থেকে লুকানোর কথা তাদের মাথাতেও আসেনি। অথচ সেটাই ছিল একমাত্র গোপনীয়তা যার দাম ছিল, আর সেটাই ছিল অসম্ভব।"
          }
        ]
      }
    ]
  },
  "27:52": {
    "sections": [
      {
        "h": {
          "en": "A Finger at the Ruins",
          "bn": "ধ্বংসস্তূপের দিকে আঙুল"
        },
        "p": [
          {
            "en": "Fa-tilka buyutuhum khawiyatan: so those are their houses, standing empty. The opening word fa-tilka points, the way a hand points at something in plain view. At-Tabari reads khawiyatan as khaliyatan minhum, empty of them, with no one of them left inside, for Allah had destroyed them and wiped them out. Al-Muyassar says the same in a single line: those dwellings empty, not one of them in them, because Allah destroyed them for their wrong. The verse does not pause to describe the people. It takes you to the place they lived and lets the emptiness do the speaking.",
            "bn": "ফাতিলকা বুইউতুহুম খাবিয়াতান: এই তো তাদের ঘরবাড়ি, খালি পড়ে আছে। শুরুর শব্দ ফাতিলকা আঙুল তুলে দেখায়, যেমন চোখের সামনের কোনো জিনিসের দিকে হাত তুলে দেখানো হয়। তাবারী খাবিয়াতান-এর অর্থ করেন খালিয়াতান মিনহুম, তাদের থেকে শূন্য, ভেতরে তাদের কেউই আর নেই, কারণ আল্লাহ তাদের ধ্বংস করে নিশ্চিহ্ন করে দিয়েছেন। মুয়াসসার এক লাইনে একই কথা বলেন: সেই বাসস্থানগুলো খালি, তাদের একজনও সেখানে নেই, তাদের জুলুমের কারণে আল্লাহ তাদের ধ্বংস করেছেন। আয়াত লোকগুলোর বর্ণনা দিতে থামে না। আপনাকে নিয়ে যায় তারা যেখানে থাকত সেখানে, আর কথা বলতে দেয় সেই শূন্যতাকেই।"
          },
          {
            "en": "This is the aftermath, not the event. The verses just before told how the leaders of Thamud plotted and how the plot was answered; this verse walks you out to the site afterwards and leaves you standing among the walls. What remains is evidence. A house outlasts the hands that raised it, so the ruin becomes a witness that stays behind to testify long after the voices inside it fell silent. The Qur'an is not taking you sightseeing. It is holding up an exhibit and asking the living to read what is written in it.",
            "bn": "এ হলো ঘটনার পরের ছবি, ঘটনাটা নয়। ঠিক আগের আয়াতগুলো বলেছে সামূদের নেতারা কীভাবে চক্রান্ত করেছিল আর সেই চক্রান্তের কী জবাব এসেছিল। এই আয়াত তারপর আপনাকে সেই জায়গায় হাঁটিয়ে নিয়ে যায়, দাঁড় করিয়ে দেয় দেয়ালগুলোর মাঝে। যা পড়ে আছে, সেটাই প্রমাণ। যে হাত ঘর গড়ে, ঘর সেই হাতের চেয়ে বেশি দিন টেকে। তাই ধ্বংসস্তূপ হয়ে ওঠে সাক্ষী, ভেতরের কণ্ঠগুলো থেমে যাওয়ার অনেক পরেও যে সাক্ষ্য দিতে থেকে যায়। কুরআন আপনাকে বেড়াতে নিয়ে যাচ্ছে না। একটা প্রমাণ সামনে তুলে ধরে জীবিতদের বলছে, এতে যা লেখা আছে তা পড়ে নিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls Fallen on Roofs",
          "bn": "ছাদের উপর ধসে পড়া দেয়াল"
        },
        "p": [
          {
            "en": "As-Sa'di fills in the picture that the single word khawiya carries. Their houses, he writes, had their walls caved in upon their roofs, left desolate of the ones who had lived in them and emptied of those who used to come down and stay there. The order he chooses is deliberate: not roofs fallen onto walls but walls collapsed over the roofs, a structure turned inside out and heaped on itself. A standing house holds its shape against gravity every single day. Take away the life inside it, and the shape it was straining to keep is the first thing to go.",
            "bn": "খাবিয়া শব্দটি যে ছবি বহন করে, সাদী তা খুলে দেন। তিনি লেখেন, তাদের ঘরগুলোর দেয়াল ছাদের উপর ধসে পড়েছে, যারা সেখানে থাকত তাদের শূন্য হয়ে, আর যারা নেমে এসে আস্তানা গাড়ত তাদের থেকে খালি হয়ে। তিনি যে ক্রম বেছে নেন তা ভেবেচিন্তে: দেয়ালের উপর ছাদ নয়, ছাদের উপর দেয়াল ধসে পড়া, যেন গোটা কাঠামো উল্টে নিজের উপরেই স্তূপ হয়ে গেছে। দাঁড়িয়ে থাকা ঘর প্রতিদিন মাধ্যাকর্ষণের সঙ্গে লড়ে নিজের আকার ধরে রাখে। ভেতরের প্রাণটুকু সরিয়ে নিন, যে আকার ধরে রাখতে ঘরটা এত লড়ছিল, সবার আগে সেটাই ভেঙে পড়ে।"
          },
          {
            "en": "The other commentators keep to the plainer sense of emptiness. Al-Baghawi glosses khawiya simply as khaliya, empty. Al-Qurtubi gives it as empty of its people, in ruin, with no dweller in it, and then spends his comment on how the word is read. The common reading takes khawiyatan in the accusative as a circumstantial state, which al-Farra and an-Nahhas set out; al-Kisa'i and Abu 'Ubayda parse that same accusative by a different route; and 'Isa ibn 'Umar, Nasr ibn 'Asim and al-Jahdari read it in the nominative, as the predicate that tells you simply what those houses now are.",
            "bn": "বাকি তাফসীরকারেরা খালি হওয়ার সহজ অর্থেই থাকেন। বাগাভী খাবিয়া-কে সোজা খালিয়া, অর্থাৎ খালি বলে বুঝিয়ে দেন। কুরতুবী বলেন, বাসিন্দাশূন্য, বিরান, ভেতরে কোনো অধিবাসী নেই। এরপর তাঁর আলোচনার পুরোটা যায় শব্দটি কীভাবে পড়া হয় তাতে। প্রচলিত কিরাতে খাবিয়াতান পড়া হয় হাল হিসেবে নাসব অবস্থায়, যা ফাররা ও নাহহাস ব্যাখ্যা করেন। কিসাঈ ও আবু উবাইদা সেই একই নাসবকে অন্য পথে বিশ্লেষণ করেন। আর ঈসা ইবন উমর, নাসর ইবন আসিম ও জাহদারী একে পড়েন রফা অবস্থায়, খবর হিসেবে, যা সোজা জানিয়ে দেয় সেই ঘরগুলো এখন কী।"
          },
          {
            "en": "The two senses are not rivals. Whether you hear \"empty\" or \"collapsed upon itself,\" the point holds: a home is the most settled thing a person builds, and here it is the clearest wreck. The verse does not reach for a dramatic ruin to shock you. It reaches for the ordinary one, the house, the thing almost everyone means to keep and hand on, and shows it standing open to the wind.",
            "bn": "দুই অর্থ একে অপরের প্রতিদ্বন্দ্বী নয়। আপনি 'খালি' শুনুন বা 'নিজের ওপর ধসে পড়া', কথা একই থাকে: মানুষ যা গড়ে, তার মধ্যে ঘরই সবচেয়ে থিতু জিনিস, আর এখানে সেটাই সবচেয়ে স্পষ্ট ধ্বংসাবশেষ। আপনাকে চমকে দিতে আয়াত নাটকীয় কোনো ধ্বংসস্তূপ বেছে নেয় না। বেছে নেয় একেবারে সাধারণ জিনিসটা, ঘর, যা প্রায় সবাই ধরে রাখতে আর পরের প্রজন্মের হাতে তুলে দিতে চায়। তারপর দেখায়, সেই ঘর হাওয়ার মুখে খোলা পড়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "By It, Not After It",
          "bn": "এর কারণে, এর পরে নয়"
        },
        "p": [
          {
            "en": "Bi-ma zalamu: because of the wrong they did. The weight of the clause sits on the small word bi, the particle of cause. The houses are not empty after their wrongdoing, as if the two things merely happened in that order; they are empty by it, with the wrong named as the very thing that emptied them. At-Tabari reads the phrase as bi-zulmihim anfusahum, by their wronging of their own selves, through their shirk with Allah and their belying of the messenger He sent to them.",
            "bn": "বিমা জালামূ: কারণ তারা জুলুম করেছিল। পুরো বাক্যের ভার পড়েছে ছোট্ট 'বি'-এর ওপর, যা কারণ বোঝায়। ঘরগুলো জুলুমের পরে খালি হয়নি, যেন দুটো ঘটনা কেবল এই ক্রমে ঘটে গেছে। খালি হয়েছে জুলুমের কারণে; যে জিনিস ঘরগুলো খালি করেছে, আয়াত তার নাম বলে দিয়েছে: জুলুম। তাবারী বাক্যটির অর্থ করেন বিজুলমিহিম আনফুসাহুম, নিজেদের ওপর জুলুম করার কারণে: আল্লাহর সঙ্গে শিরক করে, আর তাঁর পাঠানো রাসূলকে মিথ্যাবাদী বলে।"
          },
          {
            "en": "The commentators name what the wrong consisted of. For at-Tabari and al-Muyassar it is associating partners with Allah and calling the messenger a liar. As-Sa'di adds their baghy, their overreach and transgression in the land, and calls the ruin the very outcome of it: this, he says, is the end their wrong came to. Al-Baghawi ties it to their zulm and their kufr together. Across all of them the sentence reads the same way. The wrong was not punished only from outside; it worked its way through from inside until the structure it had built had nothing left to stand on.",
            "bn": "জুলুমটা কী দিয়ে গড়া, তাফসীরকারেরা তা নাম ধরে বলেন। তাবারী ও মুয়াসসারের কাছে তা হলো আল্লাহর সঙ্গে শরিক করা আর রাসূলকে মিথ্যাবাদী বলা। সাদী এর সঙ্গে যোগ করেন তাদের বাগয, অর্থাৎ জমিনে সীমা ছাড়ানো আর বাড়াবাড়ি, আর এই ধ্বংসকে বলেন ঠিক তারই পরিণতি। তিনি বলেন, এটাই তাদের জুলুমের শেষ ঠিকানা। বাগাভী একে বাঁধেন তাদের জুলুম আর কুফর, দুটোকে একসঙ্গে। সবার কথা একই সুরে পড়া যায়। জুলুমের শাস্তি কেবল বাইরে থেকে আসেনি। সেটা ভেতর থেকে কাজ করে গেছে, শেষে যে কাঠামো তারা গড়েছিল তার দাঁড়ানোর মতো কিছুই রইল না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath, a Counter-Plan",
          "bn": "এক শপথ, এক পাল্টা কৌশল"
        },
        "p": [
          {
            "en": "To see whose ruins these are, step back a few verses. Ibn Kathir recounts that nine men, the leaders of Thamud, swore a mutual oath by Allah to fall on Salih (AS) and his household by night and kill them, then to tell his next of kin that they had witnessed nothing of the killing and were telling the truth. Mujahid said they took the oath to destroy him, yet were themselves destroyed, they and their people all together, before they could ever reach him.",
            "bn": "এগুলো কাদের ধ্বংসাবশেষ, বুঝতে হলে কয়েক আয়াত পিছিয়ে যান। ইবন কাসীর বর্ণনা করেন, সামূদের ৯ জন নেতা আল্লাহর নামে পরস্পর শপথ করেছিল: রাতের বেলা সালিহ (আঃ) আর তাঁর পরিবারের ওপর হামলা করে তাদের হত্যা করবে, তারপর তাঁর অভিভাবককে বলবে, তারা এই হত্যার কিছুই দেখেনি, আর তারা সত্যই বলছে। মুজাহিদ বলেন, তারা তাঁকে ধ্বংস করার শপথ নিয়েছিল, অথচ তাঁর কাছে পৌঁছানোর আগেই নিজেরাই ধ্বংস হয়ে গেল, তারা আর তাদের গোটা সম্প্রদায় একসঙ্গে।"
          },
          {
            "en": "The Qur'an sets their plan beside Allah's in a single breath: they plotted a plot, and We planned a plan, while they perceived not. Ibn Kathir carries a report that the nine went out to a cave near Salih's place of prayer, meaning to ambush him there and then go on to finish his family. Allah sent down upon them a rock that sealed the mouth of the cave while they were still inside. Their people did not know where they had gone, and the plotters did not know what had become of their people.",
            "bn": "কুরআন এক নিঃশ্বাসে তাদের চক্রান্তের পাশে আল্লাহর কৌশল রাখে: তারা এক চক্রান্ত করল, আর আমিও এক কৌশল করলাম, অথচ তারা টেরও পেল না। ইবন কাসীর একটি বর্ণনা আনেন: সেই ৯ জন সালিহর নামাজের জায়গার কাছে এক গুহায় গিয়েছিল, মতলব ছিল সেখানে ওত পেতে তাঁকে মারবে, তারপর গিয়ে তাঁর পরিবারকে শেষ করবে। তারা তখনো গুহার ভেতরে, এমন সময় আল্লাহ তাদের ওপর এক পাথর নামিয়ে দিলেন, আর তাতে গুহার মুখ বন্ধ হয়ে গেল। তাদের সম্প্রদায় জানল না তারা কোথায় গেল, আর চক্রান্তকারীরা জানল না তাদের সম্প্রদায়ের কী হলো।"
          },
          {
            "en": "Whatever the exact detail of these reports, the frame they give the empty houses is itself the lesson. The ruin is not the record of bad luck arriving out of a clear sky. It is the record of a scheme that was sure of itself, certain it had covered every angle, met by a plan it never once saw coming. The houses are what that scheme left behind when it was done.",
            "bn": "এসব বর্ণনার খুঁটিনাটি যা-ই হোক, খালি ঘরগুলোকে তারা যে প্রেক্ষাপটে বসায়, সেটাই শিক্ষা। এই ধ্বংস বিনা মেঘে বজ্রপাতের মতো হঠাৎ আসা কোনো দুর্ভাগ্যের দলিল নয়। এ এমন এক ফন্দির দলিল, যা নিজের ওপর পুরো ভরসা রাখত, ভেবেছিল সব দিক সামলে রেখেছে, অথচ এমন এক কৌশলের মুখে পড়ল, যা সে ঘুণাক্ষরেও টের পায়নি। সেই ফন্দি শেষ হয়ে যাওয়ার পর পেছনে যা পড়ে রইল, এই ঘরগুলো তা-ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Clipping the Silver Coins",
          "bn": "রুপার মুদ্রা কেটে নেওয়া"
        },
        "p": [
          {
            "en": "One detail in Ibn Kathir's comment is worth pausing on. When the Qur'an calls the nine men those who caused corruption in the land and would not reform, he reports from 'Ata ibn Abi Rabah that they \"used to break silver coins,\" clipping pieces off them before passing them on. He adds, from Sa'id ibn al-Musayyib, that cutting gold and silver coins is itself part of spreading corruption on the earth. What is meant, Ibn Kathir says, is that it was these men's nature to corrupt by every means they could find.",
            "bn": "ইবন কাসীরের আলোচনায় একটা খুঁটিনাটি বিষয়ে একটু থামা দরকার। কুরআন ওই ৯ জনের কথা বলেছে, যারা দেশে ফাসাদ সৃষ্টি করত, সংশোধন করত না। এ প্রসঙ্গে তিনি আতা ইবন আবি রাবাহ থেকে বর্ণনা করেন, তারা 'রুপার মুদ্রা কেটে নিত', মানে হাতবদলের আগে মুদ্রা থেকে টুকরো ছেঁটে রাখত। সাঈদ ইবনুল মুসাইয়িব থেকে তিনি আরও আনেন: সোনা-রুপার মুদ্রা কাটাও জমিনে ফাসাদ ছড়ানোরই অংশ। ইবন কাসীর বলেন, আসল কথা হলো, যত উপায় হাতে পেত, সব উপায়েই ফাসাদ করা ছিল এই লোকগুলোর স্বভাব।"
          },
          {
            "en": "It is a striking way to read fasad. The great crime of this people was slaughtering the she-camel and plotting murder, yet the corruption is traced right down to the quiet shaving of coins in a marketplace. Wrong on the scale that empties a whole city does not arrive all at once. It grows out of small dishonesties that a person lets pass because each looks too minor to matter. The houses fell in the end because of a direction the people were already walking in long before.",
            "bn": "ফাসাদকে এভাবে বোঝা সত্যিই চোখে পড়ার মতো। এই সম্প্রদায়ের বড় অপরাধ ছিল উটনী জবাই করা আর হত্যার চক্রান্ত। তবু ফাসাদের শিকড় খোঁজা হয়েছে একেবারে নিচ পর্যন্ত, বাজারে চুপিচুপি মুদ্রা ছাঁটা অবধি। যে অন্যায় গোটা শহর খালি করে দেয়, তা একদিনে আসে না। তা বেড়ে ওঠে ছোট ছোট অসততা থেকে, যেগুলো মানুষ ছেড়ে দেয়, কারণ আলাদা করে প্রতিটিকেই মনে হয় ধরার মতো নয়। শেষে ঘরগুলো যে ধসে পড়ল, তার কারণ সেই পথ, যে পথে এই মানুষগুলো অনেক আগে থেকেই হাঁটছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Sign Is For",
          "bn": "নিদর্শনটি কাদের জন্য"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatan li-qawmin ya'lamun: indeed in that is a sign for people who know. The ruin is called an aya, the very word the Qur'an uses for its own verses and for a miracle. A thing standing in the world is meant to be read like a line of scripture. Al-Baghawi says the sign is for a people who know Our power. At-Tabari makes it sharper still: it is a lesson and a warning for those who know what We did to Thamud, meaning the people of Muhammad ﷺ, who were belying him just as Thamud had belied Salih (AS).",
            "bn": "ইন্না ফী যালিকা লাআয়াতান লিকাওমিন ইয়ালামূন: নিশ্চয় এতে নিদর্শন আছে সেই সম্প্রদায়ের জন্য, যারা জানে। কুরআন এই ধ্বংসস্তূপকে বলছে আয়াত। নিজের আয়াত আর মুজিজার জন্যও কুরআন ঠিক এই শব্দই ব্যবহার করে। অর্থাৎ দুনিয়ায় দাঁড়িয়ে থাকা একটা জিনিসকেও কিতাবের এক লাইনের মতো করে পড়তে হবে। বাগাভী বলেন, নিদর্শনটি সেই সম্প্রদায়ের জন্য, যারা আমার কুদরত জানে। তাবারী কথাটা আরও ধারালো করেন: এটা শিক্ষা ও সতর্কবার্তা তাদের জন্য, যারা জানে আমি সামূদের সঙ্গে কী করেছি। এখানে উদ্দেশ্য মুহাম্মদ ﷺ-এর সম্প্রদায়, যারা তাঁকে মিথ্যাবাদী বলছিল, ঠিক যেমন সামূদ সালিহ (আঃ)-কে মিথ্যাবাদী বলেছিল।"
          },
          {
            "en": "As-Sa'di draws the condition out further. The sign, he says, is for a people who know the realities and ponder Allah's dealings with His friends and with His enemies, and so take the lesson, coming to know that the end of wrongdoing is ruin and destruction. A ruin is silent to the crowd that walks past it without looking. It becomes a sign only to the person who stops, reads it, and lets what it says change how he weighs his own road home.",
            "bn": "সাদী শর্তটাকে আরও খুলে বলেন। তাঁর মতে নিদর্শনটি সেই সম্প্রদায়ের জন্য, যারা আসল সত্যগুলো জানে, আর আল্লাহ তাঁর বন্ধুদের সঙ্গে ও শত্রুদের সঙ্গে কেমন আচরণ করেন তা নিয়ে ভাবে। এভাবে তারা শিক্ষা নেয়, বুঝে নেয় যে জুলুমের শেষ পরিণতি ধ্বংস আর বিনাশ। যে ভিড় না তাকিয়ে পাশ কাটিয়ে চলে যায়, তাদের কাছে ধ্বংসস্তূপ চুপ করে থাকে। নিদর্শন হয়ে ওঠে কেবল তার কাছে, যে থামে, পড়ে, আর সেখান থেকে যা শোনে, তা দিয়ে নিজের ফেরার পথের হিসাব নতুন করে কষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Passing Through Weeping",
          "bn": "কাঁদতে কাঁদতে পার হওয়া"
        },
        "p": [
          {
            "en": "The Prophet's own conduct showed what it looks like to read these ruins rightly. Muslim records from 'Abdullah ibn 'Umar that, as they passed with the Messenger of Allah ﷺ through al-Hijr, the dwellings of Thamud, he said, \"Do not enter upon the dwellings of those who wronged themselves except weeping, lest there befall you the like of what befell them,\" and then he urged his mount on and hurried until he had left the valley behind him. The report is in Sahih Muslim, the collection its author confined to what he held to be sound.",
            "bn": "এই ধ্বংসাবশেষ ঠিকভাবে পড়া দেখতে কেমন, নবী ﷺ নিজের আচরণ দিয়েই তা দেখিয়ে গেছেন। মুসলিম আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণনা করেন: তাঁরা রাসূলুল্লাহ ﷺ-এর সঙ্গে হিজর, অর্থাৎ সামূদের বসতির পাশ দিয়ে যাচ্ছিলেন। তখন তিনি বললেন, 'যারা নিজেদের উপর জুলুম করেছে, তাদের বসতিতে কাঁদতে কাঁদতে ছাড়া ঢুকো না, পাছে তাদের যা হয়েছিল তেমন কিছু তোমাদেরও হয়।' তারপর তিনি বাহনকে তাড়া দিলেন, আর দ্রুত চলে উপত্যকাটা পেছনে ফেলে এলেন। বর্ণনাটি সহীহ মুসলিমে আছে। ইমাম মুসলিম এই সংকলনে কেবল সেসব বর্ণনাই রেখেছেন, যেগুলো তাঁর বিচারে সহীহ।"
          },
          {
            "en": "Notice how exactly the hadith meets the verse. The Qur'an says the houses are empty bi-ma zalamu, by the wrong they did; the Prophet ﷺ calls their people alladhina zalamu anfusahum, those who wronged their own selves, the very same word. And his response to the ruins was not to study them coolly from a distance but to weep and to move through quickly, the way a man moves past a warning he has taken fully to heart. The sign was read, and the reading of it changed his pace.",
            "bn": "খেয়াল করুন, হাদিসটি আয়াতের সঙ্গে কতটা হুবহু মিলে যায়। কুরআন বলছে ঘরগুলো খালি পড়ে আছে বিমা জালামূ, তাদের জুলুমের কারণে। আর নবী ﷺ সেই লোকদের বলছেন আল্লাযীনা জালামূ আনফুসাহুম, যারা নিজেদের উপর জুলুম করেছে। শব্দটা ঠিক একই। ধ্বংসাবশেষ দেখে তিনি দূরে দাঁড়িয়ে ঠান্ডা মাথায় খুঁটিয়ে দেখতে বসেননি। তিনি কাঁদলেন আর দ্রুত পার হয়ে গেলেন, যেমন কেউ এমন সতর্কবাণীর পাশ দিয়ে যায়, যা সে পুরোপুরি মনে গেঁথে নিয়েছে। নিদর্শনটি তিনি পড়লেন, আর সেই পড়াই তাঁর চলার গতি বদলে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Saved and the Ruined",
          "bn": "যারা বাঁচল, যারা ধ্বংস হলো"
        },
        "p": [
          {
            "en": "The verse right after the ruins turns toward mercy: and We saved those who believed and were mindful of Allah (27:53). As-Sa'di had already set this up, saying that the one who ponders Allah's dealings learns both halves of the lesson at once, that the end of wrongdoing is ruin, and that the end of faith and justice is deliverance and triumph. The empty houses are only one half of the sign. The other half walked out of that valley alive, and the next verse names them, so the warning is never left standing as only a threat.",
            "bn": "ধ্বংসস্তূপের ঠিক পরের আয়াতটি রহমতের দিকে মোড় নেয়: আর যারা ঈমান এনেছিল ও আল্লাহকে ভয় করত, তাদের আমি রক্ষা করেছিলাম (২৭:৫৩)। সাদী আগেই এর ভিত গড়ে রেখেছিলেন। তিনি বলেছিলেন, যে আল্লাহর আচরণ নিয়ে ভাবে, সে শিক্ষার দুই দিকই একসঙ্গে পায়: জুলুমের শেষ ধ্বংস, আর ঈমান ও ইনসাফের শেষ মুক্তি ও বিজয়। খালি ঘরগুলো নিদর্শনের অর্ধেক মাত্র। বাকি অর্ধেক সেই উপত্যকা থেকে জীবিত বেরিয়ে এসেছিল, আর পরের আয়াতেই তাদের পরিচয় দেওয়া আছে। তাই সতর্কবাণী কখনো শুধু হুমকি হয়ে দাঁড়িয়ে থাকে না।"
          },
          {
            "en": "One thing has to be said plainly. This verse reports what became of Thamud, a people the Qur'an itself condemns for their wrong, and it licenses nothing against any living person or community. Ruins warn the living; they do not arm anyone to sit in judgement over a neighbour, a family, or a people as though they were Thamud. The sign points inward, not outward. It asks the one who reads it what he himself is building, and on what, and whether what he is raising would stand if the ground under it were ever truly tested.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এই আয়াত সামূদের পরিণতির বর্ণনা দেয়, যে সম্প্রদায়কে কুরআন নিজেই তাদের জুলুমের জন্য নিন্দা করেছে, আর এটি কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। ধ্বংসাবশেষ জীবিতদের সতর্ক করে। প্রতিবেশী, পরিবার বা কোনো সম্প্রদায়কে সামূদ ধরে নিয়ে তাদের বিচারে বসার অস্ত্র এটি কাউকে দেয় না। নিদর্শনটি ভেতরের দিকে আঙুল তোলে, বাইরের দিকে নয়। যে পড়ে, তাকে জিজ্ঞেস করে সে নিজে কী গড়ছে, কীসের উপর গড়ছে, আর যা তুলছে তার নিচের জমিন সত্যিই পরীক্ষিত হলে সেটা দাঁড়িয়ে থাকবে কি না।"
          }
        ]
      }
    ]
  },
  "27:54": {
    "sections": [
      {
        "h": {
          "en": "Lot Among the Signs",
          "bn": "নিদর্শনের সারিতে লূত"
        },
        "p": [
          {
            "en": "This verse opens the story of Lot within Sūrat an-Naml, set down just after the account of Thamūd and the schemers of their city. The scene now shifts. And remember Lot, when he said to his people. At-Tabari reads the opening words as We sent Lot to his people, when he said to them, O my people. Al-Qurtubi tells us who those people were: they were the people of Sodom. To them Lot puts a single question, and the whole of 27:54 is that question and nothing else.",
            "bn": "সূরা নমলের ভেতরে লূত (আঃ)-এর কাহিনি শুরু হয় এই আয়াত দিয়ে, সামূদ জাতি আর তাদের শহরের ষড়যন্ত্রকারীদের বৃত্তান্তের ঠিক পরেই। এবার দৃশ্য বদলে যায়। আর স্মরণ কর লূতকে, যখন সে তার সম্প্রদায়কে বলল। তাবারী শুরুর কথাগুলো পড়েন এভাবে: আমি লূতকে তার সম্প্রদায়ের কাছে পাঠিয়েছিলাম, যখন সে তাদের বলল, হে আমার সম্প্রদায়। কুরতুবী জানান এই সম্প্রদায় কারা ছিল: তারা ছিল সদোম নগরের অধিবাসী। তাদের কাছে লূত একটিমাত্র প্রশ্ন রাখেন, আর গোটা ২৭:৫৪ আয়াত সেই প্রশ্ন ছাড়া আর কিছুই নয়।"
          },
          {
            "en": "The question runs: Do you commit the immorality while you are seeing? Ibn Kathir and at-Tabari agree on the deed named here as the fāḥisha, the approaching of males instead of females, which, they say, none among the children of Adam had done before this people. Eight Arabic words carry the whole charge, and its sharpest word is the last, tubṣirūn, while you see. Lot is not only forbidding; he is asking how a thing this plainly wrong can be done by people whose eyes are wide open. Every commentary we have turns on that final verb.",
            "bn": "প্রশ্নটি হলো: তোমরা কি দেখে-শুনে এই অশ্লীল কাজ কর? আয়াত যে কাজকে ফাহিশা বলেছে, সেটি কী, তা নিয়ে ইবন কাসীর ও তাবারী একমত: নারীদের ছেড়ে পুরুষদের কাছে যাওয়া। তাঁদের মতে, এই সম্প্রদায়ের আগে আদম সন্তানদের কেউ এ কাজ করেনি। মাত্র আটটি আরবি শব্দে পুরো অভিযোগটা এসে গেছে, আর সবচেয়ে ধারালো শব্দটি একেবারে শেষে: তুবসিরূন, অর্থাৎ দেখতে দেখতে। লূত শুধু নিষেধ করছেন না। তিনি জিজ্ঞেস করছেন, এত স্পষ্ট একটা অন্যায় চোখ খোলা রেখে মানুষ করে কী করে? আমাদের হাতে যত তাফসীর আছে, সবগুলোর আলোচনা ঘুরেছে ওই শেষ ক্রিয়াটিকে ঘিরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Final Verb",
          "bn": "শেষ ক্রিয়ার দুই পাঠ"
        },
        "p": [
          {
            "en": "The commentators split the verb tubṣirūn two ways, and the split is worth keeping as a real difference. The first reading takes it inwardly: while you see means while you perceive and know that this is a vile deed. At-Tabari, al-Baghawi and al-Muyassar all read it so; the Muyassar renders the phrase while you know its ugliness. On this reading the eye that sees is the eye of understanding, and the charge is that the people sinned with full knowledge of what they were doing.",
            "bn": "তাফসীরকারেরা তুবসিরূন ক্রিয়াটি দুইভাবে বুঝেছেন, আর এই ভিন্নতাকে সত্যিকারের পার্থক্য হিসেবেই মনে রাখা উচিত। প্রথম পাঠে এর অর্থ ভেতরের দেখা: দেখে-শুনে মানে, তোমরা বোঝো এবং জানো যে এটা জঘন্য কাজ। তাবারী, বাগভী আর মুয়াসসার সবাই এভাবেই পড়েছেন। মুয়াসসার কথাটির অর্থ করেছেন: এর কদর্যতা জেনেও। এই পাঠে যে চোখ দেখছে, তা বুঝের চোখ। আর অভিযোগটা হলো, লোকেরা কী করছে তা পুরোপুরি জেনেবুঝেই গুনাহ করছিল।"
          },
          {
            "en": "The second reading takes it outwardly. Al-Qurtubi and al-Baghawi both report it with the words it is said: that while you see means you see each other, every man watching his neighbour, doing this in the open and in company. Al-Qurtubi adds that they would not even conceal themselves, out of sheer insolence and defiance. Ibn Kathir joins the two pictures: you see each other, he writes, and you commit the evil openly in your gatherings. So the first reading faults their knowledge, the second their shamelessness, and the verse holds room for both.",
            "bn": "দ্বিতীয় পাঠে দেখাটা বাইরের চোখের। কুরতুবী ও বাগভী দুজনেই এই মত এনেছেন 'বলা হয়' শব্দে: দেখে-শুনে মানে তোমরা একে অপরকে দেখছ, প্রত্যেকে পাশের জনের দিকে তাকিয়ে আছে, আর প্রকাশ্যে দল বেঁধে এ কাজ করছ। কুরতুবী আরও বলেন, নিছক ঔদ্ধত্য আর নাফরমানির কারণে তারা নিজেদের আড়াল পর্যন্ত করত না। ইবন কাসীর দুটো ছবি এক করেছেন। তিনি লেখেন: তোমরা একে অপরকে দেখছ, আর নিজেদের জমায়েতে প্রকাশ্যে অন্যায় করছ। তাহলে প্রথম পাঠ তাদের দোষ ধরে জেনেশুনে করার জন্য, দ্বিতীয় পাঠ নির্লজ্জতার জন্য। আর আয়াতে দুটোরই জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing That It Is Vile",
          "bn": "জঘন্য জেনেও"
        },
        "p": [
          {
            "en": "Follow the first reading further, for it carries a hard idea. At-Tabari explains while you see as while you perceive that it is an immorality, and he grounds that perception in a fact: you know that none came to this before you. The deed is not something they drifted into by custom or inheritance; they are its inventors, and they know it. Al-Qurtubi presses the point into a verdict. Because they see that it is a fāḥisha, he writes, their sin is the greater for it. Knowledge does not lighten the offence here; it weighs it down.",
            "bn": "প্রথম পাঠটা নিয়ে আরেকটু এগোনো যাক, কারণ এতে একটা কঠিন কথা আছে। তাবারী দেখে-শুনে কথাটির ব্যাখ্যা করেন: তোমরা বুঝতে পারছ যে এটা অশ্লীলতা। আর এই বোঝার ভিত্তি হিসেবে তিনি একটা বাস্তব তথ্য দেন: তোমরা জানো, তোমাদের আগে কেউ এ কাজে আসেনি। অর্থাৎ রীতি বা বাপ-দাদার ধারা ধরে তারা এতে গড়িয়ে পড়েনি। তারাই এর আবিষ্কারক, আর সেটা তারা জানে। কুরতুবী কথাটাকে রায়ে পরিণত করেন। তিনি লেখেন, তারা যেহেতু দেখছে যে এটা ফাহিশা, তাই তাদের গুনাহ আরও বড়। এখানে জ্ঞান অপরাধকে হালকা করে না, বরং আরও ভারী করে।"
          },
          {
            "en": "As-Sa'di gathers the same reading into its fullest form. He calls the deed the hideous act that sound minds and the upright nature recoil from, and that every revealed law has judged ugly. Then, of while you see, he says: you see that, and you know its ugliness, and still you set yourselves against the truth and committed it, out of wrongdoing on your part and brazenness towards Allah. Three things stand in that sentence. The wrong was known. It was chosen against knowledge. And the choice was not weakness but defiance aimed, in the end, at God Himself.",
            "bn": "সা'দী এই পাঠটিকে সবচেয়ে পূর্ণ রূপে তুলে ধরেন। তিনি কাজটিকে বলেন এমন কুৎসিত কাণ্ড, যা থেকে সুস্থ বিবেক আর সঠিক ফিতরত পিছিয়ে আসে, আর নাজিল হওয়া প্রতিটি শরীয়ত যাকে জঘন্য বলে রায় দিয়েছে। তারপর দেখে-শুনে প্রসঙ্গে বলেন: তোমরা তা দেখছ, এর কদর্যতা জানছ, তবু সত্যের বিরুদ্ধে দাঁড়িয়ে তা করে বসেছ, নিজেদের জুলুমের কারণে আর আল্লাহর সামনে ধৃষ্টতা দেখিয়ে। এই এক বাক্যে তিনটি কথা আছে। অন্যায়টা জানা ছিল। জেনেশুনেই তা বেছে নেওয়া হয়েছে। আর এই বেছে নেওয়া দুর্বলতা থেকে নয়। এ ছিল নাফরমানি, যার নিশানা শেষ পর্যন্ত স্বয়ং আল্লাহ।"
          },
          {
            "en": "Al-Baghawi states the plain version of this reading: while you see means you know that it is an immorality. The Muyassar says it almost identically, while you know its ugliness, and then names the result, that they thereby opposed Allah's command and disobeyed His messenger. Put together, these commentators describe a particular kind of sin, the kind done by a person who could give you, if asked, an accurate account of exactly what is wrong with it. That is the sin the first reading exposes: not blindness, but a clear sight that changes nothing in the hand.",
            "bn": "বাগভী এই পাঠের সহজ রূপটি বলেন: দেখে-শুনে মানে তোমরা জানো যে এটা অশ্লীলতা। মুয়াসসারও প্রায় একই কথা বলেন, এর কদর্যতা জেনেও; তারপর এর ফলও বলে দেন: এভাবে তারা আল্লাহর হুকুমের বিরোধিতা করল আর তাঁর রাসূলের নাফরমানি করল। সব মিলিয়ে এই তাফসীরকারেরা বিশেষ এক ধরনের গুনাহের ছবি আঁকেন। এ গুনাহ সেই মানুষের, যাকে জিজ্ঞেস করলে সে ঠিকঠাক বলে দিতে পারবে এতে ঠিক কী দোষ। প্রথম পাঠ এই গুনাহকেই সামনে আনে: অন্ধত্ব নয়, বরং এমন পরিষ্কার দৃষ্টি, যা হাতের কাজে কিছুই বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin Without a Curtain",
          "bn": "পর্দাহীন গুনাহ"
        },
        "p": [
          {
            "en": "The second reading looks at where the deed was done, not only at what was known. Al-Qurtubi's it is said has it that they did this within sight of each other, each looking on. And he adds the detail that fixes the picture: they would not screen themselves from view, out of insolence and rebellion. Al-Baghawi reports the same, in nearly the same words, that they saw each other and would not hide, out of sheer defiance. A wrong that once at least sought the dark had, in them, stopped bothering to.",
            "bn": "দ্বিতীয় পাঠ শুধু কী জানা ছিল তা দেখে না, কাজটা কোথায় হতো সেদিকেও তাকায়। কুরতুবী 'বলা হয়' বলে যে মত আনেন, তাতে আছে: তারা একে অপরের চোখের সামনেই এটা করত, প্রত্যেকে তাকিয়ে দেখত। তারপর তিনি এমন একটা খুঁটিনাটি যোগ করেন, যাতে ছবিটা পুরো স্পষ্ট হয়ে যায়: ঔদ্ধত্য আর বিদ্রোহের কারণে তারা নিজেদের আড়াল করত না। বাগভীও প্রায় একই ভাষায় একই কথা বলেন: তারা একে অপরকে দেখত, লুকাত না, নিছক নাফরমানি থেকে। অন্যায় একসময় অন্তত অন্ধকার খুঁজত। তাদের মধ্যে এসে সেটুকু কষ্টও আর কেউ করত না।"
          },
          {
            "en": "Ibn Kathir carries this furthest. Commenting on while you see, he writes that each of them saw the other, and he glosses the scene in a telling phrase: and you commit the evil in your assembly. The word he uses is nādī, the public gathering, the council where a town does its business in full view. A sin had moved out of the private room and into the meeting hall. It was no longer a thing done and then regretted, but a thing done and displayed, before an audience that neither looked away nor objected to it.",
            "bn": "ইবন কাসীর একে সবচেয়ে দূর পর্যন্ত নিয়ে যান। দেখে-শুনে প্রসঙ্গে তিনি লেখেন, তাদের প্রত্যেকে অন্যকে দেখত, আর দৃশ্যটাকে তিনি এক তাৎপর্যপূর্ণ কথায় ধরেন: আর তোমরা তোমাদের মজলিসে এই অন্যায় কর। তিনি যে শব্দটি ব্যবহার করেন তা নাদী, অর্থাৎ প্রকাশ্য জমায়েত, সেই মজলিস যেখানে একটা জনপদ সবার চোখের সামনে নিজের কাজকারবার সারে। গুনাহ তখন ঘরের কোণ থেকে বেরিয়ে মজলিসের মাঝখানে চলে এসেছে। তা আর এমন কিছু ছিল না যা করে পরে আফসোস হয়, বরং এমন কিছু যা করে দেখানো হয়, এমন শ্রোতার সামনে যারা না চোখ সরাত, না আপত্তি করত।"
          }
        ]
      },
      {
        "h": {
          "en": "When Shame Departs",
          "bn": "লজ্জা যখন চলে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries gathered for this verse attaches a hadith to it, and that is worth saying plainly rather than filling the gap with a weak report. But the second reading, the reading about sinning in the open, meets a theme the Prophet ﷺ spoke of often: ḥayāʾ, the sense of shame that makes a person recoil from the ugly. The people of Lot had lost exactly this. Their defiance was not only of a law outside them; it was the silencing of a guard within, the inner reluctance that makes a wrong seek cover in the first place.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো জড়ো করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি। দুর্বল কোনো বর্ণনা দিয়ে ফাঁকটা ভরানোর চেয়ে কথাটা সোজাসুজি বলে দেওয়াই ভালো। তবে দ্বিতীয় পাঠ, মানে প্রকাশ্যে গুনাহ করার পাঠ, এমন এক বিষয়ের সঙ্গে মেলে যার কথা নবী ﷺ প্রায়ই বলতেন: হায়া, সেই লজ্জাবোধ যা মানুষকে কুৎসিত জিনিস থেকে পিছিয়ে আনে। লূতের সম্প্রদায় ঠিক এটাই হারিয়েছিল। তাদের নাফরমানি শুধু বাইরের কোনো বিধানের বিরুদ্ধে ছিল না। তারা ভেতরের এক পাহারাদারকেও চুপ করিয়ে দিয়েছিল, সেই ভেতরের সংকোচ, যার কারণে অন্যায় শুরুতেই আড়াল খোঁজে।"
          },
          {
            "en": "The Prophet ﷺ said, as al-Bukhari records in his Ṣaḥīḥ on the authority of Abu Mas'ud: Among the words people received from the earliest prophethood is this, if you feel no shame, then do as you wish. The wording is Bukhari's, and its soundness rests on his having placed it in the Ṣaḥīḥ; this is a general principle about ḥayāʾ, not a narration reported about the people of Lot. Read with our verse, its force is plain. Shame is the brake. Where it still works, a person hides a wrong, which at least concedes it is wrong.",
            "bn": "নবী ﷺ বলেছেন, বুখারী তাঁর সহীহ গ্রন্থে আবু মাসঊদ (রাঃ) থেকে যেমন বর্ণনা করেছেন: আগের নবুয়তের বাণী থেকে মানুষ যা পেয়েছে, তার একটি হলো: যদি তোমার লজ্জা না থাকে, তবে যা খুশি করো। শব্দগুলো বুখারীর। এটি সহীহ হওয়ার ভিত্তি হলো, তিনি একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। এটি হায়া নিয়ে একটি সাধারণ নীতি, লূতের সম্প্রদায় সম্পর্কে বর্ণিত কোনো হাদিস নয়। আমাদের আয়াতের পাশে রেখে পড়লে এর জোর পরিষ্কার বোঝা যায়। লজ্জা হলো ব্রেক। যেখানে তা এখনো কাজ করে, সেখানে মানুষ অন্যায় লুকায়, আর লুকানো মানেই অন্তত এটুকু মেনে নেওয়া যে কাজটা অন্যায়।"
          },
          {
            "en": "Take the brake away, and the sequence the second reading described follows on its own. First the wrong is done in private, with some unease. Then the unease wears thin, and it is done without it. Then, with nothing left to make it hide, it is done in the open, in the assembly, as the people of Lot did. The hadith names the end of that road without flinching: when shame is gone, nothing fences off conduct any longer, and a person simply does as he wishes. The verse shows a people who had arrived there.",
            "bn": "ব্রেকটা সরিয়ে নিন, তাহলে দ্বিতীয় পাঠ যে ধাপগুলোর কথা বলেছে, সেগুলো আপনা থেকেই চলে আসে। প্রথমে অন্যায়টা গোপনে হয়, মনে খানিকটা খচখচানি নিয়ে। তারপর খচখচানিটা ক্ষয়ে যায়, আর কাজটা চলে তা ছাড়াই। তারপর লুকানোর আর কোনো তাগিদ না থাকায় কাজটা হয় প্রকাশ্যে, মজলিসে, যেমনটা লূতের সম্প্রদায় করত। হাদিসটি সেই পথের শেষ মাথার কথা অকপটে বলে দেয়: লজ্জা চলে গেলে আচরণের চারপাশে আর কোনো বেড়া থাকে না, মানুষ স্রেফ যা খুশি তাই করে। আয়াতটি এমন এক সম্প্রদায়কে দেখায়, যারা ঠিক সেখানে পৌঁছে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Conduct, Not a People",
          "bn": "আচরণ, কোনো জাতি নয়"
        },
        "p": [
          {
            "en": "This needs saying as plainly as the verse itself speaks. What the verse condemns is a conduct, the fāḥisha, as the Qur'an frames it; it is not a verdict handed to anyone on a modern social category, and not a charge against any living person or community. The commentators here speak only of what they name, a people and their deeds, and the account licenses nothing against anyone alive today. No reader is given a slur to use, a caricature to repeat, or a person to accuse. To treat the verse as permission for any of that is to misread it.",
            "bn": "আয়াত যতটা সোজাসুজি কথা বলে, এ কথাটাও ততটাই সোজাসুজি বলা দরকার। আয়াত যার নিন্দা করছে, তা একটি আচরণ, কুরআনের ভাষায় ফাহিশা। এটা আধুনিক কোনো সামাজিক শ্রেণি নিয়ে কারও হাতে তুলে দেওয়া রায় নয়, আর আজ বেঁচে থাকা কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে অভিযোগও নয়। এখানকার তাফসীরকারেরা কেবল তা-ই বর্ণনা করেন, যা আয়াতে আছে: একটি সম্প্রদায় আর তাদের কাজ। এই বৃত্তান্ত আজ জীবিত কারও বিরুদ্ধে কিছুরই অনুমতি দেয় না। কোনো পাঠকের হাতে এটি গালি দেওয়ার শব্দ তুলে দেয় না, ব্যঙ্গ করে বলার মতো ছবিও দেয় না, অভিযোগ করার মতো কোনো মানুষও দেয় না। আয়াতকে এসবের অনুমতি ভাবা মানে একে ভুল বোঝা।"
          },
          {
            "en": "And whatever judgement the deed deserves is not the reader's to carry out. In Islam a matter like this belongs to Allah, who alone knows and alone requites, and, in this world, to lawful authority acting under due process, never to private hands. The verse gives no warrant for anyone to threaten, expose, harm or take the law upon a neighbour. Lot himself only spoke and warned; he raised a question, not a mob. The dignity every human being is owed stands untouched by this passage. What it asks of me is to look honestly at my own open-eyed wrongs, not to hunt for someone else's.",
            "bn": "আর কাজটি যে বিচারেরই যোগ্য হোক, তা কার্যকর করা পাঠকের কাজ নয়। ইসলামে এমন বিষয় আল্লাহর হাতে, যিনি একাই জানেন, একাই প্রতিদান দেন। আর এ দুনিয়ায় তা বৈধ কর্তৃপক্ষের হাতে, যারা যথাযথ বিচারপ্রক্রিয়া মেনে কাজ করে; কখনোই কোনো ব্যক্তির নিজের হাতে নয়। প্রতিবেশীকে হুমকি দেওয়া, তার বিষয় ফাঁস করে দেওয়া, ক্ষতি করা বা তার ব্যাপারে আইন নিজের হাতে তুলে নেওয়া, এর কোনোটিরই অনুমতি এ আয়াত দেয় না। লূত নিজেও কেবল কথা বলেছিলেন আর সতর্ক করেছিলেন। তিনি প্রশ্ন তুলেছিলেন, লোক খেপিয়ে দল জড়ো করেননি। প্রতিটি মানুষের প্রাপ্য মর্যাদা এ আয়াতে একটুও খাটো হয় না। আয়াত আমার কাছে চায়, আমি নিজের দেখে-শুনে করা অন্যায়গুলোর দিকে সৎভাবে তাকাই, অন্যের অন্যায় খুঁজে বেড়াই না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Eye That Is Watched",
          "bn": "যে চোখের উপরও নজর আছে"
        },
        "p": [
          {
            "en": "Hold the two readings together and a single thought appears. The people saw, by knowledge and by eye; they knew the deed and they watched each other do it. But a question hides inside their seeing: if they could see, who was seeing them? As-Sa'di had already named their fault as brazenness towards Allah, and brazenness assumes a presence one is being brazen before. The verse speaks of eyes that were open to everything except the one gaze that mattered. They watched one another and forgot that they themselves were watched.",
            "bn": "দুটি পাঠকে একসঙ্গে ধরলে একটা ভাবনা ফুটে ওঠে। লোকেরা দেখত, জ্ঞানেও আর চোখেও: কাজটা তারা জানত, আর একে অপরকে তা করতে দেখত। কিন্তু তাদের এই দেখার ভেতরেই একটা প্রশ্ন লুকিয়ে আছে: তারা তো দেখছিল, কিন্তু কে তাদের দেখছিল? সা'দী আগেই তাদের দোষের নাম দিয়েছিলেন আল্লাহর সামনে ধৃষ্টতা। আর ধৃষ্টতা মানেই কারও সামনে ধৃষ্টতা, অর্থাৎ সেখানে কেউ একজন উপস্থিত আছেন। আয়াত এমন চোখের কথা বলে, যা সবকিছুর দিকে খোলা ছিল, শুধু সেই একটি দৃষ্টি ছাড়া, যা আসলেই গুরুত্বপূর্ণ। তারা একে অপরকে দেখত, অথচ ভুলে গিয়েছিল যে তাদের উপরও একজনের নজর আছে।"
          },
          {
            "en": "This is where the verse stops being about them and starts being about the reader. Every sin I commit, I commit while seeing, in both of the verse's senses: I know what it is, and I do it before a Witness who never looks away. The people of Lot are an extreme, a people who had silenced even the shame of other men's eyes. Most of us are not there. But the smaller version is near at hand whenever I do a known wrong and comfort myself that no one saw, having forgotten the only Seer whose sight is never absent.",
            "bn": "এখানে এসে আয়াত আর তাদের নিয়ে নয়, পাঠককে নিয়ে কথা বলতে শুরু করে। আমি যে গুনাহই করি, তা দেখে-শুনেই করি, আয়াতের দুই অর্থেই: আমি জানি কাজটা কী, আর তা করি এমন এক সাক্ষীর সামনে, যিনি কখনো চোখ ফিরিয়ে নেন না। লূতের সম্প্রদায় চরম এক দৃষ্টান্ত, অন্য মানুষের চোখের লজ্জাটুকুও তারা চাপা দিয়ে ফেলেছিল। আমরা বেশিরভাগই অতদূর যাইনি। কিন্তু এরই ছোট রূপটা খুব কাছেই থাকে। যখনই জেনেশুনে কোনো অন্যায় করি আর মনকে সান্ত্বনা দিই যে কেউ তো দেখেনি, তখন আমি ভুলে বসি সেই একমাত্র দ্রষ্টাকে, যাঁর দৃষ্টি কখনো সরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking the Question Home",
          "bn": "প্রশ্নটা নিজের ঘরে"
        },
        "p": [
          {
            "en": "So the verse hands me Lot's question, with my own name in it. Do you commit the wrong while you see? The sins I should fear most are not the ones I fall into unawares, but the ones I walk toward with open eyes, having first talked myself past something I already knew. I call a clear thing unclear so I can keep doing it. I promise to stop later. I tell myself this once does not count. Each of these is a small exercise in sinning while seeing, and the verse names it for what it is.",
            "bn": "তাই আয়াত লূতের প্রশ্নটা আমার হাতে তুলে দেয়, তাতে আমার নিজের নাম লেখা। তুমি কি দেখে-শুনে অন্যায় কর? যে গুনাহকে আমার সবচেয়ে বেশি ভয় করা উচিত, তা অজান্তে পড়ে যাওয়া গুনাহ নয়। সেটা সেই গুনাহ, যার দিকে আমি খোলা চোখে হেঁটে যাই, আগে থেকে যা জানতাম, নিজেকে বুঝিয়ে-সুঝিয়ে তা পাশ কাটিয়ে। স্পষ্ট জিনিসকে অস্পষ্ট বলি, যাতে করে যেতে পারি। বলি, পরে ছেড়ে দেব। নিজেকে বলি, এই একবারে কিছু হবে না। এর প্রতিটিই দেখে-শুনে গুনাহ করার ছোট্ট মহড়া, আর আয়াত একে তার আসল চেহারায় চিনিয়ে দেয়।"
          },
          {
            "en": "The people in the story did not stop, and the sūra goes on to tell what came of them. That ending is not mine to borrow as a threat against anyone. What is mine is the warning folded into the question itself, before any punishment is named: a wrong seen clearly and done anyway is the heaviest kind, and the shame that would once have hidden it is worth guarding as a mercy. The honest answer to are you doing it while you see is often yes. The verse asks it so that, this time, I might stop.",
            "bn": "কাহিনির লোকেরা থামেনি, আর সূরা এরপর জানায় তাদের পরিণতি কী হয়েছিল। সেই পরিণতি ধার করে কাউকে হুমকি দেওয়ার অধিকার আমার নেই। আমার ভাগে যা পড়ে, তা হলো প্রশ্নটার ভেতরেই লুকানো সতর্কবাণী, কোনো শাস্তির কথা আসার আগেই: স্পষ্ট দেখেও যে অন্যায় করা হয়, সেটাই সবচেয়ে ভারী। আর যে লজ্জা একসময় অন্যায়কে আড়ালে রাখত, তাকে রহমত মনে করে আগলে রাখা উচিত। তুমি কি দেখে-শুনে করছ? এর সৎ উত্তর প্রায়ই, হ্যাঁ। আয়াত প্রশ্নটা করে, যেন এবার হয়তো আমি থামি।"
          }
        ]
      }
    ]
  },
  "27:56": {
    "sections": [
      {
        "h": {
          "en": "A Reply That Answers Nothing",
          "bn": "যে জবাবে কোনো উত্তর নেই"
        },
        "p": [
          {
            "en": "Fa-ma kana jawaba qawmihi illa an qalu: and the answer of his people was nothing but that they said. In 27:54 and 27:55 Lut (AS) had put two questions to his people and closed with a judgement of his own, that they were a people behaving ignorantly. This verse is their reply. It opens with fa, then, which ties the reply directly to what he had just said; the near-identical line in 7:82 opens with wa, and.",
            "bn": "ফামা কানা জাওয়াবা কাওমিহী ইল্লা আন কালূ: তার সম্প্রদায়ের জবাব এ কথা বলা ছাড়া আর কিছুই ছিল না। ২৭:৫৪ ও ২৭:৫৫ আয়াতে লূত (আঃ) তাঁর সম্প্রদায়কে দুটি প্রশ্ন করেছিলেন, আর শেষে নিজের রায় দিয়েছিলেন: তোমরা এমন জাতি যারা মূর্খের আচরণ করছ। এ আয়াত তাদের জবাব। শুরু হয়েছে 'ফা' দিয়ে, যার অর্থ তখন বা অতঃপর। এই অব্যয় জবাবটিকে সরাসরি তাঁর সদ্য বলা কথার সঙ্গে জুড়ে দেয়। ৭:৮২ আয়াতে প্রায় হুবহু একই বাক্য শুরু হয়েছে 'ওয়া' দিয়ে, অর্থাৎ আর।"
          },
          {
            "en": "As-Sa'di begins by listing what the answer was not. It was not acceptance, he writes, nor being held back, nor taking heed and remembering. Their answer was opposition and contradiction, and a threat against their sincere adviser and trustworthy messenger: exile from his homeland, and being driven from his town. Lut had asked whether they did this deed, and they did not deny it, explain it or defend it. The whole of their reply is about him and his household, and none of it is about his question.",
            "bn": "সা'দী শুরু করেন জবাবটা কী ছিল না, তার তালিকা দিয়ে। তা কবুল করা ছিল না, থেমে যাওয়া ছিল না, উপদেশ নিয়ে সজাগ হওয়াও ছিল না। তাদের জবাব ছিল বিরোধিতা আর পাল্টা কথা। সঙ্গে ছিল তাদের কল্যাণকামী নবী ও বিশ্বস্ত রাসূলের প্রতি হুমকি: তাঁকে দেশছাড়া করা হবে, নিজের জনপদ থেকে তাড়িয়ে দেওয়া হবে। লূত (আঃ) জিজ্ঞেস করেছিলেন, তোমরা কি এ কাজ কর? তারা অস্বীকার করেনি, ব্যাখ্যাও দেয়নি, পক্ষেও কিছু বলেনি। পুরো জবাবটাই তাঁকে আর তাঁর পরিবারকে নিয়ে। তাঁর প্রশ্নের ধারেকাছেও তা যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Town, Their Exile",
          "bn": "জনপদ তোমাদের, নির্বাসন তাদের"
        },
        "p": [
          {
            "en": "At-Tabari explains that Lut's people had no answer for him, when he forbade them what Allah had commanded him to forbid, except some of them saying to others: expel the family of Lut from your town. The Muyassar reads it the same way, as the saying of some of them to others. He is spoken about, as a matter the town has to settle among itself. Their reply is not an answer given to him at all; it is a decision taken about him.",
            "bn": "তাবারী ব্যাখ্যা করেন: আল্লাহ লূত (আঃ)-কে যা থেকে নিষেধ করতে বলেছিলেন, তিনি যখন তাদের তা থেকে নিষেধ করলেন, তখন তাঁর জন্য তাদের কোনো জবাব ছিল না। ছিল শুধু একে অপরকে বলা: লূতের পরিবারকে তোমাদের জনপদ থেকে বের করে দাও। মুয়াসসারও একইভাবে পড়ে, এটা তাদের নিজেদের মধ্যে বলাবলি। তাঁকে নিয়ে কথা হচ্ছে, যেন তিনি এমন এক বিষয় যার মীমাংসা জনপদকে নিজেদের মধ্যেই করতে হবে। এটা তাঁকে দেওয়া কোনো জবাবই নয়, তাঁর ব্যাপারে নেওয়া এক সিদ্ধান্ত।"
          },
          {
            "en": "Min qaryatikum, from your town: the speakers hand the town to one another as its owners, and set Lut's household outside it. Ibn Kathir draws out their logic: expel them from among you, for they are not fit to be your neighbours in your land. And the household has a name here. In 7:82 the people say only akhrijuhum, expel them; in this verse they say akhriju al Lut, expel the family of Lut, as one body. 27:57 answers with the same unit: so We saved him and his family, except his wife.",
            "bn": "মিন কারইয়াতিকুম, তোমাদের জনপদ থেকে। বক্তারা জনপদটাকে একে অপরের হাতে তুলে দিচ্ছে, যেন তারাই এর মালিক। আর লূতের পরিবারকে রাখছে তার বাইরে। ইবন কাসীর তাদের যুক্তিটা খুলে বলেন: ওদেরকে তোমাদের মাঝখান থেকে বের করে দাও, তোমাদের দেশে তোমাদের প্রতিবেশী হওয়ার যোগ্য ওরা নয়। এখানে পরিবারটির নামও আছে। ৭:৮২ আয়াতে লোকেরা শুধু বলে 'আখরিজূহুম', ওদের বের করে দাও। এ আয়াতে বলে 'আখরিজূ আলা লূত', লূতের পরিবারকে বের করে দাও, পুরো ঘরটাকে এক দল ধরে। ২৭:৫৭ আয়াত জবাব দেয় সেই একই দল দিয়ে: অতঃপর আমি তাকে ও তার পরিবারকে রক্ষা করলাম, তার স্ত্রী ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Purity Spoken as a Jeer",
          "bn": "ঠাট্টার মুখে পবিত্রতা"
        },
        "p": [
          {
            "en": "Innahum unasun yatatahharun: they are people who keep themselves pure. At-Tabari carries a gloss on it through three chains that run through Mujahid, one of them reaching back to Ibn 'Abbas. Each names what Lut's household kept clear of, and the two that stop at Mujahid add a phrase that sets the tone: istihza'an bihim, in mockery of them. One of them has him say, they say that, mocking them. Al-Qurtubi relays the same from Mujahid in a single line: they said it in mockery. On this reading the word pure is a sneer.",
            "bn": "ইন্নাহুম উনাসুন ইয়াতাতাহহারূন: এরা এমন লোক যারা পবিত্র থাকতে চায়। তাবারী এর ব্যাখ্যা আনেন মুজাহিদের মধ্য দিয়ে আসা তিনটি সূত্রে, যার একটি পৌঁছেছে ইবন আব্বাস (রাঃ) পর্যন্ত। প্রতিটিতেই বলা আছে লূতের পরিবার কোন জিনিস থেকে দূরে থাকত। আর যে দুটি সূত্র মুজাহিদে গিয়ে থামে, সেগুলোতে এমন একটি কথা যোগ হয়েছে যা পুরো সুরটাই ঠিক করে দেয়: ইসতিহযাআন বিহিম, তাদের নিয়ে ঠাট্টা করে। তার একটিতে কথাটা এরকম: তারা ঠাট্টা করে এ কথা বলত। কুরতুবীও মুজাহিদ থেকে এক লাইনে একই কথা আনেন: তারা কথাটা বলেছিল বিদ্রূপ করে। এই পাঠে 'পবিত্র' শব্দটা আসলে খোঁচা।"
          },
          {
            "en": "The Muyassar keeps the same reading in plain words: they are people who hold themselves above the deed, yatanazzahun, and they said it in mockery of them. At-Tabari, al-Baghawi, as-Sa'di, the Muyassar and the Jalalayn on quranx all name what the household kept clear of as the very deed Lut had named in 27:55, and this article will not describe it beyond the Qur'an's own words. What matters here is the tone. In the town's mouth, purity was something to laugh at, as if to say: these people think they are too clean for us.",
            "bn": "মুয়াসসার সহজ ভাষায় একই পাঠ রাখে: এরা এমন লোক যারা ওই কাজ থেকে নিজেদের ঊর্ধ্বে রাখে, ইয়াতানাযযাহূন। আর কথাটা তারা বলেছিল ঠাট্টা করে। তাবারী, বাগাভী, সা'দী, মুয়াসসার এবং কুরানএক্স-এ থাকা জালালাইন সবাই বলেন, লূতের পরিবার দূরে থাকত ঠিক সেই কাজ থেকে, যার কথা লূত (আঃ) ২৭:৫৫ আয়াতে বলেছিলেন। কুরআনের নিজের শব্দের বাইরে এ লেখা সে কাজের আর কোনো বিবরণ দেবে না। এখানে আসল বিষয় হলো সুর। জনপদের মুখে পবিত্রতা ছিল হাসির খোরাক, যেন তারা বলছে: এরা নিজেদের আমাদের চেয়ে বেশি পরিষ্কার মনে করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blamed for Being Blameless",
          "bn": "নির্দোষ হওয়াই যখন দোষ"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari, hears the sentence another way. He recited the phrase and said: 'abuhum bi-ghayri 'ayb, they found fault with them where there was no fault, meaning that they keep themselves pure of evil deeds. Al-Qurtubi relays him with an oath inside the words: they faulted them, by Allah, with no fault. Qatada's remark does not speak of mockery at all. Taken on its own terms, what the speakers said of Lut's household was simply true, and they offered that truth as grounds for exile.",
            "bn": "তাবারীতে কাতাদা বাক্যটা শোনেন অন্যভাবে। তিনি আয়াতাংশটি পড়ে বলেন: আবূহুম বিগাইরি আইব, দোষ না থাকা সত্ত্বেও তারা তাদের দোষ ধরল। অর্থাৎ এরা মন্দ কাজ থেকে নিজেদের পবিত্র রাখে। কুরতুবী কাতাদার কথাটা আনেন ভেতরে একটা কসমসহ: আল্লাহর কসম, কোনো দোষ ছাড়াই তারা তাদের দোষী বানাল। কাতাদার কথায় ঠাট্টার কোনো উল্লেখই নেই। সে কথা যেমন আছে তেমন নিলে, লূতের পরিবার সম্পর্কে বক্তারা যা বলেছিল তা আসলে সত্য। আর সেই সত্যকেই তারা বানাল নির্বাসনের কারণ।"
          },
          {
            "en": "Ibn Kathir explains the word a third way, without the language of mockery: yataharrajun, they feel too constrained to do what you do. None of the commentators fetched here argues one reading against another. Mujahid hears a sneer; Qatada, a fault made out of a virtue; Ibn Kathir, a plain description of the believers' unease. They differ on what the speakers felt as they spoke. They agree on the substance: the household's only offence was that it would not take part.",
            "bn": "ইবন কাসীর শব্দটার ব্যাখ্যা দেন তৃতীয়ভাবে, ঠাট্টার কোনো কথা না তুলে: ইয়াতাহাররাজূন, তোমরা যা কর তা করতে তাদের মনে বাধে। এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই একটির বিপক্ষে আরেকটির পক্ষে যুক্তি দেয় না। মুজাহিদ শোনেন বিদ্রূপ। কাতাদা দেখেন এমন দোষ, যা বানানো হয়েছে একটা গুণ থেকে। ইবন কাসীর দেখেন মুমিনদের অস্বস্তির সাদামাটা বর্ণনা। বলার সময় বক্তাদের মনে কী ছিল, সেখানে তাঁদের পার্থক্য। মূল কথায় তাঁরা একমত: পরিবারটির একমাত্র অপরাধ, তারা ওই কাজে শরিক হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusing Even to Approve",
          "bn": "সায় দিতেও অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir's gloss has a second half that is easy to pass over. They hold back from doing what you do, he writes, wa min iqrarikum 'ala sani'ikum, and from approving you in your conduct. Lut's household was not faulted only for abstaining. It would not let the deed stand as acceptable. That, on his paraphrase, is why the town judged them unfit to be its neighbours. Keeping out of a wrong is not the same as declining to bless it when everyone around has blessed it, and it was the second the town could not bear.",
            "bn": "ইবন কাসীরের ব্যাখ্যার দ্বিতীয় অর্ধেকটা সহজেই চোখ এড়িয়ে যায়। তিনি লেখেন, তোমরা যা কর তা করতে তাদের বাধে, ওয়া মিন ইকরারিকুম আলা সানীইকুম, আর তোমাদের এ আচরণে সায় দিতেও বাধে। লূতের পরিবারকে শুধু দূরে থাকার জন্য দোষী করা হয়নি। তারা কাজটাকে মেনে নেওয়ার মতো বলে চলতে দেয়নি। তাঁর ব্যাখ্যায় এ কারণেই জনপদ তাদের প্রতিবেশী হওয়ার অযোগ্য ঠাওরাল। অন্যায় থেকে সরে থাকা আর চারপাশের সবাই সায় দেওয়ার পরও নিজে সায় না দেওয়া, দুটো এক জিনিস নয়। আর জনপদ সহ্য করতে পারেনি এই দ্বিতীয়টাই।"
          },
          {
            "en": "As-Sa'di supplies the question the verse leaves unspoken. It is as if they were asked: what do you hold against them, and what is their sin that calls for expulsion? And they answered: they are people who keep themselves pure. His verdict follows: they made the best of good deeds stand in the place of the ugliest of evil ones. Nor were they content with disobeying their prophet's warning; they went on until they reached the point of driving him out. Values were turned upside down, and the response grew from refusing the warning to removing the messenger.",
            "bn": "আয়াত যে প্রশ্নটা মুখে আনেনি, সা'দী তা জুড়ে দেন। যেন তাদের জিজ্ঞেস করা হলো: ওদের বিরুদ্ধে তোমাদের আপত্তিটা কী, ওদের এমন কী গুনাহ যার জন্য বের করে দিতে হবে? তারা জবাব দিল: এরা এমন লোক যারা পবিত্র থাকতে চায়। এরপর তাঁর রায়: সবচেয়ে উত্তম নেক কাজকে তারা বসিয়ে দিল সবচেয়ে কুৎসিত গুনাহর জায়গায়। নবীর উপদেশ অমান্য করেই তারা ক্ষান্ত হয়নি, শেষে তাঁকে বের করে দেওয়া পর্যন্ত পৌঁছে গেল। ভালো-মন্দের পাল্লা উল্টে গিয়েছিল। আর প্রতিক্রিয়াও বেড়েছিল ধাপে ধাপে: আগে সতর্কবাণী প্রত্যাখ্যান, তারপর রাসূলকেই সরিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Turned Back",
          "bn": "যে কথা তাদের দিকেই ফিরল"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a saying he quotes without naming its source: al-bala' muwakkal bil-mantiq, trial is entrusted to speech. They said, put them out of your town, they are people who keep themselves pure. The implied sense of those words, he writes, is this: and you are stained with filth and foulness, which calls for punishment to come down on your town, and for the rescue of whoever leaves it. Their own sentence, read to its end, already held the outcome.",
            "bn": "সা'দী শেষ করেন একটি উক্তি দিয়ে, যার উৎস তিনি উল্লেখ করেন না: আল-বালাউ মুওয়াক্কালুন বিল-মানতিক, বিপদ বাঁধা থাকে মুখের কথার সঙ্গে। তারা বলেছিল, ওদের তোমাদের জনপদ থেকে বের করে দাও, এরা এমন লোক যারা পবিত্র থাকতে চায়। তাঁর মতে এ কথার ভেতরের অর্থ দাঁড়ায়: আর তোমরা নোংরা ও কলুষে মাখামাখি। আর সেই কলুষ ডেকে আনে তোমাদের জনপদে শাস্তি, আর যে সেখান থেকে বেরিয়ে যায় তার মুক্তি। তাদের নিজেদের বাক্যটাই, শেষ পর্যন্ত পড়লে, পরিণতিটা আগেই ধরে রেখেছিল।"
          },
          {
            "en": "The next two verses carry that out. So We saved him and his family, except his wife; We destined her to be among those who remained behind (27:57). And We rained upon them a rain, and evil was the rain of those who had been warned (27:58). The household the town meant to throw out was brought out safe. Ibn Kathir compresses the turn into a line: they resolved on it, and Allah destroyed them, and for the disbelievers there is the like of it, the wording of 47:10.",
            "bn": "পরের দুটি আয়াত ঠিক সেটাই ঘটায়। অতঃপর আমি তাকে ও তার পরিবারকে রক্ষা করলাম, তার স্ত্রী ছাড়া; তার ব্যাপারে আমি নির্ধারণ করে রেখেছিলাম, সে পেছনে থেকে যাওয়াদের দলে থাকবে (২৭:৫৭)। আর আমি তাদের উপর বর্ষালাম এক বৃষ্টি, যাদের সতর্ক করা হয়েছিল তাদের সে বৃষ্টি কতই না মন্দ (২৭:৫৮)! যে পরিবারকে জনপদ তাড়িয়ে দিতে চেয়েছিল, তাদের নিরাপদে বের করে আনা হলো। ইবন কাসীর মোড়টাকে এক লাইনে বেঁধে দেন: তারা এর সংকল্প করল, আল্লাহ তাদের ধ্বংস করলেন, আর কাফিরদের জন্য আছে অনুরূপ পরিণতি। শেষ কথাটা ৪৭:১০ আয়াতের শব্দ।"
          },
          {
            "en": "The abridged English Ibn Kathir adds two links to our verse. On 27:58 he explains the warned as those against whom the proof was established and whom the warning reached, who opposed the Messenger, denied him, and resolved to drive him out from among them; the plan voiced here is part of what made them the warned. And on 27:57 he says the wife was destroyed with her people because she helped them in what they did and approved of their deeds. She who stayed behind is explained by the very approval her household refused.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আমাদের আয়াতের সঙ্গে আরও দুটি যোগসূত্র দেখায়। ২৭:৫৮ আয়াতে তিনি 'সতর্ককৃত' বলতে বোঝান তাদের, যাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়েছিল আর যাদের কাছে সতর্কবাণী পৌঁছেছিল, তবু তারা রাসূলের বিরোধিতা করেছিল, তাঁকে মিথ্যা বলেছিল এবং তাঁকে তাদের মাঝখান থেকে বের করে দেওয়ার সংকল্প করেছিল। অর্থাৎ এখানে মুখে আনা পরিকল্পনাটাও তাদের সতর্ককৃতদের দলে ফেলার অংশ। আর ২৭:৫৭ আয়াতে তিনি বলেন, স্ত্রী তার সম্প্রদায়ের সঙ্গে ধ্বংস হয়েছিল, কারণ সে তাদের কাজে সাহায্য করত আর তাদের কুকর্মে সায় দিত। যে পেছনে রয়ে গেল, তার ব্যাখ্যা সেই সায় দেওয়াই, যা তার পরিবার অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Frame, Several Replies",
          "bn": "একই কাঠামো, ভিন্ন ভিন্ন জবাব"
        },
        "p": [
          {
            "en": "The Qur'an tells this exchange more than once, and the replies it records differ. 7:82 gives the words of our verse, with them in place of the family of Lut. In 26:167 the people threaten Lut (AS) to his face: if you do not stop, O Lut, you will surely be among those expelled. And in 29:29, after he names their deeds, the frame of our verse returns, fa-ma kana jawaba qawmihi illa an qalu, with a different ending: bring us Allah's punishment, if you are of the truthful.",
            "bn": "কুরআন এই কথোপকথন একাধিকবার বলেছে, আর প্রতিবার যে জবাব উদ্ধৃত হয়েছে তা এক নয়। ৭:৮২ আয়াতে আছে আমাদের আয়াতেরই কথা, শুধু 'লূতের পরিবার'-এর জায়গায় 'ওদের'। ২৬:১৬৭ আয়াতে লোকেরা লূত (আঃ)-কে মুখের উপর হুমকি দেয়: হে লূত, তুমি যদি বিরত না হও, অবশ্যই তুমি বহিষ্কৃতদের দলে পড়বে। আর ২৯:২৯ আয়াতে, তিনি তাদের কাজগুলোর নাম বলার পর, আমাদের আয়াতের কাঠামো ফিরে আসে, ফামা কানা জাওয়াবা কাওমিহী ইল্লা আন কালূ। তবে শেষটা ভিন্ন: তুমি সত্যবাদী হলে আমাদের উপর আল্লাহর আযাব নিয়ে এসো।"
          },
          {
            "en": "The commentaries fetched for this verse do not discuss how these replies fit together, and this article will not invent an account of it. What the frame does show is a pattern. In 29:24 the same words introduce the answer of the people of Ibrahim (AS) to him: kill him or burn him. Each time a messenger has spoken, and the answer is not a counter-argument but a move against his person. No tafsir fetched for this verse attaches a hadith to it, and none reports an occasion of revelation for it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, সেগুলো এই জবাবগুলো কীভাবে একসঙ্গে মেলে তা আলোচনা করে না। এ লেখাও নিজের থেকে কোনো ব্যাখ্যা বানাবে না। তবে কাঠামোটা একটা ধারা দেখিয়ে দেয়। ২৯:২৪ আয়াতে ঠিক এই শব্দগুলো দিয়েই শুরু হয় ইবরাহীম (আঃ)-এর সম্প্রদায়ের জবাব: তাকে হত্যা কর অথবা আগুনে পুড়িয়ে দাও। প্রতিবারই একজন রাসূল কথা বলেছেন, আর জবাব এসেছে কোনো পাল্টা যুক্তি হিসেবে নয়, তাঁর নিজের বিরুদ্ধে পদক্ষেপ হিসেবে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Here to Carry Out",
          "bn": "এখানে কার্যকর করার কিছু নেই"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes what the text describes: a town's reply to its prophet, and an end that came from Allah alone, as 27:57 and 27:58 report it. It licenses nothing against any living person or community. It gives no one a warrant to threaten, shame, expose, expel or harm anyone, and it hands the reader no slur to use and no caricature to repeat. Whoever reaches for this verse to do any of those things has misread it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক জনপদের তার নবীকে দেওয়া জবাব, আর এমন এক পরিণতি যা এসেছিল কেবল আল্লাহর কাছ থেকে, যেমনটা ২৭:৫৭ ও ২৭:৫৮ আয়াত জানায়। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে হুমকি দেওয়া, লজ্জা দেওয়া, কারও গোপন কথা ফাঁস করা, তাড়িয়ে দেওয়া বা ক্ষতি করার কোনো অধিকার এ আয়াত কাউকে দেয় না। পাঠকের হাতে কোনো গালি বা বিদ্রূপের ছবিও তুলে দেয় না। এসব করতে কেউ এ আয়াত টেনে আনলে আয়াতটা সে ভুল পড়েছে।"
          },
          {
            "en": "That misreading carries an irony. The wrong this verse records is a crowd agreeing among itself to drive a household out of its town. To take the verse as licence for driving anyone out would be to repeat, in the verse's own name, the very act it condemns. Lut (AS) himself used only words: questions, a warning, and in 26:168 a plain statement that he detested their deed. The judgement and its carrying out belonged to Allah, and the reader is given no share in either.",
            "bn": "এই ভুল পড়ার মধ্যে একটা পরিহাস আছে। এ আয়াত যে অন্যায়ের কথা বলে, তা হলো একদল লোক নিজেদের মধ্যে ঠিক করে নিচ্ছে, একটা পরিবারকে জনপদ থেকে তাড়িয়ে দেবে। এ আয়াতকে কাউকে তাড়ানোর অনুমতি ভাবা মানে আয়াতেরই নাম নিয়ে ঠিক সেই কাজটা আবার করা, যার নিন্দা আয়াত নিজে করছে। লূত (আঃ) নিজে শুধু কথা দিয়েই কাজ করেছেন: প্রশ্ন, সতর্কবাণী, আর ২৬:১৬৮ আয়াতে স্পষ্ট ঘোষণা যে তাদের কাজকে তিনি ঘৃণা করেন। রায় আর তার বাস্তবায়ন ছিল আল্লাহর হাতে। পাঠককে এর কোনোটিতেই কোনো ভাগ দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Clean Hands Offend",
          "bn": "পরিষ্কার হাত যখন গায়ে লাগে"
        },
        "p": [
          {
            "en": "The verse has a smaller shape that needs no ancient town. A student will not copy in an exam, and the others call her a show-off. A clerk will not take the small payment everyone takes, and the office decides he thinks himself better than them. A man gets up when the talk at a gathering turns to backbiting, and is not asked back. Nobody answers his reason. The talk turns to his manner, and then to whether he belongs among them at all. That is the town's sentence, scaled down.",
            "bn": "আয়াতটির একটা ছোট রূপও আছে, যার জন্য কোনো প্রাচীন জনপদ লাগে না। এক ছাত্রী পরীক্ষায় নকল করে না, বাকিরা তাকে বলে লোক দেখানো। এক কেরানি অফিসের সবাই যে ছোটখাটো ঘুষ নেয় তা নেয় না, অফিসের লোকেরা ধরে নেয় সে নিজেকে তাদের চেয়ে ভালো মনে করে। কোনো মজলিসে গিবত শুরু হলে একজন উঠে চলে যায়, পরের বার তাকে আর ডাকা হয় না। তার কারণটার জবাব কেউ দেয় না। কথা ঘুরে যায় তার স্বভাবের দিকে, তারপর এই প্রশ্নে যে সে আদৌ তাদের মধ্যে থাকার যোগ্য কি না। এ হলো সেই জনপদের রায়েরই ছোট সংস্করণ।"
          },
          {
            "en": "I can read the verse from both sides. On the first, I ask whether I have ever called someone self-righteous because their restraint made my own habits look worse, or wanted them out of the room so that I would not have to feel it. On the second, I ask what I do when my restraint costs me a place. Ibn Kathir's gloss raises the bar further: Lut's household would not even approve what was done around them. Do I refuse only to do the wrong, or do I also refuse to smile at it?",
            "bn": "আয়াতটা আমি দুই দিক থেকে পড়তে পারি। এক দিক থেকে নিজেকে জিজ্ঞেস করি: কারও সংযম আমার নিজের অভ্যাসকে খারাপ দেখাচ্ছিল বলে আমি কি কখনো তাকে 'বড় পরহেজগার' বলেছি? কিংবা চেয়েছি সে ঘর থেকে চলে যাক, যাতে অস্বস্তিটা আমাকে আর টের পেতে না হয়? অন্য দিক থেকে জিজ্ঞেস করি: সংযমের দাম যখন আমার জায়গা, তখন আমি কী করি? ইবন কাসীরের ব্যাখ্যা মানটা আরও উঁচুতে তোলে। লূতের পরিবার চারপাশে যা হচ্ছিল তাতে সায় পর্যন্ত দেয়নি। আমি কি শুধু অন্যায়টা নিজে করি না, নাকি তা দেখে মুচকি হাসতেও অস্বীকার করি?"
          },
          {
            "en": "And the story ends with a reversal worth holding on to. The people told to get out were the ones brought out safe, and the purity mocked as a fault is what the Qur'an elsewhere names as loved: Allah loves those who purify themselves (9:108). Restraint that costs a seat at a table has not been wasted. Qatada's remark still stands over every such scene: they found fault with them where there was no fault.",
            "bn": "আর কাহিনিটা শেষ হয় এমন এক উল্টো মোড়ে, যা মনে রাখার মতো। যাদের বলা হয়েছিল বেরিয়ে যাও, নিরাপদে বের করে আনা হলো তাদেরকেই। আর যে পবিত্রতাকে দোষ বলে ঠাট্টা করা হয়েছিল, কুরআন অন্য জায়গায় তাকেই প্রিয় বলে ঘোষণা করেছে: আল্লাহ পবিত্রতা অবলম্বনকারীদের ভালোবাসেন (৯:১০৮)। যে সংযমের দাম দিতে গিয়ে আসরে জায়গা হারাতে হয়, তা বৃথা যায়নি। এমন প্রতিটি দৃশ্যের উপর কাতাদার কথাটা আজও খাটে: দোষ না থাকা সত্ত্বেও তারা তাদের দোষ ধরল।"
          }
        ]
      }
    ]
  },
  "27:60": {
    "sections": [
      {
        "h": {
          "en": "Rain That Brings Gardens",
          "bn": "যে বৃষ্টিতে বাগান জাগে"
        },
        "p": [
          {
            "en": "The account of Lut (AS) closes at 27:58 with a rain sent down on those who had been warned. Then 27:59 tells the Prophet ﷺ to praise Allah, send peace on the servants He chose, and ask: is Allah better, or what they associate with Him? Our verse is the first of five that answer, each opening with amman. Its evidence is the widest of the series: the heavens and the earth, water sent down from the sky, and gardens raised by it. Two verses earlier, what fell from the sky was punishment; here, it is life.",
            "bn": "লূত (আঃ)-এর কাহিনি শেষ হয় ২৭:৫৮-এ, সতর্ক করা হয়েছিল যাদের, তাদের উপর নেমে আসা এক বর্ষণ দিয়ে। এরপর ২৭:৫৯ নবী ﷺ-কে বলে আল্লাহর প্রশংসা করতে, তাঁর বেছে নেওয়া বান্দাদের উপর সালাম পাঠাতে, আর জিজ্ঞেস করতে: আল্লাহ শ্রেষ্ঠ, নাকি তারা যাকে শরীক করে? যে পাঁচটি আয়াত এর জবাব দেয়, প্রতিটির শুরু 'আম্মান' দিয়ে, আমাদের আয়াতটি তাদের প্রথম। এর প্রমাণের পরিসর গোটা সিরিজে সবচেয়ে বড়: আসমান ও জমিন, আকাশ থেকে নামা পানি, আর সেই পানিতে গজানো বাগান। দুই আয়াত আগে আকাশ থেকে যা নেমেছিল তা ছিল শাস্তি। এখানে তা জীবন।"
          },
          {
            "en": "Ibn Kathir opens his comment in one line: Allah now begins to show that He alone creates, provides and governs, with no one besides Him. The verse is twenty-seven words in Arabic and moves in three steps. It names what Allah has done, it asks whether any god stands with Him, and it describes those who answer wrongly: bal hum qawmun ya'dilun, rather they are a people who ya'dilun. That last word carries two meanings in the commentaries, and this article comes back to both after following the gardens down to their roots.",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন একটি বাক্যে: এবার আল্লাহ দেখাতে শুরু করছেন যে সৃষ্টি, রিজিক আর পরিচালনা একা তাঁরই, অন্য কারও নয়। আরবিতে আয়াতটি সাতাশ শব্দের, আর এগোয় তিনটি ধাপে। প্রথমে আল্লাহ কী করেছেন তার বিবরণ। তারপর প্রশ্ন, তাঁর সঙ্গে কি আর কোনো ইলাহ আছে। শেষে যারা ভুল জবাব দেয় তাদের পরিচয়: 'বাল হুম কাওমুঁই ইয়া'দিলূন', বরং তারা এমন এক সম্প্রদায় যারা 'ইয়া'দিলূন'। এই শেষ শব্দের দুটি অর্থ তাফসীরে পাওয়া যায়। বাগানগুলোর শিকড় পর্যন্ত দেখে নেওয়ার পর এ লেখা দুটোতেই ফিরে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Against the Powerless",
          "bn": "অক্ষমের পাশে রেখে মাপা"
        },
        "p": [
          {
            "en": "At-Tabari reads the opening against the question of 27:59 and spells out the comparison for the idolaters of Quraysh: is the worship of the idols you worship, which neither harm nor benefit, better, or the worship of Him who created the heavens and the earth? Al-Baghawi gives it shorter: are your gods better, or He who created the heavens and the earth? Al-Qurtubi reports the first form from Abu Hatim and the worship-for-worship form under 'it is said', and adds that the verse carries both a rebuke and a pointer to Allah's power and their gods' helplessness.",
            "bn": "তাবারী আয়াতের শুরুটা ২৭:৫৯-এর প্রশ্নের সঙ্গে মিলিয়ে পড়েন, আর কুরাইশের মূর্তিপূজকদের সামনে তুলনাটা খুলে ধরেন: যে মূর্তিগুলোর তোমরা পূজা কর, যারা না ক্ষতি করতে পারে না উপকার, তাদের ইবাদত শ্রেষ্ঠ, নাকি আসমান ও জমিন যিনি সৃষ্টি করেছেন তাঁর ইবাদত? বাগাভী আরও ছোট করে বলেন: তোমাদের উপাস্যরা শ্রেষ্ঠ, নাকি যিনি আসমান ও জমিন সৃষ্টি করেছেন? কুরতুবী প্রথম রূপটি আনেন আবু হাতিম থেকে, আর ইবাদতের সঙ্গে ইবাদতের তুলনাটি আনেন 'বলা হয়' বলে। তাঁর মতে আয়াতে একসঙ্গে আছে ধমক, আর আল্লাহর ক্ষমতা ও তাদের উপাস্যদের অক্ষমতার দিকে ইশারা।"
          },
          {
            "en": "Ibn Kathir frames the particle another way. Amman, in all of these verses, he says, stands for: is the One who does these things like one who can do none of them? The other half is left unspoken, but the force of the words guides the hearer to it, and Allah has already said, is Allah better, or what they associate? He sets beside it 16:17, is the One who creates like one who does not create? and 13:33, which he explains as the One who witnesses every soul set against idols that neither know nor hear nor see.",
            "bn": "ইবন কাসীর শব্দটিকে দেখেন অন্যভাবে। তাঁর মতে এই আয়াতগুলোর প্রতিটিতে 'আম্মান'-এর অর্থ: যিনি এসব করেন, তিনি কি এমন একজনের মতো, যে এর কিছুই পারে না? তুলনার অন্য অর্ধেকটা মুখে বলা হয়নি। কিন্তু কথার জোরই শ্রোতাকে সেদিকে নিয়ে যায়, আর আল্লাহ আগেই বলে রেখেছেন: আল্লাহ শ্রেষ্ঠ, নাকি তারা যাকে শরীক করে? এর পাশে তিনি রাখেন ১৬:১৭: যিনি সৃষ্টি করেন, তিনি কি তার মতো, যে সৃষ্টি করে না? আরও রাখেন ১৩:৩৩। তাঁর ব্যাখ্যায় সেখানে প্রতিটি প্রাণের উপর সাক্ষী আল্লাহর তুলনা হয়েছে এমন মূর্তির সঙ্গে, যারা জানে না, শোনে না, দেখে না।"
          },
          {
            "en": "The two framings end in the same place. Whether the question weighs better against worse or the able against the unable, the hearer is asked to stand the gods of Quraysh beside the Maker of the sky and see how they measure. Neither framing needs an answer spoken aloud. The question is left hanging, and anyone who has followed the list of what Allah has done already knows what the answer must be.",
            "bn": "দুই ব্যাখ্যা একই জায়গায় গিয়ে থামে। প্রশ্নটা ভালো-মন্দের তুলনা হোক, কিংবা সক্ষম-অক্ষমের, শ্রোতাকে বলা হচ্ছে কুরাইশের উপাস্যদের আকাশের স্রষ্টার পাশে দাঁড় করিয়ে মেপে দেখতে। কোনো ব্যাখ্যাতেই জবাব মুখে উচ্চারণ করতে হয় না। প্রশ্নটা ঝুলে থাকে। আল্লাহ কী কী করেছেন, সেই তালিকা যে মন দিয়ে শুনেছে, জবাবটা কী হতে হবে তা সে আগেই জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sky Raised, Earth Spread",
          "bn": "উঁচু আকাশ, বিছানো মাটি"
        },
        "p": [
          {
            "en": "Ibn Kathir unfolds the first clause. The heavens, in their height and clearness, with the shining planets, the bright stars and the turning spheres set in them. The earth, in its lowness and density, with its mountains, rough ground and plains, its deserts and wastes, its trees and crops, its fruits, its seas, and animals of every kind, shape and colour. As-Sa'di gives a similar list, adding to the heavens the sun, the moon and the angels, and to the earth its rivers.",
            "bn": "প্রথম অংশটি ইবন কাসীর খুলে বলেন। আসমান, তার উচ্চতা আর স্বচ্ছতা নিয়ে, তাতে বসানো উজ্জ্বল গ্রহ, ঝলমলে তারা আর ঘূর্ণমান কক্ষপথ সমেত। জমিন, তার নিচুতা আর ঘনত্ব নিয়ে। তাতে আছে পাহাড়, এবড়োখেবড়ো ভূমি আর সমতল, মরু আর বিরান প্রান্তর, গাছপালা আর ফসল, ফলমূল, সাগর, আর নানা জাত, নানা গড়ন, নানা রঙের প্রাণী। সা'দী প্রায় একই তালিকা দেন। আসমানের সঙ্গে তিনি যোগ করেন সূর্য, চাঁদ আর ফেরেশতাদের, আর জমিনের সঙ্গে নদীনালা।"
          },
          {
            "en": "Wa anzala lakum mina-s-sama'i ma'an: and He sent down for you water from the sky. At-Tabari says this means rain, and allows that it may also mean the springs Allah made gush out of the earth, since all of that is His creation. Al-Baghawi and as-Sa'di both call it rain. The small word lakum, for you, draws comment too: as-Sa'di renders it 'for your sake', and Ibn Kathir says Allah made the water a provision for His servants. The heavens and earth are named for what they are; the water is named for whom it is meant.",
            "bn": "'ওয়া আনযালা লাকুম মিনাস সামা-ই মা-আন': আর তিনি তোমাদের জন্য আকাশ থেকে পানি নামিয়েছেন। তাবারী বলেন, এর মানে বৃষ্টি। সঙ্গে এ সম্ভাবনাও রাখেন যে এতে জমিন ফুঁড়ে আল্লাহর বইয়ে দেওয়া ঝরনাও বোঝানো হতে পারে, কারণ সবই তাঁর সৃষ্টি। বাগাভী ও সা'দী দুজনেই একে বৃষ্টি বলেন। ছোট্ট শব্দ 'লাকুম', তোমাদের জন্য, তারও ব্যাখ্যা আছে। সা'দী এর অর্থ করেন 'তোমাদেরই কারণে', আর ইবন কাসীর বলেন, আল্লাহ এ পানিকে বান্দাদের রিজিক বানিয়েছেন। আসমান-জমিনের কথা এসেছে তারা যা, সেই পরিচয়ে। পানির কথা এসেছে সে কার জন্য, সেই পরিচয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Walled Orchards, Bright to See",
          "bn": "দেয়ালঘেরা বাগান, চোখজুড়ানো"
        },
        "p": [
          {
            "en": "Fa-anbatna bihi hada'iqa: then We caused to grow by it hada'iq. At-Tabari defines a hadiqa as an orchard with a wall built around it; without a wall, he says, it is not a hadiqa. Al-Qurtubi and al-Baghawi report the same from al-Farra', who adds that the unwalled kind is simply a bustan, an orchard. Al-Qurtubi also cites Qatada and 'Ikrima: the hada'iq are date palms. Ibn Kathir and as-Sa'di gloss the word as orchards. The picture is of cultivated land, bounded and tended, the kind of garden people enclose and are proud of.",
            "bn": "'ফা আমবাতনা বিহী হাদা-ইকা': অতঃপর তা দিয়ে আমি গজিয়েছি 'হাদায়িক'। তাবারীর সংজ্ঞায় 'হাদীকা' এমন বাগান, যার চারপাশে দেয়াল তোলা। দেয়াল না থাকলে, তিনি বলেন, তা হাদীকা নয়। কুরতুবী ও বাগাভী একই কথা আনেন ফাররা থেকে। ফাররা যোগ করেন, দেয়ালহীন বাগানকে বলে শুধু 'বুস্তান'। কুরতুবী কাতাদা ও ইকরিমার মতও আনেন: হাদায়িক মানে খেজুর গাছ। ইবন কাসীর ও সা'দী শব্দটির অর্থ করেন বাগান। ছবিটা তাই চাষ করা জমির, সীমানা টানা, যত্নে রাখা। এমন বাগান, যা মানুষ ঘিরে রাখে আর যা নিয়ে গর্ব করে।"
          },
          {
            "en": "Dhata bahjatin: possessed of bahja. At-Tabari, al-Qurtubi, al-Baghawi and al-Muyassar all render it a fine sight. In the passage citing Qatada and 'Ikrima, al-Qurtubi adds adornment and beauty, by which whoever sees it is gladdened, and al-Baghawi has the same thought: beauty in which the one who sees it delights. As-Sa'di places the beauty in the number and variety of the trees and the goodness of their fruit. Ibn Kathir joins the two words: a fine sight and a radiant shape. Each gloss starts from the eye, from what it is like to stand and look.",
            "bn": "'যা-তা বাহজাহ': বাহজা-সম্পন্ন। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার সবাই এর অর্থ করেন সুন্দর দৃশ্য। কাতাদা ও ইকরিমার মত উদ্ধৃত করার জায়গায় কুরতুবী যোগ করেন সাজ আর সৌন্দর্য, যা দেখে দর্শকের মন খুশিতে ভরে যায়। বাগাভীর কথাও একই রকম: এমন সৌন্দর্য, যা দেখে দর্শক আনন্দ পায়। সা'দী সৌন্দর্যটা খোঁজেন গাছের প্রাচুর্য আর বৈচিত্র্যে, আর ফলের উৎকর্ষে। ইবন কাসীর দুটি শব্দ পাশাপাশি রাখেন: সুন্দর দৃশ্য, উজ্জ্বল গড়ন। প্রতিটি ব্যাখ্যার শুরু চোখ থেকে, দাঁড়িয়ে তাকিয়ে থাকলে যেমন লাগে, সেখান থেকে।"
          },
          {
            "en": "At-Tabari then reports Mujahid through two chains, and Mujahid reads the word with the stomach as well as the eye. In one, bahja is the blossom of what people and cattle eat; in the other, it is everything people and cattle eat. On his reading the gardens are not only lovely to look at but laden with food for human beings and their animals alike. Beauty and provision come up from the same water, and the verse does not ask the listener to choose between them.",
            "bn": "এরপর তাবারী দুই সনদে মুজাহিদের মত আনেন। মুজাহিদ শব্দটি পড়েন চোখের সঙ্গে পেটের দিক থেকেও। এক বর্ণনায় বাহজা হলো মানুষ আর গবাদিপশু যা খায় তার ফুল। আরেক বর্ণনায় মানুষ আর গবাদিপশু যা কিছু খায়, সবই। তাঁর পাঠে বাগানগুলো শুধু দেখতে সুন্দর নয়, মানুষ আর তাদের পশুর খাবারেও ভরা। সৌন্দর্য আর রিজিক উঠে আসে একই পানি থেকে। আয়াতটি শ্রোতাকে এ দুইয়ের মধ্যে কোনো একটা বেছে নিতে বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trees No Hand Can Raise",
          "bn": "হাতে গজানো যায় না যে গাছ"
        },
        "p": [
          {
            "en": "Ma kana lakum an tunbitu shajaraha: it was not for you to make their trees grow. Al-Qurtubi says the ma is a negation carrying the sense of barring: it is not for human beings, not open to them, not within their power, to grow those trees, since they cannot produce the like, for that is bringing a thing out of non-existence into existence. Al-Baghawi: it is not fitting for you, because you are not able to. Ibn Kathir: you could not grow their trees; only the Creator and Provider can, alone, without idols or rivals.",
            "bn": "'মা কা-না লাকুম আন তুমবিতূ শাজারাহা': তার গাছ গজানো তোমাদের কাজ ছিল না। কুরতুবী বলেন, এখানে 'মা' না-বাচক, আর তাতে আছে নিষেধ ও বাধার অর্থ। মানুষের পক্ষে তা নয়, তাদের হাতে তা আসে না, তাদের সাধ্যেও পড়ে না। কারণ এমন কিছু বানানোর ক্ষমতা তাদের নেই। এ তো অস্তিত্বহীন থেকে কোনো কিছুকে অস্তিত্বে আনা। বাগাভী বলেন: তোমাদের পক্ষে তা শোভা পায় না, কারণ তোমরা তা পারো না। ইবন কাসীর বলেন: তোমরা এর গাছ গজাতে পারতে না। তা পারেন কেবল স্রষ্টা ও রিজিকদাতা, একা, কোনো মূর্তি বা প্রতিদ্বন্দ্বী ছাড়াই।"
          },
          {
            "en": "At-Tabari, as-Sa'di and al-Muyassar tie the inability to the water. At-Tabari: had He not sent the water down on you from the sky, you would have had no power to grow the trees of these gardens, because none of it comes right without water. As-Sa'di: but for Allah's favour to you in sending down the rain; al-Muyassar says the same of the water. So two emphases sit side by side, one on the gift a garden depends on, the other on an act of creation no one else performs. A farmer's digging and sowing is real work; what no farmer supplies is the rain, or the life of the tree.",
            "bn": "তাবারী, সা'দী ও মুয়াসসার এই অক্ষমতাকে জুড়ে দেন পানির সঙ্গে। তাবারীর ভাষায়: তিনি যদি আকাশ থেকে তোমাদের উপর পানি না নামাতেন, এসব বাগানের গাছ গজানোর শক্তি তোমাদের থাকত না, কারণ পানি ছাড়া এর কিছুই ঠিকঠাক হয় না। সা'দী বলেন: বৃষ্টি নামিয়ে আল্লাহ যদি তোমাদের উপর দয়া না করতেন। মুয়াসসারও পানির ব্যাপারে একই কথা বলে। তাহলে দুটি জোর পাশাপাশি দাঁড়ায়। একটির নজর সেই দানের উপর, যার উপর বাগান টিকে থাকে। অন্যটির নজর সৃষ্টির সেই কাজে, যা আর কেউ করে না। কৃষকের খোঁড়া আর বোনা সত্যিকারের পরিশ্রম। কিন্তু বৃষ্টি, কিংবা গাছের প্রাণ, কোনো কৃষক জোগাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Let Them Create a Grain",
          "bn": "পারলে একটা দানা বানাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi, speaking in his own voice, says the clause may be taken as evidence against depicting anything at all, with a soul or without, and that this is the view of Mujahid. In support he cites a report that Muslim records in his Sahih (2111) from Abu Hurayra, who saw images in the house of Marwan and said: I heard the Messenger of Allah ﷺ say: Allah, the Mighty and Majestic, said: Who does greater wrong than one who sets out to create a creation like Mine? Let them create an atom, or let them create a grain, or let them create a barley-corn.",
            "bn": "কুরতুবী নিজের মত হিসেবে বলেন, এ অংশ থেকে যেকোনো কিছুর ছবি আঁকা নিষেধ হওয়ার দলিল নেওয়া যায়, তাতে প্রাণ থাকুক বা না থাকুক। আর এটা মুজাহিদের মত। সমর্থনে তিনি আনেন একটি হাদীস, যা মুসলিম তাঁর সহীহ গ্রন্থে (২১১১) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। আবু হুরায়রা (রাঃ) মারওয়ানের বাড়িতে ছবি দেখে বললেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: মহান ও পরাক্রমশালী আল্লাহ বলেন, তার চেয়ে বড় জালিম কে, যে আমার সৃষ্টির মতো সৃষ্টি বানাতে যায়? তারা পারলে একটা অণু বানাক, কিংবা একটা দানা বানাক, কিংবা একটা যবের দানা বানাক।"
          },
          {
            "en": "The report concerns image-makers and is not attached to this verse; al-Qurtubi brings it to support his inference, and no file read here gives a narration on the verse itself. He then sets out the other side. The majority, he reports, permit depicting what has no soul and earning a living by it, and he relays that Ibn 'Abbas told a man who asked about making images: if you must, make trees and whatever has no soul. Al-Qurtubi himself judges the prohibition the better course. His reasoning rests on what the clause says: creating and originating are Allah's alone.",
            "bn": "হাদীসটি ছবি নির্মাতাদের নিয়ে, এ আয়াতের সঙ্গে যুক্ত নয়। কুরতুবী একে এনেছেন নিজের সিদ্ধান্তের সমর্থনে। আর এখানে পড়া কোনো তাফসীরে এ আয়াত সম্পর্কে সরাসরি কোনো বর্ণনা নেই। এরপর তিনি অন্য পক্ষের মতও তুলে ধরেন। তাঁর বর্ণনায় অধিকাংশ আলিমের মতে প্রাণহীন জিনিসের ছবি আঁকা এবং তা দিয়ে উপার্জন করা জায়েজ। তিনি আরও জানান, ছবি বানানো নিয়ে এক লোক ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করলে তিনি বলেছিলেন: করতেই যদি হয়, গাছ আঁকো, আর এমন কিছু যার প্রাণ নেই। কুরতুবী নিজে নিষেধের দিকটাকেই উত্তম মনে করেন। তাঁর যুক্তির ভিত্তি আয়াতের এ অংশের কথাটাই: সৃষ্টি করা আর নতুন করে অস্তিত্বে আনা কেবল আল্লাহর কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivals Set Up, Truth Abandoned",
          "bn": "সমকক্ষ দাঁড় করানো, সত্য ছেড়ে যাওয়া"
        },
        "p": [
          {
            "en": "A-ilahun ma'a-llah: is there a god with Allah? Al-Baghawi calls it a question of denial and answers it: there is no god with Him. The closing words, bal hum qawmun ya'dilun, are read two ways. The first takes the verb as making equal. Ibn Kathir: they set up for Allah an equal, an 'adl, and a match. As-Sa'di: they equate others with Him and level something else with Him. Al-Qurtubi gives this sense first, and al-Baghawi reduces it to one word, yushrikun, they associate partners. The English translation printed with the verse follows this reading; the Bengali one, nyay-bichyuta, gone astray from what is right, leans toward the second.",
            "bn": "'আ-ইলাহুম মা'আল্লাহ': আল্লাহর সঙ্গে কি আর কোনো ইলাহ আছে? বাগাভী একে বলেন অস্বীকারসূচক প্রশ্ন, আর নিজেই জবাব দেন: তাঁর সঙ্গে কোনো ইলাহ নেই। তারপর আসে শেষ কথাগুলো, 'বাল হুম কাওমুঁই ইয়া'দিলূন'। তাফসীরকারেরা এটি দুইভাবে পড়েন। প্রথম পাঠে ক্রিয়াটির অর্থ সমান বানানো। ইবন কাসীর বলেন: তারা আল্লাহর জন্য 'আদল', মানে সমকক্ষ ও জুড়ি দাঁড় করায়। সা'দী বলেন: তারা অন্যকে তাঁর সমান করে, অন্য কিছুকে তাঁর সমান্তরালে বসায়। কুরতুবী এ অর্থটিই আগে আনেন, আর বাগাভী একে একটি শব্দে বলেন: 'ইউশরিকূন', তারা শরীক করে। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদ এই পাঠই অনুসরণ করেছে। বাংলা অনুবাদের 'ন্যায়-বিচ্যুত' শব্দটি অবশ্য ঝুঁকেছে দ্বিতীয় পাঠের দিকে।"
          },
          {
            "en": "The second reading takes the verb as turning aside from something. At-Tabari reads it so: these idolaters are a people astray who swerve from the truth and wrong it. Al-Qurtubi records it under 'it is said': they swerve from the truth and the right course, that is, they disbelieve. Al-Muyassar holds the two together in one sentence: they turn aside from the path of truth and faith, and so make others level with Allah in worship and reverence. On al-Muyassar's sentence the two meanings become cause and result: leaving the straight road is how one comes to set a rival beside the Creator.",
            "bn": "দ্বিতীয় পাঠে ক্রিয়াটির অর্থ কোনো কিছু থেকে সরে যাওয়া। তাবারী এভাবেই পড়েন: এই মুশরিকরা পথভ্রষ্ট এক সম্প্রদায়, যারা সত্য থেকে সরে যায় আর সত্যের উপর অবিচার করে। কুরতুবী এ অর্থ আনেন 'বলা হয়' বলে: তারা সত্য আর সঠিক পথ থেকে সরে যায়, মানে কুফরি করে। মুয়াসসার দুটোকে একটি বাক্যে বেঁধে দেয়: তারা সত্য ও ঈমানের পথ থেকে বেঁকে যায়, ফলে ইবাদত আর সম্মানে আল্লাহর সমান করে অন্যকে। মুয়াসসারের এ বাক্যে দুই অর্থ হয়ে যায় কারণ আর ফল। সোজা পথ ছেড়ে দেওয়াই মানুষকে স্রষ্টার পাশে প্রতিদ্বন্দ্বী দাঁড় করানো পর্যন্ত নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Swerving With Open Eyes",
          "bn": "জেনেশুনে পথ ছাড়া"
        },
        "p": [
          {
            "en": "At-Tabari sharpens the swerving. They did not turn from the truth out of ignorance, he says, as if they thought that what can neither benefit nor harm was better than the Creator of the heavens and the earth. They turned knowingly, aware they were in error, following the way of their forefathers. Ibn Kathir makes the same point from the Qur'an: asked who created them, they say Allah (43:87); asked who sends down water and revives the earth, they say Allah (29:63). As-Sa'di: they level others with Him, knowing that He alone created the world above and below.",
            "bn": "তাবারী এই সরে যাওয়ার কথাটা আরও তীক্ষ্ণ করেন। তাঁর মতে তারা না জেনে সত্য থেকে সরেনি, যেন তারা ভাবত, যে উপকারও করতে পারে না ক্ষতিও না, সে আসমান-জমিনের স্রষ্টার চেয়ে ভালো। তারা সরেছিল জেনেশুনে, নিজেরা ভুলের উপর আছে জেনেও, বাপ-দাদার পথ ধরে। ইবন কাসীর একই কথা দেখান কুরআন থেকে। তাদের জিজ্ঞেস করলে কে তাদের সৃষ্টি করেছেন, তারা বলবে আল্লাহ (৪৩:৮৭)। জিজ্ঞেস করলে কে আকাশ থেকে পানি নামিয়ে মৃত জমিনকে জীবিত করেন, তারা বলবে আল্লাহ (২৯:৬৩)। সা'দী বলেন: তারা অন্যকে তাঁর সমান করে, অথচ জানে উপরের ও নিচের জগতের স্রষ্টা তিনি একাই।"
          },
          {
            "en": "Ibn Kathir draws the conclusion: only the One who alone creates and provides deserves to be singled out in worship. The next verses keep pressing; 27:61 ends that most of them do not know, and 27:64 asks for their proof. The verse describes particular people, whom at-Tabari names as the idolaters of Quraysh and al-Baghawi as the disbelievers of Makkah. It records what the text records of them and licenses nothing against any living person or community. Its question is better turned inward, for a believer can know every word of it and still give hope or gratitude elsewhere as if to an equal.",
            "bn": "ইবন কাসীর সিদ্ধান্ত টানেন: যিনি একা সৃষ্টি করেন আর রিজিক দেন, ইবাদতের জন্য একা তিনিই যোগ্য। পরের আয়াতগুলো চাপ বাড়িয়েই চলে। ২৭:৬১ শেষ হয় এই বলে যে তাদের অধিকাংশই জানে না, আর ২৭:৬৪ তাদের কাছে প্রমাণ চায়। আয়াতটি নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়। তাবারী তাদের বলেন কুরাইশের মুশরিক, বাগাভী বলেন মক্কার কাফির। আয়াত তাদের সম্পর্কে যা বলেছে, এখানে শুধু সেটুকুরই বর্ণনা। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রশ্নটা বরং নিজের দিকে ফেরানোই ভালো। একজন মুমিন এর প্রতিটি শব্দ জেনেও নিজের আশা বা কৃতজ্ঞতা এমন কিছুকে দিয়ে ফেলতে পারে, যেন সেটা আল্লাহর সমান।"
          }
        ]
      }
    ]
  },
  "27:62": {
    "sections": [
      {
        "h": {
          "en": "The Third Amman Question",
          "bn": "তৃতীয় 'আম্মান' প্রশ্ন"
        },
        "p": [
          {
            "en": "The account of Lut (AS) ends at 27:58. Then 27:59 praises Allah, sends peace upon His chosen servants, and asks: is Allah better, or what they associate with Him? Five verses answer, each opening with amman, or He who: the heavens, the earth and the rain that grows gardens; the settled earth with its rivers, mountains and the barrier between two seas; this verse's caller in distress; guidance in the darkness of land and sea; and creation begun, repeated, and provision.",
            "bn": "লূত (আঃ) ও তাঁর সম্প্রদায়ের কাহিনি শেষ হয় ২৭:৫৮-এ। তারপর ২৭:৫৯ শুরু হয় প্রশংসা দিয়ে, আর আল্লাহর মনোনীত বান্দাদের প্রতি সালাম দিয়ে। সঙ্গে প্রশ্ন: আল্লাহ শ্রেষ্ঠ, নাকি তারা যাকে শরীক করে? জবাবে পরপর পাঁচটি আয়াত আসে, প্রতিটির শুরু 'আম্মান' দিয়ে, মানে 'নাকি তিনি, যিনি'। প্রথমটি দেখায় আসমান, জমিন আর বাগান গজানো বৃষ্টি। দ্বিতীয়টি স্থির পৃথিবী, তার নদী, পাহাড় আর দুই সাগরের মাঝের আড়াল। তৃতীয়টি এই আয়াত: বিপদে পড়ে ডাকছে এমন মানুষ। চতুর্থটি জল-স্থলের অন্ধকারে পথ দেখানো। পঞ্চমটি সৃষ্টির সূচনা, তার পুনরাবৃত্তি আর রিজিক।"
          },
          {
            "en": "At-Tabari and al-Muyassar both read the opening particle against that challenge. At-Tabari paraphrases: is what you associate with Allah better, or the One who answers the distressed when he calls and removes the evil that has come down on him? Read this way, the third verse carries the same comparison from the sky and the ground into a single human life. The other answers point at things a listener must go and look at; this one, at a moment he may already have lived through.",
            "bn": "তাবারী ও মুয়াসসার দুজনেই আয়াতের শুরুর শব্দটিকে ওই প্রশ্নের সঙ্গে মিলিয়ে পড়েন। তাবারীর ভাষ্যে কথাটা দাঁড়ায় এমন: তোমরা আল্লাহর সঙ্গে যাকে শরীক কর সে শ্রেষ্ঠ, নাকি তিনি, যিনি বিপন্ন মানুষ ডাকলে সাড়া দেন আর তার উপর নেমে আসা অনিষ্ট সরিয়ে দেন? এভাবে পড়লে তৃতীয় আয়াতটি নতুন কোনো প্রসঙ্গ নয়। আকাশ আর মাটির সেই একই তুলনা এখানে এসে ঢুকেছে একজন মানুষের জীবনে। বাকি জবাবগুলো বাইরের দিকে আঙুল তোলে, যা গিয়ে দেখে আসতে হয়। এটি আঙুল তোলে এমন এক মুহূর্তের দিকে, যা শ্রোতা হয়তো নিজেই পার করে এসেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Mudtarr?",
          "bn": "মুদতার কে?"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an derives al-mudtarr from idtirar: to be helpless and restless under some necessity, which happens when a person has no support and no friends left. Al-Baghawi glosses the word as al-makrub al-majhud, the anguished, worn-out one, and al-Muyassar keeps only al-makrub. As-Sa'di describes him more fully: shaken by troubles, his goal made hard for him, compelled to seek release from the state he is in. Then he restates the verse's question in plain words: who answers such a person except Allah alone?",
            "bn": "মাআরিফুল কুরআন 'মুদতার' শব্দটিকে 'ইদতিরার' থেকে ব্যাখ্যা করে। ইদতিরার মানে কোনো প্রয়োজনের চাপে অসহায় আর অস্থির হয়ে পড়া। এমন হয় তখন, যখন মানুষের পাশে কোনো ভরসা বা বন্ধু থাকে না। বাগাভী শব্দটির অর্থ করেন 'আল-মাকরূব আল-মাজহূদ': দুশ্চিন্তায় কাতর, ক্লান্ত-বিধ্বস্ত একজন মানুষ। মুয়াসসার শুধু 'মাকরূব' বলেই থামে। সা'দী ছবিটা আরও খুলে আঁকেন: বিপদ তাকে অস্থির করে দিয়েছে, চাওয়া জিনিস তার নাগালের বাইরে, যে অবস্থায় আছে তা থেকে মুক্তির জন্য সে নিরুপায়। তারপর তিনি আয়াতের প্রশ্নটাই সোজা কথায় আবার করেন: এমন মানুষের ডাকে এক আল্লাহ ছাড়া আর কে সাড়া দেয়?"
          },
          {
            "en": "Al-Qurtubi gathers the early glosses. Ibn Abbas: the one under necessity, worn out by it. As-Suddi: the one who has no power and no strength. Dhu an-Nun: the one who has cut his ties with everything besides Allah. Abu Ja'far and Abu 'Uthman an-Naysaburi: the bankrupt. Sahl ibn 'Abdullah: the one who raises his hands to Allah in prayer with no act of obedience sent ahead to plead for him. Ma'arif al-Qur'an, citing al-Qurtubi, sums them up: one who has lost hope in everyone and turned to Allah alone.",
            "bn": "কুরতুবী আগের যুগের ব্যাখ্যাগুলো এক জায়গায় জড়ো করেন। ইবন আব্বাস (রাঃ) বলেন: প্রয়োজনের চাপে পিষ্ট, ক্লান্ত একজন মানুষ। সুদ্দী বলেন: যার কোনো শক্তি নেই, সামর্থ্যও নেই। যুন-নূন বলেন: আল্লাহ ছাড়া আর সবকিছুর সঙ্গে যে সম্পর্ক ছিন্ন করেছে। আবু জা'ফর ও আবু উসমান নাইসাবূরী বলেন: দেউলিয়া মানুষ। সাহল ইবন আবদুল্লাহ বলেন: দোয়ার জন্য আল্লাহর দিকে হাত তুলেছে, অথচ তার পক্ষে সুপারিশ করার মতো কোনো নেক আমল আগে পাঠানো নেই। মাআরিফুল কুরআন কুরতুবীর বরাতে এগুলোর সারকথা দেয়: যে সবার কাছ থেকে আশা হারিয়ে কেবল আল্লাহর দিকে ফিরেছে।"
          },
          {
            "en": "Sahl's gloss widens the word in an unexpected direction. The mudtarr need not be a person with a good record who has run out of means; he may have nothing to point to at all, and call anyway. Al-Qurtubi follows the list with a scene. A man came to Malik ibn Dinar and said: I ask you by Allah to pray for me, for I am mudtarr. Malik replied: then ask Him yourself, for He answers the mudtarr when he calls on Him.",
            "bn": "সাহলের ব্যাখ্যায় একটু থামা দরকার, কারণ এতে শব্দটির পরিধি এমন দিকে ছড়ায় যা আমরা সাধারণত ভাবি না। মুদতার মানে কেবল ভালো আমলের মানুষ নয়, যার উপায় ফুরিয়ে গেছে। সে এমন কেউও হতে পারে, যার দেখানোর মতো কিছুই নেই, তবু সে ডাকে। তালিকার পরেই কুরতুবী ছোট একটি ঘটনা আনেন। এক লোক মালিক ইবন দীনারের কাছে এসে বলল: আল্লাহর দোহাই, আমার জন্য দোয়া করুন, আমি মুদতার। মালিক জবাব দিলেন: তাহলে নিজেই তাঁর কাছে চাও, কারণ মুদতার ডাকলে তিনি সাড়া দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sincerity He Honours",
          "bn": "যে ইখলাসের কদর আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his commentary with the verse's point: Allah is the One called upon in hardship and hoped for when calamity descends. He sets two verses beside it. 17:67: when harm touches you at sea, those you call upon vanish, except Him. 16:53: when harm touches you, it is to Him that you cry out. Then he glosses the opening: who is the One to whom alone the distressed turns, and who besides Him removes the harm of those it has struck?",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন আয়াতের মূল কথা দিয়ে: কঠিন সময়ে ডাকা হয় আল্লাহকেই, বিপদ নেমে এলে আশাও করা হয় তাঁর কাছেই। পাশে তিনি দুটি আয়াত রাখেন। ১৭:৬৭: সমুদ্রে বিপদ ছুঁলে তোমরা যাদের ডাকতে তারা হারিয়ে যায়, কেবল তিনি ছাড়া। ১৬:৫৩: বিপদ ছুঁলে তোমরা তাঁর কাছেই আর্তনাদ কর। এরপর তিনি শুরুর অংশটির ব্যাখ্যা দেন: বিপন্ন মানুষ একমাত্র কার কাছে ছুটে যায়, আর বিপদে পড়া মানুষের কষ্ট তিনি ছাড়া কে দূর করে?"
          },
          {
            "en": "Al-Qurtubi asks why the promise is so sure. Allah has guaranteed an answer to the mudtarr, he says, because being driven to Him for refuge springs from sincerity, the heart cutting itself off from everything else, and sincerity has a standing with Him whether it comes from a believer or a disbeliever, the obedient or the sinful. He cites 10:22 and the close of 29:65: passengers call on Allah sincerely in a storm and associate others with Him once ashore. Allah answered them, he notes, knowing they would return.",
            "bn": "প্রতিশ্রুতিটা এত নিশ্চিত কেন, কুরতুবী সে প্রশ্ন তোলেন। তাঁর কথায়, আল্লাহ মুদতারের ডাকে সাড়া দেওয়ার জিম্মা নিয়েছেন। কারণ, নিরুপায় হয়ে তাঁর আশ্রয়ে ছুটে যাওয়া জন্ম নেয় ইখলাস থেকে, যখন হৃদয় আর সবকিছু থেকে নিজেকে বিচ্ছিন্ন করে নেয়। আর ইখলাসের একটা মর্যাদা তাঁর কাছে আছে, তা মুমিনের হোক বা কাফিরের, অনুগত বান্দার হোক বা গুনাহগারের। তিনি ১০:২২ এবং ২৯:৬৫-এর শেষাংশ উদ্ধৃত করেন: ঝড়ের মুখে নৌকার যাত্রীরা খাঁটি মনে আল্লাহকে ডাকে, আর তীরে পৌঁছেই আবার শিরকে ফিরে যায়। কুরতুবী বলেন, তারা ফিরে যাবে জেনেও আল্লাহ তাদের ডাকে সাড়া দিয়েছিলেন।"
          },
          {
            "en": "As-Sa'di reaches the same ground from the other side. No one does any of this alongside Allah, he writes, even by your own admission, O mushrikun; that is why, when harm touched them, they called on Allah with sincere devotion, knowing He alone could repel it. Ma'arif al-Qur'an repeats al-Qurtubi's reasoning almost word for word. The address belongs to the audience the verse questions. It describes what the text describes and licenses nothing against any living person or community.",
            "bn": "সা'দী একই জায়গায় পৌঁছান উল্টো দিক থেকে। তিনি লেখেন, হে মুশরিকরা, তোমাদের নিজেদের স্বীকারোক্তিতেও আল্লাহর সঙ্গে আর কেউ এর কোনোটাই করে না। এ কারণেই বিপদ ছুঁলে তারা খাঁটি মনে আল্লাহকে ডাকত, কারণ তারা জানত তা সরানোর ক্ষমতা কেবল তাঁরই। মাআরিফুল কুরআন কুরতুবীর যুক্তিটাই প্রায় হুবহু তুলে ধরে। সম্বোধনটি আয়াত যাদের প্রশ্ন করছে তাদের উদ্দেশে। আয়াতের পাঠ যা বর্ণনা করে, এ কথা কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Harm Lifted Away",
          "bn": "যে কষ্ট সরিয়ে নেওয়া হয়"
        },
        "p": [
          {
            "en": "Wa yakshifu-s-su': and He removes the evil. The verse names answering and removing as two acts. At-Tabari reads the second as removing the evil that has come down on the caller, and reports from Ibn Jurayj that as-su' here is ad-durr, harm; al-Baghawi and al-Qurtubi give the same gloss. Al-Qurtubi adds that al-Kalbi read it as al-jawr, injustice done to a person. As-Sa'di widens it to three words: trial, evil and affliction, and asks again who removes them except Allah alone.",
            "bn": "ওয়া ইয়াকশিফুস সূ: আর তিনি অনিষ্ট দূর করেন। আয়াতে সাড়া দেওয়া আর দূর করা দুটি আলাদা কাজ হিসেবে এসেছে। তাবারী দ্বিতীয়টির অর্থ করেন: আহ্বানকারীর উপর যে অনিষ্ট নেমে এসেছে তা সরিয়ে দেওয়া। তিনি ইবন জুরাইজ থেকে বর্ণনা করেন, এখানে 'সূ' মানে 'দুর', অর্থাৎ ক্ষতি। বাগাভী ও কুরতুবীও একই অর্থ দেন। কুরতুবী আরও জানান, কালবী এর অর্থ নিয়েছেন 'জাওর', মানে মানুষের উপর করা জুলুম। সা'দী অর্থটা তিনটি শব্দে ছড়িয়ে দেন: বালা, অনিষ্ট আর শাস্তি। তারপর আবার জিজ্ঞেস করেন: এক আল্লাহ ছাড়া কে এগুলো সরায়?"
          },
          {
            "en": "Al-Qurtubi then carries the word to three people. The wronged is mudtarr, he says, and near him the traveller, cut off from family and home with no friend to settle his heart; a father prays against his own child only when his helplessness is complete. He cites a report he calls sahih, which at-Tirmidhi records (1905) from Abu Hurayra: three supplications are answered, there is no doubt about them: the supplication of the wronged, the supplication of the traveller, and the supplication of a father against his child.",
            "bn": "এরপর কুরতুবী শব্দটিকে তিন ধরনের মানুষের বেলায় খাটান। তিনি বলেন, মজলুম মানুষ মুদতার। তার কাছাকাছি মুসাফির, যে পরিবার আর দেশ থেকে বিচ্ছিন্ন, মন শান্ত করার মতো কোনো বন্ধু পাশে নেই। আর বাবা নিজের সন্তানের বিরুদ্ধে দোয়া করেন কেবল তখনই, যখন তাঁর অসহায়ত্ব চূড়ান্তে পৌঁছায়। এখানে তিনি একটি বর্ণনা আনেন এবং একে সহীহ বলেন। তিরমিযী (১৯০৫) আবু হুরাইরা (রাঃ) থেকে তা বর্ণনা করেছেন: তিনটি দোয়া কবুল হয়, এতে কোনো সন্দেহ নেই: মজলুমের দোয়া, মুসাফিরের দোয়া, আর সন্তানের বিরুদ্ধে পিতার দোয়া।"
          },
          {
            "en": "At-Tirmidhi gives no grading there; he notes only that its narrator from Abu Hurayra, Abu Ja'far, is called the muezzin and his name is not known. The sahih is al-Qurtubi's word. He explains the answer to the wronged as help against the wrongdoer however Allah wills: subduing him, exacting retribution, or setting another wrongdoer over him, as in 6:129. Hence his warning against all injustice, which brings Allah's displeasure. And whoever wrongs another turns him, by that act, into a caller who is heard.",
            "bn": "তিরমিযী ওই জায়গায় কোনো মান উল্লেখ করেননি। তিনি শুধু জানিয়েছেন, আবু হুরাইরা (রাঃ) থেকে বর্ণনাকারী আবু জা'ফরকে মুয়াজ্জিন বলা হয়, তাঁর নাম জানা যায় না। 'সহীহ' কথাটি কুরতুবীর। মজলুমের দোয়া কবুলের ব্যাখ্যা তিনি দেন এভাবে: আল্লাহ যেভাবে চান, জালিমের বিরুদ্ধে তাকে সাহায্য করেন। জালিমকে দমন করে, তার থেকে প্রতিশোধ নিয়ে, কিংবা তার উপর আরেক জালিমকে চাপিয়ে দিয়ে, যেমন ৬:১২৯-এ আছে। এখান থেকে তিনি সব ধরনের জুলুমের বিরুদ্ধে সতর্ক করেন, কারণ জুলুম আল্লাহর অসন্তুষ্টি ডেকে আনে। সঙ্গে এ কথাও এসে যায়: কারও উপর জুলুম করলে নিজের হাতেই তাকে এমন একজন বানিয়ে দেওয়া হয়, যার ডাক শোনা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words for the Cornered",
          "bn": "কোণঠাসা মানুষের দোয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi cites, from the Musnad of Abu Dawud at-Tayalisi, a supplication the Prophet ﷺ taught for the mudtarr, narrated by Abu Bakra; Ma'arif al-Qur'an repeats it. Abu Dawud records it (5090) from Abu Bakra: the supplications of one in distress: O Allah, it is Your mercy I hope for, so do not leave me to myself for the blink of an eye, and set right all my affairs; there is no god but You. Abu Dawud adds no grading; he notes only that some narrators add more than others.",
            "bn": "কুরতুবী আবু দাউদ তায়ালিসীর মুসনাদ থেকে আবু বাকরা (রাঃ)-এর বর্ণনায় একটি দোয়া আনেন, যা নবী ﷺ মুদতারের জন্য শিখিয়েছিলেন। মাআরিফুল কুরআনও দোয়াটি উদ্ধৃত করে। আবু দাউদ তাঁর সুনানে (৫০৯০) আবু বাকরা (রাঃ) থেকে এ ভাষায় তা বর্ণনা করেছেন: বিপদগ্রস্তের দোয়া: হে আল্লাহ, আমি তোমার রহমতই আশা করি। তাই চোখের পলকের জন্যও আমাকে আমার নিজের হাতে ছেড়ে দিয়ো না, আর আমার সব বিষয় ঠিক করে দাও। তুমি ছাড়া কোনো ইলাহ নেই। আবু দাউদ কোনো মান উল্লেখ করেননি। তিনি শুধু জানিয়েছেন, কোনো কোনো বর্ণনাকারী অন্যদের চেয়ে কিছু বেশি বলেছেন।"
          },
          {
            "en": "Ibn Kathir attaches a second report, from Imam Ahmad: a man of Balhujaym, named in another chain as Jabir ibn Sulaym, asked the Prophet ﷺ what he called people to; Abu Dawud and an-Nasa'i, he adds, carry parts of it. Abu Dawud's wording (4084): I am the Messenger of Allah: when harm befalls you and you call on Him, He removes it from you; when a year of drought strikes you and you call on Him, He makes it grow for you; and when your mount strays in a barren land or desert and you call on Him, He returns it to you.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে আরেকটি বর্ণনা জুড়ে দেন। বালহুজাইম গোত্রের এক লোক, অন্য এক সনদে যাঁর নাম জাবির ইবন সুলাইম, নবী ﷺ-কে জিজ্ঞেস করেছিলেন তিনি মানুষকে কিসের দিকে ডাকেন। ইবন কাসীর জানান, আবু দাউদ ও নাসাঈ এর অংশবিশেষ বর্ণনা করেছেন। আবু দাউদের ভাষ্য (৪০৮৪): আমি আল্লাহর রাসূল। বিপদে পড়ে তাঁকে ডাকলে তিনি তা তোমার থেকে সরিয়ে দেন। খরার বছর এলে তাঁকে ডাকলে তিনি তোমার জন্য ফসল গজিয়ে দেন। আর জনমানবহীন প্রান্তরে বা মরুভূমিতে তোমার বাহন হারিয়ে গেলে তাঁকে ডাকলে তিনি তা তোমার কাছে ফিরিয়ে দেন।"
          },
          {
            "en": "The report goes on to counsel about speech, kindness and dress; the page gives no grading by Abu Dawud. Ibn Kathir then cites, through Ibn Abi Hatim, 'Ubaydullah ibn Abi Salih: when he was ill, Tawus visited him, and he asked Tawus to pray for him. Tawus replied: pray for yourself, for He answers the mudtarr when he calls. Malik ibn Dinar, in al-Qurtubi's report, said the same. Both turned the asker toward the door the verse itself names.",
            "bn": "বর্ণনাটি এরপর কথা, সদাচরণ আর পোশাক নিয়ে উপদেশে চলে যায়। পৃষ্ঠায় আবু দাউদের দেওয়া কোনো মান নেই। এরপর ইবন কাসীর ইবন আবী হাতিমের সূত্রে উবাইদুল্লাহ ইবন আবী সালিহের কথা আনেন। তিনি অসুস্থ ছিলেন, তাউস তাঁকে দেখতে এলেন। তিনি তাউসকে বললেন তাঁর জন্য দোয়া করতে। তাউস জবাব দিলেন: নিজের জন্য নিজেই দোয়া কর, কারণ মুদতার ডাকলে তিনি সাড়া দেন। কুরতুবীর বর্ণনায় মালিক ইবন দীনারও একই জবাব দিয়েছিলেন। দুজনেই প্রার্থনাকারীকে সেই দরজার দিকে ঘুরিয়ে দিয়েছেন, যার কথা আয়াত নিজেই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs Across the Generations",
          "bn": "প্রজন্মের পর প্রজন্ম"
        },
        "p": [
          {
            "en": "Wa yaj'alukum khulafa'a-l-ard: and He makes you khulafa' of the earth. Ibn Kathir reads it as generation following generation, successors after predecessors, and sets three verses beside it: 6:133, on removing a people and putting others after them; 6:165, He made you khala'if of the earth; and 2:30, which he reads as a people who succeed each other. Al-Baghawi and al-Qurtubi say its inhabitants: He destroys a people and raises up another. At-Tabari has living successors from among you who follow those gone before.",
            "bn": "ওয়া ইয়াজ'আলুকুম খুলাফাআল আরদ: আর তিনি তোমাদের পৃথিবীর খলীফা বানান। ইবন কাসীর এর অর্থ নেন: প্রজন্মের পর প্রজন্ম, পূর্বসূরির জায়গায় উত্তরসূরি। পাশে তিনি তিনটি আয়াত রাখেন। ৬:১৩৩, যেখানে এক জাতিকে সরিয়ে তাদের পরে অন্যদের বসানোর কথা আছে। ৬:১৬৫: তিনিই তোমাদের পৃথিবীতে 'খালাইফ' বানিয়েছেন। আর ২:৩০, যার অর্থ তিনি নেন এমন এক জাতি, যারা একে অপরের স্থলাভিষিক্ত হয়। বাগাভী ও কুরতুবী বলেন: পৃথিবীর বাসিন্দা, তিনি এক জাতিকে ধ্বংস করেন আর আরেক জাতিকে গড়ে তোলেন। তাবারীর ভাষ্যে: তোমাদের মধ্য থেকে জীবিত উত্তরসূরিরা, যারা চলে যাওয়াদের জায়গা নেয়।"
          },
          {
            "en": "Other readings sit beside these. Al-Muyassar: successors to those who came before you. As-Sa'di: He settles you in the earth, extends your provision and His favours, and makes you successors of those before you, as He will make you die and bring a people after you. Al-Baghawi, under 'it is said', adds two more: your children made your successors, which al-Qurtubi reports from an-Naqqash, and successors of the jinn. Al-Qurtubi reports from al-Kalbi: successors to the disbelievers, settling in their land, with obedience to Allah after their disbelief.",
            "bn": "এগুলোর পাশাপাশি আরও কিছু ব্যাখ্যা আছে। মুয়াসসার বলে: তোমাদের আগে যারা ছিল, তাদের উত্তরসূরি। সা'দী বলেন: তিনি পৃথিবীতে তোমাদের ঠাঁই দেন, তোমাদের রিজিক আর নিয়ামত বাড়িয়ে দেন, আর তোমাদের আগের লোকদের উত্তরসূরি বানান, যেমন তিনি তোমাদেরও মৃত্যু দেবেন আর তোমাদের পরে আরেক জাতি আনবেন। বাগাভী 'বলা হয়' কথাটি দিয়ে আরও দুটি মত আনেন: তোমাদের সন্তানদের তোমাদের উত্তরসূরি বানানো, যা কুরতুবী নাক্কাশ থেকেও বর্ণনা করেন; আর জিনদের উত্তরসূরি। কুরতুবী কালবী থেকে বর্ণনা করেন: কাফিরদের উত্তরসূরি, যারা তাদের জমিতে বসতি গড়ে, আর তাদের কুফরের পরে সেখানে আল্লাহর আনুগত্য চলে।"
          },
          {
            "en": "Al-Kalbi's reading sits close to the verses just behind, where the houses of Salih's people stand empty in 27:52 and Lut's people perish in 27:58. The commentators list these readings without settling them, and none of the files read for this verse takes khulafa' as stewardship. Ibn Kathir asks why succession at all. Had He willed, He could have created everyone at once, or let none die until all died together, and the earth would have grown too narrow. Instead come generation after generation until the term ends, then the Resurrection.",
            "bn": "কালবীর ব্যাখ্যা ঠিক পেছনের আয়াতগুলোর কাছাকাছি। ২৭:৫২-তে সালিহ (আঃ)-এর সম্প্রদায়ের ঘরবাড়ি খালি পড়ে আছে, আর ২৭:৫৮-তে লূত (আঃ)-এর সম্প্রদায় ধ্বংস হয়। তাফসীরকারেরা এই মতগুলো পাশাপাশি রেখেছেন, কোনোটিকে চূড়ান্ত করেননি। এ আয়াতের জন্য পড়া কোনো তাফসীরেই 'খুলাফা'-র অর্থ প্রতিনিধিত্ব বা দায়িত্বপালন নেওয়া হয়নি। ইবন কাসীর এরপর প্রশ্ন তোলেন, উত্তরাধিকারের এই ধারা কেন? তিনি লেখেন, আল্লাহ চাইলে সব মানুষকে একসঙ্গে সৃষ্টি করতে পারতেন, কিংবা সবার মৃত্যু একসঙ্গে না আসা পর্যন্ত কাউকে মৃত্যু না দিতে পারতেন। তাতে পৃথিবী তাদের জন্য সংকীর্ণ হয়ে যেত। বরং তারা আসে প্রজন্মের পর প্রজন্ম, যতক্ষণ না মেয়াদ ফুরায়। তারপর কিয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "Little Do You Remember",
          "bn": "কত অল্পই তোমরা স্মরণ কর"
        },
        "p": [
          {
            "en": "A-ilahun ma'a-llah: is there a god with Allah? Al-Qurtubi calls the question a rebuke, as if to say: is there, woe to you, a god with Allah? He judges the pause after ma'a-llah to be good. Ibn Kathir gives it two senses: is anyone else able to do this, or is there a god with Allah to be worshipped, when it is known that He alone does it? At-Tabari: a god besides Him who does these things for you and grants you these favours?",
            "bn": "আ-ইলাহুম মা'আল্লাহ: আল্লাহর সঙ্গে কি অন্য কোনো ইলাহ আছে? কুরতুবী প্রশ্নটিকে ধমক হিসেবে দেখেন, যেন বলা হচ্ছে: তোমাদের সর্বনাশ হোক, আল্লাহর সঙ্গে কি আর কোনো ইলাহ আছে? 'মা'আল্লাহ'-র পরে থামাকে তিনি উত্তম বলেন। ইবন কাসীর এর দুটি অর্থ দেন: আর কেউ কি এ কাজ করতে পারে? কিংবা আল্লাহর সঙ্গে ইবাদতের যোগ্য আর কোনো ইলাহ আছে কি, যখন জানাই আছে যে এ কাজ কেবল তিনিই করেন? তাবারীর ভাষ্যে: তিনি ছাড়া এমন কোনো ইলাহ আছে কি, যে তোমাদের জন্য এসব করে আর এসব নিয়ামত দেয়?"
          },
          {
            "en": "Qalilan ma tadhakkarun: little do you remember. Al-Baghawi reports that Abu 'Amr read it with ya', they remember, and the others with ta'. Al-Qurtubi adds Hisham and Ya'qub to the ya' reading, a report about them like the endings of 27:61 and 27:63, and says Abu Hatim preferred it; ta' addresses the listeners, matching and He makes you. At-Tabari: little remembrance of Allah's greatness and favours, and so you associated others with Him. As-Sa'di: little pondering of what would bring you back to guidance, because heedlessness covers you.",
            "bn": "কালীলাম মা তাযাক্কারূন: অতি অল্পই তোমরা স্মরণ কর। বাগাভী জানান, আবু আমর শব্দটি 'ইয়া' দিয়ে পড়েছেন, অর্থাৎ 'তারা স্মরণ করে', আর বাকিরা 'তা' দিয়ে। কুরতুবী 'ইয়া'-র পাঠে হিশাম ও ইয়াকূবের নামও যোগ করেন। এ পাঠে কথাটা তাদের সম্পর্কে খবর, যেমন ২৭:৬১ ও ২৭:৬৩-এর শেষাংশ। তিনি জানান, আবু হাতিম এ পাঠ পছন্দ করেছেন। 'তা'-র পাঠে শ্রোতাদের সরাসরি সম্বোধন, আয়াতের 'তোমাদের বানান' কথার সঙ্গে মিল রেখে। তাবারী অর্থ করেন: আল্লাহর মহত্ত্ব আর নিয়ামত তোমরা সামান্যই স্মরণ কর, তাই তাঁর সঙ্গে অন্যকে শরীক করেছ। সা'দীর ভাষ্যে: যা মনে করলে হিদায়াতে ফিরে আসতে, তা তোমরা কমই ভাব, কারণ গাফলত তোমাদের ঢেকে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Answer Seems Late",
          "bn": "সাড়া যখন দেরিতে মনে হয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an closes with counsel for a caller who feels unanswered, whether mudtarr, wronged or traveller. He should not despair or doubt, it says, because sometimes the request is accepted while its appearance is delayed for a wisdom Allah knows. Or he can search himself for some lack of sincerity or attention in his prayer. Both halves of that counsel keep the caller facing Allah rather than turning from Him.",
            "bn": "মাআরিফুল কুরআন শেষ করে এমন আহ্বানকারীর জন্য উপদেশ দিয়ে, যার মনে হয় তার ডাকে সাড়া মেলেনি, সে মুদতার হোক, মজলুম হোক বা মুসাফির। সে যেন হতাশ না হয়, সন্দেহেও না পড়ে। কারণ কখনো দোয়া কবুল হয়ে যায়, কিন্তু আল্লাহর জানা কোনো হিকমতে তার প্রকাশ দেরিতে আসে। নয়তো সে নিজের ভেতরটা খুঁজে দেখতে পারে, দোয়ায় ইখলাস বা মনোযোগে কোনো ঘাটতি ছিল কি না। উপদেশের দুটি অংশই আহ্বানকারীকে আল্লাহর দিকে মুখ করে রাখে, তাঁর থেকে ফিরিয়ে নেয় না।"
          },
          {
            "en": "The danger the commentators point to comes after the rescue. The verse Ibn Kathir cites, 17:67, ends: when He brings you safe to land, you turn away. Two neighbouring verses show the other response: in 27:19 Sulayman (AS) asks to be moved to thank his Lord for His favour, and in 27:40 he calls the throne set before him a test of whether he will be grateful. Little do you remember is the verse's name for forgetting the rescue.",
            "bn": "তাফসীরকারেরা যে বিপদের দিকে ইঙ্গিত করেন, তা আসে উদ্ধার পাওয়ার পরে। ইবন কাসীর যে ১৭:৬৭ উদ্ধৃত করেন, তার শেষে আছে: তিনি তোমাদের নিরাপদে স্থলে পৌঁছে দিলে তোমরা মুখ ফিরিয়ে নাও। পাশের দুটি আয়াত অন্য জবাবটা দেখায়। ২৭:১৯-এ সুলাইমান (আঃ) দোয়া করেন, যেন রবের নিয়ামতের শোকর আদায়ের তাওফীক পান। আর ২৭:৪০-এ সামনে এনে রাখা সিংহাসন দেখে বলেন, এ পরীক্ষা, তিনি শোকর করেন কি না। উদ্ধার পেয়ে তা ভুলে যাওয়ার নামই আয়াতের ভাষায় 'অতি অল্পই তোমরা স্মরণ কর'।"
          }
        ]
      }
    ]
  },
  "27:64": {
    "sections": [
      {
        "h": {
          "en": "Where the Questions Stop",
          "bn": "যেখানে প্রশ্নমালা থামে"
        },
        "p": [
          {
            "en": "Our verse is the fifth and last of those that open with amman, He who, in answer to the question put in 27:59; the articles on 27:60 and 27:62 have already traced that frame. Here the evidence comes as two works. One spans the whole life of creation: He begins it, then repeats it. The other reaches every table each day: He provides for you from the sky and from the earth. Then the refrain heard in all five returns, a-ilahun ma'a Allah, is there a god with Allah?",
            "bn": "'আম্মান' (নাকি তিনি, যিনি) দিয়ে শুরু হওয়া আয়াতগুলোর পঞ্চম ও শেষটি এই আয়াত। সবগুলোই ২৭:৫৯ আয়াতের প্রশ্নের জবাব, আর সেই কাঠামো ২৭:৬০ ও ২৭:৬২ আয়াতের প্রবন্ধে আগেই আলোচিত হয়েছে। এখানে প্রমাণ আসে দুটি কাজের রূপে। একটি গোটা সৃষ্টির জীবন জুড়ে: তিনি সৃষ্টির সূচনা করেন, তারপর তার পুনরাবৃত্তি করেন। অন্যটি রোজ প্রতিটি দস্তরখানে পৌঁছায়: আকাশ ও জমিন থেকে তিনি মানুষের রিযিক জোগান। তারপর ফিরে আসে সেই প্রশ্ন, যা পাঁচটি আয়াতেই শোনা যায়: আ-ইলাহুম মাআল্লাহ, আল্লাহর সঙ্গে কি আর কোনো ইলাহ আছে?"
          },
          {
            "en": "What changes is the close. The four verses before it each end with a remark. 27:60 says they are a people who set up equals; 27:61, that most of them do not know; 27:62, that little do you remember; 27:63, that Allah is high above what they associate with Him. This verse ends instead with a command handed to the Prophet ﷺ: qul hatu burhanakum in kuntum sadiqin, say: bring your proof, if you are truthful. After four descriptions comes a demand, and the series turns from showing its evidence to asking the other side for theirs.",
            "bn": "বদলায় শুধু শেষটা। আগের চারটি আয়াতের প্রত্যেকটি শেষ হয় একটি মন্তব্যে। ২৭:৬০ বলে, তারা এমন সম্প্রদায় যারা সমকক্ষ দাঁড় করায়। ২৭:৬১ বলে, তাদের অধিকাংশই জানে না। ২৭:৬২ বলে, অতি সামান্যই তোমরা উপদেশ গ্রহণ কর। ২৭:৬৩ বলে, তারা যা শরীক করে আল্লাহ তার বহু ঊর্ধ্বে। এ আয়াত কিন্তু থামে নবী ﷺ-এর হাতে তুলে দেওয়া এক নির্দেশে: কুল হাতূ বুরহানাকুম ইন কুনতুম সাদিকীন, বল, সত্যবাদী হলে তোমাদের প্রমাণ নিয়ে এসো। চারটি বর্ণনার পর আসে একটি দাবি। নিজের প্রমাণ দেখানো শেষ, এবার অন্য পক্ষের প্রমাণ চাওয়ার পালা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who, Not a Second Question",
          "bn": "দ্বিতীয় প্রশ্ন নয়, 'যিনি'"
        },
        "p": [
          {
            "en": "At-Tabari ends his comment on this verse with a note on grammar. The man in amman, and the ma in amma yushrikun at 27:59, together with the verses after it up to wa man yarzuqukum mina s-sama'i wa-l-ard, carry the sense of alladhi, the one who, and not the sense of a question. His reason is a rule: a question does not enter upon a question. In other words, am already asks, so the word after it names the One asked about.",
            "bn": "এ আয়াতের আলোচনা তাবারী শেষ করেন ব্যাকরণের একটি টীকা দিয়ে। 'আম্মান'-এর 'মান', ২৭:৫৯ আয়াতের 'আম্মা ইউশরিকূন'-এর 'মা', আর পরের আয়াতগুলোতে 'ওয়া মান ইয়ারযুকুকুম মিনাস সামায়ি ওয়াল আরদ' পর্যন্ত এ শব্দগুলোর অর্থ 'আল্লাযী', অর্থাৎ যিনি বা যা। এগুলো প্রশ্নবোধক নয়। কারণ হিসেবে তিনি একটি নিয়ম বলেন: প্রশ্নের উপর প্রশ্ন বসে না। সোজা কথায়, 'আম' শব্দটিই প্রশ্ন করছে। তাই তার পরের শব্দ আবার প্রশ্ন করে না, সে কেবল তাঁর পরিচয় দেয়, যাঁকে ঘিরে প্রশ্নটা।"
          },
          {
            "en": "Two details follow from his wording. The stretch he describes ends with a clause from this very verse, so in his reading the run of amman closes here. And our verse holds two such words, not one: amman yabda'u, He who begins, and wa man yarzuqukum, and He who provides; his note covers both. The paraphrases of al-Muyassar and as-Sa'di put the same alladhi into their own sentences. Al-Muyassar opens, 'And ask them: who is the one who originates creation', and as-Sa'di, 'Who is he who begins creation?'",
            "bn": "তাঁর কথা থেকে দুটি বিষয় বেরিয়ে আসে। তিনি যে অংশের কথা বলেন, তা শেষ হয় এই আয়াতেরই একটি বাক্যাংশে। ফলে তাঁর পাঠে 'আম্মান'-এর ধারা এখানেই থামে। আর এ আয়াতে এমন শব্দ একটি নয়, দুটি: 'আম্মান ইয়াবদাউ', যিনি সূচনা করেন, এবং 'ওয়া মান ইয়ারযুকুকুম', আর যিনি রিযিক দেন। তাঁর টীকা দুটোকেই ধরে। মুয়াসসার আর সা'দীর ব্যাখ্যাতেও নিজ নিজ বাক্যে সেই 'আল্লাযী' এসেছে। মুয়াসসার শুরু করেন এভাবে: 'আর তাদের জিজ্ঞেস কর, কে সেই সত্তা যিনি সৃষ্টিকে অস্তিত্বে আনেন'। সা'দী লেখেন: 'কে তিনি, যিনি সৃষ্টির সূচনা করেন?'"
          }
        ]
      },
      {
        "h": {
          "en": "Made With No Pattern Before",
          "bn": "আগের কোনো নমুনা ছাড়াই"
        },
        "p": [
          {
            "en": "Yabda'u al-khalq, He begins creation. At-Tabari explains the beginning with two verbs: yunshi'uhu min ghayr asl, He brings it into being from no prior basis, and yabtadi'uhu, He originates it. As-Sa'di uses three: He begins creation, brings created things into being, and starts their making. Al-Muyassar keeps to one, yunshi'u al-khalq, He originates creation. Of these, at-Tabari's min ghayr asl is the sharpest. Before the first making there was nothing to start from and nothing to copy.",
            "bn": "ইয়াবদাউল খালক, তিনি সৃষ্টির সূচনা করেন। তাবারী এই সূচনাকে খোলেন দুটি ক্রিয়ায়: 'ইউনশিউহু মিন গাইরি আসল', কোনো পূর্বভিত্তি ছাড়াই তিনি তা অস্তিত্বে আনেন, আর 'ইয়াবতাদিউহু', তিনিই তার উদ্ভাবক। সা'দী ব্যবহার করেন তিনটি: তিনি সৃষ্টির সূচনা করেন, সৃষ্টবস্তুকে অস্তিত্ব দেন, তাদের গঠনের শুরু করেন। মুয়াসসার থাকেন একটিতে: 'ইউনশিউল খালক', তিনি সৃষ্টিকে অস্তিত্বে আনেন। এদের মধ্যে তাবারীর 'মিন গাইরি আসল' কথাটাই সবচেয়ে ধারালো। প্রথম সৃষ্টির আগে এমন কিছু ছিল না, যা থেকে শুরু করা যায় বা যার নকল করা যায়।"
          },
          {
            "en": "Ibn Kathir begins with the source of the act: it is He who, bi-qudratihi wa sultanihi, by His power and His authority, begins creation and then repeats it. He sets two verses beside this one. One is 85:12 and 85:13, where He is the One who begins and repeats. The other is 30:27, whose wording is nearly ours: wa huwa alladhi yabda'u l-khalqa thumma yu'iduh, and He is the one who begins creation, then repeats it. There the words are a statement; here they are a question.",
            "bn": "ইবন কাসীর শুরু করেন কাজটির উৎস দিয়ে: তিনিই নিজের কুদরত ও কর্তৃত্বে (বিকুদরাতিহী ওয়া সুলতানিহী) সৃষ্টির সূচনা করেন, তারপর তার পুনরাবৃত্তি করেন। এর পাশে তিনি আরও দুটি আয়াত রাখেন। একটি ৮৫:১২ ও ৮৫:১৩, যেখানে বলা হয়েছে তিনিই সূচনা করেন, তিনিই পুনরাবৃত্তি করেন। অন্যটি ৩০:২৭, যার শব্দ প্রায় হুবহু এ আয়াতের: ওয়া হুয়াল্লাযী ইয়াবদাউল খালকা সুম্মা ইউঈদুহু, তিনিই সৃষ্টির সূচনা করেন, তারপর তার পুনরাবৃত্তি করেন। সেখানে কথাটা বিবৃতি, এখানে প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Undone, Then Made Again",
          "bn": "বিলীন করে আবার গড়া"
        },
        "p": [
          {
            "en": "Thumma yu'iduh, then He repeats it. At-Tabari does not move straight from the first making to the second. He places a stage between them: He originates it, then annihilates it when He wills, yufnihi idha sha'a, then repeats it when He wills, kahay'atihi qabla an yufniyahu, in the form it had before He annihilated it. Al-Muyassar keeps the same order in fewer words: He originates creation, then annihilates it when He wills, then repeats it. At-Tabari is the one who says outright that what returns, returns in its earlier form.",
            "bn": "সুম্মা ইউঈদুহু, তারপর তিনি তার পুনরাবৃত্তি করেন। প্রথম সৃষ্টি থেকে তাবারী সরাসরি দ্বিতীয়টিতে যান না। মাঝখানে একটি ধাপ রাখেন। তিনি সৃষ্টি করেন, তারপর যখন চান বিলীন করে দেন (ইউফনীহি ইযা শাআ), তারপর যখন চান আবার ফিরিয়ে আনেন, বিলীন করার আগে যে আকৃতিতে ছিল সেই আকৃতিতেই (কাহাইআতিহী কাবলা আন ইউফনিয়াহু)। মুয়াসসার কম কথায় একই ক্রম রাখেন: তিনি সৃষ্টিকে অস্তিত্বে আনেন, যখন চান বিলীন করেন, তারপর আবার ফিরিয়ে আনেন। যা ফিরে আসে তা আগের আকৃতিতেই ফেরে, এ কথা স্পষ্ট করে বলেন তাবারী।"
          },
          {
            "en": "Others name the moment of the return. Al-Baghawi glosses the repeating in two words, ba'd al-mawt, after death. As-Sa'di places it yawm al-ba'th wa-n-nushur, on the Day of the Raising and the Gathering. The two kinds of comment sit side by side. At-Tabari and al-Muyassar trace the sequence: making, ending, making again. Al-Baghawi and as-Sa'di say where the second making falls. For any listener that places it on the far side of his own death.",
            "bn": "অন্যরা ফিরিয়ে আনার সময়টার নাম বলেন। বাগাভী পুনরাবৃত্তির ব্যাখ্যা দেন দুই শব্দে: বা'দাল মাওত, মৃত্যুর পর। সা'দী তা রাখেন 'ইয়াওমাল বা'সি ওয়ান নুশূর'-এ, পুনরুত্থান ও সমাবেশের দিনে। দুই ধরনের ব্যাখ্যা পাশাপাশি বসে যায়। তাবারী আর মুয়াসসার ক্রমটা দেখান: গড়া, বিলীন করা, আবার গড়া। বাগাভী আর সা'দী দেখান দ্বিতীয় গড়া কোথায় এসে পড়ে। যে কোনো শ্রোতার জন্য তার মানে, আবার গড়ার মুহূর্তটা রয়েছে তার নিজের মৃত্যুর ওপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Deniers About the Return",
          "bn": "অস্বীকারকারীর সামনে ফেরার প্রশ্ন"
        },
        "p": [
          {
            "en": "A question hides inside this verse. The people addressed did not accept the raising; a few verses on, the surah records them calling it legends of the former peoples (27:67 and 27:68). Why, then, does a list of things they are asked to concede include He repeats it? Al-Qurtubi meets this at the start of his comment: kanu yuqirruna annahu al-khaliq ar-raziq, fa-alzamahum al-i'ada. They used to acknowledge that He is the Creator and the Provider, so He held them bound by that to the repeating.",
            "bn": "আয়াতের ভেতরে একটা প্রশ্ন লুকিয়ে আছে। যাদের সম্বোধন করা হচ্ছে, তারা পুনরুত্থান মানত না। কয়েক আয়াত পরেই সূরাটি তাদের কথা তুলে ধরে: এসব পূর্বকালের কাহিনি ছাড়া কিছু নয় (২৭:৬৭ ও ২৭:৬৮)। তাহলে যেসব কথা তাদের দিয়ে স্বীকার করানো হচ্ছে, তার তালিকায় 'তিনি তার পুনরাবৃত্তি করেন' কেন? কুরতুবী তাঁর আলোচনার শুরুতেই এর জবাব দেন: কানূ ইউকিররূনা আন্নাহুল খালিকুর রাযিক, ফাআলযামাহুমুল ই'আদা। তারা মানত যে তিনিই স্রষ্টা, তিনিই রিযিকদাতা। তাই সেই স্বীকারোক্তি দিয়েই তিনি পুনরাবৃত্তির কথাটা তাদের উপর অনিবার্য করে দিলেন।"
          },
          {
            "en": "He then gives the link: if He is able to begin, the ability to repeat follows of necessity, wa huwa ahwanu 'alayh, and that is easier for Him, the words of 30:27. On this reading the verse asks the hearers to grant nothing new. It takes what they already granted, that He made them and feeds them, and shows what that admission carries inside it. Al-Qurtubi's gloss on the refrain then gathers all four works into a single question: is there a god with Allah who creates, provides, begins and repeats?",
            "bn": "তারপর এক বাক্যে তিনি যোগসূত্রটা দেখান: যিনি শুরু করতে সক্ষম, আবার গড়ার সক্ষমতা তাঁর থাকতেই হবে, 'ওয়া হুয়া আহওয়ানু আলাইহ', আর সেটা তাঁর জন্য আরও সহজ। শব্দগুলো ৩০:২৭ আয়াতের। এ পাঠে আয়াতটি শ্রোতার কাছে নতুন কোনো স্বীকৃতি চায় না। তারা আগেই যা মেনে নিয়েছে, অর্থাৎ তিনি তাদের সৃষ্টি করেছেন আর তিনিই খাওয়ান, সেটুকু নিয়েই দেখিয়ে দেয় ওই স্বীকারোক্তির ভেতরে আর কী আছে। প্রশ্নবাক্যের ব্যাখ্যায় কুরতুবী চারটি কাজকে এক লাইনে জড়ো করেন: আল্লাহর সঙ্গে কি এমন কোনো ইলাহ আছে, যে সৃষ্টি করে, রিযিক দেয়, সূচনা করে ও পুনরাবৃত্তি করে?"
          }
        ]
      },
      {
        "h": {
          "en": "Rain From Above, Crops From Below",
          "bn": "উপরে বৃষ্টি, নিচে ফসল"
        },
        "p": [
          {
            "en": "Wa man yarzuqukum mina s-sama'i wa-l-ard, and He who provides for you from the sky and the earth. The commentators read the pair alike. At-Tabari: from the one He sends down al-ghayth, the rain, and from the other He grows plants, li-aqwatikum wa aqwati an'amikum, for your food and the food of your cattle. Al-Muyassar: from the sky by sending down rain, and from the earth by growing crops and more besides. Al-Baghawi: from the sky the rain, from the earth the plants. As-Sa'di: by rain and by plants.",
            "bn": "ওয়া মান ইয়ারযুকুকুম মিনাস সামায়ি ওয়াল আরদ, আর যিনি আকাশ ও পৃথিবী থেকে তোমাদের রিযিক দেন। জোড়াটি তাফসীরকারেরা একইভাবে পড়েন। তাবারী বলেন: একটি থেকে তিনি নামান 'গাইস', অর্থাৎ বৃষ্টি, আর অন্যটি থেকে উদগত করেন উদ্ভিদ, 'লিআকওয়াতিকুম ওয়া আকওয়াতি আনআমিকুম', তোমাদের খাবার আর তোমাদের গবাদিপশুর খাবারের জন্য। মুয়াসসার: আকাশ থেকে বৃষ্টি নামিয়ে, আর মাটি থেকে ফসল ও আরও নানা কিছু গজিয়ে। বাগাভী: আকাশ থেকে বৃষ্টি, মাটি থেকে উদ্ভিদ। সা'দী: বৃষ্টি আর উদ্ভিদ দিয়ে।"
          },
          {
            "en": "Ibn Kathir reads the provision the same way, as the rain He sends down from the sky and the barakat al-ard, the blessings of the earth, that He makes grow. He cites 86:11 and 86:12, by the sky which gives rain again and again, and the earth which splits, and a line found word for word in both 34:2 and 57:4: He knows what goes into the earth and what comes out of it, what comes down from the sky and what rises into it. His Arabic edition keys it to 57:4, the English abridgement to 34:2.",
            "bn": "ইবন কাসীরও রিযিককে একইভাবে পড়েন: আকাশ থেকে যে বৃষ্টি তিনি নামান, আর মাটির যে বরকত (বারাকাতুল আরদ) তিনি উদগত করেন। তিনি উদ্ধৃত করেন ৮৬:১১ ও ৮৬:১২: শপথ আকাশের, যা বারবার বৃষ্টি দেয়, আর শপথ পৃথিবীর, যা বিদীর্ণ হয়। সঙ্গে আনেন এমন একটি বাক্য, যা হুবহু আছে ৩৪:২ ও ৫৭:৪ দুই জায়গাতেই: মাটিতে যা প্রবেশ করে আর তা থেকে যা বের হয়, আকাশ থেকে যা নামে আর তাতে যা ওঠে, তিনি সব জানেন। তাঁর আরবি সংস্করণে বাক্যটির সূত্র ৫৭:৪, ইংরেজি সংক্ষিপ্ত সংস্করণে ৩৪:২।"
          },
          {
            "en": "Then he traces the path the water takes. In the Arabic, He sends down blessed water from the sky and settles it in the earth, fa-yuskinuhu fi l-ard; the English abridgement adds that it then comes forth as springs. By it He brings out kinds of crops, fruits and flowers in many colours. He closes with 20:54: eat and pasture your cattle; in that are signs for people of understanding. Like at-Tabari's gloss, it counts the herds' food within the provision.",
            "bn": "তারপর তিনি পানির পথটা দেখান। আরবি পাঠে আছে: তিনি আকাশ থেকে বরকতময় পানি নামান, তারপর তা মাটিতে স্থির করে রাখেন (ফাইউসকিনুহু ফিল আরদ)। ইংরেজি সংক্ষিপ্ত সংস্করণ যোগ করে, পরে তা ঝরনা হয়ে বেরিয়ে আসে। সেই পানি দিয়ে তিনি নানা রঙের ফসল, ফল আর ফুল বের করে আনেন। শেষে তিনি আনেন ২০:৫৪: তোমরা খাও, আর তোমাদের পশু চরাও; নিশ্চয়ই এতে বুদ্ধিমানদের জন্য নিদর্শন আছে। তাবারীর ব্যাখ্যার মতো সেই আয়াতও পশুর খাবারকে রিযিকের মধ্যেই গোনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Did This, Who Is Worshipped",
          "bn": "কে করেছে, নাকি কার ইবাদত"
        },
        "p": [
          {
            "en": "A-ilahun ma'a Allah, is there a god with Allah? Ibn Kathir gives the question two senses and leaves both standing. On the first, it asks whether any god besides Him did this: fa'ala hadha. On the second, brought in as the other view, wa 'ala l-qawli l-akhar, it asks whether any god is to be worshipped beside Him: yu'bad. The English abridgement renders the pair as 'who did this' and, 'according to another interpretation', 'after this (who could be worth worship)'. He states no preference, and this article settles none.",
            "bn": "আ-ইলাহুম মাআল্লাহ, আল্লাহর সঙ্গে কি আর কোনো ইলাহ আছে? ইবন কাসীর প্রশ্নটির দুটি অর্থ দেন, আর দুটিই রেখে দেন। প্রথম অর্থে প্রশ্নটা হলো, তিনি ছাড়া আর কোনো ইলাহ কি এটা করেছে: 'ফাআলা হাযা'। দ্বিতীয় অর্থটি তিনি আনেন 'অন্য মত অনুযায়ী' (ওয়া আলাল কাওলিল আখার) বলে: তাঁর সঙ্গে আর কোনো ইলাহ কি ইবাদত পাওয়ার যোগ্য: 'ইউ'বাদ'। ইংরেজি সংক্ষিপ্ত সংস্করণে জোড়াটি এসেছে এভাবে: 'কে এটা করেছে', আর 'অন্য ব্যাখ্যা অনুযায়ী', 'এরপর কে ইবাদতের যোগ্য হতে পারে'। তিনি কোনোটিকে প্রাধান্য দেন না, এ প্রবন্ধও কোনোটির পক্ষ নেয় না।"
          },
          {
            "en": "The other commentators gloss the question without taking up the two views. At-Tabari asks about the doing: is there a god besides Allah who does that? Al-Qurtubi does the same with four verbs: who creates, provides, begins and repeats. As-Sa'di adds ability: doing that and able to do it? Al-Muyassar's sentence holds both senses at once. Its noun is ma'bud, one who is worshipped, and its verb is the doing: is there an object of worship besides Allah who does that? In his one sentence the two senses meet.",
            "bn": "অন্য তাফসীরকারেরা এই দুই মতের আলোচনায় না গিয়েই প্রশ্নটির ব্যাখ্যা দেন। তাবারী জিজ্ঞেস করেন কাজটি নিয়ে: আল্লাহ ছাড়া এমন কোনো ইলাহ কি আছে, যে এসব করে? কুরতুবীও তাই করেন, চারটি ক্রিয়া দিয়ে: যে সৃষ্টি করে, রিযিক দেয়, সূচনা করে, পুনরাবৃত্তি করে। সা'দী যোগ করেন সক্ষমতা: যে এটা করে এবং করতে সক্ষম? মুয়াসসারের বাক্যে দুটি অর্থই একসঙ্গে আছে। তাঁর বিশেষ্য 'মা'বূদ', যার ইবাদত করা হয়, আর ক্রিয়াটি কাজের: আল্লাহ ছাড়া কোনো মা'বূদ কি আছে, যে এটা করে? তাঁর একটি বাক্যেই দুই অর্থ মিলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim Owes Its Proof",
          "bn": "দাবির ঘাড়ে প্রমাণের দায়"
        },
        "p": [
          {
            "en": "Qul hatu burhanakum, say: bring your proof. At-Tabari makes the command answer a claim. If they assert that a god other than Allah does this, aw shay'an minhu, or any part of it, then say to them, O Muhammad ﷺ: bring your argument that something besides Allah does it, if you are truthful in your claim. Al-Qurtubi gives two objects for the proof: your argument that I have a partner, or your argument that anyone other than Allah made a single one of these things. Both set the bar at one share, not the whole.",
            "bn": "কুল হাতূ বুরহানাকুম, বল, তোমাদের প্রমাণ নিয়ে এসো। তাবারী নির্দেশটিকে একটি দাবির জবাব হিসেবে পড়েন। তারা যদি দাবি করে যে আল্লাহ ছাড়া অন্য কোনো ইলাহ এসব করে, 'আও শাইআন মিনহু', কিংবা এর কোনো অংশও করে, তাহলে হে মুহাম্মাদ ﷺ, তাদের বল: আল্লাহ ছাড়া অন্য কিছু এসব করে, এর পক্ষে তোমাদের দলিল আনো, যদি নিজেদের দাবিতে সত্যবাদী হও। কুরতুবী প্রমাণের দুটি বিষয় বলেন। হয় আমার কোনো শরীক আছে, তার দলিল; নয়তো আল্লাহ ছাড়া কেউ এসবের একটি জিনিসও বানিয়েছে, তার দলিল। দুজনেই মানদণ্ড রাখেন একটিমাত্র অংশে, পুরোটায় নয়।"
          },
          {
            "en": "The others name the claim itself. Al-Muyassar: if you are truthful in your assertion that Allah has a partner in His dominion and in His worship, fi mulkihi wa 'ibadatih. Al-Baghawi: your argument for your saying that there is another god with Allah. Ibn Kathir: proof of the soundness of what you claim, the worship of other gods. Then he adds: wa qad 'ulima annahu la hujjata lahum wa la burhan, and it is known that they have no argument and no proof. He cites 23:117: whoever calls on another god with Allah has no proof for it.",
            "bn": "অন্যরা দাবিটার নাম বলেন। মুয়াসসার: তোমরা যদি এ কথায় সত্যবাদী হও যে আল্লাহর রাজত্বে ও ইবাদতে তাঁর শরীক আছে (ফী মুলকিহী ওয়া ইবাদাতিহী)। বাগাভী: আল্লাহর সঙ্গে আরেক ইলাহ আছে, তোমাদের এ কথার দলিল। ইবন কাসীর: অন্য ইলাহদের ইবাদতের যে দাবি তোমরা কর, তার সঠিকতার প্রমাণ। তারপর তিনি যোগ করেন: 'ওয়া কাদ উলিমা আন্নাহু লা হুজ্জাতা লাহুম ওয়া লা বুরহান', আর জানা কথা, তাদের কোনো দলিল নেই, কোনো প্রমাণও নেই। সঙ্গে আনেন ২৩:১১৭: যে আল্লাহর সঙ্গে অন্য ইলাহকে ডাকে, তার পক্ষে তার কাছে কোনো প্রমাণ নেই।"
          },
          {
            "en": "As-Sa'di spells out the logic of the demand. Suppose you say the idols have a share with Him in any of this. Then that is mujarrad da'wa, a bare claim, so make it good with proof. Otherwise, know that you are in falsehood with no argument, and return to al-adilla al-yaqiniyya, the certain evidences, and the decisive proofs, which show that Allah alone disposes of all things and alone deserves every kind of worship. On his reading the burden rests on the claimant; the verse has already laid out its own evidence.",
            "bn": "দাবির পেছনের যুক্তিটা খুলে বলেন সা'দী। ধরা যাক, তোমরা বলছ মূর্তিগুলোর এসবের কোনো কিছুতে তাঁর সঙ্গে অংশীদারি আছে। সেটা তাহলে 'মুজাররাদ দা'ওয়া', নিছক দাবি। প্রমাণ দিয়ে তা সত্য করে দেখাও। নইলে জেনে রাখ, তোমরা বাতিলের উপর আছ, তোমাদের কোনো দলিল নেই। তাহলে ফিরে এসো 'আল-আদিল্লাতুল ইয়াকীনিয়্যা', নিশ্চিত দলিল আর অকাট্য প্রমাণের দিকে, যা দেখায় সব কিছুর পরিচালনা একা আল্লাহর হাতে, আর সব ধরনের ইবাদত একমাত্র তাঁরই প্রাপ্য। তাঁর পাঠে প্রমাণের দায় দাবিদারের ঘাড়ে। আর নিজের পক্ষের প্রমাণ আয়াতটি আগেই সামনে রেখে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Demand, Turned Inward",
          "bn": "একই দাবি, নিজের দিকে"
        },
        "p": [
          {
            "en": "The verse records a challenge put to those who set up partners with Allah when it was revealed, and it describes only what it describes. It names no group of today and licenses nothing against any living person or community. Its own form points the other way: it does not close a dispute by force, but asks for evidence and waits for it. As-Sa'di's last words on it are an invitation, not a sentence: return to the certain proofs. Whoever carries this verse into an argument should carry its manner with it too.",
            "bn": "আয়াতটি বর্ণনা করে একটি চ্যালেঞ্জ, যা নাযিলের সময় আল্লাহর সঙ্গে শরীক সাব্যস্তকারীদের সামনে রাখা হয়েছিল। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। আজকের কোনো দলের নাম এতে নেই, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। এর গঠন বরং উল্টো দিকে ইশারা করে। জোর খাটিয়ে বিতর্ক শেষ করে না, প্রমাণ চায় আর তার অপেক্ষা করে। সা'দীর শেষ কথাও রায় নয়, আহ্বান: নিশ্চিত দলিলের দিকে ফিরে এসো। কেউ এ আয়াত নিয়ে তর্কে নামলে তার আদবটুকুও সঙ্গে নেওয়া চাই।"
          },
          {
            "en": "The demand also turns inward. The proofs the verse sets on its own side are not hidden: a life that was once nothing, a return that has been promised, rain that comes down, a crop that comes up, cattle that graze. A believer who never looks at these holds the right answer without its reasons. Asking for proof is the verse's challenge to others; noticing the proof is its gift to the one who already believes. Every meal is a small chance to read its second half again.",
            "bn": "দাবিটা নিজের দিকেও ফেরে। আয়াত নিজের পক্ষে যে প্রমাণ রাখে, তা লুকানো নয়: একসময় যে জীবন কিছুই ছিল না, যে প্রত্যাবর্তনের ওয়াদা দেওয়া হয়েছে, যে বৃষ্টি নামে, যে ফসল ওঠে, যে পশু চরে। যে মুমিন কখনো এগুলোর দিকে তাকায়নি, সঠিক উত্তর তার হাতে আছে ঠিকই, কিন্তু আয়াত তার পক্ষে যে যুক্তি দেয়, তা সে দেখে নেয়নি। প্রমাণ চাওয়া অন্যদের প্রতি আয়াতের চ্যালেঞ্জ। প্রমাণটা চোখে পড়া, যে আগে থেকেই ঈমান এনেছে তার জন্য উপহার। প্রতিবার খেতে বসা এ আয়াতের দ্বিতীয় অর্ধেকটা আবার পড়ার একটা ছোট সুযোগ।"
          }
        ]
      }
    ]
  },
  "27:66": {
    "sections": [
      {
        "h": {
          "en": "Three Steps Down, Each a Rather",
          "bn": "তিন ধাপের নামা, প্রতিটিতে 'বরং'"
        },
        "p": [
          {
            "en": "Bal iddaraka ʿilmuhum fi al-akhirah; bal hum fi shakkin minha; bal hum minha ʿamun: rather, their knowledge of the Hereafter has run its course; rather, they are in doubt about it; rather, they are blind to it. Fourteen Arabic words make three clauses, and each clause opens with bal, the particle that turns from what was just said to something further. The verse does not argue with the deniers here. It describes their condition, and each description reaches below the last.",
            "bn": "বালিদ্দারাকা ইলমুহুম ফিল আখিরাহ; বাল হুম ফী শাক্কিম মিনহা; বাল হুম মিনহা আমূন: বরং আখিরাত নিয়ে তাদের জ্ঞান শেষ সীমায় ঠেকেছে; বরং তারা এ নিয়ে সন্দেহে আছে; বরং এ ব্যাপারে তারা অন্ধ। আরবিতে মাত্র চৌদ্দটি শব্দ, তাতে তিনটি বাক্য। প্রতিটি বাক্যের শুরুতে 'বাল', যে শব্দ আগের কথা থেকে মুখ ফিরিয়ে আরও এক ধাপ এগিয়ে যায়। আয়াতটি এখানে অস্বীকারকারীদের সঙ্গে তর্ক করছে না। সে তাদের অবস্থার বর্ণনা দিচ্ছে, আর প্রতিটি বর্ণনা আগেরটার চেয়ে এক ধাপ নিচে নামে।"
          },
          {
            "en": "The verse follows directly on a command to the Prophet ﷺ in 27:65: say that none in the heavens and the earth knows the unseen except Allah, and they do not perceive when they will be raised. Ibn Kathir, in the abridged English, reads that as an absolute exception: Allah alone knows the unseen, with no partner in that knowledge The Muyassar explains the two verses together as one passage. So 27:66 begins where human knowledge has just been shown its edge.",
            "bn": "ঠিক আগের আয়াতে, ২৭:৬৫-এ, নবী ﷺ-কে বলতে বলা হয়েছে: আকাশ ও পৃথিবীতে যারা আছে, আল্লাহ ছাড়া তাদের কেউ গায়েব জানে না, আর তারা টেরও পায় না কখন তাদের ওঠানো হবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর একে পূর্ণাঙ্গ ব্যতিক্রম হিসেবে পড়ে। গায়েবের জ্ঞান কেবল আল্লাহর, এতে তাঁর কোনো শরিক নেই। মুয়াসসার দুটি আয়াতকে এক সঙ্গে একটি অংশ হিসেবে ব্যাখ্যা করে। তাই ২৭:৬৬ শুরু হয় ঠিক সেখান থেকে, যেখানে মানুষের জ্ঞানকে এইমাত্র তার সীমা দেখিয়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Iddaraka or Adraka",
          "bn": "ইদ্দারাকা, নাকি আদরাকা"
        },
        "p": [
          {
            "en": "The first verb has several readings, and the commentators record who read what. Al-Qurtubi gives iddaraka as the reading of most people, among them ʿAsim, Shaybah, Nafiʿ, al-Aʿmash, Hamzah and al-Kisaʾi. He gives adraka, the verb to reach, as the reading of Abu Jaʿfar, Ibn Kathir the reciter, Abu ʿAmr and Humayd; al-Baghawi names the first three of those for it. At-Tabari assigns iddaraka to the readers of Kufah and most of Madinah, and adraka to those of Makkah and Basrah.",
            "bn": "প্রথম ক্রিয়াটি একাধিকভাবে পড়া হয়, আর কে কোনটা পড়েছেন তা তাফসীরকারেরা লিখে রেখেছেন। কুরতুবী বলেন, ইদ্দারাকা অধিকাংশের পাঠ। তাঁদের মধ্যে আছেন আসিম, শাইবা, নাফি', আ'মাশ, হামযা ও কিসাঈ। আর আদরাকা, অর্থাৎ পৌঁছানো ক্রিয়া, পড়েছেন আবু জা'ফর, কারী ইবন কাসীর, আবু আমর ও হুমাইদ। বাগাভী এর জন্য এঁদের প্রথম তিনজনের নাম দেন। তাবারীর হিসাবে ইদ্দারাকা কুফা ও মদীনার অধিকাংশ কারীর পাঠ, আর আদরাকা মক্কা ও বসরার কারীদের।"
          },
          {
            "en": "At-Tabari's verdict is generous. Both are the well-known readings of the reciters of the great cities, he says, and whichever a reader follows, he is right. Two others he sets aside. Ibn ʿAbbas, by a chain through Shuʿbah from Abu Hamzah, read bala a-ddaraka: a ya added to bal and the verb voiced as a question, meaning their knowledge did not reach it. At-Tabari grants that it is sound in meaning and grammar, and adds that Ibn ʿAbbas seems to have meant it as mockery of those who deny the raising.",
            "bn": "তাবারীর রায় উদার। তিনি বলেন, দুটিই বড় শহরগুলোর কারীদের সুপরিচিত পাঠ, যে কোনোটা পড়লেই পাঠক সঠিক। অন্য দুটি পাঠ তিনি সরিয়ে রাখেন। ইবন আব্বাস (রাঃ) শু'বা থেকে আবু হামযা হয়ে আসা সূত্রে পড়েছেন বালা আদ্দারাকা। 'বাল'-এর সঙ্গে একটি ইয়া যোগ হয়েছে, আর ক্রিয়াটি পড়া হয়েছে প্রশ্নের সুরে, যার মানে তাদের জ্ঞান সেখানে পৌঁছায়নি। তাবারী মানেন, অর্থ ও ব্যাকরণে এ পাঠ নির্ভুল। তিনি এও বলেন, ইবন আব্বাস সম্ভবত এর দ্বারা পুনরুত্থান অস্বীকারকারীদের প্রতি বিদ্রূপ বোঝাতে চেয়েছেন।"
          },
          {
            "en": "Still, at-Tabari will not adopt it, because the extra letter is not in the copies of the Muslims and no reader of the cities read it so. The other reading he sets aside is Ibn Muhaysin's, voiced as a plain question. Abu ʿAmr ibn al-ʿAlaʾ rejected it, and at-Tabari agrees, for a reason that matters to the whole verse: the Arabs use bal to affirm what follows it, not to deny it, while a question here would deny. Al-Qurtubi, relaying a list from az-Zamakhshari, counts twelve readings in all.",
            "bn": "তবু তাবারী এ পাঠ গ্রহণ করেন না, কারণ বাড়তি হরফটি মুসলিমদের মুসহাফে নেই, আর শহরগুলোর কোনো কারী এভাবে পড়েননি। আরেকটি যে পাঠ তিনি সরিয়ে রাখেন, তা ইবন মুহাইসিনের, সরাসরি প্রশ্ন হিসেবে পড়া। আবু আমর ইবনুল আলা এ পাঠ প্রত্যাখ্যান করেছেন, তাবারীও তাঁর সঙ্গে একমত। কারণটা গোটা আয়াত বোঝার জন্য জরুরি। আরবরা 'বাল' ব্যবহার করে পরের কথাকে প্রতিষ্ঠা করতে, নাকচ করতে নয়। অথচ এখানে প্রশ্নের সুর হতো নাকচের। কুরতুবী যামাখশারীর একটি তালিকা উদ্ধৃত করে মোট বারোটি পাঠ গুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing When It No Longer Helps",
          "bn": "যখন জেনে আর লাভ নেই"
        },
        "p": [
          {
            "en": "The first family of meanings takes the verb as arrival. Al-Baghawi explains adraka as reaching and catching up: what they did not know in this world they will know in the Hereafter. Al-Qurtubi and al-Baghawi both relay Mujahid: their knowledge reaches it in the Hereafter, and they know it when they see it, when their knowledge no longer benefits them. At-Tabari gives the same through ʿAtaʾ al-Khurasani from Ibn ʿAbbas: their sight in the Hereafter, when knowledge and sight did not benefit them.",
            "bn": "অর্থের প্রথম ধারাটি ক্রিয়াটিকে পৌঁছানো অর্থে নেয়। বাগাভী আদরাকা ব্যাখ্যা করেন নাগাল পাওয়া ও ধরে ফেলা হিসেবে। দুনিয়াতে তারা যা জানত না, আখিরাতে তা জানবে। কুরতুবী ও বাগাভী দুজনেই মুজাহিদের কথা আনেন: আখিরাতে তাদের জ্ঞান সেখানে পৌঁছাবে, চোখে দেখার পর তারা তা জানবে, কিন্তু তখন সে জ্ঞান তাদের কোনো কাজে আসবে না। তাবারী একই কথা আনেন আতা আল-খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ) থেকে: আখিরাতে তাদের দৃষ্টি খুলবে, যখন জ্ঞান আর দৃষ্টি কোনোটাই তাদের উপকারে আসেনি।"
          },
          {
            "en": "Ibn Kathir records this as the view of ʿAtaʾ al-Khurasani and as-Suddi too: their knowledge is reached and made complete only on the Day of Resurrection, where it does not help them. He sets beside it 19:38: how well they will hear and see on the Day they come to Us. The Muyassar takes only this line: their knowledge became complete in the Hereafter, and they were certain of it and its terrors once they saw it, having been in doubt about it in the world.",
            "bn": "ইবন কাসীর জানান, আতা আল-খুরাসানী ও সুদ্দীরও এই মত: তাদের জ্ঞান নাগাল পাবে আর পূর্ণ হবে কেবল কিয়ামতের দিন, যখন তা তাদের কোনো উপকার করবে না। এর পাশে তিনি রাখেন ১৯:৩৮: যেদিন তারা আমার কাছে আসবে, সেদিন তারা কত স্পষ্ট শুনবে আর দেখবে! মুয়াসসার কেবল এ পথেই চলে। তার ব্যাখ্যায়, আখিরাতে তাদের জ্ঞান পূর্ণ হলো। চোখে দেখার পর আখিরাত আর তার বিভীষিকা নিয়ে তারা নিশ্চিত হলো, অথচ দুনিয়াতে এ নিয়েই তারা ছিল সন্দেহে।"
          },
          {
            "en": "At-Tabari prefers this meaning for the reading adraka, as the most evident, and shows how it hangs on 27:65. Something is left unsaid, he explains, because what is said makes it plain: they do not perceive when they will be raised; rather, they will perceive it in the Hereafter, when it will not help them; in this world they are in doubt about it.",
            "bn": "আদরাকা পাঠের ক্ষেত্রে তাবারী এই অর্থটিকেই প্রাধান্য দেন, কারণ এটাই সবচেয়ে স্পষ্ট। তিনি দেখান, এটি কীভাবে ২৭:৬৫-এর সঙ্গে জোড়া। তাঁর ব্যাখ্যায়, এখানে কিছু কথা উহ্য, কারণ উচ্চারিত কথাই তা বুঝিয়ে দেয়। পুরো অর্থ দাঁড়ায় এমন: কখন তাদের ওঠানো হবে, তারা টের পায় না; বরং আখিরাতে তা টের পাবে, যখন তাতে লাভ নেই; আর দুনিয়াতে তারা এ নিয়ে সন্দেহে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Went Missing",
          "bn": "যে জ্ঞান হারিয়ে গেল"
        },
        "p": [
          {
            "en": "The second family takes the verb as loss. At-Tabari relays, through ʿAli ibn Abi Talhah from Ibn ʿAbbas, a single word: their knowledge was absent. Ibn Zayd says their knowledge strayed regarding the Hereafter, so they have no knowledge of it at all. Qatadah read adraka and explained it: no knowledge of it reached them, and no longing for it goes out from them. Ibn Kathir's own first gloss stands close by: their knowledge came to its end and was powerless to know the Hour's time.",
            "bn": "দ্বিতীয় ধারাটি ক্রিয়াটিকে হারানো অর্থে নেয়। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে একটিমাত্র শব্দ আনেন: তাদের জ্ঞান অনুপস্থিত হয়ে গেছে। ইবন যায়দ বলেন, আখিরাতের বিষয়ে তাদের জ্ঞান পথ হারিয়েছে, তাই এ ব্যাপারে তাদের কিছুই জানা নেই। কাতাদা আদরাকা পড়তেন, আর ব্যাখ্যা করতেন এভাবে: সেখানে তাদের কোনো জ্ঞান পৌঁছায়নি, আর সেদিকে তাদের কোনো আগ্রহও যায় না। ইবন কাসীরের নিজের প্রথম ব্যাখ্যাও কাছাকাছি: তাদের জ্ঞান শেষ সীমায় এসে থেমে গেছে, কিয়ামতের সময় জানতে তা অক্ষম।"
          },
          {
            "en": "Mujahid himself comes down two ways. Al-Qurtubi and al-Baghawi give him the meaning of knowledge that arrives too late. At-Tabari's chains give him something else: he read am in place of bal and asked, from where would their knowledge reach it? The expected answer: it does not. At-Tabari uses this for the reading iddaraka. With bal standing for am, as Arabs allow when a question opens the speech, the sense is that their knowledge did not follow through, but went missing and astray, and never reached it.",
            "bn": "মুজাহিদের কথা আমাদের কাছে এসেছে দুইভাবে। কুরতুবী ও বাগাভী তাঁর নামে আনেন দেরিতে পৌঁছানো জ্ঞানের অর্থ। তাবারীর সনদগুলো তাঁর নামে আনে ভিন্ন কিছু। তিনি 'বাল'-এর জায়গায় 'আম' পড়তেন আর বলতেন: তাদের জ্ঞান কোথা থেকে সেখানে পৌঁছাবে? প্রশ্নটির উত্তর: পৌঁছায় না। ইদ্দারাকা পাঠের জন্য তাবারী এ ব্যাখ্যাই নেন। কথার শুরুতে প্রশ্ন থাকলে আরবরা 'বাল'-কে 'আম'-এর অর্থে ব্যবহার করে। তখন অর্থ দাঁড়ায়, তাদের জ্ঞান শেষ পর্যন্ত যায়নি। বরং হারিয়ে গেছে, পথ ভুলেছে, কখনো সেখানে পৌঁছায়নি।"
          },
          {
            "en": "Al-Qurtubi adds Abu Ishaq, who took the verb as denial, their knowledge did not reach knowledge of the Hereafter, and argued for it from the verse's own close: rather, they are blind to it. Others, he notes, said simply that their knowledge strayed and vanished. Ma'arif al-Qur'an sums up this side: their knowledge about the Hereafter was lost, and they could not understand what it was. The two families pull opposite ways, toward a knowledge that comes too late and a knowledge that never came, and the sources leave both standing.",
            "bn": "কুরতুবী আবু ইসহাকের মতও আনেন। তিনি ক্রিয়াটিকে নাকচের অর্থে নিয়েছেন: আখিরাতের জ্ঞান পর্যন্ত তাদের জ্ঞান পৌঁছায়নি। এর পক্ষে তিনি প্রমাণ টানেন আয়াতের শেষ অংশ থেকে: বরং এ ব্যাপারে তারা অন্ধ। কুরতুবী আরও জানান, কেউ কেউ সোজাসুজি বলেছেন, তাদের জ্ঞান পথ হারিয়ে উধাও হয়ে গেছে। মাআরিফুল কুরআন এ পক্ষের সারকথা বলে: আখিরাত নিয়ে তাদের জ্ঞান হারিয়ে গিয়েছিল, তা কী, তারা বুঝতে পারেনি। দুই ধারা দুই দিকে টানে। একটি দেরিতে আসা জ্ঞানের দিকে, অন্যটি কখনো না আসা জ্ঞানের দিকে। উৎসগুলো দুটিকেই দাঁড় করিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mind Saying Yes, Then No",
          "bn": "কখনো হ্যাঁ, কখনো না"
        },
        "p": [
          {
            "en": "Iddaraka carries a further shade of its own. At-Tabari explains its form: underneath is tadaraka, its first consonant merged into the next, as in iththaqaltum in 9:38. Tadaraka means to follow on in succession, and his gloss is that their knowledge of the Hereafter followed on itself over whether it will be or not. Al-Qurtubi, through an-Nahhas, gives the same sense: their knowledge today ran on and on about the Hereafter, so they said it will be, and they said it will not be.",
            "bn": "ইদ্দারাকার আরেকটি নিজস্ব রং আছে। তাবারী শব্দটির গঠন খুলে বলেন: মূলে আছে তাদারাকা, যার প্রথম ব্যঞ্জন পরেরটির সঙ্গে মিশে গেছে, যেমন ৯:৩৮-এ ইছছাকালতুম। তাদারাকা মানে একটির পর একটি আসতে থাকা। তাবারীর ব্যাখ্যায়, আখিরাত হবে কি হবে না, এ নিয়ে তাদের জ্ঞান একের পর এক ঘুরপাক খেয়েছে। কুরতুবী নাহহাসের সূত্রে একই অর্থ আনেন: আজ আখিরাত নিয়ে তাদের জ্ঞান চলছে তো চলছেই। তাই তারা বলেছে, হবে। আবার বলেছে, হবে না।"
          },
          {
            "en": "Al-Baghawi gives the same cluster of verbs: to follow, to come in succession. He adds, as it is said, a view that their knowledge came together on the Hereafter being real while they doubted its time. The picture is recognisable. It is not plain ignorance but a knowing that circles, admits, retracts and admits again, never settling into certainty; the second clause names what such circling leaves behind: rather, they are in doubt about it.",
            "bn": "বাগাভীও একই ক্রিয়াগুলো পাশাপাশি রাখেন: অনুসরণ করা, পরপর আসা। 'বলা হয়' বলে তিনি আরেকটি মত আনেন: আখিরাত যে সত্য, তাতে তাদের জ্ঞান একত্র হয়েছিল, কিন্তু তার সময় নিয়ে তারা সন্দেহে ছিল। মনের এই ছবিটা আমাদের চেনা। এ নিছক অজ্ঞতা নয়। এ এমন জানা, যা ঘুরে ঘুরে আসে, মেনে নেয়, আবার ফিরিয়ে নেয়, আবার মেনে নেয়, কিন্তু কখনো নিশ্চিত বিশ্বাসে থিতু হয় না। এই ঘুরপাক শেষে কী রেখে যায়, আয়াতের দ্বিতীয় বাক্য তার নাম বলে দেয়: বরং তারা এ নিয়ে সন্দেহে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked No Wiser Than the Asker",
          "bn": "প্রশ্নকারীর চেয়ে বেশি জানেন না"
        },
        "p": [
          {
            "en": "Ibn Kathir records one more sense of adraka: their knowledge is equal in this, everyone alike. He illustrates it from Sahih Muslim. Muslim records, from ʿUmar ibn al-Khattab (may Allah be pleased with him), that a stranger in very white clothes sat before the Prophet ﷺ, asked about Islam, faith and excellence, then said: \"Inform me about the Hour.\" He said: \"One who is asked knows no more than the one who is inquiring about it.\" The Prophet ﷺ later told ʿUmar that the questioner was Jibril.",
            "bn": "ইবন কাসীর আদরাকার আরও একটি অর্থ আনেন: এ ব্যাপারে সবার জ্ঞান সমান। এর দৃষ্টান্ত তিনি দেন সহীহ মুসলিম থেকে। ইমাম মুসলিম উমর ইবনুল খাত্তাব (রাঃ) থেকে বর্ণনা করেন, ধবধবে সাদা পোশাকের এক অচেনা লোক নবী ﷺ-এর সামনে এসে বসল। সে ইসলাম, ঈমান ও ইহসান সম্পর্কে প্রশ্ন করল, তারপর বলল: \"আমাকে কিয়ামত সম্পর্কে বলুন।\" তিনি বললেন: \"যাকে জিজ্ঞেস করা হচ্ছে, সে প্রশ্নকারীর চেয়ে বেশি জানে না।\" পরে নবী ﷺ উমরকে জানালেন, প্রশ্নকারী ছিলেন জিবরীল।"
          },
          {
            "en": "The report stands in Muslim's Sahih as hadith 8. Ibn Kathir's point is that asker and asked were equal in being unable to reach the Hour's time. The hadith is not about this verse and is not its occasion; he uses it to light up one reading. No source fetched for this verse attaches a sound hadith to it, and none gives a cause of revelation. Al-Baghawi reaches the idea of equality from another side: when they are raised, their knowledge of the Hereafter will be level, though in this world it differed.",
            "bn": "বর্ণনাটি সহীহ মুসলিমে ৮ নম্বর হাদীস হিসেবে আছে। ইবন কাসীর যা বোঝাতে চান: কিয়ামতের সময় জানার ব্যাপারে প্রশ্নকারী আর যাঁকে প্রশ্ন করা হয়েছে, দুজনেই সমান অক্ষম। হাদীসটি এ আয়াত নিয়ে নয়, আয়াত নাজিলের উপলক্ষও নয়। একটি পাঠ বোঝাতে তিনি এটি ব্যবহার করেছেন। এ আয়াতের জন্য যেসব উৎস সংগ্রহ করা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস জোড়ে না, নাজিলের কোনো কারণও বলে না। বাগাভী অন্য দিক থেকে সমতার ধারণায় পৌঁছান: পুনরুত্থানের পর আখিরাত নিয়ে তাদের সবার জ্ঞান সমান হবে, যদিও দুনিয়াতে তা ছিল নানা রকম।"
          }
        ]
      },
      {
        "h": {
          "en": "From Frail Knowing to Blindness",
          "bn": "দুর্বল জানা থেকে অন্ধত্বে"
        },
        "p": [
          {
            "en": "As-Saʿdi reads the three clauses as a descent. Iddaraka, he says, means their knowledge weakened and dwindled: it was not certainty, not a knowledge that had reached the heart, and that is the lowest and frailest rank knowledge can hold. Then the next bal goes further down: rather, they have no knowledge at all, strong or weak, but are in doubt. Doubt removes knowledge, he explains, because knowledge at any of its ranks cannot sit together with doubt.",
            "bn": "সা'দী তিনটি বাক্যকে পড়েন ধাপে ধাপে নেমে যাওয়া হিসেবে। তাঁর মতে ইদ্দারাকা মানে তাদের জ্ঞান দুর্বল হয়ে কমে গেছে। তা দৃঢ় বিশ্বাস ছিল না, অন্তর পর্যন্ত পৌঁছানো জ্ঞানও ছিল না। জ্ঞানের এটাই সবচেয়ে নিচু আর সবচেয়ে নড়বড়ে স্তর। তারপর পরের 'বাল' আরও নিচে নামে: বরং তাদের কাছে সবল বা দুর্বল কোনো জ্ঞানই নেই, আছে কেবল সন্দেহ। সা'দী বুঝিয়ে বলেন, সন্দেহ জ্ঞানকে মুছে দেয়, কারণ জ্ঞান তার কোনো স্তরেই সন্দেহের সঙ্গে একসাথে থাকতে পারে না।"
          },
          {
            "en": "Then the last step: rather, they are blind to it. Their inner sight has gone blind to the Hereafter, as-Saʿdi says, so that its coming held not even a possibility in their hearts; they denied it and thought it remote. Ibn Kathir explains the doubt as doubting that it exists and will happen, and the blindness as deep blindness and ignorance about its whole affair. Al-Qurtubi places the doubt in this world and the blindness in their hearts, and al-Baghawi defines ʿamun as the blind of heart.",
            "bn": "তারপর শেষ ধাপ: বরং এ ব্যাপারে তারা অন্ধ। সা'দী বলেন, আখিরাতের প্রতি তাদের অন্তর্দৃষ্টি অন্ধ হয়ে গেছে। তা যে ঘটতে পারে, এ সম্ভাবনাটুকুও তাদের অন্তরে ছিল না। তারা একে অস্বীকার করেছে, অসম্ভব রকম দূরের ব্যাপার মনে করেছে। ইবন কাসীরের ব্যাখ্যায়, সন্দেহ মানে আখিরাত আছে কি না আর ঘটবে কি না, তা নিয়ে সংশয়। আর অন্ধত্ব মানে তার পুরো ব্যাপারে গভীর অন্ধকার আর অজ্ঞতা। কুরতুবী সন্দেহকে রাখেন দুনিয়াতে, অন্ধত্বকে তাদের অন্তরে। বাগাভীর সংজ্ঞায় আমূন মানে অন্তরের অন্ধ।"
          },
          {
            "en": "Who are they? At-Tabari says: these polytheists who ask you about the Hour, in doubt of its coming, not believing they will be raised after death. Ibn Kathir takes the pronoun as the whole kind, meaning the disbelievers, and compares 18:48, where those set before their Lord in rows are told: rather, you claimed We would never appoint a meeting for you. Al-Baghawi relays ʿAli ibn ʿIsa, who hears bal here as if: had they grasped in this world what they will grasp in the next, they would not have doubted.",
            "bn": "তারা কারা? তাবারী বলেন, এরা সেই মুশরিকরা, যারা আপনাকে কিয়ামত সম্পর্কে জিজ্ঞেস করে। তার আগমন নিয়ে তারা সন্দেহে, মৃত্যুর পর ওঠানো হবে, এ কথা তারা মানে না। ইবন কাসীর সর্বনামটিকে পুরো শ্রেণি অর্থে নেন, অর্থাৎ কাফিররা। তুলনা করেন ১৮:৪৮-এর সঙ্গে, যেখানে সারি বেঁধে রবের সামনে দাঁড় করানো লোকদের বলা হবে: বরং তোমরা ভেবেছিলে, আমি তোমাদের জন্য কোনো নির্ধারিত সাক্ষাৎ রাখিনি। বাগাভী আলী ইবন ঈসার মত আনেন, যিনি এখানে 'বাল'-কে 'যদি' অর্থে নেন: দুনিয়াতে যদি তারা বুঝত যা আখিরাতে বুঝবে, তবে সন্দেহ করত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Letting It Arrive in Time",
          "bn": "সময় থাকতে পৌঁছাতে দিন"
        },
        "p": [
          {
            "en": "A word of care first. The verse describes what the text describes, in people at-Tabari identifies as the polytheists who questioned the Prophet ﷺ about the Hour. It licenses nothing against any living person or community, and gives no one the right to call a neighbour blind of heart. Its use is inward. Doubt and blindness about the Hereafter are not only positions argued aloud; they can sit quietly inside a believer, as a knowledge that never reaches the heart, which is the frailest rank as-Saʿdi names.",
            "bn": "আগে একটা সতর্কতার কথা। আয়াতটি কেবল সেটুকুই বর্ণনা করে, যা তার শব্দে আছে, আর তাবারী তাদের চিহ্নিত করেন সেই মুশরিক হিসেবে, যারা নবী ﷺ-কে কিয়ামত নিয়ে প্রশ্ন করত। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে অন্তরের অন্ধ বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এর কাজ ভেতরের দিকে। আখিরাত নিয়ে সন্দেহ আর অন্ধত্ব কেবল মুখে তর্ক করা মত নয়। মুমিনের ভেতরেও তা চুপচাপ বসে থাকতে পারে, এমন জ্ঞান হয়ে, যা কখনো অন্তরে পৌঁছায় না। সা'দী একেই বলেন জ্ঞানের সবচেয়ে নড়বড়ে স্তর।"
          },
          {
            "en": "Both families of meaning leave a lesson, whichever is right. If the knowledge arrives in the Hereafter too late, the task is to let it arrive now, while it can still change a life. If the knowledge went missing, the task is to go looking for it, in the signs that 27:60 to 27:64 have just set out: rain and gardens, rivers and mountains, the answered cry, guidance in the dark, provision from sky and earth. Each of those verses asks whether there is a god beside Allah.",
            "bn": "কোন অর্থটি ঠিক, তার মীমাংসার অপেক্ষা না করেও দুই ধারা থেকে শিক্ষা নেওয়া যায়। জ্ঞান যদি আখিরাতে দেরিতে আসে, তবে কাজ হলো তাকে এখনই আসতে দেওয়া, যখন সে জীবন বদলাতে পারে। আর জ্ঞান যদি হারিয়ে গিয়ে থাকে, তবে কাজ হলো তাকে খুঁজতে বেরোনো। খোঁজার জায়গা সেই নিদর্শনগুলো, যা ২৭:৬০ থেকে ২৭:৬৪ এইমাত্র সামনে রেখেছে: বৃষ্টি আর বাগান, নদী আর পাহাড়, বিপন্নের ডাকে সাড়া, অন্ধকারে পথ দেখানো, আকাশ ও পৃথিবী থেকে রিযক। ওই প্রতিটি আয়াতে আছে একই প্রশ্ন: আল্লাহর সঙ্গে আর কোনো ইলাহ আছে কি?"
          },
          {
            "en": "And the Hour's time stays hidden, even from the Prophet ﷺ when Jibril asked him about it. So the sound response to this verse is readiness, not calculation. The descent it describes, from frail knowing to doubt to blindness, can be climbed the other way too: from blindness to looking, from looking to certainty, and from certainty to a life that expects to be raised. The deniers will know everything on that Day. The mercy in the verse is that it tells us so while knowing still helps.",
            "bn": "আর কিয়ামতের সময় গোপনই থাকে, এমনকি জিবরীল যখন নবী ﷺ-কে এ নিয়ে প্রশ্ন করেছিলেন, তখন তাঁর কাছেও। তাই এ আয়াতের সঠিক জবাব হিসাব কষা নয়, প্রস্তুত থাকা। আয়াতটি যে নিচে নামার বর্ণনা দেয়, দুর্বল জানা থেকে সন্দেহে, সন্দেহ থেকে অন্ধত্বে, সে সিঁড়ি উল্টো দিকেও বেয়ে ওঠা যায়। অন্ধত্ব থেকে তাকানোয়, তাকানো থেকে স্থির বিশ্বাসে, বিশ্বাস থেকে এমন জীবনে, যে জানে তাকে আবার ওঠানো হবে। অস্বীকারকারীরা সেদিন সবই জানবে। আয়াতের রহমত এখানেই, কথাটা সে আমাদের জানিয়ে দেয় এমন সময়ে, যখন জানা এখনো কাজে আসে।"
          }
        ]
      }
    ]
  },
  "27:67": {
    "sections": [
      {
        "h": {
          "en": "A Question Asked Twice",
          "bn": "প্রশ্নটি করা হলো দুবার"
        },
        "p": [
          {
            "en": "Wa-qala alladhina kafaru: and those who disbelieve say. Al-Qurtubi and al-Baghawi name the speakers as the polytheists of Makkah. What they say is a-idha kunna turaban wa-abauna a-inna la-mukhrajun: when we and our forefathers are dust, will we really be brought out? The Arabic carries two interrogative particles, one at the head and one in the middle, and that doubling is the point. This is not a single question but a question laid over a question, the tone of a man who finds the whole idea beneath a straight answer.",
            "bn": "ওয়া কালাল্লাযীনা কাফারু: আর যারা অবিশ্বাস করে তারা বলে। কুরতুবী ও বাগাভী উভয়েই বক্তাদের চিহ্নিত করেন মক্কার মুশরিক বলে। তারা বলে, আ-ইযা কুন্না তুরাবাঁও ওয়া আবাউনা আ-ইন্না লামুখরাজুন: আমরা আর আমাদের বাপ-দাদারা যখন মাটি হয়ে যাব, তখনো কি সত্যিই আমাদের বের করে তোলা হবে? আরবি বাক্যটিতে প্রশ্নবোধক শব্দ বসেছে দুটি, একটি বাক্যের শুরুতে আর একটি তার মাঝখানে। এই দুবার বসাটাই আসল কথা। এটা একটামাত্র প্রশ্ন নয়, প্রশ্নের উপর চাপানো আরেক প্রশ্ন। যে লোক গোটা ব্যাপারটাকে সোজা জবাবের অযোগ্য মনে করে, এ তারই সুর।"
          },
          {
            "en": "The early reciters differ over how to voice the line. Al-Baghawi and al-Qurtubi record that the readers of Madinah pronounced the first clause flat and only the second as a question, while others made both clauses questions, and a few read the second as a plain statement rather than a question at all. The grammarians argued the matter at length. But al-Qurtubi settles what the dispute does not touch: by whichever reading, the sense underneath is inkar, denial. The vowels move; the refusal does not.",
            "bn": "আদি কারীগণ আয়াতটি কীভাবে পড়বেন তা নিয়ে মতভেদ করেন। বাগাভী ও কুরতুবী লিখেছেন, মদীনার কারীগণ প্রথম অংশটি প্রশ্ন ছাড়াই পড়তেন, কেবল দ্বিতীয়টিকে প্রশ্ন ধরতেন; আবার কেউ কেউ দুটি অংশকেই প্রশ্ন বানাতেন, আর অল্প কয়েকজন দ্বিতীয়টিকে প্রশ্ন নয়, সোজা বিবৃতি হিসেবে পড়তেন। ব্যাকরণবিদেরা এ নিয়ে দীর্ঘ তর্ক করেছেন। কিন্তু কুরতুবী যে কথাটা স্থির করে দেন তা এ তর্কের বাইরে: যেভাবেই পড়া হোক, ভেতরের অর্থ একটাই, ইনকার, মানে অস্বীকার। স্বরধ্বনি বদলায়, কিন্তু প্রত্যাখ্যানটা বদলায় না।"
          },
          {
            "en": "The Qur'an keeps the exact shape of their mockery, both particles and all, rather than smoothing it into a polite question. There is a reason for that. A reply is sharper when it is aimed at the real words a person said and not at a tidier version of them. By preserving the scorn whole, the verse lets the answer, which the surrounding passage has already supplied, come down on precisely the attitude that produced the sneer. We are meant to hear the contempt before we hear it refuted.",
            "bn": "কুরআন তাদের ঠাট্টার হুবহু ছাঁদটা ধরে রাখে, দুটো প্রশ্নবোধকসহ, ভদ্র একটা প্রশ্নে মসৃণ করে দেয় না। এর একটা কারণ আছে। মানুষ ঠিক যে কথাটা বলেছে, তার জবাব সেই কথার গায়ে বসলে বেশি ধারালো হয়, গোছানো কোনো সংস্করণের গায়ে নয়। উপহাসটা আস্ত রেখে দেওয়ায় আয়াতটি সুযোগ দেয়, যেন জবাব ঠিক সেই মনোভাবের উপর এসে পড়ে যা থেকে ঠাট্টাটা জন্মেছিল। আর সেই জবাব আশপাশের আয়াত আগেই দিয়ে রেখেছে। আমাদের আগে অবজ্ঞাটা শুনতে বলা হচ্ছে, তারপর তার খণ্ডন।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Body Is Dust",
          "bn": "দেহ মাটি হয়ে যাওয়ার পর"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic, says the verse reports the deniers of resurrection among the polytheists reckoning it far-fetched that bodies would be remade after they had become bones, crumbled remains and dust. At-Tabari puts their question plainly: will we be brought out of our graves, alive and in our former form, after death, after we have become dust in them and decayed away? The Muyassar keeps the same plain shape. All three read the line as istibʿad, a reckoning that the thing is simply too remote to happen.",
            "bn": "ইবনে কাসীর আরবিতে বলেন, আয়াতটি জানাচ্ছে মুশরিকদের মধ্যকার পুনরুত্থান-অস্বীকারকারীদের কথা, যারা মনে করত দেহ হাড় হয়ে, গুঁড়ো হয়ে, মাটি হয়ে যাওয়ার পর আবার গড়া হওয়া একেবারেই অসম্ভবের কাছাকাছি। তাবারী তাদের প্রশ্নটা সোজা কথায় খুলে বলেন: মরে যাওয়ার পর, কবরের ভেতরে মাটি হয়ে গলে-পচে যাওয়ার পরও কি আমাদের জীবিত অবস্থায়, আগের চেহারায় বের করে তোলা হবে? মুয়াসসারও একই সাদামাটা ছাঁদ ধরে রাখে। তিনজনই আয়াতটিকে পড়েন ইসতিবআদ হিসেবে, অর্থাৎ ব্যাপারটাকে ঘটার পক্ষে বড্ড দূরের মনে করা।"
          },
          {
            "en": "The horror driving the question is physical and concrete. To them a corpse is not merely dead; it is scattered, mixed into the earth, finally indistinguishable from the ground it lies in. Once a body has reached that state, the deniers treat the matter as closed. Notice too the words and our forefathers. They reach back deliberately to generations so long gone that nothing of them remains to point at, piling distance on distance. The further back the example lies, the more absurd the promise of raising is meant to sound.",
            "bn": "প্রশ্নটার পেছনে যে আতঙ্ক কাজ করছে, তা শরীরী আর বাস্তব। তাদের কাছে লাশ কেবল মৃত নয়; তা ছড়িয়ে গেছে, মাটির সঙ্গে মিশে গেছে, শেষে যে মাটিতে শুয়ে আছে তা থেকে আর আলাদা করা যায় না। দেহ একবার এ অবস্থায় পৌঁছলে তারা ব্যাপারটাকে চুকে যাওয়া ধরে নেয়। খেয়াল করুন, তারা বলছে আমাদের বাপ-দাদারাও। তারা ইচ্ছে করেই এত আগের প্রজন্মের দিকে হাত বাড়ায়, যাদের কিছুই আর দেখিয়ে দেওয়ার মতো টিকে নেই; দূরত্বের উপর দূরত্ব চাপায়। উদাহরণ যত পুরোনো, আবার ওঠানোর ওয়াদাটা তত হাস্যকর শোনাবে, এটাই তাদের মতলব।"
          },
          {
            "en": "There is a buried irony in reaching for the forefathers. The deniers summon the long dead to make the raising sound impossible: look how completely they are gone. But the more utterly a thing has returned to dust, the more plainly its remaking would show whose power is at work. What they offer as their strongest case against resurrection is, read the other way, the very place a resurrection would be most visible. Their proof against God is a proof waiting to be read forwards.",
            "bn": "বাপ-দাদাদের টেনে আনার মধ্যে একটা চাপা পরিহাস আছে। ওঠানোকে অসম্ভব শোনাতে তারা বহুকাল আগের মৃতদের ডেকে আনে: দেখো, এরা কেমন পুরোপুরি নিশ্চিহ্ন। কিন্তু কোনো জিনিস যত পুরোপুরি মাটিতে মিশে যায়, তাকে আবার গড়া হলে তত স্পষ্ট হয়ে ওঠে কার কুদরত এখানে কাজ করছে। পুনরুত্থানের বিরুদ্ধে তারা যেটাকে সবচেয়ে জোরালো যুক্তি বলে পেশ করে, উল্টো দিক থেকে পড়লে ঠিক সেখানেই পুনরুত্থান সবচেয়ে বেশি চোখে পড়ত। আল্লাহর বিরুদ্ধে তাদের প্রমাণটা আসলে এমন এক প্রমাণ, যা সোজা করে পড়ার অপেক্ষায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring Power by Our Own",
          "bn": "নিজের মাপে তাঁর শক্তি মাপা"
        },
        "p": [
          {
            "en": "As-Sa'di gives the sentence its diagnosis in a single line. This, he says, is what they reckoned far-fetched and impossible, and they did it by measuring the power of the Perfect in power against their own weak power. That is the whole machinery of the denial laid bare. A human cannot reassemble a body out of scattered dust, so he concludes the thing cannot be done at all. The limit is real, but it is the speaker's own limit, quietly transferred onto God as though it were His.",
            "bn": "সাদী এক লাইনেই এ কথার আসল গলদটা ধরিয়ে দেন। তিনি বলেন, এটাকেই তারা সুদূর আর অসম্ভব মনে করেছে, আর তা করেছে যিনি শক্তিতে পরিপূর্ণ, তাঁর শক্তিকে নিজেদের দুর্বল শক্তি দিয়ে মেপে। এখানেই অস্বীকারের পুরো কলকবজা খোলা চোখে দেখা যায়। মানুষ ছড়ানো মাটি থেকে একটা দেহ জোড়া লাগাতে পারে না, তাই সে ধরে নেয়, এ কাজ কারও পক্ষেই সম্ভব নয়। সীমাটা সত্যি, কিন্তু সেটা বক্তার নিজের সীমা। সে চুপচাপ সেই সীমা আল্লাহর ঘাড়ে চাপিয়ে দেয়, যেন ওটা তাঁরই সীমা।"
          },
          {
            "en": "This is the error worth naming, because it does not stay with resurrection. Whenever I decide something is impossible because I cannot picture how it would be done, I repeat the deniers' move at the grave: I take the edge of my own capacity for the edge of what can be. There is a deeper inconsistency in it too. They already accept one creation, their own existence proves it, yet deny the second, which is by every measure the lighter task. The tadabbur is to catch myself doing exactly this elsewhere.",
            "bn": "এই ভুলটা চিনে রাখা দরকার, কারণ এটা শুধু পুনরুত্থানের প্রশ্নে আটকে থাকে না। কাজটা কীভাবে হবে কল্পনা করতে পারি না বলে যখনই কোনো কিছুকে অসম্ভব বলে বসি, তখন কবর নিয়ে অস্বীকারকারীরা যা করেছিল, আমিও ঠিক তা-ই করি: নিজের সামর্থ্যের সীমাকেই সম্ভবের সীমা ধরে নিই। এর ভেতরে আরও গভীর একটা অসঙ্গতি আছে। একটা সৃষ্টি তো তারা মেনেই নিয়েছে, তাদের নিজেদের অস্তিত্বই তার প্রমাণ; অথচ দ্বিতীয়টা অস্বীকার করছে, যা সব হিসাবেই সহজ কাজ। তাদাব্বুর মানে, অন্য কোনো ক্ষেত্রে নিজেকে ঠিক এই কাজ করতে দেখলেই ধরে ফেলা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Six Verses Back",
          "bn": "ছয় আয়াত আগেই রাখা জবাব"
        },
        "p": [
          {
            "en": "The passage does not leave the sneer hanging; it answered it before the sneer was spoken. Six verses earlier the same surah names God as the Maker who begins creation and then repeats it (27:64), a-man yabdau al-khalqa thumma yuʿiduh. The reply is folded into those two verbs. The Lord who first shaped the body out of nothing is the Lord now asked to restore it, and restoring what you yourself made is not the heavier task. Their question answers itself the moment it is set beside that line.",
            "bn": "এই অংশ ঠাট্টাটাকে জবাবহীন ঝুলিয়ে রাখে না; ঠাট্টা মুখে আসার আগেই জবাব দেওয়া হয়ে গেছে। ছয় আয়াত আগে এই সূরাই আল্লাহর পরিচয় দিয়েছে এভাবে: তিনিই সৃষ্টির সূচনা করেন, তারপর আবার তা সৃষ্টি করেন (২৭:৬৪), আম্মাঁও ইয়াবদাউল খালকা সুম্মা ইউঈদুহ। জবাবটা এই দুই ক্রিয়ার ভেতরেই রাখা। যে রব প্রথমবার শূন্য থেকে দেহ গড়েছিলেন, এখন তাঁর কাছেই সেটা আবার গড়ে দেওয়ার কথা উঠছে। আর নিজের বানানো জিনিস আবার বানানো তো কঠিন কাজটা নয়। ওই আয়াতের পাশে রাখলেই তাদের প্রশ্ন নিজের জবাব নিজেই দিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir, in the abridged commentary, reads this whole stretch under the heading of resurrection and its refutation. The refutation he means is not an argument carried in from outside the subject. It is creation itself, already standing in plain view before the deniers. Every body that was once nothing and now walks and talks is a standing proof that the Maker can make. The dust changes nothing about the Lord who gathered it into a living person the first time; the raw material being doubted is raw material He has handled before.",
            "bn": "ইবনে কাসীর সংক্ষিপ্ত তাফসীরে এই পুরো অংশটা পড়েন পুনরুত্থান ও তার খণ্ডন শিরোনামের নিচে। তিনি যে খণ্ডনের কথা বলছেন, তা বিষয়ের বাইরে থেকে টেনে আনা কোনো যুক্তি নয়। খণ্ডন হলো সৃষ্টি নিজেই, যা অস্বীকারকারীদের চোখের সামনেই দাঁড়িয়ে আছে। যে দেহ একসময় কিছুই ছিল না, আর এখন হাঁটছে, কথা বলছে, সে নিজেই জীবন্ত প্রমাণ যে স্রষ্টা গড়তে পারেন। যিনি প্রথমবার মাটি জড়ো করে জীবন্ত মানুষ বানিয়েছিলেন, মাটি হয়ে যাওয়ায় তাঁর বেলায় কিছুই বদলায় না। যে কাঁচামাল নিয়ে তাদের সন্দেহ, সেই কাঁচামাল তিনি আগেও নাড়াচাড়া করেছেন।"
          },
          {
            "en": "Notice as well the order the surah chose. It did not wait for the deniers to speak and then scramble to argue back. It laid the proof down first, in 27:64, and only afterward let their question be heard at all. So the reader who has been following the passage is already holding the answer when the scorn arrives. The denial is permitted to speak, but it speaks into a room where its own refutation is already standing against the wall, waiting. That arrangement is itself part of the teaching.",
            "bn": "সূরা যে ক্রমটা বেছেছে সেটাও লক্ষ করুন। অস্বীকারকারীরা কথা বলবে, তারপর তাড়াহুড়ো করে জবাব দিতে হবে, এমন নয়। সে আগে প্রমাণটা রেখে দিয়েছে, ২৭:৬৪ আয়াতে, আর তার পরেই কেবল তাদের প্রশ্নটা শোনার সুযোগ দিয়েছে। ফলে যে পাঠক আয়াতের ধারা ধরে এগোচ্ছিলেন, ঠাট্টাটা আসার সময় জবাবটা তাঁর হাতেই রয়েছে। অস্বীকারকে কথা বলতে দেওয়া হয়, কিন্তু সে এমন এক ঘরে কথা বলে যেখানে তার নিজের খণ্ডন আগে থেকেই দেয়ালে হেলান দিয়ে অপেক্ষা করছে। এই সাজানোটাই শিক্ষার একটা অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "First Creation, No Harder",
          "bn": "প্রথম সৃষ্টি কঠিনতর নয়"
        },
        "p": [
          {
            "en": "The point is put most sharply in a sacred hadith. Al-Bukhari records, from Abu Hurayrah (may Allah be pleased with him), that the Prophet ﷺ reported Allah as saying: the son of Adam has denied Me, though he had no right to, and abused Me, though he had no right to. As for his denial, it is his saying that I will not re-create him as I first created him; yet the first creation is no easier for Me than restoring him. The report sits in Bukhari's Sahih, sound by his own collection.",
            "bn": "কথাটা সবচেয়ে ধারালোভাবে এসেছে একটি হাদিসে কুদসীতে। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ জানিয়েছেন, আল্লাহ বলেন: আদম-সন্তান আমাকে মিথ্যাবাদী বলেছে, অথচ সে অধিকার তার ছিল না; আর আমাকে গালি দিয়েছে, অথচ সে অধিকারও তার ছিল না। আমাকে মিথ্যাবাদী বলা হলো তার এই কথা: প্রথমবার যেভাবে আমি তাকে সৃষ্টি করেছি, সেভাবে আবার সৃষ্টি করব না। অথচ তাকে আবার ফিরিয়ে আনার চেয়ে প্রথম সৃষ্টি আমার কাছে মোটেই সহজ ছিল না। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে; তাঁর নিজের সংকলনের মান অনুযায়ীই এটি সহীহ।"
          },
          {
            "en": "The hadith answers 27:67 almost word for word. The deniers' certainty rests on a hidden assumption, that remaking must be harder than making, and the hadith declares that assumption plainly false. For the One whose power has no edge, again costs nothing that first did not already cost; it is called easier only in the way human minds grade effort, never in a way that limits Him. The question the Makkans asked with a sneer meets a flat, unflinching reply in the saying of the Prophet ﷺ.",
            "bn": "হাদিসটি প্রায় শব্দে শব্দে ২৭:৬৭ আয়াতের জবাব দেয়। অস্বীকারকারীদের নিশ্চয়তার নিচে একটা গোপন ধারণা লুকিয়ে আছে: আবার গড়া নিশ্চয়ই প্রথমবার গড়ার চেয়ে কঠিন। হাদিসটি সোজাসুজি বলে দেয়, এই ধারণা সাফ ভুল। যাঁর শক্তির কোনো সীমা নেই, তাঁর কাছে দ্বিতীয়বারে এমন কোনো খরচ নেই, যা প্রথমবারে ছিল না। একে সহজ বলা হয় কেবল মানুষের মন যেভাবে পরিশ্রমের কম-বেশি মাপে, সেই হিসাবে; এমন কোনো অর্থে নয়, যা তাঁকে সীমিত করে। মক্কাবাসী ঠাট্টা করে যে প্রশ্ন ছুড়েছিল, নবী ﷺ-এর বাণীতে তা পায় দ্বিধাহীন, সাফ জবাব।"
          },
          {
            "en": "There is a second denial named in the same hadith, set beside the first: the claim that God has taken a child. The Prophet ﷺ reported both as things said against God without any right. The pairing is worth sitting with. To deny the raising and to assign God a child are, at root, one error wearing two faces, fitting the Creator into categories drawn from creatures, who are born, tire, and cannot gather their dead. The sneer and that other claim grow from the same soil: a God imagined down to our size.",
            "bn": "একই হাদিসে প্রথমটার ঠিক পাশে আরেকটা অস্বীকারের নাম এসেছে: এই দাবি যে আল্লাহ সন্তান নিয়েছেন। নবী ﷺ দুটোকেই আল্লাহর বিরুদ্ধে অনধিকার বলা কথা হিসেবে জানিয়েছেন। জোড়াটা নিয়ে একটু থামা দরকার। পুনরুত্থান অস্বীকার করা আর আল্লাহর জন্য সন্তান সাব্যস্ত করা মূলে একই ভুল, দুই চেহারায়। দুটোই স্রষ্টাকে সৃষ্টির মাপকাঠিতে ফেলা, যে সৃষ্টি জন্মায়, ক্লান্ত হয়, নিজের মৃতদের জড়ো করতে পারে না। এই ঠাট্টা আর ওই অন্য দাবি একই মাটিতে গজায়: আল্লাহকে আমাদের মাপে নামিয়ে কল্পনা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Posture, Not a People",
          "bn": "কোনো জাতি নয়, এক মনোভাব"
        },
        "p": [
          {
            "en": "A word of care here. The verse quotes the Makkan polytheists, and the commentators name them, but it describes only what the text describes and licenses nothing against any living person or community. Its target is not a race, a tribe or a people to point to today. Its target is a stance: the flat refusal to believe what one cannot personally perform or picture. That stance has no address and no bloodline, and a believer can drift into it without ever once saying the words the Makkans said aloud.",
            "bn": "এখানে একটু সাবধানে কথা বলা দরকার। আয়াতটি মক্কার মুশরিকদের কথা উদ্ধৃত করে, তাফসীরকারেরাও তাদের নাম বলেন। কিন্তু আয়াতে যা আছে, এটি কেবল তা-ই বর্ণনা করে; আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। এর নিশানা কোনো বর্ণ, গোত্র বা আজ আঙুল তুলে দেখানোর মতো কোনো জাতি নয়। এর নিশানা একটা মনোভাব: যা নিজে করে দেখাতে বা কল্পনা করতে পারি না, তা সাফ বিশ্বাস করতে অস্বীকার করা। এই মনোভাবের কোনো ঠিকানা নেই, কোনো বংশধারা নেই। মক্কাবাসীরা মুখে যে কথা বলেছিল, তা একবারও না বলে একজন মুমিনও ধীরে ধীরে এর ভেতরে ঢুকে পড়তে পারে।"
          },
          {
            "en": "That is why the verse repays reading inward rather than outward. It is easy to hear those who disbelieve and at once picture somebody else, safely outside the faith. But the mechanism it exposes, shrinking God quietly to the size of my own experience, is a temptation that lives inside belief as much as outside it. Taking the line as a mirror held to my own certainties, not as a verdict on other people, is what keeps it working on the only person I can actually mend.",
            "bn": "এ কারণেই আয়াতটি বাইরে নয়, ভেতরের দিকে তাকিয়ে পড়লে বেশি ফল দেয়। 'যারা অবিশ্বাস করে' শুনেই অন্য কাউকে কল্পনা করা সহজ, এমন কাউকে যে নিরাপদে ঈমানের বাইরে দাঁড়িয়ে। কিন্তু আয়াতটি যে কৌশল ধরিয়ে দেয়, অর্থাৎ চুপচাপ আল্লাহকে নিজের অভিজ্ঞতার মাপে ছোট করে ফেলা, সেই প্রলোভন ঈমানের বাইরে যেমন আছে, ভেতরেও ঠিক তেমনই আছে। লাইনটাকে যদি অন্যদের উপর রায় না ভেবে নিজের নিশ্চিত ধারণাগুলোর সামনে ধরা আয়না হিসেবে নিই, তবেই এটি কাজ করে সেই একজনের উপর, যাকে আমি সত্যিই শুধরাতে পারি।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind to What Comes",
          "bn": "যা আসছে তাতে অন্ধ"
        },
        "p": [
          {
            "en": "The scorn does not appear from nowhere. Just before it, the surah says that none in the heavens and earth knows the unseen except Allah, and that these people do not even perceive when they will be raised (27:65). Then, more pointedly still, it says their knowledge concerning the Hereafter has run out; rather they are in doubt about it; rather they are, concerning it, blind (27:66). Ma'arif al-Qur'an notes that the commentators divide over the key verb, some reading it as knowledge completed too late, others as knowledge simply lost.",
            "bn": "ঠাট্টাটা শূন্য থেকে আসে না। তার ঠিক আগে সূরা বলে, আল্লাহ ছাড়া আসমান ও যমীনের কেউই অদৃশ্যের খবর রাখে না, আর এই লোকেরা টেরও পায় না কখন তাদের ওঠানো হবে (২৭:৬৫)। তারপর আরও সরাসরি: আখিরাত সম্পর্কে তাদের জ্ঞান ফুরিয়ে গেছে; বরং তারা এ নিয়ে সন্দেহে; বরং এ ব্যাপারে তারা অন্ধ (২৭:৬৬)। মাআরিফুল কুরআন জানায়, মূল ক্রিয়াটি নিয়ে তাফসীরকারেরা দুভাগ, কেউ পড়েন অনেক দেরিতে জ্ঞান পূর্ণ হওয়া অর্থে, কেউ পড়েন জ্ঞান একেবারে হারিয়ে যাওয়া অর্থে।"
          },
          {
            "en": "Either way, the speech of 27:67 flows out of that blindness. A man who cannot see the Hereafter at all will naturally find talk of it absurd, and mistake his own blindness for clear sight. His complaint runs further, that this was promised to him and his fathers long ago, but its root is here, in an eye shut rather than an argument weighed. Denial dressed as plain common sense is denial all the same, and the surah has already named the condition behind it.",
            "bn": "যেভাবেই পড়ি, ২৭:৬৭ আয়াতের কথাগুলো এই অন্ধত্ব থেকেই বেরিয়ে আসে। যে লোক আখিরাত একেবারেই দেখতে পায় না, আখিরাতের কথা তার কাছে স্বাভাবিকভাবেই আজগুবি লাগবে, আর সে নিজের অন্ধত্বকেই পরিষ্কার দৃষ্টি ভেবে বসবে। তার অভিযোগ আরও এগোয়: এই ওয়াদা তো তাকে আর তার বাপ-দাদাকে বহু আগেই দেওয়া হয়েছিল। কিন্তু এর গোড়া এখানেই, বন্ধ এক চোখে, মেপে দেখা কোনো যুক্তিতে নয়। সাধারণ বুদ্ধির পোশাক পরলেও অস্বীকার অস্বীকারই। আর এর পেছনের রোগটা কী, সূরা তা আগেই বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Question Home",
          "bn": "প্রশ্নটি ঘরে নিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Strip the sneer away and a real question is left standing, one worth asking seriously without the contempt: will I be brought out? The Qur'an's answer is yes, and it rests that yes on something already visible, the creation I am standing inside of this moment. So the honest form of the question quietly turns around on the one who asks it. The useful question was never can this happen. The useful question, once the answer is in hand, is given that it will, how then should these days be spent?",
            "bn": "ঠাট্টাটা সরিয়ে নিলে একটা সত্যিকারের প্রশ্ন দাঁড়িয়ে থাকে, অবজ্ঞা ছাড়া গুরুত্ব দিয়ে করার মতো প্রশ্ন: আমাকে কি বের করে তোলা হবে? কুরআনের জবাব হ্যাঁ, আর সেই হ্যাঁ সে দাঁড় করায় এমন কিছুর উপর যা এখনই চোখের সামনে, অর্থাৎ যে সৃষ্টির ভেতরে আমি এ মুহূর্তে দাঁড়িয়ে আছি। ফলে প্রশ্নটার সৎ রূপ চুপচাপ ঘুরে যায় প্রশ্নকর্তার দিকেই। আসল প্রশ্ন কখনোই এটা ছিল না যে এটা ঘটতে পারে কিনা। জবাব হাতে এলে আসল প্রশ্ন হয়: যেহেতু ঘটবেই, তাহলে এই দিনগুলো কীভাবে কাটানো উচিত?"
          },
          {
            "en": "The deniers measured God against themselves and shrank Him to fit the measure. The believer is asked to do the reverse: to let the certainty of being raised enlarge how the hours are lived, not cut God down to the span of a human hand. Dust is not an argument against God. For the Maker who once shaped a whole person out of it, dust is only raw material He has worked before, and will work again. The grave, in the end, is a door, and He holds the latch on both its sides.",
            "bn": "অস্বীকারকারীরা আল্লাহকে নিজেদের মাপে মেপেছিল, আর সেই মাপে আঁটাতে তাঁকে ছোট করে ফেলেছিল। মুমিনকে বলা হয় উল্টোটা করতে: আল্লাহকে মানুষের হাতের মাপে ছেঁটে না ফেলে, আবার জীবিত হওয়ার নিশ্চয়তা দিয়ে নিজের জীবনের প্রতিটি ঘণ্টাকে বড় করে তুলতে। মাটি আল্লাহর বিরুদ্ধে কোনো যুক্তি নয়। যিনি একবার এই মাটি থেকেই পূর্ণ একজন মানুষ গড়েছেন, তাঁর কাছে মাটি কেবল এমন কাঁচামাল, যা নিয়ে তিনি আগেও কাজ করেছেন, আবারও করবেন। শেষ পর্যন্ত কবর একটা দরজা, আর সেই দরজার খিল দুই পাশেই তাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "27:69": {
    "sections": [
      {
        "h": {
          "en": "A Road for a Sneer",
          "bn": "ঠাট্টার জবাবে একটা পথ"
        },
        "p": [
          {
            "en": "The two verses before this quote the deniers. They ask whether they and their fathers will really be brought out once they are dust (27:67), and then they wave the whole matter away: we were promised this before, we and our fathers, and it is nothing but the legends of the ancients (27:68). Ibn Kathir, in the abridged English commentary, explains what they meant by legends: things the earlier peoples took from books passed along from hand to hand, with no basis in reality.",
            "bn": "এর আগের দুই আয়াতে অস্বীকারকারীদের কথা উদ্ধৃত হয়েছে। তারা প্রশ্ন তোলে, মাটি হয়ে যাওয়ার পর তাদের আর তাদের বাপদাদাদের কি সত্যিই বের করে আনা হবে (২৭:৬৭)? তারপর পুরো ব্যাপারটাই উড়িয়ে দেয়: এ ওয়াদা তো আমাদের আর আমাদের বাপদাদাদের আগেও দেওয়া হয়েছে, এ আগের লোকদের উপকথা ছাড়া কিছু নয় (২৭:৬৮)। উপকথা বলতে তারা কী বোঝাত, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর তা খুলে বলে। এগুলো নাকি আগের লোকেরা কিতাব থেকে নিয়েছিল, হাতে হাতে চলে এসেছে, বাস্তবে যার কোনো ভিত্তি নেই।"
          },
          {
            "en": "Then comes the reply, in nine Arabic words: qul siru fi al-ardi fa-nzuru kayfa kana ʿaqibatu al-mujrimin, say: travel through the land and see how the end of the criminals was. Ibn Kathir, in the Arabic, calls it Allah answering them about the disbelief they harboured and their denial of the Return. At-Tabari names the addressees as the people who called false the news the Prophet ﷺ had brought them from his Lord.",
            "bn": "তারপর আসে জবাব, আরবিতে মাত্র নয়টি শব্দে: কুল সীরূ ফিল আরদি ফানযুরূ কাইফা কানা আকিবাতুল মুজরিমীন। বলো, দেশে দেশে ভ্রমণ করো, তারপর দেখো অপরাধীদের পরিণাম কেমন হয়েছিল। আরবি তাফসীরে ইবন কাসীর বলেন, তাদের মনে যে কুফর ছিল আর আখিরাতে ফেরাকে তারা যে অস্বীকার করত, এ তারই জবাবে আল্লাহর কথা। তাবারী বলেন, কথাটা তাদের উদ্দেশে, যারা নবী ﷺ-এর আনা রবের খবরগুলোকে মিথ্যা বলেছিল।"
          },
          {
            "en": "What is striking is the kind of answer it is. The deniers spoke of the ancients as a story heard secondhand. The verse does not argue with the story; it sends them out to where the ancients actually lived. Read this way, the reply turns their own word back on them. The former peoples are not a legend at all. Their end left marks in the land, and anyone willing to walk can go and look at them.",
            "bn": "লক্ষ করার মতো ব্যাপার হলো জবাবের ধরনটা। অস্বীকারকারীরা আগের লোকদের কথা বলেছিল লোকমুখে শোনা গল্পের মতো করে। আয়াতটি সেই গল্প নিয়ে তর্কে নামে না। তাদের পাঠিয়ে দেয় সেই জায়গায়, যেখানে আগের লোকেরা সত্যিই বাস করত। এভাবে পড়লে জবাবটা তাদের নিজেদের কথাই তাদের দিকে ফিরিয়ে দেয়। আগের জাতিগুলো মোটেই উপকথা নয়। তাদের পরিণামের চিহ্ন মাটিতে রয়ে গেছে, আর যে হাঁটতে রাজি, সে গিয়ে নিজের চোখে দেখে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Walk First, Then Look",
          "bn": "আগে হাঁটা, তারপর দেখা"
        },
        "p": [
          {
            "en": "The verse gives two commands joined by fa, then: siru, travel, and fa-nzuru, so look. The walking is for the sake of the looking. At-Tabari spells out what there is to see. Look, he says, at the dwellings of those before you who called Allah's messengers liars, and at their homes, how they are now. Did Allah not lay them waste and destroy their people for denying their messengers and throwing back at them their sincere counsel?",
            "bn": "আয়াতে দুটি আদেশ, মাঝখানে ফা, অর্থাৎ তারপর: সীরূ, ভ্রমণ করো, আর ফানযুরূ, তারপর দেখো। হাঁটার উদ্দেশ্য দেখা। কী দেখার আছে, তাবারী তা খুলে বলেন। তোমাদের আগে যারা আল্লাহর রাসূলদের মিথ্যাবাদী বলেছিল, তাদের বসতি আর ঘরবাড়ির দিকে তাকাও, দেখো সেগুলো আজ কেমন। রাসূলদের অস্বীকার করার জন্য, আর তাঁদের আন্তরিক নসিহত তাঁদের মুখের উপর ফিরিয়ে দেওয়ার জন্য আল্লাহ কি সেগুলো উজাড় করে দেননি, বাসিন্দাদের ধ্বংস করে দেননি?"
          },
          {
            "en": "He goes on in a phrase worth hearing slowly: so the dwellings were emptied of them, and the marks and traces they left were effaced. At-Tabari then names what the sight is meant to teach: that was the end their crime came to. The Muyassar gives the same picture more briefly. Look at the dwellings of the criminals who came before you, it says, and see how the end came for those who denied the messengers: Allah destroyed them for their denial.",
            "bn": "এরপর তাবারী এমন একটা কথা বলেন, যা ধীরে শোনার মতো: বসতিগুলো তাদের থেকে খালি হয়ে গেল, তাদের রেখে যাওয়া চিহ্ন আর নিদর্শনগুলো মুছে গেল। তারপর তিনি বলে দেন দৃশ্যটা কী শেখানোর জন্য: এটাই ছিল তাদের অপরাধের পরিণাম। মুয়াসসার একই ছবি আরও সংক্ষেপে দেয়। তোমাদের আগের অপরাধীদের বসতির দিকে তাকাও, দেখো রাসূলদের অস্বীকারকারীদের শেষটা কেমন হয়েছিল। তাদের অস্বীকারের কারণে আল্লাহ তাদের ধ্বংস করে দিয়েছিলেন।"
          },
          {
            "en": "Al-Qurtubi adds two things. He gives the land a map: travel, he has the Prophet ﷺ tell them, through the lands of ash-Sham, the Hijaz and Yemen. And he says what kind of looking is meant: look with your hearts and your insight. The eyes can take in a broken wall in a moment and move on. What the verse asks for is the second look, the one that asks why the wall is broken and what that says about the one looking.",
            "bn": "কুরতুবী দুটি কথা যোগ করেন। প্রথমত তিনি দেশের একটা মানচিত্র দেন। তাঁর ভাষ্যে নবী ﷺ তাদের বলবেন, শাম, হিজায আর ইয়েমেনের দেশগুলোতে ঘুরে দেখো। দ্বিতীয়ত তিনি বলেন কেমন দেখা উদ্দেশ্য: অন্তর আর অন্তর্দৃষ্টি দিয়ে দেখো। ভাঙা দেয়াল চোখে পড়তে এক মুহূর্ত লাগে, তারপর চোখ সরে যায়। আয়াত চায় দ্বিতীয়বার তাকানো। দেয়ালটা কেন ভাঙল, আর যে তাকাচ্ছে তার জন্য এতে কী কথা আছে, সেই প্রশ্ন নিয়ে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Word Criminals Names",
          "bn": "অপরাধী বলতে কারা"
        },
        "p": [
          {
            "en": "Al-mujrimin, the criminals, could sound like a word for thieves and killers. The commentators fetched here read it more narrowly. Ibn Kathir glosses it as those who called the messengers liars, along with what the messengers brought them about the Return and other matters. Al-Qurtubi says the criminals who called their messengers liars. At-Tabari and the Muyassar speak throughout of those who denied the messengers. The crime the verse has in view, on their reading, is the denial itself.",
            "bn": "আল-মুজরিমীন, অপরাধীরা, শব্দটা শুনলে চোর-খুনির কথা মনে আসতে পারে। এখানে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো শব্দটাকে আরও নির্দিষ্ট অর্থে পড়ে। ইবন কাসীর বলেন, এরা তারা, যারা রাসূলদের মিথ্যাবাদী বলেছিল, আর আখিরাতে ফেরা ও অন্যান্য বিষয়ে রাসূলরা যা এনেছিলেন তা-ও মিথ্যা বলেছিল। কুরতুবীর ভাষায়, যে অপরাধীরা নিজেদের রাসূলদের মিথ্যাবাদী বলেছিল। তাবারী আর মুয়াসসার পুরোটা জুড়েই রাসূলদের অস্বীকারকারীদের কথা বলেন। তাঁদের পাঠে আয়াত যে অপরাধের কথা বলছে, তা হলো এই অস্বীকারটাই।"
          },
          {
            "en": "That reading fits the passage exactly. The people being answered have just denied the raising of the dead, and Ibn Kathir names the Return among the things the earlier deniers rejected. So the verse is not pointing them to strangers whose sins were of some other kind. It points them to people who did what they themselves are doing, heard a messenger speak of what lies ahead, and called it false.",
            "bn": "এ পাঠ আয়াতের প্রসঙ্গের সঙ্গে পুরোপুরি মেলে। যাদের জবাব দেওয়া হচ্ছে, তারা এইমাত্র মৃতদের পুনরুত্থান অস্বীকার করেছে। আর আগের অস্বীকারকারীরা যা যা প্রত্যাখ্যান করেছিল, ইবন কাসীর তার মধ্যে আখিরাতে ফেরার কথাও উল্লেখ করেন। তাই আয়াত তাদের এমন অচেনা লোকদের দিকে ইঙ্গিত করছে না, যাদের গুনাহ ছিল অন্য রকম। ইঙ্গিত করছে তাদেরই মতো লোকদের দিকে, যারা রাসূলের মুখে সামনের দিনের কথা শুনে তা মিথ্যা বলেছিল।"
          },
          {
            "en": "As-Sa'di draws the circle wider. You will not find a criminal, he writes, who persisted in his crime but that his end was the worst of ends, and Allah brought upon him the evil and punishment that befitted his state. He does not limit the word to deniers of messengers; he speaks of any criminal who keeps on. The two readings sit side by side. The others name the crime this passage has in view; as-Sa'di states the pattern under which every persisting crime falls.",
            "bn": "সা'দী বৃত্তটা আরও বড় করে আঁকেন। তিনি লেখেন, এমন কোনো অপরাধী তোমরা পাবে না, যে অপরাধে লেগে থেকেছে অথচ তার শেষটা সবচেয়ে মন্দ হয়নি। আল্লাহ তার উপর এমন অনিষ্ট আর শাস্তি নামিয়েছেন, যা তার অবস্থার উপযুক্ত। তিনি শব্দটাকে শুধু রাসূলদের অস্বীকারকারীদের মধ্যে সীমাবদ্ধ রাখেন না। যে-ই অপরাধে লেগে থাকে, তার কথাই বলেন। দুই পাঠ পাশাপাশি থাকে। অন্যরা বলেন এ প্রসঙ্গে কোন অপরাধের কথা হচ্ছে। সা'দী বলেন সেই নিয়মের কথা, যার আওতায় লেগে থাকা প্রতিটি অপরাধ পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins as Witness for the Return",
          "bn": "ধ্বংসাবশেষ যখন আখিরাতের সাক্ষী"
        },
        "p": [
          {
            "en": "A question arises at once. The deniers doubted the raising of the dead; how does a ruined town answer that? Ibn Kathir gives the reasoning. See, he says, how Allah's vengeance, punishment and exemplary penalty came down on them, and how Allah rescued from among them His noble messengers and the believers who followed them. That, he concludes, pointed to the truthfulness and soundness of what the messengers had brought. The argument does not go straight to the grave. It goes through the messenger.",
            "bn": "সঙ্গে সঙ্গে একটা প্রশ্ন জাগে। অস্বীকারকারীরা সন্দেহ করেছিল মৃতদের জীবিত হওয়া নিয়ে। ধ্বংস হয়ে যাওয়া এক জনপদ সে প্রশ্নের জবাব দেয় কীভাবে? ইবন কাসীর যুক্তিটা দেখিয়ে দেন। দেখো, আল্লাহর প্রতিশোধ, আযাব আর দৃষ্টান্তমূলক শাস্তি কীভাবে তাদের উপর নেমেছিল, আর তাদের মাঝ থেকে আল্লাহ কীভাবে তাঁর সম্মানিত রাসূলদের ও তাঁদের অনুসারী মুমিনদের রক্ষা করেছিলেন। তাঁর সিদ্ধান্ত: এটাই রাসূলদের আনা বার্তার সত্যতা ও যথার্থতার দিকে ইঙ্গিত করল। যুক্তিটা সোজা কবরের দিকে যায় না। যায় রাসূলের ভেতর দিয়ে।"
          },
          {
            "en": "As-Sa'di frames the verse the same way: here, he says, Allah alerted them to the truth of what the messengers had told. Set out step by step, the reasoning runs like this. The earlier deniers rejected a message that, in Ibn Kathir's words, included the Return. At-Tabari and the Muyassar say they were destroyed for that denial, and what came of it can still be seen along the road. When a messenger is proven right in what can be checked, his word about what cannot yet be seen deserves to be believed.",
            "bn": "সা'দীও আয়াতটাকে এভাবেই দেখেন। তাঁর ভাষায়, এখানে আল্লাহ তাদের সতর্ক করে দিলেন রাসূলদের দেওয়া খবরের সত্যতার ব্যাপারে। ধাপে ধাপে সাজালে যুক্তিটা দাঁড়ায় এমন। ইবন কাসীরের কথা অনুযায়ী, আগের অস্বীকারকারীরা যে বার্তা প্রত্যাখ্যান করেছিল, তার মধ্যে আখিরাতে ফেরার কথাও ছিল। তাবারী আর মুয়াসসার বলেন, এই অস্বীকারের কারণেই তারা ধ্বংস হয়েছিল। তার ফল আজও পথের ধারে দেখা যায়। যা যাচাই করা যায়, তাতে রাসূল যখন সত্য প্রমাণিত, তখন যা এখনো চোখে দেখা যায় না, সে ব্যাপারে তাঁর কথাও বিশ্বাসের দাবি রাখে।"
          },
          {
            "en": "The rescue matters to the argument as much as the ruin. A disaster alone could be called chance, the kind of thing that happens to towns. Ibn Kathir's sentence pairs the destruction with a deliverance: the messengers and those who believed with them were brought out of it. An end that falls on one side and spares the other, along the very line the messenger drew, is not blind. It shows that someone is keeping account, and a Lord who keeps account in this world has told us He will keep it in the next.",
            "bn": "যুক্তির জন্য ধ্বংসের মতোই জরুরি রক্ষা পাওয়ার ঘটনাটা। শুধু বিপর্যয় হলে তাকে কপালের ফের বলা যেত, জনপদে এমন তো ঘটেই। কিন্তু ইবন কাসীরের বাক্যে ধ্বংসের পাশে আছে মুক্তি: রাসূলরা আর তাঁদের সঙ্গে যারা ঈমান এনেছিল, তাদের সেখান থেকে বের করে আনা হয়েছিল। রাসূল যে রেখা টেনেছিলেন, ঠিক সেই রেখা ধরে যে পরিণাম এক পক্ষের উপর নামে আর অন্য পক্ষকে রেহাই দেয়, তা অন্ধ নয়। তা দেখায়, কেউ একজন হিসাব রাখছেন। আর যে রব এই দুনিয়াতে হিসাব রাখেন, তিনিই জানিয়েছেন আখিরাতেও হিসাব নেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Way of Your Lord",
          "bn": "তোমাদের রবের রীতি"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the ruins in the past. After saying that the emptied dwellings were the end of their crime, he adds: and that is the sunna of your Lord in everyone who walks their path in calling the messengers of their Lord liars. Sunna here means a settled way of dealing, a pattern that holds. What happened to those towns, on this reading, was not a one-off event. It was a rule shown at work, and a rule shown once can be expected again.",
            "bn": "তাবারী ধ্বংসাবশেষগুলোকে অতীতে ফেলে রাখেন না। খালি পড়ে থাকা বসতিগুলো তাদের অপরাধের পরিণাম, এ কথা বলার পর তিনি যোগ করেন: যারাই নিজেদের রবের রাসূলদের মিথ্যাবাদী বলার পথে চলে, তাদের সবার বেলায় এটাই তোমাদের রবের সুন্নাহ। সুন্নাহ মানে এখানে আচরণের এক স্থির রীতি, এমন নিয়ম যা বদলায় না। এই পাঠে সেই জনপদগুলোর সঙ্গে যা ঘটেছে, তা একবারের কোনো ঘটনা ছিল না। ছিল একটা নিয়মের কাজ করার দৃশ্য। আর যে নিয়ম একবার কাজ করতে দেখা গেছে, তা আবারও কাজ করবে বলে ধরে নেওয়া যায়।"
          },
          {
            "en": "Then he turns the rule toward the listeners: and Allah will do that to you, if you do not hasten to turn back from your disbelief and your denial of your Lord's messenger. The Muyassar ends on the same note: Allah will do to you the like of what He did to them, if you do not believe. This is why the verse sends them travelling. A history read as someone else's story stays at a distance. Read as the working of a rule, it arrives at the reader's own door.",
            "bn": "তারপর তিনি নিয়মটা শ্রোতাদের দিকে ঘুরিয়ে দেন: তোমরা যদি কুফর আর রবের রাসূলকে অস্বীকার করা থেকে দ্রুত ফিরে না আসো, তবে আল্লাহ তোমাদের সঙ্গেও তাই করবেন। মুয়াসসারও একই কথায় শেষ করে: তোমরা ঈমান না আনলে আল্লাহ তোমাদের সঙ্গেও তাদের মতোই করবেন। এ কারণেই আয়াত তাদের ভ্রমণে পাঠায়। ইতিহাসকে অন্যের গল্প হিসেবে পড়লে তা দূরেই থেকে যায়। একটা নিয়মের কাজ হিসেবে পড়লে তা পাঠকের নিজের দরজায় এসে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat That Carries an If",
          "bn": "শর্তসহ সতর্কবাণী"
        },
        "p": [
          {
            "en": "Look at how these commentators phrase the threat: a condition appears every time. At-Tabari says it will happen if you do not hasten to turn back, using the word inaba, a turning back in repentance. The Muyassar says if you do not believe. As-Sa'di speaks of the criminal who persisted in his crime. None of them describes a sentence already passed on the people being addressed. Each describes an end that waits at the close of a road, for the one who keeps walking it.",
            "bn": "এই তাফসীরকারেরা হুমকিটা কোন ভাষায় বলেছেন, খেয়াল করে দেখলে প্রতিবারই একটা শর্ত চোখে পড়ে। তাবারী বলেন, তোমরা যদি দ্রুত ফিরে না আসো। এখানে তিনি ইনাবা শব্দ ব্যবহার করেন, যার মানে তওবা করে ফিরে আসা। মুয়াসসার বলে, যদি ঈমান না আনো। সা'দী বলেন সেই অপরাধীর কথা, যে অপরাধে লেগে থেকেছে। যাদের সম্বোধন করা হচ্ছে, তাদের উপর আগেই রায় হয়ে গেছে, এমন কথা কেউ বলেন না। প্রত্যেকে এমন এক পরিণামের কথা বলেন, যা পথের শেষ মাথায় অপেক্ষা করছে, যে সেই পথে হাঁটতেই থাকে তার জন্য।"
          },
          {
            "en": "That changes how the verse should feel. A warning that carries a condition is also an offer. The surah says as much a few verses later: your Lord is the possessor of bounty toward people, but most of them are not grateful (27:73). The ruins are severe, but they are shown to the living, and to be shown is to be given time.",
            "bn": "এতে আয়াতটা পড়ার অনুভূতি বদলে যায়। শর্তযুক্ত সতর্কবাণী একই সঙ্গে একটা সুযোগও। কয়েক আয়াত পরে সূরা নিজেই বলে: তোমার রব মানুষের প্রতি অনুগ্রহশীল, কিন্তু তাদের বেশিরভাগই কৃতজ্ঞতা প্রকাশ করে না (২৭:৭৩)। ধ্বংসাবশেষের দৃশ্য কঠিন, কিন্তু তা দেখানো হয় জীবিতদের। আর দেখানো মানেই সময় দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Say It, Then Do Not Grieve",
          "bn": "বলে দাও, তারপর দুঃখ কোরো না"
        },
        "p": [
          {
            "en": "The next verse turns from the deniers to the Prophet ﷺ, who must answer them: and do not grieve over them, nor be distressed by what they plot (27:70). Ibn Kathir, in the abridged commentary, reads it as comfort for the Prophet ﷺ: do not feel sorry for them or destroy yourself with regret over them. Nor be straitened because they plot against you and reject what you have brought, for Allah will help and support you and make your religion prevail over those who stubbornly oppose you.",
            "bn": "পরের আয়াত অস্বীকারকারীদের থেকে সরে আসে তাঁর দিকে, যাঁকে তাদের জবাব দিতে হবে: তাদের জন্য দুঃখ কোরো না, আর তাদের চক্রান্তে মন ছোট কোরো না (২৭:৭০)। সংক্ষিপ্ত তাফসীরে ইবন কাসীর একে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে পড়েন। তাদের জন্য আফসোস কোরো না, দুঃখে নিজেকে শেষ করে দিও না। তারা তোমার বিরুদ্ধে চক্রান্ত করে আর তোমার আনা বার্তা ফিরিয়ে দেয় বলে মন সংকুচিত কোরো না। আল্লাহ তোমাকে সাহায্য করবেন, পাশে থাকবেন, আর যারা জেদ করে বিরোধিতা করে, তাদের উপর তোমার দ্বীনকে বিজয়ী করবেন।"
          },
          {
            "en": "The two verses belong together. In 27:69 the Prophet ﷺ is given words to say; in 27:70 he is released from carrying their outcome. His task is to point to the road and say look. Whether they walk it, and what they see when they do, is not his burden to bear in grief. Among the commentaries fetched for this verse, none attaches a hadith to it, so the passage is left to speak in its own words and in theirs.",
            "bn": "দুটি আয়াত একসঙ্গে পড়ার মতো। ২৭:৬৯ আয়াতে নবী ﷺ-কে বলার কথা দেওয়া হয়েছে। ২৭:৭০ আয়াতে তার ফলাফলের বোঝা থেকে তাঁকে মুক্তি দেওয়া হয়েছে। তাঁর কাজ পথটা দেখিয়ে দিয়ে বলা, তাকিয়ে দেখো। তারা সে পথে হাঁটবে কি না, আর হাঁটলে কী দেখবে, সে দুঃখের ভার তাঁর বইবার নয়। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই আয়াতটি নিজের ভাষায় আর তাফসীরকারদের ভাষায়ই কথা বলুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Road, Not a Verdict",
          "bn": "পথ দেখানো, রায় দেওয়া নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: earlier peoples who, in the commentators' words, called their messengers liars and were destroyed for it. It licenses nothing against any living person or community. It gives no one the right to call a present-day people criminals, to name a site or a town and declare it a place of punishment, or to point at a flood or a ruin in someone else's land and announce what it means. Beyond al-Qurtubi's list of regions, the commentators fetched here do not name which peoples are meant.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার ভাষা বর্ণনা করে: তাফসীরকারদের কথায়, আগের সেই জাতিগুলো, যারা নিজেদের রাসূলদের মিথ্যাবাদী বলেছিল আর সে কারণে ধ্বংস হয়েছিল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে অপরাধী বলার অধিকার কাউকে দেয় না। কোনো জায়গা বা শহরের নাম ধরে সেটাকে আযাবের স্থান ঘোষণা করার, কিংবা অন্যের দেশে বন্যা বা ধ্বংসাবশেষ দেখে তার মানে বলে দেওয়ার অধিকারও দেয় না। কুরতুবীর দেওয়া অঞ্চলের নামের বাইরে এখানে দেখা তাফসীরগুলো নির্দিষ্ট করে বলে না, কোন কোন জাতির কথা হচ্ছে।"
          },
          {
            "en": "Notice who is sent to look, and why. The command is given to those denying the Return, and its aim, in at-Tabari's reading, is that they hasten to turn back. The verse is a summons to self-examination, not a tool for passing sentence. Al-Qurtubi's gloss makes the same point from the other side: the looking is done with the heart and with insight. Whoever stands among old walls and comes away only with a judgement about other people has used the eyes and skipped the heart.",
            "bn": "খেয়াল করুন, তাকিয়ে দেখতে কাকে পাঠানো হচ্ছে, আর কেন। আদেশটা দেওয়া হয়েছে আখিরাতে ফেরা অস্বীকারকারীদের, আর তাবারীর পাঠে এর লক্ষ্য হলো তারা যেন দ্রুত ফিরে আসে। আয়াত নিজেকে যাচাই করার ডাক, অন্যের উপর রায় দেওয়ার হাতিয়ার নয়। কুরতুবীর ব্যাখ্যা উল্টো দিক থেকে একই কথা বলে: দেখতে হবে অন্তর দিয়ে, অন্তর্দৃষ্টি দিয়ে। কেউ যদি পুরনো দেয়ালের মাঝে দাঁড়িয়ে শুধু অন্য মানুষদের নিয়ে একটা রায় নিয়ে ফেরে, তবে সে চোখ ব্যবহার করেছে, অন্তরটা বাদ দিয়ে গেছে।"
          },
          {
            "en": "So the verse comes home as a habit of travel. Every road passes things that once stood and no longer do. The verse asks that I stop long enough to read them, and then ask the harder question: is there a warning I have heard so often that it now sounds to me like the legends of the ancients? If those who laughed at the warning met its end, the rest of what the messengers said is not a tale either. The road is still open, and so is the way back.",
            "bn": "তাই আয়াতটা ঘরে ফেরে ভ্রমণের এক অভ্যাস হয়ে। প্রতিটি পথের ধারেই এমন কিছু পড়ে, যা একসময় দাঁড়িয়ে ছিল, এখন আর নেই। আয়াত চায় আমি থেমে সেগুলো পড়ি, তারপর কঠিন প্রশ্নটা করি। এমন কোনো সতর্কবাণী কি আছে, যা এত বার শুনেছি যে এখন আমার কানে তা আগের লোকদের উপকথার মতো শোনায়? সতর্কবাণী নিয়ে যারা হেসেছিল, তারা যদি তার পরিণাম দেখে থাকে, তবে রাসূলদের বাকি কথাগুলোও গল্প নয়। পথ এখনো খোলা, ফেরার পথও খোলা।"
          }
        ]
      }
    ]
  },
  "27:71": {
    "sections": [
      {
        "h": {
          "en": "Seven Words of Mockery",
          "bn": "সাত শব্দের বিদ্রূপ"
        },
        "p": [
          {
            "en": "Wa-yaquluna mata hadha al-wa'du in kuntum sadiqin: and they say, when is this promise, if you are truthful? In Arabic the verse is seven words long, and almost all of it is the deniers' own speech. It closes a short run in which the surah reports what those who disbelieve say. In 27:67 and 27:68 they ask whether they and their fathers, once turned to dust, will really be brought out, and they dismiss the whole promise as legends of the ancients.",
            "bn": "ওয়া ইয়াকূলূনা মাতা হাযাল ওয়া'দু ইন কুনতুম সাদিকীন: আর তারা বলে, তোমরা সত্যবাদী হলে বলো, এ ওয়াদা কবে পূরণ হবে? আরবিতে আয়াতটি মাত্র সাতটি শব্দের, আর তার প্রায় পুরোটাই অস্বীকারকারীদের নিজেদের মুখের কথা। কাফিররা কী বলে, সূরাটি কয়েক আয়াত ধরে তা তুলে ধরছে, আর এ আয়াতে এসে সে ধারা শেষ হয়। ২৭:৬৭ ও ২৭:৬৮ আয়াতে তারা প্রশ্ন তোলে, তারা আর তাদের বাপদাদা মাটি হয়ে যাওয়ার পর সত্যিই কি আবার বের করে আনা হবে? তারপর গোটা ওয়াদাকেই তারা উড়িয়ে দেয় পূর্বপুরুষদের উপকথা বলে।"
          },
          {
            "en": "Between that objection and this taunt stand two verses addressed to the Prophet ﷺ. In 27:69 he is told to send them walking through the land to see how the criminals ended; in 27:70 he is told not to grieve over them, nor be distressed by their plotting. Then the deniers speak again, and this time they do not argue. They ask for a date. The verb yaquluna is imperfect, the form that pictures a saying still going on, and the line reads less like a doubt honestly raised than like a challenge thrown back.",
            "bn": "সেই আপত্তি আর এই খোঁচার মাঝখানে আছে নবী ﷺ-কে সম্বোধন করা দুটি আয়াত। ২৭:৬৯ আয়াতে তাঁকে বলা হয়, ওদের বলুন জমিনে ঘুরে দেখে আসতে, অপরাধীদের পরিণাম কেমন হয়েছিল। ২৭:৭০ আয়াতে বলা হয়, ওদের জন্য দুঃখ করবেন না, ওদের চক্রান্তে মন ছোট করবেন না। এরপর অস্বীকারকারীরা আবার মুখ খোলে। এবার তারা যুক্তি দেয় না, সোজা তারিখ চায়। ইয়াকূলূনা ক্রিয়াটি এসেছে এমন রূপে, যা বলাটাকে চলমান হিসেবে দেখায়, যেন তারা বলেই চলেছে। তাই প্রশ্নটা আন্তরিক সংশয়ের চেয়ে বেশি শোনায় ছুড়ে দেওয়া চ্যালেঞ্জের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Promise They Meant",
          "bn": "কোন ওয়াদার কথা তারা বলছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic commentary, opens with the subject. Allah is informing about the idolaters, in their question about the Day of Resurrection and their deeming it far-fetched that it would ever happen. For him the promise is the Hour itself, and the question is the voice of people who think it will never come. He then moves straight on: Allah said, answering them, and the next verse follows. Read this way, the verse continues the argument of 27:67, where the same people found it unthinkable that dust could be raised.",
            "bn": "আরবি তাফসীরে ইবন কাসীর শুরুতেই বিষয়টা ধরিয়ে দেন। আল্লাহ এখানে মুশরিকদের কথা জানাচ্ছেন, কিয়ামত দিবস নিয়ে তাদের প্রশ্ন আর সেদিন যে আদৌ আসবে, এ কথাকে তাদের অসম্ভব মনে করার কথা। তাঁর কাছে ওয়াদা মানে কিয়ামত নিজেই। আর প্রশ্নটা সেই লোকদের গলা, যারা ভাবে সেদিন কখনো আসবে না। এরপর তিনি সরাসরি এগিয়ে যান: আল্লাহ তাদের জবাবে বললেন, আর পরের আয়াতটি উদ্ধৃত করেন। এভাবে পড়লে আয়াতটি ২৭:৬৭-এর যুক্তিরই ধারাবাহিকতা, যেখানে এই লোকেরাই মাটি থেকে আবার ওঠানোকে অভাবনীয় মনে করেছিল।"
          },
          {
            "en": "At-Tabari places the weight on punishment. His paraphrase runs: the idolaters of your people, O Muhammad, who call you a liar in what you brought them from your Lord, say: when will this promise be, the punishment you promise us, which you say will descend upon us, if you are truthful in what you promise us? Al-Qurtubi's gloss is shorter and runs the same way: at what time will the punishment come to us for our denial, if you are truthful. The Muyassar also names the punishment as what was promised.",
            "bn": "তাবারী জোর দেন শাস্তির উপর। তাঁর ব্যাখ্যা এরকম: হে মুহাম্মাদ, আপনার কওমের যে মুশরিকরা আপনার রবের কাছ থেকে আনা বাণীতে আপনাকে মিথ্যাবাদী বলে, তারা বলে, যে শাস্তির ওয়াদা তোমরা আমাদের দাও, তুমি বলো যা আমাদের উপর নেমে আসবে, সেটা কবে আসবে, যদি তোমাদের ওয়াদায় তোমরা সত্যবাদী হও? কুরতুবীর ব্যাখ্যা আরও সংক্ষিপ্ত, তবে একই দিকে যায়: আমাদের অস্বীকারের কারণে শাস্তি আমাদের উপর কোন সময় আসবে, যদি তোমরা সত্যবাদী হও? মুয়াসসারও ওয়াদার বিষয় হিসেবে শাস্তির কথাই বলে।"
          },
          {
            "en": "As-Sa'di holds both threads at once. Those who say it, he writes, are the ones who deny the Return and the truth the Messenger brought, and they say it while hastening the punishment. So the commentators name the promise differently: Ibn Kathir the Day of Resurrection; at-Tabari, al-Qurtubi and the Muyassar the punishment; as-Sa'di the Return they deny together with the punishment they hurry. The verse itself says only this promise. Al-Baghawi, on this verse, quotes the words and adds no comment of his own.",
            "bn": "সা'দী দুটো সুতাই একসঙ্গে ধরে রাখেন। তাঁর ভাষায়, কথাটা বলে তারা, যারা পুনরুত্থান অস্বীকার করে আর রাসূল যে সত্য এনেছেন তাও অস্বীকার করে। আর বলে শাস্তি তাড়াতাড়ি চেয়ে। তাহলে তাফসীরকারেরা ওয়াদার নাম দিচ্ছেন ভিন্ন ভিন্নভাবে। ইবন কাসীরের কাছে তা কিয়ামত দিবস। তাবারী, কুরতুবী আর মুয়াসসারের কাছে শাস্তি। সা'দীর কাছে অস্বীকার করা পুনরুত্থান আর তাড়াহুড়া করে চাওয়া শাস্তি, দুটোই। আয়াত নিজে শুধু বলে, এই ওয়াদা। বাগাভী এ আয়াতে শুধু শব্দগুলো উদ্ধৃত করেন, নিজের কোনো মন্তব্য যোগ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to a Whole Company",
          "bn": "গোটা দলকে লক্ষ্য করে"
        },
        "p": [
          {
            "en": "One small word widens the target. In kuntum, if you are truthful, the you is plural. The deniers are not addressing the Prophet ﷺ alone. The Muyassar spells it out: the punishment that you promise us, you and your followers. At-Tabari's paraphrase keeps the plural too, if you are truthful in what you promise us, with the verb in the plural. The believers in Makkah were being made to answer for the promise alongside the one who had brought it to them.",
            "bn": "ছোট্ট একটা শব্দ লক্ষ্যটাকে বড় করে দেয়। ইন কুনতুম, তোমরা যদি সত্যবাদী হও, এখানে 'তোমরা' বহুবচন। অস্বীকারকারীরা শুধু নবী ﷺ-কে বলছে না। মুয়াসসার কথাটা খুলে বলে: যে শাস্তির ওয়াদা তুমি আর তোমার অনুসারীরা আমাদের দাও। তাবারীর ব্যাখ্যাতেও বহুবচন রয়ে গেছে: তোমাদের ওয়াদায় তোমরা যদি সত্যবাদী হও। অর্থাৎ মক্কার মুমিনদেরও ওয়াদার জবাবদিহি করতে হচ্ছিল, যিনি ওয়াদাটা এনেছিলেন তাঁর পাশাপাশি।"
          },
          {
            "en": "That carries a quiet weight. Those who had accepted the message carried the same warning to their families and neighbours, and so they shared the same ridicule. The taunt treats the whole community as people who have staked their word on something that keeps failing to appear. In 27:68 the deniers had already said that they and their fathers were promised this before, so the warning was old to them by the time the first believers repeated it. Anyone who speaks of the Hereafter to someone who denies it meets this same tone.",
            "bn": "এর ভার নিঃশব্দ, তবে ভারী। যাঁরা বাণীটা গ্রহণ করেছিলেন, তাঁরাও একই সতর্কবাণী নিজের পরিবার আর প্রতিবেশীর কাছে পৌঁছে দিতেন, তাই একই ঠাট্টা তাঁদেরও শুনতে হত। খোঁচাটা গোটা দলকে এমনভাবে দেখে, যেন তারা এমন এক জিনিসের উপর কথা দিয়ে বসে আছে, যা কিছুতেই দেখা দিচ্ছে না। ২৭:৬৮ আয়াতে অস্বীকারকারীরা আগেই বলেছিল, এ ওয়াদা তাদের আর তাদের বাপদাদাকেও আগে দেওয়া হয়েছিল। তাই প্রথম মুমিনরা যখন কথাটা বলতেন, তাদের কানে তা পুরোনো ঠেকত। আখিরাত অস্বীকার করে এমন কাউকে আখিরাতের কথা বললে আজও এই সুরই শোনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Haste Dressed as a Question",
          "bn": "প্রশ্নের মোড়কে তাড়াহুড়া"
        },
        "p": [
          {
            "en": "As-Sa'di names what lies inside the question. This, he says, comes from the foolishness of their opinion and their ignorance. Its occurrence and its time Allah has deferred to its appointed term and fixed by a measure. Then comes the sentence that turns the taunt around: its not being hurried on proves nothing of what they are after. A promise does not become false because it has not arrived on the timetable the doubter demanded. The delay belongs to the One who set the term.",
            "bn": "প্রশ্নের ভেতরে কী লুকিয়ে আছে, সা'দী তার নাম দেন। তিনি বলেন, এ তাদের মতের নির্বুদ্ধিতা আর অজ্ঞতা থেকে আসে। কারণ তা ঘটবে কবে, আল্লাহ তা নির্দিষ্ট মেয়াদ পর্যন্ত পিছিয়ে রেখেছেন, আর একটা পরিমাপে বেঁধে দিয়েছেন। এরপর যে বাক্যটা খোঁচাটাকে উল্টে দেয়: তা তাড়াতাড়ি আনা হচ্ছে না, এতে তারা যা চায় তার কিছুই প্রমাণ হয় না। সন্দেহকারী যে সময়সূচি দাবি করেছে, সে অনুযায়ী আসেনি বলে কোনো ওয়াদা মিথ্যা হয়ে যায় না। দেরিটা তাঁর হাতে, যিনি মেয়াদ ঠিক করেছেন।"
          },
          {
            "en": "Ibn Kathir, on the answer that follows, links this exchange to two others. In 17:51 the deniers nod their heads and say, when is that? and the reply is, perhaps it will be soon. In 29:54 they urge the Prophet ﷺ to hasten the punishment, and the verse answers that Hell will surely encompass the disbelievers. The demand for a date and the demand for the punishment turn out to be one demand in two forms, and in each place the Qur'an withholds the date and affirms the thing itself.",
            "bn": "পরের আয়াতের জবাব প্রসঙ্গে ইবন কাসীর এ কথোপকথনকে আরও দুটির সঙ্গে জুড়ে দেন। ১৭:৫১ আয়াতে অস্বীকারকারীরা মাথা নেড়ে বলে, সেটা কবে? জবাব আসে, হতে পারে তা শীঘ্রই। ২৯:৫৪ আয়াতে তারা নবী ﷺ-কে শাস্তি তাড়াতাড়ি আনতে বলে, আর আয়াত জবাব দেয়, জাহান্নাম কাফিরদের ঘিরে ফেলবেই। দেখা যায়, তারিখ চাওয়া আর শাস্তি চাওয়া আসলে একই দাবি, দুই চেহারায়। আর প্রতিটি জায়গায় কুরআন তারিখটা দেয় না, কিন্তু ঘটনাটা যে ঘটবে তা দৃঢ়ভাবে বলে।"
          },
          {
            "en": "There is a logic here worth noticing. The clause if you are truthful makes the messenger's honesty hang on a calendar. But the surah had already set the terms in 27:65: none in the heavens and the earth knows the unseen except Allah, and they do not perceive when they will be resurrected. A messenger who names no day is not failing a test; he is keeping to what he was given. The demand for a date was, at bottom, a demand that he claim a knowledge which no creature has.",
            "bn": "এখানে একটা যুক্তি খেয়াল করার মতো। 'তোমরা যদি সত্যবাদী হও' কথাটা রাসূলের সততাকে ঝুলিয়ে দেয় একটা তারিখের উপর। অথচ সূরাটি ২৭:৬৫ আয়াতেই শর্ত ঠিক করে দিয়েছে: আকাশ ও পৃথিবীতে আল্লাহ ছাড়া কেউ গায়েব জানে না, আর তারা টেরও পায় না কবে তাদের ওঠানো হবে। যে রাসূল কোনো দিন বলে দেন না, তিনি পরীক্ষায় ফেল করছেন না। তাঁকে যা দেওয়া হয়েছে, তিনি তার সীমায় থাকছেন। তারিখের দাবি আসলে ছিল এমন জ্ঞানের দাবি করতে বলা, যা কোনো সৃষ্টির কাছে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refrain Heard Elsewhere",
          "bn": "অন্য সূরাতেও একই সুর"
        },
        "p": [
          {
            "en": "The same seven Arabic words return elsewhere in the Qur'an unchanged: in 10:48, 21:38, 36:48 and 67:25 the deniers say again, when is this promise, if you are truthful? Each of those passages answers in its own way, and this article leaves them to their own commentaries. What the repetition shows on its face is that this was no passing remark. It was a refrain, the line those who rejected the warning reached for whenever the Hereafter was mentioned to them.",
            "bn": "হুবহু এই সাতটি আরবি শব্দ কুরআনের আরও কয়েক জায়গায় ফিরে এসেছে। ১০:৪৮, ২১:৩৮, ৩৬:৪৮ ও ৬৭:২৫ আয়াতে অস্বীকারকারীরা আবার বলে, তোমরা সত্যবাদী হলে বলো, এ ওয়াদা কবে? প্রতিটি জায়গায় জবাব এসেছে নিজের মতো করে, সেগুলোর আলোচনা তাদের নিজ নিজ তাফসীরের কাজ। তবে বারবার ফিরে আসা থেকে এটুকু চোখে পড়ে যে এ কোনো হঠাৎ বলা কথা ছিল না। এ ছিল এক বাঁধা বুলি। যারা সতর্কবাণী প্রত্যাখ্যান করেছিল, আখিরাতের কথা উঠলেই তারা এ কথাটা টেনে আনত।"
          },
          {
            "en": "Read with 27:66 just before it, the refrain makes sense. That verse says their knowledge of the Hereafter has failed; rather, they are in doubt about it; rather, they are blind to it. Ma'arif al-Qur'an, in its note on 27:66 within the group that includes this verse, records two senses of the verb iddaraka: some take it as knowledge that will be completed in the Hereafter, when it is of no use; others as knowledge that failed and was lost. Either way, a question about the Hereafter asked from such blindness could only come out as mockery.",
            "bn": "ঠিক আগের ২৭:৬৬ আয়াতের সঙ্গে মিলিয়ে পড়লে বুলিটার মানে বোঝা যায়। সে আয়াত বলে, আখিরাতের ব্যাপারে তাদের জ্ঞান ফুরিয়ে গেছে। বরং তারা এ নিয়ে সন্দেহে আছে, বরং তারা এ বিষয়ে অন্ধ। এ আয়াতসহ যে গুচ্ছ, তার ভেতরে ২৭:৬৬-এর আলোচনায় মাআরিফুল কুরআন ইদ্দারাকা ক্রিয়ার দুটি অর্থ উল্লেখ করে। কেউ বলেন, আখিরাতে গিয়ে তাদের জ্ঞান পূর্ণ হবে, কিন্তু তখন তা কোনো কাজে আসবে না। অন্যরা বলেন, তাদের জ্ঞান ব্যর্থ হয়ে হারিয়ে গেছে। যে অর্থেই হোক, এমন অন্ধত্ব থেকে আখিরাত নিয়ে প্রশ্ন করলে তা বিদ্রূপ হয়েই বের হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Already at Your Heels",
          "bn": "পিঠের ঠিক পেছনে"
        },
        "p": [
          {
            "en": "The answer comes in the next verse, and a pointer to it belongs here, since this verse is only half of the exchange. Say: perhaps some of what you seek to hasten is close behind you (27:72). Al-Qurtubi gives the root sense of radifa: radifahu, said when someone follows another and comes in his track. At-Tabari and Ibn Kathir report Ibn Abbas (RA) glossing it as it has drawn near to you, and at-Tabari also has Mujahid saying it has been hastened for you.",
            "bn": "জবাব আসে পরের আয়াতে। আর এ আয়াত কথোপকথনের অর্ধেক মাত্র, তাই এখানে সেদিকে একটু ইশারা করা দরকার। বলুন, তোমরা যা তাড়াতাড়ি চাইছ, হয়তো তার কিছু তোমাদের ঠিক পেছনে এসে গেছে (২৭:৭২)। কুরতুবী রাদিফা শব্দের মূল অর্থ বলেন: রাদিফাহু, যখন কেউ কারও পেছন পেছন তার পায়ের ছাপ ধরে আসে। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে এর ব্যাখ্যা আনেন: তোমাদের কাছে এসে পড়েছে। তাবারী মুজাহিদ থেকেও আনেন: তোমাদের জন্য তা তাড়াতাড়ি আনা হয়েছে।"
          },
          {
            "en": "The reply does not give the date they asked for. It gives something closer: not all of it, but some, and perhaps already behind them. Al-Qurtubi and al-Baghawi say that this nearer portion fell on them at Badr, and al-Qurtubi adds a second opinion, introduced with it was said, that it is the punishment of the grave. That discussion belongs to the next verse. Here it is enough to see that the taunt was answered within a breath of being spoken, and answered with a warning, not a calendar.",
            "bn": "জবাবে তারা যে তারিখ চেয়েছিল, তা নেই। আছে তার চেয়েও কাছের কিছু: পুরোটা নয়, কিছু অংশ, আর হয়তো তা ইতিমধ্যে পেছনে এসে দাঁড়িয়েছে। কুরতুবী ও বাগাভী বলেন, এই কাছের অংশটা তাদের উপর নেমেছিল বদরের দিন। কুরতুবী 'বলা হয়' কথাটা দিয়ে আরেকটি মতও আনেন: তা কবরের শাস্তি। সে আলোচনা পরের আয়াতের। এখানে এটুকু দেখাই যথেষ্ট যে খোঁচাটা বলা শেষ হতে না হতেই জবাব এসে গেছে, আর জবাব এসেছে সতর্কবাণী হয়ে, তারিখের তালিকা হয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Near, With No Date Named",
          "bn": "কাছে, তবু দিনক্ষণ নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. There is a general narration on the nearness of the Hour which they do not connect to this verse, but which speaks to the same question. Al-Bukhari records from Anas (RA) that the Messenger of Allah ﷺ said: I have been sent and the Hour (is at hand) as these two (fingers). It is in his Sahih, number 6504, and the bracketed words are the translator's additions.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কিয়ামতের নৈকট্য নিয়ে একটি সাধারণ বর্ণনা আছে। তাফসীরকারেরা সেটাকে এ আয়াতের সঙ্গে জোড়েননি, তবে প্রশ্নটা একই। বুখারী আনাস (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আমাকে পাঠানো হয়েছে, আর কিয়ামত এই দুটির মতো (কাছাকাছি)। বর্ণনাটি তাঁর সহীহ গ্রন্থে, ৬৫০৪ নম্বরে। বন্ধনীর শব্দটি অনুবাদের সংযোজন।"
          },
          {
            "en": "The narration does what 27:72 does. It speaks of closeness and names no time. The mockers asked for a date as if a date were the only honest answer, and the replies they received, from the Qur'an and in this saying, are of another kind: the thing is near. The believer is asked to hold two facts together, that the promise is close and that its moment is hidden with Allah, and to let the first make him careful rather than letting the second make him careless.",
            "bn": "বর্ণনাটি ঠিক তা-ই করে, যা ২৭:৭২ করে। নৈকট্যের কথা বলে, কিন্তু কোনো সময় বলে না। বিদ্রূপকারীরা তারিখ চেয়েছিল, যেন তারিখই একমাত্র সৎ জবাব। অথচ কুরআন থেকে আর এই বাণী থেকে যে জবাব আসে, তা অন্য ধরনের: ঘটনাটা কাছে। মুমিনকে দুটি সত্য একসঙ্গে ধরে রাখতে বলা হয়। ওয়াদা কাছে, আর তার মুহূর্তটা আল্লাহর কাছে গোপন। প্রথমটা যেন তাকে সাবধান করে, দ্বিতীয়টা যেন তাকে গাফিল না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking When, Living How",
          "bn": "কবে নয়, কীভাবে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the deniers among the Prophet's own people, in at-Tabari's words those who called him a liar in what he brought, mocking a warning they did not believe. It licenses nothing against any living person or community. Nor does it make every questioner a mocker. Someone who sincerely asks about the Hour, or wrestles with doubt about the Hereafter, is not the speaker of this verse, and is owed a patient answer rather than this verse thrown back at him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার শব্দে আছে: নবী ﷺ-এর নিজের কওমের অস্বীকারকারীরা, তাবারীর ভাষায় যারা তাঁর আনা বাণীতে তাঁকে মিথ্যাবাদী বলত, এমন এক সতর্কবাণী নিয়ে ঠাট্টা করছে, যা তারা বিশ্বাস করত না। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রশ্ন করলেই কেউ বিদ্রূপকারী হয়ে যায় না। যে আন্তরিকভাবে কিয়ামত নিয়ে জানতে চায়, কিংবা আখিরাত নিয়ে সংশয়ের সঙ্গে লড়ছে, সে এ আয়াতের বক্তা নয়। তার প্রাপ্য ধৈর্য ধরে দেওয়া জবাব, এ আয়াত তার দিকে ছুড়ে মারা নয়।"
          },
          {
            "en": "The more searching use of the verse is inward. A believer will not say, when is this promise, if you are truthful. But a believer can live as though the promise had no date simply because its date is not known: the repentance put off to next year, the debt left unpaid, the prayer always to be set right later. As-Sa'di's sentence reaches there too. That the reckoning has not been hurried on proves nothing about whether it will come, and the delay is no permission to wait.",
            "bn": "আয়াতটির গভীরতর ব্যবহার নিজের ভেতরে। মুমিন কখনো বলবে না, তোমরা সত্যবাদী হলে বলো, এ ওয়াদা কবে? কিন্তু তারিখ জানা নেই বলে মুমিনও এমনভাবে বাঁচতে পারে, যেন ওয়াদার কোনো তারিখই নেই। তওবা পিছিয়ে যায় আগামী বছরে, ঋণ শোধ হয় না, নামাজ ঠিক করার কাজ সবসময় পরে। সা'দীর বাক্যটা সেখানেও পৌঁছে যায়। হিসাবের দিন তাড়াতাড়ি আনা হচ্ছে না, এতে প্রমাণ হয় না যে তা আসবে না। আর দেরি মানে অপেক্ষা করে বসে থাকার অনুমতি নয়।"
          },
          {
            "en": "So the verse turns the question around. They asked when, and received no day. What their own taunt never asked was how they would meet it, and that is the question left with every reader. The term and the measure, in as-Sa'di's words, are Allah's to fix. What belongs to the reader is the time between now and then, which, in the words of the next verse, may already be shorter than it looks, with the promised thing close behind.",
            "bn": "এভাবে আয়াতটি প্রশ্নটাকে উল্টে দেয়। তারা জানতে চেয়েছিল কবে, কোনো দিন জানানো হয়নি। তাদের খোঁচায় যে প্রশ্নটা কখনো ওঠেনি, তা হল, সেদিনের মুখোমুখি তারা কীভাবে হবে। প্রত্যেক পাঠকের কাছে সেই প্রশ্নটাই রেখে যাওয়া হয়। সা'দীর ভাষায়, মেয়াদ আর পরিমাপ ঠিক করা আল্লাহর কাজ। পাঠকের হাতে আছে এখন থেকে সেদিন পর্যন্ত সময়টুকু। পরের আয়াতের ভাষায়, সে সময় হয়তো যতটা মনে হয় তার চেয়েও ছোট, আর ওয়াদা করা জিনিস হয়তো ঠিক পেছনেই।"
          }
        ]
      }
    ]
  },
  "27:73": {
    "sections": [
      {
        "h": {
          "en": "Between the Taunt and the Knowing",
          "bn": "ঠাট্টা আর জানার মাঝখানে"
        },
        "p": [
          {
            "en": "The verse arrives in the middle of an argument. The deniers have asked when the promised punishment will come, if the warners are truthful (27:71), and have been told that some of what they want hurried may already be close behind them (27:72). Before anything falls, this sentence: and indeed, your Lord is full of bounty to people, but most of them do not give thanks. The next verse opens the same way, and indeed your Lord, then turns from His bounty to His knowledge of what their breasts conceal and declare (27:74).",
            "bn": "আয়াতটি আসে এক তর্কের মাঝখানে। অস্বীকারকারীরা জানতে চেয়েছে, সত্যবাদী হলে বলো, ওয়াদা করা শাস্তি কবে আসবে (২৭:৭১)। জবাব এসেছে, যা তারা তাড়াতাড়ি চাইছে তার কিছু হয়তো তাদের পিঠের কাছেই এসে গেছে (২৭:৭২)। কিছু নেমে আসার আগেই তারপর এই বাক্য: আর নিশ্চয়ই তোমার রব মানুষের প্রতি অনুগ্রহশীল, কিন্তু তাদের অধিকাংশই শোকর করে না। পরের আয়াতও খোলে একই কথায়, আর নিশ্চয়ই তোমার রব। তবে সেখানে কথা অনুগ্রহ থেকে সরে যায় তাঁর জ্ঞানের দিকে। তাদের অন্তর যা লুকায় আর যা প্রকাশ করে, তিনি সবই জানেন (২৭:৭৪)।"
          },
          {
            "en": "At-Tabari glosses your Lord with a vocative, O Muhammad: the sentence is spoken to the Prophet ﷺ about his own Lord, three verses after he was told not to grieve over his people or be distressed by their scheming (27:70). Its ten Arabic words fall into two halves hinged on lakinna, but. The first half carries two marks of stress, inna and the la- prefixed to dhu, possessor; the second is a plain report. Wa-inna rabbaka la-dhu fadlin 'ala n-nas, then wa-lakinna aktharahum la yashkurun.",
            "bn": "তাবারী 'তোমার রব' কথাটির সঙ্গে একটি সম্বোধন জুড়ে দেন: হে মুহাম্মাদ। অর্থাৎ বাক্যটি নবী ﷺ-কে বলা হচ্ছে, তাঁর নিজের রব সম্পর্কে। মাত্র তিনটি আয়াত আগে তাঁকে বলা হয়েছিল, নিজের লোকদের জন্য দুঃখ না করতে, তাদের চক্রান্তে মনে কষ্ট না নিতে (২৭:৭০)। আরবিতে আয়াতটি দশটি শব্দের। মাঝখানে 'লাকিন্না', মানে কিন্তু, দুই ভাগকে জুড়ে রেখেছে। প্রথম ভাগে জোর দুবার: একবার ইন্না দিয়ে, আরেকবার 'যু' শব্দের আগে লা দিয়ে, যার মানে অধিকারী। দ্বিতীয় ভাগ নিছক খবর। ওয়া ইন্না রাব্বাকা লাযু ফাদলিন আলান্নাস, তারপর ওয়া লাকিন্না আকসারাহুম লা ইয়াশকুরূন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bounty in a Punishment Withheld",
          "bn": "শাস্তি ঠেকিয়ে রাখার অনুগ্রহ"
        },
        "p": [
          {
            "en": "What is the bounty? At-Tabari's first answer is tied to the scene: your Lord is full of bounty to people bi-tarkihi mu'ajalatahum bi-l-'uquba, by His leaving off hastening the punishment on them for their disobedience to Him and their disbelief in Him. He adds at once that He is also the possessor of kindness, ihsan, toward them in that and in His other favours they enjoy. Al-Muyassar repeats the first clause almost word for word: bounty on people in His not rushing the punishment on them for their disobedience and disbelief.",
            "bn": "অনুগ্রহটা কী? তাবারীর প্রথম জবাব এই দৃশ্যের সঙ্গেই বাঁধা। তোমার রব মানুষের প্রতি অনুগ্রহশীল, বিতারকিহী মুআজালাতাহুম বিল-উকূবা: তাঁর নাফরমানি আর তাঁর সঙ্গে কুফরির শাস্তি তিনি তাড়াতাড়ি তাদের উপর নামিয়ে দেননি। সঙ্গে সঙ্গে তিনি যোগ করেন, এতে এবং তাদের কাছে থাকা তাঁর অন্য সব নিয়ামতেও তিনি তাদের প্রতি ইহসানের অধিকারী, মানে দয়া ও সদাচরণের। মুয়াসসার প্রথম কথাটা প্রায় হুবহু বলে: নাফরমানি আর কুফরির শাস্তি দিতে তাড়াহুড়া না করাতেই মানুষের প্রতি তাঁর অনুগ্রহ।"
          },
          {
            "en": "Al-Baghawi relays a narrower reading from Muqatil: the bounty is on the people of Makka, since He did not hasten the punishment upon them; and most of them, al-Baghawi goes on, do not give thanks for that. Muqatil names a town. At-Tabari and al-Muyassar keep the verse's own word, an-nas, people, without narrowing it to anyone. Both readings name the same favour, a punishment not yet sent down, and differ only on how far the word people is meant to reach.",
            "bn": "বাগাভী মুকাতিলের একটি সংকীর্ণ ব্যাখ্যা উদ্ধৃত করেন। তাঁর মতে অনুগ্রহটা মক্কাবাসীর প্রতি, কারণ আল্লাহ তাদের উপর তাড়াতাড়ি আজাব নামাননি। আর তাদের অধিকাংশ, বাগাভী বলে চলেন, এর জন্য শোকর করে না। মুকাতিল একটি শহরের নাম নিয়েছেন। তাবারী আর মুয়াসসার আয়াতের নিজের শব্দটাই রেখে দেন, আন-নাস, মানুষ, কাউকে আলাদা করে চিহ্নিত করেন না। দুই ব্যাখ্যাই একই অনুগ্রহের কথা বলে: যে শাস্তি এখনো নামেনি। পার্থক্য কেবল 'মানুষ' শব্দটি কত দূর পর্যন্ত গড়ায়, সেখানে।"
          },
          {
            "en": "Read this way, the verse names what the deniers had in fact received while they mocked. They wanted the punishment hurried; their verb in 27:72 is tasta'jilun, you seek to hasten. At-Tabari's word for what was withheld, mu'ajala, hastening, comes from the same root. What they asked for was speed, and what they got was its holding back, and the verse calls that holding back fadl, a bounty. Their taunt took the delay as proof that the warning was empty. The verse sets the same delay down as a gift they never thanked.",
            "bn": "এভাবে পড়লে আয়াতটি জানিয়ে দেয়, ঠাট্টা করার সময়টাতেও অস্বীকারকারীরা আসলে কী পাচ্ছিল। তারা চেয়েছিল শাস্তি তাড়াতাড়ি আসুক। ২৭:৭২ আয়াতে তাদের ক্রিয়া তাসতা'জিলূন, তোমরা তাড়াহুড়া করছ। যা ঠেকিয়ে রাখা হয়েছে, তার জন্য তাবারীর শব্দ মুআজালা, তাড়াতাড়ি করা। দুটোর ধাতু একই। তারা চেয়েছিল দ্রুততা, পেয়েছে তার উল্টো, শাস্তি আটকে থাকা। আর আয়াত এই আটকে থাকাকেই বলছে ফাদল, অনুগ্রহ। তাদের ঠাট্টা দেরিটাকে ধরে নিয়েছিল সতর্কবাণী ফাঁপা হওয়ার প্রমাণ। আয়াত সেই দেরিকেই রাখছে এক দান হিসেবে, যার শোকর তারা কখনো করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Favours Poured on Self-Wrongers",
          "bn": "নিজের উপর জুলুমকারীর ঘরেও নিয়ামত"
        },
        "p": [
          {
            "en": "Al-Qurtubi widens the bounty to two things side by side: ta'khir al-'uquba, the delaying of punishment, and idrar ar-rizq, keeping provision flowing. The second matters. The people who mocked were not merely spared; they went on eating and drinking, fed by the very Lord they denied. And the missing thanks, in his gloss, is not thanks for the delay alone. Most of them, he says, do not thank fadlahu wa-ni'amahu, His bounty and His favours, which reaches past the respite to everything else they were given.",
            "bn": "কুরতুবী অনুগ্রহের পরিধি বাড়িয়ে পাশাপাশি দুটি জিনিস রাখেন: তা'খীরুল উকূবা, শাস্তি পিছিয়ে দেওয়া, আর ইদরারুর রিযক, রিযিকের ধারা চালু রাখা। দ্বিতীয়টা গুরুত্বপূর্ণ। যারা ঠাট্টা করছিল, তারা শুধু রেহাই পায়নি। যাঁকে অস্বীকার করছিল, তাঁরই দেওয়া খাবার খেয়েছে, তাঁরই দেওয়া পানি পান করেছে। তাঁর ব্যাখ্যায় হারানো শোকরও কেবল অবকাশের জন্য নয়। তিনি বলেন, তাদের অধিকাংশ শোকর করে না ফাদলাহু ওয়া নিআমাহু, তাঁর অনুগ্রহ আর তাঁর নিয়ামতের। কথাটা অবকাশ ছাড়িয়ে তাদের পাওয়া বাকি সব কিছুতে গিয়ে পৌঁছায়।"
          },
          {
            "en": "Ibn Kathir's Arabic puts the weight on the giving rather than the waiting. The bounty lies in His isbagh of His favours on them, His making them ample, ma'a zulmihim li-anfusihim, even while they wrong themselves. The English abridgement renders it: He abundantly bestows His blessings on them even though they wrong themselves. His verb is the Qur'an's own in 31:20, wa-asbagha 'alaykum ni'amahu zahiratan wa-batina: He has amply bestowed on you His favours, outward and inward.",
            "bn": "ইবন কাসীরের আরবি ভাষ্যে ভার পড়ে অপেক্ষার চেয়ে দানের উপর। অনুগ্রহ হলো তাদের উপর তাঁর নিয়ামতের ইসবাগ, মানে প্রাচুর্য দিয়ে ঢেলে দেওয়া, মাআ যুলমিহিম লি-আনফুসিহিম, অথচ তারা নিজেরাই নিজেদের উপর জুলুম করছে। ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এসেছে এভাবে: তারা নিজেদের উপর জুলুম করলেও তিনি তাদের উপর অঢেল নিয়ামত দেন। তাঁর ক্রিয়াপদটি কুরআনেরই, ৩১:২০ আয়াতে: ওয়া আসবাগা আলাইকুম নিআমাহু যাহিরাতাওঁ ওয়া বাতিনাহ, তিনি তোমাদের উপর তাঁর প্রকাশ্য ও গোপন নিয়ামত পূর্ণ করে দিয়েছেন।"
          },
          {
            "en": "As-Sa'di reads widest of all. In this verse, he says, Allah alerts His servants to sa'at judihi, the breadth of His generosity, and the abundance of His favours, and urges them to thank Him for them. So the commentators fetched here stand at different points: the respite alone (al-Muyassar, and Muqatil in al-Baghawi); the respite with His other favours (at-Tabari); respite and provision (al-Qurtubi); favours lavished on those wronging themselves (Ibn Kathir); generosity as a whole (as-Sa'di). The verse names no single favour.",
            "bn": "সা'দী পড়েন সবচেয়ে প্রশস্ত করে। তাঁর মতে এ আয়াতে আল্লাহ বান্দাদের সজাগ করছেন সাআতু জূদিহী, মানে তাঁর দানশীলতার বিস্তার, আর তাঁর নিয়ামতের প্রাচুর্য সম্পর্কে, আর সেগুলোর শোকর করতে উৎসাহ দিচ্ছেন। তাহলে এখানে দেখা তাফসীরগুলো দাঁড়িয়ে আছে ভিন্ন ভিন্ন জায়গায়। কেবল অবকাশ: মুয়াসসার, আর বাগাভীর উদ্ধৃতিতে মুকাতিল। অবকাশের সঙ্গে অন্য নিয়ামতও: তাবারী। অবকাশ আর রিযিক: কুরতুবী। নিজের উপর জুলুমকারীদের উপর ঢেলে দেওয়া নিয়ামত: ইবন কাসীর। সামগ্রিক দানশীলতা: সা'দী। আয়াত নিজে কোনো একটি নিয়ামতের নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refrain in Five Surahs",
          "bn": "পাঁচ সূরায় একই বাক্য"
        },
        "p": [
          {
            "en": "This pair of clauses is not unique to this verse. With small changes it closes four other verses. In 2:243 it follows those who left their homes in thousands fearing death, whom Allah told to die and then brought back to life. In 10:60 it follows a question: what will those who invent lies about Allah suppose on the Day of Resurrection? In 12:38 Yusuf (AS), speaking in prison, calls not associating anything with Allah a favour on us and on the people. In 40:61 it follows the night made for rest and the day for sight.",
            "bn": "দুই অংশের এই বাক্যটি কেবল এ আয়াতেই নেই। সামান্য হেরফেরে আরও চারটি আয়াত এভাবেই শেষ হয়। ২:২৪৩ আয়াতে এটি আসে সেই হাজার হাজার লোকের কথার পরে, যারা মৃত্যুর ভয়ে ঘর ছেড়েছিল। আল্লাহ তাদের বললেন, মরে যাও, তারপর আবার জীবিত করলেন। ১০:৬০ আয়াতে এর আগে একটি প্রশ্ন: যারা আল্লাহর নামে মিথ্যা রটায়, কিয়ামতের দিন সম্পর্কে তাদের ধারণা কী? ১২:৩৮ আয়াতে কারাগারে বসে ইউসুফ (আঃ) বলেন, আল্লাহর সঙ্গে কিছুকে শরীক না করা আমাদের উপর আর মানুষের উপর আল্লাহর অনুগ্রহ। ৪০:৬১ আয়াতে এর আগে আছে বিশ্রামের জন্য রাত আর দেখার জন্য দিনের কথা।"
          },
          {
            "en": "The commentators fetched for this verse do not set these side by side, so take what follows as the Qur'an's own arrangement, not their reading. What comes just before differs each time: a people revived, a question about the Day of Resurrection, a prophet refusing partners to Allah, night and day, and here a mocked warning. The other four say Allah; only this verse says your Lord, matching the address of 27:74 and 27:78. Here and in 10:60 the last clause says most of them; in the other three, most of the people.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলো এই আয়াতগুলোকে পাশাপাশি রাখেনি। তাই নিচের কথাগুলো কুরআনের নিজের বিন্যাস থেকে নেওয়া, তাঁদের ব্যাখ্যা নয়। প্রতিবার আগের প্রসঙ্গ আলাদা: এক জনগোষ্ঠীকে আবার জীবন দেওয়া, কিয়ামতের দিন নিয়ে প্রশ্ন, আল্লাহর সঙ্গে শরীক করতে এক নবীর অস্বীকৃতি, রাত আর দিন, আর এখানে ঠাট্টার শিকার এক সতর্কবাণী। বাকি চারটিতে আছে 'আল্লাহ'। কেবল এখানেই আছে 'তোমার রব', যা ২৭:৭৪ ও ২৭:৭৮ আয়াতের সম্বোধনের সঙ্গে মেলে। এখানে আর ১০:৬০ আয়াতে শেষ অংশে আছে 'তাদের অধিকাংশ'। বাকি তিনটিতে 'অধিকাংশ মানুষ'।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Measured in Worship",
          "bn": "ইবাদতেই শোকরের মাপ"
        },
        "p": [
          {
            "en": "What would the missing thanks have looked like? At-Tabari answers concretely. They do not thank Him for His kindness and bounty to them, fa-yukhlisu lahu al-'ibada, so as to make their worship sincerely His. Instead they associate with Him in worship what harms them and does not benefit them, and someone with no bounty or kindness toward them at all. The argument has an edge. Every gift came from a single source, and the worship went to beings who had given nothing.",
            "bn": "যে শোকর হয়নি, তা হলে দেখতে কেমন হতো? তাবারী জবাব দেন একেবারে স্পষ্ট করে। তাদের প্রতি তাঁর দয়া আর অনুগ্রহের জন্য তারা তাঁর শোকর করে না, ফা-ইউখলিসূ লাহুল ইবাদাহ, অর্থাৎ ইবাদত কেবল তাঁর জন্য খাঁটি করে না। বরং ইবাদতে তাঁর সঙ্গে শরীক করে এমন কিছুকে, যা তাদের ক্ষতি করে, উপকার করে না। এমন কাউকে, যার তাদের প্রতি কোনো অনুগ্রহ নেই, কোনো দয়াও নেই। যুক্তিটা ধারালো। সব দান এসেছে এক উৎস থেকে, আর ইবাদত গেছে তাদের কাছে, যারা কিছুই দেয়নি।"
          },
          {
            "en": "Al-Muyassar draws the same line in fewer words: most of them do not thank Him for the respite, so as to believe in Him and make their worship sincerely His. In both, gratitude is not a feeling or a form of words; its measure is where worship goes. Al-Qurtubi keeps the object general, His bounty and His favours, and Ibn Kathir adds a count: they do not thank Him for that, illa al-qalil minhum, except a few of them. Nobody here defines thanks as a mood.",
            "bn": "মুয়াসসার একই কথা বলে আরও কম শব্দে: অবকাশের জন্য তাদের অধিকাংশ তাঁর শোকর করে না, যাতে তাঁর উপর ঈমান আনত আর ইবাদত কেবল তাঁর জন্য খাঁটি করত। দুই ব্যাখ্যাতেই শোকর কোনো অনুভূতি বা মুখের বুলি নয়। ইবাদত কোন দিকে যাচ্ছে, সেটাই তার মাপকাঠি। কুরতুবী শোকরের বিষয়টা সাধারণ রাখেন: তাঁর অনুগ্রহ আর তাঁর নিয়ামত। ইবন কাসীর যোগ করেন একটি হিসাব: তারা এর জন্য তাঁর শোকর করে না, ইল্লাল কালীলা মিনহুম, তাদের অল্প কয়েকজন ছাড়া। এখানে কেউই শোকরকে নিছক মনের অবস্থা বলে সংজ্ঞায়িত করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Busied With the Gift Itself",
          "bn": "দানে মগ্ন, দাতা আড়ালে"
        },
        "p": [
          {
            "en": "As-Sa'di's second sentence is the one to carry home. Most people, he says, turned away from thanks, wa-shtaghalu bi-n-ni'am 'an al-mun'im: they were busied with the favours, away from the One who gave them. This is a different failure from the one at-Tabari describes. There, worship is handed to another. Here no rival is needed at all. The gift itself fills the field of vision until the Giver has no room left in it. Nothing is denied; something is simply forgotten.",
            "bn": "সা'দীর দ্বিতীয় বাক্যটিই সঙ্গে করে নিয়ে যাওয়ার মতো। তিনি বলেন, অধিকাংশ মানুষ শোকর থেকে মুখ ফিরিয়ে নিয়েছে, ওয়াশতাগালূ বিন-নিআমি আনিল মুনইম: নিয়ামতে এমন ব্যস্ত হয়েছে যে নিয়ামতদাতার কথা আর মনে নেই। তাবারী যে ব্যর্থতার কথা বলেন, এটা তা থেকে আলাদা। সেখানে ইবাদত তুলে দেওয়া হয় অন্য কারও হাতে। এখানে কোনো প্রতিদ্বন্দ্বীরই দরকার পড়ে না। দানটাই চোখ জুড়ে বসে থাকে, দাতার জন্য আর জায়গা থাকে না। কিছুই অস্বীকার করা হয়নি, শুধু একজনকে ভুলে যাওয়া হয়েছে।"
          },
          {
            "en": "It is the more ordinary of the two failures, and the easier to miss in oneself. A meal is eaten, a fever breaks, a child comes home safe, a debt is cleared, and the mind moves straight to the next thing. Each gift was real and fully enjoyed. What did not happen was the turn from the thing to the One behind it. On as-Sa'di's reading, that turn is what the verse was spoken to provoke, since he sees in it a call to thank Him for His favours.",
            "bn": "দুই ব্যর্থতার মধ্যে এটাই বেশি সাধারণ, আর নিজের মধ্যে চোখ এড়িয়ে যাওয়াও এটারই বেশি সহজ। খাওয়া শেষ হয়, জ্বর ছেড়ে যায়, সন্তান নিরাপদে ঘরে ফেরে, ঋণ শোধ হয়ে যায়, আর মন সোজা চলে যায় পরের কাজে। প্রতিটি দানই সত্যি ছিল, পুরোপুরি উপভোগও করা হয়েছে। শুধু একটা জিনিস ঘটেনি: জিনিসটা থেকে তার পেছনের দাতার দিকে ফিরে তাকানো। সা'দীর ব্যাখ্যায় আয়াতটি ঠিক এই ফিরে তাকানোটাই জাগাতে চায়, কারণ তিনি এতে নিয়ামতের শোকরের ডাক দেখেন।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a saying of the Prophet ﷺ to it. One sound narration shows thanks carried into worship, and is cited here as general principle, not as comment on this verse. In Sahih al-Bukhari 1130, al-Mughira (RA) reports: The Prophet (ﷺ) used to stand (in the prayer) or pray till both his feet or legs swelled. He was asked why (he offered such an unbearable prayer) and he said, \"should I not be a thankful slave.\" Al-Bukhari gives it no separate grading.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই নবী ﷺ-এর কোনো বাণী এর সঙ্গে যুক্ত করেনি। তবে একটি সহীহ বর্ণনায় দেখা যায়, শোকর কীভাবে ইবাদতে রূপ নেয়। এখানে তা আনা হলো সাধারণ নীতি হিসেবে, এ আয়াতের ব্যাখ্যা হিসেবে নয়। সহীহ বুখারী ১১৩০-এ মুগীরা (রাঃ) বর্ণনা করেন: নবী ﷺ নামাযে এত দীর্ঘ সময় দাঁড়িয়ে থাকতেন যে তাঁর দুই পা, কিংবা দুই পায়ের গোছা, ফুলে যেত। তাঁকে এ নিয়ে বলা হলে তিনি বলতেন: আমি কি কৃতজ্ঞ বান্দা হব না? (আমাদের অনুবাদ) বুখারী এর আলাদা কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Remainder Who Give Thanks",
          "bn": "শোকরগুজার অল্প কজন"
        },
        "p": [
          {
            "en": "Most, then, and not all. Ibn Kathir's except a few of them keeps open what the verse leaves open: the sentence counts a majority and leaves a remainder who do give thanks. The Qur'an says something close in 34:13, where the family of Dawud (AS) are told to work in gratitude, and then: and few of My servants are grateful. Being among the few is not a rank anyone can claim for himself. It is a direction a person can take, and keep taking, day by day and favour by favour.",
            "bn": "তাহলে কথাটা অধিকাংশের, সবার নয়। ইবন কাসীরের 'অল্প কয়েকজন ছাড়া' কথাটি আয়াতের খোলা রাখা পথটা খোলাই রাখে। বাক্যটি এক সংখ্যাগরিষ্ঠের হিসাব দেয়, আর বাকি রাখে এমন কিছু মানুষ, যারা শোকর করে। কুরআন এর কাছাকাছি কথা বলে ৩৪:১৩ আয়াতে। দাঊদ (আঃ)-এর পরিবারকে কৃতজ্ঞচিত্তে কাজ করতে বলা হয়, তারপর আসে: আমার বান্দাদের মধ্যে অল্পই কৃতজ্ঞ। এই অল্পের দলে থাকা এমন কোনো পদমর্যাদা নয়, যা কেউ নিজের জন্য দাবি করতে পারে। এ এক পথ, যা মানুষ বেছে নিতে পারে, আর রোজ রোজ, প্রতিটি নিয়ামতে, আবার বেছে নিতে পারে।"
          },
          {
            "en": "This needs saying plainly. In its setting, most of them are the deniers this passage addresses, who mocked a warning while living on the favours of Him who sent it; al-Baghawi's report from Muqatil names them as the people of Makka. The verse describes what the text describes. It licenses nothing against any living person or community, and gives no one leave to call a person, a group or a nation today the ungrateful. Its count is a mirror held up to the reader, not a finger pointed at others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। প্রসঙ্গ অনুযায়ী 'তাদের অধিকাংশ' হলো সেই অস্বীকারকারীরা, যাদের উদ্দেশে এই অংশ নাযিল হয়েছে। যিনি সতর্কবাণী পাঠিয়েছেন, তাঁরই নিয়ামতে বেঁচে থেকে তারা সেই সতর্কবাণী নিয়ে ঠাট্টা করেছে। বাগাভীর উদ্ধৃতিতে মুকাতিল তাদের চিহ্নিত করেন মক্কাবাসী হিসেবে। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কোনো ব্যক্তি, দল বা জাতিকে আজ 'অকৃতজ্ঞ' বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এর হিসাব পাঠকের সামনে ধরা আয়না, অন্যের দিকে তোলা আঙুল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Respite Counted as Gift",
          "bn": "অবকাশকেও দান বলে গোনা"
        },
        "p": [
          {
            "en": "The respite reading turns easily on its reader. Everyone lives in some stretch of time between a wrong done and whatever answer it may bring. At-Tabari and al-Muyassar call the deniers' stretch a bounty; read the same way, the reader's own is one too. The deniers spent theirs demanding the end. A believer can spend his differently: by noticing that the time was given at all, and by giving thanks in the form these commentators name, worship made sincerely His, with nothing and no one set beside Him.",
            "bn": "অবকাশের ব্যাখ্যাটা সহজেই পাঠকের দিকে ঘুরে আসে। প্রত্যেকেই কোনো এক ভুল আর তার সম্ভাব্য পরিণামের মাঝখানের এক সময়ের মধ্যে বাস করে। তাবারী আর মুয়াসসার অস্বীকারকারীদের এই মাঝখানের সময়টাকে অনুগ্রহ বলেছেন। একইভাবে পড়লে পাঠকের নিজের সময়টুকুও অনুগ্রহ। অস্বীকারকারীরা তাদের সময়টা খরচ করেছে শেষটা দাবি করে। একজন মুমিন তা খরচ করতে পারেন অন্যভাবে। প্রথমে খেয়াল করবেন, সময়টা আদৌ দেওয়া হয়েছে। তারপর শোকর আদায় করবেন সেই রূপে, যা এই তাফসীরকারেরা বলেছেন: ইবাদত কেবল তাঁর জন্য খাঁটি করা, তাঁর পাশে কাউকে বা কিছুকে না বসিয়ে।"
          },
          {
            "en": "The next verse adds a quiet check: your Lord knows what their breasts conceal and what they declare (27:74). Thanks spoken while the heart is elsewhere is not hidden from Him, and neither is gratitude that no one else ever sees. So the verse leaves two questions with every reader. Which of His favours, the time included, have I received today without a thought for their Giver? And where has some part of my worship gone, in at-Tabari's phrase, to what harms and does not benefit?",
            "bn": "পরের আয়াত একটি নীরব পাহারা বসিয়ে দেয়: তোমার রব জানেন তাদের অন্তর যা লুকায় আর যা প্রকাশ করে (২৭:৭৪)। মন অন্য কোথাও রেখে মুখে বলা শোকর তাঁর কাছে গোপন নয়। আবার যে কৃতজ্ঞতা আর কেউ কখনো দেখে না, তাও তাঁর অজানা নয়। তাই আয়াতটি প্রত্যেক পাঠকের কাছে দুটি প্রশ্ন রেখে যায়। আজ তাঁর কোন কোন নিয়ামত, হাতে পাওয়া সময়টুকু সহ, দাতার কথা একবারও না ভেবে আমি গ্রহণ করেছি? আর আমার ইবাদতের কোন অংশ, তাবারীর ভাষায়, চলে গেছে এমন কিছুর দিকে, যা ক্ষতি করে কিন্তু উপকার করে না?"
          }
        ]
      }
    ]
  },
  "27:75-76": {
    "sections": [
      {
        "h": {
          "en": "Two Verses, One Thread",
          "bn": "দুই আয়াত, এক সুতো"
        },
        "p": [
          {
            "en": "The card holds two verses the surah sets side by side. The first, 27:75, says that there is nothing hidden (ghā'ibah) in the heavens and the earth except that it is in a clear Record (kitāb mubīn). The second, 27:76, says that this Qur'an relates to the Children of Israel most of what they differ over. Read apart, they look as if they change the subject between them: one is about God's knowledge, the other about a scripture settling an old quarrel. Read together, they are a single argument, and the first half carries the second.",
            "bn": "এই কার্ডে দুটি আয়াত আছে, সূরা যে দুটিকে পাশাপাশি রেখেছে। প্রথমটি, ২৭:৭৫, বলছে: আকাশ ও যমীনে এমন কোনো অদৃশ্য (গায়েবা) বিষয় নেই, যা এক সুস্পষ্ট কিতাবে (কিতাবুম মুবীন) নেই। দ্বিতীয়টি, ২৭:৭৬, বলছে: বানী ইসরাঈল যেসব বিষয়ে মতভেদ করে, তার অধিকাংশই এই কুরআন তাদের কাছে বর্ণনা করে। আলাদা করে পড়লে মনে হয়, দুইয়ের মাঝে প্রসঙ্গ বদলে গেছে: একটি আল্লাহর জ্ঞান নিয়ে, অন্যটি এমন এক কিতাব নিয়ে, যা পুরোনো বিবাদ মেটায়। একসঙ্গে পড়লে দুটি মিলে একটাই যুক্তি, আর প্রথম অংশের উপরেই দাঁড়িয়ে আছে দ্বিতীয়টি।"
          },
          {
            "en": "The thread is this: the right to settle a dispute belongs to whoever knows. The first verse establishes a knowledge that misses nothing; the second spends it. The surah has just quoted the deniers taunting the Prophet, asking when the promised reckoning would come (27:71). These two verses answer under the surface. The One whose Record holds every hidden thing is exactly the One able to tell a divided people the truth about what they kept arguing over, and to make His scripture the deciding voice rather than one more side in the fight.",
            "bn": "সুতোটি এই: বিবাদ মীমাংসার অধিকার তাঁরই যিনি জানেন। প্রথম আয়াত এমন জ্ঞান প্রতিষ্ঠা করে যা কিছুই বাদ দেয় না, আর দ্বিতীয় আয়াত তা কাজে লাগায়। সূরাটি একটু আগেই অস্বীকারকারীদের কটাক্ষ তুলে ধরেছে, যারা জিজ্ঞেস করছিল প্রতিশ্রুত হিসাব কবে আসবে (২৭:৭১)। এই দুই আয়াত ভেতরে ভেতরে তার জবাব দেয়। যাঁর কিতাব প্রতিটি অদৃশ্য বিষয় ধরে রাখে, তিনিই এক বিভক্ত জাতিকে তাদের দীর্ঘ বিবাদের সত্য কথাটা বলতে পারেন। আর নিজের কিতাবকে বানাতে পারেন ফয়সালার কণ্ঠ, ঝগড়ার আর একটি পক্ষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Slips the Record",
          "bn": "কিছুই নথির বাইরে নয়"
        },
        "p": [
          {
            "en": "Begin with the hidden thing itself. Al-Baghawi reads ghā'ibah broadly: every concealed thing, a kept secret, a hidden matter, anything absent from sight. As-Sa'di calls it a secret of the upper and lower world, whether plain or buried. At-Tabari and Ibn Kathir both carry the word of Ibn Abbas, that it means there is nothing in the heaven and the earth, secret or open, but that Allah knows it. So the subject is not a special category of hidden things. It is the whole of what escapes a creature's eye.",
            "bn": "শুরু করি অদৃশ্য বিষয়টি দিয়েই। বাগাভী গায়েবা শব্দটিকে পড়েন বিস্তৃত অর্থে: প্রতিটি গোপন জিনিস, লুকানো কথা, আড়ালে থাকা বিষয়, দৃষ্টির বাইরের যেকোনো কিছু। সা'দী একে বলেন ঊর্ধ্ব ও নিম্ন জগতের গোপন রহস্য, প্রকাশ্য হোক বা চাপা থাকুক। তাবারী আর ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর কথা তুলে আনেন যে, আকাশ ও যমীনে গোপন বা প্রকাশ্য এমন কিছুই নেই যা আল্লাহ জানেন না। তাই এখানে আলোচ্য কোনো বিশেষ শ্রেণির লুকানো জিনিস নয়। বান্দার চোখের আড়ালে যা কিছু থাকে, তার পুরোটাই।"
          },
          {
            "en": "Now the Record. At-Tabari identifies the clear Book as the Umm al-Kitāb, the Mother of the Book, in which the Lord has fixed everything that comes to be, from the start of creation to the Day of Resurrection. Al-Baghawi and al-Qurtubi name it al-Lawḥ al-Maḥfūẓ, the Preserved Tablet in which Allah set down what He willed, al-Qurtubi adding that it is so that those of His angels He wills may know by it. The hidden is not lost in a void; it is written in a single ledger that predates the world.",
            "bn": "এবার সেই কিতাব। তাবারীর মতে সুস্পষ্ট কিতাব হলো উম্মুল কিতাব, অর্থাৎ মূল কিতাব, যেখানে রব সৃষ্টির শুরু থেকে কিয়ামত পর্যন্ত যা কিছু ঘটবে, সব লিখে রেখেছেন। বাগাভী আর কুরতুবী একে বলেন লাওহে মাহফুজ, সেই সংরক্ষিত ফলক, যেখানে আল্লাহ যা চেয়েছেন তা লিখে রেখেছেন। কুরতুবী আরও বলেন, এটা এজন্য, যাতে তাঁর ফেরেশতাদের মধ্যে তিনি যাদের চান, তারা এ থেকে জানতে পারে। অদৃশ্য জিনিস কোনো শূন্যতায় হারিয়ে যায় না। তা লেখা আছে একটিমাত্র খাতায়, যা দুনিয়ারও আগের।"
          },
          {
            "en": "What makes the Record mubīn, clear? At-Tabari answers that it makes plain to whoever looks into it and reads what the Lord has fixed there. Al-Muyassar and as-Sa'di press the scope: the Book has encompassed all that was and all that will be, so that every event, visible or hidden, matches exactly what is written in the Preserved Tablet. The word clear, then, does not mean the Record is open for public reading. It means it is exhaustive and exact, leaving nothing vague and nothing out.",
            "bn": "কিসে কিতাবটি মুবীন, মানে সুস্পষ্ট? তাবারী বলেন, যে এতে দৃষ্টি দেয় আর রব যা লিখে রেখেছেন তা পড়ে, তার কাছে এ সব স্পষ্ট করে দেয়। মুয়াসসার আর সা'দী এর ব্যাপ্তিতে জোর দেন: এই কিতাব যা কিছু ঘটেছে আর যা কিছু ঘটবে সবই ঘিরে রেখেছে, তাই প্রতিটি ঘটনা, প্রকাশ্য হোক বা গোপন, লাওহে মাহফুজে লেখা জিনিসের সঙ্গে হুবহু মেলে। তাহলে সুস্পষ্ট মানে এই নয় যে কিতাবটি সবার পড়ার জন্য খোলা। মানে এটি পূর্ণাঙ্গ ও নিখুঁত, কিছুই অস্পষ্ট রাখে না, কিছুই বাদ দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Hidden Thing Is",
          "bn": "অদৃশ্য বলতে কী"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that the commentators did not all read al-ghā'ibah the same way. He reports al-Hasan as holding that the hidden thing here is the Hour, the Resurrection itself. He cites an-Naqqāsh for a second reading, that it is what is kept from them of the punishment of heaven and earth. And he gives Ibn Shajarah a third and widest sense: everything Allah has hidden and made absent from His creation, a general meaning, with the feminine ending of ghā'ibah pointing to a whole class rather than one item. These are kept here as a difference, with no verdict laid over them.",
            "bn": "কুরতুবী জানান, তাফসীরকারেরা সবাই গায়েবা শব্দটি একইভাবে বোঝেননি। হাসান থেকে তিনি বর্ণনা করেন, এখানে অদৃশ্য বিষয় মানে কিয়ামত, অর্থাৎ পুনরুত্থান নিজেই। দ্বিতীয় অর্থের জন্য তিনি নাক্কাশের উদ্ধৃতি দেন: আকাশ ও যমীনের যে আজাব তাদের কাছ থেকে আড়াল করে রাখা হয়েছে, সেটাই এই অদৃশ্য। আর ইবন শাজারার কাছ থেকে আনেন তৃতীয় ও সবচেয়ে ব্যাপক অর্থ: আল্লাহ তাঁর সৃষ্টির কাছ থেকে যা কিছু গোপন ও আড়াল করে রেখেছেন, তার সবই। এটা সাধারণ অর্থ। গায়েবা শব্দের স্ত্রীবাচক শেষাংশ কোনো একটি জিনিস নয়, পুরো একটা শ্রেণির দিকে ইঙ্গিত করে। এখানে এগুলো মতভেদ হিসেবেই রাখা হলো, কোনো রায় চাপানো হলো না।"
          },
          {
            "en": "Al-Qurtubi then ties the verse to the moment that produced it. Everything stands fixed in the Record at an appointed term, he says, which Allah brings out when its time arrives; so the punishment the deniers kept demanding ahead of schedule has a set term that will neither be brought forward nor held back. This is why the verse is not an abstract boast about knowledge. It is a direct answer to the taunt a few lines earlier, when they asked when this promise would be fulfilled if the Prophet spoke the truth (27:71). The date is written; their impatience does not move it.",
            "bn": "এরপর কুরতুবী আয়াতটিকে সেই পরিস্থিতির সঙ্গে জুড়ে দেন যা একে এনেছিল। তিনি বলেন, প্রতিটি জিনিস কিতাবে একটি নির্ধারিত সময়সহ লেখা আছে, যা আল্লাহ সময় এলে বের করে আনেন। তাই অস্বীকারকারীরা যে শাস্তি বারবার সময়ের আগে চাইছিল, তার একটি নির্দিষ্ট কাল আছে, যা না এগোবে না পিছোবে। এজন্যই এ আয়াত জ্ঞান নিয়ে কোনো বিমূর্ত গর্ব নয়। এটি কয়েক লাইন আগের সেই কটাক্ষের সরাসরি জবাব, যখন তারা জিজ্ঞেস করেছিল নবী সত্যবাদী হলে এ প্রতিশ্রুতি কবে পূরণ হবে (২৭:৭১)। তারিখ লেখা হয়ে গেছে, তাদের অস্থিরতা তা নড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fifty Thousand Years",
          "bn": "পঞ্চাশ হাজার বছর"
        },
        "p": [
          {
            "en": "The commentators name the Record the Preserved Tablet, but they attach no particular hadith to this verse. A sound narration recorded by Muslim puts a scale on it. ʿAbdullāh ibn ʿAmr reported that he heard the Messenger of Allah ﷺ say, 'Allah ordained the measures of the creation fifty thousand years before He created the heavens and the earth, as His Throne was over the water.' It belongs to Muslim's Sahih and he places it among the soundest; the figure is not a span to calculate but a way of saying the writing came first.",
            "bn": "তাফসীরকারেরা কিতাবটিকে লাওহে মাহফুজ বলেন, তবে এই আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিস জোড়েন না। মুসলিমের বর্ণিত একটি সহীহ হাদিস এর একটা মাপ জানিয়ে দেয়। আবদুল্লাহ ইবন আমর (রাঃ) বর্ণনা করেন, তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন, ‘আল্লাহ আসমান ও যমীন সৃষ্টির পঞ্চাশ হাজার বছর আগে সৃষ্টির তাকদীর নির্ধারণ করে রেখেছেন, আর তখন তাঁর আরশ ছিল পানির উপর।’ হাদিসটি সহীহ মুসলিমে আছে, আর তিনি একে সবচেয়ে সহীহ বর্ণনাগুলোর মধ্যে রেখেছেন। সংখ্যাটা হিসাব কষার মতো কোনো মেয়াদ নয়; এ দিয়ে বোঝানো হয়েছে, লেখাটা সবকিছুর আগে।"
          },
          {
            "en": "This is set beside the verse, not read into it: it is a general narration about Allah's prior writing of all decrees, not one the mufassirūn cite on 27:75. Still, it says the same thing with a date on it. What the verse calls a clear Record, the hadith calls a writing older than the sky itself. For the one reading, the lesson lands close to home. The outcome you fear, and the one you hope for, were not drafted yesterday in response to your effort; they were set down before the ground you stand on was made.",
            "bn": "এটি আয়াতের পাশে রাখা হলো, আয়াতের ভেতরে ঢোকানো হলো না। এটি আল্লাহর আগে থেকে সব তাকদীর লিখে রাখার একটি সাধারণ বর্ণনা, মুফাসসিরগণ যা ২৭:৭৫-এর সঙ্গে উদ্ধৃত করেননি। তবু এটি একই কথা বলে, সঙ্গে একটা সময়ও জুড়ে দেয়। আয়াত যাকে বলে সুস্পষ্ট কিতাব, হাদিস তাকে বলে আসমানেরও আগের এক লেখা। যে পড়ছে, তার জন্য শিক্ষাটা কাছেই এসে পড়ে। আপনি যে পরিণতিকে ভয় পান, আর যেটির আশা করেন, তা গতকাল আপনার চেষ্টার জবাবে লেখা হয়নি। আপনি যে মাটিতে দাঁড়িয়ে, তা বানানোরও আগে তা লিপিবদ্ধ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Knowing to Settling",
          "bn": "জানা থেকে ফয়সালা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the bridge between the two verses out in the open. The weight of any report, it says, rests on the truthfulness of the one who brings it; and the informant here is the Qur'an, whose truthfulness is beyond doubt or contradiction. In matters over which the scholars of the Children of Israel had differed so sharply that they could not resolve them, the only authority able to overrule is the one superior in knowledge and standing. That is why the two verses sit in this order.",
            "bn": "মাআরিফুল কুরআন দুই আয়াতের মধ্যকার সেতুটি খোলাখুলি টেনে দেয়। এটি বলে, যেকোনো খবরের ওজন নির্ভর করে যে আনে তার সত্যবাদিতার উপর। আর এখানে খবরদাতা হলো কুরআন, যার সত্যতা নিয়ে কোনো সন্দেহ বা দ্বিমতের অবকাশ নেই। বানী ইসরাঈলের আলেমরা যেসব বিষয়ে এত তীব্রভাবে মতভেদ করেছিল যে মীমাংসা করতে পারেনি, সেখানে একমাত্র সেই কর্তৃপক্ষই রায় দিতে পারে যে জ্ঞানে ও মর্যাদায় সবার উপরে। এজন্যই আয়াত দুটি এই ক্রমে বসে আছে।"
          },
          {
            "en": "The first verse comes first because the Record that misses nothing is the knowledge that qualifies its Author to decide. As-Sa'di reads the second as an announcement of the Qur'an's haymanah, its standing watch over the earlier Books: it details and clarifies what had grown confused and disputed among the Children of Israel, so that its telling removed the ambiguity and marked off the right from the matters in question. Knowing and settling are one motion here. Only the One who holds the whole ledger can close the account.",
            "bn": "প্রথম আয়াত আগে আসে, কারণ যে কিতাব কিছুই বাদ দেয় না, সেই জ্ঞানই দেখিয়ে দেয়, যিনি এ কিতাব লিখেছেন, ফয়সালার অধিকার তাঁরই। সা'দী দ্বিতীয় আয়াতকে পড়েন কুরআনের হাইমানার ঘোষণা হিসেবে, অর্থাৎ আগের কিতাবগুলোর উপর কুরআনের তত্ত্বাবধায়কের মর্যাদা। বানী ইসরাঈলের মধ্যে যা জট পাকিয়ে বিবাদে গড়িয়েছিল, কুরআন তা খুলে খুলে স্পষ্ট করে দেয়। ফলে এর বর্ণনায় অস্পষ্টতা দূর হয়, আর বিতর্কিত বিষয়গুলোর মধ্যে কোনটা সঠিক তা আলাদা হয়ে যায়। এখানে জানা আর ফয়সালা করা একটাই কাজ। পুরো খাতা যাঁর হাতে, কেবল তিনিই হিসাব চুকাতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Most, Not All",
          "bn": "অধিকাংশ, সবটা নয়"
        },
        "p": [
          {
            "en": "The verse says the Qur'an settles akthar, most, of what they differ over, and not all. At-Tabari and al-Muyassar read it plainly as the truth in most of the things they had disputed. Al-Baghawi names the field those things belong to: most of what they differ over of the matter of religion, min amr ad-dīn. The reading stays with questions of religious weight. On the strength of these commentators, the verse does not claim to arbitrate every trivial disagreement a people ever had; it claims the ones that decide their faith.",
            "bn": "আয়াত বলছে, কুরআন তাদের মতভেদের আকসার, মানে অধিকাংশ মীমাংসা করে, সবটা নয়। তাবারী আর মুয়াসসার সোজাভাবেই অর্থ করেন: তারা যেসব বিষয়ে বিবাদ করেছিল, তার বেশিরভাগের সত্য। বাগাভী বলে দেন, এই বিষয়গুলো কোন ক্ষেত্রের: তাদের মতভেদের অধিকাংশ দ্বীনের ব্যাপারে, মিন আমরিদ্দীন। অর্থাৎ এখানে কথা হচ্ছে দ্বীনি গুরুত্বের প্রশ্ন নিয়ে। এই তাফসীরকারদের কথা অনুযায়ী, আয়াতটি কোনো জাতির সব তুচ্ছ মতভেদ মেটানোর দাবি করে না। দাবি করে কেবল সেগুলোর, যেগুলোর উপর তাদের ঈমানের ফয়সালা নির্ভর করে।"
          },
          {
            "en": "Al-Qurtubi describes the state the verse spoke into. They had differed in so many things, he says, that some of them cursed others, and the verse came down over that. Its meaning, he adds, is that the Qur'an makes plain to them what they differed over if they would take it, including what they had altered of the Torah and the Gospel and the rulings that had dropped out of their books. Al-Kalbi, cited by al-Baghawi, paints the same scene: the People of the Book had split into parties, each attacking the other, and the Qur'an came to clarify what divided them.",
            "bn": "কুরতুবী বর্ণনা করেন কোন পরিস্থিতিতে আয়াতটি নেমেছিল। তিনি বলেন, তারা এত বিষয়ে মতভেদ করেছিল যে একদল আরেক দলকে অভিশাপ দিত, আর তারই প্রেক্ষিতে আয়াত নাজিল হয়। তিনি যোগ করেন, এর অর্থ হলো কুরআন তাদের মতভেদের বিষয়গুলো স্পষ্ট করে দেয় যদি তারা তা গ্রহণ করত। এর মধ্যে আছে তাওরাত ও ইঞ্জিলের যা তারা বদলে ফেলেছিল আর তাদের কিতাব থেকে যেসব বিধান ঝরে গিয়েছিল। বাগাভীর উদ্ধৃত কালবী একই দৃশ্য আঁকেন: আহলে কিতাব নানা দলে ভাগ হয়ে একে অপরকে আক্রমণ করছিল, আর কুরআন এল তাদের বিভক্তির বিষয়গুলো স্পষ্ট করতে।"
          },
          {
            "en": "That the claim is most, not all, is itself a kind of precision. A book promising to resolve literally every difference would overreach, and overreach is the mark of a false witness rather than a truthful witness. The Qur'an's claim is measured: it speaks the deciding word where faith turns on it, and leaves the rest where it lies. For the reader the restraint is a lesson by itself. Truth does not need to win every argument in the room to be trusted on the few that actually matter, and a voice that insists on winning all of them is usually not after truth at all.",
            "bn": "দাবিটা যে অধিকাংশ, সবটা নয়, এটাও এক ধরনের নিখুঁততা। যে কিতাব আক্ষরিক অর্থে প্রতিটি মতভেদ মেটানোর প্রতিশ্রুতি দেয়, সে সীমা ছাড়িয়ে যেত। আর সীমা ছাড়ানো মিথ্যা সাক্ষীর লক্ষণ, সত্য সাক্ষীর নয়। কুরআনের দাবি মাপা: যেখানে ঈমান এর উপর নির্ভর করে, সেখানে সে চূড়ান্ত কথাটা বলে, আর বাকিটা যেখানে আছে সেখানেই থাকতে দেয়। পাঠকের জন্য এই সংযম নিজেই একটা শিক্ষা। যে অল্প কটা বিষয় সত্যিই গুরুত্বপূর্ণ, সেগুলোতে আস্থা পেতে সত্যকে আসরের প্রতিটি তর্কে জিততে হয় না। আর যে কণ্ঠ সব তর্কেই জিততে চায়, সে সাধারণত সত্যের খোঁজে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Middle Word on ʿĪsā",
          "bn": "ঈসা (আঃ) প্রসঙ্গে মধ্যপন্থী কথা"
        },
        "p": [
          {
            "en": "Both at-Tabari and Ibn Kathir give the clearest single example of the disputes the Qur'an settled: ʿĪsā (AS). The Children of Israel had split sharply over him. Ibn Kathir describes two opposite errors in that old argument, a denial on one side and an overstatement on the other, each pulling away from the centre. Into that, he says, the Qur'an came with the just middle word, the true and balanced statement: that ʿĪsā (AS) is a servant among the servants of Allah, and one of His noble prophets and messengers, peace be upon him.",
            "bn": "তাবারী আর ইবন কাসীর দুজনেই কুরআনের মীমাংসা করা বিবাদগুলোর সবচেয়ে স্পষ্ট উদাহরণ হিসেবে আনেন ঈসা (আঃ)-এর প্রসঙ্গ। বনী ইসরাঈল তাঁকে নিয়ে তীব্রভাবে দুই ভাগ হয়ে গিয়েছিল। ইবন কাসীর সেই পুরোনো বিবাদে দুটি উল্টো ভুলের কথা বলেন: একদিকে অস্বীকার, অন্যদিকে বাড়াবাড়ি। দুটোই মাঝখান থেকে দূরে টেনে নেয়। তিনি বলেন, এর মধ্যেই কুরআন এল ইনসাফের মাঝামাঝি কথা নিয়ে, সত্য ও ভারসাম্যপূর্ণ কথা: ঈসা (আঃ) আল্লাহর বান্দাদের মধ্যে একজন বান্দা, আর তাঁর সম্মানিত নবী ও রাসূলদের একজন, তাঁর উপর শান্তি বর্ষিত হোক।"
          },
          {
            "en": "Ibn Kathir points to 19:34 for that very verdict, where the Qur'an says, 'That is ʿĪsā, son of Maryam, the word of truth about which they are in doubt.' The pattern is worth carrying away. The Qur'an's way with a heated dispute is not to side with whoever shouts loudest, nor to split the difference for the sake of peace. It names the balanced truth, the one that honours the prophet fully without raising him past the rank Allah gave him. The deciding word is not the middle of the two camps; it is the truth both camps had left.",
            "bn": "ঠিক এই রায়ের জন্য ইবন কাসীর ১৯:৩৪ আয়াত দেখান, যেখানে কুরআন বলে, ‘এই হলো মারইয়ামের পুত্র ঈসা, সত্য কথা, যে বিষয়ে তারা সন্দেহ করছে।’ এখান থেকে একটা ধারা শিখে নেওয়ার মতো। উত্তপ্ত বিবাদে কুরআন যে সবচেয়ে জোরে চেঁচায় তার পক্ষ নেয় না, আবার শান্তির খাতিরে দুই পক্ষের মাঝামাঝি একটা রফাও করে না। কুরআন ভারসাম্যপূর্ণ সত্যটা বলে দেয়: নবীকে পুরো সম্মান দেয়, কিন্তু আল্লাহর দেওয়া মর্যাদার উপরে তোলে না। ফয়সালার কথাটা দুই দলের মাঝখানের কোনো বিন্দু নয়। এ সেই সত্য, যা দুই দলই ছেড়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant Against a People",
          "bn": "কোনো জাতির বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse is about a book settling a question of doctrine; it is not a verdict handed down on a people. It says the Qur'an clarifies most of what was disputed. It licenses nothing: no contempt, no suspicion, no hostility toward Jews or Christians, and nothing against any living person or community today. The commentators' talk of denial and overstatement describes positions taken in an old argument over scripture, not a permission to treat a present neighbour as an enemy. To read it as such is to turn a verse about truth into an excuse for harm.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতের বিষয় হলো কিতাব কীভাবে আকীদার প্রশ্নের মীমাংসা করে; কোনো জাতির বিরুদ্ধে রায় দেওয়া এর বিষয় নয়। আয়াত বলছে, মানুষ যেসব বিষয়ে মতভেদ করেছে তার বেশির ভাগ কুরআন স্পষ্ট করে দেয়। আয়াতটি কোনো কিছুরই ছাড়পত্র দেয় না: ইহুদি বা খ্রিস্টানদের প্রতি অবজ্ঞা নয়, সন্দেহ নয়, শত্রুতা নয়, আর আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধেও কিছু নয়। তাফসীরকারেরা অস্বীকার আর বাড়াবাড়ির যে কথা বলেছেন, তা কিতাব নিয়ে এক পুরোনো বিতর্কে নেওয়া অবস্থানের বর্ণনা। আজকের প্রতিবেশীকে শত্রু ভাবার অনুমতি তা নয়। আয়াতটিকে সেভাবে পড়া মানে সত্যের কথা বলা একটি আয়াতকে ক্ষতি করার অজুহাত বানিয়ে ফেলা।"
          },
          {
            "en": "So the verse turns back on whoever holds it. The arc of the passage moves on from here to the believers and to Allah's own judgement between people, but that is the ground of the verses that follow (27:77 and 27:78), not of these two. What these two leave with the reader is narrower and more personal. The Qur'an comes from the One whose Record holds every hidden thing, and it is able to decide. So what am I still disputing that it has already settled, and will I let the Author of the Record close the account, or keep arguing my side of it?",
            "bn": "তাই যে এ আয়াত হাতে নেয়, আয়াতটি শেষে তার দিকেই ফেরে। অনুচ্ছেদটি এখান থেকে এগিয়ে যায় মুমিনদের কথায় আর মানুষের মাঝে আল্লাহর নিজের ফয়সালার কথায়। তবে সেটা পরের আয়াতগুলোর (২৭:৭৭ ও ২৭:৭৮) বিষয়, এই দুটির নয়। এই দুই আয়াত পাঠকের হাতে যা দিয়ে যায়, তা আরও সরু, আরও ব্যক্তিগত। কুরআন এসেছে তাঁর কাছ থেকে, যাঁর কিতাবে প্রতিটি গোপন বিষয় লেখা আছে, আর কুরআন ফয়সালা করতে সক্ষম। তাহলে কুরআন যা আগেই মিটিয়ে দিয়েছে, এমন কী নিয়ে আমি এখনো তর্ক করে যাচ্ছি? যিনি সেই কিতাব লিখে রেখেছেন, আমি কি তাঁকে হিসাবটা চুকিয়ে দিতে দেব, নাকি নিজের পক্ষ নিয়ে তর্ক চালিয়েই যাব?"
          }
        ]
      }
    ]
  },
  "27:78": {
    "sections": [
      {
        "h": {
          "en": "After the Book Has Spoken",
          "bn": "কিতাব বলার পর"
        },
        "p": [
          {
            "en": "Inna rabbaka yaqdi baynahum bi-hukmihi, wa huwa al-'Azizu al-'Alim: indeed, your Lord will judge between them by His judgement, and He is the Mighty, the Knowing. Two verses earlier the subject was a book: in 27:76 this Qur'an relates to the Children of Israel most of what they differ over, and in 27:77 it is guidance and mercy for the believers. Here the subject of the sentence changes, from inna hadha al-Qur'ana, indeed this Qur'an, to inna rabbaka, indeed your Lord.",
            "bn": "ইন্না রাব্বাকা ইয়াকদী বাইনাহুম বিহুকমিহী, ওয়া হুওয়াল আযীযুল আলীম: তোমার প্রতিপালক তাঁর বিধান অনুযায়ী তাদের মধ্যে ফয়সালা করে দেবেন, আর তিনি প্রবল পরাক্রান্ত, সর্বজ্ঞানের অধিকারী। দুই আয়াত আগে কথা চলছিল একটি কিতাব নিয়ে। ২৭:৭৬ আয়াত বলেছে, বানী ইসরাঈল যেসব বিষয়ে মতভেদ করে, এই কুরআন তার বেশিরভাগই তাদের কাছে বর্ণনা করে। ২৭:৭৭ বলেছে, মুমিনদের জন্য তা হিদায়াত ও রহমত। এবার বাক্যের কর্তা বদলে যায়। সেখানে ছিল ইন্না হাযাল কুরআন, নিশ্চয় এই কুরআন। এখানে ইন্না রাব্বাকা, নিশ্চয় তোমার প্রতিপালক।"
          },
          {
            "en": "Read in order, the verses share out the work. The word akthar, most, in 27:76 left a remainder, and this verse says who holds it: what the telling does not settle, the Lord who sent the book will decide. That is a reading of the sequence, not a line any commentator here writes, though three of them name the 'them' as the Children of Israel. The 'your' is singular, addressed to the Prophet ﷺ.",
            "bn": "আয়াতগুলো পরপর পড়লে কাজটা যেন ভাগ হয়ে যায়। ২৭:৭৬ আয়াতের আকসার, অর্থাৎ বেশিরভাগ, শব্দটি কিছু বাকি রেখে গিয়েছিল। এ আয়াত জানিয়ে দেয় সেই বাকিটুকু কার হাতে। কিতাবের বর্ণনায় যার মীমাংসা হয়নি, কিতাব যিনি পাঠিয়েছেন সেই প্রতিপালকই তার ফয়সালা করবেন। এটা আয়াতের ক্রম থেকে আমাদের পড়া, এখানকার কোনো তাফসীরকার ঠিক এ কথা লেখেননি। তবে তাঁদের তিনজন এ আয়াতের 'তাদের' বলতে স্পষ্ট করেই বানী ইসরাঈলকে বোঝান। আর 'তোমার' সম্বোধনটি একবচন, বলা হচ্ছে নবী ﷺ-কে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Parties Left Unnamed",
          "bn": "নামহীন পক্ষগুলো"
        },
        "p": [
          {
            "en": "Baynahum, between them, carries no name, and the commentators draw its circle at different widths. At-Tabari: between al-mukhtalifin min Bani Isra'il, those of the Children of Israel who differ. Al-Qurtubi says the same and adds the field: in what they differed over. Al-Muyassar keeps the Children of Israel and widens the circle with one word, wa-ghayrihim, and others. Al-Baghawi names no people at all: bayna al-mukhtalifin fi ad-din, between those who differ in religion.",
            "bn": "বাইনাহুম, তাদের মধ্যে। শব্দটিতে কারও নাম নেই, আর তাফসীরকারেরা এর বৃত্ত আঁকেন ভিন্ন ভিন্ন মাপে। তাবারীর কাছে এরা আল-মুখতালিফীনা মিন বানী ইসরাঈল, বানী ইসরাঈলের মধ্যে যারা মতভেদ করেছে। কুরতুবীও একই কথা বলেন, সঙ্গে বিষয়টাও জুড়ে দেন: তারা যা নিয়ে মতভেদ করেছে, তাতে। মুয়াসসার বানী ইসরাঈলকে রেখেই একটি শব্দে বৃত্তটা বড় করে দেয়: ওয়া গাইরিহিম, এবং অন্যরাও। বাগাভী কোনো জাতির নামই নেন না: বাইনাল মুখতালিফীনা ফিদ্দীন, দ্বীনের ব্যাপারে যারা মতভেদ করে তাদের মধ্যে।"
          },
          {
            "en": "As-Sa'di keeps the frame general: Allah will separate between the parties and judge between those who differ, with no people named. Even at-Tabari widens his circle when he reaches the two names: the Lord is Mighty in His vengeance on whoever is in falsehood among them, wa-min ghayrihim, and among others. So the pronoun looks back first to the people of 27:76, and several commentators let the principle run past them to all who differ over religion. Ibn Kathir names no parties; his note concerns the time.",
            "bn": "সা'দী কথাটা শুরু থেকেই সাধারণ রাখেন: আল্লাহ পক্ষগুলোর মধ্যে বিচ্ছেদ টানবেন, মতভেদকারীদের মধ্যে রায় দেবেন। কোনো জাতির নাম তিনি নেন না। তাবারীও আল্লাহর দুই নামের ব্যাখ্যায় পৌঁছে বৃত্তটা বাড়িয়ে দেন। তিনি বলেন, তোমার রব পরাক্রান্ত, তাদের মধ্যে যে বাতিলের উপর আছে তার থেকে প্রতিশোধ নেওয়ায়, ওয়া মিন গাইরিহিম, আর অন্যদের মধ্যেও। তাহলে সর্বনামটি প্রথমে ফিরে তাকায় ২৭:৭৬ আয়াতের মানুষদের দিকে। তারপর কয়েকজন তাফসীরকার মূলনীতিটাকে তাদের ছাড়িয়ে দ্বীন নিয়ে মতভেদকারী সবার কাছে পৌঁছে দেন। ইবন কাসীর কোনো পক্ষের নাম নেন না, তাঁর মনোযোগ সময়ের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Verdict Falls",
          "bn": "রায় নামবে কখন"
        },
        "p": [
          {
            "en": "When does the judging happen? Ibn Kathir answers with yawm al-qiyamah, and the abridged English keeps it: meaning, on the Day of Resurrection. Al-Baghawi writes the same words. Al-Qurtubi gives it as his first reading: He judges between the Children of Israel in what they differed over fi al-akhirah, in the Hereafter, requiting whoever was in the right and whoever was in falsehood. On this reading the verse points to a court that has not yet sat, where every question still open now will be heard.",
            "bn": "ফয়সালাটা হবে কখন? ইবন কাসীরের জবাব: ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন। সংক্ষিপ্ত ইংরেজি সংস্করণেও কথাটা তেমনই আছে। বাগাভীও ওই একই শব্দ লেখেন। কুরতুবী এটিকে প্রথম মত হিসেবে আনেন: বানী ইসরাঈল যা নিয়ে মতভেদ করেছে, ফিল আখিরাহ, আখিরাতে আল্লাহ তাতে তাদের মধ্যে ফয়সালা করবেন। যে হকের উপর ছিল আর যে বাতিলের উপর, দুজনকেই তিনি প্রতিদান দেবেন। এ পাঠে আয়াতটি এমন এক আদালতের দিকে ইশারা করে, যা এখনো বসেনি। আজ যত প্রশ্ন খোলা পড়ে আছে, সবগুলোর শুনানি হবে সেখানে।"
          },
          {
            "en": "Al-Qurtubi then adds a second view, introduced with qila, it is said: He judges between them in this world, fa-yuzhiru ma harrafuhu, by bringing into the open what they had altered. On that view the judging is a disclosure made here, close to the telling of 27:76. At-Tabari names no time; he describes the judgement and its outcome, not its date. Yaqdi is an imperfect verb, the form Arabic uses for present and future alike, so grammar alone does not close the question. Al-Qurtubi keeps both views, and so does this page.",
            "bn": "তারপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন: আল্লাহ দুনিয়াতেই তাদের মধ্যে ফয়সালা করেন, ফা-ইউযহিরু মা হাররাফূহু, তারা যা বিকৃত করেছিল তা প্রকাশ করে দিয়ে। এ মতে ফয়সালা মানে এখানেই সত্য উন্মোচন, যা ২৭:৭৬ আয়াতের বর্ণনার কাছাকাছি। তাবারী কোনো সময়ের কথা বলেন না। তিনি ফয়সালা আর তার ফলাফল বর্ণনা করেন, তারিখ নয়। ইয়াকদী ক্রিয়াটি মুদারি', আরবিতে এ রূপ বর্তমান আর ভবিষ্যৎ দুই কালেই চলে। তাই শুধু ব্যাকরণ দিয়ে প্রশ্নটার মীমাংসা হয় না। কুরতুবী দুটি মতই রেখে দিয়েছেন, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "By a Ruling Wholly His",
          "bn": "রায়টা পুরোপুরি তাঁর"
        },
        "p": [
          {
            "en": "Bi-hukmihi, by His judgement. The possessive carries weight: the verdict is not borrowed from either side's case, nor from the larger party or the louder voice. Al-Baghawi calls it bi-hukmihi al-haqq, His true judgement. As-Sa'di describes it twice over: bi-hukmihi al-'adl wa-qada'ihi al-qist, by His just judgement and His equitable decree. The verse already joins two words, yaqdi and hukm, to decide and to judge, and as-Sa'di's gloss keeps both, a hukm that is just and a qada' that is fair.",
            "bn": "বিহুকমিহী, তাঁর বিধান অনুযায়ী। এই 'তাঁর' শব্দটার ওজন আছে। রায়টা কোনো পক্ষের যুক্তি থেকে ধার করা হবে না। কোন দলে লোক বেশি, কার গলা বেশি উঁচু, তা দেখেও হবে না। বাগাভী একে বলেন বিহুকমিহিল হাক্ক, তাঁর সত্য বিধানে। সা'দী দুইভাবে বলেন: বিহুকমিহিল আদলি ওয়া কাদাইহিল কিস্ত, তাঁর ন্যায়সঙ্গত বিধানে আর তাঁর ইনসাফপূর্ণ ফয়সালায়। আয়াত নিজেই দুটি শব্দ পাশাপাশি রেখেছে, ইয়াকদী আর হুকম, মীমাংসা করা আর বিধান দেওয়া। সা'দীর ব্যাখ্যাও দুটিকেই ধরে রাখে: ন্যায়ের হুকম, ইনসাফের কাদা।"
          },
          {
            "en": "At-Tabari and al-Muyassar describe the judgement by what it does. He takes vengeance on al-mubtil, whoever is in falsehood, and rewards al-muhsin, whoever did good; at-Tabari adds that this doer of good is al-muhiqq, in the right, and is given his due reward. Al-Qurtubi puts it in a single clause: He requites both the man in the right and the man in falsehood. So the judgement does not end at a finding. Both sides meet its consequences, each by what his place in the dispute has earned.",
            "bn": "তাবারী আর মুয়াসসার রায়টা বোঝান তার কাজ দিয়ে। আল-মুবতিল, অর্থাৎ যে বাতিলের উপর আছে, তার থেকে তিনি প্রতিশোধ নেবেন। আর আল-মুহসিন, অর্থাৎ যে সৎকর্ম করেছে, তাকে প্রতিদান দেবেন। তাবারী যোগ করেন, এই সৎকর্মশীল আল-মুহিক্ক, হকের উপর আছে, আর সে তার প্রাপ্য প্রতিদান পাবে। কুরতুবী কথাটা এক বাক্যেই সারেন: হকপন্থী আর বাতিলপন্থী, দুজনকেই তিনি প্রতিদান দেবেন। তাই এ ফয়সালা কে ঠিক তা ঘোষণা করেই থেমে যায় না। দুই পক্ষই এর ফল ভোগ করবে, বিবাদে যার যে অবস্থান ছিল, সে অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Proof Lies Hidden",
          "bn": "প্রমাণ যখন আড়ালে"
        },
        "p": [
          {
            "en": "As-Sa'di adds a line the others lack. Matters may become mushtabih, unclear, among those who differ in this world, he writes, li-khafa' ad-dalil aw li-ba'd al-maqasid, because the proof is hidden or for certain purposes; yet Allah will make plain in them al-haqq al-mutabiq li-l-waqi', the truth that matches what really is, when He judges. The first cause is honest: the evidence was hard to see. The second he leaves brief; beside his later words on the aims behind what the differing say, it most naturally means their own purposes, though he does not spell it out.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা অন্যদের কাছে নেই। তিনি লেখেন, দুনিয়াতে মতভেদকারীদের মধ্যে বিষয়গুলো মুশতাবিহ, অর্থাৎ অস্পষ্ট হয়ে যেতে পারে, লিখাফাইদ দালীলি আও লিবা'দিল মাকাসিদ, প্রমাণ আড়ালে থাকার কারণে, কিংবা কোনো কোনো উদ্দেশ্যের কারণে। তবু আল্লাহ যখন ফয়সালা করবেন, তখন তাতে স্পষ্ট করে দেবেন আল-হাক্কাল মুতাবিকা লিল ওয়াকি', সেই সত্য যা বাস্তবের সঙ্গে হুবহু মেলে। প্রথম কারণে কোনো অসততা নেই, প্রমাণটাই চোখে পড়া কঠিন ছিল। দ্বিতীয়টি তিনি সংক্ষেপে রাখেন। মতভেদকারীদের কথার পেছনের লক্ষ্য নিয়ে তিনি পরে যা বলেন, তার পাশে রাখলে এর স্বাভাবিক অর্থ দাঁড়ায় তাদের নিজেদের উদ্দেশ্য। যদিও তিনি তা খুলে বলেননি।"
          },
          {
            "en": "No commentator here attaches a hadith to this verse. A general narration, Sahih al-Bukhari (7169), gives the human side: the Prophet ﷺ said, \"I am only a human being, and you people (opponents) come to me with your cases; and it may be that one of you can present his case eloquently in a more convincing way than the other, and I give my verdict according to what I hear. So if ever I judge (by error) and give the right of a brother to his other (brother) then he (the latter) should not take it, for I am giving him only a piece of Fire.\"",
            "bn": "এখানকার কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেননি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, ছবির মানবিক দিকটা দেখায়। সহীহ বুখারীতে (৭১৬৯) আছে, নবী ﷺ বলেছেন: \"আমি তো একজন মানুষ মাত্র। তোমরা তোমাদের বিবাদ নিয়ে আমার কাছে আসো। হতে পারে তোমাদের একজন নিজের যুক্তি অন্যজনের চেয়ে বেশি গুছিয়ে বলতে পারে, আর আমি যা শুনি সে অনুযায়ী ফয়সালা করি। তাই আমি যদি কাউকে তার ভাইয়ের হক থেকে কিছু দিয়ে ফয়সালা করি, সে যেন তা না নেয়। কেননা আমি তো তাকে আগুনের একটা টুকরাই কেটে দিচ্ছি।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "In this report from Umm Salamah (RA), the Prophet ﷺ names what any human verdict rests on: what is heard. The more eloquent party may carry a case, yet a verdict won that way gives the winner nothing that is truly his. As-Sa'di's phrase describes the other kind of verdict. Allah's judgement does not rest on who argued better; it matches what really is, and a party whose proof stayed hidden loses nothing by that when He judges.",
            "bn": "উম্মু সালামা (রাঃ)-এর এই বর্ণনায় নবী ﷺ বলে দেন, মানুষের রায় দাঁড়িয়ে থাকে শোনা কথার উপর। যে বেশি গুছিয়ে বলতে পারে, মামলা তার দিকে যেতে পারে। তবু এভাবে জেতা রায় বিজয়ীকে এমন কিছু দেয় না, যা সত্যিই তার। সা'দীর কথা ঠিক অন্য ধরনের রায়ের ছবি আঁকে। কে কত ভালো যুক্তি দিল, আল্লাহর ফয়সালা তার উপর নির্ভর করে না। তা মেলে বাস্তবের সঙ্গে। যার প্রমাণ আড়ালে রয়ে গেছে, আল্লাহ যখন ফয়সালা করবেন, সে কারণে তার কিছুই হারাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty, So It Stands",
          "bn": "পরাক্রান্ত, তাই রায় টেকে"
        },
        "p": [
          {
            "en": "The verse closes on two names, and every commentator here glosses both. Al-'Aziz first. Ibn Kathir: fi intiqamihi, in His vengeance. At-Tabari: no one can stop Him from taking vengeance when He takes it. Al-Muyassar: al-ghalib, the Prevailing, fa-la yuraddu qada'uhu, so His decree is not turned back. Al-Baghawi: al-mani', the unassailable, so no command of His is refused; al-Qurtubi joins the two, al-mani' al-ghalib, whose command is not turned back. As-Sa'di: He who subdued creation, so that they yielded to Him.",
            "bn": "আয়াতটি শেষ হয় আল্লাহর দুটি নামে, আর এখানকার প্রত্যেক তাফসীরকার দুটিরই ব্যাখ্যা দেন। প্রথমে আল-আযীয। ইবন কাসীর: ফী ইনতিকামিহী, তাঁর প্রতিশোধ গ্রহণে। তাবারী: তিনি যখন প্রতিশোধ নেন, কেউ তাঁকে ঠেকাতে পারে না। মুয়াসসার: আল-গালিব, সবার উপর বিজয়ী, ফালা ইউরাদ্দু কাদাউহু, তাই তাঁর ফয়সালা ফেরানো যায় না। বাগাভী: আল-মানী', যাঁর নাগাল কেউ পায় না, তাই তাঁর কোনো আদেশ ফিরিয়ে দেওয়া যায় না। কুরতুবী দুটিকে একসঙ্গে রাখেন: আল-মানী'উল গালিব, যাঁর আদেশ ফেরানো যায় না। সা'দী: যিনি সৃষ্টিকুলকে বশে এনেছেন, ফলে তারা তাঁর সামনে মাথা নুইয়েছে।"
          },
          {
            "en": "In a passage about disputes, that is the might that matters. Human verdicts are appealed, evaded, outlived or ignored, and a losing side can wait for another court or another generation. These glosses close those doors in turn. No one stops Him, His decree is not turned back, His command is not refused. What the differing parties never settled among themselves will be settled, and it will stand.",
            "bn": "বিবাদের প্রসঙ্গে এই পরাক্রমই আসল কথা। মানুষের রায়ের বিরুদ্ধে আপিল হয়। কেউ রায় এড়িয়ে যায়, কেউ বিচারকের চেয়ে বেশি দিন বাঁচে, কেউ সোজা অগ্রাহ্য করে। হেরে যাওয়া পক্ষ অপেক্ষা করতে পারে অন্য আদালতের, অন্য প্রজন্মের। তাফসীরকারদের এসব ব্যাখ্যা দরজাগুলো একে একে বন্ধ করে দেয়। কেউ তাঁকে ঠেকাতে পারে না, তাঁর ফয়সালা ফেরানো যায় না, তাঁর আদেশ প্রত্যাখ্যান করা যায় না। মতভেদকারীরা নিজেরা যার মীমাংসা কখনো করতে পারেনি, তার মীমাংসা হবেই, আর তা টিকে থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing Where Words Come From",
          "bn": "কথার উৎস যিনি জানেন"
        },
        "p": [
          {
            "en": "Then al-'Alim, the Knowing. Ibn Kathir: bi-af'al 'ibadihi wa-aqwalihim, of His servants' deeds and words; the abridged English has Who knows all that His servants do and say. Al-Muyassar: fa-la yaltabisu 'alayhi haqqun bi-batil, no truth is confused for Him with falsehood. Al-Baghawi: of their states, so nothing is hidden from Him; al-Qurtubi: He from whom nothing is hidden. At-Tabari makes it particular: He knows who among these differing people was in the right and doing good in what they differed over, and who, among others too, was in falsehood and astray from guidance.",
            "bn": "তারপর আল-আলীম, সর্বজ্ঞ। ইবন কাসীর: বিআফআলি ইবাদিহী ওয়া আকওয়ালিহিম, তাঁর বান্দাদের কাজ ও কথা সম্পর্কে। সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: তাঁর বান্দারা যা করে আর যা বলে, তিনি সব জানেন। মুয়াসসার: ফালা ইয়ালতাবিসু আলাইহি হাক্কুন বিবাতিল, তাঁর কাছে কোনো হক বাতিলের সঙ্গে গুলিয়ে যায় না। বাগাভী: তাদের অবস্থা সম্পর্কে, তাঁর কাছে কিছুই গোপন নয়। কুরতুবী: যাঁর কাছে কোনো কিছুই লুকানো নেই। তাবারী কথাটা নির্দিষ্ট করেন। এই মতভেদকারীদের মধ্যে মতভেদের বিষয়ে কে হকের উপর ছিল আর সৎকর্ম করেছে, তিনি জানেন। অন্যদের মধ্যেও কে বাতিলের উপর ছিল আর হিদায়াত থেকে বিপথে গেছে, তাও জানেন।"
          },
          {
            "en": "As-Sa'di goes furthest. Al-'Alim, he says, of all things, and al-'Alim of the words of those who differ: from what they issued, and their ends and aims, wa-sa-yujazi kullan bima 'alimahu fihi, and He will requite each by what He knows of him. The Knower is then the judge of motives and not only of positions. Two people can stand on the same side of a dispute, one because the evidence convinced him and one because the side served him. A listener sees one position. The Judge of this verse sees two people.",
            "bn": "সা'দী সবচেয়ে দূর পর্যন্ত যান। তিনি বলেন, আল্লাহ সব কিছু জানেন, আর জানেন মতভেদকারীদের কথাও: সে কথা কোথা থেকে বেরিয়েছে, তার লক্ষ্য আর উদ্দেশ্য কী। ওয়া সাইউজাযী কুল্লান বিমা আলিমাহু ফীহি, আর প্রত্যেককে তিনি প্রতিদান দেবেন তার ব্যাপারে যা জানেন সে অনুযায়ী। তাহলে সর্বজ্ঞ কেবল অবস্থানের নয়, নিয়তেরও বিচারক। একই বিবাদে দুজন মানুষ একই পক্ষে দাঁড়াতে পারে। একজন দাঁড়িয়েছে, কারণ প্রমাণ তাকে মানিয়েছে। আরেকজন দাঁড়িয়েছে, কারণ পক্ষটা তার কাজে লেগেছে। শ্রোতা দেখে একটি অবস্থান। এ আয়াতের বিচারক দেখেন দুজন মানুষ।"
          },
          {
            "en": "That cuts both ways. It consoles whoever argued honestly and lost the room, for his intent is known. It warns whoever is right on paper, for standing on the correct side to win, to belong or to wound is not the same as being in the right. The two names hold the halves together: Knowing, so nothing is misjudged; Mighty, so nothing judged is undone.",
            "bn": "কথাটা দুই দিকেই কাটে। যে সৎভাবে যুক্তি দিয়েও আসরে হেরে গেছে, তার জন্য এতে সান্ত্বনা, কারণ তার নিয়ত আল্লাহ জানেন। আর যে কাগজে-কলমে ঠিক, তার জন্য এতে সতর্কবার্তা। জেতার জন্য, দলে থাকার জন্য, কিংবা কাউকে আঘাত করার জন্য সঠিক পক্ষে দাঁড়ানো আর সত্যিই হকের উপর থাকা এক কথা নয়। দুটি নাম এই দুই দিককে একসঙ্গে ধরে রাখে। তিনি সর্বজ্ঞ, তাই কোনো কিছুর বিচার ভুল হয় না। তিনি পরাক্রান্ত, তাই যার বিচার হলো, তা আর উল্টানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Seat for Us",
          "bn": "এ আসন আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. At-Tabari, al-Qurtubi and al-Muyassar read the 'them' as the Children of Israel, whom Ibn Kathir's grouped commentary calls the bearers of the Torah and the Gospel, and al-Muyassar adds others with them. The verse describes a judgement that is Allah's alone, made by His own judgement at the time He has set. It licenses no verdict, from any reader, on Jews, Christians or any person or community living today, and it invites no one to sit in that judgement on His behalf. Pronouncing the final standing of others takes a seat this verse reserves for Him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারী, কুরতুবী আর মুয়াসসার আয়াতের 'তাদের' বলতে বানী ইসরাঈলকে বোঝেন। ইবন কাসীরের সম্মিলিত ব্যাখ্যায় তারা তাওরাত ও ইঞ্জিলের বাহক। মুয়াসসার তাদের সঙ্গে অন্যদেরও যোগ করে। আয়াতটি এমন এক ফয়সালার কথা বলে, যা কেবল আল্লাহর, তাঁর নিজের বিধানে, তাঁর ঠিক করা সময়ে। কোনো পাঠককে এ আয়াত ইহুদি, খ্রিস্টান বা আজ বেঁচে থাকা কোনো মানুষ কিংবা সম্প্রদায়ের উপর রায় দেওয়ার অনুমতি দেয় না। তাঁর হয়ে সেই বিচারের আসনে বসতেও কাউকে ডাকে না। অন্যদের চূড়ান্ত পরিণতি ঘোষণা করা মানে সেই আসনে বসা, যা এ আয়াত কেবল আল্লাহর জন্য রেখেছে।"
          },
          {
            "en": "The passage itself shows where a believer stands. Its 'your Lord' is said to the Prophet ﷺ, and the next verse tells him what to do with it: fa-tawakkal 'ala Allah, innaka 'ala al-haqqi al-mubin, so rely upon Allah; indeed, you are upon the clear truth (27:79). The one on the clear truth is told to rely on Allah, and the final verdict between the disputing parties stays with his Lord. A believer's part in a dispute over religion is to say the truth as clearly as he can, and then to leave the last word where the verse leaves it.",
            "bn": "গোটা অংশটাই দেখিয়ে দেয় একজন মুমিন কোথায় দাঁড়ান। 'তোমার প্রতিপালক' কথাটি নবী ﷺ-কে বলা, আর পরের আয়াত তাঁকে জানিয়ে দেয় এরপর কী করতে হবে: ফাতাওয়াক্কাল আলাল্লাহ, ইন্নাকা আলাল হাক্কিল মুবীন, কাজেই তুমি আল্লাহর উপর নির্ভর কর, তুমি তো সুস্পষ্ট সত্যের উপর আছ (২৭:৭৯)। যিনি সুস্পষ্ট সত্যের উপর আছেন, তাঁকেও বলা হলো আল্লাহর উপর নির্ভর করতে। বিবদমান পক্ষগুলোর চূড়ান্ত রায় রইল তাঁর রবের হাতেই। দ্বীন নিয়ে বিবাদে একজন মুমিনের কাজ যতটা পারা যায় স্পষ্ট করে সত্য বলা। তারপর শেষ কথাটা সেখানেই ছেড়ে দেওয়া, যেখানে আয়াত তা ছেড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer for the Meantime",
          "bn": "অপেক্ষার সময়ের দোয়া"
        },
        "p": [
          {
            "en": "A second general narration, also not attached to this verse, shows what to do while the verdict waits. In Sahih Muslim (770), A'isha (RA) describes how the Prophet ﷺ opened his prayer when he rose at night: \"O Allah, Lord of Gabriel, and Michael, and Israfil, the Creator of the heavens and the earth, Who knowest the unseen and the seen; Thou decidest amongst Thy servants concerning their differences. Guide me with Thy permission in the divergent views (which the people) hold about Truth, for it is Thou Who guidest whom Thou wilt to the Straight Path.\"",
            "bn": "আরেকটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, দেখায় রায় আসা পর্যন্ত কী করতে হয়। সহীহ মুসলিমে (৭৭০) আয়েশা (রাঃ) জানান, নবী ﷺ রাতে উঠে নামায শুরু করতেন এভাবে: \"হে আল্লাহ, জিবরাঈল, মীকাঈল ও ইসরাফীলের রব, আসমান ও যমীনের স্রষ্টা, গায়েব ও প্রকাশ্যের জ্ঞানী। তোমার বান্দারা যে বিষয়ে মতভেদ করত, তুমিই তাদের মধ্যে ফয়সালা কর। যে সত্য নিয়ে মতভেদ হয়েছে, তোমার অনুমতিতে আমাকে সেদিকে পথ দেখাও। নিশ্চয় তুমি যাকে চাও সরল পথে পরিচালিত কর।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The supplication sets the verse's truth beside a request. It tells Allah that He decides between His servants in their differences, which is what 27:78 affirms, and then asks to be guided, with His permission, to the truth in what is disputed. It does not ask to be proved right. That is the posture the verse leaves with its reader: carry the disagreement honestly, seek the truth within it, and leave the last verdict to the Mighty, the Knowing.",
            "bn": "দোয়াটি আয়াতের সত্যের পাশে একটি চাওয়া রাখে। এতে আল্লাহকে বলা হয়, বান্দাদের মতভেদে তিনিই তাদের মধ্যে ফয়সালা করেন, ২৭:৭৮ আয়াতও এ কথাই বলে। তারপর চাওয়া হয়, যা নিয়ে বিবাদ, তার ভেতরের সত্যের দিকে তিনি যেন নিজের অনুমতিতে পথ দেখান। নিজেকে ঠিক প্রমাণ করে দেওয়ার কোনো আরজি এতে নেই। পাঠকের হাতে আয়াতটি এই অবস্থানটাই রেখে যায়: মতভেদটা সততার সঙ্গে বহন করুন, তার ভেতরে সত্য খুঁজুন, আর শেষ রায় ছেড়ে দিন সেই পরাক্রান্ত, সর্বজ্ঞের হাতে।"
          }
        ]
      }
    ]
  },
  "27:80": {
    "sections": [
      {
        "h": {
          "en": "After the Clear Truth",
          "bn": "সুস্পষ্ট সত্যের পরের কথা"
        },
        "p": [
          {
            "en": "Innaka la tusmi'u al-mawta wa la tusmi'u as-summa ad-du'a'a idha wallaw mudbirin: indeed, you cannot make the dead hear, nor make the deaf hear the call when they turn away, retreating. It comes straight after a command. In 27:79 the Prophet ﷺ is told to rely on Allah, for he is upon the clear truth. Ibn Kathir, in the abridged English, reads that command as: put your trust in Allah in all your affairs, and convey the Message of your Lord.",
            "bn": "ইন্নাকা লা তুসমিউল মাওতা ওয়া লা তুসমিউস সুম্মাদ দুআআ ইযা ওয়াল্লাও মুদবিরীন: তুমি মৃতকে শোনাতে পারবে না, আর বধিরকেও ডাক শোনাতে পারবে না, যখন তারা পিঠ ফিরিয়ে চলে যায়। আয়াতটি এসেছে একটি আদেশের ঠিক পরে। ২৭:৭৯ আয়াতে নবী ﷺ-কে বলা হয়েছে আল্লাহর উপর ভরসা করতে, কারণ তিনি সুস্পষ্ট সত্যের উপর আছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আদেশের ব্যাখ্যা দেয় এভাবে: সব কাজে আল্লাহর উপর ভরসা রাখো, আর তোমার রবের বার্তা পৌঁছে দাও।"
          },
          {
            "en": "He then says why that reassurance was needed. You follow manifest truth, he writes, though you are opposed by those who are doomed: the Word of your Lord has been justified against them, so that they will not believe even if all the signs are brought to them. Then he quotes this verse. Read in that order, it explains why trust had to come first: the truth is clear, and still some will not hear it.",
            "bn": "এই আশ্বাস কেন দরকার ছিল, তা-ও তিনি বলেন। তাঁর ভাষায়, তুমি সুস্পষ্ট সত্যের অনুসারী, যদিও ধ্বংসের পথে থাকা লোকেরা তোমার বিরোধিতা করে। তোমার রবের বাণী তাদের ব্যাপারে সত্য হয়ে গেছে, তাই সব নিদর্শন এনে দিলেও তারা ঈমান আনবে না। এরপরই তিনি এ আয়াত উদ্ধৃত করেন। এই ক্রমে পড়লে বোঝা যায়, ভরসার আদেশ কেন আগে এল। সত্য স্পষ্ট, তবু কেউ কেউ তা শুনবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Dead Are",
          "bn": "এখানে মৃত কারা"
        },
        "p": [
          {
            "en": "Al-Qurtubi answers directly: the dead means the disbelievers, because they abandoned reflection, so that they are like the dead, with no feeling and no understanding. Al-Baghawi says the same in two words, ya'ni al-kuffar, meaning the disbelievers. At-Tabari explains it from the inside. You, Muhammad, are not able to make the truth understood by one whose heart Allah has sealed and so caused to die, for Allah has sealed it so that he does not understand it. The Muyassar keeps at-Tabari's wording almost word for word.",
            "bn": "কুরতুবী সরাসরি উত্তর দেন: মৃত মানে কাফিররা, কারণ তারা চিন্তা-ভাবনা ছেড়ে দিয়েছে। ফলে তারা মৃতের মতো, যার অনুভূতি নেই, বোধও নেই। বাগাভী একই কথা বলেন দুই শব্দে: ইয়া'নিল কুফফার, অর্থাৎ কাফিররা। তাবারী বিষয়টা ব্যাখ্যা করেন ভেতর থেকে। হে মুহাম্মাদ, আল্লাহ যার অন্তরে মোহর মেরে তাকে মৃত করে দিয়েছেন, তাকে তুমি সত্য বোঝাতে পারবে না। কারণ আল্লাহ তার অন্তরে মোহর মেরেছেন যাতে সে তা না বোঝে। মুয়াসসার প্রায় হুবহু তাবারীর ভাষাই রেখেছে।"
          },
          {
            "en": "The death here is a state of the heart. Ibn Kathir names its two parts in one line: over their hearts is a covering, and in their ears is the heaviness of disbelief, and that, he says, is why the verse speaks of the dead and the deaf together. Al-Qurtubi then records a second view, introduced with qila, it has been said: that the verse is about those of whom it was known that they would not believe. He sets it down without choosing between the two.",
            "bn": "এখানে মৃত্যু অন্তরের অবস্থা। ইবন কাসীর এক লাইনেই এর দুটি দিক বলে দেন: তাদের অন্তরের উপর পর্দা, আর কানে কুফরের ভার। তাঁর মতে এ কারণেই আয়াতে মৃত আর বধিরের কথা একসঙ্গে এসেছে। কুরতুবী এরপর দ্বিতীয় একটি মত উল্লেখ করেন 'কীলা', অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে। সে মতে আয়াতটি তাদের ব্যাপারে, যাদের সম্পর্কে জানা ছিল যে তারা ঈমান আনবে না। দুই মতের কোনোটিকে তিনি বেছে নেন না, শুধু লিখে রাখেন।"
          },
          {
            "en": "Ma'arif al-Qur'an says these people had lost their sense of direction, and counts three examples across this verse and the next. They were like dead bodies in the matter of accepting truth, unable to take anyone's advice to their advantage; like a deaf man who does not wish to hear and turns his back when someone advises him; and like the blind, who cannot see even when shown the path. The third belongs to 27:81.",
            "bn": "মাআরিফুল কুরআন বলে, এরা দিশা হারিয়েছে। এ আয়াত আর পরের আয়াত মিলিয়ে সে তিনটি উদাহরণ গোনে। সত্য গ্রহণের বেলায় তারা মৃতদেহের মতো, কারও উপদেশ নিজের কাজে লাগাতে পারে না। তারা সেই বধিরের মতো, যে কিছু শুনতেই চায় না, কেউ উপদেশ দিতে এলে পিঠ ফিরিয়ে চলে যায়। আর তারা অন্ধের মতো, পথ দেখিয়ে দিলেও যে দেখতে পায় না। তৃতীয় উদাহরণটি ২৭:৮১ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Sound Without Benefit",
          "bn": "শব্দ পৌঁছায়, উপকার নয়"
        },
        "p": [
          {
            "en": "What exactly is denied? Ibn Kathir's gloss is careful: la tusmi'uhum shay'an yanfa'uhum, you cannot make them hear anything that benefits them. The words of a call can reach a person's ears; what the verse denies is the hearing that does him good. At-Tabari makes the same point through his choice of verb. Where the verse says tusmi', make hear, he writes tufhim, make understand. The failure he describes is not one of sound reaching the ear but of meaning reaching the heart.",
            "bn": "ঠিক কী অস্বীকার করা হচ্ছে? ইবন কাসীরের ব্যাখ্যা এখানে সূক্ষ্ম: লা তুসমিউহুম শাইআন ইয়ানফাউহুম, তুমি তাদের এমন কিছু শোনাতে পারবে না যা তাদের উপকারে আসে। ডাকের শব্দ মানুষের কানে পৌঁছাতে পারে। আয়াত যা অস্বীকার করে, তা হলো এমন শোনা যা তার কল্যাণ করে। তাবারী একই কথা বলেন ক্রিয়া বদলে দিয়ে। আয়াতে আছে তুসমিউ, শোনানো। তিনি লেখেন তুফহিমু, বোঝানো। তাঁর বর্ণনায় ঘাটতিটা কানে আওয়াজ পৌঁছানোয় নয়, অন্তরে অর্থ পৌঁছানোয়।"
          },
          {
            "en": "At-Tabari then lists what turning away looks like. They do not listen to it, because the religion of disbelief has overcome their hearts. They do not incline towards the truth, do not reflect on it, and do not fall silent for the one who speaks it. Instead they turn from it, and reject both speaking of it and listening to it. Nothing on that list is about the ears failing. Each item is something a person chooses to do or not to do.",
            "bn": "মুখ ফিরিয়ে নেওয়া দেখতে কেমন, তাবারী তার একটি তালিকা দেন। তারা তা শোনে না, কারণ কুফরের দ্বীন তাদের অন্তরকে কাবু করে ফেলেছে। তারা সত্যের দিকে কান পাতে না, তা নিয়ে ভাবে না, যে সত্য বলে তার কথায় চুপ করে মন দেয় না। বরং তারা মুখ ফিরিয়ে নেয়, আর সত্যের কথা বলা ও শোনা দুটোই প্রত্যাখ্যান করে। এ তালিকার কোনোটাই কানের অক্ষমতা নয়। প্রতিটি এমন কাজ, যা মানুষ করে বা করে না।"
          },
          {
            "en": "The next verse names the other side. In 27:81, you will only make hear those who believe in Our signs, and so they submit. Ibn Kathir explains them as those who have hearing and insight and will respond: those whose hearing and sight are of benefit to their hearts, and who are humble towards Allah and towards the Message that reaches them through the Messengers. Benefit is again the measure. The ear is the same; what differs is whether the heart behind it is open.",
            "bn": "পরের আয়াত অন্য দিকটার কথা বলে। ২৭:৮১ আয়াতে আছে, তুমি কেবল তাদেরই শোনাতে পারবে, যারা আমার আয়াতে ঈমান আনে, ফলে তারা আত্মসমর্পণ করে। ইবন কাসীর তাদের পরিচয় দেন এভাবে: যাদের শোনার ও দেখার শক্তি আছে, তারাই সাড়া দেবে। তাদের কান আর চোখ অন্তরের উপকারে আসে, আর তারা আল্লাহর সামনে এবং রাসূলদের মুখে আসা বার্তার সামনে বিনয়ী। মাপকাঠি আবারও উপকার। কান একই, পার্থক্য তার পেছনের অন্তর খোলা কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Deaf, and Walking Away",
          "bn": "বধির, তার উপর পিঠ ফেরানো"
        },
        "p": [
          {
            "en": "The second half of the verse adds a condition: idha wallaw mudbirin, when they turn away, retreating. Al-Baghawi glosses mudbirin as mu'ridin, turning aside, and then raises the obvious objection himself. If they are deaf and do not hear, what difference does it make whether they turn away or not? A deaf man facing the speaker hears no more than a deaf man walking off. So why does the verse mention the turning at all?",
            "bn": "আয়াতের দ্বিতীয় অংশে একটি শর্ত যোগ হয়েছে: ইযা ওয়াল্লাও মুদবিরীন, যখন তারা পিঠ ফিরিয়ে চলে যায়। বাগাভী মুদবিরীন শব্দের ব্যাখ্যায় বলেন মু'রিদীন, মুখ ফিরিয়ে নেওয়া লোক। তারপর স্বাভাবিক আপত্তিটা তিনি নিজেই তোলেন। তারা যদি বধিরই হয়, কিছুই না শোনে, তাহলে পিঠ ফেরাক বা না ফেরাক, তাতে কী আসে যায়? বক্তার দিকে মুখ করে থাকা বধির তো হেঁটে চলে যাওয়া বধিরের চেয়ে বেশি শোনে না। তাহলে আয়াতে মুখ ফেরানোর কথা আসছে কেন?"
          },
          {
            "en": "He gives two answers. The first: it is said by way of emphasis and intensification. The second, introduced with qila, it has been said: a deaf man who is present may hear when the voice is raised and understand through gesture, but once he has turned away he neither hears nor understands. He then adds Qatada's comparison: the deaf man, when he has turned his back and you call to him, does not hear, and in the same way the disbeliever does not hear what he is called to of faith.",
            "bn": "তিনি দুটি উত্তর দেন। প্রথমটি: কথাটা এসেছে জোর দেওয়া ও মাত্রা বাড়ানোর জন্য। দ্বিতীয়টি তিনি আনেন 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে। বধির লোক সামনে থাকলে গলা চড়িয়ে বললে হয়তো শুনতে পায়, ইশারায় বুঝতেও পারে। কিন্তু মুখ ফিরিয়ে নিলে সে শোনেও না, বোঝেও না। এরপর তিনি কাতাদার তুলনাটি আনেন: বধির যখন পিঠ ফিরিয়ে চলে যায়, তখন তাকে ডাকলে সে শোনে না। কাফিরও তেমনি, তাকে যে ঈমানের দিকে ডাকা হয়, তা সে শোনে না।"
          },
          {
            "en": "As-Sa'di reads the condition the first way. You cannot make them hear when you call and summon them, and especially when they turn away retreating, for that is more complete in their not being made to hear. The Muyassar puts it as a question: the deaf man does not hear the call while facing you, so how could he hear it once he has turned and walked off? Al-Baghawi ends with the sense of the whole verse: so extreme is their turning away that they are like the dead, beyond being made to hear, and the deaf, who do not hear.",
            "bn": "সা'দী শর্তটিকে প্রথম উত্তরের মতো করে পড়েন। তুমি যখন তাদের ডাকো, আহ্বান করো, তখন তাদের শোনাতে পারো না। বিশেষ করে যখন তারা পিঠ ফিরিয়ে চলে যায়, কারণ তখন না শোনানোটা আরও পূর্ণ হয়। মুয়াসসার কথাটা রাখে প্রশ্নের আকারে: বধির তো সামনে থাকতেই ডাক শোনে না, তাহলে মুখ ফিরিয়ে চলে গেলে কীভাবে শুনবে? বাগাভী তাঁর আলোচনা শেষ করেন গোটা আয়াতের অর্থ বলে। মুখ ফেরানোয় তারা এতটাই বাড়াবাড়ি করে যে তারা সেই মৃতের মতো, যাকে শোনানোর কোনো উপায় নেই, আর সেই বধিরের মতো, যে শোনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb and Its Subject",
          "bn": "ক্রিয়া আর তার কর্তা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both record two readings of the second clause. Al-Qurtubi lists Ibn Muhaysin, Humayd, Ibn Kathir, Ibn Abi Ishaq, and 'Abbas from Abu 'Amr as reading wa la yasma'u, with as-summu in the nominative as its subject: and the deaf do not hear the call. The rest read tusmi'u, from asma'tu, to make hear, with as-summa in the accusative. Al-Baghawi names Ibn Kathir for the first reading, the reciter of that name, and adds that the same holds in Surat ar-Rum.",
            "bn": "দ্বিতীয় বাক্যাংশের দুটি কিরাআত কুরতুবী ও বাগাভী দুজনেই উল্লেখ করেন। কুরতুবী জানান, ইবন মুহাইসিন, হুমাইদ, ইবন কাসীর, ইবন আবী ইসহাক এবং আবূ আমর থেকে আব্বাস পড়েছেন ওয়া লা ইয়াসমাউ, আর আস-সুম্মু পেশযুক্ত, কর্তা হিসেবে। তখন অর্থ দাঁড়ায়: আর বধিরেরা ডাক শোনে না। বাকিরা পড়েছেন তুসমিউ, যার মূল আসমা'তু, অর্থাৎ শোনানো, আর আস-সুম্মা যবরযুক্ত, কর্ম হিসেবে। বাগাভী প্রথম কিরাআতের জন্য ইবন কাসীরের নাম নেন। ইনি ওই নামের কারী, তাফসীরকার নন। বাগাভী যোগ করেন, সূরা আর-রূমেও একই কথা।"
          },
          {
            "en": "The difference is small on the page and real in the sentence. In the majority reading the verse keeps speaking to the Prophet ﷺ: you do not make the deaf hear. In the other, the deaf themselves become the subject: the deaf do not hear. Both arrive at the same fact. One frames it as the limit of the caller's reach, the other as the state of those called. Neither commentator draws a lesson from the variation; they set the two readings side by side and move on.",
            "bn": "লেখায় পার্থক্যটা ছোট, বাক্যে কিন্তু আসল। অধিকাংশের কিরাআতে আয়াতটি নবী ﷺ-কে সম্বোধন করেই চলে: তুমি বধিরকে শোনাতে পারো না। অন্য কিরাআতে বধিরেরাই বাক্যের কর্তা: বধিরেরা শোনে না। দুটোই একই সত্যে পৌঁছায়। একটি একে দেখায় আহ্বানকারীর নাগালের সীমা হিসেবে, অন্যটি যাদের ডাকা হচ্ছে তাদের অবস্থা হিসেবে। এ ভিন্নতা থেকে দুই তাফসীরকারের কেউই আলাদা কোনো শিক্ষা টানেন না। তাঁরা দুই কিরাআত পাশাপাশি রেখে সামনে এগিয়ে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grief Set Down",
          "bn": "যে দুঃখ নামিয়ে রাখা হলো"
        },
        "p": [
          {
            "en": "Why say this to the Prophet ﷺ at all? Ma'arif al-Qur'an begins with his heart. Out of love and affection for all human beings, it says, he wanted to save them all from the Fire by their accepting Allah's message, and it hurt him greatly when someone did not. He felt as though someone's children were walking towards a fire because they would not heed their parents' advice. So, it says, the Qur'an consoles him in many places and in different words.",
            "bn": "নবী ﷺ-কে এ কথা বলার দরকার কেন হলো? মাআরিফুল কুরআন শুরু করে তাঁর অন্তর থেকে। সব মানুষের প্রতি তাঁর ভালোবাসা আর মমতার দাবি ছিল, আল্লাহর বার্তা কবুল করিয়ে প্রত্যেককে জাহান্নামের আগুন থেকে বাঁচানো। কেউ কবুল না করলে তিনি খুব কষ্ট পেতেন। তাঁর মনে হতো, কারও সন্তানেরা মা-বাবার নসিহত না মেনে আগুনের দিকে হেঁটে যাচ্ছে। মাআরিফুল কুরআন বলে, এ কারণেই কুরআন বহু জায়গায় ভিন্ন ভিন্ন ভাষায় তাঁকে সান্ত্বনা দিয়েছে।"
          },
          {
            "en": "An earlier consolation came in 27:70: do not grieve over them, and do not be distressed by what they plot. Here, Ma'arif says, the comfort takes a slightly different form. His task was only to convey the message of truth, and he had done it admirably. If someone did not accept it, that was neither his fault nor a shortcoming in him, so he need not worry or lose heart. The fault was theirs: they had lost their way. The weight of the answer is lifted off the caller.",
            "bn": "এমন সান্ত্বনা আগেও এসেছে, ২৭:৭০ আয়াতে: তাদের জন্য দুঃখ কোরো না, আর তাদের চক্রান্তে মন ছোট কোরো না। মাআরিফুল কুরআন বলে, এখানে সান্ত্বনাটা এসেছে একটু ভিন্ন রূপে। তাঁর কাজ ছিল কেবল সত্যের বার্তা পৌঁছে দেওয়া, আর সে কাজ তিনি চমৎকারভাবে করেছেন। কেউ তা কবুল না করলে সেটা তাঁর দোষ নয়, তাঁর কোনো ঘাটতিও নয়। তাই তাঁর দুশ্চিন্তা বা হতাশার কারণ নেই। দোষ তাদের, তারাই দিশা হারিয়েছে। সাড়ার ভার এভাবে আহ্বানকারীর কাঁধ থেকে নামিয়ে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words at the Badr Well",
          "bn": "বদরের কূপে সম্বোধন"
        },
        "p": [
          {
            "en": "These same words, which also open 30:52 with a prefixed fa, sit at the centre of a dispute over whether the dead hear. None of the commentaries cited here raises it under this verse or attaches a hadith to it, and the reports below concern the meaning of the words, not their revelation. Sahih al-Bukhari (3976) gives Abu Talha's account: on the third day after Badr, the Prophet ﷺ stood at the well where the leaders of Quraysh had been thrown, and called them by their names and their fathers' names.",
            "bn": "এই কথাগুলো দিয়েই, শুরুতে একটি ফা যোগ করে, ৩০:৫২ আয়াতও শুরু হয়েছে। মৃতেরা শোনে কি না, এ নিয়ে একটি মতভেদের কেন্দ্রে আছে এই কথাগুলো। এখানে উদ্ধৃত কোনো তাফসীর এ আয়াতের অধীনে প্রসঙ্গটি তোলে না, আয়াতের সঙ্গে কোনো হাদীসও জোড়ে না। নিচের বর্ণনাগুলো আয়াতের নাযিলের প্রেক্ষাপট নয়, এর শব্দের অর্থ নিয়ে। সহীহ বুখারীতে (৩৯৭৬) আবূ তালহা (রাঃ)-র বর্ণনা আছে। বদরের তৃতীয় দিনে নবী ﷺ সেই কূপের কিনারে দাঁড়ালেন, যেখানে কুরাইশের নেতাদের লাশ ফেলা হয়েছিল, আর তাদের নাম ও বাপের নাম ধরে ডাকতে লাগলেন।"
          },
          {
            "en": "He said, \"Would it have pleased you if you had obeyed Allah and His Apostle? We have found true what our Lord promised us. Have you too found true what your Lord promised you?\" 'Umar said, \"O Allah's Messenger! You are speaking to bodies that have no souls!\" He replied, \"By Him in Whose Hand Muhammad's soul is, you do not hear what I say better than they do.\" Qatada, in the same report, explains: Allah brought them to life to let them hear him, by way of reprimand, belittling and retribution, and to cause them remorse and regret.",
            "bn": "তিনি বললেন, \"তোমরা যদি আল্লাহ ও তাঁর রাসূলের আনুগত্য করতে, তা কি তোমাদের খুশি করত? আমাদের রব আমাদের যে ওয়াদা দিয়েছিলেন, আমরা তা সত্য পেয়েছি। তোমাদের রব তোমাদের যে ওয়াদা দিয়েছিলেন, তোমরা কি তা সত্য পেয়েছ?\" উমর (রাঃ) বললেন, \"হে আল্লাহর রাসূল, আপনি এমন দেহের সঙ্গে কথা বলছেন, যাদের রূহ নেই!\" তিনি বললেন, \"যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর কসম, আমি যা বলছি তা তোমরা তাদের চেয়ে বেশি শুনছ না।\" একই বর্ণনায় কাতাদা ব্যাখ্যা দেন: আল্লাহ তাদের জীবিত করেছিলেন, যাতে তাঁর কথা তাদের শোনান, ভর্ৎসনা, অপমান ও শাস্তি হিসেবে, আর যাতে তারা আফসোস ও অনুতাপে ভোগে।"
          },
          {
            "en": "Ibn 'Umar's report, in Sahih al-Bukhari (3980), is shorter, and it carries the objection with it. The Prophet ﷺ stood at the well of Badr and said, \"Have you found true what your lord promised you?\" Then he said, \"They now hear what I say.\" This was mentioned to Aishah, and she said, \"But the Prophet said, 'Now they know very well that what I used to tell them was the truth.'\" Then she recited, \"You cannot make the dead hear\", to the end of the verse.",
            "bn": "সহীহ বুখারীতে (৩৯৮০) ইবন উমর (রাঃ)-র বর্ণনাটি ছোট, আর আপত্তিটাও এর সঙ্গেই এসেছে। নবী ﷺ বদরের কূপের পাশে দাঁড়িয়ে বললেন, \"তোমাদের রব তোমাদের যে ওয়াদা দিয়েছিলেন, তোমরা কি তা সত্য পেয়েছ?\" তারপর বললেন, \"আমি যা বলছি, তারা এখন তা শুনছে।\" কথাটি আয়েশা (রাঃ)-র কাছে উল্লেখ করা হলে তিনি বললেন, নবী ﷺ আসলে বলেছিলেন, \"তারা এখন ভালো করেই জানে, আমি তাদের যা বলতাম, তা-ই সত্য।\" তারপর তিনি পড়লেন, \"ইন্নাকা লা তুসমিউল মাওতা\", এবং আয়াতটি শেষ পর্যন্ত পড়লেন।"
          },
          {
            "en": "So the sources hold two readings side by side. Aishah took the verse to rule out the hearing and read the Prophet's ﷺ words as knowing; the reports of Ibn 'Umar and Abu Talha keep them as hearing, which Qatada explains as Allah giving the slain life. Ibn Kathir, on 30:52, notes that Aishah cited the verse against Ibn 'Umar's report, and writes that by His power Allah makes the dead hear the voices of the living if He wills. This article leaves the question there.",
            "bn": "উৎসগুলোতে তাই দুই রকম বোঝাপড়া পাশাপাশি আছে। আয়েশা (রাঃ) আয়াতটিকে শোনার বিপক্ষে প্রমাণ হিসেবে নিয়েছেন, আর নবী ﷺ-এর কথাকে বুঝেছেন জানা অর্থে। ইবন উমর (রাঃ) আর আবূ তালহা (রাঃ)-র বর্ণনায় কথাটি শোনা অর্থেই আছে, আর কাতাদা একে ব্যাখ্যা করেন নিহতদের আল্লাহর জীবিত করা হিসেবে। ৩০:৫২ আয়াতের আলোচনায় ইবন কাসীর উল্লেখ করেন, আয়েশা (রাঃ) এ আয়াত দিয়ে ইবন উমর (রাঃ)-র বর্ণনার বিরুদ্ধে দলিল দিয়েছিলেন। তিনি নিজে লেখেন, আল্লাহ চাইলে নিজ কুদরতে মৃতদের জীবিতদের আওয়াজ শোনান। এ লেখা প্রশ্নটা সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Is Written Off",
          "bn": "কাউকে বাতিল ঘোষণা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: people who turned their backs on the Prophet ﷺ when he called them, whom the commentators here identify as the disbelievers who opposed him. It licenses nothing against any living person or community. It lets no one call another person dead of heart, or stop calling him. Al-Qurtubi's second view ties the verse to those of whom it was known they would not believe, and no reader holds that knowledge about anyone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: সেই লোকেরা, যারা নবী ﷺ ডাকলে পিঠ ফিরিয়ে নিয়েছিল। এখানকার তাফসীরকারেরা তাদের চিহ্নিত করেন তাঁর বিরোধী কাফির হিসেবে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কাউকে মৃত-অন্তর বলে ঘোষণা করার বা তাকে ডাকা বন্ধ করার সনদ এতে নেই। কুরতুবীর দ্বিতীয় মত আয়াতটিকে তাদের সঙ্গে জোড়ে, যাদের ব্যাপারে জানা ছিল যে তারা ঈমান আনবে না। কারও ব্যাপারে এমন জ্ঞান কোনো পাঠকের হাতে নেই।"
          },
          {
            "en": "What the verse leaves the reader is a question about his own ears. Ibn Kathir's measure was benefit, at-Tabari's list was made of choices, and al-Baghawi's deaf man stops hearing once he walks away. The caller is told to call and leave the outcome with Allah. The listener is shown where deafness begins: at the turning of the back. The way back to hearing is to stop retreating, turn round, and face the one who calls.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় তার নিজের কান নিয়ে একটি প্রশ্ন। ইবন কাসীরের মাপকাঠি ছিল উপকার। তাবারীর তালিকা ছিল নিজের বেছে নেওয়া কাজের। আর বাগাভীর বধির মুখ ফিরিয়ে চলে গেলেই শোনা বন্ধ করে দেয়। আহ্বানকারীকে বলা হয় ডেকে যেতে, ফলাফল আল্লাহর হাতে ছেড়ে দিতে। আর শ্রোতাকে দেখানো হয়, বধিরতা শুরু হয় কোথা থেকে: পিঠ ফেরানোর মুহূর্ত থেকে। শোনার পথে ফেরা তাই পিছু হটা থামিয়ে, ঘুরে দাঁড়িয়ে, যে ডাকছে তার মুখোমুখি হওয়া।"
          }
        ]
      }
    ]
  },
  "27:82": {
    "sections": [
      {
        "h": {
          "en": "When the Word Falls Due",
          "bn": "যখন কথা অবধারিত হয়"
        },
        "p": [
          {
            "en": "The verse opens on a hinge: wa-idha waqaʿa al-qawl ʿalayhim, and when the word befalls them. At-Tabari gathers what the early readers meant by this word. Mujahid takes waqaʿa as became binding and due upon them. Ibn Jurayj is blunter: the word here is the punishment itself. Qatada reads it as the wrath becoming due. However they phrase it, they agree the verse begins at a threshold, the moment a long-deferred sentence is finally entered against a people who have used up their reprieve.",
            "bn": "আয়াতটা শুরু হয় এক সন্ধিক্ষণে: ওয়া ইযা ওয়াকাআল কাওলু আলাইহিম, অর্থাৎ যখন কথা তাদের উপর আপতিত হবে। এই কথা বলতে পূর্বসূরিরা কী বুঝেছেন, তাবারী তা একত্র করেন। মুজাহিদের মতে ওয়াকাআ মানে তাদের উপর অবধারিত ও বাধ্যতামূলক হয়ে যাওয়া। ইবন জুরাইজ আরও সোজা বলেন, এখানে কথা মানে শাস্তি নিজেই। কাতাদাহ পড়েন, আল্লাহর গজব অবধারিত হওয়া। শব্দ যেভাবেই বসুক, সবাই একমত যে আয়াতটা এক দোরগোড়ায় শুরু হয়। বহুদিনের মুলতবি করা রায় শেষমেশ কার্যকর হচ্ছে এমন এক জাতির উপর, যারা অবকাশটুকু ফুরিয়ে ফেলেছে।"
          },
          {
            "en": "Al-Qurtubi asks when that threshold is reached. From Ibn Umar and Abu Saʿid al-Khudri he reports that the wrath falls due once people stop commanding good and forbidding wrong, letting the last restraint on a society slip. Ibn Masʿud draws it darker still: the word befalls them at the death of the scholars, the loss of knowledge, and the Qurʾan being lifted away, until people forget even to say there is no god but Allah and drift back into the talk of ignorance.",
            "bn": "এই দোরগোড়ায় কখন পৌঁছানো যায়, কুরতুবী সে প্রশ্ন তোলেন। ইবন উমর ও আবু সাঈদ খুদরি (রাঃ) থেকে তিনি আনেন: মানুষ যখন ভালোর আদেশ আর মন্দের নিষেধ ছেড়ে দেয়, সমাজের শেষ লাগামটুকুও যখন খসে পড়ে, তখন গজব অবধারিত হয়। ইবন মাসউদ (রাঃ) ছবিটা আরও অন্ধকার করে আঁকেন। আলেমদের মৃত্যু, ইলমের বিদায় আর কুরআন তুলে নেওয়ার সময়েই কথা তাদের উপর আপতিত হয়। মানুষ তখন লা ইলাহা ইল্লাল্লাহ বলতেও ভুলে যায়, ফিরে যায় জাহেলি যুগের কথাবার্তায়।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi preserve a sixth reading, from Abu al-ʿAliya, that moved him when he first grasped it. Allah had revealed to Nuh (AS) that none of his people would believe except those who already had. An-Nahhas calls this a fine answer: a people are reprieved only so long as faith is still possible among them, and once that possibility closes, the word falls due. Al-Qurtubi then steps back and says all of these views, considered carefully, come down to a single meaning.",
            "bn": "তাবারী ও কুরতুবী দুজনেই আবুল আলিয়ার সূত্রে ষষ্ঠ একটি ব্যাখ্যা সংরক্ষণ করেছেন। কথাটা প্রথম যখন তিনি বুঝতে পারেন, তাঁর মন নাড়া খেয়েছিল। আল্লাহ নূহ (আঃ)-এর কাছে ওহি পাঠিয়েছিলেন যে তাঁর জাতির মধ্যে আর কেউ ঈমান আনবে না, যারা এনেছে তারা ছাড়া। নাহহাস একে চমৎকার জবাব বলেন: কোনো জাতিকে অবকাশ দেওয়া হয় কেবল ততক্ষণ, যতক্ষণ তাদের মধ্যে ঈমানের সম্ভাবনা থাকে। সেই সম্ভাবনা ফুরালেই কথা অবধারিত হয়। এরপর কুরতুবী একটু পিছিয়ে দাঁড়িয়ে বলেন, ভালো করে ভাবলে এসব ব্যাখ্যা আসলে একই অর্থে এসে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Out of the Ground",
          "bn": "মাটি থেকে বের করা"
        },
        "p": [
          {
            "en": "Then the response: akhrajna lahum dabbatan mina al-ard, We bring out for them a creature from the earth. The verb is akhrajna, We produce it, not it is born; as-Sa'di notes it is a creature issuing out of the ground, not descending from the sky. Al-Muyassar sets the scene: in the last age, when people have sunk into disobedience and turned from Allah's law, He brings up from the earth one of the great signs of the Hour. Ibn Kathir fixes the same timing, the hour of a corrupted and altered religion.",
            "bn": "তারপর আসে জবাব: আখরাজনা লাহুম দাব্বাতাম মিনাল আরদ, আমি তাদের জন্য যমীন থেকে একটি জন্তু বের করব। ক্রিয়াটি আখরাজনা, অর্থাৎ আমি তাকে বের করি, সে জন্মায় না। সাদী ধরিয়ে দেন, এ জন্তু মাটি ফুঁড়ে বেরিয়ে আসা কিছু, আসমান থেকে নেমে আসা নয়। মুয়াসসার পরিবেশটা সাজিয়ে দেন: শেষ যুগে মানুষ যখন নাফরমানিতে ডুবে গিয়ে আল্লাহর বিধান থেকে মুখ ফিরিয়ে নেয়, তখন তিনি যমীন থেকে কিয়ামতের অন্যতম বড় নিদর্শন তুলে আনেন। ইবন কাসীর একই সময়কে চিহ্নিত করেন, দ্বীন যখন বিকৃত আর বদলে যাওয়া অবস্থায়।"
          },
          {
            "en": "Where does it come from? At-Tabari relays that the earth meant is Makkah, and from Ibn Umar that it climbs from a cleft in al-Safa. Yet these are reports around the verse, not its words; the Qurʾan names no place. As-Sa'di draws the honest line: this is the well-known beast foretold for the end of time, a portent the hadiths mention often, but no proof has reached us of its shape or its kind. The verse says only that Allah brings it out and that its speaking breaks every familiar order.",
            "bn": "কোথা থেকে আসে এ জন্তু? তাবারী বর্ণনা করেন, যে যমীনের কথা বলা হয়েছে তা মক্কা, আর ইবন উমর (রাঃ) থেকে আনেন যে তা সাফা পাহাড়ের ফাটল থেকে উঠে আসে। তবে এগুলো আয়াতকে ঘিরে বর্ণনা, আয়াতের নিজের কথা নয়। কুরআন কোনো স্থানের নাম বলেনি। সাদী সৎ সীমারেখাটা টেনে দেন: এ সেই প্রসিদ্ধ জন্তু, শেষ যুগের জন্য যার কথা বলা হয়েছে, হাদিসে বারবার আসা কিয়ামতের আলামত। কিন্তু তার আকৃতি বা জাত কী, তার কোনো প্রমাণ আমাদের কাছে পৌঁছায়নি। আয়াত শুধু এটুকু বলে যে আল্লাহ তাকে বের করেন আর তার কথা বলা চেনা সব নিয়ম ভেঙে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Scholars Left Unsaid",
          "bn": "যা আলেমরা বলেননি"
        },
        "p": [
          {
            "en": "Here the sources turn generous, and this is exactly where a reader must grow careful. Al-Qurtubi, al-Baghawi and Ibn Kathir all relay vivid portraits of the beast, traced to Ibn al-Zubayr and others: a head like a bull, an eye like a pig, limbs gathered from many animals, carrying the staff of Musa (AS) and the ring of Sulayman (AS), making the believer's face shine and the disbeliever's go dark. These are reports the commentators pass along, weighing their chains, not clauses the verse itself sets down.",
            "bn": "এখানে এসে উৎসগুলো উদার হয়ে ওঠে, আর ঠিক এখানেই পাঠককে সতর্ক হতে হয়। কুরতুবী, বাগভী ও ইবন কাসীর সবাই জন্তুটির রঙিন বর্ণনা আনেন, ইবন জুবাইর ও অন্যদের সূত্রে: মাথা ষাঁড়ের মতো, চোখ শূকরের মতো, নানা প্রাণীর অঙ্গ জোড়া দেওয়া শরীর, সঙ্গে মূসা (আঃ)-এর লাঠি আর সুলাইমান (আঃ)-এর আংটি, যা মুমিনের চেহারা উজ্জ্বল করে আর কাফিরের চেহারা কালো করে দেয়। এগুলো তাফসীরকারদের বর্ণনা, যার সনদ তাঁরা যাচাই করেন। আয়াত নিজে এসব কথা বলেনি।"
          },
          {
            "en": "The careful scholars say so themselves. Ma'arif al-Qurʾan states flatly that Ibn Kathir relates many things about the beast's appearance and doings, most of them not trustworthy, so one should hold only to what the Qurʾan and sound hadith establish and set the rest aside as neither reliable nor useful. As-Sa'di had already drawn the same boundary: no evidence fixes its form or its kind. The restraint is not a gap in the lesson; the restraint is the lesson.",
            "bn": "সতর্ক আলেমরা নিজেরাই তা বলেন। মাআরিফুল কুরআন সাফ বলে দেয়, ইবন কাসীর জন্তুটির চেহারা ও কাজকর্ম নিয়ে অনেক কিছু বর্ণনা করেছেন, যার বেশির ভাগই নির্ভরযোগ্য নয়। তাই কুরআন আর সহিহ হাদিস যা প্রতিষ্ঠিত করে কেবল তাকেই ধরা উচিত, বাকিটা অনির্ভর ও অকেজো বলে সরিয়ে রাখা উচিত। সাদী আগেই একই সীমা টেনে রেখেছিলেন: এর আকৃতি বা জাত কোনো প্রমাণেই নির্ধারিত নয়। এই সংযম শিক্ষার ঘাটতি নয়, এই সংযমই শিক্ষা।"
          },
          {
            "en": "Al-Qurtubi even records a dispute over whether the beast is an animal at all: some later commentators held it to be a speaking man who would debate the people of innovation and unbelief. He rejects this through his teacher in al-Mufhim, on two grounds. Such a debater would be no special, order-breaking sign, and so not one of the portents listed in the hadith; and to call a learned, virtuous man a beast insults both plain speech and the honour owed to scholars. So even the identity stays open, and no honest reader hardens the picture.",
            "bn": "জন্তুটা আদৌ প্রাণী কিনা, সে নিয়ে বিতর্কও কুরতুবী তুলে ধরেন। পরবর্তী কিছু তাফসীরকার মনে করতেন, এ আসলে কথা বলা একজন মানুষ, যে বিদআতি আর কাফিরদের সঙ্গে বিতর্ক করবে। নিজের উস্তাদের আল-মুফহিম গ্রন্থের সূত্রে কুরতুবী এ মত খারিজ করেন, দুটি কারণে। এমন বিতার্কিক কোনো বিশেষ, নিয়ম-ভাঙা নিদর্শন হতেন না, তাই হাদিসে গোনা আলামতগুলোরও একটি হতেন না। আর একজন আলেম, সজ্জন মানুষকে জন্তু নাম দেওয়া সোজা কথা আর আলেমদের মর্যাদা দুইয়েরই অপমান। তাই পরিচয়টুকুও খোলা থাকে, কোনো সৎ পাঠক ছবিটা পাকা করে ফেলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Read Both Ways",
          "bn": "এক ক্রিয়া, দুই পাঠ"
        },
        "p": [
          {
            "en": "The whole weight of the drama rests on one word, tukallimuhum. At-Tabari reports that the general reciters of the great cities read it tukallimuhum, with a doubled lam, from kalam, meaning it addresses and informs them; he says he permits no reading but theirs. From Ibn Abbas he gives the sense as tuhaddithuhum, it speaks to them, and al-Qurtubi notes the reading of Ubayy, tunabbiʾuhum, it tells them, which points the same way. On this reading the beast opens its mouth and makes an announcement.",
            "bn": "গোটা নাটকের ভার যে শব্দটির উপর, তা হলো তুকাল্লিমুহুম। তাবারী জানান, বড় শহরগুলোর সাধারণ ক্বারীরা পড়েন তুকাল্লিমুহুম, লামে শদ্দা দিয়ে, কালাম থেকে, অর্থাৎ সে তাদের সঙ্গে কথা বলে ও সংবাদ দেয়। তিনি বলেন, এ ছাড়া অন্য কোনো পাঠ তিনি মানেন না। ইবন আব্বাস (রাঃ) থেকে তিনি অর্থ দেন তুহাদ্দিসুহুম, সে তাদের সঙ্গে কথা বলে। কুরতুবী আনেন উবাই (রাঃ)-এর পাঠ তুনাব্বিউহুম, সে তাদের জানিয়ে দেয়, যা একই দিকে ইঙ্গিত করে। এ পাঠে জন্তুটা মুখ খুলে ঘোষণা দেয়।"
          },
          {
            "en": "A second, lighter reading changes everything. Al-Baghawi lists Saʿid ibn Jubayr, ʿAsim al-Jahdari and Abu Rajaʾ al-ʿUtaridi reading taklimuhum, with a single light lam, from al-kalm, which means the wound; ʿIkrima glosses it as it marks them. At-Tabari records the same reading from Abu Zurʿa. On this reading the beast delivers no speech at all but sets a brand on the faces it touches, a mark no one can rub away or argue against.",
            "bn": "আরেকটি হালকা পাঠ গোটা ছবিটাই বদলে দেয়। বাগভী তালিকা দেন সাঈদ ইবন জুবাইর, আসিম জাহদারি ও আবু রাজা উতারিদির, যাঁরা পড়েন তাকলিমুহুম, হালকা এক লাম দিয়ে, কালম থেকে, যার অর্থ ক্ষত বা জখম। ইকরিমা এর ব্যাখ্যা দেন, সে তাদের গায়ে দাগ বসিয়ে দেয়। তাবারী একই পাঠ আনেন আবু যুরআ থেকে। এ পাঠে জন্তুটা কোনো ভাষণ দেয় না, বরং যে চেহারা সে ছোঁয় তাতে বসিয়ে দেয় এমন ছাপ, যা কেউ মুছতেও পারে না, নিয়েও তর্ক করতে পারে না।"
          },
          {
            "en": "Then Ibn Abbas folds the two together. Abu al-Jawzaʾ asked him which reading was right, tukallimuhum or taklimuhum, and he answered, by Allah, it does both: it speaks to the believer and it marks the unbeliever. Al-Baghawi, al-Qurtubi and Ibn Kathir all preserve this, and Ibn Kathir calls it a fine view with no contradiction in it. The two readings are not rivals; between them they divide the work, a word of welcome for the believing face and a seal of exposure for the other.",
            "bn": "এরপর ইবন আব্বাস (রাঃ) দুই পাঠকে এক করে দেন। আবুল জাওযা তাঁকে জিজ্ঞেস করেছিলেন কোন পাঠ সঠিক, তুকাল্লিমুহুম নাকি তাকলিমুহুম। তিনি জবাব দেন, আল্লাহর কসম, সে দুটোই করে: মুমিনের সঙ্গে কথা বলে, আর কাফিরের গায়ে দাগ বসায়। বাগভী, কুরতুবী ও ইবন কাসীর সবাই এ কথা রক্ষা করেছেন, আর ইবন কাসীর একে চমৎকার মত বলেন, যাতে কোনো অসংগতি নেই। দুই পাঠ পরস্পরের প্রতিদ্বন্দ্বী নয়। দুইয়ে মিলে কাজ ভাগ করে নেয়, বিশ্বাসী চেহারার জন্য অভ্যর্থনার কথা, অন্য চেহারার জন্য ফাঁস করে দেওয়ার মোহর।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Creature Says",
          "bn": "জন্তুটি যা বলবে"
        },
        "p": [
          {
            "en": "What would it actually say? Al-Baghawi gathers the views. As-Suddi held that it pronounces the falsehood of every religion but Islam. Others said its speech is to name each person present as a believer or an unbeliever. A third group read its words as the verse's own closing clause. Muqatil had it speak plain Arabic, declaring that the people had no certainty in the signs and that the people of Makkah had not believed the Qurʾan or the Resurrection.",
            "bn": "জন্তুটা আসলে কী বলবে? বাগভী মতগুলো একত্র করেন। সুদ্দী মনে করতেন, সে ইসলাম ছাড়া প্রতিটি ধর্মের বাতিল হওয়ার ঘোষণা দেবে। কেউ বলেন, তার কথা হবে উপস্থিত প্রত্যেককে চিনিয়ে দেওয়া: এ মুমিন, ও কাফির। তৃতীয় একদল তার কথা বলতে বোঝেন আয়াতের শেষ বাক্যটাকেই। মুকাতিল বলেন, সে স্পষ্ট আরবিতে কথা বলবে, জানিয়ে দেবে যে মানুষ নিদর্শনে দৃঢ় বিশ্বাস রাখেনি আর মক্কার লোকেরা কুরআন ও পুনরুত্থান বিশ্বাস করেনি।"
          },
          {
            "en": "Ibn Kathir reads it more simply. From Ibn Abbas, al-Hasan and Qatada, and also from Ali, he reports that it addresses people in ordinary speech, the way people speak among themselves. ʿAtaʾ al-Khurasani held that its words are the verse's own clause, that the people had no certainty; at-Tabari chose this. Here the two part company: Ibn Kathir says that taking the clause as the beast's literal speech carries a difficulty not hidden from view, and leaves it there without forcing a verdict.",
            "bn": "ইবন কাসীর ব্যাপারটা আরও সরলভাবে পড়েন। ইবন আব্বাস (রাঃ), হাসান ও কাতাদাহ থেকে, আর আলি (রাঃ) থেকেও তিনি আনেন যে সে মানুষের সঙ্গে সাধারণ কথাবার্তাই বলবে, মানুষ যেভাবে নিজেদের মধ্যে কথা বলে। আতা খুরাসানি মনে করতেন, তার কথা আয়াতের সেই বাক্যই, যে মানুষ দৃঢ় বিশ্বাস রাখেনি। তাবারী এ মতই বেছে নেন। এখানেই দুজনের পথ আলাদা হয়ে যায়। আয়াতের বাক্যটিকে জন্তুর আক্ষরিক কথা ধরা নিয়ে ইবন কাসীর বলেন, এতে এমন অসুবিধা আছে যা চোখ এড়ায় না, আর তিনি কোনো রায় চাপিয়ে না দিয়ে কথাটা সেখানেই রেখে দেন।"
          },
          {
            "en": "Another fork runs through the clause itself. At-Tabari notes that the reciters of Kufa read anna with a fatha, so the beast speaks to them that the people had no certainty, making the words the content of its message. The reciters of the Hijaz, Syria and Basra read inna with a kasra, a fresh sentence: indeed the people had no certainty in Our signs. Al-Baghawi adds the sense, that they had no certainty before the beast ever emerged. At-Tabari rules both readings sound and close in meaning.",
            "bn": "আরেকটা ভাগ চলে গেছে বাক্যটার ভেতর দিয়েই। তাবারী জানান, কুফার ক্বারীরা আন্না পড়েন যবর দিয়ে, ফলে জন্তু তাদের বলে যে মানুষ দৃঢ় বিশ্বাস রাখেনি, আর তখন কথাগুলো হয় তার বার্তার বিষয়বস্তু। হিজাজ, সিরিয়া ও বসরার ক্বারীরা ইন্না পড়েন যের দিয়ে, নতুন বাক্য হিসেবে: নিশ্চয় মানুষ আমার নিদর্শনে দৃঢ় বিশ্বাস রাখেনি। বাগভী অর্থটা জুড়ে দেন, জন্তু বেরোনোর আগেই তারা দৃঢ় বিশ্বাস রাখেনি। তাবারী দুই পাঠকেই সহিহ ও কাছাকাছি অর্থের বলে রায় দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge It Delivers",
          "bn": "যে অভিযোগ সে শোনায়"
        },
        "p": [
          {
            "en": "The charge the creature carries is precise: that the people were not certain of Our signs. As-Sa'di reads the whole episode from that clause. Because people's knowledge and certainty in Allah's signs had grown weak, Allah brings out this astonishing sign to make plain to them the very thing they had kept doubting. There is a hard irony in it. The indictment is not that they were shown nothing, but that signs were set before them and never settled into certainty.",
            "bn": "জন্তুটা যে অভিযোগ বহন করে তা নিখুঁত: মানুষ আমার নিদর্শনে দৃঢ় বিশ্বাস রাখেনি। সাদী গোটা ঘটনাটাই এই বাক্য থেকে পড়েন। আল্লাহর নিদর্শনে মানুষের জ্ঞান আর দৃঢ় বিশ্বাস যখন দুর্বল হয়ে পড়েছিল, তখন তিনি এই বিস্ময়কর নিদর্শন বের করে আনেন, যাতে যে জিনিস নিয়ে তারা সন্দেহ পুষে রেখেছিল তা তাদের কাছে স্পষ্ট হয়ে যায়। এর ভেতরে এক কঠিন পরিহাস লুকানো। অভিযোগ এই নয় যে তাদের কিছুই দেখানো হয়নি, বরং নিদর্শন তাদের সামনেই ছিল, কিন্তু তা কখনো দৃঢ় বিশ্বাসে থিতু হয়নি।"
          },
          {
            "en": "The verse sits inside a run on exactly this theme. Just before, Allah tells His Prophet ﷺ that he cannot make the dead hear nor guide the blind from their error (27:80 and 27:81): certainty was never his to force. Soon after, when the decree befalls the wrongdoers, they will not speak at all (27:85), while here it is the beast that speaks and they who are exposed. At the gathering they are asked whether they denied His signs without ever encompassing them in knowledge (27:83 and 27:84).",
            "bn": "আয়াতটা ঠিক এই বিষয়ের ধারাবাহিকতার ভেতরে বসে আছে। একটু আগেই আল্লাহ তাঁর নবী ﷺ-কে বলেন, তিনি মৃতকে শোনাতে পারবেন না, অন্ধকে তার গুমরাহি থেকে পথ দেখাতে পারবেন না (২৭:৮০ ও ২৭:৮১), দৃঢ় বিশ্বাস জোর করে আদায়ের জিনিস কখনো ছিল না। এর কিছু পরেই, জালিমদের উপর ফায়সালা নেমে এলে তারা কোনো কথাই বলতে পারবে না (২৭:৮৫), অথচ এখানে জন্তুই কথা বলে আর তারা ধরা পড়ে যায়। সমাবেশে তাদের জিজ্ঞেস করা হবে, জ্ঞানে আয়ত্ত না করেই তারা কি আমার নিদর্শনকে অস্বীকার করেছিল (২৭:৮৩ ও ২৭:৮৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "When Belief Comes Too Late",
          "bn": "যখন বিশ্বাস বড় দেরিতে আসে"
        },
        "p": [
          {
            "en": "This is why the sign is terminal. Al-Qurtubi explains that its emergence marks the point where Allah no longer accepts faith from any disbeliever, when only believers and disbelievers remain as Allah already knows them to be. Ma'arif al-Qurʾan, citing the earlier scholars, puts it in practice: once the beast appears, the duty of calling to good and forbidding wrong falls away, and after it no disbeliever will enter Islam. The door that stood open through all of history quietly shuts.",
            "bn": "এজন্যই এ নিদর্শন চূড়ান্ত। কুরতুবী ব্যাখ্যা করেন, এর আগমন সেই মুহূর্তকে চিহ্নিত করে যখন আল্লাহ আর কোনো কাফিরের ঈমান কবুল করেন না, যখন কেবল মুমিন আর কাফিররাই থেকে যায়, আল্লাহ যেভাবে আগে থেকেই তাদের জানেন। মাআরিফুল কুরআন পূর্ববর্তী আলেমদের উদ্ধৃত করে কাজের কথায় নামে: জন্তু বেরিয়ে এলে ভালোর আদেশ আর মন্দের নিষেধের দায়িত্ব খসে পড়ে, আর তারপর কোনো কাফির আর ইসলামে প্রবেশ করবে না। গোটা ইতিহাসজুড়ে খোলা থাকা দরজাটা তখন চুপচাপ বন্ধ হয়ে যায়।"
          },
          {
            "en": "A sound hadith seals the point. Al-Qurtubi cites it from Sahih Muslim, where Abu Hurayra (RA) reports that the Messenger of Allah ﷺ said: 'Three things, when they appear, faith will not benefit a soul that had not believed before, or earned good through its faith: the rising of the sun from its place of setting, the Dajjal, and the beast of the earth.' Muslim placed it in his Sahih, so the grading is his own authentication. The beast stands in the same list as the sun turned backward.",
            "bn": "একটি সহিহ হাদিস কথাটায় সিলমোহর বসিয়ে দেয়। কুরতুবী তা সহিহ মুসলিম থেকে উদ্ধৃত করেন, যেখানে আবু হুরায়রা (রাঃ) বর্ণনা করেন যে রাসুলুল্লাহ ﷺ বলেছেন: তিনটি জিনিস যখন বেরিয়ে আসবে, তখন এমন কারও ঈমান কাজে আসবে না যে আগে ঈমান আনেনি, কিংবা ঈমানের মধ্যে কোনো কল্যাণ অর্জন করেনি: পশ্চিম দিক থেকে সূর্য ওঠা, দাজ্জাল আর যমীনের জন্তু। মুসলিম একে নিজের সহিহ গ্রন্থে রেখেছেন, তাই এর তাসহিহ তাঁরই করা। জন্তুটা সেই একই তালিকায়, যেখানে আছে উল্টো দিকে সূর্য ওঠা।"
          },
          {
            "en": "The logic is quiet and exact. Faith has worth because it is given while the unseen is still unseen, when a heart weighs what it cannot touch and decides to trust. Let the sun climb from the west, let the earth open and a creature address the crowd by name, and belief is no longer a venture; it is surrender to the undeniable. There is no reward in conceding what can no longer be refused. The age of compelled signs pays nothing, and the verse warns against banking on it.",
            "bn": "যুক্তিটা শান্ত, আর নিখুঁত। ঈমানের দাম এজন্যই যে তা আনতে হয় না দেখে, গায়েব যতক্ষণ গায়েব থাকে। মন তখন এমন কিছু ওজন করে যা ছোঁয়া যায় না, তবু ভরসা করার সিদ্ধান্ত নেয়। সূর্য পশ্চিমে উঠুক, মাটি ফেটে একটা জন্তু বেরিয়ে ভিড়ের প্রত্যেককে নাম ধরে ডাকুক, তখন বিশ্বাস আর কোনো ঝুঁকি নেওয়া নয়। তখন তা হলো, যা অস্বীকারের আর উপায় নেই, তার সামনে নিছক হার মানা। যা আর ফিরিয়ে দেওয়া যায় না, তা মেনে নেওয়ায় কোনো প্রতিদান নেই। জোর করে মানানো নিদর্শনের যুগে ঈমানের কোনো দাম মেলে না, আর আয়াত সতর্ক করে: সেই যুগের ভরসায় বসে থাকবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mercy in the Delay",
          "bn": "দেরির ভেতরের রহমত"
        },
        "p": [
          {
            "en": "Read the verse for its tense, and a mercy opens inside the warning. None of this has happened yet. The ground under your feet is quiet, the sun came up this morning where it always has, and the signs around you still need a believing heart to be read as signs. The very next verse asks whether they do not see the night made for rest and the day for sight, calling these signs for a people who believe (27:86). That ordinary morning is the reprieve, still running.",
            "bn": "আয়াতের ক্রিয়াগুলো কোন কালে, খেয়াল করে পড়ুন, তখন সতর্কবাণীর ভেতরেই একটা রহমত খুলে যায়। এর কিছুই এখনো ঘটেনি। আপনার পায়ের নিচের মাটি চুপচাপ, সূর্য আজ সকালেও সেখান থেকেই উঠেছে যেখান থেকে বরাবর ওঠে, আর চারপাশের নিদর্শনগুলোকে নিদর্শন বলে চিনতে এখনো ঈমানদার মন লাগে। ঠিক পরের আয়াতই জিজ্ঞেস করে, তারা কি দেখে না যে রাত বানানো হয়েছে বিশ্রামের জন্য আর দিন দেখার জন্য? আর বলে, এতে নিদর্শন আছে ঈমানদার সম্প্রদায়ের জন্য (২৭:৮৬)। সেই সাদামাটা সকালটাই অবকাশ, যা এখনো চলছে।"
          },
          {
            "en": "So the lesson is not a monster to picture but a clock to read. On the day the earth gives up a speaking creature, everyone will believe, and no belief will weigh a thing at all. The kindness hidden in this verse is that the earth is still silent, that certainty is still something a quiet heart chooses rather than something a sign forces upon it. Settle now, while it is still yours to settle, what that day would otherwise tear from you too late. The open window is the whole gift.",
            "bn": "তাই এ শিক্ষা কল্পনা করার মতো কোনো দানব নয়, পড়ে দেখার মতো একটা ঘড়ি। যেদিন মাটি কথা বলা জন্তু উগরে দেবে, সেদিন সবাই বিশ্বাস করবে, অথচ কারও বিশ্বাসের কোনো ওজনই থাকবে না। এ আয়াতে লুকানো দয়া এটাই যে মাটি এখনো নীরব। দৃঢ় বিশ্বাস এখনো এমন জিনিস, যা শান্ত মন নিজে বেছে নেয়, কোনো নিদর্শন জোর করে চাপিয়ে দেয় না। সেদিন যে স্বীকারোক্তি অনেক দেরিতে আপনার কাছ থেকে টেনে বের করা হবে, সিদ্ধান্তটা যতক্ষণ আপনার হাতে, আজই তা নিয়ে মনস্থির করে ফেলুন। খোলা এই জানালাটাই গোটা উপহার।"
          }
        ]
      }
    ]
  },
  "27:84": {
    "sections": [
      {
        "h": {
          "en": "Arriving to Be Asked",
          "bn": "জিজ্ঞাসার জন্য হাজির"
        },
        "p": [
          {
            "en": "Hatta idha ja'u: until, when they come. The verse opens in the middle of a movement that began in 27:83: 'And the Day when We will gather from every nation a company of those who deny Our signs, and they will be driven in rows.' The word until carries the reader to the end of that march. At-Tabari and al-Muyassar spell out the link: when a company from every nation of those who denied Our signs has come and been gathered together, Allah will say to them what follows. Al-Baghawi names the time plainly: on the Day of Resurrection.",
            "bn": "হাত্তা ইযা জাউ: অবশেষে যখন তারা এসে পৌঁছাবে। আয়াতটি শুরু হয় এমন এক যাত্রার মাঝখান থেকে, যার সূচনা ২৭:৮৩ আয়াতে: 'যেদিন আমি প্রত্যেক জাতি থেকে একেকটি দলকে সমবেত করব, যারা আমার নিদর্শনগুলোকে মিথ্যা বলত, তারপর তাদের সারিবদ্ধ করে হাঁকিয়ে নেওয়া হবে।' 'অবশেষে' শব্দটি পাঠককে সেই যাত্রার শেষ মাথায় নিয়ে যায়। তাবারী ও মুয়াসসার যোগসূত্রটা খুলে বলেন: প্রত্যেক জাতির অস্বীকারকারীদের দল যখন এসে একত্র হবে, তখন আল্লাহ তাদের পরের কথাগুলো বলবেন। বাগাভী সময়টা সোজা কথায় বলে দেন: কিয়ামতের দিন।"
          },
          {
            "en": "Ibn Kathir describes the arrival as a halt. They are made to stand before Allah, Mighty and Majestic, in the place of questioning, maqam al-musa'ala, a station whose whole purpose is that those who stand in it are asked. Within this verse nothing is yet said of fire or scales. What meets the deniers on arrival is a question, and the question concerns the very thing they did in the world with what Allah had shown them. The verdict comes later; first comes the asking.",
            "bn": "ইবন কাসীর এই পৌঁছানোকে দেখান থেমে দাঁড়ানো হিসেবে। তাদের দাঁড় করানো হবে মহিমাময় আল্লাহর সামনে, জিজ্ঞাসার স্থানে, মাকামুল মুসাআলায়। জায়গাটার কাজই হলো, সেখানে যে দাঁড়ায় তাকে প্রশ্ন করা হয়। এই আয়াতে আগুন বা দাঁড়িপাল্লার কথা এখনো আসেনি। পৌঁছানোমাত্র অস্বীকারকারীদের সামনে আসে একটা প্রশ্ন। আর প্রশ্নটা ঠিক সেই বিষয়ে, আল্লাহ যা তাদের দেখিয়েছিলেন, দুনিয়ায় তারা তা নিয়ে কী করেছিল। রায় আসবে পরে, আগে জিজ্ঞাসা।"
          },
          {
            "en": "The order of the passage is worth seeing whole. In 27:83 the company is gathered and driven; here it arrives and is addressed; in 27:85 the word falls due on them and they do not speak. Across these three verses this is the only point at which anyone speaks to the deniers, and what is spoken is a question, not a sentence. Even at the threshold of judgement, the text sets their own conduct before them as something they must answer for. None of the commentaries read for this verse attaches a hadith to it, so the passage is read from its own words and its neighbours.",
            "bn": "অংশটির ক্রম একসঙ্গে দেখলে কথাটা আরও পরিষ্কার হয়। ২৭:৮৩ আয়াতে দলটিকে সমবেত করে হাঁকিয়ে আনা হয়। এখানে তারা পৌঁছায় আর তাদের সম্বোধন করা হয়। ২৭:৮৫ আয়াতে তাদের উপর কথা অবধারিত হয়ে যায়, তারা আর কিছু বলতে পারে না। এই তিনটি আয়াতের মধ্যে কেবল এখানেই কেউ অস্বীকারকারীদের সঙ্গে কথা বলেন, আর যা বলা হয় তা রায় নয়, প্রশ্ন। বিচারের দোরগোড়াতেও আয়াতটি তাদের সামনে রাখে তাদেরই কাজ, যার জবাব তাদের নিজেদের দিতে হবে। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই আয়াতটি পড়া হচ্ছে তার নিজের শব্দ আর আশপাশের আয়াতের আলোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Called His Own",
          "bn": "যে নিদর্শন তাঁর নিজের"
        },
        "p": [
          {
            "en": "A-kadhdhabtum bi-ayati: did you deny My signs? The signs are named as His. At-Tabari glosses them as My proofs and My evidences. Al-Qurtubi and al-Muyassar divide the word into two kinds: the signs I sent down upon My messengers, and the signs I set up as evidence of My oneness. Al-Muyassar extends the second kind: evidence of My oneness and that I alone deserve to be worshipped. On their reading the deniers are asked about both at once, what the messengers brought them and what had been placed before them as proof.",
            "bn": "আকাযযাবতুম বিআয়াতী: তোমরা কি আমার নিদর্শনগুলোকে মিথ্যা বলেছিলে? নিদর্শনগুলোকে এখানে তাঁর নিজের বলে উল্লেখ করা হয়েছে। তাবারী এর ব্যাখ্যা দেন: আমার দলিল-প্রমাণ। কুরতুবী ও মুয়াসসার শব্দটিকে দুই ভাগে দেখেন। এক, যে আয়াত আমি আমার রাসূলদের উপর নাযিল করেছি। দুই, যে নিদর্শন আমি আমার একত্বের প্রমাণ হিসেবে দাঁড় করিয়েছি। মুয়াসসার দ্বিতীয়টিকে আরেকটু বাড়িয়ে বলেন: আমার একত্বের এবং কেবল আমিই যে ইবাদতের হকদার, তার প্রমাণ। তাঁদের পাঠে অস্বীকারকারীদের জিজ্ঞেস করা হচ্ছে দুটো বিষয়ে একসঙ্গে: রাসূলরা যা এনেছিলেন, আর প্রমাণ হিসেবে যা তাদের সামনে রাখা হয়েছিল।"
          },
          {
            "en": "The question is not a request for information. As-Sa'di says Allah addresses them rebuking and reproaching, muwabbikhan wa-muqarri'an, and al-Qurtubi gives the same two roots, as nouns, for the verse's closing question. Ibn Kathir's English abridgement describes the whole scene as Allah asking them about what they did in this world, rebuking, scolding and belittling them. Allah lacks no fact about them. The asking makes the deniers face, from His side, what they had made of signs that were His and never theirs to dismiss.",
            "bn": "প্রশ্নটা কিছু জানার জন্য নয়। সা'দী বলেন, আল্লাহ তাদের সম্বোধন করবেন তিরস্কার ও ভর্ৎসনার সুরে, মুওয়াব্বিখান ওয়া মুকাররিআন। আয়াতের শেষ প্রশ্নটির বেলায় কুরতুবীও একই দুই ধাতুর শব্দ আনেন, বিশেষ্য রূপে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ গোটা দৃশ্যটা এভাবে বর্ণনা করে: দুনিয়ায় তারা কী করেছিল, আল্লাহ তা তাদের জিজ্ঞেস করবেন তিরস্কার করে, ধমক দিয়ে, তুচ্ছ করে। তাদের কোনো খবরই আল্লাহর অজানা নয়। জিজ্ঞাসাটা বরং তাদের দাঁড় করায় নিজেদের কাজের সামনে: যে নিদর্শন তাঁর, যা উড়িয়ে দেওয়ার অধিকার তাদের কখনো ছিল না, সেগুলো নিয়ে তারা কী করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge of What, Exactly",
          "bn": "জ্ঞান, কিন্তু কিসের"
        },
        "p": [
          {
            "en": "Then the clause on which the verse turns: wa-lam tuhitu biha 'ilman, while you did not encompass them in knowledge. The commentators read here agree that the deniers lacked knowledge, but they differ over knowledge of what. At-Tabari takes it as knowledge of the signs themselves: you did not know them as they deserve to be known, lam ta'rifuha haqqa ma'rifatiha. Al-Baghawi gives the same words. On this reading the fault is a thin acquaintance. The signs reached them, and they denied without ever knowing them as they should have.",
            "bn": "এরপর সেই বাক্যাংশ, যার উপর আয়াতটি ঘোরে: ওয়া লাম তুহীতূ বিহা ইলমা, অথচ তোমরা জ্ঞান দিয়ে সেগুলোকে বেষ্টন করোনি। এখানে পড়া তাফসীরকারেরা একমত যে অস্বীকারকারীদের জ্ঞানের ঘাটতি ছিল। মতভেদ হলো, কিসের জ্ঞান। তাবারীর মতে নিদর্শনগুলোরই জ্ঞান: সেগুলোকে যেভাবে চেনা উচিত ছিল, তোমরা সেভাবে চেনোনি, লাম তা'রিফূহা হাক্কা মা'রিফাতিহা। বাগাভীও একই কথা বলেন। এই পাঠে দোষটা ভাসা ভাসা পরিচয়ের। নিদর্শন তাদের কাছে পৌঁছেছিল, কিন্তু যেভাবে চেনা দরকার ছিল সেভাবে না চিনেই তারা অস্বীকার করেছে।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar read the clause another way. For them the missing knowledge is knowledge of the signs' falsity, bi-butlaniha. You had encompassed no knowledge that they were false, al-Qurtubi explains, such that you should turn away from them; rather, you denied them in ignorance, not seeking any proof, jahilina ghayra mustadillin. Al-Muyassar frames it the same way: you had no knowledge of their falsity that would justify turning from them and denying them. On this reading the fault is a missing case. They rejected without any grounds for rejecting.",
            "bn": "কুরতুবী ও মুয়াসসার বাক্যাংশটি পড়েন অন্যভাবে। তাঁদের মতে যে জ্ঞান ছিল না, তা নিদর্শনগুলো বাতিল হওয়ার জ্ঞান, বিবুতলানিহা। কুরতুবী ব্যাখ্যা করেন, সেগুলো যে মিথ্যা, এমন কোনো জ্ঞান তোমাদের ছিল না যার জোরে মুখ ফিরিয়ে নিতে পারো। বরং তোমরা অজ্ঞ অবস্থায়, কোনো প্রমাণ না খুঁজেই অস্বীকার করেছ, জাহিলীনা গাইরা মুসতাদিল্লীন। মুয়াসসারের কাঠামোও এক: সেগুলো বাতিল বলে এমন জ্ঞান তোমাদের ছিল না, যা দিয়ে মুখ ফেরানো আর মিথ্যা বলা চলে। এই পাঠে দোষটা যুক্তির অভাবের। প্রত্যাখ্যানের কোনো ভিত্তি ছাড়াই তারা প্রত্যাখ্যান করেছে।"
          },
          {
            "en": "Al-Baghawi then gives the meaning of the whole verse in a sentence that touches both readings: did you deny My signs without knowing them, and without reflecting on whether they were sound; rather, you denied them in ignorance? The difference between the two glosses stands, and this article does not settle it. The first places the failure in how little the deniers knew of the signs, the other in how little they had against them. Both glosses agree on what the denial lacked: it rested on no knowledge.",
            "bn": "এরপর বাগাভী গোটা আয়াতের অর্থ এক বাক্যে বলেন, যা দুই পাঠকেই ছুঁয়ে যায়: তোমরা কি আমার নিদর্শনগুলো না জেনে, সেগুলো সঠিক কি না তা না ভেবেই মিথ্যা বলেছিলে? বরং তোমরা অজ্ঞ অবস্থায় সেগুলোকে মিথ্যা বলেছ। ব্যাখ্যা দুটির পার্থক্য রয়েই যায়, আর এ লেখা তার মীমাংসা করে না। প্রথমটি ব্যর্থতা দেখে নিদর্শন সম্পর্কে অস্বীকারকারীদের জানার স্বল্পতায়, অন্যটি দেখে সেগুলোর বিরুদ্ধে তাদের হাতে কিছু না থাকায়। তবে অস্বীকারের পেছনে কী ছিল না, সে বিষয়ে দুটিই একমত: কোনো জ্ঞান ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Duty to Hold Back",
          "bn": "থেমে থাকার দায়িত্ব"
        },
        "p": [
          {
            "en": "As-Sa'di reads the clause as a duty the deniers had broken. The obligation on you, he explains, was to hold back until the truth was laid bare to you, and not to speak except with knowledge. So how did you deny a matter you had not encompassed in knowledge? His gloss puts the weight on the order of things. Knowledge comes first and speech after it. They reversed that order: they spoke where they should have waited, and decided before they had looked.",
            "bn": "সা'দী বাক্যাংশটিকে পড়েন এমন এক দায়িত্ব হিসেবে, যা অস্বীকারকারীরা ভেঙেছিল। তিনি ব্যাখ্যা করেন, তোমাদের কর্তব্য ছিল সত্য স্পষ্ট হয়ে না ওঠা পর্যন্ত থেমে থাকা, আর জ্ঞান ছাড়া মুখ না খোলা। তাহলে যে বিষয়কে তোমরা জ্ঞান দিয়ে বেষ্টনই করোনি, তা মিথ্যা বললে কীভাবে? তাঁর ব্যাখ্যায় জোর পড়ে কাজের ক্রমের উপর। আগে জ্ঞান, তারপর কথা। তারা ক্রমটা উল্টে দিয়েছিল। যেখানে অপেক্ষা করার কথা, সেখানে তারা মুখ খুলেছে, আর দেখার আগেই রায় দিয়ে বসেছে।"
          },
          {
            "en": "The principle is worth carrying out of the scene. Hold back until the truth is clear; speak only with knowledge. As-Sa'di states it as the duty these deniers neglected, and it also describes a discipline open to anyone now: not dismissing a verse, a ruling or another person's account in the moment it first feels uncomfortable. Rejection is quick and costs nothing. Knowing a thing well enough to reject it honestly takes patience and work, and on as-Sa'di's reading that patience is exactly what the deniers lacked.",
            "bn": "নীতিটা দৃশ্যের বাইরেও বয়ে নেওয়ার মতো। সত্য স্পষ্ট না হওয়া পর্যন্ত থামুন, জ্ঞান নিয়ে তবেই কথা বলুন। সা'দী একে বলেছেন সেই অস্বীকারকারীদের অবহেলা করা দায়িত্ব হিসেবে। কিন্তু আজ যে কেউ এই অভ্যাস চর্চা করতে পারেন। কোনো আয়াত, কোনো বিধান বা অন্যের কোনো কথা প্রথম শুনে অস্বস্তি লাগল বলেই তা উড়িয়ে দেবেন না। প্রত্যাখ্যান করা সহজ, তাতে কিছু খরচ হয় না। কিন্তু সৎভাবে প্রত্যাখ্যান করার মতো করে কোনো কিছু জানতে ধৈর্য ও পরিশ্রম লাগে। সা'দীর ব্যাখ্যায়, ঠিক এই ধৈর্যটুকুই তাদের ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial Without Thought, Doubled",
          "bn": "না ভেবে অস্বীকার, দ্বিগুণ অপরাধ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a gradation from the same clause. There is an allusion in the verse, it says, that falsifying the message of Allah is by itself a great sin, and when someone falsifies it without giving it any consideration or thought, the crime is doubled. From this it infers that where a matter has been duly considered and thought over and the person still could not reach the truth, the intensity of the crime is reduced. The gradation is Ma'arif's own inference, and it is reported here as such.",
            "bn": "মাআরিফুল কুরআন একই বাক্যাংশ থেকে একটি স্তরভেদ টানে। তার ভাষ্য, আয়াতে ইঙ্গিত আছে যে আল্লাহর বাণীকে মিথ্যা বলা নিজেই এক বড় গুনাহ। আর কেউ যদি তা নিয়ে কোনো বিবেচনা বা চিন্তা না করেই মিথ্যা বলে, তবে অপরাধ দ্বিগুণ হয়ে যায়। এখান থেকে সে এই সিদ্ধান্তে আসে: কোনো বিষয় যথাযথভাবে বিবেচনা ও চিন্তা করার পরও কেউ যদি সত্যে পৌঁছাতে না পারে, তবে অপরাধের তীব্রতা কমে আসে। এই স্তরভেদ মাআরিফুল কুরআনের নিজস্ব সিদ্ধান্ত, এখানে সেভাবেই উল্লেখ করা হলো।"
          },
          {
            "en": "It sets a firm limit straight after. The denial of the existence of Allah and His oneness, Ma'arif says, would not save anyone from disbelief and the wrong path, and would lead to perpetual torment, because these are such self-evident matters that no mistake of judgement is allowed in them. The gradation is drawn inside that boundary. This article goes no further than what Ma'arif wrote. It does not use the passage to decide who, in any time or place, is excused, and none of the commentaries read here attempts that either.",
            "bn": "ঠিক পরেই সে একটি শক্ত সীমা টেনে দেয়। মাআরিফুল কুরআন বলে, আল্লাহর অস্তিত্ব ও তাঁর একত্ব অস্বীকার কাউকে কুফর ও ভুল পথ থেকে বাঁচাবে না, বরং তা চিরস্থায়ী শাস্তির দিকে নিয়ে যাবে। কারণ বিষয় দুটি এতই স্বতঃসিদ্ধ যে এতে বিচারের ভুলের কোনো অবকাশ নেই। স্তরভেদটা তাই এই সীমার ভেতরে। মাআরিফুল কুরআন যতটুকু লিখেছে, এ লেখা তার বাইরে যায় না। কোন যুগে বা কোন জায়গায় কার ওজর গ্রহণযোগ্য, তা ঠিক করতে এ লেখা অংশটিকে ব্যবহার করে না। এখানে পড়া কোনো তাফসীরও তা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Else Filled the Days",
          "bn": "দিনগুলো তবে কী দিয়ে ভরা"
        },
        "p": [
          {
            "en": "Am madha kuntum ta'malun: or what was it you were doing? At-Tabari reads it as a question about their dealings with the signs: what did you do with them, deny them or affirm them? Al-Baghawi ties it to the failure before it: what were you doing, when you did not reflect on them? Al-Qurtubi calls the question taqri' and tawbikh, rebuke and reproach, and fills it out: what were you doing when you did not search the signs out, nor reflect on what is in them?",
            "bn": "আম্মাযা কুনতুম তা'মালূন: নাকি তোমরা আর কী করছিলে? তাবারী একে পড়েন নিদর্শনের সঙ্গে তাদের আচরণ নিয়ে প্রশ্ন হিসেবে: সেগুলো নিয়ে তোমরা কী করেছিলে, মিথ্যা বলেছিলে নাকি সত্য বলে মেনেছিলে? বাগাভী একে জুড়ে দেন আগের ব্যর্থতার সঙ্গে: যখন সেগুলো নিয়ে ভাবোনি, তখন তোমরা কী করছিলে? কুরতুবী প্রশ্নটিকে বলেন তাকরী ও তাওবীখ, অর্থাৎ তিরস্কার ও ভর্ৎসনা। তারপর তিনি তা খুলে বলেন: যখন তোমরা নিদর্শনগুলো খুঁজে দেখোনি, তার ভেতরে কী আছে তা নিয়ে চিন্তা করোনি, তখন তোমরা কী করছিলে?"
          },
          {
            "en": "Ibn Kathir, in Arabic and in the English abridgement, widens the frame: they are asked about their beliefs and their deeds. As-Sa'di says the same with his own pair of words, their knowledge and their action, and then tells what the questioning finds. In their knowledge it finds denial of the truth; in their action it finds deeds done for other than Allah, or not upon the sunna of their messenger. On this reading the second half of the verse opens the whole of a life to inspection, not only its verdict on the signs.",
            "bn": "ইবন কাসীর, আরবি মূলে এবং সংক্ষিপ্ত ইংরেজি সংস্করণে, পরিসরটা বাড়িয়ে দেন: তাদের জিজ্ঞেস করা হবে বিশ্বাস ও আমল দুটো সম্পর্কেই। সা'দী একই কথা বলেন নিজের জোড়া শব্দে, তাদের ইলম ও তাদের আমল। তারপর জানান, জিজ্ঞাসায় কী বেরিয়ে আসে। ইলমের ঘরে পাওয়া যায় সত্যকে মিথ্যা বলা। আমলের ঘরে পাওয়া যায় আল্লাহ ছাড়া অন্যের জন্য করা কাজ, কিংবা নিজেদের রাসূলের সুন্নাতের বাইরে করা কাজ। এই পাঠে আয়াতের দ্বিতীয় অংশ নিদর্শন নিয়ে তাদের রায়টুকুই নয়, গোটা জীবনটাকেই খুলে দেখায়।"
          },
          {
            "en": "The verse's own wording adds a quiet force. The first question names a deed, denial; the second leaves the deed blank for them to fill. If they did not spend their lives weighing the signs, on what did they spend them? Whatever the answer, the question already sets it beside the matter they neglected. The same words, kuntum ta'malun, return in 27:90, where those who come with evil deeds hear: are you recompensed except for what you used to do? That verse will have its own reading.",
            "bn": "আয়াতের নিজের শব্দবিন্যাসেও একটা নীরব জোর আছে। প্রথম প্রশ্ন একটা কাজের নাম বলে দেয়, মিথ্যা বলা। দ্বিতীয় প্রশ্ন কাজের জায়গাটা খালি রেখে দেয়, তাদেরই তা পূরণ করতে হবে। জীবনটা যদি নিদর্শন নিয়ে ভেবে না কাটে, তবে কাটল কী নিয়ে? উত্তর যা-ই হোক, প্রশ্নটা আগেই তাকে বসিয়ে দেয় অবহেলা করা বিষয়টির পাশে। একই শব্দ, কুনতুম তা'মালূন, ফিরে আসে ২৭:৯০ আয়াতে, যেখানে মন্দ কাজ নিয়ে আসা লোকেরা শুনবে: তোমরা যা করতে, তার প্রতিদানই কি তোমাদের দেওয়া হচ্ছে না? সে আয়াতের আলোচনা আলাদা জায়গায় হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof Without an Excuse",
          "bn": "প্রমাণ দাঁড়াল, ওজর রইল না"
        },
        "p": [
          {
            "en": "Ibn Kathir states what the questioning settles. They were not among the people of felicity, he writes, and they were as Allah describes the man of 75:31 and 75:32, who neither believed nor prayed, but denied and turned away. At that point, he says, the proof stood against them, qamat 'alayhim al-hujja, and they had no excuse left to offer. He sets 77:35 and 77:36 beside it: a Day on which they will not speak, nor be permitted to make excuses. On his reading the question opens no hearing for a defence; it is what leaves them without a plea.",
            "bn": "এ জিজ্ঞাসা শেষে কী দাঁড়ায়, ইবন কাসীর তা বলে দেন। তারা সৌভাগ্যবানদের দলে ছিল না। আল্লাহ ৭৫:৩১ ও ৭৫:৩২ আয়াতে যে লোকের কথা বলেছেন, তারা ছিল তারই মতো: সে ঈমান আনেনি, নামাযও পড়েনি, বরং মিথ্যা বলেছে আর মুখ ফিরিয়ে নিয়েছে। তখনই, ইবন কাসীরের ভাষায়, তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়ে গেল, কামাত আলাইহিমুল হুজ্জাহ। পেশ করার মতো কোনো ওজর তাদের হাতে রইল না। পাশে তিনি রাখেন ৭৭:৩৫ ও ৭৭:৩৬ আয়াত: সেদিন তারা কথা বলবে না, ওজর পেশের অনুমতিও পাবে না। তাঁর পাঠে প্রশ্নটা আত্মপক্ষ সমর্থনের সুযোগ নয়। প্রশ্নটাই তাদের ওজরহীন করে দেয়।"
          },
          {
            "en": "The next verse records the outcome: 'And the decree will befall them for the wrong they did, and they will not speak' (27:85). Ibn Kathir's English abridgement, which treats 27:83 to 27:86 together, joins the two verses: they will be stunned and speechless, unable to give any answer, because they wronged themselves in the world and have returned to Him who sees the unseen and the seen, from whom nothing can be hidden. Al-Muyassar, glossing 27:84 and 27:85 together, says they will utter no argument to defend themselves. The question is asked, and no answer comes.",
            "bn": "পরিণতির কথা আসে পরের আয়াতে: 'তাদের অন্যায়ের কারণে তাদের উপর কথা অবধারিত হয়ে যাবে, আর তারা কিছুই বলতে পারবে না' (২৭:৮৫)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৭:৮৩ থেকে ২৭:৮৬ একসঙ্গে আলোচনা করে, আর দুই আয়াতকে জুড়ে দেয়। তারা হতভম্ব হয়ে নির্বাক হয়ে যাবে, কোনো জবাব দিতে পারবে না। কারণ দুনিয়ায় তারা নিজেদের উপর জুলুম করেছে, আর এখন ফিরে এসেছে তাঁর কাছে, যিনি গোপন ও প্রকাশ্য সবই দেখেন, যাঁর কাছে কিছুই লুকানো থাকে না। মুয়াসসার ২৭:৮৪ ও ২৭:৮৫ একসঙ্গে ধরে ব্যাখ্যা করেন। তাঁর ভাষায়, নিজেদের বাঁচানোর মতো কোনো যুক্তিই তারা মুখে আনতে পারবে না। প্রশ্ন করা হয়, কিন্তু উত্তর আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question to Answer Now",
          "bn": "যে প্রশ্নের উত্তর এখনই"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The verse describes the deniers gathered on the Day of Resurrection and the question Allah puts to them there. The questioning is His, and it belongs to that Day. Nothing in the verse gives any person the right to put it to someone else now, or to decide who among the living belongs to that company. This article names no one today as its object: the verse describes what it describes, and it licenses nothing against any living person or community.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কিয়ামতের দিন সমবেত অস্বীকারকারীদের কথা, আর সেখানে আল্লাহ তাদের যে প্রশ্ন করবেন, সে কথা। জিজ্ঞাসাটা আল্লাহর, আর তা সেই দিনের। আজ অন্য কাউকে এই প্রশ্নের মুখে দাঁড় করানোর অধিকার আয়াতটি কাউকে দেয় না। জীবিতদের মধ্যে কে সেই দলের লোক, তা ঠিক করার অধিকারও দেয় না। এ লেখা আজকের কোনো মানুষকে এর লক্ষ্য বানায় না। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "What the verse does give the reader is the shape of the question, and time to meet it. Both halves can be asked of oneself long before that Day. Have I rejected something of the faith that I never took the trouble to know? And what, honestly, have I been doing with my days? As-Sa'di's principle supplies the habit: hold back until the truth is clear, and speak only with knowledge. The deniers meet the question once, at the end, with nothing to say. The reader can meet it now, while an answer can still be prepared.",
            "bn": "পাঠকের হাতে আয়াতটি তুলে দেয় প্রশ্নের কাঠামো, আর তার মুখোমুখি হওয়ার সময়। সেই দিনের অনেক আগেই প্রশ্নের দুটো অংশ নিজেকে করা যায়। দ্বীনের এমন কিছু কি আমি প্রত্যাখ্যান করেছি, যা জানার কষ্টটুকুও কখনো করিনি? আর সত্যি বলতে, আমার দিনগুলো আমি কী কাজে কাটাচ্ছি? অভ্যাসটা মেলে সা'দীর নীতিতে: সত্য স্পষ্ট না হওয়া পর্যন্ত থামুন, আর জ্ঞান নিয়ে তবেই কথা বলুন। অস্বীকারকারীরা প্রশ্নটার মুখোমুখি হবে একবারই, একেবারে শেষে, আর তখন তাদের বলার কিছু থাকবে না। পাঠক তার মুখোমুখি হতে পারেন এখনই, উত্তর তৈরির সময় যখন এখনো হাতে আছে।"
          }
        ]
      }
    ]
  },
  "27:87": {
    "sections": [
      {
        "h": {
          "en": "A Day Set Before the Listener",
          "bn": "শ্রোতার সামনে একটি দিন"
        },
        "p": [
          {
            "en": "Wa-yawma yunfakhu fi aṣ-ṣūr: and the Day the Horn is blown. The verse comes straight after 27:83 to 27:85, where the deniers of every nation are gathered in ranks, questioned and struck silent, and after 27:86, the reminder of night for rest and day for sight. Al-Qurtubi reads the opening as an instruction, remember the Day, or remind them of it. Al-Muyassar turns it to the Prophet ﷺ directly: and remember, O Messenger, the Day the angel blows into the horn.",
            "bn": "ওয়া ইয়াওমা ইউনফাখু ফিস সূর: আর যেদিন শিঙ্গায় ফুঁ দেওয়া হবে। আয়াতটি এসেছে ২৭:৮৩ থেকে ২৭:৮৫-এর ঠিক পরে। সেখানে প্রত্যেক জাতির অস্বীকারকারীদের সারি বেঁধে জড়ো করা হয়, প্রশ্ন করা হয়, আর তারা নির্বাক হয়ে যায়। তার আগে ২৭:৮৬ মনে করিয়ে দিয়েছে বিশ্রামের রাত আর দেখার দিনের কথা। কুরতুবী শুরুর অংশটিকে একটি নির্দেশ হিসেবে পড়েন: সেই দিনকে স্মরণ করো, কিংবা তাদের সেই দিনের কথা মনে করিয়ে দাও। মুয়াসসার কথাটা সরাসরি নবী ﷺ-এর দিকে ঘুরিয়ে দেয়: হে রাসূল, স্মরণ করুন সেই দিন, যেদিন ফেরেশতা শিঙ্গায় ফুঁ দেবেন।"
          },
          {
            "en": "At-Tabari asks a grammarian's question: where is the answer to and the Day? He allows two possibilities. It may be implied with the and, as though the text ran: the word fell due on them for their wrong and they do not speak, and that is the Day the Horn is blown. Or it may be left unsaid, the context being enough, as elsewhere with if those who did wrong could see. On his first reading, the silence of 27:85 belongs to this very Day.",
            "bn": "তাবারী এখানে ব্যাকরণের একটি প্রশ্ন তোলেন: 'আর সেই দিন' কথাটির জবাব কোথায়? তিনি দুটি সম্ভাবনা রাখেন। হতে পারে জবাবটা 'আর' শব্দের সঙ্গে উহ্য আছে। তখন অর্থ দাঁড়ায়: তাদের জুলুমের কারণে কথা তাদের উপর সত্য হলো, তারা কিছু বলতে পারল না, আর সেটা সেই দিন, যেদিন শিঙ্গায় ফুঁ দেওয়া হবে। আবার হতে পারে জবাবটা বলাই হয়নি, কারণ প্রসঙ্গ থেকেই তা বোঝা যায়। অন্য জায়গায় 'যারা জুলুম করেছে তারা যদি দেখত' কথাটির বেলায়ও এমনটা ঘটেছে। তাবারীর প্রথম ব্যাখ্যা ধরলে ২৭:৮৫-এর সেই নীরবতা এই দিনেরই ঘটনা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Horn the Bedouin Asked About",
          "bn": "বেদুইনের প্রশ্নে শিঙ্গা"
        },
        "p": [
          {
            "en": "What is aṣ-ṣūr? At-Tirmidhi records (2430) from Abdullah ibn Amr ibn al-As (RA): \"A Bedouin came to the Prophet ﷺ and said: 'What is the Sur?' He said: 'A horn that will be blown into.'\" At-Tirmidhi grades it hasan. Ibn Kathir opens his comment on this verse with those same words, as they came in the hadith. Mujahid, in at-Tabari, says it is shaped like a buq, a trumpet, and al-Qurtubi calls the sound view a horn of light that Israfil blows.",
            "bn": "সূর জিনিসটা কী? তিরমিযী (২৪৩০) আব্দুল্লাহ ইবন আমর ইবনুল আস (রাঃ) থেকে বর্ণনা করেন: \"এক বেদুইন নবী ﷺ-এর কাছে এসে বলল: 'সূর কী?' তিনি বললেন: 'একটি শিং, যাতে ফুঁ দেওয়া হবে।'\" তিরমিযী একে হাসান বলেছেন। ইবন কাসীর এ আয়াতের আলোচনা শুরুই করেন এই কথা দিয়ে, হাদীসে যেমন এসেছে। তাবারীর বর্ণনায় মুজাহিদ বলেন, এর আকার বিউগলের মতো। কুরতুবীর মতে সঠিক কথা হলো, এটি নূরের তৈরি একটি শিং, যাতে ইসরাফীল ফুঁ দেবেন।"
          },
          {
            "en": "The verse names no blower; al-Muyassar says only the angel. Al-Baghawi and al-Qurtubi name Israfil, and al-Baghawi adds al-Hasan's plain gloss: the Sur is the horn. Ibn Kathir names Israfil too, but he takes it from the long report known as the hadith of the Horn, which is weighed separately below. At-Tabari records one dissent: Qatada took the words as a blowing into the creation, reading aṣ-ṣūr as the forms of created beings rather than a horn.",
            "bn": "আয়াতে কে ফুঁ দেবেন তা বলা নেই। মুয়াসসার শুধু বলে, ফেরেশতা। বাগাভী আর কুরতুবী নাম নেন ইসরাফীলের। বাগাভী সঙ্গে হাসানের সোজা ব্যাখ্যাটিও আনেন: সূর মানে শিং। ইবন কাসীরও ইসরাফীলের নাম নেন, তবে তা নেন 'শিঙ্গার হাদীস' নামে পরিচিত দীর্ঘ বর্ণনা থেকে। সেই বর্ণনার মান নিয়ে কথা নিচে আলাদা করে আসছে। তাবারী একটি ভিন্নমতও লিখে রাখেন। কাতাদা কথাটির অর্থ নিয়েছেন সৃষ্টির ভেতরে ফুঁ দেওয়া, অর্থাৎ সূর মানে শিং নয়, সৃষ্টিজীবের আকৃতিগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Told in the Past Tense",
          "bn": "অতীত কালে বলা ভয়"
        },
        "p": [
          {
            "en": "The verse joins a verb in the future, yunfakhu, is blown, to one in the past, fa-faziʿa, and were terrified. At-Tabari explains that Arabs do this wherever idha, when, could stand, since idha takes either tense: I will visit you when you visited me, or when you visit me. A day put in its place behaves the same way. Al-Qurtubi gives al-Farra's version of the sense: when the Horn is blown, they are terrified. At-Tabari names who: angels above, jinn, humans and devils below.",
            "bn": "আয়াতটি ভবিষ্যৎ কালের একটি ক্রিয়া, ইউনফাখু, ফুঁ দেওয়া হবে, জুড়ে দিয়েছে অতীত কালের একটি ক্রিয়ার সঙ্গে: ফাফাযিআ, তারা আতঙ্কিত হলো। তাবারী বুঝিয়ে বলেন, যেখানে 'ইযা' অর্থাৎ 'যখন' বসতে পারে, আরবরা সেখানে এমনটা করে। কারণ 'ইযা'-র পরে দুই কালই চলে: তুমি যখন এসেছিলে তখন আসব, কিংবা তুমি যখন আসবে তখন আসব। 'দিন' শব্দটি সেই জায়গায় বসলে তারও একই নিয়ম। কুরতুবী ফাররার ব্যাখ্যা আনেন: শিঙ্গায় ফুঁ দেওয়া হলে তারা আতঙ্কিত হবে। কারা? তাবারী বলেন, উপরে ফেরেশতারা, আর নিচে জিন, মানুষ ও শয়তানেরা।"
          },
          {
            "en": "What kind of fear? Ma'arif al-Qur'an glosses fazaʿ as being nervous and perplexed. As-Sa'di draws the scene: they are alarmed and seized with dread, and surge against each other, afraid of what the blast announces. Al-Qurtubi relays two senses from al-Mawardi, who took this as the Day of rising from the graves. Fazaʿ may mean hurrying to answer a call, as in the phrase I rushed to your aid; or it may be ordinary fear and grief. Al-Mawardi judged the second the likelier.",
            "bn": "ভয়টা কেমন? মাআরিফুল কুরআন ফাযা'-র অর্থ করে অস্থির আর দিশেহারা হয়ে পড়া। সা'দী দৃশ্যটা এঁকে দেন: তারা চমকে ওঠে, আতঙ্ক তাদের পেয়ে বসে, ভয়ে একে অপরের উপর আছড়ে পড়ে, কারণ এই ফুঁ যে কিসের সূচনা তা তারা টের পায়। কুরতুবী মাওয়ারদী থেকে দুটি অর্থ আনেন। মাওয়ারদী দিনটিকে ধরেছেন কবর থেকে ওঠার দিন হিসেবে। ফাযা' হতে পারে ডাকে সাড়া দিতে দ্রুত ছুটে যাওয়া, যেমন আরবরা বলে, তোমার সাহায্যে ছুটে এলাম। আবার হতে পারে চেনা সেই ভয় আর দুঃখ। মাওয়ারদীর মতে দ্বিতীয় অর্থটিই বেশি সম্ভব।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Blasts",
          "bn": "ফুঁ কয়বার"
        },
        "p": [
          {
            "en": "How many times is the Horn blown? Ibn Kathir counts three. This one, he says, is the blast of terror; after it comes the blast of swooning, which is death; then the blast of standing before the Lord of the worlds, when all creatures rise from their graves. Al-Baghawi records the same three under it is said. His own first reading, though, folds the terror into death: faziʿa here means ṣaʿiqa, as in 39:68. Terror is cast on them until they die.",
            "bn": "শিঙ্গায় ফুঁ কয়বার দেওয়া হবে? ইবন কাসীর গোনেন তিনবার। তাঁর মতে এটি আতঙ্কের ফুঁ। এর পরে আসবে বেহুঁশ হওয়ার ফুঁ, যার মানে মৃত্যু। তারপর জগতসমূহের রবের সামনে দাঁড়ানোর ফুঁ, যখন সব সৃষ্টি কবর থেকে উঠে আসবে। বাগাভীও 'বলা হয়' কথাটি জুড়ে এই তিনটির উল্লেখ করেন। তবে তাঁর নিজের প্রথম ব্যাখ্যায় আতঙ্ক আর মৃত্যু একই ঘটনা। এখানে 'ফাযিআ' মানে 'সাইকা', যেমন এসেছে ৩৯:৬৮ আয়াতে। তাদের উপর আতঙ্ক চাপিয়ে দেওয়া হবে, যতক্ষণ না তারা মারা যায়।"
          },
          {
            "en": "Al-Qurtubi argues the other way at length: the correct view is two blasts, not three. The blast of terror, he says, belongs either to the blast of swooning, since the two happen without an interval, so that they are terrified with a terror that kills them, or to the blast of raising. Al-Qushayri took this verse as the second blast: the dead are revived in terror at what they see. Al-Qurtubi gives Qatada with it: a call like a trumpet's, gathering creation for judgement.",
            "bn": "কুরতুবী বিস্তারিত যুক্তি দিয়ে উল্টো কথা বলেন: সঠিক মত হলো ফুঁ দুটি, তিনটি নয়। তাঁর মতে আতঙ্কের ফুঁ আলাদা কিছু নয়। হয় তা বেহুঁশ হওয়ার ফুঁয়েরই অংশ, কারণ দুটির মাঝে কোনো সময়ের ফাঁক নেই, অর্থাৎ এমন আতঙ্ক যাতে তারা মারা যায়। নয়তো তা পুনরুত্থানের ফুঁয়ের অংশ। কুশাইরী এ আয়াতকে দ্বিতীয় ফুঁ ধরেছেন: মৃতরা জীবিত হয়ে উঠবে, আর যা দেখবে তাতে আতঙ্কিত হবে। কুরতুবী এর সঙ্গে কাতাদার কথাও আনেন: বিউগলের আওয়াজের মতো একটি ডাক, যাতে সব সৃষ্টি বিচারের মাঠে জড়ো হয়।"
          },
          {
            "en": "His evidence is twofold. The established sunnah from Abu Hurayra (RA) and Abdullah ibn Amr (RA), both recorded by Muslim, speaks of two blasts. And 39:68 makes the same exception for the swoon that this verse makes for the terror, which points to one event. Ma'arif al-Qur'an states the two-blast count from the Qur'an and sound hadith. The disagreement is real and stays open here. The blast of raising and the interval between the blasts are taken up under 36:51.",
            "bn": "কুরতুবীর প্রমাণ দুটি। আবু হুরায়রা (রাঃ) ও আব্দুল্লাহ ইবন আমর (রাঃ) থেকে প্রতিষ্ঠিত সুন্নাহ, দুটিই মুসলিমে সংকলিত, দুটি ফুঁয়ের কথা বলে। আর ৩৯:৬৮ আয়াত বেহুঁশ হওয়ার বেলায় ঠিক সেই ব্যতিক্রম রেখেছে, যা এ আয়াত রেখেছে আতঙ্কের বেলায়। এতে বোঝা যায় দুটি একই ঘটনা। মাআরিফুল কুরআনও বলে, কুরআন আর সহীহ হাদীসে দুটি ফুঁয়েরই উল্লেখ আছে। মতভেদটা আসল, আর এখানে তা খোলাই থাকছে। পুনরুত্থানের ফুঁ আর দুই ফুঁয়ের মাঝের সময় নিয়ে আলোচনা আছে ৩৬:৫১ আয়াতের অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Mending His Trough",
          "bn": "হাউজ মেরামতে ব্যস্ত লোকটি"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one hadith to this verse from Sahih Muslim (2940), narrated by Abdullah ibn Amr (RA). It is long. It runs through the Dajjal, the coming of Isa (AS), seven years without enmity, and a cold wind that takes every soul holding a speck of good or faith, until only the worst of people are left. Then, in the translation on the page: \"Then the trumpet would be blown and no one would hear that but he would bend his neck to one side and raise it from the other side.\"",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে সহীহ মুসলিম (২৯৪০) থেকে একটি হাদীস জুড়ে দেন, যার বর্ণনাকারী আব্দুল্লাহ ইবন আমর (রাঃ)। হাদীসটি দীর্ঘ। তাতে একে একে আসে দাজ্জাল, ঈসা (আঃ)-এর আগমন, সাতটি বছর যখন দুজন মানুষের মাঝেও শত্রুতা থাকবে না, তারপর শাম দিক থেকে এক ঠান্ডা বাতাস। যার অন্তরে অণু পরিমাণ কল্যাণ বা ঈমান আছে, সেই বাতাস তার প্রাণ নিয়ে যাবে। থাকবে শুধু সবচেয়ে মন্দ মানুষেরা। তারপর মুসলিমের ভাষায়: \"ثُمَّ يُنْفَخُ فِي الصُّورِ فَلاَ يَسْمَعُهُ أَحَدٌ إِلاَّ أَصْغَى لِيتًا وَرَفَعَ لِيتًا\", অর্থাৎ তারপর শিঙ্গায় ফুঁ দেওয়া হবে। যে-ই তা শুনবে, ঘাড়ের এক পাশ নামিয়ে আরেক পাশ তুলে ধরবে।"
          },
          {
            "en": "The narration goes on: \"and the first one to hear that trumpet would be the person who would be busy in setting right the tank meant for providing water to the camels. He would swoon and the other people would also swoon.\" Then comes rain like dew, from which bodies grow, and \"Then the second trumpet would be blown and they would stand up and begin to look (around).\" Muslim records it in his Sahih. The quotation here is a part of the hadith, not the whole of it.",
            "bn": "বর্ণনা চলতে থাকে: \"وَأَوَّلُ مَنْ يَسْمَعُهُ رَجُلٌ يَلُوطُ حَوْضَ إِبِلِهِ فَيَصْعَقُ وَيَصْعَقُ النَّاسُ\", অর্থাৎ প্রথম যে তা শুনবে, সে এক লোক, যে তার উটের পানির হাউজ মেরামত করছে। সে বেহুঁশ হয়ে পড়বে, আর বাকি মানুষও বেহুঁশ হয়ে পড়বে। এরপর শিশিরের মতো বৃষ্টি নামবে, তাতে মানুষের দেহ গজিয়ে উঠবে। তারপর: \"ثُمَّ يُنْفَخُ فِيهِ أُخْرَى فَإِذَا هُمْ قِيَامٌ يَنْظُرُونَ\", অর্থাৎ আবার ফুঁ দেওয়া হবে, আর তারা দাঁড়িয়ে তাকিয়ে থাকবে। মুসলিম তাঁর সহীহ গ্রন্থে হাদীসটি সংকলন করেছেন। এখানে উদ্ধৃত অংশটুকু হাদীসের একটি অংশ মাত্র, পুরোটা নয়।"
          },
          {
            "en": "The same hadith is read two ways. Ibn Kathir takes the neck-turning as the blast of terror, people straining to catch a sound from the sky, and then counts the swoon and the rising as the second and third. Al-Qurtubi cites a hadith of Abdullah ibn Amr in Muslim as proof of only two, and this one names a swoon and then one further blast. One more thing needs saying: the worst of people in the hadith are those left when no believer remains. It licenses no one to give that name to any living person or community.",
            "bn": "একই হাদীস দুইভাবে পড়া হয়। ইবন কাসীর ঘাড় ফেরানোর অংশটিকে ধরেন আতঙ্কের ফুঁ হিসেবে: মানুষ আকাশ থেকে আসা আওয়াজটা ভালো করে শোনার জন্য কান পাতছে। তারপর বেহুঁশ হওয়াকে দ্বিতীয় আর দাঁড়িয়ে ওঠাকে তৃতীয় ফুঁ গোনেন। কুরতুবী আবার দুই ফুঁয়ের প্রমাণ হিসেবে মুসলিমে সংকলিত আব্দুল্লাহ ইবন আমরের একটি হাদীসের কথা বলেন। আর এই হাদীসে আছে একবার বেহুঁশ হওয়া, তারপর আর মাত্র একটি ফুঁ। আরেকটি কথা বলা দরকার। হাদীসে 'সবচেয়ে মন্দ মানুষ' তারা, যারা থেকে যাবে যখন কোনো মুমিন আর বেঁচে নেই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়কে এই নামে ডাকার কোনো অনুমতি এ হাদীস কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Kept From the Dread",
          "bn": "যাদের ভয় ছুঁতে পারবে না"
        },
        "p": [
          {
            "en": "Illa man shaʾa Allah: except whom Allah wills. Who are they? The largest group of answers says the martyrs. Ibn Kathir: they are alive with their Lord and provided for. At-Tabari gives it with it is said, adding that they count among the dead only to the people of this world. Al-Baghawi has it from Ibn Abbas through Sa'id ibn Jubayr and Ata: terror does not reach them. Al-Qurtubi has Sa'id picture them girded with swords around the Throne, and al-Qushayri counts the prophets among them.",
            "bn": "ইল্লা মান শাআল্লাহ: তবে আল্লাহ যাদের চান। তারা কারা? সবচেয়ে বড় দলের উত্তর: শহীদেরা। ইবন কাসীর বলেন, তারা তাদের রবের কাছে জীবিত, রিযিক পাচ্ছে। তাবারী কথাটি আনেন 'বলা হয়' দিয়ে, আর যোগ করেন যে দুনিয়ার মানুষের চোখেই কেবল তারা মৃতদের দলে। বাগাভী এটি এনেছেন ইবন আব্বাস থেকে, সাঈদ ইবন জুবাইর ও আতার সূত্রে: আতঙ্ক তাদের কাছে পৌঁছাবে না। কুরতুবীর বর্ণনায় সাঈদ তাদের ছবি আঁকেন, তলোয়ার ঝুলিয়ে আরশের চারপাশে। কুশাইরী নবীদেরও তাদের মধ্যে গোনেন।"
          },
          {
            "en": "A second group says angels. Al-Kalbi and Muqatil, in al-Baghawi, name Jibril, Mika'il, Israfil and the angel of death; al-Hasan, in al-Qurtubi, speaks of groups of angels who die between the blasts. Ad-Dahhak, in al-Baghawi, names Ridwan, the hur, Malik and the keepers of the Fire. Others in al-Qurtubi say the hur al-ʿin, or the believers, because 27:89 promises the doers of good safety from that Day's terror. Al-Muyassar and as-Sa'di name no group: those Allah honoured and kept from fear.",
            "bn": "দ্বিতীয় দল বলে, ফেরেশতারা। বাগাভীর বর্ণনায় কালবী ও মুকাতিল নাম নেন জিবরীল, মীকাঈল, ইসরাফীল আর মৃত্যুর ফেরেশতার। কুরতুবীর বর্ণনায় হাসান বলেন ফেরেশতাদের কয়েকটি দলের কথা, যারা দুই ফুঁয়ের মাঝে মারা যাবে। বাগাভীর বর্ণনায় দাহহাক নাম নেন রিদওয়ান, হুর, মালিক আর জাহান্নামের প্রহরীদের। কুরতুবী আরও কিছু মত আনেন: হুরুল ঈন, কিংবা মুমিনেরা, কারণ ২৭:৮৯ নেককারদের সেদিনের আতঙ্ক থেকে নিরাপত্তার ওয়াদা দিয়েছে। মুয়াসসার আর সা'দী কোনো দলের নাম নেন না। তাদের কথায়: আল্লাহ যাদের সম্মান দিয়েছেন আর ভয় থেকে আগলে রেখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an ties the answer to the count: those who make the terror and the swoon one blast read the exception as the special angels, as in 39:68, and those who separate them read it as the martyrs. At-Tabari also transmits a long report of the Horn, raised to the Prophet ﷺ through Isma'il ibn Rafi', on the blasts and on the martyrs. It is not in the collections checked here; al-Qurtubi relies on it, while a scholar he quotes held that no sound report names the excepted. Nothing here rests on it.",
            "bn": "মাআরিফুল কুরআন উত্তরটাকে ফুঁয়ের সংখ্যার সঙ্গে মিলিয়ে দেখে। যারা আতঙ্ক আর বেহুঁশ হওয়াকে একই ফুঁ ধরেন, তারা ৩৯:৬৮-এর মতো এখানেও ব্যতিক্রম বলতে বিশেষ ফেরেশতাদের বোঝেন। আর যারা দুটিকে আলাদা ধরেন, তারা বোঝেন শহীদদের। তাবারী শিঙ্গা নিয়ে একটি দীর্ঘ বর্ণনাও আনেন, ইসমাঈল ইবন রাফির সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো, ফুঁ আর শহীদদের প্রসঙ্গে। যাচাই করা হাদীস সংকলনগুলোতে এটি পাওয়া যায়নি। কুরতুবী এর উপর ভর দেন, অথচ তাঁরই উদ্ধৃত এক আলেম বলেছেন, কারা ব্যতিক্রম তা নির্দিষ্ট করে কোনো সহীহ বর্ণনা আসেনি। এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Musa Holding the Throne",
          "bn": "আরশ ধরে মূসা (আঃ)"
        },
        "p": [
          {
            "en": "Under the same exception, al-Baghawi brings, with his own chain, a hadith of Abu Hurayra (RA) about Musa (AS). Al-Bukhari records a version of it in his Sahih (4813), from Abu Hurayra: \"I will be the first to raise my head after the second blowing of the trumpet and will see Moses hanging the Throne, and I will not know whether he had been in that state all the time or after the blowing of the trumpet.\" No tafsir fetched here ties al-Bukhari's wording to this verse itself.",
            "bn": "এই একই ব্যতিক্রমের আলোচনায় বাগাভী নিজের সনদে আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন মূসা (আঃ)-কে নিয়ে। বুখারী তাঁর সহীহ গ্রন্থে (৪৮১৩) আবু হুরায়রা থেকে এর একটি রূপ সংকলন করেছেন: \"إِنِّي أَوَّلُ مَنْ يَرْفَعُ رَأْسَهُ بَعْدَ النَّفْخَةِ الآخِرَةِ، فَإِذَا أَنَا بِمُوسَى مُتَعَلِّقٌ بِالْعَرْشِ فَلاَ أَدْرِي أَكَذَلِكَ كَانَ أَمْ بَعْدَ النَّفْخَةِ\", অর্থাৎ শেষ ফুঁয়ের পর আমিই প্রথম মাথা তুলব। তখন দেখব মূসা আরশ ধরে আছেন। জানি না তিনি কি আগে থেকেই এভাবে ছিলেন, নাকি ফুঁয়ের পরে। বুখারীর এই শব্দগুলোকে এখানে পড়া কোনো তাফসীর সরাসরি এ আয়াতের সঙ্গে যুক্ত করেনি।"
          },
          {
            "en": "Notice what the Prophet ﷺ says of himself: I will not know. The one who will be first to raise his head leaves open whether Musa (AS) had been in that state all along or came to it after the blast. Al-Baghawi also relays, with it is narrated and no chain, an account of the angels dying one after another; it is mentioned here and not retold. Where the sound texts stop, the reader can stop too, and give the space left open to the One who wills.",
            "bn": "লক্ষ করুন, নবী ﷺ নিজের সম্পর্কে কী বলছেন: আমি জানি না। যিনি সবার আগে মাথা তুলবেন, তিনিও খোলা রাখছেন, মূসা (আঃ) কি আগে থেকেই ওই অবস্থায় ছিলেন, নাকি ফুঁয়ের পরে সেখানে পৌঁছেছেন। বাগাভী 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়া, ফেরেশতাদের একে একে মৃত্যুর একটি বিবরণও আনেন। এখানে শুধু তার উল্লেখ রইল, বর্ণনা নয়। সহীহ বর্ণনা যেখানে থেমে যায়, পাঠকও সেখানে থামতে পারেন। যে প্রশ্ন খোলা রইল, তা ছেড়ে দিন সেই সত্তার হাতে, যিনি চান।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Lags Behind",
          "bn": "কেউ পিছিয়ে থাকবে না"
        },
        "p": [
          {
            "en": "Wa-kullun atawhu dakhirin: and all came to Him humbled. Ibn Abbas and Qatada, both in at-Tabari, give one word for dakhirin: saghirin, abased. Ibn Kathir adds obedient: no one lags behind His command, and he sets beside it 17:52 and 30:25. As-Sa'di says abased and lowly, citing 19:93, where all in the heavens and the earth come to the Most Merciful as servants. On that Day, he writes, the leaders and the led are equal in lowliness before the Owner of all dominion.",
            "bn": "ওয়া কুল্লুন আতাওহু দাখিরীন: আর সবাই তাঁর কাছে এল বিনীত হয়ে। তাবারীর বর্ণনায় ইবন আব্বাস ও কাতাদা 'দাখিরীন'-এর অর্থ দেন এক শব্দে: সাগিরীন, অপদস্থ। ইবন কাসীর সঙ্গে যোগ করেন অনুগত হয়ে: তাঁর হুকুম থেকে কেউ পিছিয়ে থাকবে না। পাশে তিনি রাখেন ১৭:৫২ আর ৩০:২৫ আয়াত। সা'দী বলেন, অপদস্থ আর হীন হয়ে, আর উদ্ধৃত করেন ১৯:৯৩, যেখানে আসমান-জমিনের সবাই দয়াময়ের কাছে আসে বান্দা হয়ে। তাঁর ভাষায়, সেদিন নেতা আর অনুসারী সবাই মালিকুল মুলকের সামনে একই রকম নত।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, explains the link with the terror: a frightened man thinks only of fleeing what frightens him, and when the Horn was blown they were terrified and found no escape from Allah. The word is read two ways. Ibn Mas'ud, al-A'mash, Hamza and Hafs read atawhu, they came to Him, as printed here; the others read atuhu, comers to Him, as in 19:95. At-Tabari calls both widely read and close in meaning: whichever one recites is right.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ আতঙ্কের সঙ্গে এর যোগসূত্র বুঝিয়ে দেন। ভয় পাওয়া মানুষের মাথায় তখন একটাই চিন্তা: যা থেকে ভয়, তা থেকে পালানো। শিঙ্গায় ফুঁ পড়তেই তারা আতঙ্কিত হলো, কিন্তু আল্লাহর কাছ থেকে পালানোর কোনো পথ পেল না। শব্দটি দুইভাবে পড়া হয়। ইবন মাসঊদ, আ'মাশ, হামযা আর হাফস পড়েন 'আতাওহু', তারা তাঁর কাছে এল, যেমনটা এখানে ছাপা আছে। অন্যরা পড়েন 'আতূহু', তাঁর কাছে আগমনকারী, যেমন ১৯:৯৫ আয়াতে। তাবারী বলেন, দুটিই ব্যাপকভাবে প্রচলিত, অর্থও কাছাকাছি। যে পাঠই পড়া হোক, তা সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From That Day's Terror",
          "bn": "সেদিনের আতঙ্ক থেকে নিরাপদ"
        },
        "p": [
          {
            "en": "The scene does not end here. 27:88 turns to the mountains passing like clouds, read in its own place. Then 27:89 and 27:90 answer the fear: whoever comes with a good deed has better than it and is safe from the terror of that Day, and whoever comes with an evil deed is flung face down into the Fire. The word fazaʿ returns in 27:89, and al-Qurtubi records the view that those excepted here are these very doers of good.",
            "bn": "দৃশ্যটা এখানেই শেষ নয়। ২৭:৮৮ চলে যায় মেঘের মতো ভেসে চলা পাহাড়ের দিকে, যার আলোচনা তার নিজের জায়গায়। তারপর ২৭:৮৯ ও ২৭:৯০ এই ভয়ের জবাব দেয়। যে নেক আমল নিয়ে আসবে, সে তার চেয়েও উত্তম প্রতিদান পাবে, আর সেদিনের আতঙ্ক থেকে নিরাপদ থাকবে। যে মন্দ নিয়ে আসবে, তাকে উপুড় করে আগুনে ফেলা হবে। ফাযা' শব্দটি ২৭:৮৯ আয়াতে আবার ফিরে আসে। কুরতুবী একটি মত লিখে রাখেন যে, এখানে যাদের ব্যতিক্রম রাখা হয়েছে, তারা এই নেককারেরাই।"
          },
          {
            "en": "The deniers gathered in 27:83 to 27:85 are described as the text describes them, and these verses license nothing against any living person or community. What they leave the reader is a choice of timing. Every creature will come to Him humbled; that part is not chosen. What is chosen is whether humility comes now, freely, in prayer and in the good deed, or only then, when there is nowhere left to run.",
            "bn": "২৭:৮৩ থেকে ২৭:৮৫ আয়াতে জড়ো করা অস্বীকারকারীদের কথা আয়াত যেভাবে বলেছে, সেভাবেই এসেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এই আয়াতগুলো কোনো অনুমতি দেয় না। পাঠকের সামনে আয়াতগুলো যা রেখে যায়, তা হলো সময় বেছে নেওয়ার সুযোগ। প্রতিটি সৃষ্টি তাঁর কাছে বিনীত হয়েই আসবে, এখানে বাছাইয়ের কিছু নেই। বাছাই শুধু এটুকু: বিনয় কি এখনই আসবে, নিজে থেকে, নামাযে আর নেক আমলে? নাকি আসবে তখন, যখন পালানোর আর কোনো জায়গা থাকবে না?"
          }
        ]
      }
    ]
  },
  "27:88": {
    "sections": [
      {
        "h": {
          "en": "Mountains After the Horn",
          "bn": "শিঙ্গার পরে পাহাড়"
        },
        "p": [
          {
            "en": "Wa-tara al-jibala tahsabuha jamidatan wa-hiya tamurru marra as-sahab: and you see the mountains, thinking them fixed, while they pass as the clouds pass. The verse comes straight after 27:87, where the Horn is blown and all in the heavens and on the earth are struck with terror. As-Sa'di opens his comment with the words wa-min hawlihi, of its terror: the moving mountains are another part of that Day's horror, set beside the fright of 27:87.",
            "bn": "ওয়া তারাল জিবালা তাহসাবুহা জামিদাতাঁও ওয়া হিয়া তামুররু মাররাস সাহাব: তুমি পাহাড়গুলো দেখছ আর ভাবছ সেগুলো স্থির, অথচ সেগুলো চলে যাচ্ছে মেঘের চলার মতো। আয়াতটি এসেছে ঠিক ২৭:৮৭-এর পরে। সেখানে শিঙ্গায় ফুঁ দেওয়া হয়, আর আসমান ও যমীনের সবাই আতঙ্কে কেঁপে ওঠে। সা'দী তাঁর ব্যাখ্যা শুরু করেন 'ওয়া মিন হাওলিহি' কথা দিয়ে, অর্থাৎ সেদিনের ভয়াবহতার মধ্যে এটাও আছে। চলমান পাহাড় সেদিনের আতঙ্কেরই আরেকটি অংশ, ২৭:৮৭-এর ভীতির পাশে রাখা।"
          },
          {
            "en": "The two verses around it are context here, not the subject. Verse 27:87 carries its own question about whom Allah exempts from the terror, and 27:89 and 27:90 then divide those who arrive into the bearers of good and of evil. Between the Horn and that sorting stands this single picture of the earth's heaviest things losing their place. It ends in two short phrases: a statement about Allah's craft, and a reminder that He knows what people do.",
            "bn": "আশপাশের দুই আয়াত এখানে শুধু প্রেক্ষাপট, আলোচনার বিষয় নয়। আল্লাহ কাদেরকে সেই আতঙ্ক থেকে বাদ রাখবেন, সে প্রশ্ন ২৭:৮৭-এর নিজস্ব আলোচনা। আর ২৭:৮৯ ও ২৭:৯০ আয়াত যারা উপস্থিত হবে তাদের ভাগ করে নেক আমলওয়ালা আর বদ আমলওয়ালায়। শিঙ্গার ফুঁ আর সেই ভাগাভাগির মাঝখানে দাঁড়িয়ে আছে এই একটি দৃশ্য: পৃথিবীর সবচেয়ে ভারী জিনিসগুলো নিজের জায়গা হারাচ্ছে। দৃশ্যটি শেষ হয় দুটি ছোট বাক্যে। একটি আল্লাহর কারিগরির কথা, অন্যটি মনে করিয়ে দেয়, মানুষ যা করে তিনি তা জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Still to the Eye",
          "bn": "চোখে স্থির, আসলে চলমান"
        },
        "p": [
          {
            "en": "What does jamida mean here? At-Tabari reports from Ibn Abbas (RA) the one-word gloss qa'imah, standing, al-Qurtubi quotes him the same way, and al-Baghawi gives qa'imah waqifah, standing and halted. The Muyassar puts it as waqifah mustaqirrah, halted and settled. Al-Qurtubi adds that tara here is seeing with the eye: had it been a judgement of the mind, the verb would have taken two objects. The verse is describing a sight, and a sight that misleads.",
            "bn": "এখানে জামিদা শব্দের অর্থ কী? তাবারী ইবন আব্বাস (রাঃ) থেকে এক শব্দের ব্যাখ্যা আনেন: কায়িমা, দাঁড়িয়ে থাকা। কুরতুবীও তাঁর থেকে একই কথা উদ্ধৃত করেন। বাগাভী বলেন কায়িমা ওয়াকিফা, দাঁড়ানো ও থেমে থাকা। মুয়াসসার বলে ওয়াকিফা মুসতাকিররা, থেমে থাকা ও স্থিত। কুরতুবী আরও বলেন, এখানে 'তারা' মানে চোখে দেখা। মনের বিচার বোঝালে ক্রিয়াটি দুটি কর্ম নিত। অর্থাৎ আয়াত একটি দৃশ্যের বর্ণনা দিচ্ছে, আর দৃশ্যটি চোখকে ধোঁকা দেয়।"
          },
          {
            "en": "At-Tabari explains why the eye is fooled. The mountains are gathered together and then set moving, and whoever watches thinks, because of how much of them there is, that they are standing, while they move at a fast pace. He supports this with a line of poetry describing an army so vast it seems halted while its mounts are trotting. At-Tabari attributes the line to al-Ja'di; al-Qurtubi quotes the same line and attributes it to an-Nabigha.",
            "bn": "চোখ কেন ভুল দেখে, তাবারী তা খুলে বলেন। পাহাড়গুলোকে একত্র করা হয়, তারপর চালানো হয়। যে দেখে, সে পরিমাণের বিশালতার কারণে মনে করে সেগুলো দাঁড়িয়ে আছে, অথচ সেগুলো দ্রুত চলছে। এর সমর্থনে তিনি কবিতার একটি চরণ আনেন। তাতে এক বিশাল বাহিনীর বর্ণনা, যাকে থেমে থাকা মনে হয়, অথচ তার বাহনগুলো দুলকি চালে ছুটছে। তাবারী চরণটি জা'দীর বলে উল্লেখ করেন। কুরতুবী একই চরণ উদ্ধৃত করেন নাবিগার নামে।"
          },
          {
            "en": "Al-Qurtubi, quoting al-Qutabi, and al-Baghawi in nearly the same words, turn this into a general rule. Anything huge, and any great mass, outruns the eye because of its size and the distance between its edges, so the onlooker reckons it standing while it is moving. Al-Baghawi draws the parallel himself: the movement of the mountains will not be seen on the Day of Resurrection because of their greatness, just as the movement of clouds is not seen because of theirs.",
            "bn": "কুরতুবী কুতাইবীর কথা উদ্ধৃত করে, আর বাগাভী প্রায় একই ভাষায়, বিষয়টিকে একটি সাধারণ নিয়মে পরিণত করেন। বিশাল কোনো জিনিস বা বিরাট কোনো সমষ্টির পুরোটা চোখ ধরতে পারে না। তার আকার বড়, এক প্রান্ত থেকে অন্য প্রান্তের দূরত্বও অনেক। তাই দর্শক তাকে থেমে আছে ভাবে, অথচ সেটি চলছে। তুলনাটা বাগাভী নিজেই টানেন: কিয়ামতের দিন পাহাড়ের চলা চোখে পড়বে না তার বিশালতার কারণে, যেমন মেঘের চলাও বিশালতার কারণে চোখে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Placed on the Last Day",
          "bn": "দৃশ্যটি শেষ দিনের"
        },
        "p": [
          {
            "en": "On when this happens, the commentaries that name a time agree. Al-Baghawi names the Day of Resurrection outright. Al-Qurtubi quotes al-Qushayri: wa-hadha yawm al-qiyamah, and this is the Day of Resurrection. As-Sa'di, as seen, files the scene under the Day's terror and describes the mountains as having suffered every hardship, crumbling and then fading away into scattered dust. Al-Baghawi and al-Qurtubi both report that they travel as clouds travel until they fall onto the earth and are levelled with it.",
            "bn": "এ ঘটনা কখন ঘটবে, যেসব তাফসীর সময়ের কথা বলে, তারা সে প্রশ্নে একমত। বাগাভী সরাসরি কিয়ামতের দিনের নাম নেন। কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন: ওয়া হাযা ইয়াওমুল কিয়ামাহ, এটা কিয়ামতের দিন। সা'দী, আগেই দেখা গেছে, দৃশ্যটিকে রাখেন সেদিনের আতঙ্কের মধ্যে। তাঁর বর্ণনায় পাহাড়ের উপর দিয়ে সব রকম কঠিন অবস্থা বয়ে যায়, সেগুলো চূর্ণ হয়, তারপর মিলিয়ে গিয়ে ছড়ানো ধুলো হয়ে যায়। বাগাভী ও কুরতুবী দুজনেই বলেন, পাহাড় মেঘের মতো চলতে চলতে মাটিতে পড়ে যায় আর মাটির সঙ্গে সমান হয়ে যায়।"
          },
          {
            "en": "Ibn Kathir reads tamurru as tazulu 'an amakiniha, they leave their places, and lets the Qur'an explain itself. He sets beside the verse 52:9 and 52:10, the Day the sky sways and the mountains move off; 20:105 to 20:107, where they are blasted to dust and the ground is left a level plain with no dip or rise; and 18:47, the Day We set the mountains moving and you see the earth laid bare.",
            "bn": "ইবন কাসীর 'তামুররু' শব্দের অর্থ করেন 'তাযূলু আন আমাকিনিহা', সেগুলো নিজের জায়গা ছেড়ে সরে যায়। তারপর কুরআন দিয়েই কুরআনের ব্যাখ্যা দেন। আয়াতের পাশে তিনি রাখেন ৫২:৯ ও ৫২:১০, যেদিন আকাশ থরথর করে কাঁপবে আর পাহাড় চলতে থাকবে। রাখেন ২০:১০৫ থেকে ২০:১০৭, যেখানে পাহাড় উড়িয়ে ধুলো করে দেওয়া হবে আর জমি হবে সমতল মাঠ, কোথাও উঁচু-নিচু থাকবে না। আরও রাখেন ১৮:৪৭, যেদিন পাহাড়কে চালিয়ে দেওয়া হবে আর তুমি দেখবে পৃথিবী খোলা পড়ে আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that tara can mean you see or you will see. Read as future, the verse describes the mountains on the Day, seeming fixed while they move, and Ma'arif says most commentators take it this way. Read as present, the preference of Maulana Thanawi, it means you see the mountains now and think they will stand forever, though on the Day they will float like clouds. Either way the passing belongs to the Day of Resurrection.",
            "bn": "মাআরিফুল কুরআন বলে, 'তারা' শব্দের অর্থ 'তুমি দেখছ' হতে পারে, 'তুমি দেখবে'ও হতে পারে। ভবিষ্যৎ অর্থে নিলে আয়াত কিয়ামতের দিনের পাহাড়ের বর্ণনা: সেগুলো স্থির মনে হবে, অথচ চলতে থাকবে। মাআরিফের ভাষ্যমতে অধিকাংশ মুফাসসির এভাবেই বুঝেছেন। বর্তমান অর্থে নিলে, যেটি মাওলানা থানভী গ্রহণ করেছেন, কথাটা দাঁড়ায় এই: তুমি এখন পাহাড় দেখছ আর ভাবছ এগুলো চিরকাল দাঁড়িয়ে থাকবে, অথচ কিয়ামতের দিন এগুলো মেঘের মতো ভেসে চলবে। দুই পাঠেই পাহাড়ের চলে যাওয়া কিয়ামতের দিনের ঘটনা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not an Orbit",
          "bn": "সতর্কবাণী, কক্ষপথের কথা নয়"
        },
        "p": [
          {
            "en": "A reading common in modern times takes this verse as a description of the earth's motion, with the mountains carried along unseen. None of the seven commentaries consulted for this verse says so. Al-Baghawi, al-Qurtubi, Ibn Kathir, as-Sa'di and Ma'arif al-Qur'an place the scene on the Day, Thanawi's present-tense reading included. At-Tabari and the Muyassar explain the sight without naming a time, and neither mentions the earth's motion. This article stays with what they say.",
            "bn": "আধুনিক কালে একটি ব্যাখ্যা বেশ প্রচলিত: এই আয়াত নাকি পৃথিবীর গতির বর্ণনা, যার সঙ্গে পাহাড়ও অলক্ষ্যে ঘুরছে। এই আয়াতের জন্য যে সাতটি তাফসীর দেখা হয়েছে, তার কোনোটিতে এ কথা নেই। বাগাভী, কুরতুবী, ইবন কাসীর, সা'দী ও মাআরিফুল কুরআন দৃশ্যটিকে রাখেন কিয়ামতের দিনে। থানভীর বর্তমান-কালের পাঠও তার বাইরে নয়। তাবারী ও মুয়াসসার দৃশ্যটির ব্যাখ্যা দেন, সময়ের নাম নেন না, তবে পৃথিবীর গতির কথা তাঁদের কারও লেখায় নেই। এ লেখা তাঁদের কথার মধ্যেই থাকছে।"
          },
          {
            "en": "This is not a small point of method. The verse sits between the Horn and the Reckoning, and its last words turn to what you do. Read as a lesson in astronomy, it becomes something to admire from a distance. Read as the commentators read it, it addresses the reader directly: the ground you count on and the heights you measure yourself against will not stay, and you will stand before Him who knows your deeds.",
            "bn": "পদ্ধতির দিক থেকে এটা ছোট কথা নয়। আয়াতটি আছে শিঙ্গার ফুঁ আর হিসাব-নিকাশের মাঝখানে, আর এর শেষ কথাটা মানুষের আমলের দিকে ফেরে। জ্যোতির্বিদ্যার পাঠ বানিয়ে পড়লে আয়াতটি দূর থেকে মুগ্ধ হয়ে দেখার জিনিস হয়ে যায়। তাফসীরকারেরা যেভাবে পড়েছেন সেভাবে পড়লে আয়াত সরাসরি পাঠকের সঙ্গে কথা বলে। যে মাটির উপর আপনি ভরসা করেন, যে উচ্চতার সঙ্গে নিজেকে মাপেন, তা টিকবে না। আর আপনাকে দাঁড়াতে হবে তাঁর সামনে, যিনি আপনার আমল জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Rock to Mirage",
          "bn": "পাথর থেকে মরীচিকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays, introduced with yuqal, it is said, a scheme that gathers the Qur'an's different descriptions of the mountains into six stages, all ending in the earth emptied of them. First they are crushed, before the great quake; then they become like carded wool, when the sky becomes like molten metal, as 70:8 and 70:9 join the two; then like scattered dust; then they are blasted away by winds, so that the ground beneath is laid bare.",
            "bn": "কুরতুবী 'ইউকালু', অর্থাৎ 'বলা হয়' কথাটি দিয়ে একটি বিন্যাস তুলে ধরেন। পাহাড় সম্পর্কে কুরআনের ভিন্ন ভিন্ন বর্ণনাকে তাতে ছয়টি ধাপে সাজানো হয়েছে, আর সব ধাপের শেষ এক জায়গায়: পৃথিবী পাহাড়শূন্য হয়ে যাওয়া। প্রথমে পাহাড় চূর্ণ হয়, বড় ভূকম্পনের আগে। তারপর হয় ধোনা পশমের মতো, যখন আকাশ হবে গলিত ধাতুর মতো। ৭০:৮ ও ৭০:৯ আয়াত এই দুটিকে একসঙ্গে বলেছে। তারপর হয় ছড়ানো ধুলোর মতো। তারপর বাতাস এসে সেগুলো উড়িয়ে নেয়, যাতে নিচের জমি বেরিয়ে পড়ে।"
          },
          {
            "en": "The fifth stage is this verse. The winds lift the dust above the earth, spread through the air, and whoever looks from far off takes it, for its density, to be solid bodies, though in truth it is passing. The sixth is the mirage: whoever looks at where the mountains stood finds nothing of them. Ma'arif al-Qur'an gives a similar ladder, citing al-Qurtubi and Ruh al-Ma'ani, and says some stages come with the first blowing of the Horn, some after the second.",
            "bn": "পঞ্চম ধাপটিই এই আয়াত। বাতাস ধুলোকে পৃথিবীর উপরে তুলে ছড়িয়ে দেয়। দূর থেকে যে দেখে, ঘনত্বের কারণে সে ভাবে এগুলো নিরেট দেহ, অথচ আসলে তা চলে যাচ্ছে। ষষ্ঠ ধাপ মরীচিকা: যেখানে পাহাড় ছিল, সেদিকে তাকালে তার কিছুই আর পাওয়া যায় না। মাআরিফুল কুরআন কুরতুবী ও রূহুল মাআনীর বরাতে প্রায় একই রকম ধাপ বর্ণনা করে। তার ভাষ্যমতে কিছু ধাপ আসবে শিঙ্গার প্রথম ফুঁয়ের সঙ্গে, কিছু আসবে দ্বিতীয় ফুঁয়ের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Parables in the Margin",
          "bn": "পাশে রাখা তিন উপমা"
        },
        "p": [
          {
            "en": "After the plain reading, al-Qurtubi adds that it has also been said the verse is a mathal, a parable, and relays from al-Mawardi three such readings. In the first, attributed to Sahl ibn Abdullah, it is a parable of this world: the onlooker thinks it standing like the mountains, while it is taking its share of passing away, like the clouds. In the second, it is a parable of faith, which you think fixed in the heart while its deeds rise towards the heavens.",
            "bn": "সরল অর্থের পরে কুরতুবী যোগ করেন, এ কথাও বলা হয়েছে যে আয়াতটি একটি মাসাল, উপমা। এ ধরনের তিনটি ব্যাখ্যা তিনি মাওয়ারদী থেকে আনেন। প্রথমটি সাহল ইবন আবদুল্লাহর নামে: এটা দুনিয়ার উপমা। দর্শক দুনিয়াকে পাহাড়ের মতো দাঁড়িয়ে থাকা ভাবে, অথচ মেঘের মতো সে নিজের ভাগের বিলয়ের দিকে এগিয়ে চলেছে। দ্বিতীয়টিতে এটা ঈমানের উপমা। আপনি ভাবেন ঈমান হৃদয়ে স্থির বসে আছে, অথচ তার আমল উপরে আসমানের দিকে উঠে যাচ্ছে।"
          },
          {
            "en": "In the third, it is a parable of a person at the moment the soul leaves, when the soul sets out towards the Throne. Al-Qurtubi gives these after the literal account and does not set them against it. They are best held that way, as lessons drawn alongside the plain meaning rather than in place of it. The first comes close to what the verse asks of any reader: not to mistake what looks settled for what will last.",
            "bn": "তৃতীয়টিতে এটা রূহ বেরিয়ে যাওয়ার মুহূর্তে মানুষের উপমা, যখন রূহ আরশের দিকে যাত্রা করে। কুরতুবী এগুলো এনেছেন আক্ষরিক ব্যাখ্যার পরে, তার বিপরীতে দাঁড় করাননি। এগুলোকে সেভাবেই রাখা ভালো: সরল অর্থের জায়গা দখল করে নয়, তার পাশে টানা শিক্ষা হিসেবে। প্রথম উপমাটি আয়াতের সেই দাবির খুব কাছে, যা যেকোনো পাঠকের কাছে আয়াত রাখে: যা স্থির দেখায়, তাকে চিরস্থায়ী ভেবে বসবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sun'a Allah, Read as Grammar",
          "bn": "সুনআল্লাহ: ব্যাকরণের চোখে"
        },
        "p": [
          {
            "en": "Then comes sun'a Llahi alladhi atqana kulla shay': the work of Allah, who perfected all things. Why is sun'a in the accusative? Al-Qurtubi reports that for al-Khalil and Sibawayh it is a masdar, a verbal noun: once Allah has said they pass as the clouds pass, that statement already implies He has made this happen, a making. Al-Baghawi states the same in two words, nasb 'ala al-masdar. On this reading the phrase seals what came before it.",
            "bn": "এরপর আসে: সুনআল্লাহিল্লাযী আতকানা কুল্লা শাইয়িন, আল্লাহর কারিগরি, যিনি প্রতিটি জিনিস নিখুঁত করেছেন। 'সুনআ' শব্দে যবর কেন? কুরতুবী জানান, খলীল ও সীবাওয়াইহের মতে এটি মাসদার, ক্রিয়াবাচক বিশেষ্য। আল্লাহ যখন বললেন 'সেগুলো মেঘের চলার মতো চলে', তখন সে কথার ভেতরেই আছে যে তিনিই তা ঘটিয়েছেন, এক রকম গড়ে তুলেছেন। বাগাভী একই কথা বলেন দুই শব্দে: নাসব আলাল মাসদার, মাসদার হিসেবে যবরযুক্ত। এই পাঠে বাক্যাংশটি আগের কথার উপর সিলমোহর।"
          },
          {
            "en": "Al-Qurtubi gives two other possibilities. The accusative may express urging, unzuru sun'a Allah, look at the work of Allah; on that reading the reciter may pause at as-sahab, which the first reading does not allow. Or it may be read in the nominative, as dhalika sun'u Allah, that is the work of Allah, which is how the Muyassar and as-Sa'di paraphrase it. All three keep the same sense: what happens to the mountains is Allah's doing.",
            "bn": "কুরতুবী আরও দুটি সম্ভাবনা দেখান। যবরটি উদ্বুদ্ধ করার অর্থেও হতে পারে, উনযুরূ সুনআল্লাহ, আল্লাহর কারিগরি দেখো। সেই পাঠে 'আস-সাহাব' শব্দে থামা যায়, প্রথম পাঠে যেখানে থামা হয় না। আবার পেশ দিয়েও পড়া যায়, যাতে অর্থ হয় যালিকা সুনউল্লাহ, এটা আল্লাহর কারিগরি। মুয়াসসার ও সা'দী এভাবেই অর্থ করেছেন। তিনটি পাঠেই মূল কথা এক: পাহাড়ের যা ঘটছে, তা আল্লাহরই কাজ।"
          },
          {
            "en": "Atqana is glossed by at-Tabari's sources: Ibn Abbas (RA), by one chain, ahkama kulla shay', He made everything sound, and by another, ahsana kulla shay'in khalaqahu wa-awthaqahu, He made fine and firm all He created; Mujahid, awthaqa kulla shay'in wa-sawwa, He made everything firm and proportioned. Al-Qurtubi defines itqan as ihkam and adds az-Zuhri's note that it goes back to Ibn Taqin, an archer of 'Ad whose arrow never missed.",
            "bn": "আতকানা শব্দের অর্থ তাবারী তাঁর বর্ণনাকারীদের সূত্রে দেন। এক সনদে ইবন আব্বাস (রাঃ) বলেন: আহকামা কুল্লা শাইয়িন, তিনি প্রতিটি জিনিস মজবুত করেছেন। আরেক সনদে বলেন: যা কিছু সৃষ্টি করেছেন, সুন্দর ও দৃঢ় করে গড়েছেন। মুজাহিদ বলেন: আওসাকা কুল্লা শাইয়িন ওয়া সাওয়া, সবকিছু দৃঢ় ও সুসমঞ্জস করেছেন। কুরতুবী ইতকানের সংজ্ঞা দেন ইহকাম, মজবুত করা। সঙ্গে যুহরীর একটি কথা আনেন: শব্দটির মূল ইবন তাকিন, আদ জাতির এক তীরন্দাজ, যার তীর কখনো লক্ষ্যভ্রষ্ট হতো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Maker Who Unmakes",
          "bn": "যিনি গড়েন, তিনিই ভাঙেন"
        },
        "p": [
          {
            "en": "How far back does the phrase reach? Ma'arif al-Qur'an offers two answers. It may cover everything in the passage that shows Allah's power, the alternation of night and day in 27:86, the Horn and what follows it, so that none of it should astonish anyone, since its Maker is the Lord of the worlds. Or it may belong only to the mountains, so that their seeming still while moving is no wonder for Him who is all-powerful.",
            "bn": "বাক্যাংশটির টান কতদূর পর্যন্ত? মাআরিফুল কুরআন দুটি উত্তর দেয়। হতে পারে এটি পুরো অংশে আল্লাহর ক্ষমতার যত নিদর্শন এসেছে, সবকিছুর সঙ্গে যুক্ত: ২৭:৮৬ আয়াতে রাত-দিনের পালাবদল, শিঙ্গার ফুঁ আর তার পরের ঘটনা। তাহলে এর কোনোটিতেই কারও অবাক হওয়ার কিছু নেই, কারণ এসবের স্রষ্টা জগতসমূহের রব। আবার হতে পারে এটি শুধু পাহাড়ের সঙ্গে যুক্ত। তাহলে অর্থ দাঁড়ায়, চলমান পাহাড় স্থির দেখানো সর্বশক্তিমানের কাছে বিস্ময়ের কিছু নয়।"
          },
          {
            "en": "Ibn Kathir joins the two halves: He does that by His great power, He who perfected all He created and placed in it the wisdom He placed. The thought is worth sitting with. The same skill that once made the mountains firm is the skill that now moves them. Their firmness was never their own. It was a made thing, held in place for a term, and He who perfected it is He who ends it.",
            "bn": "ইবন কাসীর দুই অংশকে জুড়ে দেন: তিনি তা করেন নিজের মহান ক্ষমতায়, তিনিই তো যা কিছু সৃষ্টি করেছেন সব নিখুঁত করেছেন এবং তাতে যতটা হিকমত রাখার রেখেছেন। কথাটা নিয়ে একটু থামা দরকার। যে নৈপুণ্যে পাহাড় একদিন মজবুত হয়েছিল, সেই নৈপুণ্যেই আজ তা সরে যাচ্ছে। পাহাড়ের অটলতা কখনো তার নিজের ছিল না। ওটা ছিল গড়ে দেওয়া জিনিস, নির্দিষ্ট সময়ের জন্য জায়গায় ধরে রাখা। যিনি তা নিখুঁত করেছিলেন, তিনিই তার ইতি টানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Aware of Every Deed",
          "bn": "প্রতিটি আমলের খবর রাখেন"
        },
        "p": [
          {
            "en": "The verse closes on innahu khabirun bima taf'alun: indeed He is well aware of what you do. At-Tabari, through Qatada, explains it as Allah possessing knowledge and experience of what His servants do, good and evil, obedience and disobedience, and repaying all of them for all of it, good with good and evil with its like. Ibn Kathir and as-Sa'di say the same more briefly: He knows, and He will repay. The verses that follow, 27:89 and 27:90, are that repayment.",
            "bn": "আয়াতের শেষ বাক্য: ইন্নাহু খাবীরুম বিমা তাফআলূন, তোমরা যা করো, তিনি সে বিষয়ে পূর্ণ খবর রাখেন। তাবারী কাতাদার সূত্রে এর ব্যাখ্যা দেন এভাবে: বান্দারা যা করে, ভালো-মন্দ, আনুগত্য ও নাফরমানি, সবকিছুর জ্ঞান ও খবর আল্লাহর আছে। আর তিনি সবাইকে সবকিছুর প্রতিদান দেবেন, ভালোর বদলে ভালো, মন্দের বদলে তারই মতো। ইবন কাসীর ও সা'দী একই কথা বলেন আরও সংক্ষেপে: তিনি জানেন, আর তিনি প্রতিদান দেবেন। পরের দুই আয়াত, ২৭:৮৯ ও ২৭:৯০, সেই প্রতিদানেরই বর্ণনা।"
          },
          {
            "en": "There are two readings of the final verb. Al-Qurtubi reports that the majority read taf'alun, you do, addressing the listener, while Ibn Kathir the reciter, Abu 'Amr and Hisham read yaf'alun, they do. Al-Baghawi names Ibn Kathir and the people of Basra for the second. Read either way, the line turns the scene of vanishing mountains into a reckoning: when the landmarks are gone, what remains in view is what people did.",
            "bn": "শেষ ক্রিয়াটির দুটি কিরাআত আছে। কুরতুবী জানান, অধিকাংশ কারী পড়েন 'তাফআলূন', তোমরা করো, শ্রোতাকে সম্বোধন করে। আর কারী ইবন কাসীর, আবু আমর ও হিশাম পড়েন 'ইয়াফআলূন', তারা করে। বাগাভী দ্বিতীয় পাঠের জন্য ইবন কাসীর ও বসরার কারীদের নাম নেন। যেভাবেই পড়া হোক, বাক্যটি পাহাড় মিলিয়ে যাওয়ার দৃশ্যকে হিসাবের দৃশ্যে পরিণত করে। সব চিহ্ন যখন হারিয়ে যায়, চোখের সামনে থাকে শুধু মানুষের আমল।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. Al-Qurtubi cites a saying of the Prophet ﷺ on doing work with itqan without naming a source, so it is left aside here. A general narration, not attached to this verse, pictures the ground once the mountains are gone. Muslim records in his Sahih (2790) from Sahl ibn Sa'd (RA) that the Messenger of Allah ﷺ said: The people will be assembled on the Day of Resurrection on a white plain with a reddish tinge like the loaf of white bread with no marks set up for anyone.",
            "bn": "এখানে পড়া কোনো তাফসীর এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। কাজ ইতকানের সঙ্গে করা নিয়ে নবী ﷺ-এর একটি বাণী কুরতুবী উল্লেখ করেছেন, কিন্তু উৎসের নাম দেননি, তাই এখানে তা রাখা হলো না। একটি সাধারণ বর্ণনা, যা এই আয়াতের সঙ্গে যুক্ত নয়, পাহাড় চলে যাওয়ার পরের জমির ছবি দেয়। মুসলিম তাঁর সহীহ গ্রন্থে (২৭৯০) সাহল ইবন সা'দ (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: কিয়ামতের দিন মানুষকে সমবেত করা হবে লালচে আভাযুক্ত সাদা এক সমতল ভূমিতে, যেন মিহি আটার রুটি, সেখানে কারও জন্য কোনো চিহ্ন থাকবে না।"
          }
        ]
      }
    ]
  },
  "27:90": {
    "sections": [
      {
        "h": {
          "en": "The Pair's Second Half",
          "bn": "নেকির পরে মন্দের পালা"
        },
        "p": [
          {
            "en": "Wa man ja'a bis-sayyi'ati fa-kubbat wujuhuhum fin-nar: and whoever comes with the evil deed, their faces are flung into the Fire; are you repaid anything except what you used to do? The verse is the second half of a pair. 27:87 sounded the Horn and brought every creature to Allah humbled, and 27:88 set the mountains passing like clouds. Then 27:89 opened the account: whoever comes with the good deed has better than it, and is safe from the terror of that Day. This verse gives the other side.",
            "bn": "ওয়া মান জাআ বিস-সাইয়্যিআতি ফাকুব্বাত উজূহুহুম ফিন-নার: আর যে মন্দ আমল নিয়ে আসবে, মুখ থুবড়ে তাদের আগুনে ফেলা হবে; তোমরা যা করতে, তার বাইরে কি অন্য কিছুর প্রতিদান তোমাদের দেওয়া হচ্ছে? আয়াতটি একটি জোড়ার দ্বিতীয় অর্ধেক। ২৭:৮৭ আয়াতে শিঙ্গা বেজেছে, সব সৃষ্টি বিনীত হয়ে আল্লাহর কাছে এসেছে। ২৭:৮৮ আয়াতে পাহাড় মেঘের মতো সরে গেছে। তারপর ২৭:৮৯ আয়াত হিসাবের খাতা খুলেছে: যে নেক আমল নিয়ে আসবে, সে তার চেয়েও উত্তম পাবে, আর সেদিনের আতঙ্ক থেকে নিরাপদ থাকবে। এ আয়াত বলছে অন্য পাশের কথা।"
          },
          {
            "en": "Both verses open with the same two words, man ja'a, whoever comes. Ibn Kathir reads the coming as a meeting: whoever meets Allah as an evil-doer. The wording fixes attention on the moment of arrival and on what a person has with him then. Right after the pair, 27:91 turns to the Prophet ﷺ, who is told to say that he has been commanded to worship the Lord of this city, and 27:92 adds the command to recite the Qur'an. The warning is given first, and then the messenger's own task is named.",
            "bn": "দুটি আয়াতেরই শুরু একই দুই শব্দে: মান জাআ, যে আসবে। ইবন কাসীর এই আসাকে পড়েন সাক্ষাৎ হিসেবে: যে মন্দকর্মী অবস্থায় আল্লাহর সঙ্গে মিলিত হবে। শব্দচয়ন মনোযোগ টেনে নেয় পৌঁছানোর মুহূর্তটির দিকে, আর তখন মানুষের সঙ্গে কী থাকবে, সেদিকে। জোড়াটির ঠিক পরে ২৭:৯১ আয়াত ফেরে নবী ﷺ-এর দিকে। তাঁকে বলতে বলা হয়, তিনি আদিষ্ট হয়েছেন এই নগরীর রবের ইবাদত করতে। ২৭:৯২ আয়াত তার সঙ্গে যোগ করে কুরআন তিলাওয়াতের নির্দেশ। আগে সতর্কবাণী, তারপর রাসূলের নিজের দায়িত্বের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Shirk, Said Again and Again",
          "bn": "বারবার একই জবাব: শিরক"
        },
        "p": [
          {
            "en": "What is the evil deed here? The answer most often recorded is shirk, associating partners with Allah. At-Tabari gives it through his own chains from Ibn 'Abbas (RA), Mujahid, 'Ata', Muhammad ibn Ka'b, Qatada, ad-Dahhak and al-Hasan. Mujahid and Qatada set it against the good deed of the previous verse, which Mujahid calls the word of sincerity and Qatada simply sincerity. Ibn Zayd puts two words side by side: the evil deed is shirk, kufr. Al-Baghawi glosses the phrase with the single word shirk.",
            "bn": "এখানে মন্দ আমল বলতে কী বোঝানো হয়েছে? সবচেয়ে বেশি যে জবাব বর্ণিত হয়েছে, তা হলো শিরক, অর্থাৎ আল্লাহর সঙ্গে শরীক করা। তাবারী নিজের সনদে এ ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, আতা, মুহাম্মাদ ইবন কা'ব, কাতাদা, দাহহাক ও হাসান থেকে। মুজাহিদ ও কাতাদা একে দাঁড় করান আগের আয়াতের নেক আমলের বিপরীতে। মুজাহিদের ভাষায় সেই নেক আমল হলো ইখলাসের কালিমা, কাতাদার ভাষায় শুধু ইখলাস। ইবন যায়দ দুটি শব্দ পাশাপাশি রাখেন: মন্দ আমল মানে শিরক, কুফর। বাগাভী কথাটির ব্যাখ্যা দেন একটিমাত্র শব্দে: শিরক।"
          },
          {
            "en": "Two reports in at-Tabari press the point hardest. Abu Ma'shar says that Ibrahim used to swear, making no exception, that the good deed is la ilaha illa Allah and the evil deed is shirk. And al-Hakam ibn Aban reports 'Ikrima saying that everything in the Qur'an called the evil deed is shirk. That sweeping rule is 'Ikrima's, reported in his name, and this article does not make it its own. Ibrahim's oath also comes up in this collection's commentary on 6:160, whose wording runs parallel, so it is only named here.",
            "bn": "তাবারীর দুটি বর্ণনা কথাটিকে সবচেয়ে জোর দিয়ে বলে। আবু মা'শার জানান, ইবরাহীম কোনো ব্যতিক্রম না রেখে কসম খেয়ে বলতেন: নেক আমল হলো লা ইলাহা ইল্লাল্লাহ, আর মন্দ আমল হলো শিরক। আর হাকাম ইবন আবান বর্ণনা করেন, ইকরিমা বলেছেন: কুরআনে যেখানেই মন্দ আমলের কথা এসেছে, তা-ই শিরক। এই ঢালাও নিয়মটি ইকরিমার, তাঁর নামেই বর্ণিত। এ লেখা নিয়মটিকে নিজের কথা বানায় না। ইবরাহীমের কসমের কথা এ সংকলনে ৬:১৬০ আয়াতের আলোচনাতেও এসেছে, যার শব্দ এ আয়াতের মতোই। তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "The lists grow longer elsewhere. Ibn Kathir gives nineteen names of those who read the evil deed here as shirk, among them Ibn Mas'ud, Abu Hurayra, Ibn 'Abbas and Anas ibn Malik (RA), with Sa'id ibn Jubayr, 'Ikrima, Ibrahim an-Nakha'i, az-Zuhri and as-Suddi. Al-Qurtubi gives six names, Ibn 'Abbas (RA), an-Nakha'i, Abu Hurayra (RA) and Mujahid among them, and then goes further. It is, he says, the consensus of the people of interpretation that in this verse the good deed is la ilaha illa Allah and the evil deed is shirk. The word consensus is his.",
            "bn": "অন্য তাফসীরে তালিকা আরও লম্বা। ইবন কাসীর এখানকার মন্দ আমলকে শিরক বলে পড়েছেন এমন ১৯ জনের নাম দেন। তাঁদের মধ্যে আছেন ইবন মাসঊদ, আবু হুরায়রা, ইবন আব্বাস ও আনাস ইবন মালিক (রাঃ), আর সাঈদ ইবন জুবায়র, ইকরিমা, ইবরাহীম নাখঈ, যুহরী ও সুদ্দী। কুরতুবী দেন ছয়টি নাম, যার মধ্যে আছেন ইবন আব্বাস (রাঃ), নাখঈ, আবু হুরায়রা (রাঃ) ও মুজাহিদ। তারপর তিনি আরও এক ধাপ এগোন। তাঁর ভাষায়, তাফসীরবিদদের ইজমা আছে যে এ আয়াতে নেক আমল মানে লা ইলাহা ইল্লাল্লাহ, আর মন্দ আমল মানে শিরক। ইজমা শব্দটি তাঁর নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun Wide as Every Wrong",
          "bn": "সব মন্দকে ধরে যে শব্দ"
        },
        "p": [
          {
            "en": "Not every commentator keeps the word to shirk. As-Sa'di calls as-sayyi'ah a generic noun that covers every evil deed, and moves straight on to the faces and the Fire. The Muyassar joins the two readings in a single clause: whoever comes with shirk and with evil, reprehensible deeds. On this wider reading the verse addresses anyone who arrives carrying his wrongs, not only those who set up partners with Allah, though shirk stays inside it.",
            "bn": "সব তাফসীরকার শব্দটিকে শিরকের মধ্যে আটকে রাখেন না। সা'দী বলেন, আস-সাইয়্যিআহ এমন এক জাতিবাচক শব্দ, যা প্রতিটি মন্দ আমলকে ধরে। এরপর তিনি সোজা চলে যান মুখ আর আগুনের কথায়। মুয়াসসার একই বাক্যে দুই পাঠকে জুড়ে দেয়: যে শিরক আর মন্দ, ঘৃণ্য আমল নিয়ে আসবে। এই প্রশস্ত পাঠে আয়াতের কথা শুধু তাদের জন্য নয় যারা আল্লাহর সঙ্গে শরীক করে, বরং যে-ই নিজের অন্যায়ের বোঝা নিয়ে হাজির হবে, তার জন্যও। শিরক অবশ্য এর ভেতরেই থেকে যায়।"
          },
          {
            "en": "Ibn Kathir's own gloss sits between the two. Before he lists any names, he explains the phrase himself: whoever meets Allah as an evil-doer with no good deed to his credit, or a person whose evil deeds have outweighed his good deeds, each according to his measure. That is a reading framed by the balance of deeds, not by shirk alone. Then he adds the long list of those who said shirk, and leaves the two side by side without choosing between them in this place.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা দুইয়ের মাঝামাঝি। কারও নাম তোলার আগে তিনি নিজেই কথাটির অর্থ বলেন: যে মন্দকর্মী অবস্থায় আল্লাহর সঙ্গে মিলিত হবে, তার কোনো নেকি নেই। অথবা যার গুনাহের পাল্লা নেকির পাল্লার চেয়ে ভারী হয়ে গেছে। প্রত্যেকে তার নিজের হিসাব অনুযায়ী। এ পাঠের কেন্দ্রে আমলের পাল্লা, শুধু শিরক নয়। তারপর তিনি যোগ করেন শিরক বলেছেন এমন মানুষদের লম্বা তালিকা। দুটি কথা পাশাপাশি থাকে, এ জায়গায় তিনি কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "So there are two sides, and both are on record. At-Tabari's authorities, al-Baghawi and the names gathered by Ibn Kathir and al-Qurtubi hold that the evil deed in this verse is shirk. As-Sa'di, the Muyassar and Ibn Kathir's own gloss read it more widely, as every evil deed, or as a scale tipped towards evil. Al-Qurtubi's claim of consensus and 'Ikrima's rule for the whole Qur'an are their statements. The verse's own word is as-sayyi'ah, and this article does not settle which reading is meant.",
            "bn": "তাহলে দুটি পক্ষ, আর দুটিই লিপিবদ্ধ। তাবারীর বর্ণনাকারীরা, বাগাভী, আর ইবন কাসীর ও কুরতুবীর তালিকার নামগুলো বলে, এ আয়াতে মন্দ আমল মানে শিরক। সা'দী, মুয়াসসার আর ইবন কাসীরের নিজের ব্যাখ্যা শব্দটিকে পড়ে আরও প্রশস্তভাবে: প্রতিটি মন্দ আমল, কিংবা এমন পাল্লা যা মন্দের দিকে ঝুঁকে গেছে। কুরতুবীর ইজমার দাবি আর গোটা কুরআনের জন্য ইকরিমার নিয়ম, দুটিই তাঁদের নিজেদের কথা। আয়াতের নিজের শব্দ আস-সাইয়্যিআহ। কোন পাঠটি উদ্দিষ্ট, এ লেখা তার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces Down Before the Rest",
          "bn": "সবার আগে মুখ"
        },
        "p": [
          {
            "en": "Fa-kubbat wujuhuhum fin-nar. Al-Qurtubi records two short glosses: Ibn 'Abbas (RA) said the faces are thrown, ulqiyat, and ad-Dahhak said they are cast, turihat. Al-Baghawi and as-Sa'di both explain the phrase as being thrown in on their faces. The Muyassar names the doer: Allah throws them face down into the Fire on the Day of Resurrection. In the verse itself the verb is passive and its doer is left unnamed; the paraphrase supplies Him.",
            "bn": "ফাকুব্বাত উজূহুহুম ফিন-নার। কুরতুবী দুটি ছোট ব্যাখ্যা উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেছেন, মুখগুলো ছুড়ে ফেলা হবে, উলকিয়াত। দাহহাক বলেছেন, নিক্ষেপ করা হবে, তুরিহাত। বাগাভী ও সা'দী দুজনেই বলেন, তাদের মুখের ভরে ফেলা হবে। মুয়াসসার কাজটি কার, তা-ও বলে দেয়: কিয়ামতের দিন আল্লাহ তাদের উপুড় করে আগুনে ফেলবেন। আয়াতে ক্রিয়াটি কর্মবাচ্যে, কর্তার নাম নেই। ব্যাখ্যাকার সেই নামটি জুড়ে দেন।"
          },
          {
            "en": "At-Tabari, explaining the closing question, names the doer as well: when Allah flung you on your faces into the Fire. The picture is set against the picture just before it. In 27:89 those who bring the good deed are aminun, secure; here the faces of the others go down first. Ibn Kathir, commenting on 27:89, cites 41:40, which puts the two arrivals side by side: is he who is cast into the Fire better, or he who comes secure on the Day of Resurrection?",
            "bn": "শেষের প্রশ্নটির ব্যাখ্যায় তাবারীও কর্তার নাম বলেন: যখন আল্লাহ তোমাদের মুখের ভরে আগুনে ফেললেন। ছবিটি দাঁড় করানো হয়েছে ঠিক আগের ছবির বিপরীতে। ২৭:৮৯ আয়াতে যারা নেক আমল নিয়ে আসে, তারা আমিনূন, নিরাপদ। আর এখানে অন্যদের মুখ আগে নামে। ২৭:৮৯ আয়াতের আলোচনায় ইবন কাসীর ৪১:৪০ আয়াত উদ্ধৃত করেন, যেখানে দুটি আগমন পাশাপাশি রাখা হয়েছে: যাকে আগুনে নিক্ষেপ করা হবে সে উত্তম, নাকি যে কিয়ামতের দিন নিরাপদে আসবে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Runs Backwards",
          "bn": "উল্টো পথে চলা ক্রিয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both stop on the verb itself. Kababtu al-ina', says al-Qurtubi, means I turned the vessel over onto its face. Al-Baghawi gives kababtu ar-rajul: I threw the man down on his face. In both examples the plain form of the verb takes an object. The form that takes none, to fall or lie face down, is akabba, and al-Baghawi sets inkabba beside it: fa-nkabba wa-akabba, so he fell on his face.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ক্রিয়াটির ওপর থামেন। কুরতুবী বলেন, কাবাবতুল ইনা মানে আমি পাত্রটি উপুড় করে উল্টে দিলাম। বাগাভী উদাহরণ দেন কাবাবতুর রাজুল: আমি লোকটিকে মুখের ভরে ফেলে দিলাম। দুটি উদাহরণেই ক্রিয়ার মূল রূপ কর্ম গ্রহণ করে। যে রূপ কোনো কর্ম নেয় না, অর্থাৎ নিজে উপুড় হয়ে পড়া, সেটি হলো আকাব্বা। বাগাভী তার পাশে রাখেন ইনকাব্বা: ফানকাব্বা ওয়া আকাব্বা, অর্থাৎ সে মুখ থুবড়ে পড়ল।"
          },
          {
            "en": "Al-Qurtubi marks this as unusual. Having said that the intransitive of the verb is akabba, he adds that this rarely comes in the speech of the Arabs. What makes it rare is the direction: the bare verb carries the action onto an object, and the form with the added letter takes none. The verse uses the bare verb, in the passive, kubbat. Grammatically, the faces do not simply fall; something is done to them.",
            "bn": "কুরতুবী বিষয়টিকে অস্বাভাবিক বলে চিহ্নিত করেন। ক্রিয়াটির অকর্মক রূপ আকাব্বা, এ কথা বলার পর তিনি যোগ করেন, আরবদের ভাষায় এমনটা কমই দেখা যায়। বিরল হওয়ার কারণ এর দিক। মূল ক্রিয়াটি কাজটিকে কর্মের ওপর নিয়ে যায়, আর বাড়তি হরফযুক্ত রূপটিই কোনো কর্ম নেয় না। আয়াত ব্যবহার করেছে মূল ক্রিয়াটি, কর্মবাচ্যে: কুব্বাত। ব্যাকরণের দিক থেকে মুখগুলো নিজে থেকে পড়ে যায় না, তাদের ওপর কিছু করা হয়।"
          },
          {
            "en": "One more feature is visible in the wording itself, though none of the commentaries fetched for this verse remarks on it. The verse begins in the singular, man ja'a, whoever comes, and the next clause turns plural: their faces, wujuhuhum. The word man is single in form and open in reach, and the plural shows that this whoever is a crowd. The same turn happens in 27:89, from falahu, he will have, to wa-hum, and they.",
            "bn": "শব্দের গঠনেই আরেকটি বৈশিষ্ট্য চোখে পড়ে, যদিও এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এ নিয়ে কিছু বলেনি। আয়াতের শুরু একবচনে, মান জাআ, যে আসবে। পরের অংশেই বহুবচন: তাদের মুখ, উজূহুহুম। মান শব্দটি রূপে একবচন, কিন্তু অর্থে খোলা। বহুবচন দেখিয়ে দেয়, এই যে-জন আসলে বিরাট এক দল। ২৭:৮৯ আয়াতেও একই মোড়: ফালাহু, সে পাবে, থেকে ওয়া হুম, আর তারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Without a Speaker",
          "bn": "প্রশ্ন আছে, বক্তার নাম নেই"
        },
        "p": [
          {
            "en": "Then comes the question: hal tujzawna illa ma kuntum ta'malun, are you repaid anything except what you used to do? The verse does not say who asks it. At-Tabari explains that the words it is said to them are understood: it is said to them, O mushrikun, and the phrase is left out because the speech itself points to it. Al-Qurtubi supplies the same it is said to them, then leaves the speaker open: it may be the word of Allah, or it may be the word of the angels.",
            "bn": "তারপর আসে প্রশ্ন: হাল তুজযাওনা ইল্লা মা কুনতুম তা'মালূন, তোমরা যা করতে, তার বাইরে কি অন্য কিছুর প্রতিদান তোমাদের দেওয়া হচ্ছে? প্রশ্নটি কে করছে, আয়াত তা বলে না। তাবারী ব্যাখ্যা করেন, এখানে 'তাদের বলা হবে' কথাটি উহ্য। অর্থাৎ তাদের বলা হবে: হে মুশরিকরা। বাক্যটি নিজেই সেদিকে ইঙ্গিত করে, তাই কথাটি বাদ রাখা হয়েছে। কুরতুবীও একই 'তাদের বলা হবে' জুড়ে দেন, তবে বক্তা কে তা খোলা রাখেন। এটি আল্লাহর কথা হতে পারে, আবার ফেরেশতাদের কথাও হতে পারে।"
          },
          {
            "en": "Al-Baghawi names the speakers outright: the keepers of Jahannam say it to them. As-Sa'di keeps it impersonal, and it is said to them. The Muyassar describes the manner rather than the speaker: it is said to them as a rebuke. With the question the verse also changes person. It began with their faces, words spoken about them; it ends with you, words spoken to them. The people described a moment earlier now hear themselves addressed, and the question is put to their faces.",
            "bn": "বাগাভী বক্তার নাম সরাসরি বলেন: জাহান্নামের প্রহরীরা তাদের এ কথা বলবে। সা'দী কথাটিকে নৈর্ব্যক্তিক রাখেন: আর তাদের বলা হবে। মুয়াসসার বক্তার চেয়ে বলার ধরনের কথা বলে: তিরস্কার হিসেবে তাদের এ কথা বলা হবে। প্রশ্নের সঙ্গে আয়াতের পুরুষও বদলে যায়। শুরু হয়েছিল 'তাদের মুখ' দিয়ে, যা তাদের সম্পর্কে বলা। শেষ হলো 'তোমরা' দিয়ে, যা সরাসরি তাদেরকেই বলা। একটু আগে যাদের বর্ণনা দেওয়া হচ্ছিল, এখন তারা নিজেরাই সম্বোধন শুনছে, প্রশ্নটি তাদের মুখের ওপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deed Handed Back",
          "bn": "ফেরত আসা আমল"
        },
        "p": [
          {
            "en": "Illa ma kuntum ta'malun: except what you used to do. Each commentator fills out the short phrase in his own way. Al-Qurtubi reads it as except the recompense of your deeds. At-Tabari widens it: the recompense of what you used to do in the world, deeds that angered your Lord. The Muyassar also adds in the world. Al-Baghawi, holding to his reading of the evil deed, names what was done: what you used to do in the world of shirk.",
            "bn": "ইল্লা মা কুনতুম তা'মালূন: তোমরা যা করতে, তা ছাড়া। ছোট এই কথাটির ব্যাখ্যা প্রত্যেক তাফসীরকার নিজের মতো করে দেন। কুরতুবীর মতে এর অর্থ, তোমাদের আমলের প্রতিদান ছাড়া আর কিছু নয়। তাবারী কথাটিকে আরেকটু খুলে বলেন: দুনিয়াতে তোমরা যা করতে, যা তোমাদের রবকে অসন্তুষ্ট করত, তারই প্রতিদান। মুয়াসসারও 'দুনিয়াতে' কথাটি যোগ করে। বাগাভী মন্দ আমলকে শিরক বলেই পড়েছেন, তাই এখানেও কাজটির নাম বলে দেন: দুনিয়াতে তোমরা যে শিরক করতে।"
          },
          {
            "en": "Ibn Kathir ties the question to his own gloss with the words wa-li-hadha qala, and for this He said. He has just written that each is met according to his measure, whether he came with no good deed at all or with evil deeds that outweighed his good. On his reading, the question gives the reason for that measure: each is repaid with what he did. The phrase kuntum ta'malun describes a way of acting kept up over time. No commentary fetched for this verse attaches a hadith to it.",
            "bn": "ইবন কাসীর প্রশ্নটিকে নিজের ব্যাখ্যার সঙ্গে জুড়ে দেন এই কথায়: ওয়া লিহাযা কালা, আর এ কারণেই তিনি বলেছেন। একটু আগেই তিনি লিখেছেন, প্রত্যেকের হিসাব হবে তার নিজের মাপে। কেউ এসেছে কোনো নেকি ছাড়াই, কারও গুনাহ নেকির চেয়ে ভারী হয়ে গেছে। তাঁর পাঠে প্রশ্নটিই সেই মাপের কারণ বলে দেয়: প্রত্যেকে প্রতিদান পায় নিজের করা কাজের। কুনতুম তা'মালূন কথাটি এমন আচরণের কথা বলে, যা দিনের পর দিন চলেছে। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised for Good, Matched for Evil",
          "bn": "নেকিতে বাড়তি, গুনাহে সমান"
        },
        "p": [
          {
            "en": "Read as a pair, the two verses do not weigh alike. 27:89 promises the bringer of the good deed khayrun minha, better than it. At-Tabari, in the same stretch of his commentary, gives Ibn Zayd's reading of those words: Allah gave him ten for the one, and that is better than it. 'Ikrima, reported there too, says that nothing is better than la ilaha illa Allah, but its bearer has good from it. Here, on the other side, the question reaches only as far as the deed.",
            "bn": "আয়াত দুটি একসঙ্গে পড়লে দেখা যায়, দুই পাল্লা সমান নয়। ২৭:৮৯ আয়াত নেক আমল নিয়ে আসা ব্যক্তিকে কথা দেয় খাইরুম মিনহা, তার চেয়ে উত্তম। তাবারী তাঁর তাফসীরের একই অংশে এ কথার ব্যাখ্যায় ইবন যায়দের বক্তব্য আনেন: আল্লাহ তাকে একটির বদলে দশটি দিয়েছেন, এটাই তার চেয়ে উত্তম। সেখানে ইকরিমার কথাও আছে: লা ইলাহা ইল্লাল্লাহর চেয়ে উত্তম কিছু নেই, তবে যে এটি নিয়ে আসে, সে এর থেকে কল্যাণ পায়। আর এ আয়াতে, অন্য পাশে, প্রশ্নটি আমলের সীমা পেরোয় না।"
          },
          {
            "en": "6:160 puts the same balance in plain words: whoever comes with a good deed will have ten times the like thereof, and whoever comes with an evil deed will not be recompensed except the like thereof; and they will not be wronged. Ma'arif al-Qur'an, on 27:89, adds what the safety of that Day asks of a person now. Every pious person, it says, fears his fate in the Hereafter, as 70:28 teaches, and only after the account do those who bring the good deed live free of fear.",
            "bn": "৬:১৬০ আয়াত একই ভারসাম্য সোজা ভাষায় বলে দেয়: যে নেক আমল নিয়ে আসবে, সে পাবে তার ১০ গুণ; আর যে মন্দ আমল নিয়ে আসবে, তাকে শুধু তার সমান প্রতিদানই দেওয়া হবে, আর তাদের ওপর কোনো জুলুম করা হবে না। মাআরিফুল কুরআন ২৭:৮৯ আয়াতের আলোচনায় দেখায়, সেদিনের নিরাপত্তা আজ মানুষের কাছে কী চায়। তার ভাষায়, দুনিয়াতে প্রত্যেক মুত্তাকী আখিরাতে নিজের পরিণতি নিয়ে ভয়ে থাকে, ৭০:২৮ আয়াত সে শিক্ষাই দেয়। আর হিসাব শেষ হওয়ার পরেই নেক আমল বহনকারীরা সব ভয় থেকে মুক্ত হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Sentence on the Living",
          "bn": "জীবিত কারও ওপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes Allah's judgement on the Day, passed on what each person brings to Him. It gives no one the right to call a living person a mushrik, or to say of anyone alive that his face will be flung into the Fire. Even on the reading that the evil deed is shirk, the verse names a deed, not a person. For everyone still alive the arrival lies ahead, and what he will bring is not yet settled.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের কথা বলে, যেদিন প্রত্যেকে যা নিয়ে আসবে, তার ওপর আল্লাহ ফয়সালা দেবেন। জীবিত কাউকে মুশরিক বলে দেওয়ার, কিংবা কারও সম্পর্কে 'তার মুখ আগুনে পড়বে' বলার অধিকার এ আয়াত কাউকে দেয় না। মন্দ আমলকে শিরক ধরলেও আয়াত একটি আমলের নাম বলছে, কোনো মানুষের নাম নয়। যারা এখনো বেঁচে আছে, তাদের সবার জন্য সেই আগমন সামনে। কে কী নিয়ে যাবে, তা এখনো চূড়ান্ত হয়নি।"
          },
          {
            "en": "So the verse sends the reader back to the present. The faces in the Fire and the question that follows both look back on a life already finished, and its answer was written while that life was being lived. The question of that Day can be asked of oneself today: what am I doing that I would not want handed back? While life lasts, there is time to turn from the evil deed, and to gather the good deed that 27:89 says brings safety from that Day's terror.",
            "bn": "তাই আয়াতটি পাঠককে ফিরিয়ে আনে বর্তমানে। আগুনে পড়া মুখ আর তার পরের প্রশ্ন, দুটোই তাকায় এমন এক জীবনের দিকে, যা শেষ হয়ে গেছে। আর তার জবাব লেখা হয়েছিল সেই জীবন চলার সময়েই। সেদিনের প্রশ্নটি আজই নিজেকে করা যায়: আমি এমন কী করছি, যা ফেরত পেতে চাই না? জীবন যতক্ষণ আছে, মন্দ আমল থেকে ফেরার সময়ও আছে। আর সেই নেক আমল জমানোর সময়ও আছে, যা ২৭:৮৯ আয়াতের ভাষায় সেদিনের আতঙ্ক থেকে নিরাপদ রাখে।"
          }
        ]
      }
    ]
  },
  "27:92": {
    "sections": [
      {
        "h": {
          "en": "The Third Thing Commanded",
          "bn": "তৃতীয় যে নির্দেশ"
        },
        "p": [
          {
            "en": "The declaration began in the verse before. The Prophet is told to say that he was commanded only to worship the Lord of this city, who made it sacred, and to be among those who submit (27:91). Our verse adds the third item to the same list: and to recite the Qur'an (27:92). Al-Qurtubi reads the words as 'and I was commanded to recite the Qur'an,' supplying the governing verb from the sentence before it, so that reciting takes its place beside worship and submission as something ordered rather than chosen.",
            "bn": "ঘোষণার শুরু আগের আয়াতে। আল্লাহ নবী ﷺ-কে বলতে বলেন: আমাকে তো কেবল এই নগরীর রবের ইবাদাত করার আদেশ দেওয়া হয়েছে, যিনি একে সম্মানিত করেছেন, আর আদেশ দেওয়া হয়েছে আমি যেন আত্মসমর্পণকারীদের একজন হই (২৭:৯১)। আমাদের আয়াত একই তালিকায় তৃতীয় কাজটি জুড়ে দেয়: আর যেন কুরআন তিলাওয়াত করি (২৭:৯২)। কুরতুবী এর অর্থ করেন, আর আমাকে আদেশ দেওয়া হয়েছে কুরআন তিলাওয়াত করতে। ক্রিয়াটি তিনি আগের বাক্য থেকে টেনে আনেন। ফলে তিলাওয়াত দাঁড়ায় ইবাদাত আর আত্মসমর্পণের পাশে, নিজের পছন্দের কাজ হিসেবে নয়, আদেশ হিসেবে।"
          },
          {
            "en": "Ibn Kathir fixes what reciting means here. To recite the Qur'an, he writes, is to recite it to the people, to convey it to them, and he lines the phrase up with other verses where the same verb carries that sense: 'This We recite to you of the signs and the wise reminder' (3:58), and 'We recite to you from the account of Moses and Pharaoh in truth' (28:3). The reciting is outward, a handing over. From it he draws the Prophet's own summary of his task: I am a conveyer and a warner.",
            "bn": "এখানে তিলাওয়াত মানে কী, ইবন কাসীর তা স্পষ্ট করে দেন। তিনি লেখেন, কুরআন তিলাওয়াত করা মানে মানুষকে তা পড়ে শোনানো, তাদের কাছে পৌঁছে দেওয়া। যেসব আয়াতে একই ক্রিয়া এই অর্থে এসেছে, তিনি এর পাশে সেগুলো রাখেন: এই আমি তোমার কাছে তিলাওয়াত করছি নিদর্শন ও প্রজ্ঞাময় উপদেশ থেকে (৩:৫৮), আর আমি তোমার কাছে মূসা (আঃ) ও ফেরাউনের বৃত্তান্ত থেকে সত্যসহ তিলাওয়াত করছি (২৮:৩)। তাই এ তিলাওয়াত বাইরের দিকে, অন্যের হাতে তুলে দেওয়া। এখান থেকেই তিনি নবীর ﷺ নিজের মুখে তাঁর কাজের সারকথা টেনে আনেন: আমি তো পৌঁছে দিই আর সতর্ক করি।"
          },
          {
            "en": "The grammarians add a note worth keeping. Al-Qurtubi reports a reading question around the word, and al-Farra' mentions a variant recitation, 'wa an itlu,' though an-Nahhas answers that he knows of nobody who recited it and that it runs against every codex. The point for a reader is small but steadying: the received text is 'wa an atluwa,' reciting as a standing command, not a passing suggestion. The Qur'an is meant to be carried on the tongue, continually, not read once and set down.",
            "bn": "ব্যাকরণবিদদের একটা টীকাও মনে রাখার মতো। কুরতুবী শব্দটি নিয়ে পাঠের একটি প্রশ্নের কথা জানান। ফাররা একটি ভিন্ন কিরাআতের উল্লেখ করেন, ওয়া আন ইতলু। তবে নাহহাস জবাব দেন, এভাবে কেউ পড়েছে বলে তিনি জানেন না, আর এ পাঠ সব মুসহাফের বিপরীত। পাঠকের জন্য কথাটা ছোট, তবু মনকে স্থির করে: প্রচলিত পাঠ হলো ওয়া আন আতলুওয়া, অর্থাৎ তিলাওয়াত এক স্থায়ী আদেশ, ক্ষণিকের পরামর্শ নয়। কুরআন সবসময় জিহ্বায় বয়ে বেড়ানোর জিনিস, একবার পড়ে তুলে রাখার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Recite Is to Deliver",
          "bn": "তিলাওয়াত মানে পৌঁছে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di turns the phrase toward its purpose. I was also commanded, he has the Prophet say, to recite the Qur'an to you, so that you may be guided by it, follow it, and come to know its words and its meanings. Then he adds the line that settles the whole verse: this is what is upon me, and I have carried it out. The recitation is the Prophet's assignment; being guided by it is the listener's. As-Sa'di keeps the two clearly apart, and most of this article lives in that gap.",
            "bn": "সাদী কথাটিকে তার উদ্দেশ্যের দিকে ফিরিয়ে দেন। তাঁর ব্যাখ্যায় নবী ﷺ বলছেন: আমাকে আরও আদেশ দেওয়া হয়েছে তোমাদের কাছে কুরআন তিলাওয়াত করতে, যাতে তোমরা এর দ্বারা হেদায়েত পাও, এর অনুসরণ করো, আর এর শব্দ ও অর্থ জেনে নাও। তারপর তিনি যোগ করেন সেই বাক্য, যা গোটা আয়াতের মীমাংসা করে দেয়: এটুকুই আমার দায়িত্ব, আর তা আমি পালন করেছি। তিলাওয়াত নবীর ﷺ দায়িত্ব; তা থেকে হেদায়েত নেওয়া শ্রোতার। সাদী দুটিকে স্পষ্টভাবে আলাদা রাখেন। এই লেখার বেশির ভাগ কথাই ওই দুইয়ের মাঝখানের ফাঁকটুকু নিয়ে।"
          },
          {
            "en": "Al-Baghawi says the same from the other side. Whoever is guided, he writes, the benefit of his guidance returns to him; and of the Prophet he says there is nothing upon him except the conveying. Al-Muyassar puts it most plainly of all: whoever is guided by what the Qur'an contains and follows what was brought, its good and its reward belong to himself. The verse is not describing a bargain struck between a preacher and his audience. It is describing where the profit of guidance actually lands when it lands at all.",
            "bn": "বাগভী একই কথা বলেন উল্টো দিক থেকে। তিনি লেখেন, যে হেদায়েত পায়, তার হেদায়েতের উপকার তার কাছেই ফিরে আসে; আর নবী ﷺ সম্পর্কে বলেন, পৌঁছে দেওয়া ছাড়া তাঁর উপর আর কোনো দায় নেই। মুয়াসসার বলেন সবচেয়ে সোজা করে: কুরআনে যা আছে তা থেকে যে হেদায়েত নেয় আর যা আনা হয়েছে তা মেনে চলে, তার কল্যাণ ও প্রতিদান তার নিজেরই। আয়াতটি কোনো প্রচারক আর তার শ্রোতার মধ্যে দরদামের বর্ণনা দিচ্ছে না। আয়াত দেখাচ্ছে, হেদায়েতের লাভ আসলে কার ঘরে ওঠে, যদি আদৌ ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gain Comes Back",
          "bn": "লাভ ফেরে নিজের ঘরে"
        },
        "p": [
          {
            "en": "Then the hinge of the verse: whoever is guided is only guided for himself. At-Tabari unfolds it word by word. Whoever is guided means whoever follows me and believes in me and in what I brought, and so walks the road of right conduct. Is only guided for himself means that by this following and this faith he walks the way of what is sound for his own sake, because through belief he secures safety from God's punishment in this world and His chastisement in the next. The good of it never leaves the person who chose it.",
            "bn": "এরপর আয়াতের মূল বাঁক: যে পথ পায়, সে কেবল নিজের জন্যই পথ পায়। তাবারী একে শব্দে শব্দে খোলেন। যে পথ পায় মানে যে আমাকে অনুসরণ করে, আমার উপর আর আমি যা এনেছি তার উপর ঈমান আনে, আর এভাবে সঠিক আচরণের পথে চলে। কেবল নিজের জন্যই পথ পায় মানে এই অনুসরণ ও এই ঈমানের মধ্য দিয়ে সে নিজের স্বার্থেই সঠিক পথে চলে, কারণ ঈমানের দরুন সে দুনিয়ায় আল্লাহর শাস্তি আর আখিরাতে তাঁর আযাব থেকে নিরাপদ হয়। এর কল্যাণ কখনো সেই মানুষটিকে ছেড়ে যায় না, যে তা বেছে নিয়েছে।"
          },
          {
            "en": "As-Sa'di says the fruit of it comes back to him; al-Baghawi, that the benefit returns to him; al-Muyassar, that its good and reward are his own. Four readings, one point: guidance is not a favour the guided person does for the caller who reached him. It is a gift he accepts for his own sake. The caller is not enriched when someone accepts, and loses nothing of his own when someone refuses. This matters, because much of the pain of calling others to good comes from quietly forgetting it.",
            "bn": "সাদী বলেন, এর ফল তার কাছেই ফিরে আসে; বাগভী বলেন, উপকার তার দিকেই ফেরে; মুয়াসসার বলেন, এর কল্যাণ ও প্রতিদান তারই। চার ব্যাখ্যা, কথা একটাই: হেদায়েত পেয়ে কেউ তার কাছে পৌঁছানো আহ্বানকারীর উপর অনুগ্রহ করে না। এ এমন এক দান, যা সে নিজের জন্যই গ্রহণ করে। কেউ গ্রহণ করলে আহ্বানকারী ধনী হয়ে যান না, কেউ ফিরিয়ে দিলেও তাঁর নিজের কিছু খোয়া যায় না। কথাটা জরুরি, কারণ মানুষকে ভালোর দিকে ডাকতে গিয়ে যত কষ্ট, তার অনেকটাই আসে এ কথা চুপচাপ ভুলে যাওয়া থেকে।"
          },
          {
            "en": "There is a mercy hidden in this arithmetic. If guidance were something we could hand to others, we would spend our lives frustrated by the hearts that stayed shut and quietly proud over the hearts that opened, as if we had opened them. The verse takes both the frustration and the pride away. None is saved by our effort, and none is lost by our failure. We offer; God guides; whoever accepts gathers the harvest for himself. It leaves the caller lighter and far more honest about his own small place.",
            "bn": "এই হিসাবের ভেতরে একটা রহমত লুকিয়ে আছে। হেদায়েত যদি অন্যের হাতে তুলে দেওয়ার মতো জিনিস হতো, তাহলে সারা জীবন কাটত হতাশা আর গোপন অহংকারে। যে হৃদয় বন্ধ রইল, তা নিয়ে হতাশা; যে হৃদয় খুলে গেল, তা নিয়ে নিঃশব্দ গর্ব, যেন আমরাই খুলে দিয়েছি। আয়াতটি হতাশা আর গর্ব দুটোই সরিয়ে নেয়। আমাদের চেষ্টায় কেউ নাজাত পায় না, আমাদের ব্যর্থতায় কেউ হারিয়েও যায় না। আমরা দাওয়াত দিই, আল্লাহ হেদায়েত দেন, আর যে গ্রহণ করে সে নিজের জন্যই ফসল ঘরে তোলে। এতে আহ্বানকারীর বোঝা হালকা হয়, আর নিজের ছোট জায়গাটা নিয়ে তিনি অনেক বেশি সৎ হতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Straying Falls on the Self",
          "bn": "গুমরাহি নিজের কাঁধেই"
        },
        "p": [
          {
            "en": "The other half follows: and whoever strays. At-Tabari reads straying here as turning from the straight path by denying me and denying what I brought from God. Then he expands the warner's own words into a speech to the Quraysh: I have warned you of God's punishment for disobeying Him. If you accept and hold back from the idolatry He hates, it is your own shares of good you win; and if you refuse and call it a lie, it is against yourselves that you have offended. The straying, like the guidance, lands on the self.",
            "bn": "এবার অন্য অর্ধেক: আর যে গুমরাহ হয়। তাবারী এখানে গুমরাহি বলতে বোঝেন সোজা পথ থেকে সরে যাওয়া, আমাকে আর আমি আল্লাহর কাছ থেকে যা এনেছি তা অস্বীকার করে। তারপর তিনি সতর্ককারীর কথাগুলোকে কুরাইশের উদ্দেশে এক ভাষণে বিস্তৃত করেন: আমি তোমাদের আল্লাহর নাফরমানির শাস্তি সম্পর্কে সতর্ক করেছি। তোমরা যদি মেনে নাও আর তিনি যে শিরক ঘৃণা করেন তা থেকে বিরত থাকো, তবে নিজেদের কল্যাণের ভাগই তোমরা জিতে নিলে; আর যদি অস্বীকার করো আর একে মিথ্যা বলো, তবে নিজেদের বিরুদ্ধেই অপরাধ করলে। গুমরাহিও হেদায়েতের মতো নিজের উপরই এসে পড়ে।"
          },
          {
            "en": "There is one more line in at-Tabari that is easy to pass over. After the warning he has the Prophet add: and I have conveyed to you what I was commanded to convey, and I have given you sincere counsel. The verse does not leave the caller bitter or vengeful toward the person who turned away. It leaves him clear: the message was delivered, the advice was honest, the door was held open to the end. What the hearer did with it is now a matter between the hearer and his Lord.",
            "bn": "তাবারীতে আরও একটা কথা আছে, যা সহজেই চোখ এড়িয়ে যায়। সতর্ক করার পর তিনি নবীর ﷺ মুখে এ কথাও যোগ করেন: আর আমাকে যা পৌঁছাতে বলা হয়েছিল তা তোমাদের কাছে পৌঁছে দিয়েছি, আর তোমাদের আন্তরিকভাবে নসিহত করেছি। যে মুখ ফিরিয়ে নিল, তার প্রতি আয়াতটি আহ্বানকারীর মনে কোনো তিক্ততা বা প্রতিশোধের ইচ্ছা রেখে যায় না। রেখে যায় দায়মুক্ত, পরিষ্কার একটা মন: বার্তা পৌঁছে গেছে, উপদেশ সৎ ছিল, শেষ পর্যন্ত দরজা খোলা রাখা হয়েছিল। শ্রোতা তা নিয়ে কী করল, সেটা এখন শ্রোতা আর তার রবের মধ্যকার ব্যাপার।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance Is Not His to Give",
          "bn": "হেদায়েত তাঁর হাতে নয়"
        },
        "p": [
          {
            "en": "Say: I am only one of the warners. Al-Muyassar and as-Sa'di both close their comment on the verse with the same blunt sentence: and guidance is not in my hand at all. The Prophet can recite, warn, convey, and plead; he cannot place faith inside a chest. Al-Baghawi glosses 'the warners' as those who make others afraid of what is coming, and repeats that nothing lies upon the Prophet except the conveying. The verse draws a hard line between the work a messenger is given and the result that belongs to God alone.",
            "bn": "বলো, আমি তো সতর্ককারীদের একজন। মুয়াসসার আর সাদী দুজনেই আয়াতের ব্যাখ্যা শেষ করেন একই সোজাসাপ্টা বাক্যে: আর হেদায়েত আমার হাতে মোটেই নেই। নবী ﷺ তিলাওয়াত করতে পারেন, সতর্ক করতে পারেন, পৌঁছে দিতে পারেন, অনুনয় করতে পারেন; কিন্তু কারও বুকের ভেতর ঈমান বসিয়ে দিতে পারেন না। বাগভীর ব্যাখ্যায় সতর্ককারী হলেন তাঁরা, যাঁরা সামনে যা আসছে তার ভয় দেখান। তিনি আবারও বলেন, পৌঁছে দেওয়া ছাড়া নবীর ﷺ উপর আর কোনো দায় নেই। রাসূলকে যে কাজ দেওয়া হয়েছে আর যে ফল কেবল আল্লাহর হাতে, আয়াতটি এ দুইয়ের মাঝে কঠিন একটা সীমারেখা টেনে দেয়।"
          },
          {
            "en": "Notice what the commentators do not do here. None of them reaches for another passage to prove the point; they simply let the words stand as they are. A warner warns. He does not force, and the verse never asks him to. His peace, and the boundary of his duty, is the warning honestly delivered. Whether the warned heart softens or hardens is named in the same breath as something kept outside his hands, placed back where guidance was already said to belong, with the person himself.",
            "bn": "খেয়াল করুন, তাফসীরকারেরা এখানে কী করেন না। কথাটা প্রমাণ করতে তাঁদের কেউই অন্য কোনো আয়াতের দিকে হাত বাড়ান না; শব্দগুলো যেমন আছে, তেমনই থাকতে দেন। সতর্ককারী সতর্ক করেন। তিনি জোর খাটান না, আর আয়াতও তাঁকে জোর খাটাতে বলে না। সততার সঙ্গে সতর্কবাণী পৌঁছে দেওয়াতেই তাঁর শান্তি, সেখানেই তাঁর দায়িত্বের সীমা। যাকে সতর্ক করা হলো তার হৃদয় নরম হবে নাকি শক্ত, সে কথাও একই নিঃশ্বাসে তাঁর হাতের বাইরে রাখা হয়েছে। তা ফিরে গেছে সেখানেই, যেখানে হেদায়েতের কথাও আগে রাখা হয়েছিল: মানুষটির নিজের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Line of Warners",
          "bn": "সতর্ককারীদের এক সারিতে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads 'I am only one of the warners' as the Prophet placing himself in a long line. I have a pattern to follow, he writes, in the messengers who warned their peoples, discharged what was theirs to deliver, and were cleared of the trust laid on them; the reckoning of their nations rests with God. He anchors this in two verses: 'upon you is only the delivery, and upon Us is the reckoning' (13:40), and 'you are only a warner, and God is Guardian over all things' (11:12).",
            "bn": "ইবন কাসীরের মতে, আমি তো সতর্ককারীদের একজন বলে নবী ﷺ নিজেকে এক দীর্ঘ সারিতে দাঁড় করাচ্ছেন। তিনি লেখেন: আগের রাসূলগণের মধ্যে আমার জন্য আদর্শ আছে। তাঁরা নিজ নিজ জাতিকে সতর্ক করেছেন, যা পৌঁছানোর দায়িত্ব ছিল তা পৌঁছে দিয়েছেন, আর তাঁদের উপর রাখা আমানতের দায় থেকে মুক্ত হয়েছেন; তাঁদের জাতির হিসাব আল্লাহর কাছে। এ কথার ভিত্তি হিসেবে তিনি দুটি আয়াত আনেন: তোমার দায়িত্ব কেবল পৌঁছে দেওয়া, আর হিসাব নেওয়া আমার কাজ (১৩:৪০), আর তুমি তো কেবল সতর্ককারী, আর আল্লাহ সব কিছুর কর্মবিধায়ক (১১:১২)।"
          },
          {
            "en": "The duty Ibn Kathir describes was not sealed with the Prophet; he handed it on. Al-Bukhari records in his Sahih, from Abdullah ibn Amr, that the Prophet said, 'Convey from me, even if it is a single verse; and relate from the Children of Israel, there is no harm in it; and whoever lies against me deliberately, let him take his seat in the Fire.' The reciting of 27:92 becomes, in that command, every believer's share: pass on what reached you, however little, and leave the rest where this verse already left it.",
            "bn": "ইবন কাসীর যে দায়িত্বের কথা বলেন, তা নবীর ﷺ সঙ্গেই শেষ হয়ে যায়নি; তিনি তা পরের মানুষদের হাতে তুলে দিয়ে গেছেন। বুখারী তাঁর সহীহ-তে আবদুল্লাহ ইবন আমর থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, আমার পক্ষ থেকে পৌঁছে দাও, যদি একটি আয়াতও হয়; আর বনী ইসরাঈল থেকে বর্ণনা করো, তাতে দোষ নেই; আর যে ইচ্ছা করে আমার নামে মিথ্যা বলে, সে যেন জাহান্নামে তার ঠিকানা বানিয়ে নেয়। এই আদেশের ফলে ২৭:৯২ আয়াতের তিলাওয়াত প্রত্যেক মুমিনের ভাগে এসে পড়ে: আপনার কাছে যা পৌঁছেছে, যত অল্পই হোক, তা অন্যের কাছে পৌঁছে দিন, আর বাকিটা সেখানেই রেখে দিন, যেখানে এ আয়াত আগেই রেখে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When They Turn Away",
          "bn": "যখন তারা মুখ ফিরিয়ে নেয়"
        },
        "p": [
          {
            "en": "Lift the verse out of Mecca for a moment and it reads like counsel for anyone who carries truth to someone who will not take it: a parent, a teacher, a friend who keeps praying for a brother who has drifted. The verse divides the weight exactly. Your part is the reciting, the telling, the honest and patient conveying. Their response is their own, falling to their own benefit or their own loss. You were never handed the second half of it, so there is no way for you to fail at it.",
            "bn": "আয়াতটিকে কিছুক্ষণের জন্য মক্কার প্রেক্ষাপট থেকে তুলে আনুন। তখন এটা হয়ে ওঠে এমন যে কারও জন্য নসিহত, যিনি সত্য নিয়ে যান এমন কারও কাছে, যে তা নিতে চায় না: বাবা-মা, শিক্ষক, কিংবা সেই বন্ধু, যিনি পথ হারানো ভাইয়ের জন্য দোয়া করেই চলেছেন। আয়াতটি বোঝা একেবারে মেপে ভাগ করে দেয়। আপনার ভাগে তিলাওয়াত, বলা, সততা আর ধৈর্যের সঙ্গে পৌঁছে দেওয়া। তাদের সাড়া তাদের নিজেদের; তার লাভ বা ক্ষতি তাদেরই ঘরে যায়। দ্বিতীয় অর্ধেকটা কখনো আপনার হাতে দেওয়াই হয়নি, তাই তাতে আপনার ব্যর্থ হওয়ারও কোনো প্রশ্ন নেই।"
          },
          {
            "en": "This is not a licence for laziness in calling others; the commentators are careful that the Prophet first recited, warned, conveyed, and counselled sincerely. The release comes only after the work is truly done. But once it is done, the verse lifts away a burden that was never ours: the burden of another person's heart. Carrying it does not help them and quietly damages us, turning a calm invitation into anxious pressure. Hand that weight back to the God who kept it for Himself, and keep doing your own part well.",
            "bn": "তবে এটা মানুষকে দাওয়াত দেওয়ায় অলসতার ছাড়পত্র নয়। তাফসীরকারেরা যত্ন করে মনে করিয়ে দেন, নবী ﷺ আগে তিলাওয়াত করেছেন, সতর্ক করেছেন, পৌঁছে দিয়েছেন, আন্তরিকভাবে নসিহত করেছেন। দায়মুক্তি আসে কেবল কাজটা সত্যিই শেষ হওয়ার পর। কিন্তু শেষ হলে আয়াতটি এমন এক বোঝা নামিয়ে দেয়, যা কখনো আমাদের ছিলই না: অন্য মানুষের হৃদয়ের বোঝা। এ বোঝা বয়ে বেড়ালে তার কোনো উপকার হয় না, বরং চুপচাপ আমাদেরই ক্ষতি হয়। শান্ত দাওয়াত তখন উদ্বিগ্ন চাপে পরিণত হয়। এই ভার ফিরিয়ে দিন আল্লাহর কাছে, যিনি তা নিজের হাতেই রেখেছেন, আর নিজের ভাগের কাজটা ভালোভাবে করে যান।"
          },
          {
            "en": "Hold the two halves together and a strange steadiness appears. The reciting is yours, so do it well, patiently, without resentment when it is refused. The result is God's, so you may set it down at night and sleep. A caller who learns this verse stops measuring himself by other people's choices. He measures himself instead by his own faithfulness, which is the only measure the verse ever placed in his hands, and the only one he will be asked about.",
            "bn": "দুই অর্ধেক একসঙ্গে ধরুন, তখন অদ্ভুত এক স্থিরতা আসে। তিলাওয়াত আপনার দায়িত্ব, তাই তা ভালোভাবে করুন, ধৈর্য ধরে করুন, কেউ ফিরিয়ে দিলেও মনে ক্ষোভ না রেখে। ফল আল্লাহর হাতে, তাই রাতে সে ভার নামিয়ে রেখে আপনি নিশ্চিন্তে ঘুমাতে পারেন। যে আহ্বানকারী এ আয়াত শিখে নেয়, সে অন্যের সিদ্ধান্ত দিয়ে নিজেকে মাপা ছেড়ে দেয়। সে নিজেকে মাপে নিজের বিশ্বস্ততা দিয়ে। এ আয়াত তার হাতে এই একটিই মাপকাঠি দিয়েছে, আর এ নিয়েই তাকে জিজ্ঞেস করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Praise",
          "bn": "শেষ হয় প্রশংসায়"
        },
        "p": [
          {
            "en": "The surah does not end on the straying or the Fire. Its last verse turns the Prophet back to praise: and say, all praise belongs to God; He will show you His signs, and you will recognize them; and your Lord is not unaware of what you do (27:93). Ibn Kathir reads the praise as praise for justice: God punishes none until the case against him has been made plain, the warning delivered, every excuse removed. The warner's honest work is itself a part of that justice, not a thing apart from it.",
            "bn": "সূরাটি গুমরাহি বা জাহান্নামের কথায় শেষ হয় না। শেষ আয়াত নবী ﷺ-কে আবার প্রশংসার দিকে ফিরিয়ে আনে: আর বলো, সব প্রশংসা আল্লাহর; তিনি শীঘ্রই তোমাদের তাঁর নিদর্শন দেখাবেন, আর তোমরা তা চিনতে পারবে; আর তোমরা যা করো, সে সম্পর্কে তোমার রব গাফিল নন (২৭:৯৩)। ইবন কাসীর এ প্রশংসাকে দেখেন ইনসাফের প্রশংসা হিসেবে: আল্লাহ কাউকে শাস্তি দেন না, যতক্ষণ না তার বিরুদ্ধে দলিল স্পষ্ট হয়ে যায়, সতর্কবাণী পৌঁছে যায়, আর সব অজুহাত শেষ হয়ে যায়। সতর্ককারীর সৎ পরিশ্রম সেই ইনসাফেরই অংশ, তার থেকে আলাদা কিছু নয়।"
          },
          {
            "en": "The sign He promises to show, Ibn Kathir notes, is the same promise as 'We will show them Our signs on the horizons and within themselves until it becomes clear to them that it is the truth' (41:53). The verse the Prophet was told to recite will be confirmed by what people live to see. So the warner is left with a quiet dignity: he says his piece, praises his Lord, and trusts that the signs will yet speak in the places where his own words were refused.",
            "bn": "ইবন কাসীর মনে করিয়ে দেন, এখানে নিদর্শন দেখানোর যে ওয়াদা, তা সেই একই ওয়াদা: আমি তাদের আমার নিদর্শন দেখাব দিগন্তে আর তাদের নিজেদের মধ্যেও, যতক্ষণ না তাদের কাছে স্পষ্ট হয়ে যায় যে এটিই সত্য (৪১:৫৩)। নবী ﷺ-কে যে আয়াত তিলাওয়াত করতে বলা হয়েছিল, মানুষ জীবদ্দশায় যা দেখবে তা-ই সেটিকে সত্য বলে প্রমাণ করবে। তাই সতর্ককারীর থাকে এক শান্ত মর্যাদা: তিনি নিজের কথাটুকু বলেন, রবের প্রশংসা করেন, আর ভরসা রাখেন, যেখানে তাঁর কথা ফিরিয়ে দেওয়া হয়েছিল, সেখানে একদিন নিদর্শনগুলোই কথা বলবে।"
          }
        ]
      }
    ]
  }
});
