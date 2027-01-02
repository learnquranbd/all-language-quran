/**
 * Tadabbur long-form articles — surah 45.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "45:1": {
    "sections": [
      {
        "h": {
          "en": "Two Letters Before al-Jathiya",
          "bn": "আল-জাসিয়ার আগে দুটি হরফ"
        },
        "p": [
          {
            "en": "Ha Mim is the whole of 45:1: one written word, read as the names of two letters, ha and mim. It opens Surat al-Jathiya, the sixth of the seven surahs in a row, 40 to 46, that begin this way. The commentaries fetched for this verse say little about the letters themselves. At-Tabari writes one sentence: our explanation of the meaning of Ha Mim has already been given. The Muyassar says the discussion of the separated letters came earlier, at the opening of al-Baqara. Al-Baghawi writes only two words: Makkiyya, Ha Mim.",
            "bn": "হা-মীম, এটুকুই ৪৫:১ আয়াতের সবটা। লেখায় একটি শব্দ, পড়ার সময় দুটি হরফের নাম: হা আর মীম। এ দুটি হরফ দিয়ে শুরু সূরা আল-জাসিয়া। মুসহাফে পরপর যে সাতটি সূরা এভাবে শুরু হয়, ৪০ থেকে ৪৬, এটি তার ষষ্ঠ। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, সেগুলো হরফ দুটি নিয়ে খুব কম কথা বলে। তাবারী এক বাক্যে সারেন: হা-মীমের অর্থ নিয়ে আমাদের ব্যাখ্যা আগেই দেওয়া হয়েছে। মুয়াসসার জানায়, বিচ্ছিন্ন হরফগুলোর আলোচনা আগেই হয়ে গেছে সূরা বাকারার শুরুতে। বাগাভী লেখেন মাত্র দুটি শব্দ: মাক্কিয়্যা, হা-মীম।"
          },
          {
            "en": "What the letters were taken to mean is already surveyed in the articles on 42:1, 43:1 and 44:1, and the article on 40:1 adds the readings through Allah's names; the senses decreed and drawn near, which al-Qurtubi lists again here, are at 44:1. None of that is retold. This article takes up what those did not: al-Qurtubi's account of where al-Jathiya came down and how many verses it has, Ibn Kathir's reasoning for the view that the letters name surahs, a grammarian's note on such a name, the route of one saying of Ibn 'Abbas, and a thread running from 45:2 to 45:29.",
            "bn": "হরফ দুটির অর্থ নিয়ে কে কী বলেছেন, তার পর্যালোচনা আছে ৪২:১, ৪৩:১ ও ৪৪:১ আয়াতের প্রবন্ধে। আল্লাহর নামের আদ্যক্ষর হিসেবে হরফ দুটিকে পড়ার মতগুলো এনেছে ৪০:১-এর প্রবন্ধ। আর কুরতুবী এখানে আবার যে দুটি অর্থ তালিকায় রেখেছেন, ফয়সালা হয়ে গেছে আর কাছে এসে গেছে, সেগুলো আছে ৪৪:১-এ। এখানে সেসব আর বলা হবে না। এ প্রবন্ধ নেবে বাকি কথাগুলো: আল-জাসিয়া কোথায় নাজিল হয়েছে আর এর আয়াত কয়টি, সে বিষয়ে কুরতুবীর বিবরণ; হরফগুলো সূরার নাম, এ মতের পক্ষে ইবন কাসীরের যুক্তি; এমন নাম নিয়ে এক ব্যাকরণবিদের মন্তব্য; ইবন আব্বাস (রাঃ)-এর একটি উক্তি কোন পথে এসেছে; আর ৪৫:২ থেকে ৪৫:২৯ পর্যন্ত চলে যাওয়া একটি সুতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Where al-Jathiya Came Down",
          "bn": "আল-জাসিয়া নাজিলের জায়গা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens the surah with where it was revealed. It is Makkan in its entirety, he says, in the view of al-Hasan, Jabir and 'Ikrima. Ibn 'Abbas and Qatada, in a report he credits to al-Mawardi, made an exception of one verse: say to those who believe that they should forgive those who do not hope for the days of Allah, which is 45:14. On that report the verse came down in Madina, and it concerned 'Umar ibn al-Khattab (RA).",
            "bn": "সূরার শুরুতেই কুরতুবী বলেন এটি কোথায় নাজিল হয়েছে। হাসান, জাবির ও ইকরিমার মতে পুরো সূরাটাই মাক্কী। তবে ইবন আব্বাস (রাঃ) ও কাতাদা একটি আয়াতকে এর বাইরে রেখেছেন। কুরতুবী এ বর্ণনা নিয়েছেন মাওয়ার্দী থেকে। আয়াতটি ৪৫:১৪: মুমিনদের বলুন, যারা আল্লাহর দিনগুলোর আশা রাখে না, তাদের যেন তারা ক্ষমা করে দেয়। এ বর্ণনা অনুযায়ী আয়াতটি নাজিল হয়েছিল মদীনায়, আর তা ছিল উমর ইবনুল খাত্তাব (রাঃ)-কে কেন্দ্র করে।"
          },
          {
            "en": "What happened is not told here; that account belongs with 45:14. What matters at the opening is the size of the disagreement. It concerns one verse and leaves the rest untouched: on every account al-Qurtubi records, the surah as a whole came down in Makka. Ibn Kathir's English abridgement heads it simply as revealed in Makkah, and al-Baghawi's single word, Makkiyya, says the same. The 45:2 article adds Ma'arif al-Qur'an's note on the same exception, so the commentaries consulted for these two verses speak with one voice on the bulk of the surah.",
            "bn": "সেখানে কী ঘটেছিল, সে ঘটনা এখানে বলা হবে না; তার জায়গা ৪৫:১৪। সূরার শুরুতে দেখার বিষয় হলো মতভেদটা কত বড়। তা মাত্র একটি আয়াত নিয়ে, বাকি সূরা এর বাইরে। কুরতুবী যত বর্ণনা এনেছেন, সবগুলোতেই সূরাটি মোটের উপর মক্কায় নাজিল। ইবন কাসীরের ইংরেজি সংক্ষেপ শিরোনামেই লিখেছে, মক্কায় নাজিল। বাগাভীর একটিমাত্র শব্দ, মাক্কিয়্যা, একই কথা বলে। ৪৫:২-এর প্রবন্ধে একই ব্যতিক্রম নিয়ে মাআরিফুল কুরআনের মন্তব্য আছে। তাই এ দুই আয়াতের জন্য দেখা তাফসীরগুলো সূরার মূল অংশ নিয়ে এক সুরেই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verse, Two Settings",
          "bn": "এক আয়াত, দুই প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "Al-Qurtubi then gives a second report about the same verse, again from Ibn 'Abbas, this time through al-Mahdawi and an-Nahhas. It too connects the verse with 'Umar (RA), but places it in Makka, before the Hijra. In that account the verse was afterwards abrogated by 9:5; whether its command still stands is a disagreement taken up with 45:14 itself. Al-Qurtubi then states the consequence for the surah in a single line: on this account, the whole surah is Makkan, without any disagreement.",
            "bn": "এরপর কুরতুবী একই আয়াত নিয়ে দ্বিতীয় একটি বর্ণনা আনেন। এটিও ইবন আব্বাস (রাঃ) থেকে, তবে এবার মাহদাভী ও নাহহাসের সূত্রে। এ বর্ণনাতেও আয়াতটির সম্পর্ক উমর (রাঃ)-এর সঙ্গে, কিন্তু স্থান মক্কা, সময় হিজরতের আগে। এ বর্ণনামতে আয়াতটি পরে ৯:৫ দিয়ে মানসূখ হয়ে যায়। এর হুকুম এখনো বহাল কি না, সে মতভেদের আলোচনা ৪৫:১৪-এর জায়গায়। তারপর কুরতুবী সূরার জন্য এর ফল এক লাইনে বলে দেন: এ বর্ণনা ধরলে পুরো সূরাটাই মাক্কী, এতে কোনো মতভেদ নেই।"
          },
          {
            "en": "So the one exception hangs on where a single verse came down, and Ibn 'Abbas is cited for both settings, through different transmitters. Al-Qurtubi does not weigh the two reports against each other in the text fetched; he records both and says what follows from the second. Nothing here chooses between them. He then gives the length: thirty-seven verses, and it was said thirty-six. The mushaf used here numbers thirty-seven, ending at 45:37. Al-Qurtubi gives no reason for the shorter count and does not say where it draws its lines, so none is supplied here.",
            "bn": "তাহলে একমাত্র ব্যতিক্রমটা ঝুলে আছে একটি আয়াত কোথায় নাজিল হয়েছিল তার উপর। আর দুই জায়গার কথাই এসেছে ইবন আব্বাস (রাঃ)-এর নামে, ভিন্ন ভিন্ন বর্ণনাকারীর মাধ্যমে। যে লেখাটি দেখা হয়েছে, তাতে কুরতুবী দুই বর্ণনাকে পাশাপাশি মেপে দেখেননি। দুটিই লিখে রেখেছেন, আর দ্বিতীয়টি থেকে কী দাঁড়ায় তা বলেছেন। এখানেও কোনোটিকে বেছে নেওয়া হচ্ছে না। এরপর তিনি দৈর্ঘ্য জানান: সাঁইত্রিশ আয়াত, আবার ছত্রিশও বলা হয়েছে। এখানে ব্যবহৃত মুসহাফে আয়াত সাঁইত্রিশটি, শেষ আয়াত ৪৫:৩৭। ছোট গণনার কারণ কুরতুবী বলেননি, কোথায় আয়াত ভাগ হয় তাও জানাননি। তাই এখানেও তা যোগ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Surah Called by Letters",
          "bn": "হরফ দিয়ে সূরার নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir's note at this verse is his general note on the separated letters, and the 43:1 article has already given its first half: those who left the meaning to Allah, and those who explained it, beginning with 'Abd ar-Rahman ibn Zayd ibn Aslam's view that the letters are names of the surahs, which az-Zamakhshari said most scholars held. What that article did not give is a piece of reasoning Ibn Kathir adds further on, after reporting that Mujahid, Qatada and Zayd ibn Aslam called Alif Lam Mim one of the names of the Qur'an.",
            "bn": "এ আয়াতে ইবন কাসীরের টীকাটি আসলে বিচ্ছিন্ন হরফ নিয়ে তাঁর সাধারণ আলোচনা। এর প্রথম অংশ ৪৩:১-এর প্রবন্ধে এসে গেছে: কেউ অর্থের জ্ঞান আল্লাহর কাছে সোপর্দ করেছেন, কেউ ব্যাখ্যা দিয়েছেন। ব্যাখ্যাকারীদের প্রথম মত আবদুর রহমান ইবন যায়দ ইবন আসলামের: এগুলো সূরার নাম, আর যামাখশারীর ভাষায় অধিকাংশের মত এটাই। সে প্রবন্ধে যা আসেনি, তা হলো আরেকটু পরে ইবন কাসীরের জুড়ে দেওয়া একটি যুক্তি। মুজাহিদ, কাতাদা ও যায়দ ইবন আসলাম বলেছিলেন, আলিফ-লাম-মীম কুরআনের নামগুলোর একটি। যুক্তিটি আসে এ কথা বর্ণনা করার পর।"
          },
          {
            "en": "Perhaps, he says, this comes back to the meaning of 'Abd ar-Rahman's view, that it is the name of a surah, since each surah can be called Qur'an. It is unlikely, he argues, that Alif Lam Mim Sad is a name for the whole Qur'an, because anyone who hears a person say, I read Alif Lam Mim Sad, understands him to mean Surat al-A'raf, not the entire Book. He closes with wallahu a'lam, and Allah knows best. The argument rests on ordinary speech: on what a listener takes the letters to mean when people use them.",
            "bn": "ইবন কাসীর বলেন, সম্ভবত এ মতটিও আবদুর রহমানের মতের দিকেই ফিরে যায়, অর্থাৎ এটি একটি সূরার নাম, কারণ প্রতিটি সূরাকেই কুরআন বলা যায়। আলিফ-লাম-মীম-সাদ পুরো কুরআনের নাম হবে, এমনটা তাঁর কাছে সম্ভব মনে হয় না। কেউ যদি বলে, আমি আলিফ-লাম-মীম-সাদ পড়েছি, শ্রোতা প্রথমেই বোঝে সূরা আ'রাফের কথা, গোটা কিতাবের নয়। কথাটা তিনি শেষ করেন ওয়াল্লাহু আ'লাম বলে: আল্লাহই ভালো জানেন। যুক্তির ভিত্তি মানুষের রোজকার কথাবার্তা। লোকে হরফগুলো মুখে আনলে শ্রোতা কী বোঝে, সেটাই এখানে প্রমাণ।"
          },
          {
            "en": "The same view, Ibn Kathir notes, draws support from what the two Sahihs report from Abu Hurayra about what the Prophet ﷺ recited in the Fajr prayer on Friday; al-Bukhari's wording (891) is quoted at 43:1 and is not repeated here. The report concerns the Friday prayer, not 45:1. It is brought only because a surah is called there by its opening words, Alif Lam Mim Tanzil, as Ibn Kathir's listener calls al-A'raf by its letters. The point is usage: how a surah was called, not a ruling on what the letters hold.",
            "bn": "ইবন কাসীর জানান, এ মতের পক্ষে সমর্থন আছে দুই সহীহ গ্রন্থে আবু হুরায়রা (রাঃ)-এর বর্ণনায়, যেখানে জুমার দিন ফজরের নামাজে নবী ﷺ কী তিলাওয়াত করতেন তার কথা আছে। বুখারীর ভাষ্য (৮৯১) ৪৩:১-এ উদ্ধৃত হয়েছে, এখানে আর দেওয়া হলো না। বর্ণনাটি জুমার নামাজ নিয়ে, ৪৫:১ নিয়ে নয়। এটি আনা হয়েছে শুধু এ কারণে যে সেখানে একটি সূরাকে তার শুরুর শব্দ, আলিফ-লাম-মীম তানযীল, দিয়ে ডাকা হয়েছে, ঠিক যেমন ইবন কাসীরের শ্রোতা আ'রাফকে তার হরফ দিয়ে চেনে। কথাটা ব্যবহার নিয়ে: সূরাকে কীভাবে ডাকা হতো, হরফগুলোর ভেতরে কী আছে তার ফয়সালা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Letters Take Endings",
          "bn": "হরফ যখন বিভক্তি নেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records the same usage from a grammarian's side. Al-Jarmi held that the letters are huruf hija', letters of the alphabet, and gave his evidence: they are read with each letter silent, in the manner of spelling. But when a surah is named by one of them, it takes case endings. One says qara'tu Ha Mima, I read Ha Mim, with the accusative ending of an object. Al-Qurtubi adds a poet's line that uses the name the same way: yudhakkiruni Hamima, he reminds me of Ha Mim.",
            "bn": "একই ব্যবহারের কথা কুরতুবী আনেন একজন ব্যাকরণবিদের দিক থেকে। জারমীর মতে এগুলো হুরূফে হিজা, বর্ণমালার হরফ। প্রমাণ হিসেবে তিনি বলেন, এগুলো পড়া হয় প্রতিটি হরফ সাকিন রেখে, বানান করে পড়ার মতো। কিন্তু এর কোনোটি দিয়ে সূরার নাম রাখা হলে তখন সেটি বিভক্তি নেয়। বলা হয়, কারা'তু হা-মীমা, আমি হা-মীম পড়েছি; কর্ম হিসেবে শেষে যবর আসে। কুরতুবী একজন কবির একটি চরণও আনেন, যেখানে নামটি একইভাবে এসেছে: ইউযাক্কিরুনী হা-মীমা, সে আমাকে হা-মীমের কথা মনে করিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir and al-Jarmi begin from different questions and arrive at the same usage. One asks what the letters mean and finds a clue in how people speak of a surah; the other asks how the letters are voiced and notes that their form changes once they become a name. Al-Qurtubi also records that 'Isa ibn 'Umar ath-Thaqafi read the mim with a fatha, either in the sense of iqra' Ha Mim, read Ha Mim, or to resolve two silent letters meeting. The other recorded readings of the two letters are listed at 43:1.",
            "bn": "ইবন কাসীর আর জারমী শুরু করেন দুই ভিন্ন প্রশ্ন থেকে, কিন্তু পৌঁছান একই ব্যবহারে। একজন জানতে চান হরফগুলোর অর্থ কী, আর ইঙ্গিত পান মানুষ সূরার কথা কীভাবে বলে তা থেকে। অন্যজন দেখেন হরফগুলো কীভাবে উচ্চারিত হয়, আর লক্ষ করেন যে নাম হয়ে গেলে এদের রূপ বদলে যায়। কুরতুবী আরও জানান, ঈসা ইবন উমর আস-সাকাফী মীমে যবর দিয়ে পড়েছেন। এর কারণ হয় ইকরা' হা-মীম, অর্থাৎ হা-মীম পড়ো, নয়তো পাশাপাশি দুটি সাকিন আসায় একটিকে হরকত দেওয়া। হরফ দুটির অন্য কিরাআতগুলো ৪৩:১-এ দেওয়া আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shu'ba Puts the Question",
          "bn": "শু'বার প্রশ্ন, সুদ্দীর জবাব"
        },
        "p": [
          {
            "en": "One more view in Ibn Kathir's note brings Ha Mim in by name. Some said these letters are names of Allah, and Ibn Kathir counts Salim ibn 'Abd Allah and Isma'il ibn 'Abd ar-Rahman as-Suddi al-Kabir among them. He then gives a saying of Ibn 'Abbas by two routes, both passing through Shu'ba and as-Suddi. In the first, which Ibn Abi Hatim relates, as-Suddi says: it has reached me that Ibn 'Abbas said, Alif Lam Mim is one of the names of Allah, the greatest.",
            "bn": "ইবন কাসীরের টীকায় আরেকটি মত আছে, যেখানে হা-মীমের নাম সরাসরি আসে। কেউ কেউ বলেছেন, এ হরফগুলো আল্লাহর নাম। ইবন কাসীর এ দলে গণ্য করেন সালিম ইবন আবদুল্লাহ আর ইসমাঈল ইবন আবদুর রহমান আস-সুদ্দী আল-কাবীরকে। এরপর তিনি ইবন আব্বাস (রাঃ)-এর একটি উক্তি দুই পথে আনেন, দুটোই শু'বা ও সুদ্দীর মাধ্যমে। প্রথমটি ইবন আবী হাতিমের বর্ণনা। সুদ্দী বলেন: আমার কাছে খবর পৌঁছেছে যে ইবন আব্বাস (রাঃ) বলেছেন, আলিফ-লাম-মীম আল্লাহর নামগুলোর একটি, সবচেয়ে মহান নাম।"
          },
          {
            "en": "Ibn Jarir's route is told more fully. Through Bundar and Ibn Mahdi, Shu'ba says: I asked as-Suddi about Ha Mim, Ta Sin and Alif Lam Mim, and he said, Ibn 'Abbas said: it is Allah's greatest name. Here Ha Mim is named in the question itself. It is one of two places in Ibn Kathir's note where Ha Mim appears by name; the other is Mujahid's list of openings. The first route's wording, balaghani, it has reached me, does not say from whom as-Suddi heard it, and Ibn Kathir gives no grading for either route.",
            "bn": "ইবন জারীরের বর্ণনাটি আরও খোলাসা। বুনদার ও ইবন মাহদীর মাধ্যমে শু'বা বলেন: আমি সুদ্দীকে হা-মীম, ত্বা-সীন আর আলিফ-লাম-মীম সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, ইবন আব্বাস (রাঃ) বলেছেন: এটি আল্লাহর সবচেয়ে মহান নাম। এখানে প্রশ্নের মধ্যেই হা-মীমের নাম আছে। ইবন কাসীরের টীকায় হা-মীম নাম ধরে আসে মাত্র দুই জায়গায়, এটি তার একটি; অন্যটি মুজাহিদের সূচনা-হরফের তালিকা। প্রথম পথের ভাষা, বালাগানী, আমার কাছে খবর পৌঁছেছে, বলে না সুদ্দী কার কাছ থেকে শুনেছেন। আর কোনো পথেরই মান ইবন কাসীর উল্লেখ করেননি।"
          },
          {
            "en": "Al-Qurtubi, at this verse, gives the same saying with two more from Ibn 'Abbas: that Alif Lam Ra, Ha Mim and Nun are the letters of ar-Rahman divided, and that Ha Mim is a name by which Allah swore. The 40:1 article sets these side by side, and neither commentator explains how two letters could be the greatest name. Al-Qurtubi also relays two reports that raise a meaning of Ha Mim to the Prophet ﷺ, one through 'Ikrima, a Successor, and one from Anas about a Bedouin's question. He gives no chain or grading for either, so they are only mentioned.",
            "bn": "কুরতুবী এ আয়াতে একই উক্তির সঙ্গে ইবন আব্বাস (রাঃ)-এর আরও দুটি উক্তি আনেন: আলিফ-লাম-রা, হা-মীম আর নূন হলো আর-রহমান নামের হরফ, ভাগ করে রাখা; আর হা-মীম আল্লাহর এমন এক নাম, যার কসম তিনি খেয়েছেন। ৪০:১-এর প্রবন্ধে এগুলো পাশাপাশি রাখা আছে। দুটি হরফ কীভাবে সবচেয়ে মহান নাম হতে পারে, দুই তাফসীরকারের কেউই তা ব্যাখ্যা করেননি। কুরতুবী আরও দুটি বর্ণনা আনেন, যেখানে হা-মীমের একটি অর্থ নবী ﷺ-এর দিকে সম্পৃক্ত করা হয়েছে। একটি তাবিঈ ইকরিমার সূত্রে, অন্যটি আনাস (রাঃ) থেকে, এক বেদুইনের প্রশ্ন নিয়ে। কোনোটিরই সনদ বা মান তিনি দেননি, তাই এগুলোর শুধু উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book at Both Ends",
          "bn": "শুরুতে কিতাব, শেষেও কিতাব"
        },
        "p": [
          {
            "en": "What follows the letters is the 45:2 article's subject: the Book's source named in 45:2, the signs in the heavens and the earth, in human creation and the creatures, in night and day, rain and wind (45:3 to 45:5), and then 45:6, these are the verses of Allah which We recite to you in truth. Ibn Kathir's English abridgement takes 45:1 to 45:5 as one passage and heads it as a directive to contemplate Allah's signs. A reader who leaves the letters behind can follow one word of that opening further into the surah.",
            "bn": "হরফের পরে যা আসে, তা ৪৫:২-এর প্রবন্ধের বিষয়: ৪৫:২-এ কিতাবের উৎসের উল্লেখ; তারপর আকাশ ও জমিনে, মানুষের সৃষ্টি ও জীবজন্তুতে, রাত-দিন, বৃষ্টি আর বাতাসে নিদর্শন (৪৫:৩ থেকে ৪৫:৫); তারপর ৪৫:৬: এগুলো আল্লাহর আয়াত, যা আমি তোমার কাছে সত্যসহ তিলাওয়াত করি। ইবন কাসীরের ইংরেজি সংক্ষেপ ৪৫:১ থেকে ৪৫:৫ পর্যন্ত এক অংশ ধরে তার শিরোনাম দিয়েছে আল্লাহর নিদর্শন নিয়ে ভাবার নির্দেশ। হরফ পেরিয়ে আসা পাঠক এ সূচনার একটি শব্দ ধরে সূরার আরও ভেতরে যেতে পারেন।"
          },
          {
            "en": "That word is kitab. After the Book sent down in 45:2, it returns at 45:16, where the Children of Israel were given the Book, and twice near the end. In 45:28 every community is seen kneeling, jathiya, and each is called to its kitab, its record; the surah's name is that same word, jathiya. Then 45:29: hadha kitabuna yantiqu 'alaykum bil-haqq, this is Our record, which speaks about you with truth. The surah opens with a Book sent down to be recited, and near its close it shows a record that speaks about people.",
            "bn": "শব্দটি হলো কিতাব। ৪৫:২-এ নাজিল হওয়া কিতাবের পর শব্দটি আবার আসে ৪৫:১৬-এ, যেখানে বনী ইসরাঈলকে কিতাব দেওয়ার কথা। তারপর সূরার শেষ দিকে দুবার। ৪৫:২৮-এ প্রত্যেক সম্প্রদায়কে দেখা যায় নতজানু, জাসিয়া, আর প্রত্যেককে ডাকা হয় তার কিতাবের দিকে, অর্থাৎ তার আমলনামার দিকে। সূরার নামও এই একই শব্দ, জাসিয়া। তারপর ৪৫:২৯: হাযা কিতাবুনা ইয়ানতিকু আলাইকুম বিল-হাক্ক, এ আমার কিতাব, যা তোমাদের ব্যাপারে সত্য কথা বলে। সূরা শুরু হয় তিলাওয়াতের জন্য নাজিল হওয়া কিতাব দিয়ে, আর শেষের কাছে এসে দেখায় এমন এক কিতাব, যা মানুষের ব্যাপারে কথা বলে।"
          },
          {
            "en": "Bil-haqq, with truth, closes a clause in both verses: in 45:6 the verses are recited bil-haqq, and in 45:29 the record speaks bil-haqq. None of the commentaries fetched for 45:1 draws this line, and it is offered only as an observation about wording, not as a meaning of the letters or a reason for the surah's name. Its use is practical. What is recited with truth now and what is read out with truth later are named with the same word, and a reader who meets the first with attention is preparing for the second.",
            "bn": "বিল-হাক্ক, সত্যসহ, শব্দটি দুই আয়াতেই একটি বাক্যাংশ শেষ করে: ৪৫:৬-এ আয়াত তিলাওয়াত হয় বিল-হাক্ক, আর ৪৫:২৯-এ কিতাব কথা বলে বিল-হাক্ক। ৪৫:১-এর জন্য দেখা কোনো তাফসীর এ যোগসূত্র টানেনি। এটি কেবল শব্দচয়ন নিয়ে একটি পর্যবেক্ষণ, হরফগুলোর অর্থ নয়, সূরার নামের কারণও নয়। তবে এর একটা কাজের দিক আছে। আজ যা সত্যসহ তিলাওয়াত হয়, আর পরে যা সত্যসহ পড়ে শোনানো হবে, দুটির জন্য একই শব্দ এসেছে। প্রথমটিকে যে মন দিয়ে গ্রহণ করে, সে দ্বিতীয়টির জন্য প্রস্তুত হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing More Than a Name",
          "bn": "নাম জানার চেয়ে বেশি"
        },
        "p": [
          {
            "en": "What can a reader take from a verse that is two letters? First, the commentators' restraint. As-Sa'di's sentence at this verse, discussed at 44:1, says the safest course is silence about the letters' meaning where there is no basis in the Shari'a, together with certainty that Allah did not send them down in vain but for a wisdom we do not know. Al-Qurtubi's long list and at-Tabari's single line stand on either side of that sentence. This article leaves the views where the commentators left them, side by side, and takes no side among them.",
            "bn": "দুটি হরফের একটি আয়াত থেকে পাঠক কী নিতে পারেন? প্রথমে তাফসীরকারদের সংযম। এ আয়াতে সা'দীর বাক্যটি, যার আলোচনা ৪৪:১-এ আছে, বলে: শরীয়তের কোনো ভিত্তি ছাড়া এ হরফগুলোর অর্থ নিয়ে চুপ থাকাই সবচেয়ে নিরাপদ। সঙ্গে দৃঢ় বিশ্বাস যে আল্লাহ এগুলো অনর্থক নাজিল করেননি, বরং এমন হিকমতে করেছেন যা আমরা জানি না। কুরতুবীর লম্বা তালিকা আর তাবারীর এক লাইন এ বাক্যের দুই পাশে দাঁড়িয়ে। এ প্রবন্ধ মতগুলোকে সেভাবেই রেখে দেয়, যেভাবে তাফসীরকারেরা রেখেছেন: পাশাপাশি, কোনো পক্ষ না নিয়ে।"
          },
          {
            "en": "Second, Ibn Kathir's point about ordinary speech, turned on the reader's own reading. It is easy to know a surah as a name: to say I read Ha Mim, or I read al-Jathiya, and mean only that the sounds were said. The surah asks for more. Within four verses of these letters it points to what anyone can inspect: the sky, the earth, the reader's own body, the animals, the turn of night and day, the rain and the wind. No hidden key or count is needed for that, and none is offered here. What is withheld stays with Allah; what is shown is the reader's work.",
            "bn": "দ্বিতীয়ত, রোজকার কথাবার্তা নিয়ে ইবন কাসীরের যুক্তিটা নিজের পড়ার দিকে ঘুরিয়ে দেখা। সূরাকে শুধু নামে চেনা সহজ। বলা যায়, আমি হা-মীম পড়েছি, আমি আল-জাসিয়া পড়েছি, আর তার মানে দাঁড়ায় কেবল শব্দগুলো মুখে উচ্চারিত হয়েছে। সূরা এর চেয়ে বেশি চায়। এ হরফগুলোর পর চারটি আয়াতের মধ্যেই সে দেখায় এমন সব জিনিস, যা যে কেউ পরখ করে দেখতে পারে: আকাশ, জমিন, নিজের শরীর, জীবজন্তু, রাত-দিনের পালাবদল, বৃষ্টি আর বাতাস। এর জন্য কোনো গোপন চাবি বা সংখ্যার হিসাব লাগে না, এখানে তেমন কিছু দেওয়াও হচ্ছে না। যা গোপন রাখা হয়েছে, তা আল্লাহর কাছেই থাকুক; যা দেখানো হয়েছে, তা পাঠকের কাজ।"
          }
        ]
      }
    ]
  },
  "45:2": {
    "sections": [
      {
        "h": {
          "en": "A Source Named First",
          "bn": "শুরুতেই উৎসের ঘোষণা"
        },
        "p": [
          {
            "en": "Al-Jathiyah opens with Ha Mim in 45:1 and then, in 45:2, with six Arabic words: tanzilu-l-kitabi mina-llahi-l-'azizi-l-hakim, the sending down of the Book is from Allah, the Mighty, the Wise. The two letters were discussed at 42:1, 43:1 and 44:1 and are not reopened here. It is enough to note that this is the sixth of seven surahs in a row, 40 to 46, whose first verse is Ha Mim, and that the first words after the letters concern the Book itself.",
            "bn": "আল-জাসিয়াহ শুরু হয় ৪৫:১ আয়াতের হা-মীম দিয়ে। এরপর ৪৫:২ আয়াতে আসে আরবি ছয়টি শব্দ: তানযীলুল কিতাবি মিনাল্লাহিল আযীযিল হাকীম, এ কিতাবের অবতরণ মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর পক্ষ থেকে। হরফ দুটির আলোচনা ৪২:১, ৪৩:১ ও ৪৪:১ আয়াতে হয়ে গেছে, এখানে আর খোলা হচ্ছে না। শুধু এটুকু মনে রাখা যায়: ৪০ থেকে ৪৬ পর্যন্ত পরপর সাতটি সূরার প্রথম আয়াত হা-মীম, আর এটি তার ষষ্ঠটি। হরফের পরের প্রথম কথাই কিতাব নিয়ে।"
          },
          {
            "en": "Ibn Kathir's English abridgement heads the surah as revealed in Makkah. Ma'arif al-Qur'an, at this verse, records one view that a single verse, 45:14, telling the believers to forgive those who do not hope for the days of Allah, came down in Madinah, and adds that the overwhelming view places the whole surah before the hijrah. Like other Makkan surahs, it says, the surah's subject is the basic beliefs: the oneness of Allah, the messengership of the Prophet ﷺ and the Hereafter.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপ সূরাটিকে মক্কায় নাযিল বলে উল্লেখ করে। মাআরিফুল কুরআন এই আয়াতের আলোচনায় একটি মত তুলে ধরে: শুধু একটি আয়াত, ৪৫:১৪, মদীনায় নাযিল হয়েছিল। সে আয়াতে মুমিনদের বলা হয়েছে, যারা আল্লাহর দিনগুলোর আশা রাখে না, তাদের ক্ষমা করে দিতে। তবে মাআরিফুল কুরআন জানায়, অধিকাংশের মতে পুরো সূরাটিই হিজরতের আগের। অন্যান্য মাক্কী সূরার মতো এর মূল বিষয়ও ঈমানের ভিত্তি: আল্লাহর একত্ব, নবী ﷺ-এর রিসালাত আর আখিরাত।"
          },
          {
            "en": "Ma'arif adds that the surah brings evidence for all of these, especially for the Hereafter, and answers the criticisms of atheists and the arguments of sceptics at length. That frame matters for 45:2. A surah that will argue and answer objections begins not with an argument but with a statement of source. Before anything is proved, the listener is told where the words he is about to hear have come from, and who stands behind them.",
            "bn": "মাআরিফুল কুরআন আরও বলে, সূরাটি এসব বিষয়ে প্রমাণ পেশ করে, বিশেষ করে আখিরাতের পক্ষে, আর নাস্তিকদের সমালোচনা ও সংশয়বাদীদের ভ্রান্ত যুক্তির জবাব দেয় বিস্তারিতভাবে। ৪৫:২ বোঝার জন্য এই প্রেক্ষাপট গুরুত্বপূর্ণ। যে সূরা যুক্তি দেবে, আপত্তির জবাব দেবে, তার শুরুটা কোনো যুক্তি দিয়ে নয়, উৎসের ঘোষণা দিয়ে। কিছু প্রমাণ করার আগেই শ্রোতাকে জানিয়ে দেওয়া হয়, যে কথা সে শুনতে যাচ্ছে তা কোথা থেকে এসেছে, আর এর পেছনে কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Subject, Predicate, or Name",
          "bn": "উদ্দেশ্য, বিধেয়, না সূরার নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with grammar and gives two analyses. In the first, Ha Mim is the subject, the mubtada', and tanzil is its predicate, the khabar: Ha Mim is the sending down of the Book. In the second, which he introduces with the words 'some of them said', Ha Mim is the name of the surah, and tanzilu-l-kitab is itself the subject, with mina-llah, from Allah, as its predicate: the sending down of the Book is from Allah. He sets the two side by side without ranking them.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণ দিয়ে, আর দুটি বিশ্লেষণ দেন। প্রথমটিতে হা-মীম উদ্দেশ্য (মুবতাদা), তানযীল তার বিধেয় (খাবার)। অর্থ দাঁড়ায়: হা-মীম হলো কিতাবের অবতরণ। দ্বিতীয়টি তিনি আনেন 'তাঁদের কেউ কেউ বলেছেন' কথাটি দিয়ে। এ মতে হা-মীম সূরার নাম। তখন 'তানযীলুল কিতাব' নিজেই উদ্দেশ্য, আর 'মিনাল্লাহ', আল্লাহর পক্ষ থেকে, তার বিধেয়। অর্থ দাঁড়ায়: কিতাবের অবতরণ আল্লাহর পক্ষ থেকে। দুটি মত তিনি পাশাপাশি রাখেন, কোনোটিকে এগিয়ে রাখেন না।"
          },
          {
            "en": "At-Tabari's paraphrase reads it a third way. Its meaning, he writes, is: this is the sending down of the Qur'an from Allah. The word hadha, this, is his own addition, so tanzil becomes the predicate of a subject left unsaid. The Muyassar runs close to him: this Qur'an is sent down from Allah. On every reading the claim is the same, that the Book came from Allah. What a reader may notice is how each analysis lets the weight fall on a different part of the sentence.",
            "bn": "তাবারীর ব্যাখ্যায় পাওয়া যায় তৃতীয় আরেকটি পাঠ। তিনি লেখেন, এর অর্থ: এটি আল্লাহর পক্ষ থেকে কুরআনের অবতরণ। 'হাযা', অর্থাৎ 'এটি', শব্দটি তাঁর নিজের যোগ করা। ফলে তানযীল হয়ে যায় এমন এক উদ্দেশ্যের বিধেয়, যা মুখে বলা হয়নি। মুয়াসসারের ভাষাও কাছাকাছি: এই কুরআন আল্লাহর পক্ষ থেকে নাযিল করা। যে পাঠই ধরা হোক, মূল দাবি একটাই: কিতাব এসেছে আল্লাহর কাছ থেকে। পাঠক শুধু খেয়াল করতে পারেন, একেক বিশ্লেষণে বাক্যের ভার পড়ে একেক জায়গায়।"
          },
          {
            "en": "The commentators agree on what al-kitab means here. Al-Qurtubi says it in two words: al-kitabu-l-qur'an, the Book is the Qur'an. At-Tabari's paraphrase puts the Qur'an where the verse says the Book, and the Muyassar does the same, opening with hadha-l-qur'an, this Qur'an. So the sentence is not about scripture in general. It points at the very recitation the surah is made of, and at the words the listener is hearing at that moment.",
            "bn": "এখানে 'আল-কিতাব' বলতে কী বোঝানো হয়েছে, তাতে তাফসীরকারেরা একমত। কুরতুবী দুই শব্দে বলে দেন: আল-কিতাব মানে কুরআন। আয়াতে যেখানে 'কিতাব', তাবারী তাঁর ব্যাখ্যায় সেখানে বসান 'কুরআন'। মুয়াসসারও তা-ই করে, শুরুই করে 'হাযাল কুরআন', এই কুরআন দিয়ে। তাই বাক্যটি সাধারণভাবে আসমানী কিতাবের কথা বলছে না। এটি ইঙ্গিত করছে এই তিলাওয়াতের দিকেই, যা দিয়ে সূরাটি গড়া, যে কথা শ্রোতা ঠিক সেই মুহূর্তে শুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down Upon His Servant",
          "bn": "বান্দার উপর নাযিল"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a report: Allah informs that He sent the Book down upon His servant and messenger Muhammad, and he adds the prayer that Allah's blessings and peace be upon him always, until the Day of Judgement. The verse itself names only the source. It says from whom the Book came, not to whom; Ibn Kathir names the recipient. Within the passage, 45:6 turns to the Prophet ﷺ directly: these are the verses of Allah which We recite to you in truth.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন একটি সংবাদ হিসেবে: আল্লাহ জানাচ্ছেন, তিনি তাঁর বান্দা ও রাসূল মুহাম্মাদের উপর কিতাব নাযিল করেছেন। সঙ্গে তিনি দুআ যোগ করেন, কিয়ামত পর্যন্ত সবসময় তাঁর উপর আল্লাহর রহমত ও শান্তি বর্ষিত হোক। আয়াত নিজে শুধু উৎসের নাম বলে। কিতাব কার কাছ থেকে এসেছে, তা বলে, কার কাছে এসেছে, তা বলে না। প্রাপকের নাম নেন ইবন কাসীর। আর এই অংশেই ৪৫:৬ আয়াত সরাসরি নবী ﷺ-কে সম্বোধন করে: এগুলো আল্লাহর আয়াত, যা আমি তোমার কাছে যথাযথভাবে তিলাওয়াত করছি।"
          },
          {
            "en": "Tanzil is a verbal noun from the root n-z-l, tagged in the morphology as a masdar of the second verb form: the act of sending down. The verse does not say 'a Book from Allah' but 'the sending down of the Book is from Allah', so the claim covers both the text and the way it arrived. Mina-llah answers the first question anyone asks of speech they did not write: where did it come from? The answer is given before the surah offers a single proof.",
            "bn": "তানযীল ন-য-ল ধাতু থেকে আসা ক্রিয়াবাচক বিশেষ্য। শব্দতত্ত্বের তালিকায় একে দ্বিতীয় ক্রিয়ারূপের মাসদার হিসেবে দেখানো হয়েছে। এর অর্থ নাযিল করার কাজটি। আয়াত বলেনি 'আল্লাহর পক্ষ থেকে একটি কিতাব'। বলেছে, 'কিতাবের অবতরণ আল্লাহর পক্ষ থেকে'। ফলে দাবিটি লেখা ও তার আগমনের পথ, দুটোকেই ঘিরে রাখে। নিজের লেখা নয় এমন কোনো কথা হাতে এলে মানুষ প্রথমেই জানতে চায়, এটা কোথা থেকে এল। 'মিনাল্লাহ' সেই প্রশ্নেরই জবাব। সূরা কোনো প্রমাণ দেওয়ার আগেই জবাবটা দিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "News That Carries an Order",
          "bn": "সংবাদের ভেতরে হুকুম"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as a khabar, a report, that contains an amr, a command. Allah informs, he says, with a statement that carries an order to honour the Qur'an and to give it care: ta'zim al-qur'an wa-l-i'tina' bihi. Nothing in the wording is in the imperative. In his reading the command sits inside the report: to be told that a Book comes from Allah is already to be told how to receive it.",
            "bn": "সা'দী আয়াতটিকে পড়েন এমন এক খবর (খাবার) হিসেবে, যার ভেতরে আছে হুকুম (আমর)। তিনি বলেন, আল্লাহ এমন এক সংবাদ দিচ্ছেন, যাতে কুরআনকে সম্মান করা আর এর প্রতি যত্নবান হওয়ার নির্দেশ রয়েছে: তা'যীমুল কুরআন ওয়াল ই'তিনা বিহি। আয়াতের শব্দে কোনো আদেশসূচক ক্রিয়া নেই। তাঁর পাঠে হুকুমটা খবরের ভেতরেই বসে আছে। কোনো কিতাব আল্লাহর কাছ থেকে এসেছে, এ কথা জানানো মানেই সেটা কীভাবে গ্রহণ করতে হবে তা-ও জানিয়ে দেওয়া।"
          },
          {
            "en": "He also pauses on the name Allah. The Book is from Allah, he writes, al-ma'luh al-ma'bud, the One held divine and worshipped, and he gives the reason: the attributes of perfection He possesses and the blessings He alone bestows. Then he glosses the closing names together: to Him belong complete might and perfect wisdom. In his reading, each word of the source clause already says why the Book deserves the honour he spoke of a line earlier.",
            "bn": "'আল্লাহ' নামটির কাছেও তিনি একটু থামেন। তিনি লেখেন, কিতাব এসেছে আল্লাহর কাছ থেকে, যিনি আল-মা'লূহ আল-মা'বূদ, যাঁকে ইলাহ মানা হয়, যাঁর ইবাদত করা হয়। কারণও তিনি বলেন: তাঁর মধ্যে আছে পূর্ণতার সব গুণ, আর এমন সব নিয়ামত, যা একমাত্র তিনিই দেন। তারপর শেষের নাম দুটির ব্যাখ্যা দেন একসাথে: পূর্ণ পরাক্রম ও পরিপূর্ণ প্রজ্ঞা তাঁরই। তাঁর পাঠে উৎস-বাক্যের প্রতিটি শব্দই বলে দেয়, কিতাবটি কেন সেই সম্মানের যোগ্য, যার কথা তিনি এক লাইন আগে বলেছেন।"
          },
          {
            "en": "As-Sa'di does not list practices at this verse, and none will be supplied here on his behalf. What a reader can do is hold himself to the two words he uses. Ta'zim is honour: not letting the Qur'an become background sound, or a book kept and never opened. I'tina' is care and attention: returning to it, reading it with the mind present, asking what it says. Each reader can measure an ordinary week against those two words.",
            "bn": "এই আয়াতে সা'দী কোনো আমলের তালিকা দেননি, তাঁর নাম দিয়ে এখানেও কোনো তালিকা বানানো হবে না। পাঠক যা করতে পারেন, তা হলো তাঁর ব্যবহার করা দুটি শব্দের সামনে নিজেকে দাঁড় করানো। তা'যীম মানে সম্মান: কুরআনকে পেছনের আওয়াজ হয়ে যেতে না দেওয়া, তাকে তুলে রেখে কখনো না খোলা বইয়ে পরিণত না করা। ই'তিনা মানে যত্ন ও মনোযোগ: বারবার এর কাছে ফেরা, মন হাজির রেখে পড়া, এটি কী বলছে তা জানতে চাওয়া। সাধারণ একটা সপ্তাহ এই দুটি শব্দের পাশে রেখে যে কেউ নিজের হিসাব নিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Might Beyond Reach",
          "bn": "নাগালের বাইরের পরাক্রম"
        },
        "p": [
          {
            "en": "The commentators gloss al-'Aziz in more than one way. At-Tabari says Mighty in His vengeance on His enemies, and the Muyassar repeats the phrase almost word for word: al-'aziz fi intiqamihi min a'da'ihi. Ibn Kathir speaks instead of a might that la turam, that no one can aim at or attain. Al-Qurtubi gives a single synonym, al-mani', the One who is beyond reach and cannot be overcome. As-Sa'di, as seen, calls it complete might and leaves it there.",
            "bn": "আল-আযীয শব্দটির ব্যাখ্যা তাফসীরকারেরা একভাবে দেননি। তাবারী বলেন, শত্রুদের থেকে প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী। মুয়াসসার প্রায় হুবহু একই কথা বলে: আল-আযীয ফী ইনতিকামিহী মিন আ'দাইহী। ইবন কাসীর বলেন অন্যভাবে। তাঁর ভাষায় এ এমন পরাক্রম, যা 'লা তুরাম', কেউ যার দিকে হাত বাড়াতে বা যার নাগাল পেতে পারে না। কুরতুবী দেন একটিমাত্র প্রতিশব্দ: আল-মানী', যাঁর কাছে কেউ পৌঁছাতে পারে না, যাঁকে কেউ পরাস্ত করতে পারে না। আর সা'দী, যেমনটা আগে দেখা গেছে, বলেন পূর্ণ পরাক্রম, এর বেশি কিছু নয়।"
          },
          {
            "en": "None of the fetched commentators sets his gloss against another's, so they need not be ranked here. At-Tabari's looks outward, at what befalls those who oppose Him. Ibn Kathir's and al-Qurtubi's look at the might itself, which nothing can touch. A reader can hold both. Placed beside the Book, either reading tells the listener that the speech in front of him does not come from someone who needs his approval, or who can be pressured into changing it.",
            "bn": "সংগৃহীত তাফসীরগুলোর কেউই নিজের ব্যাখ্যাকে অন্যেরটির বিপরীতে দাঁড় করাননি, তাই এখানে কোনোটিকে উপরে-নিচে রাখার দরকার নেই। তাবারীর ব্যাখ্যার দৃষ্টি বাইরের দিকে, যারা তাঁর বিরোধিতা করে তাদের পরিণতির দিকে। ইবন কাসীর ও কুরতুবীর দৃষ্টি পরাক্রমের নিজের দিকে, যাকে কিছুই স্পর্শ করতে পারে না। পাঠক দুটোই মনে রাখতে পারেন। কিতাবের পাশে রাখলে যেকোনোটিই শ্রোতাকে জানিয়ে দেয়: সামনের এই কথা এমন কারও নয়, যার তার সমর্থন দরকার, কিংবা চাপ দিয়ে যাকে দিয়ে কথা বদলানো যায়।"
          },
          {
            "en": "At-Tabari's word 'enemies' calls for a plain statement. The verse names no enemy, and neither does his gloss name any people. Who opposes Allah, and what becomes of them, is for Him to judge. The phrase describes an attribute of Allah. It is not a label a reader may fix on a neighbour, a rival group or any living community, and it licenses nothing against anyone. The surah's warning in 45:7 and 45:8 likewise describes a kind of person, not a list of names.",
            "bn": "তাবারীর 'শত্রু' শব্দটি নিয়ে সোজাসুজি একটা কথা বলা দরকার। আয়াতে কোনো শত্রুর নাম নেই, তাবারীর ব্যাখ্যাতেও কোনো জাতির নাম নেই। কে আল্লাহর বিরোধী, আর তার পরিণতি কী, তার ফয়সালা আল্লাহর হাতে। কথাটি আল্লাহর একটি গুণের বর্ণনা। পাঠক এটাকে কোনো প্রতিবেশী, প্রতিপক্ষ দল বা বর্তমানের কোনো জনগোষ্ঠীর গায়ে লেবেল হিসেবে সেঁটে দিতে পারেন না। কারও বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। ৪৫:৭ ও ৪৫:৮ আয়াতের সতর্কবাণীও একই রকম। সেখানে এক ধরনের মানুষের ছবি আঁকা হয়েছে, কারও নামের তালিকা দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wise in Saying and Doing",
          "bn": "কথায় ও কাজে প্রজ্ঞা"
        },
        "p": [
          {
            "en": "Al-Hakim draws glosses of its own. At-Tabari says wise in His tadbir, His management of the affairs of His creation, and the Muyassar again follows him closely. Al-Qurtubi says wise in His fi'l, in what He does. Ibn Kathir widens the field: wisdom fi-l-aqwali wa-l-af'al, in sayings and in deeds. As-Sa'di calls it perfect wisdom without saying where it shows. Five commentaries, one word, and at least three different emphases.",
            "bn": "আল-হাকীম শব্দেরও আলাদা আলাদা ব্যাখ্যা আছে। তাবারী বলেন, সৃষ্টির যাবতীয় বিষয়ের পরিচালনায় (তাদবীর) তিনি প্রজ্ঞাময়। মুয়াসসার এখানেও তাঁকে কাছ থেকে অনুসরণ করে। কুরতুবী বলেন, তাঁর কাজে (ফি'ল) তিনি প্রজ্ঞাময়। ইবন কাসীর পরিসর বাড়িয়ে দেন: প্রজ্ঞা 'ফিল আকওয়ালি ওয়াল আফআল', কথায় এবং কাজে। সা'দী বলেন পরিপূর্ণ প্রজ্ঞা, তবে তা কোথায় প্রকাশ পায়, বলেন না। পাঁচটি তাফসীর, একটি শব্দ, আর অন্তত তিনটি ভিন্ন ঝোঁক।"
          },
          {
            "en": "The difference is small but real, and it can be stated without taking a side. At-Tabari and al-Qurtubi place the wisdom in what Allah does and how He governs. Ibn Kathir names His sayings as well. In a verse whose subject is a Book, his wording lets a reader see the text itself as part of the wisdom named. The other wording points instead to the ordering of creation, which is where the surah turns next, in 45:3 to 45:5.",
            "bn": "পার্থক্যটা ছোট, তবে বাস্তব, আর কারও পক্ষ না নিয়েই তা বলা যায়। তাবারী ও কুরতুবী প্রজ্ঞাকে দেখেন আল্লাহর কাজে আর তাঁর পরিচালনায়। ইবন কাসীর এর সঙ্গে তাঁর কথাকেও যুক্ত করেন। যে আয়াতের বিষয়ই একটি কিতাব, সেখানে তাঁর এই শব্দচয়ন পাঠককে দেখার সুযোগ দেয় যে কিতাবের লেখাও সেই প্রজ্ঞারই অংশ। অন্য ব্যাখ্যাটি বরং ইঙ্গিত করে সৃষ্টির বিন্যাসের দিকে। আর ৪৫:৩ থেকে ৪৫:৫ আয়াতে সূরাটি ঠিক সেদিকেই ফেরে।"
          },
          {
            "en": "Why do these two names, and not others, close the verse? None of the fetched commentaries says. An answer offered here would be a guess dressed as a reading, so the question is left open. What can be said is what they do say: He who sent the Book down cannot be overpowered, and He is wise in what He does. A reader can carry both sentences into the rest of the surah and test them against it.",
            "bn": "আয়াতের শেষে অন্য কোনো নাম নয়, এই দুটি নামই কেন? সংগৃহীত তাফসীরগুলোর কোনোটিই তা বলেনি। এখানে কোনো উত্তর দিলে সেটা হবে ব্যাখ্যার পোশাক পরা অনুমান। তাই প্রশ্নটা খোলা রাখা হলো। যা বলা যায়, তা হলো তাফসীরকারেরা যা বলেছেন: যিনি কিতাব নাযিল করেছেন, কেউ তাঁকে পরাস্ত করতে পারে না, আর তিনি যা করেন তাতে তিনি প্রজ্ঞাময়। পাঠক এই দুটি কথা সঙ্গে নিয়ে সূরার বাকি অংশে যেতে পারেন, আর সেখানে মিলিয়ে দেখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Four Openings",
          "bn": "এক বাক্য, চার সূরার শুরু"
        },
        "p": [
          {
            "en": "The six words of 45:2 occur word for word at 39:1, the first verse of az-Zumar, and at 46:2, which follows Ha Mim at the start of al-Ahqaf, the surah after this one. At 40:2, after the Ha Mim that opens Ghafir, the sentence begins the same way but closes with a different name: al-'azizi-l-'alim, the Mighty, the All-Knowing. Memorisers learn to watch that last word, because the openings otherwise run identically.",
            "bn": "৪৫:২ আয়াতের ছয়টি শব্দ হুবহু আছে ৩৯:১ আয়াতে, যা আয-যুমারের প্রথম আয়াত। আছে ৪৬:২ আয়াতেও, আল-আহকাফের শুরুর হা-মীমের ঠিক পরে। আল-আহকাফ এই সূরার পরের সূরা। গাফিরের শুরুর হা-মীমের পর ৪০:২ আয়াতে বাক্যটি একইভাবে শুরু হয়, কিন্তু শেষ হয় ভিন্ন এক নামে: আল-আযীযিল আলীম, মহাপরাক্রমশালী, সর্বজ্ঞ। হাফেযরা তাই শেষ শব্দটির দিকে বিশেষ নজর রাখেন, কারণ বাকি অংশ একেবারে এক।"
          },
          {
            "en": "This article draws no commentary from those verses and does not try to explain the change at 40:2; no fetched commentary on 45:2 does either. The parallels are noted for a simpler reason. Whoever hears this opening is hearing a sentence the Qur'an places at the head of three other surahs as well. Its claim about where the Book comes from is not a passing remark in one passage. It is a statement the Qur'an makes about itself, again and again.",
            "bn": "এ লেখায় ওই আয়াতগুলোর কোনো তাফসীর আনা হয়নি, আর ৪০:২ আয়াতের ভিন্নতার ব্যাখ্যাও দেওয়া হচ্ছে না। ৪৫:২ আয়াতের যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলোও এর ব্যাখ্যা দেয়নি। মিলগুলো তুলে ধরার কারণ আরও সাদামাটা। এই শুরুটা যে শোনে, সে এমন এক বাক্য শোনে, যা কুরআন আরও তিনটি সূরার মাথায় বসিয়েছে। কিতাব কোথা থেকে এসেছে, সে দাবি তাই কোনো একটি অংশের পাশ কাটানো মন্তব্য নয়। কুরআন নিজের সম্পর্কে এ কথা বলে বারবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs, Then the Verses Again",
          "bn": "নিদর্শনের পর আবার আয়াত"
        },
        "p": [
          {
            "en": "The verse is followed at once by signs: in the heavens and the earth for the believers (45:3), in human creation and the creatures spread about for people of certainty (45:4), and in night and day, rain and wind for people who reason (45:5). Those verses have their own articles and are not retold here. Ibn Kathir's English abridgement treats 45:1 to 45:5 as one passage and heads it as a directive to contemplate Allah's signs.",
            "bn": "আয়াতটির পরপরই আসে নিদর্শনের কথা: আকাশ ও পৃথিবীতে মুমিনদের জন্য (৪৫:৩), মানুষের সৃষ্টি আর ছড়িয়ে থাকা প্রাণীকুলে দৃঢ় বিশ্বাসীদের জন্য (৪৫:৪), আর রাত-দিন, বৃষ্টি ও বাতাসে বুদ্ধিমানদের জন্য (৪৫:৫)। ওই আয়াতগুলোর আলাদা আলোচনা আছে, এখানে আবার বলা হচ্ছে না। ইবন কাসীরের ইংরেজি সংক্ষেপ ৪৫:১ থেকে ৪৫:৫ আয়াতকে একটি অংশ ধরে আলোচনা করে। এর শিরোনাম দেয় আল্লাহর নিদর্শন নিয়ে চিন্তা করার নির্দেশ।"
          },
          {
            "en": "Then 45:6 comes back to the opening thought: these are the verses of Allah which We recite to you in truth; then in what statement after Allah and His verses will they believe? The same word, ayat, has just named the signs in creation and now names verses recited. The passage begins with the Book's source and returns to it. Then 45:7 and 45:8 describe the person who hears those verses recited and persists in arrogance as if he had not heard.",
            "bn": "তারপর ৪৫:৬ আয়াত ফিরে আসে শুরুর কথায়: এগুলো আল্লাহর আয়াত, যা আমি তোমার কাছে যথাযথভাবে তিলাওয়াত করছি। তাহলে আল্লাহ ও তাঁর আয়াতের পর আর কোন কথায় তারা ঈমান আনবে? যে 'আয়াত' শব্দ একটু আগে সৃষ্টির নিদর্শনের নাম ছিল, এখানে সেটিই তিলাওয়াত করা আয়াতের নাম। অংশটি শুরু হয়েছিল কিতাবের উৎস দিয়ে, আবার সেখানেই ফেরে। এরপর ৪৫:৭ ও ৪৫:৮ আয়াতে আসে সেই লোকের কথা, যে এ আয়াতগুলোর তিলাওয়াত শোনে, তারপর অহংকারে অটল থাকে, যেন কিছুই শোনেনি।"
          },
          {
            "en": "No fetched commentary attaches a hadith to this verse or gives an occasion of revelation for it, so none is offered here. What remains is the verse's plain claim and the habit it invites. Before reading a page of the Qur'an, it is worth recalling, even for a breath, where the page came from: sent down from Allah, the Mighty, the Wise. Read that way, the sentences that follow are heard as address, not as familiar sound.",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই এখানেও তেমন কিছু আনা হচ্ছে না। বাকি থাকে আয়াতের সরল দাবি, আর যে অভ্যাসের দিকে এটি ডাকে। কুরআনের একটি পৃষ্ঠা পড়ার আগে এক নিঃশ্বাসের জন্য হলেও মনে করা যায়, পৃষ্ঠাটি কোথা থেকে এসেছে: মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে নাযিল হয়ে। এভাবে পড়লে পরের বাক্যগুলো কানে আসে সম্বোধন হয়ে, চেনা কোনো আওয়াজ হয়ে নয়।"
          }
        ]
      }
    ]
  },
  "45:4": {
    "sections": [
      {
        "h": {
          "en": "From the Sky to Yourself",
          "bn": "আকাশ থেকে নিজের দিকে"
        },
        "p": [
          {
            "en": "Surah al-Jathiya opens with two letters and a statement about the Book: its revelation is from Allah, the Exalted in Might, the Wise (45:2). Then it begins pointing. In the heavens and the earth are signs for the believers (45:3). The next verse, nine words in the Arabic, brings the pointing closer: wa fi khalqikum wa ma yabuththu min dabbatin ayatun li-qawmin yuqinun. And in your creation, and in what He spreads abroad of moving creatures, are signs for a people who are certain.",
            "bn": "সূরা আল-জাসিয়া শুরু হয় দুটি হরফ আর কিতাব সম্পর্কে একটা ঘোষণা দিয়ে: এ কিতাব নাজিল হয়েছে মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে (৪৫:২)। তারপর শুরু হয় ইশারা। আকাশ আর যমীনে মু'মিনদের জন্য নিদর্শন আছে (৪৫:৩)। পরের আয়াতে আরবিতে মাত্র নয়টি শব্দ, আর ইশারাটা আরও কাছে চলে আসে: ওয়া ফী খালকিকুম ওয়া মা ইয়াবুসসু মিন দাব্বাতিন আয়াতুন লি-কাওমিন ইউকিনূন। তোমাদের সৃষ্টিতে, আর তিনি যে প্রাণী ছড়িয়ে দেন তাতে, নিদর্শন আছে এমন সম্প্রদায়ের জন্য যারা নিশ্চিত বিশ্বাস রাখে।"
          },
          {
            "en": "The order is plain in the text. First the widest frame, the heavens and the earth. Then the reader himself, addressed directly in the plural: your creation. Then the creatures around him. The next verse, 45:5, moves outward again to night and day, rain and wind, and 45:6 asks in what statement, after Allah and His signs, they will believe. This article stays with the nine words in the middle, and with what the commentators consulted for this verse say about them.",
            "bn": "ক্রমটা আয়াতের ভেতরেই স্পষ্ট। প্রথমে সবচেয়ে বড় পরিসর, আকাশ আর যমীন। তারপর পাঠক নিজে, তাকে সরাসরি বহুবচনে ডেকে বলা হয়েছে: তোমাদের সৃষ্টি। তারপর তার চারপাশের প্রাণীকুল। এর পরের আয়াত, ৪৫:৫, আবার বাইরের দিকে যায়, রাত-দিন, বৃষ্টি আর বাতাসের দিকে। আর ৪৫:৬ প্রশ্ন করে, আল্লাহ আর তাঁর আয়াতের পর তারা আর কোন কথায় ঈমান আনবে। এ লেখার বিষয় মাঝখানের ওই নয়টি শব্দ, আর এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো সেগুলো নিয়ে কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Own Making Named First",
          "bn": "প্রথমে নিজের সৃষ্টির কথা"
        },
        "p": [
          {
            "en": "At-Tabari glosses fi khalqikum as in Allah's creating of you, O people. The Muyassar says the same in almost the same words: in your creation, O people. Neither stops to list what that creation involves. Al-Qurtubi, reaching this verse, takes it together with 45:5 and says that all of it has already been treated in full in Surah al-Baqara and elsewhere, a pointer that Ibn Kathir's English abridgement and Ma'arif al-Qur'an also make, both naming 2:164 as the close parallel.",
            "bn": "তাবারী ফী খালকিকুম-এর ব্যাখ্যা দেন এভাবে: হে মানুষ, আল্লাহ যে তোমাদের সৃষ্টি করেছেন তাতে। মুয়াসসার প্রায় একই কথা বলে: হে মানুষ, তোমাদের সৃষ্টিতে। এই সৃষ্টির ভেতরে কী কী আছে, তার তালিকা কেউই দেন না। কুরতুবী এ আয়াতে পৌঁছে একে ৪৫:৫-এর সঙ্গে একত্রে নেন এবং বলেন, এর সবকিছু সূরা আল-বাকারা ও অন্যান্য জায়গায় পূর্ণভাবে আলোচিত হয়ে গেছে। ইবন কাসীরের ইংরেজি সংক্ষেপ আর মাআরিফুল কুরআনও একই দিকে ইশারা করে, আর দুটোই কাছাকাছি অর্থের আয়াত হিসেবে ২:১৬৪-এর কথা বলে।"
          },
          {
            "en": "So the texts read for this verse keep fi khalqikum brief, and this article does the same. It does not add stages of growth, organs or the findings of any science to the commentators' words, because none of them does so here. What the texts do make clear is the shape of the gloss: the creation in question is Allah's act, and the ones created are the people being addressed. The sign is not a distant object. It is the listener, considered as something made.",
            "bn": "তাই এ আয়াতের জন্য পড়া তাফসীরগুলো ফী খালকিকুম নিয়ে অল্প কথাতেই থেমেছে, এ লেখাও তা-ই করবে। বেড়ে ওঠার ধাপ, অঙ্গপ্রত্যঙ্গ বা কোনো বিজ্ঞানের আবিষ্কার এ লেখা তাফসীরকারদের কথার সঙ্গে জুড়ে দেবে না, কারণ তাঁদের কেউ এখানে তা করেননি। তবে ব্যাখ্যার ধরনটা পরিষ্কার। সৃষ্টি করার কাজটা আল্লাহর, আর যাদের সৃষ্টি করা হয়েছে তারা সেই মানুষেরাই, যাদের সঙ্গে কথা বলা হচ্ছে। নিদর্শনটা দূরের কোনো বস্তু নয়। শ্রোতা নিজেই সেই নিদর্শন, যখন সে নিজেকে দেখে একটি সৃষ্টি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Creature That Creeps",
          "bn": "যত প্রাণী চলে ফিরে"
        },
        "p": [
          {
            "en": "Wa ma yabuththu min dabbatin: and what He spreads abroad of moving creatures. At-Tabari explains it as His creating what is scattered in the earth of creatures that creep upon it, and he adds a qualifier: creatures not of your kind. The verse has just named the human being, so the dabba here, on his reading, is everything else that moves. The Muyassar keeps the same picture: the creation of what is scattered in the earth, of creatures that creep upon it.",
            "bn": "ওয়া মা ইয়াবুসসু মিন দাব্বাহ: আর তিনি যে প্রাণী ছড়িয়ে দেন। তাবারী এর ব্যাখ্যা দেন এভাবে: যমীনে যত প্রাণী ছড়িয়ে আছে, যারা তার উপর চলাফেরা করে, তাদের তিনি সৃষ্টি করেছেন। সঙ্গে একটি শর্ত জুড়ে দেন: তোমাদের জাতের বাইরের প্রাণী। আয়াত মাত্রই মানুষের কথা বলেছে, তাই তাঁর পাঠে এখানে দাব্বা মানে বাকি সব চলমান প্রাণী। মুয়াসসারও একই ছবি রাখে: যমীনে ছড়িয়ে থাকা, তার উপর চলাফেরা করা প্রাণীদের সৃষ্টি।"
          },
          {
            "en": "Ibn Kathir widens the frame. He speaks of what is in the heavens and the earth of creatures of differing kinds and species, and he names them: angels, jinn, humans, beasts, birds, wild animals, predators, insects, and the varied sorts in the sea. As-Sa'di likewise speaks of what He has spread in them both, the heavens and the earth, of creatures, and adds the benefits He has placed in them. Where at-Tabari and the Muyassar place the creatures on the earth, Ibn Kathir and as-Sa'di speak of both.",
            "bn": "ইবন কাসীর পরিসরটা বড় করেন। তিনি আকাশ ও যমীনে থাকা নানা জাত ও প্রজাতির সৃষ্টির কথা বলেন, আর নাম ধরে গোনান: ফেরেশতা, জিন, মানুষ, পশু, পাখি, বন্য প্রাণী, শিকারি জন্তু, কীটপতঙ্গ আর সাগরের হরেক রকম প্রাণী। সা'দীও আকাশ ও যমীন দুটোর কথাই বলেন: এ দুইয়ের মধ্যে তিনি যত প্রাণী ছড়িয়ে দিয়েছেন। সঙ্গে যোগ করেন, এদের মধ্যে তিনি কত উপকার রেখে দিয়েছেন। তাবারী আর মুয়াসসার প্রাণীদের রাখেন যমীনে, আর ইবন কাসীর ও সা'দী বলেন দুটোর কথাই।"
          },
          {
            "en": "The two pictures are a difference of scope, not a dispute: none of these commentators argues against another on the point, and this article does not choose between them. What three of them share is the verb's sense. Yabuththu is to spread or scatter, and at-Tabari and the Muyassar gloss it with tafarraqa, what is dispersed, while as-Sa'di repeats the verb itself, ma baththa. The creatures are not simply there; they have been spread, kind after kind, across the places where they live.",
            "bn": "দুই ছবির পার্থক্য পরিসরের, বিরোধের নয়। এ বিষয়ে এই তাফসীরকারদের কেউ অন্যজনের বিরুদ্ধে যুক্তি দেননি, আর এ লেখাও তাঁদের মধ্যে কোনোটি বেছে নিচ্ছে না। তাঁদের তিনজনের মিল ক্রিয়াটির অর্থে। ইয়াবুসসু মানে ছড়িয়ে দেওয়া, ছিটিয়ে দেওয়া। তাবারী আর মুয়াসসার এর ব্যাখ্যায় আনেন তাফাররাকা, অর্থাৎ যা ছড়িয়ে আছে। আর সা'দী ক্রিয়াটিই আবার বলেন: মা বাস্সা। প্রাণীরা এমনি এমনি সেখানে নেই। তাদের ছড়িয়ে দেওয়া হয়েছে, জাতের পর জাত, যার যেখানে বাস সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs for the Certain",
          "bn": "দৃঢ় বিশ্বাসীদের জন্য দলিল"
        },
        "p": [
          {
            "en": "What are these ayat? At-Tabari answers in two words: hujajan wa adillatan, proofs and evidences. The Muyassar uses the same pair. Neither treats the signs as decoration or as wonders to be admired and left. A proof is something that establishes a conclusion. On this gloss your own creation, and the creatures spread around you, are offered to the listener as arguments, each one carrying something it is meant to establish in the mind of whoever weighs it.",
            "bn": "এই আয়াত, অর্থাৎ নিদর্শনগুলো কী? তাবারী উত্তর দেন দুই শব্দে: হুজাজান ওয়া আদিল্লাতান, দলিল ও প্রমাণ। মুয়াসসারও এই জোড়া শব্দই ব্যবহার করে। দুজনের কেউই নিদর্শনকে সাজসজ্জা বা দেখে মুগ্ধ হয়ে চলে যাওয়ার মতো বিস্ময় হিসেবে দেখেন না। দলিলের কাজই কোনো একটা সিদ্ধান্তকে প্রমাণ করা। এ ব্যাখ্যায় আপনার নিজের সৃষ্টি আর চারপাশে ছড়ানো প্রাণীরা শ্রোতার সামনে যুক্তি হয়ে হাজির। যে মন দিয়ে ভেবে দেখে, প্রত্যেকটি তার মনে কোনো একটা কথা প্রমাণ করে দিতে চায়।"
          },
          {
            "en": "For whom? Li-qawmin yuqinun, for a people who are certain. The commentators fill in the object of that certainty differently. At-Tabari says they are certain of the realities of things, so they affirm them and know them to be sound. The Muyassar says they are certain of Allah and His law. Al-Baghawi says they are certain that there is no god other than Him. Ibn Kathir's English abridgement renders the phrase as those who have faith with certainty.",
            "bn": "কাদের জন্য? লি-কাওমিন ইউকিনূন, এমন সম্প্রদায়ের জন্য যারা নিশ্চিত বিশ্বাস রাখে। কিসের ব্যাপারে এই নিশ্চয়তা, সে প্রশ্নে তাফসীরকারদের উত্তর ভিন্ন ভিন্ন। তাবারী বলেন, জিনিসের আসল সত্য সম্পর্কে তারা নিশ্চিত, তাই সেগুলো মেনে নেয় আর জানে যে সেগুলো সঠিক। মুয়াসসার বলে, তারা আল্লাহ ও তাঁর শরীয়ত সম্পর্কে নিশ্চিত। বাগাভী বলেন, তারা নিশ্চিত যে তিনি ছাড়া কোনো ইলাহ নেই। ইবন কাসীরের ইংরেজি সংক্ষেপে এর অর্থ: যারা নিশ্চিত বিশ্বাসের সঙ্গে ঈমান রাখে।"
          },
          {
            "en": "These are not rival positions so much as different angles. At-Tabari's reading is the broadest: the certain are those who acknowledge what is real when they meet it. Al-Baghawi's is the most pointed, tying the certainty to the oneness of Allah. The Muyassar joins belief in Allah to acceptance of what He has prescribed. Together they suggest that the signs are not addressed to a mood but to a settled assent, whatever its object is said to be in each gloss.",
            "bn": "এগুলোকে পরস্পরবিরোধী মত বলার চেয়ে একই কথাকে ভিন্ন ভিন্ন দিক থেকে দেখা বলাই ঠিক। তাবারীর ব্যাখ্যা সবচেয়ে প্রশস্ত: নিশ্চিত বিশ্বাসী তারা, যারা সত্যের মুখোমুখি হলে তা মেনে নেয়। বাগাভীর ব্যাখ্যা সবচেয়ে নির্দিষ্ট, তিনি নিশ্চয়তাকে বেঁধে দেন আল্লাহর একত্বের সঙ্গে। মুয়াসসার আল্লাহর উপর ঈমানের সঙ্গে জুড়ে দেয় তাঁর দেওয়া বিধান মেনে নেওয়াকে। সব মিলিয়ে বোঝা যায়, নিদর্শনগুলো ক্ষণিকের আবেগকে ডাকে না, ডাকে স্থির ও পাকা স্বীকৃতিকে, প্রতিটি ব্যাখ্যায় সেই স্বীকৃতির বিষয় যা-ই বলা হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers, the Certain, the Reasoning",
          "bn": "মু'মিন, নিশ্চিত, বিবেচক"
        },
        "p": [
          {
            "en": "Read the three verses together and the endings change, which anyone can see in the text: signs li-l-mu'minin, for the believers (45:3); li-qawmin yuqinun, for a people who are certain (45:4); li-qawmin ya'qilun, for a people who reason (45:5). Why they change is a question the text does not answer in so many words, and two of the sources consulted for this verse answer it in two different ways. Both are reported here as their authors give them.",
            "bn": "তিনটি আয়াত একসঙ্গে পড়লে যে কেউ দেখবেন, প্রতিটির শেষ কথা বদলে যাচ্ছে: লিল-মু'মিনীন, মু'মিনদের জন্য নিদর্শন (৪৫:৩); লি-কাওমিন ইউকিনূন, নিশ্চিত বিশ্বাসী সম্প্রদায়ের জন্য (৪৫:৪); লি-কাওমিন ইয়া'কিলূন, বিবেক খাটায় এমন সম্প্রদায়ের জন্য (৪৫:৫)। কেন বদলায়, আয়াত নিজে তা স্পষ্ট ভাষায় বলে না। এ আয়াতের জন্য সংগ্রহ করা উৎসের মধ্যে দুটি এর উত্তর দেয় দুই ভিন্নভাবে। দুটোই এখানে তুলে ধরা হলো, লেখকেরা যেভাবে বলেছেন সেভাবে।"
          },
          {
            "en": "Ibn Kathir's English abridgement reads the sequence as a climb. Allah said first, signs for the believers, then for those who have faith with certainty, then for those who understand, thus ascending from an honourable stage to a more honourable stage, higher in grade. On this reading each ending names a station above the last, and the verse on human beings and creatures sits at the middle rung, above belief and below understanding.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপ এ ক্রমকে দেখে ওপরে ওঠার সিঁড়ি হিসেবে। আল্লাহ প্রথমে বলেছেন মু'মিনদের জন্য নিদর্শন, তারপর যারা নিশ্চিত বিশ্বাসের সঙ্গে ঈমান রাখে তাদের জন্য, তারপর যারা বোঝে তাদের জন্য। এভাবে এক সম্মানিত স্তর থেকে আরও সম্মানিত ও উঁচু মর্যাদার স্তরে ওঠা। এ পাঠে প্রতিটি সমাপ্তি আগেরটির চেয়ে উঁচু এক স্তরের নাম। আর মানুষ ও প্রাণীকুলের এই আয়াতটি থাকে মাঝের ধাপে, ঈমানের ওপরে, বোঝার নিচে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the same endings by who benefits. It calls them stylistic variations, but finds more in them. The first, it says, indicates that only those who have faith will benefit. The second will benefit people who may not embrace faith at once but do develop certainty in their hearts that these signs point to the Oneness of Allah, a certainty that may one day turn into faith. The third reaches those not yet firm in belief who have a sound heart to understand.",
            "bn": "মাআরিফুল কুরআন একই সমাপ্তিগুলো পড়ে কে উপকৃত হয় সেই দিক থেকে। একে বলে বর্ণনাভঙ্গির বৈচিত্র্য, তবে এর মধ্যে আরও কিছু খুঁজে পায়। তার মতে প্রথমটি বোঝায়, উপকার পাবে কেবল ঈমানদারেরা। দ্বিতীয়টির উপকার পাবে এমন লোকেরা, যারা হয়তো সঙ্গে সঙ্গে ঈমান আনে না, কিন্তু অন্তরে এই নিশ্চয়তা জন্মায় যে নিদর্শনগুলো আল্লাহর একত্বের দিকেই ইশারা করে। আর এই নিশ্চয়তা হয়তো একদিন ঈমানে পরিণত হবে। তৃতীয়টি পৌঁছায় তাদের কাছে, যারা এখনো বিশ্বাসে দৃঢ় নয়, তবে বোঝার মতো সুস্থ অন্তর রাখে।"
          },
          {
            "en": "The two accounts do not line up. In Ibn Kathir's abridgement the certain stand above the believers; in Ma'arif al-Qur'an the certainty of 45:4 can belong to someone who has not yet believed. Ma'arif adds that people without sound intellect, or unwilling to use it, stay unconvinced even if thousands of proofs are set before them. Both readings are kept here as they stand, with their authors' names on them, and neither is preferred.",
            "bn": "দুই ব্যাখ্যা এক জায়গায় মেলে না। ইবন কাসীরের সংক্ষেপে নিশ্চিত বিশ্বাসীদের স্থান মু'মিনদের ওপরে। মাআরিফুল কুরআনে ৪৫:৪-এর নিশ্চয়তা এমন কারও হতে পারে, যে এখনো ঈমান আনেনি। মাআরিফ আরও বলে, যাদের সুস্থ বিবেক নেই, কিংবা যারা তা কাজে লাগাতে চায় না, তাদের সামনে হাজার হাজার প্রমাণ রাখলেও তারা মানে না। দুটো পাঠই এখানে যেমন আছে তেমন রাখা হলো, লেখকদের নামসহ। কোনোটিকে প্রাধান্য দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ayatun and Ayatin",
          "bn": "আয়াতুন ও আয়াতিন"
        },
        "p": [
          {
            "en": "One word in this verse is read in two ways. Al-Qurtubi reports that the general reading is ayatun, with damma, both here and in 45:5, while Hamza and al-Kisa'i read ayatin, with kasra, in both. Al-Baghawi names Hamza, al-Kisa'i and Ya'qub for ayatin, and says the others read ayatun. Al-Qurtubi adds that there is no disagreement over 45:3, where la-ayatin is the noun of inna and its predicate is fi s-samawati.",
            "bn": "এ আয়াতের একটি শব্দ দুইভাবে পড়া হয়। কুরতুবী জানান, সাধারণ কিরাআত হলো আয়াতুন, পেশ দিয়ে, এখানে এবং ৪৫:৫-এও। আর হামযা ও কিসাঈ দুই জায়গাতেই পড়েন আয়াতিন, যের দিয়ে। বাগাভী আয়াতিন-এর জন্য নাম নেন হামযা, কিসাঈ ও ইয়াকুবের, আর বলেন বাকিরা পড়েন আয়াতুন। কুরতুবী আরও বলেন, ৪৫:৩ নিয়ে কোনো মতভেদ নেই। সেখানে লা-আয়াতিন হলো ইন্না-র ইসম, আর তার খবর ফিস-সামাওয়াতি।"
          },
          {
            "en": "The grammar each gives is short. Ayatin, al-Qurtubi says, is joined to what inna governed, as if the verse said: inna fi khalqikum ... ayatin. Al-Baghawi says it refers back to la-ayatin and stands in the accusative position. For ayatun, al-Qurtubi's discussion, which runs on into 45:5, says it is read on the position of inna together with what it governed, or else as a fresh start, a subject with what precedes as its predicate, one sentence joined to another. Al-Baghawi calls it isti'naf and cites the Arab saying in which the second noun may be accusative or nominative.",
            "bn": "দুজনেই ব্যাকরণের কথা বলেন সংক্ষেপে। কুরতুবী বলেন, আয়াতিন যুক্ত হয়েছে ইন্না যার উপর কাজ করেছে তার সঙ্গে, যেন আয়াতটি বলছে: ইন্না ফী খালকিকুম ... আয়াতিন। বাগাভী বলেন, এটি লা-আয়াতিন-এর দিকে ফিরে যায় এবং যবরের অবস্থানে আছে। আয়াতুন নিয়ে কুরতুবীর আলোচনা ৪৫:৫ পর্যন্ত গড়ায়। তিনি বলেন, এটি পড়া হয় ইন্না ও তার আমলসহ পুরো অংশের অবস্থান ধরে। অথবা নতুন করে শুরু হিসেবে: আগের অংশ খবর, এটি মুবতাদা, এক বাক্যের সঙ্গে আরেক বাক্য জোড়া। বাগাভী একে বলেন ইস্তি'নাফ, আর আরবদের একটি কথা উদ্ধৃত করেন, যেখানে দ্বিতীয় বিশেষ্যে যবর বা পেশ দুটোই চলে।"
          },
          {
            "en": "At-Tabari gives the fullest account. He says the general readers of Medina and Basra, and some of Kufa, read ayatun as a subject, not referring it back to 45:3, while the general readers of Kufa read ayatin, with kasra in the sense of the accusative, referring it back. Later readers of ayatin, he reports, claimed that in Ubayy's reading all three verses carry la-ayatin with the lam. At-Tabari answers that this is no proof, since no sound narration of it from Ubayy exists.",
            "bn": "সবচেয়ে বিস্তারিত বিবরণ তাবারীর। তিনি বলেন, মদীনা ও বসরার সাধারণ কারীরা, আর কূফার কেউ কেউ, আয়াতুন পড়েন মুবতাদা হিসেবে, ৪৫:৩-এর দিকে ফিরিয়ে না নিয়ে। আর কূফার সাধারণ কারীরা পড়েন আয়াতিন, যের দিয়ে কিন্তু যবরের অর্থে, ৪৫:৩-এর দিকে ফিরিয়ে। তিনি জানান, পরবর্তী যুগের যারা আয়াতিন পড়েন, তারা দাবি করেছিলেন উবাই (রাঃ)-এর কিরাআতে তিনটি আয়াতেই লাম-সহ লা-আয়াতিন আছে। তাবারীর জবাব, এটা কোনো দলিল নয়, কারণ উবাই (রাঃ) থেকে এ বিষয়ে কোনো সহীহ বর্ণনা নেই।"
          },
          {
            "en": "Even if it were sound, at-Tabari goes on, it would not settle the case, since the Arabs can put the lam on the predicate of a clause that follows one governed by inna, and he cites a line of Humayd ibn Thawr al-Hilali to show it. His verdict states no preference: the two are widely spread readings in the cities, read by learned reciters, both sound in meaning, and whoever reads with either is correct.",
            "bn": "তাবারী আরও বলেন, বর্ণনাটা সহীহ হলেও তাতে বিষয়টার মীমাংসা হতো না। কারণ ইন্না-যুক্ত বাক্যের পরে আসা বাক্যের খবরেও আরবরা লাম বসাতে পারে, আর তা দেখাতে তিনি হুমাইদ ইবন সাওর আল-হিলালীর একটি কবিতার চরণ উদ্ধৃত করেন। তাঁর রায়ে কোনো পক্ষকে অগ্রাধিকার নেই। দুই কিরাআতই বিভিন্ন নগরে ব্যাপকভাবে প্রচলিত কিরাআত, বিজ্ঞ কারীরা দুটোই পড়েছেন, অর্থের দিক থেকে দুটোই বিশুদ্ধ, আর যে-কোনোটি দিয়ে পড়লে পাঠক সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added to the Texts",
          "bn": "উৎসের বাইরে কিছু নয়"
        },
        "p": [
          {
            "en": "Some things are absent, and saying so is part of reading honestly. None of the commentaries consulted for this verse attaches a hadith to it, so none is cited here. None gives an occasion of revelation for it. None explains fi khalqikum through embryology or any modern science, and this article does not either. The subjection of all that is in the heavens and the earth comes later, in 45:13, and has its own article.",
            "bn": "কিছু জিনিস এখানে নেই, আর সেটা বলাও সৎভাবে পড়ার অংশ। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হচ্ছে না। কোনো তাফসীর এর শানে নুযূলও দেয়নি। ভ্রূণবিদ্যা বা আধুনিক কোনো বিজ্ঞান দিয়ে কেউ ফী খালকিকুম ব্যাখ্যা করেননি, এ লেখাও করবে না। আকাশ ও যমীনের সবকিছু অধীন করে দেওয়ার কথা আসে পরে, ৪৫:১৩-এ, আর তার আলাদা লেখা আছে।"
          },
          {
            "en": "What remains is enough. The verse gives two places to look, the self and the creatures, and one kind of person who reads them rightly. The commentators give the words their sense, record a reading in two forms that at-Tabari accepts equally, and disagree openly over why the endings shift. Nothing in that needs to be padded with more than the sources say in order to do its work on the reader.",
            "bn": "যা আছে, তা-ই যথেষ্ট। আয়াত তাকানোর দুটো জায়গা দেখিয়ে দেয়, নিজের সত্তা আর প্রাণীকুল। আর বলে এক শ্রেণির মানুষের কথা, যারা এগুলো ঠিকভাবে পড়তে পারে। তাফসীরকারেরা শব্দগুলোর অর্থ বলে দেন। একটি শব্দের দুই রকম কিরাআত লিখে রাখেন, তাবারী যার দুটোকেই সমানভাবে মেনে নেন। আর আয়াতের শেষ কথাটা কেন বদলায়, তা নিয়ে খোলাখুলি ভিন্নমত রাখেন। পাঠকের মনে কাজ করার জন্য এর সঙ্গে উৎসের বাইরের কিছু জুড়ে দেওয়ার দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Close at Home",
          "bn": "কাছের নিদর্শনে চোখ রাখা"
        },
        "p": [
          {
            "en": "The movement of 45:3 and 45:4 suggests a practice. After looking up at the sky, look at your own hands, at the breath you did not start, at the body you live in without having designed it. Then look at what moves around you: a crow on a wall, ants along a step, a cat crossing the road. Each, on at-Tabari's gloss, is offered as a proof, not as scenery.",
            "bn": "৪৫:৩ থেকে ৪৫:৪-এ চোখ যেভাবে সরে আসে, তা থেকে একটা অভ্যাসের ইঙ্গিত মেলে। আকাশের দিকে তাকানোর পর নিজের হাতের দিকে তাকান, যে শ্বাস আপনি শুরু করেননি তার দিকে, যে শরীরে আপনি থাকেন অথচ যার নকশা আপনার করা নয় তার দিকে। তারপর তাকান চারপাশে যারা চলাফেরা করে তাদের দিকে: দেয়ালের উপর একটা কাক, সিঁড়ি বেয়ে চলা পিঁপড়ের সারি, রাস্তা পার হওয়া একটা বিড়াল। তাবারীর ব্যাখ্যায় এদের প্রত্যেকেই দলিল হিসেবে হাজির, দৃশ্যপট হিসেবে নয়।"
          },
          {
            "en": "And then ask the question the verse's ending raises, whichever commentator's account of it you follow: does this looking leave me more certain than before? The signs are spread for a people who are certain. The hope is to be counted among them, so that what is seen is also acknowledged, and what is acknowledged settles into a conviction that does not need to be argued afresh each morning.",
            "bn": "তারপর নিজেকে সেই প্রশ্নটা করুন, যা আয়াতের শেষ কথাটা তোলে। এর ব্যাখ্যায় আপনি যে তাফসীরকারকেই মানুন, প্রশ্নটা একই: এই দেখা কি আমাকে আগের চেয়ে বেশি নিশ্চিত করল? নিদর্শনগুলো ছড়িয়ে আছে নিশ্চিত বিশ্বাসী সম্প্রদায়ের জন্য। আশা এটুকুই, যেন তাদের মধ্যে গণ্য হওয়া যায়। যা চোখে দেখা হলো, তা যেন মনেও মেনে নেওয়া হয়। আর যা মেনে নেওয়া হলো, তা যেন এমন পাকা বিশ্বাসে স্থির হয়, যাকে প্রতিদিন সকালে নতুন করে যুক্তি দিয়ে দাঁড় করাতে হয় না।"
          }
        ]
      }
    ]
  },
  "45:5": {
    "sections": [
      {
        "h": {
          "en": "Night, Rain and the Wind",
          "bn": "রাত, বৃষ্টি আর বাতাস"
        },
        "p": [
          {
            "en": "Surah al-Jathiya has begun pointing. There are signs in the heavens and the earth for the believers (45:3), and signs in your own creation and in the creatures He spreads abroad for a people who are certain (45:4). The third verse turns outward again, and it is the longest of the three, twenty words in the Arabic: wa-khtilafi al-layli wan-nahari wa ma anzala Allahu mina as-sama'i min rizqin fa-ahya bihi al-arda ba'da mawtiha wa tasrifi ar-riyahi ayatun li-qawmin ya'qilun.",
            "bn": "সূরা আল-জাসিয়া ইশারা করতে শুরু করেছে। আকাশ আর যমীনে মু'মিনদের জন্য নিদর্শন আছে (৪৫:৩)। তোমাদের নিজেদের সৃষ্টিতে আর তিনি যে প্রাণী ছড়িয়ে দেন তাতে নিদর্শন আছে নিশ্চিত বিশ্বাসীদের জন্য (৪৫:৪)। তৃতীয় আয়াতটি আবার দৃষ্টিকে বাইরের দিকে ফিরিয়ে নেয়। তিনটির মধ্যে এটিই দীর্ঘতম, আরবিতে ২০টি শব্দ: ওয়াখতিলাফিল লাইলি ওয়ান-নাহারি ওয়া মা আনযালাল্লাহু মিনাস সামা-ই মির রিযকিন ফা-আহইয়া বিহিল আরদা বা'দা মাওতিহা ওয়া তাসরীফির রিয়াহি আয়াতুল লি-কাওমিই ইয়া'কিলূন।"
          },
          {
            "en": "And in the alternation of night and day, and in what Allah sends down from the sky of provision, giving life by it to the earth after its death, and in the turning of the winds, are signs for a people who reason. Four things are named: a cycle, a sending down, a revival and a turning. None of them is begun or halted by the one who hears the verse. This article takes them in order, with what the commentaries fetched for this verse say of each, and then turns to the ending.",
            "bn": "অর্থাৎ রাত ও দিনের আবর্তনে, আল্লাহ আকাশ থেকে যে রিযিক নামান আর তা দিয়ে মৃত যমীনকে আবার জীবিত করেন তাতে, আর বাতাসের ঘুরিয়ে দেওয়ায় নিদর্শন আছে সেই সম্প্রদায়ের জন্য, যারা বুদ্ধি খাটায়। চারটি জিনিসের নাম এসেছে: একটি চক্র, একটি নামিয়ে দেওয়া, একটি পুনর্জীবন আর একটি ঘুরিয়ে দেওয়া। যে মানুষ আয়াতটি শোনে, এর কোনোটাই তার হাতে শুরু হয় না, তার হাতে থামেও না। এ প্রবন্ধ এগুলোকে একে একে নেবে। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, প্রতিটি সম্পর্কে সেগুলো কী বলে তা দেখবে, তারপর যাবে আয়াতের শেষ কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkness, Then Brightness",
          "bn": "অন্ধকার, তারপর আলো"
        },
        "p": [
          {
            "en": "At-Tabari reads ikhtilaf as succession, and he turns the phrase toward the listener: the alternation of night and day, O people, and their following one another upon you, this one with its darkness and blackness and that one with its light and brightness. The Muyassar keeps his words, their succession upon you. Ibn Kathir adds a pair of words that carry the weight: da'ibayn la yafturan, the two keep going and never slacken, the one with its darkness and the other with its light.",
            "bn": "তাবারী ইখতিলাফ শব্দের অর্থ নেন একটির পর আরেকটির আসা। আর কথাটা তিনি ঘুরিয়ে দেন শ্রোতার দিকে: হে মানুষ, রাত আর দিনের আবর্তন, তোমাদের উপর একটির পর আরেকটির আসা। একটি আসে তার আঁধার আর কালো নিয়ে, অন্যটি তার আলো আর ঔজ্জ্বল্য নিয়ে। মুয়াসসারও তাঁর কথাই রাখে: তোমাদের উপর পালা করে আসা। ইবন কাসীর দুটি শব্দ যোগ করেন, যার উপর পুরো ভার: দা'ইবাইনি লা ইয়াফতুরান। অর্থাৎ দুটি অবিরাম চলছে, কখনো ঢিলে পড়ে না, একটি তার অন্ধকার নিয়ে, অন্যটি তার আলো নিয়ে।"
          },
          {
            "en": "None of them says more here, and al-Qurtubi gives the reason for his own brevity: all of this, he says, was treated in full in Surah al-Baqara and elsewhere. The longer discussion of ikhtilaf belongs to 2:164, which has its own article. What 45:5 offers in these glosses is the address. In at-Tabari's wording the cycle is not described from the outside; it happens upon you, O people, every evening and every dawn, whether or not anyone stops to notice it.",
            "bn": "এখানে তাঁরা কেউ এর বেশি বলেন না। কুরতুবী নিজের সংক্ষেপের কারণও জানিয়ে দেন: এসবের পূর্ণ আলোচনা সূরা আল-বাকারায় ও অন্যত্র আগেই হয়ে গেছে। ইখতিলাফ নিয়ে দীর্ঘ আলোচনার জায়গা তাই ২:১৬৪, যার আলাদা প্রবন্ধ আছে। এই ব্যাখ্যাগুলোতে ৪৫:৫ যা দেয় তা হলো সম্বোধন। তাবারীর ভাষায় চক্রটিকে বাইরে থেকে বর্ণনা করা হয়নি। হে মানুষ, এটা ঘটছে তোমাদের উপর, প্রতি সন্ধ্যায়, প্রতি ভোরে, কেউ থেমে খেয়াল করুক বা না করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain Called by Its Fruit",
          "bn": "ফলের নামে বৃষ্টির নাম"
        },
        "p": [
          {
            "en": "Then wa ma anzala Allahu mina as-sama'i min rizqin: and what Allah sends down from the sky of provision. The verse does not say water. Five of the commentaries fetched for this verse gloss the word, and all five identify the provision as rain. Al-Qurtubi and the Muyassar simply name it, al-matar. At-Tabari and al-Baghawi call it al-ghayth, and both say why it counts as provision: at-Tabari, because by it the earth brings out the provisions and food of Allah's servants; al-Baghawi, because it is the cause of those provisions.",
            "bn": "তারপর ওয়া মা আনযালাল্লাহু মিনাস সামা-ই মির রিযক: আর আল্লাহ আকাশ থেকে যে রিযিক নামান। আয়াত এখানে পানি বলেনি। এ আয়াতের জন্য পড়া তাফসীরগুলোর পাঁচটি শব্দটির ব্যাখ্যা দেয়, আর পাঁচটিই এই রিযিককে বৃষ্টি বলে চিনিয়েছে। কুরতুবী আর মুয়াসসার সরাসরি নাম বলে দেন: আল-মাতার, বৃষ্টি। তাবারী আর বাগাভী একে বলেন আল-গাইস, আর দুজনেই জানান কেন একে রিযিক বলা হলো। তাবারীর মতে, কারণ এর দ্বারাই যমীন আল্লাহর বান্দাদের রিযিক আর খাবার বের করে আনে। বাগাভীর মতে, কারণ বান্দাদের রিযিক আসে এরই মাধ্যমে।"
          },
          {
            "en": "Ibn Kathir states the reasoning in one clause: He called it rizq because by it rizq comes about. He adds a detail of timing as well. Allah sends the rain down from the clouds fi waqti al-hajati ilayhi, at the time it is needed. So five glosses agree on what the word points to, and three of them give the same logic for the name: the rain is called provision because provision grows from it.",
            "bn": "ইবন কাসীর যুক্তিটা এক বাক্যে বলে দেন: একে রিযিক বলা হয়েছে, কারণ এর দ্বারাই রিযিক হাসিল হয়। সময়ের একটা কথাও তিনি যোগ করেন। আল্লাহ মেঘ থেকে বৃষ্টি নামান ফী ওয়াকতিল হাজাতি ইলাইহি, যখন তার প্রয়োজন পড়ে। তাহলে শব্দটি কীসের দিকে ইশারা করছে, তা নিয়ে পাঁচটি ব্যাখ্যা একমত। আর নামকরণের একই যুক্তি দেন তাঁদের তিনজন: বৃষ্টিকে রিযিক বলা হয়েছে, কারণ রিযিক তা থেকেই জন্মায়।"
          },
          {
            "en": "Ibn Kathir also sets this verse beside 2:164 and quotes that verse in full, and Ma'arif al-Qur'an names the same parallel. Read side by side, the two show one difference of wording: where 2:164 says min ma'in, of water, 45:5 says min rizqin, of provision. None of the commentaries fetched here remarks on it. Ma'arif says only that the argument in the two places differs slightly, and points readers to ar-Razi's Tafsir Kabir for the finer points without giving them itself.",
            "bn": "ইবন কাসীর এ আয়াতকে ২:১৬৪-এর পাশে রাখেন এবং সে আয়াত পুরোটা উদ্ধৃত করেন। মাআরিফুল কুরআনও একই মিলের কথা বলে। দুটি পাশাপাশি পড়লে শব্দের একটা পার্থক্য চোখে পড়ে। ২:১৬৪ বলে মিম মা-ইন, পানি থেকে। আর ৪৫:৫ বলে মির রিযকিন, রিযিক থেকে। এখানে পড়া কোনো তাফসীর এ পার্থক্য নিয়ে কিছু বলে না। মাআরিফ শুধু এটুকু বলে যে দুই জায়গার যুক্তিতে সামান্য পার্থক্য আছে। সূক্ষ্ম দিকগুলোর জন্য পাঠককে সে পাঠায় রাযীর তাফসীরে কাবীরের কাছে, নিজে সেগুলো তুলে ধরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground That Lay Still",
          "bn": "যে মাটি নিথর পড়ে ছিল"
        },
        "p": [
          {
            "en": "Fa-ahya bihi al-arda ba'da mawtiha: and gives life by it to the earth after its death. At-Tabari's gloss is the fullest. The rain, he says, made the dead earth grow, until it stirred with plants and crops after its death, and he explains that death in three phrases: after its drought, its dearth, and its having become ground with no growth in it and no crop. The Muyassar says after its dryness, and keeps the same picture of the earth stirring with plants and crops.",
            "bn": "ফা-আহইয়া বিহিল আরদা বা'দা মাওতিহা: আর তা দিয়ে যমীনকে তার মৃত্যুর পর জীবিত করেন। তাবারীর ব্যাখ্যা সবচেয়ে বিস্তারিত। তিনি বলেন, বৃষ্টি মৃত যমীনে ফসল ফলাল, এমনকি মৃত্যুর পর সে চারা আর শস্যে নড়ে উঠল। সেই মৃত্যুকে তিনি খুলে বলেন তিনটি কথায়: খরার পর, অভাবের পর, আর এমন মাটি হয়ে যাওয়ার পর, যাতে না কোনো চারা গজায়, না কোনো ফসল। মুয়াসসার বলে, শুকিয়ে যাওয়ার পর। চারা আর শস্যে যমীনের নড়ে ওঠার ছবিটা সেও রেখে দেয়।"
          },
          {
            "en": "Ibn Kathir uses the word hamida: after it had lain still, with no plant in it and nothing at all. As-Sa'di's comment on this verse looks back over everything named. All of these, he says, are clear signs and plain proofs of the truthfulness of this great Qur'an and the soundness of the wisdom and rulings it contains, and they point as well to Allah's perfection and to the resurrection and the raising of the dead. He names the resurrection among what the signs show, and leaves it there.",
            "bn": "ইবন কাসীর ব্যবহার করেন হামিদা শব্দটি: যখন তা নিথর পড়ে ছিল, তাতে কোনো চারা ছিল না, কিছুই ছিল না। সা’দী এ আয়াতে এসে আগের সব কিছুর দিকে ফিরে তাকান। তিনি বলেন, এ সবই সুস্পষ্ট নিদর্শন আর পরিষ্কার দলিল। এগুলো প্রমাণ করে মহান এই কুরআন সত্য, আর তাতে যে হিকমত ও বিধান আছে তা সঠিক। এগুলো আরও নির্দেশ করে আল্লাহর পূর্ণতার দিকে, আর পুনরুত্থান ও হাশরের দিকে। নিদর্শনগুলো যা দেখায় তার মধ্যে তিনি পুনরুত্থানের নাম নেন, আর সেখানেই থামেন।"
          },
          {
            "en": "He does not set out how the signs show it, and this article does not supply the argument for him. What the verse's own words show is simpler. The same ground is called dead and then alive, and the change is credited to Allah through something sent down from above. Whoever has walked over cracked earth in a dry month and then over the same field after rain has seen the two words of the verse, mawt and ihya', on one patch of soil.",
            "bn": "নিদর্শনগুলো কীভাবে তা দেখায়, সে যুক্তি তিনি খুলে বলেন না, এ প্রবন্ধও তাঁর হয়ে সে যুক্তি সাজাবে না। আয়াতের নিজের শব্দ যা দেখায় তা আরও সরল। একই মাটিকে প্রথমে মৃত বলা হয়েছে, পরে জীবিত। আর বদলটা হয়েছে আল্লাহর কাজে, উপর থেকে নামানো এক জিনিসের মাধ্যমে। শুকনো মাসে ফাটা মাটির উপর দিয়ে যে হেঁটেছে, আবার বৃষ্টির পর সেই একই মাঠ পেরিয়েছে, সে আয়াতের দুটি শব্দ, মাওত আর ইহইয়া, এক টুকরো মাটিতেই দেখে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds From Every Quarter",
          "bn": "সব দিক থেকে বাতাস"
        },
        "p": [
          {
            "en": "Wa tasrifi ar-riyah: and the turning of the winds. At-Tabari reads it as Allah's turning of them for you: now north and now south, at times the saba and at others the dabur, li-manafi'ikum, for your benefit. The Muyassar says from every direction, and again for your benefit. Ibn Kathir gives the same four names, the south wind and the north, the dabur and the saba, the last pair appearing in his English abridgement as easterly and westerly winds.",
            "bn": "ওয়া তাসরীফির রিয়াহ: আর বাতাসের ঘুরিয়ে দেওয়া। তাবারী এর অর্থ নেন, তোমাদের জন্য আল্লাহ বাতাসকে ঘুরিয়ে দেন। কখনো উত্তরে, কখনো দক্ষিণে, কখনো সাবা, কখনো দাবূর, লি-মানাফি'ইকুম, তোমাদের উপকারের জন্য। মুয়াসসার বলে, সব দিক থেকে, আর সেও বলে তোমাদের উপকারের জন্য। ইবন কাসীরও এই চারটি নামই আনেন: দক্ষিণের বাতাস আর উত্তরের, দাবূর আর সাবা। তাঁর ইংরেজি সংক্ষেপে শেষ জোড়াটি এসেছে পূবালি আর পশ্চিমা বাতাস হিসেবে।"
          },
          {
            "en": "Ibn Kathir then sorts them in further ways: winds of the sea and winds of the land, winds of the night and winds of the day. And he sorts them by what they do. Some are for rain. Some are for liqah, pollination. Some are ghidha'un lil-arwah, nourishment for the spirits. And some are 'aqim, barren, producing nothing. He offers the list as his gloss on the single word tasrif, a description of variety drawn from what people could feel and see.",
            "bn": "এরপর ইবন কাসীর বাতাসকে আরও কয়েকভাবে ভাগ করেন: সাগরের বাতাস আর স্থলের বাতাস, রাতের বাতাস আর দিনের বাতাস। কাজ অনুযায়ীও ভাগ করেন। কোনোটা বৃষ্টির জন্য। কোনোটা লিকাহ, অর্থাৎ পরাগায়নের জন্য। কোনোটা গিযা'উন লিল-আরওয়াহ, প্রাণের খোরাক। আর কোনোটা 'আকীম, বন্ধ্যা, কিছুই জন্মায় না। তাসরীফ এই একটি শব্দের ব্যাখ্যা হিসেবেই তিনি তালিকাটা দেন। মানুষ যা গায়ে টের পায় আর চোখে দেখে, তা থেকেই বৈচিত্র্যের এই বর্ণনা।"
          },
          {
            "en": "That is where the article's own voice stops. None of the commentators consulted explains the winds through any modern science, and nothing is added to them here. What they give is a picture a listener in any age can check against his own day: wind from this side and then from that, by night and by day, sometimes bringing rain and sometimes bringing nothing. In at-Tabari's gloss the turning is His and the benefit is yours.",
            "bn": "প্রবন্ধের নিজের কথা এখানেই শেষ। যে তাফসীরকারদের পড়া হয়েছে, তাঁদের কেউ আধুনিক কোনো বিজ্ঞান দিয়ে বাতাসের ব্যাখ্যা দেননি, এখানেও তাঁদের কথার সঙ্গে কিছু জোড়া হচ্ছে না। তাঁরা যে ছবি দেন, যে কোনো যুগের শ্রোতা নিজের দিনের সঙ্গে তা মিলিয়ে নিতে পারে। বাতাস একবার এক দিক থেকে, তারপর অন্য দিক থেকে। রাতে আর দিনে। কখনো বৃষ্টি নিয়ে আসে, কখনো কিছুই আনে না। তাবারীর ব্যাখ্যায় ঘোরানোটা তাঁর, আর উপকারটা তোমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy if He Wills",
          "bn": "তিনি চাইলে রহমত"
        },
        "p": [
          {
            "en": "At-Tabari records a second reading, introduced with qad qila, it has been said: that the turning meant is the winds' being sent sometimes as mercy and sometimes as punishment. He names who said it, with his chain through Ma'mar to Qatada, whose words are short: its turning is that if He wills He makes it mercy, and if He wills He makes it punishment. At-Tabari reports it after his own gloss of directions and benefits, and adds nothing to it.",
            "bn": "তাবারী আরেকটি ব্যাখ্যা উল্লেখ করেন কাদ কীলা বলে, অর্থাৎ বলা হয়েছে: ঘুরিয়ে দেওয়া মানে বাতাসকে কখনো রহমত হিসেবে পাঠানো, কখনো আযাব হিসেবে। কে বলেছেন তাও তিনি জানান, মা'মার হয়ে কাতাদা পর্যন্ত নিজের সনদে। কাতাদার কথা ছোট্ট: বাতাসের ঘুরিয়ে দেওয়া হলো, তিনি চাইলে একে রহমত বানান, চাইলে আযাব বানান। দিক আর উপকার নিয়ে নিজের ব্যাখ্যার পরে তাবারী এটি উল্লেখ করেন, এর সঙ্গে আর কিছু যোগ করেন না।"
          },
          {
            "en": "The two readings fit the same three words. One looks at where the wind comes from, the other at what it brings. Ibn Kathir's list holds wind that brings rain and wind that is barren, though he does not use the word punishment. The 2:164 article takes up at-Tabari's longer treatment of the phrase there, and it is not repeated. Here Qatada's sentence is enough to change how a breeze is felt: the same air, sent by the same Lord, can arrive as either.",
            "bn": "একই তিনটি শব্দে দুটি ব্যাখ্যাই খাপ খায়। একটি দেখে বাতাস কোথা থেকে আসে, অন্যটি দেখে বাতাস কী নিয়ে আসে। ইবন কাসীরের তালিকায় বৃষ্টি আনা বাতাসও আছে, বন্ধ্যা বাতাসও আছে, যদিও আযাব শব্দটি তিনি ব্যবহার করেননি। ২:১৬৪ আয়াতে তাবারী এ বাক্যাংশ নিয়ে যে দীর্ঘ আলোচনা করেছেন, তা সে আয়াতের প্রবন্ধে এসেছে, এখানে আর বলা হচ্ছে না। এখানে কাতাদার একটি বাক্যই যথেষ্ট, মৃদু হাওয়াকেও তা অন্যভাবে অনুভব করায়। একই রবের পাঠানো একই বাতাস দুটোর যেকোনোটা হয়ে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Third Ending Stands",
          "bn": "তৃতীয় সমাপ্তির জায়গা"
        },
        "p": [
          {
            "en": "Li-qawmin ya'qilun: for a people who reason. At-Tabari calls the signs adilla and hujaj, evidences and proofs of Allah against His creation, for people who understand from Allah His proofs and grasp what He admonishes them with. Read with 45:3 and 45:4, the ending completes a sequence: believers, the certain, those who reason. Ibn Kathir calls it a taraqqin, a rising from a noble state to one nobler and higher. On his account the people who reason, named in this verse, stand at the top.",
            "bn": "লি-কাওমিই ইয়া'কিলূন: সেই সম্প্রদায়ের জন্য, যারা বুদ্ধি খাটায়। তাবারী নিদর্শনগুলোকে বলেন আদিল্লা ও হুজাজ, সৃষ্টির উপর আল্লাহর দলিল ও প্রমাণ। এগুলো তাদের জন্য, যারা আল্লাহর কাছ থেকে তাঁর প্রমাণ বুঝে নেয়, আর তিনি যে উপদেশ দেন তা ধরতে পারে। ৪৫:৩ ও ৪৫:৪-এর সঙ্গে মিলিয়ে পড়লে এই সমাপ্তি একটি ধারা পূর্ণ করে: মু'মিন, নিশ্চিত বিশ্বাসী, বুদ্ধি খাটানো মানুষ। ইবন কাসীর একে বলেন তারাক্কী, এক মর্যাদাপূর্ণ অবস্থা থেকে তার চেয়েও উঁচু ও সম্মানিত অবস্থায় ওঠা। তাঁর হিসাবে এ আয়াতে যাদের নাম এসেছে, বুদ্ধি খাটানো সেই মানুষেরাই সবার উপরে।"
          },
          {
            "en": "Ma'arif al-Qur'an places the third ending differently. It sees all three as stylistic variations that also say who benefits. The third, it says, could benefit people who may not yet be believers, or firm in belief, but who have a sound heart to understand; if they search the signs with deep insight, they will in the end reach faith and firm belief. Here ya'qilun reaches furthest outward rather than highest up. The 45:4 article sets both readings out in full; neither is preferred.",
            "bn": "মাআরিফুল কুরআন তৃতীয় সমাপ্তিকে রাখে অন্য জায়গায়। তার চোখে তিনটিই বর্ণনাভঙ্গির ভিন্নতা, তবে এতে এটাও বলা আছে যে উপকার পাবে কারা। তৃতীয়টি সম্পর্কে সে বলে, এর উপকার পেতে পারে এমন মানুষও, যারা হয়তো এখনো মু'মিন নয়, বা বিশ্বাসে দৃঢ় নয়, কিন্তু যাদের বোঝার মতো সুস্থ অন্তর আছে। গভীর দৃষ্টি নিয়ে নিদর্শনগুলো খুঁজলে শেষ পর্যন্ত তারা ঈমান আর দৃঢ় বিশ্বাসে পৌঁছাবে। এখানে ইয়া'কিলূন সবচেয়ে উঁচুতে নয়, সবচেয়ে দূর পর্যন্ত পৌঁছায়। ৪৫:৪-এর প্রবন্ধে দুটি ব্যাখ্যা পুরোটা তুলে ধরা হয়েছে। কোনোটিকেই অগ্রাধিকার দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Parse Ayatin",
          "bn": "আয়াতিন পড়ার তিন ব্যাকরণ"
        },
        "p": [
          {
            "en": "One grammatical point belongs to this verse. Al-Qurtubi reports that the general reading has ayatun at the end of both 45:4 and 45:5, while Hamza and al-Kisa'i read ayatin in both; the two readings are set out in the 45:4 article. In 45:5 the accusative needs more explaining, and he gives three accounts. Either the word is repeated because the sentence had grown long, as one says darabtu Zaydan Zaydan. Or fi is understood before wa-khtilafi, dropped because it was already said.",
            "bn": "ব্যাকরণের একটি প্রশ্ন বিশেষভাবে এ আয়াতের। কুরতুবী জানান, সাধারণ কিরাআতে ৪৫:৪ আর ৪৫:৫ দুটোর শেষেই আয়াতুন, আর হামযা ও কিসাঈ দুই জায়গাতেই পড়েন আয়াতিন। দুই কিরাআতের কথা ৪৫:৪-এর প্রবন্ধে এসেছে। ৪৫:৫-এ আয়াতিন কেন নসবের অবস্থানে, সেটা বেশি ব্যাখ্যা চায়, আর কুরতুবী তিনটি ব্যাখ্যা দেন। এক, কথা দীর্ঘ হয়ে যাওয়ায় শব্দটি আবার বলা হয়েছে, যেমন বলা হয় দারাবতু যাইদান যাইদান। দুই, ওয়াখতিলাফির আগে ফী উহ্য আছে। আগে একবার বলা হয়েছে বলে এখানে তা বাদ পড়েছে।"
          },
          {
            "en": "For that omission he cites a line of verse that Sibawayh quoted. The third account is 'atf 'ala 'amilayn, one conjunction serving two different governing words. Sibawayh did not allow it; al-Akhfash and a group of the Kufans did, and al-Qurtubi's text calls it ugly, since a conjunction stands in for one governing word and cannot stand in for two at once. For ayatun he allows a fresh sentence. And he adds that al-Farra' related both wa-khtilafu and ayatun in the nominative, making the alternation itself the signs.",
            "bn": "এই বাদ পড়ার পক্ষে তিনি একটি কবিতার চরণ আনেন, যা সিবাওয়াইহ উদ্ধৃত করেছিলেন। তিন, 'আতফ 'আলা 'আমিলাইন, অর্থাৎ একটি সংযোজক অব্যয় দুটি ভিন্ন নিয়ন্ত্রক শব্দের কাজ করছে। সিবাওয়াইহ এটা বৈধ মানেননি। আখফাশ আর কূফার একদল ব্যাকরণবিদ মেনেছেন। কুরতুবীর লেখায় একে বলা হয়েছে অসুন্দর, কারণ সংযোজক অব্যয় একটি নিয়ন্ত্রকের জায়গা নিতে পারে, একসঙ্গে দুটির নয়। আয়াতুন পড়ার বেলায় তিনি নতুন বাক্য ধরার সুযোগ রাখেন। তিনি আরও জানান, ফাররা ওয়াখতিলাফু আর আয়াতুন দুটোকেই পেশ দিয়ে বর্ণনা করেছেন। তাতে আবর্তনটাই হয়ে যায় নিদর্শন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ordinary Day, Read Slowly",
          "bn": "সাধারণ একটি দিন, ধীরে পড়া"
        },
        "p": [
          {
            "en": "Some things are absent from the sources, and saying so is part of reading them honestly. None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. Ibn Kathir notes that Ibn Abi Hatim brought here a long report from Wahb ibn Munabbih on the making of the human being from four humours, and he calls it gharib, strange. He does not reproduce it, and neither does this article.",
            "bn": "সূত্রগুলোতে কিছু জিনিস নেই, আর সেটা বলে দেওয়াও সৎভাবে পড়ার অংশ। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। ইবন কাসীর জানান, ইবন আবী হাতিম এখানে ওয়াহব ইবন মুনাব্বিহ থেকে একটি দীর্ঘ বর্ণনা এনেছেন, চারটি খিলত বা দেহরস থেকে মানুষ সৃষ্টির বিষয়ে। ইবন কাসীর একে বলেন গারীব, অদ্ভুত। তিনি বর্ণনাটি উদ্ধৃত করেন না, এ প্রবন্ধও করছে না।"
          },
          {
            "en": "What the verse leaves is a practice that fits into an ordinary day. Watch the light go at evening and return at dawn, and remember that it happens upon you. When rain falls, call it what the verse calls it, provision. When the wind shifts, recall that it can come as mercy, and ask for that. The next verse, 45:6, calls these the signs of Allah recited in truth, and asks in what statement after them people will believe. The hope is to be among those who reason, and to let the reasoning arrive somewhere.",
            "bn": "আয়াতটি যা রেখে যায়, তা এমন এক অভ্যাস যা সাধারণ একটি দিনেই ধরে যায়। সন্ধ্যায় আলো চলে যাওয়া আর ভোরে ফিরে আসা দেখুন, আর মনে রাখুন এটা ঘটছে আপনার উপর। বৃষ্টি নামলে তাকে সেই নামে ডাকুন যে নামে আয়াত ডেকেছে: রিযিক। বাতাস দিক বদলালে মনে করুন, তা রহমত হয়েও আসতে পারে, আর রহমতটাই চেয়ে নিন। পরের আয়াত, ৪৫:৬, এগুলোকে বলে আল্লাহর আয়াত, যা সত্যসহ তিলাওয়াত করা হয়। আর প্রশ্ন করে, এরপর তারা কোন কথায় ঈমান আনবে? আশা এটুকুই, যারা বুদ্ধি খাটায় তাদের মধ্যে থাকা, আর সেই চিন্তাকে কোথাও না কোথাও পৌঁছাতে দেওয়া।"
          }
        ]
      }
    ]
  },
  "45:7": {
    "sections": [
      {
        "h": {
          "en": "Signs First, Then a Woe",
          "bn": "আগে নিদর্শন, তারপর হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Surah al-Jathiyah opens with signs. Verse 45:3 points to the heavens and the earth as signs for the believers, 45:4 to our own creation and the creatures spread across the land, 45:5 to night and day, the rain that revives dead ground and the turning of the winds. Verse 45:6 gathers them: these are the verses of Allah, recited to you in truth, so in what statement after Allah and His verses will they believe? Then, in four words after the twenty of 45:5, the passage turns: wayl li-kulli affakin athim.",
            "bn": "সূরা জাসিয়া শুরু হয় নিদর্শন দিয়ে। ৪৫:৩ আয়াত আকাশ ও যমীনকে মু'মিনদের জন্য নিদর্শন বলে। ৪৫:৪ দেখায় আমাদের নিজেদের সৃষ্টি আর চারদিকে ছড়িয়ে থাকা প্রাণীকুল। ৪৫:৫ দেখায় রাত-দিনের আবর্তন, মরা মাটিকে জীবিত করা বৃষ্টি আর বাতাসের দিক বদল। ৪৫:৬ সব একসঙ্গে বেঁধে দেয়: এগুলো আল্লাহর আয়াত, সত্যসহ তোমাকে পড়ে শোনানো হচ্ছে, তাহলে আল্লাহ ও তাঁর আয়াতের পর তারা আর কোন কথায় ঈমান আনবে? ৪৫:৫ আয়াতের বিশটি শব্দের পর এবার মাত্র চারটি শব্দে আলোচনার মোড় ঘুরে যায়: ওয়াইলুল লিকুল্লি আফফাকিন আসীম।"
          },
          {
            "en": "As-Sa'di reads the turn as a division. Having set out these signs, he says, Allah divides people by whether they benefit from them. The first group draws evidence from them, reflects and is raised, believing fully until it reaches certainty. The other hears Allah's verses with a hearing that establishes the proof against it, then turns away in pride as though it had not heard, because the verses did not purify its heart. When such a man learns something of the verses he takes it in jest, and so, as-Sa'di says, Allah threatened him with wayl.",
            "bn": "সা'দী এই মোড়কে দেখেন মানুষের দুই ভাগ হিসেবে। তাঁর ভাষায়, নিদর্শনগুলো তুলে ধরার পর আল্লাহ মানুষকে ভাগ করেছেন, কে এগুলো থেকে উপকার নেয় আর কে নেয় না, সেই হিসেবে। এক দল এগুলো থেকে দলিল নেয়, চিন্তা করে, উপরে ওঠে, ঈমান পূর্ণ হতে হতে ইয়াকীনে পৌঁছায়। অন্য দল আল্লাহর আয়াত এমনভাবে শোনে যে তাদের বিরুদ্ধে হুজ্জত কায়েম হয়ে যায়। তবু তারা অহংকারে মুখ ফিরিয়ে নেয়, যেন শোনেইনি, কারণ আয়াত তাদের অন্তর পবিত্র করেনি। এমন লোক আয়াতের কিছু জানলে তা নিয়ে ঠাট্টা করে। সা'দী বলেন, এ কারণেই আল্লাহ তাকে ওয়াইলের হুমকি দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi puts it in a single line: the verse threatens whoever abandons drawing evidence from His signs. That reading ties the warning to what came before it. The fault named here is not ignorance; the signs have been recited, and 45:6 has already asked its question. The fault is hearing all of it and leaving it unused. The shortest verse in its passage lands like a verdict at the end of a long argument.",
            "bn": "কুরতুবী কথাটা বলেন এক বাক্যে: যে আল্লাহর নিদর্শন থেকে দলিল নেওয়া ছেড়ে দেয়, আয়াতটি তাকেই হুমকি দিচ্ছে। এ ব্যাখ্যা সতর্কবাণীকে আগের আয়াতগুলোর সঙ্গে জুড়ে দেয়। এখানে যে দোষের কথা, তা না জানার দোষ নয়। নিদর্শন পড়ে শোনানো হয়েছে, ৪৫:৬ তার প্রশ্নও করে ফেলেছে। দোষ হলো সব শুনেও কোনো কাজে না লাগানো। তাই এ অংশের সবচেয়ে ছোট আয়াতটি দীর্ঘ যুক্তির শেষে রায়ের মতো এসে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place or an Outcome",
          "bn": "ওয়াইল: কোনো জায়গা, না পরিণতি"
        },
        "p": [
          {
            "en": "Wayl opens the verse, and the commentators fetched here explain it in two ways. At-Tabari gives it a place: the valley that flows with the pus of the people of Jahannam. Al-Qurtubi likewise calls it a valley in Jahannam. The Muyassar gives an outcome rather than a location: severe destruction and ruin for every liar of many sins. Both carry the same threat. One names where it ends, the other names what it comes to.",
            "bn": "আয়াতের প্রথম শব্দ ওয়াইল। এখানে যেসব তাফসীর দেখা হয়েছে, তারা শব্দটির দুই রকম ব্যাখ্যা দেয়। তাবারী একে একটি জায়গা বলেন: সেই উপত্যকা, যেখানে জাহান্নামবাসীর পুঁজ বয়ে চলে। কুরতুবীও বলেন, এটি জাহান্নামের একটি উপত্যকা। মুয়াসসার জায়গার কথা না বলে পরিণতির কথা বলে: অনেক গুনাহে ডুবে থাকা প্রত্যেক মিথ্যুকের জন্য কঠিন ধ্বংস ও বরবাদি। দুই ব্যাখ্যাতেই হুমকি একই। একটি বলে শেষ ঠিকানা কোথায়, অন্যটি বলে শেষটা কী।"
          },
          {
            "en": "The same word opens other warnings: wayl li-kulli humazatin lumazah at 104:1, against the slanderer, and wayl yawma'idhin lil-mukadhdhibin at 77:15 and again at 83:10. In each, the word is followed by a description, not a name, and here the description is two words long. No tafsir fetched for this verse attaches a hadith to the word wayl, so this article leaves its explanation where the commentators leave it.",
            "bn": "একই শব্দ দিয়ে কুরআনে আরও সতর্কবাণী শুরু হয়েছে। ১০৪:১ আয়াতে আছে ওয়াইলুল লিকুল্লি হুমাযাতিল লুমাযাহ, নিন্দুকের বিরুদ্ধে। ৭৭:১৫ আয়াতে, আবার ৮৩:১০ আয়াতে আছে ওয়াইলুই ইয়াওমাইযিল লিল মুকাযযিবীন। প্রতিটি জায়গায় শব্দটির পরে আসে একটি বিবরণ, কোনো নাম নয়। এখানে সেই বিবরণ মাত্র দুই শব্দের। এ আয়াতের জন্য দেখা কোনো তাফসীর ওয়াইল শব্দের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই এ লেখাও শব্দটির ব্যাখ্যা সেখানেই রাখছে, যেখানে তাফসীরকারেরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying Tongue, Sinning Hands",
          "bn": "মিথ্যুক জবান, গুনাহগার হাত"
        },
        "p": [
          {
            "en": "Affak comes from ifk, which al-Qurtubi glosses simply: al-affak is the liar, and al-ifk is lying. Athim, he says, is the person who commits sin. The glosses keep the strength of the form. At-Tabari, Ibn Kathir and al-Baghawi all render affak as kadhdhab, a man who lies again and again, not someone who lied once, and the Muyassar speaks of a liar of many sins. The verse is not about a slip of the tongue. It describes a man for whom lying and sin have become a settled way.",
            "bn": "আফফাক শব্দ এসেছে ইফক থেকে। কুরতুবীর ব্যাখ্যা সরল: আফফাক মানে মিথ্যুক, ইফক মানে মিথ্যা। আর আসীম হলো যে গুনাহ করে। তাফসীরগুলোর ব্যাখ্যায় শব্দরূপের জোরটাও থেকে যায়। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই আফফাকের অর্থ করেন কাযযাব, অর্থাৎ যে বারবার মিথ্যা বলে, একবার বলেছে এমন কেউ নয়। মুয়াসসার বলে, অনেক গুনাহে ডুবে থাকা মিথ্যুক। তাই আয়াতটি মুখ ফসকে বেরিয়ে যাওয়া কোনো কথার ব্যাপারে নয়। এখানে এমন মানুষের ছবি, মিথ্যা আর গুনাহ যার স্থায়ী অভ্যাস হয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di divide the two words between speech and action. As-Sa'di: a liar in what he says, sinful in what he does. Ibn Kathir: affak in his speech, a great liar, and athim in his deeds and his words, disbelieving in Allah's verses. Between the two words Ibn Kathir also sets hallaf mahin, one who swears often and is contemptible, which is the Qur'an's own wording at 68:10. In their reading the verse names a whole person, tongue and hands together.",
            "bn": "ইবন কাসীর ও সা'দী শব্দ দুটিকে কথা আর কাজের মধ্যে ভাগ করে দেন। সা'দীর ভাষায়: কথায় মিথ্যুক, কাজে গুনাহগার। ইবন কাসীর বলেন, কথায় সে আফফাক, অর্থাৎ ঘোর মিথ্যুক, আর কাজে ও কথায় সে আসীম, আল্লাহর আয়াত অস্বীকারকারী। দুই শব্দের মাঝখানে ইবন কাসীর আরও বসান হাল্লাফ মাহীন, যে কথায় কথায় কসম খায় আর হীন। এটি ৬৮:১০ আয়াতে কুরআনেরই ভাষা। তাঁদের পাঠে আয়াতটি একজন পুরো মানুষের পরিচয় দেয়, তার জবান আর হাত দুটোই।"
          },
          {
            "en": "At-Tabari aims the lie higher. His athim is dhu ithm bi-rabbihi, a man whose sin is against his Lord, and his affak is muftarin 'alayhi, someone who fabricates against Him. On this reading the lie in view is a lie about Allah, not lying in general. That is a different emphasis from Ibn Kathir's and as-Sa'di's, and both are kept here. The same pair of words returns at 26:222, where the devils descend upon every affak athim; the pairing is the Qur'an's own.",
            "bn": "তাবারী মিথ্যাটাকে আরও উঁচুতে নিয়ে যান। তাঁর কাছে আসীম মানে যুল ইসমি বিরাব্বিহী, যে তার রবের বিরুদ্ধে গুনাহ করে। আর আফফাক মানে মুফতারিন আলাইহি, যে আল্লাহর নামে মিথ্যা বানায়। এ পাঠে আয়াতের মিথ্যা সাধারণ মিথ্যা নয়, আল্লাহর ব্যাপারে মিথ্যা। ইবন কাসীর ও সা'দীর ঝোঁক থেকে এটি আলাদা, আর এখানে দুটোই রাখা হলো। এই দুই শব্দের জোড়া আবার এসেছে ২৬:২২২ আয়াতে, যেখানে শয়তানেরা নামে প্রত্যেক আফফাক আসীমের উপর। জোড়াটি কুরআনের নিজেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Beneath the Word Every",
          "bn": "'প্রত্যেক' শব্দের আড়ালে কয়েকটি নাম"
        },
        "p": [
          {
            "en": "Who was meant? Al-Qurtubi gives three answers. According to what is narrated, he says, it was an-Nadr ibn al-Harith; from Ibn 'Abbas, that it was al-Harith ibn Kalada; and ath-Tha'labi relates that it was Abu Jahl and his companions. Al-Baghawi names an-Nadr ibn al-Harith alone. These are reports relayed by the commentators, with no chain given in the texts fetched, and they do not agree. This article names them only as the commentators do and builds nothing on any one of them.",
            "bn": "আয়াতে কার কথা বলা হয়েছে? কুরতুবী তিনটি উত্তর দেন। তিনি বলেন, বর্ণনা অনুযায়ী লোকটি নাদর ইবনুল হারিস। ইবন আব্বাস (রাঃ) থেকে বর্ণিত, সে হারিস ইবন কালাদাহ। আর সা'লাবী বর্ণনা করেন, আবু জাহল ও তার সঙ্গীরা। বাগাভী কেবল নাদর ইবনুল হারিসের নাম নেন। এগুলো তাফসীরকারদের উদ্ধৃত বর্ণনা, যে লেখা দেখা হয়েছে তাতে কোনো সনদ নেই, আর বর্ণনাগুলো একে অন্যের সঙ্গে মেলেও না। এ লেখা নামগুলো শুধু সেভাবেই উল্লেখ করছে, যেভাবে তাফসীরকারেরা করেছেন। কোনো একটির উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi for these views, draws the line that matters: there is no need to tie the verse to a particular person in order to know its meaning. The word kull, every, reaches anyone who carries the traits of the men who may stand behind it. Al-Qurtubi's own gloss already points that way, since he frames the verse as a threat to whoever abandons the signs before he gives a single name.",
            "bn": "মাআরিফুল কুরআন এই মতগুলোর জন্য কুরতুবীর উদ্ধৃতি দিয়ে আসল কথাটা বলে দেয়: আয়াতের অর্থ বোঝার জন্য তাকে নির্দিষ্ট কোনো ব্যক্তির সঙ্গে বেঁধে ফেলার দরকার নেই। কুল্লু অর্থাৎ 'প্রত্যেক' শব্দটি এমন সবার কাছে পৌঁছে যায়, যার মধ্যে সেই লোকদের স্বভাব আছে, যাদের ঘিরে আয়াতটি নাযিল হয়ে থাকতে পারে। কুরতুবীর নিজের ব্যাখ্যাও সেদিকেই ইঙ্গিত করে। কোনো নাম বলার আগেই তিনি আয়াতটিকে বলেছেন নিদর্শন ছেড়ে দেওয়া যে কারও প্রতি হুমকি।"
          },
          {
            "en": "At-Tabari notices the grammar holding the verse open. Verses 45:8 and 45:9 speak of one man in the singular: he hears, he persists, he takes them in jest. Then 45:9 closes with ula'ika, those, in the plural. At-Tabari explains the shift as the speech returning to the meaning of kull in 45:7. Every sinful liar is many people, so the sentence ends by counting them as many. The portrait is singular; the people it fits are not.",
            "bn": "তাবারী লক্ষ করেন, ব্যাকরণই আয়াতটিকে খোলা রাখছে। ৪৫:৮ ও ৪৫:৯ আয়াতে কথা হচ্ছে একবচনে, একজন মানুষকে নিয়ে: সে শোনে, সে জিদ ধরে থাকে, সে ঠাট্টা করে। তারপর ৪৫:৯ শেষ হয় বহুবচনের উলাইকা দিয়ে, অর্থাৎ 'ওরা'। তাবারীর ব্যাখ্যায়, কথাটা এখানে ফিরে গেছে ৪৫:৭ আয়াতের কুল্লু শব্দের অর্থে। প্রত্যেক মিথ্যুক পাপী মানে অনেক মানুষ, তাই বাক্যের শেষে তাদের গোনা হয়েছে অনেক হিসেবে। ছবিটা একজনের, কিন্তু যাদের উপর তা খাটে, তারা একজন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard, Then Shrugged Off",
          "bn": "শুনেও যেন শোনেনি"
        },
        "p": [
          {
            "en": "The next verse defines the man by what he does with hearing. Yasma'u ayati-llahi tutla 'alayh: he hears Allah's verses recited to him. Thumma yusirru mustakbiran: then he persists, proud. At-Tabari explains the persisting as staying in his disbelief and sin, not repenting of it and not turning back, and the pride as pride against his Lord, refusing to yield to His command and prohibition. Ibn Kathir has him persist in disbelief and denial out of arrogance and obstinacy.",
            "bn": "পরের আয়াত লোকটিকে চেনায় শোনার পর সে কী করে, তা দিয়ে। ইয়াসমাউ আয়াতিল্লাহি তুতলা আলাইহি: আল্লাহর আয়াত তার সামনে পড়া হয়, সে শোনে। সুম্মা ইউসিররু মুসতাকবিরা: তারপর অহংকার নিয়ে জিদ ধরে থাকে। তাবারী এই জিদের ব্যাখ্যা দেন এভাবে: কুফর আর গুনাহের উপরই সে টিকে থাকে, তওবা করে না, ফিরেও আসে না। আর অহংকারটা তার রবের বিরুদ্ধে, তাঁর আদেশ-নিষেধের কাছে মাথা নোয়াতে সে রাজি নয়। ইবন কাসীরের ভাষায়, ঔদ্ধত্য আর একগুঁয়েমির কারণে সে কুফর ও অস্বীকারে অটল থাকে।"
          },
          {
            "en": "Al-Qurtubi explains the verb as carrying on in disbelief, too proud in himself to comply, and traces it to sarr as-surrah, tying a purse tight; he notes that Ibn 'Abbas and others gave this meaning. The man closes himself around what he already holds. Then ka-an lam yasma'ha, as if he had not heard them. As-Sa'di says the hearing was enough to establish the proof against him, yet it was as though he never heard, because the verses had not purified his heart.",
            "bn": "কুরতুবী ক্রিয়াটির অর্থ করেন কুফরে লেগে থাকা, নিজেকে এত বড় মনে করা যে মেনে নিতে মন চায় না। শব্দটির মূল তিনি খুঁজে পান সাররুস সুররাহ কথায়, মানে থলের মুখ শক্ত করে বাঁধা। তিনি জানান, ইবন আব্বাস (রাঃ) ও অন্যরা এই অর্থ বলেছেন। লোকটি যা আগে থেকে ধরে আছে, তার চারপাশে নিজেকে বেঁধে ফেলে। তারপর কাআন লাম ইয়াসমা'হা, যেন সে তা শোনেইনি। সা'দী বলেন, যতটুকু শুনেছে, তাতেই তার বিরুদ্ধে হুজ্জত কায়েম হয়ে গেছে। তবু যেন সে শোনেনি, কারণ আয়াত তার অন্তর পবিত্র করেনি।"
          },
          {
            "en": "Al-Qurtubi sends the reader back to the opening of Surah Luqman for this sentence's meaning. At 31:7 almost the same words appear: when Our verses are recited to him he turns away proud, as if he had not heard them, as if there were deafness in his ears, and the same tidings of a painful punishment follow. That parallel has its own place. Here at-Tabari notes who receives the tidings: give them, O Muhammad, to this affak athim whose description this is.",
            "bn": "এ বাক্যের অর্থের জন্য কুরতুবী পাঠককে সূরা লুকমানের শুরুতে ফিরে যেতে বলেন। ৩১:৭ আয়াতে প্রায় একই কথা আছে: আমার আয়াত তার সামনে পড়া হলে সে অহংকারে মুখ ফিরিয়ে নেয়, যেন শোনেইনি, যেন তার দুই কানে ভার। সেখানেও একই যন্ত্রণাদায়ক শাস্তির সংবাদ আসে। সেই মিলের আলোচনা তার নিজের জায়গায়। এখানে তাবারী দেখান, সংবাদটা কার জন্য: হে মুহাম্মাদ, এই আফফাক আসীমকে সংবাদ দিন, যার পরিচয় এই।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning Only to Mock",
          "bn": "জেনে নিয়ে ঠাট্টা"
        },
        "p": [
          {
            "en": "Then 45:9: when he learns something of Our verses, he takes them in jest, and for such there is a humiliating punishment. The verb is 'alima, he knew. The mocker is not ignorant of what he ridicules; he learned it first. Ibn Kathir explains: if he learns anything of the Qur'an, he disbelieves in it and makes it the object of jest and ridicule, and the humiliating punishment is the recompense for that. As-Sa'di, as noted above, makes this mockery the reason for the woe itself.",
            "bn": "তারপর ৪৫:৯: আমার আয়াতের কিছু জানতে পারলে সে তা নিয়ে ঠাট্টা করে, এদের জন্য আছে অপমানজনক শাস্তি। ক্রিয়াটি আলিমা, সে জানল। যে ঠাট্টা করছে, সে বিষয়টা না জেনে করছে না, আগে জেনেছে, তারপর করেছে। ইবন কাসীরের ব্যাখ্যা: কুরআনের কিছু জানলে সে তা অস্বীকার করে আর তাকে হাসি-তামাশার বিষয় বানায়, অপমানজনক শাস্তি তারই প্রতিফল। আগেই বলা হয়েছে, সা'দী এই ঠাট্টাকেই ওয়াইলের হুমকির কারণ বলে ধরেছেন।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both illustrate the mockery from the verses on the tree of zaqqum, which 44:43 and 44:44 call the food of al-athim, the same word as here. At-Tabari ascribes the jibe to Abu Jahl; al-Qurtubi reports it without a name, and adds a boast made about the nineteen keepers of the Fire in 74:30. Neither gives a chain in the text fetched, so the incidents are mentioned here and not retold. The pattern is what matters: a warning learned, then turned into a joke.",
            "bn": "তাবারী ও কুরতুবী দুজনেই এই ঠাট্টার উদাহরণ দেন যাক্কুম গাছের আয়াত থেকে। ৪৪:৪৩ ও ৪৪:৪৪ আয়াত এই গাছকে বলেছে আসীমের খাদ্য, এখানে যে শব্দ, সেই একই শব্দ। তাবারী বিদ্রূপটি আবু জাহলের বলে উল্লেখ করেন। কুরতুবী কারও নাম না নিয়ে একই কথা আনেন, আর ৭৪:৩০ আয়াতের জাহান্নামের উনিশ প্রহরী নিয়ে করা এক দম্ভোক্তির কথাও যোগ করেন। যে লেখা দেখা হয়েছে, তাতে কেউই সনদ দেননি। তাই ঘটনাগুলোর শুধু উল্লেখ থাকল, বিস্তারিত বলা হলো না। মূল কথা ধরনটা: সতর্কবাণী জানা হলো, তারপর তা হয়ে গেল তামাশা।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to 45:7 itself. Ibn Kathir, on 45:9, cites one from Sahih Muslim about guarding the Qur'an from being dishonoured. In Muslim's wording: 'Abdullah ibn 'Umar narrated that the Messenger of Allah ﷺ used to forbid that one should travel to the land of the enemy taking the Qur'an with him, lest it should fall into the hands of the enemy (Muslim 1869b). It sits under the ridicule of 45:9 and is not attached to this verse.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর ৪৫:৭ আয়াতের সঙ্গে সরাসরি কোনো হাদীস জুড়ে দেয়নি। ইবন কাসীর ৪৫:৯ আয়াতের আলোচনায় কুরআনকে অসম্মান থেকে রক্ষার বিষয়ে সহীহ মুসলিম থেকে একটি হাদীস আনেন। মুসলিমের ভাষায়: আবদুল্লাহ ইবন উমার (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ কুরআন সঙ্গে নিয়ে শত্রুর দেশে সফর করতে নিষেধ করতেন, এই আশঙ্কায় যে তা শত্রুর হাতে পড়ে যাবে (মুসলিম ১৮৬৯খ)। হাদীসটি ৪৫:৯ আয়াতের ঠাট্টার প্রসঙ্গে এসেছে, এ আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Tag to Pin on Others",
          "bn": "এ বিবরণ কারও নামে সাঁটা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man who lies as a habit, sins, hears Allah's verses and carries on in pride, and mocks what he has learned. It licenses nothing against any living person or community. This article calls no one alive a sinful liar, and the verse gives no reader the right to do so. Whatever the reports say about an-Nadr ibn al-Harith, al-Harith ibn Kalada or Abu Jahl reaches no relative, descendant, tribe or people.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এমন এক মানুষ, যে অভ্যাসবশে মিথ্যা বলে, গুনাহ করে, আল্লাহর আয়াত শুনেও অহংকারে আগের মতো চলে, আর যা শিখেছে তা নিয়ে ঠাট্টা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এ লেখা জীবিত কাউকে মিথ্যুক পাপী বলছে না, আর কোনো পাঠককেও আয়াতটি সে অধিকার দেয় না। নাদর ইবনুল হারিস, হারিস ইবন কালাদাহ বা আবু জাহল সম্পর্কে বর্ণনায় যা-ই থাকুক, তা তাদের কোনো আত্মীয়, বংশধর, গোত্র বা জাতির উপর বর্তায় না।"
          },
          {
            "en": "The word kull works in both directions. It keeps the warning open to anyone who takes on the traits, and that includes the reader. The judgement in 45:8 to 45:10 belongs to Allah, and the tidings were the Messenger's ﷺ to give, as at-Tabari reads the command. A believer who turns the verse into a word to throw in an argument has used a description of pride to feed his own.",
            "bn": "কুল্লু শব্দটি দুই দিকেই কাজ করে। যার মধ্যে এই স্বভাব আসবে, সতর্কবাণী তার জন্যই খোলা, আর পাঠক নিজেও তার বাইরে নন। ৪৫:৮ থেকে ৪৫:১০ আয়াতের ফয়সালা আল্লাহর। আর তাবারীর পাঠ অনুযায়ী, সংবাদ দেওয়ার দায়িত্ব ছিল রাসূল ﷺ-এর। কোনো মু'মিন যদি তর্কের সময় আয়াতটিকে গালির মতো ছুড়ে মারেন, তবে অহংকারের এক বর্ণনা দিয়ে তিনি নিজের অহংকারকেই খোরাক জোগালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Checking One's Own Ears",
          "bn": "নিজের কান আর জবানের হিসাব"
        },
        "p": [
          {
            "en": "Read as a mirror, the verse names two habits to watch. The first is the tongue. Affak is not one lie but lying made easy, and Ibn Kathir's added hallaf, one who swears often, sits naturally beside it, since a word that is not trusted reaches for an oath. The remedy is plain and unglamorous: say less than you are tempted to, correct yourself when you have shaded the truth, and keep oaths for the rare moments that truly need them.",
            "bn": "আয়না হিসেবে পড়লে আয়াতটি দুটি অভ্যাসের দিকে নজর রাখতে বলে। প্রথমটি জবান। আফফাক মানে একটা মিথ্যা নয়, মিথ্যা বলা সহজ হয়ে যাওয়া। ইবন কাসীর এর পাশে যে হাল্লাফ শব্দটি যোগ করেছেন, অর্থাৎ কথায় কথায় কসম খাওয়া, তা এর সঙ্গে স্বাভাবিকভাবেই মেলে। যার কথায় ভরসা থাকে না, তাকেই কসমের আশ্রয় নিতে হয়। প্রতিকার সাদামাটা: যতটা বলতে ইচ্ছা করে, তার চেয়ে কম বলুন। সত্যকে একটু ঘুরিয়ে বলে ফেললে নিজেই শুধরে নিন। আর কসম রাখুন সেই বিরল মুহূর্তের জন্য, যখন সত্যিই দরকার।"
          },
          {
            "en": "The second habit is the ear. As-Sa'di's two groups hear the same verses; what divides them is what the hearing does. One reflects and rises towards certainty, the other closes up like the purse al-Qurtubi describes. Most readers are not mockers. But many know a verse well, have heard it recited in prayer more times than they can count, and have not let it change one thing. Choose one such verse this week, and let it move one act.",
            "bn": "দ্বিতীয়টি কান। সা'দীর বর্ণিত দুই দলই একই আয়াত শোনে। তাদের আলাদা করে দেয় শোনার ফল। এক দল চিন্তা করে আর ইয়াকীনের দিকে উঠে যায়। অন্য দল কুরতুবীর বর্ণিত সেই থলের মতো মুখ বন্ধ করে ফেলে। আমাদের বেশিরভাগই ঠাট্টাকারী নই। কিন্তু অনেকেই কোনো আয়াত ভালো করে জানি, নামাযে অসংখ্যবার শুনেছি, তবু তা দিয়ে একটা কাজও বদলাইনি। এ সপ্তাহে এমন একটি আয়াত বেছে নিন, আর তা দিয়ে অন্তত একটি আমল বদলান।"
          }
        ]
      }
    ]
  },
  "45:8": {
    "sections": [
      {
        "h": {
          "en": "Fourteen Words After Four",
          "bn": "চার শব্দের পরে চৌদ্দ"
        },
        "p": [
          {
            "en": "Verse 45:7 pronounced its woe in four Arabic words: wayl li-kulli affakin athim, woe to every sinful liar. Verse 45:8 carries on the same sentence in fourteen and shows who that liar is. Yasma'u ayati-llahi tutla 'alayhi thumma yusirru mustakbiran ka-an lam yasma'ha, fa-bashshirhu bi-'adhabin alim: he hears the verses of Allah recited to him, then persists in pride as if he had not heard them, so give him tidings of a painful punishment. At-Tabari reads the two verses as a single portrait: the tidings, he says, are for this affak athim whose description this is.",
            "bn": "৪৫:৭ আয়াত মাত্র চারটি আরবি শব্দে ধ্বংসের ঘোষণা দিয়েছিল: ওয়াইলুল লিকুল্লি আফফাকিন আসীম, ধ্বংস প্রত্যেক পাপী মিথ্যুকের জন্য। ৪৫:৮ আয়াত সেই একই বাক্য টেনে নেয় চৌদ্দ শব্দে, আর দেখিয়ে দেয় সেই মিথ্যুক কে। ইয়াসমাউ আয়াতিল্লাহি তুতলা আলাইহি সুম্মা ইউসিররু মুসতাকবিরান কাআন লাম ইয়াসমা'হা, ফাবাশশিরহু বিআযাবিন আলীম: সে আল্লাহর আয়াত শোনে, যা তার সামনে পড়া হয়, তারপর অহংকার নিয়ে অটল থাকে, যেন তা শোনেইনি। কাজেই তাকে যন্ত্রণাদায়ক শাস্তির সংবাদ দাও। তাবারী দুটি আয়াতকে একটিই ছবি হিসেবে পড়েন। তাঁর ভাষায়, সংবাদটা এই আফফাক আসীমের জন্য, যার পরিচয় এই।"
          },
          {
            "en": "The portrait opens with hearing, not with ignorance. Just before it, 45:6 gathered the signs of the heavens, the earth, the creatures, the night and day, the rain and the winds, and said: these are the verses of Allah, natluha 'alayka, which We recite to you in truth. Verse 45:8 uses the same verb for what reaches this man: tutla 'alayhi, they are recited to him. What was recited to the Prophet ﷺ is recited onward, and here it meets a listener who does nothing with it. The mockery in 45:9 and the Hell named in 45:10 have their own verses; this article stays with the hearing and the persisting.",
            "bn": "ছবিটা শুরু হয় শোনা দিয়ে, অজ্ঞতা দিয়ে নয়। ঠিক আগে ৪৫:৬ আয়াত আকাশ, যমীন, প্রাণীকুল, রাত-দিন, বৃষ্টি আর বাতাসের নিদর্শনগুলো এক জায়গায় এনে বলেছে: এগুলো আল্লাহর আয়াত, নাতলূহা আলাইকা, যা আমি সত্যসহ তোমার কাছে তিলাওয়াত করি। এই লোকের কাছে যা পৌঁছায়, ৪৫:৮ আয়াত তার জন্যও একই ক্রিয়া ব্যবহার করে: তুতলা আলাইহি, তার সামনে তা তিলাওয়াত করা হয়। নবী ﷺ-এর কাছে যা তিলাওয়াত হয়েছে, তা-ই আরও সামনে পৌঁছায়। আর এখানে তা গিয়ে পড়ে এমন শ্রোতার কাছে, যে তা দিয়ে কিছুই করে না। ৪৫:৯ আয়াতের ঠাট্টা আর ৪৫:১০ আয়াতের জাহান্নামের আলোচনা নিজ নিজ আয়াতে। এ লেখা থাকছে শোনা আর অটল থাকার কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Aloud to Him",
          "bn": "তার সামনেই পড়া হয়েছে"
        },
        "p": [
          {
            "en": "What does he hear? The commentators fetched here agree. Ibn Kathir explains tutla as tuqra'u 'alayhi, they are read to him. At-Tabari and the Muyassar say he hears the verses of Allah's Book read to him, and al-Qurtubi says plainly that the verses meant are those of the Qur'an. On their readings, the ayat in this verse are the recited words of revelation. The signs of the sky and the land were set out in the verses before; now it is speech that reaches him, addressed to him, in a form he can follow.",
            "bn": "সে কী শোনে? এখানে দেখা তাফসীরগুলো এ ব্যাপারে একমত। ইবন কাসীর তুতলার ব্যাখ্যা দেন তুকরাউ আলাইহি দিয়ে, অর্থাৎ তার সামনে পড়া হয়। তাবারী ও মুয়াসসার বলেন, সে আল্লাহর কিতাবের আয়াত শোনে, যা তাকে পড়ে শোনানো হয়। কুরতুবী সোজাসুজি বলেন, এখানে আয়াত মানে কুরআনের আয়াত। তাঁদের ব্যাখ্যায় তাই এ আয়াতের আয়াত মানে ওহির পড়ে শোনানো বাণী। আকাশ আর যমীনের নিদর্শনের কথা আগের আয়াতগুলোতে এসে গেছে। এবার তার কাছে পৌঁছাচ্ছে কথা, যা তাকেই উদ্দেশ করে বলা, আর এমন রূপে বলা, যা সে বুঝতে পারে।"
          },
          {
            "en": "As-Sa'di weighs that hearing. The man, he says, hears the verses of Allah sama'an taqumu bihi l-hujjatu 'alayh, with a hearing by which the proof is established against him. The phrase leaves no room for the plea that the message never arrived or arrived garbled. The hearing was enough. The verse confirms it in its own first word, yasma'u, he hears, before it says anything else about him. Whatever goes wrong in this verse goes wrong after the words have reached him, and that is where the commentators place the fault.",
            "bn": "সেই শোনার ওজন মাপেন সা'দী। তিনি বলেন, লোকটি আল্লাহর আয়াত শোনে সামাআন তাকূমু বিহিল হুজ্জাতু আলাইহি, এমনভাবে শোনে যে তাতে তার বিরুদ্ধে হুজ্জত কায়েম হয়ে যায়। এ কথার পর আর এই অজুহাতের জায়গা থাকে না যে বাণী পৌঁছায়নি, কিংবা ভাঙাচোরা হয়ে পৌঁছেছে। যতটুকু শুনেছে, তা-ই যথেষ্ট ছিল। আয়াত নিজেও তার প্রথম শব্দেই এটা নিশ্চিত করে: ইয়াসমাউ, সে শোনে। লোকটি সম্পর্কে আর কিছু বলার আগে এ কথাই আসে। এ আয়াতে যা কিছু বিগড়ায়, তা বিগড়ায় কথাগুলো তার কাছে পৌঁছে যাওয়ার পরে। তাফসীরকারেরাও দোষটা সেখানেই রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Repenting, No Turning Back",
          "bn": "না তওবা, না ফিরে আসা"
        },
        "p": [
          {
            "en": "Thumma yusirru: then he persists. Persists in what? At-Tabari answers: in his disbelief and his sin, staying in it, ghayra ta'ibin minhu wa-la raji'in 'anhu, not repenting of it and not turning back from it. Ibn Kathir says he persists in his disbelief and his denial, out of arrogance and obstinacy; the English abridgement of Ibn Kathir lists disbelief, denial, pride and rebellion. The Muyassar uses yatamada: he carries on in his disbelief and goes further in it. None of them reads the word differently from the others.",
            "bn": "সুম্মা ইউসিররু: তারপর সে অটল থাকে। কিসের উপর? তাবারীর জবাব: নিজের কুফর আর গুনাহের উপর। সে তাতেই টিকে থাকে, গাইরা তাইবিন মিনহু ওয়ালা রাজিইন আনহু, তা থেকে তওবা করে না, তা থেকে ফিরেও আসে না। ইবন কাসীর বলেন, অহংকার আর একগুঁয়েমির কারণে সে তার কুফর ও অস্বীকারে অটল থাকে। ইবন কাসীরের ইংরেজি সংক্ষেপে তালিকাটা এমন: কুফর, অস্বীকার, অহংকার আর বিদ্রোহ। মুয়াসসার শব্দ নিয়েছে ইয়াতামাদা: কুফরের মধ্যে সে চলতেই থাকে, আরও এগিয়ে যায়। শব্দটির অর্থ নিয়ে তাঁদের কেউ অন্যদের থেকে আলাদা পথে যাননি।"
          },
          {
            "en": "Between the hearing and the persisting stands thumma, then. The commentators fetched do not stop on the particle itself; what they describe is the state that follows. At-Tabari defines that state by two absences, no repentance and no return, and so the verse's opposite comes into view without being stated: a hearer who repents and turns back. The Muyassar's verb adds movement. The man does not merely stand where he stood. He keeps going the way he was already going, as though the recitation had been a pause in the road and nothing more.",
            "bn": "শোনা আর অটল থাকার মাঝখানে দাঁড়িয়ে আছে সুম্মা, তারপর। এখানে দেখা তাফসীরগুলো শব্দটি নিয়ে আলাদা করে থামে না। তারা বর্ণনা করে এর পরের অবস্থা। তাবারী সেই অবস্থার সংজ্ঞা দেন দুটি অনুপস্থিতি দিয়ে: তওবা নেই, ফিরে আসা নেই। ফলে না বলেও আয়াতের উল্টো ছবিটা চোখে ভেসে ওঠে: এমন শ্রোতা, যে তওবা করে আর ফিরে আসে। মুয়াসসারের ক্রিয়া এতে গতি যোগ করে। লোকটি শুধু আগের জায়গায় দাঁড়িয়ে থাকে না। যে পথে চলছিল, সে পথেই চলতে থাকে, যেন তিলাওয়াতটা রাস্তার মাঝে একটু থামা ছাড়া আর কিছু ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tied Purse or Laid-Back Ears",
          "bn": "বাঁধা থলে, না পেছনে টানা কান"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses yusirru mustakbiran as carrying on in disbelief, great in his own eyes, above compliance. Then he gives two origins for the word israr. The first: it is taken from sarr as-surrah, said when someone ties a purse tight, and he notes that Ibn 'Abbas and others gave this meaning. The second he introduces with qila, it is said: the word comes from the israr of a male donkey over the herd, when he bends over it with his ears laid back. Both are offered for the same Arabic word.",
            "bn": "কুরতুবী ইউসিররু মুসতাকবিরানের অর্থ করেন এভাবে: সে কুফরে চলতেই থাকে, নিজের চোখে নিজেকে বড় মনে করে, মেনে নেওয়ার ঊর্ধ্বে ভাবে। তারপর ইসরার শব্দের দুটি উৎস দেখান। প্রথমটি: শব্দটি এসেছে সাররুস সুররাহ থেকে, কেউ থলের মুখ শক্ত করে বাঁধলে যা বলা হয়। তিনি জানান, ইবন আব্বাস (রাঃ) ও অন্যরা এই অর্থ বলেছেন। দ্বিতীয়টি তিনি আনেন কীলা দিয়ে, অর্থাৎ বলা হয়: শব্দটি এসেছে পালের উপর পুরুষ গাধার ইসরার থেকে, যখন সে কান দুটো পেছনে টেনে পালের উপর ঝুঁকে পড়ে। একই আরবি শব্দের জন্য দুটি উৎসই দেওয়া হয়েছে।"
          },
          {
            "en": "The two pictures differ. In the first, something is closed and held shut; in the second, an animal presses on with its ears pulled back. Al-Qurtubi gives the first with a named authority and the second without one, and he does not choose between them, so this article does not either. He adds a point of grammar, mentioned here only: the an of ka-an is the lightened form of the heavier anna, and the clause stands in the accusative, so the sense is that he persists like someone who did not hear.",
            "bn": "দুটি ছবি আলাদা। প্রথমটিতে কিছু একটা বন্ধ করে শক্ত করে আটকে রাখা হয়েছে। দ্বিতীয়টিতে একটি প্রাণী কান পেছনে টেনে সামনে চাপ দিয়ে চলছে। কুরতুবী প্রথমটি দেন একজন নির্দিষ্ট ব্যক্তির নাম উল্লেখ করে, দ্বিতীয়টি কোনো নাম ছাড়া। দুটির মধ্যে তিনি কোনোটিকে বেছে নেন না, তাই এ লেখাও নিচ্ছে না। তিনি ব্যাকরণের একটি কথাও যোগ করেন, যা এখানে শুধু উল্লেখ করা হলো: কাআন শব্দের আন হলো ভারী রূপ আন্না-র হালকা রূপ, আর বাক্যাংশটি নসবের অবস্থানে আছে। ফলে অর্থ দাঁড়ায়, সে অটল থাকে এমন কারও মতো, যে শোনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Great to Yield",
          "bn": "মাথা নোয়াতে নারাজ"
        },
        "p": [
          {
            "en": "Mustakbiran, proud, says how he persists. At-Tabari makes the pride a stance against his Lord: mustakbiran 'ala rabbihi an yudh'ina li-amrihi wa-nahyihi, too proud before his Lord to submit to His command and His prohibition. The Muyassar has him holding himself above submitting to Allah and His Messenger. Al-Qurtubi keeps it in the man's estimate of himself: muta'azziman fi nafsihi 'an al-inqiyad, great in his own eyes, above compliance. Ibn Kathir pairs the pride with 'inad, obstinacy, the refusal to give ground once a position is taken.",
            "bn": "মুসতাকবিরান, অহংকারী: শব্দটি বলে সে কীভাবে অটল থাকে। তাবারী অহংকারটাকে রবের বিরুদ্ধে এক অবস্থান হিসেবে দেখেন: মুসতাকবিরান আলা রাব্বিহী আন ইউযইনা লিআমরিহী ওয়া নাহয়িহী। অর্থাৎ রবের সামনে অহংকার করে তাঁর আদেশ আর নিষেধের কাছে মাথা নোয়াতে সে রাজি নয়। মুয়াসসারের ভাষায়, আল্লাহ ও তাঁর রাসূলের আনুগত্য থেকে সে নিজেকে ঊর্ধ্বে রাখে। কুরতুবী বিষয়টা রাখেন লোকটির নিজের সম্পর্কে ধারণার ভেতরে: মুতাআযযিমান ফী নাফসিহী আনিল ইনকিয়াদ, নিজের চোখে বড়, মেনে নেওয়ার ঊর্ধ্বে। ইবন কাসীর অহংকারের সঙ্গে জুড়ে দেন ইনাদ, অর্থাৎ একগুঁয়েমি। একবার কোনো অবস্থান নিলে আর একচুলও না সরা।"
          },
          {
            "en": "These are differences of emphasis, not of meaning. At-Tabari names the Lord and His command, the Muyassar adds the Messenger, al-Qurtubi looks inward at the self, and Ibn Kathir looks at the stubbornness that keeps the pride in place. What they share is the measure. In none of them is the pride a mood or a manner of speaking. It shows in an act refused: idh'an, yielding, in at-Tabari's word, and inqiyad, compliance, in al-Qurtubi's and the Muyassar's. The pride of this verse is tested by whether he obeys what he has heard.",
            "bn": "এগুলো জোরের পার্থক্য, অর্থের নয়। তাবারী নাম নেন রবের আর তাঁর হুকুমের। মুয়াসসার যোগ করে রাসূলের কথা। কুরতুবী তাকান ভেতরের দিকে, নিজের প্রতি লোকটির ধারণার দিকে। আর ইবন কাসীর তাকান সেই জিদের দিকে, যা অহংকারকে জায়গামতো ধরে রাখে। তবে মাপকাঠি সবার একই। কারও ব্যাখ্যাতেই অহংকার নিছক মেজাজ বা কথা বলার ভঙ্গি নয়। তা ধরা পড়ে প্রত্যাখ্যাত একটি কাজে: তাবারীর শব্দে ইযআন, মাথা নোয়ানো, আর কুরতুবী ও মুয়াসসারের শব্দে ইনকিয়াদ, মেনে নেওয়া। এ আয়াতের অহংকার পরীক্ষা হয় একটি প্রশ্নে: যা শুনেছে, তা সে মানে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing That Leaves No Mark",
          "bn": "দাগ না রেখে যাওয়া শোনা"
        },
        "p": [
          {
            "en": "Ka-an lam yasma'ha: as if he had not heard them. Ibn Kathir restates it simply, ka-annahu ma sami'aha, as though he did not hear them. At-Tabari adds how: as if he had not heard what was recited to him of Allah's verses, bi-israrihi 'ala kufrihi, by his persisting in his disbelief. In his reading the as if lives in the man's conduct. Nothing in his life after the recitation shows that it took place. As-Sa'di gives the reason beneath the conduct: the verses did not purify his heart or cleanse it.",
            "bn": "কাআন লাম ইয়াসমা'হা: যেন সে তা শোনেইনি। ইবন কাসীর কথাটা সহজ করে আবার বলেন, কাআন্নাহু মা সামিআহা, যেন সে শোনেনি। তাবারী যোগ করেন, কীভাবে: আল্লাহর যে আয়াত তার সামনে পড়া হয়েছে, তা যেন সে শোনেনি, বিইসরারিহী আলা কুফরিহী, কুফরের উপর অটল থাকার মাধ্যমে। তাঁর ব্যাখ্যায় এই 'যেন' বাস করে লোকটির আচরণে। তিলাওয়াতের পর তার জীবনের কোথাও বোঝা যায় না যে তিলাওয়াত আদৌ হয়েছিল। আচরণের নিচের কারণটা দেখান সা'দী: আয়াতগুলো তার অন্তরকে পরিশুদ্ধ করেনি, পবিত্রও করেনি।"
          },
          {
            "en": "The verse holds both ends together. It opens with yasma'u, he hears, and closes the description with ka-an lam yasma'ha, as if he had not heard. The clauses do not cancel each other: the first states what reached his ears, the second what his life shows. Al-Qurtubi notes that the meaning of this verse was discussed at the opening of Surah Luqman, where 31:7 carries nearly the same sentence, with a heaviness in the ears added; that verse has its own article. Al-Baghawi's text for this verse gives the verse alone, without comment.",
            "bn": "আয়াতটি দুই প্রান্তকে একসঙ্গে ধরে রাখে। শুরু হয় ইয়াসমাউ দিয়ে, সে শোনে। আর বর্ণনা শেষ হয় কাআন লাম ইয়াসমা'হা দিয়ে, যেন সে শোনেনি। দুটি কথা একে অন্যকে বাতিল করে না। প্রথমটি বলে তার কানে কী পৌঁছেছে, দ্বিতীয়টি বলে তার জীবন কী দেখায়। কুরতুবী জানান, এ আয়াতের অর্থ নিয়ে আলোচনা সূরা লুকমানের শুরুতে হয়ে গেছে। সেখানে ৩১:৭ আয়াতে প্রায় একই বাক্য আছে, সঙ্গে কানে ভারের কথাও আছে। সে আয়াতের আলোচনা তার নিজের লেখায়। এ আয়াতে বাগাভীর পাঠে শুধু আয়াতটিই আছে, কোনো ব্যাখ্যা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Things That Increase",
          "bn": "শোনার পরে যা বেড়ে যায়"
        },
        "p": [
          {
            "en": "As-Sa'di sets the verse inside a division. Allah, he says, divides people into two groups by whether they benefit from His signs. The first group draws evidence from them, reflects on them, benefits and is raised: those who believe in Allah, His angels, His Books, His messengers and the Last Day with a complete faith that brings them to the rank of certainty. Their minds are purified by it, and in his words their knowledge, understanding and learning increase: izdadat bihi ma'arifuhum wa-albabuhum wa-'ulumuhum.",
            "bn": "সা'দী আয়াতটিকে একটি ভাগের ভেতরে রাখেন। তিনি বলেন, আল্লাহর নিদর্শন থেকে উপকৃত হওয়া না হওয়ার ভিত্তিতে আল্লাহ মানুষকে দুই দলে ভাগ করেছেন। প্রথম দল নিদর্শন থেকে প্রমাণ নেয়, তা নিয়ে চিন্তা করে, উপকৃত হয়, আর উপরে ওঠে। এরা আল্লাহ, তাঁর ফেরেশতা, কিতাব, রাসূল আর আখিরাতের উপর এমন পূর্ণ ঈমান রাখে, যা তাদের ইয়াকীনের স্তরে পৌঁছে দেয়। এতে তাদের বুদ্ধি পরিশুদ্ধ হয়। আর তাঁর ভাষায়, তাদের জানা, বোঝা আর জ্ঞান বেড়ে যায়: ইযদাদাত বিহী মাআরিফুহুম ওয়া আলবাবুহুম ওয়া উলূমুহুম।"
          },
          {
            "en": "The second group hears the same verses with a hearing that establishes the proof, then turns away and grows proud, as if it had not heard, because the verses neither purified nor cleansed the heart. Then as-Sa'di closes: because of his arrogance towards them, izdada tughyanuhu, his transgression increased. In as-Sa'di's Arabic the same verb of increase serves both groups. For the first, the recitation adds knowledge; for the second, it adds transgression. On this reading the hearing leaves neither listener where it found him.",
            "bn": "দ্বিতীয় দলও একই আয়াত শোনে, এমনভাবে যে হুজ্জত কায়েম হয়ে যায়। তারপর মুখ ফিরিয়ে নেয়, অহংকার করে, যেন শোনেইনি। কারণ আয়াত তার অন্তরকে পরিশুদ্ধ করেনি, পবিত্রও করেনি। তারপর সা'দী শেষ করেন এভাবে: আয়াতের প্রতি অহংকারের কারণে ইযদাদা তুগইয়ানুহু, তার সীমালঙ্ঘন বেড়ে গেছে। সা'দীর আরবিতে দুই দলের জন্যই বেড়ে যাওয়ার একই ক্রিয়া এসেছে। প্রথম দলের বেলায় তিলাওয়াত জ্ঞান বাড়ায়, দ্বিতীয় দলের বেলায় বাড়ায় সীমালঙ্ঘন। এ ব্যাখ্যায় শোনার পর কোনো শ্রোতাই আগের জায়গায় থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tidings Sent Through the Messenger",
          "bn": "রাসূলের মুখে পাঠানো সংবাদ"
        },
        "p": [
          {
            "en": "Fa-bashshirhu bi-'adhabin alim: so give him tidings of a painful punishment. Ibn Kathir explains the command as akhbirhu, tell him: inform him that he has, with Allah on the Day of Resurrection, a punishment that is painful and aching. At-Tabari explains alim as muji', aching, in the fire of Jahannam on the Day of Resurrection, and the Muyassar says the same. Al-Qurtubi does not stop on the phrase here; he refers back to his explanation of it in Surat al-Baqara. This article adds nothing to what these texts say about the word.",
            "bn": "ফাবাশশিরহু বিআযাবিন আলীম: কাজেই তাকে যন্ত্রণাদায়ক শাস্তির সংবাদ দাও। ইবন কাসীর এই আদেশের ব্যাখ্যা দেন আখবিরহু দিয়ে, অর্থাৎ তাকে জানিয়ে দাও: কিয়ামতের দিন আল্লাহর কাছে তার জন্য আছে এমন শাস্তি, যা যন্ত্রণাদায়ক, ব্যথায় ভরা। তাবারী আলীমের অর্থ করেন মূজি', ব্যথা দেওয়া, কিয়ামতের দিন জাহান্নামের আগুনে। মুয়াসসারও একই কথা বলে। কুরতুবী এখানে বাক্যাংশটি নিয়ে থামেন না। তিনি পাঠককে সূরা বাকারায় তাঁর আগের ব্যাখ্যার দিকে ফিরিয়ে দেন। শব্দটি নিয়ে এই লেখাগুলো যা বলে, এ লেখা তার সঙ্গে কিছু যোগ করছে না।"
          },
          {
            "en": "Who is told to deliver it? At-Tabari names him: give tidings, O Muhammad, to this affak athim whose description this is. The Muyassar likewise addresses ayyuha r-rasul, O Messenger. The tidings are the Messenger's ﷺ to carry, about a man known by what he does. The passage then moves on: 45:9 adds the mockery and its humiliating punishment, and 45:10 says what lies before such people. No tafsir fetched for this verse attaches a hadith to it, so no hadith is quoted here.",
            "bn": "সংবাদটা পৌঁছানোর দায়িত্ব কার? তাবারী নাম বলে দেন: হে মুহাম্মাদ, এই আফফাক আসীমকে সংবাদ দিন, যার পরিচয় এই। মুয়াসসারও একইভাবে সম্বোধন করে, আইয়্যুহার রাসূল, হে রাসূল। কাজেই সংবাদটা বহন করার দায়িত্ব রাসূল ﷺ-এর, আর সংবাদটা এমন এক লোক সম্পর্কে, যাকে চেনা যায় তার কাজ দিয়ে। এরপর আলোচনা সামনে এগোয়। ৪৫:৯ আয়াতে আসে ঠাট্টা আর তার অপমানজনক শাস্তি, আর ৪৫:১০ আয়াত বলে এমন লোকদের সামনে কী অপেক্ষা করছে। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Breath After the Recitation",
          "bn": "তিলাওয়াতের পরের মুহূর্তটুকু"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man who hears Allah's verses, persists in disbelief and sin with pride, and is given tidings of punishment. It licenses nothing against any living person or community, and this article calls no living person that man. The word kull in 45:7 keeps the description open to whoever takes on these traits; it does not hand a reader a name to write in. In at-Tabari's reading the tidings were the Messenger's ﷺ to give, and no reader inherits the task of pronouncing them on a neighbour or a rival.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক লোক আল্লাহর আয়াত শোনে, তারপর অহংকার নিয়ে কুফর আর গুনাহে অটল থাকে, আর তাকে শাস্তির সংবাদ দেওয়া হয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এ লেখাও কোনো জীবিত মানুষকে সেই লোক বলছে না। ৪৫:৭ আয়াতের কুল্ল, প্রত্যেক, শব্দটি বর্ণনাটাকে খোলা রাখে, যার মধ্যে এই স্বভাব আসবে তার জন্য। পাঠকের হাতে বসানোর মতো কোনো নাম তা তুলে দেয় না। তাবারীর ব্যাখ্যায় সংবাদ দেওয়ার কাজ ছিল রাসূল ﷺ-এর। কোনো পাঠক তা প্রতিবেশী বা প্রতিপক্ষের উপর ঘোষণা করার উত্তরাধিকার পায়নি।"
          },
          {
            "en": "Read as a mirror, the verse is about disbelief, and a believer who hears and believes is not the man it paints. Yet the movement it traces, hearing and then carrying on, can repeat itself on a smaller scale. A verse on backbiting, on a debt, on prayer, reaches a believer who knows it applies to him, and the day goes on unchanged. At-Tabari's two absences make a plain test for that moment: is there repentance, and is there return? Persisting, as he describes it, is defined by what does not happen next.",
            "bn": "আয়না হিসেবে পড়লেও মনে রাখা দরকার, আয়াতটি কুফর নিয়ে। যে মু'মিন শোনে আর ঈমান আনে, সে এ ছবির লোক নয়। তবু আয়াত যে গতিপথ আঁকে, শোনা আর তারপর আগের মতোই চলতে থাকা, তা ছোট পরিসরে বারবার ঘটতে পারে। গীবত, ঋণ বা নামায নিয়ে কোনো আয়াত এমন মু'মিনের কাছে পৌঁছায়, যে জানে কথাটা তার উপরই খাটে। তবু দিনটা আগের মতোই কেটে যায়। তাবারীর দুটি অনুপস্থিতি সেই মুহূর্তের জন্য সহজ এক পরীক্ষা: তওবা কি আছে, ফিরে আসা কি আছে? তাঁর বর্ণনায় অটল থাকার পরিচয় মেলে পরে যা ঘটে না, তা দিয়ে।"
          },
          {
            "en": "The pride these commentators describe is measured by yielding, and that measure is usable. When a verse or a sound reminder touches a habit, the first reply that rises is often a defence: my case is different, I know what I am doing. That reply is worth noticing before it is obeyed. And as-Sa'di's two increases suggest a question to ask after any recitation, in prayer or outside it: what did this hearing add to me? On his reading, it always adds something; the question is what.",
            "bn": "এই তাফসীরকারেরা যে অহংকারের কথা বলেন, তার মাপকাঠি হলো মেনে নেওয়া। আর এ মাপকাঠি কাজে লাগানো যায়। কোনো আয়াত বা সঠিক কোনো নসিহত যখন কোনো অভ্যাসে হাত দেয়, মনে প্রথম যে জবাবটা ওঠে, তা প্রায়ই আত্মপক্ষ সমর্থন: আমার ব্যাপারটা আলাদা, আমি জানি কী করছি। সেই জবাব মানার আগে তাকে চিনে নেওয়া দরকার। আর সা'দীর দুই রকম বেড়ে যাওয়ার কথা একটা প্রশ্ন ধরিয়ে দেয়, যা যেকোনো তিলাওয়াতের পরে করা যায়, নামাযের ভেতরে হোক বা বাইরে: এই শোনা আমার মধ্যে কী বাড়াল? তাঁর ব্যাখ্যায় শোনা সবসময় কিছু না কিছু বাড়ায়। প্রশ্ন শুধু, কী বাড়ায়।"
          }
        ]
      }
    ]
  },
  "45:10": {
    "sections": [
      {
        "h": {
          "en": "A Punishment Given Its Contents",
          "bn": "শাস্তির ভেতরটা খুলে দেখানো"
        },
        "p": [
          {
            "en": "Verse 45:9 closes on a short sentence: ula'ika lahum 'adhabun muhin, those will have a humiliating punishment. Verse 45:10 begins with no joining word and says what that punishment holds. Ibn Kathir reads the order in exactly this way. Having described the liar who hears Allah's verses, persists as though he had not heard them, and makes a jest of what he learns, he writes that Allah then explained the punishment that would befall such a person on the Day of his return.",
            "bn": "৪৫:৯ আয়াত শেষ হয় ছোট্ট এক বাক্যে: উলাইকা লাহুম আযাবুম মুহীন, তাদের জন্য আছে অপমানজনক শাস্তি। ৪৫:১০ আয়াত কোনো সংযোজক শব্দ ছাড়াই শুরু হয়, আর জানিয়ে দেয় সেই শাস্তির ভেতরে কী আছে। ইবন কাসীর ক্রমটা ঠিক এভাবেই পড়েন। যে মিথ্যুক আল্লাহর আয়াত শোনে, তারপর এমনভাবে জিদ ধরে থাকে যেন শোনেইনি, আর যা জানে তা নিয়ে তামাশা করে, তার বর্ণনা শেষ করে তিনি লেখেন: এরপর আল্লাহ ব্যাখ্যা করলেন, ফিরে যাওয়ার দিনে এমন লোকের উপর কোন শাস্তি নেমে আসবে।"
          },
          {
            "en": "The grammar shifts on the way. Verses 45:7, 45:8 and 45:9 speak of one figure in the singular: every sinful liar, who hears, who persists, who takes the verses as a jest. With ula'ika lahum the speech turns plural, and 45:10 keeps the plural throughout: before them, from them, what they earned, what they took. Ibn Kathir's gloss makes the same move. Min wara'ihim jahannam, he explains, means that everyone who bears that description will end up in Hell on the Day of Resurrection.",
            "bn": "পথে ব্যাকরণও বদলে যায়। ৪৫:৭, ৪৫:৮ ও ৪৫:৯ আয়াতে কথা হচ্ছিল একবচনে, এক ব্যক্তিকে নিয়ে: প্রত্যেক পাপী মিথ্যুক, যে শোনে, যে জিদ ধরে, যে আয়াতকে তামাশার বস্তু বানায়। উলাইকা লাহুম থেকে কথা বহুবচনে চলে আসে। ৪৫:১০ আয়াতও পুরোটা বহুবচনেই থাকে: তাদের সামনে, তাদের থেকে, তারা যা কামিয়েছে, তারা যাদের ধরেছে। ইবন কাসীরের ব্যাখ্যাও একই পথে চলে। তাঁর মতে মিন ওয়ারাইহিম জাহান্নাম মানে, এই বৈশিষ্ট্য যার মধ্যেই থাকবে, কিয়ামতের দিন সে জাহান্নামে গিয়ে পৌঁছাবে।"
          },
          {
            "en": "Who that sinful liar was is taken up in the article on 45:7 and is not repeated here, and the portrait itself belongs to 45:8. What matters for this verse is that it answers what came before. It takes the punishment just named and fills it with three things. Hell lies in their path. Nothing they gathered will help them. No one they relied on will help them. A closing clause then names the punishment once more, this time as great.",
            "bn": "সেই পাপী মিথ্যুক কে ছিল, সে আলোচনা ৪৫:৭ আয়াতের প্রবন্ধে আছে, এখানে তা আর বলা হবে না। তার চরিত্রের ছবিটাও ৪৫:৮ আয়াতের বিষয়। এ আয়াতের বেলায় আসল কথা হল, আগে যা বলা হয়েছে, এটি তারই জবাব। সদ্য উল্লেখ করা শাস্তিকে এটি তিনটি জিনিস দিয়ে ভরে দেয়। তাদের পথে আছে জাহান্নাম। যা জমিয়েছে, তা কোনো কাজে আসবে না। যাদের উপর ভরসা করেছে, তারাও কাজে আসবে না। শেষ বাক্যে শাস্তির কথা আরেকবার আসে, এবার তাকে বলা হয় মহা শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wara': Ahead or Behind",
          "bn": "ওয়ারা: সামনে, না পেছনে"
        },
        "p": [
          {
            "en": "The first phrase is min wara'ihim jahannam, and the word wara' carries the verse's one real disagreement. Ma'arif al-Qur'an notes that in Arabic it mostly means behind and occasionally means in front. Most commentators, it says, took it here to mean in front, and its own translation follows them. Al-Qurtubi relays that reading from Ibn 'Abbas: min wara'ihim means amamahum, ahead of them. He sets beside it 14:16, min wara'ihi jahannam, read the same way, and a line of old Arabic verse in which wara'i is used for what still lies ahead.",
            "bn": "প্রথম বাক্যাংশ মিন ওয়ারাইহিম জাহান্নাম। আয়াতের একমাত্র প্রকৃত মতভেদ লুকিয়ে আছে ওয়ারা শব্দটিতে। মাআরিফুল কুরআন জানায়, আরবিতে শব্দটি বেশির ভাগ সময় পেছন অর্থে আসে, মাঝে মাঝে সামনে অর্থেও। তার ভাষ্যে, অধিকাংশ তাফসীরকার এখানে সামনে অর্থ নিয়েছেন, আর তার নিজের অনুবাদও সে পথেই গেছে। কুরতুবী এই অর্থ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: মিন ওয়ারাইহিম মানে আমামাহুম, তাদের সামনে। পাশে তিনি রাখেন ১৪:১৬ আয়াত, মিন ওয়ারাইহী জাহান্নাম, যা একইভাবে পড়া হয়। সঙ্গে আনেন প্রাচীন আরবি কবিতার একটি চরণ, যেখানে ওয়ারাঈ বলা হয়েছে সামনে যা এখনো বাকি তার জন্য।"
          },
          {
            "en": "At-Tabari takes the same side. He explains the phrase as min bayni aydihim, before them, and says he has already set out earlier why what lies in front of a person can be called his wara', so he does not repeat it. Ahead of them, he writes, is the fire of Hell, and they will come down to it. Al-Baghawi glosses the phrase with the single word amamahum, and the Muyassar writes plainly: in front of these mockers of Allah's verses is Hell.",
            "bn": "তাবারীও এই দিকেই। তিনি বাক্যাংশটির ব্যাখ্যা দেন মিন বাইনি আইদীহিম, তাদের সামনে। আর বলেন, মানুষের সামনে যা আছে তাকে কেন তার ওয়ারা বলা যায়, সে কারণ তিনি আগেই অন্য জায়গায় বুঝিয়েছেন, তাই আর পুনরাবৃত্তি করছেন না। তাঁর ভাষায়, তাদের সামনে জাহান্নামের আগুন, আর সেখানে তারা গিয়ে নামবে। বাগাভী এক শব্দে ব্যাখ্যা সারেন: আমামাহুম। মুয়াসসার সোজা কথায় লেখে: আল্লাহর আয়াত নিয়ে এই ঠাট্টাকারীদের সামনে আছে জাহান্নাম।"
          },
          {
            "en": "Al-Qurtubi's own first gloss runs the other way. Behind what they are in, he writes, of self-exaltation in this world and arrogance towards the truth, lies Hell. Ma'arif al-Qur'an reports this as the view of some commentators, cites al-Qurtubi for it, and draws the picture: for those living in haughtiness and arrogance, the fire of Hell is trailing after them. Both readings arrive at the same Hell. One places it at the end of the road they are walking; the other places it behind the pride they walk in. Neither is set aside here.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যা উল্টো দিকে যায়। তিনি লেখেন, দুনিয়াতে তারা যে আত্মগর্ব আর সত্যের প্রতি যে অহংকারের মধ্যে আছে, তার পেছনে রয়েছে জাহান্নাম। মাআরিফুল কুরআন একে কিছু তাফসীরকারের মত বলে উল্লেখ করে, সূত্র হিসেবে কুরতুবীর নাম নেয়, আর ছবিটা এঁকে দেয় এভাবে: যারা দম্ভ আর অহংকারে দিন কাটায়, জাহান্নামের আগুন তাদের পিছু পিছু আসছে। দুই ব্যাখ্যাই একই জাহান্নামে গিয়ে থামে। একটি তাকে রাখে তাদের চলার পথের শেষ মাথায়। অন্যটি রাখে সেই অহংকারের পেছনে, যার ভেতরে তারা চলাফেরা করে। এখানে কোনোটিকেই বাদ দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hell, Left Undescribed",
          "bn": "বর্ণনাহীন শুধু একটি নাম"
        },
        "p": [
          {
            "en": "The verse gives Hell no description: no fire, no drink, no chains, only the name. As-Sa'di reads that bareness as a point in itself. After noting that Allah has told of a painful punishment for such a person, he adds that Hell lying min wara'ihim is enough by itself as their grievous penalty. At-Tabari supplies only a verb, hum wariduha, they will come down to it. Ibn Kathir supplies only a time: they will reach it on the Day of Resurrection.",
            "bn": "আয়াত জাহান্নামের কোনো বর্ণনা দেয় না। আগুন নেই, পানীয় নেই, শিকল নেই, আছে শুধু নামটুকু। সা'দী এই নিরাভরণ ভাবটাকেই আলাদা এক বার্তা হিসেবে পড়েন। এমন লোকের জন্য আল্লাহ যন্ত্রণাদায়ক শাস্তির খবর দিয়েছেন, এ কথা বলার পর তিনি যোগ করেন: মিন ওয়ারাইহিম জাহান্নাম, এটুকুই তাদের কঠিন শাস্তির জন্য যথেষ্ট। তাবারী জুড়ে দেন শুধু একটি ক্রিয়া, হুম ওয়ারিদূহা, তারা সেখানে গিয়ে নামবে। ইবন কাসীর জুড়ে দেন শুধু সময়টা: কিয়ামতের দিন তারা সেখানে পৌঁছাবে।"
          },
          {
            "en": "Al-Baghawi frames the phrase as a contrast between two lives: they are in this world now, and in the Hereafter the Fire is theirs, and they will enter it. The parallel al-Qurtubi cites, 14:16, does go straight on to what is given to drink there. Verse 45:10 does not. It moves at once from the name of the place to the things that will fail to help, turning the reader's eye from Hell to the people heading towards it and to what they thought would keep them safe.",
            "bn": "বাগাভী বাক্যাংশটিকে দুই জীবনের তুলনা হিসেবে সাজান। এখন তারা দুনিয়াতে আছে, আর আখিরাতে আগুন তাদের জন্যই, সেখানে তারা ঢুকবে। কুরতুবী যে সমান্তরাল আয়াত টেনেছেন, সেই ১৪:১৬ আয়াত সঙ্গে সঙ্গে বলে দেয় সেখানে কী পান করানো হবে। ৪৫:১০ আয়াত তা বলে না। জায়গার নাম নিয়েই সে চলে যায় সেই জিনিসগুলোর কথায়, যা কোনো কাজে আসবে না। পাঠকের চোখ তখন জাহান্নাম থেকে সরে যায় সেদিকে এগিয়ে চলা মানুষগুলোর দিকে, আর তারা যা দিয়ে নিজেদের নিরাপদ ভেবেছিল, তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever They Had Earned",
          "bn": "যা কিছু তারা কামিয়েছিল"
        },
        "p": [
          {
            "en": "Wa-la yughni 'anhum ma kasabu shay'an: what they earned will not avail them in the least. The final shay'an makes the denial total; not a little, not anything. At-Tabari names what it fails to avail them against: the punishment of Hell, when they are punished with it. He also places the earning in time. It is ma kasabu fi d-dunya, what they earned in this world, while the failure falls on the Day itself, when the earning can no longer be added to.",
            "bn": "ওয়ালা ইউগনী আনহুম মা কাসাবূ শাইআ: তারা যা কামিয়েছে, তা তাদের কিছুমাত্র কাজে আসবে না। শেষের শাইআ শব্দটি না-বাচক কথাকে পূর্ণ করে দেয়। অল্পও না, কিছুই না। কীসের বিপরীতে কাজে আসবে না, তাবারী তা বলে দেন: জাহান্নামের শাস্তি, যখন সেই শাস্তি তাদের দেওয়া হবে। উপার্জনের সময়টাও তিনি চিহ্নিত করেন। তা হল মা কাসাবূ ফিদ দুনইয়া, দুনিয়াতে যা কামিয়েছে। আর ব্যর্থতাটা আসে সেই দিনে, যখন উপার্জনে আর কিছু যোগ করা যায় না।"
          },
          {
            "en": "The commentators differ on what ma kasabu covers. At-Tabari reads it as wealth and children, and so do Ibn Kathir, the Muyassar and al-Qurtubi. Al-Qurtubi gives a parallel in the Qur'an's own words: lan tughniya 'anhum amwaluhum wa-la awladuhum mina Allahi shay'an, their wealth and their children will not avail them against Allah at all, a wording found at 3:10, 3:116 and 58:17. Al-Baghawi and as-Sa'di gloss ma kasabu as wealth alone, min al-amwal, and say nothing of children.",
            "bn": "মা কাসাবূ কতদূর পর্যন্ত বিস্তৃত, তা নিয়ে তাফসীরকারদের মত আলাদা। তাবারী একে পড়েন সম্পদ আর সন্তান হিসেবে। ইবন কাসীর, মুয়াসসার ও কুরতুবীও তাই বলেন। কুরতুবী কুরআনের নিজের ভাষা থেকে একটি সমান্তরাল দেখান: লান তুগনিয়া আনহুম আমওয়ালুহুম ওয়ালা আওলাদুহুম মিনাল্লাহি শাইআ, আল্লাহর বিপক্ষে তাদের সম্পদ ও সন্তান তাদের কিছুই কাজে আসবে না। এ শব্দগুলো পাওয়া যায় ৩:১০, ৩:১১৬ ও ৫৮:১৭ আয়াতে। অন্যদিকে বাগাভী ও সা'দী মা কাসাবূ-র ব্যাখ্যা দেন শুধু সম্পদ দিয়ে, মিনাল আমওয়াল। সন্তানের কথা তাঁরা বলেন না।"
          },
          {
            "en": "The verse itself names neither; it says only what they earned. The same root returns soon after, where 45:14 ends liyajziya qawman bima kanu yaksibun, so that He may repay a people for what they used to earn. In 45:10 their earning is what fails to protect them. In 45:14 it is what they are repaid for. Within one short passage, the earnings people counted on as a shield have become the very thing that is weighed. The commentators fetched here do not draw this link; it is ours.",
            "bn": "আয়াত নিজে এর কোনোটারই নাম নেয় না। শুধু বলে, তারা যা কামিয়েছে। একটু পরেই একই ধাতু আবার ফিরে আসে। ৪৫:১৪ আয়াত শেষ হয় লিইয়াজযিয়া কাওমাম বিমা কানূ ইয়াকসিবূন দিয়ে, যাতে তিনি এক সম্প্রদায়কে তাদের কামাইয়ের প্রতিদান দেন। ৪৫:১০ আয়াতে তাদের কামাই তাদের রক্ষা করতে পারে না। ৪৫:১৪ আয়াতে সেই কামাইয়েরই প্রতিদান দেওয়া হয়। ছোট্ট এক অংশের ভেতরেই, যে উপার্জনকে মানুষ ঢাল ভেবেছিল, সেটাই হয়ে যায় দাঁড়িপাল্লায় ওঠার জিনিস। এ সংযোগ তাফসীরকারদের নয়, আমাদের নিজেদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Patrons Who Step Aside",
          "bn": "যে অভিভাবকেরা সরে দাঁড়ায়"
        },
        "p": [
          {
            "en": "The second thing that fails them is ma ttakhadhu min duni Allahi awliya', those they took as protectors besides Allah. Ibn Kathir explains them as the gods they worshipped besides Allah, and the Muyassar and al-Baghawi say the same; al-Qurtubi names them as the idols. At-Tabari widens the circle. He includes the gods they worshipped and also their chiefs, the ones they obeyed in disbelieving in Allah and took as helpers in this world. None of these, he says, will avail them on that Day against the punishment of Hell.",
            "bn": "দ্বিতীয় যে জিনিসটি তাদের কাজে আসবে না, তা হল মা ত্তাখাযূ মিন দূনিল্লাহি আওলিয়া, আল্লাহকে ছেড়ে যাদের তারা অভিভাবক বানিয়েছিল। ইবন কাসীর এর ব্যাখ্যা দেন, আল্লাহকে ছেড়ে যেসব উপাস্যের তারা ইবাদত করত। মুয়াসসার আর বাগাভীও একই কথা বলেন। কুরতুবী তাদের নাম দেন মূর্তি। তাবারী বৃত্তটা বড় করেন। উপাস্যদের সঙ্গে তিনি ধরেন তাদের নেতাদেরও, আল্লাহকে অস্বীকারের পথে যাদের কথা তারা মানত, আর দুনিয়াতে যাদের সাহায্যকারী বানিয়েছিল। তাঁর ভাষায়, সেদিন জাহান্নামের শাস্তির বিপরীতে এদের কেউ তাদের কোনো কাজে আসবে না।"
          },
          {
            "en": "As-Sa'di explains what these patrons were for and how they failed. The people sought help from them, he writes, and those patrons forsook them at the very moment they needed them most, had they been of any use at all. The verb ittakhadhu points the same way. These protectors were taken: chosen and set up by the people themselves, and placed min duni Allah, in place of Him. A support that a person builds for himself is exactly what can give way beneath him.",
            "bn": "এই অভিভাবকদের কাছে মানুষ কী চাইত আর তারা কীভাবে ব্যর্থ হল, সা'দী তা খুলে বলেন। তাঁর ভাষায়, মানুষ তাদের কাছে সাহায্য চাইত, আর যখন তাদের সবচেয়ে বেশি দরকার হল, ঠিক তখনই তারা হাত গুটিয়ে নিল। অবশ্য আদৌ যদি তাদের উপকার করার সাধ্য থাকত। ইত্তাখাযূ ক্রিয়াটিও একই দিকে ইশারা করে। এই অভিভাবকদের ধরা হয়েছিল। মানুষ নিজেরাই তাদের বেছে নিয়েছিল, দাঁড় করিয়েছিল, আর বসিয়েছিল মিন দূনিল্লাহ, আল্লাহর জায়গায়। নিজের হাতে গড়া ভরসা ঠিক সেটাই, যা পায়ের নিচ থেকে সরে যেতে পারে।"
          },
          {
            "en": "The passage comes back to this word. Verse 45:19 speaks of awliya' again, and of those who cannot avail anyone against Allah, and its article takes that up; it is not retold here. In 45:10 the word stands between wealth and Hell, and it shares the fate of the wealth. It is another thing leaned on that gives way when the weight finally comes.",
            "bn": "এ অংশ আবার এই শব্দে ফিরে আসে। ৪৫:১৯ আয়াতে আবার আওলিয়ার কথা আছে, আর আছে তাদের কথা, যারা আল্লাহর বিপক্ষে কারও কোনো কাজে আসে না। সে আলোচনা ওই আয়াতের প্রবন্ধে আছে, এখানে আর বলা হচ্ছে না। ৪৫:১০ আয়াতে শব্দটি দাঁড়িয়ে আছে সম্পদ আর জাহান্নামের মাঝখানে। পরিণতিও তার সম্পদেরই মতো। ভার যখন সত্যিই চাপে, তখন ভেঙে পড়া আরেকটি ভরসা মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Painful, Humiliating, Then Great",
          "bn": "যন্ত্রণা, লাঞ্ছনা, তারপর বিশালতা"
        },
        "p": [
          {
            "en": "The verse closes with wa-lahum 'adhabun 'azim, and they will have a great punishment. Read within its run of verses, this is the third word given to that punishment. In 45:8 the liar is given tidings of a punishment that is alim, painful. In 45:9 it is muhin, humiliating. Here it is 'azim, great. Verse 45:11 then speaks of a painful punishment min rijz, of a foul kind. Each word adds a side to the same reality: the pain of it, the disgrace of it, the size of it. No commentary fetched here lines the words up; the sequence is our reading.",
            "bn": "আয়াত শেষ হয় ওয়া লাহুম আযাবুন আযীম দিয়ে, আর তাদের জন্য আছে মহা শাস্তি। আশপাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে দেখা যায়, এই শাস্তির জন্য এটি তৃতীয় বিশেষণ। ৪৫:৮ আয়াতে মিথ্যুককে খবর দেওয়া হয় আলীম, যন্ত্রণাদায়ক শাস্তির। ৪৫:৯ আয়াতে শাস্তিটি মুহীন, অপমানজনক। এখানে তা আযীম, মহা। এরপর ৪৫:১১ আয়াত বলে মিন রিজয, জঘন্য ধরনের যন্ত্রণাদায়ক শাস্তির কথা। প্রতিটি শব্দ একই বাস্তবতার একেকটি দিক খুলে দেয়: তার যন্ত্রণা, তার লাঞ্ছনা, তার বিশালতা। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি শব্দগুলোকে এভাবে পাশাপাশি সাজায়নি। এ বিন্যাস আমাদের নিজেদের পাঠ।"
          },
          {
            "en": "The commentators fill out the last word briefly. Al-Qurtubi glosses 'azim as da'im mu'lim, lasting and painful. The Muyassar adds the same second word, writing a great and painful punishment. At-Tabari places it: they will have from Allah, on that Day, a great punishment in Hell. Ibn Kathir repeats the phrase without comment. Taken together, their glosses keep the great punishment from staying an abstraction. It has a source, a time and a place, and al-Qurtubi adds a duration.",
            "bn": "শেষ শব্দটিকে তাফসীরকারেরা সংক্ষেপে খুলে দেন। কুরতুবী আযীম-এর ব্যাখ্যা দেন দাইম মু'লিম দিয়ে, স্থায়ী ও যন্ত্রণাদায়ক। মুয়াসসারও দ্বিতীয় শব্দটি যোগ করে, লেখে মহা ও যন্ত্রণাদায়ক শাস্তি। তাবারী এর ঠিকানা বলে দেন: সেদিন আল্লাহর পক্ষ থেকে জাহান্নামে তাদের জন্য থাকবে মহা শাস্তি। ইবন কাসীর বাক্যাংশটি কোনো মন্তব্য ছাড়াই উল্লেখ করেন। সব মিলিয়ে তাঁদের ব্যাখ্যায় মহা শাস্তি আর বিমূর্ত কোনো ধারণা থাকে না। এর উৎস আছে, সময় আছে, জায়গা আছে। আর কুরতুবী যোগ করেন তার স্থায়িত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "These Mockers, No One Named",
          "bn": "এই ঠাট্টাকারীরা, কারও নাম নয়"
        },
        "p": [
          {
            "en": "At-Tabari and the Muyassar both say whom the verse is about: these mockers of Allah's verses, the ones just described. Ibn Kathir widens it only by description, to everyone who bears those traits. The verse describes what the text describes: the end of people who heard Allah's verses, persisted in arrogance and made a jest of them. It licenses nothing against any living person or community. It hands no one a list of names, no right to declare a particular person bound for Hell, and no warrant to treat anyone with less than justice.",
            "bn": "আয়াত কাদের নিয়ে, তাবারী আর মুয়াসসার দুজনেই তা বলে দেন: আল্লাহর আয়াত নিয়ে এই ঠাট্টাকারীরা, যাদের বর্ণনা এইমাত্র এল। ইবন কাসীর পরিধি বাড়ান কেবল বৈশিষ্ট্যের ভিত্তিতে, এ বৈশিষ্ট্য যার মধ্যেই থাকবে। আয়াত শুধু সেটুকুই বর্ণনা করে, যা তার পাঠে আছে: এমন লোকদের পরিণতি, যারা আল্লাহর আয়াত শুনেছে, অহংকারে অটল থেকেছে আর তা নিয়ে তামাশা করেছে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও হাতে নামের তালিকা তুলে দেয় না, নির্দিষ্ট কাউকে জাহান্নামী ঘোষণার অধিকার দেয় না, কারও প্রতি ইনসাফের চেয়ে কম আচরণের ছাড়পত্রও দেয় না।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none. What the verse offers instead is its own clear order: a punishment named, then opened up piece by piece. That order is addressed first to the listener's own heart. It describes an end so that whoever hears it can turn back before reaching it, not so that he can assign it to someone else.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ প্রবন্ধেও কোনো হাদীস উদ্ধৃত হয়নি। আয়াত তার বদলে দেয় নিজের স্পষ্ট বিন্যাস: আগে শাস্তির নাম, তারপর ধাপে ধাপে তার ভেতরটা খোলা। এ বিন্যাসের প্রথম ঠিকানা শ্রোতার নিজের হৃদয়। একটা পরিণতির কথা বলা হচ্ছে, যাতে যে শোনে সে সেখানে পৌঁছানোর আগেই ফিরে আসতে পারে। অন্য কারও ঘাড়ে সেটা চাপিয়ে দেওয়ার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting One's Own Supports",
          "bn": "নিজের ভরসাগুলোর হিসাব"
        },
        "p": [
          {
            "en": "The verse lists two kinds of support and finds both empty: what a person has acquired, and those a person has taken as patrons. Most lives lean on both. There is income and savings, children who will look after us, colleagues and acquaintances who can open doors. None of this is condemned in itself; the verse speaks of people who held such things while mocking the verses. The question it leaves the reader is which of them he has begun to treat as standing in for Allah.",
            "bn": "আয়াত দুই ধরনের ভরসার কথা বলে, আর দুটোকেই ফাঁপা দেখায়: মানুষ যা অর্জন করে, আর যাদের সে অভিভাবক বানায়। প্রায় সব জীবনই এ দুটোর উপর ভর দিয়ে চলে। আয়-রোজগার আর সঞ্চয় আছে, আছে সন্তান যারা দেখাশোনা করবে, আছে সহকর্মী আর চেনাজানা মানুষ যারা দরজা খুলে দিতে পারে। এর কোনোটাই নিজে থেকে নিন্দনীয় নয়। আয়াতের কথা এমন লোকদের নিয়ে, যারা এসব হাতে নিয়েই আয়াত নিয়ে তামাশা করত। পাঠকের জন্য সে রেখে যায় একটি প্রশ্ন: এর কোনটাকে আমি আল্লাহর জায়গায় বসাতে শুরু করেছি?"
          },
          {
            "en": "One way to read the verse slowly is to name one's supports one at a time and ask of each: what will this do for me before Allah? Some answers will be nothing at all. Others may change once the thing is put to use for His sake. As-Sa'di's picture of patrons who walk away at the hour of greatest need is a reason to choose, now, a protector who does not walk away, and 45:19 names Him as the Protector of those who are mindful of Him.",
            "bn": "আয়াতটি ধীরে পড়ার একটা উপায় হল নিজের ভরসাগুলোর নাম একে একে লেখা, আর প্রতিটিকে জিজ্ঞেস করা: আল্লাহর সামনে এটা আমার কী কাজে আসবে? কোনোটার উত্তর হবে, কিছুই না। কোনোটার উত্তর বদলে যেতে পারে, যদি জিনিসটা তাঁর সন্তুষ্টির পথে কাজে লাগানো হয়। সবচেয়ে দরকারের মুহূর্তে অভিভাবকদের সরে যাওয়ার যে ছবি সা'দী আঁকেন, তা এখনই এমন অভিভাবক বেছে নেওয়ার কারণ, যিনি কখনো সরে যান না। ৪৫:১৯ আয়াত তাঁর পরিচয় দেয়: তাকওয়া অবলম্বনকারীদের অভিভাবক আল্লাহ।"
          }
        ]
      }
    ]
  },
  "45:12": {
    "sections": [
      {
        "h": {
          "en": "From the Mocker to the Sea",
          "bn": "বিদ্রূপকারী থেকে সমুদ্রের দিকে"
        },
        "p": [
          {
            "en": "The five verses before this one are hard. 45:7 pronounces woe on every sinful liar; 45:8 describes one who hears the verses of Allah recited, then persists in arrogance as if he had not heard them; 45:9 says he takes them in ridicule. 45:11 closes the run: this is guidance, and those who disbelieve in the signs of their Lord have a painful punishment. Then, with no word of transition, 45:12 begins with the name Allah and a sea. The surah stops describing the one who turns away and starts showing what he is turning away from.",
            "bn": "এর আগের পাঁচটি আয়াত কঠিন। ৪৫:৭ আয়াত প্রত্যেক পাপী মিথ্যুকের ধ্বংস ঘোষণা করে। ৪৫:৮ আয়াতে এমন লোকের ছবি, যার সামনে আল্লাহর আয়াত পড়া হয়, তবু সে অহংকারে অটল থাকে, যেন কিছুই শোনেনি। ৪৫:৯ আয়াত বলে, সে আয়াতগুলোকে ঠাট্টার বস্তু বানায়। ৪৫:১১ আয়াতে এ পর্বের শেষ কথা: এটা হিদায়াত, আর যারা রবের আয়াত অস্বীকার করে তাদের জন্য যন্ত্রণাদায়ক শাস্তি। এরপর কোনো ভূমিকা ছাড়াই ৪৫:১২ শুরু হয় আল্লাহর নাম আর একটি সমুদ্র দিয়ে। যে মুখ ফিরিয়ে নিল, সূরা তার বর্ণনা থামিয়ে দেখাতে শুরু করে সে আসলে কী থেকে মুখ ফেরাল।"
          },
          {
            "en": "At-Tabari reads the opening word as a claim in its own right. Allah, O people, he paraphrases, is the One to whom alone godhood is fitting, the One who has bestowed on you these favours that He has made clear in these verses. The favour he then names is the sea made to serve. Those earlier verses describe a type, the arrogant hearer, as the text itself describes him; they license nothing against any living person or community. The reader's part is to check which way he himself is facing when the verses are recited.",
            "bn": "তাবারী শুরুর শব্দটিকেই একটা স্বতন্ত্র দাবি হিসেবে পড়েন। তাঁর ব্যাখ্যায়: হে লোকেরা, আল্লাহ তিনিই, উলূহিয়্যাত একমাত্র যাঁর জন্যই শোভা পায়, যিনি তোমাদের এই নিয়ামতগুলো দিয়েছেন এবং এই আয়াতগুলোতে তা স্পষ্ট করে বলেছেন। এরপর তিনি যে নিয়ামতের নাম নেন, তা হলো সেবায় লাগানো সমুদ্র। আগের আয়াতগুলো এক ধরনের মানুষের ছবি আঁকে, অহংকারী শ্রোতার, আয়াত নিজে যেভাবে তাকে এঁকেছে। এ দিয়ে জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অধিকার কারও জন্মায় না। পাঠকের কাজ হলো, আয়াত তিলাওয়াত হওয়ার সময় তিনি নিজে কোন দিকে মুখ করে আছেন, তা যাচাই করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Given to Water",
          "bn": "পানির প্রতি এক হুকুম"
        },
        "p": [
          {
            "en": "Li-tajriya l-fulku fihi bi-amrihi: so that the ships may run in it by His command. Ibn Kathir glosses al-fulk simply as the ships, and then explains bi-amrihi with a clause that moves the command onto the sea itself: He is the One who commanded the sea to carry them. On this reading the order is not addressed to the vessel, its builder or its crew. It is addressed to the water underneath them, which carries what it has been told to carry.",
            "bn": "লিতাজরিয়াল ফুলকু ফীহি বিআমরিহী: যাতে তাঁর হুকুমে নৌযানগুলো তাতে চলে। ইবন কাসীর আল-ফুলকের অর্থ বলেন সোজা কথায়: জাহাজ। তারপর বিআমরিহীর ব্যাখ্যায় এমন একটা বাক্য আনেন, যা হুকুমটাকে সমুদ্রের ঘাড়েই রাখে: তিনিই সমুদ্রকে আদেশ করেছেন জাহাজগুলো বহন করতে। এই পাঠে আদেশটা জাহাজের প্রতি নয়, তার নির্মাতা বা মাঝিমাল্লার প্রতিও নয়। আদেশ গেছে নিচের পানির কাছে, আর পানি সেটাই বয়ে নেয় যা বইতে তাকে বলা হয়েছে।"
          },
          {
            "en": "As-Sa'di pairs the command with a second word. The sea is subjected, he writes, for the passage of vessels and ships by His command and His taysir, His making it easy. The pairing is worth holding on to. Command names the authority behind the passage; ease names how it feels to the traveller, a crossing that goes smoothly. At-Tabari and the Muyassar repeat the phrase by His command without expanding it, and neither the Arabic texts consulted for this verse nor Ma'arif dwells on wind, storm or wreck here.",
            "bn": "সা'দী হুকুমের সঙ্গে আরেকটি শব্দ জুড়ে দেন। তিনি লেখেন, নৌযান ও জাহাজের চলাচলের জন্য সমুদ্রকে বশ করা হয়েছে তাঁর হুকুমে এবং তাঁর তাইসীরে, অর্থাৎ সহজ করে দেওয়ায়। জোড়াটা মনে রাখার মতো। হুকুম বলে দেয় চলাচলের পেছনে কার কর্তৃত্ব। আর সহজ করে দেওয়া বলে, মুসাফিরের কাছে পারাপারটা কেমন লাগে: নির্বিঘ্ন। তাবারী আর মুয়াসসার বিআমরিহী কথাটা শুধু পুনরাবৃত্তি করেন, বিস্তারে যান না। এ আয়াতের জন্য আনা আরবি তাফসীরগুলো বা মাআরিফ, কোনোটিই এখানে বাতাস, ঝড় বা জাহাজডুবির আলোচনায় যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Favour Before Any Seeking",
          "bn": "খোঁজার আগেই অনুগ্রহ"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment on the verse with its frame: Allah informs of His fadl upon His servants and His ihsan towards them, His grace and His kindness, in subjecting the sea. The verse then sends people out to seek min fadlihi, of His bounty. So in as-Sa'di's wording the same word stands at both ends. The sea made to serve is already fadl before anyone has rowed a stroke, and what people bring home from it is fadl again. The human effort happens inside a grace that was there first.",
            "bn": "সা'দী আয়াতের ব্যাখ্যা শুরু করেন তার কাঠামো দিয়ে: আল্লাহ জানাচ্ছেন বান্দাদের প্রতি তাঁর ফযল আর ইহসানের কথা, অর্থাৎ তাঁর অনুগ্রহ ও দয়ার কথা, সমুদ্রকে বশ করে দেওয়ার মধ্য দিয়ে। এরপর আয়াত মানুষকে পাঠায় মিন ফাদলিহী, তাঁর অনুগ্রহ থেকে খুঁজে নিতে। ফলে সা'দীর ভাষায় একই শব্দ দাঁড়িয়ে আছে দুই প্রান্তে। কেউ একবার বৈঠা ফেলার আগেই সেবায় লাগানো সমুদ্র এক অনুগ্রহ। আর সেখান থেকে মানুষ যা ঘরে আনে, তাও অনুগ্রহ। মানুষের চেষ্টা চলে এমন এক দয়ার ভেতরে, যা আগে থেকেই ছিল।"
          },
          {
            "en": "Al-Qurtubi's whole comment is one sentence, and it points the same way. The verse, he says, mentions the perfection of His power and the completeness of His favour upon His servants, and makes clear that He created what He created for their benefit. That last clause is the weight of the word lakum, for you, near the start of the verse. The sea was not subjected for its own sake or left to chance. It was made, in al-Qurtubi's word, for the benefit of His servants.",
            "bn": "কুরতুবীর পুরো মন্তব্যটা একটিমাত্র বাক্য, আর তা একই দিকে ইশারা করে। তিনি বলেন, আয়াতটি তাঁর কুদরতের পূর্ণতা আর বান্দাদের প্রতি তাঁর নিয়ামতের পরিপূর্ণতার কথা বলে, আর স্পষ্ট করে যে তিনি যা সৃষ্টি করেছেন তা তাদের উপকারের জন্যই করেছেন। আয়াতের শুরুর দিকে আছে লাকুম, অর্থাৎ তোমাদের জন্য। শব্দটির ভার এই শেষ কথাতেই। সমুদ্রকে বশ করার উদ্দেশ্য সমুদ্র নিজে নয়, আবার তাকে ভাগ্যের হাতেও ছেড়ে দেওয়া হয়নি। কুরতুবীর ভাষায়, তাকে বানানো হয়েছে তাঁর বান্দাদের উপকারের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Seeking Covers",
          "bn": "খোঁজার পরিধি কতটুকু"
        },
        "p": [
          {
            "en": "Wa-li-tabtaghu min fadlihi: and so that you may seek of His bounty. The commentators consulted here give the clause a narrow, concrete content. Ibn Kathir says: in trades and earnings, al-matajir wa-l-makasib. The Muyassar and as-Sa'di use almost the same words, with the various kinds of trade and earning. None of the three lists cargoes, catches or goods. They leave the bounty as a category, the many ways a person earns, and let the reader fill it from his own life.",
            "bn": "ওয়ালিতাবতাগূ মিন ফাদলিহী: আর যাতে তোমরা তাঁর অনুগ্রহ তালাশ কর। এখানে আনা তাফসীরগুলোতে এ অংশের অর্থ সীমিত, একেবারে বাস্তব। ইবন কাসীর বলেন: ব্যবসা-বাণিজ্য আর উপার্জনে, আল-মাতাজির ওয়াল-মাকাসিব। মুয়াসসার আর সা'দী প্রায় একই কথা বলেন: নানা রকম ব্যবসা ও উপার্জনের মাধ্যমে। জাহাজের মাল, ধরা মাছ বা পণ্যের কোনো তালিকা তিনজনের কেউই দেন না। অনুগ্রহকে তাঁরা একটা শ্রেণি হিসেবেই রেখে দেন, মানুষ যত উপায়ে রোজগার করে। বাকিটা পাঠক নিজের জীবন থেকে মিলিয়ে নেবেন।"
          },
          {
            "en": "At-Tabari ties the seeking more tightly to the ships. The vessels run by His command, he says, for your livelihoods, li-ma'ayishikum, and your moving about in the lands, wa-tasarrufikum fi l-bilad, to seek His bounty in them. In his paraphrase the sailing is not an end in itself. It serves two human needs at once: making a living, and being able to go from one land to another. The sea becomes a road, and the bounty is found at the far end of it, in the lands it opens.",
            "bn": "তাবারী খোঁজাকে জাহাজের সঙ্গে আরও শক্ত করে বাঁধেন। তাঁর ভাষায়, নৌযানগুলো তাঁর হুকুমে চলে তোমাদের জীবিকার জন্য, লিমাআয়িশিকুম, আর দেশে দেশে তোমাদের চলাফেরার জন্য, ওয়া তাসাররুফিকুম ফিল বিলাদ, যাতে সেখানে তাঁর অনুগ্রহ খুঁজতে পার। তাঁর ব্যাখ্যায় জাহাজ চলা নিজেই লক্ষ্য নয়। তা একসঙ্গে মানুষের দুটি প্রয়োজন মেটায়: রুজি রোজগার, আর এক দেশ থেকে আরেক দেশে যেতে পারা। সমুদ্র হয়ে যায় একটা পথ, আর অনুগ্রহ মেলে সেই পথের ওপারে, যে দেশগুলো সে খুলে দেয় সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ma'arif Weighs Three Senses",
          "bn": "মাআরিফের তিন সম্ভাব্য অর্থ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, in a comment that covers 45:12 and 45:13 together, lays out several ways of taking the clause. First, it says, when the Qur'an generally uses the expression to seek His grace, it refers to exerting oneself in seeking a livelihood. Second, the phrase could mean that man has been given the skill to move boats and pilot ships on the surface of the waters, so that he may carry out his commercial activities across the globe. Both keep the seeking close to work and trade.",
            "bn": "মাআরিফুল কুরআন ৪৫:১২ ও ৪৫:১৩ আয়াত একসঙ্গে আলোচনা করে, আর এ অংশটি বোঝার একাধিক পথ সামনে রাখে। প্রথমত, তার কথায়, কুরআন সাধারণত যখন তাঁর অনুগ্রহ তালাশ করার কথা বলে, তখন বোঝায় জীবিকার জন্য খাটাখাটনি করা। দ্বিতীয়ত, কথাটার অর্থ হতে পারে যে মানুষকে পানির উপর নৌকা চালানো আর জাহাজ পরিচালনার দক্ষতা দেওয়া হয়েছে, যাতে সে দুনিয়াজুড়ে বাণিজ্য চালাতে পারে। দুটো অর্থই খোঁজাকে রাখে কাজ আর ব্যবসার কাছাকাছি।"
          },
          {
            "en": "The third sense, Ma'arif says, is possible because seeking grace may have nothing to do with the sailing of boats at all. Subjugating the sea then has a special meaning: Allah created many useful things in the sea and subjugated it for mankind's benefit, so that they may draw out its minerals and other wealth. Ma'arif adds a remark of its own about how much the oceans hold; that is its observation, not something the Arabic commentaries consulted for this verse say. It leaves the three senses side by side without choosing.",
            "bn": "মাআরিফ বলে, তৃতীয় অর্থটিও সম্ভব, কারণ অনুগ্রহ তালাশের সঙ্গে নৌকা বা জাহাজ চলার হয়তো কোনো সম্পর্কই নেই। তখন সমুদ্রকে বশ করার একটা বিশেষ অর্থ দাঁড়ায়: আল্লাহ সমুদ্রে বহু উপকারী জিনিস সৃষ্টি করেছেন আর মানুষের কল্যাণে তাকে বশ করে দিয়েছেন, যাতে তারা তার খনিজ ও অন্যান্য সম্পদ বের করে আনতে পারে। সাগরে কত সম্পদ লুকিয়ে আছে, সে বিষয়ে মাআরিফ নিজের একটা মন্তব্যও যোগ করে। সেটা তার নিজের পর্যবেক্ষণ, এ আয়াতের জন্য আনা আরবি তাফসীরগুলোর কথা নয়। তিনটি অর্থকে সে পাশাপাশি রেখে দেয়, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Aimed at Something",
          "bn": "শোকরের লক্ষ্য কী"
        },
        "p": [
          {
            "en": "Wa-la'allakum tashkurun: and perhaps you will be grateful. Grateful for what, exactly? The commentators consulted here answer from slightly different places, and their answers sit together without contradiction. Ibn Kathir points to the goods. The thanks is for obtaining the benefits brought to you from distant regions and far horizons, min al-aqalim an-na'iya wa-l-afaq al-qasiya. His eye is on the arrival: what reaches a person across water he did not cross himself, from places he may never see.",
            "bn": "ওয়া লাআল্লাকুম তাশকুরূন: আর হয়তো তোমরা শোকর করবে। কিন্তু শোকর ঠিক কীসের জন্য? এখানে যাঁদের তাফসীর আনা হয়েছে, তাঁরা উত্তর দেন একটু ভিন্ন ভিন্ন দিক থেকে। তবু উত্তরগুলো পরস্পরবিরোধী নয়, পাশাপাশিই থাকে। ইবন কাসীর দেখান মালামালের দিকে। তাঁর মতে শোকর হলো দূরদূরান্তের অঞ্চল আর দূরতম দিগন্ত থেকে তোমাদের কাছে বয়ে আনা উপকারগুলো পাওয়ার জন্য, মিনাল আকালীমিন না-ইয়া ওয়াল আফাকিল কাসিয়া। তাঁর নজর জিনিস এসে পৌঁছানোর দিকে: যে সাগর মানুষ নিজে পাড়ি দেয়নি, তা পেরিয়ে এমন সব জায়গা থেকে জিনিস তার হাতে আসে, যা সে হয়তো কোনোদিন চোখেও দেখবে না।"
          },
          {
            "en": "At-Tabari and the Muyassar point instead to the subjection itself, and then say what the thanks consists of. At-Tabari: so that you thank your Lord for His subjecting that to you, and so worship Him and obey Him in what He commands you and forbids you. The Muyassar uses nearly the same sentence and adds one word, wahdahu: worship Him alone. In both, gratitude is not left as a feeling. It is spelled out as worship and obedience, the opposite of the arrogant persistence of the hearer in 45:8.",
            "bn": "তাবারী আর মুয়াসসার আঙুল তোলেন খোদ বশ করে দেওয়ার দিকে, তারপর বলে দেন শোকর আসলে কী দিয়ে হয়। তাবারীর কথা: যাতে তোমাদের জন্য এটা বশ করে দেওয়ার কারণে তোমরা রবের শোকর কর, অর্থাৎ তাঁর ইবাদত কর আর তিনি যা আদেশ করেন ও যা নিষেধ করেন তাতে তাঁর আনুগত্য কর। মুয়াসসার প্রায় একই বাক্য বলে, শুধু একটা শব্দ যোগ করে, ওয়াহদাহু: কেবল তাঁরই ইবাদত কর। দুজনের কাছেই শোকর শুধু একটা অনুভূতি হয়ে থাকে না। তা খুলে বলা হয় ইবাদত আর আনুগত্য হিসেবে, ৪৫:৮ আয়াতের শ্রোতার অহংকারী জেদের ঠিক উল্টো।"
          },
          {
            "en": "As-Sa'di looks forward, to what thanks brings. Thank Allah, he writes, for if you thank Him He will increase you in His favours and reward you for your gratitude with an abundant reward. So the three answers line up along a single path: notice the goods that arrived, recognise the One who arranged their arrival, and answer Him with worship and obedience, and the gift does not end there but grows. None of the commentators here claims that any one of these is the only meaning of the clause.",
            "bn": "সা'দী তাকান সামনের দিকে, শোকর কী এনে দেয় সেদিকে। তিনি লেখেন, আল্লাহর শোকর কর, কারণ শোকর করলে তিনি তোমাদের নিয়ামত বাড়িয়ে দেবেন আর শোকরের বিনিময়ে বিপুল প্রতিদান দেবেন। তাহলে তিনটি উত্তর এক পথেই সাজানো: যে মালামাল এসে পৌঁছাল তা খেয়াল করা, যিনি তা পৌঁছানোর ব্যবস্থা করলেন তাঁকে চেনা, আর ইবাদত ও আনুগত্য দিয়ে তাঁকে জবাব দেওয়া। তাতে দান সেখানেই থেমে যায় না, বাড়তে থাকে। এখানকার কোনো তাফসীরকারই দাবি করেন না যে এর যেকোনো একটিই এ অংশের একমাত্র অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Commentaries Stop",
          "bn": "যেখানে তাফসীর থেমে যায়"
        },
        "p": [
          {
            "en": "It is worth saying plainly what these texts do not do. Al-Baghawi, in the text consulted for this verse, simply quotes it and adds no comment. None of the commentaries consulted here cites a parallel verse for 45:12, attaches a hadith to it, or reports an occasion of revelation for it, so this article offers none. None of them mentions fishing, pearls or ornaments under this verse, and none describes storms or the fear of drowning here. Whatever other passages may hold, these comments on 45:12 do not go there.",
            "bn": "এই তাফসীরগুলো কী করে না, সেটাও সোজাসুজি বলা দরকার। এ আয়াতের জন্য আনা বাগাভীর লেখায় তিনি শুধু আয়াতটি উদ্ধৃত করেন, কোনো মন্তব্য যোগ করেন না। আনা তাফসীরগুলোর কোনোটিই ৪৫:১২ আয়াতের সঙ্গে কাছাকাছি অর্থের কোনো আয়াত মেলায় না, কোনো হাদিস জুড়ে দেয় না, নাজিলের কোনো প্রেক্ষাপটও বলে না। তাই এ লেখাতেও সেসব নেই। এ আয়াতের আলোচনায় মাছ ধরা, মুক্তা বা অলংকারের কথা তাঁরা কেউ আনেন না, ঝড় বা ডুবে মরার ভয়ের কথাও এখানে বলেন না। অন্য আয়াতে যা-ই থাকুক, ৪৫:১২ নিয়ে এই মন্তব্যগুলো সেদিকে যায় না।"
          },
          {
            "en": "What they do say is enough to read the verse by. Ibn Kathir's abridged English edition sets 45:12 under a heading that calls the subjection of the sea one of Allah's signs, and the very next verse, 45:13, widens the same subjection to whatever is in the heavens and on the earth. That wider claim has its own treatment. Here the commentators keep to one element, one command, one kind of seeking and one hoped-for response, and the verse is better served by staying with that than by importing what it does not mention.",
            "bn": "তাঁরা যা বলেন, আয়াতটি পড়ার জন্য তাই যথেষ্ট। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪৫:১২ আয়াতকে রাখে এমন এক শিরোনামের নিচে, যা সমুদ্রকে বশ করে দেওয়াকে আল্লাহর নিদর্শনগুলোর একটি বলে। আর ঠিক পরের আয়াত, ৪৫:১৩, এই বশ করে দেওয়াকে বিস্তৃত করে আকাশ ও পৃথিবীর সবকিছু পর্যন্ত। সেই বড় দাবির আলোচনা আলাদা। এখানে তাফসীরকারেরা থাকেন একটি উপাদান, একটি হুকুম, এক ধরনের খোঁজা আর একটি প্রত্যাশিত সাড়া নিয়ে। আয়াত যা বলেনি তা বাইরে থেকে টেনে আনার চেয়ে এর মধ্যে থাকাই আয়াতের প্রতি বেশি সুবিচার।"
          }
        ]
      },
      {
        "h": {
          "en": "Tracing What Arrives",
          "bn": "যা এসে পৌঁছায় তার খোঁজ"
        },
        "p": [
          {
            "en": "The verse can be read in a day's ordinary objects. Take Ibn Kathir's phrase about benefits brought from distant regions and ask of a few things in your house where they came from and what they crossed to reach you. You did not cross that distance. Someone set out to seek a living, and on the commentators' reading the road he used was held open by a command he did not give. Answering that question honestly, item by item, is the first of the three steps the commentators set out together.",
            "bn": "আয়াতটি পড়া যায় দিনের সাধারণ জিনিসপত্রের মধ্যেও। দূরদূরান্তের অঞ্চল থেকে বয়ে আনা উপকার নিয়ে ইবন কাসীরের কথাটা মনে রেখে ঘরের কয়েকটা জিনিসকে জিজ্ঞেস করুন: কোথা থেকে এলে, আমার কাছে পৌঁছাতে কী কী পার হলে? সেই দূরত্ব আপনি পার হননি। কেউ রুজির খোঁজে বেরিয়েছিল। আর তাফসীরকারদের পাঠে, সে যে পথ ধরেছিল তা খোলা রেখেছিল এমন এক হুকুম, যা সে নিজে দেয়নি। এক এক করে সৎভাবে এ প্রশ্নের উত্তর দেওয়াই তাফসীরকারদের একসঙ্গে দেখানো তিনটি ধাপের প্রথমটি।"
          },
          {
            "en": "The second and third steps are harder because they reach into conduct. At-Tabari and the Muyassar make gratitude a matter of worshipping Allah and obeying Him in what He commands and forbids. That puts the question into the seeking itself. If the bounty you go out for is His, then how you seek it is part of how you thank Him for it. A living earned in disobedience sits awkwardly beside the words la'allakum tashkurun, because the thanks the verse hopes for is shown in obedience.",
            "bn": "দ্বিতীয় আর তৃতীয় ধাপ কঠিন, কারণ তা আচরণের ভেতরে ঢুকে পড়ে। তাবারী আর মুয়াসসার শোকরকে বানান আল্লাহর ইবাদত আর তাঁর আদেশ-নিষেধ মানার বিষয়। ফলে প্রশ্নটা খোঁজার ভেতরেই চলে আসে। যে অনুগ্রহের খোঁজে আপনি বের হন তা যদি তাঁরই হয়, তবে কীভাবে খুঁজছেন সেটাও তাঁর শোকরেরই অংশ। নাফরমানির পথে কামানো রুজি লাআল্লাকুম তাশকুরূন কথাটার পাশে বেমানান দাঁড়ায়, কারণ আয়াত যে শোকরের আশা করে তা প্রকাশ পায় আনুগত্যে।"
          },
          {
            "en": "And as-Sa'di's promise turns the whole exercise from duty into hope. Thanks, he says, brings increase and an abundant reward. The verse began right after a portrait of someone who heard the signs and walked past them. It ends by asking you to do the opposite with something as plain as water: look at it, see whose command holds it, earn your share of His bounty in a way He approves, and say thank you in the form of obedience. That is a small enough practice to begin today.",
            "bn": "আর সা'দীর প্রতিশ্রুতি পুরো ব্যাপারটাকে দায় থেকে আশায় নিয়ে যায়। তাঁর কথায়, শোকর বাড়তি নিয়ামত আর বিপুল প্রতিদান আনে। আয়াতটা শুরু হয়েছিল এমন এক লোকের ছবির ঠিক পরে, যে নিদর্শন শুনেও পাশ কাটিয়ে চলে গেছে। শেষ হয় আপনাকে উল্টোটা করতে বলে, পানির মতো সাদামাটা একটা জিনিস দিয়ে। তাকিয়ে দেখুন, বুঝুন কার হুকুম তাকে ধরে রেখেছে, তাঁর অনুগ্রহ থেকে নিজের ভাগ রোজগার করুন তাঁর পছন্দের পথে, আর আনুগত্যের রূপে বলুন: শুকরিয়া। অভ্যাসটা এতই ছোট যে আজই শুরু করা যায়।"
          }
        ]
      }
    ]
  },
  "45:13": {
    "sections": [
      {
        "h": {
          "en": "From the Sea to Everything",
          "bn": "সমুদ্র থেকে সবকিছুতে"
        },
        "p": [
          {
            "en": "Wa sakhkhara lakum ma fi al-samawati wa ma fi al-ardi jami'an minhu: and He has subjected to you whatever is in the heavens and whatever is on the earth, all of it from Him. The verse opens with and, carrying on the sentence of 45:12, where Allah subjected the sea so that ships run on it by His command. Ibn Kathir introduces the pair as some of the favours Allah gave His servants, and at-Tabari, closing his comment here, speaks of what Allah subjected to you in these two verses.",
            "bn": "ওয়া সাখখারা লাকুম মা ফিস সামাওয়াতি ওয়া মা ফিল আরদি জামী'আন মিনহু: আর আকাশে যা আছে আর জমিনে যা আছে, সবই তিনি তোমাদের কাজে লাগিয়ে দিয়েছেন, সবই তাঁর পক্ষ থেকে। আয়াতের শুরু 'আর' দিয়ে। অর্থাৎ কথাটা ৪৫:১২ আয়াতেরই ধারাবাহিকতা, যেখানে আল্লাহ সমুদ্রকে বশ করে দিয়েছেন, যাতে তাঁর হুকুমে তাতে জাহাজ চলে। ইবন কাসীর এ দুই আয়াতকে পরিচয় করান বান্দাদের প্রতি আল্লাহর কিছু অনুগ্রহের বিবরণ হিসেবে। তাবারীও এখানে আলোচনা শেষ করতে গিয়ে বলেন, এই দুই আয়াতে আল্লাহ তোমাদের জন্য যা বশ করে দিয়েছেন বলে জানিয়েছেন।"
          },
          {
            "en": "Around the pair, the surah is busy with other things. Before 45:12 it describes the man who hears Allah's verses recited and persists in arrogance as if he had not heard them, and 45:11 calls this Qur'an guidance. After it, 45:14 tells the believers to forgive those who do not hope for the days of Allah. Between the warning and the forbearance, these two verses set out what has already been given, and this verse widens the gift from the sea to everything above and below. It ends: in that are signs for a people who reflect.",
            "bn": "এ দুই আয়াতের আশপাশে সূরার আলোচনা অন্য দিকে। ৪৫:১২-এর আগে আছে সেই লোকের কথা, যে আল্লাহর আয়াত তিলাওয়াত শোনে, তারপর অহংকারে অটল থাকে, যেন শোনেইনি। ৪৫:১১ আয়াত বলে, এই কুরআন হিদায়াত। পরে ৪৫:১৪ আয়াত মুমিনদের বলে, যারা আল্লাহর দিনগুলোর আশা রাখে না তাদের ক্ষমা করে দিতে। সতর্কবাণী আর ক্ষমার মাঝখানে এ দুই আয়াত গুনে দেখায় কী কী আগেই দেওয়া হয়ে গেছে। আর এই আয়াত দানের পরিধি সমুদ্র থেকে বাড়িয়ে নিয়ে যায় উপরে-নিচে সবকিছুতে। শেষ কথা: এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sun, Beast and Mountain",
          "bn": "সূর্য, প্রাণী আর পাহাড়"
        },
        "p": [
          {
            "en": "The commentators fill the two halves of the verse with examples, and their lists differ in length. At-Tabari puts the sun, the moon and the stars in the heavens; on the earth he names beasts, trees, mountains, inanimate things and ships, all subjected for your benefits and your interests. Al-Muyassar keeps nearly the same list: sun, moon and stars above, beasts, trees and ships below, and more besides, for your benefit. Ibn Kathir names the stars, the mountains, the seas and the rivers, and all that you put to use.",
            "bn": "তাফসীরকারেরা আয়াতের দুই অংশ ভরে দেন উদাহরণ দিয়ে, তবে কারও তালিকা লম্বা, কারও ছোট। তাবারীর মতে আকাশে আছে সূর্য, চাঁদ আর তারকা। জমিনে তিনি গোনেন জীবজন্তু, গাছপালা, পাহাড়, জড়বস্তু আর নৌযান। এ সবই বশ করা হয়েছে তোমাদের উপকার আর কল্যাণের জন্য। মুয়াসসারের তালিকাও প্রায় একই: উপরে সূর্য, চাঁদ, তারা, নিচে জীবজন্তু, গাছপালা, নৌযান, আরও অনেক কিছু, সবই তোমাদের উপকারে। ইবন কাসীর নাম করেন তারকারাজি, পাহাড়, সাগর আর নদীর, সঙ্গে সেই সবকিছুর, যা তোমরা কাজে লাগাও।"
          },
          {
            "en": "As-Sa'di draws the widest circle. The verse, he says, covers the bodies of the heavens and the earth themselves, and what Allah placed in them: the sun and the moon, the stars fixed and moving, the kinds of animals, the varieties of trees and fruits, the classes of minerals and other things besides. All of it, in his words, is made ready for the interests of the children of Adam, and for the interests of whatever their own necessities depend on.",
            "bn": "সবচেয়ে বড় বৃত্তটা আঁকেন সা'দী। তাঁর কথায়, আয়াতের আওতায় পড়ে আকাশ আর জমিনের নিজস্ব দেহ, আর আল্লাহ এ দুয়ের ভেতরে যা রেখে দিয়েছেন তা-ও। সূর্য, চাঁদ, স্থির আর চলমান তারকা, নানা জাতের প্রাণী, নানা রকম গাছ ও ফল, নানা শ্রেণির খনিজ, আরও কত কী। তিনি বলেন, এ সবকিছু প্রস্তুত রাখা হয়েছে আদম সন্তানের কল্যাণের জন্য। শুধু তাদের নয়, তাদের জীবনের প্রয়োজন যেসব জিনিসের উপর নির্ভর করে, সেগুলোর কল্যাণের জন্যও।"
          },
          {
            "en": "What does subjected mean, when nobody rides a star? Al-Baghawi answers in one line: the meaning of their subjection is that He created them for our benefit, so a thing is subjected to us in the sense that we draw benefit from it. At-Tabari adds a phrase in his comment on the verse's ending: these are things that none but Allah is able to subject. The serving is real, and the commentators never let it drift loose from the One who set it serving.",
            "bn": "তারার পিঠে তো কেউ চড়ে না, তাহলে বশ করা মানে কী? বাগাভী জবাব দেন একটিমাত্র বাক্যে: এগুলোকে বশ করার অর্থ, আল্লাহ এগুলো সৃষ্টি করেছেন আমাদের উপকারের জন্য। কাজেই কোনো জিনিস আমাদের বশীভূত এই অর্থে যে আমরা তা থেকে উপকার পাই। আয়াতের শেষাংশের আলোচনায় তাবারী আরেকটি কথা যোগ করেন: এগুলো এমন জিনিস, যা আল্লাহ ছাড়া আর কেউ বশ করতে পারে না। সেবাটা সত্যি। কিন্তু যিনি এগুলোকে সেবায় লাগিয়েছেন, তাঁর থেকে তাফসীরকারেরা সেবাকে কখনো আলাদা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "All of It, From Him",
          "bn": "সবটাই তাঁর পক্ষ থেকে"
        },
        "p": [
          {
            "en": "Then come the two words jami'an minhu. On the reading of the majority, jami'an gathers everything just listed and minhu names its source. At-Tabari paraphrases: all that I have mentioned to you of these favours, O people, are favours from Allah that He bestowed on you, and a bounty from Him with which He favoured you. Al-Qurtubi says it is His act and His creation, and kindness and favour from Him. As-Sa'di reads minhu as from His bounty and His kindness.",
            "bn": "এরপর আসে দুটি শব্দ: জামী'আন মিনহু। অধিকাংশ কারীর পাঠে জামী'আন এইমাত্র গোনা সবকিছুকে এক জায়গায় জড়ো করে, আর মিনহু বলে দেয় এগুলো কোথা থেকে এল। তাবারী অর্থটা খুলে বলেন এভাবে: হে মানুষ, এসব নিয়ামতের যা কিছু তোমাদের কাছে উল্লেখ করেছি, সবই আল্লাহর দেওয়া নিয়ামত, যা তিনি তোমাদের দান করেছেন, তাঁর অনুগ্রহ, যা দিয়ে তিনি তোমাদের ধন্য করেছেন। কুরতুবী বলেন, এ তাঁরই কাজ, তাঁরই সৃষ্টি, তাঁর পক্ষ থেকে ইহসান ও নিয়ামত। সা'দী মিনহু-র অর্থ করেন: তাঁর অনুগ্রহ ও ইহসান থেকে।"
          },
          {
            "en": "Ibn Kathir takes the words in two steps. All of it, he says, is from His bounty, His kindness and His favour; then jami'an minhu means from Him alone, with no partner sharing in it. He sets beside it 16:53: and whatever blessing you have, it is from Allah; then when harm touches you, it is to Him that you cry for help. The cited verse ties both ends to one address. The blessing comes from Him, and in hardship it is to Him that people cry.",
            "bn": "ইবন কাসীর শব্দ দুটি ধরেন দুই ধাপে। প্রথমে বলেন, সবই তাঁর অনুগ্রহ, ইহসান আর দয়ার দান। তারপর বলেন, জামী'আন মিনহু মানে কেবল তাঁরই কাছ থেকে, এতে তাঁর কোনো শরিক নেই। পাশে তিনি এনে রাখেন ১৬:৫৩ আয়াত: তোমাদের কাছে যে নিয়ামতই আছে, তা আল্লাহর পক্ষ থেকে। তারপর যখন দুঃখকষ্ট তোমাদের ছোঁয়, তখন তাঁর কাছেই তোমরা আর্তনাদ করো। উদ্ধৃত আয়াতটি দুই প্রান্তকে একই ঠিকানায় বাঁধে। নিয়ামত আসে তাঁর কাছ থেকে, আর বিপদে মানুষ ডাকে তাঁকেই।"
          },
          {
            "en": "Al-Baghawi brings two short glosses. Ibn 'Abbas (RA), he reports, said of jami'an minhu: all of that is mercy from Him. Az-Zajjaj said: all of that is bounty and kindness from Him. Al-Muyassar gathers the sense into one sentence: all these blessings are a favour from Allah alone, which He bestowed on you, and a bounty He gave. The wording varies, mercy here, favour or bounty there, but none of them reads the two words as anything other than a statement of where the gift came from.",
            "bn": "বাগাভী দুটি ছোট ব্যাখ্যা আনেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) জামী'আন মিনহু সম্পর্কে বলেছেন: এর সবটাই তাঁর পক্ষ থেকে রহমত। যাজ্জাজ বলেছেন: এর সবটাই তাঁর অনুগ্রহ ও ইহসান। মুয়াসসার পুরো অর্থটা একটি বাক্যে গুছিয়ে দেয়: এসব নিয়ামত কেবল আল্লাহর পক্ষ থেকে দয়া, যা তিনি তোমাদের দান করেছেন, তাঁর দেওয়া অনুগ্রহ। কোথাও রহমত, কোথাও দয়া বা অনুগ্রহ, শব্দ বদলায়। কিন্তু কেউই এ দুই শব্দকে দানের উৎস জানিয়ে দেওয়া ছাড়া অন্য কিছু হিসেবে পড়েন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Minnatan: Another Reading",
          "bn": "মিন্নাতান: ভিন্ন এক পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that the same two words were also read another way. Ibn 'Abbas (RA), al-Jahdari and others read jami'an minnatan, with a kasra under the mim, a doubled nun and tanwin at the end, in the accusative as a verbal noun. The sense then becomes: all of it, as a favour. Abu 'Amr is quoted as saying that he heard Maslamah read it the same way, minnatan, meaning out of bounty and generosity.",
            "bn": "কুরতুবী জানান, এ দুই শব্দ অন্যভাবেও পড়া হয়েছে। ইবন আব্বাস (রাঃ), জাহদারী ও আরও কেউ কেউ পড়েছেন জামী'আন মিন্নাতান। মীমের নিচে যের, নূনে তাশদীদ, শেষে তানবীন, আর শব্দটি মাসদার হিসেবে মানসূব। তখন অর্থ দাঁড়ায়: সবটাই, অনুগ্রহ হিসেবে। আবু আমরের উক্তি তিনি উদ্ধৃত করেন যে মাসলামাকেও তিনি এভাবে মিন্নাতান পড়তে শুনেছেন, অর্থাৎ দয়া ও মহানুভবতা হিসেবে।"
          },
          {
            "en": "A third form is reported from Maslamah ibn Muharib as well: jami'an mannuhu, with the word for favour joined to the pronoun, His favour. Abu Hatim, as al-Qurtubi gives it, takes this as the predicate of an omitted subject: that is His favour, or it is His favour. Al-Qurtubi then remarks that the reading of the majority is plain in meaning. On each of these readings the subjection is presented as a favour from Allah; what differs is how the words carry that meaning, and the article leaves the matter there.",
            "bn": "মাসলামা ইবন মুহারিব থেকে তৃতীয় আরেকটি রূপও বর্ণিত: জামী'আন মান্নুহু। এখানে অনুগ্রহবাচক শব্দটি সর্বনামের সঙ্গে যুক্ত, অর্থ: তাঁর অনুগ্রহ। কুরতুবীর বর্ণনায় আবু হাতিম একে ধরেন উহ্য উদ্দেশ্যের বিধেয় হিসেবে: ওটা তাঁর অনুগ্রহ, বা এটা তাঁর অনুগ্রহ। এরপর কুরতুবী মন্তব্য করেন, অধিকাংশের পাঠের অর্থ সুস্পষ্ট। প্রতিটি পাঠেই বশ করে দেওয়াটা আল্লাহর অনুগ্রহ হিসেবে এসেছে। পার্থক্য কেবল শব্দগুলো সে অর্থ কীভাবে বহন করে তাতে। এ লেখা বিষয়টিকে সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Through Ibn 'Abbas",
          "bn": "ইবন আব্বাস (রাঃ) সূত্রে দুই বর্ণনা"
        },
        "p": [
          {
            "en": "At-Tabari, and Ibn Kathir after him, carry a longer report through al-'Awfi from Ibn 'Abbas (RA) on this verse: everything is from Allah, and that name in it is one of His names; so it is all from Him, no disputer can dispute Him in it, and be certain that it is so. Ibn Kathir's English abridgement renders the middle clause as: that is a Name from His Names. Neither commentator explains the clause further, so it is left here as they leave it.",
            "bn": "তাবারী, আর তাঁর পরে ইবন কাসীর, আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে এ আয়াত নিয়ে একটু দীর্ঘ বর্ণনা আনেন: সবকিছু আল্লাহর পক্ষ থেকে, আর এতে যে নাম আছে তা তাঁর নামসমূহের একটি। কাজেই সবটাই তাঁর কাছ থেকে, এতে কোনো বিরোধী তাঁর সঙ্গে বিরোধ করতে পারে না, আর নিশ্চিত জেনে রাখো যে ব্যাপারটা এমনই। ইবন কাসীরের ইংরেজি সংক্ষেপে মাঝের অংশটির অনুবাদ: ওটা তাঁর নামসমূহের একটি নাম। দুজনের কেউই অংশটির আর ব্যাখ্যা দেননি। তাই এখানেও তা রেখে দেওয়া হলো যেমন তাঁরা রেখেছেন।"
          },
          {
            "en": "Ibn Kathir also brings, from Ibn Abi Hatim, a report in which a man asks 'Abdullah ibn 'Amr (RA) and then Ibn 'Abbas (RA) what creation was made from, and this verse is recited in answer. Ibn Kathir passes his own judgement on it: a gharib report, with nakarah in it, something objectionable. Nothing is built on it here. As for the Prophet ﷺ, none of the commentaries consulted here attaches a hadith of his to this verse, so the article quotes none.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে আরেকটি বর্ণনাও আনেন। তাতে এক ব্যক্তি আবদুল্লাহ ইবন আমর (রাঃ) ও পরে ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করে, সৃষ্টিজগৎ কী থেকে সৃষ্টি হয়েছে, আর জবাবে এ আয়াত তিলাওয়াত করা হয়। ইবন কাসীর নিজেই এর বিচার করে দেন: বর্ণনাটি গারীব, আর এতে নাকারাত আছে, অর্থাৎ আপত্তিকর কিছু। তাই এর উপর এখানে কিছুই দাঁড় করানো হয়নি। আর নবী ﷺ-এর কোনো হাদীস এ আয়াতের সঙ্গে যুক্ত করেননি এখানে দেখা তাফসীরগুলোর কেউই। কাজেই এ লেখায় কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs That Need a Thinker",
          "bn": "নিদর্শন চায় চিন্তাশীল মন"
        },
        "p": [
          {
            "en": "The verse closes: inna fi dhalika la-ayatin li-qawmin yatafakkarun, in that are signs for a people who reflect. At-Tabari takes that as Allah's subjecting to you what He told you of in these two verses, and the signs as marks and indications that you have no god but Him, who bestowed these favours and subjected things none but He can subject. The people who reflect, in his gloss, are those who think over Allah's signs, proofs and evidences, take lessons from them and are admonished when they ponder them.",
            "bn": "আয়াতের শেষ: ইন্না ফী যালিকা লা-আয়াতিল লিকাওমিই ইয়াতাফাক্কারূন, এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন আছে। তাবারীর মতে 'এতে' মানে এই দুই আয়াতে আল্লাহ যা কিছু তোমাদের জন্য বশ করে দেওয়ার কথা জানিয়েছেন, তাতে। আর নিদর্শন মানে এমন আলামত ও প্রমাণ যে তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। তিনিই এসব নিয়ামত দিয়েছেন, তিনিই এমন জিনিস বশ করেছেন যা আর কেউ পারে না। চিন্তাশীল কারা? তাবারী বলেন, যারা আল্লাহর আয়াত, দলিল ও প্রমাণ নিয়ে ভাবে, তা থেকে শিক্ষা নেয়, আর গভীরভাবে ভাবলে উপদেশ গ্রহণ করে।"
          },
          {
            "en": "Al-Muyassar says the same in brief: in what Allah has subjected to you are marks and indications of His oneness, for a people who reflect on His signs and proofs and take lessons from them. As-Sa'di explains why the verse ends this way. What was given, he writes, obliges people to spend their utmost effort in thanking Him for His favour, and to let their thoughts sink deep into pondering His signs and His wisdom; and for this reason Allah said: in that are signs for a people who reflect.",
            "bn": "মুয়াসসার একই কথা বলে সংক্ষেপে: আল্লাহ তোমাদের জন্য যা বশ করেছেন, তাতে তাঁর একত্বের আলামত ও প্রমাণ আছে, সেই সম্প্রদায়ের জন্য যারা তাঁর আয়াত ও দলিল নিয়ে ভাবে আর শিক্ষা নেয়। আয়াতটা কেন এভাবে শেষ হলো, সা'দী তার কারণ দেখান। তাঁর কথায়, এই দান মানুষের উপর দায় চাপায়, যেন তারা তাঁর নিয়ামতের শোকর আদায়ে সর্বোচ্চ চেষ্টা ঢেলে দেয়, আর তাঁর আয়াত ও হিকমত নিয়ে ভাবনায় তাদের চিন্তা গভীরে ঢুকে যায়। এ কারণেই আল্লাহ বলেছেন: এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন আছে।"
          },
          {
            "en": "He then sets out what the reflection finds. The creating, ordering and subjecting of these things point to Allah's will being carried through and to His complete power. Their precision, mastery, wondrous craft and beautiful form point to the completeness of His wisdom and knowledge. Their vastness, greatness and number point to the breadth of His dominion and authority. The particular ways things are set apart, and the opposites among them, show that He does whatever He wills. Their benefits, for religion and for this world, point to the breadth of His mercy and kindness.",
            "bn": "তারপর তিনি দেখান, ভাবলে কী পাওয়া যায়। এগুলোর সৃষ্টি, পরিচালনা আর বশ করে দেওয়া প্রমাণ করে, আল্লাহর ইচ্ছা কার্যকর হয় আর তাঁর ক্ষমতা পরিপূর্ণ। এগুলোর নিখুঁত গড়ন, মজবুতি, অপূর্ব কারিগরি আর সুন্দর আকৃতি দেখায় তাঁর হিকমত ও জ্ঞান কত পূর্ণ। এগুলোর বিশালতা, মহিমা আর সংখ্যার প্রাচুর্য দেখায় তাঁর রাজত্ব ও কর্তৃত্ব কত বিস্তৃত। জিনিসগুলোর আলাদা আলাদা বৈশিষ্ট্য আর পরস্পরবিরোধী বস্তুর সহাবস্থান প্রমাণ করে, তিনি যা চান তা-ই করেন। আর দ্বীন ও দুনিয়ার যত উপকার এগুলোতে আছে, তা দেখায় তাঁর রহমত ও ইহসান কত প্রশস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks With No Partner",
          "bn": "শরিকহীন শোকর"
        },
        "p": [
          {
            "en": "As-Sa'di's conclusion follows: all of that shows that He alone is the one worshipped, to whom alone worship, humility and love are due, and that His messengers are truthful in what they brought. These, he says, are clear proofs of reason that admit neither suspicion nor doubt. At-Tabari draws the same consequence earlier, at jami'an minhu: so praise Him and no other, since no partner shared with Him in bestowing these favours; He alone bestowed them, and all of them are from Him.",
            "bn": "সা'দীর উপসংহার: এ সবকিছু প্রমাণ করে, একমাত্র তিনিই মা'বুদ, ইবাদত, বিনয় আর ভালোবাসা কেবল তাঁরই প্রাপ্য, আর তাঁর রাসূলগণ যা নিয়ে এসেছেন তাতে তাঁরা সত্যবাদী। তিনি বলেন, এগুলো বুদ্ধির স্পষ্ট দলিল, যাতে সন্দেহ বা সংশয়ের জায়গা নেই। তাবারী একই সিদ্ধান্ত টানেন আরও আগে, জামী'আন মিনহু-র আলোচনায়। তাঁর কথায়: কাজেই তাঁরই প্রশংসা করো, আর কারও নয়। কারণ এসব নিয়ামত দানে কোনো শরিক তাঁর সঙ্গে ছিল না। তিনি একাই তা দিয়েছেন, আর সবই তাঁর কাছ থেকে।"
          },
          {
            "en": "From there at-Tabari turns the favour into a charge: do not give Him a partner in your thanks to Him; single Him out for thanks and worship, and make divinity His alone, for you have no god besides Him. Al-Muyassar says: so worship Him, and do not set up a partner to Him. Al-Baghawi reads the same lesson straight from jami'an minhu: so do not set up rivals to Allah. The verse before ended with perhaps you will be grateful; on this one the commentators spell out to whom the gratitude belongs.",
            "bn": "এখান থেকে তাবারী নিয়ামতকে দায়িত্বে রূপ দেন: তাঁর শোকরে তাঁর কোনো শরিক বানিয়ো না। শোকর আর ইবাদত কেবল তাঁর জন্য রাখো, ইলাহ হওয়ার অধিকার একমাত্র তাঁকেই দাও, কারণ তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। মুয়াসসার বলে: কাজেই তাঁরই ইবাদত করো, তাঁর কোনো শরিক দাঁড় করিয়ো না। বাগাভী জামী'আন মিনহু থেকেই সরাসরি একই শিক্ষা পড়েন: সুতরাং আল্লাহর সমকক্ষ দাঁড় করিয়ো না। আগের আয়াত শেষ হয়েছিল 'যাতে তোমরা শোকর করো' দিয়ে। এ আয়াতে তাফসীরকারেরা খুলে বলেন, সেই শোকর কার প্রাপ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the List Slowly",
          "bn": "তালিকাটা ধীরে পড়া"
        },
        "p": [
          {
            "en": "The commentators' method on this verse is simple. They name what is plain to any listener, sun, moon and stars, beasts, trees, mountains, rivers and ships, and then ask two things of each: whose favour is this, and what does it show of Him. Their glosses stay close to the words of the verse. Its own ending, a people who reflect, sets the direction: the list is given in order to be thought over, and in their reading the thinking ends at the Giver.",
            "bn": "এ আয়াতে তাফসীরকারদের পদ্ধতি সরল। যে কোনো শ্রোতার চোখের সামনে যা আছে, সেগুলোরই নাম করেন তাঁরা: সূর্য, চাঁদ, তারা, জীবজন্তু, গাছপালা, পাহাড়, নদী, নৌযান। তারপর প্রতিটি সম্পর্কে দুটি প্রশ্ন তোলেন: এ কার অনুগ্রহ, আর এটা তাঁর সম্পর্কে কী দেখায়। তাঁদের ব্যাখ্যা আয়াতের শব্দের কাছাকাছিই থাকে। দিকটা ঠিক করে দেয় আয়াতের নিজের শেষ কথা, চিন্তাশীল সম্প্রদায়। তালিকা দেওয়া হয়েছে ভেবে দেখার জন্য, আর তাঁদের পাঠে সেই ভাবনা গিয়ে থামে দাতার কাছে।"
          },
          {
            "en": "That gives a plain practice. Take one thing from the commentators' lists that served you today without your asking, the sun, a tree, an animal, a river or a ship, and say the verse over it: subjected to me, and all of it from Him. Then give it the two responses the commentaries name: thanks to Him with no partner in it, and reflection that ends in worship. The verse promises signs only to a people who reflect, which makes the reflecting a task for the listener and not something the list does on its own.",
            "bn": "এ থেকে একটা সহজ অভ্যাস দাঁড়ায়। তাফসীরকারদের তালিকা থেকে এমন একটা জিনিস বেছে নিন, যা আজ না চাইতেই আপনার কাজে এসেছে: সূর্য, একটা গাছ, কোনো প্রাণী, নদী বা নৌযান। তার উপর আয়াতটা মনে মনে বলুন: আমার জন্য বশ করা হয়েছে, আর সবটাই তাঁর পক্ষ থেকে। তারপর তাফসীরগুলো যে দুটি জবাবের কথা বলে, সে দুটি দিন: শরিকহীন শোকর, আর এমন ভাবনা যা গিয়ে শেষ হয় ইবাদতে। আয়াত নিদর্শনের ওয়াদা দেয় কেবল চিন্তাশীলদের। কাজেই ভাবার দায়টা শ্রোতার, তালিকা নিজে নিজে তা করে দেয় না।"
          }
        ]
      }
    ]
  },
  "45:14": {
    "sections": [
      {
        "h": {
          "en": "Forgiveness After the Signs",
          "bn": "নিদর্শনের পরে ক্ষমার আদেশ"
        },
        "p": [
          {
            "en": "Two verses list what Allah has made serve people: the sea and its ships in 45:12, then everything in the heavens and the earth in 45:13, signs for a people who reflect. Verse 14 turns from that list to conduct. It opens with qul, say, addressed to the Prophet ﷺ, and carries a command to those who believe: yaghfiru li-lladhina la yarjuna ayyama llah, let them forgive those who do not hope for the days of Allah. The verse closes on a purpose: li-yajziya qawman bima kanu yaksibun, so that He may recompense a people for what they used to earn.",
            "bn": "আগের দুটি আয়াতে আল্লাহ গুনে গুনে দেখিয়েছেন কী কী তিনি মানুষের কাজে লাগিয়ে দিয়েছেন। ৪৫:১২ আয়াতে সমুদ্র আর তাতে চলা নৌযান, ৪৫:১৩ আয়াতে আসমান ও যমীনের সব কিছু, চিন্তাশীলদের জন্য নিদর্শন। ১৪ নম্বর আয়াত সেই তালিকা থেকে মোড় নেয় আচরণের দিকে। শুরু হয় কুল দিয়ে, অর্থাৎ বলুন, যা নবী ﷺ-কে সম্বোধন করে বলা। আর তাঁকে যা বলতে বলা হয়েছে, তা মুমিনদের প্রতি এক আদেশ: ইয়াগফিরূ লিল্লাযীনা লা ইয়ারজূনা আইয়্যামাল্লাহ, যারা আল্লাহর দিনগুলোর আশা রাখে না, তাদের যেন তারা ক্ষমা করে। আয়াত শেষ হয় একটি উদ্দেশ্য দিয়ে: লিয়াজযিয়া কাওমান বিমা কানূ ইয়াকসিবূন, যাতে তিনি এক সম্প্রদায়কে তাদের কামাইয়ের প্রতিদান দেন।"
          },
          {
            "en": "At-Tabari paraphrases the address as: say, O Muhammad, to those who believed Allah and followed you. Al-Muyassar puts it as those who affirmed Allah and followed His messengers. Both name the moment it is for, in nearly the same words: when the others reached the believers with harm and with what they hated. The grammar of yaghfiru also drew comment. At-Tabari and al-Qurtubi explain why the verb stands in the jussive though no condition comes before it, likening it to the answer that follows a condition, and al-Qurtubi records other parsings beside that one.",
            "bn": "তাবারী সম্বোধনটা খুলে বলেন এভাবে: হে মুহাম্মাদ, যারা আল্লাহকে সত্য বলে মেনেছে আর আপনার অনুসরণ করেছে, তাদের বলুন। মুয়াসসারের ভাষায়, যারা আল্লাহকে বিশ্বাস করেছে আর তাঁর রাসূলদের অনুসরণ করেছে। তারপর দুজনেই প্রায় একই কথায় বলে দেন ক্ষমাটা কোন মুহূর্তের জন্য: যখন অন্যরা মুমিনদের কষ্ট দেয়, তাদের অপছন্দের আচরণ করে। ইয়াগফিরূ শব্দের ব্যাকরণ নিয়েও আলোচনা আছে। আগে কোনো শর্ত না থাকলেও ক্রিয়াটি কেন জযম অবস্থায়, তাবারী আর কুরতুবী তার ব্যাখ্যা দেন। তাঁরা একে শর্তের পরে আসা জবাবের সঙ্গে তুলনা করেন। কুরতুবী এর পাশে আরও কয়েকটি বিশ্লেষণ উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Overlooking and Bearing Harm",
          "bn": "উপেক্ষা আর কষ্ট সহ্য করা"
        },
        "p": [
          {
            "en": "What does forgiving mean in this verse? Ibn Kathir answers with two verbs: yasfahu 'anhum, let them overlook them, and yahmilu l-adha minhum, let them bear the harm that comes from them. Al-Qurtubi gives ya'fu wa yatajawazu, let them pardon and pass over, and al-Muyassar uses the same pair. None of them turns the forgiveness into a declaration that the harm was acceptable. What they describe is a choice of response: not answering an injury with an injury of their own, and carrying for now what cannot be set right.",
            "bn": "এ আয়াতে ক্ষমা করা মানে কী? ইবন কাসীর জবাব দেন দুটি ক্রিয়ায়: ইয়াসফাহূ আনহুম, তারা যেন তাদের উপেক্ষা করে, আর ইয়াহমিলুল আযা মিনহুম, তাদের দেওয়া কষ্ট যেন সয়ে নেয়। কুরতুবী বলেন ইয়া'ফূ ওয়া ইয়াতাজাওয়াযূ, মাফ করে দেবে আর পাশ কাটিয়ে যাবে। মুয়াসসারও এই জোড়া শব্দই ব্যবহার করে। তাঁদের কেউই ক্ষমাকে এমন ঘোষণা বানাননি যে কষ্টটা মেনে নেওয়ার মতো ছিল। তাঁরা যা বলছেন তা হলো জবাব বেছে নেওয়ার ব্যাপার। আঘাতের জবাবে নিজে আঘাত না করা, আর যা এখনই ঠিক করা যায় না, আপাতত তার ভার বয়ে চলা।"
          },
          {
            "en": "As-Sa'di reads the verse as a lesson in character. Allah, he says, commands His believing servants to husn al-khuluq, good character, and to sabr, patience, with the harm done by those who associate partners with Him. Set side by side, the two describe a settled temper under pressure more than a single act. At-Tabari names the harm concretely in the same breath as the command: the idolaters reached the believers with injury and with what they hated. The forgiveness asked for here is extended to people who had done real damage, not to some imagined slight.",
            "bn": "সা'দী আয়াতটিকে পড়েন চরিত্রের শিক্ষা হিসেবে। তাঁর ভাষায়, আল্লাহ তাঁর মুমিন বান্দাদের আদেশ দিচ্ছেন হুসনুল খুলুক, অর্থাৎ সুন্দর চরিত্রের, আর যারা তাঁর সঙ্গে শরিক করে তাদের দেওয়া কষ্টে সবরের। দুটিকে পাশাপাশি রাখলে একবারের কোনো কাজের চেয়ে চাপের মুখে স্থির এক মেজাজের ছবিই বেশি ফোটে। তাবারী আদেশের সঙ্গে সঙ্গেই কষ্টটার নাম স্পষ্ট করে বলেন: মুশরিকরা মুমিনদের আঘাত করত, তাদের অপছন্দের আচরণ করত। তাই এখানে যে ক্ষমার কথা, তা এমন লোকদের জন্য, যারা সত্যিই ক্ষতি করেছিল। কল্পিত কোনো খোঁচার কথা এখানে হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Hoping for Allah's Days",
          "bn": "আল্লাহর দিনের আশা না রাখা"
        },
        "p": [
          {
            "en": "The people to be forgiven are described, not named: alladhina la yarjuna ayyama llah. The verb raja usually means to hope, and the commentators differ on the sense it carries here. At-Tabari reads it as fear: those who do not fear Allah's might, His strokes against nations and His vengeance. Al-Baghawi says the same in his own words: they do not fear the waqa'i' of Allah, His decisive strokes, and they give no thought to His retribution. Al-Qurtubi records among the views he lists that raja' here means fear, as in 71:13, ma lakum la tarjuna li-llahi waqara.",
            "bn": "যাদের ক্ষমা করতে বলা হয়েছে, আয়াত তাদের নাম বলে না, বর্ণনা দেয়: আল্লাযীনা লা ইয়ারজূনা আইয়্যামাল্লাহ। রাজা ক্রিয়ার সাধারণ অর্থ আশা করা। এখানে এর অর্থ কী, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী একে পড়েন ভয় অর্থে: যারা আল্লাহর পাকড়াও, বিভিন্ন জাতির উপর তাঁর আঘাত আর তাঁর প্রতিশোধকে ভয় করে না। বাগাভী নিজের ভাষায় একই কথা বলেন। তারা আল্লাহর ওয়াকায়ে', অর্থাৎ তাঁর চূড়ান্ত আঘাতগুলোকে ভয় করে না, তাঁর শাস্তির পরোয়াও করে না। কুরতুবী যে মতগুলো তুলে ধরেন, তার একটি হলো এখানে রাজা মানে ভয়, যেমন ৭১:১৩ আয়াতে: মা লাকুম লা তারজূনা লিল্লাহি ওয়াকারা।"
          },
          {
            "en": "Others keep both senses. Al-Muyassar explains the phrase as those who neither hope for Allah's reward nor fear His might, and as-Sa'di as those who neither hope for His reward nor fear His strokes against the disobedient. Al-Qurtubi gives hope of reward first, then adds views introduced as something said: that they do not fear a punishment like that of the nations before them, since days is used to express such events; that they do not hope for Allah's help to His friends and His blows against His enemies; or that they do not fear the resurrection.",
            "bn": "কেউ কেউ দুই অর্থই একসঙ্গে রাখেন। মুয়াসসারের ব্যাখ্যায় তারা এমন লোক, যারা আল্লাহর সওয়াবের আশাও করে না, তাঁর পাকড়াওয়ের ভয়ও করে না। সা'দী বলেন, তারা তাঁর সওয়াবের আশা রাখে না, আর নাফরমানদের উপর তাঁর আঘাতকেও ভয় করে না। কুরতুবীর প্রথম অর্থ সওয়াবের আশা। এরপর তিনি 'বলা হয়' বলে আরও কয়েকটি মত যোগ করেন। এক, তারা আগের জাতিগুলোর মতো শাস্তিকে ভয় করে না, কেননা দিন শব্দ দিয়ে এমন ঘটনাই বোঝানো হয়। দুই, তারা আশা রাখে না যে আল্লাহ তাঁর বন্ধুদের সাহায্য করবেন আর শত্রুদের উপর আঘাত হানবেন। তিন, তারা পুনরুত্থানকে ভয় করে না।"
          },
          {
            "en": "Mujahid takes ayyam in another direction. At-Tabari carries his gloss by two chains: in one, la yubaluna ni'am Allah aw niqam Allah, they care nothing for Allah's favours or His punishments; in the other, the favours alone. Ibn Kathir quotes him with the favours. Ma'arif al-Qur'an says most commentators take Allah's days as the reward and punishment He will deliver on the Day of Requital, and notes that ayyam is widely used in Arabic for turns of events. It also offers a probable reason the verse names them this way rather than as idolaters: their punishment will reach them unexpected.",
            "bn": "মুজাহিদ আইয়্যাম শব্দটিকে নিয়ে যান অন্য দিকে। তাবারী দুটি সনদে তাঁর ব্যাখ্যা আনেন। একটিতে আছে লা ইউবালূনা নি'আমাল্লাহি আও নিকামাল্লাহ, তারা আল্লাহর নিয়ামত বা তাঁর শাস্তি কোনোটারই পরোয়া করে না। অন্যটিতে শুধু নিয়ামতের কথা। ইবন কাসীর তাঁর কথা উদ্ধৃত করেন নিয়ামতের অর্থে। মাআরিফুল কুরআন বলে, বেশির ভাগ তাফসীরকার আল্লাহর দিন বলতে বোঝেন সেই সওয়াব আর শাস্তি, যা তিনি প্রতিদান দিবসে দেবেন। সেখানে আরও বলা হয়েছে, আরবিতে আইয়্যাম শব্দ ঘটনার পালাবদল বোঝাতে ব্যাপকভাবে ব্যবহৃত হয়। মুশরিক না বলে আয়াত কেন তাদের এভাবে চিহ্নিত করল, তার একটি সম্ভাব্য কারণও সেখানে আছে: শাস্তি তাদের কাছে আসবে অপ্রত্যাশিতভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense Kept in His Hand",
          "bn": "প্রতিদান তাঁরই হাতে"
        },
        "p": [
          {
            "en": "The closing clause gives the forgiveness its reason. At-Tabari reads it as: so that Allah may recompense, in the Hereafter, these idolaters who harm the believers, and His punishment strikes them for the sin they earned in this world and then for their harming the people of faith. Ibn Kathir frames it as a reassurance: if the believers overlook them in this world, Allah will still repay them for their evil deeds in the Hereafter. Al-Muyassar likewise names the idolaters as the ones recompensed, for the sins they earned in this world and for the harm they did to the believers.",
            "bn": "শেষ অংশে ক্ষমার কারণ বলা হয়েছে। তাবারীর পাঠে এর অর্থ: যাতে আল্লাহ আখিরাতে মুমিনদের কষ্টদাতা এই মুশরিকদের প্রতিদান দেন। দুনিয়ায় যে গুনাহ তারা কামাই করেছে, আর তার উপর ঈমানদারদের যে কষ্ট দিয়েছে, তার জন্য তাঁর শাস্তি তাদের ধরবে। ইবন কাসীর কথাটা বলেন আশ্বাসের সুরে। মুমিনরা দুনিয়ায় তাদের উপেক্ষা করলেও আখিরাতে আল্লাহ তাদের মন্দ আমলের প্রতিদান ঠিকই দেবেন। মুয়াসসারও প্রতিদানের পাত্র হিসেবে মুশরিকদের নাম নেয়। দুনিয়ায় কামানো গুনাহ আর মুমিনদের দেওয়া কষ্ট, দুটোর জন্যই।"
          },
          {
            "en": "As-Sa'di reads qawman more widely. Allah, he says, will repay every people for what they earned, and then he turns to the believers: you, company of believers, He will repay for your faith, your pardon and your patience with an abundant reward. On this reading the clause carries a promise as well as a warning. Those who forgive lose nothing by it, since their forbearance is itself among what they earn. 45:15 then states the rule generally: whoever does good does it for himself, whoever does evil does it against himself, and then all are returned to their Lord.",
            "bn": "সা'দী কাওমান শব্দটিকে পড়েন আরও বিস্তৃত অর্থে। তাঁর কথায়, আল্লাহ প্রত্যেক সম্প্রদায়কে তাদের কামাইয়ের প্রতিদান দেবেন। তারপর তিনি মুমিনদের দিকে ফেরেন: হে মুমিনগণ, তোমাদের ঈমান, ক্ষমা আর সবরের জন্য তিনি তোমাদের দেবেন বিপুল সওয়াব। এই পাঠে বাক্যটি সতর্কবাণীর পাশাপাশি এক প্রতিশ্রুতিও। যে ক্ষমা করে, সে এতে কিছু হারায় না। তার সহনশীলতাও তো তার কামাইয়েরই অংশ। পরের আয়াত, ৪৫:১৫, নিয়মটা সাধারণভাবে বলে দেয়: যে ভালো কাজ করে, নিজের জন্যই করে। যে মন্দ করে, তার দায় তার নিজের উপর। তারপর সবাইকে ফিরিয়ে নেওয়া হবে তাদের রবের কাছে।"
          },
          {
            "en": "The verb itself is read three ways. Most read li-yajziya, so that He may recompense, with Allah as the subject. Ibn 'Amir, Hamza and al-Kisa'i read li-najziya, so that We may recompense, as al-Baghawi and al-Qurtubi report, and al-Qurtubi explains the We as the plural of majesty. At-Tabari accepts both as readings of the great cities. Al-Baghawi and al-Qurtubi also record a passive reading, li-yujza qawman, from Abu Ja'far, al-Qurtubi adding al-A'raj and Shayba. Al-Kisa'i explained it as meaning that the recompense be given to a people; at-Tabari and Abu 'Amr objected to it on grammatical grounds.",
            "bn": "ক্রিয়াটির কিরাআত তিনটি। বেশির ভাগ কারী পড়েন লিয়াজযিয়া, যাতে তিনি প্রতিদান দেন, কর্তা আল্লাহ। ইবন আমির, হামযা ও কিসাঈ পড়েন লিনাজযিয়া, যাতে আমি প্রতিদান দিই। বাগাভী ও কুরতুবী এ কথা জানান, আর কুরতুবী বলেন এই 'আমি' মর্যাদা প্রকাশের বহুবচন। তাবারী দুটিকেই বড় বড় শহরের প্রচলিত কিরাআত হিসেবে গ্রহণ করেন। বাগাভী ও কুরতুবী আবূ জা'ফর থেকে একটি কর্মবাচ্য কিরাআতও উল্লেখ করেন, লিয়ুজযা কাওমান। কুরতুবী তাঁর সঙ্গে আ'রাজ ও শাইবার নামও যোগ করেন। কিসাঈ এর অর্থ করেছেন: যাতে এক সম্প্রদায়কে প্রতিদান দেওয়া হয়। তাবারী ও আবূ আমর ব্যাকরণের দিক থেকে এতে আপত্তি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Occasions, None Graded",
          "bn": "চার উপলক্ষ, মান অনির্ণীত"
        },
        "p": [
          {
            "en": "The commentators relay several occasions for the verse, and none of them grades a chain. Al-Baghawi gives two set in Makka. From Ibn 'Abbas and Muqatil: a man of Banu Ghifar reviled 'Umar ibn al-Khattab (RA), 'Umar was about to seize him, and the verse came telling him to pardon. From al-Qurazi and as-Suddi: Companions in Makka under severe harm from the idolaters, before fighting was commanded, complained of it to the Prophet ﷺ. Al-Qurtubi has the Makkan account with a man of Quraysh, and quotes Ibn al-'Arabi on it: this is not sound.",
            "bn": "তাফসীরকারেরা আয়াতের কয়েকটি শানে নুযূল বর্ণনা করেন, কিন্তু কেউই কোনো সনদের মান নির্ণয় করেননি। বাগাভী মক্কার দুটি ঘটনা আনেন। ইবন আব্বাস ও মুকাতিল থেকে: বানূ গিফারের এক লোক মক্কায় উমর ইবনুল খাত্তাব (রাঃ)-কে গালি দেয়। উমর (রাঃ) তাকে পাকড়াও করতে উদ্যত হন, আর তখন আয়াত নেমে তাঁকে মাফ করে দিতে বলে। কুরাযী ও সুদ্দী থেকে: যুদ্ধের আদেশ আসার আগে মক্কার কিছু সাহাবী মুশরিকদের হাতে কঠিন কষ্ট পাচ্ছিলেন, তাঁরা নবী ﷺ-এর কাছে সে কথা জানান। কুরতুবী মক্কার ঘটনাটি আনেন কুরাইশের এক লোকের নামে। সঙ্গে ইবনুল আরাবীর মন্তব্যও দেন: এটি সহীহ নয়।"
          },
          {
            "en": "Al-Qurtubi adds two accounts set in Madina. Al-Wahidi, al-Qushayri and others report from Ibn 'Abbas, through 'Ata', that it concerned 'Umar (RA) and 'Abd Allah ibn Ubayy during the campaign against Banu l-Mustaliq, at a well called al-Muraysi': a quarrel over water, a scornful remark by Ibn Ubayy, and 'Umar taking up his sword. Through Maymun ibn Mihran, also from Ibn 'Abbas, he relays that after 2:245 a Jew of Madina named Finhas mocked it and 'Umar went after him. That account attributes words to the Prophet ﷺ and to Jibril (AS), with no grading.",
            "bn": "কুরতুবী মদীনার আরও দুটি ঘটনা যোগ করেন। ওয়াহিদী, কুশাইরী ও অন্যরা আতার সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন যে আয়াতটি উমর (রাঃ) ও আবদুল্লাহ ইবন উবাইকে নিয়ে। ঘটনাটি বানূল মুস্তালিকের অভিযানে, মুরাইসী' নামের এক কূপের ধারে। পানি তোলা নিয়ে বিবাদ হয়, ইবন উবাই এক অবজ্ঞাভরা মন্তব্য করে, আর উমর (রাঃ) তরবারি তুলে নেন। মাইমূন ইবন মিহরানের সূত্রে, এটিও ইবন আব্বাস থেকে, তিনি জানান: ২:২৪৫ নাযিল হলে মদীনার ফিনহাস নামের এক ইহুদি তা নিয়ে উপহাস করে, আর উমর (রাঃ) তার খোঁজে বের হন। এ বর্ণনায় নবী ﷺ ও জিবরীল (আঃ)-এর কিছু কথা আছে, তবে তার মান নির্ণীত নয়।"
          },
          {
            "en": "These are the tafsirs' narrations; 'Umar's anger and Ibn Ubayy's insult appear because the accounts carry them, and no judgement on either man is offered here. Ma'arif al-Qur'an, citing al-Qurtubi and Ruh al-Ma'ani, sets the Makkan and the Bani l-Mustaliq accounts side by side. If both chains can be authenticated, it says, the verse may have come down first in Makka and then been applied by the Prophet ﷺ to the later incident, or Jibril (AS) may have brought it again, which it calls repeated revelation. Which occasion is right is not settled here.",
            "bn": "এগুলো তাফসীরের বর্ণনা। উমর (রাঃ)-এর রাগ আর ইবন উবাইয়ের অপমানজনক কথা এখানে এসেছে কেবল বর্ণনাগুলোতে আছে বলে। এ লেখা তাঁদের কারও ব্যাপারে কোনো রায় দিচ্ছে না। মাআরিফুল কুরআন কুরতুবী ও রূহুল মাআনীর বরাতে মক্কার ঘটনা আর বানূল মুস্তালিকের ঘটনা পাশাপাশি রাখে। সেখানে বলা হয়েছে, দুটি সনদই যদি প্রমাণিত হয়, তবে হতে পারে আয়াতটি প্রথমে মক্কায় নেমেছিল, পরে নবী ﷺ সেটিকে পরের ঘটনায় প্রয়োগ করেছেন। অথবা জিবরীল (আঃ) তা আবার নিয়ে এসেছিলেন, যাকে বলা হয় পুনরাবৃত্ত অবতরণ। কোন উপলক্ষটি সঠিক, এখানে তার মীমাংসা করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated or Still Standing",
          "bn": "ক্ষমার আদেশ কি আজও বহাল"
        },
        "p": [
          {
            "en": "Whether the command still binds is the verse's sharpest disagreement. At-Tabari holds it abrogated by Allah's command to fight the idolaters, and gives his ground: the interpreters agree on it. He relays from Ibn 'Abbas that the Prophet ﷺ used to turn away from the idolaters when they harmed and mocked him, until he was commanded to fight them all together. Qatada named 8:57 and 9:36 as the abrogating verses, and in another chain 9:5; ad-Dahhak named Surat Bara'a; Abu Salih named 22:39; Ibn Zayd said fighting them was made obligatory.",
            "bn": "আদেশটি এখনো বহাল কি না, এ নিয়েই আয়াতের সবচেয়ে তীক্ষ্ণ মতভেদ। তাবারীর মতে মুশরিকদের বিরুদ্ধে যুদ্ধের আদেশ দিয়ে আল্লাহ এটি রহিত করেছেন। তাঁর যুক্তি: তাফসীরকারেরা এ বিষয়ে একমত। তিনি ইবন আব্বাস থেকে বর্ণনা করেন, মুশরিকরা কষ্ট দিলে আর উপহাস করলে নবী ﷺ তাদের এড়িয়ে যেতেন। পরে তাঁকে সবার বিরুদ্ধে একযোগে লড়াইয়ের আদেশ দেওয়া হয়। কাতাদা রহিতকারী হিসেবে ৮:৫৭ ও ৯:৩৬ আয়াতের নাম নেন, আরেক সনদে ৯:৫। দাহহাক বলেন সূরা বারাআর কথা, আবূ সালিহ ২২:৩৯ আয়াতের কথা। ইবন যায়দ বলেন, তাদের বিরুদ্ধে জিহাদ ফরয করা হয়েছে।"
          },
          {
            "en": "Ibn Kathir tells the same history without the word consensus. This was at the start of Islam, he says: the believers were told to bear the harm of the idolaters and the People of the Book so that their hearts might be won, and when they persisted in hostility, fighting was legislated. He relays this from Ibn 'Abbas and Qatada. Al-Baghawi ends the al-Qurazi and as-Suddi account by saying the verse of fighting abrogated it. Al-Qurtubi ties the question to the occasion: on the Makkan account abrogation applies, but if the verse came down in Madina or at Bani l-Mustaliq, it is not abrogated.",
            "bn": "ইবন কাসীর একই ইতিহাস বলেন, তবে ঐকমত্যের কথা না তুলে। তাঁর কথায়, এটি ইসলামের শুরুর দিকের বিধান। মুশরিক ও আহলে কিতাবের দেওয়া কষ্ট সহ্য করতে মুমিনদের বলা হয়েছিল, যাতে তাদের মন নরম হয়। তারা শত্রুতায় অটল থাকলে যুদ্ধের বিধান এল। তিনি এ কথা ইবন আব্বাস ও কাতাদা থেকে বর্ণনা করেন। বাগাভী কুরাযী ও সুদ্দীর বর্ণনা শেষ করেন এই বলে যে যুদ্ধের আয়াত একে রহিত করেছে। কুরতুবী প্রশ্নটিকে জুড়ে দেন উপলক্ষের সঙ্গে। মক্কার ঘটনা ধরলে রহিত হওয়ার কথা খাটে। আর আয়াত যদি মদীনায় বা বানূল মুস্তালিকের সময় নেমে থাকে, তবে তা রহিত নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an records that some scholars confined the rule of forgiving to the time before the verse of jihad. It then says most research scholars hold the verse unconnected to the verse of jihad: it sets down a general social law, that Muslims should not take revenge for every small thing, needed in every age. If Bani l-Mustaliq was the occasion, it adds, the jihad verses came earlier and cannot abrogate it. At-Tabari reports a consensus for abrogation, Ma'arif most researchers against it; both positions stand here side by side.",
            "bn": "মাআরিফুল কুরআন জানায়, কিছু আলিম ক্ষমার এই বিধানকে জিহাদের আয়াত নাযিলের আগের সময়ে সীমিত রেখেছেন। এরপর বলে, বেশির ভাগ গবেষক আলিমের মতে জিহাদের আয়াতের সঙ্গে এ আয়াতের কোনো সম্পর্ক নেই। এটি এক সাধারণ সামাজিক নীতি দেয়: প্রতিটি ছোটখাটো ব্যাপারে মুসলিমরা প্রতিশোধ নেবে না। আর এ নীতির প্রয়োজন সব যুগে। সেখানে আরও বলা হয়েছে, বানূল মুস্তালিক যদি উপলক্ষ হয়, তবে জিহাদের আয়াতগুলো আগেই নেমেছে, তাই সেগুলো একে রহিত করতে পারে না। তাবারী রহিত হওয়ার পক্ষে ঐকমত্যের কথা বলেন, মাআরিফ বলে বেশির ভাগ গবেষক এর বিপক্ষে। দুটি মতই এখানে পাশাপাশি থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant in Either Reading",
          "bn": "কোনো মতেই ছাড়পত্র নেই"
        },
        "p": [
          {
            "en": "Two things need saying plainly. The people this verse describes are, in at-Tabari's and al-Muyassar's reading, the idolaters who harmed the believers in the Prophet's ﷺ time; the verse describes them and the command given about them, and it licenses nothing against any living person or community. Nor does either side of the abrogation question supply a present-day political or military rule; both are reported here as the commentators gave them. No hadith is attached to this verse in the commentaries fetched for it, and nothing in this article is built on the details of the ungraded occasion reports.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। তাবারী ও মুয়াসসারের পাঠে এ আয়াত যাদের কথা বলে, তারা নবী ﷺ-এর যুগের সেই মুশরিক, যারা মুমিনদের কষ্ট দিত। আয়াত তাদের বর্ণনা দেয়, আর তাদের ব্যাপারে দেওয়া আদেশটি জানায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। রহিত হওয়ার প্রশ্নে কোনো পক্ষের মত থেকেও বর্তমান সময়ের রাজনৈতিক বা সামরিক কোনো বিধান বের হয় না। দুটি মতই এখানে তাফসীরকারেরা যেভাবে বলেছেন সেভাবে তুলে ধরা হয়েছে। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে কোনো হাদীস যুক্ত নেই। আর মান অনির্ণীত শানে নুযূলের খুঁটিনাটির উপর এ লেখার কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Handing Over the Account",
          "bn": "হিসাবটা তাঁর হাতে তুলে দেওয়া"
        },
        "p": [
          {
            "en": "The verse asks for something hard and does not pretend otherwise. Ibn Kathir's yahmilu is the language of carrying a weight, and as-Sa'di joins the forgiveness to sabr. Most harm a reader meets is smaller than a sword drawn at a well: a cutting word, an unfair remark, a slight repeated.The verse offers another way of measuring it: the one who wronged me will be recompensed for what he earned, and on as-Sa'di's reading so will my patience. The question left is how much of my anger is about the wrong, and how much about wanting to be its judge.",
            "bn": "আয়াত কঠিন কিছু চাইছে, আর তা লুকায়ও না। ইবন কাসীরের ইয়াহমিলু শব্দে আছে বোঝা বয়ে নেওয়ার ভাব, আর সা'দী ক্ষমার সঙ্গে জুড়ে দেন সবরকে। আমাদের জীবনে যে কষ্ট আসে, তার বেশির ভাগই কূপের ধারে তোলা তরবারির চেয়ে অনেক ছোট। একটা খোঁচা দেওয়া কথা, একটা অন্যায় মন্তব্য, বারবার করা একই অবজ্ঞা। আয়াত মাপার আরেকটা উপায় দেখায়। যে আমার উপর অন্যায় করেছে, সে তার কামাইয়ের প্রতিদান পাবে। আর সা'দীর পাঠ অনুযায়ী আমার সবরও তার প্রতিদান পাবে। তাহলে নিজেকে জিজ্ঞেস করার থাকে: আমার রাগের কতটা অন্যায়টা নিয়ে, আর কতটা নিজেই তার বিচারক হতে চাওয়া নিয়ে?"
          }
        ]
      }
    ]
  },
  "45:17": {
    "sections": [
      {
        "h": {
          "en": "One More Gift, Then a Split",
          "bn": "আরও এক দান, তারপর বিভেদ"
        },
        "p": [
          {
            "en": "Wa ataynahum bayyinatin min al-amr: and We gave them clear proofs of the matter. The sentence carries on from 45:16, where Allah lists what He gave the Children of Israel: the Book, al-hukm and prophethood, good things for provision, and preference over the worlds. Ibn Kathir, in the English abridgement, reads 45:16 to 45:20 as one passage. This verse adds one more gift to the list, and then the list turns.",
            "bn": "ওয়া আতাইনাহুম বাইয়িনাতিম মিনাল আমর: আর আমি তাদের দিয়েছিলাম দ্বীনের বিষয়ে সুস্পষ্ট প্রমাণ। বাক্যটি চলে এসেছে ৪৫:১৬ থেকে। সেখানে আল্লাহ গুনে গুনে বলেছেন বনী ইসরাঈলকে কী কী দিয়েছিলেন: কিতাব, হুকুম ও নবুওয়াত, উত্তম রিযক, আর বিশ্ববাসীর ওপর শ্রেষ্ঠত্ব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪৫:১৬ থেকে ৪৫:২০ পর্যন্ত এক টানা অংশ হিসেবে পড়ে। এ আয়াত তালিকায় আরও একটি দান যোগ করে, তারপরই তালিকার মোড় ঘুরে যায়।"
          },
          {
            "en": "After it comes 45:18: thumma ja'alnaka 'ala shari'atin min al-amr, then We put you on a way of the matter, so follow it. The same two words, min al-amr, close the gift in both verses: clear proofs of the matter for them, a set way of the matter for the Prophet ﷺ. Ma'arif al-Qur'an says these verses confirm the messengership of the Final Messenger ﷺ and console him over what his enemies did to him. So the verse has two listeners: a past people whose story is told, and the Prophet ﷺ, addressed as inna rabbaka, your Lord.",
            "bn": "এর পরেই ৪৫:১৮: সুম্মা জাআলনাকা আলা শারীআতিম মিনাল আমর, তারপর আমি তোমাকে দ্বীনের এক নির্ধারিত পথের ওপর রেখেছি, কাজেই তুমি তারই অনুসরণ কর। দুই আয়াতেই দানের শেষে একই শব্দজোড়া, মিনাল আমর। তাদের জন্য দ্বীনের বিষয়ে সুস্পষ্ট প্রমাণ, আর নবী ﷺ-এর জন্য দ্বীনের এক বাঁধা পথ। মাআরিফুল কুরআন বলে, এ আয়াতগুলো শেষ রাসূল ﷺ-এর রিসালাতকে প্রতিষ্ঠিত করে, আর শত্রুদের হাতে তিনি যা সয়েছেন তাতে তাঁকে সান্ত্বনা দেয়। কাজেই আয়াতের শ্রোতা দুজন। এক অতীত জাতি, যাদের কাহিনি বলা হচ্ছে। আর নবী ﷺ, যাঁকে সম্বোধন করা হচ্ছে ইন্না রাব্বাকা, তোমার রব, বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Clear Proofs Were",
          "bn": "সুস্পষ্ট প্রমাণগুলো কী ছিল"
        },
        "p": [
          {
            "en": "The commentators agree that bayyinat are things that make the truth plain, and differ over what they were. Ibn Kathir calls them arguments, proofs and decisive evidences, so that the proof stood against them. The Muyassar names clear laws on the lawful and the unlawful, and indications that show the truth apart from falsehood. At-Tabari ties them to revelation: clear things from Our command, through Our sending down to them the Torah, in which is a detailed explanation of everything.",
            "bn": "বাইয়িনাত মানে এমন জিনিস, যা সত্যকে স্পষ্ট করে দেয়। এখানে তাফসীরকারেরা একমত। মতভেদ হলো সেগুলো আসলে কী ছিল, তা নিয়ে। ইবন কাসীর বলেন, যুক্তি, প্রমাণ আর অকাট্য দলিল, ফলে তাদের বিরুদ্ধে হুজ্জত প্রতিষ্ঠিত হয়ে গেল। মুয়াসসার বলে, হালাল ও হারামের স্পষ্ট বিধান, আর এমন আলামত যা হক ও বাতিলকে আলাদা করে দেখায়। তাবারী এগুলোকে ওহীর সঙ্গে জোড়েন: আমার আদেশ থেকে স্পষ্ট বিষয়, তাদের কাছে তাওরাত নাযিল করার মাধ্যমে, যাতে আছে সব কিছুর বিস্তারিত বিবরণ।"
          },
          {
            "en": "As-Sa'di reads al-amr another way: the command of decree, which Allah brought to them, and he says these signs were the miracles they saw at the hands of Musa (AS). Al-Qurtubi opens with a report from Ibn 'Abbas (RA) that points forward instead: it means the matter of the Prophet ﷺ and the evidences of his prophethood, that he would emigrate from Tihama to Yathrib and the people of Yathrib would support him. Al-Baghawi takes the same line: the knowledge of Muhammad's ﷺ being sent, and what was made clear to them of his matter.",
            "bn": "সা'দী আমর শব্দটা পড়েন অন্যভাবে: তাকদীরের আদেশ, যা আল্লাহ তাদের কাছে পৌঁছে দিয়েছিলেন। তাঁর মতে এ নিদর্শনগুলো ছিল সেই মুজিযা, যা তারা মূসা (আঃ)-এর হাতে দেখেছিল। কুরতুবী শুরু করেন ইবন আব্বাস (রাঃ)-এর এক বর্ণনা দিয়ে, যা উল্টো সামনের দিকে ইশারা করে। তাঁর মতে এর অর্থ নবী ﷺ-এর বিষয় আর তাঁর নবুওয়াতের সাক্ষ্যগুলো: তিনি তিহামা থেকে ইয়াসরিবে হিজরত করবেন, আর ইয়াসরিবের লোকেরা তাঁকে সাহায্য করবে। বাগাভীও একই পথে: মুহাম্মাদ ﷺ-এর আগমনের জ্ঞান, আর তাঁর বিষয়ে তাদের কাছে যা স্পষ্ট করে দেওয়া হয়েছিল।"
          },
          {
            "en": "So the readings run in two directions. One looks back to what Israel already held: the Torah, its law, the miracles of Musa (AS). The other looks ahead to a Prophet foretold. Al-Qurtubi carries both, giving the backward-looking one, clear laws on the lawful and unlawful together with miracles, under the words it was said. The texts read here do not choose, and neither does this article. Every reading agrees on the point the verse needs: nothing they later quarrelled over had been left unclear.",
            "bn": "তাই ব্যাখ্যাগুলো দুই দিকে যায়। একটি পেছনে তাকায়, বনী ইসরাঈলের হাতে যা আগে থেকেই ছিল তার দিকে: তাওরাত, তার শরীআত, মূসা (আঃ)-এর মুজিযা। অন্যটি সামনে তাকায়, এক প্রতিশ্রুত নবীর দিকে। কুরতুবী দুটোই রাখেন। পেছনে তাকানো ব্যাখ্যাটি, অর্থাৎ হালাল-হারামের স্পষ্ট বিধান ও মুজিযা, তিনি আনেন 'বলা হয়েছে' কথাটি দিয়ে। এখানে পড়া তাফসীরগুলো এ দুইয়ের কোনোটিকে বেছে নেয় না, এ লেখাও নেয় না। তবে আয়াতের যে কথাটি দরকার, তাতে সব ব্যাখ্যা একমত: পরে যা নিয়ে তারা ঝগড়া করেছে, তার কিছুই অস্পষ্ট রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Once the Knowledge Came",
          "bn": "জ্ঞান আসার পরেই কেবল"
        },
        "p": [
          {
            "en": "Fa-ma khtalafu illa min ba'di ma ja'ahumu al-'ilm: and they did not differ except after the knowledge had come to them. A negation followed by illa closes every other door: no other time for difference existed. Al-Qurtubi reports two views of which knowledge is meant. An-Naqqash related that it means Yusha' ibn Nun, in whom some of them believed and some disbelieved. Others, under it was said, take it as the prophethood of the Prophet ﷺ, over which they then differed.",
            "bn": "ফামাখতালাফূ ইল্লা মিম বা'দি মা জাআহুমুল ইলম: জ্ঞান তাদের কাছে আসার পরেই কেবল তারা মতভেদ করেছিল। আগে না-বাচক কথা, তারপর ইল্লা, ফলে অন্য সব সম্ভাবনা বন্ধ হয়ে যায়। মতভেদের আর কোনো সময় ছিল না, এ সময়টা ছাড়া। কোন জ্ঞানের কথা বলা হচ্ছে, সে বিষয়ে কুরতুবী দুটি মত আনেন। নাক্কাশের বর্ণনায় এর অর্থ ইউশা ইবন নূন, যাঁর প্রতি তাদের কেউ ঈমান এনেছিল, কেউ কুফরি করেছিল। আরেক মত, যা তিনি 'বলা হয়েছে' দিয়ে আনেন: এ জ্ঞান হলো নবী ﷺ-এর নবুওয়াত, যা নিয়ে তারা পরে মতভেদ করে।"
          },
          {
            "en": "As-Sa'di describes the knowledge by what it should have done: it was the knowledge that called for there being no difference. The favours Allah gave the Children of Israel, he says, required them to carry them out in the most complete way and to gather on the truth He had made clear to them. Instead the matter was turned round. They treated the favours the opposite of what was due, and divided over the very thing they had been commanded to unite upon.",
            "bn": "সা'দী জ্ঞানটার পরিচয় দেন, সেটার যা করার কথা ছিল তা দিয়ে: এমন জ্ঞান, যা মতভেদ না থাকাকেই অনিবার্য করে। তাঁর কথায়, আল্লাহ বনী ইসরাঈলকে যেসব নিয়ামত দিয়েছিলেন, অবস্থার দাবি ছিল তারা সেগুলোর হক পূর্ণভাবে আদায় করবে, আর আল্লাহ যে হক স্পষ্ট করে দিয়েছেন তার ওপর এক হবে। কিন্তু ব্যাপারটা উল্টে গেল। যা করা উচিত ছিল, নিয়ামতের সঙ্গে তারা করল তার উল্টো। যে বিষয়ে এক থাকার আদেশ পেয়েছিল, ঠিক সে বিষয়েই তারা বিভক্ত হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Baghyan and the Wish to Lead",
          "bn": "বাগইয়ান: নেতৃত্বের লোভ"
        },
        "p": [
          {
            "en": "Then the verse names the cause: baghyan baynahum, out of baghy among themselves. The commentators read the word as the motive that drove the split. As-Sa'di: what carried them into difference was the baghy of some of them against others, and wrongdoing. The Muyassar says the same and names what the baghy sought: elevation and leadership. At-Tabari is the plainest of all. They differed, he says, in pursuit of positions of leadership, and in abandoning the clear explanation Allah had given in what He sent down to them.",
            "bn": "এরপর আয়াত কারণটা জানিয়ে দেয়: বাগইয়াম বাইনাহুম, নিজেদের মধ্যে সীমালঙ্ঘনের কারণে। তাফসীরকারেরা শব্দটাকে পড়েন সেই তাড়না হিসেবে, যা বিভক্তির দিকে ঠেলে দিয়েছিল। সা'দী বলেন, তাদের মতভেদে টেনে নিয়েছিল একে অপরের ওপর সীমালঙ্ঘন আর জুলুম। মুয়াসসারও একই কথা বলে, আর জানিয়ে দেয় সে সীমালঙ্ঘন কী চাইছিল: উঁচু আসন আর নেতৃত্ব। তাবারী সবচেয়ে সোজা ভাষায় বলেন। তাঁর মতে তারা মতভেদ করেছিল নেতৃত্বের পদ পাওয়ার আশায়, আর আল্লাহ তাঁর নাযিল করা কিতাবে যে স্পষ্ট বর্ণনা দিয়েছিলেন, তা ছেড়ে দিয়ে।"
          },
          {
            "en": "Al-Qurtubi gives the meaning ad-Dahhak gave: envy towards the Prophet ﷺ. He then adds a wider reading: some transgressing against others, seeking precedence and leadership. And he turns it at once to the Prophet's ﷺ own listeners: so too the idolaters of your age, O Muhammad; the clear proofs came to them, but they turned away from them out of rivalry for leadership. Ma'arif al-Qur'an, citing Bayan al-Qur'an, says the rejection came not from any lack of arguments and signs, but from jealousy, love of the world and personal desire.",
            "bn": "কুরতুবী দাহহাকের দেওয়া অর্থ আনেন: নবী ﷺ-এর প্রতি হিংসা। তারপর আরেকটি বিস্তৃত অর্থ যোগ করেন: শ্রেষ্ঠত্ব আর নেতৃত্বের খোঁজে একে অপরের ওপর সীমালঙ্ঘন। আর সঙ্গে সঙ্গে কথাটা ঘুরিয়ে দেন নবী ﷺ-এর নিজের যুগের শ্রোতাদের দিকে। হে মুহাম্মাদ, তোমার যুগের মুশরিকরাও এমনই। সুস্পষ্ট প্রমাণ তাদের কাছে এসেছে, কিন্তু নেতৃত্ব নিয়ে প্রতিযোগিতার কারণে তারা মুখ ফিরিয়ে নিয়েছে। মাআরিফুল কুরআন বায়ানুল কুরআনের বরাতে বলে, প্রত্যাখ্যানের কারণ যুক্তি বা নিদর্শনের অভাব ছিল না। কারণ ছিল হিংসা, দুনিয়ার মোহ আর ব্যক্তিগত খেয়ালখুশি।"
          },
          {
            "en": "Notice where al-Qurtubi's turn leaves the word. Baghy is not the trait of one lineage; he finds the same thing among the idolaters of the Prophet's ﷺ own age. And baynahum, among themselves, puts the cause inside the community: Ibn Kathir reads it as baghy from some of them against others. Read together, the commentators place the failure in the will rather than the mind. The knowledge was there. What was missing was a heart that wanted the truth more than the place at the front, and a scholar can lack it as easily as anyone.",
            "bn": "কুরতুবীর এ মোড় শব্দটাকে কোথায় দাঁড় করায়, খেয়াল করুন। বাগই কোনো এক বংশের স্বভাব নয়। নবী ﷺ-এর নিজের যুগের মুশরিকদের মধ্যেও তিনি একই জিনিস দেখেন। আর বাইনাহুম, নিজেদের মধ্যে, শব্দটা কারণটাকে সম্প্রদায়ের ভেতরেই রাখে। ইবন কাসীর একে পড়েন তাদের কারও কারও অন্যদের ওপর সীমালঙ্ঘন হিসেবে। সব মিলিয়ে তাফসীরকারেরা ব্যর্থতাটা খুঁজে পান ইচ্ছার মধ্যে, বুদ্ধির মধ্যে নয়। জ্ঞান ছিল। যা ছিল না, তা হলো এমন অন্তর, যে সামনের সারির জায়গার চেয়ে সত্যকে বেশি চায়। আর একজন আলিমেরও তা না থাকতে পারে, অন্য যে কারও মতোই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Right Made Plain",
          "bn": "হকপন্থী যেদিন স্পষ্ট হবে"
        },
        "p": [
          {
            "en": "Inna rabbaka yaqdi baynahum yawma al-qiyamati fima kanu fihi yakhtalifun: your Lord will judge between them on the Day of Resurrection concerning what they used to differ over. At-Tabari reads it as spoken to the Prophet ﷺ about those of the Children of Israel who differed out of baghy, after the knowledge and clear explanation that had come to them. On that Day, he says, Allah will give those in the right victory over those in falsehood, by a ruling that settles it. Ibn Kathir: He will decide between them by His just judgement.",
            "bn": "ইন্না রাব্বাকা ইয়াকদী বাইনাহুম ইয়াওমাল কিয়ামাতি ফীমা কানূ ফীহি ইয়াখতালিফূন: তারা যে বিষয়ে মতভেদ করত, কিয়ামতের দিন তোমার রব সে বিষয়ে তাদের মধ্যে ফয়সালা করবেন। তাবারী একে পড়েন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে, বনী ইসরাঈলের সেই লোকদের সম্পর্কে, যারা জ্ঞান আর স্পষ্ট বর্ণনা আসার পরেও সীমালঙ্ঘন করে মতভেদ করেছিল। তাঁর কথায়, সেদিন আল্লাহ চূড়ান্ত রায় দিয়ে হকপন্থীকে বাতিলপন্থীর ওপর জয়ী করবেন। ইবন কাসীর বলেন, তিনি তাঁর ন্যায়বিচার দিয়ে তাদের মধ্যে মীমাংসা করবেন।"
          },
          {
            "en": "As-Sa'di adds what the judgement will uncover. Allah will separate those in the right from those in falsehood, and also those whom desire, or something else, drove to differ. The Day will rule on the motive as well as the position. That is a sobering thought for anyone who was right on a question for the wrong reason. Al-Qurtubi glosses yaqdi simply: He will rule and decide. What the verse does not do is hand that ruling to anyone before the Day.",
            "bn": "বিচার কী উন্মোচন করবে, সা'দী তা যোগ করেন। আল্লাহ হকপন্থীকে বাতিলপন্থী থেকে আলাদা করবেন। আলাদা করবেন তাকেও, যাকে খেয়ালখুশি বা অন্য কিছু মতভেদের দিকে ঠেলে দিয়েছিল। অর্থাৎ সেদিনের রায় শুধু অবস্থানের ওপর নয়, নিয়তের ওপরও। যে মানুষ কোনো প্রশ্নে সঠিক ছিল, কিন্তু ভুল উদ্দেশ্যে, তার জন্য কথাটা ভাবনার। কুরতুবী ইয়াকদী শব্দের অর্থ সংক্ষেপে বলেন: তিনি হুকুম দেবেন ও মীমাংসা করবেন। কিন্তু আয়াতটি সে রায় কিয়ামতের আগে কারও হাতে তুলে দেয় না।"
          },
          {
            "en": "So this must be said plainly. The verse describes the Children of Israel of a past age, and in some readings in al-Qurtubi, al-Baghawi and Ma'arif al-Qur'an those who met the Prophet ﷺ. It names no present-day state, nation or people, and it licenses nothing against any living person or community, Jews today included. It gives no one leave to insult, suspect or harm anyone. The verdict it speaks of belongs to Allah, on a Day He has named, and no reader inherits it now.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীত যুগের বনী ইসরাঈলের বর্ণনা দেয়। কুরতুবী, বাগাভী ও মাআরিফুল কুরআনে আনা কিছু ব্যাখ্যায় এর মধ্যে আছে নবী ﷺ-এর সমকালীন লোকেরাও। আজকের কোনো রাষ্ট্র, জাতি বা গোষ্ঠীর নাম এতে নেই। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আজকের ইহুদিদের বিরুদ্ধেও, আয়াতটি কোনো কিছুর অনুমতি দেয় না। কাউকে গালি দেওয়া, সন্দেহ করা বা ক্ষতি করার অধিকার এ আয়াত কাউকে দেয় না। যে রায়ের কথা এখানে, তা আল্লাহর, তাঁর নির্ধারিত দিনে। কোনো পাঠক আজ সে রায়ের উত্তরাধিকারী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Addressed Homeward",
          "bn": "সতর্কবাণী নিজের ঘরের দিকে"
        },
        "p": [
          {
            "en": "Ibn Kathir's note on the verse comes to the sentence that decides how it should be read: in this is a warning to this umma against walking their path and aiming at their way. The Muyassar ends in nearly the same words. The English abridgement of Ibn Kathir draws the next step. This is why, it says, Allah follows at once with 45:18: then We put you on a way of the matter, so follow it, and do not follow the desires of those who do not know.",
            "bn": "আয়াতের আলোচনায় ইবন কাসীর এমন এক বাক্যে পৌঁছান, যা ঠিক করে দেয় আয়াতটি কীভাবে পড়তে হবে: এতে এ উম্মতের জন্য সতর্কবাণী আছে, তারা যেন ওদের পথে না চলে, ওদের তরিকার দিকে না যায়। মুয়াসসারও শেষ করে প্রায় একই কথায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পরের ধাপটা দেখিয়ে দেয়। সেখানে বলা হয়, এ কারণেই আল্লাহ সঙ্গে সঙ্গে ৪৫:১৮ এনেছেন: তারপর আমি তোমাকে দ্বীনের এক পথের ওপর রেখেছি, কাজেই তারই অনুসরণ কর, আর যারা জানে না তাদের খেয়ালখুশির অনুসরণ করো না।"
          },
          {
            "en": "So the commentators do not leave the verse as a charge sheet against others. Its weight falls on the community that now holds the final Book, because that community has also been given clear proofs, and can also divide after knowledge out of the wish to stand above each other. A Muslim who reads the verse only about someone else has read past the sentence Ibn Kathir wrote for him. No tafsir read for this verse attaches a hadith to it, so none is quoted here.",
            "bn": "তাই তাফসীরকারেরা আয়াতটিকে অন্যের বিরুদ্ধে অভিযোগপত্র বানিয়ে রাখেন না। এর ভার পড়ে সেই উম্মতের ওপর, শেষ কিতাব এখন যাদের হাতে। কারণ তাদেরও সুস্পষ্ট প্রমাণ দেওয়া হয়েছে, আর তারাও জ্ঞান পাওয়ার পর একে অপরের ওপরে থাকার বাসনায় বিভক্ত হতে পারে। যে মুসলিম আয়াতটি শুধু অন্যদের সম্পর্কে পড়ে, ইবন কাসীর তার জন্যই যে বাক্যটি লিখেছেন, সেটি সে পাশ কাটিয়ে গেছে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Baghyan Baynahum Elsewhere",
          "bn": "বাগইয়াম বাইনাহুম আরও যেখানে"
        },
        "p": [
          {
            "en": "The Qur'an says this more than once, in nearly the same words. 10:93 is also about the Children of Israel, settled and given good provision, and it closes with the very clause that closes this verse: your Lord will judge between them on the Day of Resurrection concerning what they used to differ over. 3:19 uses the same phrase, min ba'di ma ja'ahumu al-'ilmu baghyan baynahum, of those given the Scripture, right after the words that the religion with Allah is Islam. 42:14 says it with tafarraqu, they split, and adds that but for a word already gone out from your Lord, the matter would have been settled between them.",
            "bn": "কুরআন কথাটা একাধিকবার বলেছে, প্রায় একই শব্দে। ১০:৯৩ আয়াতও বনী ইসরাঈলকে নিয়ে, যাদের উত্তম আবাস আর পবিত্র রিযক দেওয়া হয়েছিল। সে আয়াত শেষ হয় হুবহু এ আয়াতের শেষ বাক্যে: তারা যে বিষয়ে মতভেদ করত, কিয়ামতের দিন তোমার রব সে বিষয়ে তাদের মধ্যে ফয়সালা করবেন। ৩:১৯ আয়াতে একই কথা, মিম বা'দি মা জাআহুমুল ইলমু বাগইয়াম বাইনাহুম, কিতাবপ্রাপ্তদের সম্পর্কে, ঠিক এ ঘোষণার পরে যে আল্লাহর কাছে দ্বীন হলো ইসলাম। ৪২:১৪ আয়াত একই কথা বলে তাফাররাকূ, তারা বিভক্ত হলো, শব্দে। সঙ্গে যোগ করে, তোমার রবের পক্ষ থেকে একটি কথা আগেই স্থির না হয়ে থাকলে তাদের মধ্যে ফয়সালা হয়েই যেত।"
          },
          {
            "en": "2:213 gives the pattern in its widest frame: none differed over the Book except those who were given it, after clear proofs came, baghyan baynahum; and Allah guided the believers to the truth they had differed over. Then 3:105 speaks to the believers directly: do not be like those who split and differed after the clear proofs had come to them. What Ibn Kathir and the Muyassar draw from this verse as a warning, 3:105 says outright as a command.",
            "bn": "২:২১৩ আয়াত ধারাটাকে দেখায় সবচেয়ে বড় পরিসরে। কিতাব যাদের দেওয়া হয়েছিল, সুস্পষ্ট প্রমাণ আসার পর তারাই নিজেদের মধ্যে সীমালঙ্ঘন করে তা নিয়ে মতভেদ করল। তারপর মতভেদের বিষয়ে আল্লাহ মুমিনদের হকের পথ দেখালেন। এরপর ৩:১০৫ সরাসরি মুমিনদের বলে: তোমরা তাদের মতো হয়ো না, যারা সুস্পষ্ট প্রমাণ আসার পরও বিভক্ত হয়েছে ও মতভেদ করেছে। ইবন কাসীর ও মুয়াসসার এ আয়াত থেকে যে সতর্কবাণী বের করেন, ৩:১০৫ তা সরাসরি আদেশ হিসেবেই বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning Without Climbing",
          "bn": "জ্ঞান, সিঁড়ি নয়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss gives a test anyone can carry into a disagreement: am I after the truth, or after a position? One way to tell is to ask whether I would be glad if the other person turned out to be right. Another is to watch what I do with something newly learned about the religion. If I act on it before I correct anyone with it, it is working on me. If its first use is to show who knows less, it has begun to work like the baghy the verse describes.",
            "bn": "তাবারীর ব্যাখ্যা এমন একটা পরীক্ষা দেয়, যা যে কেউ মতবিরোধের সময় সঙ্গে রাখতে পারে: আমি কি সত্য চাইছি, নাকি একটা আসন? বোঝার একটা উপায় হলো নিজেকে জিজ্ঞেস করা, অন্যজন সঠিক প্রমাণিত হলে আমি কি খুশি হব? আরেকটা উপায়, দ্বীনের নতুন শেখা কথাটা দিয়ে আমি কী করি তা লক্ষ করা। কাউকে শুধরে দেওয়ার আগে যদি নিজে আমল করি, তবে জ্ঞানটা আমার ওপর কাজ করছে। আর যদি তার প্রথম ব্যবহার হয় কে কম জানে তা দেখানো, তবে সে জ্ঞান আয়াতে বলা সেই সীমালঙ্ঘনের মতো কাজ করতে শুরু করেছে।"
          },
          {
            "en": "In a hard season, when a family, a masjid committee or a study circle splits over a religious question, the verse offers two things together. It does not pretend the difference is unreal; it says Allah will judge it. And it takes the final verdict out of our hands, which frees us to disagree without contempt. We can state what we hold, with its evidence, and still greet, visit and help the person who holds otherwise, leaving the last word where the verse leaves it.",
            "bn": "কঠিন সময়ে, যখন কোনো পরিবার, মসজিদ কমিটি বা পাঠচক্র দ্বীনি কোনো প্রশ্নে ভাগ হয়ে যায়, আয়াতটি একসঙ্গে দুটি জিনিস দেয়। মতভেদ যে বাস্তব, তা অস্বীকার করে না। বলে, আল্লাহ এর ফয়সালা করবেন। আবার চূড়ান্ত রায়টা আমাদের হাত থেকে সরিয়ে নেয়, ফলে অবজ্ঞা ছাড়াই দ্বিমত করার সুযোগ থাকে। আমরা দলিলসহ নিজের মত বলতে পারি, তবু ভিন্নমতের মানুষটিকে সালাম দিতে, তার খোঁজ নিতে, তাকে সাহায্য করতে পারি। শেষ কথাটা থাকুক সেখানে, যেখানে আয়াত তা রেখেছে।"
          },
          {
            "en": "For a du'a, the Qur'an supplies one in 3:8: rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahmah, innaka anta al-wahhab. Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself; indeed You are the Bestower. It asks for steadiness after guidance, the very moment this verse warns about. And in the verse's own words, as a supplication composed here: O Allah, You have made the truth clear to us; keep us from differing over it out of envy among ourselves.",
            "bn": "দোয়ার জন্য কুরআন নিজেই একটি দিয়েছে, ৩:৮ আয়াতে: রাব্বানা লা তুযিগ কুলূবানা বা'দা ইয হাদাইতানা ওয়া হাব লানা মিল লাদুনকা রাহমাহ, ইন্নাকা আনতাল ওয়াহহাব। হে আমাদের রব, হিদায়াত দেওয়ার পর আমাদের অন্তরকে বাঁকা করে দিও না, আর তোমার কাছ থেকে আমাদের রহমত দান কর। নিশ্চয়ই তুমিই মহাদাতা। এ দোয়া চায় হিদায়াতের পরে অবিচল থাকা, ঠিক সেই মুহূর্তে, যার ব্যাপারে এ আয়াত সতর্ক করে। আর আয়াতের নিজের শব্দে, এখানে রচিত একটি দোয়া: হে আল্লাহ, তুমি আমাদের সামনে হক স্পষ্ট করে দিয়েছ। নিজেদের মধ্যে হিংসার বশে তা নিয়ে মতভেদ করা থেকে আমাদের রক্ষা কর।"
          }
        ]
      }
    ]
  },
  "45:18": {
    "sections": [
      {
        "h": {
          "en": "Then You, After Them",
          "bn": "তাদের পরে, এবার আপনি"
        },
        "p": [
          {
            "en": "Thumma ja'alnaka 'ala shari'atin min al-amr: then We set you on a shari'a of the amr, a word that can mean matter or command. The two verses before it told of the Children of Israel, their gifts and their split after knowledge came; 45:17 has its own reflection. At-Tabari supplies the link: then We set you, O Muhammad, after what We gave the Children of Israel, whom I have described to you. The verse speaks of people of that time. It licenses nothing against any living person or community, and it is no banner for or against any state, party, school of law or people of today.",
            "bn": "সুম্মা জাআলনাকা আলা শারীআতিম মিনাল আমর: তারপর আমি আপনাকে আমরের এক শরীয়তের উপর রেখেছি। আমর শব্দের অর্থ বিষয়ও হতে পারে, আদেশও হতে পারে। আগের দুই আয়াতে ছিল বনী ইসরাঈলের কথা। তারা কী কী দান পেয়েছিল, আর জ্ঞান আসার পর কীভাবে ভাগ হয়ে গেল। ৪৫:১৭ আয়াতের আলাদা আলোচনা আছে। তাবারী দুই অংশকে জুড়ে দেন: হে মুহাম্মাদ, যে বনী ইসরাঈলের বর্ণনা আপনাকে দিলাম, তাদের যা দিয়েছি তার পরে আমি আপনাকে রেখেছি। আয়াতটি সে সময়ের মানুষদের কথা বলে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজকের কোনো রাষ্ট্র, দল, মাযহাব বা জাতির পক্ষে বা বিপক্ষে এটি পতাকাও নয়।"
          },
          {
            "en": "Why thumma, then, and not a plain and? Ibn 'Ashur says the word marks a distance in rank here: what follows it matters more than what came before. He hears in it an honouring of what the Prophet ﷺ was given, above the Book, judgement and prophethood given earlier. Ar-Razi looks at conduct instead. They had turned from the truth out of transgression and envy, so the Messenger ﷺ is told to hold to the truth and have no aim but making it plain.",
            "bn": "শুধু 'আর' না বলে 'তারপর' কেন? ইবন আশূর বলেন, সুম্মা এখানে মর্যাদার দূরত্ব বোঝায়। আগের কথার চেয়ে পরের কথাটির গুরুত্ব বেশি। আগে যে কিতাব, হুকুম ও নবুওয়াত দেওয়া হয়েছিল, তার উপরে নবী ﷺ-কে দেওয়া দানের সম্মান তিনি এ শব্দে শুনতে পান। রাযী তাকান আচরণের দিকে। তারা সীমালঙ্ঘন আর হিংসার কারণে সত্য থেকে মুখ ফিরিয়েছিল। তাই রাসূল ﷺ-কে বলা হলো সত্যকে আঁকড়ে ধরতে, আর সত্য প্রকাশ করা ছাড়া অন্য কোনো উদ্দেশ্য না রাখতে।"
          },
          {
            "en": "Ibn 'Atiyya hears the same link as preparation. His paraphrase runs: then We set you on a shari'a, and there is no escaping that people will differ over you, as happened before with the Children of Israel, so follow your shari'a. This reflection takes a steadying word from that: disagreement was expected from the start, so its coming does not mean the way is lost. The instruction for such a time is to keep to it.",
            "bn": "একই যোগসূত্রে ইবন আতিয়্যা শোনেন আগাম প্রস্তুতির কথা। তাঁর ভাষ্য এ রকম: তারপর আমি আপনাকে এক শরীয়তের উপর রেখেছি। বনী ইসরাঈলের বেলায় যেমন হয়েছিল, আপনাকে নিয়েও মতভেদ হবেই, তাই আপনি আপনার শরীয়ত অনুসরণ করুন। এ লেখা সেখান থেকে একটি ভরসার কথা নেয়: মতভেদ যে হবে, তা শুরু থেকেই জানা। তাই মতভেদ দেখা দিলেই পথ হারিয়ে গেছে, এমন নয়। সে সময়ের নির্দেশ একটাই: পথে থাকুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Thirsty Go Down",
          "bn": "পিপাসার্তরা যেখানে নামে"
        },
        "p": [
          {
            "en": "Shari'a is also a word about water. Al-Qurtubi gives both uses: in the language it is a way and a creed, and the spot where drinkers come to the water is called a shari'a; a road is a shari' because it leads to the goal. Ibn 'Atiyya says that in the speech of the Arabs it is the place where people come down to rivers and waters. The shari'a of religion, he says, is from that, as though it were where people arrive at Allah's command, His mercy and nearness to Him.",
            "bn": "শরীয়ত শব্দটি পানির সঙ্গেও জড়ানো। কুরতুবী দুটি ব্যবহারই দেখান। ভাষায় এর অর্থ পথ ও মিল্লাত। আবার মানুষ যেখানে পানি খেতে আসে, সেই ঘাটকেও শরীয়ত বলে। রাস্তাকে শারি' বলা হয়, কারণ তা গন্তব্যে পৌঁছে দেয়। ইবন আতিয়্যা বলেন, আরবদের কথায় শরীয়ত হলো নদী বা পানির সেই জায়গা, যেখানে মানুষ নামে। দ্বীনের শরীয়ত নামটা সেখান থেকেই। এ যেন সেই ঘাট, যেখান দিয়ে মানুষ পৌঁছায় আল্লাহর নির্দেশে, তাঁর রহমতে আর তাঁর নৈকট্যে।"
          },
          {
            "en": "Ibn 'Ashur starts from the making of a path to walk on, and says the watering place took its name from that. He quotes ar-Raghib that the word was borrowed for the divine way by likeness to the shari'a of water, and places the likeness in water's benefits, the quenching of thirst and cleansing. Tantawi says people take from religion what their spirits live by, as they take from waters and rivers what their bodies live by.",
            "bn": "ইবন আশূর শুরু করেন চলার পথ তৈরি করা থেকে। তাঁর মতে পানির ঘাটের নামটাও এসেছে সেখান থেকে। রাগিবের কথা তিনি উদ্ধৃত করেন: পানির ঘাটের সঙ্গে মিল দেখেই আল্লাহর দেওয়া পথের জন্য শব্দটি ধার নেওয়া হয়েছে। মিলটা কোথায়, তা-ও তিনি বলে দেন। পানির উপকারে: পানি তৃষ্ণা মেটায়, পানি পবিত্র করে। তানতাবী বলেন, পানি আর নদী থেকে মানুষ নেয় শরীর বাঁচানোর রসদ, আর দ্বীন থেকে নেয় রূহ বাঁচানোর রসদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses Laid Side by Side",
          "bn": "পাশাপাশি রাখা কয়েকটি অর্থ"
        },
        "p": [
          {
            "en": "What does the word mean here, in the only verse that has it, by this reflection's own count? At-Tabari answers: a way, a practice and a clear path, from the command Allah gave to the messengers before. Then he reports the early voices. Ibn 'Abbas (RA): on guidance from the amr, and a clear proof. Qatada: the obligations, the limits, the command and the prohibition. Ibn Zayd: the religion. He recited 42:13, He has laid down for you of the religion what He enjoined on Nuh, and said: Nuh (AS) is the first of them and you are the last of them.",
            "bn": "এ লেখার নিজের গণনায় শরীয়ত শব্দটি কুরআনে আছে শুধু এ আয়াতেই। এখানে তার অর্থ কী? তাবারীর উত্তর: পথ, সুন্নাহ আর স্পষ্ট রাস্তা, যা এসেছে সেই নির্দেশ থেকে যা আল্লাহ আগের রাসূলদেরও দিয়েছিলেন। এরপর তিনি আগের যুগের মত তুলে ধরেন। ইবন আব্বাস (রাঃ): আমর থেকে আসা হিদায়াত ও সুস্পষ্ট প্রমাণের উপর। কাতাদা: ফরয, হুদুদ, আদেশ ও নিষেধ। ইবন যায়দ: দ্বীন। তিনি ৪২:১৩ আয়াত পড়েন, তিনি তোমাদের জন্য দ্বীনের সে বিধানই দিয়েছেন যার নির্দেশ দিয়েছিলেন নূহকে। তারপর বলেন: নূহ (আঃ) তাঁদের প্রথম, আর আপনি তাঁদের শেষ।"
          },
          {
            "en": "Al-Qurtubi adds two more, each with its reason. Muqatil: the clear proof, because it is a road to the truth. Al-Kalbi: the sunna, because the Prophet ﷺ follows the way of the prophets before him. His own summary is a clear path in the matter of religion that brings you to the truth. As-Sa'di describes it by what it does: a complete shari'a that calls to every good and forbids every evil.",
            "bn": "কুরতুবী আরও দুটি মত আনেন, কারণসহ। মুকাতিল: সুস্পষ্ট প্রমাণ, কারণ তা সত্যে পৌঁছানোর পথ। কালবী: সুন্নাহ, কারণ নবী ﷺ আগের নবীদের পথ ধরে চলেন। কুরতুবীর নিজের সারকথা: দ্বীনের বিষয়ে এমন এক স্পষ্ট রাস্তা, যা আপনাকে সত্যে পৌঁছে দেয়। সা'দী শরীয়তকে চেনান তার কাজ দিয়ে। এ এক পরিপূর্ণ শরীয়ত, যা প্রতিটি ভালোর দিকে ডাকে আর প্রতিটি মন্দ থেকে বারণ করে।"
          },
          {
            "en": "The readings are set down here without choosing among them. This reflection adds only a remark of its own. A reader today may hear shari'a as a word for law alone. Law is there, in Qatada's gloss; way, guidance, clear proof, sunna and religion stand beside it in the others. None of them is set aside here.",
            "bn": "মতগুলো এখানে পাশাপাশি রাখা হলো, কোনোটি বেছে নেওয়া হলো না। এ লেখা শুধু নিজের একটি মন্তব্য যোগ করে। আজকের পাঠক শরীয়ত শুনে হয়তো শুধু আইনের কথাই ভাবেন। আইন আছে, কাতাদার ব্যাখ্যাতেই আছে। তার পাশে অন্যদের ব্যাখ্যায় আছে পথ, হিদায়াত, সুস্পষ্ট প্রমাণ, সুন্নাহ ও দ্বীন। এখানে এর কোনোটিই বাদ দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Amr, Affair or Command",
          "bn": "আল-আমর: বিষয়, না আদেশ"
        },
        "p": [
          {
            "en": "A shari'a min al-amr: of the matter, or of the command? Al-Qurtubi quotes Ibn al-'Arabi that amr has two senses in the language. One is an affair, as in 11:97, they followed the affair of Pharaoh; the other is the kind of speech that stands opposite prohibition. Both, he says, can be meant here. Ibn 'Atiyya leaves the same two doors open: the matter of Allah's religion and the prophethoods He spread through earlier times, or a verbal noun, a shari'a made of commands and prohibitions, all of which Allah named amr.",
            "bn": "শারীআতিম মিনাল আমর: এখানে আমর মানে বিষয়, না আদেশ? কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন, ভাষায় আমর শব্দের দুটি অর্থ। একটি হলো বিষয় বা ব্যাপার, যেমন ১১:৯৭ আয়াতে ফেরাউনের 'আমর' অনুসরণের কথা আছে। অন্যটি হলো আদেশ, যা নিষেধের বিপরীত। তাঁর মতে এখানে দুটিই উদ্দেশ্য হতে পারে। ইবন আতিয়্যাও দুটি দরজাই খোলা রাখেন। হয় এর অর্থ আল্লাহর দ্বীন ও আগের যুগে ছড়িয়ে দেওয়া নবুওয়াতের বিষয়, নয়তো আদেশ ও নিষেধে গড়া শরীয়ত, যার সবটুকুকেই আল্লাহ আমর নাম দিয়েছেন।"
          },
          {
            "en": "Others settle on one side. At-Tabari reads it as Our command, the one given to the messengers before, and as-Sa'di as Our command in the law. Al-Baghawi says simply: of the religion. Ibn 'Ashur takes it as the affair of religion, one of Allah's own affairs, and cites 42:52, where revelation is a spirit from Our amr. Whichever sense is taken, and this is the reflection's own remark, the way is traced to Allah and not to the one who walks it.",
            "bn": "অন্যরা এক দিকেই থেকেছেন। তাবারীর কাছে এর অর্থ 'আমার আদেশ', যা আগের রাসূলদেরও দেওয়া হয়েছিল। সা'দীর কাছে 'আমার শরয়ী আদেশ'। বাগাভী শুধু বলেন: দ্বীনের। ইবন আশূরের মতে এ হলো দ্বীনের বিষয়, আর দ্বীন আল্লাহরই বিষয়গুলোর একটি। পাশে তিনি রাখেন ৪২:৫২ আয়াত, যেখানে ওহীকে বলা হয়েছে আল্লাহর আমর থেকে আসা রূহ। এ লেখার নিজের কথা শুধু এটুকু: যে অর্থই নেওয়া হোক, পথটির উৎস আল্লাহ, পথের পথিক নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shared Creed, Differing Laws",
          "bn": "আকীদা অভিন্ন, বিধান ভিন্ন"
        },
        "p": [
          {
            "en": "If the Prophet ﷺ was set on a shari'a, what of the ones before? Al-Qurtubi says there is no dispute that Allah made no difference between the shari'as in tawhid, noble character and the welfare of people; He made them differ in the branches, according to His knowledge. Ma'arif al-Qur'an draws the same line. The articles of faith, such as the Oneness of Allah and the Hereafter, were given to every prophet and do not change, while the practical laws of the earlier shari'as changed with the needs of their time. The reflection on 42:13 follows the shared part.",
            "bn": "নবী ﷺ-কে যদি এক শরীয়তের উপর রাখা হয়, তাহলে আগের শরীয়তগুলোর কী হবে? কুরতুবী বলেন, এতে কোনো মতভেদ নেই যে তাওহীদ, উত্তম চরিত্র আর মানুষের কল্যাণের বেলায় আল্লাহ শরীয়তগুলোর মধ্যে কোনো পার্থক্য রাখেননি। পার্থক্য রেখেছেন শাখাগত বিষয়ে, তাঁর জ্ঞান অনুযায়ী। মাআরিফুল কুরআনও একই রেখা টানে। আল্লাহর একত্ব, আখিরাতের মতো ঈমানের মূল কথা সব নবীকেই দেওয়া হয়েছে, তা বদলায় না। আগের শরীয়তগুলোর কাজের বিধান বদলেছে তাদের সময়ের প্রয়োজনে। অভিন্ন অংশটুকুর আলোচনা আছে ৪২:১৩ আয়াতে।"
          },
          {
            "en": "Then comes a question for jurists. Ma'arif al-Qur'an reports their ruling from this verse: the umma follows the shari'a of Muhammad ﷺ, and an earlier law binds it only where the Qur'an and Sunna confirm it. Ibn al-'Arabi, in al-Qurtubi, says some thought this verse proves that earlier law is not law for us. He grants that the Prophet ﷺ and his umma have a shari'a of their own; the dispute, he says, is whether what the Prophet ﷺ told of earlier law with praise must be followed. The passage leaves it a question, and the reflection on 5:48 has more on it.",
            "bn": "এরপর আসে ফকীহদের এক প্রশ্ন। এ আয়াত থেকে তাঁদের সিদ্ধান্ত মাআরিফুল কুরআন জানায়: উম্মত মুহাম্মাদ ﷺ-এর শরীয়ত মেনে চলবে। আগের কোনো বিধান মানতে হবে কেবল তখনই, যখন কুরআন ও সুন্নাহ তা সমর্থন করে। কুরতুবীতে উদ্ধৃত ইবনুল আরাবী বলেন, কেউ কেউ ভেবেছেন এ আয়াতই প্রমাণ যে আগের শরীয়ত আমাদের শরীয়ত নয়। নবী ﷺ ও তাঁর উম্মতের যে নিজস্ব শরীয়ত আছে, তা তিনি মানেন। তাঁর মতে মতভেদ শুধু এখানে: আগের শরীয়তের যে কথা নবী ﷺ প্রশংসা করে জানিয়েছেন, তা মানা আবশ্যক কি না। উদ্ধৃত অংশে প্রশ্নটি খোলাই থাকে। এ নিয়ে আরও কথা আছে ৫:৪৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Placed First, Commanded Second",
          "bn": "আগে পথে রাখা, পরে আদেশ"
        },
        "p": [
          {
            "en": "First comes ja'alnaka, We set you; only then fattabi'ha, so follow it. Ibn 'Ashur reads 'ala, upon, as being firmly established, as in 2:5, where the believers are upon guidance from their Lord. So when the command comes, he explains it as keep on following it: an order that asks for constancy, like 4:136, where those who already believe are told to believe. In his words the Messenger ﷺ is firmly upon it, and nothing shakes him from explaining it and calling to it.",
            "bn": "আগে জাআলনাকা, আমি আপনাকে রেখেছি। তার পরেই ফাত্তাবি'হা, তাই এর অনুসরণ করুন। ইবন আশূর 'আলা' বা 'উপর' শব্দে দেখেন দৃঢ়ভাবে প্রতিষ্ঠিত থাকা। ২:৫ আয়াতেও মুমিনরা তাদের রবের হিদায়াতের উপর। তাই আদেশটির অর্থ তিনি করেন: অনুসরণ করে যেতে থাকুন। এ আদেশ অবিচল থাকার, যেমন ৪:১৩৬ আয়াতে যারা ঈমান এনেছে তাদেরই বলা হয়েছে ঈমান আনতে। তাঁর কথায়, রাসূল ﷺ এ শরীয়তের উপর দৃঢ়ভাবে প্রতিষ্ঠিত। তা বুঝিয়ে দেওয়া ও তার দিকে ডাকা থেকে কোনো কিছুই তাঁকে টলাতে পারে না।"
          },
          {
            "en": "What does following come to? Ibn Kathir answers in words that are those of 6:106: follow what has been revealed to you from your Lord, there is no god but He, and turn away from the idolaters. As-Sa'di gives the reason to want it: in following it lie lasting happiness, soundness and success. The Muyassar finds in the verse a great indication of how complete and honoured this religion is.",
            "bn": "অনুসরণ করা মানে কী? ইবন কাসীর উত্তর দেন ৬:১০৬ আয়াতের কথায়: আপনার রবের কাছ থেকে যে ওহী এসেছে তার অনুসরণ করুন, তিনি ছাড়া কোনো ইলাহ নেই, আর মুশরিকদের থেকে মুখ ফিরিয়ে নিন। সা'দী বলে দেন কেন তা চাওয়ার মতো: এর অনুসরণেই আছে চিরস্থায়ী সুখ, কল্যাণ ও সফলতা। মুয়াসসার এ আয়াতে দেখে এ দ্বীনের পূর্ণতা ও মর্যাদার এক বড় প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were Those Without Knowledge?",
          "bn": "কারা জানত না?"
        },
        "p": [
          {
            "en": "Wa-la tattabi' ahwa'a lladhina la ya'lamun: and do not follow the desires of those who do not know. At-Tabari: those ignorant of Allah, who cannot tell truth from falsehood. Al-Qurtubi: the idolaters. Ibn 'Atiyya: the deniers who wanted to turn Muhammad ﷺ towards what they willed. Al-Qurtubi also relays from Ibn 'Abbas (RA) that Qurayza and an-Nadir are meant. As-Sa'di names no group but a trait: people whose desires do not follow knowledge or walk behind it, and anyone whose desire goes against the Messenger's ﷺ shari'a.",
            "bn": "ওয়ালা তাত্তাবি' আহওয়াআল্লাযীনা লা ইয়ালামূন: আর যারা জানে না, তাদের খেয়াল-খুশির অনুসরণ করবেন না। তারা কারা? তাবারী: আল্লাহ সম্পর্কে অজ্ঞ লোকেরা, যারা সত্য-মিথ্যার ফারাক চেনে না। কুরতুবী: মুশরিকরা। ইবন আতিয়্যা: সেই অস্বীকারকারীরা, যারা মুহাম্মাদ ﷺ-কে নিজেদের ইচ্ছার দিকে ফেরাতে চাইত। ইবন আব্বাস (রাঃ) থেকে কুরতুবী এ কথাও আনেন যে এখানে কুরাইযা ও নাদীর উদ্দেশ্য। সা'দী কোনো দলের নাম নেন না, বলেন একটি স্বভাবের কথা: যাদের খেয়াল-খুশি জ্ঞানের অনুসরণ করে না, জ্ঞানের পেছনে চলে না, আর যার খেয়াল রাসূল ﷺ-এর শরীয়তের বিরুদ্ধে যায়।"
          },
          {
            "en": "What did they ask of him? Al-Baghawi says they used to tell him: go back to the religion of your fathers. Ar-Razi has it from al-Kalbi, of the chiefs of Quraysh in Makka, and says the verse then came down; Ibn al-Jawzi has a like report through Abu Salih from Ibn 'Abbas (RA). None of these texts grades the report, so it is given here as what the commentators relate, not as an established occasion. The reflection on 45:19 takes up that call.",
            "bn": "তারা তাঁর কাছে কী চাইত? বাগাভী বলেন, তারা তাঁকে বলত: আপনার বাপদাদার ধর্মে ফিরে যান। রাযী কথাটি আনেন কালবী থেকে, মক্কার কুরাইশ সরদারদের সম্পর্কে, আর বলেন এরপরই আয়াতটি নাযিল হয়। ইবনুল জাওযী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে কাছাকাছি একটি বর্ণনা আনেন। এসব তাফসীরের কোনোটিতেই বর্ণনাটির মান বলা নেই। তাই এখানে তা তাফসীরকারদের বর্ণনা হিসেবেই রাখা হলো, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। ওই ডাকের কথা আছে ৪৫:১৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn 'Ashur asks why it was said aloud. The address is to the Prophet ﷺ, he says, and the aim is that the idolaters hear it, so that his overlooking their slips and the pardon of 45:14 do not lead them to hope he will humour them. Muslims, too, are being put on their guard. None of this names anyone alive now. Nor is it a word against people who had little schooling: someone who has not learned needs kindness and teaching, not a label.",
            "bn": "কথাটি প্রকাশ্যে বলা হলো কেন? ইবন আশূর বলেন, সম্বোধন নবী ﷺ-কে, উদ্দেশ্য মুশরিকদের শোনানো। তিনি তাদের ভুলত্রুটি উপেক্ষা করেন, ৪৫:১৪ আয়াতে ক্ষমার কথাও আছে। তা দেখে তারা যেন আশা না করে যে তিনি তাদের মন রাখতে ছাড় দেবেন। মুসলিমদেরও এতে সতর্ক করা হচ্ছে। এর কোনোটিই আজকের জীবিত কারও নাম করে না। যাঁরা পড়াশোনার সুযোগ কম পেয়েছেন, এ কথা তাঁদের বিরুদ্ধেও নয়। যে এখনো শেখেনি, তার দরকার মমতা আর শিক্ষা, গায়ে তকমা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Liking That Outruns Knowing",
          "bn": "জানার আগেই ভালো লাগা"
        },
        "p": [
          {
            "en": "The word is ahwa', the plural of hawa, which Ibn 'Ashur defines as love and inclination. Their religion, he says, was deeds they had come to love, which Allah had not commanded and no proof required, and he points to 45:23, whoever takes his desire as his god. Ar-Razi and az-Zamakhshari draw the contrast tightly: follow your shari'a, which stands on proofs, and do not follow the desires of the ignorant, for which there is no proof.",
            "bn": "শব্দটি আহওয়া, যা হাওয়া শব্দের বহুবচন। ইবন আশূরের সংজ্ঞায় হাওয়া মানে ভালোবাসা ও ঝোঁক। তিনি বলেন, তাদের ধর্ম ছিল এমন কিছু কাজ যা তাদের ভালো লেগে গিয়েছিল। আল্লাহ তার আদেশ দেননি, কোনো প্রমাণও তা দাবি করেনি। এখানে তিনি ৪৫:২৩ আয়াতের দিকে ইশারা করেন, যেখানে মানুষ নিজের খেয়ালকেই ইলাহ বানায়। রাযী ও যামাখশারী তফাতটা টানেন অল্প কথায়: আপনার শরীয়ত দলিলের উপর দাঁড়ানো, তা অনুসরণ করুন। অজ্ঞদের খেয়াল-খুশির কোনো দলিল নেই, তা অনুসরণ করবেন না।"
          },
          {
            "en": "Command and prohibition use one verb, follow and do not follow, a pairing Ibn 'Ashur also notes. The same warning comes in 5:48, 5:49 and 42:15, each time about their desires; the reflection on 42:15 sets out whose there. Here the owners of the desires are described only as not knowing. So the choice, as this reflection reads it, is between a way that was taught and a wish that never asked. None of the commentaries read here attaches a hadith to the verse, so none is quoted.",
            "bn": "আদেশ আর নিষেধ এসেছে একই ক্রিয়ায়: অনুসরণ করুন, অনুসরণ করবেন না। ইবন আশূরও এ জোড়ার কথা বলেন। একই সতর্কবাণী আছে ৫:৪৮, ৫:৪৯ ও ৪২:১৫ আয়াতে, প্রতিবারই 'তাদের খেয়াল-খুশি' নিয়ে। ৪২:১৫ আয়াতে সেগুলো কাদের, তা আছে সে আয়াতের আলোচনায়। আর এখানে খেয়াল-খুশির মালিকদের পরিচয় একটাই, তারা জানে না। তাই এ লেখার পাঠে আয়াতটির সামনে দুটি পথ: একটি শিখিয়ে দেওয়া, অন্যটি এমন এক ইচ্ছা যে কখনো জিজ্ঞেসই করেনি। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Back to the Water",
          "bn": "আবার সেই ঘাটের দিকে"
        },
        "p": [
          {
            "en": "As-Sa'di's picture can be used, this reflection suggests, on an ordinary day: does my wish walk behind what I know, or in front of it? Take a matter being settled by liking or habit: a debt, a wedding's cost, a quarrel at home. Ask what Allah has taught about it, and if the answer is not known, ask someone who has studied. The wish may turn out to be perfectly sound. Then it can be followed with a quiet heart.",
            "bn": "সা'দীর ছবিটা, এ লেখার মতে, সাধারণ যেকোনো দিনে কাজে লাগে: আমার ইচ্ছা কি আমার জানার পেছনে হাঁটছে, নাকি সামনে? এমন একটা বিষয় ধরুন যা ভালো লাগা বা অভ্যাস দিয়েই ঠিক হচ্ছে। কোনো দেনা, বিয়ের খরচ, কিংবা ঘরের ঝগড়া। জিজ্ঞেস করুন, আল্লাহ এ নিয়ে কী শিখিয়েছেন। জানা না থাকলে যিনি পড়াশোনা করেছেন তাঁকে জিজ্ঞেস করুন। হয়তো দেখা যাবে ইচ্ছাটায় কোনো দোষ নেই। তখন নিশ্চিন্ত মনে সে পথে চলা যায়।"
          },
          {
            "en": "For anyone to whom religion has come to feel like weight alone, the watering place is worth remembering. In Ibn 'Ashur's likeness, water quenches and water cleans. Nobody waits to be clean before going down to it. That last step is this reflection's own, and so is its invitation: whoever has wandered can walk back today. A supplication composed for this page: O Allah, You have laid down a clear way; keep our feet upon it, and let what we love walk behind what You have taught us.",
            "bn": "দ্বীন যার কাছে এখন শুধু বোঝা মনে হয়, তার জন্য সেই পানির ঘাটের কথা মনে রাখার মতো। ইবন আশূরের উপমায় পানি তৃষ্ণা মেটায়, পানি পবিত্র করে। পরিষ্কার হয়ে তবে ঘাটে নামব, এমন কথা কেউ বলে না। শেষ কথাটুকু এ লেখার নিজের, ডাকটাও: যে দূরে সরে গেছে, সে আজই ফিরে আসতে পারে। এ পাতার জন্য লেখা একটি দোয়া: হে আল্লাহ, আপনি এক স্পষ্ট পথ ঠিক করে দিয়েছেন। আমাদের পা তার উপর স্থির রাখুন, আর আমরা যা ভালোবাসি তাকে আপনার শেখানো জ্ঞানের পেছনে চলতে দিন।"
          }
        ]
      }
    ]
  },
  "45:19": {
    "sections": [
      {
        "h": {
          "en": "Three Clauses After a Command",
          "bn": "এক নির্দেশের পর তিন বাক্য"
        },
        "p": [
          {
            "en": "Innahum lan yughnu 'anka mina Allahi shay'an, wa inna az-zalimina ba'duhum awliya'u ba'd, wallahu waliyyu al-muttaqin: indeed, they will never avail you against Allah in anything; and indeed the wrongdoers are allies of one another, while Allah is the ally of the righteous. The verse is fifteen Arabic words in three clauses. The first looks back at a group already mentioned, the second widens to every wrongdoer, and the third turns away from them altogether, to Allah and to those who are mindful of Him.",
            "bn": "ইন্নাহুম লান ইউগনূ আনকা মিনাল্লাহি শাইআ, ওয়া ইন্নায যালিমীনা বা'দুহুম আওলিয়াউ বা'দ, ওয়াল্লাহু ওয়ালিয়্যুল মুত্তাকীন: আল্লাহর বিপক্ষে তারা তোমার কোনো কাজেই আসবে না। যালিমরা একে অপরের বন্ধু, আর আল্লাহ মুত্তাকীদের অভিভাবক। আরবিতে আয়াতটি পনেরো শব্দের, তিনটি বাক্যে ভাগ করা। প্রথম বাক্য ফিরে তাকায় আগে উল্লেখ হওয়া একটি দলের দিকে। দ্বিতীয়টি কথাকে ছড়িয়ে দেয় সব যালিমের উপর। আর তৃতীয়টি তাদের থেকে মুখ ফিরিয়ে নিয়ে আসে আল্লাহর কাছে, আর তাদের কাছে যারা তাঁকে ভয় করে চলে।"
          },
          {
            "en": "The verse cannot be read apart from its predecessor. In 45:18 the Prophet ﷺ is told that he has been set on a shari'a of the matter, that he is to follow it, and that he is not to follow the desires of those who do not know. This verse gives the reason for that last instruction. What precedes 45:18, the gifts to the Children of Israel and their division after knowledge came in 45:16 and 45:17, has its own place. The question here is narrower: what the desires of others can do, and what they cannot.",
            "bn": "আগের আয়াত বাদ দিয়ে এ আয়াত পড়া যায় না। ৪৫:১৮ আয়াতে নবী ﷺ-কে বলা হয়েছে, তাঁকে দ্বীনের এক শরীয়তের উপর দাঁড় করানো হয়েছে। তিনি যেন তা-ই অনুসরণ করেন, আর যারা জানে না তাদের খেয়ালখুশির পেছনে না যান। শেষ নির্দেশটির কারণ বলে দিচ্ছে এই আয়াত। ৪৫:১৮-এর আগে আছে বনী ইসরাঈলকে দেওয়া নিয়ামত আর জ্ঞান আসার পরও তাদের বিভেদের কথা, ৪৫:১৬ ও ৪৫:১৭ আয়াতে। সে আলোচনার জায়গা আলাদা। এখানে প্রশ্নটা আরও সরু: অন্যদের খেয়ালখুশি কী করতে পারে, আর কী পারে না।"
          },
          {
            "en": "On the word shari'a itself this article only points. Al-Qurtubi, on 45:18, notes that a watering place, the way down to the water, is called a shari'a, and that a road is named from the same root because it leads to its goal. At-Tabari explains it there as a way, a practice and a method from Allah's command, and relays Qatada that it is the obligations, the limits, the command and the prohibition, and Ibn Zayd that it is the religion, reciting 42:13. Those questions, and Ma'arif al-Qur'an's discussion of earlier laws, belong to that verse.",
            "bn": "শরীয়ত শব্দটি নিয়ে এখানে শুধু ইশারা করা হচ্ছে। ৪৫:১৮-এর আলোচনায় কুরতুবী বলেন, পানির ঘাট, যেখান দিয়ে নেমে পানি পান করা হয়, তাকেও শরীয়ত বলা হয়। রাস্তার নামও এসেছে একই ধাতু থেকে, কারণ রাস্তা গন্তব্যে নিয়ে যায়। তাবারী সেখানে শব্দটির ব্যাখ্যা দেন আল্লাহর আদেশ থেকে আসা পথ, রীতি ও পদ্ধতি হিসেবে। তিনি কাতাদা থেকে বর্ণনা করেন, শরীয়ত মানে ফরজসমূহ, সীমারেখা, আদেশ ও নিষেধ। আর ইবন যায়দ থেকে, শরীয়ত মানে দ্বীন, এবং তিনি ৪২:১৩ পাঠ করেছিলেন। এসব প্রশ্ন, আর আগের নবীদের বিধান নিয়ে মাআরিফুল কুরআনের আলোচনা, সেই আয়াতেরই বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Callers to the Fathers' Way",
          "bn": "বাপদাদার ধর্মে ফেরার ডাক"
        },
        "p": [
          {
            "en": "Who are the they of innahum? The verse does not name them, so the commentators read them from 45:18. At-Tabari calls them these people ignorant of their Lord, who call you, Muhammad, to follow their desires. The Muyassar says these polytheists who call you to follow their desires. On 45:18 itself at-Tabari had described them as those ignorant of Allah who do not know truth from falsehood, and al-Qurtubi there says the phrase means the polytheists. In each reading, they are people urging the Prophet ﷺ to leave what had been revealed to him.",
            "bn": "ইন্নাহুম, অর্থাৎ তারা, বলতে কারা? আয়াত তাদের নাম বলে না, তাই তাফসীরকারেরা তাদের চিনে নেন ৪৫:১৮ থেকে। তাবারীর ভাষায় তারা নিজেদের রব সম্পর্কে অজ্ঞ এই লোকেরা, যারা হে মুহাম্মাদ, তোমাকে তাদের খেয়ালখুশি মানতে ডাকে। মুয়াসসার বলে, এই মুশরিকরা, যারা তোমাকে তাদের খেয়ালখুশির দিকে ডাকে। ৪৫:১৮-এর আলোচনাতেই তাবারী তাদের পরিচয় দিয়েছিলেন আল্লাহ সম্পর্কে অজ্ঞ হিসেবে, যারা হক আর বাতিলের তফাত বোঝে না। কুরতুবীও সেখানে বলেন, কথাটির মানে মুশরিকরা। সব ব্যাখ্যাতেই তারা এমন লোক, যারা নবী ﷺ-কে তাঁর উপর নাযিল হওয়া বাণী ছেড়ে দিতে চাপ দিচ্ছিল।"
          },
          {
            "en": "Two commentators add what the calling consisted of. Al-Baghawi, on 45:18, says they used to tell him: go back to the religion of your fathers, for they were better than you. Al-Qurtubi relays two things from Ibn 'Abbas: that those who do not know were Qurayza and an-Nadir, and that 45:18 came down when Quraysh called him to the religion of his fathers. Neither gives a chain, and neither is offered here as an established occasion of revelation. They show how the verse was understood, and Ibn 'Abbas's two names are left side by side.",
            "bn": "ডাকটা কী ছিল, দুজন তাফসীরকার তা যোগ করেন। ৪৫:১৮-এর আলোচনায় বাগাভী বলেন, তারা তাঁকে বলত, বাপদাদার ধর্মে ফিরে যাও, তারা তোমার চেয়ে ভালো ছিল। কুরতুবী ইবন আব্বাস (রাঃ) থেকে দুটি কথা বর্ণনা করেন। একটি হলো, যারা জানে না তারা ছিল কুরাইযা ও নাদীর। অন্যটি হলো, কুরাইশ যখন তাঁকে বাপদাদার ধর্মে ডাকল, তখন ৪৫:১৮ আয়াত নাযিল হয়। দুজনের কেউই সনদ উল্লেখ করেননি, তাই এখানে এগুলোকে প্রতিষ্ঠিত শানে নুযূল হিসেবে ধরা হচ্ছে না। এগুলো দেখায় আয়াতটি কীভাবে বোঝা হয়েছিল। ইবন আব্বাস (রাঃ)-এর দুটি নাম পাশাপাশিই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Thing Against Allah",
          "bn": "আল্লাহর বিপক্ষে কিছুই না"
        },
        "p": [
          {
            "en": "Lan yughnu 'anka: they will not avail you. Al-Qurtubi and al-Baghawi both gloss it the same way: they will not ward off from you anything of Allah's punishment, if you followed their desires. At-Tabari spells it out further. If you followed their desires and went against the shari'a your Lord laid down for you, they would not avail you anything against Allah's punishment, so as to push it away from you if He punished you, or to rescue you from it. As-Sa'di widens it to both sides: they cannot obtain good for you with Allah, nor keep harm away.",
            "bn": "লান ইউগনূ আনকা: তারা তোমার কোনো কাজে আসবে না। কুরতুবী ও বাগাভী দুজনেই একই ব্যাখ্যা দেন: তুমি যদি তাদের খেয়ালখুশি মানতে, তারা আল্লাহর আযাবের কিছুই তোমার উপর থেকে ঠেকাতে পারত না। তাবারী কথাটা আরও খুলে বলেন। তুমি যদি তাদের খেয়ালখুশি মানতে আর তোমার রব তোমার জন্য যে শরীয়ত দিয়েছেন তার বিরোধিতা করতে, তবে আল্লাহ শাস্তি দিলে তারা তা সরাতে পারত না, তোমাকে উদ্ধারও করতে পারত না। সা'দী কথাটা দুই দিকেই ছড়িয়ে দেন। আল্লাহর কাছে তারা তোমার জন্য কোনো কল্যাণ এনে দিতে পারে না, কোনো অনিষ্টও দূর করতে পারে না।"
          },
          {
            "en": "Notice where the condition sits. The verse has no if; the commentators supply one, because the clause answers the instruction of 45:18. It is the shape a command takes when it gives its reason: this is what following them would come to. It reports no leaning in the Prophet ﷺ, and at-Tabari, as a later section shows, turns the same clause into reassurance. The word lan rules out the future outright, and the indefinite shay'an, a thing, leaves no amount, however small, that their help could cover.",
            "bn": "শর্তটা কোথায় বসে আছে, খেয়াল করুন। আয়াতে যদি শব্দটি নেই। তাফসীরকারেরা তা যোগ করেন, কারণ বাক্যটি ৪৫:১৮-এর নির্দেশের জবাব। আদেশ যখন নিজের কারণ জানিয়ে দেয়, তখন এমনই রূপ নেয়: তাদের মানলে পরিণতি দাঁড়াবে এই। এতে নবী ﷺ-এর কোনো ঝোঁকের খবর নেই। বরং তাবারী একই বাক্যকে সান্ত্বনায় রূপ দেন, পরের এক অংশে তা আসছে। লান শব্দটি ভবিষ্যতের সম্ভাবনা একেবারে নাকচ করে দেয়। আর অনির্দিষ্ট শাইআন, মানে কোনো কিছু, এমন কোনো পরিমাণ বাকি রাখে না, যত সামান্যই হোক, যা তাদের সাহায্যে ঢাকা পড়ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Allied Against Faith",
          "bn": "ঈমানের বিরুদ্ধে জোট"
        },
        "p": [
          {
            "en": "Wa inna az-zalimina ba'duhum awliya'u ba'd: and the wrongdoers are allies of one another. Al-Qurtubi gives awliya' three senses at once: friends, helpers, and those who love one another. At-Tabari reads it as ansar, helpers, and says what they help one another against: faith in Allah and the people who obey Him. The Muyassar says much the same, describing the wrongdoers as those who overstep Allah's limits, helping one another against the believers. The alliance in these readings is not simple friendship. It is a front, held together by what it opposes.",
            "bn": "ওয়া ইন্নায যালিমীনা বা'দুহুম আওলিয়াউ বা'দ: যালিমরা একে অপরের বন্ধু। কুরতুবী আওলিয়া শব্দের তিনটি অর্থ একসঙ্গে দেন: বন্ধু, সাহায্যকারী, আর পরস্পরকে ভালোবাসার মানুষ। তাবারী একে পড়েন আনসার, অর্থাৎ সাহায্যকারী হিসেবে। কীসের বিরুদ্ধে তারা একে অপরকে সাহায্য করে, তাও বলেন: আল্লাহর উপর ঈমান আর তাঁর অনুগত বান্দাদের বিরুদ্ধে। মুয়াসসারও প্রায় একই কথা বলে। তার বর্ণনায় যালিমরা আল্লাহর সীমা লঙ্ঘনকারী, যারা মু'মিনদের বিরুদ্ধে একে অপরকে সাহায্য করে। এসব ব্যাখ্যায় জোটটা নিছক বন্ধুত্ব নয়। এ এক মোর্চা, যাকে এক করে রেখেছে তাদের বিরোধিতার লক্ষ্য।"
          },
          {
            "en": "On who these wrongdoers are, the readings differ. At-Tabari does not name them beyond the verse's own word. Al-Qurtubi relays from Ibn 'Abbas that the meaning is that the hypocrites are allies of the Jews. The Muyassar names the hypocrites, the Jews and others together. The first clause, as the commentators read it, was about those calling the Prophet ﷺ to their desires; the verse's own word here is wider, simply az-zalimin. The readings are set down as they stand, with no ruling between them.",
            "bn": "এই যালিমরা কারা, তা নিয়ে ব্যাখ্যা ভিন্ন। তাবারী আয়াতের নিজের শব্দের বাইরে কারও নাম নেন না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর মানে মুনাফিকরা ইহুদিদের বন্ধু। মুয়াসসার মুনাফিক, ইহুদি ও অন্যদের একসঙ্গে উল্লেখ করে। তাফসীরকারদের পাঠে প্রথম বাক্যটি ছিল তাদের নিয়ে, যারা নবী ﷺ-কে নিজেদের খেয়ালখুশির দিকে ডাকছিল। এখানে আয়াতের নিজের শব্দ আরও প্রশস্ত, শুধু আয-যালিমীন। ব্যাখ্যাগুলো যেমন আছে তেমনই রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          },
          {
            "en": "Ibn Kathir asks the question the clause leaves hanging: what will their alliance with one another avail them? His answer is that it adds nothing to them but loss, ruin and destruction. The English abridgement of his tafsir puts it as all they will earn from their protecting friends is more loss. So the second clause completes the first. The people calling the Prophet ﷺ to their desires could not shield him from Allah, and the wider company of wrongdoers, for all their mutual support, cannot shield one another either.",
            "bn": "বাক্যটি যে প্রশ্ন ঝুলিয়ে রাখে, ইবন কাসীর তা তোলেন: একে অপরের সঙ্গে তাদের এই বন্ধুত্ব তাদের কী কাজে আসবে? তাঁর জবাব, এতে ক্ষতি, বরবাদি আর ধ্বংস ছাড়া তাদের আর কিছুই বাড়ে না। তাঁর তাফসীরের ইংরেজি সংক্ষেপও একই কথা বলে, বন্ধুদের কাছ থেকে তারা শুধু আরও ক্ষতিই কামাবে। এভাবে দ্বিতীয় বাক্য প্রথমটিকে পূর্ণ করে। যারা নবী ﷺ-কে খেয়ালখুশির দিকে ডাকছিল, তারা তাঁকে আল্লাহর হাত থেকে রক্ষা করতে পারত না। আর যালিমদের বড় দলটিও, পরস্পরকে যত মদদই দিক, নিজেরা নিজেদের রক্ষা করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Wali, Many Awliya'",
          "bn": "এক অভিভাবক, বহু বন্ধু"
        },
        "p": [
          {
            "en": "Wallahu waliyyu al-muttaqin: and Allah is the ally of the muttaqin. The wording sets a singular against a plural. The wrongdoers have awliya', many of them, and the clause before has shown what that crowd is worth. The muttaqin have one wali, and nothing is added after the word. At-Tabari draws the meaning from the root itself: Allah yali, takes charge of, whoever is mindful of Him, by sufficing him and by defending him against whoever means him harm. Taking charge, sufficing and defending are held together in his reading of the one word.",
            "bn": "ওয়াল্লাহু ওয়ালিয়্যুল মুত্তাকীন: আর আল্লাহ মুত্তাকীদের অভিভাবক। শব্দের গড়নে একবচন দাঁড়িয়ে আছে বহুবচনের মুখোমুখি। যালিমদের আওলিয়া অনেক, আর সেই ভিড়ের দাম কত, আগের বাক্য তা দেখিয়ে দিয়েছে। মুত্তাকীদের ওয়ালি একজন, আর শব্দটির পরে কিছু জুড়ে দেওয়া হয়নি। তাবারী অর্থটা বের করেন শব্দের ধাতু থেকেই। যে তাঁকে ভয় করে চলে, আল্লাহ তার দায়িত্ব নেন। তার জন্য যথেষ্ট হয়ে যান, আর যে তার অনিষ্ট চায় তার হাত থেকে তাকে রক্ষা করেন। দায়িত্ব নেওয়া, যথেষ্ট হওয়া আর রক্ষা করা, তাঁর পাঠে তিনটিই এক শব্দে ধরা আছে।"
          },
          {
            "en": "Who counts as muttaqi is defined by deeds. At-Tabari: the one mindful of Him by fulfilling His obligations and avoiding disobedience to Him. The Muyassar uses almost the same words, and glosses wali as nasir, helper. Al-Qurtubi says the muttaqun here are those who guarded against shirk and sins, and gives wali as their helper and supporter. None of these makes Allah's protection a title one can claim for oneself or a group. It follows a practice, and the practice is described in terms anyone can check against their own week.",
            "bn": "মুত্তাকী কে, তা ঠিক হয় আমল দিয়ে। তাবারীর কথায়, যে আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করে চলে। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে, আর ওয়ালি-র অর্থ দেয় নাসির, অর্থাৎ সাহায্যকারী। কুরতুবী বলেন, এখানে মুত্তাকী তারা, যারা শিরক ও গুনাহ থেকে বেঁচে থেকেছে। তাঁর কাছে ওয়ালি মানে তাদের সাহায্যকারী ও সহায়। এর কোনোটিই আল্লাহর অভিভাবকত্বকে এমন উপাধি বানায় না, যা কেউ নিজের বা নিজের দলের নামে দাবি করতে পারে। এ আসে একটা জীবনচর্চার পিছু পিছু। আর সে চর্চার বর্ণনা এমন, যে কেউ নিজের গোটা সপ্তাহের সঙ্গে মিলিয়ে দেখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Out by Taqwa",
          "bn": "তাকওয়ার হাত ধরে আলোয়"
        },
        "p": [
          {
            "en": "Ibn Kathir and as-Sa'di both explain this walaya by what it does: He brings them out of the darknesses into the light. Ibn Kathir then completes the contrast. Those who disbelieve have false deities, at-taghut, as their allies, and these take them out of the light into the darknesses. He gives no reference, but his words are the words of 2:257, which opens: Allah is the ally of those who believe. A verse is being read through another passage. The many awliya' of this verse are paired there with allies who lead the other way.",
            "bn": "ইবন কাসীর ও সা'দী দুজনেই এই অভিভাবকত্বের ব্যাখ্যা দেন তার কাজ দিয়ে: তিনি তাদের অন্ধকার থেকে আলোর দিকে বের করে আনেন। ইবন কাসীর এরপর বৈপরীত্যটা পূর্ণ করেন। যারা কুফরি করে, তাদের অভিভাবক তাগূত, আর তারা তাদের আলো থেকে অন্ধকারের দিকে নিয়ে যায়। তিনি কোনো সূত্র উল্লেখ করেননি, কিন্তু তাঁর শব্দগুলো হুবহু ২:২৫৭ আয়াতের, যার শুরু: আল্লাহ মু'মিনদের অভিভাবক। এক আয়াতকে পড়া হচ্ছে আরেক আয়াতের আলোয়। এখানকার বহু আওলিয়ার জোড়া সেখানে সেই অভিভাবকেরা, যারা উল্টো দিকে নিয়ে যায়।"
          },
          {
            "en": "As-Sa'di ties the rescue to its cause: Allah brings them out by reason of their taqwa and their acting in obedience to Him. He adds a sentence on the first two clauses as well. It is not fitting, he says, addressing the Prophet ﷺ, for you to fall in with them and take them as allies, for you and they are mutabayinun, set apart from one another, while they are allies to each other. In his context the distance is between two things to follow, the revealed way and their desires. He is explaining 45:18 and 45:19, not drawing up a policy.",
            "bn": "সা'দী এই উদ্ধারকে তার কারণের সঙ্গে বেঁধে দেন: তাদের তাকওয়া আর আল্লাহর আনুগত্যে আমল করার কারণেই আল্লাহ তাদের বের করে আনেন। প্রথম দুই বাক্য নিয়েও তিনি একটি কথা যোগ করেন। নবী ﷺ-কে সম্বোধন করে তিনি বলেন, তাদের সঙ্গে সুর মেলানো আর তাদের বন্ধু বানানো তোমার শোভা পায় না। কারণ তুমি আর তারা মুতাবায়িন, একে অপর থেকে আলাদা, আর তারা নিজেরা একে অপরের বন্ধু। তাঁর প্রসঙ্গে এই দূরত্ব দুটি অনুসরণের মধ্যে: নাযিল হওয়া পথ, নাকি তাদের খেয়ালখুশি। তিনি ৪৫:১৮ ও ৪৫:১৯ আয়াতের ব্যাখ্যা দিচ্ছেন, কোনো নীতি রচনা করছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Folded Into Warning",
          "bn": "সতর্কবাণীর ভাঁজে সান্ত্বনা"
        },
        "p": [
          {
            "en": "At-Tabari closes his reading with what he takes Allah to be saying to His Prophet ﷺ through the verse. Be among the muttaqin, and Allah will suffice you against what these polytheists sought against you and plotted, for He is the ally of whoever is mindful of Him. Do not let the opposition of those who oppose His command weigh heavily on you, even if their numbers are many, for they will not harm you so long as Allah is your ally and your helper.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন এভাবে, আয়াতের মাধ্যমে আল্লাহ তাঁর নবী ﷺ-কে যা বলছেন বলে তিনি বোঝেন। তুমি মুত্তাকীদের একজন হয়ে থাকো। এই মুশরিকরা তোমার বিরুদ্ধে যা চেয়েছে আর যে চক্রান্ত করেছে, তার মোকাবিলায় আল্লাহই তোমার জন্য যথেষ্ট হবেন, কারণ যে তাঁকে ভয় করে চলে তিনি তার অভিভাবক। যারা তাঁর আদেশের বিরোধিতা করে, তাদের বিরোধিতা যেন তোমার কাছে ভারী মনে না হয়, তাদের সংখ্যা যত বেশিই হোক। আল্লাহ যতক্ষণ তোমার অভিভাবক ও সাহায্যকারী, ততক্ষণ তারা তোমার কোনো ক্ষতি করতে পারবে না।"
          },
          {
            "en": "Read that way, a verse that opened as a warning ends as comfort. The many who called him away could not avail him; the many who back one another cannot avail themselves; and against all their number stands the one wali. At-Tabari's phrase about numbers is the place to stop. Opposition does not become more dangerous by becoming larger, because its size was never what decided the outcome. For anyone who holds to what was revealed while outnumbered, that sentence carries over, on the verse's own condition of taqwa.",
            "bn": "এভাবে পড়লে যে আয়াত শুরু হয়েছিল সতর্কবাণী দিয়ে, তা শেষ হয় সান্ত্বনায়। যারা দলবেঁধে তাঁকে সরিয়ে নিতে ডাকছিল, তারা তাঁর কোনো কাজে আসত না। যারা একে অপরকে মদদ দেয়, তারা নিজেদেরও কাজে আসে না। আর তাদের সব সংখ্যার বিপরীতে দাঁড়িয়ে আছেন একজন অভিভাবক। সংখ্যা নিয়ে তাবারীর কথাটিতে একটু থামা দরকার। বিরোধিতা বড় হলেই বেশি বিপজ্জনক হয়ে যায় না, কারণ শেষ ফল কখনো তার আকারের উপর নির্ভর করেনি। সংখ্যায় কম হয়েও যে নাযিল হওয়া বাণী আঁকড়ে থাকে, তার বেলাতেও কথাটি খাটে, আয়াতের নিজের শর্ত তাকওয়া মেনে।"
          },
          {
            "en": "No tafsir read for this verse attaches a hadith to it, so none is quoted here. The next verse, 45:20, names the other side of the instruction: this is insight for people, and guidance and mercy for a people who are certain. The English abridgement of Ibn Kathir reads it as a reference to the Qur'an. What the Prophet ﷺ is told to follow in place of their desires is named there, and that verse's own reflection can take it further.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। পরের আয়াত, ৪৫:২০, নির্দেশের অন্য দিকটির নাম বলে দেয়: এ মানুষের জন্য অন্তর্দৃষ্টি, আর দৃঢ় বিশ্বাসী সম্প্রদায়ের জন্য হিদায়াত ও রহমত। ইবন কাসীরের ইংরেজি সংক্ষেপ একে কুরআনের কথা বলেই পড়ে। তাদের খেয়ালখুশির বদলে নবী ﷺ-কে কী অনুসরণ করতে বলা হচ্ছে, তার নাম সেখানেই আছে। সে আয়াতের নিজস্ব আলোচনা কথাটিকে আরও এগিয়ে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Label for Opponents",
          "bn": "প্রতিপক্ষের গায়ে তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes what it describes: people in the Prophet's ﷺ own time who called him to leave revelation for their desires, and the alliances the commentators name in their readings, the polytheists, or the hypocrites and the Jews of that time. It has no present-day political application. It licenses nothing against any living person or community, Jewish or otherwise, and it gives no one the word zalimin to pin on rivals, parties, neighbours or states.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। নবী ﷺ-এর নিজের যুগের কিছু মানুষ, যারা তাঁকে ওহী ছেড়ে নিজেদের খেয়ালখুশির দিকে ডাকছিল। আর তাফসীরকারেরা তাঁদের ব্যাখ্যায় যে জোটগুলোর নাম নেন, সে যুগের মুশরিক, কিংবা মুনাফিক ও ইহুদিরা। আজকের রাজনীতিতে এর কোনো প্রয়োগ নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিদ্বন্দ্বী, দল, প্রতিবেশী বা রাষ্ট্রের গায়ে যালিম শব্দটি সেঁটে দেওয়ার অধিকারও এ কাউকে দেয় না।"
          },
          {
            "en": "The commentators point its weight inward instead. Every one of them defines the muttaqi by what he does, keeping obligations and leaving sins, so the verse first asks which side of its own line the reader stands on. A practical reading is short. When I notice myself doing what a group wants rather than what I know to be right, the question is the verse's own: could they avail me anything before Allah? And when I hold to what is right alone, the last clause is open to me as well, on the one condition it names.",
            "bn": "তাফসীরকারেরা বরং আয়াতের ভার ঘুরিয়ে দেন ভেতরের দিকে। তাঁদের প্রত্যেকে মুত্তাকীর সংজ্ঞা দেন তার আমল দিয়ে: ফরজ আদায় আর গুনাহ বর্জন। তাই আয়াতটি প্রথমে জানতে চায়, পাঠক নিজে তার টানা রেখার কোন পাশে দাঁড়িয়ে। কাজের কথাটা সংক্ষিপ্ত। যা সঠিক বলে জানি তা না করে যখন দেখি কোনো দলের চাওয়া মতো চলছি, তখন প্রশ্নটা আয়াতেরই: আল্লাহর সামনে তারা কি আমার কোনো কাজে আসবে? আর সঠিক কথায় যখন একা দাঁড়িয়ে থাকি, তখন শেষ বাক্যটি আমার জন্যও খোলা, সেই একটি শর্তে যা আয়াত নিজেই বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "45:20": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After a Command",
          "bn": "এক আদেশের পর সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Hadha basa'iru li-n-nas, wa hudan wa rahmatun li-qawmin yuqinun: this is insight for people, and guidance and mercy for a people who are certain. In Arabic the verse is seven words. It has one subject, the pointing word hadha, this, and three things said of it: basa'ir, insights; huda, guidance; and rahma, mercy. On its surface it also names two sets of recipients: an-nas, people at large, and a narrower qawm, a people marked by certainty.",
            "bn": "হাযা বাসাইরু লিন্নাসি ওয়া হুদান ওয়া রাহমাতুন লিকাওমিন ইউকিনূন: এ হলো মানুষের জন্য অন্তর্দৃষ্টি, আর দৃঢ় বিশ্বাসী লোকদের জন্য হিদায়াত ও রহমত। আরবিতে আয়াতটি সাতটি শব্দের। উদ্দেশ্য একটাই, ইঙ্গিতবাচক শব্দ হাযা, অর্থাৎ এ। তার সম্পর্কে বলা হয়েছে তিনটি কথা: বাসাইর, অন্তর্দৃষ্টিসমূহ; হুদা, হিদায়াত; আর রাহমা, রহমত। বাহ্যিক গঠনে প্রাপকও দুই দল। একদিকে আন-নাস, সাধারণভাবে সব মানুষ। অন্যদিকে একটি সরু দল, এমন এক কওম যাদের পরিচয় ইয়াকীন।"
          },
          {
            "en": "The verse comes straight after a command and its reason. In 45:18 the Prophet ﷺ is told that he has been set on a shari'a, a way, of the matter, and is to follow it and not the desires of those who do not know. 45:19 gives the reason and ends on Allah as the ally of the muttaqin; that verse has its own article. Here the attention moves from the one commanded to what he was given, and the commentators first settle which this is meant.",
            "bn": "আয়াতটি এসেছে একটি আদেশ আর তার কারণের ঠিক পরে। ৪৫:১৮ আয়াতে নবী ﷺ-কে বলা হয়েছে, তাঁকে দ্বীনের এক শরীয়তের উপর দাঁড় করানো হয়েছে। তিনি তা-ই মেনে চলবেন, যারা জানে না তাদের খেয়ালখুশি নয়। ৪৫:১৯ আয়াত সে আদেশের কারণ বলে, আর শেষ হয় এ কথায় যে আল্লাহ মুত্তাকীদের অভিভাবক। সে আয়াতের আলাদা প্রবন্ধ আছে। এখানে দৃষ্টি সরে যায় যাঁকে আদেশ দেওয়া হলো তাঁর থেকে, তাঁকে যা দেওয়া হলো তার দিকে। তাই তাফসীরকারেরা প্রথমেই ঠিক করেন, এ বলতে কোনটি বোঝানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "This, Meaning the Book",
          "bn": "এ মানে এই কিতাব"
        },
        "p": [
          {
            "en": "Every commentator consulted reads hadha as the Qur'an. Ibn Kathir says it in two words, ya'ni al-Qur'an, he means the Qur'an, and his English abridgement adds that the phrase is in reference to the Qur'an. Al-Baghawi says the same, and as-Sa'di fills it out as the noble Qur'an and the wise Reminder. At-Tabari is the most specific: this Book which We sent down to you, O Muhammad. The Muyassar keeps nearly his wording, and at-Tabari reports Ibn Zayd answering with one word: the Qur'an.",
            "bn": "যতজন তাফসীরকারের লেখা দেখা হয়েছে, সবাই হাযা বলতে কুরআন বুঝেছেন। ইবন কাসীর দুটি শব্দেই সেরে নেন: ইয়া'নিল কুরআন, অর্থাৎ কুরআন। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণও যোগ করে, কথাটি কুরআনকে লক্ষ্য করে। বাগাভীও তা-ই বলেন। সা'দী একে একটু বিস্তার করেন: সম্মানিত কুরআন আর প্রজ্ঞাময় যিকর। তাবারী সবচেয়ে নির্দিষ্ট: হে মুহাম্মাদ, এ সেই কিতাব যা আমি তোমার উপর নাযিল করেছি। মুয়াসসার প্রায় তাঁরই ভাষা রেখেছে। আর তাবারী ইবন যায়দ থেকে বর্ণনা করেন, তিনি একটিমাত্র শব্দে জবাব দিয়েছিলেন: কুরআন।"
          },
          {
            "en": "Al-Qurtubi adds the grammar and a variant. Hadha basa'ir, he says, is ibtida' wa khabar, a subject and its predicate: this which I sent down to you is proofs and evidences. Anyone can see that the pointing word is singular and the predicate plural, so that one Book is called many insights. Al-Qurtubi then notes, naming no reader, that it was also read hadhihi basa'ir, these are insights, which he explains as these verses. The text as commonly recited has hadha; the variant is only recorded here.",
            "bn": "কুরতুবী যোগ করেন ব্যাকরণ আর একটি ভিন্ন কিরাআত। তিনি বলেন, হাযা বাসাইর হলো ইবতিদা ও খবর, উদ্দেশ্য আর বিধেয়: আমি তোমার উপর যা নাযিল করেছি তা প্রমাণ ও দলিল। যে কেউ দেখতে পান, ইঙ্গিতবাচক শব্দটি একবচন আর বিধেয় বহুবচন। একটি কিতাবকে বলা হচ্ছে বহু অন্তর্দৃষ্টি। এরপর কুরতুবী কোনো কারীর নাম না বলে জানান, একে হাযিহি বাসাইরও পড়া হয়েছে, অর্থাৎ এগুলো অন্তর্দৃষ্টি। তাঁর ব্যাখ্যায় এগুলো মানে এই আয়াতগুলো। সাধারণত যে পাঠ তিলাওয়াত হয় তাতে আছে হাযা। ভিন্ন পাঠটির শুধু উল্লেখ রইল এখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing Truth Apart From Falsehood",
          "bn": "হক থেকে বাতিল আলাদা করে দেখা"
        },
        "p": [
          {
            "en": "Basa'ir is the plural of basira, and at-Tabari says so in those words. He explains it by what it lets people do: yubsiruna bihi al-haqq min al-batil, by it they see the truth apart from falsehood, and by it they know sabil ar-rashad, the way of right guidance. His verb yubsiruna, they see, comes from the same root as basa'ir. The Muyassar repeats both clauses. On this gloss the Qur'an is less a thing to be looked at than the light by which people see.",
            "bn": "বাসাইর হলো বাসীরা শব্দের বহুবচন, তাবারী ঠিক এ কথাই বলেন। শব্দটি মানুষকে কী করতে দেয়, তা দিয়েই তিনি এর ব্যাখ্যা করেন: ইউবসিরূনা বিহিল হাক্কা মিনাল বাতিল। এর দ্বারা তারা হককে বাতিল থেকে আলাদা করে দেখে। আর এর দ্বারা চেনে সাবীলুর রাশাদ, সঠিক দিশার পথ। তাঁর ক্রিয়াপদ ইউবসিরূন, তারা দেখে, এসেছে বাসাইরের ধাতু থেকেই। মুয়াসসার দুটি অংশই হুবহু রেখেছে। এ ব্যাখ্যায় কুরআন শুধু তাকিয়ে দেখার জিনিস নয়। কুরআন সেই আলো, যার সাহায্যে মানুষ দেখে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi give the word a practical edge. Al-Baghawi calls the basa'ir ma'alim, landmarks, for people in the hudud and the ahkam, the limits and the rulings, by which they see. Al-Qurtubi uses the same phrase and puts two words before it: barahin wa dala'il, proofs and evidences. A landmark is what a traveller checks to know where he stands. In their reading the insights include knowing where the limits lie and what is required, not only knowing what is true.",
            "bn": "বাগাভী ও কুরতুবী শব্দটিকে বাস্তব জীবনের দিকে টানেন। বাগাভী বাসাইরকে বলেন মাআলিম, চিহ্ন বা নিশানা, যা মানুষকে হুদূদ ও আহকাম, মানে সীমারেখা আর বিধানের ব্যাপারে পথ দেখায়, আর এগুলোর সাহায্যে তারা দেখে। কুরতুবীও একই কথা বলেন, তবে আগে দুটি শব্দ জুড়ে দেন: বারাহীন ও দালাইল, প্রমাণ ও দলিল। পথিক নিজের অবস্থান বুঝতে যে নিশানা মিলিয়ে নেয়, মাআলিম তেমন জিনিস। তাঁদের ব্যাখ্যায় অন্তর্দৃষ্টি মানে শুধু কোনটা সত্য তা জানা নয়। সীমা কোথায়, আর কী করা জরুরি, সেটা জানাও এর ভেতরে পড়ে।"
          },
          {
            "en": "As-Sa'di widens it again. By the Qur'an, he says, tabsira, insight, comes to people fi jami' al-umur, in all matters. The glosses do not compete. At-Tabari and the Muyassar speak of telling truth from falsehood and finding the right way; al-Baghawi and al-Qurtubi of proofs and landmarks in law; as-Sa'di of insight in everything. Each commentator stresses a different part of the same seeing, and the plural basa'ir has room for all of them.",
            "bn": "সা'দী পরিধিটা আবার বড় করেন। তিনি বলেন, কুরআনের দ্বারা মানুষ তাবসিরা, অর্থাৎ অন্তর্দৃষ্টি পায় ফী জামী'ইল উমূর, সব বিষয়ে। ব্যাখ্যাগুলো একে অন্যের প্রতিদ্বন্দ্বী নয়। তাবারী ও মুয়াসসারের কথা হক আর বাতিল আলাদা করা আর সঠিক পথ চেনা নিয়ে। বাগাভী ও কুরতুবীর কথা বিধানের প্রমাণ ও নিশানা নিয়ে। সা'দীর কথা সব কিছুতে অন্তর্দৃষ্টি নিয়ে। একই দেখার ভিন্ন ভিন্ন দিকে প্রত্যেকে জোর দেন, আর বহুবচন বাসাইর শব্দে সবার জায়গা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Inside the Chest",
          "bn": "বুকের ভেতরের চোখ"
        },
        "p": [
          {
            "en": "At-Tabari closes his gloss with a report from Ibn Zayd, through Yunus and Ibn Wahb. On the words this is insight and guidance and mercy, Ibn Zayd said: the Qur'an. Then he said: all of this is only in the heart, and hearing and sight are in the heart. He recited 22:46, it is not the eyes that are blinded, but blinded are the hearts which are within the breasts, and added that this is not the sight of this world, nor its hearing.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন ইবন যায়দের একটি বর্ণনা দিয়ে, যা এসেছে ইউনুস ও ইবন ওয়াহবের সূত্রে। এ হলো অন্তর্দৃষ্টি, হিদায়াত ও রহমত, এই কথার ব্যাপারে ইবন যায়দ বলেন: কুরআন। তারপর বলেন, এর সবটাই কেবল অন্তরে। শোনা আর দেখাও অন্তরে। তিনি ২২:৪৬ আয়াত পাঠ করেন: চোখ অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের অন্তর। তারপর যোগ করেন, এ দুনিয়ার চোখের দেখা নয়, দুনিয়ার কানের শোনাও নয়।"
          },
          {
            "en": "His remark bears on what basa'ir means. The insight spoken of is not a matter of the eyes, which work for believer and denier alike. It is a seeing done in the heart, and a heart can be blind while the eyes are sound. Read with Ibn Zayd's words, that is one way to understand how the same recited verses can be insight to one listener and pass another by. The Qur'an uses the same root in 6:104: insights have come from your Lord, so whoever sees does so for himself, and whoever is blind, it is against himself.",
            "bn": "বাসাইর শব্দের অর্থ বোঝায় তাঁর কথাটি কাজে লাগে। এখানে যে অন্তর্দৃষ্টির কথা, তা চোখের ব্যাপার নয়। চোখ তো মু'মিন আর অস্বীকারকারী দুজনেরই সমান কাজ করে। এ দেখা ঘটে অন্তরে, আর চোখ ভালো থাকলেও অন্তর অন্ধ হতে পারে। ইবন যায়দের কথার আলোয় বোঝা যায়, একই তিলাওয়াত কেন এক শ্রোতার কাছে অন্তর্দৃষ্টি হয়ে ওঠে আর আরেকজনকে ছুঁয়েও যায় না। এটা বোঝার একটি পথ মাত্র। ৬:১০৪ আয়াতে কুরআন একই ধাতু ব্যবহার করেছে: তোমাদের রবের কাছ থেকে অন্তর্দৃষ্টি এসেছে। যে দেখবে, নিজের জন্যই দেখবে। আর যে অন্ধ থাকবে, তার দায় তার নিজের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "All People, Then the Certain",
          "bn": "সব মানুষ, তারপর বিশ্বাসীরা"
        },
        "p": [
          {
            "en": "Why does the circle narrow from people to a people who are certain? At-Tabari explains it as a singling out. Allah, he says, singled out the certain as those for whom it is insight, guidance and mercy, because they are the ones who benefited from it, unlike those of the people of kufr who denied it, for whom it was 'aman, blindness, and grief. His sentence includes basa'ir among what the certain receive, so on his reading the narrowing is about who benefits, not about who is addressed.",
            "bn": "মানুষ থেকে বৃত্তটা কেন ছোট হয়ে দৃঢ় বিশ্বাসী লোকদের দিকে এলো? তাবারী একে দেখেন বিশেষভাবে বেছে নেওয়া হিসেবে। তিনি বলেন, আল্লাহ ইয়াকীনওয়ালাদের আলাদা করে উল্লেখ করেছেন, এ কিতাব তাদের জন্য অন্তর্দৃষ্টি, হিদায়াত ও রহমত। কারণ উপকার তারাই পেয়েছে। কুফরের লোকদের মধ্যে যারা একে অস্বীকার করেছিল, তারা পায়নি। তাদের জন্য তা ছিল আমা, অন্ধত্ব, আর দুঃখ। লক্ষ করুন, তাঁর বাক্যে বাসাইরও ইয়াকীনওয়ালাদের প্রাপ্তির তালিকায় আছে। তাই তাঁর ব্যাখ্যায় বৃত্ত ছোট হয়েছে কে উপকার পেল সেই হিসাবে, কাকে সম্বোধন করা হলো সেই হিসাবে নয়।"
          },
          {
            "en": "At-Tabari cites no verse for his last words, but they recall 41:44, where the Qur'an is guidance and healing for those who believe and blindness upon those who do not. As-Sa'di reads the two halves as two effects. Insight comes by the Qur'an to people in all matters, and through it the benefit reaches the believers, as guidance and mercy. He ends with the other side: by it the proof is established against whoever persists and is obstinate, man asarra wa 'anad.",
            "bn": "শেষ কথাগুলোর জন্য তাবারী কোনো আয়াতের উল্লেখ করেননি, তবে তা মনে করিয়ে দেয় ৪১:৪৪ আয়াতকে। সেখানে কুরআন মু'মিনদের জন্য হিদায়াত ও শিফা, আর যারা ঈমান আনে না তাদের জন্য অন্ধত্ব। সা'দী আয়াতের দুই অংশকে দেখেন দুটি ফল হিসেবে। কুরআনের দ্বারা সব বিষয়ে মানুষের অন্তর্দৃষ্টি তৈরি হয়। আর এর মাধ্যমেই মু'মিনদের কাছে উপকার পৌঁছায়, হিদায়াত ও রহমতের রূপে। শেষে তিনি অন্য দিকটাও বলেন: যে জেদ ধরে থাকে আর হঠকারিতা করে, মান আসাররা ওয়া আনাদ, তার বিরুদ্ধে এর দ্বারা প্রমাণ কায়েম হয়ে যায়।"
          },
          {
            "en": "So at-Tabari speaks of blindness and grief for the deniers, and as-Sa'di of a proof standing against the obstinate. Both are kept side by side, with neither preferred. Both commentators describe how a Book works on those who meet it, and they name the deniers by their stance toward it, not as any group of people living now. The verse describes what it describes and licenses nothing against any living person or community. What it hands the reader is a question about his own reading.",
            "bn": "অর্থাৎ তাবারী অস্বীকারকারীদের জন্য অন্ধত্ব আর দুঃখের কথা বলেন, আর সা'দী বলেন হঠকারীদের বিরুদ্ধে দাঁড়িয়ে থাকা প্রমাণের কথা। দুটি ব্যাখ্যাই পাশাপাশি রইল, কোনোটিকে প্রাধান্য দেওয়া হলো না। দুজনই বলছেন, একটি কিতাব যাদের কাছে পৌঁছায় তাদের উপর কীভাবে কাজ করে। অস্বীকারকারীদের তাঁরা চিনিয়েছেন কিতাবের প্রতি তাদের অবস্থান দিয়ে, আজকের কোনো দলের নাম দিয়ে নয়। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। পাঠকের হাতে এ আয়াত তুলে দেয় তার নিজের পড়া নিয়ে একটি প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain of a Sent-Down Book",
          "bn": "নাযিল হওয়া কিতাবে ইয়াকীন"
        },
        "p": [
          {
            "en": "Certain of what? The term itself is not explained again here; 45:4, which also ends li-qawmin yuqinun, has a section on it. For this verse at-Tabari gives the object of the certainty directly: certain of the truth of the soundness of this Qur'an, and that it is tanzil, a sending down, from Allah al-'Aziz al-Hakim, the Mighty, the Wise. The Muyassar uses the same words. Ibn Kathir's English abridgement renders the phrase as people who have faith with certainty.",
            "bn": "ইয়াকীন কোন বিষয়ে? শব্দটির ব্যাখ্যা এখানে আবার করা হচ্ছে না। ৪৫:৪ আয়াতও শেষ হয়েছে লিকাওমিন ইউকিনূন দিয়ে, আর সেখানে এ নিয়ে আলাদা অংশ আছে। এ আয়াতে তাবারী ইয়াকীনের বিষয়টি সরাসরি বলে দেন: এ কুরআন যে সত্য ও নির্ভুল, আর তা যে আল্লাহ আল-আযীয আল-হাকীম, মহাপরাক্রমশালী প্রজ্ঞাময়ের কাছ থেকে তানযীল, নাযিল হওয়া বাণী, সে বিষয়ে যাদের ইয়াকীন আছে। মুয়াসসারও একই শব্দ ব্যবহার করেছে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ কথাটির অনুবাদ করেছে: যারা দৃঢ় বিশ্বাসের সঙ্গে ঈমান রাখে।"
          },
          {
            "en": "At-Tabari's phrase is the surah's own opening. 45:2 reads: the sending down of the Book is from Allah, al-'Aziz, al-Hakim. In his gloss, then, the certain of this verse are those who hold that opening sentence to be true. As-Sa'di adds that the relation runs both ways. Those who are certain are guided by the Qur'an, and by it, he says, their faith and their certainty increase. On his account certainty is a condition for receiving the guidance and also one of its fruits.",
            "bn": "তাবারীর কথাটি আসলে সূরার নিজেরই শুরুর বাক্য। ৪৫:২ আয়াতে আছে: এ কিতাব নাযিল হয়েছে মহাপরাক্রমশালী প্রজ্ঞাময় আল্লাহর কাছ থেকে। তাঁর ব্যাখ্যায় তাই এ আয়াতের ইয়াকীনওয়ালা তারাই, যারা সূরার প্রথম কথাটিকে সত্য বলে মেনে নিয়েছে। সা'দী যোগ করেন, সম্পর্কটা দুই দিকেই চলে। ইয়াকীনওয়ালারা কুরআন থেকে হিদায়াত পায়। আবার তিনি বলেন, কুরআনের দ্বারা তাদের ঈমান আর ইয়াকীন বাড়ে। তাঁর ব্যাখ্যায় ইয়াকীন হিদায়াত পাওয়ার শর্তও, আবার হিদায়াতের একটি ফলও।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance Here, Mercy Where",
          "bn": "হিদায়াত এখানে, রহমত কোথায়"
        },
        "p": [
          {
            "en": "Wa hudan, and guidance. At-Tabari gives one word, rashad, right direction. Al-Qurtubi gives rushd and adds a destination: a road that leads to the Garden for whoever takes it, li-man akhadha bihi. As-Sa'di says where the guidance reaches: the certain are guided by it to the straight path in the usul of the religion and its furu', its roots and its branches. Al-Qurtubi's condition is worth noticing. Guidance is described as a road, and a road brings only those who walk it.",
            "bn": "ওয়া হুদান, আর হিদায়াত। তাবারী একটি শব্দেই বলেন: রাশাদ, সঠিক দিশা। কুরতুবী বলেন রুশদ, আর সঙ্গে একটি গন্তব্য জুড়ে দেন: এমন পথ, যা জান্নাতে পৌঁছে দেয় তাকে, যে তা ধরে, লিমান আখাযা বিহি। সা'দী বলেন হিদায়াত কতদূর পৌঁছায়: ইয়াকীনওয়ালারা এর দ্বারা সিরাতুল মুস্তাকীমের দিশা পায়, দ্বীনের উসূল আর ফুরূ' দুটোতেই, মানে মূল আর শাখা উভয় ক্ষেত্রে। কুরতুবীর শর্তটা খেয়াল করার মতো। হিদায়াতকে বলা হয়েছে পথ, আর পথ কেবল তাকেই গন্তব্যে নেয়, যে সে পথে চলে।"
          },
          {
            "en": "Wa rahmatun, and mercy. Here two commentators place the mercy differently. Al-Qurtubi says: mercy in the Hereafter, fi al-akhira, for a people who are certain. As-Sa'di describes the mercy as the good, the joy and the happiness that come by the Qur'an in this world and the next, wa hiya ar-rahma, and that is the mercy. One locates it after death; the other spreads it across both lives. They are reported here as they stand, and neither is preferred.",
            "bn": "ওয়া রাহমাতুন, আর রহমত। এখানে দুজন তাফসীরকার রহমতকে দুই জায়গায় রাখেন। কুরতুবী বলেন, রহমত আখিরাতে, ফিল আখিরাহ, ইয়াকীনওয়ালাদের জন্য। সা'দী রহমতের বর্ণনা দেন এভাবে: কুরআনের দ্বারা দুনিয়া ও আখিরাতে যে কল্যাণ, আনন্দ আর সৌভাগ্য আসে, ওয়া হিয়ার রাহমা, সেটাই রহমত। একজন রহমতকে রাখেন মৃত্যুর পরে। অন্যজন ছড়িয়ে দেন দুই জীবন জুড়ে। দুটি মতই যেমন আছে তেমন রইল, কোনোটিকে অগ্রাধিকার দেওয়া হলো না।"
          },
          {
            "en": "As-Sa'di then names what the Qur'an does inside the certain. By it their souls are purified, their minds grow, and their faith and certainty increase. His list moves from the self to the intellect to belief. On his account what the certain receive is not only a reward that waits; it is also a change in the one who reads, visible before any reward arrives. Al-Qurtubi's short gloss does not take up this side of the question. It names the Hereafter and stops there.",
            "bn": "এরপর সা'দী বলেন, ইয়াকীনওয়ালাদের ভেতরে কুরআন কী কাজ করে। এর দ্বারা তাদের নফস পবিত্র হয়, বুদ্ধি বাড়ে, ঈমান আর ইয়াকীন বৃদ্ধি পায়। তাঁর তালিকা নফস থেকে বুদ্ধিতে, বুদ্ধি থেকে ঈমানে এগোয়। তাঁর ব্যাখ্যায় ইয়াকীনওয়ালারা যা পায়, তা শুধু অপেক্ষায় থাকা পুরস্কার নয়। পাঠকের ভেতরেও একটা বদল আসে, আর পুরস্কার আসার আগেই তা দেখা যায়। কুরতুবীর সংক্ষিপ্ত ব্যাখ্যা প্রশ্নের এ দিকটা নিয়ে কিছু বলে না। আখিরাতের নাম বলে সেখানেই থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Phrase Heard Twice Before",
          "bn": "আগেও দুবার শোনা কথা"
        },
        "p": [
          {
            "en": "The phrase is not unique to this verse. In 7:203 the Prophet ﷺ is told to say, when they ask for a sign: this is basa'ir from your Lord, and guidance and mercy for a people who believe. In 28:43 the Book given to Musa (AS) is called basa'ir for people, and guidance and mercy, that they might be reminded. The same three nouns describe the Torah there and the Qur'an here. The commentaries fetched for this verse do not draw the line; the text itself does.",
            "bn": "এ বাক্যাংশ শুধু এ আয়াতেই নেই। ৭:২০৩ আয়াতে লোকেরা যখন নিদর্শন চায়, তখন নবী ﷺ-কে বলতে বলা হয়েছে: এ তোমাদের রবের কাছ থেকে বাসাইর, আর ঈমানদার লোকদের জন্য হিদায়াত ও রহমত। ২৮:৪৩ আয়াতে মূসা (আঃ)-কে দেওয়া কিতাবকে বলা হয়েছে মানুষের জন্য বাসাইর, হিদায়াত ও রহমত, যাতে তারা উপদেশ নেয়। একই তিনটি শব্দে সেখানে তাওরাতের বর্ণনা, আর এখানে কুরআনের। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এ মিল দেখায়নি। মিলটা কুরআনের পাঠেই চোখে পড়ে।"
          },
          {
            "en": "The endings differ, and anyone can see it: yu'minun in 7:203, yatadhakkarun in 28:43, yuqinun here. Why each passage closes the phrase as it does, these sources do not say, so the question is left open. Nor does any tafsir consulted attach a hadith or an occasion of revelation to this verse. Ma'arif al-Qur'an, whose comment covers 45:18 to 45:20, discusses only the status of earlier shari'as, which belongs to 45:18. What the commentaries give here is a set of short glosses, reported as given.",
            "bn": "শেষ শব্দগুলো আলাদা, তা যে কেউ দেখতে পান। ৭:২০৩ আয়াতে ইউ'মিনূন, ২৮:৪৩ আয়াতে ইয়াতাযাক্কারূন, আর এখানে ইউকিনূন। প্রতিটি জায়গায় বাক্যাংশটি কেন এভাবে শেষ হলো, এই সূত্রগুলো তা বলে না, তাই প্রশ্নটা খোলাই রইল। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। মাআরিফুল কুরআনের আলোচনা ৪৫:১৮ থেকে ৪৫:২০ পর্যন্ত একসঙ্গে, কিন্তু তাতে আছে শুধু আগের শরীয়তগুলোর বিধানগত অবস্থান, যা ৪৫:১৮ আয়াতের বিষয়। এখানে তাফসীরগুলো দিয়েছে কয়েকটি সংক্ষিপ্ত ব্যাখ্যা, সেগুলো যেমন আছে তেমনই তুলে ধরা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading as One Who Looks",
          "bn": "দেখতে চাওয়া পাঠকের পড়া"
        },
        "p": [
          {
            "en": "The verse makes a claim about a Book and leaves the reader to find his place in it. Insight is offered to all people. Guidance and mercy are named for those who are certain, and in at-Tabari's words, for those who benefited. Nothing in the wording suggests that the light runs short. What varies is the one receiving it. Ibn Zayd's remark puts the matter where it belongs: the seeing is done in the heart, so any question about a reading is a question about the heart that brings it.",
            "bn": "আয়াতটি একটি কিতাব সম্পর্কে একটি দাবি রাখে, আর পাঠককে ছেড়ে দেয় সেখানে নিজের জায়গা খুঁজে নিতে। অন্তর্দৃষ্টি সব মানুষের সামনে রাখা। হিদায়াত আর রহমতের কথা বলা হয়েছে ইয়াকীনওয়ালাদের জন্য, তাবারীর ভাষায় যারা উপকার নিয়েছে তাদের জন্য। শব্দগুলোতে এমন কিছু নেই, যা থেকে মনে হয় আলোর কমতি আছে। তফাত গ্রহণকারীর মধ্যে। ইবন যায়দের কথা বিষয়টাকে ঠিক জায়গায় রাখে: দেখা ঘটে অন্তরে। তাই কোনো পড়া নিয়ে প্রশ্ন আসলে সেই অন্তর নিয়ে প্রশ্ন, যা নিয়ে পাঠক পড়তে বসে।"
          },
          {
            "en": "That gives a practical test. After a reading, can I name something I now see as true or false that I did not see clearly before? Has a way of acting become plainer, a limit I had blurred or a duty I had let slide? As-Sa'di's list suggests a further check: is anything in me being purified, is my understanding growing, is my certainty firmer than it was? If those questions find answers, the verse's three nouns are at work. If not, the remedy is the same Book, read again, wanting to see.",
            "bn": "এ থেকে একটা বাস্তব পরীক্ষা পাওয়া যায়। পড়া শেষে আমি কি এমন কিছুর নাম বলতে পারি, যাকে আগে পরিষ্কার দেখিনি, অথচ এখন সত্য বা মিথ্যা বলে দেখছি? চলার কোনো পথ কি আরও স্পষ্ট হলো, যেমন এমন কোনো সীমা যা ঝাপসা করে ফেলেছিলাম, বা এমন কোনো দায়িত্ব যা ঢিলে দিয়েছিলাম? সা'দীর তালিকা আরেকটি যাচাইয়ের দিকে ইঙ্গিত করে: আমার ভেতরে কিছু কি পবিত্র হচ্ছে, বুঝ কি বাড়ছে, ইয়াকীন কি আগের চেয়ে মজবুত? এসব প্রশ্নের জবাব মিললে আয়াতের তিনটি শব্দ কাজ করছে। না মিললে ওষুধ সেই একই কিতাব, দেখার ইচ্ছা নিয়ে আবার পড়া।"
          }
        ]
      }
    ]
  },
  "45:21": {
    "sections": [
      {
        "h": {
          "en": "A Supposition Said Aloud",
          "bn": "মনের ধারণা মুখে আনা"
        },
        "p": [
          {
            "en": "Am hasiba alladhina ijtarahu s-sayyi'ati an naj'alahum ka-lladhina amanu wa 'amilu s-salihati sawa'an mahyahum wa mamatuhum, sa'a ma yahkumun: or do those who have committed evil deeds suppose that We will make them like those who believe and do righteous deeds, equal in their life and their death? Evil is what they judge. In Arabic the verse is seventeen words. It follows 45:20, where the Qur'an is called insight for people, and guidance and mercy for those who are certain.",
            "bn": "আম হাসিবাল্লাযীনাজ তারাহুস সায়্যিআতি আন নাজ'আলাহুম কাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি সাওয়াআম মাহইয়াহুম ওয়া মামাতুহুম, সাআ মা ইয়াহকুমূন: যারা মন্দ কাজ কামাই করেছে তারা কি ভেবেছে, আমি তাদেরকে ঈমানদার ও সৎকর্মশীলদের মতো করে দেব, তাদের জীবন ও মরণ হবে সমান? কত মন্দ তাদের এ ফয়সালা! আরবিতে আয়াতটি সতেরো শব্দের। এর ঠিক আগে ৪৫:২০, যেখানে কুরআনকে বলা হয়েছে মানুষের জন্য অন্তর্দৃষ্টি, আর নিশ্চিত বিশ্বাসীদের জন্য হিদায়াত ও রহমত।"
          },
          {
            "en": "A close question stands in 38:28: or should We treat those who believe and do righteous deeds like the corrupters in the land? The reflection there follows its wording. Set side by side, the two begin in different places. In 38:28 the first verb is Allah's own, shall We make. Here the first verb belongs to the people: do they suppose. So this verse first brings forward a thought about how things will turn out. It is spoken aloud, and then answered.",
            "bn": "৩৮:২৮ আয়াতে কাছাকাছি একটা প্রশ্ন আছে: আমি কি ঈমানদার ও সৎকর্মশীলদেরকে যমীনে ফাসাদকারীদের মতো করে দেব? সে আয়াতের আলোচনা ওখানেই আছে। দুটিকে পাশাপাশি রাখলে দেখা যায়, শুরুটা দুই জায়গা থেকে। ৩৮:২৮-এর প্রথম ক্রিয়া আল্লাহর নিজের: আমি কি করে দেব। এখানে প্রথম ক্রিয়াটি ওই মানুষদের: তারা কি ভেবেছে। তাই এ আয়াত সবার আগে সামনে আনে একটা ভাবনাকে, শেষটা কেমন হবে তা নিয়ে। সেটা মুখে উচ্চারণ করে, তারপর জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Am, a Question That Denies",
          "bn": "আম: যে প্রশ্ন নাকচ করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops at the opening word. Am hasiba, he says, is a question joined to something before it, and its sense is inkar, denial; the Arabs allow it with nothing to join to when it comes in the middle of an address. Some, he reports, supply unspoken words from 45:19: Allah is the ally of the God-fearing, so do the idolaters know that, or do they suppose that We make them equal? Others call it the detached am, whose hidden question denies the supposing itself.",
            "bn": "কুরতুবী থামেন একেবারে প্রথম শব্দে। তাঁর কথায়, আম হাসিবা আগের কথার সঙ্গে জোড়া একটি প্রশ্ন, আর এর অর্থ ইনকার, মানে নাকচ করা। কথার মাঝখানে এলে আরবরা আগে জোড়ার মতো কিছু না থাকলেও এমন প্রশ্ন ব্যবহার করে। তিনি জানান, কেউ কেউ এখানে ৪৫:১৯ থেকে কিছু না-বলা কথা ধরে নেন: আল্লাহ মুত্তাকীদের অভিভাবক, মুশরিকরা কি তা জানে, নাকি ভেবেছে আমি দুই দলকে সমান করব? অন্যরা বলেন, এটি বিচ্ছিন্ন আম। এর ভেতরে লুকানো প্রশ্নটি ওই ভাবনাকেই নাকচ করে।"
          },
          {
            "en": "At-Tabari writes the denial out. Kalla, he says, no: Allah was never going to do that. He has set the two parties apart, and placed the party of faith in the Garden and the party of disbelief in the blazing Fire. Ibn Kathir puts the answer before the verse. Believers and disbelievers are not equal, he begins, and he quotes 59:20: not equal are the companions of the Fire and the companions of the Garden; the companions of the Garden are the ones who succeed.",
            "bn": "নাকচের কথাটা তাবারী খুলে লেখেন। কাল্লা, তিনি বলেন, কখনোই না: আল্লাহ এমন করার নন। তিনি দুই দলকে আলাদা করে দিয়েছেন, ঈমানের দলকে রেখেছেন জান্নাতে আর কুফরের দলকে জ্বলন্ত আগুনে। ইবন কাসীর জবাবটা আনেন আয়াতেরও আগে। মুমিন আর কাফির সমান নয়, এই বলে তিনি শুরু করেন, তারপর ৫৯:২০ উদ্ধৃত করেন: জাহান্নামের অধিবাসী আর জান্নাতের অধিবাসী সমান নয়, জান্নাতের অধিবাসীরাই সফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Evil Gathered by the Limbs",
          "bn": "অঙ্গপ্রত্যঙ্গের মন্দ কামাই"
        },
        "p": [
          {
            "en": "The verb for committing is ijtarahu. Al-Qurtubi explains ijtirah as iktisab, acquiring, and says that the jawarih, the limbs, are named from it. Ibn Kathir glosses it: they did them and earned them. Al-Baghawi and al-Muyassar also say earned. In this form the verb occurs nowhere else in the Qur'an. Its simpler form is in 6:60, what you earned by day, and the reflection there gives at-Tabari's account of the root. The word pictures evil as something a person went out and collected.",
            "bn": "কাজ করা বোঝাতে এখানে এসেছে ইজতারাহূ। কুরতুবী বলেন, ইজতিরাহ মানে ইকতিসাব, কামাই করা, আর জাওয়ারিহ, মানে অঙ্গপ্রত্যঙ্গ, নামটা এসেছে এখান থেকেই। ইবন কাসীরের ব্যাখ্যা: তারা সেগুলো করেছে ও কামিয়েছে। বাগাভী ও মুয়াসসারও কামাইয়ের কথাই বলেন। ক্রিয়াটির এই রূপ কুরআনে আর কোথাও নেই। এর সরল রূপ আছে ৬:৬০ আয়াতে, দিনে তোমরা যা কামাই করো, আর ধাতুটি নিয়ে তাবারীর ব্যাখ্যা সেখানকার আলোচনায় আছে। শব্দটার ছবিতে মন্দ এমন জিনিস, যা মানুষ নিজে বেরিয়ে গিয়ে কুড়িয়ে এনেছে।"
          },
          {
            "en": "Who are these people? At-Tabari and al-Muyassar join three things to their evil deeds: they denied Allah's messengers, went against their Lord's command and worshipped others besides Him. Al-Baghawi says they earned acts of disobedience and disbelief. As-Sa'di does not mention disbelief in his description. He speaks of evildoers who sin much and fall short in what they owe their Lord, and sets against them people who fulfil those rights, avoid what angers Him and keep choosing His pleasure over their own desire.",
            "bn": "এরা কারা? তাবারী ও মুয়াসসার মন্দ কাজের সঙ্গে আরও তিনটি কথা জোড়েন: এরা আল্লাহর রাসূলদের মিথ্যা বলেছে, রবের হুকুমের বিরোধিতা করেছে, আর তাঁকে ছাড়া অন্যের ইবাদত করেছে। বাগাভী বলেন, এরা কামাই করেছে নাফরমানি আর কুফর। সা'দী তাঁর বর্ণনায় কুফরের কথা তোলেন না। তিনি বলেন সেই মন্দকারীদের কথা, যারা অনেক গুনাহ করে আর রবের হক আদায়ে ত্রুটি করে। তাদের বিপরীতে রাখেন সেই মানুষদের, যারা রবের হক আদায় করে, তাঁর অসন্তুষ্টির কাজ থেকে দূরে থাকে, আর নিজের খেয়ালের চেয়ে তাঁর সন্তুষ্টিকে সব সময় আগে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Favoured Now, So Favoured Later",
          "bn": "এখানে ভালো, তাই ওখানেও ভালো"
        },
        "p": [
          {
            "en": "Two commentators attach an occasion. Al-Baghawi says the verse came down about a few of the idolaters of Makkah who told the believers: if what you say is true, we will surely be favoured over you in the Hereafter as we have been favoured over you in this world. Al-Qurtubi has something near it under the words it is said: some idolaters claimed they would be given better in the Hereafter than the believer. He sets beside it the speaker of 41:50, who expects the best from his Lord if he is ever returned to Him.",
            "bn": "দুজন তাফসীরকার নাযিলের উপলক্ষ উল্লেখ করেন। বাগাভী বলেন, আয়াতটি নাযিল হয়েছে মক্কার কয়েকজন মুশরিককে নিয়ে। তারা মুমিনদের বলেছিল: তোমাদের কথা যদি সত্যি হয়, তবে দুনিয়ায় যেমন আমরা তোমাদের চেয়ে বেশি পেয়েছি, আখিরাতেও তেমনি বেশি পাব। কুরতুবীর কাছেও কাছাকাছি একটা কথা আছে, বলা হয় শব্দ দিয়ে: কিছু মুশরিক দাবি করেছিল, আখিরাতে তাদের দেওয়া হবে মুমিনের চেয়ে ভালো জিনিস। এর পাশে তিনি রাখেন ৪১:৫০-এর সেই বক্তাকে, যে ভাবে রবের কাছে কখনো ফিরলেও তার জন্য ভালোটাই থাকবে।"
          },
          {
            "en": "Before that, al-Qurtubi gives names from al-Kalbi. The doers of evil are 'Utba and Shayba, the sons of Rabi'a, and al-Walid ibn 'Utba; the believers are 'Ali, Hamza and 'Ubayda ibn al-Harith (RA), who met them in combat on the day of Badr. As he relays it, this says whom the verse means, not when it came down. Neither commentator gives a chain or names a collection, and the reports differ. They are set down here as found.",
            "bn": "তার আগে কুরতুবী কালবী থেকে কয়েকটি নাম আনেন। মন্দকারীরা হলো রাবীআর দুই ছেলে উতবা ও শাইবা, আর ওয়ালীদ ইবন উতবা। ঈমানদাররা হলেন আলী, হামযা ও উবাইদা ইবনুল হারিস (রাঃ), যাঁরা বদরের দিন তাদের মুখোমুখি লড়েছিলেন। কুরতুবী যেভাবে কথাটা এনেছেন, তাতে বলা হয়েছে আয়াতটি কাদের বোঝায়, কখন নাযিল হয়েছে তা নয়। এসব বর্ণনার কোনো সনদ বা সংকলনের নাম দুজনের কেউই দেননি, আর বর্ণনাগুলোও পরস্পর আলাদা। যেমন পাওয়া গেছে, তেমনই এখানে রাখা হলো।"
          },
          {
            "en": "The claim in al-Baghawi's report has a logic many people still know: I am doing well, so I must be well regarded. Ma'arif al-Qur'an, commenting on 45:21 and 45:22 together, grants the first half. Wrongdoers often do live in comfort while obedient people struggle. What it draws from this is the opposite conclusion, that a full reckoning must still be ahead, and the reflection on 45:22 follows that argument. Ease in this life is no certificate.",
            "bn": "বাগাভীর বর্ণনায় যে দাবি, তার যুক্তিটা আজও অনেকের চেনা: আমি ভালো আছি, তার মানে আমার কদরও নিশ্চয়ই বেশি। মাআরিফুল কুরআন ৪৫:২১ ও ৪৫:২২ একসঙ্গে আলোচনা করে, আর প্রথম অর্ধেকটা মেনেও নেয়। অন্যায়কারীরা প্রায়ই আরামে থাকে, আর অনুগত মানুষেরা কষ্টে দিন কাটায়। কিন্তু এ থেকে তাফসীরটি টানে উল্টো সিদ্ধান্ত: পুরো হিসাব তাহলে এখনো সামনে। ৪৫:২২-এর আলোচনায় সে যুক্তি বিস্তারিত আছে। দুনিয়ার আরাম কারও মর্যাদার সনদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sawa'an and Sawa'un",
          "bn": "সাওয়াআন, সাওয়াউন: দুই পাঠ"
        },
        "p": [
          {
            "en": "The word for equal is recited in two ways. Sawa'an, the accusative printed above, is given by al-Baghawi to Hamza, al-Kisa'i, Hafs and Ya'qub; al-Qurtubi names Hamza, al-Kisa'i and al-A'mash for it, and says Abu 'Ubayd chose it. The others read sawa'un, the nominative. At-Tabari credits that to the general readers of Madinah and Basra and some of Kufa. His own judgement is that both are well-known readings, sound in meaning, and that whoever recites either is right.",
            "bn": "সমান শব্দটি দুইভাবে পড়া হয়। সাওয়াআন, শেষে যবর দিয়ে, যেমনটা উপরে আছে। বাগাভী এ পাঠ দেন হামযা, কিসাঈ, হাফস ও ইয়াকুবের নামে। কুরতুবী নাম করেন হামযা, কিসাঈ ও আ'মাশের, আর জানান আবু উবাইদ এটিই বেছে নিয়েছেন। বাকিরা পড়েন সাওয়াউন, শেষে পেশ দিয়ে। তাবারী এ পাঠের কথা বলেন মদীনা ও বসরার সাধারণ কারীদের আর কুফার কয়েকজনের নামে। তাঁর নিজের রায়: দুটিই সুপরিচিত পাঠ, দুটির অর্থই সঠিক, আর যে যেটিই পড়ুক, সে ঠিক পড়েছে।"
          },
          {
            "en": "With sawa'an, equality belongs to the thing supposed. Al-Baghawi spells it out: did they suppose that the life and death of the disbelievers would be like the life and death of the believers, equal? And he answers, kalla, no. On this reading nothing in the phrase states a fact about anyone's life or death. All of it sits inside the mistaken thought. At-Tabari notes that the nominative too can be made to carry this sense.",
            "bn": "সাওয়াআন পড়লে সমান হওয়ার কথাটা থাকে ওই ধারণার ভেতরেই। বাগাভী খুলে বলেন: তারা কি ভেবেছে, কাফিরদের জীবন ও মরণ মুমিনদের জীবন ও মরণের মতোই হবে, সমান সমান? তারপর নিজেই জবাব দেন: কাল্লা, কখনোই না। এ পাঠে বাক্যাংশটি কারও জীবন বা মরণ নিয়ে কোনো তথ্য জানায় না। জীবন, মরণ আর সমান শব্দটি, সবই ওই ভুল ভাবনার অংশ। তাবারী জানান, পেশ দিয়ে পড়লেও এ অর্থ নেওয়া যায়।"
          },
          {
            "en": "With sawa'un, a number of interpreters take the supposition to end at righteous deeds, and a new sentence to begin: equal are their life and their death. At-Tabari relays Mujahid's explanation: the believer is a believer in this world and the Hereafter, and the disbeliever a disbeliever in both. Each person's death then matches his own life. Al-Qurtubi first refers the phrase to the disbelievers alone, an evil life and a death like it, and then allows that it may cover both groups. Al-Baghawi refers it to both.",
            "bn": "সাওয়াউন পড়লে একদল ব্যাখ্যাকারের মতে ধারণার কথাটা শেষ হয় সৎকাজ পর্যন্ত এসে, তারপর শুরু হয় নতুন বাক্য: তাদের জীবন ও মরণ সমান। তাবারী এখানে মুজাহিদের ব্যাখ্যা আনেন: মুমিন দুনিয়া ও আখিরাত দুই জায়গাতেই মুমিন, আর কাফির দুই জায়গাতেই কাফির। তখন অর্থ দাঁড়ায়, প্রত্যেকের মরণ তার নিজের জীবনের সঙ্গে মেলে। কুরতুবী কথাটা প্রথমে নেন শুধু কাফিরদের নিয়ে: মন্দ জীবন, মরণও তেমন। তারপর বলেন, এতে দুই দলকেই ধরা যেতে পারে। বাগাভী দুই দলকেই ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Parted in Life, Parted After",
          "bn": "জীবনে আলাদা, পরেও আলাদা"
        },
        "p": [
          {
            "en": "At-Tabari records a comment from Qatada through his chain: \"By my life, the people parted in this world, and they parted at death, and so they differed in where they arrived\" (our translation). It follows the order of the verse, life and then death, and adds the destination. In his telling the separation begins while people are still living beside each other, and what comes later follows from it.",
            "bn": "তাবারী নিজের সনদে কাতাদার একটি কথা আনেন: 'আমার জীবনের কসম, মানুষগুলো দুনিয়ায় আলাদা হয়ে গেছে, মরণের সময়ও আলাদা হয়েছে, তাই তাদের গন্তব্যও হয়েছে ভিন্ন' (আমাদের অনুবাদ)। কথাটা আয়াতের ক্রম ধরেই এগোয়, আগে জীবন, পরে মরণ, তারপর তিনি জোড়েন গন্তব্য। তাঁর বর্ণনায় এই আলাদা হওয়া শুরু হয় তখনই, যখন মানুষ পাশাপাশি বেঁচে আছে। পরে যা আসে, তা এরই ফল।"
          },
          {
            "en": "The commentators place the difference with different weight. At-Tabari's paraphrase speaks of being made alike in the Hereafter. Ibn Kathir names both abodes: Allah does not make the righteous and the wicked equal, in the next home or here. As-Sa'di also speaks of both. Believers who do good have help, success, happiness and reward, sooner and later, each according to the measure of his good; the evildoers have anger, humiliation, punishment and misery in this world and the next.",
            "bn": "তফাতটা কোথায়, তা নিয়ে তাফসীরকারদের জোর একেক জায়গায়। তাবারীর ব্যাখ্যায় কথা হলো আখিরাতে সমান করে দেওয়া নিয়ে। ইবন কাসীর দুই ঘরের কথাই বলেন: আল্লাহ নেককার আর পাপাচারীকে পরকালের ঘরেও সমান করেন না, এ ঘরেও না। সা'দীও দুটোর কথাই বলেন। সৎকর্মশীল ঈমানদারদের জন্য আছে সাহায্য, সফলতা, সুখ আর সওয়াব, এখনো, পরেও, যার যার নেকির পরিমাণ অনুযায়ী। আর মন্দকারীদের জন্য দুনিয়া ও আখিরাতে আছে গজব, লাঞ্ছনা, আযাব আর দুর্ভাগ্য।"
          },
          {
            "en": "A reader may look around and ask where that difference is, since comfort is plainly shared out on other lines. At-Tabari, Ibn Kathir and as-Sa'di do not stop here to answer. Mujahid's explanation suggests one place to look: what a person is before Allah while he lives. Two people can share a street, a wage and an illness and still not be living the same life. That is this reflection's own inference from his words, not theirs.",
            "bn": "পাঠক চারপাশে তাকিয়ে জিজ্ঞেস করতে পারেন, সেই তফাতটা কোথায়? আরাম তো দেখা যায় অন্য হিসাবে ভাগ হচ্ছে। তাবারী, ইবন কাসীর বা সা'দী এখানে থেমে এর জবাব দেন না। মুজাহিদের ব্যাখ্যা থেকে খোঁজার একটা জায়গা মেলে: বেঁচে থাকতে মানুষটা আল্লাহর সামনে কী। দুজন একই গলিতে থাকতে পারে, একই বেতন পেতে পারে, একই রোগে ভুগতে পারে, তবু দুজনের জীবন এক নয়। এটা মুজাহিদের কথা থেকে এ আলোচনার নিজের অনুমান। তাবারী, ইবন কাসীর বা সা'দীর কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Misjudging the Most Just",
          "bn": "সবচেয়ে ন্যায়বানকে ভুল বোঝা"
        },
        "p": [
          {
            "en": "Sa'a ma yahkumun, evil is what they judge. The same words close 29:4, after another question that opens with am hasiba, and the reflection there shows a loose supposition hardening into a ruling. In 29:4 the evildoers suppose they can get ahead of Allah, so their error concerns His power. Here Ibn Kathir names a different target: evil is what they thought of Us and of Our justice, that We would make the righteous and the wicked equal.",
            "bn": "সাআ মা ইয়াহকুমূন, কত মন্দ তাদের এ ফয়সালা। হুবহু এই কথায় শেষ হয় ২৯:৪ আয়াতও। সেখানেও প্রশ্ন শুরু হয় আম হাসিবা দিয়ে, আর একটা আলগা ধারণা কীভাবে শক্ত রায় হয়ে ওঠে, তা সেখানকার আলোচনায় আছে। ২৯:৪-এ মন্দকারীরা ভাবে আল্লাহর নাগাল এড়িয়ে যাবে, তাই তাদের ভুলটা তাঁর ক্ষমতা নিয়ে। এখানে ইবন কাসীর অন্য জায়গা দেখান: আমার সম্পর্কে আর আমার ইনসাফ সম্পর্কে তারা কত মন্দ ধারণা করেছে যে, আমি নেককার আর পাপাচারীকে সমান করে দেব।"
          },
          {
            "en": "As-Sa'di says why the judgement is bad. It goes against the wisdom of the wisest of judges and the best of those who act justly; it contradicts sound minds and upright natures; and it opposes what the Books brought down and what the messengers told. The Qur'an puts the same challenge in 68:35 and 68:36, a link made here and not in these commentaries: shall We treat those who submit like the criminals? What is wrong with you? How do you judge?",
            "bn": "ফয়সালাটা কেন মন্দ, সা'দী তা বলেন। যিনি সব বিচারকের সেরা বিচারক, সব ন্যায়বানের সেরা ন্যায়বান, এ ফয়সালা তাঁর হিকমতের উল্টো। সুস্থ বিবেক আর সরল স্বভাবও একে মানে না। কিতাবগুলো যা নিয়ে এসেছে, রাসূলেরা যা জানিয়েছেন, এ তারও বিপরীত। একই প্রশ্ন কুরআন তোলে ৬৮:৩৫ ও ৬৮:৩৬ আয়াতে। এ যোগসূত্র এই আলোচনার, তাফসীরগুলোর নয়: আমি কি অনুগতদেরকে অপরাধীদের মতো করে দেব? তোমাদের কী হলো? কেমন ফয়সালা করো তোমরা?"
          }
        ]
      },
      {
        "h": {
          "en": "One Verse Until Morning",
          "bn": "এক আয়াতে ভোর"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both pass on a memory from Masruq. A man of Makkah pointed out to him the place where Tamim ad-Dari (RA) used to stand, and said he had seen him there one night until morning, or nearly morning, reciting one verse of Allah's Book, bowing, prostrating and weeping. The verse was this one. Ibn Kathir has the same from at-Tabarani, in shorter form: Tamim stood a night until morning repeating it. None of the three grades the report. It describes a Companion's own practice.",
            "bn": "মাসরূকের একটি স্মৃতি কুরতুবী ও বাগাভী দুজনেই আনেন। মক্কার এক লোক তাঁকে দেখিয়েছিল তামীম আদ-দারী (রাঃ) কোথায় দাঁড়াতেন। লোকটি বলেছিল, এক রাতে সে তাঁকে সেখানে দেখেছে ভোর পর্যন্ত, বা প্রায় ভোর পর্যন্ত। আল্লাহর কিতাবের একটিমাত্র আয়াত পড়ছেন, রুকু করছেন, সিজদা করছেন আর কাঁদছেন। আয়াতটি ছিল এটিই। ইবন কাসীর একই কথা আনেন তাবারানী থেকে, আরও সংক্ষেপে: তামীম এক রাতে ভোর পর্যন্ত দাঁড়িয়ে এ আয়াত বারবার পড়েছেন। তিনজনের কেউই বর্ণনাটির মান বলেননি। এটি একজন সাহাবীর নিজের আমলের বিবরণ।"
          },
          {
            "en": "Al-Qurtubi adds two more nights. Someone named Bashir stayed with ar-Rabi' ibn Khuthaym, who rose to pray, came to this verse, and did not get past it until morning, weeping hard. Ibrahim ibn al-Ash'ath often saw al-Fudayl ibn 'Iyad repeat this verse and its like from the beginning of the night to its end, and then say: \"Would that I knew! Which of the two groups are you from?\" (our translation). In the telling, he seems to be speaking to himself.",
            "bn": "কুরতুবী আরও দুটি রাতের কথা আনেন। বাশীর নামে একজন এক রাতে ছিলেন রাবী' ইবন খুসাইমের কাছে। রাবী' নামাজে দাঁড়ালেন, এ আয়াতে এসে পৌঁছালেন, তারপর অঝোরে কাঁদতে কাঁদতে ভোর পর্যন্ত আর এটি পেরোতে পারলেন না। ইবরাহীম ইবনুল আশআস প্রায়ই দেখতেন, ফুদাইল ইবন ইয়াদ রাতের শুরু থেকে শেষ পর্যন্ত এ আয়াত আর এর মতো আয়াত বারবার পড়ছেন, তারপর বলছেন: 'হায়, যদি জানতাম! দুই দলের কোনটির তুমি?' (আমাদের অনুবাদ)। বর্ণনা পড়ে মনে হয়, প্রশ্নটা তিনি করছেন নিজেকেই।"
          },
          {
            "en": "Al-Qurtubi closes with a name the verse was given: mabkat al-'abidin, the weeping place of the worshippers, because, he says, it is muhkama, a verse firm and clear in meaning. Most of the commentators describe its evildoers as people who disbelieved. These worshippers believed, and still they stood before it as though the question were open for them. On a night spent with a single verse, the reflection on 5:118 has a report about the Prophet ﷺ himself.",
            "bn": "শেষে কুরতুবী জানান, আয়াতটির একটা নাম ছিল: মাবকাতুল আবিদীন, ইবাদতকারীদের কান্নার জায়গা। কারণ হিসেবে বলেন, এটি মুহকাম, অর্থাৎ এর অর্থ পাকা ও পরিষ্কার। বেশির ভাগ তাফসীরকার এ আয়াতের মন্দকারীদের বর্ণনা দেন কুফরকারী হিসেবে। এই ইবাদতকারীরা ছিলেন ঈমানদার, তবু তাঁরা এর সামনে এমনভাবে দাঁড়াতেন, যেন প্রশ্নটা তাঁদের জন্যও খোলা। একটিমাত্র আয়াত নিয়ে রাত কাটানোর কথা খোদ নবী ﷺ সম্পর্কেও বর্ণিত আছে, ৫:১১৮-এর আলোচনায় তা পাওয়া যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Oneself Alone",
          "bn": "প্রশ্নটা শুধু নিজেকে"
        },
        "p": [
          {
            "en": "That is also the limit of the verse in our hands. It describes people who do evil and suppose it will make no difference, and it licenses nothing against any living person or community. It gives no one leave to place a neighbour, a relative or a rival among them. On hadith, Ibn Kathir brings one report through Abu Dharr (RA) and himself calls it gharib, so it is only mentioned; the commentaries read here attach no sound hadith to the verse.",
            "bn": "আয়াতটি আমাদের হাতে কতদূর যায়, তার সীমাও এখানেই। এটি সেই মানুষদের বর্ণনা দেয়, যারা মন্দ কাজ করে আর ভাবে এতে কিছু আসে যায় না। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। প্রতিবেশী, আত্মীয় বা প্রতিপক্ষকে ওই দলে ফেলার অধিকারও কেউ পায় না। হাদীসের কথা বললে, ইবন কাসীর আবু যর (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন আর নিজেই তাকে গরীব বলেন, তাই শুধু উল্লেখ রইল। এখানে পড়া তাফসীরগুলো আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "What remains is al-Fudayl's question, and it can be asked in an ordinary week. Recite the verse once in a night prayer, slowly, and stay with it before moving on. Then take one thing your hands gathered that day which you would not want to be raised with, and begin to put it right: return it, apologise, stop. Take one good deed that seemed to make no difference, and do it again tomorrow. The verse says the difference is real.",
            "bn": "বাকি থাকে ফুদাইলের প্রশ্নটা, আর সাধারণ একটা সপ্তাহেও তা করা যায়। রাতের নামাজে একবার আয়াতটা ধীরে পড়ুন, সামনে এগোনোর আগে একটু থামুন। তারপর সেদিন নিজের হাতে কামানো এমন একটা জিনিস বেছে নিন, যা নিয়ে আপনি পুনরুত্থিত হতে চান না। সেটা শোধরানো শুরু করুন: ফিরিয়ে দিন, মাফ চান, থেমে যান। আর এমন একটা নেক আমল নিন, যেটাতে কিছু আসে যায় না বলে মনে হয়েছিল। কাল সেটা আবার করুন। আয়াত বলছে, তফাতটা সত্যি।"
          }
        ]
      }
    ]
  },
  "45:22": {
    "sections": [
      {
        "h": {
          "en": "An Answer to a Reckoning",
          "bn": "এক ভুল হিসাবের জবাব"
        },
        "p": [
          {
            "en": "Wa khalaqa Allahu as-samawati wal-arda bil-haqq, wa li-tujza kullu nafsin bima kasabat, wa hum la yuzlamun: and Allah created the heavens and the earth in truth, and so that every soul may be recompensed for what it has earned, and they will not be wronged. The verse follows 45:21 directly. That verse asks whether those who commit evil deeds think Allah will make them like those who believe and do righteous deeds, equal in their life and their death, and it closes: evil is what they judge.",
            "bn": "ওয়া খালাকাল্লাহুস সামাওয়াতি ওয়াল আরদা বিল-হাক্ক, ওয়া লিতুজযা কুল্লু নাফসিম বিমা কাসাবাত, ওয়া হুম লা য়ুযলামূন: আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন হক সহকারে, আর যাতে প্রত্যেক প্রাণকে তার উপার্জনের প্রতিদান দেওয়া হয়, আর তাদের উপর জুলুম করা হবে না। আয়াতটি এসেছে ঠিক ৪৫:২১-এর পরে। সেখানে প্রশ্ন ছিল: যারা মন্দ কাজ করে, তারা কি ভেবেছে আল্লাহ তাদেরকে ঈমানদার ও সৎকর্মশীলদের মতো বানিয়ে দেবেন, জীবনে ও মরণে সমান করে? সে আয়াতের শেষ কথা: কত মন্দ তাদের এ ফয়সালা!"
          },
          {
            "en": "At-Tabari ties the two verses together in so many words. Allah created the heavens and the earth for justice and truth, he says, and not for what these people ignorant of Allah reckoned: that He would make the one who committed evil deeds, disobeyed Him and went against His command like those who believe and do righteous deeds, in life and in death. Ma'arif al-Qur'an, commenting on 45:21 and 45:22 together, calls the second verse a complement to the same subject. Here 45:21 serves only to place the verse.",
            "bn": "দুই আয়াতকে তাবারী স্পষ্ট ভাষায় জুড়ে দেন। তাঁর কথায়, আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন ইনসাফ ও হকের জন্য। আল্লাহ সম্পর্কে অজ্ঞ এ লোকেরা যা ভেবেছিল, সেজন্য নয়। তারা ভেবেছিল, যে মন্দ কাজ করেছে, তাঁর নাফরমানি করেছে, তাঁর হুকুমের বিরোধিতা করেছে, তাকে তিনি জীবনে ও মরণে ঈমানদার সৎকর্মশীলদের মতো করে দেবেন। মাআরিফুল কুরআন ৪৫:২১ ও ৪৫:২২ একসঙ্গে আলোচনা করে বলে, দ্বিতীয় আয়াতটি একই বিষয়কে পূর্ণতা দেয়। এখানে ৪৫:২১ শুধু আয়াতটির জায়গা বোঝানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What Bil-Haqq Is Given",
          "bn": "বিল-হাক্ক শব্দের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators consulted for this verse gloss bil-haqq in more than one way. Ibn Kathir, in the Arabic, gives a single word: bil-'adl, with justice; the English abridgement renders it, meaning, in justice. At-Tabari pairs two words, justice and truth, and his gloss is worded with li, for: li'l-'adli wal-haqq, for justice and truth. The difference is in his paraphrase. He does not stop to comment on the preposition, and this article draws no rule from it.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোতে বিল-হাক্কের ব্যাখ্যা একরকম নয়। ইবন কাসীর আরবি মূলে একটিমাত্র শব্দে বলেন: বিল-আদল, অর্থাৎ ইনসাফের সঙ্গে। ইংরেজি সংক্ষিপ্ত সংস্করণেও আছে, মানে ইনসাফের সঙ্গে। তাবারী পাশাপাশি রাখেন দুটি শব্দ, ইনসাফ ও হক, আর তাঁর ভাষ্যে শব্দ দুটি আসে লি, অর্থাৎ 'জন্য', দিয়ে: লিল-আদলি ওয়াল-হাক্ক, ইনসাফ ও হকের জন্য। পার্থক্যটা কেবল তাঁর ভাষ্যের শব্দে। এই অব্যয় নিয়ে তিনি আলাদা কিছু বলেননি, আর এ লেখাও এ থেকে কোনো নিয়ম বের করছে না।"
          },
          {
            "en": "The Muyassar widens the gloss to three: Allah created the heavens and the earth with truth, justice and wisdom. Al-Qurtubi gives bil-amri'l-haqq, with the true matter, and adds nothing more on the phrase. As-Sa'di says with wisdom, al-hikmah, and joins a second aim to it at once: and so that He alone be worshipped, with no partner. Of the eight texts consulted, al-Baghawi's carries the verse alone with no comment, so he is not cited for any reading here.",
            "bn": "মুয়াসসার ব্যাখ্যাটা তিনটি শব্দে বিস্তৃত করে: আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন হক, ইনসাফ ও হিকমত সহকারে। কুরতুবী বলেন বিল-আমরিল হাক্ক, অর্থাৎ সত্য বিষয় সহকারে, এর বেশি কিছু যোগ করেননি। সা'দী বলেন হিকমত সহকারে, আর সঙ্গে সঙ্গেই আরেকটি লক্ষ্য জুড়ে দেন: যাতে শুধু তাঁরই ইবাদত হয়, তাঁর কোনো শরীক নেই। হাতে থাকা আটটি লেখার মধ্যে বাগাভীর লেখায় শুধু আয়াতটিই আছে, কোনো ব্যাখ্যা নেই। তাই কোনো অর্থের জন্য এখানে তাঁর নাম আনা হয়নি।"
          },
          {
            "en": "So the glosses fall on three words. Justice comes from Ibn Kathir, at-Tabari and the Muyassar; wisdom from the Muyassar and as-Sa'di; truth from at-Tabari, the Muyassar and al-Qurtubi's true matter. None of these texts argues against another, and several hold two or three of the words at once. They are not set out here as rival readings, and the article does not pick one. What each gives is a word for what the creation was made with, and each word is kept under its own name.",
            "bn": "তাহলে ব্যাখ্যাগুলো ঘোরে তিনটি শব্দের চারপাশে। ইনসাফের কথা বলেন ইবন কাসীর, তাবারী ও মুয়াসসার। হিকমতের কথা মুয়াসসার ও সা'দীর। হকের কথা তাবারী ও মুয়াসসারের, আর কুরতুবীর সত্য বিষয়ের মধ্যেও তা আছে। কোনো লেখা অন্যটির বিরুদ্ধে যুক্তি দেয়নি, কয়েকটিতে দুই-তিনটি শব্দ একসঙ্গেই আছে। তাই এগুলোকে পরস্পরবিরোধী মত হিসেবে সাজানো হয়নি, আর এ লেখা কোনো একটিকে বেছেও নেয়নি। প্রত্যেকে বলেছেন সৃষ্টি কী সহকারে হয়েছে, আর প্রত্যেকের শব্দ তাঁর নামেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Built for Oppression",
          "bn": "জুলুমের জন্য গড়া নয়"
        },
        "p": [
          {
            "en": "At-Tabari does not leave bil-haqq as a gloss; he turns it into an argument. To make the disobedient like the believer who did good, he says, would be the act of those who are not people of justice and fairness. Then he puts the point in Allah's voice, as he reads it: Allah did not create the heavens and the earth for wrong and oppression, li'z-zulmi wal-jawr, but We created them for truth and justice. The reckoning of 45:21 is answered by what the creation is for.",
            "bn": "তাবারী বিল-হাক্ককে শুধু শব্দার্থে রেখে দেননি, একে যুক্তিতে পরিণত করেছেন। তাঁর কথায়, নাফরমানকে সৎকর্মশীল ঈমানদারের সমান করে দেওয়া তাদেরই কাজ, যারা ইনসাফ আর ন্যায়ের লোক নয়। এরপর তিনি নিজের পাঠ অনুযায়ী কথাটা আল্লাহর জবানিতে বলেন: আল্লাহ আসমান ও যমীন জুলুম আর অত্যাচারের জন্য সৃষ্টি করেননি, লিয-যুলমি ওয়াল-জাওর। বরং আমি এগুলো সৃষ্টি করেছি হক ও ইনসাফের জন্য। ৪৫:২১-এর ভুল হিসাবের জবাব আসে সৃষ্টির উদ্দেশ্য থেকে।"
          },
          {
            "en": "He then names one thing that belongs to that truth: wa minal-haqqi an nukhalifa bayna hukmi'l-musi'i wal-muhsin, fil-'ajili wal-ajil. Part of the truth is that We make a difference between how the wrongdoer and the doer of good are dealt with, in the near term and the later. At-Tabari places the difference in both, the present and what comes after. He does not say in this passage what the difference in the near term consists of, so nothing is added to it here.",
            "bn": "তারপর তিনি সেই হকের একটি অংশের নাম বলেন: ওয়া মিনাল হাক্কি আন নুখালিফা বাইনা হুকমিল মুসীয়ি ওয়াল মুহসিন, ফিল-আজিলি ওয়াল-আজিল। অর্থাৎ হকের একটা অংশ এই যে, মন্দকারী আর সৎকর্মশীলের সঙ্গে আমার আচরণ এক হবে না, এখনও না, পরেও না। তাবারী পার্থক্যটা দুই জায়গাতেই রাখেন, এ দুনিয়ায় এবং পরের জীবনে। দুনিয়ার পার্থক্যটা কেমন, তা তিনি এ অংশে বলেননি। তাই এ লেখাও এর সঙ্গে কিছু যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Purpose Clause and Its And",
          "bn": "উদ্দেশ্য আর শুরুর ওয়া"
        },
        "p": [
          {
            "en": "Wa li-tujza kullu nafsin: and so that every soul may be recompensed. Al-Qurtubi glosses the opening as wa li-kay tujza, and in order that it be recompensed, and the Muyassar uses the same wa li-kay. Both read the li as stating a purpose. Both also say when the recompense falls. Al-Qurtubi adds, after bima kasabat, ay fil-akhirah: that is, in the Hereafter. The Muyassar says the soul is recompensed in the Hereafter for what it earned, of good or of evil.",
            "bn": "ওয়া লিতুজযা কুল্লু নাফসিন: আর যাতে প্রত্যেক প্রাণকে প্রতিদান দেওয়া হয়। কুরতুবী শুরুর অংশের ব্যাখ্যা দেন ওয়া লিকাই তুজযা, অর্থাৎ যেন প্রতিদান দেওয়া হয়। মুয়াসসারও একই ওয়া লিকাই ব্যবহার করে। দুজনেই লি-কে উদ্দেশ্য বোঝানোর শব্দ হিসেবে পড়েন। প্রতিদান কখন, সেটাও দুজনে বলেন। কুরতুবী বিমা কাসাবাতের পরে যোগ করেন, আই ফিল-আখিরাহ: অর্থাৎ আখিরাতে। মুয়াসসার বলে, প্রত্যেক প্রাণ ভালো-মন্দ যা উপার্জন করেছে, আখিরাতে তার প্রতিদান পাবে।"
          },
          {
            "en": "The clause opens with wa, and. A reader may ask what that and is joined to, since no other purpose is spoken before it. None of the commentaries consulted for this verse answers the question. They gloss the purpose and move on. As-Sa'di's paraphrase sets wisdom and the worship of Allah alone first and then says, after that He recompenses, but he offers this as a paraphrase, not as a note on the conjunction. This article leaves the grammar where the texts leave it.",
            "bn": "বাক্যাংশটি শুরু হয়েছে ওয়া দিয়ে, অর্থাৎ আর। পাঠকের মনে প্রশ্ন জাগতে পারে, এই 'আর' কীসের সঙ্গে জুড়েছে, কারণ এর আগে অন্য কোনো উদ্দেশ্যের কথা বলা নেই। এ আয়াতের যে তাফসীরগুলো হাতে আছে, তার কোনোটিই এর জবাব দেয়নি। সবাই উদ্দেশ্যটা ব্যাখ্যা করে সামনে এগিয়েছেন। সা'দীর ভাষ্যে আগে আসে হিকমত আর এক আল্লাহর ইবাদত, তারপর তিনি বলেন: এরপর তিনি প্রতিদান দেবেন। তবে এটা তাঁর ভাষ্য, ওয়া শব্দটি নিয়ে আলাদা মন্তব্য নয়। ব্যাকরণের প্রশ্নটা তাফসীরগুলো যেখানে রেখেছে, এ লেখাও সেখানেই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Paid What It Earned",
          "bn": "যার যা উপার্জন, তার তা-ই"
        },
        "p": [
          {
            "en": "Bima kasabat, for what it has earned. At-Tabari restates the clause as Allah rewarding every doer for what he did: the doer of good with good, al-muhsin bil-ihsan, and the wrongdoer with what he is due, bima huwa ahluh. The two halves are not worded alike. The good meets good, named as such, while the wrong is met with what it deserves. The Muyassar keeps the earning open on both sides: whatever a soul earned, of good or of evil.",
            "bn": "বিমা কাসাবাত: যা সে উপার্জন করেছে তার জন্য। তাবারী অংশটি নতুন করে বলেন এভাবে: আল্লাহ প্রত্যেক আমলকারীকে তার আমলের প্রতিদান দেবেন। সৎকর্মশীলকে দেবেন ভালো দিয়ে, আল-মুহসিনু বিল-ইহসান। আর মন্দকারীকে দেবেন তার যা প্রাপ্য, বিমা হুয়া আহলুহ। দুই অংশের শব্দ এক রকম নয়। ভালোর জবাব আসে নাম ধরে ভালো দিয়ে, আর মন্দের জবাব আসে তার প্রাপ্য দিয়ে। মুয়াসসার উপার্জনকে দুই দিকেই খোলা রাখে: প্রাণ যা উপার্জন করেছে, ভালো হোক বা মন্দ।"
          },
          {
            "en": "At-Tabari then rules out three things the recompense is not. It is not that We cheat the doer of good of the reward of his good deed; nor that We load onto him the crime of someone else and punish him for it; nor that We give the wrongdoer the reward of someone else's good and honour him for it. But it is that We recompense each for what his own hands earned. In his reading, nobody's deeds pass to anybody else's account.",
            "bn": "এরপর তাবারী তিনটি জিনিস বাদ দেন, প্রতিদান যা নয়। সৎকর্মশীলকে তার নেকির সওয়াব থেকে কম দেওয়া হবে না। অন্যের অপরাধ তার ঘাড়ে চাপিয়ে তাকে শাস্তিও দেওয়া হবে না। আবার মন্দকারীকে অন্যের নেকির সওয়াব দিয়ে সম্মানিতও করা হবে না। বরং প্রত্যেককে প্রতিদান দেওয়া হবে তার নিজের হাতের উপার্জন অনুযায়ী। তাবারীর পাঠে কারও আমল অন্য কারও হিসাবে চলে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "None of Them Wronged",
          "bn": "কারও প্রতি জুলুম হবে না"
        },
        "p": [
          {
            "en": "The verse closes on wa hum la yuzlamun, and they will not be wronged. At-Tabari and the Muyassar gloss it in nearly the same words: they will not be wronged in the recompense of their deeds, jaza'a a'malihim. Al-Qurtubi and Ibn Kathir, in the Arabic, repeat the words of the verse and add no gloss of their own. The verb is passive, and none of the texts consulted stops on that. The clause is read, in the two that explain it, as a statement about the recompense.",
            "bn": "আয়াতের শেষ কথা ওয়া হুম লা য়ুযলামূন: আর তাদের উপর জুলুম করা হবে না। তাবারী ও মুয়াসসার প্রায় একই শব্দে এর ব্যাখ্যা দেন: তাদের আমলের প্রতিদানে তাদের উপর জুলুম হবে না, জাযাআ আ'মালিহিম। কুরতুবী আর আরবি মূলের ইবন কাসীর আয়াতের শব্দগুলোই আবার বলেন, নিজেদের কোনো ব্যাখ্যা যোগ করেন না। ক্রিয়াটি কর্মবাচ্যে, তবে হাতে থাকা কোনো লেখা এ নিয়ে থামেনি। যে দুটি লেখা ব্যাখ্যা দিয়েছে, তাতে বাক্যটি প্রতিদান সম্পর্কে একটি ঘোষণা।"
          },
          {
            "en": "At-Tabari's three exclusions in the previous section are his own way of spelling out the same assurance: the doer of good is not cut short, and nobody carries a crime that is not his. Ma'arif al-Qur'an, closing its comment on this verse, says that the Day of Requital is necessary in order to wipe out wrong and injustice. Beyond what these texts say, this article adds no account of its own of how divine justice works. The verse's own words carry the assurance.",
            "bn": "আগের অংশে তাবারীর তিনটি না-বাচক কথা আসলে একই আশ্বাসকে খুলে বলার তাঁর নিজস্ব ধরন। সৎকর্মশীলকে কম দেওয়া হবে না, আর যে অপরাধ যার নয়, তা কেউ বহন করবে না। মাআরিফুল কুরআন এ আয়াতের আলোচনা শেষ করতে গিয়ে বলে, অন্যায় আর অবিচার মুছে ফেলার জন্যই প্রতিদান দিবস জরুরি। এসব লেখা যা বলেছে, তার বাইরে আল্লাহর ইনসাফ কীভাবে কাজ করে, সে বিষয়ে এ লেখা নিজের থেকে কোনো ব্যাখ্যা যোগ করছে না। আশ্বাসটা বহন করে আয়াতের নিজের শব্দই।"
          }
        ]
      },
      {
        "h": {
          "en": "A House of Deeds and Testing",
          "bn": "আমল ও পরীক্ষার ঘর"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads 45:21 and 45:22 as one argument. Its premise is that no one receives the full measure of reward or punishment for his deeds in this world. From that it concludes that there must be another world, the Hereafter and life after death, where people are recompensed fully, and it says that 45:22 complements this. The clause it quotes from our verse is wa li-tujza kullu nafsin bima kasabat wa hum la yuzlamun, the purpose and the assurance together.",
            "bn": "মাআরিফুল কুরআন ৪৫:২১ ও ৪৫:২২ দুটিকে একটি যুক্তি হিসেবে পড়ে। তার ভিত্তি হলো: দুনিয়ায় কেউ তার আমলের পুরো পুরস্কার বা পুরো শাস্তি পায় না। সেখান থেকে সে সিদ্ধান্ত টানে যে আরেকটি জগৎ থাকতেই হবে, আখিরাত ও মৃত্যুর পরের জীবন, যেখানে মানুষ পুরো প্রতিদান পাবে। আর বলে, ৪৫:২২ এ কথাকেই পূর্ণতা দেয়। আমাদের আয়াত থেকে সে উদ্ধৃত করে ওয়া লিতুজযা কুল্লু নাফসিম বিমা কাসাবাত ওয়া হুম লা য়ুযলামূন, অর্থাৎ উদ্দেশ্য ও আশ্বাস একসঙ্গে।"
          },
          {
            "en": "It then raises the obvious question, why people are not repaid in this world, and answers that repayment here would not fit the divine wisdom of creation: Allah made this world the domain of deeds and of test and trial, not the domain of requital. It ends, Allah knows best. Set beside at-Tabari, who places a difference between the wrongdoer and the doer of good both now and later, Ma'arif speaks of the full measure. These are two emphases, and neither text addresses the other.",
            "bn": "এরপর সে স্বাভাবিক প্রশ্নটা তোলে: মানুষকে দুনিয়াতেই প্রতিদান দেওয়া হয় না কেন? জবাব: তা সৃষ্টির ঐশী হিকমতের সঙ্গে মেলে না। আল্লাহ এ দুনিয়াকে বানিয়েছেন আমল আর পরীক্ষার ঘর, প্রতিদানের ঘর নয়। শেষে বলে, আল্লাহই ভালো জানেন। তাবারী মন্দকারী আর সৎকর্মশীলের পার্থক্য রাখেন এখনও এবং পরেও। মাআরিফ কথা বলে পুরো প্রতিদান নিয়ে। পাশাপাশি রাখলে দুটি আলাদা জোর দেওয়ার জায়গা দেখা যায়, আর কোনো লেখাই অন্যটির জবাব দেয়নি।"
          },
          {
            "en": "As-Sa'di adds a different question to the same span between creation and recompense. Allah created the heavens and the earth with wisdom and so that He alone be worshipped, he says; then, after that, He recompenses those He commanded to worship Him and on whom He bestowed favours, outward and inward. The question at the recompense, in his words: did they thank Allah and carry out what they were commanded, or did they deny, and so deserve the recompense of the ungrateful?",
            "bn": "সৃষ্টি আর প্রতিদানের মাঝের এ পরিসরে সা'দী আরেকটি প্রশ্ন যোগ করেন। তাঁর কথায়, আল্লাহ আসমান ও যমীন সৃষ্টি করেছেন হিকমত সহকারে, আর যাতে শুধু তাঁরই ইবাদত হয়। এরপর তিনি প্রতিদান দেবেন তাদের, যাদের তিনি ইবাদতের হুকুম দিয়েছেন আর প্রকাশ্য ও গোপন নিয়ামত দিয়েছেন। প্রতিদানের সময়ের প্রশ্নটা তাঁর ভাষায়: তারা কি আল্লাহর শুকরিয়া আদায় করেছে, যা হুকুম করা হয়েছিল তা পালন করেছে? নাকি অস্বীকার করেছে, আর তাই অকৃতজ্ঞের প্রতিদানের যোগ্য হয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict Handed to Readers",
          "bn": "পাঠকের হাতে কোনো রায় নেই"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The evildoers of 45:21, whose reckoning this verse answers, are a group the text describes: those who commit evil deeds and think they will be made equal with those who believe. The verse speaks only of what it names and licenses nothing against any living person or community. The recompense it names belongs to Allah, on the terms He states. It hands no reader a verdict on a neighbour, a rival or a people, and nobody is named by it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। ৪৫:২১-এর যে মন্দকারীদের ভুল হিসাবের জবাব এ আয়াত দিচ্ছে, তারা আয়াতে বর্ণিত একটি দল: যারা মন্দ কাজ করে আর ভাবে, তাদেরকে ঈমানদারদের সমান করা হবে। আয়াত শুধু তাদের বর্ণনাই দেয়। এ দিয়ে কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অধিকার কারও জন্মায় না। যে প্রতিদানের কথা এখানে, তা আল্লাহর হাতে, তাঁরই বলা শর্তে। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির ব্যাপারে এ আয়াত পাঠকের হাতে কোনো রায় তুলে দেয় না। এতে কারও নামও নেই।"
          },
          {
            "en": "None of the eight commentaries consulted for this verse attaches a hadith to it, so none is given here. Nor do they report an occasion of revelation for it; the verse is read in its place, after 45:21. The cross-references a reader might expect on creation in truth are not drawn here either, because none of these texts draws them on this verse. What remains is the verse itself, and the glosses the named commentators give.",
            "bn": "এ আয়াতের জন্য হাতে থাকা আটটি তাফসীরের কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস আনা হয়নি। নাজিলের কোনো উপলক্ষও তারা বর্ণনা করেনি। আয়াতটি পড়া হয়েছে তার জায়গায়, ৪৫:২১-এর পরে। হক সহকারে সৃষ্টি নিয়ে অন্য যে আয়াতগুলোর কথা পাঠকের মনে আসতে পারে, সেগুলোও এখানে টানা হয়নি, কারণ এসব তাফসীর এ আয়াতে সেগুলো টানেনি। বাকি থাকে আয়াতটি নিজে, আর নাম ধরে উল্লেখ করা তাফসীরকারদের ব্যাখ্যা।"
          },
          {
            "en": "The verse speaks of every soul, kullu nafsin, so the reader is inside it before anyone else. A practical way to hold it: at the end of a day, name one thing done that no one saw, and trust that it was not lost; name one thing done to someone else that you would not want to meet again, and set it right while it can still be set right. Then leave the accounts of others where the verse leaves them.",
            "bn": "আয়াতটি বলে প্রত্যেক প্রাণের কথা, কুল্লু নাফসিন। তাই অন্য কারও আগে পাঠক নিজেই এর ভেতরে আছেন। হাতে-কলমে ধরে রাখার একটা উপায়: দিনের শেষে এমন একটা কাজের কথা মনে করুন, যা কেউ দেখেনি, আর ভরসা রাখুন, সেটা হারিয়ে যায়নি। আরেকটা কাজের কথাও মনে করুন, যা আপনি কারও সঙ্গে করেছেন আর যার মুখোমুখি আবার হতে চাইবেন না। শোধরানোর সুযোগ থাকতে থাকতেই তা শুধরে নিন। আর অন্যদের হিসাব সেখানেই রেখে দিন, আয়াত যেখানে রেখেছে।"
          }
        ]
      }
    ]
  },
  "45:23": {
    "sections": [
      {
        "h": {
          "en": "A Known Phrase, Carried Further",
          "bn": "চেনা কথা, এবার আরও দূর"
        },
        "p": [
          {
            "en": "A-fa-ra'ayta mani ttakhadha ilahahu hawahu: have you seen him who has taken his desire as his god? The phrase stands almost word for word in 25:43, and the reflection on that verse covers its astonishment and its word order, with the god named before the desire. There the next question asks the Prophet ﷺ whether he would be a guardian over such a man. Here, in a verse of twenty-four Arabic words, the sentence goes on to tell what became of him.",
            "bn": "আফারাআইতা মানিত্তাখাযা ইলাহাহু হাওয়াহু: তুমি কি তাকে দেখেছ, যে নিজের খেয়ালখুশিকে ইলাহ বানিয়েছে? কথাটা প্রায় হুবহু আছে ২৫:৪৩ আয়াতে। প্রশ্নের ভেতরের বিস্ময় আর ইলাহ শব্দটা আগে আসার কথা সেই আয়াতের আলোচনায় বলা হয়েছে। সেখানে পরের প্রশ্নটা নবী ﷺ-কে: তুমি কি এমন লোকের জিম্মাদার হবে? এখানে চব্বিশ শব্দের আয়াতটি আরও এগিয়ে যায়, আর জানায় লোকটার শেষে কী হলো।"
          },
          {
            "en": "The surah has already warned about desire. In 45:18 the Prophet ﷺ is placed on an ordained way and told not to follow the desires, ahwa', of those who do not know. Five verses later comes a man whose desire has become his god. At-Tabari reads the opening as addressed to Muhammad ﷺ and the closing question, will you not be reminded, as addressed to the people.",
            "bn": "খেয়ালখুশি নিয়ে সূরাটি আগেও সাবধান করেছে। ৪৫:১৮ আয়াতে নবী ﷺ-কে দীনের নির্ধারিত পথের উপর রাখা হয়েছে, আর বলা হয়েছে, যারা জানে না তাদের খেয়ালখুশির, আহওয়া-র, পেছনে যেও না। পাঁচ আয়াত পরেই এল এমন একজন, যার খেয়ালখুশিই তার ইলাহ। তাবারীর মতে শুরুর প্রশ্নটা মুহাম্মাদ ﷺ-কে করা, আর শেষের প্রশ্ন, তোমরা কি উপদেশ নেবে না, সব মানুষকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Desire Gets to Decide",
          "bn": "খেয়ালখুশির হাতে সিদ্ধান্ত"
        },
        "p": [
          {
            "en": "At-Tabari reports that the commentators differed over the phrase. Some said that the man takes his religion from his desire: he wants nothing without going after it, because he does not believe in Allah, and he neither forbids what Allah forbade nor allows what He allowed. At-Tabari brings this from Qatada and from Ibn 'Abbas (RA), who called him the disbeliever who took up his religion with no guidance from Allah and no proof. Al-Baghawi and al-Qurtubi add the name of al-Hasan.",
            "bn": "তাবারী জানান, কথাটার অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। একদল বলেছেন, লোকটা তার দীন বানিয়েছে নিজের খেয়ালখুশি দিয়ে। যা-ই মন চায়, তা সে করেই ছাড়ে। কারণ সে আল্লাহর উপর ঈমান রাখে না, আল্লাহর হারামকে হারাম মানে না, হালালকেও হালাল মানে না। তাবারী এ মত আনেন কাতাদা আর ইবন আব্বাস (রাঃ) থেকে। ইবন আব্বাস (রাঃ)-এর কথায়, এ হলো সেই কাফির, যে আল্লাহর কোনো হিদায়াত আর কোনো দলিল ছাড়াই নিজের দীন ধরেছে। বাগাভী ও কুরতুবী এঁদের সঙ্গে হাসানের নামও বলেন।"
          },
          {
            "en": "Others said that what he worships is whatever his self happens to like. Al-Baghawi and al-Qurtubi bring this from Sa'id ibn Jubayr, who described people leaving a stone when they found a finer, a practice told at 25:43. Al-Qurtubi also has it from 'Ikrima: when the man finds a thing good and likes it, he takes it as a god. At-Tabari prefers this second view as the apparent sense of the words. The man worships whatever he likes, in place of the true God.",
            "bn": "আরেক দল বলেছেন, তার মন যা পছন্দ করে, সেটাই তার উপাস্য। বাগাভী ও কুরতুবী কথাটা আনেন সাঈদ ইবন জুবাইর থেকে। তিনি বলেছেন সেই মানুষদের কথা, যারা আরও সুন্দর পাথর পেলে আগেরটা ফেলে দিত। সেই রীতির বিবরণ আছে ২৫:৪৩ আয়াতের আলোচনায়। কুরতুবী ইকরিমার কথাও আনেন: কোনো জিনিস ভালো মনে হলে আর মনে ধরলে লোকটা তাকেই ইলাহ বানিয়ে নেয়। তাবারীর কাছে এই দ্বিতীয় মতটাই বেশি ঠিক, কারণ আয়াতের শব্দ থেকে সোজাসুজি এটাই বোঝা যায়। সত্যিকারের ইলাহকে বাদ দিয়ে সে নিজের পছন্দের জিনিসের ইবাদত করে।"
          },
          {
            "en": "Ibn Kathir describes the man as taking orders from his desire: what it finds good he does, and what it finds ugly he leaves. As-Sa'di says he goes after whatever he likes, whether it pleases Allah or angers Him. Ma'arif al-Qur'an remarks that no unbeliever says his desires are what he worships, so worship here must mean obedience. Whoever undertakes to obey someone against Allah has made him the object of his worship, even if he never says it aloud.",
            "bn": "ইবন কাসীরের বর্ণনায় লোকটা হুকুম নেয় নিজের খেয়ালখুশির কাছ থেকে। সে যাকে ভালো বলে, লোকটা তা করে। যাকে মন্দ বলে, তা ছেড়ে দেয়। সা'দী বলেন, যা মনে ধরে সে তার পেছনেই চলে, আল্লাহ তাতে খুশিই হোন আর নারাজই হোন। মাআরিফুল কুরআন মনে করিয়ে দেয়, কোনো কাফিরই মুখে বলে না যে সে নিজের খেয়ালখুশির ইবাদত করে। তাই এখানে ইবাদত মানে আনুগত্য। আল্লাহর হুকুমের বিরুদ্ধে গিয়ে কেউ যার কথা মেনে চলে, তাকেই সে উপাস্য বানায়, মুখে কোনোদিন না বললেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon Knowledge, but Whose?",
          "bn": "জেনেশুনে, কিন্তু কার জানা"
        },
        "p": [
          {
            "en": "Wa-adallahu Allahu 'ala 'ilm: and Allah led him astray upon knowledge. The words do not say whose knowledge is meant. Several of the commentaries read here take it as Allah's. At-Tabari explains that Allah withheld His help from him on the right road, knowing beforehand that he would not be guided even if every sign came to him, and he reports the like from Ibn 'Abbas (RA). Al-Baghawi says it is Allah's knowledge of how the man's affair would end.",
            "bn": "ওয়া আদাল্লাহুল্লাহু আলা ইলম: আর আল্লাহ তাকে পথভ্রষ্ট করেছেন জ্ঞানের উপর। কার জ্ঞান, আয়াতের শব্দে তা বলা নেই। এখানে পড়া কয়েকটি তাফসীর একে আল্লাহর জ্ঞান ধরে। তাবারীর ব্যাখ্যা, আল্লাহ সঠিক পথে তাকে সাহায্য করা ছেড়ে দিয়েছেন। কারণ তিনি আগে থেকেই জানতেন, সব নিদর্শন সামনে এলেও সে হিদায়াত নেবে না। ইবন আব্বাস (রাঃ) থেকেও তিনি এমন কথাই বর্ণনা করেন। বাগাভী বলেন, লোকটার শেষ পরিণতি কী হবে, আল্লাহর সেই জ্ঞানের কথাই এখানে আছে।"
          },
          {
            "en": "As-Sa'di agrees, and says what was known: that guidance did not suit this man and would not thrive in him. Ibn Kathir allows two meanings. Either Allah led him astray because He knew that he deserved it, or He did so after knowledge had reached the man and the proof had been established against him. The second includes the first, he adds, but the first does not include the second. Al-Muyassar gives only the second: knowledge had come to him, and the proof stood.",
            "bn": "সা'দীও তাই বলেন, আর জানান কী জানা ছিল: হিদায়াত এই লোকের সঙ্গে মানায় না, তার ভেতরে তা বাড়বেও না। ইবন কাসীর দুটি অর্থেরই জায়গা রাখেন। হয় আল্লাহ তাকে পথভ্রষ্ট করেছেন, কারণ তিনি জানতেন সে এরই যোগ্য। নয়তো করেছেন তার কাছে জ্ঞান পৌঁছানোর পর, তার বিরুদ্ধে দলিল দাঁড়িয়ে যাওয়ার পর। তিনি যোগ করেন, দ্বিতীয় অর্থের ভেতরে প্রথমটা এসে যায়, কিন্তু প্রথমটার ভেতরে দ্বিতীয়টা আসে না। মুয়াসসার শুধু দ্বিতীয়টাই বলে: জ্ঞান তার কাছে পৌঁছেছিল, দলিলও দাঁড়িয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi gathers several wordings of the first view, Muqatil's among them, and remarks that their meaning is close. Then he adds another, with it is said: the knowledge is the idol-worshipper's own, that his idol neither helps nor harms. The grammar, he shows, can carry both. Upon knowledge may describe the One who led astray, or it may describe the man, who knew that he was astray. The same phrase is weighed for other people at 44:32 and 39:49. No side is taken here.",
            "bn": "কুরতুবী প্রথম মতের কয়েকটি বর্ণনা জড়ো করেন, তার মধ্যে মুকাতিলের কথাও আছে। তিনি বলেন, এগুলোর অর্থ কাছাকাছি। তারপর 'বলা হয়েছে' বলে আরেকটা মত আনেন: জ্ঞানটা মূর্তিপূজারির নিজের, সে জানে তার মূর্তি কোনো উপকার করে না, ক্ষতিও করে না। তিনি দেখান, আরবি বাক্যে দুটি অর্থই খাটে। জেনেশুনে কথাটা হতে পারে যিনি পথভ্রষ্ট করেছেন তাঁর বেলায়, আবার হতে পারে লোকটার বেলায়, যে জানত সে ভুল পথে আছে। একই শব্দ অন্য মানুষদের প্রসঙ্গে আলোচিত হয়েছে ৪৪:৩২ ও ৩৯:৪৯ আয়াতে। এ লেখা কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing First, Then the Heart",
          "bn": "আগে কান, তারপর অন্তর"
        },
        "p": [
          {
            "en": "Wa-khatama 'ala sam'ihi wa-qalbihi: and He sealed his hearing and his heart. At-Tabari says what each has lost. The hearing is stamped, so that he does not hear Allah's admonitions and the verses of His Book in a way that would let him take a lesson, reflect on them, and grasp the light and guidance they hold. The heart is stamped as well, so that he understands nothing by it and holds on to no truth. What a seal is, and how it has been explained, is discussed at 2:7.",
            "bn": "ওয়া খাতামা আলা সাম'ইহি ওয়া কালবিহ: আর তিনি তার কান ও অন্তরে মোহর করে দিয়েছেন। কোনটা কী হারাল, তাবারী তা বলে দেন। কানে মোহর পড়েছে, তাই আল্লাহর নসিহত আর তাঁর কিতাবের আয়াত সে এমনভাবে শোনে না, যাতে শিক্ষা নেওয়া যায়, ভাবা যায়, ভেতরের নূর আর হিদায়াত বোঝা যায়। মোহর পড়েছে অন্তরেও, তাই তা দিয়ে সে কিছু বোঝে না, কোনো সত্য ধরে রাখে না। মোহর জিনিসটা কী, আর তার কী কী ব্যাখ্যা আছে, সে আলোচনা ২:৭ আয়াতে।"
          },
          {
            "en": "Then come the eyes: wa-ja'ala 'ala basarihi ghishawa, and He placed a covering over his sight. At-Tabari explains it as a covering against seeing Allah's proofs, by which the man might have been led to His oneness and known that there is no god but Him. Ibn Kathir sums up the three losses: he does not hear what would benefit him, does not take in anything that would guide him, and does not see a proof that would give him light. Al-Qurtubi notes that the words about the seal are taken by some as a report of such people's condition, and by others as a prayer against them.",
            "bn": "এরপর চোখ: ওয়া জাআলা আলা বাসারিহি গিশাওয়াহ, আর তার চোখের উপর তিনি পর্দা রেখেছেন। তাবারীর ব্যাখ্যায় এ পর্দা আল্লাহর দলিলগুলো দেখতে দেয় না। দেখতে পেলে সে আল্লাহর একত্ব পর্যন্ত পৌঁছাতে পারত, জানত তিনি ছাড়া কোনো ইলাহ নেই। ইবন কাসীর তিনটি ক্ষতির সারকথা বলেন: যা তার উপকারে আসত তা সে শোনে না, যা তাকে পথ দেখাত তা বোঝে না, আর যে দলিল তাকে আলো দিত তা দেখে না। কুরতুবী জানান, মোহরের কথাটাকে কেউ ধরেছেন এমন মানুষদের অবস্থার খবর হিসেবে, কেউ তাদের বিরুদ্ধে দোয়া হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghishawa and Ghashwa",
          "bn": "গিশাওয়াহ, আবার গাশওয়াহ"
        },
        "p": [
          {
            "en": "The word for the covering is recited in two ways. At-Tabari reports that the reciters of Madina and Basra in general, and some of those of Kufa, read ghishawa, with an i after the gh and a long a, as a noun. The reciters of Kufa in general read ghashwa, with a short a and no long vowel, which he explains as Allah covering the man with something all at once, a single time. Al-Baghawi and al-Qurtubi name two who read it so: Hamza and al-Kisa'i.",
            "bn": "পর্দার শব্দটা দুভাবে পড়া হয়। তাবারী জানান, মদীনা ও বসরার সাধারণ কারীরা আর কূফার কয়েকজন পড়েন গিশাওয়াহ, গাইনে যের আর তারপর আলিফ দিয়ে, বিশেষ্য হিসেবে। কূফার সাধারণ কারীরা পড়েন গাশওয়াহ, গাইনে যবর দিয়ে, আলিফ ছাড়া। তাবারীর ব্যাখ্যায় এর মানে, আল্লাহ তাকে কিছু একটা দিয়ে এক দফায়, একবারেই ঢেকে দিয়েছেন। যাঁরা এভাবে পড়েছেন, তাঁদের দুজনের নাম বলেন বাগাভী ও কুরতুবী: হামযা আর কিসাঈ।"
          },
          {
            "en": "At-Tabari does not choose between them. Both are sound recitations in his view, and whoever recites either is right. The glosses vary a little as well. Al-Qurtubi and al-Muyassar say a cover, al-Baghawi says a darkness, and each names what is lost behind it: the right course for al-Qurtubi, Allah's proofs for al-Muyassar, guidance for al-Baghawi.",
            "bn": "তাবারী দুটির মধ্যে বাছাই করেন না। তাঁর কাছে দুটি কিরাআতই সহীহ, যে যেটাই পড়ুক, ঠিক পড়েছে। অর্থ বলতে গিয়েও তাফসীরগুলোর শব্দ একটু আলাদা। কুরতুবী আর মুয়াসসার বলেন ঢাকনা, বাগাভী বলেন অন্ধকার। এর আড়ালে কী হারায়, তা-ও তাঁরা বলেন: কুরতুবীর কথায় সঠিক পথ, মুয়াসসারের কথায় আল্লাহর দলিল, বাগাভীর কথায় হিদায়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Left to Guide Him?",
          "bn": "পথ দেখানোর আর কে রইল"
        },
        "p": [
          {
            "en": "Fa-man yahdihi min ba'di Allah: who, then, will guide him after Allah? Al-Qurtubi and al-Baghawi explain after Allah as after Allah has led him astray. At-Tabari spells the question out: who will grant him success in reaching the truth and seeing the road of right guidance? As-Sa'di answers it plainly: no one. Ibn Kathir sets beside it 7:186, that whoever Allah sends astray has no guide.",
            "bn": "ফামান ইয়াহদীহি মিম বা'দিল্লাহ: তাহলে আল্লাহর পরে কে তাকে পথ দেখাবে? কুরতুবী ও বাগাভী বলেন, আল্লাহর পরে মানে আল্লাহ তাকে পথভ্রষ্ট করার পরে। তাবারী প্রশ্নটা খুলে বলেন: কে তাকে সত্য পর্যন্ত পৌঁছানোর তাওফীক দেবে, কে তাকে হিদায়াতের রাস্তা দেখতে দেবে? সা'দীর জবাব সোজা: কেউ না। ইবন কাসীর পাশে রাখেন ৭:১৮৬, আল্লাহ যাকে পথভ্রষ্ট করেন তার কোনো পথপ্রদর্শক নেই।"
          },
          {
            "en": "As-Sa'di then guards the reader against a wrong conclusion. Allah has closed the doors of guidance to this man and opened to him the doors of error, he says, and Allah did not wrong him. It was he who wronged himself and brought about the withholding of Allah's mercy from him. The verse just before this one closes on the same assurance: and they will not be wronged (45:22). This article stays with as-Sa'di's words and goes no further into how Allah's decree and a person's choice meet.",
            "bn": "এখান থেকে কেউ যেন ভুল সিদ্ধান্তে না পৌঁছায়, সা'দী সে ব্যাপারে সাবধান করেন। তিনি বলেন, আল্লাহ এ লোকের জন্য হিদায়াতের দরজা বন্ধ করেছেন, গোমরাহির দরজা খুলে দিয়েছেন, অথচ আল্লাহ তার উপর জুলুম করেননি। জুলুম সে নিজেই নিজের উপর করেছে, আল্লাহর রহমত থেকে বঞ্চিত হওয়ার কারণও সে নিজেই ঘটিয়েছে। ঠিক আগের আয়াতও শেষ হয়েছে একই আশ্বাসে: তাদের উপর জুলুম করা হবে না (৪৫:২২)। আল্লাহর তাকদীর আর মানুষের ইচ্ছা কোথায় মেলে, সে আলোচনায় এ লেখা আর এগোয় না, সা'দীর কথাতেই থামে।"
          },
          {
            "en": "A-fa-la tadhakkarun: will you not, then, be reminded? At-Tabari takes the lesson to be that whoever Allah has done this to will never be guided, nor find for himself a protector to show him the way. Al-Qurtubi has it as: will you not take heed, and know that He is able to do what He wills? As-Sa'di turns it towards everyday choices: remember what benefits you, so that you follow it, and what harms you, so that you keep away from it.",
            "bn": "আফালা তাযাক্কারূন: তবু কি তোমরা উপদেশ নেবে না? তাবারীর মতে শেখার কথাটা এই: আল্লাহ যার সঙ্গে এমন করেছেন, সে কখনো হিদায়াত পাবে না, নিজের জন্য পথ দেখানোর মতো কোনো অভিভাবকও পাবে না। কুরতুবী বলেন: তোমরা কি নসিহত নেবে না, আর জানবে না যে আল্লাহ যা চান তা-ই করতে পারেন? সা'দী কথাটাকে রোজকার সিদ্ধান্তের দিকে ঘুরিয়ে দেন: যা তোমাদের উপকার করে তা মনে রেখে সে পথে চলো, আর যা ক্ষতি করে তা মনে রেখে দূরে থাকো।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Mentioned Without Blame",
          "bn": "কুরআনে যার শুধু নিন্দাই আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops longest at the word hawa, desire. He reports from Ibn 'Abbas (RA) that Allah has not mentioned desire in the Qur'an without blaming it, and then come verses that do so: 7:176, 18:28, 30:29, 28:50 and 38:26. He closes with 79:40 and 79:41, where whoever feared standing before his Lord and held his self back from desire has the Garden for a home. He and al-Baghawi also pass on ash-Sha'bi's account of the name: desire is called hawa because it makes its owner fall, yahwi, into the Fire.",
            "bn": "হাওয়া, মানে খেয়ালখুশি, শব্দটার কাছে কুরতুবী সবচেয়ে বেশি সময় থামেন। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন, আল্লাহ কুরআনে যেখানেই খেয়ালখুশির কথা বলেছেন, সেখানেই তার নিন্দা করেছেন। তারপর আসে এমন কয়েকটি আয়াত: ৭:১৭৬, ১৮:২৮, ৩০:২৯, ২৮:৫০ ও ৩৮:২৬। শেষে তিনি আনেন ৭৯:৪০ ও ৭৯:৪১। যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে আর নিজেকে খেয়ালখুশি থেকে আটকে রেখেছে, তার ঠিকানা জান্নাত। নামটা কোথা থেকে এল, সে ব্যাপারে শা'বীর কথা আনেন তিনি আর বাগাভী দুজনেই: একে হাওয়া বলে, কারণ তা মানুষকে আগুনে ফেলে দেয়, ইয়াহউই।"
          },
          {
            "en": "None of the commentaries read here ties a sound hadith to this verse. Al-Qurtubi gathers sayings about desire without naming a collection, and Ma'arif al-Qur'an repeats some of them. One, from Shaddad ibn Aws (RA), is in at-Tirmidhi (2459), who calls it hasan. It sets the person who calls himself to account against the one who lets his self follow its desire, and it is quoted at 7:169. Another, from Abu Tha'laba (RA), concerns 5:105 and also mentions desire. At-Tirmidhi (3058) calls it hasan gharib and Abu Dawud (4341) gives no grading, so it is only named here.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। কুরতুবী খেয়ালখুশি নিয়ে কয়েকটি বর্ণনা জড়ো করেন, কোন কিতাবে আছে তা বলেন না। মাআরিফুল কুরআন তার কয়েকটি আবার আনে। একটি শাদ্দাদ ইবন আওস (রাঃ)-এর, আছে তিরমিযীতে (২৪৫৯), তিনি একে হাসান বলেছেন। সেখানে এক পাশে আছে যে নিজের হিসাব নেয়, অন্য পাশে যে নিজেকে খেয়ালখুশির পেছনে ছেড়ে দেয়। পুরো কথাটি আছে ৭:১৬৯ আয়াতের আলোচনায়। আরেকটি আবু সা'লাবা (রাঃ)-এর, ৫:১০৫ আয়াত নিয়ে, তাতেও খেয়ালখুশির কথা আছে। তিরমিযী (৩০৫৮) একে হাসান গরীব বলেছেন, আবু দাউদ (৪৩৪১) কোনো মান জানাননি। তাই এখানে শুধু নামটুকুই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Names No One",
          "bn": "আয়াত কারও নাম নেয়নি"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays reports that the verse came down about one particular man, but they do not agree on who he was. He gives them no chain and no grading, so this article repeats no name and builds nothing on them. The verse itself names nobody. Al-Qurtubi also passes on, with it is said, a gloss that needs no name: have you seen the one who is led by his desire, asked so that people of understanding will wonder at such ignorance.",
            "bn": "কুরতুবী কিছু বর্ণনা আনেন, যেখানে আয়াতটি নাজিল হয়েছিল নির্দিষ্ট একজনকে নিয়ে, কিন্তু লোকটি কে, তাতে বর্ণনাগুলোর মিল নেই। তিনি এগুলোর কোনো সনদ দেন না, মানও বলেন না। তাই এ লেখা কোনো নাম আনছে না, এগুলোর উপর কিছু দাঁড়ও করাচ্ছে না। আয়াত নিজে কারও নাম নেয়নি। কুরতুবী 'বলা হয়েছে' বলে আরেকটা ব্যাখ্যাও আনেন, যাতে নামের দরকারই পড়ে না: তুমি কি তাকে দেখেছ, যে নিজের খেয়ালখুশির কথায় চলে? প্রশ্নটা করা হয়েছে, যাতে বুদ্ধিমান মানুষ এমন অজ্ঞতায় অবাক হয়।"
          },
          {
            "en": "This must be said plainly. The verse describes what it describes: a man whose god was his desire, and what Allah, who knew him, did with him. It licenses nothing against any living person or community. Nobody alive may be called sealed, or a worshipper of desire, on the strength of it. We know of this seal and this covering only because Allah has told us, and nobody can see them on anyone else. A person who sins, or who will not listen to advice today, has not been named here, and closing the way back is not our task.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বলে, তা-ই বলে: একজন মানুষ, যার ইলাহ ছিল তার খেয়ালখুশি, আর আল্লাহ, যিনি তাকে জানতেন, তার সঙ্গে কী করলেন। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এর জোরে আজকের কাউকে বলা যাবে না, তার অন্তরে মোহর পড়েছে বা সে খেয়ালখুশির পূজারি। এ মোহর আর এ পর্দার কথা আমরা জানি শুধু আল্লাহ জানিয়েছেন বলে, অন্য কারও মধ্যে তা দেখার সাধ্য কারও নেই। যে গুনাহ করছে, কিংবা আজ নসিহত শুনছে না, এখানে তার নাম নেওয়া হয়নি। তার ফেরার পথ বন্ধ করা আমাদের কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Choice Further From Desire",
          "bn": "মন যেদিকে কম টানে"
        },
        "p": [
          {
            "en": "Al-Muyassar closes with a line for believers: this verse is a foundation for warning them against letting desire be what drives their deeds. Al-Qurtubi passes on advice, without chains, that brings the warning close. Abu d-Darda' (RA) said that when a man wakes, his desire, his deeds and his knowledge come together. If his deeds follow his desire, his day is a bad day, and if they follow his knowledge, it is a good one.",
            "bn": "মুয়াসসার শেষ করে মুমিনদের জন্য একটা কথা দিয়ে: খেয়ালখুশি যেন মুমিনের আমলের চালক না হয়, এ আয়াত সেই সাবধানতার এক মূল ভিত্তি। কুরতুবী সনদ ছাড়াই কিছু উপদেশ আনেন, তাতে সাবধানবাণীটা একেবারে কাছে চলে আসে। আবুদ দারদা (রাঃ) বলেছেন, মানুষ যখন সকালে ওঠে, তার খেয়ালখুশি, আমল আর ইলম এক জায়গায় জড়ো হয়। আমল যদি খেয়ালখুশির পেছনে চলে, দিনটা খারাপ দিন। আর যদি ইলমের পেছনে চলে, দিনটা ভালো দিন।"
          },
          {
            "en": "Wahb's advice is for moments of doubt: when you hesitate between two things and do not know which is better, see which is further from your desire and do that. Sahl ibn 'Abd Allah at-Tustari said that your desire is your illness, and that going against it is your cure. So take one decision that is waiting for you today. Ask what you already know about it, and then what you simply want. Where the two part, let what you know lead, and ask Allah, who alone guides, for help.",
            "bn": "ওয়াহবের উপদেশ দ্বিধার মুহূর্তের জন্য। দুটি কাজের কোনটা ভালো বুঝতে না পারলে দেখুন, কোনটা আপনার খেয়ালখুশি থেকে বেশি দূরে, সেটাই করুন। সাহল ইবন আবদুল্লাহ তুসতারী বলেছেন, আপনার খেয়ালখুশিই আপনার অসুখ, আর তার বিরুদ্ধে যাওয়াই আপনার ওষুধ। তাহলে আজ যে সিদ্ধান্তটা আপনার অপেক্ষায় আছে, তার একটা হাতে নিন। আগে ভাবুন, এ ব্যাপারে আপনি কী জানেন। তারপর ভাবুন, আপনার মন কী চায়। দুটি আলাদা হলে জানাটাকেই সামনে রাখুন। আর সাহায্য চান আল্লাহর কাছে, পথ দেখানোর মালিক একা তিনিই।"
          }
        ]
      }
    ]
  },
  "45:24": {
    "sections": [
      {
        "h": {
          "en": "A Whole Creed in One Breath",
          "bn": "এক নিঃশ্বাসে গোটা এক বিশ্বাস"
        },
        "p": [
          {
            "en": "The previous verse pictured the man who takes his own desire as his god. Here the Qur'an lets such people speak for themselves. Wa-qalu ma hiya illa hayatuna ad-dunya: and they said, it is nothing but our life of this world. At-Tabari paraphrases: there is no life except this present life we are in, and no other life beside it. In the same breath he names the motive: they said it in denial of the raising after death.",
            "bn": "আগের আয়াতে ছবি ছিল সেই মানুষের, যে নিজের খেয়ালখুশিকে ইলাহ বানিয়ে নিয়েছে। এখানে কুরআন এমন লোকদের মুখেই তাদের কথা তুলে দেয়। ওয়া কালূ মা হিয়া ইল্লা হায়াতুনাদ দুনইয়া: আর তারা বলল, এ তো কেবল আমাদের দুনিয়ার জীবন। তাবারী ব্যাখ্যা করেন: আমরা যে জীবনে আছি তা ছাড়া কোনো জীবন নেই, এর বাইরে আর কোনো জীবনও নেই। সঙ্গে সঙ্গে উদ্দেশ্যটাও তিনি বলে দেন: মৃত্যুর পর পুনরুত্থানকে মিথ্যা বলতেই তারা এ কথা বলত।"
          },
          {
            "en": "Who were the speakers? At-Tabari relays Qatada twice. Once Qatada says: by my life, this is the saying of the idolaters of the Arabs. Elsewhere, on the clause about time, he says the idolaters of Quraysh said it. Al-Baghawi and as-Sa'di identify them simply by their position: those who deny the raising. Al-Qurtubi reads the sentence as three refusals at once: a denial of the Hereafter, a belying of the resurrection, and a cancelling of the recompense.",
            "bn": "কথাগুলো কারা বলত? তাবারী কাতাদার বক্তব্য দুবার আনেন। একবার কাতাদা বলেন: আমার জীবনের কসম, এ আরবের মুশরিকদের কথা। অন্যত্র, কাল নিয়ে অংশটির ব্যাখ্যায় তিনি বলেন, কথাটা কুরাইশের মুশরিকরা বলেছিল। বাগাভী আর সা'দী তাদের চিনিয়েছেন অবস্থান দিয়ে: যারা পুনরুত্থান অস্বীকার করে। কুরতুবীর চোখে বাক্যটিতে একসঙ্গে তিনটি অস্বীকার আছে। আখিরাতকে অস্বীকার, পুনরুত্থানকে মিথ্যা বলা, আর প্রতিদানকে বাতিল করে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Not All Deniers Alike",
          "bn": "সব অস্বীকারকারী এক রকম নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir widens the circle. He says Allah is reporting the words of the Dahriyya among the disbelievers, a name built from the verse's own word dahr, together with the Arab idolaters who agreed with them in denying the return. The Arab idolaters said it, denying the return. Philosophers he calls ilahiyyun said it, denying both the first beginning and the coming back. And philosophers who denied any Maker said it too, holding that every thirty-six thousand years everything returns to what it was.",
            "bn": "ইবন কাসীর বৃত্তটা আরও বড় করেন। তাঁর মতে আল্লাহ এখানে কাফেরদের মধ্যে দাহরিয়াদের কথা জানাচ্ছেন। নামটা এসেছে আয়াতেরই শব্দ দাহর থেকে। সঙ্গে আছে আরবের সেই মুশরিকরা, যারা আখিরাত অস্বীকারে তাদের সঙ্গে একমত ছিল। আরবের মুশরিকরা এ কথা বলত পুনরুত্থান অস্বীকার করে। যে দার্শনিকদের তিনি ইলাহিয়্যূন বলেন, তারাও বলত, তারা প্রথম সৃষ্টি আর ফিরে আসা দুটোই অস্বীকার করত। আর যে দার্শনিকরা কোনো স্রষ্টাই মানত না, তারাও বলত। তাদের ধারণা, প্রতি ছত্রিশ হাজার বছরে সবকিছু আগের অবস্থায় ফিরে যায়।"
          },
          {
            "en": "They claimed, he adds, that this cycle had repeated without end, and so they defied what reason accepts and belied what revelation transmits; that is why they said nothing destroys us but time. Al-Qurtubi sorts the idolaters a little differently. They were of kinds, he writes: among them those who said this, among them those who affirmed a Maker yet denied the raising, and among them those who doubted the raising without firmly denying it. The two agree on the core, a denial of the return, and draw its borders differently.",
            "bn": "তিনি আরও বলেন, তাদের দাবি ছিল এ চক্র অসংখ্যবার ঘুরেছে। এভাবে তারা যুক্তির বিরুদ্ধে জেদ ধরেছে, আর ওহীর মাধ্যমে আসা খবরকে মিথ্যা বলেছে। এ কারণেই তারা বলত, কাল ছাড়া কিছুই আমাদের ধ্বংস করে না। কুরতুবী মুশরিকদের ভাগ করেন একটু অন্যভাবে। তাঁর ভাষায় তারা ছিল কয়েক ধরনের। একদল এই কথা বলত। আরেক দল স্রষ্টাকে মানত, কিন্তু পুনরুত্থান অস্বীকার করত। আর এক দল পুনরুত্থান নিয়ে সন্দেহে ছিল, দৃঢ়ভাবে অস্বীকারও করত না। মূল কথায় দুজন একমত, সেটা হলো আখিরাত অস্বীকার। সীমারেখা টানেন দুজন দুভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living On Through Sons",
          "bn": "সন্তানের মধ্যে বেঁচে থাকা"
        },
        "p": [
          {
            "en": "Namutu wa-nahya: we die and we live. Taken in order the words look reversed, since living comes before dying. At-Tabari's first explanation keeps the order and shifts the subject: we ourselves die, and our sons live after us. They counted their children's life as their own life, he says, because the children are from them and a part of them, so through their children's living it was as if they were alive.",
            "bn": "নামূতু ওয়া নাহইয়া: আমরা মরি আর বাঁচি। ক্রম ধরে পড়লে কথাটা উল্টো মনে হয়, কারণ বাঁচা আগে, মরা পরে। তাবারীর প্রথম ব্যাখ্যা ক্রম ঠিক রাখে, বদলায় কর্তাকে। আমরা নিজেরা মরি, আর আমাদের পরে আমাদের ছেলেরা বেঁচে থাকে। তিনি বলেন, সন্তানের জীবনকে তারা নিজেদের জীবন বলে গণ্য করত। কারণ সন্তান তাদেরই থেকে, তাদেরই অংশ। তাই সন্তান বেঁচে থাকলে যেন তারাও বেঁচে আছে।"
          },
          {
            "en": "He supports it from ordinary speech: people say, he has not died who left behind a son like so-and-so, because his memory lives on through the son, as though he were alive and not dead. Al-Qurtubi gives the same sense from al-Kalbi: we die and our children live. Al-Baghawi states it as the fathers die and the sons live. On this reading their only continuance was through their descendants, on this earth.",
            "bn": "মানুষের সাধারণ কথাবার্তা থেকে তিনি এর সমর্থন আনেন। লোকে বলে, অমুকের মতো ছেলে রেখে গেছে যে, সে মরেনি। কারণ ছেলের মধ্যে দিয়ে তার স্মৃতি বেঁচে থাকে, যেন সে মরেনি, জীবিতই আছে। কুরতুবী একই অর্থ আনেন কালবী থেকে: আমরা মরি, আর আমাদের সন্তানরা বাঁচে। বাগাভীর ভাষায়: বাবারা মরে, ছেলেরা বাঁচে। এ পাঠে তাদের টিকে থাকা বলতে শুধু বংশধরদের ভেতর দিয়ে, এই পৃথিবীতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Death Named Before Life",
          "bn": "জীবনের আগে মৃত্যুর উল্লেখ"
        },
        "p": [
          {
            "en": "At-Tabari allows a second sense. The words may mean we live and we die, with life first in meaning though death is named first, just as one says qumtu wa-qa'adtu, I stood and sat, meaning I sat and stood. The Arabs do this with wa in particular, he explains, when they report that two things happened or will happen without meaning to say which came first. The aim is only that they are sometimes alive and sometimes dead.",
            "bn": "তাবারী দ্বিতীয় একটি অর্থেরও সুযোগ রাখেন। কথাটার মানে হতে পারে, আমরা বাঁচি আর মরি। উল্লেখে মৃত্যু আগে এলেও অর্থে জীবনই আগে। যেমন কেউ বলে কুমতু ওয়া কাআদতু, আমি দাঁড়ালাম ও বসলাম, অথচ বোঝায় আগে বসেছি, পরে দাঁড়িয়েছি। তিনি বলেন, আরবরা বিশেষ করে ওয়া দিয়ে এমনটা করে। দুটি ঘটনা ঘটেছে বা ঘটবে, শুধু এটুকু জানানোই তখন উদ্দেশ্য, কোনটা আগে সেটা নয়। এখানেও লক্ষ্য কেবল এটুকু যে তারা কখনো জীবিত, কখনো মৃত।"
          },
          {
            "en": "Al-Baghawi records the same view from az-Zajjaj: we die and we live, the wa being for joining. Al-Qurtubi lists it as a case of fronting and deferring, so that the sense is we live and we die, and he says this is the reading of Ibn Mas'ud (RA). He also notes a reading nuhya, with the first letter voweled u. Ibn Kathir takes another line: some people die while others live on, and there is no return and no Resurrection.",
            "bn": "বাগাভী একই মত আনেন যাজ্জাজ থেকে: আমরা মরি ও বাঁচি, আর ওয়া এখানে শুধু দুটোকে একত্র করার জন্য। কুরতুবী একে আগে-পরে করার দৃষ্টান্ত হিসেবে উল্লেখ করেন। তখন অর্থ দাঁড়ায়, আমরা বাঁচি ও মরি। তিনি বলেন, ইবন মাসউদ (রাঃ)-এর কিরাআত এমনই। তিনি নুহইয়া নামে, প্রথম অক্ষরে পেশসহ, আরেকটি কিরাআতের কথাও বলেন। ইবন কাসীর ভিন্ন পথ ধরেন: কিছু মানুষ মরে, কিছু মানুষ বেঁচে থাকে। আখিরাত বলে কিছু নেই, কিয়ামতও নেই।"
          },
          {
            "en": "Al-Qurtubi has that sense too, introduced with qila, it was said: some of us die and some of us live. As-Sa'di frames it as custom and the running course of night and day: people die and people live, and whoever has died does not go back to Allah and is not repaid for his deeds. Al-Qurtubi closes with two more qilas: our traces live on, which would be a life of remembrance; or they were pointing to the transmigration of souls. None is ranked here.",
            "bn": "কুরতুবীর কাছেও এ অর্থ আছে, 'বলা হয়েছে' কথাটি দিয়ে: আমাদের কেউ মরে, কেউ বাঁচে। সা'দী একে দেখেন অভ্যাস আর রাত-দিনের চলমান নিয়ম হিসেবে। কিছু মানুষ মরে, কিছু মানুষ বাঁচে। আর যে মরে গেল, সে আল্লাহর কাছে ফেরে না, তার আমলের প্রতিদানও পায় না। কুরতুবী শেষে আরও দুটি 'বলা হয়েছে' আনেন। এক, আমাদের রেখে যাওয়া চিহ্ন বেঁচে থাকে, অর্থাৎ স্মৃতির জীবন। দুই, তারা আত্মার দেহান্তরের দিকে ইশারা করছিল। এখানে কোনোটিকে এগিয়ে রাখা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Days, Years and a Lifespan",
          "bn": "দিন, বছর আর আয়ুষ্কাল"
        },
        "p": [
          {
            "en": "Wa ma yuhlikuna illa ad-dahr: and nothing destroys us but time. At-Tabari glosses it as nothing destroys us and brings us to nothing except the passing of nights and days and the length of life. They said it, he adds, in denial that they had a Lord who brings them to an end and destroys them. Al-Baghawi joins the alternation of night and day to the passing of time and the length of life.",
            "bn": "ওয়া মা ইউহলিকুনা ইল্লাদ দাহর: আর কাল ছাড়া কিছুই আমাদের ধ্বংস করে না। তাবারীর ব্যাখ্যা: রাত-দিনের আসা-যাওয়া আর দীর্ঘ আয়ু ছাড়া আর কিছু আমাদের ধ্বংস করে না, নিঃশেষও করে না। তিনি যোগ করেন, তাদের এমন এক রব আছেন যিনি তাদের শেষ করেন ও ধ্বংস করেন, এ কথা অস্বীকার করতেই তারা এমন বলত। বাগাভী সময়ের বয়ে চলা আর দীর্ঘ আয়ুর সঙ্গে রাত-দিনের পালাবদলের কথাও জুড়ে দেন।"
          },
          {
            "en": "The early glosses are short. At-Tabari's chains give Mujahid: az-zaman, time; and Qatada: al-'umr, the lifespan. Al-Qurtubi reports Mujahid as the years and the days, gives Qatada's lifespan, and remarks that the meaning is one. He adds two more voices. Qutrub took ad-dahr here to mean death, citing a line of Abu Dhu'ayb. 'Ikrima glossed it as and nothing destroys us but Allah. At-Tabari and al-Qurtubi also mention a reading illa dahrun yamurru, except a time that passes, which at-Tabari places in Ibn Mas'ud's copy.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো সংক্ষিপ্ত। তাবারীর সনদে মুজাহিদ বলেন: আয-যামান, সময়। কাতাদা বলেন: আল-উমর, আয়ুষ্কাল। কুরতুবী মুজাহিদের কথা আনেন বছর আর দিন হিসেবে, কাতাদার আয়ুষ্কালের কথাও আনেন, আর বলেন অর্থ একই। তিনি আরও দুজনের মত যোগ করেন। কুতরুব এখানে দাহর মানে বুঝেছেন মৃত্যু, আর এর পক্ষে আবু যুআইবের এক পঙক্তি উদ্ধৃত করেছেন। ইকরিমার ব্যাখ্যা: আল্লাহ ছাড়া কেউ আমাদের ধ্বংস করে না। তাবারী ও কুরতুবী ইল্লা দাহরুন ইয়ামুররু, অর্থাৎ বয়ে চলা কাল ছাড়া, এমন এক কিরাআতের কথাও বলেন। তাবারী একে রাখেন ইবন মাসউদ (রাঃ)-এর মুসহাফে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains that dahr means time from the beginning of the world to its end, and also a very long stretch of time. On its account, the deniers held that their life and death have nothing to do with Divine will and command. Limbs, organs and abilities wear down with constant use; with the passing of time the body's matter dissolves and is destroyed; and that, they said, is the whole of human existence.",
            "bn": "মাআরিফুল কুরআন বলে, দাহর মানে পৃথিবীর শুরু থেকে শেষ পর্যন্ত সময়, আবার খুব দীর্ঘ কালকেও দাহর বলে। এর বর্ণনায় অস্বীকারকারীদের মত ছিল, তাদের জীবন-মৃত্যুর সঙ্গে আল্লাহর ইচ্ছা ও হুকুমের কোনো সম্পর্ক নেই। বারবার ব্যবহারে অঙ্গপ্রত্যঙ্গ আর শক্তি ক্ষয়ে যায়। সময়ের সঙ্গে দেহের উপাদান গলে যায়, নষ্ট হয়ে যায়। তাদের কথায়, মানুষের অস্তিত্ব বলতে এটুকুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reviling the Turning of Days",
          "bn": "রাত-দিনের পালাকে গালি"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ibn Kathir both bring one hadith of Abu Hurayrah (RA) to this verse. Al-Qurtubi says the words from Allah said to the end are the text and wording of al-Bukhari, and that Muslim and Abu Dawud record it too; Ibn Kathir names the two Sahihs, Abu Dawud and an-Nasa'i. In Sahih al-Bukhari (4826), Allah's Messenger ﷺ said: \"Allah said, 'The son of Adam hurts me for he abuses Time though I am Time: in My Hands are all things, and I cause the revolution of day and night.'\"",
            "bn": "কুরতুবী ও ইবন কাসীর দুজনেই এ আয়াতের আলোচনায় আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন। কুরতুবী বলেন, 'আল্লাহ বলেন' থেকে শেষ পর্যন্ত কথাগুলো বুখারীর মূল পাঠ ও শব্দ। মুসলিম ও আবু দাউদও এটি বর্ণনা করেছেন। ইবন কাসীর নাম নেন দুই সহীহ, আবু দাউদ ও নাসাঈর। সহীহ বুখারীতে (৪৮২৬) আছে, রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহ আযযা ওয়া জাল্লা বলেন: আদম সন্তান আমাকে কষ্ট দেয়। সে কালকে গালি দেয়, অথচ আমিই কাল। সব বিষয় আমার হাতে, রাত আর দিনকে আমিই ঘোরাই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Muslim records it as well (2246), through several chains and in close wordings, one of which has the son of Adam saying ya khaybat ad-dahr, woe to time. This article quotes al-Bukhari's wording alone. The wording quoted here does not itself mention the verse. What joins the two is that they share a word, ad-dahr, and share a mistake: making time the agent of what happens.",
            "bn": "মুসলিমও এটি বর্ণনা করেছেন (২২৪৬), কয়েকটি সনদে, কাছাকাছি শব্দে। তার একটিতে আছে, আদম সন্তান বলে ইয়া খাইবাতাদ দাহর, হায় রে পোড়া কাল! এ প্রবন্ধে শুধু বুখারীর শব্দই উদ্ধৃত হলো। এখানে উদ্ধৃত শব্দে আয়াতটির উল্লেখ নেই। দুটিকে জোড়ে একটি অভিন্ন শব্দ, আদ-দাহর। আর মিলে যায় একটি ভুল: যা ঘটে তার কর্তা বানানো হয় সময়কে।"
          },
          {
            "en": "Some reports tie the hadith to the verse more tightly. At-Tabari says it was mentioned that the verse came down over the habit of cursing time, and gives a chain through Ibn 'Uyaynah, raised to the Prophet ﷺ, joining the verse and the divine words in one narration; Ibn Kathir calls that wording very strange. Al-Qurtubi relays a similar occasion from Ibn 'Uyaynah himself, ungraded. At-Tabari also relays through Ibn Ishaq a different divine saying about a loan, and al-Baghawi adds chains of his own. None is used here.",
            "bn": "কিছু বর্ণনা হাদীসটিকে আয়াতের সঙ্গে আরও শক্ত করে জুড়ে দেয়। তাবারী বলেন, কথিত আছে যে কাল-কে গালি দেওয়ার অভ্যাস নিয়েই আয়াতটি নাযিল হয়েছিল। এর পক্ষে তিনি ইবন উয়াইনার মাধ্যমে নবী ﷺ পর্যন্ত পৌঁছানো একটি সনদ আনেন, যাতে আয়াত আর আল্লাহর বাণী একই বর্ণনায় জোড়া লাগানো। ইবন কাসীর সে শব্দরূপকে বলেন খুবই গরীব, অর্থাৎ বিরল। কুরতুবী ইবন উয়াইনার নিজের মুখে একই ধরনের শানে নুযূল আনেন, কোনো মান উল্লেখ ছাড়া। তাবারী ইবন ইসহাকের মাধ্যমে ঋণ চাওয়া নিয়ে আরেকটি ভিন্ন কুদসী বর্ণনাও আনেন। বাগাভী আনেন নিজের কিছু সনদ। এগুলোর কোনোটিই এখানে ব্যবহার করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whether Dahr Is a Name",
          "bn": "দাহর কি আল্লাহর নাম"
        },
        "p": [
          {
            "en": "What does I am Time mean? Ibn Kathir reports ash-Shafi'i, Abu 'Ubaydah and other imams on the related wording, do not revile time, for Allah is time. In their days of ignorance, they explain, when hardship, trial or disaster struck the Arabs, they would say ya khaybat ad-dahr. They assigned those acts to time and reviled it, while the one who did them was Allah; so it was as if they reviled Allah, since He is the real doer. Ibn Kathir calls this the best that has been said.",
            "bn": "আমিই কাল, এ কথার অর্থ কী? ইবন কাসীর শাফিঈ, আবু উবাইদা ও আরও কয়েকজন ইমামের ব্যাখ্যা আনেন, কাছাকাছি একটি শব্দরূপ নিয়ে: কালকে গালি দিয়ো না, কারণ আল্লাহই কাল। তাঁরা বলেন, জাহিলিয়াতের যুগে আরবদের উপর কষ্ট, বিপদ বা দুর্যোগ এলে তারা বলত, ইয়া খাইবাতাদ দাহর। ঘটনাগুলোর দায় তারা চাপাত সময়ের উপর, আর সময়কে গালি দিত। অথচ এসব যিনি ঘটান, তিনি আল্লাহ। ফলে গালিটা যেন আল্লাহকেই দেওয়া হতো, কারণ প্রকৃত কর্তা তিনিই। ইবন কাসীর বলেন, এ ব্যাখ্যাই সবচেয়ে উত্তম।"
          },
          {
            "en": "Al-Baghawi explains it the same way. It was the Arabs' habit to blame and revile time when calamities came, ascribing their misfortunes to it and saying the blows of time had struck them, as Allah reports of them in this verse. When they did so they were reviling the one who did those things, and so their reviling went back to Allah.",
            "bn": "বাগাভীর ব্যাখ্যাও একই। বিপদ এলে কালকে দোষ দেওয়া আর গালি দেওয়া ছিল আরবদের অভ্যাস। দুর্ভোগের দায় তারা সময়ের উপর চাপাত, বলত কালের আঘাত তাদের উপর পড়েছে। আল্লাহ এ আয়াতে তাদের সে কথাই জানিয়েছেন। এমন করতে গিয়ে তারা আসলে গালি দিত সেই সত্তাকে, যিনি ঘটনাগুলো ঘটান। তাই তাদের গালি গিয়ে পড়ত আল্লাহর উপর।"
          },
          {
            "en": "Whether ad-dahr is therefore one of Allah's names, the sources answer differently. Al-Qurtubi reports both views: some took this hadith as proof that ad-dahr is among the names of Allah, while scholars who did not count it a name said the words came as a rebuttal of the Arabs, who believed time was the doer. Ibn Kathir holds that counting it among the Most Beautiful Names is an error, and Ma'arif says it does not follow, Allah being called so figuratively.",
            "bn": "তাহলে আদ-দাহর কি আল্লাহর নামগুলোর একটি? সূত্রগুলো এর উত্তর দেয় ভিন্ন ভিন্নভাবে। কুরতুবী দুটো মতই আনেন। কেউ কেউ এ হাদীসকে প্রমাণ ধরেছেন যে আদ-দাহর আল্লাহর নামগুলোর একটি। আর যে আলেমরা একে নাম ধরেননি, তাঁদের মতে কথাটি এসেছে আরবদের জবাবে, যারা সময়কেই কর্তা মনে করত। ইবন কাসীরের মতে একে আসমাউল হুসনার মধ্যে গণ্য করা ভুল। মাআরিফ বলে, এ থেকে নাম হওয়া প্রমাণিত হয় না, আল্লাহকে এখানে রূপক অর্থে দাহর বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim With No Footing",
          "bn": "ভিত্তিহীন এক দাবি"
        },
        "p": [
          {
            "en": "Wa ma lahum bi-dhalika min 'ilm: and they have no knowledge of that. At-Tabari specifies the knowledge they lack as certain knowledge. They say it, he explains, by conjecture, with no news that came to them from Allah and no proof in their hands of its truth. Al-Baghawi says simply that they did not say it from any knowledge they had. Al-Qurtubi remarks that min here is grammatically extra, and that they said what they said while doubting.",
            "bn": "ওয়া মা লাহুম বিযালিকা মিন ইলম: এ ব্যাপারে তাদের কোনো জ্ঞান নেই। তাবারী স্পষ্ট করেন, তাদের যে জ্ঞান নেই তা হলো নিশ্চিত জ্ঞান। তাঁর ব্যাখ্যায়, তারা কথাটা বলে আন্দাজে। আল্লাহর কাছ থেকে তাদের কাছে কোনো খবর আসেনি, আর কথাটা যে সত্য তার কোনো প্রমাণও তাদের হাতে নেই। বাগাভী সোজা বলেন, তারা জেনেশুনে এ কথা বলেনি। কুরতুবী জানান, এখানে 'মিন' শব্দটি ব্যাকরণের দিক থেকে অতিরিক্ত। আর তারা যা বলেছে, সন্দেহের মধ্যে থেকেই বলেছে।"
          },
          {
            "en": "In hum illa yazunnun: they only suppose. At-Tabari: they are only in supposition and doubt about it, and Allah reports that they were confused about the truth of what their tongues pronounced. Ibn Kathir glosses it as they fancy and imagine; the Muyassar, they speak only from supposition, fancy and imagination. As-Sa'di draws the consequence: they denied the return and belied the truthful messengers with no evidence that led them there and no proof. The same root returns on the Day itself in 45:32, which is left to its own article.",
            "bn": "ইন হুম ইল্লা ইয়াযুন্নূন: তারা কেবল ধারণা করে। তাবারী বলেন, এ ব্যাপারে তারা কেবল ধারণা আর সন্দেহের মধ্যে আছে। আল্লাহ জানাচ্ছেন, মুখে তারা যা উচ্চারণ করে, তার সত্যতা নিয়ে নিজেরাই দিশাহারা। ইবন কাসীরের ব্যাখ্যা: তারা কল্পনা করে, মনগড়া ধারণা করে। মুয়াসসার বলে, তারা কথা বলে শুধু ধারণা, কল্পনা আর খেয়াল থেকে। সা'দী এর পরিণতি টানেন: কোনো দলিল ছাড়া, কোনো প্রমাণ ছাড়া তারা আখিরাত অস্বীকার করেছে, সত্যবাদী রাসূলদের মিথ্যা বলেছে। একই ধাতু আবার ফিরে আসে খোদ কিয়ামতের দিনে, ৪৫:৩২ আয়াতে। সে আলোচনা সে আয়াতের প্রবন্ধেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursing the Times Today",
          "bn": "আজকের দিনে সময়কে দোষ দেওয়া"
        },
        "p": [
          {
            "en": "The verse quotes the creed of people who denied the raising, and the commentators identify them as the idolaters of the Arabs and those who shared their view. It describes what it describes, and it licenses nothing against any living person or community. No one is to be labelled, scorned or harmed on its strength, including a neighbour or relative who doubts the Hereafter or denies it. The verse's own reply is a judgement on a claim: there is no knowledge behind it, only supposing.",
            "bn": "আয়াতটি পুনরুত্থান অস্বীকারকারী একদল মানুষের বিশ্বাস উদ্ধৃত করে। তাফসীরকারেরা তাদের চিনিয়েছেন আরবের মুশরিক আর তাদের সমমনাদের হিসেবে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর জোরে কাউকে তকমা দেওয়া, তুচ্ছ করা বা কষ্ট দেওয়া চলে না, আখিরাত নিয়ে সন্দেহ করেন বা অস্বীকার করেন এমন প্রতিবেশী বা আত্মীয়কেও নয়। আয়াতের নিজের জবাব একটি দাবির উপর রায়: এর পেছনে কোনো জ্ঞান নেই, আছে শুধু ধারণা।"
          },
          {
            "en": "For a believer the verse reaches closer than it first seems. Few Muslims would say there is only this life, yet many say the times are cruel, that the years stole something, that a day was cursed. The hadith quoted above treats such words as reaching past time to the One who turns the night and day. A plain habit follows: when something hurts, remember who the true Doer is, and live as someone who expects to return to Him.",
            "bn": "একজন মুমিনের জন্য আয়াতটি প্রথম দেখায় যতটা মনে হয়, তার চেয়ে বেশি কাছে এসে দাঁড়ায়। এই জীবনই সব, এমন কথা খুব কম মুসলমানই বলবেন। কিন্তু সময়টা বড় নিষ্ঠুর, বছরগুলো কিছু কেড়ে নিয়ে গেল, দিনটাই অলক্ষুনে, এমন কথা অনেকেই বলি। উপরের হাদীস বলে, এ ধরনের কথা সময়কে পেরিয়ে গিয়ে পৌঁছায় তাঁর কাছে, যিনি রাত আর দিনকে ঘোরান। এখান থেকে একটি সহজ অভ্যাস বেরিয়ে আসে। কষ্ট এলে মনে করুন প্রকৃত কর্তা কে, আর এমনভাবে বাঁচুন যেন তাঁর কাছেই ফিরে যাওয়ার অপেক্ষায় আছেন।"
          }
        ]
      }
    ]
  },
  "45:26": {
    "sections": [
      {
        "h": {
          "en": "A Reply to a Dare",
          "bn": "চ্যালেঞ্জের জবাব"
        },
        "p": [
          {
            "en": "Quli Allahu yuhyikum thumma yumitukum thumma yajma'ukum ila yawmi al-qiyamati la rayba fihi: say, Allah gives you life, then causes you to die, then gathers you to the Day of Resurrection, about which there is no doubt. The verse ends: but most people do not know. Its eighteen Arabic words answer a challenge quoted in 45:25, where clear verses are recited and the listeners have one reply: bring our fathers, if you are truthful. At-Tabari identifies the audience here by that challenge: the idolaters who deny the raising and who said those words to the Prophet ﷺ.",
            "bn": "কুলিল্লাহু ইউহয়ীকুম সুম্মা ইউমীতুকুম সুম্মা ইয়াজমাউকুম ইলা ইয়াওমিল কিয়ামাতি লা রাইবা ফীহ: বলুন, আল্লাহই তোমাদের জীবন দেন, তারপর মৃত্যু দেন, তারপর তোমাদের একত্র করবেন কিয়ামতের দিনের দিকে, যাতে কোনো সন্দেহ নেই। আয়াতের শেষ কথা: কিন্তু অধিকাংশ মানুষ জানে না। আরবিতে আঠারোটি শব্দ। এগুলো ৪৫:২৫ আয়াতে বলা এক চ্যালেঞ্জের জবাব। সেখানে স্পষ্ট আয়াত পড়ে শোনানো হয়, আর শ্রোতাদের মুখে একটাই কথা: সত্যবাদী হলে আমাদের বাপদাদাদের নিয়ে এসো। তাবারী সেই চ্যালেঞ্জ দিয়েই এখানকার শ্রোতাদের চিনিয়ে দেন। তারা পুনরুত্থান অস্বীকারকারী মুশরিক, নবী ﷺ-কে তারাই কথাটা বলেছিল।"
          },
          {
            "en": "On 45:25 the commentators fill in the demand. In at-Tabari's paraphrase they say: bring us our fathers who have perished, alive, and raise them for us, so that we may accept what you say about our being raised. As-Sa'di weighs the motive. They made the truthfulness of Allah's messengers depend on bringing their fathers, he says, and they were lying in what they said, for their aim was to push the messengers' call away, not to make the truth clear.",
            "bn": "দাবিটা কী ছিল, ৪৫:২৫ আয়াতের আলোচনায় তাফসীরকারেরা তা খুলে বলেন। তাবারীর ভাষায় তারা বলছে: আমাদের যে বাপদাদারা মারা গেছে তাদের জীবিত করে এনে দাও, আমাদের সামনে তুলে দাঁড় করাও। তাহলে আমাদের আবার ওঠানো হবে বলে তুমি যা বলছ, তা মেনে নেব। সা'দী তাকান উদ্দেশ্যের দিকে। তিনি বলেন, আল্লাহর রাসূলদের সত্যবাদিতাকে তারা বাপদাদাদের ফিরিয়ে আনার শর্তে বেঁধে দিয়েছিল। এ কথায় তারা মিথ্যাবাদী ছিল। সত্য স্পষ্ট করা তাদের লক্ষ্য ছিল না, লক্ষ্য ছিল রাসূলদের দাওয়াত ঠেকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Call It an Argument",
          "bn": "একে যুক্তি বলা কেন"
        },
        "p": [
          {
            "en": "Verse 45:25 calls the demand their hujja, their argument. Al-Qurtubi takes up that word while commenting on 45:26, quoting az-Zamakhshari, who raises the question himself: why is it called an argument when it is nothing of the kind? He offers three answers. They presented it the way a person with a case presents his proof, so it was given that name in mockery. Or it was an argument in their own reckoning. Or the phrase works like a line of poetry in which the greeting people exchange is a painful blow.",
            "bn": "৪৫:২৫ আয়াতে তাদের দাবিটাকে বলা হয়েছে 'হুজ্জাত', মানে যুক্তি। কুরতুবী শব্দটি নিয়ে কথা বলেন ৪৫:২৬ আয়াতের আলোচনায়, যামাখশারীর উদ্ধৃতি দিয়ে। প্রশ্নটা যামাখশারী নিজেই তোলেন: এটা তো কোনো যুক্তি নয়, তবু একে যুক্তি বলা হলো কেন? তিনি তিনটি উত্তর দেন। প্রথমত, মানুষ যেভাবে প্রমাণ পেশ করে, তারা কথাটা সেভাবেই পেশ করেছিল। তাই বিদ্রূপ করে একে এই নাম দেওয়া হয়েছে। অথবা তাদের নিজেদের হিসাবে এটা যুক্তিই ছিল। অথবা কথাটা কবিতার সেই পঙ্‌ক্তির মতো, যেখানে মানুষের পরস্পরের সালাম হলো যন্ত্রণাদায়ক আঘাত।"
          },
          {
            "en": "On the third answer, the sense is that their argument was nothing except what is no argument. Az-Zamakhshari then states what the wording is meant to convey: that they have no argument at all. A reader can see why. A demand can sound final and still prove nothing. That the fathers are not standing there alive shows only that they have not been brought back yet. It leaves untouched the question the recited verses had raised, whether He who made those fathers is able to raise them.",
            "bn": "তৃতীয় উত্তরে অর্থ দাঁড়ায়: যা যুক্তিই নয়, তা ছাড়া তাদের আর কোনো যুক্তি ছিল না। এরপর যামাখশারী বলে দেন কথাটার আসল উদ্দেশ্য কী: তাদের হাতে আদৌ কোনো যুক্তি নেই। কেন নেই, পাঠক তা নিজেই ধরতে পারেন। কোনো দাবি শুনতে চূড়ান্ত মনে হতে পারে, অথচ তাতে কিছুই প্রমাণ হয় না। বাপদাদারা জীবিত হয়ে সামনে দাঁড়িয়ে নেই, এতে শুধু এটুকু বোঝা যায় যে তাদের এখনো ফেরানো হয়নি। যে প্রশ্ন আয়াতগুলো তুলেছিল, তা যেমন ছিল তেমনই থাকে: যিনি তাদের বানিয়েছেন, তিনি কি তাদের আবার ওঠাতে পারেন?"
          }
        ]
      },
      {
        "h": {
          "en": "The Life Already Witnessed",
          "bn": "যে জীবন চোখের সামনে"
        },
        "p": [
          {
            "en": "The reply opens with what the listeners already have. Ibn Kathir explains yuhyikum, He gives you life, this way: as you witness, He brings you out of non-existence into existence. He sets 2:28 beside it: how can you disbelieve in Allah, when you were dead and He gave you life, then He causes you to die, then He gives you life? Whoever is able to begin, he argues, is able to repeat, all the more so. And he quotes 30:27: it is He who begins creation, then repeats it, and that is easier for Him.",
            "bn": "জবাব শুরু হয় এমন জিনিস দিয়ে, যা শ্রোতাদের হাতেই আছে। 'ইউহয়ীকুম', তিনি তোমাদের জীবন দেন, কথাটা ইবন কাসীর এভাবে বোঝান: তোমরা তো দেখতেই পাচ্ছ, তিনি তোমাদের অনস্তিত্ব থেকে অস্তিত্বে আনেন। পাশে তিনি রাখেন ২:২৮ আয়াত: তোমরা আল্লাহকে অস্বীকার করো কীভাবে? তোমরা ছিলে মৃত, তিনি তোমাদের জীবন দিলেন, তারপর মৃত্যু দেবেন, তারপর আবার জীবন দেবেন। তাঁর যুক্তি হলো, যিনি শুরু করতে পারেন, তিনি আবারও করতে পারেন, বরং আরও বেশি করেই পারেন। এরপর তিনি আনেন ৩০:২৭: তিনিই সৃষ্টির সূচনা করেন, তারপর তা আবার করেন, আর এটা তাঁর জন্য আরও সহজ।"
          },
          {
            "en": "Al-Qurtubi fixes the starting point in the body: He gives you life, he writes, means after you were lifeless drops. At-Tabari looks instead at how long life lasts. Allah keeps you alive in this world for as long as He wills to keep you alive, then causes you to die in it when He wills. The Muyassar follows the same line. So one verb is read from two sides, as a beginning given to what had no life, and as a span whose length is not ours to set.",
            "bn": "কুরতুবী শুরুটা দেখান মানুষের শরীরে। তিনি লেখেন, তোমাদের জীবন দেন মানে তোমরা প্রাণহীন শুক্রবিন্দু ছিলে, তারপর জীবন দিয়েছেন। তাবারীর নজর জীবনের মেয়াদের দিকে। আল্লাহ যতদিন চান ততদিন দুনিয়ায় তোমাদের বাঁচিয়ে রাখেন, তারপর যখন চান এখানেই তোমাদের মৃত্যু দেন। মুয়াসসারও এই পথেই হাঁটে। একই ক্রিয়াকে তাই দুই দিক থেকে পড়া হলো। একদিকে তা প্রাণহীন জিনিসকে দেওয়া এক সূচনা। অন্যদিকে তা এমন এক মেয়াদ, যার দৈর্ঘ্য ঠিক করা আমাদের হাতে নেই।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or reports an occasion for it. Ibn Kathir's reasoning does have a companion in a general narration, one not tied to this verse. Al-Bukhari (4974) records divine words, relayed by the Prophet ﷺ, that count denial of the second creation as a lie told against Allah, since the first was no easier for Him. The reflection on 30:27 gives the wording, and it also takes up what easier can mean when nothing is hard for Allah.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না, নাযিলের কোনো প্রেক্ষাপটও বলে না। তবে ইবন কাসীরের যুক্তির কাছাকাছি কথা আছে একটি সাধারণ বর্ণনায়, যা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী (৪৯৭৪) নবী ﷺ-এর মাধ্যমে আল্লাহর কথা বর্ণনা করেছেন। সেখানে দ্বিতীয়বার সৃষ্টিকে অস্বীকার করা আল্লাহর নামে মিথ্যা বলার মধ্যে গণ্য, কারণ প্রথমবার সৃষ্টি তাঁর জন্য বেশি সহজ ছিল না। হাদীসটির ভাষ্য আছে ৩০:২৭ আয়াতের আলোচনায়। আল্লাহর জন্য যখন কিছুই কঠিন নয়, তখন 'আরও সহজ' মানে কী, সে কথাও সেখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From What They Already Grant",
          "bn": "যেটুকু তারা মানে, সেখান থেকে"
        },
        "p": [
          {
            "en": "How does this answer the demand? Nobody's father is produced. Az-Zamakhshari, as al-Qurtubi quotes him, asks exactly this and answers in steps. They denied the raising, called the messengers liars, and thought their own words a silencing blow. So they were held to something they themselves admit: that it is Allah who gives them life and then causes them to die. Joined to it is something they would have to admit if they were fair and listened to the caller to truth: that He will gather them on the Day of Resurrection.",
            "bn": "এতে দাবির জবাব হলো কীভাবে? কারও বাবাকে তো এনে দেখানো হলো না। কুরতুবীর উদ্ধৃতিতে যামাখশারী ঠিক এ প্রশ্নটাই তোলেন, আর জবাব দেন ধাপে ধাপে। তারা পুনরুত্থান অস্বীকার করেছে, রাসূলদের মিথ্যাবাদী বলেছে, আর ভেবেছে তাদের কথায় প্রতিপক্ষের মুখ বন্ধ হয়ে যাবে। তাই তাদের ধরা হলো তাদেরই মেনে নেওয়া কথা দিয়ে: আল্লাহই তাদের জীবন দেন, তারপর মৃত্যু দেন। এর সঙ্গে জুড়ে দেওয়া হলো আরেকটি কথা। তারা ইনসাফ করলে আর সত্যের আহ্বানে কান দিলে সেটাও মানতে বাধ্য হতো: কিয়ামতের দিনে তিনি তাদের একত্র করবেন।"
          },
          {
            "en": "Then comes the last step. Whoever is able to do that is able to bring their fathers, and it would be the easiest of things for Him. The demand is met by something larger than itself. They asked for some of the dead, and the verse speaks of a gathering that takes in the askers too. If the fathers do not appear on the day they are called for, no lack of power explains it.",
            "bn": "এরপর শেষ ধাপ। যিনি এটা করতে পারেন, তিনি তাদের বাপদাদাদেরও আনতে পারেন, আর তা তাঁর জন্য সবচেয়ে সহজ কাজ। দাবির জবাব এলো দাবির চেয়েও বড় কিছু দিয়ে। তারা চেয়েছিল কয়েকজন মৃত মানুষকে। আয়াত জানাচ্ছে এমন এক সমাবেশের কথা, যেখানে দাবিদারেরা নিজেরাও থাকবে। যেদিন ডাকা হলো সেদিন বাপদাদারা হাজির না হলে তার কারণ ক্ষমতার অভাব নয়।"
          },
          {
            "en": "A reader may pause here, for 45:24 has just quoted people who say that nothing destroys them except time. How then do they admit that Allah gives death? The commentaries on 45:26 do not raise the question. On the earlier verse, though, al-Qurtubi says the idolaters were of several kinds, and some affirmed a Maker while denying the raising; the reflection on 45:24 sets this out. The reasoning al-Qurtubi quotes from az-Zamakhshari seems to fit such people most directly. That is this article's own inference, not a statement of either.",
            "bn": "পাঠক এখানে একটু থামতে পারেন। একটু আগেই তো ৪৫:২৪ আয়াতে এমন লোকের কথা এসেছে, যারা বলে কাল ছাড়া আর কিছু আমাদের ধ্বংস করে না। তাহলে আল্লাহ মৃত্যু দেন, এ কথা তারা মানে কীভাবে? ৪৫:২৬ আয়াতের তাফসীরগুলো এ প্রশ্ন তোলে না। তবে আগের আয়াতে কুরতুবী বলেছেন, মুশরিকেরা কয়েক রকমের ছিল। কেউ কেউ স্রষ্টাকে মানত, কিন্তু পুনরুত্থান মানত না। ৪৫:২৪ আয়াতের আলোচনায় তা বলা আছে। কুরতুবী যামাখশারীর যে যুক্তি উদ্ধৃত করেছেন, তা সম্ভবত এদের সঙ্গেই সবচেয়ে সোজাসুজি মেলে। এটা এই লেখার নিজের অনুমান, তাঁদের কারও কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered For a Fixed Day",
          "bn": "ঠিক করা দিনের জন্য সমাবেশ"
        },
        "p": [
          {
            "en": "Thumma yajma'ukum ila yawmi al-qiyama: then He gathers you to the Day of Resurrection. Ibn Kathir finds the direct answer here. He gathers you only for the Day of Resurrection, he writes; He does not return you in this world, for you to say, bring our fathers if you are truthful. What was recited to them, as at-Tabari explains on 45:25, was that Allah will raise His creation after their death and gather them before Him on the Day of Resurrection for reward and punishment.",
            "bn": "সুম্মা ইয়াজমাউকুম ইলা ইয়াওমিল কিয়ামাহ: তারপর তিনি তোমাদের একত্র করবেন কিয়ামতের দিনের দিকে। ইবন কাসীর সরাসরি জবাবটা এখানেই পান। তিনি লেখেন, আল্লাহ তোমাদের একত্র করবেন কেবল কিয়ামতের দিনের জন্য। দুনিয়ায় তিনি তোমাদের ফিরিয়ে আনেন না যে তোমরা বলবে, সত্যবাদী হলে আমাদের বাপদাদাদের নিয়ে এসো। তাদের আসলে কী শোনানো হয়েছিল, ৪৫:২৫ আয়াতে তাবারী তা বলে দেন: আল্লাহ তাঁর সৃষ্টিকে মৃত্যুর পর আবার ওঠাবেন, আর পুরস্কার ও শাস্তির জন্য কিয়ামতের দিনে নিজের কাছে একত্র করবেন।"
          },
          {
            "en": "Ibn Kathir lines up three more passages. In 64:9 He gathers you for the Day of Gathering. In 77:12 and 77:13 the question is asked, for what day has it been deferred, and the answer comes, for the Day of Sorting. In 11:104 Allah says, We delay it only for a counted term. He adds no comment of his own to them here. Read together, they speak of a delay whose end is already settled, and what is put off to an appointed day has not been cancelled.",
            "bn": "ইবন কাসীর আরও তিনটি জায়গার কথা পাশাপাশি রাখেন। ৬৪:৯ আয়াতে তিনি তোমাদের একত্র করবেন সমাবেশের দিনের জন্য। ৭৭:১২ ও ৭৭:১৩ আয়াতে প্রশ্ন আসে, কোন দিনের জন্য তা পিছিয়ে রাখা হয়েছে? জবাব আসে, ফয়সালার দিনের জন্য। ১১:১০৪ আয়াতে আল্লাহ বলেন, আমি তা পিছিয়ে রাখি কেবল গোনা এক মেয়াদের জন্য। এখানে তিনি এগুলোর সঙ্গে নিজের কোনো মন্তব্য যোগ করেন না। একসঙ্গে পড়লে বোঝা যায়, এ দেরির শেষ কোথায় তা আগেই ঠিক করা আছে। আর যা নির্দিষ্ট দিনের জন্য তুলে রাখা হয়, তা বাতিল হয়ে যায় না।"
          },
          {
            "en": "A small word carries this sense. The verse says ila, to, where an English reader might expect on. At-Tabari explains it with li, for: He gathers you for the Day of Resurrection. Ibn Kathir's paraphrase uses the same li, and 64:9 itself has li-yawmi al-jam', for the Day of Gathering. Read this way, the Day is more than the date on which people happen to be assembled. It is what the assembling is for.",
            "bn": "ছোট্ট একটা শব্দ এই অর্থ বহন করছে। আয়াতে আছে 'ইলা', মানে দিকে। তাবারী একে বোঝান 'লি' দিয়ে, মানে জন্য: তিনি তোমাদের একত্র করবেন কিয়ামতের দিনের জন্য। ইবন কাসীরও নিজের ব্যাখ্যায় একই 'লি' ব্যবহার করেন। আর ৬৪:৯ আয়াতেই আছে 'লিইয়াওমিল জাম', সমাবেশের দিনের জন্য। এভাবে পড়লে দিনটি শুধু একটা তারিখ থাকে না, যেদিন মানুষ ঘটনাক্রমে জড়ো হবে। সবাইকে জড়ো করাই হবে ওই দিনটির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "First and Last, Small and Great",
          "bn": "আগের-পরের, ছোট-বড় সবাই"
        },
        "p": [
          {
            "en": "At-Tabari says who is gathered: all of you, the first of you and the last of you, the small and the great. Then he spells out something the verse leaves to be understood: He gathers you all alive for the Day of Resurrection. A comparison with 2:28 shows why that helps. There the step after death is He gives you life. Here the step after death is He gathers you, and the return to life is contained in it.",
            "bn": "কাদের একত্র করা হবে, তাবারী তা বলে দেন: তোমাদের সবাইকে, তোমাদের প্রথম জনকে ও শেষ জনকে, ছোটকে ও বড়কে। এরপর তিনি এমন একটা কথা খুলে বলেন, যা আয়াতে উহ্য আছে: তিনি তোমাদের সবাইকে জীবিত অবস্থায় কিয়ামতের দিনের জন্য একত্র করবেন। ২:২৮ আয়াতের সঙ্গে মেলালে কথাটার দরকার বোঝা যায়। সেখানে মৃত্যুর পরের ধাপ হলো তিনি আবার জীবন দেবেন। এখানে মৃত্যুর পরের ধাপ হলো তিনি একত্র করবেন, আর জীবন ফিরে পাওয়ার কথাটা তার ভেতরেই আছে।"
          },
          {
            "en": "The fathers belong to that gathering too. In 45:25 they were named as a test for someone else to pass, and the answer puts both generations into the same assembly, the askers beside those they asked for. The commentators do not say it in those words, yet it follows from at-Tabari's first and last. The reply also turns the conversation round. They had asked about their fathers. Three times the answer says you: He gives you life, He causes you to die, He gathers you.",
            "bn": "সেই সমাবেশে বাপদাদারাও থাকবে। ৪৫:২৫ আয়াতে তাদের কথা তোলা হয়েছিল অন্যকে পরীক্ষায় ফেলার জন্য। জবাবে দুই প্রজন্মকেই একই সমাবেশে রাখা হলো। যারা চেয়েছিল তারাও সেখানে, যাদের চেয়েছিল তারাও। তাফসীরকারেরা ঠিক এই ভাষায় বলেননি, তবে তাবারীর 'প্রথম ও শেষ' থেকে কথাটা বেরিয়ে আসে। জবাবটা আলাপের মুখও ঘুরিয়ে দেয়। তারা জিজ্ঞেস করেছিল বাপদাদাদের নিয়ে। জবাবে তিনবার বলা হলো 'তোমাদের': তোমাদের জীবন দেন, তোমাদের মৃত্যু দেন, তোমাদের একত্র করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Knowledge Is Missing",
          "bn": "কোন জ্ঞানটা নেই"
        },
        "p": [
          {
            "en": "La rayba fihi: there is no doubt in it. At-Tabari turns the statement into counsel: so do not doubt it, for the matter is as I have described to you. Then the verse says that most people do not know. In 45:24 the deniers were told that they have no knowledge of this, and here the lack is named again. The Day is certain in itself, and what is lacking lies with those who hear of it. How many people fail to know it takes nothing away from its coming.",
            "bn": "লা রাইবা ফীহ: এতে কোনো সন্দেহ নেই। তাবারী কথাটাকে উপদেশে রূপ দেন: তাই এ নিয়ে সন্দেহ কোরো না, ব্যাপারটা তেমনই, যেমন আমি তোমাদের বলেছি। এরপরই আয়াত বলে, অধিকাংশ মানুষ জানে না। ৪৫:২৪ আয়াতে অস্বীকারকারীদের বলা হয়েছিল, এ ব্যাপারে তাদের কোনো জ্ঞান নেই। এখানে সেই ঘাটতির কথাই আবার এলো। দিনটি নিজে নিশ্চিত। ঘাটতি আছে তাদের মধ্যে, যারা এর কথা শোনে। কত মানুষ তা জানে না, তাতে দিনটির আসা একটুও আটকায় না।"
          },
          {
            "en": "What is it that they do not know? The commentators answer differently. At-Tabari: most people, meaning those who deny the raising, do not know the reality of it, nor that Allah will give them life after their death. Al-Qurtubi: they do not know that Allah brings them back as He began them. The Muyassar: they do not know Allah's power to cause them to die and then to raise them. One names the event, one the likeness between the first making and the second, one the power behind both.",
            "bn": "তারা ঠিক কী জানে না? তাফসীরকারদের উত্তর আলাদা। তাবারী বলেন, অধিকাংশ মানুষ মানে যারা পুনরুত্থান অস্বীকার করে। তারা এর আসল সত্যটা জানে না, আর মৃত্যুর পর আল্লাহ যে তাদের জীবিত করবেন তাও জানে না। কুরতুবী বলেন, তারা জানে না যে আল্লাহ তাদের যেভাবে শুরু করেছিলেন সেভাবেই ফিরিয়ে আনবেন। মুয়াসসার বলে, তাদের মৃত্যু দেওয়া আর তারপর আবার ওঠানোর যে ক্ষমতা আল্লাহর আছে, তারা তা জানে না। একজন বলেন ঘটনাটির কথা, একজন প্রথম ও দ্বিতীয় সৃষ্টির মিলের কথা, আরেকটি তাফসীর এ দুয়ের পেছনের ক্ষমতার কথা।"
          },
          {
            "en": "Ibn Kathir follows the not knowing to its result. For this reason, he writes, they deny the return and think it far-fetched that bodies should rise. He then quotes 70:6 and 70:7: they see it as far away, and We see it as near. His explanation sets two groups apart. They consider its happening remote, while the believers consider it easy and near.",
            "bn": "এই না-জানার ফল কী, ইবন কাসীর তা দেখান। তিনি লেখেন, এ কারণেই তারা আখিরাতে ফিরে যাওয়া অস্বীকার করে, আর মৃত শরীর আবার উঠে দাঁড়াবে, এটাকে সুদূরপরাহত মনে করে। এরপর তিনি আনেন ৭০:৬ ও ৭০:৭ আয়াত: তারা একে দেখে দূরে, আর আমি একে দেখি কাছে। তাঁর ব্যাখ্যায় দুই দলের দেখা আলাদা। অস্বীকারকারীরা ভাবে, এটা ঘটা সুদূরের ব্যাপার। মুমিনেরা একে দেখে সহজ আর কাছের।"
          },
          {
            "en": "At-Tabari's note also keeps the phrase from being turned on people at large, since he ties it to those who deny the raising. The verse describes that denial and the lack of knowledge beneath it, and it licenses nothing against any living person or community. A neighbour who doubts the Hereafter is still owed honesty and kindness. Someone who asks how the dead could rise can be answered as this verse answers, with reasons.",
            "bn": "তাবারীর কথাটা আরেকটা কাজ করে। তিনি একে বেঁধে দেন পুনরুত্থান অস্বীকারকারীদের সঙ্গে, তাই কথাটা যার-তার উপর চাপানোর সুযোগ থাকে না। আয়াতটি সেই অস্বীকার আর তার পেছনের না-জানার বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আখিরাত নিয়ে সন্দেহে থাকা প্রতিবেশীও আমাদের সততা আর ভালো ব্যবহারের হকদার। মৃতরা কীভাবে উঠবে, কেউ এ প্রশ্ন করলে এ আয়াতের মতোই যুক্তি দিয়ে জবাব দেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Knowing Becomes Preparing",
          "bn": "জানা যখন প্রস্তুতি হয়ে ওঠে"
        },
        "p": [
          {
            "en": "As-Sa'di's comment on this verse is a single sentence. Had knowledge of the Last Day reached their hearts, he says, they would have done deeds for it and made ready for it. He is speaking of those who do not know, and a reader can hardly keep the sentence at a distance. The knowledge he describes is the kind that arrives in the heart, and he recognises it by what it produces: work done for that Day, and readiness.",
            "bn": "এ আয়াতে সা'দীর মন্তব্য মাত্র এক বাক্যের। তিনি বলেন, আখিরাতের জ্ঞান যদি তাদের অন্তরে পৌঁছাত, তাহলে তারা এর জন্য আমল করত, এর জন্য প্রস্তুত হতো। তিনি বলছেন তাদের কথা, যারা জানে না। তবু পাঠকের পক্ষে বাক্যটাকে নিজের থেকে দূরে রাখা কঠিন। তিনি যে জ্ঞানের কথা বলছেন, তা অন্তরে পৌঁছায়। আর সে জ্ঞান চেনা যায় তার ফল দেখে: সেই দিনের জন্য আমল, আর প্রস্তুতি।"
          },
          {
            "en": "That gives a believer something to check. I can affirm the Day with my tongue and still spend the week as though nothing were coming. The verse suggests where to begin: with the life I already hold, which I did not start and whose length I do not set. The One who gave it is the One who gathers. A debt settled, a wrong put right, a prayer given its due time, a du'a for parents who have died: each is a small way of getting ready for a Day about which there is no doubt.",
            "bn": "এতে একজন মুমিনের নিজেকে যাচাই করার সুযোগ আছে। আমি মুখে সেই দিনের কথা মানতে পারি, আবার সপ্তাহটা এমনভাবে কাটাতে পারি যেন সামনে কিছুই নেই। কোথা থেকে শুরু করব, আয়াতটি তা ধরিয়ে দেয়: যে জীবন এখন আমার হাতে, সেখান থেকে। এ জীবন আমি শুরু করিনি, এর মেয়াদও আমি ঠিক করি না। যিনি তা দিয়েছেন, তিনিই একত্র করবেন। একটা ঋণ শোধ করা, কারও উপর করা অন্যায় শুধরে নেওয়া, সময়মতো নামাজ পড়া, মৃত বাবা-মায়ের জন্য দোয়া করা: যে দিনে কোনো সন্দেহ নেই, এর প্রতিটিই তার জন্য ছোট ছোট প্রস্তুতি।"
          }
        ]
      }
    ]
  },
  "45:27": {
    "sections": [
      {
        "h": {
          "en": "Ten Words After the Answer",
          "bn": "জবাবের পরে দশটি শব্দ"
        },
        "p": [
          {
            "en": "Wa lillahi mulku as-samawati wal-ard, wa yawma taqumu as-sa'atu yawma'idhin yakhsaru al-mubtilun: and to Allah belongs the dominion of the heavens and the earth, and on the Day the Hour is established, that Day the people of falsehood will lose. Ten Arabic words in two clauses. The verse comes straight after 45:24 to 45:26, where the deniers say that only time destroys them and demand that their forefathers be brought back, and the reply is given that Allah gives life, gives death and gathers them for the Day of Resurrection.",
            "bn": "ওয়া লিল্লাহি মুলকুস সামাওয়াতি ওয়াল আরদ, ওয়া ইয়াওমা তাকূমুস সা'আতু ইয়াওমাইযিন ইয়াখসারুল মুবতিলূন: আকাশ ও জমিনের রাজত্ব আল্লাহরই, আর যেদিন কিয়ামত কায়েম হবে, সেদিন বাতিলপন্থীরা ক্ষতিগ্রস্ত হবে। আরবিতে মাত্র দশটি শব্দ, দুটি বাক্যাংশে ভাগ করা। আয়াতটি আসে ৪৫:২৪ থেকে ৪৫:২৬ আয়াতের ঠিক পরে। সেখানে অস্বীকারকারীরা বলে, কাল ছাড়া আর কিছু আমাদের ধ্বংস করে না। তারা দাবি তোলে, আমাদের বাপদাদাদের ফিরিয়ে আনো। জবাবে বলা হয়, আল্লাহই জীবন দেন, তিনিই মৃত্যু দেন, আর তিনিই তোমাদের কিয়ামতের দিনে একত্র করবেন।"
          },
          {
            "en": "The verse adds to that reply rather than repeating it. Ibn Kathir joins its two halves with a single phrase. Allah tells us, he writes, that He is the owner of the heavens and the earth and the one who rules over them in this world and in the Hereafter, and for this reason He said: and on the Day the Hour is established. He does not spell the link out any further. In his reading the dominion comes first, and the Day is introduced as following from it.",
            "bn": "আয়াতটি আগের জবাবের পুনরাবৃত্তি করে না, তার সঙ্গে নতুন কথা জোড়ে। ইবন কাসীর এর দুই অংশকে একটিমাত্র কথায় বেঁধে দেন। তিনি লেখেন, আল্লাহ জানাচ্ছেন যে তিনিই আকাশ ও জমিনের মালিক, দুনিয়া ও আখিরাতে দুটোরই শাসক। আর এ কারণেই তিনি বলেছেন: যেদিন কিয়ামত কায়েম হবে। সম্পর্কটা তিনি এর বেশি খুলে বলেন না। তাঁর পাঠে রাজত্বের কথা আসে আগে, আর সেই দিনটিকে আনা হয় তারই ফল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sovereignty Turned Into Argument",
          "bn": "রাজত্ব থেকে যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari renders mulk as sultan, sovereign authority over the seven heavens and the earth, and at once turns it into an argument. The authority is His, he says, and not that of what you claim as His partner and worship besides Him. The gods and rivals you call on are themselves inside His dominion, and His rule runs over them. How then can something in that position be His partner? And how can you worship it, and leave the worship of Him who owns you and owns what you worship as well?",
            "bn": "তাবারী মুলক শব্দের অর্থ করেন সুলতান, অর্থাৎ সাত আসমান ও জমিনের উপর সার্বভৌম কর্তৃত্ব। তারপর সঙ্গে সঙ্গেই এ থেকে যুক্তি দাঁড় করান। তিনি বলেন, এ কর্তৃত্ব আল্লাহর। তোমরা যাকে তাঁর শরিক বলে দাবি করো, তাঁকে ছেড়ে যার ইবাদত করো, এ কর্তৃত্ব তার নয়। যেসব উপাস্য আর প্রতিদ্বন্দ্বীকে তোমরা ডাকো, তারা নিজেরাই তাঁর রাজত্বের ভেতরে, তাদের উপরও তাঁর হুকুম চলে। তাহলে এমন অবস্থানের কেউ কীভাবে তাঁর শরিক হয়? আর যিনি তোমাদের মালিক, তোমাদের উপাস্যদেরও মালিক, তাঁর ইবাদত ছেড়ে তোমরা কীভাবে ওদের ইবাদত করো?"
          },
          {
            "en": "The others keep to description. Al-Qurtubi qualifies the dominion with two words: in creation and in ownership, khalqan wa mulkan. The Muyassar adds a third: the seven heavens and the earth are His in creation, ownership and servitude, 'ubudiyya. Ibn Kathir, as quoted above, has Him as owner and as ruler in both worlds. As-Sa'di speaks of the breadth of His dominion and of His being alone in disposing of affairs and managing them at all times.",
            "bn": "বাকিরা শুধু বর্ণনা দিয়েই থামেন। কুরতুবী রাজত্বের সঙ্গে দুটি শব্দ জোড়েন: খালকান ওয়া মুলকান, সৃষ্টি হিসেবে আর মালিকানা হিসেবে। মুয়াসসার যোগ করে তৃতীয়টি। তার ভাষায় সাত আসমান ও জমিন আল্লাহর সৃষ্টি, তাঁর মালিকানা, আর সবই তাঁর বন্দেগিতে নিয়োজিত, যাকে বলে উবূদিয়্যা। ইবন কাসীরের কথা আগেই এসেছে: তাঁর ভাষায় আল্লাহ দুই জগতেরই মালিক ও শাসক। সা'দী বলেন তাঁর রাজত্বের ব্যাপকতার কথা, আর সব সময় সব কিছুর পরিচালনা ও ব্যবস্থাপনায় তিনি যে একা, সে কথা।"
          },
          {
            "en": "These are differences of emphasis, and they are worth keeping apart. At-Tabari reads the clause as a refutation aimed at those who give Allah partners. Al-Qurtubi and the Muyassar list the ways in which things belong to Him. Ibn Kathir and as-Sa'di stress rule across time, Ibn Kathir carrying it explicitly into the Hereafter. None of the texts consulted here ranks one reading over another, and this article does not rank them either.",
            "bn": "পার্থক্যগুলো আসলে জোর কোথায় পড়ছে, তার। তবু এগুলো আলাদা করে বুঝে রাখা দরকার। তাবারী বাক্যটিকে পড়েন আল্লাহর সঙ্গে শরিককারীদের বিরুদ্ধে খণ্ডন হিসেবে। কুরতুবী ও মুয়াসসার গুনে দেখান কোন কোন দিক থেকে সবকিছু তাঁর। ইবন কাসীর ও সা'দী জোর দেন সব কালে তাঁর শাসনের উপর, আর ইবন কাসীর সেটাকে স্পষ্ট করে আখিরাত পর্যন্ত টেনে নেন। সংগৃহীত কোনো তাফসীর একটি পাঠকে অন্যটির উপরে রাখে না। এ লেখাও রাখছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day Named Twice",
          "bn": "দুবার উচ্চারিত দিন"
        },
        "p": [
          {
            "en": "The Arabic names the day twice: wa yawma taqumu as-sa'atu, and on the Day the Hour is established, then yawma'idhin, on that Day. Al-Qurtubi explains the structure. The first yawm is in the accusative, governed by yakhsaru, will lose, and yawma'idhin is either a repetition for emphasis or a substitute for the first, a badal. He then records a second view under the words it was said: that the sense is and His is the dominion on the Day the Hour is established, with yakhsaru governing yawma'idhin.",
            "bn": "আরবিতে দিনটির নাম আসে দুবার। প্রথমে ওয়া ইয়াওমা তাকূমুস সা'আহ, যেদিন কিয়ামত কায়েম হবে। তারপর ইয়াওমাইযিন, সেদিন। কুরতুবী গঠনটা ব্যাখ্যা করেন। তাঁর মতে প্রথম ইয়াওম শব্দটি মানসূব, তাকে নিয়ন্ত্রণ করছে ইয়াখসারু, অর্থাৎ ক্ষতিগ্রস্ত হবে। আর ইয়াওমাইযিন হয় জোর দেওয়ার জন্য পুনরাবৃত্তি, নয়তো প্রথমটির বদল। এরপর 'বলা হয়েছে' কথাটি দিয়ে তিনি দ্বিতীয় একটি মত আনেন। সেই মতে অর্থ দাঁড়ায়: যেদিন কিয়ামত কায়েম হবে, সেদিনের রাজত্বও তাঁরই। তখন ইয়াখসারু নিয়ন্ত্রণ করে ইয়াওমাইযিনকে।"
          },
          {
            "en": "On the first construction the verse makes two statements, one about dominion and one about loss, and the doubled day presses the second home. On the second, the Day itself falls within what belongs to Allah, and the loss is then announced for it. Al-Qurtubi gives the first as his own analysis and reports the second without endorsing or rejecting it. Both are kept here as he gives them.",
            "bn": "প্রথম গঠন অনুযায়ী আয়াতে দুটি আলাদা কথা: একটি রাজত্বের, একটি ক্ষতির। আর দুবার বলা দিনটি দ্বিতীয় কথাটিকে আরও জোরালো করে। দ্বিতীয় গঠন অনুযায়ী সেই দিনটিও আল্লাহর রাজত্বের অংশ, তারপর সেদিনের ক্ষতির ঘোষণা আসে। কুরতুবী প্রথমটিকে নিজের বিশ্লেষণ হিসেবে দেন, আর দ্বিতীয়টি উল্লেখ করেন গ্রহণ বা খণ্ডন না করে। দুটোকেই এখানে তাঁর দেওয়া রূপেই রাখা হলো।"
          },
          {
            "en": "What the Hour's being established involves is described in similar terms. At-Tabari: the Hour comes in which Allah raises the dead from their graves and gathers them for the standing of presentation, mawqif al-'ard. The Muyassar: the dead are raised from their graves and brought to account. As-Sa'di: He gathers all creatures for the standing of the Resurrection. Ibn Kathir names it simply the Day of Resurrection.",
            "bn": "কিয়ামত কায়েম হওয়ার মানে কী, সে বর্ণনা তাফসীরগুলোতে প্রায় একই রকম। তাবারীর ভাষায়, সেই সময় আসবে যখন আল্লাহ মৃতদের কবর থেকে জীবিত করে উঠাবেন আর হাজির করার জায়গায়, মাওকিফুল আরদে, একত্র করবেন। মুয়াসসার বলে, মৃতরা কবর থেকে উঠবে আর তাদের হিসাব নেওয়া হবে। সা'দীর ভাষায়, তিনি সব সৃষ্টিকে কিয়ামতের অবস্থানস্থলে জড়ো করবেন। ইবন কাসীর একে সোজাসুজি কিয়ামতের দিন বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Portraits of the Mubtilun",
          "bn": "মুবতিলূনের চার ছবি"
        },
        "p": [
          {
            "en": "Who are al-mubtilun? Ibn Kathir answers in one line: they are those who disbelieve in Allah and reject what He sent down to His messengers of clear signs and evident proofs. His English abridgement keeps the same definition, rendering the word as the followers of falsehood. The Muyassar uses almost the same words, with one change: what is rejected was sent down to His Messenger, in the singular. On this reading the mubtil is defined by what he refuses: proofs that were plain and were put in front of him.",
            "bn": "আল-মুবতিলূন কারা? ইবন কাসীর এক কথায় উত্তর দেন: যারা আল্লাহকে অস্বীকার করে, আর তিনি তাঁর রাসূলদের কাছে যে সুস্পষ্ট নিদর্শন ও পরিষ্কার প্রমাণ নাজিল করেছেন তা প্রত্যাখ্যান করে। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণেও একই সংজ্ঞা, সেখানে শব্দটির অনুবাদ বাতিলের অনুসারী। মুয়াসসারও প্রায় একই কথা বলে, বদল শুধু এক জায়গায়: তার ভাষায় প্রমাণগুলো নাজিল হয়েছে তাঁর রাসূলের কাছে, একবচনে। এ পাঠে মুবতিলের পরিচয় তার প্রত্যাখ্যান দিয়ে। প্রমাণ ছিল স্পষ্ট, তার সামনেই রাখা হয়েছিল, তবু সে ফিরিয়ে দিয়েছে।"
          },
          {
            "en": "At-Tabari defines the word by speech and worship. The mubtilun are those who dealt in falsehood in this world in their words, in their claim that Allah has a partner, and in their worship of gods besides Him. This ties the end of the verse to its beginning in his own reading, where the dominion clause was already an argument against such partners. For at-Tabari the falsehood is specific: the false word spoken about Allah, and the worship that follows from it.",
            "bn": "তাবারী শব্দটির সংজ্ঞা দেন কথা আর ইবাদত দিয়ে। মুবতিলূন তারা, যারা দুনিয়ায় বাতিলের কারবার করেছে নিজেদের কথায়, আল্লাহর শরিক আছে বলে দাবি করে, আর তাঁকে ছেড়ে অন্য উপাস্যদের ইবাদত করে। তাবারীর নিজের পাঠে এভাবে আয়াতের শেষ অংশ তার শুরুর সঙ্গে জুড়ে যায়, কারণ রাজত্বের বাক্যটিকেই তিনি আগে এমন শরিকদের বিরুদ্ধে যুক্তি হিসেবে পড়েছেন। তাঁর কাছে বাতিলটা নির্দিষ্ট: আল্লাহ সম্পর্কে বলা মিথ্যা কথা, আর সেখান থেকে জন্ম নেওয়া ইবাদত।"
          },
          {
            "en": "As-Sa'di defines them by purpose and by result. They are those who came with falsehood, al-batil, in order to refute the truth with it, and whose deeds were batila, void, because those deeds were attached to falsehood, so on the Day of Resurrection they batalat, came to nothing. Al-Baghawi is briefest: the disbelievers who are ashab al-abatil, people of falsehoods. So four portraits: the rejecter of proofs, the speaker of a false claim about Allah, whoever argues against the truth, and the holder of falsehoods. The texts set them side by side, and so does this article.",
            "bn": "সা'দী সংজ্ঞা দেন উদ্দেশ্য ও পরিণতি দিয়ে। তারা বাতিল নিয়ে এসেছিল সত্যকে খণ্ডন করার জন্য। তাদের আমলও ছিল বাতিলা, অর্থাৎ অসার, কারণ সেগুলোর ভিত্তি ছিল বাতিলের উপর। তাই কিয়ামতের দিন সেগুলো বাতালাত, অর্থাৎ নিষ্ফল হয়ে গেল। বাগাভী সবচেয়ে সংক্ষেপে বলেন: কাফেররা, যারা আসহাবুল আবাতীল, বাতিলের ধারক। তাহলে চারটি ছবি পাওয়া গেল: যে প্রমাণ ফিরিয়ে দেয়, যে আল্লাহ সম্পর্কে মিথ্যা দাবি করে, যে সত্যের বিরুদ্ধে তর্ক করে, আর যে বাতিল আঁকড়ে থাকে। তাফসীরগুলো এদের পাশাপাশি রাখে, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Places Exchanged, Deeds Undone",
          "bn": "বদলে যাওয়া ঠিকানা, নিষ্ফল আমল"
        },
        "p": [
          {
            "en": "What is lost? At-Tabari explains yakhsaru with yughbanu: they are cheated, as a trader is cheated in a bargain. The cheating lies in this, he says: those who held to the truth, al-muhiqqun, win the mubtilun's places in Paradise, and the mubtilun are given in exchange places in the Fire that had been meant for the people of truth. Their own places in Paradise are given to others. That, at-Tabari ends, is the manifest loss.",
            "bn": "ক্ষতিটা কী? তাবারী ইয়াখসারু শব্দের ব্যাখ্যা করেন ইউগবানু দিয়ে, অর্থাৎ লেনদেনে ঠকে যাওয়া। তিনি বলেন, ঠকাটা এখানে: যারা সত্যের উপর ছিল, সেই মুহিক্কূন জান্নাতে মুবতিলূনের ঠিকানাগুলো জিতে নেয়। আর বদলে মুবতিলূনকে দেওয়া হয় জাহান্নামের সেই ঠিকানাগুলো, যা রাখা ছিল সত্যপন্থীদের জন্য। জান্নাতে তাদের নিজেদের জায়গা চলে যায় অন্যদের হাতে। তাবারী শেষ করেন এই বলে: এটাই সুস্পষ্ট ক্ষতি।"
          },
          {
            "en": "Al-Qurtubi reaches the same object by grammar. The object of yakhsaru is left unstated, he notes, and the meaning is that they lose their places in Paradise. So two commentators, working by different routes, name the same thing as what is lost: a place that was there to be had. Neither text describes the loss as a mere absence of reward; both describe something that could have been theirs and passes to others or is forfeited.",
            "bn": "কুরতুবী একই জিনিসে পৌঁছান ব্যাকরণের পথে। তিনি দেখান, ইয়াখসারু ক্রিয়ার কর্ম উহ্য রাখা হয়েছে, আর অর্থ হলো: তারা জান্নাতে নিজেদের ঠিকানা হারাবে। ফলে দুই মুফাসসির দুই ভিন্ন পথে এসে একই জিনিসকে হারানো বলে চিহ্নিত করেন: এমন এক ঠিকানা, যা পাওয়ার সুযোগ ছিল। দুজনের কেউই ক্ষতিটাকে শুধু প্রতিদান না পাওয়া বলে বর্ণনা করেন না। তাঁদের বর্ণনায় এমন কিছু, যা তাদের হতে পারত, অথচ হাতছাড়া হয়ে যায় বা অন্যের কাছে চলে যায়।"
          },
          {
            "en": "As-Sa'di describes the loss differently. On the Day of Resurrection, the day on which realities become clear, their deeds came to nothing and faded away from them; the reward escaped them and they obtained painful punishment. Here what is lost is the work itself, which had no foundation. Al-Baghawi puts it in terms of disclosure: on that Day their loss becomes apparent, in that they end up in the Fire. A forfeited place, a voided work, a loss made visible: the differences stand as differences.",
            "bn": "সা'দী ক্ষতিটাকে বর্ণনা করেন অন্যভাবে। কিয়ামতের দিন, যেদিন সব বাস্তবতা স্পষ্ট হয়ে যায়, তাদের আমল নিষ্ফল হয়ে মিলিয়ে গেল। সওয়াব তাদের হাতছাড়া হলো, আর তারা পেল যন্ত্রণাদায়ক শাস্তি। এখানে হারানো জিনিস হলো আমল নিজেই, যার কোনো ভিত্তি ছিল না। বাগাভী কথাটা বলেন প্রকাশের ভাষায়: সেদিন তাদের ক্ষতি প্রকাশ পাবে, কারণ তারা গিয়ে পৌঁছাবে জাহান্নামে। হাতছাড়া ঠিকানা, নিষ্ফল আমল, প্রকাশ পাওয়া ক্ষতি। পার্থক্যগুলো পার্থক্য হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Put to a Jester",
          "bn": "এক রসিককে করা প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a report he takes from Ibn Abi Hatim. Sufyan ath-Thawri came to Madinah and heard al-Ma'afiri saying some of the things that people are made to laugh at. He said to him: O shaykh, do you not know that Allah has a day on which the people of falsehood will lose? The narrator adds that it remained recognizable in al-Ma'afiri until he went to meet Allah, Mighty and Majestic. The text does not say exactly what remained, whether the effect of the words or a changed manner.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন ইবন আবী হাতিম থেকে নেওয়া একটি বর্ণনা দিয়ে। সুফিয়ান সাওরী মদীনায় এলেন। সেখানে শুনলেন, মাআফিরী লোক-হাসানো কিছু কথা বলছেন। তিনি তাঁকে বললেন: হে শায়খ, আপনি কি জানেন না, আল্লাহর এমন এক দিন আছে যেদিন বাতিলপন্থীরা ক্ষতিগ্রস্ত হবে? বর্ণনাকারী যোগ করেন, মহান আল্লাহর সঙ্গে মিলিত হওয়া পর্যন্ত মাআফিরীর মধ্যে তা চেনা যেত। ঠিক কী চেনা যেত, কথাটার প্রভাব নাকি বদলে যাওয়া আচরণ, পাঠে তা বলা নেই।"
          },
          {
            "en": "Two things should be clear about this report. It is about later figures, not a saying of the Prophet ﷺ, and Ibn Kathir gives it with only the words Ibn Abi Hatim mentioned it, with no chain quoted and no grading. His English abridgement omits it. It is told here exactly as far as that text goes. As for hadith, none of the commentaries consulted for this verse attaches a hadith to it, so none is cited here.",
            "bn": "এ বর্ণনা সম্পর্কে দুটি কথা পরিষ্কার থাকা দরকার। এটি পরবর্তী যুগের মানুষদের ঘটনা, নবী ﷺ-এর বাণী নয়। ইবন কাসীর এটি এনেছেন শুধু এটুকু বলে যে ইবন আবী হাতিম এটি উল্লেখ করেছেন। কোনো সনদ উদ্ধৃত করেননি, এর মান নিয়েও কিছু বলেননি। তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণে বর্ণনাটি নেই। এখানে তা বলা হলো ঠিক ততটুকুই, যতটুকু ওই পাঠে আছে। আর হাদিসের ব্যাপারে: এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদিস জোড়েনি। তাই এখানে কোনো হাদিস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portrait, Not a Warrant",
          "bn": "ছবি আঁকা, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "The mubtilun are a condemned group, and this needs saying plainly. The verse speaks only of what it names: those who, in the commentators' words, rejected the proofs sent to the messengers, claimed partners for Allah, argued against the truth or held to falsehoods, and the loss that meets them on the Day of Resurrection. It licenses nothing against any living person or community. It hands no reader a list of names, and this article attaches none to it.",
            "bn": "মুবতিলূন এক নিন্দিত দল, আর কথাটা সোজাসুজি বলা দরকার। তাফসীরগুলো যা বর্ণনা করে, আয়াতও তা-ই বর্ণনা করে: মুফাসসিরদের ভাষায় যারা রাসূলদের কাছে পাঠানো প্রমাণ প্রত্যাখ্যান করেছে, আল্লাহর শরিক দাবি করেছে, সত্যের বিরুদ্ধে তর্ক করেছে বা বাতিল আঁকড়ে থেকেছে, আর কিয়ামতের দিন তাদের যে ক্ষতির মুখে পড়তে হবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো পাঠকের হাতে এ আয়াত নামের তালিকা তুলে দেয় না, আর এ লেখাও তাতে কোনো নাম জুড়ে দিচ্ছে না।"
          },
          {
            "en": "Notice also where the verse places the loss: on the Day the Hour is established, and in the dominion of Allah. The judgement belongs to the one who owns the heavens and the earth, and the time of it is that Day. Nothing in the commentaries consulted here turns the verse into a warrant for one person to declare another lost now. The surah goes on to describe that Day further in the verses that follow, which are left to their own pages.",
            "bn": "এটাও খেয়াল করুন, আয়াত ক্ষতিটাকে কোথায় রাখে: যেদিন কিয়ামত কায়েম হবে সেদিনে, আর আল্লাহর রাজত্বের ভেতরে। ফয়সালা তাঁর, যিনি আকাশ ও জমিনের মালিক, আর তার সময় সেই দিন। সংগৃহীত কোনো তাফসীর এ আয়াতকে এমন ছাড়পত্র বানায় না, যা দিয়ে একজন মানুষ আরেকজনকে এখনই ক্ষতিগ্রস্ত ঘোষণা করতে পারে। সূরাটি পরের আয়াতগুলোতে সেই দিনের আরও বর্ণনা দেয়। সেগুলোর আলোচনা তাদের নিজ নিজ পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Auditing One's Own Claims",
          "bn": "নিজের দাবির হিসাব নেওয়া"
        },
        "p": [
          {
            "en": "Turned inward, the verse asks a reader to weigh what he stands on. Each of the four portraits has a quieter form in an ordinary life: a clear reminder heard and set aside, a claim repeated because it is convenient rather than true, an argument pressed against something one knows to be right, a falsehood held because letting go of it would cost something. The commentators speak of the deniers; the reader who wants to benefit asks where his own words have drifted the same way.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি পাঠককে জিজ্ঞেস করে, সে কিসের উপর দাঁড়িয়ে আছে। চারটি ছবিরই সাধারণ জীবনে একটা চুপচাপ, ছোট রূপ আছে। স্পষ্ট উপদেশ শুনেও পাশে সরিয়ে রাখা। সত্য বলে নয়, সুবিধাজনক বলে কোনো দাবি বারবার বলা। যা সঠিক বলে জানি, তার বিরুদ্ধেই তর্ক চালিয়ে যাওয়া। ছাড়তে গেলে কিছু হারাতে হবে বলে কোনো মিথ্যা আঁকড়ে থাকা। মুফাসসিররা কথা বলেছেন অস্বীকারকারীদের নিয়ে। যে পাঠক উপকার পেতে চান, তিনি খুঁজে দেখেন, তাঁর নিজের কথাও কোথায় সেই দিকে সরে গেছে।"
          },
          {
            "en": "The verse also places that weighing inside a larger fact. The heavens and the earth already belong to Allah; nothing a person owns or argues for sits outside that. Sufyan ath-Thawri's question to al-Ma'afiri, as Ibn Kathir reports it, used this verse to stop a man in the middle of his talk. A reader can put the same question to himself before he speaks, jokes or defends a position: will this still stand on the Day when whatever rests on falsehood is lost?",
            "bn": "আয়াতটি এ যাচাইকে আরও বড় এক সত্যের ভেতরে রাখে। আকাশ ও জমিন এখনই আল্লাহর। মানুষ যা কিছুর মালিক, যা নিয়ে তর্ক করে, তার কিছুই এর বাইরে নয়। ইবন কাসীরের বর্ণনা অনুযায়ী সুফিয়ান সাওরী মাআফিরীকে কথার মাঝখানে থামাতে এ আয়াতকেই কাজে লাগিয়েছিলেন। পাঠকও কথা বলার আগে, রসিকতা করার আগে, কোনো মতের পক্ষে দাঁড়ানোর আগে নিজেকে একই প্রশ্ন করতে পারেন: যেদিন মিথ্যার উপর দাঁড়ানো সবকিছু হারিয়ে যাবে, সেদিন কি এটা টিকে থাকবে?"
          }
        ]
      }
    ]
  },
  "45:28": {
    "sections": [
      {
        "h": {
          "en": "A Plain of Kneeling Nations",
          "bn": "নতজানু জাতিদের ময়দান"
        },
        "p": [
          {
            "en": "The verse before this one ends on a loss: on the Day the Hour is established, the people of falsehood lose (45:27). This verse shows that Day: wa tara kulla ummatin jathiyatan, and you will see every nation kneeling. Kullu ummatin tud'a ila kitabiha, every nation is called to its book. Al-yawma tujzawna ma kuntum ta'malun, today you are repaid for what you used to do. A posture, a summons and a sentence; and 45:29 adds what the book does: it speaks against them with truth.",
            "bn": "আগের আয়াত শেষ হয়েছে এক ক্ষতির কথায়: যেদিন কিয়ামত কায়েম হবে, সেদিন বাতিলপন্থীরা ক্ষতিগ্রস্ত হবে (৪৫:২৭)। এই আয়াত সেই দিনটাকেই চোখের সামনে আনে। ওয়া তারা কুল্লা উম্মাতিন জাসিয়াহ: তুমি দেখবে প্রত্যেক জাতি নতজানু। কুল্লু উম্মাতিন তুদআ ইলা কিতাবিহা: প্রত্যেক জাতিকে ডাকা হবে তার কিতাবের দিকে। আল-ইয়াওমা তুজযাওনা মা কুনতুম তা'মালূন: আজ তোমাদের প্রতিদান দেওয়া হবে তোমরা যা করতে তার। একটা ভঙ্গি, একটা ডাক, একটা রায়। আর ৪৫:২৯ জানিয়ে দেয় সেই কিতাব কী করে: তা তাদের বিরুদ্ধে সত্য কথা বলে।"
          },
          {
            "en": "Who is the 'you' who sees? At-Tabari takes the address as made to the Prophet ﷺ: you will see, O Muhammad; the Muyassar likewise says, O Messenger. As-Sa'di widens it to anyone who looks on that Day, and names the purpose: Allah describes the terror of the Day of Resurrection so that His servants beware of it and prepare for it. And the nation, for at-Tabari, the Muyassar and al-Qurtubi alike, is the people of each religion and creed: communities gathered by what they followed, not countries or races.",
            "bn": "দেখবে কে? তাবারীর মতে সম্বোধনটা নবী ﷺ-কে: হে মুহাম্মাদ, তুমি দেখবে। মুয়াসসারও বলে: হে রাসূল। সা'দী পরিসরটা বড় করেন, তাঁর কাছে সম্বোধন সেদিনের প্রত্যেক দর্শকের প্রতি। উদ্দেশ্যটাও তিনি বলে দেন: আল্লাহ কিয়ামতের দিনের ভয়াবহতা বর্ণনা করছেন, যাতে বান্দারা সে দিন সম্পর্কে সাবধান হয় আর তার প্রস্তুতি নেয়। আর উম্মাহ বা জাতি বলতে তাবারী, মুয়াসসার ও কুরতুবী সবাই বোঝান প্রত্যেক মিল্লাত ও দ্বীনের অনুসারীদের। অর্থাৎ দেশ বা বংশ নয়, যার যার অনুসৃত পথের ভিত্তিতে জড়ো হওয়া দল।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings of Jathiyah",
          "bn": "জাসিয়াহ শব্দের পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts five interpretations of jathiyah. Mujahid: mustawfizah, poised and unsettled; Sufyan describes the mustawfiz as a person of whom nothing touches the ground but his knees and fingertips, and ad-Dahhak places this at the reckoning. Ibn 'Abbas: mujtami'ah, gathered, with al-Farra' explaining it as the people of every religion assembled. 'Ikrimah: mutamayyizah, set apart. Mu'arrij: khadi'ah, humbled, in the dialect of Quraysh. Al-Hasan: barikah 'ala ar-rukab, down on the knees.",
            "bn": "কুরতুবী জাসিয়াহ শব্দের পাঁচটি ব্যাখ্যা গুনে দেখান। মুজাহিদের মতে মুসতাওফিযাহ, অস্থির, উঠি-উঠি ভঙ্গি। সুফিয়ানের বর্ণনায় মুসতাওফিয সেই ব্যক্তি, যার হাঁটু আর আঙুলের ডগা ছাড়া কিছুই মাটি ছোঁয় না। দাহহাক বলেন, এটা হিসাবের সময়। ইবন আব্বাসের মতে মুজতামিআহ, একত্রে জড়ো। ফাররা এর ব্যাখ্যা দেন: প্রত্যেক ধর্মের লোক একসঙ্গে জমায়েত। ইকরিমার মতে মুতামাইয়িযাহ, আলাদা আলাদা। মুআররিজের মতে কুরাইশের ভাষায় খাদিআহ, বিনীত। হাসানের মতে বারিকাহ আলার রুকাব, হাঁটু গেড়ে বসা।"
          },
          {
            "en": "He then turns to the root. Al-juthuw is sitting on the knees, yet the original sense of jathwah, he says, is a gathering of anything, and he cites Tarafa calling two graves two jathwas of earth. The root appears in Maryam as jithiyyan, at 19:68 and 19:72. The surah is called al-Jathiyah, and this verse is the only place in the Qur'an where that form occurs. So the five readings decide what the surah's title pictures. Al-Qurtubi lists them without choosing; others do choose.",
            "bn": "এরপর তিনি শব্দের মূলে যান। আল-জুসূউ মানে হাঁটু গেড়ে বসা। তবে তাঁর কথায়, জাসওয়াহ শব্দের আদি অর্থ যেকোনো জিনিসের স্তূপ বা জটলা। প্রমাণ হিসেবে তিনি কবি তারাফার পঙক্তি আনেন, যেখানে দুটি কবরকে বলা হয়েছে মাটির দুটি জাসওয়াহ। একই ধাতু সূরা মারইয়ামে এসেছে জিসিয়্যা রূপে, ১৯:৬৮ ও ১৯:৭২ আয়াতে। সূরাটির নাম আল-জাসিয়াহ, আর পুরো কুরআনে শব্দের এই রূপ এসেছে কেবল এই আয়াতে। তাই পাঁচটি ব্যাখ্যাই ঠিক করে দেয় সূরার নাম কোন ছবি আঁকে। কুরতুবী তালিকা দিয়েই থামেন, কোনোটিকে বেছে নেন না। অন্যরা বেছে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "On Their Knees or Apart",
          "bn": "হাঁটু গেড়ে, নাকি আলাদা সারিতে"
        },
        "p": [
          {
            "en": "Ibn Kathir does choose. He glosses jathiyah as on their knees, from the hardship and magnitude of the Day, naming Mujahid, Ka'b al-Ahbar and al-Hasan al-Basri. Against them stands 'Ikrimah: set apart, each nation in its own quarter, and not on the knees. His verdict: wal-awwalu awla, the first is preferable. He then cites a long report through Isma'il ibn Rafi' al-Madini, raised to the Prophet ﷺ, which he does not grade here, and says it combines the two sayings with no conflict between them.",
            "bn": "ইবন কাসীর কিন্তু বেছে নেন। তাঁর ব্যাখ্যায় জাসিয়াহ মানে হাঁটুর উপর, সেদিনের কঠোরতা আর বিশালতার কারণে। এ অর্থের পক্ষে তিনি মুজাহিদ, কা'ব আল-আহবার আর হাসান বসরীর নাম নেন। বিপরীতে রাখেন ইকরিমার মত: আলাদা হয়ে যাওয়া, প্রত্যেক জাতি নিজ নিজ দিকে, হাঁটু গেড়ে নয়। তাঁর রায়: ওয়াল আউওয়ালু আওলা, প্রথম মতটিই অগ্রগণ্য। এরপর তিনি ইসমাঈল ইবন রাফি' আল-মাদীনীর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি দীর্ঘ বর্ণনা আনেন, এখানে যার মান তিনি উল্লেখ করেন না। তাঁর কথায়, বর্ণনাটি দুই মতকে একত্র করে, দুইয়ের মধ্যে কোনো বিরোধ নেই।"
          },
          {
            "en": "At-Tabari had already joined both pictures: mujtami'atan mustawfizatan 'ala rukabiha min hawli dhalika al-yawm, gathered together, poised on their knees, from the terror of that Day. His reports all point to the knees. Mujahid: on the knees, poised. Ibn Zayd: this is the Day of Resurrection, on their knees. Ad-Dahhak, in a report at-Tabari opens with 'I was told' without naming who told him: on the knees at the reckoning. None of them takes 'Ikrimah's line.",
            "bn": "তাবারী আগেই দুটি ছবিকে জুড়ে দিয়েছিলেন: মুজতামিআতান মুসতাওফিযাতান আলা রুকাবিহা মিন হাওলি যালিকাল ইয়াওম। অর্থাৎ একত্রে জড়ো, হাঁটুর উপর উঠি-উঠি ভঙ্গিতে, সেই দিনের আতঙ্কে। তাঁর আনা সব বর্ণনাই হাঁটুর কথা বলে। মুজাহিদ: হাঁটুর উপর, অস্থির ভঙ্গিতে। ইবন যায়দ: এ কিয়ামতের দিন, তারা হাঁটুর উপর। দাহহাকের কথাটি তাবারী শুরু করেন 'আমাকে জানানো হয়েছে' বলে, কে জানিয়েছেন তা না বলেই: হিসাবের সময় হাঁটুর উপর। ইকরিমার পথ তাঁদের কেউ ধরেননি।"
          },
          {
            "en": "Al-Baghawi supplies the image that makes the posture legible: barikatan 'ala ar-rukab, wa hiya jilsatu al-mukhasimi bayna yaday al-hakim yantaziru al-qada'. Down on the knees, the way a litigant sits before a judge while he waits for the verdict. On this reading the kneeling is more than fear. It is the stance of a party to a case who can no longer change its outcome.",
            "bn": "বাগাভী এমন এক উপমা দেন, যাতে ভঙ্গিটা স্পষ্ট হয়ে ওঠে: বারিকাতান আলার রুকাব, ওয়া হিয়া জিলসাতুল মুখাসিমি বাইনা ইয়াদাইল হাকিম ইয়ানতাযিরুল কাদা। হাঁটু গেড়ে বসা, যেভাবে মামলার পক্ষ বিচারকের সামনে রায়ের অপেক্ষায় বসে থাকে। এই ব্যাখ্যায় হাঁটু গাড়া কেবল ভয় নয়। এ এমন এক পক্ষের ভঙ্গি, মামলার ফলাফল বদলানোর কোনো সাধ্য যার আর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Every Nation Every Nation",
          "bn": "প্রত্যেক জাতি মানে কি সবাই"
        },
        "p": [
          {
            "en": "Who kneels? Al-Qurtubi records a genuine difference. Yahya ibn Sallam held that the kneeling belongs to the disbelievers alone. Another view, given without a name, makes it general to believer and disbeliever, all waiting for the reckoning. He leaves both standing. As-Sa'di, without raising the question, gives the inner side of the posture: fear, alarm, and waiting for the judgement of al-Malik ar-Rahman, the King, the Most Merciful, two names that hold dread and hope together.",
            "bn": "হাঁটু গাড়বে কারা? কুরতুবী এখানে সত্যিকারের একটি মতভেদ লিপিবদ্ধ করেন। ইয়াহইয়া ইবন সাল্লামের মতে এই অবস্থা কেবল কাফিরদের। আরেকটি মত, যার প্রবক্তার নাম বলা হয়নি, একে মুমিন-কাফির সবার জন্য সাধারণ ধরে: হিসাবের অপেক্ষায় সবাই নতজানু। কুরতুবী দুটো মতই রেখে দেন। সা'দী প্রশ্নটা তোলেন না, তবে ভঙ্গিটার ভেতরের দিক দেখান: ভয়, আতঙ্ক, আর আল-মালিক আর-রাহমানের ফয়সালার অপেক্ষা। মালিক আর রহমান, এই দুটি নামে ভয় আর আশা একসঙ্গে ধরা পড়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes kull at full strength: believers and disbelievers, righteous and unrighteous, will all feel the terror of the plain. Since other texts exclude the prophets and the righteous from those terrors, it offers three reconciliations. They may feel it so briefly that it is as if it never happened; kull may here mean most; or, with some scholars, jathiyah is the sitting posture of the prayer, taken out of respect, not fear. It offers these as possibilities, not a ruling.",
            "bn": "মাআরিফুল কুরআন কুল্ল শব্দটিকে পুরো অর্থে নেয়: মুমিন-কাফির, নেককার-বদকার সবাই ময়দানের আতঙ্ক টের পাবে। তবে অন্য কিছু আয়াত ও বর্ণনা নবী ও নেককারদের সেই আতঙ্ক থেকে আলাদা রাখে। তাই মাআরিফ সমন্বয়ের তিনটি পথ দেখায়। হয়তো তাঁরা তা অনুভব করবেন এত অল্পক্ষণ যে মনে হবে কখনো ঘটেইনি। অথবা কুল্ল এখানে অধিকাংশ অর্থে। অথবা কিছু আলিমের মতে জাসিয়াহ মানে নামাযে বসার ভঙ্গি, যা ভয় থেকে নয়, সম্মান থেকে। এগুলো সে সম্ভাবনা হিসেবেই রাখে, চূড়ান্ত রায় হিসেবে নয়।"
          },
          {
            "en": "Several reports about the hour of kneeling travel with this verse, and none can be built on here. Ibn Kathir, through Ibn Abi Hatim, and al-Qurtubi, through al-Mawardi, relay a short saying from 'Abdullah ibn Babah, raised to the Prophet ﷺ, about people kneeling before Hell; neither grades it. Ibn Kathir's 'it is said' account of Hell brought forth, and a statement of Salman al-Farisi in al-Qurtubi and al-Baghawi, both put words in prophets' mouths. None of these is quoted here.",
            "bn": "নতজানু হওয়ার সেই সময় নিয়ে কয়েকটি বর্ণনা এই আয়াতের সঙ্গে চলে আসে, তবে কোনোটির উপর এখানে কিছু দাঁড় করানো যায় না। ইবন কাসীর ইবন আবী হাতিমের সূত্রে, আর কুরতুবী মাওয়ারদীর সূত্রে, আবদুল্লাহ ইবন বাবাহ থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি ছোট উক্তি আনেন, জাহান্নামের সামনে মানুষের হাঁটু গেড়ে থাকা নিয়ে। কেউই এর মান বলেননি। ইবন কাসীরের 'বলা হয়' দিয়ে শুরু করা জাহান্নাম হাজির করার বিবরণ, আর কুরতুবী ও বাগাভীর আনা সালমান ফারসী (রাঃ)-এর উক্তি, দুটিতেই নবীদের মুখে কথা বসানো আছে। এর কোনোটিই এখানে উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Deeds or Its Scripture",
          "bn": "আমলনামা, নাকি নাযিল হওয়া কিতাব"
        },
        "p": [
          {
            "en": "Tud'a ila kitabiha: called to its book. Most of the commentators fetched here take the book as the record of deeds. At-Tabari: the book each people of a religion dictated to its guardians, the recording angels. Ibn Kathir: the book of its deeds, compared with 39:69, where the Book is laid down and the prophets and witnesses are brought. The Muyassar and al-Baghawi agree, and Ma'arif al-Qur'an calls it the view of most commentators, citing 17:14: read your book.",
            "bn": "তুদআ ইলা কিতাবিহা: তাকে ডাকা হবে তার কিতাবের দিকে। এখানে দেখা তাফসীরগুলোর বেশিরভাগ এই কিতাবকে আমলনামা ধরে। তাবারীর মতে, প্রত্যেক ধর্মের লোক নিজেদের আমল যাদের দিয়ে লিখিয়েছিল, সেই পাহারাদার ফেরেশতাদের কাছে থাকা কিতাব। ইবন কাসীরের মতে, তার আমলের কিতাব। তুলনা হিসেবে তিনি আনেন ৩৯:৬৯, যেখানে কিতাব রাখা হবে আর নবী ও সাক্ষীদের হাজির করা হবে। মুয়াসসার আর বাগাভীও একমত। মাআরিফুল কুরআন একে অধিকাংশ তাফসীরকারের মত বলে, আর উদ্ধৃত করে ১৭:১৪: তোমার কিতাব পড়ো।"
          },
          {
            "en": "Al-Qurtubi widens the field. Yahya ibn Sallam: called to its reckoning. Muqatil: to the book in which its deeds, good and evil, were being transcribed, which al-Qurtubi says is also Mujahid's sense. Others: what the angels wrote against it. Others again: the book sent down to it, to see whether they acted on what was in it. A last view: al-Lawh al-Mahfuz, the Preserved Tablet. He gives all five and prefers none.",
            "bn": "কুরতুবী আলোচনার পরিধি আরও বাড়ান। ইয়াহইয়া ইবন সাল্লাম: তার হিসাবের দিকে। মুকাতিল: সেই কিতাবের দিকে, যেখানে তার ভালো-মন্দ সব কাজ লিপিবদ্ধ করা হচ্ছিল। কুরতুবী বলেন, মুজাহিদের মতের অর্থও এটাই। আরেক দল: ফেরেশতারা তার বিরুদ্ধে যা লিখেছেন। আরেক দল: তার উপর নাযিল হওয়া কিতাব, যাতে দেখা যায় তারা তাতে যা ছিল সে অনুযায়ী আমল করেছে কি না। শেষ মত: লাওহে মাহফুয, সংরক্ষিত ফলক। পাঁচটি মতই তিনি উল্লেখ করেন, কোনোটিকে প্রাধান্য দেন না।"
          },
          {
            "en": "As-Sa'di puts the revealed scripture first. Each nation is called to the law its prophet brought from Allah: did they uphold it, earning reward and rescue, or neglect it, earning loss? The nation of Musa (AS) to his law, the nation of 'Isa (AS) likewise, the nation of Muhammad ﷺ likewise. He calls this a sound meaning beyond doubt, then allows the record of deeds as well, and finally both together, citing 45:29: this is Our book, speaking against you with truth.",
            "bn": "সা'দী নাযিল হওয়া কিতাবকে প্রথমে রাখেন। প্রত্যেক জাতিকে ডাকা হবে তাদের নবী আল্লাহর কাছ থেকে যে শরীআত এনেছিলেন তার দিকে। তারা কি তা পালন করেছিল, ফলে সওয়াব আর মুক্তি পাবে? নাকি তা নষ্ট করেছিল, ফলে ক্ষতিগ্রস্ত হবে? মূসা (আঃ)-এর উম্মত তাঁর শরীআতের দিকে, ঈসা (আঃ)-এর উম্মতও তেমনি, মুহাম্মাদ ﷺ-এর উম্মতও তেমনি। তাঁর মতে এই অর্থ নিঃসন্দেহে সঠিক। এরপর তিনি আমলনামার সম্ভাবনাও রাখেন, আর শেষে বলেন দুটোই উদ্দেশ্য হতে পারে। প্রমাণ দেন ৪৫:২৯ দিয়ে: এ আমার কিতাব, তোমাদের ব্যাপারে সত্য কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called One by One",
          "bn": "একের পর এক ডাক"
        },
        "p": [
          {
            "en": "At-Tabari keeps a short remark from Qatada on the summons: they know a nation will be called before a nation, a people before a people, and a man before a man. The call reaches communities in turn and, within them, persons in turn. Qatada then passes on a long saying introduced only with 'it was mentioned to us that the Prophet of Allah ﷺ used to say', with no chain to the Prophet ﷺ and no grading. Nothing is built on it here.",
            "bn": "তাবারী এই ডাক নিয়ে কাতাদার একটি ছোট মন্তব্য রেখেছেন: তারা জানে, এক জাতির আগে আরেক জাতিকে, এক দলের আগে আরেক দলকে, এক ব্যক্তির আগে আরেক ব্যক্তিকে ডাকা হবে। ডাকটা তাই পালাক্রমে পৌঁছায় এক এক সম্প্রদায়ের কাছে, আর সম্প্রদায়ের ভেতরে এক এক মানুষের কাছে। এরপর কাতাদা একটি দীর্ঘ কথা বর্ণনা করেন শুধু এটুকু বলে: আমাদের কাছে উল্লেখ করা হয়েছে যে আল্লাহর নবী ﷺ বলতেন। নবী ﷺ পর্যন্ত কোনো সূত্র নেই, কোনো মানও উল্লেখ নেই। এখানে এর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "At-Tabari then brings, through Ma'mar, az-Zuhri and 'Ata' ibn Yazid al-Laythi, the narration of Abu Hurayrah (RA) that opens with people asking whether they will see their Lord. It is in Sahih al-Bukhari (806); the passage touching this verse reads, in al-Bukhari's wording: \"On the Day of Resurrection, people will be gathered and He will order the people to follow what they used to worship. So some of them will follow the sun, some will follow the moon, and some will follow other deities; and only this nation (Muslims) will be left with its hypocrites.\"",
            "bn": "এরপর তাবারী মা'মার, যুহরী ও আতা ইবন ইয়াযীদ আল-লাইসীর সূত্রে আবু হুরায়রা (রাঃ)-এর সেই বর্ণনা আনেন, যার শুরুতে লোকেরা জিজ্ঞেস করে, তারা কি তাদের রবকে দেখবে। বর্ণনাটি সহীহ বুখারীতে আছে (৮০৬)। এর যে অংশ এই আয়াতের সঙ্গে মেলে, বুখারীর ভাষায় তা এই: \"কিয়ামতের দিন মানুষকে একত্র করা হবে। তখন তিনি বলবেন, যে যার ইবাদত করত সে তার অনুসরণ করুক। তখন তাদের কেউ সূর্যের অনুসরণ করবে, কেউ চাঁদের, কেউ তাগূতদের। আর বাকি থাকবে এই উম্মত, তার মুনাফিকদের সঙ্গে নিয়ে।\""
          },
          {
            "en": "The narration runs on to the bridge laid across Hell, and of its hooks it says: \"these will entangle the people according to their deeds.\" It does not name this verse; at-Tabari is the one who sets it here. Beside the verse it shows the same order: nations sorted by what they followed, then each person taken by what he did. No tafsir fetched for this verse attaches any other sound hadith to it.",
            "bn": "বর্ণনাটি এরপর এগিয়ে যায় জাহান্নামের উপর স্থাপিত সেতু পর্যন্ত। সেখানকার আঁকশিগুলো সম্পর্কে বলা হয়েছে: \"সেগুলো মানুষকে ছোঁ মেরে ধরবে তাদের আমল অনুযায়ী।\" বর্ণনাটি নিজে এই আয়াতের নাম নেয় না, একে এখানে বসিয়েছেন তাবারী। আয়াতের পাশে রাখলে একই ক্রম চোখে পড়ে: আগে যার যার অনুসৃত জিনিস অনুযায়ী জাতিগুলোকে আলাদা করা, তারপর প্রত্যেককে ধরা তার নিজের আমল অনুযায়ী। এই আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে অন্য কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Nation, Said Twice",
          "bn": "দুবার বলা প্রত্যেক জাতি"
        },
        "p": [
          {
            "en": "Kullu ummatin comes twice. Al-Qurtubi reports that Ya'qub al-Hadrami read the second as kulla ummatin, in the accusative, substituting for the first because it adds what the first lacks: the first says only that the nations kneel, the second names what brings them to it, the summons to their book. Another explanation takes the accusative as governed by an unstated tara; the common nominative starts a fresh sentence. Al-Baghawi also records Ya'qub's reading.",
            "bn": "কুল্লু উম্মাতিন এসেছে দুবার। কুরতুবী জানান, ইয়া'কুব আল-হাদরামী দ্বিতীয়টি পড়েছেন কুল্লা উম্মাতিন, যবর দিয়ে, প্রথমটির বদল হিসেবে। কারণ দ্বিতীয়টিতে এমন কিছু আছে যা প্রথমটিতে নেই। প্রথমটি শুধু বলে জাতিগুলো নতজানু, আর দ্বিতীয়টি বলে কিসে তাদের এভাবে বসিয়েছে: তাদের কিতাবের দিকে ডাক। আরেক ব্যাখ্যায় যবরটা এসেছে উহ্য তারা ক্রিয়ার কারণে। প্রচলিত পাঠে পেশ, সেখানে এটি নতুন বাক্যের শুরু। বাগাভীও ইয়া'কুবের পাঠ উল্লেখ করেন।"
          },
          {
            "en": "Then the sentence: al-yawma tujzawna ma kuntum ta'malun. The verse moves from speaking about the nations to speaking to them, and the commentators supply the link. At-Tabari: it is said to each nation, today you are repaid, that is, rewarded and given the wages of what you used to do in the world, good with good and ill with its recompense. The Muyassar and al-Baghawi likewise insert 'and it will be said to them', and the Muyassar closes on good or evil.",
            "bn": "এরপর রায়: আল-ইয়াওমা তুজযাওনা মা কুনতুম তা'মালূন। আয়াতটি জাতিগুলোর সম্পর্কে বলা থেকে সরে এসে তাদের সরাসরি সম্বোধন করে। মাঝের যোগসূত্রটা তাফসীরকারেরা জুড়ে দেন। তাবারী বলেন, প্রত্যেক জাতিকে বলা হবে: আজ তোমাদের প্রতিদান দেওয়া হবে। অর্থাৎ দুনিয়ায় তোমরা যা করতে, তার সওয়াব ও পারিশ্রমিক দেওয়া হবে: ভালোর বদলে ভালো, আর মন্দের বদলে তার উপযুক্ত প্রতিফল। মুয়াসসার আর বাগাভীও 'তাদের বলা হবে' কথাটি যোগ করেন। মুয়াসসার শেষ করে এভাবে: ভালো হোক বা মন্দ।"
          },
          {
            "en": "Ibn Kathir reads it the same way, repaid for your deeds, good and evil, and sets beside it 75:13 to 75:15: on that Day man is told what he sent ahead and what he held back; rather, man is a witness against himself, though he offer his excuses. As-Sa'di adds that each person is repaid for what he himself did, quoting words found in this surah at 45:15 and also at 41:46: whoever does good, it is for himself, and whoever does evil, it is against himself.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন: তোমাদের আমলের প্রতিদান দেওয়া হবে, ভালোরও, মন্দেরও। এর পাশে তিনি রাখেন ৭৫:১৩ থেকে ৭৫:১৫: সেদিন মানুষকে জানানো হবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে গেছে। বরং মানুষ নিজেই নিজের বিরুদ্ধে সাক্ষী, যত অজুহাতই সে পেশ করুক। সা'দী যোগ করেন, প্রত্যেককে প্রতিদান দেওয়া হবে তার নিজের করা কাজের। তিনি এমন কিছু শব্দ উদ্ধৃত করেন যা এই সূরায় ৪৫:১৫ আয়াতে আছে, আবার ৪১:৪৬ আয়াতেও: যে ভালো কাজ করে, তা তার নিজের জন্য, আর যে মন্দ করে, তার দায় তার নিজের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat Among the Kneeling",
          "bn": "নতজানুদের মাঝে নিজের জায়গা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the Day of Resurrection: nations on their knees, each called to its book and repaid. It describes what it describes, and licenses nothing against any living nation, people or community. Who stands where, what any record holds and what anyone receives will be settled that Day by Allah alone, from a book no reader has seen. The verse seats no reader on the bench; every reader's own community is among the kneeling.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের বর্ণনা দেয়: জাতিগুলো হাঁটু গেড়ে আছে, প্রত্যেককে তার কিতাবের দিকে ডাকা হচ্ছে, প্রতিদান দেওয়া হচ্ছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জাতি, জনগোষ্ঠী বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এটি দেয় না। কে কোথায় দাঁড়াবে, কার খাতায় কী আছে, কে কী পাবে, সেদিন তার ফয়সালা করবেন একমাত্র আল্লাহ, এমন কিতাব থেকে যা কোনো পাঠক দেখেনি। আয়াতটি কোনো পাঠককে বিচারকের আসনে বসায় না। প্রত্যেক পাঠকের নিজের সম্প্রদায়ও নতজানুদের মধ্যেই আছে।"
          },
          {
            "en": "The next verse, 45:29, completes the summons: this book of Ours speaks against you with truth, for We were having all you did transcribed. Then 45:30 and 45:31 divide the kneeling: those who believed and did righteous deeds, whom their Lord admits into His mercy, and those who disbelieved, asked whether His verses were not recited to them. This verse is the moment between, after the deeds are finished and before the verdict is heard.",
            "bn": "পরের আয়াত ৪৫:২৯ ডাকটাকে পূর্ণ করে: আমার এই কিতাব তোমাদের বিরুদ্ধে সত্য কথা বলছে, কারণ তোমরা যা করতে, আমি তার সবই লিপিবদ্ধ করিয়ে রাখতাম। এরপর ৪৫:৩০ ও ৪৫:৩১ নতজানুদের দুই ভাগে ভাগ করে। যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের রব তাদের নিজের রহমতে প্রবেশ করাবেন। আর যারা কুফরী করেছে, তাদের প্রশ্ন করা হবে, তাঁর আয়াত কি তাদের কাছে পাঠ করা হয়নি? এই আয়াত মাঝখানের মুহূর্ত: আমল শেষ, রায় এখনো শোনা হয়নি।"
          },
          {
            "en": "For the reader, that moment has not yet come, and being shown it early is a mercy. Ma'arif al-Qur'an says the call to the record means each will have to give an account of his deeds before Allah. The record is being written now, and on as-Sa'di's first reading the Book already in our hands is the measure we will be read against. Learning what it asks, and acting on it while the writing continues, is how to prepare for the sitting no one can postpone.",
            "bn": "পাঠকের জন্য সেই মুহূর্ত এখনো আসেনি, আর আগেভাগে তা দেখিয়ে দেওয়াটাই রহমত। মাআরিফুল কুরআন বলে, আমলনামার দিকে ডাকার অর্থ হলো, প্রত্যেককে আল্লাহর সামনে নিজের আমলের হিসাব দিতে হবে। আমলনামা লেখা হচ্ছে এখনই। আর সা'দীর প্রথম ব্যাখ্যা অনুযায়ী, যে কিতাব আজ আমাদের হাতে, সেটাই সেই মাপকাঠি, যার সঙ্গে মিলিয়ে আমাদের পড়া হবে। তা কী চায় সেটা শেখা, আর লেখা চলতে চলতেই সে অনুযায়ী আমল করা, এভাবেই প্রস্তুতি নিতে হয় সেই বৈঠকের, যা কেউ পিছিয়ে দিতে পারে না।"
          }
        ]
      }
    ]
  },
  "45:29": {
    "sections": [
      {
        "h": {
          "en": "After the Summons, a Voice",
          "bn": "ডাকের পর কিতাবের কথা"
        },
        "p": [
          {
            "en": "Hadha kitabuna yantiqu 'alaykum bil-haqq, inna kunna nastansikhu ma kuntum ta'malun: this is Our book, it speaks about you in truth; We used to have copied whatever you were doing. In Arabic it is eleven words. The scene was set in 45:28, and the reflection on that verse describes the nations on their knees and asks whether the book each is called to means its deeds or its scripture. There the book belonged to the nation: its book. One verse later the same word has another owner: Our book.",
            "bn": "হাযা কিতাবুনা ইয়ানতিকু আলাইকুম বিল হাক্ক, ইন্না কুন্না নাসতানসিখু মা কুনতুম তা'মালূন: এই আমার কিতাব, তোমাদের ব্যাপারে সত্য কথা বলছে। তোমরা যা করতে, আমি তা লিপিবদ্ধ করাতাম। আরবিতে শব্দ ১১টি। দৃশ্যটা সাজানো হয়েছে ৪৫:২৮ আয়াতেই। জাতিগুলো কীভাবে নতজানু, আর যে কিতাবের দিকে তাদের ডাক পড়ে তা আমলনামা নাকি নাযিল হওয়া কিতাব, সে আলোচনা ওই আয়াতের লেখায় আছে। সেখানে কিতাবটি ছিল জাতির নিজের: তার কিতাব। এক আয়াত পরে একই শব্দের মালিক বদলে গেল: আমার কিতাব।"
          },
          {
            "en": "Who says Our? Al-Qurtubi records two answers, each introduced only by it is said: these are Allah's words to them, or they are the words of the angels. He prefers neither. At-Tabari and as-Sa'di both explain the sentence in Allah's own voice, speaking of Our keepers and of what We sent down. Al-Qurtubi also allows more than one way to join the words: this is Our book, speaking about you, or, this book of Ours speaks about you. The sense hardly moves between them.",
            "bn": "'আমার' কথাটা কার মুখের? কুরতুবী দুটি উত্তর আনেন, দুটোই শুধু 'বলা হয়' বলে: এ তাদের উদ্দেশে আল্লাহর কথা, অথবা এ ফেরেশতাদের কথা। কোনোটিকে তিনি এগিয়ে রাখেন না। তাবারী আর সা'দী দুজনেই বাক্যটির ব্যাখ্যা দেন আল্লাহর নিজের জবানিতে। একজনের ভাষ্যে আসে আমার পাহারাদার ফেরেশতাদের কথা, অন্যজনের ভাষ্যে আমি যা নাযিল করেছি তার কথা। শব্দগুলো জোড়া দেওয়ার একাধিক পথও কুরতুবী খোলা রাখেন: এই আমার কিতাব, তোমাদের ব্যাপারে কথা বলছে; কিংবা, আমার এই কিতাব তোমাদের ব্যাপারে কথা বলে। দুই পথে অর্থ প্রায় একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Pages Are These",
          "bn": "এ কোন কিতাবের পাতা"
        },
        "p": [
          {
            "en": "Most of the commentaries read here take the book as the record written by the recording angels. Al-Baghawi opens with diwan al-hafaza, the register of the keepers. Ibn Kathir and the Muyassar explain it by the deeds those keepers were ordered to write. At-Tabari calls it the book that each nation dictated to its keepers in this world. His verb, amlat, she dictated, deserves a pause. The angels hold the pen, but on this wording the content comes from the people whose book it is.",
            "bn": "এখানে দেখা তাফসীরগুলোর বেশিরভাগের কাছে এ হলো আমল-লেখক ফেরেশতাদের লেখা খাতা। বাগাভী শুরুই করেন 'দীওয়ানুল হাফাযাহ' দিয়ে, অর্থাৎ পাহারাদার ফেরেশতাদের নথি। ইবন কাসীর আর মুয়াসসার কিতাবটিকে বোঝান সেই আমল দিয়ে, যা লিখতে ওই ফেরেশতাদের আদেশ দেওয়া হয়েছিল। তাবারীর ভাষায়, এ সেই কিতাব যা প্রত্যেক জাতি দুনিয়ায় নিজের পাহারাদার ফেরেশতাদের দিয়ে লিখিয়েছে। তাঁর ক্রিয়াটি 'আমলাত', মানে সে মুখে বলে লিখিয়েছে। শব্দটার সামনে একটু থামতে হয়। কলম ফেরেশতাদের হাতে, কিন্তু এই ভাষ্যে লেখার বিষয়বস্তু আসে যাদের কিতাব তাদেরই কাছ থেকে।"
          },
          {
            "en": "A second answer looks higher. Al-Baghawi reports, as something said, that the book is the Preserved Tablet. At-Tabari carries two short reports from Ibn 'Abbas (RA). In one the book is the Mother of the Book, in which are the deeds of the children of Adam. In the other it is adh-dhikr, the Reminder, and the report explains the word no further. What the Mother of the Book is has its own discussion in the reflection on 13:39, and it is not repeated here.",
            "bn": "দ্বিতীয় উত্তরের দৃষ্টি আরও উপরে। বাগাভী 'বলা হয়' বলে জানান, কিতাবটি হলো লাওহে মাহফুজ। তাবারী ইবন আব্বাস (রাঃ) থেকে দুটি ছোট বর্ণনা আনেন। একটিতে কিতাব মানে উম্মুল কিতাব, যাতে আদম সন্তানের আমল রয়েছে। অন্যটিতে কিতাব মানে যিকর, আর শব্দটি সেখানে আর খুলে বলা হয় না। উম্মুল কিতাব কী, সে আলোচনা ১৩:৩৯ আয়াতের লেখায় আছে, এখানে আর তোলা হলো না।"
          },
          {
            "en": "As-Sa'di hears a third thing in the opening words: this is Our book which We sent down to you, and it decides between you with the truth, which is justice. That is revealed scripture. When he reaches the second half of the verse he writes: and this is the book of deeds. So his two short lines seem to find two books in one verse, one sent down to people and one written about them. The three answers are set side by side here, and none is ranked.",
            "bn": "সা'দী আয়াতের শুরুতে তৃতীয় এক অর্থ শোনেন: এ আমার সেই কিতাব যা আমি তোমাদের উপর নাযিল করেছি, তা তোমাদের মধ্যে ফয়সালা করে হক দিয়ে, যে হক হলো ইনসাফ। এ তো নাযিল হওয়া কিতাব। আয়াতের দ্বিতীয় অংশে এসে তিনি লেখেন: আর এ হলো আমলের কিতাব। তাঁর ছোট্ট দুই লাইনে তাই মনে হয় এক আয়াতেই দুই কিতাবের দেখা মেলে। একটি মানুষের কাছে নাযিল হয়েছে, অন্যটি মানুষকে নিয়ে লেখা হয়েছে। তিনটি উত্তর এখানে পাশাপাশি রাখা হলো, কোনোটিকে উপরে-নিচে বসানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Figure, or a Reading Aloud",
          "bn": "রূপক, নাকি পড়ে মনে পড়া"
        },
        "p": [
          {
            "en": "Yantiqu: it speaks. Al-Qurtubi glosses this as yashhadu, it testifies, and calls the word a borrowed expression: people say a book spoke of such a thing when it made that thing clear. Al-Baghawi says it testifies about you with a clear, sufficing explanation, so that it is as if it were speaking. On this account no sound is needed. The writing is so plain that it does the work of a voice, and whoever sees it has been told.",
            "bn": "ইয়ানতিকু: তা কথা বলে। কুরতুবী এর অর্থ করেন ইয়াশহাদু, তা সাক্ষ্য দেয়, আর শব্দটিকে বলেন রূপক। কোনো কিতাব যখন একটা বিষয় খুলে জানিয়ে দেয়, লোকে বলে কিতাবটি এ কথা বলেছে। বাগাভী বলেন, তা তোমাদের ব্যাপারে স্পষ্ট ও পরিপূর্ণ বয়ানে সাক্ষ্য দেয়, যেন সে নিজেই কথা বলছে। এ ব্যাখ্যায় আওয়াজের দরকার পড়ে না। লেখাটা এত স্পষ্ট যে কণ্ঠের কাজ সে-ই করে দেয়। যে দেখল, তাকে যেন বলেই দেওয়া হলো।"
          },
          {
            "en": "The second explanation in al-Qurtubi turns to the people holding the page. They read it, the book reminds them of what they did, and so it is as though it spoke to them. His evidence is the cry in 18:49 over a book that leaves out nothing small or great, and next to it he places 23:62, where a book with Allah speaks the truth. Each of those verses has its own reflection. Here one point is enough: people who had forgotten will be reminded by reading.",
            "bn": "কুরতুবীর দ্বিতীয় ব্যাখ্যা তাকায় যাদের হাতে পাতাটা, তাদের দিকে। তারা পড়ে, কিতাব তাদের মনে করিয়ে দেয় তারা কী করেছিল, আর তাই মনে হয় কিতাবই যেন কথা বলছে। তাঁর দলিল ১৮:৪৯ আয়াতের সেই আর্তনাদ, যেখানে কিতাবটি ছোট-বড় কিছুই ছাড়ে না। পাশে তিনি রাখেন ২৩:৬২, যেখানে আল্লাহর কাছে থাকা এক কিতাব সত্য কথা বলে। দুটি আয়াতেরই নিজস্ব লেখা আছে। এখানে একটা কথাই যথেষ্ট: যারা ভুলে গিয়েছিল, পড়তে গিয়েই তাদের মনে পড়বে।"
          },
          {
            "en": "At-Tabari gives the speaking an occasion. He words the address this way: do not be distressed that We repay you for it, for the book speaks about you in truth if you deny it, so read it. In his account, then, the book answers a denial. A person may have forgotten, or may insist that he never did such a thing. The page does not quarrel with him. It is simply opened, and he is told to read. The reflection on 7:7 returns to this verse when it asks how the account will be told.",
            "bn": "কথা বলার উপলক্ষটা জানান তাবারী। তিনি সম্বোধনটা সাজান এভাবে: এর প্রতিদান দিচ্ছি বলে অস্থির হয়ো না। তোমরা অস্বীকার করলে কিতাব তোমাদের ব্যাপারে সত্য কথাই বলবে, কাজেই পড়ে দেখো। তাঁর ব্যাখ্যায় কিতাব তাহলে অস্বীকারের জবাব। মানুষ হয়তো ভুলে গেছে, কিংবা জোর দিয়ে বলছে, এমন কাজ সে কখনো করেনি। পাতা তার সঙ্গে ঝগড়া করে না। শুধু খুলে ধরা হয়, আর তাকে বলা হয় পড়তে। হিসাব কীভাবে শোনানো হবে, সে প্রশ্নে ৭:৭ আয়াতের লেখাটিও এ আয়াতের কাছে ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Padded Nor Trimmed",
          "bn": "বাড়তিও নেই, কমতিও নেই"
        },
        "p": [
          {
            "en": "Bil-haqq: in truth. Ibn Kathir spells out what that means for a record. It brings all your deeds before you, min ghayri ziyadatin wa la naqs, with nothing added and nothing missing. The Muyassar says the same in nearly the same words. Ibn Kathir then quotes 18:49 to its end, where people find what they did present before them and your Lord wrongs no one. So this truth faces two ways. The book will hold no deed that was never done, and it will lack none that was.",
            "bn": "বিল হাক্ক: সত্যের সঙ্গে। একটা খাতার বেলায় এর মানে কী, ইবন কাসীর তা খুলে বলেন। কিতাবটি তোমাদের সব আমল সামনে এনে হাজির করে, মিন গাইরি যিয়াদাতিন ওয়া লা নাকস, কিছু না বাড়িয়ে, কিছু না কমিয়ে। মুয়াসসারও প্রায় একই শব্দে একই কথা বলে। এরপর ইবন কাসীর ১৮:৪৯ আয়াত শেষ পর্যন্ত আনেন, যেখানে মানুষ নিজের কাজ সামনে হাজির পায়, আর আপনার রব কারও উপর জুলুম করেন না। এ সত্যের তাই দুই দিক। যে কাজ হয়নি তা কিতাবে থাকবে না, আর যা হয়েছে তা বাদও পড়বে না।"
          },
          {
            "en": "We rarely meet an account like that. A friend softens the story when he tells it, someone we have hurt sharpens it, and we do the heaviest editing ourselves. The book in this verse does none of this. For a person blamed for something he never did, that is a comfort. For a person praised for something he never did, it is a warning. And for a person whose good was seen by nobody, it is a promise that being unseen by people did not leave it unwritten.",
            "bn": "এমন বিবরণ আমরা কমই পাই। বন্ধু গল্পটা বলে একটু নরম করে, যাকে কষ্ট দিয়েছি সে বলে ধার দিয়ে, আর সবচেয়ে বেশি কাটছাঁট করি আমরা নিজেরাই। এ আয়াতের কিতাব এর কোনোটাই করে না। না করা কাজের দোষ যার ঘাড়ে চেপেছে, তার জন্য এ সান্ত্বনা। না করা কাজের প্রশংসা যে কুড়িয়েছে, তার জন্য এ সাবধানবাণী। আর যার ভালো কাজ কেউ দেখেনি, তার জন্য এ এক প্রতিশ্রুতি: মানুষের চোখ এড়িয়েছে বলে লেখা থেকে তা বাদ যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fixed, Written, Kept",
          "bn": "বসানো, লেখা, ধরে রাখা"
        },
        "p": [
          {
            "en": "Then comes the reason the book can speak: inna kunna nastansikhu ma kuntum ta'malun. Most of the commentaries read here hear an order to write. At-Tabari: We used to have Our keepers write your deeds, so they fix them in the books. Ibn Kathir and the Muyassar: We used to command the keepers to write your deeds. Al-Baghawi agrees, and he also collects three early glosses for the verb, each a single word: ad-Dahhak says We fix, as-Suddi says We write, and al-Hasan says We keep.",
            "bn": "কিতাব কেন কথা বলতে পারে, এবার তার কারণ আসে: ইন্না কুন্না নাসতানসিখু মা কুনতুম তা'মালূন। এখানে দেখা তাফসীরগুলোর বেশিরভাগ এতে লেখার আদেশ শোনে। তাবারী: আমি আমার পাহারাদার ফেরেশতাদের দিয়ে তোমাদের আমল লেখাতাম, তারা কিতাবে তা বসিয়ে দিত। ইবন কাসীর আর মুয়াসসার: আমি পাহারাদার ফেরেশতাদের আদেশ দিতাম তোমাদের আমল লিখতে। বাগাভীও একমত। সেই সঙ্গে তিনি ক্রিয়াটির তিনটি পুরোনো অর্থ জড়ো করেন, প্রতিটি এক শব্দের। দাহহাক বলেন, আমি বসিয়ে রাখি। সুদ্দী বলেন, আমি লিখি। হাসান বলেন, আমি সংরক্ষণ করি।"
          },
          {
            "en": "Yet the verb shares its root with nuskha, a copy, a word explained in the reflection on 7:154, and some of the early voices kept that sense. Al-Qurtubi gives al-Hasan's view more fully: We copy what the keepers wrote about the children of Adam, because the keepers raise the sheets of deeds to the treasurers. Here the angels' page is the original, and a second writing is made from it. Al-Baghawi and al-Qurtubi also pass on, only as it is said, that idle or neutral things are left out of the lasting record; a sifting of this kind is described at 50:18.",
            "bn": "তবে ক্রিয়াটির মূল আর নুসখা, অর্থাৎ অনুলিপি, একই ধাতু থেকে। শব্দটার ব্যাখ্যা আছে ৭:১৫৪ আয়াতের লেখায়। পূর্বসূরিদের কেউ কেউ সেই অর্থটাই ধরে রেখেছেন। হাসানের মতটা কুরতুবী আরেকটু বিস্তারে আনেন: পাহারাদার ফেরেশতারা আদম সন্তানের যা লিখেছেন, আমি তা অনুলিপি করাই, কারণ তাঁরা আমলের পাতাগুলো ভাণ্ডাররক্ষী ফেরেশতাদের কাছে তুলে দেন। এখানে মূল হলো ফেরেশতাদের পাতা, আর তা থেকে তৈরি হয় দ্বিতীয় লেখা। বাগাভী আর কুরতুবী শুধু 'বলা হয়' বলে আরও জানান, মামুলি কথা, যাতে সওয়াবও নেই, গুনাহও নেই, তা স্থায়ী লেখায় থাকে না। এমন বাছাইয়ের বর্ণনা আছে ৫০:১৮ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Copy Without an Original",
          "bn": "মূল ছাড়া অনুলিপি হয় না"
        },
        "p": [
          {
            "en": "Copied from what? Al-Baghawi passes on, only as it is said, a view in which the angels copy each year from the Preserved Tablet what the children of Adam will do. The reason that comes with it is about language: copying is only ever from an original, so one book is copied from another. Al-Qurtubi relays the same point from Ibn 'Abbas (RA) as a question: \"And is copying ever done except from a book?\" (our translation). On this view the word itself sends the reader looking for an earlier page.",
            "bn": "কিসের অনুলিপি? বাগাভী শুধু 'বলা হয়' বলে একটি মত আনেন: আদম সন্তান যা করবে, ফেরেশতারা প্রতি বছর লাওহে মাহফুজ থেকে তা নকল করেন। সঙ্গে যে যুক্তি আসে, তা ভাষার: মূল ছাড়া অনুলিপি হয় না, তাই এক কিতাব থেকে আরেক কিতাব নকল হয়। একই কথা কুরতুবী আনেন ইবন আব্বাস (রাঃ) থেকে, প্রশ্নের আকারে: \"কোনো কিতাব থেকে ছাড়া কি নকল হয়?\" (আমাদের অনুবাদ)। এ মতে শব্দটাই পাঠককে আগের একটা পাতা খুঁজতে পাঠায়।"
          },
          {
            "en": "At-Tabari also carries a long report from Ibn 'Abbas (RA) under this verse. It is a Companion's account, not raised to the Prophet ﷺ, and at-Tabari does not grade it. So only its topics are named here: the Pen and what it was told to write, and the angels set over people and over the book. The Pen has its own discussion in the reflection on 57:22 and 57:23. Nothing in this article rests on that report; the point about copying was given above from al-Baghawi and al-Qurtubi.",
            "bn": "তাবারী এ আয়াতে ইবন আব্বাস (রাঃ) থেকে একটি দীর্ঘ বর্ণনাও আনেন। এটি একজন সাহাবীর কথা, নবী ﷺ-এর কথা হিসেবে আনা নয়, আর তাবারী এর কোনো মান উল্লেখ করেন না। তাই এখানে শুধু এর বিষয়গুলোর নাম থাকল: কলম ও তাকে যা লিখতে বলা হয়েছিল, আর মানুষের উপর ও কিতাবের উপর নিযুক্ত ফেরেশতারা। কলমের আলোচনা আছে ৫৭:২২ ও ৫৭:২৩ আয়াতের লেখায়। এ লেখার কোনো কথা ওই বর্ণনার উপর দাঁড়িয়ে নেই। অনুলিপির কথাটা উপরে এসেছে বাগাভী আর কুরতুবী থেকে।"
          },
          {
            "en": "Ibn Kathir, from Ibn 'Abbas and others, describes two sets of angels comparing their books. Those who wrote the deeds go up with them, and what they carry is set against what was brought out from the Preserved Tablet on each Laylat al-Qadr; not a letter is over and not a letter is short. In al-Qurtubi's version the copy is made in Ramadan and compared every Thursday. 'Ali (RA), in at-Tabari and al-Qurtubi, speaks of angels who come down every day with something in which they write these deeds. The timings differ, and none of these commentaries joins them into one calendar.",
            "bn": "ইবন কাসীর ইবন আব্বাস ও অন্যদের থেকে আনেন দুই দল ফেরেশতার কিতাব মেলানোর কথা। যাঁরা আমল লিখেছেন তাঁরা তা নিয়ে উপরে ওঠেন। প্রতি লাইলাতুল কদরে লাওহে মাহফুজ থেকে যা বের করে দেওয়া হয়েছে, তার সঙ্গে সেটা মেলানো হয়। একটি অক্ষরও বেশি হয় না, একটি অক্ষরও কম পড়ে না। কুরতুবীর বর্ণনায় নকলটা হয় রমযানে, আর মেলানো হয় প্রতি বৃহস্পতিবার। আলী (রাঃ)-এর যে কথা তাবারী ও কুরতুবী আনেন, তাতে ফেরেশতারা প্রতিদিন কিছু একটা নিয়ে নেমে আসেন, আর তাতে এসব আমল লেখেন। সময়ের হিসাব একেক বর্ণনায় একেক রকম, আর এ তাফসীরগুলোর কোনোটিই সেগুলো জুড়ে এক পঞ্জিকা বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Leave Open",
          "bn": "যেখানে বর্ণনা আর এগোয় না"
        },
        "p": [
          {
            "en": "In the accounts Ibn Kathir and al-Qurtubi give, there is a writing before the deed and a writing after it, and they agree. A reader may feel an old question stir: if it was written first, how is it mine? The commentaries read here do not take that question up under this verse, and it is not argued here. The verse's own closing words stay with the people addressed: what you used to do. Why Allah should have anything written, when He forgets nothing, is a question at-Tabari raises himself; his answers are at 6:59 and 7:8.",
            "bn": "ইবন কাসীর ও কুরতুবীর আনা বর্ণনায় একটা লেখা আমলের আগের, আরেকটা পরের, আর দুটো মিলে যায়। পাঠকের মনে পুরোনো এক প্রশ্ন নড়ে উঠতে পারে: আগেই যদি লেখা থাকে, তবে কাজটা আমার হলো কী করে? এখানে দেখা তাফসীরগুলো এ আয়াতে সে প্রশ্ন তোলে না, এ লেখাও তর্কে যায় না। আয়াতের শেষ কথাটা থেকে যায় যাদের বলা হচ্ছে তাদের সঙ্গেই: তোমরা যা করতে। আল্লাহ কিছুই ভোলেন না, তবু লেখান কেন, এ প্রশ্ন তাবারী নিজেই তোলেন। তাঁর উত্তর আছে ৬:৫৯ ও ৭:৮ আয়াতের লেখায়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, and none is brought in. The accounts above are the words of Companions and of early Muslims after them. They speak of matters no one can go and check, so they are passed on under their names, with nothing added to the picture. The sentence they all explain does not depend on their details. What people did was put in writing at Allah's command, and the writing will tell the truth about them.",
            "bn": "এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়ে না, তাই এ লেখাতেও আনা হলো না। উপরের বর্ণনাগুলো সাহাবীদের আর তাঁদের পরের যুগের মুসলিমদের কথা। এসব এমন বিষয়, যা কেউ গিয়ে মিলিয়ে দেখতে পারে না। তাই যাঁর কথা তাঁর নামেই থাকল, ছবিতে বাড়তি কোনো রং চড়ানো হলো না। যে বাক্যটির ব্যাখ্যা তাঁরা সবাই দিচ্ছেন, তা এসব খুঁটিনাটির উপর দাঁড়িয়ে নেই। মানুষ যা করেছে, আল্লাহর আদেশে তা লেখা হয়েছে, আর সেই লেখা তাদের ব্যাপারে সত্যই বলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Telling the Day Truthfully",
          "bn": "দিনের কথা সত্যি করে বলা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a book that Allah opens on the Day, before those who are called to it. It describes that, and it licenses nothing against any living person or community. No reader knows what stands in another person's record, or what in it has been repented of and forgiven, and no one is asked to keep a second copy on a neighbour. At-Tabari has the words said to every nation that is called, and each reader belongs to one of them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন এক কিতাবের বর্ণনা দেয়, যা আল্লাহ সেদিন খুলবেন, যাদের ডাকা হয়েছে তাদের সামনে। বর্ণনা এটুকুই। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার বা বলার অনুমতি এ আয়াত দেয় না। অন্যের আমলনামায় কী আছে, তার কতটুকু তওবায় মাফ হয়ে গেছে, কোনো পাঠক তা জানে না। প্রতিবেশীর নামে আরেকটা খাতা খুলতেও কাউকে বলা হয়নি। তাবারীর ভাষ্যে কথাগুলো বলা হবে ডাক পাওয়া প্রত্যেক জাতিকে, আর প্রত্যেক পাঠক তারই কোনো একটির মানুষ।"
          },
          {
            "en": "At-Tabari's phrase, if you deny it, suggests a practice for this side of the Day: deny less now. In the evening I can go over the day the way the book would tell it, dropping the version in which I was patient and everyone else was rude, and putting back the sentence I skipped when I told the story at dinner. Where the honest version has a wrong in it, there is still time to apologise, to return what is owed, and to ask Allah's forgiveness.",
            "bn": "তাবারীর কথাটা, 'তোমরা অস্বীকার করলে', সেদিনের আগেই একটা অভ্যাসের কথা মনে করিয়ে দেয়: অস্বীকার করা এখনই কমাই। সন্ধ্যায় দিনটা একবার ফিরে দেখি, কিতাব যেভাবে বলবে সেভাবে। যে গল্পে শুধু আমিই ধৈর্য ধরেছি আর বাকি সবাই অভদ্র, সেটা সরিয়ে রাখি। রাতের খাবারে গল্পটা বলার সময় যে বাক্যটা চেপে গিয়েছিলাম, সেটা জায়গামতো ফিরিয়ে আনি। সত্যি ভাষ্যে যদি কোনো অন্যায় ধরা পড়ে, এখনো সময় আছে মাফ চাওয়ার, পাওনা ফেরত দেওয়ার, আল্লাহর কাছে ইস্তিগফার করার।"
          },
          {
            "en": "His other word, dictated, carries hope. Someone who is dictating can still choose the next line. A gentle answer to a tired parent, a debt paid on the day it was due, a prayer that no one saw: a book that misses nothing does not miss these either. So there is no need to announce them, and no need to worry that they are lost. What the verse asks of an ordinary evening is small and exact: let tomorrow's line be one I could bear to hear read out.",
            "bn": "তাঁর অন্য শব্দটায়, 'বলে লেখানো'য়, আশাও আছে। যে বলে লেখাচ্ছে, পরের লাইনটা সে এখনো বেছে নিতে পারে। ক্লান্ত মা-বাবাকে নরম গলায় একটা জবাব, সময়মতো শোধ করা ঋণ, কারও চোখে না পড়া এক ওয়াক্ত নামায: যে কিতাব কিছুই বাদ দেয় না, সে এগুলোও বাদ দেয় না। তাই এসব বলে বেড়ানোর দরকার নেই, হারিয়ে যাওয়ার ভয়ও নেই। সাধারণ এক সন্ধ্যার কাছে আয়াতটির চাওয়া ছোট, কিন্তু মাপা: আগামীকালের লাইনটা এমন হোক, যা পড়ে শোনানো হলে আমি শুনতে পারব।"
          }
        ]
      }
    ]
  },
  "45:31": {
    "sections": [
      {
        "h": {
          "en": "The Other Arm of the Division",
          "bn": "ভাগের অপর দিক"
        },
        "p": [
          {
            "en": "Wa-amma alladhina kafaru: and as for those who disbelieved. Twelve Arabic words complete a scene that opened in 45:28, where every nation kneels and is called to its record, and ran on through 45:29, where that record speaks about them in truth. Then 45:30 opened a division with fa-amma: as for those who believed and did righteous deeds, their Lord admits them into His mercy. This verse is the second arm of that division. Ibn Kathir, in the abridged English rendering, introduces the passage as Allah's judgement in His creation on the Day of Resurrection.",
            "bn": "ওয়া আম্মাল্লাযীনা কাফারূ: আর যারা কুফরী করেছিল। আরবিতে বারোটি শব্দ, আর তা দিয়ে শেষ হচ্ছে এমন এক দৃশ্য, যা শুরু হয়েছিল ৪৫:২৮ আয়াতে। সেখানে প্রত্যেক জাতি নতজানু, প্রত্যেককে ডাকা হচ্ছে তার আমলনামার দিকে। ৪৫:২৯ আয়াতে সেই আমলনামা তাদের ব্যাপারে সত্য কথা বলে। তারপর ৪৫:৩০ আয়াত ফা-আম্মা দিয়ে একটা ভাগ শুরু করে: যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের রব তাদেরকে নিজের রহমতে দাখিল করবেন। এ আয়াত সেই ভাগের দ্বিতীয় দিক। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পুরো অংশটাকে পরিচয় করিয়ে দেয় কিয়ামতের দিন সৃষ্টির ব্যাপারে আল্লাহর ফায়সালা হিসেবে।"
          },
          {
            "en": "The two arms are not built alike. For the believers, 45:30 states an outcome at once and calls it the clear attainment. For those who disbelieved, this verse states no outcome at all. It puts a question to them, then two charges in the past tense: you were arrogant, and you were a criminal people. The address runs on into 45:32, and what befalls them is told from 45:33 onward. Before anything is done to them, they are reminded of what had already been done for them: the verses had been recited to them.",
            "bn": "দুই দিকের গড়ন এক রকম নয়। মুমিনদের বেলায় ৪৫:৩০ আয়াত সঙ্গে সঙ্গে পরিণতি জানিয়ে দেয়, আর সেটাকে বলে সুস্পষ্ট সাফল্য। কুফরকারীদের বেলায় এ আয়াত কোনো পরিণতির কথাই বলে না। বলে একটা প্রশ্ন, তারপর অতীতকালের দুটি অভিযোগ: তোমরা অহংকার করেছিলে, আর তোমরা ছিলে অপরাধী এক জাতি। এই সম্বোধন গড়িয়ে যায় ৪৫:৩২ আয়াত পর্যন্ত, আর তাদের কী ঘটবে তা আসে ৪৫:৩৩ থেকে। তাদের উপর কিছু করার আগে মনে করিয়ে দেওয়া হচ্ছে, তাদের জন্য আগেই কী করা হয়েছিল। আয়াতগুলো তাদের পড়ে শোনানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Supplying It Will Be Said",
          "bn": "উহ্য 'বলা হবে'"
        },
        "p": [
          {
            "en": "The verse moves from speaking about them, those who disbelieved, straight into speaking to them: were not My verses recited to you? All six Arabic commentaries fetched for it fill the gap with the same words. At-Tabari, al-Qurtubi, as-Sa'di and the Muyassar write fa-yuqalu lahum, so it will be said to them; al-Baghawi writes yuqalu lahum; Ibn Kathir writes that this is said to them. There is no disagreement here, and the bracketed words in the English translation do the same work.",
            "bn": "আয়াতটি তাদের সম্পর্কে কথা বলতে বলতে, মানে যারা কুফরী করেছিল, হঠাৎ সরাসরি তাদেরকেই সম্বোধন করে: আমার আয়াত কি তোমাদের কাছে পড়ে শোনানো হয়নি? এ আয়াতের জন্য যে ছয়টি আরবি তাফসীর আনা হয়েছে, সবগুলো এই ফাঁক একই কথা দিয়ে পূরণ করে। তাবারী, কুরতুবী, সা'দী আর মুয়াসসার লেখেন ফা-ইউকালু লাহুম, অর্থাৎ তাদেরকে বলা হবে। বাগাভী লেখেন ইউকালু লাহুম। ইবন কাসীর লেখেন, তাদেরকে এ কথা বলা হবে। এখানে কোনো মতভেদ নেই। বাংলা অনুবাদের 'তাদেরকে বলা হবে' কথাটিও ঠিক এই কাজই করে।"
          },
          {
            "en": "At-Tabari stops on a point of grammar this raises. Amma, as for, is answered by fa, so where is it? His answer: it is the fa inside a-fa-lam. Spelled out, the sentence would run fa-yuqalu lahum a-lam, so it is said to them: were not. Once yuqalu was dropped, the question's hamza, which must come first, took the front and the fa was set after it. He adds that the Arabs sometimes drop that fa altogether along with the verb, citing 3:106.",
            "bn": "এখান থেকে একটা ব্যাকরণের প্রশ্ন ওঠে, আর তাবারী সেখানে থামেন। আম্মা শব্দের জবাবে ফা আসে, তাহলে এখানে সেটা কোথায়? তাঁর উত্তর: আফালাম শব্দের ভেতরের ফা-ই সেটা। পুরো বাক্য খুলে বললে হতো ফা-ইউকালু লাহুম আলাম, অর্থাৎ তাদেরকে বলা হবে: কি হয়নি? ইউকালু শব্দটি বাদ পড়ার পর প্রশ্নবোধক হামযা, যাকে বাক্যের শুরুতেই থাকতে হয়, সামনে চলে আসে, আর ফা বসে তার পরে। তিনি আরও বলেন, এমন জায়গায় ক্রিয়াপদের সঙ্গে আরবরা কখনো ফা-টাকেও পুরোপুরি ফেলে দেয়, আর দৃষ্টান্ত হিসেবে আনেন ৩:১০৬।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Question Meets",
          "bn": "প্রশ্নটা যাদের সামনে"
        },
        "p": [
          {
            "en": "Who are those who disbelieved? At-Tabari describes them as those who denied the oneness of Allah and refused to single Him out for divinity in this world. The Muyassar gives three marks: they denied that Allah is the true God, belied His messengers, and did not act by His law. As-Sa'di says simply that they disbelieved in Allah. The descriptions differ in detail but point the same way. The kufr in view is a refusal of Allah Himself and of the message He sent.",
            "bn": "যারা কুফরী করেছিল, তারা কারা? তাবারীর বর্ণনায় তারা সেই লোক, যারা আল্লাহর একত্ব অস্বীকার করেছিল আর দুনিয়াতে উলূহিয়াতের জন্য একমাত্র তাঁকে মানতে রাজি হয়নি। মুয়াসসার তিনটি আলামত দেয়। তারা অস্বীকার করেছিল যে আল্লাহই সত্য ইলাহ, তাঁর রাসূলদের মিথ্যা বলেছিল, আর তাঁর শরীয়ত অনুযায়ী আমল করেনি। সা'দী সংক্ষেপে বলেন, তারা আল্লাহর সঙ্গে কুফরী করেছিল। খুঁটিনাটিতে বর্ণনাগুলো আলাদা, কিন্তু দিক একটাই। এখানে যে কুফরের কথা, তা খোদ আল্লাহকে আর তাঁর পাঠানো বার্তাকে প্রত্যাখ্যান।"
          },
          {
            "en": "Two of the commentaries fix the time of the recitation. At-Tabari and the Muyassar both add fi al-dunya: were not My verses recited to you in the world? The question is asked on the Day, about a life already over. Ibn Kathir rephrases it with a name of Allah: were not the verses of ar-Rahman, the Most Merciful, read to you? In the verse itself the verses are ayati, My verses. The One whose record has just spoken now asks about His own words.",
            "bn": "দুটি তাফসীর তিলাওয়াতের সময়টা নির্দিষ্ট করে দেয়। তাবারী আর মুয়াসসার দুজনেই যোগ করেন ফিদ-দুনইয়া: দুনিয়াতে কি আমার আয়াত তোমাদের পড়ে শোনানো হয়নি? প্রশ্নটা করা হচ্ছে সেই দিনে, এমন এক জীবন নিয়ে যা আগেই শেষ হয়ে গেছে। ইবন কাসীর প্রশ্নটা নতুন করে বলেন আল্লাহর একটি নাম জুড়ে: আর-রহমানের, পরম দয়াময়ের আয়াত কি তোমাদের পড়ে শোনানো হয়নি? আয়াতে শব্দটি আয়াতী, আমার আয়াত। যাঁর আমলনামা এইমাত্র কথা বলল, তিনিই এখন নিজের বাণীর কথা জিজ্ঞেস করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Meant to Reproach",
          "bn": "জানতে নয়, ভর্ৎসনায় প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the form: istifham tawbikh, a question of rebuke. Ibn Kathir and the Muyassar describe the words as said taqri'an wa tawbikhan, in reproach and rebuke, and as-Sa'di uses the same pair in the other order. None of them reads it as a request for information. The answer is already known to those who hear it, since they were the ones the verses were recited to. Its force lies in making them face a fact they cannot deny before the charges against them are named.",
            "bn": "কুরতুবী প্রশ্নটার ধরন বলে দেন: ইসতিফহামু তাওবীখ, ভর্ৎসনার প্রশ্ন। ইবন কাসীর আর মুয়াসসার বলেন, কথাগুলো বলা হবে তাকরী'আন ওয়া তাওবীখান, তিরস্কার আর ভর্ৎসনা হিসেবে। সা'দীও একই জোড়া শব্দ ব্যবহার করেন, শুধু উল্টো ক্রমে। তাঁদের কেউই একে তথ্য জানতে চাওয়া প্রশ্ন হিসেবে পড়েন না। যাদেরকে জিজ্ঞেস করা হচ্ছে, উত্তরটা তারা আগে থেকেই জানে, কারণ আয়াতগুলো তাদেরকেই পড়ে শোনানো হয়েছিল। প্রশ্নের জোর এখানেই। অভিযোগ উচ্চারণের আগে তাদেরকে এমন এক সত্যের মুখোমুখি করা হচ্ছে, যা অস্বীকার করার উপায় তাদের নেই।"
          },
          {
            "en": "The verb chosen for what reached them is tutla, recited. The verse does not say that the verses existed somewhere, or that they could have been found by someone who looked. It says they were recited to them, 'alaykum, addressed and heard. Ibn Kathir's paraphrase uses quri'at, read out. The point the question presses is that the message had come within reach. What follows in the verse is therefore not a story of people who never heard, but of people who heard and answered with pride.",
            "bn": "তাদের কাছে যা পৌঁছেছিল, তার জন্য বেছে নেওয়া ক্রিয়াপদ তুতলা, পড়ে শোনানো হতো। আয়াত বলছে না যে আয়াতগুলো কোথাও ছিল, কিংবা কেউ খুঁজলে পেয়ে যেত। বলছে, সেগুলো তাদেরকে পড়ে শোনানো হয়েছিল, আলাইকুম, তোমাদের উদ্দেশে, তোমাদের কানে। ইবন কাসীর ব্যাখ্যায় বলেন কুরি'আত, পড়া হয়েছিল। প্রশ্ন যে কথার উপর চাপ দেয় তা হলো, বার্তা তাদের নাগালে এসে গিয়েছিল। তাই আয়াতের বাকি অংশ এমন লোকদের কাহিনি নয়, যারা কখনো শোনেনি। এ কাহিনি তাদের, যারা শুনেছিল আর জবাব দিয়েছিল অহংকার দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proud Against Which Step",
          "bn": "অহংকার কোন ধাপে আটকায়"
        },
        "p": [
          {
            "en": "Fa-stakbartum: and you were arrogant. The commentators name what the pride was set against. At-Tabari and the Muyassar say they were too proud to listen to the verses and to believe in them. Ibn Kathir says they were too proud to follow them, and turned away when they heard them. Al-Qurtubi says they were too proud to accept them. As-Sa'di puts three verbs together: you were proud towards them, you turned away, and you disbelieved in them.",
            "bn": "ফাসতাকবারতুম: তখন তোমরা অহংকার করেছিলে। অহংকারটা কিসের বিরুদ্ধে ছিল, তাফসীরকারেরা তা নাম ধরে বলেন। তাবারী আর মুয়াসসারের মতে, আয়াত শুনতে আর তাতে ঈমান আনতে তারা নিজেদের বড় মনে করেছিল। ইবন কাসীর বলেন, আয়াত মেনে চলতে তারা অহংকার করেছিল, আর শোনার সময় মুখ ফিরিয়ে নিয়েছিল। কুরতুবীর কথায়, আয়াত কবুল করতে তারা অহংকার করেছিল। সা'দী তিনটি ক্রিয়া পাশাপাশি রাখেন: তোমরা আয়াতের সামনে অহংকার করেছ, মুখ ফিরিয়েছ, আর সেগুলোর সঙ্গে কুফরী করেছ।"
          },
          {
            "en": "These are not rival readings, and none of the commentators argues against another. Laid side by side, they mark the steps a verse asks of its hearer: to listen, to accept, to believe, to follow. In their glosses pride can stop a person at any one of them. At-Tabari's wording has them too proud even to listen; Ibn Kathir's has them hearing and then turning away. Both fit the verse, which says only that the recitation came and pride answered it.",
            "bn": "এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়, আর কোনো তাফসীরকার অন্যজনের বিরুদ্ধে যুক্তিও দেন না। পাশাপাশি রাখলে দেখা যায়, একটা আয়াত তার শ্রোতার কাছে কয়েকটি ধাপ চায়: শোনা, কবুল করা, ঈমান আনা, মেনে চলা। তাঁদের ব্যাখ্যায় অহংকার মানুষকে যেকোনো একটি ধাপেই আটকে দিতে পারে। তাবারীর ভাষায় তারা শুনতেই রাজি ছিল না। ইবন কাসীরের ভাষায় তারা শুনেছে, তারপর মুখ ফিরিয়েছে। দুটোই আয়াতের সঙ্গে মেলে, কারণ আয়াত শুধু এটুকু বলে যে তিলাওয়াত এসেছিল আর অহংকার তার জবাব দিয়েছিল।"
          },
          {
            "en": "The surah has drawn this figure before. In 45:8 a man hears Allah's verses recited to him and then persists in arrogance as if he had not heard them. There the scene is this world; here it is the Day, and the same pairing of recitation and pride is held up to those who chose it. The Day does not introduce a new charge. It returns to them the very response they gave while the verses were still reaching them.",
            "bn": "এই ছবি সূরাটি আগেও এঁকেছে। ৪৫:৮ আয়াতে এক লোক তার সামনে পড়া আল্লাহর আয়াত শোনে, তারপর এমনভাবে অহংকারে অটল থাকে যেন সে শোনেইনি। সেখানে দৃশ্যটা এই দুনিয়ার, আর এখানে কিয়ামতের দিনের। তিলাওয়াত আর অহংকারের সেই একই জোড়া এখন তুলে ধরা হচ্ছে তাদের সামনে, যারা তা বেছে নিয়েছিল। সেদিন নতুন কোনো অভিযোগ আনা হয় না। আয়াত যখন তাদের কাছে পৌঁছাচ্ছিল, তখন তারা যে জবাব দিয়েছিল, সেটাই তাদের কাছে ফিরিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Earns His Crime",
          "bn": "যে নিজের অপরাধ নিজে কামায়"
        },
        "p": [
          {
            "en": "Wa-kuntum qawman mujrimin: and you were a criminal people. Al-Qurtubi explains the word from its root. The Arabs say of a man, fulan jarimatu ahlihi, so-and-so is his family's jarima, when he is the one who earns for them. The mujrim, then, is one who has made himself earn sins. He adds a verse: Shall We then treat the Muslims like the mujrimin? (68:35). There the mujrim stands as the opposite of the Muslim, so here, he concludes, it means one whose sin is disbelief.",
            "bn": "ওয়া কুনতুম কাওমান মুজরিমীন: আর তোমরা ছিলে অপরাধী এক জাতি। কুরতুবী শব্দটার ব্যাখ্যা দেন তার মূল থেকে। আরবরা কোনো লোক সম্পর্কে বলে, ফুলানুন জারীমাতু আহলিহী, অমুক তার পরিবারের জারীমা, যখন সে-ই তাদের জন্য উপার্জন করে। তাহলে মুজরিম সেই লোক, যে নিজের জন্য গুনাহ কামিয়েছে। এর সঙ্গে তিনি একটি আয়াত আনেন: আমি কি মুসলিমদেরকে মুজরিমদের মতো গণ্য করব? (৬৮:৩৫)। সেখানে মুজরিম মুসলিমের বিপরীত। তাই তাঁর সিদ্ধান্ত, এখানে শব্দটির অর্থ সেই লোক, যার গুনাহ হলো কুফর।"
          },
          {
            "en": "The others take the word in the same direction. At-Tabari: a people who earned sins and disbelief in Allah, who did not believe in a return and did not believe in reward or punishment. The Muyassar calls them mushrikin who earned sins and did not believe in reward or punishment. Al-Baghawi gives two words, mutakabbirin kafirin, arrogant and disbelieving, folding the pride of the previous clause into the name. Ibn Kathir says they were criminals in their deeds, along with the denial their hearts contained.",
            "bn": "অন্যরাও শব্দটাকে একই দিকে নেন। তাবারী বলেন, তারা এমন জাতি, যারা গুনাহ আর আল্লাহর সঙ্গে কুফরী কামিয়েছিল, পুনরুত্থানে বিশ্বাস করত না, সওয়াব বা শাস্তিতেও বিশ্বাস করত না। মুয়াসসার তাদেরকে বলে মুশরিক, যারা গুনাহ কামাত আর সওয়াব-শাস্তিতে ঈমান রাখত না। বাগাভী দেন মাত্র দুটি শব্দ, মুতাকাব্বিরীন কাফিরীন, অহংকারী ও কাফির। আগের বাক্যের অহংকারকে তিনি এই নামের ভেতরেই গেঁথে দেন। ইবন কাসীর বলেন, তারা অপরাধী ছিল তাদের কাজে, তার সঙ্গে ছিল অন্তরে লুকানো অস্বীকার।"
          },
          {
            "en": "Read together, these glosses place the crime in two places at once. Ibn Kathir names both outright, the deeds and the heart. At-Tabari sets the earning of sins beside the refusal to believe in the return. The Muyassar and at-Tabari both tie it to disbelief in reward and punishment, which sits close to the doubt about the Hour that the next verse quotes from them. On these readings mujrimin is not a word for one bad act. It describes a people whose deeds and whose denial fed each other.",
            "bn": "ব্যাখ্যাগুলো একসঙ্গে পড়লে দেখা যায়, অপরাধটা একসঙ্গে দুই জায়গায়। ইবন কাসীর সরাসরি দুটোরই নাম নেন: কাজ আর অন্তর। তাবারী গুনাহ কামানোর পাশে রাখেন পুনরুত্থানে বিশ্বাস না করাকে। মুয়াসসার আর তাবারী দুজনেই একে বেঁধে দেন সওয়াব ও শাস্তিতে অবিশ্বাসের সঙ্গে, আর এটা পরের আয়াতে উদ্ধৃত কিয়ামত নিয়ে তাদের সন্দেহের খুব কাছাকাছি। এই ব্যাখ্যা অনুযায়ী মুজরিমীন কোনো একটা মন্দ কাজের নাম নয়। এ শব্দ এমন এক জাতির বর্ণনা, যাদের আমল আর অস্বীকার একে অপরকে পুষ্ট করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Greatest Gift Refused",
          "bn": "সবচেয়ে বড় নিয়ামত প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "As-Sa'di alone says what the recited verses had done for them. They had pointed you, he writes, to what sets you right and forbidden you what harms you, and they were the greatest blessing that reached you, had you been granted success in taking it. Then come his three verbs of refusal. Then his verdict: so you committed the greatest offence, wa-ajramtum ashadd al-jurm, and you perpetrated the gravest crime. His verb is built on the same root as mujrimin.",
            "bn": "পড়ে শোনানো আয়াতগুলো তাদের জন্য কী করেছিল, তা বলেন শুধু সা'দী। তিনি লেখেন, যাতে তোমাদের কল্যাণ, আয়াতগুলো সেদিকে তোমাদের পথ দেখিয়েছিল, আর যাতে তোমাদের ক্ষতি, তা থেকে নিষেধ করেছিল। তোমাদের কাছে যত নিয়ামত পৌঁছেছে, এগুলো ছিল তার মধ্যে সবচেয়ে বড়, যদি তা গ্রহণের তাওফীক তোমাদের হতো। এরপর আসে প্রত্যাখ্যানের সেই তিনটি ক্রিয়া। তারপর তাঁর রায়: ফলে তোমরা সবচেয়ে বড় অন্যায় করেছ, ওয়া আজরামতুম আশাদ্দাল জুরম, সবচেয়ে গুরুতর অপরাধ করেছ। তাঁর এই ক্রিয়াপদ মুজরিমীন শব্দের একই মূল থেকে গড়া।"
          },
          {
            "en": "On his reading the size of the crime follows the size of what was refused. The verses were not a burden laid on them but the largest good that had come their way, and turning from the largest good is the largest wrong. He closes with fa-l-yawma tujzawna ma kuntum ta'malun, so today you are recompensed for what you used to do, the words of 45:28 brought back. The question, the charges and the recompense are tied, in his few lines, into one account.",
            "bn": "তাঁর ব্যাখ্যায় অপরাধ কত বড়, তা মাপা হয় প্রত্যাখ্যান করা জিনিসটা কত বড় ছিল তা দিয়ে। আয়াতগুলো তাদের ঘাড়ে চাপানো বোঝা ছিল না। ছিল তাদের কাছে আসা সবচেয়ে বড় কল্যাণ। আর সবচেয়ে বড় কল্যাণ থেকে মুখ ফেরানোই সবচেয়ে বড় অন্যায়। তিনি শেষ করেন ফাল-ইয়াওমা তুজযাওনা মা কুনতুম তা'মালূন দিয়ে, অর্থাৎ আজ তোমাদেরকে প্রতিফল দেওয়া হবে তোমরা যা করতে তার। এ হলো ৪৫:২৮ আয়াতের কথাই, আবার ফিরে আসা। তাঁর কয়েক লাইনের ভেতরে প্রশ্ন, অভিযোগ আর প্রতিফল একই হিসাবে বাঁধা পড়ে যায়।"
          },
          {
            "en": "No hadith is attached to this verse in any of the commentaries fetched for it. The two narrations Ibn Kathir quotes in the same stretch of his commentary belong to the verses beside it: one, on Allah's mercy, to 45:30, and the other, on being forgotten as one forgot, to 45:34. They are left to those verses. What this verse offers is carried by its own words and by the commentators' reading of them, and that is enough to work with.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরেই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত নেই। ইবন কাসীর তাঁর তাফসীরের এই অংশে যে দুটি বর্ণনা আনেন, সেগুলো পাশের আয়াতগুলোর। এর একটি আল্লাহর রহমত নিয়ে, সেটা ৪৫:৩০ আয়াতের। অন্যটি যে যেমন ভুলেছিল তাকে তেমন ভুলে যাওয়া নিয়ে, সেটা ৪৫:৩৪ আয়াতের। সেগুলো সেই আয়াতগুলোর জন্যই রেখে দেওয়া হলো। এ আয়াত যা দেয়, তা বহন করে তার নিজের শব্দ আর সেই শব্দের ব্যাপারে তাফসীরকারদের ব্যাখ্যা। কাজ করার জন্য এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard by the Reader Today",
          "bn": "জীবিত কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what will be said on the Day to those who disbelieved, whom at-Tabari identifies as those who denied the oneness of Allah. It names no one now living. It gives no reader licence to point at a neighbour, a relative, a colleague or any community and call them the criminal people of this verse. Where anyone ends is for Allah to judge. The verse is His speech about His Day, not a label handed out for use.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, সেই দিন যারা কুফরী করেছিল তাদেরকে কী বলা হবে। তাবারী তাদের পরিচয় দেন আল্লাহর একত্ব অস্বীকারকারী হিসেবে। আজ বেঁচে থাকা কারও নাম আয়াতে নেই। প্রতিবেশী, আত্মীয়, সহকর্মী বা কোনো সম্প্রদায়ের দিকে আঙুল তুলে তাদেরকে এ আয়াতের অপরাধী জাতি বলার কোনো অনুমতি এ আয়াত কোনো পাঠককে দেয় না। কে কোথায় পৌঁছাবে, সে ফায়সালা আল্লাহর। আয়াতটি তাঁর দিন সম্পর্কে তাঁরই বাণী, কারও গায়ে সাঁটার লেবেল নয়।"
          },
          {
            "en": "What the verse can do for a believer is narrower and more useful. The verses are still being recited, in prayer, in a lesson, on a phone in a quiet room. The commentators named the steps pride can block: listening, accepting, believing, following. A reader can test each without making himself the subject of this verse. Do I listen, or let the recitation pass as sound? When a verse asks me to change, do I accept it or turn aside?",
            "bn": "একজন মুমিনের জন্য আয়াতটি যা করতে পারে, তা আরও সীমিত, তবে বেশি কাজের। আয়াত এখনো পড়ে শোনানো হচ্ছে, নামাযে, দারসে, নিরিবিলি ঘরে ফোনের পর্দায়। তাফসীরকারেরা সেই ধাপগুলোর নাম বলে দিয়েছেন, যেখানে অহংকার আটকে দিতে পারে: শোনা, কবুল করা, ঈমান আনা, মেনে চলা। নিজেকে এ আয়াতের লক্ষ্য না বানিয়েও প্রত্যেক পাঠক এগুলো যাচাই করতে পারেন। আমি কি মন দিয়ে শুনি, নাকি তিলাওয়াতকে শুধু আওয়াজ হয়ে চলে যেতে দিই? কোনো আয়াত যখন আমাকে বদলাতে বলে, আমি কি তা কবুল করি, নাকি পাশ কাটিয়ে যাই?"
          },
          {
            "en": "As-Sa'di's line gives the test its weight. If the verses are the greatest blessing that reaches a person, then the question on the Day is also a question about gratitude. It asks what was done with the largest gift ever placed within reach. A believer who hears the verse now still has time to answer it with deeds rather than with words on the Day, and to let each recitation that reaches him find him listening.",
            "bn": "সা'দীর কথা এই যাচাইকে ভারী করে তোলে। আয়াত যদি মানুষের কাছে পৌঁছানো সবচেয়ে বড় নিয়ামত হয়, তবে সেদিনের প্রশ্নটা শোকরেরও প্রশ্ন। প্রশ্নটা জানতে চায়, নাগালের মধ্যে রাখা সবচেয়ে বড় উপহারটা নিয়ে কী করা হয়েছিল। যে মুমিন আজ আয়াতটি শুনছেন, তাঁর হাতে এখনো সময় আছে। সেদিন মুখের কথা দিয়ে নয়, আজই আমল দিয়ে তিনি এ প্রশ্নের জবাব দিতে পারেন, আর এমনভাবে বাঁচতে পারেন যে প্রতিটি তিলাওয়াত তাঁকে মনোযোগী অবস্থায় পায়।"
          }
        ]
      }
    ]
  },
  "45:32": {
    "sections": [
      {
        "h": {
          "en": "Their Old Words Returned",
          "bn": "পুরোনো কথা ফিরে এল"
        },
        "p": [
          {
            "en": "Wa idha qila inna wa'da Allahi haqqun wa as-sa'atu la rayba fiha, qultum ma nadri ma as-sa'atu, in nazunnu illa zannan wa ma nahnu bi-mustayqinin: and when it was said, the promise of Allah is true and the Hour, there is no doubt about it, you said, we do not know what the Hour is; we only suppose, and we are not certain. 22 Arabic words. The verse does not open a new scene. It continues the address that 45:31 begins, spoken to those who disbelieved, after the believers of 45:30 have been admitted into mercy.",
            "bn": "ওয়া ইযা কীলা ইন্না ওয়া'দাল্লাহি হাক্কুন ওয়াস-সা'আতু লা রাইবা ফীহা, কুলতুম মা নাদরী মাস-সা'আহ, ইন নাযুন্নু ইল্লা যান্নান ওয়া মা নাহনু বিমুসতাইকিনীন: আর যখন বলা হয়েছিল, আল্লাহর প্রতিশ্রুতি সত্য, আর কিয়ামত, তাতে কোনো সন্দেহ নেই, তোমরা বলেছিলে, কিয়ামত কী আমরা জানি না, আমরা শুধু আন্দাজ করি, আর আমরা নিশ্চিত নই। আরবিতে মোট ২২টি শব্দ। আয়াতটি নতুন কোনো দৃশ্য খোলে না। ৪৫:৩১ আয়াতে কাফিরদের উদ্দেশে যে সম্বোধন শুরু হয়েছে, এটি তারই ধারাবাহিকতা। তার আগে ৪৫:৩০ আয়াতে মুমিনরা রহমতের ভেতরে প্রবেশ করেছেন।"
          },
          {
            "en": "At-Tabari frames it this way: wa yuqalu lahum hina'idhin, and it will be said to them at that time, followed by the verse. As-Sa'di places it in the same chain of reproach: yuwabbakhuna aydan, they are rebuked also, with these words, and he adds that they had said what they said munkirina, denying it. The abridged English Ibn Kathir says, on 45:31, that they will be admonished and criticised with the question put there. So the sentence is a reminder delivered on the Day itself: a quotation of what they used to say, set beside what they now see.",
            "bn": "তাবারী প্রসঙ্গটা বেঁধে দেন এভাবে: ওয়া য়ুকালু লাহুম হীনাইযিন, তখন তাদের বলা হবে। তারপর আসে আয়াতটি। সা'দী একে তিরস্কারের একই ধারায় রাখেন: য়ুওয়াব্বাখূনা আইদান, এ কথা দিয়েও তাদের ভর্ৎসনা করা হবে। তিনি যোগ করেন, তারা কথাগুলো বলেছিল মুনকিরীনা হয়ে, মানে অস্বীকার করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য ৪৫:৩১ আয়াতের আলোচনায় বলে, সেখানকার প্রশ্ন দিয়ে তাদের তিরস্কার আর সমালোচনা করা হবে। তাহলে বাক্যটি সেই দিনেই দেওয়া এক স্মরণ। দুনিয়ায় তারা যা বলত, তা এখন তাদের চোখের সামনের দৃশ্যের পাশে রেখে শোনানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Spoke and What They Said",
          "bn": "কে বলেছিল, কী বলেছিল"
        },
        "p": [
          {
            "en": "Who said it to them? The passive qila, it was said, leaves the speaker unnamed. Ibn Kathir supplies a speaker: idha qala lakum al-mu'minuna dhalika, when the believers said that to you, and the abridged English repeats it. At-Tabari and the Muyassar keep the address general, idha qila lakum, when it was said to you, without naming who spoke. Either way the content is the same pair of claims: that Allah's promise is true, and that there is no doubt about the Hour.",
            "bn": "কথাটা তাদের কে বলেছিল? কীলা, বলা হয়েছিল, এই কর্মবাচ্য ক্রিয়া বক্তার নাম বলে না। ইবন কাসীর বক্তার পরিচয় দেন: ইযা কালা লাকুমুল মুমিনূনা যালিকা, যখন মুমিনরা তোমাদের এ কথা বলত। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্যেও একই কথা আছে। তাবারী আর মুয়াসসার সম্বোধনটা সাধারণ রাখেন, ইযা কীলা লাকুম, যখন তোমাদের বলা হতো। কে বলেছিল, তা তাঁরা উল্লেখ করেন না। যেভাবেই পড়া হোক, কথা দুটোই: আল্লাহর প্রতিশ্রুতি সত্য, আর কিয়ামতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "At-Tabari unpacks both. The promise is that which Allah made to His servants, that He would give them life after their death and raise them from their graves. The Hour is that which He told them He would establish to gather them, for the reckoning, for reward on obedience and for punishment on disobedience. He adds that the ha in fiha refers back to the Hour. Al-Qurtubi glosses the promise in two words, al-ba'thu ka'in, the resurrection will come to be. The Muyassar names it as Allah's promise to raise people from their graves.",
            "bn": "তাবারী দুটোই খুলে বলেন। প্রতিশ্রুতি হলো বান্দাদের প্রতি আল্লাহর সেই অঙ্গীকার: মৃত্যুর পর তিনি তাদের জীবিত করবেন, কবর থেকে ওঠাবেন। আর কিয়ামত সেই সময়, যা তিনি কায়েম করবেন বলে জানিয়েছেন, যাতে সবাইকে একত্র করা হয় হিসাবের জন্য, আনুগত্যের পুরস্কার আর নাফরমানির শাস্তির জন্য। তিনি এটাও বলেন, ফীহা শব্দের 'হা' সর্বনাম কিয়ামতের দিকেই ফিরেছে। কুরতুবী প্রতিশ্রুতির ব্যাখ্যা দেন দুটি শব্দে: আল-বা'সু কাইন, পুনরুত্থান ঘটবেই। মুয়াসসার বলে, এ হলো মানুষকে কবর থেকে ওঠানোর বিষয়ে আল্লাহর প্রতিশ্রুতি।"
          },
          {
            "en": "At-Tabari then states what the announcement was meant to do. Its meaning, he says, is this: the Hour, there is no doubt about its coming, so fear Allah, believe in Allah and His Messenger, and work for what will save you from Allah's punishment in it. On his reading the announcement was never a bare fact to be filed away. It carried a summons to act, and that is what makes the reply so stark: the message called for preparation, and the answer was to profess not knowing.",
            "bn": "এরপর তাবারী বলেন, ঘোষণাটার উদ্দেশ্য কী ছিল। তাঁর ভাষায় কথাটার মর্ম এই: কিয়ামত আসবে, তাতে কোনো সন্দেহ নেই। কাজেই আল্লাহকে ভয় করো, আল্লাহ আর তাঁর রাসূলের উপর ঈমান আনো, আর এমন আমল করো যা সেদিন আল্লাহর আযাব থেকে তোমাদের বাঁচাবে। তাঁর পাঠে ঘোষণাটা নিছক কোনো তথ্য ছিল না, যা শুনে তুলে রাখা যায়। এর ভেতরে ছিল কাজের ডাক। জবাবটা এত কঠিন শোনায় সে কারণেই। বার্তা ডেকেছিল প্রস্তুতির দিকে, আর উত্তরে তারা বলেছিল, আমরা জানি না।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'atu or As-Sa'ata",
          "bn": "আস-সা'আতু, না আস-সা'আতা"
        },
        "p": [
          {
            "en": "The phrase wa as-sa'atu la rayba fiha is read two ways, and three of the commentators report it. At-Tabari says that the general body of the readers of Medina and Basra, with some readers of Kufa, read as-sa'atu in the nominative, as the start of a new clause. The general body of the readers of Kufa read as-sa'ata in the accusative, joining it to inna wa'da Allahi haqqun. Al-Qurtubi and al-Baghawi name the accusative reading as Hamza's, joined to the promise, and say that the rest read the nominative, as the start of a clause.",
            "bn": "ওয়াস-সা'আতু লা রাইবা ফীহা অংশটি দুইভাবে পড়া হয়, আর তাফসীরকারদের তিনজন তা উল্লেখ করেছেন। তাবারী বলেন, মদীনা ও বসরার সাধারণ কারীরা এবং কুফার কিছু কারী আস-সা'আতু পড়েন পেশ দিয়ে, নতুন বাক্যের শুরু হিসেবে। আর কুফার সাধারণ কারীরা পড়েন আস-সা'আতা, যবর দিয়ে, ইন্না ওয়া'দাল্লাহি হাক্কুন অংশের সঙ্গে জুড়ে। কুরতুবী আর বাগাভী যবরের কিরাআতটি হামযার বলে উল্লেখ করেন, যেখানে শব্দটি প্রতিশ্রুতির সঙ্গে জোড়া। তাঁরা বলেন, বাকিরা পড়েন পেশ দিয়ে, নতুন বাক্যের শুরু হিসেবে।"
          },
          {
            "en": "Al-Qurtubi adds a second account of the nominative: it may be joined to the grammatical position of inna wa'da Allahi. He rules out joining it to the pronoun held within the verbal noun, because that pronoun has not been reinforced, and a nominative pronoun is joined to without reinforcement only in poetry. At-Tabari closes the question with his own verdict: both are widespread readings in the cities, sound in their Arabic and close in meaning, so whichever of them the reciter reads, he is right. In either reading the Hour belongs to what they were told.",
            "bn": "পেশের কিরাআতের আরেকটি ব্যাখ্যাও কুরতুবী দেন: শব্দটিকে ইন্না ওয়া'দাল্লাহি অংশের ব্যাকরণগত অবস্থানের সঙ্গে জোড়া ধরা যায়। তবে মাসদারের ভেতরে থাকা সর্বনামের সঙ্গে জোড়া ধরাকে তিনি ঠিক মনে করেন না। কারণ সে সর্বনামকে জোরদার করা হয়নি, আর জোরদার না করে কর্তৃকারকের সর্বনামের সঙ্গে কিছু জোড়া হয় কেবল কবিতায়। তাবারী প্রশ্নটার নিষ্পত্তি করেন নিজের রায় দিয়ে: দুটোই বিভিন্ন শহরে প্রচলিত কিরাআত, আরবি ভাষায় বিশুদ্ধ, অর্থেও কাছাকাছি। তাই কারী যেটাই পড়ুন, ঠিক পড়েছেন। যেভাবেই পড়া হোক, কিয়ামত তাদের শোনানো কথারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Professing Not to Know",
          "bn": "না জানার দাবি"
        },
        "p": [
          {
            "en": "Their first words were ma nadri ma as-sa'atu, we do not know what the Hour is. The commentators hear this not-knowing in different keys. At-Tabari treats it as a stance rather than a gap: they said it as takdhib, a denial of Allah's promise, a rejection of His report, and a denial of His power to give them life after their death. As-Sa'di, as noted, has them saying it munkirina, denying. On this reading the words sound like ignorance but work as refusal.",
            "bn": "তাদের প্রথম কথা ছিল মা নাদরী মাস-সা'আহ, কিয়ামত কী আমরা জানি না। এই না-জানাকে তাফসীরকারেরা ভিন্ন ভিন্ন সুরে শোনেন। তাবারীর কাছে এটা জ্ঞানের ঘাটতি নয়, একটা অবস্থান। তাঁর ভাষায় তারা কথাটা বলেছিল তাকযীব হিসেবে: আল্লাহর প্রতিশ্রুতিকে মিথ্যা বলে, তাঁর দেওয়া খবরকে ফিরিয়ে দিয়ে, আর মৃত্যুর পর তাদের জীবিত করার ব্যাপারে তাঁর কুদরতকে অস্বীকার করে। সা'দীর কথা আগেই এসেছে: তারা এ কথা বলেছিল মুনকিরীনা হয়ে, অস্বীকার করে। এই পাঠে কথাগুলো শুনতে অজ্ঞতার মতো, কিন্তু কাজ করে প্রত্যাখ্যান হিসেবে।"
          },
          {
            "en": "Al-Qurtubi gives the clause a narrower paraphrase: we do not know what the Hour is, hal hiya haqqun am batil, whether it is true or false. Ibn Kathir reads it as la na'rifuha, we do not know it, and the abridged English renders this as we do not recognise what you are talking about. The emphasis differs, with at-Tabari stressing denial and al-Qurtubi an uncertainty over true or false, and the two are left here side by side. The verse itself places the speakers among those whom 45:31 calls arrogant when the verses were recited.",
            "bn": "কুরতুবী অংশটির অর্থ করেন আরও সীমিতভাবে: কিয়ামত কী আমরা জানি না, হাল হিয়া হাক্কুন আম বাতিল, তা সত্য না মিথ্যা। ইবন কাসীর পড়েন লা না'রিফুহা, আমরা তা চিনি না। সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটা দাঁড়ায়: তোমরা কী বলছ, আমরা তা বুঝি না। জোরটা পড়েছে দুই জায়গায়। তাবারী জোর দেন অস্বীকারের উপর, আর কুরতুবী সত্য-মিথ্যা নিয়ে অনিশ্চয়তার উপর। দুটো পাঠই এখানে পাশাপাশি রাখা হলো। আয়াত নিজে এই বক্তাদের যে দলে রাখে, তাদের কথা ৪৫:৩১ জানিয়েছে: আয়াত পাঠ করে শোনানো হলে তারা অহংকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Supposing and Nothing Firmer",
          "bn": "আন্দাজের বেশি কিছু নয়"
        },
        "p": [
          {
            "en": "Then in nazunnu illa zannan, literally: we do not suppose except a supposition. Al-Qurtubi reports three ways of supplying what the phrase leaves implicit. The first is al-Mubarrad's: its underlying form is in nahnu illa nazunnu zannan, we are nothing but people supposing a supposition. The other two are each introduced with qila, it was said. The second is in nazunnu illa annakum tazunnuna zannan: we only suppose that you are yourselves supposing. The third restores the frame of the address: and you said, we only suppose, and we are not certain that the Hour is coming.",
            "bn": "এরপর ইন নাযুন্নু ইল্লা যান্নান, শব্দে শব্দে: আমরা আন্দাজ ছাড়া কিছু আন্দাজ করি না। বাক্যটির ভেতরে যা উহ্য আছে, তা পূরণের তিনটি পথ কুরতুবী উল্লেখ করেন। প্রথমটি মুবাররাদের: মূল গঠন হলো ইন নাহনু ইল্লা নাযুন্নু যান্নান, আমরা আন্দাজকারী ছাড়া আর কিছু নই। বাকি দুটি তিনি আনেন কীলা, বলা হয়েছে, শব্দ দিয়ে। দ্বিতীয়টি হলো: ইন নাযুন্নু ইল্লা আন্নাকুম তাযুন্নূনা যান্নান, আমরা শুধু এটুকু ধারণা করি যে তোমরা নিজেরাই আন্দাজ করছ। তৃতীয়টি সম্বোধনের কাঠামো ফিরিয়ে আনে: আর তোমরা বলেছিলে, আমরা শুধু আন্দাজ করি, কিয়ামত যে আসছে, তাতে আমরা নিশ্চিত নই।"
          },
          {
            "en": "The second of these turns the word back on those who spoke to them: the certainty of those who told them would itself be only a guess. Al-Qurtubi records it without preferring it, and he gives no ranking among the three. At-Tabari does not discuss the construction at all; he paraphrases it plainly: and you said, we do not suppose that the Hour is coming, except as a supposition. The Arabic is kept here as the commentators give it, with no further theory of the grammar added in this article's own voice.",
            "bn": "দ্বিতীয় ব্যাখ্যায় কথাটা ঘুরে যায় তাদের দিকে, যারা এদের কিয়ামতের কথা বলেছিল: সেই বক্তাদের নিশ্চয়তাও নাকি আন্দাজ মাত্র। কুরতুবী একে উল্লেখ করেন, অগ্রাধিকার দেন না। তিনটির মধ্যে কোনটি আগে, সে বিচারও তিনি করেন না। তাবারী গঠন নিয়ে কোনো আলোচনাই করেন না। তিনি সোজা অর্থ বলে দেন: তোমরা বলেছিলে, কিয়ামত আসবে, এ ধারণা আমরা আন্দাজের বেশি কিছু করি না। তাফসীরকারেরা আরবিটা যেভাবে দিয়েছেন, এখানে সেভাবেই রাখা হলো। এ লেখা নিজের পক্ষ থেকে ব্যাকরণের নতুন কোনো তত্ত্ব যোগ করেনি।"
          },
          {
            "en": "Others gloss the weight of the guess. Ibn Kathir explains it as in natawahhamu wuqu'aha illa tawahhuman, we only fancy that it will happen, and adds: marjuhan, a likelihood outweighed. The abridged English puts it as we only remotely think that it might come. Al-Baghawi says they knew it only hadsan wa tawahhuman, by guesswork and fancy, and the Muyassar likewise says they expected its occurrence only as a fancy. On these glosses the supposition was not a leaning towards belief. It was a possibility they ranked as the less likely.",
            "bn": "অন্যরা ব্যাখ্যা করেন, আন্দাজটার ওজন কতটুকু ছিল। ইবন কাসীর বলেন, ইন নাতাওয়াহহামু উকূ'আহা ইল্লা তাওয়াহহুমান, এটা ঘটবে বলে আমরা শুধু কল্পনা করি। তারপর যোগ করেন: মারজূহান, অর্থাৎ যে সম্ভাবনা অন্য সম্ভাবনার কাছে হার মেনেছে। সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটা এমন: আমরা দূর থেকে ভাবি, হয়তো আসতেও পারে। বাগাভী বলেন, তারা এটা জানত শুধু হাদসান ওয়া তাওয়াহহুমান, অনুমান আর কল্পনায়। মুয়াসসারও বলে, এর ঘটার আশা তারা করত কেবল কল্পনা হিসেবে। এসব ব্যাখ্যায় আন্দাজটা বিশ্বাসের দিকে ঝোঁক ছিল না। ছিল এমন এক সম্ভাবনা, যাকে তারা কম সম্ভাব্য বলেই ধরে রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty They Disowned",
          "bn": "যে ইয়াকিন তারা মানেনি"
        },
        "p": [
          {
            "en": "The last clause, wa ma nahnu bi-mustayqinin, and we are not certain, completes the reply. Ibn Kathir links it to what came before with wa li-hadha qala, and for this reason He said: because their thought was the weaker likelihood, the clause follows that they were not mutahaqqiqin, not sure. At-Tabari names the object: not certain that it is coming, nor that it will be. Al-Baghawi has not certain that it will be, and the Muyassar, not sure that the Hour is coming.",
            "bn": "শেষ অংশ ওয়া মা নাহনু বিমুসতাইকিনীন, আর আমরা নিশ্চিত নই, জবাবটা পূর্ণ করে। ইবন কাসীর একে আগের কথার সঙ্গে জোড়েন ওয়া লিহাযা কালা বলে, মানে এ কারণেই তিনি বললেন। তাদের ধারণা যেহেতু দুর্বল সম্ভাবনার দিকে ছিল, তাই পরের অংশে আসে, তারা মুতাহাক্কিকীন নয়, নিশ্চিত নয়। তাবারী বলে দেন কী বিষয়ে নিশ্চিত নয়: কিয়ামত যে আসছে, কিংবা তা যে ঘটবে, সে ব্যাপারে। বাগাভীর ভাষায়, তা ঘটবে বলে তারা নিশ্চিত নয়। মুয়াসসারের ভাষায়, কিয়ামত আসছে বলে তারা নিশ্চিত নয়।"
          },
          {
            "en": "A reader of the whole surah may notice that this vocabulary has appeared before. In 45:24 the Qur'an reports those who say there is only this worldly life, and states that they have no knowledge of it: in hum illa yazunnun, they only suppose. Here, on the Day, the same root z-n-n returns in their own mouths, now quoted to them. And the announcement they answered, la rayba fiha, echoes 45:26, where the Day of Resurrection is called a day about which there is no doubt. The commentaries cited here do not draw these links; they are observations from the text itself.",
            "bn": "পুরো সূরা যিনি পড়েন, তিনি খেয়াল করবেন, এই শব্দগুলো আগেও এসেছে। ৪৫:২৪ আয়াতে কুরআন তাদের কথা জানায়, যারা বলে দুনিয়ার এই জীবনই সব। কুরআন বলে, এ বিষয়ে তাদের কোনো জ্ঞান নেই: ইন হুম ইল্লা য়াযুন্নূন, তারা শুধু আন্দাজ করে। এখানে, সেই দিনে, য-ন-ন ধাতুটি ফিরে এসেছে তাদের নিজেদের মুখে, আর তাদেরকেই তা শোনানো হচ্ছে। যে ঘোষণার জবাব তারা দিয়েছিল, সেই লা রাইবা ফীহা মনে করিয়ে দেয় ৪৫:২৬ আয়াতকে, যেখানে কিয়ামতের দিনকে বলা হয়েছে এমন দিন, যাতে কোনো সন্দেহ নেই। এখানে উদ্ধৃত তাফসীরগুলো এই যোগসূত্র টানে না। এগুলো আয়াতের পাঠ থেকেই চোখে পড়া কথা।"
          },
          {
            "en": "The verses on either side carry the rest. The loss of the people of falsehood on the Day the Hour comes was announced in 45:27, and what becomes of these speakers after this exchange is the subject of the verses that follow, which this article leaves to them. This verse holds a single moment: words they once said, returned to them in a place where no one can call the Hour a guess any longer.",
            "bn": "বাকি কথা আছে আগে-পরের আয়াতগুলোতে। কিয়ামতের দিন বাতিলপন্থীরা যে ক্ষতিগ্রস্ত হবে, সে ঘোষণা এসেছে ৪৫:২৭ আয়াতে। আর এ কথোপকথনের পর এই বক্তাদের কী হয়, তা পরের আয়াতগুলোর বিষয়। সে আলোচনা সেখানেই থাকল। এ আয়াত ধরে রাখে একটিমাত্র মুহূর্ত: তারা একদিন যে কথা বলেছিল, তা তাদের কাছে ফিরে এসেছে এমন জায়গায়, যেখানে কিয়ামতকে আর কেউ আন্দাজ বলতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt Is Not This Refusal",
          "bn": "প্রশ্ন আর প্রত্যাখ্যান আলাদা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a group of deniers on the Day, rebuked because, when the verses were recited to them, they met them with arrogance, as 45:31 says, and answered the promise with professed ignorance. It licenses nothing against any living person or community. It hands no reader a verdict on anyone's final standing, and no warrant to treat a neighbour, a relative or a whole people as the speakers of this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: সেই দিনের একদল অস্বীকারকারী, যাদের তিরস্কার করা হচ্ছে। তাদের সামনে আয়াত পাঠ করা হয়েছিল, তারা অহংকার করেছিল, ৪৫:৩১ যেমন বলে। আর আল্লাহর প্রতিশ্রুতির জবাবে তারা না-জানার দাবি করেছিল। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও শেষ পরিণতি নিয়ে রায় দেওয়ার অধিকার কোনো পাঠককে দেয় না। প্রতিবেশী, আত্মীয় বা গোটা কোনো জাতিকে এ আয়াতের বক্তা বানিয়ে দেখার ছাড়পত্রও দেয় না।"
          },
          {
            "en": "Nor does it turn a person who has questions or doubts today into one of them. The speakers here are marked by their reply after the message reached them, which at-Tabari reads as denial of the promise and rejection of the report. Someone who carries a question to learning is doing the opposite of saying we do not know and walking away. No commentary consulted for this verse attaches a sound hadith to it, so none is cited here, and none gives an occasion of revelation for it.",
            "bn": "আজ যার মনে প্রশ্ন বা সংশয় আছে, এ আয়াত তাকেও ওই দলের একজন বানায় না। এখানকার বক্তাদের চেনা যায় বার্তা পৌঁছানোর পর তাদের জবাব দিয়ে। তাবারীর পাঠে সে জবাব ছিল প্রতিশ্রুতিকে মিথ্যা বলা আর খবরকে ফিরিয়ে দেওয়া। যে মানুষ নিজের প্রশ্ন নিয়ে ইলমের কাছে যায়, সে তো উল্টো কাজ করছে। সে আমরা জানি না বলে মুখ ফিরিয়ে চলে যাচ্ছে না। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। কোনো তাফসীর এর শানে নুযূলও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing Your Own Yaqin",
          "bn": "নিজের ইয়াকিন মেপে দেখা"
        },
        "p": [
          {
            "en": "What can a believer take from words spoken by others? At-Tabari's paraphrase points the way: the announcement that there is no doubt about the Hour came with a summons to fear Allah, to believe, and to work for what saves. Certainty, on that reading, is meant to show in conduct. A person may affirm the Hour sincerely and still live a week as if it were a remote possibility. The verse invites an honest look at that gap, in oneself first, without turning the look outward onto others.",
            "bn": "অন্যদের মুখের কথা থেকে একজন মুমিন কী নেবেন? তাবারীর ব্যাখ্যা পথ দেখায়। কিয়ামতে কোনো সন্দেহ নেই, এই ঘোষণার সঙ্গে এসেছিল ডাক: আল্লাহকে ভয় করো, ঈমান আনো, আর এমন আমল করো যা বাঁচাবে। এই পাঠে ইয়াকিন ধরা পড়ার কথা মানুষের কাজে। মানুষ আন্তরিকভাবে কিয়ামত মেনেও গোটা একটা সপ্তাহ কাটিয়ে দিতে পারে এমনভাবে, যেন তা দূরের কোনো সম্ভাবনা। আয়াতটি সেই ফাঁকটার দিকে সৎভাবে তাকাতে ডাকে, আগে নিজের ভেতরে, অন্যের দিকে আঙুল না তুলে।"
          },
          {
            "en": "Some practical steps follow from the verse's own vocabulary. Notice where the word perhaps has crept into how you think of the Day, and set against it what was announced: Allah's promise is true. Bring the questions you carry to learning, to people of knowledge and to prayer, instead of letting them settle into a convenient guess. And test a single plan this week against certainty: if the Hour were as sure as tomorrow's morning, would this choice still stand? That is a mirror held up to the reader, and to nobody else.",
            "bn": "আয়াতের নিজের শব্দগুলো থেকেই কিছু কাজের কথা বেরিয়ে আসে। খেয়াল করুন, আখিরাতের কথা ভাবতে গিয়ে কোথায় 'হয়তো' শব্দটা ঢুকে পড়েছে। তার জায়গায় রাখুন সেই ঘোষণা: আল্লাহর প্রতিশ্রুতি সত্য। মনে যে প্রশ্নগুলো বয়ে বেড়াচ্ছেন, সেগুলো সুবিধাজনক আন্দাজ হয়ে থিতিয়ে যেতে দেবেন না। নিয়ে যান ইলমের কাছে, আলেমদের কাছে, দোয়ায়। আর এ সপ্তাহের অন্তত একটা পরিকল্পনা নিশ্চয়তার মাপে যাচাই করুন: কিয়ামত যদি কালকের সকালের মতোই নিশ্চিত হতো, এই সিদ্ধান্ত কি টিকত? এ আয়না পাঠকের নিজের জন্য, আর কারও জন্য নয়।"
          }
        ]
      }
    ]
  },
  "45:35": {
    "sections": [
      {
        "h": {
          "en": "The Cause Behind the Scene",
          "bn": "দৃশ্যের পেছনের কারণ"
        },
        "p": [
          {
            "en": "Dhalikum bi-annakumu ttakhadhtum ayati Allahi huzuwan wa gharratkumu al-hayatu ad-dunya, fa-l-yawma la yukhrajuna minha wa la hum yusta'tabun: that is because you took the verses of Allah in mockery and the life of this world deceived you; so today they will not be brought out of it, nor will they be asked to make amends. Sixteen Arabic words. This is the last verse of the surah's scene of judgement before 45:36 turns to praise, and it opens no new scene. It explains the scene already under way.",
            "bn": "যালিকুম বিআন্নাকুমুত্তাখাযতুম আয়াতিল্লাহি হুযুওয়াঁ ওয়া গাররাতকুমুল হায়াতুদ দুনইয়া, ফাল ইয়াওমা লা ইউখরাজূনা মিনহা ওয়া লা হুম ইউসতা'তাবূন: এটা এজন্য যে, তোমরা আল্লাহর আয়াতকে ঠাট্টার বিষয় বানিয়েছিলে, আর দুনিয়ার জীবন তোমাদের ধোঁকায় ফেলেছিল। তাই আজ তাদের সেখান থেকে বের করা হবে না, আর আল্লাহকে রাজি করানোর সুযোগও তাদের দেওয়া হবে না। আরবিতে ষোলোটি শব্দ। ৪৫:৩৬ আয়াত প্রশংসার দিকে ফেরার আগে সূরার বিচারদৃশ্যের এটাই শেষ আয়াত। নতুন কোনো দৃশ্য এখানে শুরু হয় না। যে দৃশ্য চলছে, আয়াতটি তার কারণ খুলে বলে।"
          },
          {
            "en": "The verses just before it set that scene. In 45:33 the evil of what they did becomes plain to them, and what they used to ridicule closes in around them. In 45:34 they are told: today We forget you as you forgot the meeting of this Day of yours; your shelter is the Fire, and you have no helpers. The opening word dhalikum, that, points back at all of it. Ibn Kathir paraphrases: We have repaid you with this repayment only because you took Allah's proofs as a joke. At-Tabari puts it as: this punishment of Allah that has come down on you today.",
            "bn": "আগের আয়াতগুলোই দৃশ্যটা সাজিয়ে রেখেছে। ৪৫:৩৩ আয়াতে তাদের মন্দ আমলগুলো তাদের সামনে স্পষ্ট হয়ে যায়, আর যা নিয়ে তারা ঠাট্টা করত তা-ই তাদের ঘিরে ধরে। ৪৫:৩৪ আয়াতে তাদের বলা হয়: আজ আমি তোমাদের ভুলে যাব, যেমন তোমরা এই দিনের সাক্ষাৎকে ভুলে গিয়েছিলে; তোমাদের আশ্রয় জাহান্নাম, তোমাদের কোনো সাহায্যকারী নেই। আয়াতের প্রথম শব্দ যালিকুম, অর্থাৎ ওটা, এই সবকিছুর দিকেই ইঙ্গিত করে। ইবন কাসীর ব্যাখ্যা করেন: তোমাদের এই প্রতিফল দিয়েছি শুধু এজন্য যে তোমরা আল্লাহর প্রমাণগুলোকে তামাশা বানিয়েছিলে। তাবারীর ভাষায়: আল্লাহর যে আযাব আজ তোমাদের উপর নেমে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs Turned Into Jest",
          "bn": "প্রমাণকে বানানো তামাশা"
        },
        "p": [
          {
            "en": "What did they mock? At-Tabari reads ayat Allah broadly: His proofs and evidences, and the verses of His Book that He sent down to His Messenger ﷺ. Ibn Kathir calls them hujaj Allah 'alaykum, Allah's proofs against you. Al-Qurtubi narrows the phrase to the Qur'an. The readings sit together, since the verses of the Book are themselves proofs. Huzuwan, in mockery, at-Tabari and Ibn Kathir both explain as sukhriya, ridicule, and Ibn Kathir uses two verbs for what they did with those proofs: they scoffed at them and made fun of them.",
            "bn": "তারা কী নিয়ে ঠাট্টা করেছিল? তাবারী আয়াতিল্লাহ, অর্থাৎ আল্লাহর আয়াত, কথাটিকে বড় পরিসরে পড়েন: আল্লাহর প্রমাণ ও দলিল, আর তাঁর কিতাবের সেই আয়াতগুলো যা তিনি তাঁর রাসূল ﷺ-এর উপর নাযিল করেছেন। ইবন কাসীর এগুলোকে বলেন হুজাজুল্লাহি আলাইকুম, তোমাদের বিরুদ্ধে আল্লাহর প্রমাণ। কুরতুবী শব্দটিকে কুরআনের মধ্যে সীমিত রাখেন। দুই ব্যাখ্যায় বিরোধ নেই, কারণ কিতাবের আয়াত নিজেই প্রমাণ। হুযুওয়ান, অর্থাৎ ঠাট্টা হিসেবে, তাবারী ও ইবন কাসীর দুজনেই এর মানে করেন সুখরিয়্যা, বিদ্রূপ। ইবন কাসীর এখানে দুটি ক্রিয়া ব্যবহার করেন: তারা প্রমাণগুলো নিয়ে উপহাস করত, আর মশকরা করত।"
          },
          {
            "en": "Al-Qurtubi glosses huzuw as la'ib, play, and the Muyassar joins the two: you took Allah's verses and His proofs as mockery and play. The surah has met this behaviour before. In 45:8 a man hears Allah's verses recited, then persists in arrogance as if he had not heard them, and in 45:9, whenever he learns something of the verses, he takes them in mockery. Near its end the surah returns to the same two things: arrogance when the verses were recited in 45:31, and now mockery in this verse, named on the Day as the cause.",
            "bn": "হুযুওয়ান শব্দের মানে কুরতুবী করেন লা'ইব, খেলা। মুয়াসসার দুটোকে একসঙ্গে বলে: তোমরা আল্লাহর আয়াত ও তাঁর প্রমাণগুলোকে ঠাট্টা আর খেলার জিনিস বানিয়েছিলে। এই আচরণের সঙ্গে সূরাটি আগেও পরিচয় করিয়েছে। ৪৫:৮ আয়াতে এক লোক আল্লাহর আয়াত তিলাওয়াত হতে শোনে, তারপর অহংকার নিয়ে এমনভাবে অটল থাকে যেন শোনেইনি। ৪৫:৯ আয়াতে সে আয়াতের কিছু জানলেই তা নিয়ে ঠাট্টা করে। শেষের দিকে এসে সূরাটি আবার সেই দুটি জিনিসে ফিরে আসে। ৪৫:৩১ আয়াতে তিলাওয়াতের সামনে অহংকার, আর এই আয়াতে ঠাট্টা, যা সেদিন কারণ হিসেবে উচ্চারিত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verses Asked For",
          "bn": "আয়াতগুলো যা চেয়েছিল"
        },
        "p": [
          {
            "en": "As-Sa'di adds a clause the others do not. They took the verses in mockery, he says, even though those verses call for al-jidd wa al-ijtihad, earnestness and effort, and for being received with joy, glad expectation and delight. On this reading the fault is not only that they rejected something. They gave the wrong response to something that asked for a particular one. A verse of Allah does not leave its hearer neutral. It asks to be taken seriously and to be welcomed gladly, and a laugh refuses both requests at once.",
            "bn": "সা'দী এখানে এমন একটি কথা যোগ করেন যা অন্যরা বলেননি। তারা আয়াতগুলোকে ঠাট্টার বিষয় বানিয়েছিল, অথচ এই আয়াতগুলো দাবি করে আল-জিদ্দ ওয়াল ইজতিহাদ, অর্থাৎ ঐকান্তিকতা আর প্রাণপণ চেষ্টা। আরও দাবি করে, এগুলোকে গ্রহণ করা হবে আনন্দ, সুসংবাদের প্রত্যাশা আর খুশি নিয়ে। এভাবে দেখলে তাদের দোষ শুধু কিছু একটা প্রত্যাখ্যান করা নয়। যে জিনিস নির্দিষ্ট এক ধরনের সাড়া চেয়েছিল, তারা তাকে দিয়েছে ঠিক উল্টো সাড়া। আল্লাহর আয়াত শ্রোতাকে নিরপেক্ষ থাকতে দেয় না। সে চায় গুরুত্ব, চায় খুশিমনে বরণ। একটা হাসি দুটো দাবিই একসঙ্গে ফিরিয়ে দেয়।"
          },
          {
            "en": "Here is the lesson the verse can carry for a believer, and it needs care. The verse describes people who disbelieved and mocked; it does not say that every lapse of attention in a Muslim is the same act. Yet as-Sa'di's words describe what any reader owes the verses: seriousness in the hearing and gladness in the receiving. A reader can test both without accusing anyone else. Do I meet the verses with effort, or with the half-attention I give to noise? Do I receive them as good news, or as an interruption?",
            "bn": "একজন মুমিনের জন্য আয়াতটির শিক্ষা এখানেই, তবে কথাটা সাবধানে বলতে হয়। আয়াতটি বলছে তাদের কথা, যারা কুফরী করেছিল আর ঠাট্টা করেছিল। মুসলিমের প্রতিটি অমনোযোগ যে একই কাজ, এমন কথা আয়াত বলে না। তবু সা'দীর কথাগুলো ধরিয়ে দেয়, প্রত্যেক পাঠকের উপর আয়াতের হক কী: শোনায় গুরুত্ব, আর গ্রহণে খুশি। অন্য কাউকে দোষ না দিয়েই পাঠক নিজেকে এ দুটো দিয়ে যাচাই করতে পারেন। আয়াতের সামনে আমি কি চেষ্টা নিয়ে বসি, নাকি হইচইয়ের দিকে যেমন আধখানা মন দিই, তেমন? আয়াতকে কি সুসংবাদ হিসেবে নিই, নাকি কাজের মাঝে বাধা হিসেবে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Life That Lulled Them",
          "bn": "যে জীবন ভুলিয়ে রাখল"
        },
        "p": [
          {
            "en": "The second cause is wa gharratkumu al-hayatu ad-dunya, and the life of this world deceived you. Ibn Kathir explains it as khada'atkum, it tricked you, so that you felt secure in it, itma'nantum ilayha, and ended among the losers. At-Tabari names what did the tricking, the adornment of worldly life, and what followed: you preferred it to working for what would save you today from Allah's punishment. Both describe a deception that worked through comfort rather than argument. The world felt settled enough to lean on, and they leaned.",
            "bn": "দ্বিতীয় কারণ: ওয়া গাররাতকুমুল হায়াতুদ দুনইয়া, আর দুনিয়ার জীবন তোমাদের ধোঁকা দিয়েছিল। ইবন কাসীর এর ব্যাখ্যা করেন খাদা'আতকুম দিয়ে, অর্থাৎ তোমাদের প্রতারিত করেছিল। ফলে তোমরা তাতে নিশ্চিন্ত হয়ে গিয়েছিলে, ইতমা'নানতুম ইলাইহা, আর শেষে ক্ষতিগ্রস্তদের দলে পড়েছ। তাবারী বলেন, ধোঁকাটা দিয়েছিল দুনিয়ার জীবনের সাজসজ্জা। তার ফল: যে আমল আজ তোমাদের আল্লাহর আযাব থেকে বাঁচাত, তার চেয়ে তোমরা দুনিয়াকেই বেশি পছন্দ করেছিলে। দুজনের কথাতেই ধোঁকাটা কাজ করেছে আরামের পথে, যুক্তির পথে নয়। দুনিয়াকে মনে হয়েছিল ভর দেওয়ার মতো শক্ত, আর তারা ভর দিয়েছিল।"
          },
          {
            "en": "As-Sa'di lists the means: its ornaments, its pleasures and its desires. Then he names the result in a sequence close to Ibn Kathir's: you felt at ease with it, you worked for it, and you left off working for the lasting home. Al-Qurtubi and al-Baghawi follow the deception further, into a belief. In al-Qurtubi's words, it deceived you with its falsehoods and its finery until you thought there was nothing beyond it and no resurrection. Al-Baghawi has it carry them to the point of saying: there is no resurrection and no reckoning.",
            "bn": "সা'দী উপায়গুলোর নাম বলেন: দুনিয়ার চাকচিক্য, তার স্বাদ আর তার কামনা-বাসনা। তারপর ফলাফলটা বলেন প্রায় ইবন কাসীরের ধারায়। তোমরা তাতে নিশ্চিন্ত হয়েছিলে, তার জন্য খেটেছিলে, আর স্থায়ী ঘরের জন্য কাজ ছেড়ে দিয়েছিলে। কুরতুবী ও বাগাভী ধোঁকাটাকে আরও দূর পর্যন্ত নিয়ে যান, একটা বিশ্বাস পর্যন্ত। কুরতুবীর ভাষায়, দুনিয়া তার মিথ্যা আর জৌলুস দিয়ে তোমাদের এমন ধোঁকা দিয়েছিল যে তোমরা ভেবেছিলে এর পরে আর কিছু নেই, পুনরুত্থান বলেও কিছু নেই। বাগাভীর বর্ণনায় এই ধোঁকা তাদের এ কথা বলা পর্যন্ত পৌঁছে দিয়েছিল: কোনো পুনরুত্থান নেই, কোনো হিসাবও নেই।"
          },
          {
            "en": "The Qur'an warns about this same verb elsewhere. In 31:33 and 35:5, right after the promise of Allah is true, it says: fa-la taghurrannakumu al-hayatu ad-dunya, so let not the life of this world deceive you. And 7:51 describes, in words very close to this passage, those who took their religion as distraction and play and whom the life of this world deceived, then says: today We forget them as they forgot the meeting of this Day of theirs. The warning given there in advance is the charge read out here.",
            "bn": "একই ক্রিয়া দিয়ে কুরআন অন্য জায়গায় আগাম সতর্ক করেছে। ৩১:৩৩ ও ৩৫:৫ আয়াতে, আল্লাহর প্রতিশ্রুতি সত্য বলার ঠিক পরে, বলা হয়েছে: ফালা তাগুররান্নাকুমুল হায়াতুদ দুনইয়া, দুনিয়ার জীবন যেন তোমাদের ধোঁকায় না ফেলে। আর ৭:৫১ আয়াত প্রায় এই অংশের ভাষাতেই তাদের কথা বলে, যারা নিজেদের দ্বীনকে খেলা-তামাশা বানিয়েছিল আর দুনিয়ার জীবন যাদের ধোঁকায় ফেলেছিল। তারপর বলে: আজ আমি তাদের ভুলে যাব, যেমন তারা এই দিনের সাক্ষাৎকে ভুলে গিয়েছিল। সেখানে যা আগাম সতর্কবাণী, এখানে তা-ই অভিযোগ হয়ে পড়ে শোনানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From You to They",
          "bn": "তোমরা থেকে তারা"
        },
        "p": [
          {
            "en": "Read the verse slowly and its grammar turns halfway. The first half addresses them directly: you took, the world deceived you. The second half speaks about them: they will not be brought out, nor will they be asked to make amends. At-Tabari marks the turn without explaining it. He opens with Allah, exalted be His mention, says: it will be said to them. At fa-l-yawma, today, he introduces the words again with Allah says, and this time without it will be said to them. The commentary marks the shift and leaves it there.",
            "bn": "ধীরে পড়লে দেখা যায়, আয়াতের মাঝখানে ব্যাকরণ বদলে যায়। প্রথম অর্ধেক তাদের সরাসরি সম্বোধন করে: তোমরা বানিয়েছিলে, দুনিয়া তোমাদের ধোঁকা দিয়েছিল। দ্বিতীয় অর্ধেক কথা বলে তাদের সম্পর্কে: তাদের বের করা হবে না, তাদের কাছে মিটমাটও চাওয়া হবে না। তাবারী এই বাঁকটা চিহ্নিত করেন, তবে ব্যাখ্যা দেন না। শুরুতে তিনি লেখেন: আল্লাহ, যাঁর স্মরণ সুউচ্চ, বলছেন, তাদের বলা হবে। ফাল ইয়াওমা, অর্থাৎ আজ, শব্দে এসে তিনি আবার লেখেন আল্লাহ বলছেন, এবার আর তাদের বলা হবে কথাটা থাকে না। তাফসীর বাঁকটুকু দেখিয়ে সেখানেই থামে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both record two readings of the first verb. Hamza and al-Kisa'i read la yakhrujuna, they will not come out, active; the others read la yukhrajuna, they will not be brought out, passive. Al-Qurtubi supports each with Qur'anic wording. For the active he cites 32:20: whenever they want to come out of it, they are put back into it. For the passive he cites the plea rabbana akhrijna, our Lord, bring us out, and similar wording, a plea found in 23:107. At-Tabari, Ibn Kathir, al-Qurtubi and the Muyassar all take minha, from it, as the Fire.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই প্রথম ক্রিয়াটির দুটি কিরাআত উল্লেখ করেন। হামযা ও কিসাঈ পড়েন লা ইয়াখরুজূনা, তারা বের হবে না, কর্তৃবাচ্যে। বাকিরা পড়েন লা ইউখরাজূনা, তাদের বের করা হবে না, কর্মবাচ্যে। কুরতুবী প্রতিটির পক্ষে কুরআনের ভাষা থেকে সমর্থন দেখান। কর্তৃবাচ্যের পক্ষে ৩২:২০: যখনই তারা সেখান থেকে বের হতে চাইবে, তাদের আবার সেখানে ফিরিয়ে দেওয়া হবে। কর্মবাচ্যের পক্ষে ফরিয়াদ রাব্বানা আখরিজনা, হে আমাদের রব, আমাদের বের করুন, আর এ ধরনের কথা। এই ফরিয়াদ আছে ২৩:১০৭ আয়াতে। তাবারী, ইবন কাসীর, কুরতুবী ও মুয়াসসার সবাই মিনহা, অর্থাৎ সেখান থেকে, বলতে জাহান্নাম বোঝান।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Asks for Amends",
          "bn": "ওজর শোনার দিন শেষ"
        },
        "p": [
          {
            "en": "The verse ends on wa la hum yusta'tabun, a passive verb, and the commentators explain it in two ways. Al-Qurtubi gives a single word, yustardawn: they are not asked to seek His pleasure, not invited to win back His favour. Ibn Kathir says la yutlabu minhum al-'utba, no making of amends is sought from them, and adds that they will be punished without reckoning and without reproach, just as a group of the believers will enter Paradise without punishment and without reckoning. On this side the stress falls on the asking that never comes.",
            "bn": "আয়াত শেষ হয় ওয়া লা হুম ইউসতা'তাবূন দিয়ে। ক্রিয়াটি কর্মবাচ্যে, আর তাফসীরকারেরা একে দুইভাবে ব্যাখ্যা করেন। কুরতুবী একটি শব্দেই বলেন, ইউসতারদাওন: আল্লাহর সন্তুষ্টি খোঁজার সুযোগ তাদের দেওয়া হবে না, তাঁর রাজি হওয়া ফিরে পাওয়ার ডাকও আসবে না। ইবন কাসীর বলেন, লা ইউতলাবু মিনহুমুল উতবা, তাদের কাছে মিটমাট চাওয়া হবে না। তিনি যোগ করেন, হিসাব আর তিরস্কার ছাড়াই তাদের শাস্তি দেওয়া হবে, যেমন মুমিনদের একটি দল আযাব আর হিসাব ছাড়াই জান্নাতে প্রবেশ করবে। এই দিকে জোরটা পড়ে সেই ডাকের উপর, যা আর কখনো আসবে না।"
          },
          {
            "en": "At-Tabari turns the phrase toward the world left behind: they will not be returned to the world to repent and to come back to turning to Allah from what they are punished for. The Muyassar says the same, with to repent and do righteous deeds. As-Sa'di puts a word before it, la yumhalun, they will not be given respite, and then: nor returned to the world to do good. Al-Baghawi reads it as not being asked to return to obedience to Allah, and gives the reason: on that Day He accepts neither excuse nor repentance.",
            "bn": "তাবারী কথাটাকে ফেলে আসা দুনিয়ার দিকে ঘোরান: যে কারণে তাদের শাস্তি হচ্ছে, তা থেকে তওবা করতে আর আল্লাহর দিকে ফিরতে তাদের দুনিয়ায় ফেরত পাঠানো হবে না। মুয়াসসারও একই কথা বলে, শুধু বলে তওবা করতে আর নেক আমল করতে। সা'দী এর আগে একটি শব্দ বসান, লা ইউমহালূন, তাদের আর সময় দেওয়া হবে না। তারপর বলেন, ভালো কাজ করার জন্য দুনিয়ায় ফেরতও পাঠানো হবে না। বাগাভী অর্থ করেন, আল্লাহর আনুগত্যে ফিরে আসতে তাদের বলা হবে না। কারণও তিনি বলে দেন: সেদিন আল্লাহ কোনো ওজর বা তওবা কবুল করবেন না।"
          },
          {
            "en": "These are two angles on one closed door rather than rival positions. One set of glosses looks at the asking: no one requests their amends or seeks their return to favour. The other looks at the place where amends could have been made, the world, and says there is no going back to it. The Qur'an uses the same phrase in 16:84, where the disbelievers are not given leave, and in 30:57, where the excuse of those who did wrong is of no benefit. And 41:24 adds: if they ask to make amends, they will not be granted it.",
            "bn": "এগুলো পরস্পরবিরোধী মত নয়, একই বন্ধ দরজাকে দুই দিক থেকে দেখা। এক দল ব্যাখ্যা তাকায় ডাকের দিকে: তাদের কাছে কেউ মিটমাট চায় না, আল্লাহর রাজি হওয়ায় ফেরার সুযোগও কেউ দেয় না। অন্য দল তাকায় সেই জায়গার দিকে, যেখানে শুধরে নেওয়া যেত, অর্থাৎ দুনিয়া। আর বলে, সেখানে ফেরার পথ নেই। একই বাক্যাংশ কুরআনে আরও আছে। ১৬:৮৪ আয়াতে কাফিরদের অনুমতি দেওয়া হয় না, আর ৩০:৫৭ আয়াতে জালিমদের ওজর কোনো কাজে আসে না। ৪১:২৪ আয়াত যোগ করে: তারা মিটমাট চাইলেও তা মঞ্জুর হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgetting, Then Praise",
          "bn": "ভুলে যাওয়া, তারপর প্রশংসা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. Ibn Kathir attaches one to 45:34, the verse before, and since that verse holds the sentence this verse explains, it is given here, marked as belonging there and not here. Muslim records it in his Sahih (2968), from Abu Hurayra (RA), as one part of a longer narration about the Day of Resurrection, in which Allah meets His servants one after another.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীর একটি হাদীস যুক্ত করেন আগের আয়াত ৪৫:৩৪-এর সঙ্গে। এই আয়াত যে রায়ের কারণ বলছে, সেই রায় আছে ওই আয়াতেই। তাই হাদীসটি এখানে আনা হলো, তবে স্পষ্ট করে বলে রাখা হলো যে সেটা ওই আয়াতের, এই আয়াতের নয়। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২৯৬৮) আবু হুরায়রা (রাঃ) থেকে এটি বর্ণনা করেছেন। এটি কিয়ামতের দিন সম্পর্কে এক দীর্ঘ বর্ণনার অংশ, যেখানে আল্লাহ একে একে তাঁর বান্দাদের মুখোমুখি হন।"
          },
          {
            "en": "In Muslim's wording Allah says to a servant: O, so and so, did I not honour you and make you the chief and provide you the spouse and subdue for you horses, camels, and afforded you an opportunity to rule over your subjects? He would say: Yes. And then it would be said: Did you not think that you would meet Us? And he would say: No. Thereupon He (Allah) would say: Well, We forget you as you forgot Us. He is asked about blessings first and about the meeting second, and the second answer decides.",
            "bn": "মুসলিমের বর্ণনায় আল্লাহ এক বান্দাকে বলবেন: হে অমুক, আমি কি তোমাকে সম্মান দিইনি, নেতা বানাইনি, স্ত্রী দিইনি, ঘোড়া আর উট তোমার বশে দিইনি, আর তোমাকে কি এমন সুযোগ দিইনি যে তুমি নেতৃত্ব করবে আর ভোগ করবে? সে বলবে: হ্যাঁ। তখন বলা হবে: তুমি কি ভেবেছিলে যে আমার সঙ্গে তোমার সাক্ষাৎ হবে? সে বলবে: না। তখন তিনি বলবেন: তাহলে আমি তোমাকে ভুলে যাব, যেমন তুমি আমাকে ভুলে গিয়েছিলে। প্রথমে প্রশ্ন নিয়ামত নিয়ে, তারপর সাক্ষাৎ নিয়ে। দ্বিতীয় উত্তরটাই সব ঠিক করে দেয়।"
          },
          {
            "en": "Then the surah closes. Fa-lillahi al-hamd: so to Allah belongs all praise, Lord of the heavens, Lord of the earth, Lord of the worlds; and His is the majesty in the heavens and the earth, and He is the Mighty, the Wise. Ibn Kathir's English abridgement places that praise after Allah has mentioned His judgement for the believers and the disbelievers. The sentence of this verse is followed at once by praise of Him whose judgement it is, and whose wisdom 45:37 names in its last word.",
            "bn": "তারপর সূরা শেষ হয়। ফালিল্লাহিল হামদ: সব প্রশংসা আল্লাহর, যিনি আসমানের রব, যমীনের রব, সারা জগতের রব। আসমান ও যমীনে শ্রেষ্ঠত্ব তাঁরই, আর তিনি মহাপরাক্রমশালী, প্রজ্ঞাময়। ইবন কাসীরের ইংরেজি সংক্ষেপ এই প্রশংসাকে রেখেছে মুমিন ও কাফিরদের ব্যাপারে আল্লাহর রায় বর্ণনার পরে। এ আয়াতের রায়ের ঠিক পরেই আসে তাঁর প্রশংসা, রায়টা যাঁর। তাঁর প্রজ্ঞার কথা ৪৫:৩৭ আয়াত বলে তার শেষ শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Hands the Reader",
          "bn": "পাঠকের হাতে যা তুলে দেয়"
        },
        "p": [
          {
            "en": "The verse describes what it describes: people who disbelieved, mocked the verses, and are addressed on the Day of Judgement. It licenses nothing against any living person or community. It does not let a reader name anyone today as one of them, call its sentence down on a neighbour, or treat someone who jokes carelessly as already beyond return. The closing of the door is told about that Day, fa-l-yawma; it is no verdict for anyone to pass in this world, where the door the verse speaks of still stands open.",
            "bn": "আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: যারা কুফরী করেছিল, আয়াত নিয়ে ঠাট্টা করেছিল, আর বিচারের দিন যাদের সম্বোধন করা হচ্ছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কাউকে তাদের একজন বলে দাগানো, প্রতিবেশীর উপর এর রায় চাপানো, বা অসাবধানে রসিকতা করা কাউকে ফেরার পথ হারানো বলে ধরে নেওয়া, কোনোটারই সুযোগ এখানে নেই। দরজা বন্ধ হওয়ার কথা বলা হয়েছে সেই দিন সম্পর্কে, ফাল ইয়াওমা। দুনিয়ায় কেউ এই রায় দিতে পারে না, কারণ এখানে আয়াতে বলা দরজাটা এখনো খোলা।"
          },
          {
            "en": "What it hands the reader is a question about the reader. At-Tabari, the Muyassar and as-Sa'di all explain the closed door as no return to the world to repent and do good, which tells the living where repentance is still received: here. As-Sa'di's earnestness and gladness give the measure. Treat the verses as something that asks for effort. Let no joke make them small in your company. Notice what in this world has made you too settled to work for the next. And make your amends while asking for them is still possible.",
            "bn": "পাঠকের হাতে আয়াতটি তুলে দেয় পাঠকেরই সম্পর্কে একটি প্রশ্ন। তাবারী, মুয়াসসার ও সা'দী সবাই বন্ধ দরজার মানে করেছেন তওবা আর নেক আমলের জন্য দুনিয়ায় ফেরার পথ না থাকা। এতে জীবিতরা জেনে যায়, তওবা এখনো কোথায় কবুল হয়: এখানেই। মাপকাঠি সা'দীর সেই দুটি কথা, ঐকান্তিকতা আর খুশি। আয়াতকে এমন কিছু হিসেবে নিন, যা চেষ্টা দাবি করে। আপনার মজলিসে কোনো রসিকতা যেন আয়াতকে ছোট করতে না পারে। খেয়াল করুন, দুনিয়ার কোন জিনিস আপনাকে এত নিশ্চিন্ত করে রেখেছে যে আখিরাতের কাজ পিছিয়ে যাচ্ছে। আর শুধরে নেওয়ার কাজটা সেরে ফেলুন, যতক্ষণ তা চাওয়ার সুযোগ আছে।"
          }
        ]
      }
    ]
  },
  "45:37": {
    "sections": [
      {
        "h": {
          "en": "Eight Words to Close a Surah",
          "bn": "আট শব্দে সূরার সমাপ্তি"
        },
        "p": [
          {
            "en": "The surah ends here. Wa-lahu al-kibriya'u fi s-samawati wa-l-ard, wa-huwa l-'azizu l-hakim: and His is the grandeur in the heavens and the earth, and He is the Mighty, the Wise. Eight words follow the eight of 45:36, fa-lillahi l-hamdu rabbi s-samawati wa-rabbi l-ardi rabbi l-'alamin: so to Allah belongs all praise, Lord of the heavens, Lord of the earth, Lord of the worlds. Ibn Kathir's English abridgement gives the order: after Allah mentioned His judgement for the believers and the disbelievers, He said the praise, and next He said this.",
            "bn": "সূরা এখানেই শেষ। ওয়া লাহুল কিবরিয়াউ ফিস সামাওয়াতি ওয়াল আরদ, ওয়া হুয়াল আযীযুল হাকীম: আসমান ও যমীনে মহিমা তাঁরই, আর তিনিই মহাপরাক্রমশালী, প্রজ্ঞাময়। ঠিক আগের আয়াত ৪৫:৩৬-এও আটটি শব্দ: ফালিল্লাহিল হামদু রাব্বিস সামাওয়াতি ওয়া রাব্বিল আরদি রাব্বিল আলামীন। অর্থাৎ সব প্রশংসা আল্লাহর, যিনি আসমানের রব, যমীনের রব, সমগ্র জগতের রব। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ এই ক্রমটা বুঝিয়ে দেয়। মুমিন ও কাফিরদের ব্যাপারে নিজের ফয়সালার কথা বলার পর আল্লাহ প্রশংসার কথা বললেন, তারপর বললেন এই আয়াতটি।"
          },
          {
            "en": "The two verses are built alike. In each, the one to whom something belongs comes first, lillahi and then lahu, and what is owned comes after: praise in the one, grandeur in the other. The commentators read the second as His alone. At-Tabari says the greatness and sovereignty in the heavens and the earth are His dun ma siwahu min al-alihati wa-l-andad, to the exclusion of every other god and rival set beside Him. The Muyassar opens with wa-lahu wahdahu, and His alone. Neither comments on the word order; both say it of the meaning.",
            "bn": "দুটি আয়াতের গড়ন একই রকম। দুটিতেই যাঁর জিনিস, তাঁর উল্লেখ আগে এসেছে: প্রথমটিতে লিল্লাহি, দ্বিতীয়টিতে লাহু। যে জিনিস তাঁর, তা এসেছে পরে: একটিতে প্রশংসা, অন্যটিতে মহিমা। তাফসীরকারেরা দ্বিতীয় আয়াতটিকে পড়েন একান্ত তাঁরই বলে। তাবারী বলেন, আসমান ও যমীনে মহত্ত্ব ও কর্তৃত্ব তাঁরই, দূনা মা সিওয়াহু মিনাল আলিহাতি ওয়াল আনদাদ। অর্থাৎ তাঁর পাশে দাঁড় করানো অন্য কোনো উপাস্য বা প্রতিদ্বন্দ্বীর তাতে কোনো ভাগ নেই। মুয়াসসার শুরুই করে ওয়া লাহু ওয়াহদাহু দিয়ে: আর তা কেবল তাঁরই। শব্দের ক্রম নিয়ে কেউ কিছু বলেননি। দুজনেই কথাটা বলেছেন অর্থের দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kibriya' Gathers",
          "bn": "কিবরিয়া শব্দে যা জমা"
        },
        "p": [
          {
            "en": "Kibriya' is a noun from the root k-b-r, the root of kabir, great. The commentators gloss it by gathering words around it rather than by one equivalent. Ibn Kathir begins with Mujahid, who said it means as-sultan, sovereign authority, and then adds his own sentence: He is al-'azim al-mumajjad, the Great, the Glorified, before whom everything is humbled and on whom everything depends. At-Tabari pairs two words, al-'azama wa-s-sultan, greatness and sovereignty. Al-Baghawi gives a single word, al-'azama, greatness, and moves straight on to a hadith.",
            "bn": "কিবরিয়া শব্দটি এসেছে ক-ব-র ধাতু থেকে, কাবীর বা 'বড়' শব্দও এই ধাতুর। তাফসীরকারেরা এর একটিমাত্র প্রতিশব্দ দেননি, বরং চারপাশে কয়েকটি শব্দ জড়ো করে অর্থটা ধরিয়েছেন। ইবন কাসীর শুরু করেন মুজাহিদের কথা দিয়ে। মুজাহিদ বলেছেন, এর মানে আস-সুলতান, অর্থাৎ সার্বভৌম কর্তৃত্ব। তারপর ইবন কাসীর নিজের কথা যোগ করেন: তিনি আল-আযীম আল-মুমাজ্জাদ, মহান ও মহিমান্বিত। সবকিছু তাঁর সামনে নত, সবকিছু তাঁর মুখাপেক্ষী। তাবারী দুটি শব্দ জোড়া দেন: আল-আযামা ওয়াস সুলতান, মহত্ত্ব ও কর্তৃত্ব। বাগাভী একটি শব্দই দেন, আল-আযামা, মহত্ত্ব। তারপর সোজা চলে যান একটি হাদীসে।"
          },
          {
            "en": "Al-Qurtubi lists six: al-'azama, al-jalal, al-baqa', as-sultan, al-qudra and al-kamal, greatness, majesty, permanence, sovereignty, power and perfection. The Muyassar's list is close to his, with kibriya' itself in place of permanence: greatness, majesty, grandeur, sovereignty, power and perfection, all belonging to Him alone. As-Sa'di gives three, al-jalal wa-l-'azama wa-l-majd, majesty, greatness and glory. No commentator sets his gloss against another's, and none needs to. Each takes a share of a word that holds more than any single gloss.",
            "bn": "কুরতুবী ছয়টি শব্দ গুনে দেন: আল-আযামা, আল-জালাল, আল-বাকা, আস-সুলতান, আল-কুদরা ও আল-কামাল। অর্থাৎ মহত্ত্ব, প্রতাপ, চিরস্থায়িত্ব, কর্তৃত্ব, ক্ষমতা ও পূর্ণতা। মুয়াসসারের তালিকা প্রায় একই, শুধু চিরস্থায়িত্বের জায়গায় আছে কিবরিয়া শব্দটি নিজেই। আর সবগুলোই সেখানে একমাত্র তাঁর। সা'দী দেন তিনটি শব্দ: আল-জালাল ওয়াল আযামা ওয়াল মাজদ, প্রতাপ, মহত্ত্ব ও গৌরব। কেউ অন্যের ব্যাখ্যার বিরুদ্ধে নিজেরটা দাঁড় করাননি, তার দরকারও নেই। শব্দটি এত কিছু ধরে রাখে যে কোনো একটি প্রতিশব্দে তা ফুরোয় না। প্রত্যেকে তার একেকটা অংশ তুলে এনেছেন।"
          },
          {
            "en": "The differences are of emphasis, not of meaning. Mujahid's sultan and at-Tabari's pairing lean towards authority, the right to command and to be obeyed. Al-Qurtubi's baqa' adds that this greatness lasts. As-Sa'di's majd leans towards glory, greatness that is praised. The English renderings show the same spread: the translation printed with this verse says grandeur, and Ibn Kathir's English abridgement says majesty, with Mujahid's word given as kingship. A reader loses nothing by holding all of them at once, and gains a fuller sense of the word.",
            "bn": "পার্থক্যগুলো তাই অর্থের নয়, জোরের। মুজাহিদের সুলতান আর তাবারীর জোড়া শব্দ ঝুঁকে আছে কর্তৃত্বের দিকে, মানে হুকুম দেওয়ার আর মান্য হওয়ার অধিকার। কুরতুবীর বাকা শব্দটি জানিয়ে দেয়, এই মহত্ত্ব চিরকাল থাকে। সা'দীর মাজদ ঝুঁকে আছে গৌরবের দিকে, এমন মহত্ত্ব যার প্রশংসা করা হয়। ইংরেজি অনুবাদেও একই বিস্তার দেখা যায়। এই আয়াতের সঙ্গে ছাপা অনুবাদ বলে grandeur, ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ বলে majesty, আর মুজাহিদের শব্দটিকে লেখে kingship। পাঠক সবগুলো একসঙ্গে ধরে রাখলে কিছু হারান না, বরং শব্দটির পূর্ণতর ধারণা পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Throughout the Heavens and Earth",
          "bn": "আসমান ও যমীন জুড়ে"
        },
        "p": [
          {
            "en": "The verse places the grandeur fi s-samawati wa-l-ard, in the heavens and the earth. It does not say over them, as though from a distance, but in them, where the creatures are. Ibn Kathir's sentence draws the consequence: kullu shay'in khadi'un ladayhi faqirun ilayhi, everything is humbled before Him and in need of Him. Nothing in either place stands outside that greatness to look at it from beside. The star, the mountain, the ruler and the ant are alike inside it, and alike in need.",
            "bn": "আয়াতটি মহিমার জায়গা বলে দেয়: ফিস সামাওয়াতি ওয়াল আরদ, আসমান ও যমীনে। দূর থেকে ওপরে নয়, বরং ভেতরে, যেখানে সৃষ্টিজগৎ বাস করে। এর ফল কী, ইবন কাসীরের বাক্যে তা স্পষ্ট: কুল্লু শাইয়িন খাদিউন লাদাইহি ফাকীরুন ইলাইহি। সবকিছু তাঁর সামনে নত, সবকিছু তাঁর মুখাপেক্ষী। আসমান বা যমীনের কোনো কিছুই এই মহিমার বাইরে দাঁড়িয়ে পাশ থেকে তা দেখছে না। তারা, পাহাড়, শাসক আর পিঁপড়া, সবাই সমানভাবে এর ভেতরে, আর সবাই সমানভাবে মুখাপেক্ষী।"
          },
          {
            "en": "At-Tabari reads the same phrase against the gods people set up. The greatness and sovereignty in the heavens and the earth are His, he says, to the exclusion of other gods and rivals. That ties the verse to the whole surah, which has argued from signs in the heavens and the earth since 45:3. Whatever is worshipped beside Him exists in those same heavens and that same earth, and so falls inside the greatness the verse names. The last verse answers every rival claim in one sentence.",
            "bn": "তাবারী একই অংশটি পড়েন মানুষের বানানো উপাস্যদের মুখোমুখি রেখে। তাঁর কথায়, আসমান ও যমীনে মহত্ত্ব ও কর্তৃত্ব তাঁরই, অন্য উপাস্য বা প্রতিদ্বন্দ্বীদের তাতে কোনো অংশ নেই। এতে আয়াতটি গোটা সূরার সঙ্গে জুড়ে যায়। ৪৫:৩ থেকেই সূরাটি যুক্তি দিয়ে আসছে আসমান ও যমীনের নিদর্শন দেখিয়ে। আল্লাহর পাশাপাশি যার ইবাদত করা হয়, সেও তো এই আসমান আর এই যমীনেরই বাসিন্দা। কাজেই সেও আয়াতে বলা মহিমার ভেতরেই পড়ে। প্রতিদ্বন্দ্বিতার সব দাবির জবাব শেষ আয়াতটি দেয় একটিমাত্র বাক্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Love and Lowliness",
          "bn": "ভালোবাসা আর বিনয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads 45:36 and 45:37 as a pair, and draws from them the fullest lesson in the commentaries fetched for this verse. The praise of the previous verse, he says, contains ath-thana' 'ala Allah bi-sifat al-kamal, extolling Allah by His attributes of perfection, together with loving Him and honouring Him. The kibriya' of this verse contains His greatness and His majesty. In his reading the surah closes on both, one verse each, and he does not stop at defining them.",
            "bn": "সা'দী ৪৫:৩৬ ও ৪৫:৩৭ আয়াতকে একসঙ্গে পড়েন। এই আয়াতের জন্য আনা তাফসীরগুলোর মধ্যে সবচেয়ে পূর্ণ শিক্ষাটা তিনিই বের করেন। তাঁর কথায়, আগের আয়াতের হামদ বা প্রশংসার ভেতরে আছে আস-সানাউ আলাল্লাহি বিসিফাতিল কামাল, অর্থাৎ পূর্ণতার গুণাবলি দিয়ে আল্লাহর গুণগান। তার সঙ্গে আছে তাঁকে ভালোবাসা ও সম্মান করা। আর এই আয়াতের কিবরিয়ার ভেতরে আছে তাঁর মহত্ত্ব ও প্রতাপ। তাঁর পাঠে সূরাটি শেষ হয় এই দুটি দিয়েই, প্রতিটির জন্য একটি করে আয়াত। তবে সংজ্ঞা দিয়েই তিনি থামেন না।"
          },
          {
            "en": "He states a principle: al-'ibadatu mabniyyatun 'ala ruknayn, worship is built on two pillars, mahabbatu Allah wa-dh-dhullu lahu, love of Allah and lowliness before Him. Both, he adds, grow out of knowing His praiseworthy qualities, His majesty and His kibriya'. Read that way, the last two verses of the surah are more than a closing formula. They lay the two foundations of worship side by side: what the heart loves in Him, named in the praise, and what it bows before, named in the grandeur.",
            "bn": "তিনি একটি মূলনীতি বলেন: আল-ইবাদাতু মাবনিয়্যাতুন আলা রুকনাইন, ইবাদত দাঁড়িয়ে আছে দুটি খুঁটির ওপর। মাহাব্বাতুল্লাহি ওয়ায যুল্লু লাহু: আল্লাহর প্রতি ভালোবাসা, আর তাঁর সামনে নিজেকে নত করা। তিনি আরও বলেন, এ দুটির জন্ম হয় আল্লাহর প্রশংসনীয় গুণ, তাঁর প্রতাপ আর তাঁর কিবরিয়া সম্পর্কে জানা থেকে। এভাবে পড়লে সূরার শেষ দুই আয়াত শুধু সমাপ্তির কোনো রীতি নয়। ইবাদতের দুই ভিত্তি এখানে পাশাপাশি রাখা। প্রশংসায় আছে হৃদয় তাঁর যা ভালোবাসে, আর মহিমায় আছে হৃদয় যার সামনে মাথা নোয়ায়।"
          },
          {
            "en": "A reader may see why the pairing matters. Love without lowliness can slide into a familiarity that takes Him lightly, and lowliness without love into a fear that runs from Him. As-Sa'di does not say this; he names only the two pillars and their source in knowledge. But that source gives the reader a task. Whoever wants more of both should learn more of who Allah is, and the two verses offer a beginning: Lord of everything, praised, and great beyond any rival.",
            "bn": "জোড়াটা কেন জরুরি, পাঠক নিজেই তা বুঝতে পারেন। বিনয় ছাড়া ভালোবাসা ধীরে ধীরে এমন ঘনিষ্ঠতায় গড়াতে পারে, যা তাঁকে হালকাভাবে নেয়। আর ভালোবাসা ছাড়া বিনয় হয়ে যেতে পারে এমন ভয়, যা তাঁর কাছ থেকে পালায়। এ কথা সা'দী বলেননি। তিনি শুধু দুটি খুঁটি আর তাদের উৎস, অর্থাৎ জানার কথা বলেছেন। তবে এই উৎসই পাঠকের হাতে একটা কাজ তুলে দেয়। যে দুটোই আরও বেশি চায়, তাকে আল্লাহকে আরও বেশি জানতে হবে। শুরুটা এই দুই আয়াতেই: সবকিছুর রব, প্রশংসিত, আর সব প্রতিদ্বন্দ্বীর ঊর্ধ্বে মহান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cloak and the Lower Garment",
          "bn": "চাদর আর ইযার"
        },
        "p": [
          {
            "en": "Two of the fetched commentators bring the same narration to this verse, one in which the Prophet ﷺ relays words of Allah, and it is the only hadith attached to the verse here. Ibn Kathir introduces it with wa-qad warada fi l-hadithi s-sahih, it has come in the sound hadith, gives a wording, and says Muslim narrated it bi-nahwihi, in similar words, through al-A'mash, from Abu Ishaq, from al-Agharr Abu Muslim, from Abu Hurayra and Abu Sa'id (RA). That is the chain of Sahih Muslim 2620.",
            "bn": "এই আয়াতের আলোচনায় দুজন তাফসীরকার একই বর্ণনা এনেছেন। তাতে নবী ﷺ আল্লাহর কথা পৌঁছে দিচ্ছেন। এখানে আয়াতটির সঙ্গে যুক্ত হাদীস এটিই, আর কোনোটি নয়। ইবন কাসীর এটি শুরু করেন এই কথায়: ওয়া কাদ ওয়ারাদা ফিল হাদীসিস সহীহ, অর্থাৎ সহীহ হাদীসে এসেছে। তারপর একটি পাঠ দিয়ে বলেন, মুসলিম এটি বর্ণনা করেছেন বিনাহবিহী, মানে কাছাকাছি শব্দে। সনদ হলো আ'মাশ থেকে আবু ইসহাক, তাঁর থেকে আগার আবু মুসলিম, তাঁর থেকে আবু হুরায়রা ও আবু সাঈদ (রাঃ)। সহীহ মুসলিমের ২৬২০ নম্বর হাদীসের সনদ এটিই।"
          },
          {
            "en": "Muslim's narration makes might and majesty Allah's alone. They are pictured as His own garments, and whoever contends with Him over them is warned of punishment. Its wording is in the reflection on 10:78. In the Arabic the first half speaks of Him, al-'izzu izaruhu wa-l-kibriya'u rida'uhu, might as the lower garment and majesty as the cloak, and the second turns to His own voice: fa-man yunazi'uni 'adhdhabtuh.",
            "bn": "মুসলিমের বর্ণনায় ইযয আর কিবরিয়া, অর্থাৎ প্রতাপ ও বড়ত্ব, কেবল আল্লাহর। দুটিকে দেখানো হয়েছে তাঁর নিজের পোশাকের ছবিতে, আর যে এ নিয়ে তাঁর সঙ্গে টানাটানি করে, তাকে শাস্তির সতর্কবার্তা দেওয়া হয়েছে। এর পুরো ভাষ্য আছে ১০:৭৮ আয়াতের আলোচনায়। আরবিতে লক্ষ করার মতো একটা জিনিস আছে। প্রথম অংশে কথা বলা হচ্ছে তাঁর সম্পর্কে: আল-ইযযু ইযারুহু ওয়াল কিবরিয়াউ রিদাউহু, ইযয যেন ইযার আর কিবরিয়া যেন চাদর। দ্বিতীয় অংশে কথা চলে যায় তাঁর নিজের মুখে: ফামান ইউনাযিউনী আযযাবতুহু।"
          },
          {
            "en": "The wordings differ, and they should not be blended. In the one Ibn Kathir quotes, and in the one al-Baghawi gives with his own chain, through 'Ata' ibn as-Sa'ib from al-Agharr from Abu Hurayra and without a grading, the lower garment is al-'azama, greatness, not al-'izz, and the end is the Fire rather than torment. Abu Dawud records a wording of that kind (4090) through the same 'Ata'. Muslim's al-'izz shares its root with al-'Aziz, the Name this verse goes on to say; the commentators do not remark on it.",
            "bn": "পাঠগুলো আলাদা, আর এগুলো মিশিয়ে এক করা ঠিক নয়। ইবন কাসীর যে পাঠ উদ্ধৃত করেছেন, আর বাগাভী নিজের সনদে যে পাঠ দিয়েছেন, তাতে ইযারের জায়গায় আছে আল-আযামা বা মহত্ত্ব, আল-ইযয নয়। আর শেষে শাস্তির জায়গায় আছে জাহান্নাম। বাগাভীর সনদ চলে আতা ইবনুস সাইব থেকে আগার হয়ে আবু হুরায়রা (রাঃ) পর্যন্ত, আর তিনি কোনো মান উল্লেখ করেননি। আবু দাউদও এই ধরনের একটি পাঠ বর্ণনা করেছেন (৪০৯০), সেই একই আতার সূত্রে। মুসলিমের আল-ইযয শব্দটি আর আয়াতের পরের নাম আল-আযীয একই ধাতুর। তাফসীরকারেরা অবশ্য এ নিয়ে কিছু বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Istakbartum, Then Kibriya'",
          "bn": "ইস্তাকবারতুম, তারপর কিবরিয়া"
        },
        "p": [
          {
            "en": "A reader of the Arabic will notice a word six verses back. In 45:31 those who disbelieved are asked: were not My verses recited to you, fa-stakbartum, and you were arrogant? Ibn Kathir's English abridgement explains it: you did not follow them out of pride and turned away on hearing them. Istakbara comes from the same root k-b-r as kibriya'. The fetched commentaries do not draw a line between the two verses, so it is offered here as an observation about the text, not as anyone's tafsir.",
            "bn": "আরবি পড়েন এমন পাঠকের চোখে ছয়টি আয়াত আগের একটি শব্দ পড়বে। ৪৫:৩১ আয়াতে কাফিরদের জিজ্ঞেস করা হয়: তোমাদের কাছে কি আমার আয়াত পড়া হয়নি? ফাসতাকবারতুম, তখন তোমরা অহংকার করেছিলে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ এর ব্যাখ্যা দেয়: অহংকারের কারণে তোমরা সেগুলো মানোনি, আর শুনেই মুখ ফিরিয়ে নিয়েছিলে। ইস্তাকবারা আর কিবরিয়া একই ক-ব-র ধাতু থেকে। আনা তাফসীরগুলো এই দুই আয়াতের মধ্যে কোনো যোগসূত্র টানেনি। তাই এটি এখানে রাখা হলো পাঠ্যের ওপর একটি পর্যবেক্ষণ হিসেবে, কারও তাফসীর হিসেবে নয়।"
          },
          {
            "en": "What the observation shows is simple. The people of 45:31 claimed greatness for themselves at the very moment the verses were recited to them, and the surah's last sentence says where greatness actually belongs: to Him, in the heavens and the earth. Muslim's narration names the same thing from the other side, as contending with Him over what is His. Read together, the verse and the narration present pride not as too much confidence but as a claim on something that belongs to Allah.",
            "bn": "পর্যবেক্ষণটা যা দেখায়, তা সরল। ৪৫:৩১-এর লোকেরা ঠিক যখন আয়াত শুনছিল, তখনই নিজেদের জন্য বড়ত্ব দাবি করেছিল। আর সূরার শেষ বাক্য জানিয়ে দেয়, বড়ত্ব আসলে কার: তাঁর, আসমান ও যমীনে। মুসলিমের বর্ণনা একই জিনিসকে দেখায় উল্টো দিক থেকে, তাঁর যা, তা নিয়ে তাঁর সঙ্গে টানাটানি হিসেবে। আয়াত আর বর্ণনা পাশাপাশি পড়লে অহংকারকে আর নিছক বাড়তি আত্মবিশ্বাস মনে হয় না। মনে হয় এমন কিছুর ওপর দাবি, যা আল্লাহর।"
          },
          {
            "en": "That makes this a verse for the reader's own heart. It describes Allah, and 45:31 describes what will be said to a people on the Day of Judgement. Neither licenses anything against any living person or community, and neither lets a reader name someone else as the proud one. The narration warns whoever contends, and the only person a reader can examine for that is himself: in how he hears correction, how he speaks of others, and how he sits when a verse is recited.",
            "bn": "তাই এ আয়াত পাঠকের নিজের হৃদয়ের জন্য। আয়াতটি আল্লাহর বর্ণনা দেয়, আর ৪৫:৩১ বলে বিচার দিবসে একদল লোককে কী বলা হবে। কোনোটিই কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। অন্য কাউকে অহংকারী বলে চিহ্নিত করারও সুযোগ দেয় না। বর্ণনাটি সতর্ক করে যে টানাটানি করে তাকে। আর পাঠক এ ব্যাপারে কেবল একজনকেই যাচাই করতে পারেন, নিজেকে। কেউ ভুল ধরিয়ে দিলে কীভাবে শোনেন, অন্যদের কথা কীভাবে বলেন, আর আয়াত পড়া হলে কীভাবে বসে থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty and Wise, Once More",
          "bn": "আবারও আযীয ও হাকীম"
        },
        "p": [
          {
            "en": "The surah opened in 45:2 by saying the Book is sent down from Allah, al-'Aziz al-Hakim, and it closes on the same two Names. The article on 45:2 sets out the commentators' glosses on both, so only what is new here needs adding. On this verse at-Tabari makes al-'Aziz the Subduer of all below Him, whom nothing subdues, and repeats his phrase about vengeance on His enemies, which describes Allah and labels no one. Ibn Kathir and the Muyassar say He is never overcome; as-Sa'di says the Subduer of everything.",
            "bn": "সূরাটি শুরু হয়েছিল ৪৫:২ আয়াতে এই কথা দিয়ে যে কিতাব নাযিল হয়েছে আল্লাহর কাছ থেকে, যিনি আল-আযীয, আল-হাকীম। শেষও হলো সেই দুই নামে। ৪৫:২-এর প্রবন্ধে দুটি নামের ওপর তাফসীরকারদের ব্যাখ্যা দেওয়া আছে, তাই এখানে শুধু নতুনটুকু যোগ করা দরকার। এই আয়াতে তাবারী বলেন, আল-আযীয তিনি, যিনি নিচের সবকিছুকে দমন করেন আর কিছুই তাঁকে দমন করতে পারে না। শত্রুদের ওপর প্রতিশোধের কথাটাও তিনি আবার বলেন। এটি আল্লাহর গুণের বর্ণনা, কারও গায়ে লাগানোর তকমা নয়। ইবন কাসীর ও মুয়াসসার বলেন, তাঁকে কখনো পরাস্ত করা যায় না। সা'দী বলেন, তিনি সবকিছুর ওপর পরাক্রান্ত।"
          },
          {
            "en": "Al-Hakim on this verse draws as-Sa'di's fullest gloss: alladhi yada'u l-ashya'a mawadi'aha, He who puts things in their places. He legislates nothing except for a wisdom and a benefit, and creates nothing except for a purpose and a use. Ibn Kathir and the Muyassar place His wisdom in His sayings and deeds, His law and His decree; at-Tabari places it in His management of creation, turning it as He wills. After kibriya', the two Names say that this greatness is never blind force: nothing overcomes it, and it is wise.",
            "bn": "এই আয়াতে আল-হাকীম নামের সবচেয়ে বিস্তারিত ব্যাখ্যা দেন সা'দী: আল্লাযী ইয়াদাউল আশইয়াআ মাওয়াদিআহা, যিনি প্রতিটি জিনিস তার ঠিক জায়গায় রাখেন। তিনি কোনো বিধান দেন না হিকমত ও কল্যাণ ছাড়া, আর কিছু সৃষ্টি করেন না উপকার ও উদ্দেশ্য ছাড়া। ইবন কাসীর ও মুয়াসসার তাঁর প্রজ্ঞা দেখেন তাঁর কথা ও কাজে, তাঁর শরীয়ত ও তাকদীরে। তাবারী দেখেন সৃষ্টির ব্যবস্থাপনায়, যাকে তিনি নিজের ইচ্ছামতো পরিচালনা করেন। কিবরিয়ার পরে এই দুই নাম জানিয়ে দেয়, এই মহিমা অন্ধ শক্তি নয়। কিছুই একে হারাতে পারে না, আর এর পুরোটা প্রজ্ঞায় ভরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Commentaries Close",
          "bn": "যেখানে তাফসীরগুলো থামে"
        },
        "p": [
          {
            "en": "The commentaries end their work on the surah here, and most end it in the surah's own words. Al-Qurtubi closes with wa-l-hamdu lillah, and praise belongs to Allah. As-Sa'di ends with wa-lillahi l-hamdu wa-n-ni'matu wa-l-fadl, to Allah belong praise, favour and grace. Ibn Kathir and the Muyassar finish their gloss with ta'ala wa-taqaddas, la ilaha illa huwa: exalted and holy is He, there is no god but He. At-Tabari and al-Qurtubi both add wa-Allahu a'lam, Allah knows best. Having explained the praise, each says it.",
            "bn": "সূরার তাফসীর এখানেই শেষ হয়, আর বেশির ভাগ তাফসীরকার শেষ করেন সূরারই ভাষায়। কুরতুবী থামেন ওয়াল হামদু লিল্লাহ বলে, সব প্রশংসা আল্লাহর। সা'দী শেষ করেন ওয়া লিল্লাহিল হামদু ওয়ান নি'মাতু ওয়াল ফাদল বলে: প্রশংসা, নিয়ামত ও অনুগ্রহ সবই আল্লাহর। ইবন কাসীর ও মুয়াসসার ব্যাখ্যা শেষ করেন তাআলা ওয়া তাকাদ্দাস, লা ইলাহা ইল্লা হুয়া বলে: তিনি মহান ও পবিত্র, তিনি ছাড়া কোনো ইলাহ নেই। তাবারী ও কুরতুবী দুজনেই যোগ করেন ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন। প্রশংসার ব্যাখ্যা দেওয়ার পর প্রত্যেকে নিজেও সেই প্রশংসা উচ্চারণ করেন।"
          },
          {
            "en": "The verse leaves the reader a measure to carry out of the surah. On as-Sa'di's account, praise needs lowliness beside it, and lowliness needs love. Grandeur in the heavens and the earth belongs to One; whatever greatness a person is given, rank, knowledge, strength or a following, is held inside His and answers to Him. Saying la ilaha illa huwa at the end of a reading, as the commentators did at the end of theirs, is a small way of handing back what was never ours to keep.",
            "bn": "আয়াতটি পাঠকের হাতে একটা মাপকাঠি দিয়ে যায়, যা নিয়ে তিনি সূরা থেকে বেরোবেন। সা'দীর কথা অনুযায়ী প্রশংসার পাশে বিনয় দরকার, আর বিনয়ের পাশে ভালোবাসা। আসমান ও যমীনে মহিমা একজনেরই। মানুষকে যত বড়ত্বই দেওয়া হোক, পদ, জ্ঞান, শক্তি কিংবা অনুসারী, সবই তাঁর মহিমার ভেতরে থাকে, আর সবকিছুর হিসাব তাঁর কাছে দিতে হয়। তাফসীরকারেরা যেমন নিজেদের লেখা শেষ করেছেন লা ইলাহা ইল্লা হুয়া বলে, পাঠকও তিলাওয়াত শেষে তা বলতে পারেন। যা কখনো আমাদের ছিল না, তা ফিরিয়ে দেওয়ার এ এক ছোট উপায়।"
          }
        ]
      }
    ]
  }
});
