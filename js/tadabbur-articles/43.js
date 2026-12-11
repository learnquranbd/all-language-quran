/**
 * Tadabbur long-form articles — surah 43.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "43:1": {
    "sections": [
      {
        "h": {
          "en": "One Word, Then an Oath",
          "bn": "এক শব্দ, তারপর শপথ"
        },
        "p": [
          {
            "en": "Ha Mim is the whole of 43:1: one word in the count, two letters in the reading. The surah it opens is az-Zukhruf. Al-Qurtubi says it is Makkan by consensus, adds that Muqatil excepted one verse, 43:45, and ask those of Our messengers whom We sent before you, and gives its length as eighty-nine verses. Al-Baghawi writes only that it is Makkan, sets down Ha Mim, and moves on. The abridged English Ibn Kathir likewise notes that it was revealed in Makkah before turning to the next verse.",
            "bn": "হা-মীম, এটুকুই ৪৩:১ আয়াতের পুরোটা। গণনায় একটি শব্দ, পড়তে গেলে দুটি হরফ। এ আয়াত দিয়ে শুরু হয়েছে সূরা যুখরুফ। কুরতুবী বলেন, সূরাটি মাক্কী, এ নিয়ে সবাই একমত। তবে মুকাতিল একটি আয়াতকে আলাদা রেখেছেন, ৪৩:৪৫: আপনার আগে আমি যেসব রাসূল পাঠিয়েছি তাদের জিজ্ঞেস করুন। কুরতুবীর হিসাবে সূরার আয়াত ৮৯টি। বাগাভী শুধু লেখেন যে সূরাটি মাক্কী, তারপর হা-মীম লিখে সামনে এগিয়ে যান। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও কেবল জানায় যে সূরাটি মক্কায় নাজিল হয়েছে, তারপর চলে যায় পরের আয়াতে।"
          },
          {
            "en": "On this page the commentaries mostly point elsewhere. At-Tabari says he has explained Ha Mim before, and the Muyassar refers the reader to the opening of al-Baqara. That restraint, and the meanings others proposed, are set out at 42:1 and are not repeated here. One pointer is particular to this surah: al-Qurtubi takes Ha Mim and wal-kitabi-l-mubin under a single heading and says the discussion of them has gone before. This article follows him in reading the letters and the oath side by side.",
            "bn": "এ জায়গায় তাফসীরগুলো মূলত অন্যত্র ইশারা করে। তাবারী বলেন, হা-মীমের ব্যাখ্যা তিনি আগেই দিয়েছেন। মুয়াসসার পাঠককে পাঠিয়ে দেয় সূরা বাকারার শুরুতে। এই সংযম, আর অন্যরা যেসব অর্থ প্রস্তাব করেছেন, তার বিবরণ আছে ৪২:১ আয়াতের আলোচনায়, এখানে তা আর দোহরানো হলো না। তবে একটা ইশারা এই সূরারই নিজস্ব। কুরতুবী হা-মীম আর ওয়াল কিতাবিল মুবীন একই শিরোনামে এনে বলেন, এদের আলোচনা আগে হয়ে গেছে। এ লেখাও তাঁর মতো হরফ আর শপথকে পাশাপাশি রেখে পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Back, or Explained",
          "bn": "আড়ালে রাখা, নাকি খুলে বলা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his commentary on the surah with the disagreement itself. Some held that these letters are among what Allah kept to His own knowledge, so they returned their meaning to Him and did not explain them. Al-Qurtubi, Ibn Kathir says, relates this from Abu Bakr, 'Umar, 'Uthman, 'Ali and Ibn Mas'ud; 'Amir ash-Sha'bi, Sufyan ath-Thawri and ar-Rabi' ibn Khuthaym said it too, and Abu Hatim ibn Hibban chose it. On this view the letters are recited, and their meaning stays with Allah.",
            "bn": "ইবন কাসীর সূরার তাফসীর শুরু করেন মতভেদটা দিয়েই। একদল বলেছেন, এই হরফগুলো সেইসব বিষয়ের মধ্যে পড়ে যার জ্ঞান আল্লাহ নিজের কাছে রেখে দিয়েছেন। তাই তাঁরা এর অর্থ আল্লাহর উপর ছেড়ে দিয়েছেন, ব্যাখ্যা করেননি। ইবন কাসীর জানান, কুরতুবী এ মত বর্ণনা করেছেন আবু বকর, উমর, উসমান, আলী ও ইবন মাসউদ (রাঃ) থেকে। আমির আশ-শাবী, সুফিয়ান সাওরী ও রবী ইবন খুসাইমও এ কথা বলেছেন, আর আবু হাতিম ইবন হিব্বান এ মতটাই বেছে নিয়েছেন। এই মতে হরফগুলো তিলাওয়াত হবে, আর এদের অর্থ থাকবে আল্লাহর কাছে।"
          },
          {
            "en": "Others explained the letters, and differed among themselves. 'Abd ar-Rahman ibn Zayd ibn Aslam said they are names of the surahs. Ibn Kathir reports az-Zamakhshari as saying that most scholars agree on this, and that Sibawayh stated it plainly. He supports it with a report in the Sahihs of al-Bukhari and Muslim from Abu Hurayra. Al-Bukhari's wording (891) reads: the Prophet ﷺ used to recite on Friday, in the Fajr prayer, Alif Lam Mim Tanzil, as-Sajda, and Hal ata 'ala al-insan. There a surah is called by its opening letters.",
            "bn": "আরেক দল হরফগুলোর ব্যাখ্যা দিয়েছেন, তবে ব্যাখ্যায় তাঁরা নিজেরাও একমত হননি। আবদুর রহমান ইবন যায়দ ইবন আসলাম বলেছেন, এগুলো সূরার নাম। ইবন কাসীর যামাখশারীর বরাতে জানান, বেশিরভাগ আলেম এ মতে একমত, আর সিবাওয়াইহ এটা স্পষ্ট বলে গেছেন। এর সমর্থনে তিনি আনেন আবু হুরায়রা (রাঃ) থেকে বুখারী ও মুসলিমের একটি বর্ণনা। বুখারীর (৮৯১) ভাষ্য এই: নবী ﷺ জুমার দিন ফজরের নামাজে পড়তেন আলিফ-লাম-মীম তানযীল, অর্থাৎ সূরা সাজদা, আর হাল আতা আলাল ইনসান। এখানে সূরাকে ডাকা হয়েছে তার শুরুর হরফ দিয়ে।"
          },
          {
            "en": "The hadith is about the Friday prayer, not about this verse; Ibn Kathir draws on it only because a surah is named there by its opening letters. Mujahid, through Sufyan ath-Thawri, called the letters openings with which Allah opened the Qur'an. Ibn Kathir sets the views down in turn and, in this passage, does not rule between them, so the disagreement stays standing. As-Sa'di, on this verse, holds back from any meaning without a basis in the Shari'a, while affirming that the letters were not sent down in vain; his sentence is discussed at 42:1.",
            "bn": "হাদীসটি জুমার নামাজ নিয়ে, এই আয়াত নিয়ে নয়। ইবন কাসীর এটা এনেছেন কেবল এজন্য যে সেখানে একটি সূরাকে তার শুরুর হরফ দিয়ে উল্লেখ করা হয়েছে। মুজাহিদ, সুফিয়ান সাওরীর সূত্রে, হরফগুলোকে বলেছেন সূচনা, যা দিয়ে আল্লাহ কুরআন শুরু করেছেন। ইবন কাসীর মতগুলো একটার পর একটা লিখে যান, আর এই অংশে কোনোটার পক্ষে রায় দেন না। তাই মতভেদটা যেমন ছিল তেমনই রইল। সা'দী এ আয়াতে শরীয়তের ভিত্তি ছাড়া কোনো অর্থ বলা থেকে বিরত থাকেন, আবার জোর দিয়ে বলেন, এ হরফগুলো অনর্থক নাজিল হয়নি। তাঁর এই বাক্যের আলোচনা আছে ৪২:১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Name, Oath, or Alphabet",
          "bn": "নাম, শপথ, নাকি বর্ণমালা"
        },
        "p": [
          {
            "en": "Where at-Tabari first meets Ha Mim, at 40:1, he lists with chains what was said about it. Through 'Ikrima, Ibn 'Abbas said that Alif Lam Ra, Ha Mim and Nun are the letters of ar-Rahman, divided. By another chain, Ibn 'Abbas said that Ha Mim is an oath Allah swore, and one of His names. As-Suddi said it is from the letters of Allah's names. Qatada said it is one of the names of the Qur'an. Others said it is simply letters of the alphabet.",
            "bn": "তাবারী প্রথম হা-মীমের মুখোমুখি হন ৪০:১ আয়াতে। সেখানে তিনি সনদসহ তুলে ধরেন এ নিয়ে কে কী বলেছেন। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, আলিফ-লাম-রা, হা-মীম আর নূন হলো আর-রহমান নামের হরফ, ভাগ ভাগ করে আনা। আরেক সনদে ইবন আব্বাস (রাঃ) বলেছেন, হা-মীম এক শপথ, যা আল্লাহ করেছেন, আর এটি তাঁর নামগুলোর একটি। সুদ্দী বলেছেন, এটি আল্লাহর নামসমূহের হরফ থেকে। কাতাদা বলেছেন, এটি কুরআনের নামগুলোর একটি। আর কেউ কেউ বলেছেন, এ নিছক বর্ণমালার হরফ।"
          },
          {
            "en": "Others again took Ha Mim as a name, and cited a line of poetry by Shurayh ibn Awfa al-'Absi in which it is recalled. At-Tabari relays, through Ma'mar ibn al-Muthanna, an objection from Yunus al-Jarmi: the letters are read without case endings, the way one spells, while a surah named by them would take endings. At-Tabari's own position is that Ha Mim is read like its sisters, which he explained at Alif Lam Mim, since all such letters in the Qur'an take a single account.",
            "bn": "আরেক দল হা-মীমকে একটি নাম ধরেছেন। প্রমাণ হিসেবে এনেছেন শুরাইহ ইবন আওফা আল-আবসীর একটি কবিতার চরণ, যেখানে হা-মীমের কথা স্মরণ করা হয়েছে। মামার ইবনুল মুসান্নার সূত্রে তাবারী ইউনুস আল-জারমীর একটি আপত্তিও তুলে ধরেন। আপত্তিটা এই: হরফগুলো পড়া হয় বানান করার মতো, শেষে কোনো বিভক্তি ছাড়া। অথচ এদের দিয়ে কোনো সূরার নাম রাখা হলে শেষে বিভক্তি আসত। তাবারীর নিজের মত হলো, হা-মীমকে পড়তে হবে এর বোনদের মতো করেই। সেটা তিনি আলিফ-লাম-মীমের আলোচনায় বুঝিয়ে দিয়েছেন, কারণ কুরআনে এ ধরনের সব হরফের ব্যাপারে কথা একটাই।"
          },
          {
            "en": "On 43:1 itself, al-Qurtubi adds one line: it was said that Ha Mim is an oath. If so, the surah opens with two oaths in a row, the second by the clear Book; his reading of that second oath and its answer is given at 43:3. In at-Tabari's list no view is raised to the Prophet ﷺ; each rests on a Companion, a Successor, a poet's usage or a grammarian. Al-Qurtubi, at 40:1, also relays reports raised to the Prophet ﷺ on what Ha Mim means, through 'Ikrima and Anas, without a full chain or a grading; they are noted here, and nothing is built on them.",
            "bn": "খোদ ৪৩:১ আয়াতে কুরতুবী একটি লাইন যোগ করেন: বলা হয়েছে, হা-মীম একটি শপথ। তা হলে সূরার শুরুতে পরপর দুটি শপথ, দ্বিতীয়টি সুস্পষ্ট কিতাবের। সেই দ্বিতীয় শপথ আর তার জবাব নিয়ে তাঁর ব্যাখ্যা আছে ৪৩:৩ আয়াতের আলোচনায়। তাবারীর তালিকার কোনো মতই নবী ﷺ পর্যন্ত পৌঁছায় না। প্রতিটির পেছনে আছেন কোনো সাহাবী, তাবেয়ী, কবির ব্যবহার কিংবা কোনো ব্যাকরণবিদ। কুরতুবী ৪০:১ আয়াতে ইকরিমা ও আনাসের সূত্রে হা-মীমের অর্থ নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো কিছু বর্ণনাও আনেন, পূর্ণ সনদ বা মান-নির্ণয় ছাড়াই। এখানে শুধু সেগুলোর উল্লেখ রইল। এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Surahs, One Family",
          "bn": "সাত সূরা, এক পরিবার"
        },
        "p": [
          {
            "en": "Az-Zukhruf is the fourth of the seven surahs, 40 to 46, that open with Ha Mim. Ibn Kathir, introducing the first, records that some of the early generations, among them Muhammad ibn Sirin, disliked calling them al-hawamim and said Al Ha Mim, the family of Ha Mim. He then gathers sayings about them. Ibn Mas'ud called Al Ha Mim the brocade of the Qur'an. Ibn 'Abbas said everything has a kernel, and the kernel of the Qur'an is Al Ha Mim. Mis'ar ibn Kidam said they used to be called the brides.",
            "bn": "পরপর সাতটি সূরা, ৪০ থেকে ৪৬, শুরু হয়েছে হা-মীম দিয়ে। যুখরুফ তাদের চতুর্থ। প্রথম সূরাটির ভূমিকায় ইবন কাসীর জানান, আগের যুগের কেউ কেউ, তাঁদের মধ্যে মুহাম্মাদ ইবন সীরীন, এদের 'হাওয়ামীম' বলা অপছন্দ করতেন। তাঁরা বলতেন 'আলে হা-মীম', মানে হা-মীমের পরিবার। এরপর ইবন কাসীর এ সূরাগুলো নিয়ে কিছু উক্তি জড়ো করেন। ইবন মাসউদ (রাঃ) আলে হা-মীমকে বলেছেন কুরআনের রেশমি কারুকাজ। ইবন আব্বাস (রাঃ) বলেছেন, প্রতিটি জিনিসের একটা সার থাকে, আর কুরআনের সার হলো আলে হা-মীম। মিসআর ইবন কিদাম বলেছেন, এদের বলা হতো 'নববধূ'।"
          },
          {
            "en": "Ibn Kathir says all of this was recorded by Abu 'Ubayd al-Qasim ibn Sallam in his Fada'il al-Qur'an, and he gives no grading in the text consulted. These are sayings of Companions and later scholars, not words of the Prophet ﷺ. Through Humayd ibn Zanjawayh, with a chain through Abu l-Ahwas to 'Abdullah, he adds a parable, also relayed by al-Baghawi. A man looking for a place to settle his family passes the traces of rain and marvels at them, then comes down upon soft, level gardens and marvels more. The rain is the Qur'an at large; the gardens are Al Ha Mim within it.",
            "bn": "ইবন কাসীর বলেন, এসবই আবু উবাইদ কাসিম ইবন সাল্লাম তাঁর 'ফাযাইলুল কুরআন' গ্রন্থে লিপিবদ্ধ করেছেন। যে পাঠ দেখা হয়েছে, তাতে তিনি এগুলোর মান নিয়ে কিছু বলেননি। এগুলো সাহাবী ও পরবর্তী আলেমদের উক্তি, নবী ﷺ-এর বাণী নয়। হুমাইদ ইবন যানজাওয়াইহর সূত্রে, আবুল আহওয়াস হয়ে আবদুল্লাহ পর্যন্ত সনদে, তিনি একটি উপমাও আনেন, যা বাগাভীও বর্ণনা করেছেন। এক লোক পরিবারের জন্য থাকার জায়গা খুঁজতে বেরিয়েছে। পথে বৃষ্টির চিহ্ন দেখে সে মুগ্ধ হয়। তারপর নেমে আসে নরম, সমতল কিছু বাগানে, আর আরও বেশি মুগ্ধ হয়। বৃষ্টি হলো গোটা কুরআন, আর সেই বাগানগুলো তার ভেতরের আলে হা-মীম।"
          },
          {
            "en": "Ibn Kathir also records Ibn Mas'ud: when I come upon Al Ha Mim, I come upon gardens in which I linger with delight. He then cites, as bearing on these letters, a report in Abu Dawud (2597) from al-Muhallab ibn Abi Sufra, from a man who heard the Prophet ﷺ say: if you are attacked by night, let your watchword be Ha Mim, they will not be helped. Abu Dawud gives no grading on the page consulted. At-Tirmidhi (1682) records it too and notes that some narrate it as mursal. It is not attached to this verse.",
            "bn": "ইবন কাসীর ইবন মাসউদের (রাঃ) আরেকটি কথাও এনেছেন: আলে হা-মীমে এসে পৌঁছালে আমি যেন এমন বাগানে এসে পড়ি, যেখানে আমি মন ভরে থেমে থাকি। এরপর এই হরফের প্রসঙ্গে তিনি আবু দাউদের (২৫৯৭) একটি বর্ণনা আনেন। আল-মুহাল্লাব ইবন আবী সুফরা বলেন, নবী ﷺ-কে বলতে শুনেছেন এমন এক ব্যক্তি তাঁকে জানিয়েছেন: রাতে তোমাদের উপর আক্রমণ হলে তোমাদের সংকেতধ্বনি হোক, হা-মীম, তারা সাহায্য পাবে না। দেখা পাতায় আবু দাউদ এর কোনো মান উল্লেখ করেননি। তিরমিযীও (১৬৮২) এটি এনেছেন, আর জানিয়েছেন যে কেউ কেউ একে মুরসাল হিসেবে বর্ণনা করেন। বর্ণনাটি এই আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Twin Openings, Twin Answers",
          "bn": "যমজ সূচনা, যমজ জবাব"
        },
        "p": [
          {
            "en": "The whole run of Ha Mim surahs is set out at 42:1. Within it, two surahs share a second verse word for word. Ghafir, al-Jathiya and al-Ahqaf follow the letters with the sending down of the Book from Allah, and Fussilat with a sending down from the Most Gracious, the Most Merciful. Az-Zukhruf and ad-Dukhan alone follow them with an oath: wal-kitabi-l-mubin, by the clear Book. In these two the Book is not first introduced by its descent; it is sworn by, and called clear.",
            "bn": "সাত সূরার এই ধারার বিবরণ আছে ৪২:১ আয়াতের আলোচনায়। তার ভেতরে দুটি সূরার দ্বিতীয় আয়াত হুবহু এক। গাফির, জাসিয়া আর আহকাফে হরফের পরেই আসে আল্লাহর কাছ থেকে কিতাব নাজিলের কথা, আর ফুসসিলাতে আসে পরম দয়াময়, পরম দয়ালুর কাছ থেকে নাজিলের কথা। কেবল যুখরুফ আর দুখানে হরফের পরে আসে শপথ: ওয়াল কিতাবিল মুবীন, শপথ সুস্পষ্ট কিতাবের। এ দুই সূরায় কিতাবের পরিচয় প্রথমে তার নাজিল হওয়া দিয়ে নয়। তার শপথ করা হয়, আর তাকে বলা হয় সুস্পষ্ট।"
          },
          {
            "en": "Their answers begin alike as well. In 43:3 it is inna ja'alnahu qur'anan 'arabiyyan, indeed We made it an Arabic Qur'an; in 44:3, inna anzalnahu fi laylatin mubarakatin, indeed We sent it down on a blessed night. One twin speaks of the Book's language and the hearer's understanding, the other of the night of its descent. Why the twins part ways at this point, the commentaries fetched here do not say; the reader can still hear each opening echo the other.",
            "bn": "জবাবগুলোর শুরুও একই ধাঁচের। ৪৩:৩ আয়াতে: ইন্না জাআলনাহু কুরআনান আরাবিয়্যান, আমি একে আরবী কুরআন বানিয়েছি। ৪৪:৩ আয়াতে: ইন্না আনযালনাহু ফী লাইলাতিম মুবারাকাহ, আমি একে নাজিল করেছি এক বরকতময় রাতে। এক যমজ কথা বলে কিতাবের ভাষা আর শ্রোতার বোঝা নিয়ে, অন্যটি বলে তার নেমে আসার রাত নিয়ে। যমজ দুটি কেন এখানে আলাদা পথে যায়, এখানে দেখা তাফসীরগুলো তা বলে না। তবু পাঠক শুনতে পান, একটার সুর আরেকটায় বাজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Vowel Kept",
          "bn": "প্রতিটি স্বরের হেফাজত"
        },
        "p": [
          {
            "en": "Even where the meaning is left open, the sound is not. Al-Qurtubi, at 40:1, records how Ha Mim is recited. Abu 'Amr, Abu Bakr, Hamza, al-Kisa'i, Khalaf and Ibn Dhakwan read the Ha with imala, leaning its vowel. Abu Ja'far separates the Ha from the Mim, while the rest join them. 'Isa ibn 'Umar ath-Thaqafi read the Mim with a fatha, and Ibn Abi Ishaq and Abu s-Sammal with a kasra. Two letters, and the readers kept track of every vowel in them.",
            "bn": "অর্থ খোলা রাখা হলেও উচ্চারণ খোলা রাখা হয়নি। কুরতুবী ৪০:১ আয়াতে লিখে রেখেছেন হা-মীম কীভাবে তিলাওয়াত হয়। আবু আমর, আবু বকর, হামযা, কিসাঈ, খালাফ ও ইবন যাকওয়ান 'হা'-কে ইমালা করে পড়েন, অর্থাৎ স্বরটা একটু হেলিয়ে। আবু জাফর 'হা' আর 'মীম' আলাদা করে পড়েন, বাকিরা মিলিয়ে পড়েন। ঈসা ইবন উমার আস-সাকাফী 'মীম'-এ যবর দিয়ে পড়েছেন, আর ইবন আবী ইসহাক ও আবুস সাম্মাল পড়েছেন যের দিয়ে। মাত্র দুটি হরফ, অথচ কারীরা এর প্রতিটি স্বরের হিসাব রেখেছেন।"
          },
          {
            "en": "There is a lesson in that care which needs no theory about the letters. Those who left the meaning to Allah, and those who offered one, recited the same two letters, and the readers preserved how each was voiced. Understanding is not the price of admission to recitation. Yet the very next verse calls the Book clear, and the verse after names its purpose: that you might understand. The care that keeps every vowel of Ha Mim is owed all the more to the verses whose meaning was given.",
            "bn": "এই যত্নের মধ্যে একটা শিক্ষা আছে, যার জন্য হরফ নিয়ে কোনো তত্ত্বের দরকার পড়ে না। যাঁরা অর্থ আল্লাহর উপর ছেড়েছেন আর যাঁরা অর্থ বলেছেন, সবাই তো একই দুটি হরফ তিলাওয়াত করেছেন। আর কারীরা আগলে রেখেছেন প্রতিটি হরফ কীভাবে উচ্চারিত হয়। তিলাওয়াতের দরজায় ঢোকার শর্ত পুরোপুরি বুঝে ফেলা নয়। তবু ঠিক পরের আয়াত কিতাবকে বলছে সুস্পষ্ট, আর তার পরের আয়াত বলে দিচ্ছে এর উদ্দেশ্য: যাতে তোমরা বুঝতে পারো। হা-মীমের প্রতিটি স্বর যে যত্নে রক্ষা করা হয়েছে, যেসব আয়াতের অর্থ খুলে দেওয়া হয়েছে সেগুলোর পাওনা তার চেয়েও বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Little Withheld, Much Made Plain",
          "bn": "সামান্য আড়ালে, অনেকটা খোলা"
        },
        "p": [
          {
            "en": "Two things near this verse need a plain word. Ibn Kathir says the watchword Ha Mim, they will not be helped, was taught to the Companions on a campaign, against an enemy attacking by night. And a few verses on, 43:6 to 43:8 speak of earlier peoples who mocked their prophets and were destroyed. Both describe only what they describe. Neither licenses anything against any living person or community. The passage after 43:1 is read at 43:3 and 43:5, where the Reminder keeps coming to those who turned from it.",
            "bn": "এই আয়াতের আশপাশের দুটি বিষয়ে সোজা কথা বলা দরকার। ইবন কাসীর বলেন, 'হা-মীম, তারা সাহায্য পাবে না', এই সংকেতধ্বনি সাহাবীদের শেখানো হয়েছিল কোনো এক অভিযানে, রাতে হামলা করা শত্রুর মোকাবেলায়। আর কয়েক আয়াত পরে, ৪৩:৬ থেকে ৪৩:৮ আয়াতে, আছে আগের যুগের সেইসব জাতির কথা, যারা নিজেদের নবীদের নিয়ে ঠাট্টা করেছিল আর ধ্বংস হয়েছিল। দুটোই কেবল সেটুকুই বর্ণনা করে যা বর্ণনা করে। কোনোটাই আজকের কোনো ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি দেয় না। ৪৩:১ আয়াতের পরের অংশ পড়া হয়েছে ৪৩:৩ ও ৪৩:৫ আয়াতের আলোচনায়, যেখানে মুখ ফিরিয়ে নেওয়া লোকদের কাছেও উপদেশবাণী আসতেই থাকে।"
          },
          {
            "en": "So the surah opens with a pause that the reader cannot fill. Some of the most learned left it unfilled, as-Sa'di counsels leaving it so, and others offered meanings without closing the question. Then comes an oath by a Book called clear. The order teaches by itself: a little held back, and much made plain. A reader who can accept the first without unease is well placed to take up the second, and to treat the Book's clarity as a task to be done rather than a possession to be admired.",
            "bn": "তাহলে সূরাটি শুরু হলো এমন এক বিরতি দিয়ে, যা পাঠক নিজে ভরাতে পারে না। সবচেয়ে বড় আলেমদের কেউ কেউ জায়গাটা খালি রেখেছেন, সা'দী খালি রাখারই পরামর্শ দেন, আর অন্যরা অর্থ বললেও প্রশ্নটার মীমাংসা করে দেননি। এরপরই আসে এমন এক কিতাবের শপথ, যাকে বলা হয়েছে সুস্পষ্ট। এই ক্রমটা নিজেই শিক্ষা দেয়: সামান্য কিছু আড়ালে রাখা, আর অনেকখানি খুলে বলা। যে পাঠক প্রথমটা অস্বস্তি ছাড়া মেনে নিতে পারেন, দ্বিতীয়টার দায়িত্ব নেওয়ার জন্য তিনি ভালো অবস্থানে আছেন। কিতাবের স্পষ্টতা তাঁর কাছে তখন শুধু মুগ্ধ হওয়ার সম্পদ থাকে না, হয়ে ওঠে করার মতো একটা কাজ।"
          }
        ]
      }
    ]
  },
  "43:3": {
    "sections": [
      {
        "h": {
          "en": "An Oath and Its Answer",
          "bn": "শপথ আর তার জবাব"
        },
        "p": [
          {
            "en": "The surah opens with the letters Ha-Mim, of which Ma'arif al-Qur'an says only Allah knows the meaning. Then comes an oath, wal-kitabi-l-mubin: by the clear Book. At-Tabari calls it an oath from God by this Book which He sent down to His Prophet ﷺ. Ma'arif al-Qur'an notes that when Allah swears by something, the oath is usually an argument for the statement that follows, and that swearing by the Qur'an points to the Qur'an, as a miracle, being its own proof of coming from God.",
            "bn": "সূরার শুরু হা-মীম হরফ দুটি দিয়ে। মাআরিফুল কুরআন বলে, এর অর্থ আল্লাহই জানেন। তারপর আসে শপথ: ওয়াল কিতাবিল মুবীন, সুস্পষ্ট কিতাবের কসম। তাবারী বলেন, এ হলো আল্লাহর শপথ, সেই কিতাবের নামে, যা তিনি তাঁর নবী ﷺ-এর উপর নাজিল করেছেন। মাআরিফুল কুরআন আরও বলে, আল্লাহ কোনো কিছুর কসম খেলে সাধারণত সেই কসমই পরের কথার পক্ষে দলিল হয়ে দাঁড়ায়। তাই কুরআনের কসম খাওয়ার মধ্যে ইঙ্গিত আছে: কুরআন নিজেই মুজিযা, আল্লাহর কাছ থেকে আসার প্রমাণ সে নিজেই।"
          },
          {
            "en": "As-Sa'di puts it in one phrase: an oath by the Qur'an upon the Qur'an. On 43:3 he names the verse hadha al-muqsam 'alayh, the very thing sworn to. Al-Qurtubi agrees on the answer and adds a detail: wal-kitabi-l-mubin is a second oath, and God may swear by whatever He wills, while the answer is inna ja'alnahu. So on both readings the oath by the Book is answered by a statement about the Book: that God made it an Arabic Qur'an, so that its hearers might understand.",
            "bn": "সা'দী এক বাক্যে বলেন: কুরআনের কসম খেয়ে কুরআনের কথাই বলা হচ্ছে। ৪৩:৩ আয়াত সম্পর্কে তাঁর কথা, এটাই সেই বিষয় যার উপর কসম খাওয়া হয়েছে। কুরতুবীও জবাব হিসেবে এই আয়াতকেই ধরেন, সঙ্গে একটা খুঁটিনাটি যোগ করেন। তাঁর মতে ওয়াল কিতাবিল মুবীন দ্বিতীয় শপথ, আর আল্লাহ যার ইচ্ছা তার কসম খেতে পারেন। জবাব হলো ইন্না জাআলনাহু। ফলে দুজনের পাঠেই কিতাবের কসমের জবাব কিতাবেরই কথা: আল্লাহ একে আরবী কুরআন বানিয়েছেন, যাতে শ্রোতারা বোঝে।"
          },
          {
            "en": "Al-Qurtubi then records Ibn al-Anbari, who ties the question to recitation. Whoever takes Ha-Mim as the oath's answer, as in the saying nazala wallahi, it has come down, by God, pauses after al-kitabi-l-mubin; whoever takes inna ja'alnahu as the answer reads straight on into it. Al-Qurtubi also reports, as it was said, that al-kitab may be a generic noun for every book sent to the prophets, as if God swore by all of them that He made the Qur'an Arabic.",
            "bn": "এরপর কুরতুবী ইবনুল আনবারীর মত আনেন। তিনি প্রশ্নটাকে তিলাওয়াতের সঙ্গে জুড়ে দেন। কেউ যদি হা-মীমকেই কসমের জবাব ধরে, যেমন বলা হয় নাযালা ওয়াল্লাহি, আল্লাহর কসম, নাজিল হয়েছে, তাহলে সে আল-কিতাবিল মুবীনে থামবে। আর যে ইন্না জাআলনাহুকে জবাব ধরে, সে না থেমে সোজা জবাবে চলে যাবে। কুরতুবী 'বলা হয়েছে' বলে আরেকটি মতও আনেন: এখানে আল-কিতাব হয়তো নবীদের কাছে পাঠানো সব কিতাবের জাতিবাচক নাম। যেন আল্লাহ সবগুলোর কসম খেয়ে বলছেন, কুরআনকে তিনি আরবী করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear in What Sense",
          "bn": "স্পষ্ট, কোন অর্থে"
        },
        "p": [
          {
            "en": "The commentators read mubin, clear, in several directions. Ibn Kathir reads it as plain and evident in both meaning and wording, and gives a reason: it came down in the language of the Arabs, which he calls the most eloquent of languages for people addressing each other. Al-Qurtubi says the Book is called clear because God made His rulings and obligations clear in it. Al-Baghawi says it made the way of guidance distinct from the way of misguidance, and made clear what the community needs of the Shari'a.",
            "bn": "মুবীন, অর্থাৎ সুস্পষ্ট, শব্দটিকে তাফসীরকারেরা কয়েক দিক থেকে পড়েন। ইবন কাসীরের মতে কিতাবটি অর্থে আর শব্দে দুই দিকেই পরিষ্কার ও প্রকাশ্য। কারণও তিনি বলেন: এটি নাজিল হয়েছে আরবদের ভাষায়, আর তাঁর মতে মানুষে মানুষে কথা বলার জন্য এটিই সবচেয়ে প্রাঞ্জল ভাষা। কুরতুবী বলেন, আল্লাহ এতে তাঁর বিধান ও ফরজসমূহ খুলে বলেছেন, তাই একে মুবীন বলা হয়। বাগাভীর কথায়, এ কিতাব হিদায়াতের পথকে গোমরাহির পথ থেকে আলাদা করে দেখিয়েছে, আর শরীয়তের যা কিছু উম্মাহর দরকার, তা স্পষ্ট করেছে।"
          },
          {
            "en": "As-Sa'di draws a point from what the word leaves out. God left the word clear unrestricted, without naming what it makes clear, to show that it makes clear everything the servants need in this world, in religion and in the Hereafter. At-Tabari ties the clarity to the reader: clear for whoever ponders its lessons and admonitions, in its guidance and its proofs that it is true, sent down from the Wise, the Praiseworthy, neither invented by Muhammad ﷺ nor forged by anyone.",
            "bn": "সা'দী লক্ষ করেন শব্দটি কী বলেনি। কী স্পষ্ট করে, আল্লাহ তা উল্লেখ না করে মুবীন শব্দটা খোলা রেখেছেন। সা'দীর মতে এর উদ্দেশ্য বোঝানো যে দুনিয়া, দ্বীন আর আখিরাতে বান্দাদের যা কিছু দরকার, সবই এ কিতাব স্পষ্ট করে। তাবারী স্পষ্টতাকে পাঠকের সঙ্গে বেঁধে দেন। যে এর শিক্ষা আর উপদেশ নিয়ে ভাবে, তার কাছে এর হিদায়াত আর সত্যতার প্রমাণ স্পষ্ট হয়ে যায়। সে দেখে, এটি প্রজ্ঞাময়, প্রশংসিত আল্লাহর নাজিল করা। মুহাম্মাদ ﷺ এটি বানিয়ে বলেননি, অন্য কেউও জাল করেনি।"
          },
          {
            "en": "At-Tabari's chains add two early voices. As-Suddi says simply that the clear Book is this Book. Qatada says: clear, by God, in its blessing, its guidance and its right direction. Ma'arif al-Qur'an then draws a line. The Book's exhortations and counsel are easy to understand, and it cites 54:17, We have made the Qur'an easy for remembrance. But deriving the rulings of the Shari'a, it says, is difficult work that needs the full capacity of ijtihad. Easy for taking counsel does not mean easy for deriving law.",
            "bn": "তাবারীর বর্ণনাসূত্রে আরও দুজন প্রাচীন আলিমের কথা আছে। সুদ্দী সোজাসুজি বলেন, সুস্পষ্ট কিতাব মানে এই কিতাবটিই। কাতাদা বলেন, আল্লাহর কসম, এটি স্পষ্ট তার বরকতে, তার হিদায়াতে আর তার সঠিক পথনির্দেশে। মাআরিফুল কুরআন এখানে একটা পার্থক্য টানে। কিতাবের উপদেশ আর নসিহত বোঝা সহজ, আর এর পক্ষে ৫৪:১৭ আয়াত আনে: আমি কুরআনকে উপদেশ গ্রহণের জন্য সহজ করেছি। কিন্তু শরীয়তের বিধান বের করা কঠিন কাজ, এর জন্য ইজতিহাদের পূর্ণ যোগ্যতা লাগে। উপদেশ নেওয়া সহজ হলেই বিধান বের করাও সহজ, এমন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Many Glosses",
          "bn": "এক ক্রিয়া, নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Inna ja'alnahu: indeed We have made it. Several commentaries gloss the verb as anzalnahu, We sent it down: at-Tabari, Ibn Kathir, and the Muyassar, which says We sent down the Qur'an upon Muhammad ﷺ in the language of the Arabs. Al-Qurtubi records the same gloss from as-Suddi. He also notes that the pronoun in ja'alnahu refers to the Qur'an, though it has not yet been named in this surah, as in 97:1.",
            "bn": "ইন্না জাআলনাহু: নিশ্চয় আমি একে বানিয়েছি। কয়েকটি তাফসীর ক্রিয়াটির ব্যাখ্যা দেয় আনযালনাহু দিয়ে, অর্থাৎ আমি একে নাজিল করেছি। তাবারী আর ইবন কাসীর এমনটাই বলেন। মুয়াসসারের ভাষ্য: আমি কুরআন মুহাম্মাদ ﷺ-এর উপর আরবদের ভাষায় নাজিল করেছি। কুরতুবী একই ব্যাখ্যা সুদ্দী থেকে উদ্ধৃত করেন। তিনি আরও বলেন, জাআলনাহু-র সর্বনাম কুরআনকে বোঝায়, যদিও এ সূরায় তখনো কুরআনের নাম আসেনি। ৯৭:১ আয়াতেও ঠিক এমনটাই ঘটেছে।"
          },
          {
            "en": "Al-Qurtubi's own first gloss is different: sammaynahu wa wasafnahu, We named it and described it. That, he says, is why the verb takes two objects, as in 5:103, ma ja'ala Allahu min bahira, God has not appointed any bahira. He then lists other early glosses. Mujahid: qulnahu, We said it. Az-Zajjaj and Sufyan ath-Thawri: bayyannahu, We made it clear. Each gloss looks at the verse from its own side: the sending down, the naming, the speaking, or the making plain.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যা আলাদা: সাম্মাইনাহু ওয়া ওয়াসাফনাহু, আমি এর নাম দিয়েছি ও এর বিবরণ দিয়েছি। তাঁর মতে এ কারণেই ক্রিয়াটি দুটি কর্ম নিয়েছে, যেমন ৫:১০৩ আয়াতে: মা জাআলাল্লাহু মিন বাহীরা, আল্লাহ কোনো বাহীরা নির্ধারণ করেননি। এরপর তিনি প্রাচীন আলিমদের আরও কয়েকটি ব্যাখ্যা গুনে দেন। মুজাহিদের মতে কুলনাহু, আমি এটি বলেছি। যাজ্জাজ আর সুফিয়ান সাওরীর মতে বাইয়ান্নাহু, আমি একে স্পষ্ট করেছি। প্রতিটি ব্যাখ্যা আয়াতটিকে দেখে নিজের দিক থেকে। কোনোটি নাজিলের দিক থেকে, কোনোটি নাম দেওয়ার, কোনোটি বলার, আর কোনোটি স্পষ্ট করার দিক থেকে।"
          },
          {
            "en": "Al-Baghawi opens with another wording: sayyarna qira'ata hadha al-kitabi 'arabiyyan, We made the recitation of this Book Arabic. Then, each introduced as it was said: We made it clear, We named it, We described it. The last he explains from ordinary speech, where ja'ala Zaydan a'lama an-nas means he described Zayd as the most learned of people, and he cites 43:19, 15:91 and 9:19 in that sense. Neither he nor al-Qurtubi ranks these glosses in the text consulted.",
            "bn": "বাগাভী শুরু করেন অন্য শব্দে: সাইয়ারনা কিরাআতা হাযাল কিতাবি আরাবিয়্যান, আমি এ কিতাবের পাঠকে আরবী করেছি। তারপর 'বলা হয়েছে' দিয়ে বাকি মতগুলো আনেন: আমি একে স্পষ্ট করেছি, এর নাম দিয়েছি, এর বিবরণ দিয়েছি। শেষ অর্থটা তিনি বোঝান সাধারণ কথার ধরন দিয়ে। আরবরা বলে জাআলা যায়দান আ'লামান নাস, মানে সে যায়দকে মানুষের মধ্যে সবচেয়ে জ্ঞানী বলে বর্ণনা করল। এ অর্থের নজির হিসেবে তিনি ৪৩:১৯, ১৫:৯১ ও ৯:১৯ আয়াত আনেন। যে অংশটুকু দেখা হয়েছে, তাতে তিনি বা কুরতুবী কেউই এসব ব্যাখ্যার মধ্যে কোনোটিকে অগ্রাধিকার দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reasons Given for Arabic",
          "bn": "আরবী কেন, তাঁদের যুক্তি"
        },
        "p": [
          {
            "en": "Why Arabic? The verse gives one purpose, that you might understand; the commentators add reasons of their own. At-Tabari's concerns the first hearers: those warned by it, of the clan of Muhammad ﷺ, were Arabs. God did not send it in a foreign tongue, so that they would say: we are Arabs, and this is foreign speech whose meanings we cannot grasp. At-Tabari adds that the people of interpretation said much the same.",
            "bn": "আরবী কেন? আয়াত নিজে একটা উদ্দেশ্য বলে দেয়: যাতে তোমরা বোঝো। তাফসীরকারেরা এর সঙ্গে নিজেদের যুক্তি যোগ করেন। তাবারীর যুক্তি প্রথম শ্রোতাদের ঘিরে। যাদের এ কিতাব দিয়ে সতর্ক করা হচ্ছিল, মুহাম্মাদ ﷺ-এর গোত্রের সেই লোকেরা ছিল আরব। আল্লাহ একে বিদেশি ভাষায় নাজিল করেননি। করলে তারা বলত: আমরা আরব, আর এ তো বিদেশি কথা, এর মানে আমরা ধরতে পারি না। তাবারী যোগ করেন, তাফসীরের আলিমরাও প্রায় একই কথা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi gives a reason he credits to Sufyan ath-Thawri and others: every prophet's book was sent down in the tongue of his own people. Beside it he records another, from Muqatil: because the tongue of the people of heaven is Arabic. He records both and, in the text consulted, does not weigh them. Muqatil's statement is reported here as his. No commentary consulted here gives evidence for it, and this article does not adopt it.",
            "bn": "কুরতুবী সুফিয়ান সাওরী ও অন্যদের সূত্রে একটি কারণ বলেন: প্রত্যেক নবীর কিতাব নাজিল হয়েছে তাঁর নিজের কওমের ভাষায়। পাশাপাশি তিনি মুকাতিলের আরেকটি কথাও লেখেন: কারণ আসমানবাসীদের ভাষা আরবী। দুটো মতই তিনি উল্লেখ করেন, তবে যে অংশটুকু দেখা হয়েছে, তাতে কোনোটিকে প্রাধান্য দেননি। মুকাতিলের কথাটি এখানে তাঁর নিজের কথা হিসেবেই আনা হলো। দেখা কোনো তাফসীরে এর পক্ষে প্রমাণ নেই, আর এ লেখা কথাটি গ্রহণও করছে না।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di speak of the language itself. Ibn Kathir glosses Arabic as the Arabs' language, eloquent and clear, and on 43:2 calls it the most eloquent of languages for communication among people. As-Sa'di says the Qur'an was made in the most eloquent, clearest and plainest of languages, and that this is part of its clarity. These are the judgements of those two scholars, in their own words. The verse states its own reason at its end.",
            "bn": "ইবন কাসীর আর সা'দী কথা বলেন ভাষাটি নিয়েই। ইবন কাসীরের ব্যাখ্যায় 'আরাবিয়্যান' মানে আরবদের ভাষায়, যা প্রাঞ্জল ও পরিষ্কার। ৪৩:২ আয়াতের ব্যাখ্যায় তিনি একে মানুষের পারস্পরিক কথাবার্তার জন্য সবচেয়ে প্রাঞ্জল ভাষা বলেন। সা'দীর মতে কুরআনকে বানানো হয়েছে সবচেয়ে প্রাঞ্জল, সবচেয়ে পরিষ্কার আর সবচেয়ে সুস্পষ্ট ভাষায়, আর এটাও তার স্পষ্টতার অংশ। এগুলো ওই দুই আলিমের মূল্যায়ন, তাঁদের নিজেদের ভাষায় বলা। আয়াত নিজে যে কারণ বলে, তা আছে একেবারে শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is to Be Grasped",
          "bn": "কী বুঝতে হবে"
        },
        "p": [
          {
            "en": "La'allakum ta'qilun: so that you might understand. As-Sa'di ties it to the oath: having named what is sworn to, God names its wisdom, that you understand its words and meanings, since they are easy and near to minds. Ibn Kathir glosses it as tafhamunahu wa tatadabbarunahu, that you understand it and ponder it, citing 26:195, in a clear Arabic tongue. The Muyassar uses the same pair, and names their object: its meanings and its arguments.",
            "bn": "লা'আল্লাকুম তা'কিলূন: যাতে তোমরা বুঝতে পারো। সা'দী একে সরাসরি শপথের সঙ্গে জোড়েন। কসমের বিষয়টি বলার পর আল্লাহ তার পেছনের হিকমত বলছেন: তোমরা যেন এর শব্দ ও অর্থ বোঝো, কারণ দুটোই সহজ, মনের কাছাকাছি। ইবন কাসীর এর ব্যাখ্যা দেন দুটি ক্রিয়ায়: তাফহামূনাহু ওয়া তাতাদাব্বারূনাহু, তোমরা একে বোঝো আর এ নিয়ে গভীরভাবে ভাবো। প্রমাণ হিসেবে আনেন ২৬:১৯৫ আয়াত: সুস্পষ্ট আরবী ভাষায়। মুয়াসসারও একই জোড়া ব্যবহার করে, আর কী বুঝতে হবে তাও বলে দেয়: এর অর্থ আর এর যুক্তি-প্রমাণ।"
          },
          {
            "en": "At-Tabari names two things to be understood: its meanings and the admonitions it holds. Al-Qurtubi names its rulings and its meanings. Laid side by side, the glosses cover a range: the words, in as-Sa'di; the meanings, in all of them; the arguments, in the Muyassar; the admonitions, in at-Tabari; and the rulings, in al-Qurtubi. None of them reads ta'qilun as hearing alone. Each makes it an act of the mind that takes hold of something, and several of them pair it with pondering.",
            "bn": "তাবারী বোঝার দুটি বিষয়ের কথা বলেন: এর অর্থ, আর এর ভেতরের উপদেশ। কুরতুবী বলেন এর বিধান আর অর্থের কথা। ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা বিস্তার চোখে পড়ে। সা'দীর কাছে শব্দ, সবার কাছেই অর্থ, মুয়াসসারের কাছে যুক্তি-প্রমাণ, তাবারীর কাছে উপদেশ, কুরতুবীর কাছে বিধান। কেউই তা'কিলূনকে শুধু শোনা অর্থে পড়েননি। প্রত্যেকের কাছে এটা মনের এমন কাজ, যা কিছু একটা আঁকড়ে ধরে। আর কয়েকজন একে গভীর চিন্তার সঙ্গে জুড়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Arabs Only, or Everyone",
          "bn": "শুধু আরব, নাকি সবাই"
        },
        "p": [
          {
            "en": "Who is the you in la'allakum? Al-Qurtubi records two answers, and they differ. Ibn 'Isa says that if the phrase means understanding its rulings and meanings, then the address is specific to the Arabs and not to non-Arabs. Ibn Zayd gives the phrase another sense, la'allakum tatafakkarun, so that you might reflect, and on that reading, al-Qurtubi says, the address is general, to Arabs and non-Arabs alike. Al-Qurtubi reports both views without choosing between them, and this article leaves the difference where he leaves it.",
            "bn": "লা'আল্লাকুম-এর 'তোমরা' কারা? কুরতুবী দুটি উত্তর উল্লেখ করেন, আর দুটো এক নয়। ইবন ঈসার মতে, বাক্যটির অর্থ যদি হয় এর বিধান ও অর্থ বোঝা, তাহলে সম্বোধন কেবল আরবদের প্রতি, অনারবদের প্রতি নয়। ইবন যায়দ বাক্যটির অন্য অর্থ করেন: লা'আল্লাকুম তাতাফাক্কারূন, যাতে তোমরা চিন্তা করো। কুরতুবী বলেন, এ পাঠে সম্বোধন সাধারণ, আরব-অনারব সবার প্রতি। কুরতুবী দুটো মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না। এ লেখাও মতভেদটা সেখানেই রেখে দিচ্ছে, যেখানে তিনি রেখেছেন।"
          },
          {
            "en": "Set beside the earlier sections, the first view sits close to at-Tabari's reason for Arabic: those first warned by the Book were Arabs, given a Book they could not call foreign. The second widens the circle by changing the verb, from understanding rulings and meanings to reflecting. Either way the verse names the same purpose. The commentaries consulted here do not settle the question, and this article does not settle it for them. Nor do they attach a hadith or an occasion of revelation to this verse, and none is added here.",
            "bn": "আগের অংশগুলোর পাশে রাখলে প্রথম মতটি তাবারীর যুক্তির কাছাকাছি দাঁড়ায়। কিতাব দিয়ে প্রথম যাদের সতর্ক করা হয়েছিল, তারা ছিল আরব। এমন কিতাব তারা পেয়েছিল, যাকে বিদেশি বলার উপায় ছিল না। দ্বিতীয় মত ক্রিয়াটির অর্থ বদলে পরিধি বাড়িয়ে দেয়। বিধান ও অর্থ বোঝার জায়গায় সেখানে আসে চিন্তা করা। যেভাবেই পড়া হোক, আয়াত একই উদ্দেশ্যের কথা বলে। দেখা তাফসীরগুলো প্রশ্নটার মীমাংসা করেনি, এ লেখাও তাদের হয়ে মীমাংসা করছে না। এ আয়াতের সঙ্গে তারা কোনো হাদিস বা নাজিলের উপলক্ষও যুক্ত করেনি, এখানেও তাই কিছু আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Held High, Not Withdrawn",
          "bn": "সমুন্নত, তবু তুলে নেওয়া হয়নি"
        },
        "p": [
          {
            "en": "The next verse, 43:4, has its own place but completes the thought. The Muyassar reads the two together: the Qur'an is in the Preserved Tablet with God, exalted in rank and honour, firmly made, without difference or contradiction. The abridged English Ibn Kathir says 43:4 shows the Qur'an's high status among the hosts on high, so that the people of earth will respect it, venerate it and obey it.",
            "bn": "পরের আয়াত ৪৩:৪-এর আলোচনা তার নিজের জায়গায়, তবে ভাবনাটা সে-ই পূর্ণ করে। মুয়াসসার দুই আয়াত একসঙ্গে পড়ে। তার ভাষ্যে কুরআন আল্লাহর কাছে লাওহে মাহফুজে আছে, মর্যাদা ও সম্মানে সুউচ্চ, মজবুতভাবে গাঁথা, এতে কোনো অমিল বা স্ববিরোধ নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, ৪৩:৪ আয়াত ঊর্ধ্বজগতে কুরআনের উচ্চ মর্যাদা তুলে ধরে, যাতে পৃথিবীর মানুষ একে সম্মান করে, মর্যাদা দেয় আর মেনে চলে।"
          },
          {
            "en": "Then 43:5 asks: shall We turn the Reminder away from you because you are a people who go beyond bounds? The abridged English Ibn Kathir records Qatada: had this Qur'an been taken away when the first generations of this community rejected it, they would have been ruined, but God in His mercy kept sending it and calling them to it for twenty years, or as long as He willed. Ibn Kathir calls this very good. The clarity of 43:3 was not withdrawn when its first hearers turned from it.",
            "bn": "তারপর ৪৩:৫ আয়াতের প্রশ্ন: তোমরা সীমালঙ্ঘনকারী জাতি বলে কি আমি তোমাদের থেকে উপদেশবাণী সরিয়ে নেব? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কাতাদার কথা আছে। এ উম্মাহর প্রথম প্রজন্ম যখন কুরআন প্রত্যাখ্যান করেছিল, তখন যদি তা তুলে নেওয়া হতো, তারা ধ্বংস হয়ে যেত। কিন্তু আল্লাহ রহমত করে কুরআন পাঠাতেই থাকলেন, আর ২০ বছর, কিংবা তিনি যতদিন চেয়েছেন, ততদিন তাদের এর দিকে ডেকে গেলেন। ইবন কাসীর কথাটিকে খুব ভালো বলেছেন। প্রথম শ্রোতারা মুখ ফিরিয়ে নিলেও ৪৩:৩ আয়াতের স্পষ্টতা ফিরিয়ে নেওয়া হয়নি।"
          },
          {
            "en": "The verses after that, 43:6 to 43:8, speak of earlier peoples who mocked their prophets and were destroyed. Said plainly: those verses speak only of what they name, and license nothing against any living person or community. What the passage asks of its reader runs the other way: to notice that the Reminder kept coming, and to ask whether it is being received now.",
            "bn": "এরপর ৪৩:৬ থেকে ৪৩:৮ আয়াতে আগের জাতিগুলোর কথা আছে, যারা নিজেদের নবীদের ঠাট্টা করেছিল আর ধ্বংস হয়েছিল। সোজা কথায়, ওই আয়াতগুলো কেবল তা-ই বর্ণনা করে যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না। এ অংশ পাঠকের কাছে বরং উল্টো দিকের কিছু চায়: খেয়াল করা যে উপদেশবাণী আসা থামেনি, আর নিজেকে জিজ্ঞেস করা, এখন তা গ্রহণ করা হচ্ছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reader's Share",
          "bn": "পাঠকের ভাগের কাজ"
        },
        "p": [
          {
            "en": "Gathered up, the commentaries put almost everything on the Book's side. It is sworn by. It is called clear, in wording and meaning, in rulings, in guidance, in all that the servants need. It was sent down, named, spoken and made plain, in the tongue of its first hearers. What the verse leaves on the other side is a single verb in the second person: ta'qilun, you understand. The oath affirms the Book, and the Book's purpose is then stated in terms of the reader.",
            "bn": "সব তাফসীর একসঙ্গে রাখলে দেখা যায়, প্রায় সবকিছুই কিতাবের দিকে। এর কসম খাওয়া হয়েছে। একে স্পষ্ট বলা হয়েছে: শব্দে ও অর্থে, বিধানে, হিদায়াতে, বান্দাদের দরকারি সবকিছুতে। একে নাজিল করা হয়েছে, নাম দেওয়া হয়েছে, বলা হয়েছে, স্পষ্ট করা হয়েছে, প্রথম শ্রোতাদের নিজেদের ভাষায়। অপর দিকে আয়াত রেখে যায় কেবল একটি ক্রিয়া, যা সরাসরি শ্রোতাকে বলা: তা'কিলূন, তোমরা বোঝো। শপথ কিতাবের সত্যতা নিশ্চিত করে, আর কিতাবের উদ্দেশ্য বলা হয় পাঠককে ঘিরে।"
          },
          {
            "en": "Each gloss names a step a reader can actually take. As-Sa'di's words and meanings ask for learning what the recited words say. The pondering of Ibn Kathir and the Muyassar asks for slowing down. At-Tabari's admonitions ask for letting a verse correct something. Ma'arif's line between counsel and law asks for humility: taking counsel directly, and taking rulings from those qualified to derive them. Ibn Zayd's reflection is open to anyone the Book reaches. The verse was made clear; the understanding is left to be done.",
            "bn": "প্রতিটি ব্যাখ্যা এমন একটা কাজ দেখায়, যা পাঠক সত্যিই করতে পারেন। সা'দী শব্দ ও অর্থের কথা বলেন। তার দাবি: যা তিলাওয়াত করি, তার মানে শিখে নেওয়া। ইবন কাসীর আর মুয়াসসার গভীর চিন্তার কথা বলেন। তার দাবি: থেমে থেমে ধীরে পড়া। তাবারী উপদেশের কথা বলেন। তার দাবি: একটা আয়াতকে ভেতরের কিছু শুধরে দেওয়ার সুযোগ দেওয়া। মাআরিফুল কুরআন উপদেশ আর বিধানের মধ্যে যে সীমা টানে, তার দাবি বিনয়: উপদেশ সরাসরি নেওয়া, আর বিধান নেওয়া যোগ্য আলিমদের কাছ থেকে। ইবন যায়দের চিন্তার কথা খোলা আছে সবার জন্য, কিতাব যার কাছেই পৌঁছায়। আয়াতটিকে স্পষ্ট করা হয়েছে, বোঝার কাজটা এখনো বাকি।"
          }
        ]
      }
    ]
  },
  "43:5": {
    "sections": [
      {
        "h": {
          "en": "The Question Turns to Its Hearers",
          "bn": "প্রশ্ন এবার শ্রোতার দিকে"
        },
        "p": [
          {
            "en": "Az-Zukhruf opens with Ha-Mim, an oath by the clear Book, and two verses on what that Book is: made an Arabic Qur'an so that its hearers might understand (43:3), and held high and wise with Allah in the Mother of the Book (43:4). The article on 43:3 covers that ground. The fifth verse turns from the Book to the people it was sent to, and it does so with a question: a-fa-nadribu 'ankumu dh-dhikra safhan an kuntum qawman musrifin, shall We then turn the Reminder away from you, in disregard, because you are a people given to excess?",
            "bn": "সূরা যুখরুফ শুরু হয় হা-মীম দিয়ে। তারপর সুস্পষ্ট কিতাবের শপথ, আর দুটি আয়াতে সেই কিতাবের পরিচয়। একে আরবি কুরআন বানানো হয়েছে, যাতে শ্রোতারা বুঝতে পারে (৪৩:৩)। আর উম্মুল কিতাবে আল্লাহর কাছে তা সুউচ্চ ও প্রজ্ঞাময় (৪৩:৪)। ৪৩:৩-এর প্রবন্ধে এসব কথা আলোচিত হয়েছে। পঞ্চম আয়াতে কথার মুখ কিতাব থেকে ঘুরে যায় সেই মানুষদের দিকে, যাদের কাছে কিতাব এসেছে। আর আসে প্রশ্নের আকারে: আফানাদরিবু আনকুমুয যিকরা সাফহান আন কুনতুম কাওমাম মুসরিফীন। তোমরা সীমালঙ্ঘনকারী জাতি বলে কি আমি তোমাদের থেকে উপদেশ সরিয়ে নেব, মুখ ফিরিয়ে?"
          },
          {
            "en": "Al-Baghawi names the form: a question in the sense of denial, istifham bi-ma'na al-inkar, meaning We will not do that. The answer is folded into the asking. Placed straight after the description of the Book, the question reads: having made it clear and given it rank, would Allah then fold it away because its first audience was unwilling? None of the tafsirs fetched for this verse gives an occasion of revelation for it, and none attaches a hadith to it. Its setting is simply its place in the surah's opening.",
            "bn": "প্রশ্নের ধরনটা বাগাভী চিনিয়ে দেন। এটা অস্বীকৃতির অর্থে প্রশ্ন, ইসতিফহাম বিমা'নাল ইনকার। মানে, আমি তা করব না। উত্তরটা প্রশ্নের ভেতরেই গাঁথা। কিতাবের পরিচয়ের ঠিক পরেই প্রশ্নটা বসেছে। তাই তার সুর দাঁড়ায় এমন: যে কিতাবকে স্পষ্ট করা হলো, মর্যাদা দেওয়া হলো, প্রথম শ্রোতারা অনিচ্ছুক বলে কি আল্লাহ তা গুটিয়ে নেবেন? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতে নাযিলের প্রেক্ষাপট নেই, কোনোটি এর সঙ্গে কোনো হাদীসও জোড়েনি। আয়াতের প্রেক্ষাপট তাই সূরার সূচনায় তার জায়গাটুকুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Showing the Side of the Neck",
          "bn": "ঘাড়ের পাশ ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Al-Baghawi starts with the words. One says darabtu 'anhu, or adrabtu 'anhu, when one leaves a thing and holds back from it. Safh is the verbal noun of safahtu 'anhu, I turned away from him, and al-Baghawi gives the picture behind it: you turn to him the flat side of your face and neck. Al-Qurtubi traces it to the same source, safhat al-'unuq, the side of the neck. The image is of someone who, instead of facing a person, shows him the side of his head and passes on.",
            "bn": "বাগাভী শুরু করেন শব্দ দিয়ে। কোনো কিছু ছেড়ে দিলে, তা থেকে হাত গুটিয়ে নিলে আরবরা বলে দারাবতু আনহু, কিংবা আদরাবতু আনহু। সাফহ এসেছে সাফাহতু আনহু থেকে, অর্থাৎ তার থেকে মুখ ফিরিয়ে নিলাম। শব্দের পেছনের ছবিটাও বাগাভী দেখান: তুমি তার দিকে মুখ আর ঘাড়ের পাশটা ফিরিয়ে দিলে। কুরতুবীও একই মূলে পৌঁছান, সাফহাতুল উনুক, ঘাড়ের পাশ। ছবিটা এমন একজনের, যে কারও মুখোমুখি না হয়ে তাকে মাথার পাশটা দেখিয়ে চলে যায়।"
          },
          {
            "en": "Al-Qurtubi also notes how the word sits in the sentence. Safhan stands as a verbal noun because a-fa-nadribu here carries the sense of a-fa-nasfahu, shall We turn away; or it stands for safihin, turning away, as one says a man came walking. He gives the root a second use: safahtu 'an fulan means I turned from his sin, that is, I let it pass. Both senses, ignoring someone and overlooking what he did, come into play once the commentators ask what adh-dhikr in this verse refers to.",
            "bn": "বাক্যে শব্দটা কীভাবে বসেছে, কুরতুবী তাও দেখান। সাফহান এখানে মাসদার, কারণ আফানাদরিবু এখানে আফানাসফাহু অর্থে, অর্থাৎ আমি কি মুখ ফিরিয়ে নেব। কিংবা এর মানে সাফিহীন, মুখ ফিরিয়ে, যেমন বলা হয় লোকটা হেঁটে এল। ধাতুটির আরেক ব্যবহারও তিনি দেখান। সাফাহতু আন ফুলান মানে অমুকের গুনাহ থেকে চোখ ফিরিয়ে নিলাম, মানে তা ছেড়ে দিলাম। একটা মানে কাউকে উপেক্ষা করা, আরেকটা তার দোষ মাফ করে দেওয়া। আয়াতের যিকর বলতে কী বোঝায়, এ প্রশ্নে এসে দুটো অর্থই কাজে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Would the Revelation Stop",
          "bn": "ওহী কি থেমে যাবে"
        },
        "p": [
          {
            "en": "The first reading takes adh-dhikr as the Qur'an. Al-Qurtubi gives this from ad-Dahhak and others, and al-Baghawi states it outright. His paraphrase: shall We leave off revelation to you and hold back from sending down the Qur'an, so that We neither command nor forbid you, because you went to excess in disbelief and abandoned faith? He attributes it to Qatada and a group. Al-Muyassar and as-Sa'di give the same sense without names: shall We turn from you and stop sending it down because you turn from it and do not yield?",
            "bn": "প্রথম ব্যাখ্যায় যিকর মানে কুরআন। কুরতুবী এটা আনেন দাহহাক ও অন্যদের থেকে, আর বাগাভী সরাসরিই বলেন, যিকর বলতে কুরআন বোঝানো হয়েছে। তাঁর ভাষায় অর্থ দাঁড়ায়: তোমরা কুফরিতে সীমা ছাড়িয়েছ, ঈমান ছেড়ে দিয়েছ বলে কি আমি ওহী বন্ধ করে দেব? কুরআন নাযিল থামিয়ে দেব, যাতে তোমাদের কোনো আদেশও না করি, নিষেধও না করি? এই মত তিনি কাতাদা ও একদল আলেমের বলে উল্লেখ করেন। মুয়াসসার আর সা'দী কারও নাম না নিয়ে একই অর্থ দেন: তোমরা মুখ ফিরিয়েছ, মেনে নাওনি বলে কি আমিও মুখ ফিরিয়ে কুরআন পাঠানো থামিয়ে দেব?"
          },
          {
            "en": "Within this reading the withheld thing is phrased in several ways. Al-Qurtubi reports from Qatada, and from Ibn Zayd, shall We hold back from sending the Qur'an down because you do not believe in it. Al-Kisa'i, quoted by both al-Baghawi and al-Qurtubi, has shall We fold the Reminder up away from you, so that you are no longer admonished. Al-Kalbi in al-Baghawi, and as-Suddi in a further report in al-Qurtubi, speak of being left sudan, aimless, with no command and no prohibition. At-Tabari's wording: shall We leave off reminding you by this Qur'an?",
            "bn": "এই ব্যাখ্যার ভেতরেও কী থামানো হবে, তা নানাভাবে বলা হয়েছে। কুরতুবী কাতাদা ও ইবন যায়দ থেকে আনেন: তোমরা কুরআনে ঈমান আনো না বলে কি আমি তা নাযিল করা থেকে বিরত থাকব? কিসাঈর কথা বাগাভী ও কুরতুবী দুজনেই আনেন: আমি কি উপদেশটা ভাঁজ করে তোমাদের থেকে সরিয়ে রাখব, যাতে তোমাদের আর নসিহত করা না হয়? বাগাভীতে কালবী, আর কুরতুবীর এক বর্ণনায় সুদ্দী বলেন সুদা ছেড়ে দেওয়ার কথা, মানে লাগামহীন, কোনো আদেশ-নিষেধ ছাড়া। তাবারীর ভাষায়: আমি কি এই কুরআন দিয়ে তোমাদের উপদেশ দেওয়া ছেড়ে দেব?"
          },
          {
            "en": "As-Sa'di answers the question for the reader. Rather, he writes, We send the Book down to you and make everything plain in it. If you believe in it and are guided, that is from the success granted to you; if not, the proof stands against you and you are left with clear knowledge of your own case. On this reading refusal does not stop the message. It changes only what the message becomes for the person who refuses: guidance for whoever takes it, and proof against whoever turns away.",
            "bn": "প্রশ্নের উত্তরটা সা'দী পাঠকের জন্য খুলে বলেন। না, বরং আমি তোমাদের কাছে কিতাব নাযিল করি, তাতে সবকিছু স্পষ্ট করে দিই। ঈমান এনে হিদায়াত পেলে সেটা তোমাদের প্রতি আল্লাহর তাওফিক। না হলে প্রমাণ তোমাদের বিরুদ্ধে দাঁড়িয়ে যায়, আর নিজের অবস্থা সম্পর্কে তোমরা পুরোপুরি জেনেবুঝেই থাকো। এই ব্যাখ্যায় অস্বীকার করলে বার্তা থামে না। বদলায় শুধু অস্বীকারকারীর জন্য বার্তাটা কী হয়ে দাঁড়ায়। যে গ্রহণ করে, তার জন্য হিদায়াত। যে মুখ ফেরায়, তার বিরুদ্ধে প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Left Without Reckoning",
          "bn": "নাকি বিনা হিসাবে ছাড়"
        },
        "p": [
          {
            "en": "The second reading hears the verse as a threat. Al-Qurtubi reports that some took adh-dhikr to mean the punishment: shall We turn the punishment away from you and not penalise you for your excess and disbelief? He names Mujahid, Abu Salih and as-Suddi for it, and al-'Awfi's report from Ibn 'Abbas (RA). At-Tabari gives their words with chains. Abu Salih: with the punishment. As-Suddi: shall We turn the punishment away from you? Mujahid: you deny the Qur'an and then are not punished for it?",
            "bn": "দ্বিতীয় ব্যাখ্যায় আয়াতটা শোনায় হুমকির মতো। কুরতুবী জানান, কেউ কেউ যিকর মানে করেছেন আযাব। অর্থ তখন: তোমাদের সীমালঙ্ঘন আর কুফরির জন্য শাস্তি না দিয়ে কি আমি আযাবটা তোমাদের থেকে সরিয়ে রাখব? এই মতের জন্য তিনি মুজাহিদ, আবু সালিহ ও সুদ্দীর নাম নেন, আর আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন। তাবারী সনদসহ তাঁদের কথাগুলো দেন। আবু সালিহ: আযাব দিয়ে। সুদ্দী: আমি কি তোমাদের থেকে আযাব সরিয়ে নেব? মুজাহিদ: তোমরা কুরআনকে মিথ্যা বলবে, তারপর এর জন্য শাস্তিও পাবে না?"
          },
          {
            "en": "Ibn 'Abbas (RA), in at-Tabari's report, puts it as a question about what the hearers assume: did you reckon that We would overlook you, nasfahu 'ankum, when you have not yet done what you were commanded? Here the root's second sense, letting a fault pass, comes forward. At-Tabari words this group's view as: shall We leave you, polytheists, as you suppose, and not remind you of Our punishment? Ibn Kathir's Arabic summary gives the same reading, names Ibn 'Abbas, Mujahid, Abu Salih and as-Suddi, and records that Ibn Jarir, that is at-Tabari, chose it.",
            "bn": "তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) কথাটা বলেন শ্রোতাদের ধারণা ধরে: তোমরা কি ভেবেছ, আমি তোমাদের মাফ করে দেব, নাসফাহু আনকুম, অথচ যা আদেশ করা হয়েছিল তা তোমরা এখনো করোনি? এখানে ধাতুর দ্বিতীয় অর্থটা, অর্থাৎ দোষ ছেড়ে দেওয়া, সামনে চলে আসে। এই দলের মত তাবারী নিজে এভাবে বলেন: হে মুশরিকরা, তোমাদের ধারণামতো কি আমি তোমাদের ছেড়ে দেব, আমার শাস্তির কথা আর মনে করিয়ে দেব না? ইবন কাসীরও আরবি তাফসীরে এই ব্যাখ্যাই দেন। ইবন আব্বাস, মুজাহিদ, আবু সালিহ ও সুদ্দীর নাম নেন, আর জানান যে ইবন জারীর, অর্থাৎ তাবারী, এটাকেই বেছে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Reads a Warning",
          "bn": "তাবারী পড়েন সতর্কবাণী"
        },
        "p": [
          {
            "en": "At-Tabari weighs them and prefers the reading of punishment: shall We turn the punishment from you, leave you and turn aside from you, because you are a people given to excess who do not believe in your Lord? His reason comes from what follows. Allah follows this verse with news of earlier nations who denied their messengers and of the vengeance that fell on them. That, he argues, shows the verse is a threat to the polytheists it addresses, since they had taken the same road of denial as those before them.",
            "bn": "তাবারী দুটো মত ওজন করে আযাবের ব্যাখ্যাটিকে অগ্রাধিকার দেন। অর্থ তাঁর মতে: তোমরা সীমালঙ্ঘনকারী জাতি, নিজের রবে ঈমান আনো না, তাই বলে কি আমি আযাব সরিয়ে রেখে তোমাদের ছেড়ে দেব, তোমাদের থেকে মুখ ফিরিয়ে নেব? যুক্তিটা তিনি নেন পরের আয়াতগুলো থেকে। এ আয়াতের পরেই আল্লাহ আগের জাতিগুলোর খবর দিয়েছেন, যারা নিজেদের রাসূলদের মিথ্যা বলেছিল, আর তাদের উপর যে শাস্তি নেমেছিল তার কথা বলেছেন। তাবারীর মতে এটাই প্রমাণ যে আয়াতটা সম্বোধিত মুশরিকদের প্রতি হুমকি। কারণ অস্বীকারের যে পথে আগের লোকেরা হেঁটেছিল, এরাও সেই পথ ধরেছিল।"
          },
          {
            "en": "The difference is real, and the sources leave it standing. Al-Qurtubi lists both without choosing. Al-Baghawi gives the Qur'an reading first, as Qatada's and a group's, then lists Mujahid and as-Suddi's version among the others. Ibn Kathir records at-Tabari's choice, then quotes Qatada and calls his remark very subtle in meaning, latif al-ma'na jiddan, without saying in so many words that he prefers it. Each reading leaves the hearer something: on one, the Reminder keeps coming; on the other, a delay is not impunity.",
            "bn": "মতভেদটা সত্যিকারের, আর উৎসগুলো তা মিটিয়ে দেয়নি। কুরতুবী দুটো মতই উল্লেখ করেন, কোনোটা বেছে নেন না। বাগাভী আগে আনেন কুরআনের ব্যাখ্যাটা, কাতাদা ও একদলের মত হিসেবে। তারপর অন্য মতগুলোর মধ্যে মুজাহিদ ও সুদ্দীর কথা রাখেন। ইবন কাসীর তাবারীর পছন্দের কথা জানান। তারপর কাতাদার উক্তি এনে বলেন, এর অর্থ অত্যন্ত সূক্ষ্ম, লাতীফুল মা'না জিদ্দান। তবে তিনি এটাকেই অগ্রাধিকার দেন, এমন কথা স্পষ্ট করে বলেন না। দুই ব্যাখ্যাই শ্রোতার হাতে কিছু দিয়ে যায়। একটায় উপদেশ আসতেই থাকে। অন্যটায় শাস্তি দেরিতে আসা মানে রেহাই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Called For Twenty Years",
          "bn": "বিশ বছর ধরে ডাকা"
        },
        "p": [
          {
            "en": "Qatada's remark is the line most often quoted on this verse. At-Tabari carries it with a chain through Sa'id: musrifin means polytheists; and by Allah, had this Qur'an been lifted when the first of this Umma rejected it, they would have perished, but He called them to it for twenty years, or as long as Allah willed. A second report, through Ma'mar, has Qatada say that had this Umma not believed, the Reminder would have been turned away from them, the dhikr being what Allah sent down of His commands and prohibitions.",
            "bn": "এ আয়াত প্রসঙ্গে সবচেয়ে বেশি উদ্ধৃত হয় কাতাদার উক্তি। তাবারী তা আনেন সাঈদের সূত্রে। কাতাদা বলেন, মুসরিফীন মানে মুশরিক। আর আল্লাহর কসম, এই উম্মাহর প্রথম দিকের লোকেরা যখন কুরআন প্রত্যাখ্যান করেছিল, তখনই যদি তা তুলে নেওয়া হতো, তারা ধ্বংস হয়ে যেত। কিন্তু তিনি ২০ বছর, কিংবা আল্লাহ যতদিন চেয়েছেন, ততদিন তাদের এর দিকে ডেকেছেন। মা'মারের সূত্রে আরেক বর্ণনায় কাতাদা বলেন, এই উম্মাহ ঈমান না আনলে তাদের থেকে উপদেশ সরিয়ে নেওয়া হতো। যিকর বলতে তিনি বোঝান আল্লাহর নাযিল করা আদেশ-নিষেধ।"
          },
          {
            "en": "Ibn Kathir's text of the same remark adds that Allah returned to them with His favour and His mercy, repeated it to them and called them to it. Al-Baghawi and al-Qurtubi carry it as well, al-Qurtubi with the words that He went over it with them again and again in His mercy. The article on 43:3 touches this remark in passing; here it belongs to its own verse. Ibn Kathir draws out the point: out of His kindness and mercy, Allah does not stop calling people to good and to the wise Reminder, even when they turn away from it.",
            "bn": "একই উক্তির যে পাঠ ইবন কাসীর দেন, তাতে আছে: আল্লাহ তাঁর অনুগ্রহ আর রহমত নিয়ে তাদের দিকে বারবার ফিরেছেন, তাদের সামনে বারবার পেশ করেছেন, এর দিকে ডেকেছেন। বাগাভী ও কুরতুবীও উক্তিটি আনেন। কুরতুবীর পাঠে আছে, তিনি রহমত করে তাদের সামনে তা বারবার ফিরিয়ে এনেছেন। ৪৩:৩-এর প্রবন্ধে উক্তিটির কথা এসেছে প্রসঙ্গক্রমে, এখানে তা নিজের আয়াতে। ইবন কাসীর এর সারকথা বের করেন। নিজের দয়া আর রহমতের কারণে আল্লাহ মানুষকে কল্যাণের দিকে, প্রজ্ঞাময় উপদেশের দিকে ডাকা থামান না, তারা সীমা ছাড়িয়ে মুখ ফিরিয়ে নিলেও।"
          },
          {
            "en": "He gives the purpose too. Allah commanded it so that those for whom guidance was decreed would be guided by it, and so that the proof would stand against those for whom wretchedness was written. Twenty years is Qatada's span, given with his own hedge, or as long as Allah willed, and it is not a figure to build on. What the remark keeps in view is persistence. Those who first pushed the Qur'an away kept hearing new verses of it, and the Reminder outlasted their refusal.",
            "bn": "উদ্দেশ্যটাও তিনি বলে দেন। আল্লাহ এর আদেশ দিয়েছেন, যাতে যাদের জন্য হিদায়াত নির্ধারিত, তারা এর মাধ্যমে হিদায়াত পায়। আর যাদের ভাগ্যে দুর্ভাগ্য লেখা, তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়। ২০ বছর হলো কাতাদার হিসাব, আর তিনি নিজেই সঙ্গে জুড়ে দিয়েছেন, কিংবা আল্লাহ যতদিন চেয়েছেন। সংখ্যাটার উপর তাই কিছু দাঁড় করানো ঠিক নয়। উক্তিটা যেদিকে নজর ফেরায়, তা হলো লেগে থাকা। যারা প্রথমে কুরআনকে ঠেলে সরিয়ে দিয়েছিল, তারাও নতুন নতুন আয়াত শুনে যাচ্ছিল। তাদের প্রত্যাখ্যানের চেয়ে উপদেশ টিকে ছিল বেশিদিন।"
          }
        ]
      },
      {
        "h": {
          "en": "In Kuntum and An Kuntum",
          "bn": "ইন কুনতুম, আন কুনতুম"
        },
        "p": [
          {
            "en": "One vowel divides the readers. At-Tabari reports that most readers of Madina and Kufa read in kuntum, with kasra, in the sense of idh kuntum, since you are; while some readers of Makka and Kufa and most of Basra read an kuntum, with fatha, in the sense of li-an kuntum, because you are. Al-Baghawi lists the kasra reading for the people of Madina, Hamza and al-Kisa'i, and the fatha for the rest. Al-Qurtubi names the fatha readers as Ibn Kathir, Abu 'Amr, 'Asim and Ibn 'Amir.",
            "bn": "একটা স্বরচিহ্নে ক্বারীদের পাঠ আলাদা হয়েছে। তাবারী জানান, মদীনা ও কূফার অধিকাংশ ক্বারী পড়েছেন ইন কুনতুম, যের দিয়ে, ইয কুনতুম অর্থে, মানে যেহেতু তোমরা। আর মক্কা ও কূফার কিছু ক্বারী এবং বসরার অধিকাংশ পড়েছেন আন কুনতুম, যবর দিয়ে, লিআন কুনতুম অর্থে, মানে কারণ তোমরা। বাগাভীর হিসাবে যেরের পাঠ মদীনাবাসী, হামযা ও কিসাঈর, আর যবরের পাঠ বাকিদের। কুরতুবী যবরের ক্বারীদের নাম দেন: ইবন কাসীর, আবু আমর, আসিম ও ইবন আমির।"
          },
          {
            "en": "The kasra is explained in several ways. Al-Qurtubi takes it as a condition, with what precedes serving as its answer, or with the answer left unsaid, as in the phrase you are unjust if you did it. He reports az-Zajjaj taking the kasra as describing a state, because the sentence carries confirmation and rebuke. Abu 'Ubayda chose the fatha, al-Qurtubi says, because Allah reproached them for what had already come from them. At-Tabari's verdict: both are well-known readings in the cities, sound in meaning, and whoever reads either is right.",
            "bn": "যেরের পাঠের ব্যাখ্যা একাধিক। কুরতুবী একে শর্ত হিসেবে ধরেন। আগের অংশটা তার জবাব, কিংবা জবাবটা উহ্য, যেমন বলা হয়: তুমি জালিম, যদি এটা করে থাকো। যাজ্জাজের মত তিনি জানান: যেরের পাঠে অর্থটা অবস্থা বোঝায়, কারণ বাক্যে আছে স্বীকার করানো আর তিরস্কার। আবু উবায়দা বেছে নিয়েছেন যবরের পাঠ, কুরতুবী বলেন। কারণ আল্লাহ তাদের তিরস্কার করেছেন এমন কাজের জন্য, যা তারা আগেই করে ফেলেছিল। তাবারীর রায়: দুটোই বিভিন্ন শহরে প্রসিদ্ধ পাঠ, অর্থেও সঠিক। যে-কোনোটা পড়লে পাঠক ঠিকই পড়লেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Excess, and Those Before",
          "bn": "সীমালঙ্ঘন আর পূর্ববর্তীরা"
        },
        "p": [
          {
            "en": "Musrifin are people of israf, going past the limit. Qatada, in at-Tabari, glosses it directly as mushrikin, those who associate partners with Allah, and al-Qurtubi gives the same meaning. Al-Baghawi describes the excess as excess in disbelief and the abandoning of faith. The verses that follow turn to history: many a prophet was sent among the earlier peoples, none came to them without being mocked, and Allah destroyed those mightier than these (43:6 to 43:8). The abridged English Ibn Kathir reads those verses as consolation to the Prophet ﷺ for his people's disbelief.",
            "bn": "মুসরিফীন মানে ইসরাফকারী, সীমা ছাড়িয়ে যাওয়া লোক। তাবারীর বর্ণনায় কাতাদা সরাসরি এর অর্থ করেন মুশরিক, যারা আল্লাহর সঙ্গে শরিক করে। কুরতুবীও একই অর্থ দেন। বাগাভী সীমালঙ্ঘনটা ব্যাখ্যা করেন কুফরিতে বাড়াবাড়ি আর ঈমান ছেড়ে দেওয়া হিসেবে। পরের আয়াতগুলো ইতিহাসের দিকে ফেরে। আগের জাতিগুলোর মধ্যে বহু নবী পাঠানো হয়েছিল, এমন কোনো নবী আসেননি যাঁকে নিয়ে তারা ঠাট্টা করেনি, আর আল্লাহ এদের চেয়ে শক্তিশালীদের ধ্বংস করেছেন (৪৩:৬ থেকে ৪৩:৮)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই আয়াতগুলোকে দেখে নিজের কওমের কুফরিতে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে।"
          },
          {
            "en": "Said plainly: these verses describe what they describe, the first hearers of the Qur'an in Makka and the peoples before them, and they license nothing against any living person or community. They name no one today as musrif and give no one a warrant to treat a neighbour as one of the destroyed. The finger they point turns back to the reader. The question put to those first hearers can be put to anyone who has heard the Reminder and turned aside from it, beginning with oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: মক্কায় কুরআনের প্রথম শ্রোতারা, আর তাদের আগের জাতিগুলো। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। আজ কাউকে এগুলো মুসরিফ বলে চিহ্নিত করে না। প্রতিবেশীকে ধ্বংসপ্রাপ্তদের একজন ভাবার অধিকারও কাউকে দেয় না। আঙুলটা বরং ফিরে আসে পাঠকের দিকেই। প্রথম শ্রোতাদের যে প্রশ্ন করা হয়েছিল, তা করা যায় যে কাউকে, যে উপদেশ শুনেছে অথচ পাশ কাটিয়ে গেছে। আর শুরুটা নিজেকে দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience That Keeps Calling",
          "bn": "যে ধৈর্য ডাকতেই থাকে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an takes a working rule from the first reading: We will not give up advising you through the Qur'an, however rebellious and disobedient you become. From this it concludes that whoever is engaged in calling others to Islam should carry the message to everybody, and must not abandon a person or a group simply because they are unbelievers, irreligious, sinners or transgressors. The caller's patience is modelled on the Reminder's own, which was not lifted when its first audience pushed it away.",
            "bn": "প্রথম ব্যাখ্যা থেকে মাআরিফুল কুরআন কাজের একটা নীতি বের করে। তোমরা যত অবাধ্য আর নাফরমান হও, কুরআন দিয়ে তোমাদের উপদেশ দেওয়া আমি ছাড়ব না। এখান থেকে তার সিদ্ধান্ত: যে মানুষকে ইসলামের দিকে ডাকে, সে সবার কাছে বার্তা পৌঁছাবে। কেউ কাফির, ধর্মবিমুখ, গুনাহগার বা সীমালঙ্ঘনকারী বলেই কোনো মানুষ বা দলকে সে ছেড়ে দেবে না। দাঈর ধৈর্যের নমুনা হলো উপদেশের নিজের ধৈর্য। প্রথম শ্রোতারা ঠেলে সরিয়ে দিলেও তা তুলে নেওয়া হয়নি।"
          },
          {
            "en": "For the reader the verse works in two directions. Turned outward, it asks for patience with those who are heedless now, and leaves no room for writing anyone off. Turned inward, it asks whether Allah's patience with me has been mistaken for His approval. The Reminder that kept coming to a mocking audience still comes, in every recitation heard. On at-Tabari's reading its delay is a warning; on Qatada's its persistence is mercy. Neither reading turns the time given into a promise of impunity.",
            "bn": "পাঠকের জন্য আয়াতটা দুই দিকে কাজ করে। বাইরের দিকে তাকালে এটা চায় আজকের গাফিল মানুষদের প্রতি ধৈর্য। কাউকে বাতিলের খাতায় ফেলে দেওয়ার সুযোগ এখানে নেই। নিজের দিকে তাকালে প্রশ্ন ওঠে: আমার প্রতি আল্লাহর ধৈর্যকে কি আমি তাঁর সন্তুষ্টি ভেবে ভুল করছি? যে উপদেশ ঠাট্টাকারী শ্রোতাদের কাছেও আসতে থেকেছে, তা আজও আসে, প্রতিটি তিলাওয়াতে। তাবারীর ব্যাখ্যায় দেরিটা সতর্কবাণী, কাতাদার ব্যাখ্যায় লেগে থাকাটা রহমত। কোনো ব্যাখ্যাতেই দেওয়া সময়টা শাস্তি থেকে রেহাইয়ের প্রতিশ্রুতি নয়।"
          }
        ]
      }
    ]
  },
  "43:7": {
    "sections": [
      {
        "h": {
          "en": "Not One Spared the Laughter",
          "bn": "হাসি থেকে রেহাই পাননি কেউ"
        },
        "p": [
          {
            "en": "Wa ma ya'tihim min nabiyyin illa kanu bihi yastahzi'un: and no prophet would come to them but they used to mock him. The verse completes a pair. Verse 43:6 has just said how many a prophet Allah sent among the former peoples; 43:7 says what met every one of them. The sentence denies and then excepts, ma and then illa, so the mockery is not presented as something that befell some prophets and spared others. As the verse states it, no prophet who came to them escaped it.",
            "bn": "ওয়া মা ইয়া'তীহিম মিন নাবিয়্যিন ইল্লা কানূ বিহী ইয়াসতাহযিঊন: তাদের কাছে এমন কোনো নবী আসেননি, যাঁকে নিয়ে তারা ঠাট্টা করেনি। আয়াতটি একটি জোড়ার দ্বিতীয় অংশ। ৪৩:৬ আয়াত সবে জানিয়েছে, আল্লাহ পূর্বের জাতিগুলোর মধ্যে কত নবী পাঠিয়েছিলেন। ৪৩:৭ জানায়, তাঁদের প্রত্যেকের সঙ্গে কী আচরণ করা হয়েছিল। বাক্যটি আগে অস্বীকার করে, তারপর ব্যতিক্রম টানে: মা, তারপর ইল্লা। ফলে ঠাট্টাকে এমনভাবে দেখানো হয়নি যে কোনো নবীর ভাগ্যে তা জুটেছে আর কেউ বেঁচে গেছেন। আয়াতের ভাষায়, যে নবীই তাদের কাছে এসেছেন, কেউ এর হাত থেকে রেহাই পাননি।"
          },
          {
            "en": "The commentators read the present-tense verb as a past that kept recurring. Al-Baghawi glosses ma ya'tihim as ma kana ya'tihim, there would not come to them; al-Qurtubi gives lam yakun ya'tihim. At-Tabari spells out who they were: there would not come to any generation of those generations, or any nation of those former nations, a prophet from Us calling them to guidance and the way of truth, except that those he came to mocked the prophet sent to them. Tanwir al-Miqbas likewise names them as these past nations.",
            "bn": "তাফসীরকারেরা বর্তমান কালের ক্রিয়াটিকে পড়েছেন অতীতের এমন ঘটনা হিসেবে, যা বারবার ঘটেছে। বাগাভী মা ইয়া'তীহিম-এর ব্যাখ্যা দেন মা কানা ইয়া'তীহিম দিয়ে, অর্থাৎ তাদের কাছে আসতেন না। কুরতুবী লেখেন লাম ইয়াকুন ইয়া'তীহিম। তাবারী খুলে বলেন তারা কারা। তাঁর ভাষায়: সেই যুগগুলোর কোনো যুগের কাছে, সেই পূর্বের জাতিগুলোর কোনো জাতির কাছে আমার পক্ষ থেকে এমন কোনো নবী আসেননি, যিনি তাদের হিদায়াত আর সত্যের পথে ডাকতেন, অথচ যাদের কাছে এসেছেন তারা তাঁকে নিয়ে ঠাট্টা করেনি। তানবীরুল মিকবাসও তাদের চিহ্নিত করে সেই অতীত জাতিগুলো বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ridicule as a Way of Refusing",
          "bn": "প্রত্যাখ্যানের এক কৌশল ঠাট্টা"
        },
        "p": [
          {
            "en": "Ibn Kathir's gloss is two verbs: yukadhdhibunahu wa yaskharuna bihi, they called him a liar and they ridiculed him. The abridged English renders it, they disbelieved him and mocked at him. In his reading the mockery does not stand alone. It travels with denial, so the laughter was not an aside to the argument over the message but one of the ways the message was turned down. The prophet was first declared false, and then made into something to be laughed at, which saved his hearers the trouble of weighing what he said.",
            "bn": "ইবন কাসীরের ব্যাখ্যা দুটি ক্রিয়ায়: ইউকায্যিবূনাহু ওয়া ইয়াসখারূনা বিহী, তারা তাঁকে মিথ্যাবাদী বলত আর তাঁকে নিয়ে উপহাস করত। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: তারা তাঁকে অবিশ্বাস করত আর ঠাট্টা করত। তাঁর পাঠে ঠাট্টা একা আসে না, আসে অস্বীকারের সঙ্গী হয়ে। তাই বার্তা নিয়ে যে বিতর্ক, হাসিটা তার পাশের কোনো তুচ্ছ ব্যাপার ছিল না। বার্তাটি প্রত্যাখ্যান করার এটাও ছিল একটা উপায়। নবীকে আগে মিথ্যাবাদী সাব্যস্ত করা হতো, তারপর বানানো হতো হাসির পাত্র। এতে শ্রোতাদের আর তাঁর কথা ওজন করে দেখার ঝামেলা থাকত না।"
          },
          {
            "en": "As-Sa'di names the roots of the laughter in one short phrase: jahdan lima ja'a bihi wa takabburan 'ala al-haqq, out of denial of what he brought and arrogance towards the truth. The two are different. Denial concerns the message: they would not accept that it was true. Arrogance concerns the hearer: he holds himself too high to be told. As-Sa'di places both beneath the mockery, which makes the ridicule a symptom rather than a cause. The joke was the visible part of a refusal that had already been made inside.",
            "bn": "সা'দী ছোট্ট একটি বাক্যাংশে ঠাট্টার শিকড় দেখিয়ে দেন: জাহদান লিমা জাআ বিহী ওয়া তাকাব্বুরান আলাল হাক্ক। অর্থাৎ তিনি যা এনেছিলেন তা অস্বীকার করে, আর সত্যের সামনে অহংকার দেখিয়ে। দুটি আলাদা জিনিস। অস্বীকারের সম্পর্ক বার্তার সঙ্গে: তারা মানতে চায়নি যে কথাটা সত্য। অহংকারের সম্পর্ক শ্রোতার নিজের সঙ্গে: সে নিজেকে এত উঁচুতে রাখে যে কারও কাছে উপদেশ শোনা তার মানায় না। সা'দী দুটোকেই রাখেন ঠাট্টার নিচে। ফলে বিদ্রূপ এখানে রোগের কারণ নয়, রোগের লক্ষণ। ভেতরে প্রত্যাখ্যান আগেই ঘটে গিয়েছিল, ঠাট্টা ছিল তার বাইরের চেহারা।"
          },
          {
            "en": "Al-Muyassar, which explains 43:6 to 43:8 as one passage, lists mockery among the grounds of what followed. The former peoples were destroyed, it says, because of their disbelief, their transgression and their mocking of their prophets. Mockery stands in that list beside disbelief, not beneath it as a lesser fault. The commentary does not treat the laughter as harmless noise around the real offence. In its reading, the ridicule of a prophet was itself part of the record those peoples carried to their end.",
            "bn": "মুয়াসসার ৪৩:৬ থেকে ৪৩:৮ পর্যন্ত আয়াতগুলোকে একটি অংশ হিসেবে ব্যাখ্যা করে, আর পরিণতির কারণগুলোর মধ্যে ঠাট্টাকেও গোনে। তার কথা, পূর্বের জাতিগুলো ধ্বংস হয়েছিল তাদের কুফর, তাদের সীমালঙ্ঘন আর তাদের নবীদের নিয়ে ঠাট্টার কারণে। এই তালিকায় ঠাট্টা দাঁড়িয়ে আছে কুফরের পাশে, তার নিচে ছোট কোনো দোষ হিসেবে নয়। আসল অপরাধের চারপাশে নিরীহ কোলাহল বলে হাসিটাকে এ তাফসীর উড়িয়ে দেয় না। তার পাঠে নবীকে নিয়ে বিদ্রূপও ছিল সেই আমলনামার অংশ, যা নিয়ে ওই জাতিগুলো তাদের শেষ পরিণতিতে পৌঁছেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort for the Mocked Prophet",
          "bn": "বিদ্রূপের শিকার নবীর সান্ত্বনা"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as addressed to the Prophet ﷺ himself. The former peoples mocked their prophets, he says, just as your people mock you, O Muhammad. Then he draws the consequence in Allah's voice: so let what your people do to you not weigh heavily on you, and let it not distress you. In this reading the verse is spoken to one man in the middle of being ridiculed, and its first purpose is to lighten what he was carrying, not to report history for its own sake.",
            "bn": "তাবারী আয়াতটিকে পড়েন নবী ﷺ-কে সরাসরি সম্বোধন হিসেবে। তাঁর ব্যাখ্যায়, পূর্বের জাতিগুলো তাদের নবীদের নিয়ে ঠাট্টা করত, যেমন হে মুহাম্মাদ, আপনার জাতি আপনাকে নিয়ে ঠাট্টা করছে। তারপর তিনি আল্লাহর জবানিতে সিদ্ধান্ত টানেন: তাই আপনার জাতি আপনার সঙ্গে যা করছে, তা যেন আপনার কাছে ভারী হয়ে না ওঠে, আপনাকে কষ্টে না ফেলে। এ পাঠে আয়াতটি বলা হচ্ছে এমন একজনকে, যিনি ঠিক তখনই বিদ্রূপের মধ্যে আছেন। এর প্রথম উদ্দেশ্য ইতিহাস শোনানো নয়, তাঁর বোঝা হালকা করা।"
          },
          {
            "en": "On this point the commentaries fetched for the verse speak with one voice. Al-Qurtubi: yu'azzi nabiyyahu Muhammadan ﷺ wa yusallihi, He consoles His Prophet Muhammad and comforts him. Al-Baghawi has the first verb, yu'azzi. Al-Muyassar closes its explanation of the passage with wa fi hadha tasliya lil-nabi ﷺ, and in this is comfort for the Prophet. Al-Jalalayn says the statement is intended to comfort the Prophet. The abridged English Ibn Kathir heads the passage as consolation to the Prophet for the disbelief of Quraysh. No commentator consulted reads it otherwise.",
            "bn": "এ বিষয়ে আয়াতটির জন্য যেসব তাফসীর দেখা হয়েছে, সবাই একই কথা বলে। কুরতুবী লেখেন: ইউআয্যী নাবিয়্যাহু মুহাম্মাদান ﷺ ওয়া ইউসাল্লীহি, তিনি তাঁর নবী মুহাম্মাদ ﷺ-কে সান্ত্বনা দিচ্ছেন, প্রবোধ দিচ্ছেন। বাগাভী এনেছেন প্রথম ক্রিয়াটি, ইউআয্যী। মুয়াসসার এ অংশের ব্যাখ্যা শেষ করে এই বলে: ওয়া ফী হাযা তাসলিয়াতুন লিন-নাবিয়্যি ﷺ, এতে নবীর জন্য সান্ত্বনা আছে। জালালাইনও বলে, কথাটির উদ্দেশ্য নবীকে সান্ত্বনা দেওয়া। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের শিরোনাম দেয় কুরাইশের কুফরের মুখে নবীর জন্য সান্ত্বনা। যত তাফসীর দেখা হয়েছে, কেউ অন্যভাবে পড়েনি।"
          },
          {
            "en": "Notice a phrase that is not in the verse but appears in almost every gloss: kastihza'i qawmika bika, like your people's mocking of you. Al-Qurtubi, al-Baghawi and al-Muyassar all supply it, and at-Tabari has it too, adding ya Muhammad. The verse speaks only of the peoples of old; the commentators complete the comparison it leaves implied. Ibn Kathir adds that Allah, in these verses, commands His Prophet to bear it with patience. The comfort offered is not that the mockery would stop, but that it was not new.",
            "bn": "একটা বাক্যাংশ খেয়াল করার মতো। আয়াতে সেটি নেই, অথচ প্রায় প্রতিটি ব্যাখ্যায় আছে: কাসতিহযাই কাওমিকা বিকা, যেমন আপনার জাতি আপনাকে নিয়ে ঠাট্টা করছে। কুরতুবী, বাগাভী আর মুয়াসসার তিনজনই কথাটা জুড়ে দেন, তাবারীও কথাটা আনেন, সঙ্গে যোগ করেন ইয়া মুহাম্মাদ। আয়াত কথা বলে শুধু পূর্বের জাতিগুলোর বিষয়ে। যে তুলনা সেখানে না বলে রাখা আছে, তাফসীরকারেরা তা পূর্ণ করে দেন। ইবন কাসীর যোগ করেন, এ আয়াতগুলোতে আল্লাহ তাঁর নবীকে ধৈর্য ধরার আদেশও দিচ্ছেন। সান্ত্বনাটা এই নয় যে ঠাট্টা থেমে যাবে। সান্ত্বনা হলো, এ ঠাট্টা নতুন কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Path Their Forebears Laid",
          "bn": "পূর্বপুরুষদের বানানো পথ"
        },
        "p": [
          {
            "en": "At-Tabari gives the reason the Prophet ﷺ need not be distressed, and it is a reason about the mockers rather than about him. In their mockery of you, he says, they have only followed the path of their forebears, maslak aslafihim, and the method of their leaders who went before, minhaj a'immatihim al-madin, from among those who disbelieved in Allah. The ridicule in Makka was not an original response to a new message. It was an inherited manner, learned long before the Qur'an was recited to them.",
            "bn": "নবী ﷺ-এর কষ্ট না পাওয়ার কারণও তাবারী বলে দেন, আর কারণটা তাঁকে নিয়ে নয়, ঠাট্টাকারীদের নিয়ে। তাঁর কথা, আপনাকে নিয়ে ঠাট্টা করতে গিয়ে তারা কেবল তাদের পূর্বসূরিদের পথ ধরেছে, মাসলাকা আসলাফিহিম। ধরেছে আল্লাহর সঙ্গে কুফরকারী তাদের আগের নেতাদের রীতি, মিনহাজা আইম্মাতিহিমুল মাদীন। মক্কার বিদ্রূপ নতুন বার্তার জবাবে নতুন কোনো প্রতিক্রিয়া ছিল না। এ ছিল উত্তরাধিকারে পাওয়া এক অভ্যাস, কুরআন তাদের সামনে তিলাওয়াত হওয়ার বহু আগেই যা শেখা হয়ে গিয়েছিল।"
          },
          {
            "en": "The thought has weight in this surah. A little further on, the Qur'an reports the reply that we found our fathers upon a religion and are guided in their footsteps (43:22), and the same reply given to warner after warner before him (43:23 and 43:24). The articles on those verses take up inherited practice at length. Here at-Tabari applies the same idea to the manner of refusal itself. Not only the beliefs were passed down, but the scorn with which a prophet was met, so that each generation of mockers had already been taught how to laugh.",
            "bn": "এ সূরায় ভাবনাটির ওজন আছে। একটু পরেই কুরআন তাদের জবাব উদ্ধৃত করে: আমরা আমাদের বাপদাদাদের এক ধর্মের উপর পেয়েছি, আর তাদের পদচিহ্ন ধরেই আমরা পথ পেয়েছি (৪৩:২২)। তাঁর আগে একের পর এক সতর্ককারীকেও একই জবাব শুনতে হয়েছে (৪৩:২৩ ও ৪৩:২৪)। উত্তরাধিকারের রীতি নিয়ে ওই আয়াতগুলোর প্রবন্ধে বিস্তারিত আলোচনা আছে। তাবারী এখানে একই ভাবনা প্রয়োগ করেন প্রত্যাখ্যানের ধরনের উপর। শুধু বিশ্বাসই উত্তরাধিকারে আসেনি, নবীকে যে তাচ্ছিল্যে বরণ করা হতো তাও এসেছে। ফলে ঠাট্টাকারীদের প্রতিটি প্রজন্ম কীভাবে হাসতে হয়, তা আগেই শিখে এসেছিল।"
          },
          {
            "en": "The same sentence returns elsewhere in the Qur'an almost word for word. In 15:11, no messenger would come to them except that they ridiculed him; in 36:30, after the cry how regretful for the servants, there did not come to them any messenger except that they used to ridicule him. Those two verses say rasul, messenger. Here the word is nabiyy, prophet, the same word 43:6 has just used. The recurrence is noted here only as a pointer; each of those verses has its own setting and its own commentary.",
            "bn": "একই বাক্য কুরআনের অন্য জায়গায় প্রায় হুবহু ফিরে আসে। ১৫:১১ আয়াতে: তাদের কাছে এমন কোনো রাসূল আসেননি, যাঁকে নিয়ে তারা ঠাট্টা করেনি। ৩৬:৩০ আয়াতে, বান্দাদের জন্য আফসোস, এই আর্তির পর: তাদের কাছে এমন কোনো রাসূলই আসেননি, যাঁকে তারা বিদ্রূপ করত না। ওই দুই আয়াতে শব্দটি রাসূল। এখানে শব্দটি নবী, ঠিক যে শব্দ ৪৩:৬ আয়াত সবে ব্যবহার করেছে। এখানে এই পুনরাবৃত্তির কথা শুধু ইঙ্গিত হিসেবে বলা হলো। ওই আয়াতগুলোর প্রত্যেকটির নিজস্ব প্রেক্ষাপট আর নিজস্ব তাফসীর আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mocked, and Still They Came",
          "bn": "বিদ্রূপের পরেও নবীরা এসেছেন"
        },
        "p": [
          {
            "en": "The verse also answers the question just before it. Verse 43:5 asked whether the Reminder would be turned away from a people because they were excessive. History, in 43:6 and 43:7, replies: prophets kept being sent, though each of them was mocked. Maududi, in Tafhim al-Qur'an, commenting on 43:5 to 43:8 together, puts it directly. If such absurdity and senselessness had barred the sending of a Prophet or a Book, he writes, no Prophet would ever have come to any nation nor a Book been sent to it.",
            "bn": "আয়াতটি ঠিক আগের প্রশ্নেরও জবাব দেয়। ৪৩:৫ আয়াত জানতে চেয়েছিল, কোনো জাতি সীমালঙ্ঘনকারী বলে কি তাদের কাছ থেকে উপদেশবাণী সরিয়ে নেওয়া হবে? ৪৩:৬ আর ৪৩:৭ আয়াতে ইতিহাস জবাব দেয়: নবী পাঠানো থামেনি, যদিও প্রত্যেককেই ঠাট্টার শিকার হতে হয়েছে। মওদূদী তাফহীমুল কুরআনে ৪৩:৫ থেকে ৪৩:৮ পর্যন্ত আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে কথাটা সোজাসুজি বলেন। তিনি লেখেন, এমন অর্থহীন আর নির্বোধ আচরণ যদি নবী বা কিতাব পাঠানোর পথে বাধা হতো, তবে কোনো জাতির কাছে কখনো কোনো নবী আসতেন না, কোনো কিতাবও পাঠানো হতো না।"
          },
          {
            "en": "Maududi continues that the senselessness of some people could not mean that all mankind be deprived of the guidance of prophethood and the Book. Its result, he says, was that those who, drunk with the pride of power, did not desist from mocking the Prophets, were ultimately destroyed. That is the matter of the next verse, 43:8, where Allah destroyed those mightier in power than these. Ibn Kathir reads these as mightier than those who disbelieve in you, O Muhammad, and pairs the verse with 40:82.",
            "bn": "মওদূদী আরও বলেন, কিছু মানুষের নির্বুদ্ধিতার ফল এই হতে পারে না যে গোটা মানবজাতি নবুওয়াত আর কিতাবের হিদায়াত থেকে বঞ্চিত হবে। বরং ফল হয়েছে এই: ক্ষমতার অহংকারে মত্ত হয়ে যারা নবীদের নিয়ে ঠাট্টা থেকে বিরত হয়নি, শেষ পর্যন্ত তারা ধ্বংস হয়েছে। এটাই পরের আয়াত ৪৩:৮-এর বিষয়, যেখানে আল্লাহ বলেন, তিনি এদের চেয়ে বেশি শক্তিধরদেরও ধ্বংস করেছেন। ইবন কাসীর এর অর্থ করেন: হে মুহাম্মাদ, যারা আপনাকে অস্বীকার করছে তাদের চেয়েও বেশি শক্তিশালী। আর এর সঙ্গে তিনি ৪০:৮২ আয়াত মিলিয়ে দেখান।"
          },
          {
            "en": "The commentary Kashf al-Asrar reads 43:6 and 43:7 in its own allusive way. It calls the pairing a marvellous business: whenever there is talk of friends, Allah joins to it the story of the estranged, and beside gentleness He places severity. For every friend, it says, He creates a thousand enemies, and for everyone sincerely truthful, a hundred thousand heretics. That is the commentator's own image, offered as a reflection, and it is read here as such: those who carry the truth are never left without opposition.",
            "bn": "কাশফুল আসরার নামের তাফসীর ৪৩:৬ আর ৪৩:৭ আয়াতকে পড়ে তার নিজস্ব ইশারার ভঙ্গিতে। জোড়াটিকে সে বলে এক বিস্ময়কর ব্যাপার। যেখানেই বন্ধুদের কথা ওঠে, আল্লাহ তার সঙ্গে জুড়ে দেন দূরে সরে যাওয়াদের কাহিনি, আর কোমলতার পাশে রাখেন কঠোরতা। তার ভাষায়, প্রত্যেক বন্ধুর জন্য তিনি সৃষ্টি করেন হাজার শত্রু, আর প্রত্যেক খাঁটি সত্যবাদীর বিপরীতে এক লাখ বিপথগামী। এ ছবি তাফসীরকারের নিজস্ব, চিন্তার খোরাক হিসেবে দেওয়া, আর এখানে সেভাবেই পড়া হলো: সত্য যাঁরা বয়ে নেন, তাঁরা কখনো বিরোধিতা ছাড়া থাকেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report, and No Licence",
          "bn": "হাদীস বা উপলক্ষ নেই, ছাড়পত্রও নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation for it. Its setting is its place in the passage: a Makkan surah, a run of verses on the Qur'an and its rejection, and a Prophet ﷺ being mocked by his own people, as the commentators describe. Nothing more specific is claimed here about when or why it came down, because no source consulted says more, and the verse does not need an incident to be understood.",
            "bn": "আয়াতটির জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনোটিই এর নাযিলের কোনো উপলক্ষও বলেনি। এর প্রেক্ষাপট তার অবস্থানেই। একটি মাক্কী সূরা, কুরআন আর তার প্রত্যাখ্যান নিয়ে পরপর কয়েকটি আয়াত, আর তাফসীরকারদের বর্ণনায় এমন এক নবী ﷺ, যাঁকে তাঁর নিজের জাতি ঠাট্টা করছে। কবে বা কেন আয়াতটি নাযিল হয়েছিল, সে বিষয়ে এখানে এর বেশি কিছু দাবি করা হচ্ছে না। কারণ দেখা কোনো সূত্র এর বেশি বলে না, আর আয়াতটি বুঝতে কোনো নির্দিষ্ট ঘটনার দরকারও নেই।"
          },
          {
            "en": "This must be said plainly. The verse describes the peoples of old who mocked their prophets, and, as the commentators read it, the first hearers of the Qur'an in Makka who did the same. It licenses nothing against any present-day person, people or community. It names no one living as the heir of the mockers, and it gives no one a warrant to treat a neighbour, a rival or another nation as a people marked for destruction. Whoever uses it that way has turned a consolation into an accusation.",
            "bn": "কথাটা পরিষ্কার করে বলা দরকার। আয়াতটি বর্ণনা দেয় অতীতের সেই জাতিগুলোর, যারা তাদের নবীদের নিয়ে ঠাট্টা করেছিল। তাফসীরকারদের পাঠ অনুযায়ী এর মধ্যে আছে মক্কায় কুরআনের প্রথম শ্রোতারাও, যারা একই কাজ করেছিল। আজকের কোনো মানুষ, কোনো জাতি বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের কোনো জীবিত মানুষকে সে ঠাট্টাকারীদের উত্তরসূরি বলে না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা অন্য কোনো জাতিকে ধ্বংসের জন্য চিহ্নিত লোক ভাবার অধিকারও কাউকে দেয় না। যে এভাবে আয়াতটি ব্যবহার করে, সে সান্ত্বনাকে বানিয়ে ফেলে অভিযোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Laughter Comes Your Way",
          "bn": "হাসি যখন আপনার দিকে আসে"
        },
        "p": [
          {
            "en": "The consolation was given to the Prophet ﷺ, but the experience it answers is not rare. Anyone who calls others to good, or simply keeps a practice that those around him find strange, may meet a smirk before he meets an argument. Ma'arif al-Qur'an, explaining 43:5 within the same group of verses, draws a working rule: whoever invites others to the truth must not give up on a person or a group because they are unbelievers, irreligious, sinners or transgressors. Laughter is among the easiest things to give up over, and the passage refuses that.",
            "bn": "সান্ত্বনাটা দেওয়া হয়েছিল নবী ﷺ-কে, কিন্তু যে অভিজ্ঞতার জবাবে তা দেওয়া, তা বিরল নয়। যে মানুষ অন্যকে ভালোর দিকে ডাকে, কিংবা শুধু এমন কোনো আমল ধরে রাখে যা চারপাশের লোকের কাছে অদ্ভুত লাগে, যুক্তির আগে তার সামনে আসে বাঁকা হাসি। মাআরিফুল কুরআন একই আয়াতগুচ্ছের মধ্যে ৪৩:৫ আয়াতের ব্যাখ্যায় একটা কাজের নিয়ম টানে: যে মানুষকে সত্যের দিকে ডাকে, কেউ অবিশ্বাসী, দ্বীনবিমুখ, গুনাহগার বা সীমালঙ্ঘনকারী বলে কোনো মানুষ বা দলকে ছেড়ে দেওয়া তার উচিত নয়। হাসির মুখে হাল ছেড়ে দেওয়া সবচেয়ে সহজ, আর এ অংশ ঠিক সেটাই নাকচ করে।"
          },
          {
            "en": "The verse also asks to be read from the other side. As-Sa'di found denial and arrogance beneath the mockery of the former peoples, and the same pair can sit beneath much smaller jokes. A reminder that comes at an awkward moment, an admonition from someone we think beneath us, a verse that touches a habit we mean to keep: each can be met with a laugh that spares us from answering it. The honest question is whether my humour ever does the work of refusal.",
            "bn": "আয়াতটি উল্টো দিক থেকেও পড়ার দাবি রাখে। পূর্বের জাতিগুলোর ঠাট্টার নিচে সা'দী খুঁজে পেয়েছিলেন অস্বীকার আর অহংকার। এই জোড়া অনেক ছোট ঠাট্টার নিচেও লুকিয়ে থাকতে পারে। অসময়ে আসা কোনো উপদেশ, এমন কারও নসিহত যাকে আমরা নিজের চেয়ে ছোট ভাবি, কিংবা এমন কোনো আয়াত যা আমাদের ছাড়তে না চাওয়া কোনো অভ্যাসে হাত দেয়। এর প্রত্যেকটিকেই এক টুকরো হাসি দিয়ে বিদায় করা যায়, তাতে আর জবাব দিতে হয় না। সৎ প্রশ্নটা তাই এই: আমার রসিকতা কি কখনো প্রত্যাখ্যানের কাজটা করে দেয়?"
          },
          {
            "en": "Nothing in the verse promises that the ridicule will stop. What it offers, on the commentators' reading, is company and perspective: the mockery is old, it was aimed at better people than us, and it did not stop the message. The abridged English Ibn Kathir says that Allah, with this consolation, commands His Prophet to be patient. For whoever is mocked, that patience is the way forward. For whoever is tempted to mock, the verse is a mirror held up before the laugh comes.",
            "bn": "আয়াতের কোথাও প্রতিশ্রুতি নেই যে বিদ্রূপ থেমে যাবে। তাফসীরকারদের পাঠে আয়াতটি দেয় সঙ্গ আর দৃষ্টিভঙ্গি। এ ঠাট্টা পুরোনো, এর নিশানা ছিলেন আমাদের চেয়ে অনেক উত্তম মানুষেরা, আর তা বার্তাকে থামাতে পারেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এই সান্ত্বনার সঙ্গে আল্লাহ তাঁর নবীকে ধৈর্য ধরার আদেশ দেন। যাকে নিয়ে ঠাট্টা হচ্ছে, তার জন্য সেই ধৈর্যই সামনে এগোনোর পথ। আর যার ঠাট্টা করার ইচ্ছে জাগছে, তার জন্য আয়াতটি এক আয়না, হাসি মুখে আসার আগেই যা সামনে ধরা।"
          }
        ]
      }
    ]
  },
  "43:9": {
    "sections": [
      {
        "h": {
          "en": "Asked After the Ruins",
          "bn": "ধ্বংসের কথার পরেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa-la'in sa'altahum man khalaqa s-samawati wa-l-ard: and if you asked them who created the heavens and the earth. The verse comes straight after a short run of history. In 43:6 and 43:7 Allah recalls how many prophets He sent among the earlier peoples, and that every prophet who came to them was mocked. Then 43:8 closes the account: We destroyed those stronger than these in might, and the example of the earlier peoples has gone before. The verse in hand follows at once, and the subject moves from the ruin of nations to the making of the sky and the ground.",
            "bn": "ওয়া লাইন সাআলতাহুম মান খালাকাস সামাওয়াতি ওয়াল আরদ: আর আপনি যদি তাদের জিজ্ঞেস করেন, আকাশমণ্ডলী ও পৃথিবী কে সৃষ্টি করেছে। আয়াতটি এসেছে ইতিহাসের ছোট্ট এক পর্বের ঠিক পরে। ৪৩:৬ ও ৪৩:৭ আয়াতে আল্লাহ মনে করিয়ে দেন, আগের জাতিগুলোর কাছে তিনি কত নবী পাঠিয়েছেন, আর যে নবীই তাদের কাছে এসেছেন, তাঁকেই তারা ঠাট্টা করেছে। তারপর ৪৩:৮ হিসাবটা শেষ করে: এদের চেয়ে বেশি শক্তিধরদেরও আমি ধ্বংস করেছি, আর আগের জাতিগুলোর দৃষ্টান্ত গত হয়ে গেছে। এরপরই আমাদের আয়াত। জাতিগুলোর ধ্বংসাবশেষ থেকে কথা সরে আসে আকাশ আর মাটির সৃষ্টিতে।"
          },
          {
            "en": "The sentence is built as a condition whose answer is already fixed. La'in, and if, sets out the question as something the Prophet ﷺ might ask; la-yaqulunna, they will surely say, gives the reply before anyone has asked. Allah tells His Messenger in advance what the deniers will answer, and the answer turns out to be true. Of the verse's ten Arabic words, six set out the question and four give the reply, and three of those four are the deniers' own words: khalaqahunna al-'Aziz al-'Alim, the Almighty, the All-Knowing created them.",
            "bn": "বাক্যটা শর্তের ছাঁচে গড়া, আর তার উত্তর আগে থেকেই ঠিক করা। লাইন, অর্থাৎ 'আর যদি', প্রশ্নটাকে এমনভাবে রাখে যেন নবী ﷺ তা করতে পারেন। লাইয়াকূলুন্না, 'তারা অবশ্যই বলবে', কেউ জিজ্ঞেস করার আগেই উত্তরটা জানিয়ে দেয়। অস্বীকারকারীরা কী জবাব দেবে, আল্লাহ তা আগেভাগেই তাঁর রাসূলকে বলে দিচ্ছেন, আর জবাবটা সত্যও বটে। আয়াতের ১০টি আরবি শব্দের ৬টিতে প্রশ্ন, ৪টিতে উত্তর। সেই ৪টির ৩টি অস্বীকারকারীদের নিজেদের মুখের কথা: খালাকাহুন্নাল আযীযুল আলীম, মহাপরাক্রমশালী, সর্বজ্ঞ সত্তা এগুলো সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Put to Your Own People",
          "bn": "নিজের কওমের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "Who are the people asked? At-Tabari reads the verse as Allah saying: if you ask, O Muhammad, these mushrikun of your people. The mushrikun are those who associate partners with Allah. The Muyassar has the same words, with O Messenger in place of the name. Al-Baghawi says only: your people. Al-Qurtubi glosses the pronoun with a single word, the mushrikun. Ibn Kathir describes them by what they did: these who associate others with Allah and worship others along with Him. As-Sa'di opens by saying that Allah is giving news about the mushrikun. Three of them, at-Tabari, the Muyassar and al-Baghawi, name them outright as the Prophet's ﷺ own people.",
            "bn": "প্রশ্নটা কাদের করা হচ্ছে? তাবারীর পাঠে আল্লাহ বলছেন: হে মুহাম্মাদ, আপনার কওমের এই মুশরিকদের আপনি যদি জিজ্ঞেস করেন। মুশরিক মানে যারা আল্লাহর সঙ্গে শরিক করে। মুয়াসসারেও হুবহু এ কথা, শুধু নামের জায়গায় আছে 'হে রাসূল'। বাগাভী বলেন কেবল: আপনার কওম। কুরতুবী সর্বনামটার ব্যাখ্যা সেরে দেন এক শব্দে: মুশরিকরা। ইবন কাসীর তাদের চেনান তাদের কাজ দিয়ে: যারা আল্লাহর সঙ্গে শরিক করে আর তাঁর সঙ্গে অন্যের ইবাদত করে। সা'দী শুরুই করেন এই বলে যে আল্লাহ মুশরিকদের সম্পর্কে খবর দিচ্ছেন। তাবারী, মুয়াসসার আর বাগাভী, এই তিনজন স্পষ্ট করেই বলেন, এরা নবী ﷺ-এর নিজের কওম।"
          },
          {
            "en": "At-Tabari also fills out the question as he restates it: who created the seven heavens and the earths, fa-ahdathahunna wa-ansha'ahunna, and brought them into being and originated them? His two added verbs spell out what khalaqa means in this question: bringing into existence what was not there before. The Muyassar stays with the verse's own words, the heavens and the earth. Al-Qurtubi uses a similar pair when he states what the deniers conceded: al-khalq wa-l-ijad, creating and bringing into being. On every reading here, the question is about origin: who made the heavens and the earth exist at all.",
            "bn": "প্রশ্নটা নিজের ভাষায় বলতে গিয়ে তাবারী তাতে আরও কিছু জুড়ে দেন: সাতটি আসমান আর জমিনগুলো কে সৃষ্টি করেছেন, ফাআহদাসাহুন্না ওয়া আনশাআহুন্না, অর্থাৎ অস্তিত্বে এনেছেন আর গড়ে তুলেছেন? বাড়তি দুটি ক্রিয়া দিয়ে তিনি বুঝিয়ে দেন, এ প্রশ্নে খালাকা মানে আগে যা ছিল না, তাকে অস্তিত্বে আনা। মুয়াসসার আয়াতের নিজের শব্দেই থাকে: আকাশমণ্ডলী ও পৃথিবী। অস্বীকারকারীরা কী মেনে নিয়েছিল, তা বলতে গিয়ে কুরতুবীও প্রায় একই রকম জোড়া ব্যবহার করেন: আল-খালক ওয়াল ঈজাদ, সৃষ্টি করা আর অস্তিত্বে আনা। যে পাঠই ধরুন, প্রশ্নটা উৎস নিয়ে: আকাশ আর পৃথিবীকে আদৌ অস্তিত্বে আনল কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names in Their Mouths",
          "bn": "তাদের মুখে দুটি নাম"
        },
        "p": [
          {
            "en": "Their reply, as the verse gives it, does not dodge the question. The question asked man khalaqa, who created, and the reply opens with the same verb, khalaqahunna, created them, before it names the Creator. The pronoun -hunna, them, takes in the heavens and the earth together. Then the Creator is named, not by a bare name but by two of His names, al-'Aziz and al-'Alim. In the verse as worded, the deniers themselves call the Maker of the heavens and the earth mighty, and call Him knowing.",
            "bn": "আয়াত যেভাবে তাদের জবাব তুলে ধরে, তাতে তারা প্রশ্ন এড়িয়ে যায় না। প্রশ্ন ছিল মান খালাকা, কে সৃষ্টি করেছে। জবাবও শুরু হয় সেই একই ক্রিয়া দিয়ে, খালাকাহুন্না, এগুলো সৃষ্টি করেছেন, তারপর আসে স্রষ্টার উল্লেখ। শেষের -হুন্না সর্বনামটি আকাশমণ্ডলী আর পৃথিবীকে একসঙ্গে ধরে রাখে। এরপর স্রষ্টার পরিচয়, তবে খালি নামে নয়, তাঁর দুটি নামে: আল-আযীয ও আল-আলীম। আয়াতের ভাষায়, আকাশ ও পৃথিবীর স্রষ্টাকে অস্বীকারকারীরা নিজেরাই বলছে পরাক্রমশালী, বলছে সর্বজ্ঞ।"
          },
          {
            "en": "The commentators read the two names as a plain admission about Allah. Ibn Kathir says the meaning is that they will surely confess that the Creator of all that is Allah, alone, with no partner. As-Sa'di puts it into their mouths directly: they will surely say, Allah alone, with no partner; he then explains the two names that follow. Al-Baghawi writes that they acknowledged Allah as its Creator, and acknowledged His might and His knowledge. So the reply concedes more than a bare name. It concedes a Creator who has might and who knows.",
            "bn": "তাফসীরকারেরা দুটি নামকে আল্লাহ সম্পর্কে সোজাসাপটা স্বীকারোক্তি হিসেবেই পড়েন। ইবন কাসীর বলেন, এর অর্থ হলো তারা অবশ্যই স্বীকার করবে যে এসবের স্রষ্টা আল্লাহ, তিনি একা, তাঁর কোনো শরিক নেই। সা'দী কথাটা সরাসরি তাদের মুখেই বসিয়ে দেন: তারা অবশ্যই বলবে, আল্লাহ, একা, তাঁর কোনো শরিক নেই। তারপর তিনি পরের নাম দুটির ব্যাখ্যা দেন। বাগাভী লেখেন, তারা মেনে নিয়েছিল যে আল্লাহই এর স্রষ্টা, মেনে নিয়েছিল তাঁর পরাক্রম আর তাঁর জ্ঞানও। তাহলে জবাবটা শুধু একটা নাম উচ্চারণের চেয়ে বেশি কিছু মেনে নেয়। মেনে নেয় এমন স্রষ্টাকে, যাঁর পরাক্রম আছে, যিনি জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Might Every Creature Yields To",
          "bn": "যে শক্তির কাছে সব নত"
        },
        "p": [
          {
            "en": "What does al-'Aziz mean on their lips? At-Tabari glosses it as mighty fi sultanihi wa-ntiqamihi min a'da'ihi, in His dominion and in His vengeance on His enemies. The Muyassar keeps the first half, mighty in His dominion, and leaves the vengeance out. As-Sa'di explains the name by what it means for everything else: al-'Aziz alladhi danat li-'izzatihi jami'u l-makhluqat, the Almighty, to whose might all created things have yielded. Three glosses, then, each stressing something a little different: rule, retribution, and the submission of the whole creation.",
            "bn": "তাদের মুখে আল-আযীয শব্দের মানে কী? তাবারী এর ব্যাখ্যা দেন এভাবে: ফী সুলতানিহী ওয়ানতিকামিহী মিন আ'দাইহী, নিজের রাজত্বে আর শত্রুদের উপর প্রতিশোধ নেওয়ায় তিনি পরাক্রমশালী। মুয়াসসার প্রথম অংশটুকু রাখে, রাজত্বে পরাক্রমশালী, আর প্রতিশোধের কথা বাদ দেয়। সা'দী নামটা বোঝান বাকি সবকিছুর কাছে তার অর্থ দিয়ে: আল-আযীযুল্লাযী দানাত লিইযযাতিহী জামীউল মাখলূকাত, তিনি সেই মহাপরাক্রমশালী, যাঁর পরাক্রমের সামনে সব সৃষ্টি নত হয়েছে। তাহলে ব্যাখ্যা তিনটি, প্রত্যেকটির জোর একটু আলাদা জায়গায়: রাজত্বে, প্রতিশোধে, আর গোটা সৃষ্টির আনুগত্যে।"
          },
          {
            "en": "Notice where at-Tabari places this gloss. His paraphrase runs on without a break: they will surely say, He created them, the Almighty in His dominion and in His vengeance on His enemies, the All-Knowing of them and of what is in them. The explanation sits inside the reply he reports, as his reading of the names they used. He draws no lesson from that placement, and none is drawn here on his behalf. Al-Baghawi, for his part, sums up this half of their answer as an acknowledgement of Allah's 'izz, His might.",
            "bn": "তাবারী ব্যাখ্যাটা কোথায় বসিয়েছেন, সেটা লক্ষ করার মতো। তাঁর বিবরণ এক টানে চলে: তারা অবশ্যই বলবে, এগুলো সৃষ্টি করেছেন সেই পরাক্রমশালী, যিনি নিজের রাজত্বে আর শত্রুদের উপর প্রতিশোধে প্রবল, সেই সর্বজ্ঞ, যিনি এগুলো আর এগুলোর ভেতরের সবকিছু জানেন। মানে ব্যাখ্যাটা তাঁর উদ্ধৃত জবাবের ভেতরেই বসে আছে, তাদের ব্যবহার করা নামগুলোর তাঁর নিজের পাঠ হিসেবে। এ বিন্যাস থেকে তিনি কোনো শিক্ষা বের করেননি, তাঁর হয়ে এখানেও কোনো শিক্ষা বের করা হচ্ছে না। বাগাভী অবশ্য জবাবের এ অংশটুকু গুটিয়ে আনেন এভাবে: তারা আল্লাহর ইযযত, অর্থাৎ পরাক্রম মেনে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Outward, Inward, First and Last",
          "bn": "প্রকাশ্য, গোপন, শুরু ও শেষ"
        },
        "p": [
          {
            "en": "The second name is al-'Alim, the All-Knowing. At-Tabari and the Muyassar gloss it in almost the same words: al-'Alim bihinna wa-ma fihinna mina l-ashya', knowing them and all the things that are in them, la yakhfa 'alayhi shay', nothing is hidden from Him. Their gloss ties the knowledge to the very things just named as created. The heavens and the earth, and whatever they hold, are known to Him who made them. In the reply as these two read it, the deniers grant not only that He made the world, but that none of it escapes Him.",
            "bn": "দ্বিতীয় নাম আল-আলীম, সর্বজ্ঞ। তাবারী আর মুয়াসসার প্রায় একই শব্দে এর ব্যাখ্যা দেন: আল-আলীম বিহিন্না ওয়ামা ফীহিন্না মিনাল আশইয়া, এগুলোকে আর এগুলোর ভেতরের সব জিনিসকে তিনি জানেন, লা ইয়াখফা আলাইহি শাই, তাঁর কাছে কিছুই গোপন থাকে না। এ ব্যাখ্যা জ্ঞানকে বেঁধে দেয় ঠিক সেই জিনিসগুলোর সঙ্গে, যেগুলোকে একটু আগেই সৃষ্ট বলা হলো। আকাশ, পৃথিবী আর এদের ভেতরে যা কিছু আছে, সবই তাঁর জানা, যিনি এগুলো বানিয়েছেন। এই দুজনের পাঠে অস্বীকারকারীরা শুধু এটুকু মানছে না যে জগৎ তিনি বানিয়েছেন। মানছে, এর কিছুই তাঁর নজর এড়ায় না।"
          },
          {
            "en": "As-Sa'di widens the reach in two pairs. Al-'Alim, he says, is the knower bi-zawahiri l-umuri wa-bawatiniha, wa-awa'iliha wa-awakhiriha: of the outward of things and their inward, of their beginnings and their ends. Nothing in his gloss is limited to the sky and the soil. What shows and what is concealed, how a matter starts and how it ends, all of it falls within the knowledge that the deniers themselves named. That breadth matters for the argument as-Sa'di makes next from their own reply, which the following section takes up.",
            "bn": "সা'দী এর পরিধি আরও বাড়িয়ে দেন, দুই জোড়া শব্দে। তিনি বলেন, আল-আলীম হলেন তিনি, যিনি জানেন বিযাওয়াহিরিল উমূরি ওয়া বাওয়াতিনিহা, ওয়া আওয়াইলিহা ওয়া আওয়াখিরিহা: বিষয়ের বাইরের দিক আর ভেতরের দিক, তার শুরু আর তার শেষ। তাঁর ব্যাখ্যায় জ্ঞান শুধু আকাশ আর মাটিতে আটকে নেই। যা চোখে পড়ে আর যা লুকানো, কোনো কিছু কীভাবে শুরু হয় আর কীভাবে শেষ হয়, সবই সেই জ্ঞানের ভেতরে, যার কথা অস্বীকারকারীরা নিজেরাই বলেছে। এই বিস্তার গুরুত্বপূর্ণ, কারণ সা'দী এরপর তাদেরই জবাব থেকে একটা যুক্তি দাঁড় করান। পরের অংশে সে কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Admitted, Then Set Aside",
          "bn": "স্বীকার করেও পাশ কাটানো"
        },
        "p": [
          {
            "en": "If they granted all this, where did they go wrong? Al-Qurtubi answers in a line: fa-aqarru lahu bi-l-khalqi wa-l-ijad, thumma 'abadu ma'ahu ghayrahu jahlan minhum. They acknowledged that He creates and brings into being, then worshipped others alongside Him, out of ignorance. Ibn Kathir names what those others were: with all this, they worship along with Him al-asnam wa-l-andad, idols and rivals. In both readings the admission is real. The fault lies in what follows it, and al-Qurtubi gives its cause in a single word, jahl, ignorance.",
            "bn": "এত কিছু মেনে নেওয়ার পর তাহলে গলদটা কোথায়? কুরতুবী এক বাক্যে জবাব দেন: ফাআকাররূ লাহু বিল খালকি ওয়াল ঈজাদ, সুম্মা আবাদূ মাআহু গাইরাহু জাহলান মিনহুম। তারা মেনে নিয়েছিল যে সৃষ্টি করা আর অস্তিত্বে আনা তাঁরই কাজ, তারপর অজ্ঞতাবশত তাঁর সঙ্গে অন্যদের ইবাদত করেছে। সেই অন্যরা কারা, ইবন কাসীর তা বলে দেন: এসব সত্ত্বেও তারা তাঁর সঙ্গে আল-আসনাম ওয়াল আনদাদ, অর্থাৎ মূর্তি আর প্রতিদ্বন্দ্বীদের পূজা করে। দুই পাঠেই স্বীকারোক্তিটা সত্যিকারের। গলদ তার পরের কাজে। আর তার কারণ কুরতুবী বলেন এক শব্দে: জাহল, অজ্ঞতা।"
          },
          {
            "en": "Al-Baghawi adds a second failure to the first. They acknowledged that Allah is its Creator, acknowledged His might and His knowledge, then worshipped other than Him wa-ankaru qudratahu 'ala l-ba'th, and denied His power to raise the dead. He gives the cause as li-farti jahlihim, the extremity of their ignorance. He sets the two side by side and takes no further step: the might and knowledge they granted, the raising they refused. The passage turns to the raising itself two verses on, at 43:11: thus will you be brought forth.",
            "bn": "বাগাভী প্রথম ভুলের সঙ্গে আরেকটা ভুল যোগ করেন। তারা মেনে নিয়েছিল যে আল্লাহই এর স্রষ্টা, মেনে নিয়েছিল তাঁর পরাক্রম আর জ্ঞান, তারপর তাঁকে ছেড়ে অন্যের ইবাদত করেছে, ওয়া আনকারূ কুদরাতাহু আলাল বা'স, আর মৃতদের আবার জীবিত করার ব্যাপারে তাঁর ক্ষমতা অস্বীকার করেছে। কারণ হিসেবে তিনি বলেন লিফারতি জাহলিহিম, তাদের অজ্ঞতার চরম মাত্রা। দুটি কথা তিনি পাশাপাশি রাখেন, এর বেশি এগোন না: যে পরাক্রম আর জ্ঞান তারা মানল, আর যে পুনরুত্থান তারা মানল না। দুই আয়াত পরে, ৪৩:১১-এ, কথা নিজেই পুনরুত্থানের দিকে ফেরে: এভাবেই তোমাদের বের করা হবে।"
          },
          {
            "en": "As-Sa'di turns the confession into an argument against those who made it. If they affirm that, he asks, how do they assign to Him a son, a consort and a partner? And how do they associate with Him what neither creates nor provides, neither causes death nor gives life? Both questions rest on their own words. Their reply named a Creator who is Almighty and All-Knowing; what they set beside Him in worship, by his description, creates nothing and provides nothing. The charge of giving Him offspring has its own place at 43:15 and is not retold here.",
            "bn": "সা'দী স্বীকারোক্তিটাকেই যুক্তি বানিয়ে ফিরিয়ে দেন স্বীকারকারীদের দিকে। তিনি প্রশ্ন তোলেন, তারা যখন এটা মানেই, তখন তাঁর জন্য সন্তান, সঙ্গিনী আর শরিক সাব্যস্ত করে কীভাবে? আর এমন কিছুকে তাঁর শরিক বানায় কীভাবে, যে সৃষ্টিও করে না, রিযিকও দেয় না, মৃত্যুও দেয় না, জীবনও দেয় না? দুটি প্রশ্নই দাঁড়িয়ে আছে তাদের নিজেদের কথার উপর। তাদের জবাবে স্রষ্টা মহাপরাক্রমশালী, সর্বজ্ঞ। আর ইবাদতে তাঁর পাশে তারা যাদের বসায়, সা'দীর বর্ণনায় তারা কিছুই সৃষ্টি করে না, কোনো রিযিকও দেয় না। তাঁর সন্তান আছে বলার অভিযোগের আলোচনা ৪৩:১৫ আয়াতে, এখানে তা আবার বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Report Ends Here",
          "bn": "তাদের কথার ইতি এখানেই"
        },
        "p": [
          {
            "en": "Al-Baghawi closes his note with a sentence about the text itself: ila hahuna tamma l-ikhbaru 'anhum, up to here the report about them is complete. On his reading, the deniers' words end with al-'Alim. What comes next, in 43:10, alladhi ja'ala lakumu l-arda mahdan, He who made the earth a bed for you, is no longer their speech. It is Allah's own continuation, and it addresses the hearers as you. Among the commentaries consulted here, only al-Baghawi says this outright, and the reading rests on his note alone.",
            "bn": "বাগাভী তাঁর আলোচনা শেষ করেন খোদ বাক্য নিয়ে একটি মন্তব্যে: ইলা হাহুনা তাম্মাল ইখবারু আনহুম, এ পর্যন্ত এসে তাদের সম্পর্কে বিবরণ পূর্ণ হলো। তাঁর পাঠে অস্বীকারকারীদের কথা শেষ হয় আল-আলীম শব্দে। এরপর ৪৩:১০-এ যা আসে, আল্লাযী জাআলা লাকুমুল আরদা মাহদা, যিনি তোমাদের জন্য পৃথিবীকে বিছানা বানিয়েছেন, তা আর তাদের কথা নয়। সেটা আল্লাহর নিজের কথার ধারাবাহিকতা, আর তা শ্রোতাদের সম্বোধন করে 'তোমাদের' বলে। এখানে দেখা তাফসীরগুলোর মধ্যে কেবল বাগাভীই কথাটা স্পষ্ট করে বলেন। তাই এ পাঠের ভিত্তি শুধু তাঁর মন্তব্যই।"
          },
          {
            "en": "The verse that follows, 43:10, goes on to give the earth as a bed and roads laid across it so that people may find their way. It moves from the bare fact the deniers granted, that the heavens and the earth were created, to the ways that creation is laid out for those who live in it. Al-Qurtubi, for his part, notes only that this matter has already been discussed in more than a single place, without naming where. None of the commentaries consulted here attaches a hadith or an occasion of revelation to this verse.",
            "bn": "পরের আয়াত, ৪৩:১০, পৃথিবীকে বিছানা আর তার বুকে পথ বানিয়ে দেওয়ার কথা বলে, যাতে মানুষ পথ খুঁজে পায়। অস্বীকারকারীরা যে নিছক সত্যটা মেনেছিল, আকাশ আর পৃথিবী সৃষ্ট, কথা সেখান থেকে এগিয়ে যায় সেই সৃষ্টি তার বাসিন্দাদের জন্য কীভাবে সাজানো, সে দিকে। কুরতুবী শুধু এটুকু বলেন যে বিষয়টা আগেই একাধিক জায়গায় আলোচিত হয়েছে, কোথায় তা তিনি বলেন না। এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Admission Put to Work",
          "bn": "স্বীকারোক্তি যখন কাজে নামে"
        },
        "p": [
          {
            "en": "This needs stating plainly. The people the verse describes are the mushrikun of the Prophet's ﷺ own time, those the commentators call his people, who granted the Creator and worshipped idols beside Him. The verse reports what they would say and what they did. It gives no licence to lift that description onto any person or community living today, and no warrant for treating anyone as the people of this verse. Its use for a reader lies elsewhere, in the mirror it holds up.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যাদের কথা বলছে, তারা নবী ﷺ-এর নিজের যুগের মুশরিক। তাফসীরকারেরা তাদের বলেছেন তাঁর কওম, যারা স্রষ্টাকে মানত আবার তাঁর পাশে মূর্তিপূজাও করত। তারা কী বলত আর কী করত, আয়াত শুধু তারই বিবরণ দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের গায়ে সেই বিবরণ চাপিয়ে দেওয়ার কোনো অনুমতি এ আয়াত দেয় না। কাউকে এ আয়াতের লোক বলে দাগিয়ে দেওয়ারও কোনো সুযোগ এতে নেই। পাঠকের জন্য এর কাজ অন্য জায়গায়: এ আয়াত একটা আয়না ধরে।"
          },
          {
            "en": "The mirror is the gap itself. Their reply was right, and the verse quotes it without correcting it. What failed was the step from the reply to the life that should have followed. A believer may answer the same question just as quickly and just as correctly, and still let the answer stay on the tongue. Read beside as-Sa'di's gloss on al-'Aziz, the Almighty to whose might every created thing yields, the name puts a quiet question to anyone who says it: whose displeasure do I fear more than His, and whose approval do I work harder to win?",
            "bn": "আয়নাটা হলো ওই ফাঁকটাই। তাদের জবাব ঠিক ছিল, আয়াত কোনো সংশোধন ছাড়াই তা উদ্ধৃত করেছে। ব্যর্থতা ছিল জবাব থেকে জীবনে যাওয়ার ধাপে। একজন মুমিনও একই প্রশ্নের উত্তর ঠিক ততটাই দ্রুত আর নির্ভুলভাবে দিতে পারেন, অথচ উত্তরটা মুখেই থেকে যেতে পারে। সা'দী আল-আযীযের ব্যাখ্যায় বলেছেন, তিনি সেই মহাপরাক্রমশালী, যাঁর পরাক্রমের সামনে সব সৃষ্টি নত। কথাটার পাশে রেখে পড়লে নামটা তার উচ্চারণকারীকে নিঃশব্দে জিজ্ঞেস করে: তাঁর চেয়ে বেশি কার অসন্তুষ্টিকে আমি ভয় পাই? কার সন্তুষ্টির জন্য আমি তাঁর সন্তুষ্টির চেয়েও বেশি খাটি?"
          },
          {
            "en": "The second name asks the harder question. If al-'Alim knows the outward and the inward of things, then nothing done in private is done unseen, and nothing hidden in the heart is hidden from Him. To give the right answer about the Creator and then live as though He did not see is an echo, on a smaller scale, of the very gap this verse exposes. What is needed is not a new belief. It is the old answer, already on the tongue, carried into worship, into fear and hope, and into what we do when nobody else is watching.",
            "bn": "দ্বিতীয় নামটা আরও কঠিন প্রশ্ন তোলে। আল-আলীম যদি বিষয়ের বাইরের দিক আর ভেতরের দিক দুটোই জানেন, তাহলে নির্জনে করা কোনো কাজই অদেখা থাকে না, অন্তরে লুকানো কোনো কিছুই তাঁর কাছে লুকানো থাকে না। স্রষ্টা সম্পর্কে সঠিক উত্তর দিয়ে তারপর এমনভাবে চলা, যেন তিনি দেখছেন না, এ যেন ছোট মাপে সেই ফাঁকেরই প্রতিধ্বনি, যা এ আয়াত খুলে দেখায়। দরকার নতুন কোনো বিশ্বাস নয়। দরকার মুখে থাকা সেই পুরোনো উত্তরটাকেই ইবাদতে, ভয় ও আশায়, আর কেউ না দেখলে আমরা যা করি তার ভেতরে বয়ে নিয়ে যাওয়া।"
          }
        ]
      }
    ]
  },
  "43:11-12": {
    "sections": [
      {
        "h": {
          "en": "Water Sent Down to Size",
          "bn": "মাপমতো নামানো পানি"
        },
        "p": [
          {
            "en": "Wa-lladhi nazzala mina-s-sama'i ma'an bi-qadar: and He who sends down water from the sky in measure. The verse continues a chain that began at 43:9, where the idolaters, asked who created the heavens and the earth, answer that the Mighty, the Knowing created them. Ibn Kathir, in the abridged English, notes that they admit Allah alone is the Creator and still worship others beside Him. Verse 43:10 named the earth as a bed and its roads; this verse names the water, and what the water does.",
            "bn": "ওয়াল্লাযী নাযযালা মিনাস সামায়ি মাআম বিকাদার: আর যিনি আকাশ থেকে পরিমিত পানি নামান। আয়াতটি একটি ধারার অংশ, যার শুরু ৪৩:৯ আয়াতে। সেখানে মুশরিকদের জিজ্ঞেস করা হয়, আকাশ ও যমীন কে সৃষ্টি করেছে। তারা জবাব দেয়, মহাপরাক্রমশালী মহাজ্ঞানী সৃষ্টি করেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, তারা মানে যে একমাত্র আল্লাহই স্রষ্টা, তবু তাঁর পাশাপাশি অন্যদের ইবাদত করে। ৪৩:১০ আয়াতে এসেছে বিছানার মতো যমীন আর তার পথঘাটের কথা। এবার আসছে পানি, আর সেই পানি কী করে, তার কথা।"
          },
          {
            "en": "At-Tabari reads bi-qadar as according to the measure of your need, and he gives the measure two edges. Allah did not make the rain like the flood, which would be a punishment like that sent down on the people of Nuh (AS); nor did He make it so slight that plants and crops could not grow from it. He made it ghayth, relieving rain, a life for dead ground. Ibn Kathir's gloss is practical: as much as suffices your crops, your fruits and your drinking, for yourselves and your livestock.",
            "bn": "তাবারী বিকাদারের অর্থ করেন: তোমাদের প্রয়োজনের মাপে। এই মাপের দুটি সীমা তিনি দেখান। আল্লাহ বৃষ্টিকে প্লাবনের মতো করেননি, করলে তা হতো আযাব, যেমন আযাব নেমেছিল নূহ (আঃ)-এর জাতির উপর। আবার এত অল্পও করেননি যে তাতে গাছপালা আর ফসল গজাতে না পারে। তিনি তাকে বানিয়েছেন গাইস, স্বস্তির বৃষ্টি, মরা মাটির প্রাণ। ইবন কাসীরের ব্যাখ্যা একেবারে কাজের কথা: যতটুকু তোমাদের ফসল, ফলমূল আর পানের জন্য যথেষ্ট, তোমাদের নিজেদের জন্য আর তোমাদের গবাদি পশুর জন্য।"
          },
          {
            "en": "As-Sa'di puts it as a balance. The rain neither increases nor decreases, and it comes in the measure of need: it does not fall short so that it brings no benefit, and it does not exceed so that it harms people and lands. Rather, he says, Allah relieved His servants with it and rescued the lands from hardship, and for that reason the verse goes straight on to the land revived.",
            "bn": "সা'দী বিষয়টা দেখেন ভারসাম্য হিসেবে। এ বৃষ্টি বাড়েও না, কমেও না, আসে প্রয়োজনের মাপে। এত কম নয় যে কোনো উপকারই হয় না, আবার এত বেশি নয় যে বান্দা আর জনপদের ক্ষতি করে। বরং তাঁর ভাষায়, আল্লাহ এ দিয়ে বান্দাদের স্বস্তি দিয়েছেন আর জনপদকে কষ্ট থেকে উদ্ধার করেছেন। এ কারণেই আয়াত সঙ্গে সঙ্গে জীবিত হয়ে ওঠা ভূমির কথায় চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Water That Drowned",
          "bn": "যে পানি ডুবিয়ে মেরেছিল, তা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the same contrast in the name of Ibn 'Abbas: not as it was sent down on the people of Nuh (AS) without measure until it drowned them, but in measure, neither a drowning flood nor short of the need, so that it is a livelihood for you and your livestock. Al-Muyassar repeats nearly the same words, without naming the people. Al-Baghawi has it more briefly: according to your need, not as it was sent on the people of Nuh without measure until He destroyed them.",
            "bn": "কুরতুবী একই তুলনা আনেন ইবন আব্বাস (রাঃ)-এর নামে: নূহ (আঃ)-এর জাতির উপর যেভাবে মাপ ছাড়া নামানো হয়েছিল, ফলে তারা ডুবে মরেছিল, সেভাবে নয়। বরং মেপে, ডুবিয়ে দেওয়ার মতো প্লাবনও নয়, প্রয়োজনের চেয়ে কমও নয়, যাতে তা তোমাদের আর তোমাদের পশুর জীবিকা হয়। মুয়াসসার প্রায় হুবহু একই কথা বলে, তবে জাতির নাম নেয় না। বাগাভী আরও সংক্ষেপে বলেন: তোমাদের প্রয়োজনের মাপে, নূহের জাতির উপর যেমন মাপ ছাড়া নামানো হয়েছিল আর তিনি তাদের ধ্বংস করেছিলেন, তেমন নয়।"
          },
          {
            "en": "So four of the commentators read here reach for the flood, and three of them name Nuh's people. The water that revives a field and the water that ended a people are a single substance; what differs is the measure. That turns a remark about weather into a reminder that a blessing is held at its level by the One who sends it.",
            "bn": "অর্থাৎ এখানে পড়া তাফসীরকারদের চারজন প্লাবনের কথা টানেন, আর তাঁদের তিনজন নূহের জাতির নাম নেন। যে পানি মাঠকে বাঁচায় আর যে পানি একটি জাতিকে শেষ করে দিয়েছিল, দুটো একই জিনিস। তফাত কেবল মাপে। ফলে আবহাওয়ার একটা সাধারণ কথা হয়ে ওঠে স্মরণ: নিয়ামত তার মাপে থাকে, কারণ যিনি তা পাঠান, তিনিই তাকে সেই মাপে ধরে রাখেন।"
          },
          {
            "en": "One thing must be said plainly. The commentators recall what the Qur'an narrates of Nuh's people, and the verse describes only what its text describes. It licenses nothing against any living person or community: no verdict on those struck by a flood or a drought today, and no reading of someone else's disaster as their punishment. The lesson the glosses draw is turned towards the reader, who receives the measured rain, and it asks only that the reader recognise who does the measuring.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। তাফসীরকারেরা নূহের জাতি সম্পর্কে কুরআন যা বর্ণনা করেছে, সেটাই স্মরণ করেন। আয়াত কেবল তার নিজের বক্তব্যটুকুই বলে। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ যারা বন্যা বা খরার শিকার, তাদের নিয়ে কোনো রায় দেওয়ার অনুমতি নেই। অন্যের বিপদকে তার শাস্তি বলে ব্যাখ্যা করারও অনুমতি নেই। এসব ব্যাখ্যার শিক্ষা পাঠকের নিজের দিকে ফেরানো। যে পাঠক মাপা বৃষ্টি পান, তাঁর কাছে চাওয়া শুধু এটুকু: তিনি যেন চেনেন, মাপটা কে করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ansharna, the Raising Word",
          "bn": "আনশারনা: জাগিয়ে তোলার শব্দ"
        },
        "p": [
          {
            "en": "Fa-ansharna bihi baldatan maytan: then We revived with it a dead land. At-Tabari, al-Qurtubi and as-Sa'di all gloss ansharna as ahyayna, We gave life. At-Tabari notes the verb's other side: when the land itself is said to have come alive, one says nasharat al-ard. He cites a line of the poet al-A'sha in which people, at what they have seen, cry out: what a wonder, the dead man come back to life. The word used of the field is a word used of the dead who rise.",
            "bn": "ফাআনশারনা বিহী বালদাতাম মাইতা: তারপর তা দিয়ে আমি মৃত ভূমিকে জীবিত করি। তাবারী, কুরতুবী ও সা'দী তিনজনই আনশারনার অর্থ করেন আহইয়াইনা, অর্থাৎ আমি প্রাণ দিলাম। তাবারী ক্রিয়াটির আরেক দিকও দেখান। ভূমি নিজে জীবিত হয়ে উঠলে আরবরা বলে, নাশারাতিল আরদ। এর সাক্ষ্য হিসেবে তিনি কবি আল-আ'শার একটি পঙ্ক্তি আনেন। সেখানে মানুষ যা দেখেছে তাতে বিস্মিত হয়ে বলে ওঠে: কী আশ্চর্য, মরা মানুষ বেঁচে উঠেছে! মাঠের বেলায় যে শব্দ, কবর থেকে ওঠা মৃতের বেলায়ও সেই শব্দ।"
          },
          {
            "en": "What is dead about the land? At-Tabari describes it as barren, with no plant and no crop, worn away by droughts and spoiled by dry years. Al-Qurtubi calls it bare of vegetation. Ibn Kathir describes what happens when the water reaches it: it stirs and swells and puts forth every lovely kind, in words that are also those of 22:5. The verse itself begins with He who sends down and moves to We revived, so He who measures the rain speaks in His own voice as the land comes alive.",
            "bn": "ভূমির মৃত্যুটা কী? তাবারী একে বলেন অনুর্বর মাটি, যেখানে না আছে গাছ, না ফসল, খরায় খরায় যা ক্ষয়ে গেছে, অনাবৃষ্টির বছরগুলোতে নষ্ট হয়ে গেছে। কুরতুবী বলেন, উদ্ভিদশূন্য। পানি পৌঁছালে কী ঘটে, ইবন কাসীর তা বলেন সেই ভাষায়, যা ২২:৫ আয়াতেরও ভাষা: মাটি নড়ে ওঠে, ফুলে ওঠে, আর জন্ম দেয় সব রকমের মনোরম উদ্ভিদ। আয়াতটি শুরু হয়েছে 'যিনি নামান' দিয়ে, তারপর চলে এসেছে 'আমি জীবিত করি'-তে। যিনি বৃষ্টি মাপেন, ভূমি জেগে ওঠার মুহূর্তে তিনি নিজেই কথা বলছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Out the Same Way",
          "bn": "একইভাবে বের করা হবে"
        },
        "p": [
          {
            "en": "Kadhalika tukhrajun: thus will you be brought forth. Ibn Kathir names the move directly: by the reviving of the earth, Allah draws attention to the reviving of bodies on the Day of Return, after their death. At-Tabari spells out the comparison. As We brought out plants and crops with this water from this dead land after its drought and dry years, so you, O people, will be brought out after you have perished and become dust in the earth.",
            "bn": "কাযালিকা তুখরাজূন: এভাবেই তোমাদের বের করা হবে। ইবন কাসীর সরাসরি বলে দেন আয়াত কোন দিকে নিয়ে যাচ্ছে। ভূমিকে জীবিত করার কথা দিয়ে আল্লাহ মনোযোগ টানছেন দেহগুলোকে জীবিত করার দিকে: মৃত্যুর পর, প্রত্যাবর্তনের দিনে। তাবারী তুলনাটা খুলে বলেন। খরা আর অনাবৃষ্টির পর এই মৃত ভূমি থেকে আমি যেমন এই পানি দিয়ে গাছপালা আর ফসল বের করেছি, হে মানুষ, তোমাদেরও তেমনি বের করা হবে, তোমরা নিঃশেষ হয়ে মাটিতে ধুলো হয়ে যাওয়ার পর।"
          },
          {
            "en": "At-Tabari's wording carries a further detail: you will be brought out by water that He sends down onto the earth to give you life after your death, alive in the form you had before you died. He then cites Qatada through his chain: as Allah gave life to this dead land with this water, so will you be raised on the Day of Resurrection. Al-Muyassar and al-Baghawi both add from your graves, and al-Muyassar adds after your perishing.",
            "bn": "তাবারীর ভাষায় আরেকটি খুঁটিনাটি আছে। তোমাদের বের করা হবে সেই পানি দিয়ে, যা তিনি মাটিতে নামাবেন মৃত্যুর পর তোমাদের জীবিত করতে, আর তোমরা উঠবে মৃত্যুর আগের সেই চেহারাতেই। এরপর তিনি নিজের সনদে কাতাদার কথা আনেন: আল্লাহ যেমন এই পানি দিয়ে এই মৃত ভূমিকে জীবিত করেছেন, তেমনি কিয়ামতের দিন তোমাদের ওঠানো হবে। মুয়াসসার ও বাগাভী দুজনেই যোগ করেন, তোমাদের কবর থেকে। মুয়াসসার আরও বলে, তোমরা নিঃশেষ হয়ে যাওয়ার পর।"
          },
          {
            "en": "Al-Qurtubi states the logic in a single clause: whoever has power over this has power over that. As-Sa'di adds the purpose: as He revived the dead, still earth with water, so He will revive you after you have completed your stay in the barzakh, to recompense you for your deeds. Al-Qurtubi also reports that Yahya ibn Waththab, al-A'mash, Hamza, al-Kisa'i and Ibn Dhakwan from Ibn 'Amir read the verb in the active voice, and the rest in the passive.",
            "bn": "কুরতুবী যুক্তিটা বলেন এক বাক্যে: যিনি এটা করতে পারেন, তিনি ওটাও পারেন। সা'দী জুড়ে দেন উদ্দেশ্যটা: তিনি যেমন নিস্তেজ মরা মাটিকে পানি দিয়ে জীবিত করেছেন, তেমনি বারযাখের সময় পূর্ণ হলে তোমাদেরও জীবিত করবেন, তোমাদের আমলের প্রতিদান দিতে। কুরতুবী কিরাআতের একটি ভিন্নতাও জানান। ইয়াহইয়া ইবন ওয়াসসাব, আ'মাশ, হামযা, কিসাঈ এবং ইবন আমির থেকে ইবন যাকওয়ান ক্রিয়াটি পড়েছেন কর্তৃবাচ্যে, বাকিরা কর্মবাচ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pairs, Kinds and Opposites",
          "bn": "জোড়া, রকম আর বিপরীত"
        },
        "p": [
          {
            "en": "Wa-lladhi khalaqa-l-azwaja kullaha: and He who created the azwaj, all of them. The word is the plural of zawj, and the commentators differ on how far it reaches. At-Tabari reads it as pairing: He created everything and paired it, the males from the females as pairs and the females from the males. Ibn 'Isa, as al-Qurtubi reports him, keeps it to the pairs of animals, male and female.",
            "bn": "ওয়াল্লাযী খালাকাল আযওয়াজা কুল্লাহা: আর যিনি সব আযওয়াজ সৃষ্টি করেছেন। শব্দটি যাওজের বহুবচন। এর পরিধি কতদূর, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী একে পড়েন জোড়া বাঁধা অর্থে: তিনি সব কিছু সৃষ্টি করেছেন আর জোড়ায় জোড়ায় মিলিয়েছেন, নারী থেকে পুরুষকে জোড়া করেছেন, পুরুষ থেকে নারীকে। কুরতুবীর বর্ণনায় ইবন ঈসা একে প্রাণীর জোড়ায় সীমিত রাখেন, পুরুষ আর স্ত্রী।"
          },
          {
            "en": "Others read azwaj as kinds. Sa'id ibn Jubayr, in al-Qurtubi's report, says all the categories; al-Baghawi glosses it in one word as al-asnaf, the kinds, and al-Muyassar as all the kinds of animal and plant. Ibn Kathir lists what the earth grows, plants, crops, fruits and flowers, and the animals in their different genera and kinds. Another view al-Qurtubi records takes it as the pairs of plants, citing the Qur'an's own phrases every delightful pair, from 50:7, and every noble pair, as in 26:7.",
            "bn": "অন্যরা আযওয়াজকে পড়েন রকম বা শ্রেণি অর্থে। কুরতুবীর বর্ণনায় সাঈদ ইবন জুবায়র বলেন, সব শ্রেণি। বাগাভী একটিমাত্র শব্দে ব্যাখ্যা দেন, আল-আসনাফ, অর্থাৎ নানা রকম। মুয়াসসার বলে, প্রাণী ও উদ্ভিদের সব রকম। ইবন কাসীর গুনে দেন মাটি যা জন্মায়: গাছপালা, ফসল, ফল, ফুল, আর নানা জাত ও প্রজাতির প্রাণী। কুরতুবী আরেকটি মত উল্লেখ করেন, যাতে এর অর্থ উদ্ভিদের জোড়া। প্রমাণ হিসেবে আসে কুরআনেরই ভাষা: ৫০:৭ আয়াতের 'সব রকমের মনোরম জোড়া', আর ২৬:৭ আয়াতের মতো 'সব রকমের উৎকৃষ্ট জোড়া'।"
          },
          {
            "en": "A third line reads azwaj as paired opposites. Al-Hasan, in al-Qurtubi, names winter and summer, night and day, the heavens and the earth, the sun and the moon, Paradise and the Fire. Another view he records takes it as the states a person turns through: good and evil, faith and disbelief, benefit and harm, poverty and wealth, health and sickness. Al-Qurtubi then gives his own preference: this last view is general enough to gather all the others within it.",
            "bn": "তৃতীয় ধারায় আযওয়াজ মানে পরস্পর বিপরীত জোড়া। কুরতুবীর বর্ণনায় হাসান গুনে দেন: শীত আর গ্রীষ্ম, রাত আর দিন, আকাশ আর যমীন, সূর্য আর চাঁদ, জান্নাত আর জাহান্নাম। আরেকটি মত তিনি উল্লেখ করেন, যাতে এর অর্থ মানুষ যেসব অবস্থার ভেতর দিয়ে ঘুরে ফেরে: ভালো আর মন্দ, ঈমান আর কুফর, উপকার আর ক্ষতি, অভাব আর প্রাচুর্য, সুস্থতা আর অসুখ। এরপর কুরতুবী নিজের পছন্দ জানান: এই শেষ মতটি এত ব্যাপক যে বাকি সব মত এর ভেতরে এসে যায়।"
          },
          {
            "en": "As-Sa'di gathers widely too, in words that are also those of 36:36: all the kinds, of what the earth grows, of the people themselves and of what they do not know, with night and day, heat and cold, male and female. The readings are kept here side by side, as the commentators left them, and al-Qurtubi's preference is his own. What they share is the verse's own point: whatever the azwaj are, all of them came from the One who sends the rain.",
            "bn": "সা'দীও অনেক কিছু এক জায়গায় আনেন, আর তা ৩৬:৩৬ আয়াতেরই ভাষায়: সব রকম, মাটি যা জন্মায় তার, মানুষের নিজেদের, আর তারা যা জানে না তার। সঙ্গে রাত আর দিন, গরম আর ঠান্ডা, পুরুষ আর স্ত্রী। মতগুলো এখানে পাশাপাশি রাখা হলো, তাফসীরকারেরা যেভাবে রেখে গেছেন। কুরতুবীর পছন্দ তাঁর নিজের। সব মতের মিল আয়াতের মূল কথায়: আযওয়াজ যা-ই হোক, সবই এসেছে একই সত্তার কাছ থেকে, যিনি বৃষ্টি পাঠান।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships at Sea, Beasts Ashore",
          "bn": "সাগরে নৌকা, ডাঙায় পশু"
        },
        "p": [
          {
            "en": "Wa-ja'ala lakum mina-l-fulki wa-l-an'ami ma tarkabun: and He made for you, of ships and livestock, what you ride. At-Tabari divides the two by terrain. Of ships, what you ride on the seas to wherever you aim, for your livelihoods and your needs; of livestock, what you ride on land to whichever towns you wish, such as camels, horses, mules and donkeys. Al-Muyassar gives the same division and the same four animals. Al-Baghawi and al-Qurtubi say simply by land and sea, and al-Qurtubi names the livestock here as camels.",
            "bn": "ওয়াজাআলা লাকুম মিনাল ফুলকি ওয়াল আনআমি মা তারকাবূন: আর তিনি তোমাদের জন্য বানিয়েছেন নৌযান ও গবাদি পশু, যাতে তোমরা চড়ো। তাবারী দুটিকে ভাগ করেন পথের ধরন দিয়ে। নৌযান, যাতে চড়ে তোমরা সাগর পাড়ি দিয়ে যেখানে চাও যাও, জীবিকা আর প্রয়োজনের তাগিদে। আর পশু, যাতে চড়ে ডাঙায় যে শহরে চাও যাও, যেমন উট, ঘোড়া, খচ্চর আর গাধা। মুয়াসসারও একই ভাগ করে, একই চারটি প্রাণীর নাম নেয়। বাগাভী ও কুরতুবী শুধু বলেন, স্থলে আর জলে। কুরতুবী এখানে পশু বলতে উটের কথা বলেন।"
          },
          {
            "en": "Ibn Kathir widens the gift beyond riding. He subdued them for you, made them yield and made them easy, so that you eat their meat, drink their milk and ride on their backs. As-Sa'di, glossing al-fulk, speaks of seagoing ships, both those driven by sail and those driven by fire, and then carries his gloss straight across the verse break, reading the cattle you ride together with the opening words of 43:13.",
            "bn": "ইবন কাসীর দানটাকে চড়ার বাইরেও ছড়িয়ে দেন। তিনি এগুলোকে তোমাদের বশে এনেছেন, অনুগত করেছেন, সহজ করে দিয়েছেন, যাতে তোমরা এদের গোশত খাও, দুধ পান করো, পিঠে চড়ো। সা'দী আল-ফুলকের ব্যাখ্যায় সমুদ্রগামী জাহাজের কথা বলেন, পালে চলা আর আগুনে চলা দুই রকমই। তারপর তিনি তাঁর ব্যাখ্যা আয়াতের সীমা পেরিয়ে টেনে নেন, যে পশুতে তোমরা চড়ো তাকে ৪৩:১৩ আয়াতের শুরুর কথার সঙ্গে মিলিয়ে পড়েন।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the widest reading. It sees two kinds of transport: vehicles people make themselves, and animals in whose creation human effort has no part. Boats, it says, include every kind of man-made vehicle, from the bicycle to the aeroplane and the spacecraft, and these too are Allah's blessings, since He gave people the ability and technique to build them and created the raw materials and their properties. Of cattle, it notes that animals many times stronger than a person are made so submissive that a child leads them by a nose-string.",
            "bn": "মাআরিফুল কুরআন সবচেয়ে বিস্তৃত অর্থ করে। সেখানে বাহন দুই রকম: মানুষের নিজের হাতে তৈরি যানবাহন, আর সেসব প্রাণী, যাদের সৃষ্টিতে মানুষের কোনো হাত নেই। তার মতে নৌকার মধ্যে পড়ে মানুষের তৈরি সব যান, সাইকেল থেকে উড়োজাহাজ আর মহাকাশযান পর্যন্ত। এগুলোও আল্লাহর নিয়ামত, কারণ বানানোর যোগ্যতা আর কৌশল তিনিই মানুষকে দিয়েছেন, আর কাঁচামাল ও তার গুণাগুণ তাঁরই সৃষ্টি। পশু সম্পর্কে বলে, মানুষের চেয়ে বহু গুণ শক্তিশালী প্রাণীকে এমন বাধ্য করা হয়েছে যে একটি শিশুও নাকের দড়ি ধরে তাকে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Riding Leads Next",
          "bn": "চড়ার কথা এরপর কোথায় যায়"
        },
        "p": [
          {
            "en": "The riding does not end with 43:12. Ma tarkabun leads straight into 43:13, which gives the purpose of the mount: that you settle on its back, remember your Lord's favour when you have settled, and glorify Him who made it subject to you. That verse and the words it teaches belong to their own place and are not treated here.",
            "bn": "চড়ার কথা ৪৩:১২ আয়াতে শেষ হয় না। মা তারকাবূন সরাসরি নিয়ে যায় ৪৩:১৩ আয়াতে, যেখানে বাহনের উদ্দেশ্য বলা হয়েছে: তোমরা তার পিঠে স্থির হয়ে বসবে, বসে প্রতিপালকের অনুগ্রহ স্মরণ করবে, আর যিনি একে তোমাদের বশ করে দিয়েছেন তাঁর পবিত্রতা ঘোষণা করবে। সেই আয়াত আর তাতে শেখানো কথাগুলো তাদের নিজের জায়গার বিষয়, এখানে সে আলোচনা নেই।"
          },
          {
            "en": "None of the commentaries read for these two verses attaches a hadith or a report of the occasion of revelation to them, so none is given here. What the passage itself offers instead is a sequence. The admission of 43:9, that the Mighty, the Knowing created the heavens and the earth, is followed by the earth as a bed, the measured rain, the revived land, the pairs and the mounts. Each item is something the listeners used every day, and in the middle of the list stands the clause about being brought out again.",
            "bn": "এই দুই আয়াতের জন্য পড়া কোনো তাফসীরই এর সঙ্গে কোনো হাদিস বা শানে নুযূলের বর্ণনা যুক্ত করেনি, তাই এখানে তা দেওয়া হলো না। তার বদলে আয়াতগুলো নিজেরাই দেখায় একটি ধারাবাহিকতা। ৪৩:৯ আয়াতে স্বীকারোক্তি আসে যে মহাপরাক্রমশালী মহাজ্ঞানী আকাশ ও যমীন সৃষ্টি করেছেন। তারপর আসে বিছানার মতো যমীন, মাপা বৃষ্টি, জীবিত ভূমি, জোড়াগুলো, আর বাহন। প্রতিটিই শ্রোতারা রোজ ব্যবহার করত। আর এই তালিকার মাঝখানে দাঁড়িয়ে আছে আবার বের করে আনার সেই ছোট্ট বাক্যটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Rain as Speech",
          "bn": "বৃষ্টিকে কথা হিসেবে পড়া"
        },
        "p": [
          {
            "en": "The two verses ask for a particular kind of seeing. A measured rain is easy to take as climate and nothing more, and a revived field as farming. The commentators read both as speech: the measure tells of a Giver who knows the need, and the green field tells of a rising that has not yet happened. Al-Qurtubi's single clause carries the argument home: whoever has power over this has power over that.",
            "bn": "এই দুই আয়াত এক বিশেষ ধরনের দেখা চায়। মাপা বৃষ্টিকে নিছক আবহাওয়া ভাবা সহজ, আর জেগে ওঠা মাঠকে নিছক চাষবাস। তাফসীরকারেরা দুটোকেই পড়েন কথা হিসেবে। মাপটা জানায় এমন দাতার কথা, যিনি প্রয়োজন জানেন। আর সবুজ মাঠ জানায় এমন এক পুনরুত্থানের কথা, যা এখনো ঘটেনি। কুরতুবীর এক বাক্যেই যুক্তিটা পূর্ণ হয়: যিনি এটা পারেন, তিনি ওটাও পারেন।"
          },
          {
            "en": "The same holds for the road. A ship, a car, an animal under a rider: each is a convenience until one asks where it came from. At-Tabari's pairing of all things and the Ma'arif's account of man-made vehicles both lead back to the same Maker, the One who measured the rain. They ask the reader, at the next shower or the next journey, to remember who sends the one and who made the other possible.",
            "bn": "পথের বেলাতেও একই কথা। জাহাজ, গাড়ি, পিঠে আরোহী নিয়ে চলা পশু, সবই নিছক সুবিধা, যতক্ষণ না কেউ জিজ্ঞেস করে, এগুলো এল কোথা থেকে। তাবারী বলেন সব কিছুকে জোড়ায় জোড়ায় সৃষ্টির কথা, মাআরিফুল কুরআন বলে মানুষের তৈরি যানবাহনের কথা। দুটোই ফিরে যায় একই স্রষ্টার কাছে, যিনি বৃষ্টি মেপে দিয়েছেন। পাঠকের কাছে এদের চাওয়া শুধু এটুকু: পরের বৃষ্টিতে, পরের সফরে মনে রাখা, বৃষ্টি কে পাঠান আর সফর কে সম্ভব করেছেন।"
          }
        ]
      }
    ]
  },
  "43:13": {
    "sections": [
      {
        "h": {
          "en": "Backs of Ship and Camel",
          "bn": "নৌকার পিঠ, উটের পিঠ"
        },
        "p": [
          {
            "en": "Li-tastawu 'ala zuhurihi: so that you settle on its backs. The sentence runs on from 43:12, where Allah made for you, of ships and livestock, what you ride. At-Tabari glosses it as so that you settle on the backs of what you ride. Ibn Kathir describes the rider as mutamakkinin murtafiqin, firmly seated and at ease, on the backs of this kind. As-Sa'di uses the verb li-tastaqirru, to settle steadily on them, and says the verse covers the backs of ships as well as the backs of livestock.",
            "bn": "লিতাসতাউ আলা যুহূরিহী: যাতে তোমরা এর পিঠে স্থির হয়ে বসো। বাক্যটা আসলে ৪৩:১২ থেকে চলে আসছে। সেখানে আল্লাহ বলেছেন, নৌযান আর গবাদি পশুর মধ্যে তোমাদের জন্য বানিয়েছেন এমন কিছু, যাতে তোমরা চড়ো। তাবারী সোজা ব্যাখ্যা দেন: যাতে তোমরা যাতে চড়ো তার পিঠে স্থির হয়ে বসো। ইবন কাসীর আরোহীর ছবি আঁকেন দুটি শব্দে, মুতামাক্কিনীন মুরতাফিকীন: শক্ত হয়ে বসা, আরামে বসা। সা'দী ব্যবহার করেন লিতাসতাকিররূ ক্রিয়া, অর্থাৎ এগুলোর উপর থিতু হয়ে বসা। তাঁর মতে আয়াতটি নৌযানের পিঠ আর পশুর পিঠ, দুটোকেই শামিল করে।"
          },
          {
            "en": "The grammar has a small puzzle. Backs is plural, but the pronoun on it is singular and masculine, as if one thing were ridden. Al-Baghawi says the pronoun points back to ma, the what of what you ride, and al-Qurtubi says the same, citing Abu 'Ubayd. Al-Qurtubi then gives al-Farra's explanation: the backs are joined to a singular because a whole kind is meant, a singular with a plural sense, like the words for an army. At-Tabari sets out the grammarians of Basra and Kufa on the question at length.",
            "bn": "ব্যাকরণে এখানে একটা ছোট ধাঁধা আছে। যুহূর, অর্থাৎ পিঠ, শব্দটা বহুবচন। কিন্তু তার সঙ্গে জোড়া সর্বনামটা একবচন ও পুংলিঙ্গ, যেন একটিমাত্র জিনিসে চড়া হচ্ছে। বাগাভী বলেন, সর্বনামটা ফিরে গেছে 'মা' শব্দের দিকে, মানে 'যাতে তোমরা চড়ো' কথাটার 'যা'-র দিকে। কুরতুবীও আবু উবাইদের বরাতে একই কথা বলেন। এরপর তিনি ফাররার ব্যাখ্যা আনেন: এখানে গোটা একটা জাতকে বোঝানো হয়েছে, তাই শব্দ একবচন হলেও অর্থ বহুবচন, যেমন সেনাবাহিনী বোঝাতে একবচন শব্দ বলা হয়। তাবারী এ প্রশ্নে বসরা ও কুফার ব্যাকরণবিদদের মত বিস্তারিত তুলে ধরেছেন।"
          },
          {
            "en": "Whose backs, then? Here two commentators part. Al-Qurtubi holds that the backs are the camels' in particular, because a ship is ridden in its belly; the verse named both mounts at its start and tied its end to one of them. He allows a second possibility as well: that a ship's inside may be called its back, since the water covers its outer hull and its inner deck lies open to the eye. As-Sa'di, as above, reads the backs as those of ships and livestock alike. Both readings stand.",
            "bn": "তাহলে কার পিঠ? এখানে দুজন মুফাসসিরের পথ আলাদা হয়ে যায়। কুরতুবীর মতে এখানে পিঠ বলতে বিশেষভাবে উটের পিঠ বোঝানো হয়েছে। কারণ নৌকায় চড়া হয় তার পেটের ভেতরে। আয়াতের শুরুতে দুটো বাহনেরই নাম এসেছে, আর শেষটা জোড়া হয়েছে তার একটির সঙ্গে। তবে তিনি আরেকটা সম্ভাবনাও রাখেন। নৌকার বাইরের খোল পানিতে ঢাকা থাকে, আর ভেতরটা চোখের সামনে খোলা থাকে, তাই ভেতরটাকেই তার পিঠ বলা যায়। সা'দী অবশ্য, যেমনটা আগে এসেছে, পিঠ বলতে নৌযান ও পশু দুটোকেই ধরেন। দুটো ব্যাখ্যাই এখানে রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Timed to the Saddle",
          "bn": "জিনে বসেই শোকর"
        },
        "p": [
          {
            "en": "Thumma tadhkuru ni'mata rabbikum idha stawaytum 'alayh: then remember your Lord's favour when you have settled on it. At-Tabari names the favour as that which He gave by making these things subject to you as mounts on land and sea, so that you magnify Him and glorify Him. Al-Baghawi and Ibn Kathir tie it to the same subjecting. Al-Qurtubi defines the remembering itself: it is praise of Allah for making this subject to us on land and sea.",
            "bn": "সুম্মা তাযকুরূ নি'মাতা রাব্বিকুম ইযাসতাওয়াইতুম আলাইহি: তারপর যখন এর উপর স্থির হয়ে বসবে, তোমাদের রবের অনুগ্রহ স্মরণ করবে। অনুগ্রহটা কী, তাবারী তা স্পষ্ট করেন। স্থলে ও সাগরে এগুলোকে তিনি তোমাদের বাহন বানিয়ে বশ করে দিয়েছেন, এটাই সেই অনুগ্রহ। আর স্মরণের উদ্দেশ্য, তোমরা যেন তাঁর বড়ত্ব ঘোষণা করো, তাঁর মহিমা গাও। বাগাভী আর ইবন কাসীরও একে জুড়েছেন এই বশ করে দেওয়ার সঙ্গেই। কুরতুবী স্মরণ করাটার সংজ্ঞা দেন: স্থলে ও জলে এগুলো আমাদের বশ করে দেওয়ার জন্য আল্লাহর হামদ করা।"
          },
          {
            "en": "As-Sa'di explains the remembering as acknowledging the favour to the One who made it subject, and praising Him for it. Then he draws the purpose of the passage: the Lord described here as pouring favours on His servants is the One who deserves to be worshipped, prayed to and bowed down to. Al-Muyassar ends on the same point, that Allah who bestows every kind of favour on His servants is the One deserving worship in every state. The ride, on this reading, is an argument for His sole right to worship.",
            "bn": "সা'দীর ব্যাখ্যায় স্মরণ মানে, যিনি বশ করে দিয়েছেন, অনুগ্রহটা যে তাঁরই তা স্বীকার করা এবং এর জন্য তাঁর প্রশংসা করা। তারপর তিনি গোটা অংশের উদ্দেশ্য বের করে আনেন। যে রব এখানে বান্দাদের উপর অনুগ্রহ ঢেলে দেওয়ার গুণে পরিচিত, ইবাদত, নামায আর সিজদা পাওয়ার হকদার তিনিই। মুয়াসসারও একই কথায় শেষ করে: যে আল্লাহ বান্দাদের নানা রকম নিয়ামত দেন, প্রতিটি অবস্থায় ইবাদতের হকদার তিনিই। এ পাঠে সওয়ারিটা শুধু আরাম নয়। এটা এক দলিল যে ইবাদত একমাত্র তাঁর প্রাপ্য।"
          },
          {
            "en": "Ma'arif al-Qur'an turns the clause towards the rider's inner state. A sensible, alert person, it says, should not show carelessness, or behave as if he had no need of divine help, while he enjoys what the true Benefactor gives. He should own it as Allah's gift, which obliges him to be grateful and to show his own weakness and humility. It adds that whoever makes a habit of the supplications taught for rising, sitting and walking finds that his permissible daily activities turn into acts of worship.",
            "bn": "মাআরিফুল কুরআন বাক্যটাকে আরোহীর মনের দিকে ফিরিয়ে দেয়। তার কথা হলো, বুদ্ধিমান ও সজাগ মানুষ প্রকৃত দাতার দেওয়া নিয়ামত ভোগ করতে গিয়ে উদাসীন হয় না। এমন ভাবও দেখায় না যে আল্লাহর সাহায্যের তার দরকার নেই। সে স্বীকার করে, এটা আল্লাহর দান। এ দান তাকে শোকরগুজার হতে বলে, নিজের অক্ষমতা আর বিনয় প্রকাশ করতে বলে। মাআরিফ আরও বলে, ওঠা, বসা, হাঁটার জন্য শেখানো দোয়াগুলো যে অভ্যাসে পরিণত করে, তার দৈনন্দিন বৈধ কাজগুলোও ইবাদত হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory Set Against Partners",
          "bn": "শরিকের জবাবে তাসবীহ"
        },
        "p": [
          {
            "en": "Wa-taqulu subhana-lladhi sakhkhara lana hadha: and say, Glory to Him who has made this subject to us. Al-Baghawi and al-Qurtubi gloss sakhkhara with dhallala, made it docile, and al-Qurtubi names what is meant: this mount. He also records a reading attributed to 'Ali ibn Abi Talib, subhana man sakhkhara lana hadha, with man in place of alladhi, both meaning He who. At-Tabari reads the glorification as tanzih: declaring Allah, who subjected these ships and livestock to us, free of what the associators say of Him and of the idols they join with Him in worship.",
            "bn": "ওয়া তাকূলূ সুবহানাল্লাযী সাখখারা লানা হাযা: আর বলো, পবিত্র তিনি, যিনি একে আমাদের বশ করে দিয়েছেন। বাগাভী ও কুরতুবী সাখখারা শব্দের অর্থ করেন যাল্লালা, অর্থাৎ পোষ মানিয়ে দিয়েছেন। কুরতুবী বলে দেন 'এটা' মানে এই বাহন। তিনি আলী ইবন আবী তালিব (রাঃ)-এর নামে প্রচলিত একটি কিরাআতও উল্লেখ করেন: সুবহানা মান সাখখারা লানা হাযা। এখানে আল্লাযীর জায়গায় মান এসেছে, অর্থ দুটোরই 'যিনি'। তাবারী এ তাসবীহকে পড়েন তানযীহ হিসেবে। যিনি এই নৌযান আর পশুগুলো আমাদের বশ করে দিয়েছেন, মুশরিকরা তাঁর সম্পর্কে যা বলে, আর ইবাদতে তাঁর সঙ্গে যে মূর্তিগুলোকে শরিক করে, সে সব থেকে তাঁকে পবিত্র ঘোষণা করা।"
          },
          {
            "en": "The surah's own next lines show why that reading fits. 43:15 says that they have assigned to Him a portion of His own servants, and that man is plainly ungrateful; 43:16 to 43:19 then take up the claim that the angels are His daughters. The rider's glorification comes just before that charge, as its answer. Al-Muyassar, for its part, renders the words as al-hamdu lillah, praise be to Allah who made this subject to us.",
            "bn": "সূরার পরের আয়াতগুলোই দেখিয়ে দেয়, তাবারীর এ পাঠ কেন খাপ খায়। ৪৩:১৫ বলে, তারা আল্লাহর বান্দাদের মধ্য থেকে কিছু অংশ তাঁর জন্য সাব্যস্ত করেছে, আর মানুষ স্পষ্টই অকৃতজ্ঞ। এরপর ৪৩:১৬ থেকে ৪৩:১৯ পর্যন্ত আসে ফেরেশতাদের তাঁর কন্যা বলার দাবির কথা। আরোহীর তাসবীহ ঠিক সেই অভিযোগের আগে দাঁড়িয়ে তার জবাব হয়ে আছে। মুয়াসসার আবার কথাগুলোর অর্থ করে আলহামদু লিল্লাহ দিয়ে: সমস্ত প্রশংসা আল্লাহর, যিনি একে আমাদের বশ করে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Muqrinin: Never Its Match",
          "bn": "মুকরিনীন: আমরা এর সমকক্ষ নই"
        },
        "p": [
          {
            "en": "Wa ma kunna lahu muqrinin: and we could not have mastered it. Ibn Kathir glosses muqrinin as muqawimin, able to stand against it: had Allah not made this subject to us, we would have had no power over it. He reports from Ibn 'Abbas, Qatadah, as-Suddi and Ibn Zayd the gloss mutiqin, able to manage it. At-Tabari combines two words, neither able for it nor in control of it, and traces the root: aqrantu li-hadha is said by someone who has become its qirn, its match, and can handle it.",
            "bn": "ওয়া মা কুন্না লাহূ মুকরিনীন: আর আমরা একে আয়ত্তে আনতে পারতাম না। ইবন কাসীর মুকরিনীনের অর্থ করেন মুকাউইমীন, অর্থাৎ এর মোকাবেলায় দাঁড়াতে সক্ষম। আল্লাহ যদি একে আমাদের বশ না করতেন, এর উপর আমাদের কোনো ক্ষমতা থাকত না। ইবন আব্বাস, কাতাদা, সুদ্দী ও ইবন যাইদ থেকে তিনি অর্থ আনেন মুতীকীন, মানে সামলাতে সক্ষম। তাবারী দুটি শব্দ একসঙ্গে বলেন: আমরা এর জন্য সক্ষমও ছিলাম না, এর নিয়ন্ত্রকও ছিলাম না। তিনি শব্দের মূলও দেখান। কেউ কোনো কিছুর কিরন, অর্থাৎ সমকক্ষ হয়ে উঠলে এবং তা সামলাতে পারলে আরবরা বলে, আকরানতু লিহাযা।"
          },
          {
            "en": "At-Tabari's reports give the gloss a voice. Qatadah says: no, by Allah, neither by our hands nor by our strength. Ibn Zayd turns it into an address: we cannot manage it except through You; were it not for You, we would have had no strength over it and could not have borne it. The commentators then differ in shade. Al-Qurtubi gives mutiqin as the view of Ibn 'Abbas and al-Kalbi, and dabitin, keeping it in check, as that of al-Akhfash and Abu 'Ubayda. Al-Baghawi gives mutiqin first and adds, it is said, dabitin.",
            "bn": "তাবারীর বর্ণনাগুলোয় এই অর্থ যেন মুখে উচ্চারিত হয়। কাতাদা বলেন: না, আল্লাহর কসম, না আমাদের হাতে, না আমাদের শক্তিতে। ইবন যাইদ একে ডাকের ভাষায় বলেন: তোমার সাহায্য ছাড়া আমরা একে সামলাতে পারি না। তুমি না থাকলে এর উপর আমাদের কোনো জোর থাকত না, একে বয়েও নিতে পারতাম না। এরপর মুফাসসিরদের মধ্যে অর্থের সূক্ষ্ম তফাত দেখা যায়। কুরতুবী বলেন, মুতীকীন অর্থটা ইবন আব্বাস ও কালবীর মত। আর দাবিতীন, অর্থাৎ বাগে রাখতে সক্ষম, এটা আখফাশ ও আবু উবাইদার মত। বাগাভী আগে মুতীকীন বলেন, তারপর 'বলা হয়' কথাটি জুড়ে দাবিতীন আনেন।"
          },
          {
            "en": "Al-Qurtubi adds a third view, that muqrinin means equals in might and strength, from the saying he is so-and-so's qirn. He relays Ibn as-Sikkit's two accounts of the word's origin: either from iqran, being able, as if one had put the thing in a qarn, a rope, and tied it fast; or from yoking one beast to another on the march. He notes too that a muqrin is also a man overwhelmed by his property, with camels or sheep and no one to help him. As-Sa'di closes the clause: by His kindness and generosity Allah subjected them, made them docile, and made their means easy.",
            "bn": "কুরতুবী তৃতীয় একটি মতও আনেন। মুকরিনীন মানে শক্তি ও সামর্থ্যে সমান, যেমন বলা হয়, সে অমুকের কিরন। ইবনুস সিক্কীত শব্দটির উৎস নিয়ে দুটো ব্যাখ্যা দিয়েছেন, কুরতুবী সেগুলোও তুলে আনেন। এক, ইকরান থেকে, মানে সক্ষম হওয়া, যেন কেউ জিনিসটাকে কারন অর্থাৎ রশিতে বেঁধে শক্ত করে আটকে রেখেছে। দুই, পথ চলার সময় এক পশুকে আরেক পশুর সঙ্গে জুড়ে দেওয়া থেকে। তিনি আরও জানান, মুকরিন সেই লোককেও বলে, যার উট বা ছাগল আছে কিন্তু সাহায্যকারী নেই, সম্পদই তাকে কাবু করে ফেলেছে। সা'দী এ অংশ শেষ করেন এভাবে: আপন দয়া ও উদারতায় আল্লাহ এগুলো বশ করেছেন, পোষ মানিয়েছেন, আর এগুলোর উপায়-উপকরণ সহজ করে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat Close to Danger",
          "bn": "বিপদের কিনারে বসা আসন"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks why the words are taught at this moment. Allah taught what to say on mounting animals here, he notes, and in another verse, on the tongue of Nuh (AS), what to say on boarding ships: in the name of Allah is its sailing and its anchoring (11:41). Then he counts the risks. How many riders have had a beast stumble, shy or bolt, or have fallen from its back and died; how many have been in a ship that broke apart and drowned them.",
            "bn": "এ কথাগুলো ঠিক এই মুহূর্তেই কেন শেখানো হলো, কুরতুবী সে প্রশ্ন তোলেন। তিনি দেখান, এখানে আল্লাহ শিখিয়েছেন পশুর পিঠে চড়ার সময় কী বলতে হবে। আর অন্য এক আয়াতে, নূহ (আঃ)-এর মুখে শিখিয়েছেন নৌকায় ওঠার সময় কী বলতে হবে: আল্লাহর নামে এর চলা এবং এর থামা (১১:৪১)। তারপর তিনি ঝুঁকিগুলো গোনেন। কত আরোহীর পশু হোঁচট খেয়েছে, ভয় পেয়ে বেঁকে বসেছে বা ছুটে পালিয়েছে, কত জন পিঠ থেকে পড়ে মারা গেছে। কত যাত্রী নৌকায় ছিল, নৌকা ভেঙে তারা ডুবে গেছে।"
          },
          {
            "en": "Riding, he reasons, brings a person into contact with the causes of death. So at that moment he is told not to forget his own day: that he will die and return to Allah, with no escape from His decree. He should keep this in heart and on tongue, ready to meet Allah, having set himself right, and wary that this very ride may be, in Allah's knowledge, the cause of his death while he is unaware of it.",
            "bn": "কুরতুবীর যুক্তি হলো, সওয়ারিতে চড়া মানে মৃত্যুর নানা কারণের কাছাকাছি চলে যাওয়া। তাই ঠিক সেই মুহূর্তে তাকে বলা হচ্ছে নিজের দিনটার কথা ভুলো না। একদিন সে মারা যাবে, আল্লাহর কাছে ফিরে যাবে, তাঁর ফয়সালা থেকে পালানোর কোনো পথ নেই। এ কথা সে অন্তরে রাখবে, মুখেও রাখবে। নিজেকে শুধরে নিয়ে আল্লাহর সাক্ষাতের জন্য তৈরি থাকবে। আর সতর্ক থাকবে, আল্লাহর জ্ঞানে হয়তো এই সফরটাই তার মৃত্যুর কারণ, অথচ সে টেরও পাচ্ছে না।"
          },
          {
            "en": "He then relays two stories in which the verse's own word comes back as a boast. From Sulayman ibn Yasar, through al-Mawardi: a party on a journey said the verse whenever they mounted, but one man, on a she-camel so thin she would not stir, said, as for me, I am muqrin for this one; she bucked and broke his neck. A second, through Ibn al-'Arabi, has a Bedouin say the same of his young camel, with the same end. They are anecdotes, not hadith. After them comes the remark that a servant should not drop these words, though saying them aloud is not obligatory.",
            "bn": "এরপর কুরতুবী দুটো ঘটনা আনেন, যেখানে আয়াতেরই শব্দটা অহংকারের বুলি হয়ে ফিরে আসে। প্রথমটা সুলাইমান ইবন ইয়াসার থেকে, মাওয়ার্দীর সূত্রে। এক কাফেলা সফরে ছিল, সওয়ারিতে উঠলেই তারা আয়াতটি পড়ত। তাদের একজন ছিল এমন এক উটনীর পিঠে, যেটা এত রোগা যে নড়তেই চাইত না। লোকটা বলল, আমি তো এটার জন্য মুকরিন। উটনী লাফিয়ে উঠে তাকে ফেলে দিল, তার ঘাড় ভেঙে গেল। দ্বিতীয়টা ইবনুল আরাবীর সূত্রে: এক বেদুইন তার বাচ্চা উট সম্পর্কে একই কথা বলেছিল, পরিণামও একই। এগুলো ঘটনা, হাদীস নয়। এরপর বলা হয়, বান্দার এ কথাগুলো ছেড়ে দেওয়া উচিত নয়, যদিও মুখে বলা ফরজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road After This Road",
          "bn": "এই পথের পরের পথ"
        },
        "p": [
          {
            "en": "The rider's words do not stop at the end of 43:13. The next verse completes them: wa inna ila rabbina la-munqalibun, and to our Lord we will surely return. At-Tabari, on 43:14, reads it as a further thing they are to say: that after our death we are going to Him and returning. Al-Muyassar gives the same sense. The ride that has only just begun is already followed by the last return.",
            "bn": "আরোহীর কথাগুলো ৪৩:১৩-এর শেষে এসে থামে না। পরের আয়াত সেগুলো পূর্ণ করে: ওয়া ইন্না ইলা রাব্বিনা লামুনকালিবূন, আর আমরা অবশ্যই আমাদের রবের কাছে ফিরে যাব। ৪৩:১৪-এর ব্যাখ্যায় তাবারী একে পড়েন আরও একটি কথা হিসেবে, যা তাদের বলতে বলা হয়েছে: মৃত্যুর পর আমরা তাঁর দিকেই চলেছি, তাঁর কাছেই ফিরছি। মুয়াসসারও একই অর্থ দেয়। যে সফর সবে শুরু হলো, তার ঠিক পেছনেই এসে দাঁড়ায় শেষ ফিরে যাওয়া।"
          },
          {
            "en": "Ibn Kathir names the link. To Him, he says, is our greatest journey, sayruna al-akbar. This belongs to a pattern in which the journey of this world is used to draw attention to the journey of the Hereafter. He gives two parallels: worldly provision points to the provision of the Hereafter in take provision, and the best provision is taqwa (2:197), and worldly clothing to the clothing of the Hereafter in the raiment of taqwa, that is better (7:26). Al-Qurtubi's reasoning arrives at the same place from the side of danger: the mount may carry its rider to his death.",
            "bn": "ইবন কাসীর সম্পর্কটা নাম ধরে বলেন। তাঁর ভাষায়, তাঁর দিকেই আমাদের সবচেয়ে বড় সফর, সাইরুনাল আকবার। কুরআনের একটা ধারা আছে, যেখানে দুনিয়ার সফর দেখিয়ে আখিরাতের সফরের দিকে মনোযোগ ফেরানো হয়। এটা সেই ধারারই অংশ। তিনি দুটি মিল দেখান। দুনিয়ার পাথেয় আখিরাতের পাথেয়ের কথা মনে করায়: পাথেয় সঙ্গে নাও, আর সবচেয়ে ভালো পাথেয় তাকওয়া (২:১৯৭)। দুনিয়ার পোশাক মনে করায় আখিরাতের পোশাক: আর তাকওয়ার পোশাক, সেটাই উত্তম (৭:২৬)। কুরতুবী একই জায়গায় পৌঁছান বিপদের দিক থেকে: বাহনটাই হয়তো আরোহীকে তার মৃত্যুর দিকে নিয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ali in the Stirrup",
          "bn": "রিকাবে আলী (রাঃ)-এর পা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ibn Kathir both bring a report of these words in use. In the wording of Jami' at-Tirmidhi (3446), 'Ali ibn Rabi'ah said: I witnessed 'Ali when an animal was brought to him to ride. When he placed his foot in the stirrup he said, In the name of Allah, three times. When he had settled on its back he said, Praise be to Allah. Then he said: Glory to Him who has made this subject to us, and we could not have mastered it; and to our Lord we will surely return.",
            "bn": "এ কথাগুলো বাস্তবে কীভাবে বলা হতো, কুরতুবী ও ইবন কাসীর দুজনেই তার একটি বর্ণনা আনেন। জামে তিরমিযীর (৩৪৪৬) ভাষায়, আলী ইবন রাবীআ বলেন: আমি উপস্থিত ছিলাম, যখন আলী (রাঃ)-এর কাছে চড়ার জন্য একটি পশু আনা হলো। রিকাবে পা রেখে তিনি তিনবার বললেন, বিসমিল্লাহ। পিঠে ঠিকমতো বসে বললেন, আলহামদু লিল্লাহ। তারপর বললেন: পবিত্র তিনি, যিনি একে আমাদের বশ করে দিয়েছেন, আমরা একে আয়ত্তে আনতে পারতাম না। আর আমরা অবশ্যই আমাদের রবের কাছে ফিরে যাব।"
          },
          {
            "en": "Then he said Praise be to Allah three times and Allah is greatest three times: Glory be to You, I have wronged myself, so forgive me, for none forgives sins but You. Then he laughed. I said: What made you laugh, O Commander of the Believers? He said: I saw the Messenger of Allah ﷺ do as I did, then he laughed, and I said: What made you laugh, O Messenger of Allah? He said: Your Lord delights in His servant when he says, My Lord, forgive me my sins; none forgives sins but You. At-Tirmidhi graded it hasan sahih.",
            "bn": "এরপর তিনি তিনবার আলহামদু লিল্লাহ আর তিনবার আল্লাহু আকবার বললেন: তুমি পবিত্র, আমি নিজের উপর জুলুম করেছি, আমাকে মাফ করো, তুমি ছাড়া কেউ গুনাহ মাফ করে না। তারপর তিনি হাসলেন। আমি বললাম, আমীরুল মুমিনীন, আপনি হাসলেন কেন? তিনি বললেন: আমি রাসূলুল্লাহ ﷺ-কে ঠিক এমন করতে দেখেছি, তারপর তিনি হেসেছিলেন। আমি বলেছিলাম, হে আল্লাহর রাসূল, আপনি হাসলেন কেন? তিনি বলেছিলেন: তোমার রব তাঁর বান্দার উপর খুশি হন, যখন সে বলে, হে আমার রব, আমার গুনাহ মাফ করো, তুমি ছাড়া কেউ গুনাহ মাফ করে না। তিরমিযী একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Before the Formula",
          "bn": "মুখস্থ বুলির আগে হামদ"
        },
        "p": [
          {
            "en": "At-Tabari records how the early generations kept the words from going stale. Abu Mijlaz said the verse on mounting, and a man of the Prophet's household, whom Sufyan named as al-Hasan ibn 'Ali, asked whether that was how he had been told. Say first, he said: praise be to Allah who guided us to Islam, who favoured us with Muhammad ﷺ, who placed us in the best community; then you have remembered great favours, and then the verse. Tawus would begin: O Allah, this is from Your grace and bounty.",
            "bn": "প্রথম যুগের মানুষেরা কথাগুলোকে কীভাবে প্রাণবন্ত রাখতেন, তাবারী তা লিখে রেখেছেন। আবু মিজলায সওয়ারিতে উঠে আয়াতটি পড়লেন। নবী ﷺ-এর পরিবারের এক ব্যক্তি শুনলেন, সুফিয়ান বলেছেন তিনি হাসান ইবন আলী (রাঃ)। তিনি জিজ্ঞেস করলেন, তোমাকে কি এভাবেই বলতে বলা হয়েছে? আগে বলো: সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের ইসলামের পথ দেখিয়েছেন, মুহাম্মাদ ﷺ-কে দিয়ে আমাদের উপর অনুগ্রহ করেছেন, আর আমাদের শ্রেষ্ঠ উম্মতের অন্তর্ভুক্ত করেছেন। এতে তুমি বড় বড় নিয়ামত স্মরণ করলে, এরপর আয়াতটি পড়ো। তাউস শুরু করতেন এভাবে: হে আল্লাহ, এটা তোমার অনুগ্রহ ও দান।"
          },
          {
            "en": "Few readers now mount a camel, but the moment the verse marks still comes on every journey: the seat is found and something larger than us takes our weight. Ma'arif al-Qur'an holds that we could not have mastered it applies to made vehicles too, since Allah created their materials and properties and gave the mind its ability to find them. The practice is simple. Settle, name the favour, admit the weakness, glorify Him, and remember which road comes after this road.",
            "bn": "আজকাল খুব কম পাঠকই উটের পিঠে চড়েন। কিন্তু আয়াতটি যে মুহূর্তটা চিনিয়ে দেয়, তা প্রতিটি সফরেই আসে। আসন খুঁজে বসি, আর আমাদের চেয়ে অনেক বড় কিছু আমাদের ভার তুলে নেয়। মাআরিফুল কুরআনের মতে, 'আমরা একে আয়ত্তে আনতে পারতাম না' কথাটা মানুষের বানানো বাহনের বেলায়ও খাটে। কারণ এগুলোর উপাদান আর সেগুলোর গুণাগুণ আল্লাহই সৃষ্টি করেছেন, আর সেগুলো খুঁজে বের করার বুদ্ধিও তিনিই দিয়েছেন। কাজটা সহজ। বসে থিতু হোন, অনুগ্রহের কথা মুখে আনুন, নিজের অক্ষমতা স্বীকার করুন, তাঁর পবিত্রতা ঘোষণা করুন। আর মনে রাখুন, এই পথের পরে কোন পথ আসছে।"
          }
        ]
      }
    ]
  },
  "43:15": {
    "sections": [
      {
        "h": {
          "en": "Thanks Taught, Then a Portion",
          "bn": "শুকরিয়ার পাঠ, তারপর ভাগ"
        },
        "p": [
          {
            "en": "Wa ja'alu lahu min 'ibadihi juz'an: and they assigned to Him, from His servants, a portion. The verse arrives straight after a run of favours. In 43:9 the associators admit that the Mighty, the Knowing created the heavens and the earth. Then 43:10 to 43:12 count the earth laid out, rain sent down in measure, the pairs of creation, ships and livestock to ride, and 43:13 and 43:14 give the rider words of glory and of return. Then a single wa turns the passage around.",
            "bn": "ওয়া জা'আলূ লাহূ মিন 'ইবাদিহী জুয'আন: আর তারা তাঁর বান্দাদের মধ্য থেকে তাঁর জন্য একটা অংশ ঠিক করে নিল। আয়াতটি আসে একের পর এক নিয়ামতের বর্ণনার ঠিক পরে। ৪৩:৯ আয়াতে মুশরিকরা নিজেরাই মানে, আসমান ও জমিন সৃষ্টি করেছেন মহাপরাক্রমশালী, মহাজ্ঞানী। ৪৩:১০ থেকে ৪৩:১২ গুনিয়ে দেয় বিছানো জমিন, মেপে নামানো বৃষ্টি, সৃষ্টির জোড়া, চড়ার নৌকা আর পশু। ৪৩:১৩ ও ৪৩:১৪ আরোহীকে শেখায় তাসবীহ আর প্রত্যাবর্তনের কথা। তারপর ছোট্ট একটা ওয়া দিয়ে পুরো আলোচনার দিক ঘুরে যায়।"
          },
          {
            "en": "Al-Qurtubi, in a passage he quotes from az-Zamakhshari, ties the verse back to 43:9. If you ask them about the Creator of the heavens and the earth, they will acknowledge Him; and yet, along with that acknowledgement, they have assigned Him a portion of His servants, and so described Him with the attributes of created things. The confession and the claim come from one mouth. The surah has just taught a believer to meet a favour with subhana, glory to Him. Here it reports a people who met the same favours with a portion.",
            "bn": "কুরতুবী এখানে যামাখশারীর একটি বক্তব্য উদ্ধৃত করেন, যা আয়াতটিকে ৪৩:৯-এর সঙ্গে জুড়ে দেয়। আসমান-জমিনের স্রষ্টা কে, তাদের জিজ্ঞেস করলে তারা তাঁকে স্বীকার করবেই। অথচ সেই স্বীকৃতির পাশাপাশিই তারা তাঁর বান্দাদের একাংশকে তাঁর অংশ বানিয়েছে, আর এভাবে তাঁকে সৃষ্টির গুণে গুণান্বিত করেছে। স্বীকারোক্তি আর দাবি, দুটোই বেরোচ্ছে একই মুখ থেকে। সূরাটি এইমাত্র মুমিনকে শিখিয়েছে, নিয়ামত পেলে বলো সুবহানা, পবিত্র তিনি। আর এখানে শোনায় এমন লোকদের কথা, যারা একই নিয়ামতের জবাব দিল আল্লাহর জন্য ভাগ বানিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Assigned by Saying So",
          "bn": "মুখের কথায় বণ্টন"
        },
        "p": [
          {
            "en": "Ja'alu does not mean they produced anything. Al-Baghawi explains the verb here as hukm, ruling on a thing, and qawl, saying it, as in the sentence ja'altu Zaydan afdala an-nas: I made Zayd the best of people, meaning I described him so and declared it. Nothing in the world changed when they spoke. A share was carved out only in their speech. That matters for what follows, because a claim made by saying can be answered by asking where the saying came from.",
            "bn": "জা'আলূ মানে এখানে কিছু তৈরি করা নয়। বাগাভী বলেন, এ ক্রিয়ার অর্থ এখানে হুকুম আর কওল, অর্থাৎ কোনো কিছুর ব্যাপারে রায় দেওয়া ও তা বলা। যেমন কেউ বলে জা'আলতু যাইদান আফদালান নাস, আমি যায়েদকে মানুষের মধ্যে শ্রেষ্ঠ বানালাম। মানে, তাকে এমন বলে বর্ণনা করলাম আর সেই রায় দিলাম। তাদের কথায় দুনিয়ার কিছুই বদলায়নি। ভাগটা কাটা হয়েছে শুধু তাদের মুখে। পরের আলোচনার জন্য কথাটা জরুরি। যে দাবি কেবল বলার মাধ্যমে তৈরি, তার জবাবে প্রশ্ন করা যায়: এ কথা এল কোথা থেকে?"
          },
          {
            "en": "What, then, did they assign? At-Tabari's gloss is that these associators made for Allah, out of His creation, a nasib, a share, and that this was their saying of the angels that they are the daughters of Allah. The Muyassar repeats the same sentence almost word for word. Al-Baghawi gives the noun two glosses together, nasib and ba'd, a share and a part. Notice where the verse locates that share: min 'ibadihi, from His servants. The thing they handed to Him as His own was already named, in the same breath, as His servants.",
            "bn": "তাহলে তারা কী বণ্টন করল? তাবারীর ব্যাখ্যা: এই মুশরিকরা আল্লাহর সৃষ্টির মধ্য থেকে তাঁর জন্য একটা নাসীব, অর্থাৎ ভাগ ঠিক করেছিল। আর সেটা হলো ফেরেশতাদের সম্পর্কে তাদের এই কথা যে, তারা আল্লাহর কন্যা। মুয়াসসার প্রায় হুবহু একই বাক্য বলে। বাগাভী শব্দটির দুটি অর্থ একসঙ্গে দেন: নাসীব আর বা'দ, ভাগ আর অংশ। খেয়াল করুন, আয়াত ভাগটাকে কোথা থেকে নেওয়া বলছে: মিন 'ইবাদিহী, তাঁর বান্দাদের মধ্য থেকে। যাদেরকে তারা আল্লাহর নিজস্ব অংশ বানাল, আয়াত একই নিঃশ্বাসে তাদের নাম দিয়েছে তাঁর বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "Daughters, or an Equal?",
          "bn": "কন্যা, নাকি সমকক্ষ?"
        },
        "p": [
          {
            "en": "The early commentators did not agree on what juz' points to. At-Tabari, after giving his own gloss, says the people of interpretation spoke along the same lines, and he brings Mujahid, who said: a child, and daughters, from among the angels. From as-Suddi he brings a single word: the daughters. On this reading the portion is the angels, declared to be Allah's daughters, and the verse opens the subject that 43:16 to 43:19 go on to press.",
            "bn": "জুয' দিয়ে ঠিক কী বোঝানো হয়েছে, প্রথম যুগের মুফাসসিররা তাতে একমত হননি। তাবারী নিজের ব্যাখ্যা দিয়ে বলেন, তাফসীরকারেরা এভাবেই বলেছেন। প্রমাণে আনেন মুজাহিদকে, যিনি বলেছেন: সন্তান, ফেরেশতাদের মধ্য থেকে কন্যা। সুদ্দী থেকে আনেন একটিমাত্র শব্দ: কন্যারা। এই ব্যাখ্যায় অংশটা হলো ফেরেশতারা, যাদেরকে আল্লাহর কন্যা বলে ঘোষণা করা হয়েছিল। আর আয়াতটি সেই প্রসঙ্গের সূচনা করে, যা ৪৩:১৬ থেকে ৪৩:১৯ আরও জোর দিয়ে এগিয়ে নেয়।"
          },
          {
            "en": "Then at-Tabari adds: others said that juz' here means 'adl, an equal. He gives it from Qatadah through two chains, in the same two words both times: that is, an equal. Al-Qurtubi puts Qatadah's gloss first in his own entry and explains what it refers to: whatever was worshipped besides Allah. On this reading the portion is a partner set beside Him, a rival given a share of His worship, rather than a child ascribed to Him. Neither at-Tabari nor al-Qurtubi argues the second reading away.",
            "bn": "তারপর তাবারী যোগ করেন: অন্যরা বলেছেন, এখানে জুয' মানে 'আদল, অর্থাৎ সমকক্ষ। কথাটি তিনি কাতাদা থেকে দুটি সনদে আনেন, দুবারই একই দুই শব্দে: অর্থাৎ সমকক্ষ। কুরতুবী নিজের আলোচনায় কাতাদার এ ব্যাখ্যাই প্রথমে রাখেন এবং বুঝিয়ে দেন এর লক্ষ্য কী: আল্লাহকে ছেড়ে যার যার ইবাদত করা হয়েছে। এই ব্যাখ্যায় অংশটা আল্লাহর প্রতি আরোপিত কোনো সন্তান নয়। বরং তাঁর পাশে দাঁড় করানো এক শরীক, যাকে তাঁর ইবাদতের ভাগ দেওয়া হয়েছে। তাবারী বা কুরতুবী কেউই দ্বিতীয় ব্যাখ্যাটি খণ্ডন করেননি।"
          },
          {
            "en": "Ibn Kathir reads the verse beside two others, one about partners and one about daughters. He begins with 6:136, where the associators set aside for Allah a share of the crops and livestock He created and another share for their partners. Then he adds that in the same way, of the two kinds of offspring, sons and daughters, they assigned to Him daughters, citing 53:21 and 53:22: is the male for you and for Him the female? That, then, is an unjust division. Read either way, the verse condemns the same act: dividing up for Him what is wholly His.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন আরও দুটি আয়াতের পাশে রেখে, একটি শরীক নিয়ে, অন্যটি কন্যা নিয়ে। তিনি শুরু করেন ৬:১৩৬ দিয়ে। সেখানে মুশরিকরা আল্লাহর সৃষ্টি করা ফসল আর গবাদিপশু থেকে একটা ভাগ রাখত আল্লাহর জন্য, আরেকটা ভাগ নিজেদের শরীকদের জন্য। তারপর বলেন, একইভাবে সন্তানের দুই ধরন, ছেলে আর মেয়ের মধ্যে তারা আল্লাহর জন্য রাখল মেয়েদের। প্রমাণ দেন ৫৩:২১ ও ৫৩:২২ দিয়ে: তোমাদের জন্য পুত্র আর তাঁর জন্য কন্যা? তাহলে তো এটা বড়ই অন্যায় বণ্টন। যে ব্যাখ্যাই ধরা হোক, আয়াত একই কাজের নিন্দা করে: যা পুরোপুরি তাঁর, তাকেই ভাগ করে তাঁকে একটা অংশ দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word the Lexicographers Contested",
          "bn": "একটি শব্দ নিয়ে ভাষাবিদদের বিরোধ"
        },
        "p": [
          {
            "en": "A second dispute concerns the word itself. Al-Qurtubi relays from az-Zajjaj and al-Mubarrad that juz' here means the daughters, and from al-Mawardi that, among the scholars of Arabic, juz' is the name for daughters. Al-Mawardi supports this with a verb, ajza'at al-mar'a, said of a woman when she bore daughters, and with a line of poetry: if a woman bears daughters one day, it is no wonder, for a free-born mother of sons sometimes bears daughters too.",
            "bn": "দ্বিতীয় বিরোধ শব্দটি নিয়েই। কুরতুবী যাজ্জাজ ও মুবাররাদ থেকে বর্ণনা করেন যে, এখানে জুয' মানে কন্যারা। আর মাওয়ার্দী থেকে বর্ণনা করেন, আরবি ভাষাবিদদের কাছে জুয' কন্যাদেরই নাম। মাওয়ার্দী এর পক্ষে একটি ক্রিয়াপদ দেখান: আজযা'আতিল মার'আহ, অর্থাৎ নারীটি কন্যা জন্ম দিল। সঙ্গে একটি কবিতার চরণও আনেন: কোনো নারী যদি কোনোদিন কন্যা জন্ম দেয়, তাতে আশ্চর্যের কিছু নেই। পুত্রসন্তানের সম্ভ্রান্ত মা-ও কখনো কখনো কন্যা জন্ম দেন।"
          },
          {
            "en": "Al-Qurtubi then sets az-Zamakhshari's verdict beside it, in strong words: among the novelties of the commentaries is explaining juz' as females and claiming that this is its meaning in the Arabs' language. That, he says, is nothing but a lie against the Arabs, a recently made-up usage; then they derived the verb ajza'at from it and composed verses for it. Al-Qurtubi leaves the two positions standing side by side. His text also records that juz'an was read with two dammas, as juzu'an.",
            "bn": "এরপর কুরতুবী এর পাশে রাখেন যামাখশারীর কড়া রায়। তাফসীরের নতুন উদ্ভাবনগুলোর একটি হলো জুয'-কে নারী অর্থে ব্যাখ্যা করা এবং দাবি করা যে আরবদের ভাষায় এটাই এর অর্থ। তাঁর মতে এটা আরবদের নামে মিথ্যা ছাড়া কিছু নয়, সদ্য বানানো এক প্রয়োগ। তারপর এ থেকে আজযা'আত ক্রিয়াটি গড়ে নেওয়া হয়েছে, আর তার সমর্থনে কবিতাও রচনা করা হয়েছে। কুরতুবী দুটো মতই পাশাপাশি রেখে দেন, কোনোটির পক্ষ নেন না। তাঁর লেখায় এটাও আছে যে জুয'আন শব্দটি দুই পেশ দিয়ে জুযু'আন রূপেও পড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Servant and Part Cannot Meet",
          "bn": "বান্দা কখনো অংশ নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as an exposure of how ugly the associators' claim was: they ascribed a child to Allah, who is the One, the Unique, as-Samad, who has taken neither consort nor child and has no equal. That claim, he says, is false on several counts. The first is that all of creation are His servants, and servanthood rules out being born of Him. The verse's own phrase, min 'ibadihi, already carries the answer inside the charge.",
            "bn": "সা'দী আয়াতটিকে পড়েন মুশরিকদের কথাটা কত জঘন্য, তা উন্মোচন হিসেবে। তারা আল্লাহর সন্তান আছে বলে দাবি করেছিল। অথচ তিনি এক ও একমাত্র, অদ্বিতীয়, আস-সামাদ। তিনি কোনো স্ত্রী বা সন্তান গ্রহণ করেননি, তাঁর সমকক্ষও কেউ নেই। সা'দী বলেন, দাবিটা কয়েক দিক থেকে বাতিল। প্রথম দিক: গোটা সৃষ্টিই তাঁর বান্দা, আর বান্দা হওয়া মানেই তাঁর থেকে জন্ম নেওয়া অসম্ভব। আয়াতের নিজের শব্দ মিন 'ইবাদিহী অভিযোগের ভেতরেই জবাবটা বহন করছে।"
          },
          {
            "en": "His second count rests on the word juz'. A child is a part of its parent, he writes, while Allah is distinct from His creation and unlike them in His attributes and the marks of His majesty; so for Him to have a child is impossible. Al-Qurtubi's quotation from az-Zamakhshari makes the same link: they made the angels a part of Him, as a child is a piece of its father. The word the associators' claim required is the word that undoes it.",
            "bn": "তাঁর দ্বিতীয় যুক্তি জুয' শব্দটির উপর দাঁড়ানো। তিনি লেখেন, সন্তান তো পিতামাতারই অংশ। অথচ আল্লাহ তাঁর সৃষ্টি থেকে সম্পূর্ণ আলাদা, নিজের গুণাবলি আর মহিমার বৈশিষ্ট্যে তাদের থেকে ভিন্ন। কাজেই তাঁর সন্তান থাকা অসম্ভব। কুরতুবী যামাখশারী থেকে যে বক্তব্য উদ্ধৃত করেন, তাতেও একই যোগসূত্র: তারা ফেরেশতাদেরকে তাঁর অংশ বানিয়েছিল, যেমন সন্তান পিতার দেহের এক টুকরো। মুশরিকদের দাবির জন্য যে শব্দ লাগে, সেই শব্দই দাবিটাকে ভেঙে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the argument out in logical terms. Juz' here means offspring, it says, and naming it a part rather than a child exposes the fallacy: had Allah any offspring, it would be His part, and whatever is made of parts depends on them for its existence, which would make Him dependent, and dependence of any kind is out of the question for Him. Al-Qurtubi's entry, just after the gloss of az-Zajjaj and al-Mubarrad, makes a related point: whoever could create the heavens and the earth needs nothing to lean on or to keep Him company, since that is an attribute of deficiency.",
            "bn": "মাআরিফুল কুরআন যুক্তিটাকে আরও খুলে বলে। এখানে জুয' মানে সন্তান। সন্তান না বলে অংশ বলার মধ্যেই দাবির ভ্রান্তি ধরা পড়ে। আল্লাহর যদি সন্তান থাকত, তাহলে সে হতো তাঁর অংশ। আর যা কিছু অংশ দিয়ে গঠিত, নিজের অস্তিত্বের জন্য তা অংশগুলোর মুখাপেক্ষী। তাতে তিনিও মুখাপেক্ষী হয়ে পড়েন, অথচ কোনো ধরনের মুখাপেক্ষিতা তাঁর ক্ষেত্রে কল্পনাও করা যায় না। কুরতুবীর আলোচনায়ও, যাজ্জাজ ও মুবাররাদের ব্যাখ্যার ঠিক পরে, কাছাকাছি কথা আছে: যিনি আসমান-জমিন সৃষ্টি করতে পারেন, ভর দেওয়ার বা সঙ্গ পাওয়ার জন্য তাঁর কিছুরই প্রয়োজন নেই। কারণ এমন প্রয়োজন অপূর্ণতার লক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Scale, Not the Qur'an's",
          "bn": "পাল্লাটা তাদের, কুরআনের নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic says that of the two kinds, sons and daughters, they assigned to Him the kind they held meaner and lower, the daughters; the abridged English adds the words in their eyes. The valuation was theirs. The Qur'an does not adopt it. It turns it against them: in 53:22 it calls their arrangement qisma diza, an unjust division, because they gave Him what they would not accept for themselves. The next verses, 43:16 to 43:18, press the same contradiction, and 16:58 and 16:59 describe that same darkened face.",
            "bn": "ইবন কাসীরের আরবি পাঠে আছে, ছেলে আর মেয়ে, এই দুই ভাগের মধ্যে যেটাকে তারা নিচু ও কম দামি মনে করত, সেটাই আল্লাহর জন্য রাখল, অর্থাৎ মেয়েদের। সংক্ষিপ্ত ইংরেজি সংস্করণ সঙ্গে জুড়ে দেয়: তাদের চোখে। এ মূল্যায়ন তাদের, কুরআন তা গ্রহণ করে না। বরং তাদের বিরুদ্ধেই তা ঘুরিয়ে দেয়। ৫৩:২২ আয়াতে এই বণ্টনকে বলা হয়েছে কিসমাতুন দীযা, অন্যায় ভাগাভাগি। কারণ যা তারা নিজেদের জন্য মানত না, তা-ই দিল তাঁকে। পরের আয়াতগুলো, ৪৩:১৬ থেকে ৪৩:১৮, এই স্ববিরোধিতাকে আরও চেপে ধরে। আর ১৬:৫৮ ও ১৬:৫৯ বর্ণনা করে সেই কালো হয়ে যাওয়া মুখেরই ছবি।"
          },
          {
            "en": "This needs saying firmly. The verse rebukes a claim about Allah and the contempt for daughters that the claim traded on. It ranks no girl below a boy and passes no verdict on women; the low opinion belongs to the people it condemns. The verse describes what certain associators said and felt, and it licenses nothing against any living person or community. Above all it licenses no slighting of a daughter, a sister or a wife. Whoever reads it that way has taken up the very scale the verse breaks.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি আল্লাহ সম্পর্কে একটি দাবির নিন্দা করে, আর সেই দাবির পেছনে কন্যাদের প্রতি যে তাচ্ছিল্য কাজ করছিল, তারও নিন্দা করে। কোনো মেয়েকে ছেলের চেয়ে নিচে রাখে না, নারীদের সম্পর্কে কোনো রায়ও দেয় না। হীন ধারণাটা তাদেরই, যাদের আয়াত নিন্দা করছে। আয়াতটি কিছু মুশরিকের কথা আর মনোভাবের বর্ণনা দেয় মাত্র। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। সবচেয়ে বড় কথা, মেয়ে, বোন বা স্ত্রীকে ছোট করার কোনো অনুমতি এতে নেই। কেউ যদি এভাবে পড়ে, তবে সে সেই পাল্লাই হাতে তুলে নিল, যা আয়াতটি ভেঙে দিয়েছে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A general narration, not attached to this verse, gives the opposite scale. Muslim records in his Sahih (2631), from Anas ibn Malik, that the Messenger of Allah ﷺ said: whoever provides for two girls until they come of age, he and I will come on the Day of Resurrection, and he joined his fingers together. In this passage a daughter's birth darkens a face (43:17); in that narration, raising her brings a person near to the Prophet ﷺ.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, ঠিক উল্টো পাল্লা দেখায়। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২৬৩১) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: যে ব্যক্তি দুটি মেয়ের ভরণপোষণ করে তাদের বালেগ হওয়া পর্যন্ত, কিয়ামতের দিন সে আর আমি আসব। এই বলে তিনি আঙুলগুলো একসঙ্গে মিলিয়ে দেখালেন। এই আয়াতগুচ্ছে মেয়ের জন্মের খবরে মুখ কালো হয়ে যায় (৪৩:১৭)। আর ওই বর্ণনায় মেয়েকে লালনপালন করা মানুষকে নবী ﷺ-এর কাছে পৌঁছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kafur, and Plainly So",
          "bn": "কাফূর, তাও প্রকাশ্যে"
        },
        "p": [
          {
            "en": "Inna al-insana la-kafurun mubin: indeed, man is plainly ungrateful. Who is meant by man? Al-Qurtubi and al-Baghawi both say: the disbeliever. Al-Baghawi glosses kafur as juhud, a denier of the favours of Allah, and mubin as zahir al-kufran, open in his ingratitude. Al-Qurtubi gives mubin as muzhir al-kufr, showing his denial openly. The Muyassar keeps the word general: man is a denier of the favours his Lord has given him, making his denial and disbelief plain.",
            "bn": "ইন্নাল ইনসানা লাকাফূরুম মুবীন: নিশ্চয়ই মানুষ স্পষ্ট অকৃতজ্ঞ। এখানে মানুষ বলতে কে? কুরতুবী ও বাগাভী দুজনেই বলেন: কাফির। বাগাভী কাফূর-এর অর্থ করেন জুহূদ, অর্থাৎ আল্লাহর নিয়ামত অস্বীকারকারী। আর মুবীন-এর অর্থ করেন যাহিরুল কুফরান, যার অকৃতজ্ঞতা খোলাখুলি। কুরতুবী মুবীন-এর ব্যাখ্যা দেন মুযহিরুল কুফর, যে নিজের অস্বীকার প্রকাশ করে। মুয়াসসার শব্দটিকে সাধারণ অর্থেই রাখে: মানুষ তার রবের দেওয়া নিয়ামতগুলো অস্বীকার করে, আর নিজের অস্বীকার ও কুফর প্রকাশ্যে দেখায়।"
          },
          {
            "en": "Al-Qurtubi then gives a short saying of al-Hasan: he counts the calamities and forgets the favours. The Muyassar ends its entry with the same words, unattributed. The phrase widens the verse's charge without blunting it. Ascribing a child or a partner to Allah is ingratitude at the root, a wrong picture of the Giver. Counting only the losses is the same failure in daily form, a ledger kept on one side. A reader who stands clear of the first can still find himself in the second.",
            "bn": "এরপর কুরতুবী হাসানের একটি ছোট্ট উক্তি আনেন: সে বিপদগুলো গুনে রাখে, আর নিয়ামতগুলো ভুলে যায়। মুয়াসসারও নিজের আলোচনা শেষ করে এই কথাগুলো দিয়েই, কারও নাম না নিয়ে। কথাটা আয়াতের অভিযোগকে ভোঁতা করে না, বরং আরও বিস্তৃত করে। আল্লাহর প্রতি সন্তান বা শরীক আরোপ করা অকৃতজ্ঞতার একেবারে গোড়া, দাতার সম্পর্কেই ভুল ধারণা। আর শুধু লোকসান গোনা একই ব্যর্থতার রোজকার রূপ, যেন খাতার এক পাশই কেবল লেখা হয়। প্রথমটি থেকে মুক্ত পাঠকও দ্বিতীয়টির মধ্যে নিজেকে খুঁজে পেতে পারেন।"
          },
          {
            "en": "The Qur'an uses this closing sentence elsewhere, and it comes after favours each time. In 22:66, after He gave you life, then causes you to die, then gives you life again: indeed, man is ungrateful. In 14:34, after if you count the favour of Allah, you could not number it: indeed, man is most unjust, most ungrateful. In 100:6 the charge is made directly: man, to his Lord, is ungrateful. Here it follows the earth, the rain, the pairs and the mounts, and a portion carved out for Him.",
            "bn": "কুরআনের অন্য জায়গাতেও এই সমাপনী বাক্য এসেছে, আর প্রতিবারই নিয়ামতের বর্ণনার পরে। ২২:৬৬ আয়াতে, তিনি তোমাদের জীবন দিয়েছেন, তারপর মৃত্যু দেবেন, তারপর আবার জীবিত করবেন, এ কথার পরে আসে: নিশ্চয়ই মানুষ অকৃতজ্ঞ। ১৪:৩৪ আয়াতে, আল্লাহর নিয়ামত গুনতে চাইলে তোমরা গুনে শেষ করতে পারবে না, এরপর আসে: নিশ্চয়ই মানুষ বড়ই জালিম, বড়ই অকৃতজ্ঞ। ১০০:৬ আয়াতে অভিযোগটা সরাসরি: মানুষ তার রবের প্রতি অকৃতজ্ঞ। আর এখানে বাক্যটি আসে জমিন, বৃষ্টি, জোড়া আর বাহনের পরে, আর তাঁর জন্য কেটে রাখা এক ভাগের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping the Other Column",
          "bn": "খাতার অন্য পাশটা"
        },
        "p": [
          {
            "en": "What does the verse ask of a reader who would never call an angel the daughter of Allah? First, to let the picture of Allah come only from what He says of Himself. The associators reasoned from their own households: sons were prized, so a share of daughters seemed fitting for Him. Every time we project our own wants and dislikes onto Him, we repeat their method on a smaller scale. Second, to keep the other column of the ledger, the column the verse says man forgets.",
            "bn": "যে পাঠক কখনো ফেরেশতাকে আল্লাহর কন্যা বলবেন না, তাঁর কাছে আয়াতটি কী চায়? প্রথমত, আল্লাহ সম্পর্কে ধারণা যেন আসে কেবল তিনি নিজের ব্যাপারে যা বলেছেন সেখান থেকে। মুশরিকরা যুক্তি সাজিয়েছিল নিজেদের ঘরের হিসাব থেকে: ছেলেদের দাম বেশি, তাই মেয়েদের ভাগটা তাঁর জন্য মানানসই মনে হয়েছিল। যখনই আমরা নিজেদের পছন্দ-অপছন্দ তাঁর উপর চাপাই, ছোট পরিসরে হলেও তাদের পদ্ধতিরই পুনরাবৃত্তি করি। দ্বিতীয়ত, খাতার অন্য পাশটাও লিখে রাখা, যে পাশের কথা আয়াত বলছে মানুষ ভুলে যায়।"
          },
          {
            "en": "The surah has already given the practice. When something carries you, settle, remember your Lord's favour, say glory to Him who made this subject to us, and remember the return (43:13 and 43:14). That is the opposite of a portion carved out for others: the whole favour handed back to its Giver. Tonight, before listing what went wrong, name three things that carried you today. The verse ends on man's ingratitude, but the passage around it shows the way out of it.",
            "bn": "সূরাটি অনুশীলনের পথ আগেই দেখিয়ে দিয়েছে। কোনো কিছু যখন আপনাকে বয়ে নেয়, স্থির হয়ে বসুন, রবের নিয়ামত মনে করুন, বলুন: পবিত্র তিনি, যিনি এটাকে আমাদের বশে এনে দিয়েছেন। আর মনে রাখুন ফিরে যাওয়ার কথা (৪৩:১৩ ও ৪৩:১৪)। এটা অন্যের জন্য ভাগ কেটে রাখার ঠিক উল্টো: পুরো নিয়ামতটাই দাতার কাছে ফিরিয়ে দেওয়া। আজ রাতে কী কী ভুল হলো তার তালিকা করার আগে, আজ যে তিনটি জিনিস আপনাকে বয়ে নিয়েছে, সেগুলোর নাম বলুন। আয়াতটি শেষ হয় মানুষের অকৃতজ্ঞতায়, কিন্তু চারপাশের আয়াতগুলোই দেখায় তা থেকে বেরোনোর পথ।"
          }
        ]
      }
    ]
  },
  "43:17": {
    "sections": [
      {
        "h": {
          "en": "Tidings That Darkened a Face",
          "bn": "যে সুসংবাদে মুখ কালো হলো"
        },
        "p": [
          {
            "en": "Wa idha bushshira ahaduhum bima daraba li-r-Rahmani mathalan zalla wajhuhu muswaddan wa huwa kazim: and when one of them is given tidings of what he has set forth for the Most Merciful as a likeness, his face becomes dark, and he suppresses grief. The verse follows straight on from the question of 43:16: has He taken daughters from what He creates, and chosen sons for you? Ibn Kathir introduces this verse as tamam al-inkar, the completion of the rebuke, and the question is now pressed home with a picture of the man himself.",
            "bn": "ওয়া ইযা বুশশিরা আহাদুহুম বিমা দারাবা লির-রাহমানি মাসালান যাল্লা ওয়াজহুহু মুসওয়াদ্দান ওয়া হুয়া কাযীম: তাদের কোনো একজনকে যখন সেই জিনিসের সুসংবাদ দেওয়া হয়, যাকে সে দয়াময়ের জন্য উপমা বানিয়েছে, তখন তার মুখ কালো হয়ে যায়, আর সে দুঃখ চেপে রাখে। ঠিক আগের আয়াত ৪৩:১৬ প্রশ্ন তুলেছিল: তিনি কি নিজের সৃষ্টি থেকে কন্যা নিয়েছেন, আর তোমাদের জন্য বেছে রেখেছেন পুত্র? ইবন কাসীর এ আয়াতের পরিচয় দেন তামামুল ইনকার বলে, অর্থাৎ ভর্ৎসনার পূর্ণতা। প্রশ্নটা এবার শেষ পর্যন্ত পৌঁছে যায় খোদ লোকটার ছবি এঁকে।"
          },
          {
            "en": "Who is the one? At-Tabari says: one of these associators who made for Allah a portion of His servants, that is, the people of 43:15. Ibn Kathir says: one of these, when he is given news of what they assigned to Allah of daughters. So the verse narrows from a crowd to a single man. Until now the passage has spoken of them together, as those who assigned and those for whom sons were chosen. Here one of them is alone with a piece of news, and his face gives him away before he says a word.",
            "bn": "কে সেই একজন? তাবারী বলেন: এই মুশরিকদেরই একজন, যারা আল্লাহর বান্দাদের একাংশকে তাঁর অংশ বানিয়েছিল, মানে ৪৩:১৫ আয়াতের লোকেরা। ইবন কাসীর বলেন: এদেরই কেউ, যখন তাকে সেই কন্যার খবর দেওয়া হয়, যা তারা আল্লাহর নামে আরোপ করেছিল। আয়াত এভাবে ভিড় থেকে নেমে আসে একজন মানুষে। এতক্ষণ কথা চলছিল দল ধরে: তারা আরোপ করেছে, তাদের জন্য পুত্র বাছাই হয়েছে। এখানে তাদের একজন একা দাঁড়িয়ে একটা খবরের মুখোমুখি। মুখে কিছু বলার আগেই তার চেহারা তাকে ধরিয়ে দেয়।"
          },
          {
            "en": "The verb is bushshira, the verb of good news, and the translation keeps that sense: is given good tidings. The commentators keep the same root even while describing the reaction. At-Tabari and Ibn Kathir both speak of su' ma bushshira bihi, the evil of what he was given tidings of. The Muyassar speaks of su' al-bishara bi-l-untha, the evil of the tidings of the female. The word for the news stays glad throughout. It is the hearer who receives it as an evil.",
            "bn": "ক্রিয়াটি বুশশিরা, যা সুখবর দেওয়ার ক্রিয়া, আর অনুবাদেও সে অর্থ রাখা হয়েছে: সুসংবাদ দেওয়া হয়। প্রতিক্রিয়ার বর্ণনা দিতে গিয়েও তাফসীরকারেরা একই ধাতু ধরে রাখেন। তাবারী আর ইবন কাসীর দুজনেই বলেন সূউ মা বুশশিরা বিহি, যে সুসংবাদ তাকে দেওয়া হলো তার মন্দ দিক। মুয়াসসার বলে সূউল বিশারাতি বিল-উনসা, কন্যার সুসংবাদের মন্দ দিক। খবরের নাম কিন্তু শেষ পর্যন্ত সুসংবাদই থাকে। মন্দ বলে তাকে গ্রহণ করে শ্রোতা নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness Set for the Merciful",
          "bn": "দয়াময়ের জন্য গড়া উপমা"
        },
        "p": [
          {
            "en": "Bima daraba li-r-Rahmani mathalan: of what he set forth for the Most Merciful as a likeness. At-Tabari explains it as what he likened to Allah, so that he made a resemblance for Him, and that, he says, is what this man described Him with: that He has daughters. He then gives two early glosses with their chains. From Mujahid, through Ibn Abi Najih: a child. From Qatada: what he assigned to Allah. The two do not compete. One names the thing, and the other names the act.",
            "bn": "বিমা দারাবা লির-রাহমানি মাসালান: যাকে সে দয়াময়ের জন্য উপমা বানিয়েছে। তাবারী এর ব্যাখ্যা করেন এভাবে: সে আল্লাহর সঙ্গে যার তুলনা টেনেছে, তাঁর জন্য একটা সাদৃশ্য দাঁড় করিয়েছে। তাঁর ভাষায় সেটা হলো লোকটার সেই বর্ণনা যে তাঁর কন্যা আছে। এরপর তিনি সনদসহ প্রথম যুগের দুটি ব্যাখ্যা আনেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: সন্তান। কাতাদা বলেন: যা সে আল্লাহর জন্য নির্ধারণ করেছে। দুটো ব্যাখ্যায় বিরোধ নেই। একটি জিনিসটার নাম বলে, অন্যটি কাজটার।"
          },
          {
            "en": "Why call a child a likeness? Al-Baghawi answers in one clause: what he made as a shabah, a resemblance, for Allah, because the child of every thing resembles it. Al-Qurtubi gives the same reasoning at more length: whoever allows that the angels are daughters of Allah has made the angels a likeness of Allah, because a child is of the same kind as its parent and resembles it. On their reasoning, to ascribe a child to Allah is already to ascribe to Him something like Himself, and that is where the claim breaks.",
            "bn": "সন্তানকে উপমা বলা হলো কেন? বাগাভী এক বাক্যে জবাব দেন: আল্লাহর জন্য সে একটা শাবাহ, মানে সাদৃশ্য বানিয়েছে, কারণ প্রত্যেক জিনিসের সন্তান সেই জিনিসের মতোই হয়। কুরতুবী একই যুক্তি আরেকটু খুলে বলেন। যে ফেরেশতাদের আল্লাহর কন্যা হওয়া মেনে নেয়, সে ফেরেশতাদের আল্লাহর সদৃশ বানিয়ে ফেলল। কারণ সন্তান পিতার জাতেরই হয়, তার মতোই হয়। তাঁদের যুক্তিতে আল্লাহর প্রতি সন্তান আরোপ করা মানেই তাঁর মতো কিছু তাঁর প্রতি আরোপ করা। দাবিটা ভেঙে পড়ে ঠিক সেখানেই।"
          },
          {
            "en": "Ibn Kathir, the Muyassar and as-Sa'di go straight to what the likeness was: daughters, the female. Al-Qurtubi opens his entry in the same way: the news is that a daughter has been born to him. So the commentators agree on the referent and differ only in how much they draw from the word. Notice too the name in the sentence. It is not lillah, for Allah, but li-r-Rahman, for the Most Merciful, a name that comes again in 43:19 and 43:20. The man gives to the Most Merciful a child he himself cannot receive with a glad face.",
            "bn": "ইবন কাসীর, মুয়াসসার আর সা'দী সরাসরি বলে দেন উপমাটা কী: কন্যা সন্তান। কুরতুবীও তাঁর আলোচনা শুরু করেন এভাবেই: খবর এসেছে, তার একটি মেয়ে জন্মেছে। তাহলে কীসের কথা হচ্ছে, তাতে তাফসীরকারেরা একমত। পার্থক্য কেবল শব্দটা থেকে কে কতটা বের করে আনেন তাতে। আয়াতের নামটাও লক্ষ করার মতো। লিল্লাহ, আল্লাহর জন্য নয়, বরং লির-রাহমান, দয়াময়ের জন্য। এই নাম আবার আসে ৪৩:১৯ ও ৪৩:২০ আয়াতে। যে সন্তানকে লোকটা নিজে হাসিমুখে গ্রহণ করতে পারে না, তাকেই সে জুড়ে দেয় দয়াময়ের নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkened at What, Exactly",
          "bn": "মুখ কালো হলো ঠিক কীসে"
        },
        "p": [
          {
            "en": "Zalla wajhuhu muswaddan: his face becomes dark. Al-Qurtubi glosses zalla as sara, became, and offers two reasons for the darkness, each introduced with qila, it is said. One: because the likeness he set forth is shown to be void. The other: because of the female he was told of, and for this he points to Surat an-Nahl, where 16:58 reads: and when one of them is informed of the female, his face becomes dark. He lists both and does not choose between them.",
            "bn": "যাল্লা ওয়াজহুহু মুসওয়াদ্দান: তার মুখ কালো হয়ে যায়। কুরতুবী যাল্লার অর্থ করেন সারা, অর্থাৎ হয়ে গেল। মুখ কালো হওয়ার দুটি কারণ তিনি দেন, দুটিই কীলা, মানে 'বলা হয়' দিয়ে। একটি হলো: সে যে উপমা দাঁড় করিয়েছিল, তা অসার প্রমাণিত হয়েছে বলে। অন্যটি: কন্যার যে খবর তাকে দেওয়া হলো, সে কারণে। দ্বিতীয়টির পক্ষে তিনি সূরা নাহলের দিকে ইঙ্গিত করেন। সেখানে ১৬:৫৮ আয়াত বলছে: তাদের কাউকে যখন কন্যার খবর দেওয়া হয়, তার মুখ কালো হয়ে যায়। দুটি মতই তিনি রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "The others give the second reason without mentioning the first. At-Tabari: the face stays dark from the evil of what he was told of, the daughters. Ibn Kathir: he disdains it to the utmost, and gloom comes over him. The Muyassar: from the evil of the tidings of the female. As-Sa'di: from his dislike and the intensity of his hatred of it. So the two explanations sit side by side in al-Qurtubi alone, and he leaves them there. This article leaves them there too, without settling between them.",
            "bn": "বাকিরা প্রথম কারণের উল্লেখই করেন না, সরাসরি দ্বিতীয়টি বলেন। তাবারী: কন্যার যে খবর তাকে দেওয়া হলো, তার মন্দত্বে মুখ কালো হয়ে থাকে। ইবন কাসীর: সে চরম ঘৃণায় নাক সিটকায়, আর তাকে বিষণ্নতা ঘিরে ধরে। মুয়াসসার: কন্যার সুসংবাদের মন্দত্বে। সা'দী: তার অপছন্দ আর তীব্র বিদ্বেষের কারণে। দুটি ব্যাখ্যা তাহলে পাশাপাশি আছে কেবল কুরতুবীর কাছে, আর তিনি সেভাবেই রেখে দেন। এ লেখাও দুটির কোনোটির পক্ষে রায় না দিয়ে সেভাবেই রাখছে।"
          },
          {
            "en": "Al-Qurtubi also describes how such men behaved at such a birth. When one of them was told that a female had been born to him, he became distressed, his face turned ashen with anger and regret, and he was full of anguish. He then notes, without naming any reader, that the word was also read muswaddun and muswaaddun, and he sets out more than one way of parsing the sentence. These are recorded here as he gives them, and nothing in this reflection is built on them.",
            "bn": "এমন জন্মের সময় এ লোকেরা কেমন আচরণ করত, কুরতুবী তারও বর্ণনা দেন। তাদের কোনো একজনকে যখন বলা হতো তার মেয়ে হয়েছে, সে মনমরা হয়ে যেত। রাগে আর আক্ষেপে তার মুখ ছাইরঙা হয়ে উঠত, বুক ভরে যেত যন্ত্রণায়। এরপর তিনি কোনো কারীর নাম না নিয়ে জানান, শব্দটি মুসওয়াদ্দুন ও মুসওয়াআদ্দুন রূপেও পড়া হয়েছে। বাক্যটির ব্যাকরণগত বিশ্লেষণের একাধিক পথও তিনি দেখান। এগুলো এখানে তাঁর দেওয়া রূপেই উল্লেখ করা হলো। এ লেখার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Kazim: Grief Held Down",
          "bn": "কাযীম: চেপে রাখা দুঃখ"
        },
        "p": [
          {
            "en": "Wa huwa kazim: and he suppresses grief. At-Tabari glosses it with one word, hazin, grieved, and supports it from Qatada through his chain: that is, grieved. Al-Qurtubi gives three glosses. Grieved, from Qatada. Makrub, distressed, from 'Ikrima. And, under it is said, sakit, silent. He then explains the silence: it comes from the corruption of his likeness and the falsity of his argument. On that gloss the man is quiet because he has nothing he can say.",
            "bn": "ওয়া হুয়া কাযীম: আর সে দুঃখ চেপে রাখে। তাবারী একটিমাত্র শব্দে এর অর্থ করেন: হাযীন, দুঃখিত। পক্ষে সনদসহ আনেন কাতাদার কথা: অর্থাৎ দুঃখিত। কুরতুবী তিনটি অর্থ দেন। দুঃখিত, কাতাদার মতে। মাকরূব, যন্ত্রণাকাতর, ইকরিমার মতে। আর 'বলা হয়' দিয়ে তৃতীয়টি: সাকিত, নীরব। নীরবতার কারণও তিনি বলে দেন: তার উপমা বিকৃত, তার যুক্তি অসার। এই অর্থ ধরলে লোকটা চুপ, কারণ তার বলার মতো কিছুই নেই।"
          },
          {
            "en": "The Muyassar: grieved, and filled with worry and distress. Al-Baghawi, after quoting 16:58, adds: from grief and rage. Ibn Kathir describes the same man from the outside: he hides from the people out of his shame at it, words that echo 16:59, he hides himself from the people because of the ill of which he has been informed. Read together, the glosses show one man from several sides at once: grief, distress, anger, silence and shame, all at a single piece of news.",
            "bn": "মুয়াসসার বলে: দুঃখিত, দুশ্চিন্তা আর যন্ত্রণায় ভরা। বাগাভী ১৬:৫৮ আয়াত উদ্ধৃত করে যোগ করেন: দুঃখে ও ক্রোধে। ইবন কাসীর একই মানুষকে দেখেন বাইরে থেকে: লজ্জায় সে মানুষের কাছ থেকে লুকিয়ে থাকে। কথাটায় ১৬:৫৯ আয়াতের প্রতিধ্বনি, যেখানে বলা হয়েছে, যে খারাপ খবর তাকে দেওয়া হয়েছে তার কারণে সে লোকজন থেকে মুখ লুকায়। সব ব্যাখ্যা একসঙ্গে পড়লে একজন মানুষকেই নানা দিক থেকে দেখা যায়। দুঃখ, যন্ত্রণা, রাগ, নীরবতা আর লজ্জা, সবই একটিমাত্র খবরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Loathed at Home, Ascribed Above",
          "bn": "ঘরে অপছন্দ, অথচ রবের নামে"
        },
        "p": [
          {
            "en": "Then the argument. Ibn Kathir draws out the question the verse is putting: so how do you disdain that, and ascribe it to Allah? The Muyassar asks: how can they accept for Allah what they do not accept for themselves? Exalted and hallowed is Allah, far above what the disbelievers say. As-Sa'di counts this among the faults of their claim and ends with his own question: so how do they make for Allah what they hate? Three commentators, three wordings, one charge of inconsistency.",
            "bn": "এবার মূল যুক্তি। আয়াত যে প্রশ্ন তুলছে, ইবন কাসীর তা খুলে বলেন: যা তোমরা নিজেরা ঘৃণা করো, তা আল্লাহর প্রতি আরোপ করো কীভাবে? মুয়াসসারের প্রশ্ন: নিজেদের জন্য যা তারা পছন্দ করে না, আল্লাহর জন্য তা পছন্দ করে কী করে? কাফিররা যা বলে, আল্লাহ তা থেকে বহু ঊর্ধ্বে, পবিত্র। সা'দী একে তাদের দাবির দোষগুলোর একটি হিসেবে গোনেন, আর শেষ করেন নিজের প্রশ্ন দিয়ে: যা তারা অপছন্দ করে, তা আল্লাহর জন্য নির্ধারণ করে কেমন করে? তিনজন তাফসীরকার, তিন রকম ভাষা, কিন্তু অভিযোগ একটাই: স্ববিরোধ।"
          },
          {
            "en": "As-Sa'di's wording is that the kind they ascribed to Allah, the daughters, was adwan as-sinfayn wa akrahuhuma lahum: the lower of the two kinds and the more hateful of them to them. The argument takes the ranking as these men held it and turns it on them. It does not adopt it. The Qur'an gives its own verdict on that ranking in the verse after the parallel in an-Nahl, once the man has weighed keeping the child in humiliation or burying it: evil is what they decide (16:59).",
            "bn": "সা'দীর ভাষায়, তারা আল্লাহর প্রতি যে শ্রেণি আরোপ করেছিল, অর্থাৎ কন্যা, তা ছিল আদওয়ানুস সিনফাইনি ওয়া আকরাহুহুমা লাহুম: দুই শ্রেণির মধ্যে নিচু, আর তাদের কাছে বেশি অপছন্দের। যুক্তিটা ওই লোকদের নিজেদের মাপকাঠি তুলে নিয়ে তাদের দিকেই ঘুরিয়ে দেয়। মাপকাঠিটা নিজে গ্রহণ করে না। সে মাপের উপর কুরআনের নিজের রায় এসেছে নাহলের সমান্তরাল আয়াতের ঠিক পরেরটিতে। লোকটা যখন ভাবছে মেয়েকে অপমান সয়ে রেখে দেবে, নাকি মাটিতে পুঁতে ফেলবে, তখন আয়াত বলে: কত জঘন্য তাদের সিদ্ধান্ত (১৬:৫৯)।"
          },
          {
            "en": "Al-Qurtubi frames the same point as an argument from the lesser to the greater. A man whose face darkens when something he does not accept is attached to him has all the more reason for his face to darken at attaching the like of it to one greater than himself; how much more, then, to Allah, Mighty and Majestic. The man's own darkened face is the evidence against him. He has already judged the thing unfit for himself, and he cannot then call it fit for his Lord.",
            "bn": "কুরতুবী একই কথা সাজান ছোট থেকে বড়র দিকে যাওয়া যুক্তিতে। অপছন্দের কিছু নিজের সঙ্গে জুড়ে দেওয়া হলে যার মুখ কালো হয়ে যায়, নিজের চেয়ে মহান কারও সঙ্গে একই জিনিস জুড়ে দিতে তার মুখ আরও বেশি কালো হওয়ার কথা। তাহলে মহিমাময় আল্লাহর বেলায় কী বলা যায়! লোকটার কালো হয়ে যাওয়া মুখটাই তার বিরুদ্ধে সাক্ষী। জিনিসটা নিজের জন্য অযোগ্য, এ রায় সে আগেই দিয়ে ফেলেছে। এরপর আর সেটাকে নিজের রবের যোগ্য বলার পথ তার থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Scene in An-Nahl",
          "bn": "নাহলে একই দৃশ্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both send the reader to 16:58, and the two verses share their opening and their close almost word for word: when one of them is given tidings, his face becomes dark, and he suppresses grief. The difference is in the middle. An-Nahl names the news plainly, bi-l-untha, of the female. Here the news is named by what the man himself had said: what he set forth for the Most Merciful as a likeness. The same birth is now tied to his own claim, so his grief testifies against his creed.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই পাঠককে পাঠান ১৬:৫৮ আয়াতে। দুই আয়াতের শুরু আর শেষ প্রায় হুবহু এক: তাদের কাউকে যখন সুসংবাদ দেওয়া হয়, তার মুখ কালো হয়ে যায়, আর সে দুঃখ চেপে রাখে। পার্থক্য মাঝখানে। নাহল খবরটার নাম সোজাসুজি বলে: বিল-উনসা, কন্যার। আর এখানে খবরটার পরিচয় দেওয়া হয়েছে লোকটার নিজের কথা দিয়ে: যাকে সে দয়াময়ের জন্য উপমা বানিয়েছে। একই জন্মের খবর এবার জুড়ে গেছে তার নিজের দাবির সঙ্গে। ফলে তার দুঃখটাই তার আকীদার বিরুদ্ধে সাক্ষ্য দেয়।"
          },
          {
            "en": "An-Nahl goes on in 16:59 to the man hiding from people and weighing what to do with the child. This verse stops at the suppressed grief, and 43:18 moves on to a further question about what they ascribe to Him. Ibn Kathir, in the abridged English, reads the whole passage beside two other verses: 6:136, where the associators set aside shares of crops and livestock, part for Allah and part for their partners, and 53:21 and 53:22: is the male for you and for Him the female? That, then, is an unjust division.",
            "bn": "নাহল ১৬:৫৯ আয়াতে আরও এগিয়ে যায়: লোকটা মানুষের কাছ থেকে মুখ লুকায়, আর ভাবে সন্তানটাকে নিয়ে কী করবে। এ আয়াত থেমে যায় চেপে রাখা দুঃখে। তারপর ৪৩:১৮ আয়াত তারা তাঁর প্রতি যা আরোপ করে, সে বিষয়ে আরেকটি প্রশ্ন তোলে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ গোটা অংশটা পড়ে আরও দুই জায়গার পাশে রেখে। একটি ৬:১৩৬, যেখানে মুশরিকরা ফসল আর গবাদি পশুর ভাগ করে, এক ভাগ আল্লাহর, আরেক ভাগ তাদের শরিকদের। অন্যটি ৫৩:২১ ও ৫৩:২২: তোমাদের জন্য পুত্র আর তাঁর জন্য কন্যা? এ তো এক অন্যায় বণ্টন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story Told Without Chain",
          "bn": "সনদ ছাড়া বলা এক কাহিনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a story without any chain. An Arab, he says, whose wife gave birth to a girl, stayed away from the house in which she was, and she answered him with lines of verse that begin ma li-Abi Hamza la ya'tina, what is the matter with Abu Hamza that he does not come to us. It is a story he relays with no chain at all, and nothing in this reflection rests on it. It shows only how the commentators pictured the behaviour the verse describes.",
            "bn": "কুরতুবী কোনো সনদ ছাড়াই একটা কাহিনি যোগ করেন। এক আরবের স্ত্রী মেয়ে জন্ম দিলে সে যে ঘরে স্ত্রী ছিল, সেই ঘরে যাওয়া ছেড়ে দেয়। স্ত্রী তখন কবিতায় জবাব দেন, যার শুরু মা লি-আবী হামযা লা ইয়া'তীনা: আবূ হামযার কী হলো যে আমাদের কাছে আসে না? এ কাহিনি তিনি শুধু উল্লেখ করেন, এর কোনো সনদ দেন না। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। আয়াত যে আচরণের ছবি আঁকে, তাফসীরকারেরা সেটাকে কীভাবে কল্পনা করেছেন, কাহিনিটা শুধু তা-ই দেখায়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation, so the verse is read in its place, in the run of argument from 43:15 to 43:20. That run continues past this verse, and 43:20 brings the associators' next reply. What 43:17 adds to the run is a single human face. The verses around it argue in plurals and questions; this one shows what the claim looks like on the evening a daughter is born.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনোটি নাযিলের প্রেক্ষাপটও দেয়নি। তাই আয়াতটি পড়তে হয় তার নিজের জায়গায়, ৪৩:১৫ থেকে ৪৩:২০ পর্যন্ত চলা যুক্তির ধারায়। ধারাটা এ আয়াতের পরেও চলতে থাকে, আর ৪৩:২০ আয়াতে আসে মুশরিকদের পরের জবাব। এ ধারায় ৪৩:১৭ যোগ করে একটি মানুষের মুখ। আশপাশের আয়াতগুলো যুক্তি দেয় বহুবচনে আর প্রশ্নে। এই আয়াত দেখায়, মেয়ে জন্মের সন্ধ্যায় সেই দাবির চেহারা কেমন হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faulting the Face, Not the Daughter",
          "bn": "দোষ মুখের, মেয়ের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse blames a reaction and a claim. It does not lower daughters, and it passes no judgement on women; the dark face is held up as the fault, not the child whose birth was announced. The verse describes what certain associators felt and said, and it licenses nothing against any living person or community. Whatever ranking of sons over daughters those men held belongs to them, and the passage brings it up only to turn it against them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত দোষ দিচ্ছে একটি প্রতিক্রিয়াকে আর একটি দাবিকে। কন্যাকে এখানে ছোট করা হয়নি, নারীদের সম্পর্কেও কোনো রায় দেওয়া হয়নি। দোষ হিসেবে সামনে আনা হয়েছে ওই কালো মুখ, যে সন্তানের জন্মের খবর এল সে নয়। কিছু মুশরিক যা অনুভব করেছিল আর যা বলেছিল, আয়াত শুধু তারই বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। ছেলেকে মেয়ের উপরে রাখার যে মাপ ওই লোকদের ছিল, তা তাদেরই। আয়াত তা তুলে আনে কেবল তাদের বিরুদ্ধে ঘুরিয়ে দিতে।"
          },
          {
            "en": "What does the verse ask of a reader? First, to receive what Allah sends under the name He gives it: the birth was bishara, and the failure was in the hearing. Second, to test every claim about Allah against a plain question, would I accept this for myself? If the answer is no, al-Qurtubi's argument already says what follows. Third, to notice the silence the verse describes, the quiet of someone with no case, and to let such a silence end in correction rather than in sulking.",
            "bn": "পাঠকের কাছে আয়াত কী চায়? প্রথমত, আল্লাহ যা পাঠান, তিনি যে নামে ডেকেছেন সেই নামেই তা গ্রহণ করা। জন্মটা ছিল বিশারা, সুসংবাদ। ভুল ছিল শোনার মধ্যে। দ্বিতীয়ত, আল্লাহ সম্পর্কে যেকোনো দাবিকে একটা সহজ প্রশ্নে যাচাই করা: নিজের জন্য কি আমি এটা মেনে নিতাম? উত্তর যদি না হয়, তবে এরপর কী দাঁড়ায়, কুরতুবীর যুক্তিই তা বলে দিয়েছে। তৃতীয়ত, আয়াতে যে নীরবতার কথা আছে, যার পক্ষে কোনো যুক্তি নেই তার চুপ থাকা, সেটা চিনে নেওয়া। আর এমন নীরবতাকে গোমড়া মুখে শেষ হতে না দিয়ে নিজেকে শুধরে নেওয়ায় শেষ হতে দেওয়া।"
          }
        ]
      }
    ]
  },
  "43:19": {
    "sections": [
      {
        "h": {
          "en": "Servants Named as Daughters",
          "bn": "বান্দাদের বানানো হলো কন্যা"
        },
        "p": [
          {
            "en": "Wa ja'alu al-mala'ikata alladhina hum 'ibadu ar-Rahmani inathan: and they made the angels, who are servants of the Most Merciful, females. The verse closes a run that began at 43:15, where they assigned to Him a portion of His own servants, and passed through the question of 43:16: has He taken daughters from what He creates and chosen sons for you? Ibn Kathir, in the abridged English, reads the run as one charge: of sons and daughters they assigned to Him the share that was lesser in their own eyes, and here they name the angels as those daughters.",
            "bn": "ওয়া জাআলুল মালাইকাতাল্লাযীনা হুম ইবাদুর রাহমানি ইনাসা: আর তারা ফেরেশতাদের, যারা দয়াময়ের বান্দা, নারী বানিয়ে নিল। আয়াতটি একটি ধারার শেষ কথা। ধারাটি শুরু হয়েছে ৪৩:১৫ থেকে, যেখানে তারা আল্লাহর নিজের বান্দাদের মধ্য থেকে তাঁর জন্য অংশ ঠিক করে নিয়েছিল। তারপর ৪৩:১৬ আয়াতের প্রশ্ন: তিনি কি নিজের সৃষ্টি থেকে কন্যা নিয়েছেন, আর তোমাদের জন্য বেছে দিয়েছেন পুত্র? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পুরো ধারাটিকে একটিই অভিযোগ হিসেবে পড়ে। পুত্র ও কন্যার মধ্যে তাদের নিজেদের চোখে যেটা কম দামি, সেটাই তারা আল্লাহর ভাগে দিয়েছিল। আর এখানে তারা সেই কন্যা বলে চিহ্নিত করছে ফেরেশতাদের।"
          },
          {
            "en": "Ja'alu here does not mean they created anything. Al-Qurtubi says the verb carries the sense of saying and judging, as when one says ja'altu Zaydan a'lama an-nas, meaning I ruled that Zayd is the most learned of people. Ibn Kathir's Arabic glosses it as a belief: they held this about the angels, and Allah rejected what they said. The Muyassar keeps the plain line: these people who associated partners with Allah made the angels female. The verb records a verdict, and the rest of the verse asks what standing those who passed it had.",
            "bn": "এখানে জাআলু মানে তারা কিছু সৃষ্টি করেছে, এমন নয়। কুরতুবী বলেন, ক্রিয়াটির অর্থ এখানে বলা ও রায় দেওয়া। যেমন কেউ বলে, জাআলতু যাইদান আ'লামান নাস, অর্থাৎ আমি রায় দিলাম যে যাইদ সবচেয়ে বড় জ্ঞানী। ইবন কাসীরের আরবি তাফসীর একে বিশ্বাস হিসেবে ব্যাখ্যা করে: ফেরেশতাদের ব্যাপারে তারা এমনটাই মনে করত, আর আল্লাহ তাদের কথা প্রত্যাখ্যান করলেন। মুয়াসসার সাদামাটা কথায় বলে: আল্লাহর সঙ্গে শরিককারী এই লোকেরা ফেরেশতাদের নারী বানিয়ে নিল। ক্রিয়াটি তাই একটা রায়ের খবর দেয়। আয়াতের বাকি অংশ খতিয়ে দেখে, যারা রায়টা দিল, তা দেওয়ার কী যোগ্যতা তাদের ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Servants Of, or Near To",
          "bn": "বান্দা, নাকি তাঁর সান্নিধ্যে"
        },
        "p": [
          {
            "en": "At-Tabari reports that the readers differed over one word. The general readers of Medina read alladhina hum 'inda ar-Rahman, with a nun: those who are with the Most Merciful. He suggests they had in view 7:206, inna alladhina 'inda rabbika la yastakbiruna, those with your Lord are not too proud to worship Him. On that reading, he says, they made God's angels, who are with Him glorifying and hallowing Him, female, calling them daughters of God out of ignorance of His right and boldness in speaking falsehood. The general readers of Kufa and Basra read 'ibad, the plural of 'abd, servant.",
            "bn": "তাবারী জানান, একটি শব্দে কারিদের মধ্যে মতভেদ হয়েছে। মদীনার সাধারণ কারিরা পড়েছেন আল্লাযীনা হুম ইনদার রাহমান, নূন দিয়ে: যারা দয়াময়ের কাছে আছে। তাঁর ধারণা, তাঁদের সামনে ছিল ৭:২০৬ আয়াত, ইন্নাল্লাযীনা ইনদা রাব্বিকা লা ইয়াসতাকবিরূনা: যারা আপনার রবের কাছে আছে, তারা তাঁর ইবাদতে অহংকার করে না। তাবারী বলেন, এ কিরাআত অনুযায়ী অর্থ দাঁড়ায়: আল্লাহর যে ফেরেশতারা তাঁর কাছে থেকে তাঁর তাসবীহ ও পবিত্রতা ঘোষণা করে, তাদের তারা নারী বানাল। আল্লাহর হক সম্পর্কে অজ্ঞতা আর মিথ্যা বলার দুঃসাহস থেকে তারা বলল, ওরা আল্লাহর কন্যা। কূফা ও বসরার সাধারণ কারিরা পড়েছেন ইবাদ, আব্দ বা বান্দা শব্দের বহুবচন।"
          },
          {
            "en": "Al-Baghawi gives the same split: the people of Kufa and Abu 'Amr read 'ibad, as in 21:26, bal 'ibadun mukramun, rather they are honoured servants; the others read 'inda, as a word of place, confirmed by 7:206. Al-Qurtubi names the Kufans for 'ibad and says Abu 'Ubayd preferred it, because its chain is higher and because God refuted their claim of daughters by telling them the angels are servants. He relays that Ibn Abbas read 'ibad, and when Sa'id ibn Jubayr said his copy had 'inda, told him to erase it and write 'ibad. The rest read 'inda, which Abu Hatim preferred.",
            "bn": "বাগাভীও একই ভাগ দেখান। কূফার লোকেরা ও আবু আমর পড়েছেন ইবাদ, যেমন ২১:২৬ আয়াতে আছে, বাল ইবাদুম মুকরামূন: বরং তারা সম্মানিত বান্দা। অন্যরা পড়েছেন ইনদা, স্থানবাচক শব্দ হিসেবে, যার সমর্থন ৭:২০৬ আয়াত। কুরতুবী ইবাদ কিরাআতের জন্য কূফাবাসীদের নাম নেন। তিনি বলেন, আবু উবাইদ এটিকে অগ্রাধিকার দিয়েছেন, কারণ এর সনদ উঁচু, আর কারণ আল্লাহ তাদের কন্যার দাবি খণ্ডন করেছেন এ কথা জানিয়ে যে ফেরেশতারা বান্দা। কুরতুবী বর্ণনা করেন, ইবন আব্বাস (রাঃ) পড়তেন ইবাদ। সাঈদ ইবন জুবাইর যখন বললেন তাঁর মুসহাফে আছে ইনদা, তিনি বললেন, ওটা মুছে ইবাদ লেখো। বাকিরা পড়েছেন ইনদা, আর আবু হাতিম সেটিকেই অগ্রাধিকার দিয়েছেন।"
          },
          {
            "en": "At-Tabari does not choose. Both, he says, are known readings among the readings of the great cities, both are sound in meaning, and whichever a reader recites, he is right, because the angels are servants of God and they are with Him. So the two readings do not contest one another. One names the angels' rank, the other their nearness, and the sentence comes out the same either way: the beings these people called daughters belong to the Most Merciful as His servants, close to Him, never as His offspring.",
            "bn": "তাবারী কোনোটিকে বেছে নেন না। তিনি বলেন, দুটিই বড় বড় নগরের কিরাআতের মধ্যে পরিচিত, দুটির অর্থই সঠিক। কারী যেটাই পড়ুন, ঠিক পড়ছেন, কারণ ফেরেশতারা আল্লাহর বান্দাও, আবার তাঁর কাছেও থাকে। তাই দুই কিরাআতের মধ্যে কোনো টানাপোড়েন নেই। একটি ফেরেশতাদের মর্যাদা বলে দেয়, অন্যটি তাদের নৈকট্য। আর কথাটা দুই দিক থেকেই এক জায়গায় পৌঁছায়: যাদের এরা কন্যা বলল, তারা দয়াময়ের বান্দা, তাঁর কাছের, তাঁর সন্তান কখনোই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Title That Refutes Them",
          "bn": "যে পরিচয়ই তাদের জবাব"
        },
        "p": [
          {
            "en": "Why describe the angels at all in a sentence about what was said of them? Al-Qurtubi answers that the aim is to lay bare the falsehood and ignorance of these people: first in ascribing children to Allah, then in ruling that the angels are female and His daughters. Naming them servants, he says, is praise of the angels. How could people worship those who stand at the very height of servanthood, and then rule, without any evidence, that they are female? The description inside the verse already carries the reply.",
            "bn": "লোকেরা ফেরেশতাদের নিয়ে কী বলেছে, সেই বাক্যের ভেতরে ফেরেশতাদের পরিচয় দেওয়ার দরকার কী? কুরতুবীর জবাব: উদ্দেশ্য হলো এদের মিথ্যা আর অজ্ঞতা খুলে দেখানো। প্রথমে আল্লাহর প্রতি সন্তান আরোপে, তারপর এই রায়ে যে ফেরেশতারা নারী এবং তাঁর কন্যা। তিনি বলেন, বান্দা বলে উল্লেখ করা ফেরেশতাদের প্রশংসা। যারা বান্দেগির একেবারে চূড়ায় দাঁড়িয়ে, তাদের এরা উপাস্য বানাল কী করে? আবার কোনো দলিল ছাড়াই রায় দিল যে ওরা নারী? আয়াতের ভেতরের পরিচয়টুকুই তাই জবাব বহন করে।"
          },
          {
            "en": "As-Sa'di sees two moves inside that claim. They were bold against the angels, servants brought near: they raised them from the rank of servanthood and humble submission to a share with Allah in something that is His alone, and then brought them down from the rank of males to that of females. Glory be to Him, he writes, who exposed the contradiction of those who lie about Him and resist His messengers. The scale in that second move is the deniers' own: 43:17 has already shown how the news of a daughter was received among them.",
            "bn": "সা'দী এক দাবির ভেতরে দুটি পদক্ষেপ দেখেন। তারা ফেরেশতাদের ব্যাপারে দুঃসাহস দেখিয়েছে, অথচ ফেরেশতারা আল্লাহর নৈকট্যপ্রাপ্ত বান্দা। প্রথমে তাদের বান্দেগি ও বিনয়ের স্তর থেকে তুলে নিয়ে গেছে আল্লাহর একান্ত কোনো বৈশিষ্ট্যে অংশীদারের স্তরে। তারপর তাদের নামিয়ে এনেছে পুরুষের স্তর থেকে নারীর স্তরে। তিনি লেখেন, পবিত্র সেই সত্তা, যিনি তাঁর ব্যাপারে মিথ্যা রচনাকারী আর তাঁর রাসূলদের বিরোধীদের স্ববিরোধ প্রকাশ করে দিলেন। দ্বিতীয় পদক্ষেপের মাপকাঠিটা অস্বীকারকারীদের নিজেদের। কন্যার জন্মের খবর তাদের মধ্যে কীভাবে নেওয়া হতো, ৪৩:১৭ আয়াত তা আগেই দেখিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Present When They Were Made?",
          "bn": "সৃষ্টির মুহূর্তে কি হাজির ছিল"
        },
        "p": [
          {
            "en": "A-shahidu khalqahum: did they witness their creation? The Muyassar and al-Qurtubi use nearly the same words for it: were they present at the moment the angels were created, so that they could rule that they are female? Ibn Kathir puts it as: did they see Allah creating them female? Al-Baghawi sets beside it 37:150, am khalaqna al-mala'ikata inathan wa hum shahidun: or did We create the angels female while they were witnesses?",
            "bn": "আ-শাহিদূ খালকাহুম: তারা কি ফেরেশতাদের সৃষ্টি প্রত্যক্ষ করেছে? মুয়াসসার আর কুরতুবী প্রায় একই ভাষায় ব্যাখ্যা দেন: ফেরেশতাদের যখন সৃষ্টি করা হয়, তখন কি তারা সেখানে উপস্থিত ছিল, যে এখন রায় দিতে পারে ওরা নারী? ইবন কাসীরের ভাষায়: আল্লাহ ফেরেশতাদের নারী করে সৃষ্টি করছেন, তারা কি তা দেখেছে? বাগাভী পাশে রাখেন ৩৭:১৫০ আয়াত, আম খালাকনাল মালাইকাতা ইনাসান ওয়া হুম শাহিদূন: নাকি আমি ফেরেশতাদের নারী করে সৃষ্টি করেছি আর তারা তখন সাক্ষী ছিল?"
          },
          {
            "en": "This phrase too was read in two ways. At-Tabari reports that some readers of Medina read a-ushhidu, with a damma, in the passive: did Allah make these people witnesses of the creation of His angels, so that they knew what the angels are and described them from sight? Others read a-shahidu: did they themselves witness it and so know it? Al-Qurtubi names Nafi' for the passive form and gives its detail of pronunciation, and al-Baghawi assigns it to the people of Medina. At-Tabari's verdict is the same as before: two known readings, and whichever a reader recites, he is right.",
            "bn": "এ বাক্যটিও দুইভাবে পড়া হয়েছে। তাবারী জানান, মদীনার কিছু কারি পড়েছেন আ-উশহিদূ, পেশ দিয়ে, কর্মবাচ্যে: আল্লাহ কি এদের তাঁর ফেরেশতাদের সৃষ্টির সাক্ষী বানিয়েছিলেন, যাতে তারা জানতে পারে ফেরেশতারা কী, আর নিজের চোখে দেখে বর্ণনা দিতে পারে? অন্যরা পড়েছেন আ-শাহিদূ: তারা কি নিজেরাই তা দেখে জেনেছে? কুরতুবী কর্মবাচ্য রূপটির জন্য নাফির নাম নেন এবং এর উচ্চারণের খুঁটিনাটি দেন। বাগাভী এটিকে মদীনাবাসীদের কিরাআত বলেন। তাবারীর রায় আগের মতোই: দুটিই পরিচিত কিরাআত, কারী যেটাই পড়ুন, ঠিক পড়ছেন।"
          },
          {
            "en": "Read side by side, the two readings ask two questions. One asks whether they went and saw for themselves. The other asks whether anyone showed them, whether the One who created the angels ever admitted them to the scene. Between them they cover the two ways such knowledge might come by sight. The verses that follow go on to the remaining routes: 43:20 says they have no knowledge of what they claim, and 43:21 asks whether a book was given to them before this one.",
            "bn": "দুই কিরাআত পাশাপাশি রাখলে দুটি প্রশ্ন দাঁড়ায়। একটি জানতে চায়, তারা কি নিজেরা গিয়ে দেখেছে? অন্যটি জানতে চায়, কেউ কি তাদের দেখিয়েছে? ফেরেশতাদের যিনি সৃষ্টি করেছেন, তিনি কি কখনো তাদের সেখানে হাজির করেছিলেন? চোখে দেখে এমন জ্ঞান পাওয়ার যে দুটি পথ হতে পারে, দুই প্রশ্ন মিলে সে দুটিই ঢেকে ফেলে। বাকি পথগুলোর কথা আসে পরের আয়াতে। ৪৩:২০ বলে, তারা যা দাবি করে সে বিষয়ে তাদের কোনো জ্ঞান নেই। আর ৪৩:২১ জানতে চায়, এর আগে কি তাদের কোনো কিতাব দেওয়া হয়েছিল?"
          }
        ]
      },
      {
        "h": {
          "en": "Claims Without a Witness",
          "bn": "সাক্ষী ছাড়াই সাক্ষ্য"
        },
        "p": [
          {
            "en": "As-Sa'di draws the argument out. Allah answered them that they had not witnessed His creating of the angels; how then, he asks, do they speak about a matter which everyone knows they have no knowledge of? Al-Qurtubi's phrase is that they ruled the angels female min ghayri dalil, without any evidence. At-Tabari, explaining the reading 'inda, traces the claim to ignorance of Allah's right and to boldness in saying what is false. The three describe one fault from different sides: a statement about the unseen with nothing under it.",
            "bn": "সা'দী যুক্তিটা খুলে বলেন। আল্লাহ তাদের জবাব দিয়েছেন যে তারা তাঁর ফেরেশতা সৃষ্টির সময় হাজির ছিল না। তিনি প্রশ্ন তোলেন, তাহলে তারা এমন বিষয়ে কথা বলে কী করে, যার জ্ঞান যে তাদের নেই তা সবারই জানা? কুরতুবীর ভাষায়, তারা ফেরেশতাদের নারী বলে রায় দিয়েছে মিন গাইরি দালীল, কোনো দলিল ছাড়াই। তাবারী ইনদা কিরাআতের ব্যাখ্যায় দাবিটির উৎস দেখান আল্লাহর হক সম্পর্কে অজ্ঞতা আর মিথ্যা বলার দুঃসাহসে। তিনজনই একটি দোষকে তিন দিক থেকে দেখেন: গায়েবের ব্যাপারে এমন কথা, যার নিচে কোনো ভিত্তি নেই।"
          },
          {
            "en": "The angels belong to the unseen. What can be known of them comes by report from the One who made them, and that report, the Qur'an, calls them servants. So the verse does not answer with a rival theory about what angels are; it asks for the source. 17:36 gives the rule in general form: do not pursue what you have no knowledge of, for the hearing, the sight and the heart, each of these will be asked about. The same two steps stand in this verse: speech without knowledge, and then a question about it.",
            "bn": "ফেরেশতারা গায়েব জগতের অংশ। তাদের সম্পর্কে যা জানা সম্ভব, তা আসে তাদের স্রষ্টার দেওয়া খবর থেকে। আর সেই খবর, কুরআন, তাদের বলে বান্দা। তাই আয়াতটি ফেরেশতাদের স্বরূপ নিয়ে পাল্টা কোনো তত্ত্ব হাজির করে না। সে জানতে চায় উৎসটা কোথায়। ১৭:৩৬ আয়াত নিয়মটা সাধারণভাবে বলে দেয়: যে বিষয়ে তোমার জ্ঞান নেই, তার পেছনে পড়ো না। কান, চোখ আর অন্তর, এদের প্রত্যেকটি সম্পর্কে জিজ্ঞাসা করা হবে। এ আয়াতেও একই দুই ধাপ: জ্ঞান ছাড়া কথা, তারপর সে কথার জবাবদিহি।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Now, Asked Later",
          "bn": "আজ লেখা, পরে জবাবদিহি"
        },
        "p": [
          {
            "en": "Sa-tuktabu shahadatuhum wa yus'aluna: their testimony will be written, and they will be questioned. At-Tabari explains that the testimony of those who say the angels are daughters of God is written in this world, for what they testified against the angels, and in the next they are asked about it: to bring a proof of its truth, and they will find no way to it. Ibn Kathir places the asking on the Day of Resurrection and calls the sentence a severe threat and a firm warning.",
            "bn": "সাতুকতাবু শাহাদাতুহুম ওয়া ইউসআলূন: তাদের সাক্ষ্য লিখে রাখা হবে, আর তাদের জিজ্ঞাসা করা হবে। তাবারী ব্যাখ্যা করেন, যারা বলে ফেরেশতারা আল্লাহর কন্যা, ফেরেশতাদের বিরুদ্ধে দেওয়া তাদের সেই সাক্ষ্য দুনিয়াতেই লিখে রাখা হয়। আর আখিরাতে সে সম্পর্কে তাদের জিজ্ঞেস করা হবে, এর সত্যতার প্রমাণ হাজির করতে বলা হবে। কিন্তু সেদিকে তারা কোনো পথ পাবে না। ইবন কাসীর জিজ্ঞাসার সময় বলেন কিয়ামতের দিন, আর বাক্যটিকে বলেন কঠোর হুমকি ও দৃঢ় সতর্কবাণী।"
          },
          {
            "en": "As-Sa'di adds that the asking cannot be escaped: the testimony will be written against them and they will be punished for it. Notice the wording, too. The verse asks a-shahidu, did they witness, and then calls their claim shahada, testimony, from the same root. To testify is to speak of what one has witnessed, and they spoke as witnesses of an event no one saw. Al-Qurtubi notes that the general reading is the passive sa-tuktabu, and lists readings outside it: sa-naktubu, We will write their testimony, from as-Sulami and others, and the plural, their testimonies, from Abu Raja'.",
            "bn": "সা'দী যোগ করেন, এ জিজ্ঞাসা এড়ানোর উপায় নেই। সাক্ষ্যটি তাদের বিরুদ্ধে লেখা থাকবে, আর এর জন্য তাদের শাস্তি পেতে হবে। শব্দগুলোও খেয়াল করার মতো। আয়াত প্রথমে জিজ্ঞেস করে আ-শাহিদূ, তারা কি প্রত্যক্ষ করেছে? তারপর তাদের দাবিটাকে বলে শাহাদা, সাক্ষ্য। দুটি শব্দ একই ধাতুর। সাক্ষ্য দেওয়া মানে নিজের দেখা বিষয়ে কথা বলা। আর এরা এমন এক ঘটনার সাক্ষী সেজে কথা বলেছে, যা কেউ দেখেনি। কুরতুবী জানান, সাধারণ কিরাআত কর্মবাচ্যে সাতুকতাবু। এর বাইরের কিছু কিরাআতও তিনি উল্লেখ করেন: সুলামী প্রমুখের কাছ থেকে সানাকতুবু, আমি তাদের সাক্ষ্য লিখে রাখব। আর আবু রাজা থেকে বহুবচনে, তাদের সাক্ষ্যগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "We Heard It From Our Fathers",
          "bn": "বাপ-দাদার মুখে শোনা কথা"
        },
        "p": [
          {
            "en": "Al-Baghawi relays from al-Kalbi and Muqatil that when the associators said this, the Prophet ﷺ asked them: what makes you know that they are female? They replied: we heard it from our fathers, and we testify that they did not lie. Then Allah said: their testimony will be written, and they will be asked about it in the hereafter. Al-Qurtubi gives the same exchange, introduced with wa qila, it has been said. Neither gives a chain for it, and neither presents it as an established occasion of revelation, so it is read here as an account they carry, not as the verse's cause.",
            "bn": "বাগাভী কালবী ও মুকাতিলের সূত্রে বর্ণনা করেন: শরিককারীরা যখন এ কথা বলল, নবী ﷺ তাদের জিজ্ঞেস করলেন, তোমরা কী করে জানলে যে ওরা নারী? তারা বলল, আমরা আমাদের বাপ-দাদার কাছে শুনেছি, আর আমরা সাক্ষ্য দিচ্ছি যে তাঁরা মিথ্যা বলেননি। তখন আল্লাহ বললেন: তাদের সাক্ষ্য লিখে রাখা হবে, আর আখিরাতে সে বিষয়ে তাদের জিজ্ঞাসা করা হবে। কুরতুবীও একই কথোপকথন আনেন, 'বলা হয়' কথাটি দিয়ে শুরু করে। কেউই এর সনদ দেননি, কেউই একে প্রতিষ্ঠিত শানে নুযূল হিসেবে পেশ করেননি। তাই একে তাফসীরকারদের বয়ে আনা এক বর্ণনা হিসেবেই পড়া ভালো, আয়াত নাযিলের কারণ হিসেবে নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. The reply in that account would lead straight into what 43:22 takes up, we found our fathers upon a way, and that verse has its own reflection. The point here is narrower: hearsay was offered under the name of testimony. Ibn Kathir, in remarks running into 43:20, lists among their errors that they worshipped the angels with no proof, evidence or permission from Allah, resting on opinion, desire and the imitation of their elders and forefathers.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ওই বর্ণনার জবাবটা সোজা গিয়ে মেলে ৪৩:২২ আয়াতের কথার সঙ্গে: আমরা আমাদের বাপ-দাদাকে এক পথের উপর পেয়েছি। সে আয়াতের আলাদা আলোচনা আছে। এখানকার কথাটা আরও সরু। শোনা কথাকে চালানো হয়েছে সাক্ষ্যের নামে। ইবন কাসীর ৪৩:২০ পর্যন্ত গড়ানো আলোচনায় তাদের ভুলগুলোর তালিকা দেন। তার একটি: তারা ফেরেশতাদের ইবাদত করেছে আল্লাহর কোনো প্রমাণ, দলিল বা অনুমতি ছাড়াই। ভিত্তি ছিল শুধু মত, খেয়াল-খুশি আর মুরব্বি ও পূর্বপুরুষদের অনুকরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Double Standard Exposed",
          "bn": "দুই রকম মাপের মুখোশ খোলা"
        },
        "p": [
          {
            "en": "The passage from 43:15 to 43:19 argues against a double standard. They gave Allah the share they disliked for themselves, and Ibn Kathir's abridged English puts the question plainly: how can they dislike that so much and yet attribute it to Allah? The disdain for daughters pictured in 43:17 is theirs, and the Qur'an reports it in order to condemn it. It is no verdict on women. The Qur'an elsewhere says that no worker's deed is lost, male or female (3:195), and promises a good life to whoever does good, male or female, as a believer (16:97).",
            "bn": "৪৩:১৫ থেকে ৪৩:১৯ পর্যন্ত পুরো আলোচনা এক দ্বিমুখী মাপকাঠির বিরুদ্ধে যুক্তি। নিজেদের জন্য যে ভাগ তারা অপছন্দ করত, সেটাই তারা আল্লাহর ভাগে দিয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ প্রশ্নটা সোজা করে রাখে: যা তারা এত অপছন্দ করে, তা আবার আল্লাহর প্রতি আরোপ করে কীভাবে? ৪৩:১৭ আয়াতে কন্যার প্রতি যে বিরাগের ছবি, তা তাদের নিজেদের। কুরআন তা তুলে ধরেছে নিন্দা করার জন্যই। এটা নারীদের ব্যাপারে কোনো রায় নয়। কুরআন অন্যত্র বলে, পুরুষ হোক বা নারী, কোনো আমলকারীর আমল নষ্ট করা হয় না (৩:১৯৫)। আর পুরুষ হোক বা নারী, যে মুমিন অবস্থায় সৎকাজ করে, তাকে উত্তম জীবনের প্রতিশ্রুতি দেয় (১৬:৯৭)।"
          },
          {
            "en": "Reading these verses as permission to belittle girls or women turns their argument upside down. This, too, needs saying plainly: the verse describes what certain associators said about the angels and the account they will be asked to give, and it licenses nothing against any living person or community. What it hands the reader instead is a test for one's own speech, and the test does not depend on who else fails it.",
            "bn": "এ আয়াতগুলোকে মেয়েশিশু বা নারীদের ছোট করার অনুমতি হিসেবে পড়লে এদের যুক্তিটাই উল্টে যায়। আরেকটা কথাও সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কিছু শরিককারী ফেরেশতাদের নিয়ে কী বলেছিল, আর এর জন্য তাদের কী জবাবদিহি করতে হবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। পাঠকের হাতে এ আয়াত তুলে দেয় নিজের কথা যাচাইয়ের একটা কষ্টিপাথর। অন্য কে সে পরীক্ষায় ফেল করল, তাতে এর কিছু যায় আসে না।"
          },
          {
            "en": "The test is simple to state and hard to keep. Before saying anything about Allah, about the unseen, or about a person whose matter I have not seen, ask the verse's question: was I there, or was I shown it by one who knows? If neither, the honest words are I do not know. Every confident sentence is also a testimony, and the verse says testimony is written. When it is read back, its source will matter more than its confidence.",
            "bn": "পরীক্ষাটা বলা সহজ, মেনে চলা কঠিন। আল্লাহর ব্যাপারে, গায়েবের ব্যাপারে, কিংবা এমন কোনো মানুষের ব্যাপারে যার বিষয়টা আমি নিজে দেখিনি, কিছু বলার আগে আয়াতের প্রশ্নটা নিজেকে করুন। আমি কি সেখানে ছিলাম? নাকি যিনি জানেন, তিনি আমাকে দেখিয়েছেন? দুটোর কোনোটাই না হলে সৎ কথা একটাই: আমি জানি না। জোর দিয়ে বলা প্রতিটি বাক্যও এক রকম সাক্ষ্য। আর আয়াত বলছে, সাক্ষ্য লিখে রাখা হয়। যেদিন তা পড়ে শোনানো হবে, সেদিন কতটা জোর দিয়ে বলা হয়েছিল তা নয়, দাম পাবে কথাটার উৎস।"
          }
        ]
      }
    ]
  },
  "43:20": {
    "sections": [
      {
        "h": {
          "en": "After the Daughters, an Excuse",
          "bn": "কন্যার দাবির পরে অজুহাত"
        },
        "p": [
          {
            "en": "Wa qalu law sha'a ar-Rahmanu ma 'abadnahum: and they said, had the Most Merciful willed, we would not have worshipped them. The passage has been building a case against its speakers. In 43:15 they assigned Him a portion from among His own servants; in 43:16 the Qur'an asks whether He took daughters for Himself and chose sons for them; in 43:19 they made the angels, servants of the Most Merciful, female. Now the speakers stop describing and start defending. They do not deny the worship. They explain it, and the explanation they reach for is Allah's own will.",
            "bn": "ওয়া কালূ লাও শা-আর রাহমানু মা আবাদনাহুম: তারা বলে, দয়াময় চাইলে আমরা এদের পূজা করতাম না। আগের আয়াতগুলো ধাপে ধাপে এই বক্তাদের বিরুদ্ধে অভিযোগ সাজিয়ে এনেছে। ৪৩:১৫ আয়াতে তারা আল্লাহর বান্দাদের একাংশকে তাঁর অংশ বানিয়েছে। ৪৩:১৬ আয়াতে কুরআন জানতে চায়, তিনি কি নিজের জন্য কন্যা নিলেন আর তোমাদের জন্য বেছে দিলেন পুত্র? ৪৩:১৯ আয়াতে দয়াময়ের বান্দা ফেরেশতাদের তারা নারী বানিয়েছে। এবার বক্তারা বর্ণনা থামিয়ে আত্মপক্ষ সমর্থনে নামে। পূজার কথা তারা অস্বীকার করে না, বরং তার কারণ দেখায়। আর কারণ হিসেবে টেনে আনে খোদ আল্লাহর ইচ্ছাকে।"
          },
          {
            "en": "Who said it? At-Tabari and al-Muyassar open their comment on the verse the same way: these polytheists of Quraysh said it. The Qur'an's reply comes in two short clauses: ma lahum bi-dhalika min 'ilm, they have no knowledge of that, and in hum illa yakhrusun, they do nothing but guess. None of the commentaries fetched for this verse attaches a hadith to it, so everything that follows rests on the verse itself, on its neighbours, and on what the commentators say about its words.",
            "bn": "কথাটা কাদের মুখের? তাবারী আর মুয়াসসার দুজনেই আয়াতের আলোচনা শুরু করেন একই কথায়: কুরাইশের এই মুশরিকরা এ কথা বলেছিল। কুরআনের জবাব আসে দুটি ছোট বাক্যে। মা লাহুম বিযালিকা মিন ইলম: এ বিষয়ে তাদের কোনো জ্ঞান নেই। ইন হুম ইল্লা ইয়াখরুসূন: তারা কেবল আন্দাজে কথা বলে। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই সামনের সব আলোচনা দাঁড়িয়ে আছে আয়াতটির উপর, তার আশপাশের আয়াতের উপর, আর এর শব্দগুলো নিয়ে তাফসীরকারদের বক্তব্যের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Them: Angels, Idols, or Both",
          "bn": "এরা কারা: ফেরেশতা, মূর্তি, না দুটোই"
        },
        "p": [
          {
            "en": "The pronoun in 'abadnahum, we worshipped them, carries no name, and the commentators fill it in differently. Al-Baghawi says it means the angels, giving that view from Qatada, Muqatil and al-Kalbi. As-Sa'di reads it the same way: they argued for their worship of the angels from the divine will. Al-Qurtubi's paraphrase also puts the angels in their mouths: had the Most Merciful willed, as you claim, we would not have worshipped these angels. On this reading the pronoun picks up the angels named in the verse before.",
            "bn": "আবাদনাহুম, আমরা এদের পূজা করেছি: সর্বনামটির সঙ্গে কোনো নাম জোড়া নেই, আর তাফসীরকারেরা শূন্যস্থানটা ভরেছেন ভিন্ন ভিন্নভাবে। বাগাভী বলেন, এখানে উদ্দেশ্য ফেরেশতারা, আর মতটি তিনি আনেন কাতাদা, মুকাতিল ও কালবী থেকে। সা'দীও একইভাবে পড়েন: ফেরেশতাপূজার পক্ষে তারা দলিল দিয়েছিল আল্লাহর ইচ্ছা দিয়ে। কুরতুবীর ব্যাখ্যাতেও তাদের মুখে ফেরেশতাদের কথা: তোমাদের দাবিমতো দয়াময় চাইলে আমরা এই ফেরেশতাদের পূজা করতাম না। এ পাঠে সর্বনামটি ফিরে যায় আগের আয়াতে বলা ফেরেশতাদের দিকে।"
          },
          {
            "en": "Mujahid reads it otherwise. At-Tabari carries his gloss through a chain from Ibn Abi Najih: the pronoun is for the idols. At-Tabari's own paraphrase follows the same line, having the speakers say, had the Most Merciful willed, we would not have worshipped our idols which we worship besides Him. Al-Baghawi sets Mujahid's view, the idols, beside the first without choosing between them. Al-Muyassar leaves the pronoun wide: had the Most Merciful willed, we would not have worshipped anyone besides Him.",
            "bn": "মুজাহিদের পাঠ আলাদা। তাবারী ইবন আবী নাজীহের সূত্রে তাঁর ব্যাখ্যা আনেন: সর্বনামটি মূর্তিগুলোর জন্য। তাবারীর নিজের ব্যাখ্যাও এই পথে চলে। তাঁর ভাষায় বক্তারা বলছে, দয়াময় চাইলে আমরা আমাদের সেই মূর্তিগুলোর পূজা করতাম না, যাদের আমরা তাঁকে ছেড়ে পূজা করি। বাগাভী প্রথম মতের পাশেই মুজাহিদের মতটি, অর্থাৎ মূর্তি, রেখে দেন, কোনোটিকে বেছে নেন না। মুয়াসসার সর্বনামটিকে খোলা রাখেন: দয়াময় চাইলে আমরা তাঁকে ছাড়া আর কারও পূজা করতাম না।"
          },
          {
            "en": "Ibn Kathir joins the two. In his paraphrase the speakers mean these idols, which are made in the image of the angels, the angels being, in their belief, the daughters of Allah. The commentators leave the disagreement standing, and so does this article. Whichever object of worship the pronoun names, the excuse attached to it is the same: they placed the responsibility for their worship on the will of the Most Merciful, and that excuse is what the rest of the verse answers.",
            "bn": "ইবন কাসীর দুটিকে মিলিয়ে দেন। তাঁর ব্যাখ্যায় বক্তারা বোঝাচ্ছে এই মূর্তিগুলো, যেগুলো বানানো হয়েছে ফেরেশতাদের আকৃতিতে। আর ফেরেশতারা তাদের বিশ্বাসে আল্লাহর কন্যা। তাফসীরকারেরা মতভেদটা যেমন আছে তেমনই রেখে দিয়েছেন, এ লেখাও তাই রাখছে। সর্বনামটি যাকেই বোঝাক, তার সঙ্গে জোড়া অজুহাতটা এক। নিজেদের পূজার দায় তারা চাপিয়েছে দয়াময়ের ইচ্ছার উপর। আয়াতের বাকি অংশ জবাব দেয় ঠিক এই অজুহাতেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Alone, So Approved?",
          "bn": "ছাড় পেয়েছি, তাই সম্মতি?"
        },
        "p": [
          {
            "en": "What did they think the sentence proved? At-Tabari spells out the inference hidden inside it. Their claim, in his paraphrase, ran like this: had the Most Merciful willed, we would not have worshipped our idols, and the only reason He has not brought punishment down on us for worshipping them is that He is pleased with our worship of them. Al-Baghawi gives the same reasoning in nearly the same words: He has not hastened our punishment for this worship only because He is pleased with it.",
            "bn": "বাক্যটা দিয়ে তারা আসলে কী প্রমাণ করতে চেয়েছিল? ভেতরে লুকানো যুক্তিটা তাবারী খুলে দেখান। তাঁর ব্যাখ্যায় তাদের দাবি দাঁড়ায় এমন: দয়াময় চাইলে আমরা আমাদের মূর্তিগুলোর পূজা করতাম না। এই পূজার জন্য তিনি যে আমাদের উপর কোনো শাস্তি নামাননি, তার একটাই কারণ, আমাদের পূজায় তিনি সন্তুষ্ট। বাগাভী প্রায় একই ভাষায় একই যুক্তি দেন: এই পূজার জন্য তিনি আমাদের শাস্তি দিতে তাড়াহুড়া করেননি, কারণ এতে তিনি সন্তুষ্ট।"
          },
          {
            "en": "Al-Qurtubi records the same line among their arguments: part of what they said was that Allah had commanded this of them, or was pleased with it, and that is why He had neither forbidden them nor hurried punishment upon them. Ibn Kathir's paraphrase frames it as knowledge and consent: had Allah wanted, He would have come between us and the worship of these idols; He knows of it, and He keeps us upon it. In every version, a respite from punishment is being read as a verdict of approval.",
            "bn": "কুরতুবীও তাদের যুক্তির তালিকায় একই কথা রাখেন। তাদের কথার মধ্যে এটাও ছিল যে আল্লাহই তাদের এর আদেশ দিয়েছেন, কিংবা এতে খুশি হয়েছেন। সে কারণেই তিনি তাদের নিষেধও করেননি, দ্রুত শাস্তিও দেননি। ইবন কাসীরের ব্যাখ্যায় দাবিটা জানা আর মেনে নেওয়ার রূপ নেয়: আল্লাহ চাইলে আমাদের আর এই মূর্তিপূজার মাঝখানে আড়াল হয়ে দাঁড়াতেন। তিনি তো সবই জানেন, আর আমাদের এর উপরই রেখে দিয়েছেন। প্রতিটি ভাষ্যেই শাস্তি না আসাকে পড়া হচ্ছে সম্মতির রায় হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Spoken Toward Falsehood",
          "bn": "সত্য বাক্য, বাতিল মতলব"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears a different tone in the sentence. The polytheists, he says, spoke by way of mockery and ridicule: had the Most Merciful willed, as you claim, we would not have worshipped these angels. The words 'as you claim' turn the sentence back on the believers, so that it lands as a taunt aimed at them rather than as any kind of confession. His judgement on it fits into one short formula: this was, coming from them, a word of truth by which falsehood was intended.",
            "bn": "কুরতুবী বাক্যটার মধ্যে আরেকটা সুর শুনতে পান। তাঁর মতে মুশরিকরা কথাটা বলেছিল ঠাট্টা আর বিদ্রূপের ভঙ্গিতে: তোমাদের দাবিমতো দয়াময় চাইলে আমরা এই ফেরেশতাদের পূজা করতাম না। 'তোমাদের দাবিমতো' কথাটুকুই বাক্যটাকে ঘুরিয়ে দেয় মুমিনদের দিকে। ফলে এটা কোনো স্বীকারোক্তি থাকে না, হয়ে দাঁড়ায় তাদের প্রতি খোঁচা। কুরতুবীর রায় একটিমাত্র ছোট সূত্রে বাঁধা: তাদের মুখে এটি ছিল সত্য কথা, কিন্তু উদ্দেশ্য ছিল বাতিল।"
          },
          {
            "en": "The truth in it he grants at once. Everything happens by Allah's will, and His will must come to pass, as must what He knows; therefore, he says, no one can use it as an argument. What runs contrary to what He knows and wills, he adds, still lies within His power, even though it does not happen. Then he turns the excuse around: had they worshipped Allah in place of the idols, we would know that Allah had willed from them what came from them.",
            "bn": "সত্যের অংশটুকু তিনি সঙ্গে সঙ্গেই মেনে নেন। সবকিছুই আল্লাহর ইচ্ছায় ঘটে। তাঁর ইচ্ছা বাস্তবায়িত হবেই, তাঁর জ্ঞানও তেমনই। তাই, তিনি বলেন, একে দলিল বানানোর কোনো উপায় নেই। তিনি আরও যোগ করেন, আল্লাহ যা জানেন ও চান তার বিপরীতটাও তাঁর কুদরতের ভেতরেই থাকে, যদিও তা ঘটে না। তারপর তিনি অজুহাতটাকে উল্টে দেন: তারা যদি মূর্তির বদলে আল্লাহর ইবাদত করত, তাহলেও আমরা জানতাম, তাদের কাছ থেকে যা ঘটেছে আল্লাহ তা-ই চেয়েছিলেন।"
          },
          {
            "en": "On his account, then, the will gives them no argument in either direction, because it would have covered the opposite choice just as surely. He also notes that he has already treated this meaning in two earlier places: under 6:148 in Surat al-An'am, where the polytheists say that had Allah willed they would not have associated partners, and under 36:47 in Ya Sin, which he quotes: shall we feed one whom Allah would have fed, had He willed?",
            "bn": "তাঁর হিসাবে তাই এই ইচ্ছা তাদের কোনো দিকেই দলিল জোগায় না। কারণ তারা উল্টো পথ বেছে নিলেও তা একইভাবে তাঁর ইচ্ছার আওতায় পড়ত। কুরতুবী এটাও জানান যে একই অর্থ নিয়ে তিনি আগে দুই জায়গায় আলোচনা করেছেন। একটি সূরা আনআমের ৬:১৪৮ আয়াতে, যেখানে মুশরিকরা বলে, আল্লাহ চাইলে আমরা শিরক করতাম না। অন্যটি সূরা ইয়াসীনের ৩৬:৪৭ আয়াতে, যার অংশ তিনি উদ্ধৃত করেন: আমরা কি তাকে খাওয়াব, আল্লাহ চাইলে যাকে নিজেই খাওয়াতেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Unsound in Reason and Revelation",
          "bn": "যুক্তিতেও অচল, শরীয়তেও"
        },
        "p": [
          {
            "en": "As-Sa'di calls this an argument the polytheists have never stopped resorting to, and he judges it void in itself on two counts: in reason and in the Shari'a. On reason, he says that no person of sense accepts an appeal to the decree, and that anyone who took that road in any one of his own affairs would not be able to keep his footing on it. The excuse, on this account, cannot be lived by consistently, not even by the one who offers it.",
            "bn": "সা'দী বলেন, এটি এমন এক যুক্তি, যার কাছে মুশরিকরা বারবার ফিরে আসে, কখনো ছাড়ে না। তাঁর বিচারে যুক্তিটা নিজেই অচল, দুই দিক থেকে: বুদ্ধির দিক থেকে আর শরীয়তের দিক থেকে। বুদ্ধির কথায় তিনি বলেন, কোনো বিবেকবান মানুষ তাকদীরের দোহাই মেনে নেয় না। আর কেউ যদি নিজের জীবনের কোনো একটি ব্যাপারেও এই পথ ধরে, সে পথে তার পা টিকবে না। মানে, যে এই অজুহাত দেয়, সে নিজেও একে ধারাবাহিকভাবে মেনে চলতে পারে না।"
          },
          {
            "en": "On the Shari'a, as-Sa'di says that Allah has voided this argument and reports it only from those who associate partners with Him and deny His messengers. He has established the proof over His servants, so that no one is left with any argument against Him at all, and that is why the verse answers as it does. Al-Muyassar makes the same point through the messengers: Allah established the proof over His servants by sending messengers and sending down books, so appealing to the decree after the messengers have warned is the most void of everything void.",
            "bn": "শরীয়তের কথায় সা'দী বলেন, আল্লাহ এই যুক্তিকে বাতিল করে দিয়েছেন। কুরআনে তিনি এটি উল্লেখ করেছেন কেবল তাদের মুখে, যারা তাঁর সঙ্গে শরিক করে আর তাঁর রাসূলদের মিথ্যা বলে। বান্দাদের উপর তিনি দলিল কায়েম করে দিয়েছেন, ফলে তাঁর বিরুদ্ধে কারও হাতে কোনো দলিলই বাকি নেই। এ কারণেই আয়াত এভাবে জবাব দেয়। মুয়াসসার একই কথা বলেন রাসূলদের প্রসঙ্গ টেনে: রাসূল পাঠিয়ে আর কিতাব নাজিল করে আল্লাহ বান্দাদের উপর দলিল কায়েম করেছেন। তাই রাসূলদের সতর্কবাণী আসার পরে কাযা-কদরের দোহাই দেওয়া বাতিলের মধ্যেও সবচেয়ে বাতিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Errors in One Stance",
          "bn": "এক অবস্থানে চারটি ভুল"
        },
        "p": [
          {
            "en": "Ibn Kathir counts four errors gathered in their position. First, they ascribed a child to Allah, who is exalted and sanctified far above that. Second, they claimed He had chosen daughters over sons, and made the angels, who are servants of the Most Merciful, female. Third, they worshipped them with no evidence, no proof and no permission from Allah, on nothing but opinions and desires, the imitation of forebears, elders and fathers, and blind stumbling in the deepest ignorance.",
            "bn": "ইবন কাসীর তাদের অবস্থানে জড়ো হওয়া চারটি ভুল গুনে দেখান। প্রথমত, তারা আল্লাহর জন্য সন্তান সাব্যস্ত করেছে, অথচ তিনি এর বহু ঊর্ধ্বে, পবিত্র ও মহান। দ্বিতীয়ত, তারা দাবি করেছে, তিনি পুত্রের বদলে কন্যা বেছে নিয়েছেন, আর দয়াময়ের বান্দা ফেরেশতাদের বানিয়েছে নারী। তৃতীয়ত, তারা এদের পূজা করেছে কোনো দলিল, কোনো প্রমাণ বা আল্লাহর কোনো অনুমতি ছাড়াই। ভিত্তি ছিল কেবল মনগড়া মত আর খেয়ালখুশি, পূর্বপুরুষ, মুরুব্বি ও বাপদাদার অন্ধ অনুকরণ, আর ঘোর জাহিলিয়াতে অন্ধের মতো হাতড়ে বেড়ানো।"
          },
          {
            "en": "Fourth, they argued from the fact that the decree had left them in that state, when proof comes only through the Shari'a. In this argument, Ibn Kathir says, they showed great ignorance, because Allah has rejected it in the strongest terms. Ever since He first sent messengers and revealed books, He has commanded that He alone be worshipped, with no partner, and forbidden the worship of anything besides Him. He cites 16:36 and 43:45 for this, the second from later in this same surah.",
            "bn": "চতুর্থত, তাকদীর তাদের ওই অবস্থায় রেখে দিয়েছে, এটাকেই তারা দলিল বানিয়েছে। অথচ দলিল আসে কেবল শরীয়ত থেকে। ইবন কাসীর বলেন, এই যুক্তি দিয়ে তারা মস্ত অজ্ঞতার পরিচয় দিয়েছে। কারণ আল্লাহ একে সবচেয়ে কঠোর ভাষায় প্রত্যাখ্যান করেছেন। প্রথম রাসূল পাঠানো আর প্রথম কিতাব নাজিলের সময় থেকেই তিনি আদেশ দিয়ে আসছেন, ইবাদত হবে একমাত্র তাঁরই, তাঁর কোনো শরিক নেই। আর নিষেধ করে আসছেন তাঁকে ছাড়া অন্য কিছুর ইবাদত। এর পক্ষে তিনি ১৬:৩৬ ও ৪৩:৪৫ আয়াত আনেন, যার দ্বিতীয়টি এই সূরারই সামনের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge of Which Claim",
          "bn": "জ্ঞান নেই কোন দাবিতে"
        },
        "p": [
          {
            "en": "Ma lahum bi-dhalika min 'ilm: they have no knowledge of that. What does 'that' reach back to? Al-Qurtubi refers it past the excuse to 43:19: they have no knowledge behind their saying that the angels are Allah's daughters, the view he gives from Qatada, Muqatil and al-Kalbi. Mujahid and Ibn Jurayj, he reports, take it to mean the idols: they have no knowledge behind their worship of them. He also notes that the min before 'ilm is a connective particle, a sila.",
            "bn": "মা লাহুম বিযালিকা মিন ইলম: এ বিষয়ে তাদের কোনো জ্ঞান নেই। 'এ বিষয়' বলতে কোন কথার দিকে ইশারা? কুরতুবী একে অজুহাতটা পেরিয়ে নিয়ে যান ৪৩:১৯ আয়াতে। অর্থাৎ ফেরেশতারা আল্লাহর কন্যা, তাদের এই কথার পেছনে কোনো জ্ঞান নেই। মতটি তিনি আনেন কাতাদা, মুকাতিল ও কালবী থেকে। তিনি আরও জানান, মুজাহিদ ও ইবন জুরাইজ এর অর্থ নেন মূর্তি: মূর্তিপূজার পেছনে তাদের কোনো জ্ঞান নেই। সঙ্গে তিনি লক্ষ করেন, ইলম শব্দের আগের মিন এখানে সংযোজক অব্যয়, যাকে বলে সিলা।"
          },
          {
            "en": "Others tie it to the excuse just spoken. At-Tabari reads it as no knowledge of the truth of what they say, the claim he had already unpacked as a claim of His pleasure: they say it as conjecture and falsehood, because they have no report from Me about it and no proof, only supposition and reckoning. Al-Muyassar keeps that wording, speaking of no report from Allah and no proof. Ibn Kathir makes it no knowledge of the soundness of what they said and argued from.",
            "bn": "অন্যরা একে জুড়ে দেন সদ্য বলা অজুহাতটার সঙ্গে। তাবারীর পাঠে অর্থ হলো, তারা যা বলছে তার বাস্তবতা সম্পর্কে তাদের কোনো জ্ঞান নেই। আর এই দাবিকে তিনি আগেই খুলে দেখিয়েছেন আল্লাহর সন্তুষ্টির দাবি হিসেবে। তাঁর ভাষায়, তারা কথাটা বলে আন্দাজে আর মিথ্যা বানিয়ে, কারণ এ ব্যাপারে আমার পক্ষ থেকে তাদের কাছে কোনো খবর নেই, কোনো প্রমাণও নেই, আছে কেবল ধারণা আর অনুমান। মুয়াসসারও প্রায় এ ভাষাই রাখেন: আল্লাহর পক্ষ থেকে কোনো খবর নেই, প্রমাণও নেই। ইবন কাসীরের ভাষায়, তারা যা বলেছে আর যা দিয়ে দলিল দিয়েছে, তার শুদ্ধতা সম্পর্কে তাদের কোনো জ্ঞান নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Yakhrusun: Guessing in the Dark",
          "bn": "ইয়াখরুসূন: অন্ধকারে ঢিল ছোড়া"
        },
        "p": [
          {
            "en": "In hum illa yakhrusun: they do nothing but guess. Al-Baghawi keeps both claims in view here. They are only lying, he says, in their saying that Allah is pleased with their worship; and, under 'it was said', the guess is their saying that the angels are female and the daughters of Allah. Al-Qurtubi glosses the verb as surmising and lying, Ibn Kathir as lying and inventing speech, and as-Sa'di as a guess with no evidence for it, a stumbling about like a night-blind camel.",
            "bn": "ইন হুম ইল্লা ইয়াখরুসূন: তারা কেবল আন্দাজে কথা বলে। বাগাভী এখানে দুটি দাবিই চোখের সামনে রাখেন। তাঁর মতে, আল্লাহ তাদের পূজায় সন্তুষ্ট, এ কথায় তারা নিছক মিথ্যা বলছে। আর 'বলা হয়' কথাটি জুড়ে তিনি আরেকটি মত আনেন: আন্দাজটা হলো তাদের এই দাবি যে ফেরেশতারা নারী, আল্লাহর কন্যা। ক্রিয়াটির অর্থ কুরতুবী করেন আন্দাজ করা ও মিথ্যা বলা। ইবন কাসীর করেন মিথ্যা বলা ও কথা বানানো। সা'দীর ভাষায়, এমন আন্দাজ যার পক্ষে কোনো দলিল নেই, রাতকানা উটনীর মতো এলোমেলো হোঁচট খাওয়া।"
          },
          {
            "en": "Mujahid adds a gloss of another kind, which at-Tabari carries on the closing clause and Ibn Kathir on the two clauses together: they do not know Allah's power over that. Where the other readings ask what they lack knowledge of, this gloss points to whose power they do not know. The very next verse, 43:21, takes up the question of sources from another side, asking whether they were given a book before it to which they are holding fast.",
            "bn": "মুজাহিদ আরেক ধরনের ব্যাখ্যা যোগ করেন। তাবারী তা আনেন শেষ বাক্যটির ব্যাখ্যায়, আর ইবন কাসীর দুটি বাক্য একসঙ্গে ধরে: এ বিষয়ে আল্লাহর কুদরত তারা জানে না। অন্য ব্যাখ্যাগুলো প্রশ্ন তোলে, কোন বিষয়ে তাদের জ্ঞান নেই। এ ব্যাখ্যা দেখিয়ে দেয়, কার কুদরত তারা জানে না। ঠিক পরের আয়াত, ৪৩:২১, উৎসের প্রশ্নটা তোলে আরেক দিক থেকে: এর আগে কি তাদের কোনো কিতাব দেওয়া হয়েছিল, যা তারা আঁকড়ে ধরে আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "When the Excuse Is Ours",
          "bn": "অজুহাত যখন নিজের মুখে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what the idolaters of Quraysh said, as at-Tabari and al-Muyassar identify the speakers, together with the Qur'an's answer to them. It describes their claim and the reply, nothing more. It licenses nothing against any living person or community, and it gives no one a warrant to brand others as the people of this verse. Its use for a reader lies elsewhere: in checking whether the same reasoning has found its way into one's own speech.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় কুরাইশের মূর্তিপূজারিরা কী বলেছিল, আর তার জবাবে কুরআন কী বলেছে। বক্তাদের এভাবেই চিহ্নিত করেন তাবারী ও মুয়াসসার। আয়াত তাদের দাবি আর তার জবাবটুকুই বর্ণনা করে, এর বেশি কিছু নয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কাউকে এই আয়াতের লোক বলে দেগে দেওয়ার অধিকারও কাউকে দেয় না। পাঠকের কাজ বরং নিজের দিকে তাকানো: একই যুক্তি কি চুপিচুপি আমার নিজের কথাতেও ঢুকে পড়েছে?"
          },
          {
            "en": "Put al-Qurtubi beside al-Muyassar and Ibn Kathir, and the line they draw is clear. Whatever happens, Allah has willed; what He commands is known from His messengers and His books, not read off the course of events. As-Sa'di's remark about reason can be tested at home. People rarely accept 'it was decreed' when someone else wrongs them. The harder question is whether I offer it when the wrong is mine, or take a long respite as a sign that He is pleased.",
            "bn": "কুরতুবীকে মুয়াসসার আর ইবন কাসীরের পাশে রাখলে তাঁদের টানা রেখাটা পরিষ্কার হয়ে যায়। যা-ই ঘটে, আল্লাহর ইচ্ছাতেই ঘটে। কিন্তু তিনি কী আদেশ দেন, তা জানা যায় তাঁর রাসূল আর কিতাব থেকে, ঘটনার গতি দেখে নয়। বুদ্ধি নিয়ে সা'দীর কথাটা ঘরে বসেই যাচাই করা যায়। অন্য কেউ আমার উপর অন্যায় করে 'কপালে ছিল' বললে আমরা কমই তা মেনে নিই। আসল প্রশ্ন হলো, অন্যায়টা যখন আমার, তখন কি আমি নিজেই এই কথা বলি? কিংবা লম্বা অবকাশকে ধরে নিই তাঁর সন্তুষ্টির আলামত?"
          }
        ]
      }
    ]
  },
  "43:22": {
    "sections": [
      {
        "h": {
          "en": "Rather, They Said",
          "bn": "বরং তারা বলল"
        },
        "p": [
          {
            "en": "Bal qalu inna wajadna aba'ana 'ala ummatin wa inna 'ala atharihim muhtadun: rather, they say, we found our fathers upon an umma, and in their footsteps we are guided. The verse opens on bal, rather, and the word answers what came just before it. In 43:20 the idolaters claim that had the Most Merciful willed, they would not have worshipped the angels. In 43:21 the Qur'an asks whether a book was given to them before this, which they hold fast to.",
            "bn": "বাল কালূ ইন্না ওয়াজাদনা আবাআনা আলা উম্মাতিন ওয়া ইন্না আলা আসারিহিম মুহতাদূন: বরং তারা বলে, বাপদাদাদের আমরা এক উম্মাহর উপর পেয়েছি, আর তাদের পদচিহ্ন ধরেই আমরা হিদায়াত পেয়েছি। আয়াত শুরু হয়েছে 'বাল' দিয়ে, মানে বরং। শব্দটা ঠিক আগের কথার জবাব দিচ্ছে। ৪৩:২০ আয়াতে মুশরিকরা দাবি করে, দয়াময় চাইলে আমরা ফেরেশতাদের ইবাদত করতাম না। ৪৩:২১ আয়াতে কুরআন প্রশ্ন রাখে: এর আগে কি তাদের কোনো কিতাব দেওয়া হয়েছিল, যা তারা আঁকড়ে ধরে আছে?"
          },
          {
            "en": "At-Tabari joins the two verses directly. We gave these speakers no book from Us commanding them to worship these idols, he paraphrases; instead they said, we found our fathers who came before us worshipping them, so we worship them as they did. Ibn Kathir, in the Arabic, reads the verse the same way: they have no support for their shirk except the taqlid of fathers and grandfathers. The abridged English Ibn Kathir sets 43:21 beside 30:35, where an authority speaking for their shirk is likewise asked for and not found.",
            "bn": "তাবারী দুই আয়াতকে সরাসরি জুড়ে দেন। তাঁর ভাষ্যে কথাটা এমন: এই লোকদের আমি নিজের পক্ষ থেকে এমন কোনো কিতাব দিইনি, যা তাদের এসব মূর্তির ইবাদতের হুকুম দেয়। তারা বরং বলেছে, আমাদের আগের বাপদাদাদের আমরা এদের পূজা করতে দেখেছি, তাই তারা যেমন পূজা করত আমরাও তেমন করি। আরবি ইবন কাসীরও আয়াতটি এভাবেই পড়েন: শিরকের পক্ষে বাপদাদার তাকলীদ ছাড়া তাদের আর কোনো অবলম্বন নেই। সংক্ষিপ্ত ইংরেজি ইবন কাসীর ৪৩:২১ আয়াতের পাশে রাখে ৩০:৩৫ আয়াতকে। সেখানেও তাদের শিরকের পক্ষে কথা বলা কোনো সনদের খোঁজ করা হয়, আর তা মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Umma Means Here",
          "bn": "এখানে উম্মাহর অর্থ"
        },
        "p": [
          {
            "en": "Ibn Kathir states that umma here means religion, as it does in 21:92, inna hadhihi ummatukum ummatan wahida, truly this umma of yours is one umma. The abridged English cites 23:52 for the same wording. At-Tabari glosses it as religion and creed, din and milla, and adds that this was their worship of idols. He then gives his chains: Mujahid said milla; Ibn Abbas said religion; Qatada said religion; al-Suddi said religion. As-Sa'di and al-Baghawi both write religion and creed.",
            "bn": "ইবন কাসীর বলেন, উম্মাহ এখানে দ্বীন অর্থে এসেছে, যেমন এসেছে ২১:৯২ আয়াতে: ইন্না হাযিহী উম্মাতুকুম উম্মাতাঁও ওয়াহিদা, নিশ্চয়ই তোমাদের এই উম্মাহ এক উম্মাহ। সংক্ষিপ্ত ইংরেজি সংস্করণ একই শব্দের জন্য উদ্ধৃত করে ২৩:৫২ আয়াত। তাবারী অর্থ করেন দ্বীন ও মিল্লাত, আর যোগ করেন যে সেটা ছিল তাদের মূর্তিপূজা। তারপর সনদসহ বর্ণনা আনেন। মুজাহিদ বলেছেন মিল্লাত। ইবন আব্বাস (রাঃ) বলেছেন দ্বীন। কাতাদা বলেছেন দ্বীন। সুদ্দীও বলেছেন দ্বীন। সা'দী আর বাগাভী দুজনেই লেখেন দ্বীন ও মিল্লাত।"
          },
          {
            "en": "Al-Qurtubi collects a wider spread. From Umar ibn Abd al-Aziz: a way and a school, tariqa and madhhab. From Qatada and Atiyya: a religion, with a line of Qays ibn al-Khatim, we were on our fathers' umma, and the later follows the earlier. From Mujahid and Qutrub: religion, creed. He notes that some copies read 'ala millatin, upon a creed. Al-Farra' is reported to gloss it as a qibla, a direction of worship, and al-Akhfash as uprightness. Al-Qurtubi's own verdict is that these views are close to one another.",
            "bn": "কুরতুবী আরও বিস্তৃত তালিকা দেন। উমর ইবন আবদুল আযীযের মতে অর্থ তরীকা ও মাযহাব, অর্থাৎ পথ ও মত। কাতাদা ও আতিয়্যার মতে দ্বীন। সঙ্গে কাইস ইবন খাতীমের একটি পঙক্তি: আমরা বাপদাদার উম্মাহর উপর ছিলাম, পরের জন আগের জনকে অনুসরণ করে। মুজাহিদ ও কুতরুবের মতে দ্বীন, মিল্লাত। তিনি জানান, কোনো কোনো মুসহাফে আছে 'আলা মিল্লাতিন', এক মিল্লাতের উপর। ফাররা থেকে বর্ণিত অর্থ কিবলা, মানে ইবাদতের দিক। আখফাশের মতে সোজা পথে অটল থাকা। কুরতুবীর নিজের রায়: এসব মত পরস্পরের কাছাকাছি।"
          },
          {
            "en": "Mujahid reaches the reader in three forms: as milla in at-Tabari's chain, as religion and creed in al-Qurtubi, and as an imam, a leader, in al-Baghawi. The reports differ, and none is set above the others here. What is absent is worth noticing too. None of the commentators consulted here glosses umma in this verse as a community or a nation. Every gloss is something one stands upon and walks along: a religion, a creed, a way, a direction, or, in one report, a leader who goes in front.",
            "bn": "মুজাহিদের বক্তব্য পাঠকের কাছে আসে তিনটি রূপে। তাবারীর সনদে তা মিল্লাত, কুরতুবীতে দ্বীন ও মিল্লাত, আর বাগাভীতে ইমাম, মানে নেতা। বর্ণনাগুলো আলাদা, এখানে কোনোটিকে অন্যটির উপরে বসানো হচ্ছে না। কী নেই, সেটাও লক্ষ করার মতো। যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এ আয়াতে উম্মাহর অর্থ সম্প্রদায় বা জাতি করেনি। প্রতিটি অর্থই এমন কিছু, যার উপর মানুষ দাঁড়ায় আর যা ধরে হাঁটে: দ্বীন, মিল্লাত, পথ, দিক, কিংবা একটি বর্ণনায় সামনে চলা নেতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Umma or Imma",
          "bn": "উম্মাহ, নাকি ইম্মাহ"
        },
        "p": [
          {
            "en": "At-Tabari records a difference of reading. The general body of reciters in the cities read 'ala ummatin, with a damma, in the sense he has described: religion, creed and established practice. Mujahid and Umar ibn Abd al-Aziz are reported to have read 'ala immatin, with a kasra, and the meaning of that form was itself disputed. Some took imma as a way, a verbal noun from amamtu al-qawm, I went before the people. Others took it as ease and dominion, citing a line of Adi ibn Zayd about prosperity, kingship and imma before the graves closed over them.",
            "bn": "তাবারী পাঠের একটি ভিন্নতা উল্লেখ করেন। বিভিন্ন শহরের কারীদের অধিকাংশ পড়েছেন 'আলা উম্মাতিন', পেশ দিয়ে, যার অর্থ তিনি আগেই বলেছেন: দ্বীন, মিল্লাত ও প্রচলিত রীতি। মুজাহিদ ও উমর ইবন আবদুল আযীয সম্পর্কে বর্ণিত আছে, তাঁরা পড়তেন 'আলা ইম্মাতিন', যের দিয়ে। এই রূপের অর্থ নিয়েও মতভেদ হয়েছে। কেউ বলেছেন ইম্মাহ মানে পথ, 'আমামতুল কাওম' থেকে আসা ক্রিয়াবাচক বিশেষ্য, অর্থাৎ আমি লোকদের আগে আগে চললাম। কেউ বলেছেন সুখস্বাচ্ছন্দ্য ও রাজত্ব। প্রমাণ হিসেবে তাঁরা আনেন আদী ইবন যায়দের একটি পঙক্তি, যেখানে সমৃদ্ধি, রাজত্ব আর ইম্মাহর পর কবর তাদের ঢেকে দেয়।"
          },
          {
            "en": "At-Tabari settles the reading firmly: the damma, which he will not allow any other reading to replace, because the authoritative reciters of the cities agree on it. As for those who read with a kasra, he holds that they meant only a way and a method, not ease and dominion. His reason is short: nobody says, we found our fathers upon a blessing and we follow them in it, because following belongs to religions and creeds, while dominion is not something anyone who wants it can reach by following. Al-Qurtubi adds Qatada among those who read imma.",
            "bn": "পাঠের প্রশ্নে তাবারী দৃঢ় অবস্থান নেন। পেশই সঠিক, এর বদলে অন্য পাঠ তিনি অনুমোদন করেন না, কারণ শহরগুলোর নির্ভরযোগ্য কারীরা এতে একমত। আর যাঁরা যের দিয়ে পড়েছেন, তাঁর মতে তাঁরাও পথ ও পদ্ধতিই বুঝিয়েছেন, সুখস্বাচ্ছন্দ্য বা রাজত্ব নয়। কারণটা তিনি ছোট করে বলেন। কেউ এমন বলে না যে বাপদাদাদের আমরা এক নিয়ামতের উপর পেয়েছি আর তাতে তাদের অনুসরণ করছি। অনুসরণ চলে দ্বীন ও মিল্লাতে। রাজত্ব এমন জিনিস নয় যে কেউ চাইলেই অনুসরণ করে তা পেয়ে যাবে। কুরতুবী ইম্মাহ পাঠকারীদের মধ্যে কাতাদার নামও যোগ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Footsteps Called Guidance",
          "bn": "পদচিহ্নকেই হিদায়াত ভাবা"
        },
        "p": [
          {
            "en": "Wa inna 'ala atharihim muhtadun. At-Tabari reads it as: we are on our fathers' traces in the religion they held, guided, meaning we follow them along their method. He gives Ibn Abbas, we are on their religion, and Qatada, we follow them in that. Ibn Kathir explains 'ala atharihim as behind them, and calls muhtadun a claim from them with no proof. Al-Baghawi puts the same point from another side: they made themselves out to be guided by the bare act of following their fathers.",
            "bn": "ওয়া ইন্না আলা আসারিহিম মুহতাদূন। তাবারীর ব্যাখ্যায় এর মানে: বাপদাদারা যে দ্বীনে ছিল, তার চিহ্ন ধরে আমরা হিদায়াতের উপর আছি, অর্থাৎ তাদের পদ্ধতিতেই তাদের অনুসরণ করছি। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আমরা তাদের দ্বীনের উপর আছি। কাতাদার কথাও আনেন: আমরা এতে তাদের অনুসারী। ইবন কাসীর 'আলা আসারিহিম'-এর অর্থ করেন তাদের পেছনে পেছনে। আর মুহতাদূন সম্পর্কে বলেন, এটা তাদের এমন দাবি, যার কোনো দলিল নেই। বাগাভী একই কথা অন্য দিক থেকে বলেন: শুধু বাপদাদার অনুসরণ করেই তারা নিজেদের হিদায়াতপ্রাপ্ত বানিয়ে নিয়েছে।"
          },
          {
            "en": "As-Sa'di draws out what the claim was for: so we will not follow what Muhammad ﷺ brought. The next verse, 43:23, repeats the sentence with muqtadun, following as a model, in place of muhtadun. Al-Qurtubi notices the change and says the meaning is one, and he gives Qatada's gloss of muqtadun as followers. The Muyassar, on this very verse, already uses both ideas, following them and taking them as a model. None of the commentators consulted here builds a contrast between the two words, and this article does not build one either.",
            "bn": "দাবিটা কিসের জন্য, সা'দী তা খুলে দেখান: অতএব মুহাম্মাদ ﷺ যা এনেছেন, আমরা তা মানব না। পরের আয়াত ৪৩:২৩ একই বাক্য ফিরিয়ে আনে, তবে মুহতাদূনের জায়গায় মুকতাদূন, মানে আদর্শ ধরে অনুসরণকারী। কুরতুবী এ বদলটা লক্ষ করেন এবং বলেন, অর্থ একই। সঙ্গে কাতাদার ব্যাখ্যা দেন: মুকতাদূন মানে অনুসারী। মুয়াসসার এই আয়াতের ব্যাখ্যাতেই দুটি ভাব একসঙ্গে ব্যবহার করে: তাদের অনুসরণ করা, আর তাদের আদর্শ মানা। আনা তাফসীরগুলোর কোনোটিই এ দুই শব্দের মধ্যে কোনো পার্থক্য দাঁড় করায়নি। এই প্রবন্ধও দাঁড় করাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Flimsiest of Doubts",
          "bn": "সবচেয়ে ঠুনকো সংশয়"
        },
        "p": [
          {
            "en": "As-Sa'di grants that the idolaters had something to say, then weighs it. Yes, they have a doubt, he writes, among the flimsiest of doubts: the taqlid of their misguided fathers, by which the disbelievers have never stopped turning back the call of the messengers. Al-Qurtubi, on this verse, draws a principle from it. In this, he says, is proof that taqlid of this kind is void, since Allah blamed them for imitating their fathers and for abandoning reflection on what the Messenger ﷺ was calling them to.",
            "bn": "মুশরিকদের কিছু বলার ছিল, সা'দী তা মেনে নেন, তারপর ওজন করে দেখেন। হ্যাঁ, তাদের একটা সংশয় আছে, তিনি লেখেন, তবে সংশয়গুলোর মধ্যে সবচেয়ে ঠুনকো। সেটা হলো তাদের পথভ্রষ্ট বাপদাদার তাকলীদ, যা দিয়ে কাফিররা বরাবর রাসূলদের দাওয়াত ফিরিয়ে দিয়ে এসেছে। কুরতুবী এ আয়াত থেকে একটি মূলনীতি বের করেন। তাঁর মতে এতে প্রমাণ আছে যে এ ধরনের তাকলীদ বাতিল। কারণ আল্লাহ তাদের নিন্দা করেছেন বাপদাদার অন্ধ অনুকরণের জন্য, আর রাসূল ﷺ যেদিকে ডাকছিলেন তা নিয়ে চিন্তা না করার জন্য।"
          },
          {
            "en": "Read side by side, the commentators agree on what is being followed and why it fails. At-Tabari names it as idol worship. Ibn Kathir says they had no support beyond imitation. Al-Qurtubi pairs the imitation with a refusal to look at what was being brought to them. The verse that precedes asks for a book from Allah, and the answer offered in its place is a family memory. On these readings, the fault the verse exposes is resting a claim about guidance on nothing but having found it already there.",
            "bn": "তাফসীরগুলো পাশাপাশি রাখলে দেখা যায়, কী অনুসরণ করা হচ্ছিল আর কেন তা টেকে না, এ নিয়ে তাঁরা একমত। তাবারী সোজা নাম বলেন: মূর্তিপূজা। ইবন কাসীর বলেন, অনুকরণ ছাড়া তাদের আর কোনো অবলম্বন ছিল না। কুরতুবী অনুকরণের সঙ্গে জুড়ে দেন তাদের কাছে যা আনা হচ্ছিল তার দিকে তাকাতে অস্বীকার করা। আগের আয়াত চেয়েছিল আল্লাহর কাছ থেকে আসা কিতাব। তার জায়গায় তারা হাজির করল পরিবারের স্মৃতি। এই ব্যাখ্যাগুলো অনুযায়ী আয়াতটি যে দোষ ধরিয়ে দেয় তা হলো, শুধু আগে থেকে পাওয়া গেছে বলে কোনো কিছুকে হিদায়াত দাবি করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Following Blamed, Following Allowed",
          "bn": "নিন্দিত অনুসরণ, অনুমোদিত অনুসরণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi says on this verse that the matter was treated in full under al-Baqara, and at 2:170 he sets out two sides. Some, he writes, used that verse to condemn taqlid, since Allah blamed the disbelievers for following their fathers in falsehood. In falsehood that is correct, he answers; but taqlid in the truth is among the foundations of the religion and a refuge for the person who cannot reach independent reasoning. Scholars differed on allowing it in matters of creed, he adds, while in subsidiary rulings it is sound.",
            "bn": "কুরতুবী এ আয়াতে বলেন, বিষয়টি সূরা বাকারায় পুরোপুরি আলোচিত হয়েছে। ২:১৭০ আয়াতে তিনি দুই দিক তুলে ধরেন। তিনি লেখেন, কেউ কেউ সে আয়াত দিয়ে তাকলীদের নিন্দায় দলিল বানিয়েছে, কারণ বাতিল বিষয়ে বাপদাদার অনুসরণের জন্য আল্লাহ কাফিরদের দোষ দিয়েছেন। তাঁর জবাব: বাতিলের বেলায় কথাটা ঠিক। কিন্তু হকের ক্ষেত্রে তাকলীদ দ্বীনের অন্যতম ভিত্তি, আর যে নিজে দলিল বিচার করতে পারে না তার আশ্রয়। তিনি আরও বলেন, আকীদার বিষয়ে এর বৈধতা নিয়ে আলেমদের মতভেদ আছে, তবে শাখাগত মাসআলায় তা সঠিক।"
          },
          {
            "en": "He defines taqlid there as accepting a statement without proof. The layperson who is not equipped to derive rulings, he writes, must seek out the most learned person of his time and town and act on his answer, citing 16:43: ask the people of remembrance if you do not know. On creed he reports a split. Ibn Atiyya said the umma agreed that taqlid in matters of belief is void, while others, among them Abu Bakr ibn al-Arabi and Ibn Dirbas, recorded a disagreement on it.",
            "bn": "সেখানে তিনি তাকলীদের সংজ্ঞা দেন: দলিল ছাড়া কারও কথা মেনে নেওয়া। যে সাধারণ মানুষের বিধান বের করার যোগ্যতা নেই, তাঁর মতে তার কর্তব্য হলো নিজের সময় ও শহরের সবচেয়ে জ্ঞানী মানুষকে খুঁজে বের করা এবং তাঁর ফতোয়া অনুযায়ী আমল করা। এর দলিল হিসেবে তিনি আনেন ১৬:৪৩ আয়াত: তোমরা না জানলে আহলুয যিকরকে জিজ্ঞেস করো। আকীদার প্রশ্নে তিনি মতভেদের কথা জানান। ইবন আতিয়্যা বলেছেন, বিশ্বাসের বিষয়ে তাকলীদ বাতিল হওয়ার ব্যাপারে উম্মাহ একমত। অন্যদিকে আবু বকর ইবনুল আরাবী ও ইবন দিরবাসসহ কেউ কেউ এ বিষয়ে মতভেদ থাকার কথা উল্লেখ করেছেন।"
          },
          {
            "en": "Al-Qurtubi then quotes Ibn Dirbas, who cites this very passage against those who allow taqlid in matters of tawhid. Ibn Dirbas sets beside it Yusuf (AS) in 12:38, praised for following the creed of his fathers Ibrahim, Ishaq and Ya'qub (AS), because those fathers were prophets following revelation. This article reports these positions as al-Qurtubi gives them and rules on none of them. When following a scholar is sound, and in what, is a question for the scholars of fiqh and usul, not for a reflection on one verse.",
            "bn": "এরপর কুরতুবী ইবন দিরবাসের বক্তব্য উদ্ধৃত করেন। যারা তাওহিদের বিষয়ে তাকলীদ জায়েয বলে, তাদের বিরুদ্ধে ইবন দিরবাস দলিল দেন ঠিক এই আয়াতগুলো দিয়ে। পাশাপাশি তিনি আনেন ১২:৩৮ আয়াতে ইউসুফ (আঃ)-এর কথা। বাপদাদা ইবরাহীম, ইসহাক ও ইয়াকুব (আঃ)-এর মিল্লাত অনুসরণের জন্য সেখানে তাঁর প্রশংসা করা হয়েছে, কারণ সেই বাপদাদারা ছিলেন ওহির অনুসারী নবী। কুরতুবী এসব মত যেভাবে দিয়েছেন, এই প্রবন্ধ সেভাবেই জানাচ্ছে। কোনোটির পক্ষে রায় দিচ্ছে না। কোন বিষয়ে কখন আলেমের অনুসরণ সঠিক, সে প্রশ্নের জবাব ফিকহ ও উসূলের আলেমদের কাজ, একটি আয়াত নিয়ে এক চিন্তাভাবনার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Said It First",
          "bn": "কথাটা প্রথম কারা বলেছিল"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari's chain, places the saying: the idolaters of Quraysh said that, we found our fathers upon a religion. Al-Qurtubi relates from Muqatil that the verse came down about several named leaders of Quraysh; the report reaches us without a chain in the text, so the names are left aside here. The next verse, 43:23, widens the frame: every town that received a warner heard its affluent say the same words. Al-Qurtubi reads that as consolation for the Prophet ﷺ, and the abridged English Ibn Kathir remarks that their hearts and their words are alike, citing 51:52 and 51:53.",
            "bn": "তাবারীর সনদে কাতাদা জানান, কথাটা কাদের: কুরাইশের মুশরিকরা বলেছিল, বাপদাদাদের আমরা এক দ্বীনের উপর পেয়েছি। কুরতুবী মুকাতিল থেকে বর্ণনা করেন, আয়াতটি কুরাইশের কয়েকজন নেতার বিষয়ে নাজিল হয়েছিল, আর তাঁদের নামও তিনি বলেন। কুরতুবীর লেখায় বর্ণনাটির কোনো সনদ নেই, তাই নামগুলো এখানে বাদ রাখা হলো। পরের আয়াত ৪৩:২৩ পরিসর বড় করে: যে জনপদেই সতর্ককারী গেছেন, সেখানকার সচ্ছল লোকেরা একই কথা বলেছে। কুরতুবী একে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে পড়েন। সংক্ষিপ্ত ইংরেজি ইবন কাসীর মন্তব্য করে, তাদের অন্তর আর কথা একই রকম, এবং দলিল হিসেবে আনে ৫১:৫২ ও ৫১:৫৩ আয়াত।"
          },
          {
            "en": "None of the commentators consulted here attaches a hadith to this verse, so none is cited here. One thing must also be said plainly. The verse reports what certain idolaters said when they turned away from a messenger, and it records the Qur'an's judgement on that saying. It licenses nothing against any living person or community. It names no group of today as the forefather-followers, and no reader may use it to put that label on a family, a people or a school. Its question is turned on the one who reads it.",
            "bn": "আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস আনা হয়নি। আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি জানায়, কিছু মুশরিক একজন রাসূলকে প্রত্যাখ্যান করার সময় কী বলেছিল, আর সে কথার উপর কুরআনের রায় কী। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। বর্তমানের কোনো দলকে সে 'বাপদাদার অনুসারী' বলে চিহ্নিত করে না। কোনো পরিবার, জাতি বা মাযহাবের গায়ে এই তকমা লাগাতে কোনো পাঠক একে ব্যবহার করতে পারে না। এর প্রশ্নটা ঘুরে আসে পাঠকের নিজের দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Found and Guided",
          "bn": "পাওয়া আর পথ পাওয়ার মাঝখানে"
        },
        "p": [
          {
            "en": "Look again at the shape of their sentence. It has two halves joined by and: we found, and we are guided. The first half is a report about the past. The second is a claim about truth. Nothing stands between them. The book that 43:21 asks for, a word from Allah behind the practice, is never produced. At-Tabari's reading of bal makes the gap visible: the evidence that should have been there is replaced by the plain fact of having found it so.",
            "bn": "তাদের বাক্যটির গড়ন আবার দেখুন। দুটি অংশ, মাঝে 'আর'। আমরা পেয়েছি, আর আমরা হিদায়াতপ্রাপ্ত। প্রথম অংশ অতীতের খবর। দ্বিতীয় অংশ সত্যের দাবি। দুইয়ের মাঝখানে কিছুই নেই। ৪৩:২১ আয়াত যে কিতাব চেয়েছিল, অর্থাৎ এই রীতির পেছনে আল্লাহর কোনো বাণী, তা কখনো হাজির করা হয় না। 'বাল' শব্দের যে ব্যাখ্যা তাবারী দেন, তাতে ফাঁকটা স্পষ্ট হয়ে ওঠে। যেখানে দলিল থাকার কথা ছিল, সেখানে বসে আছে শুধু এটুকু: আমরা এমনই পেয়েছি।"
          },
          {
            "en": "Every reader has found much already in place: words of prayer learned at home, habits of a town, the views of a circle. The verse does not ask anyone to throw that away, and al-Qurtubi's own example of praised following is a prophet walking in his fathers' creed. What it asks is whether anything fills the space between found and guided. Some inheritances, held up to that question, turn out to rest on revelation. Others turn out to rest on nothing but having been there first.",
            "bn": "প্রত্যেক পাঠকই অনেক কিছু আগে থেকে তৈরি অবস্থায় পেয়েছেন: ঘরে শেখা দোয়ার শব্দ, এলাকার রীতি, চেনা মহলের মতামত। আয়াতটি কাউকে এসব ছুড়ে ফেলতে বলে না। কুরতুবী প্রশংসিত অনুসরণের যে উদাহরণ এনেছেন, তা তো একজন নবীর, যিনি বাপদাদার মিল্লাত ধরে চলেছেন। আয়াতের প্রশ্ন বরং এটা: পাওয়া আর হিদায়াতের মাঝের ফাঁকটা কি কোনো কিছু দিয়ে ভরা আছে? এ প্রশ্নের সামনে রাখলে কিছু উত্তরাধিকার দেখা যায় ওহির উপর দাঁড়িয়ে আছে। আর কিছু দাঁড়িয়ে আছে শুধু আগে থেকে থাকার জোরে।"
          }
        ]
      }
    ]
  },
  "43:24": {
    "sections": [
      {
        "h": {
          "en": "A Question Put to Inheritance",
          "bn": "উত্তরাধিকারের সামনে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Qala awa-law ji'tukum bi-ahda mimma wajadtum 'alayhi aba'akum: he said, And even if I brought you something more guiding than what you found your fathers upon? Qalu inna bima ursiltum bihi kafirun: they said, Indeed we, in that with which you were sent, are disbelievers. The verse is two sentences, a question and a reply, and it closes a short passage. The people had already given their defence in 43:22 and 43:23: they found their fathers on a way and walk in their tracks. That claim has its own treatment at 43:22.",
            "bn": "কালা আওয়া লাও জি'তুকুম বিআহদা মিম্মা ওয়াজাদতুম আলাইহি আবাআকুম: সে বলল, তোমাদের বাপ-দাদাকে যার উপর পেয়েছ, আমি যদি তার চেয়ে বেশি পথ দেখানো কিছু নিয়ে আসি, তবুও? কালু ইন্না বিমা উরসিলতুম বিহি কাফিরুন: তারা বলল, তোমাদের যা দিয়ে পাঠানো হয়েছে, আমরা তা অস্বীকার করি। আয়াতটি দুই বাক্যের, একটি প্রশ্ন আর একটি জবাব। এখানেই একটি ছোট অংশ শেষ হয়। লোকেরা ৪৩:২২ ও ৪৩:২৩ আয়াতে নিজেদের অজুহাত আগেই দিয়েছিল: বাপ-দাদাকে তারা এক পথে পেয়েছে, তাদের পদচিহ্ন ধরেই চলে। সে দাবির আলাদা আলোচনা ৪৩:২২ আয়াতে।"
          },
          {
            "en": "This article's ground is what was said back to that claim, and what the people said in return. The order is worth noticing. The reply does not open with a charge against the fathers, and it does not open with a threat. It asks the people to compare: what they inherited, set against what is now brought to them. Their answer leaves the comparison unmade. It does not say the offer is worse or the old way better. It rejects the whole message, and the next verse, 43:25, records what followed.",
            "bn": "এ লেখার বিষয় সেই দাবির জবাব, আর জবাবের উত্তরে লোকেরা যা বলেছিল। ক্রমটা খেয়াল করার মতো। জবাব শুরু হয় না বাপ-দাদার বিরুদ্ধে অভিযোগ দিয়ে, হুমকি দিয়েও না। শুরু হয় তুলনার আহ্বানে। এক দিকে উত্তরাধিকারে পাওয়া পথ, অন্য দিকে এখন যা আনা হয়েছে। তাদের উত্তরে সেই তুলনা আর হয়ই না। প্রস্তাবটা খারাপ, বা পুরোনো পথটা ভালো, এমন কিছুও তারা বলে না। গোটা বার্তাটাই তারা ফিরিয়ে দেয়। তারপর কী ঘটেছিল, পরের আয়াত ৪৩:২৫ তা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Qala, Qul, and Two Verbs",
          "bn": "কালা না কুল, জি'তুকুম না জি'নাকুম"
        },
        "p": [
          {
            "en": "The mushaf text used here reads qala, he said. Al-Baghawi records that the word is read two ways: Ibn 'Amir and Hafs read qala, as a report, and the others read qul, Say, as a command. A second difference sits in the verb that follows. Abu Ja'far read ji'nakum, We brought you, in the plural, while the others read ji'tukum, I brought you, in the singular. Al-Qurtubi lists the same four forms, qul and qala, ji'tukum and ji'nakum, without naming who read which.",
            "bn": "এখানে ব্যবহৃত মুসহাফের পাঠ কালা, অর্থাৎ সে বলল। বাগাভী জানান, শব্দটি দুইভাবে পড়া হয়। ইবন আমির ও হাফস পড়েছেন কালা, সংবাদ হিসেবে। বাকিরা পড়েছেন কুল, অর্থাৎ বলুন, আদেশ হিসেবে। পরের ক্রিয়াতেও একটি ভিন্নতা আছে। আবু জাফর পড়েছেন জি'নাকুম, আমরা এনেছি, বহুবচনে। বাকিরা পড়েছেন জি'তুকুম, আমি এনেছি, একবচনে। কুরতুবীও এই চারটি রূপ উল্লেখ করেন, কুল ও কালা, জি'তুকুম ও জি'নাকুম। তবে কে কোনটি পড়েছেন, সে নাম তিনি দেন না।"
          },
          {
            "en": "At-Tabari's note on the readings concerns the verb alone. He gives the readers of the great cities, except Abu Ja'far, as reading ji'tukum with the letter ta, reports of Abu Ja'far that he read ji'nakum, and prefers ji'tukum because the authoritative body of readers agrees on it. In his note both forms are cited after qul. The first difference is more than grammar, as al-Baghawi's own labels show: qala tells what was said, while qul instructs someone to say it. That leads straight to the question of who is speaking.",
            "bn": "তাবারীর কিরাআত-আলোচনা শুধু ক্রিয়াটি নিয়ে। তিনি বলেন, আবু জাফর ছাড়া বড় বড় নগরের কারিরা 'তা' অক্ষর দিয়ে জি'তুকুম পড়েছেন। আবু জাফর সম্পর্কে বর্ণিত আছে, তিনি পড়েছেন জি'নাকুম। তাবারী জি'তুকুমকেই গ্রহণ করেন, কারণ প্রামাণ্য কারিদের সম্মিলিত অবস্থান এর পক্ষে। তাঁর আলোচনায় দুটি রূপই এসেছে কুল শব্দের পরে। প্রথম ভিন্নতাটা নিছক ব্যাকরণের নয়, বাগাভীর দেওয়া পরিচয়েই তা বোঝা যায়। কালা জানায় কী বলা হয়েছিল, আর কুল কাউকে তা বলার নির্দেশ দেয়। এখান থেকেই প্রশ্ন ওঠে, কথাটা কার মুখের।"
          }
        ]
      },
      {
        "h": {
          "en": "Warner of Old, or the Prophet",
          "bn": "আগের সতর্ককারী, নাকি নবী ﷺ"
        },
        "p": [
          {
            "en": "As-Sa'di reads the question as spoken by every messenger. His words: for this reason every messenger says to whoever opposed him with this false doubt, and he quotes the question. On this reading the verse continues the story opened in 43:23, where Allah says He sent no warner into any town before the Prophet except that its affluent answered with their fathers. The warner of that verse is the speaker, and the reply belongs to every such warner in every such town.",
            "bn": "সা'দীর মতে প্রশ্নটি প্রত্যেক রাসূলের মুখের কথা। তাঁর ভাষায়: এ কারণেই যে-ই এই বাতিল সংশয় নিয়ে রাসূলের বিরোধিতা করেছে, প্রত্যেক রাসূল তাকে বলেন। এরপর তিনি প্রশ্নটি উদ্ধৃত করেন। এভাবে পড়লে আয়াতটি ৪৩:২৩ আয়াতে শুরু হওয়া কাহিনিরই ধারাবাহিকতা। সেখানে আল্লাহ বলছেন, নবীর আগে তিনি যে জনপদেই সতর্ককারী পাঠিয়েছেন, সেখানকার বিত্তশালীরা বাপ-দাদার দোহাই দিয়ে জবাব দিয়েছে। কথাটা বলছেন সেই আয়াতের সতর্ককারী, আর প্রতিটি জনপদে প্রত্যেক সতর্ককারীর জবাবই এই।"
          },
          {
            "en": "Other commentators read the command qul and hear the Prophet ﷺ. At-Tabari: Allah says to His Prophet Muhammad, Say, O Muhammad, to these idolaters of your people who say, we found our fathers on a way. Ibn Kathir, in the Arabic and the abridged English alike: Say, O Muhammad, to these idolaters. Al-Qurtubi: say, O Muhammad, to your people, and he adds that the address is to the Prophet ﷺ. Al-Baghawi quotes az-Zajjaj: say to them, O Muhammad, will you follow what you found your fathers upon, even if I bring you something more guiding?",
            "bn": "অন্য তাফসীরকারেরা আদেশসূচক কুল পড়েন, আর কথাটা শোনেন নবী ﷺ-এর মুখে। তাবারী বলেন, আল্লাহ তাঁর নবী মুহাম্মাদকে বলছেন: হে মুহাম্মাদ, আপনার কওমের এই মুশরিকদের বলুন, যারা বলে আমরা বাপ-দাদাকে এক পথে পেয়েছি। আরবি ও সংক্ষিপ্ত ইংরেজি, দুই সংস্করণেই ইবন কাসীর বলেন: হে মুহাম্মাদ, এই মুশরিকদের বলুন। কুরতুবীর ভাষ্য: হে মুহাম্মাদ, আপনার কওমকে বলুন। তিনি যোগ করেন, সম্বোধন নবী ﷺ-এর প্রতি। বাগাভী যাজ্জাজের কথা উদ্ধৃত করেন: হে মুহাম্মাদ, তাদের বলুন, আমি যদি তার চেয়ে বেশি পথ দেখানো কিছু আনি, তবুও কি তোমরা বাপ-দাদাকে যার উপর পেয়েছ তারই অনুসরণ করবে?"
          },
          {
            "en": "The Muyassar holds both together: Muhammad ﷺ and the messengers who came before him said this to whoever opposed him with that false doubt. The difference stays a difference here, and the article takes no side. At-Tabari narrows the gap from his own side. Though he hears the Prophet ﷺ, he says the people answered him as the nations before them answered their prophets. On either reading, then, the exchange is one exchange, repeated wherever a warner met the argument from the fathers.",
            "bn": "মুয়াসসার দুটোকে একসঙ্গে রাখে: যে-ই এই বাতিল সংশয় নিয়ে বিরোধিতা করেছে, তাকে মুহাম্মাদ ﷺ এ কথা বলেছেন, তাঁর আগের রাসূলগণও বলেছেন। ভিন্নমতটা এখানে ভিন্নমত হিসেবেই থাকছে, এ লেখা কোনো পক্ষ নিচ্ছে না। তাবারী নিজের দিক থেকে দূরত্বটা কমিয়ে আনেন। কথাটা তিনি নবী ﷺ-এর মুখে শুনলেও বলেন, লোকেরা তাঁকে সেই জবাবই দিয়েছিল, যা তাদের আগের জাতিগুলো নিজেদের নবীদের দিয়েছিল। তাই যেভাবেই পড়া হোক, এ কথোপকথন একটিই। যেখানেই কোনো সতর্ককারী বাপ-দাদার দোহাইয়ের মুখোমুখি হয়েছেন, সেখানেই তার পুনরাবৃত্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahda: More Guiding Than That",
          "bn": "আহদা: তার চেয়ে বেশি পথ দেখায়"
        },
        "p": [
          {
            "en": "Awa-law joins a question to and even if, and the commentators supply the question it leaves unsaid. The Muyassar: will you follow your fathers, even if I brought you from your Lord something more guiding? Al-Qurtubi has the same, with a more guiding religion than the religion of your fathers. The Qur'an puts the same awa-law to the same argument at 2:170, 5:104 and 31:21. There the even-if clause looks at the fathers themselves, what they knew and who was calling them. Here it looks at what has now arrived.",
            "bn": "আওয়া লাও শব্দজোড়ে প্রশ্নের সঙ্গে যুক্ত হয়েছে 'যদিও' বা 'তবুও'-র ভাব। প্রশ্নের যে অংশটা উহ্য, তাফসীরকারেরা তা পূরণ করে দেন। মুয়াসসারের ভাষায়: আমি যদি তোমাদের রবের কাছ থেকে বেশি পথ দেখানো কিছু নিয়ে আসি, তবুও কি তোমরা বাপ-দাদারই অনুসরণ করবে? কুরতুবীও একই কথা বলেন, শুধু বলেন বাপ-দাদার দ্বীনের চেয়ে বেশি পথ দেখানো দ্বীন। একই দোহাইয়ের সামনে কুরআন এই আওয়া লাও রেখেছে ২:১৭০, ৫:১০৪ ও ৩১:২১ আয়াতেও। সেখানে 'যদিও' অংশের দৃষ্টি বাপ-দাদার দিকে, তারা কী জানত আর কে তাদের ডাকছিল। এখানে দৃষ্টি সেই জিনিসের দিকে, যা এখন এসে পৌঁছেছে।"
          },
          {
            "en": "On ahda itself the glosses vary in their words. At-Tabari: more guiding to the path of truth, and better at pointing you to the way of right conduct, than the religion and creed you found your fathers on. The Muyassar repeats this almost word for word. Al-Qurtubi gives arshad, more rightly directed, and turns the question into a statement: have I not come to you from Allah with what is more guiding? Al-Baghawi gives bi-dinin aswab, with a religion more correct.",
            "bn": "আহদা শব্দের ব্যাখ্যায় শব্দচয়ন একেক জনের একেক রকম। তাবারী বলেন: সত্যের পথে বেশি পথ দেখায়, সৎপথের দিকে তোমাদের বেশি স্পষ্ট নির্দেশ দেয়, বাপ-দাদাকে যে দ্বীন ও মিল্লাতের উপর পেয়েছ তার চেয়ে। মুয়াসসার প্রায় হুবহু এ কথাই বলে। কুরতুবী অর্থ করেন আরশাদ, অর্থাৎ বেশি সঠিক দিশা। প্রশ্নটাকে তিনি একটি দাবিতে রূপ দেন: আমি কি আল্লাহর কাছ থেকে তোমাদের কাছে বেশি পথ দেখানো জিনিস নিয়ে আসিনি? বাগাভীর ব্যাখ্যা বিদীনিন আসওয়াব, অর্থাৎ অধিক সঠিক দ্বীন নিয়ে।"
          },
          {
            "en": "As-Sa'di folds the whole question into a few words: will you, then, follow me for the sake of guidance? Ahda comes from h-d-y, the same root as the guidance the people claimed for themselves in 43:22. None of the commentators consulted here stops on what the comparative grants or withholds from the fathers' way; each glosses it and moves on to the reply. The article follows them and does the same, since nothing in the sources it read supports a further claim about the word.",
            "bn": "সা'দী পুরো প্রশ্নটা কয়েকটি শব্দে গুটিয়ে আনেন: তাহলে কি তোমরা হিদায়াতের খাতিরে আমার অনুসরণ করবে? আহদা শব্দের ধাতু হ-দ-য়, ৪৩:২২ আয়াতে লোকেরা নিজেদের জন্য যে হিদায়াতের দাবি করেছিল, সেটারও একই ধাতু। তুলনাসূচক এ শব্দটি বাপ-দাদার পথকে কিছু দেয় কি না, সংগৃহীত কোনো তাফসীর সে প্রশ্নে থামেনি। প্রত্যেকে অর্থ বলে জবাবের দিকে এগিয়ে গেছেন। এ লেখাও তাঁদের অনুসরণ করছে, কারণ পড়া উৎসগুলোতে শব্দটি নিয়ে এর বেশি কিছু বলার ভিত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply That Skips the Question",
          "bn": "প্রশ্ন এড়িয়ে যাওয়া জবাব"
        },
        "p": [
          {
            "en": "Qalu inna bima ursiltum bihi kafirun. At-Tabari glosses kafirun as jahidun munkirun, deniers who reject, and he notes that the people answered as the nations before them, who belied their messengers, had answered their prophets. Set the reply beside the question and the gap is plain. Asked to compare, they do not compare. They offer no counter-claim that the message is worse, or that the fathers' way is better guided. The reply works not on what was brought but on the fact that it was brought at all.",
            "bn": "কালু ইন্না বিমা উরসিলতুম বিহি কাফিরুন। তাবারী কাফিরুন শব্দের অর্থ করেন জাহিদুন মুনকিরুন, অর্থাৎ অস্বীকারকারী, প্রত্যাখ্যানকারী। তিনি আরও বলেন, এরা জবাব দিয়েছিল ঠিক আগের সেই জাতিগুলোর মতো, যারা রাসূলদের মিথ্যা বলেছিল আর নিজেদের নবীদের এ কথাই বলেছিল। প্রশ্ন আর জবাব পাশাপাশি রাখলে ফাঁকটা চোখে পড়ে। তুলনা করতে বলা হয়েছিল, তারা তুলনা করে না। বার্তাটা খারাপ, বা বাপ-দাদার পথ বেশি সঠিক, এমন পাল্টা দাবিও তোলে না। কী আনা হয়েছে, জবাবটা তা নিয়ে নয়। আপত্তি এখানেই যে আদৌ কিছু আনা হয়েছে।"
          },
          {
            "en": "The verb ursiltum is plural, you were sent, though one speaker has asked. Al-Qurtubi explains it on his own reading: the address is to the Prophet ﷺ while the wording is plural, because belying him is belying everyone besides him. He paraphrases the object accordingly as everything the messengers were sent with. The refusal, on this account, is not aimed at one man's manner or one man's message. It reaches past him to the whole line of those sent before him, whose message he carried.",
            "bn": "উরসিলতুম ক্রিয়াটি বহুবচন, তোমাদের পাঠানো হয়েছে, যদিও প্রশ্ন করেছেন একজন। কুরতুবী নিজের পাঠ অনুযায়ী এর ব্যাখ্যা দেন। সম্বোধন নবী ﷺ-এর প্রতি, কিন্তু শব্দ বহুবচন, কারণ তাঁকে মিথ্যা বলা মানে তাঁকে ছাড়া বাকি সবাইকেও মিথ্যা বলা। সে অনুযায়ী তিনি অস্বীকৃত বিষয়টির অর্থ করেন: রাসূলদের যা কিছু দিয়ে পাঠানো হয়েছে, তার সবই। এ ব্যাখ্যায় প্রত্যাখ্যানটা কোনো এক ব্যক্তির আচরণ বা তাঁর একার বার্তার বিরুদ্ধে নয়। তা তাঁকে পেরিয়ে পৌঁছে যায় তাঁর আগে প্রেরিত সবার কাছে, যাঁদের বার্তাই তিনি বহন করছিলেন।"
          },
          {
            "en": "Al-Qurtubi also puts their meaning in plain words: we hold firm to our fathers' religion, we will not part from it, even if you bring us what is more guiding. The Muyassar adds the tone: they said it in obstinacy, 'inad, and calls them deniers and disbelievers. Al-Baghawi is shortest of all: they refused to accept. Read together, the three describe a refusal that did not wait on the answer to the question. The question gave the people a door, and the reply closed it without looking through.",
            "bn": "কুরতুবী তাদের কথার মর্ম সোজা ভাষায় বলেন: আমরা বাপ-দাদার দ্বীনে অটল, এ থেকে আমরা সরব না, তুমি এর চেয়ে বেশি পথ দেখানো কিছু আনলেও। মুয়াসসার জবাবের সুরটা যোগ করে: তারা কথাটা বলেছিল জেদ থেকে, যাকে বলে ইনাদ। তাদের সে অস্বীকারকারী ও কাফির বলে। বাগাভী সবচেয়ে সংক্ষেপে বলেন: তারা গ্রহণ করতে অস্বীকার করল। তিনটি ভাষ্য একসঙ্গে পড়লে বোঝা যায়, এ প্রত্যাখ্যান প্রশ্নের উত্তরের অপেক্ষা করেনি। প্রশ্নটা ছিল খুলে দেওয়া এক দরজা। জবাবটা ভেতরে না তাকিয়েই সে দরজা বন্ধ করে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Beneath the Refusal",
          "bn": "অস্বীকারের তলায় যা ছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir names what lay under it. In the Arabic: even if they had known and been certain of the soundness of what he brought them, they would not have yielded to it, because of their bad intent and their haughtiness towards the truth and its people. The abridged English renders the same: even if they were convinced of the truth, they will not follow it, because of their evil intentions and their arrogance. On his reading the obstacle was never a lack of evidence. It sat in the will.",
            "bn": "এর তলায় কী ছিল, ইবন কাসীর তা নাম ধরে বলেন। আরবিতে তাঁর কথা: তিনি যা এনেছেন তার সত্যতা যদি তারা জানতও, নিশ্চিতও হতো, তবু তা মেনে নিত না। কারণ তাদের নিয়ত মন্দ, আর সত্য ও সত্যের অনুসারীদের প্রতি তাদের ঔদ্ধত্য। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: সত্যের ব্যাপারে নিশ্চিত হলেও তারা তা অনুসরণ করবে না, তাদের অসৎ উদ্দেশ্য আর অহংকারের কারণে। তাঁর ব্যাখ্যায় বাধাটা কখনো প্রমাণের অভাব ছিল না। বাধা ছিল ইচ্ছার ভেতরে।"
          },
          {
            "en": "As-Sa'di draws the conclusion from the reply itself: by this it is known that they did not want to follow truth and guidance; their aim was only to follow falsehood and whim, al-hawa. The appeal to the fathers, on his reading, was not the real motive. When guidance was offered on the very terms they had claimed to value, they declined it. Al-Qurtubi adds that he has already treated taqlid, blind following, and its censure under Surat al-Baqara, and sees no point in repeating it.",
            "bn": "সা'দী সিদ্ধান্তটা টানেন জবাব থেকেই: এ থেকে জানা গেল, তারা সত্য ও হিদায়াতের অনুসরণ চায়নি। তাদের লক্ষ্য ছিল কেবল বাতিল আর প্রবৃত্তির, অর্থাৎ হাওয়ার অনুসরণ। তাঁর ব্যাখ্যায় বাপ-দাদার দোহাই আসল উদ্দেশ্য ছিল না। যে হিদায়াতের মূল্য তারা নিজেরাই দাবি করেছিল, সেই শর্তেই যখন হিদায়াত সামনে আনা হলো, তারা তা ফিরিয়ে দিল। কুরতুবী যোগ করেন, তাকলীদ বা অন্ধ অনুসরণ এবং তার নিন্দা নিয়ে তিনি সূরা বাকারায় আগেই আলোচনা করেছেন, তাই এখানে আবার বলার প্রয়োজন দেখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence in Many Towns",
          "bn": "বহু জনপদে একই বাক্য"
        },
        "p": [
          {
            "en": "The Qur'an records this reply, almost to the letter, more than once. At 34:34 the affluent of every town a warner entered say, inna bima ursiltum bihi kafirun. At 41:14 it is the answer of 'Ad and Thamud, named in 41:13, to the messengers who came to them. At 14:9 the people of Nuh (AS), 'Ad, Thamud and those after them say, inna kafarna bima ursiltum bihi. The abridged English Ibn Kathir, on this passage, says that their hearts and their words are similar.",
            "bn": "এই জবাব কুরআনে প্রায় হুবহু একাধিকবার এসেছে। ৩৪:৩৪ আয়াতে যে জনপদেই সতর্ককারী গেছেন, সেখানকার বিত্তশালীরা বলেছে: ইন্না বিমা উরসিলতুম বিহি কাফিরুন। ৪১:১৪ আয়াতে নিজেদের কাছে আসা রাসূলদের এ জবাবই দিয়েছে আদ ও সামুদ; তাদের নাম এসেছে ৪১:১৩ আয়াতে। ১৪:৯ আয়াতে নূহ (আঃ)-এর কওম, আদ, সামুদ ও তাদের পরবর্তীরা বলে: ইন্না কাফারনা বিমা উরসিলতুম বিহি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই অংশে বলে, তাদের অন্তর আর তাদের কথা একই রকম।"
          },
          {
            "en": "The surah then shows the same sentence arriving in Makkah. After a passage on Ibrahim (AS), who told his father and his people, I am free of what you worship (43:26), the Qur'an says the truth and a clear messenger came to these people too (43:29). When it came, they said, this is magic, and indeed we are disbelievers in it (43:30): wa-inna bihi kafirun. Before that turn comes 43:25, So We took retribution from them, which this article leaves as the passage's close.",
            "bn": "এরপর সূরা দেখায়, একই বাক্য এসে পৌঁছেছে মক্কায়। মাঝে ইবরাহীম (আঃ)-এর কথা আসে। তিনি তাঁর পিতা ও কওমকে বলেছিলেন: তোমরা যাদের ইবাদত কর, তাদের থেকে আমি সম্পর্কহীন (৪৩:২৬)। তারপর কুরআন বলে, এদের কাছেও এসেছিল সত্য আর স্পষ্ট রাসূল (৪৩:২৯)। সত্য যখন এল, তারা বলল: এটা জাদু, আর আমরা তা অস্বীকার করি (৪৩:৩০), ওয়া ইন্না বিহি কাফিরুন। ইবরাহীম (আঃ)-এর প্রসঙ্গে যাওয়ার আগে আসে ৪৩:২৫ আয়াত: অতঃপর আমি তাদের থেকে প্রতিশোধ নিলাম। এ লেখায় সেটি এই অংশের সমাপ্তি হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence, Only a Mirror",
          "bn": "অনুমতি নয়, কেবল আয়না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes refusers whom the Qur'an condemns: people who heard a messenger and rejected his message whole, and 43:25 states their end. It speaks only of what it names. It licenses nothing against any living person or community, and gives nobody the right to name a family, a people or a group as these refusers. No commentator consulted here attaches a hadith or an occasion of revelation to this verse, so the article cites none.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন প্রত্যাখ্যানকারীদের বর্ণনা দেয়, যাদের কুরআন নিন্দা করেছে। তারা রাসূলের কথা শুনেছিল, তারপর তাঁর বার্তা পুরোটাই ফিরিয়ে দিয়েছিল। তাদের পরিণতি জানায় ৪৩:২৫ আয়াত। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো পরিবার, জাতি বা দলকে এই প্রত্যাখ্যানকারীদের কাতারে ফেলার অধিকারও কাউকে দেয় না। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস বা শানে নুযূল যুক্ত করেনি, তাই এ লেখাতেও তা নেই।"
          },
          {
            "en": "What the verse leaves the reader is its question. Awa-law ji'tukum bi-ahda: and even if something more guiding came to you? Every person carries ways of thinking and doing that were found rather than chosen. The verse does not ask anyone to despise where they came from. It asks whether what was found can still be weighed when better guidance from Allah arrives, or whether the answer was fixed before the question was heard. The refusers answered without looking. The reader still can look.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় তার প্রশ্নটি। আওয়া লাও জি'তুকুম বিআহদা: যদি তোমাদের কাছে আরও বেশি পথ দেখানো কিছু আসে, তবুও? প্রত্যেক মানুষ এমন কিছু চিন্তা আর অভ্যাস বয়ে বেড়ায়, যা সে বেছে নেয়নি, শুধু পেয়েছে। আপনি কোথা থেকে এসেছেন, তা তুচ্ছ করতে আয়াতটি বলে না। শুধু জানতে চায়, আল্লাহর কাছ থেকে উৎকৃষ্ট পথনির্দেশ এলে পাওয়া জিনিসটা আপনি আবার মেপে দেখতে পারেন কি না। নাকি প্রশ্ন শোনার আগেই উত্তর ঠিক হয়ে আছে? সেই প্রত্যাখ্যানকারীরা না দেখেই জবাব দিয়েছিল। আপনার এখনো দেখার সুযোগ আছে।"
          }
        ]
      }
    ]
  },
  "43:26": {
    "sections": [
      {
        "h": {
          "en": "The Forefather Brought Forward",
          "bn": "সামনে আনা হলো পূর্বপুরুষকে"
        },
        "p": [
          {
            "en": "The verse does not arrive out of nowhere. From 43:22 the people of Makkah have one answer to the call: we found our fathers upon a way, and in their footsteps we are guided. 43:23 says the affluent of every earlier town said the same, 43:24 has the warner ask whether they would hold to it even against better guidance, and 43:25 ends on the fate of the deniers. Then comes wa-idh qala Ibrahim, and when Ibrahim said. The Muyassar reads it as an address to the Messenger: mention, O Messenger, when Ibrahim said this.",
            "bn": "আয়াতটি হঠাৎ করে আসেনি। ৪৩:২২ থেকেই মক্কার লোকদের দাওয়াতের জবাব একটাই: আমরা বাপদাদাকে এক পথের উপর পেয়েছি, তাদের পায়ের ছাপ ধরেই আমরা হিদায়াতপ্রাপ্ত। ৪৩:২৩ জানায়, আগের প্রতিটি জনপদের বিত্তশালীরাও একই কথা বলেছিল। ৪৩:২৪ আয়াতে সতর্ককারী জিজ্ঞেস করেন, এর চেয়ে ভালো হিদায়াত নিয়ে এলেও কি তোমরা ওটাই আঁকড়ে থাকবে? আর ৪৩:২৫ শেষ হয় মিথ্যারোপকারীদের পরিণতিতে। এরপরই আসে ওয়া ইয কালা ইবরাহীম: আর যখন ইবরাহীম বলেছিলেন। মুয়াসসার একে রাসূলের প্রতি সম্বোধন হিসেবে পড়ে: হে রাসূল, স্মরণ করুন, যখন ইবরাহীম এ কথা বলেছিলেন।"
          },
          {
            "en": "At-Tabari and the Muyassar both describe Ibrahim's father and people as those who worshipped what the Prophet's own people worshipped, and at-Tabari reads the verse into the pattern just set out: they denied him, so We took retribution from them as from the nations before them who denied their messengers. Ibn Kathir names why this ancestor is brought forward: Quraysh traced to him both their lineage and their way of religion. As-Sa'di widens the circle to the People of the Book and the idolaters, each claiming to be on his path. The appeal to fathers is answered with a father.",
            "bn": "তাবারী ও মুয়াসসার দুজনেই বলেন, ইবরাহীম (আঃ)-এর পিতা ও জাতি সেসব জিনিসেরই ইবাদত করত, যার ইবাদত করত নবী ﷺ-এর নিজের কওম। তাবারী আয়াতটিকে আগের ধারার সঙ্গেই মিলিয়ে পড়েন: তারা তাঁকে মিথ্যা বলল, তাই আমি তাদের থেকে প্রতিশোধ নিলাম, যেমন নিয়েছিলাম আগের সেসব জাতি থেকে যারা নিজেদের রাসূলদের মিথ্যা বলেছিল। এই পূর্বপুরুষকেই কেন সামনে আনা হলো, ইবন কাসীর তার কারণ বলেন: কুরাইশ বংশ আর ধর্মপথ দুটোই তাঁর সঙ্গে জুড়ত। সা'দী পরিধিটা আরও বড় করেন। আহলে কিতাব আর মুশরিক, সবাই দাবি করত তারা তাঁর পথে আছে। বাপদাদার দোহাইয়ের জবাব এল এক বাপেরই কথা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bara', a Noun in Place",
          "bn": "বারা: বিশেষণের আসনে মাসদার"
        },
        "p": [
          {
            "en": "The key word is bara'. Ibrahim (AS) does not use bari', the ordinary describing word for one who is free of something. At-Tabari, al-Qurtubi and al-Baghawi explain bara' in the same terms: it is a masdar, a verbal noun, set in the place of an adjective. At-Tabari gives the usage behind it. The Arabs do not make bara' dual, plural or feminine, so they say nahnu al-bara' wa-l-khala', we are free and clear, keeping the one form, because it is a masdar. Al-Baghawi glosses it in a single word: bara', that is, bari'.",
            "bn": "মূল শব্দটি হলো বারা। ইবরাহীম (আঃ) এখানে বারী বলেননি, যা কোনো কিছু থেকে মুক্ত লোককে বোঝাতে সাধারণ বিশেষণ। তাবারী, কুরতুবী ও বাগাভী বারা শব্দটির ব্যাখ্যা দেন একই ভাষায়: এটি মাসদার, অর্থাৎ ক্রিয়াবাচক বিশেষ্য, বসানো হয়েছে বিশেষণের জায়গায়। তাবারী এর পেছনের আরবি ব্যবহারটাও বলে দেন। আরবরা বারা শব্দকে দ্বিবচন, বহুবচন বা স্ত্রীলিঙ্গে বদলায় না। তাই বলে, নাহনুল বারা ওয়াল খালা, আমরা মুক্ত, আমরা দায়হীন। রূপ একটাই থাকে, কারণ শব্দটি মাসদার। বাগাভী এক শব্দে অর্থ বলে দেন: বারা মানে বারী।"
          },
          {
            "en": "Al-Qurtubi spells out why the form stays fixed. Bara' is used for one person and for more because the meaning is dhu al-bara', one who holds disavowal, and dhawu al-bara', those who hold it. He quotes the lexicographer al-Jawhari: I freed myself of such a thing and I am bara' of it, a word not made dual or plural, since it was a masdar in origin. Say bari' instead, al-Jawhari goes on, and it takes dual, plural and feminine, with plurals such as bura'a', bira', abra' and abriya'.",
            "bn": "রূপটা কেন একই থাকে, কুরতুবী তা খুলে বলেন। বারা একজনের জন্যও চলে, বহুজনের জন্যও। কারণ এর অর্থ যুল বারা, অর্থাৎ সম্পর্কচ্ছেদের অধিকারী একজন, কিংবা যাউল বারা, সম্পর্কচ্ছেদের অধিকারী অনেকে। তিনি অভিধানবিদ জাওহারীর কথা উদ্ধৃত করেন: আমি অমুক জিনিস থেকে নিজেকে মুক্ত করেছি, আমি তা থেকে বারা। শব্দটির দ্বিবচন বা বহুবচন হয় না, কারণ মূলে এটি মাসদার। জাওহারী আরও বলেন, এর বদলে বারী বললে দ্বিবচন, বহুবচন, স্ত্রীলিঙ্গ সবই হয়। তার বহুবচনের মধ্যে আছে বুরাআ, বিরা, আবরা ও আবরিয়া।"
          },
          {
            "en": "At-Tabari adds, with the words it is mentioned, that in the reading of Abdullah the word was bari', with a ya'. The Qur'an itself puts both kinds of form on Ibrahim's tongue. In 6:78, after the sun has set, he says inni bari'un mimma tushrikun, I am free of what you associate. In 60:4 he and those with him tell their people inna bura'a'u minkum, using one of the plurals al-Jawhari lists. In 43:26 he uses the masdar, the form that does not change for one or many. The commentaries fetched do not say why it was chosen here, and this article does not guess.",
            "bn": "তাবারী 'উল্লেখ করা হয়' বলে আরও জানান, আবদুল্লাহর কিরাআতে শব্দটি ছিল ইয়া সহ বারী। কুরআন নিজেই দুই ধরনের রূপ ইবরাহীম (আঃ)-এর মুখে রেখেছে। ৬:৭৮ আয়াতে সূর্য ডুবে যাওয়ার পর তিনি বলেন, ইন্নী বারীউম মিম্মা তুশরিকূন: তোমরা যা শরিক কর, তা থেকে আমি মুক্ত। ৬০:৪ আয়াতে তিনি ও তাঁর সঙ্গীরা নিজেদের কওমকে বলেন, ইন্না বুরাআউ মিনকুম। এখানে এসেছে জাওহারীর তালিকার একটি বহুবচন। আর ৪৩:২৬ আয়াতে তিনি বলেন মাসদারটি, যার রূপ একজন বা বহুজনের জন্য বদলায় না। এখানে কেন এই রূপ বেছে নেওয়া হলো, সংগৃহীত তাফসীরগুলো তা বলে না। এই লেখাও তা নিয়ে অনুমান করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Free of What, Precisely",
          "bn": "মুক্তি ঠিক কী থেকে"
        },
        "p": [
          {
            "en": "The verse names the object itself: mimma ta'budun, of what you worship. At-Tabari and the Muyassar both complete it with min dun Allah, besides Allah. The father is named before the people, and Ibn Kathir's Arabic keeps the break tied to the worship: he freed himself of his father and his people in their worship of idols. As-Sa'di gives bara' three strands: hating it, keeping away from it, and being hostile to those who hold to it. He then gives the exception its counterpart: except Him who created me, for Him I take as my protector.",
            "bn": "আয়াতটি বস্তুটির নাম নিজেই বলে দেয়: মিম্মা তা'বুদূন, তোমরা যার ইবাদত কর তা থেকে। তাবারী ও মুয়াসসার দুজনেই এর সঙ্গে যোগ করেন মিন দূনিল্লাহ, আল্লাহকে বাদ দিয়ে। পিতার নাম আসে কওমের আগে। ইবন কাসীরের আরবি ভাষ্য বিচ্ছেদটাকে ইবাদতের সঙ্গেই বেঁধে রাখে: মূর্তিপূজার ব্যাপারে তিনি পিতা ও কওম থেকে নিজেকে মুক্ত করলেন। সা'দী বারা শব্দে তিনটি স্তর দেখান: তার প্রতি ঘৃণা, তা থেকে দূরে থাকা, আর যারা তা আঁকড়ে আছে তাদের সঙ্গে শত্রুতা। তারপর ব্যতিক্রমটির পাল্টা দিকও বলেন: শুধু যিনি আমাকে সৃষ্টি করেছেন তিনি ছাড়া, তাঁকেই আমি অভিভাবক বানাই।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a lesson from the spoken form of the stand. Whoever lives among people who are misguided or caught in bad deeds, where his silence could be taken as agreement, has not done enough by correcting his own beliefs and deeds; he must disown theirs as well. Ibrahim (AS), it says, did both: he made his belief and conduct plainly different, and he declared his disowning aloud. The verse records the words he said to his own household and people, face to face, about what they worshipped.",
            "bn": "মাআরিফুল কুরআন অবস্থানটির মুখে উচ্চারিত রূপ থেকে একটি শিক্ষা টানে। কেউ যদি এমন লোকদের মাঝে থাকে যারা পথভ্রষ্ট বা মন্দ কাজে জড়িত, আর তার চুপ থাকাকে সম্মতি বলে ধরে নেওয়া যেতে পারে, তবে শুধু নিজের বিশ্বাস ও আমল ঠিক করে নেওয়া যথেষ্ট নয়। তাদের বিশ্বাস ও কাজ থেকে নিজের সম্পর্কহীনতাও তাকে জানাতে হবে। মাআরিফের মতে ইবরাহীম (আঃ) দুটোই করেছিলেন। নিজের বিশ্বাস আর আচরণকে স্পষ্টভাবে আলাদা রেখেছিলেন, আবার মুখেও ঘোষণা দিয়েছিলেন। আয়াতে ধরা আছে সেই কথা, যা তিনি নিজের পরিবার আর কওমকে সামনাসামনি বলেছিলেন, তাদের উপাস্য নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Connected or Standing Apart",
          "bn": "যুক্ত, নাকি আলাদা দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Then 43:27 begins illa alladhi fatarani, except Him who created me. The grammarians ask of an exception whether it is connected, drawn out of the group just named, or disconnected, standing outside it. Al-Qurtubi gives the connected reading first, because they worshipped Allah along with their gods, and supports it from Qatada: they used to say, Allah is our Lord, alongside their worship of idols. On that reading Ibrahim (AS) disowns all that they worship and excepts from it Him whom they, by their own word, also worshipped.",
            "bn": "এরপর ৪৩:২৭ আয়াতের শুরু: ইল্লাল্লাযী ফাতারানী, শুধু তিনি ছাড়া যিনি আমাকে সৃষ্টি করেছেন। কোনো ব্যতিক্রম দেখলে ব্যাকরণবিদেরা প্রশ্ন তোলেন, এটি কি যুক্ত, মানে সদ্য উল্লেখ করা দল থেকেই বের করে আনা? নাকি বিচ্ছিন্ন, মানে সেই দলের বাইরে দাঁড়ানো? কুরতুবী প্রথমে যুক্ত পাঠটি দেন, কারণ তারা নিজেদের উপাস্যদের সঙ্গে আল্লাহরও ইবাদত করত। এর সমর্থনে তিনি কাতাদার কথা আনেন: মূর্তিপূজার পাশাপাশি তারা বলত, আল্লাহ আমাদের রব। এই পাঠে ইবরাহীম (আঃ) তাদের সব উপাস্য থেকে সম্পর্ক ছিন্ন করছেন, আর তা থেকে বাদ রাখছেন সেই সত্তাকে, যাঁর ইবাদত তারা নিজেদের মুখের কথাতেই করত।"
          },
          {
            "en": "At-Tabari's paraphrase runs the same way: I am free of whatever you worship, except of Him who created me. He relays Qatada at more length: kayadahum, he matched wits with them, for they used to say Allah is our Lord, and if you ask them who created the heavens and the earth they will surely say Allah; so he did not disown his Lord. That wording is found at 31:25 and 39:38, and this surah reports the same kind of answer at 43:9 and 43:87.",
            "bn": "তাবারীর ব্যাখ্যাও একই ধারায় চলে: তোমরা যা কিছুর ইবাদত কর, সব থেকে আমি মুক্ত, শুধু তিনি ছাড়া যিনি আমাকে সৃষ্টি করেছেন। তিনি কাতাদার কথা আরও বিস্তারে আনেন। কাতাদা বলেন, কায়াদাহুম: ইবরাহীম তাদেরকে তাদের নিজেদের দাবি দিয়েই ধরলেন। কারণ তারা বলত, আল্লাহ আমাদের রব। আর তাদের জিজ্ঞেস করলে, আসমান ও জমিন কে সৃষ্টি করেছেন, তারা অবশ্যই বলবে, আল্লাহ। তাই তিনি নিজের রব থেকে সম্পর্ক ছিন্ন করেননি। এই শব্দগুচ্ছ পাওয়া যায় ৩১:২৫ ও ৩৯:৩৮ আয়াতে। আর এই সূরাতেই ৪৩:৯ ও ৪৩:৮৭ আয়াতে একই ধরনের জবাবের কথা আছে।"
          },
          {
            "en": "Al-Qurtubi also allows the exception to be disconnected: but Him who created me, He will guide me. On this reading the clause is not drawn out of what they worshipped at all; it turns away from all of it to Him. The same question was put to Ibrahim's exception in 26:77, except the Lord of the worlds, and the article on 26:76 gives the commentators there by name. Here al-Qurtubi's two readings stand side by side, the first with Qatada and at-Tabari's paraphrase behind it, and this article does not choose between them.",
            "bn": "কুরতুবী ব্যতিক্রমটিকে বিচ্ছিন্ন ধরারও সুযোগ রাখেন। তখন অর্থ দাঁড়ায়: বরং যিনি আমাকে সৃষ্টি করেছেন, তিনিই আমাকে পথ দেখাবেন। এই পাঠে বাক্যাংশটি তাদের উপাস্যদের ভেতর থেকে মোটেই বের করে আনা নয়। এটি সবকিছু থেকে মুখ ফিরিয়ে তাঁর দিকে ফেরা। ইবরাহীম (আঃ)-এর আরেকটি ব্যতিক্রম নিয়েও একই প্রশ্ন উঠেছে, ২৬:৭৭ আয়াতে: রাব্বুল আলামীন ছাড়া। সেখানকার তাফসীরকারদের নাম ২৬:৭৬ আয়াতের লেখায় দেওয়া আছে। এখানে কুরতুবীর দুই পাঠ পাশাপাশি থাকল। প্রথমটির পেছনে আছে কাতাদা আর তাবারীর ব্যাখ্যা। এই লেখা দুটির কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Made Me Guides",
          "bn": "যিনি গড়েছেন, তিনিই পথ দেখান"
        },
        "p": [
          {
            "en": "Fatarani is glossed as khalaqani, He created me, by at-Tabari, by as-Suddi in at-Tabari's report, by al-Baghawi and by the Muyassar. Then fa-innahu sa-yahdin, for He will guide me. At-Tabari: He will set me upright on the true religion and grant me success in following the path of right guidance. Al-Baghawi: He will direct me to His religion. As-Sa'di draws the two verbs together: just as He created me and arranged what sets right my body and my worldly life, so He will guide me to what sets right my religion and my Hereafter.",
            "bn": "ফাতারানী শব্দের অর্থ খালাকানী, তিনি আমাকে সৃষ্টি করেছেন। এ অর্থ দিয়েছেন তাবারী, তাবারীর বর্ণনায় সুদ্দী, বাগাভী এবং মুয়াসসার। তারপর ফাইন্নাহু সাইয়াহদীন: তিনিই আমাকে পথ দেখাবেন। তাবারীর ব্যাখ্যা: তিনি আমাকে সত্য দ্বীনের উপর সোজা করে রাখবেন, আর হিদায়াতের পথ অনুসরণের তাওফীক দেবেন। বাগাভীর ব্যাখ্যা: তিনি আমাকে তাঁর দ্বীনের দিকে পথ দেখাবেন। সা'দী দুই ক্রিয়াকে এক সুতোয় গাঁথেন। যিনি আমাকে সৃষ্টি করেছেন এবং আমার শরীর আর দুনিয়ার যা কিছু ভালো তার ব্যবস্থা করেছেন, তিনিই আমাকে পথ দেখাবেন সেদিকে, যাতে আমার দ্বীন আর আখিরাতের কল্যাণ।"
          },
          {
            "en": "Al-Qurtubi names the spirit of the words: Ibrahim (AS) said this out of trust in Allah, and to alert his people that guidance comes from his Lord. The Qur'an pairs the same two ideas in his other words. In 6:79, straight after I am free of what you associate, he says: I have turned my face to the One who originated, fatara, the heavens and the earth. In 37:99 he says: I am going to my Lord; He will guide me, with the same verb, sa-yahdin. And in 26:78 his Lord is Him who created me, and it is He who guides me.",
            "bn": "কুরতুবী কথাগুলোর ভেতরের মেজাজটা বলে দেন: ইবরাহীম (আঃ) এ কথা বলেছিলেন আল্লাহর উপর ভরসা থেকে, আর নিজের কওমকে সজাগ করতে যে হিদায়াত আসে তাঁর রবের কাছ থেকেই। কুরআন তাঁর অন্য কথাতেও এই দুটি ভাবকে জোড়া বেঁধে রেখেছে। ৬:৭৯ আয়াতে, তোমরা যা শরিক কর তা থেকে আমি মুক্ত বলার ঠিক পরেই তিনি বলেন: আমি মুখ ফিরিয়েছি তাঁর দিকে, যিনি আসমান ও জমিন সৃষ্টি করেছেন। সেখানেও ক্রিয়াটি ফাতারা। ৩৭:৯৯ আয়াতে বলেন: আমি আমার রবের দিকে চললাম, তিনিই আমাকে পথ দেখাবেন। ক্রিয়াটিও সেই একই, সাইয়াহদীন। আর ২৬:৭৮ আয়াতে তাঁর রব হলেন সেই সত্তা, যিনি আমাকে সৃষ্টি করেছেন, অতঃপর তিনিই আমাকে পথ দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Kept Alive",
          "bn": "এক বাক্য, যা বেঁচে রইল"
        },
        "p": [
          {
            "en": "43:28 continues: and he made it a word remaining among his descendants, that they might return. At-Tabari says what the word was: the saying I am free of what you worship, except Him who created me, which is the saying la ilaha illallah. Read that way, the two verses hold the shape of the phrase: every object of worship denied, then one exception. In at-Tabari's reports Mujahid, Qatada and as-Suddi name the word la ilaha illallah, while Ibn Zayd says it was Islam, reciting 2:131. Ibn Kathir says Ibn Zayd's view returns to the group's.",
            "bn": "৪৩:২৮ আয়াতে বলা হয়েছে: আর তিনি একে তাঁর বংশধরদের মাঝে টিকে থাকা এক কালিমা বানিয়ে দিলেন, যাতে তারা ফিরে আসে। কালিমাটি কী, তাবারী তা বলে দেন: তোমরা যার ইবাদত কর তা থেকে আমি মুক্ত, শুধু তিনি ছাড়া যিনি আমাকে সৃষ্টি করেছেন। আর এটাই লা ইলাহা ইল্লাল্লাহর কথা। এভাবে পড়লে দুই আয়াতে কালিমাটির গড়নই ধরা পড়ে: প্রথমে সব উপাস্যকে অস্বীকার, তারপর একটিমাত্র ব্যতিক্রম। তাবারীর বর্ণনায় মুজাহিদ, কাতাদা ও সুদ্দী কালিমাটিকে লা ইলাহা ইল্লাল্লাহ বলেছেন। ইবন যায়দ বলেছেন, তা ইসলাম, আর প্রমাণে ২:১৩১ পড়েছেন। ইবন কাসীর বলেন, ইবন যায়দের মতও শেষে দলের মতেই গিয়ে মেলে।"
          },
          {
            "en": "Who made it remain? Al-Qurtubi says the pronoun in ja'alaha points back to except Him who created me, and that the doer is Allah: Allah made this word and saying remain among his offspring. The Muyassar makes Ibrahim (AS) the doer: he made the word of tawhid remain among those after him. As-Sa'di explains how it lasted: it was well known from him, he enjoined it on his children, and his sons such as Ishaq and Ya'qub enjoined it on each other, and he cites 2:130. The two readings of the doer are kept here as they stand.",
            "bn": "কালিমাটিকে টিকিয়ে রাখলেন কে? কুরতুবী বলেন, জাআলাহা শব্দের সর্বনাম ফিরে যায় 'শুধু তিনি ছাড়া যিনি আমাকে সৃষ্টি করেছেন' কথাটির দিকে, আর কর্তা আল্লাহ। অর্থাৎ আল্লাহ এই কালিমা ও কথাটিকে তাঁর বংশধরদের মাঝে টিকিয়ে রাখলেন। মুয়াসসার কর্তা ধরেন ইবরাহীম (আঃ)-কে: তিনি তাওহীদের কালিমাকে পরবর্তীদের মাঝে টিকিয়ে রেখে গেলেন। কীভাবে তা টিকে রইল, সা'দী তা ব্যাখ্যা করেন। কথাটি তাঁর নামে সুপরিচিত ছিল, তিনি সন্তানদের এর ওসিয়ত করেছিলেন, আর তাঁর ছেলেরা, যেমন ইসহাক ও ইয়াকুব, একে অপরকে এর ওসিয়ত করেছিলেন। প্রমাণে তিনি ২:১৩০ আয়াত আনেন। কর্তা নিয়ে দুই মত এখানে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial Joined to Affirmation",
          "bn": "অস্বীকারের সঙ্গে জোড়া স্বীকৃতি"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it. A sound narration, not tied to this verse, joins the same two halves. Sahih Muslim (23) records, through Abu Malik from his father, that he heard the Messenger of Allah ﷺ say: He who professed that there is no god but Allah and made a denial of everything which the people worship beside Allah, his property and blood became inviolable, and their affairs rest with Allah.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে বাঁধা নয়, একই দুই অর্ধেককে একসঙ্গে জোড়ে। সহীহ মুসলিম (২৩) আবু মালিকের সূত্রে তাঁর পিতা থেকে বর্ণনা করে, তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: যে লা ইলাহা ইল্লাল্লাহ বলল, আর আল্লাহকে ছাড়া যা কিছুর ইবাদত করা হয় তা অস্বীকার করল, তার সম্পদ ও রক্ত হারাম হয়ে গেল, আর তার হিসাব আল্লাহর কাছে।"
          },
          {
            "en": "The narration does not let the first half stand alone. Saying there is no god but Allah is joined to the denial of whatever is worshipped besides Him, much as Ibrahim's sentence joins I am free of what you worship to except Him who created me. And what the narration secures is protection: whoever says it is safe in his life and property, and his reckoning is with Allah. It guards people. It hands no one a verdict to pass on anyone else.",
            "bn": "বর্ণনাটি প্রথম অর্ধেককে একা দাঁড়াতে দেয় না। লা ইলাহা ইল্লাল্লাহ বলার সঙ্গে জোড়া থাকে আল্লাহ ছাড়া যা কিছুর ইবাদত হয় তার অস্বীকার। ঠিক যেমন ইবরাহীম (আঃ)-এর বাক্যে 'তোমরা যার ইবাদত কর তা থেকে আমি মুক্ত' কথার সঙ্গে জোড়া 'শুধু তিনি ছাড়া যিনি আমাকে সৃষ্টি করেছেন'। আর বর্ণনাটি যা নিশ্চিত করে তা হলো সুরক্ষা। যে এ কথা বলে, তার জান ও মাল নিরাপদ, তার হিসাব আল্লাহর হাতে। হাদীসটি মানুষকে আগলে রাখে। অন্য কারও উপর রায় দেওয়ার অধিকার এটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Then, Weighed Within",
          "bn": "সেদিন উচ্চারিত, আজ নিজের ভেতরে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Ibrahim (AS) said to his own father and people about what they worshipped, and the Qur'an reports it as his words in his time. It licenses nothing against any living person or community. It gives no reader the right to pronounce bara' on neighbours, relatives or any group today, and the word in this verse is aimed at what was worshipped. Ibrahim's people stand in the Qur'an as an account to be recited and learned from, never as a name to be fastened on anyone now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ইবরাহীম (আঃ) নিজের পিতা ও কওমকে তাদের উপাস্য নিয়ে যা বলেছিলেন, আয়াতটি তারই বর্ণনা। কুরআন একে তাঁর কথা হিসেবে, তাঁর সময়ের কথা হিসেবেই জানায়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো প্রতিবেশী, আত্মীয় বা কোনো দলের বিরুদ্ধে বারা ঘোষণা করার অধিকার এটি কোনো পাঠককে দেয় না। এ আয়াতে শব্দটির লক্ষ্য ছিল উপাস্যগুলো। ইবরাহীম (আঃ)-এর কওম কুরআনে আছে পড়ার আর শেখার মতো এক বিবরণ হয়ে, আজকের কারও গায়ে সেঁটে দেওয়ার মতো নাম হয়ে নয়।"
          },
          {
            "en": "What the verse asks is turned on the reader. The Makkans' answer was: this is how we found our fathers. Ibrahim's was: I am free of it, except Him who made me. Each of us inherits habits, loyalties and assumptions, and some have never been weighed. The question is not whether we have forefathers, but whether we would let go of what they handed down if it stood between us and Him who created us, and whether our trust that He will guide us is real.",
            "bn": "আয়াতের প্রশ্নটা ঘুরে আসে পাঠকের দিকেই। মক্কাবাসীর জবাব ছিল: বাপদাদাকে আমরা এভাবেই পেয়েছি। ইবরাহীম (আঃ)-এর জবাব: আমি এ থেকে মুক্ত, শুধু তিনি ছাড়া যিনি আমাকে বানিয়েছেন। আমরা প্রত্যেকেই কিছু অভ্যাস, কিছু টান, কিছু ধরে নেওয়া বিশ্বাস উত্তরাধিকারে পাই। তার কিছু কখনো যাচাই করা হয়নি। প্রশ্ন এটা নয় যে আমাদের পূর্বপুরুষ আছে কি না। প্রশ্ন হলো, তাদের দেওয়া কোনো কিছু যদি আমাদের আর আমাদের স্রষ্টার মাঝে দেয়াল হয়ে দাঁড়ায়, আমরা কি তা ছাড়তে পারব? আর তিনিই পথ দেখাবেন, এই ভরসা কি আমাদের সত্যিই আছে?"
          },
          {
            "en": "The break also has a direction. Ibrahim (AS) did not stop at bara'; he went on to fa-innahu sa-yahdin. A disavowal that names nothing to turn to would be rejection alone. The verse joins the two halves, and 43:28 says the joined sentence was kept as a word among those who came after him, that they might return. It belongs now on the reader's own tongue, said with its meaning understood, and lived in what that reader worships.",
            "bn": "বিচ্ছেদেরও একটা দিক আছে। ইবরাহীম (আঃ) বারা বলেই থামেননি, এগিয়ে গেছেন ফাইন্নাহু সাইয়াহদীন পর্যন্ত। যে অস্বীকার কোনো আশ্রয়ের নাম নেয় না, তা নিছক প্রত্যাখ্যান। আয়াতটি দুই অর্ধেককে জুড়ে দেয়। আর ৪৩:২৮ জানায়, জোড়া লাগানো সেই বাক্যই তাঁর পরবর্তীদের মাঝে এক কালিমা হয়ে রয়ে গেল, যাতে তারা ফিরে আসে। এখন তার জায়গা পাঠকের নিজের মুখে। অর্থ বুঝে উচ্চারণ করা, আর নিজের ইবাদতে তা বাস্তবে রূপ দেওয়া।"
          }
        ]
      }
    ]
  },
  "43:29": {
    "sections": [
      {
        "h": {
          "en": "After the Word Left Behind",
          "bn": "রেখে যাওয়া কথার পরে"
        },
        "p": [
          {
            "en": "Bal matta'tu ha'ula'i wa aba'ahum hatta ja'ahumu al-haqqu wa rasulun mubin: rather, I gave enjoyment to these and their fathers, until the truth came to them and a clear messenger. The verse comes straight after Ibrahim (AS) declares himself free of what his people worship (43:26 and 43:27), and after the note that he made it a word remaining among his descendants, that they might return (43:28). That declaration and its survival are treated in the article on 43:26. Here the passage moves on to what the descendants did with the word.",
            "bn": "বাল মাত্তা'তু হা-উলা-ই ওয়া আবা-আহুম হাত্তা জা-আহুমুল হাক্কু ওয়া রাসূলুম মুবীন: বরং আমি এদের আর এদের বাপ-দাদাদের ভোগের সামগ্রী দিয়েছি, যতদিন না তাদের কাছে সত্য এল আর এলেন স্পষ্ট রসূল। ঠিক আগের আয়াতে ইবরাহীম (আঃ) ঘোষণা দিয়েছেন, তাঁর কওম যাদের ইবাদত করে তাদের সঙ্গে তাঁর কোনো সম্পর্ক নেই (৪৩:২৬ ও ৪৩:২৭)। এরপর আয়াত জানায়, এ কথাকে তিনি বংশধরদের মধ্যে স্থায়ী করে রেখে গেলেন, যাতে তারা ফিরে আসে (৪৩:২৮)। সে ঘোষণা আর তার টিকে থাকার আলোচনা আছে ৪৩:২৬-এর প্রবন্ধে। এখানে প্রসঙ্গ এগোয় পরের প্রশ্নে: বংশধরেরা সে কথা নিয়ে কী করল।"
          },
          {
            "en": "As-Sa'di draws the link between the two verses in so many words. The word, he says, never ceased to exist among Ibrahim's offspring until luxury and transgression, at-taraf wa at-tughyan, entered them, and then Allah said: rather, I gave enjoyment to these and their fathers. Read with him, the opening bal marks a turn. The hope of 43:28 was that they would come back to the word. What followed, across generations, was enjoyment in place of return. The verse tells it without anger, as a span of time that was given and that had an end.",
            "bn": "দুই আয়াতের যোগসূত্র সা'দী সরাসরি বলে দেন। তাঁর ভাষায়, ইবরাহীম (আঃ)-এর বংশে কথাটি টিকে ছিল, যতদিন না তাদের মধ্যে ভোগবিলাস আর সীমালঙ্ঘন (তারাফ ও তুগইয়ান) ঢুকে পড়ল। তখনই আল্লাহ বললেন: বরং আমি এদের আর এদের বাপ-দাদাদের ভোগের সামগ্রী দিয়েছি। তাঁর পাঠ ধরলে শুরুর 'বাল' শব্দটি একটা মোড় ঘোরায়। ৪৩:২৮-এর আশা ছিল, তারা কথাটির দিকে ফিরবে। কিন্তু প্রজন্মের পর প্রজন্ম এল ভোগ, ফেরা এল না। আয়াত এ কথা রাগের সুরে বলে না। বলে এমন এক সময়ের কথা, যা দেওয়া হয়েছিল, আর যার একটা শেষও ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "These, and the Fathers Before",
          "bn": "এরা, আর এদের বাপ-দাদা"
        },
        "p": [
          {
            "en": "Who are these? At-Tabari reads the verse as addressed to the Prophet ﷺ: I gave enjoyment, O Muhammad, to these idolaters of your people, and to their fathers before them. The Muyassar keeps the same address, O Messenger, and the same people. Ibn Kathir says simply the idolaters, al-Baghawi the idolaters in this world, and al-Jalalayn these idolaters. Tanwir al-Miqbas, attributed to Ibn Abbas, names them the people of Mecca. The pointing word ha'ula'i, in all these readings, reaches the Prophet's own city and his own people.",
            "bn": "এরা কারা? তাবারী আয়াতটিকে পড়েন নবী ﷺ-কে সম্বোধন হিসেবে: হে মুহাম্মাদ, তোমার কওমের এই মুশরিকদের আর তাদের আগের বাপ-দাদাদের আমি ভোগের সামগ্রী দিয়েছি। মুয়াসসারেও একই সম্বোধন, হে রসূল, আর একই লোকেরা। ইবন কাসীর শুধু বলেন মুশরিকরা। বাগাভী বলেন দুনিয়ার মুশরিকরা, আর জালালাইন বলে এই মুশরিকরা। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তানবীরুল মিকবাস তাদের নাম দেয় মক্কাবাসী। সব পাঠেই ইঙ্গিতবাচক শব্দ 'হা-উলা-ই' গিয়ে পৌঁছায় নবী ﷺ-এর নিজের শহরে, তাঁর নিজের লোকদের কাছে।"
          },
          {
            "en": "Ibn Kathir's English abridgement, opening this passage, calls Ibrahim (AS) the forefather from whom Quraysh were descended and from whom they claimed to have taken their religion. Maududi, on the group of verses 43:26 to 43:30, adds that Quraysh's leadership in Arabia rested on their descent from Ibrahim and Isma'il (AS) and on their being attendants of the Ka'ba they had built. So these are no strangers to the lasting word. They are its heirs by lineage, and the verse speaks of what became of it among those heirs.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপ এ অংশের শুরুতে ইবরাহীম (আঃ)-কে বলেছে সেই পূর্বপুরুষ, যাঁর বংশে কুরাইশের জন্ম এবং যাঁর কাছ থেকে তারা নিজেদের ধর্ম নেওয়ার দাবি করত। মওদূদী ৪৩:২৬ থেকে ৪৩:৩০ আয়াতগুচ্ছের আলোচনায় যোগ করেন, আরবে কুরাইশের নেতৃত্বের ভিত্তিই ছিল ইবরাহীম ও ইসমাঈল (আঃ)-এর বংশধর হওয়া, আর তাঁদের বানানো কাবার খাদেম হওয়া। অর্থাৎ এরা ওই স্থায়ী কথার অচেনা কেউ নয়। বংশের সূত্রে এরাই তার উত্তরাধিকারী। আয়াত বলছে, সেই উত্তরাধিকারীদের হাতে কথাটির কী দশা হলো।"
          },
          {
            "en": "The second object, wa aba'ahum, and their fathers, carries weight in this surah. A few verses earlier the Makkans' whole defence was that they had found their fathers upon a way and were following in their footsteps (43:22), and every earlier warner had heard the same answer (43:23). Now the fathers appear again, inside a sentence spoken by Allah, as people who were themselves given enjoyment and left without haste. The forefathers held up as the proof are placed in the same respite as their sons.",
            "bn": "দ্বিতীয় কর্ম 'ওয়া আবা-আহুম', আর তাদের বাপ-দাদারা, এ সূরায় আলাদা ওজন বহন করে। কয়েক আয়াত আগে মক্কাবাসীর গোটা যুক্তি ছিল এই: আমরা বাপ-দাদাদের একটা পথের উপর পেয়েছি, আমরা তাদের পদচিহ্ন ধরেই চলছি (৪৩:২২)। আগের প্রত্যেক সতর্ককারীও একই জবাব শুনেছেন (৪৩:২৩)। এবার সেই বাপ-দাদারা আবার আসে, তবে আল্লাহর নিজের কথার ভেতরে। তারাও ভোগের সামগ্রী পেয়েছিল, তাদেরও তাড়াহুড়া করে ধরা হয়নি। যে পূর্বপুরুষদের দলিল বানানো হচ্ছিল, তারাও সন্তানদের সঙ্গে একই অবকাশে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoyment as Time Allowed",
          "bn": "ভোগ মানে সময়ের ছাড়"
        },
        "p": [
          {
            "en": "What is the enjoyment? The commentators read the verb matta'a first as time. At-Tabari says: I gave them enjoyment of life, and did not hasten them with punishment for their disbelief. The Muyassar repeats this almost word for word, and al-Jalalayn gives the same sense. Al-Baghawi places it in this world and says He did not hasten their punishment for disbelief. Al-Qurtubi puts it in two words: in this world, by respite, bi-l-imhal.",
            "bn": "ভোগের সামগ্রী বলতে কী? তাফসীরকারেরা 'মাত্তা'আ' ক্রিয়াটিকে প্রথমত সময় হিসেবেই পড়েন। তাবারী বলেন: আমি তাদের জীবন ভোগ করতে দিয়েছি, কুফরির শাস্তি দিতে তাড়াহুড়া করিনি। মুয়াসসার প্রায় হুবহু একই কথা বলে, জালালাইনের অর্থও তা-ই। বাগাভী বলেন, এ ভোগ দুনিয়ায়, আর কুফরির জন্য তিনি তাদের শাস্তি ত্বরান্বিত করেননি। কুরতুবী দুই শব্দে সারেন: দুনিয়ায়, অবকাশ দিয়ে (বিল-ইমহাল)।"
          },
          {
            "en": "Ibn Kathir describes the same gift from the side of those who received it: life grew long for them in their misguidance, fa-tatawala 'alayhim al-'umr fi dalalihim. The two descriptions meet. From one side the years are judgement held back; from the other they are years spent where the people already stood. Nothing in these commentaries calls that length a reward. In at-Tabari's wording its point is that punishment was not hurried, and that is a different thing from approval.",
            "bn": "ইবন কাসীর একই দানকে দেখেন যারা পেয়েছে তাদের দিক থেকে: গোমরাহির মধ্যেই তাদের আয়ু লম্বা হয়েছিল (ফাতাতাওয়ালা আলাইহিমুল উমরু ফী দালালিহিম)। দুই বর্ণনা এক জায়গায় মেলে। এক দিক থেকে এ বছরগুলো আটকে রাখা বিচার। অন্য দিক থেকে এগুলো সেখানেই কাটানো বছর, যেখানে তারা আগে থেকে দাঁড়িয়ে ছিল। এসব তাফসীরের কোথাও এ দীর্ঘ সময়কে পুরস্কার বলা হয়নি। তাবারীর ভাষায় আসল কথা হলো, শাস্তি তাড়াতাড়ি আসেনি। আর সেটা সন্তুষ্টির সমান নয়।"
          },
          {
            "en": "Al-Qurtubi also records a reading, bal matta'na, rather We gave enjoyment, in the plural, where the received text has the singular matta'tu, I gave. He notes the reading without comment, and none of the other commentaries fetched for this verse remarks on the singular. It is enough to observe that in the reading recited the respite is spoken of in the first person singular, as Allah's own act and His own decision.",
            "bn": "কুরতুবী একটি কিরাআতও উল্লেখ করেন: 'বাল মাত্তা'না', বরং আমরা ভোগ দিয়েছি, বহুবচনে। প্রচলিত পাঠে আছে একবচন 'মাত্তা'তু', আমি দিয়েছি। তিনি কিরাআতটি শুধু উল্লেখ করেন, কোনো মন্তব্য করেন না। এ আয়াতের জন্য সংগ্রহ করা অন্য তাফসীরগুলোও একবচন নিয়ে কিছু বলে না। এটুকু খেয়াল করাই যথেষ্ট যে প্রচলিত পাঠে আল্লাহ নিজে 'আমি' বলে এ অবকাশের কথা বলছেন, নিজের কাজ আর নিজের সিদ্ধান্ত হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Desires That Hardened Into Creed",
          "bn": "চাওয়া যখন আকীদা হয়ে বসে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the enjoyment differently, and more darkly. I gave them enjoyment, he says, with kinds of desires, bi-anwa' ash-shahawat, until those desires became their goal and the furthest point of what they aimed at. Love of them kept growing in their hearts until it turned into firmly rooted traits and deeply set beliefs, sifat rasikha wa 'aqa'id muta'assila. In his reading the enjoyment is more than years left unpunished. It is the furnishing of a life that slowly reshaped the people living it.",
            "bn": "সা'দী ভোগকে পড়েন ভিন্নভাবে, আরও গভীর আশঙ্কা নিয়ে। তাঁর মতে আল্লাহ তাদের ভোগ দিয়েছিলেন নানা রকম কামনার সামগ্রী দিয়ে (বি-আনওয়াইশ শাহাওয়াত)। একসময় সেই কামনাই হয়ে উঠল তাদের লক্ষ্য, তাদের চাওয়ার শেষ সীমা। মনের ভেতর সেগুলোর প্রতি ভালোবাসা বাড়তেই থাকল। শেষে তা জমে হলো পাকা স্বভাব আর শিকড় গাড়া আকীদা (সিফাত রাসিখা ওয়া আকাইদ মুতাআসসিলা)। তাঁর পাঠে ভোগ মানে শুধু শাস্তিহীন কিছু বছর নয়। এ এমন এক জীবনের আসবাব, যা ধীরে ধীরে তার বাসিন্দাদেরই বদলে দিয়েছে।"
          },
          {
            "en": "No commentator here sets the two readings against each other. At-Tabari, the Muyassar, al-Baghawi, al-Jalalayn and al-Qurtubi speak of what Allah withheld, which was haste in punishment. As-Sa'di speaks of what the people did with what they were given. And because he himself opens his note from 43:28, his account shows what stood between the descendants and the return hoped for there: appetite that had grown into a creed, sitting where the word should have been.",
            "bn": "এখানকার কোনো তাফসীরকার দুই পাঠকে পরস্পরের বিরুদ্ধে দাঁড় করান না। তাবারী, মুয়াসসার, বাগাভী, জালালাইন ও কুরতুবী বলেন আল্লাহ কী আটকে রেখেছিলেন: শাস্তির তাড়া। সা'দী বলেন, মানুষ যা পেয়েছিল তা দিয়ে কী করেছিল। তিনি নিজেই নিজের আলোচনা শুরু করেন ৪৩:২৮ থেকে। তাই তাঁর বর্ণনা দেখিয়ে দেয়, বংশধরদের আর সেখানে আশা করা ফেরার মাঝখানে কী দাঁড়িয়ে ছিল। দাঁড়িয়ে ছিল এমন লালসা, যা আকীদা হয়ে গিয়েছিল আর বসে ছিল সেই কথার জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Truth Arrived",
          "bn": "যতদিন না সত্য এসে পৌঁছাল"
        },
        "p": [
          {
            "en": "The particle hatta, until, gives the respite its limit. At-Tabari spells it out: I did not destroy them with punishment until I had sent down the Book to them and sent among them a clear messenger. The years of enjoyment ran up to a point, and in his wording that point was not a punishment but an arrival, a scripture and a person. Whatever was to come after would come once the truth had been put before them, not before.",
            "bn": "'হাত্তা', অর্থাৎ যতদিন না, শব্দটি অবকাশের সীমা টেনে দেয়। তাবারী তা খুলে বলেন: আমি তাদের শাস্তি দিয়ে ধ্বংস করিনি, যতক্ষণ না তাদের উপর কিতাব নাযিল করেছি আর তাদের মধ্যে একজন স্পষ্ট রসূল পাঠিয়েছি। ভোগের বছরগুলো একটা জায়গা পর্যন্ত গড়িয়েছে। তাঁর কথায় সে জায়গাটা কোনো শাস্তি নয়, একটা আগমন: একটি কিতাব আর একজন মানুষ। এরপর যা কিছু আসার ছিল, তা আসবে সত্য তাদের সামনে রাখার পরে, আগে নয়।"
          },
          {
            "en": "What is the truth? At-Tabari, the Muyassar, al-Baghawi and al-Jalalayn say it is the Qur'an, and Tanwir al-Miqbas says the Scripture. Al-Baghawi then relays a second view from ad-Dahhak: al-haqq here is Islam. As-Sa'di describes it rather than naming it: the truth in which there is no doubt, no uncertainty and no confusion. The answers sit close, since the Qur'an is the book of Islam, but their wording differs and is kept as given.",
            "bn": "সত্য বলতে কী? তাবারী, মুয়াসসার, বাগাভী ও জালালাইন বলেন, কুরআন। তানবীরুল মিকবাস বলে, কিতাব। এরপর বাগাভী দাহহাকের আরেকটি মত আনেন: এখানে 'আল-হাক্ক' মানে ইসলাম। সা'দী নাম না দিয়ে বর্ণনা দেন: সেই সত্য, যাতে কোনো সন্দেহ নেই, কোনো দ্বিধা নেই, কোনো অস্পষ্টতা নেই। কুরআন তো ইসলামেরই কিতাব, তাই উত্তরগুলো কাছাকাছি। তবু ভাষা আলাদা, আর তা যেমন এসেছে তেমনই রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi gives the most connected answer. The truth, he says, is Muhammad ﷺ with tawhid and Islam, which is the root of the religion of Ibrahim (AS), and it is the word that Allah made remain among his offspring. In his reading the verse closes a circle opened a verse earlier. The word left among the descendants, so that they might return to it, is the very truth that now came to them, brought by a messenger sent among them.",
            "bn": "সবচেয়ে জোড়া লাগানো উত্তর দেন কুরতুবী। তাঁর মতে সত্য হলো মুহাম্মাদ ﷺ, তাওহীদ আর ইসলাম নিয়ে, যা ইবরাহীম (আঃ)-এর দীনের মূল। আর এটাই সেই কথা, যা আল্লাহ তাঁর বংশে স্থায়ী করে রেখেছিলেন। তাঁর পাঠে আয়াতটি এক আয়াত আগে শুরু হওয়া একটা বৃত্ত পূর্ণ করে। বংশধরদের মধ্যে যে কথা রাখা হয়েছিল তারা সেদিকে ফিরবে বলে, সেই কথাই এবার সত্য হয়ে তাদের কাছে এল, তাদের মধ্যে পাঠানো এক রসূলের হাত ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain, and Making Plain",
          "bn": "নিজে স্পষ্ট, অন্যকেও স্পষ্ট করেন"
        },
        "p": [
          {
            "en": "The messenger is described with one word, mubin, and the commentators read it in two directions. Most take it as making things clear to others. At-Tabari: he makes clear to them, by the proofs he argues with, that he is truly Allah's messenger in what he says. The Muyassar: he makes clear what they need in matters of their religion; al-Qurtubi: what they stand in need of. Al-Baghawi: he makes the rulings clear. Al-Jalalayn: he manifests to them the stipulations of the Law. Tanwir al-Miqbas: he explains the truth in a language they understand.",
            "bn": "রসূলের পরিচয় এসেছে একটি শব্দে, 'মুবীন', আর তাফসীরকারেরা শব্দটিকে দুই দিকে পড়েন। বেশির ভাগের মতে এর অর্থ যিনি অন্যের কাছে বিষয় স্পষ্ট করেন। তাবারী বলেন, তিনি যেসব দলিল দিয়ে যুক্তি দেন, সেগুলো দিয়ে স্পষ্ট করে দেন যে নিজের কথায় তিনি সত্যিই আল্লাহর রসূল। মুয়াসসার বলে, দীনের যা কিছু তাদের দরকার, তিনি তা স্পষ্ট করেন। কুরতুবী বলেন, তাদের যা প্রয়োজন, তা। বাগাভীর মতে তিনি বিধানগুলো স্পষ্ট করেন। জালালাইন বলে, শরীআতের শর্তগুলো তিনি তাদের সামনে খুলে ধরেন। তানবীরুল মিকবাস বলে, তাদের বোঝার ভাষায় তিনি সত্য ব্যাখ্যা করেন।"
          },
          {
            "en": "Others take mubin as clear in himself. Ibn Kathir says bayyin ar-risala wa an-nidhara: clear in his message and in his warning. As-Sa'di also says clear in his messengership, and lists what made it so. The proofs of his mission stood out brilliantly, he says, through his character, his miracles, what he brought, his confirming of the earlier messengers, and his call itself. Maududi gives this as another meaning: a messenger whose being a messenger was obvious, whose life before and after prophethood clearly testified to it.",
            "bn": "অন্যরা 'মুবীন'-কে পড়েন নিজেই স্পষ্ট অর্থে। ইবন কাসীর বলেন 'বায়্যিনুর রিসালাতি ওয়ান নিযারা': তাঁর বার্তাও স্পষ্ট, সতর্কবাণীও স্পষ্ট। সা'দীও বলেন রিসালাতে স্পষ্ট, আর কী কারণে স্পষ্ট তার তালিকাও দেন। তাঁর ভাষায়, রিসালাতের দলিলগুলো ঝলমল করে দাঁড়িয়ে ছিল: তাঁর চরিত্রে, তাঁর মুজিযায়, তিনি যা এনেছেন তাতে, আগের রসূলদের সত্যায়নে, আর তাঁর দাওয়াতের মধ্যেই। মওদূদী এটিকে আরেকটি অর্থ হিসেবে দেন: এমন রসূল, যাঁর রসূল হওয়া ছিল সুস্পষ্ট। নবুওয়াতের আগের ও পরের জীবনই তার পরিষ্কার সাক্ষী।"
          },
          {
            "en": "The two senses meet in the same person. A messenger who explains is heard only if he is himself plainly trustworthy, and a messenger plainly trustworthy has come in order to explain. None of the commentators here calls the other reading wrong. For the hearers in Makkah the result was the same either way: after this arrival, nobody could say that the matter had been left unclear.",
            "bn": "দুই অর্থ একই মানুষের মধ্যে এসে মেলে। যিনি ব্যাখ্যা করেন, মানুষ তাঁর কথা শোনে তখনই, যখন তিনি নিজে স্পষ্টতই বিশ্বস্ত। আর যিনি স্পষ্টতই বিশ্বস্ত, তিনি এসেছেনই ব্যাখ্যা করতে। এখানকার কোনো তাফসীরকার অন্য পাঠকে ভুল বলেন না। মক্কার শ্রোতাদের জন্য ফল দুই দিকেই এক: এ আগমনের পর কেউ আর বলতে পারত না যে বিষয়টা অস্পষ্ট রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Favour Asked For",
          "bn": "নিয়ামতের পাওনা"
        },
        "p": [
          {
            "en": "Al-Baghawi closes his note with a line of judgement: the right of this favour was that they should obey him, but they did not, and they disobeyed. He calls the respite and the coming of the messenger in'am, a favour, and a favour carries a claim. The verses that follow show the claim refused. When the truth came they said: this is magic, and we disbelieve in it (43:30). Ibn Kathir describes that answer as arrogance and stubbornness, pushing him away out of disbelief, envy and transgression.",
            "bn": "বাগাভী তাঁর আলোচনা শেষ করেন একটি রায় দিয়ে: এই নিয়ামতের হক ছিল, তারা রসূলের আনুগত্য করবে। কিন্তু তারা তা করেনি, বরং নাফরমানি করেছে। অবকাশ আর রসূলের আগমন, দুটোকেই তিনি বলেন ইনআম, অর্থাৎ নিয়ামত। আর নিয়ামতের একটা পাওনা থাকে। পরের আয়াতগুলো দেখায়, সে পাওনা অস্বীকার করা হয়েছিল। সত্য যখন এল, তারা বলল: এ তো যাদু, আমরা একে মানি না (৪৩:৩০)। ইবন কাসীর এ জবাবকে বলেন অহংকার আর জেদ। কুফরি, হিংসা আর সীমালঙ্ঘন থেকে তারা রসূলকে ঠেলে সরিয়ে দিয়েছিল।"
          },
          {
            "en": "Then came the objection that the Qur'an should have been sent down upon a great man of the two towns (43:31), which 43:32 answers and which is treated in the article on that verse. None of the commentaries fetched for 43:29 attaches a hadith to it, and the narrations Ibn Kathir gathers in this passage belong to 43:33 to 43:35, not here. No occasion of revelation is given for the verse either. Its setting is simply its place, between Ibrahim's word and the Makkans' answer.",
            "bn": "এরপর এল আপত্তি: এ কুরআন দুই জনপদের কোনো বড় মানুষের উপর কেন নাযিল হলো না (৪৩:৩১)। তার জবাব ৪৩:৩২ আয়াতে, আর সে আলোচনা আছে ওই আয়াতের প্রবন্ধে। ৪৩:২৯ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয় না। এ অংশে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো ৪৩:৩৩ থেকে ৪৩:৩৫ আয়াতের, এখানকার নয়। আয়াতটির কোনো শানে নুযূলও উল্লেখ নেই। এর প্রেক্ষাপট এর অবস্থানই: ইবরাহীম (আঃ)-এর কথা আর মক্কাবাসীর জবাবের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading One's Own Ease",
          "bn": "নিজের আরামকে পড়া"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes the idolaters of Makkah in the Prophet's time and their fathers, as the commentators identify them, and it says of them only what its words say. It licenses nothing against the descendants of Quraysh, against any tribe or family, or against any people living now. Ma'arif al-Qur'an, on 43:28, notes that even up to the Prophet's coming there were many in and around Makkah who had stayed firm on the original religion of Ibrahim (AS). The word these was never a blanket over every person.",
            "bn": "কথাটা জোর দিয়েই বলা দরকার। তাফসীরকারদের চিহ্নিত করা অনুযায়ী আয়াতটি নবী ﷺ-এর যুগের মক্কার মুশরিক আর তাদের বাপ-দাদাদের কথা বলে, এবং তাদের সম্পর্কে ঠিক ততটুকুই বলে, যতটুকু এর শব্দে আছে। কুরাইশের বংশধর, কোনো গোত্র বা পরিবার, কিংবা আজকের কোনো জাতির বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। মাআরিফুল কুরআন ৪৩:২৮ আয়াতের আলোচনায় জানায়, নবী ﷺ-এর আগমন পর্যন্তও মক্কা ও আশপাশে বহু মানুষ ইবরাহীম (আঃ)-এর আসল দীনের উপর অটল ছিলেন। তাই 'এরা' শব্দটি কখনোই সবাইকে ঢেকে দেয়নি।"
          },
          {
            "en": "What the verse offers a reader today is a way of reading their own ease. Long life, provision and quiet years mean, in at-Tabari's wording, that punishment was not hastened, and as-Sa'di shows what can grow inside such years when desire is left unchecked. Neither treats comfort as a sign of approval. The question the verse leaves is not whether others have been given too much. It is whether the time given to me is carrying me further from the word or back towards it.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি নিজের আরামকে পড়ার একটা উপায় দেয়। দীর্ঘ জীবন, রিযিক আর নিরুপদ্রব বছর, তাবারীর ভাষায় এসবের মানে হলো শাস্তি তাড়াতাড়ি আনা হয়নি। আর সা'দী দেখান, লাগামহীন চাওয়া থাকলে এমন বছরের ভেতরে কী বেড়ে ওঠে। কেউই আরামকে সন্তুষ্টির আলামত বলেন না। আয়াত যে প্রশ্ন রেখে যায়, তা এই নয় যে অন্যরা বেশি পেয়ে গেছে কি না। প্রশ্ন হলো, আমাকে দেওয়া সময় আমাকে সেই কথা থেকে আরও দূরে নিচ্ছে, নাকি তার দিকে ফিরিয়ে আনছে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws one more lesson from the verse before, and it belongs here too. Ibrahim (AS) did not keep tawhid to himself but urged it on his offspring, and Ma'arif counts it an obligatory duty to try to set one's children on the right religion, adding from ash-Sha'rani that the most effective means is parents' regular du'a for them. The verse shows a line of fathers who were given enjoyment and long years. The word Ibrahim (AS) left was the inheritance meant to outlast all of it.",
            "bn": "মাআরিফুল কুরআন আগের আয়াত থেকে আরও একটি শিক্ষা টানে, যা এখানেও খাটে। ইবরাহীম (আঃ) তাওহীদকে নিজের মধ্যে আটকে রাখেননি, সন্তানদেরও তার উপর অটল থাকতে তাগিদ দিয়েছেন। মাআরিফের মতে সন্তানদের সঠিক দীনের পথে রাখার চেষ্টা করা অবশ্যকর্তব্য। সঙ্গে শা'রানীর বরাতে বলে, এর সবচেয়ে কার্যকর উপায় হলো সন্তানদের জন্য বাবা-মায়ের নিয়মিত দুআ। আয়াতে দেখা যায় বাপ-দাদার এক ধারা, যারা ভোগ আর দীর্ঘ আয়ু পেয়েছিল। আর ইবরাহীম (আঃ) যে কথা রেখে গিয়েছিলেন, সেটাই ছিল সেই উত্তরাধিকার, যা এসব কিছুর চেয়ে বেশি দিন টেকার কথা।"
          }
        ]
      }
    ]
  },
  "43:31": {
    "sections": [
      {
        "h": {
          "en": "Magic First, Then a Condition",
          "bn": "আগে জাদু, পরে শর্ত"
        },
        "p": [
          {
            "en": "Wa-qalu, and they said, continues a speech already begun. In 43:29 Allah gave these people and their fathers enjoyment until the truth and a clear messenger reached them; in 43:30, when the truth came, they called it magic and said they disbelieved in it. At-Tabari reads the two sayings as one speech. The idolaters of Quraysh, in his paraphrase, said: this is magic, and if it is true, why was it not sent down upon a great man from one of these two towns, Makkah or at-Ta'if?",
            "bn": "ওয়া কালূ, আর তারা বলল: কথাটা আগেই শুরু হওয়া এক বক্তব্যের ধারাবাহিকতা। ৪৩:২৯ আয়াতে আল্লাহ বলেছেন, তিনি এদের ও এদের বাপদাদাদের ভোগের সামগ্রী দিয়েছিলেন, যতদিন না সত্য আর সুস্পষ্ট রাসুল তাদের কাছে এলেন। ৪৩:৩০ আয়াতে সত্য আসার পর তারা একে জাদু বলল, আর জানিয়ে দিল যে তারা একে মানে না। তাবারী দুটো কথাকে একটানা এক বক্তব্য হিসেবে পড়েন। তাঁর ভাষ্যে কুরাইশের মুশরিকরা বলেছিল: এ তো জাদু। আর যদি সত্যই হয়, তবে এই দুই জনপদ, মক্কা বা তায়েফের কোনো একটির কোনো গণ্যমান্য লোকের উপর কেন নাযিল হল না?"
          },
          {
            "en": "The Muyassar keeps the same hinge in its paraphrase: if this Qur'an is truly from Allah, why was it not sent down upon a great man from one of these two towns? People who had just pronounced the Qur'an magic now speak, for the length of one clause, as though it might be true. Ibn Kathir glosses their saying as the words of people objecting against the One who sent it down. The quarrel has left the words themselves and moved to a new question: who received them?",
            "bn": "মুয়াসসারও তার ব্যাখ্যায় একই জোড় ধরে রাখে: এই কুরআন যদি সত্যিই আল্লাহর কাছ থেকে এসে থাকে, তবে এই দুই জনপদের কোনো একটির কোনো গণ্যমান্য লোকের উপর কেন নাযিল হল না? যারা এইমাত্র কুরআনকে জাদু বলে রায় দিল, তারাই এখন অন্তত একটি বাক্যাংশ জুড়ে এমনভাবে কথা বলছে, যেন এটা সত্য হলেও হতে পারে। ইবন কাসীর তাদের এ কথাকে দেখেন আপত্তিকারীদের কথা হিসেবে, যাদের আপত্তি খোদ নাযিলকারীর বিরুদ্ধে। ঝগড়াটা এখন আর কথাগুলো নিয়ে নয়। নতুন প্রশ্ন উঠেছে: এগুলো পেল কে?"
          }
        ]
      },
      {
        "h": {
          "en": "Why Not, and Upon Whom",
          "bn": "কেন নয়, আর কার উপর"
        },
        "p": [
          {
            "en": "Lawla here asks why not. Al-Qurtubi and Ibn Kathir both gloss it with hala: why was it not? Nuzzila means was sent down, and the sentence leaves the sender unnamed. Note what they call it. A verse earlier they called it magic; here they name it hadha al-Qur'an, this Qur'an, and the complaint concerns only where it was sent. The objection does not touch what the recitation says. It asks for a different recipient.",
            "bn": "লাওলা এখানে প্রশ্ন তোলে: কেন হল না? কুরতুবী ও ইবন কাসীর দুজনেই এর অর্থ করেন 'হাল্লা' দিয়ে, অর্থাৎ কেন এমন হল না? নুযযিলা মানে নাযিল করা হল। কে নাযিল করলেন, বাক্যটি তা মুখে আনে না। লক্ষ করুন, জিনিসটাকে তারা কী নামে ডাকছে। এক আয়াত আগে তারা একে জাদু বলেছিল, এখানে বলছে হাযাল কুরআন, এই কুরআন। আপত্তি শুধু এটা কোথায় নাযিল হল, তা নিয়ে। তিলাওয়াতে কী বলা হচ্ছে, আপত্তিটা সেদিকে যায়ই না। সে চায় অন্য কোনো প্রাপক।"
          },
          {
            "en": "The adjective comes last. The Arabic runs 'ala rajulin min al-qaryatayni 'azim, upon a man from the two towns, great, and the sentence ends on the very quality they were asking for. Ibn Kathir's paraphrase sets the word back beside the noun and adds a phrase of his own: a man great and big in their eyes, from the two towns. In their eyes carries the point, since the greatness in question is the kind they already recognised. Al-Qurtubi also notes, without saying who read it so, a reading of rajul with a still jim, rajl.",
            "bn": "যে শব্দে তাদের আসল চাওয়া, সেই আযীম (গণ্যমান্য) এসেছে বাক্যের একেবারে শেষে। আরবিতে বাক্যটা চলে এভাবে: আলা রাজুলিম মিনাল কারইয়াতাইনি আযীম, দুই জনপদের এক লোকের উপর, গণ্যমান্য। যে গুণটা তারা চাইছিল, বাক্য থামে ঠিক সেখানেই। ইবন কাসীর ব্যাখ্যায় শব্দটাকে 'লোক'-এর পাশে ফিরিয়ে আনেন, আর নিজের দিক থেকে একটা কথা জুড়ে দেন: তাদের চোখে বড় ও গণ্যমান্য এক লোক, দুই জনপদের। 'তাদের চোখে' কথাটাতেই আসল ইঙ্গিত, কারণ যে বড়ত্বের কথা হচ্ছে, তা তাদের আগে থেকে চেনা বড়ত্ব। কুরতুবী আরও উল্লেখ করেন, কে পড়েছেন তা না বলে, যে রাজুল শব্দটি জীম সাকিন করে রাজল পড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From One of Two Towns",
          "bn": "দুই জনপদের কোনো একটি থেকে"
        },
        "p": [
          {
            "en": "Which two towns? Ibn Kathir names them Makkah and at-Ta'if and lists those who said so: Ibn 'Abbas, 'Ikrima, Muhammad ibn Ka'b al-Qurazi, Qatada, as-Suddi and Ibn Zayd. At-Tabari and the Muyassar give the same pair, al-Qurtubi states it without discussion, and none of the commentaries fetched for this verse proposes any other. The word al-qaryatayn is a dual and carries the definite article, as if everyone listening knew which towns were meant.",
            "bn": "কোন দুই জনপদ? ইবন কাসীর নাম বলেন মক্কা ও তায়েফ, আর যাঁরা এ কথা বলেছেন তাঁদের তালিকাও দেন: ইবন আব্বাস (রাঃ), ইকরিমা, মুহাম্মাদ ইবন কা'ব আল-কুরাযী, কাতাদা, সুদ্দী ও ইবন যায়দ। তাবারী ও মুয়াসসারও একই জোড়ার কথা বলেন, আর কুরতুবী কোনো আলোচনা ছাড়াই সোজা লিখে দেন। এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই অন্য কোনো জোড়ার কথা তোলে না। আল-কারইয়াতাইন শব্দটা দ্বিবচন, সঙ্গে আছে নির্দিষ্ট করার 'আল'। যেন কোন দুই জনপদ, তা শ্রোতারা সবাই জানে।"
          },
          {
            "en": "The harder question is how one man can come from two towns at once. Al-Qurtubi offers two ways to read min al-qaryatayn. It may mean from one of the two towns, as in 55:22, where pearls and coral come out from both of them and the sense, he says, is from one of them. Or it may mean upon one of two men, one from each town. At-Tabari and the Muyassar take the first way, writing min ihda, from one of, into their paraphrase.",
            "bn": "কঠিন প্রশ্নটা অন্যখানে: একজন মানুষ একসঙ্গে দুই জনপদ থেকে আসে কী করে? মিনাল কারইয়াতাইন কথাটির দুটি পাঠ কুরতুবী সামনে রাখেন। প্রথম পাঠে অর্থ হল দুই জনপদের কোনো একটি থেকে, যেমন ৫৫:২২ আয়াতে মুক্তা ও প্রবাল বের হয় 'দুটো থেকে', আর তাঁর ব্যাখ্যায় সেখানে অর্থ হল এ দুটোর একটি থেকে। দ্বিতীয় পাঠে অর্থ হল দুজন লোকের একজনের উপর, যাদের একজন এক জনপদের, অন্যজন অপরটির। তাবারী ও মুয়াসসার প্রথম পথটাই ধরেন। নিজেদের ব্যাখ্যায় তাঁরা লিখে দেন 'মিন ইহদা', অর্থাৎ কোনো একটি থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Chains Supplied",
          "bn": "বর্ণনাসূত্রে আসা নামগুলো"
        },
        "p": [
          {
            "en": "Who was the great man? At-Tabari carries a report back to Ibn 'Abbas: by the great one was meant al-Walid ibn al-Mughira of Quraysh, or Habib ibn 'Amr ibn 'Umayr ath-Thaqafi. Al-Baghawi gives the same pair and says it is narrated from Ibn 'Abbas, and al-Qurtubi has Ibn 'Abbas name Habib as the great man of at-Ta'if. Mujahid, in at-Tabari and al-Baghawi, names 'Utba ibn Rabi'a of Makkah and Ibn 'Abd Yalil of at-Ta'if; al-Qurtubi gives the second man's name as 'Umayr ibn 'Abd Yalil.",
            "bn": "গণ্যমান্য লোকটি কে? তাবারী ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন: 'আযীম' বলে বোঝানো হয়েছে কুরাইশের ওয়ালীদ ইবনুল মুগীরাকে, অথবা হাবীব ইবন আমর ইবন উমায়র আস-সাকাফীকে। বাগাভীও একই জোড়া দেন এবং বলেন, এটি ইবন আব্বাস (রাঃ) থেকে বর্ণিত। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) তায়েফের গণ্যমান্য লোক হিসেবে হাবীবের নাম বলেন। তাবারী ও বাগাভীতে মুজাহিদের মতে লোক দুজন হল মক্কার উতবা ইবন রাবীআ আর তায়েফের ইবন আবদ ইয়ালীল। কুরতুবী দ্বিতীয়জনের নাম দেন উমায়র ইবন আবদ ইয়ালীল।"
          },
          {
            "en": "Qatada's pair is al-Walid and 'Urwa ibn Mas'ud ath-Thaqafi of at-Ta'if, in at-Tabari, al-Qurtubi and al-Baghawi, and Ibn Zayd, in at-Tabari, calls 'Urwa the great man of the people of at-Ta'if. In one of Qatada's reports in at-Tabari, al-Walid himself is the speaker: if what Muhammad ﷺ said were true, he says, it would have been sent down on him, or on the Thaqafi whom the report names as 'Urwa ibn Mas'ud. A second report from Qatada adds something he says reached him about the clans of Quraysh; it comes as hearsay, and nothing here rests on it.",
            "bn": "কাতাদার জোড়া হল ওয়ালীদ আর তায়েফের উরওয়া ইবন মাসঊদ আস-সাকাফী। তাবারী, কুরতুবী ও বাগাভী এ জোড়াই এনেছেন। তাবারীতে ইবন যায়দ উরওয়াকে বলেন তায়েফবাসীর গণ্যমান্য ব্যক্তি। তাবারীর আনা কাতাদার একটি বর্ণনায় বক্তা খোদ ওয়ালীদ: মুহাম্মাদ ﷺ যা বলেন তা যদি সত্য হত, তবে তা নাযিল হত তার নিজের উপর, নয়তো সেই সাকাফী লোকটির উপর, বর্ণনায় যার নাম উরওয়া ইবন মাসঊদ। কাতাদার আরেকটি বর্ণনায় কুরাইশের গোত্রগুলো নিয়ে তাঁর কানে আসা একটি কথা আছে। সেটা এসেছে শোনা কথা হিসেবেই, তাই এখানে তার উপর কিছুই দাঁড় করানো হয়নি।"
          },
          {
            "en": "As-Suddi, in at-Tabari, names al-Walid and Kinana ibn 'Abd ibn 'Amr ibn 'Umayr, the great man of the people of at-Ta'if. Ibn Kathir widens the list: Malik from Zayd ibn Aslam, with ad-Dahhak and as-Suddi, gives al-Walid and Mas'ud ibn 'Amr ath-Thaqafi, and Mujahid is credited with two further answers besides his first. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, gathers al-Walid and 'Utba from Makkah and 'Urwa, Habib or Kinana from at-Ta'if. One pattern stands out: the Makkan name is nearly always al-Walid, while the man from at-Ta'if changes with almost every chain.",
            "bn": "তাবারীতে সুদ্দী নাম বলেন ওয়ালীদ আর কিনানা ইবন আবদ ইবন আমর ইবন উমায়রের, যিনি তায়েফবাসীর গণ্যমান্য ব্যক্তি। ইবন কাসীর তালিকাটা আরও লম্বা করেন। যায়দ ইবন আসলাম থেকে মালিক, সঙ্গে দাহহাক ও সুদ্দী, নাম দেন ওয়ালীদ আর মাসঊদ ইবন আমর আস-সাকাফীর। মুজাহিদের নামে প্রথম মতের বাইরে আরও দুটি মত তিনি উল্লেখ করেন। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে নামগুলো এক জায়গায় জড়ো করে: মক্কা থেকে ওয়ালীদ ও উতবা, আর তায়েফ থেকে উরওয়া, হাবীব বা কিনানা। একটা ধারা চোখে পড়ে: মক্কার নামটা প্রায় সবসময় ওয়ালীদ, অথচ তায়েফের লোকটির নাম প্রায় প্রতিটি বর্ণনাসূত্রে বদলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name Fixed by Revelation",
          "bn": "ওহিতে কোনো নাম ঠিক করা নেই"
        },
        "p": [
          {
            "en": "At-Tabari sets the reports out and then declines to choose. The soundest course, he says, is to say what Allah said in reporting these idolaters, since any of these men may have been meant, and Allah has given us no indication of whom they meant, neither in His Book nor on the tongue of His Messenger ﷺ; the disagreement, he adds, exists as he has shown. Ibn Kathir arrives at a similar place by another road. The apparent sense, he writes, is that they meant a great man from either of the two towns, whoever he might be.",
            "bn": "তাবারী বর্ণনাগুলো সাজিয়ে দেন, কিন্তু কোনোটিকে বেছে নেন না। তাঁর মতে সবচেয়ে সঠিক পথ হল, আল্লাহ এই মুশরিকদের কথা জানাতে গিয়ে যা বলেছেন, ঠিক সেটুকুই বলা। কারণ এদের যে কাউকেই বোঝানো হয়ে থাকতে পারে, আর তারা কাকে বুঝিয়েছিল, সে বিষয়ে আল্লাহ তাঁর কিতাবে বা তাঁর রাসুল ﷺ-এর মুখে আমাদের জন্য কোনো ইঙ্গিত রাখেননি। মতভেদটা রয়েই গেছে, যেমন তিনি দেখিয়েছেন। ইবন কাসীর অন্য পথ ধরে প্রায় একই জায়গায় পৌঁছান। তিনি লেখেন, বাহ্যিক অর্থ হল তারা দুই জনপদের যেকোনো একটির কোনো গণ্যমান্য লোককে বুঝিয়েছিল, সে যে-ই হোক।"
          },
          {
            "en": "The two positions differ in kind. At-Tabari leaves a real question open for want of evidence; Ibn Kathir reads the sentence as asking for any great man, not a particular one. Neither settles on a name, and nothing here settles on one either. Al-Qurtubi adds only a line of lineage: al-Walid ibn al-Mughira was of Makhzum, and the paternal uncle of Abu Jahl. The verse itself keeps the sentence and leaves every name out, so what it preserves is a kind of saying rather than one man's grievance.",
            "bn": "দুটি অবস্থানের ধরন আলাদা। তাবারী প্রমাণের অভাবে একটা সত্যিকারের প্রশ্ন খোলা রাখেন। ইবন কাসীর বাক্যটাকে পড়েন নির্দিষ্ট একজনের নয়, যেকোনো গণ্যমান্য লোকের দাবি হিসেবে। কেউই কোনো নাম চূড়ান্ত করেন না, এখানেও তা করা হচ্ছে না। কুরতুবী শুধু বংশের একটা সূত্র যোগ করেন: ওয়ালীদ ইবনুল মুগীরা ছিল মাখযূম গোত্রের লোক, আবু জাহলের চাচা। আয়াত নিজে কথাটা রেখে দিয়েছে, কিন্তু কোনো নাম রাখেনি। তাই যা থেকে গেছে, তা কোনো একজন মানুষের ক্ষোভ নয়, বরং এক ধরনের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Message to Its Bearer",
          "bn": "বার্তা ছেড়ে বাহকের দিকে"
        },
        "p": [
          {
            "en": "Read with the verse before it, the sentence shows an argument changing ground. In 43:30 the charge is laid against the message: it is magic. In 43:31, as at-Tabari and the Muyassar paraphrase it, the speakers allow for the sake of argument that the message may be true, and move the charge to the man who received it. The question now is whether this man, with his standing and means, was fit to receive them.",
            "bn": "আগের আয়াতের সঙ্গে মিলিয়ে পড়লে দেখা যায়, যুক্তিটা জায়গা বদলাচ্ছে। ৪৩:৩০ আয়াতে অভিযোগ বার্তার বিরুদ্ধে: এ তো জাদু। ৪৩:৩১ আয়াতে, তাবারী ও মুয়াসসারের ব্যাখ্যা অনুযায়ী, বক্তারা তর্কের খাতিরে মেনে নিচ্ছে যে বার্তাটা সত্য হলেও হতে পারে, আর অভিযোগটা সরিয়ে নিচ্ছে যিনি তা পেয়েছেন, তাঁর দিকে। প্রশ্ন এখন এই: নিজের মর্যাদা আর সামর্থ্য নিয়ে এই মানুষটি এসব পাওয়ার উপযুক্ত ছিলেন কি না।"
          },
          {
            "en": "Ma'arif al-Qur'an traces an earlier step in the same retreat. At first, it says, the pagans would not accept that a man who eats and drinks and walks in the markets could be Allah's messenger at all. When the Qur'an made clear that every prophet before him had been human, they took up another argument: if prophethood had to be given to a human being, why not to some wealthy man of high rank and position from Makkah or at-Ta'if, instead of the Prophet ﷺ, who was not so wealthy?",
            "bn": "মাআরিফুল কুরআন এই পিছু হটার আরও আগের একটি ধাপ দেখায়। তার ভাষ্যে, শুরুতে মুশরিকরা মানতেই রাজি ছিল না যে, যে মানুষ খায়, পান করে, বাজারে হাঁটে, সে আল্লাহর রাসুল হতে পারে। কুরআন যখন স্পষ্ট করে দিল যে আগের সব নবীই মানুষ ছিলেন, তখন তারা নতুন যুক্তি ধরল: নবুওয়াত যদি মানুষকেই দিতে হয়, তবে মক্কা বা তায়েফের উঁচু পদ ও প্রতিপত্তির কোনো ধনী লোককে কেন নয়? কেন নবী ﷺ-কে, যাঁর তেমন ধনসম্পদ ছিল না?"
          },
          {
            "en": "Ibn Kathir, commenting on the verse just before, names what lay beneath the words: \"they were arrogant and stubborn, and they pushed him away out of disbelief, envy and transgression.\" If that was the ground, no wonder the argument kept moving: when a charge is not the real reason, a failed charge is simply exchanged for another. At-Tabari's paraphrase, if it is true, then why not, shows how close the concession came to the surface: the possibility of truth was spoken aloud, and then set aside for a question of rank.",
            "bn": "ঠিক আগের আয়াতের আলোচনায় ইবন কাসীর কথার নিচে কী ছিল, তার নাম বলেন: তারা ছিল অহংকারী ও একগুঁয়ে, আর কুফর, হিংসা ও সীমালঙ্ঘনের বশে তাঁকে ঠেলে সরিয়ে দিয়েছিল। ভিত্তি যদি এটাই হয়, তবে যুক্তির বারবার জায়গা বদলানোয় অবাক হওয়ার কিছু নেই। অভিযোগ যখন আসল কারণ নয়, তখন এক অভিযোগ না টিকলে আরেকটা এনে বসানো হয়। তাবারীর ভাষ্য, 'যদি সত্যই হয়, তবে কেন নয়', দেখায় মেনে নেওয়াটা কতটা কাছে এসে গিয়েছিল। সত্য হওয়ার সম্ভাবনাটা মুখে উচ্চারিত হল, তারপর পদমর্যাদার প্রশ্ন তুলে তা সরিয়ে রাখা হল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Scale Weighs Greatness",
          "bn": "বড়ত্ব মাপে কার দাঁড়িপাল্লা"
        },
        "p": [
          {
            "en": "As-Sa'di meets the word 'azim on its own ground. Had they known the realities of men, he writes, and the qualities by which a man's high standing and great rank with Allah and with His creation are known, they would have known that Muhammad ibn 'Abd Allah ibn 'Abd al-Muttalib ﷺ is the greatest of men in worth, the most complete in intellect, the most abundant in knowledge, the weightiest in judgement and resolve, the most perfect in character, the widest in mercy, and the best guided and most God-fearing of them.",
            "bn": "সা'দী 'আযীম' শব্দটার মোকাবিলা করেন তার নিজের মাঠেই। তিনি লেখেন, তারা যদি মানুষের আসল পরিচয় জানত, জানত সেই গুণগুলো, যা দিয়ে আল্লাহর কাছে ও তাঁর সৃষ্টির কাছে কারও উঁচু মর্যাদা আর বড় অবস্থান চেনা যায়, তবে তারা বুঝত যে মুহাম্মাদ ইবন আবদুল্লাহ ইবন আবদুল মুত্তালিব ﷺ-ই মর্যাদায় সব মানুষের সেরা। বুদ্ধিতে তিনি সবচেয়ে পূর্ণ, জ্ঞানে সবচেয়ে সমৃদ্ধ, বিচারবুদ্ধি ও সংকল্পে সবচেয়ে ভারী, চরিত্রে সবচেয়ে পরিপূর্ণ, দয়ায় সবচেয়ে প্রশস্ত, আর হিদায়াত ও তাকওয়ায় সবার আগে।"
          },
          {
            "en": "He then turns the comparison round. How could the idolaters prefer over him a man who had not caught the scent of an atom's weight of his perfection, a man who, as part of his offence and the height of his folly, took for the god he worshipped and called upon an idol, a tree or a stone that neither harms nor benefits? How is such a man made great? For as-Sa'di, the man they proposed failed at the first question: what does he worship?",
            "bn": "তারপর তিনি তুলনাটা উল্টে দেন। মুশরিকরা কীভাবে তাঁর উপরে এমন কাউকে প্রাধান্য দেয়, যে তাঁর পূর্ণতার অণু পরিমাণেরও ঘ্রাণ পায়নি? এমন লোক, যার অপরাধ আর চরম নির্বুদ্ধিতার অংশ হল, যে ইলাহের সে ইবাদত করে আর যাকে ডাকে, তাকে সে বানিয়ে নিয়েছে কোনো মূর্তি, গাছ বা পাথর, যা ক্ষতিও করতে পারে না, উপকারও না। এমন লোককে বড় বলা হয় কীভাবে? সা'দীর চোখে তাদের প্রস্তাবিত লোকটি প্রথম প্রশ্নেই আটকে যায়: সে কিসের ইবাদত করে?"
          },
          {
            "en": "The answer belongs to the next verse and is not retold here. As-Sa'di calls the Quraysh sentence an iqtirah, a proposal, and judges it void, because the ordering of every matter, of religion and of this world, is in Allah's hand alone. Ma'arif al-Qur'an counts two answers to the objection: the first in 43:32 and the second in the verses that follow it, from 43:33 on. As-Sa'di closes by citing 10:58, to show that Allah's favour in religion is better than worldly favour.",
            "bn": "জবাবটা নিজে পরের আয়াতের বিষয়, তাই এখানে তা আবার বলা হচ্ছে না। সা'দী কুরাইশের এ কথাকে বলেন 'ইকতিরাহ', অর্থাৎ নিজেদের বানানো প্রস্তাব, আর রায় দেন যে তা বাতিল ও অসার। কারণ দ্বীন ও দুনিয়ার সব বিষয়ের পরিচালনা শুধু আল্লাহর হাতে। মাআরিফুল কুরআন এ আপত্তির দুটি জবাব গোনে: প্রথমটি ৪৩:৩২ আয়াতে, আর দ্বিতীয়টি তার পরের আয়াতগুলোতে, ৪৩:৩৩ থেকে শুরু করে। শেষে সা'দী ১০:৫৮ আয়াত উদ্ধৃত করে দেখান, দ্বীনের নিয়ামত দুনিয়ার নিয়ামতের চেয়ে উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed by Heart and Deed",
          "bn": "অন্তর ও আমলের পাল্লায়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A general narration, not tied to this verse, holds up the same scale. Muslim records in his Sahih (2564c): Abu Huraira reported Allah's Messenger (ﷺ) as saying: Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds. Muslim placed it in his Sahih and gives it no separate grading. Wealth was the very credential the objectors asked of a messenger, and the narration names it among the things Allah does not look to.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়, একই দাঁড়িপাল্লা তুলে ধরে। মুসলিম তাঁর সহীহ গ্রন্থে (২৫৬৪, তৃতীয় পাঠ) বর্ণনা করেছেন, আবু হুরায়রা (রাঃ) জানান, আল্লাহর রাসুল ﷺ বলেছেন: নিশ্চয়ই আল্লাহ তোমাদের চেহারা ও তোমাদের সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর ও তোমাদের আমলের দিকে (আমাদের অনুবাদ)। মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। আপত্তিকারীরা রাসুলের কাছে যে যোগ্যতা চেয়েছিল, তা ছিল ধনসম্পদ। আর বর্ণনাটি ঠিক সেটিকেই গোনে সেসব জিনিসের মধ্যে, যার দিকে আল্লাহ তাকান না।"
          },
          {
            "en": "This needs saying plainly. The verse reports what the idolaters of Quraysh said about the Prophet ﷺ and the Qur'an in their own time. It licenses nothing against any living person or community: not against the people of Makkah or at-Ta'if, not against any clan or family, and not against anyone descended from a man named in these reports. Nor does it offer a present-day political lesson about rulers, parties or the rich. What it records is a habit of measuring greatness by wealth and rank, and that habit is held up for each reader to examine.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, কুরাইশের মুশরিকরা তাদের নিজেদের সময়ে নবী ﷺ ও কুরআন সম্পর্কে কী বলেছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। মক্কা বা তায়েফের মানুষের বিরুদ্ধে নয়, কোনো গোত্র বা পরিবারের বিরুদ্ধে নয়, এসব বর্ণনায় যাদের নাম এসেছে তাদের কোনো বংশধরের বিরুদ্ধেও নয়। শাসক, দল বা ধনীদের নিয়ে আজকের রাজনীতির কোনো শিক্ষাও এ আয়াত দেয় না। এতে ধরা আছে টাকা আর পদ দিয়ে বড়ত্ব মাপার একটা অভ্যাস, আর সেই অভ্যাসই প্রত্যেক পাঠকের সামনে রাখা হয়েছে, নিজেকে যাচাই করার জন্য।"
          },
          {
            "en": "The sentence is easy to hear in oneself. A reminder from someone without standing gets weighed by the speaker's rank before its content, while a claim from an admired name passes unexamined. The opposite habit can be practised: hear what is said first, and ask about rank afterwards, if at all. As-Sa'di's list of knowledge, judgement, character, mercy, guidance and fear of Allah is a fair scale to hold up to oneself before holding any scale up to someone else.",
            "bn": "এ বাক্যটা নিজের ভেতরেও সহজে শোনা যায়। পদমর্যাদাহীন কারও কাছ থেকে উপদেশ এলে আমরা কথার আগে বক্তার অবস্থান মাপি। আর পছন্দের কোনো নাম থেকে কোনো দাবি এলে তা যাচাই ছাড়াই পার পেয়ে যায়। উল্টো অভ্যাসটা চর্চা করা যায়: আগে শুনুন কী বলা হচ্ছে, পদমর্যাদার প্রশ্ন তুলতেই হলে পরে তুলুন। সা'দীর তালিকা, অর্থাৎ জ্ঞান, বিচারবুদ্ধি, চরিত্র, দয়া, হিদায়াত আর তাকওয়া, অন্য কারও দিকে কোনো মাপকাঠি তোলার আগে নিজের সামনে তুলে ধরার মতো ন্যায্য মাপকাঠি।"
          }
        ]
      }
    ]
  },
  "43:32": {
    "sections": [
      {
        "h": {
          "en": "A Great Man, They Said",
          "bn": "তারা চেয়েছিল বড় মানুষ"
        },
        "p": [
          {
            "en": "This verse is a reply, and the objection it answers stands one line earlier. In 43:31 the Makkans said: why was this Qur'an not sent down upon a great man from the two towns? The surah has already shown them resting on what they found their fathers doing (43:22), shown inherited custom set against even better guidance (43:24), and heard them call the truth magic (43:30). Ibn Kathir, after Ibn Abbas, 'Ikrimah, Qatada and others, names the two towns as Makkah and at-Ta'if, and takes great to mean great and prominent in their own eyes.",
            "bn": "এ আয়াত একটি জবাব। যে আপত্তির জবাব, সেটি ঠিক আগের আয়াতে। ৪৩:৩১ আয়াতে মক্কার লোকেরা বলেছিল: এই কুরআন দুই জনপদের কোনো বড় মানুষের উপর নাযিল হলো না কেন? সূরাটি আগেই দেখিয়েছে, বাপদাদাকে যে পথে পেয়েছে তারা তাতেই আঁকড়ে থাকে (৪৩:২২)। দেখিয়েছে, উত্তম পথনির্দেশ এলেও পূর্বপুরুষের পথ তা ফিরিয়ে দেয় (৪৩:২৪)। আর তারা সত্যকে বলেছে জাদু (৪৩:৩০)। ইবন কাসীর ইবন আব্বাস (রাঃ), ইকরিমা, কাতাদা প্রমুখের সূত্রে জনপদ দুটিকে মক্কা ও তায়েফ বলে চিহ্নিত করেন। তাঁর ব্যাখ্যায় 'বড়' মানে তাদের নিজেদের চোখে বড় ও গণ্যমান্য।"
          },
          {
            "en": "Who was meant? The reports differ. Al-Baghawi gives Qatada's pair, al-Walid ibn al-Mughira of Makkah and 'Urwa ibn Mas'ud ath-Thaqafi of at-Ta'if; Mujahid's pair, 'Utba ibn Rabi'a and Ibn 'Abd Yalil; and a report from Ibn Abbas naming al-Walid and Habib ibn 'Amr. At-Tabari's report from Ibn Abbas names al-Walid and Mas'ud ibn 'Amr ath-Thaqafi, and traces the steps: the Arabs first denied that a human could be Allah's messenger, and when the proofs were repeated they said that if it must be a man, someone nobler than Muhammad ﷺ had more right to it. Ibn Kathir adds that the apparent sense is any great man from either town.",
            "bn": "কাকে বোঝানো হয়েছিল? বর্ণনাগুলো একই নাম বলে না। বাগাভী কাতাদার সূত্রে দুজনের নাম দেন: মক্কার ওয়ালীদ ইবন মুগীরা আর তায়েফের উরওয়া ইবন মাসউদ সাকাফী। মুজাহিদের মতে তাঁরা উতবা ইবন রবীআ ও ইবন আবদ ইয়ালীল। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় আছে ওয়ালীদ ও হাবীব ইবন আমরের নাম। তাবারীর আনা ইবন আব্বাস (রাঃ)-এর বর্ণনায় নাম দুটি ওয়ালীদ ও মাসউদ ইবন আমর সাকাফী, আর সেখানে ধাপগুলোও আছে। আরবরা প্রথমে মানতেই চায়নি যে মানুষ আল্লাহর রাসূল হতে পারে। বারবার প্রমাণ আসার পর বলল, মানুষই যদি হতে হয়, তবে মুহাম্মাদ ﷺ-এর চেয়ে সম্ভ্রান্ত কেউ এর বেশি হকদার। ইবন কাসীর যোগ করেন, বাহ্যিক অর্থ হলো দুই জনপদের যেকোনো একটির কোনো বড় মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Treasurers of His Mercy?",
          "bn": "রহমতের খাজাঞ্চি কি তারা?"
        },
        "p": [
          {
            "en": "The reply opens with a question that carries its own answer: a-hum yaqsimuna rahmata rabbik, is it they who apportion the mercy of your Lord? The Muyassar and al-Qurtubi say plainly what that mercy is here: prophethood, which the objectors wanted to place wherever they pleased. As-Sa'di puts the question this way: are they the treasurers of Allah's mercy, with its management in their hands, so that they give prophethood and messengership to whom they wish and withhold it from whom they wish?",
            "bn": "জবাব শুরু হয় এমন এক প্রশ্নে, যার উত্তর প্রশ্নের ভেতরেই আছে: আহুম ইয়াকসিমূনা রাহমাতা রাব্বিক, তোমার রবের রহমত কি তারাই বণ্টন করে? এখানে রহমত বলতে কী, মুয়াসসার ও কুরতুবী তা সোজাসুজি বলেন: নবুওয়াত। আপত্তিকারীরা চাইছিল সেটাকে নিজেদের পছন্দমতো জায়গায় বসাতে। সা'দী প্রশ্নটা সাজান এভাবে: তারা কি আল্লাহর রহমতের খাজাঞ্চি, যার ব্যবস্থাপনা তাদের হাতে? যাকে খুশি নবুওয়াত ও রিসালাত দেবে, আর যাকে খুশি তা থেকে বঞ্চিত করবে?"
          },
          {
            "en": "At-Tabari keeps the word broader. Do these people apportion your Lord's mercy among His creation, he paraphrases, giving His honour and favour to whomever they like, or is it Allah who apportions it, giving to whom He loves and withholding from whom He wills? In his Ibn Abbas report the reply is put in Allah's voice: I do as I will. Ibn Kathir says the matter is not referred to them but to Allah, and uses the wording of 6:124, Allah knows best where He places His message; as-Sa'di ends on the same words.",
            "bn": "তাবারী শব্দটাকে আরও প্রশস্ত অর্থে নেন। তাঁর ভাষায় প্রশ্নটা দাঁড়ায়: এরা কি তোমার রবের রহমত তাঁর সৃষ্টির মধ্যে ভাগ করে, যাকে ইচ্ছা তাঁর সম্মান ও অনুগ্রহ দিয়ে দেয়? নাকি ভাগ করেন আল্লাহ, যাকে ভালোবাসেন তাকে দেন, যাকে চান বঞ্চিত করেন? তাঁর আনা ইবন আব্বাস (রাঃ)-এর বর্ণনায় জবাবটা আল্লাহর মুখে: আমি যা চাই তা-ই করি। ইবন কাসীর বলেন, বিষয়টা তাদের হাতে ছাড়া হয়নি, এটা আল্লাহর এখতিয়ার। তিনি ৬:১২৪ আয়াতের ভাষা ব্যবহার করেন: আল্লাহই ভালো জানেন তাঁর রিসালাত কোথায় রাখবেন। সা'দীও একই কথায় শেষ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument From the Smaller Case",
          "bn": "ছোট বণ্টন থেকে বড় প্রশ্ন"
        },
        "p": [
          {
            "en": "Then comes nahnu qasamna baynahum ma'ishatahum fil-hayati-d-dunya: We have apportioned among them their livelihood in the life of this world. Several commentators read it as an argument from the lesser matter to the greater. Al-Qurtubi: We made some poor and some rich, so if the affair of this world is not in their hands, how could the affair of prophethood be handed over to them? As-Sa'di: if livelihoods and worldly provision are in Allah's hand, spread or straitened by His wisdom, then His religious mercy, whose highest form is prophethood, is all the more rightly in His hand.",
            "bn": "তারপর আসে নাহনু কাসামনা বাইনাহুম মাঈশাতাহুম ফিল হায়াতিদ দুনিয়া: দুনিয়ার জীবনে তাদের জীবিকা তাদের মধ্যে আমিই বণ্টন করেছি। কয়েকজন মুফাসসির এখানে ছোট বিষয় থেকে বড় বিষয়ের যুক্তি দেখেন। কুরতুবী বলেন: আমি কাউকে গরিব করেছি, কাউকে ধনী। দুনিয়ার ব্যাপারটাই যখন তাদের হাতে নেই, নবুওয়াতের ব্যাপার তাদের হাতে সোপর্দ হবে কী করে? সা'দীর যুক্তিও একই। বান্দাদের জীবিকা ও দুনিয়ার রিযিক আল্লাহর হাতে, তিনি নিজ হিকমত অনুযায়ী কারও জন্য তা প্রশস্ত করেন, কারও জন্য সংকীর্ণ। তাহলে তাঁর দ্বীনি রহমত, যার সর্বোচ্চ রূপ নবুওয়াত, তাঁর হাতে থাকাই তো আরও বেশি সংগত।"
          },
          {
            "en": "Al-Baghawi draws the line straight: just as We preferred some over others in provision as We willed, so We chose for the message whom We willed. At-Tabari reads the sentence in the same frame: We apportion Our mercy and honour among whom We will, making one a messenger, another a man of truth, taking another as a close friend, just as We apportioned their livelihood of provisions and food. Al-Qurtubi also records, as it was said, a sharper turn: what We gave the two great men of the two towns was not for any honour they have with Me, and I am able to take it away.",
            "bn": "বাগাভী রেখাটা সোজা টানেন: যেমন রিযিকে আমি নিজের ইচ্ছামতো একজনকে আরেকজনের উপর মর্যাদা দিয়েছি, তেমনি রিসালাতের জন্যও যাকে চেয়েছি বেছে নিয়েছি। তাবারীও পুরো বাক্যটা এভাবেই পড়েন। আমার রহমত ও সম্মান আমি যাকে চাই তার মধ্যে ভাগ করি: কাউকে রাসূল বানাই, কাউকে সিদ্দীক, কাউকে খলীল হিসেবে গ্রহণ করি, ঠিক যেমন রিযিক ও খাদ্যের জীবিকা তাদের মধ্যে ভাগ করে দিয়েছি। কুরতুবী 'বলা হয়েছে' বলে আরও ধারালো একটি কথা আনেন: দুই জনপদের ওই দুই বড় মানুষকে যা দিয়েছি, তা আমার কাছে তাদের কোনো সম্মানের কারণে নয়, আর সে নিয়ামত কেড়ে নিতেও আমি সক্ষম।"
          },
          {
            "en": "Qatada, in at-Tabari and al-Qurtubi, points at what anyone can see. You meet a man weak in resourcefulness and halting of tongue whose provision is spread wide, and a man strong in resourcefulness and quick of tongue whose provision is held tight. In at-Tabari's report he adds that Allah apportioned their livelihood just as He apportioned their forms and their characters. Al-Qurtubi also notes a variant reading, ma'ayishahum, the plural, from Ibn Abbas, Mujahid and, in one report, Ibn Muhaysin.",
            "bn": "কাতাদা, তাবারী ও কুরতুবী দুজনের বর্ণনায়, এমন জিনিসের দিকে আঙুল তোলেন যা যে কেউ দেখতে পায়। দেখবেন, কেউ কৌশলে দুর্বল, কথাও জড়িয়ে যায়, অথচ তার রিযিক প্রশস্ত। আবার কেউ কৌশলে পাকা, কথায় চটপটে, অথচ তার রিযিক টানাটানির। তাবারীর বর্ণনায় তিনি আরও বলেন, আল্লাহ তাদের চেহারা ও স্বভাব যেভাবে ভাগ করেছেন, জীবিকাও সেভাবেই ভাগ করেছেন। কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন: মাআয়িশাহুম, বহুবচনে। এটি ইবন আব্বাস (রাঃ), মুজাহিদ এবং এক বর্ণনায় ইবন মুহাইসিনের কিরাআত।"
          }
        ]
      },
      {
        "h": {
          "en": "Degrees of What Kind",
          "bn": "কোন কোন মর্যাদায়"
        },
        "p": [
          {
            "en": "Wa rafa'na ba'dahum fawqa ba'din darajat: and We raised some of them above others in degrees. In what? The commentators answer with different lists. Ibn Kathir says Allah varied His creation in what He gave them of wealth, provision, intellect and understanding, and other strengths outward and inward. The Muyassar names rich and poor, strong and weak. At-Tabari and al-Baghawi give rich and poor, master and owned, and al-Baghawi ties the degrees to wealth and property.",
            "bn": "ওয়া রাফা'না বা'দাহুম ফাওকা বা'দিন দারাজাত: আর আমি তাদের কাউকে কারও উপর মর্যাদায় উঁচু করেছি। কীসে উঁচু? মুফাসসিরদের তালিকা একরকম নয়। ইবন কাসীর বলেন, আল্লাহ তাঁর সৃষ্টিকে যা দিয়েছেন তাতে পার্থক্য রেখেছেন: সম্পদ, রিযিক, বুদ্ধি, বোঝার ক্ষমতা, আর বাইরের ও ভেতরের নানা শক্তি। মুয়াসসার বলেন ধনী ও গরিব, সবল ও দুর্বলের কথা। তাবারী ও বাগাভী বলেন ধনী ও গরিব, মালিক ও মালিকানাধীনের কথা। বাগাভী মর্যাদার এই স্তরকে বিশেষভাবে ধনসম্পদের সঙ্গে যুক্ত করেন।"
          },
          {
            "en": "Al-Qurtubi gathers the most. Muqatil: We preferred some over others, so there is the preferred and the less preferred, the chief and the one led. It was said: by freedom and slavery, owner and owned. It was said: by wealth and poverty. And it was said: by enjoining the right and forbidding the wrong. None of these is offered as the only meaning. Read together, they take darajat to cover many kinds of difference, set beside the livelihood that the verse places in the life of this world.",
            "bn": "সবচেয়ে বেশি মত জড়ো করেন কুরতুবী। মুকাতিল বলেন: আমি একজনকে আরেকজনের উপর শ্রেষ্ঠত্ব দিয়েছি, ফলে কেউ শ্রেষ্ঠ, কেউ তার নিচে, কেউ নেতা, কেউ অনুসারী। কেউ বলেছেন, এ পার্থক্য স্বাধীনতা ও দাসত্বের, মালিক ও মালিকানাধীনের। কেউ বলেছেন, ধন ও দারিদ্র্যের। আবার কেউ বলেছেন, সৎকাজের আদেশ ও অসৎকাজে নিষেধের। এর কোনোটিকেই একমাত্র অর্থ বলা হয়নি। সব মিলিয়ে দারাজাত শব্দটা নানা রকম পার্থক্য ধারণ করে, আর তা বসে আছে সেই জীবিকার পাশে, যাকে আয়াত দুনিয়ার জীবনের মধ্যে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Service, Ownership, or Mockery",
          "bn": "সেবা, মালিকানা, না উপহাস?"
        },
        "p": [
          {
            "en": "The purpose clause is li-yattakhidha ba'duhum ba'dan sukhriyya, and here the commentators genuinely differ. At-Tabari reports the disagreement and states his own reading: that one may take another into his service, and that what one holds of surplus may come back to the other, so that each is made a means of the other's living in this world. As-Suddi says some employ others in labour. Ibn Zayd says it is all the children of Adam: one is raised a degree above another, so he puts him to work.",
            "bn": "উদ্দেশ্যবাচক অংশটি হলো লিয়াত্তাখিযা বা'দুহুম বা'দান সুখরিয়্যা, আর এখানে মুফাসসিরদের মধ্যে সত্যিকারের মতভেদ আছে। তাবারী মতভেদটা উল্লেখ করে নিজের পাঠ জানান: একজন আরেকজনকে নিজের কাজে খাটাবে, আর একজনের হাতে যে বাড়তি আছে তা আরেকজনের কাছে ফিরে যাবে। এভাবে দুনিয়ায় একে অপরের জীবিকার উপায় হয়। সুদ্দী বলেন, কেউ কাউকে শ্রমের কাজে লাগায়। ইবন যায়দ বলেন, এ কথা সব আদমসন্তানের: একজনকে আরেকজনের উপর এক ধাপ উঁচু করা হয়েছে, তাই সে তাকে কাজে খাটায়।"
          },
          {
            "en": "Qatada and ad-Dahhak read it differently: so that some may own others. In at-Tabari, ad-Dahhak says it means the slaves and servants made subject to them, and Qatada gives a single word, milka, ownership; al-Baghawi reports the pair as ownership by servitude and possession. Ibn Kathir cites as-Suddi's reading first, that some employ others because each needs the other, then records Qatada and ad-Dahhak and says their view comes back to the first. Al-Qurtubi adds a third view, introduced as it was said: that the word comes from mockery, so that the rich mock the poor.",
            "bn": "কাতাদা ও দাহহাক পড়েন ভিন্নভাবে: যাতে কেউ কারও মালিক হয়। তাবারীর বর্ণনায় দাহহাক বলেন, এর মানে দাস ও খাদেম, যাদের তাদের অধীন করে দেওয়া হয়েছে। কাতাদা বলেন একটিমাত্র শব্দ: মিলকা, মালিকানা। বাগাভীও দুজনের মতটা আনেন দাসত্ব ও মালিকানা অর্থে। ইবন কাসীর আগে সুদ্দীর পাঠ আনেন: একে অন্যের প্রয়োজন বলেই কেউ কাউকে কাজে লাগায়। তারপর কাতাদা ও দাহহাকের মত উল্লেখ করে বলেন, তাদের কথাও প্রথম অর্থেই ফিরে আসে। কুরতুবী 'বলা হয়েছে' বলে তৃতীয় একটি মত যোগ করেন: শব্দটা এসেছে উপহাস থেকে, যাতে ধনী গরিবকে নিয়ে উপহাস করে।"
          },
          {
            "en": "Al-Qurtubi gives the language behind that third view. Al-Akhfash says sakhirtu bihi and sakhirtu minhu are both used, and that the noun comes as sukhriyy and sikhriyy, with damma and with kasra. Al-Qurtubi then reports that everyone read the word here with damma except Ibn Muhaysin and Mujahid, who read it with kasra. He sets the three meanings side by side without choosing, and this article leaves them that way. All three rest on the clause's own wording: ba'duhum ba'dan, some of them and some, with no party named.",
            "bn": "এই তৃতীয় মতের ভাষাগত দিকটাও কুরতুবী দেখান। আখফাশ বলেন, সাখিরতু বিহী ও সাখিরতু মিনহু দুটোই চলে, আর বিশেষ্যটি আসে সুখরিয়্য ও সিখরিয়্য রূপে, পেশ ও যের দুই উচ্চারণে। কুরতুবী জানান, এখানে সবাই পেশ দিয়ে পড়েছেন, কেবল ইবন মুহাইসিন ও মুজাহিদ পড়েছেন যের দিয়ে। তিনি তিনটি অর্থ পাশাপাশি রাখেন, কোনোটি বেছে নেন না। এ লেখাও সেগুলো সেভাবেই রেখে দিচ্ছে। তিনটিরই ভিত্তি আয়াতের নিজের শব্দ: বা'দুহুম বা'দান, তাদের কেউ আর কেউ, কোনো পক্ষের নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than the Heaping",
          "bn": "জমানো সবকিছুর চেয়ে উত্তম"
        },
        "p": [
          {
            "en": "The verse closes with wa rahmatu rabbika khayrun mimma yajma'un: and the mercy of your Lord is better than what they gather. Rahmat rabbik opened the verse and closes it, yet the commentators do not all read it the same way the second time. At-Tabari: your Lord's mercy in admitting them to Paradise is better for them than the wealth they gather in this world, and he cites Qatada and as-Suddi for Paradise. The Muyassar agrees, setting it against the perishable debris of this world; al-Baghawi says Paradise is better for the believers than the wealth the disbelievers gather.",
            "bn": "আয়াত শেষ হয় ওয়া রাহমাতু রাব্বিকা খাইরুম মিম্মা ইয়াজমাঊন দিয়ে: তারা যা জমায়, তোমার রবের রহমত তার চেয়ে উত্তম। 'তোমার রবের রহমত' কথাটি দিয়ে আয়াত শুরু, তা দিয়েই শেষ। তবে দ্বিতীয়বারে সব মুফাসসির এর একই অর্থ করেন না। তাবারী বলেন: তাদের জান্নাতে প্রবেশ করানোর মধ্যে তোমার রবের যে রহমত, তা দুনিয়ায় তাদের জমানো সম্পদের চেয়ে উত্তম। জান্নাত অর্থের পক্ষে তিনি কাতাদা ও সুদ্দীকে উদ্ধৃত করেন। মুয়াসসারও তা-ই বলে, দুনিয়ার নশ্বর জঞ্জালের বিপরীতে রেখে। বাগাভী বলেন, কাফিররা যে সম্পদ জমায়, মুমিনদের জন্য জান্নাত তার চেয়ে উত্তম।"
          },
          {
            "en": "Others read it more widely. Ibn Kathir: Allah's mercy to His creation is better for them than the wealth and worldly goods in their hands. Al-Qurtubi lists four views: the mercy is prophethood; it is Paradise; completing the obligations is better than many voluntary acts; and what He gives out of grace is better than what He gives in return for deeds. As-Sa'di finds proof that His religious blessing is better than the worldly, and cites 10:58: say, in the bounty of Allah and in His mercy let them rejoice; it is better than what they gather.",
            "bn": "অন্যরা অর্থটা আরও বিস্তৃত করেন। ইবন কাসীর বলেন: সৃষ্টির প্রতি আল্লাহর রহমত তাদের হাতের সম্পদ ও দুনিয়ার ভোগ্যবস্তুর চেয়ে তাদের জন্য উত্তম। কুরতুবী চারটি মত আনেন: রহমত মানে নবুওয়াত; রহমত মানে জান্নাত; ফরজগুলো পূর্ণ করা অনেক নফলের চেয়ে উত্তম; আর আমলের প্রতিদানে তিনি যা দেন, তার চেয়ে অনুগ্রহ করে যা দেন তা উত্তম। সা'দী এখানে দলিল পান যে দ্বীনি নিয়ামত দুনিয়ার নিয়ামতের চেয়ে উত্তম। তিনি ১০:৫৮ উদ্ধৃত করেন: বলো, আল্লাহর অনুগ্রহ ও তাঁর রহমতে তারা যেন আনন্দিত হয়, তারা যা জমায় তার চেয়ে এটা উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "Silver Roofs Held Back",
          "bn": "রুপার ছাদ কেন দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "The next verses press the point. In 43:33 to 43:35, were it not that people would become one community, Allah would have given those who disbelieve in the Most Merciful roofs and stairways of silver, doors and couches, and gold ornament; all of it only the enjoyment of worldly life, while the Hereafter with your Lord is for the God-fearing. Ibn Kathir, after Ibn Abbas, al-Hasan, Qatada, as-Suddi and others, explains the condition: many ignorant people would take wealth as a sign of Allah's love and agree on disbelief for its sake.",
            "bn": "পরের আয়াতগুলো কথাটাকে আরও জোরালো করে। ৪৩:৩৩ থেকে ৪৩:৩৫ আয়াতে আছে: মানুষ সবাই একই জাতি হয়ে যাবে, এ আশঙ্কা না থাকলে দয়াময়কে যারা অস্বীকার করে আল্লাহ তাদের ঘরের জন্য রুপার ছাদ ও সিঁড়ি, দরজা ও পালঙ্ক আর সোনার সাজসজ্জা দিয়ে দিতেন। এসবই কেবল দুনিয়ার জীবনের ভোগ, আর আখিরাত তোমার রবের কাছে মুত্তাকীদের জন্য। ইবন কাসীর ইবন আব্বাস (রাঃ), হাসান, কাতাদা, সুদ্দী প্রমুখের সূত্রে শর্তটার ব্যাখ্যা দেন: বহু অজ্ঞ মানুষ সম্পদকে আল্লাহর ভালোবাসার আলামত ভাবত, আর সম্পদের লোভে কুফরের উপর একমত হয়ে যেত।"
          },
          {
            "en": "As-Sa'di says this world is worth nothing to Him, and that only His kindness and mercy toward His servants, which He puts before everything, held back a great widening of it for those who disbelieve. Then 43:36 turns to whoever goes blind to the remembrance of the Most Merciful. None of the commentaries consulted here attaches a hadith to 43:32 itself, so none is quoted; the narrations Ibn Kathir brings in this passage are placed under 43:35.",
            "bn": "সা'দী বলেন, দুনিয়া আল্লাহর কাছে কিছুই নয়। বান্দাদের প্রতি তাঁর দয়া ও রহমত, যার আগে তিনি কিছুই রাখেন না, কেবল সেটাই কাফিরদের জন্য দুনিয়াকে বিপুলভাবে প্রশস্ত করে দেওয়া থেকে বিরত রেখেছে। তারপর ৪৩:৩৬ আয়াত সেই লোকের কথা বলে, যে দয়াময়ের জিকির থেকে চোখ ফিরিয়ে অন্ধ হয়ে থাকে। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৪৩:৩২ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না। এ অংশে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো তিনি রেখেছেন ৪৩:৩৫-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Contentment Without Contempt",
          "bn": "সন্তুষ্টি আছে, তাচ্ছিল্য নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: particular objectors in Makkah who measured a prophet by wealth and standing and refused him. It licenses nothing against any living person or community, rich or poor, and it makes no one's rank in provision a verdict on their worth. Nor do the degrees permit wrong. Ma'arif al-Qur'an, which reads the verse as a design of mutual dependence, insists that the law must not protect the rich and leave the poor to fend for themselves, nor make the poor lose their dignity to obtain their rights.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: মক্কার নির্দিষ্ট কিছু আপত্তিকারী, যারা সম্পদ ও প্রতিপত্তি দিয়ে নবীকে মেপেছিল আর তাঁকে প্রত্যাখ্যান করেছিল। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, ধনী হোক বা গরিব, এ আয়াত কোনো অনুমতি দেয় না। রিযিকে কারও অবস্থানকে তার মূল্যের রায়ও বানায় না। মর্যাদার স্তর অন্যায়ের ছাড়পত্রও নয়। মাআরিফুল কুরআন আয়াতটিকে পারস্পরিক নির্ভরতার এক বিধান হিসেবে পড়ে, আর জোর দিয়ে বলে: আইন ধনীর হক রক্ষা করে গরিবকে নিজের ভরসায় ফেলে রাখবে না, আর নিজের হক পেতে গরিবকে মর্যাদা খোয়াতে হবে না।"
          },
          {
            "en": "For the reader, the verse holds two disciplines. The first is contentment. Provision was apportioned before anyone asked for it, and, as Qatada observed, it does not follow cleverness or eloquence, so it is no ranking of the soul. The second is service. As-Sa'di sees wisdom in the differences, since if all were equal in wealth and none needed another, much of their good would stand idle; al-Baghawi says the order of the world holds together when one serves with his wealth and another with his work.",
            "bn": "পাঠকের জন্য আয়াতে দুটি অনুশীলন আছে। প্রথমটি সন্তুষ্টি। কেউ চাওয়ার আগেই রিযিক বণ্টন হয়ে গেছে। কাতাদা যেমন দেখিয়েছেন, তা চালাকি বা বাকপটুতার পিছু নেয় না, তাই রিযিক দিয়ে মানুষের ভেতরের দাম মাপা যায় না। দ্বিতীয়টি সেবা। সা'দী এই পার্থক্যে হিকমত দেখেন: সবাই সম্পদে সমান হলে আর কেউ কারও মুখাপেক্ষী না থাকলে মানুষের বহু কল্যাণ অচল হয়ে যেত। বাগাভী বলেন, একজন সম্পদ দিয়ে, আরেকজন শ্রম দিয়ে একে অপরের কাজে লাগে, আর এভাবেই দুনিয়ার শৃঙ্খলা টিকে থাকে।"
          },
          {
            "en": "And the last clause sets the scale. Whatever a person gathers, and whatever rank comes with it, the verse names something better: your Lord's mercy, read by the commentators as Paradise, as prophethood, or as His mercy to His creation at large. The objectors wanted the greatest gift to follow the largest fortune. The verse answers that the fortune was itself apportioned, and that the gift they measured against it outweighs everything it holds.",
            "bn": "শেষ বাক্যটি পাল্লা ঠিক করে দেয়। মানুষ যা-ই জমাক, তার সঙ্গে যে মর্যাদাই আসুক, আয়াত তার চেয়ে উত্তম একটি জিনিসের নাম বলে: তোমার রবের রহমত। মুফাসসিররা একে পড়েছেন জান্নাত, নবুওয়াত, কিংবা সৃষ্টির প্রতি তাঁর সাধারণ রহমত হিসেবে। আপত্তিকারীরা চেয়েছিল সবচেয়ে বড় দান যাক সবচেয়ে বড় ধনীর কাছে। আয়াতের জবাব: ধনটাও তো বণ্টন করা হয়েছে, আর যে দানকে তারা ধন দিয়ে মাপছিল, তা ধনের সবকিছুর চেয়ে ভারী।"
          }
        ]
      }
    ]
  },
  "43:33": {
    "sections": [
      {
        "h": {
          "en": "An Offer Held Back",
          "bn": "যে দান আটকে রাখা হলো"
        },
        "p": [
          {
            "en": "The objectors of 43:31 wanted the Qur'an sent down to a great man of the two towns, and 43:32 answered that it is Allah who apportions their livelihood among them. Ma'arif al-Qur'an calls this verse the second reply to that demand: abundance of wealth cannot be the ground on which a prophet is chosen. Wa-lawla an yakuna n-nasu ummatan wahidatan: and were it not that people would become one community, We would have made for those who disbelieve in the Most Merciful roofs of silver for their houses, and stairways on which they climb.",
            "bn": "৪৩:৩১ আয়াতের আপত্তিকারীরা চেয়েছিল, কুরআন নাযিল হোক দুই জনপদের কোনো গণ্যমান্য লোকের উপর। ৪৩:৩২ জবাব দিয়েছে, তাদের জীবিকা তাদের মধ্যে বণ্টন করেন আল্লাহই। মাআরিফুল কুরআন এ আয়াতকে বলে সেই দাবির দ্বিতীয় জবাব: অঢেল ধনসম্পদ নবী বাছাইয়ের ভিত্তি হতে পারে না। ওয়া লাওলা আন ইয়াকূনান নাসু উম্মাতাঁও ওয়াহিদাহ: মানুষ একই জাতিতে পরিণত হবে, এ কথা না থাকলে যারা দয়াময়কে অস্বীকার করে, তাদের ঘরের জন্য আমি রুপার ছাদ বানিয়ে দিতাম, আর সিঁড়ি, যা বেয়ে তারা উপরে উঠত।"
          },
          {
            "en": "The verse is one sentence of seventeen Arabic words. Lawla, were it not for, names the obstacle; la-ja'alna, We would surely have made, names what the obstacle prevented. 43:34 adds doors for their houses and couches on which they recline, which Ibn Kathir and as-Sa'di both say would be of silver, and 43:35 adds zukhruf, which Ibn Kathir, after Ibn Abbas, Qatada, as-Suddi and Ibn Zayd, glosses as gold. Then 43:35 closes the list: all of that is only the enjoyment of the life of this world, and the Hereafter with your Lord is for the God-fearing.",
            "bn": "আয়াতটি সতেরো আরবি শব্দের একটিমাত্র বাক্য। লাওলা মানে 'যদি না থাকত', এ শব্দ বাধাটার নাম বলে। লাজাআলনা মানে 'আমি অবশ্যই বানিয়ে দিতাম', এ শব্দ বলে বাধাটা কী ঠেকিয়ে রেখেছে। ৪৩:৩৪ যোগ করে ঘরের দরজা আর হেলান দেওয়ার পালঙ্ক। ইবন কাসীর ও সা'দী দুজনেই বলেন, এগুলোও হতো রুপার। ৪৩:৩৫ যোগ করে যুখরুফ। ইবন আব্বাস (রাঃ), কাতাদা, সুদ্দী ও ইবন যায়দের সূত্রে ইবন কাসীর এর অর্থ করেন সোনা। তারপর ৪৩:৩৫ নিজেই তালিকার ইতি টানে: এসবই দুনিয়ার জীবনের ভোগ মাত্র, আর আখিরাত আপনার রবের কাছে মুত্তাকিদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered Upon What",
          "bn": "কিসের উপর এক হওয়া"
        },
        "p": [
          {
            "en": "At-Tabari glosses umma here as a single group, then notes that the people of interpretation differed over which gathering Allah guarded against. Some said it was a gathering in disbelief: were it not that people would be one community upon disbelief, all of them becoming disbelievers. He reports it from Ibn Abbas, who has Allah say: were it not that I would make all people disbelievers, I would have given the disbelievers roofs of silver for their houses. He reports it from Qatada, disbelievers all of them, and from as-Suddi, disbelievers upon one religion. Al-Baghawi and al-Muyassar read the verse the same way.",
            "bn": "তাবারী এখানে উম্মাহ শব্দের অর্থ করেন একটিমাত্র দল। তারপর জানান, আল্লাহ কোন ধরনের একজোট হওয়া ঠেকাতে চেয়েছেন, তা নিয়ে তাফসীরকারদের মতভেদ আছে। একদল বলেছেন, কুফরির উপর একজোট হওয়া। অর্থাৎ মানুষ কুফরির উপর এক জাতি হয়ে সবাই কাফির হয়ে যাবে, এ কথা না থাকলে। তিনি মতটি এনেছেন ইবন আব্বাস (রাঃ) থেকে, যাঁর ভাষ্যে আল্লাহ বলছেন: সব মানুষকে কাফির বানিয়ে ফেলার কথা না থাকলে আমি কাফিরদের ঘরের জন্য রুপার ছাদ বানিয়ে দিতাম। কাতাদা থেকে এনেছেন: সবাই কাফির। সুদ্দী থেকে: এক ধর্মের উপর কাফির। বাগাভী ও মুয়াসসারও আয়াতটি এভাবেই পড়েন।"
          },
          {
            "en": "Others said the gathering would be upon seeking this world and turning down the Hereafter. At-Tabari gives this from Ibn Zayd: were it not that people would choose their world over their religion, We would have made this for the people of disbelief. Al-Hasan's wording, in at-Tabari, joins the two: were it not that people would all be disbelievers, inclining towards the world. At-Tabari sets the two views side by side and, in this passage, does not choose between them.",
            "bn": "আরেকদল বলেছেন, একজোট হওয়াটা হতো দুনিয়া খোঁজা আর আখিরাত ছেড়ে দেওয়ার উপর। তাবারী এ মত এনেছেন ইবন যায়দ থেকে: মানুষ যদি দ্বীনের চেয়ে দুনিয়াকে বেছে না নিত, তবে কুফরিওয়ালাদের জন্য আমি এসব বানিয়ে দিতাম। তাবারীর বর্ণনায় হাসান বসরীর কথাটি দুটো মতকে মিলিয়ে দেয়: মানুষ দুনিয়ার দিকে ঝুঁকে সবাই কাফির হয়ে যাবে, এ কথা না থাকলে। তাবারী এখানে দুটি মত পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি।"
          },
          {
            "en": "Al-Qurtubi adds a third reading, from al-Kisa'i: were it not that among the disbelievers there are rich and poor, and among the Muslims likewise, We would have given the disbelievers this much of the world, because of how little it is worth. The gloss keeps wealth and want on both sides, so that neither side would be marked out by riches alone. Ma'arif al-Qur'an adds a note on scope: when the verse says that all people would have become disbelievers, it means most of them. Some would have held to their faith even then, but their number would have been very small.",
            "bn": "কুরতুবী তৃতীয় এক ব্যাখ্যা এনেছেন কিসাঈ থেকে: কাফিরদের মধ্যে ধনী-গরিব আছে, মুসলমানদের মধ্যেও তেমনই আছে, এ কথা না থাকলে আমি কাফিরদের দুনিয়ার এতটা দিয়ে দিতাম, কারণ দুনিয়ার দাম খুবই সামান্য। এ ব্যাখ্যায় ধন আর অভাব দুই দিকেই থেকে যায়, যাতে শুধু সম্পদ দিয়ে কোনো পক্ষকে আলাদা করে চেনা না যায়। মাআরিফুল কুরআন পরিধি নিয়ে একটা কথা যোগ করে। সব মানুষ কাফির হয়ে যেত, আয়াতের এ কথার মানে অধিকাংশ মানুষ। কেউ কেউ তখনো ঈমানের উপর অটল থাকত, তবে তাদের সংখ্যা হতো খুবই কম।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth Mistaken for Love",
          "bn": "সম্পদকে ভালোবাসা ভাবার ভুল"
        },
        "p": [
          {
            "en": "Why would silver roofs turn people to disbelief? Ibn Kathir names the error they would fall into: many ignorant people would believe that Our giving wealth is a sign that We love whoever receives it, and so they would gather on disbelief for the sake of wealth. He says this is the meaning of what Ibn Abbas, al-Hasan, Qatada, as-Suddi and others said. The danger, on this reading, is a false inference drawn from a gift.",
            "bn": "রুপার ছাদ মানুষকে কুফরির দিকে টানবে কেন? মানুষ কোন ভুলে পড়ত, ইবন কাসীর তা স্পষ্ট বলে দেন। অনেক অজ্ঞ মানুষ ভাবত, আমি যাকে সম্পদ দিই, সম্পদ দেওয়াটাই তাকে ভালোবাসার প্রমাণ। ফলে সম্পদের লোভে তারা কুফরির উপর একজোট হয়ে যেত। তিনি বলেন, ইবন আব্বাস (রাঃ), হাসান, কাতাদা, সুদ্দী প্রমুখের কথার অর্থ এটাই। এ ব্যাখ্যায় বিপদটা দানে নয়, দান থেকে টানা ভুল সিদ্ধান্তে।"
          },
          {
            "en": "Al-Qurtubi places the cause in the heart. The world is so slight with Him, he says after the scholars, that He would have made the houses of the disbelievers and their stairs of gold and silver, were it not that love of the world overpowers hearts, and that this would carry people into disbelief. At-Tabari and al-Qurtubi both report al-Hasan's oath on the verse: by Allah, the world has already swayed most of its people, and He has not done that; so how would it be if He had? The remark measures the verse against what anyone can already see.",
            "bn": "কুরতুবী কারণটা খোঁজেন মানুষের অন্তরে। আলেমদের বরাতে তিনি বলেন, তাঁর কাছে দুনিয়া এতই তুচ্ছ যে তিনি কাফিরদের ঘর আর সিঁড়ি সোনা-রুপা দিয়ে বানিয়ে দিতেন। বাধা শুধু এই যে, দুনিয়ার ভালোবাসা মানুষের অন্তরকে কাবু করে ফেলে, আর সেটাই তাদের কুফরির দিকে টেনে নিত। এ আয়াত প্রসঙ্গে হাসান বসরীর একটি কসম তাবারী ও কুরতুবী দুজনেই বর্ণনা করেছেন: আল্লাহর কসম, দুনিয়া তো এমনিতেই তার অধিকাংশ বাসিন্দাকে টেনে নিয়েছে, অথচ তিনি এমনটা করেননি। করলে কী হতো? যা সবাই চোখের সামনে দেখছে, কথাটি আয়াতকে সেই বাস্তবতার পাশে দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back as a Mercy",
          "bn": "রহমত বলেই আটকে রাখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first question on the verse begins with what the scholars said: it speaks of the lowliness of the world and how little it weighs, and of how slight it is with Him. Al-Hasan's gloss in al-Qurtubi gives the same reason for the offer: were it not that all people would disbelieve through their inclination to the world and their leaving the Hereafter, We would have given them in this world what We described, because of the world's lowliness with Allah. Al-Qurtubi says that most commentators, Ibn Abbas, as-Suddi and others, hold this view.",
            "bn": "আয়াতের উপর কুরতুবীর প্রথম মাসআলা শুরু হয় আলেমদের কথা দিয়ে: আয়াতটি দুনিয়ার তুচ্ছতা আর তার সামান্য মূল্যের কথা বলে, বলে তাঁর কাছে দুনিয়া কত হালকা। কুরতুবীতে হাসান বসরীর ব্যাখ্যাও একই কারণ দেখায়। দুনিয়ার দিকে ঝুঁকে আর আখিরাত ছেড়ে সব মানুষ কাফির হয়ে যাবে, এ কথা না থাকলে আমি দুনিয়াতেই তাদের সেসব দিয়ে দিতাম, যার বর্ণনা দিয়েছি। কারণ আল্লাহর কাছে দুনিয়া তুচ্ছ। কুরতুবী বলেন, অধিকাংশ মুফাসসির এ মতেই আছেন, যেমন ইবন আব্বাস (রাঃ), সুদ্দী প্রমুখ।"
          },
          {
            "en": "As-Sa'di's comment on this verse, which the quran.com files place under 43:32, names what did the holding back. Allah tells, he writes, that the world is worth nothing to Him, and that were it not for His kindness and mercy to His servants, which He puts before everything, He would have widened the world for those who disbelieve, and widened it greatly. Commenting on the list as it closes in 43:35, he draws a wider lesson: Allah withholds some matters of this world from His servants, from all of them or from some, for their own good.",
            "bn": "এ আয়াতের উপর সা'দীর আলোচনা quran.com-এর ফাইলে রাখা আছে ৪৩:৩২-এর ঘরে। আটকে রাখল কোন জিনিস, সেটা তিনি নাম ধরে বলেন। তাঁর ভাষায়, আল্লাহ জানাচ্ছেন যে দুনিয়া তাঁর কাছে কিছুই না। বান্দাদের প্রতি তাঁর দয়া আর রহমত, যাকে তিনি সবকিছুর আগে রাখেন, তা না থাকলে তিনি কাফিরদের জন্য দুনিয়াকে প্রশস্ত করে দিতেন, অনেক বেশি প্রশস্ত। ৪৩:৩৫ আয়াতে তালিকা যেখানে শেষ হয়, সেখানে তিনি আরও বড় একটা শিক্ষা টানেন: আল্লাহ বান্দাদের কল্যাণের জন্যই দুনিয়ার কিছু জিনিস তাদের থেকে আটকে রাখেন, কখনো সবার থেকে, কখনো কারও কারও থেকে।"
          },
          {
            "en": "Ma'arif al-Qur'an applies this to the objection. Abundance of wealth, it says, cannot make anyone superior, and poverty cannot be taken as a sign that someone is lower in rank. The qualities that prophethood requires were found in the Prophet ﷺ in their perfection, so the demand for a rich man from the two towns was baseless. The verse does not say that silver is evil or that houses should be poor. It says that silver, offered or withheld, tells nobody where they stand with Allah.",
            "bn": "যে আপত্তি দিয়ে প্রসঙ্গটা শুরু, মাআরিফুল কুরআন সেখান থেকেই শিক্ষা টানে। অঢেল সম্পদ কাউকে শ্রেষ্ঠ বানাতে পারে না, আর দারিদ্র্যকেও কারও নিচু মর্যাদার চিহ্ন ধরা যায় না। নবুওয়তের জন্য যেসব গুণ দরকার, নবী ﷺ-এর মধ্যে তা পূর্ণমাত্রায় ছিল। তাই দুই জনপদের ধনী কাউকে চাওয়ার দাবিটা ছিল ভিত্তিহীন। আয়াত বলছে না যে রুপা খারাপ, কিংবা ঘর গরিবি হালে রাখতে হবে। বলছে, রুপা দেওয়া হোক বা আটকে রাখা হোক, আল্লাহর কাছে কার অবস্থান কোথায়, তা রুপা দিয়ে বোঝা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Saqfan or Suqufan",
          "bn": "সাকফান, নাকি সুকুফান"
        },
        "p": [
          {
            "en": "At-Tabari explains suqufan as the tops of their houses, the flat roofs, and Qatada, in his report, says the roof is the highest part of a house. Then the reading. Al-Baghawi says Ibn Kathir the reciter, Abu Ja'far and Abu Amr read saqfan, singular in form and plural in meaning, as in 16:26, the roof fell upon them from above them. The others read suqufan, a plural. At-Tabari assigns saqfan to most readers of Makkah, some of Madinah and most of Basra, and suqufan to some readers of Madinah and most of Kufa.",
            "bn": "তাবারী সুকুফান শব্দের ব্যাখ্যা করেন তাদের ঘরের উপরিভাগ, অর্থাৎ সমতল ছাদ। তাঁর বর্ণনায় কাতাদা বলেন, ছাদ হলো ঘরের সবচেয়ে উঁচু অংশ। এরপর কিরাআতের প্রশ্ন। বাগাভী জানান, কারী ইবন কাসীর, আবু জা'ফর ও আবু আমর পড়েছেন সাকফান। শব্দটি গঠনে একবচন, অর্থে বহুবচন, যেমন ১৬:২৬ আয়াতে: উপর থেকে ছাদ তাদের উপর ধসে পড়ল। বাকিরা পড়েছেন সুকুফান, বহুবচনে। তাবারীর হিসাবে সাকফান পড়েছেন মক্কার অধিকাংশ কারী, মদিনার কয়েকজন আর বসরার অধিকাংশ। সুকুফান পড়েছেন মদিনার কয়েকজন আর কুফার অধিকাংশ।"
          },
          {
            "en": "The grammarians then differ over what suqufan is the plural of. Al-Baghawi and al-Qurtubi say it is the plural of saqf, like rahn and ruhun, and record that there is no third such pair. At-Tabari explains it as the plural of saqifa or of suquf, but rejects that first view outright: Arabic, he says, has no noun of that pattern gathered into that plural, so whoever made suquf the plural of saqf missed the right way. His verdict on the readings is plain: both are well known and close in meaning, and whoever reads either is right.",
            "bn": "সুকুফান কোন শব্দের বহুবচন, তা নিয়ে ব্যাকরণবিদদের মতভেদ আছে। বাগাভী ও কুরতুবী বলেন, এটি সাকফের বহুবচন, যেমন রাহন থেকে রুহুন। তাঁরা এ কথাও লিখেছেন যে এমন জোড়া তৃতীয়টি নেই। তাবারী একে সাকীফা বা সুকূফের বহুবচন বলে ব্যাখ্যা করেন, কিন্তু প্রথম মতটি সরাসরি নাকচ করেন। তাঁর যুক্তি, আরবি ভাষায় ওই গঠনের কোনো বিশেষ্যের এমন বহুবচন হয় না। তাই যিনি সুকুফকে সাকফের বহুবচন বানিয়েছেন, তিনি সঠিক পথ হারিয়েছেন। কিরাআত নিয়ে তাঁর রায় সোজা: দুটোই সুপরিচিত, অর্থে কাছাকাছি, যে কোনোটি পড়লেই সঠিক।"
          },
          {
            "en": "Ma'arij are the means of going up. Al-Qurtubi gives the singular as mi'raj, a ladder, and adds that the Night of the Mi'raj takes its name from it; he says the gloss steps is from Ibn Abbas and is the view of the majority. At-Tabari reports Ibn Abbas twice: stairways of silver, and steps by which they climb to the upper rooms; Ibn Zayd: steps of silver; as-Suddi: the means of ascent. Then yazharun. Al-Baghawi and al-Qurtubi both cite the Arab saying zahartu ala s-sath, I got up onto the roof, and al-Qurtubi explains why: whoever climbs above something becomes visible to those looking on.",
            "bn": "মাআরিজ মানে উপরে ওঠার উপায়। কুরতুবী এর একবচন বলেন মি'রাজ, অর্থাৎ সিঁড়ি। তিনি যোগ করেন, মি'রাজের রাতের নামও এখান থেকেই। সিঁড়ির ধাপ, এ ব্যাখ্যা ইবন আব্বাস (রাঃ)-এর, আর অধিকাংশের মতও এটাই, কুরতুবী জানান। তাবারী ইবন আব্বাস (রাঃ) থেকে দুটি বর্ণনা আনেন: রুপার সিঁড়ি, আর এমন ধাপ যা বেয়ে তারা উপরের কামরায় ওঠে। ইবন যায়দ থেকে: রুপার ধাপ। সুদ্দী থেকে: ওঠার উপায়। তারপর ইয়াযহারূন। বাগাভী ও কুরতুবী দুজনেই আরবদের কথা আনেন: যাহারতু আলাস সাত্‌হ, আমি ছাদের উপর উঠলাম। কুরতুবী কারণও বলেন: কেউ কোনো কিছুর উপরে উঠলে দর্শকদের চোখে সে দৃশ্যমান হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof and Its Owner",
          "bn": "ছাদ কার মালিকানায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from li-buyutihim, for their houses. Some scholars inferred from the verse that the owner of an upper storey has no claim in the roof, because Allah assigned roofs to houses just as He assigned doors to them. Al-Qurtubi says this is the position of Malik, and quotes Ibn al-Arabi: a house is a floor, walls, a roof and a door, and whoever owns the house owns its parts. He then sets out rulings for an upper and a lower storey held by two people, and calls the Prophet's ﷺ parable of the ship, which al-Bukhari records (2493), a foundation for them.",
            "bn": "লিবুয়ূতিহিম, তাদের ঘরের জন্য, এ কথা থেকে কুরতুবী একটি বিধান বের করেন। কিছু আলেম আয়াত থেকে সিদ্ধান্ত টেনেছেন যে উপরতলার মালিকের ছাদে কোনো হক নেই। কারণ আল্লাহ দরজার মতো ছাদকেও ঘরের অংশ করেছেন। কুরতুবী বলেন, এটি ইমাম মালিকের মত। ইবনুল আরাবীর কথাও তিনি উদ্ধৃত করেন: ঘর মানে মেঝে, দেয়াল, ছাদ আর দরজা, যে ঘরের মালিক সে এর সব অংশের মালিক। এরপর তিনি দুজনের মালিকানায় থাকা উপরতলা আর নিচতলার বিধান সাজান। এর ভিত্তি হিসেবে আনেন নৌকার সেই উপমা, যা নবী ﷺ দিয়েছিলেন আর বুখারী (২৪৯৩) বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Beside the Passage",
          "bn": "প্রসঙ্গের পাশের হাদিস"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to 43:33 itself. Ma'arif al-Qur'an, on the passage 43:33 to 43:35, and Ibn Kathir, on 43:35, both bring a saying that at-Tirmidhi records (2320) from Sahl ibn Sa'd, raised to the Prophet ﷺ, about how much the world weighs with Allah. At-Tirmidhi himself grades it sahih but gharib through this route, so it is only mentioned here and nothing in this article is built on it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি ৪৩:৩৩-এর সঙ্গে সরাসরি কোনো সহীহ হাদিস জোড়েনি। মাআরিফুল কুরআন ৪৩:৩৩ থেকে ৪৩:৩৫ পর্যন্ত অংশে, আর ইবন কাসীর ৪৩:৩৫ আয়াতে একটি বাণী আনেন, যা তিরমিযী (২৩২০) সাহল ইবন সা'দ (রাঃ) থেকে নবী ﷺ-এর কথা হিসেবে বর্ণনা করেছেন। বিষয়টা আল্লাহর কাছে দুনিয়ার ওজন। তিরমিযী নিজে একে বলেছেন সহীহ, তবে এ সূত্রে গরীব। তাই এখানে শুধু উল্লেখ করা হলো, এ লেখার কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "Ibn Kathir, in his grouped commentary, places two reports from the Sahih under 43:35. Al-Bukhari (4913) records from Ibn Abbas the long account of Umar: when the Prophet ﷺ had kept away from his wives, Umar found him on a mat of palm leaves with nothing between him and it, saw its marks on his side and wept, saying that Caesar and Khosrau lived as they did while he was the Messenger of Allah. The Prophet ﷺ answered: \"Are you not content that this world should be theirs and the Hereafter ours?\"",
            "bn": "ইবন কাসীর তাঁর সম্মিলিত আলোচনায় সহীহ গ্রন্থের দুটি বর্ণনা ৪৩:৩৫ আয়াতের নিচে রাখেন। বুখারী (৪৯১৩) ইবন আব্বাস (রাঃ) থেকে উমর (রাঃ)-এর দীর্ঘ ঘটনাটি বর্ণনা করেছেন। নবী ﷺ তখন স্ত্রীদের থেকে আলাদা থাকছিলেন। উমর (রাঃ) গিয়ে দেখেন, তিনি খেজুরপাতার চাটাইয়ের উপর শুয়ে আছেন, মাঝখানে আর কিছু নেই। পাঁজরে চাটাইয়ের দাগ দেখে উমর (রাঃ) কেঁদে ফেলেন। বলেন, কায়সার আর কিসরা কত আরামে আছে, অথচ আপনি আল্লাহর রাসূল! নবী ﷺ জবাব দেন: \"তুমি কি খুশি নও যে দুনিয়া তাদের হোক আর আখিরাত আমাদের?\""
          },
          {
            "en": "The second is a general ruling, not tied by any commentator to this verse as its occasion. Al-Bukhari (5633) records from Hudhayfa that the Prophet ﷺ said: \"Do not drink from vessels of gold and silver, and do not wear silk or brocade, for they are theirs in this world and yours in the Hereafter.\" Ibn Kathir quotes a version of it on 43:35.",
            "bn": "দ্বিতীয়টি একটি সাধারণ বিধান, কোনো মুফাসসির একে এ আয়াতের শানে নুযুল বলেননি। বুখারী (৫৬৩৩) হুযায়ফা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"তোমরা সোনা ও রুপার পাত্রে পান করো না, আর রেশম ও দিবাজ পরো না। কারণ এগুলো দুনিয়ায় তাদের জন্য, আর আখিরাতে তোমাদের জন্য।\" ইবন কাসীর ৪৩:৩৫ আয়াতে এর একটি রূপ উদ্ধৃত করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Is No Verdict",
          "bn": "রিজিক কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: an offer Allah held back from those who disbelieve in the Most Merciful, given in answer to particular objectors in Makkah who measured a messenger by wealth. It licenses nothing against any living person or community. It makes no neighbour's fine house a mark of Allah's displeasure, and no one's poverty a mark of His favour or of His neglect. Nor does it condemn wealth as such: the commentators read it as a statement of how little the world weighs with Allah, not as a ban on roofs.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বলে, শুধু তা-ই বলে: দয়াময়কে অস্বীকারকারীদের জন্য আল্লাহ একটি দান আটকে রেখেছেন। কথাটি এসেছে মক্কার সেই নির্দিষ্ট আপত্তিকারীদের জবাবে, যারা রাসূলকে মাপছিল সম্পদ দিয়ে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীর সুন্দর বাড়িকে আল্লাহর অসন্তুষ্টির চিহ্ন বানায় না। কারও দারিদ্র্যকেও তাঁর অনুগ্রহ বা অবহেলার চিহ্ন বানায় না। সম্পদকেও এ আয়াত নিন্দা করে না। মুফাসসিররা একে পড়েছেন আল্লাহর কাছে দুনিয়ার সামান্য ওজনের বর্ণনা হিসেবে, ছাদ বানানোর নিষেধ হিসেবে নয়।"
          },
          {
            "en": "For the reader, the verse turns inward. Al-Hasan's question deserves keeping: the world has already swayed most of its people without silver roofs, so what would it do with them? Before envying another's house, or reading our own lack as a judgment, the verse asks each of us what we are leaning on. 43:35 names the scale itself: all of it only the enjoyment of this life, and the Hereafter with your Lord for the God-fearing. And 43:36 goes on to whoever turns dim-eyed from the remembrance of the Most Merciful.",
            "bn": "পাঠকের জন্য আয়াতটি ভেতরের দিকে ফেরে। হাসান বসরীর প্রশ্নটাই মনে রাখার মতো: রুপার ছাদ ছাড়াই দুনিয়া তার অধিকাংশ বাসিন্দাকে টেনে নিয়েছে, ছাদ থাকলে কী করত? অন্যের বাড়ি দেখে ঈর্ষা করার আগে, কিংবা নিজের অভাবকে কোনো রায় ভাবার আগে, আয়াত আমাদের প্রত্যেককে জিজ্ঞেস করে: আমরা কিসের উপর ভর দিয়ে আছি? মাপকাঠিটা ৪৩:৩৫ নিজেই বলে দেয়: এসবই দুনিয়ার জীবনের ভোগ মাত্র, আর আখিরাত আপনার রবের কাছে মুত্তাকিদের জন্য। তারপর ৪৩:৩৬ কথা বলে তার সম্পর্কে, যে দয়াময়ের জিকির থেকে চোখ ফিরিয়ে নেয়।"
          }
        ]
      }
    ]
  },
  "43:35": {
    "sections": [
      {
        "h": {
          "en": "Gold to Close the List",
          "bn": "সোনায় এসে তালিকা শেষ"
        },
        "p": [
          {
            "en": "The verse is twelve Arabic words in three clauses, and its first word completes a sentence that began two verses earlier. In 43:33 Allah says that, were it not that people would become one community, He would have given those who disbelieve in the Most Merciful roofs of silver for their houses and stairways to climb; 43:34 adds doors and couches to recline on. Then 43:35 opens with wa-zukhrufan, and zukhruf too, and the list is complete. The second clause weighs all of it; the third names what outweighs it.",
            "bn": "আয়াতটিতে আরবি শব্দ বারোটি, বাক্যাংশ তিনটি। প্রথম শব্দটি এমন এক বাক্য পূর্ণ করে, যা শুরু হয়েছিল দুই আয়াত আগে। ৪৩:৩৩ আয়াতে আল্লাহ বলেন, মানুষ সবাই একই দলে পরিণত হওয়ার আশঙ্কা না থাকলে, যারা দয়াময়কে অস্বীকার করে তাদের ঘরের জন্য তিনি রুপার ছাদ আর ওঠার সিঁড়ি বানিয়ে দিতেন। ৪৩:৩৪ তাতে যোগ করে দরজা আর হেলান দিয়ে বসার পালঙ্ক। তারপর ৪৩:৩৫ শুরু হয় ওয়া যুখরুফান দিয়ে, অর্থাৎ যুখরুফও। এতে তালিকা পূর্ণ হয়। দ্বিতীয় বাক্যাংশ পুরো তালিকাটা ওজন করে, আর তৃতীয়টি জানায় এর চেয়ে ভারী কী।"
          },
          {
            "en": "At-Tabari carries the verb across: and We would have made for them, along with that, zukhruf. Al-Baghawi supplies the same words, and al-Qurtubi gives them as one of his two explanations of why the word is in the accusative. The whole passage answers the objection quoted in 43:31, that the Qur'an should have come down to a great man of the two towns, and Ma'arif al-Qur'an calls these verses the second reply to it.",
            "bn": "তাবারী আগের আয়াতের ক্রিয়াটি এখানে টেনে আনেন: আর এর সঙ্গে তাদের জন্য যুখরুফও বানিয়ে দিতাম। বাগাভীও একই শব্দ বসান। শব্দটির শেষে যবর কেন, তার যে দুটি ব্যাখ্যা কুরতুবী দেন, এটি তার একটি। পুরো অংশটি ৪৩:৩১ আয়াতে উদ্ধৃত আপত্তির জবাব। তারা বলেছিল, কুরআন কেন দুই জনপদের কোনো বড় মানুষের উপর নাযিল হলো না? মাআরিফুল কুরআন এ আয়াতগুলোকে বলে সেই আপত্তির দ্বিতীয় জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold, Goods or Engravings",
          "bn": "সোনা, আসবাব, নাকি নকশা"
        },
        "p": [
          {
            "en": "Most of the reports make zukhruf gold. At-Tabari takes it so himself and says the people of interpretation held the same, naming Ibn 'Abbas, Qatada, as-Suddi and ad-Dahhak, each with the one word: gold. Ibn Kathir names Ibn 'Abbas, Qatada, as-Suddi and Ibn Zayd for that gloss. Al-Baghawi and al-Qurtubi both cite the parallel phrase in 17:93, a house of zukhruf, and al-Qurtubi gives 'gold' from Ibn 'Abbas and others. The Muyassar simply renders the word as gold.",
            "bn": "বেশির ভাগ বর্ণনায় যুখরুফ মানে সোনা। তাবারী নিজেও তা-ই বলেন, আর জানান যে তাফসীরকারদের মতও এমনই। তিনি নাম নেন ইবন আব্বাস (রাঃ), কাতাদা, সুদ্দী ও দাহহাকের, যাঁদের প্রত্যেকে একটিমাত্র শব্দে বলেছেন: সোনা। ইবন কাসীর এ অর্থের জন্য নাম নেন ইবন আব্বাস (রাঃ), কাতাদা, সুদ্দী ও ইবন যায়দের। বাগাভী ও কুরতুবী দুজনেই ১৭:৯৩ আয়াতের মিলে যাওয়া কথাটি আনেন: যুখরুফের ঘর। কুরতুবী 'সোনা' অর্থটি দেন ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে। মুয়াসসার শব্দটির অর্থ সরাসরি লেখে সোনা।"
          },
          {
            "en": "Ibn Zayd's name appears on both sides. In at-Tabari he reads the word wide: zukhruf is the name for the things already listed, the roofs, stairways, doors and couches, as furniture, furnishings and goods. Al-Qurtubi reports Ibn Zayd the same way, as the goods and furniture people keep in their homes. Ibn Kathir, as noted, counts him among those who said gold. The sources differ on what he said, and the difference is left as it stands.",
            "bn": "ইবন যায়দের নাম দুই পক্ষেই পাওয়া যায়। তাবারীর বর্ণনায় তিনি শব্দটিকে বড় পরিসরে নেন। তাঁর মতে আগে যা যা বলা হয়েছে, সেই ছাদ, সিঁড়ি, দরজা আর পালঙ্ক, আসবাব, বিছানাপত্র ও সামগ্রী হিসেবে এগুলোরই নাম যুখরুফ। কুরতুবীও ইবন যায়দ থেকে একই কথা আনেন: ঘরে রাখা সামগ্রী ও আসবাব। আর ইবন কাসীর, আগেই যেমন বলা হলো, তাঁকে গোনেন সোনা-অর্থের পক্ষে। তিনি আসলে কী বলেছিলেন, তা নিয়ে সূত্রগুলো আলাদা। পার্থক্যটা যেমন আছে তেমনই রাখা হলো।"
          },
          {
            "en": "Al-Hasan is reported two ways. At-Tabari has him on the phrase a house of zukhruf: gold. Al-Qurtubi gives his gloss as engravings, and adds that the root means adornment: zakhraftu d-dar, I adorned the house; tazakhrafa, he adorned himself. As-Sa'di reads the word broadly: He would have adorned their worldly life for them with every kind of adornment and given them what they desire. Why the word is in the accusative, at-Tabari and al-Qurtubi each explain two ways; that is only noted here.",
            "bn": "হাসান থেকে বর্ণনা এসেছে দুইভাবে। তাবারীতে তিনি 'যুখরুফের ঘর' কথাটির অর্থ বলেন সোনা। কুরতুবীতে তাঁর ব্যাখ্যা নকশা, অর্থাৎ খোদাই করা কারুকাজ। কুরতুবী আরও বলেন, শব্দটির মূল অর্থ সাজসজ্জা: যাখরাফতুদ দার মানে আমি ঘরটা সাজালাম, আর তাযাখরাফা মানে সে সাজগোজ করল। সা'দীও শব্দটিকে বড় পরিসরে নেন: আল্লাহ তাদের দুনিয়াকে নানা রকম সাজসজ্জায় সাজিয়ে দিতেন, আর তারা যা চায় তা-ই দিতেন। শব্দটির শেষে যবর কেন, তার দুটি করে ব্যাখ্যা তাবারী ও কুরতুবী দুজনেই দেন। এখানে শুধু তা উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamma, Heavy and Light",
          "bn": "লাম্মা পড়ার দুই ধরন"
        },
        "p": [
          {
            "en": "Wa-in kullu dhalika lamma mata'u l-hayati d-dunya. The reciters differ over the doubling of one letter. Al-Qurtubi reports that 'Asim, Hamza and Hisham from Ibn 'Amir read lamma with a doubled mim, and the rest read it light. Al-Baghawi names Hamza and 'Asim for the doubled form and explains it: in is a negative and lamma means illa, so the clause says that all of that is nothing but the enjoyment of worldly life. Read light, he says, in opens the statement and ma is an added particle: all of that is the enjoyment of worldly life, which passes away and goes.",
            "bn": "ওয়া ইন কুল্লু যালিকা লাম্মা মাতাউল হায়াতিদ দুনইয়া। এখানে কারীদের মতভেদ একটিমাত্র অক্ষরের তাশদীদ নিয়ে। কুরতুবী জানান, আসিম, হামযা এবং ইবন আমির থেকে হিশাম মীমে তাশদীদ দিয়ে লাম্মা পড়েন, বাকিরা পড়েন তাশদীদ ছাড়া, হালকা করে। বাগাভী তাশদীদওয়ালা পাঠের জন্য হামযা ও আসিমের নাম নেন এবং ব্যাখ্যা দেন: এখানে ইন মানে 'না', আর লাম্মা মানে ইল্লা, অর্থাৎ 'ছাড়া'। তখন অর্থ দাঁড়ায়: এসব দুনিয়ার জীবনের ভোগ ছাড়া আর কিছুই নয়। তাশদীদ ছাড়া পড়লে, তিনি বলেন, ইন বক্তব্যের সূচনা করে আর মা বাড়তি শব্দ। তখন অর্থ: এসবই দুনিয়ার জীবনের ভোগ, যা চলে যায়, হারিয়ে যায়।"
          },
          {
            "en": "Both readings arrive at one place. The doubled form restricts and the light form affirms, and either way everything listed in 43:33 to 43:35 is called worldly enjoyment and nothing more. At-Tabari and the Muyassar paraphrase with the restriction: and all of that is nothing but. Al-Qurtubi also reports from Abu Raja' a third vowelling, lima, with a comment on its grammar from Abu l-Fath and a comparison with readings of 2:26 and 6:154. It is noted here, and nothing in this article rests on it.",
            "bn": "দুই পাঠ শেষে একই জায়গায় পৌঁছায়। তাশদীদওয়ালা পাঠ সীমা টেনে দেয়, হালকা পাঠ জোর দিয়ে বলে। যেভাবেই পড়া হোক, ৪৩:৩৩ থেকে ৪৩:৩৫ পর্যন্ত যা কিছু গোনা হয়েছে, সবই দুনিয়ার ভোগ, এর বেশি কিছু নয়। তাবারী ও মুয়াসসার অর্থ খুলে বলেন সীমা টানা বাক্যে: এসব ভোগ ছাড়া আর কিছুই নয়। কুরতুবী আবু রাজা থেকে তৃতীয় আরেকটি উচ্চারণও আনেন, লিমা। সঙ্গে আছে আবুল ফাতহের ব্যাকরণগত মন্তব্য, আর ২:২৬ ও ৬:১৫৪ আয়াতের কিছু পাঠের সঙ্গে তুলনা। এখানে শুধু উল্লেখ করা হলো, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoyment for a Season",
          "bn": "কিছুদিনের ভোগ"
        },
        "p": [
          {
            "en": "Mata' is what is used and enjoyed. At-Tabari's paraphrase is plain: none of these things, the roofs, stairways, doors and couches of silver and the gold, is anything but an enjoyment that the people of this world enjoy in this world. The others add how long it lasts. Al-Baghawi: it passes away and goes. The Muyassar: a little enjoyment, and passing. Ibn Kathir: it belongs to the world that perishes and passes away, and is contemptible with Allah.",
            "bn": "মাতা মানে যা ব্যবহার করা হয়, ভোগ করা হয়। তাবারীর ব্যাখ্যা সোজাসাপ্টা: রুপার ছাদ, সিঁড়ি, দরজা, পালঙ্ক আর সোনা, এর কোনোটাই এমন ভোগ ছাড়া কিছু নয়, যা দুনিয়ার মানুষ দুনিয়াতেই ভোগ করে। অন্যরা যোগ করেন, এ ভোগ কতদিনের। বাগাভী বলেন, তা চলে যায়, হারিয়ে যায়। মুয়াসসার বলে, অল্প ভোগ, ক্ষণস্থায়ী ভোগ। ইবন কাসীর বলেন, এসব সেই দুনিয়ার জিনিস, যা ধ্বংস হয়, ফুরিয়ে যায়, আর আল্লাহর কাছে তুচ্ছ।"
          },
          {
            "en": "As-Sa'di's description is the sharpest. All these things, he writes, are the enjoyment of worldly life, munaghghasa, mukaddara, faniya: spoiled, clouded and perishing. The first two words describe pleasure that is troubled even while it lasts, not only pleasure that ends. He also draws a lesson from the passage: Allah withholds some things of this world from His servants for their own good. Here His mercy held Him back, lest love of the world rush them into disbelief and many sins.",
            "bn": "সবচেয়ে ধারালো বর্ণনা সা'দীর। তিনি লেখেন, এসবই দুনিয়ার জীবনের ভোগ: মুনাগ্গাসা, মুকাদ্দারা, ফানিয়া। অর্থাৎ বিস্বাদ, ঘোলাটে, ধ্বংসশীল। প্রথম দুটি শব্দ শুধু ফুরিয়ে যাওয়া সুখের কথা বলে না, বলে এমন সুখের কথা যা থাকতে থাকতেই তেতো হয়ে যায়। এ অংশ থেকে তিনি আরেকটি শিক্ষাও নেন: আল্লাহ বান্দাদের কল্যাণের জন্য দুনিয়ার কিছু জিনিস তাদের থেকে আটকে রাখেন। এখানে তাঁর রহমতই তাঁকে বিরত রেখেছে, যাতে দুনিয়ার মোহে তারা কুফরি আর অনেক গুনাহের দিকে ছুটে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid in Full Here",
          "bn": "পাওনা এখানেই মিটে যায়"
        },
        "p": [
          {
            "en": "Ibn Kathir gives a reason the disbeliever may be handed so much. Allah hastens to them, for the good deeds they do in this world, things to eat and drink, so that they arrive at the Hereafter with no good deed left with Him for which to reward them. This, he says, is what a sound hadith reports, but he neither quotes it nor names its collector.",
            "bn": "অবিশ্বাসীদের হাতে এত কিছু কেন তুলে দেওয়া হতে পারে, ইবন কাসীর তার একটা কারণ বলেন। দুনিয়াতে তারা যে ভালো কাজ করে, তার বদলে আল্লাহ এখানেই আগেভাগে তাদের খাবার-দাবার দিয়ে দেন। ফলে আখিরাতে পৌঁছে তারা দেখবে, তাঁর কাছে এমন কোনো নেকি বাকি নেই যার প্রতিদান তারা পাবে। তিনি বলেন, একটি সহীহ হাদিসে এ কথাই এসেছে, তবে হাদিসটি উদ্ধৃত করেন না, সংকলকের নামও বলেন না।"
          },
          {
            "en": "A report in Sahih Muslim makes the same point, though no commentator here names it. Muslim (2808) records it from Anas in more than one wording; the second reads: \"Anas b. Malik reported that Allah's Messenger (ﷺ) thus told him: When a non-believer does good he is made to taste Its reward in this world. And so far as the believer is concerned, Allah stores (the reward) of his virtues for the Hereafter and provides him sustenance in accordance with his obedience to Him.\" It is a general saying, not an account of why the verse came down.",
            "bn": "এখানকার কোনো তাফসীরকার নাম না নিলেও, সহীহ মুসলিমের একটি বর্ণনায় একই কথা আছে। মুসলিম (২৮০৮) আনাস ইবন মালিক (রাঃ) থেকে এটি একটির বেশি ভাষ্যে এনেছেন। দ্বিতীয় ভাষ্যে আনাস (রাঃ) জানান, আল্লাহর রাসূল ﷺ তাঁকে বলেছেন: \"কাফির যখন কোনো ভালো কাজ করে, বিনিময়ে দুনিয়াতেই তাকে তার স্বাদ দেওয়া হয়। আর মুমিনের নেকিগুলো আল্লাহ আখিরাতের জন্য জমা রাখেন, আর তাঁর আনুগত্যের বদলে দুনিয়াতেও তাকে রিযিক দেন।\" এটি একটি সাধারণ বাণী, আয়াত কেন নাযিল হলো তার বিবরণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the World Weighs",
          "bn": "দুনিয়ার ওজন কতটুকু"
        },
        "p": [
          {
            "en": "The narration most often set beside this verse, from Sahl ibn Sa'd and raised to the Prophet ﷺ, concerns how much the world weighs with Allah. Ibn Kathir says at-Tirmidhi and Ibn Majah record it and that at-Tirmidhi called it hasan sahih. Al-Qurtubi gives at-Tirmidhi's grade as hasan gharib, and the text of at-Tirmidhi consulted here (2320) reads sahih, but gharib through this route. Al-Baghawi gives it with his own chain, and Ibn Kathir cites at-Tabarani's. With the grade reported three ways, two of them gharib, it is only mentioned here.",
            "bn": "এ আয়াতের পাশে যে বর্ণনাটি সবচেয়ে বেশি রাখা হয়, তা সাহল ইবন সা'দ (রাঃ) থেকে নবী ﷺ-এর কথা হিসেবে এসেছে। বিষয়টা আল্লাহর কাছে দুনিয়ার ওজন। ইবন কাসীর বলেন, তিরমিযী ও ইবন মাজাহ এটি বর্ণনা করেছেন, আর তিরমিযী একে হাসান সহীহ বলেছেন। কুরতুবীর বর্ণনায় তিরমিযীর দেওয়া মান হাসান গরীব। আর এখানে তিরমিযীর যে পাঠ দেখা হয়েছে (২৩২০), তাতে আছে: সহীহ, তবে এ সূত্রে গরীব। বাগাভী এটি নিজের সনদে আনেন, আর ইবন কাসীর তাবারানীর সনদের কথা বলেন। মানটি তিনটি ভিন্ন রূপে এসেছে, যার দুটিতে গরীব। তাই এখানে কেবল উল্লেখ করা হলো।"
          },
          {
            "en": "Al-Baghawi brings, with his own chain through Ibn al-Mubarak, a report that at-Tirmidhi records (2321) and grades hasan: \"Al-Mustawrid bin Shaddad said: \"I was with the caravan of those who stopped with the Messenger of Allah (s.a.w) at a dead lamb. The Messenger of Allah (s.a.w) said: 'Do you think that this was insignificant to its owners when they threw it away?' They said:'Yes! It is because of its insignificance that they threw it away O Messenger of Allah!' He said: 'The world is more insignificant to Allah than this to its owners.'\"\"",
            "bn": "বাগাভী ইবনুল মুবারকের মাধ্যমে নিজের সনদে একটি বর্ণনা আনেন, যা তিরমিযী (২৩২১) বর্ণনা করে হাসান বলেছেন। মুসতাওরিদ ইবন শাদ্দাদ (রাঃ) বলেন, তিনি সেই কাফেলায় ছিলেন, যারা একটি মরা ভেড়ার ছানার পাশে রাসূলুল্লাহ ﷺ-এর সঙ্গে থেমেছিল। রাসূলুল্লাহ ﷺ বললেন: \"তোমাদের কী মনে হয়, মালিকেরা যখন এটাকে ফেলে দিল, তখন কি এটা তাদের কাছে তুচ্ছ ছিল না?\" তাঁরা বললেন: \"জি, তুচ্ছ বলেই তো ফেলে দিয়েছে, হে আল্লাহর রাসূল!\" তিনি বললেন: \"মালিকদের কাছে এটা যতটা তুচ্ছ, আল্লাহর কাছে দুনিয়া তার চেয়েও তুচ্ছ।\""
          },
          {
            "en": "Al-Qurtubi brings another, from Abu Hurayra, which at-Tirmidhi records (2324) and grades hasan sahih: \"Abu Hurairah narrated that the Messenger of Allah (s.a.w) said: \"The world is a prison for the believer and Paradise for the disbeliever.\"\" Neither report is tied to this verse as its occasion; both are general sayings that the commentators set beside it. No commentary fetched gives an occasion of revelation for the verse.",
            "bn": "কুরতুবী আরেকটি বর্ণনা আনেন আবু হুরায়রা (রাঃ) থেকে, যা তিরমিযী (২৩২৪) বর্ণনা করে হাসান সহীহ বলেছেন। রাসূলুল্লাহ ﷺ বলেছেন: \"দুনিয়া মুমিনের জন্য কারাগার, আর কাফিরের জন্য জান্নাত।\" এর কোনোটিই এ আয়াত নাযিলের উপলক্ষ হিসেবে আসেনি। দুটিই সাধারণ বাণী, তাফসীরকারেরা আয়াতের পাশে রেখেছেন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই নাযিলের কোনো উপলক্ষ বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept With Your Lord",
          "bn": "রবের কাছে জমা রাখা"
        },
        "p": [
          {
            "en": "Wa-l-akhiratu 'inda rabbika li-l-muttaqin: and the Hereafter, with your Lord, is for the God-fearing. At-Tabari reads the Hereafter here as its adornment and splendour, the zayn of the abode of the Hereafter and its baha', kept with your Lord for those who feared Allah, dreaded His punishment, strove in obeying Him and were wary of disobeying Him, for them alone and not for others of His creation. He supports the restriction with Qatada, who glosses the clause in one word: khususan, specially.",
            "bn": "ওয়াল আখিরাতু ইনদা রাব্বিকা লিল মুত্তাকীন: আর আখিরাত তোমার রবের কাছে মুত্তাকীদের জন্য। তাবারী এখানে আখিরাত বলতে বোঝেন তার সাজ আর সৌন্দর্য, আখিরাতের ঘরের যাইন আর বাহা। তা রবের কাছে রাখা আছে তাদের জন্য, যারা আল্লাহকে ভয় করেছে, তাঁর শাস্তিকে ডরিয়েছে, তাঁর আনুগত্যে চেষ্টা করেছে আর তাঁর নাফরমানি থেকে সাবধান থেকেছে। এটা কেবল তাদেরই, তাঁর সৃষ্টির অন্য কারও নয়। এ সীমার পক্ষে তিনি কাতাদার কথা আনেন, যিনি পুরো বাক্যাংশ একটিমাত্র শব্দে খুলে বলেন: খুসূসান, বিশেষভাবে।"
          },
          {
            "en": "The others agree on the restriction. Al-Baghawi: specially, meaning Paradise. Ibn Kathir: it is theirs alone, and no one else shares it with them. The Muyassar: the bliss of the Hereafter is stored with your Lord for the God-fearing and not for others. Al-Qurtubi: Paradise, for whoever was mindful and afraid. Set beside al-Qurtubi's note that zukhruf at root means adornment, at-Tabari's gloss places one adornment against another: the one the verse lists and calls passing, and the one kept with your Lord.",
            "bn": "বাকিরাও এ সীমায় একমত। বাগাভী বলেন: বিশেষভাবে, অর্থাৎ জান্নাত। ইবন কাসীর: এটা কেবল তাদের, অন্য কেউ এতে তাদের অংশীদার হবে না। মুয়াসসার: আখিরাতের নিয়ামত রবের কাছে জমা রাখা আছে মুত্তাকীদের জন্য, অন্য কারও জন্য নয়। কুরতুবী: জান্নাত, তার জন্য যে তাকওয়া অবলম্বন করেছে আর ভয় করেছে। কুরতুবী বলেছেন, যুখরুফের মূল অর্থ সাজসজ্জা। সে কথার পাশে রাখলে তাবারীর ব্যাখ্যা একটা সাজের বিপরীতে আরেকটা সাজ দাঁড় করায়। একটির তালিকা দিয়ে আয়াত তাকে ক্ষণিকের ভোগ বলেছে, অন্যটি জমা আছে রবের কাছে।"
          },
          {
            "en": "As-Sa'di phrases the clause as a comparison: the Hereafter with Allah is better for those mindful of their Lord, who carry out His commands and avoid what He forbids, because its bliss is complete in every respect. He borrows the wording that comes later in this surah, at 43:71: in it is whatever souls desire and eyes delight in, and they abide in it forever. Then he closes: how great is the difference between the two abodes.",
            "bn": "সা'দী বাক্যাংশটিকে তুলনার ভাষায় বলেন: যারা রবের আদেশ মানে আর নিষেধ থেকে দূরে থাকে, সেই মুত্তাকীদের জন্য আল্লাহর কাছে আখিরাতই উত্তম। কারণ তার নিয়ামত সব দিক থেকে পূর্ণ। এরপর তিনি এ সূরারই সামনের ৪৩:৭১ আয়াতের ভাষা ধার করেন: সেখানে আছে মন যা চায় আর চোখ যাতে তৃপ্ত হয়, আর তারা সেখানে চিরকাল থাকবে। শেষে তিনি বলেন: দুই ঘরের মধ্যে ব্যবধান কত বিশাল!"
          }
        ]
      },
      {
        "h": {
          "en": "No Rank in Riches",
          "bn": "সম্পদে মর্যাদা মাপা চলে না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an ties the passage back to the objection of 43:31. Some qualities are needed in the one chosen as a prophet, it says, but abundance of wealth cannot be the ground of that choice: wealth is so worthless in Allah's view that, but for the fear that all people would become disbelievers, He would have showered gold and silver on every disbeliever. Hence, it says, a person's wealth is no cause of superiority, and his poverty no sign that he is lower in rank. The qualities prophethood needs were found in the Prophet ﷺ in perfection.",
            "bn": "মাআরিফুল কুরআন অংশটিকে আবার ৪৩:৩১ আয়াতের আপত্তির সঙ্গে জুড়ে দেয়। তার কথা: একজনকে নবী হিসেবে বেছে নিতে কিছু গুণ অবশ্যই লাগে, কিন্তু সম্পদের প্রাচুর্য সে বাছাইয়ের ভিত্তি হতে পারে না। আল্লাহর দৃষ্টিতে ধনসম্পদ এতই মূল্যহীন যে, সব মানুষ কাফির হয়ে যাওয়ার আশঙ্কা না থাকলে তিনি সব কাফিরের উপর সোনা-রুপা ঢেলে দিতেন। তাই, মাআরিফুল কুরআন বলে, কারও সম্পদ তার শ্রেষ্ঠত্বের কারণ নয়, আর কারও দারিদ্র্য তার নিচু মর্যাদার চিহ্ন নয়। নবুওয়াতের জন্য যে গুণ দরকার, তা নবী ﷺ-এর মধ্যে ছিল পূর্ণমাত্রায়।"
          },
          {
            "en": "The verse describes what Allah would have given those who disbelieve in the Most Merciful, and how little it would weigh. It licenses nothing against any living person or community. It gives no ground for calling the wealthy of any people rejected or the poor of any people favoured, and no one may read another's faith from their house. Qatada's remark in at-Tabari, that by Allah garments worn to be noticed used to be disliked, points the lesson inward, to one's own clothes and rooms.",
            "bn": "আয়াতটি বলে, যারা দয়াময়কে অস্বীকার করে তাদের আল্লাহ কী দিতে পারতেন, আর তার দাম কত সামান্য হতো। এ আয়াত আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কোনো জাতির ধনীদের প্রত্যাখ্যাত বলার, বা কোনো জাতির গরিবদের প্রিয়পাত্র বলার কোনো ভিত্তিও এতে নেই। কারও বাড়িঘর দেখে তার ঈমান মাপার অধিকারও কারও নেই। তাবারীতে কাতাদার একটি মন্তব্য আছে: আল্লাহর কসম, লোকের নজর কাড়ার পোশাক অপছন্দ করা হতো। কথাটা শিক্ষাটাকে নিজের দিকে ফেরায়, নিজের পোশাক আর নিজের ঘরের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Eye's First Count",
          "bn": "চোখের প্রথম হিসাব"
        },
        "p": [
          {
            "en": "The verse does not describe a believer's house at all. It describes a house that was never built, for people who disbelieve, and says what it would have been worth. The commentators' words for that worth are few and plain: passing, little, contemptible, clouded, gone. Read with them, the silver and the gold become a test of the eye. When I walk into a splendid house, or scroll past someone's comforts, what do I conclude about the owner, and about myself, before I notice that I have concluded anything?",
            "bn": "এ আয়াত কোনো মুমিনের ঘরের বর্ণনা দেয় না। বর্ণনা দেয় এমন ঘরের, যা কখনো বানানো হয়নি, কাফিরদের জন্য। আর বলে দেয়, সে ঘরের দাম কত হতো। সে দামের জন্য তাফসীরকারদের শব্দগুলো অল্প আর সোজা: ক্ষণিক, সামান্য, তুচ্ছ, ঘোলাটে, বিলীন। তাঁদের সঙ্গে পড়লে রুপা আর সোনা হয়ে যায় চোখের পরীক্ষা। কোনো জমকালো বাড়িতে ঢুকে, কিংবা কারও আরাম-আয়েশের ছবি দেখতে দেখতে, মালিকের ব্যাপারে আর নিজের ব্যাপারে আমি কী ধরে নিই? আর সেটা যে ধরে নিলাম, তা টের পাওয়ার আগেই?"
          },
          {
            "en": "The last clause asks where my effort is being stored. Taqwa, as at-Tabari spells it out, is fearing Allah's punishment, striving in obedience and staying wary of disobedience. All three are done today, in ordinary rooms, with or without gold on the walls. What is kept with my Lord is kept by Him, and it is the part of the account that the verse sets against everything on the list.",
            "bn": "শেষ বাক্যাংশটা জানতে চায়, আমার পরিশ্রম কোথায় জমা হচ্ছে। তাবারী তাকওয়ার যে ব্যাখ্যা দেন, তাতে আছে আল্লাহর শাস্তিকে ভয় করা, তাঁর আনুগত্যে চেষ্টা করা আর নাফরমানি থেকে সাবধান থাকা। তিনটি কাজই আজকের, সাধারণ ঘরে বসেই করা যায়, দেয়ালে সোনা থাকুক বা না থাকুক। রবের কাছে যা জমা থাকে, তা তিনিই রাখেন। তালিকার সবকিছুর বিপরীতে আয়াত এটাকেই দাঁড় করিয়েছে।"
          }
        ]
      }
    ]
  },
  "43:36": {
    "sections": [
      {
        "h": {
          "en": "After the Silver Roofs",
          "bn": "রুপার ছাদের পরের কথা"
        },
        "p": [
          {
            "en": "The preceding verses answer a complaint about rank. The Quraysh asked why the Qur'an had not come down to a great man of the two cities, and 43:33 to 43:35 reply that silver roofs, stairways, doors, couches and gold ornament are only the enjoyment of this life, while the Hereafter with your Lord is for the God-fearing. Then the passage turns from what people own to what they look at: wa-man ya'shu 'an dhikri r-Rahman, and whoever turns dim-eyed from the remembrance of the Most Merciful.",
            "bn": "এর আগের আয়াতগুলো মর্যাদা নিয়ে এক আপত্তির জবাব দেয়। কুরাইশ জানতে চেয়েছিল, দুই জনপদের কোনো বড় মানুষের উপর কুরআন নাজিল হলো না কেন। ৪৩:৩৩ থেকে ৪৩:৩৫ আয়াত জবাব দেয়: রুপার ছাদ, সিঁড়ি, দরজা, পালঙ্ক আর সোনার সাজ, সবই দুনিয়ার জীবনের ভোগের সামগ্রী মাত্র। আর আখিরাত আপনার রবের কাছে মুত্তাকীদের জন্য। এরপর আলোচনা মানুষের মালিকানা থেকে সরে আসে তার দৃষ্টির দিকে: ওয়া মাই ইয়া'শু আন যিকরির রাহমান, আর যে দয়াময়ের জিকির থেকে ঝাপসা চোখে মুখ ফিরিয়ে নেয়।"
          },
          {
            "en": "The verse is a single conditional sentence of eleven Arabic words. Its first half names an act, ya'shu, and an object, the remembrance of ar-Rahman. Its second half answers with nuqayyid lahu shaytanan, We assign him a devil, and closes with fa-huwa lahu qarin, so he is his companion. Al-Qurtubi links it back to 43:5, where Allah asks whether He should withhold the reminder from them: We keep the reminder coming, he paraphrases, so whoever turns dim-eyed from that reminder is the one meant here.",
            "bn": "আয়াতটি আরবিতে ১১ শব্দের একটিমাত্র শর্তবাক্য। প্রথম অর্ধেকে আছে একটি কাজ, ইয়া'শু, আর তার লক্ষ্য, আর-রাহমানের জিকির। দ্বিতীয় অর্ধেক জবাব দেয়: নুকাইয়িদ লাহু শাইতানান, আমি তার জন্য এক শয়তান নিয়োজিত করি। শেষ হয় ফাহুয়া লাহু কারীন দিয়ে, ফলে সে হয় তার সঙ্গী। কুরতুবী আয়াতটিকে জুড়ে দেন সূরার শুরুর ৪৩:৫ আয়াতের সঙ্গে, যেখানে আল্লাহ জিজ্ঞেস করেন, আমি কি তোমাদের থেকে উপদেশ সরিয়ে নেব? তাঁর ব্যাখ্যায় কথাটা এই: আমি উপদেশ পাঠাতেই থাকি। তাই সেই উপদেশ থেকে যে ঝাপসা চোখে মুখ ফেরায়, এখানে তার কথাই বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gaze Without Steadiness",
          "bn": "যে দৃষ্টি স্থির থাকে না"
        },
        "p": [
          {
            "en": "At-Tabari begins with the plain sense: whoever turns away from the remembrance of Allah, so that he does not fear His power or dread His punishment. Then he gives the root. The origin of al-'ashw, he says, is looking without steadiness because of an ailment in the eye. One says 'asha, ya'shu when a man's sight has weakened and his eye has darkened, as though a film lay over it. The verb does not name blindness. It names an eye that still looks, but weakly.",
            "bn": "তাবারী শুরু করেন সরল অর্থ দিয়ে: যে আল্লাহর জিকির থেকে মুখ ফিরিয়ে নেয়, ফলে তাঁর পরাক্রমকে ভয় করে না, তাঁর শাস্তিকেও ডরায় না। তারপর তিনি ধাতুর কথা বলেন। তাঁর মতে আল-আশওয়ের মূল অর্থ চোখের কোনো রোগের কারণে অস্থির দৃষ্টিতে তাকানো। কারও দৃষ্টি দুর্বল হয়ে এলে, চোখে আঁধার নেমে এলে, যেন চোখের উপর একটা পর্দা পড়েছে, তখন বলা হয় আশা, ইয়া'শু। ক্রিয়াটি অন্ধত্বের নাম নয়। এ এমন চোখের নাম, যা এখনো তাকায়, তবে দুর্বলভাবে।"
          },
          {
            "en": "That is why at-Tabari sums up the meaning this way: whoever does not look into the proofs of Allah, by turning away from them, except with a weak look, like the look of one whose sight has dimmed. Ibn Kathir reaches the same place by another route. Ya'shu, he says, means he makes himself blind, feigns heedlessness and turns away. Al-'asha in the eye is weakness of its sight, and what is meant here is the dimness of insight, al-basira, not of the eye in the head.",
            "bn": "তাই তাবারী অর্থটা গুছিয়ে বলেন এভাবে: যে মুখ ফিরিয়ে রাখার কারণে আল্লাহর দলিল-প্রমাণের দিকে দুর্বল দৃষ্টি ছাড়া তাকায় না, যেমন তাকায় সেই লোক যার চোখ ঝাপসা হয়ে গেছে। ইবন কাসীর অন্য পথে একই জায়গায় পৌঁছান। তাঁর মতে ইয়া'শু মানে সে ইচ্ছা করে অন্ধ সাজে, গাফেল হওয়ার ভান করে আর মুখ ফিরিয়ে নেয়। চোখের আশা হলো দৃষ্টির দুর্বলতা। কিন্তু এখানে উদ্দেশ্য অন্তর্দৃষ্টির ঝাপসা ভাব, অর্থাৎ বাসীরার, মাথার চোখের নয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both report the definition of al-Khalil ibn Ahmad: the root of al-'ashw is looking with weak sight. Al-Qurtubi quotes a line of poetry for it, of one who comes ya'shu, peering through dim eyes, towards the light of a generous man's fire and finds the best of fires there. The verb, in other words, can describe someone half-seeing who still makes his way towards a light. The verse uses it with the opposite preposition, and the next section turns on that small word.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই খলীল ইবন আহমাদের সংজ্ঞা উদ্ধৃত করেন: আল-আশওয়ের মূল হলো দুর্বল দৃষ্টিতে তাকানো। কুরতুবী এর সমর্থনে একটি কবিতার পঙক্তি আনেন। কেউ ঝাপসা চোখে এক দানশীল মানুষের আগুনের আলোর দিকে এগিয়ে আসে, আর সেখানে পায় সেরা আগুন। মানে, আধো দেখা মানুষও এই ক্রিয়ায় আলোর দিকে এগোতে পারে। আয়াতে কিন্তু ক্রিয়াটি এসেছে উল্টো অব্যয়ের সঙ্গে। পরের অংশের আলোচনা সেই ছোট্ট শব্দটি নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Towards the Fire, or Away",
          "bn": "আগুনের দিকে, নাকি আগুন থেকে দূরে"
        },
        "p": [
          {
            "en": "Al-Baghawi spells out the grammar. 'Ashawtu ila n-nar is said of making for a fire, guided by its light, and 'ashawtu 'anha of turning away from it, just as 'adaltu ila someone and 'adaltu 'an him, or miltu ila and miltu 'an, mean inclined towards and turned from. Al-Qurtubi reports the same distinction from Abu l-Haytham and al-Azhari. The verse has 'an. Its man is not peering towards the light of the reminder but drifting away from it.",
            "bn": "বাগাভী ব্যাকরণটা খুলে বলেন। আগুনের আলো ধরে তার দিকে এগোলে বলা হয় আশাওতু ইলান নার, আর আগুন থেকে মুখ ফেরালে বলা হয় আশাওতু আনহা। যেমন বলা হয় আদালতু ইলা, কারও দিকে ঝুঁকলাম, আর আদালতু আন, তার থেকে সরে গেলাম। মিলতু ইলা আর মিলতু আনও তেমনি। কুরতুবীও আবুল হাইসাম ও আযহারীর সূত্রে এই পার্থক্য বর্ণনা করেন। আয়াতে আছে আন। তাই এই মানুষ উপদেশের আলোর দিকে চোখ কুঁচকে এগোচ্ছে না, বরং সেখান থেকে সরে যাচ্ছে।"
          },
          {
            "en": "The early glosses lean the same way, with differences of emphasis. At-Tabari reports from Qatada: when he turns away from the remembrance of Allah, We assign him a devil, and from as-Suddi the single word yu'rid, he turns away. Al-Qurtubi adds that this was also the view of al-Farra'. Al-Baghawi and al-Qurtubi both cite al-Qurazi: he turns his back, and al-Qurtubi notes the meaning is one. Abu 'Ubayda and al-Akhfash, as both report them, put it in terms of the eye: his sight grows dark.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলোও একই দিকে ঝোঁকে, যদিও জোর পড়ে ভিন্ন জায়গায়। তাবারী কাতাদা থেকে বর্ণনা করেন: সে যখন আল্লাহর জিকির থেকে মুখ ফেরায়, আমি তার জন্য এক শয়তান নিয়োজিত করি। সুদ্দী থেকে তিনি আনেন একটিমাত্র শব্দ, ইউ'রিদ, সে মুখ ফেরায়। কুরতুবী যোগ করেন, ফাররারও এই মত। বাগাভী ও কুরতুবী দুজনেই কুরাযীর কথা আনেন: সে পিঠ ফিরিয়ে নেয়। কুরতুবী বলেন, অর্থ একই। আবু উবাইদা ও আখফাশ, দুজনের বর্ণনামতে, কথাটা বলেন চোখের ভাষায়: তার দৃষ্টি অন্ধকার হয়ে আসে।"
          },
          {
            "en": "Not everyone accepted the gloss. Al-Qurtubi reports that an-Nahhas said 'ashawtu in the sense of turning away is not known in the language, and that al-'Utbi rejected it too, holding that the correct form for that meaning would be ta'ashaytu. Al-Qurtubi then gives his own verdict: the view is that of Abu l-Haytham and al-Azhari, and so said all the people of knowledge. The objection is recorded with its names, and so is the reply; this article leaves both standing.",
            "bn": "সবাই এই ব্যাখ্যা মেনে নেননি। কুরতুবী জানান, নাহহাসের মতে মুখ ফেরানো অর্থে আশাওতু শব্দটি ভাষায় পরিচিত নয়। উতবীও এটা প্রত্যাখ্যান করেছেন। তাঁর মতে ওই অর্থে সঠিক রূপ হবে তাআশাইতু। এরপর কুরতুবী নিজের রায় দেন: সঠিক মত আবুল হাইসাম ও আযহারীর, আর জ্ঞানীরা সবাই এ কথাই বলেছেন। আপত্তিটা নামসহ লিপিবদ্ধ আছে, জবাবটাও। এই লেখা দুটোকেই যেমন আছে তেমন রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya'sha, the Reading of Blindness",
          "bn": "ইয়া'শা: অন্ধত্বের কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that Ibn 'Abbas and 'Ikrima read wa-man ya'sha, with a fatha on the shin, meaning he becomes blind: 'ashiya, ya'sha when a man goes blind, and a man is a'sha and a woman 'ashwa' when they cannot see. The rest, he says, read ya'shu with a damma, from 'asha, ya'shu, when a man is overtaken by what overtakes the a'sha. Al-Baghawi reports the fatha reading from Ibn 'Abbas alone and glosses it the same way: he becomes blind.",
            "bn": "কুরতুবী লিখেছেন, ইবন আব্বাস (রাঃ) ও ইকরিমা পড়তেন ওয়া মাই ইয়া'শা, শীন অক্ষরে যবর দিয়ে। এর অর্থ সে অন্ধ হয়ে যায়। কেউ অন্ধ হলে বলা হয় আশিয়া, ইয়া'শা। যে দেখতে পায় না, এমন পুরুষকে বলা হয় আ'শা, নারীকে আশওয়া। তাঁর কথায়, বাকিরা পড়েছেন পেশ দিয়ে ইয়া'শু, যা এসেছে আশা, ইয়া'শু থেকে: আ'শার যা হয়, কারও তা হওয়া। বাগাভী যবরের কিরাআতটি শুধু ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আর অর্থও দেন একই: সে অন্ধ হয়ে যায়।"
          },
          {
            "en": "At-Tabari treats this as a matter of interpretation tied to reading. Some, he says, took the verse to mean whoever becomes blind, and he names Ibn Zayd, who glossed it: whoever is blind to the remembrance of the Most Merciful. Whoever interprets it that way, at-Tabari adds, must read it ya'sha with the fatha. He separates the two verbs clearly: ya'shu for sight that weakens and darkens, ya'sha for sight that has gone. His own summary, given above, follows the weaker-sight meaning.",
            "bn": "তাবারী বিষয়টা দেখেন ব্যাখ্যা আর কিরাআতের যোগসূত্র হিসেবে। তিনি বলেন, কেউ কেউ আয়াতের অর্থ করেছেন, যে অন্ধ হয়ে যায়। এদের মধ্যে তিনি ইবন যায়দের নাম নেন, যাঁর ব্যাখ্যা: যে দয়াময়ের জিকিরের ব্যাপারে অন্ধ। তাবারী যোগ করেন, যে এভাবে ব্যাখ্যা করবে, তাকে যবর দিয়ে ইয়া'শা পড়তে হবে। দুই ক্রিয়াকে তিনি স্পষ্ট আলাদা করেন। ইয়া'শু সেই দৃষ্টির জন্য, যা দুর্বল আর অন্ধকার হয়ে আসে। ইয়া'শা সেই দৃষ্টির জন্য, যা চলে গেছে। তাঁর নিজের সারকথা, যা আগে এসেছে, দুর্বল দৃষ্টির অর্থই ধরে।"
          },
          {
            "en": "Al-Qurtubi then quotes al-Jawhari on the noun al-'asha: it is the condition of the a'sha, a person who cannot see at night but sees by day. He adds that the 'ashwa' is a she-camel that cannot see what lies ahead and so strikes at everything with her forefeet, and that a man is said to have ridden the 'ashwa' when he blundered through his affair without insight. These are a lexicographer's notes, not a ruling on the verse, but they show the picture the word carried.",
            "bn": "এরপর কুরতুবী আল-আশা শব্দটি নিয়ে জাওহারীর কথা উদ্ধৃত করেন: এটা আ'শার অবস্থা, যে রাতে দেখতে পায় না, দিনে দেখে। তিনি আরও আনেন, আশওয়া হলো সেই উটনী, যে সামনে কী আছে দেখে না, ফলে সামনের পা দিয়ে সবকিছুতে আঘাত করে চলে। আর কেউ বুঝেশুনে না দেখে নিজের কাজে হাতড়ে বেড়ালে বলা হয়, সে আশওয়ার পিঠে চড়েছে। এগুলো অভিধানবিদের টীকা, আয়াতের উপর কোনো রায় নয়। তবে শব্দটি কোন ছবি বহন করত, তা এতে বোঝা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reminder Named Here",
          "bn": "এখানে কোন জিকিরের কথা"
        },
        "p": [
          {
            "en": "What is the dhikr of the Most Merciful? Several commentators name it directly. The Muyassar glosses it, and that is the Qur'an. As-Sa'di says the same and adds a reason drawn from the divine name: the Qur'an is the greatest mercy with which ar-Rahman has shown mercy to His servants, so whoever accepts it has accepted the best of gifts, and whoever turns from it and rejects it has failed and lost. Al-Baghawi reports al-Qurazi as saying the remembrance of the Most Merciful is the Qur'an.",
            "bn": "দয়াময়ের জিকির বলতে কী বোঝানো হয়েছে? কয়েকজন তাফসীরকার সরাসরি নাম বলে দেন। মুয়াসসার লেখে: আর তা হলো কুরআন। সা'দীও একই কথা বলেন, আর আল্লাহর নাম থেকেই একটা কারণ টানেন। কুরআন সেই সবচেয়ে বড় রহমত, যা দিয়ে আর-রাহমান তাঁর বান্দাদের উপর রহম করেছেন। যে তা কবুল করল, সে শ্রেষ্ঠ দান কবুল করল। আর যে তা থেকে মুখ ফিরিয়ে প্রত্যাখ্যান করল, সে ব্যর্থ হলো, ক্ষতিগ্রস্ত হলো। বাগাভী কুরাযীর কথা আনেন: দয়াময়ের জিকির হলো কুরআন।"
          },
          {
            "en": "Ma'arif al-Qur'an renders the phrase as Allah's advice and identifies it as the Holy Qur'an and wahy, revelation. Al-Qurtubi reads it through the opening of the surah, as the reminder Allah keeps sending, and describes the turning as turning from it towards the sayings and falsehoods of those who lead astray. At-Tabari and Ibn Kathir keep the wording general. At-Tabari paraphrases it as the remembrance of Allah, with fear of His power and punishment as what is lost, and Ibn Kathir does not narrow it further.",
            "bn": "মাআরিফুল কুরআন কথাটির অর্থ করে আল্লাহর উপদেশ, আর বলে, তা হলো কুরআন মাজীদ ও ওহি। কুরতুবী সূরার শুরুর আলোকে পড়েন: আল্লাহ যে উপদেশ পাঠাতেই থাকেন, এ সেই উপদেশ। তাঁর বর্ণনায় মুখ ফেরানো মানে উপদেশ ছেড়ে পথভ্রষ্টকারীদের কথাবার্তা আর বাতিল বুলির দিকে চলে যাওয়া। তাবারী ও ইবন কাসীর শব্দটাকে সাধারণ রেখে দেন। তাবারী ব্যাখ্যা করেন আল্লাহর জিকির বলে, আর হারানো জিনিসটা তাঁর মতে আল্লাহর পরাক্রম ও শাস্তির ভয়। ইবন কাসীর শব্দটিকে এর চেয়ে সংকীর্ণ করেননি।"
          },
          {
            "en": "The two approaches do not contradict each other, but they are not identical either. The first names the Qur'an as the remembrance in question; the second speaks of the remembrance of Allah without specifying its form. A reader can hold both. The surrounding verses concern people to whom the truth came and who called it magic, in 43:30, yet the wording is wide enough that the commentators who keep it general lose nothing. The name chosen is worth noticing too. He whose remembrance is turned from is ar-Rahman, the Most Merciful.",
            "bn": "দুই ধারা পরস্পরবিরোধী নয়, আবার হুবহু এক-ও নয়। এক ধারা নির্দিষ্ট করে বলে, এখানে জিকির মানে কুরআন। অন্য ধারা আল্লাহর জিকিরের কথা বলে, তার রূপ নির্দিষ্ট করে না। পাঠক দুটোই মনে রাখতে পারেন। আশপাশের আয়াতগুলো সেই লোকদের নিয়ে, যাদের কাছে সত্য এসেছিল আর তারা একে যাদু বলেছিল, ৪৩:৩০ আয়াতে যেমন আছে। আবার আয়াতের ভাষা এতটা প্রশস্ত যে যাঁরা অর্থটা সাধারণ রাখেন, তাঁদের কথাও খাপ খায়। বেছে নেওয়া নামটাও লক্ষ করার মতো। যাঁর জিকির থেকে মুখ ফেরানো হচ্ছে, তিনি আর-রাহমান, পরম দয়াময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nuqayyid as the Answer Clause",
          "bn": "শর্তের জবাবে নুকাইয়িদ"
        },
        "p": [
          {
            "en": "In the verse's grammar, nuqayyid stands where a conditional sentence puts its answer: whoever turns dim-eyed, We assign. The commentators read it as a consequence. The Muyassar says Allah makes for him a devil in this world as a recompense for his turning from the remembrance of Allah. Al-Qurtubi glosses it: We bring about a devil for him as a recompense for his disbelief. As-Sa'di opens his comment by calling it Allah's severe punishment for whoever turns away from His remembrance.",
            "bn": "আয়াতের ব্যাকরণে নুকাইয়িদ বসেছে সেই জায়গায়, যেখানে শর্তবাক্য তার জবাব রাখে: যে ঝাপসা চোখে মুখ ফেরায়, আমি নিয়োজিত করি। তাফসীরকারেরা একে পরিণতি হিসেবেই পড়েন। মুয়াসসার বলে, আল্লাহর জিকির থেকে মুখ ফেরানোর প্রতিদান হিসেবে আল্লাহ দুনিয়াতেই তার জন্য এক শয়তান ঠিক করে দেন। কুরতুবীর ব্যাখ্যা: তার কুফরের প্রতিদান হিসেবে আমি তার জন্য এক শয়তানের ব্যবস্থা করি। সা'দী তাঁর আলোচনা শুরুই করেন এ কথা দিয়ে যে, যে আল্লাহর জিকির থেকে মুখ ফেরায়, এটা তার জন্য আল্লাহর কঠিন শাস্তি।"
          },
          {
            "en": "Each gives the verb its own shade. At-Tabari: We make for him a devil who leads him astray. Al-Baghawi: We bring one about for him, join him to him, and give him power over him. As-Sa'di describes the devil as a rebellious one who keeps close to him and accompanies him, makes him promises, stirs false hopes, and drives him on to sins. Al-Qurtubi notes a variant reading, yuqayyid, with the letter ya', which he attributes to as-Sulami, Ibn Abi Ishaq, Ya'qub and others, meaning ar-Rahman assigns him a devil; al-Baghawi names Ya'qub for it.",
            "bn": "প্রত্যেকে ক্রিয়াটিকে নিজের মতো রং দেন। তাবারী: আমি তার জন্য এমন এক শয়তান ঠিক করি, যে তাকে বিপথে নেয়। বাগাভী: আমি তার জন্য এর ব্যবস্থা করি, তাকে তার সঙ্গে জুড়ে দিই, তার উপর চাপিয়ে দিই। সা'দী শয়তানটির বর্ণনা দেন এক অবাধ্য শয়তান হিসেবে, যে তার গা ঘেঁষে থাকে, সঙ্গ দেয়, প্রতিশ্রুতি দেয়, মিথ্যা আশা জাগায়, আর তাকে গুনাহের দিকে ঠেলে নিয়ে যায়। কুরতুবী একটি ভিন্ন কিরাআতের কথা বলেন, ইয়া অক্ষর দিয়ে ইউকাইয়িদ। তিনি এটি সুলামী, ইবন আবী ইসহাক, ইয়াকূব ও আরও কয়েকজনের দিকে সম্পৃক্ত করেন। অর্থ, আর-রাহমান তার জন্য শয়তান নিয়োজিত করেন। বাগাভী এ কিরাআতে ইয়াকূবের নাম নেন।"
          },
          {
            "en": "Ibn Kathir sets the verse beside others in which a turning is answered. He cites 4:115, whoever opposes the Messenger after guidance has become clear to him, We will turn him to what he has turned to, and 61:5, so when they swerved, Allah made their hearts swerve. He also cites 41:25, where the same verb appears: We assigned them companions. That verse has its own article, which takes up how the commentators weigh divine assignment against human turning; this one stays with the order the verse itself gives.",
            "bn": "ইবন কাসীর আয়াতটিকে এমন আরও আয়াতের পাশে রাখেন, যেখানে মুখ ফেরানোর জবাব আসে। তিনি উদ্ধৃত করেন ৪:১১৫: হিদায়াত স্পষ্ট হওয়ার পর যে রাসূলের বিরোধিতা করে, সে যেদিকে ফিরেছে আমি তাকে সেদিকেই ফিরিয়ে দেব। আর ৬১:৫: যখন তারা বাঁকা পথে গেল, আল্লাহ তাদের অন্তর বাঁকিয়ে দিলেন। তিনি ৪১:২৫ আয়াতও আনেন, যেখানে একই ক্রিয়া এসেছে: আমি তাদের জন্য সঙ্গী নিয়োজিত করেছিলাম। সে আয়াতের আলাদা লেখা আছে, যেখানে আল্লাহর নিয়োগ আর মানুষের মুখ ফেরানোকে তাফসীরকারেরা কীভাবে মিলিয়ে দেখেন, সেই আলোচনা এসেছে। এ লেখা থাকছে আয়াত নিজে যে ক্রম দিয়েছে, তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Here, Hereafter, or Both",
          "bn": "দুনিয়ায়, আখিরাতে, নাকি দুটোতেই"
        },
        "p": [
          {
            "en": "Fa-huwa lahu qarin: so he is his companion. Al-Baghawi: he does not leave him, makes his blindness look fair to him, and makes him imagine he is on guidance. When is he a companion? Al-Qurtubi gives three views: in this world, keeping him from the lawful and urging him to the unlawful, which he calls the meaning of Ibn 'Abbas's statement; in the Hereafter, from the moment he rises from his grave, from Sa'id al-Jurayri; and both, which al-Qushayri calls the correct view.",
            "bn": "ফাহুয়া লাহু কারীন: ফলে সে হয় তার সঙ্গী। বাগাভী বলেন, সে তাকে ছেড়ে যায় না, তার অন্ধত্বকে তার চোখে সুন্দর করে দেখায়, আর তাকে বোঝায় যে সে হিদায়াতের উপর আছে। কিন্তু এই সঙ্গ কখন? কুরতুবী তিনটি মত আনেন। এক, দুনিয়ায়: সে তাকে হালাল থেকে বিরত রাখে আর হারামে উসকে দেয়। কুরতুবী বলেন, ইবন আব্বাস (রাঃ)-এর কথার অর্থ এটাই। দুই, আখিরাতে, কবর থেকে ওঠার মুহূর্ত থেকে, সাঈদ আল-জুরাইরীর মত। তিন, দুটোতেই, আর কুশাইরীর মতে এটাই সঠিক।"
          },
          {
            "en": "At-Tabari reads the pronoun the other way round: he becomes a companion to the devil. Al-Qurtubi records both directions. Ma'arif al-Qur'an, citing al-Qurtubi, says such devils may be human or jinn, so that the worldly punishment is falling into bad company. It quotes Bayan ul-Qur'an that this devil is in addition to the devil attached to every person, since that devil leaves at certain times, whereas this devil stays all the time.",
            "bn": "তাবারী সর্বনামটা উল্টো দিক থেকে পড়েন: মানুষটিই হয়ে যায় শয়তানের সঙ্গী। কুরতুবী দুই দিকই উল্লেখ করেন। মাআরিফুল কুরআন কুরতুবীর বরাতে বলে, এমন শয়তান মানুষও হতে পারে, জিনও হতে পারে। তাই দুনিয়ার শাস্তিটা হলো খারাপ সঙ্গে পড়ে যাওয়া। বয়ানুল কুরআন থেকে সে আরও উদ্ধৃত করে: প্রত্যেক মানুষের সঙ্গে যে শয়তান লেগে থাকে, এটা তার অতিরিক্ত। কারণ সেটা কোনো কোনো সময় সরে যায়, আর এটা সারাক্ষণ থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure of a Wrong Road",
          "bn": "ভুল পথে নিশ্চিন্ত"
        },
        "p": [
          {
            "en": "The next verse shows where the companionship leads: they turn them from the way, and they think they are guided. As-Sa'di asks whether such a person has an excuse, since he believed he was guided. None, he answers, for those whose ignorance springs from turning away from the remembrance of Allah while able to be guided; the sin is theirs. In 43:38, Ibn Kathir says, he complains of his companion and wishes between them the distance of the two easts.",
            "bn": "পরের আয়াত দেখায়, এই সঙ্গ কোথায় নিয়ে যায়: তারা তাদের পথ থেকে ফিরিয়ে রাখে, অথচ তারা ভাবে তারা হিদায়াতপ্রাপ্ত। সা'দী প্রশ্ন তোলেন, নিজেকে হিদায়াতপ্রাপ্ত ভেবেছিল বলে কি সে মাফ পাবে? জবাব দেন, না। যাদের অজ্ঞতার উৎস হিদায়াতের সামর্থ্য থাকা সত্ত্বেও আল্লাহর জিকির থেকে মুখ ফেরানো, তাদের কোনো অজুহাত নেই, গুনাহ তাদেরই। ইবন কাসীর বলেন, ৪৩:৩৮ আয়াতে সে তার সঙ্গীর বিরুদ্ধে অভিযোগ করবে, আর কামনা করবে, দুজনের মাঝে যদি দুই পূর্বের দূরত্ব থাকত!"
          },
          {
            "en": "None of this names anyone. The verse describes a person by what he does, and licenses nothing against any living person or community; no reader may point at another and call him the dim-eyed one or his companion a devil. Its use is inward. At-Tabari's word fits the verse well: a look without steadiness. No commentary consulted here attaches a sound hadith to this verse, so this article cites none.",
            "bn": "এর কোনোটাই কারও নাম ধরে বলা নয়। আয়াতটি একজন মানুষকে তার কাজ দিয়ে বর্ণনা করে। কোনো জীবিত ব্যক্তি বা গোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। কোনো পাঠক অন্যের দিকে আঙুল তুলে বলতে পারেন না, এ-ই সেই ঝাপসা চোখের লোক, বা তার সঙ্গী শয়তান। আয়াতটির কাজ ভেতরের দিকে। তাবারীর শব্দটি আয়াতের সঙ্গে খুব মানায়: অস্থির দৃষ্টি। সংগৃহীত তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, তাই এ লেখাতেও কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      }
    ]
  },
  "43:37": {
    "sections": [
      {
        "h": {
          "en": "What the Companion Does",
          "bn": "সঙ্গীটি আসলে কী করে"
        },
        "p": [
          {
            "en": "The preceding verse ends on a companion: whoever turns dim-eyed from the remembrance of the Most Merciful, We assign him a devil, and he is his companion. That verse has its own article. This article takes the next step and says what the companion does. Wa-innahum la-yasuddunahum 'ani s-sabil, wa-yahsabuna annahum muhtadun: and they turn them from the way, while they think that they are guided. Seven Arabic words, two clauses, and the second clause carries the sting.",
            "bn": "আগের আয়াত থেমেছে এক সঙ্গীর কথায়: যে দয়াময়ের স্মরণ থেকে চোখ ফিরিয়ে নেয়, আমি তার জন্য এক শয়তান নিয়োজিত করি, আর সে হয় তার সঙ্গী। সে আয়াতের আলাদা প্রবন্ধ আছে। এ আয়াত পরের ধাপে যায়, জানায় সেই সঙ্গী কী করে। ওয়া ইন্নাহুম লাইয়াসুদ্দূনাহুম আনিস সাবীল, ওয়া ইয়াহসাবূনা আন্নাহুম মুহতাদূন: তারা তাদেরকে পথ থেকে ফিরিয়ে রাখে, অথচ তারা মনে করে যে তারা হিদায়াতের উপর আছে। আরবিতে সাতটি শব্দ, দুটি বাক্যাংশ। আসল আঘাতটা লুকিয়ে আছে দ্বিতীয়টিতে।"
          },
          {
            "en": "The sentence opens with two markers of emphasis, inna and the la- fixed to the verb, so the turning is stated as a certainty. The second clause is joined by a plain wa-, which the translations render as while. The two halves belong together: the turning is happening, and the person being turned does not know it. The next verse, 43:38, shows where that ends, with a wish for the distance of the two easts between him and his companion. This article stays with the middle step.",
            "bn": "বাক্যের শুরুতে জোর দেওয়ার দুটি চিহ্ন: ইন্না, আর ক্রিয়ার গায়ে লাগানো লা-। ফলে ফিরিয়ে রাখার কথাটা এসেছে নিশ্চিত সত্য হিসেবে। দ্বিতীয় অংশ জুড়েছে সাধারণ ওয়া দিয়ে, অনুবাদে যা দাঁড়ায় ‘অথচ’। দুই অংশ একসাথেই অর্থ দেয়। ফিরিয়ে রাখা চলছে, আর যাকে ফেরানো হচ্ছে সে টেরই পাচ্ছে না। পরের আয়াত ৪৩:৩৮ দেখায় এর শেষ কোথায়: সে চাইবে তার আর সঙ্গীর মাঝে দুই পূর্বের দূরত্ব থাকুক। এ প্রবন্ধ থাকবে মাঝের ধাপটিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From He to They",
          "bn": "একবচন থেকে বহুবচনে"
        },
        "p": [
          {
            "en": "A reader coming straight from 43:36 meets a small puzzle. There the one who turns away is singular, man ya'shu, whoever turns dim-eyed, and the devil is singular too, shaytanan, a devil. Here everything is plural: innahum, they, the suffix -hum, them, and yahsabuna, they think. The commentators notice the shift and explain it. They agree that the plural is about meaning rather than wording, but they do not all place the plurality in the same word.",
            "bn": "৪৩:৩৬ পড়ে সরাসরি এখানে এলে পাঠক একটা ছোট ধাঁধায় পড়েন। সেখানে যে মুখ ফিরিয়ে নেয় সে একবচন: মান ইয়াশু, যে চোখ ফিরিয়ে নেয়। শয়তানও একবচন: শাইতানান, এক শয়তান। এখানে সবকিছু বহুবচন। ইন্নাহুম মানে তারা, শেষে জোড়া -হুম মানে তাদেরকে, আর ইয়াহসাবূনা মানে তারা মনে করে। তাফসীরকারেরা এই বদল খেয়াল করেছেন এবং ব্যাখ্যাও দিয়েছেন। সবাই একমত যে বহুবচনটা অর্থের দিক থেকে, শব্দের দিক থেকে নয়। তবে বহুত্বটা কোন শব্দে, তা নিয়ে সবাই এক জায়গায় দাঁড়াননি।"
          },
          {
            "en": "Al-Qurtubi says the plural is used because man, whoever, in the words wa-man ya'shu carries a plural meaning. Al-Baghawi frames it a little more widely: the pronoun is gathered into the plural because the statement whoever turns dim-eyed from the remembrance of the Most Merciful, We assign him a devil, runs on a plural sense, even though its wording is singular. On either account the whoever of 43:36 was never one particular man. It stands for anyone at all who turns away.",
            "bn": "কুরতুবী বলেন, বহুবচন এসেছে কারণ ওয়া মান ইয়াশু কথাটির মান, অর্থাৎ ‘যে’, অর্থের দিক থেকে বহুবচন বহন করে। বাগাভী কথাটা একটু বড় পরিসরে বলেন। তাঁর মতে সর্বনামকে বহুবচনে আনা হয়েছে, কারণ ‘যে দয়াময়ের স্মরণ থেকে চোখ ফিরিয়ে নেয়, আমি তার জন্য এক শয়তান নিয়োজিত করি’ পুরো বাক্যটাই বহুবচনের অর্থে চলে, যদিও শব্দগুলো একবচনের। দুই ব্যাখ্যাতেই ৪৩:৩৬-এর ‘যে’ কোনো নির্দিষ্ট একজন মানুষ নয়। যে-ই মুখ ফিরিয়ে নেয়, সে-ই এর আওতায়।"
          },
          {
            "en": "At-Tabari puts the plurality on the other side of the pair. The verse, he notes, speaks of them in the form used for many after it had mentioned one, nuqayyid lahu shaytanan, and he explains why: the devil, even if the word is singular, is plural in meaning. So for al-Qurtubi the many are the people who turn away, and for at-Tabari the many are the devils. Both readings make the verse describe a pattern rather than a single case, and this article leaves the difference where they left it.",
            "bn": "তাবারী বহুত্বটা রাখেন জোড়ার অন্য পাশে। তিনি লক্ষ করেন, আয়াত আগে একজনের কথা বলেছিল, নুকাইয়িদ লাহু শাইতানান, তারপর তাদের কথা বলেছে বহুর রূপে। কারণ হিসেবে বলেন, শয়তান শব্দটা একবচন হলেও অর্থে বহুবচন। তাহলে কুরতুবীর কাছে ‘অনেক’ হলো মুখ ফিরিয়ে নেওয়া মানুষেরা, আর তাবারীর কাছে ‘অনেক’ হলো শয়তানেরা। দুই পাঠেই আয়াত একটা ধারা বর্ণনা করে, একটিমাত্র ঘটনা নয়। এ প্রবন্ধ মতভেদটা যেখানে ছিল সেখানেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Barred From Which Way",
          "bn": "কোন পথ থেকে বাধা"
        },
        "p": [
          {
            "en": "'Ani s-sabil: from the way. The verse leaves the way unnamed, and the commentators supply it from the passage. Al-Qurtubi: the devils bar them from the way of guidance, sabil al-huda. At-Tabari and the Muyassar: from the way of truth, sabil al-haqq. Al-Baghawi glosses the verb itself, la-yasuddunahum as la-yamna'unahum, they hold them back, and names the object as guidance. The wording differs a little; the sense does not. Each fills the bare word the way with what the surah has been arguing about.",
            "bn": "আনিস সাবীল: পথ থেকে। কোন পথ, আয়াত তা বলেনি। তাফসীরকারেরা প্রসঙ্গ থেকে তা পূরণ করেছেন। কুরতুবী: শয়তানেরা তাদের হিদায়াতের পথ, সাবীলুল হুদা, থেকে বাধা দেয়। তাবারী ও মুয়াসসার: সত্যের পথ, সাবীলুল হক, থেকে। বাগাভী ক্রিয়াটিরই ব্যাখ্যা দেন। তাঁর মতে লাইয়াসুদ্দূনাহুম মানে লাইয়ামনাঊনাহুম, তারা তাদের আটকে রাখে, আর যা থেকে আটকায় তা হিদায়াত। শব্দে সামান্য ফারাক, অর্থে নয়। সূরা যে বিষয় নিয়ে কথা বলছিল, প্রত্যেকে সেটা দিয়েই ‘পথ’ শব্দটি ভরেছেন।"
          },
          {
            "en": "Ibn Kathir's short Arabic comment adds a turn of phrase worth slowing down for. The one who feigned heedlessness of guidance, he says, is assigned devils who lead him astray, yudilluhu, and guide him, yahdihi, to the path of Hell. The verb of guidance is kept; only its destination changes. The Qur'an uses the same pairing in 37:23, fahduhum ila sirati l-jahim, guide them to the path of Hellfire. In this verse, being led is not the problem. Where one is led is the problem.",
            "bn": "ইবন কাসীরের ছোট আরবি মন্তব্যে একটা শব্দপ্রয়োগ আছে, যেখানে একটু থামা দরকার। তিনি বলেন, যে হিদায়াত থেকে জেনেশুনে গাফেল সাজে, তার জন্য এমন শয়তান নিয়োজিত হয় যে তাকে পথভ্রষ্ট করে, ইউদিল্লুহু, আর তাকে পথ দেখায়, ইয়াহদীহি, জাহান্নামের পথে। পথ দেখানোর ক্রিয়াটাই রয়ে গেছে, বদলেছে শুধু গন্তব্য। কুরআন ৩৭:২৩ আয়াতেও একই জোড় ব্যবহার করেছে: ফাহদূহুম ইলা সিরাতিল জাহীম, তাদের জাহান্নামের পথ দেখাও। এ আয়াতে সমস্যা পথ দেখানো নিয়ে নয়। সমস্যা হলো কোথায় নিয়ে যাওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Lovely, Made Heavy",
          "bn": "ভুলকে সুন্দর, ঈমানকে ভারী"
        },
        "p": [
          {
            "en": "How does a devil turn someone from a road he could have seen? Not by force, in the commentators' telling. At-Tabari explains the barring in two moves: they make misguidance look fair to them, yuzayyinuna lahum ad-dalala, and they make faith in Allah and acting in obedience to Him hateful to them. The Muyassar repeats both halves almost word for word. The blocking works on taste before it works on footsteps. What is wrong is made to feel lovely, and what is right is made to feel like a burden.",
            "bn": "যে পথ মানুষ দেখতে পেত, শয়তান তাকে সেখান থেকে ফেরায় কীভাবে? তাফসীরকারদের বর্ণনায় জোর খাটিয়ে নয়। তাবারী বাধা দেওয়ার ব্যাখ্যা দেন দুই ধাপে। তারা গোমরাহিকে তাদের চোখে সুন্দর করে দেখায়, ইউযাইয়িনূনা লাহুমুদ দালালা। আর আল্লাহর প্রতি ঈমান এবং তাঁর আনুগত্যের আমলকে তাদের কাছে অপছন্দের করে তোলে। মুয়াসসার প্রায় হুবহু এই দুটি কথাই বলে। অর্থাৎ বাধাটা পায়ের আগে কাজ করে রুচির উপর। ভুলকে লাগে মনোরম, আর ঠিককে লাগে বোঝা।"
          },
          {
            "en": "Ibn Kathir, in his comment on the passage, sets 41:25 beside it, where Allah says of other people that He assigned them companions who made attractive to them what was before them and what was behind them. Ma'arif al-Qur'an, relaying al-Qurtubi on 43:36 to 43:38, sums up the result in one line: such a person commits vices but thinks that he is doing very well. In neither account does the person feel himself being moved. He walks the wrong road content, and the contentment is part of what the companion supplies.",
            "bn": "ইবন কাসীর এই অংশের আলোচনায় পাশে রাখেন ৪১:২৫, যেখানে আল্লাহ অন্য এক দলের কথা বলেন: তিনি তাদের জন্য এমন সঙ্গী জুটিয়ে দিয়েছিলেন, যারা তাদের সামনের ও পেছনের সবকিছু তাদের চোখে আকর্ষণীয় করে তুলেছিল। মাআরিফুল কুরআন ৪৩:৩৬ থেকে ৪৩:৩৮ আয়াতের আলোচনায় কুরতুবীর বরাতে ফলাফলটা একটি বাক্যে বলে: এমন লোক গুনাহ করে, অথচ ভাবে খুব ভালো কাজ করছে। কোনো বর্ণনাতেই মানুষটি টের পায় না যে তাকে সরানো হচ্ছে। সে ভুল পথে হাঁটে নিশ্চিন্ত মনে। আর এই নিশ্চিন্ত ভাবটাও সঙ্গীরই জোগান।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure of Themselves, or of Them",
          "bn": "নিজের উপর ভরসা, না পথপ্রদর্শকের উপর"
        },
        "p": [
          {
            "en": "Wa-yahsabuna annahum muhtadun: and they think that they are guided. Two plurals now stand side by side, the devils and the people they turn, so the commentators must decide who does the thinking and about whom. Most read it as follows. Al-Baghawi: the disbelievers among the children of Adam think that they are on guidance. At-Tabari: those who associate partners with Allah think, because the devils have made their misguidance look fair to them, that they are on the truth and on what is right.",
            "bn": "ওয়া ইয়াহসাবূনা আন্নাহুম মুহতাদূন: আর তারা মনে করে যে তারা হিদায়াতের উপর আছে। এখানে দুটি বহুবচন পাশাপাশি দাঁড়িয়ে: শয়তানেরা, আর যাদের তারা ফেরায়। তাই তাফসীরকারদের ঠিক করতে হয়, কে মনে করে আর কার সম্পর্কে। বেশিরভাগ একভাবে পড়েছেন। বাগাভী বলেন, আদম সন্তানদের মধ্যে যারা কাফির, তারা ভাবে তারা হিদায়াতের উপর। তাবারী বলেন, যারা আল্লাহর সাথে শরীক করে, শয়তানেরা তাদের গোমরাহিকে সুন্দর করে দেখিয়েছে বলে তারা ভাবে, তারা সত্য ও সঠিকের উপর আছে।"
          },
          {
            "en": "Al-Qurtubi gives that reading first: the disbelievers think that they themselves are guided. Then he adds a second, introduced with qila, it is said: the disbelievers think that the devils are guided, and so they obey them. On the first reading the false confidence is about oneself. On the second it is about one's guides. The follower trusts the companion because the companion seems to know the road, and the obedience grows out of that trust. Al-Qurtubi records both and does not settle between them.",
            "bn": "কুরতুবী প্রথমে এই পাঠটিই দেন: কাফিররা ভাবে তারা নিজেরা হিদায়াতপ্রাপ্ত। তারপর ‘কীলা’, অর্থাৎ ‘বলা হয়েছে’ বলে দ্বিতীয় একটি পাঠ আনেন। সেখানে কাফিররা ভাবে শয়তানেরাই হিদায়াতের উপর, তাই তারা তাদের কথা মানে। প্রথম পাঠে ভুল আস্থাটা নিজের সম্পর্কে। দ্বিতীয় পাঠে তা পথপ্রদর্শকের সম্পর্কে। অনুসারী সঙ্গীর উপর ভরসা রাখে, কারণ সঙ্গীকে মনে হয় পথ চেনে। আর সেই ভরসা থেকেই জন্মায় আনুগত্য। কুরতুবী দুটিই উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "The two readings also meet. Whether a man thinks he himself is rightly guided or thinks his guide is, he has stopped checking. The Muyassar ties the thought to its cause in the same way as at-Tabari: those who turn away think they are on truth and guidance because of the devils making what they are on look good to them. The confidence in the verse does not arise on its own. It is produced, and it is produced by the same companion who is doing the turning.",
            "bn": "দুই পাঠ এক জায়গায় এসে মেলেও। কেউ নিজেকে সঠিক পথে ভাবুক বা নিজের পথপ্রদর্শককে, দুই অবস্থাতেই সে যাচাই করা ছেড়ে দিয়েছে। মুয়াসসার তাবারীর মতোই এই ভাবনাকে তার কারণের সাথে বেঁধে দেয়। যারা মুখ ফিরিয়ে নেয়, তারা নিজেদের সত্য ও হিদায়াতের উপর ভাবে, কারণ শয়তানেরা তাদের অবস্থাকে তাদের চোখে ভালো করে দেখিয়েছে। আয়াতের এই আস্থা আপনা থেকে জন্মায় না। একে তৈরি করা হয়। আর তৈরি করে সেই সঙ্গীই, যে পথ থেকে ফেরাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Supposing Is Not Seeing",
          "bn": "ধারণা আর দৃষ্টি এক নয়"
        },
        "p": [
          {
            "en": "The verb is hasiba, and at-Tabari glosses it with zanna, to suppose. Then he adds a sentence that changes how the whole clause reads. Allah, he says, is telling us about them that in the shirk they are on, they stand upon doubt and without insight, 'ala shakk wa-'ala ghayri basira. Their certainty is a supposing. From the inside it feels like knowledge, but the verse names it with hasiba, which at-Tabari renders as supposing, and he reads the state beneath it as doubt.",
            "bn": "ক্রিয়াটি হাসিবা। তাবারী এর ব্যাখ্যা করেন যান্না দিয়ে, অর্থাৎ ধারণা করা। তারপর তিনি এমন একটি বাক্য যোগ করেন, যাতে পুরো অংশটার পাঠই বদলে যায়। তিনি বলেন, আল্লাহ তাদের সম্পর্কে জানাচ্ছেন যে তারা যে শিরকের উপর আছে, তাতে তারা আছে সন্দেহের উপর, অন্তর্দৃষ্টি ছাড়া: আলা শাক্কিন ওয়া আলা গাইরি বাসীরা। তাদের নিশ্চয়তা আসলে একটা ধারণা। ভেতর থেকে একে জ্ঞানের মতো লাগে। কিন্তু আয়াত একে বলেছে হাসিবা, তাবারী যার অর্থ করেছেন ধারণা, আর এর নিচের অবস্থাটাকে তিনি পড়েছেন সন্দেহ হিসেবে।"
          },
          {
            "en": "Ibn Kathir describes the person meant here as the man who feigned heedlessness of guidance, taghafala 'ani l-huda, and his English abridgement speaks of someone who wilfully ignores and turns away. Set beside at-Tabari's sentence, the picture is uncomfortable. A person can look away from the reminder by choice and later feel guided, the moment of looking away long out of mind. Whether such a person still bears the blame is taken up in the article on 43:36. This verse simply shows the feeling at work.",
            "bn": "ইবন কাসীর এখানে যার কথা বলা হচ্ছে তাকে বর্ণনা করেন এমন মানুষ হিসেবে, যে হিদায়াত থেকে গাফেল সেজেছে: তাগাফালা আনিল হুদা। তাঁর তাফসীরের ইংরেজি সংক্ষেপে আছে, সে জেনেশুনে উপেক্ষা করে আর মুখ ফিরিয়ে নেয়। তাবারীর বাক্যের পাশে রাখলে ছবিটা অস্বস্তিকর হয়ে ওঠে। মানুষ ইচ্ছে করে উপদেশ থেকে চোখ সরাতে পারে, তারপর একসময় নিজেকে হিদায়াতপ্রাপ্ত মনে করতে পারে, চোখ সরানোর মুহূর্তটা তখন আর মনেই নেই। এমন মানুষের দায় থাকে কি না, সে আলোচনা আছে ৪৩:৩৬ আয়াতের প্রবন্ধে। এ আয়াত শুধু দেখায় অনুভূতিটা কীভাবে কাজ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Clause in Al-A'raf",
          "bn": "সূরা আরাফে একই বাক্যাংশ"
        },
        "p": [
          {
            "en": "The closing words of this verse occur, word for word, at the end of 7:30: wa-yahsabuna annahum muhtadun. There Allah says that one group He guided and another deserved error, because they had taken the devils as allies instead of Allah, while they thought that they were guided. The two verses look at the same bond from two sides. In 43:37 the devils bar the way. In 7:30 people choose the devils as allies. From either side, the people end in the same confidence.",
            "bn": "এ আয়াতের শেষ শব্দগুলো হুবহু এসেছে ৭:৩০ আয়াতের শেষে: ওয়া ইয়াহসাবূনা আন্নাহুম মুহতাদূন। সেখানে আল্লাহ বলেন, একদলকে তিনি হিদায়াত দিয়েছেন, আর অন্য দলের উপর গোমরাহি সাব্যস্ত হয়েছে। কারণ তারা আল্লাহকে বাদ দিয়ে শয়তানদের অভিভাবক বানিয়েছিল, আর ভাবছিল তারা হিদায়াতের উপর আছে। দুই আয়াত একই সম্পর্ককে দেখে দুই দিক থেকে। ৪৩:৩৭-এ শয়তানেরা পথ আটকায়। ৭:৩০-এ মানুষ নিজেই শয়তানদের অভিভাবক বানায়। যেদিক থেকেই দেখা হোক, মানুষগুলো শেষে পৌঁছায় একই আস্থায়।"
          },
          {
            "en": "18:103 and 18:104 take the picture beyond devils. Say: shall We tell you who are the greatest losers in their deeds? Those whose effort is lost in the life of this world while they think, yahsabuna again, that they are doing good work. The verb is the same; what is supposed is no longer guidance but excellence. The tafsir text fetched for this verse does not cite either passage. They are set here because the Qur'an's own wording links them, and the reader can weigh the link for himself.",
            "bn": "১৮:১০৩ ও ১৮:১০৪ ছবিটাকে শয়তানের বাইরেও নিয়ে যায়। বলো, আমি কি তোমাদের জানাব, আমলের দিক থেকে সবচেয়ে ক্ষতিগ্রস্ত কারা? তারা, দুনিয়ার জীবনে যাদের চেষ্টা বৃথা গেছে, অথচ তারা মনে করে, আবারও সেই ইয়াহসাবূনা, যে তারা ভালো কাজই করছে। ক্রিয়া একই। শুধু ধারণার বিষয়টা বদলেছে: এখানে হিদায়াত নয়, উৎকৃষ্ট কাজ। এ আয়াতের জন্য যে তাফসীর পড়া হয়েছে, তাতে এ দুটির কোনোটিরই উল্লেখ নেই। এগুলো এখানে রাখা হলো, কারণ কুরআনের নিজের শব্দই এদের জুড়ে দেয়। যোগসূত্রটা পাঠক নিজেই বিচার করে দেখতে পারেন।"
          },
          {
            "en": "As-Sa'di, on the verse that follows, points instead to 25:27 to 25:29, where the wrongdoer bites his hands and wishes he had never taken a certain someone as a friend, who led him astray from the reminder after it had come to him. None of the commentaries consulted here, at-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir, as-Sa'di, the Muyassar and Ma'arif al-Qur'an, attaches a hadith to this verse or reports a cause of revelation for it, so this article cites neither.",
            "bn": "সা'দী পরের আয়াতের আলোচনায় বরং ইঙ্গিত করেন ২৫:২৭ থেকে ২৫:২৯ আয়াতের দিকে। সেখানে জালিম নিজের হাত কামড়ায় আর আফসোস করে, হায়, অমুককে যদি বন্ধু না বানাতাম! উপদেশ তার কাছে আসার পরও সে-ই তাকে তা থেকে বিভ্রান্ত করেছিল। এখানে যেসব তাফসীর দেখা হয়েছে, অর্থাৎ তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর, সা'দী, মুয়াসসার ও মাআরিফুল কুরআন, তার কোনোটিই এ আয়াতের সাথে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও বর্ণনা করেনি। তাই এ প্রবন্ধে দুটির কোনোটিই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Checked Against What",
          "bn": "কিসের সাথে মিলিয়ে দেখব"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: people who turned from the reminder, a companion who bars them, and a confidence that does not match their road. The commentators name those meant as the disbelievers and those who associate partners with Allah. The verse licenses nothing against any living person or community. No reader may point at a neighbour, a rival or a group and declare them the deceived of 43:37, or their teachers devils. That judgement is not handed to the reader, here or anywhere in the passage.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, ঠিক সেটুকুই করে: কিছু মানুষ উপদেশ থেকে মুখ ফিরিয়েছে, এক সঙ্গী তাদের পথ আটকায়, আর তাদের আস্থার সাথে তাদের পথের মিল নেই। তাফসীরকারেরা এদের চিহ্নিত করেছেন কাফির ও মুশরিক হিসেবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো পাঠক প্রতিবেশী, প্রতিপক্ষ বা কোনো দলের দিকে আঙুল তুলে বলতে পারেন না যে এরাই ৪৩:৩৭-এর প্রতারিত লোক, কিংবা এদের শিক্ষকেরা শয়তান। এই রায় পাঠকের হাতে দেওয়া হয়নি, এখানেও না, গোটা অংশের কোথাও না।"
          },
          {
            "en": "The verse's use is inward, and it is a hard use, because the feeling it describes is the very feeling that passes for safety. If thinking oneself guided were proof, the people in this verse would be guided. So the question cannot be how sure I feel. It has to be what I am checking against. The passage itself points to the answer: the trouble began with turning dim-eyed from the remembrance of the Most Merciful, and Ma'arif al-Qur'an identifies that remembrance as the Qur'an and revelation.",
            "bn": "আয়াতের কাজ ভেতরের দিকে, আর কাজটা কঠিন। কারণ যে অনুভূতির কথা এখানে, সেটাই সবচেয়ে বেশি নিরাপদ মনে হয়। নিজেকে হিদায়াতপ্রাপ্ত ভাবাই যদি প্রমাণ হতো, তবে এ আয়াতের মানুষগুলোও হিদায়াতপ্রাপ্ত হতো। তাই প্রশ্নটা হতে পারে না, আমি কতটা নিশ্চিত। প্রশ্ন হলো, আমি কিসের সাথে মিলিয়ে দেখছি। উত্তরের দিকে আয়াতের প্রসঙ্গই ইঙ্গিত করে। গোলমালের শুরু দয়াময়ের স্মরণ থেকে চোখ ফিরিয়ে নেওয়ায়। আর মাআরিফুল কুরআন সেই স্মরণকে চিহ্নিত করেছে কুরআন ও ওহী হিসেবে।"
          },
          {
            "en": "At-Tabari's two phrases give a test anyone can put to himself. Is what I hold held with insight, basira, or only supposed? And has obedience begun to feel heavy while its opposite feels light, the very pairing he says the devils work by? Neither question is answered by a feeling of being in the right. Both are answered by returning to the reminder and letting it speak against me as readily as for me. A reader who uses the verse that way has kept it where it belongs.",
            "bn": "তাবারীর দুটি কথা থেকে এমন পরীক্ষা পাওয়া যায়, যা যে কেউ নিজের উপর চালাতে পারে। আমি যা আঁকড়ে আছি, তা কি অন্তর্দৃষ্টি, বাসীরা, দিয়ে ধরা, নাকি শুধু ধারণা? আর আনুগত্য কি ভারী লাগতে শুরু করেছে, আর তার উল্টোটা হালকা? তাবারী তো বলেন, শয়তানেরা ঠিক এই জোড় দিয়েই কাজ করে। নিজেকে সঠিক মনে হওয়া দিয়ে এ দুই প্রশ্নের উত্তর মেলে না। উত্তর মেলে উপদেশের কাছে ফিরে গিয়ে, তাকে আমার পক্ষে যতটা, বিপক্ষেও ততটা বলতে দিয়ে। যে পাঠক আয়াতটি এভাবে কাজে লাগান, তিনি একে ঠিক জায়গাতেই রেখেছেন।"
          }
        ]
      }
    ]
  },
  "43:39": {
    "sections": [
      {
        "h": {
          "en": "The Reply to a Late Wish",
          "bn": "দেরির আকাঙ্ক্ষার জবাব"
        },
        "p": [
          {
            "en": "Wa-lan yanfa'akumu al-yawma idh zalamtum annakum fi al-'adhabi mushtarikun: and it will never benefit you today, since you did wrong, that you are sharers in the punishment. The verse closes a short scene that began at 43:36 with whoever turns away from the remembrance of the Most Merciful and the companion assigned to him. In 43:38 that man reaches Allah and wishes there were the distance of the two easts between himself and his companion. This verse is what he hears next.",
            "bn": "ওয়া লান ইয়ানফা'আকুমুল ইয়াওমা ইয জালামতুম আন্নাকুম ফিল 'আযাবি মুশতারিকূন: তোমরা জুলুম করেছিলে, তাই আজ শাস্তিতে তোমাদের শরিক হওয়া তোমাদের কোনো কাজেই আসবে না। ৪৩:৩৬ আয়াতে যে ছোট দৃশ্যের শুরু, এ আয়াতে তার সমাপ্তি। সেখানে আছে দয়াময়ের স্মরণ থেকে মুখ ফিরিয়ে নেওয়া এক ব্যক্তি, আর তার জন্য নিয়োজিত এক সঙ্গী। ৪৩:৩৮ আয়াতে লোকটি আল্লাহর কাছে পৌঁছে চায়, তার আর সঙ্গীর মাঝে দুই পূর্বের দূরত্ব থাকুক। এরপর সে যা শোনে, সেটাই এই আয়াত।"
          },
          {
            "en": "Notice the pronouns. Verse 43:38 speaks of one man in the singular: he comes, he says. Verse 43:39 turns to a plural you. Ibn Kathir, in the abridged English of his commentary, records that some recited the earlier verse with the verb in the dual, hatta idha ja'ana: till, when the two of them come to Us, meaning the companion devil and the one he accompanied. On that reading the two arrive side by side, and the plural address that follows takes in both of them.",
            "bn": "সর্বনামগুলো খেয়াল করুন। ৪৩:৩৮ আয়াতে কথা একবচনে, একজন মানুষকে নিয়ে: সে আসে, সে বলে। ৪৩:৩৯ আয়াতে সম্বোধন বহুবচনে, তোমরা। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, কেউ কেউ আগের আয়াতটির ক্রিয়া পড়েছেন দ্বিবচনে, হাত্তা ইযা জা'আনা, অর্থাৎ যখন তারা দুজন আমার কাছে আসবে। দুজন বলতে সঙ্গী শয়তান আর যাকে সে সঙ্গ দিত। এই পাঠ অনুযায়ী দুজনে পৌঁছায় পাশাপাশি। তাই পরের বহুবচনের সম্বোধনে দুজনই এসে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Plural Gathers",
          "bn": "বহুবচনে কারা জড়ো"
        },
        "p": [
          {
            "en": "At-Tabari names the addressees directly: ayyuha al-'ashuna 'an dhikri Allah fi al-dunya, you who turned blindly from the remembrance of Allah in the world. Al-Qurtubi frames the whole sentence as words Allah speaks to the disbeliever, yaqulu Allahu lil-kafir. The Muyassar opens in the same way, ayyuha al-mu'ridun, you who turned away, and then widens the circle: you and your companions, antum wa qurana'ukum, the very companions of 43:36.",
            "bn": "তাবারী সম্বোধিতদের নাম সরাসরি বলে দেন: আইয়ুহাল 'আশূনা 'আন যিকরিল্লাহি ফিদ দুনইয়া, হে তোমরা, যারা দুনিয়ায় আল্লাহর স্মরণ থেকে অন্ধের মতো মুখ ফিরিয়েছিলে। কুরতুবীর মতে পুরো বাক্যটি আল্লাহর কথা, যা তিনি কাফিরকে বলবেন: ইয়াকূলুল্লাহু লিল কাফির। মুয়াসসারও শুরু করে একইভাবে, আইয়ুহাল মু'রিদূন, হে মুখ ফিরিয়ে নেওয়া লোকেরা। তারপর পরিধি বাড়িয়ে বলে: তোমরা আর তোমাদের সঙ্গীরা, আনতুম ওয়া কুরানাউকুম। এরা ৪৩:৩৬ আয়াতের সেই সঙ্গীরাই।"
          },
          {
            "en": "As-Sa'di widens it further: you, your companions and your intimate friends, antum wa qurana'ukum wa akhilla'ukum. Al-Baghawi speaks of each one of the disbelievers and the devils. Ibn Kathir's gloss is addressed to a pair: your being together in the Fire will not help you, and you will both partake of the painful punishment. However they word it, these commentators read the plural as reaching both sides of the companionship that 43:36 described, the man who turned away and the devil assigned to him.",
            "bn": "সা'দী পরিধি আরও বাড়ান: তোমরা, তোমাদের সঙ্গীরা আর তোমাদের অন্তরঙ্গ বন্ধুরা, আনতুম ওয়া কুরানাউকুম ওয়া আখিল্লাউকুম। বাগাভী বলেন কাফির আর শয়তানদের প্রত্যেকের কথা। ইবন কাসীরের ব্যাখ্যা দুজনকে উদ্দেশ করে: আগুনে তোমাদের একসঙ্গে থাকা তোমাদের কোনো উপকারে আসবে না, তোমরা দুজনেই যন্ত্রণাদায়ক শাস্তির ভাগ নেবে। ভাষা যার যেমনই হোক, এই তাফসীরকারেরা বহুবচনটিকে পড়েন ৪৩:৩৬ আয়াতের সেই সঙ্গের দুই পক্ষের জন্যই। একজন সে, যে মুখ ফিরিয়েছিল। অন্যজন সে, যাকে তার জন্য নিয়োজিত করা হয়েছিল।"
          },
          {
            "en": "The word as-Sa'di reaches for, akhilla', intimate friends, is the word the surah itself uses later, in 43:67: al-akhilla'u yawma'idhin ba'duhum li-ba'din 'aduwwun illa al-muttaqin, close friends on that Day will be enemies to each other, except the righteous. Read beside it, 43:39 shows such a friendship at its end. The wish in 43:38 has already turned the friend into a wretched companion, and now even being together brings no relief.",
            "bn": "সা'দী যে শব্দটি বেছে নেন, আখিল্লা, মানে অন্তরঙ্গ বন্ধুরা, সূরাটি নিজেও পরে সেই শব্দই ব্যবহার করে, ৪৩:৬৭ আয়াতে: আল আখিল্লাউ ইয়াওমাইযিন বা'দুহুম লিবা'দিন 'আদুওউন ইল্লাল মুত্তাকীন। সেদিন অন্তরঙ্গ বন্ধুরা একে অপরের শত্রু হবে, মুত্তাকীরা ছাড়া। পাশাপাশি পড়লে ৪৩:৩৯ আয়াত এমন বন্ধুত্বের শেষ পরিণতিটা দেখায়। ৪৩:৩৮ আয়াতের আকাঙ্ক্ষাতেই বন্ধু হয়ে গেছে নিকৃষ্ট সহচর। আর এখন একসঙ্গে থাকাতেও কোনো স্বস্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sharing, or the Lament",
          "bn": "শরিকানা, নাকি হা-হুতাশ"
        },
        "p": [
          {
            "en": "What exactly will not benefit them? Most of the commentators fetched for this verse answer: the sharing itself. At-Tabari puts it as lan yukhaffafa 'ankum al-yawma min 'adhabi Allahi ishtirakukum fihi: your sharing in Allah's punishment will not lighten any of it for you today. Ibn Kathir, al-Baghawi, the Muyassar and as-Sa'di run along the same line. On this reading the verse answers a hope the sufferers might hold, that pain spread over many falls lighter on each.",
            "bn": "ঠিক কোন জিনিসটা তাদের কাজে আসবে না? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর বেশিরভাগের উত্তর: শরিক হওয়াটাই। তাবারীর ভাষায়, লান ইউখাফফাফা 'আনকুমুল ইয়াওমা মিন 'আযাবিল্লাহি ইশতিরাকুকুম ফীহি: আল্লাহর শাস্তিতে তোমাদের শরিকানা আজ সেই শাস্তির কিছুই তোমাদের থেকে হালকা করবে না। ইবন কাসীর, বাগাভী, মুয়াসসার আর সা'দীও একই পথে চলেন। এই পাঠে আয়াতটি শাস্তিপ্রাপ্তদের একটি সম্ভাব্য আশার জবাব দেয়। আশাটা হলো, কষ্ট অনেকের মাঝে ছড়িয়ে পড়লে প্রত্যেকের ভাগে কম পড়ে।"
          },
          {
            "en": "Al-Qurtubi opens with another reading. Allah tells the disbeliever that this speech of his will not benefit him today, meaning his cry would that between me and you were the distance of the two easts: la tanfa'u al-nadamatu al-yawm, regret does not benefit today. Both al-Qurtubi and al-Baghawi then relay Muqatil: lan yanfa'akumu al-i'tidharu wa al-nadamu al-yawm, apology and regret will not benefit you today, because you and your companions share in the punishment as you shared in disbelief.",
            "bn": "কুরতুবী শুরু করেন আরেকটি ব্যাখ্যা দিয়ে। আল্লাহ কাফিরকে জানিয়ে দেন, তার এই কথা আজ তার কোনো উপকারে আসবে না। কথাটা হলো তার সেই আর্তি: হায়, আমার আর তোমার মাঝে যদি দুই পূর্বের দূরত্ব থাকত! কুরতুবীর ভাষায়, লা তানফা'উন নাদামাতুল ইয়াওম, আজ অনুশোচনা কোনো কাজে আসে না। এরপর কুরতুবী আর বাগাভী দুজনেই মুকাতিলের কথা উদ্ধৃত করেন: লান ইয়ানফা'আকুমুল ই'তিযারু ওয়ান নাদামুল ইয়াওম। আজ ওজর পেশ আর অনুশোচনা তোমাদের কাজে আসবে না, কারণ তোমরা আর তোমাদের সঙ্গীরা শাস্তিতে শরিক, যেমন কুফরে শরিক ছিলে।"
          },
          {
            "en": "In Muqatil's reading the sharing is not the thing that fails to help; it is the reason the lament fails. Ma'arif al-Qur'an sets the two explanations side by side and says its own translation follows the second. The two renderings shown with this verse in the app happen to divide the same way: the English makes the sharing what will not benefit, while the Bengali says ha-hutash, your lamenting, will not help you. Both readings have named holders, and this article leaves them as they stand.",
            "bn": "মুকাতিলের ব্যাখ্যায় শরিকানা সেই জিনিস নয় যা কাজে আসে না। বরং শরিকানাই কারণ, যে জন্য আর্তি বৃথা যায়। মাআরিফুল কুরআন দুটি ব্যাখ্যাই পাশাপাশি রাখে এবং বলে, তার নিজের অনুবাদ দ্বিতীয়টির উপর দাঁড়ানো। লক্ষ করার মতো ব্যাপার, অ্যাপে এ আয়াতের সঙ্গে দেখানো দুটি অনুবাদও ঠিক এভাবে দুই ভাগ হয়েছে। ইংরেজি অনুবাদে কাজে না আসার জিনিস হলো শাস্তিতে শরিক হওয়া। আর বাংলা অনুবাদ বলে, তোমাদের হা-হুতাশ আজ তোমাদের কোনো কাজে আসবে না। দুটি ব্যাখ্যার পক্ষেই নির্দিষ্ট আলেমদের নাম পাওয়া যায়। এ লেখা কোনোটির পক্ষ নেয় না, দুটিকেই যার যার জায়গায় রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Annakum, With One Vowel Changed",
          "bn": "আন্নাকুম, এক স্বরচিহ্নের তফাত"
        },
        "p": [
          {
            "en": "The question has a grammatical side. At-Tabari explains that anna in annakum stands in the position of raf', the subject of the verb, because the meaning is lan yanfa'akum ishtirakukum, your sharing will not benefit you. Al-Qurtubi gives the same parse and spells out the underlying sentence: wa-lan yanfa'akumu al-yawma ishtirakukum fi al-'adhab, and your sharing in the punishment will not benefit you today. The reason he gives is the one the others give: each has his fullest portion of it.",
            "bn": "প্রশ্নটার একটা ব্যাকরণগত দিকও আছে। তাবারী বলেন, আন্নাকুম শব্দের আন্না রাফ'-এর অবস্থানে, অর্থাৎ ক্রিয়াটির কর্তা হিসেবে বসেছে। কারণ অর্থ দাঁড়ায়: লান ইয়ানফা'আকুম ইশতিরাকুকুম, তোমাদের শরিকানা তোমাদের কাজে আসবে না। কুরতুবীও একই বিশ্লেষণ দেন এবং ভেতরের বাক্যটা খুলে লেখেন: ওয়া লান ইয়ানফা'আকুমুল ইয়াওমা ইশতিরাকুকুম ফিল 'আযাব, আর আজ শাস্তিতে তোমাদের শরিকানা তোমাদের কোনো কাজে আসবে না। কারণ হিসেবে তিনিও অন্যদের কথাই বলেন: প্রত্যেকে শাস্তির পূর্ণতম ভাগ পায়।"
          },
          {
            "en": "Al-Qurtubi also records a second reading: innakum, with a kasra under the alif, the reading of Ibn 'Amir, though with a difference reported from him; the other readers have the fath, annakum. In the text fetched here he does not spell out how the kasra changes the sentence, and this article will not supply it for him. What is secure is narrower: on the common reading, the sharing in the punishment is grammatically the very thing that will not benefit.",
            "bn": "কুরতুবী আরেকটি কিরাআতও উল্লেখ করেন: ইন্নাকুম, আলিফের নিচে যের দিয়ে। এটি ইবন আমিরের কিরাআত, যদিও তাঁর কাছ থেকে এ নিয়ে ভিন্ন বর্ণনাও আছে। বাকি কারীরা পড়েন যবর দিয়ে, আন্নাকুম। যের দিলে বাক্যের গঠন কীভাবে বদলায়, এখানে সংগ্রহ করা লেখায় কুরতুবী তা খুলে বলেননি। এ লেখাও তাঁর হয়ে সেটা জুড়ে দেবে না। নিশ্চিতভাবে যা বলা যায় তা এর চেয়ে সীমিত: প্রচলিত কিরাআতে শাস্তিতে শরিক হওয়াটাই ব্যাকরণের দিক থেকে সেই জিনিস, যা কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners in the Wrong First",
          "bn": "আগে শরিক ছিল জুলুমে"
        },
        "p": [
          {
            "en": "Then the middle clause, idh zalamtum, since you did wrong. Al-Baghawi glosses zalamtum with one word, ashraktum fi al-dunya, you associated partners with Allah in the world, and al-Qurtubi and the Muyassar use the same gloss. The wrong in view is the gravest one, giving to another what is due to Allah alone. Al-Qurtubi adds a note on the little word idh: it is a badal, a substitute, for al-yawm, so that the clause is tied grammatically to the day itself.",
            "bn": "এবার মাঝের অংশ, ইয জালামতুম, যেহেতু তোমরা জুলুম করেছিলে। বাগাভী জালামতুম শব্দের ব্যাখ্যা দেন ছোট্ট একটি কথায়: আশরাকতুম ফিদ দুনইয়া, তোমরা দুনিয়ায় আল্লাহর সঙ্গে শরিক করেছিলে। কুরতুবী আর মুয়াসসারও একই ব্যাখ্যা দেন। এখানে যে জুলুমের কথা, তা সবচেয়ে বড় জুলুম: যা কেবল আল্লাহর হক, তা অন্যকে দেওয়া। ইয শব্দটি নিয়েও কুরতুবীর একটি মন্তব্য আছে। তাঁর মতে এটি আল-ইয়াওম শব্দের বদল, অর্থাৎ স্থলাভিষিক্ত। ফলে বাক্যাংশটি ব্যাকরণের দিক থেকে সেই দিনের সঙ্গেই বাঁধা।"
          },
          {
            "en": "As-Sa'di draws the line from deed to outcome as a matter of plain justice: li-annakum ishtaraktum fi al-zulm fa-shtaraktum fi 'iqabihi wa 'adhabih, because you shared in the wrong, you share in its penalty and its punishment. The Muyassar ends on the same note, kama ishtaraktum fi al-kufr, as you shared in disbelief. The company that once made the wrong feel ordinary is the same company in its result. The Qur'an says something close in 37:33: fa-innahum yawma'idhin fi al-'adhabi mushtarikun, so they, that Day, will be sharers in the punishment.",
            "bn": "কাজ থেকে পরিণতি পর্যন্ত সূত্রটা সা'দী টানেন সোজা ইনসাফের হিসাবে: লি'আন্নাকুম ইশতারাকতুম ফিয যুলম, ফাশতারাকতুম ফী 'ইকাবিহী ওয়া 'আযাবিহ। তোমরা জুলুমে শরিক হয়েছিলে, তাই এর সাজা আর শাস্তিতেও শরিক হলে। মুয়াসসারও শেষ করে একই সুরে: কামাশতারাকতুম ফিল কুফর, যেমন তোমরা কুফরে শরিক হয়েছিলে। যে সঙ্গ একদিন অন্যায়কে স্বাভাবিক করে তুলেছিল, পরিণতিতেও সেই সঙ্গই থেকে যায়। ৩৭:৩৩ আয়াতে কুরআন প্রায় একই কথা বলে: ফা-ইন্নাহুম ইয়াওমাইযিন ফিল 'আযাবি মুশতারিকূন, সেদিন তারা সবাই শাস্তিতে শরিক থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Solace in Numbers",
          "bn": "সংখ্যায় কোনো সান্ত্বনা নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads in the verse a specific loss. Allah has made known, he says, that He withholds from the people of the Fire al-ta'assi, the comfort a sufferer draws from others who suffer as he does, the way people struck by calamity in this world console themselves. One of them says li fi al-bala'i wa al-musibati uswa, I have company in this trial and this loss, and that quiets something of his grief. The verse takes exactly that away.",
            "bn": "কুরতুবী আয়াতে একটি নির্দিষ্ট বঞ্চনা দেখতে পান। তিনি বলেন, আল্লাহ জানিয়ে দিয়েছেন যে জাহান্নামবাসীদের তিনি তা'আসসী থেকে বঞ্চিত করবেন। তা'আসসী মানে একই কষ্টে থাকা অন্যদের দেখে পাওয়া সান্ত্বনা, যেমন দুনিয়ায় বিপদগ্রস্ত মানুষ নিজেকে প্রবোধ দেয়। তাদের কেউ বলে: লী ফিল বালা'ই ওয়াল মুসীবাতি উসওয়া, এই বিপদে আর এই ক্ষতিতে আমি একা নই। এতে তার দুঃখ কিছুটা থিতিয়ে আসে। আয়াতটি ঠিক এই জিনিসটাই কেড়ে নেয়।"
          },
          {
            "en": "He cites the poet al-Khansa' mourning her brother: what held her up was the many around her weeping for their own brothers, though none of them, she says, wept for one like hers, and she consoled herself by their company in grief. In the Hereafter, al-Qurtubi concludes, such consolation does them no good at all, li-shughlihim bil-'adhab, because the punishment occupies them wholly. Ma'arif al-Qur'an makes the same contrast: here shared misfortune lightens each one's load, there terror leaves no one able to lighten another's.",
            "bn": "এর সমর্থনে কুরতুবী উদ্ধৃত করেন কবি খানসার কবিতা, যা তিনি লিখেছিলেন ভাইয়ের শোকে। চারপাশে বহু মানুষ নিজ নিজ ভাইয়ের জন্য কাঁদছিল, এটাই তাঁকে টিকিয়ে রেখেছিল। তবে তিনি বলেন, তাদের কেউই তাঁর ভাইয়ের মতো কারও জন্য কাঁদছিল না। তবু শোকের এই সঙ্গ দিয়েই তিনি নিজেকে প্রবোধ দিতেন। কুরতুবীর উপসংহার: আখিরাতে এমন সান্ত্বনা তাদের একটুও কাজে আসবে না, লিশুগলিহিম বিল 'আযাব, কারণ শাস্তি তাদের পুরোপুরি ব্যস্ত রাখবে। মাআরিফুল কুরআনও একই তুলনা টানে। দুনিয়ায় ভাগ করা বিপদে প্রত্যেকের বোঝা কমে। সেখানে আতঙ্ক এত বেশি যে কেউ কারও কষ্ট হালকা করতে পারবে না।"
          },
          {
            "en": "As-Sa'di names the same relief ruh al-tasalli fi al-musiba, the ease of consolation in misfortune. When a calamity falls in this world and those punished share it, he says, it eases a little and they console one another. The calamity of the Hereafter gathers every punishment, with not the least rest in it, not even this rest. He does not leave the thought there but turns it into a prayer: nas'aluka ya rabbana al-'afiya, wa an turihana bi-rahmatik, we ask You, our Lord, for well-being, and that You give us rest by Your mercy.",
            "bn": "সা'দী একই স্বস্তির নাম দেন রাওহুত তাসাল্লী ফিল মুসীবা, বিপদে সান্ত্বনার আরাম। তিনি বলেন, দুনিয়ায় বিপদ এলে আর শাস্তিপ্রাপ্তরা তাতে শরিক হলে কষ্ট কিছুটা সহজ হয়, তারা একে অপরকে প্রবোধ দেয়। কিন্তু আখিরাতের বিপদে সব রকম শাস্তি একসঙ্গে জড়ো, তাতে সামান্যতম আরাম নেই, এই আরামটুকুও না। কথাটা তিনি এখানেই ছেড়ে দেন না, দোয়ায় রূপ দেন: নাস'আলুকা ইয়া রাব্বানাল 'আফিয়া, ওয়া আন তুরীহানা বিরাহমাতিক। হে আমাদের রব, আমরা আপনার কাছে আফিয়াত চাই, আর চাই আপনি নিজ রহমতে আমাদের আরাম দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Shared, Yet Not Divided",
          "bn": "শরিকানা, তবু ভাগাভাগি নয়"
        },
        "p": [
          {
            "en": "Why would sharing not lighten anything? At-Tabari answers in one clause: li-anna li-kulli wahidin minkum nasibahu minhu, because each one of you has his own share of it. Al-Qurtubi and al-Baghawi sharpen it to al-nasib al-awfar and al-hazz al-awfar, the fullest portion, and al-Baghawi says it belongs to each of the disbelievers and the devils alike. The Muyassar uses the same phrase. In this world a load carried by many is lighter for each; here, on their account, the share is not split.",
            "bn": "শরিকানায় কিছুই হালকা হবে না কেন? তাবারী উত্তর দেন এক বাক্যে: লি'আন্না লিকুল্লি ওয়াহিদিম মিনকুম নাসীবাহু মিনহু, কারণ তোমাদের প্রত্যেকের নিজস্ব ভাগ রয়েছে। কুরতুবী আর বাগাভী কথাটাকে আরও ধারালো করেন: আন নাসীবুল আওফার, আল হাযযুল আওফার, অর্থাৎ পূর্ণতম ভাগ। বাগাভী বলেন, এ ভাগ কাফির আর শয়তান প্রত্যেকের জন্যই। মুয়াসসারও একই শব্দ ব্যবহার করে। দুনিয়ায় অনেকে মিলে বোঝা বইলে প্রত্যেকের ভাগে কম পড়ে। তাঁদের ব্যাখ্যা অনুযায়ী সেখানে ভাগ টুকরো হয় না।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none, and none of them gives an occasion of revelation for it either. The passage then turns at once to the Prophet ﷺ in 43:40: can you make the deaf hear, or guide the blind? As-Sa'di reads that verse as consolation for him in the face of those who refused to respond, people whose natures and minds, he says, had been spoiled by their turning away from the reminder. The scene of the two companions is set inside that larger reassurance.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখায়ও কোনো হাদীস উদ্ধৃত হয়নি। কোনো তাফসীর এর শানে নুযূলও উল্লেখ করেনি। এরপর ৪৩:৪০ আয়াতে কথা সঙ্গে সঙ্গে ঘুরে যায় নবী ﷺ-এর দিকে: তুমি কি বধিরকে শোনাতে পারবে, কিংবা অন্ধকে পথ দেখাতে পারবে? সা'দী এ আয়াতকে পড়েন তাঁর জন্য সান্ত্বনা হিসেবে, যারা সাড়া দিতে অস্বীকার করেছিল তাদের মুখোমুখি দাঁড়িয়ে। তাঁর ভাষায়, উপদেশ থেকে মুখ ফিরিয়ে নেওয়ার ফলে এদের স্বভাব আর বিবেক নষ্ট হয়ে গিয়েছিল। দুই সঙ্গীর দৃশ্যটি বসানো আছে সেই বড় আশ্বাসের ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing the Company Now",
          "bn": "সঙ্গ বাছাইয়ের সময় এখনই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of those who turned from the remembrance of the Most Merciful and of the companions assigned to them, at the judgement; it describes what it describes. It gives nobody licence to place any living person, named or unnamed, in that punishment, or to read a neighbour, a rival or a community into it. Who ends where is Allah's to judge. The reader this verse is looking for is the person asking about himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বিচারের দিনে তাদের কথা বলে, যারা দয়াময়ের স্মরণ থেকে মুখ ফিরিয়েছিল, আর তাদের জন্য নিয়োজিত সঙ্গীদের কথা। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষকে, নাম ধরে হোক বা না ধরে, সেই শাস্তির মধ্যে বসিয়ে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। প্রতিবেশী, প্রতিপক্ষ বা কোনো সম্প্রদায়কে এর ভেতরে পড়ে নেওয়ারও অনুমতি নেই। কে কোথায় যাবে, সে বিচার আল্লাহর। এ আয়াত যে পাঠককে খোঁজে, সে হলো নিজের সম্পর্কে প্রশ্ন করা মানুষটি।"
          },
          {
            "en": "That reader will recognise the comfort of numbers, because it works on us long before any judgement. Everyone does this; I am not alone. The commentators show that comfort failing on the Day it would be wanted most, and the wish for distance in 43:38 failing with it, since it comes only when nothing can be changed. The time to want distance from a bad companion, and to act on that want, is while distance can still be had.",
            "bn": "সেই পাঠক সংখ্যার সান্ত্বনাকে চিনবেন, কারণ বিচারের অনেক আগেই তা আমাদের উপর কাজ করে। সবাই তো এমন করে, আমি একা নই। তাফসীরকারেরা দেখান, যেদিন এই সান্ত্বনার প্রয়োজন হবে সবচেয়ে বেশি, সেদিনই তা ব্যর্থ। ৪৩:৩৮ আয়াতের দূরত্বের আকাঙ্ক্ষাও তার সঙ্গে ব্যর্থ, কারণ তা আসে তখন, যখন আর কিছুই বদলানো যায় না। খারাপ সঙ্গী থেকে দূরে সরতে চাওয়ার, আর সেই চাওয়া অনুযায়ী কাজ করার সময় তাই এখনই, যখন দূরত্ব তৈরি করা এখনো সম্ভব।"
          },
          {
            "en": "The same passage names the protection. A few verses on, the Prophet ﷺ is told in 43:43 to hold fast to what is revealed to him, for he is on a straight path, and 43:44 calls it a reminder for him and his people, about which they will be asked. The companion of 43:36 came to whoever turned away from that reminder. Keeping it close is how a person chooses, today, who walks beside him, and as-Sa'di's prayer for well-being is the fitting thing to say on closing the scene.",
            "bn": "রক্ষার উপায়ও এই অংশেই বলা আছে। কয়েক আয়াত পরে ৪৩:৪৩ আয়াতে নবী ﷺ-কে বলা হয়েছে, তাঁর প্রতি যা ওহি করা হয়েছে তা দৃঢ়ভাবে আঁকড়ে ধরতে, কারণ তিনি সরল পথে আছেন। ৪৩:৪৪ আয়াত একে বলে তাঁর ও তাঁর জাতির জন্য উপদেশ, যে সম্পর্কে তাদের জিজ্ঞেস করা হবে। ৪৩:৩৬ আয়াতের সঙ্গীটি এসেছিল তার কাছে, যে এই উপদেশ থেকেই মুখ ফিরিয়েছিল। এ উপদেশকে কাছে রাখা মানেই আজ বেছে নেওয়া, কে আমার পাশে হাঁটবে। আর দৃশ্যটি শেষ করে মুখে আনার মতো কথা হলো সা'দীর সেই দোয়া: হে আমাদের রব, আমরা আপনার কাছে আফিয়াত চাই।"
          }
        ]
      }
    ]
  },
  "43:41-42": {
    "sections": [
      {
        "h": {
          "en": "Thirteen Words, Two Outcomes",
          "bn": "তেরো শব্দ, দুই পরিণতি"
        },
        "p": [
          {
            "en": "This pair answers a question. In 43:40 the Prophet ﷺ is asked whether he can make the deaf hear, or guide the blind and whoever is in plain error. Ibn Kathir's abridged commentary on 43:36 to 43:45 reads it this way: that is not up to you; your task is to convey the message, and Allah guides whom He wills. The verses before, 43:36 to 43:39, followed one who turned from the remembrance of the Most Merciful to the Day of Judgement.",
            "bn": "এই দুই আয়াত একটি প্রশ্নের জবাব। ৪৩:৪০ আয়াতে নবী ﷺ-কে জিজ্ঞেস করা হয়েছে: আপনি কি বধিরকে শোনাতে পারবেন, কিংবা অন্ধকে আর স্পষ্ট গোমরাহিতে থাকা মানুষকে পথ দেখাতে পারবেন? ৪৩:৩৬ থেকে ৪৩:৪৫ পর্যন্ত অংশে ইবন কাসীরের সংক্ষিপ্ত তাফসীর প্রশ্নটির অর্থ করে এভাবে: এটা আপনার হাতে নয়। আপনার কাজ বার্তা পৌঁছে দেওয়া, আর আল্লাহ যাকে চান হিদায়াত দেন। আগের আয়াতগুলো, ৪৩:৩৬ থেকে ৪৩:৩৯, অনুসরণ করেছে এমন একজনকে, যে দয়াময়ের জিকির থেকে মুখ ফিরিয়েছিল, আর তার পথ গিয়ে ঠেকেছে বিচারের দিনে।"
          },
          {
            "en": "Then come two short verses, six Arabic words and then seven. Fa-imma nadhhabanna bika, fa-inna minhum muntaqimun: whether We take you away, We will take retribution on them. Aw nuriyannaka alladhi wa'adnahum, fa-inna 'alayhim muqtadirun: or We show you what We promised them, for We have full power over them. Both verbs of possibility carry a doubled n, and both answers open with the same fa-inna. Whichever way the first half turns, the second half stays where it is.",
            "bn": "তারপর আসে ছোট দুটি আয়াত। আরবিতে প্রথমটি ছয়টি শব্দের, দ্বিতীয়টি সাতটি শব্দের। ফা-ইম্মা নাযহাবান্না বিকা, ফা-ইন্না মিনহুম মুনতাকিমূন: আমি যদি আপনাকে তুলে নিই, তবু তাদের থেকে আমি প্রতিশোধ নেবই। আও নুরিয়ান্নাকাল্লাযী ওয়া'আদনাহুম, ফা-ইন্না 'আলাইহিম মুকতাদিরূন: অথবা তাদের যার ওয়াদা দিয়েছি তা আপনাকে দেখিয়ে দিই, তাদের উপর তো আমার পূর্ণ ক্ষমতা আছে। সম্ভাবনার দুটি ক্রিয়াতেই আছে তাশদীদযুক্ত নূন, আর দুটি জবাবই শুরু হয়েছে একই ফা-ইন্না দিয়ে। প্রথম অংশ যেদিকেই যাক, দ্বিতীয় অংশ নিজের জায়গা থেকে নড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken in Death, or Taken Out",
          "bn": "মৃত্যু, নাকি মক্কা ছেড়ে যাওয়া"
        },
        "p": [
          {
            "en": "What does nadhhabanna bika, We take you away, mean here? Al-Baghawi reads it as death: by causing you to die before We punish them. Al-Muyassar says the same: if We take you in death, O Messenger, before your victory over the deniers among your people. Al-Qurtubi, when he reports the reading of al-Hasan and Qatada, glosses the verb in the same way, natawaffayannaka, We take you in death. On this sense the verse speaks of the end of his life, and of what continues after it.",
            "bn": "নাযহাবান্না বিকা, আমি আপনাকে তুলে নিই, এখানে এর অর্থ কী? বাগাভী এটাকে মৃত্যু অর্থে নেন: তাদের শাস্তি দেওয়ার আগেই আপনাকে মৃত্যু দিয়ে। মুয়াসসারও একই কথা বলে: হে রাসূল, আপনার জাতির অস্বীকারকারীদের উপর আপনার বিজয়ের আগেই যদি আপনাকে মৃত্যু দিই। কুরতুবী যখন হাসান ও কাতাদার মত উল্লেখ করেন, তখন তিনিও ক্রিয়াটির ব্যাখ্যা দেন একইভাবে, নাতাওয়াফফাইয়ান্নাকা, অর্থাৎ আপনাকে মৃত্যু দিই। এই অর্থে আয়াতটি তাঁর জীবনের শেষের কথা বলছে, আর তার পরেও যা চলতে থাকবে তার কথা।"
          },
          {
            "en": "Al-Qurtubi's own note on 43:41 reads it differently: it means We bring you out of Makka, away from the harm of Quraysh. At-Tabari's paraphrase, given after he states his preference, takes the same line: if We take you, Muhammad, from among these idolaters, bringing you out from among them, We will take retribution on them. Here the taking away is a departure from a hostile town, not a death. Between them, the commentators give both senses without arguing one against the other.",
            "bn": "অথচ ৪৩:৪১ আয়াতে কুরতুবীর নিজের টীকা অন্যরকম। তাঁর মতে এর অর্থ: কুরাইশের কষ্ট থেকে সরিয়ে আমি আপনাকে মক্কা থেকে বের করে নিই। তাবারী নিজের পছন্দের মত জানানোর পর আয়াতের যে ব্যাখ্যামূলক রূপ দেন, তাতেও একই পথ: হে মুহাম্মাদ, এই মুশরিকদের মাঝখান থেকে যদি আপনাকে বের করে নিয়ে যাই, তবু তাদের থেকে আমি প্রতিশোধ নেব। এখানে তুলে নেওয়া মানে বৈরী শহর ছেড়ে যাওয়া, মৃত্যু নয়। তাফসীরকারেরা মিলে দুটি অর্থই দিয়েছেন, একটির বিরুদ্ধে অন্যটির পক্ষে যুক্তি দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Muntaqimun, Then Muqtadirun",
          "bn": "মুনতাকিমূন, তারপর মুকতাদিরূন"
        },
        "p": [
          {
            "en": "The first answer is a participle, muntaqimun: those who take retribution. Al-Muyassar places it in the Hereafter: if Allah takes His Messenger before his victory, the deniers still meet retribution there. Al-Baghawi gives it a worldly form, by killing after you. As-Suddi, in at-Tabari's chain, ties it to precedent: as We took retribution on the past nations. Ibn Kathir states it as a certainty: We must take retribution on them and punish them, even if you go.",
            "bn": "প্রথম জবাবের মূল শব্দ মুনতাকিমূন: যারা প্রতিশোধ নেয়। মুয়াসসার এটাকে আখিরাতে রাখে: বিজয়ের আগেই আল্লাহ যদি রাসূলকে তুলে নেন, তবু অস্বীকারকারীরা সেখানে প্রতিশোধের মুখোমুখি হবে। বাগাভী এর দুনিয়াবি রূপ দেখান: আপনার পরে হত্যার মাধ্যমে। তাবারীর সনদে সুদ্দী এটাকে আগের দৃষ্টান্তের সঙ্গে জোড়েন: যেমন আমি অতীতের জাতিগুলো থেকে প্রতিশোধ নিয়েছি। ইবন কাসীর একে নিশ্চিত কথা হিসেবে বলেন: আপনি চলে গেলেও তাদের থেকে প্রতিশোধ নেওয়া আর তাদের শাস্তি দেওয়া আমার জন্য অবধারিত।"
          },
          {
            "en": "The second answer is a twin participle, muqtadirun: having full power. Al-Baghawi glosses it as qadirun, able, and adds: whenever We will, We punish them. Ibn Kathir says: We are able to do this and that, meaning that both outcomes lie within Allah's power. Muntaqimun says the reckoning is certain; muqtadirun says that nothing can stand in its way. Neither names a day. The timing belongs to the One who holds both outcomes, which is why the verse can leave it open.",
            "bn": "দ্বিতীয় জবাবটিও একই গড়নের শব্দ, মুকতাদিরূন: পূর্ণ ক্ষমতার অধিকারী। বাগাভী এর অর্থ করেন কাদিরূন, অর্থাৎ সক্ষম, আর যোগ করেন: যখন চাই, তাদের শাস্তি দিই। ইবন কাসীর বলেন: এটাও পারি, ওটাও পারি। মানে, দুটি পরিণতিই আল্লাহর ক্ষমতার ভেতরে। মুনতাকিমূন বলে, হিসাব নিশ্চিত। মুকতাদিরূন বলে, কিছুই তার পথ আটকাতে পারবে না। কোনোটিই কোনো দিনের নাম বলে না। সময়টা তাঁরই হাতে, যিনি দুই পরিণতিরই মালিক। এজন্যই আয়াত সময়ের প্রশ্নটা খোলা রাখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr, or After His Passing",
          "bn": "বদর, নাকি তাঁর বিদায়ের পরে"
        },
        "p": [
          {
            "en": "At-Tabari opens the passage with a disagreement: the people of interpretation differed over whom this threat means. One group said it means the people of Islam, the community of our Prophet ﷺ. Al-Hasan says: there was severe retribution after the Prophet of Allah, and Allah honoured His Prophet by not showing him the retribution that came in his community after him. Qatada says: Allah took His Prophet, and he saw in his community only what cooled his eye, and Allah kept the retribution until after him.",
            "bn": "তাবারী আলোচনা শুরু করেন একটি মতভেদ দিয়ে: এই হুমকি কাদের উদ্দেশ্যে, তা নিয়ে তাফসীরকারেরা ভিন্নমত পোষণ করেছেন। একদল বলেছেন, এর উদ্দেশ্য ইসলামের অনুসারীরা, আমাদের নবী ﷺ-এর উম্মত। হাসান বলেন: আল্লাহর নবীর পরে কঠিন শাস্তি এসেছিল। আল্লাহ তাঁর নবীকে সম্মানিত করেছেন এভাবে যে, তাঁর পরে তাঁর উম্মতের মধ্যে যে শাস্তি এসেছে, তা তাঁকে দেখাননি। কাতাদা বলেন: আল্লাহ তাঁর নবীকে তুলে নিয়েছেন। নবী তাঁর উম্মতের মধ্যে কেবল এমন কিছুই দেখেছেন যাতে তাঁর চোখ জুড়িয়েছে, আর আল্লাহ শাস্তিকে রেখে দিয়েছেন তাঁর পরের জন্য।"
          },
          {
            "en": "Through Ma'mar, at-Tabari records Qatada saying: the Prophet ﷺ went and the retribution remained; Allah showed His Prophet nothing in his community that he disliked until he passed, and there was never a prophet who did not see punishment in his community, except your Prophet. Qatada then adds a report, introduced with it was mentioned to us, about what the Prophet ﷺ was shown of his community after him. Al-Qurtubi and al-Baghawi relay it with it is reported. It carries no chain to the Prophet ﷺ in these texts, and nothing here rests on it.",
            "bn": "মা'মারের সূত্রে তাবারী কাতাদার এ কথাও লিপিবদ্ধ করেন: নবী ﷺ চলে গেছেন, শাস্তি রয়ে গেছে। তাঁর বিদায় পর্যন্ত আল্লাহ তাঁকে উম্মতের মধ্যে অপছন্দের কিছু দেখাননি। এমন কোনো নবী ছিলেন না যিনি নিজের উম্মতের মধ্যে শাস্তি দেখেননি, তোমাদের নবী ছাড়া। এরপর কাতাদা 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে একটি বর্ণনা জুড়ে দেন। তার বিষয়: নবী ﷺ-কে তাঁর পরের উম্মত সম্পর্কে যা দেখানো হয়েছিল। কুরতুবী ও বাগাভী সেটা আনেন 'বর্ণিত আছে' বলে। এই গ্রন্থগুলোতে নবী ﷺ পর্যন্ত এর কোনো সনদ নেই, আর এখানে কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "The other group said it means the idolaters of Quraysh, and that Allah did show His Prophet ﷺ the threat carried out among them; as-Suddi is their named voice in at-Tabari. Al-Qurtubi names Ibn 'Abbas: Allah showed him that on the day of Badr, and he adds that this is the view of most commentators. Al-Baghawi says the verse meant the idolaters of Makka, on whom Allah took retribution on the day of Badr, again the view of most commentators. Al-Muyassar gives Badr as its example.",
            "bn": "অন্য দল বলেছেন, এর উদ্দেশ্য কুরাইশের মুশরিকরা। তাঁদের মতে আল্লাহ তাঁর নবী ﷺ-কে তাদের মধ্যেই সেই হুমকির বাস্তবায়ন দেখিয়েছেন। তাবারীর বর্ণনায় এ মতের নামোল্লিখিত প্রবক্তা সুদ্দী। কুরতুবী ইবন আব্বাস (রাঃ)-এর নাম নেন: বদরের দিন আল্লাহ তাঁকে তা দেখিয়েছেন। কুরতুবী আরও বলেন, অধিকাংশ তাফসীরকারের মত এটাই। বাগাভী বলেন, আয়াতের উদ্দেশ্য মক্কার মুশরিকরা, যাদের থেকে আল্লাহ বদরের দিন প্রতিশোধ নিয়েছেন। তিনিও একে অধিকাংশ তাফসীরকারের মত বলেন। মুয়াসসার উদাহরণ হিসেবে বদরের কথাই আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Context Decides for At-Tabari",
          "bn": "তাবারীর রায় প্রসঙ্গের পক্ষে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the two readings side by side. He judges the second, the reading about the idolaters, the more correct, and gives his reason: the verse comes in the course of Allah's report about the idolaters, so for it to be a threat to them is more fitting than for it to be a warning to people who have not been mentioned. The verses around this pair speak of those who turned from the reminder and of the Prophet's ﷺ inability to make them hear, not of the believers after him.",
            "bn": "তাবারী দুটি মত পাশাপাশি রেখেই থেমে যান না। দ্বিতীয়টিকে, অর্থাৎ মুশরিকদের নিয়ে মতটিকে, তিনি অধিকতর সঠিক বলেন, আর কারণও দেখান। আয়াতটি এসেছে মুশরিকদের সম্পর্কে আল্লাহর বর্ণনার ধারাবাহিকতায়। তাই এটাকে তাদের প্রতি হুমকি ধরা বেশি সংগত, এমন লোকদের প্রতি সতর্কবাণী ধরার চেয়ে, যাদের কথা এখানে আসেইনি। এই দুই আয়াতের আশপাশের আয়াতগুলো কথা বলছে জিকির থেকে মুখ ফেরানো লোকদের নিয়ে, আর তাদের শোনাতে নবী ﷺ-এর অপারগতা নিয়ে। তাঁর পরের মুমিনদের কথা সেখানে নেই।"
          },
          {
            "en": "He then paraphrases the pair on that reading: if We take you, Muhammad, from among these idolaters, We will take retribution on them, as We did with other nations that denied their messengers; or We show you what We promised them, victory over them and raising you above them, for We are able to make you prevail over them and to disgrace them by your hand and the hands of the believers in you. Al-Muyassar closes its note with almost the same clause, after naming Badr.",
            "bn": "এরপর তিনি সেই মত অনুযায়ী দুই আয়াতের ব্যাখ্যামূলক রূপ দেন। হে মুহাম্মাদ, এই মুশরিকদের মাঝখান থেকে যদি আপনাকে নিয়ে যাই, তবু তাদের থেকে প্রতিশোধ নেব, যেমন নিয়েছি সেসব জাতি থেকে যারা তাদের রাসূলদের অস্বীকার করেছিল। অথবা তাদের যা ওয়াদা দিয়েছি তা আপনাকে দেখিয়ে দেব: তাদের উপর আপনার বিজয়, তাদের উপরে আপনার উত্থান। কারণ আমি সক্ষম আপনাকে তাদের উপর বিজয়ী করতে, আর আপনার হাতে ও আপনার প্রতি ঈমান আনা মুমিনদের হাতে তাদের লাঞ্ছিত করতে। মুয়াসসার বদরের নাম নেওয়ার পর প্রায় হুবহু এই বাক্য দিয়েই তার টীকা শেষ করে।"
          },
          {
            "en": "Ibn Kathir's own gloss takes the same line, and he names its source. On 43:42 he writes that Allah did not take His Messenger until He had cooled his eye over his enemies, given him rule over their forelocks and possession of what their fortresses held. This, he says, is the meaning of as-Suddi's view, and Ibn Jarir, that is at-Tabari, chose it. He goes on to quote Qatada's words through Ibn Jarir, and notes a similar report from al-Hasan. A preference is stated, and the alternative stays on the page.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যাও একই পথে, আর তিনি তার উৎসের নামও বলেন। ৪৩:৪২ আয়াতে তিনি লেখেন: আল্লাহ তাঁর রাসূলকে ততদিন তুলে নেননি, যতদিন না শত্রুদের ব্যাপারে তাঁর চোখ জুড়িয়ে দিয়েছেন, তাদের কপালের চুলের উপর তাঁকে কর্তৃত্ব দিয়েছেন, আর তাদের দুর্গে যা ছিল তার মালিক বানিয়েছেন। তাঁর ভাষায়, এটাই সুদ্দীর বক্তব্যের অর্থ, আর ইবন জারীর, অর্থাৎ তাবারী, এটাকেই বেছে নিয়েছেন। এরপর তিনি ইবন জারীরের সূত্রে কাতাদার কথা উদ্ধৃত করেন, আর হাসান থেকে অনুরূপ বর্ণনার কথাও জানান। পছন্দের মত বলা হলো, আর বিকল্প মতটিও পাতায় রয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Stars as a Safeguard",
          "bn": "আকাশের নিরাপত্তা নক্ষত্ররাজি"
        },
        "p": [
          {
            "en": "Right after Qatada's words, Ibn Kathir adds a hadith without naming a collection. Sahih Muslim records it (2531) from Abu Musa al-Ash'ari, who says that the Prophet ﷺ raised his head towards the sky and said: The stars are a safeguard for the sky; when the stars go, there comes to the sky what it is promised. I am a safeguard for my Companions; when I go, there comes to my Companions what they are promised. And my Companions are a safeguard for my community; when my Companions go, there comes to my community what it is promised (our translation).",
            "bn": "কাতাদার কথার ঠিক পরেই ইবন কাসীর কোনো হাদীসগ্রন্থের নাম না নিয়ে একটি হাদীস আনেন। সহীহ মুসলিমে (২৫৩১) আবু মূসা আশআরী (রাঃ) থেকে তা বর্ণিত আছে। তিনি বলেন, নবী ﷺ আকাশের দিকে মাথা তুললেন এবং বললেন: নক্ষত্রগুলো আকাশের জন্য নিরাপত্তা। নক্ষত্র চলে গেলে আকাশের উপর আসবে, যার ওয়াদা তাকে দেওয়া হয়েছে। আমি আমার সাহাবীদের জন্য নিরাপত্তা। আমি চলে গেলে আমার সাহাবীদের উপর আসবে, যার ওয়াদা তাদের দেওয়া হয়েছে। আর আমার সাহাবীরা আমার উম্মতের জন্য নিরাপত্তা। সাহাবীরা চলে গেলে আমার উম্মতের উপর আসবে, যার ওয়াদা তাদের দেওয়া হয়েছে (আমাদের অনুবাদ)।"
          },
          {
            "en": "Ibn Kathir quotes only the first two lines. Muslim gives no grading beyond placing it in his Sahih, and the hadith's wording does not mention this verse; the link is Ibn Kathir's, set beside the reading of al-Hasan and Qatada. Read alongside that reading, the pair says something tender about the Prophet ﷺ: his presence was a protection, and what was held back while he lived was not shown to him. What was promised is not spelled out, and is not filled in here.",
            "bn": "ইবন কাসীর শুধু প্রথম দুই অংশ উদ্ধৃত করেন। মুসলিম এটাকে নিজের সহীহ গ্রন্থে রাখা ছাড়া আলাদা কোনো মান উল্লেখ করেননি। হাদীসের ভাষায় এই আয়াতের কোনো উল্লেখ নেই। সংযোগটা ইবন কাসীরের, যা তিনি হাসান ও কাতাদার মতের পাশে রেখেছেন। সেই মতের সঙ্গে মিলিয়ে পড়লে দুই আয়াত নবী ﷺ সম্পর্কে একটি কোমল কথা বলে। তাঁর উপস্থিতি ছিল রক্ষাকবচ, আর তাঁর জীবদ্দশায় যা ঠেকিয়ে রাখা হয়েছিল, তা তাঁকে দেখানো হয়নি। কী ওয়াদা করা হয়েছিল, তা খুলে বলা হয়নি, আর এখানেও সে ফাঁক পূরণ করা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sooner or Later, by Wisdom",
          "bn": "আগে বা পরে, হিকমত অনুযায়ী"
        },
        "p": [
          {
            "en": "Al-Qurtubi, for his part, closes his note with a saying he relays from Ibn Mas'ud, without naming a collection, on Allah's way with a community and its prophet. Its wording is not confirmed here, so it is only mentioned. A hadith on the same theme, in different words and from a different Companion, is in Sahih Muslim (2288), from Abu Musa al-Ash'ari. Muslim introduces its chain with the words I was told, from Abu Usama, and names Ibrahim ibn Sa'id al-Jawhari among those who narrated it from him. He does not attach it to this verse and gives it no separate grading.",
            "bn": "কুরতুবী তাঁর টীকা শেষ করেন ইবন মাসউদ (রাঃ) থেকে বর্ণিত একটি কথা দিয়ে, কোনো হাদীসগ্রন্থের নাম না নিয়ে। তার বিষয়: কোনো উম্মত ও তার নবীর ব্যাপারে আল্লাহর নিয়ম। সেই ভাষ্য এখানে নিশ্চিত হয়নি, তাই শুধু তার উল্লেখ রইল। একই বিষয়ে ভিন্ন ভাষায়, ভিন্ন সাহাবী থেকে একটি হাদীস আছে সহীহ মুসলিমে (২২৮৮), আবু মূসা আশআরী (রাঃ) থেকে। মুসলিম এর সনদ শুরু করেছেন এই কথায়: আবু উসামা থেকে আমাকে বর্ণনা করা হয়েছে। সঙ্গে জানিয়েছেন, আবু উসামা থেকে যাঁরা এটি বর্ণনা করেছেন, ইবরাহীম ইবন সাঈদ জাওহারী তাঁদের একজন। তিনি একে এই আয়াতের সঙ্গে যুক্ত করেননি, আর আলাদা কোনো মানও উল্লেখ করেননি।"
          },
          {
            "en": "Abu Musa reports the Prophet ﷺ as saying: When Allah, Mighty and Majestic, wills mercy for a community of His servants, He takes its prophet before it and makes him a forerunner who has gone ahead of it; and when He wills the destruction of a community, He punishes it while its prophet is alive, destroys it while he looks on, and cools his eye with its destruction, since they denied him and disobeyed his command (our translation). Its two halves sit close to the pair's two possibilities, though the hadith speaks generally and not about this verse.",
            "bn": "আবু মূসা (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: মহিমান্বিত ও প্রতাপশালী আল্লাহ যখন তাঁর বান্দাদের কোনো উম্মতের প্রতি রহমতের ইচ্ছা করেন, তখন তার আগেই তার নবীকে তুলে নেন এবং তাঁকে বানিয়ে দেন তাদের অগ্রগামী, যিনি তাদের আগে পৌঁছে গেছেন। আর যখন কোনো উম্মতের ধ্বংসের ইচ্ছা করেন, তখন তার নবী জীবিত থাকতেই তাদের শাস্তি দেন, নবীর চোখের সামনেই তাদের ধ্বংস করেন, আর তাদের ধ্বংস দিয়ে তাঁর চোখ জুড়িয়ে দেন, কারণ তারা তাঁকে অস্বীকার করেছিল আর তাঁর আদেশ অমান্য করেছিল (আমাদের অনুবাদ)। হাদীসের দুই অংশ এই দুই আয়াতের দুই সম্ভাবনার কাছাকাছি, যদিও হাদীসটি সাধারণ কথা বলছে, এই আয়াত নিয়ে নয়।"
          },
          {
            "en": "As-Sa'di, on 43:42, puts the matter in one line: We have full power over them, but that depends on what wisdom requires, whether to hasten it or to delay it; this is your state and the state of these deniers. Whether the Messenger ﷺ is taken first or lives to see the end of those who denied him is neither chance nor neglect. It follows a wisdom that the one who waits is not asked to see, only to trust.",
            "bn": "৪৩:৪২ আয়াতে সা'দী পুরো বিষয়টা একটি বাক্যে বলেন: তাদের উপর আমার পূর্ণ ক্ষমতা আছে, তবে তা নির্ভর করে হিকমত কী চায় তার উপর, শাস্তি এগিয়ে আনা নাকি পিছিয়ে রাখা। এটাই আপনার অবস্থা, আর এই অস্বীকারকারীদের অবস্থা। রাসূল ﷺ-কে আগে তুলে নেওয়া হবে, নাকি তিনি বেঁচে থেকে অস্বীকারকারীদের পরিণতি দেখবেন, এর কোনোটাই কাকতালীয় নয়, অবহেলাও নয়। এর পেছনে আছে এমন হিকমত, যা দেখার দায় অপেক্ষমাণ মানুষের নয়। তার কাজ শুধু ভরসা রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ending Left With Him",
          "bn": "শেষটা তাঁর হাতেই রইল"
        },
        "p": [
          {
            "en": "This needs saying plainly. On at-Tabari's preferred reading the pair speaks of the deniers of Quraysh who opposed the Prophet ﷺ in his lifetime, and of what Allah did with them; on the other reading it speaks of what came to his community after him. Either way it describes what the text describes. The retribution in it is Allah's, and it licenses nothing against any living person or community. It gives no one the role of carrying out muntaqimun, and it is no key to any present-day political contest.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাবারীর পছন্দের মত অনুযায়ী দুই আয়াত সেই কুরাইশ অস্বীকারকারীদের কথা বলে, যারা নবী ﷺ-এর জীবদ্দশায় তাঁর বিরোধিতা করেছিল, আর আল্লাহ তাদের সঙ্গে যা করেছেন তার কথা। অন্য মত অনুযায়ী এখানে আছে তাঁর পরে তাঁর উম্মতের উপর যা এসেছিল তার কথা। দুই অবস্থাতেই আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে। এখানে প্রতিশোধ আল্লাহর। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। মুনতাকিমূন বাস্তবায়নের ভার এটা কাউকে দেয় না, আর আজকের কোনো রাজনৈতিক দ্বন্দ্বের ব্যাখ্যাও এতে নেই।"
          },
          {
            "en": "What the pair offers the reader is the shape of the Prophet's ﷺ comfort. In 43:40 he was told that making the deaf hear was not his to do; here he is told that the ending is not his to see. Both lift from him a weight that was never his to carry. As-Sa'di closes his note with the words this is your state and the state of these deniers, and the next verse, 43:43, turns to the Prophet's own task: hold fast to what has been revealed to you.",
            "bn": "এই দুই আয়াত পাঠকের সামনে নবী ﷺ-এর সান্ত্বনার একটি ছবি তুলে ধরে। ৪৩:৪০ আয়াতে তাঁকে বলা হয়েছিল, বধিরকে শোনানো তাঁর কাজ নয়। এখানে বলা হচ্ছে, শেষটা দেখাও তাঁর দায়িত্ব নয়। দুটো কথাই তাঁর কাঁধ থেকে এমন বোঝা নামিয়ে দেয়, যা বহন করার দায় কখনো তাঁর ছিল না। সা'দী তাঁর টীকা শেষ করেন এই কথায়: এটাই আপনার অবস্থা, আর এই অস্বীকারকারীদের অবস্থা। পরের আয়াত, ৪৩:৪৩, ফিরে যায় নবীর নিজের কাজে: আপনার প্রতি যা ওহী করা হয়েছে, তা দৃঢ়ভাবে আঁকড়ে ধরুন।"
          },
          {
            "en": "The same shape fits smaller lives. A parent, a teacher, anyone who calls others to good often works without a promise of seeing the result, and some wrongs seem to go unanswered for a lifetime. The pair teaches neither impatience nor indifference. The reckoning is certain, the power behind it is complete, and the hour is chosen by wisdom. What stays in the servant's hands is his own steadiness on the path, and the restraint not to appoint himself the one who settles accounts that Allah has kept for Himself.",
            "bn": "ছোট ছোট জীবনেও একই ছবি খাটে। মা-বাবা, শিক্ষক, কিংবা যে-ই মানুষকে ভালোর দিকে ডাকেন, তিনি প্রায়ই কাজ করেন ফল দেখার কোনো নিশ্চয়তা ছাড়া। কিছু অন্যায় তো সারা জীবনেও জবাব পায় না বলে মনে হয়। এই দুই আয়াত অধৈর্য শেখায় না, উদাসীনতাও না। হিসাব নিশ্চিত, তার পেছনের ক্ষমতা পূর্ণ, আর সময় ঠিক হয় হিকমত দিয়ে। বান্দার হাতে থাকে শুধু নিজের পথে অটল থাকা। আর এই সংযম যে, যে হিসাব আল্লাহ নিজের জন্য রেখেছেন, তা মেটানোর দায়িত্ব সে নিজের কাঁধে তুলে নেবে না।"
          }
        ]
      }
    ]
  },
  "43:44": {
    "sections": [
      {
        "h": {
          "en": "What Is Held, and Why",
          "bn": "যা আঁকড়ে ধরা, তার পরিচয়"
        },
        "p": [
          {
            "en": "Verse 43:43 ends with a command and a reassurance: hold fast to what is revealed to you, for you are on a straight path. Verse 43:44 then says what that revelation is, in six Arabic words: wa-innahu la-dhikrun laka wa-li-qawmika, wa-sawfa tus'alun. And indeed it is a dhikr for you and for your people, and you will be questioned. At-Tabari draws the link himself. He glosses the pronoun as this Qur'an revealed to you, O Muhammad, the one We commanded you to hold fast to.",
            "bn": "৪৩:৪৩ আয়াত শেষ হয় একটি আদেশ আর একটি আশ্বাসে: তোমার প্রতি যা ওহী করা হয় তা আঁকড়ে ধরো, তুমি তো সরল পথেই আছ। তারপর ৪৩:৪৪ আয়াত ছয়টি আরবি শব্দে জানায়, সেই ওহী আসলে কী: ওয়া ইন্নাহু লাযিকরুল লাকা ওয়া লিকাওমিকা, ওয়া সাওফা তুসআলূন। নিশ্চয়ই এটি তোমার ও তোমার কওমের জন্য জিকর, আর তোমাদের জিজ্ঞেস করা হবে। দুই আয়াতের যোগসূত্র তাবারী নিজেই দেখিয়ে দেন। তাঁর ব্যাখ্যায় 'এটি' মানে এই কুরআন, হে মুহাম্মাদ, যা তোমার প্রতি ওহী করা হয়েছে এবং যা আঁকড়ে ধরার আদেশ তোমাকে দেওয়া হয়েছে।"
          },
          {
            "en": "The verse has two halves, read as one thought. The first names what the Qur'an is to the Prophet ﷺ and his people; the second says what follows from receiving it: a question. The key word of the first half, dhikr, carries more than one meaning, and the commentators divide over which leads here. The second half leaves the object of the question unstated, and they supply it in slightly different ways.",
            "bn": "আয়াতের দুটি অংশ, কিন্তু ভাবনা একটাই। প্রথম অংশ বলে, নবী ﷺ ও তাঁর কওমের কাছে কুরআন কী। দ্বিতীয় অংশ বলে, তা পাওয়ার পর কী আসে: একটি প্রশ্ন। প্রথম অংশের মূল শব্দ জিকর। এর একাধিক অর্থ আছে, আর এখানে কোনটি প্রধান, তা নিয়ে তাফসীরকারদের মত ভিন্ন। দ্বিতীয় অংশে কী নিয়ে প্রশ্ন, আয়াত তা খুলে বলেনি। তাফসীরকারেরা সেই ফাঁক পূরণ করেছেন কিছুটা ভিন্ন ভিন্ন ভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhikr Read as Sharaf",
          "bn": "জিকর মানে শারাফ"
        },
        "p": [
          {
            "en": "The first reading takes dhikr as sharaf, honour. Ibn Kathir lists it under Ibn Abbas, Mujahid, Qatada, as-Suddi and Ibn Zayd, and notes that at-Tabari chose it and related no other. At-Tabari's own paraphrase confirms this: the Qur'an is an honour for you and for your people of Quraysh. Among his narrations, Ibn Abbas says plainly that the Qur'an is an honour for you, and as-Suddi says an honour for you and your people, meaning the Qur'an. Al-Baghawi, al-Muyassar and al-Qurtubi open with the same gloss.",
            "bn": "প্রথম ব্যাখ্যায় জিকর মানে শারাফ, অর্থাৎ সম্মান। ইবন কাসীর এ মতটি উল্লেখ করেন ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, সুদ্দী ও ইবন যায়দের নামে। তিনি আরও জানান, ইবন জারীর তাবারী এটিকেই গ্রহণ করেছেন এবং অন্য কোনো মত উল্লেখই করেননি। তাবারীর নিজের ব্যাখ্যাও তাই বলে: কুরআন তোমার জন্য সম্মান, আর কুরাইশ থেকে তোমার কওমের জন্যও। তাঁর বর্ণনাগুলোতে ইবন আব্বাস (রাঃ) সোজাসুজি বলেন, কুরআন তোমার জন্য সম্মান। সুদ্দী বলেন, তোমার ও তোমার কওমের জন্য সম্মান, অর্থাৎ কুরআন। বাগাভী, মুয়াসসার ও কুরতুবীও শুরু করেন এই ব্যাখ্যা দিয়ে।"
          },
          {
            "en": "Mujahid's narration in at-Tabari gives the honour a concrete picture. A man is asked: who are you? He says: of the Arabs. Which Arabs? Of Quraysh. The dhikr here is being known and named, a people whose name now travels with the Book. Ma'arif al-Qur'an reads the word the same way, as a good name or good fame, and calls the Qur'an a matter of great honour and good fame for the Prophet ﷺ and his people. Ibn Zayd's line in at-Tabari widens it a little: were not prophethood and the Qur'an a dhikr for him and his people?",
            "bn": "তাবারীর বর্ণনায় মুজাহিদের কথাটি এই সম্মানের একটা জীবন্ত ছবি আঁকে। একজনকে জিজ্ঞেস করা হয়, তুমি কে? সে বলে, আরবদের একজন। কোন আরব? কুরাইশের। এখানে জিকর মানে পরিচিতি, নাম ছড়িয়ে পড়া। এমন এক জাতি, যাদের নাম এখন কিতাবের সঙ্গে সঙ্গে চলে। মাআরিফুল কুরআনও শব্দটিকে এভাবেই পড়ে: সুনাম, সুখ্যাতি। তার ভাষায় কুরআন নবী ﷺ ও তাঁর কওমের জন্য বিরাট সম্মান ও সুনামের বিষয়। তাবারীতে ইবন যায়দের কথাটি পরিধি একটু বাড়ায়: নবুওয়াত আর তাঁর নবীর প্রতি নাযিল হওয়া কুরআন কি তাঁর ও তাঁর কওমের জন্য জিকর ছিল না?"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi support the gloss from 21:10, Indeed We have sent down to you a Book in which is your dhikr, and gloss that dhikr too as your honour. One detail in Ibn Kathir's list: at-Tabari's own narration from Qatada says only that the dhikr is this Qur'an, without the word honour. The reading is well attested, but it is one among several.",
            "bn": "বাগাভী ও কুরতুবী এ ব্যাখ্যার পক্ষে আনেন ২১:১০: আমি তো তোমাদের প্রতি এমন কিতাব নাযিল করেছি, যাতে আছে তোমাদের জিকর। সেখানকার জিকরকেও তাঁরা 'তোমাদের সম্মান' বলে ব্যাখ্যা করেন। ইবন কাসীরের তালিকায় একটা খুঁটিনাটি লক্ষ করার মতো। তাবারীতে কাতাদার নিজের বর্ণনা শুধু বলে, জিকর হলো এই কুরআন। সম্মান শব্দটি সেখানে নেই। ব্যাখ্যাটি সুপ্রতিষ্ঠিত, তবে কয়েকটির মধ্যে একটি মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhikr Read as Tadhkir",
          "bn": "জিকর মানে তাযকীর"
        },
        "p": [
          {
            "en": "The second reading takes dhikr as tadhkir, a reminder. Ibn Kathir gives it under the words it was said: a reminder for you and your people. He adds that singling them out does not exclude anyone else, and he cites two verses for the pattern: 21:10, the Book in which is your dhikr, and 26:214, warn your nearest kinsfolk. On this reading they are addressed first because they were nearest, not because the message stopped with them. Al-Qurtubi records two close variants.",
            "bn": "দ্বিতীয় ব্যাখ্যায় জিকর মানে তাযকীর, অর্থাৎ উপদেশ, মনে করিয়ে দেওয়া। ইবন কাসীর এটি আনেন 'বলা হয়েছে' কথাটি দিয়ে: এটি তোমার ও তোমার কওমের জন্য উপদেশ। তিনি যোগ করেন, তাদের আলাদা করে উল্লেখ করায় অন্যরা বাদ পড়ে না। এ ধরনের বাক্যরীতির নজির হিসেবে তিনি দুটি আয়াত আনেন। ২১:১০, যে কিতাবে আছে তোমাদের জিকর, আর ২৬:২১৪, তোমার নিকটাত্মীয়দের সতর্ক করো। এ ব্যাখ্যায় তাদের আগে সম্বোধন করা হয়েছে কারণ তারাই ছিল সবচেয়ে কাছে, বার্তাটা তাদের কাছে এসে থেমে গেছে বলে নয়। কুরতুবী এর কাছাকাছি আরও দুটি মত উল্লেখ করেন।"
          },
          {
            "en": "In al-Qurtubi's first variant the dhikr is a bayan, a clear account for you and your community of what you need. In his second it is a tadhkira by which you are reminded of the matter of religion and act on it. As-Sa'di does not choose. He holds both meanings at once: the Qur'an is a pride for you, a noble distinction and a blessing beyond measure, and it also reminds you of the good of this world and the next, urges you towards it, reminds you of evil and makes you fear it.",
            "bn": "কুরতুবীর প্রথম মতে জিকর মানে বায়ান: তোমার ও তোমার উম্মতের যা প্রয়োজন, তার সুস্পষ্ট বিবরণ। দ্বিতীয় মতে তা তাযকিরা: যার মাধ্যমে তোমরা দ্বীনের কথা মনে রাখো আর সে অনুযায়ী আমল করো। সা'দী কোনো একটিকে বেছে নেন না, দুটি অর্থই একসঙ্গে ধরে রাখেন। তাঁর ভাষায় কুরআন তোমাদের গর্ব, মহান মর্যাদা, এমন নিয়ামত যার পরিমাপ করা যায় না। আবার এটি তোমাদের দুনিয়া ও আখিরাতের কল্যাণের কথা মনে করিয়ে দেয়, সেদিকে উৎসাহ দেয়। মন্দের কথাও মনে করিয়ে দেয়, আর তা থেকে ভয় দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Tongue, Their Burden",
          "bn": "তাদের ভাষা, তাদের দায়"
        },
        "p": [
          {
            "en": "Those who read dhikr as honour also explain where the honour came from. Ibn Kathir, under it was said, and al-Muyassar give the same reason: the Qur'an was revealed in their language. Then both draw the same consequence in nearly the same words. Because of that, they are the people who understand it best, and so they ought to be the most upright in holding to it and the most active in doing what it requires. The honour, in other words, arrives already carrying a duty. Understanding more means being expected to do more.",
            "bn": "যাঁরা জিকরকে সম্মান অর্থে পড়েন, তাঁরা এ-ও ব্যাখ্যা করেন যে সম্মানটা এল কোথা থেকে। ইবন কাসীর 'বলা হয়েছে' কথাটি দিয়ে, আর মুয়াসসার একই কারণ দেখান: কুরআন নাযিল হয়েছে তাদেরই ভাষায়। তারপর দুজনেই প্রায় একই শব্দে একই সিদ্ধান্ত টানেন। এ কারণে কুরআন সবচেয়ে ভালো বোঝে তারাই। তাই কুরআন আঁকড়ে থাকায় তাদেরই সবচেয়ে অবিচল হওয়া উচিত, এর দাবি পূরণে সবচেয়ে বেশি আমলকারী হওয়া উচিত। অর্থাৎ সম্মানটা আসার সময়ই সঙ্গে নিয়ে আসে একটা দায়িত্ব। যে বেশি বোঝে, তার কাছে প্রত্যাশাও বেশি।"
          },
          {
            "en": "Ibn Kathir names who actually lived up to it: so were the best and choicest of them, the sincere among the first Muhajirun who came early, and those who resembled and followed them. His measure is not birth into Quraysh but early, sincere response. Al-Qurtubi adds a second ground for the honour: the Qur'an came down in their tongue and upon a man from among them. People of every language who believed then needed their tongue to reach the meaning of its commands, prohibitions and reports, and he says this is why it is called Arabic.",
            "bn": "কারা আসলে এই দায় পূরণ করেছিলেন, ইবন কাসীর তা-ও বলে দেন: তাদের মধ্যে যাঁরা শ্রেষ্ঠ ও বাছাই করা, অর্থাৎ প্রথম দিকের একনিষ্ঠ মুহাজিররা, আর যাঁরা তাঁদের মতো হয়েছেন ও তাঁদের অনুসরণ করেছেন, তাঁরা এমনই ছিলেন। তাঁর মাপকাঠি কুরাইশে জন্ম নেওয়া নয়, বরং আগেভাগে আন্তরিকভাবে সাড়া দেওয়া। কুরতুবী সম্মানের আরেকটি কারণ যোগ করেন। কুরআন নাযিল হয়েছে তাদের ভাষায়, আর তাদেরই একজন মানুষের উপর। তাই ঈমান আনা প্রত্যেক ভাষার মানুষকে কুরআনের আদেশ, নিষেধ আর সংবাদের অর্থ বুঝতে তাদের ভাষার দ্বারস্থ হতে হয়েছে। কুরতুবী বলেন, এ কারণেই একে আরবি বলা হয়।"
          },
          {
            "en": "Al-Baghawi brings Mujahid's view in a wider form. The people are the Arabs, and the Qur'an is an honour for them since it came down in their language; that honour then narrows to the nearer circles among them, until the largest share is said to fall to Quraysh and Banu Hashim. He then records, as it was said, a reading that moves the honour off lineage altogether. The dhikr is an honour for you through the wisdom He gave you, and for your people, the believers, through the guidance by which Allah guided them. On that reading the honour of the people is faith.",
            "bn": "বাগাভী মুজাহিদের মতটি আনেন আরেকটু বিস্তৃত রূপে। কওম মানে আরবরা। কুরআন তাদের ভাষায় নাযিল হয়েছে বলে তা তাদের জন্য সম্মান। তারপর সেই সম্মান ক্রমে সরু হয়ে আসে আরও কাছের গোষ্ঠীগুলোর দিকে, শেষে সবচেয়ে বড় অংশটি পড়ে কুরাইশ ও বনু হাশিমের ভাগে। এরপর বাগাভী 'বলা হয়েছে' দিয়ে এমন একটি ব্যাখ্যা উল্লেখ করেন, যা সম্মানকে বংশ থেকে পুরোপুরি সরিয়ে আনে। জিকর তোমার জন্য সম্মান, আল্লাহ তোমাকে যে হিকমত দিয়েছেন তার মাধ্যমে। আর তোমার কওম, অর্থাৎ মুমিনদের জন্য সম্মান, আল্লাহ যে হিদায়াত দিয়ে তাদের পথ দেখিয়েছেন তার মাধ্যমে। এ ব্যাখ্যায় কওমের সম্মান হলো ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Which People Is Meant",
          "bn": "কোন কওমের কথা"
        },
        "p": [
          {
            "en": "The word qawm, your people, raises its own question, and al-Qurtubi reports al-Mawardi's division of it into two views. The first: your people are those of your community who follow you. Al-Mawardi attributes this to Qatada, and ath-Tha'labi reports it from al-Hasan. The second: your people are Quraysh, so that when it is asked of a man, who is he from, the answer comes, from the Arabs, and from which Arabs, from Quraysh. This second view is Mujahid's, the same exchange at-Tabari narrates from him. Both views are kept here as al-Qurtubi keeps them.",
            "bn": "কওম, অর্থাৎ 'তোমার কওম' শব্দটি নিজেই একটা প্রশ্ন তোলে। কুরতুবী এ বিষয়ে মাওয়ারদীর করা দুই ভাগের কথা জানান। প্রথম মত: তোমার কওম মানে তোমার উম্মতের মধ্যে যারা তোমার অনুসরণ করে। মাওয়ারদী এ মত কাতাদার বলে উল্লেখ করেন, আর সা'লাবী তা বর্ণনা করেন হাসান থেকে। দ্বিতীয় মত: তোমার কওম মানে কুরাইশ। কাউকে নিয়ে জিজ্ঞেস করা হবে, এ লোক কাদের? জবাব আসবে, আরবদের। কোন আরবদের? কুরাইশের। এ মত মুজাহিদের, তাবারী তাঁর থেকে ঠিক এই কথোপকথনটিই বর্ণনা করেছেন। কুরতুবী দুটি মতই রেখেছেন, এখানেও দুটিই রাখা হলো।"
          },
          {
            "en": "Then al-Qurtubi gives his own judgement, and it is the sentence this verse most needs: the sound view is that it is an honour for whoever acts on it, whether of Quraysh or of others. Ma'arif al-Qur'an reports the same position from al-Qurtubi in its own words, against those who took your people to mean Quraysh alone and drew from it the superiority of Quraysh: the honour belongs to the whole community of the Prophet ﷺ, irrespective of colour or race. He defers the fuller treatment to al-Hujurat.",
            "bn": "এরপর কুরতুবী নিজের সিদ্ধান্ত জানান, আর এ আয়াতের জন্য সবচেয়ে জরুরি কথাটি সেখানেই: সঠিক মত হলো, যে-ই এর উপর আমল করে, এটি তার জন্য সম্মান, সে কুরাইশের হোক বা অন্য কারও। মাআরিফুল কুরআন কুরতুবী থেকে একই অবস্থান নিজের ভাষায় তুলে ধরে। কেউ কেউ 'তোমার কওম' বলতে শুধু কুরাইশ বুঝেছেন এবং এ থেকে কুরাইশের শ্রেষ্ঠত্ব প্রমাণ করতে চেয়েছেন। মাআরিফ বলে, এর বিপরীতে সঠিক কথা হলো, সম্মানটা নবী ﷺ-এর গোটা উম্মতের, বর্ণ বা জাতি যা-ই হোক। বিস্তারিত আলোচনার জন্য কুরতুবী পাঠককে পাঠান সূরা হুজুরাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "This Matter Is in Quraysh",
          "bn": "এ বিষয়টি কুরাইশে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further readings, each as it was said. One takes the dhikr to be the caliphate, which belongs to Quraysh, and supports it with a saying of the Prophet ﷺ about people following Quraysh in this matter, which he quotes without naming a collection. The other, from Malik through a report al-Mawardi and ath-Tha'labi carry, takes it to be a man's saying, my father told me from his father. Al-Qurtubi then weighs them: the stronger view is that the Qur'an is meant, because the whole passage is built on it and returns to it.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন, দুটিই 'বলা হয়েছে' দিয়ে। একটি মতে জিকর মানে খিলাফত, যা কুরাইশের মধ্যে থাকবে। এর পক্ষে তিনি নবী ﷺ-এর একটি বাণী আনেন, এ বিষয়ে মানুষের কুরাইশকে অনুসরণ করা নিয়ে। কোন হাদীসগ্রন্থের বর্ণনা, তা তিনি উল্লেখ করেননি। অন্য মতটি ইমাম মালিকের, মাওয়ারদী ও সা'লাবীর বর্ণিত একটি সূত্রে: জিকর মানে কারও এ কথা বলতে পারা যে, আমার বাবা তাঁর বাবা থেকে আমাকে বর্ণনা করেছেন। তারপর কুরতুবী মতগুলো ওজন করেন। তাঁর মতে শক্তিশালী কথা হলো, এখানে কুরআনই উদ্দেশ্য। কারণ গোটা আলোচনা কুরআনকে ঘিরেই গড়ে উঠেছে, আর শেষে কুরআনেই ফিরে এসেছে।"
          },
          {
            "en": "Al-Baghawi places a hadith here, through a chain that runs through al-Bukhari, and Ibn Kathir notes that he did so. In Sahih al-Bukhari (3500), Mu'awiya, angered by talk that a king would arise from Qahtan, said he had heard the Messenger of Allah ﷺ say: This matter is in Quraysh; no one shows them hostility but that Allah throws him on his face, as long as they establish the religion. It stands in al-Bukhari's Sahih, and al-Bukhari gives the same report with the same chain under 7139.",
            "bn": "বাগাভী এখানে একটি হাদীস আনেন, এমন এক সনদে যা ইমাম বুখারীর মধ্য দিয়ে গেছে। ইবন কাসীরও উল্লেখ করেন যে বাগাভী এ হাদীস এখানে এনেছেন। সহীহ বুখারীতে (৩৫০০) আছে: কাহতান গোত্র থেকে একজন রাজা আসবে, এমন কথা শুনে মুআবিয়া (রাঃ) রেগে যান। তিনি বলেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: এ বিষয়টি কুরাইশের মধ্যে। যে-ই তাদের সঙ্গে শত্রুতা করবে, আল্লাহ তাকে উপুড় করে ফেলে দেবেন, যতদিন তারা দ্বীন কায়েম রাখে। হাদীসটি বুখারীর সহীহ গ্রন্থের, আর একই সনদে একই বর্ণনা বুখারী ৭১৩৯ নম্বরেও এনেছেন।"
          },
          {
            "en": "Two things should be said plainly about this narration. It speaks of this matter, leadership, and it does not mention this verse; it is a general narration that al-Baghawi set beside the verse, not a report of why the verse came down. And its own last clause carries a condition: as long as they establish the religion. Even where a tafsir links the verse with Quraysh, the hadith it brings ties standing to keeping the religion, not to descent alone.",
            "bn": "এই বর্ণনা সম্পর্কে দুটি কথা সোজাসুজি বলা দরকার। এর বিষয় 'এই ব্যাপারটি', অর্থাৎ নেতৃত্ব। এ আয়াতের কথা হাদীসে নেই। এটি একটি সাধারণ বর্ণনা, যা বাগাভী আয়াতের পাশে রেখেছেন। আয়াত কেন নাযিল হলো, সে বর্ণনা এটি নয়। দ্বিতীয়ত, হাদীসের শেষ বাক্যেই একটা শর্ত আছে: যতদিন তারা দ্বীন কায়েম রাখে। কোনো তাফসীর আয়াতটিকে কুরাইশের সঙ্গে যুক্ত করলেও, সেখানে আনা হাদীসটি মর্যাদাকে বাঁধে দ্বীন কায়েম রাখার সঙ্গে, শুধু বংশের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour That Rests on Deeds",
          "bn": "আমলের উপর দাঁড়ানো মর্যাদা"
        },
        "p": [
          {
            "en": "This needs saying without hedging. The verse gives no licence for pride of race, tribe, language or ancestry, and no ground for ranking any people above another by birth. Whatever honour it speaks of came with the Qur'an, not before it, and the commentators who give its ground tie it to acting on the Book. Ibn Kathir and al-Muyassar make the nearest hearers the most obliged; al-Qurtubi calls it an honour for whoever acts on it, of Quraysh or not. Honour lies in acting on it, and nowhere else.",
            "bn": "কথাটা কোনো দ্বিধা ছাড়াই বলা দরকার। বর্ণ, গোত্র, ভাষা বা বংশ নিয়ে গর্ব করার কোনো অনুমতি এ আয়াত দেয় না। জন্মের ভিত্তিতে এক জাতিকে আরেক জাতির উপরে বসানোর কোনো ভিত্তিও এতে নেই। আয়াত যে সম্মানের কথা বলে, তা এসেছে কুরআনের সঙ্গে, কুরআনের আগে নয়। আর যে তাফসীরকারেরা এর কারণ ব্যাখ্যা করেছেন, তাঁরা সেই সম্মানকে বেঁধেছেন কিতাব অনুযায়ী আমলের সঙ্গে। ইবন কাসীর ও মুয়াসসারের কাছে সবচেয়ে কাছের শ্রোতারাই সবচেয়ে বেশি দায়বদ্ধ। কুরতুবীর কাছে এটি সম্মান তার, যে এর উপর আমল করে, কুরাইশের হোক বা না হোক। সম্মান আছে এর উপর আমলে, অন্য কোথাও নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a narrower lesson about reputation itself. It reports that ar-Razi concluded from this verse that a good name is desirable, since Allah mentions it as a favour, and it recalls the prayer of Ibrahim (AS) in 26:84 for a truthful mention among later generations. Then it sets a limit. A good name is praiseworthy only when it comes as the natural result of good deeds. When good deeds are done for the sake of fame, they become riya', showing off, which cancels their reward and is itself a grave sin.",
            "bn": "মাআরিফুল কুরআন সুনাম বিষয়ে আরও নির্দিষ্ট একটি শিক্ষা টানে। সে জানায়, ইমাম রাযী এ আয়াত থেকে সিদ্ধান্তে এসেছেন যে সুনাম কাম্য জিনিস, কারণ আল্লাহ একে অনুগ্রহ হিসেবে উল্লেখ করেছেন। সঙ্গে মনে করিয়ে দেয় ইবরাহীম (আঃ)-এর দোয়া, ২৬:৮৪: পরবর্তীদের মধ্যে আমার সত্য সুনাম রাখো। তারপর একটা সীমা টেনে দেয়। সুনাম প্রশংসনীয় কেবল তখনই, যখন তা নেক আমলের স্বাভাবিক ফল হিসেবে আসে। নাম কামানোর জন্য যদি নেক আমল করা হয়, তবে তা হয়ে যায় রিয়া, লোক দেখানো। রিয়া আমলের সওয়াব নষ্ট করে দেয়, আর নিজেই এক কবীরা গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About Acting, Asked About Thanks",
          "bn": "আমলের প্রশ্ন, শুকরিয়ার প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa-sawfa tus'alun: and you will be questioned. The verb is plural and passive, and the verse leaves its object unstated. At-Tabari supplies it as action: your Lord will ask you and them about what you did with it, whether you acted on what He commanded in it and stopped at what He forbade. Ibn Kathir's wording is close: about this Qur'an, how you were in acting on it and in answering its call. Al-Baghawi joins action to thanks: about its right and the fulfilment of its gratitude, and what is binding on you of upholding it.",
            "bn": "ওয়া সাওফা তুসআলূন: আর তোমাদের জিজ্ঞেস করা হবে। ক্রিয়াটি বহুবচন, কর্মবাচ্য, আর কী নিয়ে প্রশ্ন, আয়াত তা বলে না। তাবারী ফাঁকটা পূরণ করেন আমল দিয়ে। তোমার রব তোমাকে ও তাদের জিজ্ঞেস করবেন, এ কুরআন নিয়ে তোমরা কী করেছ। এর আদেশ মেনেছ কি না, এর নিষেধে থেমেছ কি না। ইবন কাসীরের কথাও কাছাকাছি: এ কুরআন সম্পর্কে, এর উপর আমলে আর এর ডাকে সাড়া দেওয়ায় তোমরা কেমন ছিলে। বাগাভী আমল আর শুকরিয়া একসঙ্গে বলেন: এর হক আর এর শুকরিয়া আদায় সম্পর্কে, এবং এর হক পালনে তোমাদের উপর যা জরুরি ছিল সে বিষয়ে।"
          },
          {
            "en": "Others supply it as thanks. Al-Muyassar: you and those with you will be asked about gratitude to Allah for it and about acting on it. Al-Qurtubi gives gratitude as the view of Muqatil and al-Farra', reports from Ibn Jurayj that you and those with you will be asked about what came to you, and concludes that the meanings are close. As-Sa'di frames it as a fork: did you uphold it and so rise and benefit, or not, so that it becomes a proof against you and ingratitude for the blessing?",
            "bn": "অন্যরা ফাঁকটা পূরণ করেন শুকরিয়া দিয়ে। মুয়াসসার বলে: তোমাকে ও তোমার সঙ্গীদের জিজ্ঞেস করা হবে এর জন্য আল্লাহর শুকরিয়া আর এর উপর আমল নিয়ে। কুরতুবী শুকরিয়ার মতটি উল্লেখ করেন মুকাতিল ও ফাররার নামে। ইবন জুরাইজ থেকে তিনি বর্ণনা করেন: তোমাকে ও তোমার সঙ্গীদের জিজ্ঞেস করা হবে, তোমাকে যা দেওয়া হয়েছে সে সম্পর্কে। তারপর তাঁর সিদ্ধান্ত, অর্থগুলো কাছাকাছি। সা'দী একে দুটি পথে ভাগ করেন। তোমরা কি এর হক আদায় করেছ, ফলে উঁচু হয়েছ আর উপকৃত হয়েছ? নাকি করোনি, ফলে এটি তোমাদের বিরুদ্ধে প্রমাণ হয়ে দাঁড়াবে, আর হবে এই নিয়ামতের না-শুকরি?"
          },
          {
            "en": "Read together, the two halves of the verse explain each other. The dhikr, whether honour or reminder, is given first, and the question follows in the same breath. As the commentators read it, the honour is not a possession that sits in a family, and the reminder is not a sound that passes once. Both are things one will answer for. The address began with the Prophet ﷺ and his people, and Ibn Kathir's note that naming them first excludes no one else carries the question on to everyone the Book reaches: what did you do with it?",
            "bn": "দুই অংশ একসঙ্গে পড়লে একটি অন্যটির ব্যাখ্যা হয়ে যায়। জিকর, তা সম্মান হোক বা উপদেশ, আগে দেওয়া হয়েছে। প্রশ্নটা এসেছে একই বাক্যে, ঠিক তার পরেই। তাফসীরকারদের পাঠে সম্মান কোনো পরিবারের ঘরে রাখা সম্পত্তি নয়। উপদেশও একবার কানে বেজে মিলিয়ে যাওয়া আওয়াজ নয়। দুটির জন্যই জবাব দিতে হবে। সম্বোধন শুরু হয়েছিল নবী ﷺ ও তাঁর কওমকে দিয়ে। ইবন কাসীর মনে করিয়ে দিয়েছেন, তাদের আগে উল্লেখ করায় অন্য কেউ বাদ পড়ে না। সেই সূত্রে প্রশ্নটা পৌঁছে যায় কিতাব যার কাছে পৌঁছেছে তার প্রত্যেকের কাছে: এটা নিয়ে তুমি কী করেছ?"
          }
        ]
      }
    ]
  },
  "43:47": {
    "sections": [
      {
        "h": {
          "en": "Named as His Before Shown",
          "bn": "দেখানোর আগেই তাঁর বলে ঘোষিত"
        },
        "p": [
          {
            "en": "Verse 43:46 opens a new scene in Surah az-Zukhruf. Wa-laqad arsalna Musa bi-ayatina: We sent Musa (AS) with Our signs to Pharaoh and his chiefs, and he said, I am the messenger of the Lord of the worlds. The next verse carries the story on in seven Arabic words: fa-lamma ja'ahum bi-ayatina idha hum minha yadhakun. But when he brought them Our signs, at once they laughed at them. The phrase bi-ayatina, with Our signs, stands in both verses. The signs are called Allah's own before they are shown, and before anyone laughs.",
            "bn": "৪৩:৪৬ আয়াতে সূরা যুখরুফে নতুন এক দৃশ্য শুরু হয়। ওয়া লাকাদ আরসালনা মূসা বিআয়াতিনা: আমি মূসা (আঃ)-কে আমার নিদর্শনসহ ফেরাউন ও তার সভাসদদের কাছে পাঠিয়েছিলাম। তিনি বললেন, আমি বিশ্বজগতের প্রতিপালকের রাসূল। পরের আয়াত মাত্র সাতটি আরবি শব্দে কাহিনিকে এগিয়ে নেয়: ফালাম্মা জাআহুম বিআয়াতিনা ইযা হুম মিনহা ইয়াদহাকূন। যখন তিনি আমার নিদর্শন নিয়ে তাদের কাছে এলেন, অমনি তারা সেগুলো নিয়ে হাসতে লাগল। বিআয়াতিনা, অর্থাৎ আমার নিদর্শনসহ, কথাটা দুই আয়াতেই আছে। দেখানোর আগেই, কেউ হাসার আগেই, নিদর্শনগুলোকে আল্লাহ নিজের বলে ঘোষণা করেছেন।"
          },
          {
            "en": "The sentence rests on a frame, fa-lamma ... idha hum: when one thing happened, then at once they did another. The same frame closes this episode three verses later, in 43:50, where the people break their word as soon as the affliction is lifted; it appears in almost the same words in 7:135. None of the commentaries consulted here on this verse comments on the particle idha itself, so this article goes no further than the text. The translation renders it at once, and the Qur'an sets both of the people's responses in the same mould.",
            "bn": "বাক্যটা দাঁড়িয়ে আছে একটি কাঠামোর উপর: ফালাম্মা ... ইযা হুম। যখন একটা ঘটনা ঘটল, অমনি তারা আরেকটা কাজ করে বসল। তিনটি আয়াত পরে, ৪৩:৫০ আয়াতে, এ পর্বটাও শেষ হয় একই কাঠামোয়। সেখানে শাস্তি সরে যেতেই তারা অঙ্গীকার ভাঙে। ৭:১৩৫ আয়াতেও প্রায় হুবহু একই শব্দ আছে। এ আয়াতের যে তাফসীরগুলো সামনে আছে, তার কোনোটিই ইযা শব্দটি নিয়ে আলাদা কিছু বলেনি। তাই এ লেখা আয়াতের শব্দের বাইরে যাবে না। অনুবাদে এর অর্থ এসেছে 'অমনি', আর কুরআন সম্প্রদায়টির দুটো আচরণকেই একই ছাঁচে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs of His Truthfulness",
          "bn": "সত্যবাদিতার দলিল"
        },
        "p": [
          {
            "en": "What were these signs? At-Tabari glosses bi-ayatina as bi-hujajina wa-adillatina, with Our arguments and Our proofs of the truth of what Musa (AS) said. He also names what that word was: a call to the oneness of Allah and to disowning the worship of other gods. Al-Muyassar describes them as al-bayyinat al-wadihat, clear evidences pointing to his truthfulness in his call. On both readings the signs are proofs, and what they prove is the message: that their bearer was sent by the Lord of the worlds.",
            "bn": "নিদর্শনগুলো কী ছিল? তাবারী বিআয়াতিনা-র ব্যাখ্যায় বলেন: আমার যুক্তি ও প্রমাণসহ, যা মূসা (আঃ)-এর কথার সত্যতা দেখিয়ে দেয়। সে কথা কী ছিল, তাও তিনি বলে দেন। আল্লাহর একত্বের দিকে আহ্বান, আর অন্য সব উপাস্যের ইবাদত থেকে সম্পর্ক ছিন্ন করার ডাক। মুয়াসসার এগুলোকে বলেছে স্পষ্ট প্রমাণ, যা তাঁর দাওয়াতের সত্যতার দিকে ইঙ্গিত করে। দুই ব্যাখ্যাতেই নিদর্শন মানে দলিল। আর দলিলগুলো প্রমাণ করে বার্তাটাকেই: যিনি এগুলো এনেছেন, তাঁকে বিশ্বজগতের প্রতিপালক পাঠিয়েছেন।"
          },
          {
            "en": "At-Tabari's account of that call ties the scene to the verse just before it. In 43:45 the Prophet ﷺ is told to ask the messengers sent before him whether Allah ever appointed gods besides the Most Merciful to be worshipped. Then Musa (AS) appears, and the message at-Tabari gives him is exactly that answer: worship Allah alone and disown every other god. The story does not change the subject. It shows one of those earlier messengers carrying the same word.",
            "bn": "তাবারী দাওয়াতের যে বিবরণ দেন, তা দৃশ্যটাকে ঠিক আগের আয়াতের সঙ্গে জুড়ে দেয়। ৪৩:৪৫ আয়াতে নবী ﷺ-কে বলা হয়েছে, আপনার আগে পাঠানো রাসূলদের জিজ্ঞেস করুন, আল্লাহ কি দয়াময়ের বদলে ইবাদতের জন্য অন্য কোনো ইলাহ ঠিক করেছিলেন? তারপরই আসেন মূসা (আঃ)। তাবারী তাঁর মুখে যে বার্তা দেখান, তা হুবহু সেই প্রশ্নের জবাব: শুধু আল্লাহর ইবাদত করো, আর সব উপাস্য থেকে সম্পর্ক ছিন্ন করো। কাহিনি এখানে প্রসঙ্গ বদলায় না। দেখায়, আগের সেই রাসূলদেরই একজন একই বাণী বয়ে এনেছিলেন।"
          },
          {
            "en": "Ibn Kathir, in the abridged English commentary on 43:46 to 43:50, gives names. Allah sent Musa (AS) with mighty signs, he says, such as his hand and his staff, and with other signs such as the flood, the locusts, the qummal, the frogs and the blood, and the loss of their crops and lives. He quotes 7:133 to 7:135 alongside. This article names no sign beyond his list, and the later ones belong to 43:48 onward. Here the verse needs only one fact: the signs reached the people, and laughter was their answer.",
            "bn": "ইবন কাসীর ৪৩:৪৬ থেকে ৪৩:৫০ আয়াতের সংক্ষিপ্ত ইংরেজি তাফসীরে নাম ধরে বলেছেন। তাঁর ভাষায়, আল্লাহ মূসা (আঃ)-কে পাঠিয়েছিলেন বড় বড় নিদর্শন দিয়ে, যেমন তাঁর হাত ও লাঠি। আরও ছিল প্লাবন, পঙ্গপাল, কুম্মাল, ব্যাঙ ও রক্ত, আর তাদের ফসল ও প্রাণহানি। সঙ্গে তিনি ৭:১৩৩ থেকে ৭:১৩৫ আয়াত উদ্ধৃত করেন। এ লেখা তাঁর তালিকার বাইরে কোনো নিদর্শনের নাম নেবে না। পরের নিদর্শনগুলোর আলোচনা ৪৩:৪৮ থেকে শুরু। এখানে আয়াতটির দরকার একটাই তথ্য: নিদর্শন তাদের কাছে পৌঁছেছিল, আর তাদের জবাব ছিল হাসি।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Signs, or the Bearer",
          "bn": "নিদর্শন নিয়ে, না বাহককে নিয়ে"
        },
        "p": [
          {
            "en": "The verse says minha yadhakun: they laughed at them, at the signs. At-Tabari keeps that object when he paraphrases: Pharaoh and his people laughed at what Musa (AS) brought them of the signs and the lessons, min al-ayat wa-l-'ibar. Al-Muyassar repeats the same phrase almost word for word. Al-Baghawi adds a single word of gloss after the verse: istihza'an, in mockery. On these readings the laughter is aimed at the proofs themselves, and the verse's own pronoun points the same way.",
            "bn": "আয়াতে আছে মিনহা ইয়াদহাকূন: তারা সেগুলো নিয়ে হাসল, অর্থাৎ নিদর্শনগুলো নিয়ে। তাবারী ব্যাখ্যায় এই লক্ষ্যটাই ধরে রাখেন। ফেরাউন ও তার লোকেরা হাসছিল মূসা (আঃ) যে নিদর্শন আর শিক্ষা নিয়ে এসেছিলেন সেগুলো নিয়ে। মুয়াসসার প্রায় হুবহু একই কথা বলে। বাগাভী আয়াতের পরে শুধু একটা শব্দ যোগ করেন: ইসতিহযাআন, অর্থাৎ বিদ্রূপ করে। এ ব্যাখ্যাগুলোতে হাসির নিশানা প্রমাণগুলো নিজেই, আর আয়াতের সর্বনামও সেদিকেই ইঙ্গিত করে।"
          },
          {
            "en": "Ibn Kathir's Arabic commentary widens the target. After the signs, he writes, they were too proud to follow them or submit to them; they called them lies, made a mockery of them, wa-dahiku mimman ja'ahum biha, and laughed at the one who had brought them. The abridged English carries the same line: they made fun of the message and laughed at the one who brought it. This is a difference of emphasis, not a dispute. One set of glosses keeps the verse's object, the signs; Ibn Kathir names the messenger as well.",
            "bn": "ইবন কাসীরের আরবি তাফসীর লক্ষ্যটাকে আরও বড় করে দেখায়। তিনি লেখেন, এত কিছুর পরও তারা অহংকারে সেগুলো মানতে ও সেগুলোর সামনে নত হতে অস্বীকার করল। সেগুলোকে মিথ্যা বলল, বিদ্রূপ করল, আর যিনি সেগুলো এনেছিলেন তাঁকে নিয়েও হাসল। সংক্ষিপ্ত ইংরেজি তাফসীরেও একই কথা: তারা বার্তাটা নিয়ে ঠাট্টা করেছিল, আর বাহককে নিয়ে হেসেছিল। এখানে বিরোধ নেই, আছে জোরের তফাত। একদল ব্যাখ্যা আয়াতের লক্ষ্য, অর্থাৎ নিদর্শনগুলোকেই ধরে রাখে। ইবন কাসীর সঙ্গে রাসূলের কথাও বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Glosses on the Laughter",
          "bn": "হাসির দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the laughter as istihza' wa-sukhriya, mockery and ridicule, and then gives its purpose as he reads it: yuhimuna atba'ahum, they made their followers imagine that those signs were sihr wa-takhyil, sorcery and illusion, and that they themselves were able to do the same. On his account the laughter faced outward, towards the people watching, and told them there was nothing here to take seriously. That is al-Qurtubi's reading of the scene. The verse itself records only the laughter.",
            "bn": "কুরতুবী হাসিটার ব্যাখ্যা দেন ইসতিহযা ও সুখরিয়া দিয়ে, অর্থাৎ বিদ্রূপ ও উপহাস। তারপর তাঁর বোঝাপড়া অনুযায়ী এর উদ্দেশ্যও বলেন। তারা অনুসারীদের মনে এই ধারণা ঢোকাত যে নিদর্শনগুলো জাদু আর চোখের ধাঁধা, আর তারা নিজেরাও এমন কিছু দেখাতে পারে। তাঁর বর্ণনায় হাসিটা ছিল বাইরের দিকে, যারা দেখছিল তাদের উদ্দেশে। বার্তাটা ছিল: এখানে গুরুত্ব দেওয়ার মতো কিছু নেই। এটা কুরতুবীর ব্যাখ্যা। আয়াত নিজে শুধু হাসির কথাই জানায়।"
          },
          {
            "en": "As-Sa'di puts the weight elsewhere. They rejected the signs and denied them, he writes, and mocked them, zulman wa-'uluwwan, out of wrongdoing and haughtiness. Then comes the clause that matters most for reading the episode: fa-lam yakun li-qusurin bi-l-ayat, wa-'adami wuduhin fiha. It was not because of any shortfall in the signs, nor any lack of clarity in them. Ibn Kathir's Arabic uses a related word: istakbaru, they were too proud to follow. None of the three places the fault in what Musa (AS) brought.",
            "bn": "সা'দী জোর দেন অন্য জায়গায়। তিনি লেখেন, তারা নিদর্শনগুলো প্রত্যাখ্যান করল, অস্বীকার করল আর বিদ্রূপ করল, জুলুম আর অহংকারের বশে। এরপর তিনি যে কথাটা যোগ করেন, পুরো ঘটনা বোঝার জন্য সেটাই সবচেয়ে জরুরি: এমনটা নিদর্শনের কোনো ঘাটতির কারণে হয়নি, সেগুলো অস্পষ্ট ছিল বলেও নয়। ইবন কাসীরের আরবি তাফসীরেও কাছাকাছি শব্দ আছে: ইসতাকবারূ, তারা অহংকার করে মানতে চায়নি। তিনজনের কেউই মূসা (আঃ)-এর আনা জিনিসে দোষ খোঁজেননি।"
          },
          {
            "en": "The two glosses sit side by side without contradicting each other. Al-Qurtubi foregrounds what the mockery did to the onlookers; as-Sa'di foregrounds the wrongdoing of those who mocked and the clarity of what they mocked. This article reports both as their readings and adds no motive of its own to the people in the story.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি থাকে, একটা আরেকটাকে খণ্ডন করে না। কুরতুবী সামনে আনেন দর্শকদের উপর বিদ্রূপের প্রভাব। সা'দী সামনে আনেন বিদ্রূপকারীদের জুলুম, আর যা নিয়ে বিদ্রূপ, তার স্পষ্টতা। এ লেখা দুটোকেই তাঁদের ব্যাখ্যা হিসেবে উল্লেখ করছে। কাহিনির লোকদের মনে কী ছিল, সে বিষয়ে নিজের পক্ষ থেকে কোনো অনুমান যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort for the Final Messenger",
          "bn": "শেষ নবীর জন্য সান্ত্বনা"
        },
        "p": [
          {
            "en": "Why does the story stand here, in a Makkan surah? At-Tabari reads it towards the one being addressed. Pharaoh and his people laughed at the signs, he writes, kama anna qawmaka ... yaskharun, just as your people mock the signs and lessons you have brought them. Then he names what the verse is doing: wa-hadha tasliya min Allah, a consolation from Allah to His Prophet ﷺ over what he met from the idolaters of his people. Al-Muyassar frames 43:46 the same way: We sent Musa (AS) to Pharaoh and his nobles, as We sent you, O Messenger, to these idolaters of your people.",
            "bn": "মক্কী এক সূরায় কাহিনিটা এখানে কেন? তাবারী আয়াতটাকে পড়েন যাঁকে সম্বোধন করা হচ্ছে তাঁর দিক থেকে। তিনি লেখেন, ফেরাউন ও তার লোকেরা নিদর্শন নিয়ে হেসেছিল, যেমন আপনার কওম আপনার আনা নিদর্শন ও শিক্ষা নিয়ে ঠাট্টা করে। তারপর তিনি নাম দিয়ে বলেন আয়াতটা কী করছে: এ হলো নবী ﷺ-এর জন্য আল্লাহর পক্ষ থেকে সান্ত্বনা, নিজ কওমের মুশরিকদের কাছ থেকে তিনি যা সইছিলেন তার উপর। মুয়াসসারও ৪৩:৪৬ আয়াতকে একইভাবে পড়ে: আমি মূসা (আঃ)-কে ফেরাউন ও তার নেতাদের কাছে পাঠিয়েছিলাম, যেমন হে রাসূল, আপনাকে পাঠিয়েছি আপনার কওমের এই মুশরিকদের কাছে।"
          },
          {
            "en": "At-Tabari then lists what the consolation carries. It tells the Prophet ﷺ that the idolaters of his people would be no different from the other nations who went their way in denying Allah's messengers. It urges him to be patient with them after the practice of ulu l-'azm, the messengers of firm resolve. It tells him the end of their rebels would be ruin, as with the rebellious before them. And it tells him Allah would give him victory and raise his cause, as He did for Musa (AS) and those who believed with him, over Pharaoh and his chiefs.",
            "bn": "এরপর তাবারী গুনে দেখান, এ সান্ত্বনায় কী কী আছে। প্রথমত নবী ﷺ-কে জানানো হচ্ছে, তাঁর কওমের মুশরিকরা আগের সেই জাতিগুলো থেকে আলাদা হবে না, যারা আল্লাহর রাসূলদের অস্বীকারের পথে চলেছিল। দ্বিতীয়ত তাঁকে ডাকা হচ্ছে উলুল আযম, অর্থাৎ দৃঢ়সংকল্প রাসূলদের রীতিতে তাদের উপর সবর করতে। তৃতীয়ত তাঁকে জানানো হচ্ছে, আগের অবাধ্যদের মতো এদের হঠকারীদের পরিণতিও ধ্বংস। চতুর্থত আল্লাহ তাঁকে বিজয় দেবেন আর তাঁর দাওয়াতকে উঁচু করবেন, যেমন করেছিলেন মূসা (আঃ) ও তাঁর সঙ্গে ঈমান আনা লোকদের বেলায়, ফেরাউন ও তার সভাসদদের উপর।"
          },
          {
            "en": "Ma'arif al-Qur'an, on the group 43:46 to 43:51, gives a related reason. The Makkan disbelievers objected that the Prophet ﷺ was not a wealthy man, and the passage shows that the objection was not new: Pharaoh had raised the same doubt against Musa (AS). As Pharaoh's disbelief availed him nothing and he was drowned with his people, so the objection would not save those who made it. The verses just before point the same way: 43:43 tells the Prophet ﷺ to hold fast to what is revealed to him, and 43:45 to ask the messengers sent before him.",
            "bn": "মাআরিফুল কুরআন ৪৩:৪৬ থেকে ৪৩:৫১ আয়াতের আলোচনায় কাছাকাছি একটা কারণ দেখায়। মক্কার কাফিররা আপত্তি তুলত, নবী ﷺ তো ধনী মানুষ নন। এ অংশ দেখিয়ে দেয়, আপত্তিটা নতুন নয়। ফেরাউনও মূসা (আঃ)-এর বিরুদ্ধে একই সন্দেহ তুলেছিল। তার কুফর যেমন তার কোনো কাজে আসেনি, সে তার লোকজনসহ ডুবে মরেছিল, তেমনি এ আপত্তিও আপত্তিকারীদের বাঁচাবে না। ঠিক আগের আয়াতগুলোও একই দিকে ইঙ্গিত করে। ৪৩:৪৩ আয়াতে নবী ﷺ-কে বলা হয়েছে, আপনার প্রতি যা ওহি করা হয় তা আঁকড়ে ধরুন। ৪৩:৪৫ আয়াতে বলা হয়েছে, আপনার আগে পাঠানো রাসূলদের জিজ্ঞেস করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Laughter Elsewhere in the Book",
          "bn": "কিতাবের অন্য পাতায় হাসি"
        },
        "p": [
          {
            "en": "Laughter as such is not what the verse faults. The Qur'an says of Allah in 53:43, wa-annahu huwa adhaka wa-abka: it is He who makes people laugh and makes them weep. In 11:71 the wife of Ibrahim (AS) laughs, and the very next words are the good news of Ishaq. What 43:47 records is laughter with an object, minha, at the signs. The gift of laughter comes from Allah; the verse reports what Pharaoh's people turned it towards.",
            "bn": "হাসি নিজে এ আয়াতে দোষের বিষয় নয়। ৫৩:৪৩ আয়াতে কুরআন আল্লাহ সম্পর্কে বলছে: তিনিই হাসান, তিনিই কাঁদান। ১১:৭১ আয়াতে ইবরাহীম (আঃ)-এর স্ত্রী হাসেন, আর ঠিক পরের কথাতেই আসে ইসহাকের সুসংবাদ। ৪৩:৪৭ আয়াত যে হাসির কথা বলছে, তার একটা নিশানা আছে: মিনহা, নিদর্শনগুলো নিয়ে। হাসির ক্ষমতা আল্লাহরই দান। আয়াতটা জানাচ্ছে, ফেরাউনের লোকেরা সে দান কোন দিকে ঘুরিয়েছিল।"
          },
          {
            "en": "The Qur'an returns elsewhere to laughter aimed at those who hold to the truth. In 23:110 people in the Fire are told: you took them as an object of ridicule until they made you forget My remembrance, and you used to laugh at them. In 83:29 those who did wrong used to laugh at those who believed, and in 83:34 the scene turns: today the believers laugh at the disbelievers. These are the Qur'an's own words. This article draws no further link between them and 43:47 beyond the shared verb.",
            "bn": "সত্য আঁকড়ে থাকা মানুষদের নিয়ে হাসির কথা কুরআন অন্য জায়গাতেও এনেছে। ২৩:১১০ আয়াতে জাহান্নামের লোকদের বলা হবে: তোমরা তাদের নিয়ে ঠাট্টা করতে, শেষে তা তোমাদের আমার জিকির ভুলিয়ে দিয়েছিল, আর তোমরা তাদের নিয়ে হাসতে। ৮৩:২৯ আয়াতে অপরাধীরা মুমিনদের নিয়ে হাসত। আর ৮৩:৩৪ আয়াতে দৃশ্য উল্টে যায়: আজ মুমিনরা কাফিরদের নিয়ে হাসছে। এগুলো কুরআনের নিজের কথা। একই ক্রিয়াপদ ছাড়া এগুলোর সঙ্গে ৪৩:৪৭ আয়াতের আর কোনো যোগসূত্র এ লেখা টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Read Inward",
          "bn": "নিজের দিকে ফেরানো সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: Pharaoh and his chiefs, in one story, laughing at the signs Allah sent with Musa (AS). It licenses nothing against any living person or community. No people of today is to be equated with Pharaoh's people, and no one is entitled to point at a neighbour, a nation or a faith and give them that name. The story is set before the reader as a warning to be read inward, not as a label to fasten on others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটা যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: একটি কাহিনিতে ফেরাউন ও তার সভাসদরা হাসছে সেই নিদর্শন নিয়ে, যা আল্লাহ মূসা (আঃ)-কে দিয়ে পাঠিয়েছিলেন। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে ফেরাউনের লোকদের সঙ্গে এক করে দেখা চলে না। প্রতিবেশী, কোনো জাতি বা কোনো ধর্মের দিকে আঙুল তুলে তাদের এই নাম দেওয়ার অধিকার কারও নেই। কাহিনিটা পাঠকের সামনে রাখা হয়েছে নিজের ভেতরে তাকানোর সতর্কবাণী হিসেবে, অন্যের গায়ে সাঁটার তকমা হিসেবে নয়।"
          },
          {
            "en": "Nor does the laughter say anything against the messenger. The verse calls the signs Allah's own, at-Tabari calls them proofs of the truth of Musa's word, and as-Sa'di says the rejection came from no shortfall or unclarity in them. Musa (AS) delivered the message he was sent with, and the outcome at-Tabari points to is that Allah gave him and those who believed with him the upper hand. On hadith, none of the commentaries consulted here attaches a hadith to this verse, so none is cited here.",
            "bn": "হাসিটা রাসূলের বিরুদ্ধেও কিছু বলে না। আয়াত নিদর্শনগুলোকে আল্লাহর নিজের বলে ঘোষণা করেছে। তাবারী এগুলোকে বলেছেন মূসা (আঃ)-এর কথার সত্যতার দলিল। সা'দী বলেছেন, প্রত্যাখ্যানের কারণ নিদর্শনের কোনো ঘাটতি বা অস্পষ্টতা ছিল না। মূসা (আঃ) যে বার্তা নিয়ে প্রেরিত হয়েছিলেন, তা পৌঁছে দিয়েছেন। তাবারী যে পরিণতির দিকে ইঙ্গিত করেন, তা হলো আল্লাহ তাঁকে ও তাঁর সঙ্গী মুমিনদের বিজয়ী করেছিলেন। হাদিস প্রসঙ্গে: হাতে থাকা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Reminder Reaches Me",
          "bn": "উপদেশ যখন আমার দরজায়"
        },
        "p": [
          {
            "en": "The verse is short, and its weight falls on the reader. A sign can reach a person in many forms: a verse heard in prayer, a warning in a sermon, an honest word from a friend, a turn of events that asks to be noticed. At-Tabari pairs the signs with 'ibar, lessons, and a lesson teaches only whoever stops for it. The question the verse leaves is simple. When something true arrives, what is the first thing I do with it?",
            "bn": "আয়াতটা ছোট, কিন্তু এর ভার এসে পড়ে পাঠকের উপর। নিদর্শন মানুষের কাছে নানা চেহারায় আসে। নামাজে শোনা কোনো আয়াত, খুতবার কোনো সতর্কবাণী, বন্ধুর সৎ কোনো কথা, কিংবা জীবনের এমন কোনো মোড় যা থেমে দেখতে বলে। তাবারী নিদর্শনের সঙ্গে জুড়ে দিয়েছেন ইবার শব্দটি, অর্থাৎ শিক্ষা। আর শিক্ষা কাজে আসে শুধু তার, যে তার সামনে থামে। আয়াতটা যে প্রশ্ন রেখে যায় তা সহজ: সত্য কিছু যখন আমার কাছে আসে, প্রথমেই আমি তা নিয়ে কী করি?"
          },
          {
            "en": "Any of us can reach for a joke to step past a hard truth. The surrounding verses offer the opposite movement, in the command given to the Prophet ﷺ in 43:43: fa-stamsik, hold fast to what has been revealed to you. To hold fast is to keep hold of a sign long enough for it to work. The signs Musa (AS) carried did not lose their truth when they were mocked, and neither does a reminder that I brush aside. What is lost is only my chance to benefit from it.",
            "bn": "কঠিন কোনো সত্যকে পাশ কাটাতে আমাদের যে কেউ রসিকতার আশ্রয় নিতে পারে। আশপাশের আয়াতগুলো দেখায় উল্টো পথ। ৪৩:৪৩ আয়াতে নবী ﷺ-কে বলা হয়েছে ফাসতামসিক: আপনার প্রতি যা ওহি করা হয়েছে, তা শক্ত করে ধরে রাখুন। শক্ত করে ধরা মানে নিদর্শনকে ততক্ষণ ধরে রাখা, যতক্ষণ না তা ভেতরে কাজ শুরু করে। মূসা (আঃ)-এর আনা নিদর্শন বিদ্রূপের মুখেও সত্যই থেকেছে। আমি যে উপদেশ ঝেড়ে ফেলি, সেটাও সত্যই থাকে। হারায় শুধু তা থেকে উপকার পাওয়ার সুযোগ, আর সেটা আমারই।"
          }
        ]
      }
    ]
  },
  "43:49": {
    "sections": [
      {
        "h": {
          "en": "A Plea After the Seizing",
          "bn": "পাকড়াওয়ের পরে অনুনয়"
        },
        "p": [
          {
            "en": "Verse 43:48 closes with a purpose: wa-akhadhnahum bil-'adhabi la'allahum yarji'un, We seized them with the punishment so that they might return. This verse gives their answer: wa-qalu ya ayyuha s-sahiru d'u lana rabbaka bima 'ahida 'indaka innana la-muhtadun. And they said, O magician, call on your Lord for us by what He has pledged with you; we will surely be guided. At-Tabari names the speakers: Pharaoh and his chiefs, speaking to Musa (AS). The next verse, 43:50, closes the scene: once the punishment was removed, they broke their word.",
            "bn": "৪৩:৪৮ আয়াত শেষ হয় একটি উদ্দেশ্য জানিয়ে: ওয়া আখাযনাহুম বিল আযাবি লাআল্লাহুম ইয়ারজিঊন, আমি তাদের শাস্তি দিয়ে পাকড়াও করলাম, যেন তারা ফিরে আসে। এ আয়াত শোনায় তাদের জবাব: ওয়া কালূ ইয়া আইয়ুহাস সাহিরুদউ লানা রব্বাকা বিমা আহিদা ইন্দাকা ইন্নানা লামুহতাদূন। তারা বলল, হে জাদুকর, তোমার রব তোমার সঙ্গে যে অঙ্গীকার করেছেন, তার দোহাই দিয়ে আমাদের জন্য তাঁকে ডাকো, আমরা অবশ্যই সৎপথে চলব। কারা বলেছিল, তাবারী তা জানিয়ে দেন: ফেরাউন ও তার সভাসদরা, মূসা (আঃ)-কে উদ্দেশ করে। পরের আয়াত, ৪৩:৫০, দৃশ্যটা শেষ করে: শাস্তি সরিয়ে নিতেই তারা কথা ভেঙে ফেলল।"
          },
          {
            "en": "The commentators fix the moment of the plea. Al-Qurtubi and al-Baghawi place it lamma 'ayanu al-'adhab, when they saw the punishment with their own eyes; as-Sa'di, when it came down on them. Ibn Kathir, in the Arabic, makes it a repeated scene: whenever one of these signs came, they would come imploring Musa (AS), yadra'una, and soften their wording to him. The afflictions themselves belong to 7:133. Here the interest is the plea: how they addressed him, what they asked, and what they promised.",
            "bn": "অনুনয়টা ঠিক কখন, তাফসীরকারেরা তা নির্দিষ্ট করে দেন। কুরতুবী ও বাগাভীর ভাষায়, লাম্মা আয়ানুল আযাব: যখন তারা শাস্তি নিজের চোখে দেখল। সা'দী বলেন, যখন শাস্তি তাদের উপর নেমে এল। ইবন কাসীর আরবি তাফসীরে একে বারবার ঘটা দৃশ্য হিসেবে দেখান। এসব নিদর্শনের একটা যখনই আসত, তারা মূসা (আঃ)-এর কাছে গিয়ে কাকুতি-মিনতি করত, ইয়াদরাঊন, আর কথায় নরম সুর আনত। বিপদগুলোর তালিকা ৭:১৩৩ আয়াতের বিষয়। এখানে মনোযোগ শুধু অনুনয়টার উপর: তারা তাঁকে কী বলে ডাকল, কী চাইল, আর কী কথা দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Call Him a Magician?",
          "bn": "জাদুকর বলে ডাকা কেন"
        },
        "p": [
          {
            "en": "The address is the verse's puzzle, and at-Tabari raises it himself, as an objection a reader might put: how could they call him sahir, magician, when they were asking him to call on his Lord to lift the punishment from them? His answer is that as-sahir meant to them al-'alim, the learned man. Magic was not a term of blame among them, he says; they called him by this name because to them it meant: O learned man. On this reading the word in their mouths was a title, not an accusation.",
            "bn": "সম্বোধনটাই এ আয়াতের ধাঁধা। তাবারী নিজেই প্রশ্নটা তোলেন, যেন কোনো পাঠক আপত্তি করছেন: তারা তো তাঁকে বলছে রবের কাছে দোয়া করে শাস্তি সরিয়ে দিতে, তাহলে তাঁকে সাহির, অর্থাৎ জাদুকর বলে ডাকল কীভাবে? তাঁর জবাব: তাদের কাছে আস-সাহির মানে ছিল আল-আলিম, জ্ঞানী মানুষ। তাদের মধ্যে জাদু কোনো নিন্দার শব্দ ছিল না। তারা তাঁকে এ নামে ডেকেছিল, কারণ তাদের ভাষায় এর মানে দাঁড়াত: হে জ্ঞানী। এ পাঠে শব্দটা তাদের মুখে উপাধি, অভিযোগ নয়।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, takes the same gloss and names its source: al-'alim, as Ibn Jarir said, the name by which at-Tabari is known. He adds the background: the learned men of their age were the magicians, and magic in their time was not blamed. Then he argues from the situation. This was not said to belittle him, he writes, because they were in a state of need towards him, and that does not fit an insult; it was veneration, fi za'mihim, by their own lights.",
            "bn": "ইবন কাসীর আরবি তাফসীরে একই ব্যাখ্যা নেন এবং উৎসও বলে দেন: আল-আলিম, ইবন জারীর যেমন বলেছেন। ইবন জারীর নামেই তাবারী পরিচিত। এরপর তিনি পটভূমি যোগ করেন: সে যুগের জ্ঞানী লোকেরাই ছিল জাদুকর, আর তখন জাদুকে নিন্দার চোখে দেখা হতো না। তারপর পরিস্থিতি থেকে যুক্তি দেন। এ কথা তাঁকে ছোট করার জন্য বলা হয়নি, কারণ তারা তখন তাঁর কাছে ঠেকায় পড়ে এসেছিল, আর ঠেকার মুহূর্তে অপমান মানায় না। এটা ছিল সম্মান, ফী যা'মিহিম, তাদের নিজেদের ধারণায়।"
          },
          {
            "en": "Al-Muyassar builds the gloss into its paraphrase, O learned man, and adds in a parenthesis that the magician was great among them and revered, and that magic was no mark of blame. Al-Baghawi goes further: O perfect, skilled learned man, said out of respect and veneration, because magic was for them a great branch of knowledge and a praised quality. Al-Qurtubi carries the same gloss from Ibn Abbas (RA). Most of the commentaries consulted here give this reading, though not all stop there.",
            "bn": "মুয়াসসার এ ব্যাখ্যা সরাসরি তার ভাবানুবাদে বসিয়ে দেয়: হে জ্ঞানী। তারপর বন্ধনীতে জুড়ে দেয়, জাদুকর তাদের মধ্যে ছিল বড় মানুষ, তারা তাকে সমীহ করত, আর জাদু কোনো দোষের গুণ ছিল না। বাগাভী আরও এক ধাপ এগোন: হে পূর্ণ, দক্ষ জ্ঞানী। তাঁর মতে কথাটা বলা হয়েছিল শ্রদ্ধা ও সম্মান থেকে, কারণ তাদের কাছে জাদু ছিল মস্ত বড় বিদ্যা আর প্রশংসার গুণ। কুরতুবী একই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ)-এর সূত্রে। এখানে দেখা বেশির ভাগ তাফসীর এ পাঠই দেয়, যদিও সবাই এখানে থামেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Habit, Defeat, or Derision",
          "bn": "অভ্যাস, হার মানা, না ঠাট্টা"
        },
        "p": [
          {
            "en": "Not every commentator settles on honour. Al-Qurtubi opens with a plainer reading: they called him by what they used to call him before, according to their habit. Al-Baghawi cites az-Zajjaj in the same vein: they addressed him so because the name sahir had already been given to him among them. On this reading the word is neither praise nor insult. It is the name the court had already fixed on him, still in use when they came to ask for his help.",
            "bn": "সব তাফসীরকার সম্মানের ব্যাখ্যায় থামেননি। কুরতুবী শুরু করেন আরও সাদামাটা এক পাঠ দিয়ে: আগে থেকে তারা তাঁকে যে নামে ডাকত, অভ্যাসমতো সে নামেই ডেকেছিল। বাগাভী একই সুরে যাজ্জাজের কথা আনেন: তাদের মধ্যে আগেই তাঁকে সাহির নাম দেওয়া হয়েছিল, তাই এ নামে সম্বোধন। এ পাঠে শব্দটা প্রশংসাও নয়, অপমানও নয়। দরবার আগেই তাঁর গায়ে যে নাম সেঁটে দিয়েছিল, সাহায্য চাইতে এসেও তারা সেটাই ব্যবহার করছিল।"
          },
          {
            "en": "A further reading appears in both al-Qurtubi and al-Baghawi under the words it is said: O you who overcame us with his magic. Al-Qurtubi explains the usage: the Arabs say sahartuhu fa-sahartuhu, I vied with him in magic and beat him, as they say khasamtuhu fa-khasamtuhu, I disputed with him and won. Read so, the title concedes defeat. Al-Qurtubi adds a last possibility, worded only as such: they meant magician literally, as a kind of question, and were not reproached for it, in the hope that they would believe.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই 'বলা হয়' কথাটি দিয়ে আরেকটি পাঠ আনেন: হে সেই ব্যক্তি, যে জাদু দিয়ে আমাদের হারিয়ে দিয়েছে। কুরতুবী এর পেছনের ভাষারীতি বুঝিয়ে দেন। আরবরা বলে সাহারতুহু ফাসাহারতুহু, অর্থাৎ জাদুতে তার সঙ্গে পাল্লা দিয়ে তাকে হারালাম। যেমন বলে খাসামতুহু ফাখাসামতুহু, তার সঙ্গে বিতর্ক করে জিতলাম। এভাবে পড়লে উপাধিটা আসলে হার স্বীকার। শেষে কুরতুবী আরও একটি সম্ভাবনার কথা বলেন, নিছক সম্ভাবনা হিসেবেই: তারা আক্ষরিক অর্থেই জাদুকর বুঝিয়েছিল, প্রশ্নের সুরে। তবু তাদের এ জন্য ভর্ৎসনা করা হয়নি, এই আশায় যে তারা ঈমান আনবে।"
          },
          {
            "en": "As-Sa'di names mockery outright. The words, he says, were either min bab at-tahakkum, said in derision, or an address they meant as praise, so that they pleaded with him by calling him what they called those they claimed as their learned men, the magicians. He does not choose between the two. Ibn Kathir, as seen above, rules derision out from the setting itself: people in need do not insult the man they are begging. That is a real difference between them, and it is kept here as a difference.",
            "bn": "ঠাট্টার কথা স্পষ্ট করে বলেন সা'দী। তাঁর মতে কথাটা হয় মিন বাবিত তাহাক্কুম, বিদ্রূপ করে বলা, নয়তো তাদের চোখে এটা ছিল প্রশংসার সম্বোধন। সে ক্ষেত্রে যাদের তারা নিজেদের জ্ঞানী মনে করত, সেই জাদুকরদের যে নামে ডাকত, সে নামে ডেকেই তারা তাঁর কাছে মিনতি করেছিল। দুটোর কোনোটিকে তিনি বেছে নেন না। অন্যদিকে ইবন কাসীর, আগেই দেখা গেছে, পরিস্থিতি দেখেই বিদ্রূপের সম্ভাবনা নাকচ করেন: যার কাছে হাত পাতা হচ্ছে, ঠেকায় পড়া মানুষ তাকে অপমান করে না। দুজনের মধ্যে এ সত্যিকারের মতভেদ, আর এখানে তা মতভেদ হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Ayyuha Without Its Alif",
          "bn": "আলিফ ছাড়া আইয়ুহা"
        },
        "p": [
          {
            "en": "The written form of the address has its own small story. In the mushaf the word is spelled ayyuha without its final alif, and al-Qurtubi records how the readers dealt with it. Ibn Amir, with Abu Haywa and Yahya ibn Waththab, read ayyuhu s-sahir, with a damma on the ha, which he explains as the ha blended with what precedes it. Abu 'Amr, al-Kisa'i and others pause on ayyuha with the alif, as the word was in origin; the rest pause without it, as it is written. None of this changes the meaning.",
            "bn": "সম্বোধনটার লিখিত রূপেরও ছোট্ট একটা গল্প আছে। মুসহাফে শব্দটা লেখা আইয়ুহা, শেষের আলিফ ছাড়া। পাঠকারীরা একে কীভাবে পড়েছেন, কুরতুবী তা লিখে রেখেছেন। ইবন আমির, সঙ্গে আবু হাইওয়া ও ইয়াহইয়া ইবন ওয়াসসাব, পড়েছেন আইয়ুহুস সাহির, হা-তে পেশ দিয়ে। কুরতুবীর ব্যাখ্যা, হা অক্ষরটি আগের অংশের সঙ্গে মিশে গেছে। আবু আমর, কিসাঈ ও আরও কয়েকজন আইয়ুহা শব্দে থামেন আলিফসহ, শব্দটির মূল রূপ অনুযায়ী। বাকিরা থামেন আলিফ ছাড়া, যেমন লেখা আছে। এর কোনোটিতেই অর্থ বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pledge Held With Him",
          "bn": "তাঁর কাছে রাখা অঙ্গীকার"
        },
        "p": [
          {
            "en": "Bima 'ahida 'indaka: by what He has pledged with you. At-Tabari reads it as the covenant Allah made with Musa (AS): that if they believed in him and followed him, the rijz, the affliction, would be lifted from them. He supports it with Mujahid, through Ibn Abi Najih: if we believe, He will surely lift the punishment from us. Al-Qurtubi and al-Baghawi spell out the reference: by what you have told us of His pledge to you, that if we believe He will remove it, so ask Him, and He will remove it.",
            "bn": "বিমা আহিদা ইন্দাকা: তিনি তোমার কাছে যে অঙ্গীকার রেখেছেন, তার দোহাই। তাবারী একে পড়েন মূসা (আঃ)-এর সঙ্গে আল্লাহর করা অঙ্গীকার হিসেবে: তারা যদি তাঁর উপর ঈমান আনে আর তাঁকে অনুসরণ করে, তবে রিজয, অর্থাৎ বিপদ, তাদের উপর থেকে তুলে নেওয়া হবে। এর সমর্থনে তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: আমরা ঈমান আনলে তিনি অবশ্যই আমাদের উপর থেকে শাস্তি সরিয়ে দেবেন। কুরতুবী ও বাগাভী ইঙ্গিতটা খুলে বলেন: তুমি আমাদের জানিয়েছ, আমরা ঈমান আনলে তিনি বিপদ সরিয়ে দেবেন বলে তোমার কাছে অঙ্গীকার করেছেন। কাজেই তাঁর কাছে চাও, তিনি সরিয়ে দেবেন।"
          },
          {
            "en": "As-Sa'di reads the phrase another way: by what Allah singled you out with and favoured you with, of virtues and merits. On his reading they were appealing to the standing of Musa (AS) with his Lord, not to a conditional promise. Al-Muyassar sets both side by side: by His covenant that He made with you, and the virtues He singled you out with, that He remove the punishment from us. The two readings fit together without strain. One points to the terms on offer, the other to the man who could ask.",
            "bn": "সা'দী বাক্যাংশটা পড়েন অন্যভাবে: আল্লাহ তোমাকে যেসব গুণ ও মর্যাদা দিয়ে আলাদা করেছেন, যা দিয়ে তোমাকে শ্রেষ্ঠত্ব দিয়েছেন, তার দোহাই। তাঁর পাঠে তারা কোনো শর্তযুক্ত প্রতিশ্রুতির কথা তুলছিল না, দোহাই দিচ্ছিল রবের কাছে মূসা (আঃ)-এর মর্যাদার। মুয়াসসার দুটোকে পাশাপাশি রাখে: তিনি তোমার সঙ্গে যে অঙ্গীকার করেছেন আর তোমাকে যেসব গুণে বিশেষিত করেছেন, তার দোহাই দিয়ে চাও, যেন তিনি আমাদের উপর থেকে শাস্তি সরিয়ে নেন। দুই পাঠ সহজেই একসঙ্গে চলে। একটি দেখায় শর্তের দিকে, অন্যটি সেই মানুষের দিকে, যিনি চাইতে পারতেন।"
          },
          {
            "en": "The same request appears in 7:134, which Ibn Kathir's abridged English quotes beside this passage: ya Musa ud'u lana rabbaka bima 'ahida 'indak, O Musa, invoke your Lord for us because of His promise to you. There the terms are spoken aloud: remove the punishment, and we will believe in you and send the Children of Israel with you. Ibn Kathir's Arabic note here repeats both promises. The words of the request match; the address does not, and the commentators on this verse spend their effort there.",
            "bn": "একই অনুরোধ আছে ৭:১৩৪ আয়াতে, যা ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এ অংশের পাশে উদ্ধৃত করেছে: ইয়া মূসাদউ লানা রব্বাকা বিমা আহিদা ইন্দাক, হে মূসা, তোমার রবের অঙ্গীকারের দোহাই দিয়ে আমাদের জন্য তাঁকে ডাকো। সেখানে শর্তগুলো মুখ ফুটে বলা হয়েছে: শাস্তি সরিয়ে দাও, আমরা তোমার উপর ঈমান আনব এবং বনী ইসরাঈলকে তোমার সঙ্গে পাঠিয়ে দেব। এ আয়াতে ইবন কাসীরের আরবি তাফসীরও দুটো প্রতিশ্রুতিই উল্লেখ করে। অনুরোধের শব্দ মিলে যায়, সম্বোধন মেলে না। এ আয়াতের তাফসীরকারদের মনোযোগও তাই সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Inna and La-, Then Nothing",
          "bn": "জোরালো কথা, তারপর শূন্য"
        },
        "p": [
          {
            "en": "Innana la-muhtadun: we will surely be guided. The promise is built on two particles of emphasis, inna and la-. At-Tabari spells out what they claimed it would mean: we will follow you and believe what you brought us, affirm the oneness of Allah, and see the path of right guidance. He adds that the people of interpretation said the like, and cites Qatada: they said, O Musa, call on your Lord for us; if you remove the rijz from us, we will surely believe in you.",
            "bn": "ইন্নানা লামুহতাদূন: আমরা অবশ্যই সৎপথে চলব। প্রতিশ্রুতিটা দাঁড়িয়ে আছে জোর দেওয়ার দুটি অব্যয়ের উপর, ইন্না আর লা। তাবারী খুলে বলেন, তারা এর কী অর্থ দাবি করছিল: আমরা তোমাকে অনুসরণ করব, তুমি যা এনেছ তা সত্য বলে মানব, আল্লাহর একত্ব স্বীকার করব, আর সঠিক পথ দেখতে পাব। তিনি যোগ করেন, তাফসীরকারেরা এমনই বলেছেন, আর কাতাদার কথা আনেন: তারা বলল, হে মূসা, আমাদের জন্য তোমার রবকে ডাকো। তুমি আমাদের উপর থেকে রিজয সরিয়ে দিলে আমরা অবশ্যই তোমার উপর ঈমান আনব।"
          },
          {
            "en": "The commentators differ on what they hear in the promise. Al-Baghawi glosses it with one word: mu'minun, believers. Al-Qurtubi reads it fima yastaqbal, in what lies ahead: a promise about the future, not a claim about the present. As-Sa'di attaches the condition outright: we will be guided, if Allah removes this from us. Read together with Mujahid and Qatada, the promise was tied to relief from the start. It was a bargain worded as a vow, and the next verse shows how much it was worth.",
            "bn": "প্রতিশ্রুতির মধ্যে কে কী শোনেন, তাতে তাফসীরকারদের ভিন্নতা আছে। বাগাভী এক শব্দে ব্যাখ্যা দেন: মু'মিনূন, ঈমানদার। কুরতুবী একে পড়েন ফীমা ইয়াসতাকবিল, অর্থাৎ সামনের দিনগুলোতে। এটা ভবিষ্যতের প্রতিশ্রুতি, বর্তমানের দাবি নয়। সা'দী শর্তটা সরাসরি জুড়ে দেন: আল্লাহ যদি এটা আমাদের উপর থেকে সরিয়ে দেন, তবে আমরা সৎপথে চলব। মুজাহিদ ও কাতাদার কথার সঙ্গে মিলিয়ে পড়লে বোঝা যায়, প্রতিশ্রুতিটা শুরু থেকেই বিপদমুক্তির সঙ্গে বাঁধা ছিল। শপথের ভাষায় মোড়া একটা দরদাম, আর পরের আয়াত দেখায় তার দাম কতটুকু।"
          },
          {
            "en": "The sequel comes in 43:50 in a single line: fa-lamma kashafna 'anhumu l-'adhaba idha hum yankuthun, when We removed the punishment from them, at once they broke their word. Al-Muyassar, in its note on this verse, completes the picture: when Musa (AS) prayed for the punishment to be lifted and it was lifted, they turned treacherous and persisted in their error. Al-Baghawi says simply that Musa (AS) prayed, it was removed, and they did not believe. On these accounts the vow lasted exactly as long as the affliction.",
            "bn": "পরিণতি আসে ৪৩:৫০ আয়াতে, এক লাইনে: ফালাম্মা কাশাফনা আনহুমুল আযাবা ইযা হুম ইয়ানকুসূন, যখন আমি তাদের উপর থেকে শাস্তি সরিয়ে নিলাম, অমনি তারা কথা ভেঙে ফেলল। মুয়াসসার এ আয়াতের আলোচনাতেই ছবিটা পূর্ণ করে: মূসা (আঃ) শাস্তি তুলে নেওয়ার দোয়া করলেন, শাস্তি উঠে গেল, আর তারা বিশ্বাসঘাতকতা করে নিজেদের গোমরাহিতে অটল রইল। বাগাভী সংক্ষেপে বলেন, মূসা (আঃ) দোয়া করলেন, বিপদ সরে গেল, তবু তারা ঈমান আনল না। এসব বর্ণনায় অঙ্গীকারের আয়ু ছিল ঠিক বিপদের আয়ুর সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name to Pin on Others",
          "bn": "অন্যের গায়ে সাঁটার নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: Pharaoh and his chiefs, in one story, pleading with Musa (AS) under an affliction and then breaking their word. It licenses nothing against any living person or community. No people of today is to be identified with Pharaoh's people, and no one may borrow this verse to give that name to a nation, a neighbour or a faith, or to read someone else's hardship as proof of it. The story is set before the reader to look inward with.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটা শুধু তা-ই বর্ণনা করে, যা তার শব্দে আছে: একটি কাহিনিতে ফেরাউন ও তার সভাসদরা বিপদে পড়ে মূসা (আঃ)-এর কাছে মিনতি করে, তারপর কথা ভাঙে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে ফেরাউনের লোকদের সঙ্গে এক করে দেখা চলে না। কোনো জাতি, প্রতিবেশী বা ধর্মকে এই নাম দিতে, কিংবা অন্যের বিপদকে তার প্রমাণ বানাতে এ আয়াত ধার করার অধিকার কারও নেই। কাহিনিটা পাঠকের সামনে রাখা হয়েছে নিজের দিকে তাকানোর জন্য।"
          },
          {
            "en": "On narrations, none of the commentaries consulted here attaches a hadith to this verse, so none is cited. The reports they do give, from Ibn Abbas (RA), Mujahid and Qatada, are glosses on the wording, carried by al-Qurtubi and at-Tabari, not accounts of a cause of revelation. Ma'arif al-Qur'an, on the passage as a whole, gives the reason the story is told here: the Makkan objection that the Prophet ﷺ was not a wealthy man was not new, since Pharaoh had raised the same doubt against Musa (AS).",
            "bn": "বর্ণনার প্রসঙ্গে: এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই কোনো হাদিস উদ্ধৃত হলো না। ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদার যে বর্ণনাগুলো তারা আনে, সেগুলো শব্দের ব্যাখ্যা, কুরতুবী ও তাবারীর মাধ্যমে এসেছে। এগুলো আয়াত নাজিলের কারণের বিবরণ নয়। মাআরিফুল কুরআন পুরো অংশটি নিয়ে বলে, কাহিনিটা এখানে কেন এসেছে: নবী ﷺ ধনী মানুষ নন, মক্কার লোকদের এ আপত্তি নতুন কিছু ছিল না। ফেরাউনও মূসা (আঃ)-এর বিরুদ্ধে একই সন্দেহ তুলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Hard Night Passes",
          "bn": "কঠিন রাত কেটে গেলে"
        },
        "p": [
          {
            "en": "Verse 43:48 gave the affliction a purpose: la'allahum yarji'un, that they might return. In this verse they seem, for a moment, to do exactly that. They come to the messenger, they ask him to pray for them, they say they will be guided. The words of return are all present. What is missing shows only in 43:50, when the pressure lifts. The scene leaves the reader to ask whether a turning that ends when the trouble ends was ever a turning at all.",
            "bn": "৪৩:৪৮ আয়াত বিপদের একটা উদ্দেশ্য জানিয়েছিল: লাআল্লাহুম ইয়ারজিঊন, যেন তারা ফিরে আসে। এ আয়াতে মুহূর্তের জন্য মনে হয়, তারা ঠিক তা-ই করছে। রাসূলের কাছে আসছে, দোয়া চাইছে, বলছে সৎপথে চলবে। ফিরে আসার সব কথাই আছে। কী নেই, তা ধরা পড়ে কেবল ৪৩:৫০ আয়াতে, চাপ সরে যাওয়ার পর। দৃশ্যটা পাঠকের হাতে একটা প্রশ্ন তুলে দেয়: বিপদ ফুরোতেই যে ফেরা ফুরিয়ে যায়, তা কি আদৌ ফেরা ছিল?"
          },
          {
            "en": "There is a second, quieter lesson in the title. On Ibn Kathir's reading they chose a word of honour because they needed him; two verses later, in 43:52, Pharaoh calls the same man mahin, insignificant. Respect that rises and falls with need is closer to a trade than to respect. Any of us can slip into the same habit in small ways: courteous to the one who can help, careless with the one who cannot, warm while the request is pending and cool once it has been granted.",
            "bn": "উপাধিটার ভেতরে আরেকটা নিচু স্বরের শিক্ষা আছে। ইবন কাসীরের পাঠে তারা সম্মানের শব্দ বেছে নিয়েছিল, কারণ তাঁকে তাদের দরকার ছিল। অথচ দুই আয়াত পরে, ৪৩:৫২ আয়াতে, ফেরাউন সেই একই মানুষকে বলে মাহীন, তুচ্ছ। দরকারের সঙ্গে যে সম্মান ওঠানামা করে, তা সম্মানের চেয়ে লেনদেনেরই বেশি কাছাকাছি। ছোট ছোট ব্যাপারে আমরাও এ অভ্যাসে পড়ে যেতে পারি। যে সাহায্য করতে পারে তার সঙ্গে ভদ্রতা, যে পারে না তার প্রতি অবহেলা। অনুরোধ ঝুলে থাকার সময় উষ্ণতা, আর কাজ হয়ে গেলে ঠান্ডা ব্যবহার।"
          },
          {
            "en": "And there is the hard night itself. Many people have made a promise to Allah when a fear came close: if this passes, I will pray, I will give, I will stop. Turning to Him in distress is not the fault in this story; what follows the relief is. So the verse leaves one question for an ordinary morning, when nothing is pressing and no one is watching: which of the promises I made in distress am I still keeping, now that the distress has gone?",
            "bn": "আর আছে সেই কঠিন রাতটা। ভয় যখন ঘাড়ের কাছে এসে দাঁড়ায়, অনেকেই আল্লাহকে কথা দেয়: এবার পার পেলে নামাজ ধরব, দান করব, ওই কাজটা ছেড়ে দেব। বিপদে তাঁর দিকে ফেরা এ কাহিনির দোষ নয়। দোষ হলো স্বস্তি আসার পরের আচরণ। তাই আয়াতটা একটা সাধারণ সকালের জন্য একটি প্রশ্ন রেখে যায়, যখন কোনো তাড়া নেই, কেউ দেখছেও না: বিপদের দিনে যে কথাগুলো দিয়েছিলাম, বিপদ চলে যাওয়ার পর তার কোনগুলো এখনো রাখছি?"
          }
        ]
      }
    ]
  },
  "43:51": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Broken Word",
          "bn": "কথা ভাঙার ঠিক পরে"
        },
        "p": [
          {
            "en": "Wa-nada fir'awnu fi qawmihi: and Pharaoh called out among his people. The verse runs to seventeen Arabic words, and it follows a broken promise. In 43:48 every sign shown to Pharaoh's people was greater than its sister, and they were seized with affliction so that they might return. In 43:49 they asked Musa (AS) to call on his Lord for them and promised to be guided. In 43:50 the affliction was removed, and at once they broke their word. Then Pharaoh speaks.",
            "bn": "ওয়া নাদা ফির'আউনু ফী কাওমিহী: আর ফেরাউন তার সম্প্রদায়ের মধ্যে ঘোষণা দিল। আরবিতে আয়াতটি সতেরো শব্দের, আর এটি আসে এক ভাঙা প্রতিশ্রুতির পরপরই। ৪৩:৪৮ আয়াত জানায়, ফেরাউনের লোকদের যে নিদর্শনই দেখানো হতো, তা হতো আগেরটির চেয়ে বড়। ফিরে আসার জন্য তাদের শাস্তি দিয়ে পাকড়াও করা হয়েছিল। ৪৩:৪৯ আয়াতে তারা মূসা (আঃ)-কে বলল, তাদের জন্য তাঁর রবের কাছে দোয়া করতে, আর কথা দিল যে তারা সৎপথে আসবে। ৪৩:৫০ আয়াতে শাস্তি সরে গেল, আর সঙ্গে সঙ্গে তারা কথা ভাঙল। এর পরেই ফেরাউনের মুখ খোলে।"
          },
          {
            "en": "Al-Qurtubi records, under the words it is said, why he spoke at this point: when Pharaoh saw those signs, he feared that his people would lean towards Musa (AS), so he gathered them and spoke. The verse itself names no motive; it reports the call and its words. Read in its place, though, the speech answers a run of signs without mentioning one of them. It disputes none. It points instead to land, water and rank, and asks the people to look.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে এ সময়ে মুখ খোলার একটা কারণ উল্লেখ করেন: নিদর্শনগুলো দেখে ফেরাউনের ভয় হলো, তার লোকেরা না মূসা (আঃ)-এর দিকে ঝুঁকে পড়ে। তাই সে তাদের জড়ো করে কথা বলল। আয়াত নিজে কোনো উদ্দেশ্যের কথা বলে না। শুধু ঘোষণাটা আর তার কথাগুলো জানায়। তবে আগের আয়াতগুলোর পাশে রেখে পড়লে একটা জিনিস চোখে পড়ে। একের পর এক নিদর্শনের জবাবে ফেরাউন একটিরও নাম নেয় না, কোনোটির বিরুদ্ধে যুক্তিও দেয় না। সে বরং আঙুল তোলে জমি, পানি আর ক্ষমতার দিকে, আর লোকদের বলে, তাকিয়ে দেখো।"
          }
        ]
      },
      {
        "h": {
          "en": "Aloud Himself, or by a Crier",
          "bn": "নিজের গলায়, না ঘোষকের মুখে"
        },
        "p": [
          {
            "en": "Fi qawmihi, among his people. At-Tabari specifies them as the Copts, min al-Qibt. The Muyassar narrows the audience to the great ones of his people. Ibn Kathir says Pharaoh gathered his people and called out among them, vaunting and boasting of his rule over Egypt and his free disposal in it. As-Sa'di describes the stance behind the words: he spoke lording it over them with his falsehood, his kingdom having deceived him, and his wealth and soldiers having made him overstep all bounds.",
            "bn": "ফী কাওমিহী, তার সম্প্রদায়ের মধ্যে। তাবারী জানান, এরা কিবতী জাতি। মুয়াসসার শ্রোতাদের আরও ছোট করে আনে: তার সম্প্রদায়ের গণ্যমান্য লোকেরা। ইবন কাসীর বলেন, ফেরাউন তার লোকদের জড়ো করে তাদের মধ্যে ঘোষণা দিল। মিসরের রাজত্ব আর সেখানে যা খুশি করার ক্ষমতা নিয়ে সে বড়াই আর দম্ভ করছিল। কথাগুলোর পেছনের মেজাজটা সা'দী ধরিয়ে দেন। সে কথা বলছিল নিজের বাতিল নিয়েই সবার উপরে চড়ে বসে। তার রাজত্ব তাকে ধোঁকায় ফেলেছিল, আর তার ধনসম্পদ ও সৈন্যসামন্ত তাকে সীমা ছাড়িয়ে যেতে উসকে দিয়েছিল।"
          },
          {
            "en": "How the call reached them is read two ways. Abu Malik, in al-Qurtubi, says nada here simply means qala, he said. Al-Qurtubi then allows that the great men of the Copts were with him, that he raised his voice among them, and that his words were spread from him through the gatherings of the Copts, so that it was as though it had been called out among them. Ibn Jurayj, also in al-Qurtubi, says Pharaoh ordered someone to call it out among his people. The verse fits either picture, and the commentary keeps both.",
            "bn": "ঘোষণাটা লোকদের কাছে কীভাবে পৌঁছাল, তা নিয়ে দুই রকম ব্যাখ্যা আছে। কুরতুবীর উদ্ধৃতিতে আবু মালিক বলেন, এখানে নাদা মানে স্রেফ কালা, অর্থাৎ সে বলল। কুরতুবী এরপর একটা সম্ভাবনার কথা বলেন। হয়তো কিবতীদের নেতৃস্থানীয় লোকেরা তার কাছেই ছিল। সে তাদের মধ্যে গলা চড়িয়ে কথাটা বলল, তারপর তার মুখ থেকে কথাটা কিবতীদের জমায়েতে জমায়েতে ছড়িয়ে পড়ল। যেন তাদের মধ্যে ঘোষণা দেওয়া হয়েছে। কুরতুবীরই উদ্ধৃতিতে ইবন জুরাইজ বলেন, ফেরাউন একজন ঘোষককে হুকুম দিল তার সম্প্রদায়ের মধ্যে কথাটা ঘোষণা করতে। আয়াতের সঙ্গে দুটি ছবিই মেলে, আর তাফসীরে দুটিই রাখা হয়েছে।"
          },
          {
            "en": "Ibn Kathir sets beside this verse its parallel in Surat an-Nazi'at, 79:23 to 79:25: then he gathered his people and called out, and said, I am your lord, most high; so Allah seized him with the punishment of the last and the first. The same verb, nada, carries both speeches. Read side by side, the call there claims lordship outright, while the call here points to possessions.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে রাখেন সূরা আন-নাযি'আতের ৭৯:২৩ থেকে ৭৯:২৫ আয়াত। সেখানে আছে: অতঃপর সে লোকদের জড়ো করল আর ঘোষণা দিল, বলল, আমিই তোমাদের সবচেয়ে বড় রব। ফলে আল্লাহ তাকে পরকাল ও দুনিয়ার শাস্তিতে পাকড়াও করলেন। দুই জায়গার কথাতেই একই ক্রিয়া, নাদা। পাশাপাশি পড়লে দেখা যায়, ওখানকার ঘোষণায় খোলাখুলি রব হওয়ার দাবি, আর এখানকার ঘোষণায় শুধু সম্পত্তির দিকে ইশারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Kingdom He Pointed To",
          "bn": "যে রাজত্বের দিকে আঙুল"
        },
        "p": [
          {
            "en": "Ya qawmi, a-laysa li mulku misr: O my people, is not the kingdom of Egypt mine? The question is built to draw a yes. As-Sa'di glosses it: am I not its owner, and the disposer of its affairs? Al-Qurtubi: no one contests it with me. Two narrower readings appear in al-Qurtubi and are only mentioned here. An-Naqqash relates that his rule covered forty farsakh by forty, and another, unnamed view takes the kingdom to mean Alexandria. The verse itself names Egypt and goes no further.",
            "bn": "ইয়া কাওমি, আলাইসা লী মুলকু মিসর: হে আমার সম্প্রদায়, মিসরের রাজত্ব কি আমার নয়? প্রশ্নটা এমনভাবে গড়া যেন উত্তরে হ্যাঁ ছাড়া কিছু বলার না থাকে। সা'দী এর ব্যাখ্যা দেন এভাবে: আমিই কি এর মালিক নই, এর সব কিছু কি আমার হাতে চলে না? কুরতুবী বলেন: এতে কেউ আমার সঙ্গে টক্কর দিতে পারে না। কুরতুবীতে আরও দুটি সংকীর্ণ ব্যাখ্যা আছে, এখানে শুধু তাদের উল্লেখ থাকল। নাক্কাশ বর্ণনা করেন, তার রাজত্ব ছিল চল্লিশ ফারসাখ লম্বা, চল্লিশ ফারসাখ চওড়া। আরেকটি নামহীন মতে, রাজত্ব মানে এখানে আলেকজান্দ্রিয়া। আয়াত নিজে শুধু মিসরের নাম বলে থেমে যায়।"
          },
          {
            "en": "Then wa-hadhihi al-anharu tajri min tahti: and these rivers flowing beneath me. Al-Qurtubi notes two ways to parse the wa. It may join the rivers to the kingdom of Egypt, both being things he claims, with tajri describing their state. Or it may open a circumstantial clause, in which these rivers flow beneath me stands as a statement in its own right. He also records a difference in reading: the people of Madinah, al-Bazzi and Abu 'Amr voice the final ya, tahtiya, and the others read tahti.",
            "bn": "এরপর ওয়া হাযিহিল আনহারু তাজরী মিন তাহতী: আর এই নদীগুলো আমার নিচ দিয়ে বয়ে চলছে। এখানকার ওয়া-কে কুরতুবী দুইভাবে পড়া যায় বলে জানান। এক, এটি নদীগুলোকে মিসরের রাজত্বের সঙ্গে জুড়ে দেয়, অর্থাৎ দুটোই তার দাবির জিনিস, আর তাজরী জানায় নদীগুলোর অবস্থা। দুই, এটি অবস্থা বোঝানোর ওয়া, যার পরে নতুন একটি বাক্য শুরু হয়: এই নদীগুলো আমার নিচ দিয়ে বয়ে চলছে। কিরাআতের একটি ভিন্নতাও তিনি উল্লেখ করেন। মদীনার কারীগণ, বাযযী ও আবু আমর শেষের ইয়া-তে যবর দিয়ে পড়েন তাহতিয়া, আর বাকিরা পড়েন তাহতী।"
          }
        ]
      },
      {
        "h": {
          "en": "Beneath Me: Palace or Garden",
          "bn": "আমার নিচে: প্রাসাদ, না বাগান"
        },
        "p": [
          {
            "en": "What does min tahti, beneath me, mean? The commentators give several answers and do not reduce them to one. The plainest is about place. Al-Baghawi glosses it as beneath my palaces, and the Muyassar as beneath my palace. As-Sa'di takes the rivers as the channels drawn off from the Nile, running through the midst of the palaces and orchards. Al-Baghawi and al-Qurtubi both identify the rivers as those of the Nile. Al-Qurtubi adds that the chief of them were four, and names four channels; that detail is only noted here.",
            "bn": "মিন তাহতী, আমার নিচ দিয়ে, কথাটার মানে কী? তাফসীরকারেরা কয়েকটি উত্তর দেন, কোনো একটিতে নামিয়ে আনেন না। সবচেয়ে সরল উত্তরটা জায়গা নিয়ে। বাগাভী বলেন, আমার প্রাসাদগুলোর নিচ দিয়ে। মুয়াসসার বলে, আমার প্রাসাদের নিচ দিয়ে। সা'দীর মতে নদী মানে নীল নদ থেকে কেটে আনা খালগুলো, যেগুলো প্রাসাদ আর বাগানের মাঝ দিয়ে বয়ে যেত। বাগাভী ও কুরতুবী দুজনেই বলেন, এগুলো নীল নদেরই শাখা। কুরতুবী যোগ করেন, এর প্রধান শাখা ছিল চারটি, আর চারটিরই নাম বলেন। এ খুঁটিনাটি এখানে শুধু উল্লেখ করে রাখা হলো।"
          },
          {
            "en": "At-Tabari reads min tahti as min bayni yadayya fi al-jinan: before me, in the gardens. He supports it with Qatada, who said they had gardens and rivers of water. Al-Baghawi relays Qatada in fuller words: they flow before me in my gardens and orchards. The Muyassar holds both glosses together, beneath my palace and before me in my orchards. Al-Hasan, in al-Baghawi, gives a different kind of answer: bi-amri, by my command. On that reading, beneath him means subject to his order, not lying under his feet.",
            "bn": "তাবারী মিন তাহতী-র অর্থ করেন মিন বাইনি ইয়াদাইয়া ফিল জিনান: আমার সামনে, বাগানগুলোর মধ্যে। এর পক্ষে তিনি কাতাদার কথা আনেন: তাদের ছিল বাগান আর পানির নদী। বাগাভী কাতাদার কথাটা আরেকটু খুলে বলেন: নদীগুলো বয়ে যায় আমার সামনে দিয়ে, আমার বাগান আর ফলের বাগিচাগুলোর ভেতর দিয়ে। মুয়াসসার দুটো ব্যাখ্যাকেই একসঙ্গে ধরে: আমার প্রাসাদের নিচ দিয়ে, আর আমার সামনে, আমার বাগিচার ভেতর দিয়ে। বাগাভীর উদ্ধৃতিতে হাসান একেবারে অন্য ধরনের উত্তর দেন: বিআমরী, আমার হুকুমে। এ ব্যাখ্যায় নিচে মানে পায়ের তলায় নয়, তার হুকুমের অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Banners, Treasure and a Tale",
          "bn": "পতাকা, ধনভান্ডার আর এক গল্প"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers further readings, most of them under it is said. One places the rivers beneath his throne. Another takes min tahti to mean that his control runs through them. Ad-Dahhak, named by al-Qurtubi, reads the rivers as people: the commanders, chiefs and tyrants who march beneath my banner. A last, unnamed view takes the rivers as wealth, called rivers for their abundance and visibility, so that flowing beneath me means I hand them out to whoever follows me. Al-Qurtubi's reason: inducement and power lie in wealth, not in rivers.",
            "bn": "কুরতুবী আরও কয়েকটি ব্যাখ্যা জড়ো করেন, বেশির ভাগই 'বলা হয়' দিয়ে। একটি মতে নদীগুলো বইত তার সিংহাসনের নিচ দিয়ে। আরেকটি মতে মিন তাহতী মানে নদীগুলোর উপর তার কর্তৃত্ব চলে। দাহহাক, যাঁর নাম কুরতুবী উল্লেখ করেছেন, নদী বলতে মানুষ বোঝেন: সেনাপতি, সর্দার আর দাপুটে লোকজন, যারা আমার পতাকার নিচে চলে। শেষ একটি নামহীন মতে নদী মানে ধনসম্পদ। প্রাচুর্য আর চোখে পড়ার মতো বলে সম্পদকে নদী বলা হয়েছে। তাহলে আমার নিচ দিয়ে বয়ে যায় মানে, আমার অনুসারীদের মধ্যে আমি তা বিলিয়ে দিই। কুরতুবী এর কারণ বলেন: লোভ দেখানো আর ক্ষমতা খাটানো চলে সম্পদ দিয়ে, নদী দিয়ে নয়।"
          },
          {
            "en": "The same commentary also records, under it is said and with no chain, a tale that the Nile would stop flowing whenever Pharaoh held back his rein. It is mentioned here only so that a reader who meets it elsewhere knows its standing; nothing in this article rests on it. The verse itself claims only that the rivers flowed beneath him. Between the palace, the garden, the command, the banner and the treasury, the commentators name the sides and settle none, and this article leaves them as they are.",
            "bn": "একই তাফসীরে 'বলা হয়' দিয়ে, কোনো সনদ ছাড়া, একটি গল্পও আছে: ফেরাউন লাগাম টেনে ধরলে নাকি নীল নদের পানি থেমে যেত। এখানে গল্পটির উল্লেখ শুধু এজন্য, যাতে অন্য কোথাও এটি চোখে পড়লে পাঠক এর মর্যাদা বুঝতে পারেন। এ লেখার কোনো কথাই এর উপর দাঁড়িয়ে নেই। আয়াত নিজে শুধু এটুকুই দাবি করে যে নদীগুলো তার নিচ দিয়ে বইত। প্রাসাদ, বাগান, হুকুম, পতাকা আর ধনভান্ডার, এর কোনটি ঠিক, তাফসীরকারেরা সে মীমাংসা করেননি। সবগুলো মত তাঁরা পাশাপাশি রেখেছেন, এ লেখাও সেগুলো সেভাবেই রেখে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Wanted Them to See",
          "bn": "সে তাদের কী দেখাতে চাইল"
        },
        "p": [
          {
            "en": "The verse ends on a question: afala tubsirun, then do you not see? The verb has no object in the text, so the commentators supply one, and most supply a comparison. At-Tabari: do you not see the comfort and plenty I am in, and the poverty and halting tongue Musa is in? Ibn Kathir: do you not see the greatness and kingdom I am in, implying that Musa and his followers were poor and weak. The Muyassar: my greatness and strength, and Musa's weakness and poverty. Al-Qurtubi gives the same pairing.",
            "bn": "আয়াত শেষ হয় একটি প্রশ্নে: আফালা তুবসিরূন, তোমরা কি তবু দেখো না? ক্রিয়াটির কোনো কর্ম আয়াতে নেই, তাই তাফসীরকারেরা তা জুড়ে দেন, আর বেশির ভাগই জুড়ে দেন একটা তুলনা। তাবারী: আমি যে আরাম-আয়েশ আর প্রাচুর্যে আছি, আর মূসা যে অভাব আর জড়তাভরা জিভ নিয়ে আছে, তোমরা কি তা দেখো না? ইবন কাসীর: আমার এই মহিমা আর রাজত্ব কি দেখো না? এর ইঙ্গিত, মূসা আর তাঁর অনুসারীরা গরিব ও দুর্বল। মুয়াসসার: আমার মহিমা আর শক্তি, আর মূসার দুর্বলতা আর দারিদ্র্য। কুরতুবীও একই জোড় দেন।"
          },
          {
            "en": "Each of these glosses paraphrases what Pharaoh meant his listeners to see. They report his words; they do not endorse his picture of Musa (AS). Al-Baghawi keeps to Pharaoh alone: my greatness and the might of my kingdom. As-Sa'di likewise: this long and wide kingdom. A further view in al-Qurtubi, under it is said, makes the claim practical: my power to provide for you, and Musa's inability to do so. Here the comparison stays unspoken; 43:52 and 43:53 bring it into the open.",
            "bn": "এর প্রতিটি ব্যাখ্যাই আসলে ফেরাউনের মনের কথার ভাষ্য: শ্রোতাদের সে কী দেখাতে চেয়েছিল। তাফসীরকারেরা তার কথা বর্ণনা করছেন, মূসা (আঃ) সম্পর্কে তার আঁকা ছবিকে সমর্থন করছেন না। বাগাভী শুধু ফেরাউনের দিকটাই রাখেন: আমার মহিমা আর আমার রাজত্বের দাপট। সা'দীও তেমনি: এই দীর্ঘ আর বিস্তৃত রাজত্ব। কুরতুবীতে 'বলা হয়' দিয়ে আরেকটি মত আছে, যা দাবিটিকে একেবারে হাতে-কলমে নিয়ে আসে: তোমাদের খরচ জোগানোর সামর্থ্য আমার আছে, মূসার নেই। এ আয়াতে তুলনাটা মুখে আসে না। ৪৩:৫২ আর ৪৩:৫৩ আয়াতে তা খোলাখুলি বলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift He Took for Merit",
          "bn": "দানকে নিজের কৃতিত্ব ভাবা"
        },
        "p": [
          {
            "en": "At-Tabari gives the most searching reading of the boast. The enemy of Allah, he writes, boasted of his rule over Egypt and of the share of this world that had been placed in his hands, and that share was istidraj from Allah, a gradual leading-on. Pharaoh reckoned that what he had, he had gained by his own hand and strength. On this reading he mistook what he had been allowed to hold for what he had earned.",
            "bn": "বড়াইটার সবচেয়ে গভীর ব্যাখ্যা দেন তাবারী। তিনি লেখেন, আল্লাহর এই দুশমন মিসরের রাজত্ব নিয়ে আর তার হাতে তুলে দেওয়া দুনিয়ার ভাগ নিয়ে বড়াই করছিল। অথচ সেই ভাগ ছিল আল্লাহর পক্ষ থেকে ইসতিদরাজ, ধাপে ধাপে ঢিল দিয়ে টেনে নেওয়া। ফেরাউন ভেবেছিল, তার যা কিছু আছে, সব সে পেয়েছে নিজের হাতের জোরে আর নিজের শক্তিতে। এ ব্যাখ্যা অনুযায়ী, যা তাকে কিছুকাল ধরে রাখতে দেওয়া হয়েছিল, তাকেই সে ভেবে বসেছিল নিজের অর্জন।"
          },
          {
            "en": "From that error at-Tabari traces the argument Pharaoh made. Since Musa (AS) had not reached the like of his wealth, Pharaoh ascribed lowliness to him, arguing to the ignorant among his people that if Musa were truthful in the signs he brought, and they were not sorcery, he would have won for himself kingship and plenty like his own. The reasoning runs: truth brings wealth, he lacks wealth, so he lacks truth. At-Tabari names its root as ignorance of Allah and self-deception at the respite Allah had granted him.",
            "bn": "এই ভুল থেকেই তাবারী ফেরাউনের যুক্তিটা বের করে দেখান। মূসা (আঃ) তার মতো ধনসম্পদের নাগাল পাননি, তাই ফেরাউন তাঁকে হীন বলে প্রচার করল। তার সম্প্রদায়ের অজ্ঞ লোকদের সামনে সে যুক্তি দিল: মূসা যদি তার আনা নিদর্শনে সত্যবাদী হতো, আর সেগুলো যদি যাদু না হতো, তবে সে নিজের জন্যও আমার মতো রাজত্ব আর প্রাচুর্য জোগাড় করে নিত। যুক্তির ধাপগুলো এমন: সত্য থাকলে সম্পদ আসে, তার সম্পদ নেই, অতএব তার কাছে সত্যও নেই। তাবারীর মতে এর মূলে ছিল আল্লাহ সম্পর্কে অজ্ঞতা, আর আল্লাহর দেওয়া অবকাশ দেখে নিজেকে ধোঁকা দেওয়া।"
          },
          {
            "en": "The Muyassar names what drove the words: disbelief, stubborn refusal, and barring others from the path of Allah. As-Sa'di, as already seen, says his kingdom had deceived him and his wealth and soldiers had pushed him into excess. Neither treats the speech as an honest mistake about evidence. Each reads it as refusal dressed as argument. Its answer comes in 43:55.",
            "bn": "কোন জিনিস তাকে দিয়ে এ কথা বলিয়েছিল, মুয়াসসার তা স্পষ্ট বলে দেয়: কুফর, জেদ, আর মানুষকে আল্লাহর পথ থেকে আটকানো। সা'দীর কথা আগেই এসেছে: রাজত্ব তাকে ধোঁকায় ফেলেছিল, আর ধনসম্পদ ও সৈন্যসামন্ত তাকে সীমা ছাড়িয়ে নিয়ে গিয়েছিল। দুজনের কেউই এ ভাষণকে প্রমাণ বুঝতে না পারার সরল ভুল মনে করেন না। দুজনের চোখেই এটি যুক্তির পোশাক পরা প্রত্যাখ্যান। এর জবাব আসে ৪৩:৫৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Boasting of What Lies Outside",
          "bn": "নিজের বাইরের জিনিসে বড়াই"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with a sentence that turns the verse into a measure. This, he says, came from Pharaoh's extreme ignorance, for he boasted of a matter outside his own self, and did not boast of praiseworthy qualities or sound deeds. The kingdom, the rivers and the palaces were all external to him. None of them was a virtue he possessed, and none was an act of his that could be weighed as good. Take them away and the speech has nothing left to say.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন এমন একটি বাক্যে, যা আয়াতটিকে একটা মাপকাঠি বানিয়ে দেয়। তিনি বলেন, এ ছিল ফেরাউনের চরম মূর্খতা। সে বড়াই করেছে এমন জিনিস নিয়ে, যা তার নিজের সত্তার বাইরে। প্রশংসার যোগ্য কোনো গুণ বা ঠিকঠাক কোনো কাজ নিয়ে সে বড়াই করেনি। রাজত্ব, নদী, প্রাসাদ, সবই ছিল তার বাইরের জিনিস। এর কোনোটিই তার ভেতরের কোনো গুণ নয়। কোনোটিই তার নিজের এমন কোনো কাজ নয়, যাকে ভালো আমল বলে ওজন করা যায়। এগুলো সরিয়ে নিলে ভাষণটার আর বলার কিছুই থাকে না।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 43:46 to 43:51 as a group, explains why the story is told here. The Makkan disbelievers objected that the Prophet ﷺ was not a wealthy man, and Pharaoh had raised the same doubt against Musa (AS): as ruler of Egypt, owner of palaces with rivers flowing beneath them, how could Musa claim to be a prophet against him? The surah has already heard the same measure of rank in the Makkans' words at 43:31, and has weighed such wealth at 43:35.",
            "bn": "মাআরিফুল কুরআন ৪৩:৪৬ থেকে ৪৩:৫১ পর্যন্ত আয়াতগুলোর একসঙ্গে ব্যাখ্যা দিয়েছে, আর জানিয়েছে কাহিনিটা এখানে কেন এসেছে। মক্কার কাফিররা আপত্তি তুলেছিল, নবী ﷺ তো ধনী মানুষ নন। ফেরাউনও মূসা (আঃ)-এর বিরুদ্ধে ঠিক এই সন্দেহই তুলেছিল। তার কথা ছিল, আমি মিসরের শাসক, প্রাসাদের মালিক, যার নিচ দিয়ে নদী বয়ে যায়। আমার মোকাবিলায় মূসা নবী হওয়ার দাবি করে কীভাবে? মর্যাদা মাপার এই একই মানদণ্ড সূরাটি আগেই শুনিয়েছে ৪৩:৩১ আয়াতে মক্কাবাসীদের মুখে, আর ৪৩:৩৫ আয়াতে এমন সম্পদের ওজনও মেপে দিয়েছে।"
          },
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to it, and none gives an occasion of revelation for it. Al-Qurtubi ends his comment with two anecdotes, given without chains, about later governors of Egypt, one involving Harun ar-Rashid and the other 'Abdallah ibn Tahir, each making light of the land Pharaoh boasted of. They are mentioned here so that their standing is clear, and nothing in this article is built on them.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না। কোনোটিতে আয়াত নাযিলের কোনো উপলক্ষও বলা হয়নি। কুরতুবী তাঁর ব্যাখ্যা শেষ করেন পরবর্তী কালের মিসরের শাসনভার নিয়ে দুটি ঘটনা দিয়ে, কোনোটির সনদ নেই। একটি হারুন আর-রশীদকে ঘিরে, অন্যটি আবদুল্লাহ ইবন তাহিরকে ঘিরে। দুটিতেই, যে দেশ নিয়ে ফেরাউন বড়াই করেছিল, তাকে তুচ্ছ করে দেখা হয়েছে। এখানে ঘটনা দুটির উল্লেখ শুধু এজন্য, যাতে এদের মর্যাদা পরিষ্কার থাকে। এ লেখার কোনো কথা এদের উপর দাঁড়ানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pharaoh's Words as My Mirror",
          "bn": "ফেরাউনের কথায় নিজের মুখ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: Pharaoh and the people he addressed, in one story. It licenses nothing against any living person or community, in Egypt or anywhere else. It is no text for naming a present-day ruler as Pharaoh, and none for treating any country, its rivers or its people as the subject of this verse. Its use is as a warning to the one who reads it, not as a verdict to pass on others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: ফেরাউন আর সে যাদের উদ্দেশে কথা বলেছিল তারা, একটিমাত্র কাহিনিতে। মিসরে হোক বা অন্য কোথাও, কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কোনো শাসককে ফেরাউন বলে দাগিয়ে দেওয়ার দলিলও এটি নয়। কোনো দেশ, তার নদী বা তার মানুষকে এ আয়াতের বিষয় বানানোরও সুযোগ নেই। এর কাজ পাঠককে নিজের ব্যাপারে সতর্ক করা, অন্যের উপর রায় দেওয়া নয়।"
          },
          {
            "en": "Read inward, the verse asks what I reach for when I want to be heard. A title, a salary, a house, a following: each can be given and taken, and none is a quality of mine. As-Sa'di's measure applies to the reader first. The question afala tubsirun can be turned back on whoever asks it: do I see what I hold as a trust, or as proof that I am right? And when someone brings the truth without wealth or polish, do I weigh what they say, or what they have?",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে আয়াতটি জানতে চায়, মানুষ আমার কথা শুনুক, এ জন্য আমি কিসের আশ্রয় নিই। পদবি, বেতন, বাড়ি, অনুসারীর দল, এর প্রতিটিই দেওয়া যায়, কেড়েও নেওয়া যায়। এর কোনোটিই আমার নিজের গুণ নয়। সা'দীর মাপকাঠি তাই সবার আগে পাঠকের নিজের জন্য। আফালা তুবসিরূন প্রশ্নটা প্রশ্নকর্তার দিকেই ঘুরিয়ে দেওয়া যায়। আমার হাতে যা আছে, তাকে কি আমানত হিসেবে দেখি, নাকি নিজের ঠিক হওয়ার প্রমাণ হিসেবে? আর কেউ যখন টাকাপয়সা বা চটক ছাড়াই সত্য নিয়ে আসে, আমি কি তার কথার ওজন করি, নাকি তার সম্পদের?"
          }
        ]
      }
    ]
  },
  "43:53": {
    "sections": [
      {
        "h": {
          "en": "The Speech Reaches Its Demand",
          "bn": "ভাষণ গিয়ে থামে দাবিতে"
        },
        "p": [
          {
            "en": "This verse is the third step of a speech. In 43:51 Pharaoh calls out among his people and points to the kingdom of Egypt and the rivers flowing beneath him. In 43:52 he sets himself above Musa (AS) with a slur on the prophet. Then comes the demand: fa-law-la ulqiya 'alayhi aswiratun min dhahab, aw ja'a ma'ahu-l-mala'ikatu muqtarinin. Why then have bracelets of gold not been cast upon him, or the angels come with him, muqtarinin? Al-Qurtubi glosses fa-law-la as hal-la, the Arabic of a challenge: why not?",
            "bn": "আয়াতটি একটি ভাষণের তৃতীয় ধাপ। ৪৩:৫১ আয়াতে ফেরাউন নিজের লোকদের মধ্যে ঘোষণা দেয়, মিসরের রাজত্ব আর তার নিচ দিয়ে বয়ে চলা নদীগুলোর দিকে ইশারা করে। ৪৩:৫২ আয়াতে সে মূসা (আঃ)-কে খাটো করে নিজেকে তাঁর উপরে বসায়। তারপর আসে দাবি: ফালাওলা উলকিয়া আলাইহি আসউইরাতুম মিন যাহাব, আও জাআ মাআহুল মালাইকাতু মুকতারিনীন। তাহলে তাঁর উপর সোনার কঙ্কন কেন ঢেলে দেওয়া হলো না, কিংবা ফেরেশতারা কেন মুকতারিনীন হয়ে তাঁর সঙ্গে এলো না? কুরতুবী ফালাওলার ব্যাখ্যা দেন 'হাল্লা' দিয়ে। আরবিতে এটা চ্যালেঞ্জের ভাষা: কেন হলো না?"
          },
          {
            "en": "The commentators add the condition Pharaoh leaves unspoken. At-Tabari reads it as: why were bracelets of gold not cast upon Musa, if he is truthful that he is the messenger of the Lord of the worlds? The Muyassar repeats that wording almost exactly, and al-Baghawi inserts in kana sadiqan, if he was truthful, straight after the opening words. The verb is passive, ulqiya, and al-Qurtubi names the agent Pharaoh had in mind: why has the Lord of Musa not cast bracelets of gold upon him, if he is truthful?",
            "bn": "ফেরাউন যে শর্তটা মুখে আনেনি, তাফসীরকারেরা সেটা জুড়ে দেন। তাবারীর পাঠ এমন: মূসা যদি সত্যি বলে থাকে যে সে জগতসমূহের রবের রাসূল, তাহলে তার উপর সোনার কঙ্কন ঢেলে দেওয়া হলো না কেন? মুয়াসসার প্রায় হুবহু একই কথা বলে। বাগাভী শুরুর শব্দগুলোর পরেই বসিয়ে দেন 'ইন কানা সাদিকান', অর্থাৎ যদি সে সত্যবাদী হয়। ক্রিয়াটি কর্মবাচ্যে, উলকিয়া। কুরতুবী বলে দেন ফেরাউনের মনে কর্তা কে ছিল: মূসার রব তার উপর সোনার কঙ্কন ঢেলে দিলেন না কেন, যদি সে সত্যবাদী হয়?"
          }
        ]
      },
      {
        "h": {
          "en": "Gold as a Badge of Rank",
          "bn": "সর্দারির নিশান সোনার কঙ্কন"
        },
        "p": [
          {
            "en": "At-Tabari takes aswira as the plural of siwar, the qulb, a bangle worn on the hand, and says the people of interpretation held the same. He gives two chains: from Ibn Abbas (RA), aqliba min dhahab, bangles of gold, and from Qatada the same words. Ibn Kathir, in the Arabic, calls them the ornaments placed on the hands, and names Ibn Abbas, Qatada and more than one other for it. As-Sa'di paraphrases the wish as Musa (AS) appearing adorned and handsome in jewellery and bracelets.",
            "bn": "তাবারী আসউইরাকে সিওয়ারের বহুবচন ধরেন। সিওয়ার মানে কুলব, হাতে পরার বালা। তিনি বলেন, তাফসীরবিদরাও এ কথাই বলেছেন। দুটি সূত্রে তিনি তা আনেন: ইবন আব্বাস (রাঃ) থেকে 'আকলিবাতুম মিন যাহাব', সোনার বালা, আর কাতাদা থেকেও একই শব্দ। ইবন কাসীর তাঁর আরবি তাফসীরে বলেন, এগুলো হাতে পরানো অলংকার। এ মত তিনি ইবন আব্বাস, কাতাদা ও আরও একাধিক জনের নামে উল্লেখ করেন। সা'দী ফেরাউনের ইচ্ছাটা এভাবে খুলে বলেন: মূসা (আঃ) কেন অলংকার আর কঙ্কনে সেজেগুজে সুন্দর চেহারায় হাজির হলেন না?"
          },
          {
            "en": "Why gold on the wrists? Al-Qurtubi answers that Pharaoh said it because it was the custom of the time and the dress of people of rank. He then reports Mujahid: when they made a man their chief, they put two bracelets on him and a collar of gold round his neck, as a mark of his leadership. Al-Baghawi reports the same from Mujahid in slightly different words, a bracelet and a collar of gold, as a sign of his chiefdom.",
            "bn": "কব্জিতে সোনা কেন? কুরতুবীর উত্তর, ফেরাউন কথাটা বলেছিল কারণ সেটাই ছিল তখনকার রেওয়াজ আর অভিজাতদের পোশাক। তারপর তিনি মুজাহিদের কথা আনেন: কাউকে নেতা বানালে তারা তাকে দুটি কঙ্কন পরাত, আর গলায় পরাত সোনার হার। এটা ছিল তার নেতৃত্বের চিহ্ন। বাগাভীও মুজাহিদ থেকে একই কথা আনেন, শব্দে সামান্য তফাত রেখে: একটি কঙ্কন আর সোনার একটি হার, যা তার সর্দারির প্রমাণ বহন করত।"
          },
          {
            "en": "Al-Baghawi then draws out what the demand meant: why has the Lord of Musa not cast bracelets of gold upon him, if he is a chief whom we are bound to obey? Read that way, the gold is not vanity for its own sake. It is a credential. Pharaoh is saying that a man who claims to carry a command over a king should at least wear the insignia that a tribe gives its leader. He has turned the question of whether Musa (AS) speaks for God into the question of whether he looks like a lord.",
            "bn": "এরপর বাগাভী দাবির ভেতরের অর্থটা বের করে আনেন: মূসার রব তাকে সোনার কঙ্কন পরিয়ে দিলেন না কেন, যদি সে এমন নেতা হয় যার আনুগত্য আমাদের উপর জরুরি? এভাবে পড়লে সোনা এখানে শুধু শখের জৌলুস নয়, একটা পরিচয়পত্র। ফেরাউন বলতে চাইছে, যে লোক রাজার উপর হুকুম জারির দাবি করে, অন্তত গোত্রপতির নিশানটুকু তো তার গায়ে থাকা উচিত। মূসা (আঃ) আল্লাহর পক্ষ থেকে কথা বলছেন কি না, এই প্রশ্নকে সে ঘুরিয়ে বানিয়েছে আরেক প্রশ্ন: তাঁকে দেখতে নেতার মতো লাগে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Aswira, Asawira, Asawir",
          "bn": "আসউইরা, আসাউইরা, আসাউইর"
        },
        "p": [
          {
            "en": "The word is read in several ways, and the tafsirs name the readers. Al-Qurtubi says Hafs read aswira, plural of siwar like akhmira from khimar; Ubayy read asawir and Ibn Mas'ud asawiir, with a long i; the rest read asawira, a plural of a plural. Al-Baghawi gives aswira to Hafs and Ya'qub and asawira to the others. At-Tabari says the general readers of Medina, Basra and Kufa read asawira, and that al-Hasan al-Basri is reported to have read aswira. Our text follows Hafs.",
            "bn": "শব্দটির একাধিক কিরাআত আছে, আর তাফসীরগুলো কারীদের নামও বলে দেয়। কুরতুবী বলেন, হাফস পড়েছেন আসউইরা, যা সিওয়ারের বহুবচন, যেমন খিমারের বহুবচন আখমিরা। উবাই পড়েছেন আসাউইর, ইবন মাসউদ দীর্ঘ ঈ দিয়ে আসাউঈর, আর বাকিরা আসাউইরা, যা বহুবচনের বহুবচন। বাগাভী আসউইরা পাঠটি হাফস ও ইয়াকুবের বলে উল্লেখ করেন, আসাউইরা বাকিদের। তাবারী বলেন, মদীনা, বসরা ও কূফার সাধারণ কারীরা পড়েছেন আসাউইরা, আর হাসান বাসরী সম্পর্কে বর্ণিত আছে যে তিনি পড়তেন আসউইরা। আমাদের এখানকার পাঠ হাফসের।"
          },
          {
            "en": "At-Tabari prefers the reading of the cities while calling the other sound in meaning. The grammarians then differ over the singular. Al-Qurtubi reports Abu 'Amr ibn al-'Ala that the singular of asawira is iswar, a dialect form of siwar. At-Tabari reports the same claim and doubts it: he knows no sound report from the Arabs of iswar for a bracelet, since iswar in their speech is a skilled archer among the Persians. He therefore takes asawira as the plural of aswira. The two are left as they stand.",
            "bn": "তাবারী শহরগুলোর কারীদের পাঠকে অগ্রাধিকার দেন, তবে অন্য পাঠটিকেও অর্থের দিক থেকে সঠিক বলেন। এরপর একবচন নিয়ে ব্যাকরণবিদদের মতভেদ। কুরতুবী আবু আমর ইবনুল আলার কথা আনেন: আসাউইরার একবচন ইসওয়ার, আর ইসওয়ার সিওয়ারেরই একটি আঞ্চলিক রূপ। তাবারীও দাবিটি উল্লেখ করেন, কিন্তু সন্দেহ প্রকাশ করেন। আরবদের কাছ থেকে কঙ্কন অর্থে ইসওয়ার শব্দের কোনো নির্ভরযোগ্য বর্ণনা তাঁর জানা নেই। তাদের ভাষায় ইসওয়ার মানে পারসিকদের দক্ষ তীরন্দাজ। তাই তিনি আসাউইরাকে আসউইরার বহুবচন ধরেন। দুই মত যেমন আছে তেমনই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels at His Side",
          "bn": "পাশে পাশে ফেরেশতার সারি"
        },
        "p": [
          {
            "en": "The second half of the demand turns on muqtarinin, from the root q-r-n, to join or pair. At-Tabari's own gloss: angels joined to one another, coming one after another, testifying for Musa (AS) that he is God's messenger to them. He then says the people of interpretation agreed on the sense while differing in wording, and gives three. Mujahid: walking together. Qatada, by two chains: in succession. As-Suddi: each one accompanying another. The Muyassar keeps at-Tabari's line almost word for word, ending with their testimony that he is God's messenger.",
            "bn": "দাবির দ্বিতীয় অংশ ঘুরছে মুকতারিনীন শব্দটিকে ঘিরে। এর ধাতু ক-র-ন, অর্থ জুড়ে দেওয়া বা জোড় বাঁধা। তাবারীর নিজের ব্যাখ্যা: ফেরেশতারা একে অপরের সঙ্গে জুড়ে, একের পর এক এসে মূসা (আঃ)-এর পক্ষে সাক্ষ্য দেবে যে তিনি তাদের প্রতি আল্লাহর রাসূল। তারপর তিনি বলেন, তাফসীরবিদরা মর্মে একমত, তবে শব্দে ভিন্ন, আর তিনটি ভাষ্য আনেন। মুজাহিদ: একসঙ্গে হেঁটে আসবে। কাতাদা, দুটি সূত্রে: একের পর এক। সুদ্দী: একজন আরেকজনের সঙ্গী হয়ে। মুয়াসসার তাবারীর কথাই প্রায় হুবহু রাখে, শেষ করে তাদের সাক্ষ্য দিয়ে যে তিনি আল্লাহর রাসূল।"
          },
          {
            "en": "Others give the angels a different job. Al-Qurtubi repeats Qatada's in succession and Mujahid's walking together, then adds Ibn Abbas (RA): helping him against whoever opposes him. He explains the picture as angels joined to Musa (AS) so that he grows strong by their number and directs them by his command, which would weigh more in people's hearts. As-Sa'di likewise has them helping him in his call and backing his word. Ibn Kathir, in the Arabic, has them surrounding him in his service and witnessing that he is truthful.",
            "bn": "অন্যেরা ফেরেশতাদের ভূমিকা দেখেন ভিন্নভাবে। কুরতুবী কাতাদার 'একের পর এক' আর মুজাহিদের 'একসঙ্গে হেঁটে' উল্লেখ করে যোগ করেন ইবন আব্বাস (রাঃ)-এর মত: যারা তাঁর বিরোধিতা করে, তাদের বিরুদ্ধে তাঁকে সাহায্য করবে। ছবিটা তিনি এভাবে বোঝান: ফেরেশতারা মূসা (আঃ)-এর সঙ্গে জুড়ে থাকবে, তাদের সংখ্যায় তিনি শক্তি পাবেন, নিজের হুকুমে তাদের চালাবেন, আর তাতে মানুষের মনে এর ছাপ পড়বে আরও গভীর। সা'দীর ব্যাখ্যাও কাছাকাছি: তারা তাঁর দাওয়াতে সাহায্য করবে আর তাঁর কথার পক্ষে দাঁড়াবে। ইবন কাসীরের আরবি তাফসীরে আছে, তারা খেদমতের জন্য তাঁকে ঘিরে থাকবে, আর সাক্ষ্য দেবে যে তিনি সত্যবাদী।"
          },
          {
            "en": "Al-Baghawi joins several of these in one line: in succession, accompanying one another, testifying to his truthfulness and helping him in his affair. Al-Qurtubi also records two older views of what the angels would have been for: helpers, in the view of Muqatil, or proof of his truthfulness, in the view of al-Kalbi. So the glosses range across marching together, arriving in succession, linked to one another, serving, bearing witness and lending strength. The commentators give them side by side, and this article does not choose among them.",
            "bn": "বাগাভী কয়েকটি ব্যাখ্যা এক বাক্যে জুড়ে দেন: একের পর এক, একে অপরের সঙ্গী হয়ে, তাঁর সত্যতার সাক্ষ্য দিয়ে আর তাঁর কাজে সাহায্য করে। কুরতুবী আরও দুটি পুরোনো মত উল্লেখ করেন, ফেরেশতারা কী কাজে আসত সে বিষয়ে। মুকাতিলের মতে সহযোগী হিসেবে, কালবীর মতে তাঁর সত্যতার প্রমাণ হিসেবে। ব্যাখ্যাগুলো তাই নানা দিকে ছড়ানো: একসঙ্গে হেঁটে আসা, একের পর এক আসা, পরস্পর জুড়ে থাকা, খেদমত করা, সাক্ষ্য দেওয়া, শক্তি জোগানো। তাফসীরকারেরা এগুলো পাশাপাশি রেখেছেন। এই লেখা কোনো একটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Measured Like Envoys",
          "bn": "রাজদূতের মাপে রাসূলের বিচার"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the trick inside the question. Pharaoh led his people to imagine that God's messengers ought to be like the messengers of kings in the world they could see, and he did not grasp that God's messengers are backed by heavenly hosts. Ibn Kathir says the same in his own terms: Pharaoh looked at the outward form and did not understand the inner meaning, which is plainer than what he was looking at, had he known. Both read the demand as a confusion of two kinds of authority.",
            "bn": "প্রশ্নের ভেতরের কৌশলটা কুরতুবী ধরিয়ে দেন। ফেরাউন তার লোকদের মনে এ ধারণা ঢুকিয়ে দিল যে আল্লাহর রাসূলদের হওয়া উচিত চোখে দেখা দুনিয়ার রাজাদের দূতের মতো। সে বোঝেনি, আল্লাহর রাসূলদের সাহায্য আসে আসমানি বাহিনী দিয়ে। ইবন কাসীর নিজের ভাষায় একই কথা বলেন: ফেরাউন বাইরের চেহারা দেখেছে, ভেতরের অর্থটা বোঝেনি, অথচ সে যদি জানত, ওটাই ছিল তার দেখা জিনিসের চেয়ে বেশি স্পষ্ট। দুজনের পাঠেই দাবিটা দুই রকম কর্তৃত্বকে গুলিয়ে ফেলার ফল।"
          },
          {
            "en": "Al-Qurtubi then answers on the demand's own ground. Every sensible person knows, he says, that God guarding Musa (AS), alone and unaided, from Pharaoh with all his followers, and supplying him with the staff and the white hand, said more than bracelets or an escort of angels could. He adds that the demand had no force, because the miracle had already come, and Pharaoh could have denied with angels present as he denied with the signs. He also notes that Pharaoh speaks of angels only by echoing Musa's words, since whoever does not know their Creator does not believe in angels.",
            "bn": "এরপর কুরতুবী দাবির নিজের মাঠেই জবাব দেন। তিনি বলেন, প্রত্যেক বুদ্ধিমান মানুষ জানে, মূসা (আঃ) ছিলেন একা, আর ফেরাউনের অনুসারী ছিল অগণিত। তবু আল্লাহ তাঁকে ফেরাউন থেকে রক্ষা করেছেন, তাঁকে দিয়েছেন লাঠি আর শুভ্র হাত। কঙ্কন বা ফেরেশতার বাহিনী যা বলতে পারত, এ তার চেয়ে অনেক বেশি বলে। তিনি আরও বলেন, দাবিটার কোনো জোর নেই, কারণ মুজিযা তো এসেই গেছে। নিদর্শন দেখেও যে অস্বীকার করেছে, ফেরেশতা এলেও সে অস্বীকার করতে পারত। তাঁর আরেকটি পর্যবেক্ষণ: ফেরাউন ফেরেশতার কথা বলেছে শুধু মূসার কথার পুনরাবৃত্তি করে, কারণ যে তাদের স্রষ্টাকে চেনে না, সে ফেরেশতায় বিশ্বাস করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knot That Was Loosened",
          "bn": "যে গিঁট খুলে দেওয়া হয়েছিল"
        },
        "p": [
          {
            "en": "The demand rests on the slur of 43:52, and the commentators answer that slur rather than repeat it. Ibn Kathir, in the English abridgement of his commentary on 43:51 to 43:56, calls Pharaoh's description of Musa (AS) a lie, and says it is Musa who was noble, truthful, righteous and upright. On the remark about his speech, Ibn Kathir recalls that Musa asked Allah to loosen a knot from his tongue, and that Allah answered him in 20:36: you have been granted your request, O Musa. The prayer itself, wahlul 'uqdatan min lisani, stands at 20:27.",
            "bn": "দাবিটা দাঁড়িয়ে আছে ৪৩:৫২ আয়াতের খোঁচার উপর। তাফসীরকারেরা সেই খোঁচা আর দোহরান না, তার জবাব দেন। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৪৩:৫১ থেকে ৪৩:৫৬ আয়াতের ব্যাখ্যায় তিনি মূসা (আঃ) সম্পর্কে ফেরাউনের বর্ণনাকে মিথ্যা বলেছেন। তাঁর কথায়, সম্মানিত, সত্যবাদী, নেককার ও সৎ ছিলেন মূসাই। কথা বলা নিয়ে ফেরাউনের খোঁটার জবাবে ইবন কাসীর মনে করিয়ে দেন, মূসা আল্লাহর কাছে জিভের গিঁট খুলে দেওয়ার দোয়া করেছিলেন, আর আল্লাহ ২০:৩৬ আয়াতে তাঁকে জবাব দিয়েছিলেন: হে মূসা, তুমি যা চেয়েছ তা তোমাকে দেওয়া হলো। দোয়াটি, ওয়াহলুল উকদাতাম মিল লিসানী, আছে ২০:২৭ আয়াতে।"
          },
          {
            "en": "Ibn Kathir adds that something had happened to Musa's tongue as a child, when it was burnt by a coal, and that some trace may have remained which he had not asked to be removed, as al-Hasan al-Basri suggested, since he asked only for what stood in the way of conveying the message. A person, Ibn Kathir says, cannot be blamed for physical matters beyond his control, and Pharaoh knew that well enough; he spoke to confuse and mislead his people.",
            "bn": "ইবন কাসীর আরও বলেন, ছোটবেলায় জ্বলন্ত অঙ্গারে মূসার জিভ পুড়ে গিয়েছিল। হাসান বাসরীর অনুমান, হয়তো তার কিছুটা চিহ্ন রয়ে গিয়েছিল, যা দূর করার দোয়া তিনি করেননি। কারণ তিনি চেয়েছিলেন শুধু ততটুকু, যতটুকু রিসালাত পৌঁছানোর পথে বাধা ছিল। ইবন কাসীরের কথায়, যে শারীরিক ব্যাপার মানুষের হাতে নেই, তার জন্য কাউকে দোষ দেওয়া যায় না। ফেরাউন তা ভালোই জানত। সে কথাটা বলেছিল তার লোকদের ধোঁকা দিতে আর বিপথে নিতে।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 43:52 and 43:53, offers two readings of the remark. Either Pharaoh remembered only Musa's earlier state, though the impediment had been removed through his own supplication, or Pharaoh meant that Musa could not put forward arguments to satisfy him. Ma'arif calls that second charge false, because Musa (AS) had overwhelmed Pharaoh with proofs he could not answer. Either way, the speech the Qur'an records is Pharaoh's, and what it says about the prophet is answered, not adopted.",
            "bn": "মাআরিফুল কুরআন ৪৩:৫২ ও ৪৩:৫৩ আয়াতের আলোচনায় মন্তব্যটির দুটি ব্যাখ্যা দেয়। হয় ফেরাউন মূসার আগের অবস্থাটাই মনে রেখেছিল, অথচ তাঁর নিজের দোয়ায় সেই জড়তা দূর হয়ে গিয়েছিল। নয়তো ফেরাউন বোঝাতে চেয়েছিল, মূসা তাকে সন্তুষ্ট করার মতো যুক্তি দাঁড় করাতে পারেন না। দ্বিতীয় অভিযোগটিকে মাআরিফ মিথ্যা বলে, কারণ মূসা (আঃ) এমন সব প্রমাণ দিয়ে ফেরাউনকে পরাস্ত করেছিলেন, যার জবাব তার কাছে ছিল না। যেভাবেই পড়ুন, কুরআন যে কথাগুলো তুলে ধরেছে সেগুলো ফেরাউনের। নবী সম্পর্কে সেখানে যা আছে, কুরআন তার জবাব দিয়েছে, নিজের কথা বলে মেনে নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Speech Was For",
          "bn": "ভাষণটা ছিল কার জন্য"
        },
        "p": [
          {
            "en": "The next verse, 43:54, tells how the speech landed: fa-stakhaffa qawmahu fa-ata'uhu, he made his people light-minded and they obeyed him. Ibn Kathir's English abridgement glosses it as confusing them and calling them to misguidance, and they answered him. So the gold and the angels were never a sincere request for evidence. Al-Qurtubi says Pharaoh made his people imagine a false standard, and Ibn Kathir says he spoke to mislead them. The audience of 43:53 is the crowd at Pharaoh's court, and the bracelets are a line written for them.",
            "bn": "পরের আয়াত, ৪৩:৫৪, জানায় ভাষণটার ফল কী হলো: ফাসতাখাফফা কাওমাহু ফাআতাউহু, সে তার লোকদের হালকা-বুদ্ধি বানিয়ে ফেলল, আর তারা তার কথা মেনে নিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এর ব্যাখ্যা: সে তাদের বিভ্রান্ত করল, গোমরাহির দিকে ডাকল, আর তারা সাড়া দিল। কাজেই সোনা আর ফেরেশতার দাবি কখনোই প্রমাণ চাওয়ার আন্তরিক অনুরোধ ছিল না। কুরতুবী বলেন, ফেরাউন তার লোকদের মনে একটা ভুল মাপকাঠি বসিয়ে দিয়েছিল। ইবন কাসীর বলেন, সে কথা বলেছিল তাদের বিপথে নিতে। ৪৩:৫৩ আয়াতের শ্রোতা ফেরাউনের দরবারের ভিড়, আর কঙ্কনের কথাটা লেখা হয়েছিল তাদের জন্যই।"
          },
          {
            "en": "Two plain statements belong here. This verse reports what one ruler said in one story, and it licenses nothing against any living person or community; no ruler or people today is named by it. And no tafsir consulted here attaches a hadith to 43:53. The narration Ibn Kathir's English abridgement brings in this passage is cited on 43:55, about provision given to a sinner as a slow drawing into ruin, and it is not attached to this verse. No occasion of revelation is given for it either.",
            "bn": "এখানে দুটি কথা সোজাসুজি বলে রাখা দরকার। আয়াতটি একটি কাহিনিতে একজন শাসকের কথা জানায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এতে নেই, আর এ আয়াত আজকের কোনো শাসক বা জাতির নাম নেয় না। দ্বিতীয় কথা, যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৪৩:৫৩ আয়াতের সঙ্গে কোনো হাদিস জোড়েনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই অংশে যে বর্ণনাটি আনে, তা ৪৩:৫৫ আয়াতের আলোচনায়। তার বিষয়: গুনাহগারকে রিজিক দিয়ে যাওয়া আসলে তাকে ধীরে ধীরে ধ্বংসের দিকে টেনে নেওয়া। এ আয়াতের সঙ্গে সেটি যুক্ত নয়। আয়াতটির কোনো শানে নুযূলও উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Message, Not the Wrist",
          "bn": "কব্জি নয়, বার্তা ওজন করা"
        },
        "p": [
          {
            "en": "The temptation Pharaoh played on did not end with him. People still look for the bracelets: the title, the wealth, the crowd walking behind a speaker, and they let these settle whether a word is true. The verse, read with al-Qurtubi and Ibn Kathir, turns that around. The proof that mattered was the one Pharaoh would not look at: a man without gold or escort, kept safe against a court and carrying signs from his Lord. What the eye counts first is often the least telling thing in the room.",
            "bn": "ফেরাউন যে দুর্বলতাকে কাজে লাগিয়েছিল, তা তার সঙ্গে শেষ হয়ে যায়নি। মানুষ আজও কঙ্কন খোঁজে: পদবি, টাকা, বক্তার পেছনে হাঁটা ভিড়। আর এগুলো দিয়েই ঠিক করে ফেলে কোনো কথা সত্য কি না। কুরতুবী আর ইবন কাসীরের আলোয় পড়লে আয়াতটি হিসাবটা উল্টে দেয়। আসল প্রমাণ ছিল সেটাই, যার দিকে ফেরাউন তাকাতে চায়নি। সোনা নেই, সঙ্গী বাহিনী নেই, এমন একজন মানুষ গোটা দরবারের সামনে নিরাপদ, হাতে তাঁর রবের নিদর্শন। চোখ যা প্রথমে গোনে, অনেক সময় সেটাই সবচেয়ে কম কথা বলে।"
          },
          {
            "en": "The turn applies inward too. When a sound word comes from someone poor, plain-spoken or unknown, the honest response is to weigh the word. When an argument reaches for a person's looks or speech instead of answering what he said, that is itself a sign the argument has run out. Pharaoh's demand is preserved so that the reader can recognise the move. Ask what the truth is, not what it is wearing, and judge a messenger by what he brings.",
            "bn": "কথাটা নিজের দিকেও ফেরে। গরিব, সাদাসিধে বা অচেনা কারও মুখ থেকে সঠিক কথা এলে সৎ জবাব হলো কথাটাকে ওজন করা। কোনো তর্ক যখন বক্তার কথার জবাব না দিয়ে তার চেহারা বা বলার ধরন নিয়ে পড়ে, তখন বুঝতে হবে তর্কের পুঁজি ফুরিয়ে গেছে। ফেরাউনের দাবিটা কুরআনে রয়ে গেছে, যাতে পাঠক এই চালটা চিনতে পারেন। সত্যের গায়ে কী আছে তা নয়, সত্যটা কী তা জিজ্ঞেস করুন। আর রাসূলকে বিচার করুন তিনি যা নিয়ে এসেছেন তা দিয়ে।"
          }
        ]
      }
    ]
  },
  "43:55": {
    "sections": [
      {
        "h": {
          "en": "The Third Falamma",
          "bn": "তৃতীয় ফালাম্মা"
        },
        "p": [
          {
            "en": "Fa-lamma asafuna intaqamna minhum fa-aghraqnahum ajma'in: so when they angered Us, We took retribution from them and drowned them all. Six Arabic words close the account of Musa (AS) and Pharaoh that opens at 43:46. The passage turns three times on the same word, fa-lamma, so when. In 43:47, when Musa (AS) brought Our signs, they laughed at them. In 43:50, when We removed the affliction, they broke their word. In the first two, the clause after when tells what the people did. In the third, here, it tells what Allah did.",
            "bn": "ফালাম্মা আসাফূনান তাকামনা মিনহুম ফাআগরাকনাহুম আজমাঈন: অতঃপর যখন তারা আমাকে রাগান্বিত করল, আমি তাদের থেকে প্রতিশোধ নিলাম এবং সবাইকে ডুবিয়ে দিলাম। আরবিতে মাত্র ছয়টি শব্দ, আর এতেই শেষ হয় মূসা (আঃ) ও ফেরাউনের সেই বিবরণ, যা শুরু হয়েছিল ৪৩:৪৬ আয়াতে। পুরো অংশটি তিনবার একই শব্দে মোড় নেয়: ফালাম্মা, অর্থাৎ অতঃপর যখন। ৪৩:৪৭ আয়াতে মূসা (আঃ) যখন নিদর্শন নিয়ে এলেন, তারা হাসতে লাগল। ৪৩:৫০ আয়াতে আল্লাহ যখন শাস্তি সরিয়ে নিলেন, তারা কথা ভাঙল। প্রথম দুই বারে 'যখন'-এর পরের অংশ জানায় মানুষ কী করল। তৃতীয়বার, এখানে এসে, তা জানায় আল্লাহ কী করলেন।"
          },
          {
            "en": "Between the first falamma and the third lie the steps this verse takes for granted. Verse 43:48 says that every sign shown to them was greater than its sister, and that they were seized with affliction so that they might return. They asked Musa (AS) to pray for them, promised to be guided, and broke the promise. Pharaoh then boasted of the kingdom of Egypt and its rivers, and 43:54 says he made his people light-minded and they obeyed him, for they were a defiantly disobedient people. The verse does not open the story. It ends a long road already walked.",
            "bn": "প্রথম আর তৃতীয় ফালাম্মার মাঝখানে আছে সেই ধাপগুলো, যা এ আয়াত ধরে নিয়েই কথা বলে। ৪৩:৪৮ আয়াত জানায়, তাদের যে নিদর্শনই দেখানো হতো, তা হতো আগেরটির চেয়ে বড়। শাস্তি দিয়ে তাদের পাকড়াও করা হয়েছিল, যাতে তারা ফিরে আসে। তারা মূসা (আঃ)-কে দোয়া করতে বলেছিল, সৎপথে চলার কথা দিয়েছিল, তারপর সেই কথা ভেঙেছিল। এরপর ফেরাউন মিসরের রাজত্ব আর তার নদীগুলো নিয়ে বড়াই করল। ৪৩:৫৪ বলে, সে তার জাতিকে বোকা বানাল আর তারা তাকে মেনে নিল, কারণ তারা ছিল পাপাচারী সম্প্রদায়। আয়াতটি কাহিনি শুরু করে না। অনেক দূরের এক পথ পেরোনোর পর তা পথের শেষটা জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Angered, in Every Chain",
          "bn": "প্রতিটি সনদে একই অর্থ"
        },
        "p": [
          {
            "en": "At-Tabari gives the meaning in one word: asafuna, aghdabuna, they angered Us, and says the people of interpretation held the same. He then lists them. From Ibn Abbas (RA) he brings two chains, one giving askhatuna, they provoked Our displeasure, the other lamma aghdabuna, when they angered Us. Mujahid says aghdabuna. Qatada, in one chain, says aghdabu rabbahum, they angered their Lord, and in another gives the single word. Ibn Zayd says the same. Al-Baghawi writes nothing on the word except aghdabuna, angered Us, and moves on to the rest of the verse.",
            "bn": "তাবারী অর্থটা দেন এক শব্দে: আসাফূনা মানে আগদাবূনা, তারা আমাকে রাগান্বিত করল। তিনি বলেন, তাফসীরের আলেমরাও এ কথাই বলেছেন। তারপর তিনি তাঁদের নাম গুনে দেন। ইবন আব্বাস (রাঃ) থেকে তিনি দুটি সনদ আনেন। একটিতে আছে আসখাতূনা, তারা আমার অসন্তোষ ডেকে আনল। অন্যটিতে লাম্মা আগদাবূনা, যখন তারা আমাকে রাগান্বিত করল। মুজাহিদ বলেন আগদাবূনা। কাতাদা এক সনদে বলেন, আগদাবূ রাব্বাহুম, তারা তাদের রবকে রাগান্বিত করল, আরেক সনদে শুধু ওই এক শব্দ। ইবন যায়দও তা-ই বলেন। বাগাভী শব্দটির ব্যাখ্যায় আগদাবূনা ছাড়া আর কিছু লেখেন না, সরাসরি আয়াতের বাকি অংশে চলে যান।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, has the same two reports from Ibn Abbas (RA): askhatuna through 'Ali ibn Abi Talha, and aghdabuna through ad-Dahhak. He then lists others who said the same: Ibn Abbas again, Mujahid, 'Ikrima, Sa'id ibn Jubayr, Muhammad ibn Ka'b al-Qurazi, Qatada, as-Suddi and other commentators. As-Sa'di adds two words that matter, bi-af'alihim: they angered Us by their deeds. The Muyassar names those deeds: by disobeying Us, and by belying Musa (AS) and the signs he brought. The anger, in every one of these glosses, answers something done.",
            "bn": "ইবন কাসীর আরবি তাফসীরে ইবন আব্বাস (রাঃ) থেকে সেই দুটি বর্ণনাই আনেন: আলী ইবন আবী তালহার সূত্রে আসখাতূনা, আর দাহহাকের সূত্রে আগদাবূনা। এরপর যাঁরা একই কথা বলেছেন তাঁদের তালিকা দেন: আবারও ইবন আব্বাস, মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবায়র, মুহাম্মাদ ইবন কা'ব আল-কুরাযী, কাতাদা, সুদ্দী এবং আরও অনেক মুফাসসির। সা'দী দুটি শব্দ যোগ করেন, যার ওজন আছে: বিআফআলিহিম, অর্থাৎ নিজেদের কাজকর্ম দিয়ে তারা রাগান্বিত করল। মুয়াসসার সেই কাজগুলোর নাম বলে দেয়: আমার নাফরমানি করে, আর মূসা (আঃ) ও তাঁর আনা নিদর্শনগুলোকে মিথ্যা বলে। এসব ব্যাখ্যার প্রতিটিতে ক্রোধ আসে কোনো কৃতকর্মের জবাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Displeasure and Anger Told Apart",
          "bn": "অসন্তোষ আর ক্রোধের ফারাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi keeps the two reports from Ibn Abbas (RA) apart. Through ad-Dahhak: ghazuna wa aghdabuna, they enraged Us and angered Us. Through 'Ali ibn Abi Talha: askhatuna. Then he quotes al-Mawardi, who says the two meanings differ. Sakhat, displeasure, is the showing of dislike. Ghadab, anger, is the will to exact retribution. On that account the two glosses are not loose synonyms. Read beside the verse, al-Mawardi's definition of anger fits its order closely, since the very next word is intaqamna, We took retribution.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর দুটি বর্ণনা আলাদা করে রাখেন। দাহহাকের সূত্রে: গাযূনা ওয়া আগদাবূনা, তারা আমাকে ক্ষুব্ধ করল, রাগান্বিত করল। আলী ইবন আবী তালহার সূত্রে: আসখাতূনা। তারপর তিনি মাওয়ারদীর কথা আনেন। মাওয়ারদী বলেন, দুটির অর্থ আলাদা। সাখাত বা অসন্তোষ হলো অপছন্দ প্রকাশ করা। গাদাব বা ক্রোধ হলো প্রতিশোধ নেওয়ার ইচ্ছা। এ হিসাবে দুটি ব্যাখ্যা একে অপরের ঢিলেঢালা প্রতিশব্দ নয়। আয়াতের পাশে রেখে পড়লে মাওয়ারদীর দেওয়া ক্রোধের সংজ্ঞা তার ক্রমের সঙ্গে বেশ মিলে যায়, কারণ ঠিক পরের শব্দটিই ইনতাকামনা, আমি প্রতিশোধ নিলাম।"
          },
          {
            "en": "As-Suddi, in at-Tabari, says aghdabuna and then reaches for the same root elsewhere in the Qur'an: the words of Ya'qub (AS), ya asafa 'ala Yusuf, which he explains as ya huzni 'ala Yusuf, O my grief for Yusuf (12:84). The root a-s-f thus carries grief on a father's lips in one surah and anger in this verse. That double sense is part of why the commentators stop over asafuna at all, and it leads straight to the question of how such a word is said of Allah.",
            "bn": "তাবারীর তাফসীরে সুদ্দী আগদাবূনা বলার পর কুরআনের আরেক জায়গায় একই ধাতু দেখিয়ে দেন। ইয়াকূব (আঃ) বলেছিলেন, ইয়া আসাফা আলা ইউসুফ। সুদ্দী এর ব্যাখ্যা দেন, ইয়া হুযনী আলা ইউসুফ: হায়, ইউসুফের জন্য আমার দুঃখ (১২:৮৪)। তাহলে আলিফ-সীন-ফা ধাতুটি এক সূরায় এক বাবার মুখে শোক, আর এ আয়াতে ক্রোধ। এই দ্বৈত অর্থের কারণেই মুফাসসিররা আসাফূনা শব্দে এসে থামেন। আর সেখান থেকেই সরাসরি প্রশ্ন ওঠে: এমন শব্দ আল্লাহর ক্ষেত্রে বলা হলে তার মানে কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger Said of Allah",
          "bn": "আল্লাহর ক্ষেত্রে ক্রোধ শব্দটি"
        },
        "p": [
          {
            "en": "Here the commentators part ways. At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar gloss asafuna as angered Us and leave the anger ascribed to Allah as the verse ascribes it, with no further account of what it is. Al-Qurtubi records al-Qushayri, who says asaf here means anger, and that anger from Allah is either the will to punish, and so an attribute of the Essence, or the punishment itself, and so an attribute of action. Al-Qurtubi adds that this is the meaning of al-Mawardi's words.",
            "bn": "এখানে এসে মুফাসসিরদের পথ আলাদা হয়ে যায়। তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার আসাফূনার অর্থ করেন 'আমাকে রাগান্বিত করল', এবং আয়াত যেভাবে ক্রোধকে আল্লাহর সঙ্গে যুক্ত করেছে, সেভাবেই রেখে দেন। এর স্বরূপ নিয়ে আর কিছু বলেন না। কুরতুবী কুশায়রীর মত উল্লেখ করেন। কুশায়রী বলেন, এখানে আসাফ মানে ক্রোধ। আর আল্লাহর ক্রোধ হয় শাস্তি দেওয়ার ইচ্ছা, তখন তা সত্তাগত গুণ। নয়তো তা খোদ শাস্তি, তখন তা কর্মগত গুণ। কুরতুবী যোগ করেন, মাওয়ারদীর কথার মর্মও এটাই।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ruh al-Ma'ani, goes further: since Allah is pure of the states of anger and sorrow, the meaning is that their behaviour caused Us to decide that they should be punished. These are two ways of handling the word, one that repeats it as the verse gives it and one that explains it, and this article leaves them side by side without choosing. Both agree on what the hearer must take from the verse: the retribution answered their deeds, and it came from Allah.",
            "bn": "মাআরিফুল কুরআন রূহুল মাআনীর বরাতে আরও এক ধাপ এগোয়। তার কথা, আল্লাহ ক্রোধ ও দুঃখের অবস্থা থেকে পবিত্র। তাই অর্থ হলো, তাদের আচরণের কারণে আমি স্থির করলাম যে তাদের শাস্তি দেওয়া হবে। শব্দটিকে সামলানোর এ দুটি ধরন। একটি আয়াত যেমন বলেছে তেমনই রেখে দেয়, অন্যটি তার ব্যাখ্যা করে। এ লেখা দুটিকে পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না। তবে শ্রোতার যা বোঝার, তাতে দুই পক্ষই একমত: শাস্তি এসেছিল তাদের কৃতকর্মের জবাবে, আর তা এসেছিল আল্লাহর কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Angering Those Who Stood With Him",
          "bn": "তাঁর পক্ষের মানুষদের রাগানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more reading, introduced only with qila, it was said. Asafuna may mean they angered Our messengers and Our friends among the believers, such as the sorcerers and the Children of Israel. He compares it with two other verses in which an act against Allah means an act against those who are His: those who yu'dhuna Allah, who harm Allah (33:57), and those who yuharibuna Allah, who wage war against Allah (5:33), meaning, he says, His friends and His messengers.",
            "bn": "কুরতুবী আরও একটি ব্যাখ্যা আনেন, শুধু 'কীলা', বলা হয়েছে, এ কথা দিয়ে শুরু করে। আসাফূনা মানে হতে পারে, তারা আমার রসূলদের আর মুমিনদের মধ্যে আমার বন্ধুদের রাগান্বিত করল, যেমন জাদুকররা ও বনী ইসরাঈল। তিনি এটিকে আরও দুটি আয়াতের সঙ্গে মেলান, যেখানে আল্লাহর বিরুদ্ধে কাজ মানে তাঁর আপন লোকদের বিরুদ্ধে কাজ। যারা ইউযূনাল্লাহ, আল্লাহকে কষ্ট দেয় (৩৩:৫৭), আর যারা ইউহারিবূনাল্লাহ, আল্লাহর বিরুদ্ধে যুদ্ধ করে (৫:৩৩)। তিনি বলেন, অর্থাৎ তাঁর বন্ধুদের ও তাঁর রসূলদের বিরুদ্ধে।"
          },
          {
            "en": "The reading keeps the human side of the story in view. The sorcerers and the Children of Israel are not named in this verse, but al-Qurtubi's unnamed source sees them inside its first word. He reports the reading without adopting it, and it stands beside the main gloss rather than replacing it. Even so, it leaves a plain thought for the reader: what is done to believers who are weak and have no one to defend them is not lost, and it is reckoned with Allah.",
            "bn": "এ ব্যাখ্যা কাহিনির মানুষগুলোকে চোখের সামনে রাখে। জাদুকরদের বা বনী ইসরাঈলের নাম এ আয়াতে নেই, তবু কুরতুবীর অনামা সূত্রটি আয়াতের প্রথম শব্দেই তাদের দেখতে পায়। কুরতুবী মতটি উল্লেখ করেন, নিজের বলে গ্রহণ করেন না। তাই এটি মূল ব্যাখ্যার পাশে থাকে, তার জায়গা নেয় না। তবু পাঠকের জন্য একটা সোজা কথা রেখে যায়: দুর্বল, অসহায় মুমিনদের সঙ্গে যা করা হয়, তা হারিয়ে যায় না। আল্লাহর কাছে তার হিসাব আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastened, and Leaving No One",
          "bn": "দুনিয়াতেই, আর কাউকে বাদ না রেখে"
        },
        "p": [
          {
            "en": "Intaqamna minhum: We took retribution from them. Ibn Zayd, in at-Tabari, explains it as retribution with the hastened punishment that We hastened for them, and goes on: so We drowned them all in the sea. The Muyassar repeats that wording almost exactly. In both, the drowning is how the retribution is named; the verse does not describe some further penalty before it. And ajma'in, all of them, which at-Tabari's report renders jami'an, leaves no one of that host outside it.",
            "bn": "ইনতাকামনা মিনহুম: আমি তাদের থেকে প্রতিশোধ নিলাম। তাবারীর তাফসীরে ইবন যায়দ এর ব্যাখ্যা দেন: তাদের জন্য যে শাস্তি আমি দুনিয়াতেই ত্বরান্বিত করলাম, সেই শাস্তি দিয়ে প্রতিশোধ নিলাম। তারপর বলেন: এভাবে তাদের সবাইকে সাগরে ডুবিয়ে দিলাম। মুয়াসসার প্রায় হুবহু একই কথা বলে। দুই জায়গাতেই প্রতিশোধটার নাম ডুবিয়ে দেওয়া। আয়াত তার আগে আলাদা কোনো শাস্তির বিবরণ দেয় না। আর আজমাঈন, অর্থাৎ সবাই, যা তাবারীর বর্ণনায় জামীআন, সেই দলের কাউকেই এর বাইরে রাখে না।"
          },
          {
            "en": "Hastened is the commentators' word, and it is worth noticing because of how much waiting came first. 'Ajil sets the punishment in this world, as against what is kept for later. It does not mean early. The passage has already shown signs growing greater, affliction sent so that they might return, and affliction lifted when they asked. The verse places the drowning at the end of everything 43:46 to 43:54 describes, after every opening had been met with laughter, a broken pledge or obedience to a boast.",
            "bn": "'ত্বরান্বিত' শব্দটি মুফাসসিরদের, আর এর আগে কত দীর্ঘ অপেক্ষা ছিল, সে কারণেই শব্দটি খেয়াল করার মতো। আজিল মানে শাস্তি এসেছে এই দুনিয়াতেই, পরের জন্য রেখে দেওয়া হয়নি। এর মানে আগেভাগে নয়। অংশটি এর আগেই দেখিয়েছে: নিদর্শন ক্রমে বড় হয়েছে, ফিরে আসার জন্য বিপদ পাঠানো হয়েছে, আর তারা চাইতেই বিপদ সরিয়ে নেওয়া হয়েছে। ৪৩:৪৬ থেকে ৪৩:৫৪ পর্যন্ত যা কিছু বলা হয়েছে, তার একেবারে শেষে আয়াতটি ডুবিয়ে দেওয়ার কথা রাখে। ততক্ষণে প্রতিটি সুযোগের জবাব এসেছে হাসি, ভাঙা অঙ্গীকার কিংবা এক বড়াইকারীর আনুগত্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Before the Seizing",
          "bn": "পাকড়াওয়ের আগের অবকাশ"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a sound hadith directly to this verse. Ibn Kathir relays, through Ibn Abi Hatim, a narration from 'Uqbah ibn 'Amir raised to the Prophet ﷺ on worldly gifts and persistence in sin, followed by a recitation of this verse. He gives it no grading in the text fetched here, so it is only mentioned and nothing is built on it. A general narration in Sahih al-Bukhari, not attached to this verse, speaks to the pattern of delay and then seizure.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর ইবন আবী হাতিমের সূত্রে উকবা ইবন আমির (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন। বিষয় দুনিয়ার নিয়ামত আর গুনাহে লেগে থাকা, আর শেষে এ আয়াত তিলাওয়াতের কথা আছে। এখানে পাওয়া পাঠে তিনি এর কোনো মান উল্লেখ করেননি। তাই এর শুধু উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। সহীহ বুখারীতে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, তবে অবকাশ আর তারপর পাকড়াওয়ের ধারাটি তুলে ধরে।"
          },
          {
            "en": "Abu Musa (RA) narrates that Allah's Messenger ﷺ said: \"Allah gives respite to the oppressor, but when He takes him over, He never releases him.\" Then he recited: \"Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: Painful indeed, and severe is His seizure\" (11:102). It is Sahih al-Bukhari 4686, and the verse the Prophet ﷺ recited with it is from Surat Hud, not this verse. Read beside 43:55, it names the pattern that the story of Pharaoh shows.",
            "bn": "আবূ মূসা (রাঃ) বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: \"আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে ধরেন, আর ছাড়েন না।\" তারপর তিনি তিলাওয়াত করলেন: \"আর এমনই তোমার রবের পাকড়াও, যখন তিনি জনপদগুলোকে পাকড়াও করেন এমন অবস্থায় যে তারা জুলুমে লিপ্ত। নিশ্চয় তাঁর পাকড়াও যন্ত্রণাদায়ক, কঠোর\" (১১:১০২)। হাদীসটি সহীহ বুখারী ৪৬৮৬। নবী ﷺ এর সঙ্গে যে আয়াত তিলাওয়াত করেছিলেন, তা সূরা হূদের, এ আয়াত নয়। তবে ৪৩:৫৫-এর পাশে রেখে পড়লে, ফেরাউনের কাহিনি যে ধারা দেখায়, হাদীসটি তার নাম বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heedlessness and the Sudden End",
          "bn": "গাফলত আর আকস্মিক পরিণতি"
        },
        "p": [
          {
            "en": "Early voices read the verse as a warning to the living. Al-Qurtubi quotes 'Umar ibn Dharr: O you who disobey Allah, do not be deceived by the length of Allah's forbearance with you, and beware His asaf, for He said: so when they angered Us, We took retribution from them. Ibn Kathir records 'Umar ibn 'Abd al-'Aziz: I found retribution together with heedlessness, meaning this verse. The two sayings meet: forbearance is long, and heedlessness is where retribution is found.",
            "bn": "পূর্বসূরিদের কেউ কেউ আয়াতটিকে জীবিতদের জন্য সতর্কবাণী হিসেবে পড়েছেন। কুরতুবী উমর ইবন যারের কথা আনেন: হে আল্লাহর নাফরমানির লোকেরা, তোমাদের প্রতি আল্লাহর দীর্ঘ সহনশীলতা দেখে ধোঁকা খেয়ো না। তাঁর আসাফ থেকে সাবধান হও, কারণ তিনি বলেছেন: যখন তারা আমাকে রাগান্বিত করল, আমি তাদের থেকে প্রতিশোধ নিলাম। ইবন কাসীর উমর ইবন আবদুল আযীযের কথা লেখেন: আমি দেখেছি, শাস্তি থাকে গাফলতের সঙ্গে। তাঁর ইঙ্গিত এ আয়াতের দিকেই। দুটি কথা এক জায়গায় মেলে: সহনশীলতা দীর্ঘ, আর শাস্তি মেলে গাফলতের মধ্যে।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Abi Hatim, from Tariq ibn Shihab: he was with 'Abdullah when sudden death was mentioned, and 'Abdullah said that it is a relief for the believer and a source of regret for the disbeliever. Then he recited this verse. These are 'Abdullah's own words, not words raised to the Prophet ﷺ, and Ibn Kathir gives no grading for the chain. Recited after talk of sudden death, the verse is heard as an end that left no time to turn.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে তারিক ইবন শিহাব থেকে আরেকটি বর্ণনা আনেন। তিনি আবদুল্লাহর কাছে ছিলেন, তখন আকস্মিক মৃত্যুর কথা উঠল। আবদুল্লাহ বললেন, তা মুমিনের জন্য হালকা হওয়া, আর কাফিরের জন্য আফসোস। তারপর তিনি এ আয়াত তিলাওয়াত করলেন। কথাগুলো আবদুল্লাহর নিজের, নবী ﷺ পর্যন্ত পৌঁছানো নয়, আর ইবন কাসীর এর সনদের কোনো মান উল্লেখ করেননি। আকস্মিক মৃত্যুর আলোচনার পর তিলাওয়াত করায় আয়াতটি শোনায় এমন এক পরিণতির মতো, যা ফিরে আসার সময় দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Precedent, Not a Verdict",
          "bn": "দৃষ্টান্ত, রায় নয়"
        },
        "p": [
          {
            "en": "The next verse completes the thought: fa-ja'alnahum salafan wa mathalan lil-akhirin, and We made them a precedent and an example for the later peoples (43:56). The Muyassar explains salaf as a precedent for whoever comes after them and does as they did, in deserving punishment, and mathal as a lesson and admonition. As-Sa'di: so that those who take lessons may take them from these people. In Ibn Kathir's English abridgement, Abu Mijlaz says a precedent for others who do the same, and he and Mujahid say an example, a lesson to those who come after.",
            "bn": "পরের আয়াত কথাটি পূর্ণ করে: ফাজাআলনাহুম সালাফাঁও ওয়া মাসালাল লিল-আখিরীন, আর আমি তাদের করলাম অতীতের নজির এবং পরবর্তীদের জন্য দৃষ্টান্ত (৪৩:৫৬)। মুয়াসসার বলে, সালাফ মানে তাদের পরে যারা একই কাজ করে শাস্তির যোগ্য হবে, তাদের জন্য নজির। আর মাসাল মানে শিক্ষা ও উপদেশ। সা'দী বলেন, যাতে শিক্ষা নিতে চাওয়া মানুষ এদের থেকে শিক্ষা নেয়। ইবন কাসীরের ইংরেজি সংক্ষেপে আবূ মিজলায বলেন, যারা একই কাজ করে তাদের জন্য নজির। তিনি ও মুজাহিদ বলেন, দৃষ্টান্ত মানে পরবর্তীদের জন্য শিক্ষা।"
          },
          {
            "en": "That is where the verse stops, and it should be said plainly. It describes Pharaoh and his host, who were drowned, and it licenses nothing against any living Egyptian or any other people today. It gives no warrant to call a present-day flood, storm or disaster the anger of this verse, or to point at those who suffer it. The example is offered to later hearers to examine themselves by, not to pass sentence on others. The commentators who explain it here all read it as a lesson for whoever takes heed.",
            "bn": "আয়াত ঠিক এখানেই থামে, আর কথাটা সোজাসুজি বলা দরকার। আয়াতটি ফেরাউন ও তার দলবলের কথা বলে, যাদের ডুবিয়ে দেওয়া হয়েছিল। আজকের কোনো মিসরীয় বা অন্য কোনো জাতির বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো বন্যা, ঝড় বা বিপর্যয়কে এ আয়াতের ক্রোধ বলে দেওয়ার, কিংবা দুর্গতদের দিকে আঙুল তোলার কোনো অধিকারও এটি দেয় না। দৃষ্টান্তটি পরের শ্রোতাদের দেওয়া হয়েছে নিজেদের যাচাই করার জন্য, অন্যের উপর রায় দেওয়ার জন্য নয়। এখানে যাঁরা এর ব্যাখ্যা দিয়েছেন, তাঁরা সবাই একে পড়েছেন শিক্ষা নিতে চাওয়া মানুষের জন্য শিক্ষা হিসেবে।"
          },
          {
            "en": "Read that way, the verse asks something of its reader that is hard to postpone. Signs that grow plainer, hardships lifted after a promise, a promise forgotten once the hardship is gone: these patterns are not only Pharaoh's. The verse does not say that every delay ends in drowning. It says that delay is not approval, that deeds are seen, and that respite has an end. The fitting answer is to turn back now, while the door is still open, and to keep the warning pointed at oneself.",
            "bn": "এভাবে পড়লে আয়াতটি পাঠকের কাছে এমন কিছু চায়, যা ফেলে রাখা কঠিন। নিদর্শন ক্রমে স্পষ্ট হয়, কথা দেওয়ার পর বিপদ কেটে যায়, আর বিপদ গেলেই কথা ভুলে যাওয়া হয়। এ ধারা শুধু ফেরাউনের নয়। আয়াতটি বলে না যে প্রতিটি অবকাশ ডুবে মরায় শেষ হবে। বলে, অবকাশ সম্মতি নয়, আমল দেখা হচ্ছে, আর অবকাশেরও শেষ আছে। তাই যথার্থ জবাব হলো এখনই ফিরে আসা, দরজা খোলা থাকতে থাকতেই, আর সতর্কবাণীটা নিজের দিকেই তাক করে রাখা।"
          }
        ]
      }
    ]
  },
  "43:57": {
    "sections": [
      {
        "h": {
          "en": "The Next Example Struck",
          "bn": "এরপর আরেক দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Pharaoh's story in this surah closes at 43:56: We made them a precedent and an example for those who came later. The very next verse sets out another example and records only how it was received: wa-lamma duriba bnu Maryama mathalan idha qawmuka minhu yasiddun, and when the son of Maryam was struck as an example, at once your people raised an outcry at it. Nine Arabic words, and no speech in them. The disputants' words come in 43:58; here there is only the sound they made.",
            "bn": "এ সূরায় ফেরাউনের কাহিনি শেষ হয় ৪৩:৫৬-এ: আমি তাদের বানালাম অতীতের নজির, আর পরবর্তীদের জন্য দৃষ্টান্ত। ঠিক পরের আয়াত আরেকটি দৃষ্টান্তের কথা তোলে, তবে জানায় কেবল লোকে সেটা কীভাবে নিল: ওয়া লাম্মা দুরিবাবনু মারইয়ামা মাসালান ইযা কাওমুকা মিনহু ইয়াসিদ্দূন, আর যখন মারইয়াম-পুত্রকে দৃষ্টান্ত হিসেবে পেশ করা হলো, অমনি তোমার জাতি তা নিয়ে শোরগোল তুলল। আরবিতে নয়টি শব্দ, তাতে কারও মুখের কোনো কথা নেই। তর্ককারীদের কথা আসে ৪৩:৫৮-এ। এখানে আছে শুধু তাদের তোলা আওয়াজ।"
          },
          {
            "en": "Almost every part of the verse leaves a question that the commentators answer differently. Duriba is passive, so the one who struck the example goes unnamed. Mathalan does not say what the example was. Qawmuka, your people, is said to the Prophet ﷺ; as-Sa'di glosses it as those who deny you, and Ibn 'Abbas (RA), in al-'Awfi's report in at-Tabari, says it means Quraysh. Minhu and yasiddun carry a dispute over a vowel and a preposition. The thread of the word mathal from 43:56 to 43:59 is traced under 43:59.",
            "bn": "আয়াতের প্রায় প্রতিটি অংশেই একটা করে প্রশ্ন থেকে যায়, আর মুফাসসিররা তার জবাব দেন ভিন্ন ভিন্নভাবে। দুরিবা ক্রিয়ায় কর্তার নাম নেই, তাই দৃষ্টান্তটা কে দিল, আয়াত তা বলে না। মাসালান শব্দও বলে না দৃষ্টান্তটা কী ছিল। কাওমুকা, তোমার জাতি, কথাটা নবী ﷺ-কে বলা। সা'দীর ব্যাখ্যায় এরা হলো যারা তোমাকে মিথ্যাবাদী বলে। আর তাবারীতে আওফীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, এরা কুরাইশ। মিনহু আর ইয়াসিদ্দূন নিয়ে মতভেদ আছে, একটা পেশ-যেরের প্রশ্নে, আরেকটা ছোট্ট একটি শব্দের প্রশ্নে। ৪৩:৫৬ থেকে ৪৩:৫৯ পর্যন্ত মাসাল শব্দের সুতোটা দেখানো হয়েছে ৪৩:৫৯-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck, but by Whom?",
          "bn": "দৃষ্টান্তটা দিল কে?"
        },
        "p": [
          {
            "en": "The commentators supply the missing subject of duriba in two ways. At-Tabari, in his own voice, makes it Allah: when Allah likened 'Isa (AS), whom He brought into being without a sire, to Adam (AS), whom He created from dust without a sire, at once your people clamoured. Al-Muyassar makes it the idolaters: they struck 'Isa son of Maryam as an example while disputing with Muhammad ﷺ, arguing from the Christians' worship of him. Al-Qurtubi relays from Ibn 'Abbas (RA) that it was struck by 'Abdullah ibn az-Ziba'ra as-Sahmi, while he was still a disbeliever.",
            "bn": "দুরিবা ক্রিয়ার না-বলা কর্তাকে মুফাসসিররা দুইভাবে পূরণ করেন। তাবারী নিজের ভাষ্যে কর্তা ধরেন আল্লাহকে। ঈসা (আঃ)-কে আল্লাহ বাবা ছাড়া অস্তিত্বে এনেছিলেন, আর আদম (আঃ)-কে মাটি থেকে বাবা ছাড়াই সৃষ্টি করেছিলেন। আল্লাহ যখন এ দিক থেকে ঈসাকে আদমের সঙ্গে তুলনা করলেন, তখনই তোমার জাতি হইচই শুরু করল। মুয়াসসার কর্তা ধরে মুশরিকদের। তারা মুহাম্মাদ ﷺ-এর সঙ্গে ঝগড়ায় নেমে মারইয়াম-পুত্র ঈসাকে দৃষ্টান্ত হিসেবে টেনে আনল, আর খ্রিস্টানরা যে তাঁর ইবাদত করে, সেটাকেই যুক্তি বানাল। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, দৃষ্টান্তটা দিয়েছিল আবদুল্লাহ ইবনুয যিবা'রা আস-সাহমী, তখনও সে কাফির।"
          },
          {
            "en": "As-Sa'di reads the example another way again: it means that the worship of 'Isa (AS) was forbidden, and his worship put on a level with the worship of idols and of rivals set up beside Allah. On that reading the example is a ruling, not a likeness. Al-Qurtubi opens by linking the verse to 43:45, ask those of Our messengers We sent before you, through Qatadah: once that verse came, the idolaters seized on the matter of 'Isa (AS). The commentators name different strikers and different examples, and this article settles none of them.",
            "bn": "সা'দী দৃষ্টান্তটা পড়েন আরেকভাবে। তাঁর মতে এর মানে, ঈসা (আঃ)-এর ইবাদত নিষেধ করা হলো, আর তাঁর ইবাদতকে রাখা হলো মূর্তি ও আল্লাহর সমকক্ষদের ইবাদতের কাতারে। এ পাঠে দৃষ্টান্ত কোনো তুলনা নয়, একটা বিধান। কুরতুবী শুরু করেন ৪৩:৪৫-এর সঙ্গে যোগ দেখিয়ে, যেখানে বলা হয়েছে, তোমার আগে আমার যে রাসূলদের পাঠিয়েছি তাদের জিজ্ঞেস করো। কাতাদার বরাতে তিনি বলেন, ওই আয়াত আসার পর মুশরিকরা ঈসা (আঃ)-এর প্রসঙ্গ আঁকড়ে ধরল। দৃষ্টান্ত কে দিল আর দৃষ্টান্তটা কী, দুটো নিয়েই মুফাসসিরদের কথা আলাদা। এ লেখা কোনো পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Afraid of What He Wanted",
          "bn": "কুরাইশের ভয়টা কী ছিল"
        },
        "p": [
          {
            "en": "At-Tabari goes on to say what the outcry meant on his reading. They clamoured and said: Muhammad wants nothing from us but that we take him as a god we worship, as the Christians worshipped the Messiah. He names Mujahid and Qatadah among those who said something close to this. Mujahid, through Ibn Abi Najih: Quraysh said, Muhammad only wants us to worship him as the people of 'Isa worshipped 'Isa. Al-Qurtubi gives Mujahid's report too, and al-Baghawi closes his comment on the verse with almost the same words.",
            "bn": "নিজের পাঠ অনুযায়ী শোরগোলটার মানে কী, তাবারী তা-ও বলে দেন। তারা হইচই করে বলছিল: মুহাম্মাদ আমাদের কাছে আর কিছু চায় না, শুধু চায় আমরা তাকে ইলাহ বানিয়ে তার ইবাদত করি, যেমন খ্রিস্টানরা মাসীহের ইবাদত করেছে। যাঁরা এর কাছাকাছি কথা বলেছেন, তাঁদের মধ্যে তিনি মুজাহিদ ও কাতাদার নাম আনেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: কুরাইশ বলল, মুহাম্মাদ শুধু চায় আমরা তার ইবাদত করি, যেমন ঈসার জাতি ঈসার ইবাদত করেছে। কুরতুবীও মুজাহিদের এ বর্ণনা আনেন, আর বাগাভী আয়াতের ব্যাখ্যা শেষ করেন প্রায় এই কথা দিয়েই।"
          },
          {
            "en": "Qatadah comes through two routes. Through Ma'mar: when 'Isa son of Maryam was mentioned, Quraysh took alarm and said, Muhammad wants only that we do with him what the Christians did with 'Isa son of Maryam. Through Sa'id: when 'Isa was mentioned in the Qur'an, the idolaters of Quraysh asked what he meant by mentioning him, and said, he wants us to love him as the Christians loved 'Isa. Neither report, as at-Tabari gives it, mentions Adam (AS). Ma'arif al-Qur'an lists the charge among its accounts, that he ﷺ wanted to be worshipped as 'Isa (AS) is; its answer is under 43:59.",
            "bn": "কাতাদার কথা আসে দুই সূত্রে। মা'মারের সূত্রে: মারইয়াম-পুত্র ঈসার কথা উঠতেই কুরাইশ আতঙ্কিত হয়ে পড়ল। তারা বলল, খ্রিস্টানরা মারইয়াম-পুত্র ঈসার সঙ্গে যা করেছে, মুহাম্মাদ চায় আমরা তার সঙ্গে ঠিক তা-ই করি। সাঈদের সূত্রে: কুরআনে ঈসার কথা আসায় কুরাইশের মুশরিকরা জানতে চাইল, ঈসার কথা তুলে সে কী বোঝাতে চায়। তারা বলল, সে চায় আমরা তাকে ভালোবাসি, যেমন খ্রিস্টানরা ঈসাকে ভালোবেসেছে। তাবারী যেভাবে দিয়েছেন, তাতে এ দুই বর্ণনার কোনোটিতেই আদম (আঃ)-এর উল্লেখ নেই। মাআরিফুল কুরআন তার বর্ণনাগুলোর মধ্যে এই অভিযোগও আনে: নবী ﷺ নাকি চান, ঈসা (আঃ)-এর মতো তাঁরও ইবাদত হোক। মাআরিফের জবাবটা আছে ৪৩:৫৯-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Content to Stand Where He Stands",
          "bn": "ঈসার কাতারে থাকতেই রাজি"
        },
        "p": [
          {
            "en": "The second reading ties the verse to 21:98, you and what you worship besides Allah are fuel for Hell. At-Tabari records it as the view of others: when that verse came down, the idolaters said, we are content for our gods to be with 'Isa, 'Uzayr and the angels, since all of these are worshipped besides Allah. Al-Baghawi says that Ibn 'Abbas (RA) and most commentators hold the verse came down about Ibn az-Ziba'ra's dispute with the Prophet ﷺ over 'Isa (AS), and notes that he has told it under Surat al-Anbiya'.",
            "bn": "দ্বিতীয় পাঠ আয়াতটিকে জুড়ে দেয় ২১:৯৮-এর সঙ্গে: তোমরা আর আল্লাহকে ছেড়ে যাদের ইবাদত করো, সবাই জাহান্নামের ইন্ধন। তাবারী একে অন্যদের মত হিসেবে আনেন। ওই আয়াত নাযিল হলে মুশরিকরা বলল, আমাদের উপাস্যরা ঈসা, উযাইর আর ফেরেশতাদের সঙ্গে থাকুক, তাতেই আমরা রাজি, কারণ আল্লাহকে ছেড়ে এদের সবারই তো ইবাদত হয়। বাগাভী বলেন, ইবন আব্বাস (রাঃ) ও অধিকাংশ মুফাসসিরের মতে আয়াতটি নাযিল হয় ঈসা (আঃ)-কে নিয়ে নবী ﷺ-এর সঙ্গে ইবনুয যিবা'রার বিতর্ক উপলক্ষে। ঘটনাটি তিনি সূরা আম্বিয়ার ব্যাখ্যায় আগেই বলেছেন বলে জানান।"
          },
          {
            "en": "Al-Muyassar tells the same scene and names the sound: a din and clamour raised in joy and delight. The idolaters said, we are content that our gods stand where 'Isa stands, and Allah sent down 21:101, those for whom the best has gone before from Us will be kept far from it. Al-Muyassar draws the point: of the idolaters' gods, the one cast into the Fire is whoever was pleased to be worshipped. Al-Qurtubi has Quraysh marvel at Ibn az-Ziba'ra's words and think he had won the argument, and adds: that is the meaning of yasiddun.",
            "bn": "মুয়াসসার একই দৃশ্যের কথা বলে, আর আওয়াজটারও নাম দেয়: খুশি আর আনন্দে তোলা হট্টগোল ও শোরগোল। মুশরিকরা বলল, আমাদের উপাস্যরা ঈসার জায়গায় থাকুক, আমরা তাতেই রাজি। তখন আল্লাহ নাযিল করলেন ২১:১০১: যাদের জন্য আমার পক্ষ থেকে আগেই কল্যাণ নির্ধারিত হয়ে আছে, তাদের তা থেকে দূরে রাখা হবে। মুয়াসসার এখান থেকে সিদ্ধান্ত টানে: মুশরিকদের উপাস্যদের মধ্যে আগুনে ফেলা হবে তাকেই, যে নিজের ইবাদত হওয়ায় খুশি ছিল। কুরতুবীর বর্ণনায় ইবনুয যিবা'রার কথা শুনে কুরাইশ অবাক হয়ে গেল, ভাবল সে তর্কে জিতে গেছে। কুরতুবী যোগ করেন, ইয়াসিদ্দূনের মানে এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Yasiddun or Yasuddun",
          "bn": "ইয়াসিদ্দূন না ইয়াসুদ্দূন"
        },
        "p": [
          {
            "en": "The verb is read two ways. Nafi', Ibn 'Amir and al-Kisa'i read yasuddun, with a damma on the sad, and the rest read yasiddun, with a kasra (al-Qurtubi). Al-Baghawi names the same group as the people of Madinah and Sham, with al-Kisa'i. At-Tabari describes the split by city: most Madinan readers and a group of Kufans read the damma, some readers of Kufah and Basrah the kasra. Al-Qurtubi gives the verb from al-Jawhari: sadda yasiddu sadidan, that is, he clamoured.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়। কুরতুবী জানান, নাফি', ইবন আমির ও কিসাঈ পড়েন ইয়াসুদ্দূন, স্বাদ হরফে পেশ দিয়ে, আর বাকিরা পড়েন ইয়াসিদ্দূন, যের দিয়ে। বাগাভীও একই দলের নাম বলেন: মদীনা ও শামের কারীরা, সঙ্গে কিসাঈ। তাবারী ভাগটা দেখান শহর ধরে। মদীনার অধিকাংশ কারী আর কূফার একদল পড়েন পেশ দিয়ে, কূফা ও বসরার কিছু কারী যের দিয়ে। ক্রিয়াটির অর্থের জন্য কুরতুবী জাওহারীর কথা আনেন: সাদ্দা ইয়াসিদ্দু সাদীদান, অর্থাৎ সে হইচই করল।"
          },
          {
            "en": "Many hold that the two are one word in two dialects. Al-Kisa'i, as al-Qurtubi and al-Baghawi both report, compares pairs such as ya'rishun and ya'rushun, or yanimmu and yanummu, said of carrying tales. At-Tabari gives the same view from some Basran grammarians, with some Kufans agreeing, and then his own verdict. Both are well-known readings and well-known dialects with one meaning. Had the meaning differed, he argues, the commentators would have differed over it as the readers did; they did not, and all explain it as they clamour and take alarm. Either reading is correct.",
            "bn": "অনেকের মতে দুটো আসলে একই শব্দ, দুই গোত্রের দুই উচ্চারণ। কুরতুবী ও বাগাভী দুজনেই জানান, কিসাঈ এর তুলনা দেন এমন সব জোড়ার সঙ্গে: ইয়া'রিশূন আর ইয়া'রুশূন, কিংবা চোগলখুরির অর্থে ইয়ানিম্মু আর ইয়ানুম্মু। তাবারী একই মত আনেন বসরার কিছু ব্যাকরণবিদের কাছ থেকে, কূফার কয়েকজনও যাতে সায় দেন। তারপর দেন নিজের রায়। দুটোই সুপরিচিত কিরাআত, সুপরিচিত দুই উচ্চারণ, অর্থ একটাই। তাঁর যুক্তি: অর্থে ফারাক থাকলে কারীদের মতো মুফাসসিররাও ব্যাখ্যায় ভাগ হয়ে যেতেন। তা হননি, সবাই এর ব্যাখ্যা দিয়েছেন হইচই করা আর আতঙ্কিত হওয়া দিয়ে। কাজেই যে কিরাআতেই পড়া হোক, ঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Minhu, Not 'Anhu",
          "bn": "মিনহু, আনহু নয়"
        },
        "p": [
          {
            "en": "Others split the two meanings. Qutrub, in al-Qurtubi, takes the damma from sudud, turning away, and the kasra from dajij, clamour. Ibrahim an-Nakha'i glosses the damma as they turn away (al-Qurtubi), and Ibn Kathir gives an-Nakha'i the same gloss. Al-Baghawi also reads the damma as turning away, and sets 4:61 beside it, yasudduna 'anka sududa, turning away from you in aversion. At-Tabari reports one scholar for whom the damma means they swerve aside, and some readers of the kasra for whom the damma means turning from the truth.",
            "bn": "আরেক দল দুই উচ্চারণে দুই অর্থ ধরেন। কুরতুবীতে কুতরুব বলেন, পেশ দিয়ে পড়লে শব্দটা সুদূদ থেকে, মানে মুখ ফিরিয়ে নেওয়া। যের দিয়ে পড়লে দাজীজ থেকে, মানে হইচই। কুরতুবী জানান, ইবরাহীম নাখঈ পেশের পাঠের অর্থ করেন, তারা মুখ ফিরিয়ে নেয়। ইবন কাসীরও নাখঈর নামে এই অর্থই দেন। বাগাভীও পেশকে মুখ ফেরানো অর্থে পড়েন, আর পাশে রাখেন ৪:৬১, ইয়াসুদ্দূনা আনকা সুদূদা, তারা তোমার কাছ থেকে একেবারে মুখ ফিরিয়ে নেয়। তাবারী একজন আলেমের কথা আনেন, যাঁর মতে পেশের অর্থ তারা পাশ কাটিয়ে সরে যায়। যের-পড়া কিছু লোকের মতে আবার পেশের অর্থ সত্য থেকে মুখ ফেরানো।"
          },
          {
            "en": "The small word minhu, from it, carries the rest of the debate. Abu 'Ubayd objects that if the sense were turning away from the truth, the verse would say 'anhu yasuddun, away from it. Al-Farra' replies, as al-Qurtubi cites him, that minhu and 'anhu are the same. Abu 'Ubaydah takes the damma as they swerve, with min giving the cause, since yasuddun is not construed with min; with the kasra, min goes with the verb: they clamour at it. As-Sa'di, glossing yasiddun, and al-Muyassar both take minhu as because of it.",
            "bn": "বাকি তর্কটা ঘোরে ছোট্ট শব্দ মিনহু, তা থেকে, নিয়ে। আবূ উবাইদের আপত্তি: অর্থ যদি সত্য থেকে মুখ ফেরানো হতো, আয়াতে থাকত আনহু ইয়াসুদ্দূন, তা থেকে সরে যায়। কুরতুবী ফাররার জবাব উদ্ধৃত করেন: মিনহু আর আনহু এখানে একই। আবূ উবাইদা পেশের পাঠে অর্থ করেন, তারা সরে যায়। তখন মিন বোঝায় কারণ, কেননা ইয়াসুদ্দূন ক্রিয়ার সঙ্গে মিন বসে না। আর যেরের পাঠে মিন ক্রিয়ার সঙ্গেই জোড়া: তারা তা নিয়ে হইচই করে। ইয়াসিদ্দূনের ব্যাখ্যায় সা'দী, আর মুয়াসসারও, মিনহুর মানে করেন এর কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clamour, Laughter or Alarm",
          "bn": "হইচই, হাসি, নাকি আতঙ্ক"
        },
        "p": [
          {
            "en": "The glosses of the word itself are many, and they belong with their names. At-Tabari gives they clamour, yadijjun, from Ibn 'Abbas (RA) by several routes, Abu Razin's among them, and the same from Mujahid, ad-Dahhak and as-Suddi; from Qatadah, they take alarm and clamour. Al-Qurtubi likens the sound to camels clamouring as loads are lifted onto them. Al-Baghawi has Sa'id ibn al-Musayyib say they shout, ad-Dahhak they raise a din, Qatadah they take alarm, and al-Qurazi they grow restless.",
            "bn": "শব্দটির ব্যাখ্যা অনেক, আর প্রতিটি ব্যাখ্যা থাকা উচিত যাঁর কথা তাঁর নামের সঙ্গে। তাবারী ইবন আব্বাস (রাঃ) থেকে কয়েকটি সূত্রে আনেন ইয়াদিজ্জূন, তারা হইচই করে। আবূ রাযীনের সূত্রও এর মধ্যে আছে। মুজাহিদ, দাহহাক ও সুদ্দী থেকেও একই অর্থ, আর কাতাদা থেকে: তারা আতঙ্কিত হয় ও হইচই করে। কুরতুবী আওয়াজটার তুলনা দেন পিঠে বোঝা চাপানোর সময় উটের চেঁচিয়ে ওঠার সঙ্গে। বাগাভীতে সাঈদ ইবনুল মুসাইয়িব বলেন, তারা চেঁচায়। দাহহাক বলেন, তারা শোর তোলে। কাতাদা বলেন, তারা আতঙ্কিত হয়। আর কুরাযী বলেন, তারা অস্থির হয়ে ওঠে।"
          },
          {
            "en": "Ibn Kathir's Arabic gives a different gloss under several of the same names. From Ibn 'Abbas, Mujahid, 'Ikrimah, ad-Dahhak and as-Suddi: they laugh, that is, they were delighted by it; from Qatadah, they take alarm and laugh. Al-Qurtubi also gives they laugh from Ibn 'Abbas. So the same Companion and Successors stand behind clamour in one tafsir and laughter in another, and each is reported here as it reads. The two translations shown with this verse follow the two strands: the English has laughed aloud, the Bengali an uproar.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে কয়েকজন একই ব্যক্তির নামে আসে ভিন্ন ব্যাখ্যা। ইবন আব্বাস, মুজাহিদ, ইকরিমা, দাহহাক ও সুদ্দী থেকে: তারা হাসে, অর্থাৎ ব্যাপারটা তাদের খুব মনে ধরল। কাতাদা থেকে: তারা আতঙ্কিত হয় ও হাসে। কুরতুবীও ইবন আব্বাস থেকে 'তারা হাসে' অর্থটি আনেন। তাহলে একই সাহাবী ও তাবেয়ীদের নামে এক তাফসীরে আছে হইচই, আরেকটিতে হাসি। এখানে প্রতিটি তাফসীর যেমন বলে, তেমনই রাখা হলো। এ আয়াতের সঙ্গে দেখানো দুই অনুবাদও দুই ধারা ধরে চলে: ইংরেজিতে জোরে হেসে ওঠা, বাংলায় হট্টগোল।"
          },
          {
            "en": "The glosses differ on mood as well. Al-Muyassar calls it a din of joy and delight, and Ma'arif's translation adds in joy in brackets. As-Sa'di says they pressed on in their quarrel with you, shouted, and claimed they had won the argument and come off best. Qatadah's alarm points the other way. In the reports themselves, delight goes with the 21:98 account, in which Quraysh thought Ibn az-Ziba'ra had won, and alarm with Qatadah's, in which they feared what was wanted of them.",
            "bn": "মেজাজ নিয়েও ব্যাখ্যাগুলো আলাদা। মুয়াসসার বলে, হট্টগোলটা ছিল খুশি আর আনন্দের। মাআরিফের অনুবাদেও বন্ধনীতে যোগ করা আছে, আনন্দে। সা'দী বলেন, তারা তোমার সঙ্গে ঝগড়ায় গোঁ ধরে রইল, চেঁচাল, আর দাবি করল যুক্তিতে তারাই জিতেছে, বাজিমাত করেছে। কাতাদার আতঙ্ক ইঙ্গিত করে উল্টো দিকে। বর্ণনাগুলোর ভেতরেই দেখা যায়, আনন্দের কথা এসেছে ২১:৯৮-এর ঘটনার সঙ্গে, যেখানে কুরাইশ ভেবেছিল ইবনুয যিবা'রা জিতে গেছে। আর আতঙ্ক এসেছে কাতাদার বর্ণনায়, যেখানে তাদের কাছে কী চাওয়া হচ্ছে ভেবে কুরাইশ ভয় পেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Left Ungraded",
          "bn": "যে বর্ণনাগুলোর মান বলা নেই"
        },
        "p": [
          {
            "en": "Some reports on this verse carry words to the Prophet ﷺ, and none comes with a grading in the texts consulted. Ibn Kathir cites a report of Imam Ahmad from Ibn 'Abbas (RA) through Abu Yahya, on Quraysh and the Christians' worship of 'Isa (AS); it is relayed only from Ahmad, with no grading. Ibn Abi Hatim's version is likewise ungraded, and al-Qurtubi gives the exchange from Ibn 'Abbas without a chain. Ibn Ishaq's account, which opens according to what reached me, is retold under 43:59. Nothing here is built on any of them.",
            "bn": "এ আয়াত নিয়ে কিছু বর্ণনায় নবী ﷺ-এর নামে কথা আছে, কিন্তু হাতের তাফসীরগুলোতে কোনোটিরই মান বলা নেই। ইবন কাসীর আবূ ইয়াহইয়ার সূত্রে ইবন আব্বাস (রাঃ) থেকে ইমাম আহমাদের একটি বর্ণনা আনেন। বিষয়: কুরাইশ, আর খ্রিস্টানরা যে ঈসা (আঃ)-এর ইবাদত করে। বর্ণনাটি এসেছে শুধু আহমাদের সূত্রে, মান উল্লেখ নেই। ইবন আবী হাতিমের রূপটিরও মান বলা নেই, আর কুরতুবী কথোপকথনটি আনেন ইবন আব্বাস থেকে, কোনো সনদ ছাড়া। ইবন ইসহাকের বর্ণনা শুরু হয় 'আমার কাছে যা পৌঁছেছে' বলে, সেটি বলা হয়েছে ৪৩:৫৯-এর আলোচনায়। এখানে এগুলোর কোনোটির উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "At-Tabari also has, through al-Farra' and introduced with I was told, a report that Ibn 'Abbas (RA) faulted a nephew of 'Ubayd ibn 'Umayr over how he read this word; it is mentioned only. No tafsir consulted attaches a sound, graded hadith to this verse; the graded hadith nearby, from Abu Umamah (RA), belongs to 43:58 and is set out under 43:59. The verse describes particular disputants of Quraysh at a particular moment, and licenses nothing against any living person or community. The Christians' worship of 'Isa (AS) enters here only as the argument the tafsirs report Quraysh making.",
            "bn": "তাবারীতে ফাররার সূত্রে, 'আমাকে জানানো হয়েছে' বলে শুরু হওয়া আরেকটি বর্ণনা আছে: এই শব্দের পাঠ নিয়ে ইবন আব্বাস (রাঃ) উবাইদ ইবন উমাইরের এক ভাতিজার ভুল ধরেছিলেন। এটি শুধু উল্লেখ করা হলো। কোনো তাফসীর এ আয়াতের সঙ্গে মান-নির্ধারিত সহীহ হাদীস জোড়েনি। কাছাকাছি যে হাদীসটির মান জানা, আবূ উমামা (রাঃ) থেকে, সেটি ৪৩:৫৮-এর, আর তা আছে ৪৩:৫৯-এর আলোচনায়। আয়াতটি বলে কুরাইশের নির্দিষ্ট কিছু তর্ককারীর কথা, এক নির্দিষ্ট মুহূর্তে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। খ্রিস্টানদের ঈসা (আঃ)-এর ইবাদতের প্রসঙ্গ এখানে আসে কেবল কুরাইশের সেই যুক্তি হিসেবে, যা তাফসীরগুলো বর্ণনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Had He Weighed the Word",
          "bn": "শব্দটা ওজন করে দেখলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a remark that turns the episode towards reading. Had Ibn az-Ziba'ra reflected on the verse, he says, he would not have objected to it, for 21:98 says ma, what, and not man, who; it meant idols and whatever has no reason, not the Messiah or the angels, even though they are worshipped. The objection that won the room rested on a word its author had not weighed. The admiration came at once; the answer came in 21:101 and in the verses after this one.",
            "bn": "কুরতুবী একটা মন্তব্য যোগ করেন, যা ঘটনাটিকে পড়ার প্রশ্নে নিয়ে আসে। তিনি বলেন, ইবনুয যিবা'রা আয়াতটি নিয়ে একটু ভাবলে আপত্তিই করত না। কারণ ২১:৯৮-এ আছে মা, অর্থাৎ যা, মান অর্থাৎ যে নয়। তাতে উদ্দেশ্য মূর্তি আর বোধহীন জিনিস, মাসীহ বা ফেরেশতারা নন, যদিও তাঁদেরও ইবাদত হয়। যে আপত্তি মজলিস মাতিয়ে দিল, তা দাঁড়িয়ে ছিল এমন এক শব্দের উপর, যা আপত্তিকারী ওজন করে দেখেনি। বাহবা এসেছিল সঙ্গে সঙ্গে। জবাব এল ২১:১০১-এ, আর এ আয়াতের পরের আয়াতগুলোতে।"
          },
          {
            "en": "Read for oneself, the verse asks how quickly I make a noise. The English translation here has immediately, and Ma'arif at once: the din came before any weighing. A point that seems to win an argument can fill a gathering in a moment, at a table, in a meeting, online, and the crowd's delight feels like proof. It is not. Alarm can turn into noise just as fast when a truth cuts against what I hold. Before I applaud, or protest, I can do what al-Qurtubi says Ibn az-Ziba'ra did not: weigh the words.",
            "bn": "নিজের জন্য পড়লে আয়াতটি জিজ্ঞেস করে, আমি কত তাড়াতাড়ি শোর তুলি। এখানকার ইংরেজি অনুবাদ বলে তৎক্ষণাৎ, মাআরিফ বলে সঙ্গে সঙ্গে। শোরগোল উঠেছিল কিছু মেপে দেখার আগেই। যে কথা তর্কটা জিতিয়ে দিচ্ছে বলে মনে হয়, তা মুহূর্তে মজলিস ভরিয়ে দিতে পারে, খাবারের টেবিলে, অফিসের বৈঠকে, অনলাইনে। ভিড়ের উল্লাসকেই তখন প্রমাণ মনে হয়। প্রমাণ সেটা নয়। কোনো সত্য যখন আমার ধারণার বিরুদ্ধে যায়, আতঙ্কও একই রকম দ্রুত শোরগোলে বদলে যেতে পারে। হাততালি বা প্রতিবাদের আগে আমি সেটাই করতে পারি, যা কুরতুবীর কথায় ইবনুয যিবা'রা করেনি: কথাগুলো ওজন করে দেখা।"
          }
        ]
      }
    ]
  },
  "43:59": {
    "sections": [
      {
        "h": {
          "en": "An Answer After the Outcry",
          "bn": "হইচইয়ের পরে জবাব"
        },
        "p": [
          {
            "en": "This verse answers the two before it. In 43:57, when the son of Maryam was put forward as an example, the Prophet's ﷺ people at once raised a clamour. In 43:58 they asked, are our gods better, or is he? The Qur'an adds that they struck the comparison only for argument, for they are a quarrelsome people. Then 43:59 turns from the disputants to the man they disputed over, and says in ten Arabic words who he is: in huwa illa 'abdun an'amna 'alayhi wa-ja'alnahu mathalan li-bani Isra'il.",
            "bn": "আগের দুই আয়াতের জবাব এই আয়াত। ৪৩:৫৭ আয়াতে মারইয়াম-পুত্রকে দৃষ্টান্ত হিসেবে সামনে আনতেই নবী ﷺ-এর কওম হইচই শুরু করে দেয়। ৪৩:৫৮ আয়াতে তারা প্রশ্ন তোলে, আমাদের উপাস্যরা ভালো, নাকি সে? কুরআন জানিয়ে দেয়, তুলনাটা তারা এনেছিল কেবল তর্কের জন্য, কারণ তারা ঝগড়াটে লোক। এরপর ৪৩:৫৯ আয়াত তর্ককারীদের ছেড়ে যাঁকে নিয়ে তর্ক, তাঁর দিকে ফেরে। আরবি দশটি শব্দে বলে দেয় তিনি কে: ইন হুয়া ইল্লা আবদুন আনআমনা আলাইহি ওয়া জাআলনাহু মাসালান লি-বানী ইসরাঈল।"
          },
          {
            "en": "The answer does not join the quarrel or repeat its terms. As-Sa'di reads it as the reply in this place: what marks 'Isa (AS) off from their gods here is not his rank or his nearness to his Lord. It is as Allah says, he is nothing but a servant whom He favoured. Al-Baghawi opens his comment simply: then He mentioned 'Isa. The verses after it, on angels who could have succeeded on earth and on 'Isa (AS) as knowledge of the Hour, have their own entries.",
            "bn": "জবাবটা ঝগড়ায় নামে না, তাদের কথাও ফিরিয়ে বলে না। সা'দী একে এখানকার জবাব হিসেবেই পড়েন। তাঁর কথায়, এখানে ঈসা (আঃ)-কে তাদের উপাস্যদের থেকে আলাদা করছে তাঁর মর্যাদা বা রবের নৈকট্য নয়। বরং আল্লাহ যেমন বলেছেন: তিনি কেবল এক বান্দা, যাঁকে তিনি অনুগ্রহ করেছেন। বাগাভী তাঁর আলোচনা শুরু করেন এক সাদামাটা বাক্যে: তারপর তিনি ঈসার কথা বললেন। পরের আয়াতগুলোর আলোচনা আলাদা জায়গায়। সেখানে আছে সেই ফেরেশতাদের কথা, যাদের আল্লাহ চাইলে পৃথিবীতে মানুষের উত্তরসূরি করতে পারতেন, আর কিয়ামতের জ্ঞান হিসেবে ঈসা (আঃ)-এর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Quarrel Started",
          "bn": "তর্কটা শুরু হয়েছিল যেখানে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an says the exegetes narrated three events behind these verses, and it gives no chains for them. In the first, which it credits to al-Qurtubi, the Prophet ﷺ told Quraysh there is no good in anything worshipped besides Allah, and they replied that the Christians worship 'Isa (AS), whom he himself calls a righteous servant and prophet. The second turns on 21:98. In the third, they claimed he wanted to be worshipped as 'Isa (AS) is. Ma'arif sees no conflict: they may have said all three, and these verses answer them all.",
            "bn": "মাআরিফুল কুরআন বলে, এ আয়াতগুলোর পটভূমি হিসেবে মুফাসসিররা তিনটি ঘটনা বর্ণনা করেছেন। কোনোটিরই সনদ সেখানে দেওয়া নেই। প্রথমটি কুরতুবীর বরাতে: নবী ﷺ কুরাইশকে বলেছিলেন, আল্লাহ ছাড়া যার ইবাদত করা হয় তাতে কোনো কল্যাণ নেই। তারা জবাব দিল, খ্রিস্টানরা তো ঈসা (আঃ)-এর ইবাদত করে, অথচ আপনি নিজেই তাঁকে নেক বান্দা ও নবী বলেন। দ্বিতীয়টি ২১:৯৮ আয়াতকে ঘিরে। তৃতীয়টিতে তারা দাবি করেছিল, তিনি চান ঈসা (আঃ)-এর মতো তাঁরও ইবাদত হোক। মাআরিফের মতে এগুলোর মধ্যে বিরোধ নেই। তারা হয়তো তিনটিই বলেছিল, আর এ আয়াতগুলো সবকটির জবাব।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, tells the 21:98 version from Muhammad ibn Ishaq's Sira, which opens with according to what I have heard. No chain is given in the text consulted. In it the Prophet ﷺ recites, you and what you worship besides Allah are fuel for Hell, and 'Abdullah ibn az-Zab'ari says: ask him whether everything worshipped besides Allah will be in Hell with its worshippers, for we worship the angels, the Jews 'Uzayr, and the Christians the Messiah. The reply the report puts in the Prophet's ﷺ mouth belongs to this chainless account, not to a confirmed hadith.",
            "bn": "সংক্ষিপ্ত ইংরেজি ইবন কাসীরে ২১:৯৮ আয়াতের ঘটনাটি এসেছে মুহাম্মাদ ইবন ইসহাকের সীরাত থেকে। বর্ণনার শুরুতেই আছে: আমি যতটুকু শুনেছি। যে লেখা আনা হয়েছে, তাতে কোনো সনদ নেই। ঘটনায় নবী ﷺ তিলাওয়াত করেন, তোমরা আর আল্লাহ ছাড়া যাদের ইবাদত করো, সবাই জাহান্নামের ইন্ধন। তখন আবদুল্লাহ ইবনুয যাবআরী বলে, তাঁকে জিজ্ঞেস করো, আল্লাহ ছাড়া যাদেরই ইবাদত হয় তারা কি সবাই উপাসকদের সঙ্গে জাহান্নামে যাবে? আমরা তো ফেরেশতাদের ইবাদত করি, ইহুদিরা উযাইরের, খ্রিস্টানরা মাসীহের। এ বর্ণনায় নবী ﷺ-এর মুখে যে জবাব রাখা হয়েছে, তা এই সনদহীন বিবরণেরই অংশ, প্রমাণিত কোনো হাদিস নয়।"
          },
          {
            "en": "Ibn Kathir then gives a second route, from Ibn Jarir through al-'Awfi from Ibn 'Abbas (RA), with no grading attached. When Quraysh heard 21:98 they asked about 'Isa son of Maryam, and the answer was: that is the servant of Allah and His Messenger. They said he wants us to take him as a lord, as the Christians took 'Isa, and then came, they struck it for you only for argument. Ibn Kathir adds that they knew 21:98 was addressed to idol-worshippers and could not include the Messiah.",
            "bn": "এরপর ইবন কাসীর আরেকটি সূত্র আনেন: ইবন জারীর, আওফীর মাধ্যমে ইবন আব্বাস (রাঃ) থেকে। এর সঙ্গে কোনো মান নির্ণয় দেওয়া নেই। ২১:৯৮ আয়াত শুনে কুরাইশ ঈসা ইবন মারইয়ামের কথা জানতে চাইল। জবাব এল: তিনি আল্লাহর বান্দা ও তাঁর রাসূল। তারা বলল, সে চায় আমরা তাকে রব বানাই, যেমন খ্রিস্টানরা ঈসাকে বানিয়েছে। তখন নাজিল হলো: তারা এ দৃষ্টান্ত তোমার সামনে এনেছে শুধু তর্কের জন্য। ইবন কাসীর যোগ করেন, তারা জানত ২১:৯৮ আয়াতের সম্বোধন মূর্তিপূজকদের প্রতি, মাসীহ তাতে পড়েন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ma Huwa Illa: Only a Servant",
          "bn": "মা হুয়া ইল্লা: কেবলই বান্দা"
        },
        "p": [
          {
            "en": "In here is the negating in, not the conditional. Al-Baghawi glosses in huwa as ma huwa, he is not, and five of the commentators consulted rebuild the sentence with ma and illa. At-Tabari writes, 'Isa is nothing but a servant from among Our servants. Ibn Kathir in Arabic has, he is nothing but a servant, with the bracketed addition from the servants of Allah. Al-Qurtubi and the Muyassar say the same with ma 'Isa illa 'abd. A negation followed by illa closes the description: this is what he is.",
            "bn": "এখানে ইন শর্তের অর্থে নয়, না-বোধক অর্থে। বাগাভী ইন হুয়া-র ব্যাখ্যা দেন মা হুয়া দিয়ে, অর্থাৎ তিনি নন। যে তাফসীরগুলো দেখা হয়েছে, তার পাঁচটিই বাক্যটা মা আর ইল্লা দিয়ে নতুন করে সাজায়। তাবারী লেখেন, ঈসা আমাদের বান্দাদের একজন ছাড়া আর কিছু নন। আরবি ইবন কাসীরে আছে, তিনি কেবল এক বান্দা, সঙ্গে বন্ধনীতে যোগ করা: আল্লাহর বান্দাদের মধ্য থেকে। কুরতুবী আর মুয়াসসারও একই কথা বলেন, মা ঈসা ইল্লা আবদ। না-বোধক শব্দের পরে ইল্লা এলে বর্ণনাটা সেখানেই সীমাবদ্ধ হয়ে যায়: তিনি এ-ই।"
          },
          {
            "en": "At-Tabari adds, in his own voice, that 'Isa (AS) is not as the Christians say, that he is the son of Allah, and exalts Allah above that; the statement is at-Tabari's, reported here as his. He then cites Qatadah through Bishr, Yazid and Sa'id: he means 'Isa son of Maryam, who was nothing but a servant whom Allah favoured. Al-Qurtubi records another view under it is said: that the favoured servant is Muhammad ﷺ. He judges the first reading, that it is 'Isa (AS), the more apparent.",
            "bn": "তাবারী নিজের কথায় যোগ করেন, খ্রিস্টানরা যেমন বলে যে ঈসা (আঃ) আল্লাহর পুত্র, তিনি তেমন নন, আর আল্লাহ এসব থেকে পবিত্র। কথাটা তাবারীর, এখানে তাঁর কথা হিসেবেই উল্লেখ করা হলো। এরপর তিনি বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদার বক্তব্য আনেন: এখানে ঈসা ইবন মারইয়ামের কথা বলা হয়েছে, তিনি এমন এক বান্দা ছাড়া কিছু নন, যাঁর উপর আল্লাহ অনুগ্রহ করেছেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত উল্লেখ করেন: অনুগ্রহপ্রাপ্ত বান্দা হলেন মুহাম্মাদ ﷺ। তবে তাঁর বিচারে প্রথম মতটি, অর্থাৎ ঈসা (আঃ), বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Favour Was",
          "bn": "অনুগ্রহটা কী ছিল"
        },
        "p": [
          {
            "en": "An'amna 'alayhi: We bestowed favour on him. The commentators name the favour, and not all in the same words. Al-Qurtubi, al-Baghawi and the Muyassar say prophethood, bi-n-nubuwwa. Ibn Kathir says prophethood and messengership, bi-n-nubuwwa wa-r-risala. As-Sa'di gives the widest list: prophethood, wisdom, knowledge and action, bi-n-nubuwwa wa-l-hikma wa-l-'ilm wa-l-'amal. At-Tabari names something else: Our granting him success and faith, bi-t-tawfiq wa-l-iman. These are readings of the same two words, and the article reports them side by side without choosing.",
            "bn": "আনআমনা আলাইহি: আমি তার উপর অনুগ্রহ করেছি। অনুগ্রহটা কী, মুফাসসিররা তা বলে দিয়েছেন, তবে সবাই একই ভাষায় নয়। কুরতুবী, বাগাভী আর মুয়াসসারের কথায় তা নবুওয়াত। ইবন কাসীর বলেন নবুওয়াত ও রিসালাত। সা'দীর তালিকা সবচেয়ে বড়: নবুওয়াত, হিকমত, ইলম আর আমল। তাবারী বলেন অন্য কথা: আমি তাঁকে তাওফীক দিয়েছি, ঈমান দিয়েছি। সবই ওই দুটি শব্দেরই নানা ব্যাখ্যা। এখানে সেগুলো পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          },
          {
            "en": "The birth without a father appears in these sources under the second half of the verse, as the sign, rather than as the gloss of the favour. Ma'arif al-Qur'an calls that birth a sample of Allah's power, showing that He needs no outward cause to create. It adds that 'Isa (AS) always preached the Oneness of Allah, never wished to be worshipped, and that worship of him was against his own teaching. The verb itself, an'amna, is in the first person: whatever he had, the verse names as given.",
            "bn": "পিতা ছাড়া জন্মের কথা এ সূত্রগুলোতে এসেছে আয়াতের দ্বিতীয় অংশে, নিদর্শন হিসেবে, অনুগ্রহের ব্যাখ্যা হিসেবে নয়। মাআরিফুল কুরআন সেই জন্মকে বলে আল্লাহর কুদরতের নমুনা। তা দেখায়, কিছু সৃষ্টি করতে তাঁর কোনো বাহ্যিক উপায়ের দরকার হয় না। মাআরিফ আরও বলে, ঈসা (আঃ) সবসময় তাওহিদের দাওয়াত দিয়েছেন, নিজের ইবাদত কখনো চাননি, আর তাঁর ইবাদত তাঁরই শিক্ষার বিরোধী। ক্রিয়াটিও লক্ষ করার মতো: আনআমনা, আমি অনুগ্রহ করেছি। তাঁর যা কিছু ছিল, আয়াত সবকিছুকে দান বলেই চেনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Set Before Israel",
          "bn": "বনী ইসরাঈলের সামনে রাখা নিদর্শন"
        },
        "p": [
          {
            "en": "Wa-ja'alnahu mathalan li-bani Isra'il: and We made him an example for the Children of Israel. The glosses on mathal fall into two strands. At-Tabari reads it as a sign for the Children of Israel and a proof for Us against them, by Our sending him to them to call them to Us. He supports aya with Qatadah through two routes; in one the narrator hedges, I think he said, a sign for the Children of Israel, and in the other Qatadah says simply, a sign.",
            "bn": "ওয়া জাআলনাহু মাসালান লি-বানী ইসরাঈল: আর আমি তাকে বনী ইসরাঈলের জন্য দৃষ্টান্ত বানিয়েছি। মাসাল শব্দের ব্যাখ্যা দুই ধারায় ভাগ হয়। তাবারীর পাঠে তিনি বনী ইসরাঈলের জন্য নিদর্শন, আর তাদের বিরুদ্ধে আমার পক্ষের প্রমাণ, কারণ আমি তাঁকে তাদের কাছে পাঠিয়েছি আমার দিকে ডাকতে। নিদর্শন অর্থের পক্ষে তিনি কাতাদার কথা আনেন দুটি সূত্রে। একটিতে বর্ণনাকারী সংশয় রেখে বলেন, আমার মনে হয় তিনি বলেছিলেন: বনী ইসরাঈলের জন্য নিদর্শন। অন্যটিতে কাতাদা সোজাসুজি বলেন: নিদর্শন।"
          },
          {
            "en": "The second strand makes him a lesson in Allah's power. Ibn Kathir says a pointer, a proof and a demonstration of Our power to do whatever We will. The Muyassar says a sign and a lesson by which Our power is inferred. Al-Baghawi says a sign and a lesson by which they know Allah's power over what He wills, since He created him without a father. As-Sa'di says by him they know Allah's power to bring him into being without a father.",
            "bn": "দ্বিতীয় ধারায় তিনি আল্লাহর কুদরতের শিক্ষা। ইবন কাসীর বলেন, তিনি আমার ইচ্ছামতো সবকিছু করার কুদরতের ইঙ্গিত, দলিল ও প্রমাণ। মুয়াসসার বলে, এমন নিদর্শন ও শিক্ষা, যা থেকে আমার কুদরত বোঝা যায়। বাগাভীর কথায়, নিদর্শন ও শিক্ষা, যা দিয়ে তারা জানে আল্লাহ যা চান তা করতে সক্ষম, কারণ তিনি তাঁকে পিতা ছাড়া সৃষ্টি করেছেন। সা'দী বলেন, তাঁকে দিয়ে তারা চেনে পিতা ছাড়াই তাঁকে অস্তিত্বে আনার আল্লাহর কুদরত।"
          },
          {
            "en": "Al-Qurtubi gives the fullest version. A sign and a lesson pointing to Allah's power: 'Isa (AS) was without a father, and then he was given the raising of the dead and the healing of the born-blind, the leper and every sickness, which nobody else in his time was given. And this, al-Qurtubi notes, when the Children of Israel were then the best of creation and the most beloved to Allah. The two strands, a proof through his mission and a lesson in power, stand side by side here; neither is picked.",
            "bn": "সবচেয়ে বিস্তারিত রূপ কুরতুবীর। আল্লাহর কুদরতের দিকে ইঙ্গিত করা নিদর্শন ও শিক্ষা: ঈসা (আঃ)-এর পিতা ছিল না। তারপর তাঁকে দেওয়া হলো মৃতকে জীবিত করা, জন্মান্ধ, কুষ্ঠরোগী আর সব রোগীকে সুস্থ করার ক্ষমতা, যা তাঁর যুগে আর কাউকে দেওয়া হয়নি। কুরতুবী মনে করিয়ে দেন, তখন বনী ইসরাঈল ছিল সৃষ্টির শ্রেষ্ঠ আর আল্লাহর সবচেয়ে প্রিয়। রিসালাতের মাধ্যমে প্রমাণ, আর কুদরতের শিক্ষা, দুটি ধারাই এখানে পাশাপাশি থাকছে। কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Two Hands",
          "bn": "এক শব্দ, দুই হাতে"
        },
        "p": [
          {
            "en": "The word mathal runs through four verses. In 43:56 the drowned people of Pharaoh are made a precedent and an example for those who come later. In 43:57 the son of Maryam is struck as an example, duriba mathalan, and the people raise their clamour. In 43:58 the Qur'an says they struck it for you only for argument, ma darabuhu laka illa jadalan. In 43:59 Allah says He made him an example, ja'alnahu mathalan. The disputants struck him as a point to score; the verse places him as a sign.",
            "bn": "মাসাল শব্দটি চারটি আয়াত জুড়ে ঘুরে ফিরে আসে। ৪৩:৫৬ আয়াতে ডুবে যাওয়া ফেরাউনের লোকেরা পরবর্তীদের জন্য নজির ও দৃষ্টান্ত। ৪৩:৫৭ আয়াতে মারইয়াম-পুত্রকে দৃষ্টান্ত হিসেবে পেশ করা হয়, দুরিবা মাসালান, আর লোকেরা হইচই তোলে। ৪৩:৫৮ আয়াতে কুরআন বলে, তারা এ দৃষ্টান্ত এনেছে শুধু তর্কের জন্য, মা দারাবূহু লাকা ইল্লা জাদালা। ৪৩:৫৯ আয়াতে আল্লাহ বলেন, আমি তাকে দৃষ্টান্ত বানিয়েছি, জাআলনাহু মাসালা। তর্ককারীরা তাঁকে টেনে এনেছিল তর্কে জেতার জন্য। আয়াত তাঁকে বসায় নিদর্শনের জায়গায়।"
          },
          {
            "en": "Their question in 43:58 had two slots: are our gods better, or is he? The answer fills neither. It does not rank him among gods, higher or lower. It moves him into another category altogether, 'abd, servant, the word that defines him in this verse before anything else is said. The question assumed a contest between objects of worship. The reply declines the contest, because one side of it was never an object of worship by his own will, and Ma'arif says exactly that.",
            "bn": "৪৩:৫৮ আয়াতে তাদের প্রশ্নে দুটি ঘর ছিল: আমাদের উপাস্যরা ভালো, নাকি সে? জবাব কোনো ঘরই ভরায় না। উপাস্যদের সারিতে তাঁকে উপরে বা নিচে কোথাও বসায় না। তাঁকে নিয়ে যায় একেবারে অন্য শ্রেণিতে: আবদ, বান্দা। এ আয়াতে আর কিছু বলার আগে এই শব্দটিই তাঁর পরিচয় ঠিক করে দেয়। প্রশ্নটা ধরে নিয়েছিল উপাস্যদের মধ্যে একটা প্রতিযোগিতা। জবাব সেই প্রতিযোগিতাতেই নামে না, কারণ এক পক্ষ কখনো নিজের ইচ্ছায় উপাস্য হননি। মাআরিফুল কুরআনও ঠিক এ কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Argument for Its Own Sake",
          "bn": "শুধু তর্কের খাতিরে তর্ক"
        },
        "p": [
          {
            "en": "One hadith attaches to the verse before, not to this one. At-Tirmidhi records from Abu Umamah (RA): that the Messenger of Allah ﷺ said: \"No people go astray after having been guided, but they resort to arguing.\" Then the Messenger of Allah ﷺ recited this Ayah: \"...They quoted not the above example except for argument. Nay! But they are quarrelsome people.\" At-Tirmidhi grades it hasan sahih and says it is known only through Hajjaj ibn Dinar. Ibn Kathir also cites it from Imam Ahmad. No tafsir consulted here attaches a hadith to 43:59 itself.",
            "bn": "একটি হাদিস আগের আয়াতের সঙ্গে যুক্ত, এ আয়াতের সঙ্গে নয়। তিরমিযী আবু উমামা (রাঃ) থেকে বর্ণনা করেন: রাসূলুল্লাহ ﷺ বলেছেন, \"কোনো জাতি হিদায়াত পাওয়ার পর পথ হারালে তারা তর্কে জড়িয়ে পড়ে।\" তারপর রাসূলুল্লাহ ﷺ এই আয়াত তিলাওয়াত করলেন: \"তারা এ দৃষ্টান্ত তোমার সামনে এনেছে শুধু তর্কের জন্য। বরং তারা ঝগড়াটে জাতি।\" তিরমিযী একে হাসান সহীহ বলেছেন, আর জানিয়েছেন যে হাজ্জাজ ইবন দীনারের সূত্র ছাড়া এটি জানা যায় না। ইবন কাসীর ইমাম আহমাদ থেকেও এটি উল্লেখ করেন। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৪৩:৫৯ আয়াতের সঙ্গে সরাসরি কোনো হাদিস যুক্ত করেনি।"
          },
          {
            "en": "As-Sa'di answers the objection drawn from 21:98 in three ways. First, the word ma in what you worship is used for things without reason, so the Messiah and those like him are not inside it. Second, the address is to the idolaters of Makkah and its surroundings, who worshipped idols, not the Messiah. Third, 21:101 follows directly: those for whom the best has gone before from Us will be kept far from it. He says 'Isa (AS) and the other prophets and friends of Allah are without doubt included in it.",
            "bn": "২১:৯৮ আয়াত থেকে তোলা আপত্তির জবাব সা'দী দেন তিনটি দিক থেকে। এক, যাদের ইবাদত করো কথাটিতে যে মা শব্দ, তা বোধহীন বস্তুর জন্য ব্যবহৃত হয়। তাই মাসীহ বা তাঁর মতো কেউ এর ভেতরে পড়েন না। দুই, সম্বোধনটা মক্কা ও তার আশপাশের মুশরিকদের প্রতি। তারা মূর্তির পূজা করত, মাসীহের ইবাদত করত না। তিন, ঠিক পরেই ২১:১০১ আয়াত: যাদের জন্য আমার পক্ষ থেকে কল্যাণ আগেই নির্ধারিত, তাদের এ থেকে দূরে রাখা হবে। সা'দী বলেন, ঈসা (আঃ) আর অন্য নবী ও আল্লাহর ওলিরা নিঃসন্দেহে এর অন্তর্ভুক্ত।"
          },
          {
            "en": "This needs saying plainly. Verses 43:57 and 43:58 speak only of what they name: particular disputants, at a particular time, raising a comparison to win a point. The disputants of 43:57 and 43:58 license nothing against any living person or community. Nor is this verse a brief against anyone. Its subject is who 'Isa (AS) is, a servant whom Allah favoured and a prophet, and a reader who uses it as ammunition has repeated the very fault the verse before it names.",
            "bn": "কথাটা সোজাসুজি বলে রাখা দরকার। ৪৩:৫৭ ও ৪৩:৫৮ আয়াত যা বলে, শুধু সেটুকুই বলে: নির্দিষ্ট সময়ের নির্দিষ্ট কিছু তর্ককারী, যারা কথায় জিততে একটা তুলনা টেনে এনেছিল। ৪৩:৫৭ ও ৪৩:৫৮ আয়াতের সেই তর্ককারীদের দিয়ে আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র মেলে না। এ আয়াতও কারও বিরুদ্ধে অভিযোগনামা নয়। এর বিষয় ঈসা (আঃ) কে: আল্লাহর অনুগ্রহ পাওয়া এক বান্দা ও নবী। যে পাঠক একে অন্যকে ঘায়েল করার অস্ত্র বানায়, সে আগের আয়াতে বলা দোষটাই আবার করে বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Favoured, and Still a Servant",
          "bn": "অনুগ্রহ পেয়েও বান্দা"
        },
        "p": [
          {
            "en": "Read for oneself, the verse sets a measure. Whatever the commentators name as the favour on 'Isa (AS), prophethood, wisdom, knowledge, success, faith, it came from Allah and left him a servant. Gifts do not raise a person out of that rank; they are reasons to stand in it. A reader with far smaller gifts, a skill, some learning, a little standing, can ask whether those things have made him more of a servant to Allah, or quietly persuaded him that he is something more.",
            "bn": "নিজের জন্য পড়লে আয়াতটি একটা মাপকাঠি দেয়। ঈসা (আঃ)-এর উপর অনুগ্রহ হিসেবে মুফাসসিররা যা-ই বলুন, নবুওয়াত, হিকমত, ইলম, তাওফীক বা ঈমান, সবই এসেছিল আল্লাহর কাছ থেকে, আর তিনি বান্দাই থেকেছেন। দান মানুষকে এই মর্যাদার বাইরে তোলে না, বরং এখানে দাঁড়িয়ে থাকার কারণ হয়। আমাদের দান তো অনেক ছোট: একটু দক্ষতা, কিছু জ্ঞান, সামান্য সম্মান। নিজেকে জিজ্ঞেস করা যায়, এগুলো কি আমাকে আল্লাহর আরও খাঁটি বান্দা বানিয়েছে? নাকি চুপিচুপি বুঝিয়েছে যে আমি এর চেয়ে বেশি কিছু?"
          },
          {
            "en": "The second measure is for argument. The room that laughed had found a clever point, and the reply did not try to be cleverer; it stated what is so. When faith is debated, at home, online or across a table, the question worth asking is not whether I can win but whether I am after what is true. The verse before calls arguing for its own sake the mark of a quarrelsome people. This verse shows the other way: answer the noise with a plain account of the truth.",
            "bn": "দ্বিতীয় মাপকাঠি তর্কের জন্য। যে মজলিস হেসে উঠেছিল, তারা একটা চতুর যুক্তি পেয়ে গিয়েছিল। জবাব তার চেয়ে বেশি চতুর হওয়ার চেষ্টা করেনি, শুধু আসল কথাটা বলে দিয়েছে। ঘরে, অনলাইনে বা মুখোমুখি, দ্বীন নিয়ে তর্ক উঠলে জিজ্ঞেস করার মতো প্রশ্ন একটাই: আমি জিততে পারব কি না, তা নয়, আমি সত্যটা চাইছি কি না। আগের আয়াত শুধু তর্কের জন্য তর্ককে ঝগড়াটে জাতির লক্ষণ বলেছে। এই আয়াত দেখায় অন্য পথ: শোরগোলের জবাবে সত্যের সোজা বিবরণ।"
          }
        ]
      }
    ]
  },
  "43:61": {
    "sections": [
      {
        "h": {
          "en": "Ten Words, Three Questions",
          "bn": "দশ শব্দে তিন প্রশ্ন"
        },
        "p": [
          {
            "en": "This verse closes a passage about the son of Maryam. In 43:57 his example was put forward and the Prophet's ﷺ people raised a clamour. In 43:59 he was called a servant whom Allah favoured and made an example for the Children of Israel; that quarrel and its setting are treated in their own place and not retold here. In 43:60 Allah says that had He willed, He would have made angels among them, succeeding one another on the earth. Then comes wa-innahu la-'ilmun li-s-sa'ah: and indeed he, or it, is knowledge of the Hour.",
            "bn": "মারইয়াম-পুত্রকে নিয়ে যে আলোচনা, এ আয়াতে তা শেষ হয়। ৪৩:৫৭ আয়াতে তাঁর দৃষ্টান্ত সামনে আনা হলে নবী ﷺ-এর জাতি হট্টগোল শুরু করে। ৪৩:৫৯ আয়াতে বলা হয়, তিনি একজন বান্দা, আল্লাহ তাঁর উপর অনুগ্রহ করেছেন এবং বনী ইসরাঈলের জন্য তাঁকে দৃষ্টান্ত বানিয়েছেন। সেই ঝগড়া আর তার প্রেক্ষাপট নিজ জায়গায় আলোচিত হয়েছে, এখানে আবার বলা হবে না। ৪৩:৬০ আয়াতে আল্লাহ বলেন, তিনি চাইলে তাদের মধ্য থেকেই ফেরেশতা বানাতেন, যারা পৃথিবীতে একে অপরের স্থলাভিষিক্ত হতো। তারপর আসে: ওয়া ইন্নাহু লা-ইলমুল লিস-সাআহ, আর নিশ্চয়ই তিনি, বা তা, কিয়ামতের জ্ঞান।"
          },
          {
            "en": "Ten Arabic words carry three questions that the commentators answer differently. To whom, or to what, does the pronoun in innahu return? Is the word 'ilm, knowledge, or 'alam, a mark, as some early readers recited it? And who speaks the command wa-ttabi'un, follow me: Allah Himself, or His Messenger ﷺ conveying from Him? The sections below take these in turn, then the hadith the commentators bring under the verse, and then its two closing commands.",
            "bn": "আরবি দশটি শব্দের ভেতরে তিনটি প্রশ্ন আছে, আর তাফসীরকারেরা সেগুলোর উত্তর দেন ভিন্ন ভিন্নভাবে। ইন্নাহু শব্দের সর্বনাম কার দিকে, বা কিসের দিকে ফেরে? শব্দটি কি ইলম, অর্থাৎ জ্ঞান, নাকি আলাম, অর্থাৎ চিহ্ন, যেমনটা প্রথম যুগের কোনো কোনো কারী পড়েছেন? আর ওয়াত্তাবিঊন, আমার অনুসরণ কর, এ আদেশ কার মুখের? আল্লাহর নিজের, নাকি তাঁর রাসূল ﷺ তাঁর পক্ষ থেকে পৌঁছে দিচ্ছেন? নিচের অংশগুলো একে একে এসব দেখবে। তারপর আসবে আয়াতের অধীনে আনা হাদীস, আর শেষে আয়াতের দুটি আদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "His Descent Before the Day",
          "bn": "কিয়ামতের আগে তাঁর অবতরণ"
        },
        "p": [
          {
            "en": "At-Tabari begins by saying that the people of interpretation differed over the ha in wa-innahu: what it refers to, and whom it mentions. Some said it refers to 'Isa (AS). He gives their sense: his appearance is a sign by which the coming of the Hour is known, because his appearance is among its conditions, ashratiha, and his descent to the earth points to the passing of this world and the approach of the next. He then lists the early authorities who held it, chain by chain, as is his habit.",
            "bn": "তাবারী শুরুতেই বলেন, ওয়া ইন্নাহু শব্দের হা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে: এটা কিসের দিকে ইঙ্গিত করে, কার কথা বলে। একদল বলেছেন, এখানে কথা ঈসা (আঃ)-এর। তাঁদের বক্তব্য তাবারী এভাবে তুলে ধরেন: তাঁর আবির্ভাব এমন এক চিহ্ন, যা দিয়ে কিয়ামতের আগমন জানা যায়। কারণ তাঁর আবির্ভাব কিয়ামতের শর্তগুলোর একটি, আর পৃথিবীতে তাঁর নেমে আসা জানিয়ে দেয় যে দুনিয়া ফুরিয়ে আসছে, আখিরাত এগিয়ে আসছে। তারপর নিজের রীতি মেনে তিনি এ মতের পূর্বসূরিদের নাম দেন, প্রত্যেকের সনদসহ।"
          },
          {
            "en": "From Ibn 'Abbas (RA) he brings several routes: the emergence of 'Isa son of Maryam, and in another, his descent. Mujahid says a sign of the Hour, the emergence of 'Isa son of Maryam before the Day of Resurrection. Qatadah, as-Suddi, ad-Dahhak and Ibn Zayd say the same in their own words, and ad-Dahhak adds his descent from the heaven. One report has Ibn 'Abbas wondering aloud: I do not know whether people have learned the explanation of this verse, or have not noticed it. The answer he gives is the descent of 'Isa son of Maryam.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে তাবারী কয়েকটি সূত্রে আনেন: ঈসা ইবন মারইয়ামের আবির্ভাব। আরেক সূত্রে শব্দটা হলো তাঁর অবতরণ। মুজাহিদ বলেন, কিয়ামতের নিদর্শন, অর্থাৎ কিয়ামত দিবসের আগে ঈসা ইবন মারইয়ামের আবির্ভাব। কাতাদা, সুদ্দী, দাহহাক আর ইবন যায়দও নিজ নিজ ভাষায় একই কথা বলেন। দাহহাক যোগ করেন, আকাশ থেকে তাঁর নেমে আসা। এক বর্ণনায় ইবন আব্বাস যেন নিজেকেই প্রশ্ন করছেন: জানি না, মানুষ কি এ আয়াতের ব্যাখ্যা জেনে গেছে, নাকি খেয়ালই করেনি? তারপর নিজেই উত্তর দেন: ঈসা ইবন মারইয়ামের অবতরণ।"
          },
          {
            "en": "Through 'Awf, at-Tabari also has al-Hasan, alongside Abu Malik, saying the descent of 'Isa son of Maryam. Al-Baghawi states it without hesitation: the pronoun means 'Isa (AS), and his descent is among the conditions of the Hour, by which its nearness is known. The Muyassar reads the verse the same way, saying that the descent of 'Isa before the Day of Resurrection is evidence that the Hour is near. Ma'arif al-Qur'an says that most exegetes have taken the verse in this sense, and it calls his return in the last days proved by mutawatir hadith.",
            "bn": "আওফের সূত্রে তাবারী হাসানের কথাও আনেন, আবু মালিকের সঙ্গে মিলিয়ে: ঈসা ইবন মারইয়ামের অবতরণ। বাগাভী কোনো দ্বিধা ছাড়াই বলেন, সর্বনাম দিয়ে বোঝানো হয়েছে ঈসা (আঃ)-কে। তাঁর অবতরণ কিয়ামতের শর্তগুলোর একটি, যা দিয়ে কিয়ামতের নৈকট্য বোঝা যায়। মুয়াসসারও আয়াতটি এভাবেই পড়ে: কিয়ামত দিবসের আগে ঈসার নেমে আসা প্রমাণ করে যে কিয়ামত কাছে। মাআরিফুল কুরআন বলে, বেশির ভাগ তাফসীরকার আয়াতটি এ অর্থেই নিয়েছেন। শেষ যুগে তাঁর ফিরে আসা মুতাওয়াতির হাদীসে প্রমাণিত, এ কথাও সে জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book as the Herald",
          "bn": "কুরআনই যখন বার্তাবাহক"
        },
        "p": [
          {
            "en": "At-Tabari then gives the other view: the ha refers to the Qur'an. The sense becomes, this Qur'an is knowledge of the Hour; it teaches you that the Hour will be established, and tells you of it and of its terrors. His support for it is brief. Through Qatadah: al-Hasan used to say, this Qur'an. Again through Qatadah: some people used to say, the Qur'an is knowledge of the Hour. Al-Hasan therefore stands on both sides of at-Tabari's lists, reached through two different narrators, 'Awf for the descent and Qatadah for the Qur'an.",
            "bn": "এরপর তাবারী দ্বিতীয় মতটি আনেন: হা ফিরেছে কুরআনের দিকে। তখন অর্থ দাঁড়ায়, এই কুরআনই কিয়ামতের জ্ঞান। কিয়ামত যে কায়েম হবে, কুরআন তা জানায়, আর জানায় তার খবর ও তার বিভীষিকার কথা। এ মতের পক্ষে তাঁর প্রমাণ অল্প। কাতাদার সূত্রে: হাসান বলতেন, এ হলো কুরআন। আবার কাতাদার সূত্রে: কিছু লোক বলত, কুরআনই কিয়ামতের জ্ঞান। ফলে তাবারীর দুই তালিকাতেই হাসানের নাম আছে, দুজন আলাদা বর্ণনাকারীর মাধ্যমে। অবতরণের মত এসেছে আওফের সূত্রে, কুরআনের মত কাতাদার সূত্রে।"
          },
          {
            "en": "Al-Qurtubi opens with this view rather than the other. Al-Hasan, Qatadah and Sa'id ibn Jubayr, he says, meant the Qur'an, because it points to the nearness of the Hour's coming, or because through it the Hour is known, with its terrors and its states. He then gives Ibn 'Abbas, Mujahid, ad-Dahhak, as-Suddi, and Qatadah once more, for the emergence of 'Isa (AS) as one of the signs of the Hour, since Allah sends him down from the heaven shortly before it. Al-Baghawi credits the Qur'an reading to al-Hasan and a group.",
            "bn": "কুরতুবী কিন্তু শুরু করেন এই মত দিয়েই। তিনি বলেন, হাসান, কাতাদা আর সাঈদ ইবন জুবাইর এখানে কুরআনকে বুঝিয়েছেন। কারণ কুরআন কিয়ামতের আগমন যে কাছে তা দেখিয়ে দেয়, অথবা কুরআন দিয়েই কিয়ামত আর তার বিভীষিকা ও অবস্থা জানা যায়। এরপর তিনি আনেন ইবন আব্বাস, মুজাহিদ, দাহহাক, সুদ্দী আর আবারও কাতাদাকে। তাঁদের মতে এ হলো ঈসা (আঃ)-এর আবির্ভাব, যা কিয়ামতের নিদর্শনগুলোর একটি। কারণ কিয়ামতের অল্প আগে আল্লাহ তাঁকে আকাশ থেকে নামিয়ে দেবেন। বাগাভী কুরআনের মতটি হাসান ও একদল আলেমের নামে উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir weighs the two and decides. The view Qatadah reported from al-Hasan al-Basri and Sa'id ibn Jubayr, that the pronoun returns to the Qur'an, he places even further from the mark than a view he has already questioned. The sound view, he says, is that it returns to 'Isa, because the passage is about him, and that the meaning is his descent before the Day of Resurrection. He supports it with 4:159, reading before his death as before the death of 'Isa. At-Tabari, by contrast, sets out both views and states no preference between them. The difference is kept here as the sources keep it.",
            "bn": "ইবন কাসীর দুই মত মেপে দেখে সিদ্ধান্ত দেন। কাতাদা হাসান বসরী ও সাঈদ ইবন জুবাইর থেকে যে মত বর্ণনা করেছেন, অর্থাৎ সর্বনাম কুরআনের দিকে ফেরে, তাঁর মতে সেটা আরও দূরের কথা, এমনকি যে মতে তিনি আগেই আপত্তি তুলেছেন তার চেয়েও। সঠিক মত, তিনি বলেন, সর্বনাম ফেরে ঈসার দিকে, কেননা আলোচনা চলছে তাঁকে নিয়েই। আর অর্থ হলো কিয়ামত দিবসের আগে তাঁর অবতরণ। প্রমাণ হিসেবে তিনি আনেন ৪:১৫৯, যেখানে তাঁর মৃত্যুর আগে কথাটিকে তিনি পড়েন ঈসার মৃত্যুর আগে অর্থে। তাবারী অবশ্য দুটি মতই তুলে ধরেন, কোনোটিকে প্রাধান্য দেন না। সূত্রগুলো মতভেদটা যেভাবে রেখেছে, এখানেও তা সেভাবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Miracles, Birth, or the Messenger",
          "bn": "মুজিযা, জন্ম, নাকি রাসূল"
        },
        "p": [
          {
            "en": "Two commentators record a reading that keeps the pronoun on 'Isa (AS) but looks back to his mission rather than forward to his return. Al-Qurtubi gives it under it is said, from Ibn Ishaq: 'Isa's raising of the dead is evidence for the Hour and for the raising of the dead. Ibn Kathir reports Ibn Ishaq's explanation as what 'Isa was sent with, raising the dead and healing the born-blind, the leper and other sicknesses, and comments in a single phrase, fi hadha nazar: this is open to question. That is the view he then ranks above the Qur'an reading.",
            "bn": "দুজন তাফসীরকার আরেকটি ব্যাখ্যা আনেন। এতেও সর্বনাম ঈসা (আঃ)-এর দিকেই ফেরে, তবে দৃষ্টি তাঁর ফিরে আসার দিকে নয়, পেছনে তাঁর নবুওয়াতের কাজের দিকে। কুরতুবী 'বলা হয়' বলে ইবন ইসহাকের কথা আনেন: ঈসার হাতে মৃতকে জীবিত করা কিয়ামত আর মৃতদের পুনরুত্থানের প্রমাণ। ইবন কাসীর ইবন ইসহাকের ব্যাখ্যা উল্লেখ করেন এভাবে: ঈসাকে যা দিয়ে পাঠানো হয়েছিল, মৃতকে জীবিত করা, জন্মান্ধ, কুষ্ঠরোগী ও অন্য রোগীদের সারিয়ে তোলা। তারপর ছোট্ট মন্তব্য করেন, ফী হাযা নাযার: এতে আপত্তির জায়গা আছে। তবু কুরআনের মতটির চেয়ে এ মতকেই তিনি কাছের মনে করেন।"
          },
          {
            "en": "As-Sa'di offers two readings joined by or. In the first, 'Isa (AS) is evidence for the Hour because the One able to bring him into being from a mother without a father is able to raise the dead from their graves. In the second, 'Isa will descend at the end of time, and his descent will be one of the signs of the Hour. He leaves the two side by side. Ma'arif al-Qur'an gives the same pair: the birth without a father shows that Allah creates without apparent causes, so raising the dead is not difficult for Him; then the descent, which it says most exegetes favour.",
            "bn": "সা'দী দুটি ব্যাখ্যা দেন, মাঝখানে 'অথবা' রেখে। প্রথমটিতে ঈসা (আঃ) কিয়ামতের প্রমাণ এভাবে: যিনি বাবা ছাড়া শুধু মা থেকে তাঁকে সৃষ্টি করতে পারেন, তিনি মৃতদের কবর থেকে ওঠাতেও পারেন। দ্বিতীয়টিতে ঈসা শেষ যুগে নেমে আসবেন, আর তাঁর নেমে আসা হবে কিয়ামতের আলামতগুলোর একটি। দুটিকে তিনি পাশাপাশি রেখে দেন। মাআরিফুল কুরআনও একই জোড়া আনে। বাবা ছাড়া জন্ম দেখায়, বাহ্যিক কোনো উপকরণ ছাড়াই আল্লাহ সৃষ্টি করেন, কাজেই মৃতকে জীবিত করা তাঁর জন্য কঠিন কিছু নয়। তারপর আসে অবতরণের ব্যাখ্যা, যাকে সে বলে বেশির ভাগ তাফসীরকারের মত।"
          },
          {
            "en": "Al-Qurtubi then adds a possibility of his own, marked qultu, I say, and yahtamil, it may be: the pronoun might refer to Muhammad ﷺ. He supports it with the Prophet's ﷺ words, which he describes him saying while joining the forefinger and the middle finger. That wording stands in Sahih al-Bukhari 6504, from Anas (RA): \"I have been sent, and the Hour, like these two.\" Al-Qurtubi adds al-Hasan's saying that the first of its signs is Muhammad ﷺ. He offers this as a possibility, not as an early authority's report, and it is recorded here in the same way.",
            "bn": "এরপর কুরতুবী নিজের দিক থেকে একটি সম্ভাবনা যোগ করেন। শুরুতে বলেন কুলতু, আমি বলি, আর শব্দ বাছেন ইয়াহতামিল, হতে পারে। সর্বনাম হয়তো মুহাম্মাদ ﷺ-এর দিকে ফেরে। প্রমাণ হিসেবে তিনি আনেন নবী ﷺ-এর একটি কথা, যা বলার সময় তিনি তর্জনী আর মধ্যমা আঙুল একসঙ্গে মিলিয়েছিলেন বলে কুরতুবী বর্ণনা করেন। কথাটি সহীহ বুখারীর ৬৫০৪ নম্বরে আনাস (রাঃ) থেকে আছে: \"আমাকে আর কিয়ামতকে পাঠানো হয়েছে এ দুটির মতো করে।\" কুরতুবী হাসানের একটি উক্তিও যোগ করেন: কিয়ামতের প্রথম আলামত মুহাম্মাদ ﷺ। কুরতুবী এটি দিয়েছেন একটি সম্ভাবনা হিসেবে, পূর্বসূরিদের বর্ণনা হিসেবে নয়। এখানেও তা সেভাবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ilm or 'Alam: One Vowel",
          "bn": "ইলম না আলাম: একটি স্বরচিহ্ন"
        },
        "p": [
          {
            "en": "The second question turns on one vowel. At-Tabari reports that the readers of the cities agreed on 'ilm, with the 'ayn read with i: knowledge. From Ibn 'Abbas, Qatadah and ad-Dahhak he reports 'alam, read with a: a mark or signpost. He chooses 'ilm, because the authority of the readers agrees on it, and notes that Ubayy's reading is said to have been la-dhikrun li-s-sa'ah, a reminder of the Hour, which he takes as confirming 'ilm. Al-Qurtubi lists the 'alam readers as Ibn 'Abbas, Abu Hurayrah, Qatadah, Malik ibn Dinar and ad-Dahhak, and glosses it as amara, a sign.",
            "bn": "দ্বিতীয় প্রশ্নটা একটিমাত্র স্বরচিহ্নের। তাবারী জানান, বিভিন্ন শহরের কারীরা একমত হয়ে পড়েছেন ইলম, আইনে যের দিয়ে, অর্থাৎ জ্ঞান। ইবন আব্বাস, কাতাদা আর দাহহাক থেকে তিনি বর্ণনা করেন আলাম, যবর দিয়ে, অর্থাৎ চিহ্ন বা নিশানা। তাবারী ইলম পড়াকেই বেছে নেন, কারণ কারীদের মধ্যে যাঁদের কথা প্রমাণ, তাঁরা এতে একমত। তিনি আরও বলেন, উবাইয়ের কিরাআত ছিল বলে বর্ণিত আছে লা-যিকরুল লিস-সাআহ, কিয়ামতের স্মারক, আর এটা ইলম পড়াকেই সমর্থন করে। কুরতুবী আলাম পাঠকারীদের নাম দেন ইবন আব্বাস, আবু হুরায়রা, কাতাদা, মালিক ইবন দীনার ও দাহহাক, আর এর অর্থ করেন আমারা, অর্থাৎ নিদর্শন।"
          },
          {
            "en": "Ibn Kathir uses the other reading to support his choice: 'alam, he says, means a mark and a proof that the Hour will happen. Al-Qurtubi also records from 'Ikrimah a form with two lams, which he says goes against the written copies of the Qur'an. Whichever vowel is read, neither word supplies a date. A sign says that the Hour is coming, not when. The knowledge of its time is kept with Allah in 43:85,, whose own study covers that clause.",
            "bn": "ইবন কাসীর এই দ্বিতীয় কিরাআতকে নিজের মতের সমর্থনে আনেন। তাঁর ব্যাখ্যায় আলাম মানে নিশানা, কিয়ামত যে ঘটবেই তার প্রমাণ। কুরতুবী ইকরিমা থেকে দুই লামসহ আরেকটি রূপও উল্লেখ করেন, তবে বলেন, তা মুসহাফের লিখিত পাঠের বিপরীত। যে স্বরচিহ্নেই পড়ুন, কোনো শব্দই তারিখ দেয় না। নিদর্শন জানায় কিয়ামত আসছে, কবে আসছে তা নয়। ৪৩:৮৫ আয়াত কিয়ামতের সময়ের জ্ঞান আল্লাহর কাছেই রেখেছে, সে আয়াতের আলোচনায় তা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sahih Collections Record",
          "bn": "সহীহ গ্রন্থে যা আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir writes that the hadiths from the Messenger of Allah ﷺ are mutawatir in reporting the descent of 'Isa (AS) before the Day of Resurrection, as a just imam and an equitable judge. Al-Baghawi brings one under this verse with his own chain running through Muhammad ibn Isma'il, al-Bukhari. Its wording stands in Sahih al-Bukhari 3449, from Abu Hurayrah (RA): the Messenger of Allah ﷺ said, \"How will you be when the son of Maryam descends among you, and your imam is from among you?\"",
            "bn": "ইবন কাসীর লেখেন, কিয়ামত দিবসের আগে ঈসা (আঃ)-এর অবতরণের খবর রাসূলুল্লাহ ﷺ থেকে মুতাওয়াতির হাদীসে এসেছে, তিনি আসবেন ন্যায়পরায়ণ ইমাম আর ইনসাফকারী বিচারক হয়ে। বাগাভী এ আয়াতের অধীনে একটি হাদীস আনেন নিজের সনদে, যা মুহাম্মাদ ইবন ইসমাঈল, অর্থাৎ ইমাম বুখারীর মধ্য দিয়ে গেছে। হাদীসটির ভাষ্য সহীহ বুখারীর ৩৪৪৯ নম্বরে আবু হুরায়রা (রাঃ) থেকে আছে। রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের অবস্থা কেমন হবে, যখন মারইয়ামের পুত্র তোমাদের মাঝে নেমে আসবেন, আর তোমাদের ইমাম হবেন তোমাদেরই একজন?\""
          },
          {
            "en": "Al-Bukhari records at 3448, also from Abu Hurayrah (RA), that the Messenger of Allah ﷺ said: \"By Him in whose hand is my soul, the son of Maryam will soon descend among you as a just judge. He will break the cross, kill the swine and set aside the jizya, and wealth will flow until no one accepts it, until a single prostration is better than the world and all it holds.\" Abu Hurayrah then said: recite if you wish, 4:159. Muslim records the narration too, at 155, with Ibn Abi Dhi'b's gloss: he leads you by your Lord's Book and your Prophet's Sunnah.",
            "bn": "বুখারী ৩৪৪৮ নম্বরে, আবু হুরায়রা (রাঃ) থেকেই, বর্ণনা করেন যে রাসূলুল্লাহ ﷺ বলেছেন: \"যাঁর হাতে আমার প্রাণ, তাঁর কসম, অচিরেই মারইয়ামের পুত্র তোমাদের মাঝে ন্যায়বিচারক হয়ে নেমে আসবেন। তিনি ক্রুশ ভেঙে ফেলবেন, শূকর হত্যা করবেন, জিযিয়া তুলে দেবেন। সম্পদ এত উপচে পড়বে যে কেউ তা নিতে চাইবে না, এমনকি একটি সিজদা দুনিয়া ও তার সবকিছুর চেয়ে উত্তম হবে।\" এরপর আবু হুরায়রা বলতেন: চাইলে পড়ো, ৪:১৫৯। মুসলিমও ১৫৫ নম্বরে বর্ণনাটি এনেছেন, সঙ্গে ইবন আবী যি'বের ব্যাখ্যা: তিনি তোমাদের নেতৃত্ব দেবেন তোমাদের রবের কিতাব আর তোমাদের নবীর সুন্নাহ দিয়ে।"
          },
          {
            "en": "Al-Qurtubi reports his scholars' conclusion from such texts: 'Isa (AS) descends renewing the religion of the Prophet ﷺ, not with a new law. This needs saying plainly: these narrations describe what 'Isa (AS) will do when Allah sends him down, at a time Allah alone knows. They license nothing against any living person or community, and they give no one today a warrant to act in his place. The commentators also relay longer reports, some with no source given and some not found in these collections; they are left out here.",
            "bn": "এসব বর্ণনা থেকে কুরতুবী তাঁর আলেমদের সিদ্ধান্ত উল্লেখ করেন: ঈসা (আঃ) নেমে আসবেন নবী ﷺ-এর দীনকে নতুন করে জাগিয়ে তুলতে, নতুন কোনো শরীআত নিয়ে নয়। একটা কথা সোজাসুজি বলা দরকার। এসব বর্ণনা জানায়, আল্লাহ যখন ঈসা (আঃ)-কে নামাবেন, তখন তিনি কী করবেন। সে সময় কবে, তা আল্লাহই জানেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ বর্ণনা কোনো অনুমতি দেয় না, আর আজ কাউকে তাঁর জায়গায় দাঁড়িয়ে কাজ করার অধিকারও দেয় না। তাফসীরকারেরা আরও লম্বা কিছু বর্ণনা আনেন, কোনোটির সূত্র উল্লেখ নেই, কোনোটি এই গ্রন্থগুলোতে পাওয়া যায় না। সেগুলো এখানে বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Doubt, and Follow",
          "bn": "সন্দেহ নয়, অনুসরণ"
        },
        "p": [
          {
            "en": "Fa-la tamtarunna biha: so do not doubt it, and the commentators take it to mean the Hour. At-Tabari addresses everyone: do not doubt it or its coming, O people. Al-Qurtubi gives as-Suddi: do not deny it and do not argue about it, for it is bound to happen. Al-Baghawi gives Ibn 'Abbas: do not deny it. As-Sa'di is the sharpest of them: do not doubt that the Hour will be established, for doubt about it is disbelief. The verse asks for certainty before it asks for anything else.",
            "bn": "ফালা তামতারুন্না বিহা: অতএব এতে সন্দেহ কোরো না। তাফসীরকারেরা বলেন, এখানে কথা কিয়ামতের। তাবারী কথাটা সবার দিকে ফেরান: হে মানুষ, কিয়ামত আর তার আগমন নিয়ে সন্দেহ কোরো না। কুরতুবী আনেন সুদ্দীর কথা: একে অস্বীকার কোরো না, এ নিয়ে তর্কও কোরো না, কারণ তা ঘটবেই। বাগাভী আনেন ইবন আব্বাসের কথা: একে মিথ্যা বোলো না। সা'দী সবচেয়ে কড়া: কিয়ামত কায়েম হওয়া নিয়ে সন্দেহ কোরো না, কেননা এতে সন্দেহ করা কুফর। অন্য কিছু চাওয়ার আগে আয়াত চায় নিশ্চয়তা।"
          },
          {
            "en": "Then wa-ttabi'un, and follow me. At-Tabari makes Allah the speaker: obey Me, act on what I have commanded you and refrain from what I have forbidden you. The Muyassar and al-Qurtubi gloss it as the Messenger's ﷺ words: follow me in what I tell you, or convey to you, from Allah. Either way the path ends in one place. At-Tabari calls it a road with no crookedness in it; al-Qurtubi says to Allah, that is, to His Garden. The same closing words return in 43:64, from 'Isa (AS) himself.",
            "bn": "এরপর ওয়াত্তাবিঊন, আর আমার অনুসরণ কর। তাবারীর মতে বক্তা আল্লাহ নিজে: আমার আনুগত্য কর, যা আদেশ করেছি তা পালন কর, যা নিষেধ করেছি তা থেকে বিরত থাকো। মুয়াসসার আর কুরতুবী একে রাসূল ﷺ-এর কথা হিসেবে ব্যাখ্যা করেন: আল্লাহর পক্ষ থেকে যা জানাই বা পৌঁছে দিই, তাতে আমার অনুসরণ কর। যেভাবেই পড়ুন, পথ শেষ হয় একই জায়গায়। তাবারী একে বলেন এমন পথ, যাতে কোনো বাঁক নেই। কুরতুবী বলেন, আল্লাহর দিকে, অর্থাৎ তাঁর জান্নাতের দিকে। শেষের এই কথাগুলো ৪৩:৬৪ আয়াতে আবার আসে, ঈসা (আঃ)-এর নিজের মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain, Without a Calendar",
          "bn": "নিশ্চিত, তবে তারিখ ছাড়া"
        },
        "p": [
          {
            "en": "Read for oneself, the verse turns attention from a quarrel to a certainty. Whichever referent a reader follows, 'Isa (AS), the Qur'an or the Messenger ﷺ, the sign does the same work: it makes the Hour sure, not datable. Someone who turns the signs into a calendar, matching headlines to narrations, takes from the verse what it does not give and leaves what it does. What it gives is two commands. Do not doubt, and follow. A day can be measured against both.",
            "bn": "নিজের জন্য পড়লে দেখা যায়, আয়াত মনোযোগ সরিয়ে নেয় ঝগড়া থেকে নিশ্চয়তার দিকে। পাঠক সর্বনামটি যার দিকেই ফেরান, ঈসা (আঃ), কুরআন বা রাসূল ﷺ, নিদর্শনের কাজ একই: কিয়ামতকে নিশ্চিত করা, তার তারিখ জানানো নয়। যে আলামতগুলোকে ক্যালেন্ডার বানিয়ে খবরের শিরোনামের সঙ্গে বর্ণনা মেলাতে বসে, সে আয়াত থেকে নেয় যা আয়াত দেয়নি, আর ফেলে রাখে যা দিয়েছে। আয়াত দিয়েছে দুটি আদেশ। সন্দেহ কোরো না, আর অনুসরণ কর। প্রতিটি দিন এই দুটি দিয়ে মেপে দেখা যায়।"
          }
        ]
      }
    ]
  },
  "43:62": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After the Path",
          "bn": "সরল পথের পরে সাত শব্দ"
        },
        "p": [
          {
            "en": "The previous verse closes on a straight path: follow Me, this is a straight path. Whose command that is, and what the pronoun in 43:61 points to, are taken up in that verse's own article. This verse follows at once with seven Arabic words: wa-la yasuddannakumu sh-shaytan, innahu lakum 'aduwwun mubin. And let not Satan turn you aside; indeed he is to you a clear enemy. A prohibition comes first, then its reason. Ibn Kathir reads across the verse break without a pause: this is the straight path, and let not Satan hinder you, meaning from following the truth.",
            "bn": "আগের আয়াত শেষ হয়েছে সরল পথের কথায়: আমার অনুসরণ করো, এটাই সরল পথ। হুকুমটা কার মুখের, আর ৪৩:৬১ আয়াতের সর্বনাম কাকে বোঝায়, সে আলোচনা ওই আয়াতের নিজস্ব প্রবন্ধে আছে। তার ঠিক পরেই আসে এ আয়াতের সাতটি আরবি শব্দ: ওয়া লা ইয়াসুদ্দান্নাকুমুশ শাইতান, ইন্নাহু লাকুম আদুওউম মুবীন। শয়তান যেন কিছুতেই তোমাদের ফিরিয়ে না দেয়, সে তো তোমাদের প্রকাশ্য শত্রু। আগে নিষেধ, তারপর তার কারণ। ইবন কাসীর দুই আয়াতের মাঝখানে থামেন না, টানা পড়ে যান: এটাই সরল পথ, আর শয়তান যেন তোমাদের বাধা না দেয়। অর্থাৎ সত্যের অনুসরণ থেকে।"
          },
          {
            "en": "The verb has an echo inside the passage. The passage began at 43:57 with your people, minhu yasiddun, raising an outcry at the example of the son of Maryam, and the same root letters, s-d-d, stand in both words. Ibn Kathir's notes on that verse record glosses of laughter from Ibn 'Abbas, Mujahid and others, Qatadah's they were repelled and laughed, and Ibrahim an-Nakha'i's they turned away. A passage that opened on people turning from an example now warns its listeners against being turned. The same verb is used of the devil-companions in 43:37, whose article covers that verse.",
            "bn": "ক্রিয়াটির একটা প্রতিধ্বনি আছে এই অংশের ভেতরেই। অংশটির শুরু ৪৩:৫৭ আয়াতে। মারইয়াম-পুত্রের দৃষ্টান্ত তোলা হলে তোমার জাতি মিনহু ইয়াসিদ্দূন, হইচই জুড়ে দিল। দুই শব্দেই একই মূল অক্ষর: স-দ-দ। ইবন কাসীর ওই আয়াতের ব্যাখ্যায় ইবন আব্বাস (রাঃ), মুজাহিদ প্রমুখের কাছ থেকে হাসাহাসির অর্থ এনেছেন। কাতাদার ভাষায় তারা বিরক্ত হয়ে হেসেছিল, আর ইবরাহীম নাখঈর ভাষায় তারা মুখ ফিরিয়ে নিয়েছিল। যে অংশের শুরু দৃষ্টান্ত থেকে মুখ ফেরানো মানুষ দিয়ে, সেটাই এখন শ্রোতাদের সাবধান করছে, কেউ যেন তোমাদের ফিরিয়ে দিতে না পারে। ৪৩:৩৭ আয়াতে শয়তান-সঙ্গীদের বেলায়ও একই ক্রিয়া এসেছে। সে আয়াতের আলোচনা তার নিজের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidding the Tempter, Warning the Hearer",
          "bn": "নিষেধ শয়তানকে, সতর্কতা শ্রোতাকে"
        },
        "p": [
          {
            "en": "In its grammar the prohibition falls on Satan: let him not turn you aside. Yet the sentence is spoken to the listeners, not to him, and the commentators turn it toward them. Al-Qurtubi rephrases it as a command to the hearers: la taghtarru bi-wasawisihi, do not be taken in by his whisperings. At-Tabari spells out what being turned would mean for them: that you go against what I command for something else, swerve from the straight path, and stray. The verb ends in a doubled nun, a mark of emphasis that the glosses keep: at-Tabari's la ya'dilannakum and al-Baghawi's la yasrifannakum, let him not turn you away.",
            "bn": "ব্যাকরণের দিক থেকে নিষেধটা শয়তানের উপর: সে যেন তোমাদের ফিরিয়ে না দেয়। অথচ কথাটা বলা হচ্ছে শ্রোতাদের, শয়তানকে নয়। তাফসীরকারেরাও বাক্যটা শ্রোতাদের দিকেই ঘুরিয়ে দেন। কুরতুবী একে শ্রোতাদের প্রতি সরাসরি হুকুমে বদলে নেন: লা তাগতাররূ বিওয়াসাওয়িসিহি, তার কুমন্ত্রণায় ধোঁকা খেয়ো না। ফিরে যাওয়ার মানে কী, তাবারী তা খুলে বলেন: আমার হুকুমের বিরুদ্ধে গিয়ে অন্য কিছু ধরা, সরল পথ থেকে বেঁকে যাওয়া, তারপর পথ হারানো। ক্রিয়ার শেষে আছে তাশদীদযুক্ত নূন, জোর দেওয়ার চিহ্ন। ব্যাখ্যাগুলোতেও সেটা থেকে গেছে: তাবারীর লা ইয়া'দিলান্নাকুম আর বাগাভীর লা ইয়াসরিফান্নাকুম। দুটোরই অর্থ, সে যেন তোমাদের সরিয়ে না দেয়।"
          },
          {
            "en": "The Qur'an uses the same shape elsewhere when it warns about Satan. In 7:27: O children of Adam, la yaftinannakumu sh-shaytan, let not Satan tempt you as he removed your parents from the Garden. In 20:117 Adam (AS) is told that this is an enemy to him and his wife, fa-la yukhrijannakuma, so let him not remove you from the Garden. In 35:5: let not the Deceiver deceive you about Allah. Each time the grammar forbids the tempter, while the duty falls on the hearer, who has been told in advance what the tempter wants. The commentaries fetched here do not cite these verses; the shared wording links them.",
            "bn": "শয়তান সম্পর্কে সাবধান করতে গিয়ে কুরআন অন্য জায়গাতেও এই গড়ন ব্যবহার করেছে। ৭:২৭ আয়াতে: হে আদম সন্তান, লা ইয়াফতিনান্নাকুমুশ শাইতান, শয়তান যেন তোমাদের ফিতনায় না ফেলে, যেমন সে তোমাদের পিতা-মাতাকে জান্নাত থেকে বের করেছিল। ২০:১১৭ আয়াতে আদম (আঃ)-কে বলা হয়, এ তোমার আর তোমার স্ত্রীর শত্রু, ফালা ইউখরিজান্নাকুমা, সে যেন তোমাদের জান্নাত থেকে বের করে না দেয়। ৩৫:৫ আয়াতে: সেই প্রতারক যেন আল্লাহ সম্পর্কে তোমাদের প্রতারিত না করে। প্রতিবারই ব্যাকরণ নিষেধ করছে প্রলোভনদাতাকে, আর দায়িত্ব পড়ছে শ্রোতার উপর। সে কী চায়, শ্রোতাকে তা আগেই জানিয়ে দেওয়া হয়েছে। এখানে যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এ আয়াতগুলোর উল্লেখ করেনি। শব্দের মিলই এদের এক সুতোয় গেঁথেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Aside From What",
          "bn": "সরিয়ে দেওয়া কিসের থেকে"
        },
        "p": [
          {
            "en": "The verse names no object: turn you aside from what? Most commentators supply a general one. Ibn Kathir: from following the truth. At-Tabari and the Muyassar: from obedience in what is commanded and what is forbidden, and the Muyassar adds the means, bi-wasawisihi, by his whisperings. As-Sa'di: from what Allah has commanded you. Al-Baghawi: from the religion of Allah. The wording varies, but on all these readings the ground Satan contests is the whole of what Allah asks of a person, and the verse warns against losing any part of it.",
            "bn": "আয়াতে বলা নেই, কিসের থেকে ফিরিয়ে দেওয়া। বেশির ভাগ তাফসীরকার একটা ব্যাপক অর্থ বসিয়ে দেন। ইবন কাসীর বলেন, সত্যের অনুসরণ থেকে। তাবারী আর মুয়াসসার বলেন, যা হুকুম করা হয়েছে আর যা নিষেধ করা হয়েছে, তার আনুগত্য থেকে। মুয়াসসার মাধ্যমটাও জুড়ে দেয়: বিওয়াসাওয়িসিহি, তার কুমন্ত্রণা দিয়ে। সা'দী বলেন, আল্লাহ তোমাদের যা হুকুম করেছেন তা থেকে। বাগাভী বলেন, আল্লাহর দ্বীন থেকে। ভাষা আলাদা, কিন্তু সব ব্যাখ্যাতেই শয়তানের লড়াইয়ের ময়দান হলো আল্লাহ মানুষের কাছে যা চান তার পুরোটা। আয়াত সাবধান করছে, এর কোনো অংশই যেন হাতছাড়া না হয়।"
          },
          {
            "en": "Al-Qurtubi reads the verse closer to its setting. Do not be taken in, he says, by Satan's whisperings and by the doubts, shubah, of the disbelievers who dispute, for the laws of the prophets did not differ on tawhid, nor on what they reported of the knowledge of the Hour and the Garden or Fire it brings. His word for the disputers, al-mujadilin, recalls the jadal of 43:58, and his mention of the Hour reaches back to 43:61. The others leave the object open. The two readings differ in scope rather than direction, and the sources leave them side by side.",
            "bn": "কুরতুবী আয়াতটাকে পড়েন তার প্রেক্ষাপটের আরও কাছে থেকে। তিনি বলেন, শয়তানের কুমন্ত্রণায় আর তর্কবাজ কাফিরদের সংশয়ে, শুবাহে, ধোঁকা খেয়ো না। কেননা তাওহীদের প্রশ্নে নবীদের শরীয়তে কোনো অমিল ছিল না। কিয়ামতের জ্ঞান এবং তার সঙ্গে আসা জান্নাত বা জাহান্নামের যে খবর তাঁরা দিয়েছেন, তাতেও না। তর্কবাজদের জন্য তাঁর শব্দ আল-মুজাদিলীন মনে করিয়ে দেয় ৪৩:৫৮ আয়াতের জাদালকে, আর কিয়ামতের উল্লেখ ফিরে যায় ৪৩:৬১ আয়াতে। অন্যরা বিষয়টা খোলা রেখেছেন। দুই ব্যাখ্যার তফাত পরিধিতে, দিকে নয়। সূত্রগুলো দুটোকে পাশাপাশিই রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Obedience Is Meant",
          "bn": "আনুগত্য কার প্রতি"
        },
        "p": [
          {
            "en": "A small word divides the commentators: the me in obedience to me. At-Tabari opens his gloss with yaqulu jalla thana'uhu, He, exalted be His praise, says, and then: let not Satan turn you aside from obedience to Me in what I command you and forbid you. The speaker is Allah, continuing the wa-ttabi'un, follow Me, of the verse before. The Muyassar uses nearly the same words here, 'an ta'ati fima amurukum bihi wa-anhakum 'anhu. But on 43:61 it had glossed follow me as follow me in what I tell you from Allah, and there the speaker is the Messenger ﷺ.",
            "bn": "ছোট্ট একটি শব্দে তাফসীরকারদের মধ্যে ভিন্নতা: আমার আনুগত্য কথাটার আমি কে। তাবারী ব্যাখ্যা শুরু করেন ইয়াকূলু জাল্লা সানাউহু দিয়ে, অর্থাৎ মহিমান্বিত আল্লাহ বলছেন। তারপর: শয়তান যেন আমার আনুগত্য থেকে তোমাদের সরিয়ে না দেয়, যা আমি তোমাদের হুকুম করি আর যা থেকে নিষেধ করি তাতে। এখানে বক্তা আল্লাহ, আগের আয়াতের ওয়াত্তাবিঊন, আমার অনুসরণ করো, তারই ধারাবাহিকতা। মুয়াসসার এখানে প্রায় একই শব্দ ব্যবহার করে: আন তাআতী ফীমা আমুরুকুম বিহী ওয়া আনহাকুম আনহু। কিন্তু ৪৩:৬১ আয়াতে সে আমার অনুসরণ করো কথাটার ব্যাখ্যা দিয়েছিল এভাবে: আল্লাহর পক্ষ থেকে আমি যা জানাই তাতে আমার অনুসরণ করো। সেখানে বক্তা রাসূল ﷺ।"
          },
          {
            "en": "Read in sequence, the Muyassar's me here would be the Messenger's ﷺ, though it does not say so again in this verse; at-Tabari's is Allah's, and he says so. As-Sa'di and al-Baghawi step around the question in the third person: from what Allah has commanded you, from the religion of Allah. Ibn Kathir's from following the truth does the same. The difference over the speaker is kept here as the sources keep it, without a ruling; its root lies in 43:61. On either reading the obedience has the same content: commands and prohibitions that come from Allah.",
            "bn": "ধারাবাহিকভাবে পড়লে মুয়াসসারের এই আমি হবেন রাসূল ﷺ, যদিও এ আয়াতে সে কথা আবার বলা হয়নি। তাবারীর আমি আল্লাহ, আর তিনি তা স্পষ্ট করেই বলেছেন। সা'দী আর বাগাভী আমি শব্দটাই এড়িয়ে গেছেন, সরাসরি আল্লাহর নাম নিয়ে বলেছেন: আল্লাহ তোমাদের যা হুকুম করেছেন তা থেকে, আল্লাহর দ্বীন থেকে। ইবন কাসীরের সত্যের অনুসরণ থেকে কথাটাও একই কাজ করে। বক্তা নিয়ে এই ভিন্নতা এখানে কোনো রায় ছাড়াই রাখা হলো, সূত্রগুলো যেভাবে রেখেছে। এর গোড়া ৪৩:৬১ আয়াতে। যেভাবেই পড়া হোক, আনুগত্যের বিষয়বস্তু একই: আল্লাহর কাছ থেকে আসা হুকুম আর নিষেধ।"
          }
        ]
      },
      {
        "h": {
          "en": "An Enmity Shown Since Adam",
          "bn": "আদম (আঃ) থেকেই প্রকাশ্য শত্রুতা"
        },
        "p": [
          {
            "en": "Then the reason: innahu lakum 'aduwwun mubin, he is to you a clear enemy. At-Tabari describes the enmity by what it does: he calls you to what holds your ruin and bars you from the right road, to lead you into places of destruction. Mubin he glosses with a verb: he has made his enmity plain to you. And he says how: by refusing to prostrate to your father Adam (AS), and by bringing him down through deception, idla'ihi bi-l-ghurur, until he got him out of the Garden, out of envy and wrongful aggression, hasadan wa-baghyan.",
            "bn": "এরপর কারণ: ইন্নাহু লাকুম আদুওউম মুবীন, সে তোমাদের প্রকাশ্য শত্রু। তাবারী শত্রুতাটা চেনান তার কাজ দিয়ে। সে তোমাদের ডাকে এমন কিছুর দিকে, যাতে তোমাদের সর্বনাশ। সঠিক রাস্তা থেকে আটকে রাখে, যাতে ধ্বংসের ঘাটে নিয়ে নামাতে পারে। মুবীন শব্দের ব্যাখ্যা তিনি দেন একটি ক্রিয়া দিয়ে: সে তার শত্রুতা তোমাদের সামনে খুলে দেখিয়েছে। কীভাবে, তাও বলেন: তোমাদের পিতা আদম (আঃ)-কে সিজদা করতে অস্বীকার করে, আর ধোঁকা দিয়ে তাঁকে নিচে নামিয়ে এনে, ইদলাইহী বিল-গুরূর। এভাবে শেষ পর্যন্ত তাঁকে জান্নাত থেকে বের করে ছেড়েছে, হিংসা আর সীমালঙ্ঘনের বশে, হাসাদান ওয়া বাগইয়ান।"
          },
          {
            "en": "At-Tabari's phrase is the Qur'an's own. In 7:22 Satan fa-dallahuma bi-ghurur, made the two of them fall through deception, and their Lord called to them: did I not tell you that Satan is to you a clear enemy? The refusal to prostrate is told in 2:34 and 7:11. The Muyassar keeps to the adjective, bayyin al-'adawa, plain in enmity. Between the two glosses the word holds both senses: an enemy whose hostility is evident, and an enemy who has himself made it evident. Either way, his hostility is no secret the reader must uncover; Allah has stated it.",
            "bn": "তাবারীর শব্দগুলো কুরআনেরই শব্দ। ৭:২২ আয়াতে শয়তান ফাদাল্লাহুমা বিগুরূর, ধোঁকা দিয়ে দুজনকে নিচে নামিয়ে আনল। তখন তাদের রব তাদের ডেকে বললেন: আমি কি তোমাদের বলিনি যে শয়তান তোমাদের প্রকাশ্য শত্রু? সিজদা না করার ঘটনা আছে ২:৩৪ ও ৭:১১ আয়াতে। মুয়াসসার বিশেষণটাতেই থেমে থাকে: বাইয়িনুল আদাওয়াহ, শত্রুতায় স্পষ্ট। দুই ব্যাখ্যা মিলিয়ে শব্দটার দুটো অর্থই ধরা পড়ে। এমন শত্রু যার শত্রুতা স্পষ্ট, আবার এমন শত্রু যে নিজেই তা স্পষ্ট করে দেখিয়েছে। যেভাবেই ধরা হোক, তার শত্রুতা খুঁজে বের করার মতো গোপন কিছু নয়। আল্লাহ নিজেই তা জানিয়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Note Left for al-Baqarah",
          "bn": "ব্যাখ্যা রাখা আছে আল-বাকারায়"
        },
        "p": [
          {
            "en": "On the second clause al-Qurtubi writes only that it was treated earlier, in al-Baqarah and elsewhere. At 2:168, where the same words close a command not to follow Satan's footsteps, he gives that treatment. Allah has reported that Satan is an enemy, and His report is truth. So the reasonable person must take his guard against this enemy, who has shown his enmity since the time of Adam (AS) and spent himself and his lifetime corrupting the affairs of the children of Adam. He then lists verses of warning, among them 5:91 and 35:6, and calls this the utmost in warning.",
            "bn": "দ্বিতীয় অংশটুকু নিয়ে কুরতুবী শুধু এটুকু লেখেন যে এর আলোচনা আগে আল-বাকারা ও অন্যান্য জায়গায় হয়ে গেছে। ২:১৬৮ আয়াতে, যেখানে শয়তানের পদাঙ্ক অনুসরণ না করার হুকুমের শেষে এই একই কথা এসেছে, সেখানে তিনি সেই আলোচনা করেছেন। আল্লাহ জানিয়েছেন শয়তান শত্রু, আর তাঁর খবর সত্য। কাজেই বুদ্ধিমান মানুষের কর্তব্য এই শত্রু থেকে সাবধান থাকা। আদম (আঃ)-এর সময় থেকেই সে নিজের শত্রুতা খুলে দেখিয়েছে, আর আদম সন্তানের হাল বিগড়ে দিতে নিজেকে আর নিজের গোটা আয়ু ঢেলে দিয়েছে। এরপর তিনি সতর্কবাণীর কয়েকটি আয়াত তুলে আনেন, তার মধ্যে ৫:৯১ ও ৩৫:৬। তাঁর ভাষায়, সতর্ক করার এটাই চূড়ান্ত রূপ।"
          },
          {
            "en": "As-Sa'di describes the enemy in the present tense: keen to lead you astray, spending his effort in it. Al-Qurtubi's spent himself and his lifetime and as-Sa'di's spending his effort meet from two sides. The enmity is not a closed episode with Adam (AS) but a campaign still under way. At 2:168 al-Qurtubi also relays a narration from at-Tirmidhi on the remembrance of Allah. At-Tirmidhi, on the page checked for this article, grades it hasan sahih gharib; because of that last word it is only mentioned here, and nothing is built on it.",
            "bn": "সা'দী শত্রুটার বর্ণনা দেন বর্তমান কালে: তোমাদের পথভ্রষ্ট করতে সে মরিয়া, এতে সে নিজের সবটুকু চেষ্টা ঢেলে দেয়। কুরতুবীর নিজেকে আর নিজের আয়ু ঢেলে দেওয়া আর সা'দীর চেষ্টা ঢেলে দেওয়া, কথা দুটো দুই দিক থেকে এসে এক জায়গায় মেলে। এই শত্রুতা আদম (আঃ)-এর সঙ্গে ঘটে যাওয়া কোনো পুরোনো অধ্যায় নয়। এ এক অভিযান, যা এখনো চলছে। ২:১৬৮ আয়াতে কুরতুবী তিরমিযী থেকে আল্লাহর জিকির বিষয়ে একটি বর্ণনাও এনেছেন। এ প্রবন্ধের জন্য যে পৃষ্ঠা মিলিয়ে দেখা হয়েছে, তাতে তিরমিযী একে হাসান সহীহ গরীব বলেছেন। শেষ শব্দটির কারণে এখানে কেবল উল্লেখটুকু রইল, এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting on the Straight Path",
          "bn": "সরল পথেই তার ঘাঁটি"
        },
        "p": [
          {
            "en": "The closing words recur across the Qur'an. Innahu lakum 'aduwwun mubin ends 2:168, 2:208 and 6:142, each after do not follow the footsteps of Satan, and 36:60, where the children of Adam are asked whether they were not charged to refrain from worshipping him. The verb of this verse appears with Satan too: in 5:91 he wants to bar you from the remembrance of Allah and from prayer, through intoxicants and gambling.",
            "bn": "আয়াতের শেষ কথাটি কুরআনে বারবার ফিরে এসেছে। ইন্নাহু লাকুম আদুওউম মুবীন দিয়ে শেষ হয়েছে ২:১৬৮, ২:২০৮ ও ৬:১৪২ আয়াত, প্রতিবারই শয়তানের পদাঙ্ক অনুসরণ না করার নিষেধের পরে। ৩৬:৬০ আয়াতেও, যেখানে আদম সন্তানকে জিজ্ঞেস করা হয়, তাদের কি শয়তানের ইবাদত না করার নির্দেশ দেওয়া হয়নি? এ আয়াতের ক্রিয়াটিও শয়তানের সঙ্গে অন্যত্র এসেছে। ৫:৯১ আয়াতে মদ আর জুয়ার মাধ্যমে সে তোমাদের আল্লাহর জিকির আর নামাজ থেকে আটকাতে চায়।"
          },
          {
            "en": "A parallel bears on the very place where this verse stands. In 7:16 Iblis says: I will surely sit in wait for them on Your straight path, siratak al-mustaqim. In 43:61 a straight path has just been named, and at-Tabari's gloss here speaks of swerving from it. By the enemy's own vow, his post is on that path, not off in some other country. Nor does he come looking like an enemy: in 7:21 he swore to Adam (AS) and his wife that he was a sincere adviser. The commentaries fetched for this verse cite none of these passages; their shared wording sets them here.",
            "bn": "একটি আয়াত সরাসরি এ আয়াতের অবস্থানের সঙ্গে মেলে। ৭:১৬ আয়াতে ইবলীস বলে: আমি অবশ্যই তোমার সরল পথে তাদের জন্য ওত পেতে বসে থাকব, সিরাতাকাল মুস্তাকীম। ৪৩:৬১ আয়াতে এইমাত্র একটি সরল পথের কথা বলা হলো, আর তাবারীর ব্যাখ্যায় এখানে সেই পথ থেকে বেঁকে যাওয়ার কথা। শত্রুর নিজের কসম অনুযায়ী তার ঘাঁটি ওই পথের উপরেই, দূরে কোথাও নয়। আবার সে শত্রুর চেহারা নিয়েও আসে না। ৭:২১ আয়াতে সে আদম (আঃ) ও তাঁর স্ত্রীর কাছে কসম খেয়ে বলেছিল, আমি তোমাদের হিতাকাঙ্ক্ষী। এ আয়াতের জন্য দেখা তাফসীরগুলো এসব আয়াতের কোনোটির উল্লেখ করেনি। শব্দের মিলই এদের এখানে এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blood, Suspicion and a Door",
          "bn": "রক্তপ্রবাহ, সন্দেহ আর বন্ধ দরজা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse, at-Tabari, al-Qurtubi, Ibn Kathir, as-Sa'di, al-Baghawi, the Muyassar or Ma'arif al-Qur'an, attaches a hadith to it or reports a cause of revelation. A general narration, not attached to this verse, shows how near the enemy works. Al-Bukhari records at 3281, from Safiyya bint Huyay (RA), that she visited the Prophet ﷺ at night during his i'tikaf, and he rose to walk her home. Two men of the Ansar saw them and hastened away. He said to them, \"Don't hurry! It is Safiya, the daughter of Huyay (i.e. my wife).\"",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই, তাবারী, কুরতুবী, ইবন কাসীর, সা'দী, বাগাভী, মুয়াসসার বা মাআরিফুল কুরআন, আয়াতটির সঙ্গে কোনো হাদীস জোড়েনি, শানে নুযূলও বলেনি। এ আয়াতের সঙ্গে যুক্ত নয়, এমন একটি সাধারণ বর্ণনা দেখায় শত্রু কত কাছে থেকে কাজ করে। বুখারী ৩২৮১-তে সাফিয়্যা বিনতে হুয়াই (রাঃ)-এর বর্ণনা এনেছেন। নবী ﷺ তখন ইতিকাফে ছিলেন, আর সাফিয়্যা (রাঃ) রাতে তাঁর সঙ্গে দেখা করতে যান। ফেরার সময় নবী ﷺ উঠে তাঁকে এগিয়ে দিতে চললেন। আনসারের দুজন লোক তাঁদের দেখে তাড়াতাড়ি চলে যাচ্ছিল। তিনি তাদের বললেন, \"তাড়াহুড়া কোরো না, এ তো সাফিয়্যা বিনতে হুয়াই, (আমার স্ত্রী)।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "They said, \"Glorified be Allah! O Allah's Messenger (ﷺ)! (How dare we suspect you?)\" He said, \"Satan circulates in the human mind as blood circulates in it, and I was afraid that Satan might throw an evil thought (or something) into your hearts.\" The hadith stands in al-Bukhari's Sahih. The Muyassar names whisperings as the means of the barring, and the narration shows where they land. The Prophet ﷺ did not lean on the two men's good opinion of him; he shut the door before a whisper could pass through it.",
            "bn": "তারা বলল, \"সুবহানাল্লাহ! হে আল্লাহর রাসূল!\" অর্থাৎ আপনাকে সন্দেহ করার প্রশ্নই ওঠে না। তিনি বললেন, \"শয়তান মানুষের মধ্যে রক্তের মতো চলাচল করে। আমার আশঙ্কা হলো, সে তোমাদের মনে কোনো মন্দ ধারণা, অথবা তিনি বললেন কোনো কিছু, ঢেলে দেবে।\" (আমাদের অনুবাদ) হাদীসটি বুখারীর সহীহ গ্রন্থে আছে। মুয়াসসার বলেছে, ফিরিয়ে দেওয়ার মাধ্যম হলো কুমন্ত্রণা। বর্ণনাটি দেখায়, সেই কুমন্ত্রণা গিয়ে কোথায় পড়ে। দুজন লোক তাঁর সম্পর্কে ভালো ধারণাই রাখবে, নবী ﷺ এ ভরসায় বসে থাকেননি। কোনো কুমন্ত্রণা ঢোকার আগেই তিনি দরজাটা বন্ধ করে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Enemy Is Not a Neighbour",
          "bn": "শত্রু কোনো প্রতিবেশী নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The enemy this verse names is Satan. Al-Qurtubi joins Satan's whisperings to the doubts of the disbelievers who disputed with the Prophet ﷺ. The verse describes what the text describes, in its own setting, and licenses nothing against any living person or community. No reader may take it as permission to call a rival, a neighbour or a group the clear enemy of 43:62. In 17:53 the same warning follows a command to speak what is best, because this enemy sows discord among people, and the discord is part of his work.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত যাকে শত্রু বলেছে, সে শয়তান। কুরতুবী শয়তানের কুমন্ত্রণার সঙ্গে নবী ﷺ-এর সঙ্গে তর্ক করা কাফিরদের সংশয়কে জুড়েছেন। আয়াতটি তা-ই বর্ণনা করে যা তার পাঠে আছে, নিজের প্রেক্ষাপটে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিদ্বন্দ্বী, প্রতিবেশী বা কোনো দলকে ৪৩:৬২ আয়াতের প্রকাশ্য শত্রু বলে দাগিয়ে দেওয়ার অনুমতি কোনো পাঠকের নেই। ১৭:৫৩ আয়াতে একই সতর্কবাণী এসেছে উত্তম কথা বলার হুকুমের পরে, কারণ এই শত্রু মানুষের মাঝে বিবাদ বাধায়। বিবাদ বাধানোটাই তার কাজের অংশ।"
          },
          {
            "en": "Read inwardly, the verse asks less what I believe about Satan than how I meet him. At-Tabari's account of the barring is quiet: going against a command for something else. Al-Qurtubi's word for the right response, at 2:168, is hadhar, staying on guard. So the question for a day is concrete: which command did I set aside today, and for what? However plain the enemy is in what Allah has said, he arrives as an adviser with a reason. The straight path of 43:61 is walked a command at a time, and the turning off it happens the same way.",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে আয়াতটি জানতে চায় না, শয়তান সম্পর্কে আমি কী বিশ্বাস করি। জানতে চায়, তার মোকাবিলা আমি কীভাবে করি। তাবারী ফিরিয়ে দেওয়ার যে ছবি আঁকেন, তা নিঃশব্দ: হুকুম ছেড়ে অন্য কিছুর দিকে চলে যাওয়া। ২:১৬৮ আয়াতে কুরতুবী সঠিক জবাবের নাম দিয়েছেন হাযার, অর্থাৎ সাবধান থাকা। তাই দিনশেষের প্রশ্নটা একেবারে বাস্তব: আজ কোন হুকুমটা পাশে সরিয়ে রেখেছি, আর কিসের জন্য? আল্লাহর কথায় শত্রুটা যত স্পষ্টই হোক, সে আসে যুক্তি হাতে উপদেশদাতার বেশে। ৪৩:৬১ আয়াতের সরল পথে চলা হয় এক এক হুকুম ধরে। সেখান থেকে সরে যাওয়াও ঘটে ঠিক সেভাবেই।"
          }
        ]
      }
    ]
  },
  "43:65": {
    "sections": [
      {
        "h": {
          "en": "After My Lord and Your Lord",
          "bn": "আমার রব, তোমাদের রব, তারপর"
        },
        "p": [
          {
            "en": "This verse closes the passage on 'Isa (AS) that began at 43:57, and the last movement of that passage is his own speech. In 43:63 he says he has come with wisdom, and to make clear some of what his hearers differed over. In 43:64 he says: Allah is my Lord and your Lord, so worship Him; this is a straight path. Ibn Kathir explains it as: you and I are His servants, in need of Him, sharing in the worship of Him alone. Then the account turns on the small particle fa: and so the parties differed.",
            "bn": "৪৩:৫৭ আয়াতে ঈসা (আঃ)-কে নিয়ে যে আলোচনা শুরু হয়েছিল, এ আয়াতে এসে তা শেষ হয়। শেষ পর্বটা তাঁর নিজের মুখের কথা। ৪৩:৬৩ আয়াতে তিনি বলেন, তিনি হিকমত নিয়ে এসেছেন, আর এসেছেন শ্রোতারা যেসব বিষয়ে মতভেদ করছে তার কিছু স্পষ্ট করে দিতে। ৪৩:৬৪ আয়াতে বলেন: আল্লাহই আমার রব, তোমাদেরও রব, কাজেই তাঁর ইবাদত করো, এটাই সরল পথ। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: তুমি আর আমি দুজনই তাঁর বান্দা, তাঁর মুখাপেক্ষী, একসঙ্গে কেবল তাঁরই ইবাদত করি। তারপর বর্ণনা মোড় নেয় ছোট্ট অব্যয় 'ফা'-তে: অতঃপর দলগুলো মতভেদ করল।"
          },
          {
            "en": "On the differences 'Isa came to clarify, Ibn Kathir quotes Ibn Jarir, that is at-Tabari, as saying they were matters of religion and not of the world, and he calls that a good explanation. Ma'arif al-Qur'an, citing Bayan al-Qur'an, says the words some of are used because other differences were purely worldly, and he may not have felt the need to address them. So the scene is set with care: clear proofs, wisdom, an explanation of the disputed points, and a single Lord named for prophet and people alike. What follows is their response.",
            "bn": "ঈসা (আঃ) যেসব মতভেদ স্পষ্ট করতে এসেছিলেন, সেগুলো সম্পর্কে ইবন কাসীর ইবন জারীর, অর্থাৎ তাবারীর কথা উদ্ধৃত করেন: এগুলো দ্বীনের বিষয়, দুনিয়ার বিষয় নয়। ইবন কাসীর ব্যাখ্যাটাকে ভালো বলেছেন। মাআরিফুল কুরআন বয়ানুল কুরআন থেকে উদ্ধৃত করে বলে, 'কিছু বিষয়' বলা হয়েছে কারণ অন্য কিছু মতভেদ ছিল নিছক দুনিয়াবি, সেগুলো নিয়ে কথা বলার প্রয়োজন হয়তো তিনি বোধ করেননি। দৃশ্যটা তাই যত্ন করে সাজানো। স্পষ্ট প্রমাণ আছে, হিকমত আছে, বিতর্কিত বিষয়ের ব্যাখ্যা আছে, আর নবী ও কওম উভয়ের জন্য একই রবের নাম আছে। এরপর আসে তাদের সাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Camps That Formed Around Him",
          "bn": "তাঁকে ঘিরে গড়ে ওঠা শিবির"
        },
        "p": [
          {
            "en": "Fa-khtalafa al-ahzabu min baynihim: then the parties differed from among them. Ibn Kathir glosses the clause in a few words: the sects differed and became shiya'an concerning him, factions each going its own way. Al-Muyassar repeats that wording almost exactly and names the object of the dispute outright: the matter of 'Isa (AS). In both explanations the difference is about him, and it does not remain a passing disagreement of opinion. It settles into separate camps, and the word al-ahzab, the parties, already carries that sense of people grouped together.",
            "bn": "ফাখতালাফাল আহযাবু মিন বাইনিহিম: অতঃপর দলগুলো নিজেদের মধ্যে মতভেদ করল। ইবন কাসীর অল্প কথায় বাক্যটির ব্যাখ্যা দেন: ফিরকাগুলো মতভেদ করল এবং তাঁকে নিয়ে শিয়া'আন হয়ে গেল, অর্থাৎ নানা দলে ভাগ হয়ে যে যার পথে চলল। মুয়াসসার প্রায় হুবহু একই কথা বলে, আর বিবাদের বিষয়টা সরাসরি উল্লেখ করে: ঈসা (আঃ)-এর ব্যাপার। দুই ব্যাখ্যাতেই মতভেদটা তাঁকে নিয়ে, আর তা ক্ষণিকের মতপার্থক্য হয়ে থাকেনি। তা আলাদা আলাদা শিবিরে জমাট বেঁধেছে। আল-আহযাব শব্দটির মধ্যেই দল বেঁধে জোট হওয়ার সেই অর্থ আছে।"
          },
          {
            "en": "As-Sa'di reads al-ahzab more sharply. For him they are al-mutahazzibun 'ala at-takdhib, those who formed into parties in order to deny. When 'Isa (AS) came to them with this message, he says, each of them said something false about him and rejected what he brought, except those whom Allah guided among the believers. These bore witness to his messengership, affirmed all that he brought, and said that he is the servant of Allah and His messenger. In as-Sa'di's reading, then, the line runs between those who denied and those who accepted.",
            "bn": "সা'দী আল-আহযাবকে আরও কড়া চোখে পড়েন। তাঁর কাছে এরা আল-মুতাহাযযিবূনা 'আলাত তাকযীব, অর্থাৎ অস্বীকারের জন্য যারা দল বেঁধেছিল। তিনি বলেন, ঈসা (আঃ) যখন এই বার্তা নিয়ে তাদের কাছে এলেন, তাদের প্রত্যেকে তাঁর সম্পর্কে একটা ভ্রান্ত কথা বলল এবং তিনি যা এনেছিলেন তা প্রত্যাখ্যান করল। ব্যতিক্রম কেবল মুমিনদের মধ্যে যাদের আল্লাহ হিদায়াত দিয়েছেন। তারা তাঁর রিসালাতের সাক্ষ্য দিয়েছে, তিনি যা এনেছেন সবই সত্য বলে মেনেছে, আর বলেছে তিনি আল্লাহর বান্দা ও তাঁর রাসূল। সা'দীর পাঠে তাই সীমারেখাটা অস্বীকারকারী আর গ্রহণকারীর মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Commentators Named",
          "bn": "তাফসীরে দলগুলোর পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation disagreed over whom Allah meant by the parties here, and he gives two reports. From Qatada, by way of Ma'mar: they are the four whom the Children of Israel brought out, who spoke about 'Isa. At-Tabari files this under the view that the verse means the group who debated over 'Isa and differed about him. From as-Suddi: they are the Jews and the Christians. As at-Tabari quotes it, Qatada's report does not name the four or say what each of them held.",
            "bn": "তাবারী শুরুতেই বলেন, এখানে আহযাব বলে আল্লাহ কাদের বুঝিয়েছেন তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। তিনি দুটি বর্ণনা আনেন। মা'মারের সূত্রে কাতাদা থেকে: এরা সেই চারজন, যাদের বনী ইসরাঈল বের করে এনেছিল, যারা ঈসা সম্পর্কে কথা বলত। তাবারী এটাকে রাখেন সেই মতের অধীনে, যার মতে আয়াতে বোঝানো হয়েছে ঈসাকে নিয়ে বিতর্ক ও মতভেদ করা দলটিকে। সুদ্দী থেকে: এরা ইহুদি ও খ্রিস্টান। তাবারী যেভাবে উদ্ধৃত করেছেন, তাতে কাতাদার বর্ণনা ওই চারজনের নাম বলে না, কার কী মত ছিল তাও বলে না।"
          },
          {
            "en": "At-Tabari then states his own preference, and it gathers both reports rather than choosing between them. The meaning, he says, is that the groups who differed over 'Isa son of Maryam were from among those whom 'Isa had called to fear Allah and act in obedience to Him: the Jews and the Christians, and those of the Christians who differed about him. All of them, he adds, were parties of differing desires, even though 'Isa had made his own matter clear to them and had told them, Allah is my Lord and your Lord, so worship Him.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান, আর তা দুই বর্ণনার একটিকে বেছে না নিয়ে দুটিকেই ধারণ করে। তিনি বলেন, অর্থ হলো: মারইয়াম-পুত্র ঈসাকে নিয়ে যে দলগুলো মতভেদ করেছিল, তারা ছিল সেই লোকদের মধ্য থেকে যাদের ঈসা ডেকেছিলেন আল্লাহকে ভয় করতে আর তাঁর আনুগত্যে আমল করতে। তারা ইহুদি ও খ্রিস্টান, এবং খ্রিস্টানদের মধ্যে যারা তাঁকে নিয়ে মতভেদ করেছিল। তিনি যোগ করেন, এরা সবাই ছিল ভিন্ন ভিন্ন খেয়ালখুশির দল। অথচ ঈসা নিজের ব্যাপারটা তাদের কাছে স্পষ্ট করে দিয়েছিলেন, বলেছিলেন: আল্লাহই আমার রব, তোমাদেরও রব, কাজেই তাঁর ইবাদত করো।"
          },
          {
            "en": "Al-Qurtubi sets out two views. The first, from Mujahid and as-Suddi: the People of the Book, Jews and Christians, opposing each other. The second, which he attributes to al-Kalbi and Muqatil: the sects of the Christians, the Nestorians, the Melkites and the Jacobites, who differed over 'Isa. He reports their positions this way: the Nestorians said he is the son of Allah, the Jacobites said he is Allah, and the Melkites said: the third of three, of whom Allah is one. He gives no preference, and this article chooses none either.",
            "bn": "কুরতুবী দুটি মত উল্লেখ করেন। প্রথমটি মুজাহিদ ও সুদ্দীর: আহলে কিতাব, অর্থাৎ ইহুদি ও খ্রিস্টান, যারা একে অপরের বিরোধিতা করেছে। দ্বিতীয়টি তিনি কালবী ও মুকাতিলের বলে উল্লেখ করেন: খ্রিস্টানদের ফিরকাগুলো, নাস্তুরিয়া, মালাকিয়া ও ইয়া'কিবা, যারা ঈসাকে নিয়ে মতভেদ করেছিল। তাদের অবস্থান তিনি এভাবে বর্ণনা করেন: নাস্তুরিয়ারা বলেছে তিনি আল্লাহর পুত্র, ইয়া'কিবারা বলেছে তিনিই আল্লাহ, আর মালাকিয়ারা বলেছে: তিনজনের তৃতীয়, যাঁদের একজন আল্লাহ। কুরতুবী কোনো মতকে প্রাধান্য দেননি, এ লেখাও কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Things Said of Him",
          "bn": "তাঁকে নিয়ে তিন রকম কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir does not name the factions; he describes what they said. Some affirmed that 'Isa is the servant of Allah and His messenger, and Ibn Kathir adds: that is the truth. Some claimed he is the son of Allah, and some said he is Allah; he closes with, exalted is Allah high above what they say. Al-Muyassar lists the same three statements, with the same verdict on the first. In Ibn Kathir the list leads straight into the warning: wa li-hadha qala, he writes, and for this reason He said, so woe to those who did wrong.",
            "bn": "ইবন কাসীর দলগুলোর নাম বলেন না, তারা কী বলেছিল সেটা বলেন। কেউ স্বীকার করেছে যে ঈসা আল্লাহর বান্দা ও তাঁর রাসূল, আর ইবন কাসীর যোগ করেন: এটাই সত্য। কেউ দাবি করেছে তিনি আল্লাহর পুত্র, আর কেউ বলেছে তিনিই আল্লাহ। তিনি শেষ করেন এই কথায়: তারা যা বলে, আল্লাহ তা থেকে বহু ঊর্ধ্বে। মুয়াসসারও এই তিনটি কথাই উল্লেখ করে, আর প্রথমটির বেলায় একই রায় দেয়। ইবন কাসীরে তালিকাটার পরপরই আসে সতর্কবাণী। তিনি লেখেন, ওয়া লি-হাযা কালা: এ কারণেই তিনি বলেছেন, কাজেই জালিমদের জন্য দুর্ভোগ।"
          },
          {
            "en": "At-Tabari and al-Muyassar both state the measure by which the woe falls. At-Tabari applies it to those who disbelieved in Allah, who said of 'Isa son of Maryam something contrary to what 'Isa said of himself in this passage: Allah is my Lord and your Lord. Al-Muyassar applies it to those who described 'Isa otherwise than Allah described him. The standard, then, is a description already given, by 'Isa in 43:64 and by Allah in 43:59, where he is a servant on whom favour was bestowed. The verse asks the reader to supply no new standard of his own.",
            "bn": "দুর্ভোগ কাদের উপর পড়বে, তার মাপকাঠি তাবারী ও মুয়াসসার দুজনেই বলে দেন। তাবারী একে প্রয়োগ করেন তাদের উপর, যারা আল্লাহর সঙ্গে কুফরি করেছে, আর মারইয়াম-পুত্র ঈসা সম্পর্কে এমন কথা বলেছে, যা এই আলোচনায় ঈসার নিজের কথার উল্টো। ঈসা বলেছিলেন: আল্লাহই আমার রব, তোমাদেরও রব। মুয়াসসার একে প্রয়োগ করে তাদের উপর, যারা ঈসাকে আল্লাহর দেওয়া বর্ণনার বাইরে অন্যভাবে বর্ণনা করেছে। মাপকাঠি তাই আগেই দেওয়া আছে, ৪৩:৬৪ আয়াতে ঈসার মুখে আর ৪৩:৫৯ আয়াতে আল্লাহর কথায়, যেখানে তিনি অনুগ্রহপ্রাপ্ত এক বান্দা। পাঠককে নিজের থেকে নতুন কোনো মাপকাঠি বানাতে আয়াতটি বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Them, or From Within",
          "bn": "নিজেদের মধ্যে, নাকি ভেতর থেকে"
        },
        "p": [
          {
            "en": "The phrase min baynihim carries several glosses in the sources. Al-Qurtubi, on this verse, quotes Qatada: it means ma baynahum, what lay between them. On the nearly identical clause in 19:37 he adds a grammatical note: min there is extra, so the sense is that the parties differed among themselves. Ibn Kathir's English abridgement renders it, the sects from among themselves differed. On these readings the dispute is internal. It arose inside the circle that had heard the call, and was not brought in from outside it.",
            "bn": "মিন বাইনিহিম কথাটির কয়েক রকম ব্যাখ্যা সূত্রগুলোতে পাওয়া যায়। কুরতুবী এই আয়াতে কাতাদার কথা উদ্ধৃত করেন: এর অর্থ মা বাইনাহুম, যা তাদের মাঝখানে ছিল। ১৯:৩৭ আয়াতের প্রায় হুবহু একই বাক্যে তিনি ব্যাকরণের একটি টীকা যোগ করেন: সেখানে 'মিন' অতিরিক্ত, ফলে অর্থ দাঁড়ায় দলগুলো নিজেদের মধ্যে মতভেদ করল। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে অনুবাদ এসেছে: ফিরকাগুলো নিজেদের ভেতর থেকেই মতভেদ করল। এসব পাঠে বিবাদটা ভেতরের। যারা ডাক শুনেছিল, তাদের বৃত্তের ভেতরেই তা জন্মেছে, বাইরে থেকে আসেনি।"
          },
          {
            "en": "At-Tabari's paraphrase ties min baynihim to the people 'Isa addressed: the factions differed from among those whom 'Isa had called. That keeps the pronoun bound to the audience of 43:63 and 43:64. As-Sa'di reads it as parties banded together on denial, each of whom said a false thing about 'Isa (AS). The readings sit together without strain, and they share a point the verse makes by its order: the differing came after the explanation, not for want of it. At-Tabari says as much, that they differed even though 'Isa had made his own matter clear.",
            "bn": "তাবারীর ব্যাখ্যায় মিন বাইনিহিম জুড়ে আছে ঈসা (আঃ) যাদের সম্বোধন করেছিলেন তাদের সঙ্গে: ঈসা যাদের ডেকেছিলেন, তাদের মধ্য থেকেই দলগুলো মতভেদ করল। এতে সর্বনামটি বাঁধা থাকে ৪৩:৬৩ ও ৪৩:৬৪ আয়াতের শ্রোতাদের সঙ্গে। সা'দী একে পড়েন অস্বীকারের জন্য জোট বাঁধা দল হিসেবে, যাদের প্রত্যেকে ঈসা (আঃ) সম্পর্কে ভ্রান্ত কথা বলেছে। পাঠগুলো পাশাপাশি অনায়াসে চলে। আর আয়াতের বিন্যাস যে কথা বলে, সেটায় সবাই একমত: মতভেদ এসেছে ব্যাখ্যার পরে, ব্যাখ্যার অভাবে নয়। তাবারী সে কথা নিজেই বলেন, ঈসা নিজের ব্যাপার স্পষ্ট করে দেওয়ার পরও তারা মতভেদ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Called Painful",
          "bn": "যে দিনকে বলা হলো যন্ত্রণাদায়ক"
        },
        "p": [
          {
            "en": "Fa-waylun lil-ladhina zalamu: so woe to those who did wrong. At-Tabari explains wayl here as the valley in Jahannam that flows with pus and festering matter, and he names whom it is for: those who disbelieved in Allah, who said of 'Isa son of Maryam what contradicted his own description of himself. Al-Qurtubi glosses zalamu as kafaru wa ashraku, they disbelieved and associated partners with Allah, pointing to Surat Maryam. As-Sa'di turns the word into an exclamation: how severe the grief of the wrongdoers, and how great their loss, on that Day.",
            "bn": "ফাওয়াইলুল লিল্লাযীনা যালামূ: কাজেই জালিমদের জন্য দুর্ভোগ। তাবারী এখানে ওয়াইলের ব্যাখ্যা দেন জাহান্নামের সেই উপত্যকা হিসেবে, যেখানে পুঁজ আর গলিত রক্ত বয়ে চলে। কাদের জন্য, তাও তিনি বলেন: যারা আল্লাহর সঙ্গে কুফরি করেছে, যারা মারইয়াম-পুত্র ঈসা সম্পর্কে তাঁর নিজের দেওয়া পরিচয়ের বিপরীত কথা বলেছে। কুরতুবী যালামূর অর্থ করেন কাফারূ ওয়া আশরাকূ, তারা কুফরি করেছে এবং আল্লাহর সঙ্গে শরিক করেছে, আর সূরা মারইয়ামের দিকে ইঙ্গিত করেন। সা'দী শব্দটিকে বিস্ময়ের রূপ দেন: সেদিন জালিমদের দুঃখ কত তীব্র, আর তাদের ক্ষতি কত বিরাট!"
          },
          {
            "en": "Min 'adhabi yawmin alim: from the punishment of a painful Day. At-Tabari says the Day is called painful because the punishment that pains them falls within it, and that it is the Day of Resurrection; he cites as-Suddi for the same, the punishment of the Day of Resurrection. Al-Qurtubi makes the grammatical point with an Arabic idiom: alim here means painful in its punishment, like laylun na'im, a sleeping night, meaning a night in which people sleep. Al-Muyassar puts it as ruin and painful punishment on the Day of Resurrection.",
            "bn": "মিন 'আযাবি ইয়াওমিন আলীম: যন্ত্রণাদায়ক দিনের আযাব থেকে। তাবারী বলেন, দিনটিকে যন্ত্রণাদায়ক বলা হয়েছে কারণ যে আযাব তাদের যন্ত্রণা দেবে, তা ঘটবে ওই দিনেই। আর সে দিন কিয়ামতের দিন। একই কথার পক্ষে তিনি সুদ্দীর বর্ণনা আনেন: কিয়ামতের দিনের আযাব থেকে। কুরতুবী ব্যাকরণের দিকটা বোঝান আরবি এক বাগধারা দিয়ে। এখানে আলীম মানে যার আযাব যন্ত্রণাদায়ক, যেমন 'লাইলুন না'ইম', ঘুমন্ত রাত, অর্থাৎ যে রাতে মানুষ ঘুমায়। মুয়াসসার কথাটা বলে এভাবে: কিয়ামতের দিন ধ্বংস আর যন্ত্রণাদায়ক আযাব।"
          }
        ]
      },
      {
        "h": {
          "en": "A Near Twin in Maryam",
          "bn": "সূরা মারইয়ামে প্রায় একই বাক্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi twice sends the reader to Surat Maryam, and the Qur'an there has a near twin of this passage. In 19:36 'Isa (AS) says: and indeed Allah is my Lord and your Lord, so worship Him; this is a straight path. Then 19:37 opens with the same words as here, fa-khtalafa al-ahzabu min baynihim. The closings differ. Maryam has woe for those who disbelieved, alladhina kafaru, from the witnessing of a tremendous Day; az-Zukhruf has woe for those who did wrong, alladhina zalamu, from the punishment of a painful Day.",
            "bn": "কুরতুবী দুবার পাঠককে সূরা মারইয়ামের দিকে পাঠান, আর সেখানে কুরআনে এ অংশের প্রায় যমজ একটি অংশ আছে। ১৯:৩৬ আয়াতে ঈসা (আঃ) বলেন: আর নিশ্চয়ই আল্লাহ আমার রব, তোমাদেরও রব, কাজেই তাঁর ইবাদত করো, এটাই সরল পথ। তারপর ১৯:৩৭ আয়াত শুরু হয় হুবহু এখানকার শব্দে: ফাখতালাফাল আহযাবু মিন বাইনিহিম। পার্থক্য শেষাংশে। মারইয়ামে দুর্ভোগ আল্লাযীনা কাফারূ, অর্থাৎ যারা কুফরি করেছে তাদের জন্য, এক মহাদিবসের উপস্থিতি থেকে। যুখরুফে দুর্ভোগ আল্লাযীনা যালামূ, অর্থাৎ যারা যুলম করেছে তাদের জন্য, যন্ত্রণাদায়ক দিনের আযাব থেকে।"
          },
          {
            "en": "Al-Qurtubi's gloss of zalamu as disbelief and shirk, with his pointer to Maryam, reads the two endings as the same verdict in two wordings. On 19:37 he takes the mashhad to be the witnessing of the Day of Resurrection, and he also reports other views: the place where all creation gathers to witness, or, it is said, the great assembly in which they met to consult. Read side by side, Maryam dwells on the scene of that Day and az-Zukhruf on its pain. That comparison is the reader's own, made from the two texts, and not a claim of the commentators.",
            "bn": "কুরতুবী যালামূর অর্থ করেছেন কুফরি ও শিরক, সঙ্গে মারইয়ামের দিকে ইঙ্গিত দিয়েছেন। এতে দুই শেষাংশ দাঁড়ায় দুই শব্দে বলা একই রায় হিসেবে। ১৯:৩৭ আয়াতে তিনি মাশহাদ বলতে বোঝেন কিয়ামতের দিনের উপস্থিতি। অন্য মতও তিনি উল্লেখ করেন: সেই স্থান যেখানে সমস্ত সৃষ্টি হাজির হবে, অথবা, বলা হয়, সেই বড় সমাবেশ যেখানে তারা পরামর্শ করতে জড়ো হয়েছিল। দুটি পাশাপাশি পড়লে দেখা যায়, মারইয়াম জোর দেয় সে দিনের দৃশ্যে, আর যুখরুফ তার যন্ত্রণায়। এই তুলনা পাঠকের নিজের, দুই পাঠ থেকে করা, তাফসীরকারদের দাবি নয়।"
          },
          {
            "en": "What follows widens the frame. In 43:66 the Qur'an asks whether they await anything but the Hour, coming upon them suddenly while they do not perceive, and in 43:67 it says that close friends on that Day will be enemies to each other, except the righteous. Parties formed on earth do not hold together there. None of the commentaries consulted for this verse attaches a hadith to it, and none gives an occasion of revelation for it; its setting is its place at the close of this passage.",
            "bn": "পরের আয়াতগুলো ছবিটা আরও বড় করে দেখায়। ৪৩:৬৬ আয়াতে কুরআন জিজ্ঞেস করে, তারা কি কেবল কিয়ামতেরই অপেক্ষায় আছে, যা হঠাৎ তাদের উপর এসে পড়বে আর তারা টেরও পাবে না? ৪৩:৬৭ আয়াতে বলে, সেদিন অন্তরঙ্গ বন্ধুরাও একে অপরের শত্রু হয়ে যাবে, মুত্তাকীরা ছাড়া। দুনিয়ায় গড়া দল সেখানে টেকে না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, শানে নুযূলও উল্লেখ করেনি। এ আয়াতের প্রেক্ষাপট বলতে তাই এটুকুই: এই আলোচনার শেষে তার জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Judgement Left to That Day",
          "bn": "ফয়সালা সেই দিনের হাতে"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse reports how parties differed over 'Isa (AS) after his call, and it places the woe on the Day of Resurrection, in the hand of Allah. It licenses nothing against any living person or community, Jewish, Christian or otherwise: no contempt, no harm, no denial of their rights. The commentators named the parties as they understood them, and this article has reported those names together with the names of those who gave them, without choosing among them. The verdict the verse speaks of belongs to that Day and to its Judge.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, ঈসা (আঃ)-এর দাওয়াতের পর দলগুলো কীভাবে তাঁকে নিয়ে মতভেদ করেছিল, আর দুর্ভোগকে রাখে কিয়ামতের দিনে, আল্লাহর হাতে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে, সে ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ, এ আয়াত কোনো কিছুরই অনুমতি দেয় না। অবজ্ঞার অনুমতি নয়, ক্ষতি করার অনুমতি নয়, তাদের হক অস্বীকারের অনুমতিও নয়। তাফসীরকারেরা নিজেদের বোঝাপড়া অনুযায়ী দলগুলোর পরিচয় দিয়েছেন। এ লেখা সেই পরিচয়গুলো বর্ণনাকারীদের নামসহ তুলে ধরেছে, কোনোটিকে বেছে নেয়নি। আয়াত যে রায়ের কথা বলে, তা সেই দিনের, আর সেই দিনের বিচারকের।"
          },
          {
            "en": "The inward reading lies in the order of the verses. A prophet named the same Lord for himself and his hearers, and the split came after that, not before it. A reader can ask where the same pattern runs through his own life: a clear word received, then divided along lines of party, loyalty or pride. 'Isa (AS) placed the remedy inside his own sentence. My Lord and your Lord means that speaker and listener stand under the same Master, and neither of them is made the judge of the other.",
            "bn": "ভেতরের শিক্ষাটা আয়াতগুলোর বিন্যাসেই। একজন নবী নিজের জন্য আর শ্রোতাদের জন্য একই রবের নাম নিলেন, আর ভাঙন এল তার পরে, আগে নয়। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, তাঁর নিজের জীবনে এই ছক কোথায় কোথায় চলছে: স্পষ্ট একটা কথা এল, তারপর দল, আনুগত্য বা অহংকারের রেখা ধরে তা ভাগ হয়ে গেল। ঈসা (আঃ) প্রতিকারটা তাঁর নিজের বাক্যেই রেখে দিয়েছেন। আমার রব ও তোমাদের রব মানে, যে বলছে আর যে শুনছে দুজনই একই মালিকের অধীন, কাউকেই অন্যজনের বিচারক বানানো হয়নি।"
          },
          {
            "en": "So the verse can be carried in two directions, and only one of them is sound. Turned outward, it becomes a weapon, though the Qur'an has already reserved the verdict for a Day no one has yet seen. Turned inward, it becomes a question: when the truth is made clear to me, do I let it gather me with others in the worship of Allah, or do I use it to sharpen the edges of my own group? The call of 'Isa (AS) ends with a path, sirat mustaqim, and not with a faction.",
            "bn": "তাই আয়াতটিকে দুই দিকে ঘোরানো যায়, তবে ঠিক কেবল একটি দিক। বাইরের দিকে ঘোরালে তা হয়ে যায় অস্ত্র, অথচ কুরআন রায়টা আগেই তুলে রেখেছে এমন এক দিনের জন্য, যা এখনো কেউ দেখেনি। ভেতরের দিকে ঘোরালে তা হয়ে যায় প্রশ্ন। সত্য যখন আমার কাছে স্পষ্ট হয়, তখন কি আমি তাকে সুযোগ দিই, যাতে তা আমাকে অন্যদের সঙ্গে এক করে আল্লাহর ইবাদতে দাঁড় করায়? নাকি তা দিয়ে নিজের দলের ধার আরও শাণাই? ঈসা (আঃ)-এর দাওয়াত শেষ হয় একটি পথে, সিরাতুম মুস্তাকীমে, কোনো দলে নয়।"
          }
        ]
      }
    ]
  },
  "43:66": {
    "sections": [
      {
        "h": {
          "en": "A Question After the Woe",
          "bn": "দুর্ভোগের ঘোষণার পর প্রশ্ন"
        },
        "p": [
          {
            "en": "Hal yanzuruna illa as-sa'ata an ta'tiyahum baghtatan wa-hum la yash'urun: are they waiting for anything but the Hour, that it should come upon them suddenly while they do not perceive? The verse closes the passage on 'Isa (AS) that opens at 43:57. That passage has already said he is a sign of the Hour, so do not doubt it (43:61), and it has just ended on woe for those who did wrong, from the punishment of a painful Day (43:65). Now the Hour itself is named.",
            "bn": "হাল ইয়ানযুরূনা ইল্লাস সা'আতা আন তা'তিয়াহুম বাগতাতাও ওয়া হুম লা ইয়াশ'উরূন: তারা কি কিয়ামত ছাড়া আর কিছুর অপেক্ষায় আছে, যা তাদের উপর হঠাৎ এসে পড়বে আর তারা টেরও পাবে না? ঈসা (আঃ)-কে নিয়ে যে আলোচনা ৪৩:৫৭ থেকে শুরু, এ আয়াতে এসে তা শেষ হয়। ওই আলোচনা আগেই জানিয়েছে, তিনি কিয়ামতের নিদর্শন, অতএব তাতে সন্দেহ করো না (৪৩:৬১)। ঠিক আগের আয়াতটি থেমেছে জালিমদের দুর্ভোগের কথায়, যন্ত্রণাদায়ক এক দিনের শাস্তি থেকে (৪৩:৬৫)। এবার সরাসরি কিয়ামতের নাম এল।"
          },
          {
            "en": "The earlier verses of the passage carry their own reflections, and this article does not retell them. What matters here is the turn. After a quarrel over who 'Isa (AS) was, after his own words, my Lord and your Lord (43:64), and after the parties split, the verse stops describing and starts asking. It does not argue the case again. It asks the people who are still arguing what, in the end, they are actually waiting for.",
            "bn": "আলোচনার আগের আয়াতগুলোর নিজস্ব ভাবনা আলাদা করে লেখা আছে, এখানে সেগুলো আর বলা হবে না। এখানে দেখার বিষয় হলো মোড়টা। ঈসা (আঃ) আসলে কে, তা নিয়ে ঝগড়া হয়েছে। তিনি নিজে বলেছেন, আল্লাহ আমার রব, তোমাদেরও রব (৪৩:৬৪)। তারপর দলগুলো ভাগ হয়ে গেছে। এবার আয়াতটি বর্ণনা থামিয়ে প্রশ্ন করে। মামলাটা নতুন করে আর লড়ে না। যারা এখনো তর্ক চালিয়ে যাচ্ছে, তাদের শুধু জিজ্ঞেস করে: শেষ পর্যন্ত তোমরা আসলে কিসের অপেক্ষায় আছ?"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting, Put as a Question",
          "bn": "প্রশ্নের আকারে অপেক্ষা"
        },
        "p": [
          {
            "en": "The commentators read yanzuruna in the sense of waiting. Ibn Kathir and the Muyassar paraphrase it with hal yantaziru, do they wait, and keep the question; at-Tabari keeps the verse's own verb and the question with it. Al-Qurtubi and as-Sa'di turn it into a plain negative. Al-Qurtubi writes la yantazirun, they wait for nothing but the Hour. As-Sa'di writes ma yantaziru al-mukadhdhibun, the deniers wait for nothing else, then adds a second phrasing, wa hal yatawaqqa'un, and do they expect anything else?",
            "bn": "তাফসীরকারেরা ইয়ানযুরূনা শব্দটি পড়েন অপেক্ষা করার অর্থে। ইবন কাসীর আর মুয়াসসার প্রশ্নের রূপ রেখেই লেখেন হাল ইয়ানতাযিরু, তারা কি অপেক্ষা করছে? তাবারী আয়াতের নিজের ক্রিয়াটাই রাখেন, সঙ্গে প্রশ্নটাও। কুরতুবী আর সা'দী প্রশ্নকে সরাসরি না-বাচক বাক্যে বদলে দেন। কুরতুবী লেখেন লা ইয়ানতাযিরূন: কিয়ামত ছাড়া তারা আর কিছুর অপেক্ষা করে না। সা'দী লেখেন মা ইয়ানতাযিরুল মুকাযযিবূন: অস্বীকারকারীরা আর কিছুর অপেক্ষায় নেই। তারপর আরেকভাবে বলেন, ওয়া হাল ইয়াতাওয়াক্কা'ঊন: তারা কি আর কিছুর আশা রাখে?"
          },
          {
            "en": "Al-Baghawi explains in what sense people who did not believe in the Hour can be said to wait for it at all. His answer is short: it will come to them la mahala, without fail, fa-ka'annahum yantazirunaha, so it is as though they were waiting for it. On his reading the verb describes where their days are heading, not what they had in mind. They expected nothing of the kind, and yet the arrival ahead of them was the Hour.",
            "bn": "যারা কিয়ামতেই বিশ্বাস করত না, তাদের সম্পর্কে কী অর্থে বলা যায় যে তারা এর অপেক্ষা করছে? বাগাভী অল্প কথায় তার ব্যাখ্যা দেন। কিয়ামত তাদের কাছে আসবে লা মাহালা, অবধারিতভাবে। ফা-কাআন্নাহুম ইয়ানতাযিরূনাহা: তাই যেন তারা এরই অপেক্ষা করছে। তাঁর ব্যাখ্যায় ক্রিয়াটি তাদের মনের কথা বলছে না, বলছে তাদের দিনগুলো কোন দিকে গড়াচ্ছে। এমন কিছুর আশা তারা মোটেই করেনি। তবু সামনে যা এগিয়ে আসছিল, তা কিয়ামত।"
          },
          {
            "en": "Ibn Kathir grounds the same point in his own paraphrase: fa-innaha ka'inatun la mahala wa waqi'a, for it is bound to be and it will happen, while these people are ghafiluna 'anha, heedless of it, ghayru musta'iddin, unprepared. Read side by side, the two commentators show the shape of the verse. The waiting lies in the facts more than in the people. Their days run toward the Hour whether they look ahead or not, and the question asks them to notice it.",
            "bn": "ইবন কাসীর নিজের ব্যাখ্যায় একই কথার ভিত গেঁথে দেন: ফা-ইন্নাহা কাইনাতুন লা মাহালা ওয়া ওয়াকি'আ, কিয়ামত হবেই, ঘটবেই। অথচ এই লোকেরা গাফিলূনা আনহা, তা থেকে উদাসীন, গাইরু মুসতা'ইদ্দীন, প্রস্তুতিহীন। দুই তাফসীরকারের কথা পাশাপাশি রাখলে আয়াতের ছবিটা পরিষ্কার হয়। অপেক্ষাটা মানুষগুলোর মনে যতটা, তার চেয়ে বেশি বাস্তবতায়। তারা সামনে তাকাক বা না তাকাক, তাদের দিনগুলো কিয়ামতের দিকেই ছুটছে। প্রশ্নটা চায়, তারা যেন অন্তত এটুকু খেয়াল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Doing the Waiting",
          "bn": "অপেক্ষায় আছে আসলে কারা"
        },
        "p": [
          {
            "en": "At-Tabari names them from the verses just before: hadhihi al-ahzab al-mukhtalifun fi 'Isa ibn Maryam, al-qa'iluna fihi al-batila min al-qawl, these parties who differed over 'Isa son of Maryam, saying what is false about him. The Muyassar uses nearly the same words, the parties who differed concerning 'Isa son of Maryam. Al-Qurtubi opens the same way, yuridu al-ahzab, He means the parties, which ties the question back to the camps that formed in 43:65.",
            "bn": "তাবারী তাদের পরিচয় নেন ঠিক আগের আয়াতগুলো থেকে: হাযিহিল আহযাবুল মুখতালিফূনা ফী ঈসাবনি মারইয়াম, আল-কাইলূনা ফীহিল বাতিলা মিনাল কাওল। অর্থাৎ মারইয়ামের পুত্র ঈসাকে নিয়ে যে দলগুলো মতভেদ করেছে, তাঁর সম্পর্কে বাতিল কথা বলেছে, তারাই। মুয়াসসারের ভাষাও প্রায় এক রকম: মারইয়ামের পুত্র ঈসার ব্যাপারে মতভেদকারী দলগুলো। কুরতুবীও শুরু করেন একইভাবে, ইউরীদুল আহযাব, অর্থাৎ এখানে দলগুলোর কথাই বলা হচ্ছে। এতে প্রশ্নটা গিয়ে জুড়ে যায় ৪৩:৬৫ আয়াতে গড়ে ওঠা শিবিরগুলোর সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi then gives a second reading, introduced with wa qila, and it is said. On it the meaning is that the idolaters among the Arabs wait for nothing but the Hour, and al-ahzab are those who banded together against the Prophet ﷺ and called him a liar. This reading, he says, connects with ma darabuhu laka illa jadalan in 43:58: they did not put the comparison to you except for argument. The waiting then belongs to the people who raised that argument.",
            "bn": "এরপর কুরতুবী আরেকটি ব্যাখ্যা আনেন ওয়া কীলা, অর্থাৎ 'বলা হয়েছে' বলে। সে অনুযায়ী অর্থ দাঁড়ায়: আরবের মুশরিকরা কিয়ামত ছাড়া আর কিছুর অপেক্ষায় নেই। আর আহযাব তখন তারা, যারা নবী ﷺ-এর বিরুদ্ধে জোট বেঁধেছিল এবং তাঁকে মিথ্যাবাদী বলেছিল। কুরতুবী বলেন, এ ব্যাখ্যা গিয়ে মেলে ৪৩:৫৮ আয়াতের মা দারাবূহু লাকা ইল্লা জাদালা কথার সঙ্গে: তারা কেবল তর্কের জন্যই তোমার সামনে এ তুলনা টেনেছে। তাহলে অপেক্ষার কথাটা তাদেরই, যারা ওই তর্ক তুলেছিল।"
          },
          {
            "en": "Ibn Kathir speaks of al-mushrikun al-mukadhdhibun lir-rusul, the idolaters who deny the messengers, and as-Sa'di of al-mukadhdhibun, the deniers, without narrowing further. The readings differ in whom they put in front, and al-Qurtubi sets his two side by side without choosing; this article leaves the difference where the commentators leave it. What they share is plain enough: the verse speaks of people who had the truth set before them and turned away from it.",
            "bn": "ইবন কাসীর বলেন আল-মুশরিকূনাল মুকাযযিবূনা লির-রুসুল, রাসূলদের অস্বীকারকারী মুশরিকদের কথা। সা'দী বলেন শুধু আল-মুকাযযিবূন, অস্বীকারকারীরা, এর বেশি সীমা টানেন না। কাকে সামনে রাখা হবে, তা নিয়ে ব্যাখ্যাগুলো আলাদা। কুরতুবী নিজেও তাঁর দুই ব্যাখ্যা পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি। তাফসীরকারেরা মতভেদটা যেখানে রেখেছেন, এ লেখাও সেখানেই রাখছে। তবে সবার কথায় মিল আছে একটা জায়গায়: আয়াতটি এমন লোকদের কথা বলে, যাদের সামনে সত্য রাখা হয়েছিল আর তারা মুখ ফিরিয়ে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Faj'atan, and Not Noticing",
          "bn": "ফাজআতান, আর খেয়াল না করা"
        },
        "p": [
          {
            "en": "An ta'tiyahum baghtatan: that it come upon them suddenly. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar all gloss baghtatan with the same word, faj'atan, all at once. At-Tabari also says what the Hour is, as-sa'a allati fiha taqumu al-qiyama, the Hour in which the Resurrection takes place, and al-Qurtubi glosses as-sa'a simply as al-qiyama. The grammar of baghtatan, and the pair of words that ends the verse, are weighed at length on 12:107 and 26:202, and are not repeated here.",
            "bn": "আন তা'তিয়াহুম বাগতাতান: যেন তা তাদের উপর হঠাৎ এসে পড়ে। তাবারী, কুরতুবী, বাগাভী আর মুয়াসসার, সবাই বাগতাতান শব্দের ব্যাখ্যায় একই শব্দ আনেন: ফাজআতান, আচমকা। তাবারী সা'আর পরিচয়ও দেন: আস-সা'আতুল্লাতী ফীহা তাকূমুল কিয়ামা, সেই মুহূর্ত, যখন কিয়ামত সংঘটিত হবে। কুরতুবী সা'আর অর্থ লেখেন সোজাসুজি আল-কিয়ামা। বাগতাতান শব্দের ব্যাকরণ আর আয়াতের শেষের শব্দজোড়া নিয়ে বিস্তারিত আলোচনা আছে ১২:১০৭ ও ২৬:২০২ আয়াতে। এখানে তা আর বলা হচ্ছে না।"
          },
          {
            "en": "On wa-hum la yash'urun, while they do not perceive, the glosses differ in what they stress. At-Tabari writes wa hum la ya'lamuna bi-maji'iha: they do not know of its coming. The Muyassar pairs two verbs, la yash'uruna wa la yaftanun, they do not perceive and they do not notice, and al-Qurtubi gives the second of these on its own, yaftanun. That second verb moves the weight from knowing a date to noticing at all: whether anything in them registers what is approaching.",
            "bn": "ওয়া হুম লা ইয়াশ'উরূন, আর তারা টেরও পাবে না। এ অংশের ব্যাখ্যায় তাফসীরগুলোর জোর পড়ে ভিন্ন ভিন্ন জায়গায়। তাবারী লেখেন ওয়া হুম লা ইয়া'লামূনা বি-মাজীইহা: তা যে আসছে, তারা জানে না। মুয়াসসার দুটি ক্রিয়া পাশাপাশি রাখেন: লা ইয়াশ'উরূনা ওয়া লা ইয়াফতানূন, তারা টের পায় না, খেয়ালও করে না। কুরতুবী শুধু দ্বিতীয়টি দেন, ইয়াফতানূন। এই দ্বিতীয় ক্রিয়ায় এসে প্রশ্নটা আর তারিখ জানা না-জানার থাকে না। প্রশ্ন হয়ে দাঁড়ায়, যা এগিয়ে আসছে, ভেতরের কিছু কি আদৌ তা খেয়াল করছে?"
          },
          {
            "en": "Ibn Kathir joins the clause to the people's state before it. They are heedless of it and unprepared, fa-idha ja'at innama taji'u wa hum la yash'uruna biha: so when it comes, it comes while they do not perceive it. In his paraphrase the not-perceiving at the end follows from the heedlessness before. The verse does not fault anyone for not knowing the Hour's date, which 43:85 keeps with Allah; what it describes is a life lived as if the Hour were not coming.",
            "bn": "ইবন কাসীর এই অংশকে জুড়ে দেন তার আগে মানুষগুলোর অবস্থার সঙ্গে। তারা উদাসীন, প্রস্তুতিহীন। ফা-ইযা জাআত ইন্নামা তাজীউ ওয়া হুম লা ইয়াশ'উরূনা বিহা: তাই যখন আসে, তখন তারা টের না পাওয়া অবস্থাতেই আসে। তাঁর ব্যাখ্যায় শেষের এই টের না পাওয়া আগের উদাসীনতারই ফল। কিয়ামতের তারিখ না জানার জন্য আয়াত কাউকে দোষ দেয় না। সে জ্ঞান তো আল্লাহর কাছেই, ৪৩:৮৫ আয়াত তা বলে দিয়েছে। আয়াত যা তুলে ধরে, তা হলো এমন জীবন, যেন কিয়ামত আসছেই না।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret That Arrives Late",
          "bn": "দেরিতে আসা অনুতাপ"
        },
        "p": [
          {
            "en": "Ibn Kathir carries the scene a step past the verse's last word: fa-hina'idhin yandamuna kulla an-nadam, then they will regret with the whole of regret, haythu la yanfa'uhum wa la yadfa'u 'anhum, when it neither benefits them nor wards anything off. The English abridgement puts it as the utmost regret, when regret will not benefit them in the slightest. The regret does come. It simply comes after the time in which it could have changed anything.",
            "bn": "ইবন কাসীর দৃশ্যটাকে আয়াতের শেষ শব্দ পেরিয়ে আরেকটু সামনে নিয়ে যান। ফা-হীনাইযিন ইয়ানদামূনা কুল্লান নাদাম: তখন তারা পুরোপুরি অনুতপ্ত হবে। হাইসু লা ইয়ানফাউহুম ওয়া লা ইয়াদফাউ আনহুম: এমন সময়ে, যখন সে অনুতাপ তাদের কোনো উপকারে আসবে না, কিছু ঠেকাতেও পারবে না। ইংরেজি সংক্ষিপ্ত সংস্করণে আছে, চরম অনুতাপ, অথচ তাতে তাদের বিন্দুমাত্র লাভ হবে না। অনুতাপ ঠিকই আসে। শুধু আসে তখন, যখন তা দিয়ে আর কিছু বদলানোর সময় নেই।"
          },
          {
            "en": "As-Sa'di stops at the threshold with an Arabic turn of phrase: fa-idha ja'at, fa-la tas'al 'an ahwali man kadhdhaba biha wa-stahza'a bi-man ja'a biha. When it comes, do not ask about the state of those who denied it and mocked whoever brought it. The words do not ask leave that state untold, as something past describing. He also names two faults together, denying the Hour and mocking whoever brought word of it, and the passage before has shown both.",
            "bn": "সা'দী দোরগোড়ায় এসে থেমে যান আরবি ভাষার এক বাকরীতি দিয়ে: ফা-ইযা জাআত, ফালা তাসআল আন আহওয়ালি মান কাযযাবা বিহা ওয়াসতাহযাআ বিমান জাআ বিহা। যখন তা আসবে, তখন যারা একে অস্বীকার করেছিল আর যিনি এর খবর এনেছিলেন তাঁকে নিয়ে ঠাট্টা করেছিল, তাদের অবস্থা জিজ্ঞেস করো না। জিজ্ঞেস করো না, এ কথায় সে অবস্থা আর খুলে বলা হয় না, যেন তা বর্ণনার বাইরে। সঙ্গে তিনি দুই দোষের নাম একসঙ্গে নেন: কিয়ামতকে অস্বীকার, আর যিনি এর খবর এনেছেন তাঁকে বিদ্রূপ। আগের আয়াতগুলোতে দুটিই দেখা গেছে।"
          },
          {
            "en": "The Qur'an gives that regret words in other places. In 6:31 those who denied the meeting with Allah, when the Hour comes upon them baghtatan, say ya hasratana, alas for our regret over what we neglected concerning it. In 39:55 and 39:56 the call to follow the best of what was revealed comes before the punishment arrives suddenly while you do not perceive, lest a soul say: alas for my regret over what I neglected in regard to Allah.",
            "bn": "অনুতাপের সেই কথা কুরআন অন্য জায়গায় মুখে তুলে দিয়েছে। ৬:৩১ আয়াতে যারা আল্লাহর সাক্ষাৎকে মিথ্যা বলেছিল, কিয়ামত যখন তাদের উপর বাগতাতান, হঠাৎ এসে পড়বে, তারা বলবে ইয়া হাসরাতানা: হায় আফসোস, এ ব্যাপারে আমরা কত অবহেলা করেছি! আর ৩৯:৫৫ ও ৩৯:৫৬ আয়াতে ডাক আসে, যা নাযিল হয়েছে তার উত্তমটির অনুসরণ করো, শাস্তি হঠাৎ এসে পড়ার আগেই, যখন তোমরা টেরও পাবে না। নইলে কেউ বলবে: হায় আফসোস, আল্লাহর ব্যাপারে আমি কত অবহেলা করেছি!"
          }
        ]
      },
      {
        "h": {
          "en": "Its Twin in Surat Muhammad",
          "bn": "সূরা মুহাম্মাদে এর জুড়ি"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his short note with wa qad mada fi ghayri mawdi': this has come before in more than a single place, a reminder that the verse's words recur. The closest is 47:18: fa-hal yanzuruna illa as-sa'ata an ta'tiyahum baghtatan, then are they waiting for anything but the Hour, that it come upon them suddenly? Apart from its opening fa, the wording matches. Where 43:66 ends on wa-hum la yash'urun, though, 47:18 goes on: its signs have already come, so how will their remembrance help them once it has come?",
            "bn": "কুরতুবী তাঁর ছোট্ট আলোচনা শেষ করেন এ কথায়: ওয়া কাদ মাদা ফী গাইরি মাওদি', এ বিষয় আগেও একাধিক জায়গায় এসেছে। অর্থাৎ আয়াতের এই শব্দগুলো কুরআনে বারবার ফিরে আসে। সবচেয়ে কাছের জুড়ি ৪৭:১৮: ফাহাল ইয়ানযুরূনা ইল্লাস সা'আতা আন তা'তিয়াহুম বাগতাতান, তারা কি তবে কিয়ামত ছাড়া আর কিছুর অপেক্ষায় আছে, যা তাদের উপর হঠাৎ এসে পড়বে? শুরুর ফা অক্ষরটুকু বাদে শব্দগুলো হুবহু এক। তবে ৪৩:৬৬ যেখানে থামে ওয়া হুম লা ইয়াশ'উরূন বলে, ৪৭:১৮ সেখানে আরও এগোয়: এর আলামতগুলো তো এসেই গেছে, তা এসে পড়লে তাদের উপদেশ গ্রহণ কী কাজে আসবে?"
          },
          {
            "en": "The two endings sit well together. One names the people's state, unaware; the other names what should have woken them, signs already arrived, and the uselessness of remembering once the Hour is there. In this sura such a sign stands in the passage itself: 43:61 has just said of 'Isa (AS) that he is a knowledge of the Hour, so do not doubt it. The question of 43:66 comes after that sign has been given, not before.",
            "bn": "দুই সমাপ্তি পাশাপাশি রাখলে ভালো মেলে। একটি বলে মানুষগুলোর অবস্থা: তারা বেখবর। অন্যটি বলে, কী তাদের জাগিয়ে দেওয়ার কথা ছিল: আলামত তো এসে গেছে, আর কিয়ামত এসে পড়লে তখন উপদেশ নিয়ে কোনো লাভ নেই। এই সূরায় তেমন এক আলামত আলোচনার ভেতরেই আছে। ঠিক আগে ৪৩:৬১ আয়াত ঈসা (আঃ) সম্পর্কে বলেছে, তিনি কিয়ামতের জ্ঞানের উপায়, অতএব তাতে সন্দেহ করো না। ৪৩:৬৬ আয়াতের প্রশ্ন তাই আসে আলামত দেওয়ার পরে, আগে নয়।"
          },
          {
            "en": "Two more verses mark the limits. In 7:187 the Prophet ﷺ is told to say that the knowledge of the Hour is only with his Lord, and that it will not come upon you except baghtatan; 43:85, later in this sura, says that with Him is the knowledge of the Hour. Suddenness, then, is not a threat kept for the careless alone. It is how the Hour comes for everyone, and what differs from person to person is whether it finds them ready.",
            "bn": "আরও দুটি আয়াত সীমারেখা টেনে দেয়। ৭:১৮৭ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, কিয়ামতের জ্ঞান কেবল আমার রবের কাছে, আর তা তোমাদের উপর আসবে বাগতাতান, হঠাৎই। এই সূরারই পরে ৪৩:৮৫ আয়াত বলে, কিয়ামতের জ্ঞান তাঁরই কাছে। তাহলে আকস্মিকতা শুধু অসতর্কদের জন্য তোলা কোনো হুমকি নয়। কিয়ামত সবার কাছেই এভাবে আসবে। মানুষে মানুষে তফাত শুধু এখানে, তা এসে কাকে প্রস্তুত পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict Placed in Our Hands",
          "bn": "রায় আমাদের হাতে নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation; the verse is read from its place in the passage. That place already tells us whom it describes, in the commentators' words: the parties who differed over 'Isa (AS) and said what was false about him, or, on al-Qurtubi's second reading, the Arab idolaters who banded against the Prophet ﷺ and argued only to argue.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, শানে নুযূলও বলেনি। আয়াতটি পড়া হয় আলোচনার ভেতরে তার অবস্থান থেকে। আর সেই অবস্থানই বলে দেয়, তাফসীরকারদের ভাষায় এখানে কাদের কথা। হয় সেই দলগুলো, যারা ঈসা (আঃ)-কে নিয়ে মতভেদ করেছিল আর তাঁর সম্পর্কে বাতিল কথা বলেছিল। নয়তো কুরতুবীর দ্বিতীয় ব্যাখ্যা অনুযায়ী আরবের সেই মুশরিকরা, যারা নবী ﷺ-এর বিরুদ্ধে জোট বেঁধেছিল আর শুধু তর্কের খাতিরে তর্ক করেছিল।"
          },
          {
            "en": "That needs to be said plainly. The verse describes what its text describes: people in this passage who were given clear proofs and split over them, or who denied the messenger sent to them. It licenses nothing against any living person or community, including those who hold a different belief about 'Isa (AS) today. No reader is given knowledge of who will be found heedless when the Hour comes, and no reader is made a judge of it. The question is put to the reader first.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর ভাষায় আছে: এই আলোচনার সেই লোকেরা, যাদের সামনে স্পষ্ট প্রমাণ এসেছিল আর তারা তা নিয়ে ভাগ হয়ে গিয়েছিল, কিংবা যারা তাদের কাছে পাঠানো রাসূলকে অস্বীকার করেছিল। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ যারা ঈসা (আঃ) সম্পর্কে ভিন্ন বিশ্বাস রাখে, তারাও এর বাইরে নয়। কিয়ামত এলে কাকে উদাসীন অবস্থায় পাওয়া যাবে, তা কোনো পাঠককে জানানো হয়নি, কাউকে তার বিচারকও বানানো হয়নি। প্রশ্নটা সবার আগে পাঠকের নিজের দিকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Friendships Turn",
          "bn": "বন্ধুত্ব শত্রুতায় বদলানোর আগে"
        },
        "p": [
          {
            "en": "The next verse turns at once to what the Hour does to bonds: close friends that Day will be enemies to each other, except the righteous (43:67). Ibn Kathir, in the abridged English that treats 43:66 to 43:73 together, reads it as every friendship held for a purpose other than Allah turning to enmity, except what was for His sake, and sets beside it the words of Ibrahim (AS) in 29:25. That verse deserves its own reflection; here it is enough to point the way.",
            "bn": "পরের আয়াতই সঙ্গে সঙ্গে দেখায়, কিয়ামত সম্পর্কগুলোর কী দশা করে: সেদিন ঘনিষ্ঠ বন্ধুরা একে অপরের শত্রু হয়ে যাবে, মুত্তাকীরা ছাড়া (৪৩:৬৭)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪৩:৬৬ থেকে ৪৩:৭৩ পর্যন্ত আয়াত একসঙ্গে আলোচনা করে। সেখানে এর ব্যাখ্যা: আল্লাহ ছাড়া অন্য কোনো উদ্দেশ্যে গড়া প্রতিটি বন্ধুত্ব সেদিন শত্রুতায় বদলে যাবে, টিকে থাকবে শুধু আল্লাহর জন্য গড়া বন্ধুত্ব। পাশে তিনি রাখেন ২৯:২৫ আয়াতে ইবরাহীম (আঃ)-এর কথা। সে আয়াতের ভাবনা আলাদা প্রাপ্য, এখানে শুধু পথটা দেখিয়ে রাখা হলো।"
          },
          {
            "en": "Read inward, the verse asks a question with no one else in it: what am I waiting for? Not the date of the Hour, which no one is given, but the moment when I will finally act on what I already accept. Ibn Kathir's two words for the people in view, heedless and unprepared, name the opposite of what the verse hopes to find: attention, and a readiness made of deeds. Neither of them needs to wait for anything.",
            "bn": "নিজের দিকে ফিরিয়ে পড়লে আয়াতটি এমন এক প্রশ্ন করে, যেখানে আর কেউ নেই, শুধু আমি: আমি কিসের অপেক্ষায় আছি? কিয়ামতের তারিখের নয়, সে তো কাউকে জানানো হয়নি। অপেক্ষা সেই মুহূর্তের, যখন যা আমি আগেই মেনে নিয়েছি, অবশেষে তার উপর আমল শুরু করব। এখানে যাদের কথা, তাদের জন্য ইবন কাসীর দুটি শব্দ ব্যবহার করেছেন: উদাসীন আর প্রস্তুতিহীন। আয়াত যা দেখতে চায়, তা ঠিক এর উল্টো: সজাগ মন, আর আমল দিয়ে গড়া প্রস্তুতি। এ দুটির কোনোটির জন্যই কোনো কিছুর অপেক্ষা লাগে না।"
          },
          {
            "en": "The passage around the verse also shows what that readiness looks like. It is the argument dropped once it serves only to win, the bond kept for Allah's sake, and the belief and submission that 43:69 names in those who are welcomed. None of these depends on knowing when the Hour will come. Each depends on a decision that can be made today, while there is still time to perceive.",
            "bn": "আয়াতের চারপাশের আলোচনা সেই প্রস্তুতির চেহারাও দেখিয়ে দেয়। যে তর্ক শুধু জেতার জন্য চলছে, তা ছেড়ে দেওয়া। আল্লাহর জন্য সম্পর্ক টিকিয়ে রাখা। আর ৪৩:৬৯ আয়াতে যাদের স্বাগত জানানো হয়েছে, তাদের ঈমান আর আত্মসমর্পণ। এর কোনোটিই কিয়ামত কবে আসবে তা জানার উপর নির্ভর করে না। প্রতিটি নির্ভর করে এমন এক সিদ্ধান্তের উপর, যা আজই নেওয়া যায়, যতক্ষণ টের পাওয়ার সময় এখনো হাতে আছে।"
          }
        ]
      }
    ]
  },
  "43:68": {
    "sections": [
      {
        "h": {
          "en": "Where the Exception Leads",
          "bn": "ব্যতিক্রমের পরের ডাক"
        },
        "p": [
          {
            "en": "The passage has just turned to the Hour: are they waiting for anything but the Hour, to come upon them suddenly (43:66)? Then a hard sentence about company: close friends, on that Day, will be enemies to each other, except the God-fearing (43:67). Our verse follows that word except without a pause. Ya 'ibadi la khawfun 'alaykumu l-yawma wa la antum tahzanun: O My servants, no fear on you today, nor will you grieve. It is eight words in Arabic, and it reads as the answer to that exception.",
            "bn": "আগের আয়াতে কথা চলছিল কিয়ামত নিয়ে: তারা কি শুধু কিয়ামতেরই অপেক্ষায় আছে, যা হঠাৎ তাদের উপর এসে পড়বে (৪৩:৬৬)? তারপর বন্ধুত্ব নিয়ে কঠিন এক বাক্য: সেদিন অন্তরঙ্গ বন্ধুরা একে অপরের শত্রু হয়ে যাবে, মুত্তাকীরা ছাড়া (৪৩:৬৭)। 'ছাড়া' কথাটার ঠিক পরেই, কোনো বিরতি না দিয়ে, আমাদের আয়াত: ইয়া ইবাদি লা খাওফুন আলাইকুমুল ইয়াওমা ওয়া লা আনতুম তাহযানূন। হে আমার বান্দারা, আজ তোমাদের কোনো ভয় নেই, তোমরা দুঃখও পাবে না। আরবিতে আটটি শব্দ। পড়লে মনে হয়, আগের আয়াতের ব্যতিক্রমটার জবাব এটাই।"
          },
          {
            "en": "At-Tabari says the sentence leaves something unsaid, which what is mentioned makes unnecessary to state, and he supplies it: close friends that Day are enemies to each other except the God-fearing, for it will be said to them, O My servants. The Muyassar opens its gloss the same way: it will be said to these God-fearing. So the people addressed are the ones excepted a verse earlier. What the call goes on to say, enter the Garden, is read at 43:70; this page stays with the call itself.",
            "bn": "তাবারী বলেন, এ কথার মধ্যে একটা অংশ উহ্য আছে। যা বলা হয়েছে তা থেকেই সেটা বোঝা যায়, তাই আলাদা করে বলার দরকার পড়েনি। তিনি অংশটা পূরণ করে দেন: সেদিন অন্তরঙ্গ বন্ধুরা একে অপরের শত্রু, মুত্তাকীরা ছাড়া, কারণ তাদের বলা হবে, হে আমার বান্দারা। মুয়াসসারও ব্যাখ্যা শুরু করে একইভাবে: এই মুত্তাকীদের বলা হবে। অর্থাৎ যাদের ডাকা হচ্ছে, তারা এক আয়াত আগে ব্যতিক্রম হিসেবে উল্লেখ করা সেই মানুষগুলোই। ডাকের পরের কথা, জান্নাতে প্রবেশ কর, তার আলোচনা ৪৩:৭০ আয়াতে। এ লেখা থাকবে ডাকটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ya That Is Dropped",
          "bn": "যে ইয়া লেখায় নেই"
        },
        "p": [
          {
            "en": "In the written text the word ends without its last letter: ya 'ibadi, closing on a short i, with no ya for my written after it. Al-Baghawi supplies the letter in his gloss, so it will be said to them, ya 'ibadi, O My servants, and at-Tabari and the Muyassar write the word in full in their paraphrases. The same short form appears in 39:10 and 39:16, while 29:56 and 39:53 write the ya out. Whatever the spelling, the call names these people by their bond to Allah before it says a word about their state.",
            "bn": "লিখিত পাঠে শব্দটার শেষ অক্ষর নেই। ইয়া ইবাদি শেষ হয়েছে শুধু যের দিয়ে, 'আমার' অর্থের ইয়া অক্ষরটা লেখা হয়নি। বাগাভী তাঁর ব্যাখ্যায় অক্ষরটা ফিরিয়ে দেন: তাদের বলা হবে, ইয়া ইবাদী, হে আমার বান্দারা। তাবারী আর মুয়াসসারও নিজেদের ব্যাখ্যায় শব্দটা পুরোটাই লেখেন। ৩৯:১০ ও ৩৯:১৬ আয়াতেও এই ছোট রূপটা আছে, অথচ ২৯:৫৬ ও ৩৯:৫৩ আয়াতে ইয়া পুরো লেখা। বানান যেমনই হোক, তাদের অবস্থা নিয়ে কিছু বলার আগেই ডাকটা তাদের পরিচয় দেয় আল্লাহর সঙ্গে সম্পর্ক দিয়ে।"
          },
          {
            "en": "Ibn Kathir's whole comment on this verse is two words: ay bashsharahum, that is, He gave them good news. His next comment, on 43:69, opens with so He said, which makes the call and its qualifier a single piece of glad tidings. At-Tabari keeps the first person running through his paraphrase too: no fear on you today of My punishment, for I have made you safe from it through My pleasure with you. The voice that says My servants is the voice whose punishment is feared and whose pleasure is the safety.",
            "bn": "এ আয়াতে ইবন কাসীরের পুরো মন্তব্য মাত্র দুই শব্দের: আই বাশশারাহুম, অর্থাৎ তিনি তাদের সুসংবাদ দিলেন। ৪৩:৬৯ আয়াতে তাঁর পরের মন্তব্য শুরু হয় 'অতঃপর তিনি বললেন' দিয়ে। তাতে ডাক আর তার পরের শর্ত মিলে একটাই সুসংবাদ হয়ে দাঁড়ায়। তাবারীর ব্যাখ্যাতেও কথাগুলো আল্লাহর নিজের মুখের, 'আমি' আর 'আমার' দিয়ে: আজ আমার শাস্তির কোনো ভয় তোমাদের নেই, কারণ তোমাদের উপর আমার সন্তুষ্টির কারণে আমি তোমাদের তা থেকে নিরাপদ করে দিয়েছি। যিনি 'আমার বান্দারা' বলছেন, ভয় তাঁরই শাস্তির, আর নিরাপত্তা তাঁরই সন্তুষ্টিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said, Called, or Proclaimed",
          "bn": "বলা হবে, না ডাকা হবে"
        },
        "p": [
          {
            "en": "Who utters the call? The commentators do not phrase it alike. At-Tabari, al-Baghawi and the Muyassar use the passive, it will be said to them, and leave the speaker unnamed. As-Sa'di names Him: Allah calls them on the Day of Resurrection with what gladdens their hearts and takes from them every harm and evil. Ibn Kathir's He gave them good news also makes Allah the subject. A report that several of them carry, taken up below, speaks instead of a caller, a munadi, who cries out over the people raised.",
            "bn": "ডাকটা দেয় কে? তাফসীরকারেরা কথাটা একভাবে বলেন না। তাবারী, বাগাভী আর মুয়াসসার বলেন শুধু 'তাদের বলা হবে', কে বলবে তা উল্লেখ করেন না। সা'দী নাম নিয়েই বলেন: কিয়ামতের দিন আল্লাহ তাদের ডাকবেন এমন কথায়, যাতে তাদের মন খুশি হয় আর সব বিপদ ও অনিষ্ট তাদের থেকে দূর হয়ে যায়। ইবন কাসীরের 'তিনি তাদের সুসংবাদ দিলেন' কথাতেও কাজটা আল্লাহর। আবার কয়েকটি তাফসীরে আসা এক বর্ণনায়, যার আলোচনা নিচে আসছে, আছে এক ঘোষকের কথা, এক মুনাদী, যে পুনরুত্থিত মানুষদের উদ্দেশে উঁচু গলায় ডাক দেয়।"
          },
          {
            "en": "The report's own wording shifts between the books. In at-Tabari's copy the caller says ya 'ibad Allah, O servants of Allah. In al-Qurtubi's copy he says ya 'ibadi, O My servants, in the verse's own first person, and al-Qurtubi places the call in al-'arasat, the open grounds where the people stand. Al-Baghawi and Ibn Kathir keep the verse's wording. These are different ways of telling who speaks, and none of the commentaries consulted sets them against each other. In every version the servants addressed are His.",
            "bn": "বর্ণনাটির শব্দও এক কিতাব থেকে আরেক কিতাবে বদলায়। তাবারীর কপিতে ঘোষক বলে, ইয়া ইবাদাল্লাহ, হে আল্লাহর বান্দারা। কুরতুবীর কপিতে সে বলে, ইয়া ইবাদী, হে আমার বান্দারা, ঠিক আয়াতের মতো আল্লাহর নিজের ভাষায়। কুরতুবী ডাকের জায়গাও বলে দেন: আল-আরাসাত, সেই খোলা প্রান্তর যেখানে মানুষ দাঁড়িয়ে থাকবে। বাগাভী আর ইবন কাসীর আয়াতের শব্দই রেখেছেন। কে বলছে, তা বলার এগুলো ভিন্ন ভিন্ন ধরন। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই একটাকে আরেকটার বিপরীতে দাঁড় করায় না। সব ভাষ্যেই যাদের ডাকা হচ্ছে, তারা তাঁরই বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Feared, What Is Mourned",
          "bn": "ভয় কিসের, দুঃখ কিসের"
        },
        "p": [
          {
            "en": "The two halves of the promise point in two directions, and the commentators give each its object. At-Tabari: no fear on you today of My punishment, for I have made you safe from it through My pleasure with you; nor will you grieve over parting from the world, for what you have come to is better for you than what you left behind of it. The Muyassar agrees with him on fear, of My punishment, but gives grief a slightly different object: over the shares of this world that passed you by.",
            "bn": "প্রতিশ্রুতির দুই অংশ দুই দিকে ইঙ্গিত করে, আর তাফসীরকারেরা প্রত্যেকটির বিষয় ঠিক করে দেন। তাবারী বলেন: আজ তোমাদের আমার শাস্তির কোনো ভয় নেই, কারণ তোমাদের উপর আমার সন্তুষ্টির কারণে আমি তোমাদের তা থেকে নিরাপদ করে দিয়েছি। আর দুনিয়া ছেড়ে আসার জন্যও তোমরা দুঃখ পাবে না, কারণ যেখানে এসে পৌঁছেছ, তা ফেলে আসা দুনিয়ার চেয়ে তোমাদের জন্য উত্তম। ভয়ের ব্যাপারে মুয়াসসার তাবারীর সঙ্গে একমত: আমার শাস্তির ভয়। কিন্তু দুঃখের বিষয়টা একটু আলাদা: দুনিয়ার যে সুখ-সুবিধা তোমাদের হাতছাড়া হয়েছে, তার জন্য দুঃখ।"
          },
          {
            "en": "As-Sa'di reads the pair by time rather than by object: no fear will reach you in the matters you are about to face, and no grief will touch you over what has passed of them. He then draws a rule from the negation itself. When what is disliked is removed from every side, what is loved and sought is established. This line names no reward; it only takes two things away. On his reading the reward is already present in the removal, and the verses that follow, 43:69 to 43:73, go on to spell it out.",
            "bn": "সা'দী জোড়াটা পড়েন বিষয় দিয়ে নয়, সময় দিয়ে। সামনে যা কিছুর মুখোমুখি হবে, তাতে কোনো ভয় তোমাদের ছুঁতে পারবে না। আর যা পেছনে ফেলে এসেছ, তার জন্য কোনো দুঃখ তোমাদের পাবে না। তারপর তিনি এই 'না' থেকেই একটা নীতি বের করেন: অপছন্দের জিনিস যখন সব দিক থেকে সরে যায়, তখন প্রিয় আর কাঙ্ক্ষিত জিনিস আপনাআপনি সাব্যস্ত হয়। আয়াতের এ অংশে কোনো পুরস্কারের নাম নেই, শুধু দুটি জিনিস সরিয়ে নেওয়া হয়েছে। তাঁর পাঠে পুরস্কার ওই সরিয়ে নেওয়ার মধ্যেই আছে, আর পরের আয়াতগুলো, ৪৩:৬৯ থেকে ৪৩:৭৩, সেটাই খুলে বলে।"
          },
          {
            "en": "The readings do not cancel each other, but they are not the same. At-Tabari speaks of leaving the world, the Muyassar of what in it was missed, as-Sa'di of the whole past and the whole future. A close pair, spoken by the angels, comes in 41:30 with its own range of views, and is read there. What all three keep is the order of our verse: fear first, as something that falls on a person, then grief, as something a person feels, and neither will touch these people on that Day.",
            "bn": "পাঠগুলো একটা আরেকটাকে বাতিল করে না, আবার হুবহু একও নয়। তাবারীর কথা দুনিয়া ছেড়ে আসা নিয়ে, মুয়াসসারের কথা দুনিয়ায় যা পাওয়া হয়নি তা নিয়ে, আর সা'দীর কথা গোটা অতীত আর গোটা ভবিষ্যৎ নিয়ে। প্রায় একই জোড়া ফেরেশতাদের মুখে এসেছে ৪১:৩০ আয়াতে, সেখানে মতামতও আলাদা, আর সেগুলোর আলোচনা সেখানেই। তিনজনই আমাদের আয়াতের ক্রমটা ধরে রাখেন। আগে ভয়, যা মানুষের উপর এসে পড়ে। তারপর দুঃখ, যা মানুষ নিজের ভেতরে অনুভব করে। সেদিন এই মানুষগুলোকে এর কোনোটাই ছোঁবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Them Twelve Times, You Twice",
          "bn": "বারোবার তারা, দুবার তোমরা"
        },
        "p": [
          {
            "en": "The promise is a phrase the Qur'an returns to often. In the third person, no fear on them, nor will they grieve, it appears in twelve verses of this app's text, from 2:38, whoever follows My guidance, to 46:13, those who said our Lord is Allah and then stood firm. Spoken to the people themselves, in the second person, it appears in two verses only: 7:49, right after a command to enter the Garden, and our verse. Of all of them, only 43:68 adds al-yawm, today.",
            "bn": "এই প্রতিশ্রুতি কুরআনে বারবার ফিরে আসে। 'তাদের কোনো ভয় নেই, তারা দুঃখও পাবে না', এভাবে 'তারা' বলে কথাটা এসেছে এই অ্যাপের পাঠে বারোটি আয়াতে। শুরু ২:৩৮ থেকে, যে আমার হিদায়াত মেনে চলবে, আর শেষ ৪৬:১৩-এ, যারা বলেছে আমাদের রব আল্লাহ, তারপর অবিচল থেকেছে। আর মানুষগুলোকে সামনে রেখে সরাসরি 'তোমরা' বলে কথাটা এসেছে মাত্র দুটি আয়াতে: ৭:৪৯, জান্নাতে প্রবেশের হুকুমের ঠিক পরে, আর আমাদের আয়াত। এদের মধ্যে কেবল ৪৩:৬৮-তেই যুক্ত হয়েছে আল-ইয়াওম, আজ।"
          },
          {
            "en": "Set side by side, the verses show a pattern of their own; none of the commentaries consulted here draws it out. In the third person the promise is a rule announced in this world about a kind of person. Here it is no longer announced about them but said to them, on the Day itself, with a word of time that fixes the moment. And 10:62 and 10:63 are built like our passage: the friends of Allah have no fear and will not grieve, those who believed and were God-fearing. Each time, the promise comes first and the description follows.",
            "bn": "আয়াতগুলো পাশাপাশি রাখলে নিজে থেকেই একটা ধরন চোখে পড়ে। যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটি কথাটা আলাদা করে বলেনি। 'তারা' বলে যেখানে প্রতিশ্রুতি, সেখানে এই দুনিয়াতেই এক ধরনের মানুষ সম্পর্কে একটা নিয়ম ঘোষণা করা হচ্ছে। আর এখানে কথাটা তাদের সম্পর্কে নয়, সরাসরি তাদেরকেই বলা হচ্ছে, সেই দিনেই, এমন এক শব্দসহ যা সময়টা বেঁধে দেয়। ১০:৬২ ও ১০:৬৩ আয়াতের গড়নও আমাদের অংশের মতো: আল্লাহর বন্ধুদের কোনো ভয় নেই, তারা দুঃখও পাবে না, যারা ঈমান এনেছে আর তাকওয়া অবলম্বন করত। দুই জায়গাতেই আগে প্রতিশ্রুতি, পরে বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "When Every Head Is Raised",
          "bn": "যখন সবাই মাথা তোলে"
        },
        "p": [
          {
            "en": "At-Tabari adds a note, introduced with it is mentioned: people will hear this call on the Day of Resurrection, and those who are not its people will hope for it until they hear those who believed in Our signs and were muslims, and then they will despair of it. He supports the note with a report through al-Mu'tamir ibn Sulayman from his father, who in at-Tabari's and al-Baghawi's copies says only this much about its source: I heard that. Al-Qurtubi gives it from Muqatil and from al-Mu'tamir, and Ibn Kathir gives it under 43:69.",
            "bn": "তাবারী 'উল্লেখ করা হয়' বলে একটা কথা যোগ করেন: কিয়ামতের দিন মানুষ এই ডাক শুনবে। যারা এর যোগ্য নয়, তারাও আশা করবে, যতক্ষণ না শোনে, যারা আমার আয়াতে ঈমান এনেছিল আর মুসলিম ছিল। তখন তারা নিরাশ হয়ে যাবে। কথাটার পক্ষে তিনি একটা বর্ণনা আনেন মু'তামির ইবন সুলাইমানের সূত্রে, তাঁর পিতা থেকে। তাবারী ও বাগাভীর কপিতে উৎস নিয়ে পিতা শুধু এটুকু বলেন: আমি শুনেছি যে। কুরতুবী বর্ণনাটা আনেন মুকাতিল ও মু'তামিরের নামে, আর ইবন কাসীর আনেন ৪৩:৬৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "The report runs like this. When people are raised, everyone among them is in terror. A caller cries out the words of our verse, and all of them hope that it is meant for them. Then 43:69 follows, and all despair of it except, in at-Tabari's copy, the Muslims, and in Ibn Kathir's, the believers. In al-Qurtubi's version the people of the gathering raise their heads at the first words, and the followers of the various religions lower them at the second, except the Muslims. Al-Baghawi's copy here breaks off mid-report.",
            "bn": "বর্ণনাটা এরকম। মানুষকে যখন ওঠানো হবে, তখন তাদের প্রত্যেকেই আতঙ্কে থাকবে। এক ঘোষক আমাদের আয়াতের কথাগুলো উঁচু গলায় বলবে, আর সবাই আশা করবে, ডাকটা তাদেরই জন্য। তারপর আসবে ৪৩:৬৯, আর সবাই নিরাশ হয়ে যাবে। ব্যতিক্রম শুধু তাবারীর কপিতে মুসলিমরা, ইবন কাসীরের কপিতে মুমিনরা। কুরতুবীর ভাষ্যে সমবেত মানুষ প্রথম কথায় মাথা তোলে, আর দ্বিতীয় কথায় বিভিন্ন ধর্মের অনুসারীরা মাথা নিচু করে, মুসলিমরা ছাড়া। বাগাভীর কপিতে বর্ণনাটা এখানে মাঝপথে থেমে গেছে।"
          },
          {
            "en": "What kind of report is it? Sulayman names no source for what he heard, and none of the books raises it to the Prophet ﷺ. It is an early narrator's account of the scene, and at-Tabari uses it to show the order of the verses: a call wide enough for everyone to hope, then a description that settles whom it is for. Al-Qurtubi adds a longer account of the call from al-Muhasibi's ar-Ri'aya, given with it has been narrated and no chain or grading; it is only mentioned here. Like the verse, the report describes that Day; it licenses no judgement on any living person or community.",
            "bn": "বর্ণনাটা কোন ধরনের? সুলাইমান কার কাছ থেকে শুনেছেন, তা বলেননি, আর কোনো কিতাবই এটাকে নবী ﷺ পর্যন্ত পৌঁছায়নি। এটা প্রথম যুগের এক বর্ণনাকারীর দেওয়া দৃশ্যের বিবরণ। তাবারী এটা আনেন আয়াতগুলোর ক্রম বোঝাতে: প্রথমে এমন ডাক যাতে সবাই আশা করতে পারে, তারপর এমন বর্ণনা যা ঠিক করে দেয় ডাকটা কাদের জন্য। কুরতুবী মুহাসিবীর আর-রিআয়া থেকে ডাকটার আরও দীর্ঘ এক বিবরণ আনেন, 'বর্ণিত আছে' বলে, কোনো সনদ বা মান উল্লেখ ছাড়াই। এখানে শুধু তার উল্লেখ রইল। আয়াতের মতো বর্ণনাটাও সেই দিনের ছবি দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায় সম্পর্কে রায় দেওয়ার কোনো অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasure Beneath the Safety",
          "bn": "নিরাপত্তার মূলে সন্তুষ্টি"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it. A narration in al-Bukhari's Sahih sits close to at-Tabari's phrase, I have made you safe from it through My pleasure with you, and is given here only as a general narration about the people of the Garden, not as an explanation tied to this verse. It also describes a later moment than ours: an address made to them after they have entered, not at the gathering where our call is heard.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। তবে সহীহ বুখারীর একটি বর্ণনা তাবারীর এই কথার খুব কাছাকাছি: তোমাদের উপর আমার সন্তুষ্টির কারণে আমি তোমাদের তা থেকে নিরাপদ করে দিয়েছি। বর্ণনাটি এখানে আনা হলো শুধু জান্নাতবাসীদের সম্পর্কে একটি সাধারণ বর্ণনা হিসেবে, এ আয়াতের ব্যাখ্যা হিসেবে নয়। এর সময়টাও আমাদের আয়াতের পরের: জান্নাতে প্রবেশের পর তাদের প্রতি সম্বোধন, যে সমাবেশে আমাদের ডাক শোনা যায়, সেখানে নয়।"
          },
          {
            "en": "Al-Bukhari, 6549: Narrated Abu Sa`id Al-Khudri: Allah's Messenger (ﷺ) said, \"Allah will say to the people of Paradise, 'O the people of Paradise!' They will say, 'Labbaik, O our Lord, and Sa`daik!' Allah will say, 'Are you pleased?\" They will say, 'Why should we not be pleased since You have given us what You have not given to anyone of Your creation?' Allah will say, 'I will give you something better than that.' They will reply, 'O our Lord! And what is better than that?' Allah will say, 'I will bestow My pleasure and contentment upon you so that I will never be angry with you after for-ever.' \"",
            "bn": "বুখারী (৬৫৪৯) বর্ণনা করেছেন আবু সাঈদ খুদরী (রাঃ) থেকে, আল্লাহর রাসূল ﷺ বলেছেন: \"আল্লাহ জান্নাতবাসীদের বলবেন, হে জান্নাতবাসীরা! তারা বলবে, আমরা হাজির, হে আমাদের রব, আমরা আপনার সেবায় উপস্থিত। তিনি বলবেন, তোমরা কি সন্তুষ্ট? তারা বলবে, আমরা কেন সন্তুষ্ট হব না, অথচ আপনি আমাদের এমন কিছু দিয়েছেন যা আপনার সৃষ্টির আর কাউকে দেননি! তিনি বলবেন, আমি তোমাদের এর চেয়েও উত্তম কিছু দেব। তারা বলবে, হে রব, এর চেয়ে উত্তম আর কী হতে পারে? তিনি বলবেন, আমি তোমাদের উপর আমার সন্তুষ্টি নাযিল করছি, এরপর আর কখনো তোমাদের উপর অসন্তুষ্ট হব না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "It stands in al-Bukhari's Sahih, and he gives it no further grading. Read beside at-Tabari's gloss, it gives a picture of the safety he names: a pleasure after which, in the narration's words, there is no anger ever. It is not a hadith about our verse and adds no rule to it. What it lets a reader hear, from a sound source, is the same kind of address, Allah speaking directly to His people, and the same kind of security, a safety that nothing afterwards can take back.",
            "bn": "বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, আর তিনি এর আলাদা কোনো মান উল্লেখ করেননি। তাবারীর ব্যাখ্যার পাশে রাখলে তিনি যে নিরাপত্তার কথা বলেন, তার একটা ছবি পাওয়া যায়: এমন সন্তুষ্টি, যার পর বর্ণনার ভাষায় আর কখনো অসন্তোষ নেই। এটা আমাদের আয়াত সম্পর্কে কোনো হাদীস নয়, আর আয়াতের সঙ্গে কোনো বিধানও যোগ করে না। পাঠক এতে নির্ভরযোগ্য সূত্রে শুনতে পান একই ধরনের সম্বোধন, আল্লাহ সরাসরি তাঁর বান্দাদের সঙ্গে কথা বলছেন। আর পান একই ধরনের নিরাপত্তা, যা পরে আর কিছুই কেড়ে নিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weights I Carry Today",
          "bn": "আজ যে বোঝা বয়ে বেড়াই"
        },
        "p": [
          {
            "en": "The call is made on that Day, but it is heard now, in the Book, by people who still carry both weights. Fear of what is coming and grief for what is gone fill much of an ordinary life, and the verse does not promise that they will vanish here. It promises their end there, to a described people. At-Tabari's gloss even gives the reason grief ends: what they come to is better than what they left. A heart whose every grief is for the world it is leaving has the most to unlearn.",
            "bn": "ডাকটা দেওয়া হবে সেই দিন, কিন্তু কুরআনে তা শোনা যাচ্ছে এখনই, এমন মানুষদের কানে যারা এখনো দুটো বোঝাই বয়ে বেড়ায়। সামনে কী আসছে তার ভয়, আর যা চলে গেছে তার দুঃখ, সাধারণ জীবনের অনেকখানি জুড়ে থাকে এ দুটোই। আয়াত বলে না যে এখানেই এরা মিলিয়ে যাবে। প্রতিশ্রুতিটা সেখানকার, আর নির্দিষ্ট গুণের মানুষদের জন্য। দুঃখ কেন শেষ হবে, তাবারীর ব্যাখ্যায় তার কারণও আছে: যেখানে তারা পৌঁছেছে, তা ফেলে আসা জায়গার চেয়ে উত্তম। যে হৃদয়ের সব দুঃখ শুধু ছেড়ে যাওয়া দুনিয়াকে ঘিরে, তাকেই সবচেয়ে বেশি নতুন করে শিখতে হবে।"
          },
          {
            "en": "So the practical question is not whether I will hear the words O My servants. The report suggests that everyone may hope at them. The question is whether 43:69 will describe me: belief in His signs, and a life that submits to Him. The verse names no individual and offers no list on which to place a neighbour, a rival or a community. It offers a description to hold up to my own life while there is still time to grow into it, and a promise worth that effort.",
            "bn": "তাই আসল প্রশ্ন এটা নয় যে 'হে আমার বান্দারা' ডাকটা আমি শুনব কি না। বর্ণনাটা বলে, সে কথায় সবাই আশা করতে পারে। প্রশ্ন হলো ৪৩:৬৯ আয়াতের বর্ণনা আমার সঙ্গে মিলবে কি না: তাঁর আয়াতে ঈমান, আর তাঁর কাছে আত্মসমর্পিত একটা জীবন। আয়াত কারও নাম নেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো সম্প্রদায়কে বসিয়ে দেওয়ার মতো কোনো তালিকাও দেয় না। দেয় একটা বর্ণনা, যা নিজের জীবনের সামনে ধরে দেখা যায়, যতক্ষণ সেভাবে গড়ে ওঠার সময় আছে। আর দেয় এমন এক প্রতিশ্রুতি, যার জন্য সে চেষ্টা সার্থক।"
          }
        ]
      }
    ]
  },
  "43:70": {
    "sections": [
      {
        "h": {
          "en": "After the Friendships Break",
          "bn": "বন্ধুত্ব ভাঙার পরে"
        },
        "p": [
          {
            "en": "Three verses earlier the passage sets a hard scene: close friends, on that Day, will be enemies to each other, except the God-fearing (43:67). Ibn Kathir explains that every friendship held for something other than Allah turns to enmity then, while friendship for His sake lasts. Then comes the call in 43:68 and 43:69: O My servants, no fear on you today, nor will you grieve, you who believed in Our signs and were muslims. Our verse, 43:70, is what that call goes on to say.",
            "bn": "তিন আয়াত আগে এক কঠিন দৃশ্য: ঘনিষ্ঠ বন্ধুরা সেদিন একে অপরের শত্রু হয়ে যাবে, কেবল মুত্তাকীরা ছাড়া (৪৩:৬৭)। ইবন কাসীরের ব্যাখ্যায়, আল্লাহ ছাড়া অন্য কিছুর জন্য গড়া প্রতিটি বন্ধুত্ব তখন শত্রুতায় বদলে যাবে। আল্লাহর জন্য যে বন্ধুত্ব, কেবল সেটাই টিকে থাকবে। এরপর ৪৩:৬৮ ও ৪৩:৬৯ আয়াতে ডাক আসে: হে আমার বান্দারা, আজ তোমাদের কোনো ভয় নেই, তোমরা দুঃখও পাবে না, তোমরা যারা আমার আয়াতে ঈমান এনেছিলে আর মুসলিম ছিলে। আলোচ্য আয়াত ৪৩:৭০ সেই ডাকেরই পরের কথা।"
          },
          {
            "en": "Who are the people being called? The Muyassar, explaining 43:69 and 43:70 together, says they believed in the signs, acted on what their messengers brought, and yielded to the Lord of the worlds with their hearts and their limbs. Ibn Kathir puts it as hearts that believed and a submission, inward and outward, to the laws of Allah. The verse before us does not open a new list of people. It speaks to exactly these, and its first word to them is a command to walk in.",
            "bn": "কাদের ডাকা হচ্ছে? মুয়াসসার ৪৩:৬৯ আর ৪৩:৭০ একসঙ্গে ব্যাখ্যা করে বলে: তারা আয়াতে ঈমান এনেছিল, রাসূলেরা যা নিয়ে এসেছিলেন সে অনুযায়ী আমল করেছিল, আর অন্তর ও অঙ্গপ্রত্যঙ্গ দিয়ে জগতসমূহের রবের অনুগত ছিল। ইবন কাসীরের ভাষায়, তাদের অন্তর ঈমান এনেছিল, আর ভেতরে-বাইরে তারা আল্লাহর বিধানের কাছে মাথা নত করেছিল। সামনের আয়াতটি নতুন কোনো দলের কথা বলছে না। কথা বলছে ঠিক এদেরই সঙ্গে। আর তাদের প্রতি প্রথম শব্দটি হলো ভেতরে প্রবেশের আদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Enter, Spoken to Whom",
          "bn": "প্রবেশ করো: কাকে বলা"
        },
        "p": [
          {
            "en": "Udkhulu al-jannata: enter the Garden. Ibn Kathir, the Muyassar and al-Qurtubi all supply the words it will be said to them, so the command is reported speech. Al-Qurtubi offers a second way to join it: O My servants who believed, enter the Garden, so that 43:68 to 43:70 read as one address with nothing missing between them. At-Tabari names the addressees outright in his paraphrase: enter the Garden, you, O believers. As-Sa'di adds one phrase to the word Garden itself: the abode of permanent settling.",
            "bn": "উদখুলুল জান্নাহ: জান্নাতে প্রবেশ করো। ইবন কাসীর, মুয়াসসার ও কুরতুবী তিনজনই আগে একটি কথা জুড়ে দেন: তাদেরকে বলা হবে। অর্থাৎ আদেশটি কারও মুখের বাণী, যা উদ্ধৃত হচ্ছে। কুরতুবী আরেকভাবে জোড়ার কথাও বলেন: হে আমার বান্দারা, যারা ঈমান এনেছিলে, জান্নাতে প্রবেশ করো। তাহলে ৪৩:৬৮ থেকে ৪৩:৭০ পুরোটাই এক টানা সম্বোধন, মাঝখানে কিছু উহ্য নেই। তাবারী তাঁর ব্যাখ্যায় সম্বোধিতদের নাম সরাসরি বলে দেন: হে মুমিনরা, তোমরা জান্নাতে প্রবেশ করো। সা'দী জান্নাত শব্দের সঙ্গে একটি পরিচয় যোগ করেন: স্থায়ী বসবাসের ঘর।"
          },
          {
            "en": "The verse is five words in Arabic, and the last word, tuhbarun, is not a second command. At-Tabari folds it into the manner of their entering: enter, envied for the honour Allah has given you, glad at what your Lord has granted you today. So the welcome does not wait for the gifts to be listed. The verses after it go on to describe what is served, but the first thing said of these people at the threshold is how they feel as they cross it.",
            "bn": "আরবিতে আয়াতটি মাত্র পাঁচ শব্দের। শেষ শব্দ তুহবারূন দ্বিতীয় কোনো আদেশ নয়। তাবারী একে প্রবেশের অবস্থার বর্ণনা হিসেবে পড়েন: প্রবেশ করো এমন অবস্থায় যে আল্লাহর দেওয়া সম্মানের জন্য সবাই তোমাদের ঈর্ষা করে, আর আজ তোমাদের রব যা দিয়েছেন তাতে তোমরা খুশি। অর্থাৎ নিয়ামতের তালিকা শেষ হওয়া পর্যন্ত অভ্যর্থনা অপেক্ষা করে না। পরের আয়াতগুলোতে কী পরিবেশন করা হবে তার বর্ণনা আসে। কিন্তু দরজায় দাঁড়ানো এই মানুষদের সম্পর্কে প্রথম কথা হলো, পার হওয়ার মুহূর্তে তাদের মনের অবস্থা কেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Azwaj: Spouses or Counterparts",
          "bn": "আযওয়াজ: জীবনসঙ্গী, নাকি সমগোত্রীয়"
        },
        "p": [
          {
            "en": "Antum wa azwajukum: you and your azwaj. The plural of zawj names one of a pair, and the commentators part ways on which pairing is meant here. Al-Qurtubi lists three readings. First, your wives who were Muslim in the world. Then, introduced with it is said: your counterparts among the believers. Then, again with it is said: your wives from among the hur al-'in. He does not weigh the three against one another on this verse; he sets them down in that order and moves on.",
            "bn": "আনতুম ওয়া আযওয়াজুকুম: তোমরা আর তোমাদের আযওয়াজ। যাওজ মানে জোড়ার একজন, আর আযওয়াজ তার বহুবচন। এখানে কোন জোড়া বোঝানো হয়েছে, তা নিয়ে তাফসীরকারদের পথ আলাদা। কুরতুবী তিনটি ব্যাখ্যা উল্লেখ করেন। প্রথমটি: দুনিয়াতে তোমাদের যে স্ত্রীরা মুসলিম ছিল। তারপর 'বলা হয়' কথাটি দিয়ে দ্বিতীয়টি আনেন: মুমিনদের মধ্য থেকে তোমাদের সাথিরা। একইভাবে তৃতীয়টি: হূরুল ঈন থেকে তোমাদের স্ত্রীরা। এ আয়াতে তিনি তিনটির মধ্যে তুলনা করে কোনোটিকে এগিয়ে রাখেন না। ওই ক্রমে লিখে রেখে সামনে এগিয়ে যান।"
          },
          {
            "en": "Others take a single line. Ibn Kathir glosses azwajukum as nuzara'ukum, your counterparts, your likes; the abridged English renders the word as wives and then explains it the same way. The Muyassar reads qurana'ukum al-mu'minun, your believing companions. As-Sa'di widens it: whoever was upon deeds like yours, everyone joined to you, a wife, a child, a companion and others. At-Tabari and al-Baghawi leave the word unglossed. The two renderings printed with this verse show the same split: the English has your kinds, the Bengali your wives.",
            "bn": "অন্যরা একটি পথ ধরেন। ইবন কাসীর আযওয়াজুকুমের অর্থ করেন নুযারাউকুম, অর্থাৎ তোমাদের সমগোত্রীয়, তোমাদের মতো যারা। সংক্ষিপ্ত ইংরেজি সংস্করণ শব্দটির অনুবাদ করে স্ত্রীরা, তারপর একই ব্যাখ্যা দেয়। মুয়াসসার পড়ে কুরানাউকুমুল মুমিনূন, তোমাদের মুমিন সঙ্গীরা। সা'দী অর্থটা আরও প্রশস্ত করেন: যারা তোমাদের মতো আমলের উপর ছিল, তোমাদের সঙ্গে যুক্ত প্রত্যেকে, স্ত্রী, সন্তান, বন্ধু ও অন্যরা। তাবারী ও বাগাভী শব্দটির আলাদা ব্যাখ্যা দেন না। আয়াতের সঙ্গে ছাপা দুই অনুবাদেও একই ভাগ দেখা যায়: ইংরেজিতে your kinds, আর বাংলায় তোমাদের স্ত্রীরা।"
          },
          {
            "en": "This is a real disagreement, and this page leaves it as one. What can be said is only what the texts say. Al-Qurtubi's first reading has the wives who were Muslim entering with those addressed, and as-Sa'di names the wife among those joined to a believer; neither says anything further here about her rank or her portion. The counterpart reading makes no claim about marriage at all. Where a reading speaks of people from this world, it keeps a condition: Muslim, believing, or upon deeds like yours.",
            "bn": "মতভেদটি সত্যিকারের, আর এই লেখা সেটাকে মতভেদ হিসেবেই রেখে দিচ্ছে। বলা যায় কেবল ততটুকু, যতটুকু পাঠে আছে। কুরতুবীর প্রথম ব্যাখ্যায়, দুনিয়াতে যে স্ত্রীরা মুসলিম ছিল, তারা সম্বোধিতদের সঙ্গে প্রবেশ করবে। সা'দী মুমিনের সঙ্গে যুক্তদের মধ্যে স্ত্রীর নাম নেন। তার মর্যাদা বা অংশ নিয়ে এখানে দুজনের কেউই আর কিছু বলেন না। সমগোত্রীয় অর্থের ব্যাখ্যা বিয়ে নিয়ে কোনো দাবিই করে না। দুনিয়ার মানুষের কথা যে ব্যাখ্যাতেই আসে, সেখানে একটি শর্ত থাকে: মুসলিম হওয়া, মুমিন হওয়া, কিংবা তোমাদের মতো আমলের উপর থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured in Rank, Glad at Heart",
          "bn": "মর্যাদায় সম্মানিত, অন্তরে খুশি"
        },
        "p": [
          {
            "en": "Tuhbarun is a passive verb: something is done to them. What is done? Al-Qurtubi gathers six early answers and gives four of them a seat: rank, heart, body or eye. Ibn 'Abbas: you are honoured, and honour is in rank. Al-Hasan: you rejoice, and rejoicing is in the heart. Qatadah: you enjoy bliss, and bliss is in the body. Mujahid: you are gladdened, and gladness is in the eye. Ibn Abi Najih: you marvel, meaning you take in something rare and delightful. Yahya ibn Abi Kathir: it is the pleasure of listening.",
            "bn": "তুহবারূন কর্মবাচ্য ক্রিয়া, অর্থাৎ তাদের প্রতি কিছু করা হচ্ছে। কী করা হচ্ছে? কুরতুবী পূর্বসূরিদের ছয়টি উত্তর একত্র করেন, আর চারটিকে একেকটি জায়গার সঙ্গে মিলিয়ে দেন: মর্যাদা, অন্তর, দেহ বা চোখ। ইবন আব্বাস: তোমাদের সম্মানিত করা হবে, আর সম্মান থাকে মর্যাদায়। হাসান: তোমরা আনন্দিত হবে, আর আনন্দ থাকে অন্তরে। কাতাদা: তোমরা নিয়ামত ভোগ করবে, আর নিয়ামত ভোগ হয় দেহে। মুজাহিদ: তোমাদের খুশি করা হবে, আর খুশি দেখা যায় চোখে। ইবন আবী নাজীহ: তোমরা মুগ্ধ হবে, মানে বিরল ও মনোহর কিছু উপলব্ধি করবে। ইয়াহইয়া ইবন আবী কাসীর: এ হলো শোনার স্বাদ।"
          },
          {
            "en": "At-Tabari notes that the scholars of interpretation differed over tuhbarun, says he settled the matter earlier, and adds reports not given there. Qatadah, by two chains, says you enjoy bliss. As-Suddi says you are honoured. Ibn Zayd says you enjoy bliss. The attributions do not always line up between books: al-Qurtubi gives Mujahid as you are gladdened, while at-Tabari, at 30:15, has Mujahid saying you enjoy bliss. Both are reported here as each book gives them, without choosing between them.",
            "bn": "তাবারী জানান, তুহবারূন নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। সঠিক মত কোনটি, তা তিনি আগেই বলেছেন, তবে সেখানে যেসব বর্ণনা আসেনি সেগুলো এখানে যোগ করেন। কাতাদা দুটি সনদে বলেন: তোমরা নিয়ামত ভোগ করবে। সুদ্দী বলেন: তোমাদের সম্মানিত করা হবে। ইবন যায়দ বলেন: তোমরা নিয়ামত ভোগ করবে। এক কিতাবের সঙ্গে আরেক কিতাবের বর্ণনা সবসময় মেলে না। কুরতুবী মুজাহিদের মত দেন খুশি করা হবে, অথচ তাবারী ৩০:১৫ আয়াতে মুজাহিদের মত আনেন নিয়ামত ভোগ করা। দুটোই এখানে যার যার কিতাবের ভাষায় রাখা হলো, কোনোটিকে বেছে না নিয়ে।"
          },
          {
            "en": "The later commentators pair the meanings rather than pick one. Ibn Kathir: you enjoy bliss and you are made happy; the abridged English has in delight and joy. The Muyassar: you are given bliss and gladness. Al-Baghawi: you are gladdened and given bliss. As-Sa'di: you enjoy bliss and you are honoured, and there comes to you from your Lord's bounty such good things, gladness, joys and delights as tongues cannot put into words.",
            "bn": "পরবর্তী তাফসীরকারেরা একটি অর্থ বেছে না নিয়ে দুটি অর্থ পাশাপাশি রাখেন। ইবন কাসীর: তোমরা নিয়ামত ভোগ করবে, তোমাদের সুখী করা হবে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে আনন্দ ও উল্লাসের কথা। মুয়াসসার: তোমাদের নিয়ামত দেওয়া হবে, খুশি করা হবে। বাগাভী: তোমাদের খুশি করা হবে, নিয়ামত দেওয়া হবে। সা'দী বলেন: তোমরা নিয়ামত ভোগ করবে, সম্মানিত হবে। তোমাদের রবের অনুগ্রহ থেকে তোমাদের কাছে আসবে এত কল্যাণ, খুশি, আনন্দ আর স্বাদ, যা বর্ণনা করার ভাষা কারও মুখে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meadow in Surat ar-Rum",
          "bn": "সূরা রূমের সেই বাগান"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Qurtubi both say the word was already explained in Surat ar-Rum, and at-Tabari says only that he treated it earlier; his treatment stands there too. That is 30:15: as for those who believed and did righteous deeds, they will be in a meadow, yuhbarun. In this app's root index the passive verb from h-b-r occurs only in these two verses. There at-Tabari gives his own reading: in gardens of fragrant plants and flowers they are gladdened, they take pleasure in listening and in a good, easy life.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই বলেন, শব্দটির ব্যাখ্যা সূরা রূমে আগেই হয়ে গেছে। তাবারী শুধু বলেন, আগে এ নিয়ে আলোচনা করেছেন। তাঁর সেই আলোচনাও সেখানেই। আয়াতটি ৩০:১৫: যারা ঈমান এনেছে ও সৎকাজ করেছে, তারা থাকবে এক বাগানে, ইউহবারূন। এই অ্যাপের ধাতু-সূচিতে হ-ব-র ধাতুর কর্মবাচ্য ক্রিয়া কেবল এই দুই আয়াতেই আছে। সেখানে তাবারী নিজের ব্যাখ্যা দেন: সুগন্ধি গাছ আর ফুলে ভরা বাগানে তাদের খুশি করা হবে। তারা শোনার স্বাদ পাবে, আর পাবে নির্ঝঞ্ঝাট সুন্দর জীবন।"
          },
          {
            "en": "At-Tabari adds that al-hibrah, among the Arabs, means gladness and the state of being envied for one's good, and cites a verse of al-'Ajjaj. He then lists Ibn 'Abbas for being honoured, Mujahid and Qatadah for bliss, and Yahya ibn Abi Kathir, by several chains, for pleasure and listening in the Garden. His verdict closes the list: all these words, from those he named, come back to the meaning he gave. So at-Tabari keeps listening inside his reading rather than setting it aside.",
            "bn": "তাবারী যোগ করেন, আরবদের কাছে আল-হিবরাহ মানে খুশি, আর এমন অবস্থা যে নিজের সৌভাগ্যের জন্য অন্যরা ঈর্ষা করে। প্রমাণ হিসেবে তিনি কবি আজ্জাজের একটি পঙক্তি আনেন। তারপর তালিকা দেন: ইবন আব্বাস সম্মানের পক্ষে, মুজাহিদ ও কাতাদা নিয়ামত ভোগের পক্ষে, আর ইয়াহইয়া ইবন আবী কাসীর কয়েকটি সনদে জান্নাতে স্বাদ ও শোনার পক্ষে। তালিকা শেষে তাঁর রায়: যাদের নাম নেওয়া হলো, তাদের সবার শব্দ ফিরে আসে তাঁর বলা অর্থেই। অর্থাৎ শোনার বিষয়টি তাবারী বাদ দেন না, নিজের ব্যাখ্যার ভেতরেই রাখেন।"
          },
          {
            "en": "Al-Qurtubi, on 30:15, sets out the word's roots. Al-Mawardi: al-hibrah among the Arabs is gladness and joy. Al-Jawhari: al-hibr is al-hubur, gladness. Al-Kisa'i, through an-Nahhas: habartuhu, I honoured him and gave him bliss. 'Ali ibn Sulayman, also through an-Nahhas, derives it from a trace or mark, so that yuhbarun means the trace of bliss shows upon them. Another view takes it from tahbir, making beautiful. Al-Qurtubi's verdict: all of this is bliss, gladness and honour, and the sayings do not contradict one another.",
            "bn": "৩০:১৫ আয়াতে কুরতুবী শব্দটির মূল খুলে দেখান। মাওয়ারদী: আরবদের কাছে আল-হিবরাহ মানে খুশি ও আনন্দ। জাওহারী: আল-হিবর আর আল-হুবূর একই, অর্থাৎ খুশি। কিসাঈ, নাহহাসের সূত্রে: হাবারতুহু, আমি তাকে সম্মান দিয়েছি, নিয়ামত দিয়েছি। আলী ইবন সুলায়মান, তিনিও নাহহাসের সূত্রে, একে চিহ্ন বা দাগ অর্থের শব্দ থেকে আনেন। তাহলে ইউহবারূন মানে তাদের গায়ে নিয়ামতের ছাপ ফুটে উঠবে। আরেক মতে মূল হলো তাহবীর, অর্থাৎ সুন্দর করে তোলা। কুরতুবীর সিদ্ধান্ত: এসবই নিয়ামত, খুশি আর সম্মান, কথাগুলোর মধ্যে কোনো বিরোধ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Words Can Carry",
          "bn": "ভাষায় যা ধরে না"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for 43:70 attaches a hadith to this verse. Al-Qurtubi, however, closing his discussion of yuhbarun at 30:15, sets beside it 32:17 and a saying of the Prophet ﷺ: in it is what no eye has seen, no ear has heard, and has never occurred to a human heart. The full report is in Sahih al-Bukhari 3244. It is a general narration about the Garden, not one tied to this verse, and is given here only because al-Qurtubi brings it to this word.",
            "bn": "৪৩:৭০ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। তবে কুরতুবী ৩০:১৫ আয়াতে ইউহবারূনের আলোচনা শেষ করার সময় এর পাশে রাখেন ৩২:১৭ আয়াত, আর নবী ﷺ-এর একটি বাণী: সেখানে আছে যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কখনো কল্পনাতেও আসেনি। পূর্ণ বর্ণনাটি আছে সহীহ বুখারীর ৩২৪৪ নম্বরে। এটি জান্নাত সম্পর্কে একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে বাঁধা নয়। এখানে আনা হলো কেবল এ কারণে যে কুরতুবী এ শব্দের আলোচনায় এটি এনেছেন।"
          },
          {
            "en": "In al-Bukhari's wording, from Abu Hurayrah (RA): Allah's Messenger ﷺ said, Allah said, I have prepared for My pious slaves things which have never been seen by an eye, or heard by an ear, or imagined by a human being. If you wish, you can recite this verse from the Holy Qur'an: No soul knows what is kept hidden for them, of joy as a reward for what they used to do (32:17). It stands in al-Bukhari's Sahih, and he gives it no further grading.",
            "bn": "বুখারীর ভাষায়, আবু হুরায়রা (রাঃ) থেকে বর্ণিত: আল্লাহর রাসূল ﷺ বলেছেন, আল্লাহ বলেন, আমি আমার নেক বান্দাদের জন্য এমন জিনিস প্রস্তুত করে রেখেছি, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কল্পনাতেও আসেনি। তোমরা চাইলে পড়ো: কোনো প্রাণ জানে না, তাদের কাজের পুরস্কার হিসেবে তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে (৩২:১৭)। হাদিসটি বুখারীর সহীহ গ্রন্থে আছে, তিনি আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Set beside our verse, the narration helps a reader see why the commentators keep reaching for several words at once and never settle on one. As-Sa'di ends his own gloss of tuhbarun by saying the delights are beyond what tongues can describe. Honour, gladness, bliss and listening may each be true of the word, as al-Qurtubi concludes, and together they still fall short of what is promised.",
            "bn": "এ আয়াতের পাশে রাখলে বর্ণনাটি পাঠককে বুঝতে সাহায্য করে, তাফসীরকারেরা কেন একসঙ্গে কয়েকটি শব্দ খোঁজেন আর কোনো একটিতে থেমে যান না। সা'দী নিজেও তুহবারূনের ব্যাখ্যা শেষ করেন এই বলে যে সেই স্বাদ বর্ণনা করার ভাষা কারও মুখে নেই। কুরতুবীর সিদ্ধান্ত অনুযায়ী সম্মান, খুশি, নিয়ামত, শোনার স্বাদ, প্রতিটিই শব্দটির সত্য অর্থ হতে পারে। তবু সবগুলো মিলেও প্রতিশ্রুত জিনিসের কাছে পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Roll-Call",
          "bn": "বর্ণনা, নামের তালিকা নয়"
        },
        "p": [
          {
            "en": "The verse names no individual. It describes: those who believed in Our signs and were muslims, and their azwaj, however that word is read. It gives no one licence to declare that a particular living person, family or community is among those who will enter, or to declare that anyone is shut out. Nor does it license a judgement on anyone's spouse or friend. What it offers the reader is a measure to hold up to their own life, not a list on which to place other people.",
            "bn": "আয়াতে কোনো ব্যক্তির নাম নেই। আছে একটি বর্ণনা: যারা আমার আয়াতে ঈমান এনেছিল ও মুসলিম ছিল, আর তাদের আযওয়াজ, শব্দটি যে অর্থেই পড়া হোক। কোনো জীবিত মানুষ, পরিবার বা সম্প্রদায় প্রবেশকারীদের দলে আছে, এমন ঘোষণা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। কেউ বাদ পড়েছে, এমন ঘোষণারও অনুমতি দেয় না। কারও জীবনসঙ্গী বা বন্ধু সম্পর্কে রায় দেওয়ারও নয়। পাঠকের হাতে আয়াতটি তুলে দেয় একটি মাপকাঠি, নিজের জীবনের সামনে ধরার জন্য। অন্যদের নাম বসানোর তালিকা নয়।"
          },
          {
            "en": "The order of the passage teaches the same restraint. The call O My servants comes first, and only then the qualifier, you who believed and were muslims. Entry is announced on that Day, by the One who calls, not by the people who hear. The verses that follow describe what is served inside and name the Garden as an inheritance; those belong to their own reading. Here the passage pauses at the threshold, on the people who go in together and the gladness they carry.",
            "bn": "অংশটির বিন্যাসও একই সংযম শেখায়। আগে আসে ডাক, হে আমার বান্দারা। তারপর আসে শর্ত, তোমরা যারা ঈমান এনেছিলে ও মুসলিম ছিলে। প্রবেশের ঘোষণা আসবে সেদিন, যিনি ডাকছেন তাঁর পক্ষ থেকে, যারা শুনছে তাদের পক্ষ থেকে নয়। পরের আয়াতগুলো ভেতরে কী পরিবেশন করা হবে তা বলে, আর জান্নাতকে উত্তরাধিকার বলে ঘোষণা করে। সেগুলো নিজ নিজ আলোচনার বিষয়। এখানে অংশটি থামে দরজার মুখে, একসঙ্গে প্রবেশকারী মানুষদের উপর আর তাদের মনের খুশির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing Who Walks Beside Me",
          "bn": "পাশে কাকে নিয়ে হাঁটব"
        },
        "p": [
          {
            "en": "Read with 43:67, the verse makes a quiet contrast. Friends who were friends for anything but Allah will turn on one another; here a group goes in together. Ma'arif al-Qur'an, on that passage, draws the lesson that the best friendship, for this world and the next, is the one held for the sake of Allah, and explains it as loving someone because they truly follow His religion. It includes in that love teachers of the religion, guides, scholars, the devoted, and all Muslims.",
            "bn": "৪৩:৬৭ আয়াতের সঙ্গে মিলিয়ে পড়লে একটি নীরব বৈপরীত্য চোখে পড়ে। আল্লাহ ছাড়া অন্য কিছুর জন্য যারা বন্ধু ছিল, তারা একে অপরের বিরুদ্ধে দাঁড়াবে। আর এখানে একদল মানুষ একসঙ্গে প্রবেশ করছে। মাআরিফুল কুরআন সেই অংশের আলোচনায় শিক্ষা টানে: দুনিয়া ও আখিরাত দুই জায়গাতেই সবচেয়ে ভালো বন্ধুত্ব হলো আল্লাহর জন্য বন্ধুত্ব। এর ব্যাখ্যা দেয় এভাবে: কাউকে ভালোবাসা এজন্য যে সে আল্লাহর দ্বীনের খাঁটি অনুসারী। এই ভালোবাসার মধ্যে সে রাখে দ্বীনের শিক্ষক, পথপ্রদর্শক, আলিম, আল্লাহর একনিষ্ঠ বান্দা, আর সব মুসলিমকে।"
          },
          {
            "en": "Whichever reading of azwaj a reader follows, the question it leaves is practical. If the word means my spouse, then the home is a place to help each other toward that door. If it means my counterparts, then the company I keep now is already sorting itself into the kind that will last and the kind that will not. In either case, the people beside me in belief and submission are part of my road, and the welcome at its end begins with joy.",
            "bn": "আযওয়াজের যে ব্যাখ্যাই অনুসরণ করা হোক, প্রশ্নটা খুব বাস্তব। শব্দটির অর্থ যদি জীবনসঙ্গী হয়, তাহলে ঘর হলো সেই দরজার দিকে একে অপরকে এগিয়ে দেওয়ার জায়গা। আর অর্থ যদি সমগোত্রীয় সাথি হয়, তাহলে এখন যাদের সঙ্গে চলি, তারা ইতিমধ্যেই দুই ভাগে ভাগ হয়ে যাচ্ছে: যে সম্পর্ক টিকবে, আর যা টিকবে না। দুই অবস্থাতেই ঈমান ও আনুগত্যে যারা আমার পাশে আছে, তারা আমার পথেরই অংশ। আর সেই পথের শেষে যে অভ্যর্থনা, তার শুরুই আনন্দ দিয়ে।"
          }
        ]
      }
    ]
  },
  "43:73": {
    "sections": [
      {
        "h": {
          "en": "Where the Welcome Comes to Rest",
          "bn": "অভ্যর্থনা যেখানে এসে থামে"
        },
        "p": [
          {
            "en": "The call began at 43:68 with O My servants, no fear on you this Day, and at 43:70 those who believed were told to enter the Garden. Then 43:71 describes plates of gold and cups passed round among them, whatever souls desire and eyes delight in, and an abiding without end. At 43:72 comes the reminder that this is the Garden they were made to inherit for what they used to do. Then six Arabic words close the welcome: lakum fiha fakihatun kathiratun minha ta'kulun.",
            "bn": "ডাকটা শুরু হয়েছিল ৪৩:৬৮ আয়াতে: হে আমার বান্দারা, আজ তোমাদের কোনো ভয় নেই। ৪৩:৭০ আয়াতে ঈমানদারদের বলা হলো জান্নাতে প্রবেশ করতে। ৪৩:৭১ আয়াতে তাদের মাঝে ঘুরিয়ে পরিবেশন করা হয় সোনার থালা আর পানপাত্র, সেখানে আছে মন যা চায় আর চোখ যাতে জুড়ায়, আর আছে চিরকাল থাকা। ৪৩:৭২ আয়াত মনে করিয়ে দেয়, এই সেই জান্নাত, আমলের বিনিময়ে যার উত্তরাধিকারী তাদের করা হয়েছে। এরপর আরবির ছয়টি শব্দে অভ্যর্থনা শেষ হয়: লাকুম ফীহা ফাকিহাতুন কাসীরাতুন মিনহা তা'কুলূন।"
          },
          {
            "en": "In English: for you therein is much fruit, from which you will eat. Ibn Kathir's abridged English explains the plates and cups of 43:71 as fine vessels of gold holding food and drink, so by the time fruit is named, food and drink have already been set out. As-Sa'di marks what follows: having mentioned the bliss of the Garden, he says, the passage follows it with the punishment of Hell. That turn comes at 43:74, which describes the criminals of that Day and names no living person or community.",
            "bn": "অর্থাৎ: সেখানে তোমাদের জন্য আছে প্রচুর ফল, তা থেকে তোমরা খাবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৪৩:৭১ আয়াতের থালা আর পানপাত্রকে বলে সোনার সুন্দর পাত্র, যাতে থাকে খাবার ও পানীয়। তাহলে ফলের নাম আসার আগেই খাবার আর পানীয় পরিবেশন হয়ে গেছে। পরে কী আসছে, সা'দী তা দেখিয়ে দেন। জান্নাতের নিয়ামতের কথা বলার পর, তাঁর ভাষায়, আয়াতগুলো জাহান্নামের শাস্তির কথা টেনে আনে। সেই মোড় ঘোরে ৪৩:৭৪ আয়াতে। সেখানে সেদিনের অপরাধীদের বর্ণনা আছে, কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lakum: Said to Their Faces",
          "bn": "লাকুম: সরাসরি তাদের বলা"
        },
        "p": [
          {
            "en": "The verse opens with lakum, for you. The voice of the welcome has not changed since 43:68. It has spoken to its hearers throughout: no fear on you, enter, you will abide, you were made to inherit, and now, for you. At-Tabari and the Muyassar both restate fiha as fi al-jannah, in the Garden, so the place is the Garden of 43:72, the one inherited. The Arabic sets lakum fiha, for you therein, at the head of the verse, before the fruit itself is named.",
            "bn": "আয়াতের শুরু লাকুম দিয়ে, তোমাদের জন্য। ৪৩:৬৮ থেকে অভ্যর্থনার সুর একই রয়ে গেছে। পুরোটা পথ কথা বলা হচ্ছে শ্রোতাদের সঙ্গে সরাসরি: তোমাদের ভয় নেই, প্রবেশ করো, তোমরা চিরকাল থাকবে, তোমাদের উত্তরাধিকারী করা হয়েছে, আর এখন, তোমাদের জন্য। তাবারী ও মুয়াসসার দুজনেই ফীহা শব্দটিকে খুলে বলেন ফিল জান্নাহ, জান্নাতে। তাই জায়গাটা ৪৩:৭২ আয়াতের সেই উত্তরাধিকারের জান্নাত। আরবিতে লাকুম ফীহা, সেখানে তোমাদের জন্য, কথাটা আয়াতের একেবারে শুরুতে বসেছে, ফলের নাম আসার আগেই।"
          },
          {
            "en": "Who the you are was settled at 43:69: those who believed in Our signs and were muslims, submitting. Ibn Kathir's abridged English explains that phrase as hearts that believed and people who submitted inwardly and outwardly to the laws of Allah. This verse adds no new qualifier. It belongs to the same welcome, spoken to the same people, and the gift is handed to them in the second person. It is announced to its recipients, not described about them from a distance.",
            "bn": "এখানে 'তোমরা' বলতে কারা, তা ঠিক হয়ে গেছে ৪৩:৬৯ আয়াতে: যারা আমার আয়াতসমূহে ঈমান এনেছিল আর মুসলিম, অর্থাৎ অনুগত ছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, তাদের অন্তর ঈমান এনেছিল, আর ভেতরে-বাইরে তারা আল্লাহর বিধানের কাছে মাথা নত করেছিল। এ আয়াত নতুন কোনো শর্ত যোগ করে না। এটা একই অভ্যর্থনার অংশ, বলা হচ্ছে একই মানুষদের, আর উপহারটা তাদের হাতে তুলে দেওয়া হচ্ছে সরাসরি তাদেরই সম্বোধন করে। দূর থেকে তাদের নিয়ে বর্ণনা নয়; যাদের জন্য উপহার, ঘোষণাটা শোনানো হচ্ছে তাদেরকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fakiha, Fresh and Dried",
          "bn": "ফাকিহা: তাজা ও শুকনো"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with the word itself. Al-fakiha, he says, is well known; its kinds are called al-fawakih, and al-fakihani is the one who sells it. Then he brings Ibn 'Abbas (RA): it is all the fruits, al-thimar kulluha, their fresh and their dried. On that report the word is wide. It is not one fruit and not one season's crop, and it is not limited to what is eaten ripe from the branch, since the dried is counted with the fresh.",
            "bn": "কুরতুবী শুরু করেন শব্দটি দিয়ে। তিনি বলেন, আল-ফাকিহা সবার চেনা জিনিস। এর নানা প্রকারকে বলা হয় আল-ফাওয়াকিহ, আর যে তা বিক্রি করে, তাকে বলে আল-ফাকিহানী। এরপর তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা: এ হলো সব রকম ফল, আস-সিমার কুল্লুহা, তাজা আর শুকনো দুটোই। এ বর্ণনা ধরলে শব্দটির পরিধি অনেক বড়। একটিমাত্র ফল নয়, এক মৌসুমের ফসলও নয়। আবার শুধু গাছ থেকে পেড়ে পাকা অবস্থায় খাওয়া ফলেও সীমিত নয়, কারণ শুকনো ফলকেও তাজার সঙ্গেই গোনা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi then paraphrases the verse in a single sentence: they have in the Garden, besides food and drink, much fruit from which they eat. The word besides, siwa, is his, and it does work. It counts fruit as something apart from the food and drink already served in the passage. So for al-Qurtubi the verse is not repeating 43:71 in other words. It adds a further thing to a table already laid. Why name fruit apart, when 43:71 has promised whatever souls desire? Al-Qurtubi does not say; the one reason the sources consulted here give comes from Ibn Kathir, below.",
            "bn": "এরপর কুরতুবী এক বাক্যে আয়াতের ভাব বলে দেন: জান্নাতে তাদের জন্য খাবার ও পানীয় ছাড়াও আছে প্রচুর ফল, যা থেকে তারা খায়। 'ছাড়াও' (সিওয়া) শব্দটা কুরতুবীর নিজের, আর শব্দটা অকারণে আসেনি। এ অংশে আগেই যে খাবার-পানীয় পরিবেশন করা হয়েছে, ফলকে এ শব্দ তা থেকে আলাদা করে গোনে। তাই কুরতুবীর বোঝায় আয়াতটি ৪৩:৭১-এর কথাই অন্য ভাষায় আবার বলছে না। সাজানো দস্তরখানে নতুন একটা জিনিস যোগ করছে। ৪৩:৭১ তো মন যা চায় তার সবকিছুর কথা দিয়েই রেখেছে, তাহলে ফলের নাম আলাদা করে কেন? কুরতুবী তা বলেন না। সংগ্রহ করা তাফসীরগুলোর মধ্যে এর একমাত্র কারণ দেন ইবন কাসীর, সে কথা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Plenty Spelled Out as Kinds",
          "bn": "প্রাচুর্য মানে নানা প্রকার"
        },
        "p": [
          {
            "en": "Kathiratun, much, many. Three of the commentators spell the plenty out the same way. At-Tabari: for you in the Garden is much fruit min kulli naw', of every kind. The Muyassar repeats those words almost to the letter. Ibn Kathir in Arabic says min jami' al-anwa', of all the kinds, and the abridged English has of all kinds. None of them says how many or how much. They do not deny quantity; they simply choose to explain kathira by variety, as though the first thing to say about this plenty is that nothing is missing from it.",
            "bn": "কাসীরাতুন, অনেক, প্রচুর। তিনজন মুফাসসির প্রাচুর্যের ব্যাখ্যা দেন একই ভাবে। তাবারী বলেন, জান্নাতে তোমাদের জন্য আছে প্রচুর ফল, মিন কুল্লি নাও', প্রত্যেক প্রকারের। মুয়াসসার প্রায় হুবহু সেই কথাই বলে। ইবন কাসীর আরবিতে বলেন মিন জামী'ইল আনওয়া', সব প্রকার থেকে, আর সংক্ষিপ্ত ইংরেজিতেও আছে সব প্রকারের। কতগুলো বা কতখানি, সে কথা কেউ বলেন না। পরিমাণের কথা তাঁরা অস্বীকার করেন না। শুধু কাসীরা শব্দটা বোঝাতে তাঁরা বৈচিত্র্যকে বেছে নেন, যেন এই প্রাচুর্য সম্পর্কে প্রথম কথাই হলো, এখানে কিছুই বাদ নেই।"
          },
          {
            "en": "As-Sa'di reaches for another verse instead of a paraphrase. On lakum fiha fakihatun kathiratun he writes: as in the other verse, and quotes 55:52, fihima min kulli fakihatin zawjan, in both of them, of every fruit, two kinds. He adds nothing to the phrase beyond the cross-reference. The pairing is his, and on the plainest level it points the same way as the others: of every fruit, nothing left out. What zawjan means in Surat ar-Rahman is a question for that verse, and this article does not settle it here.",
            "bn": "সা'দী ব্যাখ্যার বদলে আরেকটি আয়াতের দিকে হাত বাড়ান। লাকুম ফীহা ফাকিহাতুন কাসীরাহ প্রসঙ্গে তিনি লেখেন: যেমন অন্য আয়াতে আছে। তারপর উদ্ধৃত করেন ৫৫:৫২: ফীহিমা মিন কুল্লি ফাকিহাতিন যাওজান, দুটোতেই আছে প্রত্যেক ফলের দুই প্রকার। এই মিলিয়ে দেখানো ছাড়া বাক্যটির ব্যাখ্যায় তিনি আর কিছু যোগ করেন না। আয়াত দুটিকে পাশাপাশি রাখাটা তাঁর নিজের। সবচেয়ে সোজা অর্থে এটাও অন্যদের মতো একই কথা বলে: প্রত্যেক ফল আছে, কিছুই বাদ নেই। সূরা আর-রাহমানে যাওজান মানে ঠিক কী, সে প্রশ্ন সেই আয়াতের। এ লেখা এখানে তার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Minha Ta'kulun in Four Glosses",
          "bn": "মিনহা তা'কুলূন: চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The last two words are minha ta'kulun, from it you will eat, or of it you will eat. The commentators gloss them in different words. Ibn Kathir: mahma ikhtartum wa aradtum, whatever you choose and want; the abridged English has whatever you choose and desire. At-Tabari: of the fruit you eat ma ishtahaytum, whatever you have desired. As-Sa'di: of what you select, mimma tatakhayyarun, from those appetising fruits and delicious produce, you eat. Al-Qurtubi keeps to the wording: much fruit from which they eat.",
            "bn": "শেষ দুটি শব্দ মিনহা তা'কুলূন, তা থেকে তোমরা খাবে। মুফাসসিরগণ এর ব্যাখ্যা দেন ভিন্ন ভিন্ন শব্দে। ইবন কাসীর বলেন: মাহমা ইখতারতুম ওয়া আরাদতুম, যা-ই তোমরা বেছে নাও আর চাও। সংক্ষিপ্ত ইংরেজিতে আছে, যা-ই তোমরা বেছে নাও ও কামনা করো। তাবারী বলেন: ফল থেকে তোমরা খাবে মা ইশতাহাইতুম, যা তোমাদের মন চেয়েছে। সা'দী বলেন: মিম্মা তাতাখাইয়ারূন, সেই লোভনীয় ফল আর সুস্বাদু ফসল থেকে যা তোমরা বেছে নাও, তা খাবে। কুরতুবী শব্দের কাছাকাছি থাকেন: প্রচুর ফল, যা থেকে তারা খায়।"
          },
          {
            "en": "Put side by side, the glosses lean on different words. Ibn Kathir names choice and will together. At-Tabari names desire. As-Sa'di names selection and joins it to the fruits' own appeal. Al-Qurtubi and the Muyassar stay with the verse's wording and add no verb of their own. These readings do not contradict one another, and none of them argues against another, so this article reports all of them and ranks none. Each opens a slightly different door into the same two words.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, একেক ব্যাখ্যা জোর দেয় একেক শব্দে। ইবন কাসীর একসঙ্গে বলেন বেছে নেওয়া আর চাওয়ার কথা। তাবারী বলেন মনের চাওয়ার কথা। সা'দী বলেন বাছাইয়ের কথা, আর তার সঙ্গে জুড়ে দেন ফলের নিজের আকর্ষণ। কুরতুবী আর মুয়াসসার আয়াতের শব্দেই থাকেন, নিজেদের কোনো ক্রিয়া যোগ করেন না। এসব ব্যাখ্যা একে অপরের বিরোধী নয়, কেউ কারও বিরুদ্ধে যুক্তিও দেন না। তাই এ লেখা সবগুলোই তুলে ধরে, কোনোটিকে এগিয়ে রাখে না। প্রত্যেকটি একই দুটি শব্দকে একটু ভিন্ন দিক থেকে খুলে দেখায়।"
          },
          {
            "en": "One question the commentaries leave alone. A reader may ask whether min here means a part of something larger, so that what is eaten is always less than what is there. None of the commentaries consulted for this verse comments on the preposition itself, so that reading is not given a name on this page. What the wording itself shows is only the order: kathira comes first and minha after it. The plenty is named, and then the eating is said to come from it.",
            "bn": "একটা প্রশ্ন তাফসীরগুলো ছুঁয়ে যায় না। পাঠক জানতে চাইতে পারেন, এখানে 'মিন' কি বড় কিছুর অংশ বোঝায়? তাহলে যা খাওয়া হয়, যা আছে তা সবসময় তার চেয়ে বেশি। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর অব্যয়টি নিয়ে আলাদা মন্তব্য করেনি। তাই সে ব্যাখ্যাকে এখানে কারও নামে চালানো হলো না। শব্দগুলো নিজে যা দেখায়, তা কেবল ক্রম: আগে কাসীরা, পরে মিনহা। আগে প্রাচুর্যের নাম, তারপর বলা হয় খাওয়াটা আসে সেখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit to Complete the Joy",
          "bn": "আনন্দ পূর্ণ করতে ফল"
        },
        "p": [
          {
            "en": "Why does fruit come after food and drink? Of the commentaries consulted for this verse, only Ibn Kathir gives a reason, and he gives it in a single sentence. In the Arabic: when Allah had mentioned food and drink, He mentioned fruit after it, li-tatimma hadhihi an-ni'matu wa-l-ghibtah, so that this blessing and this happiness might be complete. The abridged English puts it as: when food and drink are mentioned, fruit is also mentioned to complete the picture of blessing and joy.",
            "bn": "খাবার আর পানীয়ের পরে ফল কেন? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর মধ্যে কারণ বলেন কেবল ইবন কাসীর, তাও এক বাক্যে। আরবিতে তাঁর কথা: আল্লাহ খাবার ও পানীয়ের কথা বলার পর ফলের কথা বলেছেন, লিতাতিম্মা হাযিহিন নি'মাতু ওয়াল গিবতাহ, যাতে এই নিয়ামত আর এই সুখ পূর্ণ হয়। সংক্ষিপ্ত ইংরেজি অনুবাদে কথাটা এমন: খাবার ও পানীয়ের উল্লেখের পর ফলের উল্লেখ এসেছে নিয়ামত ও আনন্দের ছবিটা পূর্ণ করতে।"
          },
          {
            "en": "Ibn Kathir pairs ni'mah, blessing, with al-ghibtah, which the abridged English renders as joy. His point is about completeness: the meal is whole once fruit is on it. Al-Qurtubi's word besides, read with this, gives the same shape from another side. Food and drink are one thing, fruit is another, and the welcome is not finished until both are named. Neither commentator says why fruit in particular, and this article does not supply a reason they did not give.",
            "bn": "ইবন কাসীর নি'মাহ, অর্থাৎ নিয়ামতের সঙ্গে জোড়া দেন আল-গিবতাহ শব্দটি, সংক্ষিপ্ত ইংরেজি অনুবাদ যাকে বলেছে আনন্দ। তাঁর কথার মূল হলো পূর্ণতা: ফল এলে তবেই দস্তরখান সম্পূর্ণ। কুরতুবীর 'ছাড়াও' শব্দটি এর পাশে রাখলে অন্য দিক থেকে একই ছবি পাওয়া যায়। খাবার-পানীয় এক জিনিস, ফল আরেক, আর দুটোর নাম না আসা পর্যন্ত অভ্যর্থনা শেষ হয় না। ঠিক ফলই কেন, তা দুজনের কেউ বলেননি। তাঁরা যে কারণ দেননি, এ লেখাও তা নিজে থেকে জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brief Comments, Kept Brief",
          "bn": "সংক্ষিপ্ত তাফসীর, সংক্ষিপ্তই থাকুক"
        },
        "p": [
          {
            "en": "The commentaries on this verse are short. The Muyassar gives one line. Al-Baghawi gives the verse and a single narration. At-Tabari gives a sentence of his own and cites no report. Beyond as-Sa'di's two adjectives, appetising and delicious, none of them describes the look, the taste or the size of the fruit of the Garden. This article follows that restraint. It says what the verse says and what the commentaries consulted here say about it, and it does not fill the space with pictures that have no source behind them.",
            "bn": "এ আয়াতের তাফসীরগুলো ছোট। মুয়াসসার দেয় এক লাইন। বাগাভী দেন আয়াতটি আর একটিমাত্র বর্ণনা। তাবারী নিজের একটি বাক্য বলেন, কোনো বর্ণনা আনেন না। সা'দী দুটি বিশেষণ দেন, লোভনীয় আর সুস্বাদু। এর বাইরে জান্নাতের ফল দেখতে কেমন, খেতে কেমন বা আকারে কত বড়, সে বর্ণনা কেউ দেননি। এ লেখাও সেই সংযম মেনে চলে। আয়াত যা বলে আর সংগ্রহ করা তাফসীরগুলো তার সম্পর্কে যা বলে, শুধু সেটুকুই বলে। উৎসহীন কল্পনার ছবি দিয়ে ফাঁক ভরায় না।"
          },
          {
            "en": "Al-Baghawi's narration is about fruit taken in the Garden. It is not found in the six collections this site checks against, so it could not be confirmed and is not quoted here, and none of the other commentaries consulted here attaches a hadith to this verse. That is a correct outcome, not a gap to be filled. The verse itself already says the essential thing in its own six words, and 43:71 has said that whatever souls desire is there. A reader loses nothing by not being told more than the sources hold.",
            "bn": "বাগাভীর বর্ণনাটি জান্নাতে ফল তুলে নেওয়া নিয়ে। এ সাইট যে ছয়টি হাদিসগ্রন্থের সঙ্গে মিলিয়ে দেখে, সেগুলোতে তা পাওয়া যায়নি। তাই তা নিশ্চিত করা যায়নি, এখানে উদ্ধৃতও করা হলো না। সংগ্রহ করা অন্য কোনো তাফসীরও এ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি। এটাই সঠিক ফল, ভরাট করার মতো কোনো ফাঁক নয়। আয়াত নিজেই তার ছয়টি শব্দে আসল কথাটা বলে দিয়েছে। আর ৪৩:৭১ আগেই বলেছে, মন যা চায় তার সবই সেখানে আছে। উৎসে যতটুকু আছে, তার বেশি না জানলে পাঠকের কিছুই হারায় না।"
          },
          {
            "en": "The same restraint governs the turn at 43:74. The criminals there are described as the Qur'an describes them, on that Day, and the verse licenses nothing against any living person or community. It does not hand anyone a list of who sits at which table. The welcome in 43:68 to 43:73 is given by Allah to those He addresses, and the punishment is His to describe. A reader's part is to look at his own deeds, not to sort other people.",
            "bn": "৪৩:৭৪ আয়াতের মোড়েও একই সংযম খাটে। সেখানে অপরাধীদের কথা এসেছে ঠিক যেভাবে কুরআন তাদের বর্ণনা করেছে, সেই দিনের প্রসঙ্গে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি আয়াতটি দেয় না। কে কোন দস্তরখানে বসবে, তার কোনো তালিকাও কারও হাতে তুলে দেয় না। ৪৩:৬৮ থেকে ৪৩:৭৩ আয়াত পর্যন্ত যে অভ্যর্থনা, তা আল্লাহ দেন যাদের তিনি সম্বোধন করেন তাদেরকে। আর শাস্তির বর্ণনাও তাঁরই। পাঠকের কাজ নিজের আমলের দিকে তাকানো, অন্যদের এ দলে ও দলে ভাগ করা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing at Today's Table",
          "bn": "আজকের দস্তরখানে বেছে নেওয়া"
        },
        "p": [
          {
            "en": "The verse speaks of the Garden, not of this world's table, and it should not be bent into a rule about diet. Yet the words the commentators use are words every reader knows: choose, want, desire, select. In the Garden, on Ibn Kathir's gloss, whatever is chosen is there to be eaten. Here, choosing is still a test. What I reach for, how much, and whether I remember the Giver while I eat are all part of the deeds that 43:72 says the Garden is inherited for.",
            "bn": "আয়াতটি জান্নাতের কথা বলে, দুনিয়ার দস্তরখানের নয়। একে খাওয়াদাওয়ার কোনো নিয়মে বাঁকিয়ে নেওয়া ঠিক নয়। তবু মুফাসসিরগণ যে শব্দগুলো ব্যবহার করেন, সেগুলো সব পাঠকের চেনা: বেছে নেওয়া, চাওয়া, মনের কামনা, বাছাই। ইবন কাসীরের ব্যাখ্যায় জান্নাতে যা-ই বেছে নেওয়া হোক, খাওয়ার জন্য তা হাজির। এখানে কিন্তু বেছে নেওয়াটা এখনো পরীক্ষা। আমি কিসের দিকে হাত বাড়াই, কতটুকু নিই, খাওয়ার সময় দাতাকে মনে রাখি কি না, এসবই সেই আমলের অংশ। ৪৩:৭২ বলছে, এই আমলের বিনিময়েই জান্নাতের উত্তরাধিকার।"
          },
          {
            "en": "Ibn Kathir's abridged English adds a balance on 43:72 that belongs beside this verse. Righteous deeds are the cause of being included in Allah's mercy, he says, yet no one enters the Garden by deeds alone; entry is by His mercy and grace, while the ranks within it follow one's deeds. So the table of 43:73 is not a wage counted out coin by coin. It is a gift, and the deeds are what a servant brings to the door in hope of it.",
            "bn": "৪৩:৭২ প্রসঙ্গে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর একটা ভারসাম্যের কথা বলে, যা এ আয়াতের পাশে রাখার মতো। তাঁর কথায়, নেক আমল আল্লাহর রহমতের ভেতরে শামিল হওয়ার কারণ। তবু শুধু আমলের জোরে কেউ জান্নাতে ঢুকবে না। প্রবেশ হবে তাঁর রহমত ও অনুগ্রহে, আর ভেতরের মর্যাদার স্তর ঠিক হবে আমল অনুযায়ী। তাই ৪৩:৭৩ আয়াতের দস্তরখান গুনে গুনে দেওয়া মজুরি নয়। এ এক উপহার, আর আমল হলো সেই আশায় বান্দা দরজায় যা নিয়ে আসে।"
          },
          {
            "en": "Three small practices follow, none of them a claim about the Garden. Eat today's fruit as a gift and say so to Allah, with thanks and not only appetite. Let desire be a guest at the table, not its master, since the freedom to have whatever is wanted is promised there and tested here. And share from what is in front of you. The verse ends on plenty and on eating from it; a believer can let that picture shape how he eats and gives now.",
            "bn": "এ থেকে তিনটি ছোট অভ্যাস আসে, যার কোনোটিই জান্নাত সম্পর্কে নতুন দাবি নয়। আজকের ফল উপহার হিসেবে খান, আর শুধু খিদে মেটানো নয়, আল্লাহর শুকরিয়াও আদায় করুন। মনের চাওয়াকে দস্তরখানের মেহমান রাখুন, মালিক বানাবেন না। যা ইচ্ছা তা পাওয়ার স্বাধীনতার ওয়াদা ওখানে, পরীক্ষা এখানে। আর সামনে যা আছে, তা থেকে অন্যকে দিন। আয়াতটি শেষ হয় প্রাচুর্য আর তা থেকে খাওয়ার কথায়। সেই ছবি মনে রেখে মুমিন আজ নিজের খাওয়া আর দেওয়ার ধরন গড়ে নিতে পারেন।"
          }
        ]
      }
    ]
  },
  "43:74": {
    "sections": [
      {
        "h": {
          "en": "Right After the Last Fruit",
          "bn": "শেষ ফলটির ঠিক পরেই"
        },
        "p": [
          {
            "en": "From 43:68 to 43:73 the passage is a welcome spoken by Allah to His servants: no fear on you this Day and no grief; enter the Garden, made glad; vessels of gold go round, with all that souls desire, and you will abide in it; this is the Garden you inherited for what you used to do; much fruit is there for you. The study of 43:73 follows that welcome to its last line. Then, with no pause, comes 43:74: the criminals will be in the punishment of Hell, abiding.",
            "bn": "৪৩:৬৮ থেকে ৪৩:৭৩ পর্যন্ত পুরো অংশটাই এক স্বাগত সম্ভাষণ। আল্লাহ তাঁর বান্দাদের বলছেন: আজ তোমাদের কোনো ভয় নেই, কোনো দুঃখও নেই। আনন্দিত মনে জান্নাতে প্রবেশ করো। সোনার পাত্র ঘুরে ঘুরে আসবে, মন যা চায় সবই সেখানে, আর তোমরা সেখানে চিরকাল থাকবে। এই সেই জান্নাত, তোমাদের আমলের বিনিময়ে যার উত্তরাধিকারী তোমরা হয়েছ। সেখানে তোমাদের জন্য আছে প্রচুর ফল। ৪৩:৭৩ আয়াতের আলোচনা এই স্বাগতকে শেষ লাইন পর্যন্ত অনুসরণ করেছে। তারপর কোনো বিরতি ছাড়াই আসে ৪৩:৭৪: অপরাধীরা জাহান্নামের আযাবে চিরকাল থাকবে।"
          },
          {
            "en": "Ibn Kathir names the move in a single line. Having mentioned the state of the su'ada', the fortunate, he writes, Allah follows it, thanna, with mention of the ashqiya', the wretched. Thanna means to make something the second of a pair. His two words are a pair the Qur'an itself uses: in 11:105 it says of the people on that Day that among them will be the wretched and the fortunate, shaqiyy and sa'id. His verb makes 43:74 the second member of a pair rather than a new subject.",
            "bn": "ইবন কাসীর এই মোড়টাকে এক লাইনে ধরেন। তিনি লেখেন, সুআদা অর্থাৎ সৌভাগ্যবানদের অবস্থা বলার পর আল্লাহ সান্না করেছেন, মানে দ্বিতীয় করে এনেছেন আশকিয়া অর্থাৎ হতভাগাদের কথা। সান্না মানে কোনো কিছুকে জোড়ার দ্বিতীয়টি বানানো। তাঁর দুটি শব্দ কুরআনেরই জোড়া। ১১:১০৫ আয়াতে সেদিনের মানুষদের সম্পর্কে বলা হয়েছে, তাদের কেউ হবে হতভাগা আর কেউ সৌভাগ্যবান, শাকিয়্যুন ওয়া সাঈদ। ইবন কাসীরের ক্রিয়াপদটি ৪৩:৭৪-কে নতুন কোনো প্রসঙ্গ বানায় না, বানায় একই জোড়ার দ্বিতীয় অংশ।"
          },
          {
            "en": "Al-Qurtubi gives the same turn a purpose. Once the states of the people of the Garden had been mentioned, he writes, the states of the people of the Fire were mentioned too, to make clear the excellence of the obedient over the disobedient, fadl al-muti' 'ala al-'asi. Ibn Kathir describes an order; al-Qurtubi names what the order is for. Nothing in either text sets one against the other. Read together, they say the verse is meant to be heard with the welcome before it, not apart from it.",
            "bn": "কুরতুবী এই মোড়ের একটা উদ্দেশ্য বলেন। তাঁর কথায়, জান্নাতবাসীদের অবস্থা বলার পর জাহান্নামবাসীদের অবস্থাও বলা হয়েছে, যাতে অবাধ্যের উপর অনুগতের মর্যাদা স্পষ্ট হয়: ফাদলুল মুতী' আলাল আসী। ইবন কাসীর একটা ক্রম দেখান, কুরতুবী বলেন সেই ক্রম কীসের জন্য। দুজনের লেখায় এমন কিছু নেই যা একজনকে অন্যজনের বিপক্ষে দাঁড় করায়। দুটো কথা মিলিয়ে পড়লে বোঝা যায়, আয়াতটি আগের স্বাগতের সঙ্গে মিলিয়েই শোনার কথা, আলাদা করে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Words, No Verb",
          "bn": "ছয়টি শব্দ, ক্রিয়া নেই"
        },
        "p": [
          {
            "en": "The Arabic is six words: inna al-mujrimina fi 'adhabi jahannama khalidun. Inna, indeed, opens with emphasis. Al-mujrimun, the criminals, carries the definite article. Fi 'adhabi jahannam, in the punishment of Hell, places them. Khalidun, abiding, is a participle, not a verb, so the sentence names no time and no act; it states a condition. Jahannam is named once in Surat az-Zukhruf, and this is the place. Al-mujrimun, too, occurs nowhere else in the surah.",
            "bn": "আরবিতে আয়াতটি ছয়টি শব্দের: ইন্নাল মুজরিমীনা ফী আযাবি জাহান্নামা খালিদূন। ইন্না, নিশ্চয়, কথাটা শুরু করে জোর দিয়ে। আল-মুজরিমূন, অপরাধীরা, শব্দটি এসেছে নির্দিষ্টবাচক 'আল' সহ। ফী আযাবি জাহান্নাম, জাহান্নামের আযাবে, তাদের অবস্থান জানায়। খালিদূন, চিরকাল অবস্থানকারী, কোনো ক্রিয়াপদ নয়, একটা অবস্থা বোঝানো শব্দ। তাই বাক্যে কোনো কাল নেই, কোনো ঘটনা নেই, আছে শুধু একটা অবস্থার বিবরণ। সূরা যুখরুফে জাহান্নামের নাম এসেছে মাত্র একবার, এখানেই। আল-মুজরিমূন শব্দটিও সূরার আর কোথাও নেই।"
          },
          {
            "en": "Only two verses in the Qur'an open with inna al-mujrimina: this verse and 54:47, which says the criminals are in error and madness, before 54:48 turns to the Day they are dragged into the Fire on their faces. The phrase 'adhab jahannam, the punishment of Hell, occurs in three other verses. In 67:6 it is for those who disbelieved in their Lord. In 85:10 it is for those who tormented the believing men and women and then did not repent. In 25:65 it is what the servants of the Most Merciful ask their Lord to avert from them.",
            "bn": "পুরো কুরআনে মাত্র দুটি আয়াত ইন্নাল মুজরিমীনা দিয়ে শুরু হয়েছে: এটি আর ৫৪:৪৭। সেখানে বলা হয়েছে, অপরাধীরা আছে গোমরাহি আর উন্মত্ততায়। তার পরের আয়াত ৫৪:৪৮ চলে যায় সেই দিনে, যেদিন তাদের মুখের ভরে আগুনে হিঁচড়ে টানা হবে। আযাবু জাহান্নাম, অর্থাৎ জাহান্নামের আযাব কথাটি আরও তিনটি আয়াতে আছে। ৬৭:৬ আয়াতে তা তাদের জন্য, যারা নিজেদের রবকে অস্বীকার করেছে। ৮৫:১০ আয়াতে তাদের জন্য, যারা মুমিন নারী-পুরুষকে নির্যাতন করেছে, তারপর তওবা করেনি। আর ২৫:৬৫ আয়াতে রহমানের বান্দারা রবের কাছে দোয়া করে, এ আযাব যেন তাদের থেকে ফিরিয়ে রাখা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Glosses Call Mujrim",
          "bn": "তাফসীরে মুজরিম কারা"
        },
        "p": [
          {
            "en": "Four of the commentaries fetched for this verse gloss the word, and all four tie it to disbelief. At-Tabari: they are those who committed, ijtaramu, disbelief in Allah in this world. His next clause repeats the verb with by it in the Hereafter, so that one root spans the deed here and its outcome there. Al-Baghawi gives a single word: al-mushrikin, those who associate partners with Allah. As-Sa'di: those who committed crime by their disbelief and their denial, bi-kufrihim wa takdhibihim. Al-Muyassar: those who earned sins through their disbelief.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার চারটি মুজরিম শব্দের ব্যাখ্যা দেয়, আর চারটিই একে কুফরের সঙ্গে বাঁধে। তাবারী বলেন, এরা তারা, যারা দুনিয়ায় আল্লাহর প্রতি কুফরির অপরাধ করেছে, ইজতারামূ। পরের বাক্যে একই ক্রিয়া আবার আসে, 'তা দিয়ে আখিরাতে'। ফলে একটি ধাতুই দুই জগৎ জুড়ে থাকে: এখানে অপরাধ, ওখানে তার পরিণাম। বাগাভী একটি শব্দেই বলেন: আল-মুশরিকীন, যারা আল্লাহর সঙ্গে শরিক করে। সা'দী বলেন: যারা অপরাধ করেছে নিজেদের কুফর আর সত্যকে মিথ্যা বলার মাধ্যমে, বিকুফরিহিম ওয়া তাকযীবিহিম। মুয়াসসার বলে: যারা কুফরের পথে গুনাহ কামিয়েছে।"
          },
          {
            "en": "The differences are of wording and scope. Al-Baghawi names shirk alone. At-Tabari names disbelief in Allah. As-Sa'di pairs disbelief with denial, calling the truth a lie. Al-Muyassar speaks of sins, but sins earned by way of disbelief, so disbelief stays at the root. None of the four argues against another in the text fetched, and none widens the word here to every wrongdoer. Al-Qurtubi and Ibn Kathir do not gloss the word at all; their lines are about the turn.",
            "bn": "পার্থক্যগুলো শব্দচয়নে আর পরিধিতে। বাগাভী শুধু শিরকের কথা বলেন। তাবারী বলেন আল্লাহর প্রতি কুফরির কথা। সা'দী কুফরের সঙ্গে জুড়ে দেন তাকযীব, অর্থাৎ সত্যকে মিথ্যা বলা। মুয়াসসার গুনাহর কথা বলে, তবে সে গুনাহ কুফরের পথ ধরে কামানো, ফলে মূলে থাকে কুফরই। আনা পাঠে চারজনের কেউ অন্যজনের বিরোধিতা করেন না, আর কেউই এখানে শব্দটিকে সব অন্যায়কারী পর্যন্ত ছড়িয়ে দেন না। কুরতুবী আর ইবন কাসীর শব্দটির ব্যাখ্যাই দেননি, তাঁদের কথা শুধু মোড়টা নিয়ে।"
          },
          {
            "en": "That matters for a reader of the translation. Criminals, in ordinary use, suggests anyone who breaks a law, and the Bengali aparadhi carries the same range. The fetched glosses point narrower: the crime they name is disbelief, whether as shirk or as denial. The study of 43:76 follows al-Muyassar's longer gloss into what that wrong consisted of. Here it is enough to let the glosses set the word's range, and not to carry the everyday sense of criminal back into the verse.",
            "bn": "অনুবাদের পাঠকের জন্য কথাটা জরুরি। সাধারণ ব্যবহারে ইংরেজি 'ক্রিমিনাল' মানে যে-কোনো আইনভঙ্গকারী, বাংলা 'অপরাধী' শব্দের পরিধিও তেমনই। কিন্তু আনা তাফসীরগুলোর ইঙ্গিত আরও সংকীর্ণ: তারা যে অপরাধের নাম নেয়, তা কুফর, শিরকের রূপে হোক বা সত্যকে অস্বীকারের রূপে। মুয়াসসারের দীর্ঘতর ব্যাখ্যা ধরে সেই অন্যায় আসলে কী ছিল, তা ৪৩:৭৬ আয়াতের আলোচনায় আছে। এখানে এটুকুই যথেষ্ট: শব্দটির পরিধি ঠিক করবে তাফসীর। দৈনন্দিন অর্থের 'অপরাধী' আয়াতের ভেতরে টেনে আনা ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Muslimin Set Against Mujrimin",
          "bn": "মুসলিমীনের বিপরীতে মুজরিমীন"
        },
        "p": [
          {
            "en": "The welcome named its guests. In 43:69 they are those who believed in Our verses and were muslimin, submitting. In the whole surah, muslimin occurs only there, and mujrimin only here. Five verses apart, the two words stand on either side of the passage's turn. The Qur'an sets the same two words side by side elsewhere, as a question: Then will We treat the Muslims like the criminals? That is 68:35, and the next verse, 68:36, presses it: What is the matter with you? How do you judge?",
            "bn": "স্বাগতের আয়াতগুলো অতিথিদের পরিচয়ও দিয়েছিল। ৪৩:৬৯ বলে, তারা আমার আয়াতে ঈমান এনেছিল এবং ছিল মুসলিমীন, অনুগত। পুরো সূরায় মুসলিমীন শব্দটি আছে শুধু সেখানে, আর মুজরিমীন শুধু এখানে। পাঁচ আয়াতের ব্যবধানে শব্দ দুটি অংশটির মোড়ের দুই পাশে দাঁড়িয়ে আছে। কুরআন অন্য জায়গায় এ দুটি শব্দকে পাশাপাশি রেখেছে প্রশ্নের আকারে: আমি কি মুসলিমদের অপরাধীদের মতো গণ্য করব? এটি ৬৮:৩৫, আর পরের আয়াত ৬৮:৩৬ প্রশ্নটাকে আরও চেপে ধরে: তোমাদের কী হলো? তোমরা কেমন বিচার করছ?"
          },
          {
            "en": "Al-Qurtubi's phrase, the excellence of the obedient over the disobedient, is a statement; 68:35 puts the same contrast as a question that expects the answer no. A further symmetry can be read off the texts. The welcome of 43:69 names two traits: belief in His verses, and submission. As-Sa'di's gloss of al-mujrimun names two as well: disbelief, and denial. Disbelief answers belief, and denial answers the very verses the others believed in. The pairing is an observation on the texts; no commentator fetched here makes it.",
            "bn": "কুরতুবীর কথা, অবাধ্যের উপর অনুগতের মর্যাদা, একটি বিবৃতি। ৬৮:৩৫ সেই একই তুলনাকে প্রশ্নের রূপ দেয়, যার উত্তর একটাই: না। লেখাগুলো পাশাপাশি রাখলে আরেকটা মিলও চোখে পড়ে। ৪৩:৬৯ স্বাগতপ্রাপ্তদের দুটি গুণ বলে: তাঁর আয়াতে ঈমান, আর আনুগত্য। সা'দীর ব্যাখ্যাও মুজরিমদের দুটি বৈশিষ্ট্য বলে: কুফর, আর সত্যকে মিথ্যা বলা। কুফর ঈমানের বিপরীত। আর মিথ্যা বলা হয়েছে ঠিক সেই আয়াতগুলোকেই, যেগুলোতে অন্যরা ঈমান এনেছিল। এই মিলটা লেখাগুলো থেকে আমাদের নিজেদের পর্যবেক্ষণ, আনা তাফসীরগুলোর কেউ এ কথা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Immersed, and Surrounded",
          "bn": "ডুবে আছে, ঘেরাও হয়ে আছে"
        },
        "p": [
          {
            "en": "Most of the commentaries repeat the preposition fi, in, without comment. As-Sa'di stops on it. In the punishment of Hell, he writes, means munghamirun fihi: immersed in it. Then he adds a second picture: the punishment surrounds them from every side, muhit bihim al-'adhab min kulli janib. The first image is depth and the second is enclosure, and both read fi as more than a location. In his gloss they are not beside the punishment or near it; it is the element they are in.",
            "bn": "বেশির ভাগ তাফসীর ফী, অর্থাৎ 'মধ্যে', শব্দটা কোনো মন্তব্য ছাড়াই পার হয়ে যায়। সা'দী এখানে থামেন। তাঁর কথায়, জাহান্নামের আযাবে থাকা মানে মুনগামিরূনা ফীহি: তাতে ডুবে থাকা। তারপর তিনি আরেকটা ছবি যোগ করেন: আযাব তাদের চারদিক থেকে ঘিরে রেখেছে, মুহীতুন বিহিমুল আযাবু মিন কুল্লি জানিব। প্রথম ছবিটা গভীরতার, দ্বিতীয়টা বেষ্টনের। দুটোতেই ফী শুধু জায়গা বোঝায় না। তাঁর ব্যাখ্যায় তারা আযাবের পাশে বা কাছে নেই, আযাবই তাদের চারপাশের সবকিছু।"
          },
          {
            "en": "His word muhit comes from the root h-w-t, to encircle. The same root appears in 2:81, which speaks of whoever earns evil and is encompassed by his sin, ahatat bihi khati'atuhu; those, it says, are the companions of the Fire, abiding in it. The pairing is ours, not as-Sa'di's, but the two texts sit naturally together. In 2:81 the sin closes round a person during life. In as-Sa'di's gloss the punishment closes round them in the next. The second encircling answers the first.",
            "bn": "তাঁর শব্দ মুহীত এসেছে হ-ও-ত ধাতু থেকে, যার অর্থ ঘিরে ফেলা। একই ধাতু আছে ২:৮১ আয়াতে। সেখানে বলা হয়েছে, যে মন্দ কামাই করে আর তার গুনাহ তাকে ঘিরে ফেলে, আহাতাত বিহী খাতীআতুহু, তারাই আগুনের অধিবাসী, সেখানে তারা চিরকাল থাকবে। এ দুটি লেখাকে মেলানো আমাদের কাজ, সা'দীর নয়। তবু লেখা দুটি স্বাভাবিকভাবেই পাশাপাশি বসে। ২:৮১ আয়াতে জীবদ্দশায় গুনাহ মানুষকে ঘিরে ধরে। সা'দীর ব্যাখ্যায় পরকালে আযাব তাদের ঘিরে ধরে। দ্বিতীয় বেষ্টনটা যেন প্রথমটারই জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Khalidun in Both Abodes",
          "bn": "দুই ঠিকানায় একই খালিদূন"
        },
        "p": [
          {
            "en": "The last word, khalidun, has appeared once already in this surah, three verses earlier. In 43:71 the welcome said wa antum fiha khalidun: and you will abide in it. Those are the surah's only two uses of the word, and the same participle closes the description of each abode. What changes is the address. In 43:71 the people of the Garden are spoken to, antum, you. In 43:74 the criminals are spoken about, as people under description.",
            "bn": "শেষ শব্দ খালিদূন এই সূরায় আগেও একবার এসেছে, তিনটি আয়াত আগে। ৪৩:৭১ আয়াতে স্বাগতের ভাষা ছিল ওয়া আনতুম ফীহা খালিদূন: আর তোমরা সেখানে চিরকাল থাকবে। পুরো সূরায় শব্দটির ব্যবহার এই দুটিই, আর দুই ঠিকানার বর্ণনাই শেষ হয়েছে একই শব্দে। বদলেছে শুধু সম্বোধন। ৪৩:৭১ আয়াতে জান্নাতবাসীদের সরাসরি বলা হচ্ছে, আনতুম, তোমরা। আর ৪৩:৭৪ আয়াতে অপরাধীদের সম্পর্কে বলা হচ্ছে, তারা কেবল বর্ণনার বিষয়।"
          },
          {
            "en": "At-Tabari glosses khalidun in three words: hum fihi makithun, they remain in it. Al-Muyassar uses the same word, makithun. As-Sa'di spells it out: abiding in it, they will not come out of it, ever, la yakhrujuna minhu abadan. The three differ in how much they say, not in what they say, and nothing in at-Tabari's or al-Muyassar's lines narrows the word. Three verses on, in 43:77, the criminals call to Malik to have their Lord put an end to them, and he answers: innakum makithun, you will remain.",
            "bn": "তাবারী খালিদূনের ব্যাখ্যা দেন তিনটি শব্দে: হুম ফীহি মাকিসূন, তারা তাতে থেকে যাবে। মুয়াসসারও একই শব্দ নেয়, মাকিসূন। সা'দী খুলে বলেন: তারা তাতে চিরকাল থাকবে, কখনোই সেখান থেকে বের হবে না, লা ইয়াখরুজূনা মিনহু আবাদা। তিনজনের পার্থক্য কতটুকু বলেছেন তাতে, কী বলেছেন তাতে নয়। তাবারী বা মুয়াসসারের লাইনে এমন কিছু নেই যা শব্দটির অর্থ সংকুচিত করে। তিনটি আয়াত পরে, ৪৩:৭৭ আয়াতে, অপরাধীরা মালিককে ডেকে বলে, তোমার রব যেন আমাদের শেষ করে দেন। জবাব আসে: ইন্নাকুম মাকিসূন, তোমরা থেকেই যাবে।"
          },
          {
            "en": "That is the surah's only use of makithun. The word two commentators chose to explain khalidun is the word the Qur'an itself puts in Malik's mouth when the plea for an end is refused. Neither draws the link in the lines fetched; it can be read straight off the text. What 43:74 states as a condition, 43:77 shows being said to their faces, and the plea for an ending is answered with the very word the glosses used for abiding.",
            "bn": "পুরো সূরায় মাকিসূন শব্দটি আছে কেবল সেখানেই। খালিদূন বোঝাতে দুজন তাফসীরকার যে শব্দ বেছে নিয়েছেন, সেই শব্দই কুরআন মালিকের মুখে দিয়েছে, যখন শেষ করে দেওয়ার আবেদন ফিরিয়ে দেওয়া হয়। আনা পাঠে তাঁদের কেউ এই যোগসূত্রের কথা বলেননি, সূত্রটা সরাসরি আয়াত থেকেই পড়া যায়। ৪৩:৭৪ যা একটা অবস্থা হিসেবে জানায়, ৪৩:৭৭ তা-ই দেখায় তাদের মুখের উপর বলা অবস্থায়। শেষ হওয়ার আকুতির জবাব আসে ঠিক সেই শব্দে, যা দিয়ে তাফসীর চিরকাল থাকার মানে বুঝিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Calls After the Ram",
          "bn": "মেষের পরে দুই ঘোষণা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation; the verse is read through its place in the passage. There is, however, a general narration on khulud, abiding, said of both abodes. It is not attached to this verse and is brought here only because it speaks to the same word. Al-Bukhari records it in his Sahih, number 4730, from Abu Sa'id al-Khudri. In it the Prophet ﷺ says that Death will be brought forward in the shape of a black and white ram.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, শানে নুযূলও বলে না। আয়াতটি বোঝা হয় অংশটির ভেতরে তার অবস্থান দিয়ে। তবে খুলূদ, অর্থাৎ চিরস্থায়িত্ব নিয়ে একটি সাধারণ বর্ণনা আছে, যেখানে কথাটা দুই ঠিকানার জন্যই বলা হয়েছে। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়, একই শব্দের কথা বলে বলেই এখানে আনা হলো। বুখারী তাঁর সহীহ গ্রন্থে, ৪৭৩০ নম্বরে, আবু সাঈদ খুদরী (রাঃ) থেকে এটি বর্ণনা করেছেন। তাতে নবী ﷺ বলেন, মৃত্যুকে সাদা-কালো মেশানো একটি মেষের আকৃতিতে আনা হবে।"
          },
          {
            "en": "A call goes out to the people of Paradise and to the people of Hell, and each recognises it as Death. It is slaughtered, and the caller says: “O people of Paradise! Eternity for you and no death O people of Hell! Eternity for you and no death.” The word rendered eternity is khulud, from the same root as khalidun. The report ends with the Prophet ﷺ reciting 19:39, on the Day of Regret when the matter is decided, so its own attachment is to that verse. Beside 43:71 and 43:74 it shows one root spoken to both abodes.",
            "bn": "জান্নাতবাসী আর জাহান্নামবাসী, দুই দলকেই ডাকা হবে, আর প্রত্যেকেই চিনবে, এ হলো মৃত্যু। তারপর সেটিকে জবাই করা হবে, আর ঘোষক বলবে: “হে জান্নাতবাসীরা, চিরস্থায়িত্ব, আর মৃত্যু নেই। হে জাহান্নামবাসীরা, চিরস্থায়িত্ব, আর মৃত্যু নেই।” (আমাদের অনুবাদ) চিরস্থায়িত্বের আরবি শব্দ এখানে খুলূদ, খালিদূনের একই ধাতু থেকে। বর্ণনার শেষে নবী ﷺ ১৯:৩৯ তিলাওয়াত করেন, আফসোসের সেই দিনের কথা, যখন সব ফয়সালা হয়ে যাবে। তাই বর্ণনাটির নিজের যোগ সেই আয়াতের সঙ্গে। ৪৩:৭১ আর ৪৩:৭৪-এর পাশে রাখলে দেখা যায়, একই ধাতুর শব্দ দুই ঠিকানাকেই বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Read in Time",
          "bn": "সময় থাকতে পড়া সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the criminals as the text describes them, on that Day, and its glosses tie the description to disbelief. It names no living person, group or community, and it licenses nothing against anyone alive: not contempt, not harm, not a verdict on who will end where. Who will be among them is known to Allah alone. The verse hands the reader no list to fill in about others; the only name a reader can hold up against it is his own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অপরাধীদের বর্ণনা দেয় ঠিক ততটুকু, যতটুকু পাঠে আছে, সেদিনের অবস্থায়। আর তাফসীরগুলো সেই বর্ণনাকে কুফরের সঙ্গে বাঁধে। আয়াতটি কোনো জীবিত মানুষ, দল বা সম্প্রদায়ের নাম নেয় না। কোনো জীবিত মানুষের বিরুদ্ধে কিছুরই অনুমতি দেয় না: না তুচ্ছতাচ্ছিল্য, না ক্ষতি, না কে কোথায় যাবে সেই রায়। কারা তাদের মধ্যে থাকবে, তা কেবল আল্লাহই জানেন। অন্যদের নাম বসানোর কোনো তালিকা আয়াতটি পাঠকের হাতে দেয় না। এর সামনে যাচাই করার মতো নাম পাঠকের একটাই, নিজের নাম।"
          },
          {
            "en": "Read where it stands, the verse is a warning given while it can still be heeded. At-Tabari places the crime in this world, fi ad-dunya; the Hereafter receives what was done here. The welcome of 43:72 says the Garden is inherited for what you used to do. Both ends are settled by deeds done on this side of death. A reader who meets 43:74 is still on this side, and that is the reason to meet it now, with the welcome still sounding just before it.",
            "bn": "যেখানে আছে সেখানেই পড়লে আয়াতটি এমন এক সতর্কবাণী, যা মানার সময় এখনো আছে। তাবারী অপরাধটিকে রাখেন দুনিয়ায়, ফিদ দুনিয়া। আখিরাত শুধু গ্রহণ করে এখানে যা করা হয়েছে। ৪৩:৭২ আয়াতের স্বাগত বলে, জান্নাতের উত্তরাধিকার মিলেছে তোমাদের আমলের বিনিময়ে। দুই পরিণতিই ঠিক হয় মৃত্যুর এপারের আমলে। যে পাঠক ৪৩:৭৪ পড়ছেন, তিনি এখনো এপারেই আছেন। এখনই আয়াতটির মুখোমুখি হওয়ার কারণ সেটাই, যখন ঠিক আগের স্বাগতবাণী কানে বাজছে।"
          },
          {
            "en": "The Qur'an supplies a response in the verse's own words. In 25:65 the servants of the Most Merciful say: Our Lord, avert from us the punishment of Hell, 'adhab jahannam, the same phrase. They do not discuss who else will be there. They ask for themselves, and the asking is one of the traits by which they are described. Al-Qurtubi said the two scenes were set together to show the excellence of the obedient. The reader's answer is to choose obedience, and to ask.",
            "bn": "এর জবাব কুরআন দিয়েছে আয়াতটির নিজের শব্দেই। ২৫:৬৫ আয়াতে রহমানের বান্দারা বলে: হে আমাদের রব, জাহান্নামের আযাব আমাদের থেকে ফিরিয়ে দাও। আযাবু জাহান্নাম, হুবহু একই কথা। আর কে কে সেখানে যাবে, তা নিয়ে তারা আলোচনা করে না। তারা চায় নিজেদের জন্য, আর এই চাওয়াটাই তাদের পরিচয়ের একটি গুণ। কুরতুবী বলেছেন, দুটি দৃশ্য পাশাপাশি রাখা হয়েছে অনুগতের মর্যাদা দেখাতে। পাঠকের জবাব তাই আনুগত্য বেছে নেওয়া, আর চাওয়া।"
          }
        ]
      }
    ]
  },
  "43:76": {
    "sections": [
      {
        "h": {
          "en": "Between Torment and the Cry",
          "bn": "আযাব আর আর্তনাদের মাঝখানে"
        },
        "p": [
          {
            "en": "The passage has just described the Garden promised to Allah's servants who believed. Then 43:74 turns: the criminals will be in the punishment of Hell, abiding in it. In 43:75 it is not allowed to subside for them, and they are in despair there. Ibn Kathir's English abridgement notes the order, the state of the blessed followed by the state of the doomed, and glosses the two phrases: not lightened even for a moment, and despairing of any good. Al-Muyassar puts the despair as hopelessness of Allah's mercy.",
            "bn": "এর আগের আয়াতগুলোতে ঈমানদার বান্দাদের জন্য প্রতিশ্রুত জান্নাতের বর্ণনা শেষ হয়েছে। তারপর ৪৩:৭৪ আয়াতে মোড় ঘোরে: অপরাধীরা জাহান্নামের আযাবে চিরকাল থাকবে। ৪৩:৭৫ বলে, সে আযাব তাদের জন্য কমানো হবে না, আর তারা সেখানে হতাশ হয়ে থাকবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই ক্রমটা লক্ষ করে: সৌভাগ্যবানদের অবস্থার পরে আসে হতভাগাদের অবস্থা। দুটি কথার ব্যাখ্যাও সেখানে আছে: এক মুহূর্তের জন্যও হালকা হবে না, আর সব কল্যাণের আশা তারা হারিয়ে ফেলবে। মুয়াসসার হতাশাটাকে বলে আল্লাহর রহমত থেকে নিরাশ হওয়া।"
          },
          {
            "en": "Into that scene comes 43:76, six Arabic words in the voice of Allah: And We did not wrong them, but it was they who were the wrongdoers. The next verse, 43:77, gives their cry to Malik and his answer, and belongs to its own study. Here the verse stands as a verdict set between the torment and the cry. Who are the criminals? Al-Muyassar names them as those who earned sins through their disbelief, and the verdict that follows is about them.",
            "bn": "এই দৃশ্যের মধ্যেই আসে ৪৩:৭৬, আল্লাহর নিজের কণ্ঠে ছয়টি আরবি শব্দ: আমি তাদের উপর যুলম করিনি, বরং তারা নিজেরাই ছিল যালিম। পরের আয়াত ৪৩:৭৭-এ আছে মালিকের কাছে তাদের আর্তনাদ আর তাঁর জবাব। সেটা আলাদা আলোচনার বিষয়। এখানে আয়াতটি দাঁড়িয়ে আছে আযাবের বর্ণনা আর সেই আর্তনাদের মাঝখানে, একটি রায়ের মতো। অপরাধী কারা? মুয়াসসার বলে, যারা কুফরির মধ্য দিয়ে গুনাহ কামিয়েছে। পরের রায়টা তাদেরই নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Words in Two Halves",
          "bn": "ছয় শব্দের দুই ভাগ"
        },
        "p": [
          {
            "en": "The verse falls into two halves joined by lakin, but. The first, wa ma zalamnahum, denies: We did not wrong them. The second, kanu hum az-zalimin, affirms: they were, they themselves, the wrongdoers. The pronoun hum stands between the verb and its predicate, and the predicate carries the definite article, so the sentence does more than say they did wrong. It names them as the wrongdoers in this account, while the first half has already ruled out any wrong from Allah's side.",
            "bn": "আয়াতটি দুই ভাগে বিভক্ত, মাঝখানে লাকিন, অর্থাৎ বরং। প্রথম ভাগ ওয়ামা যালামনাহুম অস্বীকার করে: আমি তাদের উপর যুলম করিনি। দ্বিতীয় ভাগ কানূ হুমুয যালিমীন দৃঢ়ভাবে বলে: তারা, তারা নিজেরাই, ছিল যালিম। ক্রিয়া আর বিধেয়ের মাঝখানে বসেছে সর্বনাম হুম, আর বিধেয়টি নির্দিষ্টবাচক আল-যুক্ত। তাই বাক্যটা শুধু এটুকু বলে না যে তারা অন্যায় করেছিল। এ হিসাবে যালিম কারা, সেটাই সে চিহ্নিত করে দেয়। আর আল্লাহর দিক থেকে কোনো যুলমের কথা প্রথম ভাগ আগেই নাকচ করে দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi adds a note on the grammar. In the received text the last word is az-zalimin, the accusative predicate of kana. He records that wa lakin kanu hum az-zalimun, in the nominative, would also be permissible: hum would then be a subject with az-zalimun as its predicate, and that small sentence would be the predicate of kana. His word is yajuz, it is allowed; he names no reciter who read it so. Either way the sentence ends on them.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি কথা যোগ করেন। প্রচলিত পাঠে শেষ শব্দটি আয-যালিমীন, কানা-র বিধেয় হিসেবে নসব অবস্থায়। তিনি লেখেন, রফা অবস্থায় ওয়ালাকিন কানূ হুমুয যালিমূন পড়াও জায়েয। তখন হুম হবে উদ্দেশ্য, আয-যালিমূন তার বিধেয়, আর এই ছোট বাক্যটা পুরোটা মিলে হবে কানা-র বিধেয়। তাঁর শব্দ ইয়াজূয, মানে অনুমোদিত। কেউ এভাবে তিলাওয়াত করেছেন, এমন কোনো কারীর নাম তিনি বলেননি। যেভাবেই পড়া হোক, বাক্য শেষ হয় তাদের উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Names the Wrong",
          "bn": "তাবারী যে অন্যায়ের নাম দেন"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the first half as Allah's own statement: We did not wrong these criminals by doing to them what We have told you, O people, that We did to them, the punishment of Hell. His phrase O people is worth noticing. He reads the verse as a report addressed to listeners now, about an end they are being told of in advance. A warning given in advance arrives while it can still change something.",
            "bn": "তাবারী প্রথম ভাগটা আল্লাহর নিজের বক্তব্য হিসেবেই খুলে বলেন: হে মানুষ, এই অপরাধীদের সঙ্গে আমি যা করেছি বলে তোমাদের জানিয়েছি, জাহান্নামের আযাব, তা করে আমি তাদের উপর যুলম করিনি। তাঁর হে মানুষ সম্বোধনটা লক্ষ করার মতো। তিনি আয়াতটিকে পড়েন আজকের শ্রোতাদের উদ্দেশে দেওয়া এক খবর হিসেবে। এমন এক পরিণতির খবর, যা তাদের আগেভাগে জানানো হচ্ছে। আগেভাগে দেওয়া সতর্কবাণী পৌঁছায় এমন সময়ে, যখন তা দিয়ে কিছু বদলানো এখনো সম্ভব।"
          },
          {
            "en": "For the second half he names what their wrongdoing was, and the list has three items: their worship, in this world, of other than Him whose worship was due from them; their disbelief in Allah; and their denial of His oneness. In his reading the wrong is first of all a matter of worship turned to the wrong address. He also places it in the dunya. The punishment belongs to the next life, but the wrong it answers was done here.",
            "bn": "দ্বিতীয় ভাগের জন্য তিনি তাদের যুলমের নাম দেন, আর তালিকায় আছে তিনটি বিষয়। দুনিয়ায় তারা তাঁকে বাদ দিয়ে অন্যের ইবাদত করেছিল, অথচ ইবাদত পাওয়ার হক ছিল তাঁরই। তারা আল্লাহর সঙ্গে কুফরি করেছিল। আর তাঁর তাওহীদ অস্বীকার করেছিল। তাবারীর পাঠে যুলম সবার আগে ইবাদতের প্রশ্ন: ইবাদত চলে গেছে ভুল ঠিকানায়। যুলমটাকে তিনি স্থাপন করেন দুনিয়াতেই। আযাব আখিরাতের, কিন্তু যে যুলমের জবাবে সেই আযাব, তা ঘটেছিল এখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrong Done to Their Own Selves",
          "bn": "যে যুলম নিজের উপর"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss is brief and fills in two words the verse leaves unsaid. We did not wrong them by the punishment, he writes, but they were the wrongdoers of themselves, by shirk. The punishment is the act that might have looked like a wrong, and he clears it; the wrong he finds is theirs, done against their own souls, and its form is associating partners with Allah.",
            "bn": "কুরতুবীর ব্যাখ্যা সংক্ষিপ্ত। আয়াত যে দুটি শব্দ উহ্য রেখেছে, তিনি তা পূরণ করে দেন। তিনি লেখেন, আযাব দিয়ে আমি তাদের উপর যুলম করিনি, বরং শিরক করে তারা নিজেরাই নিজেদের উপর যুলম করেছিল। যে কাজটাকে যুলম মনে হতে পারত, তা হলো আযাব, আর সেটাকে তিনি নির্দোষ ঘোষণা করেন। যে যুলম তিনি খুঁজে পান তা তাদের নিজেদের, তাদের নিজেদের প্রাণের বিরুদ্ধে করা, আর তার রূপ হলো আল্লাহর সঙ্গে শরিক করা।"
          },
          {
            "en": "Al-Muyassar reads the same way at more length: We did not wrong these criminals by the punishment, but they were the wrongdoers of themselves, through their shirk, their denial that Allah alone is the true God with no partner, and their leaving off following the messengers of their Lord. Its first two items run close to at-Tabari's list. The third adds the messengers: the wrong includes turning from those sent to guide them.",
            "bn": "মুয়াসসার একই পথে আরেকটু বিস্তারে যায়: আযাব দিয়ে আমি এই অপরাধীদের উপর যুলম করিনি। বরং তারা নিজেরাই নিজেদের উপর যুলম করেছিল তাদের শিরক দিয়ে, আল্লাহই যে একমাত্র সত্য ইলাহ, যাঁর কোনো শরিক নেই, তা অস্বীকার করে, আর তাদের রবের রাসূলদের অনুসরণ ছেড়ে দিয়ে। প্রথম দুটি বিষয় তাবারীর তালিকার খুব কাছাকাছি। তৃতীয়টি রাসূলদের কথা যোগ করে। অর্থাৎ যাঁরা তাদের পথ দেখাতে এসেছিলেন, তাঁদের থেকে মুখ ফিরিয়ে নেওয়াও এই যুলমের অংশ।"
          },
          {
            "en": "As-Sa'di states the principle outright. This great punishment, he writes, is for what their hands sent forward and for the wrong they did themselves; Allah did not wrong them, and did not punish them without sin or crime. His last clause is the plainest form of the point in the fetched texts: no punishment came upon them without a deed of theirs behind it. The Bengali Ahsanul Bayaan renders the verse in the same spirit, that they wronged their own selves.",
            "bn": "সা'দী মূলনীতিটা সরাসরি বলে দেন। তিনি লেখেন, এই মহা আযাব তাদের হাত যা আগে পাঠিয়েছে তার জন্য, আর নিজেদের উপর তারা যে যুলম করেছে তার জন্য। আল্লাহ তাদের উপর যুলম করেননি, আর কোনো গুনাহ বা অপরাধ ছাড়া তাদের শাস্তিও দেননি। সংগৃহীত তাফসীরগুলোর মধ্যে তাঁর শেষ বাক্যটাই কথাটার সবচেয়ে সোজা রূপ: তাদের উপর যে শাস্তি এসেছে, তার পেছনে তাদের নিজেদের আমলই ছিল। বাংলা তাফসীর আহসানুল বায়ানও একই সুরে অনুবাদ করে: ওরা নিজেরাই নিজেদের প্রতি অন্যায় করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof Given, Then Recompense",
          "bn": "আগে প্রমাণ, পরে প্রতিদান"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the verse as a sequence. They were the wrongdoers by their evil deeds, after the proof had been established against them and messengers had been sent to them; they denied and disobeyed, and so they were recompensed with it, a fitting recompense; and your Lord is not unjust to His servants. Two phrases in his sentence are the Qur'an's own: jaza'an wifaqa, a fitting recompense, is the whole of 78:26, and the closing clause ends 41:46.",
            "bn": "ইবন কাসীর আয়াতটিকে ব্যাখ্যা করেন একটার পর একটা ধাপ হিসেবে। তাদের মন্দ আমলের কারণেই তারা যালিম, আর তা ঘটেছে তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হওয়ার পরে, তাদের কাছে রাসূল পাঠানোর পরে। তারা মিথ্যা বলেছে, নাফরমানি করেছে, তাই তার প্রতিদান পেয়েছে, যথাযথ প্রতিদান। আর তোমার রব বান্দাদের প্রতি যুলমকারী নন। তাঁর বাক্যের দুটি অংশ কুরআনেরই ভাষা। জাযাআন ওয়িফাকা, যথাযথ প্রতিদান, পুরো ৭৮:২৬ আয়াত। আর শেষ বাক্যাংশটি দিয়ে শেষ হয়েছে ৪১:৪৬।"
          },
          {
            "en": "The order matters to his reading. Proof comes first, then messengers, then the people's denial and disobedience, and only then the recompense. The punishment is presented as an answer to a refusal, not as a beginning. The Qur'an itself voices the same point two verses later, in 43:78: We had certainly brought you the truth, but most of you were averse to the truth. Ibn Kathir's English abridgement introduces that verse as the reason they are doomed, their stubborn resistance to the truth.",
            "bn": "তাঁর ব্যাখ্যায় এই ক্রমটাই আসল। আগে প্রমাণ, তারপর রাসূল, তারপর মানুষের অস্বীকার আর নাফরমানি, আর সবশেষে প্রতিদান। আযাব এখানে কোনো সূচনা নয়, একটা প্রত্যাখ্যানের জবাব। দুই আয়াত পরে কুরআন নিজেই এই কথা বলে, ৪৩:৭৮ আয়াতে: আমি তো তোমাদের কাছে সত্য নিয়ে এসেছিলাম, কিন্তু তোমাদের অধিকাংশই সত্যকে অপছন্দ করতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই আয়াতটিকে উপস্থাপন করে তাদের ধ্বংসের কারণ হিসেবে: সত্যের বিরুদ্ধে তাদের একগুঁয়ে প্রতিরোধ।"
          },
          {
            "en": "The verse whose closing words he uses, 41:46, frames the whole matter: whoever does righteousness, it is for his own soul, and whoever does evil does so against it, and your Lord is not ever unjust to His servants. Read beside it, 43:76 is that rule seen at its end point. The evil was done against the self long before; in the Fire it is simply found where it was always going to land.",
            "bn": "যে আয়াত থেকে তিনি বাক্যাংশটি নেন, সেই ৪১:৪৬ পুরো বিষয়টার একটা কাঠামো দেয়: যে সৎকাজ করে, তা তার নিজের জন্য, আর যে মন্দ করে, তা তার নিজেরই বিরুদ্ধে। আর তোমার রব বান্দাদের প্রতি কখনো যুলমকারী নন। পাশাপাশি পড়লে ৪৩:৭৬ যেন সেই নিয়মেরই শেষ প্রান্ত। মন্দটা নিজের বিরুদ্ধে করা হয়েছিল অনেক আগেই। জাহান্নামে এসে তা শুধু সেখানেই পাওয়া যায়, যেখানে তার পৌঁছানোর কথা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Wa Ma Zalamnahum, Three Times",
          "bn": "ওয়ামা যালামনাহুম: তিন জায়গায়"
        },
        "p": [
          {
            "en": "The exact opening wa ma zalamnahum, We did not wrong them, occurs three times in the Qur'an. In 11:101, after the stories of destroyed towns, it is followed by but they wronged themselves. In 16:118, after what was forbidden to the Jews, it is followed by but they were wronging themselves. The third time is here. The same thought with Allah's name as subject recurs too, for instance in 9:70, 29:40 and 30:9: Allah would never wrong them, but they were wronging themselves.",
            "bn": "হুবহু ওয়ামা যালামনাহুম, আমি তাদের উপর যুলম করিনি, কুরআনে এসেছে তিনবার। ১১:১০১ আয়াতে, ধ্বংস হয়ে যাওয়া জনপদগুলোর কাহিনির পরে, এর পরেই আসে: বরং তারা নিজেরাই নিজেদের উপর যুলম করেছিল। ১৬:১১৮ আয়াতে, ইহুদিদের উপর যা হারাম করা হয়েছিল তার প্রসঙ্গে, পরে আসে: বরং তারা নিজেরাই নিজেদের উপর যুলম করছিল। আর তৃতীয়বার এই আয়াতে। আল্লাহর নাম উল্লেখ করে একই ভাবনা আরও কয়েক জায়গায় ফিরে এসেছে, যেমন ৯:৭০, ২৯:৪০ ও ৩০:৯ আয়াতে: আল্লাহ তাদের উপর যুলম করার নন, বরং তারা নিজেরাই নিজেদের উপর যুলম করছিল।"
          },
          {
            "en": "Set beside those, 43:76 has a difference that can be read straight off the text. The other verses name the object of the wrong, anfusahum, themselves. This verse does not; it says only that they were the wrongdoers, with the pronoun hum for weight. Al-Qurtubi and al-Muyassar both restore themselves in their glosses. At-Tabari does not: his gloss names the wrong as worship given to other than Allah, disbelief and denial of His oneness.",
            "bn": "ওই আয়াতগুলোর পাশে রাখলে ৪৩:৭৬-এর একটা পার্থক্য সরাসরি পাঠ থেকেই চোখে পড়ে। অন্য আয়াতগুলো যুলমের লক্ষ্যটাও বলে দেয়: আনফুসাহুম, নিজেদের। এই আয়াত তা বলে না। শুধু বলে, তারাই ছিল যালিম, আর জোর দেওয়ার জন্য সর্বনাম হুম। কুরতুবী ও মুয়াসসার দুজনেই নিজেদের ব্যাখ্যায় নিজেদের শব্দটা ফিরিয়ে আনেন। তাবারী তা করেন না। তাঁর ব্যাখ্যায় যুলমের নাম: আল্লাহকে বাদ দিয়ে অন্যের ইবাদত, কুফরি, আর তাঁর তাওহীদ অস্বীকার।"
          },
          {
            "en": "These are differences of emphasis, not a dispute; nothing in their texts sets either reading against the other. Elsewhere the Qur'an carries the same assurance into the scene of reckoning itself. In 18:49 the record is laid open, the criminals are fearful of what is in it, it leaves nothing small or great unrecorded, and the verse closes: your Lord does injustice to no one. In 50:29 Allah says on that Day: never will I be unjust to the servants.",
            "bn": "এগুলো জোরের পার্থক্য, কোনো মতবিরোধ নয়। তাঁদের লেখায় এমন কিছু নেই, যা এক পাঠকে অন্য পাঠের বিরুদ্ধে দাঁড় করায়। কুরআন অন্য জায়গায় একই আশ্বাস নিয়ে যায় হিসাবের দৃশ্যের ভেতরেও। ১৮:৪৯ আয়াতে আমলনামা খুলে রাখা হয়, অপরাধীরা তার ভেতরের কথায় ভয় পায়, ছোট-বড় কিছুই তাতে বাদ পড়েনি, আর আয়াত শেষ হয়: তোমার রব কারও উপর যুলম করেন না। ৫০:২৯ আয়াতে সেদিন আল্লাহ বলেন: আমি বান্দাদের প্রতি যুলমকারী নই।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden by Him Upon Himself",
          "bn": "নিজের উপর যা তিনি হারাম করেছেন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. Ibn Kathir's English abridgement does cite a report from al-Bukhari, but under 43:77 and about that verse, so it is left to its own place. There is, however, a general narration on Allah and injustice. It is not attached to this verse, and is brought here only because it speaks to the same theme. Muslim records it in his Sahih, number 2577, from Abu Dharr.",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে বুখারীর একটি বর্ণনা আছে বটে, কিন্তু তা ৪৩:৭৭ আয়াতের অধীনে, সেই আয়াত নিয়েই। তাই সেটা তার নিজের জায়গাতেই থাকুক। তবে আল্লাহ ও যুলম নিয়ে একটি সাধারণ বর্ণনা আছে। এ আয়াতের সঙ্গে তা যুক্ত নয়, এখানে আনা হলো শুধু একই বিষয়ে কথা বলে বলে। মুসলিম তাঁর সহীহ গ্রন্থে আবু যার (রাঃ) থেকে এটি বর্ণনা করেছেন, নম্বর ২৫৭৭।"
          },
          {
            "en": "In it the Prophet ﷺ relates from his Lord a long address. It opens: “O My servants, I have forbidden oppression for Myself and have made it forbidden amongst you, so do not oppress one another.” The narration then continues at length through further addresses, and near its end comes this, a separate excerpt: “O My servants, it is but your deeds that I record for you and then recompense you for. So let him who finds good, praise Allah, and let him who finds other than that blame no one but himself.”",
            "bn": "এতে নবী ﷺ তাঁর রবের পক্ষ থেকে একটি দীর্ঘ সম্বোধন বর্ণনা করেন। তার শুরু এই: “হে আমার বান্দারা, আমি নিজের উপর যুলম হারাম করেছি, আর তোমাদের মধ্যেও তা হারাম করেছি। সুতরাং তোমরা একে অন্যের উপর যুলম করো না।” এরপর বর্ণনাটি আরও অনেকগুলো সম্বোধন নিয়ে দীর্ঘ হয়েছে। শেষের দিকে আলাদা একটি অংশে আসে: “হে আমার বান্দারা, এ তো কেবল তোমাদের আমল, যা আমি তোমাদের জন্য গুনে রাখি, তারপর তার পুরো প্রতিদান দিই। সুতরাং যে কল্যাণ পায়, সে যেন আল্লাহর প্রশংসা করে, আর যে অন্য কিছু পায়, সে যেন নিজেকে ছাড়া আর কাউকে দোষ না দেয়।”"
          },
          {
            "en": "Muslim adds that Sa'id, a narrator in the chain, said that when Abu Idris al-Khawlani narrated this hadith he knelt upon his knees. The two halves of 43:76 and the two ends of this narration meet without needing commentary: Allah has forbidden injustice to Himself, and what a person meets at the end is the record of his own deeds. That is why the last instruction is about blame, and where it is to be laid.",
            "bn": "মুসলিম আরও উল্লেখ করেছেন, সনদের এক বর্ণনাকারী সাঈদ বলেছেন, আবু ইদরীস খাওলানী যখন এই হাদীস বর্ণনা করতেন, তখন হাঁটু গেড়ে বসে পড়তেন। ৪৩:৭৬-এর দুই ভাগ আর এই বর্ণনার দুই প্রান্ত কোনো ব্যাখ্যা ছাড়াই মিলে যায়। আল্লাহ নিজের উপর যুলম হারাম করেছেন, আর শেষে মানুষ যা পায় তা তার নিজের আমলেরই হিসাব। তাই শেষ নির্দেশটা দোষ নিয়ে: দোষটা কোথায় রাখতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Judgement Left With Allah Alone",
          "bn": "বিচারের ভার কেবল আল্লাহর"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes the criminals in the Fire, those its context names, as the text describes them, after the proof had reached them. It names no living person, group or community, and it licenses nothing against anyone alive: not contempt, not a verdict on who will end in the Fire, not harm of any kind. Who will be among those people is known to Allah alone, and the reader is not asked to sort others into them.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি জাহান্নামে থাকা অপরাধীদের বর্ণনা দেয়, প্রসঙ্গ যাদের কথা বলছে তাদের, ঠিক যেভাবে পাঠ তাদের বর্ণনা দেয়, তাদের কাছে প্রমাণ পৌঁছানোর পরে। আয়াতটি কোনো জীবিত মানুষ, দল বা সম্প্রদায়ের নাম নেয় না। জীবিত কারও বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না: না অবজ্ঞার, না কে জাহান্নামে যাবে সে রায় দেওয়ার, না কোনো রকম ক্ষতি করার। কারা ওই দলে থাকবে, তা শুধু আল্লাহই জানেন। অন্যদের ওই দলে ভাগ করে বসানোর দায়িত্ব পাঠককে দেওয়া হয়নি।"
          },
          {
            "en": "Nor is the verse about misfortune in this world. In every commentary fetched for it, its subject is the punishment of Hell, and its claim is about the justice of that punishment. It gives no ground for telling someone who is suffering that their suffering is a penalty they earned. The verse looks at a closed account. Its use for a living reader is to look at an account that is still open, and that account is the reader's own.",
            "bn": "এ আয়াত দুনিয়ার বিপদ-আপদ নিয়েও নয়। এর জন্য সংগৃহীত প্রতিটি তাফসীরে আয়াতের বিষয় জাহান্নামের আযাব, আর এর দাবি সেই আযাবের ন্যায্যতা নিয়ে। কষ্টে থাকা কাউকে এ কথা বলার কোনো ভিত্তি আয়াতটি দেয় না যে তার কষ্ট তারই কামানো শাস্তি। আয়াতটি তাকিয়ে আছে এমন এক হিসাবের দিকে, যা বন্ধ হয়ে গেছে। জীবিত পাঠকের কাজে তা লাগে তখন, যখন সে তাকায় এমন হিসাবের দিকে, যা এখনো খোলা। আর সেই হিসাবটা তার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Owning the Wrong Today",
          "bn": "আজই ভুলের দায় নেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di's phrase, what their hands sent forward, points at something still happening. Hands are sending things forward today, and the verse shows where that ends when the sending is never questioned. The Qur'an goes on in 43:77 to their cry, and in 43:78 to the truth they had been brought and disliked. There Ibn Kathir's English abridgement adds that they will blame themselves and feel regret when regret is of no benefit to them.",
            "bn": "সা'দীর কথা, তাদের হাত যা আগে পাঠিয়েছে, এমন কিছুর দিকে ইঙ্গিত করে যা এখনো চলছে। আজও হাত কিছু না কিছু আগে পাঠাচ্ছে। আর সেই পাঠানো নিয়ে কখনো প্রশ্ন না তুললে তা কোথায় গিয়ে শেষ হয়, আয়াতটি তা দেখায়। কুরআন এরপর ৪৩:৭৭-এ যায় তাদের আর্তনাদে, আর ৪৩:৭৮-এ সেই সত্যে, যা তাদের কাছে আনা হয়েছিল আর তারা অপছন্দ করেছিল। সেখানে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, তারা নিজেদেরই দোষ দেবে আর অনুতপ্ত হবে, এমন সময়ে যখন অনুতাপ তাদের কোনো কাজে আসবে না।"
          },
          {
            "en": "The same narration in Muslim, at a point between its opening and its close, holds the door that this verse shows shut. That separate line reads: “O My servants, you sin by night and by day, and I forgive all sins, so seek forgiveness of Me and I shall forgive you.” Owning the wrong now is the reverse of what the verse describes. It means saying, while it can still be mended, the wrong was mine, and turning to Him who forgives.",
            "bn": "মুসলিমের সেই একই বর্ণনায়, শুরু আর শেষের মাঝখানের এক জায়গায়, এমন একটা দরজার কথা আছে, যা এ আয়াতে বন্ধ দেখা যায়। আলাদা সেই অংশটি এই: “হে আমার বান্দারা, তোমরা রাতদিন ভুল করো, আর আমি সব গুনাহ মাফ করি। সুতরাং আমার কাছে ক্ষমা চাও, আমি তোমাদের ক্ষমা করব।” এখনই ভুলের দায় নেওয়া আয়াতের বর্ণিত পরিণতির ঠিক উল্টো। তার মানে, শুধরে নেওয়ার সময় থাকতেই বলা, ভুলটা আমার ছিল, আর যিনি ক্ষমা করেন তাঁর দিকে ফিরে আসা।"
          }
        ]
      }
    ]
  },
  "43:78": {
    "sections": [
      {
        "h": {
          "en": "Why They Will Remain",
          "bn": "কেন তারা থেকেই যাবে"
        },
        "p": [
          {
            "en": "The passage has turned from the Garden to the Fire. In 43:74 the criminals are in the punishment of Hell, abiding in it, and in 43:75 it is not lightened for them and they are in despair. The next verse, 43:76, studied in its own place, says that Allah did not wrong them. Then 43:77 gives their cry: O Malik, let your Lord put an end to us. The answer is short: you will remain. Our verse follows at once, seven Arabic words that give the reason.",
            "bn": "আলোচনা জান্নাত থেকে সরে এসেছে জাহান্নামে। ৪৩:৭৪ আয়াতে অপরাধীরা জাহান্নামের আযাবে, সেখানেই চিরকাল। ৪৩:৭৫ বলছে, সে আযাব তাদের জন্য হালকা করা হবে না, আর তারা সেখানে হতাশায় ডুবে থাকবে। পরের আয়াত ৪৩:৭৬, যার আলোচনা তার নিজের জায়গায় আছে, জানায় যে আল্লাহ তাদের উপর যুলম করেননি। তারপর ৪৩:৭৭ আয়াতে তাদের আর্তনাদ: হে মালিক, তোমার রব যেন আমাদের শেষ করে দেন। জবাব ছোট্ট: তোমরা থেকেই যাবে। ঠিক এর পরেই আমাদের আয়াত, আরবিতে সাতটি শব্দ, যা কারণটা বলে দেয়।"
          },
          {
            "en": "Al-Muyassar retells the exchange without pausing. These criminals, after Allah has made them enter Hell, call on Malik, the keeper of Hell: let your Lord make us die, so that we may rest from what we are in. Malik answers: you will remain, with no way out of it for you and no escape from it. Then, with no break, the paraphrase runs on: We brought you the truth and made it plain to you, but most of you disliked the truth the messengers brought.",
            "bn": "মুয়াসসার পুরো কথোপকথনটা এক টানে বলে যায়। আল্লাহ এই অপরাধীদের জাহান্নামে ঢোকানোর পর তারা জাহান্নামের রক্ষী মালিককে ডাকে: তোমার রব যেন আমাদের মৃত্যু দেন, যাতে এই অবস্থা থেকে একটু রেহাই পাই। মালিক জবাব দেন: তোমরা থেকেই যাবে, এখান থেকে বের হওয়ার কোনো পথ নেই, পালানোর কোনো জায়গাও নেই। তারপর কোনো বিরতি ছাড়াই ব্যাখ্যা এগিয়ে চলে: আমি তোমাদের কাছে সত্য নিয়ে এসেছিলাম, তা স্পষ্ট করেও দিয়েছিলাম। কিন্তু রাসূলগণ যে সত্য এনেছিলেন, তোমাদের অধিকাংশই তা অপছন্দ করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Malik's Words, or Allah's?",
          "bn": "মালিকের কথা, নাকি আল্লাহর?"
        },
        "p": [
          {
            "en": "Who says We had certainly brought you the truth? Al-Qurtubi sets out two possibilities and leaves both standing. It may be part of Malik's speech to them: you will remain in the Fire, because we brought you the truth in the world and you did not accept it. Or it may be Allah's own speech to them, meaning: We made the proofs plain to you and sent the messengers to you. On the first reading, the keeper of Hell completes his answer with its cause; on the second, the voice changes and Allah addresses them Himself.",
            "bn": "আমি তো তোমাদের কাছে সত্য নিয়ে এসেছিলাম, কথাটা কে বলছেন? কুরতুবী দুটি সম্ভাবনা তুলে ধরেন, কোনোটাকেই বাদ দেন না। হতে পারে এটি মালিকেরই কথার অংশ: তোমরা আগুনে থেকে যাবে, কারণ দুনিয়াতে আমরা তোমাদের কাছে সত্য নিয়ে এসেছিলাম, আর তোমরা তা গ্রহণ করোনি। আবার হতে পারে এটি তাদের প্রতি আল্লাহর নিজের বাণী। তখন অর্থ দাঁড়ায়: আমি তোমাদের সামনে দলিল-প্রমাণ স্পষ্ট করেছিলাম, তোমাদের কাছে রাসূলদের পাঠিয়েছিলাম। প্রথম পাঠে জাহান্নামের রক্ষী নিজের জবাবের সঙ্গে তার কারণটাও জুড়ে দেন। দ্বিতীয় পাঠে কণ্ঠ বদলে যায়, আল্লাহ নিজেই তাদের সম্বোধন করেন।"
          },
          {
            "en": "The other commentaries do not argue the point. Ibn Kathir's English abridgement says the reason for their doom is now given, their stubborn resistance to the truth, and introduces the verse with Allah says. As-Sa'di opens with a rebuke for what they had done and does not stop to name the speaker. At-Tabari and al-Baghawi gloss the verse as: We sent to you, O company of Quraysh, Our Messenger with the truth; at-Tabari names him, Muhammad ﷺ. For these two, those addressed are the Quraysh. Al-Qurtubi gives no preference, and neither do we.",
            "bn": "বাকি তাফসীরগুলো প্রশ্নটা নিয়ে তর্কে যায় না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এবার তাদের দুর্ভাগ্যের কারণ জানানো হচ্ছে: সত্যের বিরুদ্ধে তাদের একগুঁয়ে প্রতিরোধ। তারপর আয়াতটি আনে 'আল্লাহ বলেন' কথাটি দিয়ে। সা'দী শুরু করেন তাদের কৃতকর্মের জন্য ভর্ৎসনা দিয়ে, বক্তা কে তা আলাদা করে বলেন না। তাবারী ও বাগাভী আয়াতের ব্যাখ্যা দেন এভাবে: হে কুরাইশ সম্প্রদায়, আমি তোমাদের কাছে আমার রাসূলকে সত্যসহ পাঠিয়েছি। তাবারী তাঁর নামও বলেন: মুহাম্মাদ ﷺ। এ দুজনের ব্যাখ্যায় সম্বোধিত লোকেরা কুরাইশ। কুরতুবী কোনো একটিকে প্রাধান্য দেননি, আমরাও দিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought, and Then Made Plain",
          "bn": "নিয়ে আসা, তারপর খুলে বলা"
        },
        "p": [
          {
            "en": "Ji'nakum bil-haqq, literally We came to you with the truth, is glossed in two directions. At-Tabari and al-Baghawi read the coming as a sending: arsalna ilaykum rasulana, We sent Our Messenger to you. At-Tabari supports this with a report from as-Suddi, who says the truth meant is what Muhammad ﷺ brought. Al-Muyassar speaks of the truth the messengers brought, in the plural, so his gloss reaches past a single prophet. Al-Qurtubi's second reading holds both senses together: the proofs made plain, and the messengers sent.",
            "bn": "জি'নাকুম বিল-হাক্ক, শব্দে শব্দে: আমি তোমাদের কাছে সত্য নিয়ে এসেছি। এর ব্যাখ্যা গেছে দুই দিকে। তাবারী ও বাগাভী এখানে 'আসা'-কে পড়েন 'পাঠানো' অর্থে: আরসালনা ইলাইকুম রাসূলানা, আমি তোমাদের কাছে আমার রাসূলকে পাঠিয়েছি। তাবারী এর সমর্থনে সুদ্দীর একটি বর্ণনা আনেন। সুদ্দী বলেন, এখানে সত্য মানে মুহাম্মাদ ﷺ যা নিয়ে এসেছিলেন। মুয়াসসার বলে রাসূলগণের আনা সত্যের কথা, বহুবচনে, ফলে তার ব্যাখ্যা কোনো এক নবীতে আটকে থাকে না। কুরতুবীর দ্বিতীয় পাঠ দুটো অর্থই একসঙ্গে ধরে রাখে: প্রমাণ স্পষ্ট করা আর রাসূল পাঠানো।"
          },
          {
            "en": "Ibn Kathir's Arabic commentary takes the other direction and stacks three verbs: bayyannahu lakum wa waddahnahu wa fassarnahu, We made it clear to you, made it plain and explained it. His English abridgement gives the sense as explained clearly and in detail. The weight falls on clarity. What reached them was not a hint or a riddle. As-Sa'di adds what kind of truth it was: the truth that obliges you to follow it. Al-Qurtubi, on the word's second mention in the verse, names it as Islam and the religion of Allah.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে অন্য দিকটা ধরেন, পরপর তিনটি ক্রিয়া সাজিয়ে: বাইয়ান্নাহু লাকুম ওয়া ওয়াদ্দাহনাহু ওয়া ফাসসারনাহু, আমি তোমাদের জন্য তা পরিষ্কার করেছি, স্পষ্ট করেছি, ব্যাখ্যা করেছি। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে একই অর্থ: স্পষ্ট করে, বিস্তারিতভাবে বুঝিয়ে দেওয়া। জোরটা পড়ে স্পষ্টতার উপর। তাদের কাছে যা পৌঁছেছিল, তা কোনো ইঙ্গিত বা ধাঁধা ছিল না। সা'দী জানান সত্যটা কেমন: এমন সত্য, যা মেনে চলা তোমাদের উপর আবশ্যক করে দেয়। আর আয়াতে শব্দটি দ্বিতীয়বার যেখানে এসেছে, কুরতুবী সেখানে বলেন, এর মানে ইসলাম, আল্লাহর দীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Aktharakum: All, or the Leaders",
          "bn": "আকসারাকুম: সবাই, নাকি নেতারা"
        },
        "p": [
          {
            "en": "The second half opens with a word the commentators read differently: aktharakum, most of you. Al-Qurtubi reports from Ibn Abbas (RA) that it means but all of you, so that most here covers everyone addressed. He then records a second view, introduced only with it is said: that the many intended are the chiefs and leaders among them, and that as for the followers, they had no effect. On that reading the aversion the verse names is the aversion of those who led.",
            "bn": "দ্বিতীয় ভাগ শুরু হয় এমন এক শব্দে, যা তাফসীরকারেরা ভিন্ন ভিন্নভাবে পড়েছেন: আকসারাকুম, তোমাদের অধিকাংশ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর মানে: বরং তোমরা সবাই। অর্থাৎ এখানে 'অধিকাংশ' সম্বোধিত সবাইকেই ঘিরে নেয়। এরপর তিনি আরেকটি মত উল্লেখ করেন, শুধু 'বলা হয়েছে' কথাটি দিয়ে: এখানে অধিকাংশ বলতে বোঝানো হয়েছে তাদের সর্দার ও নেতাদের, আর অনুসারীদের ব্যাপারে বলা হয়েছে, তাদের কোনো প্রভাব ছিল না। সেই পাঠে আয়াত যে অপছন্দের কথা বলে, তা নেতৃত্বে থাকা লোকদের অপছন্দ।"
          },
          {
            "en": "At-Tabari and al-Muyassar keep the word as it stands, most. Ibn Kathir does not pause on it and goes straight to the natures of those addressed. The sources fetched for this verse do not settle between Ibn Abbas and the other view, so both stay. The closing words recur almost unchanged in 23:70, rather, he brought them the truth, but most of them, to the truth, are averse; there the Messenger brings it, here it is We, and the question of most or all is weighed in that verse's own study.",
            "bn": "তাবারী ও মুয়াসসার শব্দটি যেমন আছে তেমনই রাখেন: অধিকাংশ। ইবন কাসীর শব্দটিতে না থেমে সোজা চলে যান সম্বোধিত লোকদের স্বভাবের কথায়। এই আয়াতের জন্য সংগৃহীত সূত্রগুলো ইবন আব্বাস (রাঃ)-এর মত আর অন্য মতটির মধ্যে মীমাংসা করে না, তাই দুটিই রইল। শেষের কথাগুলো প্রায় হুবহু ফিরে আসে ২৩:৭০ আয়াতে: বরং সে তাদের কাছে সত্য নিয়ে এসেছে, কিন্তু তাদের অধিকাংশই সত্যকে অপছন্দ করে। সেখানে সত্য নিয়ে আসেন রাসূল, এখানে 'আমি'। আর অধিকাংশ নাকি সবাই, সে প্রশ্নের বিচার হয়েছে সেই আয়াতের নিজের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Natures That Would Not Accept",
          "bn": "যে স্বভাব মেনে নেয়নি"
        },
        "p": [
          {
            "en": "Karihun, averse, is the verse's last word, and Ibn Kathir unfolds it slowly. But your natures, he writes, did not accept it and did not turn towards it. His word is sajaya, which his English abridgement renders as your nature. What he describes is not one bad decision but a settled bent of character, so that the truth, though explained clearly and in detail, found nowhere to settle. His gloss moves the problem away from the message and onto those who heard it.",
            "bn": "আয়াতের শেষ শব্দ কারিহূন, অপছন্দকারী। ইবন কাসীর ধীরে ধীরে এর ভাঁজ খোলেন। তিনি লেখেন: বরং তোমাদের স্বভাব তা গ্রহণ করত না, তার দিকে এগিয়েও যেত না। তাঁর শব্দটি সাজায়া, তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে যার অনুবাদ 'তোমাদের স্বভাব'। তিনি যা বর্ণনা করছেন, তা একটা ভুল সিদ্ধান্ত নয়। চরিত্রের গভীরে বসে যাওয়া এক ঝোঁক, যার কারণে সত্য যতই স্পষ্ট আর বিস্তারিতভাবে বোঝানো হোক, দাঁড়ানোর জায়গা পায়নি। তাঁর ব্যাখ্যা সমস্যাটাকে বার্তা থেকে সরিয়ে শ্রোতাদের উপর রাখে।"
          },
          {
            "en": "Then the gloss turns from what those natures failed to do to what they did instead, in three clauses. They yielded to falsehood and held it in honour. They stood in the way of the truth and refused it. And they hated its people. The order repays slow reading. Yielding to falsehood comes before obstructing the truth, and dislike of the truth ends as hatred of those who carry it. In his description an aversion that began inside a person does not stay there; it becomes a stance towards others.",
            "bn": "এরপর ব্যাখ্যাটা ঘুরে যায়। সেই স্বভাব কী করেনি, তা ছেড়ে এবার আসে সে কী করেছে, তিনটি বাক্যাংশে। বাতিলের সামনে মাথা নুইয়েছে, তাকে সম্মানের আসনে বসিয়েছে। সত্যের পথ আগলে দাঁড়িয়েছে, সত্যকে প্রত্যাখ্যান করেছে। আর সত্যের অনুসারীদের ঘৃণা করেছে। ক্রমটা ধীরে পড়ার মতো। বাতিলের কাছে নতি স্বীকার আগে, সত্যের পথে বাধা তার পরে। আর সত্যের প্রতি অপছন্দ শেষ হয় সত্য বহনকারী মানুষের প্রতি ঘৃণায়। তাঁর বর্ণনায় যে অপছন্দ মনের ভেতরে জন্মায়, তা ভেতরে থেমে থাকে না, অন্যদের প্রতি একটা অবস্থান হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Had You Followed It",
          "bn": "যদি মেনে চলতে"
        },
        "p": [
          {
            "en": "As-Sa'di draws the two halves of the verse into one conditional. The truth that came obliged them to follow it, and fa-law tabi'tumuhu, had you followed it, la-fuztum wa sa'idtum, you would have succeeded and been happy. But most of you were averse to the truth, he goes on, and for that reason you became wretched, shaqitum, with a wretchedness after which there is no happiness. Two outcomes stood open, and what divided them was how the truth was received when it came.",
            "bn": "সা'দী আয়াতের দুই ভাগকে একটি শর্তবাক্যে বেঁধে দেন। যে সত্য এসেছিল, তা মেনে চলা তাদের উপর আবশ্যক ছিল। ফালাও তাবি'তুমূহু, যদি তোমরা তা মেনে চলতে, লাফুযতুম ওয়া সাইদতুম, তবে সফল হতে, সুখী হতে। কিন্তু তোমাদের অধিকাংশই সত্যকে অপছন্দ করতে, তিনি লেখেন, আর সে কারণেই তোমরা হতভাগা হয়েছ, শাকীতুম, এমন দুর্ভাগ্যে যার পরে আর কোনো সুখ নেই। দুটি পরিণতিই খোলা ছিল। তাদের আলাদা করেছে একটাই জিনিস: সত্য যখন এল, তাকে কীভাবে গ্রহণ করা হলো।"
          },
          {
            "en": "Ibn Kathir's Arabic ends on the other outcome, and speaks to them directly: fa-'udu 'ala anfusikum bil-malama, so turn the blame back on yourselves, wa-ndamu haythu la tanfa'ukum an-nadama, and regret where regret will not benefit you. His English abridgement puts this as a report of what they will do. Placed beside as-Sa'di's conditional, the line shows the same moment from its far side. The blame at last lands where it belongs, but it lands, with the regret, where neither can change anything.",
            "bn": "ইবন কাসীরের আরবি তাফসীর শেষ হয় অন্য পরিণতিটার কথায়, আর সরাসরি তাদের উদ্দেশ করে: ফা'ঊদূ আলা আনফুসিকুম বিল-মালামা, এবার দোষ নিজেদের ঘাড়েই ফিরিয়ে নাও; ওয়ানদামূ হাইসু লা তানফা'উকুমুন-নাদামা, আর আফসোস করো সেখানে, যেখানে আফসোস কোনো কাজে আসবে না। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা আসে তাদের সম্পর্কে বিবরণ হিসেবে: তারা নিজেদের দোষ দেবে, আফসোস করবে। সা'দীর শর্তবাক্যের পাশে রাখলে এ লাইন একই মুহূর্তকে দেখায় উল্টো দিক থেকে। দোষ শেষ পর্যন্ত ঠিক জায়গাতেই পড়ে, কিন্তু আফসোসের সঙ্গে সে পড়ে এমন জায়গায়, যেখানে কোনোটাই আর কিছু বদলাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden Ringed by Dislikes",
          "bn": "অপছন্দের বেড়ায় ঘেরা জান্নাত"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. Ibn Kathir's English abridgement does cite a report from al-Bukhari in this passage, but under 43:77 and about that verse, so it is left to its own place. There is a general narration that speaks to the theme. No commentator fetched here attaches it to this verse, and it is brought only for what it shares with it. Al-Bukhari records it in his Sahih, number 6487, from Abu Hurayrah (RA).",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এই অংশে বুখারীর একটি বর্ণনা আছে ঠিকই, তবে তা ৪৩:৭৭ আয়াতের অধীনে, সেই আয়াত নিয়েই। তাই সেটা তার নিজের জায়গাতেই থাকুক। বিষয়ের দিক থেকে কাছাকাছি একটি সাধারণ বর্ণনা অবশ্য আছে। এখানে সংগৃহীত কোনো তাফসীরকার একে এ আয়াতের সঙ্গে যুক্ত করেননি, আনা হলো শুধু বিষয়ের মিলের কারণে। বুখারী তাঁর সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে এটি বর্ণনা করেছেন, নম্বর ৬৪৮৭।"
          },
          {
            "en": "Allah's Messenger ﷺ said, “The (Hell) Fire is surrounded by all kinds of desires and passions, while Paradise is surrounded by all kinds of disliked undesirable things.” The Arabic word for those disliked things is al-makarih, from the same root, k-r-h, as karihun, the last word of our verse. That link is our own observation; the commentators do not make it. It is there in the letters, and it changes how the verse can be read.",
            "bn": "আল্লাহর রাসূল ﷺ বলেছেন, “জাহান্নাম ঘিরে রাখা হয়েছে নানা রকম কামনা-বাসনা দিয়ে, আর জান্নাত ঘিরে রাখা হয়েছে নানা রকম অপছন্দের, অপ্রিয় জিনিস দিয়ে।” ওই অপছন্দের জিনিসগুলোর আরবি শব্দ আল-মাকারিহ। এর ধাতু ক-র-হ, আর আমাদের আয়াতের শেষ শব্দ কারিহূনের ধাতুও সেটাই। এই যোগসূত্র আমাদের নিজেদের পর্যবেক্ষণ, তাফসীরকারদের কথা নয়। তবে অক্ষরগুলোর মধ্যেই তা আছে, আর আয়াতটি পড়ার ধরন এতে বদলে যেতে পারে।"
          },
          {
            "en": "Set beside the verse, the narration shows why dislike is a poor guide. The way to the Garden is lined with what the self would rather avoid, and the way to the Fire with what it wants. Whoever lets dislike decide will keep finding the truth on the side they turn from. The verse describes people for whom that habit became a nature. The narration tells everyone that the habit is possible, and that the road runs through the dislike, not around it.",
            "bn": "আয়াতের পাশে রাখলে বর্ণনাটি বুঝিয়ে দেয়, অপছন্দ কেন ভালো পথপ্রদর্শক নয়। জান্নাতের পথের দুপাশে সেসব জিনিস, যা থেকে মন দূরে থাকতে চায়। আর জাহান্নামের পথের দুপাশে সেসব, যা মন চায়। যে অপছন্দকে সিদ্ধান্ত নিতে দেয়, সে বারবার সত্যকে পাবে ঠিক সেই দিকে, যেদিক থেকে সে মুখ ফেরায়। আয়াতটি এমন মানুষের কথা বলে, যাদের কাছে এই অভ্যাস স্বভাব হয়ে গিয়েছিল। আর বর্ণনাটি সবাইকে জানিয়ে দেয়, এই অভ্যাস যে কারও হতে পারে, আর পথটা অপছন্দকে পাশ কাটিয়ে নয়, তার ভেতর দিয়েই এগোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene That Licenses Nothing",
          "bn": "যে দৃশ্য কোনো ছাড়পত্র দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: people in the Fire being told why they are there, or, in at-Tabari's and al-Baghawi's framing, the Quraysh to whom the Messenger was sent, most of whom disliked what he brought. It licenses nothing against any living person or community. It gives no one the right to call an opponent averse to the truth, or to treat disagreement with oneself as aversion to Allah's truth. The verdict on hearts is Allah's alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: জাহান্নামের অধিবাসীদের জানানো হচ্ছে তারা কেন সেখানে। অথবা তাবারী ও বাগাভীর ব্যাখ্যায়, সেই কুরাইশদের কথা, যাদের কাছে রাসূল প্রেরিত হয়েছিলেন আর যাদের অধিকাংশ তাঁর আনা বার্তা অপছন্দ করেছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিপক্ষকে সত্য-অপছন্দকারী বলে দাগিয়ে দেওয়ার, কিংবা নিজের সঙ্গে দ্বিমতকে আল্লাহর সত্যের প্রতি বিরাগ বলে ধরে নেওয়ার অধিকারও কাউকে দেয় না। অন্তরের বিচার কেবল আল্লাহর।"
          },
          {
            "en": "The Qur'an itself shows how the averse are to be met. In 11:28 Nuh (AS) asks his people: should we force it upon you while you are averse to it? The word there is the same, karihun. The truth is set out, made clear and argued for, but it is not forced on a heart that refuses it. That is why 43:78 is an account of what people did with what reached them, and why its verdict belongs to Allah, not to us.",
            "bn": "যারা অপছন্দ করে, তাদের সামনে কীভাবে দাঁড়াতে হয়, কুরআন নিজেই তা দেখায়। ১১:২৮ আয়াতে নূহ (আঃ) তাঁর কওমকে বলেন: তোমরা যখন তা অপছন্দ করছ, তখন কি আমরা তা তোমাদের উপর চাপিয়ে দেব? সেখানেও শব্দটি একই, কারিহূন। সত্য তুলে ধরা হয়, স্পষ্ট করা হয়, যুক্তি দিয়ে বোঝানো হয়, কিন্তু যে মন তা ফিরিয়ে দেয়, তার উপর জোর করে চাপানো হয় না। তাই ৪৩:৭৮ হলো মানুষ নিজের কাছে পৌঁছানো সত্য নিয়ে কী করেছে তার বিবরণ। আর এর রায় আল্লাহর, আমাদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When a True Word Stings",
          "bn": "সত্য কথা যখন গায়ে লাগে"
        },
        "p": [
          {
            "en": "What the verse leaves with its reader is a question about the self. The people it describes were not short of information. On every gloss fetched here the truth came, and came clearly; Ibn Kathir's three verbs leave no room for a plea of confusion. The failure lay in the welcome. That is uncomfortable to read, because the same failure is open to anyone who has heard a true word and found it unwelcome: a correction, a reminder, a duty that interrupts a plan.",
            "bn": "আয়াতটি পাঠকের হাতে যা রেখে যায়, তা নিজেকে নিয়ে একটা প্রশ্ন। যাদের কথা এখানে, তাদের জানার কোনো ঘাটতি ছিল না। এখানে সংগৃহীত প্রতিটি ব্যাখ্যায় সত্য এসেছিল, আর স্পষ্ট হয়েই এসেছিল। ইবন কাসীরের তিনটি ক্রিয়ার পর 'বুঝিনি' বলার কোনো সুযোগ থাকে না। গলদ ছিল গ্রহণ করায়। পড়তে অস্বস্তি লাগে, কারণ একই গলদ হতে পারে যে কারও, যে কোনো সত্য কথা শুনে তাকে অপ্রিয় মনে করেছে: কোনো সংশোধন, কোনো উপদেশ, কিংবা এমন কোনো দায়িত্ব যা নিজের পরিকল্পনায় বাধা দেয়।"
          },
          {
            "en": "Ibn Kathir's sequence is also a warning about how such dislike grows. It begins as not accepting and not turning towards, which can pass for indifference. Left alone, it becomes honouring what is false, standing in the way of what is true, and at last resenting those who speak it. When a true word stings, the question is not whether I like it but whether it is true. As-Sa'di's conditional, had you followed it, is still open for the living. The verse is read now, while following is still possible.",
            "bn": "ইবন কাসীরের ক্রমটা আরেকটা সতর্কবার্তাও দেয়: এমন অপছন্দ কীভাবে বেড়ে ওঠে। শুরুতে তা শুধু গ্রহণ না করা, সত্যের দিকে না এগোনো, যা দেখতে নিছক উদাসীনতার মতো। ফেলে রাখলে তা হয়ে দাঁড়ায় বাতিলকে সম্মান করা, সত্যের পথ আটকানো, আর শেষে সত্য যারা বলে তাদের প্রতি বিদ্বেষ। সত্য কথা যখন গায়ে লাগে, প্রশ্নটা তখন এই নয় যে আমার ভালো লাগছে কি না, বরং কথাটা সত্য কি না। সা'দীর শর্তবাক্য, যদি তোমরা মেনে চলতে, জীবিতদের জন্য এখনো খোলা। আয়াতটি পড়া হচ্ছে এখন, যখন মেনে চলার সুযোগ এখনো আছে।"
          }
        ]
      }
    ]
  },
  "43:80": {
    "sections": [
      {
        "h": {
          "en": "Unheard, or So They Supposed",
          "bn": "তারা ভেবেছিল কেউ শোনে না"
        },
        "p": [
          {
            "en": "The passage before this verse stands at the edge of Hell. In 43:74 to 43:78 the criminals call on Malik, the keeper of Hell in Ibn Kathir's gloss, to have their Lord finish them, and are told they will remain, because the truth came to them and most of them hated it. 43:79 then turns to the deniers in this world: have they settled on a plan? Allah too is settling. The abridged English Ibn Kathir reads what follows as said in refutation of them.",
            "bn": "এ আয়াতের ঠিক আগের অংশটা জাহান্নামের কিনারায় দাঁড়িয়ে। ৪৩:৭৪ থেকে ৪৩:৭৮ আয়াতে অপরাধীরা মালিককে ডাকে, যাকে ইবন কাসীর জাহান্নামের রক্ষী বলে চিনিয়ে দেন। তারা চায়, তার রব যেন তাদের শেষ করে দেন। জবাব আসে, তোমরা এখানেই থাকবে। তারপর কারণটাও বলা হয়: তাদের কাছে সত্য আনা হয়েছিল, কিন্তু তাদের বেশির ভাগ সেটা অপছন্দ করত। ৪৩:৭৯ আয়াত আবার দুনিয়ার অস্বীকারকারীদের দিকে ফেরে। জিজ্ঞেস করে, তারা কি কোনো পরিকল্পনা পাকা করে ফেলেছে? জবাব দেয়, আল্লাহও পাকা করছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে এর পরের কথাগুলো তাদের খণ্ডন হিসেবেই এসেছে।"
          },
          {
            "en": "Then the verse itself: am yahsabuna anna la nasma'u sirrahum wa najwahum; bala wa rusuluna ladayhim yaktubun. Or do they think that We do not hear their secret and their private counsel? Yes, and Our messengers are with them, writing. Eleven Arabic words: a question, a short answer, and a clause that adds witnesses. The verse before dealt with what the deniers decided. This verse goes beneath the decision, to the talk that produced it and the thoughts behind the talk.",
            "bn": "এবার আয়াতটি: আম ইয়াহসাবূনা আন্না লা নাসমাউ সিররাহুম ওয়া নাজওয়াহুম; বালা ওয়া রুসুলুনা লাদাইহিম ইয়াকতুবূন। তারা কি মনে করে, আমি তাদের গোপন কথা আর চুপিচুপি পরামর্শ শুনি না? অবশ্যই শুনি, আর আমার দূতেরা তাদের কাছে থেকে লিখে চলেছে। আরবিতে ১১টি শব্দ। গঠনটা এমন: প্রশ্ন, ছোট্ট জবাব, তারপর সাক্ষী যোগ করা একটা বাক্যাংশ। আগের আয়াতের বিষয় ছিল অস্বীকারকারীরা কী সিদ্ধান্ত নিল। এ আয়াত সিদ্ধান্তের নিচে নেমে যায়। যে আলাপ থেকে সিদ্ধান্ত জন্মাল, আর আলাপের পেছনে যে চিন্তা ছিল, সেখানে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Sirr Ends and Najwa Begins",
          "bn": "সির আর নাজওয়ার সীমারেখা"
        },
        "p": [
          {
            "en": "At-Tabari takes both words as speech. His paraphrase: do these who associate partners with Allah suppose that We do not hear what they hid from people of their talk, and what they consulted on among themselves and confided to one another, leaving others out? On this reading sirr is speech kept back from people at large, and najwa is speech passed around inside a closed circle. In the answer he joins them again: We know what they confided among themselves and what they hid from people of the secret of their talk.",
            "bn": "তাবারী দুটো শব্দকেই কথা হিসেবে পড়েন। তাঁর ব্যাখ্যা: আল্লাহর সঙ্গে শরিককারী এই লোকেরা কি ভাবে, মানুষের কাছ থেকে নিজেদের যে কথা তারা লুকিয়েছে, আর নিজেদের মধ্যে যে বিষয়ে পরামর্শ করেছে ও অন্যদের বাদ দিয়ে কানাকানি করেছে, তা আমি শুনি না? এ পাঠে সির হলো সাধারণ মানুষের কাছ থেকে আড়াল করা কথা। আর নাজওয়া হলো একটা বন্ধ গণ্ডির ভেতরে চালাচালি হওয়া কথা। জবাবের ব্যাখ্যায় এসে তিনি দুটোকে আবার এক করে দেন: তারা নিজেদের মধ্যে যা কানাকানি করেছে, আর মানুষের কাছ থেকে যে গোপন কথা লুকিয়েছে, সবই আমি জানি।"
          },
          {
            "en": "Al-Qurtubi moves the sirr inward. It is ma yusirrunahu fi anfusihim, what they conceal within themselves, while the najwa is what they confide to one another. The Muyassar uses the same pair of phrases almost word for word. Al-Baghawi words it differently: what they conceal from others, and what they confide among themselves. His definition of the secret turns on who is kept out, which brings him closer to at-Tabari than to al-Qurtubi. Read side by side, the three already differ on whether a sirr has to be spoken at all.",
            "bn": "কুরতুবী সিরকে ভেতরের দিকে সরিয়ে আনেন। তাঁর মতে সির হলো মা ইউসিররূনাহু ফী আনফুসিহিম, যা তারা নিজেদের মনের ভেতরে লুকিয়ে রাখে। আর নাজওয়া হলো যা তারা একে অন্যের কাছে চুপিচুপি বলে। মুয়াসসার প্রায় হুবহু একই দুটো বাক্যাংশ ব্যবহার করে। বাগাভীর ভাষা আলাদা: যা তারা অন্যদের কাছ থেকে লুকায়, আর যা নিজেদের মধ্যে কানাকানি করে। তাঁর সংজ্ঞায় গোপন কথার পরিচয় ঠিক হয় কাকে বাইরে রাখা হলো তা দিয়ে। এ দিক থেকে তিনি কুরতুবীর চেয়ে তাবারীর কাছাকাছি। তিনজনকে পাশাপাশি রাখলেই দেখা যায়, সির মুখে উচ্চারিত হওয়া জরুরি কি না, সে প্রশ্নে তাঁদের মধ্যে পার্থক্য আছে।"
          },
          {
            "en": "As-Sa'di draws the line most sharply. The sirr is what they never put into words; it is a secret in their hearts. The najwa is their hidden speech, whispered among themselves. The first covers thought never voiced, the second words voiced but kept low. Ibn Kathir goes another way. His gloss on the pair is sirrahum wa 'alaniyatahum, their secret and their open talk, and the abridged English gives it as what they say secretly and openly. On his reading the verse spans everything, hidden and public alike.",
            "bn": "সবচেয়ে স্পষ্ট রেখা টানেন সা'দী। তাঁর মতে সির হলো যা তারা কখনো মুখে আনেনি, যা তাদের অন্তরে লুকানো এক গোপন কথা। আর নাজওয়া হলো তাদের চাপা কথা, যা তারা একে অন্যের কানে কানে বলে। তাহলে প্রথম শব্দ ধরছে না-বলা চিন্তাকে, দ্বিতীয়টা ধরছে বলা কিন্তু নিচু করে রাখা কথাকে। ইবন কাসীর একেবারে অন্য পথে যান। শব্দ দুটোর ব্যাখ্যায় তিনি বলেন সিররাহুম ওয়া আলানিয়াতাহুম, তাদের গোপন ও প্রকাশ্য কথা। সংক্ষিপ্ত ইংরেজি সংস্করণেও আছে: যা তারা গোপনে ও খোলাখুলি বলে। তাঁর পাঠে আয়াতটি গোপন আর প্রকাশ্য, সবকিছুকেই ঘিরে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guess That Became Permission",
          "bn": "যে অনুমান ছাড়পত্র হয়ে গেল"
        },
        "p": [
          {
            "en": "The verb is yahsabun, and at-Tabari glosses it with yazunnu: do they suppose, do they reckon. As-Sa'di says how they arrived at the supposition, bi-jahlihim wa zulmihim, through their ignorance and their wrongdoing. At-Tabari then spells out what the supposition was for. They thought We do not hear, fa-la nu'aqibuhum 'alayhi li-khafa'ihi 'alayna: so that We would not punish them for it, since it was hidden from Us. In his reading the mistake about hearing was really a mistake about consequence. What they hoped went unheard, they hoped would also go unanswered.",
            "bn": "ক্রিয়াটি ইয়াহসাবূন, আর তাবারী এর অর্থ দেন ইয়াযুন্নু দিয়ে: তারা কি ধারণা করে, তারা কি হিসাব কষে রেখেছে। এ ধারণায় তারা কীভাবে পৌঁছাল, সা'দী তা বলেন: বিজাহলিহিম ওয়া যুলমিহিম, নিজেদের অজ্ঞতা আর অন্যায়ের কারণে। তারপর তাবারী খুলে বলেন, এ ধারণার উদ্দেশ্য কী ছিল। তারা ভেবেছিল আমি শুনি না, ফালা নুআকিবুহুম আলাইহি লিখাফাইহি আলাইনা: ফলে আমি সে জন্য তাদের শাস্তি দেব না, কারণ বিষয়টা আমার কাছে অজানা থেকে গেছে। তাঁর পাঠে শোনা নিয়ে ভুলটা আসলে পরিণাম নিয়ে ভুল। যা কেউ শুনবে না বলে তারা আশা করেছিল, তার কোনো জবাবদিহিও হবে না বলে আশা করেছিল।"
          },
          {
            "en": "As-Sa'di makes the same link from the other end. It was for this reason, he says, that they pressed on into acts of disobedience, supposing that these carried no consequence and no requital for whatever of them was hidden. The supposition did not stay an opinion about what Allah can hear; it turned into licence. Read together, the two show a chain: what a person believes is unheard, he comes to treat as beyond account, and what he treats as beyond account, he goes on to do. The verse's question breaks the chain at its first link.",
            "bn": "সা'দী একই সংযোগ টানেন উল্টো দিক থেকে। তিনি বলেন, এ কারণেই তারা নাফরমানির কাজে এগিয়ে গেছে। ভেবেছে, এসবের কোনো দায় নেই, আর যা গোপনে ঘটে তার কোনো প্রতিদানও নেই। অর্থাৎ ধারণাটা আল্লাহ কী শোনেন সে বিষয়ে নিছক মত হয়ে থাকেনি, ছাড়পত্র হয়ে গেছে। দুজনকে একসঙ্গে পড়লে একটা শিকল চোখে পড়ে। মানুষ যা অশ্রুত বলে বিশ্বাস করে, তাকে হিসাবের বাইরে ধরে নেয়। আর যা হিসাবের বাইরে ধরে নেয়, তা করেই চলে। আয়াতের প্রশ্নটা শিকলের প্রথম কড়াতেই আঘাত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bala: Hearing, Then Knowing",
          "bn": "বালা: শোনা, তারপর জানা"
        },
        "p": [
          {
            "en": "The answer opens with one word, bala, which the translation gives as Yes, We do. The commentators fill it out. Al-Qurtubi, al-Baghawi and the Muyassar each write it the same way: bala nasma'u wa na'lamu, yes, We hear and We know. At-Tabari puts the reply in terms of knowledge alone: bal nahnu na'lamu, rather We know what they confided among themselves. As-Sa'di does the same, We know their secret and their private talk, and Ibn Kathir says, We know what they are engaged in. None of them leaves the answer at hearing.",
            "bn": "জবাব শুরু হয় একটি শব্দে, বালা, অনুবাদে যার অর্থ: অবশ্যই শুনি। তাফসীরকারেরা কথাটা পূর্ণ করে দেন। কুরতুবী, বাগাভী আর মুয়াসসার একইভাবে লেখেন: বালা নাসমাউ ওয়া না'লামু, অবশ্যই আমি শুনি এবং জানি। তাবারী জবাবটা দেন শুধু জ্ঞানের ভাষায়: বাল নাহনু না'লামু, বরং তারা নিজেদের মধ্যে যা কানাকানি করেছে আমি তা জানি। সা'দীও তাই বলেন, আমি তাদের গোপন কথা আর কানাকানি জানি। ইবন কাসীর বলেন, তারা যে অবস্থায় আছে আমি তা জানি। কেউই জবাবটাকে শুধু শোনায় থামিয়ে রাখেননি।"
          },
          {
            "en": "That addition matters beside the readings of sirr. If the secret is a thought never spoken, as as-Sa'di has it, then there is no sound to hear, and only knowledge reaches it. If it is whispered speech, as at-Tabari has it, then hearing reaches it directly. The commentators' pairing of hear and know covers both cases, so the answer holds on any reading of sirr. Then the verse adds a second line of witness.",
            "bn": "সিরের পাঠগুলোর পাশে রাখলে বোঝা যায়, এই যোগ কেন জরুরি। সা'দীর মতো যদি গোপন কথা হয় এমন চিন্তা যা কখনো উচ্চারিত হয়নি, তাহলে শোনার মতো কোনো আওয়াজই নেই, সেখানে পৌঁছায় কেবল জ্ঞান। আর তাবারীর মতো যদি তা হয় চাপা গলার কথা, তাহলে শোনাই সরাসরি সেখানে পৌঁছে যায়। শোনা আর জানা, দুটোকে জোড়া দিয়ে তাফসীরকারেরা দুই অবস্থাই ঢেকে দেন। ফলে সিরের যে পাঠই নেওয়া হোক, জবাবটা টিকে থাকে। তারপর আয়াতে আরেক সারি সাক্ষী যোগ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Scribes Who Stay Beside Them",
          "bn": "পাশে থাকা লেখক ফেরেশতা"
        },
        "p": [
          {
            "en": "Wa rusuluna ladayhim yaktubun: and Our messengers are with them, writing. The messengers here are not prophets. At-Tabari's paraphrase is hafazatuna, Our guardians, and he relays from as-Suddi a single word for them, al-hafaza, the guardian angels. Al-Baghawi says they are from the angels, meaning the hafaza. The Muyassar calls them al-mala'ika al-kiram al-hafaza, the noble guardian angels, and as-Sa'di the noble angels. On ladayhim, at-Tabari says it means 'indahum, with them, and relays the same gloss from Qatada: they are near, not observing from somewhere else.",
            "bn": "ওয়া রুসুলুনা লাদাইহিম ইয়াকতুবূন: আর আমার দূতেরা তাদের কাছে থেকে লিখে চলেছে। এখানে দূত মানে নবী নন। তাবারীর ব্যাখ্যায় তারা হাফাযাতুনা, আমার রক্ষী ফেরেশতারা। সুদ্দী থেকে তিনি তাদের জন্য একটিমাত্র শব্দ বর্ণনা করেন: আল-হাফাযা, রক্ষী ফেরেশতা। বাগাভী বলেন, তারা ফেরেশতাদের মধ্য থেকে, অর্থাৎ হাফাযা। মুয়াসসার তাদের বলে আল-মালাইকাতুল কিরাম আল-হাফাযা, সম্মানিত রক্ষী ফেরেশতা। সা'দী বলেন সম্মানিত ফেরেশতা। লাদাইহিম শব্দের অর্থ তাবারী দেন ইনদাহুম, তাদের কাছে। কাতাদা থেকেও তিনি একই ব্যাখ্যা আনেন। তারা কাছেই আছে, দূরে কোথাও বসে দেখছে না।"
          },
          {
            "en": "What they write differs by commentator. At-Tabari keeps to the verse's subject, speech: they write what the deniers uttered in their talk. Ibn Kathir widens the record to deeds, the angels write their actions, small and great. The Muyassar says everything they did. Al-Qurtubi and the Muyassar both use the phrase yaktubuna 'alayhim, they write against them, so the record is evidence, not a neutral diary. Al-Baghawi and Ibn Kathir introduce the angels with aydan, also: a second witness beside Allah's own knowing.",
            "bn": "তারা কী লেখে, সে বিষয়ে তাফসীরকারদের কথা এক রকম নয়। তাবারী আয়াতের বিষয়েই থাকেন, আর বিষয়টা কথা। অস্বীকারকারীরা যা উচ্চারণ করেছে, আলাপে যা বলেছে, ফেরেশতারা তা লেখে। ইবন কাসীর লেখার পরিধি আমল পর্যন্ত বাড়িয়ে দেন: ফেরেশতারা তাদের ছোট-বড় সব আমল লিখে রাখে। মুয়াসসার বলে, তারা যা কিছু করেছে সবই। কুরতুবী আর মুয়াসসার দুজনেই বলেন ইয়াকতুবূনা আলাইহিম, তাদের বিরুদ্ধে লেখে। তাই এ খাতা নিরপেক্ষ দিনলিপি নয়, বরং পেশ করার মতো প্রমাণ। বাগাভী আর ইবন কাসীর ফেরেশতাদের কথা আনেন আইদান শব্দ দিয়ে, অর্থাৎ এরাও। আল্লাহর নিজের জানার পাশে এ হলো দ্বিতীয় সাক্ষী।"
          },
          {
            "en": "As-Sa'di carries the record forward to its use. The angels write all that the deniers did, and it will be kept against them until they arrive at the Day of Resurrection; there they will find what they did set out before them, and your Lord wrongs no one. Read with that last clause, the writing does not suggest that anything could slip past Allah. It means the reckoning will rest on a record the person judged sees for himself, and that nothing is charged to anyone that he did not do.",
            "bn": "সা'দী খাতাটাকে তার ব্যবহারের জায়গা পর্যন্ত নিয়ে যান। অস্বীকারকারীরা যা করেছে, ফেরেশতারা সব লেখে। কিয়ামতে পৌঁছানো পর্যন্ত তা তাদের বিরুদ্ধে সংরক্ষিত থাকবে। সেখানে তারা নিজেদের কাজ সামনে হাজির পাবে, আর আপনার রব কারও প্রতি জুলুম করেন না। তাঁর শেষ বাক্যাংশের আলোয় পড়লে বোঝা যায়, লেখার মানে এই নয় যে আল্লাহর কাছ থেকে কিছু ফসকে যেতে পারে। এর মানে, হিসাব দাঁড়াবে এমন এক দলিলের ওপর, যা বিচারাধীন মানুষ নিজের চোখে দেখবে। আর কারও ঘাড়ে এমন কিছু চাপানো হবে না, যা সে করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Between the Ka'bah and Its Curtains",
          "bn": "কাবা আর তার গিলাফের মাঝে"
        },
        "p": [
          {
            "en": "At-Tabari mentions, with the word dhukira, that the verse came down about three men who disputed whether Allah hears His servants. His chain ends with Muhammad ibn Ka'b al-Qurazi, who says: while three men were between the Ka'bah and its curtains, two of Quraysh and one of Thaqif, or two of Thaqif and one of Quraysh, one asked, Do you think Allah hears our talk? One answered, When you speak aloud He hears, and in secret He does not. Another said, If He hears when you speak openly, He hears when you speak in secret. Then the verse came down.",
            "bn": "তাবারী যুকিরা শব্দ দিয়ে জানান যে আয়াতটি নাজিল হয়েছিল তিনজন লোককে নিয়ে, যারা তর্ক করছিল আল্লাহ বান্দাদের কথা শোনেন কি না। তাঁর সনদ শেষ হয় মুহাম্মাদ ইবন কা'ব কুরাযীতে। তিনি বলেন: তিনজন লোক কাবা আর তার গিলাফের মাঝখানে ছিল। দুজন কুরাইশের, একজন সাকীফের, অথবা দুজন সাকীফের, একজন কুরাইশের। একজন জিজ্ঞেস করল, তোমাদের কী মনে হয়, আল্লাহ কি আমাদের কথা শোনেন? একজন বলল, জোরে বললে শোনেন, চুপিচুপি বললে শোনেন না। আরেকজন বলল, প্রকাশ্যে বললে যদি শোনেন, তাহলে গোপনে বললেও শোনেন। তখন আয়াতটি নাজিল হলো।"
          },
          {
            "en": "Al-Qurtubi gives the same report, opening it with ruwiya, it is reported, and naming Muhammad ibn Ka'b as the one who said it. As at-Tabari gives it, the chain stops with Muhammad ibn Ka'b and names no Companion who was present, and neither commentator records a grading for it. It is a report the commentators relay, and this article does not treat it as the verse's established occasion. No sound hadith attached to 43:80 itself appears in the sources fetched for this verse.",
            "bn": "কুরতুবীও একই বর্ণনা আনেন। তিনি শুরু করেন রুউইয়া শব্দ দিয়ে, অর্থাৎ 'বর্ণিত আছে', আর বলেন কথাটি মুহাম্মাদ ইবন কা'বের। তাবারী যেভাবে এনেছেন, তাতে সনদ মুহাম্মাদ ইবন কা'বেই থেমে যায়। ঘটনাস্থলে উপস্থিত কোনো সাহাবির নাম তাতে নেই। দুই তাফসীরকারের কেউই এর কোনো মান উল্লেখ করেননি। তাই এটি তাফসীরকারদের বর্ণিত একটি রিওয়ায়াত মাত্র, এ লেখায় একে আয়াতের প্রতিষ্ঠিত শানে নুযূল হিসেবে ধরা হচ্ছে না। এ আয়াতের জন্য সংগ্রহ করা উৎসগুলোতে ৪৩:৮০-এর সঙ্গে সরাসরি যুক্ত কোনো সহীহ হাদীস পাওয়া যায়নি।"
          },
          {
            "en": "Al-Qurtubi adds a pointer: this meaning, he says, has already been given from Ibn Mas'ud in Surat Fussilat. Al-Bukhari's Sahih (4817) carries a report from Abdullah, Ibn Mas'ud, of a near-identical exchange among three men at the House, and there the verse sent down is 41:22, on ears, eyes and skins bearing witness. What both accounts share with this verse is the error itself, that loud speech reaches Allah and low speech does not, and the plain reasoning of the man who answered rightly, which 43:80 confirms and then extends to the written record.",
            "bn": "কুরতুবী একটি ইঙ্গিতও যোগ করেন: এ অর্থ সূরা ফুসসিলাতে ইবন মাসউদ (রাঃ) থেকে আগেই এসেছে। সহীহ বুখারীতে (৪৮১৭) আব্দুল্লাহ ইবন মাসউদ (রাঃ) থেকে প্রায় একই রকম এক কথোপকথনের বর্ণনা আছে, কাবাঘরের কাছে তিনজন লোকের মধ্যে। সেখানে যে আয়াত নাজিল হয়েছিল বলে উল্লেখ আছে, তা ৪১:২২, যেখানে কান, চোখ আর চামড়ার সাক্ষ্যের কথা। দুই বর্ণনার সঙ্গে এ আয়াতের মিল হলো ভুলটায়: জোরের কথা আল্লাহ শোনেন, নিচু গলার কথা শোনেন না। আর মিল সঠিক জবাব দেওয়া লোকটির সহজ যুক্তিতে, যা ৪৩:৮০ সত্য বলে নিশ্চিত করে, তারপর লেখার খাতা পর্যন্ত বাড়িয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Deniers Under Question",
          "bn": "প্রশ্নের মুখে অস্বীকারকারীরা"
        },
        "p": [
          {
            "en": "The commentators are clear about whom the question is put to. At-Tabari and the Muyassar both name them as ha'ula'i al-mushrikun billah, these who associate partners with Allah: the deniers whose dislike of the truth 43:78 describes and whose plotting 43:79 answers. The verse describes a group who opposed the message in the Prophet's ﷺ time and supposed their private talk went unheard. It licenses nothing against any living person or community. It gives no warrant to read hidden plots into other people's quiet talk, or to claim to know another person's heart.",
            "bn": "প্রশ্নটা কাদের করা হচ্ছে, তাফসীরকারেরা তা স্পষ্ট করে দেন। তাবারী আর মুয়াসসার দুজনেই তাদের বলেন হাউলাইল মুশরিকূনা বিল্লাহ, আল্লাহর সঙ্গে শরিককারী এই লোকেরা। এরাই সেই অস্বীকারকারী, সত্যের প্রতি যাদের বিরাগের কথা ৪৩:৭৮ আয়াতে, আর যাদের ষড়যন্ত্রের জবাব ৪৩:৭৯ আয়াতে। আয়াতটি বর্ণনা করে নবী ﷺ-এর যুগের এমন একদল লোক, যারা দাওয়াতের বিরোধিতা করেছিল আর ভেবেছিল তাদের গোপন আলাপ কেউ শোনে না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্যের নিচু গলার আলাপে গোপন ষড়যন্ত্র খোঁজার, কিংবা কারও মনের ভেতরে কী আছে তা জানার দাবি করার কোনো অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "Its reach toward a reader runs the other way, inward. The supposition it exposes is not a doctrine anyone has to profess. A believer who would never say that Allah does not hear can still speak, in a closed room or a private message, as though He did not. The chain at-Tabari and as-Sa'di trace, from supposing a thing is hidden to treating it as beyond account to doing it, can run in a person's habits while his creed stays sound. That is where the verse meets its reader.",
            "bn": "পাঠকের দিকে এ আয়াতের পৌঁছানোটা উল্টো দিকে, ভেতরের দিকে। যে ধারণা আয়াতটি ফাঁস করে দেয়, তা কাউকে মতবাদ হিসেবে ঘোষণা করতে হয় না। যে মুমিন কখনো বলবেন না যে আল্লাহ শোনেন না, তিনিও বন্ধ ঘরে বা একান্ত বার্তায় এমনভাবে কথা বলতে পারেন, যেন তিনি শোনেন না। তাবারী আর সা'দী যে শিকল দেখান, গোপন ভাবা থেকে হিসাবের বাইরে ধরা, তারপর করে ফেলা, তা মানুষের অভ্যাসে চলতে পারে, অথচ তার আকীদা ঠিকই থাকে। আয়াতটি পাঠকের সঙ্গে মেলে ঠিক এই জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Alone, Yet Never Unheard",
          "bn": "একা, তবু অশ্রুত নয়"
        },
        "p": [
          {
            "en": "The awareness this verse asks for has a name, muraqabah: living with the knowledge that Allah is watching. The verse gives it two layers. The first is the sirr, on as-Sa'di's reading the thought that is never spoken: the intention behind a kindness, the grudge kept in silence, the plan not yet told to anyone. There the witness is the One who knows. The second is the najwa, words said low among a few. There the angels are writing too, and on al-Qurtubi's wording they are writing against the speaker.",
            "bn": "এ আয়াত যে সচেতনতা চায়, তার একটা নাম আছে: মুরাকাবা, অর্থাৎ আল্লাহ দেখছেন, এ জ্ঞান নিয়ে বেঁচে থাকা। আয়াতটি একে দুই স্তরে ভাগ করে দেয়। প্রথম স্তর সির। সা'দীর পাঠে এটা সেই চিন্তা, যা কখনো মুখে আসেনি। কোনো ভালো কাজের পেছনের নিয়ত, চুপচাপ পুষে রাখা ক্ষোভ, এখনো কাউকে না বলা পরিকল্পনা। সেখানে সাক্ষী তিনিই, যিনি জানেন। দ্বিতীয় স্তর নাজওয়া, কয়েকজনের মধ্যে নিচু গলায় বলা কথা। সেখানে ফেরেশতারাও লিখছে, আর কুরতুবীর ভাষায় তারা লিখছে বক্তার বিরুদ্ধে।"
          },
          {
            "en": "Today's najwa is often typed rather than whispered: a group chat, a late conversation, a meeting after the meeting. People say there what they would never say in the open, and Ibn Kathir's gloss already erases that line, since he reads the verse as covering what is said secretly and openly. Muraqabah does not mean living in fear of being caught. It means letting the private person and the public person become the same person, so that what is written in either place could be read aloud without shame.",
            "bn": "আজকের নাজওয়া প্রায়ই ফিসফিস করে নয়, লিখে হয়: গ্রুপ চ্যাট, গভীর রাতের আলাপ, মিটিং শেষের আরেক মিটিং। মানুষ সেখানে এমন কথা বলে, যা প্রকাশ্যে কখনো বলত না। অথচ ইবন কাসীরের ব্যাখ্যা এই সীমারেখা আগেই মুছে দিয়েছে, কারণ তাঁর পাঠে আয়াতটি গোপন ও প্রকাশ্য দুই রকম কথাকেই ঘিরে রাখে। মুরাকাবা মানে ধরা পড়ার ভয়ে দিন কাটানো নয়। এর মানে, একান্তের মানুষটি আর প্রকাশ্যের মানুষটি যেন একই মানুষ হয়ে ওঠে। যাতে দুই জায়গার যা কিছু লেখা হচ্ছে, তা লজ্জা ছাড়াই সবার সামনে পড়ে শোনানো যায়।"
          },
          {
            "en": "A simple practice follows. Before a private conversation turns to someone who is absent, or to a plan that would not survive daylight, turn the verse's question on yourself: do I suppose this is unheard? The answer is already given: yes, and writers are present. And for the sirr that no one else will ever know, the intention in the heart, the same knowledge works the other way: a good intention kept quiet is known to Him as well, even if no one else ever learns of it.",
            "bn": "এ থেকে একটা সহজ অভ্যাস বেরিয়ে আসে। একান্ত আলাপ যখন কোনো অনুপস্থিত মানুষের দিকে ঘুরতে থাকে, কিংবা এমন পরিকল্পনার দিকে যা দিনের আলোয় টিকবে না, তখন আয়াতের প্রশ্নটা নিজের দিকে ঘুরিয়ে জিজ্ঞেস করুন: আমি কি ভাবছি, এটা কেউ শুনছে না? জবাব আগেই দেওয়া আছে: অবশ্যই শুনছেন, আর লেখকেরাও হাজির। আর যে সির অন্য কেউ কখনো জানবে না, মনের সেই নিয়ত, সেখানে একই জ্ঞান উল্টো দিকেও কাজ করে। চুপচাপ রাখা ভালো নিয়তও তিনি জানেন, আর কেউ কোনো দিন না জানলেও।"
          }
        ]
      }
    ]
  },
  "43:81": {
    "sections": [
      {
        "h": {
          "en": "A Command After the Plotting",
          "bn": "ষড়যন্ত্রের পরে এক নির্দেশ"
        },
        "p": [
          {
            "en": "In 43:79 the surah asks whether its opponents have settled on some scheme, and answers that Allah settles affairs; in 43:80 it asks whether they think their secrets and private talk go unheard, and answers that recording angels are with them. Then the voice turns to the Messenger ﷺ with a command, qul, say: in kana li-r-Rahmani waladun fa-ana awwalu al-'abidin. If the Most Merciful had a child, then I am the first of the worshippers. Eight Arabic words, and every one of them has drawn comment.",
            "bn": "৪৩:৭৯ আয়াতে সূরাটি জিজ্ঞেস করে, বিরোধীরা কি কোনো ফন্দি পাকা করে ফেলেছে? জবাবও দেয়: চূড়ান্ত ফয়সালা তো আল্লাহই করেন। ৪৩:৮০ আয়াতে প্রশ্ন, তারা কি ভাবে তাদের গোপন কথা আর কানাকানি কেউ শোনে না? জবাব: লেখক ফেরেশতারা তো তাদের সঙ্গেই আছে। এরপর কথা ঘুরে যায় রাসূল ﷺ-এর দিকে, একটি নির্দেশ দিয়ে: কুল, বলো। ইন কানা লির-রাহমানি ওয়ালাদুন ফা-আনা আওওয়ালুল আবিদীন। দয়াময়ের যদি সন্তান থাকত, তবে আমিই প্রথম ইবাদতকারী। আরবিতে আটটি শব্দ, আর প্রতিটি নিয়েই তাফসীরকারেরা কথা বলেছেন।"
          },
          {
            "en": "The verse itself names no group. It answers a claim, that the Most Merciful has a child, and leaves the claimants unnamed. At-Tabari and the Muyassar identify the addressees as the idolaters among the Prophet's ﷺ own people who claimed that the angels were daughters of Allah, and the surah has already reported that claim in 43:19. As-Sa'di says only: those who made a child for Allah. 43:82, which follows, carries the answer into glorification and is left to its own place.",
            "bn": "আয়াত নিজে কোনো দলের নাম নেয় না। দয়াময়ের সন্তান আছে, এই দাবির জবাব দেয়, কিন্তু দাবিদারদের নাম নেয় না। তাবারী আর মুয়াসসার বলেন, এখানে যাদের উদ্দেশে কথা, তারা নবী ﷺ-এর নিজের কওমের সেই মুশরিকরা, যারা দাবি করত ফেরেশতারা আল্লাহর কন্যা। সূরাটি এ দাবির কথা আগেই ৪৩:১৯ আয়াতে জানিয়েছে। সা'দী শুধু বলেন: যারা আল্লাহর জন্য সন্তান সাব্যস্ত করেছে। পরের আয়াত ৪৩:৮২ এ জবাবকে নিয়ে যায় আল্লাহর পবিত্রতা ঘোষণায়। সে আলোচনা তার নিজের জায়গার জন্য রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "If, or It Never Was",
          "bn": "যদি, নাকি কখনোই নয়"
        },
        "p": [
          {
            "en": "The first dispute sits in the smallest word, in. Arabic uses it as a conditional, if, and also as a negative, with the force of ma, not. The same particle opened 43:59, in huwa illa 'abdun, where it was paired with illa and read as a negation. Here it stands without illa, and at-Tabari begins his comment with the words: the people of interpretation differed. He then gives the readings with their chains, and they sort into the two sides of that word.",
            "bn": "প্রথম মতভেদ সবচেয়ে ছোট শব্দটিতে: ইন। আরবিতে এটি শর্ত বোঝায়, অর্থাৎ যদি। আবার না-বাচক অর্থেও আসে, মা-এর মতো, অর্থাৎ নয়। ৪৩:৫৯ আয়াতও এ শব্দ দিয়ে শুরু হয়েছিল: ইন হুওয়া ইল্লা আবদুন। সেখানে সঙ্গে ছিল ইল্লা, আর অর্থ নেওয়া হয়েছিল না-বাচক। এখানে ইল্লা নেই। তাবারী তাঁর আলোচনা শুরুই করেন এ কথা দিয়ে: তাফসীরকারেরা এর ব্যাখ্যায় মতভেদ করেছেন। তারপর সনদসহ মতগুলো তুলে ধরেন, আর সেগুলো ভাগ হয়ে যায় এই শব্দের দুই অর্থের দিকে।"
          },
          {
            "en": "On the negative side, at-Tabari reports from Ibn 'Abbas (RA), through 'Ali ibn Abi Talha: the Most Merciful has no child, and I am the first of those who bear witness to it. Qatada calls it an expression of Arab speech meaning that this never was and is not fitting. Ibn Zayd says in here is like ma, and compares 14:46, where in kana makruhum is read as their plotting was not such as to move mountains. Zayd ibn Aslam agrees: in kana means ma kana.",
            "bn": "না-বাচক দিকের মতগুলোর মধ্যে তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: দয়াময়ের কোনো সন্তান নেই, আর আমিই এর প্রথম সাক্ষ্যদাতা। কাতাদা বলেন, এটি আরবদের কথার একটি ধরন, অর্থাৎ এমন কখনো হয়নি, আর হওয়া শোভাও পায় না। ইবন যায়দ বলেন, এখানে ইন মানে মা। তিনি তুলনা টানেন ১৪:৪৬ আয়াতের সঙ্গে, যেখানে ইন কানা মাকরুহুম পড়া হয় এভাবে: তাদের চক্রান্ত পাহাড় টলানোর মতো ছিল না। যায়দ ইবন আসলামও বলেন, ইন কানা মানে মা কানা।"
          },
          {
            "en": "On the conditional side, at-Tabari gives as-Suddi: had He a child, I would have been the first to worship Him on that basis, but He has no child. Al-Baghawi lists the same two camps, Ibn 'Abbas with the negative and as-Suddi with the conditional. Al-Qurtubi groups them differently. He puts Ibn 'Abbas, al-Hasan and as-Suddi together behind the negative, with the sentence complete after waladun, and later records as-Suddi also giving the conditional. The names on each side therefore depend on which commentator is reporting.",
            "bn": "শর্তের দিকে তাবারী আনেন সুদ্দীর কথা: তাঁর সন্তান থাকলে আমিই সেই ভিত্তিতে সবার আগে তাঁর ইবাদত করতাম, কিন্তু তাঁর কোনো সন্তান নেই। বাগাভীও একই দুই দল দেখান: ইবন আব্বাস না-বাচক অর্থে, সুদ্দী শর্তের অর্থে। কুরতুবী অবশ্য দলগুলো সাজান অন্যভাবে। তিনি ইবন আব্বাস, হাসান আর সুদ্দীকে একসঙ্গে না-বাচক অর্থের পক্ষে রাখেন, যেখানে ওয়ালাদুন পর্যন্ত গিয়েই বাক্য পূর্ণ। পরে আবার সুদ্দী থেকে শর্তের অর্থও উল্লেখ করেন। তাই কোন দিকে কার নাম, তা নির্ভর করে কোন তাফসীরকার বর্ণনা করছেন তার ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari States His Preference",
          "bn": "তাবারীর নিজের পছন্দ"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the matter open for himself. The most correct of the views in his judgement, he writes, is that in is the conditional that calls for a consequence, as reported from as-Suddi. His reason is about how the sentence would land with its hearers. Read as a negative, he says, it would carry little meaning, and it could let the ignorant among the idolaters suppose that the denial covered only some past time, as if a child could arise after there had been none.",
            "bn": "তাবারী নিজের বেলায় প্রশ্নটা খোলা রাখেন না। তিনি লেখেন, তাঁর বিবেচনায় সবচেয়ে সঠিক মত হলো: ইন এখানে শর্তবাচক, যার পরে একটা ফল আসতেই হয়, যেমনটা সুদ্দী থেকে বর্ণিত। তাঁর যুক্তি হলো, শ্রোতার কানে বাক্যটি কেমন শোনাবে। না-বাচক অর্থে নিলে, তিনি বলেন, কথার তেমন অর্থ থাকে না। আর মুশরিকদের মধ্যে যারা অজ্ঞ, তারা ভেবে বসতে পারে যে অস্বীকারটা শুধু অতীতের কোনো সময়ের, যেন আগে সন্তান না থাকলেও পরে হতে পারে।"
          },
          {
            "en": "He then imagines the opponents' reply. Told that the Most Merciful had no child, they could say: you are right, we never claimed He always had one; He had none, then took a bond with the jinn and a child came of it. Allah, at-Tabari says, would not argue for His Prophet ﷺ with a proof his deniers could pick apart. Al-Qurtubi reports al-Mahdawi calling the conditional the better reading and at-Tabari's choice, for the same reason. Ibn Kathir records that at-Tabari rejected the negative reading.",
            "bn": "এরপর তিনি প্রতিপক্ষের সম্ভাব্য জবাবটা কল্পনা করেন। দয়াময়ের সন্তান ছিল না, এ কথা শুনে তারা বলতে পারত: ঠিক বলেছ, আমরা তো বলিনি যে চিরকালই তাঁর সন্তান ছিল। ছিল না, তারপর তিনি জিনদের সঙ্গে আত্মীয়তা করলেন, আর তা থেকে সন্তান হলো। তাবারী বলেন, আল্লাহ তাঁর নবী ﷺ-এর পক্ষে এমন দলিল দেবেন না যাতে অস্বীকারকারীরা খুঁত ধরতে পারে। কুরতুবী মাহদাভীর কথা উদ্ধৃত করেন: শর্তের অর্থই উত্তম, আর এটিই তাবারীর পছন্দ, একই কারণে। ইবন কাসীরও লেখেন, তাবারী না-বাচক অর্থ প্রত্যাখ্যান করেছেন।"
          },
          {
            "en": "Ibn Kathir adds his own weighing: the first, that it is a condition with its consequence, is closer, though what it supposes is impossible. These are the preferences of named scholars, and they are reported here as theirs. The negative reading still stands in the record with Ibn 'Abbas, Qatada, Ibn Zayd and Zayd ibn Aslam behind it, each of them treating in kana as plain Arab usage for it never was. This article does not settle between them.",
            "bn": "ইবন কাসীর নিজেও ওজন করে বলেন: প্রথমটি, অর্থাৎ শর্ত ও তার ফল, বেশি কাছাকাছি, যদিও যা ধরে নেওয়া হচ্ছে তা অসম্ভব। এগুলো নির্দিষ্ট আলেমদের নিজস্ব পছন্দ, আর এখানে তাঁদের কথা হিসেবেই উল্লেখ করা হলো। না-বাচক অর্থটিও তাফসীরের ভাণ্ডারে টিকে আছে, তার পেছনে আছেন ইবন আব্বাস, কাতাদা, ইবন যায়দ আর যায়দ ইবন আসলাম। তাঁরা প্রত্যেকে ইন কানা-কে আরবদের সাধারণ বাকরীতি ধরেছেন, যার অর্থ এমন কখনো হয়নি। এ লেখা দুই মতের মধ্যে ফয়সালা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Supposing What Cannot Be",
          "bn": "অসম্ভবকে ধরে নিয়ে কথা"
        },
        "p": [
          {
            "en": "Those who take the conditional explain how such a sentence argues. Ibn Kathir paraphrases it: were this supposed, I would worship Him on that basis, because I am one of His servants, obedient to all He commands, with no arrogance or refusal toward His worship; but this is impossible in His case. Then he states the principle: a condition implies neither that the thing happens nor even that it is possible. He sets beside it 39:4: had Allah willed to take a child, He would have chosen from what He creates.",
            "bn": "যাঁরা শর্তের অর্থ নেন, তাঁরা ব্যাখ্যা করেন এমন বাক্য কীভাবে যুক্তি দাঁড় করায়। ইবন কাসীর এভাবে বলেন: এমনটা ধরে নিলে আমি সেই ভিত্তিতে তাঁর ইবাদত করতাম। কারণ আমি তাঁর একজন বান্দা, তাঁর সব হুকুম মানি, তাঁর ইবাদতে আমার কোনো অহংকার বা অনীহা নেই। কিন্তু তাঁর ক্ষেত্রে এটা অসম্ভব। তারপর তিনি মূলনীতিটি বলেন: শর্ত থেকে বিষয়টি ঘটা প্রমাণ হয় না, এমনকি তা সম্ভব হওয়াও প্রমাণ হয় না। পাশে রাখেন ৩৯:৪ আয়াত: আল্লাহ সন্তান গ্রহণ করতে চাইলে নিজের সৃষ্টি থেকেই যাকে ইচ্ছা বেছে নিতেন।"
          },
          {
            "en": "Al-Qurtubi compares it to what a debater says to his opponent: if it is established by proof, I am the first to believe it. That, he says, is an emphatic way of placing the thing beyond reach, meaning there is no path to believing it. On this reading, he adds, the worship would be of that child, since honouring a child is honouring the father.",
            "bn": "কুরতুবী এর তুলনা দেন তর্কের সময় প্রতিপক্ষকে বলা কথার সঙ্গে: দলিল দিয়ে প্রমাণিত হলে আমিই সবার আগে তা বিশ্বাস করব। তাঁর মতে এটা কোনো কিছুকে নাগালের বাইরে রাখার জোরালো ভঙ্গি, অর্থাৎ তা বিশ্বাস করার কোনো পথ নেই। তিনি যোগ করেন, এ অর্থে ইবাদতটা হতো সেই সন্তানের, কারণ সন্তানকে সম্মান করা মানে পিতাকে সম্মান করা।"
          },
          {
            "en": "As-Sa'di builds the argument from the messengers themselves. They are the most complete of creation: in every good they are first to reach it, and from every evil first to stay away. So had the Most Merciful a child, and that were true, Muhammad ﷺ, best of the messengers, would have been the first to worship him, and the idolaters would not have got there before him. Instead he is the first to deny it and the strongest in rejecting it, and the falsehood of the claim is known by that.",
            "bn": "সা'দী যুক্তিটা গড়েন রাসূলদের অবস্থা থেকে। তাঁরা সৃষ্টির মধ্যে সবচেয়ে পরিপূর্ণ। প্রতিটি কল্যাণে তাঁরা সবার আগে পৌঁছান, আর প্রতিটি মন্দ থেকে সবার আগে দূরে থাকেন। তাই দয়াময়ের সন্তান থাকলে আর তা সত্য হলে রাসূলদের শ্রেষ্ঠ মুহাম্মাদ ﷺ-ই সবার আগে তার ইবাদত করতেন, মুশরিকরা তাঁকে ছাড়িয়ে যেত না। অথচ তিনিই এ দাবির প্রথম অস্বীকারকারী, আর তা নাকচ করায় সবচেয়ে কঠোর। এ থেকেই জানা যায় দাবিটা বাতিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentle Speech, No Doubt",
          "bn": "নরম কথা, সন্দেহ নয়"
        },
        "p": [
          {
            "en": "At-Tabari heads off a misreading. Taken as a condition, he says, the sentence is not spoken by way of doubt; it is spoken by way of gentleness in speech and fine address. His parallel is 34:24, where the Prophet ﷺ is told to say: either we or you are rightly guided or in manifest error, though it is known that the truth is with him and his opponents are in manifest error. Al-Qurtubi uses the same verse and calls the manner tarqiq, softening the speech.",
            "bn": "তাবারী একটি ভুল পাঠ আগেভাগেই ঠেকিয়ে দেন। শর্ত হিসেবে নিলেও, তিনি বলেন, বাক্যটি সন্দেহ থেকে বলা নয়। বলা হয়েছে কথার কোমলতা আর সুন্দর সম্বোধনের রীতিতে। তাঁর দৃষ্টান্ত ৩৪:২৪ আয়াত, যেখানে নবী ﷺ-কে বলতে বলা হয়েছে: আমরা অথবা তোমরা, হয় হিদায়াতের উপর, নয় স্পষ্ট গোমরাহিতে। অথচ জানা কথা, সত্য তাঁর সঙ্গেই, আর বিরোধীরাই স্পষ্ট গোমরাহিতে। কুরতুবীও এ আয়াত টানেন, আর এই ভঙ্গিকে বলেন তারকীক, অর্থাৎ কথাকে নরম করা।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on this verse, first rules out any thought that offspring for Allah is possible. Its point is that the Prophet ﷺ rejects the claim not from enmity or stubbornness but because it is illogical; every sound argument contradicts it. From this it draws a rule of conduct: in debate with those who have gone astray it is lawful, even desirable, to say that a claim proved by strong arguments would be accepted, since such speech may soften an opponent's heart and help him accept the truth.",
            "bn": "মাআরিফুল কুরআন এ আয়াতের আলোচনায় প্রথমেই নাকচ করে দেয় যে আল্লাহর সন্তান থাকা কোনোভাবে সম্ভব। তার মূল কথা: নবী ﷺ দাবিটা অস্বীকার করছেন শত্রুতা বা জেদ থেকে নয়, বরং তা যুক্তিহীন বলে। প্রতিটি সঠিক যুক্তি এর বিরুদ্ধে যায়। এখান থেকে বইটি আচরণের একটি নিয়ম বের করে। পথভ্রষ্টদের সঙ্গে তর্কের সময় এমন বলা জায়েয, বরং ভালো: মজবুত দলিলে প্রমাণ হলে দাবিটা মেনে নেওয়া হতো। কারণ এমন কথায় কখনো প্রতিপক্ষের মন নরম হয়, সত্য মেনে নেওয়া তার জন্য সহজ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The First to Disdain It",
          "bn": "সবার আগে ঘৃণাভরে প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "The second dispute is in the last word. The readings above keep al-'abidin as the worshippers, from 'abada, to worship. Mujahid, in at-Tabari's report, glosses it as the first of the believers in Allah who give you the lie. Another group in at-Tabari's list takes the word from a different verb, 'abida, which the Arabs used for a man who disdains something, is angered by it and refuses it. On that sense the verse says: if the Most Merciful had a child, I am the first to disdain the claim.",
            "bn": "দ্বিতীয় মতভেদ শেষ শব্দটিতে। এ পর্যন্ত আলোচিত ব্যাখ্যাগুলোতে আল-আবিদীন মানে ইবাদতকারীরা, আবাদা অর্থাৎ ইবাদত করা থেকে। তাবারীর বর্ণনায় মুজাহিদ এর অর্থ করেন: আল্লাহর প্রতি ঈমান আনা সেই লোকদের প্রথমজন, যারা তোমাদের মিথ্যাবাদী বলে। তাবারীর তালিকায় আরেক দল শব্দটিকে নেয় ভিন্ন এক ক্রিয়া থেকে: আবিদা। আরবরা এটি বলত এমন লোকের বেলায়, যে কোনো কিছুকে ঘৃণা করে, তাতে রেগে যায় আর তা প্রত্যাখ্যান করে। এ অর্থে আয়াতটি বলে: দয়াময়ের যদি সন্তান থাকত, তবে আমিই সবার আগে সে দাবি ঘৃণাভরে প্রত্যাখ্যান করি।"
          },
          {
            "en": "At-Tabari supports this sense with lines of poetry and with a report from the time of 'Uthman (RA), in which a verb from this root is used and Ibn Wahb glosses it as istankafa, he disdained. The report is cited for the word, not as an explanation of the verse from the Prophet ﷺ. Ibn Kathir names Sufyan ath-Thawri among those who said al-anifin, the disdainful, and says al-Bukhari recorded that awwal al-'abidin is said to mean the deniers, from 'abida ya'badu.",
            "bn": "তাবারী এ অর্থের পক্ষে কবিতার কয়েকটি চরণ আনেন। আরও আনেন উসমান (রাঃ)-এর সময়ের একটি বর্ণনা, যেখানে এ মূলের একটি ক্রিয়া এসেছে, আর ইবন ওয়াহব তার অর্থ করেছেন ইসতানকাফা, অর্থাৎ ঘৃণাভরে এড়িয়ে গেলেন। বর্ণনাটি আনা হয়েছে শব্দের প্রমাণ হিসেবে, নবী ﷺ থেকে আয়াতের ব্যাখ্যা হিসেবে নয়। ইবন কাসীর জানান, যাঁরা আল-আনিফীন অর্থাৎ ঘৃণাকারী বলেছেন, তাঁদের মধ্যে সুফিয়ান সাওরী আছেন। তিনি আরও বলেন, বুখারী উল্লেখ করেছেন যে আওওয়ালুল আবিদীন-এর অর্থ বলা হয় অস্বীকারকারীরা, আবিদা ইয়াবাদু থেকে।"
          },
          {
            "en": "Al-Qurtubi gathers the lexicographers who heard this sense: Abu Zayd, Abu 'Amr, al-Kisa'i and al-Qutabi as reported by al-Mawardi, and Ibn al-A'rabi, who glosses the angry, the disdainful. Abu 'Ubayda gives the deniers and cites the phrase 'abadani haqqi, he denied me my right. Al-Baghawi records it too, and a further shade: I am the first to be angered for the sake of the Most Merciful that a child should be said of Him.",
            "bn": "যেসব ভাষাবিদ আরবদের মুখে এ অর্থ শুনেছেন, কুরতুবী তাঁদের নাম একত্র করেন: আবু যায়দ, আবু আমর, মাওয়ারদীর বর্ণনায় কিসায়ী ও কুতাবী, আর ইবনুল আরাবী, যিনি অর্থ করেন রাগান্বিত, ঘৃণাকারী। আবু উবায়দা অর্থ করেন অস্বীকারকারীরা, আর প্রমাণ দেন আবাদানী হাক্কী কথাটি দিয়ে, অর্থাৎ সে আমার হক অস্বীকার করল। বাগাভীও এ অর্থ উল্লেখ করেন, সঙ্গে আরেকটু ভিন্ন মাত্রা: দয়াময়ের সন্তান আছে বলা হবে, এতে আমিই সবার আগে তাঁর জন্য রাগান্বিত হই।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing an Uncommon Word Form",
          "bn": "বিরল শব্দরূপের ওজন"
        },
        "p": [
          {
            "en": "The disdain sense has met objections. Al-Qurtubi records some scholars saying that, were this the meaning, the word would have come without the alif after the 'ayn; he notes that Abu 'Abd ar-Rahman and al-Yamani recited it that way. He also gives Ibn 'Arafa: for this verb the Arabs form the doer without the alif, and seldom with it, and the Qur'an does not come with the rare or the odd in language. So, Ibn 'Arafa concludes, the meaning is: I am the first to worship Allah as One with no child.",
            "bn": "ঘৃণার অর্থটি নিয়ে আপত্তিও উঠেছে। কুরতুবী কিছু আলেমের কথা উল্লেখ করেন: অর্থ যদি এটাই হতো, তবে শব্দটি আইনের পরে আলিফ ছাড়াই আসত। তিনি জানান, আবু আবদির রহমান ও ইয়ামানী এভাবেই পড়েছেন। তিনি ইবন আরাফার কথাও আনেন: এ ক্রিয়ার কর্তাবাচক রূপ আরবরা বানায় আলিফ ছাড়া, আলিফসহ রূপটি কদাচিৎ বলে। আর কুরআন ভাষার বিরল বা ব্যতিক্রমী রূপ নিয়ে আসে না। তাই ইবন আরাফার সিদ্ধান্ত: অর্থ হলো, আমিই সবার আগে আল্লাহর ইবাদত করি এই বিশ্বাসে যে তিনি একমাত্র, তাঁর কোনো সন্তান নেই।"
          },
          {
            "en": "Ibn Kathir raises a different difficulty: how does disdain fit the condition? The sense would become, if this were so, I refuse it, and he leaves that for reflection, unless in is taken as the negative. Yet the text he gives also says that both forms, with the alif and without it, are in use. Al-Baghawi notes the same form question. Both meanings of al-'abidin therefore remain in the record, and neither is ruled out here. None of the commentators consulted attaches a hadith of the Prophet ﷺ or an occasion of revelation to this verse.",
            "bn": "ইবন কাসীর ভিন্ন একটি সমস্যা তোলেন: শর্তের সঙ্গে ঘৃণার অর্থ খাপ খায় কীভাবে? অর্থ দাঁড়ায়: এমন হলে আমি তা প্রত্যাখ্যান করি। এটা তিনি ভেবে দেখার বিষয় হিসেবে রেখে দেন, যদি না ইনকে না-বাচক ধরা হয়। আবার তাঁর উদ্ধৃত পাঠেই আছে, আলিফসহ ও আলিফ ছাড়া দুটি রূপই প্রচলিত। বাগাভীও শব্দরূপের এই প্রশ্নটি উল্লেখ করেন। তাই আল-আবিদীনের দুটি অর্থই তাফসীরের ভাণ্ডারে টিকে আছে, কোনোটিকেই এখানে বাদ দেওয়া হচ্ছে না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস বা শানে নুযূল যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship That Affirms and Denies",
          "bn": "যে ইবাদতে মানা ও নাকচ দুটোই"
        },
        "p": [
          {
            "en": "As-Sa'di offers a second possibility for the conditional: I am the first of the worshippers of Allah, and part of my worship is to affirm what He has affirmed and deny what He has denied. That, he says, is worship in word and belief, so the denial of a child is not set apart from devotion; it is an act of it. Whatever one holds on the two disputes, every reading reported here ends where at-Tabari's paraphrase ends: He has no child, and it is not fitting that He should.",
            "bn": "শর্তের অর্থে সা'দী আরেকটি সম্ভাবনার কথা বলেন: আমিই আল্লাহর প্রথম ইবাদতকারী, আর আমার ইবাদতের অংশ হলো তিনি যা সাব্যস্ত করেছেন তা মানা এবং যা নাকচ করেছেন তা নাকচ করা। তাঁর ভাষায়, এটি কথা ও বিশ্বাসের ইবাদত। তাই সন্তানের দাবি নাকচ করা ইবাদত থেকে আলাদা কিছু নয়, বরং নিজেই একটি ইবাদত। দুই মতভেদে কেউ যে অবস্থানই নিন, এখানে উল্লেখ করা প্রতিটি ব্যাখ্যা গিয়ে থামে সেখানে, যেখানে তাবারীর ব্যাখ্যা থামে: তাঁর কোনো সন্তান নেই, আর থাকা তাঁর শানে শোভাও পায় না।"
          },
          {
            "en": "A word on whom this concerns. The verse answers a claim and names no people. Where at-Tabari and the Muyassar identify the claimants as the idolaters among the Prophet's ﷺ own people who called the angels daughters of Allah, that identification is theirs. The verse speaks only of what it names, a claim and its answer, and licenses nothing against any living person or community. What it hands the reader is a manner of answering: firm on the truth about Allah, and courteous to the person who has not yet seen it.",
            "bn": "এ আয়াত কাদের নিয়ে, সে বিষয়ে একটি কথা। আয়াতটি একটি দাবির জবাব দেয়, কোনো জাতির নাম নেয় না। তাবারী আর মুয়াসসার বলেন, দাবিদাররা নবী ﷺ-এর নিজের কওমের সেই মুশরিকরা, যারা ফেরেশতাদের আল্লাহর কন্যা বলত। এ পরিচয় তাঁদের দেওয়া। আয়াতে আছে শুধু একটি দাবি আর তার জবাব। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। পাঠকের হাতে এটি তুলে দেয় জবাব দেওয়ার একটি ধরন: আল্লাহ সম্পর্কে সত্যে অটল থাকা, আর যে এখনো সত্যটা দেখেনি, তার সঙ্গে ভদ্র থাকা।"
          },
          {
            "en": "The certainty here is complete, and still the sentence opens with a supposition its hearers can follow to its end, without heat and without concession. A believer who holds the oneness of Allah can say what would follow if the other side were right, and let the impossibility show itself. The aim, as Ma'arif al-Qur'an puts it, is a softened heart, and a heart is seldom softened by contempt.",
            "bn": "এখানে নিশ্চয়তা পরিপূর্ণ, তবু বাক্য শুরু হয় এমন এক ধরে নেওয়া কথা দিয়ে, যা শ্রোতা শেষ পর্যন্ত অনুসরণ করতে পারে। তাতে উত্তাপ নেই, ছাড়ও নেই। আল্লাহর একত্বে বিশ্বাসী মানুষ বলে দেখাতে পারেন, অপর পক্ষের কথা ঠিক হলে কী দাঁড়াত। তখন অসম্ভবটা নিজেই ধরা পড়ে যায়। মাআরিফুল কুরআনের ভাষায় লক্ষ্য হলো নরম হয়ে আসা একটি হৃদয়। আর তাচ্ছিল্য দিয়ে হৃদয় কমই নরম হয়।"
          }
        ]
      }
    ]
  },
  "43:83": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Tasbih",
          "bn": "তাসবীহের পরে আটটি শব্দ"
        },
        "p": [
          {
            "en": "Surat az-Zukhruf has just answered the claim that the Most Merciful has a child. At 43:81 the Prophet ﷺ is told what to say, and at 43:82 comes the glorification: exalted is the Lord of the heavens and the earth, Lord of the Throne, above what they describe. The study of 43:81 has already looked at that argument, and it is not retold here. Then 43:83 opens with fa, so: a conclusion drawn once the claim has been answered and the Lord declared free of it.",
            "bn": "সূরা যুখরুফ এইমাত্র সেই দাবির জবাব দিয়েছে যে দয়াময়ের সন্তান আছে। ৪৩:৮১ আয়াতে নবী ﷺ-কে বলে দেওয়া হয়েছে কী বলতে হবে। ৪৩:৮২ আয়াতে এসেছে তাসবীহ: আকাশমণ্ডলী ও পৃথিবীর রব, আরশের রব, তারা যা আরোপ করে তা থেকে পবিত্র। সেই যুক্তির আলোচনা ৪৩:৮১ আয়াতের পাঠে হয়ে গেছে, এখানে আর তা ফিরিয়ে আনা হচ্ছে না। এরপর ৪৩:৮৩ শুরু হয় ফা দিয়ে, মানে 'কাজেই'। দাবির জবাব দেওয়া আর রবকে তা থেকে পবিত্র ঘোষণার পর এ হলো তার উপসংহার।"
          },
          {
            "en": "The verse is eight Arabic words with a plain shape. One command, fa-dharhum, so leave them. Two verbs that follow from it, yakhudu wa yal'abu, that they wade on and play. Then hatta, until, which sets a limit, and the meeting itself: yulaqu yawmahum, they meet their Day. Last, a relative clause, alladhi yu'adun, which they are promised. The first half describes what they do now, and the second names where that doing ends. Right after it, 43:84 turns back to Allah: He is God in the heaven and God on the earth.",
            "bn": "আয়াতটি আরবিতে আটটি শব্দ, গড়নও সরল। প্রথমে একটি আদেশ: ফাযারহুম, কাজেই ওদের ছেড়ে দাও। তারপর তা থেকে আসা দুটি ক্রিয়া: ইয়াখূদূ ওয়া ইয়ালআবূ, ওরা ডুবে থাকুক আর খেলুক। তারপর হাত্তা, যতক্ষণ না, যা একটা সীমা টেনে দেয়। এরপর সাক্ষাৎ: ইউলাকূ ইয়াওমাহুম, ওরা ওদের দিনের মুখোমুখি হয়। শেষে একটি বিশেষণ বাক্য: আল্লাযী ইউআদূন, যার ওয়াদা ওদের দেওয়া হচ্ছে। প্রথম অর্ধেক বলে ওরা এখন কী করছে, দ্বিতীয় অর্ধেক বলে সেই করার শেষ কোথায়। ঠিক পরের আয়াত ৪৩:৮৪ আবার আল্লাহর দিকে ফেরে: আকাশে তিনিই ইলাহ, পৃথিবীতেও তিনিই ইলাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom He Is Told to Leave",
          "bn": "কাদের ছেড়ে দিতে বলা হলো"
        },
        "p": [
          {
            "en": "At-Tabari reads the pronoun back into the passage just closed. Allah, exalted be His mention, says: leave, O Muhammad, these who fabricate lies against Allah, who describe Him as having a child, to wade in their falsehood and play in their worldly life. For him, then, the people to be left are exactly those whose claim 43:81 and 43:82 have answered. Al-Muyassar puts it in nearly the same words: leave, O Messenger, these fabricators against Allah to wade in their falsehood and play in their worldly life.",
            "bn": "তাবারী সর্বনামটিকে এইমাত্র শেষ হওয়া অংশের সঙ্গে জুড়ে পড়েন। তাঁর ভাষায় আল্লাহ বলছেন: হে মুহাম্মাদ, যারা আল্লাহর নামে মিথ্যা রটায় আর বলে তাঁর সন্তান আছে, ওদের ছেড়ে দাও। ওরা নিজেদের বাতিলের মধ্যে ডুবে থাকুক, নিজেদের দুনিয়া নিয়ে খেলুক। তাহলে তাঁর মতে যাদের ছেড়ে দিতে বলা হলো, তারা ঠিক সেই লোকেরাই, যাদের দাবির জবাব ৪৩:৮১ ও ৪৩:৮২ আয়াতে দেওয়া হয়েছে। মুয়াসসার প্রায় একই কথা বলে: হে রাসূল, আল্লাহর নামে মিথ্যা রটনাকারী এই লোকদের ছেড়ে দিন, ওরা নিজেদের বাতিলে ডুবে থাকুক আর দুনিয়া নিয়ে খেলুক।"
          },
          {
            "en": "Al-Qurtubi names them another way: the disbelievers of Makka, at the time they denied the punishment of the Hereafter. The two descriptions sit close together, since one identifies the group by what it said about Allah and the other by its town and by what it denied about the life to come. They are still not the same description, and each is kept here as its author gave it. On either reading the verse points to a definite group in the Prophet's own setting, the people whose claim the preceding verses had just answered.",
            "bn": "কুরতুবী তাদের পরিচয় দেন অন্যভাবে: মক্কার কাফিররা, যখন তারা আখিরাতের আযাবকে মিথ্যা বলেছিল। দুটি পরিচয় কাছাকাছি। একটি দলটিকে চেনায় আল্লাহ সম্পর্কে তাদের কথা দিয়ে। অন্যটি চেনায় তাদের শহর দিয়ে, আর পরকাল সম্পর্কে তারা কী অস্বীকার করেছিল তা দিয়ে। তবু দুটি এক কথা নয়, তাই প্রত্যেকটি এখানে রাখা হলো যেভাবে লেখক বলেছেন। যেভাবেই পড়া হোক, আয়াতটি নবী ﷺ-এর নিজের সময়ের একটি নির্দিষ্ট দলের দিকে ইঙ্গিত করে, আগের আয়াতগুলো যাদের দাবির জবাব এইমাত্র দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood, Ignorance and a World",
          "bn": "বাতিল, অজ্ঞতা আর দুনিয়া"
        },
        "p": [
          {
            "en": "English translations reach for different words here. The translation shown with this verse has to converse vainly and amuse themselves; the English abridgment of Ibn Kathir has to speak nonsense and play. The commentators, rather than define the two verbs, give each one a place where it happens. At-Tabari, al-Baghawi, al-Qurtubi and al-Muyassar agree on the pair: yakhudu fi batilihim, they wade in their falsehood, and yal'abu fi dunyahum, they play in their worldly life. The wading belongs to what they hold, and the play to how they spend their days.",
            "bn": "এখানে ইংরেজি অনুবাদগুলো ভিন্ন ভিন্ন শব্দ বেছে নিয়েছে। এ আয়াতের সঙ্গে যে অনুবাদ দেখানো হয়, তাতে আছে অনর্থক কথা বলা আর আমোদে মেতে থাকা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে আজেবাজে কথা বলা আর খেলা। তাফসীরকারেরা ক্রিয়া দুটির সংজ্ঞা দেন না, বরং প্রত্যেকটির একটা জায়গা দেখিয়ে দেন। তাবারী, বাগাভী, কুরতুবী ও মুয়াসসার এ জোড়ায় একমত: ইয়াখূদূ ফী বাতিলিহিম, ওরা নিজেদের বাতিলে ডুবে থাকে, আর ইয়ালআবূ ফী দুনইয়াহুম, ওরা নিজেদের দুনিয়ায় খেলে। ডুবে থাকাটা তাদের বিশ্বাসের জায়গায়, আর খেলাটা তাদের দিন কাটানোর ধরনে।"
          },
          {
            "en": "Ibn Kathir places the wading elsewhere: fi jahlihim wa dalalihim, in their ignorance and their misguidance, and he keeps the play in their world. The shift is small but real. Falsehood names what they believe and say; ignorance and misguidance name the state they are in while they say it. As-Sa'di changes the preposition as well as the place. For him they wade bi-l-batil, with falsehood, and play bi-l-muhal, with the absurd, as though falsehood were the tool in their hands rather than only the water around them.",
            "bn": "ইবন কাসীর ডুবে থাকার জায়গাটা অন্যখানে দেখান: ফী জাহলিহিম ওয়া দালালিহিম, তাদের অজ্ঞতা আর গোমরাহিতে। খেলাটা তিনি দুনিয়াতেই রাখেন। পার্থক্যটা ছোট, কিন্তু আছে। বাতিল বলতে বোঝায় তারা কী বিশ্বাস করে আর কী বলে। অজ্ঞতা আর গোমরাহি বলতে বোঝায় সেসব বলার সময় তারা কোন অবস্থায় আছে। সা'দী জায়গার সঙ্গে অব্যয়টাও বদলে দেন। তাঁর ভাষায় ওরা ডুবে থাকে বিল-বাতিল, বাতিল নিয়ে, আর খেলে বিল-মুহাল, অসম্ভব আর অবাস্তব নিয়ে। যেন বাতিল কেবল চারপাশের পানি নয়, তাদের হাতের হাতিয়ারও।"
          },
          {
            "en": "Read together, the glosses describe a whole life split between two activities. One is talk and argument, the work of the tongue and the mind. The other is the steady business of the world, the work of the hours. None of the commentators treats either as harmless. At-Tabari ties the end of both to a Day on which Allah makes them burn in Jahannam for their fabrication against Him. The command is addressed to the Prophet ﷺ, and what it allows them is time, not approval.",
            "bn": "ব্যাখ্যাগুলো একসঙ্গে পড়লে দেখা যায়, একটা গোটা জীবন দুটি কাজে ভাগ হয়ে আছে। একটি কথা আর তর্ক, জিহ্বা আর মাথার কাজ। অন্যটি দুনিয়ার নিত্যদিনের ব্যস্ততা, সময় খরচের কাজ। কোনো তাফসীরকারই এর কোনোটিকে নিরীহ বলে দেখেন না। তাবারী দুটোরই শেষ বেঁধে দেন এমন এক দিনের সঙ্গে, যেদিন আল্লাহর নামে মিথ্যা রটানোর জন্য আল্লাহ তাদের জাহান্নামে প্রবেশ করাবেন। আদেশটা নবী ﷺ-এর প্রতি। আর তাদের জন্য এতে যা আছে তা সময়, সম্মতি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning That Argues Against Truth",
          "bn": "সত্যের বিরুদ্ধে তর্ক করা জ্ঞান"
        },
        "p": [
          {
            "en": "As-Sa'di opens the two verbs into two accounts, one of their knowledge and one of their deeds. Their knowledge, he says, is harmful and not beneficial: it is al-khawd wa-l-bahth, wading and probing, with learning they use to oppose the truth and what the messengers brought. On his reading, wading is not only idle chatter. It can be serious, energetic and learned argument, and it still counts as khawd when its aim is to push back against what the messengers brought.",
            "bn": "সা'দী ক্রিয়া দুটিকে খুলে দুটি হিসাব দেখান, একটি তাদের জ্ঞানের, অন্যটি তাদের আমলের। তিনি বলেন, তাদের জ্ঞান ক্ষতিকর, উপকারী নয়। তা হলো আল-খাওদ ওয়াল-বাহস, ডুবে যাওয়া আর খোঁড়াখুঁড়ি, এমন বিদ্যা দিয়ে যা তারা সত্যের বিরুদ্ধে আর রাসূলগণ যা এনেছেন তার বিরুদ্ধে দাঁড় করায়। তাঁর পাঠে ডুবে থাকা মানে শুধু বাজে আড্ডা নয়। তা হতে পারে গুরুগম্ভীর, জোরালো, পাণ্ডিত্যপূর্ণ তর্কও। তবু লক্ষ্য যদি হয় রাসূলগণের আনা বাণীকে ঠেলে সরানো, সেটাও খাওদ।"
          },
          {
            "en": "Their deeds, as-Sa'di continues, are la'ib wa safaha, play and foolishness: they do not purify souls and they bear no fruit in understanding. That, he says, is why Allah warned them of what lies ahead of them, the Day of Resurrection. His reading leaves two questions that any reader can turn inward. Does what I study and argue bring me closer to the truth, or arm me against it? And do the things I fill my days with purify anything in me, or only fill the days?",
            "bn": "সা'দী আরও বলেন, তাদের আমল হলো লা'ইব ওয়া সাফাহা, খেলা আর নির্বুদ্ধিতা। তা আত্মাকে পবিত্র করে না, বোঝাপড়ায় কোনো ফলও দেয় না। তাঁর মতে এ কারণেই আল্লাহ তাদের সামনে যা আছে, সেই কিয়ামতের দিন নিয়ে তাদের সতর্ক করেছেন। তাঁর এ পাঠ থেকে দুটি প্রশ্ন বেরিয়ে আসে, যা যে কোনো পাঠক নিজের দিকে ফেরাতে পারেন। আমি যা পড়ি আর যা নিয়ে তর্ক করি, তা কি আমাকে সত্যের কাছে নিয়ে যায়, নাকি সত্যের বিরুদ্ধে অস্ত্র জোগায়? আর যেসব কাজে দিন ভরাই, তা কি আমার ভেতরের কিছু পরিশুদ্ধ করে, নাকি শুধু দিনগুলোই ভরায়?"
          }
        ]
      },
      {
        "h": {
          "en": "Their Day: Which Day",
          "bn": "ওদের দিন: কোন দিন"
        },
        "p": [
          {
            "en": "The verse does not say the Day but their Day, yawmahum, with the pronoun fixing it to them. At-Tabari explains it as the day on which Allah makes them burn in Jahannam for their fabrication against Him, and that, he says, is the Day of Resurrection. He supports this with a chain to as-Suddi, who said of the words until they meet their Day which they are promised: the Day of Resurrection. Al-Baghawi gives the same gloss in a short phrase: it means the Day of Resurrection.",
            "bn": "আয়াতটি 'সেই দিন' বলেনি, বলেছে 'ওদের দিন', ইয়াওমাহুম। সর্বনামটা দিনটিকে ওদের সঙ্গে বেঁধে দেয়। তাবারী ব্যাখ্যা করেন, এ সেই দিন যেদিন আল্লাহর নামে মিথ্যা রটানোর জন্য আল্লাহ তাদের জাহান্নামে প্রবেশ করাবেন। তাঁর ভাষায়, এ-ই কিয়ামতের দিন। কথাটির পক্ষে তিনি সুদ্দী পর্যন্ত একটি সনদ উল্লেখ করেন। সুদ্দী 'যতক্ষণ না ওরা ওদের সেই দিনের মুখোমুখি হয়, যার ওয়াদা ওদের দেওয়া হচ্ছে' কথাটি সম্পর্কে বলেছেন: কিয়ামতের দিন। বাগাভীও একই ব্যাখ্যা দেন ছোট্ট একটি বাক্যে: এর অর্থ কিয়ামতের দিন।"
          },
          {
            "en": "Ibn Kathir agrees that it is the Day of Resurrection, and adds what the meeting will bring: then they will come to know how their end, their destination and their state will be on that Day. As-Sa'di says much the same in his own terms: on that Day they will know what they had gained, and what they had earned of lasting misery and unending punishment. For these four, the limit set by hatta is the Resurrection, and the respite runs until then.",
            "bn": "ইবন কাসীরও বলেন এটি কিয়ামতের দিন। সঙ্গে যোগ করেন সাক্ষাতের দিনটি কী নিয়ে আসবে: তখন তারা জানতে পারবে সেদিন তাদের পরিণতি কেমন হবে, তাদের ঠিকানা কোথায়, তাদের অবস্থা কী। সা'দী নিজের ভাষায় প্রায় একই কথা বলেন: সেদিন তারা জানবে তারা কী অর্জন করেছে, আর স্থায়ী দুর্ভাগ্য ও বিরামহীন আযাবের কতটা তাদের ভাগে পড়েছে। এই চারজনের কাছে হাত্তা যে সীমা টানে, তা কিয়ামত, আর অবকাশ চলবে ততদিন পর্যন্ত।"
          },
          {
            "en": "Two other commentaries leave the Day more open. Al-Muyassar says it is the day on which they are promised punishment, whether in this world, in the Hereafter, or in both together. Al-Qurtubi has either the punishment in this world or in the Hereafter. So the commentators fall on two sides: the Resurrection alone, or a promised punishment that may come before it as well. The verse names the Day only by its promise, and this study leaves both readings standing. None of the commentaries consulted on this verse attaches a hadith to it.",
            "bn": "অন্য দুটি তাফসীর দিনটিকে আরেকটু খোলা রাখে। মুয়াসসার বলে, এ সেই দিন যেদিনের জন্য তাদের আযাবের ওয়াদা দেওয়া হয়েছে, তা দুনিয়াতে হোক, আখিরাতে হোক, কিংবা দুই জায়গাতেই। কুরতুবীর কথায়, হয় দুনিয়ার আযাব, নয়তো আখিরাতের। তাহলে তাফসীরকারেরা দুই দিকে ভাগ হলেন। একদিকে শুধু কিয়ামত। অন্যদিকে ওয়াদা করা এমন আযাব, যা কিয়ামতের আগেও আসতে পারে। আয়াত দিনটির পরিচয় দেয় শুধু তার ওয়াদা দিয়ে, আর এ আলোচনা দুটি মতকেই যার যার জায়গায় রেখে দেয়। এ আয়াতের জন্য দেখা কোনো তাফসীরেই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaced, or a Standing Threat",
          "bn": "রহিত, নাকি স্থায়ী হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two views on whether the command still stands, and introduces both with qila, it has been said. On the first, the verse is abrogated by the verse of the sword. On the second, it is muhkam, standing and in force, and it was framed as a threat. He names no one who held either view, and in this passage he does not choose between them. This study does not choose either, and sets both down as he gives them.",
            "bn": "আদেশটি এখনো বহাল কি না, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। দুটিই শুরু করেন কীলা দিয়ে, মানে 'বলা হয়েছে'। প্রথম মতে আয়াতটি আয়াতুস সাইফ, তরবারির আয়াত দিয়ে মানসুখ হয়ে গেছে। দ্বিতীয় মতে আয়াতটি মুহকাম, বহাল ও কার্যকর, আর তা এসেছে হুমকির ভঙ্গিতে। কোন মত কার, তিনি কারও নাম বলেন না, আর এ জায়গায় দুটির মধ্যে কোনোটিকে বেছেও নেন না। এ আলোচনাও কোনোটিকে বেছে নেয় না, দুটিকেই রাখে যেভাবে তিনি বলেছেন।"
          },
          {
            "en": "The two views read the same words differently. On the first, leaving them belonged to a stage of the mission that a later command replaced. On the second, leave them was never a withdrawal at all, but a warning in the form of a command: carry on, then, and you will meet what you were promised. Six verses on, near the surah's close, 43:89 returns to the same kind of instruction with its own wording, turn aside from them and say peace, and has its own study to come.",
            "bn": "দুটি মত একই শব্দকে ভিন্নভাবে পড়ে। প্রথম মতে, ওদের ছেড়ে দেওয়া ছিল দাওয়াতের এমন এক পর্যায়ের কথা, যার জায়গা পরে আরেকটি আদেশ নিয়েছে। দ্বিতীয় মতে, 'ওদের ছেড়ে দাও' কখনো সরে আসা ছিল না। এ ছিল আদেশের আকারে সতর্কবাণী: চালিয়ে যাও তাহলে, যার ওয়াদা দেওয়া হয়েছে তার মুখোমুখি তোমরা হবেই। ছয়টি আয়াত পরে, সূরার শেষের দিকে, ৪৩:৮৯ নিজের শব্দে একই ধরনের নির্দেশে ফেরে: ওদের থেকে মুখ ফিরিয়ে নাও আর বলো, সালাম। সে আয়াতের আলোচনা পরে আলাদাভাবে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Yulaqu, and a Shorter Reading",
          "bn": "ইউলাকূ, আর একটি ছোট পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records a variant reading. Ibn Muhaysin, Mujahid, Humayd, Ibn al-Qa'qa' and Ibn as-Sumayqa' read hatta yalqaw: the ya with fatha, the lam without a vowel and no alif after it, and the qaf with fatha. They read it so here, he says, and in at-Tur and al-Ma'arij, while the rest read yulaqu. He draws no difference in meaning from it, so this study records the reading and leaves it there.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতের কথাও উল্লেখ করেন। ইবন মুহাইসিন, মুজাহিদ, হুমাইদ, ইবনুল কা'কা' ও ইবনুস সুমাইকা' পড়েছেন হাত্তা ইয়ালকাও: ইয়ায় যবর, লামে সাকিন, পরে কোনো আলিফ নেই, আর কাফে যবর। তিনি বলেন, তাঁরা এখানে এভাবে পড়েছেন, সূরা তূর ও সূরা মাআরিজেও। বাকিরা পড়েছেন ইউলাকূ। এ থেকে তিনি অর্থের কোনো পার্থক্য বের করেন না। তাই এ আলোচনা শুধু পাঠটির কথা লিখে রাখে, এর বেশি কিছু বলে না।"
          },
          {
            "en": "His mention of at-Tur and al-Ma'arij points to the two other places where the phrase occurs. At 52:45 the command comes without the two verbs: so leave them until they meet their Day in which they will be struck down. At 70:42 the eight words of 43:83 return exactly, in the same order, near the close of Surat al-Ma'arij. Each of those verses has its own setting and is only noted here, so that a reader who meets the words again will recognise them.",
            "bn": "তূর আর মাআরিজের উল্লেখ দেখিয়ে দেয় আরও দুটি জায়গা, যেখানে এ বাক্যাংশ এসেছে। ৫২:৪৫ আয়াতে আদেশটা এসেছে ক্রিয়া দুটি ছাড়া: কাজেই ওদের ছেড়ে দাও, যতক্ষণ না ওরা ওদের সেই দিনের মুখোমুখি হয়, যেদিন ওরা বজ্রাহত হবে। আর ৭০:৪২ আয়াতে ৪৩:৮৩-এর আটটি শব্দ হুবহু একই ক্রমে ফিরে এসেছে, সূরা মাআরিজের শেষের দিকে। ওই দুই আয়াতের নিজস্ব প্রেক্ষাপট আছে, এখানে শুধু উল্লেখ করা হলো, যাতে পাঠক শব্দগুলো আবার পেলে চিনতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Alone, Not Given Up",
          "bn": "ছেড়ে দেওয়া, হাল ছাড়া নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a group in the Prophet's own time, those who ascribed a child to Allah, or the disbelievers of Makka as al-Qurtubi names them, and it gives a command to the Prophet ﷺ about them. It licenses nothing against any living person or community. It names no one today, and it gives no reader the right to decide which people around them are wading and playing their way toward a Day of punishment.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের সময়ের একটি দলের বর্ণনা দেয়: যারা আল্লাহর প্রতি সন্তান আরোপ করেছিল, কিংবা কুরতুবীর ভাষায় মক্কার কাফিররা। আর তাদের ব্যাপারে নবী ﷺ-কে একটি আদেশ দেয়। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কারও নাম এতে নেই। আশপাশের কোন মানুষগুলো ডুবে আছে আর খেলছে, আর আযাবের দিনের দিকে এগোচ্ছে, তা ঠিক করে দেওয়ার অধিকারও এ আয়াত কোনো পাঠককে দেয় না।"
          },
          {
            "en": "Nor is leave them a licence to stop inviting people to Allah, or a stance to take toward a relative, a colleague or a neighbour who disagrees. The command came after the claim had been answered, with an argument, in 43:81 and 43:82. On the view al-Qurtubi relays that the verse still stands, its force is a warning to the deniers, not a permission to turn away from people. Patient explanation, with clear words and good manners, is still owed to anyone willing to hear it.",
            "bn": "আবার 'ওদের ছেড়ে দাও' কথাটা মানুষকে আল্লাহর দিকে ডাকা বন্ধ করার অনুমতিও নয়। ভিন্নমত পোষণকারী কোনো আত্মীয়, সহকর্মী বা প্রতিবেশীর প্রতি কেমন আচরণ করতে হবে, তারও নির্দেশ নয়। আদেশটা এসেছিল ৪৩:৮১ ও ৪৩:৮২ আয়াতে যুক্তি দিয়ে দাবির জবাব দেওয়ার পরে। কুরতুবী যে মত উল্লেখ করেছেন যে আয়াতটি এখনো বহাল, সে মতেও এর জোর হলো অস্বীকারকারীদের প্রতি হুঁশিয়ারি, মানুষ থেকে মুখ ফিরিয়ে নেওয়ার অনুমতি নয়। যে শুনতে রাজি, তাকে পরিষ্কার কথায় আর সুন্দর আচরণে ধৈর্য ধরে বুঝিয়ে বলা এখনো পাওনা।"
          },
          {
            "en": "What remains for the reader is a description of a danger, not a label for someone else. Talk that plunges into argument to win rather than to find the truth, and hours given to what neither purifies nor teaches, are possible in any life, including a believer's. Their Day was promised to them, and every reader has a Day ahead as well. The time between now and then is the respite, and the verse is a reminder of what that respite is for.",
            "bn": "পাঠকের জন্য যা থাকে, তা একটা বিপদের বর্ণনা, অন্য কারও গায়ে লাগানোর তকমা নয়। সত্য খোঁজার বদলে জেতার জন্য তর্কে ঝাঁপিয়ে পড়া কথা, আর এমন কাজে সময় দেওয়া যা আত্মাকে পবিত্রও করে না, কিছু শেখায়ও না, যে কোনো জীবনেই ঘটতে পারে, একজন মুমিনের জীবনেও। ওদের দিনটির ওয়াদা ওদের দেওয়া হয়েছিল। প্রত্যেক পাঠকের সামনেও একটা দিন আছে। এখন থেকে সেদিন পর্যন্ত সময়টুকুই অবকাশ, আর আয়াতটি মনে করিয়ে দেয় সেই অবকাশ কিসের জন্য।"
          }
        ]
      }
    ]
  },
  "43:85": {
    "sections": [
      {
        "h": {
          "en": "From Their Talk to His Kingdom",
          "bn": "তাদের কথা থেকে তাঁর রাজত্বে"
        },
        "p": [
          {
            "en": "The verses just before this one deal with what people say about Allah. In 43:81 the Prophet ﷺ is told to answer the claim that the Most Merciful has a child, and that answer is treated in its own place. In 43:82 the Lord of the heavens and the earth, Lord of the Throne, is declared exalted above what they describe. In 43:83 he is told to leave them to their idle talk and play until they meet their promised Day. In 43:84 He is the one God in the heaven and on the earth, the Wise, the Knowing.",
            "bn": "এ আয়াতের ঠিক আগের আয়াতগুলোর বিষয় আল্লাহ সম্পর্কে মানুষের কথাবার্তা। ৪৩:৮১ আয়াতে নবী ﷺ-কে বলা হয়েছে, দয়াময়ের সন্তান আছে এই দাবির জবাব দিতে। সে জবাবের আলোচনা তার নিজের জায়গায় হয়ে গেছে। ৪৩:৮২ আয়াত ঘোষণা করে, আকাশ ও পৃথিবীর রব, আরশের রব, তারা যা বলে বেড়ায় তার অনেক ঊর্ধ্বে। ৪৩:৮৩ আয়াতে তাঁকে বলা হয়, ওদের বাজে কথা আর খেলায় মেতে থাকতে দিন, যতক্ষণ না প্রতিশ্রুত দিনের মুখোমুখি হয়। ৪৩:৮৪ আয়াতে তিনিই আকাশে একমাত্র ইলাহ, পৃথিবীতেও একমাত্র ইলাহ, তিনি প্রজ্ঞাময়, সর্বজ্ঞ।"
          },
          {
            "en": "Then comes this verse, opening with wa, and. It answers nobody by name. It names three things that belong to Allah: the kingdom of the heavens, the earth and what lies between them; the knowledge of the Hour; and the return of every listener to Him. The next verse, 43:86, turns to those invoked besides Him and the question of intercession, which belongs to its own study. Here the sentence stays on Allah alone. The commentators read it clause by clause and briefly, and this article keeps to their pace.",
            "bn": "তারপর এই আয়াত, শুরু হয়েছে ওয়া দিয়ে, মানে 'আর'। এখানে কারও নাম ধরে জবাব নেই। আয়াতটি আল্লাহর তিনটি জিনিসের কথা বলে। আকাশ, পৃথিবী ও এ দুয়ের মাঝের সবকিছুর রাজত্ব। কিয়ামতের জ্ঞান। আর প্রত্যেক শ্রোতার তাঁর কাছে ফিরে যাওয়া। পরের আয়াত ৪৩:৮৬ যাবে আল্লাহ ছাড়া যাদের ডাকা হয় তাদের দিকে, সুপারিশের প্রশ্নে। সে আলোচনা তার নিজের জায়গার। এখানে বাক্যটি শুধু আল্লাহকে ঘিরেই থাকে। তাফসীরকারেরা একেকটি অংশ ধরে সংক্ষেপে ব্যাখ্যা করেছেন, এ লেখাও সেই গতিতেই চলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abundance or Flawlessness",
          "bn": "প্রাচুর্য, নাকি ত্রুটিহীনতা"
        },
        "p": [
          {
            "en": "Tabaraka opens the verse. Al-Qurtubi gives its form in one line: tabaraka is the tafa'ul pattern from baraka, blessing, and he notes that he has discussed the word earlier; he adds nothing more on it here. The Muyassar spells it out as a sentence: the blessing of Allah has multiplied, His good has become abundant, and His kingdom has become great. As-Sa'di's gloss is the fullest: tabaraka means that He is exalted and magnified, His good is abundant, His attributes are vast, and His kingdom is great.",
            "bn": "আয়াতের প্রথম শব্দ তাবারাকা। কুরতুবী এক লাইনে শব্দটির গড়ন বলে দেন: বারাকা, অর্থাৎ বরকত থেকে তাফাউল ছাঁচে গঠিত। শব্দটি নিয়ে আগেই আলোচনা হয়েছে বলে তিনি উল্লেখ করেন, এখানে আর কিছু যোগ করেন না। মুয়াসসার পুরো একটি বাক্যে অর্থটা খুলে দেয়: আল্লাহর বরকত বহুগুণ হয়েছে, তাঁর কল্যাণ প্রচুর, তাঁর রাজত্ব বিশাল। সা'দীর ব্যাখ্যা সবচেয়ে বিস্তারিত। তাঁর মতে তাবারাকা মানে, তিনি সুউচ্চ ও মহিমান্বিত, তাঁর কল্যাণ অফুরন্ত, তাঁর গুণাবলি প্রশস্ত, তাঁর রাজত্ব বিশাল।"
          },
          {
            "en": "Ibn Kathir takes the word from another side. Tabaraka, he says, means that freedom from faults and deficiencies is settled for Him, because He is the Lord, the Most High, the Most Great, the Owner of all things. The Muyassar and as-Sa'di read the word as abundance: much good, wide attributes, a great kingdom. Ibn Kathir reads it as soundness, nothing lacking and nothing flawed. The two readings do not contradict each other, and neither commentator argues against the other here; each brings forward a different side of the same word.",
            "bn": "ইবন কাসীর শব্দটিকে দেখেন অন্য দিক থেকে। তাঁর ব্যাখ্যায় তাবারাকা মানে, সব দোষ আর অপূর্ণতা থেকে মুক্ত থাকা তাঁর জন্য স্থির হয়ে আছে। কারণ তিনিই রব, তিনি সুউচ্চ, মহান, সবকিছুর মালিক। মুয়াসসার আর সা'দী শব্দটিতে দেখেন প্রাচুর্য: অঢেল কল্যাণ, প্রশস্ত গুণ, বিশাল রাজত্ব। ইবন কাসীর দেখেন নিখুঁত হওয়া: কোনো কমতি নেই, কোনো খুঁত নেই। দুই ব্যাখ্যার মধ্যে বিরোধ নেই, আর এখানে কেউ কারও মত খণ্ডনও করেননি। একই শব্দের দুটি দিক দুজনে সামনে এনেছেন।"
          },
          {
            "en": "As-Sa'di then ties the gloss to the rest of the verse. Because tabaraka includes the greatness of His kingdom, he says, the verse goes on to mention how wide that kingdom is, over the heavens, the earth and what lies between them, and how wide His knowledge is. On his reading the clauses that follow are not a change of subject. They unfold what the opening word has already said.",
            "bn": "এরপর সা'দী এই ব্যাখ্যাকে আয়াতের বাকি অংশের সঙ্গে জুড়ে দেন। তাবারাকার মধ্যে যেহেতু রাজত্বের বিশালতাও আছে, তাই আয়াত সামনে গিয়ে বলে সেই রাজত্ব কত প্রশস্ত: আকাশ, পৃথিবী আর এ দুয়ের মাঝের সবকিছু জুড়ে। বলে তাঁর জ্ঞান কত প্রশস্ত, সে কথাও। সা'দীর পাঠে পরের অংশগুলো নতুন কোনো প্রসঙ্গ নয়। প্রথম শব্দটি যা বলে রেখেছে, সেটাই এগুলো খুলে খুলে দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No One to Push Back",
          "bn": "বাধা দেওয়ার কেউ নেই"
        },
        "p": [
          {
            "en": "Lahu mulku as-samawati wa-l-ardi wa ma baynahuma: His is the kingdom of the heavens and the earth and what is between them. Ibn Kathir explains it with three titles: He is their Creator, their Owner, and the One who disposes of them, with no one to push back and no one to hold Him off. At-Tabari renders mulk as sultan, authority, over the seven heavens and the earth, and reads wa ma baynahuma as all the things that lie between them. The Muyassar names seven earths as well as seven heavens, and adds that this authority is His alone.",
            "bn": "লাহু মুলকুস সামাওয়াতি ওয়াল আরদি ওয়া মা বাইনাহুমা: আকাশ, পৃথিবী আর এ দুয়ের মাঝে যা আছে, সবকিছুর রাজত্ব তাঁর। ইবন কাসীর তিনটি পরিচয়ে কথাটা বোঝান। তিনি এগুলোর স্রষ্টা, মালিক এবং এগুলোর ওপর হুকুম চালান। কেউ তাঁকে ঠেকাতে পারে না, কেউ বাধাও দিতে পারে না। তাবারী মুলক শব্দের অর্থ করেন সুলতান, অর্থাৎ কর্তৃত্ব, সাতটি আকাশ ও পৃথিবীর ওপর। ওয়া মা বাইনাহুমা বলতে তিনি বোঝেন মাঝখানের সব জিনিস। মুয়াসসার সাত আকাশের সঙ্গে সাত জমিনের কথাও বলে, আর জুড়ে দেয় যে এ কর্তৃত্ব একমাত্র তাঁরই।"
          },
          {
            "en": "At-Tabari then says what that authority means in practice: His judgment runs over all of it, and His decree is carried out among them. Ibn Kathir, in his gloss on tabaraka, describes Him as the One in whose hand are the reins of affairs, naqdan wa ibraman, undoing and making firm. The second word shares its root with abramu and mubrimun in 43:79, where people are asked whether they have settled on a scheme and told that it is Allah who settles matters. Ibn Kathir does not point to that verse; the shared root is simply there for a reader to notice.",
            "bn": "এ কর্তৃত্বের বাস্তব রূপ কী, তাবারী তাও বলেন: সবকিছুর ওপর তাঁর হুকুম চলে, আর তাদের মধ্যে তাঁর ফয়সালাই কার্যকর হয়। ইবন কাসীর তাবারাকার ব্যাখ্যায় তাঁকে বলেন সেই সত্তা, যাঁর হাতে সব কাজের লাগাম, নাকদান ওয়া ইবরামান, অর্থাৎ খুলে দেওয়া আর পাকা করা দুটোই। দ্বিতীয় শব্দটির ধাতু আর ৪৩:৭৯ আয়াতের আবরামূ ও মুবরিমূন শব্দের ধাতু একই। সেখানে প্রশ্ন করা হয়েছে, তারা কি কোনো ফন্দি পাকা করে ফেলেছে? আর বলা হয়েছে, পাকা সিদ্ধান্ত নেন আল্লাহই। ইবন কাসীর নিজে ওই আয়াতের দিকে ইঙ্গিত করেননি। একই ধাতুর এ মিল পাঠক নিজেই খেয়াল করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Inside the Praise",
          "bn": "প্রশংসার ভেতরে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Two commentators hear an argument folded into this praise. At-Tabari, right after describing the kingdom, asks: how could anyone be a partner to Him when that one is within His authority and His rule runs through him? Ibn Kathir, after Creator, Owner and Disposer, draws his conclusion in a single phrase: so glorified and exalted is He above having a child. Each reads the verse as answering, without naming them, the claims described in the verses before it: a partner, for at-Tabari, and a child, for Ibn Kathir. Neither gives the point more than a sentence.",
            "bn": "দুজন তাফসীরকার এই প্রশংসার ভেতরে একটি যুক্তি গুঁজে রাখা দেখতে পান। রাজত্বের বর্ণনা দেওয়ার ঠিক পরেই তাবারী প্রশ্ন তোলেন: যে নিজেই তাঁর কর্তৃত্বের অধীন, যার ওপর তাঁর হুকুম চলে, সে কী করে তাঁর শরীক হয়? ইবন কাসীর স্রষ্টা, মালিক ও পরিচালক বলার পর এক কথায় সিদ্ধান্ত টানেন: অতএব সন্তান থাকা থেকে তিনি পবিত্র, অনেক ঊর্ধ্বে। দুজনেই মনে করেন, আগের আয়াতগুলোতে যে দাবির কথা এসেছে, নাম না নিয়ে এ আয়াত তারই জবাব দেয়। তাবারীর কাছে সে দাবি শরীকের, ইবন কাসীরের কাছে সন্তানের। কেউই বিষয়টিকে এক বাক্যের বেশি টানেননি।"
          },
          {
            "en": "As-Sa'di, the Muyassar and al-Qurtubi do not draw that conclusion on this verse; they gloss its words and move on. The claim of a child is the subject of 43:81 and is not argued again here. One thing should be said plainly. The verse, and the commentators who connect it to the idolaters' claims, speak only of what they name: what was said in that setting and how the Qur'an answered it. It licenses nothing against any living person or community. What it asks of a reader is to check whom they themselves treat as sharing in Allah's authority.",
            "bn": "সা'দী, মুয়াসসার আর কুরতুবী এ আয়াতে এমন কোনো সিদ্ধান্ত টানেননি। তাঁরা শব্দগুলোর ব্যাখ্যা দিয়েই সামনে এগিয়েছেন। সন্তানের দাবি নিয়ে আলোচনা ৪৩:৮১ আয়াতের বিষয়, এখানে তা আবার তোলা হচ্ছে না। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি, আর যে তাফসীরকারেরা একে মুশরিকদের দাবির সঙ্গে যুক্ত করেছেন, তাঁরা বলছেন কেবল পাঠে যা আছে: সেই পরিবেশে কী বলা হয়েছিল, আর কুরআন তার কী জবাব দিয়েছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। পাঠকের কাছে এর দাবি বরং নিজেকে যাচাই করা: আমি নিজে কাকে আল্লাহর কর্তৃত্বে ভাগীদার বানিয়ে রেখেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "The Hour Kept With Him",
          "bn": "কিয়ামতের খবর তাঁর কাছেই"
        },
        "p": [
          {
            "en": "Wa 'indahu 'ilmu as-sa'ah: and with Him is the knowledge of the Hour. At-Tabari and the Muyassar describe the Hour in the same words: the Hour in which the Resurrection is established and creation is gathered from their graves to the place of reckoning. Al-Qurtubi narrows what is meant by the knowledge: it is knowledge of the time of its coming. Ibn Kathir says that none reveals it at its time except Him, which is the wording of 7:187. For al-Qurtubi and Ibn Kathir, then, what is withheld is the when, not the whether.",
            "bn": "ওয়া ইনদাহু ইলমুস সা'আহ: আর কিয়ামতের জ্ঞান তাঁরই কাছে। তাবারী আর মুয়াসসার একই ভাষায় সা'আহর পরিচয় দেন: সেই মুহূর্ত, যখন কিয়ামত কায়েম হবে, আর সৃষ্টিকে কবর থেকে তুলে হিসাবের জায়গায় জড়ো করা হবে। কুরতুবী জ্ঞানের পরিধিটা নির্দিষ্ট করে দেন: এ হলো তার সংঘটিত হওয়ার সময়ের জ্ঞান। ইবন কাসীর বলেন, নির্ধারিত সময়ে তিনি ছাড়া আর কেউ তা প্রকাশ করবে না। কথাটি হুবহু ৭:১৮৭ আয়াতের ভাষা। কুরতুবী ও ইবন কাসীরের কাছে তাই গোপন রাখা বিষয়টা কিয়ামত আসবে কি না তা নয়, কখন আসবে সেটা।"
          },
          {
            "en": "As-Sa'di finds the point in the word order. The phrase 'indahu, with Him, is placed before the knowledge of the Hour, and he says this fronting gives restriction: no one knows when the Hour will come except Him. He sets it inside a wider claim. Allah's knowledge is vast, he writes, so much so that He alone holds much of the unseen that He has shown to none of His creation, not a messenger sent, nor an angel brought near. The same order recurs at the end of the verse, ilayhi before turja'un; as-Sa'di comments only on the first.",
            "bn": "সা'দী মূল কথাটা খুঁজে পান শব্দের বিন্যাসে। ইনদাহু, অর্থাৎ 'তাঁর কাছে', শব্দটি কিয়ামতের জ্ঞানের আগে বসানো হয়েছে। তাঁর মতে এভাবে আগে আনায় অর্থটা তাঁর মধ্যেই সীমিত হয়ে যায়: কিয়ামত কখন আসবে, তিনি ছাড়া কেউ জানে না। কথাটিকে তিনি রাখেন আরও বড় এক দাবির ভেতরে। আল্লাহর জ্ঞান এত প্রশস্ত যে গায়েবের অনেক বিষয় কেবল তাঁরই জানা, সৃষ্টির কাউকে তিনি তা জানাননি। প্রেরিত কোনো রাসূলও না, নিকটতম কোনো ফেরেশতাও না। আয়াতের শেষেও একই বিন্যাস আছে, তুরজাঊনের আগে ইলাইহি। তবে সা'দী মন্তব্য করেছেন শুধু প্রথমটি নিয়েই।"
          },
          {
            "en": "A related clause, to Him is referred the knowledge of the Hour, opens 41:47. Its article quotes the report in which the Prophet ﷺ was asked when the Hour would come and discusses 31:34, where inna Allaha, truly Allah, is followed by the same words as this clause. That material is not repeated here. None of the commentators consulted for this verse attaches a hadith to it, and no account of an occasion of revelation was found for it, so the verse is read here through its place in the passage.",
            "bn": "৪১:৪৭ আয়াত শুরু হয়েছে কাছাকাছি একটি বাক্য দিয়ে: কিয়ামতের জ্ঞান তাঁর দিকেই ফেরানো হয়। সেই আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে সেই বর্ণনা, যেখানে নবী ﷺ-কে জিজ্ঞেস করা হয়েছিল কিয়ামত কখন আসবে। সেখানে ৩১:৩৪ আয়াত নিয়েও আলোচনা আছে। ওই আয়াতে ইন্নাল্লাহা, নিশ্চয় আল্লাহ, কথাটির ঠিক পরেই আসে এ বাক্যেরই শব্দগুলো। সে আলোচনা এখানে আর তোলা হলো না। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি। নাজিলের কোনো প্রেক্ষাপটের বর্ণনাও পাওয়া যায়নি। তাই আয়াতটিকে এখানে পড়া হচ্ছে আশপাশের আয়াতের ধারাবাহিকতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turja'un or Yurja'un",
          "bn": "তুরজাঊন, নাকি ইউরজাঊন"
        },
        "p": [
          {
            "en": "Wa ilayhi turja'un: and to Him you will be returned. Two of the commentators record that this ending was read in different ways. Al-Qurtubi reports that Ibn Kathir, Hamza and al-Kisa'i read wa ilayhi yurja'un, with ya, while the rest read with ta. Al-Baghawi gives the ya reading to Ibn Kathir and al-Kisa'i only, and the ta reading to the others. The two lists differ on Hamza. Neither commentator explains the difference, and it is left here as each of them gives it.",
            "bn": "ওয়া ইলাইহি তুরজাঊন: আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। দুজন তাফসীরকার জানান, আয়াতের এই শেষ অংশ একাধিকভাবে পড়া হয়েছে। কুরতুবীর বর্ণনায় ইবন কাসীর, হামযা ও কিসাঈ পড়েছেন ওয়া ইলাইহি ইউরজাঊন, 'ইয়া' দিয়ে, আর বাকিরা পড়েছেন 'তা' দিয়ে। বাগাভী 'ইয়া'-এর পাঠ দেন শুধু ইবন কাসীর ও কিসাঈর নামে, আর 'তা'-এর পাঠ বাকিদের নামে। দুই তালিকার পার্থক্য হামযাকে নিয়ে। এ পার্থক্যের কোনো ব্যাখ্যা দুজনের কেউ দেননি। তাই এখানেও তা রাখা হলো যেভাবে প্রত্যেকে দিয়েছেন, সেভাবেই।"
          },
          {
            "en": "The Ibn Kathir in these lists is named for how he read (al-Qurtubi's word is qara'a), so he is a reader here, not the commentator quoted elsewhere. With ta the verb addresses the listeners: you will be returned. With ya it speaks about them: they will be returned. Al-Qurtubi adds a second difference, in the first vowel. Ibn Muhaysin, Humayd, Ya'qub and Ibn Abi Ishaq, he says, read the first letter with a fatha, in keeping with their general practice, and the rest read it with a damma. The fatha makes the verb active: you return, rather than you are returned.",
            "bn": "এ তালিকাগুলোতে ইবন কাসীরের নাম এসেছে তাঁর পাঠের জন্য (কুরতুবীর শব্দ 'কারাআ', অর্থাৎ তিনি পড়েছেন)। তাই এখানে তিনি একজন কারী, এ লেখার অন্যত্র যে তাফসীরকারের উদ্ধৃতি এসেছে, তিনি নন। 'তা' দিয়ে পড়লে ক্রিয়াটি শ্রোতাদের সরাসরি সম্বোধন করে: তোমাদের ফিরিয়ে নেওয়া হবে। 'ইয়া' দিয়ে পড়লে কথা হয় তাদের সম্পর্কে: তাদের ফিরিয়ে নেওয়া হবে। কুরতুবী আরেকটি পার্থক্যও উল্লেখ করেন, প্রথম অক্ষরের স্বরচিহ্নে। তাঁর বর্ণনায় ইবন মুহাইসিন, হুমাইদ, ইয়াকুব ও ইবন আবী ইসহাক নিজেদের সাধারণ রীতি অনুযায়ী প্রথম অক্ষরে যবর দিয়ে পড়েছেন, বাকিরা পেশ দিয়ে। যবর দিলে অর্থ দাঁড়ায়, তোমরা ফিরে যাবে। পেশ দিলে, তোমাদের ফিরিয়ে নেওয়া হবে।"
          },
          {
            "en": "At-Tabari, Ibn Kathir, the Muyassar and as-Sa'di explain the clause as it stands before them and do not mention the other readings. At-Tabari makes the address explicit by adding ayyuha an-nas, O people: to Him you are brought back after your deaths. The Muyassar uses the same phrase. Whichever reading is followed, the destination is the same word, ilayhi, to Him.",
            "bn": "তাবারী, ইবন কাসীর, মুয়াসসার ও সা'দী বাক্যটি যেভাবে তাঁদের সামনে আছে সেভাবেই ব্যাখ্যা করেছেন, অন্য পাঠগুলোর কথা তোলেননি। তাবারী আইয়ুহান নাস, অর্থাৎ 'হে মানুষ' কথাটি জুড়ে দিয়ে সম্বোধনটা স্পষ্ট করেন: মৃত্যুর পরে তোমাদের তাঁর কাছেই ফিরিয়ে আনা হবে। মুয়াসসারও একই কথা ব্যবহার করে। যে পাঠই ধরা হোক, গন্তব্যের শব্দটি একই, ইলাইহি, তাঁর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned, Then Repaid",
          "bn": "ফেরা, তারপর প্রতিদান"
        },
        "p": [
          {
            "en": "What follows the return? The commentators answer in nearly the same words. At-Tabari: He repays the one who did good for his good and the one who did evil for his evil. Ibn Kathir: He repays each person for his deed, if good then good, and if evil then evil. The Muyassar: He repays each as he deserves. As-Sa'di places the return in the next life and describes it as judgment: He will judge between you with His just judgment.",
            "bn": "ফিরে যাওয়ার পর কী? তাফসীরকারদের উত্তর প্রায় একই ভাষায়। তাবারী বলেন, যে ভালো করেছে তাকে তিনি তার ভালোর প্রতিদান দেবেন, আর যে মন্দ করেছে তাকে তার মন্দের। ইবন কাসীর বলেন, প্রত্যেককে তার আমলের প্রতিদান দেবেন, ভালো হলে ভালো, মন্দ হলে মন্দ। মুয়াসসার বলে, যার যা প্রাপ্য তাকে তা-ই দেবেন। সা'দী এই ফেরাকে রাখেন আখিরাতে, আর একে বলেন বিচার: তিনি তাঁর ন্যায়বিচার দিয়ে তোমাদের মধ্যে ফয়সালা করবেন।"
          },
          {
            "en": "As-Sa'di also explains why the return closes the verse: the completeness of Allah's kingdom means that He owns this world and the next. His last sentence looks ahead, saying that none of His creation owns anything of the matter, and nobody steps forward to intercede with Him except by His leave; the next verse takes that up. Beyond these glosses the texts consulted here are silent. Ma'arif al-Qur'an's comment on this group of verses addresses 43:81 only, and no commentator here names a sign or a date for the Hour under this verse.",
            "bn": "আয়াতটি কেন ফেরার কথা দিয়ে শেষ হলো, সা'দী তাও ব্যাখ্যা করেন। আল্লাহর রাজত্ব পরিপূর্ণ, তাই দুনিয়া আর আখিরাত দুটোরই মালিক তিনি। তাঁর শেষ বাক্যটি সামনের দিকে তাকায়। সৃষ্টির কেউ কোনো বিষয়ের মালিক নয়, আর তাঁর অনুমতি ছাড়া কেউ তাঁর কাছে সুপারিশ করতে এগোতে পারে না। পরের আয়াত এ প্রসঙ্গটি তুলে নেয়। এসব ব্যাখ্যার বাইরে সংগৃহীত লেখাগুলো আর কিছু বলে না। এই আয়াতগুচ্ছে মাআরিফুল কুরআনের আলোচনা শুধু ৪৩:৮১ আয়াত নিয়ে। আর এখানকার কোনো তাফসীরকার এ আয়াতের অধীনে কিয়ামতের কোনো আলামত বা দিন-তারিখের কথা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Loosen, Loosen, Tighten",
          "bn": "দুই বাঁধন আলগা, এক বাঁধন শক্ত"
        },
        "p": [
          {
            "en": "Read slowly, the verse puts a believer's priorities in order. The first clause loosens the grip on possessions and positions, since each of them sits inside a kingdom that is not ours and that no one resists. The second loosens the grip on curiosity about the end: if, as as-Sa'di reads it, no one but Allah knows when the Hour comes, then any confident date offered for it claims what the verse keeps with Him. The third tightens the grip on today, because the return is followed by repayment for deeds.",
            "bn": "ধীরে পড়লে আয়াতটি একজন মুমিনের অগ্রাধিকারগুলো গুছিয়ে দেয়। প্রথম অংশ সম্পদ আর পদমর্যাদার ওপর মুঠি আলগা করে। এসবের প্রতিটিই এমন এক রাজত্বের ভেতরে, যা আমাদের নয়, যাকে কেউ ঠেকাতে পারে না। দ্বিতীয় অংশ আলগা করে শেষ সময় নিয়ে কৌতূহলের মুঠি। সা'দী যেমন পড়েছেন, কিয়ামত কখন আসবে তা যদি আল্লাহ ছাড়া কেউ না জানে, তবে জোর দিয়ে কেউ কোনো দিন-তারিখ বললে সে এমন জ্ঞান দাবি করে, যা আয়াত আল্লাহর কাছেই রেখেছে। তৃতীয় অংশ আজকের দিনের ওপর মুঠি শক্ত করে, কারণ ফেরার পরেই আসে আমলের প্রতিদান।"
          },
          {
            "en": "The opening word sets the tone for all three. The kingdom, the hidden knowledge and the return are not set out as threats to be endured. They are grounds for saying tabaraka: abundant in good, as the Muyassar and as-Sa'di read it, and free of every flaw, as Ibn Kathir reads it. A reader can carry both readings home. What I hold belongs to One whose good is abundant, and the One I return to judges without any flaw.",
            "bn": "প্রথম শব্দটিই তিনটি অংশের সুর বেঁধে দেয়। রাজত্ব, গোপন জ্ঞান আর ফিরে যাওয়া, এগুলো সহ্য করার মতো হুমকি হিসেবে আসেনি। এগুলো তাবারাকা বলার কারণ। মুয়াসসার ও সা'দীর পাঠে তিনি কল্যাণে অফুরন্ত, ইবন কাসীরের পাঠে সব খুঁত থেকে মুক্ত। পাঠক দুটো অর্থই সঙ্গে নিয়ে যেতে পারেন। আমার হাতে যা আছে, তার মালিক এমন একজন যাঁর কল্যাণ অফুরন্ত। আর যাঁর কাছে ফিরে যাব, তাঁর বিচারে কোনো খুঁত নেই।"
          }
        ]
      }
    ]
  },
  "43:87": {
    "sections": [
      {
        "h": {
          "en": "From the Invoked to the Invokers",
          "bn": "যাদের ডাকা হয়, থেকে যারা ডাকে"
        },
        "p": [
          {
            "en": "The verse before this one closes a door. Those whom the associators call on besides Allah, says 43:86, own no power of intercession, except whoever bears witness to the truth knowingly. Then this verse turns from the ones invoked to the ones invoking them, and puts a question to them: wa-la-in sa'altahum man khalaqahum, and if you asked them who created them. Their answer is given before they speak it, la-yaqulunna Allah, they will surely say Allah. And the verse ends on a question of its own: fa-anna yu'fakun, so how are they turned away?",
            "bn": "আগের আয়াতটি একটা দরজা বন্ধ করে দেয়। ৪৩:৮৬ বলছে, আল্লাহকে বাদ দিয়ে মুশরিকরা যাদের ডাকে, সুপারিশের কোনো ক্ষমতা তাদের নেই। ব্যতিক্রম কেবল সে, যে জেনে-বুঝে সত্যের সাক্ষ্য দেয়। এরপর এ আয়াত নজর ফেরায় যাদের ডাকা হয় তাদের থেকে যারা ডাকে তাদের দিকে, আর তাদের সামনে একটা প্রশ্ন রাখে: ওয়া লাইন সাআলতাহুম মান খালাকাহুম, তুমি যদি তাদের জিজ্ঞেস কর কে তাদের সৃষ্টি করেছে। তারা মুখ খোলার আগেই উত্তরটা বলে দেওয়া হয়েছে: লা ইয়াকূলুন্নাল্লাহ, তারা অবশ্যই বলবে, আল্লাহ। আর আয়াত শেষ হয় নিজস্ব এক প্রশ্নে: ফাআন্না ইউ'ফাকূন, তবে কোথায় তাদের ফিরিয়ে নেওয়া হচ্ছে?"
          },
          {
            "en": "Al-Qurtubi ties the two verses together in his gloss. How, he asks, do they turn from His worship and turn aside, until they have associated others with Him, hoping for their intercession? The word he uses, shafa'a, is the word of 43:86. Read this way, the sequence is tight. The verse before says that the ones invoked own no intercession, and this verse shows that the people invoking them had already named their Creator. The hope was placed in the wrong hands by people whose own answer already pointed to Him.",
            "bn": "কুরতুবী তাঁর ব্যাখ্যায় দুটি আয়াতকে এক সুতোয় গেঁথে দেন। তাঁর প্রশ্ন: তারা কীভাবে তাঁর ইবাদত থেকে উল্টে যায়, মুখ ফিরিয়ে নেয়, শেষে অন্যদের তাঁর শরিক বানায় এই আশায় যে ওরা তাদের জন্য সুপারিশ করবে? তিনি যে শব্দটা ব্যবহার করেন, শাফাআত, সেটা ৪৩:৮৬-এরই শব্দ। এভাবে পড়লে আয়াত দুটির যোগসূত্র খুব ঘন। আগের আয়াত বলছে, যাদের ডাকা হয় তাদের হাতে সুপারিশ নেই। আর এ আয়াত দেখায়, যারা ডাকছে তারা নিজেরাই স্রষ্টার নাম আগে বলে রেখেছে। আশা গিয়ে পড়েছিল ভুল হাতে, অথচ তাদের নিজেদের উত্তরই দেখিয়ে দিচ্ছিল সঠিক জনকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About Their Own Making",
          "bn": "নিজেদের সৃষ্টি নিয়েই প্রশ্ন"
        },
        "p": [
          {
            "en": "The same opening appears earlier in this surah. In 43:9 the question is who created the heavens and the earth, and the reply is given in full: the Mighty, the Knowing created them. In 29:61 the question again concerns the heavens and the earth, with the sun and moon made subject, and in 31:25 the heavens and the earth alone. Here the object has changed. The question is man khalaqahum, who created them, and the thing being asked about is the person answering. The reply also shrinks to a single name.",
            "bn": "এই সূরায় একই রকম শুরু আগেও এসেছে। ৪৩:৯ আয়াতে প্রশ্ন ছিল, আকাশমণ্ডলী ও পৃথিবী কে সৃষ্টি করেছেন, আর উত্তর এসেছিল পুরো বাক্যে: এগুলো সৃষ্টি করেছেন মহাপরাক্রমশালী, সর্বজ্ঞ। ২৯:৬১ আয়াতেও প্রশ্ন আকাশ আর পৃথিবী নিয়ে, সঙ্গে সূর্য ও চাঁদকে নিয়ন্ত্রণে রাখার কথা। ৩১:২৫ আয়াতে শুধু আকাশ আর পৃথিবী। এখানে প্রশ্নের বিষয় বদলে গেছে। প্রশ্নটা মান খালাকাহুম, কে তাদের সৃষ্টি করেছে। অর্থাৎ যাকে নিয়ে প্রশ্ন, সে নিজেই উত্তরদাতা। উত্তরও ছোট হয়ে এসেছে একটিমাত্র নামে।"
          },
          {
            "en": "The commentators fill out that name in the first person. At-Tabari has them say, Allah created us, and the Muyassar gives the same words. Al-Qurtubi adds what the admission contains: they would acknowledge that Allah created them after they had been nothing at all. Ibn Kathir widens it: they confess that He is the Creator of all things, alone, with no partner in that. On every one of these readings the answer costs the speaker nothing to give. It is simply what they already hold to be true about their own beginning.",
            "bn": "তাফসীরকারেরা ওই একটি নামকে খুলে বলেন উত্তরদাতার নিজের জবানিতে। তাবারীর ভাষায় তারা বলবে, আল্লাহ আমাদের সৃষ্টি করেছেন। মুয়াসসারেও হুবহু একই কথা। কুরতুবী জানান, এই স্বীকারোক্তির ভেতরে কী আছে: তারা মেনে নেবে যে তারা কিছুই ছিল না, তারপর আল্লাহ তাদের সৃষ্টি করেছেন। ইবন কাসীর পরিসরটা বাড়িয়ে দেন: তারা স্বীকার করে যে তিনিই সবকিছুর একক স্রষ্টা, এতে তাঁর কোনো শরিক নেই। এর কোনো ব্যাখ্যাতেই উত্তরটা দিতে তাদের কষ্ট হয় না। নিজেদের শুরু নিয়ে যা তারা আগে থেকেই সত্য বলে মানে, এ শুধু সেটুকুই।"
          },
          {
            "en": "The parallels do not all close the same way. 29:61 ends with the same two words as this verse, fa-anna yu'fakun. 29:63 and 31:25 instead tell the Prophet ﷺ to say, praise belongs to Allah, and then note what most of them fail to grasp. The articles on those two verses follow the argument from that admission at length, and it is not retold here. What this verse adds is narrower and closer to home: instead of the sky, the question is about the one who answers.",
            "bn": "এই সমান্তরাল আয়াতগুলোর সমাপ্তি সব এক রকম নয়। ২৯:৬১ শেষ হয়েছে এ আয়াতের মতো একই দুটি শব্দে, ফাআন্না ইউ'ফাকূন। আর ২৯:৬৩ ও ৩১:২৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, সব প্রশংসা আল্লাহর। তারপর জানানো হয়েছে, তাদের বেশির ভাগ কী বুঝতে পারে না। ওই স্বীকারোক্তি থেকে যে যুক্তি দাঁড়ায়, সে দুটি আয়াতের প্রবন্ধে তা বিস্তারিত এসেছে, তাই এখানে আর দোহরানো হলো না। এ আয়াত যা যোগ করে তা আরও সরু, আরও কাছের: প্রশ্নটা আকাশ নিয়ে নয়, যে উত্তর দিচ্ছে তাকে নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Being Asked",
          "bn": "প্রশ্নটা কাকে করা হচ্ছে"
        },
        "p": [
          {
            "en": "Most of the commentaries fetched for this verse read them as the associators. At-Tabari makes the address explicit: and if you asked, O Muhammad, these associators from your people. The Muyassar has the same, addressed to the Messenger. Ibn Kathir describes them as those who associate partners with Allah and worship others alongside Him, and as-Sa'di calls them simply the associators. Al-Qurtubi opens with this reading too. On it, the question goes to the worshippers, and their own reply is turned into the case against their worship.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর বেশির ভাগ 'তাদের' বলতে বোঝে মুশরিকদের। তাবারী সম্বোধনটা স্পষ্ট করে দেন: হে মুহাম্মাদ, তোমার কওমের এই মুশরিকদের যদি তুমি জিজ্ঞেস কর। মুয়াসসারেও একই কথা, রাসূলকে সম্বোধন করে। ইবন কাসীরের বর্ণনায় তারা সেই লোক, যারা আল্লাহর সঙ্গে শরিক করে আর তাঁর পাশাপাশি অন্যদের ইবাদত করে। সা'দী তাদের সোজাসুজি মুশরিক বলেন। কুরতুবীও শুরু করেন এই ব্যাখ্যা দিয়ে। এ পাঠে প্রশ্ন যায় উপাসকদের কাছে, আর তাদের নিজেদের উত্তরই হয়ে দাঁড়ায় তাদের ইবাদতের বিরুদ্ধে প্রমাণ।"
          },
          {
            "en": "Then al-Qurtubi records a second reading under the words wa-qila, it has been said. On this reading the question is put to the angels and to 'Isa (AS): if you asked them who created them, they would say Allah. And fa-anna yu'fakun then means, how are these people turned away, in claiming them as gods? The ones worshipped would themselves name their Creator, so those who worship them are left with no ground. Al-Qurtubi names no one for this view and does not weigh it against the first.",
            "bn": "এরপর কুরতুবী 'ওয়া কীলা', অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে দ্বিতীয় এক ব্যাখ্যা উল্লেখ করেন। এ ব্যাখ্যায় প্রশ্নটা করা হচ্ছে ফেরেশতাদের আর ঈসা (আঃ)-কে: তুমি যদি তাদের জিজ্ঞেস কর কে তাদের সৃষ্টি করেছে, তারা বলবে, আল্লাহ। তখন ফাআন্না ইউ'ফাকূন-এর অর্থ দাঁড়ায়: এরা তাদের ইলাহ দাবি করে কোথায় ফিরে যাচ্ছে? যাদের ইবাদত করা হয়, তারা নিজেরাই নিজেদের স্রষ্টার নাম বলবে। তাহলে যারা তাদের ইবাদত করে, তাদের পায়ের নিচে আর কোনো মাটি থাকে না। এই মত কার, কুরতুবী তা বলেননি, আর প্রথম মতের সঙ্গে এর তুলনাও করেননি।"
          },
          {
            "en": "The surah gives the second reading something to stand on, though al-Qurtubi does not draw the link himself. In 43:19 the angels are called servants of the Most Merciful, and in 43:59 the son of Maryam is called nothing but a servant on whom Allah bestowed favour. Both readings are reported here as he gives them, side by side. Either way, the verse rests on an answer about who creates, and that answer ought to settle the question of who is worshipped.",
            "bn": "দ্বিতীয় ব্যাখ্যাটির পক্ষে সূরার ভেতরেই কিছু ভিত্তি আছে, যদিও কুরতুবী নিজে এই যোগসূত্র টানেননি। ৪৩:১৯ আয়াতে ফেরেশতাদের বলা হয়েছে দয়াময়ের বান্দা। আর ৪৩:৫৯ আয়াতে মারইয়ামের পুত্র সম্পর্কে বলা হয়েছে, তিনি একজন বান্দা ছাড়া আর কিছু নন, যাঁর উপর আল্লাহ অনুগ্রহ করেছেন। দুটি ব্যাখ্যাই এখানে তিনি যেভাবে দিয়েছেন সেভাবে পাশাপাশি রাখা হলো। যেভাবেই পড়া হোক, আয়াতের ভিত্তি একটাই উত্তর: সৃষ্টি কে করেন। আর সেই উত্তরেই মীমাংসা হয়ে যাওয়ার কথা, ইবাদত পাবেন কে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Overturning",
          "bn": "উল্টে দেওয়ার ক্রিয়া"
        },
        "p": [
          {
            "en": "Yu'fakun comes from the root a-f-k. Al-Qurtubi gives its sense in one line: afakahu ya'fikuhu afkan means he overturned him and turned him away from a thing. As a witness he cites 46:22, where a people answer the prophet who warned them: have you come li-ta'fikana 'an alihatina, to turn us away from our gods? The same verb sits in both verses, but the direction is reversed. There they feared being turned from their gods. Here they have been turned from the worship of the One they name as their Creator.",
            "bn": "ইউ'ফাকূন এসেছে আ-ফ-ক ধাতু থেকে। কুরতুবী এক লাইনে এর অর্থ বলে দেন: আফাকাহূ ইয়া'ফিকুহূ আফকান মানে তাকে উল্টে দিল, কোনো কিছু থেকে ঘুরিয়ে দিল। প্রমাণ হিসেবে তিনি আনেন ৪৬:২২ আয়াত। সেখানে এক জাতি তাদের সতর্ককারী নবীকে জবাব দিচ্ছে: তুমি কি এসেছ লিতা'ফিকানা আন আলিহাতিনা, আমাদের উপাস্যদের থেকে আমাদের ফিরিয়ে নিতে? দুই আয়াতে একই ক্রিয়া, কিন্তু দিক উল্টো। সেখানে তাদের ভয় ছিল উপাস্যদের থেকে ফিরে যাওয়ার। আর এখানে তারা ফিরে গেছে তাঁরই ইবাদত থেকে, যাঁকে তারা নিজেদের স্রষ্টা বলে মানে।"
          },
          {
            "en": "The commentators read the little word anna in two shades. At-Tabari renders it fa-ayy wajh, by which way, or in which direction: by which way are they turned from the worship of Him who created them? And he adds a second clause: and they are deprived of reaching the truth in His worship. Al-Qurtubi and the Muyassar read anna as kayfa, how: how do they turn about and turn away from His worship, and associate others with Him? Al-Baghawi says only this: they are turned away from His worship.",
            "bn": "ছোট্ট শব্দ আন্না-কে তাফসীরকারেরা পড়েন দুই রঙে। তাবারী এর অর্থ করেন ফাআইয়্যি ওয়াজহ, অর্থাৎ কোন পথে, কোন দিকে: যিনি তাদের সৃষ্টি করেছেন, তাঁর ইবাদত থেকে কোন পথে তাদের ঘুরিয়ে নেওয়া হচ্ছে? সঙ্গে তিনি আরেকটি কথা জুড়ে দেন: তাঁর ইবাদতে সত্যে পৌঁছানো থেকে তারা বঞ্চিত হচ্ছে। কুরতুবী আর মুয়াসসার আন্না-কে পড়েন কাইফা অর্থে, মানে কীভাবে: কীভাবে তারা উল্টে যায়, তাঁর ইবাদত থেকে মুখ ফেরায়, আর অন্যকে তাঁর শরিক বানায়? বাগাভী শুধু এটুকু বলেন: তাদের তাঁর ইবাদত থেকে ফিরিয়ে নেওয়া হয়।"
          },
          {
            "en": "The verb is passive, and the verse does not name who turns them. None of the commentaries fetched here names one either; they speak only of what the people are turned from, and those that gloss it agree: the worship of Allah. As-Sa'di adds sincerity to Him alone. The same two words, anna yu'fakun, also close 5:75, after the son of Maryam and his mother are described as eating food. In both places the question is the same: the evidence is plain, and still they turn.",
            "bn": "ক্রিয়াটি কর্মবাচ্যে, আর কে তাদের ফিরিয়ে নিচ্ছে, আয়াত তা বলে না। এখানে সংগ্রহ করা কোনো তাফসীরও তা বলে না। তারা শুধু বলে, কিসের থেকে মানুষগুলো ফিরে যাচ্ছে। আর যাঁরা এর ব্যাখ্যা দিয়েছেন, সবার উত্তর এক: আল্লাহর ইবাদত। সা'দী এর সঙ্গে যোগ করেন একমাত্র তাঁর জন্য ইখলাস। একই দুটি শব্দ, আন্না ইউ'ফাকূন, ৫:৭৫ আয়াতের শেষেও এসেছে। সেখানে মারইয়ামের পুত্র আর তাঁর মায়ের কথা বলা হয়েছে, যাঁরা খাবার খেতেন। দুই জায়গাতেই প্রশ্নের সুর এক: প্রমাণ স্পষ্ট, তবু তারা ফিরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Owning Nothing, Able for Nothing",
          "bn": "যার মালিকানা নেই, সামর্থ্যও নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the two halves of their position next to each other. They acknowledge that He is the Creator of all things, alone, with no partner in that. And with this, he says, they worship alongside Him others who own nothing and are able to do nothing. His phrase for the false gods, man la yamliku shay'an, those who own nothing, uses the same root as the verse before, wa-la yamliku, they do not own intercession. The two verses describe the same emptiness from either side.",
            "bn": "ইবন কাসীর তাদের অবস্থানের দুই অংশ পাশাপাশি রেখে দেখান। তারা মানে যে তিনিই সবকিছুর স্রষ্টা, একা, এতে তাঁর কোনো শরিক নেই। আবার এর পরও, তিনি বলেন, তাঁর পাশাপাশি তারা এমন সব সত্তার ইবাদত করে, যারা কোনো কিছুর মালিক নয়, কোনো কিছুর সামর্থ্যও রাখে না। মিথ্যা উপাস্যদের সম্পর্কে তাঁর বাক্যাংশ, মান লা ইয়ামলিকু শাইআন, যারা কিছুরই মালিক নয়। এর ধাতু আর আগের আয়াতের ওয়া লা ইয়ামলিকু, সুপারিশের মালিক নয়, একই। দুই আয়াত একই শূন্যতাকে দেখায় দুই দিক থেকে।"
          },
          {
            "en": "Then he gives his verdict without softening it. In this, he writes, they are at the very limit of ignorance, of folly and of feebleness of mind, and for that reason Allah said, fa-anna yu'fakun. For Ibn Kathir the closing question is the verse's own judgement on the gap between their answer and their worship. He needs nothing outside the verse to reach it. The people's reply and their practice, set next to each other, are enough.",
            "bn": "এরপর তিনি কোনো রাখঢাক ছাড়াই রায় দেন। এ ব্যাপারে, তিনি লেখেন, তারা অজ্ঞতা, নির্বুদ্ধিতা আর বুদ্ধির দুর্বলতার একেবারে শেষ সীমায়। আর এ কারণেই আল্লাহ বলেছেন, ফাআন্না ইউ'ফাকূন। ইবন কাসীরের কাছে শেষের প্রশ্নটাই আয়াতের নিজস্ব রায়, তাদের উত্তর আর তাদের ইবাদতের মধ্যকার ফারাকের উপর। সে রায়ে পৌঁছাতে আয়াতের বাইরের কিছু তাঁর লাগে না। মানুষগুলোর উত্তর আর তাদের আমল পাশাপাশি রাখলেই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "An Admission That Binds",
          "bn": "যে স্বীকারোক্তি দায় চাপায়"
        },
        "p": [
          {
            "en": "As-Sa'di names the subject of the question precisely. If you asked the associators about tawhid ar-rububiyya, the oneness of Allah as Lord, and about who the Creator is, they would affirm that it is Allah alone, with no partner. Then he turns the verse's question into an exclamation: so how are they turned away from the worship of Allah and from sincerity to Him alone! The first half of the verse concerns who creates. The second half, on his reading, concerns who is worshipped.",
            "bn": "প্রশ্নের বিষয়টা সা'দী নির্দিষ্ট করে বলেন। মুশরিকদের যদি তাওহীদুর রুবূবিয়্যাহ, অর্থাৎ রব হিসেবে আল্লাহর একত্ব সম্পর্কে জিজ্ঞেস করা হয়, স্রষ্টা কে তা জানতে চাওয়া হয়, তারা স্বীকার করবে যে তিনি আল্লাহ, একা, তাঁর কোনো শরিক নেই। তারপর তিনি আয়াতের প্রশ্নটাকে বিস্ময়ে রূপ দেন: তবে আল্লাহর ইবাদত আর একমাত্র তাঁর প্রতি ইখলাস থেকে কীভাবে তাদের ফিরিয়ে নেওয়া হয়! তাঁর পাঠে আয়াতের প্রথম অর্ধেক সৃষ্টি নিয়ে, কে সৃষ্টি করেন। আর দ্বিতীয় অর্ধেক ইবাদত নিয়ে, ইবাদত পাবেন কে।"
          },
          {
            "en": "His closing sentence makes the link a binding one. Their affirmation of tawhid ar-rububiyya, he writes, obliges them to affirm tawhid al-uluhiyya, His oneness as the One worshipped, and this is among the greatest proofs that shirk is false. The proof asks the listener to accept no premise he does not already hold. It takes his own answer and asks him to follow it one step. The articles on 29:63 and 31:25 trace this argument further, with the commentators' wording for each verse.",
            "bn": "তাঁর শেষ বাক্যটি যোগসূত্রটাকে বাধ্যতামূলক করে দেয়। তাঁর ভাষায়, তাওহীদুর রুবূবিয়্যাহর স্বীকৃতি তাদের উপর তাওহীদুল উলূহিয়্যাহর স্বীকৃতিও অনিবার্য করে, অর্থাৎ ইবাদত পাওয়ার ক্ষেত্রেও তিনি এক। আর এটি শিরক বাতিল হওয়ার সবচেয়ে বড় প্রমাণগুলোর একটি। এ প্রমাণ শ্রোতার উপর নতুন কোনো কথা চাপায় না, যা সে আগে থেকে মানে না। তার নিজের উত্তরটাই হাতে নিয়ে শুধু এক ধাপ এগোতে বলে। ২৯:৬৩ ও ৩১:২৫ আয়াতের প্রবন্ধে এ যুক্তি আরও বিস্তারে এসেছে, প্রতিটি আয়াতের জন্য তাফসীরকারদের নিজস্ব ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Complaint Comes Next",
          "bn": "এরপর আসে এক অভিযোগ"
        },
        "p": [
          {
            "en": "The next verse changes voice. Wa-qilihi ya rabbi: and his saying, O my Lord, these are a people who do not believe. Ibn Kathir, in the abridged English rendering of his work, takes the speaker to be Muhammad ﷺ complaining to his Lord about his people, and gives this as the view of Ibn Mas'ud, Mujahid and Qatadah. That verse has its own place in this collection. Here it is enough to see the order: the people are asked, they answer correctly, they turn away anyway, and then the Messenger ﷺ brings it to his Lord.",
            "bn": "এর পরের আয়াতে কণ্ঠ বদলে যায়। ওয়া কীলিহী ইয়া রাব্বি: আর তাঁর কথা, হে আমার রব, এরা এমন এক জাতি যারা ঈমান আনে না। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে বলা হয়েছে, এ কথা মুহাম্মাদ ﷺ-এর, তিনি তাঁর কওমের ব্যাপারে রবের কাছে অভিযোগ করছেন। এ মত ইবন মাসঊদ (রাঃ), মুজাহিদ ও কাতাদার বলে সেখানে উল্লেখ আছে। সে আয়াতের আলোচনা তার নিজের জায়গায় হবে। এখানে শুধু ক্রমটা খেয়াল করার মতো: মানুষগুলোকে প্রশ্ন করা হয়, তারা ঠিক উত্তর দেয়, তবু মুখ ফিরিয়ে নেয়, আর তারপর রাসূল ﷺ বিষয়টি নিয়ে যান তাঁর রবের কাছে।"
          },
          {
            "en": "It is worth saying what the sources here do not add. None of the commentaries fetched for this verse attaches a hadith to it or reports an occasion of its revelation, so no narration is quoted in this article. Ma'arif al-Qur'an treats this passage together, but its comment discusses only 43:81 and says nothing about this verse. What the verse offers is its own wording and the commentators' readings of it, and that is what the article has kept to.",
            "bn": "এখানকার উৎসগুলো কী যোগ করে না, সেটাও বলা দরকার। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো প্রেক্ষাপটও বর্ণনা করেনি। তাই এ প্রবন্ধে কোনো বর্ণনা উদ্ধৃত হয়নি। মাআরিফুল কুরআন এই অংশটিকে একসঙ্গে আলোচনা করেছে, কিন্তু তার মন্তব্য কেবল ৪৩:৮১ আয়াত নিয়ে, এ আয়াত সম্পর্কে কিছু বলে না। আয়াত নিজে যা দেয় তা হলো তার শব্দ আর সেগুলোর উপর তাফসীরকারদের ব্যাখ্যা। প্রবন্ধটি সেটুকুর মধ্যেই থেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Answer on My Tongue",
          "bn": "একই উত্তর আমার মুখেও"
        },
        "p": [
          {
            "en": "A plain word first. The verse describes what it describes: associators among the Prophet's people, in his time, who named Allah as their Creator and worshipped others beside Him. It licenses nothing against any living person or community. It gives no one the right to point at a neighbour and call him one of them, and it is not a tool for sorting the people around us. The judgement in fa-anna yu'fakun is Allah's question about the people the verse describes, and the judgement stays His.",
            "bn": "আগে একটা সোজা কথা। আয়াতটি যা বর্ণনা করে, শুধু সেটাই বর্ণনা করে: নবী ﷺ-এর সময়ে তাঁর কওমের সেই মুশরিকরা, যারা আল্লাহকে নিজেদের স্রষ্টা বলে মানত, অথচ তাঁর পাশাপাশি অন্যদের ইবাদত করত। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে 'ওদেরই একজন' বলার অধিকার এটি কাউকে দেয় না। আশপাশের মানুষকে ভাগ করার হাতিয়ারও এটি নয়। ফাআন্না ইউ'ফাকূন-এর রায় আল্লাহর প্রশ্ন, আয়াতে বর্ণিত মানুষগুলো সম্পর্কে, আর সে রায় তাঁরই থাকে।"
          },
          {
            "en": "What the verse does hand the reader is a mirror. I give the same answer they gave, and I give it sincerely: Allah created me, after I was nothing. The commentators locate their failure not in that answer but in where their worship, and their hope of someone to speak for them, went afterwards. So the question worth carrying out of this verse is not whether I know who made me. It is where my hope runs first when I need something, and whom I fear when I am afraid.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয় তা এক আয়না। তারা যে উত্তর দিয়েছিল, আমিও সেই উত্তর দিই, আর মন থেকেই দিই: আমি কিছুই ছিলাম না, আল্লাহ আমাকে সৃষ্টি করেছেন। তাফসীরকারেরা তাদের ব্যর্থতা খুঁজে পান ওই উত্তরে নয়, বরং তার পরে তাদের ইবাদত কোথায় গেল, কে তাদের হয়ে কথা বলবে সেই আশা কার কাছে গেল, সেখানে। তাই এ আয়াত থেকে যে প্রশ্নটা সঙ্গে নিয়ে যাওয়ার মতো, তা এই নয় যে আমাকে কে বানিয়েছেন তা আমি জানি কি না। প্রশ্ন হলো, কিছু দরকার হলে আমার আশা সবার আগে কার দিকে ছোটে, আর ভয় পেলে আমি কাকে ভয় করি।"
          },
          {
            "en": "At-Tabari's second clause gives the cost in a phrase: they are deprived of reaching the truth in His worship. Knowing the Creator did not, by itself, carry them to the truth in worship; it had to be followed. That is the work this verse leaves for each day. When the need comes, the answer already given at the start, Allah, is what to act on: turn to Him, ask Him, and let nothing turn the heart away from Him whom it already names.",
            "bn": "তাবারীর দ্বিতীয় কথাটি এক বাক্যে ক্ষতির হিসাবটা দিয়ে দেয়: তাঁর ইবাদতে সত্যে পৌঁছানো থেকে তারা বঞ্চিত হয়। স্রষ্টাকে চেনা নিজে নিজে তাদের ইবাদতের সত্যে পৌঁছে দেয়নি। চেনার পর সে পথে চলতে হতো। প্রতিদিনের জন্য এ আয়াত সেই কাজটাই রেখে যায়। দরকার যখন আসে, তখন শুরুতেই যে উত্তর দেওয়া হয়ে গেছে, আল্লাহ, সেটার উপরই আমল করতে হবে: তাঁর দিকে ফিরুন, তাঁর কাছেই চান। আর যাঁর নাম অন্তর আগে থেকেই নেয়, তাঁর থেকে কোনো কিছু যেন সেই অন্তরকে ফিরিয়ে নিতে না পারে।"
          }
        ]
      }
    ]
  }
});
