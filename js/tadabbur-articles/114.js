/**
 * Tadabbur long-form articles — surah 114.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "114:1": {
    "sections": [
      {
        "h": {
          "en": "Four Words at the Very End",
          "bn": "মুসহাফের শেষ প্রান্তে চার শব্দ"
        },
        "p": [
          {
            "en": "Qul a'udhu bi-rabbi an-nas: say, I seek refuge in the Lord of mankind. In the Arabic of the mushaf the verse is four words, qul, a'udhu, bi-rabbi and an-nas. It opens the last surah of the Qur'an in the order of the mushaf, a surah of six verses, and the sentence it begins does not end here. The verse that follows, 114:2, adds the next name, and what refuge is sought from comes later still. This article stays with the first four words and what the commentators consulted for them say.",
            "bn": "কুল আঊযু বিরাব্বিন নাস: বলো, আমি আশ্রয় চাই মানুষের রবের কাছে। মুসহাফের আরবিতে আয়াতটিতে শব্দ চারটি: কুল, আঊযু, বিরাব্বি আর আন-নাস। মুসহাফের ক্রমে কুরআনের শেষ সূরা এখান থেকেই শুরু, সূরাটিতে আয়াত ছয়টি। তবে এখানে যে বাক্য শুরু হলো, তা এখানেই শেষ হয় না। পরের আয়াত ১১৪:২ পরের নামটি যোগ করে, আর কীসের থেকে আশ্রয় চাওয়া হচ্ছে, সে কথা আসে আরও পরে। এই লেখা শুধু প্রথম চারটি শব্দ নিয়ে, আর সংগৃহীত তাফসীরগুলো এগুলো সম্পর্কে কী বলে, তা নিয়ে।"
          },
          {
            "en": "On where the surah was revealed, the sources consulted here differ. The English abridgement of Ibn Kathir heads it as the surah which was revealed in Makkah. Al-Baghawi, on this same verse, labels it with a single word, madaniyya, revealed in Madinah. Neither argues the point in the text consulted for this verse, and this article does not settle it. Al-Qurtubi opens by saying the surah is like al-Falaq, because it is one of the two mu'awwidhatayn, the pair of surahs that seek refuge.",
            "bn": "সূরাটি কোথায় নাজিল হয়েছে, এ নিয়ে সংগৃহীত উৎসগুলো একমত নয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শিরোনামেই লিখেছে, সূরাটি মক্কায় নাজিল হয়েছে। বাগাভী এই আয়াতেই এক শব্দে লিখেছেন: মাদানীয়্যা, অর্থাৎ মদীনায় নাজিল। এই আয়াতের জন্য সংগৃহীত লেখায় কেউই নিজের মতের পক্ষে যুক্তি দেননি, আর এই লেখাও কোনো পক্ষ নেয় না। কুরতুবী শুরুতেই বলেন, সূরাটি আল-ফালাকের মতো, কারণ দুটি মিলেই মুআওয়িযাতাইন, অর্থাৎ আশ্রয় চাওয়ার জোড়া সূরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Told What to Say",
          "bn": "যা বলতে হবে, তা-ই শিখিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "The first word is a command. At-Tabari reads it as Allah speaking to His Prophet Muhammad ﷺ: say, O Muhammad, I seek protection with the Lord of mankind. The Muyassar names the same addressee in its own phrasing: say, O Messenger. On their reading the surah begins with an instruction given to the Prophet ﷺ, and the plea that follows is one he was taught to make, word for word, rather than one he composed. The word qul itself stays in the recited text, so whoever recites the surah repeats the command along with the plea.",
            "bn": "প্রথম শব্দটিই আদেশ। তাবারীর মতে এখানে আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, বলো, আমি মানুষের রবের আশ্রয় চাই। মুয়াসসারও একই জনকে সম্বোধিত ধরে, শুধু নিজের ভাষায়: হে রাসূল, বলো। তাঁদের ব্যাখ্যায় সূরা শুরু হয় নবী ﷺ-কে দেওয়া একটি নির্দেশ দিয়ে। পরের আবেদনটি তিনি নিজে বানাননি, শব্দে শব্দে তাঁকে তা শিখিয়ে দেওয়া হয়েছে। কুল শব্দটি তিলাওয়াতেও রয়ে গেছে। তাই যে-ই সূরাটি পড়ে, সে আবেদনের সঙ্গে আদেশটিও মুখে আনে।"
          },
          {
            "en": "Ibn Kathir frames the command differently. He does not name the Prophet ﷺ as its addressee in the text consulted for this verse; he says that Allah commanded the one seeking refuge, al-musta'idh, to seek refuge with the One who holds the attributes the surah names. His word describes the addressee by what he does, so the instruction reaches whoever takes it up. The two framings are not set against each other in the sources: one names the first person told to say it, the other names anyone who says it after him.",
            "bn": "ইবন কাসীর আদেশটিকে দেখেন অন্যভাবে। এই আয়াতের জন্য সংগৃহীত লেখায় তিনি নবী ﷺ-কে সম্বোধিত বলে উল্লেখ করেননি। তিনি বলেন, আল্লাহ আশ্রয়প্রার্থীকে (আল-মুসতাঈয) আদেশ দিয়েছেন সেই সত্তার আশ্রয় নিতে, সূরায় যাঁর গুণগুলোর কথা এসেছে। তাঁর শব্দটি সম্বোধিত ব্যক্তিকে চেনায় তার কাজ দিয়ে। ফলে যে-ই আশ্রয় চায়, নির্দেশটি তার কাছে পৌঁছে যায়। উৎসগুলো এই দুই ব্যাখ্যাকে পরস্পরের বিরোধী হিসেবে দাঁড় করায় না। একটি বলে প্রথম কাকে বলতে বলা হয়েছিল, অন্যটি বলে তাঁর পরে যে-ই বলে, তার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of Shelter",
          "bn": "আশ্রয় চাওয়ার ক্রিয়া"
        },
        "p": [
          {
            "en": "A'udhu is the plea itself, spoken by the one who asks: I seek refuge. At-Tabari glosses it with another verb, astajir, I seek protection, I ask to be sheltered. The Muyassar doubles it: a'udhu wa a'tasim, I seek refuge and I hold fast. It then says why the Lord of mankind is the One to ask: He alone is able to turn back the evil of the whisperer. In the Muyassar's few words, then, refuge is not a mood of the heart but a request made to the only One who can grant it.",
            "bn": "আঊযু হলো আবেদনটি নিজেই, যে চায় তার মুখের কথা: আমি আশ্রয় চাই। তাবারী এর অর্থ বোঝান আরেকটি ক্রিয়া দিয়ে, আসতাজীর: আমি নিরাপত্তা চাই, আমাকে আগলে রাখা হোক। মুয়াসসার এর সঙ্গে আরেকটি শব্দ জুড়ে দেয়: আঊযু ওয়া আ'তাসিম, আমি আশ্রয় চাই আর আঁকড়ে ধরি। তারপর কারণও বলে, কেন মানুষের রবের কাছেই চাইতে হবে: কুমন্ত্রণাদাতার অনিষ্ট ফিরিয়ে দেওয়ার ক্ষমতা কেবল তাঁরই আছে। মুয়াসসারের অল্প কথায় তাই আশ্রয় মনের কোনো অবস্থা নয়। এ হলো আবেদন, আর সে আবেদন করা হয় একমাত্র তাঁর কাছে, যিনি আশ্রয় দিতে পারেন।"
          },
          {
            "en": "As-Sa'di uses three verbs side by side. The servant, he writes, should seek help, seek refuge and hold fast, yasta'in, yasta'idh and ya'tasim, by Allah's lordship over all people; the first of the three appears in square brackets in the printed text consulted, as an editor's addition. The three verbs move from asking for aid, to taking shelter, to holding on. Read together with at-Tabari and the Muyassar, the glosses agree that a'udhu is a servant turning to his Lord and asking.",
            "bn": "সা'দী পাশাপাশি তিনটি ক্রিয়া ব্যবহার করেন। তিনি লেখেন, সব মানুষের উপর আল্লাহর রুবূবিয়্যাতকে অবলম্বন করে বান্দার উচিত সাহায্য চাওয়া, আশ্রয় চাওয়া আর আঁকড়ে ধরা: ইয়াসতাঈন, ইয়াসতাঈয, ইয়া'তাসিম। সংগৃহীত মুদ্রিত পাঠে প্রথম ক্রিয়াটি তৃতীয় বন্ধনীর ভেতরে আছে, অর্থাৎ সেটি সম্পাদকের সংযোজন। ক্রিয়া তিনটি ধাপে ধাপে এগোয়: সাহায্য চাওয়া, আশ্রয় নেওয়া, শক্ত করে ধরে থাকা। তাবারী আর মুয়াসসারের সঙ্গে মিলিয়ে পড়লে ব্যাখ্যাগুলো এক জায়গায় একমত: আঊযু মানে বান্দা তার রবের দিকে ফিরছে আর তাঁর কাছে চাইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Owner, Mender and Nurturer",
          "bn": "মালিক, সংশোধনকারী, প্রতিপালক"
        },
        "p": [
          {
            "en": "Bi-rabbi an-nas: in the Lord of mankind. Al-Qurtubi glosses rabb an-nas in one line: their Owner, and the One who sets their affairs right, malikuhum wa muslihu umurihim. Ma'arif al-Qur'an takes the word from another side. Rabb, it says, stands for one who nurtures, and it implies that the Supreme Nurturer takes care of everything under all circumstances. The first gloss puts ownership and repair together; the second puts care and upbringing first. Both are given here as their authors give them, and neither is chosen over the other.",
            "bn": "বিরাব্বিন নাস: মানুষের রবের কাছে। কুরতুবী রাব্বুন নাসের অর্থ বলেন এক লাইনেই: তাদের মালিক, আর যিনি তাদের সব ব্যাপার ঠিকঠাক করে দেন, মালিকুহুম ওয়া মুসলিহু উমূরিহিম। মাআরিফুল কুরআন শব্দটিকে দেখে আরেক দিক থেকে। তার মতে রব মানে যিনি লালনপালন করেন। এর ভেতরে এই কথাও আছে যে সর্বোচ্চ প্রতিপালক সব অবস্থায় সব কিছুর দেখভাল করেন। প্রথম ব্যাখ্যায় মালিকানা আর সংশোধন একসঙ্গে। দ্বিতীয়টিতে আগে আসে যত্ন আর লালন। লেখকেরা যেভাবে দিয়েছেন, দুটোই এখানে সেভাবে রাখা হলো। এই লেখা কোনোটিকে অন্যটির উপরে বেছে নেয় না।"
          },
          {
            "en": "Ibn Kathir names the quality behind the word: rububiyya, lordship, the first of three attributes of the Lord that the surah's opening sets out. He is the Lord of everything, he writes, and all things are created by Him, owned by Him and servants to Him. As-Sa'di likewise speaks of Allah's lordship over all people, and adds that all of creation falls under His lordship and His dominion, so that He holds every moving creature by its forelock. For both, rabb is a word of total ownership.",
            "bn": "ইবন কাসীর শব্দটির পেছনের গুণটির নাম বলেন: রুবূবিয়্যাত, প্রভুত্ব। সূরার শুরুতে রবের যে তিনটি গুণ এসেছে, এটি তার প্রথমটি। তিনি লেখেন, আল্লাহ সব কিছুর রব। সব কিছু তাঁরই সৃষ্টি, তাঁরই মালিকানায়, তাঁরই বান্দা। সা'দীও সব মানুষের উপর আল্লাহর রুবূবিয়্যাতের কথা বলেন। সঙ্গে যোগ করেন, গোটা সৃষ্টিজগৎ তাঁর রুবূবিয়্যাত আর তাঁর রাজত্বের অধীন। চলাফেরা করে এমন প্রতিটি প্রাণীর কপালের চুল তাঁর মুঠোয়। দুজনের কাছেই রব শব্দটি পূর্ণ মালিকানার কথা।"
          },
          {
            "en": "An-nas is the plain word for people, rendered here as mankind. The commentators consulted do not dwell on its grammar under this verse; their interest is in why it is named at all, which is the next question. What their glosses on rabb share is a picture of the One asked: He owns the one who asks, He tends him and He mends his affairs. A request for refuge is addressed to Someone already responsible for the one asking.",
            "bn": "আন-নাস হলো মানুষ বোঝানোর সাধারণ শব্দ। এই আয়াতে সংগৃহীত তাফসীরকারেরা শব্দটির ব্যাকরণ নিয়ে থামেননি। তাঁদের আগ্রহ বরং অন্য প্রশ্নে: মানুষের নাম আদৌ কেন নেওয়া হলো। সে প্রশ্ন আসছে পরের অংশে। রব শব্দের ব্যাখ্যাগুলো মিলিয়ে দেখলে, যাঁর কাছে চাওয়া হচ্ছে তাঁর একটা ছবি ফুটে ওঠে: যে চাইছে, তিনি তার মালিক, তিনি তার দেখভাল করেন, তার ব্যাপারগুলো ঠিক করে দেন। আশ্রয়ের আবেদন তাই যায় এমন একজনের কাছে, চাওয়ার আগেই যিনি প্রার্থীর দায়িত্ব নিয়ে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why People Are Named",
          "bn": "মানুষের নাম কেন নেওয়া হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi puts the question himself: He is Lord of all creation, so why say Lord of people? He gives two reasons. The first: people are held in high regard, so by naming them Allah made known that He is their Lord, however great they are held to be. The second: He commanded refuge from their evil, so by naming them He made known that He is the One who gives refuge from them. One reason looks at those who are admired, the other at those who are feared.",
            "bn": "কুরতুবী প্রশ্নটা নিজেই তোলেন: আল্লাহ তো সমস্ত সৃষ্টির রব, তাহলে মানুষের রব বলা হলো কেন? তিনি দুটি কারণ দেন। প্রথমটি: মানুষকে বড় করে দেখা হয়। তাই তাদের নাম নিয়ে আল্লাহ জানিয়ে দিলেন, তাদের যত বড়ই মনে করা হোক, তিনি তাদেরও রব। দ্বিতীয়টি: আল্লাহ মানুষের অনিষ্ট থেকে আশ্রয় চাইতে আদেশ দিয়েছেন। তাই তাদের নাম নিয়ে তিনি জানালেন, তাদের হাত থেকে আশ্রয় তিনিই দেন। প্রথম কারণের চোখ তাদের দিকে, যাদের সমীহ করা হয়। দ্বিতীয়টির চোখ তাদের দিকে, যাদের ভয় করা হয়।"
          },
          {
            "en": "At-Tabari reads 114:1 together with the verse that follows and gives a reason close to al-Qurtubi's first. He is King of all creation, men, jinn and the rest, he writes, and the naming informs whoever used to venerate people as the believers venerate their Lord: He is King over whomever they venerate, who lives within His dominion with His power running over him, and He is more deserving of veneration and of worship than any person others venerate. The name confronts the habit of making people too great.",
            "bn": "তাবারী ১১৪:১ পড়েন পরের আয়াতের সঙ্গে মিলিয়ে, আর যে কারণ দেন তা কুরতুবীর প্রথম কারণের কাছাকাছি। তিনি লেখেন, আল্লাহ সমস্ত সৃষ্টির অধিপতি, মানুষ, জিন আর অন্য সবার। মুমিনরা তাদের রবকে যেভাবে সম্মান করে, কেউ কেউ মানুষকে সেভাবে সম্মান করত। এই নাম নিয়ে তাদের জানিয়ে দেওয়া হলো, যাকে তারা এত বড় করে, আল্লাহ তারও অধিপতি। সে তাঁরই রাজত্বে থাকে, তাঁর ক্ষমতা তার উপর চলে। কাজেই সম্মান আর ইবাদত পাওয়ার বেশি হকদার তিনিই, মানুষের মধ্যে যাকে বড় করা হয় সে নয়। মানুষকে মাত্রা ছাড়িয়ে বড় করে তোলার অভ্যাসের সামনে এই নাম সরাসরি দাঁড়িয়ে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Mazhari from al-Baydawi, gives a third reason by comparing the companion surah. There He is called the Lord of the daybreak, in 113:1, because protection was sought against outward bodily hardships, which are not confined to human beings: animals suffer them too. Here He is called the Lord of mankind, because the insinuations of Shaytan are restricted to man, with the jinn added to him. Three reasons, then, from three sources; this article records them and does not rank them.",
            "bn": "মাআরিফুল কুরআন মাযহারীর সূত্রে বায়যাবী থেকে তৃতীয় একটি কারণ আনে, সঙ্গী সূরার সঙ্গে তুলনা করে। ১১৩:১ আয়াতে আল্লাহকে বলা হয়েছে প্রভাতের রব। কারণ সেখানে আশ্রয় চাওয়া হয়েছিল বাইরের শারীরিক কষ্ট থেকে, যা শুধু মানুষের হয় না, পশুপাখিও তা ভোগ করে। এখানে তাঁকে বলা হয়েছে মানুষের রব। কারণ শয়তানের কুমন্ত্রণা শুধু মানুষের বেলাতেই, সঙ্গে জিনও আছে। তিন উৎস থেকে তাই তিনটি কারণ এল। এই লেখা কারণগুলো তুলে রাখে, কোনোটিকে আগে-পরে সাজায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The First of Three Names",
          "bn": "তিন নামের প্রথমটি"
        },
        "p": [
          {
            "en": "Rabb is the first of three names the surah gives in a row. Ibn Kathir reads them together as three attributes of the Lord: lordship, sovereignty and divinity, rububiyya, mulk and ilahiyya. He is the Lord of everything, its King and its God, Ibn Kathir writes; and therefore He commanded whoever seeks refuge to seek it with Him who holds these attributes. The verse that follows, 114:2, carries the second name, and the third comes after it. Those two names belong to their own verses and are not treated here.",
            "bn": "রব হলো সূরায় পরপর আসা তিনটি নামের প্রথমটি। ইবন কাসীর তিনটিকে একসঙ্গে পড়েন রবের তিনটি গুণ হিসেবে: রুবূবিয়্যাত, মুলক আর উলূহিয়্যাত, অর্থাৎ প্রভুত্ব, রাজত্ব আর ইলাহ হওয়া। তিনি লেখেন, আল্লাহ সব কিছুর রব, সব কিছুর অধিপতি, সব কিছুর ইলাহ। এ কারণেই তিনি আশ্রয়প্রার্থীকে আদেশ দিয়েছেন এই গুণগুলোর অধিকারীর কাছেই আশ্রয় চাইতে। দ্বিতীয় নামটি আছে পরের আয়াত ১১৪:২-এ, তৃতীয়টি তার পরে। ওই দুই নাম নিজ নিজ আয়াতের বিষয়, এখানে সেগুলোর আলোচনা হবে না।"
          },
          {
            "en": "As-Sa'di explains what the names give whoever asks. The surah, he says, contains seeking refuge in the Lord of people, their Owner and their God. The servant takes refuge in Allah's lordship over all people, and in His divinity, for which He created them; and that purpose cannot be completed for them except by repelling the evil of their enemy, who wants to cut them off from it. For as-Sa'di, then, rabb is where the plea starts: He who is asked already owns whoever asks.",
            "bn": "নামগুলো প্রার্থীকে কী দেয়, সা'দী তা ব্যাখ্যা করেন। তাঁর মতে সূরাটিতে আছে মানুষের রব, মানুষের মালিক আর মানুষের ইলাহর কাছে আশ্রয় চাওয়া। বান্দা আশ্রয় নেয় সব মানুষের উপর আল্লাহর রুবূবিয়্যাতের কাছে। আশ্রয় নেয় তাঁর উলূহিয়্যাতের কাছেও, যার জন্যই তিনি মানুষকে সৃষ্টি করেছেন। আর শত্রুর অনিষ্ট দূর না হলে সেই উদ্দেশ্য তাদের জন্য পূর্ণ হয় না, কারণ শত্রু চায় তাদের সেখান থেকে বিচ্ছিন্ন করতে। সা'দীর কাছে তাই আবেদনের শুরু রব থেকে: যাঁর কাছে চাওয়া হচ্ছে, প্রার্থী আগে থেকেই তাঁর মালিকানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Without a Like",
          "bn": "অতুলনীয় আয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi, opening the surah, cites a report from 'Uqba ibn 'Amir al-Juhani (RA) through at-Tirmidhi, notes that at-Tirmidhi called it hasan sahih, and adds that Muslim narrated it too. At-Tirmidhi's wording, in the English of the page consulted, is this: \"Narrated 'Uqbah bin 'Amir Al-Juhani: that the Prophet (ﷺ) said: 'Some Ayat have been revealed to me the likes of which have not been seen: Qul A'udhu Birabbin-Nas until the end of the Surah and Qul A'udhu Birabbil-Falaq until the end of the Surah.'\" (Tirmidhi 2902). At-Tirmidhi's own grading on the page: hasan sahih.",
            "bn": "কুরতুবী সূরার শুরুতে তিরমিযীর সূত্রে উকবা ইবন আমির আল-জুহানী (রাঃ) থেকে একটি বর্ণনা আনেন। তিনি জানান, তিরমিযী একে হাসান সহীহ বলেছেন, আর মুসলিমও এটি বর্ণনা করেছেন। সংগৃহীত পৃষ্ঠায় তিরমিযীর বর্ণনা এরকম: উকবা ইবন আমির আল-জুহানী থেকে বর্ণিত, নবী ﷺ বলেছেন: \"আমার উপর এমন কিছু আয়াত নাজিল হয়েছে, যার মতো আর দেখা যায়নি: কুল আঊযু বিরাব্বিন নাস, সূরার শেষ পর্যন্ত, আর কুল আঊযু বিরাব্বিল ফালাক, সূরার শেষ পর্যন্ত।\" (তিরমিযী ২৯০২)। পৃষ্ঠায় তিরমিযীর নিজের মান নির্ণয়: হাসান সহীহ।"
          },
          {
            "en": "The report praises the two surahs together, from first verse to last; it is about the surah as a whole and not about these four words alone. Muslim's record of it, as hadith 814, was confirmed on its page, but its wording differs and only at-Tirmidhi's is quoted here. The commentaries consulted for this verse give no occasion of revelation for it; al-Qurtubi's only word on its setting is that it is like al-Falaq. So no occasion is narrated here, and nothing is said of it from memory. Nor do they cite any other narration about when the surah is recited.",
            "bn": "বর্ণনাটিতে দুই সূরার একসঙ্গে প্রশংসা, প্রথম আয়াত থেকে শেষ আয়াত পর্যন্ত। তাই এটি গোটা সূরার কথা, শুধু এই চারটি শব্দের নয়। মুসলিমে বর্ণনাটি আছে ৮১৪ নম্বর হাদিস হিসেবে, তার পৃষ্ঠায় তা মিলিয়ে দেখা হয়েছে। তবে সেখানে শব্দ আলাদা, তাই এখানে শুধু তিরমিযীর শব্দই উদ্ধৃত হলো। এই আয়াতের জন্য সংগৃহীত তাফসীরগুলো এর কোনো শানে নুযূল বলে না। প্রেক্ষাপট নিয়ে কুরতুবীর একমাত্র কথা, সূরাটি আল-ফালাকের মতো। তাই এখানে কোনো শানে নুযূল বর্ণনা করা হলো না, স্মৃতি থেকেও কিছু বলা হলো না। সূরাটি কখন পড়া হয়, সে বিষয়ে অন্য কোনো বর্ণনাও তাফসীরগুলো আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plea, Not a Verdict",
          "bn": "আবেদন, রায় নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second reason speaks of refuge from the evil of people, and as-Sa'di notes that whispering comes from humans as it comes from jinn. This needs saying plainly: the verse teaches a plea addressed to Allah. It names nobody, and it licenses nothing against any living person or community. Seeking refuge from harm is not a judgement on whoever is feared, and a reader who turns these words into suspicion of a neighbour or a group has turned a request for protection into an accusation the verse never made.",
            "bn": "কুরতুবীর দ্বিতীয় কারণে মানুষের অনিষ্ট থেকে আশ্রয়ের কথা আছে। আর সা'দী লেখেন, কুমন্ত্রণা যেমন জিনের কাছ থেকে আসে, তেমনি মানুষের কাছ থেকেও আসে। তাই কথাটা সোজাসুজি বলা দরকার: আয়াতটি আল্লাহর কাছে একটি আবেদন করতে শেখায়। এতে কারও নাম নেই। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এতে নেই। ক্ষতি থেকে আশ্রয় চাওয়া মানে যাকে ভয় করি তার বিরুদ্ধে রায় দেওয়া নয়। কেউ যদি এই শব্দগুলোকে প্রতিবেশী বা কোনো দলের প্রতি সন্দেহে পরিণত করে, তবে সে নিরাপত্তার আবেদনকে এমন এক অভিযোগ বানিয়ে ফেলে, যা আয়াত কখনো করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the surah as completing its companion: al-Falaq seeks refuge from the hardships of this world, an-Nas from the trials of the Hereafter, against the whisperings that cause every sin. Since that anguish is the most severe, it says, the Qur'an fittingly ends by urging Allah's protection. Ibn Kathir adds one short sentence: the protected one is the one whom Allah protects, wal-ma'sum man 'asamahu Allah. The last surah of the mushaf opens, then, not on a story but on words to say, and the first One they name is the Lord of mankind.",
            "bn": "মাআরিফুল কুরআন সূরাটিকে পড়ে তার সঙ্গী সূরার পরিপূরক হিসেবে। আল-ফালাকে আশ্রয় চাওয়া হয় দুনিয়ার কষ্ট থেকে, আন-নাসে আখিরাতের পরীক্ষা থেকে, সেই কুমন্ত্রণার বিরুদ্ধে যা সব গুনাহের মূল। মাআরিফ বলে, আখিরাতের যন্ত্রণাই সবচেয়ে কঠিন, তাই কুরআন শেষে এসে আল্লাহর আশ্রয় চাওয়ার উপর জোর দিয়েছে। ইবন কাসীর ছোট্ট একটি বাক্য যোগ করেন: সুরক্ষিত সে-ই, যাকে আল্লাহ সুরক্ষা দেন, ওয়াল মা'সূমু মান আসামাহুল্লাহ। মুসহাফের শেষ সূরা তাই শুরু হয় কোনো কাহিনি দিয়ে নয়, মুখে বলার মতো কথা দিয়ে। আর সেই কথায় প্রথম যাঁর নাম আসে, তিনি মানুষের রব।"
          }
        ]
      }
    ]
  },
  "114:2": {
    "sections": [
      {
        "h": {
          "en": "The Second Name Arrives",
          "bn": "এবার আসে দ্বিতীয় নাম"
        },
        "p": [
          {
            "en": "Malik an-nas: the King of mankind. The verse is two words in Arabic, and it is not a sentence of its own. It goes on describing Him whose refuge is asked for in 114:1, so the plea runs: say, I seek refuge in the Lord of mankind, the King of mankind. The reflection on 114:1 stays with the command, the verb of refuge and the first name, and leaves the second name to its own verse. Here the question is what the word King adds, once the word Lord has been said.",
            "bn": "মালিকিন নাস: মানুষের অধিপতি। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর এটি আলাদা কোনো বাক্যও নয়। ১১৪:১ আয়াতে যাঁর কাছে আশ্রয় চাওয়া হয়েছে, এখানে তাঁরই পরিচয় এগিয়ে চলে। পুরো আবেদনটা তাই দাঁড়ায় এমন: বলো, আমি আশ্রয় চাই মানুষের রবের কাছে, মানুষের অধিপতির কাছে। আদেশ, আশ্রয় চাওয়ার ক্রিয়া আর প্রথম নামটির কথা আছে ১১৪:১ আয়াতের আলোচনায়, দ্বিতীয় নামটি সেখানে তোলা ছিল এই আয়াতের জন্য। এখানে প্রশ্ন হলো, রব বলার পর অধিপতি শব্দটি নতুন কী যোগ করে।"
          },
          {
            "en": "The commentaries read here are brief on these two words. Al-Baghawi only repeats them. Al-Qurtubi and Ma'arif al-Qur'an treat them together with 114:3, the God of mankind, and at-Tabari reads them together with 114:1. Yet these last three each give a reason for the word King, and the reasons are not the same. One looks at what the word Lord leaves open, one at the kings people have, and one at the people whom others venerate. None of them argues against another, and this article does not rank them.",
            "bn": "এই দুই শব্দ নিয়ে এখানে পড়া তাফসীরগুলোর কথা অল্প। বাগাভী শুধু শব্দ দুটি আবার লেখেন। কুরতুবী আর মাআরিফুল কুরআন এগুলোর আলোচনা করে ১১৪:৩ আয়াতের সঙ্গে মিলিয়ে, যেখানে আছে মানুষের ইলাহ। তাবারী পড়েন ১১৪:১ আয়াতের সঙ্গে মিলিয়ে। তবু শেষের এই তিনজনের প্রত্যেকেই অধিপতি শব্দটির একটা কারণ দেন, আর কারণগুলো এক নয়। একজন দেখেন রব শব্দটি কোথায় ফাঁক রেখে যায়, একজন দেখেন মানুষের রাজাদের, আরেকজন দেখেন তাদের, যাদের অন্যরা বড় করে তোলে। কেউ কারও কথা কাটেন না, এই লেখাও কোনোটিকে আগে-পরে সাজায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Every Owner Rules",
          "bn": "মালিক হলেই রাজা নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an begins from a gap in the first name. The word rabb, when it is attached to a particular thing, can be used of someone other than Allah. It gives two examples from ordinary Arabic: rabb ad-dar, the landlord, and rabb al-mal, the owner of wealth. A man can be called the rabb of a house or of his money in this sense, and the word then says that he owns it and no more. Heard alone, the first name could still be taken in that smaller meaning.",
            "bn": "মাআরিফুল কুরআন শুরু করে প্রথম নামের একটা ফাঁক থেকে। রব শব্দটি যখন নির্দিষ্ট কোনো জিনিসের সঙ্গে জুড়ে বসে, তখন আল্লাহ ছাড়া অন্য কারও বেলায়ও তা বলা যায়। সাধারণ আরবি থেকে সে দুটি উদাহরণ দেয়: রাব্বুদ দার, মানে বাড়িওয়ালা, আর রাব্বুল মাল, মানে সম্পদের মালিক। এই অর্থে একজন মানুষকেও ঘরের বা টাকার রব বলা চলে। তখন শব্দটি শুধু মালিকানার কথাই জানায়, তার বেশি কিছু নয়। প্রথম নামটি একা শুনলে কেউ সেই ছোট অর্থেই থেমে যেতে পারত।"
          },
          {
            "en": "Then comes the step this verse takes. Not every master or owner is a king, Ma'arif says, and that is why the name malik was added: to show that He is not only the Lord of mankind but also the King of mankind. The same reasoning carries on into 114:3, since not every king is worthy of worship. In this reading the three names climb. Each says something the one before it did not guarantee, and this verse is the middle step: more than owning, with one name still to come.",
            "bn": "এরপর আসে এই আয়াতের ধাপ। মাআরিফ বলে, প্রত্যেক মনিব বা মালিক তো রাজা নন। মালিক, অর্থাৎ অধিপতি, নামটি যোগ হয়েছে সে কারণেই। এতে জানা গেল, তিনি শুধু মানুষের রব নন, মানুষের অধিপতিও। একই যুক্তি গড়িয়ে যায় ১১৪:৩ আয়াতে, কারণ প্রত্যেক রাজাও ইবাদতের যোগ্য নন। এভাবে পড়লে তিনটি নাম সিঁড়ির মতো উপরে ওঠে। আগের নামে যা নিশ্চিত হয়নি, পরের নাম তা বলে দেয়। এই আয়াত তার মাঝের ধাপ: শুধু মালিকানার চেয়ে বেশি, তবে আরও একটি নাম আসা বাকি।"
          }
        ]
      },
      {
        "h": {
          "en": "Kings Are People Too",
          "bn": "রাজারাও তো মানুষই"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives another reason, and it takes him a single clause. Allah said the King of mankind, he writes, because among people there are kings, and so He mentions that He is their King. Whether the word their points to those kings or to people at large, the kings are inside it. People look up at a throne and think that matters end there. The verse counts the one on the throne among an-nas, people, with a King over him like everyone else.",
            "bn": "কুরতুবী আরেকটি কারণ দেন, আর তাতে তাঁর লাগে মাত্র একটি বাক্যাংশ। তিনি লেখেন, আল্লাহ মানুষের অধিপতি বলেছেন, কারণ মানুষের মধ্যে রাজা-বাদশাহ আছে। তাই তিনি জানিয়ে দেন, তিনি তাদের অধিপতি। 'তাদের' বলতে ওই রাজাদেরই বোঝানো হোক বা সব মানুষকে, রাজারা এর ভেতরেই পড়েন। মানুষ সিংহাসনের দিকে তাকিয়ে ভাবে, সব কিছুর শেষ কথা বুঝি ওখানেই। আয়াতটি সিংহাসনে বসা লোকটিকেও গোনে আন-নাস, অর্থাৎ মানুষের দলে। আর সবার মতো তার উপরেও একজন অধিপতি আছেন।"
          },
          {
            "en": "He explains the next name in the same shape: among people are those who worship other than Him, so He mentions that He is their God. Then he draws the conclusion, and it is about where to run. Allah is the One in whom refuge must be sought and to whom one must turn, he says, and not kings and the great. The sentence does not claim that kings have no power. It says to whom the plea of this surah is addressed, so that the one asking does not stop at a lesser door.",
            "bn": "পরের নামটিও তিনি একই ছাঁচে বোঝান: মানুষের মধ্যে এমন লোক আছে, যারা আল্লাহ ছাড়া অন্যের ইবাদত করে, তাই তিনি জানিয়ে দেন তিনিই তাদের ইলাহ। তারপর আসে তাঁর সিদ্ধান্ত, আর সেটা হলো ছুটে যাব কোথায়, তা নিয়ে। তিনি বলেন, আশ্রয় চাইতে হবে আল্লাহর কাছেই, ফিরতে হবে তাঁরই দিকে, রাজা-বাদশাহ আর বড় মানুষদের দিকে নয়। রাজাদের কোনো ক্ষমতা নেই, এমন দাবি এ বাক্যে নেই। এই সূরার আবেদন কার কাছে যাচ্ছে, বাক্যটি শুধু সেটাই বলে, যাতে প্রার্থী ছোট কোনো দরজায় এসে থেমে না যায়।"
          },
          {
            "en": "At-Tabari's reason is told in the reflection on 114:1, because he reads the two verses as a single sentence. Only the difference between the two men matters here. Al-Qurtubi's clause begins from kings, while at-Tabari's is about anyone whom others venerate, crowned or not. So on at-Tabari's reading the name King speaks to admiration as well as to rule. Al-Qurtubi's own closing words, kings and the great, leave room for both.",
            "bn": "তাবারীর দেওয়া কারণটি আছে ১১৪:১ আয়াতের আলোচনায়, কারণ তিনি দুই আয়াতকে এক বাক্যে পড়েন। এখানে শুধু দুজনের পার্থক্যটুকু দরকার। কুরতুবীর কথা শুরু হয় রাজাদের দিয়ে। তাবারীর কথা এমন যে কাউকে নিয়ে, যাকে অন্যরা বড় করে তোলে, মাথায় মুকুট থাকুক বা না থাকুক। তাবারীর পাঠে অধিপতি নামটি তাই শুধু শাসনের নয়, ভক্তির প্রসঙ্গেও কথা বলে। কুরতুবীর শেষ কথা, রাজা-বাদশাহ আর বড় মানুষ, দুটোকেই জায়গা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Directing All, Needing None",
          "bn": "সব চালান, কারও মুখাপেক্ষী নন"
        },
        "p": [
          {
            "en": "Al-Muyassar explains the verse in a single line: the King of mankind, who directs all their affairs and has no need of them. The first half says that this is no empty title, for every affair of theirs is under His direction. The second half sets Him apart from any king people have known. An earthly king needs subjects, to pay, to serve and to obey him; take the people away and the crown means nothing. The kingship named in this verse does not lean on the people it covers.",
            "bn": "মুয়াসসার আয়াতটি বোঝায় এক লাইনে: মানুষের অধিপতি, যিনি তাদের সব ব্যাপার পরিচালনা করেন, আর তাদের কাছে যাঁর কোনো প্রয়োজন নেই। প্রথম অংশ জানায়, এ কোনো ফাঁকা উপাধি নয়, মানুষের প্রতিটি ব্যাপার তাঁরই পরিচালনায়। দ্বিতীয় অংশ তাঁকে আলাদা করে দেয় মানুষের চেনা সব রাজা থেকে। দুনিয়ার রাজার প্রজা লাগে। প্রজা কর দেয়, সেবা করে, হুকুম মানে। প্রজা না থাকলে মুকুটের কোনো মানে থাকে না। এই আয়াতে যে রাজত্বের কথা, তা প্রজার উপর ভর দিয়ে দাঁড়িয়ে নেই।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di speak of this kingship together with the lordship of the first name, and what they say is in the reflection on 114:1. One detail belongs here. Listing the surah's three names, as-Sa'di words the second as malikihim with a long first vowel, their owner, where the verse has malik, king. He does not explain the choice, and a little later he pairs lordship with mulk, dominion. In his sentences owning and ruling stand close together. Ma'arif al-Qur'an, as seen above, keeps them apart, because an owner may be no king.",
            "bn": "ইবন কাসীর আর সা'দী এই রাজত্বের কথা বলেন প্রথম নামের রুবূবিয়্যাতের সঙ্গে মিলিয়ে, আর তাঁদের সেই কথা আছে ১১৪:১ আয়াতের আলোচনায়। একটা খুঁটিনাটি শুধু এখানকার। সূরার তিনটি নাম গোনার সময় দ্বিতীয়টিকে সা'দী লেখেন প্রথম স্বর টেনে, মা-লিকিহিম, অর্থাৎ তাদের মালিক। আয়াতে আছে মালিক, স্বর না টেনে, অর্থাৎ রাজা। কেন এমন লিখলেন, তা তিনি বলেন না। একটু পরে তিনি রুবূবিয়্যাতের পাশে রাখেন মুলক, মানে রাজত্ব। তাঁর বাক্যে মালিকানা আর রাজত্ব তাই কাছাকাছি দাঁড়ায়। মাআরিফুল কুরআন, যেমন উপরে দেখা গেল, দুটোকে আলাদা রাখে, কারণ মালিক হলেই কেউ রাজা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Run to a King?",
          "bn": "রাজার কাছে আশ্রয় কেন?"
        },
        "p": [
          {
            "en": "A king can sound like someone to fear more than someone to run to. Ma'arif al-Qur'an hears the word differently. The wisdom in joining the three attributes, it says, is that each of them is a reason for protection. A master has servants and takes care of them. A king has subjects and looks after them. That the God who is worshipped protects His worshipper is more obvious still. On this reading the second name is there for the sake of the person asking. It tells him that he lives in a realm whose King looks after those within it.",
            "bn": "রাজা শব্দটা শুনলে আশ্রয়ের চেয়ে ভয়ের কথাই আগে মনে আসতে পারে। মাআরিফুল কুরআন শব্দটিকে শোনে অন্যভাবে। তার মতে তিনটি গুণ একসঙ্গে আনার হিকমত হলো, প্রতিটি গুণই সুরক্ষা দেওয়ার কারণ। মনিবের চাকর থাকে, তিনি তাদের দেখভাল করেন। রাজার প্রজা থাকে, তিনি তাদের খোঁজ রাখেন। আর যাঁর ইবাদত করা হয়, তিনি যে নিজের বান্দাকে রক্ষা করবেন, সে তো আরও স্পষ্ট। এভাবে পড়লে দ্বিতীয় নামটি এসেছে প্রার্থীর জন্যই। নামটি তাকে জানায়, সে এমন এক রাজ্যে আছে, যার অধিপতি নিজের প্রজাদের খেয়াল রাখেন।"
          },
          {
            "en": "Ma'arif adds that only Allah has all three attributes at once. A person may own without ruling, and may rule without being worthy of worship. So seeking protection by calling on these attributes is, it says, the greatest protection, and such a call is readily accepted. It cites no narration for that remark here, so it is passed on as the commentator's view and not as a promise from a hadith. Even so, it shows what saying the verse amounts to. The one who recites it is also giving the reason he hopes to be heard.",
            "bn": "মাআরিফ আরও বলে, তিনটি গুণ একসঙ্গে আছে শুধু আল্লাহরই। মানুষ মালিক হয়েও রাজা না হতে পারে, রাজা হয়েও ইবাদতের যোগ্য হয় না। তাই এই গুণগুলো ধরে ডেকে আশ্রয় চাওয়াই তার মতে সবচেয়ে বড় সুরক্ষা, আর এমন ডাক সহজেই কবুল হয়। এ কথার পক্ষে সে এখানে কোনো হাদীস আনে না। কথাটি তাই তাফসীরকারের মত হিসেবেই তুলে দেওয়া হলো, হাদীসের ওয়াদা হিসেবে নয়। তবু আয়াতটি মুখে আনার মানে কী, তা এতে বোঝা যায়। যে পড়ছে, সে কেন সাড়া পাওয়ার আশা রাখে, সেই কারণটাও একই সঙ্গে বলে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Not Just Their King?",
          "bn": "'তাদের অধিপতি' বললেই তো হতো"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops at something easily missed. People have just been named in 114:1, so this verse could have used a pronoun: malikihim, their King. Instead the word an-nas is said again, and once more in 114:3. Its explanation is that this is an occasion of supplication and praise, and repetition here is deliberate: it adds force and clarity, and gives the lines their rhyme and rhythm. A person pleading does not hurry to shorten his words. Each time, those in need are named beside Him who is asked.",
            "bn": "সহজে চোখ এড়িয়ে যায় এমন এক জায়গায় মাআরিফুল কুরআন থামে। ১১৪:১ আয়াতে মানুষের নাম এইমাত্র এসেছে। এখানে তাই সর্বনাম দিয়েই বলা যেত: মালিকিহিম, তাদের অধিপতি। তা না করে আন-নাস শব্দটি আবার এল, ১১৪:৩ আয়াতে এল আরও একবার। তার ব্যাখ্যা হলো, এ দোয়া আর প্রশংসার জায়গা, এখানে পুনরাবৃত্তি ইচ্ছা করেই। এতে কথায় জোর আসে, স্পষ্টতা আসে, আর লাইনগুলো পায় মিল ও ছন্দ। যে মিনতি করছে, সে কথা ছোট করার তাড়ায় থাকে না। প্রতিবার তাই অভাবী মানুষের নাম আসে তাঁর নামের পাশে, যাঁর কাছে চাওয়া হচ্ছে।"
          },
          {
            "en": "Ma'arif then records another explanation, from some scholars it does not name. Nas comes five times in the surah, and they take each as pointing to a different group. Beside Lord it points to children, who need nurturing most. Here, beside King, it points to the young, since kingship has a political sense that suits them. Beside God it points to the old, who turn from the world to Allah alone. The fourth is the righteous, whom the whisperer works against, and the fifth is those who make mischief, from whom protection is sought.",
            "bn": "এরপর মাআরিফ আরেকটি ব্যাখ্যা তুলে আনে কিছু আলেমের কাছ থেকে, যাঁদের নাম সে বলে না। সূরায় নাস শব্দটি এসেছে পাঁচবার, আর তাঁরা প্রতিবারে আলাদা এক দলকে দেখেন। রব নামের পাশে নাস মানে শিশু, লালনপালন যাদের সবচেয়ে বেশি দরকার। এখানে অধিপতি নামের পাশে নাস মানে তরুণ, কারণ রাজত্বের ভেতরে যে রাজনৈতিক সুর আছে, তা তাদের সঙ্গে মানায়। ইলাহ নামের পাশে নাস মানে বৃদ্ধ, যারা দুনিয়া ছেড়ে শুধু আল্লাহর দিকে ফেরে। চতুর্থটি নেককার বান্দা, কুমন্ত্রণাদাতা যাদের পেছনে লাগে। পঞ্চমটি অনিষ্টকারী, যাদের থেকে আশ্রয় চাওয়া হয়।"
          },
          {
            "en": "The count itself can be checked: an-nas closes 114:1, 114:2, 114:3, 114:5 and 114:6. The division into groups is another matter. Ma'arif passes it on as what some scholars say, after giving its own explanation first, and none of the other commentaries read here brings it up on this verse. It can be kept as a reflection without being made the meaning of the word. At-Tabari and Ibn Kathir read this kingship as covering all creation, so no age of life falls outside it.",
            "bn": "গোনাটা নিজেই মিলিয়ে দেখা যায়: ১১৪:১, ১১৪:২, ১১৪:৩, ১১৪:৫ আর ১১৪:৬ আয়াত শেষ হয় আন-নাস দিয়ে। দলে দলে ভাগ করার ব্যাপারটা আলাদা। মাআরিফ আগে নিজের ব্যাখ্যা দেয়, তারপর এটি তুলে দেয় কিছু আলেমের কথা হিসেবে। এখানে পড়া অন্য কোনো তাফসীর এই আয়াতে কথাটি তোলে না। ভাবনার খোরাক হিসেবে একে রাখা যায়, শব্দটির অর্থ বানিয়ে ফেলার দরকার নেই। তাবারী আর ইবন কাসীরের পাঠে এই রাজত্ব গোটা সৃষ্টি জুড়ে, তাই জীবনের কোনো বয়সই এর বাইরে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Kings Cannot Answer",
          "bn": "যে প্রশ্নে রাজারা নিরুত্তর"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings a narration on the word King in this verse, so none is quoted. The Qur'an itself, though, lets us hear a human king speak of his kingdom. In 43:51 Pharaoh asks his people whether the kingdom of Egypt is not his, and the reflection on that verse follows his speech. Setting him beside this verse is this article's own comparison. He too was one of an-nas, people, and the King named here was his King as well.",
            "bn": "এই আয়াতের অধিপতি শব্দ নিয়ে এখানে পড়া কোনো তাফসীর হাদীস আনে না, তাই এখানেও কোনো হাদীস উদ্ধৃত হলো না। তবে নিজের রাজত্ব নিয়ে এক মানুষ-রাজার কথা কুরআন নিজেই আমাদের শোনায়। ৪৩:৫১ আয়াতে ফিরআউন তার জাতিকে জিজ্ঞেস করে, মিসরের রাজত্ব কি তার নয়? সে ভাষণের কথা আছে ওই আয়াতের আলোচনায়। এই আয়াতের পাশে তাকে রাখা এই লেখার নিজের তুলনা। সে-ও ছিল আন-নাস, অর্থাৎ মানুষেরই একজন, আর এখানে যে অধিপতির নাম এসেছে, তিনি তারও অধিপতি।"
          },
          {
            "en": "In 40:16 comes a question no king can answer with his own name. On the Day people come forth, with nothing about them hidden from Allah, it is asked to whom the kingdom belongs today, and the answer is: to Allah, the One, the Prevailing. Whoever recites this verse names that King today, while there is still time to ask Him for shelter. For al-Malik as a name of Allah, see 62:1; for the hadith that asks where the kings of the earth are, see 39:67.",
            "bn": "৪০:১৬ আয়াতে আসে এমন এক প্রশ্ন, যার জবাবে কোনো রাজা নিজের নাম বলতে পারবে না। যেদিন মানুষ বেরিয়ে আসবে, তাদের কিছুই আল্লাহর কাছে গোপন থাকবে না, সেদিন প্রশ্ন হবে: আজ রাজত্ব কার? জবাব: আল্লাহর, যিনি একমাত্র, যিনি মহাপরাক্রমশালী। যে এই আয়াত পড়ে, সে সেই অধিপতির নাম নেয় আজই, যখন তাঁর কাছে আশ্রয় চাওয়ার সময় আছে। আল্লাহর নাম হিসেবে আল-মালিক নিয়ে দেখুন ৬২:১। পৃথিবীর রাজারা কোথায়, এই প্রশ্নের হাদীসটি আছে ৩৯:৬৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One King Over Us Both",
          "bn": "আমাদের দুজনেরই এক অধিপতি"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. When al-Qurtubi mentions kings and at-Tabari mentions people who are venerated, neither names anyone here, and the verse passes no verdict on any of them. It describes Allah's kingship and teaches a request. It licenses nothing against any living person or community, whether they govern or are governed. Al-Qurtubi's point is where refuge is to be sought, and nothing in these commentaries turns it into contempt for those who hold office.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। কুরতুবী রাজাদের কথা বলেন, তাবারী বলেন মানুষের চোখে বড়দের কথা, কিন্তু এখানে কেউই কারও নাম নেন না। আয়াতটিও তাদের কারও ব্যাপারে রায় দেয় না। আয়াতটি আল্লাহর রাজত্বের কথা জানায় আর একটি আবেদন শেখায়। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই, তারা শাসক হোক বা শাসিত। কুরতুবীর কথাটা হলো আশ্রয় কোথায় চাইতে হবে, তা নিয়ে। দায়িত্বে থাকা মানুষদের তুচ্ছ করার কোনো কথা এই তাফসীরগুলোতে নেই।"
          },
          {
            "en": "What the verse changes is the size of things. Someone may hold my job, my papers or my good name in his hands, and I may lie awake over what he will decide. The verse puts him and me into one word, an-nas, and sets one King over us both. The evil the surah flees has not been named yet; that comes in 114:4. Before naming it, the plea reminds me where I stand: in the kingdom of One who needs nothing from me and directs every affair that frightens me.",
            "bn": "আয়াতটি বদলে দেয় জিনিসের মাপ। আমার চাকরি, আমার কাগজপত্র বা আমার সুনাম হয়তো কারও হাতে। সে কী সিদ্ধান্ত নেবে, সেই চিন্তায় হয়তো আমার রাতের ঘুম নেই। আয়াতটি তাকে আর আমাকে একই শব্দের ভেতরে রাখে, আন-নাস, আর দুজনের উপরে রাখে একজনই অধিপতি। সূরা যে অনিষ্ট থেকে পালাচ্ছে, তার নাম এখনো আসেনি, আসবে ১১৪:৪ আয়াতে। সে নাম আসার আগেই আবেদনটি মনে করিয়ে দেয় আমি কোথায় দাঁড়িয়ে আছি। আমি আছি তাঁর রাজত্বে, আমার কাছে যাঁর কোনো প্রয়োজন নেই, আর যেসব ব্যাপার আমাকে ভয় দেখায়, সবই যাঁর পরিচালনায়।"
          }
        ]
      }
    ]
  },
  "114:4": {
    "sections": [
      {
        "h": {
          "en": "An Enemy Known by Its Habits",
          "bn": "স্বভাব দিয়ে চেনানো শত্রু"
        },
        "p": [
          {
            "en": "Min sharri al-waswasi al-khannas: from the evil of the whisperer who withdraws. With these four Arabic words the surah turns. Three names of the Sheltering Lord have been spoken in 114:1 to 114:3; now comes the enemy. Ma'arif al-Qur'an says that after invoking three attributes of Allah, the verse describes him from whom protection is sought. Ibn Kathir reads the order the same way: the seeker of protection is commanded to seek refuge with Him who has these attributes, from the evil of this whisperer.",
            "bn": "মিন শাররিল ওয়াসওয়াসিল খান্নাস: সেই কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে সরে পড়ে। আরবিতে মাত্র চারটি শব্দ, আর এখানেই সূরাটি মোড় নেয়। ১১৪:১ থেকে ১১৪:৩ আয়াতে আশ্রয়দাতার তিনটি নাম বলা হয়ে গেছে। এবার আসে তার কথা, যার থেকে আশ্রয় চাওয়া হচ্ছে। মাআরিফুল কুরআন সহজ করে বলে: আল্লাহর তিনটি গুণ উল্লেখের পর এ আয়াত সেই সত্তার বর্ণনা দেয়, যার হাত থেকে সুরক্ষা চাওয়া হয়। ইবন কাসীরও ক্রমটা এভাবেই পড়েন। যে সুরক্ষা চায়, তাকে আদেশ করা হয়েছে এই গুণগুলোর অধিকারীর কাছে আশ্রয় নিতে, সেই কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে সরে পড়ে।"
          },
          {
            "en": "Notice how the enemy is introduced. He is named by two habits: one word for what he does, and one for how he leaves. The Muyassar's gloss keeps both: from the harm of the devil who whispers at times of heedlessness and hides when Allah is remembered. For as-Sa'di, the surah seeks refuge from Shaytan, who is the root and source of all evils, and part of his trial and his evil is that he whispers in the breasts of people.",
            "bn": "শত্রুকে কীভাবে পরিচয় করানো হলো, খেয়াল করুন। তাকে চেনানো হয়েছে দুটি স্বভাব দিয়ে। একটি শব্দ বলে সে কী করে, অন্যটি বলে সে কীভাবে চলে যায়। মুয়াসসারের ব্যাখ্যায় দুটোই আছে: সেই শয়তানের কষ্ট থেকে, যে গাফিলতির সময় কুমন্ত্রণা দেয় আর আল্লাহর জিকির হলে লুকিয়ে যায়। সা'দীর ভাষায়, এই সূরায় আশ্রয় চাওয়া হয়েছে শয়তান থেকে, যে সব অনিষ্টের মূল ও উৎস। আর তার ফিতনা ও অনিষ্টের একটি দিক হলো, সে মানুষের বুকে কুমন্ত্রণা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Whisper Becomes a Name",
          "bn": "ফিসফিসানি যখন নাম হয়ে যায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains al-waswas as the devil, and the meaning as from the evil of him who possesses the whispering, with the possessor's word left out; he gives this from al-Farra'. With a fatha on the waw, waswas is a noun, the whisperer; with a kasra, wiswas is the verbal noun, the whispering, as with zalzal and zilzal. Al-Baghawi says it serves as both verbal noun and noun, and relays al-Zajjaj: it means the devil who owns the whispering. Waswasa itself, al-Qurtubi says, is the talk of the self.",
            "bn": "কুরতুবী বলেন, আল-ওয়াসওয়াস মানে শয়তান। অর্থ দাঁড়ায়: কুমন্ত্রণার অধিকারীর অনিষ্ট থেকে। অধিকারী বোঝানো শব্দটি উহ্য রাখা হয়েছে, আর এ ব্যাখ্যা তিনি নেন ফাররা থেকে। ওয়াও-এ যবর দিলে ওয়াসওয়াস বিশেষ্য, অর্থাৎ কুমন্ত্রণাদাতা। যের দিলে উইসওয়াস ক্রিয়াবাচক বিশেষ্য, অর্থাৎ কুমন্ত্রণা দেওয়া, ঠিক যেমন যালযাল আর যিলযাল। বাগাভী বলেন, শব্দটি দুই অর্থেই চলে। তিনি যাজ্জাজের ব্যাখ্যাও আনেন: এর মানে কুমন্ত্রণার মালিক শয়তান। আর ওয়াসওয়াসা জিনিসটা কী, কুরতুবী তাও বলে দেন: মনের ভেতরের কথা।"
          },
          {
            "en": "The word carries sound in it. Al-Qurtubi notes that the Arabs called the low murmur of the hunter, the noise of hounds and the faint clink of jewellery waswas, and he cites lines of Dhu ar-Rumma and al-A'sha. Ma'arif al-Qur'an adds that the verbal noun is used here in a hyperbolic way for Shaytan, as if he were whisper embodied, and that his whispering means inviting people to obey him through speech whose subject is cast into the heart while no voice is heard.",
            "bn": "শব্দটার ভেতরেই একটা আওয়াজ লুকিয়ে আছে। কুরতুবী জানান, শিকারির চাপা গুঞ্জন, শিকারি কুকুরের শব্দ আর গয়নার মৃদু টুংটাংকে আরবরা ওয়াসওয়াস বলত। প্রমাণে তিনি যুর-রুম্মা ও আ'শার কবিতার চরণ আনেন। মাআরিফুল কুরআন যোগ করে, এখানে ক্রিয়াবাচক বিশেষ্যটি শয়তানের জন্য ব্যবহার করা হয়েছে অতিশয়োক্তি হিসেবে, যেন সে নিজেই মূর্তিমান ফিসফিসানি। তার কুমন্ত্রণা মানে নিজের আনুগত্যের দিকে ডাকা, এমন কথায় যার বিষয়টা অন্তরে ঢেলে দেওয়া হয়, অথচ কোনো আওয়াজ শোনা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Squatting on the Heart",
          "bn": "অন্তরের উপর ঘাপটি মেরে"
        },
        "p": [
          {
            "en": "Al-khannas is the second habit. Al-Qurtubi gives two reasons for the name. He is called khannas because he hides much, and from the same root comes 81:15, al-khunnas, the stars that vanish after they have shone. Or he is called so because he falls back when the servant remembers Allah; the Arabs say khanastuhu fa-khanasa, I held him back and he fell back. Ma'arif al-Qur'an renders the verb as to sneak, recede or withdraw furtively.",
            "bn": "আল-খান্নাস হলো দ্বিতীয় স্বভাব। নামটির দুটি কারণ বলেন কুরতুবী। এক, সে খুব বেশি লুকায়, তাই তাকে খান্নাস বলা হয়। একই ধাতু থেকে এসেছে ৮১:১৫ আয়াতের আল-খুন্নাস, সেই তারাগুলো, যারা জ্বলে ওঠার পর মিলিয়ে যায়। দুই, বান্দা আল্লাহকে স্মরণ করলে সে পিছিয়ে যায়। আরবরা বলে, খানাসতুহু ফা-খানাসা: আমি তাকে পিছিয়ে দিলাম, আর সে পিছিয়ে গেল। মাআরিফুল কুরআনে ক্রিয়াটির অর্থ চুপিসারে সরে পড়া বা পিছু হটা।"
          },
          {
            "en": "The best-known gloss comes from Ibn 'Abbas (RA). Ibn Kathir gives it through Sa'id ibn Jubayr, and at-Tabari through another chain: the devil is squatting on the heart of the son of Adam; when he grows absent-minded and heedless, the devil whispers, and when he remembers Allah, the devil withdraws. At-Tabari also reports from Ibn 'Abbas (RA) that no child is born without the whisperer upon its heart; once it comes to reason and remembers Allah, the whisperer withdraws, and when it grows heedless, he whispers.",
            "bn": "সবচেয়ে পরিচিত ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর। ইবন কাসীর তা আনেন সাঈদ ইবন জুবাইরের সূত্রে, তাবারী আনেন আরেকটি সনদে। শয়তান আদমসন্তানের অন্তরের উপর ঘাপটি মেরে বসে থাকে। মানুষ যখন অন্যমনস্ক ও গাফিল হয়, সে কুমন্ত্রণা দেয়। আর মানুষ আল্লাহকে স্মরণ করলে সে সরে পড়ে। তাবারী ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন। এমন কোনো শিশু জন্মায় না, যার অন্তরের উপর কুমন্ত্রণাদাতা থাকে না। বুদ্ধি হওয়ার পর সে আল্লাহকে স্মরণ করলে কুমন্ত্রণাদাতা সরে যায়, আর গাফিল হলে আবার কুমন্ত্রণা দেয়।"
          },
          {
            "en": "Mujahid, in at-Tabari, draws the same movement in two verbs: the devil spreads himself out, and when Allah is remembered he shrinks back and withdraws; when the man grows heedless, he spreads out again. Al-Baghawi keeps the picture and glosses al-khannas as the one who keeps coming back. The reader is left with a simple map of the heart. His opening is the moment of forgetting, and his retreat begins at the moment of remembering. Both moments belong to the servant, which is why the surah puts a plea in the servant's mouth.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ একই আসা-যাওয়াকে দুটি ক্রিয়ায় ধরেন। শয়তান নিজেকে ছড়িয়ে দেয়। আল্লাহর জিকির হলে সে গুটিয়ে যায় আর সরে পড়ে। মানুষ আবার গাফিল হলে আবার ছড়িয়ে পড়ে। বাগাভীও একই ছবি রাখেন, আর আল-খান্নাসের অর্থ করেন: যে বারবার ফিরে আসে। পাঠকের হাতে তাই অন্তরের একটা সহজ মানচিত্র থাকে। ভুলে যাওয়ার মুহূর্তটাই তার প্রবেশপথ, আর স্মরণের মুহূর্তেই শুরু হয় তার পিছু হটা। দুটো মুহূর্তই বান্দার নিজের। এ কারণেই সূরাটি বান্দার মুখে একটি মিনতি তুলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways of Falling Back",
          "bn": "পিছু হটার দুই রকম"
        },
        "p": [
          {
            "en": "Not every retreat is a defeat. Through al-'Awfi, at-Tabari and Ibn Kathir both report a second saying of Ibn 'Abbas (RA): al-waswas is Shaytan; he gives his command, and once he is obeyed, he withdraws. At-Tabari frames it as whispering a call to obey him in people's breasts until the call is answered, and then falling back. Here the withdrawing is no flight from remembrance. The silence that follows a sin is not peace; it may only mean that the whisper got what it came for.",
            "bn": "সব পিছু হটা পরাজয় নয়। আওফীর সূত্রে তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর দ্বিতীয় একটি কথা আনেন। আল-ওয়াসওয়াস হলো শয়তান। সে হুকুম দেয়, আর তার কথা মানা হয়ে গেলে সরে পড়ে। তাবারী বিষয়টা এভাবে সাজান: মানুষের বুকে সে নিজের আনুগত্যের ডাক দিতে থাকে, যতক্ষণ না সে ডাকে সাড়া মেলে, তারপর পিছিয়ে যায়। এখানে সরে যাওয়াটা জিকির থেকে পালানো নয়। গুনাহের পরের নীরবতা তাই শান্তি নয়। হতে পারে, কুমন্ত্রণা যা চাইতে এসেছিল, তা পেয়ে গেছে।"
          },
          {
            "en": "At-Tabari keeps both sayings. In his judgement, Allah commanded His Prophet ﷺ to seek refuge from a devil who whispers at times and withdraws at others, and did not confine his whispering to a single kind or his withdrawing to a single manner. He may whisper a call to disobey Allah and withdraw once obeyed. He may whisper against obeying Allah, and withdraw when the servant recalls his Lord's command, obeys it and defies him. In both states, at-Tabari concludes, he is a whisperer who withdraws; that is his description.",
            "bn": "তাবারী দুটি কথাই রাখেন। তাঁর মতে আল্লাহ তাঁর নবী ﷺ-কে এমন শয়তান থেকে আশ্রয় চাইতে বলেছেন, যে কখনো কুমন্ত্রণা দেয়, কখনো সরে পড়ে। তার কুমন্ত্রণাকে কোনো এক ধরনে বাঁধা হয়নি, তার সরে যাওয়াকেও কোনো এক পথে সীমিত করা হয়নি। সে আল্লাহর নাফরমানির দিকে ডাকতে পারে, আর কথা মানা হলে সরে যেতে পারে। আবার আল্লাহর আনুগত্য থেকে ফেরাতেও পারে। তখন বান্দা রবের হুকুম মনে করে তা পালন করলে এবং শয়তানের কথা অমান্য করলে সে পিছিয়ে যায়। তাবারীর উপসংহার: দুই অবস্থাতেই সে কুমন্ত্রণাদাতা, যে সরে পড়ে। এটাই তার পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dressing Wrong in Fine Clothes",
          "bn": "অন্যায়ের গায়ে সুন্দর পোশাক"
        },
        "p": [
          {
            "en": "As-Sa'di describes the method closely. The whisperer makes evil seem good to people, shows it to them in a handsome form and rouses their will to do it. He makes good seem ugly to them, holds them back from it and shows it in a form not its own. He is always in this state, whispering and withdrawing, which as-Sa'di explains as falling back when the servant remembers his Lord and asks His help in pushing him away.",
            "bn": "সা'দী কৌশলটা খুঁটিয়ে বর্ণনা করেন। কুমন্ত্রণাদাতা মন্দকে মানুষের চোখে ভালো করে তোলে, সুন্দর চেহারায় তা দেখায়, আর সে কাজের জন্য তাদের ইচ্ছাকে উসকে দেয়। ভালোকে সে তাদের চোখে কুৎসিত করে তোলে, তা থেকে তাদের পিছিয়ে রাখে, আর এমন চেহারায় দেখায় যা তার আসল চেহারা নয়। সে সবসময় এ অবস্থাতেই থাকে: কুমন্ত্রণা দেয়, আর সরে পড়ে। সা'দী সরে পড়ার অর্থ করেন, বান্দা যখন রবকে স্মরণ করে আর তাকে হটাতে রবের সাহায্য চায়, তখন পিছিয়ে যাওয়া।"
          },
          {
            "en": "When does it come? Ibn Kathir relays, through al-Mu'tamir ibn Sulayman from his father, a report the father says was mentioned to him: the devil, or the whisperer, blows into the heart of the son of Adam at times of grief and at times of joy, and when Allah is remembered he withdraws. Grief can whisper that Allah has forgotten you; joy can whisper that you did it alone. As-Sa'di draws the remedy from the surah's own order: seek help, refuge and protection in Allah's lordship over all people.",
            "bn": "কুমন্ত্রণা আসে কখন? ইবন কাসীর মু'তামির ইবন সুলাইমানের সূত্রে তাঁর বাবার একটি বর্ণনা আনেন। বাবা বলেন, কথাটা তাঁকে জানানো হয়েছে: শয়তান, কিংবা কুমন্ত্রণাদাতা, দুঃখের সময় আর আনন্দের সময় আদমসন্তানের অন্তরে ফুঁ দেয়, আর আল্লাহর জিকির হলে সরে পড়ে। দুঃখ কানে কানে বলতে পারে, আল্লাহ আপনাকে ভুলে গেছেন। আনন্দ বলতে পারে, এসব আপনি একাই করেছেন। প্রতিকারটা সা'দী সূরার নিজের ক্রম থেকেই বের করেন। সব মানুষের উপর আল্লাহর যে রুবুবিয়্যাত, তার কাছেই সাহায্য চাইতে হবে, আশ্রয় নিতে হবে, তাকেই আঁকড়ে ধরতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Blood Runs",
          "bn": "রক্ত যেখানে বয়ে চলে"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a scene from the Prophet's ﷺ life into his commentary on this surah, and al-Qurtubi alludes to its key sentence under 114:5. In Sahih al-Bukhari (3281), Safiyya bint Huyay (RA) relates that she visited him at night while he was in i'tikaf, talked with him, and rose to leave; he rose to walk her back. Two men of the Ansar passed, and on seeing him they hurried. He said: Slowly, it is Safiyya bint Huyay. They said: Glory be to Allah, O Messenger of Allah!",
            "bn": "ইবন কাসীর এই সূরার তাফসীরে নবী ﷺ-এর জীবনের একটি দৃশ্য নিয়ে আসেন, আর কুরতুবী ১১৪:৫ আয়াতের আলোচনায় তার মূল বাক্যটির দিকে ইঙ্গিত করেন। সহীহ বুখারীতে (৩২৮১) সাফিয়্যা বিনতে হুয়াই (রাঃ) বলেন, নবী ﷺ তখন ই'তিকাফে ছিলেন। রাতে তিনি তাঁর সঙ্গে দেখা করতে যান, কথা বলেন, তারপর ফেরার জন্য ওঠেন। নবী ﷺ-ও উঠলেন তাঁকে বাড়ি পৌঁছে দিতে। পথে আনসারের দুজন লোক যাচ্ছিল। তাঁকে দেখে তারা দ্রুত হাঁটতে লাগল। তিনি বললেন: ধীরে চলো, এ সাফিয়্যা বিনতে হুয়াই। তারা বলল: সুবহানাল্লাহ, হে আল্লাহর রাসূল!"
          },
          {
            "en": "He answered: Shaytan runs in the human being where the blood runs, and I feared that he might cast something evil, or he said something, into your hearts. The report concerns that night, not this verse; the commentators bring it to show what the whisperer is like. Notice what the Prophet ﷺ did with the knowledge. He did not wait for a suspicion to settle in two loyal hearts. He named his wife at once and closed the door before a whisper could pass through it.",
            "bn": "তিনি বললেন: শয়তান মানুষের ভেতরে চলাচল করে, যেখানে রক্ত চলাচল করে। আমার ভয় হলো, সে তোমাদের অন্তরে মন্দ কিছু, কিংবা তিনি বলেছেন কিছু একটা, ঢেলে দিতে পারে। ঘটনাটা সেই রাতের, এই আয়াতের নয়। কুমন্ত্রণাদাতা কেমন, তা বোঝাতে তাফসীরকারেরা এটি টেনে আনেন। দেখুন, এই জ্ঞান দিয়ে নবী ﷺ কী করলেন। দুটি বিশ্বস্ত অন্তরে সন্দেহ জমে বসার অপেক্ষা তিনি করেননি। সঙ্গে সঙ্গে স্ত্রীর নাম বলে দিলেন, আর কুমন্ত্রণা ঢোকার আগেই দরজাটা বন্ধ করে দিলেন।"
          },
          {
            "en": "Ibn Kathir also cites, as confirmed in the Sahih, a report found in Sahih Muslim (2814) from 'Abdullah ibn Mas'ud (RA): There is none of you but his companion from the jinn has been assigned to him. They asked: And you too, O Messenger of Allah? He said: And me too, except that Allah has helped me against him, fa-aslama, so he commands me only to good. The two translations at hand render fa-aslama differently: he accepted Islam, or I am safe from him. On either reading, Allah's help is the decisive fact.",
            "bn": "ইবন কাসীর আরেকটি বর্ণনাও আনেন, যাকে তিনি সহীহ গ্রন্থে প্রমাণিত বলেন। সহীহ মুসলিমে (২৮১৪) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণিত: তোমাদের প্রত্যেকের সঙ্গেই জিনদের মধ্য থেকে তার একজন সঙ্গী নিযুক্ত করা আছে। সাহাবিরা জিজ্ঞেস করলেন: আপনার সঙ্গেও, হে আল্লাহর রাসূল? তিনি বললেন: আমার সঙ্গেও, তবে আল্লাহ তার বিরুদ্ধে আমাকে সাহায্য করেছেন, ফা-আসলামা, তাই সে আমাকে কেবল ভালো কাজেরই হুকুম দেয়। হাতে থাকা দুটি অনুবাদে ফা-আসলামার অর্থ দুই রকম: সে ইসলাম গ্রহণ করেছে, অথবা আমি তার থেকে নিরাপদ। যেভাবেই পড়া হোক, মূল কথা আল্লাহর সাহায্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Of Jinn and of People",
          "bn": "জিনদের মধ্য থেকে, মানুষের মধ্য থেকে"
        },
        "p": [
          {
            "en": "The description runs on to 114:6, min al-jinnati wan-nas, of the jinn and of people, and the commentators differ over what the phrase explains. A first reading takes it as naming two kinds of whisperer. Al-Qurtubi reports al-Hasan: the devil of the jinn whispers in people's breasts, while the devil of mankind comes openly. Qatadah, in al-Qurtubi, says there are devils among both. At-Tabari relays Ibn Zayd, for whom the khannas is of jinn and of men, and who adds that it used to be said the human devil is harder on people, since the jinn whispers unseen while the human confronts you face to face.",
            "bn": "বর্ণনাটা গড়িয়ে যায় ১১৪:৬ পর্যন্ত: মিনাল জিন্নাতি ওয়ান-নাস, জিনদের মধ্য থেকে এবং মানুষের মধ্য থেকে। বাক্যাংশটি কোন কথার ব্যাখ্যা, তা নিয়ে তাফসীরকারদের মতভেদ আছে। প্রথম ব্যাখ্যায় এটি কুমন্ত্রণাদাতার দুই প্রকারের নাম। কুরতুবী হাসানের কথা আনেন: জিন-শয়তান মানুষের বুকে কুমন্ত্রণা দেয়, আর মানুষ-শয়তান আসে প্রকাশ্যে। কুরতুবীর বর্ণনায় কাতাদা বলেন, শয়তান দুই দলেই আছে। তাবারী ইবন যায়দের কথা আনেন: খান্নাস কুমন্ত্রণা দেয় আর সরে পড়ে, সে জিনদের মধ্যেও আছে, মানুষের মধ্যেও। ইবন যায়দ আরও জানান, আগে বলা হতো, মানুষ-শয়তান মানুষের জন্য বেশি কঠিন। জিন-শয়তান কুমন্ত্রণা দেয় অদেখা থেকে, আর মানুষ-শয়তান আপনার সামনে দাঁড়িয়ে মুখোমুখি কথা বলে।"
          },
          {
            "en": "The other reading takes the phrase as explaining the breasts that are whispered into. At-Tabari reads in the breasts of people as meaning their jinn and their humans. If jinn are not people, he answers, Allah has named them people here, as He named them men in 72:6, and he cites an Arab who heard jinn call themselves people of the jinn. Ibn Kathir records two views on 114:5, the plain view limiting it to the children of Adam and a wider view including jinn, and says 114:6 strengthens the second, before noting the first reading with 6:112.",
            "bn": "অন্য ব্যাখ্যায় বাক্যাংশটি বলছে, কাদের বুকে কুমন্ত্রণা দেওয়া হয়। তাবারী 'মানুষের বুকে' কথাটির অর্থ করেন: তাদের জিন ও তাদের মানুষ, দুই দলের বুকেই। জিন কি তবে মানুষ? তাঁর জবাব, আল্লাহ এখানে তাদের মানুষ বলেছেন, যেমন ৭২:৬ আয়াতে তাদের পুরুষ বলেছেন। তিনি এক আরবের কথাও আনেন, যে শুনেছিল জিনেরা নিজেদের বলছে জিনদের মানুষ। ইবন কাসীর ১১৪:৫ আয়াতে দুটি মত লেখেন। বাহ্যিক মতে কথাটি কেবল আদমসন্তানের জন্য, আরেক মতে জিনও এর ভেতরে পড়ে। তিনি বলেন, ১১৪:৬ দ্বিতীয় মতটিকে জোরালো করে। তারপর ৬:১১২ আয়াত দিয়ে প্রথম ব্যাখ্যাটিও উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi lays out still more: a group, with al-Farra', who take an-nas in 114:6 itself to mean jinn; others who say Iblis whispers in the breasts of jinn as of people; and others again who make the whisper the talk of the self. He closes: Allah knows best what is meant. The disagreement stands. One thing does not depend on it. The verse describes an act, whispering towards evil. It names no one, and it licenses nothing against any living person or community; to call one's opponent a devil is not what this plea teaches.",
            "bn": "কুরতুবী আরও কয়েকটি মত সাজিয়ে দেন। ফাররাসহ একদলের মতে ১১৪:৬ আয়াতের আন-নাস শব্দটিই এখানে জিন বোঝায়। আরেক দল বলে, ইবলীস যেমন মানুষের বুকে কুমন্ত্রণা দেয়, তেমনি জিনদের বুকেও দেয়। আরেক দল কুমন্ত্রণাকে মনের ভেতরের কথা বলে ধরে। শেষে তিনি বলেন: উদ্দেশ্য কী, আল্লাহই ভালো জানেন। মতভেদটা তাই রয়ে যায়। তবে একটি বিষয় এর উপর নির্ভর করে না। আয়াতটি একটি কাজের বর্ণনা দেয়, মন্দের দিকে কুমন্ত্রণা দেওয়া। এখানে কারও নাম নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো অনুমতিও দেয় না। প্রতিপক্ষকে শয়তান বলে দাগানো এই মিনতির শিক্ষা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plot Shrunk to a Whisper",
          "bn": "চক্রান্ত নেমে এল ফিসফিসানিতে"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his whole commentary on the Qur'an with a report he gives from Imam Ahmad, noting that Abu Dawud and an-Nasa'i also record it. In Sunan Abu Dawud (5112), Ibn 'Abbas (RA) says a man came to the Prophet ﷺ and said: O Messenger of Allah, one of us finds something in himself, hinting at it, such that to become charcoal would be dearer to him than to speak of it. He said: Allah is Most Great, Allah is Most Great, Allah is Most Great. Praise be to Allah, who turned his plot back into whispering.",
            "bn": "ইবন কাসীর তাঁর পুরো তাফসীর শেষ করেন একটি বর্ণনা দিয়ে, যা তিনি ইমাম আহমাদ থেকে আনেন। সঙ্গে জানান, আবু দাউদ ও নাসাঈও এটি বর্ণনা করেছেন। সুনান আবু দাউদে (৫১১২) ইবন আব্বাস (রাঃ) বলেন, এক লোক নবী ﷺ-এর কাছে এসে বলল: হে আল্লাহর রাসূল, আমাদের কেউ কেউ মনের ভেতর এমন কিছু টের পায়, সে কথাটার দিকে ইঙ্গিত করল, যা মুখে আনার চেয়ে পুড়ে কয়লা হয়ে যাওয়াও তার কাছে প্রিয়। তিনি বললেন: আল্লাহু আকবার, আল্লাহু আকবার, আল্লাহু আকবার। সব প্রশংসা আল্লাহর, যিনি তার চক্রান্তকে ফিরিয়ে দিয়েছেন নিছক কুমন্ত্রণায়।"
          },
          {
            "en": "Abu Dawud gives no grading for it on the page consulted. Al-Qurtubi, closing his discussion of 114:6, cites a narration of Abu Hurayra (RA) that Muslim records, found in Sahih Muslim (127): Allah has overlooked for my community what their selves tell them, so long as they do not speak of it or act upon it. Neither report is about this verse in particular; both concern what passes through the heart. A whisper heard is not a sin committed.",
            "bn": "যে পৃষ্ঠা দেখা হয়েছে, সেখানে আবু দাউদ এর কোনো মান উল্লেখ করেননি। কুরতুবী ১১৪:৬ আয়াতের আলোচনা শেষ করেন আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা দিয়ে, যা মুসলিম এনেছেন। সহীহ মুসলিমে (১২৭) আছে: আমার উম্মতের মনে যা আসে, আল্লাহ তা ক্ষমা করে দিয়েছেন, যতক্ষণ না তারা তা মুখে বলে বা সে অনুযায়ী কাজ করে। কোনো বর্ণনাই বিশেষভাবে এই আয়াত নিয়ে নয়। দুটোই অন্তরের ভেতর দিয়ে যা বয়ে যায়, তা নিয়ে। কুমন্ত্রণা শুনে ফেলা মানেই গুনাহ করে ফেলা নয়।"
          },
          {
            "en": "So the verse leaves the reader with an enemy cut down to size. He is real, patient and close. Yet his power is that of a voice that cannot be heard, and it gives way before a name that can be spoken. The Qur'an's final surah does not ask the believer to defeat him alone. It teaches words to say, and to Whom. The remembrance that sends the whisperer back is the very refuge the surah began with.",
            "bn": "আয়াতটি তাই পাঠকের সামনে শত্রুকে তার আসল মাপে দাঁড় করায়। সে বাস্তব, সে ধৈর্যশীল, আর সে কাছেই থাকে। তবু তার শক্তি এমন এক কণ্ঠের শক্তি, যা শোনা যায় না। আর সে শক্তি হার মানে এমন এক নামের সামনে, যা মুখে উচ্চারণ করা যায়। কুরআনের শেষ সূরা মুমিনকে একা লড়ে তাকে হারাতে বলে না। সে শেখায় কী বলতে হবে, আর কাকে বলতে হবে। যে জিকির কুমন্ত্রণাদাতাকে পিছু হটায়, সেটাই সেই আশ্রয় চাওয়া, যা দিয়ে সূরাটি শুরু হয়েছিল।"
          }
        ]
      }
    ]
  },
  "114:6": {
    "sections": [
      {
        "h": {
          "en": "The Mushaf's Closing Phrase",
          "bn": "মুসহাফের শেষ বাক্যাংশ"
        },
        "p": [
          {
            "en": "Min al-jinnati wan-nas: of the jinn and of people. In the Arabic these are three words, and in the order of the mushaf they are the last words of the Qur'an. The sentence they close began in 114:4 with the evil of the whisperer who withdraws, and ran on in 114:5 to him who whispers in the breasts of people. Now it names where that whispering comes from. The Muyassar glosses the whole verse in four Arabic words: from the devils of the jinn and of humans.",
            "bn": "মিনাল জিন্নাতি ওয়ান-নাস: জিনদের মধ্য থেকে এবং মানুষের মধ্য থেকে। আরবিতে মাত্র তিনটি শব্দ। মুসহাফের ক্রমে এগুলোই কুরআনের শেষ শব্দ। যে বাক্য এখানে শেষ হলো, তার শুরু ১১৪:৪ আয়াতে, সরে পড়া কুমন্ত্রণাদাতার অনিষ্ট দিয়ে। ১১৪:৫ আয়াতে তা গড়িয়ে গেছে তার কথায়, যে মানুষের বুকে কুমন্ত্রণা দেয়। এবার বাক্যটি জানায়, সেই কুমন্ত্রণা আসে কোথা থেকে। মুয়াসসার পুরো আয়াতের ব্যাখ্যা দেয় চারটি আরবি শব্দে: জিন-শয়তান ও মানুষ-শয়তানদের মধ্য থেকে।"
          },
          {
            "en": "As-Sa'di puts it as a rule: the whisperer comes from humans just as he comes from jinn, and that, he writes, is why Allah said of the jinn and of people. Al-Qurtubi opens his comment the same way: Allah has told us that the whisperer may be from among people. Which phrase the verse explains is a real disagreement, and the article on 114:4 sets out its main lines: two kinds of whisperer for some, two kinds of breast whispered into for at-Tabari. This article takes up what that one leaves aside.",
            "bn": "সা'দী কথাটা বলেন নিয়মের মতো করে: কুমন্ত্রণাদাতা যেমন জিনদের মধ্য থেকে আসে, তেমনি মানুষের মধ্য থেকেও আসে। তাঁর মতে এ কারণেই আল্লাহ বলেছেন, জিনদের মধ্য থেকে এবং মানুষের মধ্য থেকে। কুরতুবীও আলোচনা শুরু করেন একই কথায়: আল্লাহ জানিয়ে দিয়েছেন, কুমন্ত্রণাদাতা মানুষের মধ্য থেকেও হতে পারে। আয়াতটি ঠিক কোন কথার ব্যাখ্যা, তা নিয়ে সত্যিকারের মতভেদ আছে। ১১৪:৪ আয়াতের প্রবন্ধে তার মূল রেখাগুলো আছে। কারও মতে এখানে কুমন্ত্রণাদাতার দুই প্রকার, আর তাবারীর মতে যাদের বুকে কুমন্ত্রণা দেওয়া হয় তাদের দুই প্রকার। সে প্রবন্ধ যা বাকি রেখেছে, এ প্রবন্ধ সেখান থেকে শুরু করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Joint in the Sentence",
          "bn": "বাক্যের জোড়া কোথায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with the word itself. Al-jinna, he says, is the plural of jinni, just as ins has insi, and the final ha' marks the feminine of a group. The jinna, then, are the jinn taken as a company. The second word, an-nas, is the plain word for people that has closed four of the five verses before this one, from the Lord of people in 114:1 to the breasts of people in 114:5. Only 114:4 ends on another word, al-khannas. An-nas closes this last verse too, which makes five of the six.",
            "bn": "কুরতুবী শুরু করেন শব্দটি দিয়েই। তিনি বলেন, আল-জিন্নাহ শব্দটি জিন্নীর বহুবচন, যেমন বলা হয় ইনস ও ইনসী। শেষের হা অক্ষরটি দলবোধক স্ত্রীলিঙ্গের চিহ্ন। জিন্নাহ মানে তাই দল হিসেবে জিনেরা। দ্বিতীয় শব্দ আন-নাস, মানুষ বোঝানোর সাধারণ শব্দ। আগের পাঁচ আয়াতের চারটিই এই শব্দে শেষ হয়েছে, ১১৪:১ আয়াতের মানুষের রব থেকে ১১৪:৫ আয়াতের মানুষের বুক পর্যন্ত। কেবল ১১৪:৪ শেষ হয়েছে অন্য শব্দে, আল-খান্নাস। শেষ আয়াতটিও শেষ হয় আন-নাস দিয়ে, তাই ছয় আয়াতের পাঁচটিরই শেষে এই শব্দ।"
          },
          {
            "en": "He then records a reading that moves the joint of the sentence. On it, al-waswas is the devil, min al-jinna makes clear that he is of the jinn, and an-nas is joined not to al-jinna but back to al-waswas. The meaning becomes: say, I seek refuge in the Lord of people from the evil of the whisperer, who is of the jinn, and from the evil of people. On this reading, al-Qurtubi says, the command is to seek refuge from the evil of humans and of jinn.",
            "bn": "এরপর তিনি এমন এক পাঠ উল্লেখ করেন, যাতে বাক্যের জোড়া সরে যায় অন্য জায়গায়। এ পাঠে আল-ওয়াসওয়াস মানে শয়তান। মিনাল জিন্নাহ স্পষ্ট করে দেয়, সে জিনদের একজন। আর আন-নাস শব্দটি জিন্নাহর সঙ্গে যুক্ত নয়, যুক্ত পেছনের আল-ওয়াসওয়াসের সঙ্গে। অর্থ দাঁড়ায়: বলুন, আমি মানুষের রবের আশ্রয় চাই সেই কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে জিনদের একজন, আর মানুষের অনিষ্ট থেকে। কুরতুবী বলেন, এ পাঠ অনুযায়ী আদেশটি হলো মানুষ ও জিন দুয়েরই অনিষ্ট থেকে আশ্রয় চাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an keeps the more familiar parsing. The phrase, it says, explains the waswas of 114:4, meaning that devils from among mankind and the jinn whisper into the breasts of mankind. Ibn Kathir notes the same reading with 6:112, as the article on 114:4 records. Whichever of these two parsings a reader follows, people stand on the whisperer's side and not only among those whispered to. The surah's final noun is a reminder that harm to the heart can come with a human face.",
            "bn": "মাআরিফুল কুরআন বেশি পরিচিত পাঠটিই রাখে। তার মতে বাক্যাংশটি ১১৪:৪ আয়াতের ওয়াসওয়াস শব্দের ব্যাখ্যা। অর্থাৎ মানুষ ও জিনদের মধ্যকার শয়তানেরা মানুষের বুকে কুমন্ত্রণা দেয়। ইবন কাসীরও ৬:১১২ আয়াত দিয়ে এ পাঠ উল্লেখ করেন, ১১৪:৪ আয়াতের প্রবন্ধে যা আছে। এ দুই পাঠের যেটাই ধরা হোক, মানুষ কেবল কুমন্ত্রণার শিকারদের দলে নেই, কুমন্ত্রণাদাতার দলেও আছে। সূরার শেষ বিশেষ্যটি মনে করিয়ে দেয়, অন্তরের ক্ষতি মানুষের চেহারা নিয়েও আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whispered To, or Whispering",
          "bn": "শিকার, নাকি কুমন্ত্রণাদাতা"
        },
        "p": [
          {
            "en": "Al-Baghawi opens this verse with a picture from al-Kalbi. The devil, al-Kalbi says, enters into the jinni as he enters into the human, and whispers to the jinni as he whispers to the human. On this reading, of the jinn and of people names those who receive the whisper, and the jinn are no safer from it than humans. Al-Qurtubi, as the article on 114:4 notes, records a similar view without naming who held it, so that people in 114:5 takes in both.",
            "bn": "বাগাভী এ আয়াতের আলোচনা শুরু করেন কালবীর দেওয়া এক ছবি দিয়ে। কালবী বলেন, শয়তান যেমন মানুষের ভেতরে ঢোকে, তেমনি জিনের ভেতরেও ঢোকে। মানুষকে যেমন কুমন্ত্রণা দেয়, জিনকেও তেমনি দেয়। এ পাঠে 'জিনদের মধ্য থেকে এবং মানুষের মধ্য থেকে' বলতে বোঝায় তাদের, যারা কুমন্ত্রণা পায়। কুমন্ত্রণা থেকে জিনেরাও মানুষের চেয়ে বেশি নিরাপদ নয়। ১১৪:৪ আয়াতের প্রবন্ধে যেমন আছে, কুরতুবীও কাছাকাছি একটি মত আনেন, তবে মতটি কার তা বলেন না। সে মতে ১১৪:৫ আয়াতের 'মানুষ' শব্দে দুই দলই পড়ে।"
          },
          {
            "en": "Al-Baghawi then gives a reading from some he does not name, and it faces the other way. It establishes, they say, that whispering comes to a person from another person, just as it comes from the devil, and so it makes the whispering the work of jinn and people together, as in 6:112. It is as if, al-Baghawi concludes, the believer were commanded to seek refuge from the evil of jinn and humans alike. Al-Kalbi's reading looks at the one whispered to; this one looks at the whisperer. Al-Baghawi records both without choosing.",
            "bn": "এরপর বাগাভী কয়েকজনের একটি পাঠ আনেন, যাদের নাম তিনি বলেন না। এ পাঠ উল্টো দিকে তাকায়। তাদের মতে আয়াতটি প্রমাণ করে, শয়তানের কাছ থেকে যেমন কুমন্ত্রণা আসে, তেমনি মানুষের কাছে মানুষের কাছ থেকেও আসে। তাই কুমন্ত্রণা এখানে জিন ও মানুষ দুয়েরই কাজ, যেমন ৬:১১২ আয়াতে আছে। বাগাভীর উপসংহার: যেন মুমিনকে আদেশ করা হয়েছে জিন ও মানুষ দুয়েরই অনিষ্ট থেকে আশ্রয় চাইতে। কালবীর পাঠ দেখে কুমন্ত্রণার শিকারকে, আর এ পাঠ দেখে কুমন্ত্রণাদাতাকে। বাগাভী দুটিই লেখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Person Whispers",
          "bn": "মানুষ কুমন্ত্রণা দেয় কীভাবে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the obvious question. A devil of the jinn can cast a prompting into the heart without a sound. A human being has to come forward and use his voice, and speech aloud is not a whisper. Its answer: human beings too often cast doubts into people's minds indirectly, without uttering them explicitly. Al-Hasan's contrast, given in the article on 114:4, has the human devil come openly. Ma'arif adds that he can also come quietly, with a question here and a hint there, until the listener finishes the thought alone.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটাই তোলে। জিন-শয়তান কোনো আওয়াজ ছাড়াই অন্তরে কুমন্ত্রণা ফেলে দিতে পারে। কিন্তু মানুষকে সামনে আসতে হয়, মুখ খুলে কথা বলতে হয়। আর জোরে বলা কথা তো ফিসফিসানি নয়। জবাবে মাআরিফ বলে: মানুষও প্রায়ই সোজাসুজি না বলে ঘুরিয়ে অন্যের মনে সন্দেহ ঢুকিয়ে দেয়। ১১৪:৪ আয়াতের প্রবন্ধে হাসানের কথা আছে, মানুষ-শয়তান আসে প্রকাশ্যে। মাআরিফের জবাব যোগ করে, সে চুপিচুপিও আসতে পারে। এখানে একটা প্রশ্ন, ওখানে একটা ইশারা, তারপর বাকি ভাবনাটা শ্রোতা নিজেই শেষ করে।"
          },
          {
            "en": "Ibn Kathir brings a report on the devils of mankind from Imam Ahmad, and notes that an-Nasa'i records it as well. It is found in Sunan an-Nasa'i (5507): Abu Dharr (RA) relates that, in the mosque, the Prophet ﷺ told him to seek refuge with Allah from the devils of the jinn and of mankind. An-Nasa'i gives no grading for it. The report is only mentioned here; its wording is not quoted, and nothing in this article is built on it.",
            "bn": "মানুষের মধ্যকার শয়তান নিয়ে ইবন কাসীর ইমাম আহমাদ থেকে একটি বর্ণনা আনেন, আর জানান যে নাসাঈও এটি এনেছেন। বর্ণনাটি আছে সুনান নাসাঈতে (৫৫০৭)। এর বিষয়: আবু যার (রাঃ) জানান, মসজিদে নবী ﷺ তাঁকে জিন ও মানুষের মধ্যকার শয়তানদের থেকে আল্লাহর আশ্রয় চাইতে বলেছিলেন। নাসাঈ এর কোনো মান উল্লেখ করেননি। এখানে বর্ণনাটির শুধু উল্লেখ রইল। এর ভাষ্য উদ্ধৃত করা হয়নি, আর এ প্রবন্ধের কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "In Ahmad's version, as Ibn Kathir gives it, the conversation runs on into questions about prayer, fasting, charity and the prophets, left aside here; Ibn Kathir adds that Ibn Hibban has a much longer version by another route. Al-Qurtubi relates the core differently, as Abu Dharr's own words: Abu Dharr asked a man whether he had sought refuge from the devils of mankind, and when the man asked whether mankind has devils, he said yes and recited 6:112. Neither form is about this verse in particular.",
            "bn": "ইবন কাসীর আহমাদের যে বর্ণনা দেন, তাতে আলাপটা এগিয়ে যায় নামাজ, রোজা, সদকা আর নবীদের নিয়ে প্রশ্নে। সেগুলো এখানে রাখা হলো না। ইবন কাসীর আরও জানান, ইবন হিব্বান অন্য সূত্রে এর অনেক দীর্ঘ একটি রূপ এনেছেন। কুরতুবী মূল অংশটি আনেন অন্যভাবে, আবু যার (রাঃ)-এর নিজের কথা হিসেবে। আবু যার এক লোককে জিজ্ঞেস করেন, মানুষের মধ্যকার শয়তানদের থেকে সে আল্লাহর আশ্রয় চেয়েছে কি না। লোকটি জানতে চায়, মানুষেরও কি শয়তান আছে? তিনি বলেন, হ্যাঁ, আর ৬:১১২ আয়াত পড়ে শোনান। দুটির কোনো রূপই বিশেষভাবে এই আয়াত নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whisperer Within",
          "bn": "ভেতরের কুমন্ত্রণাদাতা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an then cites a further answer, from Shaikh 'Izz ad-Din ibn 'Abd as-Salam in his monograph al-Fawa'id fi Mushkilat al-Qur'an: the whisperer from mankind refers to the whispering of a person's own nafs, the base self of the man himself. Just as Shaytan casts evil thoughts into a person's mind, Ma'arif explains, so the base self urges him to do evil. On this reading the human whisperer needs no second human at all. The nearest voice that hints and excuses may be our own.",
            "bn": "মাআরিফুল কুরআন এরপর আরেকটি জবাব আনে শায়খ ইযযুদ্দীন ইবন আবদুস সালামের কাছ থেকে, তাঁর পুস্তিকা আল-ফাওয়াইদ ফী মুশকিলাতিল কুরআন থেকে। তাঁর মতে মানুষের মধ্যকার কুমন্ত্রণাদাতা মানে মানুষের নিজের নফসের কুমন্ত্রণা, তার ভেতরের নিচু প্রবৃত্তি। মাআরিফ বুঝিয়ে বলে, শয়তান যেমন মানুষের মনে মন্দ ভাবনা ফেলে দেয়, তেমনি তার নিজের নফসও তাকে মন্দ কাজের দিকে ঠেলে দেয়। এ পাঠে মানুষ-কুমন্ত্রণাদাতার জন্য দ্বিতীয় কোনো মানুষের দরকারই নেই। যে কণ্ঠ সবচেয়ে কাছ থেকে ইশারা দেয় আর অজুহাত সাজায়, তা হয়তো নিজেরই।"
          },
          {
            "en": "Ma'arif supports this with a supplication it attributes to the Prophet ﷺ, on seeking refuge from the self, but it names no collection or source for it. It is therefore only mentioned here, and nothing is built on it. Al-Qurtubi, among the readings he records, also lists those who take this whisper to be the talk of the self, hadith an-nafs. Two commentaries, by different roads, arrive at the same place: the self is ground on which the whisper finds work.",
            "bn": "এ কথার সমর্থনে মাআরিফ নফস থেকে আশ্রয় চাওয়ার একটি দোয়া আনে এবং তা নবী ﷺ-এর বলে উল্লেখ করে। কিন্তু কোন গ্রন্থে বা কোন সূত্রে তা আছে, বলে না। তাই এখানে দোয়াটির শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না। কুরতুবী যে মতগুলো লেখেন, তার মধ্যেও এমন একদল আছে, যারা এ কুমন্ত্রণাকে মনের ভেতরের কথা, হাদীসুন নাফস বলে ধরে। দুটি তাফসীর দুই পথ ধরে একই জায়গায় পৌঁছায়: নফস এমন এক জমি, যেখানে কুমন্ত্রণা কাজ করার সুযোগ পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Thoughts That Come Unbidden",
          "bn": "না ডাকতেই আসা ভাবনা"
        },
        "p": [
          {
            "en": "Does every dark thought, then, count against the one who has it? Ma'arif al-Qur'an answers with a distinction. Evil thoughts are of two kinds. Voluntary ones proceed from a person's will and free choice; involuntary ones come to mind without his will or choice, and pass away. The warning here, it says, concerns the first kind. The second is neither harmful nor sinful, so long as the person does not act upon it or speak about it.",
            "bn": "তাহলে মনে আসা প্রতিটি অন্ধকার ভাবনাই কি মানুষের বিপক্ষে গোনা হবে? মাআরিফুল কুরআন জবাব দেয় একটি পার্থক্য দেখিয়ে। মন্দ ভাবনা দুই রকম। একটি আসে মানুষের নিজের ইচ্ছা ও স্বাধীন বাছাই থেকে। অন্যটি তার ইচ্ছা বা বাছাই ছাড়াই মনে আসে, তারপর চলে যায়। মাআরিফ বলে, এখানকার সতর্কবাণী প্রথমটির জন্য। দ্বিতীয়টি ক্ষতিকরও নয়, গুনাহও নয়, যতক্ষণ না মানুষ সে অনুযায়ী কাজ করে বা তা মুখে বলে।"
          },
          {
            "en": "Two narrations quoted in the article on 114:4 speak to the same worry, so they are only summarised here; their wording is in that article. In Sahih Muslim (127), Abu Hurayra (RA) reports that Allah has pardoned this community what passes through its mind, so long as it is not spoken or acted on; al-Qurtubi brings it at the close of this verse. In Sunan Abu Dawud (5112), a man ashamed of his thoughts is answered with takbir and praise that the devil's plot has been reduced to whispering. Neither is about this verse in particular.",
            "bn": "১১৪:৪ আয়াতের প্রবন্ধে উদ্ধৃত দুটি বর্ণনা এই একই দুশ্চিন্তার জবাব দেয়। তাই এখানে শুধু সারকথা রইল, পুরো ভাষ্য সেই প্রবন্ধে। সহীহ মুসলিমে (১২৭) আবু হুরায়রা (রাঃ) জানান, এ উম্মতের মনে যা আসে আল্লাহ তা মাফ করে দিয়েছেন, যতক্ষণ না তা মুখে বলা হয় বা সে অনুযায়ী কাজ করা হয়। কুরতুবী এ আয়াতের আলোচনার শেষে বর্ণনাটি আনেন। সুনান আবু দাউদে (৫১১২) এক লোক নিজের ভাবনা নিয়ে লজ্জিত হয়ে আসে। জবাবে নবী ﷺ তাকবীর দেন এবং আল্লাহর প্রশংসা করেন যে শয়তানের চক্রান্ত নেমে এসেছে নিছক কুমন্ত্রণায়। কোনোটিই বিশেষভাবে এই আয়াত নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Enemies, Two Answers",
          "bn": "দুই শত্রু, দুই জবাব"
        },
        "p": [
          {
            "en": "If whispering comes from jinn and from people, are the two met in the same way? Ma'arif al-Qur'an, drawing on the preface of Ibn Kathir's commentary, says the Qur'an directs us to deal with these two kinds of enemy differently, and cites three places where a pair of verses does so. In 7:199 the instruction is to take to forbearance, bid what is right and turn away from the ignorant. In 7:200, if a prompting from Shaytan strikes you, seek refuge with Allah, for He is All-Hearing, All-Knowing.",
            "bn": "কুমন্ত্রণা যদি জিনের কাছ থেকেও আসে, মানুষের কাছ থেকেও, তবে কি দুটোর মোকাবিলা একইভাবে? মাআরিফুল কুরআন ইবন কাসীরের তাফসীরের ভূমিকা থেকে বলে, কুরআন এ দুই শত্রুর সঙ্গে দুই রকম আচরণ শিখিয়েছে। এর প্রমাণে সে তিনটি জায়গা দেখায়, যেখানে পাশাপাশি দুই আয়াত এ কাজ করে। ৭:১৯৯ আয়াতের নির্দেশ: ক্ষমার পথ ধরুন, ভালো কাজের আদেশ দিন, অজ্ঞদের এড়িয়ে চলুন। আর ৭:২০০ আয়াতে: শয়তানের কোনো প্ররোচনা আপনাকে খোঁচা দিলে আল্লাহর আশ্রয় চান, তিনি সব শোনেন, সব জানেন।"
          },
          {
            "en": "The second place is 23:96 to 23:98: repel evil with that which is best, and then the plea, my Lord, I seek Your refuge from the promptings of the devils, and I seek Your refuge lest they come near me. The third is 41:34 to 41:36: repel evil with what is best, and he with whom you had enmity becomes as though a close friend; and should a prompting from Shaytan reach you, seek refuge with Allah. In each pair, Ma'arif says, the human enemy is met with kindness, patience and pardon, the devil only with refuge.",
            "bn": "দ্বিতীয় জায়গা ২৩:৯৬ থেকে ২৩:৯৮ আয়াত। সেখানে আছে: মন্দকে প্রতিহত করুন সবচেয়ে উত্তম পন্থায়। তারপর মিনতি: হে আমার রব, শয়তানদের প্ররোচনা থেকে আমি আপনার আশ্রয় চাই, আর তারা আমার কাছে আসবে, তা থেকেও আপনার আশ্রয় চাই। তৃতীয় জায়গা ৪১:৩৪ থেকে ৪১:৩৬ আয়াত। মন্দকে উত্তম পন্থায় প্রতিহত করুন, তাহলে যার সঙ্গে শত্রুতা ছিল, সে হয়ে যাবে যেন অন্তরঙ্গ বন্ধু। আর শয়তানের কোনো প্ররোচনা এলে আল্লাহর আশ্রয় চান। মাআরিফ বলে, প্রতিটি জোড়ায় মানুষ-শত্রুর জবাব দয়া, ধৈর্য আর ক্ষমা দিয়ে, আর শয়তানের জবাব কেবল আশ্রয় চেয়ে।"
          },
          {
            "en": "Ma'arif gives a reason worth keeping: human nature was created uncorrupted, so kindness and pardon can win a person over, while the devil is evil in his very nature and kindness does not reach him. This needs saying plainly. The verse names a source of whispering; it names no one. It licenses nothing against any living person or community, and calling an opponent a devil of mankind is not what it teaches, as the article on 114:4 also says. The pairs Ma'arif cites point the other way: to the human who wrongs you, answer evil with what is better.",
            "bn": "মাআরিফ এর একটি কারণও দেয়, যা মনে রাখার মতো। মানুষকে সৃষ্টি করা হয়েছে নির্মল স্বভাবে, তাই দয়া আর ক্ষমা তার মন জয় করতে পারে। আর শয়তান স্বভাবগতভাবেই মন্দ, দয়া তার কাছে পৌঁছায় না। কথাটা সোজাসুজি বলা দরকার। আয়াতটি কুমন্ত্রণার একটি উৎসের কথা বলে, কারও নাম বলে না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। প্রতিপক্ষকে মানুষ-শয়তান বলে দাগানো এ আয়াতের শিক্ষা নয়, ১১৪:৪ আয়াতের প্রবন্ধও সে কথাই বলে। মাআরিফ যে জোড়াগুলো দেখান, সেগুলো উল্টো দিকে ইশারা করে: যে মানুষ আপনার সঙ্গে অন্যায় করে, মন্দের জবাব দিন উত্তম দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Book Comes to Rest",
          "bn": "যেখানে কিতাব এসে থামে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an also sets this surah beside its companion. Here three attributes of Allah are invoked, Lord, King and God, against a single evil, the whispering. In al-Falaq one attribute, Lord of the daybreak, is invoked against many evils named across three verses. This shows, Ma'arif says, that the mischief of Shaytan is the worst kind of evil: worldly hardships touch the body and its affairs, but his reach extends to a person's Hereafter, and he cannot be resisted except with the protection Allah grants.",
            "bn": "মাআরিফুল কুরআন এ সূরাকে তার সঙ্গী সূরার পাশে রেখেও দেখে। এখানে আল্লাহর তিনটি গুণের দোহাই দেওয়া হয়েছে, রব, মালিক ও ইলাহ, আর অনিষ্ট মাত্র একটি: কুমন্ত্রণা। সূরা ফালাকে গুণ একটি, ভোরের রব, আর অনিষ্ট অনেক, তিন আয়াত জুড়ে তাদের উল্লেখ। মাআরিফ বলে, এ থেকে বোঝা যায় শয়তানের অনিষ্টই সবচেয়ে ভয়ংকর। দুনিয়ার বিপদ শরীর আর পার্থিব কাজকর্মে আঘাত করে, কিন্তু শয়তানের হাত পৌঁছে যায় মানুষের আখিরাত পর্যন্ত। আল্লাহর দেওয়া সুরক্ষা ছাড়া তাকে ঠেকানো যায় না।"
          },
          {
            "en": "Then it steps back to the whole Book. The Qur'an opens with al-Fatiha, which names Allah's lordship and mercy, makes worship and the asking of help His alone, and teaches a person to ask to be guided on the right path. In pursuing that, Ma'arif writes, a person is obstructed by Shaytan, who lays traps through people's weak points and desires; seeking refuge in Allah is the only effective protection, which is why the Qur'an most fittingly ends on it. The Book that begins by asking for the path ends by asking for shelter on it.",
            "bn": "এরপর মাআরিফ পুরো কিতাবের দিকে তাকায়। কুরআন শুরু হয় সূরা ফাতিহা দিয়ে। সেখানে আল্লাহর রুবুবিয়্যাত ও রহমতের কথা আছে, ইবাদত আর সাহায্য চাওয়া কেবল তাঁরই জন্য, আর মানুষকে শেখানো হয় সঠিক পথের হিদায়াত চাইতে। মাআরিফ লেখে, এ পথে চলতে গেলে শয়তান বাধা হয়ে দাঁড়ায়। মানুষের দুর্বল জায়গা আর কামনা-বাসনা কাজে লাগিয়ে সে ফাঁদ পাতে। এর বিরুদ্ধে আল্লাহর আশ্রয়ই একমাত্র কার্যকর সুরক্ষা, তাই কুরআন খুব যথাযথভাবেই এখানে এসে শেষ হয়। যে কিতাব শুরু হয় পথ চেয়ে, তা শেষ হয় সে পথে আশ্রয় চেয়ে।"
          },
          {
            "en": "As-Sa'di closes his commentary on the whole Qur'an at this verse, and he closes it with a prayer. He asks Allah to complete His favour and to pardon sins that stood between us and many of His blessings, and faults and desires that took our hearts away from reflecting on His verses. He hopes not to be denied the good that is with Allah because of the evil that is with us, since none despairs of Allah's mercy but the people who disbelieve. A last verse about the whisper, answered with a humble request.",
            "bn": "সা'দী পুরো কুরআনের তাফসীর এ আয়াতে এসে শেষ করেন, আর শেষ করেন একটি দোয়া দিয়ে। তিনি আল্লাহর কাছে চান, তিনি যেন তাঁর নিয়ামত পূর্ণ করেন। যে গুনাহগুলো আমাদের আর তাঁর অনেক বরকতের মাঝে আড়াল হয়ে দাঁড়িয়েছে, সেগুলো যেন মাফ করেন। যে ভুল আর কামনা আমাদের অন্তরকে তাঁর আয়াত নিয়ে তাদাব্বুর থেকে সরিয়ে নিয়েছে, তাও যেন মাফ করেন। তিনি আশা করেন, আমাদের কাছে যে মন্দ আছে, তার কারণে আল্লাহ যেন তাঁর কাছের কল্যাণ থেকে বঞ্চিত না করেন। কারণ আল্লাহর রহমত থেকে কাফির সম্প্রদায় ছাড়া কেউ নিরাশ হয় না। কুমন্ত্রণা নিয়ে শেষ আয়াত, আর তার জবাবে বিনীত এক মিনতি।"
          }
        ]
      }
    ]
  }
});
