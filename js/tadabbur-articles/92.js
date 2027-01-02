/**
 * Tadabbur long-form articles — surah 92.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "92:3": {
    "sections": [
      {
        "h": {
          "en": "Night, Day, Then the Pair",
          "bn": "রাত, দিন, তারপর জোড়া"
        },
        "p": [
          {
            "en": "Wa ma khalaqa al-dhakara wal-untha: and by what created the male and the female. This is the third oath of Surat al-Layl. The first two swore by the night when it covers and the day when it shines; this one turns from the sky to living things, and from what happens to them to how they were made. Al-Muyassar gathers all three in one line: Allah swears by the night when its darkness covers the earth, by the day when its light uncovers it, and by the creation of the pair, male and female.",
            "bn": "ওয়া মা খালাকায যাকারা ওয়াল উনসা: শপথ তাঁর, যিনি পুরুষ ও নারী সৃষ্টি করেছেন। সূরা আল-লাইলের এটি তৃতীয় শপথ। প্রথম দুটি শপথ ছিল রাতের, যখন সে ঢেকে দেয়, আর দিনের, যখন সে আলোয় ফুটে ওঠে। এবার চোখ আকাশ থেকে নেমে আসে প্রাণীর দিকে। তাদের উপর কী ঘটে, সে কথা নয়, তারা কীভাবে তৈরি হলো, সে কথা। মুয়াসসার তিনটিকে একটি বাক্যে বেঁধে দেয়: আল্লাহ শপথ করছেন রাতের, যখন তার অন্ধকার পৃথিবীকে ঢেকে ফেলে; দিনের, যখন তার আলো সেই অন্ধকার সরিয়ে দেয়; আর জোড়া সৃষ্টির, পুরুষ ও নারীর।"
          },
          {
            "en": "The oath is not left hanging. Its answer comes in the next verse, that your strivings are diverse, and the reflection on 92:4 follows Ibn Kathir as he reads the whole set as opposites sworn by to announce opposite efforts; that is not repeated here. This article stays with the four Arabic words of 92:3: what the small word ma means, who the male and the female are, a reading reported from two Companions, and what the verse does and does not ask of its reciter.",
            "bn": "শপথটি ঝুলে থাকে না। তার জবাব আসে পরের আয়াতে: তোমাদের চেষ্টা নানামুখী। ইবন কাসীর কীভাবে পুরো শপথগুচ্ছকে বিপরীত জিনিসের শপথ হিসেবে পড়েন, যা বিপরীত চেষ্টার ঘোষণা দেয়, ৯২:৪ আয়াতের আলোচনায় তা এসেছে। এখানে আর তা বলা হবে না। এ লেখা থাকবে ৯২:৩ আয়াতের চারটি আরবি শব্দের সঙ্গে। ছোট্ট শব্দ 'মা' দিয়ে কী বোঝায়, পুরুষ ও নারী বলতে কারা, দুজন সাহাবি থেকে বর্ণিত এক পাঠ, আর যে আয়াতটি তিলাওয়াত করে তার কাছে আয়াত কী চায় আর কী চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Created, or Creating",
          "bn": "স্রষ্টার শপথ, নাকি সৃষ্টির"
        },
        "p": [
          {
            "en": "Much turns on the small word ma, which usually means what rather than who. At-Tabari says the verse carries the same two faces he described at 91:5 and 91:6, by the sky and ma built it, by the earth and ma spread it. In the first, ma stands for man, who, and the oath is by the Creator of the male and the female, He Himself. In the second, ma joins the verb after it to make a verbal noun, and the oath is by His creating of the male and the female.",
            "bn": "অনেকটাই নির্ভর করে ছোট্ট শব্দ 'মা'-এর উপর। সাধারণত এর মানে 'যা', 'যিনি' নয়। তাবারী বলেন, ৯১:৫ ও ৯১:৬ আয়াতে তিনি যে দুই সম্ভাবনার কথা বলেছিলেন, এখানেও সেই দুটি: আকাশের শপথ আর 'মা' যা তাকে গড়েছে, পৃথিবীর শপথ আর 'মা' যা তাকে বিছিয়েছে। প্রথম অর্থে 'মা' দাঁড়ায় 'মান' বা 'যিনি'-র জায়গায়। তখন শপথ পুরুষ ও নারীর স্রষ্টার, অর্থাৎ আল্লাহর নিজের। দ্বিতীয় অর্থে 'মা' পরের ক্রিয়ার সঙ্গে মিলে 'সৃষ্টি করা' বোঝায়। তখন শপথ তাঁর পুরুষ ও নারী সৃষ্টি করার।"
          },
          {
            "en": "Each face has support in the sources. At-Tabari reports that al-Hasan read the verse and glossed it as and He who created the male and the female; al-Qurtubi gives the same from al-Hasan and adds that Allah has then sworn by Himself. Al-Baghawi opens with the same sense: and by the one who created. For ma standing in for who, at-Tabari relays from Abu 'Amr that the people of Makkah would say to the thunder, subhana ma sabbahta lahu: glory be to the One whom you glorify.",
            "bn": "দুই অর্থেরই সমর্থন উৎসগুলোতে আছে। তাবারী জানান, হাসান বসরী আয়াতটি পড়ে ব্যাখ্যা করতেন: আর যিনি পুরুষ ও নারী সৃষ্টি করেছেন। কুরতুবীও হাসান বসরী থেকে একই কথা আনেন, আর যোগ করেন যে তাহলে আল্লাহ নিজের নামেই শপথ করেছেন। বাগাভীও শুরু করেন এ অর্থ দিয়ে: আর যিনি সৃষ্টি করেছেন। 'মা' যে 'যিনি' অর্থে আসে, তার নজির হিসেবে তাবারী আবু আমর থেকে আনেন মক্কাবাসীর একটি কথা। বজ্রের গর্জন শুনে তারা বলত: সুবহানা মা সাব্বাহতা লাহু, পবিত্র তিনি, তুমি যাঁর তাসবীহ পাঠ করো।"
          },
          {
            "en": "Al-Qurtubi gives the same Makkan saying without naming who reported it, and credits the who reading to Abu 'Ubayda and others. Abu 'Ubayda, he says, also took ma as man in by the sky and what built it and by a soul and what proportioned it, at 91:5 and 91:7. The verbal-noun reading appears in both al-Qurtubi and al-Baghawi under it was said, with no name attached. The same question runs through the oaths of Surat ash-Shams, and the reflection on 91:7 takes it up there.",
            "bn": "কুরতুবীও মক্কাবাসীর কথাটি আনেন, তবে কে বর্ণনা করেছেন তা বলেন না। 'যিনি' অর্থটি তিনি আবু উবাইদা ও আরও কয়েকজনের মত বলে উল্লেখ করেন। তাঁর বর্ণনায় আবু উবাইদা ৯১:৫ ও ৯১:৭ আয়াতেও 'মা'-কে 'মান' অর্থে নিয়েছেন: আকাশ আর যিনি তা গড়েছেন, প্রাণ আর যিনি তাকে সুঠাম করেছেন। 'সৃষ্টি করা' অর্থটি কুরতুবী আর বাগাভী দুজনেই আনেন 'বলা হয়েছে' বলে, কারও নাম ছাড়া। সূরা আশ-শামসের শপথগুলোতেও একই প্রশ্ন ঘুরে ফিরে এসেছে। ৯১:৭ আয়াতের আলোচনায় তা বিস্তারিত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Third Reading, and Two Lessons",
          "bn": "তৃতীয় এক পাঠ, আর দুই শিক্ষা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third reading, again under it was said. Here a min is understood after ma, so the sense becomes and by those of the male and the female whom He created. On this reading the oath is by the people of His obedience among His creation, His prophets and His friends, and He swears by them to honour them and raise their standing. Al-Qurtubi sets it down beside the other two without choosing among them, and this article will not choose either.",
            "bn": "কুরতুবী তৃতীয় একটি পাঠও উল্লেখ করেন, এটাও 'বলা হয়েছে' বলে। এখানে 'মা'-এর পরে একটি 'মিন' উহ্য ধরা হয়। তখন অর্থ দাঁড়ায়: পুরুষ ও নারীর মধ্যে যাদের তিনি সৃষ্টি করেছেন, তাদের শপথ। এ পাঠে শপথ তাঁর সৃষ্টির মধ্যে যারা তাঁর আনুগত্য করে তাদের নামে, অর্থাৎ নবী আর আল্লাহর ওলিদের নামে। তাঁদের সম্মান দিতে আর মর্যাদা বাড়াতেই তিনি তাঁদের শপথ করেন। কুরতুবী এটিকে বাকি দুটি মতের পাশে রেখে দেন, কোনোটিকে বেছে নেন না। এ লেখাও বেছে নেবে না।"
          },
          {
            "en": "As-Sa'di does not choose either, but he draws a point from each. If ma is the relative pronoun, he says, Allah is swearing by His own noble Self, described as the Creator of males and females. If ma forms a verbal noun, He is swearing by His act of creating the male and the female, and the perfection of His wisdom in it. Al-Muyassar's wording, by the creation of the pair, follows the second. Read either way, the oath leads to the Maker: to Him directly, or to Him through His work.",
            "bn": "সা'দীও কোনোটি বেছে নেন না, তবে দুটো থেকেই একটা করে কথা বের করেন। তাঁর মতে 'মা' যদি 'যিনি' অর্থে হয়, তবে আল্লাহ শপথ করছেন নিজের মহান সত্তার, যিনি নর ও নারীর স্রষ্টা বলে পরিচিত। আর 'মা' যদি 'সৃষ্টি করা' অর্থে হয়, তবে শপথ তাঁর পুরুষ ও নারী সৃষ্টি করার কাজের, আর তাতে তাঁর পরিপূর্ণ হিকমতের। মুয়াসসারের ভাষা, জোড়া সৃষ্টির শপথ, দ্বিতীয় অর্থের সঙ্গে মেলে। যেভাবেই পড়া হোক, শপথ শেষে পৌঁছে দেয় স্রষ্টার কাছে। হয় সরাসরি তাঁর কাছে, নয়তো তাঁর কাজের ভেতর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam and Hawwa', or Every Pair",
          "bn": "আদম ও হাওয়া, নাকি প্রতিটি জোড়া"
        },
        "p": [
          {
            "en": "Who are the male and the female? Al-Qurtubi gives two sayings. The first is that they are Adam (AS) and Hawwa', which he attributes to Ibn 'Abbas, al-Hasan and al-Kalbi; al-Baghawi gives the same from Muqatil and al-Kalbi. On this view the oath reaches back to the first pair, from whom every later human came. The second saying is that the words take in every male and female, of the children of Adam and of animals alike, because Allah created all of them from a male and a female of their own kind.",
            "bn": "পুরুষ ও নারী বলতে কারা? কুরতুবী দুটি মত আনেন। প্রথম মত, তাঁরা আদম (আঃ) ও হাওয়া। এ মত তিনি ইবনে আব্বাস (রাঃ), হাসান বসরী ও কালবীর বলে উল্লেখ করেন। বাগাভী একই কথা আনেন মুকাতিল ও কালবী থেকে। এ মতে শপথ ফিরে যায় প্রথম জোড়ার কাছে, যাঁদের থেকে পরের সব মানুষ এসেছে। দ্বিতীয় মত, শব্দ দুটি সব পুরুষ ও নারীকে ধরে, আদমসন্তান আর পশু উভয়কেই। কারণ আল্লাহ তাদের প্রত্যেককে সৃষ্টি করেছেন নিজ নিজ জাতের একজন পুরুষ ও একজন নারী থেকে।"
          },
          {
            "en": "Al-Qurtubi then adds a narrower view under it was said: every male and female among human beings, without the animals, because humans alone are singled out for Allah's friendship and for obeying Him. He leaves all three standing. At-Tabari, on this verse, does not take up the question at all; his attention goes to ma and to the reported reading discussed below. The sources therefore offer a range: one couple at the start of the human story, all people, or every creature that comes in pairs.",
            "bn": "এরপর কুরতুবী 'বলা হয়েছে' বলে আরেকটু সংকীর্ণ একটি মত যোগ করেন: পশু বাদে শুধু মানুষের মধ্যে প্রত্যেক পুরুষ ও নারী। কারণ আল্লাহর বন্ধুত্ব আর তাঁর আনুগত্যের জন্য মানুষকেই বিশেষভাবে বেছে নেওয়া হয়েছে। তিনটি মতই তিনি রেখে দেন। তাবারী এ আয়াতে প্রশ্নটি তোলেনই না। তাঁর মনোযোগ 'মা' শব্দে আর নিচে আলোচিত বর্ণিত পাঠটিতে। ফলে উৎসগুলো একটা পরিসর খুলে দেয়। মানব-ইতিহাসের শুরুর এক দম্পতি, অথবা সব মানুষ, অথবা জোড়ায় জোড়ায় আসা প্রতিটি প্রাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Pairs That Keep a Kind Alive",
          "bn": "যে জোড়ায় প্রজাতি টিকে থাকে"
        },
        "p": [
          {
            "en": "As-Sa'di is the one who dwells on the wisdom inside this creating. Of every kind of animal that Allah wills to continue, he says, He created a male and a female, so that the kind remains and does not fade away. He drew each of the two to the other by the bond of desire, and made each suited to the other. He closes with the words of 23:14, so blessed is Allah, the best of creators. That is the whole of his comment, and it stays close to the plain sense of the verse.",
            "bn": "এ সৃষ্টির ভেতরের হিকমত নিয়ে কথা বলেন সা'দী। তিনি বলেন, যে যে প্রাণীর ধারা আল্লাহ টিকিয়ে রাখতে চান, তার প্রতিটি জাতের মধ্যে তিনি একজন পুরুষ আর একজন নারী সৃষ্টি করেছেন। যাতে জাতটি টিকে থাকে, হারিয়ে না যায়। কামনার বাঁধনে তিনি দুজনের একজনকে অন্যজনের দিকে টেনে নিয়েছেন, আর প্রত্যেককে অন্যজনের উপযোগী করে বানিয়েছেন। শেষ করেন ২৩:১৪ আয়াতের ভাষায়: অতএব মহিমান্বিত আল্লাহ, সর্বোত্তম স্রষ্টা। তাঁর পুরো মন্তব্য এটুকুই, আর তা আয়াতের সরল অর্থের কাছাকাছি থাকে।"
          },
          {
            "en": "Read this way, the oath points to something everyone already lives inside. No one invented the difference between male and female, or the attraction that brings them together, or the way a family and then a people come from two. Ibn Kathir sets this verse beside 78:8, and We created you in pairs, and 51:49, and of everything We created pairs; the reflection on 92:4 follows where he takes that. What can be said here is simpler: the oath asks its hearer to notice what has become ordinary.",
            "bn": "এভাবে পড়লে শপথটি এমন এক বাস্তবতার দিকে আঙুল তোলে, যার ভেতরে সবাই বাস করছে। পুরুষ আর নারীর পার্থক্য কেউ আবিষ্কার করেনি। দুজনকে কাছে টানে যে আকর্ষণ, সেটাও কারও বানানো নয়। দুজন থেকে একটি পরিবার, তারপর একটি জাতি গড়ে ওঠার নিয়মও কেউ ঠিক করেনি। ইবন কাসীর এ আয়াতকে রাখেন ৭৮:৮ আয়াতের পাশে, আমি তোমাদের জোড়ায় জোড়ায় সৃষ্টি করেছি, আর ৫১:৪৯ আয়াতের পাশে, প্রতিটি জিনিস আমি জোড়ায় জোড়ায় সৃষ্টি করেছি। ৯২:৪ আয়াতের আলোচনা সেখান থেকে এগিয়েছে। এখানে কথাটা আরও সহজ। যা অভ্যাসে সাধারণ হয়ে গেছে, শপথ শ্রোতাকে সেদিকে চোখ মেলতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading Heard in Syria",
          "bn": "শামে শোনা এক পাঠ"
        },
        "p": [
          {
            "en": "The verse is also tied to a well-known report about how two Companions recited it. Ibn Kathir, al-Qurtubi, at-Tabari and al-Baghawi all mention that 'Abdullah ibn Mas'ud (RA) and Abu d-Darda' (RA) read wa-dh-dhakari wal-untha, by the male and the female, without the words wa ma khalaqa. Al-Bukhari records it, and Ibn Kathir notes that Muslim records it too. In al-Bukhari's wording (4944), companions of 'Abdullah came to Abu d-Darda', who asked which of them knew 'Abdullah's recitation by heart; they pointed to 'Alqama, who recited the verse in that form.",
            "bn": "আয়াতটির সঙ্গে আরেকটি প্রসিদ্ধ বর্ণনা জড়িয়ে আছে, দুজন সাহাবি কীভাবে এটি পড়তেন তা নিয়ে। ইবন কাসীর, কুরতুবী, তাবারী ও বাগাভী সবাই উল্লেখ করেন যে আবদুল্লাহ ইবনে মাসউদ (রাঃ) ও আবুদ দারদা (রাঃ) পড়তেন ওয়ায যাকারি ওয়াল উনসা, অর্থাৎ শপথ পুরুষ ও নারীর, 'ওয়া মা খালাকা' শব্দ দুটি ছাড়া। বুখারী বর্ণনাটি এনেছেন, আর ইবন কাসীর জানান মুসলিমও এনেছেন। বুখারীর (৪৯৪৪) ভাষ্যে আবদুল্লাহর শিষ্যরা আবুদ দারদার কাছে আসেন। তিনি জানতে চান, আবদুল্লাহর পাঠ কার মুখস্থ। সবাই আলকামাকে দেখিয়ে দেন, আর আলকামা আয়াতটি ওভাবেই পড়ে শোনান।"
          },
          {
            "en": "Abu d-Darda' then said, in al-Bukhari's wording: I bear witness that I heard the Prophet ﷺ recite it this way, and these people want me to recite wa ma khalaqa al-dhakara wal-untha. By Allah, I will not follow them. Muslim (824) gives the meeting through several chains, in one of which Abu d-Darda' laughs when he hears the reading. At-Tabari lists further chains, and relays from Qatada that wa-dh-dhakari wal-untha stood in some of the readings.",
            "bn": "তখন আবুদ দারদা (রাঃ) বলেন, বুখারীর ভাষায়: আমি সাক্ষ্য দিচ্ছি, নবী ﷺ-কে আমি এভাবে পড়তে শুনেছি। আর এরা চায় আমি পড়ি ওয়া মা খালাকায যাকারা ওয়াল উনসা। আল্লাহর কসম, আমি তাদের অনুসরণ করব না। মুসলিম (৮২৪) এই সাক্ষাতের কথা কয়েকটি সূত্রে এনেছেন। তার একটিতে পাঠটি শুনে আবুদ দারদা (রাঃ) হেসে ফেলেন। তাবারী আরও কয়েকটি সূত্র উল্লেখ করেন, আর কাতাদা থেকে জানান যে কোনো কোনো পাঠে 'ওয়ায যাকারি ওয়াল উনসা' ছিল।"
          },
          {
            "en": "Two things need saying with care. The report is recorded by al-Bukhari and Muslim in their Sahih collections, and nothing here questions the honesty or the standing of either Companion. And the wording that the Muslim community recites and writes, in every copy of the mushaf, is wa ma khalaqa al-dhakara wal-untha. That is the wording this article recites, translates and reflects on. The other reading is presented only as something the sources report, and the next section gives what they say about it.",
            "bn": "দুটি কথা সাবধানে বলা দরকার। বর্ণনাটি বুখারী ও মুসলিম তাঁদের সহীহ গ্রন্থে এনেছেন, আর এখানে কোনো সাহাবির সততা বা মর্যাদা নিয়ে সামান্য প্রশ্নও তোলা হচ্ছে না। আবার মুসলিম উম্মাহ যা তিলাওয়াত করে, মুসহাফের প্রতিটি কপিতে যা লেখা, তা হলো ওয়া মা খালাকায যাকারা ওয়াল উনসা। এ লেখা সেই শব্দগুলোই তিলাওয়াত করে, অনুবাদ করে, তা নিয়েই ভাবে। অন্য পাঠটি এখানে কেবল উৎসগুলোর বর্ণনা হিসেবে এসেছে। পরের অংশে তারা এ নিয়ে কী বলে, তা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Community Recites",
          "bn": "গোটা উম্মাহ যা তিলাওয়াত করে"
        },
        "p": [
          {
            "en": "The commentators who relay the report also say how it stands beside the recited text. Ibn Kathir, right after it, writes that the majority read the verse as it is fixed in the 'Uthmani mushaf, the imam copy, in every region: wa ma khalaqa al-dhakara wal-untha. He then explains that wording and moves on, much as at-Tabari, after his chains, does not build on the other reading. Al-Baghawi gives the reading of Ibn Mas'ud and Abu d-Darda' in one line, after explaining the verse in its mushaf form.",
            "bn": "যে তাফসীরকারেরা বর্ণনাটি আনেন, তাঁরা এটাও বলেন যে তিলাওয়াত করা পাঠের পাশে এর অবস্থান কী। ইবন কাসীর বর্ণনার ঠিক পরেই লেখেন, অধিকাংশ লোক আয়াতটি সেভাবেই পড়েছেন, যেভাবে তা সব অঞ্চলে উসমানী ইমাম-মুসহাফে স্থির আছে: ওয়া মা খালাকায যাকারা ওয়াল উনসা। তারপর তিনি সেই শব্দগুলোরই ব্যাখ্যা করে এগিয়ে যান। তাবারীও সূত্রগুলো আনার পর অন্য পাঠটির উপর কিছু গড়েন না। বাগাভী আয়াতটি মুসহাফের রূপে ব্যাখ্যা করার পর ইবনে মাসউদ ও আবুদ দারদার পাঠ একটি লাইনে উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi relays a fuller verdict from Abu Bakr ibn al-Anbari. Such a report, he says, is set aside because the consensus differs from it, and Hamza and 'Asim transmit from 'Abdullah ibn Mas'ud himself the wording that the whole community of Muslims recites. Building on two chains that agree with the consensus, he argues, is better than taking a single one that the consensus and the community differ from; when one narration stands against what a whole group transmits, the group's transmission is the one acted upon.",
            "bn": "কুরতুবী আবু বকর ইবনুল আম্বারী থেকে আরও বিস্তারিত একটি রায় আনেন। তাঁর মতে এ ধরনের বর্ণনা গ্রহণ করা হয় না, কারণ ইজমা এর বিপরীত। তা ছাড়া হামযা ও আসিম আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকেই সেই পাঠ বর্ণনা করেন, যা গোটা মুসলিম সমাজ তিলাওয়াত করে। তাঁর যুক্তি: ইজমার সঙ্গে মেলে এমন দুটি সনদের উপর দাঁড়ানো উত্তম, ইজমা ও উম্মাহ যার বিপরীতে, এমন একক সনদ ধরার চেয়ে। একজনের বর্ণনা যখন গোটা দলের বর্ণনার বিপরীতে দাঁড়ায়, তখন আমল হয় দলের বর্ণনা অনুযায়ী।"
          },
          {
            "en": "Ibn al-Anbari makes the point general. Even if a single Companion's report came with a sound and known chain, while Abu Bakr, 'Umar, 'Uthman, 'Ali and the rest of the Companions recited otherwise, the ruling would follow what the group transmitted. So the sources leave no question hanging over the text. The verse is recited as the mushaf has it, and the account of Abu d-Darda' and 'Alqama is kept as part of the record of how the Companions passed on the Qur'an, with respect for everyone in it.",
            "bn": "ইবনুল আম্বারী কথাটিকে একটি সাধারণ নীতিতে নিয়ে যান। কোনো একজন সাহাবির বর্ণনা যদি সহীহ ও পরিচিত সনদেও আসত, আর আবু বকর, উমর, উসমান, আলী (রাঃ) ও বাকি সাহাবিরা ভিন্নভাবে পড়তেন, তবু বিধান চলত দলের বর্ণনা অনুযায়ী। তাই উৎসগুলো পাঠ নিয়ে কোনো প্রশ্ন ঝুলিয়ে রাখে না। আয়াতটি তিলাওয়াত হয় মুসহাফে যেমন আছে তেমনই। আর আবুদ দারদা (রাঃ) ও আলকামার ঘটনাটি থেকে যায় সাহাবিরা কীভাবে কুরআন পৌঁছে দিয়েছেন, তার ইতিহাসের অংশ হয়ে, এর প্রত্যেক মানুষের প্রতি সম্মান রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Ranking Between the Two",
          "bn": "দুজনের মধ্যে উঁচু-নিচু নয়"
        },
        "p": [
          {
            "en": "Because the verse names the male and the female, it is worth saying plainly what it does not do. It swears by their Creator, or by His creating of them. It says nothing about which of the two is better, what roles each must hold, or how one should treat the other, and none of the commentators read here draws such a ruling from it. Whatever a reader holds on those questions has to be argued from elsewhere. This verse licenses no claim of men over women or of women over men, and no contempt for either.",
            "bn": "আয়াতটি পুরুষ ও নারীর নাম নেয়, তাই এটি কী করে না, সে কথা সোজাসুজি বলা ভালো। আয়াত শপথ করে তাদের স্রষ্টার, অথবা তাদের সৃষ্টি করার। দুজনের মধ্যে কে শ্রেষ্ঠ, কার কী ভূমিকা, একজন অন্যজনের সঙ্গে কেমন আচরণ করবে, এসব নিয়ে আয়াত কিছুই বলে না। এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের কেউই এ থেকে এমন কোনো বিধান বের করেননি। এসব প্রশ্নে কারও যে মতই থাকুক, তার দলিল অন্য জায়গা থেকে আনতে হবে। এ আয়াত নারীর উপর পুরুষের বা পুরুষের উপর নারীর কোনো দাবির অনুমতি দেয় না, কাউকে তুচ্ছ করারও না।"
          },
          {
            "en": "What the verse does give is a quieter thought. Every person is one of the two, and came from both. No one chose which, and no one designed the pull between them or the way a kind is carried on through it. As-Sa'di ends with so blessed is Allah, the best of creators, and that praise is the fitting answer to the oath. The surah then turns, in the next verse, to effort, and the order is worth noticing: first who made you, then what you are striving for.",
            "bn": "আয়াত বরং একটা শান্ত ভাবনা দেয়। প্রত্যেক মানুষ এ দুইয়ের একজন, আর এসেছে দুজনের থেকেই। কোনটা হবে, কেউ নিজে বেছে নেয়নি। দুজনের মাঝের টান, আর সেই টানের ভেতর দিয়ে একটি জাতের ধারা বয়ে চলা, কেউ নিজে নকশা করেনি। সা'দী শেষ করেন এ কথায়: অতএব মহিমান্বিত আল্লাহ, সর্বোত্তম স্রষ্টা। শপথের উপযুক্ত জবাবও এই প্রশংসা। এরপর পরের আয়াতে সূরা চলে যায় চেষ্টার কথায়। ক্রমটা খেয়াল করার মতো: আগে কে আপনাকে বানিয়েছেন, তারপর আপনি কীসের জন্য খাটছেন।"
          },
          {
            "en": "Ibn Kathir opens the surah by recalling a report he cited earlier, about Mu'adh and the surahs to recite in prayer, which names this one; he gives no collection for it here, and nothing is built on it in this article. For this verse the practical step is small. When night falls and day comes, when a child is born, or when you look at the people of your own family, remember whose oath this is. Let it become a word of praise, and a quiet check on what your day is spent for.",
            "bn": "ইবন কাসীর সূরার শুরুতে আগে উল্লেখ করা একটি বর্ণনার কথা স্মরণ করেন। বর্ণনাটি মুআয (রাঃ) ও নামাজে কোন সূরা পড়া হবে তা নিয়ে, আর তাতে এ সূরার নাম আছে। এখানে তিনি কোনো গ্রন্থের নাম দেন না, আর এ লেখায় এর উপর কিছু গড়া হয়নি। এ আয়াতের জন্য করণীয়টা ছোট। রাত নামলে আর দিন এলে, কোনো শিশু জন্মালে, কিংবা নিজের পরিবারের মানুষদের দিকে তাকালে মনে করুন এ শপথ কার। তা যেন মুখে প্রশংসার একটি কথা হয়ে আসে। আর মনে যেন নিঃশব্দে প্রশ্ন জাগায়, আপনার দিনটা কীসের জন্য খরচ হচ্ছে।"
          }
        ]
      }
    ]
  },
  "92:4": {
    "sections": [
      {
        "h": {
          "en": "The Oath Lands Here",
          "bn": "শপথ এসে থামে এখানে"
        },
        "p": [
          {
            "en": "Surah al-Layl swears three times before it says what it swears to. 92:1 swears by the night when it covers, 92:2 by the day when it shows itself, and 92:3 by Him who created the male and the female. The Muyassar spells out each image: the night as it covers the earth and all that is on it with its darkness, the day as it is uncovered from that darkness by its light, and the creation of the pair, male and female.",
            "bn": "কী নিয়ে শপথ, সে কথা বলার আগে সূরা আল-লাইল তিনবার শপথ করে। ৯২:১-এ রাতের শপথ, যখন তা ঢেকে দেয়; ৯২:২-এ দিনের শপথ, যখন তা প্রকাশিত হয়; আর ৯২:৩-এ তাঁর শপথ, যিনি নর ও নারী সৃষ্টি করেছেন। মুয়াসসার প্রতিটি ছবি খুলে বলে। রাত তার অন্ধকারে ঢেকে ফেলে পৃথিবী আর তার ওপরের সবকিছু। দিন নিজের আলো নিয়ে রাতের অন্ধকার সরিয়ে বেরিয়ে আসে। আর আছে জোড়ার সৃষ্টি: নর ও নারী।"
          },
          {
            "en": "Then comes 92:4: inna sa'yakum la-shatta, indeed your striving is diverse. The commentators agree on what this sentence is. At-Tabari calls it the answer of the oath, so that the speech runs: by the night when it covers, indeed your striving is diverse; and he adds that the people of knowledge said the same. He cites Qatadah through his chain: the oath falls here. Al-Qurtubi and al-Baghawi both give it the same label, the answer of the oath, and as-Sa'di calls it al-muqsam 'alayh, the thing sworn to. Three oaths carry one sentence of three words.",
            "bn": "এরপর আসে ৯২:৪: ইন্না সা'ইয়াকুম লাশাত্তা, নিশ্চয়ই তোমাদের চেষ্টা নানামুখী। বাক্যটি কী, সে বিষয়ে মুফাসসিরগণ একমত। তাবারী একে বলেন শপথের জবাব। তাঁর মতে কথাটা এভাবে চলে: শপথ রাতের যখন তা ঢেকে দেয়, নিশ্চয়ই তোমাদের চেষ্টা নানামুখী। তিনি যোগ করেন, আলেমগণও তাই বলেছেন। নিজের সনদে তিনি কাতাদার কথা আনেন: শপথ এসে পড়েছে এখানেই। কুরতুবী ও বাগাভী দুজনেই একে একই নাম দেন: শপথের জবাব। সা'দী একে বলেন 'আল-মুকসাম আলাইহি', অর্থাৎ যার ওপর শপথ করা হয়েছে। তিনটি শপথের ভার বইছে তিনটি শব্দের একটি বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Opposites Sworn by Opposites",
          "bn": "বিপরীতের শপথ, বিপরীতের কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why these oaths in particular. He sets 92:3 beside 78:8, and We created you in pairs, and 51:49, and of everything We created pairs. Then he draws the line: just as the things sworn by are opposites, so the thing sworn to is made of opposing things. That, he says, is why Allah says, indeed your striving is diverse. Night against day, male beside female, and then the deeds of people set against each other: the oaths show the pattern before the answer names it.",
            "bn": "শপথের জন্য ঠিক এগুলোই কেন, ইবন কাসীর তা ব্যাখ্যা করেন। তিনি ৯২:৩-এর পাশে রাখেন ৭৮:৮, 'আর আমি তোমাদের সৃষ্টি করেছি জোড়ায় জোড়ায়', এবং ৫১:৪৯, 'আর প্রতিটি জিনিস আমি সৃষ্টি করেছি জোড়া জোড়া'। তারপর তিনি সিদ্ধান্ত টানেন: যেসব জিনিসের শপথ করা হয়েছে সেগুলো যেমন পরস্পরের বিপরীত, যে কথার ওপর শপথ, তাও তেমনি বিপরীত বিষয় নিয়ে গড়া। তাঁর মতে এ কারণেই আল্লাহ বলেছেন, নিশ্চয়ই তোমাদের চেষ্টা নানামুখী। রাতের বিপরীতে দিন, নরের পাশে নারী, তারপর মানুষের আমল একে অপরের মুখোমুখি। জবাব আসার আগেই শপথগুলো ছকটা দেখিয়ে দেয়।"
          },
          {
            "en": "His Arabic commentary makes the same point in one sentence, and a small word carries it. The deeds of the servants, the ones they have earned, are also opposed and at odds: among them is the doer of good and among them the doer of evil. The word is aydan, also. The deeds are not merely many; they stand opposite one another as night stands opposite day. On his reading the verse is less a remark about variety than a statement that human striving divides.",
            "bn": "তাঁর আরবি তাফসীর একই কথা বলে এক বাক্যে, আর ভারটা বইছে ছোট্ট একটি শব্দ। বান্দারা যেসব আমল উপার্জন করেছে, সেগুলোও পরস্পরবিরোধী, একটা আরেকটার উল্টো: তাদের কেউ ভালো কাজ করে, কেউ মন্দ কাজ। শব্দটি 'আইদান', অর্থাৎ 'একইভাবে'। আমল শুধু সংখ্যায় অনেক নয়। রাত যেমন দিনের উল্টো, আমলও তেমনি একটি আরেকটির উল্টো। তাঁর পাঠে আয়াতটি বৈচিত্র্য নিয়ে সাধারণ কোনো মন্তব্য নয়। এ এক ঘোষণা: মানুষের চেষ্টা দুই ভাগে ভাগ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'y and Shatta, Word by Word",
          "bn": "সা'ই আর শাত্তা, শব্দ ধরে ধরে"
        },
        "p": [
          {
            "en": "Sa'y is glossed almost the same way by everyone. Al-Qurtubi reports 'Ikrimah and the rest of the commentators: as-sa'y is al-'amal, work. At-Tabari and the Muyassar both write: your work is different. Al-Baghawi puts it in the plural, your deeds, and Ibn Kathir adds that they are deeds the servants have earned. Ma'arif al-Qur'an compares 84:6, O man, you are toiling towards your Lord, and says that man by his nature exerts himself for one objective or another. The verse assumes the striving first, and only then says that it differs.",
            "bn": "'সা'ই' শব্দের ব্যাখ্যা প্রায় সবার কাছে এক। কুরতুবী ইকরিমা ও অন্য সব মুফাসসিরের কথা আনেন: সা'ই মানে আমল, কাজ। তাবারী ও মুয়াসসার দুজনেই লেখেন: তোমাদের আমল ভিন্ন ভিন্ন। বাগাভী বলেন বহুবচনে, তোমাদের আমলগুলো। ইবন কাসীর যোগ করেন, এগুলো বান্দাদের উপার্জিত আমল। মাআরিফুল কুরআন এর সঙ্গে মেলায় ৮৪:৬, 'হে মানুষ, তুমি তোমার রবের দিকে কষ্ট করে এগিয়ে চলেছ'। তার কথা হলো, মানুষ স্বভাবগতভাবেই একটা না একটা লক্ষ্যের জন্য খাটে। আয়াতটি তাই আগে চেষ্টাকে ধরে নেয়, তারপর বলে চেষ্টা আলাদা আলাদা।"
          },
          {
            "en": "Shatta needs more care. Al-Qurtubi says its singular is shatit, on the pattern of marid and marda, sick and the sick. The diverse is called shatta, he explains, because of the distance between one part of it and another: your work lies far apart, since some of it is misguidance and some of it guidance. At-Tabari's chain from Qatadah gives the plain gloss, different. The word keeps the picture of things scattered far apart, not merely of items that vary in size.",
            "bn": "'শাত্তা' শব্দে আরেকটু থামতে হয়। কুরতুবী বলেন, এর একবচন 'শাতীত', যেমন 'মারীদ' থেকে 'মারদা', অসুস্থ থেকে অসুস্থরা। ভিন্ন ভিন্ন জিনিসকে শাত্তা বলা হয়, কারণ তার এক অংশ আরেক অংশ থেকে অনেক দূরে। তাঁর ভাষায়: তোমাদের আমল একটি আরেকটি থেকে বহু দূরে, কারণ তার কিছু গোমরাহি আর কিছু হেদায়াত। তাবারীর সনদে কাতাদা সোজা অর্থটি দেন: ভিন্ন। শব্দটিতে তাই ছড়িয়ে-ছিটিয়ে দূরে সরে যাওয়ার ছবি আছে, শুধু ছোট-বড় হওয়ার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Difference Lies",
          "bn": "ফারাকটা কোথায়"
        },
        "p": [
          {
            "en": "The commentators then say what the difference is, and they do not all draw the line in the same place. At-Tabari puts it at belief and obedience: your work differs, O people, because among you is the one who disbelieves in his Lord and disobeys Him in what He commands and forbids, and the one who believes in Him and obeys Him in what He commands and forbids. Ibn Kathir's Arabic gives the doer of good and the doer of evil. The Muyassar draws it between one who works for this world and one who works for the Hereafter.",
            "bn": "এরপর মুফাসসিরগণ বলেন ফারাকটা আসলে কী, আর সবাই একই জায়গায় রেখা টানেন না। তাবারী রেখা টানেন ঈমান ও আনুগত্যে। তাঁর কথায়, হে মানুষ, তোমাদের আমল ভিন্ন, কারণ তোমাদের মধ্যে কেউ তার রবকে অস্বীকার করে এবং তাঁর আদেশ-নিষেধে নাফরমানি করে। আবার কেউ তাঁর ওপর ঈমান আনে এবং তাঁর আদেশ-নিষেধ মেনে চলে। ইবন কাসীরের আরবি তাফসীরে আছে ভালো কাজের কর্তা আর মন্দ কাজের কর্তা। মুয়াসসার রেখা টানে দুনিয়ার জন্য খাটা মানুষ আর আখিরাতের জন্য খাটা মানুষের মাঝে।"
          },
          {
            "en": "Al-Qurtubi gives the widest spread. His own gloss sets out three pairs: believer and righteous, disbeliever and wicked, obedient and disobedient. Then he adds two further readings, each introduced with it is said. On the first, la-shatta means different in recompense: some of you are rewarded with the Garden and some punished with the Fire. On the second, it means different in character: some of you are merciful and some hard, some forbearing and some rash, some generous and some miserly, and the like.",
            "bn": "সবচেয়ে বিস্তৃত তালিকা দেন কুরতুবী। তাঁর নিজের ব্যাখ্যায় তিনটি জোড়া: মুমিন ও নেককার, কাফির ও পাপাচারী, অনুগত ও নাফরমান। এরপর তিনি আরও দুটি মত আনেন, প্রতিটির শুরুতে 'বলা হয়েছে'। প্রথম মতে লাশাত্তা মানে প্রতিদানে ভিন্ন: তোমাদের কেউ জান্নাত দিয়ে পুরস্কৃত হবে, কেউ জাহান্নাম দিয়ে শাস্তি পাবে। দ্বিতীয় মতে এর মানে স্বভাবে ভিন্ন: তোমাদের কেউ দয়ালু, কেউ কঠোর; কেউ সহনশীল, কেউ হঠকারী; কেউ দানশীল, কেউ কৃপণ; এমন আরও।"
          },
          {
            "en": "None is offered as a rival to the others, so they are kept here side by side, with no choice made. At-Tabari, Ibn Kathir and the Muyassar speak of the deeds and what they aim at. Al-Qurtubi's two added readings move the difference forward to where the deeds end, the Garden or the Fire, and back to the character they come from. Together they let three words hold a whole life: its disposition, its work and its end.",
            "bn": "এর কোনোটিই অন্যগুলোর প্রতিদ্বন্দ্বী হিসেবে আসেনি। এখানেও কোনোটিকে বেছে না নিয়ে সবগুলো পাশাপাশি রাখা হলো। তাবারী, ইবন কাসীর ও মুয়াসসার কথা বলেন আমল নিয়ে, আর আমল কোন দিকে যায় তা নিয়ে। কুরতুবীর বাড়তি দুটি মত ফারাকটাকে নিয়ে যায় সামনে, আমল যেখানে গিয়ে শেষ হয়: জান্নাত কিংবা জাহান্নাম। আবার নিয়ে যায় পেছনে, যে স্বভাব থেকে আমলের জন্ম। সব একসঙ্গে পড়লে তিনটি শব্দে গোটা জীবন ধরা পড়ে: তার স্বভাব, তার কাজ, তার পরিণতি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Goal That Outlasts",
          "bn": "যে লক্ষ্য টিকে থাকে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as addressed to al-mukallafun, those charged with the law, and says their striving varies a great deal. He names what makes it vary. First, the deeds themselves differ, in what they are, in their amount and in the energy a person brings to them. Then comes the factor he dwells on longest, the goal intended by those deeds. On his reading, two people may do the same amount with the same zeal, and still their striving is not the same.",
            "bn": "সা'দী আয়াতটি পড়েন 'আল-মুকাল্লাফূন'-এর উদ্দেশে বলা কথা হিসেবে, অর্থাৎ শরিয়তের দায়িত্ব যাদের ওপর। তিনি বলেন, তাদের চেষ্টার মধ্যে ফারাক অনেক বড়। কী কারণে ফারাক হয়, তাও তিনি বলেন। প্রথমত, আমলগুলোই আলাদা: আমলটি কী, তার পরিমাণ কত, আর মানুষ তাতে কতটা উদ্যম ঢালে। তারপর আসে সেই বিষয়, যেখানে তিনি সবচেয়ে বেশি থামেন: আমলগুলো দিয়ে কোন লক্ষ্য চাওয়া হচ্ছে। তাঁর পাঠে দুজন মানুষ সমান পরিমাণ কাজ সমান উৎসাহে করলেও তাদের চেষ্টা এক নয়।"
          },
          {
            "en": "He puts the goal as a question. Is it the face of Allah, the Most High, the Enduring? Then the striving for Him endures because He endures, and the one who strove benefits from it. Or is it a goal that fades and passes away? Then the striving comes to nothing when its goal comes to nothing, and fades as it fades. Ma'arif al-Qur'an makes a similar division, some working for eternal happiness and some for eternal perdition, and concludes that a wise person should first ask whether his efforts will pay.",
            "bn": "লক্ষ্যের কথাটা তিনি রাখেন প্রশ্নের আকারে। লক্ষ্য কি আল্লাহর চেহারা, যিনি সুমহান, যিনি চিরস্থায়ী? তাহলে তাঁর জন্য করা চেষ্টা টিকে থাকে, কারণ তিনি টিকে থাকেন। আর যে চেষ্টা করেছে, সে তার ফল পায়। নাকি লক্ষ্যটা এমন কিছু, যা ম্লান হয়ে মিলিয়ে যায়? তাহলে লক্ষ্য বাতিল হলে চেষ্টাও বাতিল হয়, লক্ষ্য মিলিয়ে গেলে চেষ্টাও মিলিয়ে যায়। মাআরিফুল কুরআনও প্রায় একইভাবে ভাগ করে: কেউ খাটে চিরস্থায়ী সুখের জন্য, কেউ খাটে চিরস্থায়ী ধ্বংসের দিকে। তার সিদ্ধান্ত, বুদ্ধিমান মানুষ আগে ভেবে দেখবে তার চেষ্টা আদৌ ফল দেবে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Morning, a Sale",
          "bn": "প্রতি ভোরে এক বেচাকেনা"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi gloss the verse with the same image: one person strives to set himself free, another strives to ruin himself. Both then bring a saying of the Prophet ﷺ. Al-Baghawi names its narrator, Abu Malik al-Ash'ari. Al-Qurtubi gives a shorter wording with no collection named: people go out in two kinds, one buying himself and freeing it, the other selling himself and ruining it. Ma'arif al-Qur'an paraphrases a tradition of the same sense, about a man who goes out each morning to his business.",
            "bn": "বাগাভী ও কুরতুবী আয়াতটির ব্যাখ্যা দেন একই ছবিতে: কেউ খাটে নিজেকে মুক্ত করতে, কেউ খাটে নিজেকে ধ্বংস করতে। দুজনেই এরপর নবী ﷺ-এর একটি বাণী আনেন। বাগাভী বর্ণনাকারীর নাম বলেন, আবু মালিক আশআরী (রাঃ)। কুরতুবী দেন আরও সংক্ষিপ্ত শব্দে, কোনো হাদীসগ্রন্থের নাম ছাড়াই: মানুষ সকালে বের হয় দুই রকম হয়ে। কেউ নিজেকে কিনে নিয়ে মুক্ত করে, কেউ নিজেকে বেচে দিয়ে ধ্বংস করে। মাআরিফুল কুরআনও একই অর্থের একটি বর্ণনা নিজের ভাষায় আনে: মানুষ প্রতিদিন ভোরে উঠে নিজের কাজে বেরিয়ে পড়ে।"
          },
          {
            "en": "Muslim records it from Abu Malik (RA) in his Sahih (223), in wording that does not mention this verse. It names purification, remembrance, prayer, charity, patience and the Qur'an, each with what it is for a person, and it ends with the morning: everyone sets out and sells himself, and so either frees himself or brings himself to ruin. The full wording is in the reflection on 76:3. The close is what the two commentators heard in 92:4: different errands, and one sale that everybody makes.",
            "bn": "ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২২৩) আবু মালিক (রাঃ) থেকে এটি এনেছেন। তার শব্দে এই আয়াতের উল্লেখ নেই। সেখানে একে একে আসে পবিত্রতা, জিকির, নামাজ, সদকা, সবর আর কুরআনের কথা, কোনটি মানুষের জন্য কী, তা-সহ। শেষে আসে ভোরের কথা: সবাই বেরিয়ে পড়ে আর নিজেকে বিক্রি করে, এতে কেউ নিজেকে মুক্ত করে, কেউ ধ্বংস করে। পুরো ভাষ্য আছে ৭৬:৩ আয়াতের আলোচনায়। এই শেষ কথাটাই দুই তাফসীরকার ৯২:৪ আয়াতে শুনেছেন: কাজ নানা রকম, কিন্তু একটা বেচাকেনা সবাইকেই করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Portraits in Six Verses",
          "bn": "ছয় আয়াতে দুই ছবি"
        },
        "p": [
          {
            "en": "The verses that follow, 92:5 to 92:10, sort the scattered strivings into two. Ma'arif al-Qur'an gives each side three marks. One gives in the cause of Allah, fears Allah and believes in the best word. The other is miserly to the point of withholding even the zakah, deems himself self-sufficient instead of obeying Allah, and rejects the best word. Ibn Kathir reports Ibn 'Abbas, through 'Ikrimah, on istaghna: he is stingy with his wealth and considers himself in no need of his Lord.",
            "bn": "পরের আয়াতগুলো, ৯২:৫ থেকে ৯২:১০, ছড়ানো চেষ্টাগুলোকে দুই ভাগে সাজায়। মাআরিফুল কুরআন প্রতিটি ভাগের তিনটি করে চিহ্ন দেখায়। একজন আল্লাহর পথে দান করে, আল্লাহকে ভয় করে, আর উত্তম কালেমাকে সত্য বলে মানে। অন্যজন এমন কৃপণ যে যাকাতও আটকে রাখে, আল্লাহর আনুগত্যের বদলে নিজেকে অমুখাপেক্ষী ভাবে, আর উত্তম কালেমাকে প্রত্যাখ্যান করে। 'ইস্তিগনা' নিয়ে ইবন কাসীর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: সে নিজের সম্পদে কৃপণ, আর নিজেকে তার রবের মুখাপেক্ষী মনে করে না।"
          },
          {
            "en": "Al-husna is read in several ways, and the commentators name their sources. Ibn Kathir reports Qatadah: the compensation for what is given; and Khusayf: the reward. Ma'arif al-Qur'an gives, from Ibn 'Abbas and ad-Dahhak, the creed there is no god but Allah. On 92:9 Ibn Kathir has the recompense in the abode of the Hereafter. These are held here side by side. For 92:10, easing toward al-'usra, Ibn Kathir gives the path of evil, cites 6:110, and adds in his own words that all of this is in accordance with a preordained decree.",
            "bn": "'আল-হুসনা' শব্দটি একাধিকভাবে পড়া হয়, আর মুফাসসিরগণ সূত্রের নাম বলেন। ইবন কাসীর কাতাদার কথা আনেন: দানের বিনিময়; আর খুসাইফের কথা: সওয়াব। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) ও দাহহাকের সূত্রে বলে: 'লা ইলাহা ইল্লাল্লাহ' কালেমা। ৯২:৯-এ ইবন কাসীর বলেন, আখিরাতের ঘরের প্রতিদান। এখানে সবগুলো মত পাশাপাশি রাখা হলো। ৯২:১০-এ আছে আল-উসরার দিকে সহজ করে দেওয়ার কথা। ইবন কাসীর বলেন, এর মানে মন্দের পথ। তিনি ৬:১১০ উদ্ধৃত করেন, আর নিজের ভাষায় যোগ করেন যে এ সবই পূর্বনির্ধারিত তাকদীর অনুযায়ী।"
          },
          {
            "en": "Ibn Kathir also gives a report through Ibn Jarir from 'Amir ibn 'Abdullah ibn az-Zubayr: Abu Bakr used to free the elderly and the women who accepted Islam in Makkah, and when his father urged him to free strong men instead, he answered, as the narrator recalls it, that he wanted only what is with Allah. 'Amir adds that some of his family told him the verse was revealed about him. It is a report, and 92:7 treats it in its own article. The miser who denies the best is a portrait the verses draw; it licenses nothing against any living person or community.",
            "bn": "ইবন কাসীর ইবন জারীরের সূত্রে আমির ইবন আবদুল্লাহ ইবন যুবাইরের একটি বর্ণনাও আনেন। মক্কায় যারা ইসলাম গ্রহণ করত, তাদের মধ্যে বৃদ্ধ ও নারীদের আবু বকর (রাঃ) মুক্ত করে দিতেন। তাঁর বাবা বললেন, দুর্বলদের বদলে শক্ত-সমর্থ পুরুষদের মুক্ত করলে তারা তোমার পাশে দাঁড়াত। বর্ণনাকারীর স্মৃতিমতো তিনি জবাব দিলেন, তিনি কেবল আল্লাহর কাছে যা আছে তা-ই চান। আমির বলেন, তাঁর পরিবারের কেউ কেউ তাঁকে জানিয়েছেন, আয়াতটি তাঁকে নিয়েই নাজিল হয়েছে। এটি একটি বর্ণনা মাত্র; ৯২:৭-এর আলাদা প্রবন্ধে এর আলোচনা আছে। দানে কৃপণ, উত্তমকে অস্বীকারকারী এই মানুষটি আয়াতের আঁকা একটি ছবি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ ছবি কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Funeral at Baqi' al-Gharqad",
          "bn": "বাকী' আল-গারকাদের এক জানাযায়"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this passage a narration of 'Ali from al-Bukhari. In al-Bukhari's wording (4945), 'Ali narrates: We were in the company of the Prophet (ﷺ) in a funeral procession at Baqi Al-Gharqad. He said, 'There is none of you but has his place written for him in Paradise or in the Hell-Fire.' They said, 'O Allah's Apostle! Shall we depend (on this fact and give up work)?' He said, 'Carry on doing (good deeds), for every body will find it easy to do (what will lead him to his destined place).' Then he recited 92:5 to 92:10.",
            "bn": "ইবন কাসীর এ অংশের সঙ্গে ইমাম বুখারীর সূত্রে আলী (রাঃ)-এর একটি বর্ণনা যুক্ত করেন। বুখারীর শব্দে (৪৯৪৫) আলী (রাঃ) বলেন: আমরা বাকী' আল-গারকাদে এক জানাযায় নবী ﷺ-এর সঙ্গে ছিলাম। তিনি বললেন, 'তোমাদের প্রত্যেকেরই জান্নাতে কিংবা জাহান্নামে ঠিকানা লেখা হয়ে আছে।' তাঁরা বললেন, 'হে আল্লাহর রাসূল, তাহলে কি আমরা এর ওপর ভরসা করে (আমল ছেড়ে) দেব?' তিনি বললেন, 'আমল করে যাও, কারণ প্রত্যেকের জন্য সেটিই সহজ হবে (যা তাকে তার নির্ধারিত ঠিকানায় পৌঁছে দেবে)।' তারপর তিনি ৯২:৫ থেকে ৯২:১০ তিলাওয়াত করলেন।"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and that is the grading given here. Ibn Kathir adds that the other compilers of the Group recorded it too, and he gathers further reports of the same question, from Abu Bakr, 'Umar and Jabir, which the article on 92:7 sets out. His own summary is that Allah rewards those who intend good with success, while whoever intends evil is abandoned. Beside 92:4 the narration leaves the striving in place: asked whether to rely on what is written, the Prophet ﷺ answers, carry on doing.",
            "bn": "ইমাম বুখারী এটিকে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন; এখানে এর মান হিসেবে এটুকুই বলা হলো। ইবন কাসীর জানান, 'জামাআত' নামে পরিচিত অন্য সংকলকরাও এটি বর্ণনা করেছেন। একই প্রশ্ন নিয়ে আবু বকর, উমর ও জাবির (রাঃ)-এর আরও বর্ণনা তিনি একত্র করেন; ৯২:৭-এর প্রবন্ধে সেগুলোর আলোচনা আছে। তাঁর নিজের সারকথা: যে ভালোর নিয়ত করে, আল্লাহ তাকে সফলতা দিয়ে প্রতিদান দেন, আর যে মন্দের নিয়ত করে, তাকে ছেড়ে দেওয়া হয়। ৯২:৪-এর পাশে রাখলে দেখা যায়, বর্ণনাটি চেষ্টাকে সরিয়ে দেয় না। লেখার ওপর ভরসা করার প্রশ্নে নবী ﷺ-এর জবাব: আমল করে যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Sorting the Week's Effort",
          "bn": "সপ্তাহের খাটুনি বাছাই"
        },
        "p": [
          {
            "en": "As-Sa'di's two measures give a reader something to do with this verse tonight. The first is the deed itself: what it was, how much of it, how much energy went into it. Most people can answer that honestly. The second is harder: what was it for? A single week's calendar, sorted by that question, shows which hours went to a goal that fades and which were given to the face of Allah, the Enduring. Two equally tired people can stand on opposite sides of that line.",
            "bn": "সা'দীর দুটি মাপকাঠি পাঠকের হাতে আজ রাতেই করার মতো একটা কাজ তুলে দেয়। প্রথম মাপ আমল নিজেই: কী করলাম, কতটা করলাম, কতটা উদ্যম ঢাললাম। এর জবাব বেশির ভাগ মানুষ সততার সঙ্গেই দিতে পারে। দ্বিতীয় মাপ কঠিন: এটা কিসের জন্য? এক সপ্তাহের ক্যালেন্ডার এই প্রশ্ন দিয়ে বাছাই করলে দেখা যায়, কোন ঘণ্টাগুলো গেছে মিলিয়ে যাওয়া লক্ষ্যের পেছনে, আর কোনগুলো দেওয়া হয়েছে চিরস্থায়ী আল্লাহর চেহারার জন্য। সমান ক্লান্ত দুজন মানুষ এই রেখার দুই পাশে দাঁড়িয়ে থাকতে পারেন।"
          },
          {
            "en": "The surah keeps returning to the question. 92:7 promises ease toward ease to whoever gives, guards himself and affirms the best. 92:11 asks what a man's wealth will do for him when he falls. 92:20 names the motive of the giver: only the face of his Lord, the Most High. Each has its own article. This article asks only for the sorting: before the next week is spent, notice where this week pointed, and turn the next few hours toward what remains.",
            "bn": "সূরাটি বারবার এই প্রশ্নে ফিরে আসে। ৯২:৭ সহজের দিকে সহজ করে দেওয়ার প্রতিশ্রুতি দেয় তাকে, যে দান করে, নিজেকে বাঁচিয়ে চলে আর উত্তমকে সত্য মানে। ৯২:১১ প্রশ্ন করে, মানুষ যখন পতিত হবে, তার সম্পদ তখন তার কী কাজে আসবে। ৯২:২০ দাতার উদ্দেশ্যের নাম বলে দেয়: কেবল তার সুমহান রবের চেহারা। এদের প্রতিটির আলাদা প্রবন্ধ আছে। এই প্রবন্ধ চায় শুধু বাছাইটুকু। পরের সপ্তাহ খরচ হওয়ার আগে খেয়াল করুন, এ সপ্তাহ কোন দিকে গেল। তারপর সামনের কয়েকটি ঘণ্টা ফিরিয়ে দিন সেই দিকে, যা টিকে থাকে।"
          }
        ]
      }
    ]
  },
  "92:5": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs Left Open",
          "bn": "কী দিল, আয়াত বলেনি"
        },
        "p": [
          {
            "en": "Fa-amma man a'ta wa-ttaqa: as for him who gives and guards himself. 92:4 has just said that human strivings are diverse, and here the sorting begins. As-Sa'di introduces the verse by saying that Allah set out those who work and described their deeds. The first person to appear is known by deeds alone. He is given no name, no rank and no stated fortune. We hear that he gave and that he was mindful, and the sentence runs on through 92:6 until its promise arrives in 92:7.",
            "bn": "ফা-আম্মা মান আ'তা ওয়াত্তাকা: অতএব যে দান করে আর নিজেকে বাঁচিয়ে চলে। ৯২:৪ আয়াত এইমাত্র বলেছে, মানুষের চেষ্টা নানামুখী। বাছাই শুরু হলো এখান থেকে। সা'দী আয়াতটির ভূমিকায় বলেন, আল্লাহ আমলকারীদের কথা খুলে বলেছেন আর তাদের আমলের বর্ণনা দিয়েছেন। প্রথম যে মানুষটি সামনে আসে, তাকে চেনা যায় শুধু কাজ দিয়ে। তার নাম নেই, পদমর্যাদার কথা নেই, কত সম্পদ তারও উল্লেখ নেই। জানা গেল সে দিয়েছে, আর তাকওয়া অবলম্বন করেছে। বাক্যটি ৯২:৬ পেরিয়ে চলতে থাকে, প্রতিশ্রুতি আসে ৯২:৭ আয়াতে গিয়ে।"
          },
          {
            "en": "Both verbs leave something unsaid. A'ta does not tell us what he gave, how much, or to whom. Ittaqa does not tell us what he was guarding against. The commentators fill both gaps, and they do not all fill them with the same words. For the gift, some name wealth, some a due owed to Allah, one worship of every kind, one a truthful heart. For the guarding, some name his Lord and some the things his Lord forbade. This article takes the verbs one at a time; the man who withholds has his own at 92:8.",
            "bn": "দুটি ক্রিয়াই কিছু কথা না বলে রেখে দেয়। আ'তা জানায় না সে কী দিল, কতটা দিল, কাকে দিল। ইত্তাকা জানায় না সে কী থেকে বাঁচল। তাফসীরকারেরা দুটো ফাঁকই পূরণ করেন, তবে সবাই একই কথা দিয়ে নয়। দানের বেলায় কেউ বলেন সম্পদ, কেউ আল্লাহর পাওনা হক, একজন বলেন সব ধরনের ইবাদত, একজন বলেন সত্যনিষ্ঠ অন্তর। বেঁচে চলার বেলায় কেউ বলেন তার রবকে, কেউ বলেন রবের নিষেধ করা বিষয়গুলো। এ লেখা ক্রিয়া দুটিকে একে একে ধরবে। যে কৃপণতা করে, তার কথা আছে ৯২:৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Had, or the Surplus",
          "bn": "হাতে যা ছিল, নাকি উদ্বৃত্ত"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss speaks to its hearers directly. Whoever among you, O people, gave in the way of Allah, he says, and gave to those Allah commanded him to give to, from his wealth and from what Allah had granted him of His bounty. The sentence answers several questions together. It names the cause, the way of Allah. It says who receives, those Allah pointed him to. And it says where the gift came from: the man's own wealth, which is described in the same breath as something granted to him.",
            "bn": "তাবারীর নিজের ব্যাখ্যা সরাসরি শ্রোতাদের সঙ্গে কথা বলে। হে মানুষ, তোমাদের মধ্যে যে আল্লাহর পথে দিল, আর আল্লাহ যাদের দিতে আদেশ করেছেন তাদের দিল, নিজের সম্পদ থেকে, আল্লাহ নিজ অনুগ্রহে তাকে যা দান করেছেন তা থেকে। এক বাক্যেই কয়েকটি প্রশ্নের জবাব মেলে। কোন উদ্দেশ্যে? আল্লাহর পথে। কে পাবে? আল্লাহ যাদের দেখিয়ে দিয়েছেন। কোথা থেকে এল? লোকটির নিজের সম্পদ থেকে, আর একই নিঃশ্বাসে তাবারী সেই সম্পদকে বলেন তাকে দেওয়া দান।"
          },
          {
            "en": "He then brings the reports. Two of them reach Ibn 'Abbas through 'Ikrimah, and they differ by a word. In one the man gave ma 'indahu, what he had. In the other he gave min al-fadl, from the surplus. Al-Qurtubi, citing no chain, relays a third wording from Ibn 'Abbas, a single verb: badhala, he gave freely. The first can be heard as the whole of what was in his hand, the second as what remained over. At-Tabari sets both under one heading, says the people of interpretation spoke in line with his gloss, and does not weigh one against the other.",
            "bn": "এরপর তিনি বর্ণনাগুলো আনেন। দুটি বর্ণনা ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছায়, আর দুটির তফাত এক শব্দের। একটিতে লোকটি দিয়েছে মা ইনদাহু, তার কাছে যা ছিল। অন্যটিতে দিয়েছে মিনাল ফাদল, উদ্বৃত্ত থেকে। কুরতুবী সনদ উল্লেখ না করে ইবন আব্বাস (রাঃ) থেকে তৃতীয় একটি ভাষ্য আনেন, একটিমাত্র ক্রিয়া: বাযালা, সে অকাতরে দিয়েছে। প্রথমটি শুনলে মনে হতে পারে হাতে যা ছিল তার সবটা, দ্বিতীয়টি শুনলে যা বাড়তি ছিল সেটুকু। তাবারী দুটোকে এক শিরোনামে রাখেন, বলেন তাফসীরবিদেরা তাঁর ব্যাখ্যার মতোই বলেছেন, আর কোনোটিকে অন্যটির উপরে তোলেন না।"
          },
          {
            "en": "Qatada hears an obligation. In at-Tabari he says the man gave haqq Allah, Allah's due; al-Qurtubi has the same saying with a few more words, Allah's due that was upon him. Ibn Kathir, in the Arabic, stands close to this: he gave what he was commanded to give out. Al-Baghawi says his wealth, in the way of Allah, and al-Muyassar says he spent of his wealth, and neither mentions a due. So in some of these glosses the first gift is a debt being paid, and in others it is simply wealth let go for Allah's sake.",
            "bn": "কাতাদা এখানে শোনেন ফরজের কথা। তাবারীর বর্ণনায় তিনি বলেন, লোকটি দিয়েছে হাক্কাল্লাহ, আল্লাহর হক। কুরতুবীর কাছে একই উক্তিতে আরও কটি শব্দ আছে: আল্লাহর যে হক তার উপর ছিল। আরবি ভাষ্যে ইবন কাসীর এর কাছাকাছি থাকেন: তাকে যা বের করে দিতে আদেশ করা হয়েছিল, সে তা দিয়েছে। বাগাভী বলেন, আল্লাহর পথে নিজের সম্পদ। মুয়াসসার বলে, সে নিজের সম্পদ থেকে ব্যয় করেছে। এ দুজায়গায় পাওনার কথা নেই। তাই কোনো ব্যাখ্যায় প্রথম দানটা আসলে দেনা শোধ, আর কোনোটায় আল্লাহর জন্য ছেড়ে দেওয়া সম্পদ।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Gift Is Not Money",
          "bn": "দান মানেই টাকা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di opens the verb much further. The man gave what he was commanded, he says, and he sorts that into three kinds. There is worship done with wealth: zakat, expiations, maintenance, charity, spending on good causes. There is worship done with the body, such as prayer and fasting. And there is worship made of both together, such as hajj and 'umrah. On this reading a'ta is not only about a purse. Someone with little to spend can still be a giver in this verse, through the prayer he stands for and the fast he keeps.",
            "bn": "সা'দী ক্রিয়াটির অর্থ অনেক দূর পর্যন্ত খুলে দেন। তিনি বলেন, লোকটিকে যা আদেশ করা হয়েছিল সে তা দিয়েছে। সেই আদেশকে তিনি তিনটি ভাগে সাজান। এক, সম্পদের ইবাদত: জাকাত, কাফফারা, ভরণপোষণ, সদকা, ভালো কাজে খরচ। দুই, শরীরের ইবাদত, যেমন নামাজ ও রোজা। তিন, দুটো মিলিয়ে যে ইবাদত, যেমন হজ ও ওমরাহ। এভাবে পড়লে আ'তা শুধু টাকার থলির কথা নয়। যার খরচ করার মতো সামান্যই আছে, সেও এ আয়াতের দাতা হতে পারে, তার আদায় করা নামাজে আর তার রাখা রোজায়।"
          },
          {
            "en": "Al-Qurtubi's note on the verse ends with a gloss that moves the gift inward. Al-Hasan, he reports, says the man gave truthfulness from his heart. Wealth is not mentioned in it at all. Al-Hasan is not shown arguing against those who speak of money, and al-Qurtubi does not answer him. The line just before it is Qatada's, about Allah's due. One saying names something owed, the other a quality of the heart, and no word is added to say which is preferred. The difference about what the verb covers is real, and it is left here as it was found.",
            "bn": "আয়াতটি নিয়ে কুরতুবীর আলোচনা শেষ হয় এমন এক ব্যাখ্যায়, যা দানকে ভেতরের দিকে নিয়ে যায়। তাঁর বর্ণনায় হাসান বলেন, লোকটি দিয়েছে তার অন্তরের সত্যনিষ্ঠা। সেখানে সম্পদের কোনো উল্লেখই নেই। যাঁরা সম্পদের কথা বলেন, হাসানকে তাঁদের বিরুদ্ধে তর্ক করতে দেখা যায় না, কুরতুবীও তাঁর কথার জবাব দেন না। ঠিক আগের কথাটি কাতাদার, আল্লাহর হক নিয়ে। একটি উক্তি বলে পাওনার কথা, অন্যটি অন্তরের একটি গুণের কথা। কোনটি বেশি পছন্দের, সে বিষয়ে একটি শব্দও যোগ করা হয়নি। ক্রিয়াটির অর্থ কতদূর যায়, তা নিয়ে তফাতটা সত্যিকার। এখানে তা যেমন ছিল তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand That Receives",
          "bn": "যে হাতে দান পৌঁছায়"
        },
        "p": [
          {
            "en": "One reading asks a different question: not what he gave, but to whom. Al-Qurtubi relays it from the people of tafsir without naming anyone. He gave to al-mu'sirin, those in hardship. The word belongs to the family of 'usr, hardship, the same family as al-'usra in 92:10, while the promise in 92:7 is made of ease. A reader may notice how the two sit together, though al-Qurtubi does not draw the link himself: someone relieves people in difficulty, and two verses later he is the one being eased.",
            "bn": "একটি পাঠ অন্য প্রশ্ন তোলে। কী দিল নয়, কাকে দিল। কুরতুবী কারও নাম না করে তাফসীরবিদদের কথা হিসেবে এটি আনেন: সে দিয়েছে আল-মু'সিরীনদের, যারা অভাবে-কষ্টে আছে। শব্দটি উসর বা কষ্টের পরিবারের, ৯২:১০ আয়াতের আল-উসরাও একই পরিবারের। অথচ ৯২:৭ আয়াতের প্রতিশ্রুতি সহজের। কুরতুবী নিজে যোগসূত্রটা টানেন না, তবে পাঠকের চোখে মিলটা পড়তে পারে। কেউ কষ্টে থাকা মানুষের ভার হালকা করল, আর দুই আয়াত পরে তার নিজের জন্যই পথ সহজ করা হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi begins his note with a name. He relays from Ibn Mas'ud that the verse means Abu Bakr, and adds that most of the commentators said so. The report told alongside it, about the slaves Abu Bakr freed, is set out in the reflection on 92:7 and is not repeated here; al-Qurtubi gives no grading for either. The wording of the verse stays general. It says man, whoever, and at-Tabari glosses it as whoever among you, O people. The name shows one man who was seen in these words. It does not close them to anyone else.",
            "bn": "কুরতুবীর আলোচনা শুরু হয় একটি নাম দিয়ে। তিনি ইবন মাসউদ (রাঃ) থেকে আনেন, আয়াতটিতে আবু বকর (রাঃ)-কে বোঝানো হয়েছে, আর যোগ করেন, বেশিরভাগ তাফসীরকার এ কথাই বলেছেন। এর সঙ্গে আবু বকর (রাঃ)-এর মুক্ত করা দাসদের যে বর্ণনা আসে, তা আছে ৯২:৭ আয়াতের আলোচনায়, এখানে আর বলা হলো না। কুরতুবী দুটির কোনোটিরই মান উল্লেখ করেননি। আয়াতের শব্দ সাধারণই থাকে। বলা হয়েছে মান, যে-ই হোক, আর তাবারী ব্যাখ্যা করেন: হে মানুষ, তোমাদের মধ্যে যে। নামটি দেখায়, এ কথাগুলোর মধ্যে একজন মানুষকে দেখা গিয়েছিল। তাতে অন্য কারও জন্য দরজা বন্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "His Lord, or What He Forbade",
          "bn": "রবকে ভয়, নাকি হারাম থেকে বাঁচা"
        },
        "p": [
          {
            "en": "The second verb is ittaqa, and here too the answers divide. Both of the reports from Ibn 'Abbas in at-Tabari complete it the same way: he was mindful of his Lord. Al-Baghawi gives the same object, his Lord. Qatada completes it differently: the things Allah made forbidden, which He told people to keep away from. Al-Qurtubi relays almost those very words from Ibn 'Abbas, so his name stands beside both answers, depending on who is relaying him. As-Sa'di agrees with the second: what he was forbidden, prohibited things and sins of every kind.",
            "bn": "দ্বিতীয় ক্রিয়াটি ইত্তাকা, আর এখানেও জবাব দুই দিকে যায়। তাবারীতে ইবন আব্বাস (রাঃ)-এর দুটি বর্ণনাই একইভাবে কথাটা পূর্ণ করে: সে তার রবকে ভয় করেছে। বাগাভীও বলেন, তার রবকে। কাতাদা পূর্ণ করেন অন্যভাবে: আল্লাহর হারাম করা বিষয়গুলো, যা থেকে তিনি নিষেধ করেছেন। কুরতুবী প্রায় হুবহু এ কথাই আনেন ইবন আব্বাস (রাঃ) থেকে। ফলে কে বর্ণনা করছেন তার ভিত্তিতে তাঁর নাম দুই জবাবের পাশেই পাওয়া যায়। সা'দী দ্বিতীয়টির সঙ্গে আছেন: যা তাকে নিষেধ করা হয়েছে, সব রকমের হারাম কাজ ও গুনাহ।"
          },
          {
            "en": "At-Tabari's own sentence holds both together: he was mindful of Allah, and he kept clear of what Allah had forbidden. The first half names whom he has in mind, the second names what he leaves alone because of Him. Ibn Kathir words it by its reach, that he was mindful of Allah in his affairs. Ma'arif al-Qur'an is close to that: such people fear Allah and avoid violating His injunctions in every aspect of life. In these glosses the guarding is not tied to money. It follows the man into everything else he does.",
            "bn": "তাবারীর নিজের বাক্য দুটোকে একসঙ্গে ধরে রাখে: সে আল্লাহকে ভয় করেছে, আর তাঁর হারাম করা বিষয় থেকে দূরে থেকেছে। এক অংশ বলে তার মনে কে আছেন, অন্য অংশ বলে তাঁর কারণে সে কী ছেড়ে দেয়। ইবন কাসীর কথাটা বলেন পরিধি দিয়ে: নিজের সব বিষয়ে সে আল্লাহকে ভয় করেছে। মাআরিফুল কুরআনও এর কাছাকাছি: এমন মানুষ আল্লাহকে ভয় করে আর জীবনের প্রতিটি ক্ষেত্রে তাঁর বিধান লঙ্ঘন এড়িয়ে চলে। এসব ব্যাখ্যায় বেঁচে চলাটা টাকাপয়সার সঙ্গে বাঁধা নয়। মানুষটি আর যা কিছু করে, সবখানেই তা তার সঙ্গে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mindful Inside the Giving",
          "bn": "দানের ভেতরেও আল্লাহর ভয়"
        },
        "p": [
          {
            "en": "Al-Muyassar turns the verb back toward the gift. He spent of his wealth, it says, and feared Allah in that, fi dhalika. With those words the guarding is no longer a second item on a list. It describes how the first was done. Where Ibn Kathir sees mindfulness across a man's affairs, al-Muyassar sees it inside the act of spending. The difference is a matter of scope, and the verse's short wording leaves room for both. On the narrower reading, giving alone does not finish the description; the giver has to be mindful of Allah while his hand is open.",
            "bn": "মুয়াসসার ক্রিয়াটিকে আবার দানের দিকে ফিরিয়ে আনে। সেখানে আছে, সে নিজের সম্পদ থেকে ব্যয় করেছে আর তাতে আল্লাহকে ভয় করেছে, ফী যালিকা। এই কথাটুকুতে বেঁচে চলা আর তালিকার আলাদা দ্বিতীয় বিষয় থাকে না। প্রথম কাজটা কীভাবে হলো, তা-ই বলে দেয়। ইবন কাসীর যেখানে মানুষের সব বিষয়ে আল্লাহভীতি দেখেন, মুয়াসসার দেখে খরচ করার কাজটার ভেতরে। তফাতটা পরিধির, আর আয়াতের ছোট বাক্যে দুটোরই জায়গা আছে। সংকীর্ণ পাঠে শুধু দান করলেই বর্ণনা পূর্ণ হয় না। হাত যখন খোলা, তখনও দাতার মনে আল্লাহর ভয় থাকতে হয়।"
          },
          {
            "en": "A general narration brings the same two ideas together. It was not said about this verse, and none of the commentaries read here cites it at this point. Al-Bukhari (1417) records it from 'Adi ibn Hatim, and its wording is in the reflection on 99:7. The gist is that people should shield themselves from the Fire, even by charity as small as half a date. The command in its Arabic is ittaqu, from the same verb as ittaqa here; that link is this article's own remark, not a commentator's. In the verse a man gives and guards himself; in the narration the small gift is itself a way of guarding.",
            "bn": "একটি সাধারণ হাদিসে এই দুটি ভাব একসঙ্গে আসে। হাদিসটি এ আয়াত নিয়ে বলা নয়, আর এখানে পড়া কোনো তাফসীর এ জায়গায় তা আনেনি। বুখারী (১৪১৭) এটি আদী ইবন হাতিম (রাঃ) থেকে বর্ণনা করেন, এর ভাষ্য আছে ৯৯:৭ আয়াতের আলোচনায়। মূল কথা হলো, মানুষ যেন জাহান্নাম থেকে নিজেকে বাঁচায়, আধখানা খেজুরের মতো ছোট সদকা দিয়ে হলেও। আরবিতে আদেশটি ইত্তাকু, এখানকার ইত্তাকা যে ক্রিয়া, সেটিও তা-ই। এই মিলটি এ লেখার নিজের লক্ষ করা, কোনো তাফসীরকারের কথা নয়। আয়াতে মানুষটি দান করে আর নিজেকে বাঁচায়। হাদিসে ছোট্ট দানটাই নিজেকে বাঁচানোর উপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Deeds Named Before Belief",
          "bn": "ঈমানের আগে দুটি কাজ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an counts three qualities in the successful group: they give in the cause of Allah, they fear Allah, and they believe in the best word, which is 92:6. Then it raises a question about the order. Faith is the essence of all actions and comes first in rank, so why is it mentioned last? Its answer is marked with the word probably. The theme here is exertion, efforts and actions, while faith belongs to the heart and is not generally counted among the things people call work.",
            "bn": "মাআরিফুল কুরআন সফল দলের তিনটি গুণ গোনে: তারা আল্লাহর পথে দান করে, আল্লাহকে ভয় করে, আর উত্তম বাণীতে বিশ্বাস রাখে, যা আছে ৯২:৬ আয়াতে। তারপর ক্রম নিয়ে একটি প্রশ্ন তোলে। ঈমান সব আমলের প্রাণ, মর্যাদায় তার স্থান সবার আগে। তাহলে তার কথা শেষে এল কেন? জবাবটা দেওয়া হয়েছে 'সম্ভবত' শব্দটি রেখে। এখানকার প্রসঙ্গ পরিশ্রম, চেষ্টা আর কাজ। ঈমান অন্তরের বিষয়, মানুষ সাধারণত একে খাটুনির মধ্যে গোনে না।"
          },
          {
            "en": "That answer fits the place where the verse stands, straight after a sentence about striving. It also guards against a wrong turn. To be named first is not to rank first, and Ma'arif says so in plain terms. Nor does 92:5 finish the description by itself: the sentence carries on into 92:6, and only then does the promise come. Al-Muyassar explains the three verses in one unbroken sentence, the spending, the fear of Allah and the belief together. What the best means, and what the easing is, belong to the reflections on 92:4 and 92:7.",
            "bn": "আয়াতটি যেখানে আছে, জবাবটা সেখানে মানায়। ঠিক আগের বাক্যটিই তো ছিল চেষ্টা নিয়ে। এতে একটা ভুল পথও বন্ধ হয়। আগে নাম আসা মানে মর্যাদায় আগে থাকা নয়, মাআরিফ তা স্পষ্ট করেই বলে। ৯২:৫ একা বর্ণনাটা শেষও করে না। বাক্য গড়িয়ে যায় ৯২:৬ আয়াতে, প্রতিশ্রুতি আসে তারও পরে। মুয়াসসার তিনটি আয়াতের ব্যাখ্যা দেয় একটানা এক বাক্যে: ব্যয়, আল্লাহর ভয় আর বিশ্বাস, সব একসঙ্গে। উত্তম বলতে কী বোঝায় আর সহজ করে দেওয়াটা কী, সে কথা আছে ৯২:৪ ও ৯২:৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Angels Ask Each Morning",
          "bn": "প্রতি ভোরে ফেরেশতারা যা চান"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets a hadith from Sahih Muslim in his note on this verse. It is from Abu Hurayra, and Muslim records it as number 1010: each morning two angels come down, one asking Allah to replace what the giver spends, the other asking for loss for the one who withholds. The full wording is in the reflection on 34:39, and in Muslim's text it does not mention this verse. Al-Qurtubi brings it just after a gloss on 92:6 from Ibn 'Abbas, that the man believed Allah would replace what he gave. Gloss and prayer share one word, khalaf, a replacement.",
            "bn": "এ আয়াতের আলোচনায় কুরতুবী সহীহ মুসলিমের একটি হাদিস আনেন। বর্ণনাকারী আবু হুরাইরা (রাঃ), মুসলিমে এর নম্বর ১০১০। প্রতি ভোরে দুজন ফেরেশতা নামেন। একজন আল্লাহর কাছে চান, দাতা যা খরচ করে তার বদলা যেন সে পায়। অন্যজন চান, যে আটকে রাখে তার যেন ক্ষতি হয়। পুরো ভাষ্য আছে ৩৪:৩৯ আয়াতের আলোচনায়, আর মুসলিমের বর্ণনায় এ আয়াতের উল্লেখ নেই। কুরতুবী হাদিসটি আনেন ৯২:৬ নিয়ে ইবন আব্বাস (রাঃ)-এর একটি ব্যাখ্যার ঠিক পরে: লোকটি বিশ্বাস করেছিল, সে যা দিল আল্লাহ তার বদলা দেবেন। ব্যাখ্যা আর দোয়া, দুটোতেই একটি শব্দ: খালাফ, অর্থাৎ বদলা।"
          },
          {
            "en": "He then adds a second report on a similar subject, from Abu ad-Darda', which links the sending down of these verses to it. He names no collection for it and gives no grading, so it is only mentioned here, and nothing in this article rests on it. The hadith in Muslim needs no such link to be useful beside the verse. The one who gives and the one who withholds stand opposite each other in both, and in the hadith that contrast returns with every morning.",
            "bn": "এরপর তিনি কাছাকাছি বিষয়ে আবুদ দারদা (রাঃ) থেকে দ্বিতীয় একটি বর্ণনা যোগ করেন, যা এ আয়াতগুলো নাজিল হওয়াকে তার সঙ্গে জুড়ে দেয়। তিনি এর কোনো সংকলনের নাম দেননি, মানও জানাননি। তাই এখানে শুধু উল্লেখটুকু থাকল, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। মুসলিমের হাদিসটি আয়াতের পাশে রেখে পড়তে এমন যোগসূত্র লাগে না। দাতা আর যে আটকে রাখে, দুজন সেখানেও মুখোমুখি, এখানেও। আর হাদিসে সেই বৈপরীত্য ফিরে আসে প্রতিটি ভোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Open Hand, Watchful Heart",
          "bn": "খোলা হাত, সজাগ মন"
        },
        "p": [
          {
            "en": "The readings can be carried home as a short list. From Qatada: is there a due of Allah's on me that is still unpaid? From the report about the surplus: what is left over this month, and where is it going? From as-Sa'di: which worship of the body have I been holding back? From al-Hasan: was there truth in my heart when I gave? From al-Muyassar: did I fear Allah in the giving itself? Nobody needs to settle which reading is best before acting on the one that stings.",
            "bn": "পাঠগুলো ছোট একটা তালিকা করে ঘরে নিয়ে যাওয়া যায়। কাতাদার কথা থেকে: আমার উপর আল্লাহর কোনো হক কি এখনো বাকি? উদ্বৃত্তের বর্ণনা থেকে: এ মাসে কী বাড়তি থাকল, আর তা যাচ্ছে কোথায়? সা'দীর কথা থেকে: শরীরের কোন ইবাদত আমি আটকে রেখেছি? হাসানের কথা থেকে: যখন দিলাম, অন্তরে কি সত্য ছিল? মুয়াসসার থেকে: দেওয়ার সময়টাতেও কি আল্লাহকে ভয় করেছি? কোন পাঠ সবচেয়ে ভালো, তার মীমাংসা আগে করতে হবে না। যেটা মনে বিঁধে, সেটা দিয়েই শুরু করা যায়।"
          },
          {
            "en": "One limit belongs with the list. The verse describes a giver; it does not appoint anyone to measure other people's giving. How much a neighbour gave, whether they gave at all, and what was in their heart are not questions these four words hand to us, and they license no verdict on any living person or community. Someone who seems to give nothing may be giving in a way that nobody sees. The two verbs are most useful turned on oneself, together: the hand, and then what guards it.",
            "bn": "তালিকার সঙ্গে একটা সীমার কথাও থাকা দরকার। আয়াতটি একজন দাতার বর্ণনা দেয়, অন্যের দান মাপার দায়িত্ব কাউকে দেয় না। প্রতিবেশী কতটা দিল, আদৌ দিল কি না, তার অন্তরে কী ছিল, এই চারটি শব্দ সেসব প্রশ্ন আমাদের হাতে তুলে দেয়নি। কোনো জীবিত মানুষ বা সম্প্রদায়ের ব্যাপারে রায় দেওয়ার অনুমতিও এতে নেই। যাকে দেখে মনে হয় কিছুই দেয় না, সে হয়তো এমনভাবে দিচ্ছে যা কারও চোখে পড়ে না। ক্রিয়া দুটি সবচেয়ে কাজে লাগে একসঙ্গে নিজের দিকে ফেরালে: আগে হাত, তারপর যা সেই হাতকে সামলে রাখে।"
          }
        ]
      }
    ]
  },
  "92:6": {
    "sections": [
      {
        "h": {
          "en": "What the Giver Holds True",
          "bn": "দাতা যা সত্য বলে মানে"
        },
        "p": [
          {
            "en": "Wa-saddaqa bil-husna: and holds the best to be true. Two Arabic words finish the portrait begun in 92:5. There the man gave and guarded himself, and the reflection on that verse follows both deeds. Here we are told what he is sure of. After this comes the promise of 92:7, that he will be eased toward ease. An open hand, then watchfulness, then a conviction: all three are named before the promise arrives.",
            "bn": "ওয়া সাদ্দাকা বিল-হুসনা: আর যা সবচেয়ে উত্তম, তাকে সত্য বলে মানে। ৯২:৫ আয়াতে যে মানুষটির ছবি আঁকা শুরু হয়েছিল, আরবি দুটি শব্দে তা শেষ হলো। সেখানে সে দান করেছে আর নিজেকে বাঁচিয়ে চলেছে। সেই দুই কাজের কথা আছে ওই আয়াতের আলোচনায়। এখানে জানা গেল, তার মনে কোন কথাটা পাকা। এরপর ৯২:৭ আয়াতের ওয়াদা: তার জন্য সহজ পথ সহজ করে দেওয়া হবে। প্রথমে খোলা হাত, তারপর সাবধানতা, এখন বিশ্বাস। তিনটির নাম নেওয়া শেষ হলে তবেই ওয়াদাটা আসে।"
          },
          {
            "en": "The word al-husna, the best, stands alone. No noun beside it says the best of what. Elsewhere in the Qur'an it is often explained as Paradise, and the reflections on 10:26 and 13:18 follow it there. In this verse the early commentators gave different answers. At-Tabari opens his note by saying that the people of interpretation differed over its meaning, and he sets out four views with the reports behind each. Al-Qurtubi and al-Baghawi pass on the same four, and some commentaries add others.",
            "bn": "আল-হুসনা, সবচেয়ে উত্তম, শব্দটি একাই দাঁড়িয়ে আছে। কিসের মধ্যে উত্তম, পাশে এমন কোনো শব্দ নেই যা তা বলে দেয়। কুরআনের অন্য জায়গায় প্রায়ই এর ব্যাখ্যা করা হয় জান্নাত বলে, ১০:২৬ ও ১৩:১৮ আয়াতের আলোচনায় তা এসেছে। এই আয়াতে প্রথম যুগের তাফসীরকারেরা এক জবাব দেননি। তাবারী শুরুতেই বলেন, এর অর্থ নিয়ে ব্যাখ্যাকারদের মতভেদ আছে। এরপর তিনি চারটি মত সাজান, প্রতিটির সঙ্গে তার বর্ণনাগুলো। কুরতুবী ও বাগাভীও সেই চারটি মত এনেছেন, আর কোনো কোনো তাফসীরে আরও কিছু মত যোগ হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain It Will Be Replaced",
          "bn": "বদলা আসবেই, এই ভরসা"
        },
        "p": [
          {
            "en": "The first view is al-khalaf, the replacement. The man holds it true, at-Tabari explains, that Allah will give him something in place of the wealth he gave where Allah commanded him to give. Most of the reports under this heading go back to Ibn 'Abbas (RA), several of them through 'Ikrima. In one, through Abu Salih, the verb itself changes: ayqana bil-khalaf, he was certain of the replacement. 'Ikrima's own wording in one report is plainer still: that Allah will replace it for him.",
            "bn": "প্রথম মত হলো আল-খালাফ, মানে বদলা, যা দেওয়া হলো তার জায়গায় অন্য কিছু। তাবারী বুঝিয়ে বলেন, আল্লাহ যেখানে দিতে বলেছেন সেখানে সে সম্পদ দিয়েছে, আর সত্য বলে মেনেছে যে আল্লাহ এর বদলে তাকে কিছু দেবেন। এই শিরোনামের বেশির ভাগ বর্ণনা পৌঁছায় ইবন আব্বাস (রাঃ) পর্যন্ত, কয়েকটি ইকরিমার সূত্রে। আবু সালিহের সূত্রে আসা একটি বর্ণনায় ক্রিয়াটাই বদলে যায়: আইকানা বিল-খালাফ, বদলা যে আসবে তাতে সে নিশ্চিত ছিল। এক বর্ণনায় ইকরিমার নিজের কথা আরও সোজা: আল্লাহ তাকে এর বদলা দেবেন।"
          },
          {
            "en": "Others are named beside him. At-Tabari has one report of it from Mujahid, al-Qurtubi relays it from al-Hasan, and Ibn Kathir's list includes Abu Salih and Zayd ibn Aslam. Al-Baghawi, bringing it under the words it is said, spells out the state of mind: he was certain that Allah would replace it for him. None of these glosses says what form the replacement takes, or when it comes. That question belongs to 34:39, where the Qur'an states the promise openly, and the reflection there sets out the answers.",
            "bn": "তাঁর পাশে আরও কয়েকজনের নাম আছে। তাবারী মুজাহিদ থেকে এমন একটি বর্ণনা এনেছেন, কুরতুবী এনেছেন আল-হাসান থেকে। ইবন কাসীরের তালিকায় আছেন আবু সালিহ ও যায়দ ইবন আসলামও। বাগাভী মতটি আনেন 'বলা হয়' কথাটি দিয়ে, আর মনের অবস্থাটা খুলে বলেন: সে নিশ্চিত ছিল যে আল্লাহ তাকে এর বদলা দেবেন। বদলাটা কী রূপে আসবে, কখন আসবে, এসব ব্যাখ্যার কোনোটিই তা বলে না। সে প্রশ্ন ৩৪:৩৯ আয়াতের, যেখানে কুরআন ওয়াদাটা স্পষ্ট করে বলেছে। জবাবগুলো সেখানকার আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Testimony Inside the Word",
          "bn": "শব্দটির ভেতরে কালিমা"
        },
        "p": [
          {
            "en": "The second view hears the testimony of faith. Abu 'Abd ar-Rahman as-Sulami and ad-Dahhak both say he held true la ilaha illa Allah, there is no god but Allah. At-Tabari heads their reports with the words that Allah is One and has no partner, and he carries the same from Ibn 'Abbas (RA) by another chain. Ma'arif al-Qur'an takes this view, calling al-husna the best word and naming Ibn 'Abbas and ad-Dahhak for it.",
            "bn": "দ্বিতীয় মতে শব্দটি ঈমানের সাক্ষ্য। আবু আবদুর রহমান আস-সুলামী ও দাহহাক দুজনেই বলেন, সে সত্য বলে মেনেছে লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই। তাবারী তাঁদের বর্ণনার শিরোনাম দেন এভাবে: আল্লাহ এক, তাঁর কোনো শরিক নেই। একই কথা তিনি আরেক সনদে ইবন আব্বাস (রাঃ) থেকেও এনেছেন। মাআরিফুল কুরআন এই মতটিই নেয়। সেখানে আল-হুসনা মানে উত্তম কালিমা, আর নাম নেওয়া হয় ইবন আব্বাস ও দাহহাকের।"
          },
          {
            "en": "As-Sa'di and al-Muyassar choose it as well, and both let the testimony open outward. The man affirms la ilaha illa Allah, what it points to, and the recompense that follows from it. As-Sa'di describes what it points to as all the beliefs of the religion, and he places the recompense in the Hereafter. So in these two notes the creed and its reward are named together. Whoever reads the word as the testimony has not thereby left the reward out of it.",
            "bn": "সা'দী ও মুয়াসসারও এই মতটি বেছে নেন, আর দুজনেই কালিমার অর্থকে আরও মেলে ধরেন। লোকটি সত্য বলে মানে লা ইলাহা ইল্লাল্লাহকে, এ কালিমা যা কিছুর দিকে নিয়ে যায় তাকে, আর এর ফলে যে প্রতিদান আসে তাকেও। কালিমা কিসের দিকে নিয়ে যায়? সা'দীর ভাষায়, দ্বীনের সব আকীদার দিকে। আর প্রতিদানকে তিনি রাখেন আখিরাতে। এই দুই ব্যাখ্যায় আকীদা আর তার পুরস্কার এসেছে পাশাপাশি। তাই শব্দটিকে কালিমা বলে পড়লেও পুরস্কারের কথা বাদ পড়ে যায় না।"
          },
          {
            "en": "Ma'arif al-Qur'an adds that faith belongs to the heart: it is there that a person accepts and confirms Allah and His Messenger ﷺ, and the testimony is then spoken. That throws light on the verb. People may see a gift being handed over, and they may notice a man keeping away from what is forbidden. Saddaqa, he held it true, names the part that no onlooker can see. The reflection on 92:5 gives Ma'arif's thoughts on why it is mentioned last.",
            "bn": "মাআরিফুল কুরআন আরও বলে, ঈমান অন্তরের বিষয়। মানুষ সেখানেই আল্লাহ ও তাঁর রাসূল ﷺ-কে গ্রহণ করে, সত্য বলে মেনে নেয়, তারপর মুখে সাক্ষ্য দেয়। এতে ক্রিয়াটির উপর আলো পড়ে। দান হাতবদল হতে লোকে দেখতে পারে। কেউ হারাম থেকে দূরে থাকছে, সেটাও হয়তো চোখে পড়ে। কিন্তু সাদ্দাকা, সে সত্য বলে মেনেছে, এই অংশটা বাইরে থেকে কারও দেখার উপায় নেই। কেন এটি সবার শেষে এল, তা নিয়ে মাআরিফের ভাবনা আছে ৯২:৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Garden, Qatada's Promise",
          "bn": "মুজাহিদের জান্নাত, কাতাদার ওয়াদা"
        },
        "p": [
          {
            "en": "The third view is the Garden. At-Tabari relates it from Mujahid by three chains, and al-Qurtubi and al-Baghawi give the proof that goes with it, 10:26: for those who did good is al-husna, and more. Al-Baghawi says outright that al-husna in that verse means the Garden. On this view the man in 92:6 holds true, while he is still giving, the very thing that the people of 10:26 are promised for their good.",
            "bn": "তৃতীয় মত জান্নাত। তাবারী তিনটি সনদে এটি মুজাহিদ থেকে এনেছেন। এর সঙ্গে যে দলিল চলে, কুরতুবী ও বাগাভী তা উল্লেখ করেন: ১০:২৬ আয়াত, যারা ভালো কাজ করেছে তাদের জন্য আছে আল-হুসনা, আর তারও বেশি। বাগাভী সোজাসুজি বলেন, ওই আয়াতে আল-হুসনা মানে জান্নাত। এই মতে ১০:২৬ আয়াতের মানুষদের ভালো কাজের জন্য যে জিনিসের ওয়াদা, ৯২:৬ আয়াতের মানুষটি দান করতে করতেই তাকে সত্য বলে মানে।"
          },
          {
            "en": "The fourth is Qatada's. He says the man held true what Allah has promised, maw'ud Allah, and at-Tabari has him adding that he acted on that promise. In a second report he says the believer held true Allah's good promise. Al-Qurtubi and al-Baghawi word it as Allah's promise to reward him, and al-Baghawi names Muqatil and al-Kalbi beside Qatada. Ibn Kathir gives Qatada's view as the recompense for that giving, and has Khusayf say it in a single word, the reward.",
            "bn": "চতুর্থ মত কাতাদার। তিনি বলেন, লোকটি সত্য বলে মেনেছে মাওঊদুল্লাহকে, মানে আল্লাহ যা ওয়াদা করেছেন তাকে। তাবারীর বর্ণনায় তিনি আরও বলেন, সেই ওয়াদা ধরে সে কাজও করেছে। দ্বিতীয় এক বর্ণনায় তাঁর কথা: মুমিন আল্লাহর সুন্দর ওয়াদাকে সত্য বলে মেনেছে। কুরতুবী ও বাগাভীর ভাষায় এটি তাকে সওয়াব দেওয়ার ওয়াদা, আর বাগাভী কাতাদার পাশে মুকাতিল ও কালবীর নামও নেন। ইবন কাসীর কাতাদার মতটি আনেন ওই দানের প্রতিদান হিসেবে। খুসাইফের মুখে তা এক শব্দে: সওয়াব।"
          }
        ]
      },
      {
        "h": {
          "en": "Names on More Than One Side",
          "bn": "এক নাম, একাধিক মত"
        },
        "p": [
          {
            "en": "Ibn Kathir keeps some further readings. In another report 'Ikrima says the man held true what Allah had blessed him with. Zayd ibn Aslam says the prayer, the zakat and the fast, and once he added the charity of al-fitr. These move the word away from a reward still to come. In the first, al-husna is a favour the man has already been given. In the second it is worship laid upon him, which he accepts as true.",
            "bn": "ইবন কাসীর আরও কয়েকটি মত ধরে রেখেছেন। আরেক বর্ণনায় ইকরিমা বলেন, আল্লাহ তাকে যে নিয়ামত দিয়েছেন, সে তাকেই সত্য বলে মেনেছে। যায়দ ইবন আসলাম বলেন নামায, যাকাত ও রোজার কথা, আর একবার তিনি সদকাতুল ফিতরও যোগ করেন। এসব মতে শব্দটি আর সামনে আসবে এমন পুরস্কারের কথা বলে না। প্রথমটিতে আল-হুসনা এমন নিয়ামত, যা লোকটি আগেই পেয়ে গেছে। দ্বিতীয়টিতে তা সেই ইবাদত, যার দায়িত্ব তার উপর দেওয়া হয়েছে আর সে সত্য বলে মেনে নিয়েছে।"
          },
          {
            "en": "Notice how often a name comes back. Ibn 'Abbas (RA) is reported for the replacement and for the testimony. Mujahid is reported for the replacement and for the Garden, and al-Qurtubi, on 92:9, has la ilaha illa Allah from him too. 'Ikrima and Zayd ibn Aslam stand in two places each. Our own thought about this, and not a commentator's, is that these answers need not shut one another out, since a wide word can be explained by a single sense at a time.",
            "bn": "খেয়াল করুন, একই নাম কতবার ফিরে আসে। ইবন আব্বাস (রাঃ)-এর নামে বদলার মত যেমন আছে, কালিমার মতও আছে। মুজাহিদের নামে আছে বদলা আর জান্নাত, আবার ৯২:৯ আয়াতে কুরতুবী তাঁর থেকে লা ইলাহা ইল্লাল্লাহও এনেছেন। ইকরিমা ও যায়দ ইবন আসলামের নামও দুই জায়গায়। এ নিয়ে আমাদের নিজেদের একটা ভাবনা আছে, কোনো তাফসীরকারের কথা নয়: একটা জবাব ঠিক হলে অন্যটা বাতিল, এমন হওয়া জরুরি নয়। যে শব্দের অর্থ চওড়া, তাকে একেকবার একেকটা দিক ধরে বোঝানো যায়।"
          },
          {
            "en": "Ibn Kathir also relays, from Ibn Abi Hatim, a report in which Ubayy ibn Ka'b (RA) asks the Prophet ﷺ about this very word. One link in its chain has no name, only the description of someone who heard it from the man before him, and Ibn Kathir adds no grading. For that reason its answer is not quoted here, and nothing in this reflection is built on it. The views above stand on the other reports the commentators give.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরেকটি বর্ণনা এনেছেন, যেখানে উবাই ইবন কা'ব (রাঃ) নবী ﷺ-কে ঠিক এই শব্দটি নিয়েই জিজ্ঞেস করেন। সনদের এক জায়গায় কোনো নাম নেই, শুধু বলা আছে এমন একজন যিনি তাঁর আগের জনের কাছে শুনেছেন। ইবন কাসীর বর্ণনাটির কোনো মানও জানাননি। তাই জবাবটি এখানে তুলে দেওয়া হলো না, আর এই লেখার কোনো কথা এর উপর দাঁড়িয়েও নেই। উপরের মতগুলোর ভিত্তি তাফসীরকারদের আনা অন্য বর্ণনাগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Why At-Tabari Chose One",
          "bn": "তাবারী কেন একটিকে বাছলেন"
        },
        "p": [
          {
            "en": "At-Tabari does weigh the views, and he prefers the first. What is closest to the apparent sense of the revelation, he says, and most correct in his view, is that the man held true that Allah would replace what he spent. His reason is the passage itself. Just before this, Allah mentioned someone who spends, seeking by his spending a replacement for it. The most fitting thing to follow is news of that man's trust in Allah's promise to replace it, since he spent in the way Allah is pleased with.",
            "bn": "তাবারী মতগুলো ওজন করে দেখেন, আর তাঁর পছন্দ প্রথমটি। তিনি বলেন, আয়াতের প্রকাশ্য অর্থের সবচেয়ে কাছে আর তাঁর কাছে সবচেয়ে সঠিক কথা হলো, লোকটি সত্য বলে মেনেছে যে আল্লাহ তার খরচের বদলা দেবেন। কারণটা তিনি খুঁজে পান এই কথার ধারাতেই। ঠিক আগে আল্লাহ এমন একজনের কথা বলেছেন, যে খরচ করে আর সেই খরচের বিনিময়ে বদলা চায়। তাই এর পরে সবচেয়ে মানানসই হলো এই খবর যে, বদলা দেওয়ার যে ওয়াদা আল্লাহ করেছেন, সে তা সত্য বলে মেনেছে। কেননা সে খরচ করেছে আল্লাহ যেভাবে খুশি হন সেভাবে।"
          },
          {
            "en": "He adds that a report from the Prophet ﷺ has come in line with this, and he brings one from Abu ad-Darda' (RA) about two angels who call out, which ties these verses to it. He gives it no grading, so it is only mentioned here. A narration on a similar subject, which al-Bukhari and Muslim both record and which does not mention this passage, is in the reflections on 34:39 and 36:47.",
            "bn": "তিনি আরও বলেন, নবী ﷺ থেকেও এর সঙ্গে মেলে এমন বর্ণনা এসেছে। এরপর তিনি আবুদ দারদা (রাঃ) থেকে একটি বর্ণনা আনেন, যাতে দুজন ফেরেশতার ডেকে বলার কথা আছে আর এই আয়াতগুলোকে তার সঙ্গে জোড়া হয়েছে। তিনি এর কোনো মান জানাননি, তাই এখানে শুধু উল্লেখটুকুই থাকল। কাছাকাছি বিষয়ে আরেকটি হাদীস বুখারী ও মুসলিম দুজনেই এনেছেন, তাতে এই আয়াতগুলোর উল্লেখ নেই। সেটি আছে ৩৪:৩৯ ও ৩৬:৪৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi takes another road. He lists the views, notes at-Tabari's choice, and then says that all of them are close in meaning, because all of them go back to the reward, which is the Garden. At-Tabari asks which sense suits a giver best; al-Qurtubi looks for the place where the senses meet. These are two different judgements, and both are kept here as they stand.",
            "bn": "কুরতুবী অন্য পথে হাঁটেন। তিনি মতগুলো একে একে বলেন, তাবারী কোনটি বেছেছেন তা জানান, তারপর বলেন, সবগুলোর অর্থ কাছাকাছি। কারণ সবই গিয়ে মেলে সওয়াবে, আর সেই সওয়াব হলো জান্নাত। তাবারীর প্রশ্ন, দাতার সঙ্গে কোন অর্থটি সবচেয়ে মানায়? কুরতুবী খোঁজেন অর্থগুলো কোথায় গিয়ে মেলে। দুটি আলাদা সিদ্ধান্ত, আর দুটিই এখানে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Deeds and a Goat",
          "bn": "চল্লিশ আমল আর একটি ছাগল"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings the following narration to this verse; it is a general one. Al-Bukhari records in his Sahih (2631), from 'Abdullah ibn 'Amr (RA), that the Messenger of Allah ﷺ said: \"There are forty deeds, the highest of them the loan of a she-goat for her milk. No one does any one of them, hoping for its reward and holding true what is promised for it, but Allah brings him into the Garden by it.\" (our translation)",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই পরের হাদীসটি এই আয়াতের সঙ্গে আনেনি, এটি সাধারণ এক হাদীস। বুখারী তাঁর সহীহ গ্রন্থে (২৬৩১) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"চল্লিশটি আমল আছে, তার মধ্যে সবচেয়ে উঁচু হলো দুধ খাওয়ার জন্য কাউকে ছাগী ধার দেওয়া। যে কেউ এর যেকোনো একটি আমল করবে সওয়াবের আশায় এবং এর জন্য যা ওয়াদা করা হয়েছে তাকে সত্য জেনে, আল্লাহ তাকে এর বিনিময়ে জান্নাতে প্রবেশ করাবেন।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Two of its Arabic words meet this verse and its commentary. Tasdiq, holding true, belongs with the verb saddaqa in 92:6, and maw'ud, what is promised, is the word Qatada used to explain al-husna. The link is ours and not a commentator's. In the narration the deed may be small, and what stands behind it is named along with it: the person hopes, and he holds the promise true. The verse has the same two sides in its own order, the giving first and then the conviction.",
            "bn": "হাদীসের দুটি আরবি শব্দ এই আয়াত আর তার তাফসীরের সঙ্গে মিলে যায়। তাসদীক, সত্য বলে মানা, ৯২:৬ আয়াতের সাদ্দাকা ক্রিয়ারই আপন শব্দ। আর মাওঊদ, যা ওয়াদা করা হয়েছে, এ শব্দ দিয়েই কাতাদা আল-হুসনার ব্যাখ্যা করেছিলেন। মিলটা আমাদের চোখে পড়া, কোনো তাফসীরকারের কথা নয়। হাদীসে আমলটা ছোট হতে পারে, কিন্তু তার পেছনে কী আছে তাও সঙ্গে সঙ্গে বলা হয়েছে: মানুষটি আশা রাখে, আর ওয়াদাকে সত্য বলে মানে। আয়াতেও এই দুই দিক আছে, তার নিজের ক্রমে: আগে দান, তারপর বিশ্বাস।"
          },
          {
            "en": "Hassan, one of its narrators, says that they tried to count the deeds below the loan of the goat. They named returning a greeting, praying for someone who sneezes, clearing harm from the road and the like, and they could not reach fifteen. He does not say what the rest were. That leaves a reader free to look for such deeds in ordinary places, and to do the next one with the promise in mind and not only out of habit.",
            "bn": "হাদীসটির একজন বর্ণনাকারী হাসসান জানান, ছাগী ধার দেওয়ার নিচে আর কী কী আমল আছে, তাঁরা তা গুনতে চেষ্টা করেছিলেন। সালামের জবাব দেওয়া, কেউ হাঁচি দিলে তার জন্য দোয়া করা, পথ থেকে কষ্টের জিনিস সরানো, এমন কিছু নাম এল, কিন্তু পনেরো পর্যন্তও পৌঁছানো গেল না। বাকিগুলো কী, তিনি বলেননি। পাঠকের জন্য তাই সুযোগ থেকে গেল: রোজকার জীবনেই এমন আমল খুঁজে দেখা, আর পরেরটা শুধু অভ্যাসে নয়, ওয়াদার কথা মনে রেখে করা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Word, Denied",
          "bn": "একই শব্দ, এবার অস্বীকার"
        },
        "p": [
          {
            "en": "The word comes back in 92:9 with the opposite verb: and he denies the best. At-Tabari says the commentators differed there much as they differed here, and he keeps to his choice: that man denied the replacement. Ibn Kathir explains it as the recompense in the Hereafter, and as-Sa'di as the good beliefs that Allah obliged His servants to hold true. So the two men of this passage differ in what their hands do and also in what each was sure of. The man who withholds has his own reflection at 92:8.",
            "bn": "৯২:৯ আয়াতে শব্দটি ফিরে আসে উল্টো ক্রিয়ার সঙ্গে: আর সে সবচেয়ে উত্তমকে মিথ্যা বলে। তাবারী বলেন, এখানে যেমন মতভেদ, সেখানেও প্রায় তেমনই। নিজের পছন্দে তিনি অটল থাকেন: সেই লোক বদলাকে মিথ্যা বলেছে। ইবন কাসীরের ব্যাখ্যায় তা আখিরাতের প্রতিদান। সা'দীর ব্যাখ্যায় সেই সুন্দর আকীদাগুলো, আল্লাহ বান্দাদের উপর যা সত্য বলে মানা আবশ্যক করেছেন। তাহলে এই দুই মানুষের তফাত শুধু হাতের কাজে নয়, কে কোন কথায় নিশ্চিত ছিল তাতেও। যে কৃপণতা করে, তার কথা আছে ৯২:৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tabari also mentions that the passage was said to have come down about Abu Bakr (RA), and he gives a report of Abu Bakr's answer when his father questioned his freeing of weak slaves. It is told in the reflection on 92:7, and at-Tabari puts no grading on it. The wording of the verse stays open to whoever gives. It passes no verdict on any person's end, and it licenses nothing against anyone living, least of all a judgement on what another heart holds true.",
            "bn": "তাবারী এ কথাও উল্লেখ করেন যে, আয়াতগুলো আবু বকর (রাঃ)-কে নিয়ে নাযিল হয়েছে বলে বলা হয়। দুর্বল দাসদের মুক্ত করা নিয়ে তাঁর বাবা প্রশ্ন তুললে তিনি কী জবাব দিয়েছিলেন, সেই বর্ণনাও তিনি আনেন। সেটি আছে ৯২:৭ আয়াতের আলোচনায়, আর তাবারী তার কোনো মান জানাননি। আয়াতের ভাষা খোলা থাকে যে কোনো দাতার জন্য। কারও শেষ পরিণাম নিয়ে এ আয়াত কোনো রায় দেয় না। জীবিত কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না, অন্যের মন কী বিশ্বাস করে তার বিচার করার তো নয়ই।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Hand Opens",
          "bn": "হাত খোলার আগে"
        },
        "p": [
          {
            "en": "Each view can be taken home as a question. If it is the replacement: do I give like someone who has lost a thing, or like someone who trusts Allah to make it good? If it is the testimony: does my la ilaha illa Allah reach as far as my money? If it is the Garden or the promise: when did I last do something only because Allah said He would reward it? Al-Qurtubi's remark that the views lie close together lets a reader ask all of these without choosing first.",
            "bn": "প্রতিটি মতই একটা প্রশ্ন হয়ে সঙ্গে যেতে পারে। যদি তা বদলা হয়: আমি কি এমনভাবে দিই যেন কিছু খোয়া গেল, নাকি এই ভরসায় দিই যে আল্লাহ তা পুষিয়ে দেবেন? যদি কালিমা হয়: আমার লা ইলাহা ইল্লাল্লাহ কি আমার টাকাপয়সা পর্যন্ত পৌঁছায়? যদি জান্নাত বা ওয়াদা হয়: শুধু আল্লাহ সওয়াব দেবেন বলেছেন বলেই শেষ কবে কিছু করেছি? কুরতুবী বলেছেন মতগুলো কাছাকাছি। তাই আগে একটা বেছে না নিয়েও সবগুলো প্রশ্ন নিজেকে করা যায়।"
          },
          {
            "en": "Two cautions go with them. Holding the replacement true is not a bargain for a quick return. On 34:39 al-Qurtubi allows that what is given may be stored up for the Hereafter, so a giver who stays poor has not been shown to lack faith. The narration of the forty deeds asks for hope and for holding the promise true. Both can be practised today on something small: a greeting, a cleared path, a coin let go and not counted again.",
            "bn": "সঙ্গে দুটি সাবধানতাও থাক। বদলাকে সত্য বলে মানা মানে তাড়াতাড়ি ফেরত পাওয়ার কোনো সওদা নয়। ৩৪:৩৯ আয়াতে কুরতুবী বলেন, যা দেওয়া হলো তা আখিরাতের জন্য জমা থাকতেও পারে। তাই দান করেও কেউ গরিব থেকে গেলে তার ঈমানে ঘাটতি আছে, এমন কিছু প্রমাণ হয় না। চল্লিশ আমলের হাদীস চায় আশা, আর চায় ওয়াদাকে সত্য বলে মানা। দুটোরই চর্চা আজ ছোট কিছু দিয়ে করা যায়: একটা সালাম, পথ থেকে সরানো একটা কাঁটা, এমন একটা টাকা যা দিয়ে দেওয়ার পর আর গোনা হয় না।"
          }
        ]
      }
    ]
  },
  "92:7": {
    "sections": [
      {
        "h": {
          "en": "Ease Answering Ease",
          "bn": "সহজের জবাবে সহজ"
        },
        "p": [
          {
            "en": "Fa-sanuyassiruhu lil-yusra: then We will ease him toward ease. In the Arabic the verse is two words long. The first carries a whole clause inside it: the fa that ties it to what came before, the verb spoken by Allah as We, and the pronoun hu, him, joined to its end. The second word names where the easing leads. Both words are built on the same three letters, ya, sin and ra, so the verse sounds like ease being answered with ease.",
            "bn": "ফাসানুয়াসসিরুহু লিল-ইউসরা: তবে আমি তাকে সহজের দিকে সহজ করে দেব। আরবিতে আয়াতটি মাত্র দুই শব্দের। প্রথম শব্দের ভেতরেই পুরো একটি বাক্যাংশ। শুরুতে ফা, যা আগের কথার সঙ্গে একে জুড়ে দেয়। তারপর ক্রিয়া, যেখানে আল্লাহ নিজের কথা বলছেন 'আমি' হিসেবে। শেষে লেগে আছে হু, অর্থাৎ তাকে। দ্বিতীয় শব্দটি বলে দেয় সহজ করার গন্তব্য কোথায়। দুটি শব্দই গড়া একই তিনটি অক্ষরে: ইয়া, সীন আর রা। তাই আয়াতটি শুনতে লাগে যেন সহজের জবাব আসছে সহজ দিয়ে।"
          },
          {
            "en": "The verse is the second half of a sentence. Its condition stands in 92:5 and 92:6: the one who gives, is mindful of Allah, and affirms al-husna, the best. Its counterpart follows in 92:8 to 92:10, built in the same shape with a single word changed at the end. The reflection on 92:4 has already set out the three marks on each side. This one stays with the promise itself, and with what the commentators said the easing is and where it leads.",
            "bn": "আয়াতটি আসলে একটি বাক্যের দ্বিতীয় অর্ধেক। শর্তটা আছে ৯২:৫ ও ৯২:৬ আয়াতে: যে দান করে, আল্লাহকে ভয় করে চলে, আর আল-হুসনা, অর্থাৎ সবচেয়ে উত্তমকে সত্য বলে মানে। এর বিপরীত চিত্র আসে ৯২:৮ থেকে ৯২:১০ আয়াতে। গড়ন একই, শুধু শেষে একটি শব্দ বদলে গেছে। দুই পক্ষের তিনটি করে চিহ্নের কথা ৯২:৪ আয়াতের আলোচনায় আগেই এসেছে। এখানে আমরা থাকব প্রতিশ্রুতিটির কাছেই। তাফসীরকারেরা এই সহজ করে দেওয়াকে কী বলেছেন, আর তা কোথায় নিয়ে যায় বলেছেন, সেটাই দেখার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Person Made Easy",
          "bn": "সহজ করা হয় মানুষটিকেই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an pauses on the grammar. By right, it says, ease and difficulty describe deeds, not people, so one might have expected the verse to say that the deeds of Paradise are made easy for him. Instead the Qur'an makes the person himself the one eased. Ma'arif offers a reading, marked with the word probably: that this group will be so disposed toward that way of acting that behaving otherwise will make them feel uneasy. It presents this as a likely implication, not a certainty.",
            "bn": "মাআরিফুল কুরআন এখানে ব্যাকরণের দিকে নজর দেয়। তার কথা হলো, সহজ বা কঠিন হওয়া আসলে কাজের গুণ, মানুষের নয়। তাই আশা করা যেত আয়াতটি বলবে, জান্নাতের আমল তার জন্য সহজ করা হবে। কিন্তু কুরআন সহজ করার কথা বলছে মানুষটিকেই। মাআরিফ এর একটি ব্যাখ্যা দেয়, আর তার আগে বসায় 'সম্ভবত' শব্দটি। ব্যাখ্যাটি এই যে, এই দলের স্বভাবই এমন হয়ে যাবে যে অন্যভাবে চলতে গেলে তারা অস্বস্তি বোধ করবে। মাআরিফ একে সম্ভাব্য ইঙ্গিত হিসেবেই রাখে, নিশ্চিত দাবি হিসেবে নয়।"
          },
          {
            "en": "The Arabic commentators explain the verb itself in a few different ways. Al-Qurtubi: We will guide him to the means of good and righteousness, until doing them becomes easy for him. The Muyassar, which treats 92:6 and 92:7 together: We will guide him and grant him tawfiq toward the means of good and righteousness, and make his affairs easy for him. As-Sa'di: We will make his affair easy, and make every good easy for him, and the leaving of every evil easy for him.",
            "bn": "আরব তাফসীরকারেরা ক্রিয়াটির ব্যাখ্যা দিয়েছেন কয়েক রকমভাবে। কুরতুবী বলেন: আমি তাকে কল্যাণ ও সৎকর্মের উপায়গুলোর দিকে পথ দেখাব, যতক্ষণ না সেগুলো করা তার জন্য সহজ হয়ে যায়। মুয়াসসার ৯২:৬ ও ৯২:৭ আয়াত একসঙ্গে ব্যাখ্যা করে। সেখানে আছে: আমি তাকে পথ দেখাব, কল্যাণ ও সৎকর্মের উপায়ের দিকে তাওফীক দেব, আর তার কাজকর্ম তার জন্য সহজ করে দেব। সা'দী বলেন: আমি তার বিষয়টি সহজ করে দেব, প্রতিটি ভালো কাজ তার জন্য সহজ করব, আর প্রতিটি মন্দ ছেড়ে দেওয়াও তার জন্য সহজ করব।"
          },
          {
            "en": "At-Tabari and al-Baghawi use a different verb to explain nuyassiruhu: fa-sanuhayyi'uhu, then We will make him ready. Al-Baghawi adds the place, in this world. So the commentators speak of guiding, of granting tawfiq, of making the affair easy, of making ready. These are their words, side by side. Some stress the guidance toward good, some the ease of doing it, and as-Sa'di includes the ease of leaving evil. This article sets them out and does not choose among them.",
            "bn": "তাবারী ও বাগাভী নুয়াসসিরুহু শব্দটি বোঝাতে আরেকটি ক্রিয়া ব্যবহার করেন: ফাসানুহাইয়িউহু, অর্থাৎ আমি তাকে প্রস্তুত করে দেব। বাগাভী স্থানটাও জুড়ে দেন: এই দুনিয়াতেই। তাহলে তাফসীরকারদের মুখে আমরা পাই পথ দেখানো, তাওফীক দেওয়া, কাজ সহজ করা আর প্রস্তুত করার কথা। এগুলো তাঁদেরই শব্দ, পাশাপাশি রাখা হলো। কেউ জোর দিয়েছেন ভালোর দিকে পথ দেখানোর উপর, কেউ তা পালনের সহজতার উপর। সা'দী এর সঙ্গে মন্দ ছাড়ার সহজতাও যোগ করেছেন। এই লেখা কথাগুলো সাজিয়ে রাখে, এর কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Al-Yusra Is Taken to Mean",
          "bn": "আল-ইউসরা বলতে কী বোঝায়"
        },
        "p": [
          {
            "en": "The second word, al-yusra, is given more than one meaning. Ibn Kathir reports Ibn 'Abbas: it means for al-khayr, for goodness. He then reports Zayd ibn Aslam: it means Paradise. Al-Qurtubi, after giving his own gloss on the verb, cites the same saying of Zayd ibn Aslam, lil-yusra, for Paradise. So within two lines of each other the classical sources hold one reading that points to good in general and another that points to the final abode.",
            "bn": "দ্বিতীয় শব্দ আল-ইউসরার অর্থ একাধিকভাবে বলা হয়েছে। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা উল্লেখ করেন: এর অর্থ আল-খাইর, অর্থাৎ কল্যাণের দিকে। এরপর তিনি যায়েদ ইবন আসলামের কথা আনেন: এর অর্থ জান্নাত। কুরতুবীও ক্রিয়াটির নিজস্ব ব্যাখ্যা দেওয়ার পর যায়েদ ইবন আসলামের একই উক্তি আনেন: লিল-ইউসরা মানে জান্নাতের দিকে। ফলে প্রাচীন সূত্রগুলোতে পাশাপাশি দুটি ব্যাখ্যা পাওয়া যায়। একটি ইঙ্গিত করে সাধারণভাবে কল্যাণের দিকে, অন্যটি শেষ ঠিকানার দিকে।"
          },
          {
            "en": "At-Tabari reads it as a feature of conduct. Lil-yusra, he says, means for al-khalla al-yusra, the easy trait, which is acting in this world by what Allah is pleased with from him, so that by it Paradise becomes due to him in the Hereafter. Al-Baghawi gives the same phrase, the easy trait, and the same explanation, acting by what Allah, Mighty and Majestic, is pleased with. In at-Tabari's sentence the ease is a way of acting here, and Paradise is where that way of acting leads.",
            "bn": "তাবারী শব্দটিকে পড়েন আচরণের একটি বৈশিষ্ট্য হিসেবে। তাঁর মতে লিল-ইউসরা মানে আল-খাল্লাতুল ইউসরার জন্য, অর্থাৎ সহজ স্বভাবের জন্য। সেটি হলো দুনিয়াতে এমন আমল করা, যাতে আল্লাহ তার উপর সন্তুষ্ট থাকেন, যেন এর মাধ্যমে আখিরাতে তার জন্য জান্নাত অবধারিত হয়। বাগাভীও একই শব্দবন্ধ ব্যবহার করেন, সহজ স্বভাব, আর একই ব্যাখ্যা দেন: মহিমান্বিত আল্লাহ যাতে সন্তুষ্ট, সেই অনুযায়ী আমল করা। তাবারীর বাক্যে সহজ জিনিসটা এখানকার এক ধরনের আমল, আর জান্নাত সেই আমলের শেষ গন্তব্য।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that yusra literally means ease and comfort, a thing in which there is no difficulty, but says that here it refers to Paradise. It then explains the easing as a paving of the way: those who give, fear Allah and testify to the kalimah will find the way made easy to deeds that lead to the comforts of Paradise. The readings, then, are goodness, Paradise, and the easy trait of acting as Allah is pleased. Each is named here with its source, and none is chosen.",
            "bn": "মাআরিফুল কুরআন জানায়, ইউসরা শব্দের আক্ষরিক অর্থ স্বস্তি ও আরাম, এমন কিছু যাতে কোনো কষ্ট নেই। তবে এখানে এর দ্বারা জান্নাত বোঝানো হয়েছে বলে মাআরিফের মত। এরপর সহজ করাকে ব্যাখ্যা করা হয় পথ সুগম করা হিসেবে। যারা দান করে, আল্লাহকে ভয় করে আর কালিমার সাক্ষ্য দেয়, তাদের জন্য এমন আমলের পথ সহজ করা হবে, যা জান্নাতের আরামের দিকে নিয়ে যায়। তাহলে ব্যাখ্যাগুলো দাঁড়াল: কল্যাণ, জান্নাত, আর আল্লাহর সন্তুষ্টিমতো আমল করার সহজ স্বভাব। প্রতিটির সূত্র এখানে বলা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Because He Brought the Means",
          "bn": "কারণ সে উপায় নিয়ে এসেছে"
        },
        "p": [
          {
            "en": "As-Sa'di closes his short note with a reason. All this ease comes, he says, because the man brought the means of easing, asbab at-taysir, and so Allah made it easy for him. The Muyassar spells out what those means were in its reading of 92:6 and 92:7 together: he spent of his wealth and feared Allah in doing so, and he affirmed la ilaha illa Allah, what it points to, and the recompense that follows from it.",
            "bn": "সা'দী তাঁর ছোট্ট ব্যাখ্যাটি শেষ করেন একটি কারণ দিয়ে। তাঁর ভাষায়, এই সব সহজতা আসে কারণ লোকটি সহজ হওয়ার উপায়গুলো, আসবাবুত তাইসীর, নিয়ে এসেছে, তাই আল্লাহ তার জন্য তা সহজ করে দিয়েছেন। সেই উপায়গুলো কী ছিল, মুয়াসসার ৯২:৬ ও ৯২:৭ আয়াতের যৌথ ব্যাখ্যায় তা খুলে বলে। সে নিজের সম্পদ থেকে খরচ করেছে, আর তাতে আল্লাহকে ভয় করেছে। সে লা ইলাহা ইল্লাল্লাহকে সত্য বলে মেনেছে, মেনেছে এর মর্ম আর এর ফলে যে প্রতিদান আসে তাও।"
          },
          {
            "en": "Ibn Kathir, after the counterpart verses, draws a wider statement from the pair. Many verses carry this meaning, he writes, proving that Allah rewards those who intend good with success, while whoever intends evil is abandoned, and all of this is in accordance with a preordained decree. At-Tabari's sentence also runs in an order: acting by what pleases Allah in this world, then Paradise in the next. These are the commentators' own formulations, and the article reports them as theirs, without adding a ruling of its own.",
            "bn": "বিপরীত চিত্রের আয়াতগুলোর পর ইবন কাসীর দুই পক্ষকে মিলিয়ে একটি বড় কথা বলেন। তিনি লেখেন, বহু আয়াতে এই অর্থ এসেছে। এসব প্রমাণ করে, যে ভালোর নিয়ত করে আল্লাহ তাকে সাফল্য দিয়ে প্রতিদান দেন, আর যে মন্দের নিয়ত করে তাকে ছেড়ে দেওয়া হয়। আর এর সবই পূর্বনির্ধারিত তাকদীর অনুযায়ী। তাবারীর বাক্যেও একটা ক্রম আছে: আগে দুনিয়াতে আল্লাহর পছন্দমতো আমল, তারপর আখিরাতে জান্নাত। এগুলো তাফসীরকারদের নিজস্ব ভাষ্য। এই লেখা সেগুলো তাঁদের কথা হিসেবেই জানায়, নিজের পক্ষ থেকে কোনো রায় যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stick Scraping the Earth",
          "bn": "মাটিতে ছড়ির আঁচড়"
        },
        "p": [
          {
            "en": "Two of the commentaries consulted here attach a narration of 'Ali to this verse. Al-Qurtubi cites it from the two Sahihs and at-Tirmidhi, gives at-Tirmidhi's wording, and reports that at-Tirmidhi called it hasan sahih. Ibn Kathir cites al-Bukhari's versions and adds that the other compilers of the Group recorded it too. The reflection on 92:4 gave its gist; here it is whole, in one version. Al-Bukhari records it several times, and in hadith 4946 the English reads as follows.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার দুটি এই আয়াতের সঙ্গে আলী (রাঃ)-এর একটি বর্ণনা জুড়ে দেয়। কুরতুবী এটি এনেছেন দুই সহীহ গ্রন্থ ও তিরমিযী থেকে। তিনি তিরমিযীর ভাষ্য উদ্ধৃত করেন এবং জানান, তিরমিযী একে হাসান সহীহ বলেছেন। ইবন কাসীর বুখারীর বর্ণনাগুলো আনেন এবং যোগ করেন যে প্রধান হাদিস সংকলকদের বাকিরাও এটি বর্ণনা করেছেন। ৯২:৪ আয়াতের আলোচনায় এর সারকথা এসেছিল। এখানে একটি বর্ণনা পুরোটা দেওয়া হলো। বুখারী এটি কয়েকবার এনেছেন। ৪৯৪৬ নম্বর হাদিসের ভাষ্য নিচে দেওয়া হলো।"
          },
          {
            "en": "Narrated `Ali: While the Prophet (ﷺ) was in a funeral procession, he took a small stick and started scraping the earth with it and said, \"There is none among you but has his place written for him, either in the Hell Fire or in Paradise.\" They (the people) said, \"Allah's Messenger (ﷺ)! Shall we depend on this (and leave work)?\" He replied. \"Carry on doing (good deeds), for everybody will find easy (to do) such deeds as will lead him to his destined place.\" The Prophet (ﷺ) then recited:-- 'As for him who gives (in charity) and keeps his duty to Allah, and believes in the Best Reward.'.....(92.5-10)",
            "bn": "আলী (রাঃ) থেকে বর্ণিত: নবী ﷺ একটি জানাযায় ছিলেন। তিনি একটি ছোট ছড়ি হাতে নিয়ে তা দিয়ে মাটিতে আঁচড় কাটতে লাগলেন এবং বললেন, \"তোমাদের প্রত্যেকেরই ঠিকানা লেখা হয়ে আছে, হয় জাহান্নামে, নয়তো জান্নাতে।\" লোকেরা বলল, \"হে আল্লাহর রাসূল ﷺ! আমরা কি তবে এর উপর ভরসা করে (আমল ছেড়ে) বসে থাকব?\" তিনি বললেন, \"(নেক) আমল করে যাও। কারণ প্রত্যেকের জন্য সেই আমল সহজ করা হবে, যা তাকে তার নির্ধারিত ঠিকানায় নিয়ে যাবে।\" তারপর নবী ﷺ পাঠ করলেন: 'অতএব যে (আল্লাহর পথে) দান করে, আল্লাহর প্রতি কর্তব্য পালন করে এবং উত্তম প্রতিদানে বিশ্বাস করে।' .....(৯২.৫-১০)"
          },
          {
            "en": "The narration sets the question that this verse raises in the Companions' own mouths. If the place is already written, should they rely on that and leave work? The answer it reports is an instruction, carry on doing, followed by the recitation of this passage, with 92:7 at its centre. Al-Qurtubi's version from at-Tirmidhi gives the same exchange with fuller wording on both sides. The narration reports the question and the answer, and this article lets the narration speak for itself.",
            "bn": "আয়াতটি যে প্রশ্ন জাগায়, বর্ণনাটি সেই প্রশ্নই তুলে দেয় সাহাবীদের মুখে। ঠিকানা যদি আগেই লেখা থাকে, তবে কি তার উপর ভরসা করে আমল ছেড়ে দেওয়া হবে? বর্ণনায় যে জবাব আসে তা একটি নির্দেশ: আমল করে যাও। এরপর এই অংশটি পাঠ করা হয়, যার মাঝখানে আছে ৯২:৭। তিরমিযী থেকে কুরতুবী যে ভাষ্য এনেছেন, সেখানেও একই কথোপকথন, তবে দুই দিকের কথাই আরও বিস্তারিত। বর্ণনাটি প্রশ্ন ও জবাব দুটোই জানিয়ে দেয়। এই লেখা বর্ণনাটিকে নিজের কথা নিজেই বলতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Question, Asked Again",
          "bn": "একই প্রশ্ন, বারবার"
        },
        "p": [
          {
            "en": "Ibn Kathir gathers others who asked the same thing. From Imam Ahmad he cites Abu Bakr asking whether deeds follow what is already decided, and the answer that everyone will find easy what he was created for; Ibn Kathir gives no grading for it. He cites 'Umar's question, which at-Tirmidhi records in hadith 2135 and calls hasan sahih. And he cites Jabir's report of Suraqa asking, noting that Muslim recorded it; it stands in Sahih Muslim as hadith 2648.",
            "bn": "একই প্রশ্ন যাঁরা করেছিলেন, ইবন কাসীর তাঁদের কথাও একসঙ্গে আনেন। ইমাম আহমাদ থেকে তিনি উল্লেখ করেন, আবু বকর (রাঃ) জানতে চেয়েছিলেন আমল কি আগেই স্থির হয়ে যাওয়া বিষয়ের উপর চলে। জবাব ছিল, প্রত্যেকের জন্য সহজ হবে সেই কাজ, যার জন্য তাকে সৃষ্টি করা হয়েছে। এর কোনো মান ইবন কাসীর উল্লেখ করেননি। তিনি উমর (রাঃ)-এর প্রশ্নটিও আনেন, যা তিরমিযী ২১৩৫ নম্বরে বর্ণনা করে হাসান সহীহ বলেছেন। আর আনেন জাবির (রাঃ)-এর বর্ণনা, যেখানে সুরাকা (রাঃ) প্রশ্ন করেছিলেন। ইবন কাসীর জানান মুসলিম এটি বর্ণনা করেছেন। সহীহ মুসলিমে এটি ২৬৪৮ নম্বর হাদিস।"
          },
          {
            "en": "These three, unlike 'Ali's narration, do not contain a recitation of this passage in the wording Ibn Kathir gives, so they are general narrations on the same theme and are not tied to this verse by their own words. Al-Qurtubi adds a report that two young men asked the Prophet ﷺ whether deeds are in what the pens have dried upon or in something begun anew. He said it is in what the pens have dried upon; asked what deeds are for, he said to act, for each is eased to the deed he was created for. Al-Qurtubi names no collection for it.",
            "bn": "আলী (রাঃ)-এর বর্ণনার মতো এই তিনটিতে, ইবন কাসীর যে ভাষ্য দিয়েছেন তাতে, এই অংশের তিলাওয়াত নেই। তাই এগুলো একই বিষয়ের সাধারণ বর্ণনা, নিজেদের শব্দে এ আয়াতের সঙ্গে বাঁধা নয়। কুরতুবী আরেকটি বর্ণনা যোগ করেন। দুজন তরুণ নবী ﷺ-কে জিজ্ঞেস করেছিল, আমল কি সেই বিষয়ে যার উপর কলমের কালি শুকিয়ে গেছে, নাকি নতুন করে শুরু হওয়া কিছুতে? তিনি বললেন, যার উপর কলমের কালি শুকিয়ে গেছে তাতেই। তারা জানতে চাইল, তবে আমল কিসের জন্য? তিনি বললেন: আমল করো, কারণ প্রত্যেকের জন্য সহজ করা হয় সেই আমল, যার জন্য তাকে সৃষ্টি করা হয়েছে। এই বর্ণনার কোনো সংকলনের নাম কুরতুবী উল্লেখ করেননি।"
          },
          {
            "en": "On what lies behind the easing, two of the sources state a view, and each is that author's own. Ma'arif al-Qur'an writes that both these things are the results of the use of the God-given choice and free will, and that therefore man is rewarded or punished. Ibn Kathir, as quoted above, speaks of success for whoever intends good and of all of it being in accordance with a preordained decree. This article reports both and adds nothing of its own on the question.",
            "bn": "সহজ করে দেওয়ার পেছনে কী আছে, এ নিয়ে দুটি সূত্র নিজস্ব মত জানায়। প্রতিটি মত সংশ্লিষ্ট লেখকেরই। মাআরিফুল কুরআন লেখে, এ দুটোই আল্লাহপ্রদত্ত ইচ্ছা ও বেছে নেওয়ার স্বাধীনতা ব্যবহারের ফল, আর সে কারণেই মানুষ পুরস্কার বা শাস্তি পায়। ইবন কাসীর, আগে যেমন বলা হয়েছে, ভালোর নিয়তকারীর সাফল্যের কথা বলেন, আর বলেন এর সবই পূর্বনির্ধারিত তাকদীর অনুযায়ী। এই লেখা দুটি মতই জানায়, প্রশ্নটি নিয়ে নিজের পক্ষ থেকে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakr and the Freed Slaves",
          "bn": "আবু বকর (রাঃ) ও মুক্ত দাসেরা"
        },
        "p": [
          {
            "en": "Two commentators connect the passage to Abu Bakr. Al-Qurtubi, on 92:5, reports Ibn Mas'ud saying it means Abu Bakr, and adds that most commentators said so. He then gives, introduced with it is narrated, a report from 'Amir ibn 'Abdullah ibn az-Zubayr: Abu Bakr used to free old women and other women who had entered Islam, and his father Abu Quhafa asked why he did not free strong men who would defend him. Abu Bakr replied: I want only what I want.",
            "bn": "দুজন তাফসীরকার এই অংশটিকে আবু বকর (রাঃ)-এর সঙ্গে যুক্ত করেন। কুরতুবী ৯২:৫ আয়াতের আলোচনায় ইবন মাসউদ (রাঃ)-এর উক্তি আনেন যে এর দ্বারা আবু বকর (রাঃ)-কে বোঝানো হয়েছে, আর যোগ করেন, বেশিরভাগ তাফসীরকার এটাই বলেছেন। এরপর 'বর্ণিত আছে' বলে তিনি আমির ইবন আবদুল্লাহ ইবন যুবায়েরের একটি বর্ণনা আনেন। ইসলাম গ্রহণকারী বৃদ্ধা ও অন্য নারীদের আবু বকর (রাঃ) দাসত্ব থেকে মুক্ত করতেন। তাঁর পিতা আবু কুহাফা জিজ্ঞেস করলেন, শক্তসমর্থ পুরুষদের মুক্ত করছ না কেন, যারা তোমাকে রক্ষা করবে? তিনি জবাব দিলেন: আমি যা চাই, শুধু সেটাই চাই।"
          },
          {
            "en": "Ibn Kathir gives the same report through Ibn Jarir, where Abu Bakr says he wants what is with Allah, and 'Amir adds that some people of his family told him the verses 92:5 to 92:7 were revealed about Abu Bakr. Neither commentator grades the report. It is an occasion reported by them, resting on what 'Amir heard, and it is kept at that. The verses' own wording is general, whoever gives, and they describe a type of person, not a verdict on anyone's fate.",
            "bn": "ইবন কাসীর ইবন জারীরের সূত্রে একই বর্ণনা আনেন। সেখানে আবু বকর (রাঃ) বলেন, তিনি চান আল্লাহর কাছে যা আছে তা। আমির যোগ করেন, তাঁর পরিবারের কয়েকজন তাঁকে বলেছেন, ৯২:৫ থেকে ৯২:৭ আয়াত আবু বকর (রাঃ)-এর ব্যাপারে নাজিল হয়েছিল। দুই তাফসীরকারের কেউই বর্ণনাটির মান উল্লেখ করেননি। এটি তাঁদের জানানো শানে নুযূল, যার ভিত্তি আমিরের শোনা কথা, আর এখানে একে সেভাবেই রাখা হলো। আয়াতগুলোর শব্দ সাধারণ: যে-ই দান করে। এগুলো এক ধরনের মানুষের বর্ণনা, কারও পরিণতি নিয়ে রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Starting Before It Feels Light",
          "bn": "হালকা লাগার আগেই শুরু"
        },
        "p": [
          {
            "en": "Read in its order, the passage puts the giving, the mindfulness of Allah and the affirming of the best first, and the easing after them. The narration of 'Ali ends with the same instruction to carry on doing. A reader does not need to settle any argument to take that much home. Many good deeds feel heavy at the start. The verse's order invites beginning with the giving and the guarding, and leaving the ease to the One who promised it.",
            "bn": "ক্রম ধরে পড়লে অংশটি আগে রাখে দান, আল্লাহভীতি আর উত্তমকে সত্য বলে মানা। সহজ করে দেওয়া আসে তার পরে। আলী (রাঃ)-এর বর্ণনাও শেষ হয় একই নির্দেশে: আমল করে যাও। এটুকু নিয়ে ঘরে ফিরতে কোনো বিতর্কের মীমাংসা করার দরকার নেই। অনেক নেক কাজ শুরুতে ভারী লাগে। আয়াতের সাজানো ক্রম ডাক দেয়, দান আর সংযম দিয়ে শুরু করুন। সহজ করার ভার থাকুক তাঁর হাতে, যিনি তার প্রতিশ্রুতি দিয়েছেন।"
          },
          {
            "en": "One restraint belongs here too. The verse and its counterpart in 92:8 to 92:10 describe two kinds of conduct and where each is said to lead. They give no reader a licence to pronounce on the fate of any living person, whether someone whose life looks easy or someone whose life looks hard, nor to treat anyone's ease or struggle as a sign of their end. What a person can examine is his own giving, his own guarding, and his own trust in the reward.",
            "bn": "এখানে একটি সংযমের কথাও বলা দরকার। এই আয়াত আর ৯২:৮ থেকে ৯২:১০ আয়াতের বিপরীত চিত্র দুই ধরনের আচরণের কথা বলে, আর জানায় কোনটি কোথায় নিয়ে যায়। কোনো জীবিত মানুষের পরিণতি নিয়ে রায় দেওয়ার অনুমতি এগুলো কাউকে দেয় না। কারও জীবন সহজ দেখাক বা কঠিন, তার সহজতা বা কষ্টকে তার শেষ পরিণতির আলামত ভাবারও সুযোগ নেই। মানুষ যা যাচাই করতে পারে, তা নিজের দান, নিজের সংযম আর প্রতিদানের উপর নিজের আস্থা।"
          }
        ]
      }
    ]
  },
  "92:8": {
    "sections": [
      {
        "h": {
          "en": "Four Words Answering Four",
          "bn": "চার শব্দের জবাবে চার শব্দ"
        },
        "p": [
          {
            "en": "Wa-amma man bakhila wa-staghna: but as for him who withholds and counts himself free of need. In Arabic it is four words, and they answer the four words of 92:5 one for one. There the first portrait opened with fa-amma, as for; here wa-amma opens the second. Where the first man gave, a'ta, this one withholds, bakhila. Where the first guarded himself, ittaqa, this one counts himself free of need, istaghna. The surah has sworn by night and day, by male and female, and said in 92:4 that human strivings are diverse; these verses show two of them.",
            "bn": "ওয়া আম্মা মান বাখিলা ওয়াসতাগনা: আর যে কৃপণতা করে এবং নিজেকে অমুখাপেক্ষী মনে করে। আরবিতে চারটি শব্দ, আর এগুলো ৯২:৫ আয়াতের চার শব্দের জবাব দেয় একটির বদলে একটি। সেখানে প্রথম ছবিটা শুরু হয়েছিল ফা-আম্মা দিয়ে, অর্থাৎ পক্ষান্তরে যে। এখানে দ্বিতীয় ছবি খোলে ওয়া-আম্মা দিয়ে। প্রথম লোকটি দিয়েছিল, আ'তা; এ লোক আটকে রাখে, বাখিলা। প্রথমজন নিজেকে বাঁচিয়ে চলেছিল, ইত্তাকা; এ লোক নিজেকে কারও মুখাপেক্ষী ভাবে না, ইসতাগনা। সূরাটি রাত ও দিনের, নর ও নারীর শপথ করেছে, তারপর ৯২:৪ আয়াতে বলেছে মানুষের চেষ্টা নানামুখী। এ আয়াতগুলো তারই দুটি দিক দেখায়।"
          },
          {
            "en": "The sentence does not end here. In Arabic, amma opens a statement that is completed by what follows the particle fa, and the completion comes two verses later, in 92:10: We will ease him toward difficulty. Between them stands 92:9, and he denies the best. Ma'arif al-Qur'an, reading 92:7 to 92:10 together, counts three acts on each side: spending in the cause of Allah, fearing Allah and testifying to the kalimah on the first side, and the latter three on the other. This article stays with the first two of those three, and leaves the denial and the easing to their own verses.",
            "bn": "বাক্যটা এখানে শেষ হয়নি। আরবিতে আম্মা দিয়ে যে কথা শুরু হয়, তা পূর্ণ হয় ফা অব্যয়ের পরের অংশে। সেই পূর্ণতা আসে দুই আয়াত পরে, ৯২:১০ আয়াতে: আমি তার জন্য কঠিন পথ সহজ করে দেব। মাঝখানে আছে ৯২:৯, আর সে উত্তমকে মিথ্যা বলে। মাআরিফুল কুরআন ৯২:৭ থেকে ৯২:১০ পর্যন্ত একসঙ্গে পড়ে প্রত্যেক পক্ষে তিনটি করে কাজ গোনে। এক পক্ষে আল্লাহর পথে খরচ, আল্লাহর ভয় আর কালিমার সাক্ষ্য। অন্য পক্ষে পরের তিনটি। এ লেখা থাকবে ওই তিনটির প্রথম দুটি নিয়ে। অস্বীকার আর সহজ করে দেওয়ার কথা তোলা থাকল নিজ নিজ আয়াতের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Closing the Hand",
          "bn": "হাত গুটিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "What does bakhila take as its object? The verse does not say, and the commentators supply it in close but not identical words. Ibn Kathir, in the Arabic, gives the shortest: he withheld bima 'indahu, what he had. Al-Qurtubi uses a near-synonym and adds a result: danna bima 'indahu, he clung tightly to what he had, fa-lam yabdhul khayran, and so gave out no good. In al-Qurtubi's sentence the miserliness shows itself in what does not happen: good that could have gone out from the man's hand and did not.",
            "bn": "বাখিলা ক্রিয়াটা কী আটকে রাখার কথা বলছে? আয়াত তা বলে না। তাফসীরকারেরা কাছাকাছি, তবে হুবহু এক নয় এমন শব্দে তা পূরণ করেন। আরবি ইবন কাসীরের কথাটা সবচেয়ে ছোট: সে কৃপণতা করেছে বিমা ইনদাহু, তার কাছে যা ছিল তা নিয়ে। কুরতুবী কাছাকাছি অর্থের আরেকটি শব্দ ব্যবহার করে একটা ফলও জুড়ে দেন: দান্না বিমা ইনদাহু, নিজের যা ছিল তা শক্ত করে আঁকড়ে ধরল, ফালাম ইয়াবজুল খাইরা, ফলে কোনো ভালো কিছুই দিল না। কুরতুবীর বাক্যে কৃপণতা ধরা পড়ে যা ঘটেনি তার মধ্যে। যে কল্যাণ লোকটার হাত দিয়ে বেরোতে পারত, তা বেরোয়নি।"
          },
          {
            "en": "Al-Qurtubi then sends the reader back. He says that the explanation of this miserliness, and its fruit in this world, were given earlier, in Surat Al 'Imran, and that in the Hereafter its end is the Fire, as in this verse. He does not repeat the earlier discussion here, and this article does not rebuild it from elsewhere. It notes only that al-Qurtubi treats the worldly outcome of miserliness in that surah, and reads the present verse, together with what follows it, as pointing to the Fire.",
            "bn": "এরপর কুরতুবী পাঠককে পেছনে ফেরত পাঠান। তিনি বলেন, এই কৃপণতার ব্যাখ্যা আর দুনিয়াতে এর ফল আগেই সূরা আলে ইমরানে বলা হয়েছে, আর আখিরাতে এর পরিণাম আগুন, যেমন এই আয়াতে আছে। আগের আলোচনা তিনি এখানে আর দোহরান না। এ লেখাও অন্য কোথাও থেকে তা জোড়া লাগাতে যাবে না। শুধু এটুকু বলে রাখা যায় যে কৃপণতার দুনিয়াবি পরিণামের কথা কুরতুবী ওই সূরায় আলোচনা করেছেন। আর এ আয়াতকে, পরের আয়াতগুলোসহ, তিনি আগুনের দিকে ইঙ্গিত হিসেবে পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Diverted From Its Commanded Ends",
          "bn": "আদেশের খাত থেকে সরিয়ে রাখা"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss is the fullest. As for him who was miserly, he says, with spending in the way of Allah, and withheld what Allah had bestowed on him of His bounty from being spent on the ends Allah commanded it be spent on. His sentence makes the wealth a gift, ma wahaba Allahu lahu min fadlihi, what Allah granted him out of His favour. The miserliness, in turn, is a refusal to send that gift where its Giver said it should go.",
            "bn": "তাবারীর নিজের ব্যাখ্যাটাই সবচেয়ে বিস্তারিত। তিনি বলেন, আর যে আল্লাহর পথে খরচ করতে কৃপণতা করল, আর আল্লাহ নিজ অনুগ্রহে তাকে যা দান করেছিলেন, তা সেই খাতে খরচ হতে দিল না, যে খাতে খরচ করার আদেশ আল্লাহ দিয়েছিলেন। তাঁর বাক্যে সম্পদ হয়ে যায় দান: মা ওয়াহাবাল্লাহু লাহু মিন ফাদলিহি, আল্লাহ নিজের অনুগ্রহ থেকে তাকে যা দিয়েছিলেন। আর কৃপণতা মানে সেই দানকে যেখানে পাঠানোর কথা দাতা বলেছিলেন, সেখানে পাঠাতে অস্বীকার করা।"
          },
          {
            "en": "He glosses istaghna in the same breath. The man thought himself free of need of his Lord, and so did not turn to Him in desire, by working for Him in obedience, for increase in what He had conferred on him. In this reading the miser is not only someone who will not give; in at-Tabari's words, he did not turn to Allah in desire either. At-Tabari closes his gloss by saying that the people of interpretation said something similar, and then lists them by their chains, which the next section takes up.",
            "bn": "একই নিঃশ্বাসে তিনি ইসতাগনার ব্যাখ্যাও দেন। লোকটা নিজেকে রবের অমুখাপেক্ষী ভাবল। তাই রব তাকে যা দিয়েছিলেন, তাতে বাড়তি পাওয়ার আশায় সে আনুগত্যের আমল নিয়ে তাঁর দিকে আগ্রহ ভরে ফেরেনি। এ পাঠে কৃপণ শুধু এমন লোক নয়, যে দিতে চায় না। তাবারীর ভাষায়, সে আল্লাহর দিকে আগ্রহ নিয়েও ফেরেনি। ব্যাখ্যার শেষে তাবারী বলেন, তাফসীরবিদেরাও এর কাছাকাছি কথা বলেছেন। তারপর সনদসহ তাঁদের কথা একে একে আনেন। পরের অংশ সেগুলো নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Surplus, Zakat or Allah's Due",
          "bn": "উদ্বৃত্ত, জাকাত, নাকি আল্লাহর হক"
        },
        "p": [
          {
            "en": "The reports at-Tabari lists do not all name the same thing withheld. Two come through Dawud ibn Abi Hind from 'Ikrimah from Ibn 'Abbas. In one, the man was miserly bima 'indahu, with what he had. In the other, he was miserly bil-fadl, with the surplus. A third report, through a family chain that at-Tabari opens with Muhammad ibn Sa'd and carries back to Ibn 'Abbas, is the most specific: man aghnahu Allahu fa-bakhila bil-zakah, the one whom Allah made rich, and who then withheld the zakat.",
            "bn": "তাবারী যে বর্ণনাগুলো আনেন, সেগুলোর সবকটিতে আটকে রাখা জিনিসটা এক নয়। দুটি এসেছে দাউদ ইবন আবী হিন্দ থেকে, তিনি ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। একটিতে লোকটা কৃপণতা করেছে বিমা ইনদাহু, নিজের যা ছিল তা নিয়ে। অন্যটিতে বিল-ফাদল, উদ্বৃত্ত নিয়ে। তৃতীয় বর্ণনাটি সবচেয়ে নির্দিষ্ট। এর সনদ পারিবারিক, তাবারী তা শুরু করেন মুহাম্মাদ ইবন সা'দ দিয়ে, আর তা পৌঁছায় ইবন আব্বাস (রাঃ) পর্যন্ত: মান আগনাহুল্লাহু ফাবাখিলা বিয-যাকাহ। অর্থাৎ যাকে আল্লাহ ধনী করেছেন, তারপর সে জাকাত দিতে কৃপণতা করেছে।"
          },
          {
            "en": "Qatadah, in the fourth report, names no amount: as for him who was miserly with haqq Allah 'alayhi, Allah's due upon him. Taken together, the four wordings run from the narrow to the open. The zakat is one named obligation; what he had, the surplus and Allah's due leave the scope wider. Each of them ties the verse to something owed or held back, not to a passing mood. At-Tabari sets them side by side under one heading and does not rank them, and this article does not rank them either.",
            "bn": "চতুর্থ বর্ণনায় কাতাদা কোনো পরিমাণের নাম নেন না: যে কৃপণতা করেছে হাক্কুল্লাহি আলাইহি নিয়ে, অর্থাৎ তার উপর আল্লাহর যে হক ছিল তা নিয়ে। চারটি কথা একসঙ্গে রাখলে দেখা যায়, সেগুলো সরু থেকে খোলা পর্যন্ত বিস্তৃত। জাকাত একটি নির্দিষ্ট ফরজ। নিজের যা ছিল, উদ্বৃত্ত আর আল্লাহর হক, এগুলোর পরিধি আরও বড়। তবে প্রতিটি কথাই আয়াতকে বেঁধে রাখে কোনো পাওনা বা আটকে রাখা জিনিসের সঙ্গে, মনের ক্ষণিক অবস্থার সঙ্গে নয়। তাবারী এগুলো এক শিরোনামের নিচে পাশাপাশি রাখেন, কোনোটিকে আগে-পরে সাজান না। এ লেখাও সাজাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Obligatory and the Recommended",
          "bn": "ফরজ খরচ, নফল খরচ"
        },
        "p": [
          {
            "en": "Two other commentators widen the object again. Al-Baghawi: he was miserly bil-nafaqah fil-khayr, with spending in good. As-Sa'di: he was miserly with what he was commanded, so that he left both the obligatory spending and the recommended, al-infaq al-wajib wal-mustahabb, and his soul would not consent, lam tasmah nafsuhu, to giving what was due to Allah. As-Sa'di thus counts the voluntary as well as the binding. His sentence also names the place where the refusal happens: in the soul, before it ever reaches the purse.",
            "bn": "আরও দুই তাফসীরকার পরিধি আবার বাড়ান। বাগাভী বলেন, সে কৃপণতা করেছে বিন-নাফাকাতি ফিল-খাইর, ভালো কাজে খরচ করতে। সা'দী বলেন, তাকে যা আদেশ করা হয়েছিল তাতেই সে কৃপণতা করেছে। ফলে সে ফরজ খরচও ছেড়েছে, নফল খরচও, আল-ইনফাক আল-ওয়াজিব ওয়াল-মুসতাহাব্ব। আল্লাহর যা প্রাপ্য, তা দিতে তার মন রাজি হয়নি, লাম তাসমাহ নাফসুহু। সা'দী তাই বাধ্যতামূলকের সঙ্গে স্বেচ্ছার দানকেও গোনায় ধরেন। তাঁর বাক্য দেখিয়ে দেয় অস্বীকারটা কোথায় ঘটে। টাকার থলিতে পৌঁছানোর আগেই, মনের ভেতরে।"
          },
          {
            "en": "So there is a real difference of scope among the readings. The report through Muhammad ibn Sa'd ties the verse to the zakat. As-Sa'di explicitly includes recommended giving. Al-Baghawi's spending in good and Ibn Kathir's what he had leave the wording open. These are not set out here as rival rulings to be decided between. They are the commentators' own accounts of what the verb withheld, and the reader can keep the narrow reading and the broad one in view together, without the article choosing for him.",
            "bn": "অতএব বিভিন্ন পাঠের মধ্যে পরিধির সত্যিকার পার্থক্য আছে। মুহাম্মাদ ইবন সা'দের সূত্রের বর্ণনা আয়াতকে জাকাতের সঙ্গে বাঁধে। সা'দী স্পষ্ট করে নফল দানকেও ধরেন। বাগাভীর ভালো কাজে খরচ আর ইবন কাসীরের নিজের যা ছিল, এ দুটো কথা শব্দটাকে খোলা রাখে। এগুলোকে এখানে এমন প্রতিদ্বন্দ্বী বিধান হিসেবে রাখা হচ্ছে না, যার একটাকে বেছে নিতে হবে। ক্রিয়াটি কী আটকে রাখার কথা বলছে, এগুলো সে বিষয়ে তাফসীরকারদের নিজস্ব ব্যাখ্যা। পাঠক সরু ও প্রশস্ত দুই পাঠই একসঙ্গে সামনে রাখতে পারেন। এ লেখা তাঁর হয়ে বেছে দেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Free of Need, but of What?",
          "bn": "অমুখাপেক্ষী, কিন্তু কিসের?"
        },
        "p": [
          {
            "en": "Istaghna comes from the root gh-n-y, the root of wealth and of having no need. The verse gives the verb no object, and the reports supply three. The first report through Dawud from 'Ikrimah from Ibn 'Abbas says istaghna fi nafsihi: he counted himself free of need in himself. The second, by the same route, says istaghna 'an rabbihi: free of need of his Lord. Ibn Kathir's Arabic, also through 'Ikrimah from Ibn 'Abbas, has the second wording: he was miserly with his wealth and free of need of his Lord.",
            "bn": "ইসতাগনা এসেছে গ-ন-ই ধাতু থেকে। এ ধাতুতে আছে ধন আর প্রয়োজনহীনতা, দুটোই। আয়াত ক্রিয়াটির কোনো কর্ম বলে না, আর বর্ণনাগুলো তিনটি কর্ম জোগায়। দাউদ, ইকরিমা ও ইবন আব্বাস (রাঃ)-এর সূত্রে প্রথম বর্ণনা বলে, ইসতাগনা ফী নাফসিহি: সে নিজের মধ্যে নিজেকে অমুখাপেক্ষী ভেবেছে। একই সূত্রের দ্বিতীয় বর্ণনা বলে, ইসতাগনা আন রাব্বিহি: সে নিজেকে রবের অমুখাপেক্ষী ভেবেছে। আরবি ইবন কাসীরেও ইকরিমা থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে দ্বিতীয় কথাটাই আছে: সম্পদ নিয়ে কৃপণতা করেছে, আর রবের অমুখাপেক্ষী হয়েছে।"
          },
          {
            "en": "Qatadah joins the two: istaghna fi nafsihi 'an rabbihi, he thought himself, within himself, free of need of his Lord. At-Tabari's own gloss has of his Lord. The third object comes from al-Baghawi: istaghna 'an thawab Allah, free of need of Allah's reward, fa-lam yarghab fihi, so that he did not desire it. Al-Muyassar stands close to al-Baghawi with free of need of his Lord's recompense. That difference from at-Tabari has already been set out in the article on 92:11, and is only noted here.",
            "bn": "কাতাদা দুটিকে এক করেন: ইসতাগনা ফী নাফসিহি আন রাব্বিহি, সে মনে মনে নিজেকে রবের অমুখাপেক্ষী ভেবেছে। তাবারীর নিজের ব্যাখ্যায়ও আছে রবের অমুখাপেক্ষী হওয়ার কথা। তৃতীয় কর্মটি আসে বাগাভী থেকে: ইসতাগনা আন সাওয়াবিল্লাহ, আল্লাহর প্রতিদানের অমুখাপেক্ষী, ফালাম ইয়ারগাব ফীহি, ফলে তার প্রতি তার কোনো আগ্রহ ছিল না। মুয়াসসার বাগাভীর কাছাকাছি থাকে, তার কথা: রবের দেওয়া প্রতিফলের অমুখাপেক্ষী। তাবারীর সঙ্গে এই পার্থক্যের কথা ৯২:১১ আয়াতের লেখায় আগেই আলোচনা হয়েছে। এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "So: in himself; of his Lord; of his Lord's reward. The first describes how the man sees himself, the second whom he thinks he can do without, the third what he thinks he can do without. The commentators do not argue against one another here, and the article leaves all three standing. One detail in the reports deserves notice. The report that names the zakat calls the man man aghnahu Allahu, the one Allah made rich, from the same root as istaghna. In that wording the riches come from Allah, and the sense of needing nothing is the man's own.",
            "bn": "তাহলে দাঁড়াল তিনটি: নিজের মধ্যে, রবের, আর রবের প্রতিদানের। প্রথমটি বলে লোকটা নিজেকে কীভাবে দেখে। দ্বিতীয়টি বলে কাকে ছাড়া চলবে বলে সে ভাবে। তৃতীয়টি বলে কী ছাড়া চলবে বলে সে ভাবে। তাফসীরকারেরা এখানে একে অপরের বিরুদ্ধে যুক্তি দেন না, আর এ লেখাও তিনটিকেই রেখে দেয়। বর্ণনাগুলোর একটি খুঁটিনাটি খেয়াল করার মতো। জাকাতের কথা যে বর্ণনায়, তা লোকটাকে বলে মান আগনাহুল্লাহু, যাকে আল্লাহ ধনী করেছেন। শব্দটা ইসতাগনার ধাতু থেকেই। সে কথায় ধন এসেছে আল্লাহর কাছ থেকে, আর কিছুরই দরকার নেই এই ভাবটা লোকটার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Servitude Left to One Side",
          "bn": "দাসত্ব একপাশে সরিয়ে রাখা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the word at its deepest. Istaghna 'an Allah, he writes: he thought himself free of need of Allah, so he set His servitude, 'ubudiyyatahu, aside, and did not see his soul as in utter need, ghayat al-iftiqar, of its Lord. Then he gives the reason the need is real. There is no salvation for the soul, no success and no flourishing, except that its Lord be its beloved and the object of its worship, whom it seeks and turns toward.",
            "bn": "সা'দী শব্দটিকে পড়েন সবচেয়ে গভীরে গিয়ে। তিনি লেখেন, ইসতাগনা আনিল্লাহ: সে নিজেকে আল্লাহর অমুখাপেক্ষী ভেবেছে। তাই আল্লাহর বন্দেগি, উবূদিয়্যাতাহু, একপাশে সরিয়ে রেখেছে। নিজের আত্মাকে সে রবের কাছে চরম মুখাপেক্ষী, গায়াতাল ইফতিকার, হিসেবে দেখেনি। তারপর তিনি বলেন প্রয়োজনটা কেন সত্যি। আত্মার জন্য কোনো মুক্তি নেই, কোনো সাফল্য নেই, কোনো কল্যাণ নেই, যতক্ষণ না তার রবই হন তার ভালোবাসার ও ইবাদতের লক্ষ্য। যাঁর দিকে সে ছুটে যায়, যাঁর দিকে মুখ ফেরায়।"
          },
          {
            "en": "Read this way, the verse's two verbs touch different places. Bakhila concerns the hand and what it holds; istaghna, in as-Sa'di's account, concerns whether the soul still knows its poverty before its Lord. At-Tabari's gloss comes at the same point from another side: the man did not turn to Allah in desire for increase in what he had been given. In both, being free of need is less a fact about how much a person owns than a stance he takes toward Allah.",
            "bn": "এভাবে পড়লে আয়াতের দুই ক্রিয়া দুই জায়গা ছোঁয়। বাখিলা হাত আর হাতের জিনিস নিয়ে। সা'দীর ব্যাখ্যায় ইসতাগনা এই প্রশ্ন নিয়ে: রবের সামনে নিজের দারিদ্র্য মন এখনো চেনে কি না। তাবারীর ব্যাখ্যা অন্য দিক থেকে একই জায়গায় পৌঁছায়। যা দেওয়া হয়েছিল তাতে বাড়তি পাওয়ার আশায় লোকটা আল্লাহর দিকে আগ্রহ নিয়ে ফেরেনি। দুই ব্যাখ্যাতেই অমুখাপেক্ষিতা কারও সম্পদের পরিমাণের ব্যাপার কম। বেশি হলো আল্লাহর প্রতি তার মনোভাবের ব্যাপার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Mentioned, Not Settled",
          "bn": "একটি নাম, মীমাংসা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays, through ad-Dahhak from Ibn 'Abbas, that the passage was revealed about Umayya ibn Khalaf. He gives it without a grading and adds nothing to it, and none of the other commentaries read for this verse repeats it. It is mentioned here as a report al-Qurtubi carries, not as established fact, and nothing in this article is built on it. The other report al-Qurtubi gives, through 'Ikrimah from Ibn 'Abbas, matches the wording already quoted above: miserly with his wealth, free of need of his Lord.",
            "bn": "কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে অংশটি উমাইয়া ইবন খালাফ সম্পর্কে নাযিল হয়েছিল। তিনি এর কোনো মান উল্লেখ করেন না, কিছু যোগও করেন না। এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরেও এ বর্ণনা নেই। তাই এখানে এর উল্লেখ শুধু কুরতুবীর আনা এক বর্ণনা হিসেবে, প্রতিষ্ঠিত তথ্য হিসেবে নয়। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। ইকরিমা থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে কুরতুবীর অন্য বর্ণনাটি উপরে আসা কথার সঙ্গেই মেলে: সম্পদ নিয়ে কৃপণতা, আর রবের অমুখাপেক্ষী হওয়া।"
          },
          {
            "en": "No commentary read for this verse attaches a hadith to it on its own. The verse is recited, together with 92:5 to 92:10, at the close of a narration from 'Ali in Sahih al-Bukhari that Ibn Kathir cites. That narration is set out in the articles on 92:4 and 92:7 and is not retold here; its subject is the easing of 92:7 and 92:10 rather than the two verbs of this verse. Ibn Kathir's further reports on the same question likewise belong with 92:10.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর আলাদা করে এর সঙ্গে কোনো হাদীস জোড়ে না। ইবন কাসীর সহীহ বুখারী থেকে আলী (রাঃ)-এর একটি বর্ণনা আনেন, যার শেষে ৯২:৫ থেকে ৯২:১০ পর্যন্ত আয়াতগুলোর সঙ্গে এ আয়াতটিও তিলাওয়াত করা হয়েছে। সে বর্ণনা ৯২:৪ ও ৯২:৭ আয়াতের লেখায় বলা হয়েছে, এখানে আর দোহরানো হচ্ছে না। তার বিষয় ৯২:৭ ও ৯২:১০ আয়াতের সহজ করে দেওয়া, এ আয়াতের দুই ক্রিয়া নয়। একই প্রশ্নে ইবন কাসীরের অন্য বর্ণনাগুলোও ৯২:১০ আয়াতের আলোচনার জিনিস।"
          },
          {
            "en": "Whatever is made of the report about Umayya, the verse's wording is general: man, whoever. It draws a portrait of a miser who counts himself free of need. It describes this type of person as the text describes him, and licenses nothing against any living person or community. It gives no one a warrant to point at a neighbour, a relative, a rich family or a group and call them this man. Its proper use is as a mirror held up to the reader's own hand and heart.",
            "bn": "উমাইয়া সম্পর্কিত বর্ণনা নিয়ে যে যা-ই ভাবুন, আয়াতের শব্দ সাধারণ: মান, যে-ই হোক। আয়াতটি এমন এক কৃপণের ছবি আঁকে, যে নিজেকে অমুখাপেক্ষী ভাবে। আয়াত শুধু এই ধরনের মানুষের বর্ণনা দেয়, এর বেশি কিছু নয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, কোনো ধনী পরিবার বা কোনো দলের দিকে আঙুল তুলে তাদের এই লোক বলে দাগানোর অধিকার এ আয়াত কাউকে দেয় না। এর আসল ব্যবহার আয়না হিসেবে, যা পাঠক ধরবেন নিজের হাত আর নিজের মনের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting What Is Owed",
          "bn": "পাওনার হিসাব কষা"
        },
        "p": [
          {
            "en": "The readings above turn into plain questions. The narrowest asks about the zakat: has it been worked out and paid, in full and on time? The wider readings ask about what lies beyond it: the surplus, spending in good, the recommended giving as-Sa'di names. At-Tabari's gloss adds a direction. Wealth that Allah bestowed has ends He commanded, and the question is whether it reaches them. A practical start is to write down what is owed and to whom, and then, separately, what will be given beyond that.",
            "bn": "উপরের পাঠগুলো সহজ কিছু প্রশ্নে রূপ নেয়। সবচেয়ে সরু পাঠ জাকাতের কথা জিজ্ঞেস করে: হিসাব কি কষা হয়েছে, পুরোটা কি সময়মতো আদায় হয়েছে? প্রশস্ত পাঠগুলো জিজ্ঞেস করে এর বাইরের কথা: উদ্বৃত্ত, ভালো কাজে খরচ, সা'দী যে নফল দানের কথা বলেন। তাবারীর ব্যাখ্যা একটা দিকও দেখায়। আল্লাহর দেওয়া সম্পদের জন্য তাঁর আদেশ করা খাত আছে। প্রশ্ন হলো, সম্পদ সেখানে পৌঁছায় কি না। শুরুটা হতে পারে লিখে রাখা দিয়ে: কার কাছে কী পাওনা। তারপর আলাদা করে লেখা, এর বাইরে কী দেওয়া হবে।"
          },
          {
            "en": "The second verb asks something no written account can show. Istaghna, whether in himself, of his Lord or of His reward, describes a person who has stopped feeling his need. A simple check follows from that: whether ease and comfort make one's turning to Allah more frequent or less. As-Sa'di places the soul's success in its Lord being the one it loves and seeks. Giving loosens the first knot; remembering that one stands in need before Allah loosens the second.",
            "bn": "দ্বিতীয় ক্রিয়াটা এমন কিছু জিজ্ঞেস করে, যা কোনো লেখা হিসাবে ধরা পড়ে না। ইসতাগনা, নিজের মধ্যে হোক, রবের হোক বা তাঁর প্রতিদানের, এমন মানুষের কথা বলে যে নিজের প্রয়োজন টের পাওয়া ছেড়ে দিয়েছে। এখান থেকে একটা সহজ যাচাই আসে। স্বচ্ছলতা আর আরাম আসলে আল্লাহর দিকে ফেরা বাড়ে, নাকি কমে? সা'দী আত্মার সাফল্য রাখেন এখানে যে তার রবই হবেন তার ভালোবাসা আর তার খোঁজের লক্ষ্য। দান প্রথম গিঁটটা আলগা করে। আল্লাহর সামনে নিজের প্রয়োজনের কথা মনে রাখা আলগা করে দ্বিতীয়টা।"
          }
        ]
      }
    ]
  },
  "92:10": {
    "sections": [
      {
        "h": {
          "en": "One Word Changed at the End",
          "bn": "বদলেছে শুধু শেষ শব্দ"
        },
        "p": [
          {
            "en": "Fa-sanuyassiruhu lil-'usra: We will ease him toward hardship. The verse is two words in Arabic, and the first of them has just been heard. In 92:7 the same word told what would follow for the person who gives, guards himself and affirms the best. Here it tells what follows for the person who withholds, counts himself free of need and denies the best. Only the last word has changed, from al-yusra, ease, to al-'usra, hardship.",
            "bn": "ফাসানুয়াসসিরুহু লিল-উসরা: তবে আমি তাকে কঠিনের দিকে সহজ করে দেব। আরবিতে আয়াতটি দুই শব্দের, আর প্রথম শব্দটি একটু আগেই শোনা গেছে। ৯২:৭ আয়াতে হুবহু এই শব্দ জানিয়েছিল, যে দেয়, নিজেকে বাঁচিয়ে চলে আর উত্তমকে সত্য বলে মানে, তার জন্য কী আসছে। এখানে তা জানাচ্ছে, যে আটকে রাখে, নিজেকে অমুখাপেক্ষী ভাবে আর উত্তমকে অস্বীকার করে, তার জন্য কী আসছে। বদলেছে কেবল শেষ শব্দ। আল-ইউসরা, অর্থাৎ সহজ, হয়ে গেছে আল-উসরা, অর্থাৎ কঠিন।"
          },
          {
            "en": "The reflections on 92:7 and 92:8 have already gone through the two portraits, the acts on each side, and what it means for a person to be eased. This one keeps to what is left, and what is left is a puzzle. Easing is a kind word. A listener expects it to lead somewhere pleasant, as it did three verses earlier. So what can it mean to make the way easy for a man when it leads to hardship itself?",
            "bn": "দুটি ছবি, দুই পক্ষের কাজগুলো, আর মানুষকে সহজ করে দেওয়া বলতে কী বোঝায়, এসব কথা ৯২:৭ ও ৯২:৮ আয়াতের আলোচনায় এসে গেছে। এখানে থাকছে বাকিটুকু, আর সেই বাকিটুকু একটা ধাঁধা। সহজ করে দেওয়া কথাটা মমতার। শুনলে মনে হয় সামনে ভালো কিছু আছে, তিনটি আয়াত আগে যেমন ছিল। তাহলে পথের শেষে যদি কঠিনই থাকে, সে পথ সহজ করে দেওয়ার মানে কী?"
          }
        ]
      },
      {
        "h": {
          "en": "Is There Easing in Hardship?",
          "bn": "কঠিনের মধ্যে আবার সহজ কী"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings the question from al-Farra', who puts it in an objector's mouth: how did He say, We will ease him toward hardship, and is there any easing in hardship? The answer rests on the pair. Easing, al-Farra' says, belongs in origin to what gladdens. But when two statements are brought together, one about good and the other about evil, the word may come in both. The first half of the pair, in other words, lends its verb to the second.",
            "bn": "প্রশ্নটা কুরতুবী আনেন ফাররার কাছ থেকে। ফাররা তা বসান এক আপত্তিকারীর মুখে: আল্লাহ কীভাবে বললেন, তাকে কঠিনের দিকে সহজ করে দেব? কঠিনের মধ্যে কি সহজ কিছু আছে? উত্তরটা দাঁড়িয়ে আছে জোড়ার উপর। ফাররা বলেন, সহজ করা কথাটা মূলে আনন্দের বিষয়ের জন্য। তবে দুটি কথা যখন পাশাপাশি আসে, একটি ভালোর আর অন্যটি মন্দের, তখন শব্দটা দুই জায়গাতেই আসতে পারে। মানে, জোড়ার প্রথম অংশ তার ক্রিয়াটি দ্বিতীয় অংশকে ধার দেয়।"
          },
          {
            "en": "His example is a phrase the Qur'an uses of punishment: give them tidings of a painful punishment. Good tidings too, he says, belong in origin to what gladdens, and there too the word came to serve both sides. The reflection on 84:24 is given to that phrase and to other explanations of it. At-Tabari answers the same way without naming al-Farra'. There is no easing in hardship, he says; the wording follows from the easing spoken of first, in 92:7, and where good and evil are mentioned together the verb is allowed for both.",
            "bn": "তাঁর উদাহরণ শাস্তি নিয়ে কুরআনের একটি বাক্য: তাদের যন্ত্রণাদায়ক শাস্তির সুসংবাদ দাও। তিনি বলেন, সুসংবাদও মূলে আনন্দের বিষয়ের জন্য, অথচ সেখানেও শব্দটা দুই দিকেই চলেছে। ৮৪:২৪ আয়াতের আলোচনা ওই বাক্য আর তার অন্য ব্যাখ্যাগুলো নিয়েই। তাবারীও একই উত্তর দেন, ফাররার নাম না নিয়ে। তিনি বলেন, কঠিনের মধ্যে সহজ কিছু নেই। কথাটা এভাবে এসেছে আগে ৯২:৭ আয়াতে সহজ করার কথা আছে বলে। ভালো আর মন্দ যেখানে একসঙ্গে বলা হয়, সেখানে ক্রিয়াটি দুটির জন্যই চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flock Ready to Give Birth",
          "bn": "বাচ্চা দিতে তৈরি পাল"
        },
        "p": [
          {
            "en": "Both men also explain the verb from the speech of the Arabs, and there it carries no promise of pleasure. People say of a man's flock, qad yassarat, when the animals have given birth or are ready to. At-Tabari opens with this: We will make him ready, sa-nuhayyi'uhu, in this world, for the hard trait. Al-Farra', as al-Qurtubi quotes him, has the same gloss and the same flock. Both cite a poet's line about two men who claim to be masters, and who are masters only because their flocks have given birth.",
            "bn": "দুজনেই ক্রিয়াটি আরবদের মুখের কথা থেকেও বোঝান, আর সেখানে এতে সুখের কোনো আশ্বাস নেই। কারও ছাগল-ভেড়ার পাল বাচ্চা দিলে বা বাচ্চা দেওয়ার জন্য তৈরি হলে আরবরা বলে, কাদ ইয়াসসারাত। তাবারী শুরুই করেন এটা দিয়ে: আমি তাকে দুনিয়াতে কঠিন স্বভাবটির জন্য তৈরি করে দেব, সানুহাইয়িউহু। কুরতুবীর উদ্ধৃতিতে ফাররার ব্যাখ্যাও এটাই, উদাহরণও সেই পাল। দুজনেই এক কবির চরণ আনেন। তাতে দুই লোক নিজেদের সর্দার বলে দাবি করে, অথচ তাদের সর্দারি শুধু এই কারণে যে তাদের পাল বাচ্চা দিয়েছে।"
          },
          {
            "en": "The two explanations do different work. On the first, easing keeps its pleasant sense, and its partner in 92:7 is what lets it stand beside hardship. On the second, the word speaks of being made ready, and a person can be made ready for something bad as well as for something good. Al-Baghawi takes this second road: We will make him ready for evil, until he does what does not please Allah and the Fire becomes due to him. At-Tabari and al-Farra' give both explanations and do not set one against the other.",
            "bn": "দুই ব্যাখ্যার কাজ দুই রকম। প্রথমটিতে সহজ করা কথাটার মিষ্টি অর্থ বহাল থাকে, আর ৯২:৭ আয়াতের জোড়াটাই তাকে কঠিনের পাশে বসার সুযোগ দেয়। দ্বিতীয়টিতে শব্দটা বলে তৈরি করে দেওয়ার কথা, আর মানুষ ভালোর জন্য যেমন তৈরি হতে পারে, মন্দের জন্যও পারে। বাগাভী এই দ্বিতীয় পথেই হাঁটেন: আমি তাকে মন্দের জন্য তৈরি করে দেব, শেষে সে এমন কাজ করবে যাতে আল্লাহ সন্তুষ্ট নন, আর তার জন্য আগুন অবধারিত হবে। তাবারী ও ফাররা দুটি ব্যাখ্যাই দেন, একটিকে অন্যটির বিপক্ষে দাঁড় করান না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Good Grows Heavy",
          "bn": "ভালো কাজ যখন ভারী"
        },
        "p": [
          {
            "en": "A third explanation turns the verse around. Al-Qurtubi relays it under the words it was said, naming nobody: We will make the means of good and righteousness hard for him, until doing them is difficult for him. Al-Baghawi has it from Muqatil in a shorter form: We make it hard for him to come to any good. On this reading the verse is not describing a smooth road into evil. What the man meets is good that has become a burden to him.",
            "bn": "তৃতীয় একটি ব্যাখ্যা আয়াতটিকে উল্টো দিক থেকে পড়ে। কুরতুবী তা আনেন 'বলা হয়েছে' বলে, কারও নাম না নিয়ে: আমি তার জন্য কল্যাণ ও নেকির উপায়গুলো কঠিন করে দেব, শেষে সেগুলো করা তার পক্ষে কষ্টকর হয়ে উঠবে। বাগাভী কথাটা আনেন মুকাতিল থেকে, আরও ছোট করে: কোনো ভালো কাজে আসা আমি তার জন্য কঠিন করে দিই। এ পাঠে মন্দের দিকে মসৃণ কোনো রাস্তার কথা নেই। লোকটার সামনে আছে ভালো কাজ, যা তার কাছে বোঝা হয়ে গেছে।"
          },
          {
            "en": "Set this beside al-Qurtubi's own words on 92:7 and the two verses answer each other closely. There he spoke of guidance to the means of good until doing them is easy; here, of the means of good until doing them is hard. Ma'arif al-Qur'an, which reads 92:7 to 92:10 together, joins both directions and offers the thought only as probable: the second group will feel comfortable with the deeds of Hell and uneasy with the deeds of Paradise. Its remark that the person himself is eased is in the reflection on 92:7.",
            "bn": "৯২:৭ আয়াতে কুরতুবীর নিজের কথার পাশে এটা রাখলে দেখা যায়, দুই আয়াত বেশ কাছাকাছি ভাষায় একে অন্যের জবাব দেয়। সেখানে তিনি বলেছিলেন কল্যাণের উপায়ের দিকে পথ দেখানোর কথা, যাতে তা করা সহজ হয়ে যায়। এখানে সেই কল্যাণের উপায়ই, কিন্তু তা করা হয়ে যায় কঠিন। মাআরিফুল কুরআন ৯২:৭ ও ৯২:১০ আয়াতকে মাঝের আয়াতসহ একসঙ্গে পড়ে, আর দুটি দিককেই এক জায়গায় আনে, তবে কেবল সম্ভাবনা হিসেবে: দ্বিতীয় দলটি জাহান্নামের কাজে স্বস্তি পাবে, জান্নাতের কাজে অস্বস্তি। মানুষটিকেই সহজ করা হয়, মাআরিফের এ কথা আছে ৯২:৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where This Easing Leads",
          "bn": "এ সহজ পথ কোথায় যায়"
        },
        "p": [
          {
            "en": "The second word is explained in several ways. Al-Qurtubi's own gloss is evil: We will smooth his road to it. At-Tabari carries the same word from Ibn 'Abbas (RA) by way of 'Ikrima, and Ibn Kathir has the path of evil. Al-Qurtubi then relays from Ibn Mas'ud (RA) that it means the Fire. Ma'arif al-Qur'an goes the same way: 'usra literally denotes extreme distress, it says, and here refers to Hell.",
            "bn": "দ্বিতীয় শব্দটির ব্যাখ্যা কয়েক রকম। কুরতুবীর নিজের ব্যাখ্যা হলো মন্দ: আমি তার জন্য সেদিকের রাস্তা সহজ করে দেব। তাবারী একই শব্দ আনেন ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর ইবন কাসীর বলেন মন্দের পথ। এরপর কুরতুবী ইবন মাসউদ (রাঃ) থেকে আনেন, এর অর্থ আগুন। মাআরিফুল কুরআনও সেদিকেই যায়। তার ভাষায় উসরার আভিধানিক অর্থ চরম কষ্ট, আর এখানে তা দিয়ে জাহান্নাম বোঝানো হয়েছে।"
          },
          {
            "en": "At-Tabari's own wording looks at conduct. The hardship meant here, he says, is acting by what Allah dislikes and is not pleased with. As-Sa'di names a condition and a character together: the hard state and the blameworthy traits, so that the person is eased toward evil wherever he may be. Al-Muyassar speaks of the causes of misery, and goes straight on to the wealth he withheld, which will not help him when he falls into the Fire. That last point belongs to 92:11.",
            "bn": "তাবারীর নিজের কথা আচরণ নিয়ে। তিনি বলেন, এখানে কঠিন মানে এমন কাজ করা যা আল্লাহ অপছন্দ করেন, যাতে তিনি সন্তুষ্ট নন। সা'দী একসঙ্গে বলেন অবস্থা ও স্বভাবের কথা: কঠিন অবস্থা আর নিন্দনীয় স্বভাব, ফলে লোকটি যেখানেই থাকুক মন্দ তার জন্য সহজ হয়ে থাকে। মুয়াসসার বলে দুর্ভাগ্যের উপায়গুলোর কথা, তারপর সোজা চলে যায় তার আটকে রাখা সম্পদে, যা আগুনে পড়ার সময় তার কোনো কাজে আসবে না। শেষ কথাটা আসলে ৯২:১১ আয়াতের।"
          },
          {
            "en": "Some of these name the road and others name its end. Al-Baghawi's sentence, given above, has both, since the deeds come first and the Fire becomes due after them, and Ma'arif too speaks of deeds that lead there. That is only an observation about their wording. Hardship as conduct, hardship as character and hardship as destination each has its named source, and the commentaries read here leave the readings side by side.",
            "bn": "এর কোনোটি বলে রাস্তার কথা, কোনোটি রাস্তার শেষের কথা। উপরে দেওয়া বাগাভীর বাক্যে দুটোই আছে, কারণ সেখানে কাজ আসে আগে, আগুন অবধারিত হয় তার পরে। মাআরিফও এমন কাজের কথা বলে, যা সেখানে নিয়ে যায়। এটা শুধু তাঁদের ভাষা মিলিয়ে দেখা, এর বেশি কিছু নয়। কঠিন মানে আচরণ, কঠিন মানে স্বভাব, কঠিন মানে গন্তব্য: প্রতিটি কথার পেছনে নাম ধরে সূত্র আছে, আর এখানে পড়া তাফসীরগুলো কথাগুলোকে পাশাপাশিই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Came Before the Easing",
          "bn": "সহজ করার আগে যা ছিল"
        },
        "p": [
          {
            "en": "The order of the passage is plain, and it can be stated without entering any argument. Withholding, self-sufficiency and denial come first, in 92:8 and 92:9. The easing toward hardship comes after them, tied to them by the opening fa, then. Ibn Kathir sets 6:110 beside this verse. He adds a general statement about those who intend good and those who intend evil, and about the decree, which is given in the reflection on 92:7.",
            "bn": "অংশটির ক্রম স্পষ্ট, কোনো বিতর্কে না গিয়েই তা বলা যায়। আটকে রাখা, নিজেকে অমুখাপেক্ষী ভাবা আর অস্বীকার করা আসে আগে, ৯২:৮ ও ৯২:৯ আয়াতে। কঠিনের দিকে সহজ করে দেওয়া আসে তার পরে, শুরুর ফা, অর্থাৎ তবে, তাকে আগের কথার সঙ্গে বেঁধে রাখে। ইবন কাসীর এ আয়াতের পাশে রাখেন ৬:১১০। যারা ভালো চায় আর যারা মন্দ চায়, তাদের নিয়ে এবং তাকদীর নিয়ে তাঁর একটি সাধারণ কথাও আছে। সেটি দেওয়া হয়েছে ৯২:৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "'Ali (RA) narrates that the Prophet ﷺ recited this passage, down to this verse, after people at a funeral had asked whether they should rely on what is written and give up work. The answer he gave them was to act (Sahih al-Bukhari 4945, set out in the reflection on 92:4). At-Tabari places several versions of that narration under this very verse. How the decree and human choice stand together is not argued here. What is kept is the answer the questioners received, and the order in which the verses speak.",
            "bn": "আলী (রাঃ) বর্ণনা করেন, এক জানাজায় লোকেরা জানতে চেয়েছিল, যা লেখা আছে তার উপর ভরসা করে তারা আমল ছেড়ে দেবে কি না। এর পরেই নবী ﷺ এ আয়াত পর্যন্ত অংশটি তিলাওয়াত করেন। তিনি তাদের উত্তর দিয়েছিলেন, আমল করো (সহীহ বুখারী ৪৯৪৫, বিস্তারিত আছে ৯২:৪ আয়াতের আলোচনায়)। তাবারী ওই বর্ণনার কয়েকটি রূপ ঠিক এই আয়াতের নিচেই এনেছেন। তাকদীর আর মানুষের ইচ্ছা কীভাবে একসঙ্গে চলে, সে তর্ক এখানে নয়। এখানে থাকছে প্রশ্নকারীদের পাওয়া উত্তর, আর আয়াতগুলোর কথা বলার ক্রম।"
          }
        ]
      },
      {
        "h": {
          "en": "When Withholding Earns Praise",
          "bn": "না দেওয়াও যখন প্রশংসার"
        },
        "p": [
          {
            "en": "Under this verse al-Qurtubi also takes up a question of measure. The scholars say, he writes, that this verse and others, such as 2:274 on those who spend by night and by day, secretly and openly, establish that generosity is among the noble traits and miserliness among the lowest. Then he guards both words against loose use. A person is not generous merely for giving, nor a miser merely for keeping. It depends on whether giving was in place.",
            "bn": "এ আয়াতের নিচে কুরতুবী মাপের একটা প্রশ্নও তোলেন। তিনি লেখেন, আলেমরা বলেন, এ আয়াত আর এমন আরও আয়াত প্রমাণ করে যে দানশীলতা মহৎ স্বভাবের অংশ, আর কৃপণতা সবচেয়ে নিচু স্বভাবের। যেমন ২:২৭৪, যেখানে আছে রাতে ও দিনে, গোপনে ও প্রকাশ্যে খরচ করা মানুষের কথা। তারপর তিনি শব্দ দুটির ঢিলেঢালা ব্যবহার ঠেকান। শুধু দিলেই কেউ দানশীল হয় না, শুধু রেখে দিলেই কেউ কৃপণ হয় না। দেখতে হয়, জায়গাটা দেওয়ার ছিল কি না।"
          },
          {
            "en": "The generous one, he says, is not the one who gives where giving is out of place, and the miser is not the one who withholds where withholding is in place. The generous one gives where giving belongs; the miser withholds where giving belongs. He adds a test by outcome. Whoever gains reward and praise by what he gives is generous. Whoever comes to deserve blame or punishment by what he withholds is a miser.",
            "bn": "তিনি বলেন, যেখানে দেওয়ার কথা নয় সেখানে যে দেয়, সে দানশীল নয়। আর যেখানে না দেওয়াই ঠিক, সেখানে যে দেয় না, সে কৃপণ নয়। দানশীল সে, যে দেওয়ার জায়গায় দেয়। কৃপণ সে, যে দেওয়ার জায়গায় আটকে রাখে। ফল দেখে চেনার একটা উপায়ও তিনি বলে দেন। দিয়ে যে সওয়াব ও প্রশংসা পায়, সে দানশীল। না দিয়ে যে নিন্দা বা শাস্তির যোগ্য হয়, সে কৃপণ।"
          },
          {
            "en": "That leaves two people who are easily misnamed. One gives and gains neither reward nor praise, only blame; al-Qurtubi calls him wasteful, and the reflections on 17:26 and 25:67 deal with waste and the middle way. The other withholds, and what he earns by it is praise, with no blame or punishment. He is among the people of sound judgement, al-Qurtubi says, fit to be put in charge of other people's wealth because he manages well and decides soundly.",
            "bn": "বাকি থাকে দুজন, যাদের সহজেই ভুল নামে ডাকা হয়। একজন দেয়, কিন্তু সওয়াবও পায় না, প্রশংসাও না, পায় শুধু নিন্দা। কুরতুবী তাকে বলেন অপচয়কারী। অপচয় আর মাঝামাঝি পথের কথা আছে ১৭:২৬ ও ২৫:৬৭ আয়াতের আলোচনায়। অন্যজন দেয় না, আর তাতে নিন্দা বা শাস্তি নয়, প্রশংসাই পায়। কুরতুবী বলেন, সে সুবিবেচক মানুষদের একজন। সে ভালোভাবে সামলায়, ঠিক সিদ্ধান্ত নেয়, তাই অন্যের সম্পদের দায়িত্বও তার হাতে দেওয়া চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here, Not Retold",
          "bn": "শুধু উল্লেখ, কাহিনি নয়"
        },
        "p": [
          {
            "en": "Some commentaries attach stories of an occasion to this passage. The ones about Abu Bakr (RA), Bilal (RA) and Umayya ibn Khalaf are taken up in the reflections on 92:20 and 92:8, along with what the sources say of their standing, so they are not retold here. The verse can be understood without them. No one is named here as its man, since the wording is open: whoever withholds. What follows in the verse is tied to what a person does, not to a name.",
            "bn": "কোনো কোনো তাফসীর এ অংশের সঙ্গে নাজিলের উপলক্ষ হিসেবে কিছু ঘটনা যুক্ত করে। আবু বকর (রাঃ), বিলাল (রাঃ) ও উমাইয়া ইবন খালাফকে নিয়ে বর্ণনাগুলো আছে ৯২:২০ ও ৯২:৮ আয়াতের আলোচনায়, সূত্রগুলো সেগুলোর মান নিয়ে কী বলে তা-সহ। তাই এখানে আর বলা হলো না। সেগুলো ছাড়াও আয়াতটি বোঝা যায়। এ আয়াতের লোকটি কে, এখানে তার কোনো নাম বলা হচ্ছে না, কারণ কথাটা খোলা: যে-ই আটকে রাখে। আয়াতে এরপর যা আসে, তা বাঁধা মানুষের কাজের সঙ্গে, কোনো নামের সঙ্গে নয়।"
          },
          {
            "en": "A narration in Sahih al-Bukhari (1442), from Abu Hurayra (RA), has the same two people in it, though in al-Bukhari's wording it does not mention this verse. Every day two angels come down. One asks Allah to make good what the giver spends, and the other asks for loss to the one who withholds. Its full wording is in the reflection on 36:47. Verse and hadith meet at one point: holding back what should be given is not without consequence.",
            "bn": "সহীহ বুখারীর একটি হাদিসেও (১৪৪২) এই দুই রকম মানুষের কথা আছে, আবু হুরায়রা (রাঃ) থেকে। তবে বুখারীর ভাষ্যে এ আয়াতের উল্লেখ নেই। প্রতিদিন দুজন ফেরেশতা নেমে আসেন। একজন আল্লাহর কাছে চান, দাতা যা খরচ করে তা যেন পূরণ হয়ে যায়। অন্যজন চান, যে আটকে রাখে তার যেন ক্ষতি হয়। হাদিসটির পুরো ভাষ্য আছে ৩৬:৪৭ আয়াতের আলোচনায়। আয়াত আর হাদিস এক জায়গায় এসে মেলে: যা দেওয়ার কথা, তা আটকে রাখার ফল আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Kept Safe",
          "bn": "নিরাপদ থাকার দোয়া"
        },
        "p": [
          {
            "en": "As-Sa'di ends his note on this verse with a prayer: we ask Allah for safety. The verse describes a man who withholds, counts himself free of need and denies the best, and it says what follows for him. It licenses nothing against any living person or community. No reader may look at someone's money, sins or troubles and call that person eased toward hardship, because the verse gives no reader knowledge of where anyone stands with Allah.",
            "bn": "সা'দী এ আয়াতের ব্যাখ্যা শেষ করেন দোয়া দিয়ে: আমরা আল্লাহর কাছে নিরাপত্তা চাই। আয়াতটি এমন একজনের কথা বলে যে আটকে রাখে, নিজেকে অমুখাপেক্ষী ভাবে আর উত্তমকে অস্বীকার করে। তার জন্য কী আসছে, তাও বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি এ আয়াত দেয় না। কারও টাকাপয়সা, গুনাহ বা বিপদ দেখে কোনো পাঠক বলতে পারেন না যে তাকে কঠিনের দিকে সহজ করে দেওয়া হয়েছে। আল্লাহর কাছে কার অবস্থান কোথায়, সে জ্ঞান আয়াত কোনো পাঠকের হাতে দেয় না।"
          },
          {
            "en": "The word hardship needs the same care. The commentaries read here explain it under this verse as evil or its path, blameworthy traits, acts Allah dislikes, the causes of misery, or the Fire. Even the hard state in as-Sa'di's note is explained by him as being eased toward evil. None of them explains the word as poverty or illness. So the verse gives no ground for reading a poor person's need or a sick person's pain as a sign of sin. It speaks of a man who withholds, not of a life that is hard.",
            "bn": "কঠিন শব্দটা নিয়েও একই সাবধানতা দরকার। এখানে পড়া তাফসীরগুলো এ আয়াতে এর ব্যাখ্যা দেয় মন্দ বা মন্দের পথ, নিন্দনীয় স্বভাব, আল্লাহর অপছন্দের কাজ, দুর্ভাগ্যের উপায় কিংবা আগুন বলে। সা'দীর লেখায় যে কঠিন অবস্থার কথা আছে, সেটিও তিনি বোঝান মন্দের দিকে সহজ হয়ে যাওয়া দিয়ে। দারিদ্র্য বা অসুস্থতা বলে কেউ শব্দটির ব্যাখ্যা দেয় না। তাই গরিবের অভাব বা রোগীর কষ্টকে গুনাহের চিহ্ন বলে পড়ার কোনো ভিত্তি এ আয়াতে নেই। আয়াতটি বলে এমন একজনের কথা যে আটকে রাখে, কষ্টে থাকা কোনো জীবনের কথা নয়।"
          },
          {
            "en": "Nor is it a sentence to read over oneself. Someone who finds prayer heavy, or giving difficult, has not been told by this verse that the road is closed. Those who asked the Prophet ﷺ were told to act, and that answer still holds. So the use of the verse is practical. Think of one thing that is due and has been held back: the zakat, a debt, help a relative needs. Give it while it still feels hard, and ask Allah for the safety as-Sa'di asked for.",
            "bn": "নিজের বিরুদ্ধে রায় হিসেবেও এ আয়াত পড়ার নয়। কারও হয়তো নামাজ ভারী লাগে, কিংবা দিতে কষ্ট হয়। রাস্তা বন্ধ হয়ে গেছে, এ আয়াত তাঁকে এমন কথা বলেনি। যাঁরা নবী ﷺ-কে জিজ্ঞেস করেছিলেন, তাঁদের বলা হয়েছিল আমল করতে, আর সে উত্তর আজও বহাল। তাই এ আয়াতের ব্যবহার হাতে-কলমে। এমন একটা পাওনার কথা ভাবুন যা আটকে আছে: জাকাত, ঋণ, কোনো আত্মীয়ের দরকারি সাহায্য। কষ্ট লাগতে লাগতেই সেটা দিয়ে দিন, আর সা'দী যে নিরাপত্তা চেয়েছেন, আল্লাহর কাছে সেটাই চান।"
          }
        ]
      }
    ]
  },
  "92:11": {
    "sections": [
      {
        "h": {
          "en": "Six Words After the Portrait",
          "bn": "ছবির শেষে ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Wa-ma yughni 'anhu maluhu idha taradda: and what will his wealth avail him when he falls? The verse is six Arabic words, and it closes the second of the two portraits that Surat al-Layl draws. The first, in 92:5 to 92:7, is of a person who gives. The second, in 92:8 to 92:10, is of the man who withholds, thinks himself free of need and denies al-husna, the best. Verse 92:11 is the last thing said about him.",
            "bn": "ওয়ামা ইউগনী আনহু মালুহু ইযা তারাদ্দা: সে যখন পড়ে যাবে, তার সম্পদ তখন তার কী কাজে আসবে? আরবিতে আয়াতটি ছয়টি শব্দের। সূরা লাইল দুই রকম মানুষের ছবি আঁকে, আর এ আয়াতে এসে দ্বিতীয় ছবিটা শেষ হয়। প্রথম ছবি ৯২:৫ থেকে ৯২:৭ পর্যন্ত, সেখানে আছে দানশীল মানুষ। দ্বিতীয় ছবি ৯২:৮ থেকে ৯২:১০ পর্যন্ত। সে কৃপণতা করে, নিজেকে কারও মুখাপেক্ষী ভাবে না, আর আল-হুসনা, অর্থাৎ উত্তমকে মিথ্যা বলে। তার সম্পর্কে শেষ কথাটি ৯২:১১।"
          },
          {
            "en": "The verse before it, 92:10, says he will be eased toward hardship, and the verse after it, 92:12, turns to another subject: upon Us is the guidance. Both are named here only to place the verse; this article stays with the words between them. Those words hold two questions the commentators work through. Is the little word ma a denial or a question? And what does taradda mean: to die, or to fall into the Fire? They differ, and their difference is kept here as they leave it.",
            "bn": "আগের আয়াত ৯২:১০ বলে, তার জন্য কঠিন পথ সহজ করে দেওয়া হবে। পরের আয়াত ৯২:১২ চলে যায় অন্য প্রসঙ্গে: পথ দেখানোর দায়িত্ব আমারই। আয়াতটির অবস্থান বোঝাতেই শুধু এ দুটির নাম এল। এ লেখা থাকবে মাঝখানের শব্দগুলো নিয়ে। সেখানে দুটি প্রশ্ন আছে, যা নিয়ে তাফসীরকারেরা আলোচনা করেছেন। ছোট্ট শব্দ মা কি অস্বীকৃতি, নাকি প্রশ্ন? আর তারাদ্দা মানে কী: মারা যাওয়া, নাকি আগুনে পড়ে যাওয়া? এ নিয়ে তাঁদের মতভেদ আছে। সে মতভেদ তাঁরা যেভাবে রেখে গেছেন, এখানেও সেভাবেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Denial or a Rebuke",
          "bn": "অস্বীকৃতি, নাকি ভর্ৎসনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi takes up the first question directly. Ma, he writes, can be read as a denial, jahd, meaning: his wealth will not avail him anything. It can also be read as a question whose meaning is rebuke, tawbikh: what thing will avail him when he perishes and falls into Jahannam! He sets the two side by side and does not choose. Both end in the same place, that the wealth does nothing for him, but by different roads: the first states it, the second demands an answer and leaves him without any.",
            "bn": "প্রথম প্রশ্নটা কুরতুবী সরাসরি তোলেন। তাঁর মতে মা শব্দটিকে অস্বীকৃতি, অর্থাৎ জাহদ হিসেবে পড়া যায়। তখন অর্থ দাঁড়ায়: তার সম্পদ তার কোনোই কাজে আসবে না। আবার একে এমন প্রশ্ন হিসেবেও পড়া যায়, যার আসল অর্থ ভর্ৎসনা, অর্থাৎ তাওবীখ: সে যখন ধ্বংস হয়ে জাহান্নামে পড়বে, তখন কোন জিনিসটা তার কাজে আসবে! দুটি পাঠ তিনি পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। দুই পথেই পৌঁছানো যায় একই জায়গায়: সম্পদ তার কিছুই করে না। তবে পথ আলাদা। প্রথমটি কথাটা জানিয়ে দেয়। দ্বিতীয়টি জবাব চায়, আর তাকে জবাবহীন দাঁড় করিয়ে রাখে।"
          },
          {
            "en": "At-Tabari's paraphrase takes the shape of a question: what thing will his wealth ward off from this man, who was stingy with his wealth and thought himself free of need of his Lord, on the Day of Resurrection, when he falls? He sets the scene on that Day. Al-Muyassar puts it as a flat statement: his wealth that he withheld will not benefit him when he falls into the Fire. Ma'arif al-Qur'an's English also reads a negation: and his wealth will not help him when he will fall down.",
            "bn": "তাবারীর ব্যাখ্যা প্রশ্নের আকারে সাজানো: যে লোক নিজের সম্পদ নিয়ে কৃপণতা করেছে আর নিজেকে তার রবের মুখাপেক্ষী ভাবেনি, কিয়ামতের দিন যখন সে পড়ে যাবে, তার সম্পদ তার থেকে কোন জিনিসটা ঠেকাবে? দৃশ্যটা তিনি রাখেন সেই দিনেই। মুয়াসসার কথাটা বলে সোজা বিবৃতিতে: যে সম্পদ সে আটকে রেখেছিল, আগুনে পড়ার সময় তা তার কোনো উপকারে আসবে না। মাআরিফুল কুরআনের ইংরেজি পাঠও না-বাচক: সে যখন পড়ে যাবে, তার সম্পদ তাকে সাহায্য করবে না।"
          },
          {
            "en": "The two translations printed with this verse split the same way. The English asks: and what will his wealth avail him when he falls? The Bengali states: when he perishes, that is, dies, his hoarded wealth will be of no use at all. Al-Qurtubi allowed both readings of ma, so each rendering has a commentator behind it. Notice too that the Bengali has already settled the second question, glossing the fall as death; the commentators, as the next sections show, did not all settle it that way.",
            "bn": "এ আয়াতের সঙ্গে যে দুটি অনুবাদ দেওয়া আছে, সেগুলোও একইভাবে দুই দিকে গেছে। ইংরেজি অনুবাদ প্রশ্ন করে: সে যখন পড়ে যাবে, তার সম্পদ তার কী কাজে আসবে? বাংলা অনুবাদ সরাসরি বলে: যখন সে ধ্বংস হবে, অর্থাৎ মরবে, তখন তার সঞ্চিত সম্পদ কোনোই কাজে আসবে না। কুরতুবী মা শব্দের দুটি পাঠই মেনেছেন, তাই দুই অনুবাদের পেছনেই একজন তাফসীরকারের সমর্থন আছে। খেয়াল করুন, বাংলা অনুবাদ দ্বিতীয় প্রশ্নেরও মীমাংসা করে ফেলেছে, পতনকে বুঝিয়েছে মৃত্যু দিয়ে। পরের অংশগুলো দেখাবে, তাফসীরকারেরা সবাই এভাবে মীমাংসা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Dropping Into Jahannam",
          "bn": "জাহান্নামে গড়িয়ে পড়া"
        },
        "p": [
          {
            "en": "On the second question at-Tabari says plainly that the people of interpretation differed over idha taradda. Some said it means: when he falls into Jahannam, saqata fiha fa-hawa, he dropped into it and plunged. He gives two reports for this. Abu Salih said of the verse: in Jahannam. Qatada said: when he falls into the Fire. Ibn Kathir carries the same reading from Abu Salih, and from Malik from Zayd ibn Aslam: when he falls into the Fire.",
            "bn": "দ্বিতীয় প্রশ্নে তাবারী খোলাখুলি বলেন, ইযা তারাদ্দা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। কেউ কেউ বলেছেন, এর অর্থ: যখন সে জাহান্নামে পড়বে। সাকাতা ফীহা ফাহাওয়া, অর্থাৎ সে তাতে পড়ে নিচে তলিয়ে গেল। এ মতের পক্ষে তিনি দুটি বর্ণনা আনেন। আবু সালিহ আয়াতটি সম্পর্কে বলেছেন: জাহান্নামে। কাতাদা বলেছেন: যখন সে আগুনে পড়বে। ইবন কাসীরও একই মত আনেন আবু সালিহ থেকে, আর মালিকের সূত্রে যায়দ ইবন আসলাম থেকে: যখন সে আগুনে পড়বে।"
          },
          {
            "en": "Al-Qurtubi names Abu Salih and Zayd ibn Aslam for the same reading: he fell into Jahannam. Al-Baghawi names Qatada and Abu Salih: he plunged into Jahannam. Al-Muyassar, which names no authorities, writes this reading straight into its paraphrase: his wealth will not benefit him idha waqa'a fi al-nar, when he falls into the Fire. Across the texts read for this verse, then, the Fire reading has three named authorities behind it, Abu Salih, Qatada and Zayd ibn Aslam.",
            "bn": "কুরতুবী এ মতের জন্য আবু সালিহ আর যায়দ ইবন আসলামের নাম নেন: সে জাহান্নামে পড়ল। বাগাভী নাম নেন কাতাদা আর আবু সালিহের: সে জাহান্নামে তলিয়ে গেল। মুয়াসসার কোনো বর্ণনাকারীর নাম নেয় না, তবে এই অর্থটাই সরাসরি তার ব্যাখ্যায় বসিয়ে দেয়: ইযা ওয়াকাআ ফিন্নার, যখন সে আগুনে পড়বে, তখন তার সম্পদ তার কোনো উপকারে আসবে না। তাহলে এ আয়াতের জন্য পড়া লেখাগুলোয় আগুনে পড়ার ব্যাখ্যার পেছনে আছেন তিনজন বর্ণনাকারী: আবু সালিহ, কাতাদা আর যায়দ ইবন আসলাম।"
          },
          {
            "en": "At-Tabari then states his own weighing. The more correct of the two sayings, he writes, is that it means falling into Jahannam, because that is the known sense of taraddi. When death is meant, the usage is radiya fulan, so-and-so perished, and taradda is seldom said for it. His argument rests on how the word is used: the form with the added ta' and doubled dal is, for him, the verb of falling. That is at-Tabari's preference, reported as his; the other reading has its own authorities.",
            "bn": "এরপর তাবারী নিজের বিচার জানান। তাঁর মতে দুটি মতের মধ্যে বেশি সঠিক হলো জাহান্নামে পড়ার অর্থ। কারণ তারাদ্দী শব্দের পরিচিত অর্থ এটাই। মৃত্যু বোঝাতে চাইলে বলা হয় রাদিয়া ফুলান, অর্থাৎ অমুক ধ্বংস হলো। সে অর্থে তারাদ্দা খুব কমই বলা হয়। তাঁর যুক্তির ভিত্তি শব্দের ব্যবহার। বাড়তি তা আর দ্বিত্ব দাল-ওয়ালা রূপটি তাঁর কাছে পড়ে যাওয়ার ক্রিয়া। এটা তাবারীর নিজের পছন্দ, তাঁর নামেই বলা হলো। অন্য ব্যাখ্যাটির পেছনেও নিজস্ব বর্ণনাকারী আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Simply When He Dies",
          "bn": "নাকি শুধু মৃত্যুর মুহূর্ত"
        },
        "p": [
          {
            "en": "At-Tabari introduces the second reading with the words: others said, rather it means when he dies. All three reports he gives for it go back to Mujahid, two through Layth and the third through Ibn Abi Najih, and each says the same thing: idha mata, when he dies. Ibn Kathir's brief note on the verse opens with this reading, naming Mujahid before the others. Al-Baghawi does the same: Mujahid said, when he dies; only then does he give the Fire reading from Qatada and Abu Salih.",
            "bn": "দ্বিতীয় ব্যাখ্যা তাবারী শুরু করেন এ কথায়: অন্যরা বলেছেন, বরং এর অর্থ, যখন সে মারা যাবে। এর পক্ষে তিনি তিনটি বর্ণনা আনেন, তিনটিই মুজাহিদ পর্যন্ত পৌঁছায়। দুটি এসেছে লাইসের সূত্রে, বাকিটি ইবন আবী নাজীহের সূত্রে। প্রতিটির কথা একই: ইযা মাতা, যখন সে মারা যাবে। ইবন কাসীরের ছোট্ট টীকাও শুরু হয় এই অর্থ দিয়ে, অন্যদের আগে তিনি মুজাহিদের নাম নেন। বাগাভীও তাই করেন: মুজাহিদ বলেছেন, যখন সে মারা যাবে। আগুনে পড়ার ব্যাখ্যা তিনি আনেন এরপরে, কাতাদা আর আবু সালিহের নামে।"
          },
          {
            "en": "Al-Qurtubi also leads with this sense: ay mata, that is, he died. He grounds it in the language: radiya al-rajul yarda radan, said of a man when he perished. He quotes a line of verse in support, in which a poet says he turned desire away from them min khashyat al-rada, for fear of ruin. Only after that does he give the Fire reading from Abu Salih and Zayd ibn Aslam. So al-Qurtubi opens with death, while at-Tabari, weighing the same verb, prefers the Fire.",
            "bn": "কুরতুবীও শুরু করেন এই অর্থ দিয়ে: আই মাতা, অর্থাৎ সে মারা গেল। ভাষা থেকে তিনি এর ভিত্তি দেখান: রাদিয়ার রাজুলু ইয়ারদা রাদান, কেউ ধ্বংস হলে তার সম্পর্কে এভাবে বলা হয়। সমর্থনে তিনি একটি কবিতার চরণ আনেন। সেখানে কবি বলছেন, মিন খাশইয়াতির রাদা, ধ্বংসের ভয়ে তিনি তাদের দিক থেকে কামনা ফিরিয়ে নিয়েছেন। এরপরেই কেবল তিনি আবু সালিহ আর যায়দ ইবন আসলামের নামে আগুনে পড়ার ব্যাখ্যা আনেন। মানে কুরতুবী শুরু করেন মৃত্যু দিয়ে, আর একই ক্রিয়া বিচার করে তাবারী পছন্দ করেন আগুনের অর্থ।"
          },
          {
            "en": "As-Sa'di folds two verbs into his paraphrase: idha halaka wa mata, when he perished and died. He does not mention the Fire at this point. His attention goes instead to what becomes of the wealth after its owner has gone, a point taken up in the last section of this article. Between them, then, the death reading is carried by Mujahid's reports in three commentaries, by al-Qurtubi's own lead gloss, and by as-Sa'di's paraphrase, while the Fire reading has at-Tabari's preference and al-Muyassar's wording.",
            "bn": "সা'দী তাঁর ব্যাখ্যায় দুটি ক্রিয়া একসঙ্গে রাখেন: ইযা হালাকা ওয়া মাতা, যখন সে ধ্বংস হলো ও মারা গেল। এখানে তিনি আগুনের কথা তোলেন না। তাঁর মনোযোগ বরং মালিক চলে যাওয়ার পর সম্পদের কী হয়, সেদিকে। সে কথা এ লেখার শেষ অংশে আসবে। সব মিলিয়ে মৃত্যুর অর্থের পেছনে আছে তিনটি তাফসীরে আনা মুজাহিদের বর্ণনা, কুরতুবীর প্রথম ব্যাখ্যা আর সা'দীর ভাষ্য। আগুনের অর্থের পেছনে আছে তাবারীর পছন্দ আর মুয়াসসারের ভাষা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Holds Both",
          "bn": "দুই অর্থ ধরে রাখা ক্রিয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's word notes show why the verse can carry both readings. Radiya fi al-bi'r wa taradda is said of someone who falls into a well, or who tumbles headlong from a mountain. Ma adri ayna radiya means: I do not know where he has gone. And from the same sense, he says, comes the word al-mutaraddiya. Falling, perishing and disappearing sit together in this verb, and each of the two readings takes hold of a part of it.",
            "bn": "কুরতুবীর শব্দ-টীকা দেখায়, আয়াতটি কেন দুটি অর্থই বইতে পারে। কেউ কুয়ায় পড়ে গেলে বা পাহাড় থেকে গড়িয়ে পড়লে বলা হয়: রাদিয়া ফিল বি'রি ওয়া তারাদ্দা। মা আদরী আইনা রাদিয়া মানে: জানি না সে কোথায় গেল। তিনি বলেন, এ অর্থ থেকেই এসেছে আল-মুতারাদ্দিয়া শব্দটি। পড়ে যাওয়া, ধ্বংস হওয়া আর হারিয়ে যাওয়া, তিনটিই এ ক্রিয়ার ভেতরে পাশাপাশি থাকে। দুটি ব্যাখ্যার প্রতিটি এর একেকটা দিক আঁকড়ে ধরে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the literal sense in its English as 'to fall into a pit and perish', and then declines to narrow it. Nothing, not even his wealth, will save him, it says, 'whether in grave after his death, or on the Day of Judgment, when he will be falling into the abyss of Hell.' Its note joins the two readings, keeping death and the Fire as two moments of a single fall. That is Ma'arif's position. At-Tabari, as shown above, weighed the two and chose.",
            "bn": "মাআরিফুল কুরআন তার ইংরেজি পাঠে শব্দটির আক্ষরিক অর্থ দেয়: গর্তে পড়ে ধ্বংস হওয়া। তারপর অর্থটাকে আর সংকুচিত করে না। সেখানে বলা হয়েছে, কোনো কিছুই, এমনকি তার সম্পদও, তাকে বাঁচাতে পারবে না: না মৃত্যুর পর কবরে, না বিচারের দিন, যখন সে জাহান্নামের অতলে পড়তে থাকবে। এ টীকা দুটি ব্যাখ্যাকে জুড়ে দেয়। মৃত্যু আর আগুন তার কাছে একই পতনের দুটি মুহূর্ত। এটা মাআরিফের মত। ওপরে যেমন দেখা গেছে, তাবারী দুটিকে ওজন করে একটি বেছে নিয়েছিলেন।"
          },
          {
            "en": "This article does not choose between them. Each reading has named authorities in the texts consulted for this verse, and on either reading the verse says the same thing about the wealth: at the moment of the fall it is of no use to him. What the readings change is where the reader is asked to stand. On Mujahid's reading it is a deathbed, with the wealth left in the room. On Abu Salih's and Qatada's it is the edge of the Fire.",
            "bn": "এ লেখা কোনো একটিকে বেছে নেয় না। এ আয়াতের জন্য সংগ্রহ করা লেখাগুলোয় প্রতিটি ব্যাখ্যার পেছনে নাম-জানা বর্ণনাকারী আছেন। আর যে ব্যাখ্যাই ধরা হোক, সম্পদ নিয়ে আয়াতের কথা একই: পতনের মুহূর্তে তা তার কোনো কাজে আসে না। ব্যাখ্যা বদলালে বদলায় শুধু পাঠকের দাঁড়ানোর জায়গা। মুজাহিদের ব্যাখ্যায় জায়গাটা মৃত্যুশয্যা, সম্পদ পড়ে থাকে ঘরেই। আবু সালিহ আর কাতাদার ব্যাখ্যায় জায়গাটা আগুনের কিনারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Behind the Pronoun",
          "bn": "সর্বনামের আড়ালের মানুষ"
        },
        "p": [
          {
            "en": "The pronoun in 'anhu, from him, and in maluhu, his wealth, points back to the man of 92:8 to 92:10. The commentators make the link explicit, each in his own words. At-Tabari: this man who was stingy with his wealth and thought himself free of need of his Lord. Al-Baghawi: his wealth, alladhi bakhila bihi, which he withheld. As-Sa'di: the wealth which made him transgress, by which he thought himself free of need, and which he withheld.",
            "bn": "আনহু, তার থেকে, আর মালুহু, তার সম্পদ: এ দুই শব্দের সর্বনাম ফিরে যায় ৯২:৮ থেকে ৯২:১০ আয়াতের মানুষটির দিকে। তাফসীরকারেরা যোগসূত্রটা স্পষ্ট করে দেন, প্রত্যেকে নিজের ভাষায়। তাবারী বলেন: সেই লোক, যে নিজের সম্পদ নিয়ে কৃপণতা করেছে আর নিজেকে তার রবের মুখাপেক্ষী ভাবেনি। বাগাভী বলেন: তার সম্পদ, আল্লাযী বাখিলা বিহী, যা সে আটকে রেখেছিল। সা'দী বলেন: সেই সম্পদ, যা তাকে সীমালঙ্ঘনে ঠেলে দিয়েছিল, যার জোরে সে নিজেকে কারও মুখাপেক্ষী ভাবেনি, আর যা নিয়ে সে কৃপণতা করেছিল।"
          },
          {
            "en": "Al-Muyassar restates the whole passage before reaching the verse: whoever withheld his wealth, thought himself free of need of his Lord's recompense, and denied la ilaha illa Allah, what it points to and the recompense that follows from it. There is a small difference worth noticing. At-Tabari has the man free of need of his Lord; al-Muyassar, free of need of his Lord's recompense. Both make the wealth of 92:11 the same wealth that was withheld in 92:8.",
            "bn": "আয়াতে পৌঁছানোর আগে মুয়াসসার পুরো অংশটা নতুন করে বলে নেয়: যে নিজের সম্পদ আটকে রেখেছে, নিজেকে তার রবের প্রতিদানের মুখাপেক্ষী ভাবেনি, আর লা ইলাহা ইল্লাল্লাহকে মিথ্যা বলেছে, সেই সঙ্গে এর নির্দেশিত সত্য আর এর ফলে যে প্রতিদান আসে তাকেও। এখানে ছোট্ট একটা পার্থক্য চোখে পড়ার মতো। তাবারীর ভাষায় লোকটি নিজেকে রবের মুখাপেক্ষী ভাবেনি। মুয়াসসারের ভাষায়, রবের প্রতিদানের মুখাপেক্ষী ভাবেনি। তবে দুজনের কাছেই ৯২:১১ আয়াতের সম্পদ সেই সম্পদ, যা ৯২:৮ আয়াতে আটকে রাখা হয়েছিল।"
          },
          {
            "en": "None of the commentaries consulted for this verse names the man, and none of them gives an occasion of revelation for it. So this article names nobody and supplies no story. Nor does any of them attach a hadith to this verse. The narration discussed in the article on 92:4 concerns 92:5 to 92:10 and belongs with those verses; it is not attached to this verse in the texts read for it, and it is not repeated here.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর লোকটির নাম বলে না, কোনোটিই এর নাজিলের কোনো উপলক্ষ বর্ণনা করে না। তাই এ লেখাও কারও নাম নেয় না, কোনো কাহিনি জোড়ে না। এর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিসও যুক্ত করে না। ৯২:৪ আয়াতের লেখায় যে বর্ণনার আলোচনা আছে, তা ৯২:৫ থেকে ৯২:১০ আয়াত নিয়ে, আর সেটা ওই আয়াতগুলোরই প্রসঙ্গ। এ আয়াতের জন্য পড়া লেখাগুলোয় তা এ আয়াতের সঙ্গে যুক্ত নয়, তাই এখানে তার পুনরাবৃত্তি হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Verdict",
          "bn": "ছবি, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a man marked by three traits in 92:8 to 92:10, withholding, thinking himself free of need and denying the best, and the end this verse sets before him. It licenses nothing against any living person or community. It names nobody, and it gives no reader the standing to look at a neighbour's wealth, or a rich family, or a whole class of people, and announce where they will fall.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা আয়াতে আছে। ৯২:৮ থেকে ৯২:১০ আয়াতে তিনটি বৈশিষ্ট্যে চেনানো একজন মানুষ: কৃপণতা, নিজেকে কারও মুখাপেক্ষী না ভাবা আর উত্তমকে মিথ্যা বলা। আর এ আয়াত তার সামনে যে পরিণতি রাখে, সেটুকু। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এখানে কারও নাম নেই। প্রতিবেশীর সম্পদ, কোনো ধনী পরিবার বা গোটা কোনো শ্রেণির দিকে তাকিয়ে তারা কোথায় গিয়ে পড়বে, সে ঘোষণা দেওয়ার অধিকার এ আয়াত কোনো পাঠককে দেয় না।"
          },
          {
            "en": "Nor do the commentaries read here make wealth itself the fault. In each of them the wealth in question is tied to the withholding: the wealth he was stingy with, the wealth by which he thought himself free of need. What the verse answers, on any of their readings, is a stance toward wealth and toward Allah, held by the man the passage portrays. Whether anybody alive holds that stance is not for a reader to decide about someone else; the verse hands the question back to whoever is reading it.",
            "bn": "এখানে পড়া তাফসীরগুলো সম্পদকেই দোষী বানায় না। প্রতিটিতে সম্পদের কথা এসেছে কৃপণতার সঙ্গে বাঁধা অবস্থায়: যে সম্পদ নিয়ে সে কৃপণতা করেছে, যার জোরে সে নিজেকে কারও মুখাপেক্ষী ভাবেনি। তাঁদের যে ব্যাখ্যাই ধরা হোক, আয়াতের জবাব সম্পদ আর আল্লাহর প্রতি এক বিশেষ মনোভাবের উদ্দেশে, যে মনোভাব এ অংশে আঁকা মানুষটির। আজ কোনো জীবিত মানুষের মধ্যে সে মনোভাব আছে কি না, অন্যের বেলায় তা ঠিক করার দায় পাঠকের নয়। আয়াত প্রশ্নটা ফিরিয়ে দেয় যিনি পড়ছেন, তাঁর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Ahead or Left Behind",
          "bn": "আগে পাঠানো, নাকি পেছনে ফেলে যাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di draws the practical line from the verse. When he perishes and dies, he writes, nothing goes with him except his righteous deeds. As for his wealth from which he did not pay what was due, a clause the printed text sets in square brackets, it becomes a burden, wabal, upon him, since he sent none of it ahead for his Hereafter. On as-Sa'di's reading the wealth does more than fail to help. It turns into a weight on its owner.",
            "bn": "সা'দী আয়াত থেকে বাস্তব শিক্ষাটা টেনে আনেন। তিনি লেখেন, যখন সে ধ্বংস হয় ও মারা যায়, তখন তার নেক আমল ছাড়া আর কিছুই তার সঙ্গে যায় না। আর যে সম্পদ থেকে সে প্রাপ্য হক আদায় করেনি (ছাপা পাঠে এ অংশটুকু বন্ধনীর ভেতরে), সেটা তার জন্য বোঝা, ওয়াবাল হয়ে দাঁড়ায়। কারণ আখিরাতের জন্য সে তার কিছুই আগে পাঠায়নি। সা'দীর ব্যাখ্যায় তাই সম্পদ শুধু কাজে না লেগে থেমে থাকে না। মালিকের ঘাড়ে তা ভার হয়ে চাপে।"
          },
          {
            "en": "That gives the reader a test that needs no verdict on anybody else. On as-Sa'di's terms, what I own divides into what I send ahead and what I leave behind. The man of 92:8 to 92:10 thought his money made him free of need; the verse asks what it did for him when he fell. The question is short enough to carry through a day: of what is in my hands now, how much would still be of any use to me at that moment?",
            "bn": "এতে পাঠক এমন একটা পরীক্ষা পান, যার জন্য অন্য কারও ওপর রায় দিতে হয় না। সা'দীর হিসাবে আমার সব সম্পদ দুই ভাগে ভাগ হয়: যা আগে পাঠাই, আর যা পেছনে রেখে যাই। ৯২:৮ থেকে ৯২:১০ আয়াতের মানুষটি ভেবেছিল, টাকাই তাকে কারও মুখাপেক্ষী হওয়া থেকে মুক্ত রেখেছে। আয়াত জানতে চায়, পতনের সময় সেই টাকা তার জন্য কী করল। প্রশ্নটা এত ছোট যে সারা দিন সঙ্গে রাখা যায়: এ মুহূর্তে আমার হাতে যা আছে, তার কতটুকু সেই সময়ে আমার কোনো কাজে আসবে?"
          }
        ]
      }
    ]
  },
  "92:14": {
    "sections": [
      {
        "h": {
          "en": "Warned in Three Words",
          "bn": "তিন শব্দে দেওয়া সতর্কবাণী"
        },
        "p": [
          {
            "en": "Fa-andhartukum naran talazza: so I have warned you of a Fire that blazes. Three Arabic words, and the voice changes. In 92:12 and 92:13 the speaker uses the plural of majesty, upon Us and to Us; here a single I speaks to a plural you. The opening fa, so, joins the warning to what came just before it: the way made plain, and both lives owned. The verb is past. The warning has already been given.",
            "bn": "ফাআনযারতুকুম নারান তালাযযা: তাই আমি তোমাদের সতর্ক করে দিয়েছি দাউ দাউ করে জ্বলা আগুন সম্পর্কে। আরবিতে মাত্র তিনটি শব্দ, আর এর মধ্যেই বক্তার ভঙ্গি বদলে যায়। ৯২:১২ ও ৯২:১৩ আয়াতে কথা এসেছে সম্মানসূচক বহুবচনে: আমাদের উপর, আমাদেরই। এখানে একক ‘আমি’ কথা বলছেন বহু মানুষের সঙ্গে। আয়াতের শুরুতে ‘ফা’, অর্থাৎ তাই। এটি সতর্কবাণীকে জুড়ে দেয় ঠিক আগের কথার সঙ্গে: পথ স্পষ্ট করে দেওয়া, আর দুই জীবনের মালিকানা। ক্রিয়াটি অতীত কালের। সতর্কবাণী দেওয়া হয়ে গেছে।"
          },
          {
            "en": "Who is the you? At-Tabari glosses it as O people, and al-Muyassar does the same; al-Baghawi narrows it to O people of Makka, the surah's first hearers. At-Tabari then turns the warning into a plain instruction: beware of disobeying your Lord in this world and disbelieving in Him, lest you burn in it in the Hereafter. Al-Qurtubi gives andhartukum as I have cautioned you and made you afraid: caution with fear inside it.",
            "bn": "‘তোমরা’ কারা? তাবারী ব্যাখ্যা করেন, হে মানুষ। মুয়াসসারও তা-ই বলে। বাগাভী পরিসরটা ছোট করে আনেন: হে মক্কাবাসী, অর্থাৎ সূরাটির প্রথম শ্রোতারা। তারপর তাবারী সতর্কবাণীকে সোজা এক নির্দেশে পরিণত করেন: দুনিয়ায় তোমাদের রবের নাফরমানি কোরো না, তাঁকে অস্বীকার কোরো না, নইলে আখিরাতে এই আগুনেই জ্বলবে। কুরতুবী ‘আনযারতুকুম’-এর অর্থ করেন, আমি তোমাদের সাবধান করেছি আর ভয় দেখিয়েছি। অর্থাৎ এমন সাবধান করা, যার ভেতরে ভয় মেশানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon Us, the Making Plain",
          "bn": "পথ চেনানোর দায় আমার"
        },
        "p": [
          {
            "en": "Inna 'alayna lal-huda: upon Us is guidance. At-Tabari reads it as bayan, making clear: upon Us is to make plain the truth from falsehood, and obedience from disobedience. He cites Qatada: upon Allah is the making clear of what He permits and forbids, of obeying Him and disobeying Him. Al-Qurtubi and al-Baghawi carry the same reading from al-Zajjaj: it is upon Us to show the road of guidance apart from the road of misguidance.",
            "bn": "ইন্না আলাইনা লালহুদা: পথনির্দেশ আমারই দায়িত্ব। তাবারী এখানে পড়েন ‘বায়ান’, অর্থাৎ স্পষ্ট করে দেওয়া। তাঁর ব্যাখ্যায় আল্লাহ বলছেন, সত্যকে মিথ্যা থেকে, আনুগত্যকে নাফরমানি থেকে আলাদা করে দেখানো আমার কাজ। এর সমর্থনে তিনি আনেন কাতাদার কথা: তিনি কী হালাল করেছেন আর কী হারাম, কোনটা তাঁর আনুগত্য আর কোনটা নাফরমানি, তা খুলে বলার দায় আল্লাহর। কুরতুবী ও বাগাভী একই অর্থ আনেন যাজ্জাজ থেকে: হিদায়াতের পথকে গোমরাহির পথ থেকে আলাদা করে দেখানো আমার দায়িত্ব।"
          },
          {
            "en": "A second reading moves the weight from showing to arriving. Al-Qurtubi and al-Baghawi give it from al-Farra': whoever takes the way of guidance, upon Allah is his path, as in 16:9, and upon Allah is the direction of the way. At-Tabari reports it from some scholars of Arabic, and Ibn Kathir relays it from him: whoever walks the road of guidance reaches Allah. Here the verse speaks less of what Allah explains than of where the straight road ends.",
            "bn": "দ্বিতীয় এক পাঠে জোর সরে যায় দেখানো থেকে পৌঁছানোর দিকে। কুরতুবী ও বাগাভী এটি আনেন ফাররা থেকে: যে হিদায়াতের পথ ধরে, তার পথের দায় আল্লাহর। যেমন ১৬:৯ আয়াতে আছে, সোজা পথ দেখানোর দায় আল্লাহর। তাবারী মতটি উল্লেখ করেন কয়েকজন আরবি ভাষাবিদের নামে, আর ইবন কাসীর তা আনেন তাবারী থেকে: যে হিদায়াতের পথে চলে, সে আল্লাহর কাছে পৌঁছায়। এ পাঠে আয়াতটি আল্লাহ কী বুঝিয়ে দেন তার চেয়ে বেশি বলে, সোজা পথ শেষে কোথায় গিয়ে থামে।"
          },
          {
            "en": "A third reading, also in al-Qurtubi and al-Baghawi, takes it as guidance and misguidance both, the second left unsaid because the first implies it, as 16:81 speaks of garments that protect from heat and leaves the cold understood. Al-Qurtubi also gives: upon Us is the reward of the guidance We gave. As-Sa'di contrasts roads: guidance is the straight road that reaches Allah and His pleasure; the roads of misguidance are closed off from Him and lead only to severe punishment.",
            "bn": "তৃতীয় এক পাঠ, এটিও কুরতুবী ও বাগাভীতে আছে, অর্থ ধরে হিদায়াত ও গোমরাহি দুটোই। দ্বিতীয়টি মুখে বলা হয়নি, কারণ প্রথমটি থেকেই তা বোঝা যায়। ১৬:৮১ আয়াতেও এমন আছে: সেখানে গরম থেকে বাঁচানো পোশাকের কথা বলা হয়েছে, শীতের কথা বোঝার উপর ছেড়ে দেওয়া হয়েছে। কুরতুবী এ মতও আনেন: আমি যে হিদায়াত দিয়েছি, তার প্রতিদান দেওয়া আমার দায়িত্ব। সা'দী তুলনা করেন দুই পথের। হিদায়াত সেই সোজা পথ, যা আল্লাহ ও তাঁর সন্তুষ্টি পর্যন্ত পৌঁছায়। গোমরাহির পথগুলো আল্লাহর দিকে বন্ধ, সেগুলো কঠিন শাস্তি ছাড়া আর কোথাও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Owner of the Last and First",
          "bn": "শেষ ও প্রথম জীবনের মালিক"
        },
        "p": [
          {
            "en": "Wa inna lana lal-akhirata wal-ula: and to Us belong the last and the first. At-Tabari reads ownership with a purpose: Ours is the dominion of both worlds; We give from them to whom We will and withhold from whom We please. Allah grants success in obeying Him to whom He loves, honouring him by it here and preparing reward for him there, and He forsakes whom He wills, who is shamed by his disobedience here and disgraced by its punishment there.",
            "bn": "ওয়া ইন্না লানা লালআখিরাতা ওয়াল উলা: আর শেষ ও প্রথম, দুটোই আমার। তাবারী এখানে এমন মালিকানা পড়েন, যার পেছনে উদ্দেশ্য আছে। দুই জগতের সবকিছুর মালিক আমি। যাকে চাই তা থেকে দিই, যাকে চাই বঞ্চিত করি। আল্লাহ যাকে ভালোবাসেন, তাকে নিজের আনুগত্যের তাওফিক দেন। দুনিয়ায় এর মাধ্যমে তাকে সম্মানিত করেন, আর আখিরাতে তার জন্য প্রতিদান প্রস্তুত রাখেন। আর যাকে চান সাহায্য থেকে বঞ্চিত করেন। নাফরমানির কারণে সে দুনিয়ায় অপমানিত হয়, আর আখিরাতে তার শাস্তিতে লাঞ্ছিত হয়।"
          },
          {
            "en": "Al-Qurtubi reports from Ibn 'Abbas, through 'Ata', that the last is the Garden and the first is this world, and through Abu Salih that it is the reward of both, like 4:134: whoever desires the reward of this world, with Allah is the reward of this world and the Hereafter. Al-Qurtubi and al-Baghawi close on the same line: whoever seeks them from other than their owner has missed the way. As-Sa'di draws it out: no one shares in this ownership, so let those who seek turn to Him, and cut off their hope in created beings.",
            "bn": "কুরতুবী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: শেষ মানে জান্নাত, আর প্রথম মানে দুনিয়া। আবু সালিহের সূত্রে তাঁর আরেক বর্ণনা: দুই জগতের প্রতিদান। এ যেন ৪:১৩৪ আয়াতের মতো: যে দুনিয়ার প্রতিদান চায়, আল্লাহর কাছেই আছে দুনিয়া ও আখিরাতের প্রতিদান। কুরতুবী ও বাগাভী দুজনেই শেষ করেন একই বাক্যে: যে এ দুটি এদের মালিক ছাড়া অন্য কারও কাছে চায়, সে পথ ভুল করেছে। সা'দী কথাটা আরেকটু খোলেন। এই মালিকানায় কোনো অংশীদার নেই। তাই যারা চায়, তারা তাঁর কাছেই চাক, আর সৃষ্টির কাছ থেকে আশা ছিন্ন করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire Still Kindling",
          "bn": "যে আগুন এখনো জ্বলছে"
        },
        "p": [
          {
            "en": "Talazza describes the Fire. At-Tabari renders it a fire that blazes and names it: the fire of Jahannam, as al-Muyassar also does. His chain to Mujahid gives a single word, tawahhaj, it blazes, and Ibn Kathir opens his note with the same word from Mujahid. Al-Qurtubi: it flames and is kindled; as-Sa'di: it rages and is kindled; al-Baghawi: it is kindled and blazes. They differ only in which verbs of burning they choose, and none of them softens the picture.",
            "bn": "তালাযযা শব্দটি আগুনের বিশেষণ। তাবারী এর অর্থ করেন, দাউ দাউ করে জ্বলা আগুন, আর নামও বলে দেন: জাহান্নামের আগুন। মুয়াসসারও তা-ই বলে। মুজাহিদ পর্যন্ত তাবারীর সনদে আসে একটিমাত্র শব্দ: তাওয়াহহাজ, অর্থাৎ লেলিহান হয়ে জ্বলে। ইবন কাসীরও আলোচনা শুরু করেন মুজাহিদের এই শব্দ দিয়ে। কুরতুবী বলেন, শিখা তোলে আর জ্বলে ওঠে। সা'দী বলেন, দাউ দাউ করে জ্বলে আর প্রজ্বলিত হয়। বাগাভী বলেন, প্রজ্বলিত হয় আর লেলিহান হয়। তফাত শুধু আগুনের কোন ক্রিয়া বেছে নেওয়া হলো তাতে। কেউই ছবিটাকে নরম করেননি।"
          },
          {
            "en": "The grammar has its own small point. At-Tabari explains that talazza stands for tatalazza, with one of the two ta's dropped: a present verb in the nominative position, for had it been past the wording would have been talazzat. Al-Qurtubi agrees that the root form is tatalazza, and notes that the fuller form is the reading of 'Ubayd ibn 'Umayr, Yahya ibn Ya'mar and Talha ibn Musarrif. So the warning is past, already given, while the Fire it names is described by a verb of what is still going on.",
            "bn": "ব্যাকরণেও একটা ছোট কথা আছে। তাবারী বুঝিয়ে দেন, তালাযযা আসলে তাতালাযযা, দুটি ‘তা’-এর একটি বাদ পড়েছে। তাঁর মতে এটি বর্তমান কালের ক্রিয়া, পেশযুক্ত অবস্থানে। অতীত কালের হলে শব্দটা হতো তালাযযাত। কুরতুবীও বলেন, মূল রূপ তাতালাযযা। তিনি জানান, এই পূর্ণ রূপটিই উবাইদ ইবন উমাইর, ইয়াহইয়া ইবন ইয়া'মার ও তালহা ইবন মুসাররিফের কিরাআত। ফলে সতর্কবাণী অতীতের, দেওয়া হয়ে গেছে। আর যে আগুনের কথা বলা হচ্ছে, তার বর্ণনা এসেছে চলমান কিছুর ক্রিয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lightest Punishment There",
          "bn": "সেখানকার সবচেয়ে হালকা শাস্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches two narrations to this verse, both through Imam Ahmad. The first, from an-Nu'man ibn Bashir, concerns a sermon of the Prophet ﷺ about the Fire; Ibn Kathir relays it from Ahmad alone and gives no grading, so this article notes it and builds nothing on it. Of the second he says al-Bukhari also recorded it, and it is in Sahih al-Bukhari, number 6562, from an-Nu'man ibn Bashir, in wording close to Ibn Kathir's.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে দুটি বর্ণনা জুড়ে দেন, দুটিই ইমাম আহমাদের সূত্রে। প্রথমটি নুমান ইবন বাশীর (রাঃ) থেকে, জাহান্নাম বিষয়ে নবী ﷺ-এর এক খুতবা সম্পর্কে। ইবন কাসীর এটি শুধু আহমাদ থেকে আনেন, কোনো মান উল্লেখ করেন না। তাই এ লেখায় শুধু এর উপস্থিতি জানানো হলো, এর উপর কিছু দাঁড় করানো হয়নি। দ্বিতীয়টি সম্পর্কে তিনি বলেন, বুখারীও এটি বর্ণনা করেছেন। সত্যিই তা সহীহ বুখারীতে আছে (৬৫৬২), নুমান ইবন বাশীর (রাঃ) থেকে, ইবন কাসীরের দেওয়া শব্দের কাছাকাছি ভাষায়।"
          },
          {
            "en": "In al-Bukhari's wording, an-Nu'man said: I heard the Prophet ﷺ say, 'The least punished of the people of the Fire on the Day of Resurrection is a man on the arches of whose feet are two embers, from which his brain boils as the cauldron and the narrow-necked pot boil.' Ibn Kathir adds a second wording that he credits to Muslim; it is left aside here so that one collection's wording stands whole.",
            "bn": "বুখারীর ভাষায় নুমান (রাঃ) বলেন, আমি নবী ﷺ-কে বলতে শুনেছি: ‘কিয়ামতের দিন জাহান্নামবাসীদের মধ্যে সবচেয়ে হালকা শাস্তি হবে সেই ব্যক্তির, যার দুই পায়ের তলার খাঁজে থাকবে দুটি জ্বলন্ত অঙ্গার। তাতে তার মগজ ফুটতে থাকবে, যেমন ডেকচি আর সরু গলার পাত্র ফোটে।’ ইবন কাসীর আরেকটি ভাষ্য আনেন, যা তিনি মুসলিমের বলে উল্লেখ করেন। একটিমাত্র সংকলনের ভাষা পুরোপুরি অক্ষুণ্ণ রাখতে সেটি এখানে আনা হয়নি।"
          },
          {
            "en": "Al-Qurtubi, closing his notes on this passage, relays from Malik that 'Umar ibn 'Abd al-'Aziz once led the sunset prayer and recited this surah. At fa-andhartukum naran talazza weeping overcame him and he could not go past it, so he left the surah and recited another. It is a report about 'Umar ibn 'Abd al-'Aziz, not a narration from the Prophet ﷺ, given for what it shows: a man leading the prayer, stopped short by these three words.",
            "bn": "এ অংশের আলোচনা শেষ করতে গিয়ে কুরতুবী ইমাম মালিক থেকে একটি ঘটনা আনেন। উমর ইবন আবদুল আযীয একবার মাগরিবের নামাজে ইমামতি করছিলেন, আর পড়ছিলেন এই সূরা। ফাআনযারতুকুম নারান তালাযযা পর্যন্ত পৌঁছাতেই কান্না তাঁকে চেপে ধরল। তিনি আর সামনে এগোতে পারলেন না, সূরাটি রেখে অন্য একটি সূরা পড়লেন। এটি উমর ইবন আবদুল আযীযের ঘটনা, নবী ﷺ থেকে কোনো বর্ণনা নয়। এর উল্লেখ শুধু এ জন্য যে এতে দেখা যায়, নামাজে ইমামতি করতে থাকা একজন মানুষ এই তিনটি শব্দে এসে থেমে গেলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied, Then Turned Away",
          "bn": "অস্বীকার, তারপর মুখ ফেরানো"
        },
        "p": [
          {
            "en": "The next two verses say who reaches it: la yaslaha illa l-ashqa, alladhi kadhdhaba wa tawalla, none will burn in it but the most wretched, who denied and turned away. At-Tabari: none enters it and burns in its blaze except al-ashqa. Ibn Kathir sharpens the verb: none enters it with an entry that surrounds him from every side. Al-Baghawi notes that al-ashqa simply means ash-shaqi, the wretched one, as al-atqa means at-taqi; at-Tabari says the same of al-atqa at 92:17.",
            "bn": "পরের দুই আয়াত জানায় কে সেখানে পৌঁছাবে: লা ইয়াসলাহা ইল্লাল আশকা, আল্লাযী কাযযাবা ওয়া তাওয়াল্লা। চরম হতভাগা ছাড়া কেউ তাতে জ্বলবে না, যে অস্বীকার করেছে আর মুখ ফিরিয়ে নিয়েছে। তাবারীর ব্যাখ্যা: আশকা ছাড়া কেউ তাতে ঢুকে তার লেলিহান শিখায় জ্বলবে না। ইবন কাসীর ক্রিয়াটিকে আরও ধারালো করেন: এমনভাবে ঢোকা, যাতে আগুন চারদিক থেকে ঘিরে ফেলে। বাগাভী জানান, আশকা এখানে সাধারণ অর্থে শাকী, অর্থাৎ হতভাগা, যেমন আতকা মানে তাকী। ৯২:১৭ আয়াতে তাবারীও আতকা নিয়ে একই কথা বলেন।"
          },
          {
            "en": "They word the denial and the turning differently. At-Tabari: he denied the signs of his Lord, turned from them and did not believe in them. Al-Baghawi: he denied the Messenger and turned from faith. As-Sa'di: he denied the news and turned from the command. Ibn Kathir: he denied with his heart, and turned from acting with his limbs. At-Tabari also relays al-Hasan's short answer to who al-ashqa is: the mushrik, the person who sets up partners with Allah.",
            "bn": "অস্বীকার আর মুখ ফেরানোকে তাঁরা ভিন্ন ভিন্ন ভাষায় বলেন। তাবারী: সে তার রবের আয়াতগুলো অস্বীকার করেছে, সেগুলো থেকে মুখ ফিরিয়েছে, সেগুলোকে সত্য বলে মানেনি। বাগাভী: সে রাসূলকে অস্বীকার করেছে আর ঈমান থেকে মুখ ফিরিয়েছে। সা'দী: সে খবরকে অস্বীকার করেছে, আর হুকুম থেকে মুখ ফিরিয়েছে। ইবন কাসীর: অন্তর দিয়ে অস্বীকার, আর অঙ্গপ্রত্যঙ্গ দিয়ে আমল করা থেকে মুখ ফেরানো। আশকা কে, এ প্রশ্নে তাবারী হাসানের ছোট্ট উত্তরও আনেন: মুশরিক, যে আল্লাহর সঙ্গে শরিক করে।"
          },
          {
            "en": "One reading takes kadhdhaba more widely. Al-Qurtubi gives it from al-Farra', and at-Tabari from some scholars of Arabic: not an outright rejection, but a falling short of the obedience commanded, counted as denial, as Arabs say kadhaba of a fighter who meets the enemy, holds back and retreats. Al-Qurtubi also gives al-Farra' on al-ashqa: the one who was wretched in Allah's knowledge. At-Tabari sets this wider reading after his own gloss, the denial of the signs, and passes no comment on it.",
            "bn": "একটি পাঠে ‘কাযযাবা’ শব্দকে আরও বিস্তৃত অর্থে নেওয়া হয়েছে। কুরতুবী এটি আনেন ফাররা থেকে, আর তাবারী আনেন কয়েকজন আরবি ভাষাবিদের নামে। এটা সরাসরি প্রত্যাখ্যান নয়। যে আনুগত্যের হুকুম ছিল, তাতে পিছিয়ে পড়া, আর সেটাকেই অস্বীকার বলা হয়েছে। আরবরা যেমন বলে, শত্রুর মুখোমুখি হয়ে যে যোদ্ধা থমকে যায় আর পিছু হটে, সে ‘কাযাবা’ করেছে। কুরতুবী আশকা নিয়েও ফাররার কথা আনেন: যে আল্লাহর জ্ঞানে হতভাগা। তাবারী এই বিস্তৃত পাঠ আনেন নিজের ব্যাখ্যার পরে, যে ব্যাখ্যা আয়াত অস্বীকারের কথা বলে, আর এ নিয়ে কোনো মন্তব্য করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Fire, and Whose Entry",
          "bn": "কোন আগুন, কেমন প্রবেশ"
        },
        "p": [
          {
            "en": "Read flatly, the verse might seem to say that no one but a denier will ever enter the Fire. Al-Qurtubi relays from al-Zajjaj that this is the verse from which a group drew exactly that claim: that only a disbeliever enters the Fire. The question is real for any reader who also knows the texts about believers punished for sins, and the fetched commentators answer it by more than one route. This article sets the routes out and does not choose between them.",
            "bn": "সোজাসুজি পড়লে মনে হতে পারে, অস্বীকারকারী ছাড়া আর কেউ কখনো জাহান্নামে যাবে না। কুরতুবী যাজ্জাজ থেকে আনেন, এই আয়াত থেকেই একটি দল ঠিক এই দাবি তুলেছিল: কাফির ছাড়া কেউ জাহান্নামে ঢুকবে না। যে পাঠক গুনাহের কারণে মুমিনদের শাস্তি পাওয়ার কথাও জানেন, তাঁর কাছে প্রশ্নটা সত্যিকারের। এখানে দেখা তাফসীরগুলো এর উত্তর দেয় একাধিক পথে। এ লেখা সেই পথগুলো সাজিয়ে রাখে, কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "The reply that follows in al-Qurtubi's text, with no break from al-Zajjaj's report, is that the matter is not as they supposed. This is a fire described in its own right, and none burns in this fire except the one who denied and turned away. The people of the Fire have different stations; the hypocrites are in its lowest depth, as 4:145 says, and whatever punishment Allah has threatened, He may inflict. Then 4:48: Allah forgives what is less than association for whom He wills. If no one short of association were punished, that clause would have no point.",
            "bn": "কুরতুবীর পাঠে যাজ্জাজের বর্ণনার ঠিক পরেই, কোনো বিরতি ছাড়া, উত্তর আসে: ব্যাপারটা তারা যেমন ভেবেছে, তেমন নয়। এটি আলাদা বিশেষণে চিহ্নিত এক নির্দিষ্ট আগুন। এই আগুনে জ্বলবে একমাত্র সে, যে অস্বীকার করেছে আর মুখ ফিরিয়েছে। জাহান্নামবাসীদের আছে ভিন্ন ভিন্ন স্তর। মুনাফিকরা থাকবে তার সবচেয়ে নিচের স্তরে, ৪:১৪৫ আয়াত যেমন বলে। আর আল্লাহ যে ধরনের শাস্তির হুমকি দিয়েছেন, তা দেওয়ার অধিকার তাঁর আছে। তারপর তিনি আনেন ৪:৪৮ আয়াত: শিরকের চেয়ে ছোট গুনাহ আল্লাহ যাকে চান মাফ করেন। শিরক ছাড়া কারও শাস্তিই যদি না হতো, তবে এ বাক্যের কোনো অর্থ থাকত না।"
          },
          {
            "en": "Al-Qurtubi then quotes az-Zamakhshari, who reads the passage as a weighing of two states, that of a great man among the idolaters and that of a great man among the believers. Their opposite descriptions are pushed to the limit: the first is called al-ashqa and given the burning as if the Fire were made for him alone, the second al-atqa, as if the Garden were made for him alone. Ibn Kathir does not take up the question; his gloss names an entry that surrounds a person from every side.",
            "bn": "এরপর কুরতুবী যামাখশারীর কথা আনেন। তাঁর পাঠে অংশটি দুই অবস্থার তুলনা: মুশরিকদের এক বড় নেতার অবস্থা, আর মুমিনদের এক মহান ব্যক্তির অবস্থা। দুজনের বিপরীত গুণকে চূড়ান্ত মাত্রায় বলা হয়েছে। তাই প্রথমজনকে বলা হয়েছে আশকা, আর জ্বলাকে তার জন্য এমনভাবে নির্দিষ্ট করা হয়েছে যেন আগুন শুধু তার জন্যই তৈরি। দ্বিতীয়জনকে বলা হয়েছে আতকা, যেন জান্নাত শুধু তার জন্যই তৈরি। ইবন কাসীর প্রশ্নটি নিয়ে আলোচনা করেন না। তাঁর ব্যাখ্যা শুধু জানায়, আয়াতে এমন প্রবেশের কথা, যেখানে আগুন মানুষকে চারদিক থেকে ঘিরে ফেলে।"
          },
          {
            "en": "Ibn Kathir closes his note on 92:16 with a narration he gives through Ahmad and says al-Bukhari also recorded. In Sahih al-Bukhari, number 7280, Abu Hurayra reports that the Messenger of Allah ﷺ said: 'All my nation will enter Paradise except whoever refuses.' They said: 'O Messenger of Allah, and who refuses?' He said: 'Whoever obeys me enters Paradise, and whoever disobeys me has refused.' At-Tabari and al-Qurtubi also report Abu Hurayra, in his own words and with no grading given, answering the same question by reciting alladhi kadhdhaba wa tawalla.",
            "bn": "৯২:১৬ আয়াতের আলোচনা ইবন কাসীর শেষ করেন একটি হাদিস দিয়ে। তিনি এটি আনেন আহমাদের সূত্রে, আর বলেন বুখারীও এটি বর্ণনা করেছেন। সহীহ বুখারীতে (৭২৮০) আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: ‘আমার উম্মতের সবাই জান্নাতে যাবে, তবে যে অস্বীকৃতি জানায় সে ছাড়া।’ সাহাবিরা বললেন: ‘হে আল্লাহর রাসূল, কে অস্বীকৃতি জানাবে?’ তিনি বললেন: ‘যে আমার আনুগত্য করে, সে জান্নাতে যাবে। আর যে আমার অবাধ্য হয়, সে-ই অস্বীকৃতি জানাল।’ তাবারী ও কুরতুবী আবু হুরায়রা (রাঃ)-এর নিজের একটি কথাও আনেন, কোনো মান উল্লেখ ছাড়া। একই প্রশ্নের জবাবে তিনি তিলাওয়াত করেন: আল্লাযী কাযযাবা ওয়া তাওয়াল্লা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name to Point At",
          "bn": "আঙুল তোলার মতো নাম নেই"
        },
        "p": [
          {
            "en": "Some reports put names to the two figures. Al-Qurtubi relays from Ibn 'Abbas, through ad-Dahhak, that al-ashqa is Umayya ibn Khalaf and those like him who denied Muhammad ﷺ; az-Zamakhshari, in al-Qurtubi's quotation, says it is said they are Abu Jahl or Umayya, and Abu Bakr. Whatever the names, the verse describes what its text describes: a person who denied and turned away. It licenses nothing against any living person or community, and gives no reader the right to call anyone al-ashqa.",
            "bn": "কিছু বর্ণনায় এই দুই চরিত্রের নাম এসেছে। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: আশকা হলো উমাইয়া ইবন খালাফ আর তার মতো যারা মুহাম্মাদ ﷺ-কে অস্বীকার করেছিল। কুরতুবীর উদ্ধৃতিতে যামাখশারী বলেন, কারও মতে এ দুজন হলো আবু জাহল কিংবা উমাইয়া, আর আবু বকর (রাঃ)। নাম যা-ই হোক, আয়াত ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: এমন মানুষ, যে অস্বীকার করেছে আর মুখ ফিরিয়েছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে আশকা বলে ডাকার অধিকারও কোনো পাঠককে দেয় না।"
          },
          {
            "en": "The next verse, 92:17, turns to the other figure: al-atqa will be kept far from it, and his giving belongs to the verses that follow. Here the reader is left with a warning in the past tense, which at-Tabari's paraphrase turns into a plea: beware of disobeying your Lord in this world. The way, 92:12 said, has been made plain, and the Owner of both lives has spoken. The warning is part of that making plain, and it reaches each reader while there is still a road to choose.",
            "bn": "পরের আয়াত, ৯২:১৭, ফেরে অন্য চরিত্রটির দিকে: আতকাকে তা থেকে দূরে রাখা হবে। তাঁর দানের কথা আসে পরের আয়াতগুলোতে। এখানে পাঠকের হাতে থাকে অতীত কালের এক সতর্কবাণী, তাবারীর ব্যাখ্যায় যা হয়ে ওঠে এক অনুরোধ: দুনিয়ায় তোমাদের রবের নাফরমানি থেকে সাবধান থাকো। ৯২:১২ আয়াত বলেছে, পথ স্পষ্ট করে দেওয়া হয়েছে, আর দুই জীবনের মালিক নিজে কথা বলেছেন। এই সতর্কবাণীও সেই স্পষ্ট করে দেওয়ারই অংশ। তা প্রত্যেক পাঠকের কাছে পৌঁছায় এমন সময়ে, যখন বেছে নেওয়ার মতো পথ এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "92:18": {
    "sections": [
      {
        "h": {
          "en": "Named by What He Does",
          "bn": "পরিচয় তার কাজে"
        },
        "p": [
          {
            "en": "Wa-sayujannabuha al-atqa: and the most God-fearing will be kept away from it. 92:17 makes that promise in two words, and 92:18 at once says who is meant: alladhi yu'ti malahu yatazakka, the person who gives his wealth, purifying himself. Four Arabic words, and the portrait is drawn entirely through money. The person spared the Fire is introduced by what he does with what he owns, and by what that doing does to him.",
            "bn": "ওয়া সাইউজান্নাবুহাল আতকা: সবচেয়ে মুত্তাকি মানুষটিকে তা থেকে দূরে রাখা হবে। ৯২:১৭ এই প্রতিশ্রুতি দেয় দুটি শব্দে। ৯২:১৮ সঙ্গে সঙ্গে জানিয়ে দেয় লোকটি কে: আল্লাযী ইউতী মালাহু ইয়াতাযাক্কা, যে নিজের সম্পদ দান করে, নিজেকে পবিত্র করতে। আরবিতে মাত্র চারটি শব্দ, আর পুরো ছবিটা আঁকা হয়েছে সম্পদ দিয়ে। আগুন থেকে বেঁচে যাওয়া মানুষটিকে চেনানো হচ্ছে তার হাতের সম্পদ দিয়ে সে কী করে তা দিয়ে, আর সেই কাজ তাকে কী বানায় তা দিয়ে।"
          },
          {
            "en": "The verse stands inside a pair of portraits. 92:15 and 92:16 have just named the most wretched one, who denied and turned away; this verse answers him with a giver. What follows completes the line: 92:19 says the gift repays no favour owed to anyone, and 92:20 names the face of his Lord as its only aim. Those verses carry their own discussion. This one stays with the act and its first purpose: giving, and being made pure by it.",
            "bn": "আয়াতটি দুটি ছবির মাঝখানে দাঁড়িয়ে। ৯২:১৫ ও ৯২:১৬ সবেমাত্র চরম হতভাগার কথা বলেছে, যে অস্বীকার করেছে আর মুখ ফিরিয়ে নিয়েছে। এ আয়াত তার জবাবে সামনে আনে একজন দাতাকে। পরের আয়াতগুলো ছবিটা পূর্ণ করে। ৯২:১৯ বলে, এ দান কারও কোনো অনুগ্রহের বদলা নয়। ৯২:২০ জানায়, তার একমাত্র লক্ষ্য রবের চেহারা। সে আলোচনা ওই আয়াতগুলোর। এখানে কথা থাকবে কাজটা আর তার প্রথম উদ্দেশ্য নিয়ে: দান করা, আর সেই দানে পবিত্র হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Rights He Made Binding",
          "bn": "আল্লাহর ধার্য করা হক"
        },
        "p": [
          {
            "en": "At-Tabari glosses yu'ti malahu as giving his wealth in this world in the rights of Allah which He made binding on him. That is a definite reading. On his account the giver of this verse is first of all someone who pays what is owed: the dues Allah has placed on wealth, met in this life while there is still time to meet them. His gloss names obligation, and the purifying he goes on to describe follows from that giving.",
            "bn": "তাবারী ইউতী মালাহু-র ব্যাখ্যা দেন এভাবে: দুনিয়াতে সে নিজের সম্পদ দেয় আল্লাহর সেই সব হকে, যা আল্লাহ তার উপর বাধ্যতামূলক করেছেন। ব্যাখ্যাটা নির্দিষ্ট। তাঁর হিসাবে এ আয়াতের দাতা সবার আগে এমন মানুষ, যে পাওনা পরিশোধ করে। সম্পদের উপর আল্লাহ যে দায় রেখেছেন, সময় থাকতে এই জীবনেই সে তা আদায় করে। তাঁর ব্যাখ্যায় প্রথমে আসে ফরজ দায়, আর যে পবিত্রতার কথা তিনি পরে বলেন, তা আসে এই দেওয়া থেকেই।"
          },
          {
            "en": "Others word it more widely. Ibn Kathir, in the Arabic and in the English abridgement alike, says he spends his wealth in obedience to his Lord, and Ma'arif al-Qur'an uses almost the same words. The Muyassar's verb is yabdhul: he gives his wealth freely, without holding back. Between them the commentators cover the whole range of giving, from the due that cannot be skipped to the open-handed gift that no law requires, and the verse's plain wording carries all of it.",
            "bn": "অন্যরা কথাটা আরও খোলা রাখেন। ইবন কাসীর আরবি মূলে এবং ইংরেজি সংক্ষেপে একই কথা বলেন: সে রবের আনুগত্যে নিজের সম্পদ খরচ করে। মাআরিফুল কুরআনের ভাষাও প্রায় এক। মুয়াসসার ক্রিয়া বেছে নেয় ইয়াবযুলু, মানে মন খুলে, হাত না গুটিয়ে দেয়। সব মিলিয়ে দানের পুরো পরিসরটাই তাঁদের কথায় ধরা পড়ে। একদিকে এমন পাওনা, যা বাদ দেওয়ার উপায় নেই। অন্যদিকে এমন উদার দান, যা কোনো বিধান চায় না। আয়াতের সরল শব্দ দুটোকেই ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Giving Washes",
          "bn": "দানে যা ধুয়ে যায়"
        },
        "p": [
          {
            "en": "Yatazakka is the verse's last word, and at-Tabari reads it as the effect of the gift: yatatahhar, he is purified, by giving that, from his sins. The wealth goes out, and something goes out of the giver with it. As-Sa'di says much the same but places it in the giver's intention: his aim in the giving is to purify his self and to cleanse it of sins and of faults. The faults are as-Sa'di's addition, a wider net than sins alone.",
            "bn": "ইয়াতাযাক্কা আয়াতের শেষ শব্দ। তাবারী একে পড়েন দানের ফল হিসেবে: ইয়াতাতাহহারু, ওই দানের মাধ্যমে সে নিজের গুনাহ থেকে পবিত্র হয়। সম্পদ হাত থেকে বেরিয়ে যায়, আর তার সঙ্গে দাতার ভেতর থেকেও কিছু বেরিয়ে যায়। সা'দীর কথাও কাছাকাছি, তবে তিনি একে রাখেন দাতার নিয়তে। দানের পেছনে তার উদ্দেশ্য নিজেকে পবিত্র করা, গুনাহ আর দোষত্রুটি থেকে নিজেকে সাফ করা। দোষত্রুটির কথাটা সা'দীর সংযোজন। শুধু গুনাহর চেয়ে তাঁর জাল আরও বড়।"
          },
          {
            "en": "Ibn Kathir widens the object further. In his Arabic, the giver spends in obedience to his Lord to purify his self and his wealth and whatever Allah has granted him of religion and of the world. Three things are cleansed by one act: the person, the property he gave from, and everything else he has been given, faith included. The English abridgement keeps all three. Read this way, a gift does not shrink what remains; it is what makes what remains clean.",
            "bn": "ইবন কাসীর পবিত্রতার পরিধি আরও বাড়ান। তাঁর আরবি ভাষ্যে দাতা রবের আনুগত্যে খরচ করে নিজেকে পাক করতে, নিজের সম্পদ পাক করতে, আর দ্বীন ও দুনিয়ার যা কিছু আল্লাহ তাকে দিয়েছেন তা পাক করতে। একটি কাজে তিনটি জিনিস পবিত্র হয়: মানুষটি নিজে, যে সম্পদ থেকে সে দিল সেই সম্পদ, আর ঈমানসহ তাকে দেওয়া বাকি সব। ইংরেজি সংক্ষেপেও তিনটিই আছে। এভাবে পড়লে দান বাকি সম্পদকে ছোট করে না। বাকি যা থাকে, দানই তাকে পাক করে।"
          },
          {
            "en": "The Muyassar takes a different turn. Its rendering of this verse is that he spends his wealth ibtigha' al-mazid min al-khayr, seeking more of the good. Where the others hear cleansing in yatazakka, the Muyassar hears increase. The two need not compete. The word zakat comes from the same root, and both ideas live in the commentaries on this verse: the giver is cleansed of what weighs on him, and he grows in the good he is seeking.",
            "bn": "মুয়াসসার একটু অন্য দিকে যায়। এ আয়াতের অর্থ সে বলে এভাবে: সে নিজের সম্পদ খরচ করে আরও বেশি কল্যাণের খোঁজে, ইবতিগাআল মাযীদি মিনাল খাইর। অন্যরা ইয়াতাযাক্কা শব্দে শোনেন পবিত্রতা, মুয়াসসার শোনে বৃদ্ধি। দুই পাঠের মধ্যে বিরোধ নেই। যাকাত শব্দটিও এসেছে একই ধাতু থেকে। এ আয়াতের তাফসীরে দুটো ভাবনাই পাশাপাশি আছে। দাতার উপর যা বোঝা হয়ে আছে তা ধুয়ে যায়, আর যে কল্যাণ সে খুঁজছে তাতে সে বেড়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not for Show or Repute",
          "bn": "লোক দেখানো বা সুনামের জন্য নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi give the same gloss almost word for word: he seeks to be zaki, pure, in Allah's sight, and does not seek by it riya' or sum'a. Riya' is giving in order to be seen; sum'a is giving in order to be heard of, so that the story of the gift travels. Al-Qurtubi finishes the sentence: rather, he gives it in charity seeking by it the face of Allah the Exalted. Purity in this reading is measured where Allah sees, not where people do.",
            "bn": "কুরতুবী আর বাগাভী প্রায় হুবহু একই ব্যাখ্যা দেন: সে চায় আল্লাহর কাছে যাকি, অর্থাৎ পবিত্র হতে। এ দিয়ে সে রিয়া বা সুমআ চায় না। রিয়া মানে মানুষকে দেখানোর জন্য দেওয়া। সুমআ মানে লোকমুখে শোনানোর জন্য দেওয়া, যাতে দানের গল্প ছড়িয়ে পড়ে। কুরতুবী বাক্যটা শেষ করেন এভাবে: বরং সে আল্লাহ তাআলার চেহারা চেয়ে সদকা করে। এই পাঠে পবিত্রতার মাপ হয় আল্লাহ যেখানে দেখেন সেখানে, মানুষ যেখানে দেখে সেখানে নয়।"
          },
          {
            "en": "So two readings of yatazakka sit side by side. At-Tabari makes the purifying the result of the gift; al-Qurtubi, al-Baghawi and as-Sa'di make it the giver's aim. They combine rather than clash. A gift aimed at being pure before Allah is the kind that purifies. Both verbs, yu'ti and yatazakka, are in the imperfect, the form Arabic uses for what is ongoing, so the portrait is of a way of living with wealth, not of one famous donation.",
            "bn": "তাহলে ইয়াতাযাক্কা শব্দের দুটি পাঠ পাশাপাশি দাঁড়ায়। তাবারীর কাছে পবিত্রতা দানের ফল। কুরতুবী, বাগাভী আর সা'দীর কাছে তা দাতার লক্ষ্য। দুটো একে অপরকে কাটে না, বরং মিলে যায়। আল্লাহর কাছে পবিত্র হওয়ার লক্ষ্যে যে দান, সেটাই মানুষকে পবিত্র করে। ইউতী আর ইয়াতাযাক্কা, দুটো ক্রিয়াই আরবির অসম্পূর্ণ কালে, যা চলমান কিছু বোঝায়। তাই ছবিটা কোনো একটি বিখ্যাত দানের নয়। ছবিটা একটা জীবনধারার: হাতে সম্পদ থাকলে মানুষ কীভাবে বাঁচে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Extra Costs the Due",
          "bn": "নফল যখন ফরজকে ঠেলে দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di draws a rule out of the verse, and it is the most practical line in the commentaries gathered here. Because the aim of the giving is to be purified, he says, if recommended spending involves leaving an obligation undone, such as a debt or the maintenance owed to dependants, then it is not lawful. Indeed, he adds, the gift itself is rejected according to many of the scholars. His reason is short: a person is not purified by a recommended act that makes him miss an obligatory one.",
            "bn": "সা'দী এ আয়াত থেকে একটি বিধান বের করেন। এখানে জড়ো করা তাফসীরগুলোর মধ্যে এটিই সবচেয়ে হাতে-কলমে কাজের কথা। তাঁর যুক্তি: দানের লক্ষ্য যেহেতু পবিত্র হওয়া, তাই নফল খরচ করতে গিয়ে যদি কোনো ফরজ দায় বাদ পড়ে, যেমন দেনা কিংবা পরিবারের ভরণপোষণ, তবে সে খরচ শরীয়তসম্মত নয়। তিনি আরও বলেন, অনেক আলেমের মতে এমন দান ফিরিয়ে দেওয়া হয়, কবুল হয় না। কারণটা তিনি অল্প কথায় দেন: যে নফল আমল ফরজকে হাতছাড়া করায়, তা দিয়ে মানুষ পবিত্র হয় না।"
          },
          {
            "en": "The rule cuts against a familiar kind of generosity, the kind that is loud abroad and short at home. A donation made while a creditor waits, or while a family goes without what it is owed, looks like this verse from the outside and fails its test from the inside. As-Sa'di's rule sits well beside at-Tabari's gloss, which read the giving itself as the rights Allah made binding. What is given beyond those rights purifies only when what was owed has been met.",
            "bn": "বিধানটা চেনা এক ধরনের উদারতার বিরুদ্ধে যায়। বাইরে সে দানবীর, ঘরে টানাটানি। পাওনাদার অপেক্ষা করছে, কিংবা পরিবার তার প্রাপ্য পাচ্ছে না, এমন অবস্থায় যে দান, বাইরে থেকে তা এই আয়াতের মতোই দেখায়। কিন্তু ভেতরের পরীক্ষায় সে টেকে না। সা'দীর বিধানটা তাবারীর ব্যাখ্যার পাশে ভালোই মানায়। তাবারী তো দানটাকেই পড়েছিলেন আল্লাহর ধার্য করা হক হিসেবে। সেই হকের বাইরে যা দেওয়া হয়, তা পবিত্র করে কেবল তখনই, যখন পাওনাগুলো আগে মেটানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Fearing, or Simply Fearing",
          "bn": "সবচেয়ে মুত্তাকি, নাকি মুত্তাকি"
        },
        "p": [
          {
            "en": "The verse describes al-atqa, a form that normally means the most God-fearing, and Ma'arif al-Qur'an takes it that way: atqa is the superlative and signifies the person of taqwa at its height. Al-Qurtubi records another view from some of the scholars of meanings, ahl al-ma'ani. They hold that al-atqa and al-ashqa here mean simply at-taqi and ash-shaqi, the God-fearing and the wretched, with the form af'al standing in the place of the plain adjective.",
            "bn": "আয়াতে আছে আল-আতকা শব্দটি। এই গঠনের সাধারণ অর্থ সবচেয়ে বেশি আল্লাহভীরু। মাআরিফুল কুরআন সেভাবেই নেয়: আতকা শব্দটি তুলনার সর্বোচ্চ রূপ, অর্থাৎ তাকওয়ার চূড়ায় থাকা মানুষ। কুরতুবী আরেকটি মত উল্লেখ করেন অর্থতত্ত্বের কিছু আলেমের, যাঁদের বলা হয় আহলুল মাআনী। তাঁদের মতে এখানে আল-আতকা ও আল-আশকা মানে শুধু আত-তাকী ও আশ-শাকী, অর্থাৎ আল্লাহভীরু আর হতভাগা। আফআল গঠনটি এখানে সাধারণ বিশেষণের জায়গায় বসেছে।"
          },
          {
            "en": "The argument, as al-Qurtubi gives it, cites a line by the poet Tarafa in which awhad means simply one, alone, and two familiar phrases: Allahu akbar in the sense of kabir, great, and 30:27, wa-huwa ahwanu 'alayh, in the sense of hayyin, easy. The difference touches who stands under 92:18. Read as a superlative, the verse praises the height of fear and giving; read plainly, it speaks to every God-fearing giver. As for al-ashqa, 92:15 and 92:16 describe him as the text describes him, and that licenses nothing against any living person or community.",
            "bn": "কুরতুবী যুক্তিটা যেভাবে তুলে ধরেন, তাতে আছে কবি তারাফার একটি পঙ্‌ক্তি, যেখানে আওহাদ মানে শুধু একা, একজন। আরও আছে দুটি পরিচিত দৃষ্টান্ত। আল্লাহু আকবার, অর্থ কাবীর, মহান। আর ৩০:২৭ আয়াতের ওয়া হুয়া আহওয়ানু আলাইহি, অর্থ হাইয়িন, সহজ। এই পার্থক্যের সঙ্গে জড়িয়ে আছে প্রশ্নটা: ৯২:১৮ কাদের কথা বলে। সর্বোচ্চ রূপ ধরলে আয়াতটি প্রশংসা করে ভয় আর দানের চূড়াকে। সাধারণ অর্থে পড়লে কথাটা প্রত্যেক আল্লাহভীরু দাতার। আর আল-আশকা প্রসঙ্গে: ৯২:১৫ ও ৯২:১৬ তার যে বর্ণনা দেয়, তা কেবল সেই বর্ণনাই। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Foremost Under General Words",
          "bn": "সাধারণ শব্দের প্রথম সারিতে"
        },
        "p": [
          {
            "en": "Many commentators name a person here. Al-Baghawi says the giver is Abu Bakr as-Siddiq, in the saying of all. Ibn Kathir, in the English abridgement, reports that many scholars of tafsir held these verses came down about Abu Bakr and that some even mentioned a consensus. He then makes his own point: the wording of the verses is general, and Abu Bakr is the first and foremost of this Ummah to have these qualities. These are their statements, reported as theirs.",
            "bn": "অনেক তাফসীরকার এখানে একজন মানুষের নাম নেন। বাগাভী বলেন, এই দাতা আবু বকর সিদ্দীক (রাঃ), আর এটা সবার কথা। ইবন কাসীর ইংরেজি সংক্ষেপে জানান, তাফসীরের অনেক আলেম বলেছেন এ আয়াতগুলো আবু বকরকে নিয়ে নাযিল হয়েছে, আর কেউ কেউ ঐকমত্যের কথাও বলেছেন। তারপর তিনি নিজের কথা যোগ করেন: আয়াতগুলোর শব্দ সাধারণ, আর এই উম্মতের মধ্যে এসব গুণ যাঁর মধ্যে সবার আগে ও সবচেয়ে বেশি ছিল, তিনি আবু বকর। এগুলো তাঁদের বক্তব্য, তাঁদের নামেই বলা হলো।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same distinction in its own terms: the wording gives good news in general to anyone who spends in Allah's cause in a state of faith, while the occasion of revelation points to Abu Bakr in particular. It cites Ibn Abi Hatim from 'Urwa, through Mazhari, on his buying and freeing seven persecuted Muslims. Al-Baghawi gives reports of those freed, Bilal among them, through Ibn al-Zubayr, Ibn Ishaq and Sa'id ibn al-Musayyib, without a grading. The articles on 92:7 and 92:20 take those reports up.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় একই পার্থক্য টানে। শব্দের দিক থেকে সুসংবাদটা সাধারণ, ঈমানের সঙ্গে আল্লাহর পথে যে-ই খরচ করে তার জন্য। আর নাযিলের প্রেক্ষাপট বিশেষভাবে আবু বকরের দিকে ইঙ্গিত করে। মাআরিফ মাযহারীর সূত্রে ইবন আবী হাতিম থেকে উরওয়ার বর্ণনা আনে, নির্যাতিত সাতজন মুসলিমকে তিনি কিনে মুক্ত করেছিলেন। বাগাভী ইবনুয যুবাইর, ইবন ইসহাক আর সাঈদ ইবনুল মুসাইয়িবের সূত্রে মুক্তিপ্রাপ্তদের বর্ণনা আনেন, বিলালও তাঁদের একজন। তিনি কোনো মান নির্ণয় করেননি। ৯২:৭ ও ৯২:২০ আয়াতের প্রবন্ধে সেসব বর্ণনা এসেছে।"
          },
          {
            "en": "Ibn Kathir adds one scene that shows the quality from the other side. On the day of al-Hudaybiyya, 'Urwa ibn Mas'ud, chief of Thaqif, told Abu Bakr that were it not for a debt he owed him and had not repaid, he would have answered him; and Abu Bakr, Ibn Kathir says, was angered at being told so. Ibn Kathir reads it as the mark of a man who did not count his kindness as a debt others owed him, the quality 92:19 goes on to name.",
            "bn": "ইবন কাসীর একটি দৃশ্য যোগ করেন, যেখানে গুণটা দেখা যায় উল্টো দিক থেকে। হুদায়বিয়ার দিন সাকীফ গোত্রের সর্দার উরওয়া ইবন মাসঊদ আবু বকরকে বললেন, আপনার কাছে আমার একটা ঋণ আছে যা এখনো শোধ করিনি; সেটা না থাকলে আপনার কথার জবাব দিতাম। ইবন কাসীর বলেন, এ কথা শুনে আবু বকর রেগে গিয়েছিলেন। ইবন কাসীরের পাঠে এটা এমন মানুষের চিহ্ন, যিনি নিজের উপকারকে অন্যের ঘাড়ে চাপানো ঋণ বলে গুনতেন না। ৯২:১৯ পরে ঠিক এই গুণের কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called From the Gates",
          "bn": "জান্নাতের দরজা থেকে ডাক"
        },
        "p": [
          {
            "en": "No commentary consulted here attaches a hadith to the wording of 92:18. Ibn Kathir closes his commentary on the surah with a narration from the Two Sahihs on spending in Allah's way; it is general and not tied to this verse. Bukhari 1897 carries a longer version naming the gates by deed, and Muslim carries a shorter one. Ibn Kathir's own wording mixes phrases from different versions, so the article quotes a single version whole, Muslim's.",
            "bn": "এখানে দেখা কোনো তাফসীর ৯২:১৮-এর শব্দের সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীর সূরার তাফসীর শেষ করেন দুই সহীহ থেকে আল্লাহর পথে খরচ নিয়ে একটি বর্ণনা দিয়ে। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। বুখারী ১৮৯৭-এ আছে লম্বা রূপ, যেখানে আমল অনুযায়ী দরজাগুলোর নাম আছে। মুসলিমে আছে ছোট একটি রূপ। ইবন কাসীরের নিজের শব্দে কয়েকটি রূপের কথা মিশে গেছে, তাই এখানে একটিমাত্র রূপ পুরোটা উদ্ধৃত হলো, মুসলিমেরটা।"
          },
          {
            "en": "In Sahih Muslim (1027), through Abu Salama from Abu Huraira: \"He who spent pairs for the sake of Allah, the guardians of Paradise would call him, (in fact) every guardian of the door (of Paradise would welcome him saying): O, so and so, come on.\" Upon this Abu Bakr said: \"Messenger of Allah, (it means) there would be no distress on this person.\" The Messenger of Allah ﷺ said: \"I hope you would be among them.\" Muslim includes it in his Sahih.",
            "bn": "সহীহ মুসলিমে (১০২৭) আবু সালামার সূত্রে আবু হুরায়রা (রাঃ) থেকে: \"যে আল্লাহর পথে জোড়া জোড়া খরচ করে, জান্নাতের রক্ষীরা তাকে ডাকবে, প্রতিটি দরজার রক্ষী: হে অমুক, এসো।\" তখন আবু বকর বললেন: \"হে আল্লাহর রাসূল, এমন মানুষের তো কোনো ক্ষতি নেই।\" রাসূলুল্লাহ ﷺ বললেন: \"আমি আশা করি, তুমি তাদের একজন হবে।\" ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Settle First, Then Give Quietly",
          "bn": "আগে দেনা, তারপর নীরবে দান"
        },
        "p": [
          {
            "en": "Put together, the commentaries give the verse a shape a reader can act on. First comes the due: the rights Allah made binding, the debt, the family's maintenance; as-Sa'di's rule says a gift that skips these does not purify. Then the aim: to be pure before Allah, not seen or spoken of, as al-Qurtubi and al-Baghawi put it. Then the effect: the giver cleansed of sins, and his wealth and what he holds made clean, in at-Tabari's and Ibn Kathir's words.",
            "bn": "তাফসীরগুলো একসঙ্গে রাখলে আয়াতটি এমন এক রূপ নেয়, যা ধরে পাঠক কাজ করতে পারেন। প্রথমে পাওনা: আল্লাহর ধার্য করা হক, দেনা, পরিবারের ভরণপোষণ। সা'দীর বিধান বলে, এগুলো ডিঙিয়ে যে দান, তা পবিত্র করে না। তারপর লক্ষ্য: কুরতুবী আর বাগাভীর ভাষায়, আল্লাহর কাছে পবিত্র হওয়া, মানুষের চোখে পড়া বা মুখে মুখে ফেরা নয়। তারপর ফল: তাবারী আর ইবন কাসীরের কথায়, দাতা গুনাহ থেকে ধুয়ে যায়, আর তার সম্পদ ও যা কিছু তার হাতে আছে, সব পাক হয়।"
          },
          {
            "en": "None of this asks a believer to give less. It asks that the giving be in order. Before a donation this week, two plain questions are worth asking: is anything I owe still waiting, and would I give this the same way if no one ever knew? The verse describes the person kept far from the Fire by the use of his wealth, and by what that use made of him. Its wording is general, and anyone who gives in this way stands under it.",
            "bn": "এর কোনোটাই কম দিতে বলে না। বলে, দানটা যেন ঠিক ক্রমে হয়। এ সপ্তাহে কোনো দান করার আগে দুটি সাদা প্রশ্ন করে নেওয়া যায়। আমার কোনো দেনা কি এখনো পড়ে আছে? আর কেউ কোনোদিন না জানলেও কি ঠিক এভাবেই দিতাম? আগুন থেকে দূরে রাখা মানুষটির পরিচয় আয়াতটি দেয় তার সম্পদের ব্যবহার দিয়ে, আর সেই ব্যবহার তাকে কী বানিয়েছে তা দিয়ে। আয়াতের শব্দ সাধারণ। এভাবে যে-ই দান করে, সে-ই এর আওতায় আসে।"
          }
        ]
      }
    ]
  },
  "92:19": {
    "sections": [
      {
        "h": {
          "en": "Nothing Left to Repay",
          "bn": "শোধ করার কিছু বাকি নেই"
        },
        "p": [
          {
            "en": "Wa-ma li-ahadin 'indahu min ni'matin tujza: and no one has with him any favour to be repaid. The verse is six Arabic words, and all of them go to say what is not there. In 92:18 a person gives his wealth to be purified; in 92:20 the one aim of that giving is named. Between them stands this denial. It sets aside a motive most people would think decent, even honourable: he helped me once, so now I help him. The verse does not call that motive bad. It says this giver's gift is something else.",
            "bn": "ওয়া মা লিআহাদিন ইনদাহু মিন নি'মাতিন তুজযা: তার কাছে কারও এমন কোনো অনুগ্রহ নেই, যার প্রতিদান দিতে হবে। আরবিতে শব্দ ছয়টি, আর ছয়টিই খরচ হয়েছে কী নেই তা জানাতে। ৯২:১৮ আয়াতে একজন মানুষ পবিত্র হতে নিজের সম্পদ দেয়। ৯২:২০ আয়াত সেই দেওয়ার একমাত্র লক্ষ্যের নাম বলে। মাঝখানে দাঁড়িয়ে আছে এই 'নেই'। এমন এক উদ্দেশ্যকে সে সরিয়ে রাখে, যাকে বেশির ভাগ মানুষ ভালোই বলবে, এমনকি সম্মানেরও: সে একদিন আমার উপকার করেছিল, তাই আজ আমি তার করছি। আয়াতটি এই উদ্দেশ্যকে মন্দ বলে না। শুধু জানায়, এই দাতার দান অন্য জিনিস।"
          },
          {
            "en": "Two words carry the weight. Ni'ma is a favour, and the commentators explain it with the word yad, a hand. The grammarian whom at-Tabari quotes speaks of a hand for which the giver would be requiting someone; al-Qurtubi says a hand and a kindness bestowed. The picture is of a hand once held out in help. Tujza is to be repaid, and al-Baghawi spells it out in one short line: that he should recompense him and requite him for it. So the favour denied here is of one kind only, the kind that is still open and waiting for its return.",
            "bn": "আয়াতের ভার দুটি শব্দের উপর। নি'মা মানে অনুগ্রহ, আর তাফসীরকারেরা এর ব্যাখ্যা দেন ইয়াদ শব্দ দিয়ে, যার অর্থ হাত। তাবারী যে ভাষাবিদের কথা আনেন, তিনি বলেন এমন এক হাতের কথা, দাতা যার বদলা দিচ্ছে। কুরতুবী বলেন, হাত ও অনুগ্রহ। ছবিটা হলো সাহায্যের জন্য একদিন বাড়িয়ে দেওয়া একটা হাতের। আর তুজযা মানে যার প্রতিদান দেওয়া হবে। বাগাভী ছোট্ট এক লাইনে তা খুলে বলেন: সে তাকে এর প্রতিদান দেবে, এর বদলা দেবে। তাহলে এখানে এক ধরনের অনুগ্রহের কথাই নাকচ হচ্ছে, যে অনুগ্রহ এখনো খোলা পড়ে আছে, ফেরত পাওয়ার অপেক্ষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Kindness From Before",
          "bn": "আগের কোনো উপকার নয়"
        },
        "p": [
          {
            "en": "How does this sentence bear on the gift? The first answer looks back. The grammarian in at-Tabari takes it that no one among Allah's creatures has, with this person who gives, a hand that he is now requiting. The glosses of Qatada and al-Baghawi in the same direction are set out in the reflection on 92:20. Ibn Kathir, in his Arabic text, speaks of what moves the giver: his spending is not to requite someone who had done him a kindness, with that alone having driven him.",
            "bn": "দানের সঙ্গে এই বাক্যের সম্পর্কটা কী? প্রথম উত্তরটা পেছনে তাকায়। তাবারীর আনা ভাষাবিদের কথায়, এই যে মানুষটি দান করছে, আল্লাহর সৃষ্টির মধ্যে কারও এমন কোনো উপকার তার কাছে পাওনা নেই যার বদলা সে এখন দিচ্ছে। একই দিকের কথা কাতাদা ও বাগাভীও বলেছেন, সেগুলো ৯২:২০ আয়াতের আলোচনায় আছে। ইবন কাসীর তাঁর আরবি তাফসীরে কথাটা বলেন দাতার ভেতরের তাগিদ ধরে: কেউ তার উপকার করেছিল আর সে তারই বদলা দিচ্ছে, কেবল সেটাই তাকে দিতে ঠেলেছে, তার দান এমন নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an turns to the people on the receiving side. Those whom Abu Bakr (RA) freed, it says, had done him no favour in the past, so no one could say that he was returning one. On this reading the gift begins with the giver. It is not the second half of an exchange that somebody else opened. No earlier kindness explains it, so the listener has to wait for the explanation, and the next verse gives it.",
            "bn": "মাআরিফুল কুরআন তাকায় যারা পেয়েছে তাদের দিকে। আবু বকর (রাঃ) যাঁদের মুক্ত করেছিলেন, তাঁরা আগে কখনো তাঁর কোনো উপকার করেননি। তাই কেউ বলতে পারবে না যে তিনি উপকার ফেরত দিচ্ছিলেন। এভাবে পড়লে দানের শুরুটা দাতার নিজের দিক থেকেই। অন্য কেউ একটা লেনদেন খুলেছিল আর এটা তার বাকি অর্ধেক, ব্যাপারটা এমন নয়। পুরোনো কোনো উপকার দিয়ে এ দানের ব্যাখ্যা মেলে না। ব্যাখ্যার জন্য শ্রোতাকে অপেক্ষা করতে হয়, আর পরের আয়াতই তা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Return He Never Asked",
          "bn": "যে প্রতিদান সে চায়নি"
        },
        "p": [
          {
            "en": "The same grammarian allows a second way, and it turns the sentence to face the future. The repaying, he says, may be something still to come, and then the meaning is: he did not want, by what he spent, a repayment from anyone. For this the li- attached to \"anyone\" is taken in sense with the pronoun of 'indahu, as if to say: he has no favour with anyone, in what he spent, whose reward he is looking for. In the first reading people hold no claim on him. In the second he is after no claim on them.",
            "bn": "ওই ভাষাবিদই আরেকটি পথ খোলা রাখেন, তাতে বাক্যটা মুখ ফেরায় সামনের দিকে। তাঁর কথায়, প্রতিদানের ব্যাপারটা ভবিষ্যতেরও হতে পারে। তখন মানে দাঁড়ায়: যা সে খরচ করেছে, তা দিয়ে কারও কাছ থেকে বদলা চায়নি। এর জন্য 'কারও' শব্দের গায়ে লাগা লি- অব্যয়টিকে অর্থের দিক থেকে ধরতে হয় ইনদাহু শব্দের সর্বনামের সঙ্গে। যেন বলা হলো: তার খরচের মধ্যে কারও কাছে এমন কোনো অনুগ্রহ জমা নেই, যার প্রতিদান সে খুঁজছে। প্রথম ব্যাখ্যায় তার উপর মানুষের কোনো দাবি নেই। দ্বিতীয়টিতে মানুষের উপর কোনো দাবি সে নিজেই চায় না।"
          },
          {
            "en": "The Arabs, he adds, may set a word out of its usual place when the meaning is known, and a line of the poet an-Nabigha is brought as evidence. Word for word, the poet says he was afraid until his fear did not exceed a mountain goat. What he means, as the explanation puts it, is the other way round: until the fear of a mountain goat did not exceed his own. The listener puts the words right without being told. This second reading asks the same small effort of 92:19.",
            "bn": "তিনি আরও বলেন, অর্থ জানা থাকলে আরবরা কখনো কখনো শব্দকে তার চেনা জায়গা থেকে সরিয়ে বসায়। এর প্রমাণ হিসেবে আনা হয় কবি নাবিগার একটি পঙক্তি। শব্দ ধরে ধরে পড়লে কবি বলছেন, তিনি এত ভয় পেয়েছিলেন যে তাঁর ভয় একটা পাহাড়ি ছাগলকে ছাড়িয়ে যায়নি। কিন্তু ব্যাখ্যায় বলা হয়েছে, আসল কথাটা উল্টো: পাহাড়ি ছাগলের ভয়ও তাঁর ভয়কে ছাড়াতে পারেনি। শ্রোতাকে কেউ বলে দেয় না, সে নিজেই শব্দগুলো ঠিক জায়গায় বসিয়ে নেয়। দ্বিতীয় ব্যাখ্যাটি ৯২:১৯ আয়াতের বেলায় এটুকু খাটুনিই চায়।"
          },
          {
            "en": "At-Tabari ends by saying that what this grammarian said, and held to be allowable, is the sound view, the one brought by the reports from the early interpreters. The reports he then gives touch both sides. In one, Qatada denies any requiting of people; in another, also from him, those who were freed were asked for neither requital nor thanks. The English abridgement of Ibn Kathir likewise looks ahead: he does not give in order to gain some favour from a person who would return some good to him.",
            "bn": "শেষে তাবারী বলেন, এই ভাষাবিদ যা বলেছেন এবং যাকে জায়েয ধরেছেন, সেটাই সঠিক, আগের যুগের মুফাসসিরদের বর্ণনাও সেটাই নিয়ে এসেছে। এরপর তিনি যে বর্ণনাগুলো আনেন, তাতে দুই দিকই ছোঁয়া হয়। একটিতে কাতাদা বলেন, এতে মানুষকে বদলা দেওয়ার কিছু নেই। তাঁরই আরেক বর্ণনায় আছে, যাঁদের মুক্ত করা হয়েছিল তাঁদের কাছে বদলাও চাওয়া হয়নি, কৃতজ্ঞতাও না। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও সামনের দিকে তাকায়: কেউ তাকে ভালো কিছু ফিরিয়ে দেবে, এমন কোনো সুবিধা পেতে সে দান করে না।"
          },
          {
            "en": "Set side by side, the two readings shut both doors of an exchange: the favour that came before the gift, and the favour hoped for after it. Elsewhere the Qur'an guards the same ground: 2:264 warns believers not to spoil their charity with reminders and hurt, 2:272 speaks of spending only to seek the face of Allah, and in 76:9 those who feed the needy say they want from them neither reward nor thanks.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, দুই ব্যাখ্যা মিলে লেনদেনের দুটো দরজাই বন্ধ করে দেয়: দানের আগে পাওয়া উপকার, আর দানের পরে পাওয়ার আশা। কুরআন অন্য জায়গাতেও এই সীমানা পাহারা দেয়। ২:২৬৪ মুমিনদের সতর্ক করে, খোঁটা আর কষ্ট দিয়ে যেন তারা নিজেদের দান নষ্ট না করে। ২:২৭২ বলে শুধু আল্লাহর চেহারা চেয়ে খরচ করার কথা। আর ৭৬:৯ আয়াতে যারা অভাবীকে খাওয়ায় তারা বলে, তাদের কাছে তারা প্রতিদানও চায় না, কৃতজ্ঞতাও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Kindness Already Answered",
          "bn": "প্রতিটি উপকারের জবাব দেওয়া সারা"
        },
        "p": [
          {
            "en": "As-Sa'di hears something wider. Where the others ask why this gift was given, he describes the person who gave it. No creature, he says, has with this most God-fearing one a favour to be repaid, except that he has already repaid him for it; and it may be that he is the one left with a favour and a kindness over people. So on this reading the verse does not picture someone whom nobody ever helped. It pictures someone who let no help go unanswered.",
            "bn": "সা'দী এখানে আরও বড় কিছু শোনেন। অন্যরা জানতে চান দানটা কেন দেওয়া হলো, আর তিনি বর্ণনা দেন দাতা মানুষটির। তাঁর কথায়, এই সবচেয়ে মুত্তাকী মানুষটির কাছে কোনো সৃষ্টির এমন অনুগ্রহ নেই যার প্রতিদান বাকি, কারণ সে তার বদলা আগেই দিয়ে দিয়েছে। বরং হতে পারে, মানুষের উপর বাড়তি অনুগ্রহটা রয়ে গেছে তারই। তাহলে এ ব্যাখ্যায় আয়াতটি এমন কারও ছবি নয়, যাকে কেউ কোনোদিন সাহায্য করেনি। ছবিটা এমন একজনের, যে কোনো সাহায্যকেই জবাব ছাড়া ফেলে রাখেনি।"
          },
          {
            "en": "From this he draws what it means for worship. Such a person becomes purely a servant of Allah, because he is held by the kindness of Allah alone. The word as-Sa'di uses for held is raqiq, a person who is owned: it is Allah's kindness that owns him, and nobody else's. That is the freedom this reading finds in the verse. When a person has settled with people, none of them stands between him and his Lord with something still to collect.",
            "bn": "এখান থেকে তিনি ইবাদতের কথাটা বের করেন। এমন মানুষ খাঁটিভাবে আল্লাহর বান্দা হয়ে যায়, কারণ সে বাঁধা কেবল আল্লাহরই ইহসানে। বাঁধা থাকার জন্য সা'দী যে শব্দটা বেছেছেন তা হলো রাকীক, মানে যার মালিক আছে। আল্লাহর ইহসানই তার মালিক, আর কারও নয়। এ ব্যাখ্যা আয়াতের ভেতরে এই স্বাধীনতাই খুঁজে পায়। মানুষের সঙ্গে যার হিসাব মিটে গেছে, তার আর তার রবের মাঝখানে পাওনা আদায়ের জন্য কেউ দাঁড়িয়ে নেই।"
          },
          {
            "en": "He states the other side just as plainly. Someone who still carries people's favours, neither repaid nor answered, is bound to leave some things for their sake, and to do other things for them, that take something away. What is at stake shows in his closing words: when no creature has such a favour over a person, his deeds remain pure, khalisa, for the face of Allah. No bad intention is needed for the loss. To give an example of our own: a man sees his old benefactor do wrong, and says nothing, because of what he once received from him.",
            "bn": "উল্টো দিকটাও তিনি সমান স্পষ্ট করে বলেন। যার উপর মানুষের অনুগ্রহ রয়ে গেছে, শোধও হয়নি, জবাবও দেওয়া হয়নি, সে মানুষের খাতিরে কিছু জিনিস ছাড়বেই, আবার তাদের জন্য কিছু কাজ করবেই, যাতে কোথাও একটা ঘাটতি পড়ে। ঘাটতিটা কীসের, বোঝা যায় তাঁর শেষ কথায়: যার উপর কোনো সৃষ্টির এমন অনুগ্রহ বাকি নেই, তার আমল আল্লাহর চেহারার জন্য খালিস, মানে খাঁটি থেকে যায়। এ ক্ষতির জন্য খারাপ নিয়ত লাগে না। আমাদের দিক থেকে একটা উদাহরণ: একজন দেখল, তার পুরোনো উপকারী মানুষটি অন্যায় করছে। তবু সে চুপ থাকল, কারণ একদিন সে তার কাছ থেকে কিছু পেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Favour Beyond Repaying",
          "bn": "যে অনুগ্রহের শোধ হয় না"
        },
        "p": [
          {
            "en": "As-Sa'di then applies the verse to Abu Bakr (RA), with whom nobody had a favour to be repaid, not even the Messenger of Allah ﷺ, except the favour of the Messenger that cannot be repaid: the call to the religion of Islam, and the teaching of guidance and the religion of truth. The exception belongs to the sentence and should never be cut from it. To Allah and His Messenger, as-Sa'di goes on, belongs a favour upon every person, a favour that no repayment can meet and nothing can match.",
            "bn": "এরপর সা'দী আয়াতটিকে মেলান আবু বকর (রাঃ)-এর সঙ্গে। তাঁর কাছে কারও এমন অনুগ্রহ ছিল না যার প্রতিদান বাকি, এমনকি রাসূলুল্লাহ ﷺ-এরও নয়, শুধু রাসূলের সেই অনুগ্রহ ছাড়া যার প্রতিদান দেওয়া সম্ভবই নয়: ইসলামের দিকে ডাকা, আর হিদায়াত ও সত্য দ্বীন শেখানো। এই 'ছাড়া' অংশটুকু বাক্যেরই অঙ্গ, একে কখনো কেটে আলাদা করা চলে না। সা'দী আরও বলেন, প্রতিটি মানুষের উপর আল্লাহ ও তাঁর রাসূলের অনুগ্রহ রয়েছে। কোনো প্রতিদান তার নাগাল পায় না, কোনো কিছু তার সমানও হয় না।"
          },
          {
            "en": "The exception, we may add, fits the verse's last word. 92:19 does not say that no one ever did this person a favour. It says no one has with him a favour that is to be repaid. Read with as-Sa'di, that word parts two kinds of kindness. One can be answered, and he has answered it. The other is too large for any answer, and it does not pull against sincerity, because it is the very teaching that showed him for whose face to give.",
            "bn": "আমাদের দিক থেকে যোগ করি, এই ব্যতিক্রম আয়াতের শেষ শব্দটির সঙ্গে ঠিক মিলে যায়। ৯২:১৯ বলে না যে এই মানুষটির উপকার কেউ কোনোদিন করেনি। বলে, তার কাছে কারও এমন অনুগ্রহ নেই যার প্রতিদান দিতে হবে। সা'দীর সঙ্গে মিলিয়ে পড়লে শব্দটা দুই রকম উপকারকে আলাদা করে দেয়। একটার জবাব দেওয়া যায়, আর সে তা দিয়েছে। অন্যটা এত বড় যে কোনো জবাবই যথেষ্ট নয়। তবু তা ইখলাসের পথে বাধা হয় না, কারণ কার চেহারার জন্য দিতে হয়, সেই শিক্ষাই তো তাকে এ কথা শিখিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gratitude on the Way to Sincerity",
          "bn": "কৃতজ্ঞতা পেরিয়ে ইখলাসে"
        },
        "p": [
          {
            "en": "It would be easy to take from this verse the advice to refuse people's help, or to skip thanking them, so as to owe nobody. As-Sa'di's reading points the other way: this giver is clear of people because he repaid them. Gratitude to people is then a road to sincerity and not its rival, a conclusion that is ours, drawn from his words. No commentary read here attaches a hadith to the wording of this verse, and the narration with which Ibn Kathir closes the surah is in the reflection on 92:18.",
            "bn": "এ আয়াত থেকে কেউ সহজেই ভুল উপদেশ নিতে পারে: মানুষের সাহায্য নিয়ো না, ধন্যবাদও দিয়ো না, তাহলে কারও কাছে ঋণী থাকতে হবে না। সা'দীর ব্যাখ্যা দেখায় উল্টো পথ। এই দাতা মানুষের কাছে দায়মুক্ত, কারণ সে তাদের উপকার শোধ করেছে। তাই মানুষের প্রতি কৃতজ্ঞতা ইখলাসের প্রতিদ্বন্দ্বী নয়, ইখলাসে পৌঁছানোর রাস্তা। এ সিদ্ধান্ত আমাদের, তাঁর কথা থেকে টানা। এখানে পড়া কোনো তাফসীর এ আয়াতের কথার সঙ্গে কোনো হাদিস জুড়ে দেয়নি। ইবন কাসীর যে হাদিস দিয়ে সূরাটির আলোচনা শেষ করেন, তা আছে ৯২:১৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "A general narration, not attached to this verse, points the same way. In Sunan Abi Dawud (1672), 'Abdullah ibn 'Umar (RA) relates from the Prophet ﷺ a short list of dealings between people, and repaying a kindness is one of them. Someone who has nothing to repay with is told to keep praying for the person until it feels repaid. Abu Dawud gives no grading with it, so only the gist is given here, and as-Sa'di's reading of the verse does not rest on it.",
            "bn": "একটি সাধারণ হাদিস, যা এ আয়াতের সঙ্গে যুক্ত নয়, একই দিকে ইশারা করে। সুনান আবু দাউদে (১৬৭২) আবদুল্লাহ ইবন উমর (রাঃ) নবী ﷺ থেকে মানুষের সঙ্গে আচরণের ছোট একটি তালিকা বর্ণনা করেন, উপকারের প্রতিদান দেওয়া তার একটি। প্রতিদান দেওয়ার মতো কিছু যার নেই, তাকে বলা হয়েছে মানুষটির জন্য দোয়া করে যেতে, যতক্ষণ না মনে হয় প্রতিদান দেওয়া হয়ে গেছে। আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি, তাই এখানে শুধু সারকথাটুকু দেওয়া হলো। সা'দীর ব্যাখ্যা এই বর্ণনার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The verb for repaying in that narration, kafa'a, is the one as-Sa'di uses for the giver who has already repaid each favour. Nor does the narration shut anyone out for having an empty hand: where there is nothing to give, there is du'a. The Prophet's ﷺ own way with gifts, from Sahih al-Bukhari (2585), is quoted in the reflection on 12:62, and the tie between thanking people and thanking Allah is taken up at 2:52 and 93:11.",
            "bn": "ওই বর্ণনায় প্রতিদান দেওয়া বোঝাতে যে ক্রিয়াটি এসেছে তা হলো কাফাআ। যে দাতা প্রতিটি উপকার আগেই শোধ করে দিয়েছে, তার জন্যও সা'দী এই একই ক্রিয়া ব্যবহার করেন। আর হাত খালি বলে বর্ণনাটি কাউকে বাদ দেয় না। দেওয়ার কিছু না থাকলে আছে দোয়া। হাদিয়ার বেলায় নবী ﷺ নিজে কী করতেন, সহীহ বুখারীর (২৫৮৫) সেই বর্ণনা উদ্ধৃত আছে ১২:৬২ আয়াতের আলোচনায়। মানুষকে ধন্যবাদ দেওয়া আর আল্লাহর শোকর করার সম্পর্ক নিয়ে কথা আছে ২:৫২ ও ৯৩:১১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Taunt and Its Answer",
          "bn": "একটি খোঁটা ও তার জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi relates, from Ibn 'Abbas (RA) through 'Ata' and ad-Dahhak, that when Abu Bakr (RA) freed Bilal (RA) the idolaters said he had done it only for some hand Bilal had with him, and that this verse came down; Sa'id ibn al-Musayyib's version, which opens with \"it reached me\", says the same. The scene itself, and the people freed, are in the reflections on 92:20 and 92:7. None of the commentaries read here grades these reports.",
            "bn": "কুরতুবী আতা ও দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আবু বকর (রাঃ) যখন বিলাল (রাঃ)-কে মুক্ত করলেন, মুশরিকরা বলল, বিলালের কোনো উপকার তাঁর কাছে পাওনা ছিল বলেই তিনি এ কাজ করেছেন, আর তখন আয়াতটি নাজিল হয়। সাঈদ ইবনুল মুসাইয়্যিবের বর্ণনাও একই কথা বলে, তার শুরু 'আমার কাছে খবর পৌঁছেছে' দিয়ে। পুরো ঘটনা আর মুক্তি পাওয়া মানুষদের কথা আছে ৯২:২০ ও ৯২:৭ আয়াতের আলোচনায়। এখানে পড়া কোনো তাফসীরই এসব বর্ণনার মান উল্লেখ করেনি।"
          },
          {
            "en": "Behind the taunt lies an old assumption, that every good deed must hide a deal. The verse answers by taking the deal away. The report describes people of that day, and it licenses nothing against any living person or community. Nor does the verse stop at one man: as-Sa'di says it takes in everyone who has this quality, and Ibn Kathir that the wording of these verses is general. Around it, 92:17 keeps this giver far from the Fire and 92:21 promises that he will be satisfied.",
            "bn": "খোঁটাটার পেছনে আছে পুরোনো এক ধারণা: প্রতিটি ভালো কাজের আড়ালে নিশ্চয়ই কোনো লেনদেন লুকিয়ে আছে। আয়াতটি জবাব দেয় সেই লেনদেনটাকেই সরিয়ে দিয়ে। বর্ণনাটি সেদিনের কিছু মানুষের কথা বলে, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। আবার আয়াতটি একজন মানুষে এসে থেমেও যায় না। সা'দী বলেন, যার মধ্যেই এই গুণ আছে, সে-ই এর আওতায় পড়ে। ইবন কাসীর বলেন, এ আয়াতগুলোর ভাষা সাধারণ। এর আগে-পরে ৯২:১৭ এই দাতাকে আগুন থেকে দূরে রাখে, আর ৯২:২১ কথা দেয়, সে সন্তুষ্ট হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Your Next Gift",
          "bn": "পরের দানটির আগে"
        },
        "p": [
          {
            "en": "These readings leave a giver with a few honest questions. Am I paying something back? Then let me call it that and pay it back well; it is a good deed in its own right. Am I hoping for something later: help, a kind word, a place in someone's memory? Then the second reading is speaking to me. And is there a kindness I have let slide, from a parent, a teacher or a neighbour, that still weighs on what I say and do? Then as-Sa'di's reading tells me where to begin.",
            "bn": "এই ব্যাখ্যাগুলো দাতার হাতে কয়েকটা সোজাসাপ্টা প্রশ্ন ধরিয়ে দেয়। আমি কি কিছু শোধ করছি? তাহলে সেটাকে শোধই বলি, আর ভালোভাবে শোধ করি; সেটাও আলাদা একটা নেক কাজ। পরে কিছু পাওয়ার আশা কি আছে, সাহায্য, দুটো ভালো কথা, কারও মনে একটু জায়গা? তাহলে দ্বিতীয় ব্যাখ্যাটি আমাকেই বলছে। আর মা-বাবা, শিক্ষক বা প্রতিবেশীর কোনো উপকার কি আমি ভুলে বসে আছি, যা আজও আমার কথায় আর কাজে চেপে বসে থাকে? তাহলে কোথা থেকে শুরু করতে হবে, তা সা'দীর ব্যাখ্যাই বলে দেয়।"
          },
          {
            "en": "A small exercise, ours and not the commentators': think of three people whose kindness you never answered. Answer one of them this week, with a gift, a visit or a proper thank you. For anyone you cannot reach or repay, make du'a by name. Then give something, however little, to a person who has never done anything for you and from whom you want nothing. No old kindness stands behind that gift, and no hope of return waits in front of it. That is the space 92:19 clears, and 92:20 names what fills it.",
            "bn": "ছোট একটা অনুশীলন, এটা আমাদের কথা, তাফসীরকারদের নয়। এমন তিনজন মানুষের কথা ভাবুন, যাদের উপকারের জবাব কোনোদিন দেননি। এ সপ্তাহে একজনকে জবাব দিন: একটা উপহার, একবার দেখা করা, কিংবা ঠিকমতো একটা ধন্যবাদ। যার কাছে পৌঁছানোর বা শোধ করার উপায় নেই, নাম ধরে তার জন্য দোয়া করুন। তারপর এমন কাউকে সামান্য হলেও কিছু দিন, যে আপনার জন্য কোনোদিন কিছু করেনি, আর যার কাছ থেকে আপনি কিছু চানও না। সে দানের পেছনে পুরোনো কোনো উপকার নেই, সামনেও ফেরত পাওয়ার আশা নেই। ৯২:১৯ এই জায়গাটাই খালি করে দেয়, আর কী দিয়ে তা ভরবে, সেটা বলে ৯২:২০।"
          }
        ]
      }
    ]
  },
  "92:20": {
    "sections": [
      {
        "h": {
          "en": "The Motive Left Standing",
          "bn": "শেষে যে উদ্দেশ্য টিকে থাকে"
        },
        "p": [
          {
            "en": "Illa ibtigha'a wajhi rabbihi al-a'la: only seeking the face of his Lord, the Most High. The verse is five Arabic words, and it does not stand alone. It completes a portrait begun in 92:17, where the most God-fearing is kept away from the Fire, carried on in 92:18, where he gives his wealth to grow pure, and sharpened in 92:19, where nobody holds a favour from him that his giving is paying back. Verse 92:20 names what is left once that motive has been ruled out.",
            "bn": "ইল্লাবতিগাআ ওয়াজহি রাব্বিহিল আ'লা: কেবল তার সুমহান রবের চেহারা পাওয়ার আকাঙ্ক্ষায়। আরবিতে আয়াতটি পাঁচ শব্দের, আর একা দাঁড়িয়ে থাকে না। এর শুরু ৯২:১৭ আয়াতে, যেখানে সবচেয়ে মুত্তাকী মানুষটিকে আগুন থেকে দূরে রাখার কথা। ৯২:১৮ আয়াত জানায়, সে পবিত্র হতে নিজের সম্পদ দান করে। ৯২:১৯ আয়াত ছবিটা আরও স্পষ্ট করে: তার কাছে কারও এমন কোনো অনুগ্রহ পাওনা নেই, যার শোধ হিসেবে সে দিচ্ছে। সেই উদ্দেশ্য বাতিল হওয়ার পর কী বাকি থাকে, ৯২:২০ তারই নাম বলে দেয়।"
          },
          {
            "en": "The next verse, 92:21, closes the surah with a promise: and he will surely be satisfied. This article stays with the five words: the particle illa, the noun ibtigha', the phrase wajh rabbihi and the description al-a'la. For each, it reports what the commentators consulted for this verse actually say, names them, and keeps their differences as differences. It also reports the occasion the sources link to these verses, as they give it, and what they say about its standing.",
            "bn": "পরের আয়াত ৯২:২১ একটি প্রতিশ্রুতি দিয়ে সূরা শেষ করে: আর সে অবশ্যই সন্তুষ্ট হবে। এ লেখা থাকবে ওই পাঁচ শব্দের সঙ্গেই: ইল্লা অব্যয়টি, ইবতিগা শব্দটি, ওয়াজহু রাব্বিহী বাক্যাংশ আর আল-আ'লা বিশেষণ। প্রতিটির বেলায় এই আয়াতের জন্য আনা তাফসীরগুলো আসলে কী বলে, নাম ধরে তা জানানো হবে। তাঁদের মতভেদ থাকবে মতভেদ হিসেবেই। সূত্রগুলো এ আয়াতগুলোর সঙ্গে যে নাজিলের প্রেক্ষাপট জুড়ে দেয়, তাও আসবে ঠিক তাদের ভাষ্যে, আর সে বর্ণনার মান নিয়ে তারা যা বলে তা-ও।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception of Another Kind",
          "bn": "ভিন্ন জাতের ব্যতিক্রম"
        },
        "p": [
          {
            "en": "The first word is the hinge. Al-Qurtubi reads illa here as lakin, but, and calls it a disconnected exception, istithna' munqati', which is why the noun after it is in the accusative. His example is the sentence: there is no one in the house except a donkey. The donkey is not among the people denied; it is of another kind. In the same way, seeking the Lord's face is not another favour being repaid. Al-Baghawi likewise glosses illa simply as lakin.",
            "bn": "সবকিছু ঘুরছে প্রথম শব্দটিকে ঘিরে। কুরতুবী এখানে ইল্লাকে পড়েন লাকিন অর্থে, মানে কিন্তু। তিনি একে বলেন বিচ্ছিন্ন ব্যতিক্রম, ইসতিসনা মুনকাতি'। এ কারণেই পরের শব্দটি নসব অবস্থায় এসেছে। তাঁর উদাহরণ: ঘরে কেউ নেই, একটা গাধা ছাড়া। যে মানুষদের না থাকার কথা বলা হলো, গাধাটি তাদের একজন নয়; সে অন্য জাতের। তেমনি রবের চেহারা চাওয়াও শোধ করা হচ্ছে এমন আরেকটি অনুগ্রহ নয়। বাগাভীও ইল্লার ব্যাখ্যায় সংক্ষেপে বলেন: লাকিন।"
          },
          {
            "en": "Al-Qurtubi adds that the nominative is also allowed, and reports that Yahya ibn Waththab read ibtigha'u, in the dialect of those who permit the nominative in what is excepted. He cites poetry for the usage and a Qur'anic instance, 4:66: ma fa'aluhu illa qalilun minhum, they would not have done it, except a few of them. He also allows a third parsing, ibtigha' as an object of purpose, since the sense is that he gives his wealth only to seek his Lord's face, not to repay a favour.",
            "bn": "কুরতুবী আরও বলেন, এখানে রফ' অবস্থাও জায়েয। তিনি জানান, ইয়াহইয়া ইবন ওয়াসসাব পড়েছেন ইবতিগাউ, তাদের ভাষারীতিতে যারা ব্যতিক্রমভুক্ত শব্দে রফ' অনুমোদন করে। এর পক্ষে তিনি কবিতা আনেন, আর কুরআন থেকে একটি নজির, ৪:৬৬: মা ফাআলূহু ইল্লা কালীলুম মিনহুম, তাদের অল্প কয়েকজন ছাড়া কেউ তা করত না। তৃতীয় এক বিশ্লেষণও তিনি জায়েয রাখেন: ইবতিগা হতে পারে উদ্দেশ্যবাচক কর্ম। কারণ কথার মর্ম হলো, সে নিজের সম্পদ দেয় কেবল রবের চেহারা চেয়ে, কোনো অনুগ্রহের প্রতিদান দিতে নয়।"
          },
          {
            "en": "At-Tabari, commenting on 92:20, explains the accusative in two ways. On the interpretation he has just reported from the earlier commentators, he says, it ought to be an exception from the meaning of 92:19, because the sense is: the one who gives does not give seeking anyone's reward, only seeking the face of his Lord. He then allows that it may instead be accusative because what follows illa differs in kind from what precedes it, citing a line of an-Nabigha.",
            "bn": "তাবারী ৯২:২০ আয়াতের অংশে এই নসবের দুটি ব্যাখ্যা দেন। তাঁর মতে, পূর্বসূরি মুফাসসিরদের যে ব্যাখ্যা তিনি একটু আগে এনেছেন, সে অনুযায়ী এটি হওয়া উচিত ৯২:১৯ আয়াতের অর্থ থেকে ব্যতিক্রম। কেননা কথার মর্ম দাঁড়ায়: যে দেয়, সে কারও কাছে প্রতিদান খুঁজে দেয় না, দেয় কেবল তার রবের চেহারা চেয়ে। এরপর তিনি আরেকটি সম্ভাবনাও মেনে নেন। নসব হতে পারে এ কারণে যে ইল্লার পরের অংশ আগের অংশ থেকে জাতে আলাদা। এর সমর্থনে তিনি নাবিগার একটি পঙক্তি আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeking Set Against Repayment",
          "bn": "প্রতিদানের বিপরীতে চাওয়া"
        },
        "p": [
          {
            "en": "Ibtigha' means seeking, and the commentators define it by what it replaces. At-Tabari, under 92:19, reports a grammarian's reading: this giver does not spend as recompense to someone for a kindness he holds from him, nor as repayment of a favour that came first; rather he gives it within the rights of God, seeking the face of God. The same grammarian says illa in this place means lakin. At-Tabari judges this correct, as the reports from the interpreters bear out.",
            "bn": "ইবতিগা মানে খোঁজা বা চাওয়া, আর মুফাসসিররা এর সংজ্ঞা দেন সেটা কীসের জায়গা নেয় তা দিয়ে। তাবারী ৯২:১৯ আয়াতের আলোচনায় এক ভাষাবিদের ব্যাখ্যা আনেন। এই দাতা কারও কাছ থেকে পাওয়া উপকারের বদলা দিতে খরচ করে না। আগে পাওয়া কোনো অনুগ্রহের শোধ দিতেও নয়। সে দেয় আল্লাহর হকের পথে, আল্লাহর চেহারা চেয়ে। সেই ভাষাবিদ বলেন, এখানে ইল্লা মানে লাকিন। তাবারীর রায়, এই ব্যাখ্যাই সঠিক, মুফাসসিরদের কাছ থেকে আসা বর্ণনাগুলোও এর সাক্ষ্য দেয়।"
          },
          {
            "en": "Qatada, in at-Tabari's report, puts it briefly: there is no rewarding of people in it and no recompensing them; his giving is for God. Al-Baghawi says he does not do it as requital to anyone for a hand that person holds with him, but does it for the face of his Lord the Most High and seeking His pleasure. In at-Tabari's own paraphrase the contrast sits in a single sentence: he does not give seeking (multamisan) anyone's reward, only seeking (ibtigha'a) the face of his Lord. The same act of looking for a return is kept, and its object is changed.",
            "bn": "তাবারীর বর্ণনায় কাতাদা এক কথায় বলেন: এতে মানুষের প্রতিদান বা বদলা দেওয়ার কিছু নেই, তার দান কেবল আল্লাহর জন্য। বাগাভী বলেন, কারও কাছ থেকে পাওয়া উপকারের বিনিময় হিসেবে সে এ কাজ করে না। সে করে তার সুমহান রবের চেহারার জন্য, তাঁর সন্তুষ্টি চেয়ে। তাবারীর নিজের ব্যাখ্যায় পুরো বৈপরীত্য ধরা পড়ে এক বাক্যে: সে কারও কাছে প্রতিদান খুঁজে (মুলতামিসান) দেয় না, দেয় কেবল রবের চেহারা চেয়ে (ইবতিগাআ)। কিছু পাওয়ার খোঁজ থেকেই যায়, শুধু খোঁজের লক্ষ্যটা বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How They Gloss the Face",
          "bn": "চেহারা শব্দের ব্যাখ্যায় তাঁরা"
        },
        "p": [
          {
            "en": "Wajh, face, is said here of God, and on this the article reports only what the commentators consulted here say, without a position of its own. Al-Qurtubi glosses wajh rabbihi al-a'la as His good pleasure and what brings near to Him (mardatuhu wa ma yuqarribu minhu). Al-Baghawi, after saying the giver acts for the face of his Lord the Most High, adds: and seeking His pleasure (talab ridahu). The Muyassar keeps the word and sets the pleasure beside it: he seeks by that the face of his Lord the Most High, and His pleasure.",
            "bn": "ওয়াজহ, অর্থাৎ চেহারা, এখানে বলা হয়েছে আল্লাহ সম্পর্কে। এ বিষয়ে এ লেখা শুধু আনা তাফসীরগুলোর কথাই জানাবে, নিজের কোনো অবস্থান নেবে না। কুরতুবী ওয়াজহু রাব্বিহিল আ'লার ব্যাখ্যা দেন: তাঁর সন্তুষ্টি এবং যা তাঁর নিকটবর্তী করে (মারদাতুহু ওয়া মা ইউকাররিবু মিনহু)। বাগাভী প্রথমে বলেন, দাতা কাজটি করে তার সুমহান রবের চেহারার জন্য, তারপর যোগ করেন: আর তাঁর সন্তুষ্টি চেয়ে (তালাবু রিদাহু)। মুয়াসসার শব্দটি রেখে দিয়ে পাশে সন্তুষ্টি জুড়ে দেয়: এর মাধ্যমে সে চায় তার সুমহান রবের চেহারা আর তাঁর সন্তুষ্টি।"
          },
          {
            "en": "Ibn Kathir takes the phrase towards the Hereafter: hoping that the sight of Him will be granted to him in the abode to come, in the meadows of the Gardens. His English abridgement renders it as hoping to attain the blessing of seeing Him in the final abode in the Gardens of Paradise. Ma'arif al-Qur'an translates the phrase as seeking the Countenance of his Lord, and in the report it relates the giver says his only purpose is to seek the pleasure of Allah.",
            "bn": "ইবন কাসীর বাক্যাংশটিকে নিয়ে যান আখিরাতের দিকে: এই আশায় যে পরকালের ঘরে, জান্নাতের বাগিচায় তাঁর দর্শন তার ভাগ্যে জুটবে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: শেষ ঠিকানায়, জান্নাতে তাঁকে দেখার নিয়ামত পাওয়ার আশা। মাআরিফুল কুরআন বাক্যাংশটির অনুবাদ করে রবের চেহারা চাওয়া, আর সে যে বর্ণনা আনে তাতে দাতা বলেন, তাঁর একমাত্র উদ্দেশ্য আল্লাহর সন্তুষ্টি।"
          },
          {
            "en": "So the readings stand side by side: His pleasure and nearness to Him (al-Qurtubi), His pleasure set beside the word (al-Baghawi, the Muyassar), the hope of seeing Him in the Hereafter (Ibn Kathir). None of the texts consulted here argues against another, and this article does not rank them. What all of them share is the direction of the gift, away from what people can repay and towards God.",
            "bn": "তাহলে ব্যাখ্যাগুলো পাশাপাশি দাঁড়ায়: তাঁর সন্তুষ্টি ও তাঁর নৈকট্য (কুরতুবী), শব্দের পাশে তাঁর সন্তুষ্টি (বাগাভী, মুয়াসসার), আর আখিরাতে তাঁর দর্শনের আশা (ইবন কাসীর)। আনা তাফসীরগুলোর কোনোটিই অন্যটির বিরুদ্ধে যুক্তি দেয় না, আর এ লেখাও কোনোটিকে এগিয়ে রাখে না। সবার মধ্যে মিল একটাই, দানের দিক। মানুষ যা শোধ করতে পারে তা থেকে সরে, আল্লাহর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lord Who Is Most High",
          "bn": "যিনি সবার ঊর্ধ্বে, সেই রব"
        },
        "p": [
          {
            "en": "The last word, al-a'la, receives a gloss from al-Qurtubi alone among the commentators consulted. Under this verse he calls it a description of the Lord, who is deserving of the attributes of highness. Under 92:19, where he paraphrases the whole passage, he glosses it with al-muta'ali, the Exalted. The others pass over the word without a separate comment. In the verse it rests on rabbihi, his Lord: the giver turns from every person who might owe him or be owed by him to the Lord above them all.",
            "bn": "শেষ শব্দ আল-আ'লা। আনা মুফাসসিরদের মধ্যে কেবল কুরতুবী এর আলাদা ব্যাখ্যা দেন। এ আয়াতের আলোচনায় তিনি বলেন, এটি রবের বিশেষণ, যিনি উচ্চতার গুণাবলির হকদার। ৯২:১৯ আয়াতের আলোচনায় পুরো অংশের মর্ম বলতে গিয়ে তিনি এর অর্থ দেন আল-মুতাআলী, অর্থাৎ যিনি সমুন্নত। বাকিরা শব্দটির আলাদা কোনো ব্যাখ্যা দেন না। আয়াতে শব্দটি যুক্ত রাব্বিহী, তার রবের সঙ্গে। যে মানুষগুলো তার কাছে ঋণী হতে পারত, কিংবা যাদের কাছে সে ঋণী, তাদের সবাইকে ছেড়ে দাতা মুখ ফেরায় সবার ঊর্ধ্বে যিনি, তাঁর দিকে।"
          },
          {
            "en": "The verse then hands over to 92:21, which may be treated as its own entry and is named here only as context. As-Sa'di comments on the two verses together: this most God-fearing giver will be satisfied with what God gives him of kinds of honour and reward. The Muyassar says God will give him in Paradise what he will be pleased with, and al-Qurtubi, under 92:19, says he will be satisfied, that is, with the recompense. Read this way, the giver who wanted no return from people is promised a return, but from the Lord he sought.",
            "bn": "এরপর আয়াতটি পথ ছেড়ে দেয় ৯২:২১ আয়াতকে। সেটি আলাদা আলোচনার বিষয় হতে পারে, এখানে শুধু প্রেক্ষাপট হিসেবে নাম আসছে। সা'দী দুটি আয়াত একসঙ্গে ব্যাখ্যা করেন: আল্লাহ তাকে নানা রকম সম্মান ও প্রতিদান দেবেন, আর এই সবচেয়ে মুত্তাকী মানুষটি তাতেই সন্তুষ্ট হবে। মুয়াসসার বলে, আল্লাহ তাকে জান্নাতে এমন কিছু দেবেন যাতে সে খুশি হবে। কুরতুবী ৯২:১৯ আয়াতের আলোচনায় বলেন, সে সন্তুষ্ট হবে, অর্থাৎ প্রতিদান পেয়ে। এভাবে পড়লে, যে দাতা মানুষের কাছে কোনো বদলা চায়নি, তাকেও বদলার প্রতিশ্রুতি দেওয়া হচ্ছে। তবে তা আসবে সেই রবের কাছ থেকে, যাঁকে সে চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reports of an Occasion",
          "bn": "নাজিলের প্রেক্ষাপটের বর্ণনা"
        },
        "p": [
          {
            "en": "The sources link 92:17 to 92:21 to Abu Bakr and his releasing people from bondage. At-Tabari, under 92:19, gives a report through Qatada: it came down about Abu Bakr, who freed people without seeking from them recompense or thanks, six or seven, among them Bilal and 'Amir ibn Fuhayra. He gives another through 'Amir ibn 'Abd Allah from his father, that the verse came down about Abu Bakr. Al-Qurtubi, under the same verse, reports from 'Ata' and ad-Dahhak from Ibn 'Abbas that the idolaters tormented Bilal while he kept saying: One, One.",
            "bn": "সূত্রগুলো ৯২:১৭ থেকে ৯২:২১ পর্যন্ত আয়াতগুলোকে যুক্ত করে আবু বকর (রাঃ) এবং মানুষকে দাসত্বের বাঁধন থেকে তাঁর মুক্ত করার সঙ্গে। তাবারী ৯২:১৯ আয়াতের আলোচনায় কাতাদার সূত্রে একটি বর্ণনা আনেন: আয়াতটি আবু বকরকে নিয়ে নাজিল হয়। তিনি কিছু মানুষকে মুক্ত করেছিলেন, তাদের কাছে কোনো প্রতিদান বা কৃতজ্ঞতা চাননি। সংখ্যায় তাঁরা ৬ বা ৭ জন, তাঁদের মধ্যে বিলাল ও আমির ইবন ফুহাইরা। আমির ইবন আবদুল্লাহর সূত্রে তাঁর পিতা থেকে তিনি আরেকটি বর্ণনা আনেন যে আয়াতটি আবু বকরকে নিয়ে নাজিল হয়। কুরতুবী একই আয়াতের আলোচনায় আতা ও দাহহাকের সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন: মুশরিকরা বিলালকে নির্যাতন করত, আর তিনি বলতে থাকতেন: আহাদ, আহাদ।"
          },
          {
            "en": "In al-Qurtubi's account the Prophet ﷺ passed by and told Abu Bakr that Bilal was being tormented for God's sake. Abu Bakr bought him from Umayya ibn Khalaf with a ratl of gold and freed him. The idolaters said he had done it only for some favour Bilal had once done him, and 92:19 came down. Al-Baghawi, under 92:18, says the giver is Abu Bakr in the view of all, and relates from Ibn al-Zubayr that Abu Bakr used to buy the weak and free them. His father asked why he did not buy men who could protect him, and 92:17 to the end of the surah came down.",
            "bn": "কুরতুবীর বর্ণনায় নবী ﷺ সেখান দিয়ে যাচ্ছিলেন, আর তিনি আবু বকরকে জানালেন, আল্লাহর পথে থাকার কারণে বিলালকে কষ্ট দেওয়া হচ্ছে। আবু বকর এক রতল সোনা দিয়ে উমাইয়া ইবন খালাফের কাছ থেকে তাঁকে কিনে মুক্ত করে দিলেন। মুশরিকরা বলল, বিলাল কোনো একসময় তাঁর কোনো উপকার করেছিলেন, তারই শোধ দিতে এ কাজ। তখন ৯২:১৯ আয়াত নাজিল হয়। বাগাভী ৯২:১৮ আয়াতের আলোচনায় বলেন, সবার মতেই এই দাতা আবু বকর। তিনি ইবনুয যুবাইর থেকে বর্ণনা করেন, আবু বকর দুর্বল মানুষদের কিনে মুক্ত করে দিতেন। তাঁর পিতা জানতে চাইলেন, যারা তাঁকে রক্ষা করতে পারবে এমন লোকদের তিনি কেন কেনেন না। তখন ৯২:১৭ থেকে সূরার শেষ পর্যন্ত নাজিল হয়।"
          },
          {
            "en": "Al-Baghawi then relates, from Muhammad ibn Ishaq, that Bilal was pinned under a great rock on the hot ground of Makkah, and that Abu Bakr freed him and, before the emigration, six others with him, among them 'Amir ibn Fuhayra, Zinnira, and an-Nahdiyya and her daughter. Ma'arif al-Qur'an cites the Mustadrak of al-Hakim through Mazhari for the father's question, here named as Abu Quhafa, and the reply: my only purpose in freeing them is to seek the pleasure of Allah. None of these sources gives a grading for any of these reports.",
            "bn": "এরপর বাগাভী মুহাম্মাদ ইবন ইসহাক থেকে বর্ণনা করেন, মক্কার উত্তপ্ত মাটিতে বিলালের বুকে বিরাট পাথর চাপিয়ে রাখা হতো। আবু বকর তাঁকে মুক্ত করেন, আর হিজরতের আগে তাঁর সঙ্গে আরও ৬ জনকে, তাঁদের মধ্যে আমির ইবন ফুহাইরা, যিন্নীরা, আর নাহদিয়্যা ও তাঁর মেয়ে। মাআরিফুল কুরআন মাযহারীর মাধ্যমে হাকিমের মুস্তাদরাক থেকে পিতার সেই প্রশ্ন উদ্ধৃত করে। সেখানে পিতার নাম আবু কুহাফা, আর জবাব ছিল: তাদের মুক্ত করার পেছনে আমার একমাত্র উদ্দেশ্য আল্লাহর সন্তুষ্টি। এই বর্ণনাগুলোর কোনোটির মান এসব সূত্রের কোনোটিই উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wording Wider Than Its Occasion",
          "bn": "ঘটনার চেয়ে প্রশস্ত শব্দ"
        },
        "p": [
          {
            "en": "On their standing, the sources speak plainly. At-Tabari gives his reports with chains and no verdict on them. Al-Qurtubi names Ibn 'Abbas through 'Ata' and ad-Dahhak without a full chain, and brings a second version only with the words it was said, in which the verse that came down was 92:4, your strivings are diverse. Sa'id ibn al-Musayyib's version, in both al-Qurtubi and al-Baghawi, opens with: it reached me. Ma'arif states that it is confirmed the verses came down about Abu Bakr, and al-Baghawi that all agree. These are their statements, reported as theirs.",
            "bn": "বর্ণনাগুলোর মান নিয়ে সূত্রগুলো যা বলে, তা স্পষ্ট। তাবারী সনদসহ বর্ণনা আনেন, কিন্তু সেগুলোর মান নিয়ে কোনো রায় দেন না। কুরতুবী আতা ও দাহহাকের মাধ্যমে ইবন আব্বাসের নাম নেন, পূর্ণ সনদ দেন না। দ্বিতীয় একটি ভাষ্য তিনি আনেন শুধু 'বলা হয়' শব্দে, যেখানে নাজিল হওয়া আয়াত ৯২:৪, তোমাদের চেষ্টা নানামুখী। সাঈদ ইবনুল মুসাইয়্যিবের ভাষ্য কুরতুবী ও বাগাভী দুজনের কাছেই শুরু হয় এভাবে: আমার কাছে খবর পৌঁছেছে। মাআরিফুল কুরআন বলে, আয়াতগুলো আবু বকরকে নিয়ে নাজিল হওয়া প্রমাণিত। বাগাভী বলেন, এ বিষয়ে সবাই একমত। এগুলো তাঁদের কথা, তাঁদের নামেই জানানো হলো।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement, notes that many scholars of tafsir say these verses came down about Abu Bakr, and that some even speak of a consensus. His own point is that Abu Bakr is included in their meaning, for the wording of these verses is general. The verse names no one. It describes a giver, and whoever gives in the way it describes stands under it. The article on 92:4 takes up the surah's contrast between kinds of striving.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, অনেক মুফাসসির বলেছেন আয়াতগুলো আবু বকরকে নিয়ে নাজিল হয়, কেউ কেউ এ নিয়ে ঐকমত্যের কথাও বলেছেন। তাঁর নিজের বক্তব্য হলো, আবু বকর এ আয়াতগুলোর অর্থের মধ্যে শামিল, কারণ আয়াতগুলোর ভাষা সাধারণ। আয়াতটি কারও নাম নেয় না। সে একজন দাতার বর্ণনা দেয়, আর যে-ই সেভাবে দান করে, সে-ই এর আওতায় আসে। ৯২:৪ আয়াতের লেখাটি সূরার সেই বৈপরীত্য নিয়ে কথা বলে, মানুষের চেষ্টার ভিন্ন ভিন্ন দিক নিয়ে।"
          },
          {
            "en": "The reports name Umayya ibn Khalaf as Bilal's tormentor and the idolaters of Makkah as those who mocked the gift. They describe what the sources describe and license nothing against any living person or community. Their weight, as the tafsirs tell it, falls on release: people held in bondage and tormented for their faith were set free. As for hadith, no tafsir consulted here attaches one to the wording of this verse. Ibn Kathir closes the surah with a hadith from the Two Sahihs on spending a pair in God's way; Bukhari 1897 carries it at length, so it is not quoted here.",
            "bn": "বর্ণনাগুলোতে বিলালের নির্যাতনকারী হিসেবে উমাইয়া ইবন খালাফের নাম আছে, আর দানটি নিয়ে বিদ্রূপকারী হিসেবে মক্কার মুশরিকদের কথা আছে। সূত্রগুলো যা বর্ণনা করে, এগুলো কেবল সেটুকুই বলে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। তাফসীরগুলোর বয়ানে এসব বর্ণনার জোর মুক্তির উপর: দাসত্বে বাঁধা, ঈমানের কারণে নির্যাতিত মানুষগুলো স্বাধীন হলেন। হাদিসের বেলায়, আনা কোনো তাফসীর এ আয়াতের শব্দের সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীর সূরার শেষে দুই সহীহ গ্রন্থ, বুখারী ও মুসলিমের একটি হাদিস আনেন, আল্লাহর পথে জোড়া দান করা নিয়ে। বুখারী ১৮৯৭ নম্বরে হাদিসটি দীর্ঘ আকারে আছে, তাই এখানে উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift With No Invoice",
          "bn": "বিনিময়ের রসিদহীন দান"
        },
        "p": [
          {
            "en": "Set side by side, the commentators trace a clear sequence. 92:19 rules out giving as repayment; 92:20 names the only motive that survives; 92:21 promises that the motive will not go unanswered. The verse does not ask a believer to stop being grateful to people, or to refuse kindness from them. It asks what a gift is aimed at. Al-Baghawi's gloss is a useful test: a gift made as requital for a hand someone once held out is one thing; a gift made for the face of the Lord is another.",
            "bn": "পাশাপাশি রাখলে মুফাসসিরদের কথায় একটা স্পষ্ট ধারা দেখা যায়। ৯২:১৯ শোধ হিসেবে দেওয়াকে বাতিল করে। ৯২:২০ জানায় কোন উদ্দেশ্যটি টিকে থাকে। ৯২:২১ প্রতিশ্রুতি দেয়, সে উদ্দেশ্য জবাব ছাড়া থাকবে না। মানুষের প্রতি কৃতজ্ঞতা ছেড়ে দিতে, কিংবা তাদের ভালো ব্যবহার ফিরিয়ে দিতে আয়াতটি বলে না। সে জানতে চায়, দানের লক্ষ্য কী। বাগাভীর ব্যাখ্যা এখানে কাজের এক মাপকাঠি। কেউ একদিন উপকারের হাত বাড়িয়েছিল বলে তার বদলা দেওয়া এক জিনিস। আর রবের চেহারার জন্য দেওয়া সম্পূর্ণ আরেক জিনিস।"
          },
          {
            "en": "The verse holds up the pure form of giving, so that each of us can look at his own. A practical reading: before giving, notice who you expect to remember it. After giving, notice what you feel when no one thanks you. If the disappointment is sharp, part of the gift was aimed at people. The five words offer a direction rather than a rebuke: turn the seeking, ibtigha', away from what anyone can repay, towards the Lord Most High; the next verse promises that such a giver will be satisfied.",
            "bn": "আয়াতটি দানের খাঁটি রূপটা সামনে তুলে ধরে, যাতে প্রত্যেকে নিজের দানটা দেখে নিতে পারে। কাজের কথা হলো: দেওয়ার আগে খেয়াল করুন, আপনি আশা করছেন কে এটা মনে রাখবে। দেওয়ার পরে খেয়াল করুন, কেউ ধন্যবাদ না দিলে মনে কী হয়। কষ্টটা তীব্র হলে বুঝবেন, দানের একটা অংশের লক্ষ্য ছিল মানুষ। পাঁচটি শব্দ ভর্ৎসনা নয়, দিক দেখায়। চাওয়াটা, মানে ইবতিগা, ফিরিয়ে নিন মানুষ যা শোধ করতে পারে তা থেকে, সুমহান রবের দিকে। পরের আয়াতের প্রতিশ্রুতি, এমন দাতা সন্তুষ্ট হবে।"
          }
        ]
      }
    ]
  },
  "92:21": {
    "sections": [
      {
        "h": {
          "en": "A Promise to Finish On",
          "bn": "ওয়াদা দিয়ে শেষ"
        },
        "p": [
          {
            "en": "Wa-la-sawfa yarda: and surely he will be pleased. Two Arabic words close the surah. Behind them stand two portraits: the most wretched one, who denied and turned away (92:15, 92:16), and the most God-fearing one, kept far from the Fire (92:17), who gives his wealth to be purified (92:18), repays no one's favour by it (92:19), and seeks only the face of his Lord (92:20). The last three of these have reflections of their own. This one stays with the promise: who will be pleased, with what, and when.",
            "bn": "ওয়ালাসাওফা ইয়ারদা: আর অবশ্যই সে সন্তুষ্ট হবে। দুটি আরবি শব্দে সূরাটি শেষ। এর আগে আঁকা হয়েছে দুজন মানুষের ছবি। একজন চরম হতভাগা, যে অস্বীকার করেছে আর মুখ ফিরিয়ে নিয়েছে (৯২:১৫, ৯২:১৬)। অন্যজন সবচেয়ে আল্লাহভীরু, যাকে আগুন থেকে দূরে রাখা হবে (৯২:১৭)। সে পবিত্র হতে সম্পদ দেয় (৯২:১৮), তা দিয়ে কারও অনুগ্রহ শোধ করে না (৯২:১৯), চায় শুধু তার রবের চেহারা (৯২:২০)। শেষ তিনটি আয়াতের আলাদা আলোচনা আছে। এখানে কথা শুধু ওয়াদাটি নিয়ে: কে সন্তুষ্ট হবে, কী পেয়ে, আর কবে।"
          },
          {
            "en": "Ibn 'Ashur explains why the surah does not stop sooner. What 92:17 told us, he says, is only that this person is saved from the punishment of the Fire. Its place called for no more than that, since it was set against 92:15, where none but the most wretched enters. So the picture is completed here with the good things made ready for him. To be spared, we may add, is not yet to be pleased. 92:17 is also two words in Arabic: there we hear what he is kept from, and here what he is brought to.",
            "bn": "সূরাটি আরও আগে থামেনি কেন, ইবন আশুর তা বুঝিয়ে বলেন। তাঁর কথায়, ৯২:১৭ আয়াত থেকে শুধু এটুকু জানা গিয়েছিল যে এই মানুষটি আগুনের আযাব থেকে বেঁচে যাবে। সেখানে এর বেশি বলার জায়গাও ছিল না, কারণ কথাটা দাঁড়িয়েছিল ৯২:১৫ আয়াতের মুখোমুখি, যেখানে চরম হতভাগা ছাড়া কেউ ঢোকে না। তাই তার জন্য যেসব কল্যাণ তৈরি আছে, তার উল্লেখ করে ছবিটা এখানে পূর্ণ করা হলো। আমরা যোগ করতে পারি, শুধু বেঁচে গেলেই তো সন্তুষ্ট হওয়া হয় না। ৯২:১৭ আয়াতও আরবিতে দুই শব্দের। সেখানে শোনা যায় তাকে কী থেকে দূরে রাখা হবে, আর এখানে সে কী পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Sure, and How Soon",
          "bn": "কতটা নিশ্চিত, কত দূরে"
        },
        "p": [
          {
            "en": "Before the pleasure comes one small joined word, wa-la-sawfa. Its la is explained in two ways. Ash-Shawkani takes it as preparing for an oath: by Allah, he will surely be pleased. Al-Alusi likewise calls the sentence the answer to an oath left unspoken. Ibn 'Ashur calls it the la of beginning, which is there to stress what follows. They differ over whether an oath lies hidden in it. If it does, a surah that opened by swearing also closes that way, though that remark is ours.",
            "bn": "সন্তুষ্টির কথা আসার আগে আছে জোড়া লাগানো ছোট একটি শব্দ, ওয়ালাসাওফা। এর 'লা' অংশটির ব্যাখ্যা দুই রকম। শাওকানীর মতে এটি কসমের ভূমিকা: আল্লাহর কসম, সে অবশ্যই সন্তুষ্ট হবে। আলূসীও বাক্যটিকে বলেন একটি না-বলা কসমের জবাব। ইবন আশুর একে বলেন বাক্য শুরুর 'লা', যার কাজ পরের কথায় জোর দেওয়া। তাঁদের মতভেদ এখানে: ভেতরে কোনো কসম লুকিয়ে আছে কি না। থাকলে বলতে হয়, যে সূরা কসম দিয়ে শুরু, তার শেষও কসমে। অবশ্য এ মন্তব্য আমাদের।"
          },
          {
            "en": "Sawfa points ahead. For Ibn 'Ashur it makes the promise certain in time to come, as when Ya'qub (AS) tells his sons in 12:98 that he will ask his Lord to forgive them; and Ibn 'Ashur hears in it a pleasure that keeps on through the long ages of the future. Al-Biqa'i hears both the certainty and the wait. It is a promise that cannot be broken, he says, and it is kept after a time of lowliness, which is what this particle of delay hints at.",
            "bn": "সাওফা শব্দটি সামনের দিকে আঙুল তোলে। ইবন আশুরের কথায়, এটি ভবিষ্যতের ওয়াদাকে নিশ্চিত করে। যেমন ১২:৯৮ আয়াতে ইয়াকুব (আঃ) ছেলেদের বলেন, তিনি তাদের জন্য রবের কাছে মাফ চাইবেন। শব্দটিতে ইবন আশুর এমন এক সন্তুষ্টিও শোনেন, যা ভবিষ্যতের দীর্ঘ কাল জুড়ে চলতেই থাকে। বিকাঈ শোনেন নিশ্চয়তা আর অপেক্ষা দুটোই। তিনি বলেন, এ ওয়াদার কোনো খেলাপ নেই। তবে তা পূরণ হবে কিছুকাল নত অবস্থায় থাকার পরে, আর দেরি বোঝানো এই শব্দটিই সেদিকে ইশারা করে।"
          },
          {
            "en": "So the word tells a giver two things at once: this is sure, and this is not yet. It does not promise an easy life here; several commentaries place the pleasure in the Hereafter or in the Garden. Between the gift and the pleasure lies a stretch of ordinary days in which there may be nothing to show for it. A day with no visible return is no sign that the gift was lost. That last thought is our own, drawn from the two readings above.",
            "bn": "তাহলে শব্দটি দাতাকে একসঙ্গে দুটি কথা জানায়: এটা নিশ্চিত, আর এটা এখনই নয়। দুনিয়ার জীবন সহজ হবে, এমন ওয়াদা এতে নেই। কয়েকটি তাফসীরে এই সন্তুষ্টির জায়গা আখিরাত বা জান্নাত। দান আর সন্তুষ্টির মাঝখানে পড়ে থাকে সাধারণ অনেকগুলো দিন, যখন দেখানোর মতো হয়তো কিছুই হাতে থাকবে না। কোনো একটা দিন চোখে পড়ার মতো প্রতিদান ছাড়া কেটে গেলে ধরে নেওয়ার কারণ নেই যে দানটা হারিয়ে গেছে। শেষের এই ভাবনাটুকু আমাদের, উপরের দুটি ব্যাখ্যা থেকে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Kept for Him",
          "bn": "তার জন্য যা জমা ছিল"
        },
        "p": [
          {
            "en": "Most of the commentators read here take the one who is pleased to be the giver himself. At-Tabari puts it in one sentence: this man, who gives his wealth in the rights of Allah and purifies himself, will be pleased with what Allah rewards him with in the Hereafter, in exchange for what he gave in this world in His path, when he meets his Lord. In 92:19 he looked for no return from people. A return was there all the same, and it was with his Lord.",
            "bn": "এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের বেশির ভাগের মতে যে সন্তুষ্ট হবে সে দাতা নিজেই। তাবারী একটি বাক্যে বলেন: যে মানুষ আল্লাহর হক আদায়ে সম্পদ দেয় আর পবিত্র হয়, সে তার রবের সঙ্গে দেখা হওয়ার সময় সন্তুষ্ট হবে। দুনিয়ায় আল্লাহর পথে সে যা দিয়েছিল, তার বদলে আখিরাতে আল্লাহ যে প্রতিদান দেবেন, তা পেয়েই এই সন্তুষ্টি। ৯২:১৯ আয়াতে সে মানুষের কাছে কোনো প্রতিদান খোঁজেনি। প্রতিদান তবু ছিল, আর তা ছিল তার রবের কাছে।"
          },
          {
            "en": "Others say more about the reward. Al-Baghawi names the Garden and honour, given in the Hereafter as recompense for what he did. As-Sa'di speaks of many kinds of honours and rewards. Al-Qurtubi says Allah will give him in the Garden what pleases him, because He gives him many times over what he spent. Az-Zamakhshari calls it the promise of a reward that will please him and cool his eye. Ibn Kathir leaves the gift unnamed and says only that whoever has these qualities will be pleased.",
            "bn": "প্রতিদানটি কেমন, অন্যরা তা আরেকটু খুলে বলেন। বাগাভী বলেন জান্নাত ও সম্মানের কথা, যা আখিরাতে তার কাজের প্রতিদান হিসেবে দেওয়া হবে। সা'দী বলেন নানা রকমের সম্মান ও সওয়াবের কথা। কুরতুবীর মতে আল্লাহ জান্নাতে তাকে খুশি হওয়ার মতো জিনিস দেবেন, কারণ সে যা খরচ করেছে তিনি তাকে দেবেন তার বহু গুণ। যামাখশারীর ভাষায় এ এমন সওয়াবের ওয়াদা, যা তাকে সন্তুষ্ট করবে আর তার চোখ জুড়াবে। ইবন কাসীর পুরস্কারের নাম নেন না। শুধু বলেন, এসব গুণ যার মধ্যে আছে সে সন্তুষ্ট হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Pleased One Is Allah",
          "bn": "যদি সন্তুষ্টি হয় আল্লাহর"
        },
        "p": [
          {
            "en": "The verb yarda carries its subject inside itself and names nobody. Ar-Razi first gives the reading above, that Allah will please him in the Hereafter with His reward. Then he adds, in my view there is another way to take it. The man spent only in search of Allah's good pleasure, and Allah will surely be pleased with him. Ar-Razi holds this to be greater than the first, and gives his reason: that Allah is pleased with His servant is more perfect for the servant than his own being pleased with his Lord.",
            "bn": "ইয়ারদা ক্রিয়াটির কর্তা তার ভেতরেই থাকে, আলাদা করে কারও নাম বলা নেই। রাযী প্রথমে উপরের ব্যাখ্যাটিই দেন: আল্লাহ আখিরাতে তাঁর প্রতিদান দিয়ে তাকে সন্তুষ্ট করবেন। তারপর বলেন, আমার মতে এর আরেকটি দিক আছে। মানুষটি খরচ করেছে কেবল আল্লাহর সন্তুষ্টির খোঁজে, আর আল্লাহ অবশ্যই তার উপর সন্তুষ্ট হবেন। রাযীর কাছে এটি প্রথমটির চেয়ে বড়। কারণটাও তিনি বলেন: বান্দা তার রবের উপর সন্তুষ্ট, এর চেয়ে আল্লাহ তাঁর বান্দার উপর সন্তুষ্ট, এটাই বান্দার জন্য বেশি পূর্ণতার।"
          },
          {
            "en": "Both have to come about, he concludes, as Allah says in 89:28: well pleased, and well pleasing. That pair of words has its own place in the reflection on 89:27 to 89:30. On 92:20 several commentators speak of seeking His pleasure, and Ibn Kathir of the hope of seeing Him. On ar-Razi's reading, the pleasure the giver sought there is what he is promised here.",
            "bn": "রাযীর শেষ কথা, দুটোই ঘটতে হবে, যেমন আল্লাহ ৮৯:২৮ আয়াতে বলেছেন: সন্তুষ্ট হয়ে, সন্তোষভাজন হয়ে। এ দুটি শব্দের আলোচনা আছে ৮৯:২৭ থেকে ৮৯:৩০ আয়াতের আলোচনায়। ৯২:২০ আয়াতে কয়েকজন তাফসীরকার তাঁর সন্তুষ্টি খোঁজার কথা বলেন, আর ইবন কাসীর বলেন তাঁকে দেখতে পাওয়ার আশার কথা। রাযীর ব্যাখ্যা ধরলে দাতা সেখানে যে সন্তুষ্টি খুঁজেছিল, এখানে তাকে তারই ওয়াদা দেওয়া হচ্ছে।"
          },
          {
            "en": "Al-Alusi quotes this from ar-Razi and prefers the other side. The pronoun goes back to the most God-fearing one, he says, since he is the one being spoken of, and the first reading is the apparent one. As for what ar-Razi drew from 89:28, al-Alusi does not think it is the only way to take that verse. So the two views remain, most of the commentators reading it of the giver, and no side is taken here. On neither view does he go away with nothing.",
            "bn": "আলূসী রাযীর এ কথা উদ্ধৃত করে অন্য দিকটাকেই এগিয়ে রাখেন। তাঁর মতে সর্বনামটি ফিরে যায় সবচেয়ে আল্লাহভীরু মানুষটির দিকে, কারণ কথা হচ্ছে তাকে নিয়েই, আর প্রথম ব্যাখ্যাটিই বাহ্যত স্পষ্ট। রাযী ৮৯:২৮ আয়াত থেকে যা টেনেছেন, আলূসীর মতে সেটাই ওই আয়াতের একমাত্র অর্থ নয়। তাই দুটি মতই রইল। বেশির ভাগ তাফসীরকার কথাটা দাতার বলেই ধরেন, আর এ লেখা কোনো পক্ষ নিচ্ছে না। কোনো মতেই দাতা খালি হাতে ফেরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty, or a Contented Heart",
          "bn": "প্রাচুর্য, নাকি তৃপ্ত মন"
        },
        "p": [
          {
            "en": "Al-Mawardi asks something else: what is it that makes him pleased? The verse, he says, may carry two answers. In the first, he is pleased with what he has been given because it is so ample. In the second, he is pleased with it because of his own contentment, qana'a; and al-Mawardi adds the reason, that a person who is content without being given anything is the more obedient to Allah. He names no one for either answer and does not choose.",
            "bn": "মাওয়ার্দীর প্রশ্নটা অন্য: কীসের কারণে সে সন্তুষ্ট হবে? তিনি বলেন, আয়াতটিতে দুটি উত্তরের সম্ভাবনা আছে। প্রথমটিতে, তাকে যা দেওয়া হয়েছে তা এত প্রচুর বলে সে খুশি। দ্বিতীয়টিতে সে খুশি তার নিজের কানাআতের কারণে, মানে অল্পে তুষ্ট থাকার গুণে। এর কারণও মাওয়ার্দী জানান: কিছু না পেয়েও যে তুষ্ট থাকে, সে আল্লাহর বেশি অনুগত। কোনো উত্তরের পাশেই তিনি কারও নাম দেননি, দুটির মধ্যে কোনোটি বেছেও নেননি।"
          },
          {
            "en": "The first answer looks at the gift, the second at the person who receives it. Two people can be handed the same thing, and only one of them is satisfied. This giver, we may add, has had some practice. He let go of wealth and asked no one for anything back, and whoever can do that has already begun to loosen the link between having and being happy. On the second answer, then, being pleased can be learned here, a little at a time.",
            "bn": "প্রথম উত্তরের নজর দানের দিকে, দ্বিতীয়টির নজর যে পাচ্ছে তার দিকে। দুজনের হাতে একই জিনিস দিলেও অনেক সময় খুশি হয় শুধু একজন। আমাদের মনে হয়, এই দাতার কিছুটা অভ্যাস আগেই হয়ে গেছে। সে সম্পদ ছেড়েছে, কারও কাছে কিছু ফেরতও চায়নি। যে এটা পারে, 'হাতে থাকলে তবেই সুখ' এই বাঁধন তার ভেতরে আলগা হতে শুরু করেছে। তাই দ্বিতীয় উত্তরটি ধরলে সন্তুষ্ট হতে এখানে থেকেই একটু একটু করে শেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Without a List",
          "bn": "যে দানের তালিকা নেই"
        },
        "p": [
          {
            "en": "What exactly will please him? The verse gives no list. Ibn 'Ashur counts the sentence among the jawami' al-kalim, few words that gather much, because everything that people could wish for comes in under it. Al-Alusi calls it a generous promise that he will reach all he is seeking, in the most complete and beautiful way, since only then does being pleased truly come about. As we read it, this promise is measured by the person being pleased, and not by a number of things.",
            "bn": "ঠিক কী পেয়ে সে সন্তুষ্ট হবে? আয়াতে কোনো তালিকা নেই। ইবন আশুর বাক্যটিকে জাওয়ামিউল কালিমের মধ্যে ধরেন, মানে অল্প কথায় অনেক অর্থ। কারণ মানুষ যা কিছু চাইতে পারে, সবই এর ভেতরে পড়ে। আলূসীর ভাষায় এ এক উদার ওয়াদা: সে যা চায় তার সবটুকুই পাবে, সবচেয়ে পূর্ণ ও সুন্দরভাবে, কারণ সন্তুষ্টি সত্যি সত্যি আসে তখনই। আমরা যেভাবে পড়ি, এ ওয়াদার মাপ জিনিসের সংখ্যায় নয়, মানুষটির সন্তুষ্ট হওয়ায়।"
          },
          {
            "en": "The next surah opens a promise with the same word, this time to the Prophet ﷺ: your Lord will give you, and you will be pleased (93:5). Ar-Razi sets the two verses side by side. What was promised to him there is followed in the reflection on 93:3 to 93:5, and his rank is his own. As we read it, only the shape of the promise is shared. There the Giver is named, and here the verb stands by itself, which is part of why the question of who is pleased could be asked at all.",
            "bn": "পরের সূরায় একই শব্দে আরেকটি ওয়াদা শুরু হয়, এবার নবী ﷺ-এর জন্য: আপনার রব আপনাকে দেবেন, আর আপনি সন্তুষ্ট হবেন (৯৩:৫)। রাযী আয়াত দুটিকে পাশাপাশি রাখেন। সেখানে নবীজি ﷺ-কে কীসের ওয়াদা দেওয়া হয়েছিল, তা আছে ৯৩:৩ থেকে ৯৩:৫ আয়াতের আলোচনায়। তাঁর মর্যাদা তাঁরই। আমরা যেভাবে পড়ি, মিলটা শুধু ওয়াদার গড়নে। সেখানে দাতা হিসেবে রবের নাম আছে, এখানে ক্রিয়াটি একা দাঁড়িয়ে। কে সন্তুষ্ট হবেন, সে প্রশ্ন যে তোলা গেছে, তার একটা কারণ এটাই।"
          },
          {
            "en": "A general narration, not tied to this verse, is in Sahih al-Bukhari (6549), from Abu Sa'id al-Khudri (RA): the Prophet ﷺ tells that Allah will ask the people of Paradise whether they are pleased, and will then give them something better than what they have, His own pleasure. Its wording is in the reflection on 43:68. It does not decide between ar-Razi and al-Alusi, but, as we read it, both kinds of pleasure stand in one scene: people pleased with what they were given, and Allah pleased with them.",
            "bn": "সাধারণ একটি বর্ণনা আছে সহীহ বুখারীতে (৬৫৪৯), আবু সাঈদ খুদরী (রাঃ) থেকে, যা এ আয়াতের সঙ্গে বাঁধা নয়। নবী ﷺ জানান, আল্লাহ জান্নাতবাসীদের জিজ্ঞেস করবেন তারা সন্তুষ্ট কি না। তারপর তারা যা পেয়েছে তার চেয়েও উত্তম একটি জিনিস দেবেন, তাঁর নিজের সন্তুষ্টি। পুরো বর্ণনাটি আছে ৪৩:৬৮ আয়াতের আলোচনায়। রাযী আর আলূসীর মতভেদ এতে মেটে না, তবে আমরা যেভাবে পড়ি, একই দৃশ্যে দুই রকম সন্তুষ্টিই আছে: মানুষ যা পেয়েছে তাতে সন্তুষ্ট, আর আল্লাহ তাদের উপর সন্তুষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question From Bilal",
          "bn": "বিলালের একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Most hold that the surah came down about Abu Bakr (RA), al-Qurtubi says under this verse. He also relays, from 'Ata' through ath-Tha'labi, another account, about Abu d-Dahdah (RA) and a palm tree. He grades none of these reports. The freeing of Bilal (RA) and others is told in the reflections on 92:20 and 92:7. Ma'arif al-Qur'an, which calls the link with Abu Bakr (RA) confirmed, draws out what it means for this last verse: splendid news and an honour, given to him while he was still in this world.",
            "bn": "কুরতুবী এ আয়াতের নিচে বলেন, বেশির ভাগের মতে সূরাটি নাযিল হয়েছে আবু বকর (রাঃ)-কে নিয়ে। সা'লাবীর মাধ্যমে আতা থেকে তিনি আরেকটি বর্ণনাও আনেন, আবুদ দাহদাহ (রাঃ) আর একটি খেজুরগাছ নিয়ে। এসব বর্ণনার কোনোটিরই মান তিনি জানাননি। বিলাল (রাঃ) ও অন্যদের মুক্ত করার কাহিনি আছে ৯২:২০ আর ৯২:৭ আয়াতের আলোচনায়। মাআরিফুল কুরআনের মতে আবু বকর (রাঃ)-এর সঙ্গে এ সম্পর্ক প্রমাণিত। এই শেষ আয়াতের জন্য তার মানে কী, তা-ও সেখানে আছে: তাঁর জন্য এ ছিল বিরাট সুসংবাদ আর এক সম্মান, যা দুনিয়ায় থাকতেই তাঁকে দেওয়া হয়েছে।"
          },
          {
            "en": "Al-Qurtubi also lets Bilal (RA) speak. When Abu Bakr (RA) bought him, to rescue him from torment as al-Biqa'i relays, Bilal asked whether it was for Abu Bakr's own work or for Allah's. For Allah's, came the answer. Then leave me to Allah's work, he said, and he was freed. Close to this is a report in Sahih al-Bukhari (3755), from Qays, which does not mention the surah or say when the words were spoken: Bilal said to Abu Bakr, \"If you have bought me for yourself then keep me (for yourself), but if you have bought me for Allah's Sake, then leave me for Allah's Work.\"",
            "bn": "কুরতুবী বিলাল (রাঃ)-এর মুখের কথাও আনেন। বিকাঈর বর্ণনায়, আবু বকর (রাঃ) তাঁকে কিনেছিলেন নির্যাতন থেকে উদ্ধার করতে। কুরতুবী জানান, বিলাল জানতে চাইলেন, কেনাটা কি আবু বকরের নিজের কাজের জন্য, নাকি আল্লাহর কাজের জন্য? উত্তর এল, আল্লাহর কাজের জন্য। তিনি বললেন, তবে আমাকে আল্লাহর কাজের জন্য ছেড়ে দিন। তারপর তিনি মুক্ত হলেন। এর কাছাকাছি একটি বর্ণনা আছে সহীহ বুখারীতে (৩৭৫৫), কায়স থেকে। তাতে সূরাটির উল্লেখ নেই, কথাটা কখন বলা হয়েছিল তা-ও নেই। বিলাল আবু বকরকে বললেন, \"আপনি যদি আমাকে নিজের জন্যই কিনে থাকেন, তবে আমাকে রেখে দিন। আর যদি আল্লাহর জন্যই কিনে থাকেন, তবে আমাকে আল্লাহর কাজের জন্য ছেড়ে দিন।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "As we read it, he speaks as a man with his own work to do for Allah, and his question tests a gift from the receiver's side. If it was for Allah, the receiver is free. No one can demand that he stay near, or serve, or keep saying thank you. A giver who waits for his Lord to please him, or to be pleased with him, has no need to collect that pleasure from the person he helped. The life of Bilal (RA) is told among the Companions, and how 'Umar (RA) later spoke of these two men in the reflection on 46:11.",
            "bn": "আমাদের চোখে, তিনি কথা বলছেন এমন একজন মানুষ হিসেবে, আল্লাহর জন্য যাঁর নিজের কাজ আছে। তাঁর প্রশ্ন দানকে যাচাই করে যে পেয়েছে তার দিক থেকে। দান যদি আল্লাহর জন্য হয়, তবে যে পেল সে মুক্ত। সে কাছে থাকুক, সেবা করুক, বারবার ধন্যবাদ দিক, এমন দাবি কেউ করতে পারে না। যে দাতা অপেক্ষায় আছে তার রব তাকে সন্তুষ্ট করবেন, কিংবা তার উপর সন্তুষ্ট হবেন, সাহায্য পাওয়া মানুষটির কাছ থেকে সেই সন্তুষ্টি আদায় করার দরকার তার নেই। বিলাল (রাঃ)-এর জীবনের কথা আছে সাহাবীদের অংশে। উমর (রাঃ) পরে এই দুজনকে নিয়ে কী বলতেন, তা আছে ৪৬:১১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Open to Any Such Giver",
          "bn": "এমন যে কোনো দাতার জন্য"
        },
        "p": [
          {
            "en": "The promise does not stop with one man. Ibn Kathir says Abu Bakr (RA) is certainly included and has the best claim in the community to these verses, but their wording is general. The Jalalayn says the verse takes in whoever does as he did. What it is tied to is a set of qualities, and only Allah knows in whom they are true. So it gives no one leave to declare which living person is the pleased one and which the wretched, and it licenses nothing against any living person or community.",
            "bn": "ওয়াদাটি একজন মানুষে এসে থেমে যায় না। ইবন কাসীর বলেন, আবু বকর (রাঃ) নিঃসন্দেহে এর মধ্যে আছেন, উম্মতের মধ্যে এসব আয়াতের সবচেয়ে বড় হকদারও তিনি, তবে শব্দগুলো সবার জন্য খোলা। জালালাইন বলে, তাঁর মতো কাজ যে করবে, আয়াতটি তাকেও শামিল করে। ওয়াদাটি বাঁধা কিছু গুণের সঙ্গে, আর সেগুলো কার মধ্যে সত্যি আছে তা জানেন কেবল আল্লাহ। তাই জীবিত কোন মানুষ সন্তুষ্টদের একজন আর কে হতভাগা, তা ঘোষণা করার অনুমতি এ আয়াত কাউকে দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধেও কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "Al-Biqa'i notices that the end of the surah returns to its beginning. 92:4 said that people's strivings are diverse, and now this giver's striving stands as far as can be from that of the most wretched one. A practice of our own for this week: give something, which need not be money (see 92:5), to a person who cannot thank you, or who will never know it was you. When the wish to be thanked rises, answer it with the two words of this verse. Then ask Allah for both things, that He be pleased with you and that He make you pleased.",
            "bn": "বিকাঈ খেয়াল করেন, সূরার শেষটা ফিরে আসে তার শুরুতে। ৯২:৪ আয়াত বলেছিল, মানুষের চেষ্টা নানা রকমের। এখন দেখা গেল, এই দাতার চেষ্টা আর চরম হতভাগার চেষ্টার মধ্যে যতদূর সম্ভব ততটাই ফারাক। এ সপ্তাহের জন্য আমাদের একটি পরামর্শ: এমন কাউকে কিছু দিন (টাকাই হতে হবে তা নয়, ৯২:৫ আয়াতের আলোচনা দেখুন), যে আপনাকে ধন্যবাদ দিতে পারবে না, কিংবা কোনোদিন জানবেই না যে আপনি দিয়েছেন। ধন্যবাদ পাওয়ার ইচ্ছা মাথা তুললে এ আয়াতের দুটি শব্দ দিয়ে তার জবাব দিন। তারপর আল্লাহর কাছে দুটোই চান: তিনি যেন আপনার উপর সন্তুষ্ট হন, আর আপনাকেও সন্তুষ্ট করেন।"
          }
        ]
      }
    ]
  }
});
