/**
 * Tadabbur long-form articles — surah 42.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "42:1": {
    "sections": [
      {
        "h": {
          "en": "Two Letters Make a Verse",
          "bn": "দুই হরফেই পূর্ণ আয়াত"
        },
        "p": [
          {
            "en": "Ha-Mim: two letters, ha and mim, recited by their names rather than as a word. That is the whole of 42:1, a verse of a single written word. It opens Surat ash-Shura, and before anything is said about the letters, the commentators consulted here say what kind of surah this is. Al-Baghawi heads it with one word: Makki. The abridged Ibn Kathir says it was revealed in Makka. Al-Qurtubi gives the fuller picture, with names attached to each view.",
            "bn": "হা-মীম। দুটি হরফ, হা আর মীম, পড়া হয় হরফের নাম ধরে, শব্দ হিসেবে নয়। ৪২:১ আয়াত এটুকুই, লিখিত রূপে মাত্র একটি শব্দ। এ দিয়েই সূরা আশ-শূরার শুরু। হরফ নিয়ে কিছু বলার আগে এখানে দেখা তাফসীরকারেরা জানিয়ে দেন, সূরাটি কোন ধরনের। বাগাভী শিরোনামে একটি শব্দই লেখেন: মাক্কী। ইবন কাসীরের সংক্ষিপ্ত তাফসীর বলে, সূরাটি মক্কায় নাযিল হয়েছে। কুরতুবী ছবিটা আরও পূর্ণ করে দেন, প্রতিটি মতের সঙ্গে নাম জুড়ে দিয়ে।"
          },
          {
            "en": "He reports that it is Makki in the view of al-Hasan, 'Ikrima, 'Ata' and Jabir. Ibn 'Abbas and Qatada, he adds, made an exception of four verses revealed in Madina, beginning at qul la as'alukum 'alayhi ajran illa al-mawaddata fi al-qurba in 42:23. He counts the surah at fifty-three verses. So the opening verse heads a surah whose bulk, on every view he gives, came down in Makka. Ha-Mim is the first thing anyone reciting it says.",
            "bn": "তিনি জানান, হাসান, ইকরিমা, আতা ও জাবিরের মতে সূরাটি মাক্কী। ইবন আব্বাস (রাঃ) ও কাতাদা অবশ্য চারটি আয়াতকে আলাদা করেছেন। সেগুলো মদীনায় নাযিল হয়েছে, শুরু ৪২:২৩ আয়াতের কুল লা আসআলুকুম ‘আলাইহি আজরান ইল্লাল মাওয়াদ্দাতা ফিল কুরবা থেকে। কুরতুবীর গণনায় সূরার আয়াত তিপ্পান্নটি। অর্থাৎ তিনি যত মত এনেছেন, সবগুলোতেই সূরার বেশির ভাগ মক্কায় নাযিল। যে-ই সূরাটি তিলাওয়াত করুক, তার মুখে প্রথম আসে এই হা-মীম।"
          }
        ]
      },
      {
        "h": {
          "en": "Third in a Run of Seven",
          "bn": "সাত সূরার সারিতে তৃতীয়"
        },
        "p": [
          {
            "en": "The surah does not stand alone. Seven surahs in a row in the mushaf open with the same two letters: Ghafir at 40:1, Fussilat at 41:1, then ash-Shura, az-Zukhruf, ad-Dukhan, al-Jathiya and al-Ahqaf. Ash-Shura is the third. In each of the other six, Ha-Mim is followed at once by a sentence about the revelation: its sending down from Allah, or an oath by the clear Book. Here alone a second verse of letters, 'Ayn-Sin-Qaf, comes first.",
            "bn": "সূরাটি একা নয়। মুসহাফে পরপর সাতটি সূরা এই একই দুই হরফে শুরু: ৪০:১ আয়াতে গাফির, ৪১:১ আয়াতে ফুসসিলাত, তারপর আশ-শূরা, যুখরুফ, দুখান, জাসিয়া ও আহকাফ। আশ-শূরা এদের তৃতীয়। বাকি ছয়টিতে হা-মীমের ঠিক পরেই আসে ওয়াহী নিয়ে একটি বাক্য। কোথাও বলা হয় আল্লাহর পক্ষ থেকে নাযিল হওয়ার কথা, কোথাও শপথ করা হয় সুস্পষ্ট কিতাবের। শুধু এখানেই তার আগে আসে হরফের আরেকটি আয়াত, ‘আইন-সীন-ক্বাফ।"
          },
          {
            "en": "That setting matters for what follows. Al-Qurtubi's account of why the opening is counted as two verses rests on it: the surah sits among surahs whose first verse is Ha-Mim, and it follows the pattern of those before and after it. The parallels at 40:1 and 41:1 are only pointed to here; each has its own place. What this verse shares with them is its sound. What sets it apart is the partner that comes after it, at 42:2.",
            "bn": "এই অবস্থানটা পরের আলোচনার জন্য জরুরি। শুরুটা কেন দুই আয়াত গোনা হয়, কুরতুবীর বর্ণনায় তার ভিত্তি এখানেই। সূরাটি এমন সব সূরার মাঝে, যাদের প্রথম আয়াত হা-মীম, আর আগে-পরের সেই সূরাগুলোর ধারাই সে মেনে চলেছে। ৪০:১ ও ৪১:১ আয়াতের দিকে এখানে শুধু ইঙ্গিত করা হলো, প্রতিটির আলোচনা তার নিজের জায়গায়। ওদের সঙ্গে এ আয়াতের মিল তার উচ্চারণে। আর তাকে আলাদা করেছে পরের সঙ্গীটি, ৪২:২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Where Its Sisters Run On",
          "bn": "বোনেরা জোড়া, এখানে ছেদ"
        },
        "p": [
          {
            "en": "Why is Ha-Mim a verse of its own, with 'Ayn-Sin-Qaf a second verse, when other openings of four or five letters are not split? Al-Qurtubi records the question as 'Abd al-Mu'min put it to al-Husayn ibn al-Fadl: why was Ha-Mim cut off from 'Ayn-Sin-Qaf, when Kaf-Ha-Ya-'Ayn-Sad and Alif-Lam-Mim-Sad, among others, were not? The comparison can be seen in the mushaf itself: 19:1 and 7:1 are each a single verse made only of letters.",
            "bn": "হা-মীম কেন আলাদা এক আয়াত, আর ‘আইন-সীন-ক্বাফ কেন দ্বিতীয় আয়াত? চারটি বা পাঁচটি হরফের অন্য শুরুগুলো তো এভাবে ভাগ হয়নি। কুরতুবী প্রশ্নটি তুলে ধরেন সেভাবেই, যেভাবে আবদুল মু'মিন তা হুসাইন ইবনুল ফাদলকে করেছিলেন: কাফ-হা-ইয়া-‘আইন-সাদ, আলিফ-লাম-মীম-সাদ ও আরও কিছু শুরু জোড়া রইল, তাহলে হা-মীমকে ‘আইন-সীন-ক্বাফ থেকে কেটে আলাদা করা হলো কেন? তুলনাটা মুসহাফেই চোখে পড়ে। ১৯:১ ও ৭:১ দুটিই কেবল হরফ দিয়ে গড়া একক আয়াত।"
          },
          {
            "en": "His answer has two parts. First, this surah lies among surahs that open with Ha-Mim, so it ran the course of its peers before and after it, as though Ha-Mim were a subject and 'Ayn-Sin-Qaf its predicate. Second, the letters here were counted as two verses, while their sisters, written as one block, were each counted as a single verse. The article on 42:3 gives his answer in brief. Here the second part needs its full form, because it is a different kind of reason.",
            "bn": "তাঁর জবাবের দুটি অংশ। এক, সূরাটি হা-মীম দিয়ে শুরু হওয়া সূরাগুলোর মাঝখানে, তাই আগে-পরের সঙ্গীদের পথেই সে চলেছে। হা-মীম যেন উদ্দেশ্য, আর ‘আইন-সীন-ক্বাফ তার বিধেয়। দুই, এখানকার হরফগুলো গোনা হয়েছে দুই আয়াত হিসেবে, আর তাদের যে বোনেরা একসঙ্গে লেখা, সেগুলোর প্রতিটি গোনা হয়েছে একটি আয়াত হিসেবে। ৪২:৩ আয়াতের প্রবন্ধে তাঁর জবাব সংক্ষেপে এসেছে। এখানে দ্বিতীয় অংশটা পুরো রূপে দরকার, কারণ এ কারণ অন্য জাতের।"
          },
          {
            "en": "The first reason reads the split from meaning and setting; the second simply reports how the verses were counted and lets the count itself be the reason. Al-Qurtubi then sets beside both a broader remark, which he credits to al-Jurjani: the letters of the alphabet all share one meaning, in that they are the foundation of clear speech and the base on which language rests. On that view the split does not change what the letters are. It changes how the opening is counted.",
            "bn": "প্রথম কারণটি ভাগের ব্যাখ্যা খোঁজে অর্থ ও অবস্থানে। দ্বিতীয়টি শুধু জানায়, আয়াত কীভাবে গোনা হয়েছে, আর গণনাটাকেই কারণ হিসেবে দাঁড় করায়। এরপর কুরতুবী দুটির পাশে আরও বড় পরিসরের একটি কথা রাখেন, যা তিনি জুরজানীর নামে আনেন। বর্ণমালার সব হরফের অর্থ আসলে এক জায়গায় মেলে: এরাই স্পষ্ট কথার ভিত, ভাষার বুনিয়াদ। সে হিসেবে এই ভাগ হরফগুলোর স্বরূপ বদলায় না। বদলায় কেবল শুরুর আয়াত গোনার হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Apart, Written Joined",
          "bn": "আলাদা লেখা, জোড়া লেখা"
        },
        "p": [
          {
            "en": "A related question is how the letters are written. In the mushaf, Ha-Mim and 'Ayn-Sin-Qaf stand apart, while Kaf-Ha-Ya-'Ayn-Sad at the head of Maryam is written as one joined group. Al-Qurtubi relays, from al-Qushayri, an explanation that rests on something said about Ha-Mim: that it means humma, decreed is what will be. On that reading the scribes separated a group in which a verb is understood from a group in which none is.",
            "bn": "এর সঙ্গে জড়িত আরেকটি প্রশ্ন: হরফগুলো লেখা হয় কীভাবে। মুসহাফে হা-মীম আর ‘আইন-সীন-ক্বাফ আলাদা দাঁড়িয়ে, অথচ সূরা মারইয়ামের শুরুতে কাফ-হা-ইয়া-‘আইন-সাদ লেখা একসঙ্গে জুড়ে। কুরতুবী কুশাইরী থেকে একটি ব্যাখ্যা আনেন। তার ভিত্তি হা-মীম সম্পর্কে বলা একটি কথা: এর মানে হুম্মা, অর্থাৎ যা ঘটার তা নির্ধারিত হয়ে গেছে। এই পাঠ ধরলে লেখকেরা দুই রকম গুচ্ছকে আলাদা রেখেছেন। একটিতে ভেতরে একটি ক্রিয়া ধরে নেওয়া যায়, অন্যটিতে যায় না।"
          },
          {
            "en": "Al-Qushayri does not leave that as the only possibility. In the words al-Qurtubi gives, had the one been separated and the other joined, that too would have been allowed. The remark is modest: it offers a reason for a scribal habit and then grants that the habit could have gone the other way. It does not settle what Ha-Mim means, and al-Qurtubi introduces the gloss humma with it was said, not as his own reading.",
            "bn": "কুশাইরী অবশ্য একে একমাত্র সম্ভাবনা বলে ছেড়ে দেননি। কুরতুবীর উদ্ধৃত ভাষায়, একটিকে আলাদা আর অন্যটিকে জুড়ে লেখা হলেও তা জায়েয হতো। কথাটা বিনয়ী। লেখার একটি রীতির পেছনে একটা কারণ দেখায়, তারপর মেনে নেয় যে রীতিটা উল্টোও হতে পারত। হা-মীমের অর্থ এতে চূড়ান্ত হয় না। হুম্মা ব্যাখ্যাটিও কুরতুবী এনেছেন ‘বলা হয়েছে’ বলে, নিজের পাঠ হিসেবে নয়।"
          },
          {
            "en": "Al-Qurtubi also notes, crediting at-Tabari, a different wording of the second verse attributed to Ibn Mas'ud and Ibn 'Abbas and said to stand in Ibn Mas'ud's copy. It is not the wording recited in the mushaf, and no fetched commentary grades the reports behind it, so this article records only that al-Qurtubi mentions it, and builds nothing on it. The first verse, Ha-Mim, is the same in every account given here.",
            "bn": "কুরতুবী তাবারীর বরাতে আরও জানান, দ্বিতীয় আয়াতের একটি ভিন্ন পাঠ ইবন মাসঊদ ও ইবন আব্বাসের (রাঃ) নামে বর্ণিত, আর বলা হয় তা ইবন মাসঊদের মুসহাফে ছিল। মুসহাফে যে পাঠ তিলাওয়াত হয়, এটি তা নয়। এর পেছনের বর্ণনাগুলোর মানও এখানে দেখা কোনো তাফসীরে বলা হয়নি। তাই এ প্রবন্ধ শুধু এটুকু জানাচ্ছে যে কুরতুবী তার উল্লেখ করেছেন, এর উপর কিছু দাঁড় করাচ্ছে না। প্রথম আয়াত হা-মীম অবশ্য এখানকার সব বর্ণনায় একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Commentators Hold Back",
          "bn": "বেশির ভাগ তাফসীরকারের সংযম"
        },
        "p": [
          {
            "en": "On what Ha-Mim means, most of the eight commentary texts fetched for this verse say little, and say it on purpose. At-Tabari writes that he has already set out how the interpreters differed over the letters that open certain surahs, and shown which view he holds correct, with its evidence; since these letters are of a kind with the earlier ones, he will not repeat it. Ibn Kathir, in his Arabic text and in its abridgement alike, says only that the letters were discussed before.",
            "bn": "হা-মীমের অর্থ কী, এ নিয়ে এই আয়াতের জন্য দেখা আটটি তাফসীর-পাঠের বেশির ভাগই কম কথা বলে, আর তা জেনেবুঝেই। তাবারী লেখেন, কিছু সূরার শুরুর হরফগুলো নিয়ে মুফাসসিরদের মতভেদ তিনি আগেই তুলে ধরেছেন, আর দলিলসহ দেখিয়েছেন কোন মত তাঁর কাছে সঠিক। এ হরফগুলো আগেরগুলোর মতোই, তাই তিনি সে আলোচনা আর ফিরিয়ে আনবেন না। ইবন কাসীর তাঁর আরবি তাফসীরে ও তার সংক্ষেপে, দুই জায়গাতেই শুধু বলেন, হরফগুলো নিয়ে আগে কথা হয়ে গেছে।"
          },
          {
            "en": "The Muyassar sends the reader back to the opening of al-Baqara. Al-Baghawi writes nothing on the letters here beyond the letters themselves. As-Sa'di gives the course he judges safest: to keep from assigning them a meaning without a basis in the Shari'a, while holding firmly that Allah did not send them down in vain but for a wisdom we do not know. Ma'arif al-Qur'an is shorter still: only Allah knows the meaning of these letters.",
            "bn": "মুয়াসসার পাঠককে ফেরত পাঠায় সূরা বাকারার শুরুতে। বাগাভী এখানে হরফগুলো লিখে দেওয়া ছাড়া আর কিছু বলেন না। সা'দী জানান, তাঁর মতে সবচেয়ে নিরাপদ পথ কোনটি। শরীয়তের ভিত্তি ছাড়া এদের কোনো অর্থ জুড়ে না দেওয়া। সঙ্গে দৃঢ় বিশ্বাস রাখা যে আল্লাহ এগুলো অনর্থক নাযিল করেননি, করেছেন এমন এক হিকমতে যা আমরা জানি না। মাআরিফুল কুরআন আরও সংক্ষেপে বলে, এই হরফগুলোর অর্থ কেবল আল্লাহই জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Meanings Others Put Forward",
          "bn": "অন্যরা যে অর্থ দেখিয়েছেন"
        },
        "p": [
          {
            "en": "Others did propose meanings, and al-Qurtubi gathers several without choosing among them. Mujahid said only that they are fawatih as-suwar, the openers of surahs. Ja'far ibn Muhammad and Sa'id ibn Jubayr took each letter from one of the divine names: ha from ar-Rahman, mim from al-Majid, and the letters of the next verse from al-'Alim, al-Quddus and al-Qahir. Muhammad ibn Ka'b read the five letters as an oath Allah swears by His forbearance, glory, exaltedness, radiance and power.",
            "bn": "অন্যরা অবশ্য অর্থ দেখিয়েছেন, আর কুরতুবী কোনোটিকে বেছে না নিয়ে কয়েকটি মত এক জায়গায় এনেছেন। মুজাহিদ শুধু বলেছেন, এগুলো ফাওয়াতিহুস সুওয়ার, সূরার সূচনা। জা'ফর ইবন মুহাম্মাদ ও সাঈদ ইবন জুবাইর প্রতিটি হরফ নিয়েছেন আল্লাহর নামগুলোর একটি থেকে। হা আর-রাহমান থেকে, মীম আল-মাজীদ থেকে, আর পরের আয়াতের হরফগুলো আল-‘আলীম, আল-কুদ্দূস ও আল-কাহির থেকে। মুহাম্মাদ ইবন কা'ব পাঁচটি হরফকে পড়েছেন শপথ হিসেবে: আল্লাহ শপথ করছেন তাঁর সহনশীলতা, মহিমা, উচ্চতা, দীপ্তি ও কুদরতের।"
          },
          {
            "en": "A similar reading by initials is relayed through Nafi' from Ibn 'Abbas; al-Qurtubi gives no chain or grading for it, so it is noted here and not built on. He also records, under it was said, a reading that turns the letters towards the Prophet ﷺ, taking each as the first sound of an honour given to him, beginning with his Pool. These views come in the text fetched without chains. They are the opinions of named people, or of unnamed ones, about letters the verse itself leaves unexplained.",
            "bn": "প্রায় একই ধরনের, আদ্যক্ষর ধরে পড়া একটি ব্যাখ্যা নাফি'র সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণিত। কুরতুবী এর কোনো সনদ বা মান দেননি, তাই এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না। ‘বলা হয়েছে’ বলে তিনি আরেকটি পাঠও আনেন, যা হরফগুলোকে নবী ﷺ-এর দিকে ফেরায়। তাতে প্রতিটি হরফ তাঁকে দেওয়া একেকটি মর্যাদার প্রথম ধ্বনি, শুরু তাঁর হাউয দিয়ে। এখানে দেখা পাঠে এসব মত এসেছে সনদ ছাড়া। এগুলো কিছু চেনা নামের, কিছু অচেনা মানুষের অভিমত, এমন হরফ নিয়ে যার ব্যাখ্যা আয়াত নিজে দেয়নি।"
          },
          {
            "en": "So there is a real difference here, and it should be left standing. As-Sa'di and Ma'arif al-Qur'an hold back from assigning any meaning; Mujahid, Ja'far ibn Muhammad, Sa'id ibn Jubayr and Muhammad ibn Ka'b, as al-Qurtubi relays them, each proposed one. This article takes no side. Neither side treats the letters as filler: one assigns them a meaning, while the other affirms a wisdom in them that it does not claim to know.",
            "bn": "এখানে তাই সত্যিকারের একটি মতভেদ আছে, আর তা যেমন আছে তেমনই থাকা উচিত। সা'দী ও মাআরিফুল কুরআন কোনো অর্থ জুড়ে দেওয়া থেকে বিরত থাকেন। অন্যদিকে কুরতুবীর বর্ণনামতে মুজাহিদ, জা'ফর ইবন মুহাম্মাদ, সাঈদ ইবন জুবাইর ও মুহাম্মাদ ইবন কা'ব প্রত্যেকে একটি করে অর্থ দেখিয়েছেন। এ প্রবন্ধ কোনো পক্ষ নিচ্ছে না। তবে কোনো পক্ষই হরফগুলোকে ফাঁকা জায়গা পূরণের জিনিস মনে করেননি। এক পক্ষ তাদের অর্থ দেখিয়েছেন, অন্য পক্ষ তাদের মধ্যে এমন হিকমত মেনেছেন যা জানার দাবি তাঁরা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forecasts Without Firm Footing",
          "bn": "নড়বড়ে ভিতের ভবিষ্যদ্বাণী"
        },
        "p": [
          {
            "en": "Some reports go further and read the letters of this opening as forecasts. The article on 42:3 sets out the two that Ibn Kathir names; here their labels are enough. The first, through Artat ibn al-Mundhir and involving Hudhayfa ibn al-Yaman, Ibn Kathir calls strange, astonishing and munkar, that is, rejected. The second, from Abu Ya'la's Musnad through Abu Dharr, he calls stranger still, with a chain very weak and broken. Neither is retold here, and nothing is built on either.",
            "bn": "কিছু বর্ণনা আরও এগিয়ে এই শুরুর হরফগুলোকে ভবিষ্যদ্বাণী হিসেবে পড়ে। ইবন কাসীর যে দুটি বর্ণনার নাম নিয়েছেন, ৪২:৩ আয়াতের প্রবন্ধে সেগুলোর বিবরণ আছে। এখানে তাদের মান জানানোই যথেষ্ট। প্রথমটি আরতাত ইবনুল মুনযিরের সূত্রে, তাতে হুযাইফা ইবনুল ইয়ামান (রাঃ)-এর কথা আছে। ইবন কাসীর একে বলেছেন অদ্ভুত, বিস্ময়কর ও মুনকার, অর্থাৎ প্রত্যাখ্যাত। দ্বিতীয়টি আবূ ইয়া'লার মুসনাদ থেকে, আবূ যার (রাঃ)-এর সূত্রে। ইবন কাসীরের ভাষায় এটি আরও অদ্ভুত, এর সনদ খুবই দুর্বল ও বিচ্ছিন্ন। কোনোটিই এখানে আবার বলা হচ্ছে না, কোনোটির উপর কিছু দাঁড় করানোও হচ্ছে না।"
          },
          {
            "en": "Al-Qurtubi relays three more with no chain and no grading. Through Ibn 'Abbas he mentions a report connecting 'Ali (RA) with these letters and with trials. From al-Qushayri, in ath-Tha'labi's wording, he mentions a report about how the Prophet ﷺ received the verse. And he cites a report through Jarir ibn 'Abdullah al-Bajali, raised to the Prophet ﷺ, about a city. None of the three is confirmed in a graded source fetched for this verse, so they are named and left there.",
            "bn": "কুরতুবী আরও তিনটি বর্ণনা আনেন, সনদ ছাড়া, মানও না জানিয়ে। ইবন আব্বাস (রাঃ)-এর সূত্রে তিনি একটি বর্ণনার উল্লেখ করেন, যা এই হরফ ও ফিতনার সঙ্গে আলী (রাঃ)-এর নাম জোড়ে। কুশাইরী থেকে, সা'লাবীর ভাষায়, আরেকটির উল্লেখ করেন, নবী ﷺ আয়াতটি কীভাবে গ্রহণ করেছিলেন সে বিষয়ে। আর জারীর ইবন আবদুল্লাহ বাজালী (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, এক শহর নিয়ে। এই আয়াতের জন্য দেখা কোনো মানসম্পন্ন সূত্রে তিনটির একটিও সমর্থিত নয়। তাই এগুলোর শুধু নাম নেওয়া হলো, এখানেই থামা হলো।"
          },
          {
            "en": "Two plain statements follow. No commentary fetched for this verse attaches a sound hadith to it. And whatever those reports foretell belongs to the reports alone: the verse names no city and no people, and it licenses nothing against any living person, city or community. Nor does any source fetched read the letters as a numerical code, and none is offered here. What the verse gives is its two letters, and the commentators' care with them.",
            "bn": "এরপর দুটি সোজা কথা। এই আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আর ওই বর্ণনাগুলো যে ভবিষ্যদ্বাণীই করুক, তা কেবল বর্ণনাগুলোরই কথা। আয়াত কোনো শহরের নাম নেয় না, কোনো জাতির নামও না। আজকের কোনো মানুষ, শহর বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। দেখা কোনো সূত্র হরফগুলোকে সংখ্যার সংকেত হিসেবেও পড়েনি, এখানেও তেমন কিছু বলা হচ্ছে না। আয়াত যা দেয় তা তার দুটি হরফ, আর সেগুলো নিয়ে তাফসীরকারদের সাবধানতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Before It Is Explained",
          "bn": "ব্যাখ্যার আগে শোনা"
        },
        "p": [
          {
            "en": "What can a reader take from a verse whose meaning the commentators either withhold or dispute? First, the order of the opening. Ha-Mim is heard before anything is said; 42:2 adds three more letters; only at 42:3 does a sentence arrive, about revelation coming to the Prophet ﷺ and to those before him. The listener has attended twice before being told anything. A surah that later praises those whose affair is shura, consultation among themselves (42:38), opens by asking for attention before it asks for anything else.",
            "bn": "যে আয়াতের অর্থ নিয়ে তাফসীরকারেরা হয় চুপ থাকেন, নয়তো ভিন্নমত করেন, পাঠক তা থেকে কী নেবেন? প্রথমত, শুরুর ধারাবাহিকতা। কিছু বলার আগেই কানে আসে হা-মীম। ৪২:২ আয়াতে আসে আরও তিনটি হরফ। কেবল ৪২:৩ আয়াতে এসে একটি বাক্য পাওয়া যায়, নবী ﷺ ও তাঁর আগের নবীদের কাছে ওয়াহী আসার কথা। কিছু জানানোর আগেই শ্রোতাকে দুবার মন দিতে হয়। যে সূরা পরে তাদের প্রশংসা করবে, যাদের কাজ চলে নিজেদের মধ্যে শূরা বা পরামর্শে (৪২:৩৮), সেই সূরা অন্য কিছু চাওয়ার আগে মনোযোগ চেয়ে শুরু হয়।"
          },
          {
            "en": "Second, a habit that reaches well beyond this verse. As-Sa'di's rule, no meaning without a basis, fits every striking explanation a reader may hear, of these letters or of anything else in the Book. Ibn Kathir shows the same care in practice: a report can be quoted and still be called rejected. A reader who learns at Ha-Mim to ask where a claim comes from, and how sound it is, carries that question through the whole surah, and says the two letters as words sent down.",
            "bn": "দ্বিতীয়ত, এমন এক অভ্যাস, যার পরিধি এ আয়াত ছাড়িয়ে অনেক দূর। ভিত্তি ছাড়া কোনো অর্থ নয়, সা'দীর এই নীতি খাটে যেকোনো চমকপ্রদ ব্যাখ্যার বেলায়, এই হরফ নিয়ে হোক বা কিতাবের অন্য কিছু নিয়ে। ইবন কাসীর কাজেই সেই সাবধানতা দেখান। একটি বর্ণনা উদ্ধৃত করেও তিনি তাকে প্রত্যাখ্যাত বলতে পারেন। হা-মীমে এসে যে পাঠক শেখেন, কোনো দাবি কোথা থেকে এল আর কতটা মজবুত, সে প্রশ্ন তিনি গোটা সূরা জুড়ে সঙ্গে রাখেন। আর হরফ দুটি পড়েন আল্লাহর নাযিল করা কালাম হিসেবে।"
          },
          {
            "en": "Third, the simple act of reciting. Ha-Mim opens seven surahs in a row, and someone reading them in order says it seven times within a few dozen pages. At ash-Shura it comes for the third time and, for the only time, is followed by more letters. Saying it with attention, as part of what was sent down and not as a sound to hurry past on the way to the first sentence, is open to every reader, whatever view of its meaning they hold.",
            "bn": "তৃতীয়ত, তিলাওয়াতের সাধারণ কাজটুকু। হা-মীম দিয়ে পরপর সাতটি সূরা শুরু। ক্রমানুসারে পড়লে কয়েক ডজন পৃষ্ঠার মধ্যে একজন পাঠক সাতবার তা উচ্চারণ করেন। আশ-শূরায় তা আসে তৃতীয়বার, আর শুধু এখানেই তার পরে আসে আরও হরফ। প্রথম বাক্যে পৌঁছানোর তাড়ায় পার করে দেওয়ার আওয়াজ হিসেবে নয়, নাযিল হওয়া কালামের অংশ হিসেবে মন দিয়ে এটি পড়া, যেকোনো পাঠকের সাধ্যের মধ্যে। এর অর্থ নিয়ে তাঁর মত যা-ই হোক।"
          }
        ]
      }
    ]
  },
  "42:3": {
    "sections": [
      {
        "h": {
          "en": "After Five Letters",
          "bn": "পাঁচ হরফের পরে"
        },
        "p": [
          {
            "en": "Ash-Shura opens with Ha-Mim and then 'Ayn-Sin-Qaf, counted as two verses, and its third verse is its first full sentence: kadhalika yuhi ilayka wa-ila alladhina min qablika Allahu al-'Azizu al-Hakim, thus does He reveal to you and to those before you, Allah, the Mighty, the Wise. Al-Qurtubi records al-Husayn ibn al-Fadl, asked why Ha-Mim is cut off from 'Ayn-Sin-Qaf when Kaf-Ha-Ya-'Ayn-Sad is not. His answer: this surah sits among the surahs that open with Ha-Mim and follows its sisters, as if Ha-Mim were a subject and 'Ayn-Sin-Qaf its predicate, and the letters were counted as two verses. Al-Baghawi carries the same answer.",
            "bn": "সূরা আশ-শূরা শুরু হয় হা-মীম দিয়ে, তারপর ‘আইন-সীন-ক্বাফ। এ দুটি গোনা হয় দুই আয়াত হিসেবে। তৃতীয় আয়াতে এসে প্রথম পূর্ণ বাক্য: কাযালিকা ইউহী ইলাইকা ওয়া ইলাল্লাযীনা মিন কাবলিকাল্লাহুল ‘আযীযুল হাকীম। এভাবেই তোমার প্রতি এবং তোমার আগের লোকদের প্রতি ওয়াহী পাঠান আল্লাহ, যিনি মহাপরাক্রমশালী, মহাজ্ঞানী। হুসাইন ইবনুল ফাদলকে প্রশ্ন করা হয়েছিল, কাফ-হা-ইয়া-‘আইন-সাদ তো এক সঙ্গে লেখা, তাহলে হা-মীমকে ‘আইন-সীন-ক্বাফ থেকে আলাদা করা হলো কেন? কুরতুবী তাঁর জবাব উদ্ধৃত করেন। এ সূরা হা-মীম দিয়ে শুরু হওয়া সূরাগুলোর মাঝখানে, তাই সে বোনদের পথেই চলেছে। হা-মীম যেন উদ্দেশ্য, আর ‘আইন-সীন-ক্বাফ তার বিধেয়। তা ছাড়া হরফগুলো দুই আয়াত হিসেবে গোনা হয়েছে। বাগাভীও একই জবাব এনেছেন।"
          },
          {
            "en": "On what the letters mean, the commentators consulted here are restrained. As-Sa'di writes that with the disconnected letters at the head of surahs the safest course is to keep silent about their meaning when there is no basis for it in the Shari'a, while holding firmly that Allah did not send them down in vain but for a wisdom we do not know. Ma'arif al-Qur'an says that only Allah knows the meaning of these letters. At-Tabari and Ibn Kathir point back to what they wrote on the letters earlier in their works.",
            "bn": "হরফগুলোর অর্থ নিয়ে এখানে দেখা তাফসীরকারেরা সংযত। সা'দী লেখেন, সূরার শুরুর বিচ্ছিন্ন হরফগুলোর বেলায় সবচেয়ে নিরাপদ পথ হলো, শরীয়তের কোনো ভিত্তি ছাড়া এদের অর্থ নিয়ে কথা না বলা। সঙ্গে দৃঢ়ভাবে মানতে হবে, আল্লাহ এগুলো অনর্থক নাযিল করেননি, করেছেন এমন এক হিকমতে যা আমরা জানি না। মাআরিফুল কুরআন বলে, এই হরফগুলোর অর্থ কেবল আল্লাহই জানেন। তাবারী ও ইবন কাসীর জানিয়ে দেন, হরফগুলো নিয়ে তাঁরা আগেই লিখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Held at Arm's Length",
          "bn": "দূরত্ব রেখে পড়ার বর্ণনা"
        },
        "p": [
          {
            "en": "Some reports do unpack 'Ayn-Sin-Qaf, and they need their labels. At-Tabari relays, through Artat ibn al-Mundhir, that a man asked Ibn 'Abbas about Ha-Mim 'Ayn-Sin-Qaf three times and got no answer, and that Hudhayfa ibn al-Yaman, who was present, read the letters as a forecast of ruin for two cities on an eastern river: 'ayn for justice from Him, sin for it will be, qaf for falling upon them. Ibn Kathir, quoting the same chain, calls it a strange, astonishing and munkar (rejected) report. It names no community anyone can point to, and licenses nothing against any living person or people.",
            "bn": "কিছু বর্ণনা অবশ্য ‘আইন-সীন-ক্বাফের অর্থ খুলে বলার চেষ্টা করে। সেগুলোর গায়ে মান লেখা থাকা চাই। তাবারী আরতাত ইবনুল মুনযিরের সূত্রে বর্ণনা করেন: এক লোক ইবন আব্বাস (রাঃ)-কে তিনবার হা-মীম ‘আইন-সীন-ক্বাফের তাফসীর জিজ্ঞেস করল, তিনি কোনো জবাব দিলেন না। তখন সেখানে উপস্থিত হুযাইফা ইবনুল ইয়ামান (রাঃ) হরফগুলোকে পূর্বের এক নদীর তীরে দুই শহরের ধ্বংসের ভবিষ্যদ্বাণী হিসেবে ব্যাখ্যা করলেন। ‘আইন মানে তাঁর পক্ষ থেকে ইনসাফ, সীন মানে ঘটবে, ক্বাফ মানে তাদের উপর আপতিত হবে। একই সনদ উদ্ধৃত করে ইবন কাসীর একে বলেছেন অদ্ভুত, বিস্ময়কর, মুনকার (প্রত্যাখ্যাত) বর্ণনা। এতে চিহ্নিত করার মতো কোনো জনগোষ্ঠীর নাম নেই, আর আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Ibn Kathir then cites a report from Abu Ya'la's Musnad, through Abu Dharr, in which 'Umar asks from the pulpit whether anyone heard the Prophet ﷺ explain these letters. He calls it stranger still, with a chain very weak and broken. Others read the letters as initials: al-Baghawi through 'Ikrima and al-Qurtubi through Nafi', both from Ibn 'Abbas, give ha as His forbearance, mim His glory, 'ayn His knowledge, sin His eminence and qaf His power, an oath Allah swears by them.",
            "bn": "এরপর ইবন কাসীর আবূ ইয়া'লার মুসনাদ থেকে আবূ যার (রাঃ)-এর সূত্রে আরেকটি বর্ণনা আনেন। তাতে উমর (রাঃ) মিম্বারে দাঁড়িয়ে জানতে চান, নবী ﷺ-কে এই হরফগুলোর ব্যাখ্যা করতে কেউ শুনেছে কি না। ইবন কাসীর বলেন, এটি আগেরটির চেয়েও অদ্ভুত, এর সনদ খুবই দুর্বল এবং বিচ্ছিন্ন। কেউ কেউ হরফগুলোকে আদ্যক্ষর হিসেবে পড়েছেন। বাগাভী ইকরিমার সূত্রে আর কুরতুবী নাফি'র সূত্রে, দুজনেই ইবন আব্বাস (রাঃ) থেকে, আনেন: হা তাঁর হিলম বা সহনশীলতা, মীম তাঁর মাহাত্ম্য, ‘আইন তাঁর ইলম, সীন তাঁর মর্যাদা, ক্বাফ তাঁর কুদরত। এগুলোর নামে আল্লাহ শপথ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Thus Points Back To",
          "bn": "এভাবেই: ইশারা কোন দিকে"
        },
        "p": [
          {
            "en": "Kadhalika: thus, in this way. The word looks back to something, and the commentators read that something in two ways. The first takes it as the likeness of revelation itself. Ibn Kathir: just as this Qur'an has been sent down to you, so the Books and the Scriptures were sent down to the prophets before you. The Muyassar says the same: as Allah sent down this Qur'an to you, He sent down the books and scrolls to the prophets before you. At-Tabari gives it as hakadha: in this way does He reveal to you, O Muhammad, and to those of His prophets before you.",
            "bn": "কাযালিকা: এভাবেই, এই রীতিতে। শব্দটি পেছনে কোনো কিছুর দিকে ইশারা করে, আর সেটা কী, তা তাফসীরকারেরা দুইভাবে পড়েছেন। প্রথম পাঠে ইশারাটা ওয়াহীর সাদৃশ্যের দিকে। ইবন কাসীর বলেন, যেমন তোমার প্রতি এই কুরআন নাযিল হয়েছে, তেমনি তোমার আগের নবীদের প্রতি কিতাব ও সহীফা নাযিল হয়েছিল। মুয়াসসারও প্রায় একই কথা বলে: আল্লাহ যেমন তোমার প্রতি এই কুরআন নাযিল করেছেন, তেমনি তোমার আগের নবীদের প্রতি কিতাব ও সহীফা নাযিল করেছেন। তাবারী শব্দটিকে খুলে বলেন হাকাযা দিয়ে: হে মুহাম্মাদ, এই রীতিতেই তিনি তোমার প্রতি এবং তোমার আগের নবীদের প্রতি ওয়াহী পাঠান।"
          },
          {
            "en": "The second reading ties thus to the letters just heard. At-Tabari introduces it with it has been said: Ha-Mim 'Ayn-Sin was revealed to every prophet sent, as it was revealed to our Prophet ﷺ, and that is why the verse says, thus does He reveal to you and to those before you. Al-Baghawi relays it from Ibn 'Abbas in the passive, it is reported: there is no prophet with a book but Ha-Mim 'Ayn-Sin-Qaf was revealed to him, and that is why He said thus. Al-Qurtubi gives the same words from Ibn 'Abbas, and cites al-Mahdawi that a report says Ha-Mim 'Ayn-Sin-Qaf means it was revealed to the earlier prophets.",
            "bn": "দ্বিতীয় পাঠে এভাবেই শব্দটি জুড়ে আছে সদ্য শোনা হরফগুলোর সঙ্গে। তাবারী এটি আনেন 'বলা হয়েছে' কথাটি দিয়ে: হা-মীম ‘আইন-সীন প্রেরিত প্রত্যেক নবীর কাছে ওয়াহী করা হয়েছে, যেমন আমাদের নবী ﷺ-এর কাছে করা হয়েছে। সে কারণেই আয়াত বলছে, এভাবেই তিনি তোমার প্রতি এবং তোমার আগের লোকদের প্রতি ওয়াহী পাঠান। বাগাভী এটি ইবন আব্বাস (রাঃ) থেকে আনেন 'বর্ণিত আছে' বলে: কিতাবধারী এমন কোনো নবী নেই যাঁর কাছে হা-মীম ‘আইন-সীন-ক্বাফ ওয়াহী করা হয়নি, তাই তিনি বলেছেন এভাবেই। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একই কথা আনেন। সঙ্গে মাহদাভীর উদ্ধৃতি দেন: এক বর্ণনায় আছে, হা-মীম ‘আইন-সীন-ক্বাফের অর্থ, তা আগের নবীদের কাছে ওয়াহী করা হয়েছিল।"
          },
          {
            "en": "None of the three gives a chain for this report, and at-Tabari sets it after his own gloss, not in place of it. Al-Baghawi adds a narrower note, from 'Ata' from Ibn 'Abbas: what is meant is reports of the unseen. Ma'arif al-Qur'an keeps to the first reading and widens it: just as this surah was revealed to the Prophet ﷺ to establish the principles of religion and for other benefits, so Allah had been sending the prophets who came before him. 42:7 opens with the same word, wa-kadhalika; its own article covers it.",
            "bn": "তিনজনের কেউই এ বর্ণনার কোনো সনদ দেননি। তাবারী এটিকে নিজের ব্যাখ্যার জায়গায় বসাননি, রেখেছেন তার পরে। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে আরও সরু একটি টীকা যোগ করেন: এখানে উদ্দেশ্য গায়েবের খবর। মাআরিফুল কুরআন প্রথম পাঠেই থাকে, তবে একে আরও প্রশস্ত করে। দ্বীনের মূলনীতি প্রতিষ্ঠা আর অন্যান্য কল্যাণের জন্য এই সূরা যেমন নবী ﷺ-এর কাছে নাযিল হয়েছে, তেমনি আল্লাহ তাঁর আগের নবীদেরও পাঠিয়ে এসেছেন। ৪২:৭ শুরু হয় একই শব্দে, ওয়া কাযালিকা। সে আয়াতের আলোচনা তার নিজের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reveals, or Is Revealed",
          "bn": "পাঠান, নাকি পাঠানো হয়"
        },
        "p": [
          {
            "en": "The reading most of us hear is yuhi, He reveals, with Allah as the doer named at the end: thus does Allah, the Mighty, the Wise, reveal to you. Al-Qurtubi says the rest of the reciters read it so. He and al-Baghawi record a second reading, yuha, it is revealed, with a fatha on the ha. Al-Qurtubi names Ibn Muhaysin, Ibn Kathir and Mujahid, and says it is reported from Ibn 'Umar. This Ibn Kathir is a reciter, named among the readers, not the commentator quoted elsewhere here. Al-Baghawi gives the reciter's supporting verse, 39:65: and it has already been revealed to you and to those before you.",
            "bn": "আমরা সাধারণত যে কিরাআত শুনি তা হলো ইউহী, তিনি ওয়াহী পাঠান। কর্তা আল্লাহ, যাঁর নাম আসে বাক্যের শেষে: এভাবেই মহাপরাক্রমশালী, মহাজ্ঞানী আল্লাহ তোমার প্রতি ওয়াহী পাঠান। কুরতুবী বলেন, বাকি কারীরা এভাবেই পড়েছেন। তিনি ও বাগাভী আরেকটি কিরাআতের কথা জানান: ইউহা, হা-তে যবর দিয়ে, অর্থাৎ ওয়াহী পাঠানো হয়। কুরতুবী নাম নেন ইবন মুহাইসিন, ইবন কাসীর ও মুজাহিদের, আর বলেন ইবন উমর (রাঃ) থেকেও এটি বর্ণিত। এই ইবন কাসীর কারীদের একজন, এ প্রবন্ধে উদ্ধৃত তাফসীরকার নন। বাগাভী কারী ইবন কাসীরের দলিল হিসেবে ৩৯:৬৫ আয়াত আনেন: তোমার প্রতি এবং তোমার আগের লোকদের প্রতি ওয়াহী পাঠানো হয়েছে।"
          },
          {
            "en": "On that reading, who reveals? Al-Baghawi says the words Allah, the Mighty, the Wise then name the doer, as though someone asked, Who reveals? and was told: Allah, the Mighty, the Wise. Al-Qurtubi sets out the ways the grammar can carry it: an understood verb, Allah reveals it; Allah as a subject whose predicate is left unsaid; an understood subject, the One who reveals is Allah; or Allah as subject, with the Mighty, the Wise as predicate. For the understood verb he compares 24:36 in the reading of Ibn 'Amir and Abu Bakr.",
            "bn": "এই কিরাআতে তাহলে পাঠান কে? বাগাভী বলেন, আল্লাহুল ‘আযীযুল হাকীম শব্দগুলো তখন কর্তার পরিচয় দেয়। যেন কেউ জিজ্ঞেস করল, ওয়াহী পাঠান কে? জবাব এল: মহাপরাক্রমশালী, মহাজ্ঞানী আল্লাহ। কুরতুবী ব্যাকরণের দিক থেকে সম্ভাব্য পথগুলো সাজিয়ে দেন। এক, একটি উহ্য ক্রিয়া ধরা: আল্লাহ তা ওয়াহী করেন। দুই, আল্লাহ উদ্দেশ্য, বিধেয় উহ্য। তিন, উদ্দেশ্য উহ্য: ওয়াহী-দাতা আল্লাহ। চার, আল্লাহ উদ্দেশ্য, আর আল-‘আযীযুল হাকীম তার বিধেয়। উহ্য ক্রিয়ার নজির হিসেবে তিনি ইবন আমির ও আবূ বকরের কিরাআতে ২৪:৩৬ আয়াতের কথা বলেন।"
          },
          {
            "en": "Both readings land on the same name. In the first, the sentence states the doer outright; in the second, as al-Baghawi frames it, it lets a question form and then answers it. In the common reading the verb is imperfect, yuhi, a form Arabic uses for the present and the habitual, while Ibn Kathir and the Muyassar gloss it with the past, anzala, sent down. Their gloss joins the Prophet ﷺ to the prophets before him under one Sender and one manner of sending.",
            "bn": "দুই কিরাআতই এসে থামে একই নামে। প্রথমটিতে বাক্য সরাসরি কর্তার নাম বলে দেয়। দ্বিতীয়টিতে, বাগাভীর বিন্যাস অনুযায়ী, আগে একটা প্রশ্ন জাগে, তারপর তার জবাব আসে। প্রচলিত কিরাআতে ক্রিয়াটি মুযারি', ইউহী। আরবিতে এই রূপ বর্তমান ও চলমান অভ্যাস বোঝাতে ব্যবহৃত হয়। অথচ ইবন কাসীর ও মুয়াসসার এর ব্যাখ্যা দেন অতীত কালের ক্রিয়া আনযালা দিয়ে, অর্থাৎ নাযিল করেছেন। তাঁদের এ ব্যাখ্যা নবী ﷺ-কে তাঁর আগের নবীদের সঙ্গে এক প্রেরকের অধীনে, এক রীতির ওয়াহীতে মিলিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Novelty Among Messengers",
          "bn": "রাসূলদের মাঝে নতুন কেউ নন"
        },
        "p": [
          {
            "en": "As-Sa'di draws the lesson out. Allah tells that He revealed this great Qur'an to the noble Prophet as He revealed to the prophets and messengers before him. In that, he writes, is a showing of His bounty, in sending down books and sending messengers, earlier and later. And it shows that Muhammad ﷺ is not something new among the messengers: his way is the way of those before him, his circumstances fit theirs, and what he brought resembles what they brought, because all of it is truth and sincerity.",
            "bn": "সা'দী আয়াতের শিক্ষাটা খুলে দেখান। আল্লাহ জানাচ্ছেন, তিনি এই মহান কুরআন সম্মানিত নবীর প্রতি ওয়াহী করেছেন, যেমন ওয়াহী করেছিলেন তাঁর আগের নবী-রাসূলদের প্রতি। সা'দী লেখেন, এতে প্রকাশ পায় আল্লাহর অনুগ্রহ: আগে ও পরে কিতাব নাযিল করা, রাসূল পাঠানো। আরও প্রকাশ পায়, মুহাম্মাদ ﷺ রাসূলদের মাঝে নতুন কিছু নন। তাঁর পথ তাঁর পূর্বসূরিদের পথ, তাঁর অবস্থা তাঁদের অবস্থার সঙ্গে মেলে। তিনি যা এনেছেন তা তাঁদের আনা জিনিসের মতোই, কারণ সবটাই সত্য, সবটাই খাঁটি।"
          },
          {
            "en": "The phrase as-Sa'di uses, laysa bi-bid'in min ar-rusul, echoes the wording of 46:9, where the Prophet ﷺ is told to say that he is not something new among the messengers. Read with it, 42:3 is reassurance and argument at once. To the Prophet ﷺ it says the road is known, because others walked it before him. To those who heard him, it says that revelation to a man was nothing unheard-of: it had come before, from the same Sender. 42:13, treated in its own article, names the one religion enjoined on Nuh, Ibrahim, Musa and 'Isa (AS).",
            "bn": "সা'দী যে কথাটি ব্যবহার করেছেন, লাইসা বিবিদ‘ইন মিনার রুসুল, তার শব্দ মনে করিয়ে দেয় ৪৬:৯ আয়াতকে। সেখানে নবী ﷺ-কে বলতে বলা হয়েছে, তিনি রাসূলদের মাঝে নতুন কেউ নন। দুটি আয়াত পাশাপাশি রাখলে ৪২:৩ একই সঙ্গে সান্ত্বনা আর যুক্তি। নবী ﷺ-কে আয়াত জানায়, এ পথ অচেনা নয়, তাঁর আগেও অনেকে এ পথে হেঁটেছেন। আর যারা তাঁর কথা শুনছিল, তাদের জানায়, একজন মানুষের কাছে ওয়াহী আসা অভূতপূর্ব কিছু নয়। আগেও এসেছে, একই প্রেরকের কাছ থেকে। ৪২:১৩ সেই এক দ্বীনের কথা বলে, যার নির্দেশ দেওয়া হয়েছিল নূহ, ইবরাহীম, মূসা ও ঈসা (আঃ)-কে। সে আলোচনা তার নিজের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty in What, Wise in What",
          "bn": "কিসে পরাক্রম, কিসে প্রজ্ঞা"
        },
        "p": [
          {
            "en": "The verse ends on two names, al-'Aziz and al-Hakim, and the commentators say in what each is meant. Ibn Kathir: the Mighty in His vengeance, the Wise in His words and His deeds. The Muyassar repeats both glosses almost word for word. At-Tabari reads the first the same way and narrows it: mighty in His vengeance on His enemies. For the second he looks in another direction: wise in His management of His creation.",
            "bn": "আয়াত শেষ হয় দুটি নামে, আল-‘আযীয ও আল-হাকীম। কোনটি কোন অর্থে, তাফসীরকারেরা তা বলে দেন। ইবন কাসীরের ব্যাখ্যায় আল-‘আযীয মানে প্রতিশোধে পরাক্রমশালী, আর আল-হাকীম মানে কথায় ও কাজে প্রজ্ঞাময়। মুয়াসসার প্রায় হুবহু দুটি ব্যাখ্যাই দেয়। প্রথম নামটি তাবারী একইভাবে পড়েন, তবে আরও নির্দিষ্ট করে: শত্রুদের থেকে প্রতিশোধ নেওয়ায় পরাক্রমশালী। দ্বিতীয় নামের বেলায় তাঁর দৃষ্টি অন্য দিকে: সৃষ্টির ব্যবস্থাপনায় প্রজ্ঞাময়।"
          },
          {
            "en": "Wise in His words fits a verse about revelation: what is sent is sent with wisdom. Heard after a verse on revelation, the might can assure the listener that the Speaker can carry out what He says, and the wisdom that what He says is right. Then 42:4 follows at once: to Him belongs whatever is in the heavens and whatever is in the earth, and He is the Most High, the Most Great. Ibn Kathir sets that verse beside 13:9 and 22:62.",
            "bn": "কথায় প্রজ্ঞাময়, এ ব্যাখ্যা ওয়াহী-বিষয়ক আয়াতের সঙ্গে খাপ খায়: যা পাঠানো হয়, প্রজ্ঞা নিয়েই পাঠানো হয়। ওয়াহীর আয়াতের শেষে নাম দুটিকে এভাবেও শোনা যায়। পরাক্রম শ্রোতাকে আশ্বস্ত করে, যিনি বলছেন তিনি নিজের কথা বাস্তবায়ন করতে সক্ষম। প্রজ্ঞা আশ্বস্ত করে, তিনি যা বলেন তা-ই সঠিক। এরপরই আসে ৪২:৪: আকাশে যা আছে আর পৃথিবীতে যা আছে, সবই তাঁর, আর তিনি সর্বোচ্চ, মহান। ইবন কাসীর এ আয়াতকে ১৩:৯ ও ২২:৬২ আয়াতের পাশে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the Ringing of a Bell",
          "bn": "ঘণ্টার ঝনঝনানির মতো"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one hadith here, on how revelation came. Al-Bukhari records it in his Sahih (2) from 'A'isha (RA): \"Al-Harith bin Hisham asked Allah's Messenger (ﷺ) 'O Allah's Messenger (ﷺ)! How is the Divine Inspiration revealed to you?' Allah's Messenger (ﷺ) replied, 'Sometimes it is (revealed) like the ringing of a bell, this form of Inspiration is the hardest of all and then this state passes off after I have grasped what is inspired. Sometimes the Angel comes in the form of a man and talks to me and I grasp whatever he says.'\"",
            "bn": "ওয়াহী কীভাবে আসত, এ নিয়ে ইবন কাসীর এখানে একটি হাদীস যুক্ত করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (২) আয়েশা (রাঃ) থেকে এটি বর্ণনা করেছেন: হারিস ইবন হিশাম (রাঃ) রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করলেন, ইয়া রাসূলাল্লাহ, আপনার কাছে ওয়াহী কীভাবে আসে? রাসূলুল্লাহ ﷺ বললেন: কখনো তা আসে ঘণ্টার ঝনঝনানির মতো, আর এটাই আমার জন্য সবচেয়ে কঠিন। তারপর তা আমার থেকে সরে যায়, ততক্ষণে তিনি যা বলেছেন আমি আত্মস্থ করে ফেলি। আর কখনো ফেরেশতা মানুষের রূপ ধরে আমার কাছে আসেন, আমার সঙ্গে কথা বলেন, আর তিনি যা বলেন আমি তা আত্মস্থ করে নিই।"
          },
          {
            "en": "'A'isha (RA) added: \"Verily I saw the Prophet (ﷺ) being inspired divinely on a very cold day and noticed the sweat dropping from his forehead (as the Inspiration was over).\" Ibn Kathir notes that the hadith is in both Sahihs and that the wording he quotes is al-Bukhari's. He adds a second report, recorded by Ahmad alone from 'Abdullah ibn 'Amr, without grading it, and it is not relied on here. For the fuller account of how revelation came, he refers the reader to the opening of his commentary on al-Bukhari.",
            "bn": "আয়েশা (রাঃ) আরও বলেছেন: আমি দেখেছি, প্রচণ্ড শীতের দিনে তাঁর উপর ওয়াহী নাযিল হচ্ছে, তারপর ওয়াহী শেষ হলে তাঁর কপাল থেকে ঘাম ঝরে পড়ছে। ইবন কাসীর জানান, হাদীসটি সহীহ বুখারী ও সহীহ মুসলিম দুটিতেই আছে, আর তিনি যে শব্দে এনেছেন তা বুখারীর। এরপর তিনি আবদুল্লাহ ইবন আমর (রাঃ) থেকে আরেকটি বর্ণনা আনেন, যা কেবল আহমাদ বর্ণনা করেছেন। তিনি এর মান উল্লেখ করেননি, তাই এখানে এর উপর ভর করা হয়নি। ওয়াহী আসার পূর্ণ বিবরণের জন্য তিনি পাঠককে তাঁর বুখারীর ব্যাখ্যাগ্রন্থের শুরুর অংশ দেখতে বলেন।"
          },
          {
            "en": "The hadith is not an occasion of revelation for this verse; Ibn Kathir only places it beside the verse. Yet the two sit well together. The verse says the same Sender revealed to him and to those before him. The hadith shows something of what receiving it cost the one who received it: the hardest of its forms, and sweat on a cold day.",
            "bn": "হাদীসটি এ আয়াতের শানে নুযূল নয়। ইবন কাসীর শুধু একে আয়াতের পাশে রেখেছেন। তবু দুটি একসঙ্গে ভালো মানায়। আয়াত বলছে, একই প্রেরক তাঁর কাছে এবং তাঁর আগের লোকদের কাছে ওয়াহী পাঠিয়েছেন। আর হাদীস দেখায়, যিনি তা গ্রহণ করতেন, তাঁকে এর জন্য কী মূল্য দিতে হতো: সবচেয়ে কঠিন রূপ, আর শীতের দিনে কপালে ঘাম।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word That Reaches Us",
          "bn": "যে বাণী আমাদের কাছে আসে"
        },
        "p": [
          {
            "en": "The verse is short, yet it carries a whole account of the Qur'an's place: not a first, not an invention, but part of a line of revelations from one Sender who is mighty and wise. The commentators consulted here agree on that much. The letters before it stay unexplained by any sound report in the texts fetched; the sentence after them is plain. A reader can hold both at once: reverence for what is not explained, and close attention to what is.",
            "bn": "আয়াতটি ছোট, অথচ এতে কুরআনের অবস্থানের পুরো একটা বিবরণ ধরা আছে। কুরআন প্রথম কোনো ঘটনা নয়, কারও বানানো কথাও নয়। এক প্রেরকের পাঠানো ওয়াহীর ধারারই অংশ, আর সেই প্রেরক পরাক্রমশালী ও প্রজ্ঞাময়। এখানে দেখা তাফসীরকারেরা এই কথায় একমত। সংগৃহীত লেখাগুলোতে কোনো নির্ভরযোগ্য বর্ণনা আগের হরফগুলোর অর্থ খুলে দেয়নি। কিন্তু তার পরের বাক্যটি সোজা ও স্পষ্ট। পাঠক দুটোকেই ধরে রাখতে পারেন: যা ব্যাখ্যা করা হয়নি তার প্রতি সম্ভ্রম, আর যা স্পষ্ট তার প্রতি গভীর মনোযোগ।"
          },
          {
            "en": "What follows for the reader? If the Qur'an comes from the One who spoke to the prophets before, their stories in it are family history, and as-Sa'di says what Muhammad ﷺ brought resembles what they brought. If it comes from al-'Aziz, it is to be obeyed; if from al-Hakim, it is to be trusted where it is not yet understood. And if one of its forms was, in the Prophet's ﷺ own words, the hardest on him, reading it lightly misses something. The question the verse leaves is less what the letters mean than how its words are received.",
            "bn": "পাঠকের জন্য এ থেকে কী আসে? কুরআন যদি তাঁরই কাছ থেকে আসে, যিনি আগের নবীদের সঙ্গে কথা বলেছেন, তাহলে এতে তাঁদের কাহিনি আমাদের নিজের পরিবারের ইতিহাস। সা'দীও বলেন, মুহাম্মাদ ﷺ যা এনেছেন তা তাঁদের আনা জিনিসের মতোই। কুরআন যদি আল-‘আযীযের কাছ থেকে আসে, তবে তা মানতে হবে। যদি আল-হাকীমের কাছ থেকে আসে, তবে যেখানে এখনো বুঝে উঠিনি সেখানেও তার উপর ভরসা রাখতে হবে। আর নবী ﷺ নিজেই যদি বলে থাকেন, ওয়াহীর একটি রূপ তাঁর জন্য সবচেয়ে কঠিন ছিল, তবে হালকা মনে পড়লে কিছু একটা হারিয়ে যায়। আয়াত শেষে যে প্রশ্ন রেখে যায়, তা হরফের অর্থ নিয়ে যতটা, তার চেয়ে বেশি এর কথাগুলো আমরা কীভাবে গ্রহণ করি তা নিয়ে।"
          }
        ]
      }
    ]
  },
  "42:5": {
    "sections": [
      {
        "h": {
          "en": "Heavens on the Verge",
          "bn": "ফেটে পড়ার কিনারে আকাশ"
        },
        "p": [
          {
            "en": "Takadu as-samawatu yatafattarna min fawqihinna: the heavens almost break apart from above them. The verse follows 42:4, which closes on He is the Most High, the Most Great, and it shows what that height and greatness nearly do to the heavens. At-Tabari and the Muyassar gloss yatafattarna as yatashaqqaqna, they crack open. As-Suddi, in at-Tabari's report, gives the same gloss and explains munfatirun bihi in 73:18 as split by it. Ad-Dahhak, also through at-Tabari, says yatasadda'na, they fracture.",
            "bn": "তাকাদুস সামাওয়াতু ইয়াতাফাত্তারনা মিন ফাওকিহিন্না: আকাশগুলো উপর থেকে ফেটে পড়ার উপক্রম হয়। এর ঠিক আগের আয়াত ৪২:৪ শেষ হয়েছে এই কথায়: তিনি সর্বোচ্চ, মহান। এবার আয়াত দেখায়, সেই উচ্চতা আর মহত্ত্ব আকাশের কী দশা প্রায় করে ফেলে। তাবারী ও মুয়াসসার ইয়াতাফাত্তারনার অর্থ করেন ইয়াতাশাক্কাকনা, অর্থাৎ ফেটে চৌচির হয়। তাবারীর বর্ণনায় সুদ্দীও একই অর্থ দেন, আর ৭৩:১৮ আয়াতের মুনফাতিরুম বিহী কথাটির ব্যাখ্যা দেন: তাতে বিদীর্ণ। দাহহাকও তাবারীর সূত্রে বলেন ইয়াতাসাদ্দা'না, অর্থাৎ ভেঙে ফাটল ধরে।"
          },
          {
            "en": "Al-Qurtubi records how the words were read. Most read takadu with the letter ta', while Nafi', Ibn Waththab and al-Kisa'i read it with ya'. Yatafattarna, with its middle root letter doubled, is the reading of most; Abu 'Amr, Abu Bakr, al-Mufaddal and Abu 'Ubayd read yanfatirna, from infitar, the word of 82:1, when the sky breaks apart. He adds that he has already explained this under Surah Maryam. In every reading the verb is governed by takada, almost: the heavens are on the verge, and the verse stops there.",
            "bn": "শব্দগুলো কীভাবে পড়া হয়েছে, কুরতুবী তা লিখে রেখেছেন। অধিকাংশ কারী তাকাদু পড়েন 'তা' অক্ষর দিয়ে, আর নাফি', ইবন ওয়াসসাব ও কিসাঈ পড়েন 'ইয়া' দিয়ে। 'ত্বা' অক্ষরে তাশদীদসহ ইয়াতাফাত্তারনা অধিকাংশের পাঠ। আবু আমর, আবু বকর, মুফাদ্দাল ও আবু উবাইদ পড়েন ইয়ানফাতিরনা, ইনফিতার থেকে। ৮২:১ আয়াতে এই শব্দই এসেছে: যখন আকাশ বিদীর্ণ হবে। কুরতুবী জানান, সূরা মারইয়ামে তিনি এর ব্যাখ্যা আগেই দিয়েছেন। যে পাঠই ধরা হোক, ক্রিয়ার আগে বসে আছে তাকাদা, প্রায়। আকাশ কিনারায় এসে দাঁড়িয়েছে, আয়াত সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cracking Before His Majesty",
          "bn": "মহিমার সামনে চৌচির"
        },
        "p": [
          {
            "en": "Why would the heavens nearly split? At-Tabari's own answer is short: they almost crack open from above the earths, min 'azamat ar-Rahman wa jalalihi, from the greatness of the Most Merciful and His majesty. He adds that the people of interpretation said the same, and gives their words. Ibn 'Abbas (RA), in his report, said: from the weight of the Most Merciful and His greatness, blessed and exalted is He. Qatadah said: from the greatness of Allah and His majesty. Ad-Dahhak said: they fracture from the greatness of Allah.",
            "bn": "আকাশ কেন ফেটে পড়ার উপক্রম হবে? তাবারীর নিজের জবাব সংক্ষিপ্ত: জমিনগুলোর উপর থেকে আকাশ প্রায় ফেটে যায় মিন আযামাতির রাহমানি ওয়া জালালিহী, পরম দয়াময়ের মহত্ত্ব ও প্রতাপের কারণে। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন, এবং তাঁদের কথা উদ্ধৃত করেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন: পরম দয়াময়ের ভার ও তাঁর মহত্ত্বের কারণে, তিনি বরকতময়, সুউচ্চ। কাতাদা বলেছেন: আল্লাহর মহত্ত্ব ও প্রতাপের কারণে। দাহহাক বলেছেন: আল্লাহর মহত্ত্বের কারণে আকাশে ফাটল ধরে।"
          },
          {
            "en": "Ibn Kathir names five who said it: Ibn 'Abbas (RA), ad-Dahhak, Qatadah, as-Suddi and Ka'b al-Ahbar, in a short phrase, faraqan min al-'azamah, out of fear, from the greatness; the abridged English renders it out of fear of His might. The Muyassar has from the greatness of the Most Merciful and His majesty. Al-Qurtubi reports ad-Dahhak and as-Suddi: they split from the greatness and majesty of Allah above them. These are the commentators' own words, and the article adds nothing of its own to them about Allah's attributes.",
            "bn": "ইবন কাসীর পাঁচজনের নাম করেন, যাঁরা এ কথা বলেছেন: ইবন আব্বাস (রাঃ), দাহহাক, কাতাদা, সুদ্দী ও কা'ব আল-আহবার। কথাটা ছোট্ট: ফারাকান মিনাল আযামাহ, মহত্ত্বের ভয়ে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে এসেছে: তাঁর পরাক্রমের ভয়ে। মুয়াসসার বলে: পরম দয়াময়ের মহত্ত্ব ও প্রতাপের কারণে। কুরতুবী দাহহাক ও সুদ্দীর কথা আনেন: আল্লাহর মহত্ত্ব ও প্রতাপের কারণে আকাশ ফেটে যায়, ফাওকাহুন্না, তাদের উপরে। এগুলো তাফসীরকারদের নিজেদের ভাষা। আল্লাহর গুণাবলি নিয়ে এ লেখা তাঁদের কথার সঙ্গে নিজের কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word About a Son",
          "bn": "সন্তান দাবির সেই কথা"
        },
        "p": [
          {
            "en": "Al-Baghawi gives a different cause. Each heaven splits above the heaven next to it min qawl al-mushrikin, from the saying of the polytheists: Allah has taken a son. He names its parallel in Surah Maryam, 19:88 to 19:90: they say the Most Merciful has taken a son; you have brought something monstrous; the heavens almost split from it, the earth cleaves and the mountains fall in ruin. Al-Qurtubi reports the same reading from Ibn 'Abbas (RA): each heaven nearly splits above the next, from the polytheists' saying.",
            "bn": "বাগাভী ভিন্ন এক কারণ দেখান। প্রতিটি আকাশ তার পাশের আকাশের উপর ফেটে পড়ে মিন কাওলিল মুশরিকীন, মুশরিকদের এই কথার কারণে: আল্লাহ সন্তান গ্রহণ করেছেন। এর সমান্তরাল আয়াত হিসেবে তিনি সূরা মারইয়ামের ১৯:৮৮ থেকে ১৯:৯০ উল্লেখ করেন। সেখানে আছে: তারা বলে, পরম দয়াময় সন্তান গ্রহণ করেছেন। তোমরা তো এক জঘন্য কথা নিয়ে এসেছ। এতে আকাশ ফেটে পড়ার উপক্রম হয়, জমিন বিদীর্ণ হয়, পাহাড় ভেঙে ধসে পড়ে। কুরতুবী ইবন আব্বাস (রাঃ) থেকেও এই ব্যাখ্যা বর্ণনা করেন: মুশরিকদের সেই কথার কারণে প্রতিটি আকাশ পরেরটির উপর ফেটে পড়ার উপক্রম হয়।"
          },
          {
            "en": "So one name stands behind two readings. At-Tabari and Ibn Kathir report Ibn 'Abbas (RA) on awe of the greatness; al-Qurtubi reports him on the polytheists' saying. The sources consulted for this verse give both, and this article keeps both without choosing between them. One difference of wording is plain on the page: 19:90 says the heavens almost split minhu, from it, the monstrous saying, while 42:5 says min fawqihinna, from above them. Al-Baghawi still reads the two passages together.",
            "bn": "তাহলে একই নামের পেছনে দুই রকম ব্যাখ্যা। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন মহত্ত্বের ভয়ের কথা, আর কুরতুবী তাঁর থেকে আনেন মুশরিকদের কথার ব্যাখ্যা। এ আয়াতের জন্য সংগৃহীত তাফসীরে দুটোই আছে। এ লেখা দুটোই রাখছে, কোনোটিকে বেছে নিচ্ছে না। শব্দের একটা পার্থক্য অবশ্য চোখে পড়ে। ১৯:৯০ আয়াতে আকাশ ফেটে পড়ার উপক্রম মিনহু, তা থেকে, মানে সেই জঘন্য কথা থেকে। আর ৪২:৫ আয়াতে আছে মিন ফাওকিহিন্না, তাদের উপর থেকে। তবু বাগাভী দুই জায়গাকে একসঙ্গে পড়েন।"
          },
          {
            "en": "As-Sa'di reads the verse from its context. The passage has just said that Allah revealed to all the messengers, and to Muhammad ﷺ in particular. In these attributes he sees a pointer: the Qur'an carries proofs of the Creator's perfection that should fill hearts with knowing Him, loving and revering Him, and turn every kind of worship, outward and inward, to Him. Among the greatest wrongs and the foulest speech, he says, is taking rivals to Allah besides Him, who hold neither benefit nor harm and are themselves created, in need of Allah in every state.",
            "bn": "সা'দী আয়াতটি পড়েন তার প্রসঙ্গ থেকে। এর আগেই বলা হয়েছে, আল্লাহ সব রাসূলের কাছে ওহি পাঠিয়েছেন, আর বিশেষ করে মুহাম্মাদ ﷺ-এর কাছে। এরপর এই গুণাবলির উল্লেখে তিনি একটা ইঙ্গিত দেখেন। কুরআনে স্রষ্টার পূর্ণতার এমন সব প্রমাণ আছে, যা হৃদয়কে তাঁর পরিচয়, ভালোবাসা ও সম্মানে ভরে দেয়, আর প্রকাশ্য ও গোপন সব ইবাদত তাঁর দিকেই ফিরিয়ে দেয়। তাঁর ভাষায়, সবচেয়ে বড় জুলুম আর সবচেয়ে জঘন্য কথার একটি হলো আল্লাহকে ছেড়ে তাঁর সমকক্ষ দাঁড় করানো। অথচ তাদের হাতে কোনো উপকার বা ক্ষতি নেই। তারা নিজেরাই সৃষ্টি, সব অবস্থায় আল্লাহর মুখাপেক্ষী।"
          },
          {
            "en": "This needs saying plainly. The verse and these readings describe a saying and weigh it; they license nothing against any living person or community, and give no warrant for contempt, harm or hostility towards anyone who holds such a belief today. The weight falls on words spoken about Allah, and the reader's first use of it is to weigh their own, including the careless words a believer can let slip about his Lord without noticing.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত আর এই ব্যাখ্যাগুলো একটি কথার বর্ণনা দেয়, তার ওজন মাপে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। আজ যে এমন বিশ্বাস রাখে, তাকে অবজ্ঞা করার, ক্ষতি করার বা তার সঙ্গে শত্রুতার কোনো ছাড়পত্রও এখানে নেই। ভারটা পড়ে আল্লাহ সম্পর্কে বলা কথার উপর। পাঠক সেটা প্রথমে কাজে লাগাবেন নিজের কথা মাপতে। মুমিনের মুখ থেকেও রব সম্পর্কে বেখেয়ালে যে কথা বেরিয়ে যায়, সেগুলোও এর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Which, Above Whom",
          "bn": "কিসের উপর, কার উপর"
        },
        "p": [
          {
            "en": "Min fawqihinna, from above them: above what? The Muyassar answers that each heaven splits above the one next to it; al-Baghawi says the same, as does al-Qurtubi's report from Ibn 'Abbas (RA). At-Tabari reads it as above the earths: the heavens almost crack open from above the earths. Al-Qurtubi gives that view too, under the words it was said, and adds a condition: above the earths, out of khashyah, reverent fear, of Allah, were they among things that reason. The report from ad-Dahhak and as-Suddi ties the phrase to Allah's greatness and majesty.",
            "bn": "মিন ফাওকিহিন্না, তাদের উপর থেকে। কিন্তু কিসের উপর? মুয়াসসারের জবাব: প্রতিটি আকাশ তার পাশের আকাশের উপর ফেটে পড়ে। বাগাভীও তাই বলেন, কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ)-ও তাই। তাবারী অর্থ করেন জমিনগুলোর উপর: জমিনগুলোর উপর থেকে আকাশ ফেটে পড়ার উপক্রম হয়। কুরতুবীও 'বলা হয়েছে' বলে এ মত আনেন, সঙ্গে একটা শর্ত জুড়ে দেন। জমিনগুলোর উপর থেকে, আল্লাহর খাশইয়াত বা ভয়মিশ্রিত শ্রদ্ধায়, যদি আকাশ বোধসম্পন্ন কিছু হতো। আর দাহহাক ও সুদ্দীর বর্ণনা কথাটিকে জুড়ে দেয় আল্লাহর মহত্ত্ব ও প্রতাপের সঙ্গে।"
          },
          {
            "en": "As-Sa'di adds a note on the heavens themselves: they nearly split for all their vastness, and though they are inanimate. Ma'arif al-Qur'an, citing Bayan al-Qur'an, explains the cracking through a hadith it gave earlier in its discussion: the load of angels made the heavens creak, as things creak under too much weight. It infers that angels have bodies, very light, which add up to a great load in their numbers. That hadith's wording is not in the text consulted for this verse, and no tafsir consulted here quotes a hadith of the Prophet ﷺ on it, so the article quotes none.",
            "bn": "সা'দী আকাশ নিয়েই একটা কথা যোগ করেন। আকাশ এত বিশাল, তার উপর জড়, তবু তা ফেটে পড়ার উপক্রম হয়। মাআরিফুল কুরআন বয়ানুল কুরআনের বরাতে এই ফাটলের ব্যাখ্যা দেয় এমন এক হাদিস দিয়ে, যার উল্লেখ তার আলোচনায় আগেই এসেছে। ফেরেশতাদের ভারে আকাশ থেকে চড়চড় শব্দ উঠছিল, অতিরিক্ত বোঝা চাপালে যেমন ওঠে। এ থেকে মাআরিফ সিদ্ধান্ত টানে, ফেরেশতাদেরও দেহ আছে। দেহগুলো খুব হালকা, কিন্তু সংখ্যায় বিপুল বলে মিলে বড় বোঝা হয়ে যায়। ওই হাদিসের মূল ভাষ্য এ আয়াতের জন্য সংগৃহীত লেখায় নেই, আর কোনো তাফসীরই এখানে নবী ﷺ-এর কোনো হাদিস উদ্ধৃত করেনি। তাই এ লেখাও কোনো হাদিস উদ্ধৃত করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorifying, Marvelling, Submitting",
          "bn": "তাসবীহ, বিস্ময়, বিনয়"
        },
        "p": [
          {
            "en": "Wa-l-mala'ikatu yusabbihuna bi-hamdi rabbihim: and the angels glorify with the praise of their Lord. At-Tabari explains that the angels pray in obedience to their Lord and in thanks to Him, out of awe of His majesty and greatness, and he reports Ibn 'Abbas (RA): they glorify Him from His greatness. The Muyassar says they declare Him free of what does not befit Him. As-Sa'di calls them the noble angels brought near, humbled before His greatness, lowly before His might, yielding to His lordship; they exalt Him above every deficiency and describe Him with every perfection.",
            "bn": "ওয়াল মালাইকাতু ইউসাব্বিহূনা বিহামদি রাব্বিহিম: আর ফেরেশতারা তাঁদের রবের প্রশংসাসহ তাসবীহ পাঠ করেন। তাবারী বলেন, ফেরেশতারা রবের আনুগত্য আর তাঁর প্রতি কৃতজ্ঞতা নিয়ে সালাত আদায় করেন, তাঁর প্রতাপ ও মহত্ত্বের ভয়ে। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাঁর মহত্ত্বের কারণে তাঁরা তাঁর তাসবীহ করেন। মুয়াসসার বলে, যা তাঁর শানে মানায় না, তা থেকে তাঁরা তাঁকে পবিত্র ঘোষণা করেন। সা'দী তাঁদের বলেন সম্মানিত, নৈকট্যপ্রাপ্ত ফেরেশতা। তাঁরা তাঁর মহত্ত্বের সামনে নত, তাঁর পরাক্রমের সামনে বিনীত, তাঁর রুবূবিয়াতের কাছে অনুগত। সব অপূর্ণতা থেকে তাঁরা তাঁকে ঊর্ধ্বে রাখেন, আর তাঁকে বর্ণনা করেন সব পূর্ণতার গুণে।"
          },
          {
            "en": "Al-Qurtubi opens the word further. Tasbih is tanzih, declaring Him free of whatever may not be said of Him or befit His majesty. It was also said that the angels marvel at the boldness of the polytheists, tasbih standing where wonder would. From 'Ali (RA): their tasbih is wonder at what they see of people exposing themselves to Allah's anger. Ibn 'Abbas (RA), in al-Qurtubi's report: their tasbih is submission to what they see of Allah's greatness. As-Suddi glosses bi-hamdi rabbihim as by the command of their Lord. Al-Qurtubi lists these without ranking them.",
            "bn": "কুরতুবী শব্দটার অর্থ আরও খুলে দেখান। তাসবীহ মানে তানযীহ: যা তাঁর বর্ণনায় চলে না, যা তাঁর প্রতাপের সঙ্গে মানায় না, তা থেকে তাঁকে পবিত্র ঘোষণা করা। আরেক মত হলো, মুশরিকদের দুঃসাহস দেখে ফেরেশতারা বিস্মিত হন, আর বিস্ময়ের জায়গায় তাসবীহ উচ্চারিত হয়। আলী (রাঃ) থেকে বর্ণিত: মানুষ কীভাবে আল্লাহর ক্রোধের মুখে নিজেকে ঠেলে দিচ্ছে, তা দেখে বিস্ময়ই তাঁদের তাসবীহ। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: আল্লাহর যে মহত্ত্ব তাঁরা দেখেন, তার সামনে নত হওয়াই তাঁদের তাসবীহ। সুদ্দী বিহামদি রাব্বিহিমের অর্থ করেন: তাঁদের রবের নির্দেশে। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটিকে এগিয়ে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "All on Earth, or Believers",
          "bn": "সব পৃথিবীবাসী, নাকি মুমিনরা"
        },
        "p": [
          {
            "en": "Wa yastaghfiruna li-man fi-l-ard: and they ask forgiveness for whoever is on earth. The wording is general, and most of the sources consulted here narrow it. At-Tabari says they ask their Lord to forgive the sins of those on earth from among the people of faith in Him, and he reports as-Suddi: for the believers. The Muyassar uses at-Tabari's phrase, al-Baghawi adds from among the believers, and al-Qurtubi reports the same from ad-Dahhak and as-Suddi. On this reading, those on earth are the believers among them.",
            "bn": "ওয়া ইয়াসতাগফিরূনা লিমান ফিল আরদ: আর তাঁরা পৃথিবীতে যারা আছে তাদের জন্য ক্ষমা চান। শব্দগুলো সবার জন্য খোলা, কিন্তু সংগৃহীত তাফসীরের বেশিরভাগ একে সীমিত করে। তাবারী বলেন, পৃথিবীবাসীর মধ্যে যারা আল্লাহর প্রতি ঈমান এনেছে, তাদের গুনাহ মাফের জন্য ফেরেশতারা রবের কাছে আবেদন করেন। সুদ্দীর কথাও তিনি আনেন: মুমিনদের জন্য। মুয়াসসার তাবারীর কথাটাই ব্যবহার করে। বাগাভী জুড়ে দেন: মুমিনদের মধ্য থেকে। কুরতুবী দাহহাক ও সুদ্দী থেকে একই কথা বর্ণনা করেন। এই পাঠে পৃথিবীবাসী মানে তাদের মধ্যকার মুমিনরা।"
          },
          {
            "en": "The narrowing leans on a sister verse. Ibn Kathir sets the clause beside 40:7: those who bear the Throne and those around it glorify the praise of their Lord, believe in Him and ask forgiveness for those who believe. Al-Qurtubi calls 40:7 its explanation, and says that on this reading the angels here are the Throne-bearers, whose prayer for the believers runs on into 40:8. It was also said, he notes, that all the angels of heaven are meant, and that is the apparent sense of al-Kalbi's words.",
            "bn": "এই সীমিত পাঠের ভিত্তি আরেকটি আয়াত। ইবন কাসীর বাক্যাংশটিকে ৪০:৭ আয়াতের পাশে রাখেন: যারা আরশ বহন করে আর যারা তার চারপাশে আছে, তারা রবের প্রশংসাসহ তাসবীহ পাঠ করে, তাঁর প্রতি ঈমান রাখে আর মুমিনদের জন্য ক্ষমা চায়। কুরতুবী ৪০:৭ আয়াতকে এর ব্যাখ্যা বলেন। তাঁর মতে, এই পাঠে এখানকার ফেরেশতারা আরশবাহক, মুমিনদের জন্য যাঁদের দোয়া ৪০:৮ আয়াত পর্যন্ত গড়ায়। তিনি এটাও জানান, কারও মতে আসমানের সব ফেরেশতাই এখানে উদ্দেশ্য, আর কালবীর কথার বাহ্যিক অর্থ এটাই।"
          },
          {
            "en": "Was the general wording then cancelled? Wahb ibn Munabbih said this verse was abrogated by 40:7. Al-Mahdawi answered that the sound view is that it is not abrogated, because it is a report, khabar, and it is specific to the believers. Ibn al-Hassar rejected the abrogation claim from another side: the Throne-bearers are singled out to ask forgiveness for the believers alone, while Allah has other angels who ask forgiveness for those on earth. Al-Qurtubi records all three, so two answers to the same question stand in his text.",
            "bn": "তাহলে কি সাধারণ শব্দটা বাতিল হয়ে গেছে? ওয়াহব ইবন মুনাব্বিহ বলেছেন, ৪০:৭ আয়াত দিয়ে এ আয়াত মানসূখ হয়েছে। মাহদাভী জবাব দেন, সঠিক কথা হলো এটি মানসূখ নয়। কারণ এটি খবর, অর্থাৎ সংবাদ, আর এটি মুমিনদের জন্যই নির্দিষ্ট। ইবনুল হাসসার মানসূখের দাবি নাকচ করেন অন্য দিক থেকে। আরশবাহকরা কেবল মুমিনদের জন্য ক্ষমা চাওয়ার দায়িত্বে নির্দিষ্ট, আর আল্লাহর অন্য ফেরেশতারাও আছেন, যাঁরা পৃথিবীবাসীর জন্য ক্ষমা চান। কুরতুবী তিনটি কথাই লিখে রাখেন। ফলে একই প্রশ্নের দুই রকম জবাব তাঁর লেখায় পাশাপাশি থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision, Pardon or Respite",
          "bn": "রিযিক, মাগফিরাত, নাকি অবকাশ"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes Mutarrif: we found the most sincere of Allah's servants towards Allah's servants to be the angels, and the most deceiving to be the devils. What, then, do the angels ask for? He relays al-Mawardi's two views. One is forgiveness of sins and faults, the apparent sense of Muqatil's words. The other, from al-Kalbi, is asking provision and ease for them. Al-Qurtubi says the second seems more apparent to him, because the earth holds the disbeliever and others, and on Muqatil's view the disbeliever is not included.",
            "bn": "কুরতুবী মুতাররিফের কথা আনেন: আল্লাহর বান্দাদের প্রতি আল্লাহর বান্দাদের মধ্যে সবচেয়ে কল্যাণকামী পেয়েছি ফেরেশতাদের, আর সবচেয়ে প্রতারক পেয়েছি শয়তানদের। তাহলে ফেরেশতারা চান কী? কুরতুবী এখানে মাওয়ার্দীর দুটি মত তুলে ধরেন। একটি হলো গুনাহ ও ভুলত্রুটির ক্ষমা, মুকাতিলের কথার বাহ্যিক অর্থ এটাই। অন্যটি কালবীর: তাদের জন্য রিযিক আর সচ্ছলতা চাওয়া। কুরতুবী বলেন, দ্বিতীয়টাই তাঁর কাছে বেশি স্পষ্ট। কারণ পৃথিবীতে কাফির আর অন্যরা সবাই আছে, অথচ মুকাতিলের মতে কাফির এর মধ্যে পড়ে না।"
          },
          {
            "en": "Yet he then relates a saying of Salman (RA), not of the Prophet ﷺ, through 'Asim al-Ahwal from Abu 'Uthman, and gives it no grading. When a servant who remembered Allah in ease is struck by hardship, the angels say: a known voice, from a weak human who remembered Allah in ease; and they ask forgiveness for him. When one who did not remember Allah in ease is struck, they call it an unfamiliar voice and do not ask for him. Al-Qurtubi concludes that the verse is then about those who remember Allah in ease and hardship, some of the believers, and adds: Allah knows best.",
            "bn": "কিন্তু এরপর তিনি সালমান (রাঃ)-এর একটি কথা বর্ণনা করেন। কথাটি নবী ﷺ-এর নয়, সালমানের। সূত্র আসিম আল-আহওয়াল, আবু উসমান থেকে, আর কুরতুবী এর কোনো মান উল্লেখ করেননি। যে বান্দা সুখের দিনে আল্লাহকে স্মরণ করত, বিপদে পড়লে ফেরেশতারা বলেন: চেনা কণ্ঠ, এক দুর্বল আদমসন্তানের, যে সুখের দিনে আল্লাহকে স্মরণ করত। তখন তাঁরা তার জন্য ক্ষমা চান। আর যে সুখের দিনে স্মরণ করত না, বিপদে পড়লে তাঁরা বলেন অচেনা কণ্ঠ, তার জন্য ক্ষমা চান না। কুরতুবীর সিদ্ধান্ত, তাহলে আয়াতটি সুখে-দুঃখে আল্লাহকে স্মরণকারীদের নিয়ে, অর্থাৎ মুমিনদের একাংশকে নিয়ে। সঙ্গে বলেন: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "A third possibility he takes from az-Zamakhshari: that by istighfar they mean asking forbearance and pardon, as in 35:41, Allah holds the heavens and the earth lest they cease, and He is Forbearing, Forgiving, and in 13:6, your Lord is full of forgiveness for people despite their wrongdoing. The meaning is forbearance towards them and not hastening retribution, and the verse is then general. Ma'arif al-Qur'an reads it close to this: for disbelievers the plea is that no severe worldly scourge destroy them all; it does not reach the Hereafter, and Allah accepts it.",
            "bn": "তৃতীয় সম্ভাবনাটি তিনি নেন যামাখশারী থেকে। ইস্তিগফার বলতে ফেরেশতারা হয়তো চান সহনশীলতা আর ক্ষমা, যেমন ৩৫:৪১ আয়াতে আছে: আল্লাহ আকাশ ও জমিনকে ধরে রাখেন যাতে টলে না যায়, তিনি সহনশীল, ক্ষমাশীল। আর ১৩:৬ আয়াতে: মানুষের জুলুম সত্ত্বেও আপনার রব তাদের প্রতি ক্ষমাশীল। মানে তাদের সঙ্গে সহনশীল থাকা, শাস্তিতে তাড়াহুড়া না করা। তখন আয়াত সবার জন্য। মাআরিফুল কুরআনের পাঠও কাছাকাছি। কাফিরদের বেলায় দোয়াটা এই যে কোনো ভয়াবহ দুনিয়াবি আযাব যেন সবাইকে ধ্বংস না করে। আখিরাত এর মধ্যে পড়ে না, আর আল্লাহ এ দোয়া কবুল করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Awe First, Then Good News",
          "bn": "আগে ভয়, পরে সুসংবাদ"
        },
        "p": [
          {
            "en": "Ala inna Allaha huwa al-ghafuru ar-rahim: truly, Allah is the Forgiving, the Merciful. Ibn Kathir calls it an announcement of this and a drawing of attention to it. At-Tabari: Forgiving of the sins of His believing servants, Merciful to them in not punishing them after they repent; the Muyassar has the same without the clause on repenting. As-Sa'di: were it not for His forgiveness and mercy, He would hasten upon creation a punishment that uproots them. Ma'arif al-Qur'an: Allah alone is the Forgiver and the Merciful.",
            "bn": "আলা ইন্নাল্লাহা হুওয়াল গাফূরুর রাহীম: জেনে রাখো, আল্লাহই ক্ষমাশীল, পরম দয়ালু। ইবন কাসীর বলেন, এ হলো বিষয়টির ঘোষণা আর সেদিকে মনোযোগ টানা। তাবারীর ব্যাখ্যা: তিনি মুমিন বান্দাদের গুনাহ ক্ষমা করেন, আর তওবার পর তাদের শাস্তি না দিয়ে তাদের প্রতি দয়া করেন। মুয়াসসারেও একই কথা, শুধু তওবার অংশটুকু নেই। সা'দী বলেন, তাঁর ক্ষমা ও দয়া না থাকলে তিনি সৃষ্টিকে দ্রুতই এমন শাস্তি দিতেন, যা তাদের মূলসহ উপড়ে ফেলত। মাআরিফুল কুরআন বলে: আল্লাহ, একমাত্র আল্লাহই ক্ষমাকারী ও দয়ালু।"
          },
          {
            "en": "Al-Qurtubi ends with the words of some scholars: He inspired awe and magnified Himself at the beginning, and was gentle and gave good news at the end. The verse moves that way. It opens on heavens near breaking, passes through angels who glorify and ask on behalf of the people below, and closes on two names of pardon and mercy. The reader stands among those on earth, under heavens that hold, and is told at the end where to turn.",
            "bn": "কুরতুবী শেষ করেন কয়েকজন আলেমের কথায়: শুরুতে তিনি ভয় জাগিয়েছেন, নিজের মহত্ত্ব দেখিয়েছেন, আর শেষে কোমলতা দেখিয়েছেন, সুসংবাদ দিয়েছেন। আয়াতের গতিও তেমনই। শুরু ফেটে পড়ার কিনারে থাকা আকাশ দিয়ে। মাঝখানে ফেরেশতারা, যাঁরা তাসবীহ পড়েন আর নিচের মানুষদের জন্য আবেদন করেন। শেষ ক্ষমা ও দয়ার দুটি নামে। পাঠক দাঁড়িয়ে আছেন পৃথিবীবাসীদের মধ্যে, যে আকাশ ভেঙে পড়েনি তার নিচে। আর শেষ কথায় তাঁকে জানিয়ে দেওয়া হয়, কার দিকে ফিরতে হবে।"
          }
        ]
      }
    ]
  },
  "42:7": {
    "sections": [
      {
        "h": {
          "en": "Thus, as to Those Before",
          "bn": "আগের নবীদের মতোই"
        },
        "p": [
          {
            "en": "Wa-kadhalika awhayna ilayka qur'anan 'arabiyyan: and thus We have revealed to you an Arabic Qur'an. The word thus looks back. Ibn Kathir and the Muyassar read it as: just as We revealed to the prophets before you, so We have revealed to you. That picks up 42:3, where Allah reveals to you and to those before you. Al-Qurtubi reads it the same way. Al-Baghawi keeps it short: like what We have mentioned.",
            "bn": "ওয়া কাযালিকা আওহাইনা ইলাইকা কুরআনান আরাবিয়্যা: আর এভাবেই আমি তোমার কাছে আরবী কুরআন ওহি করে পাঠিয়েছি। 'এভাবেই' শব্দটা পেছনের দিকে তাকায়। ইবন কাসীর ও মুয়াসসার এর অর্থ করেন: তোমার আগের নবীদের কাছে যেভাবে ওহি পাঠিয়েছি, সেভাবেই তোমার কাছেও পাঠিয়েছি। এতে ৪২:৩ আয়াতের কথাটা আবার ফিরে আসে, যেখানে আল্লাহ তোমার কাছে আর তোমার পূর্ববর্তীদের কাছে ওহি পাঠান। কুরতুবীর ব্যাখ্যাও একই রকম। বাগাভী সংক্ষেপে বলেন: যেমনটা আমি উল্লেখ করেছি।"
          },
          {
            "en": "Why Arabic? At-Tabari answers from the audience. The people to whom the Prophet ﷺ was sent were Arabs, so the Qur'an came in their tongue, that they might understand the proofs of Allah and the reminder in it, for no messenger is sent except in the tongue of his people, to make things clear to them; that is the wording of 14:4. Al-Qurtubi gives the same reason. Ibn Kathir glosses 'arabiyyan as plain and clear, and as-Sa'di calls this clear Arabic Qur'an a favour upon the Messenger and upon people. 41:3 has already called it an Arabic Qur'an for a people who know.",
            "bn": "আরবী কেন? তাবারী উত্তর দেন শ্রোতাদের দিক থেকে। নবী ﷺ যাদের কাছে প্রেরিত হয়েছিলেন, তারা ছিল আরব। তাই কুরআন এসেছে তাদের ভাষায়, যাতে এর ভেতরের আল্লাহর দলিল-প্রমাণ আর উপদেশ তারা বুঝতে পারে। কারণ প্রত্যেক রাসূলকে পাঠানো হয় তাঁর কওমের ভাষায়, যাতে তিনি তাদের কাছে পরিষ্কার করে বলতে পারেন। এ কথাটা ১৪:৪ আয়াতের শব্দ। কুরতুবীও একই কারণ দেন। ইবন কাসীর আরাবিয়্যান শব্দের ব্যাখ্যা করেন সুস্পষ্ট ও পরিষ্কার। সা'দী এই স্পষ্ট আরবী কুরআনকে বলেন রাসূলের প্রতি আর মানুষের প্রতি আল্লাহর অনুগ্রহ। ৪১:৩ আয়াত আগেই একে বলেছে জ্ঞানী সম্প্রদায়ের জন্য আরবী কুরআন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why a Mother of Towns",
          "bn": "জনপদের জননী কেন"
        },
        "p": [
          {
            "en": "Li-tundhira umm al-qura: that you may warn the Mother of Towns. Every commentator consulted here names it as Makkah, and at-Tabari carries the identification from as-Suddi in a single word: Makkah. Two of them add a quiet correction to how the phrase is heard. Al-Baghawi says it means its people, and the Muyassar writes that you may warn the people of Makkah.",
            "bn": "লিতুনযিরা উম্মাল কুরা: যাতে তুমি জনপদের জননীকে সতর্ক করো। যত তাফসীর আনা হয়েছে, সবগুলোতেই এর অর্থ মক্কা। তাবারী সুদ্দী থেকে এক শব্দেই কথাটা উদ্ধৃত করেন: মক্কা। দুজন তাফসীরকার এখানে একটা সূক্ষ্ম সংশোধন যোগ করেন। বাগাভী বলেন, উদ্দেশ্য মক্কার অধিবাসীরা। মুয়াসসারও লেখে, যাতে তুমি মক্কাবাসীদের সতর্ক করো।"
          },
          {
            "en": "Why mother? The texts consulted here give three answers. Ibn Kathir says Makkah was named the Mother of Towns because it is nobler than all other lands, for many proofs mentioned in their places. Al-Qurtubi records, under the words it is said, that it was called so because the earth was spread out from beneath it. Ma'arif al-Qur'an explains the title as origin and foundation of all habitations and cities, given because to Allah it is more distinguished than every other city and the whole earth.",
            "bn": "জননী কেন? সংগৃহীত লেখাগুলোতে তিনটি উত্তর পাওয়া যায়। ইবন কাসীর বলেন, মক্কার নাম উম্মুল কুরা, কারণ অন্য সব ভূখণ্ডের চেয়ে এর মর্যাদা বেশি। এর বহু প্রমাণ আছে, যা যথাস্থানে আলোচিত হয়েছে। কুরতুবী 'বলা হয়' কথাটি দিয়ে উল্লেখ করেন, মক্কাকে এ নাম দেওয়া হয়েছে কারণ পৃথিবীকে এর নিচ থেকে বিছিয়ে দেওয়া হয়েছিল। মাআরিফুল কুরআন উপাধিটির ব্যাখ্যা করে সব জনবসতি আর শহরের মূল ও ভিত্তি হিসেবে। এ উপাধি দেওয়া হয়েছে, কারণ আল্লাহর কাছে মক্কা অন্য সব শহর, এমনকি গোটা পৃথিবীর চেয়েও বেশি সম্মানিত।"
          },
          {
            "en": "Ibn Kathir calls one proof the most concise and the clearest. At-Tirmidhi records it in his Jami' (3925) from 'Abdullah ibn 'Adi ibn Hamra' az-Zuhri: \"I saw the Messenger of Allah ﷺ standing at Al-Hazwarah, and he said: By Allah! You are the best of Allah's earth, and the most beloved of Allah's earth to Allah, and if it were not that I was expelled from you I would not have left.\" At-Tirmidhi grades it hasan sahih gharib. Al-Hazwarah, Ibn Kathir notes, was in the market of Makkah.",
            "bn": "ইবন কাসীর একটি প্রমাণকে বলেন সবচেয়ে সংক্ষিপ্ত আর সবচেয়ে স্পষ্ট। তিরমিযী তাঁর জামি' গ্রন্থে (৩৯২৫) আব্দুল্লাহ ইবন আদী ইবন হামরা আয-যুহরী (রাঃ) থেকে তা বর্ণনা করেছেন: \"আমি আল্লাহর রাসূল ﷺ-কে হাযওয়ারায় দাঁড়িয়ে থাকতে দেখলাম। তিনি বললেন: আল্লাহর কসম! তুমি আল্লাহর জমিনের সবচেয়ে উত্তম অংশ, আর আল্লাহর কাছে তাঁর জমিনের সবচেয়ে প্রিয় অংশ। আমাকে যদি তোমার কাছ থেকে বের করে দেওয়া না হতো, আমি কখনো বের হতাম না।\" তিরমিযী একে হাসান সহীহ গরীব বলেছেন। ইবন কাসীর জানান, হাযওয়ারা ছিল মক্কার বাজারে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide Is Around",
          "bn": "চারপাশ কতদূর বিস্তৃত"
        },
        "p": [
          {
            "en": "Wa man hawlaha: and those around it. Here the commentators draw the circle at different sizes. As-Sa'di reads it narrowly first, as the villages of the Arabs around Makkah, and then adds a second step: this warning then travels on to all of creation. Ma'arif al-Qur'an sets out the whole range. The phrase means the suburbs in Makkah's neighbourhood, and it could mean the neighbouring Arab lands as well as the whole earth from east to west.",
            "bn": "ওয়া মান হাওলাহা: আর তার চারপাশে যারা আছে। এখানে তাফসীরকারেরা বৃত্তটা আঁকেন ভিন্ন ভিন্ন মাপে। সা'দী প্রথমে সংকীর্ণ অর্থ নেন: মক্কার চারপাশের আরব জনপদগুলো। তারপর তিনি দ্বিতীয় ধাপ যোগ করেন। এরপর এ সতর্কবার্তা ছড়িয়ে পড়ে সমগ্র সৃষ্টির কাছে। মাআরিফুল কুরআন পুরো পরিসরটাই তুলে ধরে। শব্দটির অর্থ মক্কার আশপাশের এলাকা। আবার এর অর্থ হতে পারে প্রতিবেশী আরব ভূখণ্ড, এমনকি পূর্ব থেকে পশ্চিম পর্যন্ত গোটা পৃথিবী।"
          },
          {
            "en": "The others read the circle as wide from the first word. At-Tabari: around the Mother of Towns, of all people. The Muyassar keeps his phrase, all people. Al-Qurtubi: of all creation. Ibn Kathir: all the lands, east and west. Al-Baghawi: the villages of the whole earth. So for as-Sa'di the warning widens in two steps, while for these five it is already in the words around it.",
            "bn": "বাকিরা শুরু থেকেই বৃত্তটাকে প্রশস্ত ধরেন। তাবারী বলেন: উম্মুল কুরার চারপাশের সব মানুষ। মুয়াসসার তাঁর কথাটাই রাখে: সব মানুষ। কুরতুবীর মতে সমগ্র সৃষ্টি। ইবন কাসীরের মতে পূর্ব-পশ্চিমের সব দেশ। বাগাভীর মতে গোটা পৃথিবীর জনপদ। অর্থাৎ সা'দীর কাছে সতর্কবার্তা দুই ধাপে প্রসারিত হয়, আর এই পাঁচজনের কাছে প্রসারটা 'চারপাশ' শব্দেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warning Them of a Day",
          "bn": "একটি দিনের সতর্কবার্তা"
        },
        "p": [
          {
            "en": "Wa-tundhira yawm al-jam': and that you may warn of the Day of Gathering. The verb comes a second time, and its object now is a day, not a people. At-Tabari explains: you warn of the punishment of Allah on the Day He gathers His servants for the standing of the reckoning and the presentation. He records as-Suddi: the Day of Resurrection. The Muyassar likewise makes the warning be of the punishment of the Day of Gathering, which is the Day of Resurrection.",
            "bn": "ওয়া তুনযিরা ইয়াওমাল জাম': আর যাতে তুমি একত্র হওয়ার দিন সম্পর্কে সতর্ক করো। ক্রিয়াটি দ্বিতীয়বার এসেছে, আর এবার এর লক্ষ্য কোনো জনগোষ্ঠী নয়, একটা দিন। তাবারীর ব্যাখ্যা: যেদিন আল্লাহ হিসাব আর উপস্থাপনের জন্য তাঁর বান্দাদের দাঁড় করাতে একত্র করবেন, সেদিনের শাস্তি সম্পর্কে তুমি সতর্ক করবে। সুদ্দী থেকে তিনি উদ্ধৃত করেন: কিয়ামতের দিন। মুয়াসসারেও সতর্কবার্তাটা একত্র হওয়ার দিনের শাস্তি নিয়ে, আর সেই দিন হলো কিয়ামতের দিন।"
          },
          {
            "en": "At-Tabari also reports a reading from the grammar: the meaning is you warn them of the Day of Gathering, the people being understood and left unsaid. He compares 3:175, yukhawwifu awliya'ahu, which he takes to mean that he frightens you of his allies, where again the person frightened is not named. Al-Qurtubi supplies a preposition instead: you warn of the Day, bi-yawm al-jam'. Al-Baghawi puts both together: you warn them of the Day of Gathering, which is the Day of Resurrection.",
            "bn": "তাবারী ব্যাকরণের দিক থেকে আরেকটি ব্যাখ্যাও উল্লেখ করেন। অর্থ হলো, তুমি তাদেরকে একত্র হওয়ার দিন সম্পর্কে সতর্ক করো। কাদের, তা বোঝা যায় বলে উল্লেখ করা হয়নি। তিনি তুলনা দেন ৩:১৭৫ আয়াতের সঙ্গে: ইউখাওয়িফু আওলিয়াআহু। তাঁর মতে এর অর্থ, সে তোমাদেরকে তার বন্ধুদের ভয় দেখায়। সেখানেও যাকে ভয় দেখানো হচ্ছে, তার উল্লেখ নেই। কুরতুবী বরং একটি অব্যয় যোগ করে পড়েন: বি-ইয়াওমিল জাম', অর্থাৎ সেই দিন সম্পর্কে সতর্ক করো। বাগাভী দুটোকে একসঙ্গে মেলান: তুমি তাদেরকে একত্র হওয়ার দিন সম্পর্কে সতর্ক করো, আর সেটা কিয়ামতের দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "The First and the Last",
          "bn": "পূর্ববর্তী ও পরবর্তী সবাই"
        },
        "p": [
          {
            "en": "Who is gathered? Ibn Kathir: on that Day Allah gathers the first and the last on one plain, fi sa'id wahid. As-Sa'di uses the same pair, the first and the last. Al-Baghawi widens it: the first and the last, and the people of the heavens and the people of the earths. Ibn Kathir then sets 64:9 beside the clause, the Day He gathers you for the Day of Gathering, the Day of at-taghabun, which he explains as the people of Paradise getting the better of the people of the Fire.",
            "bn": "কারা একত্র হবে? ইবন কাসীর বলেন: সেদিন আল্লাহ পূর্ববর্তী ও পরবর্তী সবাইকে এক প্রান্তরে জমা করবেন, ফী সাঈদিন ওয়াহিদ। সা'দীও একই জোড়া ব্যবহার করেন: পূর্ববর্তী ও পরবর্তী। বাগাভী পরিধিটা আরও বাড়ান: পূর্ববর্তী ও পরবর্তী, আসমানের অধিবাসী আর জমিনসমূহের অধিবাসী। এরপর ইবন কাসীর এর পাশে রাখেন ৬৪:৯ আয়াত: যেদিন তিনি তোমাদের একত্র করবেন একত্র হওয়ার দিনের জন্য, সেটা তাগাবুনের দিন। তাঁর ব্যাখ্যায়, সেদিন জান্নাতবাসীরা জাহান্নামবাসীদের উপর জিতে যাবে।"
          },
          {
            "en": "His second parallel is 11:103 to 11:105: a Day for which people will be gathered, a Day witnessed, delayed only for a counted term, on which no soul speaks except by His leave, and among them are the wretched and the happy. Then la rayba fihi, no doubt in it. Ibn Kathir: no doubt that it will happen; it is coming without fail. Al-Baghawi joins this clause to the next: no doubt that the gathering will be, and after the gathering they part.",
            "bn": "তাঁর দ্বিতীয় তুলনা ১১:১০৩ থেকে ১১:১০৫ আয়াত। সেদিনের জন্য মানুষকে একত্র করা হবে, সেদিন সবাই উপস্থিত থাকবে। নির্দিষ্ট মেয়াদ পর্যন্তই শুধু তা পিছিয়ে রাখা হয়েছে। সেদিন তাঁর অনুমতি ছাড়া কেউ কথা বলবে না, আর তাদের মধ্যে কেউ হতভাগা, কেউ সৌভাগ্যবান। তারপর লা রাইবা ফীহ: তাতে কোনো সন্দেহ নেই। ইবন কাসীর বলেন, তা ঘটবেই, এতে কোনো সন্দেহ নেই, তা আসবেই। বাগাভী এ অংশকে পরের অংশের সঙ্গে জুড়ে দেন: একত্র হওয়া নিশ্চিত, আর একত্র হওয়ার পর তারা আলাদা হয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Crowd Divides",
          "bn": "তারপর ভিড় দুই ভাগ"
        },
        "p": [
          {
            "en": "Fariqun fi-l-jannati wa fariqun fi-s-sa'ir: a party in Paradise and a party in the Blaze. At-Tabari says fariqun is nominative because a new sentence begins here, and gives a parallel: I saw the army, killed or routed, meaning some of them killed and some routed. So the sense is, of them a party in Paradise. Al-Qurtubi calls it subject and predicate, and adds that al-Kisa'i allowed the accusative, reading it as: that you may warn a party in Paradise and a party in the Blaze.",
            "bn": "ফারীকুন ফিল জান্নাতি ওয়া ফারীকুন ফিস সাঈর: এক দল জান্নাতে, আর এক দল জ্বলন্ত আগুনে। তাবারী বলেন, ফারীকুন শব্দে পেশ, কারণ এখান থেকে নতুন বাক্য শুরু হয়েছে। তিনি একটা দৃষ্টান্ত দেন। কেউ বলল, আমি সেনাদলকে দেখলাম, নিহত অথবা পরাজিত। মানে, তাদের কেউ নিহত, কেউ পরাজিত। তাই অর্থ দাঁড়ায়: তাদের মধ্যে এক দল জান্নাতে। কুরতুবী একে বলেন উদ্দেশ্য ও বিধেয়। সঙ্গে জানান, কিসাঈ যবর দিয়ে পড়াও বৈধ বলেছেন। তখন অর্থ হবে: যাতে তুমি জান্নাতের এক দলকে আর জ্বলন্ত আগুনের এক দলকে সতর্ক করো।"
          },
          {
            "en": "Who are the two parties? At-Tabari answers by belief and following: in Paradise are those who believed in Allah and followed what His Messenger brought them; in the Blaze are those who disbelieved in Allah and opposed what His Messenger brought them. He describes as-sa'ir as the fire of Allah, kindled against its people. The Muyassar uses nearly the same words and names the Messenger as Muhammad ﷺ. As-Sa'di: those who believed in Allah and affirmed the messengers, and the kinds of disbelievers who denied.",
            "bn": "দুটি দল কারা? তাবারী উত্তর দেন ঈমান আর অনুসরণের ভিত্তিতে। জান্নাতে তারা, যারা আল্লাহর প্রতি ঈমান এনেছে আর তাঁর রাসূল যা নিয়ে এসেছেন তার অনুসরণ করেছে। জ্বলন্ত আগুনে তারা, যারা আল্লাহকে অস্বীকার করেছে আর রাসূলের আনা বিষয়ের বিরোধিতা করেছে। সাঈর সম্পর্কে তিনি বলেন, আল্লাহর আগুন, যা তার অধিবাসীদের উপর প্রজ্বলিত। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে, আর রাসূলের নাম উল্লেখ করে মুহাম্মাদ ﷺ। সা'দীর ভাষায়: যারা আল্লাহর প্রতি ঈমান এনেছে ও রাসূলদের সত্য বলে মেনেছে, আর অস্বীকারকারী কাফিরদের নানা শ্রেণি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Books in His Hands",
          "bn": "নবীজির দুই হাতে দুই কিতাব"
        },
        "p": [
          {
            "en": "Ibn Kathir, at-Tabari and al-Baghawi all bring a narration of 'Abdullah ibn 'Amr to this clause. At-Tirmidhi's wording in his Jami' (2141), quoted whole, begins: \"'Abdullah bin 'Amr narrated: 'The Messenger of Allah ﷺ came out to us with two books in hand. And he said: Do you know what these two books are? We said: No, O Messenger of Allah! Unless you inform us.'\"",
            "bn": "ইবন কাসীর, তাবারী ও বাগাভী তিনজনই এ অংশে আব্দুল্লাহ ইবন আমর (রাঃ)-এর একটি বর্ণনা আনেন। তিরমিযী তাঁর জামি' গ্রন্থে (২১৪১) যে শব্দে এনেছেন, পুরোটা এখানে দেওয়া হলো। শুরুটা এমন: \"আব্দুল্লাহ ইবন আমর (রাঃ) বলেন: আল্লাহর রাসূল ﷺ আমাদের কাছে বেরিয়ে এলেন, তাঁর হাতে দুটি কিতাব। তিনি বললেন: তোমরা কি জানো, এ দুটি কিতাব কী? আমরা বললাম: না, হে আল্লাহর রাসূল, আপনি না জানালে আমরা জানি না।\""
          },
          {
            "en": "\"He said about the one that was in his right hand: 'This is a book from the Lord of the worlds, in it are the names of the people of Paradise, and the name of their fathers and their tribes. Then there is a summary at the end of them, there being no addition to them nor deduction from them forever.'",
            "bn": "\"ডান হাতেরটি সম্পর্কে তিনি বললেন: এটি জগতসমূহের রবের পক্ষ থেকে একটি কিতাব। এতে আছে জান্নাতবাসীদের নাম, তাদের পিতাদের নাম আর তাদের গোত্রের নাম। তারপর শেষে তাদের মোট সংখ্যা লিখে দেওয়া হয়েছে। তাদের মধ্যে কখনো কাউকে যোগও করা হবে না, বাদও দেওয়া হবে না।"
          },
          {
            "en": "\"Then he said about the one that was in his left: 'This is a book from the Lord of the worlds, in it are the names of the people of Fire, and the name of their fathers and their tribes. Then there is a summary at the end of them, there being no addition to them nor deduction from them forever.'\"",
            "bn": "\"তারপর বাঁ হাতেরটি সম্পর্কে বললেন: এটি জগতসমূহের রবের পক্ষ থেকে একটি কিতাব। এতে আছে জাহান্নামবাসীদের নাম, তাদের পিতাদের নাম আর তাদের গোত্রের নাম। তারপর শেষে তাদের মোট সংখ্যা লিখে দেওয়া হয়েছে। তাদের মধ্যে কখনো কাউকে যোগও করা হবে না, বাদও দেওয়া হবে না।\""
          },
          {
            "en": "\"The companions said: 'So why work O Messenger of Allah! Since the matter is already decided (and over)?' He said: 'Seek to do what is right and draw nearer, for indeed the inhabitant of Paradise shall have his work sealed off with the deeds of the people of Paradise, whichever deeds he did. And indeed the inhabitant of Fire shall have his work sealed off with the deeds of the people of Fire, whichever deeds he did.' Then the Messenger of Allah motioned with his hands, casting them down and said: 'Your Lord finished with the slaves, a group in Paradise, and a group in the Blazing Fire.'\"",
            "bn": "\"সাহাবীরা বললেন: হে আল্লাহর রাসূল, বিষয়টা যদি আগেই চূড়ান্ত হয়ে গিয়ে থাকে, তবে আমল কিসের জন্য? তিনি বললেন: সঠিক পথে থাকো আর তার কাছাকাছি থাকো। কারণ জান্নাতবাসীর আমল শেষ হবে জান্নাতবাসীদের আমল দিয়ে, আগে সে যে আমলই করে থাকুক। আর জাহান্নামবাসীর আমল শেষ হবে জাহান্নামবাসীদের আমল দিয়ে, আগে সে যে আমলই করে থাকুক। তারপর আল্লাহর রাসূল ﷺ দুই হাত দিয়ে ইশারা করলেন, যেন কিছু ছুঁড়ে ফেলছেন, আর বললেন: তোমাদের রব বান্দাদের বিষয় চূড়ান্ত করে ফেলেছেন। এক দল জান্নাতে, এক দল জ্বলন্ত আগুনে।\""
          },
          {
            "en": "At-Tirmidhi grades it hasan gharib sahih, and notes a second chain with similar wording. Three phrases need the commentators' help. A summary at the end of them renders ujmila 'ala akhirihim, which a note in at-Tabari's text explains as the total of their number given at the end of the book. Seek what is right and draw nearer renders saddidu wa qaribu, which the English Ibn Kathir gives as striving for the middle course or close to it. Sealed off, in that same English, is dying while doing the deeds of the people of Paradise, regardless of what came before.",
            "bn": "তিরমিযী একে হাসান গরীব সহীহ বলেছেন, আর জানিয়েছেন, আরেকটি সনদেও কাছাকাছি শব্দে এটি এসেছে। তিনটি শব্দবন্ধ বুঝতে তাফসীরকারদের সাহায্য লাগে। 'শেষে মোট সংখ্যা' হলো উজমিলা আলা আখিরিহিম। তাবারীর গ্রন্থের এক টীকা এর ব্যাখ্যা দেয়: কিতাবের শেষে তাদের মোট সংখ্যার উল্লেখ। 'সঠিক পথে থাকো আর কাছাকাছি থাকো' হলো সাদ্দিদূ ওয়া কারিবূ। ইবন কাসীরের ইংরেজি সংস্করণ এর অর্থ করে মধ্যপথ বা তার কাছাকাছি থাকার জন্য সর্বোচ্চ চেষ্টা। আর আমল শেষ হওয়া মানে, সেই সংস্করণেরই ভাষায়, আগে যা-ই করুক, জান্নাতবাসীদের আমলরত অবস্থায় মৃত্যু।"
          },
          {
            "en": "Al-Baghawi carries the narration through his own chains with additions that are not in at-Tirmidhi's wording, and gives no grading of his own; his version closes with a party in Paradise as bounty from Allah, and a party in the Blaze as justice from Allah. Ibn Kathir mentions that closing phrase about justice. He then says the narrations on decree in the Sahih collections, the Sunan and the Musnads are very many, from 'Ali, Ibn Mas'ud, 'A'ishah and a great number of others.",
            "bn": "বাগাভী নিজের সনদে বর্ণনাটি আনেন, এমন কিছু অতিরিক্ত কথাসহ যা তিরমিযীর শব্দে নেই। তিনি নিজে এর কোনো মান নির্ধারণ করেননি। তাঁর বর্ণনার শেষটা এমন: এক দল জান্নাতে, আল্লাহর অনুগ্রহে, আর এক দল জ্বলন্ত আগুনে, আল্লাহর ন্যায়বিচারে। ন্যায়বিচারের এ শেষ কথাটির উল্লেখ ইবন কাসীরও করেন। তারপর তিনি বলেন, তাকদীর বিষয়ে সহীহ গ্রন্থগুলোতে, সুনান ও মুসনাদগুলোতে অনেক বর্ণনা আছে। সেগুলো এসেছে আলী, ইবন মাসউদ, আয়েশা (রাঃ) ও আরও বহু সাহাবী থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not a Verdict",
          "bn": "সতর্কবার্তা, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of the Day of Gathering, two parties, one in Paradise and one in the Blaze. It speaks only of what it names and licenses nothing against any living person or community: not against those who opposed the Prophet ﷺ in Makkah, and not against anyone now. In the narration the books are from the Lord of the worlds, no name in them is read out, and the Companions' question is answered with an instruction to keep working.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একত্র হওয়ার দিনের শেষ দৃশ্যের বর্ণনা দেয়: দুটি দল, একটি জান্নাতে, একটি জ্বলন্ত আগুনে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। মক্কায় যারা নবী ﷺ-এর বিরোধিতা করেছিল তাদের বিরুদ্ধেও নয়, আজকের কারও বিরুদ্ধেও নয়। বর্ণনাতেও কিতাব দুটি জগতসমূহের রবের পক্ষ থেকে, সেখান থেকে একটি নামও পড়ে শোনানো হয়নি। আর সাহাবীদের প্রশ্নের জবাবে এসেছে আমল চালিয়ে যাওয়ার নির্দেশ।"
          },
          {
            "en": "So the verse ends where it began, with a warning. The Prophet ﷺ was sent with a Qur'an his hearers could understand, to warn a city and those around it, and to warn of a day. The Companions, hearing of the two books, asked why they should work, and the answer they were given was to seek what is right and draw near. That is the reply the verse leaves its reader too, in whatever town around the Mother of Towns the warning reaches.",
            "bn": "আয়াত তাই যেখানে শুরু হয়েছিল, সেখানেই শেষ হয়: একটি সতর্কবার্তায়। নবী ﷺ-কে পাঠানো হয়েছিল এমন কুরআন দিয়ে, যা শ্রোতারা বুঝতে পারত। উদ্দেশ্য ছিল একটা শহর আর তার চারপাশের মানুষকে সতর্ক করা, আর একটা দিন সম্পর্কে সতর্ক করা। দুই কিতাবের কথা শুনে সাহাবীরা জানতে চেয়েছিলেন, তবে আমল কেন। তাঁদের জবাব দেওয়া হয়েছিল: সঠিক পথে থাকো, তার কাছাকাছি থাকো। উম্মুল কুরার চারপাশের যে জনপদেই এ সতর্কবার্তা পৌঁছাক, পাঠকের জন্যও আয়াত সেই একই জবাব রেখে যায়।"
          }
        ]
      }
    ]
  },
  "42:8": {
    "sections": [
      {
        "h": {
          "en": "Had He Willed, One Community",
          "bn": "তিনি চাইলে একই উম্মত"
        },
        "p": [
          {
            "en": "Wa law sha'a Allahu la-ja'alahum ummatan wahidatan: and had Allah willed, He would have made them one community. The verse follows straight on from 42:7, which closed on the Day of Gathering with a party in the Garden and a party in the Blaze. Having named the two parties, the passage turns to the will of Allah, to His mercy, and to those left without a protector. Who are they? At-Tabari and al-Muyassar both say His creation, khalqahu; as-Sa'di supplies the word an-nas, people.",
            "bn": "ওয়া লাও শা-আল্লাহু লাজা'আলাহুম উম্মাতাঁও ওয়াহিদাহ: আল্লাহ চাইলে তাদেরকে একই উম্মত বানিয়ে দিতেন। আয়াতটি এসেছে ঠিক ৪২:৭-এর পরে। সেখানে একত্র হওয়ার দিনের কথা শেষ হয়েছিল দুই দলের কথায়: একদল জান্নাতে, একদল জ্বলন্ত আগুনে। দুই দলের কথা বলার পর এবার আলোচনা ঘুরে যায় আল্লাহর ইচ্ছা, তাঁর রহমত আর অভিভাবকহীন মানুষদের দিকে। 'তাদের' বলতে কারা? তাবারী ও মুয়াসসার দুজনেই বলেন, তাঁর সৃষ্টি, খালকাহু। সা'দী শব্দটা জুড়ে দেন: আন-নাস, মানুষ।"
          },
          {
            "en": "At-Tabari paraphrases the whole conditional. Had Allah wanted to gather His creation upon guidance and set them on one milla, a single way of religion, He would have done so. Then he spells out what the word law leaves unsaid: He did not do that and make them one community, but He admits whom He wills of His servants into His mercy. The particle wa lakin, but, is the hinge of the verse. What comes after it tells the reader what Allah does do, once the unfulfilled condition is set aside.",
            "bn": "তাবারী পুরো শর্তবাক্যটা নিজের ভাষায় খুলে বলেন। আল্লাহ যদি চাইতেন তাঁর সৃষ্টিকে হেদায়াতের উপর জড়ো করতে, তাদের একটি মিল্লাতের উপর, মানে একই ধর্মপথে রাখতে, তবে তা-ই করতেন। 'লাও' শব্দটা যা অনুচ্চারিত রেখে দেয়, তিনি তারপর সেটাও স্পষ্ট করেন: তিনি তা করেননি, তাদের একই উম্মত বানাননি। বরং নিজের বান্দাদের মধ্য থেকে যাকে চান, তাঁর রহমতে প্রবেশ করান। 'ওয়া লাকিন', অর্থাৎ 'কিন্তু', এই শব্দটাই আয়াতের মোড়। পূরণ না হওয়া শর্তটা সরিয়ে রাখার পর আল্লাহ আসলে কী করেন, সে কথা আসে এর পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Way, or Either Way",
          "bn": "এক দিকে, নাকি যেকোনো দিকে"
        },
        "p": [
          {
            "en": "What would that one community have been? Most of the commentators fetched here answer: one community on guidance. Al-Baghawi brings Ibn 'Abbas: upon one religion. He adds Muqatil: upon the milla of Islam, and Muqatil points to 6:35, had Allah willed, He would have gathered them upon guidance. At-Tabari glosses the phrase as people of one milla, a company gathered on one religion, and his paraphrase makes it a gathering upon guidance. Al-Muyassar says one milla, rightly guided. As-Sa'di says upon guidance, for He is the Able, whom nothing resists.",
            "bn": "সেই এক উম্মত তাহলে কেমন হতো? এখানে সংগৃহীত তাফসীরগুলোর বেশিরভাগের উত্তর: হেদায়াতের উপর একই উম্মত। বাগাভী আনেন ইবন আব্বাস (রাঃ)-এর কথা: একই দ্বীনের উপর। এরপর মুকাতিলের কথা: ইসলামের মিল্লাতের উপর। মুকাতিল এর সঙ্গে ৬:৩৫ আয়াতের দিকে ইঙ্গিত করেন: আল্লাহ চাইলে তাদের সবাইকে হেদায়াতের উপর একত্র করতেন। তাবারী শব্দটির ব্যাখ্যা দেন এভাবে: একই মিল্লাতের মানুষ, একই দ্বীনে জড়ো হওয়া এক জামাআত। আর তাঁর পুরো ভাষ্যে এই জড়ো হওয়া হেদায়াতের উপরেই। মুয়াসসার বলেন, হেদায়াতপ্রাপ্ত একটি মিল্লাত। সা'দী বলেন, হেদায়াতের উপর, কারণ তিনি এমন ক্ষমতাবান, যাঁকে কোনো কিছুই ঠেকাতে পারে না।"
          },
          {
            "en": "A second reading leaves the direction open. Al-Qurtubi reports ad-Dahhak: people of one religion, either people of misguidance or people of guidance. Ibn Kathir takes the same line in his own words: either all upon guidance or all upon misguidance. But, he goes on, Allah made them differ from one another, guiding whom He wills to the truth and leaving astray whom He wills from it, and His is the wisdom and the conclusive proof, al-hikma wa-l-hujja al-baligha. On this reading the verse does not fix which way the single community would have gone; it holds that either was possible.",
            "bn": "দ্বিতীয় এক ব্যাখ্যা দিকটা খোলা রাখে। কুরতুবী দাহহাকের কথা উদ্ধৃত করেন: একই দ্বীনের মানুষ, হয় গোমরাহির লোক, নয়তো হেদায়াতের লোক। ইবন কাসীর নিজের ভাষায় একই পথ ধরেন: হয় সবাই হেদায়াতের উপর, নয়তো সবাই গোমরাহির উপর। তবে, তিনি বলে চলেন, আল্লাহ তাদের মধ্যে পার্থক্য রেখেছেন। যাকে চান সত্যের পথ দেখান, আর যাকে চান সত্য থেকে বিপথে রাখেন। হিকমত তাঁরই, চূড়ান্ত প্রমাণও তাঁরই: আল-হিকমাহ ওয়াল-হুজ্জাতুল বালিগাহ। এই ব্যাখ্যায় আয়াত ঠিক করে দেয় না সেই এক উম্মত কোন দিকে যেত। শুধু এটুকু বলে, দুটোই সম্ভব ছিল।"
          },
          {
            "en": "Both readings stand in the sources, and this article leaves them side by side. They differ on what the single community would have been; both take as given what the verse states, that it lay within His will. Each commentator who gives a reason gives it in terms of Allah: at-Tabari of what Allah wanted, as-Sa'di of His power, Ibn Kathir of His wisdom and conclusive proof. The question stays there, in their words. This page takes no side in the theologians' long debates over will and decree.",
            "bn": "দুটি ব্যাখ্যাই সূত্রে আছে, আর এই লেখা দুটিকে পাশাপাশি রেখে দেয়। মতভেদটা শুধু এ নিয়ে যে সেই এক উম্মত কেমন হতো। আয়াত যা বলেছে, অর্থাৎ বিষয়টা আল্লাহর ইচ্ছার ভেতরেই ছিল, তা দুই পক্ষই মেনে নেয়। যে তাফসীরকার কারণ দেখিয়েছেন, তিনি কারণ খুঁজেছেন আল্লাহর মধ্যেই। তাবারী বলেন আল্লাহ কী চেয়েছেন, সা'দী বলেন তাঁর ক্ষমতার কথা, ইবন কাসীর তাঁর হিকমত আর চূড়ান্ত প্রমাণের কথা। প্রশ্নটা তাই তাঁদের কথাতেই থেমে থাকে। ইচ্ছা আর তাকদীর নিয়ে ধর্মতাত্ত্বিকদের দীর্ঘ বিতর্কে এই লেখা কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Into His Mercy",
          "bn": "তাঁর রহমতের ভেতরে প্রবেশ"
        },
        "p": [
          {
            "en": "Wa lakin yudkhilu man yasha'u fi rahmatih: but He admits whom He wills into His mercy. The verb means to cause to enter, so the mercy is pictured as a place someone is brought into. What is that mercy? Al-Qurtubi reports Anas ibn Malik: into Islam. Al-Baghawi glosses it the same way: into the religion of Islam. At-Tabari explains how the entry happens. Allah admits a servant into His mercy by granting him tawfiq, success, to enter His religion, the religion with which He sent His Prophet Muhammad ﷺ.",
            "bn": "ওয়া লাকিন ইউদখিলু মাঁই ইয়াশাউ ফী রাহমাতিহ: কিন্তু তিনি যাকে চান, তাঁর রহমতে প্রবেশ করান। ক্রিয়াটির অর্থ ভেতরে ঢোকানো। তাই রহমত এখানে যেন এমন এক জায়গা, যার ভেতরে তিনি কাউকে টেনে নেন। কী সেই রহমত? কুরতুবী আনাস ইবন মালিক (রাঃ)-এর কথা উদ্ধৃত করেন: ইসলামে। বাগাভীর ব্যাখ্যাও তা-ই: ইসলাম ধর্মে। প্রবেশটা কীভাবে ঘটে, তাবারী তা বলেন। আল্লাহ বান্দাকে তাঁর দ্বীনে প্রবেশের তাওফীক দেন, যে দ্বীন দিয়ে তিনি তাঁর নবী মুহাম্মাদ ﷺ-কে পাঠিয়েছেন। এভাবেই তাকে নিজের রহমতে প্রবেশ করান।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di phrase the clause around His purpose: but He willed, they write, to admit into His mercy whom He wills of khawass khalqihi, the elect of His creation. Khawass are those singled out from the rest. The glosses sit easily together. Anas ibn Malik, al-Baghawi and at-Tabari name what the mercy is, Islam; al-Muyassar and as-Sa'di name those to whom it is given. Neither of the last two draws up a list of who the elect are, and the verse itself names no one.",
            "bn": "মুয়াসসার ও সা'দী বাক্যটা সাজান আল্লাহর অভিপ্রায় ঘিরে: কিন্তু তিনি চেয়েছেন, তাঁর সৃষ্টির খাওয়াস, অর্থাৎ বিশেষভাবে বাছাই করা বান্দাদের মধ্য থেকে যাকে চান, নিজের রহমতে প্রবেশ করাতে। খাওয়াস মানে যাদের বাকিদের থেকে আলাদা করে বেছে নেওয়া হয়েছে। ব্যাখ্যাগুলো একে অপরের সঙ্গে সহজেই মিলে যায়। আনাস ইবন মালিক (রাঃ), বাগাভী ও তাবারী বলেন রহমতটা কী: ইসলাম। মুয়াসসার ও সা'দী বলেন রহমত কাদের দেওয়া হয়। বাছাই করা সেই মানুষেরা কারা, তার কোনো তালিকা শেষের দুজনের কেউ দেননি। আয়াতও কারও নাম নেয় না।"
          },
          {
            "en": "Five verses on, 42:13 sets a related pair side by side: Allah chooses for Himself whom He wills, and guides to Himself whoever turns back to Him. The article on that verse follows how its commentators join the two halves. Here it is enough to see that the surah's own words keep His choosing and the servant's turning in a single sentence, and a reader of 42:8 does well to keep that sentence in view.",
            "bn": "পাঁচ আয়াত পরে ৪২:১৩ কাছাকাছি দুটি কথা পাশাপাশি রাখে: আল্লাহ যাকে চান নিজের জন্য বেছে নেন, আর যে তাঁর দিকে ফিরে আসে, তাকে নিজের দিকে পথ দেখান। সেই আয়াতের আলোচনায় দেখা যায়, তাফসীরকারেরা দুই অংশকে কীভাবে মেলান। এখানে শুধু এটুকু লক্ষ করাই যথেষ্ট: সূরার নিজের ভাষাতেই আল্লাহর বেছে নেওয়া আর বান্দার ফিরে আসা একই বাক্যে জায়গা পেয়েছে। ৪২:৮ পড়ার সময় সেই বাক্যটা মনে রাখা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Words to Ease a Grief",
          "bn": "দুশ্চিন্তা হালকা করার কথা"
        },
        "p": [
          {
            "en": "At-Tabari gives the verse a setting in the Prophet's own life. This was said to the Messenger of Allah ﷺ, he writes, as tasliya, consolation, for the grief that reached him when his people turned their backs on him. It was also a command to stop bringing distress on himself because some of them had turned away and not answered the truth he called them to. And it told him that the affairs of Allah's servants are in His hand: He guides to the truth whom He wills and leaves astray whom He wants, He and not the Prophet ﷺ, nor anyone besides.",
            "bn": "তাবারী আয়াতটিকে নবীজির ﷺ নিজের জীবনের প্রেক্ষাপটে রাখেন। তিনি লেখেন, কথাটা রাসূলুল্লাহ ﷺ-কে বলা হয়েছিল তাসলিয়া হিসেবে, অর্থাৎ সান্ত্বনা দিতে। নিজের কওম মুখ ফিরিয়ে নেওয়ায় যে দুশ্চিন্তা তাঁকে ঘিরে ধরত, এ ছিল তারই সান্ত্বনা। সঙ্গে ছিল একটি নির্দেশ: তাদের কেউ কেউ পিঠ ফিরিয়ে চলে গেছে, তিনি যে সত্যের দিকে ডেকেছেন তাতে সাড়া দেয়নি, সেজন্য নিজেকে কষ্টে ফেলা ছেড়ে দিতে হবে। আর তাঁকে জানিয়ে দেওয়া হলো, বান্দাদের সব বিষয় আল্লাহরই হাতে। যাকে চান তিনিই সত্যের পথ দেখান, যাকে চান তিনিই বিপথে রাখেন। নবী ﷺ নন, অন্য কেউও নন।"
          },
          {
            "en": "The verse before already said something close. 42:6 speaks of those who take protectors other than Him, and tells the Prophet ﷺ: you are not over them a guardian. At-Tabari does not cite it, but his consolation sits well beside it. Notice also what his command is and is not. The Prophet ﷺ is told to stop bringing distress on himself over those who turned away. He is not told to stop calling, and 42:7 has only just restated the task: to warn the Mother of Towns and those around it.",
            "bn": "এর আগের আয়াতেও কাছাকাছি একটা কথা এসেছে। ৪২:৬ তাদের কথা বলে, যারা আল্লাহকে ছেড়ে অন্যদের অভিভাবক বানায়। আর নবী ﷺ-কে বলে: তুমি তাদের উপর দায়িত্বপ্রাপ্ত নও। তাবারী আয়াতটি উল্লেখ করেননি, তবে তাঁর সান্ত্বনার ব্যাখ্যা এর পাশে বেশ মানিয়ে যায়। তাঁর বলা নির্দেশটা কী, আর কী নয়, তাও খেয়াল করার মতো। মুখ ফিরিয়ে নেওয়া লোকদের জন্য নিজেকে কষ্ট দেওয়া বন্ধ করতে নবী ﷺ-কে বলা হয়েছে। ডাকা বন্ধ করতে বলা হয়নি। সেই কাজের কথা তো ৪২:৭ এইমাত্র আবার মনে করিয়ে দিয়েছে: উম্মুল কুরা আর তার চারপাশের মানুষদের সতর্ক করা।"
          },
          {
            "en": "For anyone who calls others to the good, this reading carries a mercy of its own. A parent, a teacher or a friend who has spoken and not been heard can carry the refusal as though it were a verdict on themselves, or let the hurt turn into harshness. The verse, read at-Tabari's way, lifts that weight without lowering the call. The hearts belong to Allah. The caller's part is to speak well, to keep speaking, and to leave the rest where it already lies.",
            "bn": "যিনি অন্যদের ভালোর দিকে ডাকেন, তাঁর জন্য এই ব্যাখ্যায় আলাদা এক রহমত আছে। মা-বাবা, শিক্ষক কিংবা বন্ধু কথা বললেন, অথচ কেউ শুনল না। তখন সেই প্রত্যাখ্যানকে নিজের বিরুদ্ধে রায় ভেবে বয়ে বেড়ানো সহজ। কেউ আবার সেই কষ্টকে রূঢ়তায় বদলে যেতে দেয়। তাবারীর মতো করে পড়লে আয়াতটি সেই বোঝা নামিয়ে দেয়, অথচ ডাকটাকে একটুও খাটো করে না। অন্তরগুলো আল্লাহর। যে ডাকে তার কাজ সুন্দর করে বলা, বলে যাওয়া, আর বাকিটা যেখানে আছে সেখানেই ছেড়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Wrongdoers",
          "bn": "যালিম বলতে কারা"
        },
        "p": [
          {
            "en": "Wa-z-zalimuna ma lahum min waliyyin wa la nasir: and the wrongdoers have neither protector nor helper. Who are the wrongdoers here? At-Tabari says the disbelievers in Allah, and al-Baghawi, more briefly, the disbelievers. Al-Muyassar names the wrong: those who wronged themselves by shirk, associating partners with Allah. As-Sa'di describes them by what they lack. They are those not fit for any good, la yaslahuna li-salih, and so they are deprived of the mercy the first half of the verse spoke of.",
            "bn": "ওয়াযযালিমূনা মা লাহুম মিঁও ওয়ালিয়্যিঁও ওয়ালা নাসীর: আর যালিমদের নেই কোনো অভিভাবক, নেই কোনো সাহায্যকারী। এখানে যালিম কারা? তাবারী বলেন, যারা আল্লাহকে অস্বীকার করে। বাগাভী আরও সংক্ষেপে বলেন, কাফিররা। মুয়াসসার জুলুমটার নাম বলে দেন: যারা আল্লাহর সঙ্গে শরিক বানিয়ে, অর্থাৎ শিরক করে, নিজেদের উপর জুলুম করেছে। সা'দী তাদের চেনান তাদের অভাব দিয়ে। তারা এমন লোক, যারা কোনো ভালোর উপযুক্ত নয়, লা ইয়াসলুহূনা লিসালিহ। তাই আয়াতের প্রথম অংশে যে রহমতের কথা এসেছে, তা থেকে তারা বঞ্চিত।"
          },
          {
            "en": "Al-Qurtubi adds a note on the grammar. Az-zalimuna is in the nominative as the subject of a new sentence, and its predicate is the clause ma lahum min waliyyin wa la nasir. The second noun, nasir, is in the genitive because it follows the wording of the first, which min governs. Wa la nasirun in the nominative, he says, would also be allowed, following the position of the first noun rather than its wording, since min here is an extra particle. He offers this as grammar and draws no change of meaning from it.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি কথা যোগ করেন। আয-যালিমূনা পেশযুক্ত, কারণ শব্দটি নতুন বাক্যের উদ্দেশ্য, আর এর বিধেয় হলো 'মা লাহুম মিন ওয়ালিয়্যিন ওয়ালা নাসীর' অংশটি। পরের শব্দ নাসীর যেরযুক্ত, কারণ তা প্রথম শব্দ ওয়ালীর বাহ্যিক রূপের অনুসরণ করে, আর ওয়ালীর আগে আছে 'মিন'। তিনি বলেন, 'ওয়ালা নাসীরুন', মানে পেশ দিয়ে পড়াও বৈধ। তখন শব্দটি ওয়ালীর বাহ্যিক রূপ নয়, বাক্যে তার আসল অবস্থান অনুসরণ করবে, কারণ এখানে 'মিন' অতিরিক্ত অব্যয়। কথাটা তিনি ব্যাকরণ হিসেবেই বলেন, অর্থে কোনো বদল টানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Friend Nor Rescuer",
          "bn": "না বন্ধু, না উদ্ধারকারী"
        },
        "p": [
          {
            "en": "The verse uses two words, wali and nasir, and the commentators give each its own work. At-Tabari: they have no wali to take charge of them on the Day of Resurrection, and no nasir to help them against Allah's punishment when He punishes them, to rescue them from His torment and take redress for them. Al-Muyassar keeps close to at-Tabari's first half: no wali to manage their affairs on the Day of Resurrection, and no nasir to help them against Allah's punishment.",
            "bn": "আয়াতে দুটি শব্দ আছে, ওয়ালী আর নাসীর। তাফসীরকারেরা প্রতিটিকে আলাদা কাজ দেন। তাবারী বলেন, কিয়ামতের দিন তাদের দায়িত্ব নেওয়ার মতো কোনো ওয়ালী থাকবে না। আল্লাহ যখন শাস্তি দেবেন, তখন সেই শাস্তির বিরুদ্ধে তাদের সাহায্য করার, তাঁর আযাব থেকে উদ্ধার করার আর তাদের হয়ে বদলা নেওয়ার মতো কোনো নাসীরও থাকবে না। মুয়াসসার তাবারীর প্রথম অংশের কাছাকাছি থাকেন: কিয়ামতের দিন তাদের বিষয়াদি সামলানোর কোনো ওয়ালী নেই, আর আল্লাহর শাস্তির বিরুদ্ধে সাহায্য করার কোনো নাসীরও নেই।"
          },
          {
            "en": "As-Sa'di draws the line between the two words most sharply. Besides Allah, they have no wali to take charge of them and so bring them what they love, and no nasir to ward off from them what they dread. In his reading one word brings good in and the other keeps harm out. Al-Baghawi places both on the side of the punishment: no protector to repel the torment from them, and no helper to keep them from the Fire.",
            "bn": "দুই শব্দের পার্থক্য সবচেয়ে স্পষ্ট করে টানেন সা'দী। আল্লাহ ছাড়া তাদের এমন কোনো ওয়ালী নেই, যে তাদের দায়িত্ব নিয়ে প্রিয় জিনিস এনে দেবে। এমন কোনো নাসীরও নেই, যে অপ্রিয় জিনিস তাদের থেকে ঠেকিয়ে রাখবে। তাঁর ব্যাখ্যায় একটি শব্দ কল্যাণ টেনে আনে, অন্যটি ক্ষতি দূরে রাখে। বাগাভী দুটিকেই রাখেন শাস্তির দিকে: আযাব হটানোর মতো কোনো অভিভাবক নেই, আগুন থেকে আটকে রাখার মতো কোনো সাহায্যকারীও নেই।"
          },
          {
            "en": "The next verse takes up the same word. 42:9 asks: or have they taken protectors besides Him? Then it answers: Allah, He is the Protector, al-Wali, and He gives life to the dead, and He has power over all things. 42:6 had already spoken of those who take protectors other than Him. Read together, the three verses turn on a single word: the protectors people take, the protector the wrongdoers lack, and the Protector that Allah is.",
            "bn": "পরের আয়াত একই শব্দ আবার তুলে আনে। ৪২:৯ প্রশ্ন করে: তারা কি আল্লাহকে ছেড়ে অন্যদের অভিভাবক বানিয়ে নিয়েছে? তারপর নিজেই উত্তর দেয়: আল্লাহই অভিভাবক, আল-ওয়ালী। তিনিই মৃতকে জীবিত করেন, আর তিনি সব কিছুর উপর ক্ষমতাবান। ৪২:৬ আগেই বলেছিল তাদের কথা, যারা তাঁকে ছেড়ে অন্যদের অভিভাবক বানায়। পাশাপাশি পড়লে তিনটি আয়াত একটি শব্দকে ঘিরেই ঘোরে: মানুষ যাদের অভিভাবক বানায়, যালিমদের যে অভিভাবক নেই, আর আল্লাহ, যিনি নিজেই অভিভাবক।"
          }
        ]
      },
      {
        "h": {
          "en": "Named, but Not Leaned On",
          "bn": "নাম আছে, ভর নেই"
        },
        "p": [
          {
            "en": "Two narrations sit near this verse in the commentaries, and neither can bear weight here. Ibn Kathir relays from at-Tabari, with its chain, a report from Ibn Hujayra, who said only that it had reached him. It concerns Musa (AS), a question he put to his Lord about the admission of creation to Paradise, and the answer he was given. The at-Tabari text fetched for this verse does not carry it. The report rests on nothing more than 'it reached him', no grading is given for it, and so it is only mentioned; nothing here is built on it.",
            "bn": "তাফসীরগুলোতে এই আয়াতের কাছাকাছি দুটি বর্ণনা আছে, কিন্তু এখানে কোনোটির উপরই ভর দেওয়া যায় না। ইবন কাসীর তাবারী থেকে সনদসহ ইবন হুজায়রার একটি বর্ণনা আনেন। ইবন হুজায়রা শুধু বলেছেন, কথাটা তাঁর কাছে পৌঁছেছে। বর্ণনাটি মূসা (আঃ)-কে নিয়ে: সৃষ্টির জান্নাতে প্রবেশ বিষয়ে তিনি রবের কাছে একটি প্রশ্ন রেখেছিলেন, আর তার উত্তর পেয়েছিলেন। এই আয়াতের জন্য সংগৃহীত তাবারীর পাঠে বর্ণনাটি নেই। 'তাঁর কাছে পৌঁছেছে', এর বেশি কোনো ভিত্তি এর নেই, কোনো মানও দেওয়া হয়নি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছুই দাঁড় করানো হয়নি।"
          },
          {
            "en": "Ibn Kathir's English text, in material grouped with the verse before, brings a report that Imam Ahmad recorded from Abu Nadra. It tells of a Companion named Abu 'Abdullah whose friends found him weeping over a saying on the decree that he had heard. It is relayed from Ahmad alone, with no grading in the text, so it too is only named. No tafsir fetched for 42:8 attaches a sound hadith to this verse. The narration of the two books, which does bear on the decree, was told in full with 42:7 and is not repeated here.",
            "bn": "আগের আয়াতের সঙ্গে জোড়া ইবন কাসীরের ইংরেজি পাঠে আরেকটি বর্ণনা আছে, যা ইমাম আহমাদ আবু নাদরা থেকে বর্ণনা করেছেন। এতে আবু আবদুল্লাহ (রাঃ) নামে একজন সাহাবীর কথা আছে। বন্ধুরা এসে দেখেন, তিনি কাঁদছেন। কান্নার কারণ তাকদীর বিষয়ে তাঁর শোনা একটি কথা। বর্ণনাটি শুধু আহমাদ থেকে আনা, পাঠে এর কোনো মান বলা হয়নি। তাই এটিরও শুধু নাম নেওয়া হলো। ৪২:৮-এর জন্য সংগৃহীত কোনো তাফসীর এই আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। দুই কিতাবের বর্ণনাটি তাকদীরের সঙ্গে সম্পর্কিত, তবে তা ৪২:৭-এর আলোচনায় পুরোপুরি এসেছে, এখানে আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Label Is the Verse's",
          "bn": "নামটা আয়াতের, আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the wrongdoers as the text describes them, people the commentators identify as the disbelievers, those who wronged themselves by shirk, those deprived of mercy. It describes, and it licenses nothing against any living person or community. It hands no reader a list, and gives no one the right to declare another person outside Allah's mercy. The label belongs to the verse, and the judgement to Allah on the Day of Gathering, not to us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যালিমদের বর্ণনা দেয় ঠিক ততটুকু, যতটুকু পাঠে আছে। তাফসীরকারেরা তাদের চিনিয়েছেন কাফির হিসেবে, শিরক করে নিজের উপর জুলুমকারী হিসেবে, রহমত থেকে বঞ্চিত মানুষ হিসেবে। আয়াত শুধু বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো পাঠকের হাতে এটি তালিকা তুলে দেয় না। অন্য কাউকে আল্লাহর রহমতের বাইরে ঘোষণা করার অধিকারও কাউকে দেয় না। নামটা আয়াতের, আর বিচার একত্র হওয়ার দিনে আল্লাহর। আমাদের নয়।"
          },
          {
            "en": "What, then, does the verse leave its reader? A prayer, first: to ask to be brought into His mercy, since the verse makes entry His to grant. A reliance, second: to take Allah as protector, as 42:9 says He is, rather than the protectors others take. And a release: to leave other people's guidance where at-Tabari placed it, in Allah's hand, while still calling to the truth, the task 42:7 had just restated. The verse opened on what Allah did not will; its neighbour answers with who He is, al-Wali.",
            "bn": "তাহলে আয়াতটি পাঠকের হাতে কী রেখে যায়? প্রথমত একটি দোয়া: তাঁর রহমতে প্রবেশ চাওয়া, কারণ আয়াত বলছে প্রবেশ করানো তাঁরই কাজ। দ্বিতীয়ত একটি ভরসা: অন্যরা যাদের অভিভাবক বানায় তাদের নয়, আল্লাহকেই অভিভাবক মানা, যেমন ৪২:৯ বলছে তিনিই অভিভাবক। আর একটি মুক্তি: অন্যদের হেদায়াত সেখানেই রেখে দেওয়া, যেখানে তাবারী রেখেছেন, আল্লাহর হাতে। তবু সত্যের দিকে ডাকা থামবে না, সেই কাজের কথা তো ৪২:৭ এইমাত্র আবার মনে করিয়ে দিয়েছে। আয়াত শুরু হয়েছিল আল্লাহ যা চাননি তা দিয়ে। পাশের আয়াত জবাব দেয় তিনি কে, তা বলে: আল-ওয়ালী।"
          }
        ]
      }
    ]
  },
  "42:10": {
    "sections": [
      {
        "h": {
          "en": "Whatever the Matter May Be",
          "bn": "বিষয় যা-ই হোক"
        },
        "p": [
          {
            "en": "Wa ma ikhtalaftum fihi min shay'in fa-hukmuhu ila Allah: and whatever thing you differ over, its ruling belongs to Allah. The verse before, 42:9, said that Allah is the Protector, that He gives life to the dead, and that He has power over all things. Now the same Lord is named as the one to whom every dispute goes. The verse has two parts. The first tells people where a disagreement is settled. The second is a declaration of trust, spoken by someone who has accepted that answer.",
            "bn": "ওয়া মাখতালাফতুম ফীহি মিন শাইইন ফাহুকমুহূ ইলাল্লাহ: তোমরা যে বিষয়েই মতভেদ করো, তার ফয়সালা আল্লাহর কাছে। ঠিক আগের আয়াত ৪২:৯ বলেছে, আল্লাহই অভিভাবক, তিনি মৃতকে জীবন দেন, সবকিছুর উপর তাঁর ক্ষমতা। এবার জানা গেল, প্রতিটি বিরোধও সেই রবের কাছেই যায়। আয়াতের দুটি অংশ। প্রথম অংশ মানুষকে জানায়, মতভেদের মীমাংসা কোথায়। দ্বিতীয় অংশ ভরসার ঘোষণা, আর তা এমন একজনের মুখে, যিনি এই জবাব মেনে নিয়েছেন।"
          },
          {
            "en": "How much does whatever cover? Ibn Kathir puts no fence around it: whatever matters you differ over, he writes, and this is general, in all things. At-Tabari also leaves it open. He addresses the words to people at large, ayyuha n-nas, and explains the differing as something over which you dispute among yourselves. He names no subject, no party and no particular quarrel. On this reading a listener cannot set the verse aside as belonging to someone else's argument. If people can differ over it, the verse has already spoken about it.",
            "bn": "'যে বিষয়েই' কথাটা কত দূর যায়? ইবন কাসীর কোনো সীমানা টানেন না। তিনি লেখেন, যে ব্যাপারেই তোমরা মতভেদ করো, আর এ কথা সব বিষয়ে সাধারণ। তাবারীও দরজা খোলা রাখেন। তাঁর ব্যাখ্যায় সম্বোধন সব মানুষের প্রতি, আইয়ুহান নাস, আর মতভেদ মানে যা নিয়ে তোমরা নিজেদের মধ্যে বিবাদ করো। কোনো বিষয়, কোনো পক্ষ বা বিশেষ কোনো ঝগড়ার নাম তিনি নেন না। এভাবে পড়লে শ্রোতা আয়াতটাকে অন্যের তর্কের ব্যাপার বলে সরিয়ে রাখতে পারে না। যা নিয়ে মানুষের মতভেদ হতে পারে, তা নিয়ে আয়াতের কথা আগেই বলা হয়ে গেছে।"
          },
          {
            "en": "Other commentators draw the circle closer. Al-Baghawi explains the thing differed over as something from the matter of religion. Al-Muyassar, also addressing people in general, says the affairs of your religion. As-Sa'di speaks of the roots of your religion and its branches, and adds a condition: whatever you have not agreed upon. So the texts differ in width. The first two leave the word open to everything, and these three tie it to religion. This article keeps both, and in the texts read here none of these commentators argues against the other.",
            "bn": "অন্য তাফসীরকারেরা বৃত্তটা ছোট করে আনেন। বাগাভীর ব্যাখ্যায় মতভেদের বিষয়টি দ্বীনের ব্যাপার। মুয়াসসারও মানুষকে সাধারণভাবে সম্বোধন করে, তবে বলে তোমাদের দ্বীনের বিষয়াদি। সা'দী বলেন দ্বীনের মূল ও শাখার কথা, সঙ্গে জুড়ে দেন এক শর্ত: যেসব বিষয়ে তোমরা একমত হওনি। কাজেই পরিধি নিয়ে ব্যাখ্যাগুলো এক নয়। প্রথম দুজন শব্দটিকে সবকিছুর জন্য খোলা রাখেন, এই তিনটি তাফসীর একে দ্বীনের সঙ্গে বাঁধে। এখানে দুটোই রাখা হলো। যে লেখাগুলো পড়া হয়েছে, তাতে কেউ কারও মত খণ্ডনও করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "To Allah, Not to You",
          "bn": "ফয়সালা আল্লাহর, তোমাদের নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears a different conversation. For him the sentence relates what the Messenger of Allah ﷺ says to the believers, and the differing is with people outside their faith: whatever the disbelievers, from the People of the Book and the idolaters, oppose you in concerning religion, say to them that its ruling belongs to Allah, not to you. The closing words, la ilaykum, not to you, come from his explanation, and they carry his point. In an argument about religion, the other side does not hold the right to decide.",
            "bn": "কুরতুবী এখানে অন্য এক কথোপকথন শোনেন। তাঁর মতে বাক্যটি মুমিনদের উদ্দেশে রাসূলুল্লাহ ﷺ-এর কথার বিবরণ, আর মতভেদটা ঈমানের বাইরের লোকদের সঙ্গে। আহলে কিতাব ও মুশরিকদের মধ্যে যারা কাফির, দ্বীনের যে ব্যাপারেই তারা তোমাদের বিরোধিতা করুক, তাদের বলো: এর ফয়সালা আল্লাহর কাছে, তোমাদের কাছে নয়। শেষের কথাটুকু, লা ইলাইকুম, তাঁর নিজের ব্যাখ্যা থেকে আসা, আর তাঁর আসল বক্তব্য সেখানেই। দ্বীন নিয়ে বিতর্কে রায় দেওয়ার অধিকার অপর পক্ষের হাতে নেই।"
          },
          {
            "en": "He then says what that ruling is. Allah has ruled, he writes, that the religion is Islam and nothing else, and the matters of the revealed laws are received only from what Allah has made clear. So in his reading the sentence is no shrug, as if to say that nobody can know. It points to an answer already given. The believers are told what to reply, and the reply names Allah as judge. It does not name them.",
            "bn": "ফয়সালাটা কী, তাও তিনি বলে দেন। তিনি লেখেন, আল্লাহ রায় দিয়েছেন যে দ্বীন হলো ইসলাম, অন্য কিছু নয়। আর শরীয়তের বিধিবিধান নিতে হয় কেবল আল্লাহর বর্ণনা থেকেই। কাজেই তাঁর ব্যাখ্যায় বাক্যটা 'কে জানে' বলে কাঁধ ঝাঁকানো নয়। এ কথা আগে থেকেই দেওয়া এক জবাবের দিকে নিয়ে যায়। মুমিনদের শেখানো হলো কী উত্তর দিতে হবে, আর সেই উত্তরে বিচারক হিসেবে আছে আল্লাহর নাম। তাদের নিজেদের নাম নেই।"
          },
          {
            "en": "Who, then, is the you of this verse? In at-Tabari and al-Muyassar it is people at large. As-Sa'di goes on to speak of what the community agrees upon, so his you are people who share one faith and still differ inside it. In al-Qurtubi it is the believers, facing those who reject what they hold. These are different settings, and they are left side by side here. What they share is a direction: in each, the ruling is moved out of the disputants' hands and given to Allah.",
            "bn": "তাহলে আয়াতের 'তোমরা' কারা? তাবারী ও মুয়াসসারে সব মানুষ। সা'দী এরপর উম্মতের একমত হওয়ার কথা তোলেন, তাই তাঁর 'তোমরা' হলো একই ঈমানের মানুষ, যাদের ভেতরেও মতভেদ থেকে যায়। কুরতুবীতে তারা মুমিন, সামনে এমন লোক যারা তাদের বিশ্বাস মানে না। প্রেক্ষাপটগুলো আলাদা, এখানে সেগুলো পাশাপাশিই রাখা হলো। মিল আছে দিকটাতে। প্রতিটি ব্যাখ্যায় ফয়সালা বিবাদীদের হাত থেকে সরে গিয়ে আল্লাহর কাছে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to Book and Sunnah",
          "bn": "কিতাব ও সুন্নাহর কাছে ফেরা"
        },
        "p": [
          {
            "en": "How does Allah rule in what people differ over? At-Tabari's answer is short: it is Allah who judges between you and gives the deciding judgement in it. He supports this from Mujahid, whose comment reached him through two chains with slightly different wording. The wording is either so He judges in it, or so Allah judges in it. At-Tabari records both and says which transmitter had which. The difference is a pronoun in place of a name, and the meaning stands the same either way.",
            "bn": "মানুষের মতভেদে আল্লাহ ফয়সালা দেন কীভাবে? তাবারীর জবাব ছোট: আল্লাহই তোমাদের মধ্যে বিচার করেন, আর এ বিষয়ে চূড়ান্ত রায় দেন। এর সমর্থনে তিনি মুজাহিদের কথা আনেন। কথাটি তাঁর কাছে পৌঁছেছে দুই সূত্রে, শব্দে সামান্য তফাত নিয়ে। এক সূত্রে আছে: তিনিই এতে ফয়সালা দেন। অন্যটিতে: আল্লাহই এতে ফয়সালা দেন। কোন বর্ণনাকারী কোনটি বলেছেন, তাবারী তাও লিখে রাখেন। তফাত শুধু নামের জায়গায় সর্বনাম, অর্থ দুদিকেই এক।"
          },
          {
            "en": "Ibn Kathir says by what means. Allah is the judge in it by His Book and the Sunnah of His Prophet ﷺ, and he compares the verse to 4:59: if you dispute over anything, refer it to Allah and the Messenger. Al-Muyassar says the ruling goes back to Allah, in His Book and the Sunnah of His Messenger ﷺ. As-Sa'di names the same two and draws the line firmly: what the two of them rule is the truth, and whatever goes against that is false.",
            "bn": "কিসের মাধ্যমে, তা বলেন ইবন কাসীর। আল্লাহ এতে বিচারক তাঁর কিতাব ও তাঁর নবী ﷺ-এর সুন্নাহ দিয়ে। আয়াতটিকে তিনি ৪:৫৯-এর সঙ্গে মেলান: কোনো বিষয়ে তোমাদের বিবাদ হলে তা আল্লাহ ও রাসূলের দিকে ফিরিয়ে দাও। মুয়াসসার বলে, ফয়সালা ফিরে যায় আল্লাহর কাছে, তাঁর কিতাবে ও তাঁর রাসূল ﷺ-এর সুন্নাহতে। সা'দীও এই দুটির নাম নেন, আর রেখাটা টানেন শক্ত করে: এ দুটি যে ফয়সালা দেয় তা-ই হক, যা এর বিপরীত তা বাতিল।"
          },
          {
            "en": "As-Sa'di also infers from the wording that the community's agreement is a decisive proof, since only what is differed over is sent back; the reflection on 4:115 tells how scholars have discussed that question. For a person in the middle of a dispute, the verse gives something to do. The question is no longer who is winning, but what has been revealed about this. Both sides stand before the same two sources, and either may find that the mistake was theirs. That last step is this article's own reflection.",
            "bn": "ফেরাতে বলা হয়েছে শুধু মতভেদের বিষয়, আয়াতের এই শব্দ থেকে সা'দী এও বোঝেন যে উম্মতের ঐকমত্য অকাট্য দলিল; এ প্রশ্নে আলিমদের আলোচনা আছে ৪:১১৫ আয়াতের চিন্তায়। বিবাদের মাঝখানে দাঁড়ানো মানুষকে আয়াত একটা কাজ দেয়। কে জিতছে, প্রশ্নটা আর সেখানে থাকে না। প্রশ্ন হয়, এ বিষয়ে কী নাযিল হয়েছে। দুই পক্ষই একই দুই উৎসের সামনে দাঁড়ায়, আর ভুলটা যে নিজেরই, তা যে কেউ আবিষ্কার করতে পারে। শেষের কথাটুকু এই লেখার নিজস্ব ভাবনা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verdict That Ends Doubt",
          "bn": "যে রায়ে সন্দেহ থাকে না"
        },
        "p": [
          {
            "en": "Al-Baghawi looks further ahead. Its ruling belongs to Allah means, in his words, that He decides it and judges it on the Day of Resurrection, with the separation that removes doubt. A dispute here can be answered and still leave people unconvinced; the judgement he describes leaves nothing of that kind behind. He reads the next words in the same light: that is Allah, who judges between those who differ, and He is my Lord, on whom I have relied and to whom I turn back.",
            "bn": "বাগাভীর চোখ আরও সামনে। তাঁর ভাষায়, ফয়সালা আল্লাহর কাছে মানে তিনি কিয়ামতের দিন এর মীমাংসা করবেন, রায় দেবেন এমন চূড়ান্তভাবে যা সন্দেহ দূর করে দেয়। দুনিয়ায় বিরোধের জবাব মিললেও মানুষের মনে খটকা থেকে যেতে পারে। তিনি যে বিচারের কথা বলছেন, তাতে তেমন কিছুই আর বাকি থাকে না। পরের কথাগুলোও তিনি এই আলোতেই পড়েন: মতভেদকারীদের মধ্যে যিনি বিচার করেন সেই আল্লাহই আমার রব, তাঁর উপরই ভরসা করেছি, তাঁর দিকেই ফিরি।"
          },
          {
            "en": "22:69 says openly what al-Baghawi says here: Allah will judge between you on the Day of Resurrection over what you used to differ in. The link is this article's. So one explanation tells a person where to look now, in the Book and the Sunnah, and the other tells when every case is finally closed. The commentators read here do not weigh one against the other, and no choice is made. A listener can take something from each: go to what Allah has revealed while there is time, and be patient with what stays unsettled between people.",
            "bn": "বাগাভী এখানে যা বলেন, ২২:৬৯ তা খোলাখুলি বলে: তোমরা যা নিয়ে মতভেদ করতে, কিয়ামতের দিন আল্লাহ সে বিষয়ে তোমাদের মধ্যে ফয়সালা করবেন। এই যোগসূত্র এ লেখার নিজের। তাহলে এক ব্যাখ্যা জানায় এখন কোথায় তাকাতে হবে, কিতাব ও সুন্নাহতে। আরেকটি জানায় সব মামলা শেষ পর্যন্ত কবে মিটবে। এখানে পড়া তাফসীরগুলো একটিকে অন্যটির বিপরীতে ওজন করেনি, এখানেও কোনোটা বেছে নেওয়া হলো না। শ্রোতা দুটো থেকেই কিছু নিতে পারেন। সময় থাকতে আল্লাহর নাযিল করা কথার কাছে যান, আর মানুষের মধ্যে যা অমীমাংসিত থেকে যায় তাতে সবর করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord, and Therefore Judge",
          "bn": "যিনি রব, তিনিই বিচারক"
        },
        "p": [
          {
            "en": "Why should the ruling be His? As-Sa'di finds the reason in the very next words, that is Allah, my Lord. Just as He is the Lord, the Creator, the Provider, the Manager of all affairs, he writes, so He is the judge between His servants, by His law, in all their affairs. Ibn Kathir's gloss is brief: the judge in everything. Whoever says that Allah made him and feeds him has, on as-Sa'di's reasoning, already said something about who decides for him.",
            "bn": "ফয়সালা তাঁরই হবে কেন? সা'দী কারণ খুঁজে পান ঠিক পরের কথায়: তিনিই আল্লাহ, আমার রব। তিনি লেখেন, আল্লাহ যেমন রব, স্রষ্টা, রিযিকদাতা, সব কাজের পরিচালক, তেমনি বান্দাদের সব ব্যাপারে নিজের শরীয়ত দিয়ে তিনিই তাদের বিচারক। ইবন কাসীরের ব্যাখ্যা সংক্ষিপ্ত: সবকিছুতে বিচারক। যে বলে আল্লাহ তাকে বানিয়েছেন, আল্লাহই তাকে খাওয়ান, সা'দীর যুক্তিতে তার হয়ে ফয়সালা কে করবেন, সে কথাও সে বলে ফেলেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the reason as sovereignty, which belongs to Allah only, and cites 6:57: the decision belongs to none but Allah. It then asks how this fits the verses that command obedience to the Messenger ﷺ and to those in authority, and sees no conflict. An order that came by revelation, or rests on clear texts of the Qur'an and Sunnah, is plainly Allah's, it says; what qualified scholars infer from those texts is also His, in a way. It counts the fatwa an ordinary person follows as part of the religious law. That is its explanation, reported as its own; no ruling is added here.",
            "bn": "মাআরিফুল কুরআন কারণ হিসেবে বলে সার্বভৌমত্বের কথা, যা কেবল আল্লাহর। সঙ্গে আনে ৬:৫৭: ফয়সালা আল্লাহ ছাড়া কারও নয়। তারপর প্রশ্ন ওঠে, রাসূল ﷺ ও কর্তৃত্বশীলদের মানার আদেশ যেসব আয়াতে, সেগুলোর সঙ্গে এর মিল কোথায়? তাফসীরটি কোনো বিরোধ দেখে না। তাদের কথায়, যে আদেশ ওহীর মাধ্যমে এসেছে, কিংবা কুরআন ও সুন্নাহর স্পষ্ট বক্তব্যের উপর দাঁড়িয়ে আছে, তা যে আল্লাহর আদেশ তা পরিষ্কার। যোগ্য আলিমরা সেই বক্তব্য থেকে যা বের করেন, তাও এক অর্থে তাঁরই আদেশ। সাধারণ মানুষ যে ফতোয়া মেনে চলে, সেটাকেও শরীয়তের অংশ ধরে। ব্যাখ্যাটি তাদের, তাদের নামেই বলা হলো। এখানে কোনো বিধান যোগ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unspoken 'Say'",
          "bn": "উহ্য একটি 'বলুন'"
        },
        "p": [
          {
            "en": "Dhalikumu Allahu rabbi: that is Allah, my Lord. A moment ago the verse was speaking to people about their differing; now a single voice says my. Whose is it? At-Tabari takes the words as something the Prophet ﷺ is told to say to those who associate others with Allah. Al-Qurtubi says that something is left unspoken here, and he fills it in: say to them, O Muhammad. The word say does not stand in the verse. Both commentators supply it, and both place the sentence on his tongue.",
            "bn": "যালিকুমুল্লাহু রব্বী: তিনিই আল্লাহ, আমার রব। একটু আগেও আয়াত মানুষের সঙ্গে তাদের মতভেদ নিয়ে কথা বলছিল। হঠাৎ একজনের কণ্ঠে শোনা গেল 'আমার'। কণ্ঠটা কার? তাবারীর মতে, যারা আল্লাহর সঙ্গে শরীক করে তাদের এ কথা বলতে নবী ﷺ-কে আদেশ দেওয়া হয়েছে। কুরতুবী বলেন, এখানে একটা কথা উহ্য আছে, আর তিনি তা পূরণ করেন এভাবে: হে মুহাম্মাদ, তাদের বলুন। আয়াতে 'বলুন' শব্দটি নেই। দুই তাফসীরকারই তা যোগ করে বুঝেছেন, আর দুজনেই বাক্যটি রেখেছেন তাঁর মুখে।"
          },
          {
            "en": "That points back to what has just been said of Him. At-Tabari: He whose attributes these are is my Lord, not the gods you call upon besides Him, which have no power over anything. Al-Qurtubi: Allah, who gives life to the dead and judges between those who differ, He is my Lord. So he gathers 42:9 and the opening of this verse into a single description. Al-Muyassar widens the last word: my Lord and your Lord. The sentence then runs on into 42:11, where the reflection on that verse takes it up.",
            "bn": "'তিনিই' বলতে বোঝানো হচ্ছে তাঁকে, যাঁর পরিচয় এইমাত্র দেওয়া হলো। তাবারী বলেন, এসব গুণ যাঁর, তিনিই আমার রব; তোমরা তাঁকে ছেড়ে যে উপাস্যদের ডাকো তারা নয়, তাদের কোনো কিছুর ক্ষমতা নেই। কুরতুবী বলেন, যে আল্লাহ মৃতকে জীবন দেন আর মতভেদকারীদের মধ্যে বিচার করেন, তিনিই আমার রব। এভাবে ৪২:৯ আর এই আয়াতের শুরুটা তিনি এক পরিচয়ে গেঁথে দেন। মুয়াসসার শেষ শব্দটিকে আরও বড় করে: আমার রব ও তোমাদের রব। বাক্যটি এরপর গড়িয়ে যায় ৪২:১১ আয়াতে, সেখানকার চিন্তায় তার আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Relied On, Returned To",
          "bn": "ভরসা তাঁর উপর, ফেরাও তাঁর দিকে"
        },
        "p": [
          {
            "en": "'Alayhi tawakkaltu: upon Him I have relied. At-Tabari spreads the phrase over a whole life: on Him I have relied in my affairs, to Him I have handed over my means, and in Him I have put my confidence. Al-Qurtubi gives a single word for it, I have depended. As-Sa'di places the reliance in the heart and says what it is for: to bring what benefits and to keep off what harms, while being sure that Allah will help with it. Al-Muyassar adds the limit, on Him alone.",
            "bn": "আলাইহি তাওয়াক্কালতু: তাঁর উপরই ভরসা করেছি। তাবারী কথাটা গোটা জীবনের উপর ছড়িয়ে দেন: আমার সব কাজে তাঁর উপর ভরসা করেছি, আমার উপায়-উপকরণ তাঁর হাতে সঁপে দিয়েছি, আস্থা রেখেছি তাঁরই উপর। কুরতুবী এক শব্দে বলেন, নির্ভর করেছি। সা'দীর কাছে এই ভরসার জায়গা অন্তর। কিসের জন্য, তাও তিনি বলেন: যা উপকারী তা পেতে, যা ক্ষতিকর তা ঠেকাতে, আর আল্লাহ এতে সাহায্য করবেন এই আস্থা নিয়ে। মুয়াসসার সীমাটা টেনে দেয়: একমাত্র তাঁরই উপর।"
          },
          {
            "en": "Wa ilayhi unib: and to Him I turn back. Al-Qurtubi explains it as I return, and Ibn Kathir as I return in all matters. At-Tabari hears two things in it: I return to Him in my affairs, and I repent of my sins. As-Sa'di describes the whole person turning, with heart and body, towards Him and towards obeying and worshipping Him. Heard after a dispute, at-Tabari's second meaning is worth keeping. Someone may be right about the question and still have words to repent of.",
            "bn": "ওয়া ইলাইহি উনীব: আর তাঁর দিকেই ফিরি। কুরতুবীর ব্যাখ্যা, আমি ফিরে যাই। ইবন কাসীরের ব্যাখ্যা, সব ব্যাপারে ফিরে যাই। তাবারী এতে দুটি কথা শোনেন: আমার সব কাজে তাঁর কাছে ফিরি, আর আমার গুনাহ থেকে তওবা করি। সা'দী আঁকেন পুরো মানুষটার ফেরার ছবি, অন্তর ও শরীর দুটো নিয়েই, আল্লাহর দিকে, তাঁর আনুগত্য ও ইবাদতের দিকে। বিবাদের পরে শুনলে তাবারীর দ্বিতীয় অর্থটা মনে রাখার মতো। আসল প্রশ্নে কেউ সঠিক হতে পারে, তবু তার মুখের কিছু কথার জন্য তওবা বাকি থাকতে পারে।"
          },
          {
            "en": "As-Sa'di calls these two foundations and says that Allah often mentions them in His Book. Through both together a servant becomes complete, and by missing both, or either, that completeness is lost. He cites 1:5, You alone we worship and You alone we ask for help, and the words worship Him and rely on Him, which stand in 11:123. Shu'ayb (AS) closes his answer to his people with the same two phrases in 11:88, and the reflection on that verse tells how they were understood there.",
            "bn": "সা'দী এ দুটিকে বলেন দুই মূলভিত্তি, আল্লাহ তাঁর কিতাবে যেগুলোর কথা বারবার বলেন। দুটো একসঙ্গে থাকলে বান্দা পূর্ণতা পায়। দুটোই হারালে, কিংবা একটি হারালেও, সেই পূর্ণতা হাতছাড়া হয়। তিনি আনেন ১:৫, আমরা কেবল আপনারই ইবাদত করি, কেবল আপনারই সাহায্য চাই। আরও আনেন 'তাঁর ইবাদত করো, তাঁর উপর ভরসা করো', যা আছে ১১:১২৩ আয়াতে। শুআইব (আঃ) নিজের জাতিকে দেওয়া জবাব শেষ করেছিলেন ঠিক এই দুই কথায়, ১১:৮৮ আয়াতে। সেখানে এর অর্থ কীভাবে বোঝা হয়েছে, তা ওই আয়াতের চিন্তায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence to Brand Opponents",
          "bn": "প্রতিপক্ষকে দাগানোর অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse sends a dispute to Allah; it does not hand His authority to whoever quotes it first. It gives no one leave to brand an opponent, or to call a personal opinion the ruling of Allah. Where the commentators speak of idolaters and of those who opposed the believers, they describe the people that call was addressed to, and the verse licenses nothing against any living person or community. To say its ruling belongs to Allah is to step down from the bench, and that includes me.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত বিরোধকে আল্লাহর কাছে পাঠায়। যে আগে আয়াতটা শোনাতে পারল, আল্লাহর কর্তৃত্ব তার হাতে তুলে দেয় না। প্রতিপক্ষের গায়ে তকমা সেঁটে দেওয়ার, কিংবা নিজের মতকে আল্লাহর ফয়সালা বলে চালানোর অনুমতি এখানে কারও নেই। তাফসীরকারেরা যেখানে মুশরিকদের কথা বা মুমিনদের বিরোধীদের কথা বলেন, সেখানে তাঁরা সেই আহ্বান যাদের প্রতি ছিল তাদের বর্ণনা দেন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ফয়সালা আল্লাহর, এ কথা বলা মানে বিচারকের আসন থেকে নেমে আসা, আর সেই নামার দলে আমিও আছি।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse or reports an occasion for its revelation, so none is given. Its own order is lesson enough: first the dispute, then the ruling, then trust and return. When the next disagreement comes, ask what Allah and His Messenger ﷺ have said about it, and ask someone who knows if you do not. Say what you have learnt, gently. Then leave the rest with Him, on whom you rely, and turn back to Him yourself.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে হাদীস জুড়ে দেয়নি, নাযিলের কোনো বিশেষ উপলক্ষও জানায়নি। তাই এখানেও তা দেওয়া হলো না। আয়াতের নিজের বিন্যাসই যথেষ্ট শিক্ষা: আগে বিরোধ, তারপর ফয়সালা, তারপর ভরসা ও ফেরা। সামনে আবার যখন মতভেদ হবে, খোঁজ নিন আল্লাহ ও তাঁর রাসূল ﷺ এ বিষয়ে কী বলেছেন। নিজে না জানলে যিনি জানেন তাঁকে জিজ্ঞেস করুন। যা জানলেন, নরম গলায় বলুন। বাকিটা ছেড়ে দিন তাঁর হাতে, যাঁর উপর আপনার ভরসা, আর নিজেও তাঁর দিকেই ফিরুন।"
          }
        ]
      }
    ]
  },
  "42:11": {
    "sections": [
      {
        "h": {
          "en": "Running On From 'My Lord'",
          "bn": "আগের কথার রেশ ধরে"
        },
        "p": [
          {
            "en": "The verse does not open a fresh sentence of its own. In 42:10 the Prophet ﷺ is told to say: that is Allah, my Lord; upon Him I have relied, and to Him I turn back. Then comes fatiru as-samawati wa-l-ard, Originator of the heavens and the earth, and the description simply runs on. Al-Qurtubi sets out how the word may be read: nominative, as a description of the name Allah or with an implied 'He is'; accusative, as a call addressed to Him; or genitive, standing in for the pronoun in 'alayhi, upon Him.",
            "bn": "আয়াতটি নিজে থেকে নতুন কোনো বাক্য শুরু করে না। ৪২:১০ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: তিনিই আল্লাহ, আমার রব, তাঁর উপরই আমি ভরসা করেছি, তাঁর দিকেই ফিরে যাই। তারপর আসে ফাতিরুস সামাওয়াতি ওয়াল আরদ, আসমান ও জমিনের স্রষ্টা। পরিচয়টা যেন আগের কথার রেশ ধরেই এগিয়ে চলে। শব্দটি কীভাবে পড়া যায়, কুরতুবী তা গুছিয়ে বলেন। পেশ দিয়ে পড়লে এটি আল্লাহ নামের বিশেষণ, অথবা আগে 'তিনি' শব্দটি উহ্য। যবর দিয়ে পড়লে তাঁকে সম্বোধন করে ডাকা। আর যের দিয়ে পড়লে এটি 'আলাইহি', অর্থাৎ 'তাঁর উপর', কথাটির সর্বনামের স্থলাভিষিক্ত।"
          },
          {
            "en": "What does fatir mean here? At-Tabari answers with a single word, creator, and specifies the seven heavens and the earth; he supports the gloss with as-Suddi, who said the same: creator. Ibn Kathir widens it slightly: the creator of both and of whatever lies between them. Al-Qurtubi pairs two terms, the originator and the creator. Al-Muyassar and as-Sa'di both add the manner of it: He created them by His power, His will and His wisdom.",
            "bn": "এখানে ফাতির মানে কী? তাবারী একটি শব্দে উত্তর দেন: স্রষ্টা। সঙ্গে স্পষ্ট করে দেন, সাতটি আসমান ও জমিনের স্রষ্টা। নিজের ব্যাখ্যার পক্ষে তিনি সুদ্দীর কথা আনেন, তিনিও বলেছেন: স্রষ্টা। ইবন কাসীর পরিধিটা একটু বাড়ান: এ দুটির এবং এ দুয়ের মাঝে যা কিছু আছে, সবকিছুর স্রষ্টা। কুরতুবী দুটি শব্দ পাশাপাশি রাখেন, নতুন করে অস্তিত্বে আনয়নকারী এবং স্রষ্টা। মুয়াসসার ও সা'দী দুজনেই জুড়ে দেন কীভাবে: তিনি এগুলো সৃষ্টি করেছেন নিজের কুদরত, ইচ্ছা ও হিকমত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Yourselves, Mates",
          "bn": "নিজেদের জাত থেকে জোড়া"
        },
        "p": [
          {
            "en": "Ja'ala lakum min anfusikum azwajan: He made for you, from yourselves, mates. Ibn Kathir reads from yourselves as of your own kind and form, and calls it a favour and a kindness: He made your kind male and female. Al-Baghawi says spouses from your like. At-Tabari gives a different reason for the wording: it says from yourselves because Hawwa was created from the rib of Adam (AS), so she is from the men. Al-Qurtubi gives that reason too, and al-Baghawi records it under the words it is said.",
            "bn": "জাআলা লাকুম মিন আনফুসিকুম আযওয়াজা: তিনি তোমাদের জন্য তোমাদের মধ্য থেকেই জোড়া বানিয়েছেন। ইবন কাসীরের মতে 'তোমাদের মধ্য থেকে' মানে তোমাদের জাত ও গড়ন থেকে। তিনি একে বলেন অনুগ্রহ ও দয়া: তোমাদের জাতকে তিনি নর ও নারী করে বানিয়েছেন। বাগাভী বলেন, তোমাদেরই মতো সৃষ্টি থেকে জীবনসঙ্গী। শব্দচয়নের আরেক কারণ দেখান তাবারী। 'তোমাদের মধ্য থেকে' বলা হয়েছে, কারণ হাওয়াকে আদম (আঃ)-এর পাঁজর থেকে সৃষ্টি করা হয়েছিল, তাই তিনি পুরুষদেরই অংশ। কুরতুবীও এ কারণ উল্লেখ করেন, আর বাগাভী তা আনেন 'বলা হয়' কথাটি জুড়ে দিয়ে।"
          },
          {
            "en": "As-Sa'di and al-Muyassar name the purpose in words that also stand in 30:21: that you may find rest in them. As-Sa'di adds two more: that offspring may spread from you, and that you may gain whatever benefit comes of it. Then wa-mina l-an'ami azwajan, and of the cattle, mates. Ibn Kathir and al-Qurtubi both count them as the eight pairs, and al-Qurtubi points to Surat al-An'am, where they are named. At-Tabari spells them out: of sheep two, of goats two, of camels two, of cattle two, male and female.",
            "bn": "সা'দী ও মুয়াসসার উদ্দেশ্যটা বলেন সেই শব্দে, যা ৩০:২১ আয়াতেও আছে: যাতে তোমরা তাদের কাছে প্রশান্তি পাও। সা'দী আরও দুটি কথা যোগ করেন। যাতে তোমাদের থেকে বংশধারা ছড়িয়ে পড়ে, আর এ থেকে যত উপকার আসার, তা তোমরা পাও। তারপর ওয়া মিনাল আনআমি আযওয়াজা: আর গবাদি পশুর মধ্যেও জোড়া। ইবন কাসীর ও কুরতুবী দুজনেই এগুলোকে আটটি জোড়া বলে গোনেন। কুরতুবী সূরা আনআমের দিকে ইঙ্গিত করেন, যেখানে এদের নাম এসেছে। তাবারী এক এক করে বলেন: ভেড়ার দুটি, ছাগলের দুটি, উটের দুটি, গরুর দুটি, নর ও মাদি।"
          }
        ]
      },
      {
        "h": {
          "en": "Multiplied, or Kept Alive",
          "bn": "বংশবৃদ্ধি, নাকি জীবিকা"
        },
        "p": [
          {
            "en": "Yadhra'ukum fihi is the hardest phrase in the verse, and at-Tabari reports a real disagreement over it. Some said it means He creates you in it. Mujahid, in more than one chain, glossed it as offspring after offspring, of people and of cattle; as-Suddi said, He creates you; Mansur said the same. Others said it means He gives you a living in it. At-Tabari has this from Ibn Abbas (RA): He makes for you in it a livelihood by which you live. Qatadah, in two chains, said: He sustains you in it.",
            "bn": "ইয়াযরাউকুম ফীহি আয়াতের সবচেয়ে কঠিন অংশ, আর এর অর্থ নিয়ে তাবারী সত্যিকারের এক মতভেদ উল্লেখ করেন। একদল বলেছেন, এর মানে: তিনি তাতে তোমাদের সৃষ্টি করেন। মুজাহিদ একাধিক সনদে এর ব্যাখ্যা দিয়েছেন: মানুষ ও পশুর বংশের পর বংশ। সুদ্দী বলেছেন: তিনি তোমাদের সৃষ্টি করেন। মানসূরও একই কথা বলেছেন। অন্যদল বলেছেন, এর মানে: তিনি তাতে তোমাদের জীবিকা দেন। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন: তিনি তাতে তোমাদের জন্য এমন জীবিকার ব্যবস্থা করেন, যা দিয়ে তোমরা বেঁচে থাকো। কাতাদা দুটি সনদে বলেছেন: তিনি তাতে তোমাদের বাঁচিয়ে রাখেন।"
          },
          {
            "en": "At-Tabari does not so much pick a side as close the gap. The two sayings differ in wording, he writes, yet both can be turned towards one meaning: whoever said He sustains you in it meant that He gives you life by your living, just as He gives life to what was not yet created by forming it and breathing the spirit into it until it lives. His own gloss holds both halves of the verse together: He creates you among the spouses He made for you, and sustains you among the cattle He made for you.",
            "bn": "তাবারী কোনো এক পক্ষ বেছে নেওয়ার চেয়ে বরং দুই মতের ফারাক মিটিয়ে দেন। তিনি লেখেন, কথা দুটির শব্দ আলাদা হলেও দুটোকেই একই অর্থের দিকে ফেরানো যায়। যিনি বলেছেন 'তাতে তোমাদের বাঁচিয়ে রাখেন', তিনি বোঝাতে চেয়েছেন, জীবিকা দিয়ে তিনি তোমাদের জীবন দেন। ঠিক যেমন যা এখনো সৃষ্টি হয়নি, তাকে গড়ে তুলে, তাতে রূহ ফুঁকে দিয়ে জীবন্ত করেন। তাবারীর নিজের ব্যাখ্যায় আয়াতের দুই অংশ একসঙ্গে ধরা থাকে। তোমাদের জন্য বানানো জীবনসঙ্গীদের মধ্য দিয়ে তিনি তোমাদের সৃষ্টি করেন, আর তোমাদের জন্য বানানো পশুর মধ্য দিয়ে তোমাদের জীবিকা দেন।"
          },
          {
            "en": "The other commentators lean towards increase. As-Sa'di: He spreads you and multiplies you, and multiplies your livestock, because He made mates for you from yourselves and from the cattle. Al-Muyassar: He multiplies you by it, through procreation. Ibn Kathir: He creates you in that manner of creation and does not cease to, male and female, creation after creation, generation after generation, offspring after offspring, of people and of cattle. That last phrase is Mujahid's, as at-Tabari reports it.",
            "bn": "বাকি তাফসীরকারেরা বংশবৃদ্ধির দিকেই ঝোঁকেন। সা'দী বলেন: তিনি তোমাদের ছড়িয়ে দেন, তোমাদের সংখ্যা বাড়ান, তোমাদের পশুর সংখ্যাও বাড়ান, কারণ তিনি তোমাদের নিজেদের মধ্য থেকে আর পশুর মধ্য থেকে জোড়া বানিয়েছেন। মুয়াসসার বলে: বংশবিস্তারের মাধ্যমে তিনি তোমাদের সংখ্যা বাড়ান। ইবন কাসীর বলেন: সৃষ্টির এই ধারায় তিনি তোমাদের সৃষ্টি করেন, আর থামেন না। নর ও নারী, সৃষ্টির পর সৃষ্টি, প্রজন্মের পর প্রজন্ম, মানুষ ও পশুর বংশের পর বংশ। শেষ কথাটি মুজাহিদের, তাবারী যেমন বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'In It' Points To",
          "bn": "'তাতে' কিসের দিকে ইঙ্গিত"
        },
        "p": [
          {
            "en": "The little word fihi, in it, raises its own question: in what? Al-Baghawi lines up the answers. In the womb; or, it is said, in the belly; or, it is said, in this manner of being created. Then a different handling of the preposition: it is said that fi here carries the sense of bi, so that He multiplies you by it. And one more: it is said to mean He multiplies you through pairing.",
            "bn": "ছোট্ট শব্দ ফীহি, অর্থাৎ 'তাতে', নিজেই এক প্রশ্ন তোলে: কিসের মধ্যে? বাগাভী উত্তরগুলো সারি বেঁধে সাজান। গর্ভাশয়ে। অথবা, বলা হয়, পেটে। অথবা, বলা হয়, সৃষ্টির এই ধরনে। তারপর অব্যয়টিকে অন্যভাবে দেখা: বলা হয়, এখানে 'ফী' এসেছে 'বি' অর্থে, অর্থাৎ এর দ্বারা তিনি তোমাদের বাড়ান। আরও একটি মত: বলা হয়, এর মানে জোড়া বাঁধার মাধ্যমে তিনি তোমাদের সংখ্যা বাড়ান।"
          },
          {
            "en": "Al-Qurtubi names grammarians behind the options. Al-Farra' and Ibn Kaysan held that fihi means bihi, by it, and az-Zajjaj glossed the phrase as He multiplies you by it, by making you pairs, that is, spouses, since they are the cause of offspring. Another view refers the pronoun to the making implied by the verb ja'ala. Ibn Qutaybah said: in the spouse, that is, He creates you in the wombs of females. Al-Qurtubi's report then judges in the womb unlikely, since the word for womb is feminine and has not been mentioned.",
            "bn": "এসব মতের পেছনে কোন কোন ব্যাকরণবিদ, কুরতুবী তাঁদের নাম বলেন। ফাররা ও ইবন কাইসানের মতে ফীহি মানে বিহি, অর্থাৎ এর দ্বারা। যাজ্জাজ বাক্যটির ব্যাখ্যা দেন এভাবে: এর দ্বারা তিনি তোমাদের বাড়ান, তোমাদের জোড়া বানিয়ে, অর্থাৎ জীবনসঙ্গী দিয়ে, কারণ তারাই বংশধারার উপলক্ষ। আরেক মতে সর্বনামটি ফিরেছে 'জাআলা' ক্রিয়ায় নিহিত 'বানানো'র দিকে। ইবন কুতাইবা বলেছেন: জীবনসঙ্গীর মধ্যে, অর্থাৎ নারীদের গর্ভে তিনি তোমাদের সৃষ্টি করেন। কুরতুবীর বর্ণনায় এরপর 'গর্ভাশয়ে' অর্থটিকে দূরবর্তী বলা হয়েছে, কারণ আরবিতে গর্ভাশয় শব্দটি স্ত্রীলিঙ্গ, আর আগে এর কোনো উল্লেখও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words of Likeness Together",
          "bn": "পাশাপাশি দুই তুলনাসূচক শব্দ"
        },
        "p": [
          {
            "en": "Then laysa ka-mithlihi shay'. Read word by word it says: there is not, like His likeness, anything. Two words of comparison stand side by side, the particle ka, like, and the noun mithl, likeness. The commentaries fetched for this verse all treat one of the two as added for emphasis rather than as a second comparison, and they differ only over which one. At-Tabari sets out both possibilities and states no preference between them; al-Qurtubi and al-Baghawi each record both as well.",
            "bn": "তারপর লাইসা কামিসলিহি শাইউন। শব্দে শব্দে পড়লে দাঁড়ায়: তাঁর সদৃশের মতো কিছুই নেই। এখানে পাশাপাশি দুটি তুলনার শব্দ। একটি অব্যয় 'কা', অর্থাৎ মতো। অন্যটি বিশেষ্য 'মিসল', অর্থাৎ সদৃশ। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সবগুলোই দুটির একটিকে দ্বিতীয় তুলনা হিসেবে নয়, জোর দেওয়ার জন্য বাড়তি শব্দ হিসেবে ধরে। মতভেদ কেবল এ নিয়ে যে বাড়তি কোনটি। তাবারী দুটি সম্ভাবনাই তুলে ধরেন, কোনোটিকে প্রাধান্য দেন না। কুরতুবী ও বাগাভীও দুটোই উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari's first possibility: the meaning is He is not like anything, and mithl was brought in to strengthen the statement. Arabic, he explains, will set two words of one meaning together for emphasis when their forms differ, as the two negatives ma and in are joined in a line he quotes. He cites Aws ibn Hajar: and slain men like the likeness of palm trunks, meaning simply like palm trunks. Al-Baghawi takes the same line, calling mithl a connective, and al-Qurtubi gives it as the view of Tha'lab: nothing is like Him.",
            "bn": "তাবারীর প্রথম সম্ভাবনা: অর্থ হলো, তিনি কোনো কিছুর মতো নন, আর কথাটাকে জোরালো করতে 'মিসল' শব্দটি আনা হয়েছে। তিনি বুঝিয়ে বলেন, আরবিতে একই অর্থের দুটি শব্দের রূপ আলাদা হলে জোর দেওয়ার জন্য তাদের পাশাপাশি বসানো হয়। যেমন তাঁর উদ্ধৃত এক পঙক্তিতে 'মা' আর 'ইন', দুটোই না-বোধক, একসঙ্গে এসেছে। তিনি আওস ইবন হাজারের কবিতা আনেন: 'আর নিহতেরা খেজুর গাছের কাণ্ডের সদৃশের মতো', মানে কেবল খেজুর কাণ্ডের মতো। বাগাভীও এ পথ ধরেন, 'মিসল'-কে বলেন সংযোজক শব্দ। কুরতুবী এটিকে সা'লাবের মত বলে উল্লেখ করেন: তাঁর মতো কিছুই নেই।"
          },
          {
            "en": "Two of them support this reading from another verse. Al-Baghawi and al-Qurtubi both point to 2:137, fa-in amanu bi-mithli ma amantum bihi, so if they believe in the like of what you believe in, where mithl adds emphasis rather than a second thing. Al-Qurtubi adds that in the reading of Ibn Mas'ud (RA) that verse has no mithl at all: if they believe in what you believe in. Al-Baghawi then closes with a gloss from Ibn Abbas (RA) that sets the grammar aside: He has no peer.",
            "bn": "দুজন এ পাঠের পক্ষে আরেক আয়াত থেকে সাক্ষ্য আনেন। বাগাভী ও কুরতুবী দুজনেই ২:১৩৭ আয়াতের দিকে ইঙ্গিত করেন: ফাইন আমানূ বিমিসলি মা আমানতুম বিহি, তোমরা যাতে ঈমান এনেছ, তারা যদি তার মতো কিছুতে ঈমান আনে। সেখানেও 'মিসল' দ্বিতীয় কোনো জিনিস বোঝায় না, শুধু জোর বাড়ায়। কুরতুবী যোগ করেন, ইবন মাসউদ (রাঃ)-এর পাঠে সে আয়াতে 'মিসল' শব্দটিই নেই: তারা যদি তাতে ঈমান আনে, যাতে তোমরা ঈমান এনেছ। এরপর বাগাভী শেষ করেন ইবন আব্বাস (রাঃ)-এর এক ব্যাখ্যা দিয়ে, যা ব্যাকরণের তর্ক পাশে সরিয়ে রাখে: তাঁর কোনো তুলনা নেই।"
          },
          {
            "en": "At-Tabari's second possibility reverses the first: the meaning is nothing is the like of Him, and it is the particle ka that was added, doubling the comparison for emphasis. His witness is a line of rajaz, wa-saliyatin ka-kama yu'thafin, in which ka is set upon ka. Al-Qurtubi quotes the same line for the same reading, and al-Baghawi gives it in a sentence: the ka is a connective, so nothing is His like.",
            "bn": "তাবারীর দ্বিতীয় সম্ভাবনা প্রথমটির উল্টো: অর্থ হলো, কোনো কিছুই তাঁর সদৃশ নয়, আর বাড়তি এসেছে অব্যয় 'কা', জোর দেওয়ার জন্য তুলনাকে দ্বিগুণ করে। এর সাক্ষ্য হিসেবে তিনি রাজায ছন্দের একটি পঙক্তি আনেন, ওয়া সালিয়াতিন কাকামা ইউসাফাইন, যেখানে 'কা'-এর উপর আরেকটি 'কা' বসেছে। কুরতুবী একই পাঠের পক্ষে একই পঙক্তি উদ্ধৃত করেন। বাগাভী এক বাক্যে বলেন: 'কা' এখানে সংযোজক, তাই তাঁর সদৃশ কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Unlike Him, Yet Hearing, Seeing",
          "bn": "অতুলনীয়, তবু শোনেন ও দেখেন"
        },
        "p": [
          {
            "en": "What does nothing is like Him cover? Ibn Kathir ties it to what came just before: nothing is like the Creator of all the pairs, for He is the Single, as-Samad, who has no equal. As-Sa'di and al-Muyassar give the scope in almost the same words: nothing of His creation resembles Him or is like Him, not in His essence, His names, His attributes or His acts, because His names are all beautiful, His attributes are of perfection and greatness, and by His acts He brought great creation into being with no partner.",
            "bn": "'তাঁর মতো কিছুই নেই' কথাটা কতদূর বিস্তৃত? ইবন কাসীর একে জুড়ে দেন ঠিক আগের কথার সঙ্গে: সব জোড়ার যিনি স্রষ্টা, তাঁর মতো কিছুই নেই, কারণ তিনি একক, আস-সামাদ, তাঁর কোনো সমকক্ষ নেই। সা'দী ও মুয়াসসার প্রায় একই ভাষায় এর পরিধি বলেন। তাঁর সৃষ্টির কোনো কিছুই তাঁর সদৃশ নয়, তাঁর মতো নয়, না তাঁর সত্তায়, না নামে, না গুণে, না কাজে। কারণ তাঁর সব নাম সুন্দর, তাঁর গুণাবলি পূর্ণতা ও মহিমার। আর নিজের কাজ দিয়ে তিনি কোনো শরিক ছাড়াই বিশাল সৃষ্টিজগৎ অস্তিত্বে এনেছেন।"
          },
          {
            "en": "As-Sa'di then reads the two halves of the sentence as a pair answering two errors. The verse, he says, is a proof for affirming the attributes and for denying any likeness to creatures: nothing is like Him answers those who liken Allah to His creation, and He is the Hearing, the Seeing answers those who strip Him of His attributes. The ground for the first, in his words, is that He is alone and unique in perfection from every side. These are the commentators' own formulations, given here as theirs; this article takes no side in the later debates of the theologians.",
            "bn": "এরপর সা'দী বাক্যের দুই অংশকে দেখেন এক জোড়া হিসেবে, যা দুটি ভুলের জবাব দেয়। তাঁর মতে আয়াতটি গুণাবলি সাব্যস্ত করার এবং সৃষ্টির সঙ্গে যে কোনো সাদৃশ্য অস্বীকার করার প্রমাণ। 'তাঁর মতো কিছুই নেই' জবাব দেয় তাদের, যারা আল্লাহকে তাঁর সৃষ্টির সঙ্গে তুলনা করে। আর 'তিনি সব শোনেন, সব দেখেন' জবাব দেয় তাদের, যারা তাঁকে তাঁর গুণাবলি থেকে শূন্য করে ফেলে। প্রথমটির কারণ তিনি বলেন এভাবে: পূর্ণতায় তিনি সব দিক থেকে একা ও অনন্য। এগুলো তাফসীরকারদের নিজেদের ভাষ্য, তাঁদের কথা হিসেবেই এখানে রাখা হলো। পরবর্তী কালের ধর্মতাত্ত্বিক বিতর্কে এ লেখা কোনো পক্ষ নেয় না।"
          },
          {
            "en": "Al-Qurtubi states the balance in his own terms. Allah resembles nothing created and is likened to nothing; where the revealed law applies one word to Creator and creature, there is no likeness between them in its real meaning, since the attributes of creatures are bound up with purposes and accidents. He quotes a scholar he calls verifying: tawhid is affirming an essence not likened to other essences and not emptied of attributes. And al-Wasiti: no essence is like His essence, no name like His name, no act like His act, no attribute like His attribute, except in agreement of wording.",
            "bn": "কুরতুবী একই ভারসাম্যের কথা বলেন নিজের ভাষায়। আল্লাহ সৃষ্টির কোনো কিছুর মতো নন, কোনো কিছুর সঙ্গে তাঁর তুলনাও চলে না। শরীয়ত যেখানে একই শব্দ স্রষ্টা ও সৃষ্টি দুজনের বেলায় ব্যবহার করেছে, সেখানে শব্দের প্রকৃত অর্থে দুয়ের মধ্যে কোনো মিল নেই। কারণ সৃষ্টির গুণাবলি উদ্দেশ্য ও আকস্মিক অবস্থা থেকে মুক্ত নয়। তিনি এক গবেষক আলেমের কথা উদ্ধৃত করেন: তাওহীদ হলো এমন এক সত্তাকে সাব্যস্ত করা, যা অন্য সত্তার সদৃশ নয়, আবার গুণাবলিশূন্যও নয়। আর ওয়াসিতীর কথা: তাঁর সত্তার মতো কোনো সত্তা নেই, তাঁর নামের মতো নাম নেই, তাঁর কাজের মতো কাজ নেই, তাঁর গুণের মতো গুণ নেই, শুধু শব্দের মিল ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ant on the Rock",
          "bn": "পাথরের উপর পিঁপড়া"
        },
        "p": [
          {
            "en": "At-Tabari reads the closing names as Allah describing Himself as He truly is: the Hearing, of whatever His creatures utter in speech; the Seeing, of their deeds. None of it is hidden from Him and no knowledge of any of it escapes Him; He encompasses all of it and counts its small and its great, so that every soul may be recompensed for what it earned, good or evil. Al-Muyassar says the same briefly: nothing of His creatures' deeds and words is hidden from Him, and He will repay them for it.",
            "bn": "তাবারীর ব্যাখ্যায় শেষের দুটি নাম দিয়ে আল্লাহ নিজের পরিচয় দেন, তিনি যেমন, ঠিক তেমন। তিনি সামী', তাঁর সৃষ্টি মুখে যা বলে সব শোনেন। তিনি বাসীর, তাদের সব কাজ দেখেন। এর কিছুই তাঁর কাছে গোপন নয়, কোনো কিছুর জ্ঞান তাঁর নাগাল এড়ায় না। সবকিছু তিনি ঘিরে রেখেছেন, ছোট-বড় সব গুনে রাখছেন, যাতে প্রত্যেককে তার উপার্জনের প্রতিদান দেওয়া হয়, ভালো হোক বা মন্দ। মুয়াসসার একই কথা সংক্ষেপে বলে: তাঁর সৃষ্টির কাজ ও কথার কিছুই তাঁর কাছে গোপন নয়, আর তিনি এর প্রতিদান দেবেন।"
          },
          {
            "en": "As-Sa'di widens both names into pictures. The Hearing hears every voice, across the differences of languages and the many kinds of need. The Seeing sees the creeping of the black ant on the solid rock in the dark night, and sees nourishment running through the limbs of the smallest animals and water running through slender branches. Placed straight after nothing is like Him, these names leave no room to imagine Him distant. The One beyond all comparison is the One from whom not a word or a movement is missed.",
            "bn": "সা'দী দুটি নামকেই ছবির মতো মেলে ধরেন। সামী' সব আওয়াজ শোনেন, ভাষা যত আলাদাই হোক, প্রয়োজন যত রকমই হোক। বাসীর অন্ধকার রাতে শক্ত পাথরের উপর কালো পিঁপড়ার চলা দেখেন। খুব ছোট প্রাণীর অঙ্গে অঙ্গে খাবারের রস ছড়িয়ে পড়া দেখেন, সরু ডালের ভেতর পানি বয়ে চলা দেখেন। 'তাঁর মতো কিছুই নেই' কথাটির ঠিক পরেই এই দুই নাম আসায় তাঁকে দূরের কেউ ভাবার সুযোগ থাকে না। যিনি সব তুলনার ঊর্ধ্বে, তাঁর কাছ থেকে একটি কথা বা একটি নড়াচড়াও হারিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keys Held in the Next Verse",
          "bn": "পরের আয়াতে চাবিকাঠি"
        },
        "p": [
          {
            "en": "Lahu maqalidu as-samawati wa-l-ard, to Him belong the keys of the heavens and the earth, 42:12 continues; He extends provision for whom He wills and restricts it, and He knows all things. Ibn Kathir refers the keys back to his comment on 39:63, whose conclusion is that it is He who controls and governs them, and reads the provision clause as giving plenty to whom He wills and less to whom He wills, wisely and justly. The Originator of 42:11 also apportions what each receives.",
            "bn": "লাহূ মাকালীদুস সামাওয়াতি ওয়াল আরদ, আসমান ও জমিনের চাবিকাঠি তাঁরই, এভাবে ৪২:১২ আয়াত এগিয়ে যায়। যার জন্য ইচ্ছা তিনি রিজিক বাড়িয়ে দেন, যার জন্য ইচ্ছা কমিয়ে দেন, আর তিনি সবকিছু জানেন। চাবিকাঠির ব্যাখ্যায় ইবন কাসীর ৩৯:৬৩ আয়াতে নিজের আলোচনার দিকে ফিরিয়ে দেন। সেখানকার সারকথা: এ দুটিকে তিনিই নিয়ন্ত্রণ ও পরিচালনা করেন। রিজিকের অংশটি তিনি পড়েন এভাবে: যাকে ইচ্ছা প্রচুর দেন, যাকে ইচ্ছা কম দেন, প্রজ্ঞা ও ন্যায়ের সঙ্গে। ৪২:১১ আয়াতের স্রষ্টাই তাহলে সবার ভাগ বণ্টনকারী।"
          },
          {
            "en": "On sources: none of the commentaries fetched for this verse attaches a hadith to it or gives an occasion of revelation, so this article cites neither. The verse can be read in its own order: the Originator, then the gift of mates and herds, then the increase that comes through them, then a sentence saying that nothing in that whole paired world resembles Him, and last two names that bring Him as near as every word a person speaks and every deed a person does.",
            "bn": "উৎস প্রসঙ্গে একটি কথা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়ে না, নাজিলের কোনো প্রেক্ষাপটও বলে না। তাই এ লেখায় দুটির কোনোটিই নেই। আয়াতটিকে তার নিজের ক্রমেই পড়া যায়। প্রথমে স্রষ্টা। তারপর জীবনসঙ্গী আর পশুপালের দান। তারপর তাদের মধ্য দিয়ে আসা বংশবৃদ্ধি। তারপর এক বাক্য: জোড়ায় গড়া এই গোটা জগতের কিছুই তাঁর সদৃশ নয়। আর শেষে দুটি নাম, যা তাঁকে মানুষের প্রতিটি কথা আর প্রতিটি কাজের মতোই কাছে এনে দেয়।"
          }
        ]
      }
    ]
  },
  "42:13": {
    "sections": [
      {
        "h": {
          "en": "A Road Already Cut",
          "bn": "আগেই কেটে রাখা পথ"
        },
        "p": [
          {
            "en": "Shara'a lakum mina-d-din: He has laid down for you, of the religion. Ma'arif al-Qur'an marks a turn: the verses before it spoke of outward blessings, the keys of the heavens and the earth and provision, and this one names the inner, spiritual blessing. As-Sa'di goes further and calls it the greatest favour God has done His servants: that He laid down for them the best of religions, the one He laid down for the choicest of His chosen.",
            "bn": "শারাআ লাকুম মিনাদ দীন: তিনি তোমাদের জন্য দ্বীনের বিধান দিয়েছেন। মাআরিফুল কুরআন এখানে আলোচনার একটা মোড় দেখায়। আগের আয়াতগুলোতে ছিল বাইরের নিয়ামতের কথা: আসমান-জমিনের চাবি আর রিযিক। এই আয়াত বলে ভেতরের, রূহানি নিয়ামতের কথা। সা'দী আরও এগিয়ে বলেন, বান্দাদের প্রতি আল্লাহর সবচেয়ে বড় অনুগ্রহ এটাই: তিনি তাদের জন্য সেরা দ্বীন নির্ধারণ করেছেন। এ সেই দ্বীন, যা তিনি দিয়েছিলেন তাঁর বাছাই করা বান্দাদের মধ্যেও সেরাদের।"
          },
          {
            "en": "The verb is a road word. Al-Qurtubi glosses shara'a as: He opened a way, made it plain and showed its paths. He then lays out the family of the root. Ash-shari' is the main road, and a house is called shari' when it stands on a through road. Al-Baghawi keeps it short: He made clear and set down for you. On this reading, the religion reaches its hearers as a way already cut, not a riddle each of them must work out alone.",
            "bn": "ক্রিয়াটার সঙ্গে পথের সম্পর্ক। কুরতুবী শারাআর অর্থ বলেন: পথ খুলে দিয়েছেন, তা স্পষ্ট করেছেন, তার রাস্তাগুলো দেখিয়ে দিয়েছেন। তারপর তিনি একই ধাতুর অন্য শব্দগুলো দেখান। আশ-শারি' মানে বড় রাস্তা। যে বাড়ি চলাচলের খোলা রাস্তার ধারে, তাকেও শারি' বলা হয়। বাগাভী অল্প কথায় বলেন: তোমাদের জন্য স্পষ্ট করেছেন ও নির্ধারণ করে দিয়েছেন। এই পাঠে দ্বীন শ্রোতার কাছে আসে আগে থেকে কেটে রাখা পথ হয়ে। প্রত্যেককে একা একা ধাঁধার সমাধান খুঁজতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The First, the Last, Between",
          "bn": "প্রথম, শেষ আর মাঝের তিনজন"
        },
        "p": [
          {
            "en": "Five are named. Ibn Kathir reads the line in order: Nuh, the first messenger after Adam; the Prophet ﷺ, the last of them; and between them, of the ulu-l-'azm, the messengers of resolve, Ibrahim, Musa and 'Isa son of Maryam. He notes that the same five are gathered in 33:7, where God took a covenant from the prophets. The Muyassar also calls these five the ulu-l-'azm, adding \"according to the well-known view\". Al-Qurtubi gives another reason they are singled out: they were the bearers of law-codes.",
            "bn": "নাম এসেছে পাঁচজনের। ইবন কাসীর সারিটা পড়েন ক্রম ধরে। নূহ (আঃ), আদম (আঃ)-এর পর প্রথম রাসূল। নবী ﷺ, রাসূলদের মধ্যে সর্বশেষ। আর এ দুইয়ের মাঝে উলুল আযম, অর্থাৎ দৃঢ়সংকল্প রাসূলদের তিনজন: ইবরাহীম, মূসা আর মারইয়াম-পুত্র ঈসা (আঃ)। তিনি দেখান, এই পাঁচজনই একসঙ্গে এসেছেন ৩৩:৭ আয়াতে, যেখানে আল্লাহ নবীদের কাছ থেকে অঙ্গীকার নিয়েছিলেন। মুয়াসসারও এই পাঁচজনকে উলুল আযম বলে, সঙ্গে যোগ করে: প্রসিদ্ধ মত অনুযায়ী। কুরতুবী তাঁদের আলাদা করে উল্লেখের আরেকটি কারণ দেন: তাঁরা ছিলেন শরীয়তের ধারক।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the order itself. Nuh comes first and the Prophet ﷺ last. Ibrahim stands in the middle as the father of prophets, accepted as a prophet even by the Arabs in their unbelief. Musa and 'Isa follow because their followers were present while the Qur'an was coming down. In 33:7 the Prophet ﷺ is named before Nuh, and Ma'arif offers, with a careful perhaps, that this points to his being first in the original allotment of prophethood though last to be sent.",
            "bn": "মাআরিফুল কুরআন ক্রমটাকেই পড়ে দেখে। প্রথমে নূহ (আঃ), শেষে নবী ﷺ। মাঝখানে ইবরাহীম (আঃ), কারণ তিনি নবীদের পিতা। আরবরা কুফর আর শিরকে থেকেও তাঁকে নবী বলে মানত। তারপর মূসা ও ঈসা (আঃ), কারণ কুরআন নাজিলের সময় তাঁদের অনুসারীরাই সামনে উপস্থিত ছিল। ৩৩:৭ আয়াতে নবী ﷺ-এর নাম এসেছে নূহ (আঃ)-এর আগে। মাআরিফ সাবধানে 'হয়তো' বলে একটা ব্যাখ্যা দেয়: পাঠানো হয়েছে সবার শেষে, কিন্তু নবুওয়াতের আদি বণ্টনে তিনি সবার আগে।"
          },
          {
            "en": "Why does the line begin with Nuh and not with Adam? Al-Qurtubi quotes Ibn al-'Arabi, who cites the long intercession hadith in which people come to Nuh and call him the first messenger to the people of the earth; the wording stands in Sahih al-Bukhari (4712). Adam, he says, was the first prophet, but no duties were imposed on him and no prohibitions laid down. Nuh was sent with the prohibition of mothers, daughters and sisters in marriage, and with duties. Ma'arif adds that open unbelief first had to be faced in Nuh's time.",
            "bn": "সারিটা আদম (আঃ) দিয়ে শুরু না হয়ে নূহ (আঃ) দিয়ে কেন? কুরতুবী ইবনুল আরাবীর বক্তব্য উদ্ধৃত করেন। তিনি শাফাআতের দীর্ঘ হাদিসের উল্লেখ করেন, যেখানে মানুষ নূহ (আঃ)-এর কাছে এসে তাঁকে বলে পৃথিবীবাসীর কাছে পাঠানো প্রথম রাসূল। সে কথা সহীহ বুখারীতে (৪৭১২) আছে। ইবনুল আরাবী বলেন, আদম (আঃ) প্রথম নবী ঠিকই, কিন্তু তাঁর উপর কোনো ফরজ চাপানো হয়নি, কোনো হারামও নির্ধারিত হয়নি। নূহ (আঃ)-কে পাঠানো হয় মা, মেয়ে ও বোনকে বিয়ে করা হারাম করে, আর তাঁর উপর দায়িত্বও দেওয়া হয়। মাআরিফ যোগ করে, প্রকাশ্য কুফরের মোকাবিলা প্রথম করতে হয়েছিল নূহ (আঃ)-এর যুগে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Core, Many Law-Codes",
          "bn": "মূল এক, শরীয়ত ভিন্ন"
        },
        "p": [
          {
            "en": "What, then, is the religion the five share? Ibn Kathir answers in one line: the worship of God alone, with no partner, and he cites 21:25, where every messenger before the Prophet ﷺ was told that there is no god but God. Their laws and ways may differ, he adds, and cites 5:48: to each of you We have appointed a law and a way. Al-Qurtubi draws the same boundary. The shared religion is tawhid, obedience to God, and faith in His messengers, His books and the Day of Recompense.",
            "bn": "তাহলে পাঁচজনের অভিন্ন দ্বীনটা কী? ইবন কাসীর এক কথায় উত্তর দেন: শরিকহীনভাবে এক আল্লাহর ইবাদত। দলিল হিসেবে আনেন ২১:২৫, যেখানে নবী ﷺ-এর আগের প্রত্যেক রাসূলকে জানানো হয়েছিল, আল্লাহ ছাড়া কোনো ইলাহ নেই। তিনি যোগ করেন, তাঁদের বিধান আর পথ আলাদা হতে পারে, আর উদ্ধৃত করেন ৫:৪৮: তোমাদের প্রত্যেকের জন্য আমি একটি বিধান ও একটি পথ নির্ধারণ করেছি। কুরতুবীও একই সীমারেখা টানেন। অভিন্ন দ্বীন হলো তাওহিদ, আল্লাহর আনুগত্য, আর তাঁর রাসূল, তাঁর কিতাব ও প্রতিদান দিবসের প্রতি ঈমান।"
          },
          {
            "en": "Al-Qurtubi says the verse does not mean the law-codes, which serve the welfare of each nation as its conditions require and so differ, and he too cites 5:48. He then quotes Ibn al-'Arabi's longer list of what never changed on the tongues of the prophets: tawhid, prayer, zakat, fasting and pilgrimage; truthfulness, keeping one's word, returning trusts and joining ties of kinship; and the prohibition of unbelief, killing, fornication, harm to people in any form and cruelty to animals. Beyond that, he says, the laws differed as wisdom required.",
            "bn": "কুরতুবী বলেন, এখানে শরীয়তগুলো বোঝানো হয়নি। ওগুলো প্রত্যেক জাতির অবস্থা অনুযায়ী তার কল্যাণের ব্যবস্থা, তাই সেগুলো ভিন্ন ভিন্ন। তিনিও ৫:৪৮ উদ্ধৃত করেন। তারপর ইবনুল আরাবীর একটা দীর্ঘ তালিকা আনেন, যা নবীদের মুখে কখনো বদলায়নি। তাওহিদ, নামাজ, যাকাত, রোজা আর হজ। সত্যবাদিতা, ওয়াদা রক্ষা, আমানত আদায় আর আত্মীয়তার বন্ধন জোড়া। আর কুফর, খুন, যিনা, যেকোনোভাবে মানুষকে কষ্ট দেওয়া ও প্রাণীর প্রতি জুলুম হারাম। এর বাইরে, তিনি বলেন, হিকমতের দাবি অনুযায়ী বিধান ভিন্ন হয়েছে।"
          },
          {
            "en": "At-Tabari gathers the early voices. Mujahid: what He enjoined on you and on His prophets, all one religion. As-Suddi: it is the religion as a whole. Qatada: Nuh was sent with a law that made the lawful lawful and the forbidden forbidden. Al-Qurtubi and al-Baghawi add another line from Mujahid: every prophet was charged with prayer, zakat and acknowledging obedience to God. At-Tabari also reports, from Ibn 'Abbas, a terse answer: enough for you is what you have been told.",
            "bn": "তাবারী পূর্বসূরিদের বক্তব্য জড়ো করেন। মুজাহিদ বলেন: তোমাকে আর তাঁর নবীদের যা নির্দেশ দিয়েছেন, সবই এক দ্বীন। সুদ্দী বলেন: এটা পুরো দ্বীন। কাতাদা বলেন: নূহ (আঃ)-কে পাঠানো হয়েছিল এমন শরীয়ত দিয়ে, যা হালালকে হালাল আর হারামকে হারাম করে। কুরতুবী ও বাগাভী মুজাহিদের আরেকটি কথা আনেন: প্রত্যেক নবীকে নামাজ, যাকাত আর আল্লাহর আনুগত্য স্বীকারের নির্দেশ দেওয়া হয়েছিল। তাবারী ইবন আব্বাস (রাঃ) থেকে একটা ছোট্ট জবাবও আনেন: তোমাকে যা বলা হয়েছে, সেটুকুই তোমার জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers by Different Mothers",
          "bn": "এক পিতা, ভিন্ন মা"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a hadith to this verse in a short form: we, the company of prophets, are awlad 'allat, sons of one father by different mothers; our religion is one. The fuller wording is in Sahih al-Bukhari (3443), from Abu Hurayra, that the Messenger of God ﷺ said: \"Both in this world and in the Hereafter, I am the nearest of all the people to Jesus, the son of Mary. The prophets are paternal brothers; their mothers are different, but their religion is one.\" It stands in al-Bukhari's Sahih, his own collection of sound reports.",
            "bn": "ইবন কাসীর এই আয়াতে একটি হাদিস আনেন সংক্ষিপ্ত আকারে: আমরা নবীরা একই পিতার ভিন্ন ভিন্ন মায়ের সন্তান, আমাদের দ্বীন এক। পূর্ণ শব্দ পাওয়া যায় সহীহ বুখারীতে (৩৪৪৩), আবু হুরায়রা (রাঃ) থেকে। রাসূলুল্লাহ ﷺ বলেছেন: \"দুনিয়া ও আখিরাতে মারইয়াম-পুত্র ঈসার সবচেয়ে নিকটবর্তী মানুষ আমি। নবীরা বৈমাত্রেয় ভাই: তাঁদের মা ভিন্ন ভিন্ন, আর তাঁদের দ্বীন এক।\" হাদিসটি বুখারী তাঁর সহীহ গ্রন্থে এনেছেন, যা তাঁর নিজের বাছাই করা বিশুদ্ধ বর্ণনার সংকলন।"
          },
          {
            "en": "The hadith gives its own image: one father, several mothers. Ibn Kathir draws it into this verse: what the prophets hold in common is the worship of God alone, with no partner, even though their laws and ways differ, and he sets this beside 5:48. The opening clause, the Prophet's ﷺ nearness to 'Isa, returns in the report just before it (3442), also from Abu Hurayra, beside a further line: \"I am the nearest of all the people to the son of Mary, and all the prophets are paternal brothers, and there has been no prophet between me and him.\"",
            "bn": "হাদিসটি নিজেই একটা ছবি দেয়: বাবা এক, মা অনেক। ইবন কাসীর ছবিটাকে আয়াতের সঙ্গে মেলান। নবীদের মধ্যে যা অভিন্ন তা হলো শরিকহীনভাবে এক আল্লাহর ইবাদত, যদিও তাঁদের বিধান আর পথ আলাদা। এর পাশে তিনি ৫:৪৮ রাখেন। হাদিসের শুরুর কথা, ঈসা (আঃ)-এর সঙ্গে নবী ﷺ-এর নৈকট্য, আবার এসেছে ঠিক আগের বর্ণনায় (৩৪৪২), সেটিও আবু হুরায়রা (রাঃ) থেকে, পাশে আরেকটি বাক্যসহ: \"মারইয়াম-পুত্রের সবচেয়ে নিকটবর্তী মানুষ আমি। সব নবী বৈমাত্রেয় ভাই। আর আমার ও তাঁর মাঝে কোনো নবী আসেননি।\""
          }
        ]
      },
      {
        "h": {
          "en": "One Bequest, Spelt Out",
          "bn": "একটিই ওসিয়ত, খুলে বলা"
        },
        "p": [
          {
            "en": "An aqimu-d-dina wa la tatafarraqu fih: that you establish the religion and do not split apart in it. At-Tabari reads it as the content of what was enjoined and weighs three ways of parsing the little word an, all leading him to one conclusion: what all these prophets were charged with was a single bequest, to establish the true religion and not divide in it. Al-Qurtubi adds a fourth parsing, an as a plain particle of explanation.",
            "bn": "আন আকীমুদ দীনা ওয়ালা তাতাফাররাকূ ফীহ: দ্বীন কায়েম করো, আর তাতে বিভক্ত হয়ো না। তাবারী এই অংশটুকুকে সেই নির্দেশের বিষয়বস্তু হিসেবে পড়েন, যার ওসিয়ত করা হয়েছিল। ছোট্ট শব্দ 'আন'-এর তিন রকম ব্যাকরণগত অবস্থান তিনি যাচাই করেন। তিনটিই তাঁকে একই সিদ্ধান্তে পৌঁছে দেয়: এই নবীদের সবাইকে দেওয়া হয়েছিল একটিমাত্র ওসিয়ত, সত্য দ্বীন কায়েম করা আর তাতে বিভক্ত না হওয়া। কুরতুবী চতুর্থ আরেকটি সম্ভাবনা যোগ করেন: 'আন' এখানে শুধু ব্যাখ্যাসূচক অব্যয়।"
          },
          {
            "en": "What does establishing it mean? At-Tabari: act on it as it was laid down and made obligatory, and as-Suddi says simply, act on it. Ibn al-'Arabi, quoted by al-Qurtubi, reads make it standing as keeping it permanent, preserved and settled, without dispute or disturbance; some kept that charge and some broke it, and he cites 48:10, whoever breaks his pledge breaks it against himself. As-Sa'di widens the circle: establish all its laws, roots and branches, in yourselves, and strive to establish it among others.",
            "bn": "কায়েম করা মানে কী? তাবারী বলেন: যেভাবে বিধান দেওয়া হয়েছে আর ফরজ করা হয়েছে, সেভাবে আমল করা। সুদ্দী সংক্ষেপে বলেন: তার উপর আমল করো। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী 'দাঁড় করাও' কথাটিকে পড়েন এভাবে: দ্বীনকে স্থায়ী, সুরক্ষিত আর স্থির রাখো, মতভেদ আর টলমল ছাড়া। কেউ সেই দায়িত্ব পালন করেছে, কেউ ভেঙেছে। এখানে তিনি ৪৮:১০ উদ্ধৃত করেন: যে অঙ্গীকার ভাঙে, সে নিজের ক্ষতির জন্যই ভাঙে। সা'দী পরিধি আরও বাড়ান: দ্বীনের মূল ও শাখা সব বিধান নিজেদের মধ্যে কায়েম করো, আর অন্যদের মধ্যেও কায়েম করতে চেষ্টা চালাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Differing Without Dividing",
          "bn": "মতভেদ আছে, বিভেদ নয়"
        },
        "p": [
          {
            "en": "On wa la tatafarraqu fih the glosses run close together. At-Tabari: do not differ in the religion you were commanded to establish, as the factions before you differed. He adds Qatada's line: learn that division is ruin and the community is security. Ibn Kathir: God enjoined all the prophets to harmony and community and forbade them division and difference. Al-Baghawi: God sent every prophet with establishing the religion, with fellowship and community, and with leaving division and opposition.",
            "bn": "ওয়ালা তাতাফাররাকূ ফীহ নিয়ে ব্যাখ্যাগুলো কাছাকাছি। তাবারী বলেন: যে দ্বীন কায়েমের নির্দেশ পেয়েছ, তাতে মতভেদ কোরো না, যেমন তোমাদের আগের দলগুলো করেছিল। সঙ্গে আনেন কাতাদার কথা: জেনে রাখো, বিভক্তি ধ্বংস, আর জামাআত নিরাপত্তা। ইবন কাসীর বলেন, আল্লাহ সব নবীকে মিলেমিশে জামাআতবদ্ধ থাকার নির্দেশ দিয়েছেন, আর বিভক্তি ও মতবিরোধ থেকে নিষেধ করেছেন। বাগাভী বলেন, আল্লাহ প্রত্যেক নবীকে পাঠিয়েছেন দ্বীন কায়েম, সম্প্রীতি আর জামাআত নিয়ে, আর বিভক্তি ও বিরোধ ত্যাগের নির্দেশ দিয়ে।"
          },
          {
            "en": "Where exactly the line falls, two of the commentators draw differently. As-Sa'di asks for agreement on the roots of the religion and on its branches, and names the danger: that particular questions split you into parties and factions, each hostile to the other, while you agree on the root of your religion. He counts the gatherings the law itself commands, the pilgrimage, the two Eids, the Friday prayer and the five daily prayers among them, as forms of holding together.",
            "bn": "সীমারেখা ঠিক কোথায়, এ নিয়ে দুজন তাফসীরকার ভিন্নভাবে রেখা টানেন। সা'দী চান দ্বীনের মূল ও শাখা, দুই ক্ষেত্রেই ঐক্য। বিপদটার নামও তিনি বলেন: খুঁটিনাটি মাসআলা যেন তোমাদের এমন দলে দলে ভাগ করে না ফেলে, যারা দ্বীনের মূলে একমত থেকেও একে অপরের শত্রু। শরীয়ত নিজে যেসব সমাবেশের নির্দেশ দিয়েছে, যেমন হজ, দুই ঈদ, জুমআ আর পাঁচ ওয়াক্ত নামাজ, সেগুলোকে তিনি একসঙ্গে থাকারই নানা রূপ হিসেবে গণ্য করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an places the prohibition at the shared core. Reading the verse beside 5:48, it says the forbidden dissension concerns the injunctions common to all the prophets. Differences among the leading jurists on secondary questions, where no express text exists or texts appear to pull apart, are not that dissension; they go back to the Companions, and the jurists unanimously count them a blessing. So as-Sa'di aims at hostility over questions, and Ma'arif at dispute over the common core. The verse names no group, and neither does this reading of it.",
            "bn": "মাআরিফুল কুরআন নিষেধাজ্ঞাটাকে রাখে অভিন্ন মূলের জায়গায়। ৫:৪৮ পাশে রেখে সে বলে, নিষিদ্ধ বিরোধ হলো সব নবীর শরীয়তে অভিন্ন বিধানগুলো নিয়ে। শাখাগত মাসআলায় বড় মুজতাহিদদের মতভেদ, যেখানে স্পষ্ট নস নেই কিংবা নসগুলো আপাতদৃষ্টিতে ভিন্ন দিকে যায়, সেটা ওই নিষিদ্ধ বিরোধ নয়। সাহাবীদের যুগ থেকেই তা চলে আসছে, আর ফকীহরা সর্বসম্মতভাবে একে নিয়ামত গণ্য করেন। তাহলে সা'দীর লক্ষ্য মাসআলা নিয়ে শত্রুতা, আর মাআরিফের লক্ষ্য অভিন্ন মূল নিয়ে বিরোধ। আয়াত কোনো দলের নাম নেয় না, এই আলোচনাও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call That Weighed Heavy",
          "bn": "যে আহ্বান ভারী ঠেকেছিল"
        },
        "p": [
          {
            "en": "Kabura 'ala-l-mushrikina ma tad'uhum ilayh: heavy upon the mushrikin is what you call them to. At-Tabari names the audience and the content: heavy upon those of your people, O Muhammad, who associate others with God, is your call to devote worship sincerely to God, to single Him out in divinity and to disown the gods and rivals besides Him. Al-Qurtubi and al-Baghawi: tawhid and the rejection of idols. Qatada, in at-Tabari, says the witness that there is no god but God weighed on them.",
            "bn": "কাবুরা আলাল মুশরিকীনা মা তাদউহুম ইলাইহ: তুমি তাদের যেদিকে ডাকছ, তা মুশরিকদের কাছে ভারী ঠেকে। তাবারী শ্রোতাদের আর ডাকের বিষয় দুটোই চিনিয়ে দেন। হে মুহাম্মাদ, তোমার কওমের যারা আল্লাহর সঙ্গে শরিক করে, তাদের কাছে ভারী ঠেকে তোমার এই ডাক: ইবাদত খাঁটিভাবে আল্লাহর জন্য করো, উলূহিয়্যাতে তাঁকে একক মানো, আর তাঁকে ছাড়া অন্য সব উপাস্য ও সমকক্ষ থেকে সম্পর্ক ছিন্ন করো। কুরতুবী ও বাগাভী বলেন: তাওহিদ আর মূর্তি বর্জন। তাবারীর উদ্ধৃতিতে কাতাদা বলেন, লা ইলাহা ইল্লাল্লাহর সাক্ষ্য তাদের কাছে ভারী লেগেছিল।"
          },
          {
            "en": "Qatada goes on: Iblis and his troops set themselves against it, and God refused anything but to carry it through and make it prevail over whoever opposed it. As-Sa'di says it was hard on them in the extreme, since they were called to devotion to God alone, and cites two verses: 39:45, when God alone is mentioned their hearts shrink, and 38:5, has he made the gods one God? Ma'arif al-Qur'an gives the reason: they followed their desires and had no intention of understanding the truth.",
            "bn": "কাতাদা আরও বলেন: ইবলিস ও তার বাহিনী সেই সাক্ষ্যের বিরুদ্ধে দাঁড়িয়েছিল, কিন্তু আল্লাহ তা চালু রাখা আর বিরোধীদের উপর তাকে বিজয়ী করা ছাড়া আর কিছুতে রাজি হননি। সা'দী বলেন, তাদের কাছে এটা চরম কষ্টকর ছিল, কারণ তাদের ডাকা হচ্ছিল একমাত্র আল্লাহর জন্য ইখলাসের দিকে। তিনি দুটি আয়াত আনেন। ৩৯:৪৫: শুধু আল্লাহর নাম নিলে তাদের অন্তর সংকুচিত হয়ে যায়। আর ৩৮:৫: সে কি সব উপাস্যকে এক ইলাহ বানিয়ে ফেলল? মাআরিফুল কুরআন কারণটা বলে দেয়: তারা প্রবৃত্তির অনুসরণ করত, সত্য বোঝার ইচ্ছাই তাদের ছিল না।"
          },
          {
            "en": "This needs saying plainly. The verse describes how the Prophet's ﷺ own hearers in his time received his call, and at-Tabari reads the mushrikin here as those of his people. It reports their response and licenses nothing against any living person or community. What it leaves the reader is a question turned inward: does the call to God alone weigh on my own heart, and what is that heart leaning on instead?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, নবী ﷺ-এর সময়ে তাঁর নিজের শ্রোতারা তাঁর ডাক কীভাবে গ্রহণ করেছিল। তাবারী এখানে মুশরিক বলতে তাঁর কওমের লোকদেরই বোঝেন। আয়াত তাদের প্রতিক্রিয়ার খবর দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। পাঠকের জন্য যা থাকে তা ভেতরের দিকে ফেরানো এক প্রশ্ন: এক আল্লাহর দিকে ডাক কি আমার নিজের মনেও ভারী লাগে? আর তার বদলে মন কিসের উপর ভর দিয়ে আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen, and the One Who Turns",
          "bn": "বাছাই করা, আর যে ফিরে আসে"
        },
        "p": [
          {
            "en": "Allahu yajtabi ilayhi man yasha': God chooses for Himself whom He wills. Al-Qurtubi defines ijtiba' as choosing, here choosing for tawhid, and the Muyassar says the same. At-Tabari: He selects whom He wills of His creation and takes for His friendship whom He loves. As-Sa'di: He chooses from His creation those He knows to be fit to be chosen, for His message and His friendship.",
            "bn": "আল্লাহু ইয়াজতাবী ইলাইহি মাঁই ইয়াশা: আল্লাহ যাকে ইচ্ছা নিজের জন্য বেছে নেন। কুরতুবী ইজতিবার অর্থ বলেন বাছাই করা, এখানে তাওহিদের জন্য বাছাই। মুয়াসসারও তা-ই বলে। তাবারী বলেন: তিনি তাঁর সৃষ্টির মধ্য থেকে যাকে ইচ্ছা বেছে নেন, আর যাকে ভালোবাসেন তাকে নিজের বন্ধুত্বের জন্য গ্রহণ করেন। সা'দী বলেন: সৃষ্টির মধ্যে যাদের তিনি বাছাইয়ের উপযুক্ত বলে জানেন, তাদেরই তিনি রিসালাত আর নিজের বন্ধুত্বের জন্য বেছে নেন।"
          },
          {
            "en": "Wa yahdi ilayhi man yunib: and He guides to Himself whoever turns back. At-Tabari, from Mujahid: He grants success in obeying Him and following the truth His Prophet brought to whoever comes towards His obedience and returns in repentance from disobeying Him. Al-Qurtubi: He draws out for His religion whoever returns to Him. As-Sa'di calls this turning the cause on the servant's side by which he reaches God's guidance, and counts a good aim joined to effort in seeking guidance among the means that make it easy, citing 5:16.",
            "bn": "ওয়া ইয়াহদী ইলাইহি মাঁই ইউনীব: আর যে ফিরে আসে, তাকে তিনি নিজের দিকে পথ দেখান। তাবারী মুজাহিদ থেকে আনেন: যে তাঁর আনুগত্যের দিকে এগিয়ে আসে আর নাফরমানি থেকে তওবা করে ফেরে, তাকে তিনি আনুগত্যের আর নবীর আনা সত্য অনুসরণের তাওফীক দেন। কুরতুবী বলেন: যে তাঁর দিকে ফেরে, তাকে তিনি নিজের দ্বীনের জন্য বেছে আলাদা করে নেন। সা'দী এই ফিরে আসাকে বলেন বান্দার দিক থেকে সেই উপায়, যা দিয়ে সে আল্লাহর হিদায়াতে পৌঁছায়। নিয়ত ভালো হলে আর হিদায়াত খুঁজতে চেষ্টা থাকলে পথ সহজ হয়, এ কথা বলে তিনি ৫:১৬ আনেন।"
          },
          {
            "en": "How do the two halves meet? Ibn Kathir: He is the One who decrees guidance for those who deserve it and writes misguidance against those who prefer it to the path of right guidance. Ma'arif al-Qur'an sees two ways: God's own selection, which is exceptional and limited, as with prophets and His special friends, citing 38:46; and the general way, in which whoever turns to God, intending to follow His religion, is guided to it. The second way is the one the verse opens to every reader.",
            "bn": "দুই অংশ কীভাবে মেলে? ইবন কাসীর বলেন: হিদায়াতের যোগ্যদের জন্য তিনিই হিদায়াত নির্ধারণ করেন, আর যারা সঠিক পথের বদলে গোমরাহিকে বেছে নেয়, তাদের উপর গোমরাহি লিখে দেন। মাআরিফুল কুরআন দুটি পথ দেখে। একটি আল্লাহর নিজের বাছাই, যা ব্যতিক্রমী ও সীমিত, যেমন নবী আর তাঁর বিশেষ বন্ধুদের ক্ষেত্রে, দলিল ৩৮:৪৬। অন্যটি সাধারণ পথ: যে আল্লাহর দিকে ফেরে আর তাঁর দ্বীন মানার নিয়ত করে, তিনি তাকে সেই দ্বীনের পথ দেখান। এই দ্বিতীয় পথ আয়াতটি প্রত্যেক পাঠকের সামনে খুলে রাখে।"
          }
        ]
      }
    ]
  },
  "42:14": {
    "sections": [
      {
        "h": {
          "en": "Told Not to Split, They Split",
          "bn": "নিষেধের পরেও ভাঙন"
        },
        "p": [
          {
            "en": "Wa-ma tafarraqu: and they did not split. In 42:13 the charge laid on Nuh, Ibrahim, Musa and 'Isa (AS), and revealed to the Prophet ﷺ, ended with wa-la tatafarraqu fih, do not split apart in it, and the reflection on that verse explains it. Now the same verb reports what people did. The thirty Arabic words of 42:14 hold three statements: when and why they split, what has held back the judgement between them, and the state of those who inherited the Book after them.",
            "bn": "ওয়ামা তাফাররাকূ: আর তারা ভাগ হয়নি। ৪২:১৩ আয়াতে নূহ, ইবরাহীম, মূসা ও ঈসা (আঃ)-কে যে দায়িত্ব দেওয়া হয়েছিল, আর যা নবী ﷺ-এর কাছে ওহী করা হয়েছে, তার শেষ কথা ছিল ওয়ালা তাতাফাররাকূ ফীহ, এতে ভাগ হয়ে যেয়ো না। সে আয়াতের আলোচনায় কথাটি খুলে বলা আছে। এখন সেই একই ক্রিয়া জানাচ্ছে, মানুষ আসলে কী করেছে। ৪২:১৪ আয়াতের ত্রিশটি আরবি শব্দে তিনটি কথা আছে: কখন ও কেন তারা ভাগ হলো, কী কারণে তাদের ফয়সালা থেমে আছে, আর তাদের পরে যারা কিতাবের উত্তরাধিকারী হলো তাদের অবস্থা কী।"
          },
          {
            "en": "As-Sa'di hears a caution to Muslims in the order of the two verses. Allah has just commanded them to gather upon their religion and forbidden them to split. Then, he says, He tells them: do not be deceived by the Book that Allah has sent down to you, for the People of the Book did not split until Allah had sent down to them a Book that called for unity, and they did the opposite of what it commanded. On this reading, holding a Book is a gift and not a guarantee. Beware, he tells the Muslims, of being like them.",
            "bn": "আয়াত দুটির এই ক্রমের মধ্যে সা'দী মুসলিমদের জন্য একটা হুঁশিয়ারি শুনতে পান। আল্লাহ এইমাত্র তাদের হুকুম দিয়েছেন দ্বীনের উপর একজোট থাকতে, নিষেধ করেছেন ভাগ হতে। তারপর, সা'দী বলেন, তিনি তাদের জানাচ্ছেন: আল্লাহ তোমাদের উপর কিতাব নাযিল করেছেন বলে ধোঁকায় পড়ো না। আহলে কিতাব তো ভাগ হয়েছিল আল্লাহ তাদের উপর ঐক্যের দাবিদার কিতাব নাযিল করার পরেই, আর কিতাব যা হুকুম করেছিল তারা করেছে তার উল্টোটা। এ পাঠে কিতাব হাতে থাকা এক নেয়ামত, কিন্তু বেঁচে যাওয়ার নিশ্চয়তা নয়। মুসলিমদের তিনি বলেন, তাদের মতো হওয়া থেকে সাবধান থেকো।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Answers to One 'They'",
          "bn": "এক 'তারা', কয়েকটি উত্তর"
        },
        "p": [
          {
            "en": "The verse says only they, and the commentators fill the pronoun differently. From Ibn 'Abbas (RA) alone two answers are carried. Al-Qurtubi and Ma'arif al-Qur'an relay that he meant Quraysh. Al-Qurtubi then relays a second answer from him, which is the only one al-Baghawi gives in his name: the People of the Book. Its support is 98:4, where those who were given the Book split only after the clear proof had come to them.",
            "bn": "আয়াতে আছে শুধু 'তারা'। কারা, তার উত্তর তাফসীরকারেরা একেকজন একেকভাবে দেন। এক ইবন আব্বাস (রাঃ) থেকেই দুটি উত্তর এসেছে। কুরতুবী ও মাআরিফুল কুরআন বর্ণনা করেন, তিনি কুরাইশকে বুঝিয়েছেন। এরপর কুরতুবী তাঁর থেকেই দ্বিতীয় একটি উত্তর আনেন, আর বাগাভী তাঁর নামে কেবল এটিই উল্লেখ করেন: আহলে কিতাব। এর পক্ষে দলিল ৯৮:৪ আয়াত, যেখানে কিতাবপ্রাপ্তরা ভাগ হয়েছে সুস্পষ্ট প্রমাণ আসার পরেই।"
          },
          {
            "en": "Others look wider. At-Tabari and the Muyassar say it was those who associated partners with Allah, who split in their religions and became parties. Al-Baghawi's own gloss is the people of the various religions. Al-Qurtubi adds, under the words it is said, the nations of the earlier prophets: when the time grew long for them they differed, and some believed and some did not. Ma'arif al-Qur'an reports a similar view from some scholars. Tantawi, in al-Wasit, takes the pronoun back to all who differed with their prophets, in every time and place.",
            "bn": "অন্যরা আরও বড় পরিসরে দেখেন। তাবারী ও মুয়াসসার বলেন, এরা আল্লাহর সঙ্গে শরিককারীরা, যারা নিজেদের ধর্মে ভাগ হয়ে দলে দলে পরিণত হয়েছে। বাগাভীর নিজের ব্যাখ্যা হলো নানা ধর্মের অনুসারীরা। কুরতুবী 'বলা হয়' কথাটি দিয়ে যোগ করেন আগের নবীদের উম্মতগুলোর কথা: সময় দীর্ঘ হলে তাদের মধ্যে মতভেদ দেখা দেয়, একদল ঈমান আনে, আরেক দল আনে না। মাআরিফুল কুরআনও কিছু আলেমের কাছ থেকে এ রকম একটি মত জানায়। তানতাবী তাঁর আল-ওয়াসীতে সর্বনামটি ফেরান তাদের সবার দিকে, যারা যেকোনো যুগে, যেকোনো জায়গায় নিজেদের নবীদের সঙ্গে মতভেদ করেছে।"
          },
          {
            "en": "Ibn Kathir, in his comment here, names nobody. He speaks only of their opposing the truth after it had reached them. The texts read for this article do not settle the question, and neither does the article. Our own remark is only this: the most comfortable answer is the one that puts the fault furthest from ourselves. The verse gives no name. It gives the deed and its cause, and both are worth examining at home first.",
            "bn": "ইবন কাসীর এখানে কারও নামই নেন না। তিনি শুধু বলেন, সত্য তাদের কাছে পৌঁছানোর পরেই তারা তার বিরোধিতা করেছিল। এ লেখার জন্য পড়া তাফসীরগুলোতে প্রশ্নটির চূড়ান্ত মীমাংসা নেই, এ লেখাও তা করছে না। আমাদের নিজেদের কথা শুধু একটা: দোষটা যে উত্তরে নিজের থেকে সবচেয়ে দূরে গিয়ে পড়ে, সেটাই সবচেয়ে আরামের লাগে। আয়াত কারও নাম নেয় না, বলে কাজটা আর তার কারণটা। দুটোই আগে নিজের ঘরে মিলিয়ে দেখার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Was Not What They Lacked",
          "bn": "অভাবটা জ্ঞানের ছিল না"
        },
        "p": [
          {
            "en": "Illa min ba'di ma ja'ahumu al-'ilm: except after the knowledge had come to them. Which knowledge? For at-Tabari, that what Allah commanded, and sent Nuh (AS) with, was to establish the true religion and not to split in it. For al-Baghawi, that splitting is misguidance; they knew, and did it. For as-Sa'di, the Book that called for unity. Al-Qurtubi says it is Muhammad ﷺ. Ma'arif al-Qur'an explains how: Ibn 'Abbas (RA) took the coming of the Messenger ﷺ, the source of all divine knowledge, as the coming of knowledge.",
            "bn": "ইল্লা মিম বা'দি মা জাআহুমুল ইলম: তাদের কাছে জ্ঞান আসার পরেই কেবল। কোন জ্ঞান? তাবারীর মতে এই জ্ঞান যে আল্লাহ যা হুকুম করেছেন, আর যা দিয়ে নূহ (আঃ)-কে পাঠিয়েছেন, তা হলো সত্য দ্বীন কায়েম করা এবং তাতে ভাগ না হওয়া। বাগাভীর মতে এই জ্ঞান যে বিভেদ মানেই গোমরাহি; জেনেশুনেই তারা তা করেছে। সা'দীর কাছে তা সেই কিতাব, যা ঐক্যের দাবি জানায়। কুরতুবী বলেন, তা মুহাম্মাদ ﷺ। মাআরিফুল কুরআন ব্যাখ্যা করে: রাসূল ﷺ আল্লাহর দেওয়া সব জ্ঞানের উৎস, তাই ইবন আব্বাস (রাঃ) তাঁর আগমনকেই জ্ঞানের আগমন ধরেছেন।"
          },
          {
            "en": "Al-Qurtubi supports his reading from elsewhere in the Qur'an. Quraysh, he says, used to wish that a prophet would be sent to them, and he cites their oath about a warner, which the reflection on 35:42 tells. On every reading the order of events is the same. Ibn Kathir: their opposition came after the truth had reached them and the proof had been established against them.",
            "bn": "কুরতুবী তাঁর পাঠের সমর্থন আনেন কুরআনের অন্য জায়গা থেকে। তিনি বলেন, কুরাইশ কামনা করত তাদের কাছে একজন নবী আসুক। তিনি একজন সতর্ককারী নিয়ে তাদের সেই কসমের কথা তোলেন, যার বিবরণ আছে ৩৫:৪২ আয়াতের আলোচনায়। যে পাঠই ধরা হোক, ঘটনার ক্রম একই। ইবন কাসীর বলেন: সত্য তাদের কাছে পৌঁছানোর পর, তাদের সামনে প্রমাণ দাঁড়িয়ে যাওয়ার পরেই এসেছে তাদের বিরোধিতা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Came Between Them",
          "bn": "মাঝখানে যা এসে দাঁড়াল"
        },
        "p": [
          {
            "en": "Baghyan baynahum: out of baghy among themselves. Under this verse at-Tabari carries a comment from Qatada that begins as advice: beware of division, for it is ruin. The gloss that follows explains baghy as some of you wronging others, with envy and enmity, in pursuit of this world. The verse is about them, and the comment says you: it turns and warns whoever is listening.",
            "bn": "বাগইয়াম বাইনাহুম: নিজেদের মধ্যকার বাগইয়ের কারণে। এ আয়াতে তাবারী কাতাদার যে কথা আনেন, তার শুরুটা নসিহত দিয়ে: বিভেদ থেকে সাবধান, কারণ তা ধ্বংস। এরপর বাগইয়ের ব্যাখ্যা আসে: দুনিয়ার পেছনে ছুটতে গিয়ে তোমাদের একজনের উপর আরেকজনের জুলুম, সঙ্গে হিংসা আর শত্রুতা। আয়াত বলছে 'তাদের' কথা, ব্যাখ্যা বলছে 'তোমাদের': তা ঘুরে দাঁড়ায়, আর সাবধান করে যে শুনছে তাকেই।"
          },
          {
            "en": "Al-Qurtubi names the prize, leadership, and then says what follows. Their splitting was not because the explanation or the proofs fell short. It came from baghy, wrongdoing and being taken up with this world. 'Ata', in al-Baghawi, gives the baghy one target: it was against Muhammad ﷺ. Ibn Kathir joins it to stubbornness and defiance. Tantawi adds that they were not differing in order to arrive at the truth. The reflection on 45:17, where the same phrase stands, follows the wish to lead at greater length.",
            "bn": "তারা কী নিয়ে কাড়াকাড়ি করেছিল, কুরতুবী তার নাম দেন: নেতৃত্ব। তারপর বলেন এর ফল কী দাঁড়ায়। ব্যাখ্যায় বা প্রমাণে কোনো কমতি ছিল বলে তারা ভাগ হয়নি। ভাগ হয়েছে বাগই, জুলুম আর দুনিয়া নিয়ে মেতে থাকার কারণে। বাগাভীতে আতা এই বাগইয়ের একটিই লক্ষ্য দেখান: তা ছিল মুহাম্মাদ ﷺ-এর বিরুদ্ধে। ইবন কাসীর এর সঙ্গে জোড়েন একগুঁয়েমি আর বিরুদ্ধাচরণ। তানতাবী যোগ করেন, সত্যে পৌঁছানোর জন্য তারা মতভেদ করছিল না। একই কথা আছে ৪৫:১৭ আয়াতে, নেতৃত্বের লোভ নিয়ে সেখানকার আলোচনা আরও বিস্তারিত।"
          },
          {
            "en": "As-Sa'di describes how such a thing grows. They came to hate and envy each other; rancour and enmity settled between them; and so the difference fell. In his telling the disagreement arrives last. The feelings were there first, and the religious question gave them somewhere to go. That last sentence is our own, but it suggests a useful habit: when a dispute over the religion turns hot quickly, ask what already lay between the two people before the question was raised.",
            "bn": "এমন ব্যাপার কীভাবে বাড়ে, সা'দী তা দেখান। তারা একে অন্যকে ঘৃণা করতে লাগল, একে অন্যকে হিংসা করতে লাগল। মনের ভেতর বিদ্বেষ আর শত্রুতা জমল। তারপর ঘটল মতভেদ। তাঁর বর্ণনায় মতভেদ আসে সবার শেষে। আগে ছিল মনের ক্ষোভ, দ্বীনের প্রশ্নটা তাকে বেরোনোর রাস্তা করে দিল। শেষ বাক্যটা আমাদের নিজেদের কথা, তবে এখান থেকে একটা কাজের অভ্যাস পাওয়া যায়। দ্বীনের কোনো কথা নিয়ে তর্ক হঠাৎ গরম হয়ে উঠলে ভেবে দেখুন, প্রশ্নটা ওঠার আগে দুজনের মাঝখানে কী জমে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict With a Date",
          "bn": "যে রায়ের তারিখ ঠিক করা"
        },
        "p": [
          {
            "en": "Wa-lawla kalimatun sabaqat min rabbika ila ajalin musamma: and were it not for a word that went before from your Lord, until a named term. At-Tabari takes the word as a prior saying that He would not hasten the punishment on them but defer it. Ibn Kathir: that He would give His servants time and leave their reckoning to the Day of Return. As-Sa'di gives the reason, His wisdom and His forbearance. Tantawi hears a promise to the Prophet ﷺ that his community would not be wiped out by a punishment, as the people of Nuh (AS) were.",
            "bn": "ওয়ালাওলা কালিমাতুন সাবাকাত মির রাব্বিকা ইলা আজালিম মুসাম্মা: এক নির্দিষ্ট মেয়াদ পর্যন্ত আপনার রবের একটি কথা যদি আগেই স্থির না থাকত। তাবারীর কাছে কথাটি হলো আগে থেকেই বলে রাখা এই সিদ্ধান্ত যে তিনি তাদের উপর আযাব তাড়াতাড়ি আনবেন না, পিছিয়ে দেবেন। ইবন কাসীর: তিনি বান্দাদের সময় দেবেন, তাদের হিসাব রাখবেন ফিরে যাওয়ার দিনের জন্য। কেন, তা বলেন সা'দী: তাঁর হিকমত আর তাঁর সহনশীলতা। তানতাবী এতে শোনেন নবী ﷺ-কে দেওয়া এক ওয়াদা: নূহ (আঃ)-এর কওমের মতো আপনার উম্মতকে কোনো আযাবে সমূলে শেষ করা হবে না।"
          },
          {
            "en": "The same opening stands in 10:19, 11:110, 20:129 and 41:45. Here the term comes inside the sentence, and the question is which term. As-Suddi, in at-Tabari, says the Day of Resurrection; at-Tabari reports it so, and al-Baghawi and the Muyassar say the same. Al-Qurtubi gives this view with its proof, 54:46, where the Hour is called their appointment. Then he gives a second: the term at which their punishment had been decreed. He introduces both with it is said and prefers neither. Tantawi names no day: the term is known to Allah.",
            "bn": "এই একই সূচনা আছে ১০:১৯, ১১:১১০, ২০:১২৯ ও ৪১:৪৫ আয়াতে। এখানে মেয়াদের কথাটা বাক্যের ভেতরেই বসেছে, আর প্রশ্ন হলো, কোন মেয়াদ। তাবারীর বর্ণনায় সুদ্দী বলেন, কিয়ামতের দিন। তাবারীও কথাটি এভাবেই জানান, বাগাভী ও মুয়াসসারও একই কথা বলেন। কুরতুবী এ মত আনেন তার দলিলসহ: ৫৪:৪৬ আয়াত, যেখানে কিয়ামতকে তাদের প্রতিশ্রুত সময় বলা হয়েছে। এরপর তিনি দ্বিতীয় মতটি দেন: যে মেয়াদে তাদের আযাবের ফয়সালা হয়ে আছে, সেটি। দুটিই তিনি আনেন 'বলা হয়' কথাটি দিয়ে, কোনোটিকে এগিয়ে রাখেন না। তানতাবী কোনো দিনের নাম নেন না: মেয়াদটি আল্লাহর জানা।"
          },
          {
            "en": "La-qudiya baynahum: it would have been settled between them. At-Tabari: your Lord would have finished judging between those who differed over the truth, by destroying the people of falsehood among them and making the people of truth prevail. Al-Qurtubi and al-Baghawi: between those who believed and those who disbelieved, by sending the punishment down. So, we may add, an open quarrel is no sign that truth and falsehood are equal. The judgement exists and has its date, and Allah, who set that date, has lent it to no party.",
            "bn": "লাকুদিয়া বাইনাহুম: তাদের মধ্যে ফয়সালা হয়েই যেত। তাবারী বলেন, সত্য নিয়ে যারা মতভেদ করেছে, আপনার রব তাদের মধ্যে বিচার শেষ করে ফেলতেন। তাদের মধ্যকার বাতিলপন্থীদের ধ্বংস করতেন, আর হকপন্থীদের বিজয়ী করতেন। কুরতুবী ও বাগাভী বলেন, ফয়সালা হতো ঈমানদার আর অবিশ্বাসীদের মধ্যে, আযাব নামিয়ে। তাই, আমাদের কথায়, ঝগড়া অমীমাংসিত থাকা মানে এই নয় যে হক আর বাতিল সমান। বিচার ঠিকই আছে, তার তারিখও ঠিক করা। আর সে তারিখ যিনি ঠিক করেছেন, সেই আল্লাহ বিচারটা কোনো পক্ষের হাতে ধার দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs, but After Whom?",
          "bn": "উত্তরাধিকারী, কিন্তু কাদের পরে?"
        },
        "p": [
          {
            "en": "Wa-inna alladhina urithu al-kitaba min ba'dihim: and those who were made to inherit the Book after them. As-Suddi, in at-Tabari, says these are the Jews and the Christians. At-Tabari, al-Baghawi and the Muyassar read it that way, and al-Qurtubi puts it first; the Book is then the Torah and the Injil. Tantawi says: those of them living in the Prophet's ﷺ own time. Al-Qurtubi also records, under it is said, that the heirs are Quraysh, who came after the Jews and the Christians. On that view the doubt is about the Qur'an, or about Muhammad ﷺ.",
            "bn": "ওয়া ইন্নাল্লাযীনা ঊরিসুল কিতাবা মিম বা'দিহিম: আর তাদের পরে যাদের কিতাবের উত্তরাধিকারী করা হয়েছে। তাবারীর বর্ণনায় সুদ্দী বলেন, এরা ইহুদি ও খ্রিস্টান। তাবারী, বাগাভী ও মুয়াসসার এভাবেই পড়েন, কুরতুবীও এ মতটিই আগে রাখেন। তখন কিতাব মানে তাওরাত ও ইঞ্জিল। তানতাবী বলেন, তাদের মধ্যে যারা নবী ﷺ-এর নিজের সময়ে ছিল, তারা। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মতও লেখেন: উত্তরাধিকারীরা হলো কুরাইশ, যারা এসেছে ইহুদি ও খ্রিস্টানদের পরে। এ মতে সন্দেহটা কুরআন নিয়ে, অথবা মুহাম্মাদ ﷺ-কে নিয়ে।"
          },
          {
            "en": "The words after them move with the answer. At-Tabari and al-Qurtubi: after those who differed over the truth. Al-Baghawi: after their prophets, or, it is said, after the nations that had passed away. Two early voices turn the phrase round. Mujahid, in al-Qurtubi, and Qatada, in al-Baghawi, say that after them here means before them, that is, before the idolaters of Makkah.",
            "bn": "উত্তর বদলালে 'তাদের পরে' কথাটার মানেও সরে যায়। তাবারী ও কুরতুবী: সত্য নিয়ে যারা মতভেদ করেছিল, তাদের পরে। বাগাভী: তাদের নবীদের পরে, অথবা, যেমন বলা হয়, গত হয়ে যাওয়া উম্মতগুলোর পরে। প্রথম যুগের দুজন কথাটাকে উল্টো দিক থেকে ধরেন। কুরতুবীতে মুজাহিদ আর বাগাভীতে কাতাদা বলেন, এখানে 'তাদের পরে' মানে তাদের আগে, অর্থাৎ মক্কার মুশরিকদের আগে।"
          },
          {
            "en": "Two commentators look at the generation more than the name. For Ibn Kathir the heirs are the later generation, after an earlier generation that had denied the truth. For as-Sa'di they are those who came after the People of the Book he has been speaking of, took their place, and are linked with learning. The verb is passive: they were made to inherit. An inheritance comes unearned, and a family's quarrel can come down along with it. That comparison is ours.",
            "bn": "দুজন তাফসীরকার নামের চেয়ে প্রজন্মের দিকে বেশি তাকান। ইবন কাসীরের কাছে উত্তরাধিকারীরা হলো পরের প্রজন্ম, সত্যকে অস্বীকার করা আগের প্রজন্মের পরে যারা এসেছে। সা'দী এতক্ষণ যে আহলে কিতাবের কথা বলছিলেন, তাঁর মতে এরা তাদের পরে এসে তাদের জায়গা নেওয়া সেসব মানুষ, যাদের জ্ঞানের সঙ্গে সম্পর্ক আছে বলে ধরা হয়। ক্রিয়াটি কর্মবাচ্যে: তাদের উত্তরাধিকারী করা হয়েছে। উত্তরাধিকার আসে বিনা উপার্জনে, আর তার সঙ্গে পরিবারের ঝগড়াটাও নেমে আসতে পারে। তুলনাটা আমাদের নিজেদের।"
          }
        ]
      },
      {
        "h": {
          "en": "From Envy to Bewilderment",
          "bn": "হিংসা থেকে দিশেহারা দশা"
        },
        "p": [
          {
            "en": "La-fi shakkin minhu murib: in a doubt about it that disquiets. What it refers to is open too. At-Tabari: the religion enjoined on Nuh (AS) and revealed to you, O Muhammad. Al-Qurtubi, on his first view: what the prophets enjoined. Al-Baghawi: Muhammad ﷺ. Tantawi: this Qur'an, and all that he brought them. The Muyassar: the religion and faith. The reflection on 11:62 explains the word murib. Tantawi describes what it does here: it leaves the soul unsettled, disturbed and swinging from side to side.",
            "bn": "লাফী শাক্কিম মিনহু মুরীব: তা নিয়ে এমন সন্দেহে, যা মনকে অস্থির করে রাখে। 'তা' বলতে কী, সে প্রশ্নও খোলা। তাবারী: সেই দ্বীন, যার হুকুম নূহ (আঃ)-কে দেওয়া হয়েছিল আর যা, হে মুহাম্মাদ, আপনার কাছে ওহী করা হয়েছে। কুরতুবী, তাঁর প্রথম মতে: নবীরা যার ওসিয়ত করে গেছেন। বাগাভী: মুহাম্মাদ ﷺ। তানতাবী: এই কুরআন, আর তিনি তাদের কাছে যা কিছু এনেছেন। মুয়াসসার: দ্বীন ও ঈমান। মুরীব শব্দটির ব্যাখ্যা আছে ১১:৬২ আয়াতের আলোচনায়। এখানে তার কাজ কী, তানতাবী তা বলেন: মন অশান্ত হয়, অস্থির হয়, একবার এদিকে একবার ওদিকে দোলে।"
          },
          {
            "en": "Where did the doubt come from? Ibn Kathir says they have no certainty about their own affair; they only follow their fathers and forebears, without proof or evidence, and are bewildered. As-Sa'di sets two generations side by side. The earlier ones differed out of baghy and stubbornness, their successors out of doubt and misgiving, and both share in the blameworthy differing. In our words, the envy of a generation becomes the confusion of its children. They need not envy anyone. They have only to grow up inside the argument.",
            "bn": "সন্দেহটা এল কোথা থেকে? ইবন কাসীর বলেন, নিজেদের ব্যাপারেই তাদের দৃঢ় বিশ্বাস নেই। কোনো দলিল-প্রমাণ ছাড়াই তারা কেবল বাপ-দাদা আর পূর্বসূরিদের পেছনে চলে, তাই দিশেহারা। সা'দী দুই প্রজন্মকে পাশাপাশি রাখেন। আগের লোকেরা মতভেদ করেছে বাগই আর একগুঁয়েমি থেকে, পরের লোকেরা সন্দেহ আর দ্বিধা থেকে। নিন্দিত মতভেদে দুদলই শরিক। আমাদের ভাষায় বললে, এক প্রজন্মের হিংসা তাদের সন্তানদের বেলায় বিভ্রান্তি হয়ে দাঁড়ায়। সন্তানদের কাউকে হিংসা করতে হয় না। ঝগড়ার ভেতরে বড় হওয়াটাই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Around the Book, Hearts Together",
          "bn": "কিতাব ঘিরে মিলে থাকা মন"
        },
        "p": [
          {
            "en": "This needs saying plainly. When commentators name Quraysh, the Jews or the Christians here, they are explaining whom, in their reading, the verse spoke of in its own time. It licenses nothing against any Jewish or Christian person, or any living person or community, and it does not tell a Muslim which group of Muslims to place under it. What stays with the reader is as-Sa'di's warning, which he addressed to Muslims.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এখানে তাফসীরকারেরা যখন কুরাইশ, ইহুদি বা খ্রিস্টানদের নাম নেন, তাঁরা বোঝান নিজের সময়ে আয়াতটি, তাঁদের পাঠ অনুযায়ী, কাদের কথা বলেছিল। কোনো ইহুদি বা খ্রিস্টান মানুষের বিরুদ্ধে, কিংবা জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। মুসলিমদের কোন দলকে এর নিচে ফেলতে হবে, তা-ও কোনো মুসলিমকে বলে দেয় না। পাঠকের হাতে থাকে সা'দীর সতর্কবাণী, আর তা তিনি মুসলিমদেরই বলেছেন।"
          },
          {
            "en": "No commentary read here attaches a hadith to this verse; a general one touches its subject. In Sahih al-Bukhari (5060), Jundub ibn 'Abdullah (RA) reports that the Prophet ﷺ said: \"Recite the Qur'an as long as your hearts are in harmony, and when you differ, rise from it\" (our translation). The published English speaks of agreeing on interpretation, and of stopping for the time being. Under 5061 al-Bukhari notes that some narrators stop the report at Jundub. As we read it, nobody is told to give up reciting or learning. Sahih Muslim (2666), worded in the reflection on 4:82, warns of earlier people ruined by differing over the Book.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। একটি সাধারণ হাদীস বিষয়টাকে ছুঁয়ে যায়। সহীহ বুখারীতে (৫০৬০) জুনদুব ইবন আবদুল্লাহ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"তোমরা কুরআন পড়ো, যতক্ষণ তোমাদের অন্তর মিলেমিশে থাকে। আর যখন তোমাদের মধ্যে মতভেদ দেখা দেয়, তখন তা থেকে উঠে যাও\" (আমাদের অনুবাদ)। প্রকাশিত ইংরেজি অনুবাদে আছে এর ব্যাখ্যা নিয়ে একমত থাকার কথা, আর যোগ করা আছে, এই থামাটা সাময়িক। ৫০৬১ নম্বরের নিচে বুখারী জানান, কয়েকজন বর্ণনাকারী কথাটি জুনদুব পর্যন্তই থামিয়েছেন। আমরা যেভাবে বুঝি, তিলাওয়াত বা শেখা ছেড়ে দিতে এখানে কাউকে বলা হয়নি। সহীহ মুসলিমে (২৬৬৬) আছে কিতাব নিয়ে মতভেদ করে আগের লোকদের ধ্বংস হওয়ার সতর্কবাণী, তার পুরো কথা ৪:৮২ আয়াতের আলোচনায়।"
          },
          {
            "en": "So a circle around the Qur'an can be right in every sentence and still need to pause, because its hearts have come apart. Then ask pardon, and come back another day. Not every difference is the division blamed here: Ma'arif al-Qur'an, in the reflection on 42:13, exempts the jurists' differences on secondary questions. If a split in your family or community has hurt you, Allah knows what you carry, and the final judgement is His. And if a young person leaves such a room with honest questions, nothing read here calls that baghy. They need a patient answer, and elders who let them inherit the Book without the quarrel.",
            "bn": "তাই কুরআন ঘিরে বসা কোনো মজলিসের প্রতিটি কথা ঠিক হতে পারে, তবু একটু বিরতির দরকার পড়তে পারে, কারণ অন্তরগুলো আলাদা হয়ে গেছে। তখন মাফ চেয়ে নিন, আরেক দিন আবার বসুন। সব মতভেদই এখানে নিন্দিত সেই বিভেদ নয়: ৪২:১৩ আয়াতের আলোচনায় দেখুন, মাআরিফুল কুরআন শাখাগত প্রশ্নে ফকীহদের মতভেদকে এর বাইরে রাখে। পরিবার বা সমাজের কোনো ভাঙন আপনাকে কষ্ট দিয়ে থাকলে, আপনি কী বয়ে বেড়াচ্ছেন আল্লাহ তা জানেন, আর শেষ বিচার তাঁরই হাতে। আর এমন ঘর থেকে যে কমবয়সী মানুষটা মনে সৎ প্রশ্ন নিয়ে বেরিয়ে যায়, এখানে পড়া কোনো তাফসীর সেটাকে বাগই বলে না। তার দরকার ধৈর্য ধরে দেওয়া উত্তর, আর এমন বড়রা, যাঁরা ঝগড়াটা বাদ দিয়ে শুধু কিতাবটা তার হাতে তুলে দেন।"
          }
        ]
      }
    ]
  },
  "42:15": {
    "sections": [
      {
        "h": {
          "en": "So to That, Call",
          "bn": "তাহলে সেদিকেই ডাকো"
        },
        "p": [
          {
            "en": "The verse opens with fa-li-dhalika fa-d'u, and the first question is what that points back to. At-Tabari answers from the passage just before it: to that religion which Allah ordained for you, enjoined on Nuh (AS) and revealed to you, O Muhammad, call the servants of Allah. He reads the lam as standing in the place of ila, to, as in bi-anna rabbaka awha laha, because your Lord inspired it (99:5). That religion is the subject of 42:13.",
            "bn": "আয়াতের শুরু ফালিযালিকা ফাদউ দিয়ে, আর প্রথম প্রশ্ন হলো, 'সেদিকে' বলতে কোন দিক বোঝানো হচ্ছে। তাবারী উত্তর খোঁজেন ঠিক আগের অংশে। আল্লাহ তোমাদের জন্য যে দ্বীন নির্ধারণ করেছেন, নূহ (আঃ)-কে যার নির্দেশ দিয়েছিলেন এবং হে মুহাম্মাদ, তোমার কাছে যা ওহি করেছেন, সেই দ্বীনের দিকেই আল্লাহর বান্দাদের ডাকো। তাঁর মতে এখানে লাম বসেছে ইলা-র জায়গায়, অর্থাৎ 'দিকে', যেমন বি-আন্না রাব্বাকা আওহা লাহা (৯৯:৫) আয়াতে। সেই দ্বীনের বিবরণ ৪২:১৩ আয়াতে।"
          },
          {
            "en": "At-Tabari records a second view from some grammarians: that means this, so the sense is to this Qur'an call. He calls it close in meaning but prefers his own, since the context is Allah's account of the religion He ordained, and nothing in the wording turns it elsewhere. Al-Qurtubi gathers more readings: Ibn 'Abbas took it as to the Qur'an; some read the order as reversed, joining the words to what weighs heavy on the idolaters in 42:13, so that the sense is: to the very thing that weighs on them, call; and some keep the lam in its own sense, for the sake of that.",
            "bn": "তাবারী কিছু ব্যাকরণবিদের আরেকটি মতও আনেন। তাঁদের কাছে 'সেটি' মানে 'এটি', তাই অর্থ দাঁড়ায়: এই কুরআনের দিকে ডাকো। তাবারী বলেন, অর্থের দিক থেকে মতটা কাছাকাছি, তবু নিজের ব্যাখ্যাকেই তিনি অগ্রাধিকার দেন। কারণ প্রসঙ্গটা আল্লাহর নির্ধারিত দ্বীনের বিবরণ, আর শব্দের ভেতরে এমন কিছু নেই যা কথাটাকে অন্য দিকে ঘুরিয়ে দেয়। কুরতুবী আরও কয়েকটি পাঠ জড়ো করেন। ইবন আব্বাস বুঝেছেন কুরআনের দিকে ডাকা। কেউ বলেন, বাক্যের ক্রম আগে-পিছে হয়েছে। কথাটা জুড়ে আছে ৪২:১৩ আয়াতের সেই অংশের সঙ্গে, যেখানে দাওয়াত মুশরিকদের কাছে ভারী লাগে। অর্থ তখন: যা তাদের কাছে ভারী লাগে, সেদিকেই ডাকো। আবার কেউ লামকে তার নিজের অর্থেই রাখেন: সেই কারণেই ডাকো।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Rulings, One Ayah",
          "bn": "এক আয়াতে দশটি বিধান"
        },
        "p": [
          {
            "en": "Ibn Kathir begins his comment with the verse's structure. It holds ten separate words, he says, each standing apart from the one before, each with a ruling of its own. Then he adds, under they said, that it has no parallel except Ayat al-Kursi (2:255), which likewise has ten parts. The claim is attributed, not his own discovery, and he does not name who made it. Ma'arif al-Qur'an relays the same count from Ibn Kathir and walks through the verse one sentence at a time.",
            "bn": "ইবন কাসীর মন্তব্য শুরু করেন আয়াতের গঠন দিয়ে। তাঁর ভাষায়, এতে আছে দশটি আলাদা বাক্য। প্রতিটি আগেরটি থেকে পৃথক, আর প্রতিটির নিজস্ব বিধান। তারপর 'তাঁরা বলেছেন' কথাটি জুড়ে তিনি যোগ করেন, আয়াতুল কুরসী (২:২৫৫) ছাড়া এর আর কোনো জুড়ি নেই, কেননা সেটিতেও এমন দশটি অংশ। দাবিটা তিনি অন্যদের নামে আনেন, নিজের আবিষ্কার বলে নয়, আর কারা বলেছেন তাও জানান না। মাআরিফুল কুরআন ইবন কাসীরের বরাতে একই হিসাব দেয়, তারপর আয়াতটি এক এক বাক্য করে ব্যাখ্যা করে।"
          },
          {
            "en": "Counted that way, the ten are: call; stand firm as commanded; do not follow their desires; say, I believe in whatever Book Allah sent down; I am commanded to be just among you; Allah is our Lord and your Lord; to us our deeds and to you yours; no argument between us and you; Allah will gather us; and to Him is the return. The sections below take them in that order.",
            "bn": "এভাবে গুনলে দশটি হলো: ডাকো; যেমন হুকুম, তেমন অটল থাকো; ওদের খেয়াল-খুশির অনুসরণ কোরো না; বলো, আল্লাহ যে কিতাবই নাযিল করেছেন তার উপর আমি ঈমান এনেছি; তোমাদের মাঝে ইনসাফ করতে আমি আদিষ্ট; আল্লাহ আমাদের রব, তোমাদেরও রব; আমাদের আমল আমাদের, তোমাদের আমল তোমাদের; আমাদের আর তোমাদের মাঝে কোনো বিতর্ক নেই; আল্লাহ আমাদের একত্র করবেন; আর তাঁরই কাছে ফেরা। নিচের অংশগুলো এই ক্রমেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Straight, Neither Over nor Under",
          "bn": "সোজা পথ, বাড়াবাড়িও নয়, কমতিও নয়"
        },
        "p": [
          {
            "en": "Wa-staqim kama umirta: and stand firm as you were commanded. Ibn Kathir widens the address: stand firm, you and those who follow you, on the worship of Allah as He commanded you. As-Sa'di defines the firmness as one that matches Allah's command, with neither falling short nor going too far, obeying what He orders and avoiding what He forbids, and continuing on it. He then draws a principle: a command to the Messenger ﷺ is a command to his community unless something marks it as his alone.",
            "bn": "ওয়াসতাকিম কামা উমিরতা: যেমন তোমাকে হুকুম দেওয়া হয়েছে, তেমনি অটল থাকো। ইবন কাসীর সম্বোধনটা বড় করে দেখেন: তুমি আর তোমার অনুসারীরা, আল্লাহর ইবাদতে অটল থাকো, যেমন তিনি তোমাদের হুকুম দিয়েছেন। সা'দীর সংজ্ঞায় এই দৃঢ়তা আল্লাহর হুকুমের সঙ্গে মিলে চলে। তাতে কমতিও নেই, বাড়াবাড়িও নেই। আছে আদেশ মানা, নিষেধ থেকে বাঁচা, আর তার উপর লেগে থাকা। এখান থেকে তিনি একটি নীতি টানেন: রাসূল ﷺ-এর প্রতি হুকুম মানেই তাঁর উম্মতের প্রতি হুকুম, যদি না কোনো কিছু সেটিকে শুধু তাঁর জন্য নির্দিষ্ট করে।"
          },
          {
            "en": "As-Sa'di also sees the two commands as a pair: Allah orders him to complete himself by holding to firmness, and to complete others by calling them to it. Al-Qurtubi records what the firmness is upon. Qatada said, on Allah's command; Sufyan said, on the Qur'an; ad-Dahhak said, on conveying the message. Ma'arif al-Qur'an reads it as moderation in belief, deeds, character, habits and dealings, with no tilt towards either extreme, and remarks that such firmness is not easy.",
            "bn": "সা'দী দুটি নির্দেশকে জোড়া হিসেবেও দেখেন। দৃঢ়তা আঁকড়ে ধরে আল্লাহ তাঁকে নিজেকে পূর্ণ করতে বলছেন, আর দাওয়াত দিয়ে অন্যদের পূর্ণ করতে। কিসের উপর অটল থাকা, কুরতুবী তার কয়েকটি উত্তর লিপিবদ্ধ করেন। কাতাদা বলেছেন, আল্লাহর হুকুমের উপর। সুফিয়ান বলেছেন, কুরআনের উপর। দাহহাক বলেছেন, রিসালাত পৌঁছে দেওয়ার উপর। মাআরিফুল কুরআন একে দেখে মাঝামাঝি পথে চলা হিসেবে: আকীদা, আমল, চরিত্র, অভ্যাস আর লেনদেন, সবখানে। কোনো প্রান্তের দিকে সামান্য ঝোঁকও থাকবে না। সঙ্গে মন্তব্য করে, এমন দৃঢ়তা সহজ নয়।"
          },
          {
            "en": "The same command, in the same words, stands in 11:112, and Ma'arif points there. It also recalls a report about grey hair and Surah Hud. At-Tirmidhi records a report on that theme and grades it hasan gharib, so it is mentioned here and nothing is built on it. A sound narration on firmness exists, though no commentary fetched here attaches it to this verse. In Sahih Muslim, Sufyan ibn 'Abdullah ath-Thaqafi asked for a word about Islam that he would need to ask no one after him about, and the Prophet ﷺ said: Say, I believe in Allah, then stand firm.",
            "bn": "একই হুকুম, হুবহু একই শব্দে, এসেছে ১১:১১২ আয়াতে, আর মাআরিফুল কুরআন সেদিকে ইঙ্গিত করে। সূরা হুদ আর পাকা চুল নিয়ে একটি বর্ণনার কথাও সেখানে আছে। তিরমিযী এ বিষয়ে একটি বর্ণনা এনেছেন এবং একে হাসান গারীব বলেছেন। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। দৃঢ়তা নিয়ে একটি সহীহ বর্ণনা আছে, যদিও এখানে পড়া কোনো তাফসীর সেটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। সহীহ মুসলিমে সুফিয়ান ইবন আবদুল্লাহ সাকাফী (রাঃ) ইসলাম সম্পর্কে এমন একটি কথা চেয়েছিলেন, যা নিয়ে তাঁর পরে আর কাউকে জিজ্ঞেস করতে হবে না। নবী ﷺ বললেন: বলো, আমি আল্লাহর উপর ঈমান এনেছি, তারপর অটল থাকো।"
          }
        ]
      },
      {
        "h": {
          "en": "Desires, Not Their Religion",
          "bn": "দ্বীন নয়, খেয়াল-খুশি"
        },
        "p": [
          {
            "en": "Wa-la tattabi' ahwa'ahum: and do not follow their desires. The commentators disagree on whose desires are meant. Ibn Kathir names the idolaters, in the worship of idols they invented and fabricated. At-Tabari names those who inherited the Book after the earlier generations and fell into doubt, the people of 42:14, so that the Prophet ﷺ should not doubt as they doubted. As-Sa'di speaks more broadly of those who have turned away from the religion, among the disbelievers and the hypocrites. The Muyassar keeps to those who doubted the truth and swerved from it.",
            "bn": "ওয়ালা তাত্তাবি' আহওয়াআহুম: আর তাদের খেয়াল-খুশির অনুসরণ কোরো না। কার খেয়াল-খুশি, এ নিয়ে তাফসীরকারদের মত আলাদা। ইবন কাসীরের মতে মুশরিকদের, যারা মূর্তিপূজা বানিয়ে নিয়েছে, মিথ্যা রচনা করেছে। তাবারীর মতে তাদের, যারা আগের প্রজন্মের পরে কিতাবের উত্তরাধিকারী হয়ে সন্দেহে পড়েছে, অর্থাৎ ৪২:১৪ আয়াতের লোকেরা। নবী ﷺ যেন তাদের মতো সন্দেহে না পড়েন। সা'দী কথাটা আরও বড় পরিসরে বলেন: দ্বীন থেকে সরে যাওয়া লোকেরা, কাফির হোক বা মুনাফিক। মুয়াসসার থাকে তাদের মধ্যে, যারা সত্য নিয়ে সন্দেহ করেছে আর তা থেকে বেঁকে গেছে।"
          },
          {
            "en": "As-Sa'di then names three ways of following such desires: going along with part of their religion, abandoning the call to Allah, or abandoning firmness. Read this way, the third command guards the first two. He also asks why the verse says their desires and not their religion. His answer: the true religion Allah laid down for them is the religion of all the messengers, but they did not follow it; they followed their desires instead. Al-Qurtubi gives the clause a practical sense: pay no regard to the opposition of whoever opposes you.",
            "bn": "এরপর সা'দী এমন খেয়াল-খুশি মানার তিনটি পথ চিহ্নিত করেন: তাদের দ্বীনের কিছু অংশে তাদের সঙ্গে চলা, আল্লাহর দিকে দাওয়াত ছেড়ে দেওয়া, অথবা দৃঢ়তা ছেড়ে দেওয়া। এভাবে পড়লে তৃতীয় নির্দেশটি প্রথম দুটিকে পাহারা দেয়। তিনি একটি প্রশ্নও তোলেন: আয়াত কেন 'তাদের দ্বীন' না বলে 'তাদের খেয়াল-খুশি' বলল? তাঁর উত্তর, আল্লাহ তাদের জন্য যে আসল দ্বীন দিয়েছিলেন, তা সব রাসূলের দ্বীন। কিন্তু তারা সেটা মানেনি, মেনেছে নিজেদের খেয়াল-খুশি। কুরতুবী অংশটির একটি বাস্তব অর্থ দেন: যে তোমার বিরোধিতা করে, তার বিরোধিতার দিকে তাকিয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever Book He Sent Down",
          "bn": "তিনি যে কিতাবই নাযিল করেছেন"
        },
        "p": [
          {
            "en": "Wa-qul amantu bima anzala Allahu min kitab: and say, I believe in whatever Book Allah has sent down. At-Tabari spells out the whatever: Torah, Injil, Zabur or the scrolls of Ibrahim (AS), whichever it was. The Prophet ﷺ is to say that he denies none of it, unlike those addressed, who affirmed part and denied part. Ibn Kathir glosses it as belief in all the Books sent down from heaven to the prophets, with the words la nufarriqu bayna ahadin minhum, we make no distinction between any of them. Al-Baghawi and the Muyassar say the same in fewer words.",
            "bn": "ওয়া কুল আমানতু বিমা আনযালাল্লাহু মিন কিতাব: আর বলো, আল্লাহ যে কিতাবই নাযিল করেছেন, তার উপর আমি ঈমান এনেছি। 'যে কিতাবই' কথাটা তাবারী খুলে বলেন: তাওরাত হোক, ইঞ্জিল হোক, যাবূর হোক বা ইবরাহীম (আঃ)-এর সহীফা, যেটাই হোক। নবী ﷺ ঘোষণা দেবেন, এর কোনোটিকেই তিনি মিথ্যা বলেন না। যাদের সম্বোধন করা হচ্ছে, তারা কিছু মেনেছে, কিছু অস্বীকার করেছে, তিনি তেমন নন। ইবন কাসীর এর ব্যাখ্যা দেন আসমান থেকে নবীদের উপর নাযিল হওয়া সব কিতাবের উপর ঈমান হিসেবে, সঙ্গে জুড়ে দেন: লা নুফাররিকু বাইনা আহাদিম মিনহুম, তাঁদের কারও মধ্যে আমরা পার্থক্য করি না। বাগাভী আর মুয়াসসার অল্প কথায় একই কথা বলেন।"
          },
          {
            "en": "As-Sa'di makes this sentence the ground of any discussion with the People of the Book. Say it when they argue, he writes, and let the debate rest on this principle. If someone argues from belief in some books or some messengers and not others, that is not granted, because the Book and the Messenger they claim require belief in this Qur'an and in the Messenger who brought it. Belief, for him, is owed to Musa and 'Isa (AS) and to the Torah and the Injil as our Book describes and confirms them.",
            "bn": "সা'দী এই বাক্যটিকে আহলে কিতাবের সঙ্গে যে কোনো আলোচনার ভিত্তি বানান। তিনি লেখেন, তারা যখন তর্ক করে তখন এটা বলো, আর আলোচনা দাঁড়াক এই মূলনীতির উপর। কেউ যদি কিছু কিতাব বা কিছু রাসূলকে মেনে বাকিদের বাদ দিয়ে যুক্তি দেয়, সেটা মেনে নেওয়া যায় না। কারণ তারা যে কিতাব আর যে রাসূলের দাবি করে, তাঁদের দাবিই হলো এই কুরআন আর এর বাহকের প্রতি বিশ্বাস। তাঁর কাছে ঈমান রাখতে হবে মূসা (আঃ) ও ঈসা (আঃ)-এর উপর, তাওরাত ও ইঞ্জিলের উপর, ঠিক যেভাবে আমাদের কিতাব তাঁদের বর্ণনা দিয়েছে ও সত্যায়ন করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Just Even Towards Opponents",
          "bn": "বিরোধীর প্রতিও ইনসাফ"
        },
        "p": [
          {
            "en": "Wa-umirtu li-a'dila baynakum: and I am commanded to be just among you. At-Tabari reports a grammatical debate over the lam. A Basran grammarian read it as kay, so that: I am commanded so that I may be just. Another held that the verb umirtu takes an, kay or this lam alike, so the sense is: I am commanded to justice. At-Tabari's own view agrees: the command governs the clause, meaning I am commanded to justice among you. He then quotes Qatada: the Prophet of Allah ﷺ was commanded to be just, and he was just until he died. The report goes on: justice is Allah's balance on earth.",
            "bn": "ওয়া উমিরতু লি-আ'দিলা বাইনাকুম: তোমাদের মাঝে ইনসাফ করতে আমি আদিষ্ট। লাম অক্ষরটি নিয়ে ব্যাকরণবিদদের একটি বিতর্ক তাবারী উল্লেখ করেন। বসরার এক ব্যাকরণবিদের মতে এটি 'কাই', অর্থাৎ যাতে: আমাকে হুকুম দেওয়া হয়েছে যাতে আমি ইনসাফ করি। আরেকজনের মতে উমিরতু ক্রিয়ার পরে 'আন', 'কাই' আর এই লাম, তিনটিই বসতে পারে। অর্থ তাই সোজা: আমাকে ইনসাফের হুকুম দেওয়া হয়েছে। তাবারীর নিজের মতও এদিকে। হুকুমটাই পুরো অংশের উপর কাজ করছে, অর্থাৎ তোমাদের মাঝে ইনসাফ করার হুকুম আমাকে দেওয়া হয়েছে। এরপর তিনি কাতাদার কথা আনেন: আল্লাহর নবী ﷺ-কে ইনসাফের হুকুম দেওয়া হয়েছিল, আর মৃত্যু পর্যন্ত তিনি ইনসাফ করে গেছেন। বর্ণনাটি আরও বলে, ইনসাফ হলো পৃথিবীতে আল্লাহর দাঁড়িপাল্লা।"
          },
          {
            "en": "Just in what? The answers differ. Al-Baghawi cites Ibn 'Abbas: commanded not to burden you beyond the rulings Allah imposed on you; and another view, just in every state and matter. Al-Qurtubi cites Ibn 'Abbas and Abu al-'Aliya: to treat you equally in religion, believing in every Book and every messenger; others say all states, in rulings, or in conveying the message. Ibn Kathir and Ma'arif take the plain sense of judging disputes by Allah's command.",
            "bn": "কিসে ইনসাফ? উত্তর এক নয়। বাগাভী ইবন আব্বাসের কথা আনেন: আল্লাহ তোমাদের উপর যে বিধান ফরয করেছেন, তার বেশি বোঝা তোমাদের উপর না চাপানোর হুকুম। আরেক মতে, সব অবস্থায়, সব বিষয়ে ইনসাফ। কুরতুবী আনেন ইবন আব্বাস ও আবুল আলিয়ার মত: দ্বীনের ব্যাপারে তোমাদের সবার সঙ্গে সমান আচরণ, প্রতিটি কিতাব আর প্রতিটি রাসূলের উপর ঈমান এনে। অন্যদের মতে সব অবস্থায়, বা বিধিবিধানে, বা দাওয়াত পৌঁছানোয়। ইবন কাসীর ও মাআরিফুল কুরআন সরল অর্থটি নেন: আল্লাহর হুকুম অনুযায়ী বিবাদের মীমাংসা।"
          },
          {
            "en": "As-Sa'di gives the clause its edge. It means justice in judging what you differ over, and your enmity and hatred, O People of the Book, will not keep me from being just among you. Part of that justice, he adds, between holders of differing views, whether People of the Book or others, is to accept the truth they hold and reject the falsehood they hold. The command is to be fair to the very people who resist the call, and to weigh what they say on its merits.",
            "bn": "সা'দী অংশটিকে সবচেয়ে ধারালো করে পড়েন। এর মানে, তোমরা যে বিষয়ে মতভেদ করো তার মীমাংসায় ইনসাফ। হে আহলে কিতাব, তোমাদের শত্রুতা আর বিদ্বেষ আমাকে তোমাদের মাঝে ইনসাফ করা থেকে ফেরাবে না। তিনি আরও বলেন, ভিন্ন ভিন্ন মতের লোকদের মাঝে, তারা আহলে কিতাব হোক বা অন্য কেউ, ইনসাফের একটা অংশ হলো তাদের কাছে যে সত্য আছে তা গ্রহণ করা, আর যে বাতিল আছে তা প্রত্যাখ্যান করা। হুকুমটা তাই ঠিক তাদের প্রতি ন্যায্য থাকার, যারা দাওয়াতের বিরোধিতা করছে, আর তাদের কথা তার নিজের ওজনে মাপার।"
          }
        ]
      },
      {
        "h": {
          "en": "One Lord, Separate Deeds",
          "bn": "রব একজন, আমল যার যার"
        },
        "p": [
          {
            "en": "Allahu rabbuna wa-rabbukum: Allah is our Lord and your Lord. At-Tabari glosses it as our owner and yours, addressed to the factions of the people of the Torah and the Injil. As-Sa'di: He is Lord of all, and you have no greater claim to Him than we do. Ibn Kathir: He alone is worshipped; we affirm it by choice, and even if you do not, all in the worlds prostrate to Him. The shared Lord is the ground the speech stands on.",
            "bn": "আল্লাহু রাব্বুনা ওয়া রাব্বুকুম: আল্লাহ আমাদের রব, তোমাদেরও রব। তাবারীর ব্যাখ্যায়, তিনি আমাদের মালিক, তোমাদেরও মালিক। সম্বোধন তাওরাত ও ইঞ্জিলের অনুসারী দলগুলোর প্রতি। সা'দী বলেন, তিনি সবার রব, তাঁর উপর আমাদের চেয়ে তোমাদের দাবি বেশি নয়। ইবন কাসীর বলেন, ইবাদত কেবল তাঁরই। আমরা স্বেচ্ছায় তা মেনে নিই। তোমরা না মানলেও জগতে যা কিছু আছে, সবাই তাঁকেই সিজদা করে। এই অভিন্ন রবের উপরেই গোটা কথাটা দাঁড়িয়ে।"
          },
          {
            "en": "Lana a'maluna wa-lakum a'malukum: to us our deeds and to you your deeds. Ibn Kathir reads it as a declaration of being clear of them, and sets beside it 10:41, where the Prophet ﷺ is told to say the same if they deny him. At-Tabari and the Muyassar speak of recompense: ours is the reward of what we earned, yours of what you earned. Al-Baghawi joins it to the clause before: our God is one even though our deeds differ, and each will be repaid for his own.",
            "bn": "লানা আ'মালুনা ওয়া লাকুম আ'মালুকুম: আমাদের আমল আমাদের, তোমাদের আমল তোমাদের। ইবন কাসীর একে সম্পর্কচ্ছেদের ঘোষণা হিসেবে পড়েন, আর পাশে রাখেন ১০:৪১ আয়াত। সেখানে নবী ﷺ-কে বলা হয়েছে, তারা মিথ্যা বললে তিনিও একই কথা বলবেন। তাবারী ও মুয়াসসার কথা বলেন প্রতিদান নিয়ে: আমরা যা অর্জন করেছি তার প্রতিদান আমাদের, তোমরা যা অর্জন করেছ তার প্রতিদান তোমাদের। বাগাভী একে আগের অংশের সঙ্গে জোড়েন: আমাদের আমল ভিন্ন হলেও আমাদের ইলাহ একজন, আর প্রত্যেকে নিজের আমলের প্রতিদান পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Quarrel, and Was It Abrogated?",
          "bn": "বিতর্কের অবসান, রহিত কি না"
        },
        "p": [
          {
            "en": "La hujjata baynana wa-baynakum: no argument between us and you. At-Tabari, with Mujahid and Ibn Zayd, glosses hujja as khusuma, quarrel; Ibn Zayd recited 29:46, do not argue with the People of the Book except in the best way. As-Sa'di explains: once the truth is clear, no room is left for dispute, since argument exists to show truth from falsehood. He adds that this does not mean the People of the Book are never to be engaged, citing the same 29:46. The Muyassar also says: after the truth became clear.",
            "bn": "লা হুজ্জাতা বাইনানা ওয়া বাইনাকুম: আমাদের আর তোমাদের মাঝে কোনো বিতর্ক নেই। তাবারী মুজাহিদ ও ইবন যায়দের বরাতে হুজ্জার অর্থ বলেন খুসুমা, ঝগড়া। ইবন যায়দ এখানে ২৯:৪৬ আয়াত তিলাওয়াত করেন: উত্তম পন্থা ছাড়া আহলে কিতাবের সঙ্গে বিতর্ক কোরো না। সা'দীর ব্যাখ্যা, সত্য স্পষ্ট হয়ে যাওয়ার পর বিবাদের আর জায়গা থাকে না, কারণ বিতর্কের উদ্দেশ্যই সত্য-মিথ্যা আলাদা করা। তিনি যোগ করেন, এর মানে এই নয় যে আহলে কিতাবের সঙ্গে আর আলোচনাই হবে না। প্রমাণ হিসেবে তিনিও ২৯:৪৬ আয়াত আনেন। মুয়াসসারও বলে: সত্য স্পষ্ট হওয়ার পর।"
          },
          {
            "en": "Was the clause later abrogated? The commentators differ. Ibn Kathir relays as-Suddi: that was before the verse of the sword; he finds this plausible, as the verse is Makkan and the sword verse came after the Hijra. Al-Baghawi says the verse of fighting abrogated it. Al-Qurtubi records the abrogation by 9:29, and then the opposite view: it is not abrogated, because the proofs have appeared and only obstinacy remains. Ma'arif al-Qur'an sets out both views. This article keeps the disagreement and takes no side.",
            "bn": "এ অংশ কি পরে রহিত হয়েছে? মুফাসসিরদের মত এখানে ভিন্ন। ইবন কাসীর সুদ্দীর কথা আনেন: এটা তলোয়ারের আয়াত নাযিলের আগের কথা। তাঁর মতে কথাটা যুক্তিসংগত, কারণ আয়াতটি মাক্কী, আর তলোয়ারের আয়াত এসেছে হিজরতের পরে। বাগাভী বলেন, যুদ্ধের আয়াত একে রহিত করেছে। কুরতুবী ৯:২৯ আয়াত দিয়ে রহিত হওয়ার মত লিপিবদ্ধ করেন, তারপর উল্টো মতটিও: এটি রহিত নয়। কারণ প্রমাণ প্রকাশ পেয়েছে, দলীল প্রতিষ্ঠিত, এখন বাকি কেবল জেদ। মাআরিফুল কুরআন দুটি মতই তুলে ধরে। এ লেখা মতভেদটা মতভেদ হিসেবেই রাখছে, কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Left for the Day of Gathering",
          "bn": "একত্র হওয়ার দিনের জন্য রাখা"
        },
        "p": [
          {
            "en": "Allahu yajma'u baynana wa-ilayhi al-masir: Allah will gather us, and to Him is the return. Ibn Kathir places the gathering on the Day of Resurrection and sets beside it 34:26, where our Lord gathers us and then judges between us in truth. At-Tabari: He will judge between us with truth in what we differed over. As-Sa'di: each is repaid for his deeds, and then the truthful is told apart from the liar. The next verse, 42:16, turns to those who still argue about Allah after He has been answered.",
            "bn": "আল্লাহু ইয়াজমাউ বাইনানা ওয়া ইলাইহিল মাসীর: আল্লাহ আমাদের একত্র করবেন, আর তাঁরই কাছে ফেরা। ইবন কাসীর এই একত্র হওয়াকে কিয়ামতের দিনে রাখেন, আর পাশে আনেন ৩৪:২৬ আয়াত, যেখানে আমাদের রব আমাদের একত্র করে সত্যের ভিত্তিতে মীমাংসা করবেন। তাবারী বলেন, যে বিষয়ে আমরা মতভেদ করেছি, তিনি তাতে হক অনুযায়ী ফয়সালা দেবেন। সা'দী বলেন, প্রত্যেকে নিজের আমলের প্রতিদান পাবে, আর তখন সত্যবাদী আর মিথ্যাবাদী আলাদা হয়ে যাবে। পরের আয়াত, ৪২:১৬, কথা বলে তাদের নিয়ে, যারা আল্লাহর ডাকে সাড়া দেওয়ার পরও তাঁকে নিয়ে বিতর্ক করে।"
          },
          {
            "en": "This needs saying plainly. The verse sets out how the Prophet ﷺ was to carry his call among those who resisted it, and the debate over abrogation is a debate about the history of rulings. Neither licenses anything against any Jewish, Christian or other community, or any living person. The verse itself asks for justice towards opponents and leaves the verdict to Allah. Al-Qurtubi also closes with a report, under it is said, naming an occasion for the verse; it gives no chain, so this article builds nothing on it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যারা দাওয়াতের বিরোধিতা করছিল, তাদের মাঝে নবী ﷺ কীভাবে দাওয়াত বহন করবেন, আয়াতটি তা বলে দেয়। আর রহিত হওয়া নিয়ে বিতর্কটা বিধানের ইতিহাস নিয়ে বিতর্ক। এর কোনোটিই কোনো ইহুদি, খ্রিস্টান বা অন্য কোনো সম্প্রদায়ের বিরুদ্ধে, কিংবা কোনো জীবিত মানুষের বিরুদ্ধে কিছুর অনুমতি দেয় না। আয়াত নিজেই চায় বিরোধীর প্রতি ইনসাফ, আর রায়টা ছেড়ে দেয় আল্লাহর হাতে। কুরতুবী শেষে 'বলা হয়' দিয়ে একটি বর্ণনাও আনেন, যাতে আয়াত নাযিলের একটি উপলক্ষের কথা আছে। এর কোনো সনদ তিনি দেননি, তাই এ লেখা এর উপর কিছু দাঁড় করায় না।"
          }
        ]
      }
    ]
  },
  "42:16": {
    "sections": [
      {
        "h": {
          "en": "The Argument Goes On",
          "bn": "তর্ক তবু থামে না"
        },
        "p": [
          {
            "en": "Walladhina yuhajjuna fi-llahi min ba'di ma-stujiba lahu hujjatuhum dahidatun 'inda rabbihim: and those who argue about Allah after He has been answered, their argument is void with their Lord. In the verse before, the Prophet ﷺ was told to say that there is no argument between us and you. As-Sa'di says this verse confirms that clause. The word hujja, argument, stands in both: 42:15 calls the argument off, and 42:16 turns to those who will not.",
            "bn": "ওয়াল্লাযীনা ইউহাজ্জূনা ফিল্লাহি মিম বা'দি মাসতুজীবা লাহূ হুজ্জাতুহুম দাহিদাতুন ইনদা রাব্বিহিম: আল্লাহর ডাকে সাড়া দেওয়া হয়ে গেছে, তারপরও যারা তাঁকে নিয়ে তর্ক করে, তাদের যুক্তি তাদের রবের কাছে বাতিল। ঠিক আগের আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল, আমাদের আর তোমাদের মাঝে কোনো বিতর্ক নেই। সা'দী বলেন, এ আয়াত সেই কথাটিকেই পাকা করে। হুজ্জা শব্দটা দুই আয়াতেই আছে। ৪২:১৫ বিতর্কের ইতি টানে, আর ৪২:১৬ বলে তাদের কথা, যারা থামতে রাজি নয়।"
          },
          {
            "en": "What does it mean to argue about Allah? At-Tabari reads it as disputing about the religion of Allah with which He sent His Prophet Muhammad ﷺ. The Muyassar gives the same sense, and al-Baghawi adds whom they dispute with: His Prophet ﷺ. Ibn Kathir puts the believers there instead, people who have answered Allah and His Messenger. So the quarrel, as these commentaries hear it, is not so much a riddle about Allah Himself as a challenge to a message already delivered, and to the people already living by it.",
            "bn": "আল্লাহকে নিয়ে তর্ক মানে কী? তাবারীর ব্যাখ্যায়, আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে যে দ্বীন দিয়ে পাঠিয়েছেন, সেই দ্বীন নিয়ে ঝগড়া। মুয়াসসারও এ অর্থই দেয়। বাগাভী বলে দেন ঝগড়াটা কার সঙ্গে: আল্লাহর নবী ﷺ-এর সঙ্গে। ইবন কাসীর সেখানে রাখেন মুমিনদের, যারা আল্লাহ ও তাঁর রাসূলের ডাকে সাড়া দিয়েছে। এই তাফসীরগুলোর চোখে বিবাদটা তাই আল্লাহর সত্তা নিয়ে ধাঁধা ততটা নয়। এ বরং পৌঁছে যাওয়া এক বার্তাকে, আর সে বার্তা মেনে চলা মানুষদের চ্যালেঞ্জ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Names for the Arguers",
          "bn": "কারা এই তর্ককারী"
        },
        "p": [
          {
            "en": "The verse does not name them, and the commentators do not agree. Al-Qurtubi first refers the words back to the idolaters. He recalls their taunt, the one in 19:73, asking which of the two parties is better in station and finer in assembly. Ma'arif al-Qur'an says that some narrations put the argument in the mouths of the disbelievers of Quraysh, who called themselves followers of the religion of Ibrahim (AS).",
            "bn": "আয়াতে কারও নাম নেই, তাফসীরকারেরাও একমত নন। কুরতুবী প্রথমে বলেন, কথাটা মুশরিকদের দিকে ফেরে। তাদের একটা খোঁচা তিনি মনে করিয়ে দেন, যা ১৯:৭৩ আয়াতে আছে: দুই দলের মধ্যে কার মর্যাদা উঁচু, কার মজলিস জমকালো? মাআরিফুল কুরআন জানায়, কিছু বর্ণনায় তর্কটা কুরাইশের কাফিরদের মুখে, যারা নিজেদের ইবরাহীম (আঃ)-এর দ্বীনের অনুসারী বলত।"
          },
          {
            "en": "Other reports speak of some of the People of the Book of that time. At-Tabari transmits this from Ibn 'Abbas (RA) and from Qatada, and Ibn Kathir and al-Qurtubi relay Qatada's view as well. In Qatada's telling they said that their Book and their prophet had come first, a claim met in the reflection on 22:19. Ma'arif al-Qur'an sets these narrations beside the ones about Quraysh and does not choose between them. What the reports describe is a claim made in one dispute, in one period. They do not describe a faith, or those who hold it today.",
            "bn": "অন্য কিছু বর্ণনায় আসে সে সময়ের কিছু আহলে কিতাবের কথা। তাবারী এটি বর্ণনা করেন ইবন আব্বাস (রাঃ) ও কাতাদা থেকে। কাতাদার মতটি ইবন কাসীর আর কুরতুবীও আনেন। কাতাদার বর্ণনায় তারা বলেছিল, তাদের কিতাব আর তাদের নবী আগে এসেছেন। এ দাবির কথা ২২:১৯ আয়াতের আলোচনায় আছে। মাআরিফুল কুরআন এসব বর্ণনা আর কুরাইশের বর্ণনা পাশাপাশি রাখে, কোনোটা বেছে নেয় না। বর্ণনাগুলো এক যুগের এক বিবাদের একটা দাবির কথা বলে। কোনো ধর্মের পরিচয় এতে নেই, আজ যারা সে ধর্ম মানেন তাঁদের পরিচয়ও নয়।"
          },
          {
            "en": "Two commentators also describe the arguers by what they do. For Ibn Kathir they are those who dispute with believers in order to bar them from the path of guidance they have taken. As-Sa'di ends his comment with the widest line of all: this is the punishment of everyone who argues against the truth with falsehood. The disagreement is left here as it stands. But that last reading closes a comfortable exit, because on it the verse is no longer only about somebody else.",
            "bn": "দুজন মুফাসসির তর্ককারীদের চেনান তাদের কাজ দিয়েও। ইবন কাসীরের কাছে এরা সেই লোক, যারা মুমিনদের সঙ্গে তর্ক করে তাদের হেদায়েতের পথ থেকে ফেরাতে। সা'দীর শেষ কথাটা সবচেয়ে ব্যাপক: মিথ্যা দিয়ে সত্যের বিরুদ্ধে যে-ই তর্ক করে, এ শাস্তি তারই। মতভেদটা এখানে যেমন আছে তেমনই থাকল। তবে শেষ ব্যাখ্যাটি সহজে পার পাওয়ার রাস্তা বন্ধ করে দেয়। এভাবে পড়লে আয়াতটা আর শুধু অন্য কারও কথা থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoping the Old Days Return",
          "bn": "পুরোনো দিন ফেরার আশা"
        },
        "p": [
          {
            "en": "Mujahid hears a hope behind the arguing. In a report at-Tabari transmits, his comment is a single short sentence: some men hoped that the days of ignorance, the jahiliyya, would come back. Al-Qurtubi relays him saying that they imagined it would return. Ibn Kathir gives the view to Ibn 'Abbas (RA) and Mujahid together: they argued with the believers after these had answered Allah and His Messenger, to turn them away from guidance, and they hoped that the jahiliyya would return.",
            "bn": "তর্কের পেছনে মুজাহিদ একটা আশা দেখতে পান। তাবারীর আনা এক বর্ণনায় তাঁর মন্তব্য ছোট এক বাক্য: কিছু লোক আশা করেছিল, জাহেলিয়াত আবার ফিরে আসবে। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, তারা ধরে নিয়েছিল সেই যুগ ফিরবে। ইবন কাসীর মতটা আনেন ইবন আব্বাস (রাঃ) ও মুজাহিদ দুজনের নামে: মুমিনরা আল্লাহ ও তাঁর রাসূলের ডাকে সাড়া দেওয়ার পরও তারা তর্ক করেছে, যেন তাদের হেদায়েত থেকে ফেরানো যায়। আর তারা আশায় ছিল, জাহেলিয়াত ফিরে আসবে।"
          },
          {
            "en": "That hope explains the timing. People had already entered Islam, and those who argued were not weighing it for the first time; on this reading they wanted the clock turned back. An argument like that has its conclusion before it has its reasons. Many of us know the smaller version: debating a duty we have already understood, because we miss the days before we knew it.",
            "bn": "এই আশা থেকে বোঝা যায়, তর্কটা ঠিক তখন কেন। মানুষ তত দিনে ইসলামে ঢুকে গেছে। তর্ককারীরাও প্রথমবারের মতো যাচাই করতে বসেনি। এ ব্যাখ্যায় তারা চেয়েছিল সময়টা পেছনে ফিরুক। এমন তর্কে সিদ্ধান্ত আগে ঠিক হয়, যুক্তি আসে পরে। এর ছোট রূপটা আমাদের অনেকেরই চেনা। যে হুকুম বুঝে ফেলেছি, তা নিয়েও তর্ক করি, কারণ না জানার দিনগুলোর জন্য মন কেমন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered: Whom, and by Whom",
          "bn": "সাড়া কার ডাকে, দিল কারা"
        },
        "p": [
          {
            "en": "The centre of the verse is a small phrase, min ba'di ma-stujiba lah, after He, or he, has been answered. The verb names nobody who answers, and the pronoun can point two ways. Al-Qurtubi allows both. It may refer to Allah: after people affirmed His oneness and bore witness to it. Or it may refer to the Prophet ﷺ: after his call was answered by the people of Badr, and Allah helped the believers. He sets the two side by side and prefers neither.",
            "bn": "আয়াতের কেন্দ্রে ছোট একটা কথা: মিম বা'দি মাসতুজীবা লাহূ, তাঁর ডাকে সাড়া দেওয়া হয়ে যাওয়ার পর। কে সাড়া দিল, আয়াত তা বলে না। আর 'তাঁর' কথাটা দুই দিকে ফিরতে পারে। কুরতুবী দুটিই সম্ভব মনে করেন। হতে পারে আল্লাহর ডাক: মানুষ তাঁর একত্ব মেনে নিয়ে তার সাক্ষ্য দেওয়ার পর। হতে পারে নবী ﷺ-এর ডাক: বদরের লোকেরা তাঁর দাওয়াতে সাড়া দেওয়ার পর, আর আল্লাহ মুমিনদের সাহায্য করার পর। দুটি অর্থ তিনি পাশাপাশি রাখেন, কোনোটিকে এগিয়ে দেন না।"
          },
          {
            "en": "Who did the answering? At-Tabari says that people answered and entered the religion. Mujahid has the same: after people had come into Islam. As-Sa'di describes them by a quality, people of understanding and sound mind, who answered Allah because the signs He showed them were decisive and the proofs bright. Al-Baghawi gives the reason as the Prophet's ﷺ miracle, which had become plain. Ma'arif al-Qur'an has the verse tell the arguers that sensible and fair-minded people from among themselves had already accepted.",
            "bn": "সাড়া দিল কারা? তাবারী বলেন, মানুষ সাড়া দিয়ে দ্বীনে ঢুকেছে। মুজাহিদের কথাও তাই: মানুষ ইসলামে আসার পর। সা'দী তাদের চেনান গুণ দিয়ে: বুদ্ধি আর বিবেচনার অধিকারী মানুষ। আল্লাহ তাদের যে নিদর্শন দেখিয়েছেন তা ছিল অকাট্য, প্রমাণ ছিল উজ্জ্বল, তাই তারা সাড়া দিয়েছে। বাগাভীর কাছে কারণ নবী ﷺ-এর মুজিযা, যা স্পষ্ট হয়ে গিয়েছিল। মাআরিফুল কুরআনের ভাষ্যে আয়াত তর্ককারীদের জানিয়ে দেয়, তোমাদের নিজেদের বুঝদার ও ন্যায়পরায়ণ লোকেরাই তো মেনে নিয়েছে।"
          },
          {
            "en": "So the word after carries weight. As-Sa'di speaks of those who dispute the truth once it has become clear. That is a different thing from hesitating at the start, when everything is new. The verse does not say that numbers make a thing true. On as-Sa'di's reading the evidence was already in front of the arguers, and so were the people it had convinced, and the arguing still went on.",
            "bn": "'পর' শব্দটার ওজন তাই কম নয়। সা'দীর কথায়, এরা সত্য নিয়ে তর্ক করছে সত্য স্পষ্ট হয়ে যাওয়ার পর। শুরুতে, সবকিছু যখন নতুন, তখনকার দ্বিধা এক জিনিস। এটা আরেক জিনিস। অনেকে মানলেই কিছু সত্য হয়ে যায়, আয়াত এমন কথা বলছে না। সা'দীর ব্যাখ্যায় প্রমাণ তর্ককারীদের সামনেই ছিল। সে প্রমাণে যাদের মন ভরেছে, তারাও সামনেই ছিল। তর্ক তবু থামেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the Sun Leaving Noon",
          "bn": "মাঝ আকাশ থেকে হেলে পড়া সূর্য"
        },
        "p": [
          {
            "en": "Hujjatuhum dahida: their argument is dahida. At-Tabari glosses the word with a pair, void and gone, and takes hujja here as their quarrel, the contention they press. The Muyassar repeats the pair. Ibn Kathir says simply void. As-Sa'di says void and pushed back, and supplies the reason: their argument contains a rejection of the truth, and whatever goes against the truth is false.",
            "bn": "হুজ্জাতুহুম দাহিদা: তাদের যুক্তি দাহিদা। তাবারী শব্দটির অর্থ দেন জোড়া কথায়: বাতিল, বিলীন। হুজ্জা বলতে তিনি এখানে বোঝেন তাদের ঝগড়া, যে বিবাদ তারা চালিয়ে যাচ্ছে। মুয়াসসারও একই জোড়া ব্যবহার করে। ইবন কাসীর শুধু বলেন, বাতিল। সা'দী বলেন, বাতিল ও প্রত্যাখ্যাত। কারণটাও জানান: তাদের যুক্তির ভেতরে আছে সত্যকে ফিরিয়ে দেওয়া, আর যা সত্যের উল্টো তা-ই বাতিল।"
          },
          {
            "en": "Al-Qurtubi goes to the pictures inside the word. Such an argument has no firmness, like a thing that slides out of its place. The same root serves for a slippery spot and for a foot that slips. The reflection on 40:5 follows that picture, where people argue with falsehood to make the truth slip. Here he adds one more: the root is also used of the sun, when it moves away from the middle of the sky.",
            "bn": "শব্দটার ভেতরের ছবিগুলো খুলে দেখান কুরতুবী। এমন যুক্তির কোনো স্থিরতা নেই, যেমন কোনো জিনিস নিজের জায়গা থেকে পিছলে যায়। একই ধাতু থেকে আসে পিচ্ছিল জায়গার নাম, পা পিছলানোর কথাও। ৪০:৫ আয়াতের আলোচনায় সেই ছবি আছে, যেখানে মিথ্যা দিয়ে তর্ক করে সত্যকে পিছলে ফেলার চেষ্টা চলে। এখানে তিনি আরেকটি ছবি যোগ করেন। সূর্য যখন মাঝ আকাশ থেকে সরে যায়, তখনও এই ধাতুর শব্দ বলা হয়।"
          },
          {
            "en": "The sun is a useful picture to keep. At midday it seems fixed overhead, and soon it has begun to go down, though nobody pushed it. An argument can have its noon too: the clever line, the laughing audience, the opponent with nothing to say. The lesson is ours and not al-Qurtubi's, but it follows his gloss. What has no firmness does not stay where it was, however high it stood.",
            "bn": "সূর্যের ছবিটা মনে রাখার মতো। দুপুরে মনে হয় সে মাথার উপর স্থির। একটু পরেই সে হেলতে শুরু করে, অথচ কেউ তাকে ঠেলেনি। তর্কেরও এমন দুপুর আসে: চোখা একটা কথা, শ্রোতাদের হাসি, সামনের মানুষটার মুখে জবাব নেই। এ শিক্ষা কুরতুবীর নয়, আমাদের। তবে তাঁর ব্যাখ্যার সঙ্গে মেলে। যার স্থিরতা নেই, সে যত উঁচুতেই থাকুক, সেখানে টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Void Where It Counts",
          "bn": "আসল বিচার যেখানে"
        },
        "p": [
          {
            "en": "'Inda rabbihim, with their Lord: the phrase says where the argument is void. Ibn Kathir glosses it as void with Allah. An argument which is void there may still do well here. It may win a room, gather followers or silence someone slower of speech. The verse does not deny any of that, and it does not appoint the listener as judge. It says their Lord, the Lord of the very people arguing, and in 42:15 the Prophet ﷺ was told to say that Allah is our Lord and your Lord.",
            "bn": "ইনদা রাব্বিহিম: তাদের রবের কাছে। যুক্তিটা কোথায় বাতিল, কথাটা তা-ই জানায়। ইবন কাসীরের ব্যাখ্যা, আল্লাহর কাছে বাতিল। সেখানে যা বাতিল, এখানে তা বেশ চলতেও পারে। আসর জিততে পারে, অনুসারী জোটাতে পারে, কথায় কাঁচা কাউকে চুপ করিয়ে দিতে পারে। আয়াত এসব অস্বীকার করে না, আবার শ্রোতাকে বিচারকের আসনেও বসায় না। আয়াত বলছে 'তাদের রব', অর্থাৎ যারা তর্ক করছে তাদেরও রব তিনি। ৪২:১৫ আয়াতেও নবী ﷺ-কে বলতে বলা হয়েছে, আল্লাহ আমাদের রব, তোমাদেরও রব।"
          },
          {
            "en": "Then comes the outcome: wa-'alayhim ghadabun wa-lahum 'adhabun shadid, upon them is wrath, and for them is a severe punishment. Al-Qurtubi places the wrath in this world and a lasting punishment in the next, and the Muyassar divides them the same way. At-Tabari names the punishment as that of the Fire. As-Sa'di links the two. The wrath is for their disobedience, and for turning away from Allah's proofs and denying them; the punishment is the effect of that wrath.",
            "bn": "এরপর পরিণতি: ওয়া আলাইহিম গাদাবুন ওয়া লাহুম আযাবুন শাদীদ, তাদের উপর গযব, আর তাদের জন্য কঠিন শাস্তি। কুরতুবীর মতে গযব এই দুনিয়ায়, আর আখিরাতে স্থায়ী শাস্তি। মুয়াসসারও এভাবেই ভাগ করে। তাবারী বলে দেন, শাস্তিটা আগুনের। দুটিকে জুড়ে দেন সা'দী। গযব তাদের নাফরমানির কারণে, আর আল্লাহর দলিল-প্রমাণ থেকে মুখ ফিরিয়ে সেগুলোকে মিথ্যা বলার কারণে। শাস্তি সেই গযবেরই ফল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Commentators Say Quarrel",
          "bn": "মুফাসসিরদের শব্দ ঝগড়া"
        },
        "p": [
          {
            "en": "Two verbs run through the comments on this verse. At-Tabari and al-Baghawi both explain the arguing with the verb khasama, to quarrel, and both turn hujja, the argument, into khusuma, the quarrel. Ibn Kathir and the Muyassar use jadala, to dispute. As-Sa'di describes what the arguers bring to it: void arguments, and doubts that contradict one another. None of these phrases describes a person who asks in order to understand. What is void with their Lord, in these glosses, is a quarrel kept up against something already made clear.",
            "bn": "এ আয়াতের তাফসীরগুলোতে দুটি ক্রিয়াপদ বারবার ফিরে আসে। তর্ক করা বোঝাতে তাবারী ও বাগাভী দুজনেই বলেন খাসামা, মানে ঝগড়া করা। হুজ্জা বা যুক্তিকেও দুজনে বলেন খুসুমা, মানে ঝগড়া। ইবন কাসীর আর মুয়াসসারের শব্দ জাদালা, মানে বিতর্ক করা। তর্ককারীরা কী নিয়ে আসে, সা'দী তা বলে দেন: বাতিল যুক্তি, আর এমন সব সংশয় যা একটা আরেকটার উল্টো। যে মানুষ বোঝার জন্য প্রশ্ন করে, এসব কথার কোনোটিই তার বর্ণনা নয়। এই ব্যাখ্যাগুলোতে তাদের রবের কাছে যা বাতিল, তা হলো স্পষ্ট হয়ে যাওয়া বিষয়ের বিরুদ্ধে চালিয়ে যাওয়া ঝগড়া।"
          },
          {
            "en": "So the verse is no ban on asking or explaining. The reflection on 42:15 has as-Sa'di's point that the People of the Book may still be engaged, in the best way, and the reflection on 40:5 has the line Ma'arif al-Qur'an draws between an honest enquiry and the disputing the Qur'an condemns. As for hadith, none of the commentaries read here attaches a report from the Prophet ﷺ to this verse, so none is quoted.",
            "bn": "প্রশ্ন করা বা বুঝিয়ে বলা তাই এ আয়াতে নিষেধ নয়। আহলে কিতাবের সঙ্গে উত্তম পন্থায় আলোচনা চলতে পারে, সা'দীর এ কথা আছে ৪২:১৫ আয়াতের আলোচনায়। সৎ জিজ্ঞাসা আর কুরআন যে বিতর্কের নিন্দা করে, এ দুইয়ের মাঝে মাআরিফুল কুরআন যে রেখা টানে, তা আছে ৪০:৫ আয়াতের আলোচনায়। আর হাদীস? এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো বর্ণনা জোড়েনি। তাই কোনো হাদীস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Charge Against Any People",
          "bn": "কোনো জাতির বিরুদ্ধে অভিযোগ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes people who kept disputing the truth after it had been made clear, and the reports that name groups speak of disputes in the Prophet's ﷺ own time. It licenses nothing against Jews, Christians or any other people, and nothing against any living person: no contempt, no hostility, no harm. Nor may a reader point at someone who disagrees, or who is still asking, and announce that Allah's wrath is on them. The verdict and the wrath in this verse are His alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই লোকদের কথা বলে, সত্য স্পষ্ট হওয়ার পরও যারা তা নিয়ে বিবাদ চালিয়ে গেছে। যেসব বর্ণনা কোনো দলের নাম নেয়, সেগুলো নবী ﷺ-এর যুগের বিবাদের কথা। ইহুদি, খ্রিস্টান বা অন্য কোনো জাতির বিরুদ্ধে, কিংবা জীবিত কোনো মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: অবজ্ঞা নয়, শত্রুতা নয়, ক্ষতিও নয়। কেউ ভিন্নমত পোষণ করলে বা এখনো প্রশ্ন করতে থাকলে তার দিকে আঙুল তুলে বলা যাবে না, এর উপর আল্লাহর গযব। এ আয়াতের রায় আর গযব, দুটোই একমাত্র তাঁর।"
          },
          {
            "en": "What it leaves the reader is a check on our own arguing. Before we argue again over something Allah has asked of us, three questions can be taken from the verse. Has this already been answered, and have I understood the answer? Am I trying to find out, or hoping to get back something I had before? And would my case still stand with my Lord, where no audience is clapping? If the honest reply to the last is no, the way back is short: stop defending the point, and answer the call.",
            "bn": "পাঠকের জন্য থাকে নিজের তর্ক যাচাই করার উপায়। আল্লাহর কোনো হুকুম নিয়ে আবার তর্ক তোলার আগে এ আয়াত থেকে তিনটি প্রশ্ন নেওয়া যায়। এর জবাব কি আগেই দেওয়া হয়েছে, আর আমি কি তা বুঝেছি? আমি কি জানতে চাইছি, নাকি ফেলে আসা কিছু ফিরে পেতে চাইছি? আমার রবের সামনে, যেখানে হাততালি দেওয়ার কেউ নেই, আমার যুক্তি কি টিকবে? শেষ প্রশ্নের সৎ উত্তর যদি 'না' হয়, ফেরার পথটা ছোট: যুক্তি আগলে রাখা ছেড়ে ডাকে সাড়া দিন।"
          }
        ]
      }
    ]
  },
  "42:17": {
    "sections": [
      {
        "h": {
          "en": "The Root of Every Proof",
          "bn": "সব দলিলের গোড়া"
        },
        "p": [
          {
            "en": "Allahu lladhi anzala l-kitaba bil-haqqi wal-mizan, wa ma yudrika la'alla s-sa'ata qarib: It is Allah who sent down the Book with the truth, and the Balance; and what would let you know? Perhaps the Hour is near. Eleven Arabic words in two halves: what Allah sent down, then a day no one can date. The verse before it, 42:16, says that those who argue about Allah after He has been answered have an argument void with their Lord.",
            "bn": "আল্লাহুল্লাযী আনযালাল কিতাবা বিলহাক্কি ওয়াল মীযান, ওয়া মা ইউদরীকা লাআল্লাস সাআতা কারীব: আল্লাহই সেই সত্তা, যিনি সত্যসহ কিতাব নাযিল করেছেন, আর মীযানও। আর তোমাকে কিসে জানাবে? হয়তো কিয়ামত কাছেই। আরবিতে ১১টি শব্দ, দুই ভাগে: আল্লাহ কী নাযিল করেছেন, তারপর এমন এক দিন, যার তারিখ কেউ বলতে পারে না। ঠিক আগের আয়াত ৪২:১৬ বলে, আল্লাহর ডাকে সাড়া দেওয়ার পরও যারা তাঁকে নিয়ে তর্ক করে, তাদের যুক্তি তাদের রবের কাছে অসার।"
          },
          {
            "en": "As-Sa'di explains the order. Having said that Allah's proofs are so clear that everyone with any good in him answered them, Allah now names their root and foundation, indeed the root of every proof He has brought to His servants: the Book and the Balance. In 42:15 the Prophet ﷺ was told to say that he believes in whatever Book Allah sent down and is commanded to be just among them. Both words, Book and justice, return here.",
            "bn": "সা'দী এই ক্রমের ব্যাখ্যা দেন। আল্লাহ আগে জানিয়েছেন, তাঁর দলিলগুলো এত স্পষ্ট যে যার মধ্যে সামান্য কল্যাণও আছে, সে-ই তাতে সাড়া দিয়েছে। এবার তিনি জানাচ্ছেন সেই দলিলের গোড়া ও ভিত্তি কী, বরং বান্দাদের কাছে পৌঁছানো সব দলিলের গোড়া: কিতাব আর মীযান। ৪২:১৫-এ নবী ﷺ-কে বলতে বলা হয়েছিল, আল্লাহ যে কিতাবই নাযিল করেছেন তিনি তাতে ঈমান এনেছেন, আর তাদের মাঝে ইনসাফ করতে তিনি আদিষ্ট। কিতাব আর ইনসাফ, দুটি কথাই এখানে ফিরে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Book, Sent With What",
          "bn": "কোন কিতাব, কিসের সঙ্গে"
        },
        "p": [
          {
            "en": "The commentators draw al-kitab at different widths. At-Tabari glosses it as this Book, meaning the Qur'an, and as-Sa'di likewise says the Book is this great Qur'an. Ibn Kathir takes it as the Books sent down from Him upon His prophets. Al-Qurtubi and al-Muyassar hold both together: the Qur'an and the rest of the revealed Books. Ma'arif al-Qur'an says the same in English, the Qur'an and all the previous revealed Books. None of them argues against another here; they simply draw the circle at different sizes.",
            "bn": "আল-কিতাব শব্দের পরিধি তাফসীরকারেরা একেকজন একেক মাপে টানেন। তাবারীর ব্যাখ্যায় এটা এই কিতাব, অর্থাৎ কুরআন। সা'দীও বলেন, কিতাব মানে এই মহান কুরআন। ইবন কাসীর ধরেন আল্লাহর কাছ থেকে তাঁর নবীদের উপর নাযিল হওয়া সব কিতাব। কুরতুবী ও মুয়াসসার দুটোকে একসঙ্গে রাখেন: কুরআন আর নাযিল হওয়া বাকি সব কিতাব। মাআরিফুল কুরআনও ইংরেজিতে একই কথা বলে, কুরআন এবং আগের সব আসমানী কিতাব। এখানে কেউ কারও বিরুদ্ধে যুক্তি দেননি। বৃত্তটা শুধু কেউ ছোট করে আঁকেন, কেউ বড় করে।"
          },
          {
            "en": "Bil-haqq, with the truth, is glossed just as variously. Al-Qurtubi and al-Muyassar both say bi-s-sidq, with truthfulness. As-Sa'di gives the fullest gloss: the Qur'an came down with the truth and contains truth, truthfulness and certainty; all of it is clear signs and plain proofs for every question about Allah and every article of belief, so it brought the best of questions and the clearest of evidence. Ma'arif al-Qur'an takes truth here to mean the divine religion mentioned above in the passage.",
            "bn": "বিলহাক্ক, অর্থাৎ সত্যসহ, এর ব্যাখ্যাও নানা রকম। কুরতুবী ও মুয়াসসার দুজনেই বলেন বিস-সিদক, মানে সত্যবাদিতার সঙ্গে। সবচেয়ে বিস্তারিত ব্যাখ্যা সা'দীর। তাঁর মতে কুরআন নাযিল হয়েছে সত্য নিয়ে, আর এর ভেতরে আছে সত্য, সততা ও নিশ্চিত জ্ঞান। এর পুরোটাই স্পষ্ট নিদর্শন আর পরিষ্কার দলিল, আল্লাহ সম্পর্কে প্রতিটি প্রশ্নে আর দ্বীনের প্রতিটি আকীদায়। তাই এ কিতাব এনেছে সবচেয়ে উত্তম বিষয় আর সবচেয়ে উজ্জ্বল প্রমাণ। মাআরিফুল কুরআনের মতে এখানে সত্য মানে আগের আয়াতগুলোতে বলা আল্লাহর দ্বীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice Called a Scale",
          "bn": "ইনসাফকে কেন পাল্লা বলা হয়"
        },
        "p": [
          {
            "en": "At-Tabari reads wal-mizan as a second thing sent down: and He sent down the mizan, which is justice, so that judgement among people is given with fairness and they are ruled by the ruling of Allah that He commanded in His Book. He adds that the people of interpretation said the same, and gives two chains. Mujahid, through Ibn Abi Najih, said of the phrase: justice. Qatada, through Ma'mar, said: the mizan is justice. Ibn Kathir names the same pair, Mujahid and Qatada, for justice and fairness.",
            "bn": "তাবারী ওয়াল মীযানকে পড়েন নাযিল হওয়া দ্বিতীয় জিনিস হিসেবে: আর তিনি নাযিল করেছেন মীযান, যা হলো ইনসাফ, যেন মানুষের মাঝে ন্যায্যভাবে ফয়সালা হয়, আর আল্লাহ তাঁর কিতাবে যে বিধানের হুকুম দিয়েছেন, সে বিধানেই তাদের বিচার হয়। তিনি যোগ করেন, তাফসীরের আলেমরাও একই কথা বলেছেন। প্রমাণে আনেন দুটি সনদ। ইবন আবী নাজীহের সূত্রে মুজাহিদ এই অংশ সম্পর্কে বলেছেন: ইনসাফ। মা'মারের সূত্রে কাতাদা বলেছেন: মীযান হলো ইনসাফ। ইবন কাসীরও এই দুজনের নাম নেন, মুজাহিদ ও কাতাদা, অর্থ দেন ইনসাফ ও ন্যায্যতা।"
          },
          {
            "en": "Al-Qurtubi assigns justice to Ibn 'Abbas and most commentators, and explains the name: justice is called a mizan because a scale is the instrument of fairness and justice. Al-Baghawi gives the same explanation, with equal treatment in place of justice, from Qatada, Mujahid and Muqatil, and adds from Ibn 'Abbas: Allah commanded full measure and forbade short-changing. Al-Muyassar keeps it brief: the mizan is justice, so that people are judged with fairness. Ma'arif al-Qur'an gives the word's literal sense, a weighing balance, and reports Ibn 'Abbas as taking it to mean equity and justice.",
            "bn": "কুরতুবী ইনসাফের অর্থটি ইবন আব্বাস (রাঃ) ও অধিকাংশ তাফসীরকারের বলে উল্লেখ করেন, আর নামের কারণও বলেন: ইনসাফকে মীযান বলা হয়, কারণ দাঁড়িপাল্লা হলো ন্যায্যতা ও ইনসাফের যন্ত্র। বাগাভী কাতাদা, মুজাহিদ ও মুকাতিল থেকে একই ব্যাখ্যা আনেন, শুধু ইনসাফের জায়গায় বলেন সমান আচরণ। সঙ্গে ইবন আব্বাস (রাঃ) থেকে যোগ করেন: আল্লাহ পুরো মাপে দেওয়ার হুকুম দিয়েছেন, কম দেওয়া নিষেধ করেছেন। মুয়াসসার সংক্ষেপে বলে: মীযান হলো ইনসাফ, যেন মানুষের বিচার ন্যায্যভাবে হয়। মাআরিফুল কুরআন শব্দটির আক্ষরিক অর্থ জানায়, ওজনের পাল্লা, আর বলে ইবন আব্বাস (রাঃ) এর অর্থ ধরেছেন ন্যায্যতা ও ইনসাফ।"
          },
          {
            "en": "Ibn Kathir then sets two other verses beside this verse. 57:25 says Allah sent His messengers with clear proofs and sent down with them the Book and the Balance so that people would uphold justice. 55:7 to 55:9 say He raised the heaven and set the Balance, so that people would not transgress in the balance, but keep the weight with equity and not make the balance fall short. Al-Qurtubi cites 57:25 as well. There, as here, the Book and the Balance arrive together.",
            "bn": "এরপর ইবন কাসীর এ আয়াতের পাশে আরও দুটি আয়াত রাখেন। ৫৭:২৫ বলে, আল্লাহ তাঁর রাসূলদের স্পষ্ট প্রমাণসহ পাঠিয়েছেন, আর তাঁদের সঙ্গে নাযিল করেছেন কিতাব ও মীযান, যেন মানুষ ইনসাফের উপর দাঁড়িয়ে থাকে। ৫৫:৭ থেকে ৫৫:৯ বলে, তিনি আকাশকে উঁচু করেছেন আর পাল্লা স্থাপন করেছেন, যেন মানুষ মাপে সীমা না ছাড়ায়, বরং ন্যায্যভাবে ওজন ঠিক রাখে আর পাল্লায় কম না দেয়। কুরতুবীও ৫৭:২৫ উদ্ধৃত করেন। সেখানেও, এখানকার মতোই, কিতাব আর মীযান একসঙ্গে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense, Scale, or Messenger",
          "bn": "প্রতিদান, পাল্লা, নাকি রাসূল"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records further readings, each introduced with it is said. In one, the mizan is what the Books set out that a person must act on; Qatada is quoted beside it, justice in what Allah commanded and forbade, and al-Qurtubi calls these sayings close in meaning. In another, the mizan is the recompense: reward for obedience and punishment for disobedience. In a third, backed with 57:25, it is the actual scale people weigh with, sent down from the sky and taught to His servants so that there be no wronging and short-changing among them.",
            "bn": "এরপর কুরতুবী আরও কয়েকটি মত উল্লেখ করেন, প্রতিটির শুরুতে 'বলা হয়েছে'। একটি মতে মীযান হলো কিতাবগুলোতে বর্ণিত সেই বিষয়, যার উপর আমল করা মানুষের জন্য জরুরি। এর পাশে কাতাদার কথা: আল্লাহ যা আদেশ করেছেন আর যা নিষেধ করেছেন, তাতে ইনসাফ। কুরতুবী বলেন, এ কথাগুলোর অর্থ কাছাকাছি। আরেক মতে মীযান হলো প্রতিদান: আনুগত্যের জন্য পুরস্কার, নাফরমানির জন্য শাস্তি। তৃতীয় এক মতে, যার সমর্থনে তিনি ৫৭:২৫ আনেন, এটা আসল দাঁড়িপাল্লা, যা দিয়ে মানুষ ওজন করে। আল্লাহ তা আকাশ থেকে নামিয়েছেন আর বান্দাদের এর ব্যবহার শিখিয়েছেন, যেন তাদের মাঝে জুলুম আর কম দেওয়ার কারবার না থাকে।"
          },
          {
            "en": "For that reading he quotes Mujahid: it is what people weigh with. Sending it down, he explains, means Allah inspiring His creation to know it and act by it. His last reading is that the mizan is Muhammad ﷺ, judging among you by Allah's Book. So Mujahid appears on two sides: at-Tabari gives him, with a chain, as saying justice; al-Qurtubi, as saying the scale itself; Ma'arif al-Qur'an, as saying full payment of everyone's rights and doing justice. The sources leave these readings side by side, and so does this article.",
            "bn": "এ মতের পক্ষে তিনি মুজাহিদের কথা আনেন: এটা সেই জিনিস, যা দিয়ে মানুষ ওজন করে। নাযিল করার অর্থ, তাঁর ব্যাখ্যায়, আল্লাহ সৃষ্টির অন্তরে ঢেলে দিয়েছেন যেন তারা এটা চেনে আর এ অনুযায়ী কাজ করে। তাঁর উল্লেখ করা শেষ মত হলো, মীযান মানে মুহাম্মাদ ﷺ, যিনি আল্লাহর কিতাব দিয়ে তোমাদের মাঝে ফয়সালা করেন। ফলে মুজাহিদের নাম দুই দিকেই পাওয়া যায়। তাবারী সনদসহ তাঁর কথা আনেন: ইনসাফ। কুরতুবীর বর্ণনায় তিনি বলেন: স্বয়ং দাঁড়িপাল্লা। মাআরিফুল কুরআনে তাঁর ব্যাখ্যা: প্রত্যেককে তার হক পুরোপুরি দেওয়া আর ইনসাফ করা। সংগৃহীত তাফসীরগুলো মতগুলোকে পাশাপাশিই রেখে দেয়, এই লেখাও তাই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing What Seems Unclear",
          "bn": "অস্পষ্ট বিষয় মাপার পাল্লা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the mizan most widely. It is justice, he says, and also judging by sound analogy and weighty reason. Every rational proof falls inside it: the signs in the horizons and in the self, the considerations the Shari'a weighs, the fit between rulings and their causes, the rulings and their wisdoms. All of this belongs to the mizan that Allah sent down and set among His servants, so that they weigh with it whatever seems unclear, and recognise the truth of what He told them and what His messengers told them.",
            "bn": "মীযানকে সবচেয়ে বিস্তৃত অর্থে পড়েন সা'দী। তাঁর মতে এটা ইনসাফ, আবার সঠিক কিয়াস আর ভারী যুক্তি দিয়ে বিচার করাও। বুদ্ধি দিয়ে বোঝা যায় এমন প্রতিটি দলিল এর ভেতরে পড়ে: দিগন্তে ছড়ানো নিদর্শন, মানুষের নিজের ভেতরের নিদর্শন, শরীয়ত যেসব দিক বিবেচনায় রাখে, বিধান আর তার কারণের মধ্যকার মিল, বিধান আর তার হিকমত। এর সবই সেই মীযানের অংশ, যা আল্লাহ নাযিল করেছেন আর বান্দাদের মাঝে স্থাপন করেছেন। উদ্দেশ্য, যা কিছু অস্পষ্ট লাগে তা যেন তারা এ দিয়ে মেপে নেয়, আর আল্লাহ ও তাঁর রাসূলগণ যা জানিয়েছেন তার সত্যতা যেন চিনে নিতে পারে।"
          },
          {
            "en": "Then comes a hard line. Whatever falls outside the Book and the Mizan yet is called a proof, a demonstration or an evidence is, in his words, false and self-contradicting, its roots corrupt and its structure fallen. That is clear, he says, to whoever has tested questions and their sources and can tell weightier proofs from weaker ones, and a proof from a mere doubt. As for whoever is taken in by ornate wording and gilded phrases, whose insight never reached the intended meaning, he is not of this field, and his agreement and disagreement count the same.",
            "bn": "এরপর তিনি একটি কঠিন কথা বলেন। কিতাব আর মীযানের বাইরে যা কিছুকে দলিল, প্রমাণ বা যুক্তি বলে চালানো হয়, তাঁর ভাষায় তা বাতিল ও স্ববিরোধী। এর শিকড় পচে গেছে, কাঠামো ভেঙে পড়েছে। তিনি বলেন, এটা সে-ই বোঝে, যে প্রশ্নগুলো আর সেগুলোর উৎস যাচাই করে দেখেছে, ভারী দলিল আর হালকা দলিলের পার্থক্য বোঝে, দলিল আর নিছক সংশয়ের তফাত ধরতে পারে। আর যে চাকচিক্যময় শব্দ আর রং চড়ানো বাক্যে ভুলে যায়, যার অন্তর্দৃষ্টি আসল অর্থ পর্যন্ত পৌঁছায় না, সে এ ময়দানের লোক নয়। সে একমত হোক বা দ্বিমত করুক, দুটোই সমান।"
          },
          {
            "en": "As-Sa'di names nobody in this passage, and this article aims his words at no school or group. Read as he frames them, they turn back on the reader: am I weighing a claim, or being carried along by how it sounds? Ma'arif al-Qur'an offers a different pairing of the verse's words. Truth, it says, points to Allah's rights over His servants, and the Balance to the rights human beings hold over each other. On that reading the verse covers both kinds of debt in a single breath.",
            "bn": "এ অংশে সা'দী কারও নাম নেননি, আর এই লেখাও তাঁর কথা কোনো মতবাদ বা দলের দিকে তাক করে না। তিনি যেভাবে বলেছেন সেভাবে পড়লে কথাগুলো পাঠকের দিকেই ফিরে আসে: আমি কি দাবিটা মেপে দেখছি, নাকি শুনতে ভালো লাগছে বলে ভেসে যাচ্ছি? মাআরিফুল কুরআন আয়াতের শব্দগুলোকে অন্যভাবে জোড়া বাঁধে। তার মতে সত্য শব্দটি বান্দার উপর আল্লাহর হকের দিকে ইঙ্গিত করে, আর মীযান ইঙ্গিত করে মানুষের উপর মানুষের হকের দিকে। এভাবে পড়লে এক আয়াতেই দুই ধরনের দেনার কথা এসে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Near, While You Do Not Know",
          "bn": "কাছেই, অথচ তুমি জানো না"
        },
        "p": [
          {
            "en": "Wa ma yudrika: at-Tabari renders it as and what thing lets you know and informs you; perhaps the Hour, in which the Resurrection is established, is near. Al-Muyassar says the same in nearly the same words. Al-Qurtubi puts the point bluntly: He did not tell him of it. As-Sa'di draws the consequence: its time is not known, nor when it will be established, so it is expected at every moment and its falling is feared.",
            "bn": "ওয়া মা ইউদরীকা: তাবারীর ভাষ্যে এর অর্থ, কোন জিনিস তোমাকে জানাবে, তোমাকে অবগত করবে? হয়তো সেই সময়, যখন কিয়ামত কায়েম হবে, কাছেই। মুয়াসসার প্রায় একই শব্দে একই কথা বলে। কুরতুবী কথাটা সরাসরি বলেন: আল্লাহ তাঁকে এর খবর দেননি। সা'দী এর ফলটা বলে দেন: এর সময় জানা নেই, কখন কায়েম হবে তাও জানা নেই। তাই প্রতিটি মুহূর্তেই এর আগমনের আশঙ্কা থাকে, এর আঘাতকে ভয় করতে হয়।"
          },
          {
            "en": "Al-Qurtubi also explains why the Hour follows the Balance. The phrase urges the listener to act by the Book, by justice and by fair dealing, and to act by the revealed laws, before the Day comes suddenly on which there is reckoning and the weighing of deeds, when full measure is paid to whoever gave full measure and short measure to whoever gave short. Then he glosses the closing words: near to you, while you do not know. His bridge runs from the mizan sent down now to the weighing of deeds on that Day.",
            "bn": "মীযানের পরেই কেন কিয়ামতের কথা, কুরতুবী তারও ব্যাখ্যা দেন। এ কথা শ্রোতাকে তাগিদ দেয় কিতাব অনুযায়ী, ইনসাফ আর সমতা অনুযায়ী আমল করতে, শরীয়তের বিধান মেনে চলতে, সেই দিন হঠাৎ এসে পড়ার আগেই, যেদিন হিসাব হবে আর আমল ওজন করা হবে। সেদিন যে পুরো মেপে দিয়েছে তাকে পুরো দেওয়া হবে, আর যে কম দিয়েছে তাকে কম। তারপর তিনি শেষ শব্দগুলোর ব্যাখ্যা দেন: তোমার কাছেই, অথচ তুমি জানো না। তাঁর এই সেতু এখন নাযিল হওয়া মীযান থেকে সেদিনের আমল ওজন পর্যন্ত বিস্তৃত।"
          },
          {
            "en": "As-Sa'di says the words were spoken to frighten those who hasten the Hour and deny it, the people 42:18 goes on to describe. Ibn Kathir finds three things in the phrase: encouragement towards the Hour, a warning of it, and a loosening of the world's hold; the abridged English has advice to think little of this world. None of the commentators offers a time, and the verse gives none. Their emphasis falls on the listener instead.",
            "bn": "সা'দী বলেন, এ কথা বলা হয়েছে তাদের ভয় দেখাতে, যারা কিয়ামতকে তাড়াতাড়ি ডেকে আনতে চায় আর একে অস্বীকার করে। ৪২:১৮ পরে এদের কথাই বলে। ইবন কাসীর এ বাক্যে তিনটি জিনিস দেখেন: কিয়ামতের দিকে আগ্রহ জাগানো, এ নিয়ে সতর্ক করা, আর দুনিয়ার প্রতি টান কমানো। সংক্ষিপ্ত ইংরেজি সংস্করণে শেষটি হলো দুনিয়াকে তুচ্ছ ভাবার উপদেশ। কোনো তাফসীরকার কোনো সময় বলেননি, আয়াতও বলেনি। তাঁদের মনোযোগ বরং শ্রোতার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qarib, Not Qariba",
          "bn": "কারীবা নয়, কারীব"
        },
        "p": [
          {
            "en": "A small grammatical question sits in the last word. As-sa'a, the Hour, is feminine, yet the word describing it is qarib, masculine, not qariba. Al-Qurtubi gives az-Zajjaj's answer: its feminine is not a real one, because the Hour is like the word time. So the sense is: perhaps the raising, or perhaps the coming of the Hour, is near. Al-Baghawi says much the same in fewer words: its feminine is not real, and the figure behind it is the time. He also quotes al-Kisa'i as saying: its coming is near.",
            "bn": "শেষ শব্দে একটি ছোট ব্যাকরণগত প্রশ্ন আছে। আস-সাআ, অর্থাৎ কিয়ামতের ক্ষণ, শব্দটি স্ত্রীলিঙ্গ। অথচ তার বিশেষণ কারীব, পুংলিঙ্গ, কারীবা নয়। কুরতুবী যাজ্জাজের জবাব উদ্ধৃত করেন: এর স্ত্রীলিঙ্গ আসল নয়, কারণ সাআ শব্দটি সময় অর্থের শব্দের মতো। তাই অর্থ দাঁড়ায়: হয়তো পুনরুত্থান, কিংবা কিয়ামতের আগমন, কাছেই। বাগাভী আরও কম কথায় প্রায় একই কথা বলেন: এর স্ত্রীলিঙ্গ আসল নয়, আর এর পেছনের রূপকটি হলো সময়। তিনি কিসাঈর কথাও আনেন: এর আগমন কাছে।"
          },
          {
            "en": "Al-Qurtubi reports al-Kisa'i differently: qarib is a description used for masculine, feminine and plural alike, with one meaning and one form. His evidence is 7:56, inna rahmata llahi qaribun mina l-muhsinin, the mercy of Allah is near to those who do good, where rahma is feminine and the word is still qarib, and a line of poetry in which a group says of itself, we were qarib. The point is small, but the commentators weigh even a letter left off.",
            "bn": "কুরতুবী কিসাঈর মত অন্যভাবে উল্লেখ করেন: কারীব এমন বিশেষণ, যা পুংলিঙ্গ, স্ত্রীলিঙ্গ আর বহুবচন সবার জন্য একই অর্থে, একই রূপে ব্যবহৃত হয়। প্রমাণ হিসেবে তিনি আনেন ৭:৫৬, ইন্না রাহমাতাল্লাহি কারীবুম মিনাল মুহসিনীন: আল্লাহর রহমত সৎকর্মশীলদের কাছেই। সেখানে রাহমা শব্দটি স্ত্রীলিঙ্গ, তবু বিশেষণ কারীব। আরও আনেন একটি কবিতার চরণ, যেখানে একদল লোক নিজেদের সম্পর্কে বলে, আমরা ছিলাম কারীব। বিষয়টা ছোট, কিন্তু তাফসীরকারেরা বাদ পড়া একটি বর্ণকেও মেপে দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked When, Answered How",
          "bn": "প্রশ্ন কবে, উত্তর প্রস্তুতি"
        },
        "p": [
          {
            "en": "Al-Baghawi records from Muqatil, with no chain, that the Prophet ﷺ mentioned the Hour while some mushrikun were with him; they asked in denial when it would be, and Allah sent down this verse. It appears in none of the other commentaries fetched for this verse, so it stays a report Muqatil gives, not an established occasion of revelation. The people in it, like the hasteners of 42:18, are described as the text describes them, and that description licenses nothing against any living person or community.",
            "bn": "বাগাভী মুকাতিলের বরাতে, কোনো সনদ ছাড়া, উল্লেখ করেন: নবী ﷺ কিয়ামতের কথা বলছিলেন, তখন তাঁর কাছে কয়েকজন মুশরিক ছিল। তারা অস্বীকারের সুরে জিজ্ঞেস করল, কিয়ামত কবে হবে? তখন আল্লাহ এ আয়াত নাযিল করেন। এ আয়াতের জন্য সংগৃহীত অন্য কোনো তাফসীরে এ বর্ণনা নেই। তাই এটা মুকাতিলের দেওয়া একটি বর্ণনা হিসেবেই থাকে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। এতে যাদের কথা এসেছে, তারা আর ৪২:১৮-এর তাড়াহুড়াকারীরা, বর্ণনায় যেমন আছে, তেমনভাবেই উল্লেখিত। এ বর্ণনা জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Ibn Kathir, in his grouped commentary on 42:16 to 42:18, comments on the believers knowing the Hour is true and adds that many chains, reaching mutawatir, report a man asking the Messenger ﷺ when it would come. Al-Bukhari 6171 has, in the Dar-us-Salam English: \"Narrated Anas bin Malik: A man asked the Prophet (ﷺ) \"When will the Hour be established O Allah's Messenger (ﷺ)?\" The Prophet (ﷺ) said, \"What have you prepared for it?\" The man said, \"I haven't prepared for it much of prayers or fast or alms, but I love Allah and His Apostle.\" The Prophet (ﷺ) said, \"You will be with those whom you love.\"\"",
            "bn": "ইবন কাসীর ৪২:১৬ থেকে ৪২:১৮ পর্যন্ত আয়াতগুলোর সম্মিলিত তাফসীরে, মুমিনরা কিয়ামতকে সত্য বলে জানে, এ কথার পাশে উল্লেখ করেন: বহু সনদে, মুতাওয়াতিরের স্তরে পৌঁছে বর্ণিত হয়েছে যে, এক ব্যক্তি রাসূল ﷺ-কে জিজ্ঞেস করেছিল কিয়ামত কবে আসবে। বুখারীর ৬১৭১ নম্বর বর্ণনায় আছে: আনাস ইবন মালিক (রাঃ) বলেন, এক ব্যক্তি নবী ﷺ-কে জিজ্ঞেস করল: হে আল্লাহর রাসূল, কিয়ামত কবে কায়েম হবে? নবী ﷺ বললেন: তুমি এর জন্য কী প্রস্তুতি নিয়েছ? লোকটি বলল: এর জন্য বেশি নামায, রোযা বা সাদাকা জোগাড় করিনি, তবে আমি আল্লাহ ও তাঁর রাসূলকে ভালোবাসি। নবী ﷺ বললেন: তুমি যাকে ভালোবাসো, তার সঙ্গেই থাকবে (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih, and that is the grading. Ibn Kathir draws the lesson in his own words: the point is that the Prophet ﷺ did not answer the question about when the Hour would happen, but commanded the man to prepare for it. He adds the shorter saying, \"A man will be with those whom he loves,\" and calls it mutawatir beyond doubt; al-Bukhari 6168 has it as \"Everyone will be with those whom he loves.\" The report concerns the Hour in general and is not tied to this verse's revelation. 42:20, on the two harvests, carries the thread on.",
            "bn": "বুখারী এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন, এটাই এর মান। ইবন কাসীর নিজের ভাষায় শিক্ষাটা বের করেন: মূল কথা হলো, কিয়ামত কবে হবে, নবী ﷺ সে প্রশ্নের জবাব দেননি, বরং লোকটিকে এর জন্য প্রস্তুত হতে বলেছেন। তিনি ছোট আরেকটি বাণীও আনেন, মানুষ তার সঙ্গেই থাকবে যাকে সে ভালোবাসে, আর একে নিঃসন্দেহে মুতাওয়াতির বলেন। বুখারীর ৬১৬৮ নম্বরে তা এসেছে এভাবে: প্রত্যেকে তার সঙ্গেই থাকবে, যাকে সে ভালোবাসে (আমাদের অনুবাদ)। বর্ণনাটি সাধারণভাবে কিয়ামত নিয়ে, এ আয়াতের নাযিলের সঙ্গে বাঁধা নয়। দুই ফসলের কথা বলে ৪২:২০ এ সূত্রটিকে সামনে এগিয়ে নেয়।"
          }
        ]
      }
    ]
  },
  "42:19": {
    "sections": [
      {
        "h": {
          "en": "Between the Hour and the Harvest",
          "bn": "কিয়ামত আর ফসলের মাঝখানে"
        },
        "p": [
          {
            "en": "Allahu latifun bi-'ibadihi, yarzuqu man yasha'u, wa huwa al-qawiyyu al-'aziz: Allah is Latif with His servants; He provides for whom He wills; and He is the Strong, the Mighty. Nine Arabic words, set at a turn in the passage. 42:17 says that Allah sent down the Book with the truth, and the Balance, and that the Hour may be near. 42:18 sets two responses side by side: those who do not believe ask to hasten it, while the believers fear it and know it is true. Those hasteners are a description; the verse licenses nothing against any living person or community.",
            "bn": "আল্লাহু লাতীফুন বিইবাদিহী, ইয়ারযুকু মান ইয়াশাউ, ওয়া হুয়াল কাওয়িয়্যুল আযীয: আল্লাহ তাঁর বান্দাদের প্রতি লাতীফ; যাকে চান রিযিক দেন; আর তিনি প্রবল, পরাক্রমশালী। আরবিতে মাত্র নয়টি শব্দ, আর আয়াতটি বসেছে আলোচনার একটা মোড়ে। ৪২:১৭ বলছে, আল্লাহই সত্যসহ কিতাব নাজিল করেছেন, সঙ্গে মীযান, আর কিয়ামত হয়তো কাছেই। ৪২:১৮ পাশাপাশি রাখে দুই রকম সাড়া। যারা ঈমান আনে না, তারা কিয়ামত তাড়াতাড়ি চায়। মুমিনরা তাকে ভয় করে, আর জানে তা সত্য। তাড়া দেওয়া ওই লোকদের কথা এখানে শুধু একটা বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "After this verse, 42:20 speaks of two harvests: whoever wants the harvest of the Hereafter is given increase in it, and whoever wants the harvest of this world is given some of it and has no share in the Hereafter. Ibn Kathir, in the abridged English, adds that in this world such a person is given if Allah wills, and if He does not will, he gains neither. Two echoes inside the surah are worth a line each: man yasha' recalls 42:13, where Allah chooses for Himself whom He wills, and 'ibadihi returns in 42:25, where He accepts repentance from His servants.",
            "bn": "এ আয়াতের পরেই ৪২:২০ দুই ফসলের কথা বলে। যে আখিরাতের ফসল চায়, তার ফসলে বাড়তি দেওয়া হয়। যে দুনিয়ার ফসল চায়, তাকে তার কিছু দেওয়া হয়, কিন্তু আখিরাতে তার কোনো ভাগ থাকে না। ইবন কাসীর সংক্ষিপ্ত ইংরেজি সংস্করণে যোগ করেন: দুনিয়াতেও আল্লাহ চাইলে তাকে দেন, না চাইলে সে দুটোর কোনোটিই পায় না। সূরার ভেতরে দুটি প্রতিধ্বনি এক লাইন করে বলা যায়। মান ইয়াশা কথাটি মনে করিয়ে দেয় ৪২:১৩, যেখানে আল্লাহ যাকে চান নিজের জন্য বেছে নেন। আর ইবাদিহী শব্দটি ফিরে আসে ৪২:২৫ আয়াতে, যেখানে তিনি তাঁর বান্দাদের তওবা কবুল করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Solicitous, Generous, Gentle",
          "bn": "যত্নবান, সদাশয়, কোমল"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi open with the same three glosses, each a single word with its preposition. Ibn Abbas: hafiyyun bihim, solicitous toward them, attentive in His care. Ikrimah: barrun bihim, generous in doing them good. As-Suddi: rafiq, gentle, which al-Qurtubi gives as rafiqun bihim, gentle with them. Ma'arif al-Qur'an renders the first two in English as kind and benefactor. Translators of the verse divide in the same way: the English translation shown with it here says Subtle, while the Bengali gives meherban, kind.",
            "bn": "বাগাভী আর কুরতুবী দুজনেই শুরু করেন একই তিনটি ব্যাখ্যা দিয়ে। প্রতিটি মাত্র একটি শব্দ, সঙ্গে তার অব্যয়। ইবন আব্বাস (রাঃ) বলেন: হাফিয়্যুন বিহিম, তাদের প্রতি যত্নবান, খোঁজখবর রাখেন। ইকরিমা বলেন: বাররুন বিহিম, তাদের প্রতি সদাশয়, ভালো করে যান। সুদ্দী বলেন: রাফীক, কোমল। কুরতুবীর বর্ণনায় শব্দটি রাফীকুন বিহিম, তাদের সঙ্গে কোমল। মাআরিফুল কুরআন প্রথম দুটির ইংরেজি করেছে দয়ালু আর উপকারী। আয়াতের অনুবাদকেরাও এভাবে দুই দিকে যান। এখানে আয়াতের সঙ্গে দেওয়া ইংরেজি অনুবাদে আছে সূক্ষ্ম, আর বাংলা অনুবাদে আছে মেহেরবান।"
          },
          {
            "en": "Muqatil's gloss ties the word to the clause after it. He is Latif with the righteous and the sinner alike, al-Qurtubi reports, in that He did not kill them by hunger for their sins; al-Baghawi words it as did not destroy them by hunger. Al-Baghawi then reads yarzuqu man yasha' through that gloss, pointing to the same phrase in 2:212: everyone Allah provides for, believer or disbeliever, and every being with a soul, is among those He wills to provide for. Ma'arif al-Qur'an gives Muqatil's point in English: even disbelievers and sinners keep receiving His worldly blessings.",
            "bn": "মুকাতিলের ব্যাখ্যা শব্দটিকে পরের অংশের সঙ্গে জুড়ে দেয়। কুরতুবী তাঁর কথা আনেন এভাবে: তিনি নেককার আর গুনাহগার দুজনের প্রতিই লাতীফ, কারণ তাদের গুনাহের জন্য তিনি তাদের না খাইয়ে মেরে ফেলেননি। বাগাভীর ভাষায়, ক্ষুধায় ধ্বংস করে দেননি। এরপর বাগাভী এই ব্যাখ্যার আলোয় পড়েন ইয়ারযুকু মান ইয়াশা, আর একই কথার জন্য দেখান ২:২১২। আল্লাহ যাকেই রিযিক দেন, মুমিন হোক বা কাফির, কিংবা যেকোনো প্রাণী, সে তাদেরই একজন যাদের রিযিক দিতে আল্লাহ চেয়েছেন। মাআরিফুল কুরআন মুকাতিলের কথাটা বলেছে এভাবে: কাফির আর গুনাহগারও তাঁর দুনিয়ার নিয়ামত পেতেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reaching the Good Unnoticed",
          "bn": "অজান্তে কল্যাণে পৌঁছে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di begins with why the verse is said at all: Allah tells of His lutf with His servants so that they may know Him and love Him, and place themselves in the path of His gentleness and generosity. Then he defines the attribute. Lutf, one of His descriptions, means the One who perceives what lies in hearts and what is kept secret, and who brings His servants, the believers especially, to what holds good for them by ways they neither know nor expect. Two things sit in that definition: a knowing that reaches the hidden, and a bringing that goes unnoticed.",
            "bn": "সা'দী শুরু করেন আয়াতটি কেন বলা হলো তা দিয়ে। আল্লাহ বান্দাদের প্রতি তাঁর লুতফের খবর দেন, যাতে তারা তাঁকে চেনে, তাঁকে ভালোবাসে, আর তাঁর লুতফ ও দানের পথে নিজেদের দাঁড় করায়। এরপর তিনি গুণটির সংজ্ঞা দেন। লুতফ আল্লাহর একটি সিফাত। এর অর্থ, তিনি অন্তরের কথা আর গোপন বিষয় জানেন, আর বান্দাদের, বিশেষ করে মুমিনদের, তাদের কল্যাণের দিকে পৌঁছে দেন এমন পথে, যা তারা জানে না, ভাবতেও পারে না। তাঁর সংজ্ঞায় তাই দুটি জিনিস আছে: গোপন পর্যন্ত পৌঁছানো জ্ঞান, আর টের না পাওয়ার মতো করে পৌঁছে দেওয়া।"
          },
          {
            "en": "His examples are concrete. Part of His lutf with the believing servant is that He guides him to good by a guidance that never crossed his mind, through means He makes easy: a nature made to love the truth and yield to it, and His prompting of the noble angels to make the believers firm, urge them to good, and cast into their hearts an attraction to the truth that moves them to follow it. Another is that He commanded the believers to worship together, by which their resolve grows strong, their aspirations rise, and they compete in good and follow one another's example.",
            "bn": "তাঁর উদাহরণগুলো একেবারে বাস্তব। মুমিন বান্দার প্রতি লুতফের একটি হলো, তিনি তাকে এমনভাবে কল্যাণের পথ দেখান, যা তার মাথায়ও আসেনি। এর জন্য তিনি উপায় সহজ করে দেন। তার স্বভাবে সত্যের প্রতি ভালোবাসা আর সত্যের কাছে নত হওয়ার টান দিয়ে দেন। সম্মানিত ফেরেশতাদের নির্দেশ দেন মুমিনদের অবিচল রাখতে, ভালো কাজে উৎসাহ দিতে, আর তাদের অন্তরে সত্যকে এমন সুন্দর করে তুলে ধরতে, যাতে তারা তা মেনে চলে। আরেকটি লুতফ হলো, তিনি মুমিনদের একসঙ্গে ইবাদতের হুকুম দিয়েছেন। এতে তাদের সংকল্প মজবুত হয়, হিম্মত জাগে, নেক কাজে প্রতিযোগিতা হয়, আর একে অন্যকে দেখে শেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Less Is the Kindness",
          "bn": "কম দেওয়াতেই যখন দয়া"
        },
        "p": [
          {
            "en": "His third example reaches the middle clause. Part of His lutf, as-Sa'di says, is that He sets in His servant's way every cause that holds him back and stands between him and sins. So when Allah knows that the world, wealth, leadership and the like, the things worldly people compete for, would cut His servant off from obeying Him, or carry him into heedlessness of Him or into disobedience, He turns those things away from him and straitens his provision. That, he says, is why the verse says here: He provides for whom He wills, as His wisdom and His lutf require.",
            "bn": "তাঁর তৃতীয় উদাহরণ আয়াতের মাঝের অংশে গিয়ে পৌঁছায়। সা'দী বলেন, লুতফের একটি দিক হলো, বান্দাকে গুনাহ থেকে আটকে রাখে আর গুনাহের মাঝে দেয়াল হয়ে দাঁড়ায়, এমন প্রতিটি উপায় তিনি তার পথে রেখে দেন। দুনিয়া, সম্পদ, নেতৃত্ব, দুনিয়াদাররা যা নিয়ে কাড়াকাড়ি করে, আল্লাহ যদি জানেন এসব তাঁর বান্দাকে আনুগত্য থেকে ছিন্ন করবে, তাঁর ব্যাপারে গাফিল করবে বা নাফরমানিতে টেনে নেবে, তবে তিনি সেগুলো তার থেকে সরিয়ে দেন, তার রিযিক মেপে কম করে দেন। সা'দী বলেন, এ কারণেই এখানে বলা হয়েছে: যাকে চান রিযিক দেন, তাঁর হিকমত আর লুতফ যেমন দাবি করে।"
          },
          {
            "en": "The surah returns to this in 42:27: if Allah were to spread provision wide for His servants, they would transgress in the land, but He sends it down in the measure He wills. None of the commentaries fetched for 42:19 cites that verse here, so it stands as the Qur'an's own echo, not as anyone's reading of this line. Beside as-Sa'di's words, it gives a reader a reason to look again at something withheld, a post not given or an income that stayed small, before deciding that it was only loss.",
            "bn": "সূরাটি এ কথায় ফিরে আসে ৪২:২৭ আয়াতে: আল্লাহ যদি বান্দাদের জন্য রিযিক অঢেল করে দিতেন, তারা পৃথিবীতে সীমালঙ্ঘন করত, কিন্তু তিনি যে পরিমাণ চান মেপে নাজিল করেন। ৪২:১৯ নিয়ে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে ওই আয়াত উল্লেখ করেনি। তাই এটি কুরআনের নিজের প্রতিধ্বনি, এ আয়াতের কারও ব্যাখ্যা নয়। সা'দীর কথার পাশে রাখলে এটি পাঠককে একটা কারণ দেয়। যা পাওয়া হয়নি, না পাওয়া কোনো পদ বা ছোট হয়ে থাকা আয়, তা নিছক ক্ষতি বলে ধরে নেওয়ার আগে আরেকবার ভেবে দেখার কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgetting No One, Widening for Some",
          "bn": "কেউ বাদ নয়, কারও জন্য প্রশস্ত"
        },
        "p": [
          {
            "en": "Ibn Kathir starts from the widest circle. Allah tells here of His lutf with His creation in providing for them to the very last of them; He forgets none of them, and the righteous and the sinner are alike in His provision. He cites 11:6, that there is no creature moving on the earth but its provision rests on Allah, who knows its dwelling and its place of deposit, all in a clear record, and says the verse has many parallels. Then he glosses yarzuqu man yasha' more narrowly: He gives abundantly to whom He wills.",
            "bn": "ইবন কাসীর শুরু করেন সবচেয়ে বড় পরিসর থেকে। আল্লাহ এখানে সৃষ্টির প্রতি তাঁর লুতফের খবর দিচ্ছেন। তিনি একেবারে শেষজন পর্যন্ত সবাইকে রিযিক দেন, কাউকে ভোলেন না। রিযিকের বেলায় নেককার আর গুনাহগার সমান। এর সমর্থনে তিনি আনেন ১১:৬: পৃথিবীতে চলাফেরা করে এমন প্রতিটি প্রাণীর রিযিক আল্লাহর দায়িত্বে, তিনি জানেন তার থাকার জায়গা আর রেখে দেওয়ার জায়গা, সবই এক স্পষ্ট কিতাবে লেখা। তিনি বলেন, এর মতো আয়াত আরও অনেক আছে। তারপর ইয়ারযুকু মান ইয়াশা-র ব্যাখ্যা দেন সরু করে: যাকে চান, তাকে প্রশস্ত করে দেন।"
          },
          {
            "en": "At-Tabari makes the clause two-sided: Allah, possessor of lutf with His servants, provides for whom He wills, widening it for him, and straitens it for whom He wills among them. The Muyassar says the same and adds that it follows His wisdom. Al-Qurtubi has He provides for whom He wills and deprives whom He wills. So the readings differ in emphasis. Al-Baghawi, with Muqatil, counts every creature that is fed among those Allah willed to feed; Ibn Kathir, at-Tabari and the Muyassar read it as being about the measure each is given: widened for some and, in at-Tabari and the Muyassar, straitened for others.",
            "bn": "তাবারী অংশটিকে দুই দিক থেকে দেখেন। বান্দাদের প্রতি লুতফের অধিকারী আল্লাহ যাকে চান রিযিক দেন, তার জন্য প্রশস্ত করেন। আর তাদের মধ্যে যার জন্য চান, সংকুচিত করেন। মুয়াসসারও একই কথা বলে, সঙ্গে যোগ করে যে এটা তাঁর হিকমত অনুযায়ী। কুরতুবীর ভাষায়: যাকে চান রিযিক দেন, যাকে চান বঞ্চিত করেন। ফলে জোরের জায়গায় পাঠগুলো আলাদা। মুকাতিলের সঙ্গে বাগাভী ধরেন, যে প্রাণীই খাবার পায়, সে তাদের একজন যাদের খাওয়াতে আল্লাহ চেয়েছেন। ইবন কাসীর, তাবারী আর মুয়াসসার অংশটিকে পড়েন কে কতটা পায়, সে প্রসঙ্গে। কারও জন্য প্রশস্ত, আর তাবারী ও মুয়াসসারের মতে কারও জন্য সংকুচিত।"
          },
          {
            "en": "Ma'arif al-Qur'an raises the question directly. If Allah provides for every creature without exception, even animals on land and in the water whom no one knows, why does the verse say whom He wills? It answers from Tafsir Mazhari. Provision comes in countless kinds; what is necessary is given to all, while particular kinds are shared out in degrees and amounts set by His wisdom. One person is given more wealth, one more health and strength, one more learning, one something else, so that each depends on another, and that dependence, it says, moves people to help one another and is the foundation of human civilisation.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটা সরাসরি তোলে। আল্লাহ যদি সব প্রাণীকে কোনো ব্যতিক্রম ছাড়াই রিযিক দেন, এমনকি জলে-স্থলে এমন প্রাণীকেও যাদের কেউ চেনে না, তবে আয়াত কেন বলছে যাকে চান? উত্তরটা সে নেয় তাফসীরে মাযহারী থেকে। রিযিকের ধরন অগণিত। যা না হলেই নয়, তা সবাই পায়। আর বিশেষ কিছু ধরন তিনি তাঁর হিকমত অনুযায়ী মাত্রা আর পরিমাণ ঠিক করে বণ্টন করেন। একজন পায় বেশি সম্পদ, আরেকজন বেশি স্বাস্থ্য ও শক্তি, কেউ বেশি জ্ঞান, কেউ অন্য কিছু। এভাবে প্রত্যেকে অন্যের উপর নির্ভর করে। মাআরিফুল কুরআন বলে, এই নির্ভরতাই মানুষকে পরস্পরের সাহায্যে টানে, আর এটাই মানব সভ্যতার ভিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Handed Over at Once",
          "bn": "সবটা একবারে নয়"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi both report a saying of Ja'far, whom al-Baghawi calls Ja'far as-Sadiq and al-Qurtubi names in full as Ja'far ibn Muhammad ibn Ali ibn al-Husayn. Lutf in provision, he said, has two sides: He made your provision from good and wholesome things, and He did not hand it to you all at once. Al-Qurtubi's version adds the reason: lest you squander it. Ma'arif al-Qur'an, citing Mazhari and Qurtubi, gives the first side as supplying each living being with what it needs, and the reason for the second as practical: otherwise keeping it safe would not be feasible.",
            "bn": "বাগাভী আর কুরতুবী দুজনেই জা'ফরের একটি কথা আনেন। বাগাভী তাঁকে বলেন জা'ফর সাদিক, আর কুরতুবী পুরো নাম দেন জা'ফর ইবন মুহাম্মাদ ইবন আলী ইবনুল হুসাইন। তিনি বলেছেন, রিযিকে লুতফ দুই দিক থেকে। এক, তিনি আপনার রিযিক রেখেছেন পবিত্র ও উত্তম জিনিসে। দুই, তিনি তা একবারে আপনার হাতে তুলে দেননি। কুরতুবীর বর্ণনায় কারণটাও আছে: যাতে আপনি তা উড়িয়ে না দেন। মাআরিফুল কুরআন মাযহারী আর কুরতুবীর বরাতে প্রথম দিকটা বলে এভাবে: প্রতিটি প্রাণীকে তার প্রয়োজনমতো দেওয়া। আর দ্বিতীয়টির কারণ দেয় বাস্তব: নইলে তা সামলে রাখা সম্ভব হতো না।"
          },
          {
            "en": "Al-Qurtubi then looks at the inequality itself. There is wisdom, he says, in favouring some people with wealth: that some should need others, as in 43:32, where some take others into their service, and this, he says, was lutf with the servants. He adds a second reason, that the rich are tested by the poor and the poor by the rich, quoting 25:20: and We made some of you a trial for others; will you be patient? On his reading, a gap in means is not outside the verse. It is one of the things the verse is speaking about.",
            "bn": "এরপর কুরতুবী তাকান বৈষম্যটার দিকেই। তিনি বলেন, কিছু মানুষকে সম্পদে এগিয়ে রাখার মধ্যে হিকমত আছে। একজনের যেন আরেকজনকে দরকার হয়, যেমন ৪৩:৩২ বলছে, যাতে তারা একে অন্যকে কাজে লাগাতে পারে। কুরতুবীর মতে, এটাও বান্দাদের প্রতি লুতফ। আরেকটি কারণও তিনি দেন: ধনীকে পরীক্ষা করা হয় গরিব দিয়ে, গরিবকে ধনী দিয়ে। এর জন্য আনেন ২৫:২০: আর আমি তোমাদের একজনকে আরেকজনের জন্য পরীক্ষা বানিয়েছি, তোমরা কি সবর করবে? তাঁর পাঠে সামর্থ্যের ফারাক আয়াতের বাইরের কিছু নয়। আয়াত যা নিয়ে কথা বলছে, এটা তারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Read Many Ways",
          "bn": "এক নামের নানা পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more glosses than anyone else here. Al-Qurazi said He is Latif with them at the presentation and the reckoning. Al-Husayn ibn al-Fadl said Latif with them in the Qur'an, in setting it out in detail and explaining it. Al-Junayd said Latif with His friends until they came to know Him, and had He been Latif with His enemies they would not have denied Him. Muhammad ibn Ali al-Kattani said the Latif is gentle with whichever servant takes refuge in Him: when he despairs of people and relies on Him and turns back, He accepts him and turns towards him.",
            "bn": "এখানে সবচেয়ে বেশি ব্যাখ্যা জড়ো করেছেন কুরতুবী। কুরাযী বলেছেন, হাজির করা আর হিসাব নেওয়ার সময় তিনি তাদের প্রতি লাতীফ। হুসাইন ইবনুল ফাদল বলেছেন, কুরআনে, তার বিস্তারিত বিবরণ আর ব্যাখ্যায় তিনি তাদের প্রতি লাতীফ। জুনাইদ বলেছেন, তিনি তাঁর ওলীদের প্রতি লাতীফ, শেষে তারা তাঁকে চিনেছে। শত্রুদের প্রতি লাতীফ হলে তারা তাঁকে অস্বীকার করত না। মুহাম্মাদ ইবন আলী কাত্তানী বলেছেন, লাতীফ তিনি, যিনি আশ্রয় নেওয়া বান্দার প্রতি কোমল। মানুষের কাছ থেকে নিরাশ হয়ে বান্দা যখন তাঁর উপর ভরসা করে ফিরে আসে, তখন তিনি তাকে কবুল করেন, তার দিকে মনোযোগ দেন।"
          },
          {
            "en": "Then comes a run of sayings he introduces only with it was said. The Latif is He who makes His servants' merits known and covers their faults; who accepts the little and gives the abundant; who mends the broken and eases the hard; who does not hasten against whoever disobeys Him nor disappoint whoever hopes in Him; who pardons whoever slips; who has mercy on whoever has no mercy on himself. He notes that he gave the views of Abu al-'Aliya and al-Junayd under Surat al-An'am, where the name occurs at 6:103, the subject of its own article.",
            "bn": "এরপর একের পর এক কিছু কথা আসে, যা তিনি শুধু 'বলা হয়েছে' বলে আনেন। লাতীফ তিনি, যিনি বান্দার গুণ প্রকাশ করেন আর দোষ ঢেকে রাখেন। অল্প কবুল করেন, অঢেল দেন। ভাঙাকে জোড়া দেন, কঠিনকে সহজ করেন। নাফরমানকে শাস্তি দিতে তাড়াহুড়া করেন না, আর যে আশা রাখে তাকে নিরাশ করেন না। যে পা পিছলে ফেলে তাকে মাফ করেন। যে নিজের উপর দয়া করে না, তার উপরও দয়া করেন। কুরতুবী জানান, আবুল আলিয়া আর জুনাইদের মত তিনি সূরা আনআমে আগেই এনেছেন। সেখানে নামটি এসেছে ৬:১০৩ আয়াতে, যা নিয়ে আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Strength and Might",
          "bn": "শেষে দুটি নাম"
        },
        "p": [
          {
            "en": "The verse ends wa huwa al-qawiyyu al-'aziz. At-Tabari explains al-Qawiyy as the One whom no possessor of strength can overcome, and whom no one can hold off when He wills to punish; al-'Aziz as mighty in His retribution when He takes it on those who disobey Him. The Muyassar reads them the same way: al-Qawiyy, to whom all strength belongs, and al-'Aziz in His retribution on the disobedient. Ibn Kathir gives one line: nothing can render Him incapable. As-Sa'di says all strength is His, no created being has any might or power except through Him, and all things are subject to Him.",
            "bn": "আয়াত শেষ হয় ওয়া হুয়াল কাওয়িয়্যুল আযীয দিয়ে। তাবারী আল-কাওয়ী-র ব্যাখ্যা দেন: শক্তিধর কেউ তাঁকে হারাতে পারে না, আর তিনি শাস্তি দিতে চাইলে কেউ তাঁকে ঠেকাতে পারে না। আল-আযীয, অর্থাৎ নাফরমানদের থেকে প্রতিশোধ নেওয়ার সময় তিনি পরাক্রমশালী। মুয়াসসারও একইভাবে পড়ে: আল-কাওয়ী, সব শক্তি যাঁর, আর আল-আযীয, নাফরমানদের থেকে প্রতিশোধ নেওয়ায়। ইবন কাসীর এক বাক্যে বলেন: কোনো কিছুই তাঁকে অক্ষম করতে পারে না। সা'দী বলেন, সব শক্তি তাঁর। তাঁর সাহায্য ছাড়া কোনো সৃষ্টির কোনো ক্ষমতা নেই, শক্তিও নেই। আর সব কিছু তাঁর কাছে নত।"
          },
          {
            "en": "None of these commentators says why these two names close a verse about gentleness, and this article will not supply a reason in their name. What the text itself shows is the order: a verse that opens with lutf and provision ends with strength and might, and at-Tabari and the Muyassar read that might with retribution in view. On hadith, al-Qurtubi quotes two sayings attributed to the Prophet ﷺ without naming any collection; neither could be confirmed here, so neither is reproduced, and no commentary fetched for this verse attaches a sourced hadith to it.",
            "bn": "এই দুটি নাম কেন কোমলতার এক আয়াতের শেষে এল, তাফসীরকারদের কেউ তা বলেননি। তাঁদের নামে কোনো কারণ বানিয়ে দেওয়াও এ প্রবন্ধের কাজ নয়। আয়াত নিজে যা দেখায়, তা হলো ক্রম। শুরু লুতফ আর রিযিক দিয়ে, শেষ শক্তি আর পরাক্রম দিয়ে। আর তাবারী ও মুয়াসসার সেই পরাক্রম পড়েছেন প্রতিশোধের কথা মাথায় রেখে। হাদীসের বেলায়, কুরতুবী নবী ﷺ-এর নামে দুটি কথা আনেন, কিন্তু কোনো গ্রন্থের নাম দেননি। এখানে কোনোটিই নিশ্চিত করা যায়নি, তাই কোনোটি উদ্ধৃত হলো না। এ আয়াতের জন্য দেখা কোনো তাফসীরে সূত্রসহ কোনো হাদীস এ আয়াতের সঙ্গে জোড়া নেই।"
          },
          {
            "en": "Lived with, the verse asks for two things at once. It asks for trust in what one is given and in what one is denied, since as-Sa'di and al-Qurtubi both count the measuring among the forms of lutf. And it asks for some fear, because the One being trusted is, in at-Tabari's words, mighty in retribution on those who disobey Him. The believers of 42:18 already hold both: they fear the Hour and know that it is true. The verse that follows them shows the same Lord feeding everyone while they wait.",
            "bn": "জীবনে নিলে আয়াতটি একসঙ্গে দুটি জিনিস চায়। প্রথমত ভরসা, যা দেওয়া হয়েছে তাতে, আর যা দেওয়া হয়নি তাতেও। কারণ সা'দী আর কুরতুবী দুজনেই মেপে দেওয়াকে লুতফেরই একটা রূপ ধরেছেন। দ্বিতীয়ত কিছুটা ভয়। যাঁর উপর ভরসা, তাবারীর ভাষায় তিনি নাফরমানদের থেকে প্রতিশোধ নেওয়ায় পরাক্রমশালী। ৪২:১৮ আয়াতের মুমিনদের মধ্যে দুটোই আছে। তারা কিয়ামতকে ভয় করে, আবার জানে তা সত্য। তাদের পরের আয়াতটি দেখায়, তারা যখন অপেক্ষায়, সেই একই রব তখন সবাইকে খাওয়াচ্ছেন।"
          }
        ]
      }
    ]
  },
  "42:20": {
    "sections": [
      {
        "h": {
          "en": "Two Wants, One Provider",
          "bn": "এক রিযিকদাতা, দুই চাওয়া"
        },
        "p": [
          {
            "en": "Man kana yuridu harth al-akhira nazid lahu fi harthihi, wa man kana yuridu harth ad-dunya nu'tihi minha, wa ma lahu fi al-akhira min nasib: whoever wants the harvest of the Hereafter, We increase for him in his harvest; and whoever wants the harvest of this world, We give him of it, and he has no share in the Hereafter. Twenty-two Arabic words in two sentences. Ibn Kathir and as-Sa'di both open it with thumma qala, then He said, joining it to 42:19, where Allah provides for whom He wills.",
            "bn": "মান কানা ইউরীদু হারসাল আখিরাতি নাযিদ লাহু ফী হারসিহি, ওয়া মান কানা ইউরীদু হারসাদ দুনইয়া নু'তিহি মিনহা, ওয়া মা লাহু ফিল আখিরাতি মিন নাসীব: যে আখিরাতের ফসল চায়, আমি তার ফসলে বাড়িয়ে দিই; আর যে দুনিয়ার ফসল চায়, আমি তাকে তা থেকে কিছু দিই, আর আখিরাতে তার কোনো অংশ নেই। আরবিতে বাইশটি শব্দ, দুটি বাক্য। ইবন কাসীর ও সা'দী দুজনেই আয়াতটির আগে লেখেন 'সুম্মা কালা', অর্থাৎ তারপর তিনি বললেন। এভাবে তাঁরা একে জুড়ে দেন ৪২:১৯ আয়াতের সঙ্গে, যেখানে আল্লাহ যাকে চান রিযিক দেন।"
          },
          {
            "en": "After that line, the verse turns from what Allah gives to what people want. Both sentences open alike, man kana yuridu, whoever wants, and they part at the end. The first ends inside its own field: increase in his harvest. The second ends twice, with a giving and a denial. Nothing in the first says the Hereafter-seeker goes without the world, and nothing in the second promises the world-seeker all of it, since minha means of it. How much, and on what terms, is where the commentators begin to differ.",
            "bn": "রিযিকের সেই কথার পরেই আয়াতটি আল্লাহর দেওয়া থেকে মানুষের চাওয়ার দিকে ফেরে। দুটি বাক্যের শুরু একই রকম, মান কানা ইউরীদু, যে চায়। তফাত শেষে গিয়ে। প্রথম বাক্য থামে নিজের ক্ষেতের ভেতরেই: তার ফসলে বাড়তি। দ্বিতীয় বাক্য থামে দুবার, একবার দিয়ে, একবার না দিয়ে। প্রথম বাক্যে কোথাও বলা নেই যে আখিরাত-প্রত্যাশী দুনিয়া পাবে না। দ্বিতীয় বাক্যেও দুনিয়া-প্রত্যাশীকে পুরো দুনিয়ার কথা দেওয়া হয়নি, কারণ মিনহা মানে তা থেকে কিছু। কতটুকু, আর কোন শর্তে, সেখান থেকেই তাফসীরকারদের মতভেদ শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Harth: Earning, Deed, Reward",
          "bn": "হারস: উপার্জন, আমল, প্রতিদান"
        },
        "p": [
          {
            "en": "Al-Baghawi starts with the word: al-harth in the language is kasb, earning. Al-Qurtubi gives two words, the deed and the earning, and shows the root at work. He quotes 'Abdullah ibn 'Umar (RA): \"Till for your world as if you will live forever, and work for your Hereafter as if you will die tomorrow\" (our translation). Its verb for the world, ihrith, is built on this root. He adds that a man is named Harith from it. At-Tabari carries Ibn Zayd's shorter gloss: al-harth is al-'amal, the deed.",
            "bn": "বাগাভী শুরু করেন শব্দটি দিয়ে: ভাষায় আল-হারস মানে কাসব, উপার্জন। কুরতুবী দুটি শব্দ দেন, আমল আর উপার্জন, তারপর দেখান ধাতুটি কীভাবে ব্যবহার হয়। তিনি আব্দুল্লাহ ইবন উমর (রাঃ)-এর কথা উদ্ধৃত করেন: \"দুনিয়ার জন্য এমনভাবে চাষ করো যেন তুমি চিরকাল বাঁচবে, আর আখিরাতের জন্য এমনভাবে আমল করো যেন কালই মারা যাবে\" (আমাদের অনুবাদ)। দুনিয়ার বেলায় এখানে যে ক্রিয়া, ইহরিস, তা এই ধাতু থেকেই। তিনি আরও বলেন, হারিস নামটিও এখান থেকে। তাবারী আনেন ইবন যায়দের ছোট্ট ব্যাখ্যা: আল-হারস হলো আল-আমল, অর্থাৎ কাজ।"
          },
          {
            "en": "So harth al-akhira can be the work one does or what that work yields, and the commentators take both. Ibn Kathir glosses it as 'amal al-akhira, the work of the Hereafter, and as-Suddi, in at-Tabari, says the same. As-Sa'di reads it as the Hereafter's wage and reward, and describes the one who wants it: he believed in it, affirmed it, and strove for it with the striving it deserves. The Muyassar also says its reward. Al-Qurtubi adds, under it was said, that the harvest of the Hereafter is obedience: whoever obeys has the reward.",
            "bn": "তাই হারসুল আখিরাহ মানে হতে পারে আখিরাতের জন্য করা কাজ, আবার সেই কাজের ফলও। তাফসীরকারেরা দুটোই নিয়েছেন। ইবন কাসীরের ব্যাখ্যায় এর অর্থ আমালুল আখিরাহ, আখিরাতের কাজ। তাবারীতে সুদ্দীও একই কথা বলেন। সা'দীর কাছে এ হলো আখিরাতের পারিশ্রমিক ও সওয়াব। যে তা চায়, তার ছবিও তিনি আঁকেন: সে আখিরাতে ঈমান এনেছে, তাকে সত্য বলে মেনেছে, আর তার জন্য যেমন চেষ্টা দরকার তেমন চেষ্টা করেছে। মুয়াসসারও বলে, আখিরাতের সওয়াব। কুরতুবী 'বলা হয়' বলে আরেকটি মত আনেন: আখিরাতের ফসল হলো আনুগত্য, যে আনুগত্য করে সে সওয়াব পায়।"
          },
          {
            "en": "The translations keep a farming picture: the English shown with the verse says harvest, the Bengali khet, a cultivated field. Al-Qurtubi's main gloss names the seed: the seeker looks, with what We have provided him, for a harvest for his Hereafter, so he pays Allah's rights and spends to strengthen the religion. The Muyassar has him pay Allah's rights and spend in calling people to the religion. In both, what is sown is the provision of 42:19; what is wanted from it decides the crop.",
            "bn": "অনুবাদগুলোতে চাষের ছবিটা থেকে যায়। আয়াতের সঙ্গে দেখানো ইংরেজি অনুবাদে আছে হারভেস্ট, ফসল। বাংলা অনুবাদে আছে ক্ষেত। কুরতুবীর মূল ব্যাখ্যায় বীজটাও চেনা যায়। আখিরাত-প্রত্যাশী সেই লোক, যে আমার দেওয়া রিযিক দিয়ে নিজের আখিরাতের ফসল খোঁজে। তাই সে আল্লাহর হক আদায় করে, আর দ্বীনকে শক্তিশালী করতে খরচ করে। মুয়াসসারের বর্ণনায় সে আল্লাহর হক আদায় করেছে আর দ্বীনের দাওয়াতে খরচ করেছে। দুই ব্যাখ্যাতেই বোনা হচ্ছে সেই রিযিক, যার কথা ৪২:১৯ আয়াতে এসেছে। ফসল কেমন হবে, তা ঠিক করে দেয় সেটা দিয়ে মানুষ কী চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Becomes Ten, Then More",
          "bn": "একে দশ, তারপর আরও"
        },
        "p": [
          {
            "en": "Nazid lahu fi harthihi: We increase for him in his harvest. Most commentators read the increase as multiplied reward. At-Tabari: We increase his good deed, making one count tenfold, up to whatever increase our Lord wills. Al-Baghawi has the same tenfold, up to whatever increase Allah wills, and so does the Muyassar. Ibn Kathir and al-Qurtubi name a further figure: Ibn Kathir, tenfold up to seven-hundredfold, then what Allah wills; al-Qurtubi, seven-hundredfold and more.",
            "bn": "নাযিদ লাহু ফী হারসিহি: আমি তার ফসলে বাড়িয়ে দিই। বেশিরভাগ তাফসীরকার এই বাড়তিকে বহুগুণ সওয়াব হিসেবে পড়েন। তাবারী বলেন, তার নেক আমল বাড়িয়ে দিই, একটাকে দশগুণ করে, তারপর আমাদের রব যত চান। বাগাভীতেও সেই দশগুণ, তারপর আল্লাহ যত বাড়াতে চান। মুয়াসসারও একই কথা বলে। ইবন কাসীর ও কুরতুবী আরও বড় একটি সংখ্যা বলেন। ইবন কাসীরের মতে দশগুণ থেকে সাতশো গুণ, তারপর আল্লাহ যত চান। কুরতুবী বলেন, সাতশো গুণ, বা তারও বেশি।"
          },
          {
            "en": "As-Sa'di speaks of multiplying the deed and its recompense many times over, and cites 17:19, where the believer who wants the Hereafter and strives for it as it deserves has his striving appreciated. The figure differs, tenfold in some, seven-hundredfold in others, yet none of them sets a ceiling of his own; each leaves the limit to Allah's will. Nearly the same words return in 42:23, nazid lahu fiha husna, and the passage speaks of increase again in 42:26.",
            "bn": "সা'দী বলেন, আমল আর তার প্রতিদান অনেক গুণ বাড়িয়ে দেওয়া হয়। সঙ্গে তিনি উল্লেখ করেন ১৭:১৯ আয়াত: যে মুমিন অবস্থায় আখিরাত চায় আর তার জন্য যথাযথ চেষ্টা করে, তার চেষ্টার কদর করা হয়। সংখ্যাটা একেক তাফসীরে একেক রকম, কোথাও দশগুণ, কোথাও সাতশো গুণ। তবে কেউই নিজের পক্ষ থেকে সর্বোচ্চ সীমা টানেননি। প্রত্যেকে শেষ সীমাটা ছেড়ে দিয়েছেন আল্লাহর ইচ্ছার উপর। প্রায় একই ভাষায় এই প্রতিশ্রুতি ফিরে আসে ৪২:২৩ আয়াতে, নাযিদ লাহু ফীহা হুসনা। আর বাড়িয়ে দেওয়ার কথা আবার আসে ৪২:২৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Increase Before the Reckoning",
          "bn": "হিসাবের আগেই বাড়তি"
        },
        "p": [
          {
            "en": "Not every reading stops at reward. Ibn Kathir begins his gloss somewhere else: We strengthen him and help him in what he is about, and increase its growth; only then does he turn to the multiplying. Al-Qurtubi lists two more readings, each under it was said. In one, We grant him success in worship and make it easy for him. In the other, We give him the world along with the Hereafter. On these readings the increase starts before the Day of Judgement, in the work itself or in the life around it.",
            "bn": "সব ব্যাখ্যা সওয়াবে এসে থামে না। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন অন্য জায়গা থেকে: আমি তাকে শক্তি দিই, সে যে কাজে লেগে আছে তাতে সাহায্য করি, আর তার বৃদ্ধি বাড়িয়ে দিই। এরপরই তিনি বহুগুণের কথায় যান। কুরতুবী 'বলা হয়' বলে আরও দুটি মত আনেন। একটিতে অর্থ হলো, আমি তাকে ইবাদতের তাওফীক দিই আর তা তার জন্য সহজ করে দিই। অন্যটিতে, আমি তাকে আখিরাতের সঙ্গে দুনিয়াও দিই। এসব ব্যাখ্যায় বাড়তিটা কিয়ামতের আগেই শুরু হয়, হয় কাজের ভেতরে, নয়তো তার চারপাশের জীবনে।"
          },
          {
            "en": "As-Sa'di adds a sentence of his own: and with that, his share of the world must still reach him. Qatada, in al-Qurtubi, sets the two intentions side by side: Allah gives on the intention of the Hereafter whatever He wills of the world, and gives on the intention of the world nothing but the world. At-Tabari, al-Baghawi and the Muyassar speak only of multiplied reward; Ibn Kathir, as-Sa'di, Qatada and al-Qurtubi's unnamed voices widen the increase to help now, or to the world besides. Both stand here; neither is settled.",
            "bn": "সা'দী নিজের একটি বাক্য যোগ করেন: এর সঙ্গে দুনিয়ায় তার ভাগও তার কাছে অবশ্যই পৌঁছাবে। কুরতুবীতে কাতাদা দুই নিয়ত পাশাপাশি রাখেন। আখিরাতের নিয়তে আল্লাহ দুনিয়ার যতটুকু চান দেন। আর দুনিয়ার নিয়তে দুনিয়া ছাড়া কিছুই দেন না। তাবারী, বাগাভী আর মুয়াসসার শুধু বহুগুণ সওয়াবের কথা বলেন। ইবন কাসীর, সা'দী, কাতাদা আর কুরতুবীর উদ্ধৃত নামহীন মতগুলো বাড়তিকে টেনে আনে এখনকার সাহায্যে, কিংবা সঙ্গে দুনিয়াও দেওয়ায়। দুটো মতই এখানে থাকছে, কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Of It, as Apportioned",
          "bn": "বণ্টিত ভাগ থেকে কিছু"
        },
        "p": [
          {
            "en": "Nu'tihi minha: We give him of it. At-Tabari reads the giving as measured from the start: whoever wants the world by his deed and strives for it, not for the Hereafter, We give him of it what We apportioned him. The Muyassar and as-Sa'di say the same. Qatada, in at-Tabari, is blunter: whoever prefers his world to his Hereafter gains nothing more of the world by it than provision already settled and apportioned for him. Al-Baghawi gives Qatada as saying in the measure Allah apportioned for him, and sets 17:18 beside it.",
            "bn": "নু'তিহি মিনহা: আমি তাকে তা থেকে কিছু দিই। তাবারী এই দেওয়াকে শুরু থেকেই মাপা হিসেবে পড়েন। যে নিজের কাজ দিয়ে দুনিয়া চায়, তার জন্যই চেষ্টা করে, আখিরাতের জন্য নয়, তাকে দুনিয়ার ততটুকু দিই যতটুকু তার জন্য বণ্টন করে রেখেছি। মুয়াসসার আর সা'দীও একই কথা বলেন। তাবারীতে কাতাদার কথা আরও সোজা। যে আখিরাতের চেয়ে দুনিয়াকে প্রাধান্য দেয়, সে এর দ্বারা দুনিয়ার আর কিছুই বেশি পায় না, শুধু সেই রিযিক পায় যা আগেই চূড়ান্ত করে তার ভাগে রাখা হয়েছে। বাগাভী কাতাদার কথা আনেন এভাবে: আল্লাহ তার জন্য যতটুকু বণ্টন করেছেন, সেই পরিমাণে। পাশে তিনি রাখেন ১৭:১৮ আয়াত।"
          },
          {
            "en": "Here two readings part. Al-Qurtubi's main gloss describes a seeker who uses his wealth to pursue worldly leadership and reach what is forbidden, and says of him: We do not deprive him of provision at all, but he has no portion in the Hereafter from his wealth. Ibn Kathir, whose conditional answer was previewed under 42:19, makes the giving itself depend on Allah's will, and says whoever strives with this intention has made the losing bargain in this world and the next. His evidence is that this verse is muqayyada, restricted, by 17:18 to 17:21.",
            "bn": "এখানে এসে দুই ব্যাখ্যা দুই দিকে যায়। কুরতুবীর মূল ব্যাখ্যায় এমন এক প্রত্যাশীর কথা, যে আল্লাহর দেওয়া সম্পদ দিয়ে দুনিয়ার নেতৃত্ব আর নিষিদ্ধ জিনিসের নাগাল খোঁজে। তার সম্পর্কে তিনি বলেন: আমি তাকে রিযিক থেকে একেবারে বঞ্চিত করি না, তবে তার সম্পদ থেকে আখিরাতে তার কোনো ভাগ নেই। ইবন কাসীরের শর্তযুক্ত উত্তরটি ৪২:১৯ আয়াতের আলোচনায় আগেই এসেছে। তিনি দেওয়াটাকেই আল্লাহর ইচ্ছার উপর নির্ভরশীল করেন। আর বলেন, এই নিয়তে যে চেষ্টা করে, সে দুনিয়া ও আখিরাত দুই জায়গাতেই লোকসানের সওদা করেছে। তাঁর দলীল: এ আয়াত ১৭:১৮ থেকে ১৭:২১ আয়াত দিয়ে মুকাইয়াদ, অর্থাৎ শর্তে বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Only Restricted?",
          "bn": "রহিত, নাকি শুধু শর্তে বাঁধা?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a report through Juwaybir, from ad-Dahhak, from Ibn Abbas (RA), that reads the verse as about two kinds of people. Whoever of the righteous wants the reward of the Hereafter by his righteous deed is increased in his good deeds; whoever of the wicked wants the world by his good deed is given of it. Then, the report says, that was abrogated in Surat al-Isra by 17:18: whoever wants the fleeting life, We hasten for him in it what We will, for whom We wish. The report gives no reason beyond the wording of 17:18 itself.",
            "bn": "কুরতুবী একটি বর্ণনা আনেন জুওয়াইবিরের সূত্রে, দাহহাক থেকে, ইবন আব্বাস (রাঃ) থেকে। সেখানে আয়াতটি দুই ধরনের মানুষ নিয়ে। নেককারদের যে কেউ তার নেক আমল দিয়ে আখিরাতের সওয়াব চায়, তার নেকি বাড়িয়ে দেওয়া হয়। আর পাপাচারীদের যে কেউ তার ভালো কাজ দিয়ে দুনিয়া চায়, তাকে দুনিয়া থেকে কিছু দেওয়া হয়। বর্ণনা বলছে, এরপর সূরা ইসরার ১৭:১৮ আয়াত দিয়ে তা রহিত হয়: যে ত্বরিত জীবন চায়, আমি যাকে চাই তাকে সেখানে যা চাই তা তাড়াতাড়ি দিয়ে দিই। কেন রহিত, ১৭:১৮ আয়াতের ভাষার বাইরে বর্ণনাটি আর কোনো কারণ দেয় না।"
          },
          {
            "en": "Al-Qurtubi rejects this. The right view, he says, is that it is not abrogation, because the verse is a khabar, a report, and all things happen by Allah's will. He cites a saying he calls authentic from the Prophet ﷺ. Al-Bukhari records it in his Sahih, number 6339, from Abu Hurayra (RA): \"None of you should say: 'O Allah, forgive me if You wish; O Allah, be merciful to me if You wish,' but he should always appeal to Allah with determination, for nobody can force Allah to do something against His Will.\" Its subject is supplication, and al-Qurtubi uses it only for the point about Allah's will.",
            "bn": "কুরতুবী এ মত মানেন না। তাঁর মতে সঠিক কথা হলো, এখানে রহিত হওয়ার প্রশ্ন নেই। কারণ আয়াতটি খবর, অর্থাৎ একটি সংবাদ, আর সব কিছুই ঘটে আল্লাহর ইচ্ছায়। এর পক্ষে তিনি নবী ﷺ-এর এমন একটি বাণীর দিকে ইশারা করেন, যাকে তিনি সহীহ বলেন। ইমাম বুখারী তাঁর সহীহ গ্রন্থে ৬৩৩৯ নম্বরে আবু হুরায়রা (রাঃ) থেকে এটি এনেছেন: \"তোমাদের কেউ যেন অবশ্যই না বলে: হে আল্লাহ, তুমি চাইলে আমাকে মাফ করো, হে আল্লাহ, তুমি চাইলে আমার উপর রহম করো। সে যেন দৃঢ়ভাবে চায়, কারণ তাঁকে বাধ্য করার কেউ নেই।\" (আমাদের অনুবাদ) হাদীসটির বিষয় দোয়া। কুরতুবী একে ব্যবহার করেছেন শুধু আল্লাহর ইচ্ছার কথাটি বোঝাতে।"
          },
          {
            "en": "He adds two supports. Qatada's words already quoted show there is no abrogation, he says, and they do carry the phrase whatever He wills. And in his commentary on Surat Hud, he says, he showed that this belongs to the absolute and the restricted, al-mutlaq wal-muqayyad, and that abrogation does not enter reports. Ibn Kathir does not raise abrogation here, but his word for the link with 17:18 to 17:21 is from the same pair: muqayyada, restricted. The report from Ibn Abbas (RA) and al-Qurtubi's answer stand as recorded, and neither is settled here.",
            "bn": "তিনি আরও দুটি সমর্থন দেন। তাঁর মতে, আগে উদ্ধৃত কাতাদার কথাও দেখায় যে রহিত হওয়ার প্রশ্ন নেই। আর সে কথায় 'যতটুকু তিনি চান' কথাটিও আছে। তিনি বলেন, সূরা হূদের তাফসীরে তিনি দেখিয়েছেন, এটি মুতলাক ও মুকাইয়াদের বিষয়, অর্থাৎ শর্তহীন আর শর্তযুক্ত বক্তব্যের ব্যাপার, আর সংবাদে রহিত হওয়া প্রবেশ করে না। ইবন কাসীর এখানে রহিত হওয়ার প্রশ্ন তোলেন না। তবে ১৭:১৮ থেকে ১৭:২১ আয়াতের সঙ্গে সম্পর্ক বোঝাতে তাঁর শব্দও সেই জোড়া থেকেই: মুকাইয়াদা, শর্তে বাঁধা। ইবন আব্বাস (রাঃ)-এর বর্ণনা আর কুরতুবীর জবাব দুটোই যেমন এসেছে তেমন থাকছে, কোনোটির পক্ষে এখানে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting the World Alone",
          "bn": "শুধু দুনিয়াই যার চাওয়া"
        },
        "p": [
          {
            "en": "Who is the man of the second sentence? Al-Qushayri, quoted by al-Qurtubi, says the apparent sense is that the verse concerns the disbeliever who is given wide provision in this world: he should not be deceived by it, because the world does not last. As-Suddi, in at-Tabari, glosses he has no share in the Hereafter with: for the disbeliever, a painful punishment. A view al-Qurtubi gives under it was said places the verse in fighting: whoever wants the Hereafter by his campaign is given its reward, and whoever wants the booty is given of it.",
            "bn": "দ্বিতীয় বাক্যের মানুষটি কে? কুরতুবী কুশাইরীর কথা আনেন: বাহ্যত আয়াতটি সেই কাফির সম্পর্কে, দুনিয়ায় যার রিযিক প্রশস্ত করে দেওয়া হয়েছে। এতে তার ধোঁকা খাওয়া উচিত নয়, কারণ দুনিয়া টিকে থাকে না। তাবারীতে সুদ্দী 'আখিরাতে তার কোনো অংশ নেই' কথাটির ব্যাখ্যা দেন এভাবে: কাফিরের জন্য যন্ত্রণাদায়ক শাস্তি। কুরতুবী 'বলা হয়' বলে আরেকটি মত আনেন, যেখানে আয়াতটি যুদ্ধের প্রসঙ্গে। যে তার অভিযানে আখিরাত চায়, সে সওয়াব পায়। আর যে গনীমত চায়, সে তা থেকে কিছু পায়।"
          },
          {
            "en": "Others define him by the shape of his wanting, not a label. Ibn Kathir: a man whose striving is only to gain something of the world, with no concern for the Hereafter at all. The Muyassar: he wants the world alone by his deed. As-Sa'di: a man for whom the world was the aim and the end of his seeking, who sent nothing ahead for his Hereafter, neither hoped for its reward nor feared its punishment. On the last clause, Qatada in at-Tabari says no share in the Hereafter but the Fire; al-Baghawi says it is because he did not work for the Hereafter.",
            "bn": "অন্যরা মানুষটিকে চেনান তার চাওয়ার ধরন দিয়ে, কোনো তকমা দিয়ে নয়। ইবন কাসীর বলেন, যার সব চেষ্টা কেবল দুনিয়ার কিছু পাওয়ার জন্য, আখিরাতের দিকে যার কোনো মনোযোগই নেই। মুয়াসসার বলে, যে নিজের কাজ দিয়ে শুধু দুনিয়াই চায়। সা'দীর বর্ণনায় দুনিয়াই ছিল তার উদ্দেশ্য আর চাওয়ার শেষ সীমা। আখিরাতের জন্য সে কিছুই আগে পাঠায়নি, তার সওয়াবের আশা করেনি, তার শাস্তিকেও ভয় করেনি। শেষ বাক্যাংশ নিয়ে তাবারীতে কাতাদা বলেন, আখিরাতে তার ভাগ বলতে শুধু আগুন। বাগাভী কারণ দেখান: সে আখিরাতের জন্য কাজ করেনি।"
          },
          {
            "en": "Ibn Kathir, through ath-Thawri, and al-Baghawi, with his own chain, relay a saying attributed to the Prophet ﷺ through Ubayy ibn Ka'b (RA) on the subject of this second sentence. Neither names a collection or a grading, and it could not be confirmed in a canonical collection here, so it is not quoted and nothing is built on it. The man of the second sentence, and the wrongdoers of 42:22, are a description. The verse certifies no living person or community as having no share in the Hereafter. Its proper use is inward, on one's own wanting.",
            "bn": "ইবন কাসীর সাওরীর সূত্রে, আর বাগাভী নিজের সনদে, উবাই ইবন কা'ব (রাঃ)-এর মাধ্যমে নবী ﷺ-এর নামে একটি বাণী আনেন, যার বিষয় এই দ্বিতীয় বাক্য। দুজনের কেউই কোনো হাদীসগ্রন্থের নাম বা মান উল্লেখ করেননি। এখানে কোনো প্রামাণ্য হাদীসগ্রন্থে তা যাচাই করাও যায়নি। তাই এটি উদ্ধৃত করা হচ্ছে না, এর উপর কিছু দাঁড় করানোও হচ্ছে না। দ্বিতীয় বাক্যের মানুষটি, আর ৪২:২২ আয়াতের যালিমরা, একটি বর্ণনামাত্র। কোনো জীবিত মানুষ বা জনগোষ্ঠীকে আখিরাতে অংশহীন বলে ঘোষণা করার অনুমতি আয়াতটি দেয় না। এর সঠিক ব্যবহার ভেতরের দিকে, নিজের চাওয়া যাচাই করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Deed, Two Aims",
          "bn": "একই আমল, দুই লক্ষ্য"
        },
        "p": [
          {
            "en": "One phrase runs through at-Tabari, al-Baghawi and the Muyassar: yuridu bi-'amalihi, he wants by his deed. In the report from Ibn Abbas (RA), the wicked man's deed is itself a good deed; what places it in the other field is what he wanted by it. Ibn Zayd, in at-Tabari, says it in two lines: whoever works for the Hereafter, Allah gives him; whoever works for the world, Allah gives him. Both are given. What differs is what each asked for, and al-Qushayri's warning in al-Qurtubi adds the reason: the world does not last.",
            "bn": "তাবারী, বাগাভী আর মুয়াসসার তিনজনের ব্যাখ্যাতেই একটি কথা ঘুরে ফিরে আসে: ইউরীদু বি-আমালিহি, সে তার কাজ দিয়ে চায়। ইবন আব্বাস (রাঃ)-এর বর্ণনায় পাপাচারী লোকটির কাজটাও একটা ভালো কাজ। সেটাকে অন্য ক্ষেতে নিয়ে যায় তার চাওয়া। তাবারীতে ইবন যায়দ কথাটা দুই লাইনে বলেন: যে আখিরাতের জন্য কাজ করে, আল্লাহ তাকে দেন; যে দুনিয়ার জন্য কাজ করে, আল্লাহ তাকেও দেন। দুজনেই পায়। তফাত হলো কে কী চেয়েছে। আর কুরতুবীতে কুশাইরীর সতর্কবাণী কারণটাও বলে দেয়: দুনিয়া টিকে থাকে না।"
          },
          {
            "en": "Beyond al-Qurtubi's use of al-Bukhari's narration on supplication, no commentary fetched for this verse attaches a sourced hadith to it. What the verse leaves is a question to ask before a deed rather than after it. No commentator here reads it as forbidding work for the world: as-Sa'di says the world must still reach the Hereafter's seeker, and Qatada that Allah gives him of it what He wills. Ibn 'Umar's (RA) saying in al-Qurtubi asks for both fields to be worked. The verse asks which harvest a person is really waiting for, and it promises increase in one of them.",
            "bn": "দোয়া বিষয়ে বুখারীর যে বর্ণনা কুরতুবী ব্যবহার করেছেন, তার বাইরে এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে সূত্রসহ কোনো হাদীস জোড়েনি। আয়াতটি রেখে যায় একটি প্রশ্ন, যা কাজের পরে নয়, কাজের আগেই করার কথা। এখানে আনা কোনো তাফসীর আয়াতটিকে দুনিয়ার জন্য খাটার নিষেধ হিসেবে পড়ে না। সা'দী বলেন, আখিরাত যে চায় দুনিয়াও তার কাছে পৌঁছাবেই। কাতাদা বলেন, আল্লাহ তাকে দুনিয়ার যতটুকু চান দেন। কুরতুবীতে ইবন উমর (রাঃ)-এর কথাও দুই ক্ষেতেই চাষ করতে বলে। আয়াতটি জানতে চায়, মানুষ আসলে কোন ফসলের অপেক্ষায় আছে। আর বাড়তির প্রতিশ্রুতি দেয় তার একটিতেই।"
          }
        ]
      }
    ]
  },
  "42:22": {
    "sections": [
      {
        "h": {
          "en": "Shown, Not Only Told",
          "bn": "শুধু শোনানো নয়, দেখানো"
        },
        "p": [
          {
            "en": "The verse before closed by saying that the wrongdoers will have a painful punishment. Here the surah moves from saying it to showing it: tara z-zalimina mushfiqin, you will see the wrongdoers fearful. At-Tabari hears the words as spoken to the Prophet ﷺ, 'you will see, O Muhammad', and places the sight on the Day of Resurrection. The Muyassar does the same with 'O Messenger'. Ibn Kathir adds the ground they stand on, 'arasat al-qiyama, the open plains of the Rising. A Day that has not come is put before the eyes.",
            "bn": "আগের আয়াত শেষ হয়েছিল এ কথায় যে যালিমদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। এ আয়াত কথাটা শুধু বলে না, চোখের সামনে এনে দেখায়: তারায যালিমীনা মুশফিকীন, আপনি যালিমদের দেখবেন ভীত। তাবারীর ব্যাখ্যায় কথাটা নবী ﷺ-কে বলা, 'হে মুহাম্মাদ, আপনি দেখবেন', আর দৃশ্যটা কিয়ামতের দিনের। মুয়াসসারও তা-ই বলে, সম্বোধন করে 'হে রাসূল'। ইবন কাসীর জানান তারা কোথায় দাঁড়িয়ে: আরাসাতুল কিয়ামাহ, পুনরুত্থানের খোলা ময়দানে। যে দিন এখনো আসেনি, তাকে এভাবে চোখের সামনে রাখা হলো।"
          },
          {
            "en": "Then, inside the same twenty-four words, the view passes to other people altogether, in the meadows of the gardens. The first group is described by what it feels, the second by where it is and what it is given. That is only our remark on the shape of the verse, but Ibn Kathir rests his comment on the same contrast, and his question about it closes this reflection. The verse that follows, 42:23, calls the second half good news, and its own reflection starts from there.",
            "bn": "তারপর সেই একই চব্বিশ শব্দের ভেতরে দৃষ্টি চলে যায় একেবারে অন্য মানুষদের দিকে, জান্নাতের বাগিচায়। প্রথম দলের পরিচয় তাদের মনের অবস্থা দিয়ে। দ্বিতীয় দলের পরিচয় তারা কোথায় আছে আর কী পাচ্ছে, তা দিয়ে। আয়াতের গড়ন নিয়ে এ শুধু আমাদের কথা। তবে ইবন কাসীরের আলোচনাও দাঁড়িয়ে আছে এই তফাতের উপর, আর তাঁর তোলা প্রশ্ন দিয়েই এ লেখা শেষ হবে। পরের আয়াত ৪২:২৩ এই দ্বিতীয় অংশকে বলে সুসংবাদ। সেখানকার আলোচনা শুরু হয়েছে ওই কথা থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrongdoers, by Three Descriptions",
          "bn": "যালিম কারা, তিন রকম জবাব"
        },
        "p": [
          {
            "en": "Who are az-zalimun here? At-Tabari says those who disbelieved in Allah, and the Muyassar says the disbelievers. Al-Qurtubi agrees and argues from the verse itself: it divides people into the believer and the disbeliever, so the wrongdoers must be the group set against those who believed. Al-Baghawi names the idolaters. As-Sa'di describes them by what they did: they wronged themselves by disbelief and by acts of disobedience. The answers overlap, but they are not the same answer, and each is left here with its owner.",
            "bn": "এখানে যালিম কারা? তাবারী বলেন, যারা আল্লাহকে অস্বীকার করেছে। মুয়াসসারও বলে, কাফিররা। কুরতুবীর মতও তা-ই, আর দলিল তিনি নেন আয়াত থেকেই: এখানে মানুষ ভাগ হয়েছে মুমিন আর কাফিরে, কাজেই ঈমানদারদের বিপরীতে যাদের রাখা হয়েছে তারাই যালিম। বাগাভী নাম নেন মুশরিকদের। সা'দী তাদের চেনান কাজ দিয়ে: কুফর আর নাফরমানি করে তারা নিজেদের উপর যুলুম করেছে। জবাবগুলো কাছাকাছি, তবে হুবহু এক নয়। যাঁর কথা, এখানে তাঁর নামেই রাখা হলো।"
          },
          {
            "en": "One thing needs saying plainly. The verse describes a group seen on a Day when Allah has judged, and it licenses nothing against any living person or community. No reader may look at someone alive and count them among those wrongdoers. The scene belongs to a time when deeds are finished, and the deeds of the living are not finished. What a reader can take from as-Sa'di's wording is a question for himself: where have I been wronging my own soul?",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে এমন এক দলকে, যাদের দেখা যাবে সেই দিনে, যেদিন আল্লাহ ফয়সালা করে দিয়েছেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। বেঁচে আছে এমন কাউকে দেখিয়ে কোনো পাঠক বলতে পারেন না, এ ওই যালিমদের একজন। দৃশ্যটা এমন সময়ের, যখন আমল শেষ। আর যে বেঁচে আছে, তার আমল তো এখনো শেষ হয়নি। সা'দীর কথা থেকে পাঠক বরং নিজের জন্য একটা প্রশ্ন নিতে পারেন: আমি কোথায় নিজের উপর যুলুম করে চলেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "Afraid of Their Own Earnings",
          "bn": "নিজের কামাইকেই ভয়"
        },
        "p": [
          {
            "en": "Mushfiqina mimma kasabu: fearful of what they earned. Taken as they stand, the words say that the thing feared is the earning itself. The commentators supply what lies between the deed and the dread. Al-Qurtubi writes min jaza'i ma kasabu, of the recompense of what they earned, and al-Baghawi says that the recompense of their earning will befall them. At-Tabari has them afraid of Allah's punishment for the wicked deeds they earned in the world, and as-Sa'di has them afraid of being punished for it.",
            "bn": "মুশফিকীনা মিম্মা কাসাবূ: যা তারা কামাই করেছে তার ভয়ে ভীত। শব্দগুলো যেমন আছে তেমন পড়লে, ভয়টা খোদ সেই কামাইকেই। কাজ আর ভয়ের মাঝখানে কী আছে, তাফসীরকারেরা তা জুড়ে দেন। কুরতুবী লেখেন, মিন জাযাই মা কাসাবূ, অর্থাৎ কামাইয়ের প্রতিফলের ভয়ে। বাগাভী বলেন, তাদের কামাইয়ের প্রতিফল তাদের উপর এসে পড়বে। তাবারীর ব্যাখ্যায় দুনিয়ায় করা মন্দ কাজের জন্য তারা আল্লাহর শাস্তিকে ভয় পাচ্ছে। সা'দীর ব্যাখ্যায় ভয়টা এই যে, এসবের জন্য তাদের শাস্তি দেওয়া হবে।"
          },
          {
            "en": "The sense is agreed, yet the brevity is worth a pause, and this remark is ours. With the word recompense left unsaid, the deed and its outcome stand side by side, as if a person were looking at his own work and finding that this is what frightens him. Nothing foreign has been brought in. What was once chosen is now dreaded. Later in the surah, 42:30 speaks again of what hands have earned, there about affliction, and adds that Allah pardons much; it has its own reflection.",
            "bn": "অর্থ নিয়ে মতভেদ নেই। তবু কথাটা কত সংক্ষেপে বলা, সেখানে একটু থামা যায়, আর এ মন্তব্য আমাদের। 'প্রতিফল' শব্দটা উহ্য থাকায় কাজ আর তার পরিণাম পাশাপাশি এসে দাঁড়ায়। যেন মানুষ নিজের হাতের কাজের দিকে তাকিয়ে টের পাচ্ছে, ভয়টা একেই। বাইরে থেকে কিছু আনা হয়নি। একদিন যা নিজে বেছে নিয়েছিল, আজ তাকেই ভয়। এ সূরাতেই সামনে ৪২:৩০ আয়াতে আবার আসে হাতের কামাইয়ের কথা, সেখানে বিপদ প্রসঙ্গে। সেই সঙ্গে আছে, আল্লাহ অনেক কিছু মাফ করে দেন। তার আলোচনা আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Feared Thing Lands",
          "bn": "ভয়ের জিনিস যখন এসে পড়ে"
        },
        "p": [
          {
            "en": "Wa huwa waqi'un bihim: and it will befall them. As-Sa'di explains why this had to be added. A person who fears something may meet what he fears, and may not; fear alone does not settle it. So Allah tells us that the punishment they dreaded does fall on them. Al-Qurtubi's gloss is nazilun bihim, it comes down on them. At-Tabari, the Muyassar and Ibn Kathir all add la mahala, there is no escaping it, and the first two say that they will taste it.",
            "bn": "ওয়া হুয়া ওয়াকিউম বিহিম: আর তা তাদের উপর এসে পড়বেই। কথাটা আলাদা করে বলতে হলো কেন, সা'দী তা বুঝিয়ে দেন। মানুষ যা ভয় করে, তা কখনো ঘটে, কখনো ঘটে না। শুধু ভয় দিয়ে কিছু ঠিক হয়ে যায় না। তাই আল্লাহ জানিয়ে দিলেন, যে শাস্তির ভয় তারা পাচ্ছিল তা তাদের উপর পড়বে। কুরতুবীর ব্যাখ্যা: নাযিলুম বিহিম, তা তাদের উপর নেমে আসবে। তাবারী, মুয়াসসার ও ইবন কাসীর তিনজনেই যোগ করেন 'লা মাহালাহ', এর থেকে রেহাই নেই। প্রথম দুজনের কথায়, তারা এর স্বাদ পাবেই।"
          },
          {
            "en": "As-Sa'di then gives the reason, in three steps. They came with the complete cause that brings punishment on. Nothing stood against that cause, neither repentance nor anything else. And they had reached a place where respite and delay were already gone. Turn the three around, and this turning is ours, and they describe the life we are in now: respite is still running, and repentance can still stand between a sin and its outcome. Three verses on, 42:25 says that Allah accepts repentance from His servants, and its reflection sets out what repentance asks.",
            "bn": "এরপর সা'দী কারণটা বলেন তিন ধাপে। শাস্তি ডেকে আনার পুরো কারণ তারা সঙ্গে করেই এনেছে। সেই কারণকে ঠেকানোর মতো কিছু ছিল না, না তওবা, না অন্য কিছু। আর তারা এমন জায়গায় পৌঁছে গেছে, যেখানে অবকাশ আর সময় পাওয়ার সুযোগ ফুরিয়ে গেছে। তিনটি কথা উল্টে ধরলে, আর উল্টে ধরাটা আমাদের, পাওয়া যায় আমাদের এখনকার জীবন: অবকাশ এখনো চলছে, গুনাহ আর তার পরিণামের মাঝখানে তওবা এখনো দাঁড়াতে পারে। তিন আয়াত পরেই ৪২:২৫ বলছে, আল্লাহ তাঁর বান্দাদের তওবা কবুল করেন। তওবা কী চায়, সে কথা আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "The surah has already used this word for fear, and used it of the other side. In 42:18 the believers are mushfiquna minha, fearful of the Hour, and know that it is the truth, while those who do not believe in it ask for it to be hurried. Here it is the wrongdoers who are mushfiqin. Set side by side, and the comparison is ours, the believers' fear is felt while the Hour is still ahead, the wrongdoers' when it has arrived. The reflections on 52:27 and 70:27 follow this early fear and late fear through the Qur'an.",
            "bn": "ভয়ের এ শব্দটি সূরায় আগেও এসেছে, তবে অন্য পক্ষের জন্য। ৪২:১৮ আয়াতে মুমিনরা 'মুশফিকূনা মিনহা', কিয়ামতকে তারা ভয় করে আর জানে তা সত্য। আর যারা তাতে বিশ্বাস করে না, তারা চায় তা তাড়াতাড়ি আসুক। আর এখানে 'মুশফিকীন' হলো যালিমরা। পাশাপাশি রাখলে, আর এ তুলনা আমাদের, মুমিনের ভয় কিয়ামত সামনে থাকতেই, যালিমের ভয় তা এসে যাওয়ার পর। আগেভাগের ভয় আর দেরিতে আসা ভয়, কুরআনজুড়ে এ দুটির খোঁজ আছে ৫২:২৭ ও ৭০:২৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds of Heart and Limb",
          "bn": "অন্তরের আমল, অঙ্গের আমল"
        },
        "p": [
          {
            "en": "Against them the verse sets alladhina amanu wa 'amilu s-salihat, those who believed and did righteous deeds. At-Tabari explains: they believed in Allah and obeyed Him in this world in what He commanded and what He forbade. As-Sa'di opens both halves. They believed with their hearts in Allah, His books, His messengers and what those messengers brought. And the righteous deeds take in every good act, those of the heart and those of the limbs, the obligatory and the recommended.",
            "bn": "তাদের বিপরীতে আয়াত রাখে আল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত, যারা ঈমান এনেছে আর নেক আমল করেছে। তাবারীর ব্যাখ্যা: তারা আল্লাহর উপর ঈমান এনেছে, আর দুনিয়ায় তাঁর আদেশ ও নিষেধ মেনে চলেছে। সা'দী দুটি অংশই খুলে দেখান। তারা অন্তর দিয়ে ঈমান এনেছে আল্লাহর উপর, তাঁর কিতাব ও রাসূলদের উপর, আর রাসূলেরা যা এনেছেন তার উপর। আর নেক আমলের মধ্যে পড়ে সব ভালো কাজ: অন্তরের আমল, অঙ্গের আমল, ফরয-ওয়াজিব যেমন, মুস্তাহাবও তেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rawda, Where Plants Grow Thick",
          "bn": "রাওদা, সবুজে ভরা জায়গা"
        },
        "p": [
          {
            "en": "Fi rawdati l-jannat: in the meadows of the gardens. A rawda, says at-Tabari, is a place where plants grow in abundance, and the Arabs do not use the word for places of trees; he cites a line of the poet Abu n-Najm. Al-Qurtubi calls it a pleasant spot, full of green, and refers back to his comment in Surah ar-Rum, where 30:15 has the word in the singular. The Muyassar paraphrases more freely: the orchards of the gardens, their palaces, and the bliss of the Hereafter.",
            "bn": "ফী রাওদাতিল জান্নাত: জান্নাতের বাগিচাগুলোতে। তাবারী বলেন, রাওদা হলো এমন জায়গা যেখানে প্রচুর লতাপাতা জন্মায়। গাছপালার জায়গাকে আরবরা এ নামে ডাকে না। এর পক্ষে তিনি কবি আবুন নাজমের একটি পঙ্‌ক্তি আনেন। কুরতুবীর কথায় রাওদা মনোরম জায়গা, সবুজে ভরা। তিনি মনে করিয়ে দেন, শব্দটির আলোচনা সূরা রূমে হয়ে গেছে। সেখানে ৩০:১৫ আয়াতে শব্দটি আছে একবচনে। মুয়াসসারের ভাষা আরও খোলামেলা: জান্নাতের বাগান, তার প্রাসাদ আর আখিরাতের নিয়ামত।"
          },
          {
            "en": "Behind the picture, at-Tabari says, stands its meaning: it tells of the joy and bliss they are in. Through his own chain he relays from Ibn 'Abbas (RA) that they are in the meadows of Paradise and its bliss. As-Sa'di reasons from how the two words are joined. A thing takes its measure from what it is attached to, so a meadow that belongs to Paradise is not to be judged by meadows seen here. He speaks of flowing rivers, fruiting trees, singing birds and the company of everyone loved, growing only lovelier with time.",
            "bn": "তাবারী বলেন, এ ছবির আড়ালে আসল কথা হলো তারা যে আনন্দ আর নিয়ামতে আছে তার খবর। নিজের সনদে তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তারা থাকবে জান্নাতের বাগিচায় ও তার নিয়ামতে। সা'দী যুক্তি নেন দুই শব্দের জোড় থেকে। কোনো জিনিস যার সঙ্গে যুক্ত, তার মান হয় সেটির মতোই। তাই যে বাগিচা জান্নাতের, তাকে এখানকার বাগিচা দিয়ে মাপা চলে না। তিনি বলেন বয়ে চলা নদী, ফলে ভরা গাছ, পাখির গান আর প্রিয় সবার সঙ্গে মিলনের কথা। যত দিন যায়, তার সৌন্দর্য কেবল বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Asked Is Refused",
          "bn": "চাইলে ফেরানো হয় না"
        },
        "p": [
          {
            "en": "Lahum ma yasha'una 'inda rabbihim: they have whatever they wish, with their Lord. At-Tabari glosses it as what their souls desire and what their eyes delight in. As-Sa'di says that whatever they want is there, and whatever they ask for comes. Ibn Kathir names some of the wishes: food and drink, clothing, homes, sights, spouses and other delights. What the words 'with their Lord' add is taken up at 39:34, where the same promise returns, and the reach of every wish at 16:31.",
            "bn": "লাহুম মা ইয়াশাঊনা ইনদা রাব্বিহিম: তাদের রবের কাছে তারা যা চাইবে, তা-ই তাদের জন্য। তাবারীর ব্যাখ্যায়, মন যা চায় আর চোখ যাতে জুড়ায়। সা'দী বলেন, তারা যা ইচ্ছা করবে তা হাজির, যা চাইবে তা মিলবে। ইবন কাসীর কিছু চাওয়ার নাম করেন: খাবার, পানীয়, পোশাক, ঘর, দৃশ্য, জীবনসঙ্গী আর নানা আনন্দ। 'তাদের রবের কাছে' কথাটি কী যোগ করে, সে আলোচনা আছে ৩৯:৩৪ আয়াতে, যেখানে এই ওয়াদা আবার এসেছে। আর সব চাওয়া পূরণের ব্যাপ্তি নিয়ে কথা আছে ১৬:৩১ আয়াতে।"
          },
          {
            "en": "Al-Qurtubi's gloss on the wish is brief: of bliss and abundant reward. Ibn Kathir and as-Sa'di go further and describe these delights with a phrase about what no eye has seen, without naming where it comes from; the hadith that carries it is quoted in full in the reflection on 32:17. None of the commentaries read here names a hadith for this verse, so none is presented here as its explanation.",
            "bn": "এই চাওয়া নিয়ে কুরতুবীর ব্যাখ্যা ছোট: নিয়ামত আর প্রচুর প্রতিদান। ইবন কাসীর ও সা'দী আরও এগিয়ে এসব আনন্দের বর্ণনায় সেই কথাটি ব্যবহার করেন, যা কোনো চোখ দেখেনি। কথাটি কোথা থেকে এসেছে তা তাঁরা বলেন না। যে হাদীসে এটি আছে, তা পুরো উদ্ধৃত হয়েছে ৩২:১৭ আয়াতের আলোচনায়। এখানে দেখা কোনো তাফসীর এ আয়াতের জন্য কোনো হাদীসের নাম করেনি। তাই এর ব্যাখ্যা হিসেবে এখানে কোনো হাদীস আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Great, in Whose Measure?",
          "bn": "কার মাপে এত বড়?"
        },
        "p": [
          {
            "en": "Dhalika huwa l-fadlu l-kabir: that is the great bounty. At-Tabari explains the size by comparison: it is a bounty from Allah to them, and it exceeds every bliss and honour by which some people of this world are set above others. Al-Qurtubi declines to measure it. It cannot be described, and minds cannot reach what it truly is, for when the True One says 'great', who is there to estimate its extent? The Muyassar speaks in the same way. For Ibn Kathir it is the tremendous triumph and the complete blessing that takes in everything.",
            "bn": "যালিকা হুওয়াল ফাদলুল কাবীর: এটাই বড় অনুগ্রহ। কত বড়, তাবারী তা বোঝান তুলনা দিয়ে। এ তাদের উপর আল্লাহর অনুগ্রহ, আর দুনিয়ায় যত নিয়ামত ও সম্মানে একজন আরেকজনের চেয়ে এগিয়ে থাকে, এ তার সব কিছুকে ছাড়িয়ে যায়। কুরতুবী মাপতেই যান না। এর বর্ণনা হয় না, এর আসল রূপ পর্যন্ত বুদ্ধি পৌঁছায় না। কারণ যিনি পরম সত্য তিনি যখন বলেন 'বড়', তখন তার পরিমাণ আন্দাজ করবে কে? মুয়াসসারের কথাও একই ধাঁচের। ইবন কাসীরের কাছে এ হলো বিরাট সাফল্য আর পরিপূর্ণ নিয়ামত, যা সব কিছুকে ঘিরে নেয়।"
          },
          {
            "en": "As-Sa'di looks past the gardens to the One who gives them. Is there any triumph, he asks, greater than winning Allah's pleasure and enjoying nearness to Him in the home of His honour? A remark of our own: the verse has just named this group's faith and deeds, yet what they receive is called fadl, a bounty, and not a wage. The word comes back in 42:26, where He gives them increase from His bounty. And 33:47 announces a great bounty to the believers; its reflection reads that promise through this verse.",
            "bn": "সা'দীর চোখ বাগান পেরিয়ে যায় বাগানের দাতার দিকে। তাঁর প্রশ্ন: আল্লাহর সন্তুষ্টি পাওয়া আর তাঁর সম্মানের ঘরে তাঁর নৈকট্যের স্বাদ পাওয়ার চেয়ে বড় সাফল্য কি আর আছে? আমাদের একটা কথা: আয়াত একটু আগেই এ দলের ঈমান আর আমলের কথা বলেছে, তবু তারা যা পায় তার নাম দিয়েছে ফাদল, অনুগ্রহ। মজুরি বলেনি। শব্দটি ফিরে আসে ৪২:২৬ আয়াতে, যেখানে তিনি নিজ অনুগ্রহে তাদের আরও বাড়িয়ে দেন। আর ৩৩:৪৭ মুমিনদের শোনায় এক বড় অনুগ্রহের সুসংবাদ। সেখানকার আলোচনা ওই ওয়াদাকে পড়ে এ আয়াতের আলোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Is This Beside That?",
          "bn": "কোথায় এ, আর কোথায় সে?"
        },
        "p": [
          {
            "en": "Having gone through both groups, Ibn Kathir stops and asks: fa-ayna hadha min hadha, where is this one beside that one? One stands on the open plains, humbled and disgraced, in a fear made certain against him by his own wrongdoing. The other is in the meadows of the gardens, among whatever he wishes. He gives no answer; the verse has already set the two next to each other. By our own count, eight of its words go to the wrongdoers and sixteen to the believers and what they are given.",
            "bn": "দুই দলের কথা শেষ করে ইবন কাসীর থেমে প্রশ্ন করেন: ফা আইনা হাযা মিন হাযা, কোথায় এ আর কোথায় সে? একজন দাঁড়িয়ে খোলা ময়দানে, অপমানিত, লাঞ্ছিত। যে ভয় সে পাচ্ছে, তার নিজের যুলুমই সেটাকে নিশ্চিত করেছে। আরেকজন জান্নাতের বাগিচায়, যা চায় তার মাঝে। ইবন কাসীর জবাব দেন না। আয়াত তো দুজনকে আগেই পাশাপাশি রেখে দিয়েছে। আমাদের গোনায়, আয়াতের আটটি শব্দ যালিমদের নিয়ে, আর ষোলোটি মুমিনদের আর তাদের পাওয়া নিয়ে।"
          },
          {
            "en": "That distance does not open on the Day itself. In the verse's own terms each side goes back to something done before it: what they earned on one side, belief and good deeds on the other. So the fear is worth letting in now, while it can still lead somewhere. If a particular wrong comes to mind on reading this, it can be left today, Allah can be asked to forgive it, and whatever was taken from someone can be given back. Fear that ends in a step like that has done its work.",
            "bn": "এই দূরত্ব সেদিন হঠাৎ তৈরি হয় না। আয়াতের নিজের ভাষাতেই দুই পক্ষের গোড়া আগের কাজে: এক পাশে যা তারা কামাই করেছিল, আরেক পাশে ঈমান আর নেক আমল। তাই ভয়টাকে এখনই মনে জায়গা দেওয়া ভালো, যখন তা মানুষকে কোথাও পৌঁছে দিতে পারে। এ আয়াত পড়তে গিয়ে যদি নিজের কোনো অন্যায়ের কথা মনে পড়ে, আজই তা ছেড়ে দেওয়া যায়, আল্লাহর কাছে মাফ চাওয়া যায়, কারও কিছু নিয়ে থাকলে ফিরিয়ে দেওয়া যায়। যে ভয় এমন একটা পদক্ষেপে গিয়ে শেষ হয়, সে তার কাজ করে ফেলেছে।"
          },
          {
            "en": "Hope deserves as much room. The verse that shows the fear goes on to the meadows and stays there until its last word. So take up a good deed as well, of the heart or of the hand, do it for His pleasure, and leave the size of the reward to the One who called it great. Who will stand where on that Day is also His to say.",
            "bn": "আশাকেও ততটাই জায়গা দিতে হয়। যে আয়াত ভয় দেখায়, সে-ই এরপর বাগিচায় গিয়ে পৌঁছায়, আর শেষ শব্দ পর্যন্ত সেখানেই থাকে। তাই সঙ্গে একটা নেক আমলও হাতে তুলে নিন, অন্তরের হোক বা অঙ্গের। করুন তাঁর সন্তুষ্টির জন্য। প্রতিদান কত বড় হবে, তা ছেড়ে দিন তাঁর হাতে, যিনি তাকে বড় বলেছেন। সেদিন কে কোথায় দাঁড়াবে, সে কথাও তাঁরই বলার।"
          }
        ]
      }
    ]
  },
  "42:23": {
    "sections": [
      {
        "h": {
          "en": "Good News After the Gardens",
          "bn": "বাগিচার পরেই সুখবর"
        },
        "p": [
          {
            "en": "Dhalika alladhi yubashshiru Allahu 'ibadahu alladhina amanu wa 'amilu al-salihat: that is what Allah gives as good tidings to His servants who believe and do righteous deeds. The pointer reaches back to 42:22 and the believers in the meadows of the gardens. At-Tabari names it: the bliss and honour prepared for them in the Hereafter. Ibn Kathir reads the sentence as a guarantee, since Allah Himself announces it. Al-Qurtubi gives the reason for announcing it early: that the believers may have their joy in advance and grow more eager in obedience.",
            "bn": "যালিকাল্লাযী ইউবাশশিরুল্লাহু ইবাদাহুল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত: এটাই সেই সুসংবাদ, যা আল্লাহ দেন তাঁর সেই বান্দাদের, যারা ঈমান এনেছে ও সৎকাজ করেছে। 'এটাই' শব্দটা ইশারা করে পেছনে, ৪২:২২ আয়াতের দিকে, যেখানে মুমিনরা জান্নাতের বাগিচায়। তাবারী জিনিসটার নাম বলে দেন: আখিরাতে তাদের জন্য তৈরি রাখা নিয়ামত ও সম্মান। ইবন কাসীর বাক্যটিকে পড়েন নিশ্চয়তা হিসেবে, কারণ খবরটা আল্লাহ নিজেই দিচ্ছেন। আগেভাগে খবর দেওয়ার কারণ বলেন কুরতুবী: মুমিনরা যেন আনন্দটা আগেই পেয়ে যায়, আর আনুগত্যে তাদের আগ্রহ আরও বাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call That Charges Nothing",
          "bn": "যে দাওয়াতের কোনো দাম নেই"
        },
        "p": [
          {
            "en": "Qul la as'alukum 'alayhi ajran: say, I ask of you no reward for it. In at-Tabari the words go to those of his people who disputed with him about the Hour: I ask no wage from your wealth for calling you to the truth and for my sincere advice. As-Sa'di widens what is refused: not your wealth, not authority over you, nor any other aim. Ibn Kathir adds what is asked instead: hold back your harm and let me deliver my Lord's messages; if you will not help me, do not hurt me.",
            "bn": "কুল লা আসআলুকুম আলাইহি আজরা: বলুন, এর জন্য আমি তোমাদের কাছে কোনো প্রতিদান চাই না। তাবারীর ব্যাখ্যায় নবী ﷺ কথাটা বলছেন নিজের কওমের সেই লোকদের, যারা কিয়ামত নিয়ে তাঁর সঙ্গে তর্ক করত। যে সত্য আমি নিয়ে এসেছি তার দিকে ডাকার জন্য, আর যে আন্তরিক উপদেশ দিচ্ছি তার জন্য, তোমাদের সম্পদ থেকে কোনো মজুরি বা বিনিময় আমি চাই না। সা'দী প্রত্যাখ্যানের পরিধিটা বাড়িয়ে দেন: সম্পদ নয়, তোমাদের উপর কর্তৃত্ব বা নেতৃত্বও নয়, অন্য কোনো স্বার্থও নয়। ইবন কাসীর জানান, তাহলে চাওয়া হচ্ছে কী। তোমাদের অনিষ্ট থেকে আমাকে রেহাই দাও, রবের বার্তা পৌঁছাতে দাও। সাহায্য না করলে অন্তত কষ্ট দিয়ো না।"
          },
          {
            "en": "Then comes illa al-mawaddata fi l-qurba, and the commentators pause on illa, except. Al-Qurtubi quotes az-Zajjaj that the exception is not of the same kind as what precedes it, and at-Tabari calls it disconnected: I ask no wage, but I do ask for love in kinship. Al-Baghawi concludes that this is no wage for delivering the message, and as-Sa'di that its benefit returns to them, so it is no wage at all. Ma'arif al-Qur'an recalls that every prophet said his reward lay with Allah alone.",
            "bn": "এরপর আসে ইল্লাল মাওয়াদ্দাতা ফিল কুরবা, আর তাফসীরকারেরা থামেন 'ইল্লা', অর্থাৎ 'তবে' শব্দটিতে। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন: এই ব্যতিক্রম আগের জিনিসের জাতের নয়। তাবারী একে বলেন বিচ্ছিন্ন ব্যতিক্রম। মানে দাঁড়ায়, কোনো মজুরি চাই না, তবে আত্মীয়তার ভালোবাসা চাই। বাগাভী এর ফল টেনে বলেন, রিসালাত পৌঁছানোর বদলে এটা কোনো মজুরি নয়। সা'দীর কথায়, যা চাওয়া হচ্ছে তার উপকার ফিরে যায় তাদেরই কাছে, কাজেই তা আদৌ মজুরি নয়। মাআরিফুল কুরআন মনে করিয়ে দেয়, প্রত্যেক নবীই নিজের কওমকে বলেছেন, তাঁর প্রতিদান কেবল আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Kinship, Which Love",
          "bn": "কার আত্মীয়তা, কোন ভালোবাসা"
        },
        "p": [
          {
            "en": "At-Tabari opens the question plainly: the people of interpretation differed. Some took the words as spoken to Quraysh: love me for my kinship with you, and keep the tie of womb between us. Ash-Sha'bi relates from Ibn 'Abbas that no clan of Quraysh lacked kinship with the Prophet ﷺ. Abu Malik spells it out: his own clan was Banu Hashim, his mother's Banu Zuhra, his father's mother's Banu Makhzum. Ikrima, in al-Qurtubi, adds that Quraysh kept their ties of kin, then cut him off once he was sent.",
            "bn": "তাবারী প্রশ্নটা সোজাসুজি তোলেন: তাফসীরবিদদের মধ্যে মতভেদ হয়েছে। কেউ কেউ বলেছেন, কথাটা কুরাইশকে বলা। আমার সঙ্গে তোমাদের যে আত্মীয়তা, তার খাতিরে আমাকে ভালোবাসো, আমাদের মাঝের রক্তের সম্পর্ক রক্ষা করো। শা'বী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, কুরাইশের এমন কোনো শাখা ছিল না, যাদের সঙ্গে নবী ﷺ-এর আত্মীয়তা নেই। আবু মালিক খুলে বলেন: তাঁর নিজের গোত্র বনু হাশিম, মায়ের বনু যুহরা, আর দাদির বনু মাখযূম। কুরতুবীর বর্ণনায় ইকরিমা যোগ করেন, কুরাইশ আত্মীয়তার বাঁধন রক্ষা করত, কিন্তু তিনি নবী হওয়ার পর তাঁর সঙ্গেই সম্পর্ক ছিন্ন করল।"
          },
          {
            "en": "A second group read al-qurba as the Prophet's ﷺ own kin; at-Tabari frames it as words to his believing followers: I ask no wage except that you love my relatives. Among those he cites are Sa'id ibn Jubayr and 'Amr ibn Shu'ayb, who answered simply: the kin of the Prophet ﷺ. Al-Qurtubi adds 'Ali ibn al-Husayn and as-Suddi; Ibn Kathir glosses the view as treating them well. Al-Baghawi notes a further difference over who they are: Fatima, 'Ali and their sons, or Banu Hashim and Banu al-Muttalib, who are barred from charity.",
            "bn": "আরেক দল আল-কুরবা বলতে বুঝেছেন নবী ﷺ-এর নিজের আত্মীয়দের। তাবারী এ মতকে সাজান অনুসারী মুমিনদের প্রতি কথা হিসেবে: তোমাদের কাছে কোনো মজুরি চাই না, শুধু চাই তোমরা আমার আত্মীয়দের ভালোবাসো। এ মতের পক্ষে তিনি যাঁদের নাম আনেন, তাঁদের মধ্যে আছেন সাঈদ ইবন জুবাইর ও আমর ইবন শুআইব। আমরের উত্তর ছিল ছোট্ট: নবী ﷺ-এর আত্মীয়স্বজন। কুরতুবী এ তালিকায় যোগ করেন আলী ইবনুল হুসাইন ও সুদ্দীকে। ইবন কাসীর এ মতের ব্যাখ্যা দেন: তাঁদের সঙ্গে সদাচরণ ও সদ্ব্যবহার করা। বাগাভী জানান, এরপর মতভেদ হয়েছে তাঁরা কারা, তা নিয়ে। কারও মতে ফাতিমা, আলী ও তাঁদের সন্তানেরা। কারও মতে যাঁদের জন্য সদকা নিষিদ্ধ, অর্থাৎ বনু হাশিম ও বনুল মুত্তালিব।"
          },
          {
            "en": "A third group took qurba as nearness to Allah; al-Qurtubi notes that qurbah and qurbā mean the same, like zulfah and zulfā. At-Tabari gives it from al-Hasan al-Basri: except drawing near to Allah and seeking His love through righteous deeds, and from Qatada in like words. He also relates, through Mujahid from Ibn 'Abbas, a report giving it as the Prophet's ﷺ words: except that you love Allah and draw near to Him by obeying Him. A fourth view, from 'Abdullah ibn al-Qasim, reads it as an order to keep your own kin.",
            "bn": "তৃতীয় একদল কুরবা শব্দকে নিয়েছেন আল্লাহর নৈকট্য অর্থে। কুরতুবী বুঝিয়ে দেন, কুরবাহ আর কুরবা একই অর্থের, যেমন যুলফাহ আর যুলফা। তাবারী এ মত আনেন হাসান বসরী থেকে, যিনি বলেছেন: আল্লাহর নৈকট্য লাভ আর নেক আমলের মাধ্যমে তাঁর ভালোবাসা খোঁজা ছাড়া আর কিছু নয়। কাতাদা থেকেও প্রায় একই কথা তিনি আনেন। মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি এমন এক বর্ণনাও আনেন, যেখানে কথাটা নবী ﷺ-এর নিজের মুখে: তবে এটুকু চাই যে তোমরা আল্লাহকে ভালোবাসো আর তাঁর আনুগত্য করে তাঁর নৈকট্য খোঁজো। তাবারীতে চতুর্থ একটি মতও আছে, আবদুল্লাহ ইবনুল কাসিম থেকে: নিজের আত্মীয়দের সঙ্গে সম্পর্ক রক্ষার নির্দেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "You Have Hurried, Said Ibn 'Abbas",
          "bn": "তুমি তাড়াহুড়া করলে"
        },
        "p": [
          {
            "en": "Al-Bukhari's Sahih, 4818, quoted here by Ibn Kathir and al-Baghawi, reads in the Dar-us-Salam English: \"Narrated Ibn 'Abbas: That he was asked (regarding): \"Except to be kind to me for my Kinship with you.' (42.23) Sa'id bin Zubair (who was present then) said, \"It means here (to show what is due for) the relatives of Muhammad.\" On that Ibn 'Abbas said: you have hurried in giving the answer! There was no branch of the tribe of Quraish but the Prophet (ﷺ) had relatives therein. The Prophet (ﷺ) said, \"I do not want anything from (you ) except to be Kind to me for my Kinship with you.\"\"",
            "bn": "প্রথম দুটি মত মুখোমুখি হয় বুখারীর সহীহ গ্রন্থের ৪৮১৮ নম্বর বর্ণনায়, যা ইবন কাসীর ও বাগাভী এ আয়াতের আলোচনায় উদ্ধৃত করেন। বর্ণনাটি এই: ইবন আব্বাস (রাঃ)-কে 'ইল্লাল মাওয়াদ্দাতা ফিল কুরবা' (৪২.২৩) সম্পর্কে জিজ্ঞেস করা হলো। সাঈদ ইবন জুবাইর বললেন, এর মানে মুহাম্মাদ ﷺ-এর পরিবারের আত্মীয়তা। তখন ইবন আব্বাস বললেন: তুমি তাড়াহুড়া করলে! কুরাইশের এমন কোনো শাখা ছিল না, যাদের মধ্যে নবী ﷺ-এর আত্মীয়তা ছিল না। তিনি বলেছিলেন: শুধু এটুকু যে, আমার আর তোমাদের মাঝে যে আত্মীয়তা আছে, তোমরা তা রক্ষা করো।"
          },
          {
            "en": "Two things are worth noticing. The Arabic of the closing words is illa an tasilu ma bayni wa baynakum min al-qaraba, except that you keep the kinship between me and you, which the English renders as kindness to me for my kinship. And the hadith preserves both names: Sa'id ibn Jubayr's answer is the second reading, Ibn 'Abbas's correction the first, and al-Baghawi and Ibn Kathir still list Sa'id's view among the opinions on the verse. Ibn Kathir adds that Ahmad also records the report from Shu'ba.",
            "bn": "দুটি বিষয় লক্ষ করার মতো। শেষ বাক্যের আরবি হলো ইল্লা আন তাসিলূ মা বাইনী ওয়া বাইনাকুম মিনাল কারাবা: তবে এটুকু যে, আমার আর তোমাদের মাঝের আত্মীয়তা তোমরা রক্ষা করো। ইংরেজি অনুবাদে একে বলা হয়েছে আত্মীয়তার খাতিরে আমার প্রতি সদয় হওয়া। দ্বিতীয়ত, হাদীসটি দুজনের নামই ধরে রেখেছে। সাঈদ ইবন জুবাইরের উত্তর হলো দ্বিতীয় মত, আর ইবন আব্বাসের সংশোধন প্রথম মত। বাগাভী ও ইবন কাসীর এই কথোপকথন উদ্ধৃত করেও সাঈদের মতটি আয়াতের ব্যাখ্যাগুলোর তালিকায় রেখে দেন। ইবন কাসীর জানান, ইমাম আহমাদও শু'বা থেকে বর্ণনাটি এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of One Preposition",
          "bn": "একটি অব্যয়ের ভার"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. The reading he judges most likely right, and closest to the plain wording, is: I ask no wage, people of Quraysh, except that you love me for my kinship with you and keep the tie between us. His argument is grammatical. Love my kin would be mawaddat al-qurba; drawing near to Allah would be al-mawadda bi-l-qurba. The presence of fi, in, is for him the clearest proof that the sense is my love in my kinship among you.",
            "bn": "তাবারী প্রশ্নটা খোলা রাখেন না। তাঁর বিচারে সবচেয়ে সঠিক আর আয়াতের বাহ্যিক শব্দের সবচেয়ে কাছের ব্যাখ্যা এই: হে কুরাইশ, তোমাদের কাছে কোনো মজুরি চাই না, শুধু চাই তোমাদের সঙ্গে আমার আত্মীয়তার খাতিরে আমাকে ভালোবাসো আর আমাদের মাঝের বাঁধনটা রক্ষা করো। তাঁর যুক্তি ব্যাকরণের। অর্থ যদি হতো 'আমার আত্মীয়দের ভালোবাসো', তবে আয়াতে থাকত মাওয়াদ্দাতাল কুরবা। আর যদি হতো আল্লাহর নৈকট্য, তবে থাকত আল-মাওয়াদ্দাতা বিল কুরবা। তাঁর মতে 'ফী' অব্যয়টির উপস্থিতিই সবচেয়ে স্পষ্ট প্রমাণ যে মানে হলো: তোমাদের মধ্যে আমার আত্মীয়তার কারণে আমার প্রতি ভালোবাসা।"
          },
          {
            "en": "Ibn Kathir reaches the same place by another road: the right interpretation is the one Ibn 'Abbas gave, as al-Bukhari relates, and Ma'arif al-Qur'an calls it the view of most commentators. As-Sa'di offers two possibilities, love of the Prophet ﷺ for kinship over and above what faith owes him, or a sincere love of Allah shown in drawing near to Him, and on either nothing is asked as a wage. Al-Qurtubi and al-Baghawi set the readings side by side. This article leaves the weighing with them.",
            "bn": "ইবন কাসীর অন্য পথ ধরে একই জায়গায় পৌঁছান। তাঁর মতে সঠিক ব্যাখ্যা সেটাই, যা ইবন আব্বাস (রাঃ) দিয়েছেন, যেমনটা বুখারী বর্ণনা করেছেন। মাআরিফুল কুরআন বলে, অধিকাংশ তাফসীরকার এ মতই গ্রহণ করেছেন। সা'দী দুটি সম্ভাবনা দেখান। একটি হলো আত্মীয়তার খাতিরে নবী ﷺ-কে ভালোবাসা, যা ঈমানের দাবি হিসেবে তাঁর প্রতি যে ভালোবাসা ফরয, তার চেয়েও বাড়তি। অন্যটি হলো আল্লাহর প্রতি খাঁটি ভালোবাসা, যার প্রকাশ তাঁর নৈকট্য খোঁজায়। দুই অর্থেই মজুরি হিসেবে কিছু চাওয়া হচ্ছে না। কুরতুবী ও বাগাভী মতগুলো পাশাপাশি সাজিয়ে রাখেন। পাল্লা কোন দিকে ভারী, এ লেখা সে বিচার তাঁদের হাতেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Occasions Told, Then Tested",
          "bn": "শানে নুযূল, তারপর যাচাই"
        },
        "p": [
          {
            "en": "Several occasions are reported, and the commentators who relay them also test them. At-Tabari and Ibn Kathir carry a report through Miqsam from Ibn 'Abbas: the Ansar boasted of their deeds, the Prophet ﷺ reminded them that Allah had honoured and guided them through him, they knelt and offered their wealth, and the verse came down. Ibn Kathir names a weak narrator in its chain, Yazid ibn Abi Ziyad, and doubts a Madinan setting: the surah is Makkan, and he sees no fit between the verse and that story.",
            "bn": "আয়াতটির কয়েকটি শানে নুযূল বর্ণিত হয়েছে, আর যাঁরা তা বর্ণনা করেন, তাঁরা নিজেরাই তা যাচাইও করেন। তাবারী ও ইবন কাসীর মিকসামের সূত্রে ইবন আব্বাস (রাঃ) থেকে এক বর্ণনা আনেন। আনসাররা নিজেদের কৃতিত্ব নিয়ে গর্ব করছিলেন। নবী ﷺ তাঁদের মনে করিয়ে দিলেন, আল্লাহ তাঁর মাধ্যমেই তাঁদের সম্মান ও হিদায়াত দিয়েছেন। তাঁরা হাঁটু গেড়ে বসে নিজেদের সম্পদ পেশ করলেন, আর তখন আয়াতটি নাযিল হলো। ইবন কাসীর এর সনদে একজন দুর্বল বর্ণনাকারীর নাম বলেন: ইয়াযীদ ইবন আবী যিয়াদ। তিনি আরও বলেন, মদীনায় নাযিল হওয়ার কথাটা প্রশ্নসাপেক্ষ। সূরাটি মাক্কী, আর ওই ঘটনার সঙ্গে আয়াতের কোনো মিল তিনি দেখেন না।"
          },
          {
            "en": "A second report, from Sa'id ibn Jubayr via Ibn 'Abbas, has the Companions ask whom they are commanded to love, and the answer names Fatima and her children; al-Qurtubi's version names 'Ali, Fatima and their two sons. Ibn Kathir calls the chain weak, with an unnamed man and a narrator whose report he will not accept here. He adds chronology: the surah is Makkan, and Fatima had no children then, having married 'Ali only after Badr, in the second year of the Hijra. Ma'arif al-Qur'an also calls it weak.",
            "bn": "দ্বিতীয় বর্ণনাটি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে। সাহাবীরা জিজ্ঞেস করলেন, যাঁদের ভালোবাসার আদেশ এল, তাঁরা কারা? উত্তরে এল ফাতিমা ও তাঁর সন্তানদের নাম। কুরতুবীর এক বর্ণনায় আছে আলী, ফাতিমা ও তাঁদের দুই ছেলের নাম। ইবন কাসীর এর সনদকে দুর্বল বলেন। এতে এক অজ্ঞাতনামা ব্যক্তি আছে, আর আছেন এমন এক বর্ণনাকারী, যাঁর বর্ণনা এ বিষয়ে তিনি গ্রহণ করেন না। সময়ের হিসাব থেকেও তিনি আপত্তি তোলেন। সূরাটি মাক্কী, আর তখন ফাতিমার কোনো সন্তানই ছিল না। আলীর সঙ্গে তাঁর বিয়েই হয়েছে বদরের পরে, হিজরতের দ্বিতীয় বছরে। মাআরিফুল কুরআনও বর্ণনাটিকে দুর্বল বলে।"
          },
          {
            "en": "Al-Qurtubi relays a Makkan occasion from Qatada: the idolaters said Muhammad perhaps wanted a wage, and the verse came down; ath-Tha'labi found this the better fit. Ad-Dahhak and al-Husayn ibn al-Fadl held the verse abrogated by 34:47, whatever payment I asked of you is yours. Al-Baghawi rejects this: loving the Prophet ﷺ, sparing him harm, loving his kin and drawing near to Allah are obligations that cannot be abrogated. No occasion here is firm enough to lean on, so this article reads the verse where it stands.",
            "bn": "কুরতুবী কাতাদা থেকে মক্কার এক প্রেক্ষাপট আনেন। মুশরিকরা বলেছিল, মুহাম্মাদ হয়তো এসব করছে কোনো মজুরির আশায়, তখন আয়াতটি নাযিল হয়। তিনি জানান, সা'লাবীর মতে এ বর্ণনাই আয়াতের সঙ্গে বেশি মানানসই। দাহহাক ও হুসাইন ইবনুল ফাদল বলেছিলেন, ৩৪:৪৭ আয়াত এ আয়াতকে রহিত করেছে: যে প্রতিদানই তোমাদের কাছে চেয়ে থাকি, তা তোমাদেরই। বাগাভী এ মত নাকচ করেন। নবী ﷺ-কে ভালোবাসা, তাঁকে কষ্ট না দেওয়া, তাঁর আত্মীয়দের ভালোবাসা আর আনুগত্য দিয়ে আল্লাহর নৈকট্য খোঁজা, সবই দ্বীনের ফরয, এর কোনোটাই রহিত হতে পারে না। এখানকার কোনো শানে নুযূলই ভর দেওয়ার মতো মজবুত নয়। তাই এ লেখা আয়াতটিকে পড়ে তার নিজের জায়গাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Nobody Disputes",
          "bn": "যে সম্মান নিয়ে বিতর্ক নেই"
        },
        "p": [
          {
            "en": "Whichever reading they prefer, the commentators who doubt the Madinan reports do not lower the Prophet's ﷺ household. Ibn Kathir, right after siding with Ibn 'Abbas, writes that the counsel to treat the people of the House well, to respect and honour them, is not to be denied, for they come of a pure lineage, the noblest house on the face of the earth. Ma'arif al-Qur'an says love for the Prophet's ﷺ family has never been disputed in the community, which takes it unanimously as a requirement of faith.",
            "bn": "যে মতই তাঁরা পছন্দ করুন, মদীনার বর্ণনাগুলোতে যাঁরা সন্দেহ করেন, তাঁরা নবী ﷺ-এর পরিবারের মর্যাদা এতটুকু খাটো করেন না। ইবন আব্বাসের মত বেছে নেওয়ার ঠিক পরেই ইবন কাসীর লেখেন, আহলে বাইত সম্পর্কে যে ওসিয়ত, তাঁদের সঙ্গে সদ্ব্যবহার, তাঁদের সম্মান ও কদর করার যে নির্দেশ, তা অস্বীকার করার উপায় নেই। কারণ তাঁরা এক পবিত্র বংশধারা, পৃথিবীর বুকে সবচেয়ে সম্ভ্রান্ত ঘরের মানুষ। মাআরিফুল কুরআন বলে, নবী ﷺ-এর পরিবারের প্রতি ভালোবাসা উম্মাহর মধ্যে কখনো বিতর্কের বিষয় ছিল না। গোটা উম্মাহ একমত হয়ে একে ঈমানের দাবি হিসেবে মেনেছে।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both quote, through al-Bukhari's chain, a saying of Abu Bakr. Sahih al-Bukhari 3713 gives it in the Dar-us-Salam English as: \"Abu Bakr: Look at Muhammad through his family (i.e. if you are no good to his family you are not good to him).\" These are a Companion's words, and they are not tied to this verse. And whichever reading one holds, al-Baghawi counts love of the Prophet's ﷺ kin among the obligations of the religion that no abrogation can touch.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই বুখারীর সনদে আবু বকর (রাঃ)-এর একটি উক্তি আনেন। সহীহ বুখারী ৩৭১৩-এ তা এসেছে এভাবে: মুহাম্মাদ ﷺ-এর পরিবারের ব্যাপারে তাঁর দিকে খেয়াল রাখো। ইংরেজি অনুবাদে বন্ধনীতে ব্যাখ্যা দেওয়া হয়েছে: তাঁর পরিবারের প্রতি তুমি ভালো না হলে তাঁর প্রতিও ভালো নও। এটা একজন সাহাবীর কথা, আর এ আয়াতের সঙ্গে এর সরাসরি যোগ নেই। আর যে ব্যাখ্যাই কেউ গ্রহণ করুক, বাগাভী নবী ﷺ-এর আত্মীয়দের ভালোবাসাকে দ্বীনের সেই ফরযগুলোর মধ্যে গণ্য করেন, যা কখনো রহিত হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Good Deed, Then More",
          "bn": "একটি নেকি, তারপর আরও"
        },
        "p": [
          {
            "en": "Wa man yaqtarif hasanatan nazid lahu fiha husna: and whoever earns a good deed, We increase for him good in it. Al-Qurtubi traces the verb: the root qarf means earning, as when a man is said to yaqrifu for his family, and iqtiraf is acquiring. Ibn Zayd, in at-Tabari, says simply that iqtiraf is doing. At-Tabari names the deed: an act in which a believer obeys Allah. As-Sa'di gives examples: prayer, fasting, Hajj, or kindness to other people.",
            "bn": "ওয়া মান ইয়াকতারিফ হাসানাতান নাযিদ লাহূ ফীহা হুসনা: আর যে একটি নেকি অর্জন করে, আমি তাতে তার জন্য কল্যাণ আরও বাড়িয়ে দিই। কুরতুবী ক্রিয়াটির শিকড় খোঁজেন। কারফ ধাতুর মূল অর্থ উপার্জন। কেউ পরিবারের জন্য রোজগার করলে আরবরা বলে, সে তাদের জন্য ইয়াকরিফু। আর ইকতিরাফ মানে অর্জন করা। তাবারীতে ইবন যায়দ সোজা বলেন, ইকতিরাফ মানে আমল করা। তাবারী আমলটা চিনিয়ে দেন: এমন কাজ, যাতে কোনো মুমিন আল্লাহর আনুগত্য করে। সা'দী উদাহরণ দেন: নামায, রোযা, হজ, কিংবা মানুষের প্রতি সদাচরণ।"
          },
          {
            "en": "The commentators describe the increase in two ways. At-Tabari and the Muyassar make it multiplication: in place of one, ten, and onward to whatever reward Allah wills. Ibn Kathir reads it as reward and sets beside it 4:40: if there is a good deed, He multiplies it and gives from Himself a great reward. He then quotes one of the early generations: part of the reward of a good deed is the good deed after it, and part of the recompense of a bad deed is the bad deed after it.",
            "bn": "এই বৃদ্ধিকে তাফসীরকারেরা দুই রকমভাবে বর্ণনা করেন। তাবারী ও মুয়াসসারের কাছে এটা গুণ করে বাড়ানো: একটির জায়গায় দশটি, তারপর আল্লাহ যত প্রতিদান চান ততদূর। ইবন কাসীর একে পড়েন সওয়াব হিসেবে, আর পাশে রাখেন ৪:৪০ আয়াত: কোনো নেকি থাকলে আল্লাহ তা বহুগুণ করেন এবং নিজের পক্ষ থেকে বিরাট প্রতিদান দেন। এরপর তিনি পূর্বসূরিদের একজনের কথা আনেন: নেকির প্রতিদানের একটা অংশ হলো তার পরের নেকি, আর গুনাহর শাস্তির একটা অংশ হলো তার পরের গুনাহ।"
          },
          {
            "en": "As-Sa'di carries that into the doer's own life. The increase, he says, is that Allah opens his chest and eases his affairs; the deed becomes a cause of being granted another; his standing rises with Allah and with people, and reward reaches him now and later. On this reading the verse that began with gardens in the next world reaches into this one too, and a single good act does not stay single.",
            "bn": "সা'দী কথাটাকে আমলকারীর জীবনের ভেতরে টেনে আনেন। তাঁর মতে বৃদ্ধি মানে, আল্লাহ তার বুক খুলে দেন, কাজকর্ম সহজ করে দেন। একটি নেক কাজ আরেকটি নেক কাজের তাওফীকের উপলক্ষ হয়ে যায়। আল্লাহর কাছে ও মানুষের কাছে তার মর্যাদা উঁচু হয়, আর সে দুনিয়াতেও প্রতিদান পায়, আখিরাতেও। এই ব্যাখ্যায়, যে আয়াত শুরু হয়েছিল পরকালের বাগিচা দিয়ে, তার প্রতিশ্রুতি এই দুনিয়াতেও এসে পৌঁছায়। একটি নেক কাজ একা থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiving Much, Thanking Little",
          "bn": "অনেক ক্ষমা, অল্পেরও কদর"
        },
        "p": [
          {
            "en": "The verse ends inna Allaha ghafurun shakur: Allah is Forgiving, Appreciative. At-Tabari reads it as forgiving of His servants' sins, appreciative of their good deeds and obedience. Qatada, through him, says: forgiving of sins, appreciative of good deeds, which He multiplies. Ibn Zayd turns the gratitude around: He forgave them their sins, and thanked them for blessings that He Himself had given them and placed in them. Ibn Kathir puts the pair as a balance: He forgives many bad deeds and makes much of a few good ones.",
            "bn": "আয়াত শেষ হয় ইন্নাল্লাহা গাফূরুন শাকূর দিয়ে: নিশ্চয় আল্লাহ ক্ষমাশীল, কদরদান। তাবারী এর অর্থ করেন, বান্দাদের গুনাহর ক্ষমাকারী, তাদের নেক আমল ও আনুগত্যের কদরকারী। তাঁর সূত্রে কাতাদা বলেন: গুনাহ ক্ষমা করেন, নেকির কদর করেন এবং তা বহুগুণ করে দেন। ইবন যায়দ এমন এক কথা যোগ করেন, যা কৃতজ্ঞতার দিকটাই উল্টে দেয়। তিনি তাদের গুনাহ মাফ করলেন, আর যে নিয়ামত তিনি নিজেই তাদের দিয়েছিলেন, তাদের ভেতরে রেখেছিলেন, তার জন্যই তাদের কদর করলেন। ইবন কাসীর জোড়াটাকে দাঁড়িপাল্লার মতো সাজান: অনেক মন্দ কাজ তিনি ক্ষমা করেন, আর অল্প নেক কাজকে অনেক করে দেন।"
          },
          {
            "en": "As-Sa'di says He forgives sins however great once they are repented of, and rewards a little work with much; al-Baghawi, that He appreciates the small until He multiplies it. Beside the rest of the verse, the pairing is telling: a Messenger who asks no wage is sent by a Lord who pays far beyond the deed, and a hearer who has fallen short is met first with forgiveness. The verse leaves its reader plain work: keep the ties that bind you, give without naming a price, and do the next good thing.",
            "bn": "সা'দী বলেন, তওবা করলে গুনাহ যত বড়ই হোক তিনি মাফ করে দেন, আর অল্প আমলের বদলে দেন অনেক প্রতিদান। বাগাভীর কথায়, তিনি অল্পেরও কদর করেন, শেষে তা বহুগুণ করে দেন। আয়াতের বাকি অংশের পাশে রাখলে জোড়াটার অর্থ আরও খোলে। যে রাসূল কোনো মজুরি চান না, তাঁকে পাঠিয়েছেন এমন রব, যিনি আমলের চেয়ে ঢের বেশি দেন। আর যে শ্রোতা কমতি করেছে, তাকে প্রথমে অভ্যর্থনা জানায় ক্ষমা। পাঠকের জন্য আয়াতের বার্তা তাই সহজ: আত্মীয়তার বাঁধন রক্ষা করুন, দাম না হেঁকে দান করুন, আর পরের নেক কাজটা করে ফেলুন, তা যত ছোটই দেখাক।"
          }
        ]
      }
    ]
  },
  "42:24": {
    "sections": [
      {
        "h": {
          "en": "Accused, and Answered by Allah",
          "bn": "অপবাদ তাঁকে, জবাব আল্লাহর"
        },
        "p": [
          {
            "en": "Am yaquluna iftara 'ala Allahi kadhiban: or do they say, he has invented a lie against Allah? Al-Qurtubi hears the surah completing a thought. In 42:15 the Prophet ﷺ was told to say, I believe in whatever Book Allah has sent down, and 42:17 said that Allah sent down the Book in truth. To finish the explanation, the verse now brings out what the other side says of that Book. Al-Qurtubi names the speakers as the disbelievers of Quraysh, al-Baghawi as those of Makkah, and at-Tabari as the idolaters.",
            "bn": "আম ইয়াকূলূনাফতারা আলাল্লাহি কাযিবা: নাকি তারা বলে, তিনি আল্লাহর নামে মিথ্যা বানিয়েছেন? কুরতুবীর মতে সূরার আগের একটা কথা এখানে এসে পূর্ণ হচ্ছে। ৪২:১৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল, আল্লাহ যে কিতাবই নাযিল করেছেন আমি তাতে ঈমান এনেছি। ৪২:১৭ আয়াতে এসেছে, আল্লাহ সত্যসহ কিতাব নাযিল করেছেন। বয়ানটা সম্পূর্ণ করতে এবার এল সেই কিতাব নিয়ে অপর পক্ষের কথা। বক্তা কারা? কুরতুবী বলেন কুরাইশের কাফিররা, বাগাভী বলেন মক্কার কাফিররা, আর তাবারী বলেন মুশরিকরা।"
          },
          {
            "en": "The opening am is heard as a question or as a turn. Al-Qurtubi treats its mim as a connective, so the sense is simply, do they say he has invented? Al-Baghawi glosses it bal yaquluna, rather, they say, and the Muyassar joins both: rather, do these idolaters say it? In 10:38, 11:13 and 46:8, where the charge is that he invented the Qur'an, a command follows at once: say. Here no such command comes. The reply speaks about Allah's own will, and it is addressed to the man who was accused.",
            "bn": "শুরুর 'আম' শব্দটি কেউ শোনেন প্রশ্ন হিসেবে, কেউ কথার মোড় ঘোরা হিসেবে। কুরতুবীর কাছে এর মীম কেবল সংযোগের অক্ষর, অর্থ তাই সোজা: তারা কি বলে তিনি বানিয়েছেন? বাগাভী অর্থ করেন 'বাল ইয়াকূলূনা', বরং তারা বলে। মুয়াসসার দুটোকে মেলায়: বরং এই মুশরিকরা কি এমন কথা বলে? ১০:৩৮, ১১:১৩ ও ৪৬:৮ আয়াতে, যেখানে অভিযোগ ছিল তিনি কুরআন বানিয়েছেন, সঙ্গে সঙ্গেই হুকুম আসে: বলুন। এখানে তেমন হুকুম নেই। জবাবটি আল্লাহর নিজের ইচ্ছার কথা বলে, আর তা বলা হয় যাঁকে অপবাদ দেওয়া হয়েছে তাঁকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Worst Name for a Messenger",
          "bn": "রাসূলের নামে জঘন্যতম কথা"
        },
        "p": [
          {
            "en": "At-Tabari puts the charge in their voice: Muhammad brought what he recites to us as a fabrication from himself. As-Sa'di calls it an audacity and a lie on their part, the ugliest thing they could have thrown at him, and he adds that they knew his truthfulness and his trustworthiness. Al-Bukhari (7) preserves an admission of the kind: Abu Sufyan (RA), still an opponent then, told Heraclius that they had never accused him of lying before he made his claim. That exchange is quoted in the reflection on 26:125.",
            "bn": "তাবারী অভিযোগটা তাদের মুখের ভাষাতেই তুলে ধরেন: মুহাম্মাদ আমাদের যা পড়ে শোনান, তা তাঁর নিজের বানানো। সা'দীর ভাষায় এ ছিল তাদের দুঃসাহস আর মিথ্যা, তাঁর দিকে ছুড়ে দেওয়া সবচেয়ে কুৎসিত কথা। অথচ তাঁর সত্যবাদিতা আর আমানতদারি তাদের জানা ছিল, সে কথাও তিনি যোগ করেন। এমন এক স্বীকারোক্তি বুখারীতে (৭) আছে। আবু সুফিয়ান (রাঃ) তখনো বিরোধী শিবিরে। হিরাক্লিয়াসকে তিনি জানিয়েছিলেন, এই দাবির আগে তাঁরা কখনো তাঁকে মিথ্যার অভিযোগ দেননি। কথোপকথনটি উদ্ধৃত আছে ২৬:১২৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di then shows how far the accusation reaches. It is a slur on Allah Himself, he says, for on their claim Allah had let a great corruption be preached openly in His name and then supported the preacher with plain miracles and compelling proofs. The Qur'an has its own measure for what they alleged: 6:21 asks who does greater wrong than whoever invents a lie against Allah. They were laying that wrong, the gravest kind, on the man who had warned them against it.",
            "bn": "অপবাদটা কতদূর গড়ায়, এরপর সা'দী তা দেখান। তাঁর মতে এ খোদ আল্লাহর শানে দোষ দেওয়া। কারণ তাদের দাবি মানলে দাঁড়ায়, আল্লাহ নিজের নামে এক বিরাট ফাসাদের প্রকাশ্য প্রচার চলতে দিয়েছেন, তার উপর সেই প্রচারককে স্পষ্ট মুজিযা আর অকাট্য দলিল দিয়ে সাহায্যও করেছেন। তারা যা বলছিল, কুরআনে তার ওজন মাপা আছে। ৬:২১ আয়াতের প্রশ্ন: আল্লাহর নামে যে মিথ্যা বানায়, তার চেয়ে বড় যালিম কে? যিনি তাদের এ থেকে সাবধান করেছিলেন, সবচেয়ে ভারী সেই যুলুমের দায় তারা চাপাচ্ছিল তাঁরই উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "If He Willed, a Seal",
          "bn": "তিনি চাইলে একটি মোহর"
        },
        "p": [
          {
            "en": "Fa-in yasha'i Allahu yakhtim 'ala qalbika: if Allah willed, He would seal your heart. The reading most of these commentators carry is about the Qur'an itself. Qatada, in at-Tabari, says: and He would make you forget the Qur'an. At-Tabari adopts it, as-Suddi glosses yakhtim as He would stamp, and Ibn Kathir says Allah would have stamped the heart and taken back what He had given of the Qur'an. All of this stands under a condition. Ibn Kathir words it: if you had invented a lie against Him, as these ignorant people claim.",
            "bn": "ফাইঁ ইয়াশাইল্লাহু ইয়াখতিম আলা কালবিক: আল্লাহ চাইলে আপনার অন্তরে মোহর মেরে দিতেন। এই তাফসীরকারদের বেশির ভাগ যে ব্যাখ্যা আনেন, তা খোদ কুরআনকে নিয়ে। তাবারীতে কাতাদার কথা: তখন তিনি আপনাকে কুরআন ভুলিয়ে দিতেন। তাবারী নিজেও এ অর্থ নেন। সুদ্দী ইয়াখতিমের অর্থ বলেন ছাপ মেরে দেওয়া। ইবন কাসীর বলেন, আল্লাহ অন্তরে ছাপ মেরে দিতেন আর কুরআনের যা দিয়েছিলেন তা ফিরিয়ে নিতেন। তবে সবটাই শর্তের অধীন। ইবন কাসীরের ভাষায় শর্তটা এই: যদি আপনি তাঁর নামে মিথ্যা বানাতেন, যেমনটা এই অজ্ঞ লোকেরা দাবি করে।"
          },
          {
            "en": "A sealed heart is a phrase the Qur'an uses elsewhere for people who shut out guidance, in 2:7 and 45:23, and as a question put to the deniers in 6:46. Here the same verb stands beside the heart of the Prophet ﷺ, and it stands inside an if. At-Tabari explains for whom the sentence is meant: it is Allah informing those who disbelieved in Him and claimed that Muhammad had made up this Qur'an, telling them what He would have done had that been so. Al-Qurtubi and al-Baghawi say the same after quoting Qatada.",
            "bn": "অন্তরে মোহরের কথা কুরআনে অন্যত্রও আছে। ২:৭ ও ৪৫:২৩ আয়াতে তা এসেছে হেদায়াতের পথ বন্ধ করা মানুষদের নিয়ে, আর ৬:৪৬ আয়াতে অস্বীকারকারীদের সামনে রাখা এক প্রশ্নে। এখানে সেই একই ক্রিয়া এসেছে নবী ﷺ-এর অন্তরের পাশে, তবে 'যদি'র ভেতরে। কথাটা আসলে কাদের শোনানো, তাবারী তা খুলে বলেন। যারা আল্লাহকে অস্বীকার করেছে আর দাবি করেছে মুহাম্মাদ এ কুরআন বানিয়েছেন, আল্লাহ তাদেরই জানাচ্ছেন, এমন হলে তিনি কী করতেন। কাতাদার কথা উদ্ধৃত করে কুরতুবী আর বাগাভীও এ কথাই বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Heart Bound With Patience",
          "bn": "নাকি সবরে বাঁধা অন্তর"
        },
        "p": [
          {
            "en": "Mujahid hears the sentence quite differently. In al-Baghawi, who places this view first, he says: He would bind your heart with patience, so that their harm, and their saying that you are an inventor, would not weigh on you. Al-Qurtubi gives it from Mujahid and Muqatil together: no hardship from their words would enter your heart. On this reading the seal is a kindness. It closes the heart against pain, and the verse consoles a man who has just been called a liar by his own people.",
            "bn": "মুজাহিদ বাক্যটি শোনেন একেবারে অন্যভাবে। বাগাভী তাঁর মতটাই আগে আনেন: আল্লাহ সবর দিয়ে আপনার অন্তর বেঁধে দেবেন, যাতে তাদের দেওয়া কষ্ট আর আপনাকে মিথ্যা রচনাকারী বলা আপনার উপর ভারী না হয়। কুরতুবী কথাটা আনেন মুজাহিদ ও মুকাতিল দুজনের নামে: তাদের কথার কোনো কষ্ট আপনার অন্তরে ঢুকবে না। এ ব্যাখ্যায় মোহর এক রহমত। তা অন্তরকে বন্ধ করে কষ্টের দিক থেকে। নিজের কওমের মুখে এইমাত্র যিনি মিথ্যুক অপবাদ শুনলেন, আয়াতটি তাঁকে সান্ত্বনা দিচ্ছে।"
          },
          {
            "en": "Al-Qurtubi lists more. An unnamed view is that Allah, if He willed, would take away your discernment. Ibn 'Isa words it as a supposition: had you so much as told yourself to invent a lie against Allah, your heart would have been stamped. Another view, which al-Qushayri mentions, turns the words away from the Prophet ﷺ altogether: if Allah wills, He will seal the hearts and tongues of the disbelievers and hasten their punishment, so the address is to him and they are the ones meant. Al-Qurtubi sets these beside Qatada's and Mujahid's without choosing, and they are left so here.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা। নাম না দেওয়া এক মত হলো, আল্লাহ চাইলে আপনার ভালোমন্দ চেনার শক্তি তুলে নিতেন। ইবন ঈসা কথাটা বলেন কল্পিত শর্ত হিসেবে: আল্লাহর নামে মিথ্যা বানানোর কথা যদি আপনি মনে মনেও ভাবতেন, তবে আপনার অন্তরে ছাপ পড়ে যেত। কুশাইরীর উল্লেখ করা আরেক মতে কথাটা নবী ﷺ-কে নিয়েই নয়: আল্লাহ চাইলে কাফিরদের অন্তর আর জিহ্বায় মোহর মেরে দেবেন, তাদের শাস্তি দ্রুত আনবেন। অর্থাৎ সম্বোধন তাঁকে, উদ্দেশ্য তারা। কাতাদা আর মুজাহিদের মতের পাশে কুরতুবী এগুলো রেখে দেন, কোনোটা বেছে নেন না। এখানেও সেভাবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "An If That Clears Him",
          "bn": "যে 'যদি' তাঁকে নির্দোষ দেখায়"
        },
        "p": [
          {
            "en": "None of these readings lays a fault on the Prophet ﷺ. The lie belongs to the accusers, and on the first reading the condition is there to expose it. As-Sa'di works the argument out. Allah was able to cut this call off at its root, by sealing the Messenger's heart so that it would take in nothing and no good would enter it, and then the whole matter would have ended. It did not end. As-Sa'di calls that a decisive proof that what he brought is true, and says no testimony from Allah could be greater.",
            "bn": "এসব ব্যাখ্যার কোনোটিই নবী ﷺ-এর উপর কোনো দোষ রাখে না। মিথ্যাটা অভিযোগকারীদের, আর প্রথম ব্যাখ্যায় শর্তটা এসেছে তা ফাঁস করতেই। সা'দী যুক্তিটা গুছিয়ে দেন। এই দাওয়াত গোড়া থেকে কেটে দেওয়ার ক্ষমতা আল্লাহর ছিল। রাসূলের অন্তরে মোহর পড়লে তা কিছুই ধরে রাখত না, কোনো কল্যাণ সেখানে ঢুকত না, গোটা ব্যাপারটা ওখানেই শেষ হতো। কিন্তু শেষ হয়নি। সা'দীর কাছে এটাই অকাট্য দলিল যে তিনি যা এনেছেন তা সত্য। তাঁর মতে, আল্লাহর পক্ষ থেকে এর চেয়ে বড় সাক্ষ্য আর হতে পারে না।"
          },
          {
            "en": "Ibn Kathir sets 69:44 to 69:47 beside this verse, where the same supposition is answered with a seizing that no one could have held back; the reflection on 69:45 takes up those words. Ma'arif al-Qur'an argues from the Qur'an as a miracle: recited by a Prophet who was not lettered, it is itself the proof of where it came from, and had anything in it been forged, his heart would have been sealed and he could never have brought such speech. What the accusers heard each day was already their answer.",
            "bn": "এ আয়াতের পাশে ইবন কাসীর রাখেন ৬৯:৪৪ থেকে ৬৯:৪৭ আয়াত। সেখানেও একই কল্পিত শর্ত, আর তার জবাবে এমন এক পাকড়াও, যা কেউ ঠেকাতে পারত না। সে কথাগুলোর আলোচনা আছে ৬৯:৪৫ আয়াতে। মাআরিফুল কুরআন যুক্তি দেয় কুরআনের মুজিযা থেকে। যে নবী অক্ষরজ্ঞান শেখেননি, তাঁর মুখে এই তিলাওয়াতই প্রমাণ করে তা কোথা থেকে এসেছে। এতে বানানো কিছু থাকলে তাঁর অন্তরে মোহর পড়ত, এমন কালাম আনা তাঁর পক্ষে কখনো সম্ভব হতো না। অভিযোগকারীরা প্রতিদিন যা শুনছিল, জবাব ছিল তাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter Left Out",
          "bn": "একটি অক্ষর লেখা হয়নি"
        },
        "p": [
          {
            "en": "Wa-yamhu Allahu al-batil: and Allah erases falsehood. In the written text yamhu lacks its final waw, so to the eye it could pass for another verb governed by the if, like yakhtim before it. At-Tabari and Ibn Kathir say it is not. It begins a new statement, and the waw is missing only from the script, as in 96:18 and 17:11; the reflection on 17:11 explains that spelling. In 13:39 the same verb is written with its waw. Al-Baghawi and al-Qurtubi also say, then He began afresh, though al-Qurtubi's text carries a further remark that joins the verb to yakhtim.",
            "bn": "ওয়া ইয়ামহুল্লাহুল বাতিল: আর আল্লাহ মিথ্যাকে মুছে দেন। লিখিত পাঠে ইয়ামহু শব্দের শেষের ওয়াও নেই। তাই চোখে দেখলে মনে হতে পারে, আগের ইয়াখতিমের মতো এটিও 'যদি'র অধীন আরেকটি ক্রিয়া। তাবারী ও ইবন কাসীর বলেন, তা নয়। এখান থেকে নতুন কথা শুরু। ওয়াও বাদ পড়েছে শুধু লেখায়, যেমন ৯৬:১৮ ও ১৭:১১ আয়াতে; বানানটির ব্যাখ্যা আছে ১৭:১১ আয়াতের আলোচনায়। ১৩:৩৯ আয়াতে একই ক্রিয়া ওয়াও-সহ লেখা। বাগাভী আর কুরতুবীও বলেন, এরপর আল্লাহ নতুন করে কথা শুরু করেছেন। তবে কুরতুবীর পাঠে বাড়তি একটি মন্তব্যও আছে, যা ক্রিয়াটিকে ইয়াখতিমের সঙ্গে জুড়ে দেয়।"
          },
          {
            "en": "The point matters for the meaning. If the erasing hung on the if, it would be something that might or might not happen. Standing free, as at-Tabari and Ibn Kathir read it, it is a plain statement of what Allah does. Al-Qurtubi quotes Ibn al-Anbari that the sentence is complete at your heart. He also quotes al-Kisa'i, who rearranges the words to show their sense: and Allah erases falsehood, with the Name brought forward. The supposition is over by then, and a promise has begun.",
            "bn": "অর্থের দিক থেকে ব্যাপারটা জরুরি। মুছে দেওয়াটা 'যদি'র সঙ্গে ঝুলে থাকলে তা হতো এমন এক ব্যাপার, যা ঘটতেও পারে, না-ও পারে। তাবারী ও ইবন কাসীর যেমন পড়েন, সেভাবে আলাদা দাঁড়ালে তা আল্লাহ কী করেন তার সোজা বিবৃতি। কুরতুবী ইবনুল আম্বারীর কথা আনেন: 'আপনার অন্তরে' পর্যন্ত এসে বাক্য পূর্ণ হয়। কিসাঈর কথাও তিনি আনেন, যিনি অর্থ বোঝাতে শব্দের ক্রম বদলে নামটি আগে বসান: আর আল্লাহ মিথ্যাকে মুছে দেন। কল্পিত শর্ত ততক্ষণে শেষ, শুরু হয়ে গেছে প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rubbed Out, Then Made Firm",
          "bn": "মুছে দেওয়া, তারপর দাঁড় করানো"
        },
        "p": [
          {
            "en": "Mahw means to erase, and 17:12 uses its verb for the sign of the night. At-Tabari explains it here as taking falsehood away and bringing it to nothing. Az-Zajjaj, in al-Qurtubi, hears an argument aimed at those who rejected the Prophet ﷺ: had what he brought been false, Allah would have erased it, as is His way with fabricators. Al-Baghawi applies the clause to the accusers' own words: what they say is false, and Allah will erase it. He adds that Allah did so, and raised the word of Islam.",
            "bn": "মাহ্‌উন মানে মুছে দেওয়া। ১৭:১২ আয়াতে রাতের নিদর্শন নিয়ে এ ক্রিয়াই এসেছে। তাবারী এখানে এর ব্যাখ্যা করেন: মিথ্যাকে সরিয়ে দেওয়া, নিশ্চিহ্ন করা। কুরতুবীর উদ্ধৃতিতে যাজ্জাজ এতে শোনেন নবী ﷺ-কে অস্বীকারকারীদের বিরুদ্ধে এক যুক্তি: তিনি যা এনেছেন তা মিথ্যা হলে আল্লাহ তা মুছে দিতেন, মিথ্যা রচনাকারীদের বেলায় এটাই তাঁর রীতি। বাগাভী বাক্যটি বসান অভিযোগকারীদের কথার উপর: তারা যা বলছে তা মিথ্যা, আল্লাহ তা মুছে দেবেন। তিনি যোগ করেন, আল্লাহ তা করেছেনও, আর ইসলামের কালিমাকে উঁচু করেছেন।"
          },
          {
            "en": "Wa-yuhiqqu al-haqqa bi-kalimatihi: and He establishes the truth by His words. Much the same phrase comes in 8:7 and 10:82. Which words? At-Tabari says those He sent down to the Prophet ﷺ; al-Qurtubi and al-Baghawi, the Qur'an, with Islam as the truth it makes firm. Ibn Kathir says His proofs and evidences. The Muyassar speaks of words that never change and a promise that never fails. As-Sa'di counts both the words by which Allah decrees and the words of His religion, which settle the truth in hearts.",
            "bn": "ওয়া ইউহিক্কুল হাক্কা বিকালিমাতিহ: আর তিনি তাঁর কথা দিয়ে সত্যকে প্রতিষ্ঠিত করেন। প্রায় একই কথা ৮:৭ ও ১০:৮২ আয়াতেও আছে। কোন কথা? তাবারী বলেন, নবী ﷺ-এর উপর তিনি যা নাযিল করেছেন। কুরতুবী ও বাগাভীর মতে তা কুরআন, আর যে সত্য এতে মজবুত হয় তা ইসলাম। ইবন কাসীর বলেন, তাঁর দলিল আর প্রমাণ। মুয়াসসার বলে এমন কথা, যা কখনো বদলায় না, আর এমন ওয়াদা, যার খেলাফ হয় না। সা'দী দুটোই গোনেন: যে কথায় আল্লাহ ফয়সালা করেন, আর তাঁর দ্বীনের কথা, যা অন্তরে সত্যকে বসিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di is honest about how this looks from below. Falsehood may have its surge at certain times, he says, yet it ends by fading away. He goes further: part of the way Allah establishes the truth is that He lets falsehood rise to oppose it. Then the truth answers with its proofs, its light shows, and the emptiness of the other becomes clear to everyone. So a loud season of falsehood does not contradict the verse. For as-Sa'di it can be a means by which the verse is fulfilled.",
            "bn": "নিচ থেকে ব্যাপারটা কেমন দেখায়, সা'দী তা লুকান না। তিনি বলেন, কোনো কোনো সময় মিথ্যার দাপট থাকে, তবু তার শেষ পরিণতি মিলিয়ে যাওয়া। এরপর আরও এক ধাপ এগোন: মিথ্যাকে সত্যের সামনে দাঁড়াতে দেওয়াও আল্লাহর সত্য প্রতিষ্ঠার এক উপায়। তখন সত্য তার দলিল নিয়ে জবাব দেয়, তার আলো ফুটে ওঠে, আর অন্যটির অসারতা সবার কাছে ধরা পড়ে। মিথ্যার শোরগোলের সময়টা তাই আয়াতের বিপরীত কিছু নয়। সা'দীর কাছে আয়াতের কথা পূর্ণ হওয়ার এক মাধ্যমও হতে পারে সেটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Down to the Breast",
          "bn": "বুকের ভেতর পর্যন্ত জানা"
        },
        "p": [
          {
            "en": "Innahu 'alimun bi-dhati as-sudur: He knows what the breasts contain. At-Tabari says nothing in them is hidden from Him. Al-Qurtubi calls the line general, covering the hearts of all servants, and records a narrower view that ties it back to the supposition. As-Sa'di names the contents: good and evil, and what is kept in without being shown. In its place the line reaches both sides of the dispute. Allah knows the heart that received the Qur'an, and He knows the hearts that called it a forgery.",
            "bn": "ইন্নাহূ আলীমুম বিযাতিস সুদূর: বুকের ভেতরে যা আছে তিনি তা জানেন। তাবারী বলেন, সেখানকার কিছুই তাঁর কাছে গোপন নয়। কুরতুবীর মতে কথাটা ব্যাপক, সব বান্দার অন্তর এর মধ্যে পড়ে। আরেকটি সীমিত মতও তিনি আনেন, যা একে আগের কল্পিত শর্তের সঙ্গে জুড়ে দেয়। ভেতরে কী থাকে, সা'দী তা বলেন: ভালো আর মন্দ, আর যা চেপে রাখা হয়, দেখানো হয় না। এ জায়গায় বাক্যটি বিবাদের দুই পক্ষকেই ছোঁয়। যে অন্তর কুরআন গ্রহণ করেছে আল্লাহ তা জানেন, যেসব অন্তর তাকে বানানো বলেছে সেগুলোও জানেন।"
          },
          {
            "en": "Al-Baghawi attaches a report from Ibn 'Abbas (RA) to this closing line, about a doubt some people had over the words on kinship in 42:23. He gives no chain and no grading here, so it is only mentioned; the reflection on 42:25 tells its outline. At the head of the verse he himself named the disbelievers of Makkah as the speakers. And what the verse describes is that accusation and the people who made it. It licenses nothing against any living person or community.",
            "bn": "এই শেষ বাক্যের সঙ্গে বাগাভী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা জুড়ে দেন। এর বিষয়, ৪২:২৩ আয়াতে আত্মীয়তার কথা নিয়ে কিছু লোকের মনের সংশয়। এখানে তিনি কোনো সনদ দেননি, মানও বলেননি, তাই শুধু উল্লেখ করা হলো। এর সারকথা আছে ৪২:২৫ আয়াতের আলোচনায়। আয়াতের শুরুতে তিনি নিজেই বক্তা হিসেবে মক্কার কাফিরদের নাম নিয়েছেন। আয়াতটি বর্ণনা করছে সেই অপবাদ আর যারা তা দিয়েছিল তাদের কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning in the Word Fira",
          "bn": "'ফিরা' শব্দের ভেতরে সতর্কতা"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings a saying of the Prophet ﷺ on this verse. A general one, not attached to it, shares the root of iftara. In Sahih al-Bukhari (3509), Wathila ibn al-Asqa' (RA) reports that the Prophet ﷺ said: \"Verily, one of the worst lies is to claim falsely to be the son of someone other than one's real father, or to claim to have had a dream one has not had, or to attribute to me what I have not said.\" Its word for lies is al-fira. Where the published English has a dream, the Arabic says making his eye see what it did not.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের ব্যাখ্যায় নবী ﷺ-এর কোনো হাদীস আনেনি। তবে একটি সাধারণ হাদীসে, যা এ আয়াতের সঙ্গে যুক্ত নয়, ইফতারার একই ধাতুর শব্দ আছে। সহীহ বুখারীতে (৩৫০৯) ওয়াসিলা ইবনুল আসকা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"নিশ্চয়ই সবচেয়ে বড় মিথ্যাগুলোর মধ্যে আছে কোনো মানুষের নিজের পিতা ছাড়া অন্য কাউকে পিতা বলে দাবি করা, কিংবা নিজের চোখকে এমন কিছু দেখানো যা চোখ দেখেনি, কিংবা আল্লাহর রাসূল ﷺ যা বলেননি তা তাঁর নামে বলা\" (আমাদের অনুবাদ)। মিথ্যার জন্য সেখানে আরবি শব্দটি 'আল-ফিরা'। চোখকে না-দেখা জিনিস দেখানোর কথাটিকে প্রকাশিত ইংরেজি অনুবাদ স্বপ্ন অর্থে নিয়েছে।"
          },
          {
            "en": "So the man they accused of inventing taught his community to dread invention, even about a dream. That gives the reader something to do. Before passing on a line as his, find out whether he said it. And when your own honest word is called a lie, you need not match the noise. Say what is true, ask Allah to bind your heart with the patience Mujahid heard in this verse, and leave the erasing to Him. The next verse, 42:25, says that He accepts repentance from His servants.",
            "bn": "যাঁকে তারা মিথ্যা বানানোর অপবাদ দিল, তিনিই উম্মতকে শিখিয়েছেন বানানো কথাকে ভয় করতে, তা একটা স্বপ্ন নিয়ে হলেও। পাঠকের জন্য এখানে কাজ আছে। কোনো কথা তাঁর নামে ছড়ানোর আগে জেনে নিন, তিনি তা বলেছেন কি না। আর আপনার সত্য কথাকে কেউ মিথ্যা বললে শোরগোলের জবাবে শোরগোল লাগে না। যা সত্য তা বলুন। মুজাহিদ এ আয়াতে যে সবরের কথা শুনেছেন, তা দিয়ে অন্তর বেঁধে দিতে আল্লাহর কাছে চান। মুছে দেওয়ার কাজটা তাঁর হাতেই থাক। পরের আয়াত ৪২:২৫ জানায়, তিনি তাঁর বান্দাদের তওবা কবুল করেন।"
          }
        ]
      }
    ]
  },
  "42:25": {
    "sections": [
      {
        "h": {
          "en": "Repentance After an Accusation",
          "bn": "অভিযোগের পরে তওবা"
        },
        "p": [
          {
            "en": "Wa huwa-lladhi yaqbalu-t-tawbata 'an 'ibadihi: and it is He who accepts repentance from His servants. The verse follows a charge. In 42:23 Allah gives good tidings to those who believe and do righteous deeds, and the Prophet ﷺ is told to say he asks no reward for it except love among kin. In 42:24 comes the accusation: or do they say he has invented a lie against Allah? Al-Qurtubi relates from Ibn 'Abbas, without a chain, that some people had privately thought he only wanted to press them towards his relatives. Later they said: we bear witness that you are truthful, and we repent. Then this verse came down.",
            "bn": "ওয়া হুওয়াল্লাযী ইয়াকবালুত তাওবাতা আন ইবাদিহী: তিনিই তাঁর বান্দাদের তওবা কবুল করেন। আয়াতটি আসে একটি অভিযোগের পরে। ৪২:২৩ আয়াতে আল্লাহ সুসংবাদ দেন তাদের, যারা ঈমান এনেছে ও নেক আমল করেছে। সেখানেই নবী ﷺ-কে বলতে বলা হয়, এ বাণীর বদলে তিনি আত্মীয়তার ভালোবাসা ছাড়া আর কিছু চান না। ৪২:২৪ আয়াতে আসে অভিযোগ: তারা কি বলে, সে আল্লাহর নামে মিথ্যা বানিয়েছে? কুরতুবী সনদ ছাড়া ইবন আব্বাস থেকে একটি বর্ণনা আনেন। কিছু লোক মনে মনে ভেবেছিল, তিনি বুঝি তাদের শুধু নিজের আত্মীয়দের দিকে ঠেলে দিতে চান। পরে তারা বলল: আমরা সাক্ষ্য দিচ্ছি, আপনি সত্যবাদী, আর আমরা তওবা করছি। তখন এ আয়াত নাযিল হয়।"
          },
          {
            "en": "Al-Qurtubi does not let the report narrow the verse; he adds straight after it that the verse is general. Ma'arif al-Qur'an reads it in the same direction, as word to the deniers and opponents that there is still time to give up disbelief. On the other side stands 42:26: and He answers those who believe and do righteous deeds and increases them from His bounty. Ibn Kathir cites as-Suddi, He responds to them, and Ibn Jarir, He answers their prayers for themselves, their companions and their brothers. As-Sa'di reads it the other way round: the believers are the ones who respond to His call.",
            "bn": "বর্ণনাটি দিয়ে কুরতুবী আয়াতকে সংকীর্ণ করেন না। ঠিক পরেই তিনি বলে দেন, আয়াতটি ব্যাপক। মাআরিফুল কুরআনও একই দিকে পড়ে: অস্বীকারকারী ও বিরোধীদের জানিয়ে দেওয়া হচ্ছে, কুফর ছেড়ে আসার সময় এখনো আছে। আয়াতের অন্য পাশে আছে ৪২:২৬: যারা ঈমান এনেছে ও নেক আমল করেছে, তিনি তাদের ডাকে সাড়া দেন এবং নিজ অনুগ্রহে তাদের আরও দেন। ইবন কাসীর সুদ্দীর কথা আনেন, তিনি তাদের সাড়া দেন। আর ইবন জারীরের কথা আনেন, তিনি তাদের নিজেদের, সঙ্গীদের ও ভাইদের জন্য করা দোয়া কবুল করেন। সা'দী পড়েন উল্টো দিক থেকে: মুমিনরাই তাঁর ডাকে সাড়া দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Return, Not a Mood",
          "bn": "মেজাজ নয়, ফিরে আসা"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verb plainly: Allah accepts the muraja'a, the coming back, of a servant when he returns to the oneness of Allah and to obeying Him after his disbelief. The Muyassar keeps the same condition: He accepts repentance from His servants when they return to tawhid and obedience. Ma'arif al-Qur'an gives the word's root sense, to return and turn to, and its sense in religious usage, giving up and renouncing any sin. For these commentators tawba is first a change of direction. The servant had been heading one way, and now he comes back.",
            "bn": "তাবারী ক্রিয়াটির অর্থ সোজা কথায় বলেন: বান্দা যখন কুফরের পর আল্লাহর একত্ব আর তাঁর আনুগত্যে ফিরে আসে, আল্লাহ তার সেই ফিরে আসা, মুরাজাআ, কবুল করেন। মুয়াসসারও একই শর্ত রাখে: বান্দারা তাওহীদ ও আনুগত্যে ফিরলে তিনি তাদের তওবা কবুল করেন। মাআরিফুল কুরআন শব্দটির মূল অর্থ দেয় ফেরা, মুখ ফেরানো। আর শরীয়তের পরিভাষায় এর মানে যেকোনো গুনাহ ছেড়ে দেওয়া। এই তাফসীরকারদের কাছে তওবা আগে দিক বদলানো। বান্দা এক পথে চলছিল, এখন সে ফিরে আসছে।"
          },
          {
            "en": "Al-Baghawi collects two definitions. The first, introduced only with it is said, makes repentance the leaving of sins in intention and in deed, and the turning towards obedience in intention and in deed. The other he gives from Sahl ibn 'Abd Allah: repentance is moving from blameworthy states to praiseworthy ones. The first speaks of acts left behind and acts taken up; the second speaks of the inner condition that changes. Al-Baghawi does not set them against each other, and both sit easily beside at-Tabari's picture of a servant who comes back.",
            "bn": "বাগাভী দুটি সংজ্ঞা একসঙ্গে আনেন। প্রথমটি তিনি আনেন শুধু 'বলা হয়' বলে। সেখানে তওবা মানে নিয়তে ও কাজে গুনাহ ছেড়ে দেওয়া, আর নিয়তে ও কাজে আনুগত্যের দিকে এগিয়ে আসা। দ্বিতীয়টি সাহল ইবন আবদুল্লাহর: নিন্দনীয় অবস্থা থেকে প্রশংসনীয় অবস্থায় সরে আসাই তওবা। প্রথম সংজ্ঞার নজর কাজের দিকে, কী ছাড়া হলো আর কী ধরা হলো। দ্বিতীয়টির নজর ভেতরের অবস্থার দিকে, যা বদলে যায়। বাগাভী দুটিকে মুখোমুখি দাঁড় করান না। তাবারীর আঁকা ফিরে আসা বান্দার ছবির পাশে দুটিই সহজে জায়গা পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Reaches",
          "bn": "আয়াতের নাগাল কত দূর"
        },
        "p": [
          {
            "en": "Who are 'ibadihi, His servants, here? Al-Baghawi and al-Qurtubi both cite Ibn 'Abbas: He means His friends, awliya'ahu, and the people who obey Him. Al-Qurtubi then gives his own judgement: the verse is general. He also notes that this very wording has already come in Bara'a, the surah also called at-Tawbah, and 9:104 carries it: do they not know that it is Allah who accepts repentance from His servants and takes the charities? The two statements stand side by side. Ibn 'Abbas names those the verse honours; al-Qurtubi says how far it reaches.",
            "bn": "এখানে ইবাদিহী, তাঁর বান্দারা, কারা? বাগাভী ও কুরতুবী দুজনেই ইবন আব্বাসের কথা আনেন: এর দ্বারা উদ্দেশ্য তাঁর বন্ধুরা, আওলিয়া, আর তাঁর আনুগত্যকারীরা। এরপর কুরতুবী নিজের মত দেন: আয়াতটি ব্যাপক। তিনি আরও বলেন, হুবহু এই শব্দগুলো আগে সূরা বারাআতে এসেছে, যার আরেক নাম সূরা আত-তাওবা। ৯:১০৪ আয়াতে সত্যিই তা আছে: তারা কি জানে না যে আল্লাহই তাঁর বান্দাদের তওবা কবুল করেন এবং সদকা গ্রহণ করেন? দুটি কথা পাশাপাশি থাকে। ইবন আব্বাস বলেন আয়াত কাদের সম্মান দেয়, কুরতুবী বলেন তার নাগাল কত দূর।"
          },
          {
            "en": "At-Tabari, with his chain, and Ibn Kathir after him report from Hammam ibn al-Harith that people came to 'Abd Allah ibn Mas'ud asking about a man who had taken from a woman what was unlawful and then married her. At-Tabari records only that Ibn Mas'ud recited this verse in reply. Ibn Kathir's wording adds that he said there was no harm in it before reciting. Either way, the Companion let the verse itself answer a question about a grave sin and what the man had done after it. The question concerned a real case, and the reply was this verse.",
            "bn": "তাবারী নিজের সনদে, আর তাঁর পরে ইবন কাসীর, হাম্মাম ইবন হারিস থেকে একটি ঘটনা বর্ণনা করেন। কিছু লোক আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কাছে এসে জানতে চাইল এক লোকের কথা, যে এক নারীর সঙ্গে হারাম সম্পর্কে জড়িয়েছিল, তারপর তাকে বিয়ে করেছে। তাবারীর বর্ণনায় ইবন মাসউদ জবাবে শুধু এই আয়াত তিলাওয়াত করেন। ইবন কাসীরের বর্ণনায় তিলাওয়াতের আগে তিনি এটাও বলেন যে এতে দোষ নেই। যে বর্ণনাই ধরুন, সাহাবী একটি বড় গুনাহ আর তার পরের আচরণ নিয়ে প্রশ্নের জবাব আয়াতের হাতেই ছেড়ে দিলেন। প্রশ্নটা ছিল বাস্তব এক ঘটনা নিয়ে, আর জবাব ছিল এই আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Conditions in Two Commentaries",
          "bn": "দুই তাফসীরে তওবার শর্ত"
        },
        "p": [
          {
            "en": "As-Sa'di calls the verse a statement of the perfection of Allah's generosity, the breadth of His giving and the completeness of His kindness. He spells out the repentance meant: servants leave off their sins, regret them, and resolve not to return to them, intending by this the face of their Lord. Allah accepts it, he says, after those very sins had become a cause of ruin and of punishment in this world and in religion. On his reading the acceptance is no small matter. It turns back what the sins had already set in motion.",
            "bn": "সা'দী আয়াতটিকে বলেন আল্লাহর পূর্ণ দয়া, অঢেল দান আর নিখুঁত মেহেরবানির বিবরণ। কোন তওবার কথা হচ্ছে, তিনি খুলে বলেন। বান্দা গুনাহ ছেড়ে দেয়, তার জন্য অনুতপ্ত হয়, আর পাকা নিয়ত করে যে আর ফিরবে না। এ সবের পেছনে তার উদ্দেশ্য থাকে কেবল রবের সন্তুষ্টি। তিনি বলেন, আল্লাহ সে তওবা কবুল করেন এমন সময়, যখন ওই গুনাহগুলোই ধ্বংসের কারণ হয়ে দাঁড়িয়েছিল, দুনিয়ার শাস্তি আর দ্বীনের ক্ষতির কারণ। তাঁর পাঠে কবুল হওয়া তাই ছোট ব্যাপার নয়। গুনাহ যা চালু করে দিয়েছিল, কবুল তা উল্টে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an names three conditions: give up the sin at once, regret the past, and resolve firmly not to repeat it. A neglected obligation must be resumed or made up. Where another person's property is owed, it goes back to him or his heirs, and when neither can be found, through the public treasury or as charity on his behalf. For wrongs such as abuse or backbiting, his forgiveness must be sought. The sin must be left for Allah's sake, not from weakness. Of one who renounces a single sin, Ahl as-Sunnah hold that it is forgiven while the others remain.",
            "bn": "মাআরিফুল কুরআন তিনটি শর্ত বলে: গুনাহ তখনই ছেড়ে দেওয়া, অতীতের জন্য অনুতাপ, আর আবার না করার দৃঢ় সংকল্প। কোনো ফরজ ছুটে গিয়ে থাকলে তা আবার শুরু করতে হবে বা কাযা করতে হবে। কারও সম্পদের হক থাকলে তা ফেরত দিতে হবে তাকে বা তার ওয়ারিসদের। তাদেরও না পেলে তা যাবে বাইতুল মালে, অথবা তার পক্ষ থেকে সদকা হবে। গালি বা গীবতের মতো অন্যায় হলে তার কাছে মাফ চেয়ে নিতে হবে। গুনাহ ছাড়তে হবে আল্লাহর জন্য, দুর্বলতার কারণে নয়। কেউ একটিমাত্র গুনাহ ছাড়লে আহলুস সুন্নাহর মতে সেটি মাফ হয়, বাকিগুলোর দায় থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Erased, Overlooked, Concealed",
          "bn": "মুছে দেওয়া, ঢেকে রাখা"
        },
        "p": [
          {
            "en": "Wa ya'fu 'ani-s-sayyi'at: and He pardons misdeeds. The commentators differ on which misdeeds are meant. At-Tabari says He pardons the servant by not punishing him for his evil deeds, namely the sins he repented of. Al-Baghawi also ties it to repentance: He erases them when they repent. Al-Qurtubi gives a narrower gloss, the pardon of shirk before Islam, which fits the report he gave about people who came round to belief. Ibn Kathir divides the two verbs by time: He accepts repentance for what lies ahead and pardons the misdeeds that are past.",
            "bn": "ওয়া ইয়া'ফূ আনিস সাইয়িআত: আর তিনি মন্দ কাজগুলো ক্ষমা করেন। কোন মন্দ কাজ, তা নিয়ে তাফসীরকারদের কথা এক নয়। তাবারী বলেন, বান্দা যেসব গুনাহ থেকে তওবা করেছে, সেগুলোর জন্য তাকে শাস্তি না দিয়ে তিনি মাফ করেন। বাগাভীও একে তওবার সঙ্গে বাঁধেন: তারা তওবা করলে তিনি সেগুলো মুছে দেন। কুরতুবীর ব্যাখ্যা আরও সরু: ইসলামের আগের শিরক মাফ করা। ঈমানে ফিরে আসা লোকদের যে বর্ণনা তিনি এনেছিলেন, তার সঙ্গে এটা মেলে। ইবন কাসীর দুই ক্রিয়াকে সময় দিয়ে ভাগ করেন: সামনের জন্য তিনি তওবা কবুল করেন, আর পেছনের গুনাহ মাফ করেন।"
          },
          {
            "en": "As-Sa'di goes furthest in describing what the pardon does. Allah erases the misdeeds, erases their trace in the faults they left, and erases the punishments they called for. The one who repents returns to Him honoured, as though he had never done an evil deed, and Allah loves him and grants him success in what brings him near. Ibn Kathir opens his comment in the same key: of His generosity and forbearance Allah pardons, overlooks, conceals and forgives. He cites 4:110: whoever does evil or wrongs himself and then asks Allah's forgiveness will find Allah Forgiving, Merciful.",
            "bn": "ক্ষমা আসলে কী করে, তার সবচেয়ে বিস্তারিত ছবি সা'দীর। আল্লাহ মন্দ কাজগুলো মুছে দেন, সেগুলো যে দোষের দাগ রেখে গিয়েছিল তা-ও মুছে দেন, আর সেগুলোর যে শাস্তি পাওনা ছিল তা-ও। তওবাকারী তাঁর কাছে ফিরে আসে সম্মানিত হয়ে, যেন কখনো কোনো মন্দ কাজ করেনি। আল্লাহ তাকে ভালোবাসেন, আর যা তাঁর নৈকট্য আনে তার তাওফীক দেন। ইবন কাসীরও শুরু করেন একই সুরে: নিজের দয়া ও সহনশীলতায় আল্লাহ ক্ষমা করেন, উপেক্ষা করেন, ঢেকে রাখেন, মাফ করে দেন। তিনি ৪:১১০ আয়াত আনেন: যে মন্দ কাজ করে বা নিজের উপর জুলুম করে, তারপর আল্লাহর কাছে ক্ষমা চায়, সে আল্লাহকে পাবে ক্ষমাশীল, দয়ালু।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mount Found in the Desert",
          "bn": "মরুভূমিতে ফিরে পাওয়া বাহন"
        },
        "p": [
          {
            "en": "Muslim's Sahih (2747) has it from Anas b. Malik (RA) that Allah's Messenger ﷺ said: \"Allah is more pleased with the repentance of a servant as he turns towards Him for repentance than this that one amongst you is upon the camel in a waterless desert and there is upon (that camel) his provision of food and drink also and it is lost by him, and he having lost all hope (to get that) lies down in the shadow and is disappointed about his camel and there he finds that camel standing before him.\" In sheer joy he then gets his words the wrong way round, the hadith adds.",
            "bn": "ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২৭৪৭) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"বান্দা যখন তওবা করে আল্লাহর দিকে ফেরে, তার তওবায় আল্লাহ তোমাদের সেই লোকের চেয়েও বেশি খুশি হন, যে পানিহীন প্রান্তরে নিজের বাহনের পিঠে ছিল। বাহনটি তার কাছ থেকে ছুটে পালাল, আর তার পিঠে ছিল তার খাবার ও পানীয়। সে তার আশা ছেড়ে দিল। একটি গাছের কাছে এসে তার ছায়ায় শুয়ে পড়ল, বাহনের আশা তখন একেবারেই নেই। এমন অবস্থায় হঠাৎ দেখে, বাহনটি তার পাশে দাঁড়িয়ে আছে। সে তার লাগাম ধরল, আর খুশির আতিশয্যে বলে ফেলল: হে আল্লাহ, তুমি আমার বান্দা আর আমি তোমার রব। খুশির আতিশয্যে সে ভুল করে ফেলল।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Ibn Kathir and al-Baghawi both quote this hadith under the verse, each with Muslim's own chain, so the link to the verse is theirs; Muslim's placing it in his Sahih is the collector's own grading. Ibn Kathir adds that a similar report from 'Abd Allah ibn Mas'ud is in the Sahih, and al-Baghawi gives that version through his own chain. Ibn Kathir also cites, through 'Abd ar-Razzaq from az-Zuhri on this verse, a shorter wording from Abu Hurayra about a lost animal found where its owner feared dying of thirst. He gives no grading for that route, so it stands here only as his citation.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই এ আয়াতের আলোচনায় হাদীসটি আনেন, দুজনেই মুসলিমের নিজের সনদে। তাই আয়াতের সঙ্গে হাদীসটি জুড়েছেন তাঁরাই। আর সহীহ গ্রন্থে স্থান দেওয়াই হাদীসটির ব্যাপারে মুসলিমের নিজের মূল্যায়ন। ইবন কাসীর জানান, আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকেও এমন একটি বর্ণনা সহীহতে আছে। বাগাভী সেই বর্ণনা আনেন নিজের সনদে। ইবন কাসীর আরও একটি ছোট বর্ণনা আনেন আবদুর রাযযাকের সূত্রে, যুহরী থেকে, এ আয়াত প্রসঙ্গে, আবু হুরায়রা (রাঃ)-এর বর্ণনা। সেখানে আছে এমন জায়গায় হারানো পশু ফিরে পাওয়ার কথা, যেখানে মালিক পিপাসায় মরার ভয় করছিল। এই সূত্রের কোনো মান তিনি বলেননি, তাই এখানে তা শুধু তাঁর উদ্ধৃতি হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "You Do, or They Do",
          "bn": "তোমরা করো, নাকি তারা করে"
        },
        "p": [
          {
            "en": "The last clause has two readings, and three commentators record them. At-Tabari says most readers of Madina and Basra read yaf'alun, with ya, meaning He knows what His servants do, while most readers of Kufa read taf'alun, with ta, as direct address. Al-Qurtubi names those with ta as Hamza, al-Kisa'i, Hafs and Khalaf, and adds that it was the reading of Ibn Mas'ud and his companions; the rest read with ya. Al-Baghawi names Hamza, al-Kisa'i and Hafs, and records that they said it addresses the idolaters.",
            "bn": "শেষ বাক্যাংশের দুটি কিরাআত আছে, আর তিনজন তাফসীরকার দুটিই উল্লেখ করেন। তাবারী বলেন, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন ইয়াফআলূন, ইয়া দিয়ে। অর্থ দাঁড়ায়: তাঁর বান্দারা যা করে, তিনি তা জানেন। আর কূফার অধিকাংশ কারী পড়েছেন তাফআলূন, তা দিয়ে, সরাসরি সম্বোধন হিসেবে। কুরতুবী তা-ওয়ালা কারীদের নাম দেন: হামযা, কিসাঈ, হাফস ও খালাফ। তিনি যোগ করেন, এটি ছিল ইবন মাসউদ ও তাঁর শাগরেদদের কিরাআত। বাকিরা পড়েছেন ইয়া দিয়ে। বাগাভী নাম দেন হামযা, কিসাঈ ও হাফসের, আর জানান যে তাঁদের মতে এখানে মুশরিকদের সম্বোধন করা হয়েছে।"
          },
          {
            "en": "Their judgements of the two differ. At-Tabari calls them two well-known readings, close in meaning: whichever a reader follows, he is right. Still, ya pleases him more, since the speech before it ran as a report about Allah's servants. Al-Qurtubi gives the preference for ya to Abu 'Ubayd and Abu Hatim, because the clause stands between two reports, the acceptance of repentance in this verse and the answering of believers in 42:26; al-Baghawi gives the same reason. The ta reading, which is Hafs's and the text shown with this verse, turns the sentence to the listener.",
            "bn": "দুই কিরাআতের বিচারে তাঁদের মত আলাদা। তাবারী বলেন, দুটিই সুপরিচিত কিরাআত, অর্থও কাছাকাছি। যেটিই কেউ পড়ুক, ঠিক পড়ল। তবু ইয়া তাঁর বেশি পছন্দ, কারণ এর আগের কথা চলছিল আল্লাহর বান্দাদের সম্পর্কে খবর হিসেবে। কুরতুবী ইয়া-কে অগ্রাধিকার দেওয়ার কথা বলেন আবু উবাইদ ও আবু হাতিমের নামে। তাঁদের যুক্তি, বাক্যাংশটি দুটি খবরের মাঝখানে: এ আয়াতের তওবা কবুলের খবর, আর ৪২:২৬ আয়াতে মুমিনদের সাড়া পাওয়ার খবর। বাগাভীও একই কারণ দেন। তা-ওয়ালা কিরাআত হাফসের, আর এ আয়াতের সঙ্গে যে পাঠ দেখানো হয় সেটি এটাই। এতে কথাটা শ্রোতার দিকে ঘুরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Known in Full, Accepted Anyway",
          "bn": "পুরোটা জেনেও কবুল"
        },
        "p": [
          {
            "en": "Why does knowledge close a verse about pardon? The commentators give three answers. Ibn Kathir: He knows all that you have done, made and said, and with this He still turns in acceptance to whoever turns to Him. On that reading the clause guards the pardon, since nothing can surface later that He did not already know. At-Tabari reads it as a warning: your Lord knows what you do of good and evil, nothing of it is hidden from Him, and He will requite you for all of it, so fear Allah and beware of what earns His punishment.",
            "bn": "ক্ষমার আয়াত কেন শেষ হয় জ্ঞানের কথায়? তাফসীরকারেরা তিনটি জবাব দেন। ইবন কাসীর বলেন: তোমরা যা করেছ, বানিয়েছ, বলেছ, সবই তিনি জানেন। এ সব জেনেও যে তাঁর দিকে ফেরে, তার তওবা তিনি কবুল করেন। এই পাঠে বাক্যাংশটি ক্ষমাকে পাহারা দেয়। পরে এমন কিছু বেরিয়ে আসতে পারে না, যা তিনি আগে জানতেন না। তাবারী একে পড়েন সতর্কবাণী হিসেবে: তোমরা ভালো-মন্দ যা করো, তোমাদের রব তা জানেন, কিছুই তাঁর কাছে গোপন নয়। সব কিছুর প্রতিদান তিনি দেবেন। তাই আল্লাহকে ভয় করো, আর যে কাজে তাঁর শাস্তি পাওনা হয়, তা থেকে সাবধান থাকো।"
          },
          {
            "en": "The Muyassar keeps the same pairing of knowing and requiting. As-Sa'di ties the clause to repentance itself. Repentance is among the great deeds, he says: complete when its sincerity and truthfulness are complete, deficient when they fall short, and corrupt when it aims at some worldly goal. Its seat is the heart, which only Allah knows, and so the verse closes with and He knows what you do. The three readings sit together. The pardon is given with full knowledge; the same knowledge warns; and only it can weigh whether a repentance was real.",
            "bn": "মুয়াসসারও জানা আর প্রতিদানকে একসঙ্গে রাখে। সা'দী বাক্যাংশটিকে বাঁধেন খোদ তওবার সঙ্গে। তাঁর কথায় তওবা বড় আমলগুলোর একটি। ইখলাস আর সততা পূর্ণ থাকলে তওবাও পূর্ণ। এ দুটিতে ঘাটতি থাকলে তওবাও অপূর্ণ। আর দুনিয়ার কোনো স্বার্থ হাসিলের উদ্দেশ্যে হলে সে তওবা নষ্ট। এর ঠিকানা অন্তর, যা আল্লাহ ছাড়া কেউ জানে না। তাই আয়াত শেষ হয়েছে 'তিনি জানেন তোমরা যা করো' দিয়ে। তিনটি পাঠ একসঙ্গে চলে। ক্ষমা আসে পূর্ণ জ্ঞান নিয়ে, সেই জ্ঞানই সতর্ক করে, আর তওবা খাঁটি ছিল কি না, তা মাপতে পারে কেবল সেই জ্ঞান।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon Across Ash-Shura",
          "bn": "সূরা শূরাজুড়ে ক্ষমার কথা"
        },
        "p": [
          {
            "en": "The surah returns to these themes more than once. 42:13 ends with Allah guiding to Himself whoever turns back to Him. 42:19 calls Him subtle with His servants, giving provision to whom He wills. Later, 42:36 to 42:38 describe those who forgive when they are angry and who respond to their Lord, and 42:40 sets the recompense of an evil as an evil like it, while whoever pardons and makes peace has his reward with Allah. The pardoning ascribed to Allah in this verse reappears there as a quality of His servants.",
            "bn": "সূরাটি এ প্রসঙ্গে একাধিকবার ফিরে আসে। ৪২:১৩ আয়াত শেষ হয় এ কথায় যে, যে তাঁর দিকে ফেরে, আল্লাহ তাকে নিজের পথ দেখান। ৪২:১৯ আয়াত বলে, তিনি তাঁর বান্দাদের প্রতি সূক্ষ্মদর্শী দয়ালু, যাকে চান রিযক দেন। পরে ৪২:৩৬ থেকে ৪২:৩৮ আয়াতে আছে তাদের কথা, যারা রেগে গেলেও মাফ করে, আর যারা রবের ডাকে সাড়া দেয়। ৪২:৪০ আয়াত বলে, মন্দের প্রতিফল তার সমান মন্দ। তবে যে মাফ করে ও মীমাংসা করে, তার প্রতিদান আল্লাহর কাছে। এ আয়াতে যে ক্ষমা আল্লাহর গুণ, সেখানে তা ফিরে আসে তাঁর বান্দাদের গুণ হয়ে।"
          },
          {
            "en": "In the commentators' hands the verse asks for something definite. At-Tabari and the Muyassar describe a return to tawhid and obedience; as-Sa'di and Ma'arif add regret, resolve and the restoring of other people's rights; Ibn Kathir and al-Baghawi set beside it a traveller finding his lost mount. As-Sa'di's remark that Allah accepts repentance after the sins had already become a cause of ruin means the door is not kept for the blameless. What remains for the reader is to turn back, settle what is owed to others, and do it knowing that He who receives it already knows everything.",
            "bn": "তাফসীরকারদের হাতে আয়াতটি নির্দিষ্ট কিছু চায়। তাবারী ও মুয়াসসার বলেন তাওহীদ ও আনুগত্যে ফিরে আসার কথা। সা'দী ও মাআরিফুল কুরআন যোগ করেন অনুতাপ, সংকল্প আর মানুষের হক ফিরিয়ে দেওয়া। ইবন কাসীর ও বাগাভী এর পাশে রাখেন হারানো বাহন ফিরে পাওয়া মুসাফিরের ছবি। সা'দী বলেছেন, গুনাহ যখন ধ্বংসের কারণ হয়ে গেছে, তখনই আল্লাহ তওবা কবুল করেন। এর মানে, এ দরজা নির্দোষদের জন্য আলাদা করে রাখা নয়। পাঠকের কাজ তাই ফিরে আসা, মানুষের পাওনা মিটিয়ে দেওয়া। আর এটা করা এই জেনে যে, যাঁর কাছে ফিরছেন, তিনি আগে থেকেই সব জানেন।"
          }
        ]
      }
    ]
  },
  "42:26": {
    "sections": [
      {
        "h": {
          "en": "Answered, or Answering?",
          "bn": "সাড়া পায়, নাকি সাড়া দেয়?"
        },
        "p": [
          {
            "en": "The verse opens with wa, and. 42:25 has just said that it is He who accepts repentance from His servants, pardons misdeeds and knows what you do. This clause runs straight on: wa-yastajibu alladhina amanu wa-'amilu as-salihati wa-yaziduhum min fadlihi, and then a closing word on the disbelievers and a severe punishment. Read quickly, it is one more act of the same Lord in a run of acts: He accepts, He pardons, He answers. Yet its first verb, small as it is, can be read in two directions, and the commentators read it both ways.",
            "bn": "আয়াতের শুরু 'ওয়া' দিয়ে, অর্থাৎ 'এবং'। ঠিক আগে ৪২:২৫ বলেছে, তিনিই বান্দাদের তওবা কবুল করেন, মন্দ কাজ মাফ করেন, আর তোমরা যা করো তা জানেন। কথাটা সেখান থেকে না থেমে এগিয়ে চলে: ওয়া ইয়াসতাজীবুল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ওয়া ইয়াযীদুহুম মিন ফাদলিহ। তারপর কাফিরদের কঠিন শাস্তির কথা দিয়ে শেষ। তাড়াতাড়ি পড়লে মনে হয়, একই রবের পরপর কয়েকটি কাজের আরও একটি: তিনি কবুল করেন, মাফ করেন, সাড়া দেন। কিন্তু প্রথম ক্রিয়াটি ছোট হলেও দুই দিকে পড়া যায়, আর তাফসীরকারেরা দুইভাবেই পড়েছেন।"
          },
          {
            "en": "The question is visible on the page. Later in this surah, 42:38 praises those who istajabu li-rabbihim, who responded to their Lord, and the li before rabbihim, their Lord, is written out. Here there is no li. The verb is followed at once by alladhina amanu, those who believe. Either they are its object, so that Allah answers them, or they are its subject, so that they are the ones who answer. The article on 42:25 set the two readings side by side; this article asks why the commentators split, and what each reading draws out of the rest of the verse.",
            "bn": "প্রশ্নটা পাতার উপরেই চোখে পড়ে। এই সূরারই পরে ৪২:৩৮ প্রশংসা করেছে তাদের, যারা 'ইসতাজাবূ লি-রাব্বিহিম', নিজেদের রবের ডাকে সাড়া দিয়েছে। সেখানে 'রাব্বিহিম' শব্দের আগে 'লি' লেখা আছে। এখানে কোনো 'লি' নেই। ক্রিয়ার পরেই সরাসরি এসেছে 'আল্লাযীনা আমানূ', যারা ঈমান এনেছে। তাহলে দুটো পথ খোলা। হয় সাড়া পায় তারা, অর্থাৎ আল্লাহ তাদের ডাকে সাড়া দেন। নয়তো সাড়া দেয় তারা নিজেরাই। ৪২:২৫ আয়াতের আলোচনায় দুই পাঠ পাশাপাশি রাখা হয়েছে। এখানে দেখার বিষয়, তাফসীরকারেরা কেন দুই ভাগ হলেন, আর প্রতিটি পাঠ আয়াতের বাকি অংশ থেকে কী বের করে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lam Left Unwritten",
          "bn": "লাম লেখা নেই, অর্থে আছে"
        },
        "p": [
          {
            "en": "At-Tabari records the dispute among the Arabists at some length. A grammarian of Kufa, whom he does not name, put alladhina in the position of nasb, as the object: and Allah answers those who believe. He pointed to 3:195, fa-stajaba lahum rabbuhum, and their Lord answered them, which means fa-ajaba lahum. The two verbs share a meaning, he said, except that with istajaba a lam comes before the one answered, while with ajaba it is dropped. A form such as istajabahum can therefore stand for istajaba lahum, with the lam left out.",
            "bn": "আরবি ভাষাবিদদের এই মতভেদ তাবারী বেশ বিস্তারিত তুলে ধরেছেন। কুফার এক ব্যাকরণবিদ, যাঁর নাম তিনি বলেননি, 'আল্লাযীনা'-কে নাসবের স্থানে রেখেছেন, অর্থাৎ সাড়া পায় তারা: আল্লাহ সাড়া দেন মুমিনদের। দলিল হিসেবে তিনি আনেন ৩:১৯৫, 'ফাসতাজাবা লাহুম রাব্বুহুম', অতঃপর তাদের রব তাদের ডাকে সাড়া দিলেন। এর মানে 'ফা-আজাবা লাহুম'। তাঁর কথায় দুই ক্রিয়ার অর্থ একই। তফাত শুধু এটুকু: 'ইসতাজাবা' বললে যার ডাকে সাড়া, তার আগে লাম বসে, আর 'আজাবা' বললে লাম বাদ যায়। তাই 'ইসতাজাবাহুম' বলেও 'ইসতাজাবা লাহুম' বোঝানো যায়, লামটুকু শুধু লেখা হয় না।"
          },
          {
            "en": "For the missing lam he gave a parallel from 83:3: wa-idha kaluhum aw wazanuhum, and when they measure or weigh for them, which he takes to mean kalu lahum aw wazanu lahum. The pronoun carries the sense of the preposition that has dropped away. Al-Qurtubi states the same position as his own: alladhina is in the place of nasb, and the sense is that Allah answers those who believe. Ajaba and istajaba, he adds, have the same meaning, a point he says he has already discussed under al-Baqara.",
            "bn": "লাম বাদ পড়ার নজির হিসেবে তিনি দেখান ৮৩:৩, 'ওয়া ইযা কালূহুম আও ওয়াযানূহুম', আর যখন তারা অন্যদের মেপে বা ওজন করে দেয়। তাঁর ব্যাখ্যায় এর মানে 'কালূ লাহুম আও ওয়াযানূ লাহুম'। লাম চোখে পড়ে না, কিন্তু অর্থে রয়ে গেছে। কুরতুবী এই মতটিকেই নিজের মত হিসেবে বলেন: 'আল্লাযীনা' এখানে নাসবের স্থানে, মানে আল্লাহ সাড়া দেন যারা ঈমান এনেছে তাদের। তিনি আরও বলেন, 'আজাবা' আর 'ইসতাজাবা' একই অর্থের শব্দ, আর এ নিয়ে সূরা বাকারার আলোচনায় তিনি আগেই কথা বলেছেন।"
          },
          {
            "en": "Al-Baghawi glosses in the same direction and adds the moment: He answers those who believe and do righteous deeds when they call on Him. Read this way, the verse keeps the pattern of the verse before it. Every verb in the run is Allah's: He accepts repentance, pardons misdeeds, knows what you do, answers the believers and increases them. The English translation shown with this verse follows the same sense, supplying 'the supplication of' in brackets.",
            "bn": "বাগাভীর ব্যাখ্যাও একই দিকে, সঙ্গে সময়টুকু জুড়ে দেন: যারা ঈমান এনেছে আর নেক আমল করেছে, তারা যখন তাঁকে ডাকে, তিনি সাড়া দেন। এভাবে পড়লে আয়াতটি আগের আয়াতের ধারা ধরে রাখে। পরপর প্রতিটি কাজ আল্লাহর: তিনি তওবা কবুল করেন, মন্দ কাজ মাফ করেন, তোমাদের কাজ জানেন, মুমিনদের ডাকে সাড়া দেন, আর তাদের বাড়িয়ে দেন। এ আয়াতের সঙ্গে দেখানো ইংরেজি অনুবাদও বন্ধনীর ভেতরে 'দোয়া' কথাটা যোগ করে এই অর্থই নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers Who Do the Answering",
          "bn": "সাড়া দেয় মুমিনরাই"
        },
        "p": [
          {
            "en": "Other Arabists in at-Tabari made the believers the doers of the verb. On their view alladhina is in raf', the subject, and the clause means that those who believe and do righteous deeds respond to their Lord, to faith in Him and to working in obedience to Him, when He calls them to it. The Kufan grammarian himself allowed this as a second possibility: alladhina can be raf' if the verb is theirs, so that the believers respond to Allah, and He increases them from His bounty beyond their response and their assent.",
            "bn": "তাবারীর উদ্ধৃত অন্য কয়েকজন ভাষাবিদ ক্রিয়াটি দিয়েছেন মুমিনদের হাতে। তাঁদের মতে 'আল্লাযীনা' এখানে রাফ'-এর অবস্থানে, অর্থাৎ কাজটা তাদের। তখন অর্থ দাঁড়ায়: যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের রব যখন তাদের ডাকেন, তারা সাড়া দেয়। সাড়া দেয় তাঁর উপর ঈমানের ডাকে, তাঁর আনুগত্যে আমল করার ডাকে। লক্ষ করার মতো, কুফার সেই ব্যাকরণবিদও এই পাঠকে দ্বিতীয় সম্ভাবনা হিসেবে মেনে নিয়েছেন। ক্রিয়া মুমিনদের ধরলে 'আল্লাযীনা' রাফ' হতে পারে: মুমিনরা আল্লাহর ডাকে সাড়া দেয়, আর তিনি তাদের সাড়া দেওয়া ও সত্য মেনে নেওয়ার উপর নিজ অনুগ্রহে আরও বাড়িয়ে দেন।"
          },
          {
            "en": "Ibn Kathir relays from Ibn Jarir that some Arabists set the clause beside 39:18, those who listen to speech and follow the best of it, taking it to mean that these are the ones who respond to the truth and follow it, and beside 6:36, only those who hear will respond. In 6:36 the verb is the same yastajibu, and those who respond stand as its subject. As-Sa'di reads 42:26 this way without discussing the alternative: they respond to their Lord in what He calls them to, submit to Him and answer His call, because the faith and righteous deeds they carry move them to it.",
            "bn": "ইবন কাসীর ইবন জারীর থেকে জানান, কোনো কোনো ভাষাবিদ বাক্যটিকে মিলিয়েছেন ৩৯:১৮-এর সঙ্গে, যেখানে আছে তাদের কথা যারা কথা মন দিয়ে শোনে আর তার উত্তমটি মেনে চলে। অর্থাৎ এরাই সেই লোক, যারা হকের ডাকে সাড়া দেয় আর তা অনুসরণ করে। তাঁরা মিলিয়েছেন ৬:৩৬-এর সঙ্গেও: সাড়া তো দেয় কেবল তারাই, যারা শোনে। ৬:৩৬ আয়াতে ক্রিয়াটি হুবহু একই, 'ইয়াসতাজীবু', আর সাড়া দেয় যারা, তারাই সেখানে কাজের মালিক। সা'দী ৪২:২৬ পড়েছেন এভাবেই, অন্য পাঠের আলোচনায় না গিয়ে। তাঁর কথায়, রব যে দিকে ডাকেন, তারা সেদিকে সাড়া দেয়, তাঁর অনুগত হয়, তাঁর ডাকে লাব্বাইক বলে। কারণ তাদের ভেতরের ঈমান আর নেক আমলই তাদের সেদিকে টেনে নেয়।"
          },
          {
            "en": "The Muyassar gives the same sense: those who believe in Allah and His Messenger respond to their Lord in what He calls them to and submit to Him. Al-Mubarrad, quoted by al-Qurtubi, comes at the same subject from another angle. The clause, he says, means: and let those who believe seek the answer. That, he says, is the true meaning of the pattern istaf'ala, and on it alladhina is raf'. Here the believers are neither simply answered nor simply answering. They are the ones who ask to be answered.",
            "bn": "মুয়াসসারও একই অর্থ নিয়েছে: যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে, তাদের রব যে দিকে ডাকেন, তারা সেদিকে সাড়া দেয় আর তাঁর অনুগত হয়। কুরতুবী মুবাররাদের যে কথা উদ্ধৃত করেন, তা একই কর্তাকে ধরে, তবে অন্য কোণ থেকে। মুবাররাদের মতে বাক্যটির অর্থ: যারা ঈমান এনেছে, তারা যেন সাড়া চেয়ে নেয়। তাঁর কথায়, 'ইসতিফ'আল' ছাঁচের আসল অর্থ এটাই। এ হিসেবেও 'আল্লাযীনা' রাফ'। তাহলে মুমিনরা এখানে শুধু সাড়া পাওয়া লোকও নয়, শুধু সাড়া দেওয়া লোকও নয়। তারা সেই লোক, যারা সাড়া পাওয়ার জন্য চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Way the Increase Leans",
          "bn": "বাড়তি দানের ইঙ্গিত কোন দিকে"
        },
        "p": [
          {
            "en": "The commentaries do not leave the two readings level. Ibn Kathir, after setting out both, calls the first, that Allah answers them, the more apparent, because of what follows: wa-yaziduhum min fadlihi. He answers their prayer, he explains, and gives them more on top of it. At-Tabari opens his comment with his own reading and closes the grammar debate by saying he has shown the correct view, as Mu'adh and those he cited took it. As-Sa'di, holding the other reading, reaches the increase his own way: when they respond, Allah thanks them, for He is al-Ghafur ash-Shakur.",
            "bn": "দুই পাঠকে তাফসীরকারেরা সমান ওজনে রেখে দেননি। ইবন কাসীর দুটোই উল্লেখ করে প্রথমটিকে, অর্থাৎ আল্লাহ তাদের ডাকে সাড়া দেন, বেশি স্পষ্ট বলেছেন। কারণ পরের কথাটি: 'ওয়া ইয়াযীদুহুম মিন ফাদলিহ'। তাঁর ব্যাখ্যায়, তিনি তাদের দোয়া কবুল করেন, তার উপর আরও দেন। তাবারী আলোচনার শুরুতেই নিজের ব্যাখ্যা দিয়েছেন, আর ব্যাকরণের তর্ক শেষ করেছেন এই বলে যে সঠিক মত তিনি আগেই দেখিয়েছেন, মুআয ও অন্যরা যেভাবে বুঝেছেন সেভাবে। সা'দী অন্য পাঠটি ধরেও বাড়তি দানে পৌঁছেছেন নিজের পথে: তারা সাড়া দিলে আল্লাহ তাদের কদর করেন, কারণ তিনি গাফূর, শাকূর।"
          },
          {
            "en": "Within the first reading, the answer can be to different things. At-Tabari's own wording is that Allah answers, for those who believe and do what He commands, the prayer of some of them for others. Al-Qurtubi's gloss is that He accepts the worship of whoever is sincere to Him in heart and obedient in body; under qila, it is said, he adds that He gives them what they ask when they call, and that He answers the believers' prayers for each other. Al-Baghawi adds 'Ata' from Ibn 'Abbas: He rewards those who believe. These are different weights on one word, and this article names them without choosing.",
            "bn": "প্রথম পাঠের ভেতরেও সাড়াটা কীসের, তা নিয়ে ভিন্ন ভিন্ন কথা আছে। তাবারীর নিজের ভাষায়: যারা ঈমান এনেছে আর আল্লাহর হুকুম মেনে চলে, তাদের একজনের জন্য আরেকজনের দোয়া আল্লাহ কবুল করেন। কুরতুবীর ব্যাখ্যা: যে অন্তর দিয়ে খাঁটিভাবে তাঁর হয়েছে আর শরীর দিয়ে তাঁর আনুগত্য করেছে, তার ইবাদত তিনি কবুল করেন। এরপর 'বলা হয়' বলে তিনি আরও দুটি মত আনেন: তারা ডাকলে তিনি তাদের চাওয়া পূরণ করেন, আর মুমিনরা একে অপরের জন্য যে দোয়া করে, তা কবুল করেন। বাগাভী আনেন ইবন আব্বাস (রাঃ) থেকে আতার বর্ণনা: যারা ঈমান এনেছে, তিনি তাদের সওয়াব দেন। একই শব্দের উপর এগুলো ভিন্ন ভিন্ন জোর। এখানে সবগুলোর নাম বলা হলো, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mu'adh Recites, and Hopes",
          "bn": "মুআযের তিলাওয়াত, মুআযের আশা"
        },
        "p": [
          {
            "en": "At-Tabari supports his reading with a report and its chain: Abu Kurayb, from 'Aththam, from al-A'mash, from Shaqiq ibn Salama, from Salama ibn Sabra, who said: Mu'adh addressed us and said, You are the believers, and you are the people of the Garden. By Allah, I hope that those you take from Persia and Rome will enter the Garden. That is because when one of them does a piece of work for one of you, he says: Well done, may Allah have mercy on you; well done, may Allah forgive you. Then he recited this verse up to and increases them from His bounty.",
            "bn": "নিজের ব্যাখ্যার পক্ষে তাবারী সনদসহ একটি বর্ণনা আনেন: আবু কুরাইব, আসসাম থেকে, তিনি আ'মাশ থেকে, তিনি শাকীক ইবন সালামা থেকে, তিনি সালামা ইবন সাবরা থেকে। সালামা বলেন, মুআয আমাদের সামনে খুতবা দিলেন। বললেন: তোমরাই মুমিন, তোমরাই জান্নাতের অধিবাসী। আল্লাহর কসম, আমি আশা করি, পারস্য আর রোম থেকে যাদের তোমরা হাতে পাও, তারা জান্নাতে যাবে। কারণ তাদের একজন যখন তোমাদের একজনের কোনো কাজ করে দেয়, তখন সে বলে: বেশ করেছ, আল্লাহ তোমার উপর রহম করুন; বেশ করেছ, আল্লাহ তোমাকে মাফ করুন। তারপর তিনি এই আয়াত তিলাওয়াত করলেন, 'ওয়া ইয়াযীদুহুম মিন ফাদলিহ' পর্যন্ত।"
          },
          {
            "en": "Ibn Kathir carries the same report from at-Tabari and Ibn Abi Hatim, but in his wording the sermon is in Syria, the verb for those taken differs, and the second prayer is may Allah bless you. The point is shared and the details differ, so only at-Tabari's wording is quoted here. At-Tabari cites it under his reading that Allah answers the prayers believers make for each other. Mu'adh himself frames it as a hope, I hope, not as a promise. The report concerns prayer and the mercy it may bring, and it is quoted here for that alone.",
            "bn": "ইবন কাসীরও বর্ণনাটি আনেন তাবারী ও ইবন আবী হাতিমের সূত্রে। তবে তাঁর ভাষ্যে খুতবাটি শামে, যাদের হাতে পাওয়া হয় তাদের বোঝাতে ক্রিয়াটি ভিন্ন, আর দ্বিতীয় দোয়াটি 'আল্লাহ তোমাকে বরকত দিন'। মূল কথা এক, খুঁটিনাটি আলাদা। তাই এখানে শুধু তাবারীর ভাষ্যই উদ্ধৃত হলো। তাবারী বর্ণনাটি এনেছেন তাঁর এই ব্যাখ্যার পক্ষে যে মুমিনরা পরস্পরের জন্য যে দোয়া করে, আল্লাহ তা কবুল করেন। মুআয নিজে একে বলেছেন আশা, 'আমি আশা করি', প্রতিশ্রুতি নয়। বর্ণনাটির বিষয় দোয়া, আর দোয়ার পথে যে রহমত আসতে পারে। এখানে তা উদ্ধৃত হয়েছে শুধু সেই কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Was Asked",
          "bn": "চাওয়ার চেয়েও বেশি"
        },
        "p": [
          {
            "en": "Then the increase itself. At-Tabari measures it against the request: along with answering their prayer and granting what they asked, He gives them from His bounty more than they asked, giving them what they did not ask for. Al-Baghawi measures it against the deeds: beyond the reward of their deeds, as a favour from Him. The Muyassar names its contents as tawfiq, success in doing good, and multiplied reward. As-Sa'di holds both: He increases them with tawfiq and energy for good deeds, and with reward multiplied beyond the reward and the great triumph their deeds would earn.",
            "bn": "এবার বাড়তি দান নিজেই। তাবারী একে মাপেন চাওয়ার সঙ্গে: দোয়া কবুল করা আর চাওয়া জিনিস দেওয়ার পাশাপাশি তিনি নিজ অনুগ্রহে তাদের চাওয়ার চেয়েও বেশি দেন, এমন জিনিস দেন যা তারা চায়ইনি। বাগাভী মাপেন আমলের সঙ্গে: আমলের সওয়াবের বাইরে, তাঁর নিজের দয়া হিসেবে। মুয়াসসার এর ভেতরের জিনিসগুলোর নাম বলে: তাওফীক, মানে ভালো কাজের সামর্থ্য, আর বহুগুণ সওয়াব। সা'দী দুটোকেই ধরেন। তাঁর কথায়, আল্লাহ তাদের বাড়িয়ে দেন তাওফীক আর আমলের উদ্যম দিয়ে, আর বহুগুণ সওয়াব দিয়ে, যা তাদের আমলের প্রাপ্য সওয়াব ও মহাসাফল্যের চেয়েও বেশি।"
          },
          {
            "en": "On as-Sa'di's account, then, part of the increase arrives in this life, as the readiness and energy to keep doing good. The surah has used this verb of giving more already. 42:20 promises increase in the harvest of whoever seeks the Hereafter, and 42:23 promises that whoever earns a good deed will be given more good in it, closing with Ghafur Shakur, the pair of names as-Sa'di brings in here. Each time, the increase is His to give and His to measure.",
            "bn": "সা'দীর হিসাবে তাহলে বাড়তি দানের একটা অংশ এই জীবনেই আসে: ভালো কাজ চালিয়ে যাওয়ার আগ্রহ আর উদ্যম হয়ে। বাড়িয়ে দেওয়ার এই ক্রিয়া সূরাটি আগেও ব্যবহার করেছে। ৪২:২০ বলেছে, যে আখিরাতের ফসল চায়, তার ফসলে বাড়িয়ে দেওয়া হবে। ৪২:২৩ বলেছে, যে কেউ কোনো নেক কাজ করে, তাতে তার জন্য আরও কল্যাণ বাড়ানো হবে। সে আয়াত শেষ হয়েছে গাফূর শাকূর নাম দুটি দিয়ে, যে জোড়া নাম সা'দী এখানেও এনেছেন। প্রতিবারই বাড়তি দান তাঁর দেওয়ার জিনিস, তার মাপও তাঁরই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers, Then Their Brothers",
          "bn": "ভাইদের জন্য, ভাইদের ভাইদের জন্য"
        },
        "p": [
          {
            "en": "A different line of reading runs the whole verse through intercession. At-Tabari, with his chain, and Ibn Kathir after him report from Qatada that Ibrahim an-Nakha'i said of and He answers those who believe: they are granted intercession for their brothers; and of and increases them from His bounty: they intercede for their brothers' brothers. Al-Qurtubi gives the same pair of glosses from Ibn 'Abbas, and al-Baghawi has it through Abu Salih from Ibn 'Abbas. On this reading both the answer and the increase reach other people, and the circle widens outward.",
            "bn": "আরেক ধারার ব্যাখ্যা পুরো আয়াতকে শাফাআতের দিকে নিয়ে যায়। তাবারী সনদসহ, আর তাঁর পরে ইবন কাসীর, কাতাদার সূত্রে ইবরাহীম নাখঈর কথা আনেন। 'তিনি সাড়া দেন যারা ঈমান এনেছে' সম্পর্কে নাখঈ বলেন: ভাইদের জন্য তাদের শাফাআত কবুল করা হবে। আর 'তাদের নিজ অনুগ্রহে বাড়িয়ে দেন' সম্পর্কে বলেন: তারা শাফাআত করবে ভাইদের ভাইদের জন্যও। কুরতুবী একই জোড়া ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ) থেকে, আর বাগাভী আনেন আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে। এ পাঠে সাড়া আর বাড়তি দান দুটোই পৌঁছায় অন্য মানুষের কাছে, আর বৃত্তটা ক্রমে বড় হয়।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Abi Hatim's chain via Baqiyya and Isma'il ibn 'Abdullah al-Kindi, a report from 'Abdullah raised to the Prophet ﷺ on the words and increases them from His bounty, on the subject of intercession. Ibn Kathir names no collection for it and gives it no grading, so it is only mentioned here and nothing is built on it. None of the commentaries fetched for this verse attaches a sound hadith to it.",
            "bn": "ইবন কাসীর আরও একটি বর্ণনা আনেন ইবন আবী হাতিমের সনদে, বাকিয়্যা ও ইসমাঈল ইবন আবদুল্লাহ আল-কিন্দীর মাধ্যমে। আবদুল্লাহ থেকে নবী ﷺ পর্যন্ত পৌঁছানো এ বর্ণনা 'তাদের নিজ অনুগ্রহে বাড়িয়ে দেন' কথাটি নিয়ে, বিষয় শাফাআত। ইবন কাসীর এর কোনো হাদীসগ্রন্থের নাম বলেননি, মানও জানাননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। এ আয়াতের জন্য আনা কোনো তাফসীরই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "A sound narration on the wider subject, which none of these commentators attaches to the verse, is in Sahih Muslim (2733). Safwan ibn 'Abdullah came to the house of Abu ad-Darda' in Syria and found Umm ad-Darda', who asked him to pray for them, for the Prophet ﷺ used to say: 'The supplication of a Muslim for his brother in his absence is answered. At his head is an appointed angel; whenever he prays for good for his brother, the appointed angel says: Amin, and for you the like' (our translation). Muslim includes it in his Sahih with no further grading. Its word for answered, mustajaba, shares the verse's root.",
            "bn": "বিষয়টির বৃহত্তর দিক নিয়ে একটি সহীহ বর্ণনা আছে মুসলিমের সহীহ গ্রন্থে (২৭৩৩), যদিও এই তাফসীরকারদের কেউ একে এ আয়াতের সঙ্গে যুক্ত করেননি। সাফওয়ান ইবন আবদুল্লাহ শামে আবুদ দারদা (রাঃ)-এর বাড়িতে গিয়ে তাঁকে পাননি, পেলেন উম্মুদ দারদাকে। তিনি সাফওয়ানকে তাঁদের জন্য দোয়া করতে বললেন, কারণ নবী ﷺ বলতেন: 'মুসলিম তার ভাইয়ের অনুপস্থিতিতে তার জন্য যে দোয়া করে, তা কবুল হয়। তার মাথার কাছে একজন নিযুক্ত ফেরেশতা থাকেন। যখনই সে ভাইয়ের জন্য কল্যাণের দোয়া করে, নিযুক্ত ফেরেশতা বলেন: আমীন, আর তোমার জন্যও তেমনই' (আমাদের অনুবাদ)। মুসলিম এটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। এতে 'কবুল হয়' বোঝাতে যে শব্দ, 'মুসতাজাবা', তা আয়াতের 'ইয়াসতাজীবু'-র একই মূল থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Would Not Respond",
          "bn": "যারা সাড়া দিল না"
        },
        "p": [
          {
            "en": "The verse ends with wa-l-kafiruna lahum 'adhabun shadid. At-Tabari explains: those who disbelieve in Allah will have a severe punishment on the Day of Resurrection for their disbelief in Him. The Muyassar says the same of those who disbelieve in Allah and His Messenger, adding painful and agonising. Ibn Kathir reads the clause as the other half of a pair: having mentioned the believers and their great reward, Allah mentions the disbelievers and the punishment they will meet with Him on the Day of their return and reckoning.",
            "bn": "আয়াতের শেষ কথা: 'ওয়াল কাফিরূনা লাহুম আযাবুন শাদীদ'। তাবারীর ব্যাখ্যা: যারা আল্লাহকে অস্বীকার করে, কিয়ামতের দিন তাদের এই কুফরের জন্য তাদের কঠিন শাস্তি হবে। মুয়াসসারও একই কথা বলে তাদের সম্পর্কে, যারা আল্লাহ ও তাঁর রাসূলকে অস্বীকার করে, সঙ্গে যোগ করে, সে শাস্তি যন্ত্রণাদায়ক, কষ্টদায়ক। ইবন কাসীর বাক্যটিকে দেখেন এক জোড়ার দ্বিতীয় অংশ হিসেবে: মুমিনদের আর তাদের বিপুল প্রতিদানের কথা বলার পর আল্লাহ কাফিরদের কথা বলেছেন, আর হিসাব-নিকাশের দিনে তাঁর কাছে তাদের জন্য যে শাস্তি অপেক্ষা করছে, তার কথা।"
          },
          {
            "en": "As-Sa'di widens the time and defines the group by the verse's first verb. The punishment is in this world and the next, and it belongs to those who did not respond to Allah, the obstinate who disbelieved in Him and His messengers. He then passes to 42:27: of His kindness Allah does not widen the world for His servants so far that it harms their religion. The clause describes what the text describes. It licenses nothing against any living person or community, and gives no one the right to say whom among the living it means.",
            "bn": "সা'দী সময়ের পরিসর বাড়ান, আর দলটিকে চেনান আয়াতের প্রথম ক্রিয়া দিয়ে। এ শাস্তি দুনিয়াতেও, আখিরাতেও। আর তা তাদের জন্য, যারা আল্লাহর ডাকে সাড়া দেয়নি: সেই হঠকারীরা, যারা তাঁকে আর তাঁর রাসূলদের অস্বীকার করেছে। এরপর তিনি চলে যান ৪২:২৭-এ: বান্দাদের প্রতি দয়া থেকেই আল্লাহ তাদের জন্য দুনিয়াকে এতটা প্রশস্ত করেন না, যাতে তাদের দ্বীনের ক্ষতি হয়। বাক্যটি শুধু তা-ই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। জীবিতদের মধ্যে কারা এর আওতায়, তা বলে দেওয়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      }
    ]
  },
  "42:27": {
    "sections": [
      {
        "h": {
          "en": "Had Provision Been Spread Wide",
          "bn": "রিযক যদি ঢালাও হতো"
        },
        "p": [
          {
            "en": "Wa-law basata Allahu r-rizqa li-'ibadihi la-baghaw fi l-ard: and had Allah spread provision wide for His servants, they would have transgressed on the earth. Al-Qurtubi glosses basata as widened, and adds that to do this to a thing is to spread it out. The surah has used the verb already: 42:12 says that He extends provision for whom He wills and restricts it. What is new here is the condition. The verse says what would have followed, then turns, with wa-lakin, but, to what He does instead.",
            "bn": "ওয়ালাও বাসাতাল্লাহুর রিযকা লিইবাদিহী লাবাগাও ফিল আরদ: আল্লাহ যদি তাঁর বান্দাদের জন্য রিযক ছড়িয়ে দিতেন, তারা যমীনে সীমালঙ্ঘন করত। কুরতুবী 'বাসাতা'র অর্থ করেন প্রশস্ত করা, আর যোগ করেন, কোনো জিনিসকে 'বাসত' করা মানে তা মেলে দেওয়া। ক্রিয়াটি এ সূরায় আগেও এসেছে। ৪২:১২ বলেছে, তিনি যার জন্য চান রিযক প্রশস্ত করেন, আবার সীমিতও করেন। এখানে নতুন হলো শর্তটা। ঢালাও দিলে কী হতো, আয়াত আগে তা বলে। তারপর 'ওয়ালাকিন', অর্থাৎ 'কিন্তু' বলে ফেরে সেদিকে, যা তিনি আসলে করেন।"
          },
          {
            "en": "The verse before it promised the believers an answer and an increase, and the reflection on 42:26 tells that promise. Ma'arif al-Qur'an hears a question rising from it: a Muslim prays for some worldly need and does not see it met. This verse, it says, removes that doubt. It does not do so by calling the prayer worthless or the person undeserving; it speaks of a good that only Allah knows in full. A close relative is 17:30, where He extends provision and restricts it, and where the closing pair of names is the same: concerning His servants, Aware and Seeing.",
            "bn": "আগের আয়াতে মুমিনদের জন্য ছিল সাড়া আর বাড়তি দানের ওয়াদা। সে কথা আছে ৪২:২৬ আয়াতের আলোচনায়। মাআরিফুল কুরআন সেখান থেকে একটা প্রশ্ন উঠতে দেখে: একজন মুসলিম দুনিয়ার কোনো প্রয়োজনে দোয়া করে, অথচ তা পূরণ হতে দেখে না। মাআরিফ বলে, এ আয়াত সেই খটকা দূর করে। তবে দোয়াকে মূল্যহীন বা মানুষটাকে অযোগ্য বলে নয়। কথাটা এমন এক কল্যাণের, যার পুরোটা শুধু আল্লাহ জানেন। এর কাছাকাছি আয়াত ১৭:৩০। সেখানেও তিনি রিযক প্রশস্ত করেন ও সীমিত করেন, আর শেষে আসে একই দুটি নাম: বান্দাদের ব্যাপারে তিনি খবর রাখেন, তিনি দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Overstepping Called Baghy",
          "bn": "বাগয়: কোন সীমা পেরোনো"
        },
        "p": [
          {
            "en": "At-Tabari gives one reading of la-baghaw and sets no rival beside it. Had Allah widened provision and made it plentiful among them, they would have passed beyond the limit He set for them into what He did not set for them, in His lands, by doing on the earth what He had forbidden. Baghy, for him, is a crossing of bounds. Al-Baghawi uses two verbs, they would have overstepped and grown insolent; al-Qurtubi also uses two, they would have overstepped and disobeyed. In these glosses no people and no class is singled out. The verse's own subject is simply His servants.",
            "bn": "'লাবাগাও' শব্দের একটাই অর্থ দেন তাবারী, পাশে অন্য কোনো মত রাখেন না। আল্লাহ যদি রিযক প্রশস্ত করতেন, তাদের হাতে প্রচুর করে দিতেন, তবে তারা তাঁর বেঁধে দেওয়া সীমা ছাড়িয়ে এমন জায়গায় চলে যেত, যা তিনি তাদের জন্য রাখেননি। তাঁরই যমীনে তারা করত সেই কাজ, যা তিনি নিষেধ করেছেন। তাঁর কাছে বাগয় মানে সীমা পেরোনো। বাগাভী বলেন দুটি ক্রিয়ায়: তারা সীমালঙ্ঘন করত, উদ্ধত হতো। কুরতুবীও দুটি বলেন: তারা সীমালঙ্ঘন করত, নাফরমানি করত। এসব ব্যাখ্যায় কোনো জাতি বা শ্রেণিকে আলাদা করা হয়নি। আয়াতের নিজের কথাও শুধু এই: তাঁর বান্দারা।"
          },
          {
            "en": "Others say where the harm would land. Ibn Kathir: had He given them provision above their need, it would have driven them to transgress and tyrannise, some of them against others, out of insolence and exultation. The Muyassar says much the same. As-Sa'di looks inward first: they would have grown heedless of obeying Allah and bent over whatever their souls craved, even if it were disobedience and wrong. In one account the first to suffer is a neighbour. In the other the first loss is the obedience that a person owes his Lord. Both are left standing here.",
            "bn": "ক্ষতিটা কার উপর গিয়ে পড়ত, সে কথা বলেন অন্যরা। ইবন কাসীর: প্রয়োজনের চেয়ে বেশি রিযক দিলে তা তাদের একে অন্যের উপর জুলুম আর বাড়াবাড়ির দিকে ঠেলে দিত, দম্ভ আর উল্লাসের বশে। মুয়াসসারের কথাও প্রায় একই। সা'দী আগে তাকান ভেতরের দিকে: তারা আল্লাহর আনুগত্য ভুলে মন যা চায় তাতেই ঝুঁকে থাকত, তা নাফরমানি আর জুলুম হলেও। এক ব্যাখ্যায় প্রথমে ভোগে পাশের মানুষটি। অন্যটিতে প্রথমে হারায় আনুগত্য, যা বান্দার কাছে রবের হক। দুটি কথাই এখানে পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Mount, Then Another",
          "bn": "এক বাহনের পর আরেক বাহন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both relay a saying of Ibn 'Abbas (RA) that brings the word down to daily life. Their baghy, he says, is their seeking one station after another, one mount after another, one garment after another. There is no violence in the picture, only a wanting that does not know where to stop. The reflection on 96:7 has a similar description from al-Kalbi.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন, যা শব্দটাকে রোজকার জীবনে নামিয়ে আনে। তিনি বলেন, তাদের বাগয় হলো এক মর্যাদার পর আরেক মর্যাদা, এক বাহনের পর আরেক বাহন, এক পোশাকের পর আরেক পোশাক চাওয়া। এ ছবিতে মারামারি নেই। আছে এমন এক চাওয়া, যা থামতে জানে না। ৯৬:৭ আয়াতের আলোচনায় কালবী থেকে কাছাকাছি একটা বর্ণনা আছে।"
          },
          {
            "en": "Al-Qurtubi records, under it was said, that given much they would have sought more, and cites the saying about two valleys of gold, naming no collection. Al-Bukhari has a wording of it in his Sahih (6436), from Ibn 'Abbas (RA), who heard the Prophet ﷺ saying: \"If the son of Adam (the human being) had two valleys of money, he would wish for a third, for nothing can fill the belly of Adam's son except dust, and Allah forgives him who repents to Him.\" A similar narration, from Anas (RA), is in the reflection on 102:1 and 102:2. Both speak of the son of Adam, not only of the rich.",
            "bn": "এরপর 'বলা হয়েছে' বলে কুরতুবী আরেকটি মত আনেন: তাদের অনেক দিলেও তারা আরও বেশি চাইত। এর পক্ষে তিনি আনেন দুই উপত্যকা সোনার কথাটি, তবে কোনো সংকলনের নাম নেন না। বুখারীর সহীহে (৬৪৩৬) ইবন আব্বাস (রাঃ) থেকে তা এসেছে এভাবে, তিনি নবী ﷺ-কে বলতে শুনেছেন: 'আদমসন্তানের যদি দুই উপত্যকা সম্পদ থাকত, সে তৃতীয়টি চাইত। মাটি ছাড়া কিছুই আদমসন্তানের পেট ভরায় না। আর যে তওবা করে, আল্লাহ তার তওবা কবুল করেন।' (আমাদের অনুবাদ) আনাস (রাঃ) থেকে এমনই আরেকটি বর্ণনা আছে ১০২:১ ও ১০২:২ আয়াতের আলোচনায়। দুটি কথাই আদমসন্তানকে নিয়ে, শুধু ধনীকে নিয়ে নয়।"
          },
          {
            "en": "Qatada, in at-Tabari, passes on something that used to be said: the best provision is what neither makes you transgress nor distracts you. Ibn Kathir has it as the best living. The saying names no amount, large or small. Qatada then relays, with only it was mentioned to us, a report of the Prophet ﷺ on the splendour of this world and a man's question whether good can bring evil. A sound narration of that exchange, from Abu Sa'id al-Khudri (RA), is in the reflection on 72:17, so it is not retold here.",
            "bn": "তাবারীর কাছে কাতাদা একটি প্রচলিত কথা শোনান: সেরা রিযক সেটাই, যা আপনাকে সীমালঙ্ঘনে ঠেলে দেয় না, ভুলিয়েও রাখে না। ইবন কাসীরের কাছে কথাটা এসেছে 'সেরা জীবনযাপন' হিসেবে। এতে কোনো পরিমাণ বলা নেই, বেশিও না, কমও না। তারপর কাতাদা শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে নবী ﷺ-এর একটি বর্ণনা আনেন। তার বিষয় দুনিয়ার জৌলুস, আর এক ব্যক্তির প্রশ্ন: ভালো কি মন্দ নিয়ে আসতে পারে? আবু সাঈদ খুদরী (রাঃ) থেকে সেই কথোপকথনের সহীহ বর্ণনা আছে ৭২:১৭ আয়াতের আলোচনায়, তাই এখানে তা আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Without a Name",
          "bn": "নাম ছাড়া কয়েকটি মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi has further explanations, again under it was said, with no holder named. Two of them turn on the land and its yield. In one, provision here means rain, which is its cause; had rain been constant, people would have been too busy with it to call on Him, so He withholds at times that they may plead, and gives at times that they may thank. The other recalls people who raided one another whenever their land was fertile, and adds that reading baghy by this is not far-fetched. They are passed on here as reported views, and they explain no one's drought or harvest today.",
            "bn": "কুরতুবীর কাছে আরও কিছু ব্যাখ্যা আছে, আবারও 'বলা হয়েছে' বলে, কার মত তা না জানিয়ে। তার দুটি জমি আর ফসল নিয়ে। একটিতে রিযক মানে বৃষ্টি, কারণ রিযক আসে বৃষ্টি থেকে। বৃষ্টি সবসময় থাকলে মানুষ তা নিয়েই ব্যস্ত হয়ে দোয়া ছেড়ে দিত। তাই তিনি কখনো আটকে রাখেন যেন তারা মিনতি করে, কখনো দেন যেন শোকর করে। অন্যটিতে আসে এমন মানুষের কথা, যারা জমি ফসলে ভরলেই একে অন্যের উপর হামলা করত। বাগয়কে এ অর্থে নেওয়াও দূরের কথা নয়, বলা হয় সেখানে। এগুলো উদ্ধৃত মত, এখানেও সেভাবেই রইল। আজকের কারও খরা বা ফসলের ব্যাখ্যা এতে নেই।"
          },
          {
            "en": "One explanation does carry a name. Az-Zamakhshari, as al-Qurtubi relays him, allows the word two senses. It may be baghy as injustice: this one would wrong that one and that one this, because wealth is an occasion for insolence, and Qarun is lesson enough. Or it may be baghy as haughtiness and pride: they would have grown proud on the earth and done what follows pride, seeking to stand above others and spreading corruption. Qarun's story, and why it is no case against wealth itself, is told in the reflection on 28:76. Between injustice, pride, endless wanting and forgotten obedience, this article does not choose.",
            "bn": "একটি ব্যাখ্যার সঙ্গে অবশ্য নাম আছে। কুরতুবীর উদ্ধৃতিতে যামাখশারী শব্দটির দুটি অর্থের সুযোগ রাখেন। বাগয় হতে পারে জুলুম: এ ওর উপর জুলুম করত, ও এর উপর, কারণ সম্পদ দম্ভের উপলক্ষ হয়, আর শিক্ষার জন্য কারূনই যথেষ্ট। অথবা বাগয় হতে পারে অহংকার আর বড়াই: তারা যমীনে অহংকারী হয়ে উঠত, আর অহংকারের পিছু পিছু যা আসে তা-ই করত, অন্যের উপরে থাকতে চাইত, ফাসাদ ছড়াত। কারূনের কাহিনি, আর তা কেন সম্পদের বিরুদ্ধে কোনো দলিল নয়, সে কথা আছে ২৮:৭৬ আয়াতের আলোচনায়। জুলুম, অহংকার, অন্তহীন চাওয়া, ভুলে যাওয়া আনুগত্য: এসবের মধ্যে কোনটি ঠিক, এ লেখা তা বেছে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down by Measure",
          "bn": "নামে মেপে, যতটুকু তিনি চান"
        },
        "p": [
          {
            "en": "Wa-lakin yunazzilu bi-qadar, but He sends down in a measure, ma yasha', what He wills. At-Tabari explains: He sends their provision down in a measure, for their sufficiency, as He wills of it, and the Muyassar and al-Qurtubi also speak of sufficiency. Al-Baghawi says it is done out of regard for His servants; as-Sa'di, as His kindness and wisdom require. Muqatil, in al-Qurtubi, says simply that He makes whom He wills rich and whom He wills poor. The same verb sends the rain in the next verse, as the reflection on 42:28 shows.",
            "bn": "ওয়ালাকিন ইউনাযযিলু বিকাদার, কিন্তু তিনি নামান এক পরিমাপে, মা ইয়াশাউ, যা তিনি চান। তাবারীর ব্যাখ্যা, তিনি তাদের রিযক মেপে নামান, তাদের প্রয়োজন মেটার মতো, যতটুকু তিনি চান। মুয়াসসার আর কুরতুবীও প্রয়োজন মেটার কথা বলেন। বাগাভী বলেন, এ তাঁর বান্দাদের প্রতি খেয়াল থেকে। সা'দী বলেন, তাঁর দয়া আর হিকমত যেমন চায়, তেমন। কুরতুবীর উদ্ধৃতিতে মুকাতিলের কথা একেবারে সাদামাটা: তিনি যাকে চান ধনী করেন, যাকে চান দরিদ্র করেন। পরের আয়াতে এই একই ক্রিয়ায় নামে বৃষ্টি, সে কথা আছে ৪২:২৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The word sufficiency needs care. These commentators are describing the Lord's giving; they are not standing before a family with an empty pot and telling it that it has enough, and neither is the verse. The Qur'an that speaks of measured provision also says, of those who keep up their prayer, that in their wealth is a known right for the one who asks and the one deprived (70:24 and 70:25). So a share that is due to one person may be in another's keeping, and whoever has something to spare has a reason to look for its owner.",
            "bn": "'প্রয়োজন মেটার মতো' কথাটা সাবধানে নিতে হয়। তাফসীরকারেরা বলছেন রব কীভাবে দেন, সে কথা। খালি হাঁড়ি নিয়ে বসে থাকা কোনো পরিবারের সামনে দাঁড়িয়ে তাঁরা বলছেন না যে তোমাদের তো যথেষ্টই আছে। আয়াতও তা বলছে না। যে কুরআন মেপে দেওয়া রিযকের কথা বলে, সেই কুরআনই নামাযে লেগে থাকা মানুষদের সম্পর্কে বলে, তাদের সম্পদে নির্দিষ্ট হক আছে যে চায় তার, আর যে বঞ্চিত তার (৭০:২৪ ও ৭০:২৫)। একজনের পাওনা তাই আরেকজনের কাছে থাকতে পারে। যার হাতে বাড়তি কিছু আছে, হকদারকে খুঁজে দেখার একটা কারণও তার আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Guests of Islam",
          "bn": "ইসলামের মেহমান ছিলেন যাঁরা"
        },
        "p": [
          {
            "en": "Two reports give the verse an occasion. At-Tabari and al-Qurtubi relay one about the people of the Suffa, which at-Tabari brings from 'Amr ibn Hurayth. Al-Qurtubi and al-Baghawi relay another from Khabbab ibn al-Aratt (RA), about his own group. Both concern a wish for more of this world. None of the commentaries read here gives a grading for either, so they are mentioned by topic only and nothing is built on them.",
            "bn": "আয়াতটি নাযিলের উপলক্ষ নিয়ে দুটি বর্ণনা আছে। একটি আহলে সুফফাকে নিয়ে। তাবারী ও কুরতুবী তা আনেন, তাবারীর কাছে তা এসেছে আমর ইবন হুরাইস থেকে। আরেকটি খাব্বাব ইবনুল আরাত (রাঃ) থেকে, তাঁর নিজের দলটির সম্পর্কে। সেটি আনেন কুরতুবী ও বাগাভী। দুটিরই বিষয় দুনিয়ার আরও কিছু পাওয়ার ইচ্ছা। এখানে পড়া তাফসীরগুলোর কোনোটিতেই এ দুটির মান বলা নেই। তাই শুধু বিষয়টির উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Whatever the standing of those reports, these Companions are named with honour. In al-Bukhari's Sahih (6452), in a narration that does not mention this verse, Abu Hurayrah (RA) calls the people of the Suffa the guests of Islam, people without family, property or anybody to lean on. He himself is so hungry that he sits by the road hoping to be noticed. The Prophet ﷺ sees it in his face, smiles, and later sends him to call them all; a bowl of milk goes round until each has drunk his fill. The narration does not say what their hunger meant. It tells how they were fed.",
            "bn": "বর্ণনা দুটির মান যা-ই হোক, এই সাহাবীদের নাম নিতে হয় সম্মানের সঙ্গে। বুখারীর সহীহে (৬৪৫২) একটি বর্ণনা আছে, যাতে এ আয়াতের উল্লেখ নেই। সেখানে আবু হুরায়রা (রাঃ) আহলে সুফফাকে বলেন ইসলামের মেহমান, যাঁদের পরিবার ছিল না, সম্পদ ছিল না, ভরসা করার মতো কেউ ছিল না। তিনি নিজেও এত ক্ষুধার্ত যে পথের ধারে বসে আছেন, কেউ যদি বুঝতে পারে। নবী ﷺ তাঁর চেহারা দেখেই বুঝলেন, মুচকি হাসলেন, পরে তাঁকে পাঠালেন সবাইকে ডেকে আনতে। এক পেয়ালা দুধ হাতে হাতে ঘুরল, একে একে সবাই পেট ভরে খেলেন। তাঁদের ক্ষুধার মানে কী, বর্ণনাটি তা বলে না। বলে, কীভাবে তাঁদের খাওয়ানো হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Known to Him, Not Us",
          "bn": "তিনি জানেন, আমরা জানি না"
        },
        "p": [
          {
            "en": "Innahu bi-'ibadihi khabirun basir: of His servants He is Aware and Seeing. At-Tabari explains that Allah knows what sets them right and what spoils them, of riches and poverty, ease and tightness, and that He sees how He directs them. The Muyassar says nearly the same. Here Ibn Kathir, al-Baghawi, al-Qurtubi and as-Sa'di also relay a report in divine speech on wealth and poverty; none of them grades it, so only its topic is named. The knowing in this clause is His. Nothing in it tells a reader why his own share is what it is.",
            "bn": "ইন্নাহূ বিইবাদিহী খাবীরুম বাসীর: বান্দাদের ব্যাপারে তিনি খবর রাখেন, তিনি দেখেন। তাবারী বুঝিয়ে বলেন, ধন ও দারিদ্র্য, স্বচ্ছলতা ও টানাটানি, এসবের কোনটিতে তাদের ভালো হয় আর কোনটিতে ক্ষতি, আল্লাহ তা জানেন। তাদের তিনি কীভাবে চালান, তা-ও দেখেন। মুয়াসসারের কথাও প্রায় একই। এখানে ইবন কাসীর, বাগাভী, কুরতুবী ও সা'দী আল্লাহর বাণী হিসেবে সম্পদ ও দারিদ্র্য নিয়ে একটি বর্ণনাও আনেন। কেউই এর মান জানান না, তাই শুধু বিষয়টির নাম রইল। এ বাক্যে যে জানার কথা, তা তাঁর জানা। কোনো পাঠকের নিজের ভাগ কেন এতটুকু, তা এতে বলা নেই।"
          },
          {
            "en": "Al-Qurtubi passes on a line drawn by his fellow scholars. Allah may know that plenty would lead some servant to corruption, and so hold it back for his good. Yet tightness of provision is no disgrace, they say, and breadth of provision is no merit; Allah has given to people while knowing they would use it for corruption. The matter as a whole is left to His will. So the size of a share proves nothing, in either direction. Ma'arif al-Qur'an adds that we need not understand the wisdom behind each person's case, since all His wisdom cannot be gauged.",
            "bn": "কুরতুবী তাঁর সহ-আলেমদের টানা একটা সীমারেখা তুলে ধরেন। আল্লাহ হয়তো জানেন, প্রাচুর্য কোনো বান্দাকে ফাসাদের দিকে নেবে, তাই তার ভালোর জন্যই তা সরিয়ে রাখেন। তবু তাঁরা বলেন, রিযকের টানাটানি কোনো লাঞ্ছনা নয়, রিযকের প্রশস্ততাও কোনো শ্রেষ্ঠত্ব নয়। এমন লোকদেরও আল্লাহ দিয়েছেন, যারা তা ফাসাদে লাগাবে বলে তিনি জানতেন। মোটের উপর ব্যাপারটা তাঁর ইচ্ছার হাতেই ছেড়ে দেওয়া। তাই ভাগ বড় না ছোট, তা দিয়ে কোনো দিকেই কিছু প্রমাণ হয় না। মাআরিফুল কুরআন যোগ করে, প্রত্যেকের ব্যাপারে ভেতরের হিকমত আমাদের বুঝতেই হবে এমন নয়, কারণ তাঁর সব হিকমত মাপা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Said to the Needy",
          "bn": "অভাবী মানুষকে যা বলা যাবে না"
        },
        "p": [
          {
            "en": "The limits should be stated plainly. The verse describes what it describes, and licenses nothing against any living person or community, poor or rich. No one in need may be told from it that their need is a punishment, or that they were kept short because they would have gone wrong. The verse speaks of His servants together and names no one; He is Aware, and we have not been told. In 89:16 a man says of his own lean days that his Lord has humiliated him, and the reflection there shows how the next verse answers: kalla, no.",
            "bn": "সীমাটা সোজাসুজি বলে রাখা দরকার। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে। গরিব হোক বা ধনী, জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। এ আয়াত দেখিয়ে অভাবী কাউকে বলা যাবে না যে তার অভাব একটা শাস্তি, কিংবা বেশি পেলে সে বিগড়ে যেত বলেই তাকে কম দেওয়া হয়েছে। আয়াত বলছে সব বান্দার কথা একসঙ্গে, কারও নাম নিচ্ছে না। খবর রাখেন তিনি, আমাদের তা জানানো হয়নি। ৮৯:১৬ আয়াতে এক মানুষ নিজের টানাটানির দিন নিয়ে বলে, রব আমাকে লাঞ্ছিত করেছেন। পরের আয়াতের জবাব 'কাল্লা', না, কখনো নয়। সে কথা আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "Nor does the verse say a word against asking, or against working for more. In 93:10 the one who asks is not to be driven away, and 62:10 sends people out after the prayer to seek Allah's bounty. Whoever has little can pray for more, ask for help and work for better, and nothing here shames them for it. Whoever has much stands accused of nothing here either; how livelihoods are apportioned is taken up in the reflection on 43:32. What remains is a question to put to oneself: when more is given to me, which limit do I start to lean on?",
            "bn": "চাওয়ার বিরুদ্ধে, কিংবা বেশি পাওয়ার জন্য খাটার বিরুদ্ধেও আয়াতে একটি কথা নেই। ৯৩:১০ বলে, যে চায় তাকে তাড়িয়ে দেওয়া যাবে না। ৬২:১০ নামাযের পর মানুষকে পাঠায় আল্লাহর অনুগ্রহ খুঁজতে। যার কম আছে, সে আরও চেয়ে দোয়া করতে পারে, সাহায্য চাইতে পারে, অবস্থা ভালো করতে খাটতে পারে। এখানে তাকে লজ্জা দেওয়ার মতো কিছু নেই। যার বেশি আছে, তার বিরুদ্ধেও এখানে কোনো অভিযোগ নেই। জীবিকা কীভাবে বণ্টিত হয়, সে কথা ৪৩:৩২ আয়াতের আলোচনায়। বাকি থাকে নিজেকে করার একটা প্রশ্ন: আমাকে যখন বেশি দেওয়া হয়, কোন সীমার গায়ে আমি হেলান দিতে শুরু করি?"
          }
        ]
      }
    ]
  },
  "42:28": {
    "sections": [
      {
        "h": {
          "en": "The Same Verb, Turned Over",
          "bn": "একই ক্রিয়া, অন্য দিক থেকে"
        },
        "p": [
          {
            "en": "Wa-huwa alladhi yunazzilu al-ghaytha min ba'di ma qanatu wa-yanshuru rahmatahu, wa-huwa al-waliyyu al-hamid: and it is He who sends down the rain after they had despaired, and spreads His mercy; and He is the Protector, the Praiseworthy. The verse is thirteen Arabic words long. It follows directly on 42:27, which says that if Allah extended provision for His servants they would transgress on the earth, but He sends down in measure what He wills. Both verses use the same verb, yunazzilu, He sends down.",
            "bn": "ওয়া হুয়াল্লাযী ইউনাযযিলুল গাইসা মিম বা'দি মা কানাতূ ওয়া ইয়ানশুরু রাহমাতাহূ, ওয়া হুয়াল ওয়ালিইয়ুল হামীদ: তিনিই সেই সত্তা, যিনি মানুষ নিরাশ হয়ে পড়ার পর বৃষ্টি নামান আর নিজের রহমত ছড়িয়ে দেন; তিনিই অভিভাবক, প্রশংসিত। আরবিতে আয়াতটি মাত্র তেরো শব্দের। ঠিক আগের আয়াত ৪২:২৭ বলেছে, আল্লাহ যদি বান্দাদের রিযক অঢেল করে দিতেন, তারা যমীনে সীমালঙ্ঘন করত; তাই তিনি যতটুকু চান, মেপে নামান। দুই আয়াতেই ক্রিয়া একটাই: ইউনাযযিলু, তিনি নামান।"
          },
          {
            "en": "Read together, the two verses look at the same giving from two sides. Ibn Kathir explains the measure of 42:27 as provision given according to what is in people's best interests, with Allah knowing best what that is. Verse 42:28 then shows a moment when what comes down is held back until people give up, and then sent. The surrounding passage keeps the frame: 42:25 and 42:26 speak of repentance accepted and prayer answered, and 42:29 turns to the creation of the heavens and the earth as His signs.",
            "bn": "পাশাপাশি পড়লে দুই আয়াত একই দানকে দুই দিক থেকে দেখায়। ৪২:২৭-এর মাপ সম্পর্কে ইবন কাসীর বলেন, মানুষের জন্য যা কল্যাণকর সেই অনুযায়ী রিযক দেওয়া হয়, আর সেটা কী, আল্লাহই ভালো জানেন। এরপর ৪২:২৮ এমন এক সময়ের কথা বলে, যখন নেমে আসার জিনিসটা আটকে থাকে, মানুষ হাল ছেড়ে দেয়, আর তারপর তা আসে। আশপাশের আয়াতগুলোও একই সুরে বাঁধা। ৪২:২৫ ও ৪২:২৬ বলে তওবা কবুল আর দোয়া মঞ্জুরের কথা। ৪২:২৯ চলে যায় আসমান ও যমীনের সৃষ্টির দিকে, তাঁর নিদর্শন হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghayth, the Rain That Rescues",
          "bn": "গাইস: যে বৃষ্টি উদ্ধার করে"
        },
        "p": [
          {
            "en": "Al-ghayth is rain, al-Qurtubi says, and it is called ghayth because it yughithu al-khalq, it rescues creation. He lists the verb's uses: ghatha al-ghaythu al-arda, the rain reached the land, and ghatha Allahu al-bilad, Allah watered the lands. At-Tabari folds the same root into his paraphrase: Allah sends down rain from the sky, fa-yughithukum bihi, and rescues you with it, O people. The Muyassar does likewise, and as-Sa'di glosses al-ghayth as abundant rain by which He rescues the lands and the servants.",
            "bn": "কুরতুবী বলেন, গাইস মানে বৃষ্টি। একে গাইস বলা হয়, কারণ তা ইউগীসুল খালক, সৃষ্টিকে বিপদ থেকে উদ্ধার করে। শব্দটি কীভাবে ব্যবহৃত হয়, তার নমুনাও তিনি দেন: গাসাল গাইসুল আরদ, বৃষ্টি জমিতে পৌঁছাল; গাসাল্লাহুল বিলাদ, আল্লাহ জনপদগুলোকে বৃষ্টি দিলেন। তাবারী নিজের ব্যাখ্যায় একই ধাতু বুনে দেন: আল্লাহ আকাশ থেকে বৃষ্টি নামান, ফা-ইউগীসুকুম বিহী, হে মানুষ, তা দিয়ে তোমাদের উদ্ধার করেন। মুয়াসসারও একই পথে চলে। আর সা'দীর ব্যাখ্যায় গাইস হল এমন প্রচুর বৃষ্টি, যা দিয়ে তিনি জনপদ আর বান্দাদের উদ্ধার করেন।"
          },
          {
            "en": "Al-Qurtubi keeps a small scene to show the word alive in speech. Al-Asma'i said he passed a tribe of Arabs after they had been rained on and asked an old woman whether the rain had reached them; she answered, ghithna ma shi'na ghaythan, we were rained on as much as we wished. Al-Qurtubi gives a similar exchange from Dhu ar-Rumma, who marvelled at the eloquence of the woman who answered him, and names ath-Tha'labi and al-Jawhari as his sources for the two stories.",
            "bn": "শব্দটা মানুষের মুখে কেমন জীবন্ত ছিল, তা দেখাতে কুরতুবী একটা ছোট দৃশ্য তুলে রাখেন। আসমাঈ বলেন, বৃষ্টি হয়ে যাওয়ার পর তিনি আরবের এক গোত্রের পাশ দিয়ে যাচ্ছিলেন। এক বৃদ্ধাকে জিজ্ঞেস করলেন, তোমাদের এখানে বৃষ্টি এসেছে? সে বলল, গিসনা মা শি'না গাইসান, যত চেয়েছি তত বৃষ্টি পেয়েছি। যুর রুম্মার কাছ থেকেও কুরতুবী এমনই এক কথোপকথন আনেন। সেখানেও উত্তর দিয়েছিল এক নারী, আর তার বাকপটুতায় যুর রুম্মা মুগ্ধ হয়েছিলেন। কাহিনি দুটির উৎস হিসেবে তিনি সা'লাবী ও জাওহারীর নাম উল্লেখ করেন।"
          },
          {
            "en": "Then comes a distinction al-Qurtubi takes from al-Mawardi: al-ghayth is rain that is beneficial in its time, while al-matar may be beneficial or harmful, in its time or out of it. He adds that clouds and plants are sometimes called ghayth as well. On that usage the word chosen here already leans toward the mercy the verse goes on to name. This is a point about how the Arabic word was used, not a claim about weather; the verse's own concern is who sends the rain.",
            "bn": "এরপর কুরতুবী মাওয়ার্দী থেকে একটা পার্থক্য তুলে ধরেন। গাইস সেই বৃষ্টি, যা সময়মতো এসে উপকার করে। আর মাতার উপকারীও হতে পারে, ক্ষতিকরও, সময়ে কিংবা অসময়ে। তিনি আরও জানান, কখনো কখনো মেঘ আর উদ্ভিদকেও গাইস বলা হয়। এই ব্যবহার মাথায় রাখলে দেখা যায়, এখানে বেছে নেওয়া শব্দটাই আয়াতের পরের অংশের রহমতের দিকে ঝুঁকে আছে। কথাটা আরবি শব্দের ব্যবহার নিয়ে, আবহাওয়ার কোনো দাবি নয়। আয়াতের আসল প্রশ্ন হল, বৃষ্টি কে পাঠান।"
          }
        ]
      },
      {
        "h": {
          "en": "After Hope Had Gone",
          "bn": "আশা ফুরোনোর পরে"
        },
        "p": [
          {
            "en": "Min ba'di ma qanatu: after they had despaired. Mujahid, in a chain at-Tabari gives, glosses qanatu with a single word, ya'isu, they gave up hope. At-Tabari's own paraphrase is: after its coming down and its arrival had been despaired of, and he says the people of interpretation held the same. Al-Qurtubi records qunut as iyas, despair, from Qatadah and others. He also notes the readings: Abu 'Amr, Ya'qub, al-Kisa'i and others read yunzilu, the rest yunazzilu, and Ibn Waththab and al-A'mash read qanitu.",
            "bn": "মিম বা'দি মা কানাতূ: তারা নিরাশ হয়ে পড়ার পর। তাবারীর উদ্ধৃত এক সনদে মুজাহিদ কানাতূর অর্থ বলেন এক শব্দে: ইয়াইসূ, তারা আশা ছেড়ে দিয়েছিল। তাবারী নিজে ব্যাখ্যা করেন এভাবে: বৃষ্টি নামবে, আসবে, এই আশা যখন আর কারও ছিল না, তার পরে। তিনি এও বলেন, তাফসীরকারেরা এমনটাই বলেছেন। কুরতুবী কাতাদা ও অন্যদের সূত্রে জানান, কুনূত মানে ইয়াস, নিরাশা। কিরাআতের ভিন্নতাও তিনি উল্লেখ করেন। আবু আমর, ইয়াকূব, কিসাঈ প্রমুখ পড়েছেন ইউনযিলু, বাকিরা ইউনাযযিলু। আর ইবন ওয়াসসাব ও আ'মাশ পড়েছেন কানিতূ।"
          },
          {
            "en": "Ibn Kathir explains the phrase as after people have lost hope of rain falling: He sends it down upon them at the time of their need and want for it. He sets beside it 30:49, where people were in despair just before the rain came down upon them; that verse belongs to a passage from 30:48 to 30:50 on winds, clouds and the earth brought back to life. As-Sa'di draws the scene in steps: the rain was cut off for a stretch, they thought it would not come, they lost hope and made arrangements for the drought, and then Allah sends down the rain.",
            "bn": "ইবন কাসীর বলেন, বৃষ্টি নামার আশা যখন মানুষ ছেড়ে দিয়েছে, তখন তিনি তা নামান, ঠিক তাদের প্রয়োজন আর অভাবের সময়ে। পাশে তিনি রাখেন ৩০:৪৯, যেখানে বলা হয়েছে, বৃষ্টি নামার ঠিক আগ পর্যন্ত তারা ছিল হতাশ। সে আয়াত ৩০:৪৮ থেকে ৩০:৫০ পর্যন্ত বিস্তৃত এক অংশের ভেতরে, যেখানে বাতাস, মেঘ আর মৃত জমিনের জীবন ফিরে পাওয়ার কথা। সা'দী দৃশ্যটা আঁকেন ধাপে ধাপে। কিছুকাল বৃষ্টি বন্ধ ছিল। তারা ভাবল, আর আসবে না। আশা ছেড়ে দিল, খরার জন্য নানা প্রস্তুতিও নিল। তারপর আল্লাহ বৃষ্টি নামালেন।"
          },
          {
            "en": "Al-Baghawi says why the timing matters: rain that comes after despair is more apt to move people to gratitude, ad'a lahum ila ash-shukr. As-Sa'di describes the same moment from the receiving end: the rain lands on them with great weight, and they take it as good news and rejoice. Both tie the force of the gift to the waiting that came before it. Neither says how long such waiting lasts, and the verse itself sets no clock on it.",
            "bn": "সময়টা কেন গুরুত্বপূর্ণ, বাগাভী তা বলেন: নিরাশার পরে আসা বৃষ্টি মানুষকে শুকরিয়ার দিকে বেশি টেনে নেয়, আদআ লাহুম ইলাশ শুকর। সা'দী একই মুহূর্ত দেখেন যারা বৃষ্টি পেল তাদের দিক থেকে। বৃষ্টি তাদের কাছে বিরাট হয়ে ধরা দেয়, তারা একে সুসংবাদ মনে করে আনন্দিত হয়। দুজনেই দানের জোরটাকে তার আগের অপেক্ষার সঙ্গে বেঁধে দেখেন। এমন অপেক্ষা কতদিন চলবে, তা কেউ বলেন না। আয়াতও এর কোনো সময় বেঁধে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Despairing of Means, Not of Him",
          "bn": "উপায়ে নিরাশ, আল্লাহতে নয়"
        },
        "p": [
          {
            "en": "The verse says plainly that they despaired, and Ma'arif al-Qur'an stops on that. It says Allah's usual way is to send rain whenever the earth is in severe need of water, and the words after they had lost hope point to times when, departing from that norm, He delays it until people begin to lose hope. Then it says what the despair is: losing hope in their own contrivances, because losing hope in Allah's kindness would be kufr. The verse describes the end of human arrangements, not a permitted despair of Allah.",
            "bn": "আয়াত সোজাসুজি বলছে, তারা নিরাশ হয়েছিল। মাআরিফুল কুরআন এখানে একটু থামে। তার বক্তব্য, জমিনের যখন পানির তীব্র প্রয়োজন হয়, তখন বৃষ্টি পাঠানোই আল্লাহর সাধারণ নিয়ম। কিন্তু নিরাশ হওয়ার পর কথাটা ইঙ্গিত দেয়, কখনো কখনো সেই নিয়মের বাইরে গিয়ে তিনি এত দেরি করেন যে মানুষ আশা হারাতে শুরু করে। এরপর মাআরিফুল কুরআন ব্যাখ্যা করে, এ নিরাশা নিজেদের কৌশল আর ব্যবস্থার ব্যাপারে। কারণ আল্লাহর অনুগ্রহ থেকে নিরাশ হওয়া কুফর। আয়াতের নিরাশা তাই মানুষের ব্যবস্থার শেষ, আল্লাহ থেকে নিরাশ হওয়ার অনুমতি নয়।"
          },
          {
            "en": "Ma'arif gives reasons for such a delay. It is a trial, and it is a reminder that rain and famine are in Allah's power: had rain followed a strict timetable without deviation, people would take it as purely subject to apparent causes and grow heedless of His power. It also says that He sometimes stops rain because of people's misdeeds, so that they turn toward His kindness in humility and need. That is Ma'arif's general statement; the verse itself names no sin, no people and no cause for the dry season.",
            "bn": "এমন দেরির কারণও মাআরিফুল কুরআন জানায়। এটা পরীক্ষা, আবার সতর্কবার্তাও যে বৃষ্টি আর দুর্ভিক্ষ আল্লাহরই হাতে। বৃষ্টি যদি কোনো ব্যতিক্রম ছাড়া বাঁধা সময়সূচি মেনে চলত, মানুষ একে শুধু বাহ্যিক কারণের ফল ভাবত, আল্লাহর কুদরতের কথা ভুলে যেত। মাআরিফুল কুরআন এও বলে যে মানুষের গুনাহের কারণে তিনি কখনো বৃষ্টি থামিয়ে দেন, যাতে তারা বিনয় আর মুখাপেক্ষিতা নিয়ে তাঁর অনুগ্রহের দিকে ফেরে। এটা মাআরিফুল কুরআনের সাধারণ মন্তব্য। আয়াত নিজে কোনো গুনাহ, কোনো জাতি বা খরার কোনো কারণের নাম নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "'Umar Hears a Complaint",
          "bn": "উমর (রাঃ)-এর কাছে এক অভিযোগ"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Qurtubi all carry a report from Qatadah. In at-Tabari's wording through Bishr, Qatadah said: we were told that a man came to 'Umar ibn al-Khattab and said, Commander of the Believers, the rain has been held back and the people have despaired. He said: mutirtum, you have been rained on, followed by the verse. Ibn Kathir has the same exchange, with 'Umar answering and then reciting the verse. Al-Qurtubi's version adds in sha' Allah to the answer, and adds to the complaint: and the rain has become scarce.",
            "bn": "তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই কাতাদার একটি বর্ণনা এনেছেন। তাবারীর বিশর সূত্রের ভাষ্যে কাতাদা বলেন: আমাদের কাছে বলা হয়েছে, এক ব্যক্তি উমর ইবনুল খাত্তাব (রাঃ)-এর কাছে এসে বলল, হে আমীরুল মুমিনীন, বৃষ্টি বন্ধ হয়ে গেছে, মানুষ নিরাশ হয়ে পড়েছে। তিনি বললেন: মুতিরতুম, তোমাদের উপর বৃষ্টি হয়েছে। এরপর আসে আয়াতটি। ইবন কাসীরেও একই কথোপকথন, উত্তর দিয়ে উমর (রাঃ) আয়াতটি তিলাওয়াত করেন। কুরতুবীর ভাষ্যে উত্তরে যোগ হয়েছে ইনশাআল্লাহ, আর অভিযোগে আরেকটি কথা: বৃষ্টি কমে গেছে।"
          },
          {
            "en": "Two cautions belong with this report. Qatadah opens it with dhukira lana, we were told, naming no one between himself and 'Umar, and at-Tabari's other chain, through Ma'mar, has only it was said to 'Umar: the land has become barren and the people have despaired; he said, mutiru idhan, then they have been rained on. And it is a saying of 'Umar, not of the Prophet ﷺ. What these commentators keep it for is a reading of the verse: 'Umar took the people's despair as the very condition the verse names just before the rain.",
            "bn": "এ বর্ণনার সঙ্গে দুটি সতর্কতা মনে রাখা দরকার। প্রথমত, কাতাদা শুরু করেন যুকিরা লানা দিয়ে, আমাদের কাছে বলা হয়েছে। নিজের আর উমর (রাঃ)-এর মাঝে তিনি কারও নাম নেন না। মা'মারের মাধ্যমে তাবারীর অন্য সনদেও শুধু আছে, উমরকে বলা হল: জমিন শুকিয়ে গেছে, মানুষ নিরাশ। তিনি বললেন, মুতিরূ ইযান, তাহলে তো তাদের উপর বৃষ্টি হয়েই গেছে। দ্বিতীয়ত, কথাটা উমর (রাঃ)-এর, নবী ﷺ-এর নয়। তাফসীরকারেরা একে রেখেছেন আয়াত বোঝার একটি দৃষ্টান্ত হিসেবে। মানুষের নিরাশাকে উমর (রাঃ) দেখেছিলেন ঠিক সেই অবস্থা হিসেবে, যার পরেই আয়াত বৃষ্টির কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Spread Across a Region",
          "bn": "গোটা অঞ্চলজুড়ে রহমত"
        },
        "p": [
          {
            "en": "Wa-yanshuru rahmatahu: and spreads His mercy. Al-Qurtubi records two views of what the mercy is. As-Suddi said it is the rain itself; al-Mahdawi mentions that it is the sun appearing after the rain. Al-Baghawi takes it as His spreading out His rain, and cites a verse of al-A'raf, it is He who sends the winds as good tidings before His mercy, 7:57, where the mercy is again the rainfall. The Muyassar says He spreads His mercy among His creation and covers them all with the rain.",
            "bn": "ওয়া ইয়ানশুরু রাহমাতাহূ: আর তিনি তাঁর রহমত ছড়িয়ে দেন। রহমত বলতে কী বোঝানো হয়েছে, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। সুদ্দী বলেছেন, এটা বৃষ্টিই। মাহদাবীর উল্লেখ করা মতে, এটা বৃষ্টির পরে সূর্যের দেখা দেওয়া। বাগাভীর ব্যাখ্যায় এর অর্থ, তিনি তাঁর বৃষ্টি বিছিয়ে দেন। প্রমাণ হিসেবে তিনি সূরা আ'রাফের ৭:৫৭ আয়াত আনেন: তিনিই নিজ রহমতের আগে সুসংবাদবাহী বাতাস পাঠান। সেখানেও রহমত মানে বৃষ্টি। মুয়াসসার বলে, তিনি তাঁর সৃষ্টির মাঝে রহমত ছড়িয়ে দেন, বৃষ্টি দিয়ে সবাইকে ঢেকে দেন।"
          },
          {
            "en": "Ibn Kathir stresses the reach: He makes it cover everything there among the people of that land and that region. As-Sa'di names what the mercy carries: food brought forth for human beings and for their livestock. The verb nashara, to spread out, fits both: water reaching across a dry country, and what grows from it for people and animals alike. On Ibn Kathir's reading the giving covers the whole region, not only those who asked for it, and as-Sa'di's mention of livestock takes it beyond people altogether.",
            "bn": "ইবন কাসীর জোর দেন এর বিস্তারের উপর: সেই এলাকা আর সেই অঞ্চলের মানুষের মাঝে যা কিছু আছে, সবকিছুকে তিনি এর আওতায় নিয়ে আসেন। সা'দী বলেন, এ রহমত কী বয়ে আনে: মানুষ আর তাদের গবাদিপশুর জন্য খাদ্য উৎপন্ন হওয়া। নাশারা ক্রিয়ার অর্থ বিছিয়ে দেওয়া, আর দুটো ছবিতেই তা খাটে। শুকনো দেশজুড়ে পানি পৌঁছানো, আবার সেই পানি থেকে মানুষ ও পশুর জন্য ফসল গজানো। ইবন কাসীরের ব্যাখ্যায় দান পুরো অঞ্চলকে ছুঁয়ে যায়, শুধু যারা চেয়েছিল তাদের নয়। আর সা'দী পশুর কথা তুলে একে মানুষেরও বাইরে নিয়ে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Guardian and Praised After Rain",
          "bn": "বৃষ্টির পরে অভিভাবক ও প্রশংসিত"
        },
        "p": [
          {
            "en": "The verse closes, wa-huwa al-waliyyu al-hamid. At-Tabari explains al-wali as He who takes charge of you with His beneficence and favour, and al-hamid as praised for His favours toward you and His blessings upon you in His creation. The Muyassar is close to him: al-wali takes charge of His servants with beneficence and favour, al-hamid is praised in His guardianship and His management. As-Sa'di widens the first name: al-wali manages His servants with every kind of care and undertakes the interests of their religion and their worldly life.",
            "bn": "আয়াত শেষ হয় ওয়া হুয়াল ওয়ালিইয়ুল হামীদ দিয়ে। তাবারীর ব্যাখ্যায় ওয়ালী তিনি, যিনি নিজের ইহসান আর অনুগ্রহ দিয়ে তোমাদের দেখাশোনা করেন। হামীদ তিনি, তোমাদের প্রতি তাঁর দান আর সৃষ্টির মাঝে তোমাদের উপর তাঁর নিয়ামতের জন্য যিনি প্রশংসিত। মুয়াসসারের কথাও কাছাকাছি: ওয়ালী ইহসান ও অনুগ্রহ দিয়ে বান্দাদের দায়িত্ব নেন, আর হামীদ তাঁর অভিভাবকত্ব ও ব্যবস্থাপনায় প্রশংসিত। সা'দী প্রথম নামটির পরিধি বাড়ান। তাঁর মতে ওয়ালী নানাভাবে বান্দাদের সব বিষয় সামলান, তাদের দ্বীন ও দুনিয়া দুটোর কল্যাণেরই দায়িত্ব নেন।"
          },
          {
            "en": "Ibn Kathir reads al-wali as He who directs the affairs of His creation with what benefits them in this world and the next, and al-hamid as praised for the outcome of all He decrees and does. Al-Baghawi and al-Qurtubi narrow the first name: al-wali to the people of His obedience, says al-Baghawi; He who aids His allies, says al-Qurtubi. Al-Baghawi has al-hamid as praised by His creation, al-Qurtubi as praised by every tongue. Placed straight after the rain, the two names tell the reader whose care the dry months and the relief were under.",
            "bn": "ইবন কাসীর ওয়ালীর অর্থ করেন, যিনি দুনিয়া ও আখিরাতে উপকারী পথে সৃষ্টির সব বিষয় পরিচালনা করেন। আর হামীদ তিনি, যাঁর প্রতিটি ফয়সালা ও কাজের পরিণতি প্রশংসার যোগ্য। বাগাভী ও কুরতুবী প্রথম নামটিকে আরেকটু নির্দিষ্ট করেন। বাগাভী বলেন, ওয়ালী তাঁর আনুগত্যকারীদের জন্য। কুরতুবী বলেন, যিনি তাঁর বন্ধুদের সাহায্য করেন। হামীদ বাগাভীর কাছে সৃষ্টির কাছে প্রশংসিত, কুরতুবীর কাছে প্রতিটি জিহ্বায় প্রশংসিত। বৃষ্টির কথার ঠিক পরে বসে দুটি নাম পাঠককে জানিয়ে দেয়, খরার মাস আর স্বস্তি দুটোই কার তত্ত্বাবধানে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Occasions, a Prayer, a Limit",
          "bn": "প্রেক্ষাপট, একটি দোয়া, একটি সীমা"
        },
        "p": [
          {
            "en": "Two occasions of revelation are relayed, and neither is established in the sources fetched. Muqatil, quoted by al-Baghawi and al-Qurtubi, says Allah held back rain from the people of Makkah for seven years until they despaired, then sent it down; al-Baghawi adds that Allah thereby reminded them of His favour. Al-Qurtubi also gives, under it was said, that the verse came down about the Bedouin who asked the Prophet ﷺ about rain on a Friday, which al-Qushayri mentions, and he closes with and Allah knows best. Neither report comes with a chain here, so nothing is built on them.",
            "bn": "আয়াত নাযিলের দুটি প্রেক্ষাপট বর্ণিত আছে, তবে যেসব সূত্র দেখা হয়েছে, তার কোনোটিতেই তা প্রতিষ্ঠিত নয়। বাগাভী ও কুরতুবী মুকাতিলের কথা উদ্ধৃত করেন: আল্লাহ মক্কাবাসীর উপর টানা সাতটি বছর বৃষ্টি বন্ধ রেখেছিলেন, শেষে তারা নিরাশ হয়ে পড়ে, তারপর তিনি বৃষ্টি নামান। বাগাভী যোগ করেন, এভাবে আল্লাহ তাদের নিজের অনুগ্রহের কথা মনে করিয়ে দেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন, যা কুশাইরী উল্লেখ করেছেন: আয়াতটি সেই বেদুইনকে ঘিরে নাযিল, যে জুমার দিন নবী ﷺ-কে বৃষ্টির কথা জিজ্ঞেস করেছিল। শেষে তিনি লেখেন, আল্লাহই ভালো জানেন। এখানে কোনো বর্ণনার সঙ্গেই সনদ নেই, তাই এর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "No commentary fetched attaches a sound hadith to this verse. A general narration, not attached to it, shows the same turn from need to relief. In al-Bukhari's Sahih, 1014, Anas ibn Malik says a man entered the mosque on a Friday while the Prophet ﷺ was giving the sermon and said that livestock were dying and the roads were cut off. The Prophet ﷺ raised both his hands and said: O Allah! Bless us with rain. O Allah! Bless us with rain. O Allah! Bless us with rain! Anas says a cloud like a shield rose, spread across the sky, and rained.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, প্রয়োজন থেকে স্বস্তিতে পৌঁছানোর একই ছবি দেখায়। সহীহ বুখারীর ১০১৪ নম্বর হাদীসে আনাস ইবন মালিক (রাঃ) বলেন, এক জুমার দিন নবী ﷺ খুতবা দিচ্ছিলেন, তখন এক ব্যক্তি মসজিদে ঢুকে বলল, পশু মারা যাচ্ছে, পথঘাট বন্ধ। নবী ﷺ দুই হাত তুলে বললেন: হে আল্লাহ! আমাদের বৃষ্টি দিন। হে আল্লাহ! আমাদের বৃষ্টি দিন। হে আল্লাহ! আমাদের বৃষ্টি দিন! আনাস (রাঃ) বলেন, ঢালের মতো একখণ্ড মেঘ উঠল, আকাশজুড়ে ছড়িয়ে পড়ল, তারপর বৃষ্টি নামল।"
          },
          {
            "en": "A limit has to be stated firmly. The verse describes rain sent after despair; it does not say why any drought happened, and it gives no licence to read a dry season, a famine or a failed harvest anywhere today as a punishment on the people who suffer it. Ma'arif's general remark about misdeeds asks readers to turn to Allah in humility; it names no community and is no verdict on anyone. Verse 42:30, on what strikes people because of what their hands have earned, has its own article. Faced with another's drought, the verse asks for help and prayer, not blame.",
            "bn": "একটি সীমা দৃঢ়ভাবে বলে রাখা দরকার। আয়াত বলে, নিরাশার পরে বৃষ্টি আসে। কোনো খরা কেন হয়েছিল, তা আয়াত বলে না। আজ কোথাও শুকনো মৌসুম, দুর্ভিক্ষ বা ফসলহানি দেখে তাকে ভুক্তভোগী মানুষদের শাস্তি বলে পড়ার কোনো অনুমতি এ আয়াত দেয় না। গুনাহ নিয়ে মাআরিফুল কুরআনের সাধারণ মন্তব্য পাঠককে বিনয়ের সঙ্গে আল্লাহর দিকে ফিরতে বলে। তা কোনো জনগোষ্ঠীর নাম নেয় না, কারও বিরুদ্ধে রায়ও নয়। মানুষের নিজের হাতের কামাইয়ের কারণে যে বিপদ আসে, সে প্রসঙ্গ ৪২:৩০ আয়াতের আলাদা প্রবন্ধে আছে। অন্যের খরা দেখে এ আয়াত চায় সাহায্য আর দোয়া, দোষারোপ নয়।"
          }
        ]
      }
    ]
  },
  "42:30": {
    "sections": [
      {
        "h": {
          "en": "After the Rain, an Accounting",
          "bn": "বৃষ্টির পরে হিসাবের কথা"
        },
        "p": [
          {
            "en": "The verse arrives at the end of a run of signs. In 42:27 Allah sends provision down in the measure He wills; in 42:28 He sends rain after people had despaired; in 42:29 He scatters living creatures through the heavens and the earth and is able to gather them. Then the address turns to the listener: wa ma asabakum min musibatin fa-bima kasabat aydikum wa ya'fu 'an kathir, and whatever affliction strikes you is for what your hands have earned, and He pardons much.",
            "bn": "আয়াতটি আসে একের পর এক নিদর্শনের শেষে। ৪২:২৭ আয়াতে আল্লাহ নিজের ইচ্ছামতো পরিমাণে রিযিক নাযিল করেন। ৪২:২৮ আয়াতে মানুষ নিরাশ হয়ে পড়ার পর তিনি বৃষ্টি পাঠান। ৪২:২৯ আয়াতে আসমান ও যমীনে তিনি প্রাণী ছড়িয়ে দেন, আর তাদের একত্র করতেও তিনি সক্ষম। এরপর কথা ঘুরে যায় শ্রোতার দিকে: ওয়া মা আসাবাকুম মিন মুসীবাতিন ফাবিমা কাসাবাত আইদীকুম ওয়া ইয়া'ফূ আন কাসীর। তোমাদের উপর যে বিপদই আসে, তা তোমাদের হাতের কামাই, আর তিনি অনেক কিছুই মাফ করে দেন।"
          },
          {
            "en": "At-Tabari gives musiba a concrete reach: whatever strikes you, O people, in this world, in yourselves, your families and your wealth. It strikes you, he says, as a punishment from Allah for the wrongs you committed between yourselves and your Lord, and your Lord pardons much of your wrongdoing and does not punish you for it. As-Sa'di lists bodies, wealth, children and whatever a person loves and holds dear. The Muyassar names two fields at once: affliction in your religion and in your worldly life.",
            "bn": "মুসীবত কতদূর পৌঁছায়, তাবারী তা স্পষ্ট করে দেন: হে মানুষ, দুনিয়াতে তোমাদের নিজেদের উপর, পরিবারের উপর, সম্পদের উপর যা কিছু আসে। তাঁর ভাষায়, তোমাদের আর তোমাদের রবের মাঝে যে গুনাহ তোমরা করেছ, তারই শাস্তি হিসেবে আল্লাহর পক্ষ থেকে তা আসে। আর তোমাদের রব তোমাদের অনেক অপরাধ মাফ করে দেন, সেগুলোর জন্য শাস্তি দেন না। সা'দী তালিকা দেন শরীর, সম্পদ, সন্তান, আর মানুষের প্রিয় ও আদরের সবকিছুর। মুয়াসসার একসঙ্গে দুটি ক্ষেত্রের নাম নেয়: দ্বীনের বিপদ আর দুনিয়ার বিপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "With the Fa, or Without",
          "bn": "'ফা' সহ, নাকি 'ফা' ছাড়া"
        },
        "p": [
          {
            "en": "The verse is read two ways at one point. Al-Qurtubi reports that Nafi' and Ibn 'Amir read bima kasabat without the fa, while the rest read fa-bima with it, and that Abu 'Ubayd and Abu Hatim preferred the fa for the extra letter and the extra reward it carries. Al-Baghawi says the people of Madina and Sham read it without the fa. Whoever drops the fa, he explains, takes ma to mean that which: that which struck you is by what your hands earned.",
            "bn": "আয়াতের এক জায়গায় দুই রকম পাঠ আছে। কুরতুবী জানান, নাফি' ও ইবন আমির পড়েছেন 'বিমা কাসাবাত', অর্থাৎ 'ফা' ছাড়া। বাকিরা পড়েছেন 'ফাবিমা', 'ফা' সহ। আবূ উবাইদ ও আবূ হাতিম 'ফা'-যুক্ত পাঠটি বেছে নিয়েছেন, কারণ এতে একটি হরফ বেশি, তাই নেকিও বেশি। বাগাভী বলেন, মদীনা ও শামের লোকেরা 'ফা' ছাড়া পড়েন। তাঁর ব্যাখ্যায়, যিনি 'ফা' বাদ দেন, তিনি শুরুর 'মা' শব্দটিকে ধরেন 'যা' অর্থে। তখন মানে দাঁড়ায়: যা তোমাদের উপর এসেছে, তা তোমাদের হাতের কামাইয়ের কারণে।"
          },
          {
            "en": "Al-Qurtubi gives the grammar through al-Mahdawi. If ma is the relative pronoun, the fa may be dropped or kept, and keeping it is better. If ma is the conditional particle, Sibawayh did not allow dropping it, while al-Akhfash did, citing 6:121, wa in ata'tumuhum innakum la-mushrikun, a condition answered without a fa. On every reading, the affliction and the earning stay joined.",
            "bn": "ব্যাকরণের দিকটা কুরতুবী তুলে ধরেন মাহদাভীর সূত্রে। 'মা' যদি সম্বন্ধবাচক সর্বনাম হয়, তবে 'ফা' রাখা বা বাদ দেওয়া দুটোই চলে, তবে রাখাটাই উত্তম। আর 'মা' যদি শর্তবাচক হয়, তবে সীবাওয়াইহের মতে 'ফা' বাদ দেওয়া চলে না। আখফাশ তা জায়েয বলেছেন, আর দলিল দিয়েছেন ৬:১২১ আয়াত দিয়ে: ওয়া ইন আতা'তুমূহুম ইন্নাকুম লামুশরিকূন। সেখানে শর্তের জবাব এসেছে 'ফা' ছাড়াই। যে পাঠই ধরা হোক, বিপদ আর কামাই একসঙ্গে বাঁধা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers, Deniers, or Penalties",
          "bn": "মুমিন, অস্বীকারকারী, নাকি হদ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the address as general: whatever afflictions strike you, O people, come from wrongs you committed before. Al-Qurtubi narrows it. His scholars, he says, take the verse as concerning the believers, since the disbeliever's punishment is deferred to the Hereafter. Another view makes it an address to the disbelievers, who used to say when harm struck them that it came from the ill omen of Muhammad ﷺ; the verse answered that it came from the ill omen of their own disbelief. Al-Qurtubi calls the first view more common, clearer and better known.",
            "bn": "ইবন কাসীর সম্বোধনটিকে সবার জন্য ধরেন: হে মানুষ, তোমাদের উপর যে বিপদই আসে, তা আগে করা গুনাহের কারণে। কুরতুবী আরও সংকীর্ণ এক আলোচনা আনেন। তিনি বলেন, তাঁদের আলেমদের মতে আয়াতটি মুমিনদের নিয়ে, কারণ কাফিরের শাস্তি আখিরাত পর্যন্ত পিছিয়ে রাখা হয়। আরেক মতে এটি কাফিরদের উদ্দেশে বলা। তাদের উপর খারাপ কিছু এলে তারা বলত, এ মুহাম্মাদ ﷺ-এর অশুভ প্রভাব। আয়াত জবাব দিল, এ তোমাদের নিজেদের কুফরের অশুভ ফল। কুরতুবীর মতে প্রথম মতটিই বেশি প্রচলিত, বেশি স্পষ্ট, বেশি পরিচিত।"
          },
          {
            "en": "At-Tabari states his own, broad reading first, and says the interpreters said the like. Under it he relays from Ibn 'Abbas that Allah hastens the believers' punishment for their sins in this world, and they are not taken to account for them in the Hereafter. He then records a second reading under the words others said: the verse concerns the legal penalties, so that a penalty you receive for a sin is for what your hands earned. Its source is al-Hasan: this is about the hudud.",
            "bn": "তাবারী প্রথমে নিজের ব্যাখ্যা দেন, যা ব্যাপক অর্থের, আর বলেন তাফসীরকারেরাও এমনই বলেছেন। এর পক্ষে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ মুমিনদের গুনাহের শাস্তি দুনিয়াতেই দ্রুত দিয়ে দেন, আখিরাতে সেজন্য আর তাদের পাকড়াও করা হয় না। তারপর 'অন্যরা বলেছেন' বলে তিনি দ্বিতীয় একটি ব্যাখ্যা আনেন। এ মতে আয়াতটি শরীয়তের নির্ধারিত শাস্তি নিয়ে। কোনো গুনাহের জন্য যে হদ আপনার উপর কায়েম হয়, তা আপনার হাতের কামাই। এ মতের উৎস হাসান বসরী: এ কথা হদ সম্পর্কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Far More Is Let Go",
          "bn": "ছেড়ে দেওয়া হয় ঢের বেশি"
        },
        "p": [
          {
            "en": "The second half of the verse is the larger one. Ibn Kathir glosses wa ya'fu 'an kathir as: of sins; He does not requite you for them but pardons them. Beside it he sets 35:45: if Allah were to take people to task for what they earned, He would not leave a single creature on its back. As-Sa'di says that what Allah pardons is more, that Allah does not wrong His servants but they wrong themselves, and that His delaying of punishments is neither neglect on His part nor inability.",
            "bn": "আয়াতের দ্বিতীয় অংশটাই বড়। 'ওয়া ইয়া'ফূ আন কাসীর'-এর ব্যাখ্যায় ইবন কাসীর বলেন: অনেক গুনাহ, যেগুলোর বদলা তিনি দেন না, বরং মাফ করে দেন। পাশে তিনি রাখেন ৩৫:৪৫ আয়াত: মানুষকে যদি আল্লাহ তাদের কামাইয়ের জন্য পাকড়াও করতেন, তবে পৃথিবীর বুকে একটি প্রাণীকেও ছাড়তেন না। সা'দী বলেন, আল্লাহ যা মাফ করেন তা-ই বেশি। আল্লাহ বান্দাদের উপর জুলুম করেন না, তারাই নিজেদের উপর জুলুম করে। আর শাস্তি পিছিয়ে দেওয়া তাঁর উদাসীনতা নয়, অক্ষমতাও নয়।"
          },
          {
            "en": "Al-Qurtubi gives two senses. Following al-Hasan, He pardons many sins by attaching no legal penalty to them; on another view, He pardons many sinners by not hastening punishment upon them. He names a parallel in meaning, 4:123: whoever does evil will be recompensed for it. Within ash-Shura the phrase returns in 42:34, where the ships could be wrecked for what their people earned, and He pardons much. The surah does not let the accounting stand without the pardon beside it.",
            "bn": "কুরতুবী দুটি অর্থ দেন। হাসান বসরীর মত অনুসারে, তিনি বহু গুনাহ মাফ করেন সেগুলোর উপর কোনো হদ না রেখে। আরেক মতে, তিনি বহু গুনাহগারকে মাফ করেন, তাদের উপর তাড়াতাড়ি শাস্তি না এনে। অর্থের দিক থেকে মিল আছে এমন আয়াত হিসেবে তিনি উল্লেখ করেন ৪:১২৩: যে মন্দ কাজ করবে, তাকে তার বদলা দেওয়া হবে। সূরা শূরাতেই ৪২:৩৪-এ কথাটি আবার ফিরে আসে। সেখানে জাহাজ ডুবে যেতে পারে আরোহীদের কামাইয়ের কারণে, আর তিনি অনেক কিছুই মাফ করে দেন। হিসাবের কথা এ সূরা কখনো মাফের কথা ছাড়া একা রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thorn That Raises a Rank",
          "bn": "যে কাঁটা মর্যাদা বাড়ায়"
        },
        "p": [
          {
            "en": "Ibn Kathir brings here a hadith he calls sahih, on the believer's fatigue and grief. Its wording in al-Bukhari, number 5641, from Abu Sa'id al-Khudri and Abu Hurayra, is: \"No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that.\" The hadith is general. It was not said about this verse, and al-Bukhari's wording stands here for the one Ibn Kathir cites.",
            "bn": "এখানে ইবন কাসীর মুমিনের ক্লান্তি ও দুঃখ নিয়ে একটি হাদীস আনেন, যাকে তিনি সহীহ বলেন। বুখারী ৫৬৪১ নম্বরে আবূ সাঈদ খুদরী (রাঃ) ও আবূ হুরায়রা (রাঃ) থেকে এর যে ভাষ্য এনেছেন, তা এই: নবী ﷺ বলেছেন, \"মুসলিমের উপর যে ক্লান্তি, রোগ, দুশ্চিন্তা, দুঃখ, কষ্ট বা মনোবেদনাই আসুক, এমনকি একটি কাঁটাও যদি তার গায়ে বিঁধে, তার বিনিময়ে আল্লাহ তার কিছু গুনাহ মাফ করে দেন।\" হাদীসটি সাধারণ কথা, এ আয়াত প্রসঙ্গে বলা নয়। ইবন কাসীরের শব্দের জায়গায় এখানে বুখারীর শব্দ রাখা হলো।"
          },
          {
            "en": "Affliction does more than settle accounts. In Sahih Muslim, number 2572a, some young men of Quraysh came laughing to 'A'isha at Mina because a man had tripped over a tent rope and nearly lost his neck or his eye. She told them not to laugh, for she had heard the Messenger of Allah ﷺ say: \"No Muslim is pricked by a thorn, or anything greater, but a rank is written for him by it and a sin is erased from him by it.\" This too is general and not attached to the verse.",
            "bn": "কষ্ট শুধু হিসাব চুকিয়ে দেয় না, আরও কিছু করে। সহীহ মুসলিমের ২৫৭২ক নম্বরে আছে: মিনায় কুরাইশের কয়েকজন যুবক হাসতে হাসতে আয়েশা (রাঃ)-এর কাছে এল। এক লোক তাঁবুর রশিতে হোঁচট খেয়ে পড়ে গিয়েছিল, তার ঘাড় ভাঙতে বা চোখ যেতে বসেছিল। তিনি বললেন, হেসো না। আমি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছি: \"কোনো মুসলিমের গায়ে একটি কাঁটা বা তার চেয়ে বড় কিছু বিঁধলে, তার বদলে তার জন্য একটি মর্যাদা লেখা হয় এবং তার একটি গুনাহ মুছে দেওয়া হয়।\" এ হাদীসও সাধারণ, আয়াতটির সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "'Ikrima, in both al-Qurtubi and al-Baghawi, says the same of every calamity, from a small mishap upward: it comes for a sin Allah would forgive only through it, or for a rank He would bring the servant to only through it. Al-Qurtubi adds a saying Thabit al-Bunani reports from earlier people: hours of hurt carry away hours of sins. The commentators themselves keep open what the verse's first half might seem to close. One pain may be a debt being cleared or a step being climbed, and no onlooker is told which.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইকরিমার একটি কথা আনেন, যা ছোট-বড় সব বিপদের বেলায় খাটে। কোনো বান্দার উপর যে বিপদই আসে, হয় তা এমন গুনাহের জন্য যা আল্লাহ এ ছাড়া মাফ করতেন না, নয়তো এমন মর্যাদার জন্য যেখানে এ ছাড়া তিনি তাকে পৌঁছাতেন না। কুরতুবী সাবিত বুনানীর সূত্রে আগের যুগের একটি কথাও আনেন: কষ্টের প্রহরগুলো গুনাহের প্রহরগুলোকে মুছে নিয়ে যায়। আয়াতের প্রথম অংশ যে দরজা বন্ধ করে দিচ্ছে বলে মনে হয়, তাফসীরকারেরা নিজেরাই তা খোলা রাখেন। একই কষ্টে হয়তো ঋণ শোধ হচ্ছে, হয়তো মর্যাদা বাড়ছে। কোনটা ঘটছে, বাইরের কাউকে তা জানানো হয় না।"
          },
          {
            "en": "Two reports tied to the verse lack a full chain to the Prophet ﷺ. Al-Hasan al-Basri says, naming no Companion, that when it was revealed the Prophet said no scratch of a twig, throb of a vein or slip of a foot comes except through a sin, and what Allah pardons is more. Abu Qilaba relays that Abu Bakr stopped eating when 99:7 and 99:8 came down, and was told that what he disliked was the evil's atom-weights, the good being stored for the Resurrection. At-Tabari calls the version naming Anas a mistake; Abu Idris saw its confirmation here.",
            "bn": "আয়াতটির সঙ্গে জোড়া দুটি বর্ণনার সনদ নবী ﷺ পর্যন্ত পুরো পৌঁছায় না। হাসান বসরী কোনো সাহাবীর নাম না নিয়ে বলেন, আয়াতটি নাযিল হলে নবী ﷺ বলেছিলেন: গাছের ডালের আঁচড়, শিরার কাঁপুনি, পায়ের হোঁচট, সবই কোনো গুনাহের কারণে, আর আল্লাহ যা মাফ করেন তা আরও বেশি। আবূ কিলাবা বর্ণনা করেন, ৯৯:৭ ও ৯৯:৮ নাযিল হলে আবূ বকর (রাঃ) খাওয়া থামিয়ে দেন। তাঁকে বলা হয়, অপছন্দের যা কিছু তুমি দেখো, তা মন্দের অণু-পরিমাণের হিসাব, আর ভালোগুলো কিয়ামতের জন্য জমা থাকে। তাবারী বলেন, আনাস (রাঃ)-এর নামযুক্ত সংস্করণটি ভুল। আবূ ইদরীস এর সমর্থন দেখেছেন এ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled Here, Not Twice",
          "bn": "এখানে চুকলে আর দ্বিতীয়বার নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports that 'Ali said this is the most hopeful verse in the Book of Allah, and gives the reasoning: if He expiates for me through afflictions and pardons much, what is left after His expiation and His pardon? He adds that the meaning has also been narrated from 'Ali as words of the Prophet ﷺ, calling it the best verse in the Book of Allah. No fetched text grades that version, and it could not be checked in a hadith collection here, so its wording is not quoted and nothing rests on it.",
            "bn": "কুরতুবী জানান, আলী (রাঃ) বলেছেন, আল্লাহর কিতাবে এটিই সবচেয়ে আশা জাগানো আয়াত। কারণটাও তিনি বলেন: তিনি যদি বিপদ দিয়ে আমার গুনাহ মুছে দেন, আবার অনেক কিছু মাফও করে দেন, তবে তাঁর কাফফারা আর মাফের পর আর বাকি থাকে কী? কুরতুবী আরও জানান, একই কথা আলী (রাঃ) থেকে নবী ﷺ-এর বাণী হিসেবেও বর্ণিত হয়েছে, যেখানে একে আল্লাহর কিতাবের সর্বোত্তম আয়াত বলা হয়েছে। সংগৃহীত কোনো লেখা সেই বর্ণনার মান উল্লেখ করেনি, আর এখানে কোনো হাদীস সংকলনে তা মিলিয়ে দেখা যায়নি। তাই এর শব্দ উদ্ধৃত করা হলো না, কোনো কিছুর ভিত্তিও এর উপর রাখা হলো না।"
          },
          {
            "en": "The explanation continues: Allah is too generous to repeat the punishment in the Hereafter, and what He pardoned in this world He is too forbearing to punish after pardoning. Ibn Kathir has the two attributes the other way round. He also gives the chains: Ibn Abi Hatim has it through Abu Sakhila from 'Ali, raised to the Prophet ﷺ, and Ahmad narrated it likewise; al-Baghawi gives the same raised version. A second chain, through Abu Juhayfa, stops at 'Ali. None of the commentaries consulted grades these reports, so they stand here as reports about the verse, not established words of the Prophet.",
            "bn": "ব্যাখ্যার বাকিটা এই: আখিরাতে দ্বিতীয়বার শাস্তি দেওয়ার চেয়ে আল্লাহ অনেক বেশি দয়ালু। আর দুনিয়াতে যা তিনি মাফ করেছেন, মাফের পর তার জন্য শাস্তি দেওয়ার চেয়ে তিনি অনেক বেশি সহনশীল। ইবন কাসীরের বর্ণনায় এ দুটি গুণ উল্টো জায়গায় বসেছে। তিনি সনদগুলোও দেন। ইবন আবী হাতিম এটি আবূ সুখাইলার সূত্রে আলী (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছে বর্ণনা করেছেন, ইমাম আহমাদও তেমনি। বাগাভীও এই সংস্করণ আনেন। আবূ জুহাইফার সূত্রে আরেকটি সনদ আলী (রাঃ)-এ গিয়ে থেমে যায়। এখানে দেখা কোনো তাফসীর এসব বর্ণনার মান নির্ণয় করেনি। তাই এগুলো আয়াত সম্পর্কে বর্ণনা হিসেবেই রইল, নবী ﷺ-এর প্রমাণিত বাণী হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Never Earned It",
          "bn": "যাদের কোনো কামাই নেই"
        },
        "p": [
          {
            "en": "Who falls under the verse at all? Ma'arif al-Qur'an, citing al-Baydawi and others, says it is meant for people who are liable to commit sins. The hardships that befall the prophets, who are free of sin, children who have not reached puberty, and the insane, who commit no sin, are not covered by it. There are other reasons for them, such as being raised in reward, and in reality a person cannot fathom the depth of the wisdom behind them.",
            "bn": "আয়াতের আওতায় আসলে কারা পড়ে? মাআরিফুল কুরআন বায়দাভী ও অন্যদের উদ্ধৃত করে বলে, আয়াতটি তাদের জন্য, যাদের দ্বারা গুনাহ হওয়া সম্ভব। নবীগণ গুনাহমুক্ত, বালেগ না হওয়া শিশু আর পাগলের কোনো গুনাহ হয় না। তাদের উপর যে কষ্ট আসে, তা এ আয়াতের আওতায় পড়ে না। তার পেছনে অন্য কারণ আছে, যেমন সওয়াবে তাদের মর্যাদা বাড়ানো। আর সত্যি বলতে, এর পেছনের হিকমতের গভীরতা মানুষ মাপতে পারে না।"
          },
          {
            "en": "Al-Qurtubi records two views on the verse's reach. The first: it is particular, a punishment for those who have reached maturity and, for children, a reward. The second: it is a general punishment, falling on adults in their own persons and, through children, on others, the father and the mother. Ibn Kathir carries a related exchange: Abu l-Bilad asked al-'Ala' ibn Badr how the verse fit him, since he had lost his sight as a boy, and al-'Ala' answered: through your parents' sins. Al-Qurtubi leaves both views standing, and so does this article.",
            "bn": "আয়াতের পরিধি নিয়ে কুরতুবী দুটি মত আনেন। প্রথম মতে, আয়াতটি বিশেষ: বালেগদের জন্য তা শাস্তি, আর শিশুদের জন্য সওয়াব। দ্বিতীয় মতে, এটি সাধারণ শাস্তি। বালেগদের উপর তা আসে তাদের নিজেদের মধ্যে, আর শিশুদের কষ্টের মধ্য দিয়ে তা আসে অন্যদের উপর, মানে বাবা-মায়ের উপর। ইবন কাসীর এর সঙ্গে সম্পর্কিত একটি কথোপকথন আনেন। আবুল বিলাদ আলা ইবন বদরকে জিজ্ঞেস করেছিলেন, ছোটবেলাতেই তো আমার চোখ চলে গেছে, তাহলে আয়াতটি আমার বেলায় খাটে কীভাবে? আলা জবাব দিলেন: তোমার বাবা-মায়ের গুনাহের কারণে। কুরতুবী দুটি মতই রেখে দিয়েছেন, এ লেখাও তাই রাখছে।"
          },
          {
            "en": "A saying of ad-Dahhak shows how quickly such a rule needs limits. In Ibn Kathir and al-Qurtubi, he said no one memorises the Qur'an and then forgets it except through a sin, and asked what calamity is greater than forgetting the Qur'an. Abu 'Ubayd, in al-Qurtubi, confined this to the one who abandons it; the one who keeps reciting and strives to retain it, yet is overcome by forgetting, has no part in it. Al-Qurtubi supports him with 'A'isha's report that the Prophet ﷺ was once reminded by a man's recitation of verses he had been made to forget.",
            "bn": "এমন নিয়মের যে দ্রুতই সীমা টানতে হয়, দাহহাকের একটি কথা তা দেখিয়ে দেয়। ইবন কাসীর ও কুরতুবীর বর্ণনায় তিনি বলেছেন, কেউ কুরআন মুখস্থ করে তারপর ভুলে যায় কেবল কোনো গুনাহের কারণে। তারপর জিজ্ঞেস করেছেন, কুরআন ভুলে যাওয়ার চেয়ে বড় বিপদ আর কী? কুরতুবীর বর্ণনায় আবূ উবাইদ এ কথাকে সীমিত করেছেন তার মধ্যে, যে কুরআন ছেড়ে দেয়। যে নিয়মিত তিলাওয়াত করে, ধরে রাখতে প্রাণপণ চেষ্টা করে, তবু ভুলে যায়, এ কথা তার বেলায় খাটে না। কুরতুবী এর সমর্থনে আয়েশা (রাঃ)-এর বর্ণনা আনেন: এক লোকের তিলাওয়াত একবার নবী ﷺ-কে এমন কিছু আয়াত মনে করিয়ে দিয়েছিল, যা তাঁকে ভুলিয়ে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Oneself, Never of Another",
          "bn": "নিজের বেলায় বলা, অন্যের বেলায় নয়"
        },
        "p": [
          {
            "en": "Notice how the early figures in these commentaries use the verse: on themselves. 'Imran ibn Husayn, afflicted in his body, told visitors who grieved for him not to, for what they saw was through a sin and what Allah pardons is more; that is Ibn Kathir's wording, and in al-Qurtubi's he adds that he loves the pain. Shurayh, asked about a sore on the back of his hand, answered with the verse. Ibn Sirin, weighed down by debt, said he knew this gloom: it came from a sin of forty years before.",
            "bn": "এ তাফসীরগুলোতে আগের যুগের মানুষেরা আয়াতটি কীভাবে ব্যবহার করেছেন, খেয়াল করুন: নিজেদের উপর। ইমরান ইবন হুসাইন (রাঃ) শারীরিক কষ্টে ভুগছিলেন। যারা তাঁকে দেখে দুঃখ পাচ্ছিল, তিনি তাদের দুঃখ করতে নিষেধ করলেন। বললেন, যা দেখছ তা কোনো গুনাহের কারণে, আর আল্লাহ যা মাফ করেন তা আরও বেশি। এ হলো ইবন কাসীরের ভাষ্য। কুরতুবীর ভাষ্যে তিনি আরও বলেন, আমি এ ব্যথাকে ভালোবাসি। শুরাইহের হাতের পিঠে একটি ঘা দেখে কেউ জিজ্ঞেস করলে তিনি জবাবে আয়াতটি পড়লেন। ইবন সীরীন ঋণে জর্জরিত হয়ে বললেন, এ বিষাদ আমি চিনি। চল্লিশ বছর আগের এক গুনাহ থেকে এর শুরু।"
          },
          {
            "en": "Abu Sulayman ad-Darani was asked, in al-Qurtubi, why the wise stopped blaming those who wronged them. Because they knew, he said, that Allah had tried them through their own sins. Read this way, the verse turns a person's eyes from whoever hurt him to his own record, and from his record to the Lord who pardons much. It is a verse for examining oneself, and a verse for hope: in 'Ali's reported words, what has been settled here is not punished twice.",
            "bn": "কুরতুবীর বর্ণনায় আবূ সুলাইমান দারানীকে জিজ্ঞেস করা হয়েছিল, বুদ্ধিমানেরা কেন যারা তাদের সঙ্গে মন্দ আচরণ করেছে তাদের দোষ দেওয়া ছেড়ে দিয়েছেন? তিনি বললেন, কারণ তাঁরা জানতেন, আল্লাহ তাঁদের পরীক্ষায় ফেলেছেন তাঁদের নিজেদের গুনাহের কারণে। এভাবে পড়লে আয়াতটি মানুষের চোখ ফিরিয়ে দেয়। যে কষ্ট দিয়েছে তার দিক থেকে নিজের আমলনামার দিকে, আর আমলনামা থেকে সেই রবের দিকে, যিনি অনেক কিছু মাফ করে দেন। এ আয়াত নিজেকে যাচাই করার আয়াত, আবার আশারও আয়াত। আলী (রাঃ)-এর বলে বর্ণিত কথায়, এখানে যার হিসাব চুকে গেছে, তার জন্য দ্বিতীয়বার শাস্তি নেই।"
          },
          {
            "en": "So it must be said plainly. No reader may tell a person who is sick, bereaved, poor or in pain that the suffering is a punishment for their sins. The verse states a general rule about affliction and pardon. It does not tell any onlooker whether a given hardship is a sin being expiated, a rank being raised, or a trial whose wisdom, as Ma'arif says of those without sin, no one can fathom. It licenses no verdict against any living person or community. Its use is on oneself: in pain, look to your own hands, ask pardon, and hope.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। অসুস্থ, স্বজনহারা, অভাবী বা কষ্টে থাকা কোনো মানুষকে কোনো পাঠক বলতে পারেন না যে তার কষ্ট তার গুনাহের শাস্তি। আয়াতটি বিপদ আর মাফ সম্পর্কে একটি সাধারণ নিয়ম জানায়। কোনো নির্দিষ্ট কষ্টে গুনাহ মোছা হচ্ছে, নাকি মর্যাদা বাড়ছে, নাকি এমন পরীক্ষা চলছে যার হিকমত, গুনাহমুক্তদের প্রসঙ্গে মাআরিফের ভাষায়, কেউ মাপতে পারে না, বাইরে থেকে দেখা কাউকে আয়াতটি তা জানায় না। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো রায় দেওয়ার অনুমতি এ আয়াত দেয় না। এর ব্যবহার নিজের উপর: কষ্টে পড়লে নিজের হাতের দিকে তাকান, মাফ চান, আর আশা রাখুন।"
          }
        ]
      }
    ]
  },
  "42:33": {
    "sections": [
      {
        "h": {
          "en": "Hulls Like Mountains, Then Stillness",
          "bn": "পাহাড়সম জাহাজ, তারপর নিশ্চলতা"
        },
        "p": [
          {
            "en": "Wa min ayatihi al-jawari fi al-bahri ka-l-a'lam: and of His signs are the ships running through the sea like mountains (42:32). The abridged English Ibn Kathir reads them as a mark of His power and dominion, since He has subjected the sea so that ships sail on it by His command, and he gives the likeness to mountains as the view of Mujahid, al-Hasan, as-Suddi and ad-Dahhak. The Muyassar puts it briefly: great ships like mountains, running in the sea, among the signs of His overwhelming power.",
            "bn": "ওয়া মিন আয়াতিহিল জাওয়ারি ফিল বাহরি কাল আ'লাম: তাঁর নিদর্শনের মধ্যে আছে সমুদ্রে চলমান পাহাড়ের মতো জাহাজ (৪২:৩২)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এগুলোকে দেখে তাঁর ক্ষমতা ও আধিপত্যের চিহ্ন হিসেবে। তিনি সমুদ্রকে বশ করে দিয়েছেন, তাই তাঁর হুকুমে জাহাজ তার উপর দিয়ে চলে। পাহাড়ের সঙ্গে তুলনাটিকে তিনি মুজাহিদ, হাসান, সুদ্দী ও দাহহাকের মত বলে উল্লেখ করেন। মুয়াসসার অল্প কথায় বলে: পাহাড়ের মতো বিশাল জাহাজ সমুদ্রে চলে, আর এটি তাঁর প্রবল ক্ষমতার নিদর্শন।"
          },
          {
            "en": "Our verse turns that sign over. Having shown the ships moving, it asks the reader to picture what would follow if He who moves them chose otherwise. The next verse, 42:34, adds a harsher possibility, that He might destroy them for what their people earned, and closes on His pardoning much. This article stays with 42:33: the wind held back, the ships at rest on the water, and the qualities the verse names in those for whom all this is a sign. The wrecking and the pardon are context here, not the subject.",
            "bn": "আমাদের আয়াতটি সেই নিদর্শনকে উল্টো দিক থেকে দেখায়। জাহাজগুলোকে চলতে দেখানোর পর পাঠককে ভাবতে বলে, যিনি এগুলো চালাচ্ছেন তিনি অন্য রকম চাইলে কী হত। পরের আয়াত ৪২:৩৪ আরও কঠিন এক সম্ভাবনার কথা বলে: মানুষের কামাইয়ের কারণে তিনি এগুলো ধ্বংসও করে দিতে পারেন। তারপর শেষ হয় এই কথায় যে তিনি অনেক কিছুই মাফ করে দেন। এ লেখা থাকবে ৪২:৩৩ আয়াতের সঙ্গে। থেমে যাওয়া বাতাস, পানির উপর স্থির জাহাজ, আর যাদের জন্য এসব নিদর্শন, তাদের গুণ। ধ্বংস ও ক্ষমার কথা এখানে প্রেক্ষাপট, মূল বিষয় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "If He Wills, the Wind Rests",
          "bn": "তিনি চাইলে বাতাস থামে"
        },
        "p": [
          {
            "en": "In yasha' yuskini r-riha: if He wills, He stills the wind. At-Tabari spells out whose will this is. If Allah, who has set these ships running in the sea, wills that they not run there, He stills the wind by which they run, and they hold fast in a single place, standing on the surface of the water, neither moving forward nor falling back. The power that moves them and the power that could halt them belong to the same Lord. He adds that the people of interpretation said the like.",
            "bn": "ইন ইয়াশা' ইউসকিনির রীহা: তিনি চাইলে বাতাস থামিয়ে দেন। ইচ্ছাটা কার, তাবারী তা খুলে বলেন। যে আল্লাহ এই জাহাজগুলোকে সমুদ্রে চালিয়েছেন, তিনি যদি চান এগুলো আর না চলুক, তবে যে বাতাসে এগুলো চলে সেটাই থামিয়ে দেবেন। তখন জাহাজ এক জায়গায় আটকে থাকবে, পানির উপর দাঁড়িয়ে থাকবে, না সামনে এগোবে, না পেছনে সরবে। যে শক্তি চালায় আর যে শক্তি থামাতে পারে, দুটোই একই রবের। তাবারী যোগ করেন, তাফসীরের আলেমরাও এ রকমই বলেছেন।"
          },
          {
            "en": "He then gives the early voices. From Qatada: the ships of this sea run by the wind, and when the wind is withheld from them they become still. From as-Suddi, on the words they would remain motionless: they do not run. Al-Qurtubi records a reading: the people of Medina read the plural, ar-riyah, the winds, where the text above has the singular. Whichever is recited, the verse names the very thing on which the ships depend, and places it under His will rather than theirs.",
            "bn": "এরপর তিনি পূর্বসূরিদের কথা আনেন। কাতাদা বলেন, এই সমুদ্রের জাহাজ বাতাসে চলে, বাতাস আটকে রাখা হলে থেমে যায়। সুদ্দী 'গতিহীন হয়ে থাকবে' কথাটির ব্যাখ্যায় বলেন: চলবে না। কুরতুবী একটি কিরাআত উল্লেখ করেন। মদীনার কারীরা পড়েছেন বহুবচনে, আর-রিয়াহ, অর্থাৎ বাতাসসমূহ। উপরের পাঠে আছে একবচন। যেভাবেই পড়া হোক, জাহাজ যে জিনিসের উপর নির্ভর করে আয়াতটি ঠিক সেটার নাম নেয়, আর সেটাকে রাখে নাবিকদের নয়, তাঁর ইচ্ছার অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Still as the Noon Sun",
          "bn": "দুপুরের সূর্যের মতো স্থির"
        },
        "p": [
          {
            "en": "Fa-yazlalna rawakida 'ala zahrihi: and they would remain motionless on its back. Al-Qurtubi glosses it as the ships staying at rest on the back of the sea, not running, and then opens the root r-k-d. Rakada al-ma' means the water grew still, and the same is said of the wind, of a ship, and of the sun when noon stands at its height. Whatever is fixed in its place is rakid. A balance rakada when its pans level, and a people rakadu when they grow quiet.",
            "bn": "ফায়াযলালনা রাওয়াকিদা 'আলা যাহরিহী: তখন সেগুলো তার পিঠের উপর গতিহীন হয়ে থাকবে। কুরতুবীর ব্যাখ্যায়, জাহাজ সমুদ্রের পিঠে থেমে থাকবে, চলবে না। তারপর তিনি র-ক-দ ধাতুটি খুলে দেখান। রাকাদাল মা' মানে পানি স্থির হল। বাতাস, জাহাজ, আর ভরদুপুরে মাথার উপর দাঁড়ানো সূর্যের বেলায়ও একই কথা বলা হয়। যা কিছু নিজের জায়গায় অনড়, তা-ই রাকিদ। দাঁড়িপাল্লার দুই পাল্লা সমান হলে বলা হয় রাকাদা, আর কোনো দল শান্ত হয়ে এলে বলা হয় রাকাদূ।"
          },
          {
            "en": "The other glosses are brief. Ibn 'Abbas, in at-Tabari's chain through 'Ali ibn Abi Talha, says rawakid means standing. Al-Baghawi gives thawabit, fixed in place. Ibn Kathir describes them as neither coming nor going, halted on its back, which he explains as the face of the water. Al-Qurtubi also notes that Qatada read fa-yazlilna, with a different vowel on the lam, as a dialect form, while the familiar reading has fatha.",
            "bn": "অন্যদের ব্যাখ্যা সংক্ষিপ্ত। তাবারীর সনদে আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, রাওয়াকিদ মানে দাঁড়িয়ে থাকা। বাগাভী বলেন সাওয়াবিত, অর্থাৎ অনড়। ইবন কাসীরের বর্ণনায় জাহাজগুলো আসেও না, যায়ও না, তার পিঠে থেমে থাকে, আর পিঠ মানে পানির উপরিভাগ। কুরতুবী আরও জানান, কাতাদা পড়েছেন ফায়াযলিলনা, লামে ভিন্ন হরকত দিয়ে, যা এক আঞ্চলিক রূপ। আর প্রচলিত পাঠ যবর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wind Sent in Measure",
          "bn": "মেপে পাঠানো বাতাস"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic, moves the sign from the stillness that might come to the wind that does come. In His subjecting the sea, he writes, and in His making the air run in the measure they need for their voyage, there are indications of His favours to His creation. The verse speaks of a wind withheld, but the sign it points to is the wind given, day after day, in just the amount the ships require.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে নিদর্শনটিকে সরিয়ে আনেন যে নিশ্চলতা আসতে পারত তা থেকে, যে বাতাস সত্যিই আসে তার দিকে। তিনি লেখেন, সমুদ্রকে বশ করে দেওয়া এবং যাত্রার জন্য যতটুকু দরকার ঠিক ততটুকু বাতাস বইয়ে দেওয়ার মধ্যে সৃষ্টির প্রতি তাঁর নিয়ামতের প্রমাণ আছে। আয়াতে কথা হচ্ছে আটকে রাখা বাতাসের, কিন্তু যেদিকে ইশারা, তা হল দিনের পর দিন জাহাজের প্রয়োজন মতো পাঠানো বাতাস।"
          },
          {
            "en": "The abridged English, commenting on the next verse, sets the possibilities side by side. If He willed, He could still the wind and the ships would stop; or He could make it fierce and they would be lost and destroyed. But by His grace and mercy He sends the wind according to their needs, just as He sends rain that suffices: too much and it would destroy their houses, too little and their crops and fruits would not grow. Between dead calm and storm lies the measured wind.",
            "bn": "সংক্ষিপ্ত ইংরেজি সংস্করণ পরের আয়াতের আলোচনায় সম্ভাবনাগুলো পাশাপাশি রাখে। তিনি চাইলে বাতাস থামিয়ে দিতে পারেন, তখন জাহাজ থেমে যাবে। আবার চাইলে বাতাসকে প্রচণ্ড করে দিতে পারেন, তখন জাহাজ পথ হারিয়ে ধ্বংস হবে। কিন্তু অনুগ্রহ ও রহমতের কারণে তিনি প্রয়োজন অনুযায়ী বাতাস পাঠান, ঠিক যেমন বৃষ্টি পাঠান যতটুকু যথেষ্ট। বেশি হলে ঘরবাড়ি ধসে যেত, কম হলে ফসল আর ফল জন্মাত না। পুরো থেমে থাকা আর ঝড়ের মাঝখানে আছে মেপে পাঠানো বাতাস।"
          },
          {
            "en": "The surah itself has used this language a few verses earlier. In 42:27 Allah sends provision down in the measure He wills, and in 42:28 He sends rain after people had despaired. As-Sa'di frames our verse in terms of means: the wind is the cause Allah made for the ships' going, and the verse draws attention to these causes. The cause is real, and it is His. The sailor trims his sail, but he does not own the wind that fills it.",
            "bn": "সূরাটি কয়েক আয়াত আগেই এ ভাষা ব্যবহার করেছে। ৪২:২৭ আয়াতে আল্লাহ রিযিক নাজিল করেন নিজের ইচ্ছামতো পরিমাপে। ৪২:২৮ আয়াতে মানুষ নিরাশ হয়ে পড়ার পর তিনি বৃষ্টি পাঠান। সা'দী আমাদের আয়াতকে দেখেন উপায়-উপকরণের দিক থেকে। বাতাসকে আল্লাহ জাহাজ চলার উপকরণ বানিয়েছেন, আর আয়াতটি সেই উপকরণের দিকে মনোযোগ টানে। উপকরণটা সত্যি, তবে তা তাঁরই। নাবিক পাল ঠিক করে, কিন্তু যে বাতাস পালে লাগে তার মালিক সে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs, and Their Readers",
          "bn": "নিদর্শন আর তার পাঠক"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin: indeed in that are signs, in the plural. At-Tabari names what the signs contain: in the running of these ships through the sea by Allah's power there is admonition, a lesson, and clear proof of His power over whatever He wills. Al-Qurtubi glosses ayat as indications and marks. The Muyassar widens the frame to both states: in the running of the ships and in their stopping, by Allah's power, are admonitions and clear proofs. Motion and stillness each say something.",
            "bn": "ইন্না ফী যালিকা লাআয়াতিন: নিশ্চয়ই এতে আছে নিদর্শনসমূহ, বহুবচনে। নিদর্শনগুলোর ভেতরে কী আছে, তাবারী তা বলে দেন। আল্লাহর কুদরতে এই জাহাজগুলোর সমুদ্রে চলার মধ্যে আছে উপদেশ, শিক্ষা, আর যা চান তার উপর তাঁর ক্ষমতার স্পষ্ট প্রমাণ। কুরতুবী আয়াতের অর্থ করেন প্রমাণ ও চিহ্ন। মুয়াসসার দুই অবস্থাকেই এর ভেতরে আনে: আল্লাহর কুদরতে জাহাজের চলা আর থেমে থাকা, দুটোতেই আছে উপদেশ ও স্পষ্ট প্রমাণ। চলাও কথা বলে, থামাও কথা বলে।"
          },
          {
            "en": "Then comes the qualifier: li-kulli sabbarin shakur, for everyone deeply patient and deeply grateful. The ships are in front of every traveller, yet the verse names a particular reader. As-Sa'di closes his comment on the pair by saying that this is the person who benefits from the signs of Allah. Patience and gratitude work less like rewards for reading the sign than like the eyes that read it.",
            "bn": "তারপর আসে শর্তটি: লিকুল্লি সাব্বারিন শাকূর, প্রত্যেক অতি ধৈর্যশীল ও অতি কৃতজ্ঞের জন্য। জাহাজ তো প্রত্যেক যাত্রীর চোখের সামনে। তবু আয়াত নির্দিষ্ট পাঠকের নাম নেয়। এই জোড়া গুণের ব্যাখ্যা শেষে সা'দী বলেন, এ-ই সেই মানুষ, যে আল্লাহর নিদর্শন থেকে উপকৃত হয়। সবর আর শোকর তাই নিদর্শন পড়ার পুরস্কার যতটা, তার চেয়ে বেশি সেই চোখ, যা দিয়ে নিদর্শন পড়া যায়।"
          },
          {
            "en": "The same closing sentence appears in the Qur'an at 14:5, 31:31, 34:19 and here. At 14:5 it follows the command to Musa (AS) to remind his people of the Days of Allah; at 34:19 it comes within the account of Saba. At 31:31 it closes a verse that is also about ships: do you not see that the ships run through the sea by the favour of Allah, to show you of His signs? Twice, then, the sea is where this pairing of patience and gratitude is taught.",
            "bn": "কুরআনে হুবহু এই সমাপ্তিবাক্যটি এসেছে ১৪:৫, ৩১:৩১, ৩৪:১৯ এবং এখানে। ১৪:৫ আয়াতে বাক্যটি আসে মূসা (আঃ)-কে দেওয়া আদেশের পর, যেখানে তাঁকে বলা হয় নিজের কওমকে আল্লাহর দিনগুলোর কথা স্মরণ করিয়ে দিতে। ৩৪:১৯ আয়াতে বাক্যটি এসেছে সাবা জাতির বিবরণের ভেতরে। আর ৩১:৩১ আয়াতের বিষয়ও জাহাজ: তুমি কি দেখ না, আল্লাহর অনুগ্রহে জাহাজ সমুদ্রে চলে, যাতে তিনি তোমাদের তাঁর কিছু নিদর্শন দেখান? সবর আর শোকরের এই জুটির শিক্ষা তাহলে দুইবার এসেছে সমুদ্রের পটভূমিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Over What, Exactly?",
          "bn": "সবর আসলে কীসের উপর?"
        },
        "p": [
          {
            "en": "The commentators agree that the pair matters but read patience in two ways. For Ibn Kathir in the Arabic, sabbar means patient in hardships and shakur means grateful in ease, and the abridged English keeps that division. Al-Baghawi says the same: patience in hardship, gratitude in ease. Al-Qurtubi puts it as patient over affliction, grateful for blessings. On this reading the pair matches two seasons of life, the way the sea has its calm days and its hard ones.",
            "bn": "জোড়াটি যে গুরুত্বপূর্ণ, তাফসীরকারেরা তাতে একমত। কিন্তু সবরকে তাঁরা দুইভাবে পড়েন। ইবন কাসীরের আরবি তাফসীরে সাব্বার মানে কষ্টের সময় ধৈর্যশীল, শাকূর মানে সচ্ছলতার সময় কৃতজ্ঞ। সংক্ষিপ্ত ইংরেজি সংস্করণও এই ভাগটা রাখে। বাগাভীর কথাও একই: কষ্টে সবর, স্বাচ্ছন্দ্যে শোকর। কুরতুবী বলেন, বিপদে ধৈর্যশীল, নিয়ামতে কৃতজ্ঞ। এই পাঠে জোড়াটি জীবনের দুই মৌসুমের সঙ্গে মেলে, যেমন সমুদ্রেরও শান্ত দিন আছে, কঠিন দিনও আছে।"
          },
          {
            "en": "At-Tabari reads it differently. The sign is for everyone who has patience in obeying Allah, and is grateful for His favours and the kindnesses He has done him. The Muyassar follows him closely: patient in obedience to Allah, grateful for His favours and bounties. Here patience is not chiefly endurance of what befalls a person but steadfastness in what he is commanded to do. Both readings are in the commentaries consulted here, and neither consulted text argues against the other reading; the difference lies in where patience is placed.",
            "bn": "তাবারী পড়েন অন্যভাবে। তাঁর মতে নিদর্শনটি তার জন্য, যে আল্লাহর আনুগত্যে ধৈর্য রাখে, আর তাঁর নিয়ামত ও অনুগ্রহের জন্য কৃতজ্ঞ। মুয়াসসার তাঁকে প্রায় হুবহু অনুসরণ করে: আল্লাহর আনুগত্যে ধৈর্যশীল, তাঁর নিয়ামত ও দানের জন্য কৃতজ্ঞ। এখানে সবর মূলত যা ঘটে তা সয়ে নেওয়া নয়, বরং যে হুকুম এসেছে তার উপর অটল থাকা। দুটো পাঠই সংগৃহীত তাফসীরে আছে। কোনো লেখাই অন্য পাঠের বিরুদ্ধে যুক্তি দেয় না। পার্থক্যটা শুধু সবরকে কোথায় রাখা হচ্ছে, তা নিয়ে।"
          },
          {
            "en": "As-Sa'di gathers both. Sabbar, for him, is someone of much patience over what the self dislikes and finds hard, who compels himself to bear it: the hardship of an act of obedience, holding back an urge towards sin, and restraining himself from resentment when calamities strike. Shakur is grateful in ease and when blessings come: he acknowledges his Lord's favour, humbles himself before Him, and spends the blessing in what pleases Him. Gratitude here is not only a feeling but a use of the gift.",
            "bn": "সা'দী দুটোকেই একসঙ্গে আনেন। তাঁর কাছে সাব্বার সেই মানুষ, যে নফস যা অপছন্দ করে আর যা তার কাছে কঠিন, তার উপর অনেক বেশি সবর করে, নিজেকে জোর করে তা বহন করায়। আনুগত্যের কষ্ট, গুনাহের দিকে টানা ডাককে ঠেকানো, আর বিপদের সময় নিজেকে অসন্তোষ থেকে সামলে রাখা, এই সবই তার সবর। আর শাকূর সচ্ছলতায় ও নিয়ামতের সময় কৃতজ্ঞ। সে রবের অনুগ্রহ স্বীকার করে, তাঁর সামনে বিনীত হয়, আর নিয়ামতটা খরচ করে তাঁর সন্তুষ্টির পথে। শোকর এখানে শুধু অনুভূতি নয়, দানের সঠিক ব্যবহার।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Patient Once, but Much",
          "bn": "একবারের সবর নয়, বারবারের"
        },
        "p": [
          {
            "en": "The verse does not say sabir and shakir, patient and grateful, but sabbar and shakur, intensive forms. Of the commentaries consulted for this verse, only as-Sa'di makes the form visible in his gloss, defining sabbar as kathir as-sabr, abundant in patience. At-Tabari's phrasing, dhu sabr, someone possessed of patience, does not dwell on it, and the others gloss the meaning without remarking on the form. Nothing more on why the strong forms were chosen is in the texts consulted here, so we leave it there.",
            "bn": "আয়াতে সাবির ও শাকির বলা হয়নি, বলা হয়েছে সাব্বার ও শাকূর। শব্দ দুটির গঠনেই আধিক্যের ভাব আছে। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর মধ্যে কেবল সা'দীর ব্যাখ্যায় গঠনটা চোখে পড়ে। তিনি সাব্বারের অর্থ করেন কাসীরুস সবর, অর্থাৎ যার সবর অনেক। তাবারীর ভাষা যু সবর, মানে ধৈর্যের অধিকারী, তিনি এ নিয়ে থামেন না। অন্যরা অর্থ ব্যাখ্যা করেন, গঠন নিয়ে কিছু বলেন না। জোরালো গঠন কেন বেছে নেওয়া হল, সংগৃহীত লেখায় এর বেশি কিছু নেই, তাই আমরাও এখানেই থামছি।"
          },
          {
            "en": "Why the two belong together, al-Qurtubi answers through two sayings he quotes. Qutrub said: what an excellent servant is the sabbar shakur, who gives thanks when he is given and is patient when he is tested. And 'Awn ibn 'Abd Allah said: how many a person is blessed and not grateful, and how many a person is tried and not patient. Each quality alone is common enough. The verse is looking for the person in whom both are found.",
            "bn": "দুটো গুণ কেন একসঙ্গে, কুরতুবী তার জবাব দেন দুটি উক্তি উদ্ধৃত করে। কুতরুব বলেছেন: কতই না উত্তম সেই বান্দা, যে সাব্বার ও শাকূর। তাকে দেওয়া হলে সে শোকর করে, আর পরীক্ষায় ফেলা হলে সবর করে। আর আওন ইবন আবদিল্লাহ বলেছেন: কত মানুষ নিয়ামত পেয়েও কৃতজ্ঞ নয়, আর কত মানুষ পরীক্ষায় পড়েও ধৈর্যশীল নয়। আলাদা করে প্রতিটি গুণ যথেষ্ট দেখা যায়। আয়াত খুঁজছে সেই মানুষকে, যার মধ্যে দুটোই আছে।"
          },
          {
            "en": "Al-Baghawi says the phrase means every believer, because the believer's quality is patience in hardship and gratitude in ease. That is his own sentence, not a narration. None of the commentaries consulted for this verse attaches a hadith to it, and none is quoted here. The verse is left to make its point with its own picture: the same believer meets the moving ship and the becalmed one, and is meant to recognise his Lord in both.",
            "bn": "বাগাভী বলেন, এ কথার মানে প্রত্যেক মুমিন, কারণ মুমিনের বৈশিষ্ট্যই হল কষ্টে সবর আর স্বাচ্ছন্দ্যে শোকর। এটি তাঁর নিজের বাক্য, কোনো বর্ণনা নয়। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানেও কোনো হাদিস উদ্ধৃত করা হচ্ছে না। আয়াত নিজের ছবি দিয়েই নিজের কথা বলে। একই মুমিন চলন্ত জাহাজও দেখে, থেমে থাকা জাহাজও দেখে, আর দুটোতেই তার রবকে চিনে নেওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sails Hang Slack",
          "bn": "পাল যখন ঝুলে পড়ে"
        },
        "p": [
          {
            "en": "Notice what the verse pictures. Not a storm or a wreck, which come in the next verse, but simple stillness: the means withdrawn, nothing broken, the great hull going nowhere. Many trials look like this. Work that stops moving, a recovery that stalls, a door that neither opens nor closes. The verse asks the reader to remember who holds it, to bear the stillness without resentment, and, when the sail fills again, to thank Him who filled it.",
            "bn": "আয়াতটি কী ছবি আঁকে, খেয়াল করুন। ঝড় বা জাহাজডুবি নয়, ওসব আসে পরের আয়াতে। এখানে শুধু নিশ্চলতা: উপকরণ সরিয়ে নেওয়া হয়েছে, কিছুই ভাঙেনি, অথচ বিশাল জাহাজ কোথাও যাচ্ছে না। অনেক পরীক্ষা দেখতে ঠিক এমন। কাজ থেমে যায়, সুস্থ হওয়া আটকে থাকে, কোনো দরজা না খোলে, না বন্ধ হয়। আয়াত বলে, মনে রাখুন বাতাস কার হাতে। নিশ্চলতাকে অভিযোগ ছাড়া বহন করুন। আর পাল আবার ভরে উঠলে, যিনি তা ভরিয়ে দিলেন, তাঁর শোকর করুন।"
          },
          {
            "en": "A boundary is needed here. The next verse links wrecking to what people earned, and 42:30 says that whatever strikes you is for what your hands have earned. Ma'arif al-Qur'an, on 42:30, cites al-Baydawi and others: that verse concerns those liable to sin, while the hardships of prophets, of children before puberty and of the insane have other reasons, such as increased reward, and the wisdom behind them is beyond a person's reach. Even this general rule names no individual.",
            "bn": "এখানে একটা সীমারেখা টানা দরকার। পরের আয়াত জাহাজডুবিকে মানুষের কামাইয়ের সঙ্গে জোড়ে, আর ৪২:৩০ বলে, তোমাদের উপর যে বিপদ আসে তা তোমাদের হাতের কামাইয়ের ফল। মাআরিফুল কুরআন ৪২:৩০ আয়াতের আলোচনায় বায়যাবী ও অন্যদের উদ্ধৃত করে বলে: আয়াতটি তাদের বেলায়, যাদের গুনাহ হওয়ার সম্ভাবনা আছে। নবীগণ, বালেগ হয়নি এমন শিশু, আর পাগলের কষ্টের কারণ ভিন্ন, যেমন সওয়াব বৃদ্ধি। এর পেছনের হিকমত মানুষের নাগালের বাইরে। এই সাধারণ নিয়মও কারও নাম নেয় না।"
          },
          {
            "en": "So the verse speaks only of what it names, a sign in ships, wind and sea, and licenses nothing against any living person or community. It gives nobody the right to look at a stranded vessel, a drowned crew or a neighbour whose life has stalled and name the sin behind it, nor to call a people punished. Its demand runs the other way, inward: be the reader for whom the sign is a sign, grateful while the wind blows and patient when it is held.",
            "bn": "তাই আয়াতটি বর্ণনা করে যা পাঠে আছে: জাহাজ, বাতাস আর সমুদ্রের মধ্যে নিদর্শন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আটকে পড়া জাহাজ, ডুবে যাওয়া নাবিক, কিংবা যে প্রতিবেশীর জীবন থমকে গেছে, তাদের দিকে তাকিয়ে পেছনের গুনাহের নাম বলার অধিকার এ আয়াত কাউকে দেয় না। কোনো জাতিকে শাস্তিপ্রাপ্ত বলে দাগানোরও না। আয়াতের দাবি উল্টো দিকে, নিজের ভেতরে: সেই পাঠক হোন, যার জন্য নিদর্শনটা সত্যিই নিদর্শন। বাতাস বইলে কৃতজ্ঞ, আটকে থাকলে ধৈর্যশীল।"
          }
        ]
      }
    ]
  },
  "42:34": {
    "sections": [
      {
        "h": {
          "en": "The Other Branch of 'If'",
          "bn": "'যদি'-র অন্য শাখা"
        },
        "p": [
          {
            "en": "Aw yubiqhunna bima kasabu wa ya'fu 'an kathir: or He could wreck them for what they earned, and He pardons much. The verse does not stand on its own feet. It opens with aw, or, and leans on the sentence before it, in which Allah, if He wills, stills the wind so that the ships stay motionless on the back of the sea (42:33). That verse, with its sign for the patient and the grateful, has its own article. Here the stilled wind is only the doorway; the subject is the wreck, and the pardon that follows it.",
            "bn": "আও ইউবিকহুন্না বিমা কাসাবু ওয়া ইয়া'ফু আন কাসীর: অথবা তারা যা কামাই করেছে তার কারণে তিনি ওগুলোকে ধ্বংস করে দিতে পারেন, আর তিনি অনেক কিছুই মাফ করে দেন। আয়াতটি একা দাঁড়ায় না। শুরুই হয় 'আও', অর্থাৎ 'অথবা' দিয়ে, আর ভর দেয় আগের বাক্যের উপর। সেখানে বলা হয়েছে, আল্লাহ চাইলে বাতাস থামিয়ে দেন, তখন জাহাজগুলো সাগরের পিঠে স্থির দাঁড়িয়ে থাকে (৪২:৩৩)। ধৈর্যশীল ও কৃতজ্ঞের জন্য নিদর্শনের সেই আয়াত নিয়ে আলাদা প্রবন্ধ আছে। এখানে থেমে যাওয়া বাতাস কেবল প্রবেশপথ। আসল বিষয় জাহাজডুবি, আর তার পরে আসা মাফ।"
          },
          {
            "en": "At-Tabari makes the link explicit in the grammar. Yubiqhunna carries the jussive, he says, because it is joined to yuskin, the verb of stilling, so that the sentence runs: if He wills, He stills the wind and they stay motionless on its back, or He wrecks them. As-Sa'di reads the two verses in one breath; his comment on this verse sits inside his gloss on 42:33. If Allah willed, he writes, He would wreck the ships for what their people earned, drowning them in the sea and ruining them, but He is forbearing and pardons much.",
            "bn": "তাবারী সংযোগটা ব্যাকরণ দিয়েই দেখিয়ে দেন। তাঁর কথায়, ইউবিকহুন্না জযমযুক্ত, কারণ একে জোড়া হয়েছে থামিয়ে দেওয়ার ক্রিয়া ইউসকিন-এর সঙ্গে। তাই পুরো বাক্যের মানে দাঁড়ায়: তিনি চাইলে বাতাস থামিয়ে দেন আর জাহাজগুলো সাগরের পিঠে স্থির হয়ে থাকে, অথবা সেগুলো ধ্বংস করে দেন। সা'দী দুই আয়াতকে একই নিঃশ্বাসে পড়েন। এ আয়াতের উপর তাঁর মন্তব্য বসে আছে ৪২:৩৩ আয়াতের ব্যাখ্যার ভেতরেই। তিনি লেখেন, আল্লাহ চাইলে জাহাজগুলোর লোকদের কামাইয়ের কারণে সেগুলো ধ্বংস করে দিতেন, সাগরে ডুবিয়ে বরবাদ করে দিতেন। কিন্তু তিনি সহনশীল, অনেক কিছুই মাফ করে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruin That Comes by Water",
          "bn": "পানির পথে আসা ধ্বংস"
        },
        "p": [
          {
            "en": "The verb comes from the root w-b-q, and the early glosses on it are short. In at-Tabari's chains, Ibn 'Abbas, reported through Mu'awiya from 'Ali, says yubiqhunna means He destroys them, and Mujahid, through Ibn Abi Najih, says the same: or He destroys them. As-Suddi names the manner: He drowns them, for what they earned. At-Tabari's own gloss joins the two, He destroys them by drowning, and he adds that the people of interpretation said the like. Al-Baghawi simply sets both verbs side by side: He destroys them and drowns them.",
            "bn": "ক্রিয়াটি এসেছে ওয়াও-বা-কাফ ধাতু থেকে, আর প্রথম যুগের ব্যাখ্যাগুলো খুবই সংক্ষিপ্ত। তাবারীর সনদে ইবন আব্বাস (রাঃ), মুআবিয়া ও আলীর সূত্রে, বলেন: ইউবিকহুন্না মানে তিনি ওগুলোকে ধ্বংস করেন। ইবন আবী নাজীহের সূত্রে মুজাহিদও একই কথা বলেন: অথবা তিনি ওগুলোকে ধ্বংস করেন। সুদ্দী ধ্বংসের ধরনটা বলে দেন: তাদের কামাইয়ের কারণে তিনি ওগুলোকে ডুবিয়ে দেন। তাবারীর নিজের ব্যাখ্যা দুটোকে মিলিয়ে দেয়: ডুবিয়ে ধ্বংস করেন। সঙ্গে তিনি জানান, ব্যাখ্যাকারেরা এমনটাই বলেছেন। বাগাভী শুধু দুটি ক্রিয়া পাশাপাশি রাখেন: ওগুলোকে ধ্বংস করেন এবং ডুবিয়ে দেন।"
          },
          {
            "en": "The Muyassar keeps the same pair, destroying the ships by drowning, and so does Ibn Kathir: He would destroy the ships and drown them. As-Sa'di adds a third verb, atlafaha, He would ruin them. Within the Qur'an the root appears only once more, as the noun mawbiq in 18:52. There, on the Day when the idolaters are told to call the partners they claimed, a mawbiq is set between them, and the translation used here renders it destruction. In our verse the ruin is pictured at sea, and it comes by water.",
            "bn": "মুয়াসসারও একই জোড়া ধরে রাখে: ডুবিয়ে জাহাজগুলো ধ্বংস করা। ইবন কাসীরও তাই বলেন: তিনি জাহাজগুলো ধ্বংস করতেন, ডুবিয়ে দিতেন। সা'দী এর সঙ্গে তৃতীয় একটি ক্রিয়া যোগ করেন, আতলাফাহা: তিনি ওগুলো বরবাদ করে দিতেন। কুরআনে এই ধাতু আর মাত্র একবার এসেছে, ১৮:৫২ আয়াতে, 'মাওবিক' বিশেষ্য হিসেবে। সেদিন মুশরিকদের বলা হবে, যাদের তোমরা শরীক মনে করতে তাদের ডাকো। তখন তাদের মাঝে রেখে দেওয়া হবে এক মাওবিক, আর এখানে ব্যবহৃত অনুবাদ তাকে বলে ধ্বংস-গহ্বর। আমাদের আয়াতে সেই ধ্বংসের ছবি সাগরের বুকে, আর তা আসে পানির পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Runaways With No Road",
          "bn": "পথহারা পলাতক জাহাজ"
        },
        "p": [
          {
            "en": "How would the wreck come? Al-Qurtubi supplies the means: if He wills, He makes the winds into tempests and wrecks the ships, drowning them for the sins of their people. The wind that 42:33 pictured withheld becomes, on this reading, the wind sent in excess. Al-Qurtubi then records, under the words it is said, that the object of the verb may be the people rather than the vessels: He wrecks the people of the ships. At-Tabari had named the pronoun's referent outright, these ships running in the sea; this second view reads through the ships to those on board.",
            "bn": "জাহাজডুবি আসবে কীভাবে? কুরতুবী উপায়টা বলে দেন: তিনি চাইলে বাতাসকে ঝড়ে পরিণত করেন, আর এর লোকদের গুনাহের কারণে জাহাজগুলো ডুবিয়ে ধ্বংস করেন। ৪২:৩৩ আয়াতে যে বাতাস থামিয়ে রাখার ছবি ছিল, এই ব্যাখ্যায় তা-ই হয়ে ওঠে মাত্রা ছাড়ানো বাতাস। এরপর কুরতুবী 'বলা হয়' বলে আরেকটি মত আনেন: ধ্বংসের লক্ষ্য জাহাজ নয়, মানুষ। তিনি জাহাজের লোকদের ধ্বংস করেন। তাবারী সর্বনামটা কাকে বোঝায় তা সরাসরি বলে দিয়েছিলেন: সাগরে চলমান এই জাহাজগুলো। দ্বিতীয় মতটি জাহাজ পেরিয়ে তাকায় তার ভেতরের মানুষগুলোর দিকে।"
          },
          {
            "en": "Ibn Kathir reports a different picture from some scholars of tafsir. If He willed, He would send the wind strong and violent; it would seize the ships and turn them from their straight course, driving them to the right or to the left, abiqa, runaways, travelling on no road and towards no destination. He says this reading includes their destruction and suits the first part of the sentence, namely that if Allah willed He would still the wind and the ships would stop, or strengthen it and they would stray, run off and perish.",
            "bn": "ইবন কাসীর কিছু তাফসীরবিদের কাছ থেকে ভিন্ন এক ছবি তুলে আনেন। আল্লাহ চাইলে প্রচণ্ড, উদ্দাম বাতাস পাঠাতেন। সেই বাতাস জাহাজগুলোকে ধরে সোজা পথ থেকে সরিয়ে দিত, কখনো ডানে, কখনো বাঁয়ে ঠেলে নিত। জাহাজগুলো হয়ে যেত আবিকা, পলাতক: কোনো পথে চলছে না, কোনো গন্তব্যের দিকেও না। ইবন কাসীর বলেন, এই ব্যাখ্যার ভেতরেই ধ্বংস আছে, আর এটি বাক্যের প্রথম অংশের সঙ্গেও মানানসই। সেই অংশ হলো: আল্লাহ চাইলে বাতাস থামিয়ে দিতেন, তখন জাহাজ থেমে যেত। অথবা বাতাসকে প্রবল করতেন, তখন জাহাজ পথ হারাত, পালিয়ে যেত, ধ্বংস হতো।"
          },
          {
            "en": "The two pictures differ in the manner, not in the end. Al-Qurtubi's tempest sinks the ship; the reading Ibn Kathir reports drives it off its course until it is lost. Ibn Kathir does not set them against each other, and neither does this article. Both keep the frame of 42:33: the wind that carries a ship is not the sailor's to command, whether it fails, rages or blows true. What Ibn Kathir goes on to say about the wind sent in measure was taken up with that verse and is not repeated here.",
            "bn": "দুই ছবির পার্থক্য ধরনে, পরিণতিতে নয়। কুরতুবীর ঝড় জাহাজকে ডুবিয়ে দেয়। ইবন কাসীরের উদ্ধৃত ব্যাখ্যায় জাহাজ পথ থেকে ছিটকে যায়, শেষে হারিয়ে যায়। ইবন কাসীর এ দুটিকে পরস্পরের বিপক্ষে দাঁড় করান না, এই প্রবন্ধও করবে না। দুটিই ৪২:৩৩ আয়াতের কাঠামো ধরে রাখে: যে বাতাস জাহাজ বয়ে নেয়, তা নাবিকের হুকুমে চলে না। থেমে যাক, ক্ষেপে উঠুক বা ঠিকঠাক বইতে থাকুক, কোনোটাই নাবিকের ইচ্ছায় হয় না। প্রয়োজনমাফিক মেপে বাতাস পাঠানো নিয়ে ইবন কাসীরের পরের কথাগুলো সেই আয়াতের আলোচনায় এসেছে, এখানে আর ফিরিয়ে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Earned by Those Aboard",
          "bn": "আরোহীদের হাতের কামাই"
        },
        "p": [
          {
            "en": "Bima kasabu: for what they earned. Here the verb turns. The pronoun in yubiqhunna was feminine, the ships; kasabu is masculine plural, and every gloss consulted supplies the people. Qatada, in two chains in at-Tabari, says: by the sins of its people. Ibn Zayd says: He wrecks them for what their ashab, their owners, earned. At-Tabari and al-Baghawi say: for what their riders earned of sins, and at-Tabari adds, and the crimes they committed. He notes that the people of interpretation said the like here too.",
            "bn": "বিমা কাসাবু: তারা যা কামাই করেছে তার কারণে। এখানে এসে ক্রিয়ার রূপ বদলে যায়। ইউবিকহুন্না-র সর্বনাম ছিল স্ত্রীবাচক, অর্থাৎ জাহাজগুলো। কিন্তু কাসাবু পুরুষবাচক বহুবচন, আর যত ব্যাখ্যা দেখা হয়েছে, সবগুলোই এখানে মানুষকে বসিয়ে দেয়। তাবারীতে দুটি সনদে কাতাদা বলেন: এর লোকদের গুনাহের কারণে। ইবন যায়দ বলেন: এগুলোর আসহাব, অর্থাৎ মালিকেরা, যা কামাই করেছে তার কারণে তিনি এগুলো ধ্বংস করেন। তাবারী ও বাগাভী বলেন: আরোহীরা যে গুনাহ কামাই করেছে তার কারণে। তাবারী যোগ করেন, এবং যে অপরাধ তারা করেছে তার কারণে। তিনি জানান, ব্যাখ্যাকারেরা এখানেও এমনটাই বলেছেন।"
          },
          {
            "en": "Ibn Kathir gives the fullest form: by the sins of their people who are riding on them. The Muyassar and al-Qurtubi say the sins of their people; as-Sa'di, what their people earned. None of the texts consulted stops to explain the shift in grammar, and none proposes any earning here but sin. As they read it, the verse ties the vessel to the record of those it carries, while the power to act on that record stays with Him alone, under the same if He wills that governs the whole sentence.",
            "bn": "সবচেয়ে পূর্ণ রূপটি ইবন কাসীরের: জাহাজে চড়ে থাকা লোকদের গুনাহের কারণে। মুয়াসসার ও কুরতুবী বলেন, এর লোকদের গুনাহের কারণে। সা'দী বলেন, এর লোকেরা যা কামাই করেছে। ব্যাকরণের এই বাঁকবদল নিয়ে আলাদা করে কিছু বলতে কোনো ব্যাখ্যাই থামেনি। আর গুনাহ ছাড়া অন্য কোনো কামাইয়ের কথাও কেউ তোলেনি। তাঁদের পাঠে আয়াতটি জাহাজকে বেঁধে দেয় তার আরোহীদের আমলনামার সঙ্গে। তবে সেই আমলনামা ধরে কিছু করার ক্ষমতা একমাত্র তাঁরই, আর পুরো বাক্যের উপর ছায়া ফেলে আছে সেই একই শর্ত: তিনি যদি চান।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Sins or Many Passengers",
          "bn": "অনেক গুনাহ, নাকি অনেক মানুষ"
        },
        "p": [
          {
            "en": "Wa ya'fu 'an kathir: and He pardons much. Much of what? Here the commentators genuinely part ways. Most of the texts consulted read it as sins. At-Tabari: He overlooks many of your sins and does not punish for them, turning, notably, to address the listener directly. Al-Baghawi says many of their sins, and the Muyassar many sins, for which He does not punish. Ibn Kathir gives the reason the clause carries such weight: had He taken them to account for all their sins, He would destroy everyone who rides the sea.",
            "bn": "ওয়া ইয়া'ফু আন কাসীর: আর তিনি অনেক কিছুই মাফ করে দেন। অনেক কিছু মানে কী? এখানে তাফসীরকারদের পথ সত্যিই আলাদা হয়ে যায়। যত তাফসীর দেখা হয়েছে, তার বেশিরভাগ একে গুনাহ হিসেবে পড়ে। তাবারীর ভাষায়: তিনি তোমাদের অনেক গুনাহ উপেক্ষা করেন, সেগুলোর জন্য শাস্তি দেন না। লক্ষণীয়, এখানে তিনি সরাসরি পাঠককে সম্বোধন করেন। বাগাভী বলেন, তাদের অনেক গুনাহ। মুয়াসসার বলে, অনেক গুনাহ, যেগুলোর জন্য তিনি শাস্তি দেন না। ইবন কাসীর বলে দেন কথাটার ওজন কেন এত বেশি: তিনি যদি তাদের সব গুনাহের জন্য পাকড়াও করতেন, তবে সাগরে চড়া প্রত্যেককেই ধ্বংস করে দিতেন।"
          },
          {
            "en": "Al-Qurtubi records a second reading, which he cites from al-Mawardi: many of its people, whom He does not drown along with it. On this view the pardon falls on persons rather than on deeds; the ship may go down, yet many aboard are spared. He then gives a third view, under it is said: He passes over many sins, and so Allah saves them from destruction. This third view speaks of sins, as the first does, and of rescue, as the second does. Al-Qurtubi does not say which of the three he prefers.",
            "bn": "কুরতুবী দ্বিতীয় একটি ব্যাখ্যা উল্লেখ করেন, যা তিনি মাওয়ার্দী থেকে উদ্ধৃত করেন: জাহাজের অনেক লোক, যাদের তিনি জাহাজের সঙ্গে ডুবিয়ে দেন না। এই মতে মাফটা পড়ে মানুষের উপর, আমলের উপর নয়। জাহাজ ডুবে যেতে পারে, তবু আরোহীদের অনেকেই বেঁচে যায়। এরপর 'বলা হয়' বলে তিনি তৃতীয় একটি মত আনেন: তিনি অনেক গুনাহ ছেড়ে দেন, ফলে আল্লাহ তাদের ধ্বংস থেকে বাঁচিয়ে দেন। এই তৃতীয় মত প্রথমটির মতো গুনাহের কথা বলে, আবার দ্বিতীয়টির মতো উদ্ধারের কথাও বলে। তিনটির কোনটি তাঁর পছন্দ, কুরতুবী তা বলেন না।"
          },
          {
            "en": "None of the commentators consulted settles the matter, and this article will not either. Sins left unpunished, passengers left alive, or sins passed over so that passengers live: each is a pardon, and each leaves whoever is pardoned in debt. The same phrase closed 42:30, whatever affliction strikes you is for what your hands have earned, and He pardons much. The readings gathered on that verse have their own article and are not repeated here. In this verse the pardon stands beside a wreck that did not happen.",
            "bn": "যত তাফসীর দেখা হয়েছে, কোনোটিই বিষয়টির মীমাংসা করেনি, এই প্রবন্ধও করবে না। শাস্তি ছাড়াই ছেড়ে দেওয়া গুনাহ, বাঁচিয়ে রাখা যাত্রী, কিংবা গুনাহ ছেড়ে দেওয়ার ফলে বেঁচে যাওয়া মানুষ, প্রতিটিই মাফ। আর প্রতিটিই মাফ-পাওয়া মানুষকে ঋণী করে রাখে। ঠিক এই কথাটি দিয়েই ৪২:৩০ আয়াত শেষ হয়েছিল: তোমাদের উপর যে বিপদই আসে, তা তোমাদের হাতের কামাইয়ের কারণে, আর তিনি অনেক কিছুই মাফ করে দেন। সেই আয়াতের ব্যাখ্যাগুলো তার নিজস্ব প্রবন্ধে আছে, এখানে আর পুনরাবৃত্তি হলো না। এই আয়াতে মাফ দাঁড়িয়ে আছে এমন এক জাহাজডুবির পাশে, যা ঘটেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pardon Outside the Condition",
          "bn": "শর্তের বাইরে থাকা মাফ"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a problem of grammar raised by al-Qushayri. The widespread reading has wa ya'fu in the jussive, and that, al-Qushayri says, holds a difficulty. The sentence means: if He wills, He stills the wind so that the ships stay motionless, and destroys them for the sins of their people. To join ya'fu to this would make the meaning if He wills, He pardons, and that is not the meaning. The pardon is reported without the condition of His willing, so the verb is joined to the jussive in form only, not in meaning.",
            "bn": "কুরতুবী কুশাইরীর তোলা ব্যাকরণের একটি জটিলতা উদ্ধৃত করেন। প্রচলিত পাঠে 'ওয়া ইয়া'ফু' জযমযুক্ত, আর কুশাইরীর মতে এখানেই একটা সমস্যা। বাক্যের অর্থ হলো: তিনি চাইলে বাতাস থামিয়ে দেন, জাহাজগুলো স্থির হয়ে থাকে, আর লোকদের গুনাহের কারণে তিনি সেগুলো ধ্বংস করেন। এর সঙ্গে ইয়া'ফু জুড়ে দিলে মানে দাঁড়াবে: তিনি চাইলে মাফ করেন। অথচ অর্থ তা নয়। মাফের কথাটা এসেছে আল্লাহর ইচ্ছার শর্ত ছাড়াই, সরাসরি সংবাদ হিসেবে। তাই ক্রিয়াটি জযমযুক্ত ক্রিয়ার সঙ্গে জুড়েছে কেবল শব্দের রূপে, অর্থে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing There Is No Refuge",
          "bn": "পালানোর জায়গা নেই, এই জানা"
        },
        "p": [
          {
            "en": "The next verse carries the sentence on: and that those who dispute concerning Our signs may know that they have no place of escape (42:35). Al-Qurtubi, on that verse, gives the scene from the deck. When the deniers reach the middle of the sea and the winds close on them from every side, or the ships stand motionless, they know there is no refuge for them but Allah and no one to ward Him off if He means to destroy them, and so they make their worship sincere to Him. As-Suddi, in at-Tabari, glosses mahis as refuge.",
            "bn": "পরের আয়াত বাক্যটিকে আরও এগিয়ে নেয়: আর যাতে যারা আমার আয়াত নিয়ে বিতর্ক করে, তারা জেনে নেয় যে তাদের পালানোর কোনো জায়গা নেই (৪২:৩৫)। কুরতুবী সেই আয়াতের আলোচনায় জাহাজের পাটাতন থেকে দেখা দৃশ্যটা আঁকেন। অস্বীকারকারীরা যখন মাঝসাগরে পৌঁছায়, চারদিক থেকে বাতাস তাদের ঘিরে ধরে, কিংবা জাহাজ স্থির হয়ে দাঁড়িয়ে যায়, তখন তারা বুঝে যায়: আল্লাহ ছাড়া তাদের কোনো আশ্রয় নেই। তিনি ধ্বংস করতে চাইলে তাঁকে ঠেকানোর কেউ নেই। তখন তারা ইবাদতকে একান্ত তাঁরই জন্য খাঁটি করে নেয়। তাবারীতে সুদ্দী 'মাহীস' শব্দের অর্থ বলেন আশ্রয়।"
          },
          {
            "en": "The grammar runs on as well. At-Tabari reports that most readers of Medina recite wa ya'lamu, in the indicative, as a fresh start, and those of Kufa and Basra wa ya'lama, the form shown here; he judges both well known and close in meaning, so that whoever recites either is right. Al-Qurtubi names Nafi' and Ibn 'Amir for the first, and relays from Abu 'Ali and al-Mubarrad an analysis that ties this knowing to our pardon: there will be pardon from Him, and that they may know. The surah says plainly in 42:31, and again in 42:46, that besides Allah there is no protector to help.",
            "bn": "ব্যাকরণের ধারাও এখানে থামে না। তাবারী জানান, মদীনার অধিকাংশ কারী 'ওয়া ইয়া'লামু' পড়েন রফা দিয়ে, নতুন বাক্যের শুরু হিসেবে। কূফা ও বসরার কারীরা পড়েন 'ওয়া ইয়া'লামা', যা এখানে দেখানো রূপ। তাঁর রায়: দুটিই প্রসিদ্ধ পাঠ, অর্থও কাছাকাছি, যিনি যেটিই পড়ুন, ঠিক পড়েছেন। কুরতুবী প্রথম পাঠের পাঠক হিসেবে নাফি' ও ইবন আমিরের নাম বলেন। তিনি আবু আলী ও মুবাররাদের এক বিশ্লেষণও উদ্ধৃত করেন, যা এই জানাকে আমাদের আয়াতের মাফের সঙ্গে জুড়ে দেয়: তাঁর পক্ষ থেকে মাফ থাকবে, আর থাকবে এই যে তারা জেনে নেবে। সূরাটি ৪২:৩১ আয়াতে স্পষ্ট বলেছে, আবার ৪২:৪৬ আয়াতেও বলেছে: আল্লাহ ছাড়া সাহায্য করার মতো কোনো অভিভাবক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on the Drowned",
          "bn": "ডুবে যাওয়াদের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse states what Allah could do to ships, by His will, for what their people earned, and that He pardons much. It does not say which wreck was a punishment. It gives no licence to read any shipwreck, flood or disaster today as the punishment of those lost in it, to name the sins of the drowned, or to call any people punished. It licenses nothing against any living person or community. Those who perish are owed prayer, and those they leave behind are owed help, not a verdict.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি জানায়, আল্লাহ চাইলে জাহাজের লোকদের কামাইয়ের কারণে জাহাজগুলো নিয়ে কী করতে পারেন, আর জানায় যে তিনি অনেক কিছুই মাফ করে দেন। কোন জাহাজডুবি শাস্তি ছিল, তা আয়াত বলে না। আজকের কোনো জাহাজডুবি, বন্যা বা দুর্যোগকে তাতে প্রাণ হারানো মানুষদের শাস্তি বলে পড়ার, ডুবে যাওয়াদের গুনাহের নাম ধরে বলার, কিংবা কোনো জনগোষ্ঠীকে শাস্তিপ্রাপ্ত বলার অনুমতি এ আয়াত দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। যারা মারা যায়, তাদের প্রাপ্য দোয়া। যাদের তারা রেখে যায়, তাদের প্রাপ্য সাহায্য, রায় নয়।"
          },
          {
            "en": "None of the commentators consulted applies the verse to a known event, and none attaches a hadith to it, so no narration is quoted here. What they do attach is a reckoning. Had He taken people for all their sins, in Ibn Kathir's words, He would destroy everyone who rides the sea. If that is so, no one who comes safely to shore can claim to have earned it, and the verse's reckoning belongs to the reader's own account, not to anyone else's.",
            "bn": "যত তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটিকে কোনো নির্দিষ্ট ঘটনার উপর প্রয়োগ করেনি। কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো বর্ণনা উদ্ধৃত হয়নি। তারা যা যুক্ত করেছে, তা একটা হিসাব। ইবন কাসীরের ভাষায়, তিনি যদি মানুষকে তাদের সব গুনাহের জন্য পাকড়াও করতেন, তবে সাগরে চড়া প্রত্যেককেই ধ্বংস করে দিতেন। তা-ই যদি হয়, নিরাপদে কূলে পৌঁছানো কেউ দাবি করতে পারে না যে সে এটা অর্জন করেছে। আয়াতের এই হিসাব পাঠকের নিজের খাতার, অন্য কারও নয়।"
          },
          {
            "en": "Read inward, the verse is sobering and consoling at once. Every journey that ends safely was made with a record on board that was not settled against the traveller. Arrival is not proof of being in the right; it may be pardon, unannounced. As-Sa'di's word for Him in this place is forbearing. The fitting answer is the pair that 42:33 named, patience and gratitude, together with a return in repentance, before the pardon begins to feel like something owed.",
            "bn": "ভেতরের দিকে তাকিয়ে পড়লে আয়াতটি একই সঙ্গে ভাবায় আর সান্ত্বনা দেয়। যে সফর নিরাপদে শেষ হয়েছে, তাতে আমলনামাও সঙ্গে ছিল, শুধু তার দাবি মুসাফিরের বিরুদ্ধে তোলা হয়নি। পৌঁছে যাওয়া তাই নিজের সঠিক থাকার প্রমাণ নয়। হতে পারে তা ঘোষণা ছাড়াই পাওয়া মাফ। সা'দী এখানে আল্লাহর গুণ হিসেবে বলেছেন সহনশীলতার কথা। এর যোগ্য জবাব সেই জোড়া, যার কথা ৪২:৩৩ আয়াতে এসেছে: সবর আর শুকর। সঙ্গে চাই তওবা করে ফিরে আসা, মাফটাকে প্রাপ্য বলে মনে হতে শুরু করার আগেই।"
          }
        ]
      }
    ]
  },
  "42:35": {
    "sections": [
      {
        "h": {
          "en": "From Ships to Arguers",
          "bn": "জাহাজ থেকে তর্কে"
        },
        "p": [
          {
            "en": "Wa-ya'lama lladhina yujadiluna fi ayatina ma lahum min mahis: and that those who dispute concerning Our signs may know that for them there is no place of escape. That is the verse as it is recited in the text shown here; another established recitation opens it differently, and we come to both below. Its nine Arabic words follow the ships that run like mountains (42:32), lie still when the wind is held back (42:33), and could be wrecked or pardoned (42:34). The reflections on 42:33 and 42:34 stay with those scenes.",
            "bn": "ওয়া ইয়া'লামাল্লাযীনা ইয়ুজাদিলূনা ফী আয়াতিনা মা লাহুম মিম মাহীস: আর যাতে যারা আমার নিদর্শন নিয়ে বিতর্ক করে, তারা জেনে নেয় যে তাদের পালানোর কোনো জায়গা নেই। এখানে যে পাঠ দেখানো হয়েছে, অর্থটা সে অনুযায়ী। প্রতিষ্ঠিত আরেক পাঠে শুরুটা অন্যরকম, দুটির কথাই নিচে আসছে। আরবিতে নয়টি শব্দ। এর আগে গেছে পাহাড়ের মতো চলমান জাহাজ (৪২:৩২), বাতাস থামলে সেগুলোর স্থির হয়ে থাকা (৪২:৩৩), তারপর ধ্বংস বা মাফের কথা (৪২:৩৪)। ওই দৃশ্যগুলোর আলোচনা আছে ৪২:৩৩ ও ৪২:৩৪ আয়াতে।"
          },
          {
            "en": "What joins this verse to them is one word, and the link is our own observation. The ships are among His signs in 42:32. In 42:33 there are signs in them for everyone patient and grateful. Here the signs return as Our signs, and a different kind of person is standing in front of them. The sea, the wind and the hulls have not changed. One onlooker learns patience and thanks from them, and another finds something to argue with.",
            "bn": "আগের আয়াতগুলোর সঙ্গে এ আয়াতকে জোড়া দেয় একটি শব্দ: নিদর্শন। এটি আমাদের নিজেদের লক্ষ করা কথা। ৪২:৩২ আয়াতে জাহাজ তাঁর নিদর্শনের একটি। ৪২:৩৩ আয়াতে তাতে নিদর্শন আছে প্রত্যেক ধৈর্যশীল ও কৃতজ্ঞ মানুষের জন্য। এখানে শব্দটা ফিরে আসে 'আমার নিদর্শন' হয়ে, আর তার সামনে দাঁড়িয়ে থাকে অন্য ধরনের মানুষ। সাগর, বাতাস, জাহাজ সবই আগের মতো। একজন তা দেখে সবর আর শোকর শেখে, আরেকজন খুঁজে পায় তর্কের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Signs, and Whose Quarrel",
          "bn": "কোন নিদর্শন, কাদের ঝগড়া"
        },
        "p": [
          {
            "en": "At-Tabari reads the disputers as those of the idolaters who quarrelled with Allah's Messenger Muhammad ﷺ over His signs, His lessons and His proofs of His oneness. Al-Qurtubi says simply: the disbelievers. Al-Baghawi says: those who deny the Qur'an. So the word ayat is heard in two ways. At-Tabari, al-Muyassar and Tantawi speak of signs that point to Allah's unity, and Tantawi adds His power. Al-Baghawi hears the Book itself. Arabic uses the same word for a sign and for a verse, and none of these commentaries argues against the other.",
            "bn": "তাবারীর মতে এই বিতর্ককারীরা মুশরিকদের সেই লোকেরা, যারা আল্লাহর রাসূল মুহাম্মাদ ﷺ-এর সঙ্গে ঝগড়া করত আল্লাহর নিদর্শন, তাঁর দেওয়া শিক্ষা আর তাঁর একত্বের প্রমাণ নিয়ে। কুরতুবী শুধু বলেন, কাফিররা। বাগাভী বলেন, যারা কুরআনকে মিথ্যা বলে। ফলে 'আয়াত' শব্দটি দুভাবে শোনা যায়। তাবারী, মুয়াসসার ও তানতাবী বলেন আল্লাহর একত্ব দেখিয়ে দেওয়া নিদর্শনের কথা, তানতাবী সঙ্গে যোগ করেন তাঁর ক্ষমতা। বাগাভী শোনেন খোদ কিতাবের কথা। আরবিতে নিদর্শন আর কুরআনের আয়াত, দুটির জন্যই এক শব্দ। এসব তাফসীরের কোনোটি অন্যটির বিরুদ্ধে যুক্তি দেয় না।"
          },
          {
            "en": "How they argue matters as much as who they are. Al-Muyassar adds to the verse's own words bi-l-batil, with falsehood. As-Sa'di names the aim: to cancel the signs by means of their falsehood. Tantawi says they have no escape because they argued with falsehood in order to refute the truth, and his phrase is nearly the wording of 18:56 and 40:5. In all three glosses the tool is falsehood, and in the last two the arguing also has a target: it sets out to bring down what is true.",
            "bn": "তারা কারা, এর মতোই জরুরি প্রশ্ন, তারা তর্কটা করে কীভাবে। মুয়াসসার আয়াতের কথার সঙ্গে যোগ করে 'বিল বাতিল', অর্থাৎ মিথ্যা দিয়ে। সা'দী লক্ষ্যটা বলে দেন: নিজেদের মিথ্যা দিয়ে নিদর্শনগুলোকে বাতিল করে দেওয়া। তানতাবী বলেন, তাদের পালানোর পথ নেই, কারণ তারা মিথ্যা দিয়ে তর্ক করেছে সত্যকে খণ্ডন করতে। তাঁর এ কথা ১৮:৫৬ ও ৪০:৫ আয়াতের শব্দের খুব কাছাকাছি। তিনটি ব্যাখ্যাতেই হাতিয়ার হলো মিথ্যা। শেষ দুটিতে তর্কের একটা নিশানাও আছে: যা সত্য, তাকে ধসিয়ে দেওয়া।"
          },
          {
            "en": "By our own count, people dispute about the signs of Allah, in this wording, in five verses. Four are in Surah Ghafir: 40:4, 40:35, 40:56 and 40:69. The reflections on 40:35 and 40:56 look at what those verses add, an argument with no authority behind it and a pride that will not reach its goal. This is the fifth, and only here does it say Our signs. It gives no motive and describes no method. It says only where the arguing ends.",
            "bn": "আমাদের নিজেদের গণনায়, আল্লাহর নিদর্শন নিয়ে বিতর্ক করার কথা এই শব্দে এসেছে পাঁচটি আয়াতে। চারটি সূরা গাফিরে: ৪০:৪, ৪০:৩৫, ৪০:৫৬ ও ৪০:৬৯। ওই আয়াতগুলো বাড়তি যা বলে, তা আছে ৪০:৩৫ ও ৪০:৫৬ আয়াতের আলোচনায়: এমন তর্ক যার পেছনে কোনো দলিল নেই, আর এমন অহংকার যা লক্ষ্যে পৌঁছাবে না। পঞ্চমটি এই আয়াত, আর শুধু এখানেই বলা হয়েছে 'আমার নিদর্শন'। কেন তারা তর্ক করে বা কীভাবে করে, আয়াত তা বলে না। বলে শুধু তর্কের শেষ কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel, Two Openings",
          "bn": "এক হরকতে দুই শুরু"
        },
        "p": [
          {
            "en": "The first verb is recited in two ways. Al-Qurtubi says Nafi' and Ibn 'Amir read wa-ya'lamu, ending in u, and the rest read wa-ya'lama, ending in a. At-Tabari sorts the readings by region: most readers of Medina recite the u, and the readers of Kufa and Basra the a. Al-Baghawi gives the u to the people of Medina and of Syria, and the a to the others. The consonants are the same. One short vowel decides how the verse is tied to what came before it.",
            "bn": "প্রথম ক্রিয়াটি পড়া হয় দুভাবে। কুরতুবী বলেন, নাফি' ও ইবন আমির পড়েন ওয়া ইয়া'লামু, শেষে পেশ দিয়ে। বাকিরা পড়েন ওয়া ইয়া'লামা, শেষে যবর দিয়ে। তাবারী পাঠ দুটিকে ভাগ করেন অঞ্চল ধরে: মদীনার অধিকাংশ কারী পড়েন পেশ, কূফা ও বসরার কারীরা পড়েন যবর। বাগাভীর হিসাবে পেশ মদীনা ও শামের লোকদের পাঠ, যবর অন্যদের। অক্ষরগুলো একই। ছোট একটি হরকতই ঠিক করে দেয়, আয়াতটি আগের কথার সঙ্গে কীভাবে বাঁধা।"
          },
          {
            "en": "With the u, the sentence makes a fresh start: and those who dispute know that they have no escape. At-Tabari, al-Baghawi and al-Qurtubi all compare 9:15, where a run of promised results is finished and then, newly begun, comes: and Allah turns in forgiveness to whom He wills. Al-Qurtubi adds an everyday example, if you come to me I will come to you, and 'Abdullah is setting off. He also allows a second account: a subject has been left unspoken before the verb, and the verb says something about it.",
            "bn": "পেশ দিয়ে পড়লে বাক্যটি নতুন করে শুরু হয়: আর যারা বিতর্ক করে, তারা জানে যে তাদের পালানোর পথ নেই। তাবারী, বাগাভী ও কুরতুবী তিনজনই মিলিয়ে দেখান ৯:১৫ আয়াতের সঙ্গে। সেখানে প্রতিশ্রুত ফলগুলোর কথা শেষ হয়, তারপর নতুন করে শুরু হয়: আর আল্লাহ যাকে ইচ্ছা তার তওবা কবুল করেন। কুরতুবী রোজকার কথার একটা উদাহরণও দেন: তুমি আমার কাছে এলে আমি তোমার কাছে যাব, আর আবদুল্লাহ রওনা হচ্ছে। আরেকটি ব্যাখ্যাও তিনি রাখেন: ক্রিয়ার আগে একটি কর্তা না-বলা রয়ে গেছে, আর ক্রিয়াটি তার সম্পর্কেই কিছু জানাচ্ছে।"
          },
          {
            "en": "At-Tabari closes the question without choosing. These are two well-known readings and two familiar usages, he says, close to each other in meaning, and whoever recites either is right. A reader who has learned the verse with the a can therefore hear the other in a different mosque and know that it too is the Qur'an. The difference is in how the knowledge is joined to the scene at sea. That there is no escape is the same in both.",
            "bn": "তাবারী কোনোটিকে বেছে না নিয়েই আলোচনা শেষ করেন। তিনি বলেন, দুটিই প্রসিদ্ধ পাঠ, দুটিই পরিচিত ব্যবহার, অর্থেও কাছাকাছি। যিনি যেটিই পড়ুন, ঠিক পড়েছেন। কাজেই যিনি একভাবে আয়াতটি শিখেছেন, অন্য মসজিদে আরেকভাবে শুনলে তিনি জানবেন, সেটিও কুরআন। পার্থক্য এইটুকু যে জানার কথাটা সাগরের দৃশ্যের সঙ্গে কীভাবে জুড়ছে। পালানোর পথ যে নেই, দুই পাঠেই তা এক।"
          }
        ]
      },
      {
        "h": {
          "en": "What Gives the Verb Its A",
          "bn": "যবরটা এল কোথা থেকে"
        },
        "p": [
          {
            "en": "The a needs explaining, because the verbs before it, He stills, He wrecks, He pardons, stand in the clipped form that follows if. One answer is sarf, a turning away. At-Tabari, al-Baghawi and al-Qurtubi all use the word. Al-Baghawi and al-Qurtubi say the verb was turned from the clipped form to the a for lightness, since a string of clipped verbs is disliked, and al-Qurtubi traces this sense to al-Farra'. All three point to the same ending in 3:142, whose reflection says more about sarf.",
            "bn": "যবরের ব্যাখ্যা লাগে। কারণ আগের ক্রিয়াগুলো, তিনি থামিয়ে দেন, তিনি ধ্বংস করেন, তিনি মাফ করেন, সবই আছে 'যদি'র পরে আসা জযমের রূপে। এক উত্তর হলো সারফ, অর্থাৎ ঘুরিয়ে দেওয়া। তাবারী, বাগাভী ও কুরতুবী তিনজনই শব্দটি ব্যবহার করেন। বাগাভী ও কুরতুবী বলেন, পরপর অনেক জযম ভালো শোনায় না, তাই উচ্চারণ হালকা করতে ক্রিয়াটিকে জযম থেকে যবরে ঘোরানো হয়েছে। কুরতুবীর মতে ফাররার কথার অর্থও এ-ই। তিনজনই ৩:১৪২ আয়াতে একই যবর দেখান। সারফ নিয়ে আরও কথা আছে সে আয়াতের আলোচনায়।"
          },
          {
            "en": "Others look for a hidden word, an, that. Al-Qurtubi relays this from az-Zajjaj, who explains it by the clipped verb that comes before. Abu 'Ali and al-Mubarrad, also in al-Qurtubi, treat what comes first as if it were a noun, so that the sense becomes: there will be pardon from Him, and their knowing. On that account the knowing of the disputers stands right beside the pardon that closes 42:34, as a second thing that comes to pass.",
            "bn": "অন্যরা খোঁজেন লুকানো একটি শব্দ: আন, মানে 'যে'। কুরতুবী এ মত আনেন যাজ্জাজ থেকে। যাজ্জাজ কারণ দেখান, এর আগে জযমওয়ালা ক্রিয়া আছে। কুরতুবীতেই আবু আলী ও মুবাররাদের কথা আছে। তাঁরা আগের অংশটিকে বিশেষ্যের মতো ধরেন। তখন অর্থ দাঁড়ায়: তাঁর পক্ষ থেকে থাকবে মাফ, আর থাকবে তাদের জেনে নেওয়া। এভাবে ৪২:৩৪ আয়াতের শেষে যে মাফের কথা, বিতর্ককারীদের জানাটা দাঁড়ায় ঠিক তার পাশে, ঘটার মতো দ্বিতীয় একটি বিষয় হয়ে।"
          },
          {
            "en": "A third explanation supplies a whole reason that was left unsaid. In the published English of al-Jalalayn it reads: \"He drowns them in order to exact vengeance against them and so that they may know\". The drowning there is the one 42:34 only supposes, not a wreck anyone can point to. Tantawi words it more widely: He did what He did to take retribution on the wrongdoers, and so that those who dispute may know. So this knowing is seated beside pardon, or beside retribution, or simply after a run of verbs. The accounts differ, and we set them side by side without choosing.",
            "bn": "তৃতীয় ব্যাখ্যায় না-বলা একটা পুরো কারণ বসিয়ে দেওয়া হয়। জালালাইনের প্রকাশিত ইংরেজি অনুবাদে কথাটা এমন: তিনি তাদের ডুবিয়ে দেন তাদের থেকে প্রতিশোধ নিতে, আর যাতে তারা জেনে নেয়। এখানে সেই ডোবার কথা, ৪২:৩৪ আয়াত যা কেবল 'যদি' দিয়ে বলেছে; আঙুল তুলে দেখানো যায় এমন কোনো জাহাজডুবি নয়। তানতাবী বলেন আরও ব্যাপক ভাষায়: তিনি যা করেছেন তা করেছেন জালিমদের থেকে প্রতিশোধ নিতে, আর যাতে বিতর্ককারীরা জেনে নেয়। অর্থাৎ এই জানাকে কেউ বসান মাফের পাশে, কেউ প্রতিশোধের পাশে, কেউ কেবল একসারি ক্রিয়ার পরে। ব্যাখ্যাগুলো আলাদা। আমরা সেগুলো পাশাপাশি রাখছি, বেছে নিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on a Mortal Man",
          "bn": "মরণশীল মানুষে ভর"
        },
        "p": [
          {
            "en": "For that a, at-Tabari and al-Qurtubi call an-Nabigha as a witness: fa-in yahlik Abu Qabusa yahlik rabi'u n-nasi wa-sh-shahru l-haram, \"If Abu Qabus perishes, there perish the people's springtime and the sacred month\" (our translation). In the next line, after two clipped verbs, comes a verb of holding that ends in a: what is left to hold is the tail of a life pictured as a camel with no hump on its back. The books quote it for the vowel. What it pictures is our own remark: people whose whole springtime hung on one man, and he could die. A shelter that can die is no escape.",
            "bn": "এই যবরের পক্ষে তাবারী ও কুরতুবী সাক্ষী মানেন কবি নাবিগাকে: ফা ইন ইয়াহলিক আবূ কাবূসা ইয়াহলিক রাবীউন নাসি ওয়াশ শাহরুল হারাম, \"আবু কাবুস যদি মারা যান, তবে শেষ হয়ে যাবে মানুষের বসন্ত আর সম্মানিত মাস\" (আমাদের অনুবাদ)। পরের পঙ্‌ক্তিতে জযমওয়ালা দুটি ক্রিয়ার পর আসে আঁকড়ে ধরার ক্রিয়া, শেষে যবর নিয়ে। তখন আঁকড়ে ধরার মতো বাকি থাকে এমন এক জীবনের লেজ, যা যেন পিঠে কুঁজ নেই এমন এক উট। কিতাবগুলো পঙ্‌ক্তিটি এনেছে হরকতের জন্য। ছবিটা নিয়ে কথাটুকু আমাদের নিজেদের: কিছু মানুষের গোটা বসন্ত ঝুলে ছিল একজন মানুষের ওপর, আর তিনিও মরণশীল। যে আশ্রয় নিজেই মরে যেতে পারে, তা পালানোর জায়গা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Does It Dawn on Them?",
          "bn": "কখন টের পায় তারা"
        },
        "p": [
          {
            "en": "When do they come to know it? Al-Qurtubi places the moment at sea, with the winds closing in or the ships standing still, and the reflection on 42:34 gives his scene. Al-Baghawi places it far later: when they come to Allah after being raised, they know that they have nowhere to flee from His punishment. On the first reading they learn it on a deck, in this life, with the shore perhaps still ahead. On the second they learn it when every voyage is over.",
            "bn": "কথাটা তারা জানতে পারে কখন? কুরতুবী মুহূর্তটাকে রাখেন সাগরে, যখন বাতাস চারদিক থেকে চেপে আসে বা জাহাজ থেমে থাকে। তাঁর আঁকা দৃশ্যটি আছে ৪২:৩৪ আয়াতের আলোচনায়। বাগাভী রাখেন অনেক পরে: পুনরুত্থানের পর আল্লাহর কাছে পৌঁছে তারা জানে, তাঁর আযাব থেকে পালানোর কোনো জায়গা তাদের নেই। প্রথম ব্যাখ্যায় তারা জানছে জাহাজের পাটাতনে, এই জীবনেই, হয়তো তীর তখনো সামনে। দ্বিতীয় ব্যাখ্যায় জানছে তখন, যখন সব সফর শেষ।"
          },
          {
            "en": "Others fix no hour. At-Tabari and al-Muyassar tie the words to an event: there is no escape for them from Allah's punishment when He punishes them for their sins and their disbelief in Him. As-Sa'di speaks as if it had already arrived: no rescuer will save them from the penalty that has come down on them. We set these side by side and do not choose. As we read them, what al-Qurtubi and al-Baghawi share is that the knowledge comes together with the thing itself, when arguing has stopped being of any use.",
            "bn": "অন্যরা কোনো সময় বেঁধে দেন না। তাবারী ও মুয়াসসার কথাটা জোড়েন একটি ঘটনার সঙ্গে: আল্লাহ যখন তাদের গুনাহ ও কুফরের জন্য শাস্তি দেন, তখন সে শাস্তি থেকে তাদের পালানোর পথ নেই। সা'দীর কথায় শাস্তি যেন এসেই গেছে: যে শাস্তি তাদের ওপর নেমেছে, তা থেকে কোনো উদ্ধারকারী তাদের উদ্ধার করবে না। আমরা মতগুলো পাশাপাশি রাখছি, বেছে নিচ্ছি না। আমাদের পাঠে কুরতুবী ও বাগাভীর কথায় একটা মিল আছে: জানাটা আসে ঘটনার সঙ্গে সঙ্গেই, যখন তর্ক আর কোনো কাজে লাগে না।"
          },
          {
            "en": "The last four Arabic words here, ma lahum min mahis, also close 41:48. There the partners people used to call upon have vanished from them, on the Day when Allah calls out to them in 41:47, and they become certain that they have no escape. That verse speaks of people who had leaned on something. Ours speaks of people who argued. Reading the two together is our own step, but the surahs, one after the other, bring both to the same four words.",
            "bn": "এ আয়াতের শেষ চারটি আরবি শব্দ, মা লাহুম মিম মাহীস, ৪১:৪৮ আয়াতেরও শেষ কথা। সেখানে ৪১:৪৭ আয়াতের সেই দিনের কথা, যেদিন আল্লাহ তাদের ডাক দেবেন। মানুষ যেসব শরিককে ডাকত, তারা উধাও হয়ে যায়, আর মানুষ নিশ্চিত বুঝে নেয় যে তাদের পালানোর পথ নেই। ওই আয়াত এমন মানুষের কথা বলে, যারা কিছু একটার ওপর ভর দিয়ে ছিল। আমাদের আয়াত বলে তাদের কথা, যারা তর্ক করেছিল। দুটিকে মিলিয়ে পড়াটা আমাদের নিজেদের, তবে পরপর দুই সূরা দুই দলকেই এনে দাঁড় করায় একই চারটি শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Room to Swerve",
          "bn": "পাশ কাটানোর জায়গা নেই"
        },
        "p": [
          {
            "en": "What is a mahis? As-Suddi, in at-Tabari and al-Qurtubi, says a refuge. Qutrub, in al-Qurtubi, says a flight and a place to run to. Tantawi says a way to flee and be saved from the punishment, and Ibn Kathir says they have no way to turn aside from Our might and retribution, because they are overpowered by Our power. As-Sa'di puts a person in the word's place: no rescuer. Some name the act of running and some the shelter at the end of it, and the verse denies them all.",
            "bn": "মাহীস কী? সুদ্দী বলেন আশ্রয়, তাঁর কথা আছে তাবারী ও কুরতুবীতে। কুরতুবীতে কুতরুবের কথা: পালানো, আর পালিয়ে যাওয়ার জায়গা। তানতাবী বলেন, শাস্তি থেকে পালিয়ে বাঁচার পথ। ইবন কাসীর বলেন, আমার পরাক্রম ও প্রতিশোধ থেকে সরে যাওয়ার কোনো উপায় তাদের নেই, কারণ তারা আমার ক্ষমতার কাছে পরাভূত। সা'দী শব্দটির জায়গায় একজন মানুষকে বসান: কোনো উদ্ধারকারী নেই। কেউ বলেন দৌড়ে পালানোর কথা, কেউ বলেন দৌড়ের শেষে আশ্রয়ের কথা। আয়াত সবকটিই নাকচ করে।"
          },
          {
            "en": "Al-Qurtubi takes the word back to Arab speech. They said hasa of a camel when it threw its rider, and they said that a man yahisu 'ani l-haqq, swerves away from the truth. The second usage sits strikingly close to this verse, though the remark is ours and not his. These people swerved when the signs were shown to them, and when they look for room to swerve once more, there is none. The reflection on 50:36 follows the word through its five places in the Qur'an.",
            "bn": "কুরতুবী শব্দটিকে নিয়ে যান আরবদের মুখের ভাষায়। উট আরোহীকে ফেলে দিলে তারা বলত 'হাসা'। আবার কেউ সত্য থেকে সরে গেলে বলত, সে 'ইয়াহীসু আনিল হাক্ক'। দ্বিতীয় ব্যবহারটি এ আয়াতের আশ্চর্য রকম কাছে, যদিও এ কথা আমাদের, তাঁর নয়। নিদর্শন দেখানোর সময় এরা পাশ কাটিয়ে গিয়েছিল। এবার আবার পাশ কাটানোর জায়গা খুঁজতে গিয়ে দেখে, জায়গা নেই। কুরআনের পাঁচ জায়গায় শব্দটি কীভাবে এসেছে, তা আছে ৫০:৩৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Knowledge, in Time",
          "bn": "একই জানা, সময় থাকতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's sentence about the sea has an exception in it: they know that there is no refuge for them except Allah. So the knowledge that shuts every other door leaves one open. The Qur'an shows people who reached it in time. In 9:118 three Companions (RA), with the wide earth grown narrow around them, were certain that there is no refuge from Allah except with Him, and He turned to them in mercy. The reflection on that verse tells their story. Setting it beside ours is our own reading.",
            "bn": "সাগর নিয়ে কুরতুবীর বাক্যে একটা ব্যতিক্রম আছে: তারা জানে, আল্লাহ ছাড়া তাদের কোনো আশ্রয় নেই। মানে যে জানা বাকি সব দরজা বন্ধ করে, সেটিই একটা দরজা খোলা রাখে। সময় থাকতেই এ কথা জেনেছেন, এমন মানুষও কুরআনে আছেন। ৯:১১৮ আয়াতে তিনজন সাহাবী (রাঃ), প্রশস্ত পৃথিবী যাঁদের জন্য সংকীর্ণ হয়ে এসেছিল, নিশ্চিত জেনেছিলেন যে আল্লাহর কাছ থেকে বাঁচার আশ্রয় তাঁর কাছে ছাড়া আর কোথাও নেই। আর তিনি দয়া করে তাঁদের দিকে ফিরলেন। তাঁদের ঘটনা আছে সে আয়াতের আলোচনায়। আয়াত দুটিকে পাশাপাশি রাখা আমাদের নিজেদের পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Word Against Asking",
          "bn": "প্রশ্ন করায় দোষ নেই"
        },
        "p": [
          {
            "en": "A limit must be stated plainly. The verse speaks of people who fought Allah's signs, and the commentaries describe those who denied them, at-Tabari the idolaters who quarrelled with the Messenger ﷺ. It licenses nothing against any living person or community: no contempt, no threat, no harm. Nobody may point it at a neighbour who doubts, a student who asks or a Muslim who disagrees, and nobody may call a person lost at sea, or in any other disaster, an arguer who was caught. Who has no escape is for Allah alone to say.",
            "bn": "একটা সীমা স্পষ্ট করে বলা দরকার। আয়াতটি তাদের কথা বলে যারা আল্লাহর নিদর্শনের বিরুদ্ধে লড়েছিল, আর তাফসীরগুলো বলে অস্বীকারকারীদের কথা, তাবারী বলেন রাসূল ﷺ-এর সঙ্গে ঝগড়া করা মুশরিকদের কথা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না: অবজ্ঞা নয়, হুমকি নয়, ক্ষতি নয়। যে প্রতিবেশী সন্দেহে আছেন, যে ছাত্র প্রশ্ন করে, যে মুসলিম ভিন্নমত রাখেন, কারও দিকে এ আয়াত তাক করা যাবে না। সাগরে বা অন্য কোনো দুর্যোগে হারিয়ে যাওয়া কাউকে ধরা-পড়া তর্ককারীও বলা যাবে না। কার পালানোর পথ নেই, তা বলার অধিকার শুধু আল্লাহর।"
          },
          {
            "en": "Nor is all arguing blamed. The same verb is a command in 16:125, where the Prophet ﷺ is told to argue with people in the way that is best, and 29:46 asks the same manner of believers. What the commentaries describe here is falsehood used to cancel a sign. None of those read here attaches a hadith to this verse or gives an occasion for it, so none is quoted. The next time a reminder stings and a clever reply is ready, wait a moment before using it. Ask whether the reminder is true.",
            "bn": "সব তর্কও দোষের নয়। ১৬:১২৫ আয়াতে এই একই ক্রিয়া এসেছে আদেশ হয়ে। সেখানে নবী ﷺ-কে বলা হয়েছে, আপনি মানুষের সঙ্গে বিতর্ক করুন সবচেয়ে সুন্দর পন্থায়। ২৯:৪৬ আয়াতে মুমিনদের কাছেও একই আচরণ চাওয়া হয়েছে। তাফসীরগুলো এখানে যার কথা বলে, তা হলো নিদর্শনকে বাতিল করতে মিথ্যার ব্যবহার। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস বা নাযিলের উপলক্ষ আনেনি, তাই কোনো হাদীস উদ্ধৃত হলো না। এরপর কোনো উপদেশ গায়ে লাগলে আর মুখে চটপট একটা জবাব এসে গেলে একটু থামুন। আগে নিজেকে জিজ্ঞেস করুন, কথাটা কি সত্য?"
          }
        ]
      }
    ]
  },
  "42:36-38": {
    "sections": [
      {
        "h": {
          "en": "Riches That Run Out",
          "bn": "যে সম্পদ ফুরিয়ে যায়"
        },
        "p": [
          {
            "en": "Fa-ma utitum min shay'in fa-mata'u al-hayati al-dunya: whatever thing you have been given is the enjoyment of the life of this world. At-Tabari fills in the thing as the furnishings of this world, wealth and sons, used in this life, not part of the Hereafter and of no benefit at your return. The Muyassar adds that it soon passes. As-Sa'di widens the list to kingship and leadership, wealth and children, health and bodily well-being, and calls it a pleasure spoiled by bitterness and cut off.",
            "bn": "ফামা উতীতুম মিন শাইয়িন ফামাতাউল হায়াতিদ দুনইয়া: তোমাদের যা কিছু দেওয়া হয়েছে, তা দুনিয়ার জীবনের ভোগের সামগ্রী। তাবারীর ব্যাখ্যায় এই 'যা কিছু' হলো দুনিয়ার সাজসরঞ্জাম, মানে ধনসম্পদ আর ছেলেসন্তান। এগুলো এ জীবনেই ভোগ করার জিনিস, আখিরাতের অংশ নয়, ফিরে যাওয়ার দিনে কাজেও আসবে না। মুয়াসসার যোগ করে, এসব খুব তাড়াতাড়ি চলে যায়। সা'দী তালিকাটা আরও লম্বা করেন: রাজত্ব আর নেতৃত্ব, ধনসম্পদ আর সন্তান, সুস্থতা আর শরীরের নিরাপত্তা। তাঁর ভাষায় এ এমন স্বাদ, যাতে তিক্ততা মেশানো, আর যা মাঝপথে ছিঁড়ে যায়।"
          },
          {
            "en": "Al-Qurtubi reads the thing as wealth and ease in this world: an enjoyment of a few days that end and go, so no one should boast of it. He takes the address to be to the idolaters, where at-Tabari's gloss speaks to people at large. Al-Baghawi finds shared ground: for believer and disbeliever alike, the world is a small enjoyment both of them use. Only when they reach the Hereafter does the difference appear, and what is with Allah turns out better for the believer.",
            "bn": "কুরতুবী এখানে বোঝেন দুনিয়ার ধনদৌলত আর সচ্ছলতা। অল্প কয়েক দিনের ভোগ, যা শেষ হয়ে চলে যায়, তাই এ নিয়ে গর্ব করা কারও সাজে না। তাঁর মতে সম্বোধনটা মুশরিকদের প্রতি, অথচ তাবারীর ব্যাখ্যায় কথাটা সব মানুষের উদ্দেশে। বাগাভী এখানে দুজনকে এক কাতারে দাঁড় করান: মুমিন হোক বা কাফির, দুনিয়া দুজনের জন্যই সামান্য ভোগ, দুজনেই তা ভোগ করে। তফাতটা ধরা পড়ে আখিরাতে পৌঁছে, যখন দেখা যায় আল্লাহর কাছে যা আছে, তা মুমিনের জন্য উত্তম।"
          },
          {
            "en": "Wa ma 'inda Allahi khayrun wa abqa: and what is with Allah is better and more lasting. At-Tabari gives the reason for both words. What you were given in this world runs out, while the bliss in His gardens for the people of His obedience remains and does not run out. As-Sa'di calls it better with a betterness that admits no comparison, and more lasting because nothing spoils or clouds it and no one is moved out of it. Ibn Kathir's instruction: do not put the passing ahead of the lasting.",
            "bn": "ওয়ামা ইনদাল্লাহি খাইরুঁ ওয়া আবকা: আর আল্লাহর কাছে যা আছে, তা উত্তম ও অধিক স্থায়ী। দুটো শব্দেরই কারণ দেখান তাবারী। দুনিয়ায় আপনাকে যা দেওয়া হয়েছে, তা একদিন ফুরাবে। কিন্তু আনুগত্যকারীদের জন্য তাঁর জান্নাতে যে নিয়ামত, তা থেকে যাবে, কখনো ফুরাবে না। সা'দী বলেন, এ উত্তম এমনভাবে যে দুইয়ের মধ্যে তুলনাই চলে না। আর অধিক স্থায়ী এজন্য যে, সেখানে কোনো কিছু স্বাদ নষ্ট করে না, মন ঘোলা করে না, কাউকে সেখান থেকে সরেও যেতে হয় না। ইবন কাসীরের নির্দেশ: যা চলে যাবে, তাকে যা থাকবে তার আগে রাখবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trust Heading the List",
          "bn": "তালিকার মাথায় তাওয়াক্কুল"
        },
        "p": [
          {
            "en": "Then comes the condition: li-lladhina amanu wa 'ala rabbihim yatawakkalun, for those who believe and rely upon their Lord. At-Tabari spells the reliance out: they rely on Him in their affairs, depend on Him in their means and trust in Him. Ibn Kathir glosses those who believe as those who were patient in giving up the pleasures of this world, and their reliance as the means by which He helps them stay patient in doing the obligations and leaving the forbidden.",
            "bn": "এরপর শর্ত: লিল্লাযীনা আমানূ ওয়া আলা রব্বিহিম ইয়াতাওয়াক্কালূন, তাদের জন্য যারা ঈমান এনেছে এবং নিজেদের রবের উপর ভরসা করে। তাবারী এই ভরসাকে খুলে বলেন। তারা নিজেদের সব কাজে তাঁর উপর নির্ভর করে, উপায়-উপকরণের বেলায় তাঁরই দিকে তাকায়, আর আস্থা রাখে তাঁর উপর। ইবন কাসীরের মতে ঈমানদার মানে যারা দুনিয়ার ভোগ ছেড়ে দিতে সবর করেছে। আর তাদের তাওয়াক্কুল সেই অবলম্বন, যার মাধ্যমে আল্লাহ তাদের সাহায্য করেন ফরজ পালনে আর হারাম বর্জনে অবিচল থাকতে।"
          },
          {
            "en": "As-Sa'di says these people joined sound faith to reliance, which he calls the instrument of every deed; any deed without it is incomplete. He defines it as the heart's dependence on Allah for bringing what the servant loves and averting what he dislikes, with confidence in Him. The list that follows hangs on the same preposition. Al-Qurtubi parses the alladhina of the next verse as joined to li-lladhina amanu, and at-Tabari opens 42:37 with the same link: what is with Allah is for those who believe, and for those who avoid.",
            "bn": "সা'দী বলেন, এরা দুটো জিনিস একসাথে ধরেছে। একটা খাঁটি ঈমান। আরেকটা তাওয়াক্কুল, যাকে তিনি বলেন প্রতিটি আমলের হাতিয়ার। যে আমলের সাথে তাওয়াক্কুল নেই, তা অসম্পূর্ণ। তাঁর সংজ্ঞায় তাওয়াক্কুল হলো, বান্দা যা ভালোবাসে তা পেতে আর যা অপছন্দ করে তা ঠেকাতে অন্তর দিয়ে আল্লাহর উপর নির্ভর করা, তাঁর প্রতি পূর্ণ আস্থা নিয়ে। পরের পুরো তালিকাটা ঝুলে আছে আরবির এই 'লি', অর্থাৎ 'জন্য'-এর উপর। কুরতুবী পরের আয়াতের 'আল্লাযীনা'-কে 'লিল্লাযীনা আমানূ'-র সাথে যুক্ত ধরেন। তাবারীও ৪২:৩৭ শুরু করেন একই যোগসূত্রে: আল্লাহর কাছে যা আছে, তা ঈমানদারদের জন্য, আর যারা বেঁচে চলে তাদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports of Abu Bakr's Spending",
          "bn": "আবু বকরের দানের বর্ণনা"
        },
        "p": [
          {
            "en": "Of the commentaries fetched here, only al-Qurtubi gives occasions of revelation, as reports. On 42:36 he writes that it came down about Abu Bakr al-Siddiq (RA) when he spent all his wealth in obedience to Allah and people blamed him, adding that the hadith says he spent eighty thousand, without naming its source. On 42:37 he gives two views introduced with it is said: that it came down about 'Umar (RA) when he was insulted in Makkah, or about Abu Bakr (RA) when he was blamed for spending everything and when he was insulted and stayed forbearing.",
            "bn": "এখানে আনা তাফসীরগুলোর মধ্যে নাযিলের প্রেক্ষাপট দেন শুধু কুরতুবী, তাও বর্ণনা হিসেবে। ৪২:৩৬ সম্পর্কে তিনি লেখেন, এটি নাযিল হয় আবু বকর সিদ্দীক (রাঃ)-কে নিয়ে, যখন তিনি নিজের সব সম্পদ আল্লাহর আনুগত্যে খরচ করেন আর লোকে তাঁকে দোষ দেয়। সাথে বলেন, হাদীসে এসেছে তিনি আশি হাজার খরচ করেছিলেন, কিন্তু উৎসের নাম বলেন না। ৪২:৩৭ সম্পর্কে তিনি 'বলা হয়' দিয়ে দুটি মত আনেন। এক মতে আয়াতটি উমর (রাঃ)-কে নিয়ে, যখন মক্কায় তাঁকে গালি দেওয়া হয়। অন্য মতে আবু বকর (রাঃ)-কে নিয়ে, যখন সব খরচ করে ফেলায় তাঁকে দোষ দেওয়া হয়, আর গালি খেয়েও তিনি সহনশীল থাকেন।"
          },
          {
            "en": "He then adds two reports without chains. From 'Ali (RA): wealth once came together for Abu Bakr and he gave all of it in charity on paths of good; the Muslims blamed him and the disbelievers faulted him, and the passage came down from 42:36 as far as and when they are angry, they forgive. From Ibn 'Abbas: a man of the idolaters insulted Abu Bakr, he answered him nothing, and the verse came down. No other commentary here mentions them and al-Qurtubi grades none, so they stay reports.",
            "bn": "এরপর তিনি সনদ ছাড়া আরও দুটি বর্ণনা জুড়ে দেন। আলী (রাঃ) থেকে: একবার আবু বকরের হাতে কিছু সম্পদ জমা হয়, তিনি তার সবটাই ভালো কাজের পথে সদকা করে দেন। মুসলিমরা তাঁকে দোষ দেয়, কাফিররা ভুল ধরে। তখন ৪২:৩৬ থেকে 'আর রাগ হলে তারা ক্ষমা করে' পর্যন্ত নাযিল হয়। ইবন আব্বাস থেকে: মুশরিকদের এক লোক আবু বকরকে গালি দেয়, তিনি কোনো জবাব দেননি, তখন আয়াতটি নাযিল হয়। এখানে আনা আর কোনো তাফসীর এসব বর্ণনার উল্লেখ করে না, কুরতুবীও কোনোটির মান নির্ণয় করেন না। তাই এগুলো বর্ণনাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kaba'ir, Kabir and Fawahish",
          "bn": "কাবায়ির, কাবীর আর ফাওয়াহিশ"
        },
        "p": [
          {
            "en": "Wa-lladhina yajtanibuna kaba'ira al-ithmi wa-l-fawahish: and those who avoid the major sins and the indecencies. Two readings are recorded. The reciters of Madinah read kaba'ir, plural; Hamza and al-Kisa'i read kabir al-ithm, singular. At-Tabari says the singular reading seems to mean shirk, and al-Qurtubi has Ibn 'Abbas saying kabir al-ithm is shirk. At-Tabari's verdict: two readings with close meanings, and whichever one a reciter follows, he is right.",
            "bn": "ওয়াল্লাযীনা ইয়াজতানিবূনা কাবায়িরাল ইসমি ওয়াল ফাওয়াহিশ: আর যারা বড় বড় গুনাহ আর অশ্লীলতা থেকে বেঁচে চলে। এখানে দুটি কিরাআত আছে। মদীনার কারীরা পড়েন 'কাবায়ির', বহুবচনে। হামযা আর কিসায়ী পড়েন 'কাবীরাল ইসম', একবচনে। তাবারী বলেন, একবচনে যাঁরা পড়েছেন, তাঁরা যেন শিরক বুঝিয়েছেন। কুরতুবীও ইবন আব্বাসের উক্তি আনেন যে কাবীরাল ইসম মানে শিরক। তাবারীর সিদ্ধান্ত: দুটোই সঠিক কিরাআত, অর্থও কাছাকাছি, কারী যেকোনো একটি পড়লেই ঠিক পড়েছেন।"
          },
          {
            "en": "On al-fawahish, as-Suddi says it means zina, in at-Tabari, al-Qurtubi and al-Baghawi, and al-Qurtubi gives Ibn 'Abbas the same view; al-Baghawi reports from Mujahid and Muqatil that it is whatever makes a hadd punishment due. Al-Qurtubi then sets out how the two words relate. One view makes the indecencies part of the major sins but fouler, as killing is beside wounding and zina beside soliciting it; another says both mean one thing, repeated in different words. As-Sa'di separates them by desire: the indecencies are major sins the self is drawn to, such as zina.",
            "bn": "ফাওয়াহিশ সম্পর্কে সুদ্দী বলেন, এর মানে যিনা। তাবারী, কুরতুবী ও বাগাভী তিনজনই তাঁর এ কথা এনেছেন, আর কুরতুবী একই মত ইবন আব্বাসের নামেও দেন। বাগাভী মুজাহিদ ও মুকাতিল থেকে আনেন, ফাওয়াহিশ হলো এমন সব কাজ, যাতে হদ্দের শাস্তি ওয়াজিব হয়। দুই শব্দের সম্পর্ক নিয়ে কুরতুবী মতগুলো সাজিয়ে দেন। এক মতে অশ্লীলতা কবীরা গুনাহরই অংশ, তবে আরও জঘন্য, যেমন জখমের তুলনায় হত্যা, কুপ্রস্তাবের তুলনায় যিনা। আরেক মতে দুটো একই জিনিস, শুধু শব্দ বদলে দুবার বলা। সা'দী তফাত টানেন কামনা দিয়ে: ফাওয়াহিশ সেই কবীরা গুনাহ, যার দিকে মন টানে, যেমন যিনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger That Ends in Pardon",
          "bn": "রাগের শেষে ক্ষমা"
        },
        "p": [
          {
            "en": "Wa idha ma ghadibu hum yaghfirun: and when they are angry, they forgive. At-Tabari explains that when they are angry with someone who has committed an offence against them, they forgive the offender his wrong and let go of punishing him for it. Al-Baghawi: they are forbearing, swallow their rage and overlook. Ibn Kathir reads a settled character in the phrase: their nature, temper and disposition call for pardoning people and overlooking their faults, and taking revenge on people is not in their nature. As-Sa'di likewise says forbearance had become their second nature.",
            "bn": "ওয়া ইযা মা গাদিবূ হুম ইয়াগফিরূন: আর রাগ হলে তারা ক্ষমা করে দেয়। তাবারী বুঝিয়ে বলেন, কেউ তাদের সাথে অন্যায় করলে তার উপর তারা রাগ করে ঠিকই, কিন্তু তার দোষ মাফ করে দেয় আর তাকে শাস্তি দেওয়া থেকে সরে আসে। বাগাভীর কথায়: তারা সহনশীল থাকে, রাগ গিলে ফেলে, ছাড় দেয়। ইবন কাসীর এ বাক্যে দেখেন স্থায়ী চরিত্রের ছবি। তাদের স্বভাব, মেজাজ আর প্রকৃতিই চায় মানুষকে ক্ষমা করতে, মানুষের দোষ উপেক্ষা করতে। মানুষের উপর প্রতিশোধ নেওয়া তাদের স্বভাবে নেই। সা'দীও বলেন, সহনশীলতা তাদের স্বভাবে পরিণত হয়েছিল।"
          },
          {
            "en": "Ibn Kathir cites the Sahih for this. Al-Bukhari's wording (3560), from 'A'isha (RA): \"Whenever Allah's Messenger ﷺ was given the choice of one of two matters, he would choose the easier of the two, as long as it was not sinful to do so, but if it was sinful to do so, he would not approach it. Allah's Messenger ﷺ never took revenge (over anybody) for his own sake but (he did) only when Allah's Legal Bindings were outraged in which case he would take revenge for Allah's Sake.\" It describes the Prophet's ﷺ conduct, not the verse's occasion.",
            "bn": "ইবন কাসীর এর সমর্থনে সহীহর বরাত দেন। বুখারীর বর্ণনা (৩৫৬০), আয়েশা (রাঃ) থেকে: \"আল্লাহর রাসূল ﷺ-কে যখনই দুটি কাজের মধ্যে একটা বেছে নিতে বলা হতো, তিনি দুটোর মধ্যে সহজটাই নিতেন, যতক্ষণ তা গুনাহ না হতো। গুনাহ হলে তিনি হতেন তা থেকে সবচেয়ে দূরের মানুষ। আল্লাহর রাসূল ﷺ কখনো নিজের জন্য প্রতিশোধ নেননি। তবে আল্লাহর নিষিদ্ধ সীমা লঙ্ঘিত হলে তিনি আল্লাহর জন্য তার প্রতিশোধ নিতেন।\" এটি নবী ﷺ-এর আচরণের বর্ণনা, আয়াতের নাযিলের প্রেক্ষাপট নয়।"
          },
          {
            "en": "Ibn Kathir also brings, through Ibn Abi Hatim, a saying of Ibrahim: the believers disliked being humiliated, and when they had the power, they pardoned. As-Sa'di traces the inner sequence: when someone angers them by word or deed, they swallow the anger, forgive it, and meet the wrongdoer only with goodness. He sets 41:34 to 41:35 beside it: repel evil with what is better, and only the patient attain it. Al-Qurtubi cites 3:134 on those who restrain anger, and with the Muyassar names the motive: they pardon seeking Allah's reward and His pardon.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবরাহীমের একটি উক্তিও আনেন: মুমিনরা অপমানিত হতে অপছন্দ করত, আর ক্ষমতা হাতে এলে ক্ষমা করে দিত। ভেতরে কী ঘটে, সা'দী তা ধাপে ধাপে দেখান। কেউ কথায় বা কাজে তাদের রাগিয়ে দিলে তারা রাগ চেপে রাখে, বরং মাফ করে দেয়। আর অন্যায়কারীর সাথে আচরণ করে শুধু ভালো দিয়ে। এর পাশে তিনি রাখেন ৪১:৩৪ থেকে ৪১:৩৫: মন্দকে প্রতিহত করুন উত্তম দিয়ে, আর এ গুণ পায় কেবল ধৈর্যশীলরা। কুরতুবী রাগ সংবরণকারীদের প্রসঙ্গে ৩:১৩৪ আনেন। তিনি আর মুয়াসসার দুজনেই কারণটা বলে দেন: তারা ক্ষমা করে আল্লাহর সওয়াব আর তাঁর ক্ষমার আশায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering, Praying, Spending",
          "bn": "সাড়া, নামায, খরচ"
        },
        "p": [
          {
            "en": "Wa-lladhina istajabu li-rabbihim wa aqamu al-salah: and those who responded to their Lord and established the prayer. At-Tabari: they answered their Lord when He called them to His oneness and to disowning the worship of all that is worshipped besides Him, and they established the obligatory prayer with its limits at its times. Ibn Kathir: they followed His messengers, obeyed His command and avoided what He forbade, and the prayer is the greatest act of worship. As-Sa'di says prayer and spending are named after the response because they are part of it, singled out for their honour.",
            "bn": "ওয়াল্লাযীনাসতাজাবূ লিরব্বিহিম ওয়া আকামুস সালাহ: আর যারা নিজেদের রবের ডাকে সাড়া দিয়েছে এবং নামায কায়েম করেছে। তাবারীর ব্যাখ্যা: আল্লাহ যখন তাদের ডাকলেন তাঁর একত্বের দিকে, আর তিনি ছাড়া যার যার ইবাদত হয় সবার থেকে সম্পর্ক ছিন্ন করার দিকে, তখন তারা সাড়া দিল। আর ফরজ নামায কায়েম করল তার সব নিয়মসহ, ঠিক সময়ে। ইবন কাসীর বলেন, তারা তাঁর রাসূলদের অনুসরণ করেছে, তাঁর হুকুম মেনেছে, তাঁর নিষেধ এড়িয়ে চলেছে। আর নামায আল্লাহর সবচেয়ে বড় ইবাদত। সা'দীর মতে নামায আর খরচের কথা সাড়া দেওয়ার পরে আলাদা করে এসেছে, কারণ এ দুটো তারই অংশ, মর্যাদার জন্য আলাদা করে বলা।"
          },
          {
            "en": "Wa mimma razaqnahum yunfiqun: and they spend from what We have provided them. Ibn Kathir reads it as kindness to Allah's creation, beginning with the nearest and then the next nearest. As-Sa'di includes both the obligatory spending, such as zakah and support of relatives, and the recommended charity given to people at large. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, links consultation's place between prayer and spending, tentatively, to consulting in the mosque congregations.",
            "bn": "ওয়া মিম্মা রযাকনাহুম ইউনফিকূন: আর আমি তাদের যে রিযিক দিয়েছি, তা থেকে তারা খরচ করে। ইবন কাসীর এর অর্থ করেন আল্লাহর সৃষ্টির প্রতি সদাচার, শুরু হবে সবচেয়ে কাছের জন দিয়ে, তারপর তার পরের জন। সা'দী এর মধ্যে দুটোই ধরেন। একদিকে ওয়াজিব খরচ, যেমন যাকাত আর আত্মীয়স্বজনের ভরণপোষণ, অন্যদিকে সাধারণ মানুষকে দেওয়া নফল সদকা। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে একটা সম্ভাবনার কথা বলে: নামায আর খরচের মাঝখানে পরামর্শের উল্লেখ হয়তো মসজিদের জামাতে পরামর্শের দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Consultation Is Praised",
          "bn": "কাদের পরামর্শের প্রশংসা"
        },
        "p": [
          {
            "en": "Wa amruhum shura baynahum: and their affair is consultation among them. Al-Qurtubi notes that shura is a verbal noun from shawartuhu, I consulted him. Whose consultation the verse praises, the commentators answer in more than one way, and none of the readings displaces the others. The first is the Ansar before Islam reached them. Al-Qurtubi reports from an-Naqqash that before the Prophet ﷺ came to them, whenever the Ansar wanted to do something they consulted on it and then acted on it, and Allah praised them for that.",
            "bn": "ওয়া আমরুহুম শূরা বাইনাহুম: আর তাদের কাজকর্ম চলে নিজেদের মধ্যে পরামর্শে। কুরতুবী জানান, 'শূরা' ক্রিয়াবাচক বিশেষ্য, এসেছে 'শাওয়ারতুহু' থেকে, মানে আমি তার পরামর্শ নিলাম। আয়াত কাদের পরামর্শের প্রশংসা করছে, এ প্রশ্নের জবাব তাফসীরকারেরা একাধিকভাবে দেন, আর কোনো একটি জবাব অন্যগুলোকে বাতিল করে না। প্রথম পাঠে এরা ইসলাম পৌঁছানোর আগের আনসার। কুরতুবী নাক্কাশ থেকে আনেন, নবী ﷺ তাদের কাছে যাওয়ার আগেও আনসাররা কিছু করতে চাইলে আগে পরামর্শ করত, তারপর সে অনুযায়ী কাজ করত। আল্লাহ এ জন্যই তাদের প্রশংসা করেছেন।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, takes the whole verse to mean the Ansar: they established the prayer, he said, and the Messenger ﷺ was not among them, and their affair was consultation, and he was not among them either. Al-Qurtubi has the same from him, dating it to the twelve leaders sent before the Hijra. Ad-Dahhak, in al-Qurtubi, places the consultation at that moment: when they heard that the Messenger ﷺ had appeared and the leaders came to them, they consulted until their view came together in the house of Abu Ayyub on believing in him and supporting him.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ পুরো আয়াতটাকেই আনসারদের কথা বলে ধরেন। তিনি বলেন, তারা নামায কায়েম করেছিল অথচ রাসূল ﷺ তাদের মধ্যে ছিলেন না। তাদের কাজ চলত পরামর্শে, তখনও তিনি তাদের মধ্যে ছিলেন না। কুরতুবীও তাঁর থেকে একই মত আনেন, আর তাদের সাড়া দেওয়ার সময় বলেন হিজরতের আগে, যখন তাদের কাছে ১২ জন নকীব পাঠানো হয়। দাহহাক, কুরতুবীর বর্ণনায়, পরামর্শটাকে বসান ঠিক সেই মুহূর্তে। রাসূল ﷺ-এর আবির্ভাবের খবর পেয়ে আর নকীবরা আসার পর তারা পরামর্শে বসে। শেষে আবু আইয়ুবের বাড়িতে তাদের সবার মত এক হয়: তাঁর উপর ঈমান আনা আর তাঁকে সাহায্য করা।"
          },
          {
            "en": "Another reading makes the verse a description of believers in general. Ibn Kathir: they settle no matter until they have consulted on it, to help each other with their opinions in things such as wars. Al-Baghawi: they consult on whatever comes up and do not rush. As-Sa'di extends it to religious and worldly affairs alike: none of them acts on his own opinion alone in matters they share. Al-Hasan, in al-Qurtubi, says they were praised for their unity of word, and another view there is that none keeps news to himself.",
            "bn": "আরেক পাঠে আয়াতটি সাধারণভাবে সব মুমিনের পরিচয়। ইবন কাসীর বলেন, পরামর্শ না করে তারা কোনো বিষয় চূড়ান্ত করে না, যাতে যুদ্ধের মতো ব্যাপারে একে অন্যের মতামত দিয়ে সাহায্য করতে পারে। বাগাভীর কথায়: যা সামনে আসে তা নিয়ে তারা পরামর্শ করে, তাড়াহুড়া করে না। সা'দী এর আওতায় আনেন দীনি আর দুনিয়াবি দুই রকম কাজই। যে বিষয় সবার, তাতে কেউ একা নিজের মত চাপিয়ে দেয় না। কুরতুবীর বর্ণনায় হাসান বলেন, তাদের প্রশংসা হয়েছে কথার ঐক্যের জন্য। সেখানে আরেকটা মত হলো, কেউ কোনো খবর নিজের কাছে লুকিয়ে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counsel in War, Not in Rulings",
          "bn": "যুদ্ধে পরামর্শ, বিধানে নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir sets 3:159 beside the verse, wa shawirhum fi al-amr, consult them in the matter. He says the Prophet ﷺ consulted the Companions about wars and the like, to set their hearts at ease, and that 'Umar (RA), stabbed and dying, made the succession a consultation among 'Uthman, 'Ali, Talha, al-Zubayr, Sa'd and 'Abd al-Rahman ibn 'Awf (RA), after which the Companions all agreed on putting 'Uthman forward.",
            "bn": "ইবন কাসীর আয়াতটির পাশে রাখেন ৩:১৫৯, ওয়া শাওয়িরহুম ফিল আমর: কাজকর্মে তাদের সাথে পরামর্শ করুন। তিনি বলেন, নবী ﷺ যুদ্ধ ও এ জাতীয় বিষয়ে সাহাবীদের সাথে পরামর্শ করতেন, যাতে তাঁদের মন প্রশান্ত থাকে। উমর (রাঃ) ছুরিকাহত হয়ে মৃত্যুশয্যায় পৌঁছালে পরবর্তী খলীফার বিষয়টা এঁদের পরামর্শের উপর ছেড়ে দেন: উসমান, আলী, তালহা, যুবাইর, সাদ আর আবদুর রহমান ইবন আওফ (রাঃ)। পরে সব সাহাবী একমত হন উসমানকে সামনে আনার ব্যাপারে।"
          },
          {
            "en": "Al-Qurtubi draws a line. The Prophet ﷺ consulted his Companions often on opinions about the conduct of war, but not on rulings, since those came down from Allah. After him the Companions consulted on rulings too: first the caliphate, then those who turned back from Islam, the grandfather's inheritance and the punishment for wine. He quotes al-Hasan, no people ever consulted but they were guided to the soundest of their affairs (Ma'arif al-Qur'an gives it as the Prophet's words, a version not confirmed here), and Ibn al-'Arabi calling consultation a bond for the community, a probe of minds and a way to what is right.",
            "bn": "কুরতুবী একটা সীমারেখা টানেন। নবী ﷺ যুদ্ধ পরিচালনার মতামত নিয়ে সাহাবীদের সাথে প্রায়ই পরামর্শ করতেন, কিন্তু বিধান নিয়ে নয়, কারণ বিধান নাযিল হতো আল্লাহর কাছ থেকে। তাঁর পরে সাহাবীরা বিধান নিয়েও পরামর্শ করতেন। প্রথমে খিলাফত নিয়ে, তারপর ইসলাম ত্যাগকারীদের নিয়ে, দাদার মীরাস আর মদের শাস্তি নিয়ে। তিনি হাসানের উক্তি আনেন: কোনো দল পরামর্শ করলে তাদের কাজের সবচেয়ে সঠিক পথটি তারা পেয়েই যায়। মাআরিফুল কুরআন কথাটা নবী ﷺ-এর বাণী হিসেবে আনে, তবে সে বর্ণনা এখানে যাচাই করা যায়নি। ইবনুল আরাবীর কথাও আনেন: পরামর্শ জামাতকে জুড়ে রাখে, বুদ্ধির পরীক্ষা নেয়, সঠিকের দিকে নিয়ে যায়।"
          },
          {
            "en": "On the legal rulings of consultation, al-Qurtubi refers back to 3:159, adding here that consultation is a blessing. Ma'arif al-Qur'an states that consultation in important affairs of state is compulsory, ascribing this to Ibn Kathir, though the Ibn Kathir text fetched for this verse does not contain it. No sound hadith is attached to the phrase: al-Qurtubi cites a report from at-Tirmidhi that at-Tirmidhi himself grades gharib, known only through Salih al-Murri, so it is not relied on here. Next, 42:40 caps retaliation at its like and praises whoever pardons.",
            "bn": "পরামর্শের ফিকহি বিধানের জন্য কুরতুবী ৩:১৫৯-এর আলোচনায় ফিরে যেতে বলেন। এখানে যোগ করেন, পরামর্শে বরকত আছে। মাআরিফুল কুরআন বলে, রাষ্ট্রের গুরুত্বপূর্ণ বিষয়ে পরামর্শ বাধ্যতামূলক, আর কথাটা ইবন কাসীরের নামে দেয়। অথচ এ আয়াতের জন্য আনা ইবন কাসীরের লেখায় এমন বাক্য নেই। এ বাক্যাংশের সাথে কোনো সহীহ হাদীস যুক্ত নেই। কুরতুবী তিরমিযীর একটি বর্ণনা আনেন, কিন্তু তিরমিযী নিজেই তাকে গরীব বলেছেন, শুধু সালিহ আল-মুররীর সূত্রে জানা। তাই এখানে তার উপর ভর করা হয়নি। এরপর ৪২:৪০ প্রতিশোধকে সমান মাপে বেঁধে দেয়, আর ক্ষমাকারীর প্রশংসা করে।"
          }
        ]
      }
    ]
  },
  "42:39": {
    "sections": [
      {
        "h": {
          "en": "Same Frame, Different Verb",
          "bn": "গড়ন এক, ক্রিয়া আলাদা"
        },
        "p": [
          {
            "en": "Wa-lladhina idha asabahumu-l-baghyu hum yantasirun: and those who, when aggression strikes them, defend themselves. Six Arabic words add a further trait to a list that opened in 42:36, where what is with Allah is called better and more lasting for those who believe. Their trust, their keeping away from major sins, their answer to their Lord, their prayer, consultation and spending are told in the reflection on 42:36 to 42:38. Ma'arif al-Qur'an numbers this trait the seventh virtue.",
            "bn": "ওয়াল্লাযীনা ইযা আসাবাহুমুল বাগইয়ু হুম ইয়ানতাসিরূন: আর যারা, তাদের উপর জুলুম এসে পড়লে, নিজেদের রক্ষা করে। আরবিতে ছয়টি শব্দ। ৪২:৩৬ আয়াতে যে তালিকা শুরু হয়েছিল, তাতে যোগ হলো আরেকটি গুণ। সেখানে বলা হয়েছিল, আল্লাহর কাছে যা আছে তা ঈমানদারদের জন্য আরও ভালো, আরও স্থায়ী। তাদের ভরসা, বড় গুনাহ থেকে দূরে থাকা, রবের ডাকে সাড়া, নামায, পরামর্শ আর দানের কথা আছে ৪২:৩৬ থেকে ৪২:৩৮ আয়াতের আলোচনায়। মাআরিফুল কুরআন এই গুণটিকে গুনেছে সপ্তম হিসেবে।"
          },
          {
            "en": "Listen to how it is built. 42:37 had said wa idha ma ghadibu hum yaghfirun, and when they are angry, they forgive. Now comes idha asabahumu-l-baghyu hum yantasirun. Each has a when, then the same hum, they, then a verb that closes the verse. The comparison is this article's own. What differs is where the trouble starts: there, with an anger rising inside them; here, with something that reaches them from outside. Two answers stand two verses apart, in one list, and both are praised.",
            "bn": "বাক্যটির গড়ন খেয়াল করুন। ৪২:৩৭ আয়াতে ছিল ওয়া ইযা মা গাদিবূ হুম ইয়াগফিরূন, রেগে গেলে তারা মাফ করে দেয়। এবার এল ইযা আসাবাহুমুল বাগইয়ু হুম ইয়ানতাসিরূন। দুটিতেই আছে 'যখন', তারপর একই হুম, অর্থাৎ 'তারা', তারপর একটি ক্রিয়া, আর সেখানেই আয়াত শেষ। তুলনাটি এই লেখার নিজের। তফাত হলো ঝামেলাটা কোথা থেকে শুরু। ওখানে রাগ ওঠে নিজের ভেতর থেকে। এখানে জিনিসটা আসে বাইরে থেকে। দুই আয়াতের ব্যবধানে দুই রকম জবাব, একই তালিকায়, আর প্রশংসা দুটিরই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Harm Comes to Them",
          "bn": "আঘাত আসে তাদের দিকে"
        },
        "p": [
          {
            "en": "What is al-baghy? Al-Baghawi gives two words for it: az-zulm wa-l-'udwan, wrongdoing and aggression. Al-Muyassar has the first alone. At-Tabari puts a person behind the noun: when an aggressor acts wrongly towards them and attacks them. As-Sa'di says it reached them from their enemies. The surah uses the same root of overstepping in 42:27, and again in 42:42 for those who overstep on the earth without right. None of these glosses describes a mere disagreement, or a remark that somebody disliked.",
            "bn": "বাগয় কী? বাগাভী এর জন্য দুটি শব্দ দেন: আয-যুলম ওয়াল-উদওয়ান, জুলুম ও বাড়াবাড়ি। মুয়াসসারে আছে শুধু প্রথমটি। তাবারী বিশেষ্যটির পেছনে একজন মানুষকে দাঁড় করান: কোনো সীমালঙ্ঘনকারী যখন তাদের উপর অন্যায় করে, তাদের উপর চড়াও হয়। সা'দী বলেন, তা তাদের কাছে পৌঁছেছে তাদের শত্রুদের দিক থেকে। সীমা ছাড়ানোর এই একই ধাতু সূরাটিতে আছে ৪২:২৭ আয়াতে, আবার ৪২:৪২ আয়াতে, যারা জমিনে অন্যায়ভাবে সীমা ছাড়ায় তাদের কথায়। নিছক মতের অমিল, বা কারও অপছন্দের একটা মন্তব্য, এসব ব্যাখ্যার কোনোটিতেই বাগয় তা নয়।"
          },
          {
            "en": "Then the verb: asabahum, it struck them. The surah has just used it in 42:30, of whatever misfortune strikes you. In this sentence the aggression is the doer, and the believers are the ones it lands on. They have not gone out looking for a fight. The reflection on 42:41 shows as-Sa'di resting a rule on this: the wrong must really have taken place before it is repaid. So, in this article's words, nobody can begin with a blow and then claim this verse. A person under threat need not wait before seeking safety. It starts from a harm that someone else has brought.",
            "bn": "তারপর ক্রিয়াটি: আসাবাহুম, তাদের উপর এসে পড়ল। একটু আগে ৪২:৩০ আয়াতেও সূরাটি এ ক্রিয়া এনেছে, তোমাদের উপর যে বিপদ এসে পড়ে, সেই কথায়। এ বাক্যে কাজটা করছে জুলুম, আর তা গিয়ে পড়ছে মুমিনদের উপর। তারা লড়াই খুঁজতে বের হয়নি। ৪২:৪১ আয়াতের আলোচনায় আছে, সা'দী এর উপর একটি নিয়ম দাঁড় করান: বদলা নেওয়ার আগে জুলুমটা সত্যিই ঘটতে হবে। তাই এই লেখার ভাষায়, কেউ আগে আঘাত করে পরে এ আয়াতের দোহাই দিতে পারে না। তবে যে হুমকির মুখে আছে, নিরাপদ হওয়ার চেষ্টা করতে তার অপেক্ষা করার দরকার নেই। আয়াতের শুরু এমন এক ক্ষতি থেকে, যা অন্য কেউ নিয়ে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Groups, or One Character",
          "bn": "তিন দল, নাকি এক স্বভাব"
        },
        "p": [
          {
            "en": "Are the forgivers and the defenders the same people? Ibn Zayd, in at-Tabari, shares the traits out. Allah mentioned the Emigrants in two groups, he says, one that pardoned and one that took its due. He began with those who forgive when angry, in 42:37. Those who answered their Lord, in 42:38, are the Ansar. Then He mentioned the third group, in this verse. Al-Baghawi has his view more briefly: Allah made the believers two kinds, those who pardon whoever wronged them, mentioned first, and those who take their due.",
            "bn": "যারা মাফ করে আর যারা নিজেদের রক্ষা করে, তারা কি একই মানুষ? তাবারীর কিতাবে ইবন যায়দ গুণগুলো ভাগ করে দেন। তিনি বলেন, আল্লাহ মুহাজিরদের কথা বলেছেন দুই দলে: একদল মাফ করেছে, আরেক দল নিজের হক নিয়েছে। শুরু করেছেন ৪২:৩৭ আয়াতের মানুষদের দিয়ে, রেগে গেলেও যারা মাফ করে। ৪২:৩৮ আয়াতে যারা রবের ডাকে সাড়া দিয়েছে, তারা আনসার। তারপর এ আয়াতে এসেছে তৃতীয় দল। বাগাভী তাঁর মতটি আরও ছোট করে আনেন: আল্লাহ মুমিনদের দুই ভাগ করেছেন। একদল তাদের উপর জুলুমকারীকে মাফ করে, তাদের কথা আগে। আরেক দল নিজের হক আদায় করে।"
          },
          {
            "en": "Others describe one set of people. For Ibn Kathir, those who are able to answer a wrong are also those who pardon once they have the power. As-Sa'di goes back over the whole list, from faith and trust to prayer, spending, consultation and strength, and says these are qualities of completeness which they have brought together in themselves. On that reading nobody has to pick a side: one heart can forgive in 42:37 and stand firm here. The commentaries leave both readings in place, and this reflection does not choose between them.",
            "bn": "অন্যরা এখানে একই মানুষদের ছবি দেখেন। ইবন কাসীরের কাছে, যারা জুলুমের জবাব দিতে পারে, ক্ষমতা হাতে পেলে তারাই মাফ করে। সা'দী গোটা তালিকাটা আবার গুনে যান: ঈমান, ভরসা, নামায, দান, পরামর্শ, শক্তি। তারপর বলেন, এগুলো পূর্ণতার গুণ, আর তারা সবগুলো নিজেদের মধ্যে একত্র করেছে। এই ব্যাখ্যায় কাউকে কোনো এক পক্ষ বেছে নিতে হয় না। একই অন্তর ৪২:৩৭ আয়াতে মাফ করে, আবার এখানে শক্ত হয়ে দাঁড়ায়। তাফসীরগুলোতে দুটি ব্যাখ্যাই আছে, এ লেখাও কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Aggression Is in View",
          "bn": "কার জুলুমের কথা এখানে"
        },
        "p": [
          {
            "en": "At-Tabari says the interpreters differed over the aggressor. Some said he is the idolater who wrongs a Muslim, and for this he cites Ibn Zayd. 'Ata', in al-Baghawi, names the event: these are the believers whom the disbelievers drove out of Makkah and wronged, until Allah gave them a place on the earth and they took their due from those who had wronged them. Al-Qurtubi relays the same picture from Ibn 'Abbas (RA), who ties it to 22:39. What that verse permitted, and to whom, is in the reflection there.",
            "bn": "তাবারী বলেন, এখানে জুলুমকারী কে, তা নিয়ে ব্যাখ্যাকারদের মতভেদ আছে। একদল বলেন, সে এমন মুশরিক যে মুসলিমের উপর জুলুম করে। এর পক্ষে তিনি আনেন ইবন যায়দের কথা। বাগাভীর কিতাবে আতা ঘটনাটির নামও বলেন: এরা সেই মুমিনরা, কাফিররা যাদের মক্কা থেকে বের করে দিয়েছিল, যাদের উপর জুলুম করেছিল। পরে আল্লাহ জমিনে তাদের প্রতিষ্ঠা দিলেন, আর তারা জুলুমকারীদের কাছ থেকে নিজেদের হক নিল। কুরতুবী একই ছবি আনেন ইবন আব্বাস (রাঃ) থেকে, যিনি একে জোড়েন ২২:৩৯ আয়াতের সঙ্গে। সে আয়াত কাদের কী অনুমতি দিয়েছিল, তা সেখানকার আলোচনায় আছে।"
          },
          {
            "en": "Others said it is every aggressor. As-Suddi's words, in at-Tabari, are short: they take their due from whoever wronged them, without transgressing. Al-Qurtubi reports the same breadth under the words it is said, covering the disbeliever and anyone else: when a wrong reaches them from a wrongdoer, they do not surrender to it. At-Tabari holds this second view to be nearer to what is right. Allah did not single out one meaning, he says, but praised everyone who rightfully takes his due from the one who wronged him.",
            "bn": "অন্যরা বলেন, এখানে সব জুলুমকারীর কথাই আছে। তাবারীর কিতাবে সুদ্দীর কথাটি ছোট: যে তাদের উপর জুলুম করেছে, তার কাছ থেকে তারা নিজের হক নেয়, তবে সীমা ছাড়ায় না। কুরতুবীও 'বলা হয়েছে' বলে এমনই ব্যাপক অর্থ আনেন, কাফির বা অন্য যে কেউ এর মধ্যে পড়ে: কোনো জালিমের জুলুম তাদের কাছে পৌঁছালে তারা তার কাছে নতি স্বীকার করে না। তাবারীর মতে এই দ্বিতীয় মতটিই সঠিক হওয়ার বেশি কাছাকাছি। তিনি বলেন, আল্লাহ কোনো একটি অর্থকে আলাদা করেননি। যে-ই হকভাবে তার উপর জুলুমকারীর কাছ থেকে নিজের পাওনা নেয়, আল্লাহ তারই প্রশংসা করেছেন।"
          },
          {
            "en": "On either reading, baghy is a deed and the aggressor is whoever did it. The verse describes people who were wronged and how they met it. It names no people, faith or party of today, and it licenses nothing against any living person or community. Those who drove the believers out of Makkah belong to a history that is over, and no one now carries their charge by birth or by belief. Nor may anyone declare an opponent to be the aggressor of this verse and then excuse himself whatever he wishes to do.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, বাগয় একটি কাজের নাম, আর জুলুমকারী সে-ই, যে কাজটি করেছে। আয়াতটি বর্ণনা দেয় এমন মানুষদের, যাদের উপর জুলুম হয়েছিল, আর তারা কীভাবে তার সামনে দাঁড়িয়েছিল। আজকের কোনো জাতি, ধর্ম বা দলের নাম এতে নেই। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও এ আয়াত দেয় না। যারা মুমিনদের মক্কা থেকে বের করেছিল, তাদের ইতিহাস শেষ হয়ে গেছে। জন্ম বা বিশ্বাসের কারণে আজ কেউ তাদের দায় বইছে না। আবার নিজের প্রতিপক্ষকে এ আয়াতের জুলুমকারী বলে দিয়ে নিজের ইচ্ছেমতো কাজকে জায়েয বানানোর সুযোগও কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Praise Standing Up?",
          "bn": "রুখে দাঁড়ানোর প্রশংসা কেন"
        },
        "p": [
          {
            "en": "Pardon is easy to admire. At-Tabari sees that a reader may wonder about the other half: what praise is there in taking one's due? His answer, touched on in the reflection on 42:41, is that bringing a wrongdoer to the path of right, with the penalty he deserves, sets him straight, and in that lies the greatest praise. So the good he has in mind reaches even the offender. A hadith in al-Bukhari (6952) from Anas (RA), which he does not cite here, runs the same way: holding a brother back from wrongdoing is help given to him. The reflection on 49:9 has its wording.",
            "bn": "ক্ষমার প্রশংসা করা সহজ। তাবারী বোঝেন, বাকি অর্ধেকটা নিয়ে পাঠকের মনে প্রশ্ন উঠতে পারে: নিজের হক আদায় করায় প্রশংসার কী আছে? তাঁর উত্তর ৪২:৪১ আয়াতের আলোচনায় অল্প কথায় এসেছে। জালিমকে হকের পথে দাঁড় করানো আর তার প্রাপ্য শাস্তি দেওয়া মানে তাকে সোজা করা, আর সবচেয়ে বড় প্রশংসা সেখানেই। অর্থাৎ যে কল্যাণের কথা তিনি ভাবছেন, তা অপরাধীর কাছেও পৌঁছায়। বুখারীতে আনাস (রাঃ) থেকে বর্ণিত এক হাদীসও (৬৯৫২) একই দিকে যায়, যদিও তাবারী এখানে তা আনেননি: ভাইকে জুলুম থেকে আটকে রাখাই তাকে সাহায্য করা। ভাষাটি আছে ৪৯:৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di look at what the trait says about those who have it. They have the strength to take their due, Ibn Kathir writes, and are neither helpless nor abased. As-Sa'di likewise speaks of their strength and dignity. Al-Baghawi quotes Ibrahim on the verse: they disliked being humiliated, and when they had the power, they pardoned. All this praises a strength. It does not blame those who have none. In this article's own words, a person who could not answer, out of fear or dependence, has not fallen out of the verse's honour.",
            "bn": "ইবন কাসীর ও সা'দী দেখেন, এ গুণ যাদের আছে তাদের সম্পর্কে এটি কী বলে। ইবন কাসীর লেখেন, নিজের হক নেওয়ার শক্তি তাদের আছে, তারা অক্ষমও নয়, লাঞ্ছিতও নয়। সা'দীও বলেন তাদের শক্তি ও মর্যাদার কথা। এ আয়াত নিয়ে ইবরাহীমের একটি কথা বাগাভী উদ্ধৃত করেন: তারা লাঞ্ছিত হতে অপছন্দ করত, আর ক্ষমতা হাতে পেলে মাফ করে দিত। এ সবই শক্তির প্রশংসা। যার শক্তি নেই, তার নিন্দা এতে নেই। এই লেখার নিজের কথায়, ভয়ে বা কারও উপর নির্ভরশীল বলে যে জবাব দিতে পারেনি, সে এ আয়াতের সম্মান থেকে বাদ পড়ে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Each Is the Better",
          "bn": "কখন কোনটি উত্তম"
        },
        "p": [
          {
            "en": "Allah praises self-defence here and pardon elsewhere. Al-Qurtubi quotes Ibn al-'Arabi on how the two can stand together. One of them might set the other aside, he says, or they might belong to two situations. In the first, the aggressor is open in his wickedness, brazen in public and hurtful to small and great; taking one's due from him is better. In the second, it was a slip, or the person admits the fault and asks to be forgiven; there pardon is better, and he sets 2:237, 5:45 and 24:22 beside it. Al-Qurtubi calls this good.",
            "bn": "আল্লাহ এখানে প্রশংসা করছেন আত্মরক্ষার, অন্য জায়গায় ক্ষমার। দুটি একসঙ্গে কীভাবে থাকে, তা নিয়ে কুরতুবী ইবনুল আরাবীর কথা আনেন। তিনি বলেন, হতে পারে একটি অন্যটিকে তুলে দিয়েছে, আবার হতে পারে দুটি দুই অবস্থার জন্য। প্রথম অবস্থায় জুলুমকারী প্রকাশ্যে পাপ করে, লোকের সামনে বেপরোয়া, ছোট-বড় সবাইকে কষ্ট দেয়। তার কাছ থেকে হক আদায় করাই উত্তম। দ্বিতীয় অবস্থায় ব্যাপারটা হঠাৎ হয়ে যাওয়া ভুল, অথবা লোকটি দোষ মেনে মাফ চায়। সেখানে ক্ষমাই উত্তম, আর এর পাশে তিনি রাখেন ২:২৩৭, ৫:৪৫ ও ২৪:২২ আয়াত। কুরতুবী কথাটিকে সুন্দর বলেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an follows the same division, as the reflection on 42:40 tells, and then records a different angle from Ashraf 'Ali Thanawi. For him these are two qualities of the same sincere people. Anger does not overcome them, so kindness prevails and they forgive. And if their heart is at some time inclined to answer an injustice, they do not pass the equitable limit, although to forgive is always better for them. So one side says that the better course changes with the offender, and the other that pardon stays the better one throughout. Both are left open here, and neither is offered as a ruling.",
            "bn": "মাআরিফুল কুরআনও এই ভাগটিই মেনে চলে, ৪২:৪০ আয়াতের আলোচনায় তা বলা হয়েছে। এরপর সেখানে আশরাফ আলী থানভীর একটু ভিন্ন দৃষ্টিভঙ্গি আছে। তাঁর কাছে এ দুটি একই খাঁটি মানুষদের দুটি গুণ। রাগ তাদের কাবু করে না, দয়াই জেতে, তাই তারা মাফ করে। আর কখনো যদি কোনো অন্যায়ের জবাব দিতে মন চায়, তারা ন্যায্য সীমা পেরোয় না, যদিও মাফ করাই তাদের জন্য সব সময় উত্তম। তাহলে এক পক্ষের কথা, অপরাধী কেমন তা দেখে উত্তম পথ বদলায়। অন্য পক্ষের কথা, সব অবস্থাতেই ক্ষমা উত্তম। দুটি মতই এখানে খোলা রইল, কোনোটিই ফতোয়া হিসেবে বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Without Going Too Far",
          "bn": "জবাব, তবে বাড়াবাড়ি নয়"
        },
        "p": [
          {
            "en": "One phrase keeps returning in these commentaries: min ghayri an ya'tadu, without their transgressing. As-Suddi says it in at-Tabari, al-Baghawi writes it into his gloss, and al-Muyassar repeats it. Ma'arif al-Qur'an explains the danger: whoever exceeds the equal measure becomes unjust himself. The verse that follows, 42:40, sets that measure, and its reflection explains it. Al-Muyassar also adds a sentence that the verse leaves unsaid: if they are patient, there is much good in the outcome of their patience. Defence is praised, and the door to something further is left open.",
            "bn": "এই তাফসীরগুলোতে একটি কথা বারবার ফিরে আসে: মিন গাইরি আন ইয়া'তাদূ, সীমা না ছাড়িয়ে। তাবারীর কিতাবে সুদ্দী এ কথা বলেন, বাগাভী নিজের ব্যাখ্যায় এটি লেখেন, মুয়াসসারেও এটি আছে। বিপদটা কোথায়, মাআরিফুল কুরআন তা বুঝিয়ে দেয়: সমান মাপ যে পেরিয়ে যায়, সে নিজেই জালিম হয়ে পড়ে। সেই মাপ ঠিক করে দেয় পরের আয়াত, ৪২:৪০, ব্যাখ্যাও সেখানকার আলোচনায়। মুয়াসসার আরও একটি কথা যোগ করে, যা আয়াতে মুখে বলা নেই: তারা যদি সবর করে, সে সবরের পরিণামে অনেক কল্যাণ আছে। আত্মরক্ষা প্রশংসা পেল, আবার আরও এগিয়ে যাওয়ার দরজাও খোলা রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Punish, Choosing Pardon",
          "bn": "শাস্তির ক্ষমতা ছিল, তবু ক্ষমা"
        },
        "p": [
          {
            "en": "Ibn Kathir fills his comment on this verse with examples of people who could have answered. Yusuf (AS) told his brothers that there was no reproach on them that day (12:92), though he was able to hold them to account for what they had done. In the year of al-Hudaybiya eighty men came down from the mountain of at-Tan'im meaning to harm the Prophet ﷺ, and once he had them in his power he let them go. Muslim records the eighty, and the sparing of their lives, from Anas (RA) in his Sahih (1808), and the reflection on 48:22 gives the wording.",
            "bn": "যারা জবাব দিতে পারতেন, এমন মানুষদের উদাহরণ দিয়ে ইবন কাসীর এ আয়াতের আলোচনা ভরে দেন। ইউসুফ (আঃ) ভাইদের বলেছিলেন, আজ তোমাদের উপর কোনো তিরস্কার নেই (১২:৯২)। অথচ তারা যা করেছিল, তার জন্য তাদের ধরার ক্ষমতা তাঁর ছিল। হুদাইবিয়ার বছর আশিজন লোক তান'ঈম পাহাড় থেকে নেমে এসেছিল নবী ﷺ-এর ক্ষতি করতে। তারা হাতের মুঠোয় আসার পর তিনি তাদের ছেড়ে দেন। মুসলিম তাঁর সহীহ গ্রন্থে (১৮০৮) আনাস (রাঃ) থেকে এনেছেন সেই আশিজনের কথা, তাদের প্রাণে বাঁচিয়ে দেওয়ার কথা, আর ভাষাটি আছে ৪৮:২২ আয়াতের আলোচনায়।"
          },
          {
            "en": "He also recalls Ghawrath ibn al-Harith, who drew the Prophet's ﷺ sword while he slept. The Prophet ﷺ woke, the sword left the man's hand, and he was pardoned. Al-Bukhari (4135) has from Jabir (RA), without the man's name, that he was not punished; the reflections on 5:11 and 5:67 tell it. In these three accounts, as we read them, the danger had passed before the pardon came, and it came from the person who had been wronged. None of them shows anyone pressing him to it. Ibn Kathir says the reports of this kind are very many.",
            "bn": "গাওরাস ইবনুল হারিসের কথাও তিনি মনে করিয়ে দেন। নবী ﷺ ঘুমিয়ে ছিলেন, এমন সময় সে তাঁর তলোয়ার টেনে বের করে। নবী ﷺ জেগে ওঠেন, তলোয়ার লোকটির হাতছাড়া হয়, আর তিনি তাকে মাফ করে দেন। বুখারীতে (৪১৩৫) জাবির (রাঃ)-এর বর্ণনায় লোকটির নাম নেই, তবে আছে যে তাকে শাস্তি দেওয়া হয়নি। ঘটনাটি আছে ৫:১১ ও ৫:৬৭ আয়াতের আলোচনায়। আমাদের পাঠে, এই তিনটি ঘটনাতেই ক্ষমা এসেছে বিপদ কেটে যাওয়ার পর, আর ক্ষমা করেছেন তিনিই, যাঁর উপর অন্যায় হয়েছিল। ক্ষমার জন্য কেউ তাঁকে চাপ দিচ্ছে, এমন কিছু এগুলোতে নেই। ইবন কাসীর বলেন, এ ধরনের বর্ণনা অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "Helping One Another Against It",
          "bn": "একে অন্যের পাশে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi keeps one more reading, from Ibn Bahr: when aggression strikes them, tanasaru 'alayhi, they help one another against it until they remove it from themselves and push it away. Yantasirun and tanasaru come from one root, n-s-r, help. Here the wronged person is not alone in the sentence; those around him are in it too. A general hadith, not tied to this verse, points the same way. Al-Bukhari (1239) has from al-Bara' ibn 'Azib (RA) that helping the oppressed was among seven things the Messenger of Allah ﷺ ordered them to do.",
            "bn": "কুরতুবী আরও একটি ব্যাখ্যা রেখেছেন, ইবন বাহর থেকে: জুলুম এসে পড়লে তারা তানাসারূ আলাইহি, এর বিরুদ্ধে একে অন্যকে সাহায্য করে, যতক্ষণ না তা নিজেদের উপর থেকে সরিয়ে দেয়, ঠেকিয়ে দেয়। ইয়ানতাসিরূন ও তানাসারূ এসেছে একই ধাতু থেকে, ন-স-র, অর্থাৎ সাহায্য। এখানে মজলুম আর একা নয়, আশপাশের মানুষও তার সঙ্গে আছে। একটি সাধারণ হাদীস একই দিকে ইশারা করে, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারীতে (১২৩৯) বারা ইবন আযিব (রাঃ) থেকে আছে, রাসূলুল্লাহ ﷺ তাঁদের যে সাতটি কাজের হুকুম দিয়েছিলেন, মজলুমকে সাহায্য করা তার একটি।"
          },
          {
            "en": "How a wrong may be answered, by whom and through what means, is a matter of law and of the scholars who know it. This reflection gives no ruling, and the verse makes no private person a judge over another. If someone is harming you now, you may seek help: tell a person you trust, leave for a safe place, go to the police or a court. In this article's plain words, none of that spoils your patience or your faith. And if someone brings you such news, Ibn Bahr's reading shows where to stand: beside them, until the harm is gone.",
            "bn": "কোনো জুলুমের জবাব কীভাবে দেওয়া যাবে, কে দেবে, কোন পথে দেবে, তা আইনের বিষয়, আর সেই আলেমদের বিষয় যাঁরা তা জানেন। এ লেখা কোনো ফতোয়া দিচ্ছে না, আর আয়াতটিও কাউকে নিজে নিজে অন্যের বিচারক বানায় না। এখন যদি কেউ আপনার ক্ষতি করতে থাকে, আপনি সাহায্য চাইতে পারেন। বিশ্বস্ত কাউকে বলুন, নিরাপদ জায়গায় সরে যান, পুলিশ বা আদালতের কাছে যান। এই লেখার সোজা কথায়, এতে আপনার সবর বা ঈমান নষ্ট হয় না। আর কেউ যদি এমন খবর নিয়ে আপনার কাছে আসে, ইবন বাহরের ব্যাখ্যা দেখিয়ে দেয় কোথায় দাঁড়াতে হবে: তার পাশে, যতক্ষণ না ক্ষতিটা দূর হয়।"
          }
        ]
      }
    ]
  },
  "42:40": {
    "sections": [
      {
        "h": {
          "en": "Two Kinds of Believer",
          "bn": "দুই ধরনের মুমিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens the verse with a statement he credits to the scholars: Allah made the believers two kinds. One kind pardons the wrongdoer, and Allah mentioned them first, in wa-idha ma ghadibu hum yaghfirun, and when they are angry they forgive (42:37). The other kind takes its due from whoever wronged it, the people of 42:39, who defend themselves when tyranny strikes them. Then, he says, Allah set the limit of that self-defence with this verse: the wronged person answers his wrongdoer without overstepping.",
            "bn": "কুরতুবী আয়াতটির আলোচনা শুরু করেন আলেমদের একটি কথা দিয়ে: আল্লাহ মুমিনদের দুই ভাগে ভাগ করেছেন। একদল যালিমকে ক্ষমা করে দেয়। আল্লাহ তাদের কথা আগে বলেছেন, ৪২:৩৭ আয়াতে: ওয়া ইযা মা গাদিবূ হুম ইয়াগফিরূন, রেগে গেলেও তারা মাফ করে দেয়। আরেক দল যে তাদের উপর জুলুম করে তার কাছ থেকে নিজের হক আদায় করে নেয়। এরা ৪২:৩৯ আয়াতের মানুষ, বাড়াবাড়ির শিকার হলে যারা নিজেদের রক্ষা করে। কুরতুবী বলেন, এরপর এই আয়াতে আল্লাহ সেই প্রতিরক্ষার সীমা টেনে দিলেন। মজলুম তার যালিমকে জবাব দেবে, কিন্তু সীমা ছাড়াবে না।"
          },
          {
            "en": "Another reflection takes up the forgivers of 42:37 at length; here only the pairing matters. Ma'arif al-Qur'an notes that yantasirun in 42:39 can mean they defend themselves or they retaliate, and that retaliation must be equal and never pass the limit of equality. It reads the quality as a further side of forgiveness: in some situations forgiving only feeds the mischief, and for those the next verse lays down the rule. Al-Baghawi states the order simply: Allah mentioned self-defence, then He mentioned pardon.",
            "bn": "৪২:৩৭ আয়াতের ক্ষমাশীলদের নিয়ে আলাদা আলোচনা আছে। এখানে শুধু জোড়াটা খেয়াল করার মতো। মাআরিফুল কুরআন বলে, ৪২:৩৯ আয়াতের ইয়ানতাসিরূন শব্দের অর্থ হতে পারে নিজেদের রক্ষা করা, আবার প্রতিশোধ নেওয়াও। প্রতিশোধ হলে তা হতে হবে সমান সমান, সমতার সীমা কখনো পার হবে না। মাআরিফুল কুরআনের মতে এই গুণ ক্ষমারই আরেক দিক। কোনো কোনো পরিস্থিতিতে ক্ষমা করলে দুষ্টামি আরও বাড়ে, আর সেসব ক্ষেত্রের নিয়ম বলে দেয় পরের আয়াত। বাগাভী ক্রমটা সোজা কথায় বলেন: আল্লাহ আগে আত্মরক্ষার কথা বলেছেন, তারপর ক্ষমার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Bearing the Offence's Name",
          "bn": "জবাবের গায়ে অপরাধের নাম"
        },
        "p": [
          {
            "en": "Wa jaza'u sayyi'atin sayyi'atun mithluha: the recompense of an evil deed is an evil deed like it. Why call a just response evil? Al-Baghawi answers that the recompense is named sayyi'a even though it is not one, because the two resemble each other in form. Al-Qurtubi gives the reason from what it does: it is called sayyi'a because it stands opposite the first. The offender harmed the other in property or body, and the retaliation now harms him with the same.",
            "bn": "ওয়া জাযাউ সাইয়িআতিন সাইয়িআতুম মিসলুহা: মন্দের প্রতিদান তারই মতো মন্দ। ন্যায্য জবাবকে মন্দ বলা হলো কেন? বাগাভীর উত্তর, প্রতিদানটা আসলে মন্দ নয়, তবু তাকে সাইয়িআ বলা হয়েছে, কারণ বাইরের চেহারায় দুটি একই রকম। কুরতুবী কারণটা দেখান কাজের দিক থেকে। প্রথম কাজের মুখোমুখি দাঁড়ায় বলেই একে সাইয়িআ বলা হয়েছে। অপরাধী অন্যজনের সম্পদে বা শরীরে কষ্ট দিয়েছিল, এখন কিসাস তাকেও ঠিক ততটুকু কষ্ট দেয়।"
          },
          {
            "en": "At-Tabari reaches the same point through the word itself. Sayyi'a, he says, is simply the deed of su', of what is bad or grievous. The recompense of the offender's evil is his punishment with what Allah has made binding on him, and though Allah obliged it, it still grieves the one who receives it. He sets beside it 6:160: whoever brings an evil deed is recompensed only with its like. On these readings the name describes what the answer does to its receiver, not a fault in the one who answers.",
            "bn": "তাবারী একই জায়গায় পৌঁছান শব্দটা থেকেই। তাঁর ব্যাখ্যায় সাইয়িআ মানে সূ' থেকে আসা কাজ, অর্থাৎ যা খারাপ লাগে, কষ্ট দেয়। অপরাধীর মন্দের প্রতিদান হলো আল্লাহ তার উপর যে শাস্তি অবধারিত করেছেন। শাস্তিটা আল্লাহর নির্ধারিত হলেও যে তা ভোগ করে তার কাছে তা কষ্টেরই। পাশে তিনি রাখেন ৬:১৬০ আয়াত: যে মন্দ কাজ নিয়ে আসবে, তাকে কেবল তার সমান প্রতিদানই দেওয়া হবে। এসব ব্যাখ্যায় নামটা বলে জবাব যাকে দেওয়া হলো তার উপর কী পড়ে। যে জবাব দিল তার কোনো দোষের কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Like It, and No More",
          "bn": "সমান, তার এক চুলও বেশি নয়"
        },
        "p": [
          {
            "en": "Mithluha, like it, is the cap. Al-Muyassar glosses the clause as punishing the offender with an evil like his, min ghayr ziyada, without any addition. As-Sa'di calls this the rank of justice: the evil answered with its like, neither more nor less, a life for a life, each limb for the limb that matches it, and property made good with its equivalent. Ibn Kathir sets the clause beside 2:194, whoever transgresses against you, transgress against him in the like of what he did, and 16:126, if you punish, punish with the like of what you suffered.",
            "bn": "মিসলুহা, তার মতো: এটাই সীমা। মুয়াসসার অংশটির ব্যাখ্যা করে এভাবে, অপরাধীকে তার মন্দের সমান মন্দ দিয়ে শাস্তি দেওয়া, মিন গাইরি যিয়াদা, কোনো বাড়তি ছাড়া। সা'দী একে বলেন ন্যায়ের স্তর। মন্দের জবাব তার সমান, কমও নয়, বেশিও নয়। প্রাণের বদলে প্রাণ, প্রতিটি অঙ্গের বদলে তার মতো অঙ্গ, আর সম্পদের ক্ষতি পূরণ হবে সমপরিমাণ সম্পদে। ইবন কাসীর অংশটির পাশে রাখেন ২:১৯৪ আয়াত: কেউ তোমাদের উপর সীমালঙ্ঘন করলে তোমরাও তার উপর ততটুকুই করো, যতটুকু সে করেছে। আর রাখেন ১৬:১২৬ আয়াত: শাস্তি দিলে ঠিক ততটুকুই দাও, যতটুকু কষ্ট তোমাদের দেওয়া হয়েছে।"
          },
          {
            "en": "Ibn Kathir then draws the line that runs through the whole verse: Allah prescribed justice, which is qisas, and recommended excellence, which is pardon, as in 5:45, wounds are by retaliation, but whoever remits it as charity, it is an expiation for him. Ma'arif al-Qur'an adds a condition: the like may be taken only where inflicting it is not itself a sin. Its example is plain. A man forced to drink wine may not force wine on the one who did it to him. What is matched is the harm, never a sin repeated.",
            "bn": "এরপর ইবন কাসীর এমন একটি রেখা টানেন যা পুরো আয়াতজুড়ে চলে। আল্লাহ ন্যায়কে বিধান করেছেন, সেটা কিসাস। আর অনুগ্রহের প্রতি উৎসাহ দিয়েছেন, সেটা ক্ষমা। যেমন ৫:৪৫ আয়াতে আছে, জখমেরও কিসাস আছে, তবে কেউ তা সদকা হিসেবে ছেড়ে দিলে সেটা তার জন্য কাফফারা। মাআরিফুল কুরআন একটি শর্ত যোগ করে। সমান জবাব নেওয়া যাবে কেবল তখনই, যখন সেই কষ্ট দেওয়াটা নিজেই গুনাহ নয়। উদাহরণটা সহজ। কাউকে জোর করে মদ খাওয়ানো হলে সে বদলা হিসেবে অন্যজনকে জোর করে মদ খাওয়াতে পারবে না। মাপা হয় ক্ষতি, গুনাহর পুনরাবৃত্তি কখনো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wounds, or Words As Well?",
          "bn": "শুধু জখম, নাকি কথাও?"
        },
        "p": [
          {
            "en": "What kind of evil does the verse have in view? Al-Qurtubi reports Muqatil and Hisham ibn Hujayr: it concerns the wounded man taking qisas from the one who wounded him, not answering insult or abuse, and he says ash-Shafi'i, Abu Hanifa and Sufyan held this too. Al-Baghawi tells how Sufyan ibn 'Uyayna asked Sufyan ath-Thawri about the verse and was told: a man insults you and you insult him. Unsatisfied, he asked Hisham, who replied that the one who wounds is made to answer for it, and that it is not about trading insults.",
            "bn": "আয়াতে কোন ধরনের মন্দের কথা? কুরতুবী মুকাতিল ও হিশাম ইবন হুজাইরের মত উল্লেখ করেন: এটা জখমের ব্যাপার। আহত ব্যক্তি আঘাতকারীর কাছ থেকে কিসাস নেবে। গালি বা কটূক্তির জবাব এর আওতায় নয়। কুরতুবী বলেন, শাফেয়ী, আবু হানীফা ও সুফিয়ানেরও এই মত। বাগাভী একটি ঘটনা বলেন। সুফিয়ান ইবন উয়াইনা আয়াতটির অর্থ জিজ্ঞেস করেছিলেন সুফিয়ান সাওরীকে। উত্তর পেলেন, কেউ তোমাকে গালি দিলে তুমিও তাকে গালি দেবে। তাতে মন ভরল না। তিনি হিশামকে জিজ্ঞেস করলেন। হিশাম বললেন, যে জখম করে তার থেকে কিসাস নেওয়া হবে। গালির বদলে গালি এর অর্থ নয়।"
          },
          {
            "en": "Others read it of words too. Al-Baghawi reports Mujahid and as-Suddi: it is answering the ugly word, so that if a man says may Allah disgrace you, you say the same, and if he reviles you, you revile him with its like without going further. At-Tabari carries the same from Ibn Abi Najih and as-Suddi. Al-Qurtubi keeps a boundary even here: slander is not answered with slander, nor a lie with a lie. He also reports that ash-Shafi'i drew from the verse a right to recover, from someone who betrayed one's trust, the like of what he took.",
            "bn": "অন্যরা কথাকেও এর মধ্যে ধরেন। বাগাভী মুজাহিদ ও সুদ্দীর মত বর্ণনা করেন: এর অর্থ খারাপ কথার জবাব। কেউ বলল আল্লাহ তোমাকে লাঞ্ছিত করুন, তুমিও তা-ই বলবে। কেউ গালি দিল, তুমিও ততটুকু গালি দেবে, তার বেশি এগোবে না। তাবারীও ইবন আবী নাজীহ ও সুদ্দী থেকে একই কথা এনেছেন। কুরতুবী এখানেও একটি সীমা রাখেন। অপবাদের জবাব অপবাদ দিয়ে হবে না, মিথ্যার জবাবও মিথ্যা দিয়ে নয়। তিনি আরও জানান, শাফেয়ী এই আয়াত থেকে একটি অধিকার বের করেছেন। কেউ আমানতে খিয়ানত করলে তার কাছ থেকে ঠিক ততটুকু উসুল করে নেওয়া যায়, যতটুকু সে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain Sense Over Abrogation",
          "bn": "রহিত নয়, বাহ্যিক অর্থেই"
        },
        "p": [
          {
            "en": "At-Tabari records one more reading, from Ibn Zayd, who took 42:39 and this verse to be about the idolaters. The believers were told to pardon them, he said, not because Allah loved them, and 42:41 lifted blame from whoever defended himself; then all of it was abrogated and the command to fight was given. On his reading the verse would run: the recompense of an evil from the idolaters to you is an evil like it from you to them, and the closing words would mean that Allah does not love the disbelievers.",
            "bn": "তাবারী আরও একটি ব্যাখ্যা উল্লেখ করেন, ইবন যায়দের। তাঁর মতে ৪২:৩৯ আয়াত আর এই আয়াত মুশরিকদের প্রসঙ্গে। মুমিনদের বলা হয়েছিল তাদের ক্ষমা করতে, তবে আল্লাহ তাদের ভালোবাসেন বলে নয়। আর ৪২:৪১ আয়াত আত্মরক্ষাকারীর উপর থেকে দোষ তুলে নিয়েছিল। ইবন যায়দ বলেন, পরে এর সবই রহিত হয়ে যায় এবং জিহাদের নির্দেশ আসে। তাঁর পাঠে আয়াতের অর্থ দাঁড়ায়: মুশরিকদের পক্ষ থেকে তোমাদের প্রতি মন্দের প্রতিদান তোমাদের পক্ষ থেকে তাদের প্রতি সমান মন্দ। আর শেষ বাক্যের অর্থ হয়, আল্লাহ কাফিরদের ভালোবাসেন না।"
          },
          {
            "en": "At-Tabari grants that this view has an aspect, and then declines it. The correct course, in his view, is to carry the verse on its plain sense unless something that must be accepted moves it elsewhere, and no proof has been established that sayyi'atun mithluha means the idolaters rather than the Muslims, nor that the verse is abrogated. So he keeps it as a standing rule between people. The other commentators fetched for this verse treat it the same way; none of them mentions abrogation at all.",
            "bn": "তাবারী মানেন, এই মতেরও একটা দিক আছে। তবু তিনি তা গ্রহণ করেন না। তাঁর মতে সঠিক পথ হলো আয়াতকে তার বাহ্যিক অর্থেই রাখা, যতক্ষণ না মানতেই হবে এমন কোনো দলিল তাকে অন্য অর্থে নিয়ে যায়। সাইয়িআতুম মিসলুহা দিয়ে মুসলিমদের বাদ দিয়ে শুধু মুশরিকদের বোঝানো হয়েছে, এর কোনো প্রমাণ প্রতিষ্ঠিত হয়নি। আয়াতটি রহিত, এরও কোনো প্রমাণ নেই। তাই তিনি একে মানুষের পারস্পরিক লেনদেনের স্থায়ী নিয়ম হিসেবেই রাখেন। এই আয়াতের জন্য যে অন্য তাফসীরগুলো দেখা হয়েছে, সেগুলোও একই পথে চলে। রহিত হওয়ার কথা তাদের কেউ তোলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon That Mends",
          "bn": "যে ক্ষমা ভাঙা সম্পর্ক জোড়ে"
        },
        "p": [
          {
            "en": "Fa-man 'afa wa aslaha: whoever pardons and sets things right. At-Tabari explains the first verb fully: he pardons whoever wronged him, forgives it and does not punish him for it, though he is able to, seeking the face of Allah. Al-Qurtubi reports Ibn 'Abbas: whoever leaves off qisas and sets things right between himself and the wrongdoer by pardoning. Al-Baghawi says the same. Al-Muyassar names the repair outright: he restores the affection between himself and the one he pardoned, for the sake of Allah.",
            "bn": "ফামান আফা ওয়া আসলাহা: যে ক্ষমা করে আর সম্পর্ক ঠিক করে নেয়। প্রথম ক্রিয়াটির পূর্ণ ব্যাখ্যা দেন তাবারী। যে তার প্রতি অন্যায় করেছে, সে তাকে ক্ষমা করে, অপরাধটা মাফ করে দেয়, শাস্তি দেয় না। অথচ শাস্তি দেওয়ার ক্ষমতা তার আছে, আর সে এটা করে আল্লাহর সন্তুষ্টির জন্য। কুরতুবী ইবন আব্বাসের ব্যাখ্যা আনেন: যে কিসাস ছেড়ে দেয় এবং ক্ষমার মাধ্যমে নিজের ও যালিমের মাঝে সম্পর্ক ঠিক করে নেয়। বাগাভীও একই কথা বলেন। মুয়াসসার মেরামতের কথাটা খোলাখুলি বলে: আল্লাহর জন্য সে নিজের আর যাকে মাফ করল তার মাঝে আবার ভালোবাসা ফিরিয়ে আনে।"
          },
          {
            "en": "As-Sa'di reads a condition into the second verb. Allah made islah a condition of the pardon, he says, to show that when the offender is not fit to be pardoned and the interest the Shari'a protects requires his punishment, pardon is not what is commanded. Ma'arif al-Qur'an reports Ibrahim an-Nakha'i: the early righteous disliked believers being humiliated by wrongdoers who, left unanswered, grow bolder. Where that is feared, taking one's due is better; where the wrongdoer repents, pardon is better. It adds that Ibn al-'Arabi and al-Qurtubi concurred.",
            "bn": "দ্বিতীয় ক্রিয়াটি থেকে সা'দী একটি শর্ত বের করেন। তাঁর মতে আল্লাহ ক্ষমার সঙ্গে ইসলাহকে শর্ত করে দিয়েছেন। এতে বোঝা যায়, অপরাধী যদি ক্ষমা পাওয়ার যোগ্য না হয়, আর শরীয়তের কল্যাণ যদি তার শাস্তিই দাবি করে, তবে সে অবস্থায় ক্ষমার নির্দেশ নেই। মাআরিফুল কুরআন ইবরাহীম নাখঈর কথা আনে। আগের নেককার মানুষেরা পছন্দ করতেন না যে মুমিনরা যালিমদের হাতে অপমানিত হোক, কারণ জবাব না পেলে যালিমরা আরও দুঃসাহসী হয়। এমন আশঙ্কা থাকলে হক আদায় করে নেওয়াই উত্তম। আর অপরাধী অনুতপ্ত হলে ক্ষমাই উত্তম। মাআরিফুল কুরআন জানায়, ইবনুল আরাবী ও কুরতুবীও এ মতে একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reward Left in His Hands",
          "bn": "প্রতিদান তাঁরই হাতে রাখা"
        },
        "p": [
          {
            "en": "Fa-ajruhu 'ala-llah: his reward is upon Allah. The reward is never named. At-Tabari says only that Allah will reward him for it, and Ibn Kathir that it will not be lost with Allah. As-Sa'di says He repays him with a great reward and much recompense, and finds in the wording a spur to pardon: let the servant treat people as he would love Allah to treat him. As he loves Allah to pardon him, let him pardon them, for the recompense is of the same kind as the deed.",
            "bn": "ফাআজরুহু আলাল্লাহ: তার প্রতিদান আল্লাহর জিম্মায়। প্রতিদানটা কী, তা বলা হয়নি। তাবারী শুধু বলেন, আল্লাহ তাকে এর সওয়াব দেবেন। ইবন কাসীর বলেন, আল্লাহর কাছে তা নষ্ট হবে না। সা'দীর মতে আল্লাহ তাকে দেবেন বিরাট প্রতিদান, অনেক সওয়াব। তিনি এই শব্দচয়নে ক্ষমার প্রতি একটা তাগিদও দেখেন। বান্দা মানুষের সঙ্গে তেমন আচরণ করুক, যেমন আচরণ সে আল্লাহর কাছ থেকে চায়। সে চায় আল্লাহ তাকে মাফ করুন, তাহলে সেও মানুষকে মাফ করুক। কারণ প্রতিদান হয় কাজের ধরন অনুযায়ী।"
          },
          {
            "en": "Ibn Kathir supports the point with a hadith he introduces as authentic. Muslim records in his Sahih (2588) from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: \"Charity does not decrease wealth, no one forgives another except that Allah increases his honor, and no one humbles himself for the sake of Allah except that Allah raises his status.\" Ibn Kathir quotes the middle clause. The worry that pardon makes a person small meets its answer here: the one who forgives is increased in honour, and Allah is the one who increases him.",
            "bn": "ইবন কাসীর কথাটির সমর্থনে একটি হাদীস আনেন এবং একে সহীহ বলে উল্লেখ করেন। মুসলিম তাঁর সহীহ গ্রন্থে (২৫৮৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"সদকা সম্পদ কমায় না। কেউ কাউকে ক্ষমা করলে আল্লাহ তার সম্মান বাড়িয়েই দেন। আর কেউ আল্লাহর জন্য বিনয়ী হলে আল্লাহ তার মর্যাদা উঁচু করে দেন।\" (আমাদের অনুবাদ) ইবন কাসীর মাঝের অংশটুকু উদ্ধৃত করেন। ক্ষমা করলে মানুষ ছোট হয়ে যায়, এই ভয়ের জবাব এখানেই। যে ক্ষমা করে তার সম্মান বাড়ে, আর বাড়ান স্বয়ং আল্লাহ।"
          },
          {
            "en": "Two reports in the commentaries picture the reward being called for. Al-Baghawi cites al-Hasan: on the Day of Resurrection a caller will cry, let whoever has a reward due from Allah stand, and none will stand but those who pardoned; then he recited this verse. Al-Qurtubi cites Abu Nu'aym from 'Ali ibn al-Husayn: the people of excellence are sent to Paradise before the reckoning, saying that when wronged they were patient and when ill-treated they pardoned. Both come as the words of these two men, not of the Prophet ﷺ, and neither commentator grades them.",
            "bn": "তাফসীরে দুটি বর্ণনা আছে, যেখানে এই প্রতিদানের জন্য ডাক পড়ার ছবি আঁকা হয়েছে। বাগাভী হাসানের কথা উদ্ধৃত করেন: কিয়ামতের দিন এক ঘোষক ডাকবে, আল্লাহর কাছে যার প্রতিদান পাওনা আছে সে দাঁড়াক। তখন যারা ক্ষমা করেছিল তারা ছাড়া আর কেউ দাঁড়াবে না। এরপর হাসান এই আয়াত তিলাওয়াত করেন। কুরতুবী আবু নুয়াইমের সূত্রে আলী ইবন হুসাইনের কথা আনেন: মর্যাদাবানদের হিসাবের আগেই জান্নাতে পাঠানো হবে। তারা বলবে, জুলুমের শিকার হলে আমরা ধৈর্য ধরতাম, আর কেউ মন্দ আচরণ করলে মাফ করে দিতাম। দুটিই এই দুজনের নিজের কথা হিসেবে এসেছে, নবী ﷺ-এর হাদীস হিসেবে নয়। কোনো তাফসীরকারই এগুলোর মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Wrongdoers Are",
          "bn": "যালিম কারা"
        },
        "p": [
          {
            "en": "Innahu la yuhibbu-z-zalimin: He does not love the wrongdoers. The commentators read the zalimin in two ways. Ibn Kathir says the aggressors, the one who begins the evil; al-Baghawi reports the same from Ibn 'Abbas, al-Qurtubi from Sa'id ibn Jubayr, and al-Muyassar glosses those who begin aggression against people. Al-Qurtubi then records a second reading from Ibn 'Isa: He does not love the one who oversteps in retaliation and passes the limit. At-Tabari's gloss is general: those who transgress against people and harm them without Allah's leave.",
            "bn": "ইন্নাহু লা ইউহিব্বুয যালিমীন: তিনি যালিমদের ভালোবাসেন না। এখানে যালিম কারা, তা নিয়ে তাফসীরকারদের দুটি ব্যাখ্যা। ইবন কাসীর বলেন, সীমালঙ্ঘনকারী, অর্থাৎ যে মন্দ কাজ শুরু করে। বাগাভী ইবন আব্বাস থেকে একই কথা আনেন, কুরতুবী আনেন সাঈদ ইবন জুবাইর থেকে। মুয়াসসারও বলে, যারা মানুষের বিরুদ্ধে প্রথমে আগ্রাসন চালায়। এরপর কুরতুবী ইবন ঈসার আরেকটি ব্যাখ্যা উল্লেখ করেন: যে বদলা নিতে গিয়ে বাড়াবাড়ি করে, সীমা পেরিয়ে যায়, আল্লাহ তাকে ভালোবাসেন না। তাবারীর ব্যাখ্যা সাধারণ: যারা মানুষের উপর চড়াও হয় এবং আল্লাহর অনুমতি ছাড়া তাদের কষ্ট দেয়।"
          },
          {
            "en": "The first reading points back to the offender; the second points at the wronged person who takes more than mithluha allows. As-Sa'di holds both inside the phrase: those who wrong others first, or answer the offender with more than his offence, for the excess is itself wrong. Both readings stand in the sources, and this reflection does not choose between them. The verse condemns a description, wrong begun or wrong exceeded. It names no people and licenses nothing against any living person or community; it is a measure for one's own conduct.",
            "bn": "প্রথম ব্যাখ্যা ইঙ্গিত করে অপরাধীর দিকে। দ্বিতীয়টি ইঙ্গিত করে সেই মজলুমের দিকে, যে মিসলুহার অনুমতির চেয়ে বেশি নিয়ে নেয়। সা'দী দুটিকেই শব্দটির ভেতরে রাখেন: যারা আগে অন্যের উপর অন্যায় করে, কিংবা অপরাধীকে তার অপরাধের চেয়ে বেশি জবাব দেয়। কারণ বাড়তিটুকু নিজেই জুলুম। দুটি ব্যাখ্যাই তাফসীরে আছে, আর এই লেখা কোনোটিকে বেছে নিচ্ছে না। আয়াতটি নিন্দা করছে একটি বৈশিষ্ট্যের, শুরু করা অন্যায় কিংবা সীমা ছাড়ানো বদলা। কোনো গোষ্ঠীর নাম এখানে নেই। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। এটা নিজের আচরণ মাপার মানদণ্ড।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice, Excellence, Wrong",
          "bn": "ন্যায়, অনুগ্রহ, জুলুম"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as a map of three ranks of response: justice, the like for the like; excellence, pardon and repair; and wrong, beginning harm or exceeding the measure. Ibn Kathir reports a similar reading from some scholars, who matched the verse to three kinds of people: the one who takes no more than his right, the one who races ahead in good by pardoning, and the one who wrongs. The passage he reports sums it up: the verse commands justice, recommends excellence and forbids wrong.",
            "bn": "সা'দী আয়াতটিতে জবাবের তিনটি স্তর দেখেন। ন্যায়, অর্থাৎ সমানের বদলে সমান। অনুগ্রহ, অর্থাৎ ক্ষমা আর সম্পর্ক ঠিক করা। আর জুলুম, অর্থাৎ আগে কষ্ট দেওয়া কিংবা মাপ ছাড়িয়ে যাওয়া। ইবন কাসীর কিছু আলেমের কাছ থেকে এমনই একটি ব্যাখ্যা আনেন। তাঁরা আয়াতটিকে তিন ধরনের মানুষের সঙ্গে মিলিয়েছেন। একজন নিজের হকের বেশি নেয় না। একজন ক্ষমা করে নেক কাজে এগিয়ে যায়। আর একজন জুলুম করে। ইবন কাসীরের উদ্ধৃত অংশটি সারকথা বলে দেয়: আয়াতটি ন্যায়ের আদেশ দেয়, অনুগ্রহে উৎসাহ দেয়, আর জুলুম নিষেধ করে।"
          },
          {
            "en": "The verses that follow keep both doors open. Ibn Kathir explains 42:41 as no sin on the one who takes his due from whoever wronged him, and 42:42 as placing the burden on those who begin wrong against others. Of 42:43 he says that whoever bears the hurt patiently and covers the evil deed has done one of the things Allah recommends, and he reports Sa'id ibn Jubayr calling it one of the things Allah enjoined. Ma'arif al-Qur'an gives Thanawi's angle: one character, generous enough to forgive and, if it retaliates, never past the equal measure, though forgiving remains better.",
            "bn": "পরের আয়াতগুলো দুটি পথই খোলা রাখে। ইবন কাসীরের ব্যাখ্যায় ৪২:৪১ আয়াত বলে, যে তার উপর জুলুমকারীর কাছ থেকে হক আদায় করে নেয় তার কোনো গুনাহ নেই। ৪২:৪২ আয়াত দায় চাপায় তাদের উপর, যারা অন্যের প্রতি অন্যায় শুরু করে। ৪২:৪৩ আয়াত সম্পর্কে তিনি বলেন, যে কষ্ট সয়ে ধৈর্য ধরে এবং মন্দ কাজটা ঢেকে রাখে, সে আল্লাহর পছন্দের একটি কাজ করল। সাঈদ ইবন জুবাইর একে বলেছেন আল্লাহর আদেশকৃত কাজগুলোর একটি। মাআরিফুল কুরআন থানভীর দৃষ্টিভঙ্গি তুলে ধরে: এ দুই আয়াতে একই চরিত্রের ছবি। সে উদার, তাই ক্ষমা করে। আর কখনো বদলা নিলেও সমান মাপের বাইরে যায় না। তবু তার জন্য ক্ষমাই সবসময় উত্তম।"
          }
        ]
      }
    ]
  },
  "42:41": {
    "sections": [
      {
        "h": {
          "en": "Cleared in Nine Words",
          "bn": "নয় শব্দে দায়মুক্তি"
        },
        "p": [
          {
            "en": "Wa la-mani-ntasara ba'da zulmihi fa-ula'ika ma 'alayhim min sabil: and whoever takes his due after being wronged, against those there is no way. Nine Arabic words, set between two others that do different work. 42:40 fixes the measure of an answer and holds out a reward for pardon. 42:42 says where the blame does belong. This verse speaks only about the person in the middle, the one who was hurt and did not let it pass, and it has one thing to say about that person: nothing stands against them.",
            "bn": "ওয়া লামানিনতাসারা বা'দা যুলমিহী ফাউলাইকা মা আলাইহিম মিন সাবীল: জুলুমের শিকার হওয়ার পর যে নিজের হক বুঝে নেয়, তাদের বিরুদ্ধে কোনো পথ নেই। আরবিতে মোটে নয়টি শব্দ। এর দুপাশের দুই আয়াতের কাজ আলাদা। ৪২:৪০ জবাবের মাপ ঠিক করে দেয়, ক্ষমার জন্য প্রতিদানের আশাও দেখায়। ৪২:৪২ জানায় দোষটা আসলে কার। মাঝের এই আয়াত কথা বলে শুধু মাঝখানের মানুষটিকে নিয়ে, যে আঘাত পেয়েছে এবং তা ছেড়ে দেয়নি। তার ব্যাপারে আয়াতের কথা একটাই: তার বিরুদ্ধে কিছুই দাঁড়ায় না।"
          },
          {
            "en": "The sentence opens on one person and closes on many. Intasara, he took his due, is singular; ula'ika and 'alayhim, those and against them, are plural. Al-Baghawi tells us who the plural is: those who take their due. That shift is in the wording itself, and what follows is this article's reflection on it. A person who stands up after being wronged often stands alone. The verse starts with that single person and, before it ends, has placed them in a company that Allah has cleared.",
            "bn": "বাক্যটি শুরু হয় একজনকে দিয়ে, শেষ হয় অনেককে নিয়ে। ইনতাসারা, সে নিজের হক বুঝে নিল, একবচন। উলাইকা আর আলাইহিম, 'তারা' আর 'তাদের বিরুদ্ধে', বহুবচন। এই 'তারা' কারা, বাগাভী বলে দেন: যারা নিজেদের হক আদায় করে নেয়। বচনের এই বদল আয়াতের শব্দেই আছে। এর পরের ভাবনাটুকু এ লেখার নিজের। জুলুমের পর যে উঠে দাঁড়ায়, সে প্রায়ই একা। আয়াত শুরু করে সেই একা মানুষটিকে দিয়ে, আর শেষ হওয়ার আগেই তাকে বসিয়ে দেয় এমন এক দলের মধ্যে, আল্লাহ যাদের দায়মুক্ত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong First, Answer After",
          "bn": "আগে জুলুম, পরে জবাব"
        },
        "p": [
          {
            "en": "Ba'da zulmihi is, word for word, after his wrong. Whose wrong? At-Tabari answers: after the other man's wronging him. Al-Baghawi says the same, after the wrongdoer has wronged him. So the phrase describes something done to this person, not something he did. As-Sa'di puts weight on the word after. The due is taken once the wrong has actually fallen, and he joins this verse to 42:39, when aggression strikes them. Both, he says, show that the aggression and the wrong must really have taken place.",
            "bn": "বা'দা যুলমিহী কথাটার শাব্দিক অর্থ 'তার জুলুমের পরে'। কার জুলুম? তাবারীর উত্তর: অন্যজন তার উপর জুলুম করার পরে। বাগাভীও তা-ই বলেন, জালিম তার উপর জুলুম করার পরে। অর্থাৎ কাজটা এই মানুষটির সঙ্গে করা হয়েছে, সে নিজে করেনি। সা'দী জোর দেন 'পরে' শব্দটিতে। জুলুম সত্যিই ঘটে যাওয়ার পর সে জালিমের কাছ থেকে নিজের হক নেয়। তিনি এর সঙ্গে মেলান ৪২:৩৯ আয়াত: যখন তাদের উপর বাড়াবাড়ি আপতিত হয়। তাঁর মতে দুটি আয়াতই দেখায়, বাড়াবাড়ি ও জুলুম কারও উপর এসে পড়তে হবে, বাস্তবে ঘটতে হবে।"
          },
          {
            "en": "Then he draws the line that follows. Someone may want to wrong another, and nothing of it has happened yet. Such a person, as-Sa'di writes, is not repaid in kind; he is only disciplined, in a way that holds him back, for a word or an act that did come from him. So the verse gives no cover for striking first on a suspicion. One caution, in this article's own words: as-Sa'di is speaking of repayment, not of safety. A person under threat does not have to wait for the blow before leaving, calling for help or reporting it.",
            "bn": "এরপর তিনি এর ফলাফলটা বলেন। কেউ হয়তো অন্যের উপর জুলুম করতে চায়, কিন্তু তার কিছুই এখনো ঘটেনি। সা'দী লেখেন, এমন লোককে সমান বদলা দেওয়া হয় না। যে কথা বা কাজ তার থেকে সত্যিই প্রকাশ পেয়েছে, তার জন্য তাকে শুধু এমন শাসন করা হয়, যা তাকে থামায়। কাজেই নিছক সন্দেহে আগেভাগে আঘাত করার কোনো আড়াল এ আয়াত দেয় না। এখানে এ লেখার নিজের একটা সতর্কতা আছে। সা'দীর কথা বদলা নিয়ে, নিরাপত্তা নিয়ে নয়। যে হুমকির মুখে আছে, সরে যেতে, সাহায্য চাইতে বা অভিযোগ জানাতে তাকে আঘাত পাওয়া পর্যন্ত অপেক্ষা করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Road Leads to Them",
          "bn": "তাদের দিকে কোনো রাস্তা যায় না"
        },
        "p": [
          {
            "en": "Ma 'alayhim min sabil: what exactly is being ruled out? The commentators answer from several sides. At-Tabari says that those from whom the due was taken have no way to punish or hurt whoever took it. Al-Baghawi has punishment and being taken to task, and al-Muyassar being taken to task alone. Ibn Kathir reads it as no sin upon them in taking their due from whoever wronged them, and as-Sa'di as no blame in doing so. Al-Qurtubi, speaking of a Muslim who answers a disbeliever's wrong, says there is no way to reproach him.",
            "bn": "মা আলাইহিম মিন সাবীল: ঠিক কোন জিনিসটা এখানে নাকচ হলো? তাফসীরকারেরা কয়েক দিক থেকে উত্তর দেন। তাবারী বলেন, যাদের কাছ থেকে হক আদায় করা হয়েছে, আদায়কারীকে শাস্তি বা কষ্ট দেওয়ার কোনো পথ তাদের নেই। বাগাভী বলেন, শাস্তি ও পাকড়াও। মুয়াসসার বলে শুধু পাকড়াওয়ের কথা। ইবন কাসীরের ব্যাখ্যায়, যে জুলুম করেছে তার কাছ থেকে হক নেওয়ায় তাদের কোনো গুনাহ নেই। সা'দীর ভাষায়, এতে তাদের কোনো দোষ নেই। কুরতুবী বলছিলেন কাফিরের জুলুমের জবাব দেওয়া মুসলিমের কথা। তার ব্যাপারে তিনি বলেন, তাকে তিরস্কার করার কোনো পথ নেই।"
          },
          {
            "en": "Punishment, sin and reproach are three different burdens: one from other people's hands, one before Allah, one from tongues. Among them the commentaries take all three off the same shoulders. At-Tabari also gives the reason. They took their due with right, he says, and whoever takes what is his from the one who owes it to him, and does not go beyond it, has done no wrong for which there could be a way against him. The clearing rests on the answer being a right, and it lasts as long as the answer stays one.",
            "bn": "শাস্তি, গুনাহ আর তিরস্কার তিন রকমের বোঝা। একটা আসে মানুষের হাত থেকে, একটা আল্লাহর কাছে, একটা মানুষের জিভ থেকে। তাফসীরগুলো মিলিয়ে দেখলে একই কাঁধ থেকে তিনটি বোঝাই নেমে যায়। কারণটাও তাবারী বলে দেন। তারা হক অনুযায়ীই আদায় করেছে। যার কাছে পাওনা, তার কাছ থেকে যে নিজের হক নেয় আর সীমা ছাড়ায় না, সে কোনো জুলুম করেনি যে তার বিরুদ্ধে পথ থাকবে। জবাবটা হক বলেই দায়মুক্তি, আর যতক্ষণ তা হকের ভেতরে থাকে, ততক্ষণই দায়মুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Victim, or One Group?",
          "bn": "সব মজলুম, নাকি এক দল?"
        },
        "p": [
          {
            "en": "At-Tabari records that the people of interpretation differed over who is meant. Some said: everyone who takes his due from whoever did him ill, Muslim or disbeliever alike. Others said it means the believers taking their due from the idolaters, and that it was abrogated. He gives the second view from Ibn Zayd, who says that this is not for dealings among the people of Islam. For them, he says, there is what Allah said in 41:34: repel with what is better, and your enemy becomes like a close friend.",
            "bn": "কাদের কথা বলা হচ্ছে, তা নিয়ে তাফসীরবিদদের মতভেদ ছিল বলে তাবারী জানান। একদল বলেছেন, যে-ই তার সঙ্গে মন্দ করা লোকের কাছ থেকে নিজের হক নেয়, সে-ই উদ্দেশ্য। মন্দ যে করেছে সে মুসলিম হোক বা কাফির। আরেক দল বলেছেন, এখানে মুশরিকদের কাছ থেকে মুমিনদের হক আদায়ের কথা, আর এটি রহিত। দ্বিতীয় মতটি তিনি আনেন ইবন যায়দ থেকে। ইবন যায়দ বলেন, মুসলিমদের নিজেদের মধ্যে এ বিধান নয়। তাদের জন্য আছে ৪১:৩৪ আয়াতে আল্লাহর কথা: যা উত্তম তা দিয়ে প্রতিহত করো, তাহলে যার সঙ্গে তোমার শত্রুতা, সে হয়ে যাবে অন্তরঙ্গ বন্ধুর মতো।"
          },
          {
            "en": "At-Tabari himself holds that it means everyone who takes his due from his wrongdoer, and that the verse stands and is not abrogated, for the reason he gave on the verse before; the reflection on 42:40 sets that reason out. Al-Qurtubi sorts the cases by who did the wrong. Where it was a Muslim, he calls answering permitted and pardon recommended; where it was a disbeliever, he speaks of it more firmly and says it is praised. These are the commentators' positions, and this reflection reports them without choosing.",
            "bn": "তাবারীর নিজের মত: জালিমের কাছ থেকে যে-ই নিজের হক নেয়, আয়াতে সে-ই উদ্দেশ্য। আয়াতটি বহাল আছে, রহিত নয়। কারণ হিসেবে তিনি আগের আয়াতে দেওয়া যুক্তির দিকে ফেরেন, যা ৪২:৪০ আয়াতের লেখায় খুলে বলা আছে। কুরতুবী ভাগ করেন জুলুমটা কে করেছে তা দেখে। জুলুমকারী মুসলিম হলে জবাব দেওয়াকে তিনি বলেন জায়েয, আর ক্ষমাকে মুস্তাহাব। জুলুমকারী কাফির হলে তিনি আরও জোর দিয়ে বলেন, আর জানান যে তা প্রশংসনীয়। এগুলো তাফসীরকারদের মত। এ লেখা সেগুলো জানাচ্ছে, কোনোটি বেছে নিচ্ছে না।"
          },
          {
            "en": "On every one of these readings, one thing stays fixed: the person answered is someone who did a wrong. The verse describes what it describes, a victim and the one who harmed that victim. It licenses nothing against any living person or community, and nobody becomes answerable under it for a faith, a people or a family. Whoever lifts the verse out of its own condition, after being wronged, and carries it against people who have done him no wrong has left its words behind.",
            "bn": "এসব ব্যাখ্যার যেটাই ধরা হোক, একটা কথা নড়ে না: জবাবটা দেওয়া হচ্ছে তাকেই, যে জুলুম করেছে। আয়াতে আছে একজন মজলুম আর তার উপর জুলুমকারীর বর্ণনা, এর বেশি নয়। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। ধর্ম, জাতি বা পরিবারের কারণে কেউ এর আওতায় জবাবদিহির মুখে পড়ে না। আয়াতের নিজের শর্ত হলো 'জুলুমের শিকার হওয়ার পর'। সেই শর্ত ফেলে যে একে এমন মানুষের উপর খাটায়, যারা তার উপর জুলুম করেনি, সে আয়াতের শব্দই পেছনে ফেলে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Lines From Qatada",
          "bn": "কাতাদার দুটি কথা"
        },
        "p": [
          {
            "en": "For the first view at-Tabari brings two short reports from Qatada. In one, Qatada says of the verse: this is about the khamsh that happens between people, literally the scratching of skin. In the other he says: this is about the qisas, the like for like, that arises between people. Both keep the verse close to daily life, with no mention of an enemy or a battlefield. They have in view people who live near enough to one another to leave a mark, and who then need to know where a hurt person stands.",
            "bn": "প্রথম মতের পক্ষে তাবারী কাতাদার দুটি ছোট বর্ণনা আনেন। একটিতে কাতাদা বলেন, এ আয়াত মানুষের মধ্যে ঘটে যাওয়া খামশ নিয়ে। শব্দটির আক্ষরিক অর্থ চামড়ায় আঁচড় কাটা। অন্যটিতে বলেন, এটা মানুষের মধ্যেকার কিসাস নিয়ে, অর্থাৎ সমানে সমান। দুটি কথাই আয়াতটিকে রোজকার জীবনের কাছে রাখে, শত্রু বা যুদ্ধের ময়দানের কোনো উল্লেখ নেই। আছে এমন মানুষের কথা, যারা একে অন্যের এত কাছে থাকে যে গায়ে দাগ বসে যায়। তখন জানা দরকার হয়, আঘাত পাওয়া মানুষটির অবস্থান কোথায়।"
          },
          {
            "en": "The second report goes on with a sentence worth keeping: but if a man wrongs you, it is not lawful for you to wrong him. The verse has just cleared the one who answers, and Qatada says that wronging him back is forbidden. The two fit, because taking a due and doing a wrong are different acts, even when the same hand does them to the same man. Someone else's wrong gives a person a claim, not a licence to do wrong himself. The measure itself is the subject of 42:40.",
            "bn": "দ্বিতীয় বর্ণনায় এরপর মনে রাখার মতো একটা কথা আছে: তবে কেউ তোমার উপর জুলুম করলেও তার উপর জুলুম করা তোমার জন্য হালাল নয়। আয়াত এইমাত্র জবাবদাতাকে দায়মুক্ত করল, আর কাতাদা বলছেন পাল্টা জুলুম হারাম। দুটি কথা আসলে মিলে যায়। হক নেওয়া আর জুলুম করা আলাদা কাজ, একই হাত একই মানুষের সঙ্গে করলেও। অন্যের জুলুম মানুষকে একটা দাবি দেয়। নিজে জুলুম করার ছাড়পত্র দেয় না। মাপটা কতটুকু, সে আলোচনা ৪২:৪০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Permitted, Yet Not Commanded",
          "bn": "অনুমতি আছে, আদেশ নেই"
        },
        "p": [
          {
            "en": "Does the verse tell a wronged person to answer? On 42:39 al-Qurtubi quotes a jurist, Ilkiya at-Tabari, not the commentator at-Tabari, who looks at exactly this wording. That there is no way against them, he says, entails that taking one's due is allowed, not that it is commanded. He notices that 42:39 sounds warmer, since it sets self-defence beside answering Allah and establishing prayer, and he takes that to concern someone who transgresses and persists in it. Where the offender is sorry and has stopped, he says, pardon is what is called for.",
            "bn": "আয়াতটি কি মজলুমকে জবাব দিতে আদেশ করে? ৪২:৩৯ আয়াতের আলোচনায় কুরতুবী একজন ফকীহের কথা আনেন। তাঁর নাম ইলকিয়া তাবারী, তিনি তাফসীরকার তাবারী নন। ঠিক এই শব্দগুলো দেখেই তিনি বলেন, 'তাদের বিরুদ্ধে কোনো পথ নেই' কথাটি থেকে হক নেওয়ার অনুমতি আসে, আদেশ আসে না। ৪২:৩৯ আয়াতের সুর যে আরও জোরালো, তা-ও তাঁর চোখে পড়ে। সেখানে আত্মরক্ষার কথা এসেছে আল্লাহর ডাকে সাড়া দেওয়া আর নামায কায়েম করার পাশে। তাঁর মতে সেটা এমন লোকের বেলায়, যে সীমা ছাড়ায় এবং তাতেই অটল থাকে। অপরাধী অনুতপ্ত হয়ে থেমে গেলে সেখানে চাওয়া হয় ক্ষমা।"
          },
          {
            "en": "So the verse leaves the choice with the person who was hurt. It does not push that person to answer, and it does not lean on them to forgive. Nor is answering treated as shameful. At-Tabari, on 42:39, asks what there is to praise in taking a due, and replies that bringing the wrongdoer onto the path of right, with the penalty he deserves, is a way of setting him straight. The pardon praised in 42:40 and 42:43 is a further good, offered to someone who already stands in the clear.",
            "bn": "কাজেই সিদ্ধান্তটা আয়াত ছেড়ে দেয় যে আঘাত পেয়েছে তার হাতে। জবাব দিতে তাকে ঠেলে না, ক্ষমা করতেও চাপ দেয় না। আবার জবাব দেওয়াকে লজ্জার কাজ হিসেবেও দেখে না। ৪২:৩৯ আয়াতে তাবারী প্রশ্ন তোলেন, হক আদায় করায় প্রশংসার কী আছে? তাঁর উত্তর: জালিমকে তার প্রাপ্য শাস্তি দিয়ে হকের পথে দাঁড় করানো মানে তাকে সোজা করা। ৪২:৪০ ও ৪২:৪৩ আয়াতে যে ক্ষমার প্রশংসা, তা বাড়তি এক কল্যাণ। সে প্রস্তাব আসে এমন মানুষের সামনে, যে আগে থেকেই দায়মুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "May He Collect It Himself?",
          "bn": "নিজের হাতেই কি আদায়?"
        },
        "p": [
          {
            "en": "Al-Qurtubi finds in the verse a proof that a person may recover his right himself, and then he sets conditions around it. Over an injury to the body, he says, even where the right has been established before the judges, the ruler rebukes a man who goes ahead alone with retaliation, because of the boldness in shedding blood that it holds. Where it has not been established, the man is pursued for what he did and penalised. A reader who takes this verse as leave for private vengeance will not find al-Qurtubi beside him.",
            "bn": "কুরতুবী এ আয়াতে দলিল পান যে মানুষ নিজের হক নিজেই আদায় করতে পারে। এরপর তিনি তার চারপাশে শর্ত বসান। শরীরের আঘাতের বেলায় তিনি বলেন, বিচারকের কাছে হক প্রমাণিত হয়ে গেলেও কেউ একা একা কিসাস নিয়ে ফেললে শাসক তাকে ধমকাবেন, কারণ এতে রক্ত ঝরানোর দুঃসাহস আছে। আর হক প্রমাণিত না হলে সে কাজের জন্য তাকে ধরা হবে, শাস্তিও পেতে হবে। এ আয়াতকে যে ব্যক্তিগত প্রতিশোধের ছাড়পত্র ভাবে, সে কুরতুবীকে নিজের পাশে পাবে না।"
          },
          {
            "en": "With property he allows more room. The owner may press for what is his until he reaches it. But what if the other man denies the debt, there is no witness, and asking has failed? May the owner quietly take its worth? Al-Qurtubi reports two positions and leaves them standing: Malik and ash-Shafi'i allowed it, and Abu Hanifa did not. This reflection gives no ruling, and anyone with a real claim should take it to a qualified scholar and to the courts of the land where they live.",
            "bn": "সম্পদের বেলায় তিনি জায়গা রাখেন একটু বেশি। মালিক নিজের জিনিস হাতে না পাওয়া পর্যন্ত তার জন্য চাপ দিয়ে যেতে পারে। কিন্তু অন্যজন যদি পাওনা অস্বীকার করে, কোনো সাক্ষী না থাকে, চেয়েও কাজ না হয়? মালিক কি তখন চুপচাপ সমপরিমাণ নিয়ে নিতে পারে? কুরতুবী দুটি মত জানান, কোনোটি বেছে নেন না। ইমাম মালিক ও শাফেয়ী অনুমতি দিয়েছেন, আবূ হানীফা দেননি। এ লেখা কোনো ফতোয়া দিচ্ছে না। যার সত্যিকারের দাবি আছে, সে যেন যোগ্য আলেমের কাছে এবং নিজ দেশের আদালতে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Made of Words",
          "bn": "যে জবাব শুধু কথায়"
        },
        "p": [
          {
            "en": "A due can also be taken with the tongue. Ibn 'Awn used to ask about this verse, and what he was told, in at-Tabari and Ibn Kathir, was a story of sharp words in the Prophet's ﷺ own house. Ibn Kathir faults that telling and sets a sounder one beside it, found in Ibn Majah (1981), who states no grading. There 'A'ishah (RA) says that another wife spoke to her in anger and she turned away, until the Prophet ﷺ told her to speak up for herself, using this verse's verb. Both women are Mothers of the Believers, and the rest is left to their house.",
            "bn": "হক মুখ দিয়েও আদায় করা যায়। ইবন আওন এ আয়াত নিয়ে মানুষকে জিজ্ঞেস করতেন। তাবারী ও ইবন কাসীরে আছে, উত্তরে তাঁকে শোনানো হয়েছিল নবীজি ﷺ-এর নিজের ঘরে কড়া কথা বিনিময়ের একটি ঘটনা। ইবন কাসীর সেই বর্ণনায় ত্রুটি দেখেন, আর সহীহ হিসেবে পাশে রাখেন ভিন্ন একটি বর্ণনা, যা ইবন মাজাহতে আছে (১৯৮১)। ইবন মাজাহ এর কোনো মান উল্লেখ করেননি। সেখানে আয়েশা (রাঃ) জানান, আরেক স্ত্রী রেগে তাঁকে কিছু কথা বলেন, আর তিনি মুখ ফিরিয়ে থাকেন। শেষে নবীজি ﷺ এ আয়াতেরই ক্রিয়া ব্যবহার করে তাঁকে নিজের পক্ষে কথা বলতে বলেন। দুজনই মুমিনদের মা। বাকি কথা তাঁদের ঘরেই থাক।"
          },
          {
            "en": "Ibn Kathir also brings a narration on praying against one's wrongdoer. At-Tirmidhi (3552) grades it gharib and notes criticism of a narrator's memory, so only its topic is named here. A general narration, not attached to this verse, is in al-Bukhari (2448), from Ibn 'Abbas (RA): \"The Prophet (ﷺ) sent Mu`adh to Yemen and said, 'Be afraid, from the curse of the oppressed as there is no screen between his invocation and Allah.'\" It warns whoever holds power. It also tells someone who can do nothing else that their call is heard. What the wronged may say aloud is taken up at 4:148.",
            "bn": "জালিমের বিরুদ্ধে দু'আ করা নিয়েও ইবন কাসীর একটি বর্ণনা আনেন। তিরমিযী (৩৫৫২) একে গরীব বলেছেন, এক বর্ণনাকারীর স্মৃতিশক্তি নিয়ে সমালোচনার কথাও জানিয়েছেন। তাই এখানে শুধু বিষয়টুকুই বলা হলো। বুখারীতে (২৪৪৮) ইবন আব্বাস (রাঃ) থেকে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়: \"নবীজি ﷺ মু'আযকে ইয়েমেনে পাঠালেন এবং বললেন, 'মজলুমের দু'আকে ভয় করো, কারণ তার দু'আ আর আল্লাহর মাঝে কোনো পর্দা নেই।'\" (আমাদের অনুবাদ) যার হাতে ক্ষমতা, এ তার জন্য সতর্কবাণী। আর যার আর কিছুই করার নেই, তাকে এ জানায় যে তার ডাক শোনা হয়। মজলুম মুখে কতটুকু বলতে পারে, সে কথা আছে ৪:১৪৮ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Are the One Hurt",
          "bn": "আঘাতটা যদি আপনার হয়"
        },
        "p": [
          {
            "en": "What follows is this article's own plain speech. People who have been hurt at home, at work or in the street are often asked what they did to bring it on, or why they made trouble by speaking. This verse is on their side of that conversation. Telling the truth about what happened, leaving, asking for protection, going to the police or a court: none of these puts a person in the wrong. And someone who could not answer, out of fear or for the sake of a child, is not blamed here either. 42:42 puts the blame only on those who wrong people.",
            "bn": "এবার এ লেখার নিজের সোজা কিছু কথা। ঘরে, কাজে বা পথে যারা আঘাত পেয়েছে, তাদের প্রায়ই জিজ্ঞেস করা হয়, তুমি কী করেছিলে যে এমন হলো? কিংবা বলা হয়, মুখ খুলে ঝামেলা বাড়ালে কেন? এ কথোপকথনে আয়াতটি আঘাত পাওয়া মানুষের পাশে। যা ঘটেছে তা সত্য করে বলা, সরে যাওয়া, নিরাপত্তা চাওয়া, পুলিশ বা আদালতে যাওয়া, এর কোনোটাই কাউকে দোষী বানায় না। আর ভয়ে কিংবা সন্তানের কথা ভেবে যে জবাব দিতে পারেনি, এখানে তারও কোনো দোষ ধরা হয়নি। ৪২:৪২ দোষ রাখে কেবল তাদের উপর, যারা মানুষের উপর জুলুম করে।"
          },
          {
            "en": "Nor is this a call to hit back. The passage praises pardon before this verse and after it, and the one cleared here is the one who took a right and stopped. For a person who is safe and is weighing an answer, Qatada's line is a good test to hold against it: is this my due, or is it a wrong of my own? For everyone else, the verse asks for a change of habit. When somebody says they were wronged, the first question need not be about their conduct. Allah has already said where they stand.",
            "bn": "আবার এ আয়াত পাল্টা আঘাতের ডাকও নয়। এর আগে ও পরে দুই জায়গাতেই ক্ষমার প্রশংসা আছে। আর এখানে দায়মুক্ত সে-ই, যে নিজের হকটুকু নিয়ে থেমে গেছে। যে নিরাপদে আছে আর জবাব দেবে কি না ভাবছে, কাতাদার কথাটা তার জন্য ভালো একটা পরীক্ষা: এটা কি আমার হক, নাকি আমার নিজের একটা জুলুম? বাকি সবার কাছে আয়াতটি চায় অভ্যাসের বদল। কেউ যখন বলে তার উপর জুলুম হয়েছে, প্রথম প্রশ্নটা তার আচরণ নিয়ে না হলেও চলে। সে কোথায় দাঁড়িয়ে আছে, আল্লাহ তা আগেই বলে দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "42:42": {
    "sections": [
      {
        "h": {
          "en": "The Blame Changes Address",
          "bn": "অভিযোগের ঠিকানা বদলায়"
        },
        "p": [
          {
            "en": "Innama as-sabilu 'ala alladhina yazlimuna an-nas: the way is only against those who wrong people. The verse answers the one before it. 42:41 closed with ma 'alayhim min sabil, there is no way against those who defend themselves after being wronged. Here the same noun returns with the article and the restricting innama in front of it, so the sentence does two things at once. It names where the sabil does lie, and by the word only it shuts it away from everyone the previous verse has just cleared.",
            "bn": "ইন্নামাস সাবীলু আলাল্লাযীনা ইয়াযলিমূনান নাস: পথ তো কেবল তাদের বিরুদ্ধে, যারা মানুষের উপর জুলুম করে। আয়াতটি আগের আয়াতের জবাব। ৪২:৪১ শেষ হয়েছিল মা আলাইহিম মিন সাবীল দিয়ে: জুলুমের শিকার হয়ে যারা আত্মরক্ষা করে, তাদের বিরুদ্ধে কোনো পথ নেই। এখানে সেই একই শব্দ ফিরে এসেছে নির্দিষ্টবাচক রূপে, আর সামনে বসেছে সীমাবদ্ধকারী ইন্নামা। ফলে বাক্যটি একসঙ্গে দুটি কাজ করে। সাবীল আসলে কার উপর, তা বলে দেয়। আবার 'কেবল' শব্দটি দিয়ে আগের আয়াতে যাদের নির্দোষ বলা হলো, তাদের থেকে সেটা সরিয়ে রাখে।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn al-'Arabi on a wider symmetry. This verse, he says, stands opposite the earlier one in Bara'ah, ma 'ala al-muhsinina min sabil, there is no way against those who do good (9:91). Just as Allah removed the sabil from the one who does good, He placed it upon the one who wrongs, and the account of the two kinds of people is complete. Read together, the two verses say that a charge in the court of the Qur'an follows conduct, never mere involvement in a dispute.",
            "bn": "কুরতুবী এখানে ইবনুল আরাবীর একটি পর্যবেক্ষণ উদ্ধৃত করেন। তাঁর মতে এ আয়াত সূরা বারাআর আগের আয়াতটির বিপরীতে দাঁড়িয়ে আছে: মা আলাল মুহসিনীনা মিন সাবীল, সৎকর্মশীলদের বিরুদ্ধে কোনো পথ নেই (৯:৯১)। আল্লাহ যেমন সৎকর্মশীলের উপর থেকে সাবীল তুলে নিয়েছেন, তেমনি তা রেখেছেন জালিমের উপর। এভাবে দুই দলের হিসাব পুরো হয়ে গেছে। দুটি আয়াত পাশাপাশি পড়লে বোঝা যায়, কুরআনের বিচারে দায় আসে আচরণ থেকে। শুধু কোনো বিবাদে জড়িয়ে পড়লেই কেউ দোষী হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Road, Burden or Recourse",
          "bn": "পথ, বোঝা নাকি প্রতিকার"
        },
        "p": [
          {
            "en": "Sabil is literally a road, and the commentators do not agree on what road is meant. At-Tabari keeps closest to the word: the way is open to you, O people, against those who assault others in wrong and aggression, so that you may punish them for their wrong, and it is not open against one who took back his right from whoever wronged him. For him the sabil is a path of action that belongs to the wronged party and to people at large.",
            "bn": "সাবীল শব্দের আক্ষরিক অর্থ রাস্তা। কোন রাস্তার কথা বলা হচ্ছে, তা নিয়ে তাফসীরকারেরা একমত নন। তাবারী শব্দের সবচেয়ে কাছে থাকেন। তাঁর ব্যাখ্যায়: হে মানুষ, তোমাদের জন্য পথ খোলা তাদের বিরুদ্ধে, যারা জুলুম আর সীমালঙ্ঘন করে মানুষের উপর চড়াও হয়। তোমরা তাদের জুলুমের শাস্তি দিতে পারো। কিন্তু যে তার উপর জুলুমকারীর কাছ থেকে নিজের হক আদায় করে নিল, তার বিরুদ্ধে সে পথ খোলা নেই। তাবারীর কাছে সাবীল তাই করণীয়ের একটি পথ, যা মজলুমের ও সাধারণ মানুষের হাতে।"
          },
          {
            "en": "Ibn Kathir reads it as a weight rather than a road: only the haraj and 'anat, the blame and the burden, lie upon them. The abridged English of his tafsir puts it as the burden of sin. As-Sa'di gives it a legal edge: the case for a punishment set by the Shari'ah is directed only at them. Al-Muyassar uses al-mu'akhadhah, being taken to task. Blame, sin, lawful punishment and accountability are four different claims, and the verse's one word holds room for all of them.",
            "bn": "ইবন কাসীরের কাছে সাবীল রাস্তা নয়, বোঝা। তিনি বলেন, সংকীর্ণতা আর কষ্ট, অর্থাৎ দোষের ভার, কেবল তাদের উপর। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে গুনাহের বোঝা। সা'দী এতে আইনি মাত্রা যোগ করেন: শরীয়তসম্মত শাস্তির দাবি কেবল তাদের দিকেই ধাবিত হয়। মুয়াসসার শব্দ বেছে নেয় মুআখাযা, মানে পাকড়াও হওয়া, জবাবদিহির মুখে পড়া। দোষ, গুনাহ, শরীয়তের শাস্তি আর জবাবদিহি চারটি আলাদা দাবি। আয়াতের একটিমাত্র শব্দে চারটিরই জায়গা আছে।"
          },
          {
            "en": "The differences have consequences. At-Tabari's reading hands people a lawful path to answer the aggressor, and as-Sa'di ties the answer to what the Shari'ah itself sets, not to private anger. Ibn Kathir's and al-Muyassar's readings point beyond any court, to a burden carried before Allah. Held together, they keep the verse from shrinking into either a mere feeling of grievance or a mere permission to strike back. The aggressor faces both a lawful answer and an account that does not close.",
            "bn": "এই পার্থক্যগুলোর ফল আছে। তাবারীর ব্যাখ্যা মানুষকে জালিমের জবাব দেওয়ার একটি বৈধ পথ দেয়। সা'দী সেই জবাবকে বেঁধে দেন শরীয়ত যা নির্ধারণ করেছে তার সঙ্গে, ব্যক্তিগত রাগের সঙ্গে নয়। ইবন কাসীর আর মুয়াসসারের ব্যাখ্যা যেকোনো আদালতের বাইরে চলে যায়, আল্লাহর সামনে বয়ে বেড়ানো এক বোঝার দিকে। সব কটি একসঙ্গে ধরলে আয়াতটি শুধু ক্ষোভের অনুভূতি হয়ে থাকে না, আবার শুধু পাল্টা আঘাতের অনুমতিও হয়ে যায় না। জালিমের সামনে থাকে বৈধ প্রতিকার, আর এমন এক হিসাব যা কখনো বন্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whoever Starts It",
          "bn": "যে আগে শুরু করে"
        },
        "p": [
          {
            "en": "Who are alladhina yazlimuna an-nas? Ibn Kathir and al-Baghawi give the same short answer: those who begin people with wrong. Al-Qurtubi says it means by their aggression against them, and reports that this is the view of most scholars. He also records a narrower reading from Ibn Jurayj: they wrong people through shirk that opposes their religion. The weight of the commentary falls on the first reading, in which the decisive fact is who moved first.",
            "bn": "আল্লাযীনা ইয়াযলিমূনান নাস, মানুষের উপর জুলুমকারী কারা? ইবন কাসীর আর বাগাভী একই ছোট উত্তর দেন: যারা মানুষের উপর আগে জুলুম শুরু করে। কুরতুবী বলেন, মানে তাদের উপর সীমালঙ্ঘন করে, আর জানান যে অধিকাংশ আলেমের মত এটাই। ইবন জুরাইজের একটি সংকীর্ণ ব্যাখ্যাও তিনি লিখে রাখেন: তারা শিরকের মাধ্যমে মানুষের উপর জুলুম করে, যা তাদের দ্বীনের বিরোধী। তাফসীরের ভার অবশ্য প্রথম ব্যাখ্যার দিকেই। সেখানে আসল প্রশ্ন একটাই: কে আগে হাত বাড়িয়েছে।"
          },
          {
            "en": "To show what beginning means, Ibn Kathir cites a hadith that Muslim records in his Sahih (2587), from Abu Hurayrah (RA), that the Messenger of Allah ﷺ said: \"When two persons indulge in hurling (abuses) upon one another, it would be the first one who would be the sinner so long as the oppressed does not transgress the limits.\" The final clause matters as much as the first, because the one who answers keeps his innocence only within the limit.",
            "bn": "শুরু করা বলতে কী বোঝায়, তা দেখাতে ইবন কাসীর একটি হাদিস আনেন, যা মুসলিম তাঁর সহীহ গ্রন্থে (২৫৮৭) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। রাসূলুল্লাহ ﷺ বলেছেন: \"দুজন যখন একে অপরকে গালি দেয়, দুজনের বলা সব কথার দায় পড়ে যে শুরু করেছে তার উপর, যতক্ষণ মজলুম সীমা না ছাড়ায়।\" (আমাদের অনুবাদ) শেষ অংশটা প্রথম অংশের মতোই জরুরি। জবাবদাতা নির্দোষ থাকে কেবল সীমার ভেতরে থাকলে।"
          },
          {
            "en": "In most quarrels each side counts the other's reply as the first blow, and the argument becomes a contest over who started it. The hadith settles that question and then sets a second question beside it. The person who began carries the weight of both voices, yet the person who answered loses that shelter the moment his answer goes past what he received. So the verse asks every reader two things in turn: did I begin it, and did I go beyond the measure?",
            "bn": "বেশির ভাগ ঝগড়ায় দুই পক্ষই অন্যজনের জবাবকে প্রথম আঘাত বলে গোনে। তখন তর্কটা দাঁড়ায় কে শুরু করেছে, সেই প্রশ্নে। হাদিসটি এ প্রশ্নের মীমাংসা করে, তারপর পাশে আরেকটি প্রশ্ন রেখে দেয়। যে শুরু করেছে, দুজনের কথার ভার তার কাঁধে। কিন্তু জবাবদাতা যে মুহূর্তে যা পেয়েছে তার চেয়ে বেশি ফিরিয়ে দেয়, সেই আশ্রয় সে হারায়। তাই আয়াতটি প্রত্যেক পাঠককে পরপর দুটি প্রশ্ন করে: আমি কি শুরু করেছিলাম? আর আমি কি মাপ ছাড়িয়ে গিয়েছিলাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Overstepping on the Earth",
          "bn": "যমীনে সীমা ডিঙানো"
        },
        "p": [
          {
            "en": "Wa yabghuna fi-l-ardi bi-ghayri-l-haqq: and they overstep on the earth without right. At-Tabari explains baghy as passing, in Allah's earth, the limit their Lord made lawful for them into what He did not permit, and so spreading corruption there without right. Al-Muyassar repeats that wording almost exactly. As-Sa'di widens the field: the clause covers every wrong and every act of baghy against people, in their blood, their wealth and their honour.",
            "bn": "ওয়া ইয়াবগূনা ফিল আরদি বিগাইরিল হাক্ক: আর তারা অন্যায়ভাবে যমীনে সীমা ছাড়ায়। তাবারী বাগইয়ের ব্যাখ্যা দেন এভাবে: আল্লাহর যমীনে রব তাদের জন্য যে সীমা হালাল করেছেন, তা পেরিয়ে তারা ঢুকে পড়ে এমন কিছুতে যার অনুমতি তিনি দেননি, আর এভাবে অন্যায়ভাবে সেখানে ফাসাদ ছড়ায়। মুয়াসসার প্রায় হুবহু একই কথা বলে। সা'দী ক্ষেত্রটা আরও বড় করেন। তাঁর মতে এ অংশে মানুষের উপর সব রকম জুলুম আর বাড়াবাড়ি ঢুকে পড়ে: তাদের জানে, মালে আর সম্মানে।"
          },
          {
            "en": "Al-Qurtubi gathers a wider spread of names. Most scholars, he reports, place the baghy in lives and property. Muqatil makes it acting with sins, and al-Baghawi gives the same gloss. Abu Malik ties it to a particular group: it is what the disbelievers of Quraysh hoped for, that Makkah should have a religion other than Islam. Along that line Ibn Zayd held that the whole passage was abrogated by the command to fight and applied to the idolaters alone. Qatada said it is general, and al-Qurtubi adds that the plain wording points the same way.",
            "bn": "কুরতুবী আরও বেশি মত একসঙ্গে আনেন। তিনি জানান, অধিকাংশের মতে এই বাড়াবাড়ি জান ও মালে। মুকাতিলের মতে এর অর্থ গুনাহের কাজ করা, আর বাগাভীও একই ব্যাখ্যা দেন। আবু মালিক এটিকে একটি নির্দিষ্ট দলের সঙ্গে যুক্ত করেন: কুরাইশের কাফেররা চাইত মক্কায় ইসলাম ছাড়া অন্য কোনো দ্বীন থাকুক, সেটাই এই বাড়াবাড়ি। এই ধারায় ইবন যায়দ বলেছেন, পুরো অংশটি জিহাদের হুকুমে রহিত হয়ে গেছে এবং এটি কেবল মুশরিকদের বেলায় প্রযোজ্য ছিল। কাতাদা বলেছেন, আয়াতটি সাধারণ। কুরতুবী যোগ করেন, বাক্যের বাহ্যিক অর্থও সেদিকেই ইঙ্গিত করে।"
          },
          {
            "en": "One thing must be said plainly. The verse describes those who wrong people and overstep without right, and the commentators who name a group are speaking of the people of their reading, such as the Quraysh of Abu Malik's gloss. It licenses nothing against any living person or community, and no one is named here as the oppressor of today. The verse supplies the description; matching it to a face belongs to evidence and due process, and its first reader should be oneself.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে তাদের, যারা মানুষের উপর জুলুম করে আর অন্যায়ভাবে সীমা ছাড়ায়। যে তাফসীরকারেরা কোনো দলের নাম নেন, তাঁরা নিজ নিজ ব্যাখ্যার মানুষদের কথাই বলেন, যেমন আবু মালিকের ব্যাখ্যায় কুরাইশ। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের দিনের জালিম হিসেবে এখানে কারও নাম নেওয়া হয়নি। আয়াত শুধু চেহারাটা এঁকে দেয়। সেই চেহারা কার সঙ্গে মেলে, তা ঠিক হয় প্রমাণ আর ন্যায্য বিচারে, আর এটি প্রথমে মিলিয়ে দেখার কথা নিজের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter to a New Official",
          "bn": "নতুন কর্মকর্তার কাছে চিঠি"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a report recorded by Ibn Abi Hatim. Muhammad ibn Wasi' arrived at Makkah, was stopped at a guard post and brought before Marwan ibn al-Muhallab, then governor of Basrah, who asked what he needed. He answered that he needed the governor, if he could, to be like the brother of Banu 'Adi. Asked who that was, he named al-'Ala' ibn Ziyad, who had once appointed a friend of his to an office and written him a letter.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনা শেষ করেন ইবন আবী হাতিমের বর্ণিত একটি ঘটনা দিয়ে। মুহাম্মাদ ইবন ওয়াসি মক্কায় পৌঁছলে এক পাহারা চৌকিতে তাঁকে আটকানো হয়। তাঁকে নিয়ে যাওয়া হয় বসরার তৎকালীন শাসক মারওয়ান ইবনুল মুহাল্লাবের কাছে। শাসক জানতে চাইলেন, আপনার কী প্রয়োজন? তিনি বললেন, সম্ভব হলে আপনি বনু আদীর সেই ভাইয়ের মতো হোন। কে সেই ভাই? তিনি জানালেন, আলা ইবন যিয়াদ। তিনি একবার এক বন্ধুকে একটি দায়িত্বে নিয়োগ দিয়ে তাকে একটি চিঠি লিখেছিলেন।"
          },
          {
            "en": "The letter said: if you can, never spend a night except with your back light, your stomach lean, and your hand clean of the blood and the wealth of the Muslims; if you do that, there will be no sabil against you. Then it quoted this verse. The governor said he had spoken the truth and given sincere counsel, and granted Muhammad ibn Wasi' his actual request, to rejoin his family. This is a report about early Muslims, not a hadith of the Prophet ﷺ, and its use of the verse is a self-audit for anyone holding power.",
            "bn": "চিঠিতে লেখা ছিল: পারলে কোনো রাত এমনভাবে কাটাবে না, যখন তোমার পিঠ হালকা নয়, পেট খালি নয়, আর হাত মুসলমানদের রক্ত ও সম্পদ থেকে পরিষ্কার নয়। এমন করতে পারলে তোমার বিরুদ্ধে কোনো সাবীল থাকবে না। এরপর চিঠিতে এই আয়াত উদ্ধৃত ছিল। শাসক বললেন, তিনি সত্য বলেছেন আর আন্তরিক উপদেশ দিয়েছেন। তারপর মুহাম্মাদ ইবন ওয়াসির আসল আবেদনটি মঞ্জুর করলেন: পরিবারের কাছে ফিরে যাওয়া। এটি প্রথম যুগের মুসলমানদের একটি ঘটনা, নবী ﷺ-এর হাদিস নয়। এখানে আয়াতটি ব্যবহৃত হয়েছে ক্ষমতাবানের আত্মজিজ্ঞাসা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Releasing the One Who Wronged",
          "bn": "জালিমকে দায়মুক্ত করা যায় কি"
        },
        "p": [
          {
            "en": "Al-Qurtubi uses the verse to open a practical question: may a person release someone from what he owes, so that it is no longer held against him? He reports that Sa'id ibn al-Musayyib released no one, whether from a slight to his honour or from a debt. Sulayman ibn Yasar and Muhammad ibn Sirin released people from both. Malik held that one may release from property but not from honour, and when asked about a man who wrongs another he cited this verse and said he would not grant him release.",
            "bn": "কুরতুবী এ আয়াত থেকে একটি বাস্তব প্রশ্ন তোলেন: কারও কাছে পাওনা থাকলে কি তাকে দায়মুক্ত করে দেওয়া যায়, যাতে সেটা আর তার বিরুদ্ধে না থাকে? তিনি জানান, সাঈদ ইবনুল মুসাইয়্যিব কাউকেই দায়মুক্ত করতেন না, না সম্মানহানির দায় থেকে, না সম্পদের দায় থেকে। সুলাইমান ইবন ইয়াসার আর মুহাম্মাদ ইবন সীরীন দুটো থেকেই মাফ করে দিতেন। মালিকের মত ছিল, সম্পদের দায় মাফ করা যায়, সম্মানহানির দায় নয়। কেউ কারও উপর জুলুম করলে কী হবে, জিজ্ঞেস করা হলে তিনি এই আয়াত পড়ে বলেন, আমি তাকে দায়মুক্ত করার পক্ষে নই।"
          },
          {
            "en": "Ibn al-'Arabi, quoted by al-Qurtubi, sets out the reasons. The first view holds that no person should make lawful what Allah forbade, as if altering His ruling. The second says the right is his own, so he may drop it. Malik's middle view distinguishes the two cases: a debtor who cannot pay deserves gentleness, while an oppressor left unanswered may grow bold and the wrongdoers press on with their deeds. The verse's sabil, on this reading, is something the wronged party may sometimes waive and sometimes should keep.",
            "bn": "কুরতুবী ইবনুল আরাবীর বরাতে প্রতিটি মতের যুক্তি তুলে ধরেন। প্রথম মতের যুক্তি: আল্লাহ যা হারাম করেছেন তা হালাল করে দেওয়া যায় না, তাতে তাঁর বিধান বদলে দেওয়ার মতো হয়। দ্বিতীয় মতের যুক্তি: হকটা তার নিজের, তাই সে চাইলে ছেড়ে দিতে পারে। মালিকের মাঝামাঝি মত দুটি অবস্থাকে আলাদা করে। যে দেনাদার শোধ করতে পারছে না, সে নরম আচরণ পাওয়ার যোগ্য। কিন্তু জালিমকে ছেড়ে দিলে সে আরও সাহস পায়, আর জালিমরা তাদের কুকর্ম চালিয়েই যায়। এই ব্যাখ্যায় আয়াতের সাবীল এমন এক হক, যা মজলুম কখনো ছেড়ে দিতে পারে, কখনো ধরে রাখাই উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Company in Injustice",
          "bn": "জুলুমে কোনো ভাগাভাগি নেই"
        },
        "p": [
          {
            "en": "A second case in al-Qurtubi shows the verse at work in public life. A ruler imposes a fixed sum on a town, which its people pay in proportion to their wealth. May someone who can escape the levy do so, knowing the rest will then be made to pay the full amount? Sahnun said no. Abu Ja'far ad-Dawudi said yes, citing Malik on a related case, and reasoned that there is no shared obligation in injustice, and nobody is bound to step into a wrong for fear that it will fall more heavily on others.",
            "bn": "কুরতুবীর দ্বিতীয় একটি মাসআলায় জনজীবনে আয়াতটির প্রয়োগ দেখা যায়। কোনো শাসক একটি শহরের উপর নির্দিষ্ট অঙ্কের অর্থ চাপিয়ে দিলেন, আর লোকেরা নিজ নিজ সম্পদের অনুপাতে তা দেয়। কেউ যদি এই দায় থেকে বেরিয়ে যেতে পারে, তবে কি সে তা করবে, যদিও তখন বাকিদের পুরো অঙ্কটাই দিতে হবে? সাহনূন বলেছেন, না। আবু জাফর দাউদী বলেছেন, হ্যাঁ। এ বিষয়ে তিনি মালিকের একটি কাছাকাছি মত দিয়ে দলিল দেন। তাঁর যুক্তি: জুলুমে কোনো ভাগাভাগির দায় নেই। অন্যদের উপর জুলুম বেড়ে যাবে, এই ভয়ে কাউকে নিজে জুলুমের ভেতরে ঢুকতে হয় না।"
          },
          {
            "en": "Ad-Dawudi then quotes this verse as his proof. As he applies it, the sabil lies on whoever imposed the wrong, not on the person who slipped out of it. Al-Qurtubi presents the two answers and leaves Sahnun's view on record, so the matter remains a disagreement among the Maliki jurists rather than a settled rule. Whichever answer a reader follows, the verse's own starting point is untouched: the burden of an unjust demand belongs first to whoever makes it.",
            "bn": "দাউদী এরপর এই আয়াতকেই দলিল হিসেবে পেশ করেন। তাঁর প্রয়োগে সাবীল তার উপর, যে জুলুমটা চাপিয়েছে; যে কোনোভাবে তা থেকে বেরিয়ে আসতে পেরেছে, তার উপর নয়। কুরতুবী দুটি উত্তরই উল্লেখ করেন, সাহনূনের মতও রেখে দেন। ফলে বিষয়টি মালিকী ফকীহদের মধ্যে মতভেদ হিসেবেই থাকে, চূড়ান্ত বিধান হয়ে যায় না। যে উত্তরই মানা হোক, আয়াতের মূল কথাটি অটুট থাকে: অন্যায় দাবির বোঝা সবার আগে তার, যে দাবিটা চাপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pain Measured to the Wrong",
          "bn": "জুলুমের মাপে যন্ত্রণা"
        },
        "p": [
          {
            "en": "Ula'ika lahum 'adhabun alim: for them is a painful punishment. At-Tabari places it from Allah on the Day of Resurrection, in Jahannam, painful and aching, and al-Muyassar follows him. Ibn Kathir glosses alim as severe and aching. As-Sa'di adds two details: the pain reaches both hearts and bodies, and it comes in proportion to their wrong and their baghy. The punishment keeps the same rule of measure that 42:40 set for the wronged, applied now to whoever began.",
            "bn": "উলাইকা লাহুম আযাবুন আলীম: তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। তাবারীর ব্যাখ্যায় এ শাস্তি আল্লাহর পক্ষ থেকে, কিয়ামতের দিন, জাহান্নামে, কষ্টদায়ক ও যন্ত্রণাময়। মুয়াসসারও তাঁর অনুসরণ করে। ইবন কাসীর আলীম শব্দের অর্থ করেন কঠিন ও পীড়াদায়ক। সা'দী দুটি কথা যোগ করেন: যন্ত্রণা পৌঁছায় অন্তরে ও দেহে দুই জায়গাতেই, আর তা হয় তাদের জুলুম ও বাড়াবাড়ির মাপ অনুযায়ী। ৪২:৪০ মজলুমের জন্য যে মাপের নিয়ম বেঁধে দিয়েছিল, শাস্তিতেও সেই নিয়ম, এবার যে শুরু করেছে তার বেলায়।"
          },
          {
            "en": "The verse sits between two others that keep it from becoming a slogan. Before it, 42:41 clears whoever answers a wrong. After it, 42:43 says that whoever is patient and forgives has done something of firm resolve. Ma'arif al-Qur'an, on the whole passage, reports Ibrahim an-Nakha'i saying the early believers disliked being humiliated by wrongdoers who, left unchecked, would grow bolder. It concludes that forgiveness suits the repentant and a firm response suits the persistent.",
            "bn": "আয়াতটির আগে ও পরে দুটি আয়াত আছে, আর ওই দুটিই একে নিছক স্লোগান হয়ে যেতে দেয় না। আগের আয়াত ৪২:৪১ বলছে, যে অন্যায়ের জবাব দেয়, তার কোনো দোষ নেই। পরের আয়াত ৪২:৪৩ বলছে, যে ধৈর্য ধরে ও ক্ষমা করে, সে দৃঢ় সংকল্পের কাজ করে। পুরো অংশের আলোচনায় মাআরিফুল কুরআন ইবরাহীম নাখাঈর কথা আনে: প্রথম যুগের মুমিনরা জালিমের হাতে অপমানিত হওয়া পছন্দ করতেন না, কারণ ছাড় পেলে জালিম আরও সাহসী হয়ে ওঠে। মাআরিফের সিদ্ধান্ত: যে অনুতপ্ত হয়ে ফিরে আসে, তাকে ক্ষমা করাই মানায়; আর যে জুলুমে অটল, তার বেলায় দৃঢ় জবাবই মানায়।"
          },
          {
            "en": "So the verse does two jobs for a reader. For someone who has been hurt, it lifts a false guilt: answering within the limit is not the fault, and the weight sits elsewhere. For anyone who holds power, over a household, a team or a stranger's trust, it is the letter al-'Ala' ibn Ziyad wrote. The question is not whether oppressors exist somewhere, but whether tonight my own hand is clean of anyone's blood, wealth and honour.",
            "bn": "তাই পাঠকের জন্য আয়াতটি দুটি কাজ করে। যে আঘাত পেয়েছে, তার মন থেকে অকারণ অপরাধবোধের বোঝা নামিয়ে দেয়: সীমার ভেতরে থেকে জবাব দেওয়া দোষের নয়, দায় অন্যের ঘাড়ে। আর যার হাতে কোনো ক্ষমতা আছে, হোক তা সংসারে, কর্মস্থলের দলে, কিংবা কোনো অচেনা মানুষের আস্থার ওপর, তার জন্য এ আয়াত আলা ইবন যিয়াদের লেখা সেই চিঠি। প্রশ্নটা এই নয় যে জালিম কোথাও আছে কি না। প্রশ্ন হলো, আজ রাতে আমার নিজের হাত কারও রক্ত, সম্পদ আর ইজ্জতের দায় থেকে পরিষ্কার কি না।"
          }
        ]
      }
    ]
  },
  "42:43": {
    "sections": [
      {
        "h": {
          "en": "A Choice Laid Beside a Right",
          "bn": "হকের পাশে রাখা আরেক পথ"
        },
        "p": [
          {
            "en": "Wa la-man sabara wa ghafara inna dhalika la-min 'azmi-l-umur: and whoever is patient and forgives, that is surely of the matters of resolve. Eight Arabic words close a passage about being wronged. 42:39 described believers who defend themselves when aggression strikes them. 42:40 set the measure and held out a reward for pardon. 42:41 lifted all blame from whoever takes his due after being wronged, and 42:42 placed the blame on those who wrong people. Only then does this verse speak.",
            "bn": "ওয়া লামান সাবারা ওয়া গাফারা ইন্না যালিকা লামিন আযমিল উমূর: আর যে ধৈর্য ধরে ও ক্ষমা করে, তা নিশ্চয়ই দৃঢ় সংকল্পের কাজ। অন্যায়ের শিকার হওয়া নিয়ে যে আলোচনা চলছিল, আটটি আরবি শব্দে তা শেষ হচ্ছে। ৪২:৩৯ বলেছে সেই মুমিনদের কথা, বাড়াবাড়ির শিকার হলে যারা নিজেদের রক্ষা করে। ৪২:৪০ জবাবের মাপ বেঁধে দিয়েছে, আর ক্ষমার জন্য প্রতিদানের কথা শুনিয়েছে। ৪২:৪১ বলেছে, জুলুমের পর যে নিজের হক আদায় করে তার কোনো দোষ নেই। ৪২:৪২ দোষ রেখেছে তাদের উপর, যারা মানুষের উপর জুলুম করে। এত কিছুর পরেই আসে এ আয়াত।"
          },
          {
            "en": "Ibn Kathir explains the order. Allah condemned wrongdoing and its people and laid down qisas, lawful retaliation, and then called people towards pardon and overlooking. His word is an encouragement, and nothing in his comment takes back what 42:41 gave. The wronged person therefore reads this verse with the right still in hand. It does not say that the claim was small, that the anger was a fault, or that anybody is owed forgiveness. It says what forgiving is worth when it is chosen.",
            "bn": "এই ক্রমটা ইবন কাসীর বুঝিয়ে দেন। আল্লাহ জুলুম ও জালিমদের নিন্দা করেছেন, কিসাস অর্থাৎ বৈধ বদলার বিধান দিয়েছেন, তারপর ক্ষমা ও ছাড় দেওয়ার দিকে উৎসাহ দিয়েছেন। তাঁর শব্দটা উৎসাহের। ৪২:৪১ যা দিয়েছে, তাঁর ব্যাখ্যার কোথাও তা ফিরিয়ে নেওয়া হয়নি। মজলুম তাই এ আয়াত পড়েন নিজের হক হাতে রেখেই। আয়াত বলে না যে তাঁর দাবিটা তুচ্ছ, তাঁর রাগটা দোষের, কিংবা কাউকে ক্ষমা করতে তিনি বাধ্য। আয়াত শুধু জানায়, নিজের ইচ্ছায় ক্ষমা করলে তার দাম কত।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Answer, and Refraining",
          "bn": "জবাবের সামর্থ্য আছে, তবু ছাড়"
        },
        "p": [
          {
            "en": "At-Tabari draws the person with care. He is patient over an ill done to him, forgives the offender his offence, and does not take his due from him, though he is able to take it, seeking the face of Allah and His abundant reward. Two details carry the weight: he has the power to answer, and his reason for not using it is Allah's pleasure. Al-Qurtubi gives the same motive in fewer words: he left off taking his due for the face of Allah.",
            "bn": "তাবারী মানুষটির ছবি আঁকেন যত্ন করে। তার সঙ্গে মন্দ আচরণ হয়েছে, সে ধৈর্য ধরে। যে মন্দ করেছে তার অপরাধ মাফ করে দেয়, তার কাছ থেকে নিজের হক আদায় করে না। অথচ আদায় করার ক্ষমতা তার আছে। সে এটা করে আল্লাহর সন্তুষ্টি ও তাঁর বিপুল প্রতিদানের আশায়। দুটি কথায় এখানে সবচেয়ে বেশি ভার: জবাব দেওয়ার সামর্থ্য তার আছে, আর সেই সামর্থ্য কাজে না লাগানোর কারণ আল্লাহর সন্তুষ্টি। কুরতুবী একই উদ্দেশ্যের কথা আরও অল্পে বলেন: সে আল্লাহর জন্য নিজের হক আদায় করা ছেড়ে দিয়েছে।"
          },
          {
            "en": "That clause about ability matters to anyone who has been hurt and could do nothing about it. Silence under threat, because a livelihood, a child or a life is at stake, is not what at-Tabari is describing, and nobody should hear the verse as praise for being trapped. What comes next is this article's own wording, not a commentator's. A person with no safe way to answer has not failed at resolve, and has not been told here to forgive. The pardon in this verse comes from a free hand, from someone who could have done otherwise.",
            "bn": "যে আঘাত পেয়েছে অথচ কিছুই করতে পারেনি, তার জন্য সামর্থ্যের এই কথাটা জরুরি। রুটিরুজি, সন্তান বা প্রাণের ভয়ে হুমকির মুখে চুপ করে থাকা তাবারীর বর্ণনার বিষয় নয়। ফাঁদে আটকে থাকার প্রশংসা হিসেবে আয়াতটি কারও শোনা উচিত নয়। এরপরের কথা এ লেখার নিজের, কোনো তাফসীরকারের নয়। জবাব দেওয়ার নিরাপদ পথ যার নেই, দৃঢ়তার পরীক্ষায় সে ফেল করেনি, আর এখানে তাকে ক্ষমা করতে বলাও হয়নি। এ আয়াতের ক্ষমা আসে মুক্ত হাত থেকে, এমন মানুষের কাছ থেকে যে চাইলে অন্য কিছুও করতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Borne, What Is Covered",
          "bn": "কী সওয়া হয়, কী ঢাকা হয়"
        },
        "p": [
          {
            "en": "The two verbs are glossed much alike, with different edges. For Ibn Kathir they mean that he was patient over the hurt and covered the evil deed. The Muyassar has him meet the ill with pardon, overlooking and covering. Al-Baghawi says simply that he did not take his due, and as-Sa'di that he bears the harm that reaches him from people and lets them off for what they did. Al-Qurtubi also reports, under it is said, a reading turned towards one's own conduct: he was patient in keeping from sins, and covered over faults.",
            "bn": "দুই ক্রিয়ার ব্যাখ্যা প্রায় একই, তবে ঝোঁকটা একেকজনের একেক দিকে। ইবন কাসীরের অর্থ: সে কষ্টে ধৈর্য ধরেছে আর মন্দ কাজটা ঢেকে দিয়েছে। মুয়াসসারে সে মন্দের জবাব দেয় ক্ষমা দিয়ে, ছাড় দিয়ে, ঢেকে রেখে। বাগাভী শুধু বলেন, সে নিজের হক আদায় করেনি। সা'দী বলেন, মানুষের কাছ থেকে পাওয়া কষ্ট সে সয়ে নেয় আর তাদের আচরণে ছাড় দেয়। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটা অর্থও আনেন, যার মুখ নিজের আমলের দিকে: সে গুনাহ থেকে নিজেকে ধৈর্যের সঙ্গে সরিয়ে রেখেছে, আর দোষত্রুটি ঢেকে দিয়েছে।"
          },
          {
            "en": "On whom the verse has in view, al-Qurtubi says it concerns a person wronged by a Muslim. He also reports Ibn Zayd's view that these verses were about the idolaters and were later abrogated; the reflection on 42:40 sets out that debate. He relays an occasion for this verse and the three before it as well, but gives no chain for it, so the story is not told here and nothing is built on it. The wording itself is open to whoever is patient and forgives.",
            "bn": "আয়াতটি কাকে নিয়ে? কুরতুবী বলেন, কোনো মুসলিম যার উপর জুলুম করেছে তাকে নিয়ে। ইবন যায়দের মতও তিনি জানান: এ আয়াতগুলো ছিল মুশরিকদের প্রসঙ্গে, পরে রহিত হয়ে যায়। সেই আলোচনা ৪২:৪০ আয়াতের লেখায় আছে। এ আয়াত ও এর আগের তিনটি আয়াত নাযিলের একটি ঘটনাও তিনি আনেন, কিন্তু তার কোনো সনদ দেননি। তাই ঘটনাটা এখানে বলা হলো না, তার উপর কিছু দাঁড় করানোও হলো না। আয়াতের শব্দ অবশ্য খোলা: যে-ই ধৈর্য ধরে ও ক্ষমা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Leaving Pardon Is Better",
          "bn": "যখন ক্ষমা না করাই উত্তম"
        },
        "p": [
          {
            "en": "Al-Qurtubi will not let the verse become a blanket rule. Pardon is recommended, he writes; then in some circumstances the matter turns round, and leaving pardon becomes what is recommended. He says when: where aggression must be kept from growing and the source of the harm cut off. Ma'arif al-Qur'an, treating 42:39 to 42:44 together, likewise speaks of situations where forgiving gives the mischief a boost. As-Sa'di's condition on pardon, and an-Nakha'i on wrongdoers who grow bolder, are told in the reflections on 42:40 and 42:42.",
            "bn": "কুরতুবী আয়াতটিকে সব অবস্থার ঢালাও নিয়ম হতে দেন না। তাঁর মোট কথা: ক্ষমা করা মুস্তাহাব, তবে কোনো কোনো অবস্থায় ব্যাপারটা উল্টে যায়, তখন ক্ষমা না করাই মুস্তাহাব হয়ে দাঁড়ায়। কখন, সেটাও তিনি বলেন: যখন জুলুমের বাড় ঠেকানো আর কষ্টের গোড়া কেটে দেওয়া দরকার হয়। মাআরিফুল কুরআন ৪২:৩৯ থেকে ৪২:৪৪ আয়াত একসঙ্গে আলোচনা করে। সেখানেও আছে এমন পরিস্থিতির কথা, যেখানে ক্ষমা করলে অনিষ্ট আরও প্রশ্রয় পায়। ক্ষমার সঙ্গে সা'দীর জুড়ে দেওয়া শর্ত আর জালিমের দুঃসাহস বেড়ে যাওয়া নিয়ে নাখঈর কথা আছে ৪২:৪০ ও ৪২:৪২ আয়াতের লেখায়।"
          },
          {
            "en": "What follows is this article's own plain statement, resting on 42:41. Someone who is being beaten, threatened, cheated or abused is not asked by this verse to stay and bear it. Getting to safety, telling a person who can help, going to the authorities, asking for what is due: none of this is a lack of patience. Patience here does not mean remaining within reach of harm, and covering a fault does not mean hiding an injury from those who could stop it. Whether to forgive, and when, belongs to the person who was wronged and not to the onlookers.",
            "bn": "এবার এ লেখার নিজের কিছু সোজা কথা, যার ভিত্তি ৪২:৪১। যাকে মারধর করা হচ্ছে, হুমকি দেওয়া হচ্ছে, ঠকানো হচ্ছে বা নির্যাতন করা হচ্ছে, এ আয়াত তাকে সেখানে থেকে সয়ে যেতে বলে না। নিরাপদ জায়গায় সরে যাওয়া, সাহায্য করতে পারে এমন কাউকে জানানো, কর্তৃপক্ষের কাছে যাওয়া, নিজের হক চাওয়া: এর কোনোটাই ধৈর্যের অভাব নয়। এখানে ধৈর্য মানে ক্ষতির নাগালে পড়ে থাকা নয়। দোষ ঢাকা মানেও এ নয় যে, যারা থামাতে পারে তাদের কাছ থেকে আঘাত লুকিয়ে রাখতে হবে। ক্ষমা করবে কি না, করলে কখন, তা ঠিক করবে যার উপর জুলুম হয়েছে সে-ই, আশপাশের দর্শকেরা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Matter Held Firm",
          "bn": "শক্ত করে ধরা এক কাজ"
        },
        "p": [
          {
            "en": "'Azm al-umur is read from two sides. From Allah's side, at-Tabari says this patience and forgiving are among the matters to which Allah urged His servants and on which He resolved that they should act. Ibn Kathir reports Sa'id ibn Jubayr: part of what is right in the matters Allah commanded. Al-Baghawi has them simply right and firm, and reports from Muqatil: of the matters Allah commanded. Al-Qurtubi likewise has the resolves of Allah which He commanded. That word should be read beside al-Qurtubi's own statement on the same verse, that pardon is recommended.",
            "bn": "আযমুল উমূর কথাটা দুই দিক থেকে পড়া হয়েছে। প্রথমটা আল্লাহর দিক থেকে। তাবারী বলেন, এই ধৈর্য ও ক্ষমা সেসব কাজের মধ্যে পড়ে, যার দিকে আল্লাহ বান্দাদের উৎসাহ দিয়েছেন এবং যা তারা করুক বলে দৃঢ়ভাবে চেয়েছেন। ইবন কাসীর সাঈদ ইবন জুবাইরের কথা আনেন: আল্লাহ যেসব বিষয়ের আদেশ দিয়েছেন, তার মধ্যে যা হক, এটা তারই অংশ। বাগাভীর অর্থ: হক ও মজবুত কাজ। মুকাতিল থেকে তিনি আনেন: আল্লাহর আদেশ করা কাজের একটি। কুরতুবীও বলেন, আল্লাহর সেই দৃঢ় সংকল্প, যার আদেশ তিনি দিয়েছেন। 'আদেশ' শব্দটা অবশ্য পড়তে হবে এ আয়াতেই কুরতুবীর নিজের আরেকটি কথার পাশে রেখে: ক্ষমা করা মুস্তাহাব।"
          },
          {
            "en": "From the human side, al-Qurtubi reports under it is said: of the resolves of what is right, to which a person is guided. As-Sa'di says these are matters granted only to people of resolve and high aims, of understanding and insight. Al-Baghawi relays a reading from az-Zajjaj: the patient person is given reward for his patience, so the longing for that reward is the fuller resolve. On that reading, as this article understands it, the strength lies in what a person wants from Allah, and not in feeling nothing. The reflections on 3:186 and 31:17 take up the same phrase.",
            "bn": "দ্বিতীয়টা মানুষের দিক থেকে। কুরতুবী 'বলা হয়' দিয়ে আনেন: সঠিক কাজের সেই দৃঢ় সংকল্প, যার তাওফীক মানুষকে দেওয়া হয়। সা'দী বলেন, এসব কাজের তাওফীক পায় কেবল দৃঢ় সংকল্প ও উঁচু হিম্মতের মানুষ, যাদের বুদ্ধি ও অন্তর্দৃষ্টি আছে। বাগাভী যাজ্জাজের একটি ব্যাখ্যা আনেন: ধৈর্যশীলকে তার ধৈর্যের জন্য সওয়াব দেওয়া হয়, তাই সেই সওয়াবের আকাঙ্ক্ষাই আরও পূর্ণ সংকল্প। এ ব্যাখ্যা থেকে এ লেখা যা বোঝে: শক্তিটা থাকে মানুষ আল্লাহর কাছে কী চায় তার মধ্যে, অনুভূতিহীন হয়ে যাওয়ার মধ্যে নয়। একই কথা নিয়ে আলোচনা আছে ৩:১৮৬ ও ৩১:১৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Wiped His Sweat",
          "bn": "যিনি ঘাম মুছে উঠে দাঁড়ালেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells a short story, introduced only with the words it is told. A man insulted another in the gathering of al-Hasan. The insulted man kept holding his anger down; he sweated, and wiped the sweat away. Then he stood up and recited this verse. Al-Hasan said that, by Allah, he had grasped it and understood it, when the ignorant had let it go to waste. The story comes without a chain, and the comment is al-Hasan's own, not a word of the Prophet ﷺ.",
            "bn": "কুরতুবী ছোট একটি ঘটনা বলেন, শুরুতে শুধু এটুকু: বর্ণনা করা হয়। হাসানের মজলিসে এক লোক আরেকজনকে গালি দিল। যাঁকে গালি দেওয়া হলো তিনি রাগ চেপে রাখছিলেন, ঘামছিলেন, আর ঘাম মুছছিলেন। তারপর উঠে দাঁড়িয়ে এ আয়াত তিলাওয়াত করলেন। হাসান বললেন, আল্লাহর কসম, সে আয়াতটা ধরতে পেরেছে, বুঝতে পেরেছে, অথচ অজ্ঞরা একে নষ্ট করেছে। ঘটনাটির কোনো সনদ দেওয়া নেই। আর মন্তব্যটা হাসানের নিজের, নবী ﷺ-এর কথা নয়।"
          },
          {
            "en": "What the story keeps is the cost. Nobody in it pretends that the insult was light; the man's body shows what his tongue does not say. As it is told, no one says to him let it go, and no one in the gathering quotes the verse at him. He recites it himself, on his feet, about his own hurt. That is the difference between understanding this verse and using it. Al-Hasan's praise falls on a man who applied it to his own anger, and it gives nobody the right to recite it over another person's pain.",
            "bn": "ঘটনাটি ক্ষমার দামটা লুকায় না। গালিটা হালকা ছিল, এমন ভান এখানে কেউ করে না। মুখ যা বলছে না, লোকটির শরীর তা বলে দিচ্ছে। বর্ণনায় কেউ তাঁকে বলে না, ছেড়ে দাও। মজলিসের কেউ আয়াতটা তাঁকে শুনিয়েও দেয় না। তিনি নিজেই দাঁড়িয়ে তা পড়েছেন, নিজের কষ্ট নিয়ে। আয়াতটা বোঝা আর আয়াতটা অন্যের উপর খাটানোর মধ্যে তফাত এখানেই। হাসানের প্রশংসা পেয়েছেন এমন একজন, যিনি নিজের রাগের উপর আয়াতটা প্রয়োগ করেছেন। অন্যের যন্ত্রণার উপর এ আয়াত পড়ে শোনানোর অধিকার তাতে কারও জন্মায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Fudayl and the Wide Door",
          "bn": "ফুদাইল ও ক্ষমার চওড়া দরজা"
        },
        "p": [
          {
            "en": "Ibn Kathir brings, from Ibn Abi Hatim, some advice of al-Fudayl ibn 'Iyad for whoever is asked to listen. If a man comes to you complaining of another, say to him: my brother, pardon him, for pardon is nearer to taqwa. If he answers that his heart cannot bear to pardon, and that he will take his due as Allah commanded him, then say: if you can do that well, do it; if not, come back to the door of pardon, for it is a wide door.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ফুদাইল ইবন ইয়াযের কিছু পরামর্শ আনেন। পরামর্শটা তার জন্য, যার কাছে কেউ নালিশ নিয়ে আসে। কেউ আরেকজনের নামে অভিযোগ নিয়ে এলে তাকে বলো: ভাই, তাকে মাফ করে দাও, মাফ করা তাকওয়ার বেশি কাছাকাছি। সে যদি বলে, আমার মন ক্ষমা সইতে পারছে না, আল্লাহ যেমন আদেশ দিয়েছেন আমি সেভাবে নিজের হক আদায় করব, তাহলে বলো: ভালোভাবে করতে পারলে করো। না পারলে ক্ষমার দরজায় ফিরে এসো, কারণ সে দরজা চওড়া।"
          },
          {
            "en": "He gives his reasons too: whoever pardons and sets things right has his reward with Allah, and he who pardons sleeps on his bed at night, while he who takes his due keeps turning matters over. The heart that cannot pardon is not scolded, and the way to taking his due stays open, provided it is done well. This is also counsel for a grievance brought to a friend. Where someone describes harm that is still going on, the listener's first concern, in this article's words, is that person's safety.",
            "bn": "কারণও তিনি বলেন। যে ক্ষমা করে ও মিটমাট করে নেয়, তার প্রতিদান আল্লাহর কাছে। যে ক্ষমা করে সে রাতে নিজের বিছানায় ঘুমায়, আর যে হক আদায়ে নামে সে নানা হিসাব উল্টেপাল্টে দেখতে থাকে। যে মন ক্ষমা করতে পারছে না, তাকে বকা হয়নি। হক আদায়ের পথও খোলা থাকছে, শর্ত শুধু ভালোভাবে করা। তাছাড়া পরামর্শটা বন্ধুর কাছে আনা কোনো মনোমালিন্য নিয়ে। কেউ যদি এমন ক্ষতির কথা জানায় যা এখনো চলছে, তবে এ লেখার ভাষায়, শ্রোতার প্রথম চিন্তা হবে তার নিরাপত্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'That' Gathers Up",
          "bn": "'তা' বলতে কোন দুটি কাজ"
        },
        "p": [
          {
            "en": "Inna dhalika, indeed that: what does the small word gather up? Al-Baghawi answers, the patience and the overlooking. At-Tabari says the same at more length: his patience in it, and his forgiving the sin of the one who did him ill. So the praise rests on both together. The verse does not name a reward in its own words, and the commentators supply it. Ibn Kathir calls these appreciated and praiseworthy deeds, which carry abundant reward and fine praise. The Muyassar speaks of abundant reward and good praise in almost the same terms.",
            "bn": "ইন্না যালিকা, নিশ্চয়ই তা: ছোট এই 'তা' দিয়ে কী বোঝানো হলো? বাগাভীর উত্তর: ধৈর্য আর ছাড় দেওয়া। তাবারী একই কথা একটু খুলে বলেন: তার সেই ধৈর্য, আর যে তার সঙ্গে মন্দ করেছে তার গুনাহ মাফ করে দেওয়া। প্রশংসাটা তাই দুটোকে একসঙ্গে নিয়ে। আয়াত নিজের শব্দে কোনো প্রতিদানের নাম নেয় না, সে কথা আনেন তাফসীরকারেরা। ইবন কাসীর এগুলোকে বলেন কদর পাওয়ার মতো ও প্রশংসনীয় কাজ, যার জন্য আছে বিপুল সওয়াব ও সুন্দর প্রশংসা। মুয়াসসারও প্রায় একই ভাষায় বলে বিপুল সওয়াব ও উত্তম প্রশংসার কথা।"
          },
          {
            "en": "As-Sa'di says Allah has urged people to these matters and stressed them, and has told that only the people of patience and of great portions are given them, words that echo 41:35. Ibn Kathir also brings a report from Ahmad, found in Abu Dawud too, on being insulted and answering back. Abu Dawud states no grading, and one of its routes is mursal: the Successor who tells it does not name his source. So only its topic is mentioned here. None of this is an instruction to someone who needs protection. That Allah increases in honour whoever pardons is in Muslim (2588), given in full in the reflection on 42:40.",
            "bn": "সা'দী বলেন, আল্লাহ এসব কাজের দিকে উৎসাহ দিয়েছেন, এগুলোর উপর জোর দিয়েছেন, আর জানিয়েছেন যে ধৈর্যশীল ও বড় সৌভাগ্যের অধিকারী ছাড়া কেউ এগুলো পায় না। কথাটায় ৪১:৩৫ আয়াতের প্রতিধ্বনি আছে। অপমানের শিকার হওয়া আর তার জবাব দেওয়া নিয়ে আহমাদের একটি বর্ণনাও ইবন কাসীর আনেন, আবু দাউদেও তা আছে। আবু দাউদ এর কোনো মান উল্লেখ করেননি। এর একটি সূত্র আবার মুরসাল, অর্থাৎ বর্ণনাকারী তাবিঈ কার কাছ থেকে শুনেছেন তা বলেননি। তাই এখানে শুধু বিষয়টুকুর উল্লেখ থাকল। যার সুরক্ষা দরকার, তার জন্য এর কোনোটাই নির্দেশ নয়। যে ক্ষমা করে আল্লাহ তার সম্মান বাড়ান, এ কথা আছে মুসলিমে (২৫৮৮)। পুরো হাদীসটি আছে ৪২:৪০ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hard on the Self, Then Sweet",
          "bn": "মনের জন্য কঠিন, তারপর মিষ্টি"
        },
        "p": [
          {
            "en": "As-Sa'di does not make any of this sound easy. Giving up one's own defence, in word or in deed, is among the hardest things for the self, he writes, and patience over hurt, overlooking it, forgiving it and answering it with good is harder still. Yet it is easy for the one for whom Allah makes it easy, who strives with himself to take on the trait and asks Allah's help in it. Once the servant tastes its sweetness and sees its effects, he meets it with an open heart and delights in it. His similar words on 41:35 are in the reflection there.",
            "bn": "সা'দী এর কোনোটাকেই সহজ বলে দেখান না। তিনি লেখেন, কথায় হোক বা কাজে, নিজের পক্ষে জবাব দেওয়া ছেড়ে দেওয়া মনের জন্য সবচেয়ে কঠিন কাজগুলোর একটি। আর কষ্ট সয়ে নেওয়া, ছাড় দেওয়া, ক্ষমা করা, তার বদলে ভালো ব্যবহার করা আরও কঠিন। তবু আল্লাহ যার জন্য সহজ করে দেন, তার জন্য সহজ। সে এই গুণ আয়ত্ত করতে নিজের সঙ্গে লড়াই করে আর আল্লাহর সাহায্য চায়। তারপর বান্দা যখন এর মিষ্টতা চেখে দেখে, এর ফল টের পায়, তখন খোলা মনে একে বরণ করে নেয়, এতে আনন্দ পায়। ৪১:৩৫ আয়াতে তাঁর কাছাকাছি কথাগুলো আছে সেই আয়াতের লেখায়।"
          },
          {
            "en": "So the verse is best asked of oneself, and in small things first: a sharp word that could be returned and might be let go. It names no person or community and licenses nothing against anyone. Above all, no one may use it to silence a person who was wronged, to hurry them towards forgiving, or to shame them for seeking justice. Whoever does not forgive and takes a lawful due has 42:41 to stand on. Whoever is able to answer, and freely chooses to forgive, has Allah's own word that this belongs to the matters of resolve.",
            "bn": "তাই আয়াতটা দিয়ে নিজেকেই প্রশ্ন করা ভালো, আর শুরুটা হোক ছোট ব্যাপারে: যে কড়া কথা ফিরিয়ে দেওয়া যেত, তা হয়তো ছেড়েও দেওয়া যায়। আয়াতটি কোনো ব্যক্তি বা সম্প্রদায়ের নাম নেয় না, কারও বিরুদ্ধে কিছু করার অনুমতিও দেয় না। সবচেয়ে বড় কথা, মজলুমকে চুপ করাতে, ক্ষমার জন্য তাড়া দিতে কিংবা বিচার চাওয়ায় লজ্জা দিতে এ আয়াত কেউ ব্যবহার করতে পারে না। যে ক্ষমা না করে বৈধ পথে নিজের হক আদায় করে, তার পায়ের নিচে আছে ৪২:৪১। আর জবাবের সামর্থ্য থাকতেও যে নিজের ইচ্ছায় ক্ষমা করে, তার জন্য আছে আল্লাহর নিজের কথা: এ দৃঢ় সংকল্পের কাজ।"
          }
        ]
      }
    ]
  },
  "42:44": {
    "sections": [
      {
        "h": {
          "en": "A Turn After Pardon",
          "bn": "ক্ষমার পরেই কথার মোড়"
        },
        "p": [
          {
            "en": "Wa man yudlili llahu fa-ma lahu min waliyyin min ba'dih: and whoever Allah sends astray, for him there is no protector after Him, or after that. Wa tara z-zalimina lamma ra'awu l-'adhaba yaquluna hal ila maraddin min sabil: and you will see the wrongdoers, when they see the punishment, saying, is there any way to return, or to turn it back? The verse before, 42:43, praised whoever is patient and forgives. At-Tantawi marks the turn. After the believers, their noble qualities and their reward, the speech comes to the wrongdoers, and then to a command to answer the call of truth before the Day of Reckoning.",
            "bn": "ওয়া মাই ইউদলিলিল্লাহু ফামা লাহূ মিন ওয়ালিয়্যিম মিম বা'দিহ: আর আল্লাহ যাকে পথভ্রষ্ট করেন, তাঁর পরে, বা এর পরে, তার কোনো অভিভাবক নেই। ওয়া তারায যালিমীনা লাম্মা রাআউল আযাবা ইয়াকূলূনা হাল ইলা মারাদ্দিম মিন সাবীল: আর আপনি যালিমদের দেখবেন, শাস্তি দেখে তারা বলছে, ফিরে যাওয়ার, বা একে ফেরানোর, কোনো পথ আছে কি? আগের আয়াত ৪২:৪৩ প্রশংসা করেছিল তার, যে ধৈর্য ধরে ও ক্ষমা করে। কথার এই মোড়টা তানতাবী ধরিয়ে দেন। মুমিনদের কথা, তাদের সুন্দর গুণ আর পুরস্কারের কথা শেষ হল। এবার এল যালিমদের কথা, আর তারপর হিসাবের দিন আসার আগেই সত্যের ডাকে সাড়া দেওয়ার আদেশ।"
          },
          {
            "en": "Two commentators look for the sentence this one is joined to. Al-Alusi ties it to the end of 42:42, those will have a painful punishment, and takes the praise of patience in between as an aside. Whoever, in his reading, either stands for the wrongdoer of that verse or is left general so as to take him in first of all. Ibn 'Ashur also joins it to 42:42. He then hears the second half of our verse opening out what had been said briefly before it: in 42:35, that those who dispute Allah's signs have no place of escape, and in this verse's own first clause.",
            "bn": "বাক্যটি আগের কোন কথার সঙ্গে জোড়া, দুজন তাফসীরকার তা খুঁজে দেখেন। আলূসী একে জোড়েন ৪২:৪২ আয়াতের শেষ কথার সঙ্গে: তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। মাঝখানে ধৈর্যের যে প্রশংসা, তাঁর কাছে সেটা প্রসঙ্গক্রমে বলা কথা। তাঁর পাঠে 'যাকে' বলতে হয় ওই আয়াতের যালিমকেই বোঝানো হয়েছে, নয়তো কথাটা সাধারণ রাখা হয়েছে, যাতে সবার আগে সে-ই এর মধ্যে পড়ে। ইবন আশূরও একে ৪২:৪২ আয়াতের সঙ্গে জোড়েন। তাঁর মতে আয়াতের দ্বিতীয় অংশ আগে সংক্ষেপে বলা দুটি কথা খুলে বলছে। একটি ৪২:৩৫ আয়াতের কথা, আল্লাহর নিদর্শন নিয়ে যারা তর্ক করে তাদের পালানোর জায়গা নেই। অন্যটি এ আয়াতেরই প্রথম বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Guardian Would Do",
          "bn": "অভিভাবক থাকলে কী করতেন"
        },
        "p": [
          {
            "en": "What would a wali, a guardian or protector, have done for such a person? At-Tabari answers: take charge of him, guide him to the right way and set him straight. As-Sa'di says much the same, to take charge of his affair and guide him. Al-Baghawi gives the guardian two tasks, to see to his guidance and to keep Allah's punishment from him. Az-Zamakhshari and al-Baydawi have a helper to take charge of him. In several of these glosses the missing guardian is first of all a guide.",
            "bn": "এমন মানুষের জন্য একজন ওয়ালী, মানে অভিভাবক, কী করতে পারতেন? তাবারীর উত্তর: তার দায়িত্ব নিতেন, তাকে সঠিক পথ দেখাতেন, সোজা রাখতেন। সা'দীর কথাও প্রায় এক: তার বিষয়টা হাতে নিতেন আর তাকে পথ দেখাতেন। বাগাভী অভিভাবকের দুটি কাজের কথা বলেন, তার হেদায়েতের ভার নেওয়া আর তাকে আল্লাহর শাস্তি থেকে বাঁচানো। যামাখশারী ও বায়যাবী বলেন সাহায্যকারীর কথা, যে তার দায়িত্ব নেবে। এসব ব্যাখ্যার বেশ কয়েকটিতে অনুপস্থিত অভিভাবক সবার আগে একজন পথপ্রদর্শক।"
          },
          {
            "en": "Ibn Kathir and Ibn 'Ashur both set 18:17 beside the verse, where whoever is sent astray finds no wali murshid, no guardian who guides aright. That is the particular kind of guardianship meant at first, Ibn 'Ashur says. Then he hears more in it. It belongs to a guardian to benefit those in his charge, by directing them and by pulling them out of trouble. To say that there is no guardian is to hint that every means of rescue is missing, from the straying itself and from what comes after it.",
            "bn": "ইবন কাসীর ও ইবন আশূর দুজনেই আয়াতটির পাশে রাখেন ১৮:১৭। সেখানে পথভ্রষ্ট ব্যক্তি কোনো ওয়ালী মুরশিদ পায় না, মানে সঠিক পথ দেখানোর মতো অভিভাবক পায় না। ইবন আশূর বলেন, এখানে প্রথমত এই বিশেষ অভিভাবকত্বই উদ্দেশ্য। এরপর তিনি কথাটার ভেতরে আরও কিছু শোনেন। অভিভাবকের কাজই হল তার দায়িত্বে থাকা মানুষের উপকার করা, তাকে দিশা দেওয়া, বিপদ থেকে টেনে তোলা। তাই অভিভাবক নেই বললে ইঙ্গিতে বলা হয়, উদ্ধারের কোনো উপায়ই নেই, না ভ্রষ্টতা থেকে, না তার পরিণাম থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ends for One Pronoun",
          "bn": "এক সর্বনাম, দুই গন্তব্য"
        },
        "p": [
          {
            "en": "Min ba'dihi, after Him or after it, ends in a small pronoun. After whom, or after what? Ibn 'Ashur refers it to Allah's name and explains ba'd, after, as carrying the sense of besides. He compares 45:23, where it is asked who will guide such a person after Allah. Heard this way, the line says that no one but Allah could be that person's guide.",
            "bn": "মিম বা'দিহি শেষ হয়েছে ছোট্ট একটি সর্বনাম দিয়ে। কার পরে, নাকি কীসের পরে? ইবন আশূর সর্বনামটি ফেরান আল্লাহর নামের দিকে। বা'দ শব্দের মূল অর্থ পরে, কিন্তু তাঁর মতে এখানে তা এসেছে 'ছাড়া' অর্থে। তুলনা হিসেবে তিনি আনেন ৪৫:২৩, যেখানে প্রশ্ন করা হয়েছে, আল্লাহর পরে কে তাকে পথ দেখাবে? এভাবে শুনলে কথাটা দাঁড়ায়, আল্লাহ ছাড়া আর কেউ তার পথপ্রদর্শক হতে পারে না।"
          },
          {
            "en": "At-Tantawi also gives Allah first, then reports, under it is said, that the pronoun goes back to the forsaking understood from the verb. Al-Alusi gives the same two, and notes that with the first a word has to be supplied: after Allah has forsaken him. At-Tabari, al-Baghawi and ar-Razi spell it out as after Allah's sending him astray. One reading asks who else there is. The other asks what is left once that has happened. This page keeps both.",
            "bn": "তানতাবীও প্রথমে আল্লাহর কথাই বলেন। তারপর 'বলা হয়' বলে আরেকটি মত আনেন: সর্বনামটি ফিরেছে ক্রিয়ার ভেতরে থাকা খিযলানের দিকে, মানে আল্লাহর সাহায্য তুলে নেওয়ার দিকে। আলূসীও এই দুটি মত দেন। তাঁর মতে প্রথমটি নিলে একটি শব্দ ধরে নিতে হয়: আল্লাহ তাকে সাহায্যহীন ছেড়ে দেওয়ার পর। তাবারী, বাগাভী ও রাযী খুলে বলেন, আল্লাহ তাকে পথভ্রষ্ট করার পর। এক পাঠের প্রশ্ন, আর কে আছে? অন্য পাঠের প্রশ্ন, এরপর আর কী বাকি থাকে? এখানে দুটিই রাখা হল।"
          }
        ]
      },
      {
        "h": {
          "en": "Forsaken, and Because of What",
          "bn": "সাহায্য উঠে যায় কেন"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verb as khadhalahu: Allah forsook him, leaving him without help towards right direction. Al-Qurtubi, az-Zamakhshari and at-Tantawi use the same verb. Three commentators add a cause, and it lies on the human side. As-Sa'di and al-Muyassar write: because of his wrongdoing. At-Tantawi says: because of his swerving, and his preferring error to right direction. Al-Qurtubi describes the person. He turned away from the Prophet ﷺ in what he was called to, faith in Allah and al-mawadda fi l-qurba, the affection named in 42:23. He did not believe him about the resurrection, or that the enjoyment of this world is little.",
            "bn": "তাবারী ক্রিয়াটির অর্থ করেন খাযালাহু: আল্লাহ তাকে ছেড়ে দিয়েছেন, সঠিক দিশা পাওয়ার সাহায্য আর দেননি। কুরতুবী, যামাখশারী ও তানতাবীও একই ক্রিয়া আনেন। তিনজন তাফসীরকার এর কারণও বলেন, আর সে কারণ মানুষের দিকেই। সা'দী ও মুয়াসসার লেখেন: তার যুলুমের কারণে। তানতাবী বলেন: তার বেঁকে যাওয়ার কারণে, আর হেদায়েতের বদলে ভ্রান্তিকে বেছে নেওয়ার কারণে। কুরতুবী মানুষটির পরিচয় দেন। নবী ﷺ তাকে ডেকেছিলেন আল্লাহর প্রতি ঈমানের দিকে আর আল-মাওয়াদ্দাতা ফিল কুরবার দিকে, যে ভালোবাসার কথা আছে ৪২:২৩ আয়াতে। সে মুখ ফিরিয়ে নিয়েছে। পুনরুত্থানের কথায় সে তাঁকে বিশ্বাস করেনি, দুনিয়ার ভোগ যে সামান্য, সে কথাতেও না।"
          },
          {
            "en": "The person al-Qurtubi describes was called first, and refused. Ibn 'Ashur makes the calling explicit: Allah invited people to guidance through His messengers and His laws, and he cites 10:25, Allah calls to the home of peace and guides whom He wills to a straight path. How His will and a person's own choice meet is a question the reflection on 42:46 leaves open, and this one does too. One thing can be said simply. None of the commentaries read here tells a reader to conclude that he himself is the one meant.",
            "bn": "কুরতুবী যার কথা বলছেন, তাকে আগে ডাকা হয়েছিল, তারপর সে ফিরিয়ে দিয়েছে। এই ডাকের কথা ইবন আশূর স্পষ্ট করেই বলেন: আল্লাহ তাঁর রাসূলদের ও শরীআতের মাধ্যমে মানুষকে হেদায়েতের দিকে ডেকেছেন। দলিল হিসেবে তিনি আনেন ১০:২৫, আল্লাহ শান্তির ঘরের দিকে ডাকেন, আর যাকে চান সরল পথ দেখান। আল্লাহর ইচ্ছা আর মানুষের নিজের বেছে নেওয়া কোথায় গিয়ে মেলে, ৪২:৪৬ আয়াতের আলোচনা সে প্রশ্ন খোলা রেখেছে, এখানেও তা খোলা থাকল। তবে একটা কথা সোজাসুজি বলা যায়। এখানে পড়া কোনো তাফসীরই পাঠককে বলে না যে, ধরে নিন আয়াতটা আপনাকে নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Eyes Are Called On",
          "bn": "কার চোখকে ডাকা হচ্ছে"
        },
        "p": [
          {
            "en": "Wa tara, and you will see. Who is spoken to? At-Tabari supplies the name, O Muhammad, and al-Muyassar has O Messenger. At-Tantawi hears any person of understanding. Ibn 'Ashur allows two answers. The words may be addressed to no one in particular, because the state of these people will be so plain that no single viewer has it to himself. Or they may be addressed to the Prophet ﷺ, to console him for the denial he had met from them.",
            "bn": "ওয়া তারা, আর আপনি দেখবেন। কাকে বলা হচ্ছে? তাবারী নামটাই বসিয়ে দেন, হে মুহাম্মাদ। মুয়াসসারে আছে, হে রাসূল। তানতাবীর কাছে কথাটা বিবেকবান যে কোনো মানুষকে বলা। ইবন আশূর দুটি উত্তরের সুযোগ রাখেন। হতে পারে নির্দিষ্ট কাউকে বলা হয়নি, কারণ এদের অবস্থা সেদিন এতই প্রকাশ্য হবে যে তা কোনো একজনের একার দেখার বিষয় থাকবে না। আবার হতে পারে কথাটা নবী ﷺ-কে বলা, এদের কাছ থেকে তিনি যে অস্বীকৃতি পেয়েছেন, তার জন্য তাঁকে সান্ত্বনা দিতে।"
          },
          {
            "en": "Why does the verse not simply say, and the wrongdoers will say? Ibn 'Ashur asks this too. Telling their state comes first, he answers, and causing wonder at it second, and you will see is there so that people take a lesson from it. As-Sa'di calls the sight dreadful and hard, with great remorse showing on them and grief over what they had done before. Nothing in these comments invites anyone to enjoy the scene.",
            "bn": "আয়াতটি সরাসরি কেন বলল না, যালিমরা বলবে? ইবন আশূর এ দিকটাও ধরেন। তাঁর কথায়, প্রথম উদ্দেশ্য এদের অবস্থা জানানো, দ্বিতীয় উদ্দেশ্য তা দেখে বিস্ময় জাগানো। আর 'আপনি দেখবেন' বলা হয়েছে, যাতে মানুষ এদের অবস্থা থেকে শিক্ষা নেয়। সা'দী দৃশ্যটিকে বলেন ভয়াবহ ও কঠিন। এদের চেহারায় ফুটে ওঠে গভীর অনুতাপ, আর আগে যা করে এসেছে তার জন্য দুঃখ। এসব ব্যাখ্যার কোথাও দৃশ্যটা উপভোগ করার ডাক নেই।"
          },
          {
            "en": "And who are the wrongdoers? At-Tabari, al-Qurtubi and al-Muyassar say the disbelievers. Ibn Kathir says those who associate partners with Allah, and ash-Shawkani adds that they deny the resurrection. The same root was used two verses earlier of those who wrong people and overstep on the earth, and al-Alusi's way of joining the verses keeps that oppressor in view. This page therefore hears the word twice: as a name for a state of disbelief, and as a reminder of harm done to others.",
            "bn": "আর এই যালিম কারা? তাবারী, কুরতুবী ও মুয়াসসার বলেন, কাফিররা। ইবন কাসীর বলেন, যারা আল্লাহর সঙ্গে শরিক করে। শাওকানী যোগ করেন, যারা পুনরুত্থান অস্বীকার করে। দুই আয়াত আগে এই একই ধাতু এসেছে তাদের জন্য, যারা মানুষের উপর যুলুম করে আর যমীনে সীমা ছাড়িয়ে যায়। আলূসী যেভাবে আয়াতগুলো জোড়েন, তাতে সেই অত্যাচারীও চোখের সামনে থেকে যায়। আমাদের কানে তাই শব্দটা দুভাবে বাজে: কুফরের অবস্থার নাম হিসেবে, আবার মানুষের উপর করা অন্যায়ের কথা মনে করিয়ে দেওয়া হিসেবেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Yet Seen, Already Certain",
          "bn": "এখনো আসেনি, তবু নিশ্চিত"
        },
        "p": [
          {
            "en": "Lamma ra'aw, when they saw: the verb is past, though the sight still lies ahead. Al-Baydawi and al-Alusi give the reason briefly: it marks the thing as certain. Ibn 'Ashur explains more fully. What is to come is likened to what has passed because it is just as sure to happen, and you will see, standing beside it, shows that the future is meant. So the reader is told of it as something settled, while still living on the near side of it.",
            "bn": "লাম্মা রাআউ, যখন তারা দেখল। ক্রিয়াটি অতীতের, অথচ দেখাটা এখনো সামনে। বায়যাবী ও আলূসী সংক্ষেপে কারণ বলেন: ঘটনাটা যে নিশ্চিত, এতে তা-ই বোঝানো হয়েছে। ইবন আশূর আরেকটু খুলে বলেন। যা আসছে, তাকে যা ঘটে গেছে তার মতো করে বলা হয়েছে, কারণ তা ঘটা ততটাই নিশ্চিত। আর পাশেই থাকা 'আপনি দেখবেন' কথাটা বুঝিয়ে দেয় যে ভবিষ্যৎই উদ্দেশ্য। পাঠক তাই শোনেন স্থির হয়ে যাওয়া এক ঘটনার কথা, অথচ তিনি নিজে এখনো তার এপারেই আছেন।"
          },
          {
            "en": "When does the sight come? At-Tabari, Ibn Kathir, al-Baghawi, al-Muyassar and at-Tantawi say on the Day of Resurrection. Al-Qurtubi explains the punishment as Jahannam, then records, under it is said, that they saw it at death. Ash-Shawkani has a similar pair. The plea of a dying person is the subject of the reflection on 23:99. Whoever is grieving for someone need not place them in this scene, for the verse does not say what any particular person saw.",
            "bn": "দেখাটা কখন? তাবারী, ইবন কাসীর, বাগাভী, মুয়াসসার ও তানতাবী বলেন, কিয়ামতের দিন। কুরতুবী শাস্তির ব্যাখ্যা করেন জাহান্নাম, তারপর 'বলা হয়' বলে আরেকটি মত আনেন: তারা তা দেখেছে মৃত্যুর সময়। শাওকানীর কাছেও এমন দুটি মত আছে। মৃত্যুপথযাত্রীর আকুতির কথা আছে ২৩:৯৯ আয়াতের আলোচনায়। প্রিয়জন হারিয়ে যিনি শোকে আছেন, তাঁর এ দৃশ্যে সেই মানুষটিকে বসানোর দরকার নেই। নির্দিষ্ট কোনো মানুষ কী দেখেছে, আয়াতটি তা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Maradd May Mean",
          "bn": "মারাদ্দ শব্দের দুই অর্থ"
        },
        "p": [
          {
            "en": "Hal ila maraddin min sabil. Maradd is a noun from radd, sending back. As-Suddi, in at-Tabari's report, completes the question: to the world. Ibn Kathir, al-Baghawi, al-Qurtubi and most of the others read it so, and as-Sa'di widens sabil to any road or device by which they might return. Ibn 'Ashur and al-Alusi allow a second sense beside the first: pushing back. Is there any way to turn this punishment from us? Ibn 'Ashur compares 52:7 and 52:8, where the punishment of your Lord will surely fall and nothing can repel it.",
            "bn": "হাল ইলা মারাদ্দিম মিন সাবীল। মারাদ্দ এসেছে রাদ্দ থেকে, যার অর্থ ফেরত পাঠানো। তাবারীর বর্ণনায় সুদ্দী প্রশ্নটা পূর্ণ করেন: দুনিয়ার দিকে। ইবন কাসীর, বাগাভী, কুরতুবী আর বাকিদের বেশির ভাগই এভাবে পড়েন। সা'দী সাবীল শব্দকে আরও ছড়িয়ে দেন: ফিরে যাওয়ার যে কোনো পথ বা কৌশল। ইবন আশূর ও আলূসী এর পাশে দ্বিতীয় একটি অর্থেরও সুযোগ রাখেন, ঠেকিয়ে দেওয়া। তখন প্রশ্নটা হয়, এই শাস্তি আমাদের থেকে সরানোর কোনো পথ আছে কি? ইবন আশূর তুলনা করেন ৫২:৭ ও ৫২:৮ আয়াতের সঙ্গে: আপনার রবের শাস্তি অবশ্যই আসবে, তা ঠেকানোর কেউ নেই।"
          },
          {
            "en": "Is it a request at all? At-Tabari hears one, spoken to their Lord: have we, O Lord, any way? Ibn 'Ashur hears the question word hal as a denial, and points to the extra min before sabil, which Arabic uses after a negative. On his reading they are saying, in the form of a question, that there is no way. Al-Alusi notes that both nouns are left indefinite for emphasis. As this page hears it, any return would do for them, by any road. In 40:11 nearly the same question asks for a way out; the reflection there takes it up.",
            "bn": "এটা কি আদৌ কোনো আবেদন? তাবারীর কানে আবেদনই, রবের কাছে: হে রব, আমাদের কি কোনো পথ আছে? ইবন আশূর 'হাল' শব্দটিকে শোনেন অস্বীকার হিসেবে। তিনি দেখান, সাবীলের আগে একটি বাড়তি 'মিন' এসেছে, আরবিতে যা না-বোধক কথার পরে বসে। তাঁর পাঠে তারা প্রশ্নের ভঙ্গিতে আসলে বলছে, কোনো পথ নেই। আলূসী খেয়াল করেন, দুটি বিশেষ্যই অনির্দিষ্ট রাখা হয়েছে কথাটায় জোর দিতে। আমাদের কানে কথাটা এমন শোনায়: যে কোনো ফেরা হলেই তাদের চলে, যে কোনো পথে। ৪০:১১ আয়াতে প্রায় একই প্রশ্ন আসে বেরিয়ে যাওয়ার পথ নিয়ে, সে আলোচনা সেখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Amends Out of Season",
          "bn": "শোধরানোর মৌসুম পেরিয়ে"
        },
        "p": [
          {
            "en": "At-Tabari sets 32:12 beside the verse, where the guilty hang their heads before their Lord and say that now they have seen and heard. His comment is brief: these wretched ones, al-masakin, asked to make amends at a time that is not the time for amends. To our ear there is pity in the word he chose. As-Sa'di calls it a request for something impossible. Al-Qurtubi and al-Muyassar add that they are not answered.",
            "bn": "তাবারী আয়াতটির পাশে রাখেন ৩২:১২। সেখানে অপরাধীরা রবের সামনে মাথা নিচু করে বলে, এবার আমরা দেখলাম, শুনলাম। তাঁর মন্তব্য ছোট: এই মিসকীনরা নিজেদের শোধরানোর সুযোগ চাইল এমন সময়ে, যা শোধরানোর সময় নয়। তাঁর বেছে নেওয়া মিসকীন শব্দে আমাদের কানে একটু মায়াই বাজে। সা'দী বলেন, এটা অসম্ভব জিনিস চাওয়া। কুরতুবী ও মুয়াসসার জানান, তাদের এই চাওয়া কবুল করা হয় না।"
          },
          {
            "en": "What would they do with a return? Act in obedience to Allah, say al-Qurtubi and al-Muyassar. Believe and do good, says al-Alusi. Do other than what we used to do, say as-Sa'di and at-Tantawi, close to the plea of 35:37. Ibn Kathir reads on to 6:27 and 6:28, where such a promise is not taken as true; the reflection on 6:28 explains why. Nothing on that list, this page would add, needs a second life. Faith, obedience and one changed habit are open to anyone who is alive today.",
            "bn": "ফিরতে পারলে তারা কী করত? কুরতুবী ও মুয়াসসার বলেন, আল্লাহর আনুগত্যে আমল করত। আলূসী বলেন, ঈমান আনত আর নেক কাজ করত। সা'দী ও তানতাবীর ভাষায়, আগে যা করতাম তার বদলে অন্য কিছু করতাম। ৩৫:৩৭ আয়াতের আকুতিও এর কাছাকাছি। ইবন কাসীর এখান থেকে যান ৬:২৭ ও ৬:২৮ আয়াতে, যেখানে এমন প্রতিশ্রুতিকে সত্য বলে ধরা হয়নি। কেন হয়নি, তা আছে ৬:২৮ আয়াতের আলোচনায়। আমরা শুধু এটুকু যোগ করি: এই তালিকার কোনো কিছুর জন্যই দ্বিতীয় জীবন লাগে না। ঈমান, আনুগত্য, একটা অভ্যাস বদলানো, আজ যে বেঁচে আছে তার জন্য সবই খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "For Someone Who Feels Lost",
          "bn": "নিজেকে হারানো মনে হলে"
        },
        "p": [
          {
            "en": "Someone may read the opening words and fear that they have been written about him. The verse does not tell him so, and he has no way of knowing it. The people in it have already seen the punishment; he has not. This same surah says that Allah accepts repentance from His servants, in 42:25, and that He guides to Himself whoever turns back to Him, in 42:13. In 42:47 it calls out: respond to your Lord before a Day comes. If the fear of being astray makes a person ask for guidance, the fear has done him good.",
            "bn": "প্রথম কথাগুলো পড়ে কারও ভয় হতে পারে, এ বুঝি আমাকে নিয়েই লেখা। আয়াতটি তাকে এমন কথা বলে না, আর তার নিজেরও তা জানার উপায় নেই। আয়াতের মানুষগুলো শাস্তি দেখে ফেলেছে, সে দেখেনি। এই সূরাই ৪২:২৫ আয়াতে বলে, আল্লাহ তাঁর বান্দাদের তওবা কবুল করেন। ৪২:১৩ আয়াতে বলে, যে তাঁর দিকে ফেরে, তিনি তাকে নিজের দিকে পথ দেখান। আর ৪২:৪৭ ডাক দেয়: সেই দিন আসার আগেই তোমাদের রবের ডাকে সাড়া দাও। পথ হারানোর ভয় যদি কাউকে হেদায়েত চাইতে শেখায়, তবে সে ভয় তার উপকারই করেছে।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. Two general narrations in Sahih Muslim, not tied to it, speak to the same fear. In one (2577), from Abu Dharr (RA), Allah tells His servants that all of them are astray except those He has guided, and that they should ask Him for guidance and He will guide them; the reflection on 10:44 gives the words. In the other (2759), from Abu Musa (RA), Allah holds out His hand by night and by day so that those who did wrong may repent, until the sun rises from the west. Its wording is in the reflection on 28:67.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না। তবে সহীহ মুসলিমের দুটি সাধারণ হাদীস এই ভয়েরই জবাব দেয়, যদিও সেগুলো এ আয়াতের সঙ্গে বাঁধা নয়। একটি (২৫৭৭) আবু যার (রাঃ)-এর বর্ণনা। সেখানে আল্লাহ বান্দাদের জানান, তিনি যাদের পথ দেখিয়েছেন তারা ছাড়া সবাই পথহারা, তাই তারা যেন তাঁর কাছেই হেদায়েত চায়, তিনি তাদের পথ দেখাবেন। কথাগুলো আছে ১০:৪৪ আয়াতের আলোচনায়। অন্যটি (২৭৫৯) আবু মূসা (রাঃ)-এর বর্ণনা। আল্লাহ রাতে ও দিনে তাঁর হাত বাড়িয়ে রাখেন, যাতে গুনাহগার তওবা করে, সূর্য পশ্চিম দিক থেকে ওঠা পর্যন্ত। এর ভাষ্য আছে ২৮:৬৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse describes the wrongdoers at the sight of the punishment. It names no one, and it licenses nothing against any living person or community. Nobody may say of a child who has drifted, a friend who has stopped praying, or a whole people, that Allah has sent them astray for good. Nobody may say it of himself either. Ask the verse's question tonight, in one plain sentence to Allah, and then take a first step: give back what was taken, leave one wrong, pray the next prayer.",
            "bn": "আয়াতটি যালিমদের সেই মুহূর্তের কথা বলে, যখন শাস্তি তাদের চোখের সামনে। এখানে কারও নাম নেই, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। যে সন্তান দূরে সরে গেছে, যে বন্ধু নামায ছেড়ে দিয়েছে, কিংবা গোটা কোনো জাতি, কারও সম্পর্কেই বলা চলে না যে আল্লাহ তাকে চিরদিনের জন্য পথভ্রষ্ট করেছেন। নিজের সম্পর্কেও না। আয়াতের প্রশ্নটা আপনি আজ রাতেই করুন, আল্লাহর কাছে সোজা একটি বাক্যে। তারপর প্রথম পা ফেলুন: যা নিয়েছিলেন ফিরিয়ে দিন, একটা অন্যায় ছাড়ুন, পরের ওয়াক্তের নামাযটা পড়ুন।"
          }
        ]
      }
    ]
  },
  "42:45": {
    "sections": [
      {
        "h": {
          "en": "From a Plea to a Showing",
          "bn": "ফেরার আর্জির পর হাজিরা"
        },
        "p": [
          {
            "en": "Wa tarahum yu'raduna 'alayha: and you will see them being presented to it. The verse carries on a scene that 42:44 opened. There the wrongdoers saw the punishment and asked whether there was any way back. No answer is given; what is shown next is their being brought up to the Fire itself. At-Tabari names the person addressed: you, O Muhammad, will see the wrongdoers presented to the Fire. Al-Muyassar likewise reads it as spoken to the Messenger.",
            "bn": "ওয়া তারাহুম ইউ'রাদূনা 'আলাইহা: আর তুমি তাদের দেখবে, তাদের এর সামনে হাজির করা হচ্ছে। দৃশ্যটা শুরু হয়েছিল ৪২:৪৪ আয়াতে। সেখানে যালিমরা শাস্তি দেখে জিজ্ঞেস করেছিল, ফিরে যাওয়ার কোনো পথ আছে কি? কোনো জবাব আসে না। এর পরে দেখানো হয় তাদের সরাসরি আগুনের সামনে হাজির করা। কাকে সম্বোধন করা হচ্ছে, তাবারী তা বলে দেন: হে মুহাম্মাদ, তুমি যালিমদের দেখবে, তাদের আগুনের সামনে পেশ করা হচ্ছে। মুয়াসসারও একে রাসূলের প্রতি সম্বোধন হিসেবেই পড়ে।"
          },
          {
            "en": "Al-Qurtubi stops on a point of grammar. The pronoun in 'alayha is feminine, though the thing just mentioned was al-'adhab, the punishment, a masculine noun. He explains that the punishment is referred to with the feminine because that punishment is the Fire, or Jahannam if you prefer; had the wording followed the word itself, it would have said 'alayhi. Ibn Kathir, al-Baghawi and as-Sa'di gloss the pronoun the same way: onto the Fire.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি খুঁটিনাটিতে থামেন। 'আলাইহা শব্দের সর্বনামটি স্ত্রীলিঙ্গ, অথচ ঠিক আগে উল্লেখ হয়েছে আল-'আযাব, শাস্তি, যা পুংলিঙ্গ শব্দ। তাঁর ব্যাখ্যা: শাস্তিকে স্ত্রীলিঙ্গ দিয়ে বোঝানো হয়েছে, কারণ সেই শাস্তিই তো আগুন, চাইলে বলুন জাহান্নাম। শব্দের দিকে খেয়াল রাখলে বলা হত 'আলাইহি। ইবন কাসীর, বাগাভী আর সা'দী সবাই সর্বনামটির অর্থ করেন একইভাবে: আগুনের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Showing, and Where",
          "bn": "কোন হাজিরা, কোথায়"
        },
        "p": [
          {
            "en": "Who is shown, and when? Al-Qurtubi sets out three answers. The first, which he says most hold, is that these are all the idolaters, presented to Jahannam as they are led off towards it. The second, which he attributes to Ibn Mas'ud, limits the verse to the people of Pharaoh: their spirits, the report says, are held inside black birds that go to Jahannam morning and evening, and that is their being presented to it. The third places the scene in the grave.",
            "bn": "কাদের হাজির করা হচ্ছে, আর কখন? কুরতুবী তিনটি জবাব দেন। প্রথমটি, যা তাঁর ভাষায় অধিকাংশের মত: এরা সব মুশরিক, জাহান্নামের দিকে নিয়ে যাওয়ার সময় তাদের তার সামনে পেশ করা হবে। দ্বিতীয়টি তিনি ইবন মাসউদ (রাঃ)-এর নামে আনেন। এ মতে আয়াতটি বিশেষ করে ফেরাউনের লোকদের নিয়ে। বর্ণনাটি বলে, তাদের রূহ কালো পাখির পেটে আটকে রাখা হয়, সেগুলো সকাল-সন্ধ্যা জাহান্নামের কাছে যায়, আর এটাই তাদের হাজিরা। তৃতীয় মত দৃশ্যটিকে কবরের ভেতরে রাখে।"
          },
          {
            "en": "On that third view, the idolaters in general have their sins shown to them in their graves and are themselves shown the punishment there; al-Qurtubi says this is the sense of what Abu al-Hajjaj said. The same words, yu'raduna 'alayha, recur in 40:46, where the people of Pharaoh are exposed to the Fire morning and evening before the Hour comes. The other commentators fetched for this verse do not raise the question. Al-Qurtubi lists the three views and does not choose between them.",
            "bn": "এ তৃতীয় মত অনুযায়ী সাধারণ মুশরিকদের কবরে তাদের গুনাহ তাদের সামনে তুলে ধরা হয়, আর সেখানেই তাদের শাস্তির সামনে হাজির করা হয়। কুরতুবী বলেন, আবুল হাজ্জাজের কথার মর্ম এটাই। ইউ'রাদূনা 'আলাইহা, এই একই শব্দ আবার এসেছে ৪০:৪৬ আয়াতে। সেখানে কিয়ামত আসার আগে ফেরাউনের লোকদের সকাল-সন্ধ্যা আগুনের সামনে পেশ করা হয়। এ আয়াতের জন্য আনা অন্য তাফসীরগুলো প্রশ্নটা তোলেই না। কুরতুবী তিনটি মত পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowed Down, Far Too Late",
          "bn": "মাথা নোয়ানো, অনেক দেরিতে"
        },
        "p": [
          {
            "en": "Khashi'ina mina adh-dhull: humbled by disgrace. At-Tabari glosses it as submissive and abased, and cites as-Suddi for submissive from disgrace. Ibn Zayd, in his report, defines khushu' as fear and dread of Allah, and says the fear that came down on them abased them and they bowed to it. Al-Qurtubi calls khushu' brokenness and lowliness. As-Sa'di separates inner from outer: you see their bodies humbled by the disgrace that is in their hearts.",
            "bn": "খাশি'ঈনা মিনায যুল্ল: অপমানে অবনত। তাবারী এর অর্থ করেন বশীভূত ও লাঞ্ছিত, আর সুদ্দীর বর্ণনা আনেন: অপমানে নত। তাবারীর বর্ণনায় ইবন যায়দ খুশূ'র সংজ্ঞা দেন আল্লাহর ভয় ও আতঙ্ক। তিনি আরও বলেন, যে ভয় তাদের উপর নেমে এসেছে তা-ই তাদের লাঞ্ছিত করেছে, আর তারা তার সামনে নুয়ে পড়েছে। কুরতুবীর কাছে খুশূ' মানে ভেঙে পড়া আর হীনতা। সা'দী ভেতর আর বাইরে আলাদা করেন: তাদের দেহ নত, কারণ অপমান বাসা বেঁধেছে তাদের অন্তরে।"
          },
          {
            "en": "Ibn Kathir names where the disgrace comes from: their past disobedience to Allah. Al-Qurtubi notes a question of pausing. Some reciters stop at khashi'in, so that min adh-dhull attaches to what follows, they look out of disgrace; others attach it to khashi'in itself. He gives both without choosing. A reader may set beside this 23:2, where khushu' is praised in believers at prayer. The posture there was chosen. Here it is forced on people at the edge of the Fire, when it can no longer change anything.",
            "bn": "অপমানটা কোথা থেকে এল, ইবন কাসীর তা বলে দেন: আল্লাহর প্রতি তাদের আগের নাফরমানি থেকে। কুরতুবী থামার জায়গা নিয়ে একটি প্রশ্নও উল্লেখ করেন। কোনো কোনো কারী খাশি'ঈন শব্দে থামেন, তখন মিনায যুল্ল জুড়ে যায় পরের অংশের সঙ্গে: অপমানের কারণে তারা তাকায়। অন্যরা একে খাশি'ঈন শব্দের সঙ্গেই রাখেন। কুরতুবী দুটোই দেন, কোনোটি বেছে নেন না। পাঠক এর পাশে রাখতে পারেন ২৩:২ আয়াত, যেখানে নামাযে মুমিনদের খুশূ'র প্রশংসা করা হয়েছে। সেখানে এই নতি ছিল স্বেচ্ছায়। এখানে তা চাপিয়ে দেওয়া হয়েছে আগুনের কিনারায়, যখন আর কিছুই বদলানোর উপায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings of One Glance",
          "bn": "এক চাহনির দুই পাঠ"
        },
        "p": [
          {
            "en": "Yanzuruna min tarfin khafiyy: they look from a hidden glance. At-Tabari says plainly that the people of interpretation differed over the phrase. Some said it means a humiliated glance, as though the eye had grown hidden from abasement. He reports this from Ibn 'Abbas, who said that by khafiyy is meant dhalil, humiliated, and from Mujahid, who gave the same single word. Al-Qurtubi gives Ibn 'Abbas as saying with a withered, humiliated glance.",
            "bn": "ইয়ানযুরূনা মিন তারফিন খাফিয়্য: তারা তাকায় লুকানো চাহনিতে। তাবারী সোজাসুজি বলেন, তাফসীরকারেরা এ অংশের অর্থে ভিন্নমত পোষণ করেছেন। কেউ বলেছেন, এর অর্থ লাঞ্ছিত চাহনি, যেন অপমানে চোখটাই লুকিয়ে গেছে। এ মত তিনি আনেন ইবন আব্বাস (রাঃ) থেকে, যিনি বলেছেন খাফিয়্য মানে যালীল, লাঞ্ছিত। মুজাহিদ থেকেও তিনি একই এক শব্দের ব্যাখ্যা আনেন। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন: নিস্তেজ, লাঞ্ছিত চাহনিতে।"
          },
          {
            "en": "Others said it means they steal looks. At-Tabari reports this from Qatada and from as-Suddi in identical words: yusariquna an-nazar, they steal glances. Al-Qurtubi gives it from Qatada, as-Suddi, al-Qurazi and Sa'id ibn Jubayr, with the reason: from the severity of their fear. As-Sa'di says they look at the Fire stealthily and sidelong, out of awe and fear of it. Ibn Kathir joins the two readings, explaining Mujahid's humiliated as stealing glances at the Fire because they are afraid of it.",
            "bn": "অন্যরা বলেছেন, এর অর্থ তারা চুরি করে তাকায়। তাবারী এটি কাতাদা আর সুদ্দী থেকে হুবহু একই ভাষায় আনেন: ইউসারিকূনান নাযার, তারা চোরা চোখে তাকায়। কুরতুবী এ মত দেন কাতাদা, সুদ্দী, কুরাযী আর সাঈদ ইবন জুবাইরের নামে, সঙ্গে কারণও: প্রচণ্ড ভয়ের কারণে। সা'দীর ভাষায় তারা আগুনের দিকে তাকায় লুকিয়ে, বাঁকা চোখে, তার ভয়াবহতা আর আতঙ্কে। ইবন কাসীর দুই পাঠকে মিলিয়ে দেন। মুজাহিদের 'লাঞ্ছিত' কথাটার ব্যাখ্যা তিনি করেন এভাবে: ভয়ে তারা আগুনের দিকে চোরা চোখে তাকায়।"
          },
          {
            "en": "Al-Baghawi joins them in the same way: their look is faint because of the disgrace on them, and they steal glances at the Fire in fear of it and in their own abasement. At-Tabari, however, chooses. The correct view, he says, is the one from Ibn 'Abbas and Mujahid: they look at the Fire with a humiliated glance, which Allah described as hidden because of the abasement that had mounted them, until their eyes almost sank in and were gone. Al-Muyassar's gloss sits close to his: a humiliated, weak glance.",
            "bn": "বাগাভীও একইভাবে দুটোকে মেলান: তাদের উপর চেপে থাকা অপমানের কারণে দৃষ্টি ক্ষীণ, আর ভয়ে ও নিজেদের হীনতায় তারা আগুনের দিকে চোরা চোখে তাকায়। তাবারী কিন্তু একটি বেছে নেন। তাঁর মতে সঠিক কথা ইবন আব্বাস (রাঃ) আর মুজাহিদের মত: তারা লাঞ্ছিত চাহনিতে আগুনের দিকে তাকায়। আল্লাহ সে চাহনিকে লুকানো বলেছেন, কারণ অপমান তাদের এমনভাবে চেপে বসেছে যে চোখ প্রায় কোটরে ঢুকে হারিয়ে যাওয়ার দশা। মুয়াসসারের ব্যাখ্যা তাঁর কাছাকাছি: লাঞ্ছিত, দুর্বল চাহনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Eye, Heart and a Preposition",
          "bn": "চোখ, অন্তর আর একটি অব্যয়"
        },
        "p": [
          {
            "en": "The grammarians, at-Tabari reports, differed as well. A Basran grammarian took tarf as the eye itself: their looking is from a weak eye. Yunus held that min tarf works like bi-tarf, with a glance, as Arabs say both struck him in the sword and with the sword. Another said the glance is hidden because the man does not open his eyes and looks with only part of them. Al-Qurtubi adds al-Akhfash to Yunus, and al-Baghawi gives both of the last readings without names.",
            "bn": "তাবারী জানান, ভাষাবিদরাও ভিন্নমত করেছেন। বসরার এক ব্যাকরণবিদ তারফ বলতে চোখটাকেই ধরেছেন, অর্থাৎ তারা তাকায় দুর্বল চোখে। ইউনুসের মতে মিন তারফ আসলে বি-তারফ, চাহনি দিয়ে। আরবরা যেমন তলোয়ার 'মধ্যে' মারা আর তলোয়ার 'দিয়ে' মারা, দুভাবেই বলে। আরেকজন বলেছেন, চাহনিকে লুকানো বলা হয়েছে কারণ লোকটি চোখ পুরো খোলে না, চোখের একটু অংশ দিয়ে তাকায়। কুরতুবী ইউনুসের সঙ্গে আখফাশের নামও যোগ করেন। বাগাভী শেষের দুটি ব্যাখ্যাই দেন, কারও নাম ছাড়া।"
          },
          {
            "en": "A further reading says they look at the Fire with their hearts, because they are gathered blind. The sources differ on whose view this is. At-Tabari lists it among the grammarians, as others among them. Al-Qurtubi gives it in Mujahid's name, adding that the eye of the heart is a hidden glance. Al-Baghawi opens it with it is said. The Qur'an speaks elsewhere of people raised blind on the Day of Resurrection, in 17:97 and 20:124, though none of the commentators here cites those verses for this point.",
            "bn": "আরেকটি ব্যাখ্যা বলে, তারা আগুনের দিকে তাকায় অন্তর দিয়ে, কারণ তাদের অন্ধ অবস্থায় হাশরে ওঠানো হবে। মতটি কার, সে ব্যাপারে সূত্রগুলো একমত নয়। তাবারী একে ভাষাবিদদের মধ্যেই রাখেন, 'তাদের অন্য কেউ কেউ' বলে। কুরতুবী এটি দেন মুজাহিদের নামে, সঙ্গে যোগ করেন: অন্তরের চোখই লুকানো চাহনি। বাগাভী শুরু করেন 'বলা হয়' দিয়ে। কিয়ামতের দিনে কাউকে কাউকে অন্ধ করে ওঠানোর কথা কুরআন অন্যত্রও বলেছে, ১৭:৯৭ ও ২০:১২৪ আয়াতে। তবে এখানকার কোনো তাফসীরকার এ প্রসঙ্গে সেই আয়াতগুলো উদ্ধৃত করেননি।"
          },
          {
            "en": "Al-Qurtubi also gives the picture from ordinary speech. They do not raise their eyes fully, he says, because their heads hang down, and the Arabs describe a humiliated man by his lowered gaze, just as they call a man with nothing to be ashamed of sharp of sight. Ibn Kathir closes the phrase with a warning: what they fear will surely fall on them, and worse than they imagine.",
            "bn": "কুরতুবী সাধারণ কথাবার্তা থেকেও ছবিটা আঁকেন। তাঁর ভাষায়, মাথা ঝুলে থাকায় তারা চোখ পুরোপুরি তোলে না। আরবরা লাঞ্ছিত মানুষকে বোঝায় নামানো দৃষ্টি দিয়ে, আর যার লজ্জা পাওয়ার কিছু নেই তাকে বলে তীক্ষ্ণ দৃষ্টির মানুষ। ইবন কাসীর অংশটি শেষ করেন সতর্কবাণী দিয়ে: যার ভয় তারা করছে, তা তাদের উপর আসবেই, আর তা তাদের কল্পনার চেয়েও ভয়াবহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Loss, as the Believers Name It",
          "bn": "মুমিনদের মুখে ক্ষতির নাম"
        },
        "p": [
          {
            "en": "Then the believers speak: the losers are those who lost themselves and their families on the Day of Resurrection. When and where? Al-Muyassar and al-Qurtubi say they say it in the Garden, on seeing what has befallen the disbelievers. Ibn Kathir says only that they say it on the Day of Resurrection. As-Sa'di places it where the outcomes of creation have appeared and the truthful stand apart from the rest. Ibn Kathir reads al-khasirin as the greatest loss; as-Sa'di and al-Muyassar, as the losers in truth.",
            "bn": "এরপর মুমিনরা কথা বলেন: ক্ষতিগ্রস্ত তো তারাই, যারা কিয়ামতের দিনে নিজেদের আর নিজেদের পরিবারকে হারিয়েছে। কোথায় আর কখন বলেন? মুয়াসসার আর কুরতুবী বলেন, জান্নাতে বসে, কাফিরদের উপর যা নেমেছে তা দেখে। ইবন কাসীর শুধু বলেন, কিয়ামতের দিনে। সা'দী সময়টা ধরেন সেই মুহূর্তে, যখন সৃষ্টির পরিণাম প্রকাশ পেয়েছে আর সত্যবাদীরা বাকিদের থেকে আলাদা হয়ে গেছেন। ইবন কাসীরের কাছে আল-খাসিরীন মানে সবচেয়ে বড় ক্ষতি। সা'দী আর মুয়াসসারের কাছে, প্রকৃত অর্থে যারা ক্ষতিগ্রস্ত।"
          },
          {
            "en": "At-Tabari explains the word as al-maghbunun, the defrauded: those who were cheated of themselves and their families, and he cites as-Suddi: they were cheated of themselves and their families in the Garden. The same sentence stands almost word for word in 39:15, where the Prophet ﷺ is told to say it, and there it closes with that is the manifest loss. In Az-Zumar it is a warning given in this world. Here the believers say it on that Day, after the warning has come true.",
            "bn": "তাবারী শব্দটির ব্যাখ্যা দেন আল-মাগবূনূন দিয়ে, অর্থাৎ যারা ঠকে গেছে, নিজেদের আর পরিবারের বেলায় প্রতারিত হয়েছে। সুদ্দীর কথাও তিনি আনেন: জান্নাতে তারা নিজেদের আর পরিবারকে হারিয়ে ঠকেছে। প্রায় হুবহু একই বাক্য আছে ৩৯:১৫ আয়াতে। সেখানে নবী ﷺ-কে কথাটা বলতে আদেশ করা হয়েছে, আর আয়াতের শেষে আছে: এটাই সুস্পষ্ট ক্ষতি। সূরা যুমারে কথাটা দুনিয়াতে দেওয়া সতর্কবাণী। এখানে মুমিনরা তা বলেন সেই দিনে, সতর্কবাণী সত্য হয়ে যাওয়ার পর।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Household Is Lost",
          "bn": "যখন ঘরের মানুষও হারায়"
        },
        "p": [
          {
            "en": "How does a person lose his family? Ibn Kathir says they are taken to the Fire and lose all pleasure in the lasting abode, and they are parted from their companions, loved ones, families and relatives, and so lose them. As-Sa'di says they are separated from their families and never join them. Al-Qurtubi divides the case in two: if the family is in the Fire as well, there is no benefit in them; if they are in the Garden, a barrier stands between him and them.",
            "bn": "মানুষ কীভাবে নিজের পরিবারকে হারায়? ইবন কাসীর বলেন, তাদের জাহান্নামে নিয়ে যাওয়া হয়, চিরস্থায়ী জগতের সব আনন্দ তারা হারায়। সঙ্গী, প্রিয়জন, পরিবার আর আত্মীয়দের থেকে তাদের আলাদা করে দেওয়া হয়, এভাবেই তারা তাদের হারায়। সা'দীর কথায়, পরিবার থেকে তাদের বিচ্ছিন্ন করা হয়, তাদের সঙ্গে আর মিলন হয় না। কুরতুবী ব্যাপারটাকে দুই ভাগে ভাগ করেন। পরিবারও যদি জাহান্নামে থাকে, তবে তাদের দিয়ে কোনো উপকার নেই। আর তারা যদি জান্নাতে থাকে, তবে তার আর তাদের মাঝে আড়াল টেনে দেওয়া হয়েছে।"
          },
          {
            "en": "Two more views appear. Al-Qurtubi relays that losing the family means that, had they believed, they would have had a family in the Garden among the hur al-'in. Al-Baghawi, with it is said, explains that their families passed to others in the Garden. Al-Qurtubi then brings a narration from Sunan Ibn Majah, reported by Abu Hurayra, about the two abodes every person has. The narration itself is tied to 23:10, not to this verse, and al-Qurtubi uses it to explain the idea of inheritance.",
            "bn": "আরও দুটি মত পাওয়া যায়। কুরতুবী উল্লেখ করেন, পরিবার হারানোর মানে হল, তারা ঈমান আনলে জান্নাতে হূরদের মধ্যে তাদের পরিবার থাকত। বাগাভী 'বলা হয়' দিয়ে ব্যাখ্যা দেন যে তাদের পরিবার জান্নাতে অন্যদের হয়ে গেছে। এরপর কুরতুবী সুনান ইবন মাজাহ থেকে আবু হুরায়রা (রাঃ)-এর বর্ণনা আনেন, প্রত্যেক মানুষের দুই ঠিকানা নিয়ে। হাদীসটি নিজে যুক্ত ২৩:১০ আয়াতের সঙ্গে, এ আয়াতের সঙ্গে নয়। কুরতুবী একে আনেন উত্তরাধিকারের ধারণাটা বোঝাতে।"
          },
          {
            "en": "In Ibn Majah's wording the Messenger of Allah ﷺ said: \"There is no one among you who does not have two abodes: An abode in Paradise and an abode in Hell. If he dies and enters Hell, the people of Paradise inherit his abode. This is what Allah says: 'These are indeed the inheritors.'\" Ibn Majah gives no grading of his own. Al-Qurtubi also relays a longer report on inheritance from the Musnad of ad-Darimi; it was not confirmed in a text read here and is not graded, so it is only mentioned. No commentary read here attaches a graded sound hadith to this verse itself.",
            "bn": "ইবন মাজাহর ভাষায় রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের প্রত্যেকেরই দুটি ঠিকানা আছে: একটি জান্নাতে, একটি জাহান্নামে। কেউ মারা গিয়ে জাহান্নামে গেলে জান্নাতবাসীরা তার ঠিকানার উত্তরাধিকারী হয়। এটাই আল্লাহর বাণী: 'তারাই উত্তরাধিকারী।'\" ইবন মাজাহ নিজে এর কোনো মান নির্ধারণ করেননি। উত্তরাধিকার নিয়ে কুরতুবী মুসনাদ দারিমী থেকে আরেকটি দীর্ঘ বর্ণনাও আনেন। এখানে আনা কোনো পাঠে সেটি যাচাই হয়নি, আর এর মানও বলা নেই, তাই শুধু উল্লেখ করা হল। এ আয়াতের সঙ্গে সরাসরি যুক্ত কোনো সহীহ বলে মান-নির্ধারিত হাদীস এখানে আনা কোনো তাফসীরে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Punishment That Stays Put",
          "bn": "যে শাস্তি জায়গা ছাড়ে না"
        },
        "p": [
          {
            "en": "Ala inna az-zalimina fi 'adhabin muqim: unquestionably, the wrongdoers are in an enduring punishment. Whose words are these? Al-Qurtubi allows both: they may continue the believers' speech, or they may be a fresh statement from Allah Most High. Muqim means lasting. Al-Qurtubi glosses it as constant, never cut off; Ibn Kathir, as everlasting and endless, with no exit and no escape. At-Tabari names the wrongdoers here as the disbelievers, in a punishment fixed on them that does not pass, perish or lighten.",
            "bn": "আলা ইন্নায যালিমীনা ফী 'আযাবিম মুকীম: শুনে রাখো, যালিমরা স্থায়ী শাস্তিতে থাকবে। কথাটা কার? কুরতুবী দুটোরই সুযোগ রাখেন: এটা মুমিনদের কথার ধারাবাহিকতা হতে পারে, আবার মহান আল্লাহর পক্ষ থেকে নতুন ঘোষণাও হতে পারে। মুকীম মানে স্থায়ী। কুরতুবীর ব্যাখ্যায়, অবিরাম, কখনো থামে না। ইবন কাসীরের ব্যাখ্যায়, চিরকালের, শেষহীন, বেরোনোর পথ নেই, পালানোর জায়গা নেই। তাবারী এখানে যালিম বলতে কাফিরদের বোঝান, যাদের উপর শাস্তি স্থির হয়ে থাকবে, সরবে না, ফুরাবে না, হালকাও হবে না।"
          },
          {
            "en": "As-Sa'di reads az-zalimin as those who wronged themselves through disbelief and sins, and pictures them in the middle of the punishment, submerged, never leaving, despairing within it. The next verse, 42:46, finishes the thought: they will have no allies to help them besides Allah. Ibn Kathir, who treats 42:44 to 42:46 together, explains that as no one to rescue them. Ma'arif al-Qur'an, reading this verse with those after it, describes the end of people who wanted the luxuries of this world rather than the Hereafter.",
            "bn": "সা'দী যালিম বলতে বোঝেন তাদের, যারা কুফর আর গুনাহ দিয়ে নিজেদের উপর যুলুম করেছে। তাঁর ছবিতে তারা শাস্তির একেবারে মাঝখানে, ডুবে আছে, কখনো বের হবে না, ভেতরেই হতাশ হয়ে আছে। পরের আয়াত, ৪২:৪৬, কথাটা শেষ করে: আল্লাহ ছাড়া তাদের সাহায্য করার কোনো অভিভাবক থাকবে না। ইবন কাসীর ৪২:৪৪ থেকে ৪২:৪৬ একসঙ্গে আলোচনা করেন, আর এর অর্থ করেন: তাদের উদ্ধার করার কেউ নেই। মাআরিফুল কুরআন এ আয়াতকে পরের আয়াতগুলোর সঙ্গে মিলিয়ে পড়ে, আর বলে, এ সেই লোকদের পরিণতি যারা আখিরাতের বদলে দুনিয়ার বিলাস চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown Now, Judged Then",
          "bn": "দেখানো এখন, বিচার তখন"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes the wrongdoers on the Day of Resurrection, as the text describes them, and the believers' words are spoken there, after judgement, not here. It licenses nothing against any living person or community. No reader of this verse may place anyone alive in the Fire, whether a relative, a rival or a whole people; that judgement belongs to Allah on that Day. Whoever uses it to name others among the losers has moved the believers' words out of the place the Qur'an gave them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের যালিমদের বর্ণনা দেয়, ঠিক যেভাবে কুরআন দিয়েছে। মুমিনদের কথাগুলোও বলা হবে সেখানে, বিচারের পরে, এখানে নয়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এ আয়াত পড়ে কেউ কোনো জীবিত মানুষকে জাহান্নামে বসিয়ে দিতে পারে না। সে আত্মীয় হোক, প্রতিদ্বন্দ্বী হোক বা গোটা কোনো জাতি। সে বিচার সেদিন আল্লাহর হাতে। যে এ আয়াত দিয়ে অন্যদের ক্ষতিগ্রস্তদের তালিকায় তোলে, সে মুমিনদের কথাকে কুরআনের দেওয়া জায়গা থেকে সরিয়ে এনেছে।"
          },
          {
            "en": "What is left for the reader is a question turned inward. The scene is shown now, while the way back that 42:44 asks for is still open, and 42:47 says as much: respond to your Lord before a Day comes that cannot be turned back. The bowed head, the stolen glance and the lost family are described so that they need not be met. And 66:6 gives the command in this verse's own pairing: guard yourselves and your families against a Fire.",
            "bn": "পাঠকের জন্য যা থাকে, তা নিজের দিকে ফেরানো একটি প্রশ্ন। দৃশ্যটা দেখানো হচ্ছে এখন, যখন ৪২:৪৪ আয়াতে যে ফেরার পথ খোঁজা হয়েছিল তা এখনো খোলা। ৪২:৪৭ আয়াত সে কথাই বলে: সেই দিন আসার আগে তোমাদের রবের ডাকে সাড়া দাও, যে দিন আর ফেরানো যাবে না। নোয়ানো মাথা, চোরা চাহনি আর হারানো পরিবারের বর্ণনা দেওয়া হয়েছে, যাতে সেগুলোর মুখোমুখি হতে না হয়। আর ৬৬:৬ আয়াত এ আয়াতেরই জোড়া শব্দে আদেশ দেয়: নিজেদের আর নিজেদের পরিবারকে আগুন থেকে বাঁচাও।"
          }
        ]
      }
    ]
  },
  "42:46": {
    "sections": [
      {
        "h": {
          "en": "One Clause Opens, One Closes",
          "bn": "এক বাক্যে খোলা, এক বাক্যে বন্ধ"
        },
        "p": [
          {
            "en": "Wa ma kana lahum min awliya'a yansurunahum min duni llah: and there will not be for them any allies to aid them other than Allah. Wa man yudlili llahu fa-ma lahu min sabil: and whoever Allah sends astray, for him there is no way. The second sentence is not new. Two verses earlier, 42:44 opened with nearly the same words: wa man yudlili llahu fa-ma lahu min waliyyin min ba'dih, whoever Allah sends astray has no protector beyond Him. The clause that opened the scene now closes it.",
            "bn": "ওয়া মা কানা লাহুম মিন আওলিয়াআ ইয়ানসুরূনাহুম মিন দূনিল্লাহ: আর আল্লাহ ছাড়া তাদের এমন কোনো অভিভাবক থাকবে না, যারা তাদের সাহায্য করবে। ওয়া মাই ইউদলিলিল্লাহু ফামা লাহূ মিন সাবীল: আর আল্লাহ যাকে পথভ্রষ্ট করেন, তার কোনো পথ নেই। দ্বিতীয় বাক্যটা পাঠকের কাছে নতুন নয়। দুই আয়াত আগে ৪২:৪৪ শুরু হয়েছিল প্রায় একই শব্দে: ওয়া মাই ইউদলিলিল্লাহু ফামা লাহূ মিন ওয়ালিয়্যিম মিম বা'দিহ, আল্লাহ যাকে পথভ্রষ্ট করেন, তাঁর পরে তার কোনো অভিভাবক নেই। যে বাক্য দিয়ে দৃশ্যটা খুলেছিল, সেই বাক্যেই এখন তা বন্ধ হচ্ছে।"
          },
          {
            "en": "Between the two, the scene unfolds. The wrongdoers see the punishment and ask, hal ila maraddin min sabil: is there any way to a return? In 42:45 they are brought up to the Fire, bowed by disgrace. This verse then answers both halves of what came before. The protector, wali, that 42:44 denied them becomes the allies, awliya', who are not there, and the road, sabil, they asked about becomes the road they do not have. No commentary fetched for this verse draws this frame; it is the verses' own wording, set side by side.",
            "bn": "এই দুইয়ের মাঝখানে দৃশ্যটা এগোয়। যালিমরা শাস্তি দেখে জিজ্ঞেস করে, হাল ইলা মারাদ্দিম মিন সাবীল: ফিরে যাওয়ার কোনো পথ আছে কি? ৪২:৪৫ আয়াতে তাদের আগুনের সামনে হাজির করা হয়, অপমানে তাদের মাথা নোয়ানো। এরপর এ আয়াত আগের দুই কথারই জবাব দেয়। ৪২:৪৪ যে ওয়ালী, অর্থাৎ অভিভাবকের কথা নাকচ করেছিল, এখানে তা হয়ে যায় আওলিয়া, যারা হাজির নেই। আর যে সাবীল বা পথের কথা তারা জিজ্ঞেস করেছিল, সেটাই হয়ে যায় এমন পথ, যা তাদের নেই। এ আয়াতের জন্য আনা কোনো তাফসীর এই কাঠামোর কথা বলে না। এটা আয়াতগুলোর নিজেদের শব্দ, পাশাপাশি রেখে দেখা।"
          },
          {
            "en": "Ibn Kathir, in the abridged English of his tafsir, does read 42:44 to 42:46 as one passage. He opens it with a principle: whatever Allah wills happens, whatever He does not will does not happen, and whomever He leads astray, none can guide. He cites 18:17 for this. He also sets the wrongdoers' wish for a return beside 6:27 and 6:28, where people held over the Fire wish they could be sent back.",
            "bn": "ইবন কাসীর অবশ্য তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৪২:৪৪ থেকে ৪২:৪৬ পর্যন্ত একটি অংশ হিসেবেই পড়েন। শুরুতেই তিনি একটি মূলনীতি দেন: আল্লাহ যা চান তা-ই হয়, যা চান না তা হয় না, আর তিনি যাকে পথভ্রষ্ট করেন, তাকে কেউ পথ দেখাতে পারে না। এর দলিল হিসেবে তিনি ১৮:১৭ উদ্ধৃত করেন। ফিরে যাওয়ার যে আকুতি যালিমরা জানায়, তার পাশে তিনি রাখেন ৬:২৭ ও ৬:২৮, যেখানে আগুনের কিনারে দাঁড় করানো লোকেরা আফসোস করে, আহা, যদি আমাদের ফেরত পাঠানো হত।"
          }
        ]
      },
      {
        "h": {
          "en": "Allies Who Never Arrive",
          "bn": "যে সাহায্যকারীরা আসে না"
        },
        "p": [
          {
            "en": "Who are these awliya'? At-Tabari places the verse on the Day of Resurrection: these disbelievers, when Allah punishes them then, have no allies to hold Allah's punishment off them, nor to take their side against their Lord for the punishment that has struck them. Al-Qurtubi and al-Muyassar gloss awliya' as a'wan and nusara', helpers and supporters. Al-Muyassar, like at-Tabari, sets the scene at the moment Allah punishes them on the Day of Resurrection, with no helpers there to aid them against His punishment.",
            "bn": "এই আওলিয়া কারা? তাবারী আয়াতটিকে স্থাপন করেন কিয়ামতের দিনে। তাঁর ভাষ্যে, আল্লাহ যখন সেদিন এই কাফিরদের শাস্তি দেবেন, তখন এমন কোনো অভিভাবক তাদের থাকবে না, যারা আল্লাহর শাস্তি তাদের থেকে ঠেকিয়ে রাখবে। যে শাস্তি তাদের উপর নেমেছে, তা নিয়ে রবের বিরুদ্ধে কেউ তাদের পক্ষও নেবে না। কুরতুবী আর মুয়াসসার আওলিয়ার অর্থ করেন আ'ওয়ান ও নুসারা, সাহায্যকারী ও সমর্থক। মুয়াসসারও তাবারীর মতো দৃশ্যটা রাখে কিয়ামতের দিন, আল্লাহ যখন শাস্তি দেবেন সেই মুহূর্তে। সেখানে তাঁর শাস্তি থেকে তাদের বাঁচানোর মতো কোনো সাহায্যকারী নেই।"
          },
          {
            "en": "Min duni llah appears in the translation here as other than Allah. Al-Qurtubi glosses the phrase directly: min duni llah, that is, from His punishment. On his reading, what is missing is help against the punishment, not merely help from someone other than Allah. Ibn Kathir's Arabic gives the missing allies a single task: to rescue them, yunqidhunahum, from what they are in, al-'adhab wa an-nakal, the punishment and the exemplary penalty. The verb is in the past, ma kana lahum, and at-Tabari keeps it so in his gloss, lam yakun lahum, while tying it to that Day.",
            "bn": "এখানে দেখানো অনুবাদে মিন দূনিল্লাহর অর্থ করা আছে আল্লাহ ছাড়া। কুরতুবী শব্দগুচ্ছটির সরাসরি ব্যাখ্যা দেন: মিন দূনিল্লাহ, অর্থাৎ তাঁর শাস্তি থেকে। তাঁর পাঠে যা নেই, তা হল শাস্তির মোকাবিলায় সাহায্য, শুধু আল্লাহ ছাড়া অন্য কারও সাহায্য নয়। ইবন কাসীরের আরবি তাফসীর অনুপস্থিত অভিভাবকদের একটাই কাজের কথা বলে: তারা যে আযাব ও নাকালের মধ্যে আছে, অর্থাৎ শাস্তি আর দৃষ্টান্তমূলক সাজার মধ্যে, তা থেকে তাদের উদ্ধার করা, ইউনকিযূনাহুম। ক্রিয়াটি অতীত কালের, মা কানা লাহুম। তাবারী তাঁর ব্যাখ্যাতেও অতীতই রাখেন, লাম ইয়াকুন লাহুম, যদিও কথাটা বাঁধেন সেই দিনের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hopes Cut at the Rising",
          "bn": "কিয়ামতে ছিঁড়ে যাওয়া আশা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the line against what these people expected in this world. They used to promise themselves such allies there, he says; at the Rising it becomes plain, to them and to others, that the means, asbab, they had hoped in are cut, and that when Allah's punishment came it was not turned away from them. A reader may set beside his wording 2:166, where, on seeing the punishment, wa taqatta'at bihimu al-asbab, the ties are cut. The verb and the noun are the same, though as-Sa'di does not cite that verse here.",
            "bn": "সা'দী লাইনটা পড়েন দুনিয়ায় এদের প্রত্যাশার বিপরীতে রেখে। তাঁর কথায়, দুনিয়ায় তারা এমন সাহায্যকারীর আশায় নিজেদের মন ভোলাত। কিয়ামতে তাদের কাছে, আর অন্যদের কাছেও, পরিষ্কার হয়ে যায় যে যেসব আসবাব বা অবলম্বনের উপর তারা আশা রেখেছিল, সেগুলো ছিঁড়ে গেছে। আর আল্লাহর শাস্তি যখন এল, তা তাদের থেকে সরানো হল না। তাঁর এই শব্দের পাশে পাঠক রাখতে পারেন ২:১৬৬, যেখানে শাস্তি দেখার মুহূর্তে বলা হয়েছে, ওয়া তাকাত্তা'আত বিহিমুল আসবাব, তাদের সব বন্ধন ছিন্ন হয়ে যায়। ক্রিয়া আর বিশেষ্য দুটোই এক, যদিও সা'দী এখানে সে আয়াত উদ্ধৃত করেননি।"
          },
          {
            "en": "Set the glosses side by side and each names a different kind of help. At-Tabari has two: man', holding the punishment off, and intisar, taking someone's side against an opponent. Al-Qurtubi and al-Muyassar use nasr, aiding. Ibn Kathir uses inqadh, pulling someone out of what he is already in. As-Sa'di uses daf', turning a blow away. Between them they cover help before the blow, during it and after it. The verse denies every one of them, and it does so in a single clause.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, প্রত্যেকে আলাদা ধরনের সাহায্যের নাম নিচ্ছেন। তাবারী আনেন দুটি: মান', মানে শাস্তি ঠেকিয়ে রাখা, আর ইনতিসার, মানে প্রতিপক্ষের বিরুদ্ধে কারও পক্ষ নেওয়া। কুরতুবী আর মুয়াসসার বলেন নাসর, সাহায্য করা। ইবন কাসীর বলেন ইনকায, কেউ যে বিপদে পড়েই আছে, তা থেকে তাকে টেনে বের করা। সা'দী বলেন দাফ', আঘাতটা সরিয়ে দেওয়া। সব মিলিয়ে আঘাতের আগে, আঘাতের সময় আর আঘাতের পরে, সব রকমের সাহায্যের কথাই এখানে আছে। আয়াতটি একটিমাত্র বাক্যে এর প্রত্যেকটিকে নাকচ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words the Surah Used Before",
          "bn": "সূরায় আগেও এসেছে যে শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari's second verb deserves a pause. Wa la yantasiruna lahum min rabbihim: nor do they take up their cause against their Lord. It shares the root n-s-r with yansurunahum in this verse, and it is the very form the surah has just used twice. 42:39 praises those who, when tyranny strikes them, yantasirun, defend themselves. 42:41 says that whoever intasara after being wronged bears no blame. The word that allowed the wronged to stand up for themselves in this world now names what no one can do against Allah.",
            "bn": "তাবারীর দ্বিতীয় ক্রিয়াটায় একটু থামা দরকার। ওয়া লা ইয়ানতাসিরূনা লাহুম মিন রাব্বিহিম: তাদের রবের বিরুদ্ধে কেউ তাদের পক্ষ নিয়ে দাঁড়ায় না। এর ধাতু ন-স-র, এ আয়াতের ইয়ানসুরূনাহুম শব্দেরও তা-ই। আর ক্রিয়ার রূপটা ঠিক সেটাই, যা সূরাটি একটু আগে দুবার ব্যবহার করেছে। ৪২:৩৯ প্রশংসা করে তাদের, যারা যুলুমের শিকার হলে ইয়ানতাসিরূন, নিজেদের রক্ষা করে। ৪২:৪১ বলে, যুলুমের শিকার হওয়ার পর যে ইনতাসারা, তার কোনো দোষ নেই। দুনিয়ায় যে শব্দ মজলুমকে নিজের পক্ষে দাঁড়ানোর অনুমতি দিয়েছিল, এখানে সেই শব্দই বোঝায় এমন কাজ, যা আল্লাহর বিরুদ্ধে কেউ করতে পারে না।"
          },
          {
            "en": "The same passage uses sabil in another sense. Of the one who answers a wrong, 42:41 says ma 'alayhim min sabil, there is no case against them, and 42:42 places the sabil on those who wrong people. There the translation renders it as a cause for blame against someone; here it is a road. None of the commentators fetched for this verse remarks on the repetition. It is simply there in the text, two words carried from the courts of this world to the court of the next.",
            "bn": "একই অংশে সাবীল শব্দটাও এসেছে অন্য অর্থে। যুলুমের জবাব যে দেয়, তার সম্পর্কে ৪২:৪১ বলে, মা 'আলাইহিম মিন সাবীল, তাদের বিরুদ্ধে কোনো অভিযোগ নেই। আর ৪২:৪২ সাবীল রাখে তাদের উপর, যারা মানুষের উপর যুলুম করে। সেখানে শব্দটির মানে দাবি, কারও বিরুদ্ধে ব্যবস্থা নেওয়ার পথ। এখানে এর মানে রাস্তা। এ আয়াতের জন্য আনা কোনো তাফসীরকার এই পুনরাবৃত্তির কথা বলেন না। শব্দ দুটি কেবল পাঠের ভেতরেই আছে, দুনিয়ার আদালত থেকে উঠে এসেছে পরকালের আদালতে।"
          },
          {
            "en": "Awliya' too has a history in the surah. 42:6 speaks of those who take allies besides Him, and 42:9 asks whether they have taken allies besides Him, then answers: Allah, He is the Protector, al-Wali. 42:8 closes with the wrongdoers having no protector and no helper, and 42:31 tells its hearers they have none besides Allah. What those verses stated as a fact, this verse shows as an event: on the Day of Resurrection the allies are simply not there. The commentators fetched here do not draw these links.",
            "bn": "আওলিয়া শব্দেরও এ সূরায় একটা ইতিহাস আছে। ৪২:৬ বলে তাদের কথা, যারা তাঁকে ছাড়া অন্যদের অভিভাবক বানিয়েছে। ৪২:৯ প্রশ্ন করে, তারা কি তাঁকে ছাড়া অভিভাবক গ্রহণ করেছে? তারপর নিজেই জবাব দেয়: আল্লাহই অভিভাবক, আল-ওয়ালী। ৪২:৮ শেষ হয় এ কথায় যে যালিমদের কোনো অভিভাবক নেই, সাহায্যকারীও নেই। আর ৪২:৩১ শ্রোতাদের বলে, আল্লাহ ছাড়া তাদেরও কেউ নেই। ওই আয়াতগুলো যা তথ্য হিসেবে বলেছিল, এ আয়াত তা ঘটনা হিসেবে দেখায়: কিয়ামতের দিন অভিভাবকেরা সেখানে নেই। এখানে আনা তাফসীরগুলো এসব যোগসূত্র টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Road Is Closed?",
          "bn": "কোন পথটা বন্ধ?"
        },
        "p": [
          {
            "en": "Fa-ma lahu min sabil: for him there is no way. A way to what? Here the commentators divide. At-Tabari reads it as a road to the truth: whomever Allah forsakes from the road of truth has no road by which to reach it. As-Sa'di likewise: no way by which his guidance comes about. Al-Qurtubi and al-Muyassar name two destinations, a road reaching the truth in this world and the Garden in the next, and give a reason: the ways of salvation, an-najat, have been blocked to him.",
            "bn": "ফামা লাহূ মিন সাবীল: তার কোনো পথ নেই। কিসের পথ? এখানে তাফসীরকারদের পথও আলাদা হয়ে যায়। তাবারী একে পড়েন সত্যে পৌঁছানোর রাস্তা হিসেবে: আল্লাহ যাকে সত্যের পথ থেকে ছেড়ে দেন, সেখানে পৌঁছানোর কোনো রাস্তা তার নেই। সা'দীও তেমনই বলেন: এমন কোনো পথ নেই, যা দিয়ে তার হিদায়াত আসবে। কুরতুবী আর মুয়াসসার দুটি গন্তব্যের নাম নেন: দুনিয়ায় সত্যে পৌঁছানোর রাস্তা, আর আখিরাতে জান্নাতে পৌঁছানোর রাস্তা। কারণও তাঁরা বলে দেন: নাজাতের, অর্থাৎ মুক্তির পথ তার জন্য বন্ধ হয়ে গেছে।"
          },
          {
            "en": "Al-Baghawi has a road to what is right and to reaching the truth in this world, and to the Garden in the hereafter, and adds that the road of good has been closed to them. Ibn Kathir reads the word differently. His Arabic has laysa lahu khalas, he has no way out, and the abridged English renders it as no salvation. On this reading the sabil is an escape from the punishment, the very thing the wrongdoers asked for in 42:44.",
            "bn": "বাগাভীর ব্যাখ্যায় এটি সঠিকের দিকে যাওয়ার রাস্তা: দুনিয়ায় সত্যে পৌঁছানোর, আর আখিরাতে জান্নাতে পৌঁছানোর। তিনি যোগ করেন, কল্যাণের পথ তাদের জন্য রুদ্ধ হয়ে গেছে। ইবন কাসীর শব্দটা পড়েন ভিন্নভাবে। তাঁর আরবি তাফসীরে আছে, লাইসা লাহূ খালাস, তার কোনো নিস্তার নেই। সংক্ষিপ্ত ইংরেজি সংস্করণে এর অনুবাদ করা হয়েছে, মুক্তি নেই। এই পাঠে সাবীল মানে শাস্তি থেকে বেরোনোর পথ, ঠিক যেটা যালিমরা ৪২:৪৪ আয়াতে চেয়েছিল।"
          },
          {
            "en": "So the word faces two ways. For at-Tabari and as-Sa'di it is the road to the truth and to guidance, and al-Baghawi, al-Qurtubi and al-Muyassar run that road on to the Garden. For Ibn Kathir it is a way out of the punishment itself. One reading looks to guidance, the other to rescue. The commentators fetched here set down their glosses without arguing against each other, and this article leaves the question open.",
            "bn": "তাহলে শব্দটা দুই দিকে মুখ করে আছে। তাবারী আর সা'দীর কাছে এটা সত্য আর হিদায়াতের পথ। বাগাভী, কুরতুবী আর মুয়াসসার সেই পথটাকে টেনে নিয়ে যান জান্নাত পর্যন্ত। ইবন কাসীরের কাছে এটা খোদ শাস্তি থেকে বেরোনোর পথ। একটি পাঠের নজর হিদায়াতের দিকে, অন্যটির নজর উদ্ধারের দিকে। এখানে আনা তাফসীরকারেরা একে অন্যের বিরুদ্ধে যুক্তি না দিয়ে নিজ নিজ ব্যাখ্যা রেখে গেছেন। এ লেখাও প্রশ্নটার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom He Sends Astray",
          "bn": "যাকে তিনি পথভ্রষ্ট করেন"
        },
        "p": [
          {
            "en": "Wa man yudlili llahu: whoever Allah sends astray. At-Tabari glosses the verb as forsaking: whomever He forsakes, yakhdhuluhu, from the road of truth. He then gives the reason no road to it remains: guidance and misguidance are in His hand, to the exclusion of everyone besides Him. Al-Muyassar keeps that last clause almost word for word, and adds a cause on the human side. Its gloss reads: whomever Allah sends astray because of his disbelief and his wrongdoing, bi-sababi kufrihi wa zulmihi.",
            "bn": "ওয়া মাই ইউদলিলিল্লাহ: আল্লাহ যাকে পথভ্রষ্ট করেন। তাবারী ক্রিয়াটির অর্থ করেন ছেড়ে দেওয়া: সত্যের পথ থেকে যাকে তিনি ছেড়ে দেন, ইয়াখযুলুহু। তারপর বলেন, সেখানে পৌঁছানোর কোনো রাস্তা কেন আর থাকে না: হিদায়াত আর পথভ্রষ্ট করা তাঁরই হাতে, আর কারও হাতে নয়। মুয়াসসার শেষ কথাটা প্রায় হুবহু রাখে, সঙ্গে মানুষের দিক থেকে একটা কারণ যোগ করে। তার ব্যাখ্যা: আল্লাহ যাকে তার কুফর আর যুলুমের কারণে পথভ্রষ্ট করেন, বিসাবাবি কুফরিহী ওয়া যুলমিহ।"
          },
          {
            "en": "As-Sa'di ties the straying to what these people did. They went astray, he says, when they claimed for their partners the power to bring benefit and to ward off harm; then, on that Day, their straying became plain. Ibn Kathir, in the abridged English, sets the whole passage under the divine will: whatever He wills happens, and whomever He leads astray, none can guide. So at-Tabari stresses that the matter is in Allah's hand, al-Muyassar joins to it disbelief and wrongdoing, and as-Sa'di names a false claim that came first.",
            "bn": "সা'দী পথভ্রষ্টতাকে যুক্ত করেন এদের নিজেদের কাজের সঙ্গে। তাঁর কথায়, তারা পথ হারিয়েছিল তখনই, যখন নিজেদের শরিকদের ব্যাপারে দাবি করেছিল যে তারা উপকার করতে পারে, ক্ষতি ঠেকাতে পারে। তারপর সেই দিনে তাদের পথভ্রষ্টতা প্রকাশ হয়ে পড়ে। ইবন কাসীর সংক্ষিপ্ত ইংরেজি সংস্করণে পুরো অংশটাকে রাখেন আল্লাহর ইচ্ছার অধীনে: তিনি যা চান তা-ই হয়, আর তিনি যাকে পথভ্রষ্ট করেন, তাকে কেউ পথ দেখাতে পারে না। তাহলে তাবারী জোর দেন বিষয়টা আল্লাহর হাতে, মুয়াসসার এর সঙ্গে জুড়ে দেয় কুফর আর যুলুম, আর সা'দী নাম নেন আগে করা এক মিথ্যা দাবির।"
          },
          {
            "en": "These are the commentators' own emphases, and they are reported here as such. How Allah's sending astray relates to a person's own choices is a question theologians have argued at length, and this article takes no side in it. What the verse itself states is that whoever He sends astray has no way. At-Tabari and al-Muyassar add the reason in nearly the same words: guidance and misguidance belong to Him, and to no one besides.",
            "bn": "এগুলো তাফসীরকারদের নিজেদের জোর দেওয়ার জায়গা, এখানে সেভাবেই তুলে ধরা হল। আল্লাহর পথভ্রষ্ট করার সঙ্গে মানুষের নিজের বেছে নেওয়ার সম্পর্ক কী, তা নিয়ে কালামবিদরা দীর্ঘ বিতর্ক করেছেন। এ লেখা সে বিতর্কে কোনো পক্ষ নেয় না। আয়াত নিজে যা বলে তা হল, আল্লাহ যাকে পথভ্রষ্ট করেন, তার কোনো পথ নেই। তাবারী আর মুয়াসসার প্রায় একই শব্দে কারণটা যোগ করেন: হিদায়াত আর পথভ্রষ্ট করা তাঁরই, আর কারও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door Before the Day",
          "bn": "সেই দিনের আগে খোলা দরজা"
        },
        "p": [
          {
            "en": "The next verse turns from the scene to its hearers: istajibu li-rabbikum, respond to your Lord, before a Day comes from Allah, la maradda lahu, that cannot be turned back. Marad was the wrongdoers' word in 42:44, their plea for a way to return; in 42:47 the same word is denied to the Day itself. Ma lakum min malja'in yawma'idhin: no refuge for you that Day. Ma'arif al-Qur'an, reading these verses together, says verse 47 advises them to repent and embrace faith before the scourge of Doomsday comes.",
            "bn": "পরের আয়াত দৃশ্য থেকে মুখ ফেরায় শ্রোতাদের দিকে: ইসতাজীবূ লিরাব্বিকুম, তোমাদের রবের ডাকে সাড়া দাও, আল্লাহর পক্ষ থেকে এমন এক দিন আসার আগে, লা মারাদ্দা লাহূ, যা আর ফেরানো যাবে না। মারাদ্দ শব্দটা ছিল ৪২:৪৪ আয়াতে যালিমদের মুখে, ফিরে যাওয়ার পথ চেয়ে তাদের আকুতিতে। ৪২:৪৭ আয়াতে সেই শব্দই নাকচ হয় খোদ দিনটির বেলায়। মা লাকুম মিম মালজাইঁ ইয়াওমাইযিন: সেদিন তোমাদের কোনো আশ্রয় থাকবে না। মাআরিফুল কুরআন আয়াতগুলো একসঙ্গে পড়ে বলে, ৪৭ নম্বর আয়াতে তাদের উপদেশ দেওয়া হয়েছে, কিয়ামতের বিপর্যয় আসার আগে তওবা করে ঈমান আনতে।"
          },
          {
            "en": "So the closed road is shown while the road is still open. No commentary fetched for this verse attaches a hadith to it. A general narration, not tied to this verse, shows the Prophet ﷺ asking for the very thing the verse says can be lost. In Sahih Muslim (2721), 'Abdullah reported that Allah's Messenger ﷺ used to supplicate in these words: \"O Allah. I beg of Thee the right guidance, safeguard against evils, chastity and freedom from want.\" Muslim places it in his Sahih. If the one who brought guidance asked for it, no one else is past needing to.",
            "bn": "বন্ধ পথটা তাই দেখানো হচ্ছে এমন সময়ে, যখন পথ এখনো খোলা। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করে না। এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি সাধারণ বর্ণনায় দেখা যায়, আয়াতটি যা হারিয়ে যেতে পারে বলে জানায়, নবী ﷺ নিজে ঠিক সেটাই চাইতেন। সহীহ মুসলিমে (২৭২১) আবদুল্লাহ (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ এই শব্দে দু'আ করতেন: \"হে আল্লাহ, আমি তোমার কাছে হিদায়াত, তাকওয়া, পবিত্রতা আর অভাবমুক্তি চাই।\" (আমাদের অনুবাদ) মুসলিম একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। হিদায়াত যিনি নিয়ে এসেছেন, তিনিই যদি তা চেয়ে নিতেন, তবে আর কেউ তা চাওয়ার প্রয়োজনের ঊর্ধ্বে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Names on This Road",
          "bn": "এ পথে কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of the wrongdoers of 42:44 and 42:45 on the Day of Resurrection; at-Tabari calls them these disbelievers, and Ibn Kathir's abridged English, the idolaters. It describes what the text describes and licenses nothing against any living person or community. It names no one alive among those Allah has sent astray, and no reader may supply the names. To call a relative, a neighbour or a whole people beyond guidance is to claim a knowledge the verse leaves with Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনে ৪২:৪৪ ও ৪২:৪৫ আয়াতের যালিমদের কথা বলছে। তাবারী তাদের বলেন এই কাফিররা, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে মুশরিকরা। আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আল্লাহ যাদের পথভ্রষ্ট করেছেন, তাদের মধ্যে কোনো জীবিত মানুষের নাম এতে নেই, আর কোনো পাঠক সেখানে নাম বসাতে পারে না। কোনো আত্মীয়, প্রতিবেশী বা গোটা কোনো জাতিকে হিদায়াতের বাইরে ঘোষণা করা মানে এমন জ্ঞানের দাবি করা, যা আয়াতটি কেবল আল্লাহর কাছেই রেখেছে।"
          },
          {
            "en": "The turn the verse asks for is inward. The same surah says in 42:13 that Allah guides to Himself whoever turns back to Him, and in 42:52 it calls the revelation a light by which He guides whom He wills. Every prayer already carries the request: ihdina as-sirat al-mustaqim, guide us to the straight path, in 1:6. Whoever hears of a road that closes does best to ask, for himself first, for the road that stays open, and to leave the sorting of others to Him who holds guidance.",
            "bn": "আয়াতটি যে মোড় ফেরাতে বলে, তা নিজের ভেতরের দিকে। এই সূরাই ৪২:১৩ আয়াতে বলে, যে তাঁর দিকে ফিরে আসে, আল্লাহ তাকে নিজের দিকে পথ দেখান। আর ৪২:৫২ আয়াতে ওহীকে বলে এমন আলো, যা দিয়ে তিনি যাকে চান পথ দেখান। প্রতিটি নামাজেই এই চাওয়াটা আছে: ইহদিনাস সিরাতাল মুসতাকীম, আমাদের সরল পথ দেখাও, ১:৬ আয়াতে। বন্ধ হয়ে যাওয়া পথের কথা যে শোনে, তার জন্য ভালো হল সবার আগে নিজের জন্য সেই পথ চাওয়া, যা খোলা থাকে। আর অন্যদের বাছাইয়ের ভার ছেড়ে দেওয়া তাঁর হাতে, হিদায়াত যাঁর হাতে।"
          }
        ]
      }
    ]
  },
  "42:48": {
    "sections": [
      {
        "h": {
          "en": "If the Call Goes Unanswered",
          "bn": "ডাকে সাড়া না এলে"
        },
        "p": [
          {
            "en": "Fa-in a'radu: so if they turn away. The verse picks up where 42:47 left off. There people were told to respond to their Lord before a Day comes from Allah that cannot be turned back, a Day with no refuge and no denial. Now the verse looks at the other outcome, the call refused. Ibn Kathir names those meant: the idolaters, al-mushrikun. Al-Baghawi says they turn away from answering, and al-Qurtubi says they turn away from faith. Either way, the turning is the refusal of the very response 42:47 asked for.",
            "bn": "ফাইন আ'রাদূ: যদি তারা মুখ ফিরিয়ে নেয়। ৪২:৪৭ আয়াত যেখানে থেমেছিল, এ আয়াত সেখান থেকেই শুরু। সেখানে বলা হয়েছিল, আল্লাহর পক্ষ থেকে এমন দিন আসার আগেই রবের ডাকে সাড়া দাও, যে দিন ফেরানো যাবে না, যেদিন কোনো আশ্রয় থাকবে না, অস্বীকারেরও সুযোগ থাকবে না। এবার আয়াত তাকায় উল্টো ফলের দিকে: ডাক প্রত্যাখ্যাত হলে কী হবে। ইবন কাসীর বলেন, এখানে উদ্দেশ্য মুশরিকরা। বাগাভী বলেন, তারা সাড়া দেওয়া থেকে মুখ ফেরায়। কুরতুবী বলেন, তারা ঈমান থেকে মুখ ফেরায়। দুই ব্যাখ্যাতেই এই মুখ ফেরানো মানে ৪২:৪৭ আয়াত যে সাড়া চেয়েছিল, ঠিক সেটাকেই ফিরিয়ে দেওয়া।"
          },
          {
            "en": "At-Tabari draws the scene out in full. If these idolaters turn away, O Muhammad, from the truth you brought them and the right guidance you called them to, and do not answer you, and refuse to accept it from you, then leave them, fa-da'hum. Ma'arif al-Qur'an hears the first half as consolation. The Prophet ﷺ is comforted and reassured: if these people do not come to their senses, despite his preaching again and again and despite his tireless efforts, he should not worry. The command and the comfort arrive together.",
            "bn": "তাবারী দৃশ্যটা পুরোপুরি খুলে বলেন। হে মুহাম্মাদ, তুমি তাদের কাছে যে সত্য এনেছ আর যে সঠিক পথের দিকে ডেকেছ, তা থেকে এই মুশরিকরা যদি মুখ ফিরিয়ে নেয়, তোমার ডাকে সাড়া না দেয়, তোমার কাছ থেকে তা গ্রহণ করতে অস্বীকার করে, তবে তাদের ছেড়ে দাও: ফাদা'হুম। মাআরিফুল কুরআন প্রথম অংশটিকে সান্ত্বনা হিসেবে পড়ে। নবী ﷺ-কে আশ্বস্ত করা হচ্ছে। বারবার দাওয়াত দেওয়ার পরও, অক্লান্ত চেষ্টার পরও এরা যদি হুঁশে না ফেরে, তাঁর দুশ্চিন্তার কিছু নেই। নির্দেশ আর সান্ত্বনা এখানে একসঙ্গে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Watchman Over Their Deeds",
          "bn": "আমলের পাহারাদার নন"
        },
        "p": [
          {
            "en": "Fa-ma arsalnaka 'alayhim hafizan: then We have not sent you over them as a hafiz. The commentators agree on the kind of keeping denied. At-Tabari: not as a raqib, a watcher, keeping their deeds over them and counting them up. Al-Muyassar and al-Qurtubi's first gloss: a guardian of their deeds, to bring them to account for them. As-Sa'di: to keep their deeds and be questioned about them. Each time the hafiz holds the record and does the reckoning, and that office the verse withholds from the Messenger.",
            "bn": "ফামা আরসালনাকা আলাইহিম হাফীযা: আমি তোমাকে তাদের উপর হাফীয করে পাঠাইনি। কোন ধরনের পাহারাদারির কথা অস্বীকার করা হচ্ছে, তাফসীরকারেরা তাতে একমত। তাবারী বলেন, আমি তোমাকে তাদের কাছে রাকীব, অর্থাৎ নজরদার করে পাঠাব না, যে তাদের আমল আগলে রাখবে আর গুনে গুনে হিসাব রাখবে। মুয়াসসার এবং কুরতুবীর প্রথম ব্যাখ্যা: তাদের আমলের রক্ষক, যাতে তুমি সেগুলোর জন্য তাদের হিসাব নিতে পারো। সা'দী বলেন, তাদের আমল সংরক্ষণ করা আর সে বিষয়ে জিজ্ঞাসিত হওয়া। প্রতিটি ব্যাখ্যায় হাফীয সেই ব্যক্তি, যার হাতে খাতা আর হিসাব। আয়াত রাসূলকে সেই দায়িত্ব দেয়নি।"
          },
          {
            "en": "Al-Qurtubi adds a second gloss, introduced with qila, it was said: appointed over them, never leaving them until they believe; that is, it is not for you to compel them to faith, laysa laka ikrahuhum 'ala al-iman. Ibn Kathir uses another word: lasta 'alayhim bi-musaytir, you hold no control over them. So the glosses look from two sides: the reckoning that comes afterwards, and the forcing of belief now. Both lift from the Prophet ﷺ a burden that belongs elsewhere.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: তাদের উপর নিযুক্ত, ঈমান না আনা পর্যন্ত তাদের পিছু না ছাড়া। তারপর খুলে বলেন: তাদের ঈমান আনতে বাধ্য করা তোমার কাজ নয়, লাইসা লাকা ইকরাহুহুম আলাল ঈমান। ইবন কাসীর ভিন্ন শব্দ ব্যবহার করেন: লাসতা আলাইহিম বিমুসাইতির, তাদের উপর তোমার কোনো কর্তৃত্ব নেই। ব্যাখ্যাগুলো তাই দুই দিক থেকে দেখে। একটি পরের হিসাব-নিকাশের কথা, অন্যটি এখনই জোর করে ঈমান আনানোর কথা। দুটোই নবী ﷺ-এর কাঁধ থেকে এমন বোঝা নামিয়ে দেয়, যা অন্য কারও।"
          }
        ]
      },
      {
        "h": {
          "en": "Delivering Is the Whole Task",
          "bn": "পৌঁছে দেওয়াই পুরো দায়িত্ব"
        },
        "p": [
          {
            "en": "In 'alayka illa al-balagh: upon you is nothing but the conveying. Al-Baghawi glosses the opening in as ma, a plain negation, so the phrase is a negation closed by illa, except: every other duty is shut out and one is left. At-Tabari puts it in the Prophet's ﷺ terms: nothing is upon you, O Muhammad, except to convey to them the message We sent you to them with, and once you have conveyed it, you have discharged what was upon you. The task has an edge, and the edge is reached when the words have been delivered.",
            "bn": "ইন আলাইকা ইল্লাল বালাগ: পৌঁছে দেওয়া ছাড়া তোমার উপর আর কিছু নেই। বাগাভী শুরুর 'ইন'-কে 'মা' দিয়ে ব্যাখ্যা করেন, অর্থাৎ এটি সরল না-বাচক শব্দ। ফলে বাক্যটা এক না-বাচক কথা, যার শেষে 'ইল্লা', ছাড়া। বাকি সব দায় বাদ পড়ে যায়, থাকে একটিই। তাবারী কথাটা বলেন নবী ﷺ-কে সম্বোধন করে: হে মুহাম্মাদ, যে বার্তা দিয়ে আমি তোমাকে তাদের কাছে পাঠিয়েছি, তা পৌঁছে দেওয়া ছাড়া তোমার আর কোনো দায় নেই। পৌঁছে দিলেই তোমার দায়িত্ব আদায় হয়ে গেল। কাজটার একটা সীমা আছে, আর কথা পৌঁছে গেলেই সে সীমায় পৌঁছানো হয়।"
          },
          {
            "en": "Ibn Kathir glosses it as all We charged you with is to convey Allah's message to them, and sets two verses beside it. One is 2:272: not upon you is their guidance, but Allah guides whom He wills. The other is 13:40: your duty is only to convey, and upon Us is the reckoning. The second half of 13:40 answers a question 42:48 leaves open. If the Messenger is not the keeper of their deeds, who is? The reckoning has not been cancelled. It has simply been placed with the One to whom it belongs.",
            "bn": "ইবন কাসীরের ব্যাখ্যা: আমি তোমাকে শুধু এ দায়িত্বই দিয়েছি যে আল্লাহর বার্তা তাদের কাছে পৌঁছে দেবে। পাশে তিনি দুটি আয়াত রাখেন। একটি ২:২৭২: তাদের হিদায়াতের দায় তোমার নয়, বরং আল্লাহ যাকে চান হিদায়াত দেন। অন্যটি ১৩:৪০: তোমার দায়িত্ব শুধু পৌঁছে দেওয়া, আর হিসাব নেওয়া আমার কাজ। ৪২:৪৮ আয়াত একটা প্রশ্ন খোলা রেখে দেয়, ১৩:৪০ আয়াতের শেষাংশ তার জবাব দেয়। রাসূল যদি তাদের আমলের পাহারাদার না হন, তবে কে? হিসাব বাতিল হয়নি। সেটা রাখা হয়েছে তাঁর হাতে, যাঁর কাজ সেটা।"
          },
          {
            "en": "As-Sa'di carries the thought to its end. When you have done what is upon you, your reward is owed by Allah, whether they respond or turn away, and their reckoning is with Allah, who keeps over them their deeds small and great, outward and hidden. The worth of the caller's work is settled at delivery, before any answer comes. For anyone who calls to good today, the verse offers the same relief: a refusal does not cancel the deed of having said the truth well.",
            "bn": "সা'দী চিন্তাটাকে শেষ পর্যন্ত নিয়ে যান। তোমার যা দায়িত্ব তা যখন আদায় করেছ, তোমার প্রতিদান আল্লাহর কাছে প্রাপ্য হয়ে গেছে, তারা সাড়া দিক বা মুখ ফিরিয়ে নিক। আর তাদের হিসাব আল্লাহর কাছে, যিনি তাদের ছোট-বড়, প্রকাশ্য-গোপন সব আমল সংরক্ষণ করেন। অর্থাৎ জবাব আসার আগেই, পৌঁছে দেওয়ার মুহূর্তেই আহ্বানকারীর কাজের মূল্য স্থির হয়ে যায়। আজ যে কেউ ভালোর দিকে ডাকে, এ আয়াত তাকেও একই স্বস্তি দেয়। কেউ ফিরিয়ে দিলেও সত্য কথাটা সুন্দর করে বলার আমল বাতিল হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Line on Abrogation",
          "bn": "রহিত হওয়ার এক বর্ণনা"
        },
        "p": [
          {
            "en": "Right after in 'alayka illa al-balagh, al-Qurtubi records another view, again with qila, it was said: this was abrogated by the verse of fighting, ayat al-qital. He names no one who held it and does not weigh it. None of the other commentaries fetched for this verse, at-Tabari, Ibn Kathir, as-Sa'di, al-Baghawi, al-Muyassar or Ma'arif al-Qur'an, mentions abrogation here; they explain the words as they read. This article reports the view as al-Qurtubi relays it, unattributed, and takes no position on whether it is right.",
            "bn": "ইন আলাইকা ইল্লাল বালাগ-এর ঠিক পরেই কুরতুবী আরেকটি মত উল্লেখ করেন, এবারও 'কীলা', বলা হয়েছে, দিয়ে: এ অংশটি কিতালের আয়াত দিয়ে রহিত হয়ে গেছে। কে এ মত দিয়েছেন, তিনি তার নাম বলেন না, মতটিকে যাচাইও করেন না। এ আয়াতের জন্য আর যেসব তাফসীর দেখা হয়েছে, অর্থাৎ তাবারী, ইবন কাসীর, সা'দী, বাগাভী, মুয়াসসার ও মাআরিফুল কুরআন, তাদের কেউই এখানে রহিত হওয়ার কথা তোলেননি। তাঁরা শব্দগুলো যেমন আছে তেমনই ব্যাখ্যা করেছেন। এ প্রবন্ধ মতটি কুরতুবী যেভাবে নামহীন অবস্থায় এনেছেন সেভাবেই জানিয়ে দিল। সেটা ঠিক কি না, এ নিয়ে কোনো অবস্থান নিচ্ছে না।"
          },
          {
            "en": "The verse speaks of people who turned away from the Prophet's ﷺ call in his own time, at-Tabari's these idolaters, and tells the Prophet what his role toward them was. It describes what the text describes and licenses nothing against any living person or community. Nor does it hand any reader the office it withholds even from the Messenger, keeper of other people's deeds and their reckoner. If the Messenger was told to leave the reckoning to Allah, no one after him has been given it.",
            "bn": "আয়াতটি সেই লোকদের কথা বলে, যারা নবী ﷺ-এর নিজের যুগে তাঁর দাওয়াত থেকে মুখ ফিরিয়ে নিয়েছিল, তাবারীর ভাষায় 'এই মুশরিকরা'। আর নবীকে জানিয়ে দেয়, তাদের ব্যাপারে তাঁর ভূমিকা কী ছিল। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। যে দায়িত্ব রাসূলকেও দেওয়া হয়নি, অন্যের আমলের পাহারাদার আর তাদের হিসাব নেওয়ার দায়িত্ব, তা কোনো পাঠকের হাতেও তুলে দেয় না। রাসূলকেই যখন হিসাবের ভার আল্লাহর কাছে ছেড়ে দিতে বলা হয়েছে, তাঁর পরে আসা কাউকে সে ভার দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Given as a Taste",
          "bn": "রহমতের স্বাদ"
        },
        "p": [
          {
            "en": "The second half turns from them to al-insan, man. Wa-inna idha adhaqna al-insana minna rahmatan: and when We let man taste mercy from Us. The commentators fill the word mercy with the goods of this world. At-Tabari: when We make the son of Adam rich and give him abundance from Us, that is the mercy meant. Al-Baghawi reports Ibn Abbas: wealth and health. Al-Qurtubi: ease and health. Ibn Kathir: ease and blessing. As-Sa'di: bodily health, plentiful provision, standing and the like. Al-Muyassar: wealth and ample means, and more besides.",
            "bn": "দ্বিতীয় অংশ 'তাদের' থেকে ফিরে আসে আল-ইনসান, অর্থাৎ মানুষের দিকে। ওয়া ইন্না ইযা আযাকনাল ইনসানা মিন্না রাহমাতান: আমি যখন মানুষকে আমার পক্ষ থেকে রহমতের স্বাদ দিই। রহমত শব্দটিকে তাফসীরকারেরা দুনিয়ার নিয়ামত দিয়ে ভরে দেন। তাবারী বলেন, আমি যখন আদমসন্তানকে সচ্ছল করি, নিজের কাছ থেকে প্রাচুর্য দিই, সেটাই এখানকার রহমত। বাগাভী ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন: সম্পদ আর সুস্থতা। কুরতুবী বলেন, সচ্ছলতা আর সুস্থতা। ইবন কাসীর বলেন, স্বাচ্ছন্দ্য আর নিয়ামত। সা'দী বলেন, শরীরের সুস্থতা, প্রশস্ত রিযিক, মর্যাদা ইত্যাদি। মুয়াসসার বলে, সম্পদ, প্রাচুর্য, আরও অনেক কিছু।"
          },
          {
            "en": "Fariha biha: he rejoices in it. Here the commentators differ in tone. At-Tabari keeps it plain: he is pleased with the wealth We gave him and the abundance and plenty of property We provided. Al-Qurtubi's gloss is sharper: batira biha, he grows insolent with it. Ibn Kathir joins the two words: when blessing reaches him, ashira wa batira, he becomes giddy and insolent. So at-Tabari describes delight, and the other two name it as excess. The verse's own word is farah, joy, and which joy is meant is the question the commentators answer differently.",
            "bn": "ফারিহা বিহা: সে তাতে আনন্দিত হয়। এখানে তাফসীরকারদের সুর ভিন্ন। তাবারী কথাটা সাদামাটা রাখেন: আমি যে সচ্ছলতা দিয়েছি, যে প্রাচুর্য আর বিপুল সম্পদ দিয়েছি, তাতে সে খুশি হয়। কুরতুবীর ব্যাখ্যা আরও কড়া: বাতিরা বিহা, তা পেয়ে সে দম্ভে ফুলে ওঠে। ইবন কাসীর দুটি শব্দ একসঙ্গে আনেন: নিয়ামত পেলে সে আশিরা ওয়া বাতিরা, উল্লাসে মাতে আর অহংকারী হয়ে ওঠে। অর্থাৎ এক ব্যাখ্যায় আছে শুধু খুশি, অন্যগুলোতে সেই খুশিকে বাড়াবাড়ি বলা হয়েছে। আয়াতের নিজের শব্দ 'ফারাহ', আনন্দ। কোন আনন্দের কথা, সেই প্রশ্নের জবাব তাফসীরকারেরা ভিন্নভাবে দেন।"
          },
          {
            "en": "As-Sa'di places the fault in where the joy stops. He rejoices in it with a joy confined to it that does not pass beyond it, and from that follow his resting content in the gift and his turning away from the Giver, al-mun'im. On this reading the gift is not the problem, and neither is gladness at it. The problem is gladness with nowhere further to go. The verse itself has already named the source with minna, from Us, and that is exactly what the confined joy forgets.",
            "bn": "সা'দী দোষটা খুঁজে পান আনন্দ কোথায় গিয়ে থামে, সেখানে। তাঁর ভাষায়, সে এমন আনন্দে মাতে যা দানটাতেই সীমাবদ্ধ, তার বাইরে যায় না। এর ফলে সে দানের উপরই নিশ্চিন্ত হয়ে বসে থাকে, আর দাতা আল-মুনইম থেকে মুখ ফিরিয়ে নেয়। এ ব্যাখ্যায় দান সমস্যা নয়, দান পেয়ে খুশি হওয়াও সমস্যা নয়। সমস্যা হলো এমন খুশি, যার আর কোথাও যাওয়ার পথ নেই। আয়াত নিজেই এক শব্দে উৎসের নাম বলে দিয়েছে: মিন্না, আমার পক্ষ থেকে। আটকে থাকা আনন্দ ঠিক এই কথাটাই ভুলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man Who Is Many",
          "bn": "এক মানুষ, অনেক মানুষ"
        },
        "p": [
          {
            "en": "The grammar of the verse shifts in midstream. It says al-insan, man, in the singular, then wa-in tusibhum, and if evil befalls them, in the plural, then returns to al-insan. At-Tabari stops on this. The pronoun comes out in the masculine plural, he explains, though man was mentioned before as one, because al-insan here carries the meaning of a plural: man as a kind, not one man. Ibn Kathir glosses the them in the same way, as an-nas, the people. The single word was a whole population all along.",
            "bn": "আয়াতের ব্যাকরণ মাঝপথে বদলে যায়। প্রথমে একবচনে আল-ইনসান, মানুষ। তারপর বহুবচনে ওয়া ইন তুসিবহুম, আর যদি তাদের উপর মন্দ আসে। তারপর আবার আল-ইনসান। তাবারী এখানে থামেন। তিনি বলেন, মানুষ শব্দটি আগে একবচনে এলেও সর্বনাম এসেছে পুরুষবাচক বহুবচনে, কারণ এখানে আল-ইনসান মানে বহু: একজন মানুষ নয়, গোটা মানবজাতি। ইবন কাসীরও 'তাদের' শব্দটির ব্যাখ্যা করেন একইভাবে: আন-নাস, মানুষজন। একবচনের শব্দটির ভেতরে শুরু থেকেই ছিল গোটা মানবসমাজ।"
          },
          {
            "en": "Then who is this man? Here the commentators genuinely differ. Al-Qurtubi narrows him: al-insan al-kafir, the disbelieving human, so that the verse continues its account of those who turned away. As-Sa'di widens him to the human condition. He opens the half with the words then He mentions the state of man, and he calls ingratitude for the earlier blessing man's nature, tabi'atuhu. Ibn Kathir stands between them: this is the state of most people, except whom Allah has guided and inspired with right conduct, and who are among those who believe and do righteous deeds.",
            "bn": "তাহলে এই মানুষটি কে? এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। কুরতুবী পরিসর ছোট করেন: আল-ইনসান আল-কাফির, কাফির মানুষ। তাঁর ব্যাখ্যায় আয়াত মুখ ফেরানো লোকদের কথাই বলে চলেছে। সা'দী পরিসর বড় করে গোটা মানব-অবস্থায় নিয়ে যান। এ অংশ তিনি শুরু করেন এ কথা দিয়ে: এরপর আল্লাহ মানুষের অবস্থার কথা বলেন। আগের নিয়ামতের নাশোকরিকে তিনি বলেন মানুষের তবিয়ত, তার স্বভাব। ইবন কাসীর দুজনের মাঝামাঝি। তিনি বলেন, এ হলো অধিকাংশ মানুষের অবস্থা, তারা ছাড়া যাদের আল্লাহ হিদায়াত দিয়েছেন, সঠিক পথের বুঝ দিয়েছেন, আর যারা ঈমান এনে নেক আমল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting Losses, Denying Gifts",
          "bn": "বিপদ গোনে, নিয়ামত ভোলে"
        },
        "p": [
          {
            "en": "Wa-in tusibhum sayyi'atun: and if an evil befalls them. The glosses mirror the mercy. At-Tabari: want, poverty and a narrow living. Ibn Kathir: drought, retribution, trial and hardship. Al-Baghawi: drought. As-Sa'di: sickness or poverty. Al-Muyassar: poverty and sickness. Then bima qaddamat aydihim, for what their hands sent ahead: at-Tabari reads it as the disobedience to Allah they committed before, the hardship being its punishment. The verse names the cause in a phrase and moves on, and so does this article; 42:30 takes up that phrase.",
            "bn": "ওয়া ইন তুসিবহুম সাইয়িআতুন: আর যদি তাদের উপর কোনো মন্দ এসে পড়ে। এ শব্দের ব্যাখ্যা রহমতের ব্যাখ্যারই উল্টো ছবি। তাবারী বলেন, অভাব, দারিদ্র্য আর টানাটানির জীবন। ইবন কাসীর বলেন, খরা, শাস্তি, পরীক্ষা আর কষ্ট। বাগাভী বলেন, খরা। সা'দী বলেন, অসুখ বা দারিদ্র্য। মুয়াসসার বলে, দারিদ্র্য আর অসুখ। তারপর বিমা কাদ্দামাত আইদীহিম, তাদের হাত যা আগে পাঠিয়েছে তার কারণে। তাবারী বলেন, আগে তারা আল্লাহর যে নাফরমানি করেছে, কষ্টটা তারই শাস্তি। আয়াত এক টুকরো কথায় কারণটা বলে এগিয়ে যায়, এ প্রবন্ধও তা-ই করছে। এ কথাটা নিয়ে বিস্তারিত আলোচনা ৪২:৩০ আয়াতে।"
          },
          {
            "en": "Fa-inna al-insana kafur: then man is ungrateful. At-Tabari: man is a denier of his Lord's blessings; he counts up the calamities and denies the blessings, yu'addidu al-masa'ib wa yajhadu al-ni'am. Al-Muyassar and al-Qurtubi say nearly the same, with forgets the blessings in place of denies them, and al-Qurtubi ties it to the blessing that came before. At-Tabari also gives the inner side of it: when the hardship came, he denied Allah's blessing and despaired of any good.",
            "bn": "ফাইন্নাল ইনসানা কাফূর: তখন মানুষ বড়ই অকৃতজ্ঞ। তাবারী বলেন, মানুষ তার রবের নিয়ামত অস্বীকারকারী। সে বিপদগুলো গুনে গুনে বলে, আর নিয়ামতগুলো অস্বীকার করে: ইউআদ্দিদুল মাসাইবা ওয়া ইয়াজহাদুন নিআম। মুয়াসসার আর কুরতুবীও প্রায় একই কথা বলেন, শুধু 'অস্বীকার করে'-র জায়গায় বলেন 'ভুলে যায়'। কুরতুবী কথাটা জুড়ে দেন আগে পাওয়া নিয়ামতের সঙ্গে। তাবারী ভেতরের দিকটাও দেখান: কষ্ট আসতেই সে আল্লাহর নিয়ামত অস্বীকার করে বসে, আর সব কল্যাণের ব্যাপারে নিরাশ হয়ে যায়।"
          },
          {
            "en": "Others name what is lost. Al-Baghawi: at the first hardship he forgets and denies all of Allah's blessings that went before. Ibn Kathir: he denies the blessing that came first and knows nothing but the present hour; if blessing reaches him he grows giddy and insolent, and if trial reaches him he despairs and loses hope. As-Sa'di: his nature is ingratitude for the earlier blessing and resentment at the evil that struck him. The common thread is memory. One hard season is allowed to outweigh every gift before it.",
            "bn": "অন্যেরা বলেন কী হারিয়ে যায়। বাগাভী বলেন, প্রথম কষ্টেই সে আল্লাহর আগের সব নিয়ামত ভুলে যায়, অস্বীকার করে। ইবন কাসীর বলেন, আগের নিয়ামত সে অস্বীকার করে, বর্তমান মুহূর্ত ছাড়া আর কিছু চেনে না। নিয়ামত পেলে উল্লাসে মাতে আর অহংকারী হয়, পরীক্ষা এলে হতাশ হয়ে আশা ছেড়ে দেয়। সা'দী বলেন, আগের নিয়ামতের নাশোকরি আর বিপদের সময় অসন্তোষ, এ-ই তার স্বভাব। সবগুলো ব্যাখ্যার মিল এক জায়গায়: স্মৃতি। একটি কঠিন সময়কে সে আগের সব দানের চেয়ে ভারী হতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Believer Does Instead",
          "bn": "মুমিন যা করে"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with the opposite picture, and cites the Messenger of Allah ﷺ for it. Sahih Muslim (2999) gives the wording from Suhayb: How wondrous is the affair of the believer! All of his affair is good, and that is for no one but the believer. If something pleasing befalls him, he gives thanks, and that is good for him; and if something harmful befalls him, he is patient, and that is good for him. The narration is general and is not reported about this verse; Ibn Kathir brings it as a contrast.",
            "bn": "ইবন কাসীর শেষ করেন উল্টো ছবিটা দিয়ে, আর তার জন্য আল্লাহর রাসূল ﷺ-এর বাণী আনেন। সহীহ মুসলিমে (২৯৯৯) সুহাইব (রাঃ)-এর বর্ণনায় শব্দগুলো এমন: মুমিনের ব্যাপারটা কী আশ্চর্য! তার সব ব্যাপারই কল্যাণকর, আর এ সুযোগ মুমিন ছাড়া আর কারও নেই। খুশির কিছু ঘটলে সে শোকর করে, তা তার জন্য কল্যাণ। আর কষ্টের কিছু ঘটলে সে সবর করে, তা-ও তার জন্য কল্যাণ। এ হাদীস সাধারণ কথা, এ আয়াত সম্পর্কে বর্ণিত হয়নি। ইবন কাসীর এটি এনেছেন বৈপরীত্য দেখাতে।"
          },
          {
            "en": "Set beside the verse, the hadith answers both moments. The man of the verse meets mercy with joy that stops at the gift, and meets hardship by forgetting the gift. The believer of the hadith meets the pleasing with thanks and the harmful with patience, and both become good. None of the commentaries fetched for this verse reports a sound hadith as its occasion of revelation. What Ibn Kathir offers is a mirror held up to the verse, not a cause behind it.",
            "bn": "আয়াতের পাশে রাখলে হাদীসটি দুই মুহূর্তেরই জবাব দেয়। আয়াতের মানুষটি রহমত পেলে খুশি হয়, কিন্তু সে খুশি দানেই আটকে থাকে। কষ্ট এলে দানটাই ভুলে যায়। হাদীসের মুমিন খুশির জিনিস পেলে শোকর করে, কষ্টের জিনিস এলে সবর করে, আর দুটোই তার জন্য কল্যাণ হয়ে যায়। এ আয়াতের জন্য দেখা কোনো তাফসীর এর শানে নুযূল হিসেবে কোনো সহীহ হাদীস বর্ণনা করেনি। ইবন কাসীর যা দেন, তা আয়াতের সামনে ধরা একটি আয়না, আয়াতের পেছনের কারণ নয়।"
          },
          {
            "en": "The commentaries fetched here do not draw a link between the verse's two halves, so what follows is a reader's observation, not theirs. The first half tells the Messenger that the response of others is not his to own. The second shows man treating the gift as if it were his to keep. One lesson runs through both: what is ours is the deed, the delivery and the thanks. The outcome, the gift and the reckoning are held by the One who said minna, from Us.",
            "bn": "এখানে দেখা তাফসীরগুলো আয়াতের দুই অংশের মধ্যে কোনো যোগসূত্র টানেনি। তাই এরপরের কথাটা পাঠকের পর্যবেক্ষণ, তাঁদের নয়। প্রথম অংশ রাসূলকে জানায়, অন্যদের সাড়া দেওয়া না-দেওয়ার মালিক তিনি নন। দ্বিতীয় অংশ দেখায়, মানুষ দানকে এমনভাবে আঁকড়ে ধরে যেন সেটা তার নিজের সম্পত্তি। দুই অংশে একই শিক্ষা: আমাদের ভাগে আছে আমল, পৌঁছে দেওয়া আর শোকর। ফলাফল, দান আর হিসাব থাকে তাঁর হাতে, যিনি বলেছেন 'মিন্না', আমার পক্ষ থেকে।"
          }
        ]
      }
    ]
  },
  "42:50": {
    "sections": [
      {
        "h": {
          "en": "One Sentence, Four Households",
          "bn": "এক বাক্যে চার ঘর"
        },
        "p": [
          {
            "en": "Aw yuzawwijuhum dhukranan wa-inathan: or He pairs them, males and females. The verse opens with 'or', so it finishes a sentence that 42:49 began. There Allah declares that the dominion of the heavens and the earth is His, that He creates what He wills, and that He gives daughters to whom He wills and sons to whom He wills. Here the list is completed with a third gift, both kinds together, and a fourth portion: wa-yaj'alu man yasha'u 'aqima, and He makes whom He wills barren.",
            "bn": "আও ইউযাওয়িজুহুম যুকরানান ওয়া ইনাসা: অথবা তিনি তাদের পুত্র ও কন্যা মিলিয়ে দেন। আয়াতের শুরুতেই 'অথবা', তাই এটি ৪২:৪৯ আয়াতে শুরু হওয়া বাক্যেরই শেষ অংশ। সেখানে আল্লাহ জানিয়েছেন, আসমান ও যমীনের রাজত্ব তাঁরই। তিনি যা চান সৃষ্টি করেন, যাকে চান কন্যা দেন, যাকে চান পুত্র দেন। এখানে তালিকা পূর্ণ হয় তৃতীয় দান দিয়ে, দুই ধরনের সন্তান একসঙ্গে। তারপর আসে চতুর্থ ভাগ: ওয়া ইয়াজআলু মান ইয়াশাউ আকীমা, আর যাকে চান তিনি বন্ধ্যা করেন।"
          },
          {
            "en": "Ibn Kathir draws the four out plainly: Allah has made people four kinds, some given daughters, some given sons, some given both, and some withheld from both and made barren, with no offspring. The Muyassar reads the two verses the same way, adding to each of the first two gifts that it comes without the other. Ma'arif al-Qur'an notes that 42:49 names daughters before sons, and, citing al-Qurtubi, relays a saying of Wathila ibn al-Asqa' (RA) about a mother whose first child is a daughter.",
            "bn": "ইবন কাসীর চারটি ভাগ সোজাসুজি গুনে দেখান। আল্লাহ মানুষকে চারটি ভাগে ভাগ করেছেন: কাউকে দেন কন্যা, কাউকে পুত্র, কাউকে দুই-ই, আর কাউকে দুই থেকেই বঞ্চিত রেখে বন্ধ্যা করেন, তার কোনো বংশধর থাকে না। মুয়াসসারও দুই আয়াতকে এভাবেই পড়ে, আর প্রথম দুটি দানের প্রতিটির সঙ্গে যোগ করে যে তা আসে অন্যটি ছাড়া। মাআরিফুল কুরআন লক্ষ করে, ৪২:৪৯ আয়াতে কন্যার নাম এসেছে পুত্রের আগে। কুরতুবীর বরাতে সেখানে ওয়াসিলা ইবনুল আসকা (রাঃ)-এর একটি উক্তিও আছে, এমন মাকে নিয়ে যাঁর প্রথম সন্তান মেয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an also draws a plain consequence from the pair. No one's intention or authority has any share in the creation of a human being, it says, not even that of the parents, who are only its apparent agents; the mother does not even know, before the birth, what is being formed in her womb. Every portion in the list, then, arrives as Allah's gift or Allah's withholding, and the verbs bear that out: He gives, He pairs, He makes.",
            "bn": "মাআরিফুল কুরআন দুই আয়াত থেকে একটি সরল সিদ্ধান্তও টানে। মানুষ সৃষ্টিতে কারও ইচ্ছা বা ক্ষমতার কোনো অংশ নেই, এমনকি মা-বাবারও নয়। তাঁরা কেবল বাহ্যিক মাধ্যম। জন্মের আগে মা জানেনই না তাঁর গর্ভে কী গড়ে উঠছে। তাহলে তালিকার প্রতিটি ভাগ আসে হয় আল্লাহর দান হয়ে, নয়তো তাঁর আটকে রাখা হয়ে। ক্রিয়াগুলোও সে কথাই বলে: তিনি দেন, তিনি মেলান, তিনি করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pairing, Read Three Ways",
          "bn": "জোড়া মেলানোর তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The verb yuzawwijuhum, from the root z-w-j, to pair, is where the commentators part ways. At-Tabari gives Mujahid, with his chain through Ibn Abi Najih: He mixes them, and tazwij is that a woman bears a boy, then a girl, then a boy, then a girl. Ad-Dahhak, also in at-Tabari, says the same in fewer words: the woman bears a male once and a female once. Al-Qurtubi opens his own comment on the phrase with Mujahid's alternating births.",
            "bn": "যা-ওয়াও-জীম ধাতু থেকে আসা ইউযাওয়িজুহুম ক্রিয়াতেই তাফসীরকারদের পথ আলাদা হয়ে যায়। ধাতুটির অর্থ জোড়া বাঁধা। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: তিনি তাদের মিশিয়ে দেন। তাযবীজ মানে, নারী একটি ছেলে জন্ম দেয়, তারপর একটি মেয়ে, আবার ছেলে, আবার মেয়ে। তাবারীতেই দাহহাক একই কথা বলেন আরও সংক্ষেপে: নারী একবার পুত্র জন্ম দেয়, একবার কন্যা। কুরতুবীও এ অংশের আলোচনা শুরু করেন মুজাহিদের এই পালাক্রমের জন্ম দিয়ে।"
          },
          {
            "en": "A second reading makes the pairing a single birth. At-Tabari records Ibn Zayd: or He places in one birth a male and a female, as twins. Al-Qurtubi gives the same from Muhammad ibn al-Hanafiyya: she bears twins, a boy and a girl. A third reading finds no order in the verb at all. Qatada, in at-Tabari, swears that our Lord is able to give a man males and females and gather them all for him, and as-Suddi says simply that He gives them females and males.",
            "bn": "দ্বিতীয় ব্যাখ্যায় জোড়া মানে একই প্রসবে দুজন। তাবারী ইবন যায়দের কথা লিখে রাখেন: অথবা তিনি একই গর্ভে একটি পুত্র ও একটি কন্যা দেন, যমজ হিসেবে। কুরতুবী একই কথা আনেন মুহাম্মাদ ইবনুল হানাফিয়্যা থেকে: নারী যমজ জন্ম দেয়, একটি ছেলে ও একটি মেয়ে। তৃতীয় ব্যাখ্যা ক্রিয়ার ভেতরে কোনো ক্রমই দেখে না। তাবারীতে কাতাদা কসম করে বলেন, আমাদের রব একজন পুরুষকে পুত্র ও কন্যা দিয়ে সবাইকে তার জন্য একত্র করতে সক্ষম। সুদ্দী সংক্ষেপে বলেন, তিনি তাদের কন্যা ও পুত্র দুই-ই দেন।"
          },
          {
            "en": "Al-Baghawi, as-Sa'di, the Muyassar and Ibn Kathir all take this third, wider sense: He gathers the two kinds for a person, so that sons and daughters are born to him. Al-Qurtubi adds a note on the language from al-Qutabi: tazwij here is joining sons and daughters together, as the Arabs say zawwajtu ibili when someone herds his large and small camels together. The commentators leave these readings side by side, and so does this article. The same root gives azwaj, mates, in 42:11.",
            "bn": "বাগাভী, সা'দী, মুয়াসসার ও ইবন কাসীর সবাই এই তৃতীয়, প্রশস্ত অর্থটি নেন: তিনি একজনের জন্য দুই ধরনের সন্তান একত্র করেন, ফলে তার ঘরে পুত্রও জন্মায়, কন্যাও। ভাষার দিক থেকে কুরতুবী কুতাবীর একটি কথা যোগ করেন। এখানে তাযবীজ মানে পুত্র ও কন্যাকে একসঙ্গে মেলানো। আরবরা বলে যাওয়াজতু ইবিলী, যখন কেউ তার বড় ও ছোট উটগুলোকে এক পালে মিলিয়ে নেয়। তাফসীরকারেরা ব্যাখ্যাগুলো পাশাপাশি রেখে দিয়েছেন, এ লেখাও তা-ই করছে। একই ধাতু থেকে এসেছে আযওয়াজ, অর্থাৎ জোড়া বা সঙ্গী, ৪২:১১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Aqim and the Severed Line",
          "bn": "আকীম ও ছিন্ন ধারা"
        },
        "p": [
          {
            "en": "The commentators gloss 'aqim briefly. Qatada, as-Suddi and ad-Dahhak, all in at-Tabari, say: no child is born to him. At-Tabari also gives Ibn 'Abbas (RA), with his chain, saying: he does not fertilise. Ibn Zayd's gloss is: he begets not one, and not two. Al-Baghawi says such a person neither bears nor has a child born to him, and Ibn Kathir adds that he has no line of descendants. As-Sa'di and the Muyassar keep to the plain phrase: no child is born to him.",
            "bn": "আকীম শব্দের ব্যাখ্যা তাফসীরকারেরা দেন অল্প কথায়। তাবারীতে কাতাদা, সুদ্দী ও দাহহাক তিনজনই বলেন: তার কোনো সন্তান জন্মায় না। তাবারী নিজ সনদে ইবন আব্বাস (রাঃ)-এর কথাও আনেন: সে গর্ভ সঞ্চার করে না। ইবন যায়দের ব্যাখ্যা: সে একটিও জন্ম দেয় না, দুটিও না। বাগাভী বলেন, এমন মানুষ নিজে জন্ম দেয় না, তার কোনো সন্তানও জন্মায় না। ইবন কাসীর যোগ করেন, তার কোনো বংশধারা থাকে না। সা'দী ও মুয়াসসার সাদামাটা কথাতেই থামেন: তার কোনো সন্তান জন্মায় না।"
          },
          {
            "en": "Al-Qurtubi maps the word's range. One says rajulun 'aqim and imra'atun 'aqim, a barren man and a barren woman, with the same form for both. Its root sense, he says, is cutting off. Hence al-mulk al-'aqim, rule for whose sake ties of kinship are cut by killing and undutifulness, out of fear for the throne; a wind called 'aqim, which pollinates neither cloud nor tree; and the Day of Resurrection called a barren day, since no day comes after it. He quotes a poet: women have grown barren and bear none like him; truly, women are barren of his like.",
            "bn": "শব্দটির পরিধি দেখান কুরতুবী। আরবিতে বলা হয় রাজুলুন আকীম, ইমরাআতুন আকীম, অর্থাৎ বন্ধ্যা পুরুষ, বন্ধ্যা নারী। দুজনের জন্য রূপ একই। তাঁর মতে এর মূল অর্থ কেটে ফেলা। তাই আল-মুলকুল আকীম বলা হয় সেই রাজত্বকে, যা হারানোর ভয়ে হত্যা আর নাফরমানিতে আত্মীয়তার বন্ধন ছিঁড়ে ফেলা হয়। আকীম বাতাস সেটি, যা মেঘ বা গাছ কোনোটিকেই পরাগ দেয় না। আর কিয়ামতের দিনকে বলা হয় আকীম দিন, কারণ এর পরে আর কোনো দিন আসবে না। তিনি এক কবির চরণ আনেন: নারীরা বন্ধ্যা হয়ে গেছে, তার মতো কাউকে আর জন্ম দেয় না; সত্যিই তার মতো সন্তানের বেলায় নারীরা বন্ধ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Prophets Given as Examples",
          "bn": "দৃষ্টান্তে নবীগণ"
        },
        "p": [
          {
            "en": "Several commentators illustrate the four portions with prophets. Al-Baghawi introduces it with qila, it is said, that this concerns the prophets: daughters to Lut (AS), who had two daughters and no son; sons to Ibrahim (AS), who had no daughter; both to Muhammad ﷺ, who had sons and daughters; and the fourth portion to Yahya and 'Isa (AS), to whom no child was born. He then adds two qualifications: this is by way of illustration, and the verse is general for all people. Ibn Kathir quotes al-Baghawi for each example.",
            "bn": "কয়েকজন তাফসীরকার চারটি ভাগের দৃষ্টান্ত দেন নবীদের দিয়ে। বাগাভী কথাটা শুরু করেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে: এ আয়াত নবীদের প্রসঙ্গে। কন্যা পেয়েছিলেন লূত (আঃ), তাঁর দুই মেয়ে ছিল, কোনো ছেলে জন্মায়নি। পুত্র পেয়েছিলেন ইবরাহীম (আঃ), তাঁর কোনো মেয়ে জন্মায়নি। দুই-ই পেয়েছিলেন মুহাম্মাদ ﷺ, তাঁর ছেলেও ছিল, মেয়েও। আর চতুর্থ ভাগে ইয়াহইয়া ও ঈসা (আঃ), তাঁদের কোনো সন্তান জন্মায়নি। এরপর তিনি দুটি শর্ত জুড়ে দেন: এটি দৃষ্টান্ত মাত্র, আর আয়াতটি সব মানুষের জন্য সাধারণ। ইবন কাসীর প্রতিটি দৃষ্টান্ত বাগাভীর নামেই উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Qurtubi relays a stronger form from an-Naqqash: the verse came down about the prophets in particular, though its ruling is general. There Lut (AS) has the daughters, Ibrahim (AS) the sons, Isma'il and Ishaq (AS) both, and 'Isa and Yahya (AS) no child; similar words, he notes, come from Ibn 'Abbas (RA) and Ishaq ibn Bishr. Ishaq's own version: it came down about the prophets and then became general. Lut had two daughters, Ibrahim eight sons, the Prophet ﷺ four sons and four daughters, and Yahya no child. Al-Qurtubi remarks that Ishaq did not mention 'Isa.",
            "bn": "কুরতুবী নাক্কাশ থেকে আরও জোরালো একটি রূপ আনেন: আয়াতটি নাযিল হয়েছিল বিশেষভাবে নবীদের নিয়ে, যদিও এর বিধান সবার জন্য। সে বর্ণনায় লূত (আঃ) পান কন্যা, ইবরাহীম (আঃ) পুত্র, ইসমাঈল ও ইসহাক (আঃ) দুই-ই, আর ঈসা ও ইয়াহইয়া (আঃ)-এর কোনো সন্তান নেই। কুরতুবী জানান, ইবন আব্বাস (রাঃ) ও ইসহাক ইবন বিশর থেকেও এমন কথা এসেছে। ইসহাকের নিজের ভাষ্য: আয়াতটি নবীদের নিয়ে নেমেছিল, পরে সবার জন্য সাধারণ হয়েছে। লূতের ছিল দুই কন্যা, ইবরাহীমের আটটি পুত্রসন্তান, নবী ﷺ-এর চারজন পুত্র ও চারজন কন্যা, আর ইয়াহইয়ার কোনো সন্তান ছিল না। কুরতুবী লক্ষ করেন, ইসহাক ঈসার কথা বলেননি।"
          },
          {
            "en": "Ibn al-'Arabi, quoted by al-Qurtubi, gives a third version from 'our scholars'. In it the pairing means Adam (AS), to whom Hawwa' bore twins, a male and a female, in every pregnancy. Likewise, he says, Muhammad ﷺ had sons and daughters, and he names them: al-Qasim, at-Tayyib, at-Tahir, 'Abdullah, Zaynab, Umm Kulthum, Ruqayya and Fatima, all from Khadija (RA), and Ibrahim from Mariya the Copt. The counts differ from report to report, and each is left with the one who gave it.",
            "bn": "কুরতুবী ইবনুল আরাবী থেকে 'আমাদের আলেমদের' তৃতীয় আরেকটি ভাষ্য উদ্ধৃত করেন। সেখানে জোড়া মেলানোর দৃষ্টান্ত আদম (আঃ): হাওয়া প্রতিবার গর্ভে তাঁর জন্য যমজ জন্ম দিতেন, একটি ছেলে ও একটি মেয়ে। তেমনি মুহাম্মাদ ﷺ-এর ছিল ছেলে ও মেয়ে, আর ইবনুল আরাবী তাঁদের নাম বলেন: কাসিম, তাইয়িব, তাহির, আবদুল্লাহ, যাইনাব, উম্মু কুলসূম, রুকাইয়া ও ফাতিমা, সবাই খাদীজা (রাঃ)-এর গর্ভে; আর ইবরাহীম, মারিয়া কিবতিয়ার গর্ভে। এসব বর্ণনায় সংখ্যা মেলে না। প্রতিটি সংখ্যা যিনি বলেছেন, তাঁর নামেই রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing First, Then Able",
          "bn": "আগে জ্ঞান, তারপর ক্ষমতা"
        },
        "p": [
          {
            "en": "The verse closes, innahu 'alimun qadir: He is Knowing, Able. At-Tabari explains the two names together: Allah has knowledge of what He creates and power to create what He wills; knowledge of nothing in His creation escapes Him, and nothing He wills to create defeats Him. The Muyassar uses almost the same words. As-Sa'di widens them: He knows everything and is able over everything, so He disposes of things by His knowledge and His mastery, and of His creatures by His power.",
            "bn": "আয়াত শেষ হয় ইন্নাহু আলীমুন কাদীর দিয়ে: তিনি সর্বজ্ঞ, সর্বশক্তিমান। তাবারী দুটি নাম একসঙ্গে ব্যাখ্যা করেন। আল্লাহ যা সৃষ্টি করেন তার জ্ঞান তাঁর আছে, আর যা চান তা সৃষ্টির ক্ষমতাও আছে। তাঁর সৃষ্টির কোনো কিছুর জ্ঞানই তাঁর অগোচরে থাকে না, আর যা তিনি সৃষ্টি করতে চান, কিছুই তাঁকে অক্ষম করতে পারে না। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে। সা'দী অর্থটা আরও ছড়িয়ে দেন: তিনি সবকিছু জানেন, সবকিছুর উপর ক্ষমতা রাখেন। তাই নিজ জ্ঞান ও নিপুণতায় তিনি সবকিছুর ব্যবস্থা করেন, আর নিজ ক্ষমতায় পরিচালনা করেন তাঁর সৃষ্টিকে।"
          },
          {
            "en": "Ibn Kathir ties each name to the list. 'Alim: He knows who is due each of these portions. Qadir: He is able to do what He wills in making people differ in this way. The order is worth noticing. Knowledge comes first, so the portion a household receives is neither chance nor neglect; power comes second, so no portion is beyond Him to give. Ma'arif al-Qur'an reads the two verses together as a statement of His absolute power and perfect wisdom.",
            "bn": "ইবন কাসীর প্রতিটি নামকে তালিকার সঙ্গে জুড়ে দেন। আলীম: কোন ভাগ কার প্রাপ্য, তিনি জানেন। কাদীর: এভাবে মানুষে মানুষে পার্থক্য গড়তে তিনি যা চান তা-ই করতে সক্ষম। ক্রমটাও লক্ষ করার মতো। জ্ঞান আগে, তাই কোনো ঘরের ভাগ দৈবক্রমে আসে না, অবহেলায়ও নয়। ক্ষমতা পরে, তাই কোনো ভাগ দেওয়াই তাঁর সাধ্যের বাইরে নয়। মাআরিফুল কুরআন দুই আয়াতকে একসঙ্গে পড়ে তাঁর নিরঙ্কুশ ক্ষমতা ও পূর্ণ প্রজ্ঞার বিবরণ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four in Children, Four in Parents",
          "bn": "সন্তানে চার, পিতামাতায় চার"
        },
        "p": [
          {
            "en": "Ibn Kathir then sets this verse beside what Allah says of 'Isa (AS) in 19:21: wa-li-naj'alahu ayatan li-n-nas, and that We may make him a sign to people. He calls that a proof of His power, for He created people in four ways: Adam (AS) from dust, from neither male nor female; Hawwa' from a male without a female; everyone else from a male and a female; and 'Isa (AS) from a female without a male. With 'Isa, he says, the proof was made complete.",
            "bn": "এরপর ইবন কাসীর এ আয়াতকে পাশে রাখেন ১৯:২১ আয়াতের, যেখানে আল্লাহ ঈসা (আঃ) সম্পর্কে বলেন: ওয়ালি নাজআলাহু আয়াতাল লিন্নাস, যেন আমি তাঁকে মানুষের জন্য নিদর্শন বানাই। তাঁর মতে সেটি আল্লাহর ক্ষমতার প্রমাণ, কারণ তিনি মানুষকে চারটি উপায়ে সৃষ্টি করেছেন। আদম (আঃ)-কে মাটি থেকে, পুরুষ বা নারী কারও মাধ্যম ছাড়া। হাওয়াকে পুরুষ থেকে, নারী ছাড়া। বাকি সবাইকে পুরুষ ও নারী থেকে। আর ঈসা (আঃ)-কে নারী থেকে, পুরুষ ছাড়া। ইবন কাসীর বলেন, ঈসাকে দিয়েই প্রমাণটি পূর্ণ হলো।"
          },
          {
            "en": "He closes with a symmetry: that division concerns parents, the earlier one concerns children, each has four parts, and glory be to the Knowing, the Able. Al-Qurtubi relays a related thought from Ibn al-'Arabi: by His all-embracing power Allah creates from nothing, and by His kindness and wisdom He creates one thing from another, not out of any need. Ibn al-'Arabi also reads the four portions as a report of what usually happens, the rare case being left within the general words of 42:49, He creates what He wills.",
            "bn": "শেষে তিনি একটি মিল দেখান: ওই ভাগ পিতামাতার বেলায়, আগেরটি সন্তানের বেলায়, আর দুটিতেই চারটি করে ভাগ। পবিত্র সেই সর্বজ্ঞ, সর্বশক্তিমান। কুরতুবী ইবনুল আরাবী থেকে কাছাকাছি একটি ভাবনা আনেন। আল্লাহ তাঁর সর্বব্যাপী ক্ষমতায় শূন্য থেকে সৃষ্টি করেন, আর নিজের দয়া ও প্রজ্ঞায় একটি জিনিস থেকে আরেকটি সৃষ্টি করেন, কোনো প্রয়োজনে নয়। ইবনুল আরাবী চারটি ভাগকে সাধারণত যা ঘটে তার বিবরণ হিসেবেও পড়েন। বিরল ঘটনাটি রয়ে গেছে ৪২:৪৯ আয়াতের ব্যাপক কথার ভেতরে: তিনি যা চান সৃষ্টি করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Likeness Drawn From Both",
          "bn": "দুই দিক থেকে আসা সাদৃশ্য"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse ties a sound hadith to it as its occasion. Al-Qurtubi does bring narrations while discussing how a child comes from two parents, and they are general reports, not attached to this verse. One of them, which he says Muslim records, comes through 'Urwa ibn az-Zubayr from 'A'isha (RA). It begins as a question of law, whether a woman owes the ritual bath, and ends with a word on where a child's likeness comes from.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই কোনো সহীহ হাদীসকে আয়াতের প্রেক্ষাপট হিসেবে জুড়ে দেয়নি। তবে সন্তান কীভাবে মা-বাবা দুজনের থেকে আসে, সে আলোচনায় কুরতুবী কয়েকটি বর্ণনা আনেন। সেগুলো সাধারণ বর্ণনা, এ আয়াতের সঙ্গে বাঁধা নয়। এর একটি, তাঁর কথায় যা মুসলিম বর্ণনা করেছেন, এসেছে উরওয়া ইবনুয যুবাইরের সূত্রে আয়েশা (রাঃ) থেকে। এর শুরু একটি মাসআলার প্রশ্নে, নারীর উপর গোসল ফরজ হয় কি না। আর শেষ হয় সন্তানের চেহারার মিল কোথা থেকে আসে, সে কথায়।"
          },
          {
            "en": "'A woman said to the Messenger of Allah ﷺ: Does a woman bathe when she has a wet dream and sees the fluid? He said: Yes. 'A'isha said to her: May your hands be in the dust, and be hurt! The Messenger of Allah ﷺ said: Leave her. Does resemblance come from anywhere but that? When her water rises above the man's water, the child resembles his maternal uncles, and when the man's water rises above hers, he resembles his paternal uncles' (our translation). Muslim records it in his Sahih, as number 314b.",
            "bn": "'এক নারী আল্লাহর রাসূল ﷺ-কে বলল: স্বপ্নদোষ হলে নারী যদি পানি দেখতে পায়, তাকে কি গোসল করতে হবে? তিনি বললেন: হ্যাঁ। আয়েশা তাকে বললেন: তোমার হাত ধুলোয় মলিন হোক, আহত হোক! আল্লাহর রাসূল ﷺ বললেন: ওকে ছেড়ে দাও। সাদৃশ্য কি এ ছাড়া আর কোথা থেকে আসে? যখন নারীর পানি পুরুষের পানির উপরে ওঠে, সন্তান মামাদের মতো হয়; আর যখন পুরুষের পানি নারীর পানির উপরে ওঠে, সে চাচাদের মতো হয়' (আমাদের অনুবাদ)। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন, নম্বর ৩১৪খ।"
          },
          {
            "en": "Al-Qurtubi sets beside it a second report in Muslim, from Thawban (RA), in which the Prophet ﷺ answers a Jewish rabbi's question about male and female, and he works to reconcile the two wordings. Ibn al-'Arabi builds on them a scheme of four states of the two waters. These are scholars reasoning from texts in their own age; they are not offered here as findings of science, and nothing is built on them. What the hadith itself makes plain is enough: a child draws on both parents, and the verse names the Giver.",
            "bn": "কুরতুবী এর পাশে রাখেন মুসলিমে বর্ণিত সাওবান (রাঃ)-এর আরেকটি হাদীস। সেখানে নবী ﷺ এক ইহুদি আলেমের প্রশ্নের জবাব দেন, পুত্র ও কন্যা হওয়া নিয়ে। দুই বর্ণনার ভাষা মেলাতে কুরতুবী বেশ খাটেন। ইবনুল আরাবী এ দুটির উপর দাঁড় করান দুই পানির চারটি অবস্থার এক ছক। এগুলো নিজ যুগে বসে গ্রন্থ থেকে আলেমদের যুক্তি। এখানে বিজ্ঞানের আবিষ্কার হিসেবে এগুলো হাজির করা হচ্ছে না, এদের উপর কিছু দাঁড় করানোও হচ্ছে না। হাদীস নিজে যা স্পষ্ট করে, সেটুকুই যথেষ্ট: সন্তান মা-বাবা দুজনের কাছ থেকেই পায়, আর আয়াত দাতার নামটি বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Apportioned, Never Ranked",
          "bn": "বণ্টন, মর্যাদার মাপকাঠি নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse speaks of Allah's apportioning, not of anyone's worth. It gives no ground to blame or look down on any woman or man without children, or on the parents of daughters, and no licence to read a family's portion as a reward or a punishment. The word 'aqim, as al-Qurtubi notes, is used of a man and of a woman alike, and the verse says only: whom He wills. The commentators' own examples place two prophets, Yahya and 'Isa (AS), among those who had no child.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি আল্লাহর বণ্টনের কথা বলে, কারও মর্যাদার কথা নয়। নিঃসন্তান কোনো নারী বা পুরুষকে দোষ দেওয়ার বা ছোট করে দেখার কোনো ভিত্তি এতে নেই। শুধু কন্যার মা-বাবাকেও নয়। কোনো পরিবারের ভাগকে পুরস্কার বা শাস্তি হিসেবে পড়ার অনুমতিও এ আয়াত দেয় না। কুরতুবী যেমন দেখিয়েছেন, আকীম শব্দটি পুরুষ ও নারী দুজনের বেলায়ই বলা হয়, আর আয়াত শুধু বলে: যাকে তিনি চান। তাফসীরকারদের নিজেদের দৃষ্টান্তেই দুজন নবী, ইয়াহইয়া ও ঈসা (আঃ), আছেন তাঁদের মধ্যে যাঁদের কোনো সন্তান ছিল না।"
          },
          {
            "en": "Read in its place, the verse also answers 42:48, where man rejoices when he tastes mercy and turns ungrateful when hardship strikes. A family's portion of children is one of the plainest places where that response shows. Al-Baghawi's reminder that the verse is general for all people means every household stands somewhere on this list, and each stands under the same two names: the Knowing, who knew what He was giving, and the Able, whom nothing He willed could defeat.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটি ৪২:৪৮ আয়াতেরও জবাব দেয়। সেখানে মানুষ রহমতের স্বাদ পেলে উৎফুল্ল হয়, আর বিপদ এলে অকৃতজ্ঞ হয়ে যায়। মানুষের সেই প্রতিক্রিয়া সবচেয়ে স্পষ্ট দেখা যায় যেসব জায়গায়, পরিবারের সন্তানের ভাগ তার একটি। বাগাভী মনে করিয়ে দেন, আয়াতটি সব মানুষের জন্য সাধারণ। তাহলে প্রতিটি ঘরই এই তালিকার কোথাও আছে, আর প্রতিটি ঘরই একই দুটি নামের ছায়ায়: সর্বজ্ঞ, যিনি জানতেন কী দিচ্ছেন; আর সর্বশক্তিমান, যা তিনি চেয়েছেন তার কিছুই যাঁকে অক্ষম করতে পারেনি।"
          }
        ]
      }
    ]
  },
  "42:51": {
    "sections": [
      {
        "h": {
          "en": "Except by Three Ways",
          "bn": "তিনটি পথ ছাড়া নয়"
        },
        "p": [
          {
            "en": "42:49 and 42:50 have just spoken of what Allah gives to households. Now the surah turns to another gift, His speech. Wa ma kana li-basharin an yukallimahu-llah: it is not for any human being that Allah should speak to him. At-Tabari and the Muyassar both gloss ma kana as ma yanbaghi, it is not fitting, for any human being among the children of Adam. Then comes illa, except, and three ways follow it: by wahy, from behind a veil, or by a messenger whom He sends.",
            "bn": "৪২:৪৯ ও ৪২:৫০ আয়াতে ছিল সংসারে সংসারে আল্লাহর দানের কথা। এবার সূরা ফিরল আরেক দানের দিকে: তাঁর কথা। ওয়া মা কানা লিবাশারিন আইঁ ইউকাল্লিমাহুল্লাহ: আল্লাহ কোনো মানুষের সঙ্গে কথা বলবেন, এমনটা হওয়ার নয়। তাবারী ও মুয়াসসার দুজনেই মা কানা-র অর্থ করেন মা ইয়াম্বাগী, অর্থাৎ আদমসন্তানের কারও জন্যই তা সাজে না। এরপর ইল্লা, মানে তবে। তার পরে আসে তিনটি পথ: ওহি, পর্দার আড়াল, অথবা তাঁর পাঠানো কোনো দূত।"
          },
          {
            "en": "As-Sa'di hears a reply in these words. Deniers had said, out of arrogance, why does Allah not speak to us, or a sign come to us? That demand stands in 2:118, and the reflection there asks who made it. The answer, he says, is that Allah speaks only to the select of His creation, the prophets and messengers and those He has chosen, and then only in one of these forms.",
            "bn": "সা'দী এ কথার মধ্যে একটি জবাব শুনতে পান। অস্বীকারকারীরা অহংকার করে বলেছিল, আল্লাহ আমাদের সঙ্গে কথা বলেন না কেন, কিংবা আমাদের কাছে কোনো নিদর্শন আসে না কেন? দাবিটা আছে ২:১১৮ আয়াতে। কারা বলেছিল, সে আলোচনাও সেখানে। সা'দীর মতে জবাব হলো, আল্লাহ কথা বলেন কেবল তাঁর সৃষ্টির বিশিষ্টজনদের সঙ্গে: নবী, রাসূল ও তাঁর বাছাই করা বান্দাদের সঙ্গে। তা-ও এই কয়টি পথের কোনো একটিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Invoked Musa",
          "bn": "মূসার নজির টেনে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Other commentators give a different setting. Al-Baghawi and al-Qurtubi relate that some Jews asked the Prophet ﷺ whether he did not speak to Allah and look at Him, if he was a prophet, as they said Musa (AS) had done, and that the verse came down in answer. Al-Qurtubi names his sources: an-Naqqash, al-Wahidi and ath-Tha'labi. Ma'arif al-Qur'an retells it from these two.",
            "bn": "অন্য কয়েকজন তাফসীরকার ভিন্ন এক প্রেক্ষাপট বলেন। বাগাভী ও কুরতুবী বর্ণনা করেন, কিছু ইহুদি নবী ﷺ-কে জিজ্ঞেস করেছিল, আপনি নবী হলে আল্লাহর সঙ্গে কথা বলেন না কেন, তাঁর দিকে তাকান না কেন? তাদের দাবি ছিল, মূসা (আঃ) তা করেছিলেন। এরপরই নাকি আয়াতটি নাযিল হয়। কুরতুবী তাঁর সূত্রগুলোর নাম দেন: নাক্কাশ, ওয়াহিদী ও সা'লাবী। মাআরিফুল কুরআনও এ দুজনের বরাতে তা শোনায়।"
          },
          {
            "en": "None of them gives a chain or a grading for it here, and at-Tabari and Ibn Kathir do not mention it under this verse. So the answer it ascribes to the Prophet ﷺ is not quoted, and nothing in this article is built on it. It concerns a question put by certain people on one occasion, and licenses nothing against any Jewish person or community, then or now. The verse itself is wider: li-basharin, for any human being.",
            "bn": "এখানে যে পাঠগুলো দেখা হয়েছে, তাতে তাঁদের কেউ এর সনদ বা মান উল্লেখ করেননি। তাবারী ও ইবন কাসীর এ আয়াতের অধীনে বর্ণনাটি আনেনইনি। তাই নবী ﷺ-এর নামে যে জবাব এতে আছে তা উদ্ধৃত করা হলো না, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়েও নেই। এতে আছে কোনো এক সময়ে কয়েকজন মানুষের করা একটি প্রশ্নের কথা। তখনকার বা আজকের কোনো ইহুদি ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আয়াতের কথা এর চেয়ে ব্যাপক: লিবাশারিন, কোনো মানুষের জন্যই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Breathed Into the Heart",
          "bn": "অন্তরে ফুঁকে দেওয়া কথা"
        },
        "p": [
          {
            "en": "The first way is wahyan. Al-Qurtubi opens with Mujahid: a breath breathed into the heart, so that it becomes ilham, inspiration. As-Sa'di describes it by what is absent: Allah casts the revelation into the messenger's heart without sending an angel and without addressing him in direct speech. Ibn Kathir adds certainty: the Prophet ﷺ has no doubt that what is cast into him is from Allah. At-Tabari leaves the manner open: Allah reveals to him however He wills, or by inspiration.",
            "bn": "প্রথম পথ ওয়াহইয়ান। কুরতুবী শুরু করেন মুজাহিদের কথা দিয়ে: অন্তরে একটা ফুঁক দেওয়া হয়, আর তা হয়ে যায় ইলহাম। সা'দী বোঝান কী কী সেখানে নেই তা বলে: আল্লাহ রাসূলের অন্তরে ওহি ঢেলে দেন, কোনো ফেরেশতা পাঠান না, সরাসরি সম্বোধন করেও বলেন না। ইবন কাসীর এর সঙ্গে জুড়ে দেন নিশ্চয়তার কথা। নবী ﷺ-এর অন্তরে যা ঢেলে দেওয়া হয়, তা যে আল্লাহর কাছ থেকে এসেছে, এ নিয়ে তাঁর কোনো সন্দেহ থাকে না। ধরনটা তাবারী খোলা রাখেন: আল্লাহ যেভাবে চান সেভাবে তাঁকে ওহি করেন, অথবা ইলহামের মাধ্যমে।"
          },
          {
            "en": "Dreams are included too. Al-Baghawi says He reveals to him in sleep or by inspiration, and al-Qurtubi reports, from Muhammad ibn Zuhayr, that wahy here is a vision seen in sleep. Ma'arif al-Qur'an joins these: it may come awake or asleep, and the dreams of prophets are a form of wahy because Shaytan has no way into them. The reflection on 37:102 tells of such a dream.",
            "bn": "কেউ কেউ স্বপ্নের কথাও আনেন। বাগাভী বলেন, তিনি তাঁকে ওহি করেন ঘুমের মধ্যে অথবা ইলহামের মাধ্যমে। কুরতুবী মুহাম্মাদ ইবন যুহাইরের মত উল্লেখ করেন: এখানে ওহি মানে ঘুমের মধ্যে দেখা স্বপ্ন। মাআরিফুল কুরআন দুটোকে মেলায়। জেগে থাকা অবস্থায়ও এটা আসতে পারে, ঘুমেও আসতে পারে। নবীদের স্বপ্নও ওহি, কারণ শয়তান সেখানে ঢোকার পথ পায় না। এমনই এক স্বপ্নের কথা আছে ৩৭:১০২ আয়াতের আলোচনায়।"
          },
          {
            "en": "All of this describes prophets, not the rest of us. 33:40 names Muhammad ﷺ the seal of the prophets, and the reflection there explains what that closes. A vivid dream or a sudden conviction may comfort a believer. It is not the wahy that brings a religion or a command, and no one may bind another person with it.",
            "bn": "এসবই নবীদের কথা, আমাদের নয়। ৩৩:৪০ আয়াত মুহাম্মাদ ﷺ-কে নবীদের শেষ বলে ঘোষণা করেছে। এতে কোন দরজা বন্ধ হলো, তা সেখানকার আলোচনায় আছে। স্পষ্ট কোনো স্বপ্ন বা হঠাৎ জাগা বিশ্বাস মুমিনকে সান্ত্বনা দিতে পারে। কিন্তু যে ওহি দীন বা হুকুম নিয়ে আসে, এটা তা নয়। এ দিয়ে অন্য কাউকে বেঁধে ফেলার অধিকারও কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Heard, Speaker Unseen",
          "bn": "কথা শোনা যায়, দেখা যায় না"
        },
        "p": [
          {
            "en": "The second way is min wara'i hijab, from behind a veil. At-Tabari explains: He speaks to him so that he hears His speech and does not see Him, as He spoke to His prophet Musa (AS). Al-Baghawi says the same, and as-Suddi, al-Qurtubi, as-Sa'di and the Muyassar all give Musa as the example. Ibn Kathir recalls that Musa asked to see Him after being spoken to, and that was withheld. The request is told under 7:143, the speech under 4:164.",
            "bn": "দ্বিতীয় পথ মিন ওয়ারাই হিজাব, পর্দার আড়াল থেকে। তাবারী বোঝান: আল্লাহ এমনভাবে কথা বলেন যে বান্দা তাঁর কথা শোনে কিন্তু তাঁকে দেখে না, যেমন তিনি তাঁর নবী মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। বাগাভীও তা-ই বলেন। সুদ্দী, কুরতুবী, সা'দী ও মুয়াসসার সবাই মূসার উদাহরণ দেন। ইবন কাসীর ঘটনার ক্রমটা মনে করিয়ে দেন। আগে মূসার সঙ্গে কথা বলা হয়েছিল, তারপর তিনি দেখতে চেয়েছিলেন, আর তা তাঁকে দেওয়া হয়নি। সেই চাওয়ার কথা আছে ৭:১৪৩ আয়াতের আলোচনায়, আর কথা বলার প্রসঙ্গ ৪:১৬৪ আয়াতে।"
          },
          {
            "en": "Ma'arif al-Qur'an is careful about the veil. It is not something that could hide Allah, for nothing can hide Him; it is the weakness of human sight that stands as a curtain. In Paradise, it says, that sight will be strengthened and its people will see Him, as the reflection on 75:23 tells. The Muyassar finds in the verse an affirmation that Allah speaks, in the way that befits His majesty. None of them describes how, and nothing is added here.",
            "bn": "পর্দাটা নিয়ে মাআরিফুল কুরআন সাবধানে কথা বলে। এ এমন কিছু নয় যা আল্লাহকে আড়াল করতে পারে, কারণ কোনো কিছুই তাঁকে আড়াল করতে পারে না। মানুষের দৃষ্টির দুর্বলতাই এখানে পর্দা। জান্নাতে সেই দৃষ্টিকে শক্তি দেওয়া হবে, আর জান্নাতবাসীরা তাঁকে দেখবে। এই আশার কথা আছে ৭৫:২৩ আয়াতের আলোচনায়। মুয়াসসার বলে, এ আয়াত প্রমাণ করে আল্লাহ কথা বলেন, তাঁর মহিমার সঙ্গে যেমন মানায় তেমনভাবে। কীভাবে, তা তাঁরা কেউ বর্ণনা করেননি। এখানেও কিছু যোগ করা হলো না।"
          },
          {
            "en": "Where does the rule apply? Ibn Kathir cites a report about how Allah spoke to the father of Jabir ibn 'Abdullah (RA) after he was killed at Uhud, and answers that it belongs to the barzakh, while the verse is about this world. At-Tirmidhi grades that hadith hasan gharib, so it is only mentioned here, as it is under 3:169. Ma'arif al-Qur'an reasons alike about the Night of Ascension: if direct conversation then is established, as certain scholars say, it took place in the heavens. Allah knows best, it adds.",
            "bn": "নিয়মটা কোথায় খাটে? জাবির ইবন আবদুল্লাহ (রাঃ)-এর বাবা উহুদে শহীদ হওয়ার পর আল্লাহ তাঁর সঙ্গে কীভাবে কথা বলেছিলেন, ইবন কাসীর সে বিষয়ের একটি বর্ণনা আনেন। তারপর জবাব দেন, সেটা বারযাখের কথা, আর আয়াতটি এই দুনিয়ার ব্যাপারে। তিরমিযী হাদীসটিকে হাসান গরীব বলেছেন, তাই ৩:১৬৯ আয়াতের আলোচনার মতো এখানেও শুধু উল্লেখ করা হলো। মিরাজের রাত নিয়ে মাআরিফুল কুরআনের যুক্তিও একই ধাঁচের। কোনো কোনো আলেম যেমন বলেন, সে রাতে সরাসরি কথা হওয়া যদি প্রমাণিত হয়, তবে তা হয়েছিল আসমানে। শেষে লেখে, আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "'A'isha Recites It to Masruq",
          "bn": "মাসরূককে আয়েশার তিলাওয়াত"
        },
        "p": [
          {
            "en": "A hadith in both Sahihs, which the commentaries read here do not bring, uses this verse as an argument. Masruq asked 'A'isha (RA) whether Muhammad ﷺ had seen his Lord. Muslim's longer version (177), where she recites our verse to its end, is told in the reflection on 53:13, and the Prophet's ﷺ own reply in the one on 53:5. Al-Bukhari's shorter form, number 4855 in his Sahih, follows whole.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটি এ আয়াতের অধীনে হাদীসটি আনেনি। তবু দুই সহীহ গ্রন্থেই এমন একটি হাদীস আছে, যেখানে আয়াতটি দলিল হিসেবে ব্যবহার হয়েছে। মাসরূক আয়েশা (রাঃ)-কে জিজ্ঞেস করেছিলেন, মুহাম্মাদ ﷺ কি তাঁর রবকে দেখেছেন? মুসলিমের দীর্ঘ বর্ণনায় (১৭৭) তিনি আমাদের আয়াতটি শেষ পর্যন্ত পড়েন। সেই আলাপ আছে ৫৩:১৩ আয়াতের আলোচনায়, আর নবী ﷺ-এর নিজের জবাব ৫৩:৫ আয়াতে। বুখারীর সহীহ গ্রন্থে (৪৮৫৫) আছে সংক্ষিপ্ত একটি রূপ। নিচে তা পুরোটা দেওয়া হলো।"
          },
          {
            "en": "Narrated Masruq: I said to `Aisha, \"O Mother! Did Prophet Muhammad see his Lord?\" Aisha said, \"What you have said makes my hair stand on end ! Know that if somebody tells you one of the following three things, he is a liar: Whoever tells you that Muhammad saw his Lord, is a liar.\" Then Aisha recited the Verse: 'No vision can grasp Him, but His grasp is over all vision. He is the Most Courteous Well-Acquainted with all things.' (6.103) 'It is not fitting for a human being that Allah should speak to him except by inspiration or from behind a veil.' (42.51)",
            "bn": "\"মাসরূক থেকে বর্ণিত। তিনি বলেন, আমি আয়েশা (রাঃ)-কে বললাম, হে আম্মাজান, মুহাম্মাদ ﷺ কি তাঁর রবকে দেখেছেন? তিনি বললেন, তুমি যা বললে তাতে আমার গায়ের লোম দাঁড়িয়ে গেছে। তিনটি কথা কি তোমার খেয়ালে নেই? যে তোমাকে এগুলোর একটিও বলবে, সে মিথ্যা বলেছে। যে তোমাকে বলবে মুহাম্মাদ ﷺ তাঁর রবকে দেখেছেন, সে মিথ্যা বলেছে। তারপর তিনি পড়লেন: 'দৃষ্টি তাঁকে আয়ত্ত করতে পারে না, কিন্তু তিনি সব দৃষ্টিকে আয়ত্ত করেন। তিনি সূক্ষ্মদর্শী, সর্বজ্ঞ।' (৬.১০৩) 'কোনো মানুষের জন্য এমন নয় যে আল্লাহ তার সঙ্গে কথা বলবেন, তবে ওহির মাধ্যমে অথবা পর্দার আড়াল থেকে।' (৪২.৫১)\" (আমাদের অনুবাদ)"
          },
          {
            "en": "`Aisha further said, \"And whoever tells you that the Prophet knows what is going to happen tomorrow, is a liar.\" She then recited: 'No soul can know what it will earn tomorrow.' (31.34) She added: \"And whoever tell you that he concealed (some of Allah's orders), is a liar.\" Then she recited: 'O Apostle! Proclaim (the Message) which has been sent down to you from your Lord..' (5.67) `Aisha added. \"But the Prophet (ﷺ) saw Gabriel in his true form twice.\" The words are hers, a Companion answering with the Qur'an.",
            "bn": "\"আর যে তোমাকে বলবে, আগামীকাল কী আছে তা তিনি জানেন, সে মিথ্যা বলেছে। তারপর তিনি পড়লেন: 'কোনো প্রাণ জানে না আগামীকাল সে কী অর্জন করবে।' (৩১.৩৪) আর যে তোমাকে বলবে তিনি কিছু গোপন করেছেন, সে মিথ্যা বলেছে। তারপর তিনি পড়লেন: 'হে রাসূল, আপনার রবের কাছ থেকে আপনার প্রতি যা নাযিল হয়েছে তা পৌঁছে দিন।' (৫.৬৭) তবে তিনি জিবরীল (আঃ)-কে তাঁর নিজ রূপে দুবার দেখেছেন।\" (আমাদের অনুবাদ) কথাগুলো আয়েশা (রাঃ)-এর নিজের: কুরআন দিয়ে জবাব দিচ্ছেন এক সাহাবী।"
          },
          {
            "en": "She sets our verse beside 6:103 to answer a question about seeing Him. Not every Companion answered that question as she did. Muslim records from Ibn 'Abbas (RA) that the Prophet ﷺ saw Him with his heart. The reflection on 53:7 places the two reports side by side and leaves the difference standing, and so does this article.",
            "bn": "তিনি আমাদের আয়াতটিকে ৬:১০৩ আয়াতের পাশে রেখেছেন। প্রশ্নটা ছিল আল্লাহকে দেখা নিয়ে। তবে সব সাহাবী তাঁর মতো উত্তর দেননি। মুসলিম ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ তাঁকে অন্তর দিয়ে দেখেছেন। ৫৩:৭ আয়াতের আলোচনা দুটি বর্ণনাকে পাশাপাশি রেখে মতভেদটা যেমন আছে তেমনই থাকতে দিয়েছে। এখানেও তা-ই করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Who Adds Nothing",
          "bn": "যে দূত কিছুই জোড়েন না"
        },
        "p": [
          {
            "en": "The third way: or He sends a messenger, who then reveals by His leave what He wills. At-Tabari, al-Baghawi and as-Sa'di say this messenger is an angel, Jibril (AS) or another. Two limits are set on him: bi-idhnihi, by His leave, and ma yasha', what He wills. As-Sa'di and the Muyassar explain the first: by his Lord's permission, and not merely by his own desire.",
            "bn": "তৃতীয় পথ: অথবা তিনি এক দূত পাঠান, যিনি তাঁর অনুমতিতে তিনি যা চান তা ওহি করেন। তাবারী, বাগাভী ও সা'দী বলেন, এই দূত একজন ফেরেশতা, জিবরীল (আঃ) বা অন্য কেউ। তাঁর জন্য দুটি সীমা টানা আছে: বিইযনিহি, তাঁর অনুমতিতে, আর মা ইয়াশাউ, তিনি যা চান। প্রথমটির ব্যাখ্যা দেন সা'দী ও মুয়াসসার: রবের অনুমতিতে, নিছক নিজের ইচ্ছায় নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this the most common way, and the way the whole Qur'an came down. The angel came sometimes in his original form and sometimes in human form. Al-Qurtubi says that in this way the prophets hear the angel's speech and see him with their own eyes, and that Jibril (AS) came so to the Prophet ﷺ. Al-Bukhari's hadith on what receiving was like, at times a sound like a bell, at times an angel speaking as a man, is quoted under 42:3.",
            "bn": "মাআরিফুল কুরআনের মতে এ পথেই ওহি সবচেয়ে বেশি এসেছে, আর গোটা কুরআন নাযিল হয়েছে এভাবেই। ফেরেশতা কখনো আসতেন নিজের আসল রূপে, কখনো মানুষের রূপে। কুরতুবী বলেন, এ পথে নবীরা ফেরেশতার কথা কানে শোনেন আর তাঁকে চোখে দেখেন। নবী ﷺ-এর কাছে জিবরীল (আঃ) এভাবেই আসতেন। গ্রহণ করার অভিজ্ঞতাটা কেমন ছিল, তা আছে বুখারীর একটি হাদীসে, যা ৪২:৩ আয়াতের আলোচনায় উদ্ধৃত হয়েছে: কখনো ঘণ্টার আওয়াজের মতো, কখনো মানুষের রূপে ফেরেশতার কথা বলা।"
          },
          {
            "en": "Al-Qurtubi reports from Ibn 'Abbas (RA), without a chain: Jibril (AS) came down to every prophet, yet of them only Muhammad ﷺ, 'Isa, Musa and Zakariyya (AS) saw him, and for the rest it was inspiration in sleep. And under 'it is said', another reading of the three ways: wahy is the sending of Jibril, the veil is as with Musa, and the messenger is one sent to all people. On that reading the third way reaches us too, since Allah's words came to us through a human messenger.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে সনদ ছাড়া বর্ণনা করেন: জিবরীল (আঃ) প্রত্যেক নবীর কাছেই নেমেছেন, তবে তাঁদের মধ্যে তাঁকে দেখেছেন কেবল মুহাম্মাদ ﷺ, ঈসা, মূসা ও যাকারিয়া (আঃ)। বাকিদের বেলায় তা ছিল ঘুমের মধ্যে ইলহাম। 'বলা হয়' বলে তিনি এই তিনটি পথের আরেকটি ব্যাখ্যাও আনেন। ওহি মানে জিবরীলকে পাঠানো, পর্দার আড়াল মানে মূসার ঘটনা, আর দূত মানে সব মানুষের কাছে পাঠানো রাসূল। এ ব্যাখ্যায় তৃতীয় পথটি আমাদের পর্যন্তও পৌঁছায়। আল্লাহর কথা তো আমরা একজন মানব রাসূলের মাধ্যমেই পেয়েছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Recitations of Yursil",
          "bn": "ইউরসিলা, না ইউরসিলু"
        },
        "p": [
          {
            "en": "The reciters differ over two vowels. Nafi' reads aw yursilu rasulan fa-yuhi, with a damma on the first verb and a still ya' on the second; the others read yursila and fa-yuhiya. At-Tabari, al-Baghawi and al-Qurtubi explain both. In the second reading the verb is joined to the place of wahyan, as if to say: except that He reveals to him, or sends a messenger. In Nafi's reading a new statement begins: and He sends.",
            "bn": "দুটি হরকত নিয়ে কারিদের পাঠে পার্থক্য আছে। নাফি' পড়েন আও ইউরসিলু রাসূলান ফাইউহী: প্রথম ক্রিয়ার শেষে পেশ, দ্বিতীয়টির ইয়া সাকিন। বাকিরা পড়েন ইউরসিলা ও ফাইউহিয়া। তাবারী, বাগাভী ও কুরতুবী দুটোই ব্যাখ্যা করেন। দ্বিতীয় পাঠে ক্রিয়াটি ওয়াহইয়ান শব্দের অবস্থানের সঙ্গে যুক্ত। অর্থ দাঁড়ায়: তবে তিনি তাকে ওহি করবেন, অথবা দূত পাঠাবেন। নাফি'র পাঠে এখান থেকে নতুন কথা শুরু হয়। মানে দাঁড়ায়: আর তিনি পাঠান।"
          },
          {
            "en": "Al-Qurtubi then warns against one wrong joining. If yursila were tied back to an yukallimahu, that He should speak to him, the sentence would say that it is not for any human being to be sent as a messenger, or to have a messenger sent to him. That would ruin the meaning, he says, because Allah did send messengers from among human beings and did send messengers to them.",
            "bn": "এরপর কুরতুবী একটা ভুল সংযোগের ব্যাপারে সাবধান করেন। ইউরসিলা শব্দটিকে যদি পেছনের আইঁ ইউকাল্লিমাহু, অর্থাৎ 'তিনি তার সঙ্গে কথা বলবেন'-এর সঙ্গে জোড়া হতো, তাহলে বাক্যের মানে হয়ে যেত: কোনো মানুষকে রাসূল করে পাঠানো হবে না, কোনো মানুষের কাছে রাসূল পাঠানোও হবে না। তাঁর মতে এতে অর্থটাই নষ্ট হয়ে যায়। আল্লাহ তো মানুষের মধ্য থেকেই রাসূল পাঠিয়েছেন, মানুষের কাছেও পাঠিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Is a Sent Message Speech?",
          "bn": "পাঠানো বার্তাও কি কথা বলা?"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a practical question from the verse. A man swears not to speak to someone, then sends him a messenger. Has he broken his oath? Some argued from this verse that he has, unless he meant speaking face to face, since the one who sends is counted here as speaking to the one he sends to. Ibn al-Mundhir, whom he quotes, lists the disagreement: ath-Thawri said a messenger is not speech, and Ibn al-Mundhir himself saw no breach in a letter or a messenger. Al-Qurtubi holds with the argument from the verse. The reflection on 19:11 treats letters.",
            "bn": "আয়াতটি থেকে কুরতুবী একটা বাস্তব প্রশ্ন তোলেন। একজন কসম করল অমুকের সঙ্গে কথা বলবে না, তারপর তার কাছে লোক পাঠাল। কসম কি ভাঙল? কেউ কেউ এ আয়াত দিয়ে যুক্তি দেন, ভেঙেছে, যদি না সে সামনাসামনি কথা বলার নিয়ত করে থাকে। কারণ যিনি দূত পাঠান, আয়াতে তাঁকেও কথা বলছেন বলে ধরা হয়েছে। কুরতুবী ইবনুল মুনযিরের উদ্ধৃতিতে মতভেদটা তুলে ধরেন। সাওরী বলেছেন, দূত পাঠানো কথা বলা নয়। ইবনুল মুনযিরের নিজের মতে চিঠি বা দূত কোনোটিতেই কসম ভাঙে না। কুরতুবী আয়াতের যুক্তিটাই নেন। চিঠির প্রসঙ্গ আছে ১৯:১১ আয়াতের আলোচনায়।"
          },
          {
            "en": "This is reported as their discussion and not as a ruling; anyone with an oath to settle should ask a scholar. But the thought behind it reaches further. What I send through another is still something I have said. A harsh line passed on by a cousin, a message typed and forwarded: each of these is my speech, and I answer for it. The one in the middle has a duty as well, to carry what was given and add nothing.",
            "bn": "এটা তাঁদের আলোচনার বিবরণ, কোনো ফতোয়া নয়। কসম নিয়ে কারও সমস্যা থাকলে আলেমকে জিজ্ঞেস করা উচিত। তবে এর পেছনের ভাবনাটা আরও দূর পর্যন্ত যায়। অন্যের হাতে যা পাঠাই, তা আমারই বলা কথা। চাচাতো ভাইয়ের মুখে পাঠানো একটা কড়া কথা, টাইপ করে ফরওয়ার্ড করা একটা মেসেজ: সবই আমার কথা, জবাবও আমাকেই দিতে হবে। মাঝখানে যে থাকে, দায়িত্ব তারও আছে। যা দেওয়া হয়েছে তা-ই পৌঁছে দেওয়া, নিজের কিছু না জোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Most High, Yet He Speaks",
          "bn": "সুউচ্চ, তবু তিনি কথা বলেন"
        },
        "p": [
          {
            "en": "The verse closes, innahu 'aliyyun hakim: He is Most High, Wise. At-Tabari reads the first name as height over everything, and power, and the second as wisdom in His ordering of His creation. As-Sa'di says He is high in His essence, His attributes and His acts, and is wise in putting each thing in its place, among created things and among laws. No one climbs to Him to demand a word; He alone chooses who is addressed, and how.",
            "bn": "আয়াত শেষ হয় ইন্নাহু আলিয়্যুন হাকীম দিয়ে: তিনি সুউচ্চ, প্রজ্ঞাময়। তাবারীর কাছে প্রথম নামের অর্থ সবকিছুর উপরে তাঁর উচ্চতা ও ক্ষমতা, আর দ্বিতীয়টির অর্থ সৃষ্টির পরিচালনায় তাঁর প্রজ্ঞা। সা'দী বলেন, তিনি সত্তায়, গুণে ও কাজে সুউচ্চ। আর তিনি প্রজ্ঞাময়, কারণ সৃষ্টি হোক বা বিধান, প্রতিটি জিনিস তিনি তার ঠিক জায়গায় রাখেন। কেউ উপরে উঠে গিয়ে তাঁর কাছ থেকে কথা আদায় করতে পারে না। কাকে সম্বোধন করবেন, কোন পথে করবেন, তা তিনিই ঠিক করেন।"
          },
          {
            "en": "The next verse, 42:52, turns to what was revealed to the Prophet ﷺ. For a reader, this verse changes how a page of the Qur'an feels in the hand. These words were sent by the Most High, carried by an angel who added nothing, recited by a Prophet ﷺ who hid nothing, and they have reached my table. Before I ask for another word, have I listened to this one?",
            "bn": "পরের আয়াত ৪২:৫২ চলে যায় নবী ﷺ-এর কাছে যা ওহি হয়েছে তার কথায়। পাঠকের হাতে কুরআনের একটা পৃষ্ঠা কেমন লাগে, এ আয়াত তা বদলে দেয়। এ কথা পাঠিয়েছেন সুউচ্চ আল্লাহ। বয়ে এনেছেন এক ফেরেশতা, যিনি কিছু জোড়েননি। পড়ে শুনিয়েছেন এক নবী ﷺ, যিনি কিছু লুকাননি। তারপর তা এসে পৌঁছেছে আমার টেবিলে। আরেকটা কথা চাওয়ার আগে, এই কথাটা কি আমি শুনেছি?"
          }
        ]
      }
    ]
  },
  "42:52": {
    "sections": [
      {
        "h": {
          "en": "Just as to Those Before",
          "bn": "আগের রাসূলদের মতোই"
        },
        "p": [
          {
            "en": "The surah closes on revelation. 42:51 has just said that God speaks to no human being except by inspiration, from behind a veil, or by sending a messenger who reveals by His leave what He wills. Then comes wa-kadhalika: and thus. At-Tabari reads the word as a comparison: as We used to reveal to the rest of Our messengers, so We have revealed this Qur'an to you, Muhammad. Al-Baghawi, al-Qurtubi, as-Sa'di and the Muyassar all give the same link, to the prophets who came before.",
            "bn": "সূরাটি শেষ হচ্ছে ওহির কথা দিয়ে। ঠিক আগের আয়াত ৪২:৫১ বলেছে, আল্লাহ কোনো মানুষের সঙ্গে কথা বলেন না, তবে ওহির মাধ্যমে, পর্দার আড়াল থেকে, অথবা এমন দূত পাঠিয়ে, যে তাঁর অনুমতিতে তিনি যা চান তা পৌঁছে দেয়। এরপর আসে ওয়া কাযালিকা: আর এভাবেই। তাবারী শব্দটিকে তুলনা অর্থে নেন: যেভাবে আমি অন্য সব রাসূলের কাছে ওহি পাঠাতাম, হে মুহাম্মাদ, সেভাবেই তোমার কাছে এই কুরআন ওহি করে পাঠিয়েছি। বাগাভী, কুরতুবী, সা'দী ও মুয়াসসার সবাই একই সম্পর্ক টানেন: আগের নবীদের সঙ্গে।"
          },
          {
            "en": "Ma'arif al-Qur'an ties the verse more tightly to the one before it, calling it a complement of that subject. Its gist, in Ma'arif's words: no one in this world has seen God and spoken with Him face to face, but He sends revelation to His chosen servants in the three ways just named, and by the same practice it was sent to the Prophet ﷺ. Ibn Kathir's abridged English commentary treats 42:51 to 42:53 as one passage on how revelation comes down. So 42:51 is the frame; this verse is about what came to the Prophet ﷺ through it.",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে আগেরটির সঙ্গে আরও শক্ত করে জুড়ে দেয়, একে বলে সেই আলোচনারই পরিপূরক। মাআরিফের ভাষায় মূল কথাটা এই: দুনিয়ায় কেউ আল্লাহকে দেখেনি, সামনাসামনি তাঁর সঙ্গে কথাও বলেনি। তবে তিনি তাঁর বাছাই করা বান্দাদের কাছে ওহি পাঠান এইমাত্র বলা তিনটি উপায়ে, আর সেই একই রীতিতে ওহি এসেছে নবী ﷺ-এর কাছেও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৪২:৫১ থেকে ৪২:৫৩ পর্যন্ত আয়াতগুলো একসঙ্গে পড়ে: ওহি কীভাবে নাজিল হয়, তারই আলোচনা। তাই ৪২:৫১ হলো মূল কাঠামো। আর এ আয়াত বলছে, সেই পথ ধরে নবী ﷺ-এর কাছে কী এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Glosses on Ruh",
          "bn": "রূহ শব্দের ছয় ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Awhayna ilayka ruhan min amrina: We revealed to you a ruh from Our command. What is the ruh here? Al-Baghawi lists the early answers by name. Ibn 'Abbas said prophethood. Al-Hasan said mercy. As-Suddi and Muqatil said revelation. Al-Kalbi said a book. Ar-Rabi' said Jibril. Malik ibn Dinar said it means the Qur'an. Al-Qurtubi gives the same list, adding Qatada beside al-Hasan for mercy and ad-Dahhak beside Malik ibn Dinar for the Qur'an. Neither of them chooses among the six.",
            "bn": "আওহাইনা ইলাইকা রূহাম মিন আমরিনা: আমি তোমার কাছে আমার আদেশ থেকে এক রূহ ওহি করেছি। এখানে রূহ মানে কী? বাগাভী পূর্বসূরিদের উত্তরগুলো নাম ধরে তুলে দেন। ইবন আব্বাস (রাঃ) বলেছেন নবুওয়াত। হাসান বলেছেন রহমত। সুদ্দী ও মুকাতিল বলেছেন ওহি। কালবী বলেছেন কিতাব। রাবী' বলেছেন জিবরীল (আঃ)। মালিক ইবন দীনার বলেছেন, এর অর্থ কুরআন। কুরতুবীও একই তালিকা দেন। তবে রহমত অর্থের পক্ষে হাসানের সঙ্গে তিনি কাতাদার নামও যোগ করেন, আর কুরআন অর্থের পক্ষে মালিক ইবন দীনারের সঙ্গে দাহহাকের নাম। ছয়টি মতের কোনোটিকে তাঁদের কেউই বেছে নেন না।"
          },
          {
            "en": "At-Tabari reports the difference more narrowly, as two camps: al-Hasan, through Qatada, saying mercy from Our command, and as-Suddi saying revelation from Our command. He refers back to his earlier discussion of ruh rather than repeat it, and his own running paraphrase holds both: this Qur'an, revelation and mercy from Our command. Ibn Kathir says simply that it means the Qur'an, and as-Sa'di says it is this noble Qur'an. These are reports, not a ruling; the article leaves the six glosses side by side, as the commentators do.",
            "bn": "তাবারী মতভেদটা আরও সংক্ষেপে দুই দলে দেখান। কাতাদার সূত্রে হাসান বলেছেন, আমার আদেশ থেকে রহমত। সুদ্দী বলেছেন, আমার আদেশ থেকে ওহি। রূহ নিয়ে বিস্তারিত আলোচনা তিনি আগেই করেছেন বলে এখানে আর পুনরাবৃত্তি করেন না। তবে তাঁর নিজের ব্যাখ্যায় দুটোই আছে: এই কুরআন, আমার আদেশ থেকে ওহি ও রহমত। ইবন কাসীর সোজা বলেন, এর অর্থ কুরআন। সা'দীও বলেন, এ হলো এই মহিমান্বিত কুরআন। এগুলো বর্ণনা, কোনো রায় নয়। তাফসীরকারেরা যেমন রেখেছেন, এ লেখাও ছয়টি ব্যাখ্যা পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Life Out of Ignorance",
          "bn": "অজ্ঞতার মৃত্যু থেকে জীবন"
        },
        "p": [
          {
            "en": "Why should revelation be called a spirit at all? As-Sa'di gives the reason in one comparison: the body lives by its ruh, and by the Qur'an hearts and souls come alive, and so do the interests of this world and the religion, because of the abundant good and deep knowledge in it. Al-Qurtubi says it was named ruh because in it there is life from the death of ignorance. Both read the name as a claim about what the Qur'an does to the one who receives it.",
            "bn": "ওহিকে রূহ বলা হলো কেন? সা'দী একটা তুলনা দিয়েই কারণটা বলে দেন। দেহ বাঁচে রূহ দিয়ে, আর কুরআন দিয়ে বাঁচে অন্তর ও আত্মা। দুনিয়া ও দ্বীনের কল্যাণও এতে প্রাণ পায়, কারণ এতে আছে প্রচুর কল্যাণ আর গভীর জ্ঞান। কুরতুবী বলেন, এর নাম রূহ, কারণ অজ্ঞতা এক মৃত্যু, আর এতে আছে সেই মৃত্যু থেকে জীবন। দুজনের কাছেই নামটা আসলে একটা কথা বলে দেয়: যে কুরআন গ্রহণ করে, তার ভেতরে কুরআন কী বদল আনে।"
          },
          {
            "en": "Min amrina, from Our command, al-Qurtubi explains as: He sent it down as He willed, upon whom He willed, in an inimitable arrangement and a wondrous composition. He also reports from al-Qushayri that the ruh asked about in 17:85 could likewise be taken as the Qur'an: they ask where this Qur'an came from, and the answer is that it is from God's command. And he records a saying of Malik ibn Dinar: people of the Qur'an, what has the Qur'an sown in your hearts? The Qur'an is the spring of hearts, as rain is the spring of the earth.",
            "bn": "মিন আমরিনা, আমার আদেশ থেকে। কুরতুবী এর ব্যাখ্যা দেন এভাবে: তিনি যেভাবে চেয়েছেন, যার উপর চেয়েছেন, অলৌকিক বিন্যাস আর বিস্ময়কর গাঁথুনিতে তা নাজিল করেছেন। কুশাইরী থেকে তিনি আরও আনেন, ১৭:৮৫ আয়াতে যে রূহ নিয়ে প্রশ্ন, তাকেও কুরআন অর্থে নেওয়া যায়। তখন প্রশ্নটা দাঁড়ায়: এই কুরআন কোথা থেকে এল? আর উত্তর: এটা আল্লাহর আদেশ থেকে। মালিক ইবন দীনারের একটি কথাও তিনি লিখে রাখেন: হে কুরআনের ধারকেরা, কুরআন তোমাদের অন্তরে কী বুনেছে? বৃষ্টি যেমন মাটির বসন্ত, কুরআন তেমনি অন্তরের বসন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Book Came",
          "bn": "কিতাব আসার আগে"
        },
        "p": [
          {
            "en": "Ma kunta tadri ma-l-kitabu wa la-l-iman: you did not know what the Book was, nor the faith. Each commentator says what the clause leaves out. At-Tabari: you did not know what thing the Book and the faith were which We have given you. Ibn Kathir: in the detail that was laid down for you in the Qur'an. The Muyassar: before it, you did not know the earlier scriptures, nor faith, nor the divine laws. Al-Baghawi: before revelation, the laws of faith and its landmarks.",
            "bn": "মা কুনতা তাদরী মাল কিতাবু ওয়ালাল ঈমান: তুমি জানতে না কিতাব কী, ঈমানও না। বাক্যটির ভেতরে কী উহ্য আছে, প্রত্যেক তাফসীরকার তা খুলে বলেন। তাবারীর ভাষায়: যে কিতাব আর ঈমান আমি তোমাকে দিয়েছি, সেগুলো কী জিনিস, তা তুমি জানতে না। ইবন কাসীর বলেন: কুরআনে তোমার জন্য যে বিস্তারিত বিধান দেওয়া হয়েছে, সেই খুঁটিনাটিসহ তুমি তা জানতে না। মুয়াসসার বলে: এর আগে তুমি আগের কিতাবগুলো জানতে না, ঈমান জানতে না, আল্লাহর শরীয়তও জানতে না। বাগাভী বলেন: ওহির আগে তুমি ঈমানের বিধান আর তার নিদর্শনগুলো জানতে না।"
          },
          {
            "en": "As-Sa'di: you had no knowledge of the reports of earlier scriptures, nor faith in and practice of the divine laws; you were unlettered, neither writing nor reading. Ma'arif al-Qur'an: not knowing the Book before revelation is obvious, and not knowing faith means its details, rules and exalted place, which become known to a prophet only after revelation. Al-Baghawi and al-Qurtubi both report Ibn Khuzayma's narrower view, that faith here means the prayer, citing wa ma kana-llahu li-yudi'a imanakum in 2:143, where faith refers to prayer.",
            "bn": "সা'দী বলেন: আগের কিতাবগুলোর খবর তোমার জানা ছিল না, আল্লাহর শরীয়তের উপর ঈমান ও আমলও ছিল না। তুমি ছিলে উম্মী, লিখতেও না, পড়তেও না। মাআরিফুল কুরআন বলে, ওহির আগে কিতাব না জানার বিষয়টা তো স্পষ্ট। আর ঈমান না জানার অর্থ, ঈমানের খুঁটিনাটি, বিধিবিধান আর তার উঁচু মর্যাদা। এগুলো নবী জানতে পারেন ওহির পরে, আগে নয়। বাগাভী ও কুরতুবী দুজনেই ইবন খুযাইমার একটি সংকীর্ণ মত আনেন: এখানে ঈমান মানে সালাত। প্রমাণ হিসেবে তিনি ২:১৪৩ আয়াতের ওয়া মা কানাল্লাহু লিইউদী'আ ঈমানাকুম আনেন, যেখানে ঈমান বলতে সালাতকে বোঝানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gathers still more. From ath-Tha'labi, the laws and landmarks of faith; from al-Qushayri, the details of this shari'a; from Abu-l-'Aliya, how to recite the Qur'an and how to call people to faith; from Bakr al-Qadi, the obligations and rulings, after which he grew in faith through the duties laid on him. Al-Qurtubi calls these four close to each other. He adds that some read the clause as: you were of an unlettered people, so you could not have taken your message from anyone who knew, like 29:48, reported in meaning from Ibn 'Abbas.",
            "bn": "কুরতুবী আরও মত জড়ো করেন। সা'লাবী থেকে: ঈমানের বিধান ও নিদর্শন। কুশাইরী থেকে: এই শরীয়তের খুঁটিনাটি। আবুল আলিয়া থেকে: কীভাবে কুরআন পড়তে হয় আর কীভাবে মানুষকে ঈমানের দিকে ডাকতে হয়। বকর আল-কাদী থেকে: ফরজ ও আহকাম। তাঁর মতে এসব নাজিল হওয়ার পর দায়িত্বের ভার পেয়ে তাঁর ঈমান আরও বেড়েছে। কুরতুবী বলেন, এই চারটি মত কাছাকাছি। তিনি আরেকটি পাঠও আনেন: তুমি ছিলে এক নিরক্ষর জাতির মানুষ, তাই যা নিয়ে এসেছ, তা জ্ঞান রাখে এমন কারও কাছ থেকে নেওয়া তোমার পক্ষে সম্ভব ছিল না। এ কথা ২৯:৪৮ আয়াতের মতোই, আর ইবন আব্বাস (রাঃ) থেকেও ভাবার্থে এমন কথা বর্ণিত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Believer Before the Mission",
          "bn": "নবুওয়াতের আগেও মুমিন"
        },
        "p": [
          {
            "en": "None of these commentators takes the clause to mean that the Prophet ﷺ lacked faith in God before revelation. Al-Baghawi states that the scholars of usul hold the prophets were believers before revelation, and that the Prophet ﷺ worshipped God before revelation on the religion of Ibrahim (AS), while the laws of his own religion had not yet been made clear to him. Ma'arif al-Qur'an says there is consensus that whoever God chooses as a prophet is given faith from birth, and that no prophet's people ever accused him of idolatry, even before his prophethood.",
            "bn": "এই তাফসীরকারদের কেউই বাক্যটির অর্থ এমন করেন না যে ওহির আগে নবী ﷺ-এর আল্লাহর প্রতি ঈমান ছিল না। বাগাভী বলেন, উসূলের আলেমদের মত হলো, নবীরা ওহির আগেও মুমিন ছিলেন। নবী ﷺ ওহির আগে ইবরাহীম (আঃ)-এর দ্বীনের উপর আল্লাহর ইবাদত করতেন, শুধু নিজের দ্বীনের বিধানগুলো তখনো তাঁর কাছে স্পষ্ট হয়নি। মাআরিফুল কুরআন বলে, এ ব্যাপারে ইজমা আছে যে আল্লাহ যাকে নবী বানান, জন্ম থেকেই তাঁকে ঈমান দেন। কোনো নবীর জাতি কখনো তাঁর বিরুদ্ধে মূর্তিপূজার অভিযোগ তোলেনি, নবুওয়াতের আগেও না।"
          },
          {
            "en": "Al-Qurtubi faces the question directly. He grants that the outward wording could be read to suggest otherwise, then quotes al-Qushayri, who calls it the view of most scholars that God sent no prophet who was not a believer before his mission, though al-Qushayri wants it established by decisive transmission. Al-Qurtubi then quotes al-Qadi 'Iyad: the correct view is that prophets are protected, before prophethood, from ignorance of God and His attributes and from doubt about any of it. His own verdict follows: the sound view is that he ﷺ believed in God from the time he grew up.",
            "bn": "কুরতুবী প্রশ্নটা এড়িয়ে যান না। তিনি মানেন, শব্দের বাহ্যিক রূপ থেকে কেউ উল্টো কিছু বুঝতে পারে। এরপর তিনি কুশাইরীকে উদ্ধৃত করেন। কুশাইরীর মতে অধিকাংশ আলেম এ কথাই বলেছেন যে আল্লাহ এমন কোনো নবী পাঠাননি, যিনি নবুওয়াতের আগে মুমিন ছিলেন না। তবে কুশাইরী চান, কথাটা অকাট্য বর্ণনা দিয়ে প্রমাণিত হোক। তারপর কুরতুবী কাযী ইয়াযের কথা আনেন: সঠিক মত হলো, নবুওয়াতের আগেও নবীরা আল্লাহ ও তাঁর গুণাবলি সম্পর্কে অজ্ঞতা থেকে এবং এ নিয়ে যেকোনো সংশয় থেকে সুরক্ষিত। শেষে তাঁর নিজের রায়: সঠিক কথা হলো, বেড়ে ওঠার সময় থেকেই নবী ﷺ আল্লাহর উপর ঈমান রাখতেন।"
          },
          {
            "en": "Al-Qurtubi also sets out the scholars' views on whether he followed an earlier law before revelation: some denied it outright, Abu-l-Ma'ali withheld judgment, and others said he did, differing over which law. He reports that the imams set these views aside as conflicting and without decisive proof. What is certain, he says, is that his shari'a stands on its own, opened from God, and that he believed in God and never bowed to an idol. On the clause itself he weighs two senses of faith: belief in God, or the religion of Islam, known only after prophethood.",
            "bn": "ওহির আগে তিনি আগের কোনো শরীয়ত মেনে চলতেন কি না, এ নিয়ে আলেমদের মতগুলোও কুরতুবী তুলে ধরেন। কেউ সরাসরি তা অস্বীকার করেছেন। আবুল মাআলী কোনো রায় না দিয়ে থেমে থেকেছেন। আর কেউ বলেছেন মানতেন, তবে কোন শরীয়ত, তা নিয়ে তাঁদের মধ্যে মতভেদ। কুরতুবী জানান, ইমামরা এসব মত গ্রহণ করেননি, কারণ এগুলো পরস্পরবিরোধী আর কোনোটিতেই অকাট্য প্রমাণ নেই। তাঁর মতে নিশ্চিত কথা এটুকু: নবী ﷺ-এর শরীয়ত স্বতন্ত্র, সরাসরি আল্লাহর কাছ থেকে শুরু। তিনি আল্লাহর উপর ঈমান রাখতেন, কখনো কোনো মূর্তিকে সিজদা করেননি। আর বাক্যটির ঈমান শব্দের দুটি অর্থ তিনি বিবেচনা করেন: আল্লাহর উপর ঈমান, অথবা দ্বীন ইসলাম, যা নবুওয়াতের পরেই জানা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Made to Guide",
          "bn": "পথ দেখানোর আলো"
        },
        "p": [
          {
            "en": "Wa-lakin ja'alnahu nuran: but We made it a light. Two things were just named, the Book and faith, yet the pronoun is singular. At-Tabari says it refers to the Book, the Qur'an, because the statement is about the Book; others, he reports, said it covers both, kept singular as one says your coming and your going pleases me. Al-Baghawi and al-Qurtubi report Ibn 'Abbas, with ad-Dahhak in al-Qurtubi, saying it means the faith, and as-Suddi saying the Qur'an; al-Qurtubi adds a third view, the revelation. Ibn Kathir reads it as the Qur'an.",
            "bn": "ওয়া লাকিন জা'আলনাহু নূরান: কিন্তু আমি একে বানিয়েছি আলো। ঠিক আগে দুটি জিনিসের নাম এসেছে, কিতাব ও ঈমান, অথচ সর্বনাম একবচন। তাবারী বলেন, এটি কিতাব অর্থাৎ কুরআনকে বোঝায়, কারণ কথাটা কিতাব সম্পর্কেই। তিনি জানান, কেউ কেউ বলেছেন সর্বনামটি দুটোকেই ধরে, তবু একবচন রাখা হয়েছে, যেমন আরবিতে বলা হয়, তোমার আসা আর যাওয়া আমার ভালো লাগে। বাগাভী ও কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন যে এর অর্থ ঈমান, কুরতুবী তাঁর সঙ্গে দাহহাককেও রাখেন। সুদ্দী বলেছেন কুরআন। কুরতুবী তৃতীয় একটি মতও আনেন: ওহি। ইবন কাসীর একে কুরআন অর্থে পড়েন।"
          },
          {
            "en": "At-Tabari explains the light as illumination for people, who find their way by the clarity God placed in it, with right conduct for those who act on it and rescue from the Fire. Nahdi bihi man nasha'u, by it We guide whom We will, he glosses as: We direct to the way of what is right, which is faith in God. As-Sa'di says people find their way by it in the darkness of disbelief, innovation and ruinous desire. Ibn Kathir compares 41:44: for those who believe it is guidance and healing, while for those who do not, it is blindness.",
            "bn": "তাবারীর ব্যাখ্যায় এ আলো মানুষের জন্য। আল্লাহ এতে যে স্পষ্টতা রেখেছেন, তার আলোয় মানুষ পথ খুঁজে পায়। যে এর ওপর আমল করে, সে পায় সঠিক পথে চলা আর জাহান্নাম থেকে মুক্তি। নাহদী বিহী মান নাশা', এর দ্বারা যাকে চাই পথ দেখাই। তাবারী এর অর্থ করেন: আমি সঠিক পথের দিকে চালাই, আর সে পথ হলো আল্লাহর উপর ঈমান। সা'দী বলেন, কুফর, বিদআত আর ধ্বংসাত্মক প্রবৃত্তির অন্ধকারে মানুষ এর আলোয় পথ খুঁজে পায়। ইবন কাসীর তুলনা টানেন ৪১:৪৪ আয়াতের সঙ্গে: যারা ঈমান আনে তাদের জন্য এ হেদায়াত ও আরোগ্য, আর যারা ঈমান আনে না তাদের জন্য এ অন্ধত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Guiding by Calling and Explaining",
          "bn": "ডাক আর বয়ানের হেদায়াত"
        },
        "p": [
          {
            "en": "Wa-innaka la-tahdi ila siratin mustaqim: and you surely guide to a straight path. The commentators define the Prophet's guiding by what he does. At-Tabari: you guide Our servants to it by calling them to God and making things clear to them. Al-Baghawi: you call. Al-Qurtubi: you call and direct. The Muyassar: you point the way and direct, by God's leave. As-Sa'di spells it out most fully: you make the path plain and clear to them, light it up and make them want it, forbid them its opposite and warn them of it.",
            "bn": "ওয়া ইন্নাকা লাতাহদী ইলা সিরাতিম মুস্তাকীম: আর তুমি অবশ্যই সরল পথের দিকে পথ দেখাও। নবী ﷺ কীভাবে পথ দেখান, তাফসীরকারেরা তা বোঝান তাঁর কাজের কথা বলে। তাবারী বলেন: আল্লাহর দিকে ডেকে আর তাদের কাছে বিষয়গুলো স্পষ্ট করে তুমি আমার বান্দাদের সে পথ দেখাও। বাগাভী বলেন: তুমি ডাকো। কুরতুবী বলেন: তুমি ডাকো আর পথ বাতলে দাও। মুয়াসসার বলে: আল্লাহর অনুমতিতে তুমি পথ চিনিয়ে দাও আর সঠিক দিকে চালাও। সা'দী সবচেয়ে খুলে বলেন: পথটা তুমি তাদের কাছে স্পষ্ট ও পরিষ্কার করো, আলোকিত করো, তার প্রতি আগ্রহ জাগাও, তার বিপরীত থেকে নিষেধ করো আর সে ব্যাপারে সতর্ক করো।"
          },
          {
            "en": "At-Tabari brings Qatada, who links the phrase to wa li-kulli qawmin had, for every people there is a guide (13:7), a caller who calls them to God; as-Suddi says you call to an upright religion. The path is Islam for at-Tabari, al-Baghawi and the Muyassar; a religion without crookedness for al-Qurtubi, who adds from 'Ali, to an upright book. Ibn Kathir calls it upright conduct. Al-Qurtubi notes the variant reading of Ubayy, la-tad'u, you call, and an-Nahhas's verdict that it is not recited, being against the written text, but read as explanation. Ibn Kathir and as-Sa'di both note that the next verse then explains it: the path of God.",
            "bn": "তাবারী কাতাদার কথা আনেন। কাতাদা এ অংশটিকে জোড়েন ১৩:৭ আয়াতের সঙ্গে: ওয়া লিকুল্লি কাওমিন হাদ, প্রত্যেক জাতির জন্য আছে একজন পথপ্রদর্শক, অর্থাৎ এমন একজন, যিনি তাদের আল্লাহর দিকে ডাকেন। সুদ্দী বলেন, তুমি সরল দ্বীনের দিকে ডাকো। তাবারী, বাগাভী ও মুয়াসসারের কাছে সেই পথ হলো ইসলাম। কুরতুবীর কাছে বক্রতাহীন দ্বীন, আর আলী (রাঃ) থেকে তিনি আনেন: সরল কিতাবের দিকে। ইবন কাসীর একে বলেন সঠিক চরিত্র ও আচরণ। কুরতুবী উবাই (রাঃ)-এর একটি ভিন্ন কিরাআতের কথা বলেন: লাতাদ'উ, অর্থাৎ তুমি ডাকো। নাহহাসের রায়, এটি তিলাওয়াত করা হয় না, কারণ তা মুসহাফের লিখিত রূপের বিপরীত; একে ব্যাখ্যা হিসেবেই পড়তে হয়। ইবন কাসীর ও সা'দী দুজনেই বলেন, পরের আয়াত পথটির ব্যাখ্যা দেয়: আল্লাহর পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports and a Gift",
          "bn": "বর্ণনা আর এক দান"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a sound hadith to this verse. The narrations in Ibn Kathir's abridged commentary belong to 42:51, on the modes of revelation. Al-Qurtubi mentions a further report only to reject it: he cites Ahmad ibn Hanbal and ad-Daraqutni against its chain and calls it munkar, so it is not repeated here. No occasion of revelation for the verse appears in these sources either, and what this article says rests on the commentators' own words.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত তাফসীরের বর্ণনাগুলো ৪২:৫১ আয়াতের, ওহির ধরন নিয়ে। কুরতুবী আরেকটি বর্ণনা উল্লেখ করেন কেবল তা প্রত্যাখ্যান করার জন্য: এর সনদের বিরুদ্ধে তিনি ইমাম আহমাদ ইবন হাম্বল ও দারাকুতনীর মত আনেন এবং একে মুনকার বলেন। তাই এখানে বর্ণনাটি পুনরাবৃত্তি করা হলো না। এ আয়াতের কোনো শানে নুযূলও এই উৎসগুলোতে নেই, আর এই লেখার কথাগুলো মুফাসসিরদের নিজেদের বক্তব্যের ওপর দাঁড়িয়ে।"
          },
          {
            "en": "What the verse leaves with a reader is the shape of a gift. As-Sa'di calls the Qur'an pure favour from God to His Messenger and the believers, with no cause on their side. The best of creation is told that the Book and the detail of faith came to him from outside himself. A reader who has the same Book in hand has received it the same way, and is asked to treat it as a spirit that keeps the heart alive and a light that is walked by. Whoever calls others to it is asked to do as the verse describes: call, and make the path clear.",
            "bn": "আয়াতটি শেষে পাঠকের সামনে একটা দানের ছবি রেখে যায়। সা'দী কুরআনকে বলেন রাসূল ও মুমিনদের প্রতি আল্লাহর নিছক অনুগ্রহ; তাদের দিক থেকে এর পেছনে কোনো কারণ ছিল না। সৃষ্টির সেরা মানুষটিকে জানানো হচ্ছে, কিতাব আর ঈমানের খুঁটিনাটি তাঁর নিজের ভেতর থেকে আসেনি, এসেছে বাইরে থেকে। আজ যে পাঠকের হাতে সেই একই কিতাব, তিনিও তা পেয়েছেন একইভাবে। তাই তাঁর কাছে চাওয়া হচ্ছে, কুরআনকে এমন রূহ হিসেবে নিতে, যা অন্তরকে বাঁচিয়ে রাখে, আর এমন আলো হিসেবে, যার আলোয় পথ চলা যায়। আর যিনি অন্যদের এর দিকে ডাকেন, তাঁর কাজও আয়াতে যেমন বলা হয়েছে, তেমনই: ডাকা, আর পথটা স্পষ্ট করে দেওয়া।"
          }
        ]
      }
    ]
  }
});
