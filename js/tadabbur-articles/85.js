/**
 * Tadabbur long-form articles — surah 85.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "85:1": {
    "sections": [
      {
        "h": {
          "en": "Three Words Before the Story",
          "bn": "কাহিনির আগে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-s-sama'i dhati al-buruj: and by the sky, the possessor of the buruj. Surah al-Buruj takes its name from this verse of three Arabic words. At-Tabari begins his comment by naming what it is: Allah, exalted be His praise, swore by the sky with the buruj. Al-Qurtubi notes that the surah is Makkan by agreement, with 22 verses, and calls this first line an oath that Allah swore. Al-Baghawi, on this verse, records only that the surah is Makkan and repeats its words.",
            "bn": "ওয়াস সামা-ই যাতিল বুরূজ: শপথ বুরূজওয়ালা আকাশের। সূরা আল-বুরূজের নাম এসেছে এই আয়াত থেকে, আরবিতে যা মাত্র তিনটি শব্দ। তাবারী তাঁর আলোচনা শুরুই করেন আয়াতটি কী, তা বলে: মহিমাময় আল্লাহ বুরূজওয়ালা আকাশের শপথ করেছেন। কুরতুবী জানান, সূরাটি সর্বসম্মতভাবে মাক্কী, আয়াত ২২টি, আর প্রথম লাইনটিকে তিনি আল্লাহর করা এক শপথ বলেন। বাগাভী এ আয়াতে শুধু এটুকু লেখেন যে সূরাটি মাক্কী, তারপর আয়াতের শব্দগুলো উদ্ধৃত করেন।"
          },
          {
            "en": "Two more oaths follow at once, in 85:2 and 85:3, two words each: the promised day, and the witness and the witnessed. They belong to their own entries and are only named here; al-Muyassar runs all three together in a single sentence. The word buruj also stands at 15:16, whose own entry already works through its readings and root. This article adds what is particular to 85:1: how its own commentators gloss the word, and where its oath comes to rest.",
            "bn": "এরপরই আসে আরও দুটি শপথ, ৮৫:২ ও ৮৫:৩ আয়াতে, প্রতিটি দুই শব্দের: প্রতিশ্রুত দিন, আর সাক্ষী ও যার সাক্ষ্য দেওয়া হয়। সেগুলোর আলোচনা তাদের নিজ নিজ জায়গায়, এখানে শুধু নাম নেওয়া হলো। মুয়াসসার তিনটি শপথ এক বাক্যেই বলে। বুরূজ শব্দটি ১৫:১৬ আয়াতেও আছে, আর সে আয়াতের আলোচনায় এর নানা অর্থ ও মূল ধাতু নিয়ে আলোচনা হয়ে গেছে। এই লেখা যোগ করে শুধু ৮৫:১-এর নিজস্ব কথা: এ আয়াতের তাফসীরকারেরা শব্দটির কী অর্থ করেছেন, আর এর শপথ কোথায় গিয়ে থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Palaces, Stars, Sand and Water",
          "bn": "প্রাসাদ, তারা, বালু আর পানি"
        },
        "p": [
          {
            "en": "At-Tabari opens the question by saying that the people of interpretation differed over what the buruj mean in this place, and he sets out three answers with their chains. The first is palaces: the sky with palaces. He reports from Ibn 'Abbas, through the chain of Muhammad ibn Sa'd from his forebears, that they are palaces in the sky, and in the same report someone else says they are rather the stars. From ad-Dahhak he reports: they claim they are palaces in the sky, and it is also said they are the stars.",
            "bn": "তাবারী প্রশ্নটা শুরু করেন এই বলে যে, এখানে বুরূজের অর্থ নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। তারপর সনদসহ তিনটি জবাব সাজিয়ে দেন। প্রথম জবাব প্রাসাদ, অর্থাৎ প্রাসাদওয়ালা আকাশ। মুহাম্মাদ ইবন সা'দ তাঁর পূর্বপুরুষদের সূত্রে ইবন আব্বাস (রাঃ) থেকে যে বর্ণনা দেন, তাবারী তা উদ্ধৃত করেন: এগুলো আকাশের প্রাসাদ। একই বর্ণনায় আরেকজন বলেন, না, এগুলো তারা। দাহহাক থেকে তাবারী আনেন: লোকে বলে এগুলো আকাশের প্রাসাদ, আবার এ-ও বলা হয় যে এগুলো তারা।"
          },
          {
            "en": "The second answer is the stars. At-Tabari reports from Mujahid, through Ibn Abi Najih and by several chains, that the buruj are the stars, and from Qatada that the sky's buruj are its stars. The third answer is the most unexpected. From Sufyan ibn Husayn he reports that the sky with the buruj means the sky with sand and water. At-Tabari records it without comment, then states his own preference, which is neither palaces nor stars.",
            "bn": "দ্বিতীয় জবাব তারা। ইবন আবী নাজীহের মাধ্যমে একাধিক সনদে তাবারী মুজাহিদ থেকে বর্ণনা করেন, বুরূজ মানে তারা। কাতাদা থেকে আনেন, আকাশের বুরূজ হলো তার তারাগুলো। তৃতীয় জবাবটি সবচেয়ে অপ্রত্যাশিত। সুফিয়ান ইবন হুসাইন থেকে তাবারী বর্ণনা করেন, বুরূজওয়ালা আকাশ মানে বালু আর পানিওয়ালা আকাশ। তাবারী মতটি কোনো মন্তব্য ছাড়াই লিখে রাখেন। তারপর নিজের পছন্দের মত জানান, যা প্রাসাদও নয়, তারাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Reported Saying What",
          "bn": "কার নামে কোন মত"
        },
        "p": [
          {
            "en": "Ibn Kathir's list overlaps with at-Tabari's but does not match it. He says Allah swears by the sky and its buruj, which are the great stars, and sets the verse beside 25:61: blessed is He who placed buruj in the sky and placed in it a lamp and a shining moon. He names Ibn 'Abbas, Mujahid, ad-Dahhak, al-Hasan, Qatada and as-Suddi as saying the buruj are the stars. He adds three single voices: Mujahid again, that the buruj are those in which the guards are; Yahya ibn Rafi', palaces in the sky; and al-Minhal ibn 'Amr, the beautiful creation.",
            "bn": "ইবন কাসীরের তালিকা তাবারীর তালিকার সঙ্গে কিছুটা মেলে, পুরোটা নয়। তিনি বলেন, আল্লাহ আকাশ ও তার বুরূজের শপথ করছেন, আর বুরূজ হলো বড় বড় তারা। আয়াতটিকে তিনি রাখেন ২৫:৬১-এর পাশে: বরকতময় তিনি, যিনি আকাশে বুরূজ বানিয়েছেন, আর তাতে রেখেছেন এক প্রদীপ ও আলো ছড়ানো চাঁদ। বুরূজ মানে তারা, এ মতে তিনি ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক, হাসান, কাতাদা ও সুদ্দীর নাম নেন। এরপর আলাদা তিনটি কণ্ঠ যোগ করেন। মুজাহিদ আবার বলেন, বুরূজ সেগুলো যেখানে প্রহরীরা থাকে। ইয়াহইয়া ইবন রাফি' বলেন, আকাশের প্রাসাদ। আর মিনহাল ইবন আমর বলেন, এর অর্থ সুন্দর সৃষ্টি।"
          },
          {
            "en": "Al-Qurtubi counts four views: stars, from al-Hasan, Qatada, Mujahid and ad-Dahhak; palaces, from Ibn 'Abbas, 'Ikrima and Mujahid also; the beautiful creation, from al-Minhal; and stations, from Abu 'Ubayda and Yahya ibn Sallam. Ma'arif al-Qur'an gives giant stars as the majority view, Ibn 'Abbas among them, and notes others who took the buruj as mansions kept in the sky for the guardian angels. So at-Tabari and al-Qurtubi report palaces from Ibn 'Abbas, while Ibn Kathir and Ma'arif list him for stars. The difference is recorded here, not resolved.",
            "bn": "কুরতুবী চারটি মত গোনেন। এক, তারা: হাসান, কাতাদা, মুজাহিদ ও দাহহাকের মত। দুই, প্রাসাদ: ইবন আব্বাস (রাঃ), ইকরিমা এবং মুজাহিদেরও মত। তিন, সুন্দর সৃষ্টি: মিনহালের মত। চার, মনযিল: আবু উবাইদা ও ইয়াহইয়া ইবন সাল্লামের মত। মাআরিফুল কুরআন বলে, অধিকাংশের মতে বুরূজ বড় বড় তারা, আর তাঁদের মধ্যে ইবন আব্বাস (রাঃ)-এর নামও নেয়। অন্যদের মত হিসেবে জানায়, এগুলো আকাশে প্রহরী ফেরেশতাদের জন্য রাখা প্রাসাদ। ফলে তাবারী ও কুরতুবী ইবন আব্বাস (রাঃ) থেকে প্রাসাদের মত আনেন, আর ইবন কাসীর ও মাআরিফ তাঁকে রাখেন তারার মতে। এই অমিলটা এখানে লিখে রাখা হলো, মীমাংসা করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised High Above the Earth",
          "bn": "মাটি থেকে অনেক উঁচুতে"
        },
        "p": [
          {
            "en": "At-Tabari's own preference is that the sky with the buruj means the sky with the stations of the sun and the moon. His reason is the word itself. Buruj is the plural of burj, and buruj are dwellings built high and raised above the ground. He finds the same sense in 4:78, wa-law kuntum fi burujin mushayyadatin, even if you were in lofty towers. So here the buruj are stations raised high in the sky. Ibn Kathir, in Arabic and in the English abridgment, reports this as the view Ibn Jarir, that is at-Tabari, chose.",
            "bn": "তাবারীর নিজের পছন্দের মত হলো, বুরূজওয়ালা আকাশ মানে সূর্য ও চাঁদের মনযিলওয়ালা আকাশ। তাঁর যুক্তি শব্দটির ভেতরেই। বুরূজ হলো বুরজের বহুবচন, আর বুরজ এমন বাসস্থান যা মাটি থেকে অনেক উঁচুতে তুলে বানানো হয়। একই অর্থ তিনি খুঁজে পান ৪:৭৮ আয়াতে: ওয়া লাও কুনতুম ফী বুরূজিম মুশাইয়াদাহ, যদি তোমরা সুউচ্চ মজবুত দুর্গেও থাকো। তাই এখানে বুরূজ হলো আকাশে উঁচুতে তোলা মনযিল। ইবন কাসীর আরবি তাফসীরে এবং তার ইংরেজি সংক্ষেপেও জানান যে ইবন জারীর, অর্থাৎ তাবারী, এই মতই বেছে নিয়েছিলেন।"
          },
          {
            "en": "At-Tabari then gives a count. The stations are twelve. The moon travels through each of them in two days and a third, which makes 28 stations, and then it is hidden for two nights; the sun travels through each in a month. Ibn Kathir repeats the same figures when he reports at-Tabari's choice. Al-Qurtubi gives them under the view of Abu 'Ubayda and Yahya ibn Sallam, and calls the twelve the stations of the stars, the sun and the moon. He adds that in the speech of the Arabs buruj means palaces, citing the same 4:78.",
            "bn": "এরপর তাবারী একটা হিসাব দেন। মনযিল বারোটি। প্রতিটি পার হতে চাঁদের লাগে দুই দিন আর এক দিনের তিন ভাগের এক ভাগ। এভাবে মনযিল দাঁড়ায় ২৮টিতে, তারপর দুই রাত চাঁদ লুকিয়ে থাকে। আর সূর্য প্রতিটি পার হয় এক মাসে। ইবন কাসীর তাবারীর পছন্দের কথা বলতে গিয়ে একই সংখ্যাগুলো দেন। কুরতুবী সংখ্যাগুলো আনেন আবু উবাইদা ও ইয়াহইয়া ইবন সাল্লামের মতের অধীনে, আর বারোটিকে বলেন তারা, সূর্য ও চাঁদের মনযিল। তিনি যোগ করেন, আরবদের ভাষায় বুরূজ মানে প্রাসাদ, এবং প্রমাণ হিসেবে সেই ৪:৭৮ আয়াতই আনেন।"
          },
          {
            "en": "Two of the shorter commentaries keep to the stations and say what they point to. Al-Muyassar explains the verse as an oath by the sky with the stations through which the sun and the moon pass. As-Sa'di reads the buruj as stations that include those of the sun and the moon, and the stars set in order in their courses, in the most perfect arrangement and order. That order, he says, points to the perfection of Allah's power and His mercy, and to the breadth of His knowledge and His wisdom.",
            "bn": "ছোট দুটি তাফসীর মনযিলের অর্থই ধরে রাখে, আর বলে দেয় এগুলো কীসের দিকে ইশারা করে। মুয়াসসার আয়াতটির ব্যাখ্যা দেয় এভাবে: সেই আকাশের শপথ, যার মনযিলগুলো দিয়ে সূর্য ও চাঁদ চলাচল করে। সা'দী বুরূজের অর্থ করেন মনযিল, যার মধ্যে আছে সূর্য ও চাঁদের মনযিলও, আর আছে নিজ নিজ কক্ষপথে নিয়ম মেনে সাজানো তারাগুলো, সবচেয়ে নিখুঁত বিন্যাস ও শৃঙ্খলায়। তাঁর মতে এই শৃঙ্খলা আল্লাহর কুদরত ও রহমতের পূর্ণতার দিকে ইশারা করে, ইশারা করে তাঁর ইলম ও হিকমতের বিশালতার দিকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Twelve Names, No Fortunes",
          "bn": "বারোটি নাম, ভাগ্যগণনা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes further than the others and lists the twelve by name, beginning with al-Hamal and ending with al-Hut. That list is his gloss for the word, under the view that the buruj are stations, and nothing more is built on it here. None of the texts consulted on this verse treats the buruj as a source of knowledge about people's fortunes or as an influence on what happens to them, and this article derives no knowledge of fortune and no influence from them.",
            "bn": "কুরতুবী অন্যদের চেয়ে আরও এগিয়ে বারোটির নাম ধরে ধরে তালিকা দেন, শুরু আল-হামাল দিয়ে, শেষ আল-হূত দিয়ে। বুরূজ মানে মনযিল, এই মতের অধীনে শব্দটির ব্যাখ্যা হিসেবেই তিনি তালিকাটি দেন। এর উপর এখানে আর কিছু দাঁড় করানো হয়নি। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বুরূজকে মানুষের ভাগ্য জানার উৎস বলে না, মানুষের জীবনে এর কোনো প্রভাবের কথাও বলে না। এই লেখাও এগুলো থেকে ভাগ্য সম্পর্কে কোনো জ্ঞান বা কোনো প্রভাব বের করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up the twelve divisions more critically. It reports that some later commentators chose the astronomical view, in which the sky is divided into twelve parts, each called a burj, and that the ancient philosophers held the fixed stars to be set in these divisions. It calls that view absolutely incorrect. Citing al-Mazhari, it says the Qur'an does not describe the stars and planets as fixed in the skies, and points to 36:40, wa-kullun fi falakin yasbahun, each floats in an orbit, taking falak there to mean the orbit and not the sky.",
            "bn": "মাআরিফুল কুরআন বারো ভাগের প্রসঙ্গটা আরও সমালোচনার চোখে দেখে। জানায়, পরের যুগের কিছু তাফসীরকার জ্যোতির্বিদ্যার একটি মত নিয়েছিলেন, যেখানে আকাশকে বারোটি ভাগে ভাগ করা হয়, আর প্রতিটি ভাগের নাম বুরজ। প্রাচীন দার্শনিকেরা মনে করতেন, স্থির তারাগুলো এই ভাগগুলোতে গেঁথে আছে। মাআরিফ এ মতকে সম্পূর্ণ ভুল বলে। মাযহারীর বরাতে বলে, কুরআন তারা ও গ্রহগুলোকে আকাশে গেঁথে রাখা বলে বর্ণনা করে না। প্রমাণ হিসেবে আনে ৩৬:৪০: ওয়া কুল্লুন ফী ফালাকিই ইয়াসবাহূন, প্রত্যেকে নিজ কক্ষপথে ভেসে চলে। সেখানে ফালাক মানে আকাশ নয়, কক্ষপথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Oath Comes to Rest",
          "bn": "শপথ কোথায় গিয়ে থামে"
        },
        "p": [
          {
            "en": "Where is the jawab, the answer this oath is sworn upon? At-Tabari sets out the disagreement in his commentary on 85:4. Qatada said the oath falls on 85:12, inna batsha rabbika la-shadid, indeed the seizing of your Lord is severe. A Basran grammarian placed it on qutila ashabu al-ukhdud in 85:4, with the lam of the answer understood, as in 91:1 and 91:9, or else read the order as reversed. A Kufan grammarian noted that in tafsir the answer is said to be qutila, just as qad aflaha answers the oath of 91:1.",
            "bn": "যে কথার উপর এই শপথ, সেই জাওয়াব বা জবাব কোথায়? তাবারী এ নিয়ে মতভেদটা তুলে ধরেন ৮৫:৪ আয়াত নিয়ে তাঁর আলোচনায়। কাতাদা বলেন, শপথ গিয়ে পড়েছে ৮৫:১২-এ: ইন্না বাতশা রব্বিকা লাশাদীদ, নিশ্চয়ই আপনার রবের পাকড়াও বড় কঠিন। বসরার এক ব্যাকরণবিদ জবাব ধরেছেন ৮৫:৪-এর কুতিলা আসহাবুল উখদূদকে। তাঁর মতে জবাবের লাম এখানে উহ্য, যেমন ৯১:১ ও ৯১:৯-এ। অথবা বাক্যের ক্রম উল্টে পড়তে হবে। কুফার এক ব্যাকরণবিদ জানান, তাফসীরে বলা হয় জবাব হলো কুতিলা, ঠিক যেমন ৯১:১-এর শপথের জবাব কাদ আফলাহা।"
          },
          {
            "en": "The same Kufan grammarian then raised a difficulty: the Arabs, he said, were not found to leave an oath without a lam, or la, or inna, or ma introducing its answer, so this looks like a case where the answer is left out and the statement begins afresh. At-Tabari makes that his own preference. The answer is left unstated, he says, and what follows is a new statement, because the Arabs do not drop the sign of the answer when they do answer an oath. On this reading qutila, in 85:4, opens a new sentence rather than completing the oath.",
            "bn": "কুফার সেই ব্যাকরণবিদ এরপর একটা খটকা তোলেন। তাঁর কথায়, শপথের জবাবের শুরুতে লাম, লা, ইন্না বা মা না রেখে আরবরা শপথ ছেড়ে দেয়, এমন দেখা যায় না। তাই মনে হয়, এখানে জবাবটা উহ্য রাখা হয়েছে, আর কথা নতুন করে শুরু হয়েছে। তাবারী এ মতকেই নিজের পছন্দ হিসেবে নেন। তাঁর কথায়, জবাব এখানে উহ্য, পরের কথা নতুন বক্তব্য। কারণ আরবরা যখন শপথের জবাব দেয়, তখন জবাবের চিহ্ন বাদ দেয় না। এই পাঠে ৮৫:৪-এর কুতিলা শপথটি পূর্ণ করে না, বরং নতুন বাক্য শুরু করে।"
          },
          {
            "en": "Al-Qurtubi, also under 85:4, gives a longer list. Al-Farra' held that qutila is the answer with the lam understood, as with qad aflaha in 91:9. Abu Hatim as-Sijistani read the order as reversed, and Ibn al-Anbari called that a mistake. Some made the answer 85:12, which al-Qurtubi calls unsightly because so much speech stands between the two. Some made it 85:10, inna alladhina fatanu. And some said the answer is omitted, meaning: by the sky with the buruj, you will surely be raised. That was Ibn al-Anbari's choice.",
            "bn": "কুরতুবীও ৮৫:৪-এর অধীনে আরও লম্বা তালিকা দেন। ফাররার মতে কুতিলাই জবাব, লাম উহ্য, যেমন ৯১:৯-এর কাদ আফলাহা। আবু হাতিম সিজিস্তানী বাক্যের ক্রম উল্টে পড়েছেন, আর ইবনুল আনবারী একে ভুল বলেছেন। কেউ কেউ জবাব ধরেছেন ৮৫:১২-কে। কুরতুবী এ মতকে বলেন দৃষ্টিকটু, কারণ দুইয়ের মাঝে অনেক কথা এসে গেছে। কেউ জবাব ধরেছেন ৮৫:১০-এর ইন্নাল্লাযীনা ফাতানূকে। আবার কেউ বলেছেন, জবাব উহ্য রাখা হয়েছে, অর্থাৎ বুরূজওয়ালা আকাশের শপথ, তোমাদের অবশ্যই আবার ওঠানো হবে। ইবনুল আনবারী এই মতটিই বেছে নিয়েছিলেন।"
          },
          {
            "en": "As-Sa'di, in the words that open his comment on 85:4, gives a different kind of answer. What is sworn upon, he says, is what the oath itself contains of Allah's dazzling signs, His evident wisdom and His vast mercy. It is also said, he adds, that the thing sworn upon is qutila ashabu al-ukhdud, which he reads as a prayer against them for destruction. These views are kept side by side here, and none is chosen. The entry on 91:9 discusses an oath whose answer is plainly stated; here the answer is debated.",
            "bn": "সা'দী ৮৫:৪-এর আলোচনার শুরুতে ভিন্ন ধরনের এক জবাব দেন। তাঁর মতে, যে কথার উপর শপথ, তা শপথটির ভেতরেই আছে: আল্লাহর চোখ-ধাঁধানো নিদর্শন, তাঁর প্রকাশ্য হিকমত আর তাঁর বিশাল রহমত। তিনি এ-ও জানান, কারও কারও মতে শপথের বিষয় হলো কুতিলা আসহাবুল উখদূদ। সা'দীর কাছে এ বাক্য তাদের বিরুদ্ধে ধ্বংসের বদদোয়া। এখানে মতগুলো পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না। ৯১:৯ আয়াতের আলোচনায় এমন এক শপথের কথা আছে, যার জবাব স্পষ্ট করে বলা। এখানে জবাবটাই মতভেদের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath That Is His Alone",
          "bn": "এ শপথ কেবল তাঁরই"
        },
        "p": [
          {
            "en": "Al-Muyassar, explaining these opening oaths, adds a rule. Allah, glorified is He, swears by whatever He wills of His creatures; as for the creature, it is not permitted for him to swear by other than Allah, for swearing by other than Allah is shirk. The sky with its buruj is therefore something Allah swears by and the believer does not. The oath turns the listener's eyes to the sky as a sign of its Maker, while the believer's own oaths remain by Allah alone.",
            "bn": "মুয়াসসার শুরুর এই শপথগুলোর ব্যাখ্যায় একটি বিধান যোগ করে। পবিত্র আল্লাহ তাঁর সৃষ্টির যার ইচ্ছা তার শপথ করেন। কিন্তু সৃষ্টির জন্য আল্লাহ ছাড়া অন্য কিছুর কসম খাওয়া জায়েজ নয়, কারণ আল্লাহ ছাড়া অন্য কিছুর কসম খাওয়া শিরক। তাই বুরূজওয়ালা আকাশের শপথ আল্লাহ করেন, মু'মিন করে না। শপথটি শ্রোতার চোখ আকাশের দিকে ফেরায়, তার স্রষ্টার নিদর্শন হিসেবে। আর মু'মিনের নিজের কসম থাকে কেবল আল্লাহর নামে।"
          },
          {
            "en": "No tafsir consulted here attaches a hadith of the Prophet ﷺ to the meaning of 85:1. Something else needs saying plainly. 85:4, named above only as a candidate answer to the oath, describes what its own text describes, and it licenses nothing against any living person or community. The readings in this article are each source's own and are reported as such, with no choice made between them.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৮৫:১-এর অর্থের সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি। আরেকটি কথা সোজাসুজি বলা দরকার। ৮৫:৪ আয়াতের নাম এখানে এসেছে শুধু শপথের সম্ভাব্য জবাব হিসেবে। আয়াতটি তার নিজের ভাষায় যা বলে, শুধু তা-ই বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। এ লেখায় যত অর্থ এসেছে, প্রতিটি তার নিজ সূত্রের, আর সেভাবেই জানানো হয়েছে। কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up Before Reading On",
          "bn": "পড়ার আগে চোখ তুলে দেখা"
        },
        "p": [
          {
            "en": "Something stands out when the readings are laid side by side, though none of the commentators consulted draws it out in these words. Nearly every gloss looks up at something raised, ordered or guarded: palaces in the sky, posts for the guards, stations counted out in days and months, great stars, a beautiful creation. The surah sets all of this before its listener first, and only afterwards speaks of what people did below. Whatever its answer is taken to be, the sky is the first thing named.",
            "bn": "অর্থগুলো পাশাপাশি রাখলে একটা জিনিস চোখে পড়ে, যদিও যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ঠিক এ ভাষায় কথাটা বলেনি। প্রায় প্রতিটি ব্যাখ্যা চোখ তোলে উঁচু, সুবিন্যস্ত বা পাহারা দেওয়া কিছুর দিকে। আকাশের প্রাসাদ, প্রহরীদের চৌকি, দিন আর মাসে গোনা মনযিল, বড় বড় তারা, সুন্দর সৃষ্টি। সূরাটি এসব আগে শ্রোতার সামনে রাখে, তারপর বলে নিচে মানুষ কী করেছিল। শপথের জবাব যেটাই ধরা হোক, প্রথম নামটি আকাশের।"
          },
          {
            "en": "For the reader, this makes the first verse of al-Buruj an invitation to look before reading on. As-Sa'di's reading gives the reason: the order of the courses points to Allah's power and mercy, His knowledge and His wisdom. A person can see the sky many times a day without seeing any of that. To read 85:1 well is to stop for a moment, notice the regular passage of the sun and the moon, and let that order say who keeps them in their places, before the surah turns to anything else.",
            "bn": "তাই পাঠকের জন্য আল-বুরূজের প্রথম আয়াত এক আমন্ত্রণ: সামনে পড়ার আগে একবার চোখ তুলে তাকান। কেন, তা সা'দীর ব্যাখ্যায় আছে। কক্ষপথে চলার এই শৃঙ্খলা আল্লাহর কুদরত ও রহমত, তাঁর ইলম ও হিকমতের দিকে ইশারা করে। দিনে বহুবার আকাশ দেখেও মানুষের চোখে এর কিছুই না পড়তে পারে। ৮৫:১ ঠিকভাবে পড়া মানে, সূরা অন্য কথায় যাওয়ার আগেই এক মুহূর্ত থামা। সূর্য আর চাঁদের নিয়মিত আসা-যাওয়া খেয়াল করা। তারপর সেই শৃঙ্খলাকেই বলতে দেওয়া, কে এদের নিজ নিজ জায়গায় ধরে রেখেছেন।"
          },
          {
            "en": "It also guards against two misreadings. The first treats the sky as a puzzle and goes looking for fortunes in it; the commentators here count stations and do not read fates. The second passes over the oath as decoration before the story, yet at-Tabari and al-Qurtubi argue at length over where it lands. The disagreement over the answer stays open here. What does not depend on it is the sky itself, named first, as a witness the listener could see every night.",
            "bn": "এ আয়াত দুটি ভুল পাঠ থেকেও সাবধান করে। প্রথম ভুল আকাশকে ধাঁধা বানিয়ে তাতে ভাগ্য খোঁজা। এখানকার তাফসীরকারেরা মনযিল গোনেন, কারও ভাগ্য পড়েন না। দ্বিতীয় ভুল শপথটিকে কাহিনির আগের সাজসজ্জা ভেবে পাশ কাটিয়ে যাওয়া। অথচ শপথ কোথায় গিয়ে পড়ে, তা নিয়ে তাবারী ও কুরতুবী অনেক কথা বলেছেন। জবাব নিয়ে মতভেদ এখানে খোলাই থাকল। কিন্তু আকাশ নিজে এ মতভেদের উপর নির্ভর করে না। সবার আগে তারই নাম, এমন এক সাক্ষী হিসেবে, যাকে শ্রোতা প্রতি রাতে দেখতে পায়।"
          }
        ]
      }
    ]
  },
  "85:3": {
    "sections": [
      {
        "h": {
          "en": "Two Words, Both Unnamed",
          "bn": "দুটি শব্দ, কারও নাম নেই"
        },
        "p": [
          {
            "en": "Wa shahidin wa mashhud: and by a witness, and by what is witnessed. The verse is two Arabic words, and it closes the run of oaths that began with the sky in 85:1 and the promised day in 85:2. Those two arrive with the definite article: the sky, the Day. These two arrive without it, a witness and a witnessed, and nothing in the verse says who or what is meant. What the oaths are sworn upon is discussed in the reflection on 85:1.",
            "bn": "ওয়া শাহিদিন ওয়া মাশহূদ: শপথ এক সাক্ষীর, আর যার সাক্ষ্য দেওয়া হয় তার। আয়াতটি আরবিতে দুই শব্দের। ৮৫:১ আয়াতে আকাশ আর ৮৫:২ আয়াতে প্রতিশ্রুত দিন দিয়ে যে শপথের ধারা শুরু, এখানে এসে তা শেষ হয়। আগের দুটি শব্দের গায়ে আরবির নির্দিষ্টতার চিহ্ন 'আল' আছে। এ দুটি শব্দে সেই চিহ্ন নেই। কে সাক্ষী, কার বা কীসের সাক্ষ্য, আয়াত তা বলে না। শপথগুলো কোন কথার উপর, সে আলোচনা আছে ৮৫:১-এর লেখায়।"
          },
          {
            "en": "The two words share one root, and the commentaries hear two ideas in it. One is giving testimony: al-Muyassar explains a witness who testifies, and one about whom testimony is given. The other is being present: the English Ma'arif al-Qur'an translates the pair as that which attends and that which is attended. Both ideas matter for what follows. A day can hardly speak in a court as people do, yet it can be present at a deed, and crowds and angels can be present at it.",
            "bn": "দুটি শব্দের মূল একই, আর তাফসীরগুলো তাতে দুটি ভাব খুঁজে পায়। একটি সাক্ষ্য দেওয়া। মুয়াসসার বলে, এমন সাক্ষী যে সাক্ষ্য দেয়, আর এমন কেউ যার ব্যাপারে সাক্ষ্য দেওয়া হয়। অন্যটি হাজির থাকা। মাআরিফুল কুরআনের ইংরেজি সংস্করণ জোড়াটির অনুবাদ করে এভাবে: যে হাজির হয়, আর যার কাছে হাজির হওয়া হয়। সামনের আলোচনায় দুটি ভাবই লাগবে। মানুষ আদালতে যেভাবে কথা বলে, দিন সেভাবে বলে না। কিন্তু কাজের সময় দিনটি হাজির থাকে, আবার সেই দিনে হাজির হয় মানুষের ভিড় আর ফেরেশতারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Friday and the Day of 'Arafah",
          "bn": "জুমা আর আরাফার দিন"
        },
        "p": [
          {
            "en": "The answer at-Tabari lists first is that the witness is Friday and the witnessed is the day of 'Arafah. He carries it as Abu Hurayrah's own statement, and from 'Ali, Ibn 'Abbas, Qatadah and Ibn Zayd, with a note that al-Hasan said the same. Qatadah calls them two great days among the days of this world. The Ma'arif follows this answer and gives a reason for naming them: both are blessed days on which believers lay up treasure for the Hereafter.",
            "bn": "তাবারী যে উত্তরটি সবার আগে রাখেন তাতে সাক্ষী হলো জুমার দিন, আর যার সাক্ষ্য দেওয়া হয় তা আরাফার দিন। আবু হুরায়রা (রাঃ)-এর নিজের কথা হিসেবে তিনি এটি আনেন। আরও আনেন আলী (রাঃ), ইবন আব্বাস (রাঃ), কাতাদা ও ইবন যায়দ থেকে, আর জানান যে হাসানও তা-ই বলেছেন। কাতাদার ভাষায়, এ দুটি দুনিয়ার দিনগুলোর মধ্যে দুই মহান দিন। মাআরিফ এই উত্তরই নেয়, আর দিন দুটির নাম আসার কারণও বলে: দুটিই বরকতময় দিন, মু'মিনরা তখন আখিরাতের পুঁজি জমায়।"
          },
          {
            "en": "Why would a Friday be called a witness? Al-Qurtubi passes on al-Qushayri's explanation: it testifies about every doer, as to what he did in it. 'Arafah is the other half, the day that is attended, and al-Qurtubi explains that too: angels are present at it and come down in it with mercy. He hopes the same may hold for the Day of Sacrifice, adding 'if Allah wills'. So one day gives evidence, and the other is a day at which others are present.",
            "bn": "জুমার দিনকে সাক্ষী বলা হবে কেন? কুরতুবী কুশাইরীর ব্যাখ্যা তুলে দেন: সেদিন যে যা করেছে, দিনটি তার ব্যাপারে সেই সাক্ষ্য দেয়। জোড়ার অন্য অংশ আরাফা, যে দিনে হাজির হওয়া হয়। কুরতুবী তারও কারণ বলেন: ফেরেশতারা সেদিন উপস্থিত থাকেন, রহমত নিয়ে নেমে আসেন। কোরবানির দিনের বেলাতেও তিনি একই আশা রাখেন, সঙ্গে বলেন, ইনশাআল্লাহ। তাহলে একটি দিন সাক্ষ্য দেয়, আর অন্যটি এমন দিন যেখানে অন্যেরা এসে হাজির হয়।"
          },
          {
            "en": "Other days of the year are named as well. Al-Qurtubi reports from al-Qushayri that Ibn 'Umar and Ibn az-Zubayr took the witness to be the Day of Sacrifice. Sa'id ibn al-Musayyib, in al-Baghawi and al-Qurtubi, has the day of Tarwiyah, one of the days of Hajj, as the witness, and 'Arafah as the witnessed. Even the majority is reported in two ways. The text of al-Baghawi read here gives most scholars Friday and the Day of Sacrifice; Ibn Kathir closes his comment by giving most of them Friday and 'Arafah.",
            "bn": "বছরের অন্য দিনের নামও এসেছে। কুরতুবী কুশাইরীর সূত্রে জানান, ইবন উমর (রাঃ) ও ইবনুয যুবাইর (রাঃ)-এর মতে সাক্ষী হলো কোরবানির দিন। বাগাভী ও কুরতুবীর বর্ণনায় সাঈদ ইবনুল মুসাইয়িব সাক্ষী বলেন হজের দিনগুলোর একটিকে, তারবিয়ার দিনকে, আর যার সাক্ষ্য দেওয়া হয় তা আরাফা। অধিকাংশের মত কোনটি, তাও দুই ভাবে এসেছে। বাগাভীর যে পাঠ এখানে দেখা হয়েছে, তাতে অধিকাংশের মত জুমা আর কোরবানির দিন। ইবন কাসীর তাঁর আলোচনা শেষ করেন এই বলে যে অধিকাংশের মত জুমা আর আরাফা।"
          },
          {
            "en": "A report raised to the Prophet ﷺ on the meaning of these oaths is in at-Tirmidhi (3339). He grades it hasan gharib, says he knows it only through one narrator, Musa ibn 'Ubaydah, and adds that this man is held to be weak in hadith. For that reason its wording is not given here and nothing is rested on it. The names above stand on what Companions and those after them are reported to have said, and they are weighed as such.",
            "bn": "এই শপথগুলোর অর্থ নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আছে তিরমিযীতে (৩৩৩৯)। তিনি একে হাসান গরীব বলেন। জানান যে কেবল একজন বর্ণনাকারী, মূসা ইবন উবাইদার সূত্রেই তিনি এটি চেনেন, আর হাদীসে এই বর্ণনাকারীকে দুর্বল ধরা হয়। তাই বর্ণনাটির কথা এখানে তুলে দেওয়া হলো না, তার উপর কোনো সিদ্ধান্তও দাঁড় করানো হলো না। উপরের মতগুলো দাঁড়িয়ে আছে সাহাবী ও তাঁদের পরের মানুষদের নামে আসা কথার উপর, সেগুলোকে সেভাবেই নিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Asked Al-Hasan",
          "bn": "হাসান (রাঃ)-কে এক ব্যক্তির প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari preserves a short scene. A man asked al-Hasan ibn 'Ali (RA) about a witness and a witnessed. Have you asked anyone before me? he said. Yes, the man answered, Ibn 'Umar and Ibn az-Zubayr, and they said the day of slaughter and Friday. No, said al-Hasan, the witness is Muhammad ﷺ. He then recited 4:41, where a witness is brought from every nation and the Prophet ﷺ is brought as a witness over these. The witnessed, he said, is the Day of Resurrection, and he recited 11:103, a Day for which people are gathered, a Day that is witnessed.",
            "bn": "তাবারী ছোট একটি দৃশ্য ধরে রেখেছেন। এক ব্যক্তি হাসান ইবন আলী (রাঃ)-কে সাক্ষী আর যার সাক্ষ্য দেওয়া হয় তার কথা জিজ্ঞেস করল। তিনি জানতে চাইলেন, আমার আগে কাউকে জিজ্ঞেস করেছ? লোকটি বলল, হ্যাঁ, ইবন উমর আর ইবনুয যুবাইরকে। তাঁরা বলেছেন জবাইয়ের দিন আর জুমার দিন। হাসান বললেন, না, সাক্ষী হলেন মুহাম্মাদ ﷺ। তারপর পড়লেন ৪:৪১, যেখানে প্রত্যেক উম্মত থেকে একজন সাক্ষী আনা হবে আর নবী ﷺ-কে আনা হবে এদের উপর সাক্ষী করে। বললেন, যার সাক্ষ্য দেওয়া হয় তা কিয়ামতের দিন। পড়লেন ১১:১০৩: সেদিনের জন্য মানুষকে জড়ো করা হবে, আর সেদিন সবার হাজির হওয়ার দিন।"
          },
          {
            "en": "What stands out is the method. He answers a question about one verse with two others, and lets the Qur'an's own use of each word decide. At-Tabari carries the same pair from Ibn 'Abbas, with 11:103. Al-Qurtubi's text names his brother al-Husayn instead, and has him recite 33:45, We have sent you as a witness; he then adds a verse of his own choosing, 2:143, where the Messenger is a witness over the believers. The reflections on 4:41, 11:103 and 33:45 take up those verses in full.",
            "bn": "এখানে চোখে পড়ে উত্তর দেওয়ার ধরনটা। এক আয়াতের প্রশ্নের জবাব তিনি দিলেন আরও দুটি আয়াত দিয়ে। কুরআন নিজে শব্দ দুটিকে কোথায় কীভাবে এনেছে, ফয়সালা করল সেটাই। তাবারী একই জোড়া ইবন আব্বাস (রাঃ) থেকেও আনেন, সঙ্গে ১১:১০৩। কুরতুবীর কিতাবে নামটি তাঁর নয়, তাঁর ভাই হুসাইন (রাঃ)-এর, আর তিনি পড়েন ৩৩:৪৫: আমি আপনাকে সাক্ষী করে পাঠিয়েছি। কুরতুবী নিজে থেকে যোগ করেন ২:১৪৩, যেখানে রাসূল মু'মিনদের উপর সাক্ষী। ৪:৪১, ১১:১০৩ আর ৩৩:৪৫ আয়াতের পুরো আলোচনা আছে সেগুলোর নিজ নিজ লেখায়।"
          },
          {
            "en": "'Ikrimah, in at-Tabari, keeps the Prophet ﷺ as the witness but makes the witnessed Friday. Al-Baghawi has another pairing from 'Abd al-'Aziz ibn Yahya: the witness is Muhammad ﷺ and the witnessed is Allah. Al-Qurtubi also records a view that turns things round, in which the prophets are the witnesses and Muhammad ﷺ is the one witnessed to, from the covenant of 3:81. The same honoured person can thus stand in either word, and each speaker has a verse in hand.",
            "bn": "তাবারীর বর্ণনায় ইকরিমাও সাক্ষী বলেন নবী ﷺ-কে, তবে তাঁর মতে যার সাক্ষ্য দেওয়া হয় তা জুমার দিন। বাগাভী আবদুল আযীয ইবন ইয়াহইয়ার আরেকটি জোড়া আনেন: সাক্ষী মুহাম্মাদ ﷺ, আর যাঁর সাক্ষ্য দেওয়া হয় তিনি আল্লাহ। কুরতুবী এমন মতও আনেন যা উল্টো দিক থেকে দেখে। তাতে সাক্ষী হলেন নবীরা, আর যাঁর পক্ষে সাক্ষ্য তিনি মুহাম্মাদ ﷺ। এর ভিত্তি ৩:৮১ আয়াতের অঙ্গীকার। একই সম্মানিত মানুষ তাই দুই শব্দের যেকোনোটিতে বসতে পারেন, আর প্রত্যেক বক্তার হাতে একটি আয়াত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah, a Human, an Angel",
          "bn": "আল্লাহ, মানুষ, নাকি ফেরেশতা"
        },
        "p": [
          {
            "en": "A third family of answers keeps the witnessed as the Day of Resurrection and looks again at the witness. In a report from Ibn 'Abbas the witness is Allah. Sa'id ibn Jubayr, asked by Salim ibn 'Abdullah, said the same in al-Baghawi, but made the witnessed us, ourselves. His verse was 4:79, Allah is enough as a witness. The reflection on 85:9, where the surah itself calls Allah Witness over everything, gathers who reports this view.",
            "bn": "আরেক দল উত্তরে যার সাক্ষ্য দেওয়া হয় তা কিয়ামতের দিনই থাকে, বদলায় শুধু সাক্ষী। ইবন আব্বাস (রাঃ) থেকে আসা এক বর্ণনায় সাক্ষী আল্লাহ নিজেই। বাগাভীর কিতাবে সালিম ইবন আবদুল্লাহ প্রশ্নটি করেন সাঈদ ইবন জুবাইরকে। তিনিও সাক্ষী বলেন আল্লাহকে, তবে তাঁর মতে যাদের সাক্ষ্য দেওয়া হয় তারা আমরা নিজেরাই। তাঁর দলিল ৪:৭৯: সাক্ষী হিসেবে আল্লাহই যথেষ্ট। ৮৫:৯ আয়াতে এই সূরা নিজেই আল্লাহকে সব কিছুর সাক্ষী বলে। কে কে এই মত এনেছেন, সে আয়াতের লেখায় তা একসঙ্গে আছে।"
          },
          {
            "en": "Mujahid, 'Ikrimah and ad-Dahhak, in at-Tabari, say the witness is the human being, the child of Adam, and the witnessed is the Day of Resurrection. Ad-Dahhak points to the words of 11:103 for that second half, a Day that is witnessed. Al-Qurtubi supports the human witness from another side, with 17:14, where each soul is enough to take its own account. 'Ikrimah is also reported, in al-Baghawi, as naming the angel who testifies about a person, with 50:21, where every soul comes with a driver and a witness.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ, ইকরিমা ও দাহহাক বলেন, সাক্ষী হলো মানুষ, আদমসন্তান, আর যার সাক্ষ্য দেওয়া হয় তা কিয়ামতের দিন। দ্বিতীয় অংশের জন্য দাহহাক ১১:১০৩ আয়াতের কথাটি আনেন, যেখানে ওই দিনকেই মাশহূদ বলা হয়েছে। মানুষ যে সাক্ষী, কুরতুবী তার দলিল আনেন অন্য দিক থেকে, ১৭:১৪ আয়াত দিয়ে, যেখানে নিজের হিসাব নিতে প্রত্যেকে নিজেই যথেষ্ট। বাগাভীর কিতাবে ইকরিমার আরেকটি কথাও আছে: সাক্ষী হলো সেই ফেরেশতা যে মানুষের ব্যাপারে সাক্ষ্য দেয়। দলিল ৫০:২১, যেখানে প্রত্যেকে আসবে একজন চালক আর একজন সাক্ষী সঙ্গে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands, Wealth and the Ground",
          "bn": "হাত-পা, সম্পদ আর মাটি"
        },
        "p": [
          {
            "en": "Al-Qurtubi's list runs longest. Muqatil says the witness is a person's own limbs, from 24:24, the day tongues, hands and feet testify. Al-Husayn ibn al-Fadl, whose name al-Baghawi gives in that form, says it is this community, testifying about the others, from 2:143. Some say the recording angels, with the children of Adam as the witnessed. Some say all creatures, who testify to the oneness of Allah, so that He is the witnessed. Abu Bakr al-'Attar says the Black Stone, with the pilgrims as the witnessed.",
            "bn": "কুরতুবীর তালিকাই সবচেয়ে লম্বা। মুকাতিলের মতে সাক্ষী মানুষের নিজের অঙ্গপ্রত্যঙ্গ। দলিল ২৪:২৪, যেদিন জিহ্বা, হাত ও পা সাক্ষ্য দেবে। হুসাইন ইবনুল ফাদল, বাগাভী নামটি এভাবেই লেখেন, বলেন সাক্ষী এই উম্মত, আর সাক্ষ্য অন্য উম্মতদের ব্যাপারে। দলিল ২:১৪৩। কারও মতে সাক্ষী আমল লেখা ফেরেশতারা, আর যাদের সাক্ষ্য তারা আদমসন্তান। কারও মতে সাক্ষী গোটা সৃষ্টি, তারা সাক্ষ্য দেয় যে আল্লাহ এক। আবু বকর আত্তার বলেন, সাক্ষী হাজরে আসওয়াদ, আর যাদের সাক্ষ্য তারা হাজীরা।"
          },
          {
            "en": "He then adds to the list himself. Every day is a witness, he says, and so is every night; wealth may testify about its owner, and the earth about what was done on it. For wealth he cites Sahih Muslim. The narration is there (1052), from Abu Sa'id al-Khudri (RA), and its closing point is that wealth taken without right will be a witness against whoever took it. The reflection on 72:17 tells more of that report, and 99:4 has its own, which listens to the earth giving its news.",
            "bn": "তারপর তিনি নিজেও তালিকায় যোগ করেন। প্রতিটি দিন সাক্ষী, প্রতিটি রাতও। সম্পদ তার মালিকের ব্যাপারে সাক্ষ্য দিতে পারে, মাটি দিতে পারে তার উপর করা কাজের ব্যাপারে। সম্পদের কথায় তিনি সহীহ মুসলিমের বরাত দেন। আবু সাঈদ খুদরী (রাঃ)-এর বর্ণনাটি সেখানে আছে (১০৫২)। তার শেষ কথা হলো, যে অন্যায়ভাবে সম্পদ নেয়, সেই সম্পদ তার বিপক্ষে সাক্ষী হবে। বর্ণনাটির আরও কথা আছে ৭২:১৭-এর লেখায়। আর মাটি কীভাবে তার খবর বলবে, সে কথা ৯৯:৪-এর লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn 'Abbas, Answering Four Ways",
          "bn": "ইবন আব্বাসের চার রকম উত্তর"
        },
        "p": [
          {
            "en": "It would be easy to picture rival camps, each with its own man. The reports do not look like that. At-Tabari alone carries at least four pairs under the name of Ibn 'Abbas: Friday and 'Arafah, Muhammad ﷺ and the Day of Resurrection, Allah and the Day of Resurrection, 'Arafah and the Day of Resurrection. Ibn Kathir brings one more through Ibn Abi Hatim, the human being and Friday. None of these commentators says which was his last word. The reports may simply differ, or one man may have seen several things the words could hold; the texts do not tell us.",
            "bn": "মনে হতে পারে এখানে কয়েকটি পক্ষ, প্রত্যেক পক্ষের আলাদা মানুষ। বর্ণনাগুলো কিন্তু তেমন নয়। এক তাবারীই ইবন আব্বাস (রাঃ)-এর নামে অন্তত চারটি জোড়া আনেন: জুমা ও আরাফা, মুহাম্মাদ ﷺ ও কিয়ামতের দিন, আল্লাহ ও কিয়ামতের দিন, আরাফা ও কিয়ামতের দিন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরও একটি আনেন: মানুষ ও জুমার দিন। কোনটি তাঁর শেষ কথা, এই তাফসীরকারদের কেউ তা বলেন না। হতে পারে বর্ণনাই আলাদা আলাদা। হতে পারে একজন মানুষই দেখেছিলেন, শব্দ দুটিতে অনেক কিছু ধরে। কিতাবগুলো তা জানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Without Its Names",
          "bn": "যে শপথে নাম বলা নেই"
        },
        "p": [
          {
            "en": "Having set out all these chains, at-Tabari does not pick one of the answers and drop the rest. The right thing to say, he writes, is that Allah swore by a witness who witnessed and a witnessed that was witnessed, and did not tell us, along with His oath, which witness and which witnessed He meant. Everything the scholars named, he adds, is something that deserves to be called by these words. He rejects none of the answers, and he gives none of them the whole verse.",
            "bn": "এত সনদ সাজানোর পরও তাবারী একটিকে রেখে বাকিগুলো বাদ দেন না। তিনি লেখেন, সঠিক কথা হলো, আল্লাহ শপথ করেছেন এমন এক সাক্ষীর যে সাক্ষ্য দিয়েছে, আর এমন কিছুর যার সাক্ষ্য দেওয়া হয়েছে। শপথের সঙ্গে তিনি আমাদের জানাননি কোন সাক্ষী আর কোন জিনিস তাঁর উদ্দেশ্য। আলেমরা যা যা বলেছেন, তার প্রতিটিই এই নামে ডাকার যোগ্য। কোনো উত্তর তিনি ফেলে দেন না, আবার কোনোটিকে গোটা আয়াতটা দিয়েও দেন না।"
          },
          {
            "en": "As-Sa'di reaches a wide reading in a single line. The words include everyone who fits the description, he says, and he opens them in three pairs: the one who sees and what is seen, the one present and what is attended, the one who looks and what is looked at. He names no day and no person. Al-Muyassar is as brief and leaves the two just as open. Ibn Kathir, by contrast, lists the reports one after another and ends with what most people held.",
            "bn": "সাদী এক লাইনেই একটা প্রশস্ত অর্থে পৌঁছে যান। তাঁর কথায়, যার মধ্যেই এই গুণ আছে, শব্দ দুটি তাকেই শামিল করে। তিনি তিনটি জোড়ায় তা খুলে দেন: যে দেখে আর যা দেখা যায়, যে হাজির আর যার কাছে হাজির হওয়া হয়, যে তাকায় আর যার দিকে তাকানো হয়। কোনো দিনের নাম নেই, কোনো মানুষেরও না। মুয়াসসারও তেমনি সংক্ষিপ্ত, শব্দ দুটিকে সেও খোলা রেখে দেয়। ইবন কাসীরের পথ আলাদা। তিনি একের পর এক বর্ণনা সাজান, আর শেষ করেন অধিকাংশের মত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Root, Twice More",
          "bn": "একই মূল, আরও দুবার"
        },
        "p": [
          {
            "en": "The root does not leave the surah here. In 85:7 the people of the trench are shuhud, witnesses, over what they were doing to the believers. In 85:9 Allah is shahid, Witness, over everything. None of the commentaries read here ties 85:3 to those two verses, so this is a reader's observation and no more. Still, the order is striking: first an oath by a witness left unnamed, then men who watch what they themselves are doing, then the One who sees both them and those they burned.",
            "bn": "শব্দের এই মূলটি সূরায় এখানেই শেষ হয় না। ৮৫:৭ আয়াতে গর্তওয়ালারা শুহূদ, মু'মিনদের সঙ্গে তারা যা করছিল তার সাক্ষী। ৮৫:৯ আয়াতে আল্লাহ শাহীদ, সব কিছুর সাক্ষী। এখানে পড়া কোনো তাফসীর ৮৫:৩-কে ওই দুই আয়াতের সঙ্গে জোড়ে না। তাই এটি কেবল একজন পাঠকের চোখে পড়া কথা, তার বেশি নয়। তবু ক্রমটা নজর কাড়ে। প্রথমে নাম না বলা এক সাক্ষীর শপথ। তারপর একদল লোক, নিজেদের নিষ্ঠুরতা যারা বসে দেখে। তারপর আল্লাহ, যিনি তাদেরও দেখেন, যাদের তারা পুড়িয়েছে তাদেরও।"
          },
          {
            "en": "One limit needs saying plainly. The story that follows speaks of wrongdoers in their own time, and the oath before it describes no present-day people. Neither licenses anything against any living person or community. The answer that this community will testify about other nations is no exception. It describes a testimony given before Allah, and it makes no reader a judge over neighbours. A witness, in any of these readings, reports what was there.",
            "bn": "একটা সীমা সোজাসুজি বলে রাখা দরকার। এরপর যে কাহিনি আসে তা নিজের যুগের জালিমদের কথা বলে, আর তার আগের এই শপথ আজকের কোনো জনগোষ্ঠীর বর্ণনা দেয় না। কোনোটিই জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। এই উম্মত অন্য উম্মতদের ব্যাপারে সাক্ষ্য দেবে, এই মতটিও তার বাইরে নয়। সে সাক্ষ্য দেওয়া হবে আল্লাহর সামনে। তা কোনো পাঠককে প্রতিবেশীর বিচারক বানায় না। যে অর্থই নেওয়া হোক, সাক্ষীর কাজ যা ঘটেছে তা জানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving the Day Something to Say",
          "bn": "দিনটার মুখে ভালো কথা তুলে দেওয়া"
        },
        "p": [
          {
            "en": "Two narrations help with the days named above. Ibn Majah (1637) records from Abu Darda', giving no grading, that the Prophet ﷺ asked for many blessings on him on Friday because angels attend it; at-Tabari and al-Qurtubi cite Abu Darda's report for the view that Friday is the witnessed. On 'Arafah, Sahih Muslim (1348) has a general narration that none of them attaches to the verse: \"There is no day when God sets free more servants from Hell than the Day of 'Arafa. He draws near, then praises them to the angels, saying: What do these want?\"",
            "bn": "উপরে যে দিনগুলোর নাম এসেছে, দুটি হাদীস সেগুলো বুঝতে সাহায্য করে। ইবন মাজাহ (১৬৩৭) আবু দারদা (রাঃ) থেকে একটি বর্ণনা আনেন, মান সম্পর্কে কিছু বলেন না। তাতে নবী ﷺ জুমার দিনে তাঁর উপর বেশি দরুদ পড়তে বলেন, কারণ সেদিন ফেরেশতারা হাজির হন। যাঁদের মতে জুমার দিনেরই সাক্ষ্য দেওয়া হয়, তাঁদের পক্ষে তাবারী ও কুরতুবী আবু দারদার বর্ণনাটিই আনেন। আরাফা নিয়ে সহীহ মুসলিমে (১৩৪৮) একটি সাধারণ হাদীস আছে, এঁদের কেউ তা এই আয়াতের সঙ্গে জোড়েননি: \"আরাফার দিনের চেয়ে বেশি আর কোনো দিন আল্লাহ বান্দাদের জাহান্নাম থেকে মুক্তি দেন না। তিনি কাছে আসেন, তারপর তাদের নিয়ে ফেরেশতাদের কাছে গর্ব করে বলেন, এরা কী চায়?\""
          },
          {
            "en": "What can a reader do with an oath whose objects are left open? Live as both words. As the one witnessed, give this day something good to report: a prayer on time, a debt paid, a harsh reply held back. As the witness, say what you saw when a person's right depends on it, and do not add to it. And when Friday comes round, remember how many of the early voices heard it in this verse, and send blessings on the Prophet ﷺ before the sun goes down.",
            "bn": "যে শপথের জিনিস দুটি খোলা রাখা হয়েছে, তা নিয়ে পাঠক কী করবেন? দুটি শব্দই নিজের জীবনে আনুন। আপনার কাজের সাক্ষ্য দেওয়া হবে, তাই আজকের দিনটাকে বলার মতো ভালো কিছু দিন: সময়মতো এক ওয়াক্ত নামাজ, শোধ করা একটা ঋণ, মুখে এসেও আটকে রাখা একটা কড়া জবাব। আবার আপনি সাক্ষীও। কারও হক যখন আপনার কথার উপর নির্ভর করে, তখন যা দেখেছেন তা বলুন, বাড়িয়ে বলবেন না। আর জুমার দিন এলে মনে করুন, শুরুর যুগের কত মানুষ এই আয়াতে সেই দিনটির কথাই শুনেছেন। সূর্য ডোবার আগে নবী ﷺ-এর উপর দরুদ পড়ুন।"
          }
        ]
      }
    ]
  },
  "85:4": {
    "sections": [
      {
        "h": {
          "en": "A Verb Without Its Doer",
          "bn": "কর্তাহীন এক ক্রিয়া"
        },
        "p": [
          {
            "en": "Qutila ashabu al-ukhdud: destroyed were the companions of the trench, a phrase most of the commentators consulted here gloss as cursed. The verse is three Arabic words. The first is a passive verb: it states what befell them, not who brought it about. The second, ashab, means companions or owners, the people who belong to a thing. The third, al-ukhdud, is the trench. The verse names no place, no ruler and no year, and the commentators fill that silence differently.",
            "bn": "কুতিলা আসহাবুল উখদূদ: ধ্বংস হয়েছে গর্তওয়ালারা। এখানে যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগই এর অর্থ করে, অভিশপ্ত হয়েছে। আয়াতটি আরবিতে তিনটি শব্দের। প্রথম শব্দটি কর্মবাচ্যের ক্রিয়া। তাদের উপর কী নেমে এল, তা সে বলে দেয়, কিন্তু কে নামাল তার নাম নেয় না। দ্বিতীয় শব্দ আসহাব, মানে সঙ্গী বা মালিক, অর্থাৎ যারা কোনো কিছুর সঙ্গে জড়িয়ে আছে। তৃতীয় শব্দ আল-উখদূদ, গর্ত বা পরিখা। আয়াতে কোনো জায়গার নাম নেই, শাসকের নাম নেই, সালও নেই। আর এই নীরবতা তাফসীরকারেরা ভরাট করেছেন একেবারে ভিন্ন ভিন্নভাবে।"
          },
          {
            "en": "The verse comes straight after three oaths: by the sky with the buruj in 85:1, by the promised day in 85:2, and by the witness and the witnessed in 85:3. With 85:4 the surah turns from what it swears by to a scene, and the next five verses fill it in: a fire full of fuel, the persecutors seated over it, their watching, their one grievance against the believers, and the dominion of the One who witnessed it all. The ruling in 85:10 has its own entry.",
            "bn": "আয়াতটি আসে পরপর তিনটি শপথের ঠিক পরে। ৮৫:১ আয়াতে বুরূজওয়ালা আকাশের শপথ, ৮৫:২ আয়াতে প্রতিশ্রুত দিনের, আর ৮৫:৩ আয়াতে সাক্ষী ও যার সাক্ষ্য দেওয়া হয় তার। ৮৫:৪ থেকে সূরা শপথ ছেড়ে একটি দৃশ্যের দিকে ফেরে। পরের পাঁচ আয়াত সেই দৃশ্য পূর্ণ করে: ইন্ধনে ঠাসা আগুন, তার উপর বসে থাকা নির্যাতনকারীরা, তাদের চেয়ে চেয়ে দেখা, মু'মিনদের বিরুদ্ধে তাদের একমাত্র আপত্তি, আর যিনি সবকিছুর সাক্ষী, আসমান-যমীনের রাজত্ব তাঁরই। ৮৫:১০ আয়াতের বিধানের আলোচনা আলাদা জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse or a Report",
          "bn": "অভিশাপ, না বিবরণ"
        },
        "p": [
          {
            "en": "At-Tabari opens with the gloss: qutila means lu'ina, cursed were the companions of the trench. He then records a second view, introduced with some used to say: that qutila is a report from Allah about the fire, that it killed them. From Qatada he adds that the companions of the trench are the killers, the ones who killed them. Al-Qurtubi gives the curse together with a rule from Ibn 'Abbas: every qutila in the Qur'an means lu'ina. Al-Baghawi, Ibn Kathir in his Arabic and the Muyassar give the same single word, cursed.",
            "bn": "তাবারী শুরু করেন অর্থ দিয়ে: কুতিলা মানে লু'ইনা, গর্তওয়ালারা অভিশপ্ত হয়েছে। তারপর তিনি আরেকটি মত আনেন, 'কেউ কেউ বলতেন' বলে: কুতিলা হলো আগুন সম্পর্কে আল্লাহর দেওয়া খবর, আগুন তাদের মেরে ফেলেছে। কাতাদা থেকে তিনি যোগ করেন, গর্তওয়ালা মানে হত্যাকারীরা, যারা তাদের হত্যা করেছিল। কুরতুবীও অভিশাপের অর্থ নেন, সঙ্গে ইবন আব্বাস (রাঃ)-এর একটি নিয়ম জুড়ে দেন: কুরআনে যেখানেই কুতিলা, তার মানে লু'ইনা। বাগাভী, আরবি তাফসীরে ইবন কাসীর এবং মুয়াসসার একই কথা বলেন এক শব্দে: অভিশপ্ত।"
          },
          {
            "en": "As-Sa'di hears the words as a du'a against them, a prayer for their destruction, and then says in his own voice that for this Allah cursed them, destroyed them and threatened them. So the verse is heard as a curse pronounced, as a sentence carried out, and as a report of what the fire did. At-Tabari weighs the two readings he recorded and calls the curse the sounder reading: cursed were the companions of the trench, who threw the believing men and women into it. He credits his reason to al-Rabi' ibn Anas and draws it from 85:10, whose entry sets it out.",
            "bn": "সা'দী কথাটিকে দেখেন তাদের বিরুদ্ধে দু'আ হিসেবে, ধ্বংস হোক বলে বদদু'আ। তারপর নিজের ভাষায় বলেন, এ কারণেই আল্লাহ তাদের অভিশাপ দিয়েছেন, ধ্বংস করেছেন, আর শাস্তির হুমকি দিয়েছেন। ফলে আয়াতটি তিনভাবে শোনা যায়: উচ্চারিত অভিশাপ, কার্যকর হয়ে যাওয়া রায়, আর আগুন কী করেছিল তার খবর। তাবারী নিজের আনা দুই ব্যাখ্যা মেপে দেখে অভিশাপের অর্থটিকেই বেশি সঠিক বলেন: অভিশপ্ত হয়েছে সেই গর্তওয়ালারা, যারা মু'মিন নারী-পুরুষকে তাতে ছুড়ে ফেলেছিল। তাঁর যুক্তি তিনি রাবী' ইবন আনাস থেকে নেন, আর তা দাঁড়িয়ে আছে ৮৫:১০ আয়াতের উপর। সে আলোচনা ওই আয়াতের জায়গায়।"
          },
          {
            "en": "Whether 85:4 also answers the oath of 85:1 to 85:3 is discussed under this verse too, by at-Tabari, al-Qurtubi and as-Sa'di. The entry on 85:1 sets out their views in full, so they are only named here; at-Tabari's own choice is that the answer is left unstated. None of the views changes on whom the curse falls: on those who dug the trench and fed it with believers.",
            "bn": "৮৫:৪ আয়াতটিই ৮৫:১ থেকে ৮৫:৩ আয়াতের শপথের জবাব কি না, সে আলোচনাও তাবারী, কুরতুবী ও সা'দী এই আয়াতের নিচেই করেছেন। ৮৫:১ আয়াতের আলোচনায় তাঁদের মতগুলো বিস্তারিত আছে, তাই এখানে শুধু উল্লেখ করা হলো। তাবারীর নিজের পছন্দ, জবাবটি উহ্য রাখা হয়েছে। কোনো মতেই অভিশাপের লক্ষ্য বদলায় না। তা পড়ে তাদেরই উপর, যারা গর্ত খুঁড়েছিল আর তাতে মু'মিনদের ঠেলে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Furrows Cut in the Earth",
          "bn": "মাটির বুকে লম্বা ফাটল"
        },
        "p": [
          {
            "en": "What is an ukhdud? At-Tabari closes his comment with a short answer: the pit dug in the ground, and as-Sa'di says the same. Ibn Kathir gives the plural, akhadid, and calls them pits in the earth. Al-Baghawi adds a shape: the long split in the earth, like a river channel. Al-Qurtubi adds a size: the great, long split in the earth, like a khandaq, a defensive trench. The Muyassar describes the deed rather than the word: they split the earth with a great split, to torment the believers.",
            "bn": "উখদূদ জিনিসটা কী? তাবারী তাঁর আলোচনা শেষ করেন ছোট্ট উত্তরে: মাটিতে খোঁড়া গর্ত। সা'দীও তা-ই বলেন। ইবন কাসীর বহুবচন আখাদীদ উল্লেখ করে বলেন, মাটির গর্তগুলো। বাগাভী আকারটা জুড়ে দেন: মাটিতে লম্বা ফাটল, নালার মতো। কুরতুবী জুড়ে দেন মাপ: মাটির বুকে বিশাল লম্বা ফাটল, খন্দকের মতো, অর্থাৎ প্রতিরক্ষার পরিখা। মুয়াসসার শব্দের সংজ্ঞায় যায় না, কাজটার বর্ণনা দেয়: মু'মিনদের শাস্তি দিতে তারা মাটিতে বিরাট ফাটল কেটেছিল।"
          },
          {
            "en": "Al-Qurtubi then follows the root kh-d-d through ordinary speech. The khadd, the cheek, takes its name from the courses the tears run in, and the mikhadda, the pillow, from the cheek laid on it. Of a man whose face has been furrowed by wounds, one says takhaddada wajhuhu. He closes with a line from the poet Tarafa, praising a face so clear that it had never been furrowed. The word pictures a long, deep line cut into a surface: something dug, by hands, with a purpose.",
            "bn": "এরপর কুরতুবী খ-দ-দ ধাতুটিকে রোজকার কথায় খুঁজে দেখান। খাদ্দ মানে গাল, নাম হয়েছে চোখের পানি গড়িয়ে নামার পথ থেকে। মিখাদ্দা মানে বালিশ, কারণ তাতে গাল রাখা হয়। কারও মুখে আঘাতের দাগে খাঁজ পড়ে গেলে আরবরা বলে, তাখাদ্দাদা ওয়াজহুহু। শেষে তিনি কবি তারাফার একটি পঙ্‌ক্তি আনেন। সেখানে এমন এক মুখের প্রশংসা, যা এত উজ্জ্বল যে তাতে কখনো খাঁজ পড়েনি। শব্দটা তাই চোখে আনে কোনো তলের উপর কাটা লম্বা, গভীর এক দাগ। অর্থাৎ এমন কিছু, যা হাতে খোঁড়া হয়েছে, উদ্দেশ্য নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Boy Who Would Not Recant",
          "bn": "যে বালক ফিরে যায়নি"
        },
        "p": [
          {
            "en": "At-Tabari, al-Baghawi and Ibn Kathir each bring, under this verse, a long narration from Suhayb from the Messenger of Allah ﷺ. It is in Sahih Muslim, number 3005. Al-Baghawi, who carries it by his own chain, calls it sahih and says Muslim recorded it; Ibn Kathir notes that Ahmad recorded it too. It is too long to quote whole, so what follows summarises Muslim's wording alone. A king's aging magician asked for a boy to train, and on his way to lessons the boy began sitting with a monk.",
            "bn": "তাবারী, বাগাভী ও ইবন কাসীর তিনজনই এই আয়াতের নিচে সুহাইব (রাঃ)-এর সূত্রে রাসূলুল্লাহ ﷺ থেকে একটি দীর্ঘ বর্ণনা আনেন। হাদীসটি সহীহ মুসলিমে আছে, তার নম্বর ৩০০৫। বাগাভী নিজের সনদে এটি বর্ণনা করে একে সহীহ বলেন এবং জানান যে মুসলিম এটি সংকলন করেছেন। ইবন কাসীর উল্লেখ করেন, আহমাদও এটি বর্ণনা করেছেন। পুরোটা উদ্ধৃত করার মতো ছোট নয়, তাই নিচে শুধু মুসলিমের ভাষ্যের সারকথা দেওয়া হলো। এক রাজার জাদুকর বুড়ো হয়ে গেলে শেখানোর জন্য একটি বালক চাইল। জাদুকরের কাছে যাওয়ার পথে বালকটি এক সন্ন্যাসীর কাছে বসতে শুরু করল।"
          },
          {
            "en": "When a great beast blocked the road, the boy threw a stone, asking Allah to kill it if the monk's way was dearer to Him than the magician's, and it died. He came to heal the blind and the leper, and told a blind courtier who brought gifts that he healed no one: only Allah heals, and if you believe I will pray to Him. The courtier believed, could see, and told the king it was his Lord and the king's: Allah. Under torture he pointed to the boy, and the boy, under torture, pointed to the monk.",
            "bn": "একদিন বিশাল এক জন্তু পথ আটকে দাঁড়াল। বালকটি পাথর ছুড়ল আর আল্লাহর কাছে চাইল, সন্ন্যাসীর পথ যদি জাদুকরের পথের চেয়ে তাঁর কাছে বেশি প্রিয় হয়, তবে জন্তুটা যেন মরে যায়। জন্তুটা মরে গেল। এরপর সে অন্ধ ও কুষ্ঠরোগীদের সারিয়ে তুলতে লাগল। রাজার এক অন্ধ সভাসদ উপহার নিয়ে এলে সে বলল, আমি কাউকে সারাই না, সারান কেবল আল্লাহ। আপনি ঈমান আনলে আমি তাঁর কাছে দু'আ করব। সভাসদ ঈমান আনল, চোখ ফিরে পেল। রাজাকে সে জানাল, এ কাজ তার রবের, যিনি রাজারও রব, আল্লাহ। নির্যাতনের মুখে সে বালকের কথা বলে দিল, আর নির্যাতনের মুখে বালক বলে দিল সন্ন্যাসীর কথা।"
          },
          {
            "en": "The monk and the courtier would not turn back and were sawn apart. Twice the boy was taken away to be killed, and twice those who took him perished. Then he told the king to gather the people, tie him to a trunk and shoot him saying, in the name of Allah, Lord of the boy. He died, and the people said: we believe in the Lord of the boy. The king had trenches cut at the mouths of the roads and fires lit. A mother shrank back at the edge, and her child said: mother, be patient, for you are on the truth.",
            "bn": "সন্ন্যাসী ও সভাসদ কেউই নিজের দীন ছাড়তে রাজি হলো না। করাত দিয়ে দুজনকেই চিরে ফেলা হলো। বালককে দুবার মেরে ফেলতে নিয়ে যাওয়া হলো, আর দুবারই যারা নিয়ে গেল তারাই মারা পড়ল। তখন সে রাজাকে বলল, লোকজন জড়ো করুন, আমাকে একটা গাছের গুঁড়িতে বাঁধুন, তারপর 'বালকের রব আল্লাহর নামে' বলে তির ছুড়ুন। সে মারা গেল, আর লোকেরা বলে উঠল, আমরা বালকের রবের প্রতি ঈমান আনলাম। রাজা পথের মুখে মুখে গর্ত কাটিয়ে তাতে আগুন জ্বালাল। এক মা কিনারায় এসে পিছিয়ে যাচ্ছিল। তার শিশু বলল, মা, সবর করুন, আপনি তো সত্যের উপর আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Najran and a King of Himyar",
          "bn": "নাজরান ও হিময়ারের রাজা"
        },
        "p": [
          {
            "en": "Muslim's narration names no place and does not quote 85:4, but other reports do. At-Tabari reports from Mujahid that there were fissures in the ground at Najran in which people were tormented. Al-Baghawi relays, through Muhammad ibn Ishaq from Wahb ibn Munabbih, that a man who had stayed on the religion of 'Isa (AS) came to the people of Najran and they followed him. In that report a king called Dhu Nuwas, described as a Jew, marched on them with soldiers of Himyar, offered them the fire or his own religion, and burned twelve thousand.",
            "bn": "মুসলিমের বর্ণনায় কোনো জায়গার নাম নেই, ৮৫:৪ আয়াতের উদ্ধৃতিও নেই। অন্য কিছু বর্ণনায় অবশ্য জায়গার নাম আছে। তাবারী মুজাহিদ থেকে বর্ণনা করেন, নাজরানে মাটিতে কিছু ফাটল ছিল, সেখানে মানুষকে শাস্তি দেওয়া হতো। বাগাভী মুহাম্মাদ ইবন ইসহাকের মাধ্যমে ওয়াহব ইবন মুনাব্বিহ থেকে আনেন: ঈসা (আঃ)-এর দীনে টিকে থাকা এক ব্যক্তি নাজরানবাসীর কাছে এলে তারা তাঁর অনুসারী হলো। সেই বর্ণনা অনুযায়ী যু নুওয়াস নামের এক রাজা, যাকে ইহুদি বলা হয়েছে, হিময়ারের সৈন্য নিয়ে তাদের উপর চড়াও হলো। সামনে রাখল দুটি পথ, আগুন অথবা তার দীন। তারা মানল না, আর সে ১২ হাজার মানুষকে পুড়িয়ে মারল।"
          },
          {
            "en": "Ibn Kathir summarises Ibn Ishaq's Sira with a different count: Dhu Nuwas called the people of Najran, who had taken up the boy's religion, to his own, and killed nearly twenty thousand by fire and sword; Ibn Ishaq takes the verses to speak of him and his army. Al-Baghawi also gives a report from 'Ata' from Ibn 'Abbas naming the king Yusuf Dhu Nuwas, a Himyarite ruler at Najran, and the boy 'Abdullah ibn at-Tamir. Ma'arif al-Qur'an gives the king the same name on Ibn 'Abbas's authority, about seventy years before the Prophet's ﷺ birth.",
            "bn": "ইবন কাসীর ইবন ইসহাকের সীরাহ থেকে সারসংক্ষেপ দেন, তবে সংখ্যাটা আলাদা। নাজরানের লোকেরা বালকের দীন গ্রহণ করেছিল, যু নুওয়াস তাদের নিজের দীনের দিকে ডাকল, তারপর আগুনে ও তলোয়ারে প্রায় ২০ হাজার মানুষ হত্যা করল। ইবন ইসহাকের মতে আয়াতগুলো তাকে আর তার বাহিনীকে নিয়েই। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকেও একটি বর্ণনা আনেন। সেখানে রাজার নাম ইউসুফ যু নুওয়াস, নাজরানে হিময়ারের এক শাসক, আর বালকের নাম আবদুল্লাহ ইবন তামির। মাআরিফুল কুরআনও ইবন আব্বাস (রাঃ)-এর বরাতে রাজার একই নাম দেয়, আর সময় বলে নবী ﷺ-এর জন্মের প্রায় ৭০ বছর আগে।"
          },
          {
            "en": "These reports describe one king, his soldiers and one town in one age, and the religion they give him is part of what they report. The verse itself names neither him nor any people. It describes what its text describes and licenses nothing against any living person or community. What they share with the verse is plainer: believers were put to the fire for their faith in Allah and for nothing else, as 85:8 says.",
            "bn": "এসব বর্ণনা এক যুগের এক রাজা, তার সৈন্যদল আর একটি জনপদের কথা বলে। রাজার যে ধর্মপরিচয় তারা দেয়, সেটাও বর্ণনারই অংশ। আয়াত নিজে না তার নাম নেয়, না কোনো জাতির। আয়াতের ভাষ্য যা বলে, আয়াত শুধু সেটুকুই বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কোনো কিছুর অনুমতি দেয় না। বর্ণনাগুলোর সঙ্গে আয়াতের মিল আরও সোজা জায়গায়: মু'মিনদের আগুনে ফেলা হয়েছিল কেবল আল্লাহর প্রতি ঈমানের কারণে, আর কিছুর জন্য নয়, যেমনটি ৮৫:৮ আয়াত বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Lands, Other Kings",
          "bn": "অন্য দেশ, অন্য রাজা"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the people of knowledge differed over who the companions of the trench were, and his first answer is not Najran. Through Ibn Abza he reports from 'Ali ibn Abi Talib that they were a people of the Book, from the remnant of the Majus. A king of theirs, after a grave sin, told his people that Allah had permitted what no prophet had brought them. When they refused even under whip and sword, he cut the trench and threw in all who held out. Al-Baghawi gives the same account through Sa'id ibn Jubayr and Ibn Abza.",
            "bn": "তাবারী প্রশ্নটি শুরু করেন এই বলে যে, গর্তওয়ালারা কারা, তা নিয়ে আলেমদের মধ্যে মতভেদ হয়েছে। আর তাঁর প্রথম উত্তর নাজরান নয়। ইবন আবযার সূত্রে তিনি আলী ইবন আবী তালিব (রাঃ) থেকে বর্ণনা করেন: তারা ছিল আহলে কিতাব, মাজুসদের অবশিষ্ট অংশ। তাদের এক রাজা গুরুতর এক গুনাহ করার পর লোকদের বলল, আল্লাহ এমন জিনিস হালাল করেছেন, যা কোনো নবী তাদের কাছে আনেননি। চাবুক আর তলোয়ারের মুখেও তারা তা মানল না। তখন সে গর্ত কাটাল, আর যে-ই মানল না তাকে তাতে ছুড়ে ফেলল। বাগাভী একই ঘটনা আনেন সাঈদ ইবন জুবাইর ও ইবন আবযার সূত্রে।"
          },
          {
            "en": "From Ibn 'Abbas, through al-'Awfi's chain, and from ad-Dahhak, at-Tabari reports that they were from the Children of Israel, who dug a trench, lit fires in it and set men and women before it; they claimed, he adds, that it was Daniyal (AS) and his companions. Al-Baghawi has two more. Abu at-Tufayl reports from 'Ali that the people of the trench had an Abyssinian prophet, sent to his own people, whose followers were seized and thrown into the fire. 'Ikrima said they were from the Nabataeans.",
            "bn": "আওফীর সনদে ইবন আব্বাস (রাঃ) থেকে এবং দাহহাক থেকে তাবারী বর্ণনা করেন: তারা ছিল বনী ইসরাঈলের লোক। তারা গর্ত খুঁড়ে তাতে আগুন জ্বালায়, তারপর নারী-পুরুষদের তার সামনে দাঁড় করায়। সঙ্গে তিনি যোগ করেন, লোকেরা বলত, এরা ছিলেন দানিয়াল (আঃ) ও তাঁর সঙ্গীরা। বাগাভী আরও দুটি মত আনেন। আবু তুফাইল আলী (রাঃ) থেকে বর্ণনা করেন, গর্তওয়ালাদের নবী ছিলেন হাবশার লোক, নিজের জাতির কাছেই প্রেরিত। তাঁর অনুসারীদের ধরে আগুনে ফেলা হয়। আর ইকরিমা বলেন, তারা ছিল নাবাতি।"
          },
          {
            "en": "At-Tabari also reports from al-Rabi' ibn Anas that they were believers who had withdrawn from people in the interval between prophets, and that an idol-worshipping tyrant offered them his religion or the fire. Al-Baghawi reports from Muqatil that there were three trenches, at Najran, in al-Sham under a Roman named Abtamus, and in Persia under Bukhtnassar, and that the Qur'an speaks only of the one at Najran. Ma'arif al-Qur'an, citing Ibn Kathir from Ibn Abi Hatim, likewise names three places and says the one meant here is Najran.",
            "bn": "তাবারী রাবী' ইবন আনাস থেকে বর্ণনা করেন, তারা ছিলেন মু'মিন, দুই নবীর মাঝখানের সময়ে মানুষের কাছ থেকে আলাদা হয়ে থাকতেন। এক মূর্তিপূজারী জালিম শাসক তাদের সামনে রাখল তার দীন অথবা আগুন। বাগাভী মুকাতিল থেকে বর্ণনা করেন, গর্ত ছিল তিনটি: একটি নাজরানে, একটি শামে, আবতামূস নামের এক রোমানের হাতে, আর একটি পারস্যে, বুখতনাসরের হাতে। কুরআন কথা বলেছে কেবল নাজরানেরটি নিয়ে। মাআরিফুল কুরআন ইবন কাসীরের বরাতে ইবন আবী হাতিম থেকে একইভাবে তিনটি জায়গার নাম নেয়, আর বলে, এখানে উদ্দেশ্য নাজরানেরটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Accounts, One Deed",
          "bn": "নানা বর্ণনা, একই অপরাধ"
        },
        "p": [
          {
            "en": "Laid side by side, the reports agree on no single place, ruler, religion or number. At-Tabari weighs the meaning of qutila but does not choose among the stories. Muqatil and the report Ma'arif relays favour Najran; the narration in Sahih Muslim names no place at all. This article keeps the disagreement as a disagreement. Each report speaks of people of its own distant age, and none makes any community alive today the subject of the verse. The verse describes what its text describes and licenses nothing against any living person or community.",
            "bn": "বর্ণনাগুলো পাশাপাশি রাখলে দেখা যায়, জায়গা, শাসক, ধর্ম বা সংখ্যা, কোনোটিতেই সবাই একমত নয়। তাবারী কুতিলার অর্থ মেপে দেখেন, কিন্তু কাহিনিগুলোর মধ্যে কোনোটিকে বেছে নেন না। মুকাতিল আর মাআরিফের আনা বর্ণনা নাজরানের দিকে ঝোঁকে। সহীহ মুসলিমের বর্ণনায় কোনো জায়গার নামই নেই। এই লেখা মতভেদটাকে মতভেদ হিসেবেই রেখে দিচ্ছে। প্রতিটি বর্ণনা নিজের দূর অতীতের মানুষের কথা বলে। আজ বেঁচে থাকা কোনো সম্প্রদায়কে কোনো বর্ণনাই আয়াতের লক্ষ্য বানায় না। আয়াতের ভাষ্য যা বলে, আয়াত সেটুকুই বলে, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "One detail does recur, though none of the commentators consulted points it out. In Muslim's narration a mother shrinks back at the fire and her child holds her to the truth. A child speaks to a wavering mother again in the report Qatada relays from 'Ali, in Abu at-Tufayl's report from 'Ali, in Muqatil's account and in 'Ata''s report from Ibn 'Abbas. The settings differ; the moment stays. Someone stands at the edge and falters, and a small voice tells them not to turn back.",
            "bn": "তবে একটা খুঁটিনাটি বারবার ফিরে আসে, যদিও এখানে দেখা কোনো তাফসীরকার তা আলাদা করে দেখাননি। মুসলিমের বর্ণনায় এক মা আগুনের সামনে পিছিয়ে যায়, আর তার শিশু তাকে সত্যের উপর ধরে রাখে। দ্বিধায় পড়া মায়ের সঙ্গে শিশুর কথা বলার দৃশ্য আবার আসে কাতাদার আনা আলী (রাঃ)-এর বর্ণনায়, আবু তুফাইলের সূত্রে আলী (রাঃ)-এর বর্ণনায়, মুকাতিলের বিবরণে, আর আতার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনায়। পটভূমি বদলায়, মুহূর্তটা থেকে যায়। কেউ কিনারায় দাঁড়িয়ে টলে ওঠে, আর ছোট্ট একটি কণ্ঠ তাকে বলে, ফিরে যাবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing at the Rim",
          "bn": "আগুনের কিনারায় দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic puts the whole scene in one sentence: a people of the disbelievers went after the believers among them, overpowered them and wanted them to turn back from their religion, and they refused. As-Sa'di adds how it worked: whoever answered them was let go, and whoever held to faith was thrown in. So the trench was more than a punishment. It was a choice set before each person, one at a time, with the fire in full view.",
            "bn": "ইবন কাসীরের আরবি তাফসীর পুরো দৃশ্যটা এক বাক্যে বলে দেয়: কাফেরদের একদল তাদের মধ্যকার মু'মিনদের উপর চড়াও হলো, তাদের কাবু করল, চাইল তারা দীন ছেড়ে ফিরে আসুক। মু'মিনরা অস্বীকার করল। সা'দী জানান ব্যাপারটা চলত কীভাবে: যে তাদের কথা মানত, তাকে ছেড়ে দেওয়া হতো, আর যে ঈমানে অটল থাকত, তাকে ছুড়ে ফেলা হতো আগুনে। গর্তটা তাই শুধু শাস্তি ছিল না। প্রত্যেকের সামনে, একজন একজন করে, আগুন চোখের সামনে রেখে, এক বাছাইয়ের প্রশ্ন রাখা হচ্ছিল।"
          },
          {
            "en": "Few readers will ever see such a trench, but the pressure to let go of faith comes in smaller forms: mockery, a lost opening, the hint that belief is better kept out of sight. The curse falls on the people of the trench, whom the next verses show seated at its rim, watching. It names no one alive today. It asks something narrower: what would I give up to be let go, and when someone is pressed for their faith before me, do I only look on?",
            "bn": "এমন গর্ত খুব কম পাঠকই কোনোদিন দেখবেন। কিন্তু ঈমান ছেড়ে দেওয়ার চাপ আসে ছোট ছোট চেহারায়: ঠাট্টা, হাতছাড়া হওয়া কোনো সুযোগ, কিংবা এই ইঙ্গিত যে বিশ্বাসটা লোকচক্ষুর আড়ালে রাখাই ভালো। অভিশাপ পড়েছে গর্তওয়ালাদের উপর, পরের আয়াতগুলো যাদের দেখায় কিনারায় বসে চেয়ে থাকতে। আজকের কারও নাম তাতে নেই। পাঠকের কাছে আয়াতের চাওয়া আরও সরু: রেহাই পেতে আমি কী ছেড়ে দেব? আর আমার সামনে কাউকে তার ঈমানের জন্য চাপ দেওয়া হলে আমি কি শুধু চেয়েই থাকি?"
          }
        ]
      }
    ]
  },
  "85:6": {
    "sections": [
      {
        "h": {
          "en": "Four Words and a Moment",
          "bn": "চার শব্দ, একটি মুহূর্ত"
        },
        "p": [
          {
            "en": "Idh hum 'alayha qu'ud: when they were sitting over it. The verse is four Arabic words. Idh is a word of time, when; hum is a pronoun, they; 'alayha is a preposition with a feminine pronoun, over it; and qu'ud, the last word, is a plural noun meaning people seated. There is no verb of action anywhere in it. The verse does not say what anyone did at that moment. It says only where they were and how they were placed: seated, over something, at a particular time.",
            "bn": "ইয হুম 'আলাইহা কু'ঊদ: যখন তারা তার উপর বসে ছিল। আরবিতে আয়াতটি চারটি শব্দের। ইয সময়ের শব্দ, মানে যখন। হুম সর্বনাম, মানে তারা। 'আলাইহা একটি অব্যয়ের সঙ্গে স্ত্রীলিঙ্গ সর্বনাম, মানে তার উপর। শেষ শব্দ কু'ঊদ বহুবচন বিশেষ্য, মানে উপবিষ্ট লোকেরা। পুরো আয়াতে কাজ বোঝানো কোনো ক্রিয়া নেই। সেই মুহূর্তে কে কী করছিল, আয়াত তা বলে না। বলে কেবল তারা কোথায় ছিল আর কীভাবে ছিল: বসে, কোনো কিছুর উপর, একটি নির্দিষ্ট সময়ে।"
          },
          {
            "en": "The verse belongs to a short run. Verse 85:4 pronounces on the companions of the trench, 85:5 names the fire full of fuel, this verse seats people over it, and 85:7 adds that they were witnesses to what they did to the believers. The accounts of who these people were, and the long narration of the boy and the king, are set out in the entry on 85:4 and are not retold here. Al-Qurtubi gives the narration under this verse from Sahih Muslim, through Suhayb, and notes that at-Tirmidhi has it with the same meaning and grades his version hasan gharib.",
            "bn": "আয়াতটি ছোট একটি ধারার অংশ। ৮৫:৪ আয়াত গর্তওয়ালাদের বিষয়ে রায় দেয়, ৮৫:৫ নাম নেয় ইন্ধনভরা আগুনের, এই আয়াত লোকদের বসায় তার উপর, আর ৮৫:৭ জানায় মুমিনদের সঙ্গে তারা যা করছিল, তার সাক্ষী ছিল তারা নিজেরাই। এরা কারা ছিল, সে নিয়ে নানা বর্ণনা আর বালক ও রাজার দীর্ঘ হাদীস ৮৫:৪ আয়াতের আলোচনায় আছে। এখানে সেসব আবার বলা হবে না। কুরতুবী এ আয়াতের নিচে হাদীসটি আনেন সহীহ মুসলিম থেকে, সুহাইব (রাঃ)-এর সূত্রে। তিনি জানান, তিরমিযীও একই অর্থে তা বর্ণনা করেছেন এবং নিজের বর্ণনাকে হাসান গারীব বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Dated by the Curse",
          "bn": "অভিশাপের ঘড়ি"
        },
        "p": [
          {
            "en": "What does the word idh, when, attach to? Al-Qurtubi closes his comment on the verse with a short grammatical note: the word that governs idh is qutila, the verb that opens 85:4, so that the sense is: they were cursed at that time. On his reading the verse is not a loose scene set beside the curse. It dates the curse. The companions of the trench were cursed at the very hour they sat over the fire.",
            "bn": "ইয, মানে যখন, শব্দটি কোন শব্দের সঙ্গে বাঁধা? কুরতুবী এ আয়াতের আলোচনা শেষ করেন ব্যাকরণের ছোট একটি মন্তব্যে। তাঁর মতে ইয শব্দটিকে নিয়ন্ত্রণ করছে কুতিলা, ৮৫:৪ আয়াতের প্রথম ক্রিয়া। অর্থ দাঁড়ায়: ঠিক সেই সময়েই তারা অভিশপ্ত হলো। এই পাঠে আয়াতটি অভিশাপের পাশে আলগা করে রাখা কোনো দৃশ্য নয়। আয়াতটি অভিশাপের সময় ঠিক করে দেয়। গর্তওয়ালারা অভিশপ্ত হয়েছিল ঠিক যখন তারা আগুনের উপর বসে ছিল।"
          },
          {
            "en": "At-Tabari ties the verse to the one before it in a single running sentence: the fire full of fuel, when these disbelievers among the companions of the trench were over it. Al-Qurtubi opens in the same way, naming the seated ones as those who dug the trenches and sat over them, throwing the believers in. He places them at Najran, in the interval between 'Isa (AS) and Muhammad ﷺ, and adds a remark worth keeping: the narrators differ in their account of them, but the meaning is close.",
            "bn": "তাবারী আগের আয়াতের সঙ্গে এ আয়াতকে জুড়ে দেন একটানা এক বাক্যে: ইন্ধনভরা আগুন, যখন গর্তওয়ালাদের মধ্যকার এই কাফেররা তার উপর ছিল। কুরতুবীও শুরু করেন একইভাবে। তাঁর ভাষায় উপবিষ্টরা হলো তারা, যারা গর্তগুলো খুঁড়েছিল আর তার উপর বসে মুমিনদের ভেতরে ছুড়ে ফেলছিল। তিনি তাদের স্থান দেন নাজরানে, ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মধ্যবর্তী বিরতির কালে। তারপর একটি মনে রাখার মতো কথা যোগ করেন: তাদের ঘটনা নিয়ে বর্ণনাকারীদের মধ্যে মতভেদ আছে, তবে অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Over It, or Beside It",
          "bn": "উপরে, নাকি পাশে"
        },
        "p": [
          {
            "en": "'Alayha means, on its face, over it, and the it is feminine: the fire, al-nar, named in 85:5. Did they sit on the fire itself? At-Tabari answers directly. The verse says over it, meaning over the fire, but the sense is that they sat on the edge of the trench. It was said over the fire, he explains, while what is meant is the brink of the trench, because the hearers knew what was meant. Speech can name the fire and leave the listener to place the seats where seats can be.",
            "bn": "'আলাইহা শব্দের বাহ্যিক অর্থ তার উপর, আর সর্বনামটি স্ত্রীলিঙ্গ: আগুন, আন-নার, যার নাম এসেছে ৮৫:৫ আয়াতে। তাহলে কি তারা আগুনের ভেতরেই বসে ছিল? তাবারী সরাসরি উত্তর দেন। আয়াত বলছে তার উপর, মানে আগুনের উপর। কিন্তু অর্থ হলো, তারা বসে ছিল গর্তের কিনারায়। তাঁর ব্যাখ্যা: বলা হয়েছে আগুনের উপর, অথচ বোঝানো হয়েছে গর্তের ধার। কারণ শ্রোতারা জানত কী বোঝানো হচ্ছে। কথায় আগুনের নাম নেওয়া যায়, আর আসন কোথায় পাতা সম্ভব, তা শ্রোতা নিজেই বুঝে নেয়।"
          },
          {
            "en": "Al-Qurtubi gives two ways to read the preposition. In the first, 'ala carries the sense of 'inda: by it, at it, so the verse means they were sitting by the fire. In the second, introduced with it is said, 'alayha points to what lies close to the fire, the near edges of the trench. He then cites a half-line of verse, wa-bata 'ala al-nari al-nada wa-l-muhallaq, in which generosity and al-Muhallaq spend the night 'ala the fire, where the preposition can only mean beside it.",
            "bn": "কুরতুবী অব্যয়টির দুই রকম পাঠ দেন। প্রথম পাঠে 'আলা এসেছে 'ইনদা অর্থে, মানে কাছে বা পাশে। তাহলে আয়াতের অর্থ, তারা আগুনের পাশে বসে ছিল। দ্বিতীয় পাঠটি তিনি আনেন 'বলা হয়েছে' বলে: 'আলাইহা মানে আগুনের কাছাকাছি যা আছে, অর্থাৎ গর্তের কাছের কিনারাগুলো। এরপর তিনি কবিতার আধা পঙক্তি উদ্ধৃত করেন: ওয়া বাতা 'আলান নারিন নাদা ওয়াল মুহাল্লাক। সেখানে দানশীলতা আর মুহাল্লাক আগুনের 'আলা রাত কাটায়, আর সেখানে অব্যয়টির মানে আগুনের পাশে ছাড়া আর কিছু হতে পারে না।"
          },
          {
            "en": "Al-Baghawi takes the first way in so many words: by the fire, seated, in order to torment the believers. The Muyassar keeps the image of height: seated over the trench, mulazimun lahu, keeping to it and not leaving it. So the commentators agree on the picture, people at the rim with the fire below them, and differ only in how they explain the preposition.",
            "bn": "বাগাভী সোজাসুজি প্রথম পাঠটি নেন: আগুনের পাশে বসা, মুমিনদের শাস্তি দেওয়ার জন্য। মুয়াসসার উঁচু থেকে দেখার ছবিটা ধরে রাখে: গর্তের উপর বসা, মুলাযিমূনা লাহু, মানে সেখানে লেগে থাকা, ছেড়ে না যাওয়া। তাহলে ছবি নিয়ে তাফসীরকারেরা একমত: লোকেরা কিনারায়, আগুন তাদের নিচে। পার্থক্য কেবল অব্যয়টির ব্যাখ্যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seated on Chairs",
          "bn": "চেয়ারে বসা লোকেরা"
        },
        "p": [
          {
            "en": "Qu'ud is the plural of qa'id, a person sitting, and the commentators fill in the posture. Al-Baghawi relays from Mujahid that they were sitting on chairs, kurasi, by the trench. Al-Qurtubi has them sitting over the trenches while throwing the believers in, so that the seat and the deed go together. The Muyassar's word, mulazimun, adds staying power: they kept to the place. Ibn Kathir's English rendering is plain, when they sat by it, and his Arabic gloss moves straight to watching what was done to those believers.",
            "bn": "কু'ঊদ হলো কা'ইদ শব্দের বহুবচন, মানে যে বসে আছে। তাফসীরকারেরা এই বসার ভঙ্গিটা ভরাট করে দেন। বাগাভী মুজাহিদ থেকে বর্ণনা করেন, তারা গর্তের পাশে কুরাসী, মানে চেয়ারে বসে ছিল। কুরতুবীর বর্ণনায় তারা গর্তগুলোর উপর বসে আছে, আর বসে বসেই মুমিনদের ভেতরে ছুড়ে ফেলছে। আসন আর কাজ সেখানে একসঙ্গে চলে। মুয়াসসারের শব্দ মুলাযিমূন যোগ করে টিকে থাকার অর্থ: তারা জায়গাটা ছেড়ে যায়নি। ইবন কাসীরের ইংরেজি অনুবাদে সোজা কথা, যখন তারা তার পাশে বসেছিল। আর তাঁর আরবি ব্যাখ্যা সরাসরি চলে যায় দেখার কথায়: সেই মুমিনদের সঙ্গে যা করা হচ্ছিল, তারা তা দেখছিল।"
          },
          {
            "en": "None of the commentators consulted pauses on why the verse chose sitting, so what follows is a reader's observation, not a report. A person who sits has stopped moving and means to stay. Chairs are set out for an occasion that is expected to last, and for people who expect to be comfortable through it. The verse says they were seated, and the commentators' details, the chairs, the keeping to the place, the throwing done from the seat, all point the same way.",
            "bn": "আয়াত কেন বসার কথাই বেছে নিল, যেসব তাফসীর দেখা হয়েছে তার কোনোটিই সে প্রশ্নে থামেনি। তাই এখানে যা বলা হচ্ছে, তা পাঠকের নিজের ভাবনা, কোনো বর্ণনা নয়। যে বসে পড়ে, সে নড়াচড়া থামিয়েছে, আর থাকার ইচ্ছা নিয়েই বসেছে। চেয়ার পাতা হয় এমন অনুষ্ঠানের জন্য, যা কিছুক্ষণ চলবে বলে ধরে নেওয়া হয়, আর এমন লোকদের জন্য, যারা পুরো সময়টা আরামে কাটাতে চায়। আয়াত বলেছে, তারা বসে ছিল। আর তাফসীরকারদের খুঁটিনাটি, চেয়ার, জায়গা আঁকড়ে থাকা, আসনে বসেই ছুড়ে ফেলা, সবই একই দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Sitting Is Meant",
          "bn": "বসে ছিল কারা"
        },
        "p": [
          {
            "en": "Most of the commentaries name the seated ones as the persecutors, but at-Tabari records a different reading. Through his chain to Qatada, he reports that Qatada said of the fire full of fuel, when they were sitting over it: he means by that the believers. On this reading the pronoun hum points to those being held at the rim of the fire, not to those who put them there. The sitting would then be the believers' last moment at the edge, before they were thrown in.",
            "bn": "বেশির ভাগ তাফসীরে উপবিষ্টরা হলো নির্যাতনকারীরা। তবে তাবারী একটি ভিন্ন পাঠ বর্ণনা করেন। নিজের সনদে তিনি কাতাদাহ থেকে আনেন, ইন্ধনভরা আগুন, যখন তারা তার উপর বসে ছিল, এ কথার ব্যাপারে কাতাদাহ বলেছেন: এর দ্বারা তিনি মুমিনদের বোঝাচ্ছেন। এই পাঠে হুম সর্বনামটি ইঙ্গিত করে তাদের দিকে, যাদের আগুনের কিনারায় এনে রাখা হয়েছিল। যারা তাদের সেখানে এনেছিল, তাদের দিকে নয়। সে ক্ষেত্রে বসে থাকাটা হবে ছুড়ে ফেলার আগে কিনারায় মুমিনদের শেষ মুহূর্ত।"
          },
          {
            "en": "At-Tabari then explains where Qatada's reading comes from and why he does not accept it. It follows, he says, the view of those who took qutila ashab al-ukhdud to mean that the people of faith were the ones killed, so that the companions of the trench are the victims. He adds that he has already shown the correct reading to be otherwise, referring back to his argument on 85:4. The disagreement is real, and this article keeps it as a disagreement: Qatada against at-Tabari and most of the other commentaries.",
            "bn": "এরপর তাবারী বুঝিয়ে বলেন, কাতাদাহর এ পাঠের উৎস কোথায়, আর কেন তিনি তা গ্রহণ করেন না। তাঁর মতে এটা তাদের মতের অনুসরণ, যারা কুতিলা আসহাবুল উখদূদের অর্থ ধরেছেন এভাবে: নিহত হয়েছিলেন ঈমানদারেরা। অর্থাৎ গর্তওয়ালারাই সেখানে মজলুম। তিনি যোগ করেন, সঠিক ব্যাখ্যা যে অন্য রকম, তা তিনি আগেই দেখিয়েছেন। ইঙ্গিতটা ৮৫:৪ আয়াতে তাঁর যুক্তির দিকে। মতভেদটা সত্যিকারের, আর এ লেখা তাকে মতভেদ হিসেবেই রাখছে। কাতাদাহর বিপরীতে তাবারী ও বাকি বেশির ভাগ তাফসীর।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Endings in Al-Qurtubi",
          "bn": "কুরতুবীর কাছে তিন পরিণতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the same question a wider frame. He reads qutila first as a prayer against the disbelievers, that they be put far from Allah's mercy. Then, each with it is said, he records three other readings of what the word reports. In one, it tells of the believers: they were killed by the fire and were patient. In another, it tells of the oppressors, because it is reported that Allah took the souls of those thrown in before they reached the fire, and a fire came out of the trench and burned those sitting over it.",
            "bn": "কুরতুবী একই প্রশ্নকে আরও বড় পরিসরে দেখেন। কুতিলা শব্দকে তিনি প্রথমে পড়েন কাফেরদের বিরুদ্ধে বদদোয়া হিসেবে, যেন তারা আল্লাহর রহমত থেকে দূরে সরে যায়। তারপর প্রতিটির আগে 'বলা হয়েছে' জুড়ে তিনি শব্দটি কী খবর দেয়, সে বিষয়ে আরও তিনটি পাঠ আনেন। এক পাঠে এটা মুমিনদের খবর: আগুনে তাঁরা নিহত হয়েছিলেন, আর সবর করেছিলেন। আরেক পাঠে এটা জালিমদের খবর। কারণ বর্ণিত আছে, যাদের ছুড়ে ফেলা হয়েছিল, আগুনে পৌঁছানোর আগেই আল্লাহ তাঁদের রূহ কবজ করে নেন। আর গর্ত থেকে আগুন বেরিয়ে এসে তার উপর বসে থাকা লোকদের পুড়িয়ে দেয়।"
          },
          {
            "en": "In the third, which al-Qurtubi credits to an-Nahhas, the believers were saved and the fire burned those who sat. Earlier in the same comment he relays, from Abu Salih from Ibn 'Abbas, that the fire rose out of the trench until it stood forty cubits above the king and his companions and burned them. He gives these without full chains and does not choose among them, and neither does this article. The entry on 85:10 sets out the readings of a worldly burning that other commentators give there.",
            "bn": "তৃতীয় পাঠটি কুরতুবী নাহহাসের নামে আনেন: মুমিনরা রক্ষা পেয়েছিলেন, আর যারা বসে ছিল, আগুন তাদেরই পুড়িয়েছিল। একই আলোচনার আগের অংশে তিনি আবূ সালিহের সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন, আগুন গর্ত থেকে উঠে রাজা ও তার সঙ্গীদের মাথার চল্লিশ হাত উপরে পৌঁছে তাদের পুড়িয়ে দেয়। এসব তিনি পূর্ণ সনদ ছাড়াই আনেন, কোনোটিকে বেছে নেন না। এ লেখাও বেছে নিচ্ছে না। দুনিয়াতেই দহন হয়েছিল, এমন যেসব পাঠ অন্য তাফসীরকারেরা দেন, ৮৫:১০ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Present While They Were Thrown",
          "bn": "ছুড়ে ফেলার সময় হাজির"
        },
        "p": [
          {
            "en": "As-Sa'di reads 85:5 to 85:7 together, as the verses that explain what the trench was, and then weighs the scene. This, he says, is among the greatest tyranny and hardness of heart there can be. They joined disbelief in Allah's signs and stubborn resistance to them with war on the people who held to them, tormenting them with a torment from which hearts split, and with their own presence beside them as they were thrown in. For as-Sa'di, being there was itself part of the cruelty.",
            "bn": "সা'দী ৮৫:৫ থেকে ৮৫:৭ পর্যন্ত আয়াতগুলো একসঙ্গে পড়েন। তাঁর কাছে এগুলো ব্যাখ্যা করে গর্তটা আসলে কী ছিল। তারপর তিনি দৃশ্যটার ভার মাপেন। তাঁর ভাষায়, এটা স্বেচ্ছাচার আর হৃদয়ের কাঠিন্যের সবচেয়ে বড় রূপগুলোর একটি। আল্লাহর আয়াতকে অস্বীকার আর তার বিরুদ্ধে জেদ, এর সঙ্গে তারা যোগ করেছিল আয়াতে বিশ্বাসীদের বিরুদ্ধে যুদ্ধ। তাঁদের এমন শাস্তি দিয়েছিল, যাতে হৃদয় ফেটে যায়। আর তাঁদের ছুড়ে ফেলার সময় নিজেরা পাশে হাজির থেকেছিল। সা'দীর কাছে সেখানে উপস্থিত থাকাটাই নিষ্ঠুরতার একটা অংশ।"
          },
          {
            "en": "The next verse, 85:7, which has no entry of its own yet, names that presence: they were shuhud, witnesses, to what they did to the believers, a word the Muyassar gives as hudur, present. Ibn Kathir's gloss on 85:6 already joins the sitting and the watching: they were watching what was done to those believers. These reports describe a group of persecutors in a distant age, as the reports describe them. The verse describes what its text describes and licenses nothing against any living person or community.",
            "bn": "পরের আয়াত ৮৫:৭, যার আলাদা আলোচনা এখনো নেই, এই উপস্থিতির নাম দেয়: মুমিনদের সঙ্গে তারা যা করছিল, তার শুহূদ, মানে সাক্ষী ছিল তারা। মুয়াসসার শব্দটির অর্থ দেয় হুদূর, মানে হাজির থাকা। ৮৫:৬ আয়াতে ইবন কাসীরের ব্যাখ্যা বসা আর দেখা, এ দুটি কথাকে আগেই জুড়ে দেয়: সেই মুমিনদের সঙ্গে যা করা হচ্ছিল, তারা তা দেখছিল। এসব বর্ণনা দূর অতীতের একদল নির্যাতনকারীর কথা বলে, বর্ণনাগুলো যেভাবে তাদের চিত্রিত করে। আয়াতের পাঠ যা বর্ণনা করে, আয়াত শুধু সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Steady Them",
          "bn": "দৃঢ় রাখতেই শোনানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his comment with a mas'ala, a point drawn out, from what he calls our scholars. Allah, they said, told the believers of this Ummah in this passage of the hardships met by those before them who held to His oneness, to console them. And the Prophet ﷺ told them the story of the boy so that they would be patient under the harm, pain and hardship they were facing, and take the boy as their example: his patience, his firmness in the truth, and his giving of himself so that his call would be made plain.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন একটি মাসআলা দিয়ে, যা তিনি আনেন 'আমাদের আলেমগণ' বলে। তাঁরা বলেছেন, এই আয়াতগুলোতে আল্লাহ এই উম্মাহর মুমিনদের জানিয়েছেন, তাঁদের আগে যারা তাওহীদে অটল ছিল, তারা কী কঠিন বিপদের মুখোমুখি হয়েছিল। উদ্দেশ্য তাঁদের মনে সান্ত্বনা দেওয়া। আর নবী ﷺ তাঁদের বালকটির কাহিনি শুনিয়েছিলেন, যাতে তাঁরা যে কষ্ট, যন্ত্রণা আর দুর্ভোগে ছিলেন, তাতে সবর করেন। বালকটিকে যেন আদর্শ হিসেবে নেন: তার সবর, সত্যের উপর তার অটলতা, আর নিজের দাওয়াত প্রকাশ করতে নিজেকে উৎসর্গ করা।"
          },
          {
            "en": "They add that this was despite his young age, and that the monk too held to the truth until he was sawn apart, and that many others, once faith had settled in their hearts, bore being thrown into the fire and did not turn back from their religion. Al-Qurtubi then turns to the Companions who were tested by killing, crucifixion and severe torment and stayed patient, pointing to 'Asim and Khubayb and their fellows. In this reading the scene was told first to an early community under pressure, as company in hardship and a model of patience.",
            "bn": "তাঁরা আরও বলেন, এসব সে করেছিল অল্প বয়সেই। পাদ্রিও সত্য আঁকড়ে ছিলেন, শেষে করাত দিয়ে তাঁকে চিরে ফেলা হয়। আর অনেকেই, অন্তরে ঈমান গেঁথে যাওয়ার পর, আগুনে নিক্ষিপ্ত হওয়া সহ্য করেছিলেন, দ্বীন থেকে ফিরে যাননি। কুরতুবী এরপর সেই সাহাবীদের কথা বলেন, যাঁদের হত্যা, শূলে চড়ানো আর কঠিন নির্যাতন দিয়ে পরীক্ষা করা হয়েছিল, আর তাঁরা সবর করেছিলেন। উদাহরণ হিসেবে তিনি আসিম ও খুবাইব এবং তাঁদের সঙ্গীদের দিকে ইঙ্গিত করেন। এই পাঠে দৃশ্যটি প্রথম শোনানো হয়েছিল চাপের মুখে থাকা এক প্রাথমিক সমাজকে, কষ্টের দিনে সঙ্গী আর সবরের নমুনা হিসেবে।"
          },
          {
            "en": "Within the same mas'ala al-Qurtubi also raises, citing Ibn al-'Arabi, a legal question about whether this example of patience unto death remains in force, which belongs to the jurists and is not set out here. He also names two narrations. One, from Abu Sa'id al-Khudri, is recorded by at-Tirmidhi on speaking up for justice in the presence of power; at-Tirmidhi grades it hasan gharib, so it is only mentioned. The other, from Umayma, he gives only in part through Ibn Sanjar, without a grading, and it too is only mentioned.",
            "bn": "একই মাসআলায় কুরতুবী ইবনুল আরাবীর কথা টেনে একটি ফিকহি প্রশ্নও তোলেন: মৃত্যু পর্যন্ত সবরের এই নজির এখনো বলবৎ কি না। প্রশ্নটি ফকীহদের বিষয়, তাই এখানে তা খুলে বলা হচ্ছে না। তিনি দুটি বর্ণনারও নাম নেন। একটি আবূ সাঈদ খুদরী (রাঃ) থেকে, তিরমিযী তা লিপিবদ্ধ করেছেন, বিষয় ক্ষমতাবানদের সামনে ন্যায়ের পক্ষে মুখ খোলা। তিরমিযী একে হাসান গারীব বলেছেন, তাই এখানে কেবল উল্লেখ করা হলো। অন্যটি উমাইমা থেকে, যা তিনি ইবন সানজারের সূত্রে আংশিক আনেন, কোনো মান নির্ণয় ছাড়া। সেটিও কেবল উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising From a Comfortable Seat",
          "bn": "আরামের আসন ছেড়ে ওঠা"
        },
        "p": [
          {
            "en": "Most readers will never see a trench of fire, and this verse is not a map for finding its persecutors among people alive today. What it holds up instead is a posture. The persecutors in this reading did not only give an order and leave. They sat, on chairs by one report, kept to the place, and were present as the believers were thrown in. The cruelty had become something they could settle into, and as-Sa'di counts that presence as part of the tyranny and hardness of heart he describes.",
            "bn": "বেশির ভাগ পাঠক কখনো আগুনের গর্ত দেখবেন না। আর এ আয়াত আজকের জীবিত মানুষের মধ্যে নির্যাতনকারী খুঁজে বের করার কোনো মানচিত্রও নয়। আয়াতটি বরং সামনে আনে একটি ভঙ্গি। এই পাঠে নির্যাতনকারীরা শুধু হুকুম দিয়ে চলে যায়নি। তারা বসে ছিল, এক বর্ণনায় চেয়ারে। জায়গাটা আঁকড়ে ছিল, আর মুমিনদের যখন ছুড়ে ফেলা হচ্ছিল, তখন হাজির ছিল। নিষ্ঠুরতা তাদের কাছে আরাম করে বসে থাকার মতো জিনিস হয়ে গিয়েছিল। সা'দী যে স্বেচ্ছাচার আর হৃদয়ের কাঠিন্যের কথা বলেন, এই উপস্থিতিকে তিনি তারই অংশ ধরেন।"
          },
          {
            "en": "A reader can turn the question on themselves. Is there a wrong near me that I once could not look at and now sit through with ease: mockery of someone's faith in a gathering, a cruelty passed around as a joke, harm to a person that has become background? The verse does not ask the reader to judge anyone else's seat. It asks about the reader's own, and whether, if it should never have been taken, the reader can still get up from it.",
            "bn": "পাঠক প্রশ্নটা নিজের দিকে ঘোরাতে পারেন। আমার আশপাশে কি এমন কোনো অন্যায় আছে, যার দিকে একসময় তাকাতেও পারতাম না, অথচ এখন স্বচ্ছন্দে বসে দেখি? হতে পারে কোনো আসরে কারও ঈমান নিয়ে ঠাট্টা, কৌতুকের নামে ছড়ানো কোনো নিষ্ঠুরতা, কিংবা কারও ক্ষতি, যা এখন শুধু পেছনের দৃশ্য। অন্য কে কোথায় বসেছে, তার বিচার করতে আয়াতটি পাঠককে বলে না। প্রশ্ন শুধু নিজের আসন নিয়ে: যদি সেখানে বসাই উচিত না হয়ে থাকে, তবে সেখান থেকে উঠে দাঁড়ানোর শক্তি কি এখনো আছে?"
          }
        ]
      }
    ]
  },
  "85:8": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Four, Then Two",
          "bn": "তিন শব্দ, চার শব্দ, তারপর দুই"
        },
        "p": [
          {
            "en": "Wa-ma naqamu minhum illa an yu'minu bi-llahi al-'azizi al-hamid: and they resented nothing in them except that they believed in Allah, the Mighty, the Praiseworthy. The verse is nine Arabic words, and they fall into three steps. Three words state a grievance, wa-ma naqamu minhum, only to deny it: they held nothing against them. Four words give the single exception, illa an yu'minu bi-llah, except that they believed in Allah. The last two are names of Allah, al-'Aziz and al-Hamid, and they describe the One in whom that faith was placed.",
            "bn": "ওয়া মা নাকামূ মিনহুম ইল্লা আঁই ইউ'মিনূ বিল্লাহিল আযীযিল হামীদ: তারা তাদের কোনো কিছুতেই আপত্তি তোলেনি, শুধু এটুকু ছাড়া যে তারা মহাপরাক্রান্ত, প্রশংসিত আল্লাহর উপর ঈমান এনেছিল। আয়াতটি নয়টি আরবি শব্দের, আর শব্দগুলো তিন ধাপে সাজানো। প্রথম তিনটি শব্দ, ওয়া মা নাকামূ মিনহুম, একটা অভিযোগের কথা তোলে, তাও কেবল অস্বীকার করার জন্য: তাদের বিরুদ্ধে কিছুই ছিল না। পরের চারটি শব্দে একমাত্র ব্যতিক্রম, ইল্লা আঁই ইউ'মিনূ বিল্লাহ: তারা আল্লাহর উপর ঈমান এনেছিল। শেষের দুই শব্দ আল্লাহর দুটি নাম, আল-আযীয ও আল-হামীদ। সেই ঈমান যাঁর উপর, নাম দুটি তাঁরই পরিচয় দেয়।"
          },
          {
            "en": "The verse sits inside the passage on the companions of the trench. Verse 85:4 curses them; 85:5 to 85:7 show the fire, the persecutors seated at its edge, and their watching of what they did to the believers; 85:8 gives their motive. The sentence does not end here. Verse 85:9 completes it with a clause about the same Allah: alladhi lahu mulku as-samawati wa-l-ard, to whom belongs the dominion of the heavens and the earth, and Allah is witness over all things. The story of the trench belongs to the entry on 85:4 and is not retold here.",
            "bn": "আয়াতটি গর্তওয়ালাদের আলোচনার ভেতরে। ৮৫:৪ আয়াতে তাদের উপর লানত। ৮৫:৫ থেকে ৮৫:৭ আয়াতে আগুন, তার কিনারায় বসে থাকা নির্যাতনকারীরা, আর মুমিনদের সঙ্গে তারা যা করছিল তা চেয়ে চেয়ে দেখা। ৮৫:৮ আয়াত জানায় তাদের আসল উদ্দেশ্য। বাক্যটা এখানেই শেষ হয় না। ৮৫:৯ আয়াত সেই আল্লাহর পরিচয় দিয়ে বাক্যটা পূর্ণ করে: আল্লাযী লাহূ মুলকুস সামাওয়াতি ওয়াল আরদ, আসমান ও জমিনের রাজত্ব যাঁর, আর আল্লাহ সব কিছুর সাক্ষী। গর্তের কাহিনি ৮৫:৪ আয়াতের আলোচনায় আছে, এখানে তা আবার বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Disliked, Faulted, Denounced",
          "bn": "অপছন্দ, নিন্দা, অভিযোগ"
        },
        "p": [
          {
            "en": "What does naqamu mean? Al-Baghawi gathers four glosses, each a little different. From Ibn 'Abbas: ma karihu minhum, they disliked nothing in them. From Muqatil: ma 'abu minhum, they found nothing in them to reproach. Then, under the words it was said: ma 'alimu fihim 'ayban, they knew of no defect in them. Last, from az-Zajjaj: ma ankaru 'alayhim dhanban illa imanahum bi-llah, they denounced no sin of theirs except their faith in Allah. The glosses move from a feeling, to a reproach, to knowledge, to an accusation.",
            "bn": "নাকামূ শব্দের অর্থ কী? বাগাভী চারটি ব্যাখ্যা জড়ো করেছেন, প্রতিটি একটু আলাদা। ইবন আব্বাস (রাঃ) থেকে: মা কারিহূ মিনহুম, তাদের কোনো কিছুই তারা অপছন্দ করেনি। মুকাতিল থেকে: মা আবূ মিনহুম, তাদের মধ্যে নিন্দা করার মতো কিছু পায়নি। তারপর 'বলা হয়েছে' বলে আরেকটি: মা আলিমূ ফীহিম আইবান, তাদের মধ্যে কোনো খুঁত তারা জানত না। শেষে যাজ্জাজ থেকে: মা আনকারূ আলাইহিম যাম্বান ইল্লা ঈমানাহুম বিল্লাহ, আল্লাহর উপর ঈমান ছাড়া তাদের আর কোনো গুনাহকে তারা দোষ বলে ধরেনি। ব্যাখ্যাগুলো এগোয় মনের অপছন্দ থেকে নিন্দায়, নিন্দা থেকে জানায়, জানা থেকে অভিযোগে।"
          },
          {
            "en": "Ibn Kathir's paraphrase stands close to az-Zajjaj's: they had no sin in their eyes except their faith in Allah. At-Tabari spells it out at more length. These disbelievers, who tried the believing men and women with fire, found nothing in them to hold against them, and did what they did to them for no cause, except that they believed in Allah. The Muyassar frames it as punishment without grounds: they did not seize them with this severe punishment for anything except that they were believers in Allah.",
            "bn": "ইবন কাসীরের ব্যাখ্যা যাজ্জাজের কাছাকাছি: তাদের চোখে মুমিনদের একটাই গুনাহ ছিল, আল্লাহর উপর ঈমান। তাবারী কথাটা আরেকটু খুলে বলেন। যে কাফিররা মুমিন নারী-পুরুষকে আগুনে ফেলে পরীক্ষায় ফেলেছিল, তারা মুমিনদের মধ্যে ধরার মতো কিছুই পায়নি। যা করেছে, কোনো কারণ ছাড়াই করেছে, শুধু এ জন্য যে তাঁরা আল্লাহর উপর ঈমান এনেছিলেন। মুয়াসসার একে দেখে বিনা অপরাধের শাস্তি হিসেবে: এমন কঠিন শাস্তি তারা তাঁদের দিয়েছিল আর কোনো কারণে নয়, শুধু তাঁরা আল্লাহর উপর ঈমানদার ছিলেন বলে।"
          },
          {
            "en": "Read together, the commentators agree on the shape even where their words differ. A grievance is named only to be emptied. Each gloss uses a word that in ordinary life would point to a real wrong: dislike, reproach, defect, sin. Each is then answered by the same exception. Nothing in the texts consulted here gives the persecutors any other reason, and none of the commentators suggests one. The verse leaves faith standing alone as the charge, and the rest of the sentence turns to the One in whom it was placed.",
            "bn": "একসঙ্গে পড়লে দেখা যায়, শব্দ আলাদা হলেও তাফসীরকারদের কথার কাঠামো এক। অভিযোগের কথা তোলা হয় কেবল তাকে ফাঁপা প্রমাণ করতে। প্রতিটি ব্যাখ্যায় এমন একটা শব্দ আছে যা সাধারণ জীবনে সত্যিকারের অন্যায় বোঝায়: অপছন্দ, নিন্দা, খুঁত, গুনাহ। আর প্রতিটির জবাব একই ব্যতিক্রম। এখানে দেখা কোনো তাফসীরে নির্যাতনকারীদের অন্য কোনো কারণ নেই, কোনো তাফসীরকার তেমন কিছু অনুমানও করেননি। আয়াত ঈমানকেই একমাত্র অভিযোগ হিসেবে দাঁড় করিয়ে রাখে। বাক্যের বাকিটা ফেরে তাঁর দিকে, যাঁর উপর সেই ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Kasra From Abu Haywa",
          "bn": "আবু হাইওয়ার যের"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with a reading. Abu Haywa read naqimu, with a kasra on the qaf, where the common reading has naqamu, with a fatha. Al-Qurtubi's judgement is short: the eloquent form is the fatha. He adds that the word was already discussed in Bara'a, the surah also called at-Tawba, and leaves the fuller treatment there. This article goes no further than he does here. It records the variant, his preference and his pointer back to Bara'a, and draws nothing from the difference.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন এক কিরাআত দিয়ে। প্রচলিত পাঠ নাকামূ, কাফে যবর দিয়ে। আবু হাইওয়া পড়েছেন নাকিমূ, কাফে যের দিয়ে। কুরতুবীর রায় ছোট: বিশুদ্ধ ও প্রাঞ্জল রূপ হলো যবর। তিনি আরও জানান, শব্দটি নিয়ে কথা আগেই হয়েছে সূরা বারাআয়, যার আরেক নাম সূরা তাওবা। বিস্তারিত আলোচনা তিনি সেখানেই রেখে দেন। এ লেখা এখানে তাঁর চেয়ে এক পা-ও বেশি এগোয় না। ভিন্ন পাঠ, তাঁর পছন্দ আর সূরা বারাআর দিকে তাঁর ইঙ্গিত, এটুকুই উল্লেখ করা হলো। পার্থক্য থেকে কোনো সিদ্ধান্ত টানা হলো না।"
          },
          {
            "en": "Al-Qurtubi also names the parties. In his gloss the ones who resented are the king and his companions, and the ones resented are those the king burned. That ties the verse to the story of the boy and the king, which the commentators treat at 85:4. At-Tabari names them by their deed rather than by a person: the disbelievers who tried the believers with fire. Ma'arif al-Qur'an, speaking of the passage as a whole, says it curses the infidels who burned the Muslims on account of their faith.",
            "bn": "কুরতুবী দুই পক্ষের পরিচয়ও দেন। তাঁর ব্যাখ্যায় যারা আপত্তি তুলেছিল তারা রাজা ও তার সঙ্গীরা, আর যাদের বিরুদ্ধে আপত্তি, তাঁরা সেই লোকেরা যাঁদের রাজা আগুনে পুড়িয়েছিল। এতে আয়াতটি বালক ও রাজার কাহিনির সঙ্গে জুড়ে যায়, যা তাফসীরকারেরা ৮৫:৪ আয়াতে আলোচনা করেন। তাবারী কোনো ব্যক্তির নাম না নিয়ে তাদের চেনান কাজ দিয়ে: যে কাফিররা আগুন দিয়ে মুমিনদের পরীক্ষায় ফেলেছিল। মাআরিফুল কুরআন পুরো অংশটির কথা বলতে গিয়ে জানায়, এখানে লানত সেই কাফিরদের উপর যারা মুসলিমদের শুধু তাঁদের ঈমানের কারণে পুড়িয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge That Was Praise",
          "bn": "যে অভিযোগ আসলে প্রশংসা"
        },
        "p": [
          {
            "en": "The exception uses a verb, an yu'minu, that they believe, in the imperfect, where a reader might expect a noun. At-Tabari explains why. The meaning, he says, is illa imanahum bi-llah, except their faith in Allah, and the verb sits well in its place because faith was for them a sifa, a standing attribute. On his reading the grievance was not one act of believing on one day but what they were. Al-Qurtubi glosses the verb more plainly: illa an yusaddiqu, except that they affirmed the truth.",
            "bn": "ব্যতিক্রমের অংশে আছে একটি ক্রিয়া, আঁই ইউ'মিনূ, যে তারা ঈমান আনে। ক্রিয়াটি অসমাপ্ত কালের, যেখানে পাঠক হয়তো একটি বিশেষ্য আশা করতেন। তাবারী এর কারণ বলেন। তাঁর মতে অর্থ হলো ইল্লা ঈমানাহুম বিল্লাহ, আল্লাহর উপর তাঁদের ঈমান ছাড়া। ক্রিয়াটি এখানে মানানসই, কারণ ঈমান ছিল তাঁদের সিফাত, স্থায়ী গুণ। তাঁর পাঠে অভিযোগটা কোনো এক দিনের এক বারের ঈমান আনা নিয়ে নয়, তাঁরা যা ছিলেন তা নিয়ে। কুরতুবী ক্রিয়াটির সাদামাটা ব্যাখ্যা দেন: ইল্লা আঁই ইউসাদ্দিকূ, শুধু এটুকু যে তাঁরা সত্যকে সত্য বলে মেনেছিলেন।"
          },
          {
            "en": "As-Sa'di reads the passage as a picture of tyranny. Of the persecutors in 85:5 to 85:7 he says this is among the greatest arrogance and hardness of heart there can be. They joined disbelief in Allah's signs and stubborn opposition to them with war on the people who held to them, tormented them with a punishment at which hearts split, and were present when they were thrown in. Then, in the same sentence, he turns to this verse and to the one thing the persecutors held against them.",
            "bn": "সা'দী পুরো অংশটিকে দেখেন জুলুমের এক ছবি হিসেবে। ৮৫:৫ থেকে ৮৫:৭ আয়াতের নির্যাতনকারীদের সম্পর্কে তিনি বলেন, অহংকার আর হৃদয়ের কাঠিন্যের এর চেয়ে বড় নমুনা খুব কমই হয়। তারা আল্লাহর আয়াত অস্বীকার করেছে, জেদ ধরে তার বিরোধিতা করেছে। যাঁরা সেই আয়াত আঁকড়ে ধরেছিলেন, তাঁদের বিরুদ্ধে লড়েছে। এমন শাস্তি দিয়েছে যাতে হৃদয় ফেটে যায়। আর তাঁদের আগুনে ফেলার সময় নিজেরা উপস্থিত থেকেছে। তারপর একই বাক্যে তিনি এ আয়াতে আসেন, নির্যাতনকারীদের সেই একমাত্র অভিযোগের কথায়।"
          },
          {
            "en": "In as-Sa'di's words, they resented in the believers nothing but a trait for which they are praised, and in which their happiness lies: that they believed in Allah, the Mighty, the Praiseworthy. The point is quiet but sharp. The one thing counted against them is the very thing they are praised for, and the very thing on which their happiness rests. Read honestly, the persecutors' charge sheet is a tribute, and the verse lets it stand that way, without a word of defence for the accused.",
            "bn": "সা'দীর ভাষায়, তারা মুমিনদের মধ্যে এমন একটি গুণ ছাড়া আর কিছুতে আপত্তি তোলেনি, যে গুণের জন্য তাঁরা প্রশংসা পান এবং যার মধ্যেই তাঁদের সৌভাগ্য: তাঁরা মহাপরাক্রান্ত, প্রশংসিত আল্লাহর উপর ঈমান এনেছিলেন। কথাটা শান্ত, কিন্তু ধারালো। যে জিনিসটি তাঁদের বিরুদ্ধে গোনা হলো, ঠিক সেটার জন্যই তাঁরা প্রশংসিত, সেটার উপরই তাঁদের সৌভাগ্য দাঁড়িয়ে। নির্যাতনকারীদের অভিযোগনামা সৎভাবে পড়লে তা আসলে প্রশংসাপত্র। আয়াতটিও তাকে সেভাবেই রেখে দেয়, অভিযুক্তদের পক্ষে আলাদা কোনো সাফাই না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty and Praised, Five Ways",
          "bn": "পরাক্রান্ত ও প্রশংসিত: পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The verse closes on two names, al-'Aziz and al-Hamid, and each commentator glosses them in his own way. At-Tabari reads al-'Aziz as the One severe in His retribution on whomever He takes retribution from, and al-Hamid as the One praised for His goodness to His creation. Al-Qurtubi has al-'Aziz as al-ghalib al-mani', the overpowering and unassailable, and al-Hamid as the One praised in every state. The two glosses of al-'Aziz differ in emphasis: one looks to retribution, the other to power that cannot be breached.",
            "bn": "আয়াত শেষ হয় দুটি নামে, আল-আযীয ও আল-হামীদ। প্রত্যেক তাফসীরকার নিজের মতো করে এর ব্যাখ্যা দেন। তাবারীর কাছে আল-আযীয তিনি, যিনি যার থেকে প্রতিশোধ নেন তার উপর কঠোর। আর আল-হামীদ তিনি, সৃষ্টির প্রতি অনুগ্রহের জন্য যাঁর প্রশংসা করা হয়। কুরতুবীর কাছে আল-আযীয মানে আল-গালিব আল-মানী', সবার উপর বিজয়ী, যাঁর নাগাল কেউ পায় না। আর আল-হামীদ তিনি, সব অবস্থায় যিনি প্রশংসিত। আল-আযীযের এই দুই ব্যাখ্যার ঝোঁক আলাদা: একটির চোখ প্রতিশোধে, অন্যটির চোখ এমন শক্তিতে যা কেউ ভাঙতে পারে না।"
          },
          {
            "en": "Ibn Kathir gives al-'Aziz a sense that fits the scene: the One who lets no one be wronged who takes refuge in His unassailable side. He calls al-Hamid the One praised in all His acts, words, law and decree. As-Sa'di takes al-'Aziz as the One whose might has overpowered all things, and al-Hamid as praised in His words, attributes and acts. The Muyassar is closest to al-Qurtubi: the Mighty who is not overcome, praised in His words, acts and attributes. That makes five readings of the same two names.",
            "bn": "ইবন কাসীর আল-আযীযের এমন এক অর্থ দেন যা দৃশ্যটির সঙ্গে মেলে: যে তাঁর দুর্ভেদ্য আশ্রয়ে আশ্রয় নেয়, তাঁর কাছে তার উপর জুলুম হতে দেওয়া হয় না। আল-হামীদকে তিনি বলেন সেই সত্তা, যিনি তাঁর সব কাজ, কথা, বিধান ও তাকদীরে প্রশংসিত। সা'দীর কাছে আল-আযীয তিনি, যাঁর ইজ্জত ও শক্তি সব কিছুকে বশ করেছে। আর আল-হামীদ তাঁর কথা, গুণ ও কাজে প্রশংসিত। মুয়াসসার কুরতুবীর সবচেয়ে কাছে: এমন পরাক্রান্ত যাঁকে হারানো যায় না, কথা, কাজ ও গুণে প্রশংসিত। একই দুটি নামের এভাবে পাঁচটি ব্যাখ্যা পাওয়া গেল।"
          },
          {
            "en": "The glosses overlap more than they clash, and none is set against another here. Al-'Aziz is read as severity in retribution, as power that cannot be breached, as protection for the one who seeks refuge, and as might over all things. Al-Hamid is praise for goodness to creation, praise in every state, and praise in acts, words, law and decree. Placed straight after a scene of believers burned at a trench, the two names describe the One the believers trusted, and the One their persecutors could not reach.",
            "bn": "ব্যাখ্যাগুলো একে অন্যের বিরোধী নয়, বরং অনেকটাই একে অন্যের সঙ্গে মিশে যায়। এখানে কোনো একটিকে অন্যটির উপর প্রাধান্য দেওয়া হচ্ছে না। আল-আযীয পড়া হয়েছে প্রতিশোধে কঠোরতা হিসেবে, দুর্ভেদ্য শক্তি হিসেবে, আশ্রয়প্রার্থীর রক্ষাকবচ হিসেবে, আর সব কিছুর উপর ক্ষমতা হিসেবে। আল-হামীদ মানে সৃষ্টির প্রতি অনুগ্রহের জন্য প্রশংসা, সব অবস্থায় প্রশংসা, আর কাজ, কথা, বিধান ও তাকদীরে প্রশংসা। গর্তের পাশে মুমিনদের পুড়িয়ে মারার দৃশ্যের ঠিক পরেই নাম দুটি আসে। মুমিনরা যাঁর উপর ভরসা করেছিলেন, নাম দুটি তাঁর পরিচয়। নির্যাতনকারীরা তাঁর নাগাল কোনোদিন পায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Reason Stays Hidden",
          "bn": "কারণ যখন আড়ালে থাকে"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a sentence that meets the hardest question in the passage directly. Even though Allah decreed for these servants of His what befell them at the hands of those who disbelieved in Him, He is al-'Aziz al-Hamid, even if the reason for that is hidden from many people. He does not say what the reason is, and this article does not try to supply one on his behalf. What he affirms is that the two names stay true when the decree is hard and its purpose unseen.",
            "bn": "ইবন কাসীর এমন একটি বাক্য যোগ করেন যা এ অংশের সবচেয়ে কঠিন প্রশ্নের মুখোমুখি দাঁড়ায়। আল্লাহ তাঁর এই বান্দাদের জন্য তাকদীরে রেখেছিলেন যে তাঁর অবিশ্বাসীদের হাতে তাঁদের উপর এমন বিপদ নেমে আসবে। তবুও তিনি আল-আযীয, আল-হামীদ, যদিও এর কারণ অনেক মানুষের কাছে গোপন থাকে। কারণটা কী, ইবন কাসীর তা বলেন না। এ লেখাও তাঁর হয়ে কোনো কারণ বানিয়ে দেবে না। তিনি শুধু এটুকু নিশ্চিত করেন: তাকদীর কঠিন হলেও, তার উদ্দেশ্য চোখে না পড়লেও, নাম দুটি সত্যই থাকে।"
          },
          {
            "en": "The next verse, 85:9, carries the sentence on. Ibn Kathir explains it: among His attributes is that He owns the heavens and the earth, what is in them and what is between them, and nothing in them is hidden from Him. The Muyassar says the same in brief: He is witness over everything, and nothing is hidden from Him. One detail sits in the wording itself, though none of the commentators consulted points it out. In 85:7 the persecutors are shuhud, witnesses of what they did; in 85:9 Allah is shahid over all things.",
            "bn": "পরের আয়াত, ৮৫:৯, বাক্যটাকে সামনে নিয়ে যায়। ইবন কাসীর এর ব্যাখ্যায় বলেন, তাঁর গুণের মধ্যে আছে এই যে আসমান, জমিন, এদের ভেতরে ও মাঝে যা কিছু আছে, সবই তাঁর মালিকানায়, আর এর কোনো কিছুই তাঁর কাছে লুকানো নয়। মুয়াসসার ছোট করে একই কথা বলে: তিনি সব কিছুর সাক্ষী, কিছুই তাঁর কাছে গোপন থাকে না। শব্দচয়নে একটা জিনিস চোখে পড়ে, যদিও এখানে দেখা কোনো তাফসীরকার তা উল্লেখ করেননি। ৮৫:৭ আয়াতে নির্যাতনকারীরা শুহূদ, নিজেদের কাজের দর্শক। আর ৮৫:৯ আয়াতে আল্লাহ সব কিছুর উপর শাহীদ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the King Feared",
          "bn": "রাজা যা ভয় করত"
        },
        "p": [
          {
            "en": "On this passage Ibn Kathir brings the long narration from Suhayb of the king, the magician, the monk and the boy, recorded by Ahmad, and notes that Muslim also recorded it at the end of his Sahih. It is in Sahih Muslim, number 3005. The entry on 85:4 summarises it, and it is not retold here. One moment in Muslim's wording bears on this verse. After the boy was killed, the people said, three times: amanna bi-rabbi al-ghulam, we believe in the Lord of the boy.",
            "bn": "এ অংশে ইবন কাসীর সুহাইব (রাঃ) থেকে রাজা, জাদুকর, পাদ্রি আর বালকের দীর্ঘ বর্ণনাটি আনেন, যা আহমাদ বর্ণনা করেছেন। তিনি জানান, মুসলিমও তাঁর সহীহের শেষ দিকে এটি এনেছেন। এটি সহীহ মুসলিমের ৩০০৫ নম্বর হাদীস। ৮৫:৪ আয়াতের আলোচনায় এর সারসংক্ষেপ আছে, এখানে আবার বলা হচ্ছে না। তবে মুসলিমের ভাষ্যের একটি মুহূর্ত এ আয়াতের সঙ্গে সরাসরি যুক্ত। বালক নিহত হওয়ার পর লোকেরা তিনবার বলে উঠল: আমান্না বিরাব্বিল গুলাম, আমরা বালকের রবের উপর ঈমান আনলাম।"
          },
          {
            "en": "Then, in Muslim's wording, the king was told: have you seen what you were guarding against? By Allah, what you feared has come down on you: the people have believed. The ditches followed. The narration does not quote 85:8, but in it the thing the king feared, and the thing he punished, is faith itself. Ibn Kathir also summarises Ibn Ishaq's Sira, which quotes 85:4 to 85:9 as revealed about a different account of a king and his army; that account is set out under 85:4.",
            "bn": "তারপর মুসলিমের ভাষ্যে রাজাকে বলা হলো: আপনি যা ঠেকাতে চাইছিলেন, দেখলেন তো? আল্লাহর কসম, আপনার সেই ভয়ই আপনার উপর নেমে এসেছে: লোকেরা ঈমান এনেছে। এরপরই গর্ত খোঁড়া হলো। বর্ণনাটি ৮৫:৮ আয়াত উদ্ধৃত করে না। তবে সেখানে রাজা যা ভয় পেয়েছিল আর যার জন্য শাস্তি দিয়েছিল, তা ঈমান নিজেই। ইবন কাসীর ইবন ইসহাকের সীরাতেরও সারকথা দেন। সেখানে ৮৫:৪ থেকে ৮৫:৯ আয়াত এক রাজা ও তার সেনাবাহিনী নিয়ে ভিন্ন এক বর্ণনা প্রসঙ্গে নাযিল হয়েছে বলে উদ্ধৃত। সেই বর্ণনা ৮৫:৪ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "These reports describe rulers and soldiers of a distant age, and the verse itself names neither them nor any people. It describes what its text describes, a condemned group who burned believers for their faith, and licenses nothing against any living person or community. It is not a key for reading any present conflict, and it gives no one a warrant to cast their own opponents as the companions of the trench. Its lesson is turned on the reader, not on anyone else.",
            "bn": "এসব বর্ণনা বহু দূরের এক যুগের শাসক আর সৈন্যদের কথা। আয়াতটি নিজে তাদের কারও নাম নেয় না, কোনো জাতিরও না। আয়াত শুধু তা-ই বর্ণনা করে যা তার ভাষায় আছে: এক অভিশপ্ত দল, যারা মুমিনদের ঈমানের কারণে পুড়িয়েছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। বর্তমানের কোনো সংঘাত বোঝার চাবিকাঠিও এটি নয়। নিজের প্রতিপক্ষকে গর্তওয়ালা বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এর শিক্ষা পাঠকের নিজের দিকে ফেরানো, অন্য কারও দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith as a Standing Mark",
          "bn": "ঈমান যখন স্থায়ী পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari's small note on grammar opens a large question. The believers at the trench were resented for a faith that was their standing attribute, not an occasional act. A reader can ask how visible faith is in their own life: whether someone who knew them well would name it as the thing that marked them. As-Sa'di's line gives the measure from the other side. The trait that drew the resentment was also the trait in which the believers' happiness lay, and it was never something to hide.",
            "bn": "ব্যাকরণ নিয়ে তাবারীর ছোট্ট মন্তব্যটি বড় একটা প্রশ্ন সামনে আনে। গর্তের পাশের মুমিনদের বিরুদ্ধে আপত্তি ছিল এমন ঈমান নিয়ে, যা তাঁদের স্থায়ী গুণ, মাঝে মাঝে করা কোনো কাজ নয়। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, তাঁর জীবনে ঈমান কতটা চোখে পড়ে। যে তাঁকে ভালো করে চেনে, সে কি ঈমানকেই তাঁর আসল পরিচয় বলবে? সা'দীর কথা উল্টো দিক থেকে মাপকাঠিটা দেয়। যে গুণ আপত্তি টেনে এনেছিল, সেই গুণেই ছিল মুমিনদের সৌভাগ্য। লুকিয়ে রাখার জিনিস সেটা কখনো ছিল না।"
          },
          {
            "en": "Ibn Kathir's sentence offers a second lesson, for times when what Allah has decreed is hard and its reason cannot be seen. The verse does not explain the burning. It names the One the burned believed in, the Mighty and the Praiseworthy, and the next verse adds that He owns all things and witnesses all things. Holding to those names when the reason is hidden is the posture this verse invites. It asks nothing of the reader against anyone else; what it asks for is trust.",
            "bn": "ইবন কাসীরের বাক্যটি দ্বিতীয় একটি শিক্ষা দেয়, সেই সময়ের জন্য যখন আল্লাহর ফয়সালা কঠিন আর তার কারণ চোখে পড়ে না। আয়াতটি আগুনে পোড়ানোর ব্যাখ্যা দেয় না। যাঁরা পুড়েছিলেন, তাঁরা যাঁর উপর ঈমান এনেছিলেন, আয়াত শুধু তাঁর নাম বলে: মহাপরাক্রান্ত, প্রশংসিত। পরের আয়াত যোগ করে, সব কিছুর মালিক তিনি, সব কিছুর সাক্ষীও তিনি। কারণ আড়ালে থাকলেও এই নামগুলো আঁকড়ে থাকা, এ আয়াত সেই অবস্থানের দিকেই ডাকে। অন্য কারও বিরুদ্ধে পাঠকের কাছে সে কিছু চায় না। চায় শুধু ভরসা।"
          }
        ]
      }
    ]
  },
  "85:9": {
    "sections": [
      {
        "h": {
          "en": "Picking Up in Mid-Sentence",
          "bn": "আগের আয়াত থেকে চলে আসা বাক্য"
        },
        "p": [
          {
            "en": "Alladhi lahu mulku as-samawati wa-l-ard, wa-llahu 'ala kulli shay'in shahid: to whom belongs the dominion of the heavens and the earth, and Allah is Witness over everything. The verse has ten Arabic words, five in each half. The first of them, alladhi, the One who, cannot stand alone. It leans back on 85:8, where the only thing held against the believers was their faith in Allah, the Mighty, the Praiseworthy. This verse goes on to say more about the One they believed in.",
            "bn": "আল্লাযী লাহু মুলকুস সামাওয়াতি ওয়াল আরদ, ওয়াল্লাহু আলা কুল্লি শাইইন শাহীদ: আসমান ও যমীনের রাজত্ব যাঁর, আর আল্লাহ সব কিছুর সাক্ষী। আয়াতে দশটি আরবি শব্দ, দুই ভাগে পাঁচটি করে। প্রথম শব্দ আল্লাযী, মানে 'যিনি'। শব্দটা একা দাঁড়াতে পারে না, ভর দেয় ৮৫:৮ আয়াতের উপর। সেখানে মুমিনদের বিরুদ্ধে আপত্তি ছিল একটাই: তাঁরা ঈমান এনেছিলেন মহাপরাক্রান্ত, প্রশংসিত আল্লাহর উপর। যাঁর উপর সেই ঈমান, এ আয়াত তাঁর পরিচয় আরও খুলে বলে।"
          },
          {
            "en": "What happened to the believers of the trench is told in the reflection on 85:4, and the charge against them, with the two names that end it, is read under 85:8. Neither is repeated here. This verse adds two statements of its own. The first says whose the whole creation is; the second says what escapes Him in it, which is nothing. For someone who has been wronged where no one was looking, both statements matter.",
            "bn": "গর্তের পাশের মুমিনদের কথা ৮৫:৪ আয়াতের আলোচনায় আছে। তাঁদের বিরুদ্ধে অভিযোগ আর সেই আয়াতের শেষের দুটি নামের ব্যাখ্যা আছে ৮৫:৮ আয়াতের আলোচনায়। এখানে তার কোনোটিই আবার বলা হচ্ছে না। এ আয়াতের নিজের কথা দুটি। প্রথমটি বলে, গোটা সৃষ্টি কার। দ্বিতীয়টি বলে, সেই সৃষ্টির কতটুকু তাঁর অগোচরে থাকে: কিছুই না। যার উপর জুলুম হয়েছে এমন জায়গায় যেখানে কেউ দেখছিল না, তার কাছে দুটি কথাই দামি।"
          }
        ]
      },
      {
        "h": {
          "en": "Owned Alike, High and Low",
          "bn": "রাজা-প্রজা সবাই মালিকানাধীন"
        },
        "p": [
          {
            "en": "At-Tabari explains mulk as sultan, authority: His is the authority over the seven heavens and the earths and whatever is in them. Al-Qurtubi guards the same words from the other side: He has no partner and no equal. Ibn Kathir calls the clause part of the completeness of the description begun in 85:8, that He is the Owner of all the heavens and the earth, of what is in them and of what is between them. How the commentators define the word mulk itself is set out in the reflection on 57:2.",
            "bn": "তাবারী মুলক শব্দের ব্যাখ্যা দেন সুলতান, অর্থাৎ কর্তৃত্ব দিয়ে: সাতটি আসমান, সব যমীন আর এগুলোর ভেতরে যা আছে, সবার উপর কর্তৃত্ব তাঁর। কুরতুবী একই কথার অন্য দিকটা ধরেন: তাঁর কোনো শরিক নেই, কোনো সমকক্ষও নেই। ইবন কাসীরের মতে, ৮৫:৮ আয়াতে যে বর্ণনা শুরু হয়েছিল, এ অংশ তারই পূর্ণতা: সব আসমান, যমীন, এগুলোর ভেতরে আর মাঝখানে যা আছে, সব কিছুর মালিক তিনি। মুলক শব্দটির সংজ্ঞা তাফসীরকারেরা কীভাবে দেন, তা আছে ৫৭:২ আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di brings the ownership down to people. The heavens and the earth are His as creation and as servants, and He deals with them as an owner deals with what he owns. Then he puts a question about the persecutors: did they not know that all of them are owned by Allah, and that no one has authority over another without the Owner's leave? The point strips the powerful of any standing of their own. It does not excuse them, because he goes straight on to say that Allah will repay them for what they did.",
            "bn": "সা'দী এই মালিকানাকে মানুষের জীবনে নামিয়ে আনেন। আসমান ও যমীন আল্লাহর, সৃষ্টি হিসেবেও, বান্দা হিসেবেও। মালিক নিজের জিনিস যেভাবে চালায়, তিনি তাদের সেভাবেই চালান। তারপর নির্যাতনকারীদের নিয়ে তাঁর প্রশ্ন: তারা কি জানত না যে তারা সবাই আল্লাহর মালিকানায়, আর মালিকের অনুমতি ছাড়া কারও উপর কারও কোনো কর্তৃত্ব নেই? ক্ষমতাবানের নিজের বলে কিছু থাকে না এ কথায়। তবে তাদের দায়ও এতে মাফ হয় না। কারণ তিনি সঙ্গে সঙ্গেই বলেন, আল্লাহ তাদের কাজের প্রতিফল দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Dominion Is Named Third",
          "bn": "রাজত্বের কথা কেন তৃতীয়তে"
        },
        "p": [
          {
            "en": "Ar-Razi reads 85:8 and 85:9 as one list of the attributes for which God deserves to be believed in and worshipped, and he looks at their order. Al-'Aziz, the Able who is not overcome, points to complete power. Al-Hamid, the Praiseworthy, points to complete knowledge, because one who does not know how things will end cannot do deeds that are truly praiseworthy. The third, to whom belongs the dominion, points to complete sovereignty: He owns the heavens and the earth and maintains them, and had He willed He could have brought both to an end.",
            "bn": "রাযী ৮৫:৮ ও ৮৫:৯ আয়াতকে একটাই তালিকা হিসেবে পড়েন। এগুলো সেই সব গুণ, যার কারণে ঈমান আর ইবাদত আল্লাহর প্রাপ্য। এরপর তিনি নজর দেন গুণগুলোর ক্রমে। আল-আযীয এমন ক্ষমতাবান, যাঁকে কেউ হারাতে পারে না। এতে পূর্ণ ক্ষমতার ইশারা। আল-হামীদ, প্রশংসিত। এতে পূর্ণ জ্ঞানের ইশারা, কারণ কাজের পরিণাম যার জানা নেই, সত্যিকার প্রশংসার কাজ সে করতে পারে না। তৃতীয়টি, আসমান ও যমীনের রাজত্ব যাঁর। এতে পূর্ণ রাজত্বের ইশারা: তিনি এ দুটির মালিক ও রক্ষক, চাইলে দুটিকেই শেষ করে দিতে পারতেন।"
          },
          {
            "en": "Dominion comes last, he says, because complete sovereignty is reached only where power and knowledge are already complete. Human rule shows the gap. A ruler may have the strength to act and not know what was done in his name, or may know it and be unable to stop it. From the full list ar-Razi draws his conclusion as a question: if He who is described like this deserves faith, and no other deserves it at all, how could those people have judged such faith to be a sin?",
            "bn": "রাজত্বের কথা শেষে এসেছে কেন? রাযীর উত্তর: ক্ষমতা আর জ্ঞান আগে পূর্ণ না হলে রাজত্ব পূর্ণ হয় না। মানুষের শাসনে এই ফাঁকটা চোখে পড়ে। কোনো শাসকের হয়তো শক্তি আছে, কিন্তু তাঁর নামে কী করা হলো তা তিনি জানেন না। কেউ আবার জানেন, অথচ ঠেকাতে পারেন না। পুরো তালিকা থেকে রাযী সিদ্ধান্ত টানেন প্রশ্নের ভঙ্গিতে: এমন গুণ যাঁর, ঈমান তো তাঁরই প্রাপ্য, অন্য কারও একেবারেই নয়। তাহলে ওই লোকেরা এমন ঈমানকে গুনাহ বলে রায় দিল কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Grounds for the Faith They Held",
          "bn": "সেই ঈমানের পেছনের যুক্তি"
        },
        "p": [
          {
            "en": "Other commentators also hear the clause as a reason for faith. Az-Zamakhshari says the attributes are mentioned because by them He deserves to be believed in and worshipped: since the dominion is His, everyone in the heavens and the earth owes Him worship and humility. What the persecutors resented was therefore the truth, and only someone sunk in error resents it. Al-Khazin needs a single line: to whom belongs the dominion, so it is He who deserves worship. Abu as-Su'ud adds that the clause reinforces the two names before it and points to what the believers' faith rested on.",
            "bn": "অন্য তাফসীরকারেরাও এ অংশে ঈমানের কারণ খুঁজে পান। যামাখশারী বলেন, গুণগুলোর উল্লেখ এ জন্য যে এগুলোর কারণেই ঈমান ও ইবাদত তাঁর প্রাপ্য। রাজত্ব যখন তাঁর, তখন আসমান ও যমীনের প্রত্যেকের কাছে তাঁর হক হলো ইবাদত আর বিনয়। কাজেই নির্যাতনকারীরা যা নিয়ে আপত্তি তুলেছিল, সেটাই ছিল সত্য। ভ্রান্তিতে ডুবে থাকা মানুষ ছাড়া কেউ তাতে আপত্তি করে না। খাযিন এক লাইনেই সেরে দেন: রাজত্ব যাঁর, ইবাদতের হকদার তিনিই। আবুস সউদ যোগ করেন, এ অংশ আগের দুটি নামকে আরও জোরালো করে, আর মুমিনদের ঈমান কিসের উপর দাঁড়িয়ে ছিল সেদিকে ইশারা করে।"
          },
          {
            "en": "Ibn 'Ashur says the three descriptions are attached to Allah's name to settle further that the believers' faith was something to praise, a point the reflection on 85:8 gives from as-Sa'di. His own reasons follow. They believed in a Lord whose attributes call for worship: He helps those who are His and rewards them, and He owns them. Whatever is beside Him is weak, can neither harm nor benefit, and owns nothing of them. Heard this way, he says, the verse makes the persecutors' resentment look stranger still.",
            "bn": "ইবন আশূর বলেন, আল্লাহর নামের সঙ্গে তিনটি বর্ণনা জুড়ে দেওয়ায় একটা কথা আরও পাকা হয়: মুমিনদের ঈমান প্রশংসা পাওয়ার মতো বিষয়। সা'দীর এই একই কথা আছে ৮৫:৮ আয়াতের আলোচনায়। এরপর ইবন আশূরের নিজের যুক্তি। তাঁরা এমন রবের উপর ঈমান এনেছিলেন, যাঁর গুণই ইবাদতের দাবি রাখে। তিনি আপন বান্দাদের সাহায্য করেন, পুরস্কার দেন, আর তিনিই তাঁদের মালিক। তিনি ছাড়া আর যা কিছু, সব দুর্বল। তারা ক্ষতিও করতে পারে না, উপকারও না, মুমিনদের কোনো কিছুর মালিকও নয়। তাঁর মতে, এভাবে শুনলে নির্যাতনকারীদের আপত্তিটা আরও অবাক করা ঠেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, Hearing, Seeing, Testifying",
          "bn": "জানা, শোনা, দেখা, সাক্ষ্য দেওয়া"
        },
        "p": [
          {
            "en": "The verse ends on the Name shahid, and each commentator opens it a little differently. At-Tabari keeps the sense of a witness to deeds: Allah is witness to what the people of the trench did to the believers, to their other deeds, and to the deeds of all His creation. Al-Baghawi's brief note ties everything here to their deeds. Al-Qurtubi says it means knowing: He knows the works of His creation, and nothing hidden is hidden from Him. Ibn Kathir says nothing in all the heavens and the earth is absent from Him.",
            "bn": "আয়াত শেষ হয় শাহীদ নামে, আর প্রত্যেক তাফসীরকার নামটি খোলেন একটু আলাদাভাবে। তাবারী ধরেন কাজের সাক্ষী অর্থটা: গর্তওয়ালারা মুমিনদের সঙ্গে যা করেছে আল্লাহ তার সাক্ষী, তাদের অন্য সব কাজের সাক্ষী, গোটা সৃষ্টির সব কাজেরও সাক্ষী। বাগাভীর ছোট্ট মন্তব্যে এখানকার 'সব কিছু' মানে তাদের কাজকর্ম। কুরতুবীর কাছে এর অর্থ যিনি জানেন: সৃষ্টির সব আমল তিনি জানেন, গোপন কিছুই তাঁর কাছে গোপন নয়। ইবন কাসীর বলেন, সব আসমান ও যমীনের কোনো কিছুই তাঁর আড়ালে থাকে না।"
          },
          {
            "en": "As-Sa'di unfolds the Name in three words: 'ilman wa sam'an wa basaran, in knowledge, in hearing and in sight. So the glosses give a witness to deeds, a knower, a hearer and a seer. They add to one another, and none of these writers sets his word against another's. The same closing words, witness over everything, also end 58:6, and the reflection there gathers what is said of them in that place, including that He forgets nothing.",
            "bn": "সা'দী নামটি মেলে ধরেন তিনটি শব্দে: ইলমান ওয়া সাম'আন ওয়া বাসারান, অর্থাৎ জ্ঞানে, শোনায় আর দেখায়। সব মিলিয়ে পাওয়া গেল কাজের সাক্ষী, যিনি জানেন, যিনি শোনেন, যিনি দেখেন। একটি অর্থ আরেকটির সঙ্গে যোগ হয়। এঁদের কেউ নিজের শব্দকে অন্যের শব্দের বিরুদ্ধে দাঁড় করান না। 'সব কিছুর সাক্ষী', এই একই কথায় শেষ হয় ৫৮:৬ আয়াতও। সেখানে তাফসীরকারেরা কী বলেছেন, তা সেই আয়াতের আলোচনায় আছে। তার মধ্যে এ কথাও আছে যে তিনি কিছুই ভোলেন না।"
          },
          {
            "en": "The surah has already sworn by a witness and what is witnessed, in 85:3. Among many opinions on that oath, one says the witness is Allah Himself. At-Tabari, al-Baghawi, al-Qurtubi and Ibn Kathir all report it from Ibn 'Abbas. Al-Baghawi, al-Qurtubi and Ibn Kathir report it from Sa'id ibn Jubayr too, with the words of 4:79, Allah suffices as Witness; al-Qurtubi adds 6:19. It remains one view. Ibn Kathir also passes on that most hold the witness there to be Friday, and the witnessed the day of 'Arafah.",
            "bn": "এই সূরা এর আগেই ৮৫:৩ আয়াতে সাক্ষী আর যার সাক্ষ্য দেওয়া হয় তার শপথ করেছে। সেই শপথ নিয়ে অনেক মত আছে। একটি মতে, সাক্ষী আল্লাহ নিজেই। তাবারী, বাগাভী, কুরতুবী ও ইবন কাসীর চারজনই মতটি ইবন আব্বাস (রাঃ) থেকে আনেন। বাগাভী, কুরতুবী ও ইবন কাসীর এটি সাঈদ ইবন জুবাইর থেকেও আনেন, সঙ্গে ৪:৭৯ আয়াতের কথা: সাক্ষী হিসেবে আল্লাহই যথেষ্ট। কুরতুবী যোগ করেন ৬:১৯। তবে এটি একটি মত মাত্র। ইবন কাসীরের তাফসীরে এ কথাও আছে যে অধিকাংশের মতে সেখানে সাক্ষী হলো জুমার দিন, আর যার সাক্ষ্য দেওয়া হয় তা আরাফার দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Warning Alone, or Promise Too",
          "bn": "শুধু হুঁশিয়ারি, নাকি প্রতিশ্রুতিও"
        },
        "p": [
          {
            "en": "What is the last clause doing here? Az-Zamakhshari answers in a few words: it is a threat to them, meaning that He knew what they did and will repay them for it. Abu Hayyan and an-Nasafi say the same. On this reading the clause faces one side only, the side of those who did the harm. At-Tabari uses neither word, threat or promise. He speaks of what the people of the trench did and of the deeds of all creation, and ends by saying that Allah will give them their recompense.",
            "bn": "শেষ বাক্যটি এখানে কী কাজ করছে? যামাখশারীর উত্তর অল্প কথায়: এটি তাদের জন্য হুঁশিয়ারি। মানে, তারা যা করেছে তিনি তা জানেন, আর তার প্রতিফল তিনি দেবেন। আবু হাইয়ান ও নাসাফীও একই কথা বলেন। এভাবে পড়লে বাক্যটির মুখ এক দিকেই, যারা ক্ষতি করেছে তাদের দিকে। তাবারী হুঁশিয়ারি বা প্রতিশ্রুতি, কোনো শব্দই আনেন না। তিনি বলেন গর্তওয়ালাদের কাজের কথা, গোটা সৃষ্টির কাজের কথাও, আর শেষ করেন এই বলে যে আল্লাহ তাদের প্রতিফল দেবেন।"
          },
          {
            "en": "Others hear two things at once. Ar-Razi calls it a great promise to those who obey and a severe threat to those who do wrong, and al-Khazin pairs promise and threat in the same way. Abu as-Su'ud gives the reasoning: His knowledge covers all things, the deeds of both parties among them, so it calls for each to be paid in full. Al-Alusi repeats that argument and adds a remark on wording. The clause closes the passage and should be able to stand by itself, so it uses the name Allah where a pronoun would have served.",
            "bn": "অন্যরা একসঙ্গে দুটি কথা শোনেন। রাযীর ভাষায় এটি অনুগতদের জন্য বিরাট প্রতিশ্রুতি, আর অপরাধীদের জন্য কঠিন হুঁশিয়ারি। খাযিনও একইভাবে প্রতিশ্রুতি আর হুঁশিয়ারি পাশাপাশি রাখেন। যুক্তিটা দেন আবুস সউদ: আল্লাহর জ্ঞান সব কিছু ঘিরে আছে, দুই পক্ষের কাজও তার মধ্যে। তাই সেই জ্ঞানের দাবি, দুই পক্ষই পুরো পাওনা পাবে। আলূসী যুক্তিটি আবার আনেন, সঙ্গে শব্দ নিয়ে একটি কথা যোগ করেন। বাক্যটি প্রসঙ্গের সমাপ্তি, তার নিজের পায়ে দাঁড়ানো চাই। তাই সর্বনামের বদলে এখানে এসেছে আল্লাহর নাম।"
          },
          {
            "en": "Ibn 'Ashur also takes it as a closing sentence with both sides in it, a threat for those who made the trench and a promise for those who were tormented for Allah's sake. He then carries it to the first Muslims: a threat for others like those persecutors, in Makkah and elsewhere, who set out to harm the believers, and a promise for the Muslims who were tormented, such as Bilal, 'Ammar, Suhayb and Sumayya. The two readings differ over how far the clause reaches. Neither doubts that everything was seen.",
            "bn": "ইবন আশূরও একে সমাপ্তি বাক্য ধরেন, যার ভেতরে দুই দিকই আছে: গর্ত যারা বানিয়েছিল তাদের জন্য হুঁশিয়ারি, আর আল্লাহর পথে যাঁরা নির্যাতিত হয়েছিলেন তাঁদের জন্য প্রতিশ্রুতি। এরপর তিনি কথাটা নিয়ে যান প্রথম যুগের মুসলিমদের কাছে। মক্কায় ও অন্যখানে ওই নির্যাতনকারীদের মতো যারা মুমিনদের কষ্ট দিতে নেমেছিল, তাদের জন্য হুঁশিয়ারি। আর নির্যাতিত মুসলিমদের জন্য প্রতিশ্রুতি, যেমন বিলাল, আম্মার, সুহাইব ও সুমাইয়া। দুই পাঠের তফাত শুধু বাক্যটি কত দূর পৌঁছায় তা নিয়ে। সবই যে দেখা হয়েছে, তাতে কারও সন্দেহ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Given Time, Never Overlooked",
          "bn": "সময় দেওয়া মানে ভুলে যাওয়া নয়"
        },
        "p": [
          {
            "en": "If He sees, why was it not stopped? Ar-Razi's comment on the two verses speaks to that. The name al-'Aziz, he says, points out that had Allah willed, He would have held those tyrants back. The name al-Hamid points out that what counts with Him in deeds is how they end. So though He gave time, He did not neglect. The believers' reward will reach them, and so will the punishment of those who hurt them. That, ar-Razi says, is why the passage then says Allah is Witness over everything.",
            "bn": "তিনি যদি দেখেনই, তাহলে থামালেন না কেন? দুই আয়াত নিয়ে রাযীর কথায় এর জবাব মেলে। তাঁর মতে আল-আযীয নামে ইশারা আছে, আল্লাহ চাইলে ওই জালিমদের ঠেকিয়ে দিতেন। আর আল-হামীদ নামে ইশারা আছে, আল্লাহর কাছে কাজের বিচার হয় তার পরিণাম দিয়ে। তাই তিনি সময় দিয়েছেন ঠিকই, কিন্তু অবহেলা করেননি। মুমিনদের পুরস্কার তাঁদের কাছে পৌঁছাবে, আর যারা তাঁদের কষ্ট দিয়েছে তাদের শাস্তিও তাদের কাছে পৌঁছাবে। রাযী বলেন, এ কারণেই এরপর এসেছে: আল্লাহ সব কিছুর সাক্ষী।"
          },
          {
            "en": "As-Sa'di puts his questions about the wrongdoers. Did they not fear that the Mighty, the Able would seize them? Or was it hidden from them that Allah encompasses their deeds and will repay them? His own answer is that the wrongdoer is in ignorance, blind to the straight path. Even so, the passage does not close the door on them. The next verse, 85:10, sets its punishment on those who then did not repent, and the reflection there takes up that condition.",
            "bn": "সা'দীর প্রশ্ন জালিমদের নিয়ে। মহাপরাক্রান্ত, সর্বশক্তিমান তাদের পাকড়াও করবেন, এ ভয় কি তাদের হয়নি? নাকি তাদের জানা ছিল না যে আল্লাহ তাদের সব কাজ ঘিরে আছেন আর তার প্রতিফল দেবেন? উত্তরটা তিনি নিজেই দেন: জালিম অজ্ঞতায় ডুবে আছে, সোজা পথ তার চোখে পড়ে না। তবু তাদের জন্য দরজা এখানে বন্ধ হয় না। পরের আয়াত ৮৫:১০ শাস্তির কথা বলে তাদের জন্য, যারা এরপর তওবা করেনি। সেই শর্তের আলোচনা ওই আয়াতের লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When No One Else Saw",
          "bn": "যখন আর কেউ দেখেনি"
        },
        "p": [
          {
            "en": "Much harm is done where there is no one to see it, and the person harmed may carry a second hurt: no one can confirm what happened. This verse gives them a Witness who knew it as it happened, and to whom the doer also belongs. It does not call the hurt small, does not ask them to keep silent, and does not name the day it will be settled. It says only that nothing about it is lost.",
            "bn": "অনেক জুলুম হয় এমন জায়গায়, যেখানে দেখার কেউ নেই। যার উপর হয়, সে তখন বয়ে বেড়ায় দ্বিতীয় আরেকটা কষ্ট: কী ঘটেছে, তা বলে দেওয়ার মতো কেউ নেই। এ আয়াত তাকে এমন এক সাক্ষীর কথা জানায়, যিনি ঘটার মুহূর্তেই সব জেনেছেন, আর যে জুলুম করেছে সেও যাঁর মালিকানায়। আয়াত তার কষ্টকে ছোট করে না, তাকে চুপ থাকতেও বলে না। কোন দিন ফয়সালা হবে, সে কথাও বলে না। শুধু জানিয়ে দেয়, এর কিছুই হারিয়ে যায়নি।"
          },
          {
            "en": "The same words turn towards anyone doing wrong. A closed door, a deleted message or a frightened victim keeps nothing from Him. It is best to ask that of oneself first. None of the commentaries read here attaches a hadith to the words of this verse. A general one, not tied to it, fits the thought. Al-Bukhari (2291) records from Abu Hurayrah (RA) that a borrower, asked for witnesses, answered that Allah is enough as a witness, and later went to great trouble to return the money. The reflection on 2:282 tells the story.",
            "bn": "একই কথার মুখ ঘোরে যে জুলুম করছে তার দিকেও। বন্ধ দরজা, মুছে ফেলা মেসেজ, ভয় পাওয়া মানুষের নীরবতা, এর কোনোটাই তাঁর কাছ থেকে কিছু আড়াল করতে পারে না। প্রশ্নটা আগে নিজেকে করাই ভালো। এখানে দেখা কোনো তাফসীর এ আয়াতের কথাগুলোর সঙ্গে হাদীস জোড়ে না। তবে একটি সাধারণ হাদীস এ ভাবনার সঙ্গে মেলে, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী (২২৯১) আবু হুরায়রা (রাঃ) থেকে এনেছেন: এক ঋণগ্রহীতার কাছে সাক্ষী চাওয়া হলে তিনি বলেন, সাক্ষী হিসেবে আল্লাহই যথেষ্ট। পরে টাকা ফেরত দিতে তিনি অনেক কষ্ট করেন। ঘটনাটি আছে ২:২৮২ আয়াতের আলোচনায়।"
          },
          {
            "en": "One limit has to be stated. The commentators speak here of a group condemned in this passage, and the verse describes what its text describes. It licenses nothing against any living person or community. It hands no one the right to give their opponents the name of the people of the trench, or to take repayment into their own hands: wherever the comments above speak of repayment, the One who repays is Allah. What is left to the reader is their own conduct, and trust in the One who saw.",
            "bn": "একটা সীমা স্পষ্ট করে বলা দরকার। তাফসীরকারেরা এখানে বলছেন এই অংশে নিন্দিত একটি দলের কথা, আর আয়াত তা-ই বর্ণনা করে যা তার ভাষায় আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নিজের প্রতিপক্ষকে গর্তওয়ালা নাম দেওয়ার অধিকার কাউকে দেয় না, প্রতিফল নিজের হাতে তুলে নেওয়ার অধিকারও না। উপরের ব্যাখ্যাগুলোতে যেখানেই প্রতিফলের কথা আছে, প্রতিফল দেন আল্লাহ। পাঠকের ভাগে থাকে নিজের আচরণ, আর যিনি দেখেছেন তাঁর উপর ভরসা।"
          }
        ]
      }
    ]
  },
  "85:10": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, Then Six",
          "bn": "আট শব্দ, তারপর ছয়"
        },
        "p": [
          {
            "en": "Inna alladhina fatanu al-mu'minina wa-l-mu'minati thumma lam yatubu fa-lahum 'adhabu jahannama wa-lahum 'adhabu al-hariq: indeed, those who put the believing men and believing women to fitnah, then did not repent, for them is the punishment of Hell, and for them is the punishment of burning. The verse is fourteen Arabic words. The first eight name a deed and a condition. The last six give the outcome in two matching halves of three words each, lahum 'adhab and lahum 'adhab, so that two punishments stand side by side.",
            "bn": "ইন্নাল্লাযীনা ফাতানুল মু'মিনীনা ওয়াল মু'মিনাতি সুম্মা লাম ইয়াতূবূ ফালাহুম 'আযাবু জাহান্নামা ওয়ালাহুম 'আযাবুল হারীক: যারা মুমিন পুরুষ ও মুমিন নারীদের ফিতনায় ফেলেছে, তারপর তওবা করেনি, তাদের জন্য আছে জাহান্নামের শাস্তি, আর তাদের জন্য আছে দগ্ধ হওয়ার শাস্তি। আয়াতটি চৌদ্দটি আরবি শব্দের। প্রথম আটটি শব্দে একটি কাজ আর একটি শর্ত। শেষ ছয়টি শব্দে পরিণাম, দুটি জোড়া অংশে, প্রতিটিতে তিনটি করে শব্দ: লাহুম 'আযাব, আবার লাহুম 'আযাব। ফলে দুটি শাস্তি পাশাপাশি দাঁড়িয়ে যায়।"
          },
          {
            "en": "The verse comes straight after the passage on the Companions of the Ditch, 85:4 to 85:9, which this entry does not retell. Those verses describe the fire, the ones who sat beside it as witnesses to what they were doing, and the single grievance they held against the believers: that they believed in Allah, the Mighty, the Praiseworthy. Verse 85:10 turns from that scene to a ruling. The sections below set out what the commentators say about its three parts: the deed, the condition, and the two punishments.",
            "bn": "আয়াতটি এসেছে আসহাবুল উখদূদ বা গর্তওয়ালাদের প্রসঙ্গের ঠিক পরে, ৮৫:৪ থেকে ৮৫:৯ আয়াতে। সেই কাহিনি এখানে আবার বলা হবে না। ওই আয়াতগুলোতে আছে আগুনের কথা, আগুনের পাশে বসে থাকা লোকদের কথা, যারা নিজেদের কাজের সাক্ষী ছিল। আর আছে মুমিনদের বিরুদ্ধে তাদের একমাত্র আপত্তির কথা: তাঁরা মহাপরাক্রমশালী, প্রশংসিত আল্লাহর উপর ঈমান এনেছিলেন। ৮৫:১০ আয়াত সেই দৃশ্য থেকে সরে এসে একটি বিধান শোনায়। নিচের অংশগুলোতে আয়াতের তিনটি ভাগ নিয়ে তাফসীরকারদের কথা তুলে ধরা হলো: কাজটি, শর্তটি, আর দুটি শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Burned, Tormented, Put to Trial",
          "bn": "পুড়িয়েছে, নির্যাতন করেছে, পরীক্ষায় ফেলেছে"
        },
        "p": [
          {
            "en": "At-Tabari explains fatanu as ibtalaw: they put the believing men and women to trial over their faith in Allah by tormenting them and burning them with fire. He adds that the people of interpretation said much the same, and gives their words with chains. From Ibn 'Abbas: they burned the believing men and believing women. From Qatadah: they burned them with fire. From ad-Dahhak and from Ibn Abza: they burned them. From Mujahid the word is different: 'adhdhabu, they tormented. At-Tabari's own wording keeps both, torment and burning, side by side.",
            "bn": "তাবারী ফাতানূর ব্যাখ্যা দেন ইবতালাও দিয়ে: আল্লাহর উপর ঈমানের কারণে তারা মুমিন পুরুষ ও নারীদের পরীক্ষায় ফেলেছে, তাঁদের নির্যাতন করে আর আগুনে পুড়িয়ে। তিনি জানান, ব্যাখ্যাকারেরা প্রায় এ কথাই বলেছেন, আর সনদসহ তাঁদের কথা তুলে দেন। ইবন আব্বাস থেকে: তারা মুমিন পুরুষ ও মুমিন নারীদের পুড়িয়েছে। কাতাদাহ থেকে: তাঁদের আগুনে পুড়িয়েছে। দাহহাক আর ইবন আবযা থেকে: তাঁদের পুড়িয়েছে। মুজাহিদ থেকে আসা শব্দটি আলাদা: 'আযযাবূ, তারা নির্যাতন করেছে। তাবারীর নিজের ব্যাখ্যায় দুটোই পাশাপাশি আছে, নির্যাতন আর পোড়ানো।"
          },
          {
            "en": "Ibn Kathir gives a single gloss, harraqu, they burned, and names those who said it: Ibn 'Abbas, Mujahid, Qatadah, ad-Dahhak and Ibn Abza. So Mujahid appears in Ibn Kathir's list for burning, while at-Tabari's chain from Mujahid reports tormenting. The two do not clash, but they are not the same word. Al-Baghawi joins them: 'adhdhabu wa-ahraqu, they tormented and burned. The Muyassar says they burned them with fire to turn them away from Allah's religion. Ma'arif al-Qur'an translates fatanu as persecuted, a broader English word that leaves the means unstated, though its commentary goes on to speak of the fire pit.",
            "bn": "ইবন কাসীর একটিই অর্থ দেন, হাররাকূ, তারা পুড়িয়েছে। কারা এ কথা বলেছেন, তাও জানান: ইবন আব্বাস, মুজাহিদ, কাতাদাহ, দাহহাক ও ইবন আবযা। অর্থাৎ ইবন কাসীরের তালিকায় মুজাহিদের নাম পোড়ানোর পক্ষে, অথচ তাবারীর সনদে মুজাহিদের কথা নির্যাতন। দুটি কথার মধ্যে বিরোধ নেই, তবে শব্দ এক নয়। বাগাভী দুটোকে একসঙ্গে বলেন: 'আযযাবূ ওয়া আহরাকূ, নির্যাতন করেছে আর পুড়িয়েছে। মুয়াসসার বলে, আল্লাহর দ্বীন থেকে ফেরাতে তারা তাঁদের আগুনে পুড়িয়েছে। মাআরিফুল কুরআন ফাতানূর ইংরেজি করেছে persecuted, অর্থাৎ নিপীড়ন করেছে। ইংরেজি শব্দটির পরিসর বড়, উপায়ের কথা তাতে নেই, যদিও তার ব্যাখ্যা পরে আগুনের গর্তের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Coin in the Furnace",
          "bn": "চুল্লিতে ফেলা দিনার"
        },
        "p": [
          {
            "en": "Al-Qurtubi also reads fatanu as they burned them with fire, and then shows where that sense sits in Arabic usage. The Arabs say fatana so-and-so the dirham or the dinar when he puts it into the furnace to see how good it is, and such a coin is called maftun. The goldsmith is called al-fattan, and so is Shaytan. Wariq fatin means burnt silver. A harra, a tract of black stone, is also called fatin, as though its stones had been burned by fire, because of their blackness.",
            "bn": "কুরতুবীও ফাতানূর অর্থ করেন, তাঁদের আগুনে পুড়িয়েছে। তারপর দেখান, আরবদের ভাষায় এই অর্থের শিকড় কোথায়। কেউ দিরহাম বা দিনার কতটা খাঁটি তা দেখতে চুল্লিতে ঢোকালে আরবরা বলে, ফাতানা ফুলানুন। এমন মুদ্রাকে বলে মাফতূন। স্বর্ণকারকে বলা হয় আল-ফাত্তান, শয়তানকেও তাই বলা হয়। ওয়ারিক ফাতীন মানে পোড়া রুপা। কালো পাথরে ঢাকা এলাকা, যাকে হাররা বলে, সেটাকেও ফাতীন বলা হয়। পাথরগুলো এত কালো যে মনে হয় আগুনে পোড়ানো।"
          },
          {
            "en": "Al-Baghawi makes the same link more briefly: one says fatantu al-shay' when one has burned the thing. As a parallel he cites 51:13, yawma hum 'ala al-nari yuftanun, where the same verb is used of people over the Fire. With al-Qurtubi's coin and furnace in mind, the verb in 85:10 holds testing and burning together: a metal is tried by fire, and in this passage people were tried over their faith by fire. The commentators keep both senses in view and do not drop either.",
            "bn": "বাগাভী একই সম্পর্ক দেখান আরও ছোট করে: কোনো জিনিস পুড়িয়ে ফেললে বলা হয় ফাতানতুশ শাই'। এর নজির হিসেবে তিনি আনেন ৫১:১৩ আয়াত, ইয়াওমা হুম 'আলান নারি ইউফতানূন। সেখানে একই ক্রিয়া এসেছে আগুনের উপর থাকা মানুষদের প্রসঙ্গে। কুরতুবীর মুদ্রা আর চুল্লির ছবি মাথায় রাখলে ৮৫:১০ আয়াতের ক্রিয়ায় পরীক্ষা আর পোড়ানো একসঙ্গে ধরা দেয়। ধাতুকে যাচাই করা হয় আগুনে। আর এই প্রসঙ্গে মানুষকে তাদের ঈমানের জন্য পরীক্ষা করা হয়েছিল আগুন দিয়েই। তাফসীরকারেরা দুটি অর্থই সামনে রাখেন, কোনোটি বাদ দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Within Its Setting",
          "bn": "প্রসঙ্গের ভেতরে পড়া"
        },
        "p": [
          {
            "en": "The verse names both al-mu'minin and al-mu'minat, believing men and believing women. Several commentators read it directly against the scene before it. Al-Qurtubi says the persecutors did not repent despite the signs and clear proofs Allah had shown the tyrant king and his people at the hands of the boy, whose story belongs to 85:4 onward. Al-Baghawi's second report ties the burning to the ditch itself. Ma'arif says the verse describes the torment of the wrongdoers who burned the Muslims in the fire pit only on account of their faith.",
            "bn": "আয়াতটি আল-মু'মিনীন ও আল-মু'মিনাত, মুমিন পুরুষ ও মুমিন নারী, দুই দলের নামই নিয়েছে। কয়েকজন তাফসীরকার আয়াতটি পড়েন ঠিক আগের দৃশ্যের সঙ্গে মিলিয়ে। কুরতুবী বলেন, জালিম রাজা আর তার লোকদের আল্লাহ সেই বালকের হাতে অনেক নিদর্শন ও স্পষ্ট প্রমাণ দেখিয়েছিলেন, তবু তারা তওবা করেনি। বালকের কাহিনি ৮৫:৪ আয়াত থেকে শুরু হওয়া অংশের বিষয়। বাগাভীর দ্বিতীয় বর্ণনা পোড়ানোর শাস্তিকে সরাসরি গর্তের সঙ্গে জোড়ে। মাআরিফুল কুরআন বলে, যারা শুধু ঈমানের কারণে মুসলিমদের আগুনের গর্তে পুড়িয়েছিল, আয়াতটি সেই জালিমদের শাস্তির বর্ণনা।"
          },
          {
            "en": "At-Tabari, as-Sa'di and the Muyassar comment on the verse without naming the ditch, and none of the texts consulted here carries the verse over to any other persecutors by name. The one wider point drawn comes from Ma'arif, and it concerns the condition rather than the deed: the clause then did not repent, it says, invites people to repent. So the verse is read in its setting, and what is opened outward is its offer of repentance. The next two sections take that condition, and the remark it drew, in turn.",
            "bn": "তাবারী, সা'দী ও মুয়াসসার এ আয়াতের ব্যাখ্যায় গর্তের নাম নেননি। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটিকে নাম ধরে অন্য কোনো নির্যাতনকারীর উপর টেনে নেয়নি। আয়াত থেকে বড় পরিসরের একটিমাত্র কথা টেনেছে মাআরিফুল কুরআন, আর সেটাও কাজ নিয়ে নয়, শর্ত নিয়ে। তার মতে 'তারপর তওবা করেনি' কথাটি মানুষকে তওবার দিকে ডাকে। তাই আয়াতটি পড়া হয় তার প্রসঙ্গের ভেতরেই। সবার জন্য খোলা থাকে কেবল তওবার ডাকটুকু। পরের দুটি অংশে সেই শর্ত, আর তা নিয়ে করা একটি মন্তব্যের কথা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then They Did Not Repent",
          "bn": "তারপর তারা তওবা করেনি"
        },
        "p": [
          {
            "en": "Thumma lam yatubu stands between the deed and the outcome. Ibn Kathir explains it as two things left undone: they did not desist from what they did, and they did not regret what they had done before. At-Tabari names what the repentance would have been from: their disbelief, and what they did to the believing men and women because of their faith in Allah. Al-Qurtubi calls it repentance from their ugly deed, which they withheld despite the signs they had been shown. Ibn Kathir's pair, stopping and regret, sets out what repentance would have asked of them.",
            "bn": "সুম্মা লাম ইয়াতূবূ কথাটির জায়গা কাজ আর পরিণামের মাঝখানে। ইবন কাসীর এর ব্যাখ্যায় দুটি না-করা কাজের কথা বলেন: যা করছিল তা থেকে তারা থামেনি, আর আগে যা করেছে তার জন্য অনুতপ্ত হয়নি। তাবারী বলে দেন কিসের থেকে তওবা করার কথা ছিল। এক, তাদের কুফর। দুই, আল্লাহর উপর ঈমান আনার কারণে মুমিন পুরুষ ও নারীদের সঙ্গে তারা যা করেছে। কুরতুবীর ভাষায় এটি তাদের জঘন্য কাজ থেকে তওবা। এত নিদর্শন দেখানোর পরও তারা সেই তওবা করেনি। ইবন কাসীরের জোড়া কথা, থামা আর অনুতাপ, দেখিয়ে দেয় তওবা তাদের কাছে কী চাইত।"
          },
          {
            "en": "As-Sa'di frames the whole verse before he quotes it: then He promised them, threatened them, and offered them repentance. His verb, 'arada, is to lay something before someone, for them to take up or refuse. In his reading the verse does not only pronounce; it proposes. Ma'arif al-Qur'an calls thumma lam yatubu a restrictive phrase attached to both punishments, so that the torment is for those who did not repent of their deed and did not make tawbah. On both readings the threat is tied to a condition, and the condition is the one part of the verse that the persecutors themselves could still change.",
            "bn": "সা'দী আয়াতটি উদ্ধৃত করার আগেই পুরোটার একটা কাঠামো দিয়ে দেন: তারপর আল্লাহ তাদের ওয়াদা দিলেন, সতর্ক করলেন, আর তাদের সামনে তওবা পেশ করলেন। তাঁর ক্রিয়াটি 'আরাদা, মানে কারও সামনে কিছু পেশ করা, যাতে সে তা নিতে বা ফিরিয়ে দিতে পারে। তাঁর পাঠে আয়াতটি শুধু রায় শোনায় না, প্রস্তাবও দেয়। মাআরিফুল কুরআন সুম্মা লাম ইয়াতূবূকে বলে সীমা টেনে দেওয়া একটি অংশ, যা দুটি শাস্তির সঙ্গেই জুড়ে আছে। অর্থাৎ শাস্তি তাদের জন্য, যারা নিজেদের কাজ থেকে তওবা করেনি। দুই পাঠেই হুমকিটা একটা শর্তে বাঁধা। আর আয়াতের এই শর্তটুকুই নির্যাতনকারীরা নিজেরা তখনো বদলাতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Hasan Sees Generosity",
          "bn": "হাসান বসরীর চোখে দানশীলতা"
        },
        "p": [
          {
            "en": "Three of the commentaries consulted here quote one sentence from al-Hasan on this condition. In Ibn Kathir's Arabic it is al-Hasan al-Basri: look at this generosity and munificence, al-karam wa-l-jud; they killed His awliya', His close friends, and He calls them to repentance and forgiveness. As-Sa'di gives it with a fuller description of those killed and a shorter ending: they killed His friends and the people of obedience to Him, and He calls them to repentance. Neither adds a comment of his own to the remark.",
            "bn": "সংগ্রহ করা তিনটি তাফসীর এই শর্ত নিয়ে হাসানের একটি কথা উদ্ধৃত করেছে। ইবন কাসীরের আরবি তাফসীরে কথাটি হাসান বসরীর: এই দয়া আর দানশীলতার দিকে তাকিয়ে দেখুন, আল-কারাম ওয়াল জূদ। তারা তাঁর আউলিয়া, তাঁর প্রিয় বান্দাদের হত্যা করেছে, আর তিনি তাদের ডাকছেন তওবা ও মাগফিরাতের দিকে। সা'দী কথাটি আনেন নিহতদের আরও পূর্ণ পরিচয় দিয়ে, তবে শেষটা ছোট করে: তারা তাঁর প্রিয় বান্দাদের আর তাঁর আনুগত্যকারীদের হত্যা করেছে, আর তিনি তাদের তওবার দিকে ডাকছেন। দুজনের কেউ এর সঙ্গে নিজের মন্তব্য যোগ করেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an cites the remark from Ibn Kathir, attributing it to Hasan, in these words: they burned Allah's friends alive, yet He invites them towards repentance and forgiveness. The versions differ in small ways, killed in two and burned in the third, with forgiveness named in two and not in the third, and each is reported here as its source gives it. All three keep the point al-Hasan drew: the people who did this are still the people the verse calls back. The variants are small, but anyone quoting the remark should know which wording comes from where.",
            "bn": "মাআরিফুল কুরআন কথাটি ইবন কাসীর থেকে উদ্ধৃত করেছে, হাসানের নামে, এই ভাষায়: তারা আল্লাহর প্রিয় বান্দাদের জীবন্ত পুড়িয়েছে, তবু তিনি তাদের তওবা ও মাগফিরাতের দিকে ডাকছেন। তিন ভাষ্যে ছোটখাটো পার্থক্য আছে। দুটিতে হত্যা, তৃতীয়টিতে পোড়ানো। দুটিতে মাগফিরাতের উল্লেখ আছে, তৃতীয়টিতে নেই। এখানে প্রতিটি ভাষ্য তার উৎসে যেমন আছে তেমনই তুলে দেওয়া হলো। তিনটিতেই হাসানের মূল কথাটি অটুট: যারা এই কাজ করেছে, আয়াত এখনো তাদেরকেই ফিরে আসতে ডাকছে। পার্থক্যগুলো ছোট, তবু কথাটি উদ্ধৃত করতে চাইলে কোন ভাষ্য কোথা থেকে এসেছে, তা জানা থাকা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Hell, and the Burning",
          "bn": "জাহান্নাম আর দহন"
        },
        "p": [
          {
            "en": "Why name two punishments? At-Tabari answers by time: the punishment of Jahannam is in the hereafter, and the punishment of al-hariq is in this world, and he reports the same from al-Rabi'. On his reading, then, the two halves of the verse point to two different times. Al-Qurtubi's first view is close: Hell for their disbelief, and the burning in this world for their burning the believers with fire, which he says was reported earlier from Ibn 'Abbas. Al-Baghawi first gives Hell for their disbelief and the burning for what they burned of the believers.",
            "bn": "দুটি শাস্তির কথা আলাদা করে কেন? তাবারী উত্তর দেন সময় দিয়ে: জাহান্নামের শাস্তি আখিরাতে, আর হারীক বা দহনের শাস্তি দুনিয়াতে। রাবী থেকেও তিনি একই কথা বর্ণনা করেন। তাঁর পাঠে তাহলে আয়াতের দুই অংশ দুই ভিন্ন সময়ের দিকে ইঙ্গিত করে। কুরতুবীর প্রথম মত এর কাছাকাছি: জাহান্নাম তাদের কুফরের জন্য, আর দুনিয়ার দহন মুমিনদের আগুনে পোড়ানোর জন্য। তিনি জানান, এ কথা ইবন আব্বাস থেকে আগেই বর্ণিত হয়েছে। বাগাভীও প্রথমে বলেন, জাহান্নাম তাদের কুফরের কারণে, আর দহন মুমিনদের পোড়ানোর কারণে।"
          },
          {
            "en": "Al-Baghawi then adds a report from al-Rabi' ibn Anas and al-Kalbi: in this world Allah burned them with the very fire they had used on the believers, which rose up to them out of the ditch. Ma'arif al-Qur'an also mentions a worldly reading, as narrated in some reports, and relays from Tafsir Mazhari that the fire spread through the city and burned those who had been watching. Its first reading, though, treats the second sentence as explaining and emphasising the first: eternal torment of fire in Hell.",
            "bn": "এরপর বাগাভী রাবী ইবন আনাস ও কালবীর একটি বর্ণনা আনেন: যে আগুনে তারা মুমিনদের পুড়িয়েছিল, দুনিয়াতেই আল্লাহ সেই আগুন দিয়ে তাদের পুড়িয়েছেন। আগুন গর্ত থেকে উঠে তাদের কাছে পৌঁছে গিয়েছিল। মাআরিফুল কুরআনও কিছু বর্ণনার বরাতে দুনিয়ার শাস্তির একটি পাঠ উল্লেখ করে। তাফসীরে মাযহারী থেকে সে জানায়, আগুন শহরজুড়ে ছড়িয়ে পড়ে আর যারা দাঁড়িয়ে দেখছিল তাদের পুড়িয়ে দেয়। তবে তার প্রথম পাঠে দ্বিতীয় বাক্যটি প্রথমটিরই ব্যাখ্যা ও জোর: জাহান্নামের আগুনে চিরস্থায়ী শাস্তি।"
          },
          {
            "en": "Al-Qurtubi records more views under it was said. In one, the burning is in the hereafter too, a punishment added to the one for disbelief, because they burned the believers. In another, al-Hariq is one of the names of Jahannam, like al-Sa'ir; the Fire has levels and kinds, and several names. He adds that it is as though they are punished in Jahannam with zamharir, its bitter cold, and then with the burning: the first by its cold, the second by its heat. Ibn Kathir gives no timing but states a principle: the recompense is of the same kind as the deed.",
            "bn": "কুরতুবী 'বলা হয়েছে' বলে আরও কয়েকটি মত আনেন। একটি মতে দহনও আখিরাতে, কুফরের শাস্তির উপর বাড়তি শাস্তি, কারণ তারা মুমিনদের পুড়িয়েছিল। আরেক মতে আল-হারীক জাহান্নামেরই একটি নাম, যেমন আস-সা'ঈর। আগুনের নানা স্তর আর নানা ধরন আছে, তার নামও অনেক। তিনি আরও বলেন, যেন জাহান্নামে তাদের প্রথমে যামহারীর, অর্থাৎ তীব্র ঠান্ডা দিয়ে শাস্তি দেওয়া হবে, তারপর দহন দিয়ে। প্রথমটি তার শীতলতার শাস্তি, দ্বিতীয়টি তার উত্তাপের। ইবন কাসীর সময়ের কথা বলেন না, বলেন একটি নীতির কথা: প্রতিদান হয় কাজের ধরন অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling, Not a Map",
          "bn": "বিধান, কোনো মানচিত্র নয়"
        },
        "p": [
          {
            "en": "As-Sa'di and the Muyassar gloss al-hariq as the severe, scorching punishment, and the Muyassar places Hell in the hereafter. Between them the commentators give several answers on one fire or two, and this article chooses none. One thing must be said plainly. The verse speaks only of what it names: a condemned group that persecuted believing men and women, and the punishment named for them if they did not repent. It licenses nothing against any living person or community, and gives no warrant for assigning anyone's fate today.",
            "bn": "সা'দী ও মুয়াসসার আল-হারীকের অর্থ করেন কঠিন, দগ্ধ করা শাস্তি। মুয়াসসার জাহান্নামকে রাখে আখিরাতে। আগুন একটি না দুটি, এ নিয়ে তাফসীরকারেরা মিলে কয়েক রকম উত্তর দিয়েছেন। এই লেখা কোনোটিকেই বেছে নিচ্ছে না। একটি কথা অবশ্য সোজাসুজি বলা দরকার। আয়াতটি শুধু ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে: একটি নিন্দিত দল, যারা মুমিন পুরুষ ও নারীদের উপর নির্যাতন চালিয়েছিল, আর তওবা না করলে তাদের জন্য নির্ধারিত শাস্তি। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুরই অনুমতি দেয় না। আজকের কারও পরিণাম ঠিক করে দেওয়ার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. The long narration of the boy and the king that Ibn Kathir brings belongs with 85:4, where his commentary on the story begins, and it is left there. It is not repeated here even in summary, so that this entry stays with the ruling rather than the story. Nor does any of them apply the verse to a later conflict or to a people of a later age. The verse that follows, 85:11, has its own entry, and nothing of it is drawn forward here.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদিস জোড়েনি। বালক ও রাজার যে দীর্ঘ বর্ণনা ইবন কাসীর এনেছেন, তা ৮৫:৪ আয়াতের আলোচনার অংশ, কারণ কাহিনির ব্যাখ্যা তিনি সেখান থেকেই শুরু করেন। তাই বর্ণনাটি সেখানেই থাকল। সংক্ষেপেও তা এখানে আনা হয়নি, যাতে এই আলোচনা কাহিনির বদলে বিধানের উপরই থাকে। কোনো তাফসীর আয়াতটিকে পরবর্তী কোনো সংঘাত বা পরের যুগের কোনো জাতির উপর প্রয়োগও করেনি। পরের আয়াত ৮৫:১১-এর আলোচনা তার নিজের জায়গায়, এখানে সেখান থেকে কিছু টেনে আনা হয়নি।"
          },
          {
            "en": "What the verse asks of a reader is narrower and harder than finding the persecutors in the world. Between the gravest deed in this passage and its punishment stand three words, thumma lam yatubu, and al-Hasan saw generosity in them. A reader can ask whether any harm they have done to another person's faith, by pressure or mockery, large or small, has been met with what Ibn Kathir names: stopping, and regret for what has passed. That question belongs to the reader alone.",
            "bn": "দুনিয়ায় নির্যাতনকারী খুঁজে বের করার চেয়ে আয়াতটি পাঠকের কাছে যা চায়, তার পরিসর ছোট, কিন্তু কাজটা কঠিন। এই অংশের সবচেয়ে বড় অন্যায় আর তার শাস্তির মাঝে দাঁড়িয়ে আছে তিনটি শব্দ, সুম্মা লাম ইয়াতূবূ। হাসান এর মধ্যেই দানশীলতা দেখেছিলেন। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: চাপ দিয়ে বা ঠাট্টা করে, বড় হোক বা ছোট, অন্য কারও ঈমানের যে ক্ষতি আমি করেছি, তার বেলায় কি ইবন কাসীরের বলা দুটি কাজ করেছি? থেমেছি, আর যা হয়ে গেছে তার জন্য অনুতপ্ত হয়েছি? এ প্রশ্ন শুধু পাঠকের নিজের।"
          }
        ]
      }
    ]
  },
  "85:11": {
    "sections": [
      {
        "h": {
          "en": "After the Fire, the Gardens",
          "bn": "আগুনের পরে বাগান"
        },
        "p": [
          {
            "en": "Inna alladhina amanu wa-'amilu al-salihati lahum jannatun tajri min tahtiha al-anharu, dhalika al-fawzu al-kabir: indeed, those who believed and did righteous deeds will have gardens beneath which rivers flow; that is the great triumph. The verse runs to fourteen Arabic words and falls into two parts. The first is a promise opened by inna: a subject, those who believed and did righteous deeds, and what is theirs, lahum, gardens with rivers. The second, after the pause mark, is a verdict of three words passed on that promise.",
            "bn": "ইন্নাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি লাহুম জান্নাতুন তাজরী মিন তাহতিহাল আনহারু, যালিকাল ফাওযুল কাবীর: নিশ্চয়ই যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের জন্য আছে জান্নাত, যার নিচ দিয়ে নদী বয়ে চলে। এটাই বিরাট সাফল্য। আরবিতে আয়াতটি চৌদ্দ শব্দের, আর তার দুটি ভাগ। প্রথম ভাগ ইন্না দিয়ে শুরু হওয়া এক প্রতিশ্রুতি। তাতে আছে কারা, অর্থাৎ যারা ঈমান এনেছে ও নেক আমল করেছে, আর তাদের কী, লাহুম: নদীওয়ালা জান্নাত। দ্বিতীয় ভাগ আসে বিরতির চিহ্নের পরে। সেখানে তিনটি শব্দে ওই প্রতিশ্রুতির উপর একটি রায় দেওয়া হয়েছে।"
          },
          {
            "en": "The verse sits beside 85:10 in the same mould, and that entry is not retold here. Both open with inna alladhina and both run to fourteen words; where 85:10 gave its subjects lahum twice, 85:11 gives a single lahum and then steps back to name what the gift amounts to. The demonstrative dhalika, that, points at what has just been described, the gardens and their rivers. At-Tabari's paraphrase spells it out: this, which is for these believers in the hereafter, is the great success.",
            "bn": "আয়াতটি ৮৫:১০-এর পাশে একই ছাঁচে বসানো। সে আয়াতের আলোচনা এখানে আবার বলা হবে না। দুটোই শুরু হয়েছে ইন্নাল্লাযীনা দিয়ে, দুটোই চৌদ্দ শব্দের। ৮৫:১০ তার লোকদের কথা বলতে লাহুম এনেছিল দুবার। ৮৫:১১ লাহুম আনে একবার, তারপর একটু সরে দাঁড়িয়ে বলে দেয় এই দানের মূল্য কত। যালিকা মানে ওটা। শব্দটি ইশারা করে এইমাত্র যা বলা হলো তার দিকে, অর্থাৎ জান্নাত আর তার নদী। তাবারী তাঁর ব্যাখ্যায় কথাটা খুলে বলেন: আখিরাতে এই মু'মিনদের জন্য যা আছে, সেটাই বিরাট সাফল্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Against the Burning",
          "bn": "দহনের ঠিক বিপরীতে"
        },
        "p": [
          {
            "en": "The commentators read the verse first by where it stands. As-Sa'di opens with a sentence about order: having mentioned the punishment of the wrongdoers, He mentioned the reward of the believers. Al-Baghawi says much the same in a few words: then He mentioned what He had prepared for the believers. Neither treats the verse as a new subject. On their reading it is the second half of a pair, so that two outcomes stand in view at once: the one just announced for those who persecuted and did not repent, and this one.",
            "bn": "তাফসীরকারেরা আয়াতটি প্রথমে পড়েন তার অবস্থান দিয়ে। সা'দী শুরু করেন ক্রমের কথা বলে: যালিমদের শাস্তির কথা বলার পর আল্লাহ মু'মিনদের প্রতিদানের কথা বললেন। বাগাভীও অল্প কথায় প্রায় একই কথা বলেন: তারপর তিনি উল্লেখ করলেন মু'মিনদের জন্য কী প্রস্তুত রেখেছেন। দুজনের কেউই একে নতুন প্রসঙ্গ ধরেন না। তাঁদের পাঠে এটি এক জোড়ার দ্বিতীয় অর্ধেক। ফলে দুটি পরিণাম একসাথে চোখের সামনে থাকে। একটি এইমাত্র ঘোষিত হয়েছে তাদের জন্য, যারা নির্যাতন করেছে আর তাওবা করেনি। অন্যটি এই আয়াতের।"
          },
          {
            "en": "Ibn Kathir makes the contrast explicit. In his Arabic, Allah informs about His believing servants that they will have gardens beneath which rivers flow, abiding in them for ever, unlike what He prepared for His enemies of al-hariq and al-jahim, the burning and the Blaze. Then comes a small link: li-hadha, for this reason, He said, that is the great triumph. On his reading the verdict takes its size from the contrast. The words abiding in them for ever are his gloss; the verse itself does not say them here.",
            "bn": "ইবন কাসীর বৈপরীত্যটা স্পষ্ট করে দেন। তাঁর আরবি তাফসীরে আছে: আল্লাহ তাঁর মু'মিন বান্দাদের সম্পর্কে জানাচ্ছেন, তাদের জন্য আছে জান্নাত, যার নিচ দিয়ে নদী বয়ে চলে, সেখানে তারা চিরকাল থাকবে। এটা তাঁর শত্রুদের জন্য প্রস্তুত করা হারীক ও জাহীমের, অর্থাৎ দহন ও জ্বলন্ত আগুনের বিপরীত। এরপর তিনি ছোট্ট একটি যোগসূত্র দেন: লি-হাযা, এ কারণেই তিনি বলেছেন, এটাই বিরাট সাফল্য। তাঁর পাঠে রায়টা বড় হয়েছে ওই বৈপরীত্য থেকেই। তবে চিরকাল থাকবে কথাটা তাঁর ব্যাখ্যা। এ আয়াতে শব্দগুলো নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Burned, and Every Believer",
          "bn": "দগ্ধ মু'মিনেরা, আর সব মু'মিন"
        },
        "p": [
          {
            "en": "Who are those who believed? At-Tabari answers in two steps. They are those who affirmed the oneness of Allah, and they are these people whom the Companions of the Ditch burned, and others besides them from all the people of tawhid. The first step anchors the promise in the story the surah has just told: the believers who went into the fire are named first among those it covers. The second step opens it outward, so that the verse reaches every person who affirms His oneness.",
            "bn": "যারা ঈমান এনেছে, তারা কারা? তাবারী উত্তর দেন দুই ধাপে। তারা সেই লোক, যারা আল্লাহর একত্বকে স্বীকার করেছে। তারা হলো সেই সম্প্রদায়, যাদের গর্তওয়ালারা পুড়িয়ে মেরেছিল, আর তাদের বাইরে তাওহীদের অনুসারী সব মানুষ। প্রথম ধাপ প্রতিশ্রুতিটিকে বেঁধে দেয় সূরাটি এইমাত্র যে ঘটনা বলেছে তার সাথে। যে মু'মিনেরা আগুনে গিয়েছিলেন, এ প্রতিশ্রুতির আওতায় তাঁদের নাম আসে সবার আগে। দ্বিতীয় ধাপ দরজাটা বাইরের দিকে খুলে দেয়। ফলে আয়াতটি পৌঁছে যায় এমন প্রত্যেক মানুষের কাছে, যে স্বীকার করে আল্লাহ এক।"
          },
          {
            "en": "Al-Qurtubi's gloss is shorter: ha'ula'i alladhina kanu amanu billah, these who had believed in Allah, that is, affirmed Him and His messengers. His demonstrative these and his past tense, had believed, point back to people already in view, though he does not name them. The Muyassar defines the belief as saddaqu Allaha wa rasulahu, they affirmed Allah and His Messenger ﷺ, and says nothing of the ditch. None of the commentators fetched for this verse limits the promise to the burned; at-Tabari alone says outright that it reaches beyond them.",
            "bn": "কুরতুবীর ব্যাখ্যা আরও সংক্ষিপ্ত: হা-উলা-ইল্লাযীনা কানূ আমানূ বিল্লাহ, এরা, যারা আল্লাহর প্রতি ঈমান এনেছিল, অর্থাৎ তাঁকে ও তাঁর রাসূলদের সত্য বলে মেনেছিল। তাঁর এরা শব্দটি আর অতীতকাল ঈমান এনেছিল ইশারা করে এমন লোকদের দিকে, যারা আগে থেকেই আলোচনায় আছে। তবে তিনি তাদের নাম নেন না। মুয়াসসার ঈমানের অর্থ করে সাদ্দাকুল্লাহা ওয়া রাসূলাহু: তারা আল্লাহ ও তাঁর রাসূল ﷺ-কে সত্য বলে মেনেছে। গর্তের কথা সেখানে নেই। এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই প্রতিশ্রুতিটিকে দগ্ধ মু'মিনদের মধ্যে সীমিত রাখে না। আর তাঁদের ছাড়িয়েও যে তা পৌঁছায়, এ কথা খোলাখুলি বলেন তাবারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts and Limbs Together",
          "bn": "অন্তর আর অঙ্গ একসাথে"
        },
        "p": [
          {
            "en": "The verse joins two verbs, amanu and 'amilu, believed and did. As-Sa'di gives each its seat: they believed with their hearts, and did righteous deeds with their limbs. At-Tabari defines the deeds by obedience: they acted in obedience to Allah, followed His command, and refrained from what He forbade them. His definition has two edges, doing and leaving. The Muyassar expands al-salihat to al-a'mal al-salihat, the righteous deeds, and adds nothing more. Each of them keeps the second verb beside the first, and none lets it fall away.",
            "bn": "আয়াতটি দুটি ক্রিয়াকে জুড়ে দিয়েছে: আমানূ আর আমিলূ, ঈমান এনেছে আর আমল করেছে। সা'দী দুটোর জায়গা ঠিক করে দেন। ঈমান এনেছে অন্তর দিয়ে, নেক আমল করেছে অঙ্গপ্রত্যঙ্গ দিয়ে। তাবারী আমলকে বোঝান আনুগত্য দিয়ে: তারা আল্লাহর আনুগত্যে কাজ করেছে, তাঁর হুকুম মেনেছে, আর যা থেকে তিনি নিষেধ করেছেন তা থেকে বিরত থেকেছে। তাঁর সংজ্ঞার দুটি দিক: করা আর ছাড়া। মুয়াসসার আস-সালিহাতকে খুলে লেখে আল-আমালুস সালিহা, নেক কাজসমূহ। এর বেশি কিছু যোগ করে না। তিনজনই দ্বিতীয় ক্রিয়াটিকে প্রথমটির পাশে রাখেন। কেউ সেটাকে বাদ পড়তে দেন না।"
          },
          {
            "en": "The pairing of belief and deeds is common in the Qur'an. The exact opening of this verse, inna alladhina amanu wa-'amilu al-salihati lahum jannat, occurs by a search of the Arabic text in one other verse, 31:8, where the gardens are named gardens of bliss. Here it follows 85:8, which named faith as the only charge against the believers. In our reading, that is worth a pause: a faith that cost its holders their lives is described in the same two words as the faith of anyone who believes and acts on it in quieter days.",
            "bn": "ঈমান আর আমলের এই জোড় কুরআনে বহুবার এসেছে। তবে এ আয়াতের হুবহু শুরুটা, ইন্নাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি লাহুম জান্নাত, আরবি পাঠে খুঁজলে আর একটিমাত্র আয়াতে পাওয়া যায়: ৩১:৮। সেখানে জান্নাতের নাম নিয়ামতে ভরা জান্নাত। এখানে আয়াতটি এসেছে ৮৫:৮-এর পরে, যেখানে বলা হয়েছে মু'মিনদের বিরুদ্ধে অভিযোগ ছিল একটাই, তাদের ঈমান। আমাদের পাঠে এখানে একটু থামার মতো কথা আছে। যে ঈমানের দাম তার ধারকেরা দিয়েছিলেন প্রাণ দিয়ে, সেটাকেও বলা হয়েছে সেই দুই শব্দেই, যা দিয়ে বলা হয় শান্ত দিনে ঈমান এনে সে অনুযায়ী চলা যেকোনো মানুষের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards and What Runs Beneath",
          "bn": "বাগান, আর তার নিচের ধারা"
        },
        "p": [
          {
            "en": "At-Tabari and al-Qurtubi both gloss jannat as basatin, orchards or planted gardens. At-Tabari places them and fills the rivers in a single sentence: for them, in the hereafter, with Allah, are orchards beneath which flow the rivers, and wine, milk and honey. He does not stop to describe each of them; he lists them, and moves on to the verdict. The phrase with Allah, 'inda Allah, is his addition; in our reading it places the reward beyond the reach of any persecutor.",
            "bn": "তাবারী ও কুরতুবী দুজনেই জান্নাতের অর্থ করেন বাসাতীন, অর্থাৎ গাছপালায় ভরা বাগান। তাবারী এক বাক্যেই জায়গাটা দেখিয়ে দেন আর নদীগুলোর কথা বলেন: তাদের জন্য আখিরাতে আল্লাহর কাছে আছে বাগান, যার নিচ দিয়ে বয়ে চলে নদী, আর মদ, দুধ ও মধু। প্রত্যেকটির বর্ণনায় তিনি থামেন না। শুধু নামগুলো বলে রায়ের দিকে এগিয়ে যান। আল্লাহর কাছে, ইন্দাল্লাহ, কথাটা তাঁর সংযোজন। আমাদের পাঠে কথাটা প্রতিদানকে রাখে এমন জায়গায়, যেখানে কোনো নির্যাতনকারীর হাত পৌঁছায় না।"
          },
          {
            "en": "Al-Qurtubi describes the four rivers in the wording of 47:15, which that entry treats in full: water that does not go stale, milk whose taste does not change, wine delicious to those who drink it, and rivers of purified honey. The Muyassar answers a different question, the question of what the rivers run beneath. Its paraphrase reads: gardens beneath whose palaces and trees the rivers flow. Three commentators, then, three emphases: at-Tabari names what flows, al-Qurtubi describes it, and the Muyassar places it.",
            "bn": "কুরতুবী চারটি নদীর বর্ণনা দেন ৪৭:১৫ আয়াতের ভাষায়, যার পূর্ণ আলোচনা সেই আয়াতের লেখায় আছে: এমন পানি যা কখনো বাসি হয় না, এমন দুধ যার স্বাদ বদলায় না, পানকারীদের জন্য সুস্বাদু মদ, আর পরিশোধিত মধুর নদী। মুয়াসসার উত্তর দেয় অন্য একটি প্রশ্নের: নদীগুলো কিসের নিচ দিয়ে বয়ে যায়? তার ব্যাখ্যায় আছে: এমন জান্নাত, যার প্রাসাদ ও গাছের নিচ দিয়ে নদী বয়ে চলে। তাহলে তিনজন তাফসীরকার, তিন রকম জোর। তাবারী বলেন কী বয়ে যায়, কুরতুবী তার বর্ণনা দেন, আর মুয়াসসার দেখায় কোথায় বয়ে যায়।"
          },
          {
            "en": "The promise itself is familiar. A search of the Arabic text finds tajri min tahtiha al-anhar, rivers flow beneath it, word for word in 34 verses. A reader who knows the Qur'an has met these gardens many times before reaching Surat al-Buruj. What is distinctive about this verse lies less in the picture than in the three words that close it, and in the place where they are spoken: straight after a fire that consumed believers, and a sentence of burning on those who lit it.",
            "bn": "প্রতিশ্রুতিটা নিজে পরিচিত। আরবি পাঠে খুঁজলে তাজরী মিন তাহতিহাল আনহার, যার নিচ দিয়ে নদী বয়ে চলে, হুবহু এই শব্দে পাওয়া যায় ৩৪টি আয়াতে। কুরআন যিনি পড়েন, সূরা বুরূজে পৌঁছানোর আগেই এই জান্নাতের সাথে তাঁর বহুবার দেখা হয়ে গেছে। এ আয়াতের বিশেষত্ব তাই ছবিতে ততটা নয়। বিশেষত্ব শেষের তিনটি শব্দে, আর সেগুলো কোথায় বলা হলো তাতে। ঠিক এমন এক আগুনের পরে, যা মু'মিনদের গ্রাস করেছিল, আর যারা সে আগুন জ্বেলেছিল তাদের উপর দহনের রায়ের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kabir Here, 'Azim Elsewhere",
          "bn": "এখানে কাবীর, অন্যত্র আযীম"
        },
        "p": [
          {
            "en": "A search of the Arabic text finds al-fawz al-kabir, the great triumph, in this verse only. The usual phrase is al-fawz al-'azim, the immense triumph, which closes 13 verses, among them 4:13, 9:72, 61:12 and 64:9; fawzan 'aziman, an immense triumph, comes in three more, 4:73, 33:71 and 48:5. Twice the Qur'an says al-fawz al-mubin, the clear triumph, at 6:16 and 45:30. So the closing words of 85:11 are found nowhere else in the Book.",
            "bn": "আরবি পাঠে খুঁজলে আল-ফাওযুল কাবীর, বিরাট সাফল্য, পাওয়া যায় কেবল এই আয়াতে। প্রচলিত বাক্যাংশ হলো আল-ফাওযুল আযীম, মহাসাফল্য। এটি এসেছে ১৩টি আয়াতের শেষে, যেমন ৪:১৩, ৯:৭২, ৬১:১২ ও ৬৪:৯। ফাওযান আযীমা, এক মহাসাফল্য, এসেছে আরও তিনটি আয়াতে: ৪:৭৩, ৩৩:৭১ ও ৪৮:৫। দুবার কুরআন বলেছে আল-ফাওযুল মুবীন, সুস্পষ্ট সাফল্য: ৬:১৬ ও ৪৫:৩০ আয়াতে। অর্থাৎ ৮৫:১১-এর শেষ শব্দগুলো গোটা কিতাবে আর কোথাও নেই।"
          },
          {
            "en": "The commentators fetched here treat the two words as one meaning. Al-Qurtubi glosses al-kabir as al-'azim and adds alladhi la fawza yushbihuh, the triumph that no other triumph resembles. The Muyassar simply writes al-fawz al-'azim in its paraphrase. None of the commentaries consulted for this verse remarks on why kabir appears here and nowhere else, and this entry does not supply a reason of its own. What can be said is what the count shows: the verse closes on a word chosen once.",
            "bn": "এখানে পড়া তাফসীরকারেরা দুটি শব্দকে একই অর্থে নেন। কুরতুবী আল-কাবীরের অর্থ করেন আল-আযীম, আর যোগ করেন: আল্লাযী লা ফাওযা ইউশবিহুহু, এমন সাফল্য যার মতো আর কোনো সাফল্য নেই। মুয়াসসার তার ব্যাখ্যায় সরাসরি লিখে দেয় আল-ফাওযুল আযীম। এ আয়াতের জন্য পড়া কোনো তাফসীরই বলে না কেন এখানে কাবীর এসেছে আর অন্য কোথাও আসেনি। এই লেখাও নিজের থেকে কোনো কারণ বানিয়ে দেবে না। শুধু এটুকু বলা যায়, গণনা যা দেখায়: আয়াতটি শেষ হয়েছে এমন এক বাক্যাংশে, যা কুরআনে একবারই এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Sought, What Was Found",
          "bn": "যা চাওয়া হয়েছিল, যা মিলল"
        },
        "p": [
          {
            "en": "At-Tabari defines the triumph by what the believers were after. It is al-zafar al-kabir, the great success, in what they sought and strove for through their faith in Allah in this world, and through doing there what Allah commanded them and was pleased with from them. His sentence ties the gardens back to the deeds of the earlier clause: what was pursued in this world is what is obtained in the next. Success, in his wording, means reaching the very thing that was sought.",
            "bn": "তাবারী সাফল্যকে বোঝান মু'মিনেরা যা চেয়েছিল তা দিয়ে। এটা আয-যাফারুল কাবীর, বিরাট সফলতা, সেই জিনিসে যা তারা দুনিয়াতে আল্লাহর প্রতি ঈমানের মাধ্যমে চেয়েছিল ও খুঁজেছিল, আর দুনিয়াতে আল্লাহ যা হুকুম করেছেন এবং তাদের থেকে যা পছন্দ করেছেন তা পালনের মাধ্যমে। তাঁর বাক্যটি জান্নাতকে আবার বেঁধে দেয় আগের অংশের আমলের সাথে। দুনিয়াতে যার পেছনে ছোটা হয়েছিল, আখিরাতে সেটাই হাতে আসে। তাঁর ভাষায় সাফল্য মানে যে জিনিসের দিকে হাত বাড়ানো হয়েছিল, সেটা পেয়ে যাওয়া।"
          },
          {
            "en": "As-Sa'di puts the weight elsewhere. The great triumph, he writes, is the one by which success is gained in the pleasure of Allah and the abode of His honour, dar karamatih. For him the gardens matter as the house of One who is pleased, and the pleasure comes first in his sentence. The two readings do not contradict each other. At-Tabari looks at the triumph from the side of the believers who sought it; as-Sa'di looks at it from the side of the Lord who grants it, and names His pleasure as its heart.",
            "bn": "সা'দী জোর দেন অন্য জায়গায়। তিনি লেখেন, বিরাট সাফল্য সেটাই, যার মাধ্যমে আল্লাহর সন্তুষ্টি আর তাঁর সম্মানের আবাস, দারু কারামাতিহী, লাভ করা যায়। তাঁর কাছে জান্নাতের মূল্য এই যে সেটা এমন একজনের ঘর, যিনি সন্তুষ্ট। তাঁর বাক্যে সন্তুষ্টির কথা আসে আগে। দুটি পাঠ পরস্পরবিরোধী নয়। তাবারী সাফল্যকে দেখেন মু'মিনদের দিক থেকে, যারা তা চেয়েছিল। সা'দী দেখেন রবের দিক থেকে, যিনি তা দান করেন, আর তাঁর সন্তুষ্টিকেই বলেন এর প্রাণ।"
          },
          {
            "en": "What follows is our own reading, not a commentator's. At the rim of the ditch, by any worldly count, the believers lost: they were the ones in the fire, and the others sat and watched. The verse does not dispute the scene; it names a different end to it and calls that end the great triumph. A reader may take from this that success is measured at the close of the matter, not at its most visible moment. The verse describes what that story describes and the reward it names; it licenses nothing against any living person or community.",
            "bn": "এর পরের কথাগুলো আমাদের নিজেদের পাঠ, কোনো তাফসীরকারের নয়। গর্তের কিনারায় দুনিয়ার যেকোনো হিসাবে মু'মিনেরাই হেরেছিলেন। আগুনে গিয়েছিলেন তাঁরা, আর অন্যরা বসে বসে দেখছিল। আয়াতটি সেই দৃশ্য অস্বীকার করে না। বরং তার ভিন্ন এক পরিণামের কথা বলে, আর সেই পরিণামকেই বলে বিরাট সাফল্য। পাঠক এখান থেকে বুঝে নিতে পারেন, সাফল্য মাপা হয় ব্যাপারটা শেষ হলে, তা সবচেয়ে চোখে পড়ার মুহূর্তে নয়। আয়াতটি সেই কাহিনির বর্ণনা আর তার ঘোষিত প্রতিদানের কথাই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading On Toward the Throne",
          "bn": "আরশের দিকে পড়তে পড়তে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none reports an occasion of revelation; this entry reads it by its placement. Al-Baghawi gives at this verse his note on where the oath that opened the surah finds its answer, and the entry on 85:1 sets that question out in full, so it is not repeated here. Ma'arif al-Qur'an's commentary covering 85:10 to 85:19 speaks of 85:10 alone and says nothing on this verse.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সাথে কোনো হাদীস যুক্ত করেনি, আর কোনোটিতে নাযিলের কোনো প্রেক্ষাপটও বর্ণিত হয়নি। তাই এ লেখা আয়াতটি পড়েছে তার অবস্থান দিয়ে। সূরার শুরুর শপথের জবাব কোথায়, এ নিয়ে বাগাভী তাঁর মন্তব্যটি করেছেন এই আয়াতে এসে। সেই প্রশ্নের পূর্ণ আলোচনা আছে ৮৫:১ আয়াতের লেখায়, তাই এখানে আবার বলা হলো না। মাআরিফুল কুরআনের যে আলোচনা ৮৫:১০ থেকে ৮৫:১৯ পর্যন্ত জুড়ে আছে, তাতে কথা শুধু ৮৫:১০ নিয়ে। এ আয়াত নিয়ে সেখানে কিছু নেই।"
          },
          {
            "en": "After the promise the surah turns to Allah Himself. 85:12 declares that the seizing of your Lord is severe, and 85:13 that it is He who begins creation and repeats it. Then come the two names of 85:14, the Forgiving, the Loving, set out in their own entry, and the Throne of 85:15. The abridged English of Ibn Kathir heads this whole stretch with one title that pairs the reward of the righteous with the harsh seizing of Allah's enemies. Read in order, the passage moves from the reward to the One who gives it.",
            "bn": "প্রতিশ্রুতির পরে সূরাটি ফিরে যায় আল্লাহর নিজের কথায়। ৮৫:১২ ঘোষণা করে, তোমার রবের পাকড়াও বড় কঠিন। ৮৫:১৩ বলে, তিনিই সৃষ্টির সূচনা করেন, আবার তার পুনরাবৃত্তি ঘটান। তারপর আসে ৮৫:১৪-এর দুটি নাম, ক্ষমাশীল ও প্রেমময়, যার আলোচনা আছে আলাদা লেখায়। তারপর ৮৫:১৫-এর আরশ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই পুরো অংশের একটাই শিরোনাম দেয়: নেককারদের প্রতিদান, আর আল্লাহর শত্রুদের কঠোর পাকড়াও। ক্রম ধরে পড়লে অংশটি প্রতিদান থেকে এগিয়ে যায় প্রতিদানদাতার দিকে।"
          },
          {
            "en": "For a reader today the verse asks a plain question about how success is counted. The ledger it keeps has two columns, faith in the heart and deeds of the limbs, and its total is announced only at the end. On our reading, a day of loss for the sake of faith does not appear in that ledger as a loss. The verse does not promise that such days will be few or light. It promises gardens, rivers and a verdict, and leaves the reader to decide which reckoning to live by.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি একটা সোজা প্রশ্ন রাখে: সাফল্যের হিসাব কীভাবে হয়? এ হিসাবের খাতায় দুটি ঘর: অন্তরের ঈমান আর অঙ্গের আমল। মোট যোগফল ঘোষণা হয় একেবারে শেষে। আমাদের পাঠে, ঈমানের জন্য লোকসানের যে দিন, সে খাতায় তা লোকসান হিসেবে লেখা হয় না। আয়াতটি এমন কথা দেয় না যে এমন দিন কম আসবে বা হালকা হবে। কথা দেয় জান্নাতের, নদীর, আর একটি রায়ের। কোন হিসাব ধরে জীবন চালাবেন, সে সিদ্ধান্ত পাঠকের হাতে।"
          }
        ]
      }
    ]
  },
  "85:13": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs, No Object",
          "bn": "দুটি ক্রিয়া, কর্ম অনুক্ত"
        },
        "p": [
          {
            "en": "Innahu huwa yubdi'u wa-yu'id: indeed He, it is He who begins and repeats. The verse is four Arabic words. Two of them point to Him: the pronoun joined to inna, indeed, and then huwa, He, standing by itself. The other two are verbs, joined by wa, and. Nothing else is said. The verse does not name what He begins, and it does not name what He repeats. The listener is told who acts and what He does, and is left to ask what the two verbs are about.",
            "bn": "ইন্নাহু হুওয়া ইউবদিউ ওয়া ইউঈদ: নিশ্চয়ই তিনি, তিনিই শুরু করেন এবং ফিরিয়ে আনেন। আরবিতে চারটি শব্দ। দুটি তাঁর দিকে ইশারা করে: ইন্না, মানে নিশ্চয়ই, তার সঙ্গে জোড়া সর্বনাম, আর তারপর আলাদা করে হুওয়া, তিনি। বাকি দুটি ক্রিয়া, মাঝখানে ওয়া, অর্থাৎ আর। এর বাইরে কিছু বলা নেই। কী শুরু করেন, আয়াত তার নাম নেয় না। কী ফিরিয়ে আনেন, তা-ও না। শ্রোতা জানতে পারে কে করেন আর কী করেন। ক্রিয়া দুটি কিসের কথা বলছে, সে প্রশ্ন তার মনে থেকে যায়।"
          },
          {
            "en": "The words just before it are 85:12: inna batsha rabbika la-shadid, indeed the seizing of your Lord is severe. The words just after it, in 85:14, name Him the Forgiving, the Loving. How this short run of verses moves from one to the next is told in the reflection on 85:14 and is not repeated here. What matters for this verse is its place between a threat and a pardon, because the commentators supply the missing object in two ways, and at-Tabari argues his choice from those very neighbours.",
            "bn": "ঠিক আগের আয়াত ৮৫:১২: ইন্না বাতশা রাব্বিকা লাশাদীদ, নিশ্চয়ই তোমার রবের পাকড়াও বড় কঠিন। ঠিক পরের আয়াত ৮৫:১৪ তাঁকে ডাকে ক্ষমাশীল, প্রেমময় নামে। এই ছোট আয়াতগুলো কীভাবে একটা থেকে আরেকটায় এগোয়, সে কথা ৮৫:১৪ আয়াতের আলোচনায় আছে, এখানে আর বলা হচ্ছে না। এ আয়াতের জন্য জরুরি হলো তার জায়গাটা: একদিকে হুঁশিয়ারি, অন্যদিকে ক্ষমা। কারণ না-বলা কথাটা তাফসীরকারেরা পূরণ করেন দুইভাবে, আর তাবারী নিজের পছন্দের পক্ষে দলিল টানেন আশপাশের এই আয়াতগুলো থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Creation, Begun and Returned",
          "bn": "সৃষ্টির শুরু, সৃষ্টির ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over the meaning. The first group, as he sets out their view, supplies the creation. Allah brings His creation into being at the start, then causes them to die, then returns them alive after their death, ka-hay'atihim qabla mamatihim, in the form they had before they died. So between the verse's two verbs this reading places an event that the verse does not mention, which is death.",
            "bn": "তাবারী শুরুতেই জানান, আয়াতের অর্থ নিয়ে তাফসীরের আলেমদের মধ্যে মতভেদ আছে। প্রথম দলের মত তিনি এভাবে তুলে ধরেন: এখানে সৃষ্টির কথা বলা হয়েছে। আল্লাহ তাঁর সৃষ্টিকে প্রথমে অস্তিত্বে আনেন, তারপর তাদের মৃত্যু দেন, তারপর মৃত্যুর পর আবার জীবিত করে ফিরিয়ে আনেন, কাহাইআতিহিম কাবলা মামাতিহিম, মরার আগে তারা যেমন ছিল ঠিক তেমন করে। অর্থাৎ আয়াতের দুই ক্রিয়ার মাঝখানে এই ব্যাখ্যা এমন এক ঘটনা বসায়, যার নাম আয়াতে নেই: মৃত্যু।"
          },
          {
            "en": "He names two early voices for it. Ad-Dahhak supplies a single word, al-khalq, the creation. Ibn Zayd adds the times: He begins the creation when He creates it, and He returns it on the Day of Resurrection. Al-Qurtubi gives this as the view of most scholars: He creates them at the start, then returns them at the raising. Al-Baghawi writes that He creates them first in this world, then returns them alive after death. The Muyassar, Ibn Kathir and as-Sa'di also take the verse to be about the creation.",
            "bn": "এ মতের পক্ষে তিনি প্রথম যুগের দুজনের নাম নেন। দাহহাক জুড়ে দেন একটিমাত্র শব্দ, আল-খালক, সৃষ্টি। ইবন যায়দ সময়ও বলে দেন: সৃষ্টি করার সময় তিনি সৃষ্টির সূচনা করেন, আর কিয়ামতের দিন তা ফিরিয়ে আনবেন। কুরতুবীর ভাষ্যে এটাই অধিকাংশ আলেমের মত: তিনি তাদের প্রথমে সৃষ্টি করেন, তারপর পুনরুত্থানের সময় ফিরিয়ে আনেন। বাগাভী লেখেন, তিনি প্রথমে দুনিয়ায় তাদের সৃষ্টি করেন, তারপর মৃত্যুর পরে জীবিত করে ফেরান। মুয়াসসার, ইবন কাসীর ও সা'দীও আয়াতটিকে সৃষ্টির কথা বলেই ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Punishment, Here and There",
          "bn": "শাস্তি, এখানে আর ওখানে"
        },
        "p": [
          {
            "en": "The second group supplies the punishment. At-Tabari reports it with a chain from Ibn Abbas (RA), in words nearly as short as the verse: yubdi'u al-'adhaba wa-yu'iduh, He begins the punishment and repeats it. That report names no people and no time. Al-Qurtubi also gives the view from Ibn Abbas (RA), without a chain, in a fuller form: He begins for them the punishment of the burning in this world, then repeats it upon them in the Hereafter. He adds that this is the choice of at-Tabari.",
            "bn": "দ্বিতীয় দল বলেন, এখানে শাস্তির কথা। তাবারী সনদসহ ইবন আব্বাস (রাঃ) থেকে মতটি আনেন, প্রায় আয়াতের মতোই ছোট কথায়: ইউবদিউল আযাবা ওয়া ইউঈদুহ, তিনি শাস্তি শুরু করেন এবং আবার তা দেন। কারা পাবে, কখন পাবে, এ বর্ণনায় তা নেই। কুরতুবীও ইবন আব্বাস (রাঃ)-এর নামে মতটি দেন, সনদ ছাড়া, তবে আরও খোলাসা করে: দুনিয়ায় তিনি তাদের জন্য দহনের শাস্তি শুরু করেন, তারপর আখিরাতে আবার তা তাদের উপর ফিরিয়ে আনেন। সঙ্গে জানান, তাবারী এ মতটিই বেছে নিয়েছেন।"
          },
          {
            "en": "The two forms agree on the object, and the longer form fills in what the shorter leaves open: when it begins, and when it is repeated. At-Tabari, putting the view in his own words, says that Allah begins the punishment for the people who disbelieve in Him and repeats it, and he ties this at once to 85:10. So in his hands the verse still looks back to those who persecuted believing men and women and did not repent.",
            "bn": "শাস্তির ব্যাপারে দুই বর্ণনা একমত। ছোটটি যা খোলা রাখে, বড়টি তা পূরণ করে: কখন শুরু, আর কখন আবার। তাবারী নিজের ভাষায় মতটি বলতে গিয়ে লেখেন, যারা আল্লাহকে অস্বীকার করে তাদের জন্য তিনি শাস্তি শুরু করেন এবং আবার তা দেন। সঙ্গে সঙ্গেই তিনি কথাটা জুড়ে দেন ৮৫:১০ আয়াতের সঙ্গে। তাঁর ব্যাখ্যায় তাই আয়াতটি এখনো তাদের দিকেই ফিরে তাকায়, যারা মুমিন নারী-পুরুষের উপর নির্যাতন করেছে আর তওবা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Argues From the Neighbours",
          "bn": "আশপাশের আয়াত থেকে তাবারীর যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the two views side by side. He calls the view from Ibn Abbas (RA) the more correct in his judgement and the closer to the apparent sense of the revealed text, and he gives his grounds. The first is 85:10 with its two punishments, that of Hell and that of the burning. He reads the second as falling in this world. So the surah, as he hears it, has already spoken of a punishment here and a punishment there, and 85:13 puts that into two verbs: He began it for them in this world, and He repeats it for them in the Hereafter.",
            "bn": "তাবারী মত দুটিকে শুধু পাশাপাশি রেখে দেন না। তাঁর বিচারে ইবন আব্বাস (রাঃ)-এর মতটিই বেশি সঠিক, কুরআনের প্রকাশ্য অর্থেরও বেশি কাছাকাছি। কারণগুলোও তিনি বলেন। প্রথম কারণ ৮৫:১০ আয়াত, যেখানে দুটি শাস্তির কথা আছে: জাহান্নামের শাস্তি আর দহনের শাস্তি। দ্বিতীয়টিকে তিনি দুনিয়ার শাস্তি বলে পড়েন। তাঁর কানে তাই সূরাটি আগেই এক শাস্তির কথা বলেছে এখানে, আরেক শাস্তির কথা ওখানে। ৮৫:১৩ আয়াত সেটাই বলছে দুটি ক্রিয়ায়: দুনিয়ায় তাদের জন্য তা শুরু করেছেন, আখিরাতে আবার তা দেবেন।"
          },
          {
            "en": "The second ground is the verse just before. Allah placed these words straight after saying that His seizing is severe. At-Tabari reasons that a sentence in that position is better taken as explaining the severity already mentioned than as explaining something of which no mention has been made. The seizing has just been named; the creation, in his view, has not. On his account, then, the severity of 85:12 is given a content by 85:13: it is a punishment that comes, and then comes again.",
            "bn": "দ্বিতীয় কারণ ঠিক আগের আয়াত। আল্লাহর পাকড়াও কঠিন, এ কথা বলার পরপরই আল্লাহ এই বাক্যটি এনেছেন। তাবারীর যুক্তি হলো, এমন জায়গায় বসা বাক্যকে সদ্য বলা সেই কঠোরতার ব্যাখ্যা ধরাই বেশি মানায়। যার কোনো উল্লেখই হয়নি, তার ব্যাখ্যা ধরা ততটা মানায় না। পাকড়াওয়ের কথা এইমাত্র এসেছে, আর সৃষ্টির কথা তাঁর মতে আসেনি। তাঁর হিসাবে তাই ৮৫:১২ আয়াতের কঠোরতা কেমন, ৮৫:১৩ তা খুলে বলে: সে শাস্তি একবার আসে, তারপর আবার আসে।"
          },
          {
            "en": "The third ground is the verse just after. At-Tabari says that wa-huwa al-Ghafur al-Wadud, and He is the Forgiving, the Loving, supports his reading further, since it shows that what stands before it is a report of His punishment and the severity of His penalty. He does not spell the step out. Our own guess, not his words, is that pardon is named because punishment has just been spoken of. All three grounds are of one kind: they come from the verses around 85:13, and none rests on what the two verbs mean by themselves.",
            "bn": "তৃতীয় কারণ ঠিক পরের আয়াত। তাবারী বলেন, ওয়া হুওয়াল গাফূরুল ওয়াদূদ, আর তিনিই ক্ষমাশীল, প্রেমময়, এ কথাটি তাঁর ব্যাখ্যাকে আরও মজবুত করে। কারণ এতে বোঝা যায়, এর আগে যা বলা হয়েছে তা আল্লাহর আযাব আর কঠিন সাজার খবর। কীভাবে বোঝা যায়, তিনি তা ভেঙে বলেন না। আমাদের নিজের অনুমান, তাঁর কথা নয়: এইমাত্র শাস্তির কথা হলো বলেই এখানে ক্ষমার নাম আসে। তিনটি কারণই এক জাতের। সবগুলো এসেছে ৮৫:১৩ আয়াতের আশপাশ থেকে, ক্রিয়া দুটির নিজস্ব অর্থ থেকে একটিও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "With None to Resist",
          "bn": "যে শক্তির সামনে বাধা নেই"
        },
        "p": [
          {
            "en": "Those who supply the creation can also connect the verse with the seizing, by another road. Ibn Kathir explains: min quwwatihi wa-qudratihi at-tammah, it is from His complete strength and power that He begins the creation and returns it as He began it, with none to hinder and none to resist. On 85:12 he had just called Him the possessor of power, for whom whatever He wills comes to be in the blink of an eye or nearer. The abridged English joins the two comments with the word thus.",
            "bn": "যাঁরা সৃষ্টির কথা ধরেন, তাঁরাও আয়াতটিকে পাকড়াওয়ের সঙ্গে মেলাতে পারেন, তবে অন্য পথে। ইবন কাসীর বলেন, মিন কুওয়াতিহি ওয়া কুদরাতিহিত তাম্মাহ: তাঁর পূর্ণ শক্তি ও ক্ষমতার বলেই তিনি সৃষ্টির সূচনা করেন, আর যেমন শুরু করেছিলেন তেমনি তা ফিরিয়ে আনেন। ঠেকানোর কেউ নেই, বাধা দেওয়ারও কেউ নেই। এর ঠিক আগে ৮৫:১২ আয়াতে তিনি আল্লাহকে বলেছেন মহাশক্তিধর, যিনি যা চান তা চোখের পলকে বা তারও আগে হয়ে যায়। সংক্ষিপ্ত ইংরেজি সংস্করণ দুই মন্তব্যকে জুড়ে দেয় thus শব্দ দিয়ে, মানে তাই।"
          },
          {
            "en": "Read this way, 85:13 does not describe the severe seizing; it shows whose seizing it is. He who made people when they were not there, and will raise them when they are gone, does not have a grip that can be slipped. That last step is our own reflection on Ibn Kathir's order, not a sentence of his. He does not answer at-Tabari's argument here. Al-Qurtubi, who reports both views, says only which has most of the scholars and which at-Tabari chose. The difference is left standing in this article too.",
            "bn": "এভাবে পড়লে ৮৫:১৩ সেই কঠিন পাকড়াওয়ের বর্ণনা নয়, পাকড়াওটা কার তার পরিচয়। মানুষ যখন ছিল না তখন যিনি তাদের বানিয়েছেন, আর যখন থাকবে না তখন যিনি আবার ওঠাবেন, তাঁর পাকড়াও থেকে ফসকে যাওয়ার উপায় নেই। শেষ কথাটুকু ইবন কাসীরের সাজানো ধারা দেখে আমাদের নিজের ভাবনা, তাঁর বাক্য নয়। তাবারীর যুক্তির জবাব তিনি এখানে দেন না। কুরতুবী দুটি মতই তুলে ধরেন, আর শুধু জানান কোনটি অধিকাংশ আলেমের আর কোনটি তাবারীর পছন্দ। এ আলোচনাতেও মতভেদটি যেমন আছে তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Partner in Either Act",
          "bn": "দুই কাজেই তিনি একা"
        },
        "p": [
          {
            "en": "As-Sa'di's comment is a single line: huwa al-munfarid bi-ibda' al-khalq wa-i'adatih, fa-la musharika lahu fi dhalik. He alone begins the creation and returns it, and no one shares in that with Him. Ibn Kathir says that nobody can prevent the act; as-Sa'di says that nobody takes part in it. The first remark is about opposition, the second about partnership. As-Sa'di does not say which word of the verse he has in mind. Our own observation is that its words for He, given twice before any verb, point the same way.",
            "bn": "সা'দীর মন্তব্য মাত্র এক লাইনের: হুওয়াল মুনফারিদু বিইবদাইল খালকি ওয়া ইআদাতিহ, ফালা মুশারিকা লাহু ফী যালিক। সৃষ্টির সূচনা আর তা ফিরিয়ে আনা, দুটোই তিনি একা করেন, এতে তাঁর কোনো শরিক নেই। ইবন কাসীর বলেন, এ কাজ ঠেকানোর কেউ নেই। সা'দী বলেন, এ কাজে অংশ নেওয়ারও কেউ নেই। প্রথম কথাটি বিরোধিতা নিয়ে, দ্বিতীয়টি শরিকানা নিয়ে। আয়াতের কোন শব্দ থেকে কথাটা নিয়েছেন, সা'দী তা বলেননি। আমাদের নিজের পর্যবেক্ষণ হলো, কোনো ক্রিয়া আসার আগেই আয়াতে দুবার তাঁর কথা এসেছে, আর তা একই দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wonder 'Ikrimah Reports",
          "bn": "ইকরিমার বর্ণনায় কাফিরদের বিস্ময়"
        },
        "p": [
          {
            "en": "Al-Qurtubi places another report between the two views. 'Ikrimah said: the disbelievers wondered at Allah's giving life to the dead. Al-Qurtubi adds nothing to it, and does not say that this verse came down because of it. Set where it is, it suits the creation reading, since it shows people who found the second of the two verbs hard to accept. The reflection on 30:27 also meets a report of this wonder, and tells how the first making answers it; that argument is left there.",
            "bn": "দুই মতের মাঝখানে কুরতুবী আরেকটি বর্ণনা রাখেন। ইকরিমা বলেন, আল্লাহ যে মৃতদের জীবন দেন, তাতে কাফিররা অবাক হয়েছিল। কুরতুবী এর সঙ্গে কিছু যোগ করেন না, এ কারণে আয়াতটি নাযিল হয়েছে এমনও বলেন না। যে জায়গায় কথাটি বসেছে, তাতে তা সৃষ্টির ব্যাখ্যার সঙ্গেই মেলে, কারণ দুই ক্রিয়ার দ্বিতীয়টি মেনে নিতেই এদের কষ্ট হচ্ছিল। এই বিস্ময়ের বর্ণনা ৩০:২৭ আয়াতের আলোচনাতেও আছে। প্রথমবারের সৃষ্টি কীভাবে তার জবাব হয়, সে যুক্তি সেখানেই থাকল।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, and none names an occasion for its revelation. So whoever is asked what 85:13 means can answer honestly in two parts. Most scholars, by al-Qurtubi's account, say the creation, first made and then raised. Ibn Abbas (RA), as reported, and at-Tabari after him say the punishment, first in this world and then in the next.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি, নাযিল হওয়ার কোনো উপলক্ষও বলেনি। তাই কেউ ৮৫:১৩ আয়াতের অর্থ জানতে চাইলে সৎ উত্তরটা দুই ভাগে দিতে হয়। কুরতুবীর ভাষ্যে অধিকাংশ আলেম বলেন সৃষ্টির কথা: প্রথমে বানানো, পরে আবার ওঠানো। আর বর্ণনা অনুযায়ী ইবন আব্বাস (রাঃ), এবং তাঁর পথে তাবারী, বলেন শাস্তির কথা: প্রথমে দুনিয়ায়, পরে আখিরাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Not Ours to Aim",
          "bn": "যে হুঁশিয়ারি আমাদের হাতে নয়"
        },
        "p": [
          {
            "en": "The second reading needs a fence around it. At-Tabari ties the punishment to 85:10, where the Qur'an itself names the deed: tormenting believers and not repenting. On 85:12 he hears a warning to the Prophet's ﷺ own people, that what befell the people of the ditch could befall them. That warning is Allah's to give. When a fire, a flood or an illness strikes a person or a town today, this verse gives no one the right to call it the punishment begun.",
            "bn": "দ্বিতীয় ব্যাখ্যাটির চারপাশে একটা সীমারেখা দরকার। তাবারী শাস্তির কথাটা বাঁধেন ৮৫:১০ আয়াতের সঙ্গে, আর সেখানে অপরাধের নাম কুরআন নিজেই নিয়েছে: মুমিনদের উপর নির্যাতন, তারপর তওবা না করা। ৮৫:১২ আয়াতে তিনি শোনেন নবী ﷺ-এর নিজের কওমের প্রতি হুঁশিয়ারি: গর্তওয়ালাদের যা হয়েছিল, তাদেরও তা হতে পারে। এ হুঁশিয়ারি দেওয়ার মালিক আল্লাহ। আজ কোনো মানুষ বা শহরের উপর আগুন, বন্যা বা অসুখ নেমে এলে তাকে সেই শাস্তির শুরু বলার অধিকার এ আয়াত কাউকে দেয় না।"
          },
          {
            "en": "The verse describes what Allah does, and it licenses nothing against any living person or community. People caught in a disaster are owed help, not a verdict. The condition in 85:10, then did not repent, is also something no onlooker can settle for another: who has turned back, and with what heart, is known to Allah. And the words that follow at once are the Forgiving, the Loving. Whoever quotes 85:13 against others while leaving out its neighbour has not let the surah finish its sentence.",
            "bn": "আয়াতটি বলে আল্লাহ কী করেন। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। দুর্যোগে পড়া মানুষের পাওনা সাহায্য, রায় নয়। ৮৫:১০ আয়াতের শর্তটাও, তারপর তারা তওবা করেনি, বাইরে থেকে দেখে অন্যের বেলায় বলে দেওয়ার মতো কিছু নয়। কে ফিরে এসেছে, কেমন মন নিয়ে এসেছে, তা আল্লাহই জানেন। আর ঠিক পরের কথাগুলোই হলো ক্ষমাশীল, প্রেমময়। যে অন্যের বিরুদ্ধে ৮৫:১৩ শোনায় অথচ পাশের আয়াতটি বাদ দেয়, সে সূরাকে তার কথা শেষ করতে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lies Between the Verbs",
          "bn": "দুই ক্রিয়ার মাঝখানে যা আছে"
        },
        "p": [
          {
            "en": "For a reader the two readings ask different things. If the verse speaks of the creation, it speaks of the reader too: begun without being asked, and to be returned. The life now being lived is the first of two, and He who gave this will also give the second. A person grieving at a graveside can hold on to the second verb. So can someone who feels that the best years were wasted, for a return is still ahead, and it can be prepared for.",
            "bn": "পাঠকের কাছে দুই ব্যাখ্যার চাওয়া দুই রকম। আয়াতটি যদি সৃষ্টির কথা বলে, তবে পাঠকের কথাও বলে: না চাইতেই যার শুরু হয়েছে, আর যাকে আবার ফিরিয়ে আনা হবে। এখন যে জীবন চলছে তা দুই জীবনের প্রথমটি। এটি যিনি দিয়েছেন, পরেরটিও তিনিই দেবেন। কবরের পাশে দাঁড়িয়ে যে কাঁদছে, সে দ্বিতীয় ক্রিয়াটি আঁকড়ে ধরতে পারে। যার মনে হয় জীবনের সেরা বছরগুলো নষ্ট হয়ে গেছে, সে-ও পারে। কারণ ফেরা এখনো সামনে, আর তার জন্য তৈরি হওয়ার সুযোগ আছে।"
          },
          {
            "en": "If the verse speaks of the punishment, it asks what harm has been begun and left without repentance. A wrong can be over for the person who did it and not over before Allah. On either reading, the beginning is His and the return is His. What is left in a servant's hands lies between the two verbs: this day, the people met in it, the apology still owed. The next verse opens with pardon, and the reflection on 85:14 tells whom that pardon reaches.",
            "bn": "আর আয়াতটি যদি শাস্তির কথা বলে, তবে প্রশ্ন হলো, কোন ক্ষতি শুরু করে তওবা ছাড়াই ফেলে রাখা হয়েছে? যে অন্যায় করেছে তার কাছে ব্যাপারটা চুকে যেতে পারে, অথচ আল্লাহর কাছে চুকে যায়নি। যে ব্যাখ্যাই ধরি, শুরু তাঁর, ফেরানোও তাঁর। বান্দার হাতে থাকে দুই ক্রিয়ার মাঝখানের সময়টুকু: আজকের দিন, আজ যাদের সঙ্গে দেখা, যে মাফ চাওয়া এখনো বাকি। পরের আয়াত শুরু হয় ক্ষমা দিয়ে। সে ক্ষমা কার কাছে পৌঁছায়, তা আছে ৮৫:১৪ আয়াতের আলোচনায়।"
          }
        ]
      }
    ]
  },
  "85:14": {
    "sections": [
      {
        "h": {
          "en": "Two Names, Three Words",
          "bn": "তিন শব্দে দুই নাম"
        },
        "p": [
          {
            "en": "Wa huwa-l-Ghafuru-l-Wadud: and He is the Forgiving, the Loving. Three Arabic words, and two of them are names of Allah set side by side. The verse opens with wa huwa, and He, the pronoun already carried by 85:13: it is He who originates and repeats. So the subject never changes across this run of verses. The Lord whose grip is severe, who begins creation and brings it back, is now named al-Ghafur and al-Wadud. The commentators on this verse spend most of their words on the second name.",
            "bn": "ওয়া হুওয়াল গাফূরুল ওয়াদূদ: আর তিনিই ক্ষমাশীল, প্রেমময়। আরবিতে মাত্র তিনটি শব্দ, তার দুটিই আল্লাহর নাম, পাশাপাশি বসানো। আয়াত শুরু হয় ওয়া হুওয়া দিয়ে, মানে আর তিনি। এই সর্বনাম আগেই এসেছে ৮৫:১৩ আয়াতে: তিনিই প্রথমবার সৃষ্টি করেন, আবার ফিরিয়ে আনেন। তাই এই কয়েকটি আয়াত জুড়ে কর্তা একবারও বদলায় না। যাঁর পাকড়াও কঠিন, যিনি সৃষ্টির সূচনা করেন আর তা আবার ফিরিয়ে আনেন, তাঁকেই এখন ডাকা হচ্ছে আল-গাফূর ও আল-ওয়াদূদ নামে। তাফসীরকারেরা এখানে বেশির ভাগ কথা বলেছেন দ্বিতীয় নামটি নিয়ে।"
          },
          {
            "en": "Al-Wadud is rare in the Qur'an. A search of the Arabic text finds wadud in one other verse only, 11:90, where Shu'ayb (AS) tells his people to ask their Lord's forgiveness and then repent to Him, for my Lord is Merciful and Loving. The commentators explain the name from wudd and mawadda, affection, and as-Sa'di defines mawadda here as pure love, al-mahabba as-safiya. Who loves whom in this name, and in what sense, is a question they answer in more than one way, and the sections below keep their answers apart.",
            "bn": "কুরআনে আল-ওয়াদূদ শব্দটি বিরল। আরবি পাঠে খুঁজলে ওয়াদূদ পাওয়া যায় আর মাত্র একটি আয়াতে, ১১:৯০। সেখানে শুআইব (আঃ) তাঁর কওমকে বলছেন, তোমাদের রবের কাছে ক্ষমা চাও, তারপর তাঁর দিকে তওবা করো, নিশ্চয়ই আমার রব পরম দয়ালু, প্রেমময়। তাফসীরকারেরা নামটি বোঝান উদ্দ ও মাওয়াদ্দাহ, অর্থাৎ ভালোবাসা ও অনুরাগ দিয়ে। সা'দী এখানে মাওয়াদ্দাহর সংজ্ঞা দেন খাঁটি ভালোবাসা, আল-মাহাব্বাতুস সাফিয়াহ। এই নামে কে কাকে ভালোবাসেন, আর কোন অর্থে, তার উত্তর তাঁরা দেন একাধিকভাবে। নিচের অংশগুলো সেই উত্তরগুলো আলাদা আলাদা রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grip, Then the Pardon",
          "bn": "কঠিন পাকড়াও, তারপর ক্ষমা"
        },
        "p": [
          {
            "en": "The verse stands inside five short verses about Allah, 85:12 to 85:16, which the Muyassar paraphrases as a single unit. In its words: the vengeance of your Lord on His enemies, and His punishment of them, is great and severe; He begins creation and then returns it; He is the Forgiving for whoever repents, abundant in affection and love for His awliya', His friends; Owner of the Throne, the Glorious, who has reached the utmost in bounty and generosity; doer of what He wills, and nothing He wills is withheld from Him.",
            "bn": "আয়াতটি আল্লাহ সম্পর্কে পাঁচটি ছোট আয়াতের মাঝখানে, ৮৫:১২ থেকে ৮৫:১৬। মুয়াসসার এই পাঁচটিকে এক টানে ব্যাখ্যা করে। তার ভাষায়: শত্রুদের উপর তোমার রবের প্রতিশোধ আর তাদের দেওয়া শাস্তি অতি বড়, অতি কঠিন। তিনি সৃষ্টির সূচনা করেন, তারপর তা ফিরিয়ে আনেন। যে তওবা করে তার জন্য তিনি ক্ষমাশীল, আর তাঁর আউলিয়া, অর্থাৎ বন্ধুদের প্রতি তাঁর অনুরাগ ও ভালোবাসা অফুরান। তিনি আরশের মালিক, মহিমান্বিত, দয়া ও মহানুভবতায় যিনি চূড়ান্ত সীমায় পৌঁছেছেন। যা চান তা-ই করেন, তাঁর চাওয়া কোনো কিছুই তাঁকে এড়াতে পারে না।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, reads the same sequence. The severe seizing of 85:12 is His punishment and vengeance upon His enemies who rejected His messengers and opposed His command. 85:13 shows His perfect strength: He begins creation and repeats it just as He began it, without opposition or resistance. Then, at this verse, He forgives the sin of whoever repents to Him and humbles himself before Him. Neither commentator thins out the severity to make room for the forgiveness. Each states both, and each says whom it is for.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও ধারাটি একইভাবে পড়ে। ৮৫:১২ আয়াতের কঠিন পাকড়াও হলো তাঁর সেই শত্রুদের উপর শাস্তি ও প্রতিশোধ, যারা তাঁর রাসূলদের অস্বীকার করেছে আর তাঁর আদেশের বিরোধিতা করেছে। ৮৫:১৩ আয়াত দেখায় তাঁর পূর্ণ শক্তি: তিনি সৃষ্টির সূচনা করেন, তারপর যেমন শুরু করেছিলেন তেমনি আবার তা ফিরিয়ে আনেন, কেউ বাধা দিতে পারে না। তারপর এই আয়াতে: যে তাঁর দিকে তওবা করে আর তাঁর সামনে বিনীত হয়, তিনি তার গুনাহ মাফ করেন। দুজনের কেউই ক্ষমার জায়গা করতে কঠোরতাকে হালকা করেননি। দুটোই বলেছেন, আর কোনটা কার জন্য তা-ও বলেছেন।"
          },
          {
            "en": "On the verses after it, Ibn Kathir explains Owner of the Throne as Owner of the mighty Throne that is above all of creation. He notes that al-Majid in 85:15 is recited in two ways: with a dhamma, as a description of the Lord, or with a kasra, as a description of the Throne, and he says both meanings are correct. On 85:16 he writes that whatever He wants He does, and there is no one who can counter His ruling. The two names of 85:14 are spoken from inside that majesty, not apart from it.",
            "bn": "পরের আয়াতগুলোর ব্যাখ্যায় ইবন কাসীর বলেন, আরশের মালিক মানে সেই বিশাল আরশের মালিক, যা সমস্ত সৃষ্টির উপরে। তিনি জানান, ৮৫:১৫ আয়াতের আল-মাজীদ শব্দটি দুইভাবে পড়া হয়েছে। শেষ অক্ষরে পেশ দিয়ে পড়লে এটি রবের গুণ, যের দিয়ে পড়লে আরশের গুণ। তাঁর মতে দুটি অর্থই সঠিক। ৮৫:১৬ আয়াতে তিনি লেখেন, তিনি যা চান তা-ই করেন, তাঁর ফয়সালা উল্টে দেওয়ার কেউ নেই। ৮৫:১৪ আয়াতের নাম দুটি তাই এই মহিমার ভেতর থেকেই উচ্চারিত, তার বাইরে থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Forgiveness Reaches",
          "bn": "ক্ষমা কার কাছে পৌঁছায়"
        },
        "p": [
          {
            "en": "On al-Ghafur, most of the commentators tie the name to repentance. At-Tabari: He is the possessor of forgiveness for whoever repents to Him of his sins, and he adds that the people of interpretation said the same. Ibn Kathir: He forgives the sin of whoever repents to Him and humbles himself before Him, whatever that sin may be. As-Sa'di: He forgives all sins for whoever repents, and pardons evil deeds for whoever asks His forgiveness and turns back. The Muyassar, briefly: the Forgiving for whoever repents.",
            "bn": "আল-গাফূর নামের ব্যাখ্যায় বেশির ভাগ তাফসীরকার নামটিকে তওবার সঙ্গে বাঁধেন। তাবারী বলেন, যে তার গুনাহ থেকে তাঁর দিকে তওবা করে, তার জন্য তিনি মাগফিরাতের মালিক। সঙ্গে জানান, তাফসীরের আলেমরাও এমনটাই বলেছেন। ইবন কাসীর বলেন, যে তাঁর দিকে তওবা করে আর তাঁর সামনে নত হয়, তার গুনাহ যেমনই হোক, তিনি মাফ করেন। সা'দীর ভাষায়, যে তওবা করে তার সব গুনাহ তিনি মাফ করেন, আর যে ইস্তিগফার করে ফিরে আসে তার মন্দ কাজগুলো ক্ষমা করে দেন। মুয়াসসার সংক্ষেপে বলে: যে তওবা করে তার জন্য ক্ষমাশীল।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi frame the name by its people rather than by the act. Al-Qurtubi glosses al-Ghafur as as-Sattur, He who covers the sins of His believing servants and does not disgrace them by those sins. Al-Baghawi has simply: forgiving of the sins of the believers. Neither contradicts the first group, but the picture shifts. In the first reading, forgiveness answers the servant's turning back; in al-Qurtubi's, it is also a covering, a sin kept out of sight so that the believer is not shamed by it.",
            "bn": "কুরতুবী ও বাগাভী নামটি ব্যাখ্যা করেন কাজ দিয়ে নয়, মানুষ দিয়ে। কুরতুবী আল-গাফূরের অর্থ করেন আস-সাত্তূর: যিনি তাঁর মুমিন বান্দাদের গুনাহ ঢেকে রাখেন, সেই গুনাহ দিয়ে তাদের লজ্জিত করেন না। বাগাভী শুধু বলেন: মুমিনদের গুনাহ ক্ষমাকারী। প্রথম দলের সঙ্গে এর কোনো বিরোধ নেই, তবে ছবিটা একটু বদলে যায়। এক ব্যাখ্যায় ক্ষমা হলো বান্দার ফিরে আসার জবাব। কুরতুবীর ব্যাখ্যায় তা আড়ালও বটে: গুনাহটা চোখের আড়ালে রাখা হয়, যাতে মুমিনকে তার জন্য অপমানিত হতে না হয়।"
          },
          {
            "en": "At-Tabari's sentence goes one step further and binds the two names to one person. He is the possessor of forgiveness for whoever repents to Him of his sins, he writes, wa dhu-l-mahabbati lah, and the possessor of love for him. The pronoun points back to the same repenting servant. In at-Tabari's reading, then, the one who turns back does not receive pardon from al-Ghafur and something lesser from al-Wadud. The forgiveness and the love are given to the same man.",
            "bn": "তাবারীর বাক্য আরও এক ধাপ এগিয়ে নাম দুটিকে একই মানুষের সঙ্গে জুড়ে দেয়। তিনি লেখেন, যে তার গুনাহ থেকে তাঁর দিকে তওবা করে, তার জন্য তিনি মাগফিরাতের মালিক, ওয়া যুল মাহাব্বাতি লাহু, আর তার প্রতি ভালোবাসারও মালিক। লাহু, অর্থাৎ তার প্রতি, ফিরে যায় সেই তওবাকারী বান্দার দিকেই। তাবারীর পাঠে তাই যে ফিরে আসে, সে আল-গাফূরের কাছ থেকে ক্ষমা পায় আর আল-ওয়াদূদের কাছ থেকে কম কিছু পায়, এমন নয়। ক্ষমা আর ভালোবাসা দুটোই পায় সে একাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Loving, or Loved",
          "bn": "যিনি ভালোবাসেন, যাঁকে ভালোবাসা হয়"
        },
        "p": [
          {
            "en": "The first reading makes al-Wadud the One who loves. At-Tabari gives it from Ibn Abbas (RA), through Ali ibn Abi Talha: al-Wadud means al-Habib. Ibn Kathir reports the same from Ibn Abbas and others, and the abridged English renders it the Loving. Al-Qurtubi: al-Muhibb li-awliya'ih, the One who loves His friends. Al-Baghawi: al-Muhibb lahum, the One who loves them, meaning the believers just named. The Muyassar, as already quoted, makes Him abundant in affection and love for His awliya'.",
            "bn": "প্রথম পাঠে আল-ওয়াদূদ তিনি, যিনি ভালোবাসেন। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: আল-ওয়াদূদ মানে আল-হাবীব। ইবন কাসীরও ইবন আব্বাস (রাঃ) ও অন্যদের থেকে একই কথা জানান, আর তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ এর অনুবাদ করে the Loving, অর্থাৎ যিনি ভালোবাসেন। কুরতুবী বলেন আল-মুহিব্বু লি-আউলিয়াইহি: যিনি তাঁর বন্ধুদের ভালোবাসেন। বাগাভী বলেন আল-মুহিব্বু লাহুম: যিনি তাদের, মানে সদ্য উল্লেখিত মুমিনদের ভালোবাসেন। মুয়াসসার, আগেই যেমন এসেছে, বলে তাঁর আউলিয়ার প্রতি তাঁর অনুরাগ ও ভালোবাসা অফুরান।"
          },
          {
            "en": "Al-Qurtubi records from Mujahid that al-Wadud is al-Wadd li-awliya'ih, the One who holds His friends dear, and labels the form fa'ul in the sense of fa'il: the pattern carries the meaning of the doer. Then, under the words it is said, he gives the other direction: wadud in the sense of mawdud, loved, like rakub and halub, a mount that is ridden and a beast that is milked. On that reading His righteous servants love Him. Al-Baghawi gives the same reading, also as it is said, with the same two examples.",
            "bn": "কুরতুবী মুজাহিদ থেকে আনেন: আল-ওয়াদূদ হলেন আল-ওয়াদ্দু লি-আউলিয়াইহি, যিনি তাঁর বন্ধুদের প্রিয় জ্ঞান করেন। শব্দগঠন নিয়ে তিনি বলেন, এটি ফাঊল ছাঁচ, কিন্তু অর্থ ফাঈলের, অর্থাৎ কর্তার। এরপর 'বলা হয়' বলে তিনি উল্টো দিকটি আনেন। ওয়াদূদ মানে মাওদূদ, যাঁকে ভালোবাসা হয়। যেমন রাকূব মানে যে বাহনে চড়া হয়, আর হালূব মানে যে পশুর দুধ দোয়ানো হয়। এই পাঠে তাঁর নেক বান্দারা তাঁকে ভালোবাসে। বাগাভীও এ পাঠ আনেন 'বলা হয়' বলে, একই দুই দৃষ্টান্ত দিয়ে।"
          },
          {
            "en": "As-Sa'di holds both directions in one passage. He opens with al-Wadud as the One whom His beloved ones love, with a love that nothing resembles. A few lines later he says that He, exalted, is al-Wadud, al-Wadd to His beloved ones, and quotes 5:54: He loves them and they love Him. Two readings are reported by name, and as-Sa'di gathers both under the one word. Al-Qurtubi and al-Baghawi set the loving reading first and the loved one under it is said; the article keeps that order and chooses neither.",
            "bn": "সা'দী এক অনুচ্ছেদেই দুই দিক ধরে রাখেন। শুরুতে বলেন, আল-ওয়াদূদ তিনি, যাঁকে তাঁর প্রিয়জনেরা এমন ভালোবাসায় ভালোবাসে, যার তুলনা কিছুতে নেই। কয়েক লাইন পরে বলেন, মহান আল্লাহ আল-ওয়াদূদ, তাঁর প্রিয়জনদের প্রতি আল-ওয়াদ্দ। প্রমাণ হিসেবে আনেন ৫:৫৪: তিনি তাদের ভালোবাসেন, তারাও তাঁকে ভালোবাসে। দুটি পাঠ নাম ধরে বর্ণিত, আর সা'দী একটি শব্দের নিচেই দুটিকে জড়ো করেছেন। কুরতুবী ও বাগাভী ভালোবাসেন অর্থটি আগে রাখেন, আর ভালোবাসা হয় অর্থটি আনেন 'বলা হয়' বলে। এই লেখা সেই ক্রম রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Early Glosses",
          "bn": "আরও কয়েকটি প্রাচীন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ibn Zayd glossed al-Wadud with a single word: ar-Rahim, the Merciful. At-Tabari reports it through Yunus and Ibn Wahb, and al-Qurtubi repeats it. Al-Qurtubi also brings, by ad-Dahhak from Ibn Abbas, a comparison drawn from ordinary life: al-Wadud loves as one of you loves his brother, with good news and affection. Here the name is explained by the warmth people already know between brothers, the kind that shows itself by bringing welcome news.",
            "bn": "ইবন যায়দ আল-ওয়াদূদের ব্যাখ্যা করেছেন এক শব্দে: আর-রাহীম, পরম দয়ালু। তাবারী এটি আনেন ইউনুস ও ইবন ওয়াহবের সূত্রে, কুরতুবীও তা উল্লেখ করেন। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে রোজকার জীবনের একটি তুলনাও আনেন: তোমাদের কেউ যেমন সুসংবাদ দিয়ে আর ভালোবাসা দিয়ে তার ভাইকে ভালোবাসে। এখানে নামটি বোঝানো হয়েছে ভাইয়ে ভাইয়ে চেনা সেই টান দিয়ে, যা প্রকাশ পায় খুশির খবর পৌঁছে দেওয়ার মধ্যে।"
          },
          {
            "en": "Two further glosses tie al-Wadud straight back to al-Ghafur. Al-Qurtubi reports from Ibn Abbas as well: al-Mutawaddid ila awliya'ih bi-l-maghfira, the One who shows His friends affection by forgiving them. Al-Baghawi gives the same wording under it is said, and adds another: He forgives, and loves to forgive. On these readings the second name is not a separate attribute set beside the first. The affection is expressed in the forgiving itself.",
            "bn": "আরও দুটি ব্যাখ্যা আল-ওয়াদূদকে সরাসরি আল-গাফূরের সঙ্গে বেঁধে দেয়। কুরতুবী ইবন আব্বাস (রাঃ) থেকেই আরেকটি কথা আনেন: আল-মুতাওয়াদ্দিদু ইলা আউলিয়াইহি বিল-মাগফিরাহ, যিনি ক্ষমা করার মধ্য দিয়ে তাঁর বন্ধুদের প্রতি ভালোবাসা দেখান। বাগাভী একই কথা আনেন 'বলা হয়' বলে, আর যোগ করেন আরেকটি: তিনি ক্ষমা করেন, আর ক্ষমা করতে ভালোবাসেন। এই পাঠে দ্বিতীয় নামটি প্রথমটির পাশে বসানো আলাদা কোনো গুণ নয়। ভালোবাসাটা প্রকাশ পায় ক্ষমার ভেতর দিয়েই।"
          },
          {
            "en": "Al-Qurtubi also records an unusual reading. Al-Mubarrad reported from the judge Isma'il ibn Ishaq that al-wadud is one who has no child, citing a line of poetry about a she-camel called wadud because she had no young to yearn for. The verse would then mean that He forgives His servants and has no son for whose sake He forgives them, so that His forgiveness is pure bounty, given with no recompense. Al-Qurtubi reports this with the poem and passes on without ranking it.",
            "bn": "কুরতুবী একটি ব্যতিক্রমী ব্যাখ্যাও লিখে রাখেন। মুবাররাদ কাজী ইসমাঈল ইবন ইসহাক থেকে বর্ণনা করেন যে ওয়াদূদ হলো সে, যার কোনো সন্তান নেই। প্রমাণ হিসেবে তিনি একটি কবিতার চরণ আনেন, যেখানে এক উটনীকে ওয়াদূদ বলা হয়েছে, কারণ তার এমন কোনো বাচ্চা নেই যার জন্য তার মন টানে। এই পাঠে আয়াতের অর্থ দাঁড়ায়: তিনি তাঁর বান্দাদের ক্ষমা করেন, অথচ তাঁর কোনো পুত্র নেই যার খাতিরে তিনি তাদের ক্ষমা করবেন। ফলে তাঁর ক্ষমা নিছক অনুগ্রহ, কোনো প্রতিদানের বিনিময়ে নয়। কুরতুবী কবিতাসহ কথাটি জানিয়ে এগিয়ে যান, কোনো মান নির্ধারণ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon That Restores Love",
          "bn": "যে ক্ষমা ভালোবাসা ফিরিয়ে দেয়"
        },
        "p": [
          {
            "en": "As-Sa'di dwells on the love that servants hold for Allah. As nothing resembles Him in the attributes of majesty and beauty, in meanings and in acts, he writes, so love of Him in the hearts of the elect of His creation resembles no other kind of love. For that reason it is the root of 'ubudiyya, servanthood: the love that comes before every other love and prevails over them. And any other love that does not follow it becomes, in his words, a torment for those who hold it.",
            "bn": "বান্দার অন্তরে আল্লাহর প্রতি যে ভালোবাসা, সা'দী তা নিয়ে থামেন। তিনি লেখেন, মহিমা ও সৌন্দর্যের গুণে, অর্থে ও কাজে যেমন কোনো কিছু তাঁর মতো নয়, তেমনি তাঁর বিশেষ বান্দাদের অন্তরে তাঁর প্রতি ভালোবাসাও অন্য কোনো ভালোবাসার মতো নয়। এ কারণেই এই ভালোবাসা উবূদিয়্যাত, অর্থাৎ বন্দেগির মূল। এটি সব ভালোবাসার আগে আসে, আর সবগুলোকে ছাপিয়ে যায়। তাঁর ভাষায়, অন্য কোনো ভালোবাসা যদি এর অনুগামী না হয়, তবে তা ধারণকারীর জন্য আজাব হয়ে দাঁড়ায়।"
          },
          {
            "en": "Then he names what he calls a subtle secret: al-Wadud is joined to al-Ghafur to show that when people of sin repent to Allah and turn back, He forgives their sins and loves them. He names the view he rejects, without naming who held it: it should not be said that their sins are forgiven but affection does not return to them, as some who erred have said. The disagreement is as-Sa'di's, reported in his words, and the verse is his evidence for his side of it.",
            "bn": "তারপর তিনি একটি সূক্ষ্ম রহস্যের কথা বলেন। আল-ওয়াদূদকে আল-গাফূরের সঙ্গে জোড়া হয়েছে এটা দেখাতে যে গুনাহগাররা যখন আল্লাহর দিকে তওবা করে ফিরে আসে, তিনি তাদের গুনাহ মাফ করেন এবং তাদের ভালোবাসেন। যে মত তিনি নাকচ করেন, তার কথাও বলেন, তবে কার মত তা বলেন না: এমন বলা চলে না যে তাদের গুনাহ মাফ হয় ঠিকই, কিন্তু ভালোবাসা আর ফেরে না, যেমনটা কিছু ভ্রান্ত লোক বলেছে। বিতর্কটি সা'দীর তোলা, এখানে তাঁর ভাষায় বর্ণিত। নিজের পক্ষে তিনি দলিল হিসেবে আনেন এই আয়াতকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rider Who Found His Camel",
          "bn": "হারানো উট ফিরে পেল যে"
        },
        "p": [
          {
            "en": "As-Sa'di backs his point with a narration he does not source: Allah is more joyful at His servant's repentance than a man whose mount, bearing his food and drink, strayed in a deadly waterless land, who lay down in a tree's shade to await death and found it standing at his head. That, he says, is the greatest joy one can measure. The wording matches a report that Muslim includes in his Sahih from Anas ibn Malik (RA). It does not mention 85:14; joining it to the verse is as-Sa'di's step.",
            "bn": "সা'দী নিজের কথার সমর্থনে একটি বর্ণনা আনেন, তবে সূত্র উল্লেখ করেন না। আল্লাহ তাঁর বান্দার তওবায় সেই লোকের চেয়েও বেশি খুশি হন, যার খাবার ও পানীয়ভরা বাহন এক প্রাণঘাতী পানিহীন প্রান্তরে হারিয়ে গিয়েছিল। মরার অপেক্ষায় সে গাছের ছায়ায় শুয়ে পড়েছিল, তারপর দেখল বাহনটি তার মাথার কাছে দাঁড়িয়ে। সা'দী বলেন, মাপা যায় এমন খুশির মধ্যে এটিই সবচেয়ে বড়। এই ভাষ্যের সঙ্গে মিলে যায় আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত একটি হাদীস, যা ইমাম মুসলিম তাঁর সহীহ গ্রন্থে এনেছেন। হাদীসটিতে ৮৫:১৪ আয়াতের উল্লেখ নেই। আয়াতের সঙ্গে একে জুড়েছেন সা'দী নিজে।"
          },
          {
            "en": "In Sahih Muslim 2747: Allah is more intensely joyful at the repentance of His servant, when he repents to Him, than one of you who was on his mount in a waterless land, and it broke loose from him, carrying his food and drink. He despaired of it, came to a tree and lay down in its shade, having given up on his mount. While he was like that, there it was, standing beside him. He took hold of its halter and said, from the intensity of his joy: O Allah, You are my servant and I am Your lord. He erred from the intensity of joy.",
            "bn": "সহীহ মুসলিম ২৭৪৭-এ হাদীসটির ভাষা এই: বান্দা যখন আল্লাহর দিকে তওবা করে, তার তওবায় আল্লাহ তোমাদের সেই লোকের চেয়েও বেশি খুশি হন, যে পানিহীন প্রান্তরে তার বাহনের পিঠে ছিল। বাহনটি তার হাত ফসকে পালিয়ে গেল, আর তার পিঠেই ছিল তার খাবার ও পানীয়। সে হাল ছেড়ে দিল। একটি গাছের কাছে এসে তার ছায়ায় শুয়ে পড়ল, বাহন ফিরে পাওয়ার আশা তখন আর নেই। এ অবস্থায় হঠাৎ দেখল, বাহনটি তার পাশে দাঁড়িয়ে। সে তার লাগাম ধরল, তারপর খুশির আতিশয্যে বলে উঠল: হে আল্লাহ, তুমি আমার বান্দা, আর আমি তোমার রব। খুশির আতিশয্যে সে ভুল বলে ফেলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Beside the Burning Ditch",
          "bn": "জ্বলন্ত খাদের পাশে উচ্চারিত"
        },
        "p": [
          {
            "en": "Four verses earlier, 85:10 promised Hell and the burning to those who persecuted the believing men and women, then did not repent. Ma'arif al-Qur'an, commenting on that verse, says the condition invites people to repent, and quotes al-Hasan through Ibn Kathir: look at Allah's compassion and benevolence; they burned His friends alive, yet He invites them towards repentance and forgiveness. The People of the Ditch in 85:4 to 85:10 are a condemned group of the past: the verses describe what the text describes, and license nothing against any living person or community.",
            "bn": "চারটি আয়াত আগে ৮৫:১০ বলেছে, যারা মুমিন নারী-পুরুষদের উপর নির্যাতন চালিয়েছে, তারপর তওবা করেনি, তাদের জন্য জাহান্নাম আর দহনের শাস্তি। মাআরিফুল কুরআন সেই আয়াতের আলোচনায় বলে, শর্তটা আসলে তওবার দাওয়াত। সেখানে ইবন কাসীরের সূত্রে হাসানের কথা আনা হয়েছে: আল্লাহর দয়া আর অনুগ্রহ দেখো। তারা তাঁর বন্ধুদের জীবন্ত পুড়িয়েছে, তবু তিনি তাদের তওবা ও ক্ষমার দিকে ডাকছেন। ৮৫:৪ থেকে ৮৫:১০ আয়াতের খাদওয়ালারা অতীতের এক অভিশপ্ত দল। আয়াতগুলো কেবল তা-ই বর্ণনা করে যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এগুলো দেয় না।"
          },
          {
            "en": "The surah opened at 85:1 with an oath by the sky of the buruj, and after the names it asks at 85:17 whether the story of the hosts has reached you, which Ibn Kathir reads as the affirmation of 85:12. Between the severe grip and the hosts it names stand three words. For a reader carrying an old wrong, the commentators' glosses leave a plain path: repent, and the One whose grip is severe is, in at-Tabari's words, the possessor of forgiveness for whoever repents, and the possessor of love for him.",
            "bn": "সূরাটি ৮৫:১ আয়াতে শুরু হয়েছিল বুরূজওয়ালা আকাশের শপথ দিয়ে। নাম দুটির পরে ৮৫:১৭ আয়াত প্রশ্ন করে, সৈন্যবাহিনীর খবর কি তোমার কাছে পৌঁছেছে? ইবন কাসীর একে ৮৫:১২ আয়াতের কথারই সমর্থন হিসেবে পড়েন। কঠিন পাকড়াও আর সেই বাহিনীর মাঝখানে দাঁড়িয়ে আছে এই তিনটি শব্দ। পুরোনো কোনো অন্যায়ের বোঝা যিনি বয়ে বেড়াচ্ছেন, তাঁর জন্য তাফসীরকারদের ব্যাখ্যা একটি সোজা পথ খুলে রাখে: তওবা করুন। যাঁর পাকড়াও কঠিন, তাবারীর ভাষায় তিনিই তওবাকারীর জন্য মাগফিরাতের মালিক, আর তার প্রতি ভালোবাসারও মালিক।"
          }
        ]
      }
    ]
  },
  "85:15": {
    "sections": [
      {
        "h": {
          "en": "The Run Reaches the Throne",
          "bn": "নামের ধারা পৌঁছায় আরশে"
        },
        "p": [
          {
            "en": "Dhu l-'arshi l-majid: Owner of the Throne, the Glorious. The verse is three Arabic words and has no verb. Dhu means possessor or owner, and it carries on the sentence begun in 85:14, wa huwa l-ghafuru l-wadud, and He is the Forgiving, the Loving; the same He is now named by what He owns. The short run that opened with the severity of your Lord's grip in 85:12 thus moves from punishment, to creation, to forgiveness and love, and now to the Throne, before it closes on His doing whatever He wills.",
            "bn": "যুল আরশিল মাজীদ: আরশের অধিপতি, মহিমাময়। আয়াতটি তিনটি আরবি শব্দের, কোনো ক্রিয়া নেই। যূ মানে যার কাছে কিছু আছে, মালিক। শব্দটা জুড়ে আছে ৮৫:১৪-এর বাক্যের সঙ্গে: ওয়া হুওয়াল গাফূরুল ওয়াদূদ, আর তিনি ক্ষমাশীল, প্রেমময়। যাঁকে সেখানে ক্ষমা আর ভালোবাসার নামে ডাকা হয়েছে, এখানে তাঁকেই চেনানো হচ্ছে তিনি যার মালিক তা দিয়ে। ৮৫:১২-তে যে ছোট ধারা শুরু হয়েছিল রবের কঠিন পাকড়াও দিয়ে, তা এগিয়েছে শাস্তি থেকে সৃষ্টিতে, সৃষ্টি থেকে ক্ষমা ও ভালোবাসায়। এবার তা পৌঁছাল আরশে। এরপর ধারাটা শেষ হবে এই কথায় যে, তিনি যা চান তা-ই করেন।"
          },
          {
            "en": "The Muyassar reads this run as a single unit, as the article on 85:14 sets out, and the run follows a hard story. The surah has told of believers thrown into a burning ditch for nothing but their faith, and of punishment for those who tormented them and then did not repent. 85:11 has promised gardens to those who believe and do good. Then the speech turns from what happens to people to who Allah is. Before the reader hears of Pharaoh and Thamud, he is told whose Throne stands over every earthly seat of rule.",
            "bn": "মুয়াসসার এই ধারাটিকে একটানা পড়ে, ৮৫:১৪-এর প্রবন্ধে তা বলা হয়েছে। ধারাটা আসে একটা কঠিন কাহিনির পরে। সূরা শুনিয়েছে সেই মুমিনদের কথা, শুধু ঈমানের অপরাধে যাদের জ্বলন্ত গর্তে ফেলা হয়েছিল। শুনিয়েছে নির্যাতনকারীদের শাস্তির কথাও, যদি তারা তওবা না করে। ৮৫:১১ ঈমান ও নেক আমলের মানুষদের জান্নাতের ওয়াদা দিয়েছে। এরপর কথার মোড় ঘোরে। মানুষের সঙ্গে কী ঘটে, সে আলোচনা থেকে আয়াত চলে যায় আল্লাহ কে, সেই পরিচয়ে। ফেরাউন ও সামূদের খবর শোনার আগেই পাঠক জেনে নেয়, দুনিয়ার সব শাসনের আসনের উপরে কার আরশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Majd in Other Words",
          "bn": "মাজদ, অন্যের ভাষায়"
        },
        "p": [
          {
            "en": "What is majd? At-Tabari answers with a gloss that changes a single word: dhu l-'arshi l-karim, Owner of the Throne, the Noble. He adds that the people of interpretation said the like, and he cites a report for it, through his chain from Ibn 'Abbas, who said of al-majid simply: al-karim, the noble. Notice what the gloss settles and what it leaves open. It tells us what the word means. It does not tell us what the word describes, the Throne or its Owner; that question comes in the next sections.",
            "bn": "মাজদ কী? তাবারী উত্তর দেন এমন ব্যাখ্যায়, যেখানে শুধু একটা শব্দ বদলে যায়: যুল আরশিল কারীম, আরশের অধিপতি, মহানুভব। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনই বলেছেন। প্রমাণ হিসেবে আনেন একটি বর্ণনা, নিজের সনদে ইবন আব্বাস (রাঃ) থেকে। আল-মাজীদ সম্পর্কে তিনি ছোট্ট করে বলেছেন: আল-কারীম, মহানুভব। খেয়াল করুন, এ ব্যাখ্যা কী মীমাংসা করে আর কী খোলা রাখে। শব্দটার মানে কী, তা জানা গেল। কিন্তু শব্দটা কার বিশেষণ, আরশের নাকি আরশের মালিকের, সে প্রশ্নের জবাব এখানে নেই। সে আলোচনা পরের অংশগুলোতে।"
          },
          {
            "en": "Others widen the gloss. The Muyassar describes al-majid as He who has reached the utmost in bounty and generosity, alladhi balagha l-muntaha fi l-fadli wa l-karam. As-Sa'di defines majd as sa'at al-awsafi wa 'azamatuha, the breadth and greatness of the attributes. The first wording leans on giving; the second on the attributes themselves. They are set down here side by side, as their authors give them, and neither author argues against the other. Both definitions, notably, are given for Allah's majd alone, and neither of them names the Throne.",
            "bn": "অন্যরা ব্যাখ্যাটা আরও প্রশস্ত করেন। মুয়াসসারের ভাষায় আল-মাজীদ তিনি, যিনি দয়া ও দানশীলতায় চূড়ান্ত সীমায় পৌঁছেছেন: আল্লাযী বালাগাল মুনতাহা ফিল ফাদলি ওয়াল কারাম। সা'দী মাজদের সংজ্ঞা দেন এভাবে: সা'আতুল আওসাফি ওয়া আযামাতুহা, গুণাবলির প্রশস্ততা ও বিশালতা। প্রথম কথাটির ঝোঁক দানের দিকে, দ্বিতীয়টির ঝোঁক গুণাবলির দিকে। দুটোই এখানে পাশাপাশি রাখা হলো, যেভাবে লেখকেরা লিখেছেন। কেউ কারও বিরুদ্ধে যুক্তি দেননি। লক্ষ করার মতো ব্যাপার, দুটি সংজ্ঞাই দেওয়া হয়েছে আল্লাহর মাজদের বেলায়, কোনোটিতেই আরশের নাম নেই।"
          },
          {
            "en": "Al-Qurtubi turns to the speech of the Arabs. They say: fi kulli shajarin nar, wa-stamjada l-markhu wa l-'afar, in every tree there is fire, and the markh and the 'afar have the most of it. Istamjada comes from the same root as majd, and he explains it here as the two trees reaching the utmost in it, so that fire is kindled from them. In the proverb, then, the word means having so much of a thing that others take from it. The same idea of the utmost returns below, in the reason al-Qurtubi gives for a reading.",
            "bn": "কুরতুবী ফিরে যান আরবদের মুখের কথায়। তারা বলে: ফী কুল্লি শাজারিন নার, ওয়াসতামজাদাল মারখু ওয়াল আফার। প্রতিটি গাছেই আগুন আছে, তবে মারখ আর আফার গাছে তা সবচেয়ে বেশি। ইসতামজাদা শব্দটা মাজদের ধাতু থেকেই এসেছে। কুরতুবীর ব্যাখ্যায় এর মানে, গাছ দুটি আগুনে চূড়ান্ত সীমায় পৌঁছেছে, এতটাই যে তাদের থেকে আগুন জ্বালিয়ে নেওয়া যায়। প্রবাদটিতে তাহলে শব্দের অর্থ দাঁড়ায়: কোনো জিনিস এত বেশি থাকা যে অন্যরাও তা থেকে নিতে পারে। চূড়ান্ত সীমার এই ধারণা সামনে আবার আসবে, একটি কিরাআতের পক্ষে কুরতুবী যে কারণ দেখান, সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Damma or Kasra",
          "bn": "শেষ হরকত: পেশ না যের"
        },
        "p": [
          {
            "en": "The last word ends differently in the two readings. With a damma, al-majidu, it is nominative and describes the Owner: Owner of the Throne, the Glorious. With a kasra, al-majidi, it is genitive and describes the Throne: Owner of the glorious Throne. Every commentary consulted here records both and explains each vowel the same way. Where they differ, slightly, is in naming the readers. At-Tabari gives the damma to the general readers of Madina, Makka and Basra and to some of the Kufans, and the kasra to the general readers of Kufa.",
            "bn": "শেষ শব্দটির শেষ অক্ষরে দুই কিরাআতে দুই রকম হরকত। পেশ দিয়ে পড়লে, আল-মাজীদু, শব্দটা কর্তৃকারকে, তখন তা মালিকের গুণ: আরশের অধিপতি, যিনি মহিমাময়। যের দিয়ে পড়লে, আল-মাজীদি, শব্দটা সম্বন্ধপদে, তখন তা আরশের গুণ: মহিমাময় আরশের অধিপতি। এখানে যত তাফসীর দেখা হয়েছে, সবগুলোতেই দুই কিরাআতের উল্লেখ আছে, আর প্রতিটি হরকতের ব্যাখ্যাও একই। সামান্য পার্থক্য শুধু কারিদের নাম বলায়। তাবারী পেশ দেন মদীনা, মক্কা ও বসরার সাধারণ কারিদের আর কূফার কিছু কারির নামে। যের দেন কূফার সাধারণ কারিদের নামে।"
          },
          {
            "en": "Al-Qurtubi says the Kufans except 'Asim read the kasra, and the rest the damma. Al-Baghawi names the kasra readers as Hamza and al-Kisa'i, and gives the damma to the others. By al-Qurtubi's account, then, 'Asim reads the damma, and the Arabic text shown with this verse carries it. At-Tabari closes the matter for himself: these are two known readings, and whichever of them a reciter follows, he is right. Ibn Kathir's word that both meanings are correct is given in the article on 85:14. None of these authors calls either vowel a mistake.",
            "bn": "কুরতুবী বলেন, আসিম ছাড়া কূফার কারিরা যের দিয়ে পড়েন, বাকিরা পেশ দিয়ে। বাগাভী যেরের কারি হিসেবে নাম নেন হামযা ও কিসাঈর, আর পেশ দেন অন্যদের নামে। কুরতুবীর হিসাবে তাহলে আসিম পড়েন পেশ দিয়ে, আর এ আয়াতের সঙ্গে যে আরবি পাঠ দেখানো হয়েছে, তাতেও পেশ। তাবারী নিজের দিক থেকে বিষয়টা মিটিয়ে দেন: এ দুটি পরিচিত কিরাআত, কারি যেটাই পড়ুন, তিনি সঠিক। ইবন কাসীর যে বলেছেন দুই অর্থই সঠিক, তা ৮৫:১৪-এর প্রবন্ধে আছে। এই লেখকদের কেউই কোনো হরকতকে ভুল বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Glory Is His",
          "bn": "মহিমা যখন রবের গুণ"
        },
        "p": [
          {
            "en": "Read with the damma, al-majid is a name of Allah set beside al-ghafur and al-wadud from the verse before. Al-Qurtubi reports that Abu 'Ubayd and Abu Hatim chose this reading, and he gives their reason: li-anna l-majda huwa n-nihayatu fi l-karami wa l-fadl, because majd is the utmost in generosity and grace, and it is Allah, glorified is He, who is described by it. Their reason rests on the meaning of the word, not on grammar. It is the same sense of the utmost that the proverb of the fire-trees showed.",
            "bn": "পেশ দিয়ে পড়লে আল-মাজীদ আল্লাহর একটি নাম, আগের আয়াতের আল-গাফূর ও আল-ওয়াদূদের পাশেই বসানো। কুরতুবী জানান, আবূ উবাইদ ও আবূ হাতিম এই কিরাআতটি বেছে নিয়েছিলেন। তাঁদের কারণও তিনি বলেন: লি-আন্নাল মাজদা হুওয়ান নিহায়াতু ফিল কারামি ওয়াল ফাদল। অর্থাৎ মাজদ হলো দানশীলতা ও দয়ার চূড়ান্ত সীমা, আর পবিত্র আল্লাহই সেই গুণে গুণান্বিত। তাঁদের যুক্তি দাঁড়িয়ে আছে শব্দের অর্থের উপর, ব্যাকরণের উপর নয়। চূড়ান্ত সীমার এই অর্থই দেখা গিয়েছিল আগুনের গাছের প্রবাদে।"
          },
          {
            "en": "Al-Qurtubi does not leave the reason unqualified. He adds at once, wa in kana, even though Allah has described His Throne as karim, noble, at the end of al-Mu'minun, in 23:116. So a Throne can also bear a word of honour. As-Sa'di, for his part, ties his definition of majd, the breadth and greatness of the attributes, to this reading in particular: on the damma, he says, al-majid is an epithet of Allah. In his commentary, the description of the Throne's vastness is set under the other reading, which the next section takes up.",
            "bn": "কুরতুবী কারণটাকে শর্তহীন রেখে দেন না। সঙ্গে সঙ্গেই যোগ করেন: ওয়া ইন কানা, যদিও সূরা মুমিনূনের শেষে, ২৩:১১৬ আয়াতে, আল্লাহ তাঁর আরশকে কারীম, সম্মানিত বলেছেন। অর্থাৎ সম্মানের বিশেষণ আরশের উপরও বসতে পারে। সা'দী আবার মাজদের যে সংজ্ঞা দিয়েছেন, গুণাবলির প্রশস্ততা ও বিশালতা, সেটাকে বিশেষ করে এই কিরাআতের সঙ্গেই জুড়েছেন। তিনি বলেন, পেশের কিরাআতে আল-মাজীদ আল্লাহর গুণ। তাঁর তাফসীরে আরশের বিশালতার বর্ণনা রাখা হয়েছে অন্য কিরাআতের অধীনে। পরের অংশ সেই কিরাআত নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Glory Is the Throne's",
          "bn": "মহিমা যখন আরশের গুণ"
        },
        "p": [
          {
            "en": "Read with the kasra, al-majid describes the Throne. Al-Baghawi glosses al-'arsh here as as-sarir al-'azim, the mighty raised seat. He then gives, under the words wa qila, it is said, a fuller account: what is meant is the Throne's beauty, which is described with majd just as it is described with karam in 23:116, rabbu l-'arshi l-karim, Lord of the noble Throne. Majd here, on this view, means perfection, for the Throne is the most beautiful and most perfect of things. Because it comes as 'it is said', it is a view al-Baghawi reports, not a verdict he signs.",
            "bn": "যের দিয়ে পড়লে আল-মাজীদ আরশের বিশেষণ। বাগাভী এখানে আল-আরশের অর্থ বলেন আস-সারীরুল আযীম, বিশাল উঁচু আসন। এরপর 'ওয়া কীলা', অর্থাৎ 'বলা হয়েছে' বলে তিনি আরও খুলে বলেন। এখানে উদ্দেশ্য আরশের সৌন্দর্য। ২৩:১১৬ আয়াতে, রাব্বুল আরশিল কারীম, সম্মানিত আরশের রব, যেমন আরশকে কারাম দিয়ে বিশেষিত করা হয়েছে, এখানেও তেমনি মাজদ দিয়ে। এই মতে মাজদের অর্থ পূর্ণতা, কারণ আরশ সব কিছুর মধ্যে সবচেয়ে সুন্দর ও সবচেয়ে পূর্ণ। কথাটা যেহেতু 'বলা হয়েছে' দিয়ে এসেছে, তাই এটা বাগাভীর উদ্ধৃত একটি মত, তাঁর নিজের রায় নয়।"
          },
          {
            "en": "Al-Qurtubi records a second genitive option, again as wa qila: that al-majid is an epithet not of the Throne but of rabbika, your Lord, back in 85:12, so that the sense runs: the grip of your Lord, the Glorious, is severe. The words standing between them, he notes, were not taken to rule this out. So the kasra alone has already been read in two ways, as describing the Throne and as describing the Lord named three verses earlier, and al-Qurtubi gives the second only under a cautious 'it is said'. As-Sa'di, as noted, places his account of the Throne's greatness under the kasra.",
            "bn": "কুরতুবী যেরের আরও একটি সম্ভাবনা লিখেছেন, এটিও 'ওয়া কীলা' দিয়ে। আল-মাজীদ আরশের বিশেষণ নয়, বরং ৮৫:১২-এর রাব্বিকা, তোমার রব, শব্দের বিশেষণ। তখন অর্থ দাঁড়ায়: তোমার মহিমাময় রবের পাকড়াও বড় কঠিন। তিনি বলেন, মাঝখানে অন্য শব্দ থাকায় এ অর্থ বাতিল ধরা হয়নি। তাহলে শুধু যেরের কিরাআতেই দুটি পাঠ পাওয়া গেল। একটিতে শব্দটা আরশের বিশেষণ, অন্যটিতে তিনটি আয়াত আগে উল্লেখ করা রবের। দ্বিতীয়টি কুরতুবী আনেন সাবধানী 'বলা হয়েছে' দিয়ে। আর সা'দী, আগেই যেমন বলা হলো, আরশের বিশালতার বর্ণনা রেখেছেন যেরের কিরাআতের অধীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "High Above Every Creature",
          "bn": "সব সৃষ্টির অনেক ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Ibn Kathir explains dhu l-'arsh in a single phrase: sahibu l-'arshi l-mu'azzam, al-'ali 'ala jami'i l-khala'iq, Owner of the magnified Throne, high above all creatures. The English abridgement of his work puts it as the Owner of the Mighty Throne that is above all of the creation. He does not expand it here. The phrase places the Throne above everything Allah has made, and it names Allah as its Owner, which is the plain sense of dhu. The next verse does not linger on the Throne either; it turns at once to what its Owner does.",
            "bn": "ইবন কাসীর যুল আরশের ব্যাখ্যা দেন একটিমাত্র বাক্যাংশে: সাহিবুল আরশিল মুআযযাম, আল-আলী আলা জামীইল খালাইক। অর্থাৎ মহিমান্বিত আরশের অধিপতি, যে আরশ সমস্ত সৃষ্টির উপরে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও কথাটা প্রায় এভাবেই আছে: সমগ্র সৃষ্টির উপরে থাকা মহান আরশের অধিপতি। এখানে তিনি আর বিস্তারে যাননি। বাক্যাংশটি আরশকে রাখে আল্লাহর সৃষ্ট সব কিছুর উপরে, আর আল্লাহকে বলে তার মালিক। যূ শব্দের সোজা অর্থও তাই। পরের আয়াতও আরশ নিয়ে থামে না, সঙ্গে সঙ্গে চলে যায় আরশের মালিক কী করেন সেই কথায়।"
          },
          {
            "en": "As-Sa'di says more. He too calls Allah sahib al-'arsh al-'azim, Owner of the mighty Throne, and part of its might, he writes, is that it takes in the heavens, the earth and the Kursi. Beside it, he says, they are like a ring thrown into open desert compared with the rest of the land. He gives that comparison without a source in this passage, and it is mentioned here only as his image. He then says why the Throne alone is named: for its greatness, and because it is akhassu l-makhluqati bi l-qurbi minhu, the most specially near of created things to Him.",
            "bn": "সা'দী আরও কিছু বলেন। তিনিও আল্লাহকে বলেন সাহিবুল আরশিল আযীম, বিশাল আরশের অধিপতি। তাঁর ভাষায়, সেই বিশালতার একটা দিক হলো, আসমান, জমিন আর কুরসি সবই আরশের ভেতরে এঁটে যায়। আরশের তুলনায় এগুলো যেন বিশাল মরুপ্রান্তরে ফেলে রাখা একটা আংটি, গোটা ভূখণ্ডের তুলনায়। এ উপমা তিনি এখানে কোনো সূত্র ছাড়াই দিয়েছেন, তাই এখানে তা শুধু তাঁর উপমা হিসেবেই উল্লেখ করা হলো। এরপর তিনি বলেন, সব কিছুর মধ্যে আরশের কথাই কেন আলাদা করে বলা হলো। এর বিশালতার কারণে, আর এ কারণে যে, আরশ আখাসসুল মাখলূকাতি বিল কুরবি মিনহু, সৃষ্টির মধ্যে তাঁর সবচেয়ে বিশেষ নিকটবর্তী।"
          }
        ]
      },
      {
        "h": {
          "en": "Dominion and Authority",
          "bn": "রাজত্ব আর কর্তৃত্ব"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains the phrase from another side. Ma'na dhi l-'arsh, he writes, the meaning of Owner of the Throne: dhu l-mulki wa s-sultan, Possessor of dominion and authority, as people say that so-and-so is on the seat of his rule even when he sits on no seat at all. He refers the reader to his fuller treatment under al-A'raf and to his book on the most beautiful names, al-Asna. His second idiom, about a throne brought down, is discussed in the article on 40:15 and is not repeated here.",
            "bn": "কুরতুবী বাক্যাংশটি ব্যাখ্যা করেন আরেক দিক থেকে। তিনি লেখেন, মা'না যিল আরশ, অর্থাৎ আরশের অধিপতির মানে: যুল মুলকি ওয়াস সুলতান, রাজত্ব ও কর্তৃত্বের অধিকারী। লোকে যেমন বলে, অমুক তার রাজত্বের সিংহাসনে আছে, অথচ সে আসলে কোনো আসনে বসে নেই। বিস্তারিত আলোচনার জন্য তিনি পাঠককে পাঠান সূরা আ'রাফে নিজের ব্যাখ্যার দিকে, আর আল্লাহর সুন্দর নামসমূহের ব্যাখ্যায় লেখা তাঁর বই আল-আসনার দিকে। সিংহাসন ভেঙে পড়া নিয়ে তাঁর দ্বিতীয় যে প্রবাদ, তা ৪০:১৫-এর প্রবন্ধে আলোচিত হয়েছে, এখানে আর বলা হলো না।"
          },
          {
            "en": "These wordings sit side by side in the sources, and this article keeps them that way. Ibn Kathir and as-Sa'di speak of the Throne as a created thing, the greatest and highest of created things. Al-Qurtubi, in this place, explains the phrase Owner of the Throne through sovereignty and authority, and sends the reader elsewhere for more. The verses on istawa, His rising over the Throne, in 7:54 and 20:5, carry their own articles, and that discussion is not reopened here. The reader is given each author's wording as he wrote it, and no side is taken.",
            "bn": "সূত্রগুলোতে এই ভাষ্যগুলো পাশাপাশি আছে, এ প্রবন্ধও সেভাবেই রাখছে। ইবন কাসীর ও সা'দী আরশের কথা বলেন সৃষ্ট বস্তু হিসেবে, সৃষ্টির মধ্যে সবচেয়ে বড় ও সবচেয়ে উঁচু। কুরতুবী এখানে আরশের অধিপতি কথাটার ব্যাখ্যা দেন রাজত্ব ও কর্তৃত্ব দিয়ে, আর বিস্তারিত জানতে অন্যত্র যেতে বলেন। আরশের উপর তাঁর ইসতিওয়া নিয়ে যে আয়াতগুলো, ৭:৫৪ ও ২০:৫, সেগুলোর আলাদা প্রবন্ধ আছে। সে আলোচনা এখানে নতুন করে তোলা হলো না। প্রত্যেক লেখকের কথা যেমন লিখেছেন তেমনই দেওয়া হলো, কারও পক্ষ নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Every Seat on Earth",
          "bn": "দুনিয়ার সব আসনের উপরে"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse. Its weight comes from where it stands. The surah has just told of people who used their power to burn believers, and al-Qurtubi's idiom is a reminder that among the Arabs a throne meant rule. The persecutors had their seats; the verse names the Owner of the Throne that is above all creatures. It describes what the surah describes, and it licenses nothing against any living person or community. Even the warning of 85:10 is bound to the words then did not repent.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। আয়াতের ভার আসে তার অবস্থান থেকে। সূরা এইমাত্র বলেছে এমন লোকদের কথা, যারা নিজেদের ক্ষমতা খাটিয়ে মুমিনদের পুড়িয়েছিল। কুরতুবীর প্রবাদ মনে করিয়ে দেয়, আরবদের কাছে সিংহাসন মানেই শাসন। নির্যাতনকারীদেরও আসন ছিল। আর আয়াতটি নাম নেয় সেই আরশের অধিপতির, যে আরশ সব সৃষ্টির উপরে। সূরা যা বর্ণনা করে, আয়াতও তাই বর্ণনা করে। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। এমনকি ৮৫:১০-এর সতর্কবাণীও বাঁধা আছে এই কথায়: তারপর তারা তওবা করেনি।"
          },
          {
            "en": "For the reader, the verse offers a measure. Whatever power presses on a life, a ruler, an employer, a crowd, belongs to a creature, and every creature, in Ibn Kathir's words, is beneath that Throne. Ibn Kathir, on the next verse, relays that Abu Bakr, asked in his last illness whether a physician had seen him, said yes, and that he had been told: \"I am the Doer of whatever I intend.\" Majd in this verse is generosity at its utmost, named on the same line as forgiveness and love. To fear such a Lord rightly is also to ask of Him without holding back.",
            "bn": "পাঠকের জন্য আয়াতটি একটা মাপকাঠি দেয়। জীবনের উপর যে ক্ষমতাই চেপে বসুক, শাসক, মালিক কিংবা জনতা, তা কোনো না কোনো সৃষ্টির হাতে। আর ইবন কাসীরের কথায়, সব সৃষ্টি সেই আরশের নিচে। পরের আয়াতের আলোচনায় ইবন কাসীর জানান, আবূ বকর (রাঃ)-কে মৃত্যুশয্যায় জিজ্ঞেস করা হয়েছিল, কোনো চিকিৎসক তাঁকে দেখেছেন কি না। তিনি বলেছিলেন, হ্যাঁ, আর তিনি বলেছেন: আমি যা ইচ্ছা করি তা-ই করি। এ আয়াতে মাজদ মানে দানশীলতার চূড়ান্ত সীমা, ক্ষমা আর ভালোবাসার নামের ঠিক পাশেই উচ্চারিত। এমন রবকে যথাযথ ভয় করা মানে সংকোচ ছাড়া তাঁর কাছে চাওয়াও।"
          }
        ]
      }
    ]
  },
  "85:17": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Names",
          "bn": "নামগুলোর পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Hal ataka hadithu al-junud: has the story of the hosts reached you? In the Arabic the verse is four words. Hal is the particle that opens a question. Ataka is one word, the verb came with the pronoun you joined to it. Hadithu is the story or report, and al-junud is the hosts. Nothing in the verse itself says who those hosts were. The verse that follows, 85:18, gives two names, Fir'awn and Thamud, and that verse has its own place in this collection.",
            "bn": "হাল আতাকা হাদিসুল জুনূদ: সৈন্যবাহিনীর খবর কি তোমার কাছে পৌঁছেছে? আরবিতে আয়াতটিতে মাত্র চারটি শব্দ। হাল প্রশ্নের সূচনা করে। আতাকা একটাই শব্দ, ক্রিয়াপদ 'এসেছে'-র সঙ্গে 'তোমার' সর্বনাম জোড়া লাগানো। হাদিস মানে কাহিনি বা খবর, আর আল-জুনূদ মানে বাহিনীগুলো। বাহিনীগুলো কারা, আয়াত নিজে তা বলে না। পরের আয়াত ৮৫:১৮ দুটি নাম দেয়, ফেরাউন ও সামূদ। সে আয়াতের আলোচনা এ সংকলনে আলাদা জায়গায় আসবে।"
          },
          {
            "en": "The question arrives at a turn. 85:12 declared that the seizing of your Lord is severe, and 85:13 to 85:16 named Him the One who originates and repeats, the Forgiving, the Affectionate, the Owner of the Throne, the doer of whatever He intends; 85:14, on the two names, has its own entry. Before that the surah told of believers thrown into a fire for nothing but their faith. Now, having described the Lord, it asks whether a report has arrived, and the report concerns those who opposed Him.",
            "bn": "প্রশ্নটা আসে একটা মোড়ে। ৮৫:১২ আয়াত ঘোষণা করেছে, তোমার রবের পাকড়াও বড় কঠিন। তারপর ৮৫:১৩ থেকে ৮৫:১৬ পর্যন্ত তাঁর পরিচয়: তিনি প্রথমবার সৃষ্টি করেন ও আবার সৃষ্টি করেন, তিনি ক্ষমাশীল, প্রেমময়, আরশের অধিপতি, যা চান তাই করেন। দুটি নাম নিয়ে ৮৫:১৪ আয়াতের আলাদা আলোচনা আছে। এর আগে সূরাটি বলেছে সেই মুমিনদের কথা, শুধু ঈমানের কারণে যাদের আগুনে ফেলা হয়েছিল। রবের পরিচয় দেওয়ার পর এবার সূরা জানতে চায়, একটা খবর কি পৌঁছেছে? খবরটা তাদের, যারা তাঁর বিরোধিতা করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, or Already Known",
          "bn": "প্রশ্ন, নাকি জানা কথা"
        },
        "p": [
          {
            "en": "At-Tabari hears the question as one already answered. Allah, he writes, is saying to His Prophet Muhammad ﷺ: has the story of the hosts come to you, O Muhammad? Then he gives the sense in his own words: qad ataka dhalika wa 'alimtahu, it has come to you and you know it. On his reading the interrogative does not ask for information. It points to something the Prophet ﷺ already holds, and, as his next words show, it calls that knowledge to mind for a purpose.",
            "bn": "তাবারীর কাছে প্রশ্নটার উত্তর আগেই দেওয়া হয়ে গেছে। তিনি লেখেন, আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, বাহিনীগুলোর খবর কি তোমার কাছে এসেছে? এরপর নিজের ভাষায় অর্থটা খুলে বলেন: কাদ আতাকা যালিকা ওয়া আলিমতাহু, তা তোমার কাছে এসেছে এবং তুমি তা জানো। তাঁর ব্যাখ্যায় এ প্রশ্ন নতুন কিছু জানতে চায় না। নবী ﷺ যা আগে থেকেই জানেন, সেদিকে ইশারা করে। আর তাবারীর পরের কথাগুলো দেখায়, সে জ্ঞান মনে করিয়ে দেওয়ার পেছনে একটা উদ্দেশ্য আছে।"
          },
          {
            "en": "Al-Qurtubi opens the same way: ay qad ataka ya Muhammad, that is, it has come to you, O Muhammad, the report of the disbelieving multitudes who denied their prophets. Al-Baghawi's gloss, the shortest of the texts consulted here, also begins qad ataka, it has come to you, and goes on to the report of the disbelieving multitudes. For these three, at-Tabari, al-Qurtubi and al-Baghawi, the hal of the verse is answered by qad, the particle that marks something as having truly happened, and the question becomes a reminder of what is known.",
            "bn": "কুরতুবীও শুরু করেন একইভাবে: আই কাদ আতাকা ইয়া মুহাম্মাদ, অর্থাৎ হে মুহাম্মাদ, তোমার কাছে এসে গেছে সেই কাফির দলগুলোর খবর, যারা নিজেদের নবীদের মিথ্যাবাদী বলেছিল। সংগৃহীত লেখাগুলোর মধ্যে সবচেয়ে ছোট ব্যাখ্যা বাগাভীর। তিনিও শুরু করেন কাদ আতাকা দিয়ে, তোমার কাছে এসে গেছে, তারপর কাফির দলগুলোর খবরের কথা বলেন। তাবারী, কুরতুবী ও বাগাভী, এ তিনজন মুফাসসিরের কাছে আয়াতের 'হাল'-এর জবাব হলো 'কাদ'। কাদ এমন অব্যয়, যা বোঝায় ঘটনাটা সত্যিই ঘটে গেছে। তাই প্রশ্নটা হয়ে দাঁড়ায় জানা কথার স্মরণ।"
          },
          {
            "en": "Ibn Kathir and the Muyassar keep the question as a question. Ibn Kathir paraphrases with hal balaghaka, has it reached you, and continues with what Allah brought down upon the hosts. The Muyassar also writes hal balaghaka, and names the one addressed: ayyuha ar-rasul, O Messenger. Neither turns the question into a statement. The texts consulted here therefore give two ways of hearing hal ataka here, as an affirmation already answered and as a question put to the Messenger ﷺ, and both are kept here without a choice between them.",
            "bn": "ইবন কাসীর আর মুয়াসসার প্রশ্নটাকে প্রশ্ন হিসেবেই রাখেন। ইবন কাসীর অর্থ করেন হাল বালাগাকা দিয়ে, তোমার কাছে কি পৌঁছেছে, তারপর বলেন বাহিনীগুলোর উপর আল্লাহ কী নামিয়েছিলেন। মুয়াসসারও লেখে হাল বালাগাকা, আর যাঁকে সম্বোধন করা হচ্ছে তাঁর নাম নেয়: আইয়ুহার রাসূল, হে রাসূল। দুজনের কেউই প্রশ্নকে বিবৃতিতে বদলাননি। ফলে সংগৃহীত লেখায় হাল আতাকা শোনার দুটি পথ পাওয়া যায়। একটি হলো আগেই উত্তর দেওয়া এক নিশ্চিত কথা, অন্যটি রাসূল ﷺ-এর কাছে রাখা এক প্রশ্ন। এখানে দুটোই রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Massed Against",
          "bn": "যারা দল বেঁধে দাঁড়িয়েছিল"
        },
        "p": [
          {
            "en": "Who are al-junud? At-Tabari's answer is a description before it is a list: al-junud alladhina tajannadu 'ala Allah wa rasulihi bi-adhahum wa makruhihim, the hosts who massed themselves against Allah and His Messenger with their harm and their hostility. The verb he chooses, tajannadu, is built from the same letters as the noun, so that in his gloss the hosts are not simply armies in a field. They are people who made themselves into an army against Allah and the one He sent.",
            "bn": "আল-জুনূদ কারা? তাবারীর উত্তর তালিকা দেওয়ার আগে একটা বর্ণনা: আল-জুনূদুল্লাযীনা তাজান্নাদূ আলাল্লাহি ওয়া রাসূলিহী বিআযাহুম ওয়া মাকরূহিহিম। অর্থাৎ সেই বাহিনী, যারা কষ্ট দিয়ে আর শত্রুতা করে আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে দল বেঁধেছিল। তিনি যে ক্রিয়াপদ বেছে নেন, তাজান্নাদূ, তা গড়া হয়েছে বিশেষ্যটির একই অক্ষরগুলো দিয়ে। তাই তাঁর ব্যাখ্যায় বাহিনী মানে শুধু ময়দানের সৈন্যদল নয়। তারা এমন মানুষ, যারা আল্লাহ ও তাঁর প্রেরিত রাসূলের বিরুদ্ধে নিজেদেরই এক বাহিনী বানিয়ে নিয়েছিল।"
          },
          {
            "en": "Al-Baghawi uses the same verb with a different object: the disbelieving multitudes alladhina tajannadu 'ala al-anbiya', who massed against the prophets. Al-Qurtubi and the Muyassar gloss al-junud with almost the same words, al-jumu' al-kafira al-mukadhdhiba, the disbelieving multitudes who denied their prophets. The word is given two shades. For at-Tabari and al-Baghawi the hosts are those who ranged themselves against the Messenger or the prophets; for al-Qurtubi and the Muyassar they are those who called their own prophets liars.",
            "bn": "বাগাভী একই ক্রিয়াপদ ব্যবহার করেন, তবে লক্ষ্য বদলে দেন: আল-জুমূউল কাফিরা আল্লাযীনা তাজান্নাদূ আলাল আম্বিয়া, সেই কাফির দলগুলো, যারা নবীদের বিরুদ্ধে দল বেঁধেছিল। কুরতুবী আর মুয়াসসার আল-জুনূদের অর্থ দেন প্রায় একই শব্দে: আল-জুমূউল কাফিরাতুল মুকাযযিবা, সেই কাফির দলগুলো, যারা তাদের নবীদের মিথ্যা বলেছিল। এভাবে শব্দটি দুটি রং পায়। তাবারী ও বাগাভীর কাছে বাহিনী তারা, যারা রাসূল বা নবীদের বিরুদ্ধে কাতার বেঁধেছিল। কুরতুবী ও মুয়াসসারের কাছে তারা, যারা নিজেদের নবীদের মিথ্যাবাদী বলেছিল।"
          },
          {
            "en": "As-Sa'di quotes 85:17 and 85:18 as one sentence and describes the hosts by their end: how they denied the messengers, so Allah made them among the destroyed. At-Tabari closes his comment on this verse with a line that points forward: then He made clear who the hosts were. That naming comes in 85:18, Fir'awn and Thamud, the verse that follows. What those two peoples did and what befell them belongs to that verse, and it is not taken up here.",
            "bn": "সা'দী ৮৫:১৭ ও ৮৫:১৮ আয়াতকে একটি বাক্য হিসেবে উদ্ধৃত করেন, আর বাহিনীগুলোর পরিচয় দেন তাদের পরিণতি দিয়ে: কীভাবে তারা রাসূলদের মিথ্যাবাদী বলেছিল, ফলে আল্লাহ তাদের ধ্বংসপ্রাপ্তদের দলে শামিল করলেন। তাবারী এ আয়াতের আলোচনা শেষ করেন সামনের দিকে ইশারা করে: তারপর তিনি স্পষ্ট করলেন বাহিনীগুলো কারা। সে নাম আসে পরের আয়াত ৮৫:১৮-এ, ফেরাউন ও সামূদ। ওই দুই জাতি কী করেছিল আর তাদের কী পরিণতি হয়েছিল, সে আলোচনা সেই আয়াতের। এখানে তা তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "News of What Befell Them",
          "bn": "তাদের উপর যা নেমেছিল"
        },
        "p": [
          {
            "en": "The commentators do not leave the word hadith standing alone. Al-Qurtubi, al-Baghawi and the Muyassar all gloss it with khabar, a report or piece of news. At-Tabari keeps the verse's own word, hadith al-junud, and moves straight to what the hosts did. Ibn Kathir, instead of naming the report, names its content: has it reached you ma ahalla Allahu bihim min al-ba's wa anzala 'alayhim min an-naqma, what Allah brought down upon them of His might, and the retribution He sent down upon them.",
            "bn": "হাদিস শব্দটিকে মুফাসসিররা ব্যাখ্যা ছাড়া ছেড়ে দেননি। কুরতুবী, বাগাভী ও মুয়াসসার তিনজনই এর অর্থ করেন খবর দিয়ে, অর্থাৎ সংবাদ বা বিবরণ। তাবারী আয়াতের নিজের শব্দটাই রাখেন, হাদিসুল জুনূদ, তারপর সোজা চলে যান বাহিনীগুলো কী করেছিল সেই কথায়। ইবন কাসীর খবরটার নাম না নিয়ে তার ভেতরের কথাটা বলে দেন: মা আহাল্লাল্লাহু বিহিম মিনাল বা'স ওয়া আনযালা আলাইহিম মিনান নিকমা। অর্থাৎ তোমার কাছে কি পৌঁছেছে, আল্লাহ তাদের উপর কী কঠোরতা নামিয়েছিলেন, আর কী শাস্তি পাঠিয়েছিলেন?"
          },
          {
            "en": "Ibn Kathir adds a clause about that retribution: allati lam yaruddaha 'anhum ahad, which nobody turned back from them. The Muyassar's version of the report is close in content: the news of the disbelieving multitudes, wa ma halla bihim min al-'adhab wa an-nakal, and what befell them of punishment and exemplary penalty. In both, the story the verse asks about is not a chronicle of the hosts' strength. It is the account of how that strength ended, with nobody able to turn the outcome aside.",
            "bn": "সেই শাস্তি সম্পর্কে ইবন কাসীর আরেকটি কথা যোগ করেন: আল্লাতী লাম ইয়ারুদ্দাহা আনহুম আহাদ, যা তাদের উপর থেকে কেউ ফেরাতে পারেনি। মুয়াসসারের বিবরণও কাছাকাছি: কাফির দলগুলোর খবর, ওয়া মা হাল্লা বিহিম মিনাল আযাবি ওয়ান নাকাল, আর তাদের উপর যে আযাব ও দৃষ্টান্তমূলক সাজা নেমেছিল। দুই জায়গাতেই আয়াত যে কাহিনির কথা জিজ্ঞেস করে, তা বাহিনীগুলোর শক্তির ইতিহাস নয়। সে শক্তি কীভাবে শেষ হয়েছিল, কাহিনিটা তারই। পরিণতি ঠেকানোর মতো কেউ সেখানে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Company for a Troubled Heart",
          "bn": "ভারাক্রান্ত মনের সঙ্গী"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the purpose of the question in a short clause: yu'nisuhu bi-dhalika wa yusallihi, by it He keeps him company and consoles him. The him is the Prophet ﷺ, whom al-Qurtubi has just addressed in his gloss as ya Muhammad. The report of past hosts is given to the Messenger as companionship and comfort. Al-Qurtubi does not say more than that, but the two verbs carry a good deal: the first is about not being alone, the second about grief eased.",
            "bn": "প্রশ্নটার উদ্দেশ্য কুরতুবী বলে দেন ছোট্ট এক বাক্যে: ইউ'নিসুহু বিযালিকা ওয়া ইউসাল্লীহি, এর মাধ্যমে আল্লাহ তাঁকে সঙ্গ দেন আর সান্ত্বনা দেন। এখানে 'তাঁকে' মানে নবী ﷺ, যাঁকে কুরতুবী একটু আগেই ইয়া মুহাম্মাদ বলে সম্বোধন করেছেন। অতীতের বাহিনীগুলোর খবর রাসূলকে দেওয়া হচ্ছে সঙ্গ আর সান্ত্বনা হিসেবে। কুরতুবী এর বেশি বলেননি। তবে ক্রিয়াপদ দুটির ভার কম নয়। প্রথমটির কথা একা না থাকা, দ্বিতীয়টির কথা দুঃখ হালকা হওয়া।"
          },
          {
            "en": "At-Tabari spells the consolation out as an instruction. Having said it has come to you and you know it, he continues: so be patient with the harm your people do you, and the hostility they have shown you, as My messengers were patient, those against whom these hosts massed; and let it not turn you from conveying My message to them, as it did not turn those who were sent to these hosts. The words are given as Allah's own address to His Prophet ﷺ, in at-Tabari's paraphrase.",
            "bn": "তাবারী সান্ত্বনাটাকে খুলে বলেন একটা নির্দেশ হিসেবে। তা তোমার কাছে এসেছে এবং তুমি তা জানো, এ কথার পর তিনি লেখেন: তাই তোমার কওম তোমাকে যে কষ্ট দেয়, যে শত্রুতা দেখায়, তাতে সবর করো, যেমন সবর করেছিল আমার সেই রাসূলরা, যাদের বিরুদ্ধে এ বাহিনীগুলো দল বেঁধেছিল। আর তা যেন তোমাকে তাদের কাছে আমার বার্তা পৌঁছানো থেকে ফিরিয়ে না রাখে, যেমন ফিরিয়ে রাখতে পারেনি সেই রাসূলদের, যাদের পাঠানো হয়েছিল এ বাহিনীগুলোর কাছে। তাবারীর ভাষ্যে কথাগুলো এসেছে নবী ﷺ-এর প্রতি আল্লাহর নিজের সম্বোধন হিসেবে।"
          },
          {
            "en": "He ends with the outcome: the end of those among them who do not believe you and have faith in you is ruin and destruction, like what befell these hosts. Read through at-Tabari, the verse sets the Prophet ﷺ in a line of messengers who were opposed and held firm. The two things he draws out are both the Prophet's own tasks, patience and continuing to convey the message. The outcome he names comes after them, as the end of the story rather than its instruction.",
            "bn": "শেষে তিনি পরিণতির কথা বলেন: তাদের মধ্যে যারা তোমাকে সত্য বলে মানবে না, তোমার প্রতি ঈমান আনবে না, তাদের শেষ গিয়ে দাঁড়াবে বিনাশ আর ধ্বংসে, এ বাহিনীগুলোর যা হয়েছিল তেমনই। তাবারীর ব্যাখ্যা ধরে পড়লে আয়াতটি নবী ﷺ-কে দাঁড় করায় সেই রাসূলদের সারিতে, যাঁদের বিরোধিতা করা হয়েছিল আর যাঁরা অটল ছিলেন। তিনি যে দুটি কথা বের করে আনেন, দুটোই নবীর নিজের দায়িত্ব: সবর, আর বার্তা পৌঁছে দেওয়া চালিয়ে যাওয়া। পরিণতির কথা আসে এর পরে, কাহিনির শেষ হিসেবে, নির্দেশ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Case for the Warning",
          "bn": "সতর্কবাণীর পক্ষে নজির"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse against an earlier one. Wa hadha taqrir li-qawlihi ta'ala inna batsha rabbika la-shadid: this is a confirmation of His saying, indeed the seizing of your Lord is severe, in 85:12. He explains that line in turn: when He seizes the wrongdoer, He seizes him with a painful and severe seizing, the seizing of One Mighty and Able. On this reading the question in 85:17 is the evidence for the statement five verses earlier. The surah stated a principle; here it points to a case.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন আগের এক আয়াতের সঙ্গে মিলিয়ে: ওয়া হাযা তাকরীরুন লিকাওলিহী তাআলা ইন্না বাতশা রাব্বিকা লাশাদীদ। অর্থাৎ এ আয়াত আল্লাহর এই বাণীর সমর্থন: তোমার রবের পাকড়াও অবশ্যই কঠিন, যা এসেছে ৮৫:১২ আয়াতে। সে কথারও ব্যাখ্যা তিনি দেন: তিনি যখন জালিমকে পাকড়াও করেন, তখন কঠিন ও যন্ত্রণাদায়ক পাকড়াও করেন, মহাপরাক্রমশালী ও সর্বশক্তিমানের পাকড়াও। এ পাঠে ৮৫:১৭ আয়াতের প্রশ্নটা পাঁচ আয়াত আগের ঘোষণার প্রমাণ। সূরা আগে একটা নীতি বলেছে, এখানে দেখাচ্ছে তার নজির।"
          },
          {
            "en": "As-Sa'di sets the verse in a different frame. He introduces 85:17 and 85:18 with the words: then He mentioned some of His acts that point to the truth of what His messengers brought. For as-Sa'di the hosts' story is evidence of truthfulness more than of severity: the messengers were denied, and the deniers were made among the destroyed. Ibn Kathir's reading looks back to the warning of 85:12; as-Sa'di's looks to the messengers' truth; al-Qurtubi's and at-Tabari's look to the Prophet's heart. The texts consulted here hold all three.",
            "bn": "সা'দী আয়াতটিকে রাখেন অন্য এক কাঠামোয়। ৮৫:১৭ ও ৮৫:১৮ আয়াতের আগে তিনি লেখেন: তারপর আল্লাহ তাঁর এমন কিছু কাজের কথা বললেন, যা প্রমাণ করে তাঁর রাসূলরা যা নিয়ে এসেছিলেন তা সত্য। সা'দীর কাছে বাহিনীগুলোর কাহিনি কঠোরতার চেয়ে বেশি সত্যতার সাক্ষ্য। রাসূলদের মিথ্যাবাদী বলা হয়েছিল, আর মিথ্যাবাদীরা হয়েছিল ধ্বংসপ্রাপ্তদের দলভুক্ত। ইবন কাসীরের পাঠ ফিরে তাকায় ৮৫:১২ আয়াতের সতর্কবাণীর দিকে। সা'দীর পাঠ তাকায় রাসূলদের সত্যতার দিকে। কুরতুবী আর তাবারীর পাঠ তাকায় নবীর অন্তরের দিকে। সংগৃহীত লেখায় তিনটিই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Limits Around a Hard Story",
          "bn": "কঠিন কাহিনির সীমারেখা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse asks about hosts that the text itself describes, and the next verse names them as two peoples of the past. The verse speaks only of what it names and licenses nothing against any living person or community. No group alive today is named in it, and none of the commentaries consulted here applies it to any such group. In at-Tabari, al-Qurtubi and the Muyassar the question is addressed to the Messenger ﷺ, as a reminder and a comfort, not as a warrant for anyone to act against anyone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যে বাহিনীগুলোর কথা জিজ্ঞেস করে, তাদের বর্ণনা কুরআন নিজেই দিয়েছে, আর পরের আয়াত তাদের পরিচয় দেয় অতীতের দুই জাতি হিসেবে। কুরআনের ভাষ্য যা বর্ণনা করে, আয়াতটি কেবল তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি এটি দেয় না। আজকের কোনো দলের নাম এতে নেই, আর সংগৃহীত কোনো তাফসীরও একে কোনো দলের উপর চাপায়নি। তাবারী, কুরতুবী ও মুয়াসসারের ব্যাখ্যায় প্রশ্নটা রাসূল ﷺ-এর প্রতি, স্মরণ ও সান্ত্বনা হিসেবে। কারও বিরুদ্ধে কিছু করার সনদ হিসেবে নয়।"
          },
          {
            "en": "No commentary consulted here attaches to this verse a hadith from the six well-known collections. Ibn Kathir carries one report through the chain of Ibn Abi Hatim and does not grade it; it is left aside. Ma'arif al-Qur'an's commentary on the surah, as consulted, ends with 85:10 and says nothing on this verse. What is written here therefore rests on the six Arabic commentaries quoted above, at-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir, as-Sa'di and the Muyassar, on this verse alone.",
            "bn": "সংগৃহীত কোনো তাফসীরই এ আয়াতের সঙ্গে প্রসিদ্ধ ছয় হাদিসগ্রন্থের কোনো হাদিস জুড়ে দেয়নি। ইবন কাসীর ইবন আবী হাতিমের সনদে একটি বর্ণনা আনেন, কিন্তু তার মান নির্ধারণ করেননি। তাই সেটি এখানে রাখা হলো না। সংগৃহীত মাআরিফুল কুরআনে এ সূরার আলোচনা ৮৫:১০ আয়াতে গিয়েই শেষ, এ আয়াত নিয়ে সেখানে কিছু নেই। তাই এখানে যা লেখা হয়েছে, তার ভিত্তি উপরে উদ্ধৃত ছয়টি আরবি তাফসীর: তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর, সা'দী ও মুয়াসসার, শুধু এ আয়াতের উপর তাদের ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Report Reaches You",
          "bn": "খবর যখন আপনার কাছে পৌঁছায়"
        },
        "p": [
          {
            "en": "The question was first asked of one man, but it is recited to everyone who reads the surah. A reader who is mocked for praying, pressed to give up a conviction, or worn down by people who will not listen meets the same four words. The commentators found two things in them for the Prophet ﷺ: the reminder that the hosts' end has already been told, and, in at-Tabari's words, a call to patience like the patience of the messengers before him.",
            "bn": "প্রশ্নটা প্রথমে করা হয়েছিল একজন মানুষকে। কিন্তু সূরাটি যে-ই তেলাওয়াত করে, প্রশ্নটা তার কাছেও এসে পৌঁছায়। নামাজের জন্য যাকে বিদ্রূপ সইতে হয়, যাকে বিশ্বাস ছেড়ে দিতে চাপ দেওয়া হয়, কিংবা না-শোনা মানুষের ভিড়ে যে ক্লান্ত, সে-ও এই একই চারটি শব্দের মুখোমুখি হয়। মুফাসসিররা এতে নবী ﷺ-এর জন্য দুটি জিনিস পেয়েছেন। একটি হলো এই স্মরণ যে বাহিনীগুলোর পরিণতির কথা আগেই বলা হয়ে গেছে। অন্যটি, তাবারীর ভাষায়, আগের রাসূলদের মতো সবর করার ডাক।"
          },
          {
            "en": "Two misreadings sit close by. One is despair, as if the hosts of one's own day must be stronger than any that came before; the verse answers that by pointing to a story already finished. The other is to sit in judgement, scanning the people around us for hosts of our own. The verse asks only whether the report has reached us. The work it leaves the reader is to receive the report, keep patient, and go on saying what is true.",
            "bn": "কাছাকাছিই দুটি ভুল পাঠের ঝুঁকি আছে। একটি হতাশা, যেন নিজের সময়ের বাহিনী আগের সব বাহিনীর চেয়ে শক্তিশালী। আয়াত এর জবাব দেয় এমন এক কাহিনির দিকে ইশারা করে, যা আগেই শেষ হয়ে গেছে। অন্যটি বিচারকের আসনে বসা, চারপাশের মানুষের মধ্যে নিজের মতো করে বাহিনী খুঁজে বেড়ানো। আয়াত শুধু জানতে চায়, খবরটা আমাদের কাছে পৌঁছেছে কি না। পাঠকের কাজ খবরটা গ্রহণ করা, সবর ধরে রাখা, আর সত্য কথা বলে যাওয়া।"
          },
          {
            "en": "Then the surah moves on to name the hosts, and that verse has its own entry. For now the question stands by itself, after the names in 85:14 to 85:16 that describe the Lord who brought the earlier stories to their end. Has the story reached you? For the reader who can answer yes, al-Qurtubi's two verbs say what it is for: it keeps the believer company when the way is lonely, and it consoles when the harm is near.",
            "bn": "এরপর সূরা বাহিনীগুলোর নাম বলে, আর সে আয়াতের আলোচনা আলাদা। আপাতত প্রশ্নটা একাই দাঁড়িয়ে থাকে। তার আগে ৮৫:১৪ থেকে ৮৫:১৬ পর্যন্ত এসেছে সেই নামগুলো, যেগুলো সেই রবের পরিচয় দেয়, যিনি আগের কাহিনিগুলোকে তাদের শেষে পৌঁছে দিয়েছেন। খবরটা কি আপনার কাছে পৌঁছেছে? যে পাঠক হ্যাঁ বলতে পারেন, তাঁর জন্য কুরতুবীর দুটি ক্রিয়াপদই বলে দেয় খবরটা কীসের জন্য। পথ যখন নিঃসঙ্গ, তখন এটি মুমিনের সঙ্গী। আর কষ্ট যখন কাছে, তখন সান্ত্বনা।"
          }
        ]
      }
    ]
  },
  "85:19": {
    "sections": [
      {
        "h": {
          "en": "Bal: The Turn After the Hosts",
          "bn": "বাল: বাহিনীর পরে মোড়"
        },
        "p": [
          {
            "en": "Bal alladhina kafaru fi takdhib: rather, those who disbelieve are in denial. The verse is five words in the Arabic, and it opens with bal, rather. Just before it, 85:17 asked whether the story of the hosts had reached the Prophet ﷺ, and 85:18 named them, Fir'awn and Thamud; 85:17 has its own entry, and the story is not retold here. The Muyassar fills the gap that bal leaves with a short clause: lam ya'tabir al-qawm bi-dhalika, the people took no lesson from it. The report had reached them. It changed nothing.",
            "bn": "বালিল্লাযীনা কাফারূ ফী তাকযীব: বরং যারা কুফরি করেছে, তারা অস্বীকারে লিপ্ত। আরবিতে আয়াতটি পাঁচ শব্দের, আর শুরু হয়েছে বাল, অর্থাৎ বরং, দিয়ে। ঠিক আগে ৮৫:১৭ আয়াতে নবী ﷺ-কে জিজ্ঞেস করা হয়েছে, বাহিনীর খবর কি তাঁর কাছে পৌঁছেছে। ৮৫:১৮ আয়াতে তাদের নাম এসেছে: ফেরাউন ও সামূদ। ৮৫:১৭ আয়াতের আলাদা ভুক্তি আছে, কাহিনিটি এখানে আবার বলা হচ্ছে না। বাল শব্দটি যে ফাঁক রেখে যায়, মুয়াসসার তা ভরেন ছোট এক বাক্যে: লাম ইয়া'তাবিরিল কাওমু বিযালিক, লোকেরা এ থেকে কোনো শিক্ষা নেয়নি। খবর তাদের কাছে পৌঁছেছিল, কিন্তু কিছুই বদলায়নি।"
          },
          {
            "en": "The verse is the first of four that close the surah, in two pairs. 85:19 and 85:20 speak of the deniers and the One who surrounds them; 85:21 and 85:22 speak of what they denied. Each pair opens with the same bal. Read together, they set two things side by side with the small word fi, in: the deniers are fi takdhib, in denial, and the Qur'an is fi lawh, in a Tablet. One is a place people shut themselves into; the other is where Allah keeps His word.",
            "bn": "সূরাটি শেষ হয়েছে চারটি আয়াতে, আর এ আয়াত তাদের প্রথমটি। চারটিকে দুই জোড়ায় ভাগ করা যায়। ৮৫:১৯ ও ৮৫:২০ আয়াতে কথা অস্বীকারকারীদের নিয়ে, আর যিনি তাদের ঘিরে আছেন তাঁকে নিয়ে। ৮৫:২১ ও ৮৫:২২ আয়াতে কথা সেই জিনিস নিয়ে, যাকে তারা অস্বীকার করেছে। দুই জোড়াই শুরু হয় একই অব্যয় বাল দিয়ে। একসঙ্গে পড়লে দেখা যায়, ছোট্ট শব্দ ফী, অর্থাৎ মধ্যে, দুটি জিনিসকে পাশাপাশি দাঁড় করায়। অস্বীকারকারীরা আছে ফী তাকযীব, অস্বীকারের মধ্যে। আর কুরআন আছে ফী লাওহ, এক ফলকের মধ্যে। প্রথমটি এমন জায়গা, যেখানে মানুষ নিজেকে আটকে ফেলে। দ্বিতীয়টি সেই জায়গা, যেখানে আল্লাহ তাঁর বাণী সংরক্ষণ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire and the Fathers' Ways",
          "bn": "খেয়ালখুশি আর বাপদাদার পথ"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as answering an unspoken excuse. It is not, he writes, that these people who deny Allah's warning never received the news of earlier nations who denied His messengers, Fir'awn and his people, Thamud and their like, and the retribution that came on them. Rather they are in their denial of Allah's revelation, ithar minhum li-ahwa'ihim wa ittiba'an minhum li-sunan aba'ihim: preferring their own desires, and following the ways of their fathers. He names two causes, and neither of them is a lack of information.",
            "bn": "তাবারী আয়াতটিকে পড়েন না-বলা এক অজুহাতের জবাব হিসেবে। তাঁর ভাষায়, ব্যাপারটা এমন নয় যে আল্লাহর সতর্কবাণী অস্বীকারকারী এ লোকেরা আগের জাতিগুলোর খবর পায়নি। ফেরাউন ও তার কওম, সামূদ ও তাদের মতো যারা আল্লাহর রাসূলদের অস্বীকার করেছিল, আর তাদের উপর যে শাস্তি নেমেছিল, সে খবর তারা জানত। আসলে তারা আল্লাহর ওহি অস্বীকারের মধ্যেই আছে, ঈসারান মিনহুম লিআহওয়াইহিম ওয়া ইত্তিবাআন মিনহুম লিসুনানি আবাইহিম: নিজেদের খেয়ালখুশিকে প্রাধান্য দিয়ে, আর বাপদাদার রীতি মেনে। তিনি দুটি কারণ বলেন। কোনোটিই খবরের অভাব নয়।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi say who is meant. For al-Baghawi it is min qawmika ya Muhammad, those of your people, O Muhammad, in denial of you and of the Qur'an, ka-da'bi Al Fir'awn, in the manner of Fir'awn's people before them; they did not take warning from the disbelievers who came earlier. Al-Qurtubi writes: of those who do not believe in you, in denial of you, like the way of those before them. In both, the verse tells the Prophet ﷺ about the people in front of him and links their refusal to the ones just recalled.",
            "bn": "কারা উদ্দেশ্য, বাগাভী ও কুরতুবী তা বলে দেন। বাগাভীর মতে তারা মিন কাওমিকা ইয়া মুহাম্মাদ, হে মুহাম্মাদ, তোমার কওমের লোকেরা। তারা তোমাকে আর কুরআনকে অস্বীকার করছে, কা-দা'বি আলি ফির'আওন, তাদের আগের ফেরাউনের লোকদের ধারায়। আগের কাফিরদের পরিণতি থেকে তারা শিক্ষা নেয়নি। কুরতুবী লেখেন: যারা তোমার উপর ঈমান আনে না, তারা তোমাকে অস্বীকার করছে, তাদের পূর্বসূরিদের ধারায়। দুজনের ব্যাখ্যাতেই আয়াতটি নবী ﷺ-কে তাঁর সামনের লোকদের কথা বলছে, আর তাদের প্রত্যাখ্যানকে জুড়ে দিচ্ছে এইমাত্র স্মরণ করা প্রত্যাখ্যানগুলোর সঙ্গে।"
          },
          {
            "en": "The translation adds the word persistent in brackets, and the commentators supply it. As-Sa'di: la yazaluna mustamirrin 'ala at-takdhib wa al-'inad, they go on and on in denial and obstinacy; signs do not benefit them and admonitions avail them nothing. The Muyassar calls the denial mutawasil, continuous. Ibn Kathir opens it into four words: fi shakk wa rayb wa kufr wa 'inad, in doubt, suspicion, disbelief and obstinacy. His list begins with uncertainty and ends with stubbornness; as-Sa'di's stays with the stubbornness. Both describe a state people live in, not a single act.",
            "bn": "অনুবাদে বন্ধনীর মধ্যে স্থায়ী শব্দটি যোগ করা আছে, আর শব্দটি তাফসীরকারদের কাছ থেকেই আসে। সা'দী লেখেন: লা ইয়াযালূনা মুসতামিররীনা আলাত তাকযীবি ওয়াল ইনাদ, তারা অস্বীকার আর জেদের মধ্যে লেগেই থাকে। নিদর্শন তাদের কাজে আসে না, উপদেশও তাদের কিছু দেয় না। মুয়াসসার এ অস্বীকারকে বলেন মুতাওয়াসিল, অবিরাম। ইবন কাসীর এটিকে খুলে চারটি শব্দে বলেন: ফী শাক্কিন ওয়া রাইবিন ওয়া কুফরিন ওয়া ইনাদ, সন্দেহ, সংশয়, কুফর আর জেদের মধ্যে। তাঁর তালিকা শুরু হয় দ্বিধা দিয়ে, শেষ হয় একগুঁয়েমিতে। সা'দী থাকেন একগুঁয়েমিতেই। দুজনেই এমন অবস্থার কথা বলেন, যার মধ্যে মানুষ বাস করে। এটা কোনো একবারের কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Encompassed by Knowledge and Power",
          "bn": "জ্ঞানে ও ক্ষমতায় ঘেরা"
        },
        "p": [
          {
            "en": "Then 85:20: wa-Allahu min wara'ihim muhit, and Allah, from behind them, is encompassing. The commentators read muhit in two directions. At-Tabari reads it as knowledge of deeds: muhit bi-a'malihim muhsin laha, encompassing their deeds and counting them, so that nothing of them is hidden from Him, and He will requite them for all of it. On this reading the verse answers the denial with a record. Whatever the deniers say or do while they stay in their denial is being counted, item by item, by the One they deny.",
            "bn": "এরপর ৮৫:২০ আয়াত: ওয়াল্লাহু মিন ওয়ারাইহিম মুহীত, আর আল্লাহ তাদের পেছন থেকে পরিবেষ্টনকারী। মুহীত শব্দটিকে তাফসীরকারেরা দুই দিক থেকে পড়েন। তাবারী একে আমলের জ্ঞান হিসেবে বোঝেন: মুহীতুন বিআ'মালিহিম মুহসিন লাহা, তিনি তাদের আমলকে ঘিরে আছেন, গুনে গুনে রাখছেন। তার কিছুই তাঁর কাছে গোপন নয়, আর সবকিছুরই তিনি প্রতিদান দেবেন। এ পাঠে আয়াতটি অস্বীকারের জবাব দেয় একটা হিসাবের খাতা দিয়ে। অস্বীকারের মধ্যে থেকে তারা যা-ই বলে বা করে, যাঁকে তারা অস্বীকার করছে, তিনিই তার প্রতিটি জিনিস গুনে রাখছেন।"
          },
          {
            "en": "Ibn Kathir reads it as power: qadir 'alayhim qahir, la yafutunahu wa la yu'jizunahu, able over them and subduing them; they do not slip past Him and do not frustrate Him. Al-Qurtubi starts in the same place: He is able to bring on them what He brought on Fir'awn. Then he adds an image, al-muhat bihi ka-al-mahsur: whoever is encompassed is like someone under siege. Only after that does he record, as another view introduced with qila, it was said, that the word means Allah knows them and will requite them.",
            "bn": "ইবন কাসীর একে পড়েন ক্ষমতা হিসেবে: কাদিরুন আলাইহিম কাহির, লা ইয়াফূতূনাহু ওয়ালা ইউ'জিযূনাহু। তিনি তাদের উপর ক্ষমতাবান, তাদের দমনকারী। তারা তাঁকে এড়িয়ে যেতে পারে না, তাঁকে অক্ষমও করতে পারে না। কুরতুবীও শুরু করেন এখান থেকে: ফেরাউনের উপর যা নামিয়েছিলেন, তাদের উপরও তা নামাতে তিনি সক্ষম। তারপর তিনি একটা ছবি যোগ করেন, আল-মুহাতু বিহী কাল-মাহসূর: যাকে ঘিরে ফেলা হয়েছে, সে অবরুদ্ধ মানুষের মতো। এর পরেই তিনি কীলা, বলা হয়েছে, দিয়ে আরেকটি মত আনেন: শব্দটির অর্থ, আল্লাহ তাদের জানেন এবং তাদের প্রতিদান দেবেন।"
          },
          {
            "en": "As-Sa'di joins the two: ahata bihim 'ilman wa qudratan, He encompasses them in knowledge and in power. He sets beside it 89:14, Indeed, your Lord is in observation, and finds in the verse a severe warning to the disbelievers of punishment from Him in whose grip they are and under whose disposal. Al-Baghawi and the Muyassar also hold both meanings. None of the texts consulted here glosses min wara'ihim, from behind them, on its own. Their difference lies in emphasis, not contradiction.",
            "bn": "সা'দী দুটিকে এক করেন: আহাতা বিহিম ইলমান ওয়া কুদরাতান, তিনি জ্ঞানে ও ক্ষমতায় তাদের ঘিরে আছেন। পাশে তিনি রাখেন ৮৯:১৪ আয়াত: নিশ্চয় তোমার রব সতর্ক দৃষ্টি রাখছেন। তাঁর মতে আয়াতটিতে কাফিরদের জন্য কঠিন হুঁশিয়ারি আছে। শাস্তি আসবে এমন সত্তার কাছ থেকে, যাঁর মুঠোয় তারা আছে, যাঁর ব্যবস্থাপনার অধীনে তারা চলে। বাগাভী ও মুয়াসসারও দুটি অর্থই ধরেন। এখানে দেখা কোনো তাফসীরেই মিন ওয়ারাইহিম, তাদের পেছন থেকে, কথাটির আলাদা ব্যাখ্যা নেই। তাঁদের মধ্যে পার্থক্য জোরের জায়গায়, পরস্পরবিরোধিতায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Poetry, Not Soothsaying",
          "bn": "কবিতাও নয়, গণকের কথাও নয়"
        },
        "p": [
          {
            "en": "85:21 opens with the second bal: bal huwa qur'anun majid, rather, it is a glorious Qur'an. At-Tabari says what the bal sets aside: Allah is refuting those who called the Qur'an shi'r wa saj', poetry and rhymed prose. Al-Baghawi names the claim as shi'r wa kahana, poetry and soothsaying; the Muyassar as shi'r wa sihr, poetry and sorcery, which is why, it says, they denied it. In all three texts poetry comes paired with another charge. 69:41 and 69:42 answer two of them by name.",
            "bn": "৮৫:২১ আয়াত শুরু হয় দ্বিতীয় বাল দিয়ে: বাল হুওয়া কুরআনুম মাজীদ, বরং এটি মহিমান্বিত কুরআন। এই বাল কী সরিয়ে দিচ্ছে, তাবারী তা বলেন: যারা কুরআনকে বলত শি'র ওয়া সাজ', কবিতা আর ছন্দোবদ্ধ গদ্য, আল্লাহ তাদের খণ্ডন করছেন। বাগাভীর বর্ণনায় অভিযোগটা শি'র ওয়া কাহানা, কবিতা আর গণকের কথা। মুয়াসসারের বর্ণনায় শি'র ওয়া সিহর, কবিতা আর জাদু, আর তাঁর মতে এ কারণেই তারা একে অস্বীকার করেছিল। তিনটি তাফসীরেই কবিতার সঙ্গে জোড়া লেগে আছে আরেকটা অভিযোগ। ৬৯:৪১ ও ৬৯:৪২ আয়াত এর দুটিকে নাম ধরে খণ্ডন করে।"
          },
          {
            "en": "What does majid add? At-Tabari reports from Qatada a single word, karim, noble. Ibn Kathir: 'azim karim, great and noble. Al-Qurtubi: mutanahin fi ash-sharaf wa al-karam wa al-baraka, reaching the utmost in honour, generosity and blessing. As-Sa'di: wasi' al-ma'ani 'azimuha, kathir al-khayr wa al-'ilm, wide and great in meaning, abundant in good and knowledge. The word has already sounded in 85:15, where Allah is Owner of the Throne, al-majid, and it returns in 50:1, By the honored Qur'an. The deniers offered small names; the surah answers with a word it has just used beside the Throne.",
            "bn": "মাজীদ শব্দটি কী যোগ করে? তাবারী কাতাদা থেকে একটিমাত্র শব্দ বর্ণনা করেন: কারীম, সম্মানিত। ইবন কাসীর বলেন: আযীমুন কারীম, মহান ও সম্মানিত। কুরতুবীর ভাষায়: মুতানাহিন ফিশ শারাফি ওয়াল কারামি ওয়াল বারাকা, মর্যাদা, উদারতা আর বরকতে সর্বোচ্চ সীমায় পৌঁছানো। সা'দী বলেন: ওয়াসিউল মাআনী আযীমুহা, কাসীরুল খাইরি ওয়াল ইলম, অর্থে প্রশস্ত ও মহান, কল্যাণ আর জ্ঞানে ভরপুর। শব্দটি আগেই এসেছে ৮৫:১৫ আয়াতে, যেখানে আল্লাহ আরশের অধিপতি, আল-মাজীদ। আবার এসেছে ৫০:১ আয়াতে: শপথ মাহাত্ম্যপূর্ণ কুরআনের। অস্বীকারকারীরা কুরআনকে ছোট ছোট নাম দিয়েছিল। সূরা জবাব দেয় সেই শব্দে, যা সে এইমাত্র আরশের পাশে ব্যবহার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mahfuz: Two Canonical Readings",
          "bn": "মাহফূয: দুই প্রামাণ্য কিরাআত"
        },
        "p": [
          {
            "en": "85:22: fi lawhin mahfuz, in a preserved Tablet. At-Tabari glosses it as muthbat, set down in a preserved Tablet, and reports that the readers differ on the last word. Read mahfuzin, in the genitive, it describes the Tablet. He names those who read it so: from the Hijaz, Abu Ja'far and Ibn Kathir, a reader of that name and not the commentator quoted here; from Kufa, 'Asim, al-A'mash, Hamza and al-Kisa'i; from Basra, Abu 'Amr. The Tablet is then preserved from any addition to or loss from what Allah set down in it.",
            "bn": "৮৫:২২ আয়াত: ফী লাওহিম মাহফূয, সংরক্ষিত এক ফলকে। তাবারী এর ব্যাখ্যা দেন মুসবাত শব্দে, অর্থাৎ সংরক্ষিত ফলকে লিপিবদ্ধ। তারপর জানান, শেষ শব্দটির পাঠে কারীদের মধ্যে ভিন্নতা আছে। যের দিয়ে মাহফূযিন পড়লে শব্দটি ফলকের বিশেষণ হয়। এভাবে যাঁরা পড়েছেন, তিনি তাঁদের নাম দেন। হিজায থেকে আবূ জা'ফর ও ইবন কাসীর। ইনি ওই নামের একজন কারী, এখানে উদ্ধৃত তাফসীরকার নন। কূফা থেকে আসিম, আ'মাশ, হামযা ও কিসাঈ। বসরা থেকে আবূ আমর। তখন অর্থ দাঁড়ায়: আল্লাহ ফলকে যা লিখে রেখেছেন, তাতে কিছু যোগ হওয়া বা কমে যাওয়া থেকে ফলকটি সংরক্ষিত।"
          },
          {
            "en": "Read mahfuzun, in the nominative, the word describes the Qur'an. At-Tabari names Nafi' of Medina and Ibn Muhaysin of Mecca for this reading: a glorious Qur'an, preserved from change and alteration, in a Tablet. Al-Qurtubi and al-Baghawi also name Nafi', and al-Baghawi ties this to 15:9. At-Tabari does not choose between the two: both are known readings among the reciters of the great cities, both sound in meaning, and whichever a reciter follows, he is right. One reading keeps the Tablet safe, the other the Qur'an within it.",
            "bn": "পেশ দিয়ে মাহফূযুন পড়লে শব্দটি কুরআনের বিশেষণ হয়। তাবারী এ পাঠের জন্য মদীনার নাফি' আর মক্কার ইবন মুহাইসিনের নাম দেন। অর্থ দাঁড়ায়: মহিমান্বিত কুরআন, পরিবর্তন আর রদবদল থেকে সংরক্ষিত, এক ফলকে লিপিবদ্ধ। কুরতুবী ও বাগাভীও নাফি'র নাম উল্লেখ করেন, আর বাগাভী একে জুড়ে দেন ১৫:৯ আয়াতের সঙ্গে। তাবারী দুটির মধ্যে কোনোটিকে বেছে নেন না। বড় বড় শহরের কারীদের মধ্যে দুটিই পরিচিত কিরাআত, দুটির অর্থই সঠিক, যে কারী যেটি পড়েন তিনিই সঠিক। একটি পাঠ ফলককে সুরক্ষিত বলে, অন্যটি তার ভেতরের কুরআনকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Said of the Tablet",
          "bn": "ফলক নিয়ে যা বর্ণিত"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes the lexicon al-Sihah: al-lawh is the shoulder blade and any broad bone, and al-lawh is what is written on. For the Tablet of this verse the early glosses are brief. At-Tabari reports from Mujahid, fi umm al-kitab, in the Mother of the Book, and from Qatada, 'inda Allah, with Allah. Ibn Kathir places it in the highest assembly, preserved from addition, loss, distortion and change. As-Sa'di and al-Qurtubi add that it is preserved from the devils, and as-Sa'di calls it the Tablet in which Allah has recorded everything.",
            "bn": "কুরতুবী আস-সিহাহ অভিধান থেকে উদ্ধৃত করেন: আল-লাওহ মানে কাঁধের হাড়, আর যেকোনো চওড়া হাড়। আবার আল-লাওহ সেই জিনিস, যার উপর লেখা হয়। এ আয়াতের ফলক নিয়ে প্রাচীন ব্যাখ্যাগুলো সংক্ষিপ্ত। তাবারী মুজাহিদ থেকে বর্ণনা করেন: ফী উম্মিল কিতাব, মূল কিতাবে। কাতাদা থেকে বর্ণনা করেন: ইনদাল্লাহ, আল্লাহর কাছে। ইবন কাসীর একে রাখেন ঊর্ধ্বজগতের মজলিসে, যা বাড়ানো, কমানো, বিকৃতি ও রদবদল থেকে সুরক্ষিত। সা'দী ও কুরতুবী যোগ করেন, তা শয়তানদের নাগাল থেকেও সুরক্ষিত। সা'দী একে বলেন সেই ফলক, যাতে আল্লাহ সবকিছু লিখে রেখেছেন।"
          },
          {
            "en": "Ibn Kathir relays from al-Hasan al-Basri that this glorious Qur'an is with Allah in a preserved Tablet, and He sends down from it what He wills on whom He wills. Beyond that, the reports grow more detailed. At-Tabari, through his chain, has Anas ibn Malik say the Tablet is on the forehead of Israfil; al-Qurtubi gives this from Anas and Mujahid. Muqatil, in Ibn Kathir, al-Qurtubi and al-Baghawi, places it to the right of the Throne. These are sayings of a Companion and of later scholars, not words of the Prophet ﷺ.",
            "bn": "ইবন কাসীর হাসান বাসরী থেকে বর্ণনা করেন: এই মহিমান্বিত কুরআন আল্লাহর কাছে সংরক্ষিত ফলকে আছে। তিনি যাকে চান, তার উপর তা থেকে যা চান নাযিল করেন। এর বাইরে বর্ণনাগুলো ক্রমে বিস্তারিত হয়। তাবারী নিজের সনদে আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন যে ফলকটি ইসরাফীল (আঃ)-এর কপালে। কুরতুবী কথাটি আনেন আনাস ও মুজাহিদ থেকে। ইবন কাসীর, কুরতুবী ও বাগাভীর বর্ণনায় মুকাতিল বলেন, তা আরশের ডান দিকে। এগুলো একজন সাহাবী ও পরবর্তী আলিমদের কথা, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "Ibn 'Abbas is credited with two descriptions that do not agree. Al-Baghawi relays, through Ishaq ibn Bishr from Muqatil and Ibn Jurayj from Mujahid, that the Tablet is of white pearl with covers of red ruby, as long as heaven is from earth; Ibn Kathir repeats it from al-Baghawi. Al-Qurtubi relays through ad-Dahhak that the Tablet itself is of red ruby. None of them grades these reports. Ibn Kathir also ends the surah with a narration at-Tabarani raises to the Prophet ﷺ about the Tablet; he gives no grading, it was not confirmed in a text read here, and it is only noted.",
            "bn": "ইবন আব্বাস (রাঃ)-এর নামে দুটি বর্ণনা আছে, যা পুরোপুরি মেলে না। বাগাভী ইসহাক ইবন বিশরের সূত্রে, মুকাতিল ও ইবন জুরাইজ থেকে, তাঁরা মুজাহিদ থেকে বর্ণনা করেন: ফলকটি সাদা মুক্তার, তার দুই মলাট লাল ইয়াকুতের, দৈর্ঘ্যে আসমান থেকে যমীনের দূরত্বের সমান। ইবন কাসীর বাগাভী থেকে কথাটি আবার আনেন। কুরতুবী দাহহাকের সূত্রে বর্ণনা করেন: ফলকটি নিজেই লাল ইয়াকুতের। এসব বর্ণনার মান তাঁদের কেউ নির্ণয় করেননি। ফলক নিয়ে তাবারানী নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা এনেছেন, ইবন কাসীর সেটি দিয়ে সূরার তাফসীর শেষ করেন। তিনি এর কোনো মান উল্লেখ করেননি, আর এখানে আনা কোনো পাঠে তা নিশ্চিতও হয়নি। তাই শুধু উল্লেখটুকু রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Before Creation",
          "bn": "সৃষ্টির আগেই লেখা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a sound hadith to these four verses. One narration in Sahih Muslim (2653), not attached to this verse and not naming the Tablet, speaks of what was written before creation. 'Abdullah ibn 'Amr ibn al-'As reported: \"I heard Allah's Messenger (ﷺ) as saying: Allah ordained the measures (of quality) of the creation fifty thousand years before He created the heavens and the earth, as His Throne was upon water.\" The verb behind ordained is kataba, He wrote. It sits beside as-Sa'di's description of a Tablet in which everything is recorded.",
            "bn": "এখানে দেখা কোনো তাফসীরই এই চারটি আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। সহীহ মুসলিমের একটি বর্ণনা (২৬৫৩) এ আয়াতের সঙ্গে যুক্ত নয়, ফলকের নামও তাতে নেই। তবে সৃষ্টির আগে যা লেখা হয়েছিল, সে কথা তাতে আছে। আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বলেন: আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, আল্লাহ আসমানসমূহ ও যমীন সৃষ্টির পঞ্চাশ হাজার বছর আগে সৃষ্টিকুলের তাকদীর লিখে রেখেছেন। তিনি বলেন, তখন তাঁর আরশ ছিল পানির উপর। মূল আরবিতে ক্রিয়াটি কাতাবা, তিনি লিখেছেন। সা'দীর বর্ণনায় ফলক এমন জিনিস, যাতে সবকিছু লেখা আছে। হাদীসটি সেই কথার পাশে রাখা যায়।"
          },
          {
            "en": "Several verses keep company with these four. Of muhit, 4:126: ever is Allah, of all things, encompassing, and 89:14, which as-Sa'di cites, your Lord is in observation. Of the Qur'an's rank and keeping, 56:77 and 56:78: it is a noble Qur'an, in a Register well-protected, and 43:4: it is, in the Mother of the Book with Us, exalted and full of wisdom, which echoes Mujahid's gloss. Of the accusations at-Tabari and al-Baghawi report, 69:41 and 69:42: it is not the word of a poet, nor the word of a soothsayer. And of guarding, 15:9.",
            "bn": "কয়েকটি আয়াত এই চারটি আয়াতের সঙ্গী। মুহীত প্রসঙ্গে ৪:১২৬: আল্লাহ সবকিছুকেই পরিবেষ্টন করে আছেন। আর ৮৯:১৪, যা সা'দী উদ্ধৃত করেছেন: তোমার রব অবশ্যই সতর্ক দৃষ্টি রাখছেন। কুরআনের মর্যাদা ও সংরক্ষণ প্রসঙ্গে ৫৬:৭৭ ও ৫৬:৭৮: অবশ্যই তা সম্মানিত কুরআন, সুরক্ষিত কিতাবে লিপিবদ্ধ। আর ৪৩:৪: আমার কাছে উম্মুল কিতাবে তা সমুন্নত, প্রজ্ঞায় পূর্ণ। এ আয়াত মুজাহিদের ব্যাখ্যার সঙ্গে মিলে যায়। তাবারী ও বাগাভী যে অভিযোগগুলোর কথা বলেন, সে প্রসঙ্গে ৬৯:৪১ ও ৬৯:৪২: এটি কোনো কবির কথা নয়, কোনো গণকের কথাও নয়। আর সংরক্ষণ প্রসঙ্গে ১৫:৯।"
          }
        ]
      },
      {
        "h": {
          "en": "When Warnings Stop Arriving",
          "bn": "সতর্কবাণী যখন আর পৌঁছায় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the deniers the text describes, those who denied the Prophet ﷺ in his own day, whom al-Baghawi calls your people, O Muhammad. It licenses nothing against any living person or community, and gives no one a label to fix on a neighbour. Earlier the surah told of believers burned for their faith, and 85:10 still held out repentance to those who burned them. A verse about denial is a warning to hear, not a verdict to hand out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই অস্বীকারকারীদের কথাই বলে, যাদের কথা পাঠে আছে: নবী ﷺ-এর নিজের সময়ে যারা তাঁকে অস্বীকার করেছিল, বাগাভী যাদের বলেন, হে মুহাম্মাদ, তোমার কওম। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। প্রতিবেশীর গায়ে লাগানোর মতো কোনো তকমাও কাউকে দেয় না। এ সূরা আগেই এমন মুমিনদের কথা বলেছে, যাদের ঈমানের জন্য আগুনে পোড়ানো হয়েছিল। আর ৮৫:১০ আয়াত তখনও তাদের পোড়ানো লোকদের সামনে তওবার দরজা খোলা রেখেছিল। অস্বীকার নিয়ে কোনো আয়াত শোনার জন্য সতর্কবাণী, অন্যকে শোনানোর জন্য রায় নয়।"
          },
          {
            "en": "So the reader turns it inward. At-Tabari's two causes, one's own desires and the ways of one's fathers, belong to no single city or century. A person can hear a warning so often that it stops arriving, the state as-Sa'di describes, where signs no longer benefit. The next verse answers fear and false ease alike: no one wronged is out of Allah's sight, and no wrongdoer has a way out from behind. No text consulted here gives a du'a for these verses; a reader may ask, in their own words, not to be left inside their own refusal.",
            "bn": "তাই পাঠক আয়াতটিকে নিজের দিকে ফেরান। তাবারী যে দুটি কারণ বলেছেন, নিজের খেয়ালখুশি আর বাপদাদার রীতি, তা কোনো একটি শহর বা যুগের লোকদের একার নয়। একই সতর্কবাণী বারবার শুনতে শুনতে মানুষ একসময় আর শোনেই না। সা'দী ঠিক এ অবস্থার কথা বলেছেন, যখন নিদর্শন আর কাজে আসে না। পরের আয়াত ভয় আর মিথ্যা নিশ্চিন্তি দুটোরই জবাব দেয়। যার উপর জুলুম হয়, সে আল্লাহর দৃষ্টির বাইরে নয়। যে জুলুম করে, পেছন দিয়ে পালানোর পথ তার নেই। এখানে দেখা কোনো তাফসীর এ আয়াতগুলোর জন্য দোয়া দেয়নি। পাঠক নিজের ভাষায় চাইতে পারেন, আল্লাহ যেন তাকে তার নিজের প্রত্যাখ্যানের ভেতরে ফেলে না রাখেন।"
          }
        ]
      }
    ]
  }
});
