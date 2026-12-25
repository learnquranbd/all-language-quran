/**
 * Tadabbur long-form articles — surah 22.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "22:1": {
    "sections": [
      {
        "h": {
          "en": "The Surah Opens by Calling",
          "bn": "সূরার শুরুতেই ডাক"
        },
        "p": [
          {
            "en": "Surat al-Hajj begins by calling out. The verse has nine words: four call people and command them, and five give the reason. Ya ayyuha n-nas, O people: as-Sa'di says Allah is addressing people altogether, all of them. Al-Qurtubi says the ones meant by the call are those who are answerable for what they do. Ibn Kathir says simply that Allah is commanding His servants. Surat an-Nisa opens with the same four words, and the reflection on 4:1 follows where they lead there.",
            "bn": "সূরা হজ্জ শুরু হয় ডাক দিয়ে। আয়াতে শব্দ নয়টি। চারটি শব্দে ডাক আর আদেশ, বাকি পাঁচটিতে তার কারণ। ইয়া আইয়ুহান নাস, হে মানুষ: সা'দী বলেন, আল্লাহ এখানে সব মানুষকে একসঙ্গে সম্বোধন করছেন। কুরতুবী বলেন, এ ডাকের উদ্দেশ্য মুকাল্লাফ, অর্থাৎ নিজের কাজের জবাব যাদের দিতে হবে। ইবন কাসীরের কথা সোজা: আল্লাহ তাঁর বান্দাদের আদেশ করছেন। সূরা নিসাও শুরু হয়েছে ঠিক এই চার শব্দে। সেখানে কথাটা কোন দিকে গেছে, তা আছে ৪:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "The call keeps returning. The surah addresses people in these words again at 22:5, 22:49 and 22:73, and turns to those who believe at 22:77. This first time it carries a command, and everything after hangs on it: fear your Lord. Then comes inna, indeed, and the news. Ibn Kathir reads the two halves together: Allah commands His servants to fear Him, and tells them what lies ahead of them, the terrors of the Day of Resurrection, its quakes and its changing states.",
            "bn": "ডাকটা এই সূরায় বারবার ফিরে আসে। ২২:৫, ২২:৪৯ ও ২২:৭৩ আয়াতেও মানুষকে এই শব্দেই ডাকা হয়েছে, আর ২২:৭৭ আয়াতে ডাকা হয়েছে ঈমানদারদের। প্রথমবার ডাকের সঙ্গে এসেছে আদেশ, আর পরের সব কথা তারই উপর দাঁড়িয়ে: তোমাদের রবকে ভয় করো। তারপর ইন্না, নিশ্চয়ই, আর তার পরেই খবরটা। ইবন কাসীর দুই অংশ একসঙ্গে পড়েন। আল্লাহ বান্দাদের তাকওয়ার আদেশ দিচ্ছেন, আর জানিয়ে দিচ্ছেন সামনে কী আছে: কিয়ামতের দিনের বিভীষিকা, তার কম্পন আর তার নানা অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down by Night and Day",
          "bn": "রাতে নাযিল, দিনেও নাযিল"
        },
        "p": [
          {
            "en": "Where was the surah revealed? The commentaries read here do not agree. Ibn Kathir calls it Makkan. Al-Baghawi says the same, except for the verses from 22:19 to 22:24. Al-Qurtubi gives, from Ibn 'Abbas (RA) and Mujahid, that it is Makkan except three verses beginning at 22:19; and from ad-Dahhak, Qatada and Ibn 'Abbas again, that it is Madinan except four, 22:52 to 22:55. The majority, he says, hold that it is mixed, part Makkan and part Madinan, and he calls that the soundest view.",
            "bn": "সূরাটি কোথায় নাযিল হয়েছিল? এখানে পড়া তাফসীরগুলো একমত নয়। ইবন কাসীর একে মাক্কী বলেন। বাগাভীও তা-ই বলেন, তবে ২২:১৯ থেকে ২২:২৪ পর্যন্ত আয়াতগুলো বাদে। কুরতুবী ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে আনেন, ২২:১৯ থেকে তিনটি আয়াত ছাড়া সূরাটি মাক্কী। আবার দাহহাক, কাতাদা এবং ইবন আব্বাস (রাঃ) থেকেই আরেক মত আনেন: সূরাটি মাদানী, শুধু ২২:৫২ থেকে ২২:৫৫ এই চারটি আয়াত ছাড়া। তিনি জানান, অধিকাংশ আলেমের মতে সূরাটি মিশ্র, কিছু অংশ মাক্কী, কিছু মাদানী। তাঁর কাছে এটিই সবচেয়ে সঠিক।"
          },
          {
            "en": "His reason lies in the calls themselves: O people, he says, is Makkan, and O you who believe is Madinan. The surah has both. Then he hands on a line from al-Ghaznawi, who counted it among the wonders of the surahs: it came down by night and by day, in travel and at home, in Makkah and in Madinah, in peace and in war. Its two places of prostration belong to the reflections on 22:18 and 22:78. Its opening verses, as a hadith below tells, were heard on the road.",
            "bn": "তাঁর যুক্তি ডাকগুলোর ভেতরেই। তিনি বলেন, হে মানুষ বলে ডাক মাক্কী, আর হে ঈমানদারগণ বলে ডাক মাদানী। এ সূরায় দুটোই আছে। এরপর তিনি গাযনাবীর একটি কথা তুলে দেন। গাযনাবীর চোখে এটি বিস্ময়কর সূরাগুলোর একটি: নাযিল হয়েছে রাতে ও দিনে, সফরে ও ঘরে থাকতে, মক্কায় ও মদীনায়, শান্তিতে ও যুদ্ধে। এর দুটি সিজদার কথা আছে ২২:১৮ ও ২২:৭৮ আয়াতের আলোচনায়। আর শুরুর আয়াত দুটি শোনা গিয়েছিল পথ চলতে চলতে, নিচের এক হাদিস সে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience as a Shield",
          "bn": "আনুগত্য যখন ঢাল"
        },
        "p": [
          {
            "en": "Ittaqu rabbakum: fear your Lord. Al-Qurtubi explains ittiqa' as guarding oneself against something hateful, and gives the sense here: by obeying Him, guard yourselves from His punishment. At-Tabari says nearly the same: beware of your Lord's punishment by obeying Him, so obey Him and do not disobey Him, for His punishment of those He punishes on the Day of Resurrection is severe. Al-Baghawi needs only one clause: beware of His punishment through obedience to Him.",
            "bn": "ইত্তাকূ রব্বাকুম: তোমাদের রবকে ভয় করো। কুরতুবী ইত্তিকা শব্দের মানে বলেন, অপছন্দের কিছু থেকে নিজেকে বাঁচিয়ে চলা। এখানে তাঁর ব্যাখ্যা: আল্লাহর আনুগত্য করে তাঁর শাস্তি থেকে নিজেকে বাঁচাও। তাবারীও প্রায় একই কথা বলেন: আনুগত্য দিয়ে রবের শাস্তি থেকে সাবধান থাকো, তাঁর কথা মানো, নাফরমানি কোরো না। কারণ কিয়ামতের দিন তিনি যাকে শাস্তি দেবেন, তার শাস্তি হবে কঠিন। বাগাভীর এক বাক্যই যথেষ্ট: আনুগত্য করে তাঁর শাস্তি থেকে সতর্ক হও।"
          },
          {
            "en": "What does that look like on an ordinary day? Al-Qurtubi gives two directions: fear Him in His commands, that you should leave them, and in His prohibitions, that you should step into them. The Muyassar names the same pair, carrying out what He commanded and keeping away from what He forbade. Read this way, the command asks for more than a feeling. A person can shiver at the word Hour and change nothing. The guarding is done with the hands, the tongue and the hours of the day.",
            "bn": "সাধারণ একটা দিনে এর চেহারা কেমন? কুরতুবী দুটি দিক দেখান। আল্লাহর আদেশের বেলায় ভয় করো, যেন তা ছেড়ে না দাও। তাঁর নিষেধের বেলায় ভয় করো, যেন তাতে পা না দাও। মুয়াসসারও এই জোড়া কথাই বলে: তিনি যা আদেশ করেছেন তা পালন করা, যা নিষেধ করেছেন তা থেকে দূরে থাকা। এভাবে পড়লে আদেশটা শুধু মনের কাঁপুনি চায় না। কিয়ামতের নাম শুনে কেউ কেঁপে উঠতে পারে, অথচ জীবনে কিছুই বদলাল না। নিজেকে বাঁচানোর কাজটা হয় হাতে, মুখে, আর দিনের প্রতিটি ঘণ্টায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why He Says Your Lord",
          "bn": "কেন বলা হলো তোমাদের রব"
        },
        "p": [
          {
            "en": "The verse does not say fear the Fire, or fear the Day. It says fear your Lord. As-Sa'di hears a reason in the name. He raised them with favours, the open and the hidden, so it is fitting that they fear Him, by leaving the worship of others beside Him, wickedness and disobedience, and by carrying out His commands as far as they are able. There is mercy in that last phrase: what is asked is what a person can do.",
            "bn": "আয়াত বলেনি আগুনকে ভয় করো, বলেনি সেই দিনকে ভয় করো। বলেছে, তোমাদের রবকে ভয় করো। সা'দী এই নামের ভেতরেই কারণ খুঁজে পান। তিনিই মানুষকে প্রকাশ্য ও গোপন নেয়ামত দিয়ে লালন করেছেন, তাই তাঁকে ভয় করাই মানুষের সাজে। সেই ভয় মানে শিরক, পাপাচার আর নাফরমানি ছেড়ে দেওয়া, আর যতটুকু সাধ্যে কুলায় তাঁর আদেশ মেনে চলা। শেষ কথাটুকুতে দয়া আছে: চাওয়া হয়েছে ততটুকুই, যতটুকু মানুষ পারে।"
          },
          {
            "en": "So the command stands between two reasons. One lies behind us: everything we were given before we asked. The other lies ahead, and the rest of the verse tells it. As-Sa'di explains why it is told at all. After the command, he says, Allah mentioned what helps people toward taqwa and warns them against leaving it, and that is the news of the terrors of the Resurrection. The fright is there to help, to send a person toward the Lord who has already been good to him.",
            "bn": "আদেশটি তাই দাঁড়িয়ে আছে দুই কারণের মাঝখানে। একটা কারণ আমাদের পেছনে: চাওয়ার আগেই যা কিছু পেয়েছি। অন্যটা সামনে, আয়াতের বাকি অংশ সে কথাই বলে। কেন বলা হলো, সা'দী তা বুঝিয়ে দেন। আদেশের পর আল্লাহ এমন কথা এনেছেন যা মানুষকে তাকওয়ার পথে সাহায্য করে, আর তা ছেড়ে দেওয়া থেকে সাবধান করে। সেই কথাটা হলো কিয়ামতের বিভীষিকার খবর। ভয় দেখানো হয়েছে সাহায্য করতেই, যেন মানুষ ছুটে যায় সেই রবের দিকে, যিনি আগে থেকেই তার প্রতি দয়ালু।"
          }
        ]
      },
      {
        "h": {
          "en": "Shaken Out of Place",
          "bn": "জায়গা থেকে সরে যাওয়া"
        },
        "p": [
          {
            "en": "Zalzala, says al-Qurtubi, is violent movement. He takes the root from zalla, to slip from a place, to leave it and move, and he gives the phrase zalzala Allahu qadamahu, Allah shook his foot, meaning He made it move. The word, he adds, is used to make a thing sound terrifying. Al-Baghawi has violent movement in a state of terror. The Muyassar pictures the earth itself, moving so hard that all its sides split apart. The ground we stand on without a thought will not hold.",
            "bn": "কুরতুবী বলেন, যালযালা মানে প্রচণ্ড নড়াচড়া। শব্দটির মূল তিনি ধরেন যাল্লা থেকে, অর্থাৎ নিজের জায়গা থেকে সরে যাওয়া, নড়ে যাওয়া। উদাহরণ দেন যালযালাল্লাহু কাদামাহু: আল্লাহ তার পা কাঁপিয়ে দিলেন, মানে নড়িয়ে দিলেন। তিনি আরও বলেন, কোনো কিছুর ভয়াবহতা বোঝাতেও শব্দটি আসে। বাগাভীর ভাষায় এ হলো ভয়ংকর অবস্থায় প্রচণ্ড নড়াচড়া। মুয়াসসার ছবিটা আঁকে মাটির: এত জোরে নড়বে যে জমিনের সব দিক ফেটে যাবে। যে মাটির উপর আমরা কিছু না ভেবেই দাঁড়াই, সে মাটি আর ধরে রাখবে না।"
          },
          {
            "en": "The Qur'an uses this root in four verses, and in two of them it is people who are shaken: the believers of earlier times in 2:214, which al-Qurtubi cites here, and the believers in 33:11, which Ibn Kathir cites. The other two are 99:1, where the earth is shaken, and this verse, where the shaking is named after the Hour. Ibn Kathir says here that the shaking is the fright and dread that come over souls. Between them, the commentators leave neither the ground nor the heart standing still.",
            "bn": "কুরআনে এই মূল এসেছে চারটি আয়াতে, আর তার দুটিতে কেঁপে ওঠে মানুষ। ২:২১৪ আয়াতে আগের যুগের ঈমানদাররা, কুরতুবী যার উল্লেখ করেছেন এখানেই। ৩৩:১১ আয়াতে মুমিনরা, যার উল্লেখ করেছেন ইবন কাসীর। বাকি দুটির একটি ৯৯:১, সেখানে কাঁপে জমিন। অন্যটি এই আয়াত, যেখানে কম্পনের নাম জুড়েছে কিয়ামতের সঙ্গে। ইবন কাসীর এখানে বলেন, কম্পন হলো মানুষের প্রাণে নেমে আসা আতঙ্ক আর ভয়। তাফসীরগুলোর কথা মেলালে মাটিও স্থির থাকে না, অন্তরও না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Date Is Given",
          "bn": "দিন-তারিখ বলা হয়নি"
        },
        "p": [
          {
            "en": "When does it come? Some scholars place this convulsion at the end of this world's life, just before the Hour, and others on the Day of Resurrection itself; the reflection on 22:2 sets out both sides with their reasons. Al-Baghawi reports a short answer from Ibn 'Abbas (RA): the convulsion of the Hour is its rising, so it comes together with it. Ma'arif al-Qur'an sees no contradiction between the two views, since verses and hadiths can be brought for either, and ends with: Allah knows best.",
            "bn": "কম্পনটি কখন আসবে? কোনো কোনো আলেমের মতে দুনিয়ার আয়ুর শেষে, কিয়ামতের ঠিক আগে। অন্যদের মতে কিয়ামতের দিনেই। দুই পক্ষের দলিল সাজানো আছে ২২:২ আয়াতের আলোচনায়। বাগাভী ইবন আব্বাস (রাঃ) থেকে ছোট্ট এক জবাব আনেন: কিয়ামতের কম্পন মানে কিয়ামত কায়েম হওয়া, তাই কম্পন আসবে তার সঙ্গেই। মাআরিফুল কুরআন দুই মতের মধ্যে বিরোধ দেখে না, কারণ আয়াত ও হাদিস থেকে দুটির পক্ষেই দলিল আনা যায়। শেষে বলে, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The verse itself gives no date and no sign to count from. When the Hour will come is known to Allah alone, as the reflection on 7:187 tells. Nor does the verse speak of the earthquakes of our own time. A quake that strikes a town today is not the convulsion named here, and no one can read the date of the Hour from it. The verse passes no judgement on the people whose homes it broke. What they are owed from us is help and prayer.",
            "bn": "আয়াতে কোনো তারিখ নেই, দিন গোনার মতো কোনো আলামতও নেই। কিয়ামত কখন, সে জ্ঞান শুধু আল্লাহর কাছে, ৭:১৮৭ আয়াতের আলোচনায় যেমন এসেছে। আমাদের সময়ের কোনো ভূমিকম্পের কথাও এ আয়াত বলে না। আজ কোনো শহর কেঁপে উঠলে তা এই আয়াতের কম্পন নয়, আর তা দেখে কিয়ামত কবে আসবে, সে কথাও কেউ বলতে পারে না। আর যাদের ঘর ভেঙেছে, তাদের উপর এ আয়াত কোনো রায় দেয় না। আমাদের কাছে তাদের পাওনা সাহায্য আর দোয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Large to Measure",
          "bn": "যার মাপ নেওয়া যায় না"
        },
        "p": [
          {
            "en": "Shay'un 'azim: a tremendous thing. The verse gives no picture yet; the scene waits for 22:2. As-Sa'di says that its measure cannot be taken and its depth cannot be reached. The Muyassar has almost the same words, and adds that no one knows how it will be except the Lord of the worlds. Ibn Kathir heaps up names for it: a great matter, a weighty affair, a dreadful arrival, an appalling event, a wondrous happening.",
            "bn": "শাইউন আযীম: বিশাল এক ব্যাপার। আয়াত এখনো কোনো ছবি আঁকেনি, দৃশ্য আসবে ২২:২ আয়াতে। সা'দী বলেন, এর পরিমাণ মাপা যায় না, এর গভীরতায়ও পৌঁছানো যায় না। মুয়াসসারের কথাও প্রায় এক, সঙ্গে যোগ করে: ব্যাপারটা কেমন হবে, রব্বুল আলামীন ছাড়া কেউ জানে না। ইবন কাসীর একের পর এক নাম দিয়ে যান: বড় এক বিষয়, গুরুতর এক ব্যাপার, ভয়ংকর এক আগমন, ভয়াবহ এক ঘটনা, অবাক করা এক সংঘটন।"
          },
          {
            "en": "As-Sa'di then says what will happen. When the Hour falls, the earth trembles and shakes, the mountains crack and are levelled, become a heap of loose sand and then scattered dust, and people divide into three groups. The sky splits, the sun and the moon are rolled up, the stars are scattered. A reader will hear 73:14 and 56:4 to 56:7 behind his lines. Hearts split at those upheavals, he says, and the hair of children turns grey. All of that stands behind one small word: thing.",
            "bn": "এরপর সা'দী বলেন, সেদিন কী কী ঘটবে। কিয়ামত ঘটলে জমিন কাঁপবে, দুলে উঠবে। পাহাড় ফেটে গুঁড়িয়ে যাবে, হয়ে যাবে ঝুরঝুরে বালির ঢিবি, তারপর উড়ন্ত ধুলা। মানুষ ভাগ হয়ে যাবে তিনটি দলে। আসমান ফাটবে, সূর্য ও চাঁদ গুটিয়ে যাবে, তারা ঝরে পড়বে। তাঁর কথার পেছনে শোনা যায় ৭৩:১৪ আর ৫৬:৪ থেকে ৫৬:৭ আয়াতের সুর। তিনি বলেন, সেই তোলপাড়ে অন্তর ফেটে যাবে, শিশুর চুল পেকে যাবে। এত কিছু দাঁড়িয়ে আছে ছোট্ট একটি শব্দের পেছনে: শাই, এক ব্যাপার।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Companions Caught Up",
          "bn": "পিছিয়ে পড়া সঙ্গীরা ছুটে এলেন"
        },
        "p": [
          {
            "en": "A hadith shows how these words reached a crowd. At-Tirmidhi (3169) records it and grades it hasan sahih: Narrated 'Imran bin Husain: \"We were with the Prophet (ﷺ) on a journey when some of his Companions fell behind. So the Messenger of Allah (ﷺ) raised his voice reciting these two Ayat: \"O mankind! Have Taqwa of your Lord! Verily the earthquake of the hour is a terrible thing...\" up to His saying: but Allah's torment is severe [22:1 and 22:2].\" When his Companions heard that, they hastened to catch up with him, since they knew that he had something to say.",
            "bn": "এই কথাগুলো একদল মানুষের কানে কীভাবে পৌঁছেছিল, এক হাদিসে তা দেখা যায়। তিরমিযী (৩১৬৯) তা বর্ণনা করে হাসান সহীহ বলেছেন। ইমরান ইবন হুসাইন (রাঃ) বলেন: \"আমরা এক সফরে নবী ﷺ-এর সঙ্গে ছিলাম। তাঁর কিছু সাহাবি পেছনে পড়ে গিয়েছিলেন। তখন রাসূলুল্লাহ ﷺ উঁচু গলায় এই দুটি আয়াত পড়লেন: \"হে মানুষ, তোমাদের রবকে ভয় করো! নিশ্চয়ই কিয়ামতের কম্পন এক ভয়ংকর ব্যাপার...\" এই কথা পর্যন্ত: কিন্তু আল্লাহর শাস্তি বড় কঠিন [২২:১ ও ২২:২]।\" সাহাবিরা তা শুনে দ্রুত এগিয়ে এসে তাঁর কাছে পৌঁছালেন, কারণ তাঁরা বুঝেছিলেন তাঁর কিছু বলার আছে।"
          },
          {
            "en": "The narration goes on: \"He (ﷺ) said: 'Do you know what Day this is? That is the Day when Adam will be called. His Lord will call him and say: O Adam, send forth those who are to be sent to the Fire. He will say: O Lord! How many are to be sent to the Fire? He will say: From every one-thousand there are nine-hundred and ninety-nine for the Fire and one for Paradise. So the people despaired as if they would not smile again.\"",
            "bn": "বর্ণনা এগিয়ে চলে: \"তিনি ﷺ বললেন, 'তোমরা কি জানো এটি কোন দিন? এ হলো সেই দিন, যেদিন আদম (আঃ)-কে ডাকা হবে। তাঁর রব তাঁকে ডেকে বলবেন, হে আদম, যাদের জাহান্নামে পাঠানো হবে তাদের পাঠিয়ে দাও। তিনি বলবেন, হে রব, কতজনকে জাহান্নামে পাঠাতে হবে? তিনি বলবেন, প্রতি এক হাজারে নয়শো নিরানব্বই জন জাহান্নামের জন্য, আর একজন জান্নাতের জন্য।' এতে মানুষ এমন হতাশ হয়ে পড়ল, যেন আর কখনো হাসবে না।\""
          },
          {
            "en": "The same narration continues: \"When the Messenger of Allah (ﷺ) saw the state of his Companions, he said: 'Strive hard and receive the good news. By the One in Whose Hand is the soul of Muhammad, you will be counted with two creations who are immense in numbers; Ya'juj and Ma'juj, and those who have died among the progeny of Adam and the progeny of Iblis.'\"",
            "bn": "একই বর্ণনায় এরপর আছে: \"রাসূলুল্লাহ ﷺ সাহাবিদের এই অবস্থা দেখে বললেন, 'আমল করে যাও, আর সুসংবাদ নাও। যাঁর হাতে মুহাম্মাদের প্রাণ তাঁর কসম, তোমাদের গোনা হবে দুই সৃষ্টির সঙ্গে, যারা সংখ্যায় বিপুল: ইয়াজুজ ও মাজুজ, আর আদমের বংশধর ও ইবলীসের বংশধরদের মধ্যে যারা মারা গেছে।'\""
          },
          {
            "en": "He said: \"So some of the people's grief went away, and he (ﷺ) said: 'Strive hard and receive the good news. By the One in Whose Hand is the soul of Muhammad! Among mankind, you are but like the mole on the flank of a camel, or a mark on the foreleg of a beast.'\" The picture is of a small mark on a very large animal, and the good news comes before it.",
            "bn": "তিনি বলেন: \"তখন মানুষের দুঃখ কিছুটা কেটে গেল। তিনি ﷺ বললেন, 'আমল করে যাও, আর সুসংবাদ নাও। যাঁর হাতে মুহাম্মাদের প্রাণ তাঁর কসম! মানুষের মধ্যে তোমরা তো উটের পাঁজরের একটি তিলের মতো, কিংবা পশুর সামনের পায়ের একটি দাগের মতো।'\" ছবিটা বিশাল এক প্রাণীর গায়ে ছোট্ট এক দাগের, আর সুসংবাদের কথাটা এসেছে তারও আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief Answered with Work",
          "bn": "দুঃখের জবাবে আমলের ডাক"
        },
        "p": [
          {
            "en": "The narration beside it in at-Tirmidhi (3168), also from 'Imran (RA), has the Muslims begin to cry at that count, then hear the hope of being a quarter, a third and half of the people of Paradise; the reflection on 22:2 gives that hope in al-Bukhari's wording. Ibn Kathir also sets here the hadith of 'A'isha (RA), that on that Day the matter will be too grave for people to look at each other; its wording is in the reflection on 23:16. The numbers name no living person, and no one may use them to count another among the people of the Fire.",
            "bn": "তিরমিযীর পাশের বর্ণনাটিও (৩১৬৮) ইমরান (রাঃ) থেকে। সেখানে মুসলিমরা সংখ্যাটা শুনে কাঁদতে শুরু করেন, তারপর শোনেন জান্নাতবাসীর এক-চতুর্থাংশ, এক-তৃতীয়াংশ ও অর্ধেক হওয়ার আশা। বুখারীর ভাষায় সেই আশার কথা আছে ২২:২ আয়াতের আলোচনায়। ইবন কাসীর এখানে আয়েশা (রাঃ)-এর হাদিসও এনেছেন: সেদিনের অবস্থা এত কঠিন হবে যে কেউ কারও দিকে তাকানোর কথা ভাববে না। তার ভাষা আছে ২৩:১৬ আয়াতের আলোচনায়। এসব সংখ্যায় কোনো জীবিত মানুষের নাম নেই, আর তা দিয়ে কাউকে জাহান্নামের লোক বলে গোনার অনুমতিও কারও নেই।"
          },
          {
            "en": "What did he say to people who had stopped smiling? He did not tell them to stop being afraid, or to work out who the one in a thousand was. He said, twice, strive hard and receive the good news. In Arabic it is i'malu wa abshiru, and i'malu asks for deeds. That fits what the commentators found in ittaqu: a fear that turns into obedience. The Companions heard these verses from behind on the road and hurried toward the Prophet ﷺ. The call is still being recited, and it still says O people.",
            "bn": "যাদের মুখ থেকে হাসি মিলিয়ে গেছে, তাদের তিনি কী বললেন? বললেন না যে ভয় পেয়ো না, হাজারে সেই একজন কে তা খুঁজতেও বললেন না। দুবার বললেন: আমল করে যাও, আর সুসংবাদ নাও। আরবিতে ই'মালূ ওয়া আবশিরূ, আর ই'মালূ চায় আমল। তাফসীরকারেরা ইত্তাকূ শব্দে যা পেয়েছেন, তার সঙ্গে এ কথা মিলে যায়: এমন ভয়, যা আনুগত্যে গিয়ে দাঁড়ায়। সাহাবিরা পথে পেছন থেকে আয়াত দুটি শুনে নবী ﷺ-এর দিকে ছুটে এসেছিলেন। ডাকটা আজও পড়া হচ্ছে, আর আজও তা বলে: হে মানুষ।"
          }
        ]
      }
    ]
  },
  "22:2": {
    "sections": [
      {
        "h": {
          "en": "A Warning Turned Into a Scene",
          "bn": "সতর্কবাণী থেকে দৃশ্যে"
        },
        "p": [
          {
            "en": "Surat al-Hajj opens with a command and a warning: O people, fear your Lord; indeed the convulsion of the Hour is a tremendous thing (22:1). Then 22:2 turns the warning into a scene: yawma tarawnaha, on the Day you see it. Three pictures follow, a nursing mother, a pregnant woman and a staggering crowd, before the verse names the cause in its last clause. Al-Qurtubi gives the reason the terror is described at all: to urge people to make ready for that Day and to prepare for it with righteous deeds.",
            "bn": "সূরা হজ্জ শুরু হয় একটি আদেশ আর একটি সতর্কবাণী দিয়ে: হে মানুষ, তোমাদের রবকে ভয় করো, নিশ্চয়ই কিয়ামতের কম্পন এক ভয়ংকর ব্যাপার (২২:১)। তারপর ২২:২ সেই সতর্কবাণীকে একটি দৃশ্যে রূপ দেয়: ইয়াওমা তারাওনাহা, যেদিন তোমরা তা দেখবে। এরপর পরপর তিনটি ছবি আসে। দুধ খাওয়ানো এক মা, এক গর্ভবতী নারী, আর টলতে থাকা মানুষের ভিড়। সবশেষে আয়াতটি কারণের নাম বলে। এই বিভীষিকার বর্ণনা কেন দেওয়া হলো, কুরতুবী তা বলে দেন: যাতে মানুষ সেই দিনের জন্য তৈরি হয়, আর নেক আমল দিয়ে তার প্রস্তুতি নেয়।"
          },
          {
            "en": "Whose sight is meant by it? Al-Qurtubi says that for the majority the pronoun returns to the convulsion, strengthened by the nursing and pregnancy that follow, since both belong to this world. Al-Baghawi takes it as the Hour, noting that some say the convulsion. Ibn Kathir treats it as a pronoun of the matter, explained by the words after it. And the convulsion not yet come is called a thing in 22:1, al-Qurtubi notes, because its coming is certain.",
            "bn": "যেদিন তোমরা তা দেখবে, এখানে তা কী? কুরতুবী বলেন, অধিকাংশের মতে সর্বনামটি ফিরে যায় কম্পনের দিকে। পরের দুধ খাওয়ানো আর গর্ভধারণের কথা এ মতকে শক্ত করে, কারণ দুটোই দুনিয়ার বিষয়। বাগাভী একে কিয়ামত ধরেন, তবে জানান, কারও মতে এটি কম্পন। ইবন কাসীরের মতে এটি পুরো বিষয়ের দিকে ইঙ্গিতকারী সর্বনাম, পরের কথাগুলো যার ব্যাখ্যা। আর কুরতুবী বলেন, ২২:১ আয়াতে যে কম্পন এখনো আসেনি তাকে শাই, অর্থাৎ জিনিস বলা হয়েছে, কারণ তার আসা নিশ্চিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Hour, or On It",
          "bn": "কিয়ামতের আগে, না সেদিনই"
        },
        "p": [
          {
            "en": "When does this convulsion come? Ibn Kathir and at-Tabari both record a real disagreement. One side places it in this world, at the end of its life. At-Tabari narrates from Alqama: before the Hour; and from ash-Sha'bi: this is in this world, before the Day of Resurrection. Ibn Jurayj said its convulsion is its portents. Ibn Kathir adds the like from Ibrahim and Ubayd ibn Umayr, and explains that the quake is joined to the Hour because it comes so near it.",
            "bn": "এই কম্পন কখন আসবে? ইবন কাসীর ও তাবারী দুজনেই এখানে একটি সত্যিকারের মতভেদ উল্লেখ করেছেন। এক পক্ষের মতে তা ঘটবে এই দুনিয়াতেই, তার আয়ুর একেবারে শেষে। তাবারী আলকামা থেকে বর্ণনা করেন: কিয়ামতের আগে। শা'বী থেকে বর্ণনা করেন: এটা দুনিয়ায়, কিয়ামত দিবসের আগে। ইবন জুরাইজ বলেন, কিয়ামতের কম্পন মানে তার আলামত। ইবন কাসীর জানান, ইবরাহীম ও উবাইদ ইবন উমাইর থেকেও এমন কথা বর্ণিত। তাঁর ব্যাখ্যায় কম্পনটিকে কিয়ামতের সঙ্গে জোড়া হয়েছে, কারণ তা কিয়ামতের একেবারে কাছে।"
          },
          {
            "en": "The other side places it on the Day of Resurrection itself: terror and quaking in the plains of Judgement, after people rise from their graves. Ibn Kathir says at-Tabari chose this view, and its holders argued from hadiths. At-Tabari's words are firm: the view of Alqama and ash-Sha'bi would stand, were it not that sound reports from the Messenger of Allah ﷺ say otherwise, and the Messenger knows best the meanings of Allah's revelation. A report from the Prophet ﷺ for the first view, he says, has a chain open to question.",
            "bn": "অন্য পক্ষের মতে কম্পনটি ঘটবে কিয়ামত দিবসেই: মানুষ কবর থেকে ওঠার পর হাশরের ময়দানে আতঙ্ক আর প্রকম্পন। ইবন কাসীর জানান, তাবারী এ মতই গ্রহণ করেছেন, আর এর পক্ষের লোকেরা দলিল এনেছেন হাদিস থেকে। তাবারীর ভাষা দৃঢ়। আলকামা ও শা'বীর মত টিকে যেত, যদি রাসূলুল্লাহ ﷺ থেকে এর বিপরীতে সহীহ বর্ণনা না আসত। আর আল্লাহর ওহীর অর্থ রাসূলই সবচেয়ে ভালো জানেন। প্রথম মতের পক্ষে নবী ﷺ থেকে একটি বর্ণনাও আছে, তবে তাবারী বলেন, তার সনদ নিয়ে প্রশ্ন আছে।"
          },
          {
            "en": "Al-Qurtubi frames the split differently. For the majority, he says, the convulsion is in this world, since nursing and carrying a child happen only here; a group placed it on the Day of Resurrection, arguing from the hadith of Imran ibn Husayn, and the wording of Muslim's narration from Abu Sa'id al-Khudri points the same way. Others tie it to the first blowing of the Trumpet, or to the rising of the Hour, as people stir in their graves at the second. Ma'arif al-Qur'an finds texts cited for both views and closes: Allah knows best.",
            "bn": "কুরতুবী একই মতভেদ একটু অন্যভাবে সাজান। তাঁর কথায়, অধিকাংশের মতে কম্পনটি দুনিয়াতেই, কারণ দুধ খাওয়ানো আর গর্ভধারণ কেবল এখানেই ঘটে। আরেক দল একে কিয়ামত দিবসে রেখেছেন, দলিল এনেছেন ইমরান ইবন হুসাইন (রাঃ)-এর হাদিস থেকে। আবু সাঈদ খুদরী (রাঃ) থেকে মুসলিমের বর্ণনার ভাষাও সেদিকে ইঙ্গিত করে। কেউ একে জুড়েছেন শিঙার প্রথম ফুঁকের সঙ্গে, কেউ কিয়ামত কায়েমের সঙ্গে, যখন দ্বিতীয় ফুঁকে মানুষ কবরে নড়ে উঠবে। মাআরিফুল কুরআন দেখায়, দুই মতের পক্ষেই দলিল আনা হয়েছে, তারপর শেষ করে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When Adam Is Called",
          "bn": "যখন আদম (আঃ)-কে ডাকা হবে"
        },
        "p": [
          {
            "en": "Al-Bukhari placed one hadith in his commentary on this verse. Abu Sa'id al-Khudri narrated that the Prophet ﷺ said: \"On the day of Resurrection Allah will say, 'O Adam!' Adam will reply, 'Labbaik our Lord, and Sa'daik.' Then there will be a loud call (saying), 'Allah orders you to take from among your offspring a mission for the (Hell) Fire.' Adam will say, 'O Lord! Who are the mission for the (Hell) Fire?' Allah will say, 'Out of each thousand, take out 999.'\"",
            "bn": "বুখারী এই আয়াতের তাফসীর অধ্যায়ে একটি হাদিস এনেছেন। আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"কিয়ামতের দিন আল্লাহ বলবেন, হে আদম! আদম (আঃ) বলবেন, লাব্বাইকা রব্বানা ওয়া সা'দাইক, হে আমাদের রব, আমি হাজির। তখন উচ্চস্বরে ঘোষণা আসবে: আল্লাহ আপনাকে আদেশ দিচ্ছেন, আপনার সন্তানদের মধ্য থেকে জাহান্নামের দল বের করে দিন। আদম (আঃ) বলবেন, হে রব, জাহান্নামের দল কারা? আল্লাহ বলবেন, প্রতি হাজার থেকে ৯৯৯ জনকে বের করো।\""
          },
          {
            "en": "The hadith continues: \"At that time every pregnant female shall drop her load (have a miscarriage) and a child will have grey hair. And you shall see mankind as in a drunken state, yet not drunk, but severe will be the torment of Allah.\" (When the Prophet ﷺ mentioned this), the people were so distressed (and afraid) that their faces got changed (in color) whereupon the Prophet ﷺ said, \"From Gog and Magog nine-hundred ninety-nine will be taken out and one from you.",
            "bn": "হাদিসটি এগিয়ে চলে: \"সে সময় প্রত্যেক গর্ভবতী তার গর্ভের সন্তান ফেলে দেবে, আর শিশুর চুল পেকে যাবে। আর তুমি মানুষকে দেখবে মাতাল, অথচ তারা মাতাল নয়, বরং আল্লাহর শাস্তি বড় কঠিন।\" নবী ﷺ যখন এ কথা বললেন, মানুষের কাছে তা এত ভারী লাগল যে তাদের চেহারা বদলে গেল। তখন নবী ﷺ বললেন, \"ইয়াজুজ ও মাজুজ থেকে নেওয়া হবে নয়শো নিরানব্বই জন, আর তোমাদের থেকে একজন।"
          },
          {
            "en": "He went on: \"You Muslims (compared to the large number of other people) will be like a black hair on the side of a white ox, or a white hair on the side of a black ox, and I hope that you will be one-fourth of the people of Paradise.\" On that, we said, \"Allahu-Akbar!\" Then he said, \"(I hope that you will be) one-third of the people of Paradise.\" We again said, \"Allahu-Akbar!\" Then he said, \"(I hope that you will be) one-half of the people of Paradise.\" So we said, Allahu Akbar. (Sahih al-Bukhari 4741)",
            "bn": "তিনি আরও বললেন: \"মানুষের ভিড়ে তোমরা হবে সাদা ষাঁড়ের গায়ে একটি কালো চুলের মতো, কিংবা কালো ষাঁড়ের গায়ে একটি সাদা চুলের মতো। আর আমি আশা করি, তোমরা হবে জান্নাতবাসীর এক-চতুর্থাংশ।\" আমরা বললাম, আল্লাহু আকবার। তারপর তিনি বললেন, \"জান্নাতবাসীর এক-তৃতীয়াংশ।\" আমরা আবার বললাম, আল্লাহু আকবার। তারপর তিনি বললেন, \"জান্নাতবাসীর অর্ধেক।\" আমরা বললাম, আল্লাহু আকবার। (সহীহ বুখারী ৪৭৪১)"
          },
          {
            "en": "At-Tirmidhi records a separate report from Imran ibn Husayn: on a journey, with his Companions strung out along the road, the Prophet ﷺ raised his voice with these two verses, 22:1 and 22:2, then asked whether they knew what Day that was, and spoke of Adam being called. At-Tirmidhi grades it hasan sahih. Its wording differs and is not merged with al-Bukhari's. Ibn Kathir notes that Muslim and an-Nasa'i also recorded Abu Sa'id's hadith.",
            "bn": "তিরমিযী ইমরান ইবন হুসাইন (রাঃ) থেকে আলাদা একটি বর্ণনা এনেছেন। এক সফরে সাহাবিরা পথে ছড়িয়ে-ছিটিয়ে পড়েছিলেন। তখন নবী ﷺ উচ্চস্বরে এই দুটি আয়াত পড়লেন, ২২:১ ও ২২:২। তারপর জিজ্ঞেস করলেন, তোমরা কি জানো সেটা কোন দিন? এরপর আদম (আঃ)-কে ডাকার কথা বললেন। তিরমিযী একে হাসান সহীহ বলেছেন। এর ভাষা ভিন্ন, তাই বুখারীর বর্ণনার সঙ্গে মেশানো হয়নি। ইবন কাসীর জানান, আবু সাঈদ (রাঃ)-এর হাদিসটি মুসলিম ও নাসাঈও বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Distracted From Her Nursling",
          "bn": "দুধের শিশু থেকে উদাসীন"
        },
        "p": [
          {
            "en": "Tadhhalu kullu murdi'atin 'amma arda'at: every nursing mother will be distracted from what she nursed. Al-Baghawi reports from Ibn Abbas that tadhhalu means she will be occupied; others say she will forget. Al-Qurtubi defines the word as heedlessness of a thing because a worry or a pain has come over a person and taken the attention. Ibn Kathir explains that the horror of what she sees will take her from the dearest of people to her, the child she is most tender towards, at the very moment she is nursing him.",
            "bn": "তাযহালু কুল্লু মুরদিআতিন আম্মা আরদাআত: প্রত্যেক দুধ খাওয়ানো মা তার দুধের শিশু থেকে উদাসীন হয়ে যাবে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তাযহালু মানে সে ব্যস্ত হয়ে পড়বে। কারও মতে এর অর্থ ভুলে যাবে। কুরতুবীর সংজ্ঞায় শব্দটির মানে: কোনো দুশ্চিন্তা বা যন্ত্রণা এসে মন কেড়ে নেওয়ায় কোনো জিনিস থেকে বেখেয়াল হয়ে যাওয়া। ইবন কাসীর ব্যাখ্যা করেন, যা সে দেখবে তার বিভীষিকা তাকে সরিয়ে নেবে তার সবচেয়ে প্রিয় মানুষটির কাছ থেকে, যে শিশুর প্রতি তার মমতা সবচেয়ে বেশি। আর তা ঘটবে ঠিক দুধ খাওয়ানোর মুহূর্তে।"
          },
          {
            "en": "That, Ibn Kathir says, is why the verse says murdi'a, with the feminine ending, and not murdi'; at-Tabari and al-Baghawi explain that the ending marks a woman in the act of nursing, not merely described as a nursing mother. As-Sa'di draws out the cost: she is made by nature with an intense love for her child, above all in this state, on which its life depends. Ibn Zayd, in at-Tabari, says she leaves her child because of the distress that has come down on her. The verse names the strongest bond it can, and shows even that bond let go.",
            "bn": "ইবন কাসীর বলেন, এ কারণেই আয়াতে স্ত্রীবাচক চিহ্নসহ মুরদিআ বলা হয়েছে, মুরদি' বলা হয়নি। তাবারী ও বাগাভী ব্যাখ্যা করেন, এই চিহ্ন বোঝায় এমন নারী যে এই মুহূর্তে দুধ খাওয়াচ্ছে, শুধু দুধ খাওয়ানোর গুণে পরিচিত নারী নয়। ছবিটার ভার কতখানি, সা'দী তা খুলে দেখান। মায়ের স্বভাবেই সন্তানের প্রতি তীব্র ভালোবাসা গাঁথা, বিশেষ করে এই অবস্থায়, যার উপর শিশুর বেঁচে থাকা নির্ভর করে। তাবারীর বর্ণনায় ইবন যায়দ বলেন, তার উপর যে কষ্ট নেমে আসবে তার কারণে সে সন্তানকে ছেড়ে দেবে। আয়াত বেছে নিয়েছে সবচেয়ে মজবুত বন্ধন, আর দেখিয়েছে সেটিও আলগা হয়ে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Will Anyone Be Pregnant Then",
          "bn": "সেদিন কি কেউ গর্ভবতী থাকবে"
        },
        "p": [
          {
            "en": "Wa tada'u kullu dhati hamlin hamlaha: every pregnant woman will deliver her burden. Al-Hasan, in at-Tabari and al-Baghawi, says the pregnant will cast what is in their wombs before term; Ibn Kathir says before full term, from the intensity of the horror. That raises a question the commentators did not avoid: if the scene is on the Day of Resurrection, will anyone be pregnant or nursing then? Al-Baghawi says al-Hasan's explanation shows the quake is in this world, since there is no pregnancy after the resurrection.",
            "bn": "ওয়া তাদাউ কুল্লু যাতি হামলিন হামলাহা: প্রত্যেক গর্ভবতী তার গর্ভের বোঝা নামিয়ে ফেলবে। তাবারী ও বাগাভীর বর্ণনায় হাসান বলেন, গর্ভবতীরা সময় পূর্ণ হওয়ার আগেই পেটের সন্তান ফেলে দেবে। ইবন কাসীর বলেন, বিভীষিকার প্রচণ্ডতায় সময়ের আগেই প্রসব হবে। এখান থেকে একটি প্রশ্ন ওঠে, আর তাফসীরকারেরা তা এড়িয়ে যাননি। দৃশ্যটি যদি কিয়ামত দিবসের হয়, তখন কি কেউ গর্ভবতী বা দুধ খাওয়ানো অবস্থায় থাকবে? বাগাভী বলেন, হাসানের ব্যাখ্যা দেখায় যে কম্পনটি দুনিয়াতেই, কারণ পুনরুত্থানের পর কোনো গর্ভধারণ নেই।"
          },
          {
            "en": "Those who place it on the Day of Resurrection, al-Baghawi continues, read these words as magnifying the matter, not as literal description, as Arabs say of a calamity that it turned the newborn grey. Al-Qurtubi records al-Mubarrad's same inference, then two answers that may be given: a woman who died pregnant is raised pregnant and delivers from the terror, and one who died nursing is raised so; or the words work like the Day that turns children grey (73:17). Ma'arif al-Qur'an relays the first answer from al-Qurtubi and leaves the matter with: Allah knows best.",
            "bn": "বাগাভী আরও বলেন, যাঁরা একে কিয়ামত দিবসে রাখেন, তাঁরা এ কথাগুলোকে আক্ষরিক বিবরণ নয়, বিষয়টির ভয়াবহতা বোঝানোর ভাষা হিসেবে পড়েন। আরবরা যেমন কোনো বিপদ সম্পর্কে বলে, এটা নবজাতকের চুলও পাকিয়ে দিয়েছে। কুরতুবী মুবাররাদের মুখেও একই সিদ্ধান্ত উল্লেখ করেন। তারপর এর দুটি সম্ভাব্য জবাব আনেন। যে নারী গর্ভবতী অবস্থায় মারা গেছে, সে গর্ভবতী অবস্থায়ই উঠবে, আর আতঙ্কে প্রসব করে ফেলবে। দুধ খাওয়ানো অবস্থায় মারা গেলে সেভাবেই উঠবে। অথবা কথাটি সেই দিনের মতো, যা শিশুদের বুড়ো করে দেয় (৭৩:১৭)। মাআরিফুল কুরআন কুরতুবী থেকে প্রথম জবাবটি এনে বিষয়টি ছেড়ে দেয় এ কথায়: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Drunk Without a Drop",
          "bn": "এক ফোঁটা মদ ছাড়াই মাতাল"
        },
        "p": [
          {
            "en": "Wa tara n-nasa sukara wa ma hum bi-sukara: and you will see the people drunk, yet they are not drunk. The verse states both halves and lets the contradiction stand: drunk to the eye, untouched by any drink. Al-Hasan, in at-Tabari and al-Baghawi, resolves it: drunk from fear, and not drunk from drink. Ibn Jurayj says they are not drunk from drink, and Ibn Zayd that they drank no wine. As-Sa'di turns to the onlooker: you who see them would reckon them drunk with wine, and they are not.",
            "bn": "ওয়া তারান নাসা সুকারা ওয়া মা হুম বিসুকারা: তুমি মানুষকে দেখবে মাতাল, অথচ তারা মাতাল নয়। আয়াত দুটো কথাই বলে, আর বৈপরীত্যটা যেমন আছে তেমনই রেখে দেয়। চোখে দেখলে মাতাল, অথচ কোনো পানীয় ছোঁয়নি। তাবারী ও বাগাভীর বর্ণনায় হাসান এর মীমাংসা করেন: ভয়ে মাতাল, পানীয়তে নয়। ইবন জুরাইজ বলেন, তারা পানীয়তে মাতাল নয়। ইবন যায়দ বলেন, তারা মদ পান করেনি। সা'দী কথা বলেন দর্শকের সঙ্গে: হে দর্শক, তুমি তাদের দেখে ভাববে মদে মাতাল, অথচ তারা তা নয়।"
          },
          {
            "en": "At-Tabari notes that the readers of the great cities read tara, you see, addressed to one person: you will see, O Muhammad, the people drunk at that time. A reading reported from Abu Zur'a ibn Amr ibn Jarir, tura, you are made to see, he sets aside, since the readers agree against it. Al-Qurtubi cites that reading in support of the scholars of meanings, who explain: you will see the people as though they were drunk.",
            "bn": "তাবারী জানান, বড় বড় শহরের কারীরা পড়েছেন তারা, অর্থাৎ তুমি দেখবে, একজনকে সম্বোধন করে: হে মুহাম্মাদ, তুমি সেদিন মানুষকে মাতাল দেখবে। আবু যুরআ ইবন আমর ইবন জারীর থেকে তুরা পাঠও বর্ণিত আছে, যার মানে তোমাকে দেখানো হবে। কারীদের ঐকমত্য এর বিপক্ষে বলে তাবারী এ পাঠ গ্রহণ করেননি। কুরতুবী আবার এই পাঠকেই অর্থবিদ আলেমদের পক্ষে দলিল হিসেবে আনেন। তাঁদের ব্যাখ্যায় মানে দাঁড়ায়: তুমি মানুষকে এমন দেখবে যেন তারা মাতাল।"
          },
          {
            "en": "Hamza and al-Kisa'i, al-Qurtubi and al-Baghawi report, read sakra wa ma hum bi-sakra, without the long vowel; both forms are plurals of sakran, like kasla and kasala. At-Tabari gives sakra as the reading of most Kufan readers and sukara as that of Madina and Basra, and rules both widely transmitted and close in meaning, so that whichever one reads is right. Al-Bukhari, after the hadith above, notes that Jarir, Isa ibn Yunus and Abu Mu'awiya narrated the words from al-A'mash as sakra. Either way, the paradox is the same.",
            "bn": "কুরতুবী ও বাগাভী জানান, হামযা ও কিসাঈ পড়েছেন সাকরা ওয়া মা হুম বিসাকরা, দীর্ঘ স্বর ছাড়া। দুটোই সাকরান শব্দের বহুবচন, যেমন কাসলা আর কাসালা। তাবারীর বর্ণনায় কুফার অধিকাংশ কারী পড়েছেন সাকরা, আর মদীনা ও বসরার কারীরা সুকারা। তাঁর রায়ে দুটো পাঠই ব্যাপকভাবে প্রচলিত, অর্থও কাছাকাছি, তাই যেটাই পড়া হোক, সঠিক। বুখারী ওপরের হাদিসটির পরে উল্লেখ করেছেন, জারীর, ঈসা ইবন ইউনুস ও আবু মুআবিয়া আ'মাশ থেকে শব্দটি সাকরা হিসেবে বর্ণনা করেছেন। যেভাবেই পড়া হোক, বৈপরীত্যটা একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Given Last",
          "bn": "কারণটা আসে সবশেষে"
        },
        "p": [
          {
            "en": "The verse does not end with the quake. It ends with a cause: but the punishment of Allah is severe. At-Tabari reads the clause as the reason for the drunkenness: they became drunk from fear of Allah's punishment, on seeing the distress and immense terror before them, while knowing how severe His punishment is. The Muyassar says the severity of the punishment took away their minds and their perception. As-Sa'di says that is why it took away their minds, emptied their hearts and filled them with fright.",
            "bn": "আয়াত কম্পনের কথায় শেষ হয় না, শেষ হয় একটি কারণে: কিন্তু আল্লাহর শাস্তি বড় কঠিন। তাবারী এ অংশকে মাতাল অবস্থার কারণ হিসেবে পড়েন। সামনের কষ্ট আর ভয়াবহ বিভীষিকা চোখে দেখে তারা আল্লাহর শাস্তির ভয়ে মাতাল হয়ে গেছে, কারণ তারা জানে তাঁর শাস্তি কত কঠিন। মুয়াসসার বলে, শাস্তির তীব্রতা তাদের বুদ্ধি আর বোধ কেড়ে নিয়েছে। সা'দী বলেন, এ কারণেই তা তাদের বুদ্ধি কেড়ে নিয়েছে, অন্তর খালি করে দিয়েছে আর আতঙ্কে ভরে দিয়েছে। তাদের টলিয়ে দিচ্ছে মদ নয়, শুধু কম্পনও নয়, বরং যা আসছে বলে তারা জানে, তা-ই।"
          },
          {
            "en": "As-Sa'di then sets the scene among others the Qur'an draws of that Day: hearts reach the throats and eyes stare; no parent will avail a child, nor a child a parent (31:33); a man flees from his brother, his mother and his father, his wife and his sons, each with a concern enough for himself (80:34 to 80:37). The nursing mother of this verse belongs to that company. The bond that seemed the last to break is the first the verse shows breaking.",
            "bn": "এরপর সা'দী দৃশ্যটিকে রাখেন সেই দিনের অন্যান্য কুরআনী ছবির পাশে। কলিজা উঠে আসবে কণ্ঠনালীতে, চোখ স্থির হয়ে যাবে। কোনো পিতা সন্তানের কাজে আসবে না, কোনো সন্তানও পিতার কাজে আসবে না (৩১:৩৩)। মানুষ পালাবে তার ভাই, মা, বাবা, স্ত্রী আর সন্তানদের কাছ থেকে, কারণ সেদিন প্রত্যেকের নিজের চিন্তাই যথেষ্ট হবে (৮০:৩৪ থেকে ৮০:৩৭)। এ আয়াতের দুধ খাওয়ানো মা সেই দলেরই একজন। যে বন্ধন সবার শেষে ছিঁড়বে বলে মনে হতো, আয়াত সেটিকেই প্রথমে ছিঁড়তে দেখায়। তাই দুনিয়ার কোনো সম্পর্ক যেন কারও নিজের প্রস্তুতির বিকল্প না হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ready While Time Remains",
          "bn": "সময় থাকতেই প্রস্তুতি"
        },
        "p": [
          {
            "en": "As-Sa'di ends where the surah began, with the fear of Allah. Whoever has sense and knows that all of this lies ahead of him, he says, should make ready for it, and not let long hopes distract him until he abandons good deeds. Let the fear of Allah be the garment next to his skin and dread of Him the cloak over it, and let the love of Allah and His remembrance be the spirit of his deeds. Al-Qurtubi said the same in fewer words: the terror is described to stir readiness, and preparation with righteous deeds.",
            "bn": "সূরাটি যেখান থেকে শুরু হয়েছিল, সা'দী শেষ করেন সেখানেই, আল্লাহর ভয়ে। তিনি বলেন, যে বুদ্ধিমান জানে এসবই তার সামনে আছে, তার উচিত এর জন্য প্রস্তুতি নেওয়া। লম্বা আশা যেন তাকে এতটা ভুলিয়ে না রাখে যে সে আমলই ছেড়ে দেয়। আল্লাহর তাকওয়া হোক তার গায়ের সঙ্গে লেগে থাকা জামা, আর তাঁর ভয় হোক তার ওপরের চাদর। আল্লাহর ভালোবাসা আর তাঁর জিকির হোক তার সব আমলের প্রাণ। কুরতুবী একই কথা বলেছেন আরও কম শব্দে: বিভীষিকার বর্ণনা দেওয়া হয়েছে, যাতে মানুষ তৈরি হয় আর নেক আমল দিয়ে প্রস্তুতি নেয়।"
          },
          {
            "en": "The hadith gives the other half. When the Companions' faces changed, the Prophet ﷺ did not take back the count; he answered it with hope, a quarter, a third, then half of the people of Paradise, and each time they said Allahu Akbar. The verse asks for a fear that ends in action, not in despair. It also describes what that Day will do to people, and nothing more: it gives no one a licence to count any living person or community among the party of the Fire. That reckoning belongs to Allah alone.",
            "bn": "হাদিসটি বাকি অর্ধেক কথা বলে দেয়। সাহাবিদের চেহারা যখন বদলে গেল, নবী ﷺ হিসাবটা ফিরিয়ে নেননি। তিনি জবাব দিলেন আশা দিয়ে: জান্নাতবাসীর এক-চতুর্থাংশ, এক-তৃতীয়াংশ, তারপর অর্ধেক। আর প্রতিবার তাঁরা বললেন, আল্লাহু আকবার। আয়াত এমন ভয় চায়, যা আমলে গিয়ে শেষ হয়, হতাশায় নয়। আয়াতটি সেই দিন মানুষের কী অবস্থা করবে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়কে জাহান্নামের দলে গোনার অনুমতি এ আয়াত কাউকে দেয় না। সেই হিসাব কেবল আল্লাহর।"
          }
        ]
      }
    ]
  },
  "22:4": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Begun in 22:3",
          "bn": "আগের আয়াতে শুরু হওয়া বাক্য"
        },
        "p": [
          {
            "en": "Kutiba 'alayhi annahu man tawallahu fa-annahu yudilluhu wa-yahdihi ila 'adhabi-s-sa'ir: it has been written against him that whoever takes him as a patron, he will lead him astray and guide him to the punishment of the Blaze. The verse cannot stand on its own. Its him points back to 22:3: and of the people is he who disputes about Allah without knowledge and follows every rebellious devil. That verse names the follower. This verse tells what has been settled about the leader he follows.",
            "bn": "কুতিবা আলাইহি আন্নাহু মান তাওয়াল্লাহু ফাআন্নাহু ইউদিল্লুহু ওয়া ইয়াহদীহি ইলা আযাবিস সাঈর: তার ব্যাপারে লিখে রাখা হয়েছে, যে কেউ তাকে অভিভাবক বানাবে, সে তাকে পথভ্রষ্ট করবে আর পথ দেখিয়ে নিয়ে যাবে জ্বলন্ত আগুনের শাস্তির দিকে। আয়াতটি একা দাঁড়াতে পারে না। এর 'তার' শব্দটি ফিরে যায় ২২:৩-এর দিকে: মানুষের মধ্যে কেউ কেউ না জেনে আল্লাহকে নিয়ে তর্ক করে, আর প্রত্যেক অবাধ্য শয়তানের অনুসরণ করে। সেখানে অনুসারীর পরিচয়। এখানে জানানো হচ্ছে, যার অনুসরণ সে করে, তার ব্যাপারে কী ফয়সালা হয়ে আছে।"
          },
          {
            "en": "The setting matters. The surah opened in 22:1 and 22:2 with the convulsion of the Hour, a day when a nursing mother forgets the child at her breast. Against that warning, 22:3 sets a man who argues instead of preparing, and 22:4 shows where his chosen leader takes him. Al-Baghawi marks what follows in one clause: then He bound the proof upon those who deny the resurrection. He moves on to 22:5, with its argument from the womb and the rain-quickened earth. The verse stands between a warning and a proof.",
            "bn": "প্রেক্ষাপটটা গুরুত্বপূর্ণ। সূরার শুরু ২২:১ ও ২২:২-এ, কিয়ামাতের কম্পন দিয়ে। সেদিন দুধ খাওয়ানো মা কোলের শিশুকেও ভুলে যাবে। এমন সতর্কবাণীর পরে ২২:৩ দেখায় এক মানুষকে, যে প্রস্তুতি না নিয়ে তর্কে নেমেছে। আর ২২:৪ দেখায়, নিজের বেছে নেওয়া নেতা তাকে কোথায় নিয়ে যায়। এরপর কী আসছে, বাগাভী তা একটি বাক্যে চিহ্নিত করেন: তারপর তিনি পুনরুত্থান অস্বীকারকারীদের উপর প্রমাণ অকাট্য করলেন। তিনি চলে যান ২২:৫-এ, যেখানে মাতৃগর্ভ আর বৃষ্টিতে জেগে ওঠা মাটি থেকে যুক্তি। আয়াতটির জায়গা তাই এক সতর্কবাণী আর এক প্রমাণের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarreller the Reports Name",
          "bn": "বর্ণনায় নাম আসা এক তার্কিক"
        },
        "p": [
          {
            "en": "Ibn Kathir records an occasion. As-Suddi reported from Abu Malik that this verse came down about an-Nadr ibn al-Harith, and Ibn Kathir adds that Ibn Jurayj said the same. Ma'arif al-Qur'an, commenting on 22:3 and 22:4 together, also names an-Nadr and calls him a very quarrelsome man: he claimed the angels were Allah's daughters, called the Qur'an a book of fables about earlier peoples, and denied the Judgment and the raising of the dead. The articles on 22:7 and 22:9 take up the same man and his manner.",
            "bn": "ইবন কাসীর একটি শানে নুযূল উল্লেখ করেন। সুদ্দী আবু মালিক থেকে বর্ণনা করেছেন, আয়াতটি নাযিল হয়েছিল নাদর ইবনুল হারিস সম্পর্কে। ইবন কাসীর যোগ করেন, ইবন জুরাইজও একই কথা বলেছেন। মাআরিফুল কুরআন ২২:৩ ও ২২:৪ একসঙ্গে আলোচনা করতে গিয়ে নাদরেরই নাম নেয়। তার বর্ণনায় লোকটা ছিল ভীষণ ঝগড়াটে। সে দাবি করত, ফেরেশতারা আল্লাহর কন্যা। কুরআনকে বলত আগের জাতিদের উপকথার বই। বিচার দিবস আর মৃতদের পুনরুত্থান সে মানত না। ২২:৭ ও ২২:৯-এর প্রবন্ধে এই লোক আর তার ধরন নিয়ে আলোচনা আছে।"
          },
          {
            "en": "Ma'arif adds the rule that keeps the name from becoming a fence: although the verse relates to a particular person, its message applies to all who are in a similar situation. Ibn Kathir also relays two short stories, one through a chain of Ibn Abi Hatim and one from Layth ibn Abi Sulaym from Mujahid, about men who mocked Allah and were struck down. He grades neither, and nothing here is built on them. None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it.",
            "bn": "নামটা যেন বেড়া হয়ে না দাঁড়ায়, মাআরিফ সে নিয়মও জুড়ে দেয়: আয়াতটি একজন নির্দিষ্ট মানুষকে ঘিরে এলেও এর বার্তা খাটে একই অবস্থায় থাকা সবার উপর। ইবন কাসীর দুটি ছোট কাহিনিও আনেন। একটি ইবন আবী হাতিমের সনদে, অন্যটি লাইস ইবন আবী সুলাইমের মাধ্যমে মুজাহিদ থেকে। দুটিই এমন লোকের কথা, যারা আল্লাহকে নিয়ে ঠাট্টা করেছিল আর আঘাতে ধ্বংস হয়েছিল। তিনি কোনোটিরই মান উল্লেখ করেননি, আর এখানে সেগুলোর উপর কিছু দাঁড় করানো হয়নি। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Decreed Concerning the Devil",
          "bn": "শয়তানের ব্যাপারে ফয়সালা"
        },
        "p": [
          {
            "en": "Kutiba 'alayhi: it has been written against him. At-Tabari states the meaning plainly: kutiba here means qudiya, it has been decreed, and the pronoun in 'alayhi refers to the devil. He supports it from Qatada, who said it was written against the devil that whoever of Allah's creation follows him, and from Mujahid, through two chains, whose gloss is the devil, followed him. Al-Qurtubi relays from Qatada and Mujahid that the patron meant is the devil, and al-Baghawi opens with the words at-Tabari used: decreed against the devil.",
            "bn": "কুতিবা আলাইহি: তার ব্যাপারে লিখে রাখা হয়েছে। তাবারী অর্থটা সোজাসুজি বলেন: এখানে কুতিবা মানে কুদিয়া, ফয়সালা করা হয়েছে। আর আলাইহি-র সর্বনাম শয়তানকে বোঝায়। প্রমাণ হিসেবে তিনি কাতাদার কথা আনেন: শয়তানের ব্যাপারে লিখে রাখা হয়েছে যে আল্লাহর সৃষ্টির মধ্যে যে কেউ তার অনুসরণ করবে। মুজাহিদের কথাও আনেন দুটি সনদে, যার ব্যাখ্যা সংক্ষিপ্ত: শয়তান, তার অনুসরণ করল। কুরতুবী কাতাদা ও মুজাহিদ থেকে বর্ণনা করেন যে যাকে অভিভাবক বানানো হয়, সে শয়তান। বাগাভীও শুরু করেন তাবারীর শব্দেই: শয়তানের ব্যাপারে ফয়সালা হয়েছে।"
          },
          {
            "en": "The others use the vocabulary of decree. The Muyassar says Allah decreed and ordained concerning this devil that he leads astray everyone who follows him. As-Sa'di glosses kutiba with a verb of decree: it was ordained for this rebellious devil. Ibn Kathir, after citing Mujahid, calls it a writing of decree. On who the him is and what written means, the commentaries fetched here agree. What they describe as settled is the devil's part and its end: what he does to those who follow him, and where he takes them.",
            "bn": "বাকিরাও তাকদীরের ভাষায় কথা বলেন। মুয়াসসার বলে, আল্লাহ এই শয়তানের ব্যাপারে ফয়সালা ও নির্ধারণ করেছেন যে, যে-ই তার অনুসরণ করবে, তাকে সে পথভ্রষ্ট করবে। সা'দী কুতিবার ব্যাখ্যা করেন তাকদীরের একটি ক্রিয়া দিয়ে: এই অবাধ্য শয়তানের জন্য তা নির্ধারিত হয়েছে। ইবন কাসীর মুজাহিদের কথা উদ্ধৃত করে একে বলেন তাকদীরের লেখা। 'তার' বলতে কে, আর 'লেখা' মানে কী, এ দুই প্রশ্নে এখানে আনা তাফসীরগুলো একমত। তাঁদের বর্ণনায় যা স্থির হয়ে আছে, তা শয়তানের ভূমিকা আর তার পরিণতি: অনুসারীদের সঙ্গে সে কী করে, আর তাদের কোথায় নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking Him as Patron",
          "bn": "শয়তানকে অভিভাবক বানানো"
        },
        "p": [
          {
            "en": "Man tawallahu: whoever takes him as a wali, a patron and close ally. Mujahid, in at-Tabari's chains, glosses it with a plainer verb: ittaba'ahu, he followed him. Al-Baghawi and as-Sa'di give the same gloss. Ibn Kathir adds a second verb that sharpens it: ittaba'ahu wa-qalladahu, he followed him and imitated him. On these readings, taking the devil as patron is no formal oath of loyalty. It is following, and copying what one follows, which is the very act 22:3 named in wa-yattabi'u: and he follows every rebellious devil.",
            "bn": "মান তাওয়াল্লাহু: যে তাকে ওলী বানায়, অর্থাৎ অভিভাবক ও ঘনিষ্ঠ বন্ধু। তাবারীর সনদে মুজাহিদ এর ব্যাখ্যা দেন আরও সহজ এক ক্রিয়া দিয়ে: ইত্তাবাআহু, তার অনুসরণ করল। বাগাভী ও সা'দীও একই ব্যাখ্যা দেন। ইবন কাসীর আরেকটি ক্রিয়া জুড়ে অর্থটা আরও ধারালো করেন: ইত্তাবাআহু ওয়া কাল্লাদাহু, তার অনুসরণ করল আর তার অন্ধ অনুকরণ করল। এই ব্যাখ্যায় শয়তানকে অভিভাবক বানানো মানে আনুষ্ঠানিক কোনো আনুগত্যের শপথ নয়। মানে হলো পেছনে চলা, আর যার পেছনে চলা হয় তাকে নকল করা। ২২:৩ ঠিক এই কাজটারই নাম দিয়েছিল ওয়া ইয়াত্তাবিউ শব্দে: আর সে প্রত্যেক অবাধ্য শয়তানের অনুসরণ করে।"
          },
          {
            "en": "The same verb returns elsewhere with the same weight. In 16:99 and 16:100 the Qur'an says of the devil that he has no authority over those who have believed and rely upon their Lord; his authority is only over those who take him as an ally, alladhina yatawallawnahu, and those who through him associate others with Allah. Read beside 22:4, the two passages fit together. The devil's reach is measured by who turns to him. The man in 22:3 was not captured; he chose a leader, and the decree describes what that leader does.",
            "bn": "একই ক্রিয়া অন্য জায়গায়ও ফিরে আসে, একই ভার নিয়ে। ১৬:৯৯ ও ১৬:১০০ আয়াতে কুরআন শয়তান সম্পর্কে বলে: যারা ঈমান এনেছে আর নিজেদের রবের উপর ভরসা রাখে, তাদের উপর তার কোনো ক্ষমতা নেই। তার ক্ষমতা কেবল তাদের উপর, যারা তাকে অভিভাবক বানায়, আল্লাযীনা ইয়াতাওয়াল্লাওনাহু, আর যারা তার কারণে আল্লাহর সঙ্গে শরীক করে। ২২:৪-এর পাশে রেখে পড়লে দুটি অংশ মিলে যায়। শয়তানের নাগাল কতদূর, তা ঠিক হয় কে তার দিকে ফেরে তা দিয়ে। ২২:৩-এর লোকটিকে কেউ বন্দি করে আনেনি। সে নিজেই নেতা বেছে নিয়েছে, আর ফয়সালাটি বলে দেয় সেই নেতা কী করে।"
          },
          {
            "en": "The conditional matters too. Man tawallahu is open: whoever turns to him, of any people and any age. Qatada's wording in at-Tabari says as much: whoever of Allah's creation follows the devil. So the verse does not draw a line around one man of Makkah. It describes a road and everyone who takes it. The reports about a single quarreller, set out above, are where some commentators begin the verse's story, not where its meaning ends, as Ma'arif itself says.",
            "bn": "শর্তবাচক গঠনটাও লক্ষ করার মতো। মান তাওয়াল্লাহু খোলা কথা: যে-ই তার দিকে ফেরে, যে জাতিরই হোক, যে যুগেরই হোক। তাবারীতে কাতাদার শব্দও তাই বলে: আল্লাহর সৃষ্টির মধ্যে যে কেউ শয়তানের অনুসরণ করে। কাজেই আয়াতটি মক্কার একজন মানুষকে ঘিরে কোনো সীমারেখা টানে না। এ এক পথের বর্ণনা, আর সেই পথে যে-ই হাঁটে তার বর্ণনা। এক তার্কিককে নিয়ে যে বর্ণনাগুলো ওপরে এসেছে, সেখান থেকে কোনো কোনো মুফাসসির আয়াতের কাহিনি শুরু করেন। কিন্তু অর্থ সেখানে থেমে যায় না, মাআরিফ নিজেই তা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Pronouns, Two People",
          "bn": "দুই সর্বনাম, দুই মানুষ"
        },
        "p": [
          {
            "en": "Fa-annahu yudilluhu: then he leads him astray. Two people are folded into two small pronouns, and at-Tabari sorts them out. The misleader is the devil; the attached hu, him, goes back to man, whoever took him as patron. So the clause runs: the devil misleads whoever follows him. At-Tabari then paraphrases the whole: it was decreed against the devil that he leads his followers astray and does not guide them to the truth. The Muyassar repeats that last phrase almost word for word.",
            "bn": "ফাআন্নাহু ইউদিল্লুহু: তবে সে তাকে পথভ্রষ্ট করবে। ছোট দুটি সর্বনামের ভেতরে দুজন মানুষ ভাঁজ হয়ে আছে, আর তাবারী তাদের আলাদা করে দেখান। পথভ্রষ্ট করে শয়তান। আর শেষের 'হু', অর্থাৎ তাকে, ফিরে যায় 'মান'-এর দিকে, মানে যে তাকে অভিভাবক বানিয়েছে। তাহলে বাক্যটা দাঁড়ায়: যে শয়তানের অনুসরণ করে, শয়তান তাকে পথভ্রষ্ট করে। এরপর তাবারী গোটা কথাটা নিজের ভাষায় বলেন: শয়তানের ব্যাপারে ফয়সালা হয়েছে যে সে তার অনুসারীদের পথভ্রষ্ট করবে, তাদের সত্যের দিকে পথ দেখাবে না। মুয়াসসার শেষ কথাটা প্রায় হুবহু দোহরায়।"
          },
          {
            "en": "As-Sa'di fills out yudilluhu with two clauses: he leads him astray from the truth, and he keeps him away from the straight path. The negative half matters as much as the positive. At-Tabari, the Muyassar and as-Sa'di agree on what the devil never gives: arrival at the truth. A follower may still feel led, even certain of the case he began to argue in 22:3. The Qur'an names that condition in 43:37: the devils avert them from the way, while they think that they are rightly guided.",
            "bn": "সা'দী ইউদিল্লুহু-র ব্যাখ্যা দেন দুটি বাক্যাংশে: সে তাকে সত্য থেকে বিপথে নেয়, আর সিরাতুল মুস্তাকীম থেকে দূরে সরিয়ে রাখে। না-বাচক দিকটাও হ্যাঁ-বাচক দিকের মতোই জরুরি। তাবারী, মুয়াসসার আর সা'দী একমত, শয়তান কখনো যা দেয় না তা হলো সত্যে পৌঁছানো। তবু অনুসারী নিজেকে পথপ্রাপ্ত মনে করতে পারে। ২২:৩-এ যে তর্ক সে শুরু করেছিল, তার ব্যাপারে নিশ্চিতও থাকতে পারে। ৪৩:৩৭ আয়াতে কুরআন এই অবস্থার কথাই বলে: শয়তানরা তাদের পথ থেকে ফিরিয়ে রাখে, অথচ তারা ভাবে তারা সঠিক পথেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance That Runs Downhill",
          "bn": "যে পথ দেখানো নিচে নামায়"
        },
        "p": [
          {
            "en": "Then the verse uses a word no one expects of a devil: wa-yahdihi, and he guides him. Hidaya is the Qur'an's word for being shown the right way, and here its destination is 'adhabi-s-sa'ir, the punishment of the Blaze. The irony is deliberate and bitter. At-Tabari explains how the devil guides: he drives whoever follows him to the punishment of Jahannam, the kindled fire, and that driving is done by calling him to obey the devil and disobey ar-Rahman, the Most Merciful. That, he says, is the devil's guidance of his follower.",
            "bn": "তারপর আয়াতটি এমন এক শব্দ ব্যবহার করে, যা শয়তানের বেলায় কেউ আশা করে না: ওয়া ইয়াহদীহি, আর সে তাকে পথ দেখাবে। হিদায়াত কুরআনের শব্দ, সঠিক পথ দেখানোর জন্য। অথচ এখানে তার গন্তব্য আযাবিস সাঈর, জ্বলন্ত আগুনের শাস্তি। এই বিদ্রূপ ইচ্ছাকৃত, আর তিক্ত। শয়তান কীভাবে পথ দেখায়, তাবারী তা ব্যাখ্যা করেন। যে তার অনুসরণ করে, তাকে সে হাঁকিয়ে নিয়ে যায় প্রজ্বলিত জাহান্নামের শাস্তির দিকে। আর এই হাঁকিয়ে নেওয়াটা ঘটে ডাক দিয়ে: নিজের আনুগত্যের দিকে আর রহমানের নাফরমানির দিকে। তাবারী বলেন, অনুসারীকে শয়তানের পথ দেখানো এটাই।"
          },
          {
            "en": "Ibn Kathir divides the verse between two worlds: he misleads him in this world, and in the Hereafter he leads him to the punishment of the Blaze. The same verb is used of the damned elsewhere. In 37:23 the command on the Day is fa-hduhum ila sirati-l-jahim, and guide them to the path of Hellfire. And in 14:22 the devil himself, once the matter is decided, admits the only tool he ever had: I had no authority over you except that I invited you, and you responded to me. At-Tabari's by calling him and that confession meet.",
            "bn": "ইবন কাসীর আয়াতটিকে দুই জগতে ভাগ করেন: দুনিয়ায় সে তাকে পথভ্রষ্ট করে, আর আখিরাতে টেনে নিয়ে যায় জ্বলন্ত আগুনের শাস্তির দিকে। জাহান্নামীদের বেলায় একই ক্রিয়া অন্যত্রও এসেছে। ৩৭:২৩ আয়াতে সেদিনের হুকুম: ফাহদূহুম ইলা সিরাতিল জাহীম, তাদের জাহান্নামের পথ দেখাও। আর ১৪:২২ আয়াতে সব ফয়সালা হয়ে যাওয়ার পর শয়তান নিজেই স্বীকার করে, তার হাতে একটাই উপায় ছিল: তোমাদের উপর আমার কোনো ক্ষমতা ছিল না, আমি শুধু তোমাদের ডেকেছিলাম, আর তোমরা আমার ডাকে সাড়া দিয়েছিলে। তাবারীর 'ডাক দিয়ে' কথাটা আর শয়তানের এই স্বীকারোক্তি এক জায়গায় এসে মেলে।"
          },
          {
            "en": "As-sa'ir is glossed by at-Tabari and the Muyassar alike as Jahannam al-mawqada, Hell that has been kindled. Ibn Kathir gathers four words to describe it: hot, painful, harrowing and unsettling. The Muyassar adds the reason in a short phrase, jaza'a ittiba'ihi iyyahu, as the recompense for his following him. The end is not pictured as an accident that befalls the follower on the way. It is where the road he chose was always heading, and the verse names the end in the same breath as the choice.",
            "bn": "তাবারী ও মুয়াসসার দুজনেই আস-সাঈরের ব্যাখ্যা দেন জাহান্নাম আল-মাওকাদা, প্রজ্বলিত জাহান্নাম। ইবন কাসীর এর বর্ণনায় চারটি শব্দ জড়ো করেন: উত্তপ্ত, যন্ত্রণাদায়ক, অস্থির করে তোলা আর বিচলিত করা। মুয়াসসার ছোট্ট এক কথায় কারণটাও বলে দেয়: জাযাআ ইত্তিবাইহি ইয়্যাহু, তার অনুসরণ করার প্রতিফল হিসেবে। পরিণতিটাকে এখানে পথে হঠাৎ ঘটে যাওয়া দুর্ঘটনা হিসেবে দেখানো হয়নি। বেছে নেওয়া পথটা শুরু থেকেই ওদিকে যাচ্ছিল। আয়াতটিও বেছে নেওয়ার কথা আর পরিণতির কথা এক নিঃশ্বাসে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deputy of Iblis",
          "bn": "ইবলীসের খাঁটি প্রতিনিধি"
        },
        "p": [
          {
            "en": "As-Sa'di turns from the devil back to the man of 22:3 and gives him a hard title: this is truly a deputy of Iblis. His proof is another verse about the devil and the Blaze, 35:6: he only invites his party to be among the companions of the Blaze. The disputer, as-Sa'di explains, has combined his own going astray with setting out to lead people astray, while he is himself a follower and imitator of every rebellious devil. He calls the result darknesses, some of them upon others, in the words of 24:40.",
            "bn": "সা'দী শয়তান থেকে আবার ২২:৩-এর মানুষটির দিকে ফেরেন, আর তাকে এক কঠিন উপাধি দেন: এ সত্যিই ইবলীসের প্রতিনিধি। প্রমাণ হিসেবে আনেন শয়তান আর জ্বলন্ত আগুন নিয়ে আরেকটি আয়াত, ৩৫:৬: সে তো তার দলকে কেবল এজন্যই ডাকে, যেন তারা জ্বলন্ত আগুনের বাসিন্দা হয়। সা'দীর ব্যাখ্যায় এই তার্কিক নিজের পথভ্রষ্টতার সঙ্গে মানুষকে পথভ্রষ্ট করার চেষ্টাও যোগ করেছে। অথচ সে নিজেই প্রত্যেক অবাধ্য শয়তানের অনুসারী ও অন্ধ অনুকারী। ফলটাকে তিনি ২৪:৪০-এর ভাষায় বলেন: অন্ধকারের উপর অন্ধকার, স্তরে স্তরে।"
          },
          {
            "en": "He then widens the verse. Most of those who argue for disbelief and for innovation in religion, he says, are imitators, disputing without knowledge. Ibn Kathir's abridged English, on 22:3 and 22:4 together, reads the same way: these are people who turn from the truth and follow the words of leaders of misguidance, who call people to their own desires and opinions. 22:8 and 22:9 then describe the caller himself, the one who turns aside in pride to mislead others, and the article on 22:9 traces that second figure.",
            "bn": "এরপর তিনি আয়াতটির পরিধি বাড়ান। তাঁর মতে কুফর আর দ্বীনের মধ্যে নতুন উদ্ভাবনের পক্ষে যারা তর্ক করে, তাদের বেশিরভাগই অন্ধ অনুকারী, না জেনে তর্ক করে। ২২:৩ ও ২২:৪-এর ওপর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্যও একই দিকে যায়: এরা সত্য থেকে মুখ ফিরিয়ে গোমরাহির নেতাদের কথা মেনে চলে, আর সেই নেতারা মানুষকে ডাকে নিজেদের খেয়ালখুশি আর মতামতের দিকে। এরপর ২২:৮ ও ২২:৯ বর্ণনা করে খোদ সেই আহ্বানকারীকে, যে অহংকারে ঘাড় বাঁকিয়ে অন্যদের বিপথে নেয়। ২২:৯-এর প্রবন্ধে এই দ্বিতীয় চরিত্রের আলোচনা আছে।"
          },
          {
            "en": "This needs stating plainly. The verse describes what the text describes: a devil, those who follow him and where he takes them. It licenses nothing against any living person or community, and it hands no reader a title like as-Sa'di's to fasten on an opponent. Its warning faces inward. Each reader is asked whom he follows when he speaks about Allah, and the verse's own measure is knowledge: the disputer of 22:3 is faulted for arguing bi-ghayri 'ilm, without it.",
            "bn": "কথাটা পরিষ্কার করে বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক শয়তান, তার অনুসারীরা, আর সে তাদের কোথায় নিয়ে যায়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। সা'দীর দেওয়া উপাধির মতো কোনো তকমা প্রতিপক্ষের গায়ে সেঁটে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। এর সতর্কবাণী ভেতরের দিকে তাকায়। প্রত্যেক পাঠককে জিজ্ঞেস করে, আল্লাহকে নিয়ে কথা বলার সময় সে কার পেছনে চলে। আর আয়াতের নিজের মাপকাঠি জ্ঞান। ২২:৩-এর তার্কিকের দোষ এটাই যে সে তর্ক করে বিগাইরি ইলম, জ্ঞান ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Voice You Answer",
          "bn": "যার ডাকে আপনি সাড়া দেন"
        },
        "p": [
          {
            "en": "Put together, the commentaries give the verse a clear shape. What was written is the devil's part: to mislead those who follow him and to lead them to the Blaze. What is left open is the person in the conditional, whoever takes him as patron. The devil's tool, in at-Tabari's account and in the confession of 14:22, is the call. That makes the verse a question about listening. Before it is a warning about the Fire, it asks whose invitation a person keeps answering.",
            "bn": "তাফসীরগুলো একসঙ্গে রাখলে আয়াতটির চেহারা পরিষ্কার হয়ে যায়। যা লিখে রাখা হয়েছে, তা শয়তানের ভূমিকা: অনুসারীদের পথভ্রষ্ট করা আর জ্বলন্ত আগুনের দিকে নিয়ে যাওয়া। যা খোলা রাখা হয়েছে, তা শর্তবাক্যের সেই মানুষ, যে-ই তাকে অভিভাবক বানায়। তাবারীর ব্যাখ্যায় আর ১৪:২২-এর স্বীকারোক্তিতে শয়তানের হাতিয়ার একটাই: ডাক। তাই আয়াতটি আসলে শোনার প্রশ্ন। আগুনের সতর্কবাণী হওয়ার আগে এটি জিজ্ঞেস করে, মানুষ বারবার কার আহ্বানে সাড়া দিচ্ছে।"
          },
          {
            "en": "The way out lies inside the passage itself. The fault in 22:3 is disputing about Allah without knowledge, so the remedy begins with learning before speaking. 16:99 names those over whom the devil has no authority: those who have believed and rely upon their Lord. And straight after this verse, 22:5 addresses the doubter not with scorn but with evidence: O people, if you should be in doubt about the Resurrection. The Qur'an answers the argument with proof, and asks the reader to follow that, not the voice calling him downhill.",
            "bn": "বেরোনোর পথও এই অংশের ভেতরেই আছে। ২২:৩-এর দোষ হলো না জেনে আল্লাহকে নিয়ে তর্ক করা। তাই প্রতিকারের শুরু বলার আগে শেখা দিয়ে। ১৬:৯৯ আয়াত জানায়, কাদের উপর শয়তানের কোনো ক্ষমতা নেই: যারা ঈমান এনেছে আর নিজেদের রবের উপর ভরসা রাখে। আর এ আয়াতের ঠিক পরেই ২২:৫ সন্দেহকারীর সঙ্গে কথা বলে তাচ্ছিল্য দিয়ে নয়, প্রমাণ দিয়ে: হে মানুষ, পুনরুত্থান নিয়ে যদি তোমাদের সন্দেহ থাকে। কুরআন তর্কের জবাব দেয় প্রমাণ দিয়ে। পাঠককে সে প্রমাণের পেছনে চলতে বলে, নিচের দিকে ডেকে নেওয়া কণ্ঠের পেছনে নয়।"
          }
        ]
      }
    ]
  },
  "22:5": {
    "sections": [
      {
        "h": {
          "en": "The Argument's Spine",
          "bn": "যুক্তির মেরুদণ্ড"
        },
        "p": [
          {
            "en": "The verse begins where the doubt begins. O people, if you should be in doubt about the Resurrection — and then it answers not with a threat but with evidence. As-Sa'di reads the whole ayah as two rational proofs set before the eyes, each pointing decisively to the very thing doubted and lifting the doubt from the heart. The spine of the argument is a single move, repeated in two forms: the God who originated you is the God who will return you, and returning is no harder for Him than beginning.",
            "bn": "সন্দেহ যেখানে শুরু, আয়াতও শুরু সেখান থেকেই। হে মানুষ, পুনরুত্থানের ব্যাপারে তোমরা যদি সন্দিহান হও, তাহলে জবাব আসে কোনো হুমকি দিয়ে নয়, প্রমাণ দিয়ে। সাদী গোটা আয়াতটিকে পড়েন চোখের সামনে রাখা দুই বুদ্ধিগ্রাহ্য প্রমাণ হিসেবে। প্রতিটি প্রমাণ যে জিনিসে সন্দেহ ঠিক সেটির দিকেই নিশ্চিতভাবে ইশারা করে আর অন্তর থেকে সন্দেহ সরিয়ে দেয়। গোটা যুক্তির মেরুদণ্ড একটাই কথা, দুই রূপে বলা: যিনি আপনাকে প্রথমবার সৃষ্টি করেছেন, তিনিই আপনাকে ফিরিয়ে আনবেন। আর ফিরিয়ে আনা তাঁর কাছে শুরু করার চেয়ে কঠিন কিছু নয়।"
          },
          {
            "en": "At-Tabari calls this an ihtijaj, a rebuttal aimed at the man of the earlier verses who disputes about Allah without knowledge. The reasoning is i'tibar, the taking of a lesson: from the first making of Adam, and of every child after him, you may know that the God able to do that cannot be unable to restore you once you have perished. Ibn Kathir says it as plainly. When Allah mentioned the denier of the raising, He mentioned the proof of His power over it, drawn from what can be seen of the way He begins creation.",
            "bn": "তাবারী একে বলেন ইহতিজাজ, অর্থাৎ পাল্টা যুক্তি। এর লক্ষ্য আগের আয়াতগুলোর সেই লোক, যে না জেনে আল্লাহকে নিয়ে তর্ক করে। এখানকার যুক্তি হলো ইতিবার, অর্থাৎ শিক্ষা নেওয়া। আদমের প্রথম সৃষ্টি আর তারপর প্রতিটি শিশুর সৃষ্টি থেকেই আপনি বুঝতে পারেন, যিনি এটা করতে পারেন, মৃত্যুর পর আপনাকে ফিরিয়ে আনা তাঁর অসাধ্য নয়। ইবন কাসীরও একই কথা সোজাসুজি বলেন। আল্লাহ যখন পুনরুত্থান অস্বীকারকারীর কথা তুললেন, তখন পুনরুত্থানের উপর নিজের ক্ষমতার প্রমাণও তুলে ধরলেন। আর সেই প্রমাণ নিলেন সৃষ্টির শুরুর এমন ধরন থেকে, যা চোখেই দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Dust to Drop",
          "bn": "মাটি থেকে শুক্রবিন্দু"
        },
        "p": [
          {
            "en": "The first stage is turab, dust. Ibn Kathir, al-Baghawi and the Muyassar all read We created you from dust as pointing first to Adam, fashioned from dust and the root of the human line. Al-Baghawi then reads the next words of the descendants: then from a sperm-drop. The nutfah, he explains, is the semen, and the word is built from the sense of a little water, which is why it names something so slight. With these two words the verse sets the whole human story between a handful of earth and a passing drop.",
            "bn": "প্রথম ধাপ তুরাব, অর্থাৎ মাটি। ইবন কাসীর, বাগাভী আর মুয়াসসার তিনজনই বলেন, আমি তোমাদের মাটি থেকে সৃষ্টি করেছি কথাটি প্রথমে আদমের দিকে ইশারা করে। তাঁকে মাটি থেকে গড়া হয়েছিল, আর তিনিই মানুষের বংশের মূল। পরের কথাটি বাগাভী বোঝেন তাঁর বংশধরদের বেলায়: অতঃপর এক শুক্রবিন্দু থেকে। তিনি বুঝিয়ে বলেন, নুতফা মানে বীর্য। শব্দটির গোড়ায় আছে অল্প পানির অর্থ, তাই এত সামান্য একটা জিনিসের নাম নুতফা। এই দুই শব্দে আয়াতটি গোটা মানবকাহিনিকে বসিয়ে দেয় এক মুঠো মাটি আর ক্ষণিকের এক ফোঁটার মাঝখানে।"
          },
          {
            "en": "As-Sa'di marks a careful boundary. The making from dust is the making of Adam, the father of mankind; the drop is where the shaping of each person begins. Ibn Kathir catches the same shift, glossing the drop as the offspring drawn from a despised fluid. So the verse is not saying you were personally kneaded from clay. It is saying your kind was begun from earth, and you yourself from something the eye would barely notice, and that from these unpromising beginnings a hearing, seeing, reasoning person was in fact produced.",
            "bn": "সাদী এখানে সাবধানে একটা সীমারেখা টানেন। মাটি থেকে সৃষ্টি মানে মানবজাতির পিতা আদমের সৃষ্টি। আর শুক্রবিন্দু থেকেই শুরু হয় প্রত্যেক মানুষের গড়ন। ইবন কাসীরও এই বদলটা ধরেন: তাঁর ব্যাখ্যায় শুক্রবিন্দু মানে তুচ্ছ পানি থেকে জন্ম নেওয়া বংশধর। তাই আয়াত বলছে না যে আপনাকে নিজে কাদা ছেনে বানানো হয়েছিল। আয়াত বলছে, আপনার জাতের শুরু মাটি থেকে, আর আপনার নিজের শুরু এমন কিছু থেকে, যা চোখে প্রায় পড়েই না। অথচ এই নগণ্য শুরু থেকেই সত্যি সত্যি তৈরি হলো এমন এক মানুষ, যে শোনে, দেখে, ভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clot, Then a Lump",
          "bn": "জমাট রক্ত, মাংসপিণ্ড"
        },
        "p": [
          {
            "en": "Then from a clinging clot. As-Sa'di describes the drop turning, by Allah's leave, into red blood. Al-Baghawi defines the 'alaqah as thick congealed blood and traces the sequence: the drop becomes thick blood, then the blood becomes flesh. Al-Qurtubi adds that 'alaq is the deep-red, fresh blood, and the Muyassar keeps the same picture. None of the commentators reach past what the word itself carries. The clot is named for a single plain quality, that it clings and congeals, and the verse lets that be enough.",
            "bn": "অতঃপর এক জমাট রক্ত থেকে। সাদী বলেন, আল্লাহর হুকুমে সেই শুক্রবিন্দু লাল রক্তে বদলে যায়। বাগাভীর সংজ্ঞায় আলাকা হলো ঘন জমাট রক্ত, আর তিনি ধাপগুলো সাজিয়ে দেন: বিন্দু হয় ঘন রক্ত, তারপর রক্ত হয় মাংস। কুরতুবী যোগ করেন, আলাক হলো গাঢ় লাল টাটকা রক্ত। মুয়াসসারেও একই ছবি। শব্দটির নিজের অর্থের বাইরে কোনো তাফসীরকারই যান না। জমাট রক্তের নামটা এসেছে তার একটিমাত্র সাদামাটা গুণ থেকে: সে লেগে থাকে আর জমে যায়। আয়াতের কাছে এটুকুই যথেষ্ট।"
          },
          {
            "en": "Then from a lump of flesh. Every source gives the same homely image: the mudghah is a little piece of flesh, the size of what is chewed in a mouthful. Al-Qurtubi links it to the Prophet's ﷺ well-known words that in the body there is a mudghah. Ibn Kathir describes a piece of meat with no form or delineation, which then begins to be shaped, so that a head, hands, a chest, a belly and legs are drawn out of it. The lump has no features yet; it is the raw material the shaping will work on.",
            "bn": "অতঃপর এক মাংসপিণ্ড থেকে। সব সূত্রে একই ঘরোয়া ছবি: মুদগা হলো ছোট্ট এক টুকরো মাংস, এক গ্রাসে যতটা চিবানো যায় ততটুকু। কুরতুবী একে জুড়ে দেন নবী ﷺ-এর সেই সুপরিচিত কথার সঙ্গে: শরীরের ভেতর একটি মুদগা আছে। ইবন কাসীরের বর্ণনায় এটি এমন এক টুকরো মাংস, যার কোনো আকার নেই, কোনো রেখা নেই। তারপর তাতে গড়ন শুরু হয়, আর তা থেকে একে একে বেরিয়ে আসে মাথা, দুই হাত, বুক, পেট আর পা। পিণ্ডটির তখনো কোনো অবয়ব নেই। গড়নের কাজ চলবে যার উপর, এ কেবল সেই কাঁচামাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Formed and Unformed",
          "bn": "পূর্ণ ও অপূর্ণ আকৃতি"
        },
        "p": [
          {
            "en": "Formed and unformed — mukhallaqah wa ghayr mukhallaqah. At-Tabari records that the commentators divided over the phrase, and states his preference: the formed is what has been given a complete shape, and the unformed is the lump the womb casts out before its shaping is finished, before any soul is breathed in. Al-Farra', cited by al-Qurtubi, reads it the same way: the formed is complete in creation, the unformed is the miscarried. Qatadah, in at-Tabari, gives it in two words: complete and not complete.",
            "bn": "পূর্ণ আকৃতি আর অপূর্ণ আকৃতি, মুখাল্লাকা ওয়া গাইরু মুখাল্লাকা। তাবারী জানান, এই কথাটি নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তারপর নিজের পছন্দের মত বলেন: পূর্ণ মানে যাকে পুরো আকার দেওয়া হয়েছে, আর অপূর্ণ মানে সেই পিণ্ড, যাকে গর্ভ আকার পাওয়ার আগেই, রূহ ফুঁকে দেওয়ার আগেই বের করে দেয়। কুরতুবীর উদ্ধৃত ফাররাও একই অর্থ করেন: পূর্ণ হলো যার সৃষ্টি সম্পূর্ণ, আর অপূর্ণ হলো গর্ভপাতে পড়ে যাওয়া পিণ্ড। তাবারীতে কাতাদা দুই শব্দে বলেন: সম্পূর্ণ আর অসম্পূর্ণ।"
          },
          {
            "en": "Others read the pair differently. Mujahid, quoted by at-Tabari, Ibn Kathir and al-Baghawi, applies both words to the miscarried foetus, the siqt, whether it had taken shape or not. Ibn Zaid, in al-Qurtubi, says the formed is that in which Allah has made a head, hands and legs, while the unformed has nothing made in it. Ibn al-A'rabi has it that the formed has had its shaping begun, while the unformed is not yet given a figure. Ma'arif al-Qur'an reports another view: a foetus of sound, proportionate limbs is formed, a deformed foetus unformed.",
            "bn": "অন্যরা এই জোড়ার অর্থ করেন ভিন্নভাবে। তাবারী, ইবন কাসীর ও বাগাভীর উদ্ধৃত মুজাহিদ দুটি শব্দই ধরেন গর্ভপাতে পড়ে যাওয়া ভ্রূণ, অর্থাৎ সিকতের বেলায়, তার আকার হোক বা না হোক। কুরতুবীতে ইবন যাইদ বলেন, পূর্ণ হলো সেটি, যাতে আল্লাহ মাথা, হাত ও পা বানিয়েছেন, আর অপূর্ণ হলো সেটি, যাতে কিছুই বানানো হয়নি। ইবনুল আরাবীর কথা হলো, পূর্ণ মানে যার গড়ন শুরু হয়ে গেছে, আর অপূর্ণকে এখনো কোনো অবয়ব দেওয়া হয়নি। মাআরিফুল কুরআন আরেকটি মত জানায়: সুস্থ ও সুসামঞ্জস্য অঙ্গের ভ্রূণ পূর্ণ, আর বিকৃত অঙ্গের ভ্রূণ অপূর্ণ।"
          },
          {
            "en": "Al-Qurtubi cites Ibn al-'Arabi drawing the readings together. Traced to the word's root, the drop, the clot and the lump are all formed, since each is a creation of Allah. But if shaping means the fashioning that is the end of the process, as in then We produced it as another creature, then the meaning is as Ibn Zaid said. Either way the phrase serves the same argument. It names two possible ends of a single lump, the born and the unborn, and lays both in the hand that says to make it clear to you.",
            "bn": "কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করে মতগুলোকে এক জায়গায় আনেন। শব্দের মূলে ফিরে গেলে শুক্রবিন্দু, জমাট রক্ত আর পিণ্ড সবই পূর্ণ, কারণ প্রতিটিই আল্লাহর সৃষ্টি। কিন্তু গড়ন বলতে যদি বোঝানো হয় শেষ ধাপের রূপদান, যেমন অতঃপর আমি তাকে আরেক সৃষ্টিরূপে দাঁড় করালাম, তাহলে অর্থ দাঁড়ায় ইবন যাইদের কথামতোই। যেভাবেই পড়ুন, শব্দ দুটি একই যুক্তির কাজে লাগে। এরা একই পিণ্ডের দুটি সম্ভাব্য পরিণতির নাম: জন্ম নেওয়া আর জন্ম না নেওয়া। আর দুটোকেই আয়াত তুলে দেয় তাঁর হাতে, যিনি বলেন: তোমাদের কাছে স্পষ্ট করে দেওয়ার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Angel and the Womb",
          "bn": "ফেরেশতা ও গর্ভাশয়"
        },
        "p": [
          {
            "en": "That We may make it clear to you. Al-Baghawi reads the clause as the point of the whole sequence: to show the perfection of Our power and wisdom in ordering the stages of your creation, so that from His power over the first making you reason to His power over the remaking. This is the a-fortiori spine again, now named in the verse itself. To fill in the stages, every commentator reaches for a single hadith, which they treat as the plain commentary on these words.",
            "bn": "তোমাদের কাছে স্পষ্ট করে দেওয়ার জন্য। বাগাভীর মতে এই কথাটুকুই গোটা ধারার আসল উদ্দেশ্য: তোমাদের সৃষ্টির ধাপগুলো সাজিয়ে আমার ক্ষমতা ও প্রজ্ঞার পূর্ণতা দেখানো, যাতে প্রথমবার সৃষ্টির উপর তাঁর ক্ষমতা দেখে তোমরা বুঝে নাও, আবার সৃষ্টির উপরও তাঁর ক্ষমতা আছে। যুক্তির সেই মেরুদণ্ড আবার ফিরে এল: প্রথমবার যিনি পেরেছেন, দ্বিতীয়বার তাঁর অসাধ্য নয়। এবার আয়াত নিজেই তা মুখে বলছে। ধাপগুলোর খুঁটিনাটি বোঝাতে সব তাফসীরকার একটি হাদিসের কাছেই যান, আর সেটিকে এই কথাগুলোর সরাসরি ব্যাখ্যা বলে ধরেন।"
          },
          {
            "en": "It is recorded in the two Sahihs, and in al-Bukhari as hadith 3208, on the authority of Ibn Mas'ud, that the Messenger of Allah ﷺ, the truthful and trusted, said: \"The creation of each of you is gathered in his mother's womb in forty days, then he becomes a clot of thick blood for a similar period, then a piece of flesh for a similar period. Then Allah sends an angel who is ordered to write four things: his deeds, his livelihood, his term of life, and whether he will be wretched or blessed. Then the soul is breathed into him.\"",
            "bn": "ইবন মাসঊদের সূত্রে দুই সহীহ গ্রন্থে, আর বুখারীতে ৩২০৮ নম্বর হাদিসে বর্ণিত আছে, সত্যবাদী ও সত্যায়িত রাসূলুল্লাহ ﷺ বলেছেন: তোমাদের প্রত্যেকের সৃষ্টি তার মায়ের পেটে চল্লিশ দিন ধরে জমা করা হয়। তারপর একই সময় ধরে সে হয় জমাট রক্ত, তারপর একই সময় ধরে এক টুকরো মাংস। তারপর আল্লাহ একজন ফেরেশতা পাঠান, তাঁকে চারটি বিষয় লিখতে আদেশ করা হয়: তার আমল, তার রিযিক, তার আয়ু, আর সে হতভাগা হবে না সৌভাগ্যবান। তারপর তার মধ্যে রূহ ফুঁকে দেওয়া হয়।"
          },
          {
            "en": "And We settle in the wombs whom We will for a specified term. At-Tabari reads this of the child for whom a set span of life has been written: We keep him in the womb until his time, so it does not cast him out, and he stays till the term is complete. Al-Qurtubi notes the scholars' agreement that the soul is breathed in only after the fourth month passes into the fifth. He adds a caution: the shaping ascribed to the angel is a secondary cause, for the real creating belongs to Allah alone, who elsewhere says He formed you and gave you your best form.",
            "bn": "আর আমি যাকে ইচ্ছা করি তাকে এক নির্দিষ্ট কাল পর্যন্ত গর্ভাশয়ে রাখি। তাবারী এ কথা বোঝেন সেই শিশুর বেলায়, যার জন্য নির্দিষ্ট আয়ু লেখা হয়ে গেছে: আমি তাকে তার সময় পর্যন্ত গর্ভে রাখি, তাই গর্ভ তাকে বের করে দেয় না, মেয়াদ পূর্ণ হওয়া পর্যন্ত সে সেখানেই থাকে। কুরতুবী জানান, আলিমরা একমত যে চতুর্থ মাস পেরিয়ে পঞ্চম মাসে পড়ার পরেই কেবল রূহ ফুঁকে দেওয়া হয়। সঙ্গে তিনি একটি সতর্ক কথাও যোগ করেন: গড়নের যে কাজ ফেরেশতার দিকে সম্বন্ধ করা হয়, তা কেবল একটা উসিলা। আসল সৃষ্টিকর্তা একমাত্র আল্লাহ, যিনি অন্যত্র বলেছেন, তিনিই তোমাদের আকৃতি দিয়েছেন আর সুন্দর আকৃতি দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Child, Strength, Decline",
          "bn": "শিশু, শক্তি, বার্ধক্য"
        },
        "p": [
          {
            "en": "Then We bring you out as a child. Ibn Kathir dwells on the word weak: weak in body, in hearing and sight, in the senses, in grip and in mind. Then Allah gives him strength little by little, and softens his parents toward him through the hours of night and the ends of day. Then that you may reach your maturity: as-Sa'di, Ibn Kathir and al-Qurtubi all gloss ashudd as the completion of strength and of intellect. Ma'arif adds that ashudd is a plural, the faculties all arriving at their peak together, in the prime of youth.",
            "bn": "অতঃপর আমি তোমাদের শিশুরূপে বের করে আনি। ইবন কাসীর দুর্বল শব্দটি নিয়ে বিস্তারিত বলেন: শিশু দুর্বল দেহে, শোনায় ও দেখায়, ইন্দ্রিয়ে, মুঠির জোরে আর বুদ্ধিতে। তারপর আল্লাহ তাকে একটু একটু করে শক্তি দেন, আর রাতের প্রহরে, দিনের দুই প্রান্তে বাবা-মায়ের মন তার প্রতি নরম করে দেন। এরপর যাতে তোমরা তোমাদের পূর্ণ শক্তিতে পৌঁছাও: সাদী, ইবন কাসীর আর কুরতুবী সবাই আশুদ্দ মানে বলেন শক্তি ও বুদ্ধির পূর্ণতা। মাআরিফ যোগ করে, আশুদ্দ শব্দটি বহুবচন: ভরা যৌবনে সব শক্তি একসঙ্গে চূড়ায় পৌঁছায়।"
          },
          {
            "en": "And among you is he who is taken in death before he reaches that strength, say as-Sa'di and al-Baghawi; and among you is he who is returned to the most decrepit age. Ibn Kathir describes senility and old age, the failing of strength, mind and understanding, the slow slide into dotage, so that, in the verse's words, he knows nothing after having had knowledge. As-Sa'di draws a whole life from it: a man's strength stands hedged between two weaknesses, childhood at the start and old age at the close, both the work of the same hand.",
            "bn": "আর তোমাদের কেউ কেউ সেই শক্তিতে পৌঁছানোর আগেই মারা যায়, সাদী আর বাগাভী এভাবেই বলেন; আর তোমাদের কাউকে ফিরিয়ে দেওয়া হয় নিকৃষ্টতম বয়সে। ইবন কাসীর এর বর্ণনা দেন বার্ধক্য আর জরা দিয়ে: শক্তি, বুদ্ধি আর বোধ একে একে কমে যায়, মানুষ ধীরে ধীরে ভীমরতিতে নেমে যায়। আয়াতের ভাষায়, তখন জ্ঞান লাভের পরেও সে আর কিছুই জানে না। সাদী এ থেকে গোটা জীবনের ছবি এঁকে দেন: মানুষের শক্তি দুই দুর্বলতার মাঝে ঘেরা। শুরুতে শৈশব, শেষে বার্ধক্য, আর দুটোই একই হাতের কাজ।"
          },
          {
            "en": "Both al-Qurtubi and Ma'arif al-Qur'an note here a prayer of the Prophet ﷺ, cited from an-Nasa'i on the authority of Sa'd: that he used to seek Allah's refuge from miserliness, from cowardice, and from being returned to the most decrepit age. That the man given knowledge should be led out of it again is no defeat in the argument; it is another turn of the same wheel. The God who can lift a person from a drop to full mind, then let that mind ebb, holds the whole arc, and can begin it once more.",
            "bn": "কুরতুবী আর মাআরিফুল কুরআন এখানে নবী ﷺ-এর একটি দোয়ার কথা জানায়, যা তারা নাসাঈ থেকে সাদের সূত্রে উদ্ধৃত করে: তিনি আল্লাহর কাছে আশ্রয় চাইতেন কৃপণতা থেকে, ভীরুতা থেকে, আর নিকৃষ্টতম বয়সে ফিরে যাওয়া থেকে। জ্ঞান পাওয়া মানুষটি আবার সেই জ্ঞান হারিয়ে ফেলে, এতে যুক্তি হেরে যায় না। এ সেই একই চাকার আরেক পাক। যিনি এক ফোঁটা থেকে মানুষকে পূর্ণ বুদ্ধিতে তুলতে পারেন, তারপর সেই বুদ্ধিকে ভাটির দিকে যেতে দেন, পুরো চক্রটাই তাঁর হাতে। আর তিনি তা আবার নতুন করে শুরুও করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dead Earth Quickened",
          "bn": "মৃত মাটির জেগে ওঠা"
        },
        "p": [
          {
            "en": "And you see the earth barren. Ibn Kathir names this openly as another proof of Allah's power to give life to the dead, as He revives the dead and barren earth where nothing grows. He gathers the early readers: Qatadah calls the barren ground dusty and crumbled, and as-Suddi calls it simply dead. Ibn Jurayj, in al-Qurtubi, glosses hamidah as land that puts forth nothing. As-Sa'di counts this the second of the verse's two rational proofs, the giving of life to the earth after its death.",
            "bn": "আর তুমি ভূমিকে দেখ শুষ্ক, মৃত। ইবন কাসীর খোলাখুলি বলেন, এটি মৃতকে জীবন দেওয়ার উপর আল্লাহর ক্ষমতার আরেকটি প্রমাণ: যেমন তিনি জীবন দেন সেই মরা, শুকনো জমিকে, যাতে কিছুই জন্মায় না। তিনি সালাফের কথা একত্র করেন: কাতাদা এই শুকনো জমিকে বলেন ধুলোময় ও ঝুরঝুরে, আর সুদ্দী বলেন কেবল মৃত। কুরতুবীতে ইবন জুরাইজ বলেন, হামিদা মানে এমন জমি, যাতে কিছুই গজায় না। সাদীর হিসাবে এটি আয়াতের দুই বুদ্ধিগ্রাহ্য প্রমাণের দ্বিতীয়টি: মৃত্যুর পর মাটিকে জীবন দান।"
          },
          {
            "en": "But when We send down upon it rain, it quivers and swells and grows of every beautiful kind. At-Tabari reads it quivers as the ground stirring with growth, for soil rises when its plants push up, and that rising is its stir; it swells he reads as increase, the rain known in the swelling. Al-Qurtubi notes a fine grammatical point: because the verse ends by saying the earth put forth, the quivering and swelling belong to the earth itself, not only the plants. Bahij, says Qatadah, means beautiful, a growth that delights whoever looks on it.",
            "bn": "কিন্তু আমি যখন তার উপর পানি বর্ষণ করি, তখন তা নড়ে ওঠে, ফুলে ওঠে আর সব রকম সুন্দর উদ্ভিদ জন্মায়। তাবারীর মতে নড়ে ওঠা মানে গাছপালার টানে মাটির নড়াচড়া: চারা ঠেলে উঠলে মাটি উঁচু হয়, আর সেই উঁচু হওয়াটাই তার নড়ে ওঠা। আর ফুলে ওঠা তিনি বোঝেন বেড়ে ওঠা হিসেবে; মাটির ফুলে ওঠা দেখেই বৃষ্টির চিহ্ন চেনা যায়। কুরতুবী একটি সূক্ষ্ম ব্যাকরণগত কথা ধরেন: আয়াত যেহেতু শেষ হয় জমি উদ্ভিদ জন্মাল বলে, তাই নড়ে ওঠা আর ফুলে ওঠা মাটিরই, কেবল গাছের নয়। কাতাদা বলেন, বাহীজ মানে সুন্দর: এমন সবুজ, যা দেখলেই যে-কেউ মুগ্ধ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Proofs You Can See",
          "bn": "চোখে দেখা দুই প্রমাণ"
        },
        "p": [
          {
            "en": "The two proofs share a single feature, and it is the feature that makes the argument work. Neither is consulted from the unseen. The verse says you see twice over: you see the human stages around you, and you see the earth. As-Sa'di calls them two decisive proofs, each witnessed, together establishing all the passage claims. The whole movement is istidlal, reasoning from the plainly seen to the thing denied. It is why the passage can close, in the next verse, with the verdict Ibn Kathir names: that is because Allah is the Truth, and it is He who gives life to the dead.",
            "bn": "দুই প্রমাণের মধ্যে একটা মিল আছে, আর এই মিলের জোরেই যুক্তিটা দাঁড়ায়। কোনোটাই অদেখা জগৎ থেকে আনা নয়। আয়াত দুবার বলে, তুমি দেখ: চারপাশে মানুষের ধাপগুলো তুমি দেখ, আর মাটিকেও তুমি দেখ। সাদী এদের বলেন দুটি চূড়ান্ত প্রমাণ, দুটোই চোখে দেখা, আর দুটো মিলে অনুচ্ছেদের সব দাবি প্রমাণ করে। গোটা ধারাটাই ইসতিদলাল: চোখের সামনের স্পষ্ট জিনিস থেকে সেই জিনিসে পৌঁছানো, যা মানুষ অস্বীকার করছে। এ জন্যই পরের আয়াতে অনুচ্ছেদটি শেষ হতে পারে সেই রায় দিয়ে, যার কথা ইবন কাসীর বলেন: এসব এ কারণে যে আল্লাহই সত্য, আর তিনিই মৃতকে জীবন দেন।"
          },
          {
            "en": "A word of care is owed the reader. This verse and its neighbour speak of pregnancy and of the foetus that does not come to term, and the classical jurists, al-Qurtubi at length, built rulings from these very stages. But the work of the ayah here is not medical or legal instruction. It holds up the making of every human being as a sign, to answer a doubt about being raised, not to tell anyone what to do with a body or a pregnancy. In the end it leaves you not with a rule but with a question about your Maker.",
            "bn": "পাঠককে একটা কথা সাবধানে বলে রাখা দরকার। এই আয়াত আর এর পাশের আয়াতে গর্ভধারণের কথা আছে, আর সেই ভ্রূণের কথাও আছে, যা পূর্ণ মেয়াদে পৌঁছায় না। পুরোনো যুগের ফকিহরা ঠিক এই ধাপগুলো থেকেই নানা বিধান বের করেছেন, কুরতুবী তো এ নিয়ে দীর্ঘ আলোচনা করেছেন। কিন্তু এখানে আয়াতের কাজ চিকিৎসা বা আইনের নির্দেশ দেওয়া নয়। আয়াতটি প্রতিটি মানুষের সৃষ্টিকে নিদর্শন হিসেবে সামনে আনে পুনরুত্থান নিয়ে সন্দেহের জবাব দিতে। শরীর বা গর্ভ নিয়ে কাউকে কী করতে হবে, তা বলা এর উদ্দেশ্য নয়। শেষ পর্যন্ত আয়াত আপনার হাতে কোনো বিধান দেয় না, দেয় আপনার স্রষ্টাকে নিয়ে একটি প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "22:7": {
    "sections": [
      {
        "h": {
          "en": "Where the Argument Lands",
          "bn": "যুক্তির শেষ গন্তব্য"
        },
        "p": [
          {
            "en": "Wa anna-s-sa'ata atiyatun la rayba fiha, wa anna-llaha yab'athu man fil-qubur: and that the Hour is coming, no doubt about it, and that Allah will raise those in the graves. The verse opens with wa anna, and that, so it is the tail of a sentence begun earlier. 22:5 addressed people in doubt about the resurrection and set two things before them: the stages by which a human being is made, and dead earth that stirs and swells when rain falls. 22:6 then opened with dhalika bi-anna, that is because.",
            "bn": "ওয়া আন্নাস সাআতা আতিয়াতুল লা রাইবা ফীহা, ওয়া আন্নাল্লাহা ইয়াবআসু মান ফিল কুবূর: আর কিয়ামাত আসছেই, তাতে কোনো সন্দেহ নেই, আর কবরে যারা আছে আল্লাহ তাদের উঠাবেন। আয়াতের শুরু ওয়া আন্না দিয়ে, মানে 'আর এই যে'। অর্থাৎ বাক্যটা আগেই শুরু হয়েছে, এখানে তার শেষাংশ। ২২:৫ আয়াত পুনরুত্থান নিয়ে সন্দিহান মানুষকে ডেকে দুটি জিনিস সামনে রেখেছিল। একটি হলো মানুষ গড়ে ওঠার ধাপগুলো, অন্যটি মরা মাটি, বৃষ্টি পড়লে যা নড়ে ওঠে, ফুলে ওঠে। তারপর ২২:৬ শুরু হয়েছিল যালিকা বিআন্না দিয়ে: এর কারণ এই যে।"
          },
          {
            "en": "The abridged English of Ibn Kathir sets the whole passage under a single heading: evidence of the resurrection in the creation of man and of plants. When Allah speaks of disbelief in the resurrection, he writes, He also mentions the evidence of His power to resurrect, visible in the way He begins creation. Of the barren earth he says it is another sign of that power: just as Allah brings dead, barren ground back to life, He brings the dead back. There are two proofs, then, and 22:7 states what they were set out to prove.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য পুরো অংশটিকে এক শিরোনামের নিচে রাখে: মানুষ ও উদ্ভিদের সৃষ্টিতে পুনরুত্থানের প্রমাণ। তিনি লেখেন, আল্লাহ যখন পুনরুত্থান অস্বীকারের কথা বলেন, তখন সঙ্গে সঙ্গে তুলে ধরেন পুনরায় জীবিত করার ক্ষমতার প্রমাণও। সে প্রমাণ দেখা যায় তাঁর প্রথমবার সৃষ্টির ধরনেই। অনুর্বর মাটি সম্পর্কে তিনি বলেন, এটি সেই ক্ষমতার আরেক নিদর্শন। আল্লাহ যেমন মরা, বন্ধ্যা মাটিকে আবার জীবন দেন, তেমনি মৃতদেরও ফিরিয়ে আনবেন। প্রমাণ তাহলে দুটি, আর সেগুলো যা প্রমাণ করতে আনা হয়েছিল, ২২:৭ ঠিক সেটাই ঘোষণা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb Left Unspoken",
          "bn": "যে ক্রিয়াটি উহ্য রইল"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on a point of grammar that changes how the verse is read. Wa anna-s-sa'ata atiyatun, he says, is joined to dhalika bi-anna-llaha huwa al-haqq in its wording, but not in its meaning. One cannot say that Allah did what was described, shaped the child and greened the earth, because the Hour is coming; the Hour is not the cause of those things. So a verb must be understood that carries the clause, and he supplies it: wa li-ya'lamu, and so that they may know that the Hour is coming.",
            "bn": "কুরতুবী ব্যাকরণের এমন একটি বিষয়ে থামেন, যা আয়াত পড়ার ধরনটাই বদলে দেয়। তিনি বলেন, ওয়া আন্নাস সাআতা আতিয়াহ শব্দের দিক থেকে যুক্ত হয়েছে যালিকা বিআন্নাল্লাহা হুওয়াল হাক্ক-এর সঙ্গে, কিন্তু অর্থের দিক থেকে নয়। এ কথা বলা যায় না যে কিয়ামাত আসছে বলে আল্লাহ শিশুকে গড়েছেন আর মাটিকে সবুজ করেছেন। কিয়ামাত তো ওসবের কারণ নয়। তাই এমন একটি ক্রিয়া ধরে নিতে হবে যা বাক্যাংশটিকে বহন করে। তিনি সেটা বলে দেন: ওয়া লিইয়া'লামূ, যাতে তারা জানতে পারে যে কিয়ামাত আসছে।"
          },
          {
            "en": "Some English renderings put [that they may know] in brackets at the start of the verse; that bracket is the verb al-Qurtubi supplies. At-Tabari reaches the same place in other words: wa li-tuqinu bi-dhalika, and so that you may be certain of it, that the Hour in which I promised to raise the dead from their graves is coming without fail. On this reading 22:6 names the reasons behind what the listener has seen, and 22:7 names the purpose of showing it. The evidence was laid out so that certainty about the Hour would follow.",
            "bn": "কোনো কোনো ইংরেজি অনুবাদে আয়াতের শুরুতে বন্ধনীর ভেতরে লেখা থাকে [যাতে তারা জানে]। কুরতুবী যে ক্রিয়াটি ধরে নেন, বন্ধনীটি সেটাই। তাবারীও একই জায়গায় পৌঁছান, তবে অন্য শব্দে: ওয়া লিতূকিনূ বিযালিক, যাতে তোমরা এ বিষয়ে নিশ্চিত হও। অর্থাৎ যে কিয়ামাতে মৃতদের কবর থেকে উঠানোর ওয়াদা আমি দিয়েছি, তা আসবেই, এর কোনো অন্যথা নেই। এ পাঠে ২২:৬ বলে দেয় শ্রোতা যা দেখেছে তার পেছনের কারণ, আর ২২:৭ বলে তা দেখানোর উদ্দেশ্য। প্রমাণগুলো সাজানো হয়েছিল যেন কিয়ামাত নিয়ে নিশ্চিত বিশ্বাস জন্মায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What 22:6 Lays Down",
          "bn": "২২:৬ যে ভিত গড়ে"
        },
        "p": [
          {
            "en": "The clauses of 22:6 are the ground the closing pair stands on, and Ibn Kathir glosses each of them. Allah is al-haqq, the Truth, which he explains as the Creator, the Controller, He who does as He wills. He gives life to the dead just as He gives life to dead earth and brings out of it every kind of growth. Here he cites 41:39, where the earth lies humbled until water comes down and it stirs and swells, and the verse concludes that He who gave it life will give life to the dead.",
            "bn": "২২:৬ আয়াতের বাক্যাংশগুলোই সেই ভিত, যার ওপর শেষ জোড়াটি দাঁড়িয়ে। ইবন কাসীর প্রতিটির ব্যাখ্যা দেন। আল্লাহ আল-হাক্ক, পরম সত্য, মানে তিনি স্রষ্টা, পরিচালক, যা ইচ্ছা তা-ই করেন। তিনি মৃতকে জীবন দেন, ঠিক যেমন মরা মাটিকে জীবন দিয়ে তা থেকে বের করে আনেন নানা জাতের উদ্ভিদ। এখানে তিনি ৪১:৩৯ আয়াত উদ্ধৃত করেন। সেখানে মাটি নিস্তেজ পড়ে থাকে, তারপর পানি নামলে তা নড়ে ওঠে, ফুলে ওঠে। আয়াতটি শেষ হয় এই সিদ্ধান্তে: যিনি মাটিকে জীবিত করেছেন, তিনিই মৃতদের জীবিত করবেন।"
          },
          {
            "en": "For the third clause, that He is competent over all things, Ibn Kathir sets 36:82 beside it: His command, when He intends a thing, is only to say to it Be, and it is. Read in order, the five anna clauses climb. Allah is real; He revives; He is able; the Hour is coming; and those in the graves will be raised. The last two turn a general power into a coming event and a particular people, the dead who lie in their graves.",
            "bn": "তৃতীয় বাক্যাংশ, তিনি সব কিছুর ওপর ক্ষমতাবান, এর পাশে ইবন কাসীর রাখেন ৩৬:৮২ আয়াত: তিনি যখন কোনো কিছু চান, তাঁর আদেশ শুধু এটুকু যে তিনি বলেন 'হও', আর তা হয়ে যায়। ক্রম ধরে পড়লে আন্না দিয়ে শুরু পাঁচটি বাক্যাংশ ধাপে ধাপে ওপরে ওঠে। আল্লাহ সত্য। তিনি জীবন দেন। তিনি সক্ষম। কিয়ামাত আসছে। আর কবরবাসীদের উঠানো হবে। শেষ দুটি বাক্যাংশ সাধারণ এক ক্ষমতাকে পরিণত করে আসন্ন এক ঘটনায়, আর নির্দিষ্ট করে দেয় কাদের কথা হচ্ছে: যারা কবরে শুয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Doubt About Its Coming",
          "bn": "আগমন নিয়ে সংশয় নেই"
        },
        "p": [
          {
            "en": "Atiyatun is the word for the Hour. Ibn Kathir glosses it in the Arabic as ka'inatun, it will come to be, la shakka fiha wa la mirya, with no doubt in it and no wavering; the abridged English puts it as it will inevitably come to pass. At-Tabari explains la rayba fiha as la shakka fi maji'iha wa huduthiha, no doubt about its coming and its taking place. Al-Qurtubi and the Muyassar give the same plain sense, no doubt. All of them read the phrase as a denial of doubt about the event itself.",
            "bn": "কিয়ামাতের জন্য শব্দটি আতিয়াহ, আসন্ন। ইবন কাসীর আরবি তাফসীরে এর অর্থ করেন কাইনাহ, তা ঘটবেই, লা শাক্কা ফীহা ওয়া লা মিরইয়াহ, তাতে না আছে সন্দেহ, না দোলাচল। সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটা দাঁড়ায়: তা অনিবার্যভাবে ঘটবে। তাবারী লা রাইবা ফীহা-র ব্যাখ্যা দেন লা শাক্কা ফী মাজীইহা ওয়া হুদূসিহা, এর আসা ও ঘটে যাওয়ায় কোনো সন্দেহ নেই। কুরতুবী ও মুয়াসসারও একই সরল অর্থ দেন: কোনো সন্দেহ নেই। সবাই বাক্যাংশটিকে পড়েন ঘটনাটি নিয়েই সন্দেহের অস্বীকার হিসেবে।"
          },
          {
            "en": "The form matters for how the verse is heard. La rayba fiha is a statement, literally no doubt is in it; it describes the Hour and does not, in its own wording, give an order. At-Tabari draws the address out of it for the listener: fa-la tashukku fi dhalika wa la tamtaru fihi, so do not doubt it and do not dispute over it. As-Sa'di puts the consequence in a single clause: fa-la wajha li-istib'adiha, there is no ground for thinking it far-fetched.",
            "bn": "আয়াতটি কীভাবে শোনা হবে, তাতে বাক্যের গড়ন গুরুত্বপূর্ণ। লা রাইবা ফীহা একটি বিবৃতি, আক্ষরিক অর্থে 'তাতে কোনো সন্দেহ নেই'। এটি কিয়ামাতের বর্ণনা দেয়, নিজের শব্দে কোনো আদেশ দেয় না। তাবারী সেখান থেকে শ্রোতার জন্য সম্বোধনটা বের করে আনেন: ফালা তাশুক্কূ ফী যালিকা ওয়া লা তামতারূ ফীহি, কাজেই এতে সন্দেহ কোরো না, এ নিয়ে বিতর্কও কোরো না। সা'দী পরিণতিটা বলেন এক বাক্যাংশে: ফালা ওয়াজহা লিইসতিবআদিহা, একে অসম্ভব বা সুদূরপরাহত ভাবার কোনো ভিত্তি নেই।"
          },
          {
            "en": "Istib'ad, treating a thing as remote, names a mood more than an argument: the Hour pushed off as unlikely rather than disproved. The passage meets that mood with its own frame. 22:5 opened with in kuntum fi raybin min al-ba'th, if you are in doubt about the raising, and 22:7 closes with la rayba fiha. The doubt named at the start is answered at the end, and the evidence of the stages of life and the revived earth sits between them.",
            "bn": "ইসতিবআদ মানে কোনো কিছুকে দূরের ব্যাপার ভাবা। এটা যুক্তির চেয়ে বেশি এক মানসিকতা: কিয়ামাতকে খণ্ডন করা হয় না, শুধু অসম্ভাব্য বলে সরিয়ে রাখা হয়। আলোচ্য অংশটি সেই মানসিকতার জবাব দেয় নিজের কাঠামো দিয়েই। ২২:৫ শুরু হয়েছিল ইন কুনতুম ফী রাইবিম মিনাল বা'স দিয়ে, পুনরুত্থান নিয়ে যদি তোমরা সন্দেহে থাকো। আর ২২:৭ শেষ হয় লা রাইবা ফীহা দিয়ে। শুরুতে যে সন্দেহের নাম নেওয়া হয়েছিল, শেষে তার জবাব। মাঝখানে জীবনের ধাপ আর সজীব হয়ে ওঠা মাটির প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised for the Reckoning",
          "bn": "হিসাবের জন্য উত্থান"
        },
        "p": [
          {
            "en": "Wa anna-llaha yab'athu man fil-qubur. Ibn Kathir's Arabic says Allah yu'iduhum, restores them, after they have become decayed remains in their graves, and yujiduhum ba'da al-'adam, brings them into being after nonexistence. The abridged English renders it: He will bring them back to life after they have become dust, and create them anew after they have become nothing. The raising is described as a making again, which is the very thing the creation from dust in 22:5 had already shown once.",
            "bn": "ওয়া আন্নাল্লাহা ইয়াবআসু মান ফিল কুবূর। ইবন কাসীরের আরবি ভাষ্য বলে, আল্লাহ ইউঈদুহুম, তাদের ফিরিয়ে আনবেন, কবরে গলে-পচে হাড়গোড় হয়ে যাওয়ার পর। আর ইউজিদুহুম বা'দাল আদাম, অস্তিত্বহীন হয়ে যাওয়ার পর আবার তাদের অস্তিত্বে আনবেন। সংক্ষিপ্ত ইংরেজি ভাষ্যে আছে: মাটি হয়ে যাওয়ার পর তিনি তাদের আবার জীবিত করবেন, কিছুই না থাকার পর নতুন করে সৃষ্টি করবেন। উত্থান এখানে নতুন করে গড়ার নাম। ২২:৫ আয়াতে মাটি থেকে সৃষ্টির কথা বলে ঠিক এ কাজটিই একবার দেখানো হয়েছে।"
          },
          {
            "en": "The others say what the raising is for. At-Tabari: then, at that time, those of the dead who are in them, alive, to mawqif al-hisab, the standing place of the reckoning. The Muyassar: Allah raises the dead from their graves li-hisabihim wa jaza'ihim, for their reckoning and their recompense. Al-Qurtubi: He means for reward and punishment. As-Sa'di turns to the listener directly: fa-yujazikum bi-a'malikum hasaniha wa sayyi'iha, and He will repay you for your deeds, the good of them and the bad.",
            "bn": "অন্যরা বলেন উত্থান কিসের জন্য। তাবারী: তখন কবরগুলোতে থাকা মৃতদের জীবিত অবস্থায় নিয়ে যাওয়া হবে মাওকিফুল হিসাবে, হিসাবের জন্য দাঁড়ানোর জায়গায়। মুয়াসসার: আল্লাহ মৃতদের কবর থেকে উঠাবেন লিহিসাবিহিম ওয়া জাযাইহিম, তাদের হিসাব নেওয়া আর প্রতিদান দেওয়ার জন্য। কুরতুবী: এর উদ্দেশ্য সওয়াব ও শাস্তি। সা'দী সরাসরি শ্রোতার দিকে ফেরেন: ফাইউজাযীকুম বিআ'মালিকুম হাসানিহা ওয়া সাইয়িইহা, তিনি তোমাদের আমলের প্রতিদান দেবেন, ভালোগুলোর এবং মন্দগুলোরও।"
          }
        ]
      },
      {
        "h": {
          "en": "Bones That Have Rotted",
          "bn": "পচে যাওয়া হাড়ের প্রশ্ন"
        },
        "p": [
          {
            "en": "Under this clause Ibn Kathir, in the Arabic and in the abridged English alike, brings 36:78 to 36:80. A man strikes a likeness for Us and forgets his own creation; he says, Who will give life to bones when they have rotted? Say: He will give them life who produced them the first time, and He knows every creation; He who made fire for you out of the green tree, and from it you kindle. Ibn Kathir adds that the verses on this are many.",
            "bn": "এই বাক্যাংশের নিচে ইবন কাসীর আরবি ও সংক্ষিপ্ত ইংরেজি দুই ভাষ্যেই আনেন ৩৬:৭৮ থেকে ৩৬:৮০ আয়াত। সে আমার জন্য উপমা দেয়, অথচ নিজের সৃষ্টির কথা ভুলে যায়। বলে, হাড়গুলো পচে গলে যাওয়ার পর কে তাদের জীবিত করবে? বলুন, তিনিই জীবিত করবেন যিনি প্রথমবার এগুলো সৃষ্টি করেছিলেন, আর তিনি প্রতিটি সৃষ্টি সম্পর্কে পূর্ণ জ্ঞাত। তিনিই সবুজ গাছ থেকে তোমাদের জন্য আগুন বানিয়েছেন, আর তোমরা তা থেকে আগুন জ্বালাও। ইবন কাসীর যোগ করেন, এ বিষয়ে আয়াত অনেক।"
          },
          {
            "en": "The cited passage argues the way 22:5 does. Wa nasiya khalqah, and he forgot his own creation: the objector's doubt holds only while the fact of his own making is left out. The answer points first to the first time, then to fire drawn from green wood. 22:5 likewise points to the first making and to dead earth turned green. Both passages meet the same question with the same move, which is to look at what has already been done and ask what could make the second time harder.",
            "bn": "উদ্ধৃত অংশটি যুক্তি সাজায় ২২:৫ আয়াতের মতো করেই। ওয়া নাসিয়া খালকাহ, সে নিজের সৃষ্টির কথা ভুলে গেল। আপত্তিকারীর সন্দেহ টিকে থাকে ততক্ষণ, যতক্ষণ নিজের গড়ে ওঠার কথাটা হিসাবের বাইরে থাকে। জবাব প্রথমে দেখায় প্রথমবারের সৃষ্টি, তারপর সবুজ কাঠ থেকে বের হওয়া আগুন। ২২:৫ আয়াতও দেখায় প্রথম সৃষ্টি আর মরা মাটির সবুজ হয়ে ওঠা। দুই জায়গাতেই একই প্রশ্নের জবাব একই কৌশলে: যা আগেই করা হয়ে গেছে তার দিকে তাকাও, তারপর ভাবো, দ্বিতীয়বার কেন কঠিন হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Companion's Three Articles",
          "bn": "এক সাহাবীর তিন কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a Companion's statement. Through Ibn Abi Hatim he reports Mu'adh ibn Jabal (RA) as saying: whoever knows that Allah is the manifest Truth, that the Hour is coming, no doubt about it, and that Allah will raise those in the graves, enters Paradise. These are Mu'adh's own words, not attributed to the Prophet ﷺ, and Ibn Kathir gives no grading for the chain. As a reading they still show something: a Companion took 22:6 and 22:7 together as a creed in three parts.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন এক সাহাবীর উক্তি দিয়ে। ইবন আবী হাতিমের সূত্রে তিনি বর্ণনা করেন, মুআয ইবন জাবাল (রাঃ) বলেছেন: যে জানে আল্লাহই সুস্পষ্ট সত্য, কিয়ামাত আসছে এবং তাতে কোনো সন্দেহ নেই, আর কবরবাসীদের আল্লাহ উঠাবেন, সে জান্নাতে প্রবেশ করবে। এগুলো মুআযের নিজের কথা, নবী ﷺ-এর বাণী হিসেবে বর্ণিত নয়। ইবন কাসীর এর সনদের কোনো মান উল্লেখ করেননি। তবু পাঠ হিসেবে এটি কিছু দেখায়: একজন সাহাবী ২২:৬ ও ২২:৭ একসঙ্গে ধরে তিনটি অংশে এক আকীদা হিসেবে বুঝেছিলেন।"
          },
          {
            "en": "Ibn Kathir also brings, through the Musnad of Imam Ahmad, a report from Abu Razin al-'Uqayli (RA) in which the raising of the dead is likened to a barren valley later seen green, and notes that Abu Dawud and Ibn Majah narrate it too. The versions checked in those collections, Abu Dawud 4731 and Ibn Majah 180, hold only the first part of that conversation, about seeing Allah on the Day of Resurrection. The part that bears on this verse could not be confirmed there, so it is not quoted here, and no confirmed hadith is attached to the verse.",
            "bn": "ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আবু রাযীন আল-উকাইলী (রাঃ)-এর একটি বর্ণনাও আনেন। তাতে মৃতদের জীবিত করাকে তুলনা করা হয়েছে এমন উপত্যকার সঙ্গে, যা আগে শুকনো দেখা গিয়েছিল আর পরে সবুজ। তিনি উল্লেখ করেন যে আবু দাউদ ও ইবন মাজাহও এটি বর্ণনা করেছেন। ওই দুই সংকলনে যাচাই করা রূপ দুটি, আবু দাউদ 4731 ও ইবন মাজাহ 180, শুধু কথোপকথনের প্রথম অংশ ধারণ করে, কিয়ামাতের দিন আল্লাহকে দেখা প্রসঙ্গে। এ আয়াতের সঙ্গে সম্পর্কিত অংশটি সেখানে নিশ্চিত করা যায়নি। তাই এখানে তা উদ্ধৃত করা হলো না, আর এ আয়াতের সঙ্গে কোনো নিশ্চিত হাদীস যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Disputer Who Follows",
          "bn": "পরের আয়াতের বিতর্ককারী"
        },
        "p": [
          {
            "en": "The surah does not pause after this verse. In Ibn Kathir's abridged English the comment on 22:7 runs straight into 22:8: among the people is he who disputes about Allah without knowledge, without guidance and without an illuminating book. 22:9 adds that he turns his side in pride to lead others from the way of Allah, and 22:10 closes the picture: that is for what your hands sent ahead, and Allah is not unjust to His servants. The argument has been made; the next verses describe a stance that refuses to hear it.",
            "bn": "এ আয়াতের পর সূরাটি থামে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্যে ২২:৭-এর আলোচনা সরাসরি গিয়ে মেশে ২২:৮ আয়াতে: মানুষের মধ্যে এমনও আছে, যে জ্ঞান, হিদায়াত বা আলো দেখানো কিতাব ছাড়াই আল্লাহ সম্পর্কে বিতর্ক করে। ২২:৯ যোগ করে, সে অহংকারে পাশ ফিরিয়ে অন্যদের আল্লাহর পথ থেকে সরাতে চায়। আর ২২:১০ ছবিটা শেষ করে: এ তোমার হাত যা আগে পাঠিয়েছে তারই ফল, আর আল্লাহ বান্দাদের প্রতি জুলুম করেন না। যুক্তি পেশ করা শেষ। পরের আয়াতগুলো এমন এক অবস্থানের বর্ণনা দেয়, যা সে যুক্তি শুনতেই রাজি নয়।"
          },
          {
            "en": "These verses describe a stance and its end as the text describes them. They license nothing against any living person or community, and they give no reader a label to pin on anyone who has questions about the resurrection. 22:5 itself addresses the doubter directly, ya ayyuha-n-nas, O people, and answers with evidence drawn from the doubter's own body and the ground under his feet, not with scorn.",
            "bn": "এই আয়াতগুলো একটি অবস্থান আর তার পরিণতির বর্ণনা দেয়, ঠিক যতটুকু পাঠে আছে ততটুকুই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। পুনরুত্থান নিয়ে যার মনে প্রশ্ন আছে, তার গায়ে কোনো তকমা লাগানোর সুযোগও কোনো পাঠককে দেয় না। ২২:৫ নিজেই সন্দিহানকে সরাসরি ডাকে, ইয়া আইয়ুহান নাস, হে মানুষ, আর জবাব দেয় প্রমাণ দিয়ে, যা নেওয়া হয়েছে তার নিজের শরীর আর পায়ের নিচের মাটি থেকে। তাচ্ছিল্য দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living as One Raised",
          "bn": "উত্থিত হবেন জেনে বাঁচা"
        },
        "p": [
          {
            "en": "The practical weight of the verse rests on the glosses above. If the raising is li-hisabihim wa jaza'ihim, for reckoning and recompense, as the Muyassar has it, and if the repayment covers deeds good and bad, as as-Sa'di says, then each day's deeds are being kept for a day that is coming. A simple habit follows from that. At the end of a day, ask which of its hours you would want to meet again when you are raised, and which you would rather mend before then.",
            "bn": "আয়াতের বাস্তব ভার দাঁড়িয়ে আছে ওপরের ব্যাখ্যাগুলোর ওপর। মুয়াসসার যেমন বলে, উত্থান যদি হয় লিহিসাবিহিম ওয়া জাযাইহিম, হিসাব আর প্রতিদানের জন্য, আর সা'দীর কথামতো প্রতিদান যদি ভালো-মন্দ সব আমলকে ঘিরে থাকে, তবে প্রতিদিনের আমল জমা হচ্ছে আসন্ন এক দিনের জন্য। এ থেকে একটা সহজ অভ্যাস তৈরি হয়। দিনের শেষে নিজেকে জিজ্ঞেস করুন: আজকের কোন সময়গুলো উত্থানের দিন আবার সামনে পেলে খুশি হবেন, আর কোনগুলো তার আগেই শুধরে নেওয়া দরকার।"
          },
          {
            "en": "The proofs of 22:5 are not rare events. Rain falls on dry ground, a child grows into strength, an elder declines. Each time, the passage invites the conclusion it was built to deliver: He who does this is real, gives life, is able, and the Hour is coming. Mu'adh's words, as Ibn Kathir reports them, treat that knowledge as a road to Paradise. Holding it does not need special occasions; it needs the habit of noticing, then remembering the clause that follows.",
            "bn": "২২:৫ আয়াতের প্রমাণগুলো বিরল কোনো ঘটনা নয়। শুকনো মাটিতে বৃষ্টি নামে, শিশু বেড়ে উঠে শক্তি পায়, বৃদ্ধ ধীরে ধীরে দুর্বল হন। প্রতিবারই অংশটি সেই সিদ্ধান্তের দিকে ডাকে, যা পৌঁছে দিতেই একে সাজানো হয়েছে: যিনি এসব করেন তিনি সত্য, তিনি জীবন দেন, তিনি সক্ষম, আর কিয়ামাত আসছে। ইবন কাসীরের বর্ণনায় মুআযের কথা এই জানাকে জান্নাতের পথ হিসেবে দেখে। একে ধরে রাখতে বিশেষ উপলক্ষ লাগে না। লাগে লক্ষ করার অভ্যাস, তারপর পরের বাক্যাংশটি মনে করা।"
          },
          {
            "en": "The verse also changes how a grave is seen. Man fil-qubur, those in the graves, are named as those Allah will raise; the commentators pass straight from the grave to the reckoning, with no pause on the grave as an ending. Standing at a burial, the believer can say the verse's two clauses over the ground: the Hour is coming, no doubt about it, and He who brings it will raise the person lying here.",
            "bn": "কবরকে দেখার চোখও আয়াতটি বদলে দেয়। মান ফিল কুবূর, কবরে যারা আছে, তাদেরকেই বলা হয়েছে আল্লাহ উঠাবেন। তাফসীরকারেরা কবর থেকে সরাসরি চলে যান হিসাবের দিকে, কবরকে কোথাও শেষ ঠিকানা বলে থামেন না। দাফনের সময় দাঁড়িয়ে মুমিন মাটির ওপর আয়াতের দুটি বাক্যাংশ মনে মনে বলতে পারেন: কিয়ামাত আসছে, তাতে কোনো সন্দেহ নেই, আর যিনি তা আনবেন, তিনি এখানে শুয়ে থাকা মানুষটিকে উঠাবেন।"
          }
        ]
      }
    ]
  },
  "22:9": {
    "sections": [
      {
        "h": {
          "en": "The Caller, Not the Follower",
          "bn": "অনুসারী নয়, আহ্বায়ক"
        },
        "p": [
          {
            "en": "22:8 opens with the words of 22:3: wa-mina-n-nasi man yujadilu fi-llahi bi-ghayri 'ilm, and of the people is he who disputes about Allah without knowledge. Between the two stands the long argument of 22:5 to 22:7 for the resurrection. Ibn Kathir reads the repetition as a change of subject. 22:3 described the misguided, ignorant imitators; 22:8 turns to the callers to misguidance, the heads of disbelief and innovation. As-Sa'di draws the same line: the first dispute belongs to the imitator, this one to the rebellious devil who calls people to innovations.",
            "bn": "২২:৮ শুরু হয়েছে ২২:৩-এর শব্দেই: ওয়া মিনান নাসি মান ইউজাদিলু ফিল্লাহি বিগাইরি ইলম, মানুষের মধ্যে এমনও আছে, যে জ্ঞান ছাড়াই আল্লাহকে নিয়ে তর্ক করে। এ দুই আয়াতের মাঝে আছে ২২:৫ থেকে ২২:৭ পর্যন্ত পুনরুত্থানের পক্ষে দীর্ঘ যুক্তি। ইবন কাসীরের মতে কথাটা আবার আসার মানে, আলোচনার পাত্র বদলে গেছে। ২২:৩-এ ছিল পথহারা অজ্ঞ অন্ধ অনুসারীদের কথা। ২২:৮ বলছে গোমরাহির দিকে যারা ডাকে তাদের কথা, কুফর আর বিদআতের মাথা যারা। সা'দীও একই রেখা টানেন। প্রথম তর্কটা অন্ধ অনুসারীর, আর এটা সেই অবাধ্য শয়তানের, যে মানুষকে বিদআতের দিকে ডাকে।"
          },
          {
            "en": "The three negatives of 22:8 prepare the posture of 22:9. At-Tabari takes them one at a time: he quarrels over the oneness of Allah without knowledge of what he argues with, without any clear statement or proof, and without a book from Allah that came to him to establish what he says; munir, the book that would light up his case. What he says, at-Tabari adds, comes from ignorance, guessing and supposing. Ibn Kathir puts it as no sound reasoning and no sound, explicit transmitted text, only opinion and desire.",
            "bn": "২২:৮-এর তিনটি 'না' আসলে ২২:৯-এর ভঙ্গির ভূমিকা। তাবারী একটা একটা করে খোলেন। লোকটা আল্লাহর একত্ব নিয়ে ঝগড়া করে, অথচ যা দিয়ে ঝগড়া করছে সে বিষয়ে তার জ্ঞান নেই। তার কথার পক্ষে কোনো স্পষ্ট বক্তব্য বা প্রমাণ নেই। আল্লাহর কাছ থেকে এমন কোনো কিতাবও তার কাছে আসেনি, যা তার দাবিকে সঠিক প্রমাণ করে। মুনীর মানে সেই কিতাব, যা তার যুক্তিকে আলোকিত করত। তাবারী যোগ করেন, সে যা বলে তা অজ্ঞতা থেকে, আন্দাজ আর অনুমান থেকে। ইবন কাসীর সংক্ষেপে বলেন: না সুস্থ বিবেক, না সহীহ ও স্পষ্ট বর্ণনা, কেবল মত আর খেয়ালখুশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name, Not a Boundary",
          "bn": "একটি নাম, কোনো সীমা নয়"
        },
        "p": [
          {
            "en": "Some commentators attach a name to these verses. At-Tabari, on 22:8, writes that it was mentioned that this verse and the one after it were meant for an-Nadr ibn al-Harith of Banu 'Abd ad-Dar; he gives no chain for it. Al-Qurtubi says 22:8 came down about an-Nadr, records a second view, which he attributes to Ibn Abbas, that it was Abu Jahl ibn Hisham, and says most hold it was an-Nadr. On 22:9 he relays from Ibn Abbas that this is an-Nadr, who twisted his neck in vanity and self-importance.",
            "bn": "কয়েকজন মুফাসসির এ আয়াতগুলোর সঙ্গে একটি নাম জুড়ে দেন। তাবারী ২২:৮-এর আলোচনায় লেখেন, উল্লেখ করা হয়েছে যে এ আয়াত আর এর পরেরটি বনু আবদুদ দার গোত্রের নাদর ইবনুল হারিসকে নিয়ে। এর কোনো সনদ তিনি দেননি। কুরতুবী বলেন, ২২:৮ নাদরের ব্যাপারে নাযিল হয়েছে। দ্বিতীয় একটি মতও তিনি আনেন, যা তিনি ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন: লোকটি আবু জাহল ইবন হিশাম। তারপর বলেন, অধিকাংশের মতে সে নাদর। ২২:৯-এর আলোচনায় তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: এ হলো নাদর, যে দম্ভ আর আত্মম্ভরিতায় ঘাড় বাঁকিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi also carries a different report from Ibn Abbas, through al-Awza'i, on thaniya 'itfihi li-yudilla 'an sabili-llah: he is the man of innovation in religion. As-Sa'di widens it further: every leader of disbelief and misguidance falls under the verse. A named man, then, is where these commentators place the verse's first occasion, not where they stop its meaning; they apply its words to a manner of arguing and its aim. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে আওযাঈর সূত্রে আরেকটি ভিন্ন বর্ণনাও আনেন। সানিয়া ইতফিহি লিইউদিল্লা আন সাবীলিল্লাহ প্রসঙ্গে সেখানে বলা হয়েছে: এ হলো বিদআতি লোক। সা'দী পরিধি আরও বাড়ান। তাঁর মতে কুফর আর গোমরাহির সব ইমামই এ আয়াতের আওতায় পড়ে। অর্থাৎ নির্দিষ্ট নামটি মুফাসসিরদের কাছে আয়াতের প্রথম প্রেক্ষাপট, অর্থের সীমানা নয়। আয়াতের শব্দগুলো তাঁরা প্রয়োগ করেন তর্কের এক ধরন আর তার উদ্দেশ্যের উপর। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Body Bends",
          "bn": "শরীর যেখানে বাঁক নেয়"
        },
        "p": [
          {
            "en": "Thaniya 'itfihi is two words: thani, the person bending or folding something back, and 'itf, what is bent. Al-Qurtubi gives the lexicographers. Al-Mubarrad says the 'itf is the part of the neck that bends. Al-Mufaddal says it is the side, as in the saying that someone looks into his a'taf, his sides; a man's two 'itfs run from his head down to his hips. And the Arabs say thana fulan 'anni 'itfahu, he bent his side away from me, of a man who turns away from you.",
            "bn": "সানিয়া ইতফিহি দুই শব্দের কথা। সানী মানে যে কিছু বাঁকায় বা ভাঁজ করে ফেরায়, আর ইতফ হলো যা সে বাঁকায়। কুরতুবী ভাষাবিদদের কথা তুলে আনেন। মুবাররাদের মতে ইতফ হলো ঘাড়ের যে অংশটা বাঁকে। মুফাদ্দালের মতে ইতফ মানে পাশ। আরবরা বলে, অমুক তার আতাফের দিকে তাকায়, মানে নিজের দুই পাশে। মানুষের দুই ইতফ মাথা থেকে কোমর পর্যন্ত বিস্তৃত। কেউ আপনার কাছ থেকে মুখ ফিরিয়ে নিলে আরবিতে বলা হয়: সানা ফুলানুন আন্নী ইতফাহু, অমুক আমার দিক থেকে তার পাশ ফিরিয়ে নিল।"
          },
          {
            "en": "Al-Baghawi agrees: the 'itf is the side, a man's two 'itfs are his right and his left, the place a person bends and tilts when he turns away from something. At-Tabari reports an expression of the Arabs, ja'ani fulan thaniya 'itfihi, so-and-so came to me with his side bent, said of a man who arrives strutting with pride. Ma'arif al-Qur'an gives the sense in English: to turn on one's side, in other words to oppose. Al-Qurtubi adds the grammar: thaniya is a circumstantial accusative, describing the state in which the man disputes.",
            "bn": "বাগাভীও একই কথা বলেন। ইতফ মানে পাশ। মানুষের দুই ইতফ তার ডান আর বাম দিক, যেখানটায় কোনো কিছু থেকে মুখ ফেরানোর সময় সে শরীর বাঁকায়, হেলিয়ে দেয়। তাবারী আরবদের একটি কথা উদ্ধৃত করেন: জাআনী ফুলানুন সানিয়া ইতফিহি, অমুক পাশ বাঁকিয়ে আমার কাছে এল। অহংকারে দেমাক দেখিয়ে হেঁটে এলে কারও সম্পর্কে এ কথা বলা হয়। মাআরিফুল কুরআন ইংরেজিতে অর্থটা দেয় এভাবে: এক পাশে ফিরে যাওয়া, অন্য কথায় বিরোধিতা করা। কুরতুবী ব্যাকরণের দিকটাও বলেন। সানিয়া শব্দটি হাল হিসেবে মানসূব, অর্থাৎ লোকটি কোন অবস্থায় তর্ক করে, শব্দটা তা জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride, a Neck, a Deaf Ear",
          "bn": "অহংকার, বাঁকা ঘাড়, বধির কান"
        },
        "p": [
          {
            "en": "At-Tabari reports that the people of interpretation differed over what the description means. Some said it describes his pride and strutting: Ibn Abbas, in the report through 'Ali ibn Abi Talha, says mustakbiran fi nafsih, proud in himself. Al-Baghawi opens with this sense, strutting in his pride, and Ibn Kathir gives it from Ibn Abbas and others as too proud for the truth when he is called to it. Others said it means twisting the neck. Mujahid says, his neck; Qatada says, twisting his neck.",
            "bn": "তাবারী জানান, এ বর্ণনার অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। কেউ বলেছেন, এখানে লোকটির অহংকার আর দেমাকি চালচলনের কথা। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: মুসতাকবিরান ফী নাফসিহি, মনে মনে অহংকারী। বাগাভীও এই অর্থ দিয়েই শুরু করেন: অহংকারে দেমাক দেখিয়ে চলা। ইবন কাসীর ইবন আব্বাস (রাঃ) ও অন্যদের থেকে আনেন: সত্যের দিকে ডাকা হলে সে তা মানতে অহংকার করে। আরেক দল বলেছেন, এর মানে ঘাড় বাঁকানো। মুজাহিদ বলেন: তার ঘাড়। কাতাদা বলেন: ঘাড় বাঁকিয়ে।"
          },
          {
            "en": "A third group said it means turning away from what he is called to, so that he does not listen. Ibn Abbas, in a second report, says: he turns away from My remembrance. Mujahid, through Ibn Jurayj, says: he turns away from the truth. Ibn Zayd fills in the picture: twisting his head, turning aside and showing his back, not wanting to hear what is said to him. Then he recited 63:5, on hypocrites who twist their heads, and 31:7, on a man who turns away in pride as if he had not heard.",
            "bn": "তৃতীয় দলের মতে এর মানে, যেদিকে তাকে ডাকা হয় সেদিক থেকে মুখ ফিরিয়ে নেওয়া, যাতে কথাটা তার কানে না যায়। ইবন আব্বাস (রাঃ)-এর আরেক বর্ণনায় আছে: সে আমার জিকির থেকে মুখ ফিরিয়ে নেয়। ইবন জুরাইজের সূত্রে মুজাহিদ বলেন: সে সত্য থেকে মুখ ফেরায়। ইবন যায়দ ছবিটা পূর্ণ করেন: মাথা বাঁকিয়ে, মুখ ফিরিয়ে, পিঠ দেখিয়ে চলে যায়। তাকে যা বলা হয় তা সে শুনতেই চায় না। তারপর তিনি পড়েন ৬৩:৫, যেখানে মুনাফিকরা মাথা ঘুরিয়ে নেয়, আর ৩১:৭, যেখানে একজন অহংকারে মুখ ফিরিয়ে চলে যায়, যেন কিছুই শোনেনি।"
          },
          {
            "en": "At-Tabari does not set one against another. The three sayings, he writes, are close in meaning, since whoever is proud turns away from what he is too proud for, twists his neck from it and turns aside. His summary: Allah describes this man who disputes about Him without knowledge as one who, out of his pride, when called to Allah turns away from the one calling him, twists his neck from him, and does not hear what is said to him. Al-Qurtubi, giving Mujahid, Qatada and Ibn Abbas, reaches the same verdict in fewer words: the meaning is one.",
            "bn": "তাবারী এক মতকে আরেক মতের বিরুদ্ধে দাঁড় করান না। তাঁর মতে তিনটি কথার অর্থ কাছাকাছি। যে অহংকারী, যা মানতে তার অহংকারে বাধে, তা থেকে সে মুখ ফেরায়, ঘাড় বাঁকিয়ে সরে যায়। তাঁর সারকথা এই: জ্ঞান ছাড়া আল্লাহকে নিয়ে যে তর্ক করে, আল্লাহ তার বর্ণনা দিয়েছেন এভাবে। আল্লাহর দিকে ডাকা হলে অহংকারের কারণে সে আহ্বানকারীর দিক থেকে মুখ ফেরায়, ঘাড় বাঁকায়, তাকে যা বলা হয় তা শোনে না। কুরতুবী মুজাহিদ, কাতাদা আর ইবন আব্বাস (রাঃ)-এর কথা এনে আরও কম কথায় একই রায় দেন: অর্থ একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gesture the Qur'an Repeats",
          "bn": "কুরআনে বারবার এই ভঙ্গি"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the phrase beside other verses where turning the body is the way a message is refused. When Musa (AS) was sent to Fir'awn with clear authority, Fir'awn turned away and said: a magician or a madman (51:38 and 51:39). The hypocrites, called to what Allah sent down and to the Messenger, turn away from you in aversion (4:61), and in 63:5 they twist their heads. He adds Luqman's counsel to his son, do not turn your cheek away from people (31:18), which he explains as tilting it away from them in arrogance.",
            "bn": "ইবন কাসীর এ বাক্যটিকে আরও কয়েকটি আয়াতের পাশে রাখেন, যেখানে শরীর ঘুরিয়ে নেওয়াই বার্তা প্রত্যাখ্যানের ধরন। মূসা (আঃ)-কে স্পষ্ট প্রমাণসহ ফিরআউনের কাছে পাঠানো হলে সে মুখ ফিরিয়ে নিল আর বলল: জাদুকর, নয়তো পাগল (৫১:৩৮ ও ৫১:৩৯)। মুনাফিকদের যখন আল্লাহর নাযিল করা বিধান আর রাসূলের দিকে ডাকা হয়, তারা আপনার কাছ থেকে একেবারে সরে যায় (৪:৬১)। ৬৩:৫-এ তারা মাথা ঘুরিয়ে নেয়। ইবন কাসীর ছেলের প্রতি লুকমানের উপদেশও আনেন: মানুষের দিক থেকে গাল ফিরিয়ে নিয়ো না (৩১:১৮)। তাঁর ব্যাখ্যায় এর মানে, অহংকার করে তাদের দিক থেকে মুখ হেলিয়ে না নেওয়া।"
          },
          {
            "en": "Al-Qurtubi adds images of his own: the man who turns away and keeps his side distant, a wording found in 17:83 and 41:51, and the man who went off to his family yatamatta, stretching himself as he went (75:33). As-Sa'di names what lies under the gesture. Bending the side and the neck, he says, is a figure for pride against the truth and contempt for people. Such a man has rejoiced in the knowledge he holds, knowledge that brings no benefit, and looks down on the people of truth and on the truth they hold.",
            "bn": "কুরতুবী নিজের দিক থেকে আরও কিছু ছবি যোগ করেন। একজন মুখ ফিরিয়ে নেয় আর পাশ ফিরিয়ে দূরে সরে যায়, এ শব্দগুলো ১৭:৮৩ ও ৪১:৫১-এ আছে। আরেকজন গা মোচড়াতে মোচড়াতে, ইয়াতামাত্তা, নিজের পরিবারের কাছে চলে যায় (৭৫:৩৩)। সা'দী এ ভঙ্গির নিচে কী আছে তার নাম দেন। পাশ আর ঘাড় বাঁকানো আসলে রূপক। এর মানে সত্যের মুকাবিলায় অহংকার আর মানুষকে তুচ্ছ জ্ঞান করা। এমন লোক নিজের কাছে থাকা অকেজো জ্ঞান নিয়ে খুশিতে মেতে থাকে। আর সত্যপন্থীদের, তাদের কাছে থাকা সত্যসহ, সে হেয় চোখে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aim or Outcome",
          "bn": "লক্ষ্য, নাকি শেষ ফল"
        },
        "p": [
          {
            "en": "Li-yudilla 'an sabili-llah: to lead astray from the way of Allah. The li can be read two ways, and the commentators fetched here divide. At-Tabari reads purpose: this idolater disputes about Allah without knowledge, turning from the truth in pride, in order to turn the believers away from the religion Allah guided them to and make them slip from it. As-Sa'di reads it the same way: to lead people astray, that is, to be one of the callers to misguidance. Al-Muyassar has him turning away so as to bar others from entering the religion of Allah.",
            "bn": "লিইউদিল্লা আন সাবীলিল্লাহ: আল্লাহর পথ থেকে বিচ্যুত করার জন্য। এখানে 'লি' দুইভাবে পড়া যায়, আর যেসব তাফসীর দেখা হয়েছে সেগুলো দুই ভাগ হয়ে যায়। তাবারী একে উদ্দেশ্য হিসেবে পড়েন। এই মুশরিক অহংকারে সত্য থেকে মুখ ফিরিয়ে জ্ঞান ছাড়াই আল্লাহকে নিয়ে তর্ক করে। তার উদ্দেশ্য, আল্লাহ মুমিনদের যে দ্বীনের হিদায়াত দিয়েছেন, তা থেকে তাদের ফিরিয়ে দেওয়া, তাদের পা পিছলে দেওয়া। সা'দীও তা-ই পড়েন: মানুষকে বিপথে নেওয়ার জন্য, অর্থাৎ গোমরাহির দিকে ডাকনেওয়ালাদের একজন হওয়ার জন্য। মুয়াসসারে আছে, সে মুখ ফেরায় যাতে অন্যদের আল্লাহর দ্বীনে ঢুকতে বাধা দিতে পারে।"
          },
          {
            "en": "Al-Qurtubi takes the other reading: the lam is lam al-'aqiba, the lam of outcome. He disputes, and so he leads astray. His parallel is 28:8, where Fir'awn's household picked up the infant Musa (AS) li-yakuna lahum 'aduwwan wa-hazana, to become for them an enemy and a grief; al-Qurtubi's gloss is simply that so it turned out for them. He adds 16:54 and 16:55, where, once harm is lifted, a group associates partners with their Lord li-yakfuru, so that they deny what they were given. On this reading the words sound like an aim but tell where things ended.",
            "bn": "কুরতুবী অন্য পাঠটি নেন। তাঁর মতে এই লাম লামুল আকিবা, যা পরিণাম জানায়। লোকটা তর্ক করে, আর তার ফল দাঁড়ায় অন্যকে পথভ্রষ্ট করা। দৃষ্টান্ত হিসেবে তিনি আনেন ২৮:৮। সেখানে ফিরআউনের পরিবার শিশু মূসা (আঃ)-কে কুড়িয়ে নেয়, লিইয়াকূনা লাহুম আদুওয়্যাও ওয়া হাযানা, যাতে তিনি হন তাদের শত্রু আর দুঃখের কারণ। কুরতুবীর ব্যাখ্যা ছোট: শেষে তাদের বেলায় তা-ই হয়েছিল। তিনি ১৬:৫৪ ও ১৬:৫৫-ও আনেন। বিপদ সরে গেলে একদল লোক তাদের রবের সঙ্গে শরিক করে, লিইয়াকফুরূ, ফলে যা দেওয়া হয়েছিল তা অস্বীকার করে বসে। এ পাঠে বাক্যটা শুনতে উদ্দেশ্যের মতো, কিন্তু আসলে জানায় শেষটা কোথায় গিয়ে দাঁড়াল।"
          },
          {
            "en": "Ibn Kathir holds both open. Some say, he reports, that it is the lam of outcome, because the man may not intend that; it may also be the lam of cause. If it is cause, then either the obstinate are meant, or the sense is that Allah formed this man with a character that makes him one of those who lead others from His way. Al-Qurtubi also notes a reading li-yadilla, with the first vowel a: so that he himself goes astray. The same phrase, li-yudilla 'an sabilihi, describes those who set up rivals to Allah in 14:30 and 39:8.",
            "bn": "ইবন কাসীর দুটো সম্ভাবনাই খোলা রাখেন। তিনি জানান, কেউ কেউ বলেন এটা পরিণামের লাম, কারণ লোকটা হয়তো সত্যিই এমন কিছু চায় না। আবার কারণবাচক লামও হতে পারে। কারণবাচক হলে দুটোর একটা: হয় এখানে জেদি হঠকারীদের কথা বলা হয়েছে, নয়তো অর্থ এই যে আল্লাহ এই লোককে এমন স্বভাব দিয়ে গড়েছেন, যা তাকে আল্লাহর পথ থেকে বিচ্যুতকারীদের একজন বানায়। কুরতুবী আরেকটি কিরাআতও উল্লেখ করেন: লিইয়াদিল্লা, প্রথম অক্ষরে যবর দিয়ে, অর্থাৎ যাতে সে নিজেই পথ হারায়। লিইউদিল্লা আন সাবীলিহী বাক্যটি ১৪:৩০ ও ৩৯:৮-এও এসেছে, যারা আল্লাহর সমকক্ষ দাঁড় করায় তাদের বর্ণনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Disgrace Was",
          "bn": "লাঞ্ছনাটা কী"
        },
        "p": [
          {
            "en": "Lahu fi-d-dunya khizy: for him in this world is disgrace. The commentators differ over what that disgrace is. At-Tabari makes it specific: killing, abasement and humiliation at the hands of the believers, and he writes that Allah had him killed by their hands on the day of Badr. He cites Ibn Jurayj: killed on the day of Badr. Al-Baghawi says the disgrace is the killing at Badr and names two men, an-Nadr ibn al-Harith and 'Uqba ibn Abi Mu'ayt, put to death there as captives. These are their readings; the verse itself names no battle.",
            "bn": "লাহূ ফিদ দুনইয়া খিযই: দুনিয়ায় তার জন্য আছে লাঞ্ছনা। এই লাঞ্ছনা কী, তা নিয়ে মুফাসসিরদের মত আলাদা। তাবারী একে নির্দিষ্ট করেন। তাঁর মতে এ হলো মুমিনদের হাতে নিহত হওয়া, অপদস্থ আর হেয় হওয়া। তিনি লেখেন, আল্লাহ বদরের দিন মুমিনদের হাতে তাকে হত্যা করিয়েছেন। সঙ্গে ইবন জুরাইজের কথা আনেন: বদরের দিন নিহত হওয়া। বাগাভী বলেন, লাঞ্ছনা মানে বদরে নিহত হওয়া। তিনি দুজনের নামও নেন, নাদর ইবনুল হারিস আর উকবা ইবন আবী মুআইত, যাদের সেখানে বন্দি অবস্থায় হত্যা করা হয়। এগুলো তাঁদের ব্যাখ্যা। আয়াত নিজে কোনো যুদ্ধের নাম নেয়নি।"
          },
          {
            "en": "Al-Qurtubi gives a wider first reading: abasement through the ugly mention of him that runs on the believers' tongues until the Day of Resurrection, as with the oath-swearer of 68:10 and with Abu Lahab in 111:1. Only then does he add, introduced with it is said, that the disgrace here is killing, since, he writes, the Prophet ﷺ had an-Nadr put to death at Badr as a captive. Ibn Kathir keeps to the general: humiliation and abasement. Because the man was too proud for the signs of Allah, Allah met him with abasement in this world, which was his greatest concern and the limit of his knowledge.",
            "bn": "কুরতুবী প্রথমে আরও বিস্তৃত একটি ব্যাখ্যা দেন। লাঞ্ছনা মানে সেই হীনতা, যা কিয়ামত পর্যন্ত মুমিনদের মুখে মুখে তার কুখ্যাতি হয়ে চলতে থাকে। যেমন ৬৮:১০-এর কসমখোর লোকটি, যেমন ১১১:১-এ আবু লাহাব। এরপর 'বলা হয়' কথাটি দিয়ে তিনি যোগ করেন, এখানে লাঞ্ছনা মানে হত্যা। কারণ তাঁর বর্ণনায়, নবী ﷺ বদরে নাদরকে বন্দি অবস্থায় মৃত্যুদণ্ড দিয়েছিলেন। ইবন কাসীর সাধারণ অর্থেই থাকেন: অপমান আর হীনতা। লোকটা আল্লাহর আয়াতের সামনে অহংকার করেছিল, তাই আল্লাহ দুনিয়াতেই তাকে হীনতার মুখোমুখি করেছেন। দুনিয়াই ছিল তার সবচেয়ে বড় চিন্তা, তার জ্ঞানের শেষ সীমা।"
          },
          {
            "en": "As-Sa'di counts it among the remarkable signs of Allah. You will not find, he says, a caller to disbelief and misguidance who does not meet, among people, the loathing, cursing, dislike and blame he has earned, each according to his state. Al-Muyassar names his defeat and the exposure of his affair. The difference stands: for at-Tabari and al-Baghawi the disgrace is a killing at Badr; for as-Sa'di it is an exposure that follows every such caller; al-Qurtubi puts first an ill name that lasts, and Ibn Kathir a general abasement.",
            "bn": "সা'দী এতে আল্লাহর এক আশ্চর্য নিদর্শন দেখেন। তিনি বলেন, কুফর আর গোমরাহির দিকে ডাকে এমন কাউকে আপনি পাবেন না, যার ভাগ্যে মানুষের মধ্যে তার প্রাপ্য ঘৃণা, লানত, বিদ্বেষ আর নিন্দা জোটেনি। প্রত্যেকে তার অবস্থা অনুযায়ী তা পায়। মুয়াসসার বলে তার পরাজয় আর মুখোশ খুলে যাওয়ার কথা। মতভেদটা থেকেই যায়। তাবারী আর বাগাভীর কাছে লাঞ্ছনা মানে বদরে নিহত হওয়া। সা'দীর কাছে তা এমন অপমান, যা এ ধরনের প্রত্যেক আহ্বায়কের পিছু নেয়। কুরতুবী আগে রাখেন এমন কুখ্যাতি, যা টিকে থাকে, আর ইবন কাসীর রাখেন সাধারণ হীনতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back Toward the Call",
          "bn": "আহ্বানের দিকে ফিরে আসা"
        },
        "p": [
          {
            "en": "Then the second half: wa-nudhiquhu yawma-l-qiyamati 'adhaba-l-hariq, and We will make him taste on the Day of Resurrection the punishment of burning. At-Tabari glosses it as We will burn him with fire; al-Qurtubi as the fire of Jahannam; as-Sa'di as its fierce heat and intense blaze. 22:10 completes the address: that is for what your hands put forward, and Allah is not unjust to His servants. Ibn Kathir notes that this is said to him as a rebuke.",
            "bn": "এরপর আয়াতের দ্বিতীয় অংশ: ওয়া নুযীকুহূ ইয়াওমাল কিয়ামাতি আযাবাল হারীক, আর কিয়ামতের দিন আমি তাকে দহনের শাস্তি আস্বাদন করাব। তাবারীর ব্যাখ্যা: আমি তাকে আগুনে পোড়াব। কুরতুবীর ব্যাখ্যা: জাহান্নামের আগুন। সা'দীর ব্যাখ্যা: তার প্রচণ্ড উত্তাপ আর তীব্র লেলিহান শিখা। ২২:১০ কথাটা পূর্ণ করে: এ তোমার দুই হাত আগে যা পাঠিয়েছে তারই ফল, আর আল্লাহ বান্দাদের প্রতি জুলুম করেন না। ইবন কাসীর বলেন, ভর্ৎসনা হিসেবেই কথাটা তাকে বলা হবে।"
          },
          {
            "en": "These verses describe one disputer and his end as the text describes them. They license nothing against any living person or community, and they give no reader a label to pin on someone who asks hard questions about Allah: 22:5 answers the doubter with evidence, not scorn. What the verse does hand every reader is a posture to check in himself. When a reminder or a correction comes, the bent neck is the easy reflex. The turn the commentators' parallels point to, from Luqman's counsel onward, is the opposite: face the one speaking, and hear him out.",
            "bn": "এ আয়াতগুলো একজন তর্ককারী আর তার পরিণতির বর্ণনা দেয়, ঠিক যেভাবে কুরআন তা বর্ণনা করেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আল্লাহকে নিয়ে কেউ কঠিন প্রশ্ন করলে তার গায়ে তকমা লাগানোর সুযোগও এ আয়াত কাউকে দেয় না। ২২:৫ তো সন্দেহকারীর জবাব দিয়েছে প্রমাণ দিয়ে, তাচ্ছিল্য দিয়ে নয়। তবে প্রত্যেক পাঠকের হাতে আয়াতটি একটা ভঙ্গি তুলে দেয়, যা নিজের মধ্যে যাচাই করার। নসিহত বা সংশোধন এলে ঘাড় বাঁকানোটাই সহজ প্রতিক্রিয়া। লুকমানের উপদেশসহ মুফাসসিরদের আনা আয়াতগুলো উল্টো দিকটা দেখায়: যে কথা বলছে তার দিকে মুখ ফেরান, তার কথা শেষ পর্যন্ত শুনুন।"
          }
        ]
      }
    ]
  },
  "22:11": {
    "sections": [
      {
        "h": {
          "en": "Worship Kept Near the Exit",
          "bn": "বেরোনোর পথের পাশে ইবাদত"
        },
        "p": [
          {
            "en": "Wa-mina n-nasi man ya'budu Allaha 'ala harf: and among the people is someone who worships Allah on an edge. If good reaches him, he is at rest with it; if a trial strikes him, he turns over on his face. He has lost this world and the Hereafter, and that is the manifest loss. The opening words repeat those of 22:8 exactly. There they introduced a disputer; here, a man who does worship, but from the rim.",
            "bn": "ওয়া মিনান-নাসি মাই ইয়া'বুদুল্লাহা 'আলা হারফ: মানুষের মধ্যে এমন লোকও আছে, যে কিনারায় দাঁড়িয়ে আল্লাহর ইবাদত করে। ভালো কিছু পেলে তাতে সে নিশ্চিন্ত হয়, আর পরীক্ষা এলে মুখ থুবড়ে উল্টো দিকে ফিরে যায়। দুনিয়া আর আখিরাত দুটোই সে হারাল, আর এটাই স্পষ্ট ক্ষতি। আয়াতের শুরুর শব্দগুলো হুবহু ২২:৮ আয়াতের শুরু। সেখানে এ কথা দিয়ে এসেছিল এক তর্কবাজের পরিচয়। এখানে আসছে এমন লোক, যে ইবাদত ঠিকই করে, তবে কিনারায় দাঁড়িয়ে।"
          },
          {
            "en": "The surah has just argued from the womb and from rain on dead earth that the resurrection is certain (22:5 to 22:7). It then shows people standing in different places before that truth. The disputer of 22:8 to 22:10 argues against it. The man of this verse prays and worships, yet keeps his feet where he can still leave. 22:12 and 22:13 follow him to what he calls on after he turns.",
            "bn": "এর ঠিক আগে সূরাটি মাতৃগর্ভ আর বৃষ্টিতে জেগে ওঠা মরা মাটি দেখিয়ে প্রমাণ করেছে যে পুনরুত্থান নিশ্চিত (২২:৫ থেকে ২২:৭)। তারপর দেখাচ্ছে, সেই সত্যের সামনে মানুষ দাঁড়িয়ে আছে নানা জায়গায়। ২২:৮ থেকে ২২:১০ আয়াতের তর্কবাজ তার বিরুদ্ধে যুক্তি খাড়া করে। এ আয়াতের লোকটি নামাজ পড়ে, ইবাদতও করে, কিন্তু পা রাখে এমন জায়গায়, যেখান থেকে চাইলেই সরে যাওয়া যায়। ফিরে যাওয়ার পর সে কাকে ডাকে, ২২:১২ ও ২২:১৩ তা দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt, or a Cliff's Rim",
          "bn": "সংশয়, নাকি পাহাড়ের কিনারা"
        },
        "p": [
          {
            "en": "Ibn Kathir sets out the word's two senses. Mujahid, Qatada and others said 'ala harf means in doubt. Others said it means on an edge, as in harf al-jabal, the edge of a mountain: such a man entered the religion at its edge, and if he found what he loved he settled, and if not he slipped away. At-Tabari gives the doubt reading in his own gloss, and his chains carry it from Mujahid and from Qatada.",
            "bn": "শব্দটির দুটি অর্থ ইবন কাসীর পাশাপাশি রাখেন। মুজাহিদ, কাতাদা ও অন্যরা বলেছেন, 'আলা হারফ মানে সংশয় নিয়ে। আবার কেউ বলেছেন, এর মানে কিনারায়, যেমন হারফুল জাবাল, পাহাড়ের কিনারা। অর্থাৎ লোকটি দ্বীনে ঢুকেছে তার এক প্রান্ত দিয়ে। মনের মতো কিছু পেলে থিতু হয়, না পেলে কেটে পড়ে। তাবারী নিজের ব্যাখ্যায় সংশয়ের অর্থটিই নেন, আর তাঁর সনদগুলো এ অর্থ মুজাহিদ ও কাতাদা থেকে বর্ণনা করে।"
          },
          {
            "en": "Al-Qurtubi joins the two senses. The meaning is doubt, he says, citing Mujahid and others, and its reality is weakness in worship, like the weakness of a man standing on an edge that shakes beneath him. The harf of anything is its edge, its brink and its limit; the harf of a mountain is its sharp top. Al-Baghawi says most commentators read it as doubt, and he traces the word the same way, to the edge of a mountain or a wall.",
            "bn": "কুরতুবী দুটি অর্থকে মিলিয়ে দেন। মুজাহিদ ও অন্যদের বরাতে তিনি বলেন, অর্থ হলো সংশয়। আর এর আসল রূপ ইবাদতে দুর্বলতা, ঠিক যেমন দুর্বল সেই লোকের দাঁড়ানো, যার পায়ের নিচের কিনারা কাঁপছে। যেকোনো জিনিসের হারফ হলো তার প্রান্ত, তার কিনার, তার সীমা। পাহাড়ের হারফ তার ধারালো চূড়া। বাগাভী বলেন, অধিকাংশ তাফসীরকার এর অর্থ নিয়েছেন সংশয়। শব্দের উৎসও তিনি একইভাবে দেখান: পাহাড় বা দেয়ালের কিনারা।"
          },
          {
            "en": "Al-Baghawi explains the image. Whoever stands on such an edge is unsteady and may fall to either side, because his footing is weak; so the doubter is said to worship on an edge, being at the side and flank of the religion, not having entered it firmly. The Muyassar draws the same picture: he enters Islam weakly and in doubt, like a man on the edge of a mountain or a wall who cannot hold his footing, and he ties his faith to his worldly lot.",
            "bn": "উপমাটি বাগাভী বুঝিয়ে দেন। এমন কিনারায় যে দাঁড়ায়, সে টলমল করে। পায়ের ভর দুর্বল বলে যেকোনো দিকে পড়ে যেতে পারে। সংশয়ী মানুষকেও তাই বলা হয় কিনারায় দাঁড়িয়ে ইবাদতকারী। সে দ্বীনের এক পাশে, এক ধারে পড়ে আছে, দৃঢ় হয়ে ভেতরে ঢোকেনি। মুয়াসসারও একই ছবি আঁকে। সে দুর্বলতা আর সংশয় নিয়ে ইসলামে ঢোকে, পাহাড় বা দেয়ালের কিনারায় দাঁড়ানো লোকের মতো, যে পা ঠিক রাখতে পারে না। আর নিজের ঈমানকে বেঁধে রাখে দুনিয়ার ভাগ্যের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "On a Single Condition",
          "bn": "একটিমাত্র শর্তে বাঁধা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further readings. In one, 'ala harf means on a single face: he worships Allah in good times and not in hard ones. Al-Qurtubi and al-Baghawi both add the sentence that answers it: had they worshipped Allah with gratitude in ease and patience in hardship, they would not have been worshipping on an edge. In the other, it means on a condition, that he would believe if he were given what he asked. Al-Qurtubi ties this reading to a report about Shayba ibn Rabi'a, taken up below.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা উল্লেখ করেন। একটিতে 'আলা হারফ মানে একটিমাত্র দিকে: সুসময়ে সে আল্লাহর ইবাদত করে, দুঃসময়ে করে না। কুরতুবী ও বাগাভী দুজনেই এর জবাবে একই কথা যোগ করেন: তারা যদি সুখে শোকর আর কষ্টে সবর নিয়ে আল্লাহর ইবাদত করত, তাহলে কিনারায় দাঁড়ানো ইবাদতকারী হতো না। অন্য ব্যাখ্যায় এর মানে শর্তসাপেক্ষে: চাওয়া জিনিস পেলে তবেই সে ঈমান আনবে। এ ব্যাখ্যাকে কুরতুবী শাইবা ইবন রাবীআকে নিয়ে একটি বর্ণনার সঙ্গে জোড়েন, যার কথা সামনে আসছে।"
          },
          {
            "en": "Others read the verse as a portrait of the hypocrite. Ibn Zayd, in at-Tabari and Ibn Kathir: if his world goes well he keeps to worship, and if it goes bad he turns; when hardship or trial strikes, he leaves his religion for disbelief. Al-Hasan, in al-Qurtubi and al-Baghawi: he worships with his tongue and not his heart. As-Sa'di describes weak faith that has not entered the heart or mixed with its joy, taken up from fear or habit, in a way that does not hold under trials.",
            "bn": "কেউ কেউ আয়াতটিকে মুনাফিকের ছবি হিসেবে পড়েন। তাবারী ও ইবন কাসীরে ইবন যায়দের কথা: দুনিয়া ঠিকঠাক চললে সে ইবাদতে লেগে থাকে, বিগড়ে গেলে ফিরে যায়। কষ্ট বা ফিতনা এলে দ্বীন ছেড়ে কুফরিতে ফেরে। কুরতুবী ও বাগাভীতে হাসানের কথা: সে মুখে ইবাদত করে, অন্তরে নয়। সা'দী বলেন দুর্বল ঈমানের কথা। সে ঈমান অন্তরে ঢোকেনি, অন্তরের প্রফুল্লতার সঙ্গে মেশেনি। ভয়ে কিংবা অভ্যাসে সে তা নিয়েছে, এমনভাবে যে বিপদে তা টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Newcomers Weighing the Religion",
          "bn": "নবাগতের দাঁড়িপাল্লায় দ্বীন"
        },
        "p": [
          {
            "en": "Al-Bukhari includes in his Sahih (4742), through Sa'id ibn Jubayr, Ibn Abbas's comment on this verse, which Ibn Kathir quotes from him and al-Qurtubi gives through the same chain: \"A man would come to Madinah. If his wife bore a boy and his horses foaled, he would say: this is a good religion. And if his wife did not give birth and his horses did not foal, he would say: this is a bad religion.\" These are a Companion's words describing such men, not a saying of the Prophet ﷺ.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৪৭৪২) সাঈদ ইবন জুবাইরের সূত্রে এ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর মন্তব্য এনেছেন। ইবন কাসীর বুখারী থেকেই তা উদ্ধৃত করেন, আর কুরতুবী আনেন একই সনদে: \"কোনো লোক মদীনায় আসত। তার স্ত্রী ছেলে সন্তান জন্ম দিলে আর তার ঘোড়ার বাচ্চা হলে সে বলত: এ তো ভালো দ্বীন। আর তার স্ত্রীর সন্তান না হলে, ঘোড়ারও বাচ্চা না হলে বলত: এ তো মন্দ দ্বীন।\" এ কথা একজন সাহাবীর, এমন লোকদের বিবরণ। নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "A longer report, carried by at-Tabari and Ibn Kathir through al-Awfi from Ibn Abbas, adds that Madinah was a land of fever. If a newcomer stayed healthy, his mare bore a fine colt and his wife a boy, he was content and said he had met nothing but good in this religion. If the Madinah sickness struck, his wife bore a girl and the sadaqa came late, Shaytan came and said: by Allah, you have met nothing but evil since you took up this religion of yours.",
            "bn": "আরেকটি দীর্ঘ বর্ণনা তাবারী ও ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন। তাতে আছে, মদীনা তখন জ্বরের দেশ। নতুন আসা লোকের শরীর সেখানে সুস্থ থাকলে, ঘোড়ি সুন্দর বাচ্চা দিলে আর স্ত্রী ছেলে সন্তান জন্ম দিলে সে খুশি হতো। বলত, এ দ্বীন ধরার পর থেকে ভালো ছাড়া কিছু পাইনি। আর মদীনার অসুখ তাকে ধরলে, স্ত্রী মেয়ে সন্তান জন্ম দিলে, সদকা আসতে দেরি হলে শয়তান এসে বলত: আল্লাহর কসম, তোমার এ দ্বীন ধরার পর থেকে তুমি খারাপ ছাড়া কিছুই পাওনি।"
          },
          {
            "en": "\"And that is the fitna,\" the report ends, glossing fitna as al-bala', affliction. Notice what the man counted. A healthy body, a foal and a son were his proof for the religion; a fever, a late gift and a daughter were his proof against it. The report records his reckoning, not the Qur'an's, which censures the face that darkens at news of a daughter (16:58 and 16:59). The voice that turned his losses against his faith is named in the report: Shaytan.",
            "bn": "\"আর এটাই সেই ফিতনা\", এ কথা বলে বর্ণনাটি শেষ হয়। ফিতনার অর্থও সেখানে বলা আছে: বালা, অর্থাৎ বিপদ। লক্ষ করুন, লোকটি কী গুনছিল। সুস্থ শরীর, ঘোড়ার বাচ্চা আর ছেলে, এগুলো তার কাছে দ্বীনের পক্ষে প্রমাণ। জ্বর, দেরিতে আসা দান আর মেয়ে, এগুলো বিপক্ষে। বর্ণনাটি তার হিসাব তুলে ধরে, কুরআনের হিসাব নয়। কুরআন তো মেয়ের জন্মের খবরে কালো হয়ে যাওয়া চেহারার নিন্দা করেছে (১৬:৫৮ ও ১৬:৫৯)। আর তার ক্ষতিগুলোকে ঈমানের বিরুদ্ধে যুক্তি বানিয়ে দিল যে কণ্ঠ, বর্ণনাটি নিজেই তার নাম বলে দেয়: শয়তান।"
          }
        ]
      },
      {
        "h": {
          "en": "Desert Tribesmen or Hypocrites",
          "bn": "মরুবাসী, নাকি মুনাফিক"
        },
        "p": [
          {
            "en": "Who were they? At-Tabari's own reading: Bedouins who came to the Messenger of Allah ﷺ as emigrants from their desert; if they found ease of living after the hijra and entering Islam they stayed, and if not they turned back on their heels. He relays from Ibn Jurayj and ad-Dahhak that people of the Arab tribes and the villages around Madinah said: we will come to Muhammad ﷺ, and if we meet good we stay with him; if not, we go back to our families.",
            "bn": "এরা কারা ছিল? তাবারীর নিজের ব্যাখ্যা: এরা ছিল বেদুইন, যারা মরুভূমি ছেড়ে হিজরত করে রাসূলুল্লাহ ﷺ-এর কাছে আসত। হিজরত করে ইসলামে ঢোকার পর জীবনে সচ্ছলতা পেলে থেকে যেত, না পেলে উল্টো পায়ে ফিরে যেত। ইবন জুরাইজ ও যাহহাক থেকে তিনি বর্ণনা করেন, আরব গোত্রগুলোর আর মদীনার আশপাশের গ্রামের কিছু লোক বলত: চলো, মুহাম্মাদ ﷺ-এর কাছে যাই। ভালো কিছু পেলে তাঁর সঙ্গে থেকে যাব, নইলে পরিবারের কাছে ফিরে আসব।"
          },
          {
            "en": "Al-Baghawi says the verse came down about such a group of Bedouins, and Ma'arif al-Qur'an calls them opportunists. Al-Qurtubi opens otherwise: this verse, he says, is a report about the hypocrites. He then lists the views: the commentators say it came down about Bedouins, Ibn Zayd and others say about the hypocrites, and it is also said, about an-Nadr ibn al-Harith. Both readings share a faith that never settled; whether the man ever believed inwardly, the commentators leave divided, and so does this article.",
            "bn": "বাগাভী বলেন, আয়াতটি নাযিল হয়েছে এমনই একদল বেদুইনকে নিয়ে। মাআরিফুল কুরআন তাদের বলে সুবিধাবাদী। কুরতুবী শুরু করেন অন্যভাবে। তাঁর মতে আয়াতটি মুনাফিকদের সম্পর্কে খবর। তারপর তিনি মতগুলো সাজান। তাফসীরকারেরা বলেন, বেদুইনদের নিয়ে নাযিল। ইবন যায়দ ও অন্যরা বলেন, মুনাফিকদের নিয়ে। আরেক মত, নাযর ইবনুল হারিসকে নিয়ে। দুই ব্যাখ্যাতেই ঈমান থিতু হয়নি। লোকটি ভেতরে কখনো ঈমান এনেছিল কি না, সে প্রশ্নে তাফসীরকারেরা ভিন্নমত, আর এ লেখাও কোনো পক্ষ নেয় না।"
          },
          {
            "en": "Other occasion reports are mentioned only. Ibn Kathir relays from Ibn Abi Hatim, through Ibn Abbas, a report about desert Arabs who judged their new religion by the year's rain and births; no grading is given. Al-Qurtubi relays, without chain or grading, a report from Abu Sa'id al-Khudri about a Jewish convert who then suffered loss, and one from Ibn Abbas naming Shayba ibn Rabi'a. Nothing is built on them, and no sound hadith of the Prophet ﷺ is attached to this verse in the sources read.",
            "bn": "নাযিলের প্রেক্ষাপট নিয়ে বাকি বর্ণনাগুলো এখানে শুধু উল্লেখ করা হলো। ইবন কাসীর ইবন আবী হাতিম থেকে ইবন আব্বাস (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন। তাতে আছে কিছু মরুবাসী আরবের কথা, যারা বছরের বৃষ্টি আর জন্মের হিসাব দিয়ে নতুন দ্বীনকে মাপত। এর কোনো মান বলা হয়নি। কুরতুবী সনদ বা মান ছাড়াই আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা আনেন, ইসলাম গ্রহণের পর ক্ষতির মুখে পড়া এক ইহুদিকে নিয়ে। আরেকটি আনেন ইবন আব্বাস (রাঃ) থেকে, যাতে শাইবা ইবন রাবীআর নাম আছে। এগুলোর উপর কিছু দাঁড় করানো হয়নি। পড়া উৎসগুলোতে নবী ﷺ-এর কোনো সহীহ হাদীস এ আয়াতের সঙ্গে যুক্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Resting on the Gift",
          "bn": "দানের উপর ভর দেওয়া"
        },
        "p": [
          {
            "en": "Fa-in asabahu khayrun itma'anna bih: if good reaches him, he is at rest with it. At-Tabari reads khayr as ampleness of living and the like among the means of this world, and itma'anna as settling in Islam and standing firm on it. In his chains, Mujahid glosses the good as ease and well-being, and Qatada as wealth and livestock grown many. Al-Baghawi: health in his body and room in his living.",
            "bn": "ফা ইন আসাবাহু খাইরুনিতমাআন্না বিহ: ভালো কিছু পেলে সে তাতে নিশ্চিন্ত হয়। তাবারী খাইর বলতে বোঝেন জীবনের সচ্ছলতা আর দুনিয়ার এমন সব উপকরণ। আর ইতমাআন্না মানে ইসলামে থিতু হওয়া, তাতে অটল থাকা। তাঁর সনদে মুজাহিদ এই ভালোকে বলেন সচ্ছলতা ও সুস্থতা। কাতাদা বলেন, সম্পদ বেড়েছে, পশুর পাল বেড়েছে। বাগাভীর কথায়: শরীরের সুস্থতা আর জীবিকার প্রশস্ততা।"
          },
          {
            "en": "As-Sa'di finds the sharpest point in a single word. Bihi, with it: if his provision keeps flowing and nothing he dislikes befalls him, he is at rest with that good, not with his faith. The calm is real, but it leans on the gift rather than on the Giver. As-Sa'di then adds a gentler line: perhaps Allah keeps such a man in well-being and does not send him the trials that would turn him from his religion.",
            "bn": "সা'দী সবচেয়ে সূক্ষ্ম কথাটা খুঁজে পান ছোট্ট এক শব্দে: বিহি, তাতে। রিজিক যদি অবিরাম আসতে থাকে, অপছন্দের কিছু না ঘটে, তবে সে নিশ্চিন্ত থাকে ওই ভালোটুকু নিয়ে, নিজের ঈমান নিয়ে নয়। প্রশান্তিটা মিথ্যা নয়, কিন্তু তার ভর দানের উপর, দাতার উপর নয়। সা'দী এরপর একটু কোমল কথা যোগ করেন: হয়তো আল্লাহ এমন লোককে নিরাপদে রাখেন, এমন পরীক্ষা তার সামনে আনেন না, যা তাকে দ্বীন থেকে ফিরিয়ে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to the Face He Wore",
          "bn": "আগের চেহারায় ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "Wa-in asabathu fitnatun inqalaba 'ala wajhih: and if a trial strikes him, he turns over on his face. Fitna here is trial: affliction in Ibn Abbas's gloss, punishment and calamity for Mujahid, narrowness of living for at-Tabari, and for as-Sa'di the arrival of something disliked or the loss of something loved. Mujahid reads the turning as becoming an apostate, a disbeliever. At-Tabari and al-Baghawi name the face he turns to: the face he had worn before, disbelief in Allah.",
            "bn": "ওয়া ইন আসাবাতহু ফিতনাতুনিনকালাবা 'আলা ওয়াজহিহ: আর কোনো পরীক্ষা এলে সে মুখ থুবড়ে উল্টে যায়। ফিতনা এখানে পরীক্ষা। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যায় বিপদ, মুজাহিদের মতে শাস্তি ও মুসিবত, তাবারীর মতে জীবিকার সংকট। আর সা'দীর মতে অপছন্দের কিছু ঘটে যাওয়া, কিংবা প্রিয় কিছু হাতছাড়া হওয়া। মুজাহিদ উল্টে যাওয়ার অর্থ করেন মুরতাদ হয়ে কাফির হয়ে যাওয়া। কোন চেহারায় সে ফেরে, তাবারী ও বাগাভী তা স্পষ্ট বলেন: আগে যে চেহারায় ছিল, আল্লাহর প্রতি কুফরির চেহারায়।"
          },
          {
            "en": "The Muyassar names the step between the trial and the turning: he blamed the ill omen of what befell him on his religion, and so left it, like a man who falls on his face after standing upright. That is the inner move the Madinah reports also describe, a loss read as a verdict on faith. The verse allows no long decline: a trial strikes, and he turns.",
            "bn": "পরীক্ষা আর ফিরে যাওয়ার মাঝখানের ধাপটি মুয়াসসার বলে দেয়। যা ঘটল তার অশুভ দায় সে চাপাল নিজের দ্বীনের উপর, তারপর দ্বীন ছেড়ে দিল। যেন সোজা দাঁড়িয়ে থাকা মানুষ হঠাৎ মুখ থুবড়ে পড়ল। মদীনার বর্ণনাগুলোও ভেতরের এই নড়াচড়ারই ছবি: একটা ক্ষতিকে ঈমানের বিরুদ্ধে রায় বলে পড়া। আয়াতে ধীরে ধীরে ধসে পড়ার কোনো ফাঁক নেই: পরীক্ষা এল, সে উল্টে গেল।"
          },
          {
            "en": "Al-Qurtubi adds a point of recitation. On the reading of the majority, khasira, he has lost, begins a new sentence, and the reciter may stop at wajhih. Mujahid, Humayd ibn Qays, al-A'raj, az-Zuhri and Ibn Abi Ishaq, and by report Ya'qub, read khasir, losing, a description of his state, and then there is no stop at wajhih. At-Tabari reports the variant more narrowly, naming Humayd al-A'raj alone against all the readers of the cities; al-Baghawi gives khasir as Ya'qub's reading.",
            "bn": "কুরতুবী তিলাওয়াতের একটি বিষয় যোগ করেন। অধিকাংশের কিরাআতে খাসিরা, সে হারাল, শব্দটি দিয়ে নতুন বাক্য শুরু, তাই ক্বারী ওয়াজহিহ-তে থামতে পারেন। মুজাহিদ, হুমাইদ ইবন কাইস, আ'রাজ, যুহরী ও ইবন আবী ইসহাক পড়েছেন খাসির, হারাতে হারাতে, আর ইয়াকুব থেকেও এমন বর্ণনা আছে। তখন এটি উল্টে যাওয়ার মুহূর্তে তার অবস্থার বর্ণনা, আর ওয়াজহিহ-তে থামা চলে না। তাবারী ভিন্ন পাঠটি আরও সংকীর্ণভাবে আনেন: শহরগুলোর সব ক্বারীর বিপরীতে কেবল হুমাইদ আল-আ'রাজের নাম। বাগাভী খাসিরকে বলেন ইয়াকুবের কিরাআত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trade With No Profit",
          "bn": "লাভহীন এক কারবার"
        },
        "p": [
          {
            "en": "Khasira d-dunya wa-l-akhira: he has lost this world and the Hereafter. At-Tabari explains the first loss with a trader's image. He was cheated of his world, because worshipping Allah in doubt did not get him what he wanted from it; he traded and made no profit. The second loss is the Hereafter, where he is punished in Allah's kindled fire. Al-Qurtubi: the worldly loss is no share in the spoils and no praise, and the other is no reward there.",
            "bn": "খাসিরাদ-দুনইয়া ওয়াল-আখিরাহ: দুনিয়া আর আখিরাত দুটোই সে হারাল। প্রথম ক্ষতিটা তাবারী বোঝান এক ব্যবসায়ীর উপমায়। দুনিয়াতেই সে ঠকেছে, কারণ সংশয় নিয়ে আল্লাহর ইবাদত করে দুনিয়ার যা চেয়েছিল তা পায়নি। ব্যবসা করল, লাভ হলো না। দ্বিতীয় ক্ষতি আখিরাতের, যেখানে আল্লাহর জ্বালানো আগুনে তার শাস্তি। কুরতুবী দুনিয়ার ক্ষতিকে নির্দিষ্ট করে বলেন: গনিমতে কোনো ভাগ নেই, সুনামও নেই। আর আখিরাতের ক্ষতি মানে সেখানে কোনো সওয়াব নেই।"
          },
          {
            "en": "As-Sa'di and the Muyassar press the same point. He turned from his religion to rescue his worldly lot, as-Sa'di says, making apostasy his capital and his price, and gained only what had been apportioned to him anyway. The Muyassar: his disbelief does not change what was decreed for him in this world. Ibn Kathir calls the end of the verse the great loss and the losing deal, and at-Tabari reads al-mubin, the manifest, as plain to whoever reflects on it.",
            "bn": "সা'দী ও মুয়াসসার একই কথায় আরও জোর দেন। সা'দী বলেন, দুনিয়ার ভাগ বাঁচাতে সে দ্বীন থেকে ফিরে গেল। মুরতাদ হওয়াকেই বানাল নিজের পুঁজি, নিজের বিনিময়। অথচ পেল কেবল ততটুকু, যা তার ভাগ্যে আগে থেকেই লেখা ছিল। মুয়াসসারের কথা: তার কুফরি দুনিয়ায় তার জন্য নির্ধারিত কিছুই বদলায় না। আয়াতের শেষ কথাকে ইবন কাসীর বলেন সবচেয়ে বড় ক্ষতি, লোকসানের সওদা। আর তাবারী আল-মুবীন, স্পষ্ট, শব্দের অর্থ করেন: যে ভেবে দেখে আর চিন্তা করে, তার কাছে তা পরিষ্কার।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming Down Onto the Ground",
          "bn": "কিনারা ছেড়ে সমতলে নামা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a kind of person, and the commentators name people of their own day: newcomers to Madinah, desert tribesmen, hypocrites. It describes what it describes, and it licenses no one to point it at any living person or community. A believer shaken by illness, debt or grief is not thereby the man of this verse, and no one may say so of him. The verse is a mirror: the only edge it asks a reader to inspect is his own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক ধরনের মানুষের বর্ণনা দেয়, আর তাফসীরকারেরা নাম নেন নিজেদের সময়ের লোকদের: মদীনায় নবাগত, মরুর গোত্র, মুনাফিক। আয়াত যা বলে, ততটুকুই বলে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর দিকে এ আয়াত তাক করার অনুমতি কাউকে দেয় না। অসুখ, ঋণ বা শোকে টলে ওঠা কোনো মুমিন এ কারণে এ আয়াতের লোক হয়ে যায় না, আর তার সম্পর্কে এমন কথা বলার অধিকার কারও নেই। আয়াতটি আয়না: পাঠককে সে কেবল নিজের কিনারাটাই পরখ করে দেখতে বলে।"
          },
          {
            "en": "The way off the edge lies in the sentence al-Qurtubi and al-Baghawi both give: worship Allah with gratitude in ease and patience in hardship, and you are no longer on an edge. The verses that follow show where the turning leads. He calls on what can neither harm nor benefit him (22:12), on a patron whose harm is nearer than his benefit (22:13). Then 22:14 turns to those who believe and do good, whom Allah admits to gardens.",
            "bn": "কিনারা থেকে নামার পথ আছে সেই বাক্যেই, যা কুরতুবী ও বাগাভী দুজনেই বলেন: সুখে শোকর আর কষ্টে সবর নিয়ে আল্লাহর ইবাদত করুন, তাহলে আর কিনারায় দাঁড়িয়ে নেই। পরের আয়াতগুলো দেখায়, ফিরে যাওয়া কোথায় নিয়ে যায়। সে ডাকে এমন কিছুকে, যা তার ক্ষতিও করতে পারে না, উপকারও না (২২:১২)। ডাকে এমন কাউকে, যার উপকারের চেয়ে ক্ষতিই কাছে (২২:১৩)। তারপর ২২:১৪ ফেরে ঈমান এনে সৎকাজ করা মানুষদের দিকে, যাদের আল্লাহ জান্নাতে দাখিল করবেন।"
          }
        ]
      }
    ]
  },
  "22:14": {
    "sections": [
      {
        "h": {
          "en": "After the Wretched, the Blessed",
          "bn": "হতভাগাদের পরে সৌভাগ্যবানেরা"
        },
        "p": [
          {
            "en": "Inna Allaha yudkhilu alladhina amanu wa 'amilu al-salihat: indeed, Allah will admit those who believed and did righteous deeds. The verse comes straight after a run of portraits that are hard to look at: the one who disputes about Allah without knowledge (22:8 to 22:10), the one who worships Him on an edge (22:11), and the one who calls on what can neither harm nor help him, a wretched protector and a wretched companion (22:12 and 22:13). Then, with no joining word at all, the scene changes.",
            "bn": "ইন্নাল্লাহা ইউদখিলুল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত: নিশ্চয় আল্লাহ দাখিল করবেন তাদের, যারা ঈমান এনেছে আর নেক আমল করেছে। এর ঠিক আগে পরপর কয়েকটি ছবি এসেছে, যেগুলোর দিকে তাকানো কঠিন। একজন জ্ঞান ছাড়াই আল্লাহকে নিয়ে তর্ক করে (২২:৮ থেকে ২২:১০)। একজন কিনারায় দাঁড়িয়ে তাঁর ইবাদত করে (২২:১১)। আরেকজন এমন কিছুকে ডাকে যা তার ক্ষতিও করতে পারে না, উপকারও না। কত মন্দ সে অভিভাবক, কত মন্দ সে সঙ্গী (২২:১২ ও ২২:১৩)। তারপর কোনো সংযোগ-শব্দ ছাড়াই দৃশ্য বদলে যায়।"
          },
          {
            "en": "Ibn Kathir names the turn in two pairs of words. Having spoken of the people of misguidance, the wretched, Allah now speaks of the righteous, the blessed. He reads the verse's closing words in the same light: since Allah had told of how He sent those astray and guided these, He said, Allah does what He intends. Al-Qurtubi draws the frame a little wider. Once the state of the idolaters, and of the hypocrites and the devils, had been told, the verse tells the state of the believers in the Hereafter as well.",
            "bn": "ইবন কাসীর এই মোড়টাকে দুই জোড়া শব্দে ধরেন। পথভ্রষ্ট হতভাগাদের কথা বলার পর আল্লাহ এবার বলছেন নেককার সৌভাগ্যবানদের কথা। আয়াতের শেষ বাক্যটাও তিনি এই আলোয় পড়েন। আল্লাহ জানিয়েছেন যে ওদের তিনি পথভ্রষ্ট করেছেন আর এদের পথ দেখিয়েছেন, তাই বললেন: আল্লাহ যা চান তা-ই করেন। কুরতুবী ছবিটা একটু বড় করে আঁকেন। মুশরিকদের অবস্থা, আর মুনাফিক ও শয়তানদের অবস্থা বলা শেষ হয়েছে। এবার আয়াত বলছে আখিরাতে মুমিনদের অবস্থা কী হবে।"
          },
          {
            "en": "As-Sa'di sees the passage built in two matching pairs. The one who disputes with falsehood, he says, had been shown to come in two kinds, the imitator and the one who calls others. Now those who carry the name of faith are shown in two kinds as well. One is the person into whose heart faith never entered, as described just before. The other is the believer in reality, who confirmed the faith he holds with righteous deeds. On his reading, 22:14 answers not only open disbelief but a faith that is a name and little more.",
            "bn": "সাদী অনুচ্ছেদটাকে দেখেন দুটো মিলে যাওয়া জোড়া হিসেবে। তিনি বলেন, বাতিল নিয়ে যে তর্ক করে, আগে দেখানো হয়েছে সে দুই রকম: একজন অন্ধ অনুসারী, আরেকজন অন্যদের ডেকে আনে। এবার যারা ঈমানের নাম বহন করে, তাদেরও দেখানো হলো দুই রকমে। একজনের অন্তরে ঈমান ঢোকেইনি, যেমনটা একটু আগে বলা হয়েছে। অন্যজন প্রকৃত মুমিন, নিজের ঈমানকে যে নেক আমল দিয়ে সত্য প্রমাণ করেছে। তাঁর পাঠে ২২:১৪ শুধু খোলাখুলি কুফরের জবাব নয়। নামসর্বস্ব ঈমানেরও জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Deeds Confirm",
          "bn": "যে ঈমানের সাক্ষী আমল"
        },
        "p": [
          {
            "en": "The commentators unfold the two verbs in nearly the same shape. Ibn Kathir: they believed with their hearts and confirmed their faith with their actions, doing righteous deeds of every kind that draws a servant near, and leaving what is wrong. At-Tabari: they affirmed the truth of Allah and His Messenger, acted on what Allah commanded them in this world, and stopped short of what He forbade them in it. Neither lets belief stand alone, and neither lets the deeds float free of belief.",
            "bn": "দুটি ক্রিয়াকে তাফসীরকারেরা প্রায় একই ছাঁচে খোলেন। ইবন কাসীর বলেন: তারা অন্তর দিয়ে ঈমান এনেছে, তারপর কাজ দিয়ে সে ঈমানকে সত্য প্রমাণ করেছে। আল্লাহর নৈকট্য এনে দেয় এমন সব রকমের নেক আমল তারা করেছে, আর মন্দ কাজ ছেড়ে দিয়েছে। তাবারী বলেন: তারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে, দুনিয়াতে আল্লাহর আদেশ মতো চলেছে, আর তিনি যা নিষেধ করেছেন তা থেকে থেমে গেছে। কেউই ঈমানকে একা দাঁড়াতে দেন না, আবার আমলকেও ঈমান থেকে আলাদা হয়ে ভেসে বেড়াতে দেন না।"
          },
          {
            "en": "Both add a half the verse does not spell out. The words are only 'amilu al-salihat, they did righteous deeds, yet at-Tabari's gloss includes stopping at what Allah forbade, and Ibn Kathir's includes leaving what is wrong. In the Arabic edition that last phrase sits in square brackets; the abridged English carries it as avoiding evil actions. On both readings, righteous deeds are not only things added to a life. They also include the things a believer declines to do, the doors he does not open.",
            "bn": "দুজনেই এমন একটা দিক জুড়ে দেন, যা আয়াতে খুলে বলা নেই। আয়াতের শব্দ শুধু আমিলুস সালিহাত, অর্থাৎ তারা নেক আমল করেছে। অথচ তাবারীর ব্যাখ্যায় আছে আল্লাহর নিষেধের সামনে থেমে যাওয়া, আর ইবন কাসীরের ব্যাখ্যায় আছে মন্দ কাজ ছেড়ে দেওয়া। আরবি সংস্করণে শেষ কথাটি বন্ধনীর ভেতরে রাখা, আর সংক্ষিপ্ত ইংরেজি সংস্করণে তা এসেছে মন্দ কাজ এড়িয়ে চলা হিসেবে। দুই পাঠেই নেক আমল মানে শুধু জীবনে কিছু যোগ করা নয়। মুমিন যা করতে অস্বীকার করে, যে দরজা সে খোলে না, সেটাও এর অংশ।"
          },
          {
            "en": "One verb recurs in this small cluster of commentary: saddaqa, to confirm as true. Ibn Kathir says the blessed confirmed their faith with their actions; as-Sa'di says the true believer confirmed the faith he holds with righteous deeds. Faith is treated as a claim, and the deed as its witness. The verse sets the two side by side in one breath, and the commentators order them: the heart first, then the hands. A reader can test the claim on an ordinary week.",
            "bn": "এই অল্প কয়েকটি ব্যাখ্যায় একটি ক্রিয়া বারবার ফিরে আসে: সাদ্দাকা, অর্থাৎ সত্য বলে প্রমাণ করা। ইবন কাসীর বলেন, সৌভাগ্যবানেরা কাজ দিয়ে নিজেদের ঈমান সত্য প্রমাণ করেছে। সাদী বলেন, প্রকৃত মুমিন নেক আমল দিয়ে নিজের ঈমানকে সত্য প্রমাণ করেছে। এখানে ঈমান যেন একটা দাবি, আর আমল তার সাক্ষী। আয়াত দুটিকে একই নিঃশ্বাসে পাশাপাশি রাখে। তাফসীরকারেরা ক্রমটা সাজিয়ে দেন: আগে অন্তর, তারপর হাত। দাবিটা যাচাই করতে কোনো সাধারণ সপ্তাহই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Held Firm",
          "bn": "অবিচল থাকার শর্ত"
        },
        "p": [
          {
            "en": "Al-Muyassar's gloss carries one phrase the others lack. Those admitted, it says, are the ones who believed in Allah and His Messenger, and held firm on that, and did righteous deeds. The firmness, thabatu, sits between the faith and the deeds, as though it were the hinge that keeps the one fastened to the other. Al-Muyassar does not stop to explain the addition, and none of the other commentaries fetched for this verse repeats it, so it is best read as his gloss and no more.",
            "bn": "মুয়াসসারের ব্যাখ্যায় এমন একটি কথা আছে, যা অন্যদের ব্যাখ্যায় নেই। সেখানে বলা হয়েছে, যাদের দাখিল করা হবে তারা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান এনেছে, তার উপর অবিচল থেকেছে, আর নেক আমল করেছে। অবিচলতা, অর্থাৎ সাবাতূ, বসেছে ঈমান আর আমলের মাঝখানে। যেন এটাই সেই কবজা, যা একটাকে অন্যটার সঙ্গে আটকে রাখে। মুয়াসসার কথাটার ব্যাখ্যা দিতে থামেনি। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীরেও কথাটা নেই। তাই একে মুয়াসসারের নিজের ব্যাখ্যা হিসেবেই পড়া ভালো, তার বেশি নয়।"
          },
          {
            "en": "Read beside the verses just before, the word lands with weight. Verse 22:11 has already drawn a worship that holds only while things go well, and that portrait need not be redrawn here. What al-Muyassar's word adds is plain: the faith rewarded in this verse is a faith that stayed. As-Sa'di makes a matching distinction in his own terms, between one who merely takes the name of faith and the believer in reality, and he locates the difference in the deeds that confirm it.",
            "bn": "ঠিক আগের আয়াতগুলোর পাশে রেখে পড়লে কথাটার ওজন বোঝা যায়। ২২:১১ আয়াত আগেই এমন এক ইবাদতের ছবি এঁকেছে, যা শুধু সুসময়েই টিকে থাকে। সে ছবি এখানে আবার আঁকার দরকার নেই। মুয়াসসারের কথাটা যা যোগ করে তা সোজা: এ আয়াতে যে ঈমানের প্রতিদান, সে ঈমান টিকে থেকেছে। সাদীও নিজের ভাষায় একই রকম পার্থক্য টানেন। একদিকে যে শুধু ঈমানের নামটা নিজের গায়ে লাগিয়েছে, অন্যদিকে প্রকৃত মুমিন। আর পার্থক্যটা তিনি খোঁজেন সেই আমলে, যা ঈমানকে সত্য প্রমাণ করে।"
          },
          {
            "en": "None of this asks for a faith that never feels doubt or weariness; the commentaries say nothing of the kind. What they ask for is a faith that keeps its deeds going when the feeling behind them thins. A prayer kept on a dull evening, a charity given in a lean month, a wrong left alone when no one would know: these are what holding firm looks like in an ordinary life, and they are the deeds the verse sets beside belief.",
            "bn": "এর মানে এমন ঈমান নয়, যেখানে কখনো সংশয় বা ক্লান্তি আসে না। তাফসীরগুলো এমন কিছু বলে না। তারা চায় এমন ঈমান, যার পেছনের অনুভূতি ফিকে হয়ে এলেও আমল থেমে যায় না। নিস্তেজ এক সন্ধ্যায়ও নামায আদায় করা, টানাটানির মাসেও দান করা, কেউ জানবে না এমন জায়গায়ও অন্যায় থেকে দূরে থাকা। সাধারণ জীবনে অবিচল থাকার চেহারা এমনই। আর এগুলোই সেই আমল, যা আয়াত ঈমানের পাশে বসিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden That Enfolds",
          "bn": "যে বাগান ঢেকে রাখে"
        },
        "p": [
          {
            "en": "Jannatin tajri min tahtiha al-anhar: gardens beneath which the rivers flow. The noun is plural and indefinite, gardens rather than the Garden. At-Tabari glosses it with the everyday word for an orchard or planted garden, basatin, so that the first picture is one any listener already knew from the world. As-Sa'di goes to the name itself and asks a different question: why is the Garden called janna at all, and what does the word say about the place it names?",
            "bn": "জান্নাতিন তাজরী মিন তাহতিহাল আনহার: এমন সব বাগান, যার নিচ দিয়ে নদী বয়ে চলে। বিশেষ্যটি বহুবচন, আর অনির্দিষ্ট। একটি নির্দিষ্ট জান্নাত নয়, অনেক বাগান। তাবারী এর ব্যাখ্যা দেন ফলের বাগান বোঝাতে আরবিতে প্রচলিত সাধারণ শব্দ দিয়ে: বাসাতীন। ফলে প্রথম ছবিটা এমন, যা যেকোনো শ্রোতা দুনিয়াতেই চেনে। সাদী যান নামটার কাছে, আর ভিন্ন একটা প্রশ্ন তোলেন। জান্নাতকে জান্নাত বলা হয় কেন? শব্দটা যে জায়গার নাম, তার সম্পর্কে শব্দটা নিজে কী বলে?"
          },
          {
            "en": "His answer: it is called janna because it holds dwellings, palaces, trees and growing plants that cover whoever is inside it, so that he is screened by them through their sheer abundance. The name, on his reading, describes a place so full that its dweller is enfolded by it. That is a picture of shelter more than of display. It is not a lawn to be crossed and admired from the edge, but growth that closes round whoever lives within it.",
            "bn": "তাঁর উত্তর: একে জান্নাত বলা হয় কারণ এতে আছে বাসস্থান, প্রাসাদ, গাছপালা আর নানা উদ্ভিদ, যা ভেতরে থাকা মানুষকে ঢেকে রাখে। এত প্রাচুর্য যে সে এগুলোর আড়ালে ঢাকা পড়ে যায়। তাঁর পাঠে নামটা এমন এক জায়গার বর্ণনা, যা এতটাই পরিপূর্ণ যে বাসিন্দাকে চারদিক থেকে জড়িয়ে নেয়। এ ছবি প্রদর্শনের চেয়ে বেশি আশ্রয়ের। এ এমন মাঠ নয় যা পেরিয়ে যাওয়া যায় বা কিনারে দাঁড়িয়ে দেখা যায়। এ এমন সবুজের ঘেরাটোপ, যা ভেতরের মানুষটিকে ঘিরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers, Ranks and a Short Stop",
          "bn": "নদী, মর্যাদা আর সংক্ষিপ্ত বিরতি"
        },
        "p": [
          {
            "en": "The verse says only that the rivers run from beneath it, the pronoun pointing back to the gardens. Each commentator fills the pronoun with what stands in a garden. At-Tabari: the rivers run from beneath its trees. Al-Muyassar: from beneath its palaces and its trees. As-Sa'di's list of what the gardens hold also has palaces in it. The difference is small, a matter of what each one pictures standing above the water, and nothing in their wording sets them against each other.",
            "bn": "আয়াত শুধু বলে, এর নিচ দিয়ে নদী বয়ে চলে। সর্বনামটি বাগানের দিকে ইঙ্গিত করে। বাগানে যা দাঁড়িয়ে থাকে, প্রত্যেক তাফসীরকার সর্বনামটিকে তা দিয়ে ভরে দেন। তাবারী বলেন, নদী বয়ে চলে এর গাছপালার নিচ দিয়ে। মুয়াসসার বলে, এর প্রাসাদ আর গাছপালার নিচ দিয়ে। বাগানে কী কী আছে, সাদীর সে তালিকাতেও প্রাসাদ আছে। পার্থক্যটা সামান্য। পানির উপরে কে কী দাঁড়িয়ে থাকতে দেখছেন, শুধু সেটুকু। তাঁদের কথায় এমন কিছু নেই যা একজনকে অন্যজনের বিপরীতে দাঁড় করায়।"
          },
          {
            "en": "Ibn Kathir adds height. That faith and those deeds, he says, made them heirs to the dwelling of the lofty ranks in the meadows of the gardens; the abridged English renders it as inheriting dwellings in the lofty ranks of the gardens of Paradise. The verse itself names no ranks. The degrees are his reading, and they sit easily with the verse's plural: more than one garden, and, on his account, more than one height within them.",
            "bn": "ইবন কাসীর যোগ করেন উচ্চতা। তিনি বলেন, সেই ঈমান আর সেই আমলই তাদের বানিয়েছে জান্নাতের বাগিচায় সুউচ্চ মর্যাদার আবাসের উত্তরাধিকারী। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: তারা জান্নাতের সুউচ্চ স্তরে বাসস্থানের উত্তরাধিকারী হবে। আয়াত নিজে কোনো স্তরের নাম নেয় না। স্তরের কথাটা ইবন কাসীরের পাঠ। তবে আয়াতের বহুবচনের সঙ্গে তা সহজেই মিলে যায়: বাগান একটি নয়, অনেক। আর তাঁর বর্ণনায় সেগুলোর ভেতরেও উচ্চতা এক রকম নয়।"
          },
          {
            "en": "Then the description stops. Nine verses on, 22:23 opens with the same words, Allah will admit those who believed and did righteous deeds to gardens beneath which the rivers flow, and goes on to what the people of the gardens will wear. Here there is none of that. The verse names the gardens and their rivers in one clause and turns at once to Allah's will. Its weight falls less on what is given than on who gives it.",
            "bn": "তারপর বর্ণনা থেমে যায়। নয়টি আয়াত পরে ২২:২৩ শুরু হয় হুবহু একই কথায়: যারা ঈমান এনেছে আর নেক আমল করেছে, আল্লাহ তাদের দাখিল করবেন এমন বাগানে যার নিচ দিয়ে নদী বয়ে চলে। তারপর সে আয়াত বলে বাগানের বাসিন্দারা কী পরবে। এখানে তার কিছুই নেই। আয়াত এক বাক্যে বাগান আর নদীর কথা বলে, তারপরই চলে যায় আল্লাহর ইচ্ছার কথায়। এর ভার যা দেওয়া হবে তার উপর যতটা, তার চেয়ে বেশি যিনি দেবেন তাঁর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever He Intends, Done",
          "bn": "তিনি যা চান, তা-ই হয়"
        },
        "p": [
          {
            "en": "Inna Allaha yaf'alu ma yurid: indeed, Allah does what He intends. The verse opens with inna Allaha and closes with it, so the promise of the gardens stands framed between two statements about Him. At-Tabari reads the closing words as a word about giving. He gives whatever He wills of His honour to the people of His obedience, and whatever He wills of abasement to the people of His disobedience. Both sit under the one will.",
            "bn": "ইন্নাল্লাহা ইয়াফআলু মা ইউরীদ: নিশ্চয় আল্লাহ যা চান তা-ই করেন। আয়াত শুরু হয় ইন্নাল্লাহা দিয়ে, শেষও হয় তা দিয়েই। ফলে বাগানের প্রতিশ্রুতিটা তাঁকে নিয়ে দুটি ঘোষণার মাঝখানে বাঁধানো। তাবারী শেষ বাক্যটিকে পড়েন দান করার কথা হিসেবে। তাঁর আনুগত্যকারীদের তিনি নিজের সম্মান থেকে যতটা চান দেন। আর তাঁর নাফরমানদের দেন লাঞ্ছনা থেকে যতটা চান। সম্মান আর লাঞ্ছনা, দুটোই একই ইচ্ছার অধীন।"
          },
          {
            "en": "As-Sa'di gives the phrase its full reach. Whatever Allah wills, He does, with none to prevent Him and none to oppose Him, and part of that is bringing the people of the Garden into it. Then he stops explaining and prays: may Allah make us among them, by His grace and generosity. The commentator's own answer to the promise is to ask for it.",
            "bn": "সাদী বাক্যটিকে তার পূর্ণ বিস্তারে পড়েন। আল্লাহ যা চান তা-ই করেন, তাঁকে বাধা দেওয়ার কেউ নেই, তাঁর বিরোধিতা করারও কেউ নেই। আর এরই একটি হলো জান্নাতবাসীদের জান্নাতে পৌঁছে দেওয়া। তারপর তিনি ব্যাখ্যা থামিয়ে দোয়া করেন: আল্লাহ তাঁর অনুগ্রহ ও দয়ায় আমাদের তাদের অন্তর্ভুক্ত করুন। প্রতিশ্রুতির জবাবে তাফসীরকারের নিজের সাড়া হলো সেটা চেয়ে নেওয়া।"
          },
          {
            "en": "The surah keeps returning to this phrase. Two verses on, 22:16 says Allah guides whom He intends, and 22:18 closes with Allah does what He wills. The same words as here close 2:253, after messengers' followers differed and fought; 11:107 calls Allah an effecter of what He intends, in a passage on the two abodes; and 85:16 says it of the Owner of the Throne.",
            "bn": "সূরাটি বারবার এ বাক্যে ফিরে আসে। দুটি আয়াত পরে ২২:১৬ বলে, আল্লাহ যাকে চান পথ দেখান। আর ২২:১৮ শেষ হয়: আল্লাহ যা ইচ্ছা করেন তা-ই করেন। ঠিক এই শব্দগুলো দিয়েই শেষ হয় ২:২৫৩, যেখানে রাসূলদের অনুসারীরা মতভেদ করে লড়াইয়ে জড়িয়েছিল। ১১:১০৭ আল্লাহকে বলে, তিনি যা চান তা অবশ্যই করেন, দুই আবাসের বর্ণনার মাঝে। আর ৮৫:১৬ একই কথা বলে আরশের মালিক সম্পর্কে।"
          }
        ]
      },
      {
        "h": {
          "en": "By Favour and by Justice",
          "bn": "অনুগ্রহে আর ইনসাফে"
        },
        "p": [
          {
            "en": "Al-Muyassar puts the will to work in two words. Allah does what He intends: He rewards the people of His obedience as a favour, tafaddulan, and punishes the people of His disobedience as justice, 'adlan. The reward is not called a debt paid, and the punishment is called nothing but fair. Four verses back, the surah has already said that Allah is not ever unjust to His servants (22:10).",
            "bn": "মুয়াসসার দুটি শব্দে ইচ্ছার কাজটা দেখিয়ে দেয়। আল্লাহ যা চান তা-ই করেন: আনুগত্যকারীদের প্রতিদান দেন অনুগ্রহ হিসেবে, তাফাদ্দুলান। আর নাফরমানদের শাস্তি দেন ইনসাফ হিসেবে, আদলান। প্রতিদানকে এখানে শোধ করা ঋণ বলা হয়নি। আর শাস্তিকে বলা হয়েছে ন্যায্য, এর বেশি কিছু নয়। চারটি আয়াত আগেই সূরাটি বলে দিয়েছে, আল্লাহ তাঁর বান্দাদের প্রতি কখনো যুলুম করেন না (২২:১০)।"
          },
          {
            "en": "Al-Qurtubi says much the same, then takes one step into theology. Allah rewards whom He wills and punishes whom He wills. The believers have the Garden by the ruling of His true promise and by His favour; the disbelievers have the Fire by what has gone before of His justice. Then a closing clause: not that the Lord's act is caused by the acts of His servants.",
            "bn": "কুরতুবীও প্রায় একই কথা বলেন, তারপর আকীদার দিকে এক পা এগোন। আল্লাহ যাকে চান প্রতিদান দেন, যাকে চান শাস্তি দেন। মুমিনরা জান্নাত পাবে তাঁর সত্য প্রতিশ্রুতির বিধানে আর তাঁর অনুগ্রহে। কাফিররা আগুন পাবে তাঁর আগে থেকে স্থির ইনসাফের কারণে। তারপর শেষে একটা বাক্যাংশ: এমন নয় যে রবের কাজের কারণ বান্দাদের কাজ।"
          },
          {
            "en": "Ibn Kathir, earlier, said that faith and deeds made the blessed heirs to their high dwelling. Side by side, the two place the weight differently: one on what the deeds led to, the other on guarding the divine act from being made a mere effect. Neither text argues with the other, and this article leaves the question where they leave it. The verse holds both: it describes those admitted by their faith and deeds, and names Allah as the One who admits.",
            "bn": "আগেই দেখা গেছে, ইবন কাসীর বলেন ঈমান আর আমলই সৌভাগ্যবানদের সুউচ্চ আবাসের উত্তরাধিকারী বানিয়েছে। দুটি কথা পাশাপাশি রাখলে ভার পড়ে দুই জায়গায়। একজনের জোর আমল কোথায় পৌঁছে দিল তার উপর। অন্যজনের জোর আল্লাহর কাজকে নিছক কোনো কিছুর ফল বানানো থেকে রক্ষা করার উপর। কোনো লেখাই অন্যটির সঙ্গে তর্কে নামে না। এ লেখাও প্রশ্নটা সেখানেই রেখে দেয়, যেখানে তাঁরা রেখেছেন। আয়াত নিজে দুটোই ধরে রাখে। যাদের দাখিল করা হবে তাদের পরিচয় দেয় ঈমান আর আমল দিয়ে, আর দাখিলকারী হিসেবে নাম নেয় আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Without a Receipt",
          "bn": "রসিদ ছাড়া আশা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. One more thing needs saying plainly. The verse describes the believers as a group, by two marks, and names no one. It gives no reader the right to declare any living person admitted or shut out, and the portraits before it license nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। আরেকটা কথা সোজাসুজি বলা দরকার। আয়াত মুমিনদের বর্ণনা দেয় একটি দল হিসেবে, দুটি চিহ্ন দিয়ে। কারও নাম নেয় না। জীবিত কোনো মানুষকে জান্নাতে দাখিল বা জান্নাত থেকে বাদ ঘোষণা করার অধিকার এ আয়াত কোনো পাঠককে দেয় না। আর এর আগের ছবিগুলোও জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "What the verse leaves with its reader is a pair of habits. The first is to let deeds keep pace with the claim of faith, since the verse never names one without the other. The second is to hope for the gardens as a gift rather than tally them as wages, since it closes on His will, not on the servant's account. As-Sa'di's closing prayer holds both: may Allah make us among them.",
            "bn": "আয়াতটি পাঠকের হাতে দুটি অভ্যাস তুলে দেয়। প্রথমটি হলো ঈমানের দাবির সঙ্গে আমলকে তাল মিলিয়ে চলতে দেওয়া, কারণ আয়াত একটিকে অন্যটি ছাড়া কখনো উল্লেখ করে না। দ্বিতীয়টি হলো বাগানগুলোকে মজুরি হিসেবে গুনে না রেখে দান হিসেবে আশা করা, কারণ আয়াত শেষ হয় তাঁর ইচ্ছায়, বান্দার হিসাবের খাতায় নয়। সাদীর শেষ দোয়ায় দুটোই ধরা আছে: আল্লাহ আমাদের তাদের অন্তর্ভুক্ত করুন।"
          }
        ]
      }
    ]
  },
  "22:15": {
    "sections": [
      {
        "h": {
          "en": "After the Worship on an Edge",
          "bn": "কিনারায় দাঁড়ানো ইবাদতের পরে"
        },
        "p": [
          {
            "en": "The verse comes at the end of a short run. 22:11 describes a person who worships Allah on an edge: content while good reaches him, turning on his face the moment a trial strikes. 22:12 and 22:13 show him calling on what can neither harm nor benefit him. 22:14 turns to the believers who do good, whom Allah admits to gardens. Then comes a sentence addressed to someone who has decided that Allah's help will never come.",
            "bn": "আয়াতটি ছোট একটি ধারার শেষ মাথায় এসেছে। ২২:১১ এমন মানুষের কথা বলে, যে কিনারায় দাঁড়িয়ে আল্লাহর ইবাদত করে। ভালো কিছু পেলে সে তৃপ্ত, পরীক্ষা এলেই মুখ ঘুরিয়ে উল্টো দিকে চলে যায়। ২২:১২ ও ২২:১৩ দেখায়, সে এমন কিছুকে ডাকে যা তার ক্ষতিও করতে পারে না, উপকারও না। ২২:১৪ ফিরে যায় সৎকর্মশীল ঈমানদারদের দিকে, যাদের আল্লাহ জান্নাতে প্রবেশ করাবেন। তারপর আসে এমন একজনের উদ্দেশে কথা, যে ঠিক করে নিয়েছে আল্লাহর সাহায্য কখনো আসবে না।"
          },
          {
            "en": "Man kana yazunnu an lan yansurahu Allahu fi d-dunya wa-l-akhira: whoever thinks that Allah will not help him in this world and the Hereafter, let him stretch a cord up to the sky, then let him cut, and let him look whether his scheming takes away what enrages him. Nearly every part has more than one reading: whose help, what help, which sky, what is cut. This article keeps those disagreements open. Where the commentators all meet is the end of the verse: rage cannot change what Allah has decided.",
            "bn": "মান কানা ইয়াযুন্নু আন লান ইয়ানসুরাহুল্লাহু ফিদ-দুনইয়া ওয়াল-আখিরাহ: যে ধারণা করে আল্লাহ তাকে দুনিয়া ও আখিরাতে সাহায্য করবেন না, সে আকাশের দিকে একটা রশি টানিয়ে নিক, তারপর কেটে দিক, তারপর দেখুক তার কৌশল তার রাগের কারণ দূর করে কি না। এ বাক্যের প্রায় প্রতিটি অংশের একাধিক পাঠ আছে। কার সাহায্য, কেমন সাহায্য, কোন আকাশ, কী কাটা হবে। এ লেখা সেই মতভেদগুলো খোলা রাখবে। তাফসীরকারেরা সবাই এক জায়গায় মিলেছেন আয়াতের শেষে এসে: আল্লাহর ফয়সালা রাগ দিয়ে বদলানো যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Help Is Doubted",
          "bn": "কার সাহায্য নিয়ে সন্দেহ"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that interpreters differed over the pronoun in yansurahu, him. A first group took it as the Prophet ﷺ. Qatada, as at-Tabari reports him, reads: whoever thinks Allah will not help His Prophet, nor His religion, nor His Book. Ibn Kathir opens with Ibn Abbas: whoever thinks Allah will not help Muhammad ﷺ in this world and the next. Al-Baghawi glosses the pronoun as His Prophet Muhammad, and as-Sa'di adds the man's belief that His religion will fade away.",
            "bn": "তাবারী শুরুতেই বলেন, ইয়ানসুরাহু শব্দের 'হু' (তাকে) সর্বনামটি কার দিকে ফেরে, তা নিয়ে তাফসীরবিদদের মতভেদ আছে। একদল বুঝেছেন নবী ﷺ-কে। তাবারীর বর্ণনায় কাতাদার ব্যাখ্যা: যে মনে করে আল্লাহ তাঁর নবীকে সাহায্য করবেন না, তাঁর দ্বীনকেও না, তাঁর কিতাবকেও না। ইবন কাসীর শুরু করেন ইবন আব্বাস (রাঃ)-এর কথা দিয়ে: যে মনে করে আল্লাহ দুনিয়া ও আখিরাতে মুহাম্মাদ ﷺ-কে সাহায্য করবেন না। বাগাভী সর্বনামের ব্যাখ্যা দেন তাঁর নবী মুহাম্মাদ ﷺ। সা'দী এর সঙ্গে যোগ করেন লোকটির এই ধারণাও যে তাঁর দ্বীন একসময় মিলিয়ে যাবে।"
          },
          {
            "en": "Yet the Prophet ﷺ is not named anywhere in the passage. Al-Qurtubi relays Ibn Abbas on this: the pronoun returns to Muhammad ﷺ even though he has not been mentioned, because the whole passage points to him. Faith is faith in Allah and in Muhammad, and turning back from the religion, as the man on the edge does, is turning back from the religion Muhammad brought. The Muyassar says what the help is: his religion prevailing here, and there his rank raised and his deniers punished.",
            "bn": "অথচ পুরো অংশে কোথাও নবী ﷺ-এর নাম নেই। কুরতুবী ঠিক এ প্রশ্নেই ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন। নাম না এলেও সর্বনামটি মুহাম্মাদ ﷺ-এর দিকেই ফেরে, কারণ গোটা আলোচনাই তাঁর দিকে ইশারা করছে। ঈমান মানে আল্লাহর প্রতি ও মুহাম্মাদ ﷺ-এর প্রতি ঈমান। কিনারায় দাঁড়ানো লোকটি যে দ্বীন থেকে ফিরে যায়, সেটা মুহাম্মাদ ﷺ-এর আনা দ্বীন। সাহায্যটা কী, মুয়াসসার তা বলে দেয়। দুনিয়াতে তাঁর দ্বীনের বিজয়, আর আখিরাতে তাঁর মর্যাদা বৃদ্ধি ও তাঁকে অস্বীকারকারীদের শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Help Means Provision",
          "bn": "সাহায্য যখন রিজিক"
        },
        "p": [
          {
            "en": "The other side reads the pronoun as the person himself, and nasr, help, as provision. At-Tabari gives Mujahid through more than a single chain: an lan yansurahu Allah means that Allah will not provide for him. Al-Qurtubi relays the same from Mujahid, and adds a second report from Ibn Abbas that the pronoun returns to the man himself: whoever thinks Allah will not provide for him. Al-Baghawi, giving Mujahid's reading, says it came down about someone who thought ill of Allah and feared He would not provide for him.",
            "bn": "অন্য পক্ষ সর্বনামটিকে ফেরান লোকটির নিজের দিকে, আর নাসর (সাহায্য) শব্দকে বোঝেন রিজিক অর্থে। তাবারী মুজাহিদের এ ব্যাখ্যা আনেন একাধিক সনদে: আন লান ইয়ানসুরাহুল্লাহ মানে আল্লাহ তাকে রিজিক দেবেন না। কুরতুবী মুজাহিদ থেকে একই কথা আনেন। সঙ্গে ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা যোগ করেন, যাতে সর্বনাম ফেরে লোকটির নিজের দিকে: যে মনে করে আল্লাহ তাকে রিজিক দেবেন না। বাগাভী মুজাহিদের পাঠ উল্লেখ করে বলেন, আয়াতটি তার সম্পর্কে, যে আল্লাহর প্রতি খারাপ ধারণা পোষণ করেছিল আর ভয় পাচ্ছিল তিনি তাকে রিজিক দেবেন না।"
          },
          {
            "en": "The reading rests on Arabic usage. At-Tabari, al-Qurtubi and al-Baghawi all cite the saying man yansuruni nasarahu Allah, whoever gives to me, may Allah give to him, and al-Qurtubi and al-Baghawi both note that the Arabs call a land well rained upon ard mansura, which al-Baghawi credits to Abu 'Ubayda. At-Tabari also records a middle position: the pronoun is the Prophet ﷺ, but help means provision, with reports from Ibn Abbas through a man of Banu Tamim. Ibn Abbas, then, stands on more than one side in these texts.",
            "bn": "এ পাঠের ভিত্তি আরবি ভাষার ব্যবহার। তাবারী, কুরতুবী ও বাগাভী তিনজনই আরবদের এ কথাটি আনেন: মান ইয়ানসুরুনী নাসারাহুল্লাহ, অর্থাৎ যে আমাকে দেয়, আল্লাহ তাকে দিন। কুরতুবী ও বাগাভী দুজনেই জানান, ভালো বৃষ্টি পাওয়া জমিকে আরবরা বলে আরদ মানসূরা। বাগাভী কথাটি আবু উবাইদার নামে আনেন। তাবারী একটি মাঝামাঝি মতও লিখে রাখেন: সর্বনাম নবী ﷺ-এর দিকে ফেরে, কিন্তু সাহায্য মানে রিজিক। এর পক্ষে আছে বনু তামীমের এক লোকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা। এসব গ্রন্থে তাই ইবন আব্বাস (রাঃ)-কে একাধিক পক্ষে পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cord to Which Sky",
          "bn": "রশি কোন আকাশ পর্যন্ত"
        },
        "p": [
          {
            "en": "Sabab is glossed as a rope by at-Tabari, Ibn Kathir, al-Baghawi and as-Sa'di; al-Qurtubi gives the root sense, whatever one reaches a thing by. The sky divides them. For most, al-sama' here is the ceiling of the man's own house. Ibn Kathir reports Ibn Abbas, the sky of his house, and says Mujahid, Ikrima, Ata', Qatada and others said the same. At-Tabari carries it through Ibn Abbas, Ikrima and ad-Dahhak, and Mujahid puts it as the sky of whatever is above you. Al-Baghawi calls it the view of most commentators.",
            "bn": "সাবাব শব্দের অর্থ তাবারী, ইবন কাসীর, বাগাভী ও সা'দী করেন রশি। কুরতুবী দেন শব্দের মূল অর্থ: যা দিয়ে কোনো কিছুর কাছে পৌঁছানো যায়। মতভেদ আকাশ নিয়ে। বেশিরভাগের মতে এখানে আস-সামা মানে লোকটির নিজের ঘরের ছাদ। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: তার ঘরের আকাশ। তিনি বলেন, মুজাহিদ, ইকরিমা, আতা, কাতাদা ও আরও অনেকে একই কথা বলেছেন। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ), ইকরিমা ও দাহহাকের সূত্রে। মুজাহিদের ভাষায়, তোমার মাথার উপরে যা আছে তারই আকাশ। বাগাভী একে বেশিরভাগ তাফসীরকারের মত বলেন।"
          },
          {
            "en": "Ibn Zayd takes the sky as the sky itself. At-Tabari reports him: whoever thinks Allah will not help His Prophet ﷺ and labours to cut this matter off from him, let him cut it at its root, where it comes from, for its root is in the sky. Let him stretch a means up to the sky and cut off from the Prophet ﷺ the revelation that reaches him from Allah. Ibn Kathir reports the same view: help comes to Muhammad from the sky, so let him reach it and cut it off, if he is able.",
            "bn": "ইবন যায়দ আকাশ বলতে আসল আকাশই বোঝেন। তাবারী তাঁর কথা এভাবে আনেন: যে মনে করে আল্লাহ তাঁর নবী ﷺ-কে সাহায্য করবেন না, আর এ কাজটা নবীর কাছ থেকে ছিন্ন করতে খেটে মরে, সে বরং গোড়া থেকেই কাটুক, যেখান থেকে তা আসে। আর তার গোড়া তো আকাশে। কাজেই সে আকাশ পর্যন্ত একটা উপায় টানিয়ে নিক, তারপর নবী ﷺ-এর কাছে আল্লাহর পক্ষ থেকে আসা ওহী কেটে দিক। ইবন কাসীরও এ মত উল্লেখ করেন: মুহাম্মাদ ﷺ-এর কাছে সাহায্য আসে আকাশ থেকে, কাজেই পারলে সে সেখানে পৌঁছে তা কেটে দিক।"
          },
          {
            "en": "Al-Qurtubi opens his comment with an-Nahhas, who counts this among the best things said: whoever thinks Allah will not help Muhammad ﷺ, let him look for a device to climb to the sky and cut the help off, if he can manage it. As-Sa'di paints it as advice in mockery: take a rope of palm fibre or the like, hang it from the sky, climb until you reach the gates through which help descends, then shut them. Ma'arif al-Qur'an calls the sky reading the most appropriate, and says al-Qurtubi thinks so too, though in his text the verdict is an-Nahhas's.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন নাহহাসের কথা দিয়ে। নাহহাসের মতে এ আয়াতের সবচেয়ে ভালো ব্যাখ্যাগুলোর একটি এই: যে মনে করে আল্লাহ মুহাম্মাদ ﷺ-কে সাহায্য করবেন না, সে আকাশে ওঠার কোনো কৌশল খুঁজুক, তারপর পারলে সাহায্যটা কেটে দিক। সা'দী ছবিটা আঁকেন বিদ্রূপভরা পরামর্শের ঢঙে। খেজুর গাছের আঁশ বা অন্য কিছুর একটা রশি নাও, আকাশে ঝুলিয়ে দাও, বেয়ে ওঠো সেই দরজাগুলো পর্যন্ত যেখান দিয়ে সাহায্য নামে, তারপর সেগুলো বন্ধ করে দাও। মাআরিফুল কুরআন আকাশের পাঠটিকেই সবচেয়ে উপযুক্ত বলে, আর জানায় কুরতুবীও একে সেরা মনে করেন। কুরতুবীর লেখায় অবশ্য রায়টি নাহহাসের।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verdicts Weighed",
          "bn": "দুই রায়ের পাল্লা"
        },
        "p": [
          {
            "en": "Ibn Kathir weighs the two skies and sides with the ceiling: the view of Ibn Abbas and his companions is more fitting, plainer in meaning and more eloquent in mockery. His paraphrase, aimed at whoever is enraged by Allah's help for Muhammad, His Book and His religion, ends on its ground: Allah will help him without fail. He cites 40:51: We will surely help Our messengers and those who believe in the life of this world and on the Day the witnesses stand.",
            "bn": "ইবন কাসীর দুই আকাশের পাঠ মেপে দেখে ছাদের পক্ষ নেন। তাঁর ভাষায়, ইবন আব্বাস (রাঃ) ও তাঁর সঙ্গীদের মতটিই বেশি যথার্থ, অর্থে বেশি স্পষ্ট, আর বিদ্রূপে বেশি তীক্ষ্ণ। তাঁর ব্যাখ্যার লক্ষ্য সেই লোক, মুহাম্মাদ ﷺ, তাঁর কিতাব ও তাঁর দ্বীনের প্রতি আল্লাহর সাহায্য দেখে যে রেগে জ্বলে। ব্যাখ্যা শেষ হয় তার ভিত্তিতে: আল্লাহ তাঁকে সাহায্য করবেনই। প্রমাণ হিসেবে তিনি আনেন ৪০:৫১: আমি অবশ্যই আমার রাসূলদের ও ঈমানদারদের সাহায্য করব দুনিয়ার জীবনে এবং যেদিন সাক্ষীরা দাঁড়াবে সেদিনও।"
          },
          {
            "en": "At-Tabari's own verdict takes the pronoun as the Prophet ﷺ and his religion, and his reason is the passage. Allah has just described those who worship Him on an edge, steady in good times and turning back under hardship. This verse follows as a rebuke for that turning back, impatient as they were for an easier living. So he reads: whoever reckons that Allah will not provide for Muhammad and his community, here or in the Hereafter, and grows impatient for it, let him see whether his rage removes what enrages him.",
            "bn": "তাবারীর নিজের রায়ে সর্বনামটি নবী ﷺ ও তাঁর দ্বীনের দিকে ফেরে। তাঁর যুক্তি আয়াতের অবস্থান। আল্লাহ এইমাত্র এমন লোকদের কথা বলেছেন, যারা কিনারায় দাঁড়িয়ে তাঁর ইবাদত করে। ভালো কিছু পেলে দ্বীনে থিতু থাকে, কষ্ট এলে ফিরে যায়। এ আয়াত আসে তাদের সেই ফিরে যাওয়ার জন্য তিরস্কার হয়ে, কারণ সচ্ছল জীবনের জন্য তারা অধৈর্য হয়ে পড়েছিল। তাই তাবারীর পাঠ: যে ধরে নেয় আল্লাহ মুহাম্মাদ ﷺ ও তাঁর উম্মতকে দুনিয়াতে বা আখিরাতে রিজিক দেবেন না, আর এ নিয়ে অধৈর্য হয়ে ওঠে, সে দেখুক তার রাগ তার রাগের কারণ দূর করে কি না।"
          },
          {
            "en": "It will not, at-Tabari says, until Allah brings relief from Himself; and in the same way the man's impatience will not move Allah's help for Muhammad ﷺ before its appointed time. He adds, under the words it has been mentioned, that the verse came down about Asad and Ghatafan, who held back from Islam saying they feared Muhammad would not be helped and their alliance with the Jews would then be cut. Al-Baghawi relays it as it is narrated. Neither gives a chain, so it stays a report and not a settled occasion of revelation.",
            "bn": "তাবারী বলেন, দূর করবে না, যতক্ষণ না আল্লাহ নিজের পক্ষ থেকে স্বস্তি আনেন। ঠিক তেমনি, লোকটির অধৈর্য মুহাম্মাদ ﷺ-এর জন্য আল্লাহর সাহায্যকে তার নির্ধারিত সময়ের আগে টেনে আনবে না। তিনি 'উল্লেখ করা হয়েছে' কথাটি দিয়ে আরও জানান, আয়াতটি নাযিল হয়েছিল আসাদ ও গাতাফান গোত্র সম্পর্কে। তারা ইসলাম গ্রহণে গড়িমসি করছিল, আর বলছিল, ভয় হয় মুহাম্মাদ সাহায্য পাবেন না, তখন ইহুদিদের সঙ্গে আমাদের মৈত্রী ছিন্ন হয়ে যাবে। বাগাভী এটা আনেন 'বর্ণিত আছে' বলে। দুজনের কেউই কোনো সনদ দেননি। তাই এটা একটা বর্ণনা হিসেবেই থাকে, নাযিলের প্রতিষ্ঠিত প্রেক্ষাপট হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Orders That Are Not Orders",
          "bn": "আদেশের রূপে আদেশ নয়"
        },
        "p": [
          {
            "en": "The verbs here have the shape of commands, but their force is the opposite. Al-Baghawi says so outright: this is not by way of a binding command that he should do it. It is rather like saying to an envious man, if you are not pleased with this, choke and die of rage. Ibn Kathir calls it mockery, and as-Sa'di says the closing question carries the force of a denial: nothing the man does will cure his rage.",
            "bn": "এ আয়াতের ক্রিয়াগুলো দেখতে আদেশের মতো, কিন্তু এদের আসল জোর ঠিক উল্টো দিকে। বাগাভী তা খোলাখুলি বলেন। এটা এমন কোনো বাধ্যতামূলক আদেশ নয় যে লোকটিকে কাজটা করতেই হবে। বরং এটা হিংসুক লোককে বলা সেই কথার মতো: এতে খুশি না হলে রাগে দম আটকে মরো। ইবন কাসীর একে বলেন বিদ্রূপ। সা'দী বলেন, শেষের প্রশ্নটি আসলে না-বোধক। লোকটি যা-ই করুক, তার রাগ তাতে জুড়াবে না।"
          },
          {
            "en": "This needs saying plainly, and gently. The verse is not permission to harm oneself. It speaks to a man furious that Allah helps His Messenger, and shows him that his fury has nowhere to go. Elsewhere the Qur'an forbids it in so many words: do not kill yourselves; indeed, Allah is ever Merciful to you (4:29). If you came here in a dark hour, hear what it says: rage and despair cannot reach what Allah has decided, and they were never meant to be obeyed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, আর নরম করে। এ আয়াত নিজের ক্ষতি করার কোনো অনুমতি নয়। আয়াতটি কথা বলছে এমন লোকের সঙ্গে, যে আল্লাহ তাঁর রাসূলকে সাহায্য করেন বলে রাগে ফুঁসছে। তাকে দেখিয়ে দিচ্ছে, তার রাগের যাওয়ার কোনো জায়গা নেই। অন্য জায়গায় কুরআন স্পষ্ট ভাষায় নিষেধ করেছে: তোমরা নিজেদের হত্যা করো না, নিশ্চয়ই আল্লাহ তোমাদের প্রতি পরম দয়ালু (৪:২৯)। অন্ধকার কোনো মুহূর্তে এখানে এসে থাকলে আয়াতের আসল কথাটা শুনুন। রাগ আর হতাশা আল্লাহর ফয়সালা পর্যন্ত পৌঁছাতে পারে না, আর তাদের হুকুম মেনে চলার জিনিসও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Relief Seems Late",
          "bn": "স্বস্তি আসতে দেরি হলে"
        },
        "p": [
          {
            "en": "The provision reading touches a state many people know. Mujahid's man is plotting against nobody; he has simply concluded that Allah will not provide for him. At-Tabari's reading is about impatience for an easier life. Both describe a heart that has settled the outcome before Allah has. At-Tabari's answer is quiet: the rage will not lift the distress until Allah brings relief from Himself. The verse does not promise less pain. It asks the sufferer not to let the pain pronounce the verdict, and 39:53 says it outright: do not despair of the mercy of Allah.",
            "bn": "রিজিকের পাঠটি এমন এক অবস্থার কথা বলে, যা অনেকেরই চেনা। মুজাহিদের লোকটি কারও বিরুদ্ধে ষড়যন্ত্র করছে না। সে শুধু ধরে নিয়েছে, আল্লাহ তাকে রিজিক দেবেন না। তাবারীর নিজের পাঠ সচ্ছল জীবনের জন্য অধৈর্যের কথা বলে। দুটোতেই এমন এক অন্তরের ছবি, যে আল্লাহর আগেই ফলাফল ঠিক করে বসে আছে। তাবারীর জবাব শান্ত: রাগে কষ্ট সরে না, যতক্ষণ না আল্লাহ নিজের পক্ষ থেকে স্বস্তি আনেন। আয়াতটি কষ্ট কমানোর প্রতিশ্রুতি দেয় না। সে চায়, কষ্ট যেন রায় দেওয়ার মালিক না হয়ে বসে। ৩৯:৫৩ তো স্পষ্টই বলে: আল্লাহর রহমত থেকে নিরাশ হয়ো না।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. A general narration, not tied to this verse, speaks to the same state. Anas bin Malik reports that the Prophet ﷺ said: None of you should wish for death because of a calamity befalling him; but if he has to wish for death, he should say: O Allah! Keep me alive as long as life is better for me, and let me die if death is better for me. It is in al-Bukhari, 5671. Even the wish becomes a prayer that hands the matter back to Allah.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে সম্পর্কিত নয়, ঠিক এই অবস্থার কথা বলে। আনাস ইবন মালিক (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: তোমাদের কেউ যেন তার উপর আসা কোনো বিপদের কারণে মৃত্যু কামনা না করে। আর যদি একান্তই কামনা করতে হয়, তবে যেন বলে: হে আল্লাহ, আমাকে বাঁচিয়ে রাখুন যতদিন বেঁচে থাকা আমার জন্য কল্যাণকর, আর আমাকে মৃত্যু দিন যখন মৃত্যু আমার জন্য কল্যাণকর। হাদীসটি বুখারীতে আছে, ৫৬৭১ নম্বরে। কামনাটাও হয়ে যায় এমন দোয়া, যা পুরো বিষয়টা আল্লাহর হাতে ফিরিয়ে দেয়।"
          },
          {
            "en": "If thoughts of ending your life come, they are a weight to share, not a verdict to follow. Tell someone today: a family member, a friend, an imam, a doctor, or a local crisis line. Asking for that help is not a failure of faith. The man in this verse raged at Allah's help; whoever turns to Allah for help in a struggle is his opposite, and that help is not closed to you.",
            "bn": "নিজের জীবন শেষ করার চিন্তা যদি মনে আসে, তবে সেটা ভাগ করে নেওয়ার মতো বোঝা, মেনে নেওয়ার মতো রায় নয়। আজই কাউকে বলুন: পরিবারের কাউকে, বন্ধুকে, ইমামকে, ডাক্তারকে, কিংবা আপনার এলাকার কোনো সংকটকালীন হেল্পলাইনে। এভাবে সাহায্য চাওয়া ঈমানের দুর্বলতা নয়। এ আয়াতের লোকটি আল্লাহর সাহায্য দেখে রেগে জ্বলেছিল। আর যে কষ্টের মধ্যে আল্লাহর কাছে সাহায্য চায়, সে ঠিক তার উল্টো। সেই সাহায্যের দরজা আপনার জন্য বন্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Scheming That Heals Nothing",
          "bn": "যে কৌশলে জ্বালা জুড়ায় না"
        },
        "p": [
          {
            "en": "Kayduhu, his scheming, is glossed by al-Baghawi as his doing and his device. As-Sa'di includes all his plotting against the Messenger. Ma yaghiz is read two ways, as that which enrages him, with the pronoun dropped for lightness, or as a verbal noun, his rage itself; at-Tabari and al-Qurtubi record both, and al-Baghawi takes the second. In Ibn Kathir, as-Suddi names what enrages him: the affair of Muhammad ﷺ.",
            "bn": "কাইদুহু মানে তার কৌশল। বাগাভী এর অর্থ করেন তার কাজ আর তার ফন্দি। সা'দীর মতে রাসূলের বিরুদ্ধে লোকটির সব ষড়যন্ত্রই এর ভেতরে। মা ইয়াগীয দুইভাবে পড়া হয়। এক, যা তাকে রাগায়, যেখানে হালকা করার জন্য সর্বনামটি বাদ পড়েছে। দুই, ক্রিয়াবাচক বিশেষ্য হিসেবে, অর্থাৎ তার রাগ নিজেই। তাবারী ও কুরতুবী দুটোই উল্লেখ করেন, আর বাগাভী নেন দ্বিতীয়টি। ইবন কাসীরের গ্রন্থে সুদ্দী রাগের কারণটির নাম দেন: মুহাম্মাদ ﷺ-এর বিষয়।"
          },
          {
            "en": "The verse describes a kind of man: someone who resents that Allah helps His Messenger and schemes to stop it. It describes what the text describes and licenses nothing against any living person or community; it gives no reader the right to point at a neighbour and call him the man with the rope. As-Sa'di reads in it a promise and good news of Allah's help for His religion, His Messenger and His believing servants, and a sentence of despair for those who would put out Allah's light with their mouths.",
            "bn": "আয়াতটি এক ধরনের মানুষের ছবি আঁকে: যে আল্লাহ তাঁর রাসূলকে সাহায্য করেন বলে জ্বলে, আর তা থামাতে ফন্দি আঁটে। আয়াতে যা বর্ণিত হয়েছে, আয়াত শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে দড়িওয়ালা লোক বলার অধিকারও এ আয়াত কোনো পাঠককে দেয় না। সা'দী এতে পান আল্লাহর দ্বীন, তাঁর রাসূল ও তাঁর মুমিন বান্দাদের জন্য সাহায্যের প্রতিশ্রুতি ও সুসংবাদ। আর যারা মুখের ফুঁতে আল্লাহর নূর নিভিয়ে দিতে চায়, তাদের জন্য নিরাশার ঘোষণা।"
          },
          {
            "en": "So the verse ends with a question the man must answer by looking: did it work? Rage aimed at Allah's decree, whether at the help He gives His Messenger or at the share He has written for oneself, cuts nothing above. What it wears down is whoever holds it. The believer's way is not to feel nothing. It is to wait for Allah's appointed time, to ask Him while waiting, and to keep worshipping Him in the middle of the trial rather than from its edge.",
            "bn": "আয়াতটি তাই শেষ হয় এমন এক প্রশ্নে, যার উত্তর লোকটিকে নিজের চোখে দেখে নিতে হবে: কাজ হলো কি? আল্লাহর ফয়সালার বিরুদ্ধে রাগ, তা তাঁর রাসূলকে দেওয়া সাহায্যের বিরুদ্ধেই হোক কিংবা নিজের ভাগ্যে তিনি যা লিখেছেন তার বিরুদ্ধে, উপরের কিছুই কাটতে পারে না। ক্ষয় করে শুধু রাগ যে পুষে রাখে তাকেই। মুমিনের পথ কিছুই অনুভব না করা নয়। তার পথ হলো আল্লাহর নির্ধারিত সময়ের অপেক্ষা, অপেক্ষার মধ্যেও তাঁর কাছে চাওয়া, আর পরীক্ষার কিনারায় দাঁড়িয়ে নয়, তার মাঝখানে থেকেই তাঁর ইবাদত চালিয়ে যাওয়া।"
          }
        ]
      }
    ]
  },
  "22:18": {
    "sections": [
      {
        "h": {
          "en": "A Look with the Heart",
          "bn": "অন্তরের চোখে দেখা"
        },
        "p": [
          {
            "en": "Alam tara — do you not see? Al-Qurtubi says this is the sight of the heart: have you not seen with your heart and mind. Al-Baghawi reads it as alam ta'lam, do you not know, and adds that it can mean read this with your heart. The Muyassar hears it addressed first to the Messenger himself. So the command is not to catch a scene with the eye but to take in, and hold, a truth the eye could never assemble at once.",
            "bn": "আলাম তারা: তুমি কি দেখ না? কুরতুবী বলেন, এ হলো অন্তরের দেখা, অর্থাৎ তুমি কি অন্তর আর বুদ্ধি দিয়ে দেখনি? বাগাভী একে পড়েন আলাম তা'লাম, অর্থাৎ তুমি কি জান না, আর বলেন, এর মানে অন্তর দিয়ে এটা পড়ে নেওয়াও হতে পারে। মুয়াসসারের মতে ডাকটা প্রথমে খোদ রাসূল ﷺ-কে করা হয়েছে। তাই হুকুমটা চোখ দিয়ে কোনো দৃশ্য দেখে নেওয়ার নয়। হুকুমটা এমন এক সত্যকে মনে নেওয়ার, মনে ধরে রাখার, যা চোখ কখনো একসঙ্গে জুড়ে দেখতে পারে না।"
          },
          {
            "en": "What follows is not one more sign to reason from. It is the whole of things named in a single breath, and the claim laid on them is one act: they prostrate. Before a word is said about people, the verse has gathered the heavens, the earth, and the great bodies of the sky into one posture before one Lord. The heart is asked to see itself inside that crowd, and to notice that almost all of it is already down.",
            "bn": "এরপর যা আসে, তা যুক্তি সাজানোর জন্য আরেকটা নিদর্শন নয়। এক নিঃশ্বাসে গোটা সৃষ্টির নাম নেওয়া হয়েছে, আর সবার সম্পর্কে কথা একটাই: তারা সেজদা করে। মানুষের প্রসঙ্গ তোলার আগেই আয়াতটি আকাশ, জমিন আর আকাশের বিশাল বস্তুগুলোকে এক রবের সামনে এক ভঙ্গিতে জড়ো করে ফেলেছে। অন্তরকে বলা হচ্ছে ওই ভিড়ের ভেতর নিজেকে দেখতে, আর খেয়াল করতে যে ভিড়ের প্রায় সবাই আগে থেকেই মাথা নুইয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole World Listed",
          "bn": "গোটা দুনিয়ার তালিকা"
        },
        "p": [
          {
            "en": "To Allah prostrates whoever is in the heavens and whoever is on the earth. Ibn Kathir reads the first as the angels through the reaches of the heavens, and the second as every living thing in every direction — people, jinn, beasts and birds. He sets beside it the wider word of the Qur'an, that there is not a thing but glorifies His praise (17:44). The count is not a sample. It is meant to leave nothing standing outside the sentence.",
            "bn": "আল্লাহকে সেজদা করে যারা আকাশে আছে আর যারা জমিনে আছে। ইবন কাসীর প্রথমটি দিয়ে বোঝেন আকাশের নানা প্রান্তের ফেরেশতাদের, আর দ্বিতীয়টি দিয়ে সব দিকের সব জীবকে: মানুষ, জিন, জীবজন্তু আর পাখি। এর পাশে তিনি রাখেন কুরআনের আরও ব্যাপক কথা: এমন কোনো কিছুই নেই যা তাঁর প্রশংসায় তাসবীহ পড়ে না (১৭:৪৪)। এ তালিকা কয়েকটা নমুনা নয়। উদ্দেশ্যই হলো, এই বাক্যের বাইরে যেন কিছুই বাকি না থাকে।"
          },
          {
            "en": "Then three are named that need not have been: the sun, the moon, the stars. Ibn Kathir explains they are singled out because they had been worshipped instead of Allah, so the verse makes plain that they too prostrate to their Creator, ruled and pressed into service. He recalls the command elsewhere: do not prostrate to the sun or the moon, but to Allah who created them (41:37). The idols of the sky are put back in the ranks of the servants.",
            "bn": "এরপর আসে এমন তিনটির নাম, যাদের আলাদা করে না বললেও চলত: সূর্য, চন্দ্র আর তারা। ইবন কাসীর বলেন, এদের আলাদা করে বলা হয়েছে, কারণ আল্লাহকে বাদ দিয়ে এদের পূজা করা হতো। তাই আয়াত স্পষ্ট করে দেয়, এরাও নিজেদের স্রষ্টাকেই সেজদা করে; এরা তাঁরই নিয়ন্ত্রণে, তাঁরই কাজে নিয়োজিত। তিনি অন্য জায়গার হুকুম মনে করিয়ে দেন: সূর্য বা চন্দ্রকে সেজদা কোরো না, বরং সেজদা করো সেই আল্লাহকে যিনি এদের সৃষ্টি করেছেন (৪১:৩৭)। আকাশের এই উপাস্যগুলোকে আয়াত আবার বান্দাদের কাতারে ফিরিয়ে দাঁড় করায়।"
          },
          {
            "en": "After the sky come the mountains, the trees, and the moving creatures. Ibn Kathir glosses ad-dawabb as the animals, all of them. The Muyassar takes the whole line in a single breath and reads the posture into it: all of this bows to Allah humbly and compliant, brought low and made to yield. Nothing on the list is asked for its consent, and nothing is treated as too small or too solid to be counted among those who prostrate. The sentence keeps its promise to leave nothing out.",
            "bn": "আকাশের পর আসে পাহাড়, গাছপালা আর বিচরণশীল প্রাণী। ইবন কাসীর 'আদ-দাওয়াব্ব' বলতে বোঝান সব জীবজন্তু। মুয়াসসার পুরো তালিকাটা একসঙ্গে ধরে তার মধ্যে সেজদার ভঙ্গিটা দেখান: এই সবকিছু আল্লাহকে সেজদা করে বিনয়ে, আনুগত্যে, নত আর বশীভূত হয়ে। তালিকার কারও সম্মতি চাওয়া হয়নি। কোনো কিছুকে এত ছোট বা এত শক্ত বলেও বাদ দেওয়া হয়নি যে তাকে সেজদাকারীদের মধ্যে গোনা যায় না। কিছুই বাদ না রাখার যে কথা বাক্যটি দিয়েছিল, সে কথা সে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways of Bowing",
          "bn": "দুই রকম সেজদা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an lays out two kinds of submission hidden in one word. The first is the submission of creation itself. By an inbuilt guidance, the whole universe and everything in it is held under the will of its Maker; this bowing is pre-determined, involuntary and instinctive. No created being escapes it, believer or denier, living or dead, mineral or plant. On this level the sun and the disbeliever are in the very same posture.",
            "bn": "মাআরিফুল কুরআন দেখায়, একটি শব্দের ভেতর দুই রকম আত্মসমর্পণ লুকিয়ে আছে। প্রথমটি খোদ সৃষ্টির আত্মসমর্পণ। ভেতরে গেঁথে দেওয়া এক হিদায়াতের বলে গোটা বিশ্বজগৎ আর তার সবকিছু স্রষ্টার ইচ্ছার অধীনে চলে। এই নত হওয়া আগে থেকেই নির্ধারিত, এতে নিজের ইচ্ছার কোনো ভূমিকা নেই, এটা স্বভাবগত। কোনো সৃষ্টিই এর বাইরে নয়: মুমিন হোক বা অস্বীকারকারী, জীবিত হোক বা মৃত, খনিজ হোক বা উদ্ভিদ। এই স্তরে সূর্য আর কাফির ঠিক একই ভঙ্গিতে আছে।"
          },
          {
            "en": "Ibn Kathir names the same double edge from the other side. Everything, he says, prostrates to Allah's greatness willingly or unwillingly, each in the manner that belongs to it alone. Then the verse turns: and many of the people. Of these Ibn Kathir writes that they prostrate willingly, choosing it, worshipping by it. The Muyassar names them plainly — these are the believers, who bow to Allah in obedience and by their own choice. The word has not changed, but under it a second, freer act has appeared.",
            "bn": "ইবন কাসীর একই দুই দিকের কথা বলেন উল্টো দিক থেকে। তাঁর কথায়, সবকিছুই আল্লাহর মহত্ত্বের সামনে সেজদা করে, ইচ্ছায় হোক বা অনিচ্ছায়, প্রত্যেকে নিজের নিজের ধরনে। তারপর আয়াত মোড় নেয়: আর মানুষের মধ্যে অনেকে। এদের সম্পর্কে ইবন কাসীর লেখেন, এরা সেজদা করে স্বেচ্ছায়, নিজে বেছে নিয়ে, ইবাদত হিসেবে। মুয়াসসার সোজাসুজি বলে দেন, এরা মুমিন, যারা আনুগত্য করে নিজের ইচ্ছায় আল্লাহকে সেজদা করে। শব্দটা একই আছে, কিন্তু তার নিচে দেখা দিয়েছে দ্বিতীয় আরেকটি কাজ, যা আরও স্বাধীন।"
          },
          {
            "en": "So one word, sujud, carries two loads at once. The first the whole of creation shares and cannot refuse; it is simply what it means to be made. The second belongs to those who could withhold it and do not. Ma'arif draws the line exactly here: it is at the level of willing homage that a believer is marked off from one who denies. Everything else on the list bows by nature. Man alone bows, or refuses to bow, by a choice that is his to make.",
            "bn": "তাই একটি শব্দ, সুজুদ, একসঙ্গে দুটি ভার বহন করে। প্রথমটিতে গোটা সৃষ্টি শরিক, কেউ তা এড়াতে পারে না; সৃষ্টি হওয়ার মানেই এটা। দ্বিতীয়টি তাদের, যারা চাইলে সেজদা না করে থাকতে পারত, তবু করে। মাআরিফ ঠিক এখানেই রেখা টানে: স্বেচ্ছায় নত হওয়ার স্তরে এসেই মুমিন আলাদা হয়ে যায় অস্বীকারকারী থেকে। তালিকার বাকি সবকিছু নত হয় স্বভাবের টানে। শুধু মানুষই নত হয় বা নত হতে অস্বীকার করে, আর সেই সিদ্ধান্ত তার নিজের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Mountain Bows",
          "bn": "পাহাড় কীভাবে সেজদা করে"
        },
        "p": [
          {
            "en": "But how does a mountain, a star, a tree prostrate at all? The commentators do not answer with one voice. One reading points to the shadows. Mujahid, quoted by al-Baghawi, says their prostration is the shifting of their shadows. Ibn Kathir says the same of the mountains and the trees: their bowing is the leaning of their shade to the right and the left, and he reads it against the verse in an-Nahl about all shadows falling prostrate to Allah (16:48). On this view the sujud is something you can watch move across the ground.",
            "bn": "কিন্তু পাহাড়, তারা বা গাছ আদৌ কীভাবে সেজদা করে? তাফসীরকারেরা এক সুরে জবাব দেন না। একটি মত ইশারা করে ছায়ার দিকে। বাগাভীর উদ্ধৃত মুজাহিদ বলেন, এদের সেজদা হলো এদের ছায়ার সরে যাওয়া। ইবন কাসীর পাহাড় আর গাছ নিয়ে একই কথা বলেন: এদের নত হওয়া মানে ডানে-বাঁয়ে এদের ছায়ার হেলে পড়া। তিনি একে মিলিয়ে পড়েন সূরা নাহলের সেই আয়াতের সঙ্গে, যেখানে সব ছায়া আল্লাহকে সেজদা করে লুটিয়ে পড়ে (১৬:৪৮)। এই মতে সুজুদ এমন জিনিস, যা মাটির উপর দিয়ে সরে যেতে চোখেই দেখা যায়।"
          },
          {
            "en": "A second reading takes sujud to mean obedience. Al-Baghawi says there is no inanimate thing that is not obedient to Allah, humbled before Him and glorifying Him: He reported the heavens and earth saying we come willingly (41:11), said some stones fall down in fear of Allah (2:74), and said there is not a thing but glorifies His praise (17:44). Al-Baghawi calls this a good position, in keeping with Ahl as-Sunnah. Ma'arif presses further, holding that every created thing has some measure of intent, so its homage is real and willing.",
            "bn": "দ্বিতীয় মতে সুজুদ মানে আনুগত্য। বাগাভী বলেন, এমন কোনো জড় বস্তু নেই, যা আল্লাহর অনুগত নয়, তাঁর সামনে বিনীত নয়, তাঁর তাসবীহ পড়ে না। আল্লাহ নিজেই জানিয়েছেন, আকাশ ও জমিন বলেছিল, আমরা স্বেচ্ছায় এলাম (৪১:১১); বলেছেন, কিছু পাথর আল্লাহর ভয়ে গড়িয়ে পড়ে (২:৭৪); আর বলেছেন, এমন কিছুই নেই যা তাঁর প্রশংসায় তাসবীহ পড়ে না (১৭:৪৪)। বাগাভী একে বলেন ভালো মত, যা আহলে সুন্নাহর মতের সঙ্গে মেলে। মাআরিফ আরও এক ধাপ এগিয়ে বলে, প্রতিটি সৃষ্ট বস্তুর ভেতরেই কিছুটা ইচ্ছাশক্তি আছে, তাই তাদের এই নত হওয়া সত্যিকারের, স্বেচ্ছায়।"
          },
          {
            "en": "A third reading is frankly literal. Abu al-'Aliya, cited by al-Qurtubi and Ibn Kathir, says every star, sun and moon falls prostrate to Allah as it sets, and does not turn away until it is given leave. Al-Qushayri notes this came in a chained report about the sun, so it is a true prostration, one needing life and understanding in the thing that bows. Ibn Kathir holds the matter open: each thing prostrates in the manner particular to it, a mode left, at last, to Allah. The three readings are left standing side by side.",
            "bn": "তৃতীয় মতটি সরাসরি আক্ষরিক। কুরতুবী আর ইবন কাসীরের উদ্ধৃত আবুল আলিয়া বলেন, প্রতিটি তারা, সূর্য আর চন্দ্র অস্ত যাওয়ার সময় আল্লাহকে সেজদা করে লুটিয়ে পড়ে, আর অনুমতি না পাওয়া পর্যন্ত ফেরে না। কুশাইরী মনে করিয়ে দেন, সূর্য নিয়ে এ কথা এসেছে সনদসহ একটি বর্ণনায়। তাই এটি সত্যিকারের সেজদা, যার জন্য সেজদাকারীর প্রাণ আর বোধ থাকা চাই। ইবন কাসীর বিষয়টা খোলা রাখেন: প্রতিটি জিনিস সেজদা করে তার নিজস্ব ধরনে, আর সেই ধরন শেষ পর্যন্ত আল্লাহই জানেন। তিনটি মতই পাশাপাশি থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse You Bow At",
          "bn": "যে আয়াতে সেজদা"
        },
        "p": [
          {
            "en": "There is a mark in the mushaf at the end of this verse: the sajdah sign, ۩. It tells the reciter that this is a verse of recitation-prostration, one of the places where the reader, and those listening, put their foreheads to the ground on reaching it. Surah al-Hajj is unusual in carrying two such marks, and this is the first of them. The verse does not only speak about prostration; it asks for one. The subject of the sentence becomes, for a moment, the person reciting it.",
            "bn": "এই আয়াতের শেষে মুসহাফে একটি চিহ্ন আছে: সেজদার চিহ্ন, ۩। চিহ্নটি তিলাওয়াতকারীকে জানিয়ে দেয়, এটি তিলাওয়াতে সেজদার আয়াত। এখানে পৌঁছে পাঠক আর শ্রোতারা কপাল মাটিতে রাখেন। সূরা হজ্জের বিশেষত্ব হলো, এতে এমন চিহ্ন আছে দুটি, আর এটি তার প্রথমটি। আয়াতটি শুধু সেজদার কথা বলে না, একটি সেজদা চায়ও। এক মুহূর্তের জন্য বাক্যের কর্তা হয়ে ওঠে সে নিজেই, যে আয়াতটি পড়ছে।"
          },
          {
            "en": "On the prostration of recitation itself there is a sound narration. Muslim records from Abu Hurayrah that the Messenger of Allah ﷺ said: when the son of Adam recites the verse of prostration and prostrates, Satan withdraws weeping and says, Woe to me, the son of Adam was commanded to prostrate and he prostrated, so Paradise is his; and I was commanded to prostrate and I refused, so mine is the Fire. The hadith sets the two halves of the verse into two figures: the one who bows, and the one who would not.",
            "bn": "তিলাওয়াতের সেজদা নিয়েই একটি সহীহ বর্ণনা আছে। মুসলিম আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: আদম সন্তান যখন সেজদার আয়াত পড়ে সেজদা করে, তখন শয়তান কাঁদতে কাঁদতে সরে যায় আর বলে, হায় আমার সর্বনাশ! আদম সন্তানকে সেজদার হুকুম দেওয়া হলো, সে সেজদা করল, তাই জান্নাত তার। আর আমাকে সেজদার হুকুম দেওয়া হলো, আমি অস্বীকার করলাম, তাই আগুন আমার। হাদিসটি আয়াতের দুই ভাগকে দুটি চরিত্রে রূপ দেয়: একজন নত হয়, আরেকজন নত হতে রাজি হয়নি।"
          },
          {
            "en": "One further claim needs care. Ibn Kathir gathers reports that Surah al-Hajj was favoured above the rest of the Qur'an with two prostrations, but he reports their weakness honestly. At-Tirmidhi graded one of them not strong; Abu Dawud recorded another in his Marasil as a broken chain and said it does not stand. What is firmer is the practice: it is related that 'Umar performed the two prostrations of al-Hajj while at al-Jabiya. So the sajdah here rests on the mushaf's own mark and on deed, not on a chain that the critics let pass.",
            "bn": "আরও একটি দাবি নিয়ে সাবধান হওয়া দরকার। ইবন কাসীর কিছু বর্ণনা জড়ো করেন যে দুটি সেজদা দিয়ে সূরা হজ্জকে গোটা কুরআনের উপর বিশেষ মর্যাদা দেওয়া হয়েছে। তবে এগুলোর দুর্বলতাও তিনি সততার সঙ্গে জানিয়ে দেন। তিরমিযী এর একটিকে 'শক্তিশালী নয়' বলেছেন; আবু দাউদ তাঁর মারাসীলে আরেকটি এনেছেন ছিন্ন সনদে, আর বলেছেন এটি টেকে না। বরং বেশি মজবুত হলো আমল: বর্ণিত আছে, উমর (রাঃ) জাবিয়ায় থাকাকালে সূরা হজ্জের দুটি সেজদাই আদায় করেছিলেন। তাই এখানকার সেজদা দাঁড়িয়ে আছে মুসহাফের নিজের চিহ্ন আর আমলের উপর, হাদিস-সমালোচকদের পাস করা কোনো সনদের উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Punishment with a Cause",
          "bn": "শাস্তির পেছনে কারণ"
        },
        "p": [
          {
            "en": "The verse does not end in peace. And upon many the punishment has been justified. Ibn Kathir says these are the ones who held back from prostration, refused it, and grew arrogant. Al-Baghawi names them the disbelievers, for their disbelief and their leaving of the sujud — and then adds a strange, exact point: even in their disbelief, their shadows still prostrate to Allah. The refusal is only ever the refusal of the second, willing bow. The first bow, the bow of being a creature, none on earth has ever managed to withhold.",
            "bn": "আয়াত শান্তির কথায় শেষ হয় না। আর অনেকের উপর শাস্তি সাব্যস্ত হয়ে গেছে। ইবন কাসীর বলেন, এরা তারাই, যারা সেজদা থেকে পিছিয়ে থেকেছে, তা অস্বীকার করেছে আর অহংকার করেছে। বাগাভী এদের বলেন কাফির, তাদের কুফর আর সেজদা ছেড়ে দেওয়ার কারণে। এরপর তিনি এক অদ্ভুত অথচ নিখুঁত কথা যোগ করেন: কুফরের মধ্যেও এদের ছায়া কিন্তু আল্লাহকে সেজদা করেই চলে। তাদের অস্বীকার সবসময় কেবল দ্বিতীয় সেজদাটিকেই, যা স্বেচ্ছায় দিতে হয়। প্রথম সেজদা, সৃষ্টি হওয়ার সেজদা, দুনিয়ার কেউ কখনো আটকে রাখতে পারেনি।"
          },
          {
            "en": "The grammar itself carries this. Al-Qurtubi notes that 'many' here is read in the nominative, though al-Kisa'i and al-Farra' allowed the accusative; the nominative was chosen because the sense is a fresh statement, and many refused to prostrate, so the roll of those who bow closes at many of the people. On another reading it stays joined, if sujud means submission to God's ordering of strength and weakness, health and sickness, which takes in all things. Ibn Abbas, as Ibn al-Anbari relays, read it as many in the Garden and many with the punishment due.",
            "bn": "ব্যাকরণেও এর ছাপ আছে। কুরতুবী বলেন, এখানে 'কাসীর' শব্দটি পড়া হয় রাফা দিয়ে, যদিও কিসাঈ আর ফাররা নাসবও জায়েয বলেছেন। রাফা বেছে নেওয়া হয়েছে, কারণ অর্থের দিক থেকে এটি নতুন একটি বাক্য: আর অনেকে সেজদা করতে অস্বীকার করেছে। তাই সেজদাকারীদের তালিকা শেষ হয় 'মানুষের মধ্যে অনেকে'-তে গিয়ে। আরেক মতে শব্দটি আগের তালিকার সঙ্গেই যুক্ত থাকে, যদি সুজুদ বলতে বোঝানো হয় শক্তি-দুর্বলতা, সুস্থতা-অসুস্থতার ব্যাপারে আল্লাহর ব্যবস্থার কাছে নত হওয়া, যার মধ্যে সবকিছুই পড়ে। ইবনুল আম্বারীর বর্ণনায় ইবন আব্বাস (রাঃ) এর অর্থ করেছেন: অনেকে জান্নাতে, আর অনেকের উপর শাস্তি সাব্যস্ত।"
          },
          {
            "en": "This last stroke needs saying plainly. The verse names a group by one thing only: their own refusal of the God they were made to worship, and it hands their reckoning to Him and to the Day He judges (22:17). It gives no reader a verdict to carry against his neighbour, no warrant to name this person or that community among the condemned. Whom the punishment has overtaken is known to Allah, not assigned by us.",
            "bn": "এই শেষ কথাটা পরিষ্কার করে বলা দরকার। আয়াত একটি দলকে চেনায় কেবল একটি বিষয় দিয়ে: যে আল্লাহর ইবাদতের জন্য তাদের সৃষ্টি, তাঁকেই তারা অস্বীকার করেছে। আর তাদের হিসাব আয়াত ছেড়ে দেয় আল্লাহর হাতে, সেই দিনের হাতে, যেদিন তিনি ফয়সালা করবেন (২২:১৭)। প্রতিবেশীর বিরুদ্ধে রায় দেওয়ার কোনো ছাড়পত্র এ আয়াত কোনো পাঠকের হাতে দেয় না। এই লোক বা ওই সম্প্রদায়কে শাস্তিপ্রাপ্তদের দলে ফেলার অধিকারও দেয় না। শাস্তি কার উপর নেমেছে, তা আল্লাহই জানেন; আমরা তা ঠিক করি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Allah Abases",
          "bn": "আল্লাহ যাকে লাঞ্ছিত করেন"
        },
        "p": [
          {
            "en": "And whom Allah abases, none can honour. At-Tabari reads it so: whom Allah abases and leaves wretched, none can grant him the honour of felicity, for every affair is in Allah's hand — He grants success to whom He wills, and forsakes whom He wills. Al-Qurtubi says whoever He abases through wretchedness and disbelief, none can lift the disgrace from him; Ibn Abbas warns that whoever holds the worship of Allah in contempt ends in the Fire.",
            "bn": "আর আল্লাহ যাকে লাঞ্ছিত করেন, তাকে কেউ সম্মানিত করতে পারে না। তাবারী এভাবে পড়েন: আল্লাহ যাকে লাঞ্ছিত করে হতভাগা রাখেন, কেউ তাকে সৌভাগ্যের সম্মান দিতে পারে না, কারণ সব ব্যাপারই আল্লাহর হাতে। তিনি যাকে চান আনুগত্যের তাওফীক দেন, আর যাকে চান ছেড়ে দেন। কুরতুবী বলেন, যাকে তিনি হতভাগ্য আর কুফর দিয়ে লাঞ্ছিত করেন, তার থেকে সেই লাঞ্ছনা কেউ সরাতে পারে না; আর ইবন আব্বাস (রাঃ) সাবধান করেন যে আল্লাহর ইবাদতকে যে তুচ্ছ করে, তার শেষ ঠিকানা আগুন।"
          },
          {
            "en": "Then the seal: indeed, Allah does what He wills. At-Tabari draws the whole weight of it — Allah does with His creation as He wills, abasing whom He wills and honouring whom He wills, because the creation is His and the command is His, and He is not questioned about what He does while they are questioned (21:23). Al-Baghawi puts it shortest: felicity and wretchedness both run by His will. The verse that began by asking me to look ends by settling every rank in the single hand that made the list.",
            "bn": "তারপর সিলমোহর: নিশ্চয়ই আল্লাহ যা চান তাই করেন। তাবারী এর পুরো ওজনটা খুলে বলেন: আল্লাহ তাঁর সৃষ্টির সঙ্গে যা চান তাই করেন, যাকে চান লাঞ্ছিত করেন, যাকে চান সম্মানিত করেন। কারণ সৃষ্টি তাঁরই, হুকুমও তাঁরই। তিনি যা করেন সে সম্পর্কে তাঁকে প্রশ্ন করা হয় না, বরং তাদেরকেই প্রশ্ন করা হবে (২১:২৩)। বাগাভী সবচেয়ে সংক্ষেপে বলেন: সৌভাগ্য আর দুর্ভাগ্য দুটোই চলে তাঁর ইচ্ছায়। যে আয়াত শুরু হয়েছিল আমাকে চোখ মেলে দেখতে বলে, তা শেষ হয় প্রতিটি মর্যাদা সেই এক হাতে সঁপে দিয়ে, যে হাত এই তালিকা বানিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Bow Left",
          "bn": "বাকি একটি সেজদা"
        },
        "p": [
          {
            "en": "So stand inside the list a last time. The sun sets into its prostration; the mountain lays down its shadow; the beast bows in the way given to it. Not one of them was asked. The scene ends on a will that does as it wills, and the only point of choice in it is the human one: the second bow, the bow of worship, that many give and many refuse. It is the one thing on this list that is left to me, and this is the verse that asks for it, forehead to the ground, the moment I recite it.",
            "bn": "তাই শেষবারের মতো তালিকার ভেতরে দাঁড়ান। সূর্য অস্ত যায় তার সেজদায়; পাহাড় তার ছায়া মাটিতে বিছিয়ে দেয়; জীবজন্তু নত হয় তাকে দেওয়া নিজস্ব ধরনে। এদের কারও মত চাওয়া হয়নি। দৃশ্যটা শেষ হয় এমন এক সত্তার ইচ্ছায়, যিনি যা চান তা-ই করেন। এর ভেতর বেছে নেওয়ার সুযোগ আছে কেবল এক জায়গায়, মানুষের বেলায়: দ্বিতীয় সেজদা, ইবাদতের সেজদা, যা অনেকে দেয় আর অনেকে দিতে অস্বীকার করে। এই তালিকায় কেবল ওই একটি জিনিসই আমার হাতে ছেড়ে রাখা হয়েছে। আর এই আয়াতটিই তা চেয়ে নেয়, কপাল মাটিতে রেখে, যে মুহূর্তে আমি আয়াতটি তিলাওয়াত করি।"
          }
        ]
      }
    ]
  },
  "22:19": {
    "sections": [
      {
        "h": {
          "en": "Two Parties, a Plural Verb",
          "bn": "দুই পক্ষ, বহুবচনের ক্রিয়া"
        },
        "p": [
          {
            "en": "Hadhani khasmani ikhtasamu fi rabbihim: these are two adversaries who disputed about their Lord. The pointer and the noun are dual, yet the verb is plural. Al-Baghawi explains that khasm is a noun that behaves like a verbal noun, so it can stand for a group, and he compares 38:21, where the khasm who climbed into David's (AS) prayer chamber take a plural verb. Al-Qurtubi relays al-Farra' saying the same in other words: each adversary is a party, so the plural fits, and a dual verb would also have been correct.",
            "bn": "হাযানি খাসমানিখ তাসামূ ফী রব্বিহিম: এরা দুই প্রতিপক্ষ, যারা তাদের রবকে নিয়ে বিবাদ করেছে। ইঙ্গিতবাচক শব্দ আর বিশেষ্য দুটোই দ্বিবচন, অথচ ক্রিয়াটি বহুবচন। বাগাভী ব্যাখ্যা দেন, খাসম শব্দটি ক্রিয়াবাচক বিশেষ্যের মতো আচরণ করে, তাই একটা পুরো দলকে বোঝাতে পারে। তিনি তুলনা টানেন ৩৮:২১ আয়াতের সঙ্গে। সেখানে যে বিবাদকারীরা দাউদ (আঃ)-এর ইবাদতখানায় দেয়াল টপকে ঢুকেছিল, তাদের বেলাতেও ক্রিয়া বহুবচন। কুরতুবী ফাররার কথা উদ্ধৃত করেন, যা অন্য ভাষায় একই কথা: প্রত্যেক প্রতিপক্ষ আসলে একটা দল, তাই বহুবচন মানানসই। দ্বিবচন ক্রিয়া হলেও ভুল হতো না।"
          },
          {
            "en": "The verse also answers what came just before it. In 22:17 Allah names six groups, the believers, the Jews, the Sabians, the Christians, the Magians and the idolaters, and promises to judge between them on the Day of Resurrection. As-Sa'di reads 22:19 as that judgment being set out in detail: each side claims to be in the right, and those who disbelieved, he says, takes in every disbeliever among the Jews, Christians, Magians, Sabians and idolaters.",
            "bn": "আয়াতটি ঠিক আগের কথারও জবাব। ২২:১৭ আয়াতে আল্লাহ ছয়টি দলের নাম নিয়েছেন: মুমিন, ইয়াহুদি, সাবিয়ী, খ্রিস্টান, অগ্নিপূজক আর মুশরিক। আর প্রতিশ্রুতি দিয়েছেন, কিয়ামতের দিন তিনি এদের মধ্যে ফয়সালা করবেন। সা'দী ২২:১৯ আয়াতকে পড়েন সেই ফয়সালারই বিস্তারিত বিবরণ হিসেবে। প্রত্যেক পক্ষ দাবি করে, হক তার দিকে। তাঁর মতে 'যারা কুফরি করেছে' কথাটির মধ্যে ইয়াহুদি, খ্রিস্টান, অগ্নিপূজক, সাবিয়ী ও মুশরিকদের সব কাফির এসে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Dharr Swears an Oath",
          "bn": "আবু যার (রাঃ)-এর কসম"
        },
        "p": [
          {
            "en": "Al-Bukhari records the report most of the commentators begin with (3969). Qays ibn 'Ubad said: I heard Abu Dharr swear an oath that this verse, These are two adversaries who disputed about their Lord, came down about those who came out to duel on the day of Badr: Hamza, 'Ali and 'Ubayda ibn al-Harith, and 'Utba and Shayba, the two sons of Rabi'a, and al-Walid ibn 'Utba. Muslim records it too (3033), and al-Qurtubi notes that Muslim closes his whole book with this hadith.",
            "bn": "অধিকাংশ তাফসীরকার যে বর্ণনা দিয়ে শুরু করেন, বুখারী তা সংকলন করেছেন (৩৯৬৯)। কায়স ইবন উবাদ বলেন: আমি আবু যার (রাঃ)-কে কসম খেয়ে বলতে শুনেছি যে এই আয়াত, 'এরা দুই প্রতিপক্ষ, যারা তাদের রবকে নিয়ে বিবাদ করেছে', নাযিল হয়েছে বদরের দিন যারা দ্বন্দ্বযুদ্ধে বেরিয়ে এসেছিল তাদের ব্যাপারে: হামযা, আলী ও উবায়দা ইবনুল হারিস, আর রাবীআর দুই ছেলে উতবা ও শায়বা এবং ওয়ালীদ ইবন উতবা। মুসলিমও হাদীসটি এনেছেন (৩০৩৩)। কুরতুবী জানান, মুসলিম তাঁর গোটা গ্রন্থটি এই হাদীস দিয়েই শেষ করেছেন।"
          },
          {
            "en": "The oath matters. Abu Dharr was not offering one opinion among several; he swore to it. In another of al-Bukhari's chains (3968) he swears that these verses, in the plural, came down about those same men. At-Tabari relays from 'Ata' ibn Yasar that the passage runs on to and they were guided to the path of the Praiseworthy, which is 22:24, and al-Qurtubi relays from 'Ali that it runs to the punishment of burning, 22:22. So the occasion covers a block of verses, the Fire's side and the Garden's side together.",
            "bn": "কসমটার গুরুত্ব আছে। আবু যার (রাঃ) কয়েকটা মতের মধ্যে একটা মত দিচ্ছিলেন না, তিনি এর উপর কসম খেয়েছিলেন। বুখারীর আরেক সনদে (৩৯৬৮) তিনি কসম খেয়ে বলেন, এই আয়াতগুলো, বহুবচনে, ওই মানুষগুলোর ব্যাপারেই নাযিল হয়েছে। তাবারী আতা ইবন ইয়াসার থেকে আনেন যে অংশটি চলে 'আর তাদের পথ দেখানো হয়েছিল প্রশংসিতের পথে' পর্যন্ত, অর্থাৎ ২২:২৪ আয়াত পর্যন্ত। কুরতুবী আলী (রাঃ) থেকে আনেন যে তা চলে 'দহনের শাস্তি' পর্যন্ত, অর্থাৎ ২২:২২ পর্যন্ত। তাই এই প্রেক্ষাপট কয়েকটি আয়াতের একটা পুরো অংশ জুড়ে, যেখানে আগুনের পক্ষ আর জান্নাতের পক্ষ দুটোই আছে।"
          },
          {
            "en": "'Ali himself is on record. Al-Bukhari (4744) has him say: I will be the first to kneel before the Most Merciful for the dispute on the Day of Resurrection. Qays added: about them it came down, These are two adversaries who disputed about their Lord. He said: they are the ones who dueled on the day of Badr, 'Ali, Hamza and 'Ubayda, and Shayba ibn Rabi'a, 'Utba ibn Rabi'a and al-Walid ibn 'Utba. Al-Qurtubi explains 'Ali's words: he meant his own story, his duel and that of his two companions.",
            "bn": "আলী (রাঃ)-এর নিজের কথাও সংরক্ষিত আছে। বুখারী (৪৭৪৪) বর্ণনা করেন, তিনি বলেছেন: কিয়ামতের দিন বিবাদের ফয়সালার জন্য পরম দয়াময়ের সামনে সবার আগে হাঁটু গেড়ে বসব আমি। কায়স যোগ করেন: তাঁদের ব্যাপারেই নাযিল হয়েছে, 'এরা দুই প্রতিপক্ষ, যারা তাদের রবকে নিয়ে বিবাদ করেছে'। তিনি বলেন: এঁরা তারাই, যারা বদরের দিন দ্বন্দ্বযুদ্ধ করেছিল। আলী, হামযা ও উবায়দা, আর শায়বা ইবন রাবীআ, উতবা ইবন রাবীআ ও ওয়ালীদ ইবন উতবা। কুরতুবী আলী (রাঃ)-এর কথার ব্যাখ্যা দেন: তিনি বোঝাতে চেয়েছেন নিজের ঘটনা, তাঁর আর তাঁর দুই সঙ্গীর দ্বন্দ্বযুদ্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Kinsmen Facing Kinsmen at Badr",
          "bn": "বদরে মুখোমুখি একই গোত্রের লোক"
        },
        "p": [
          {
            "en": "Al-Baghawi fills in the scene from Muhammad ibn Ishaq, without a chain back to the event. 'Utba ibn Rabi'a stepped out between his brother Shayba and his son al-Walid and called for single combat. Three young men of the Ansar answered: two brothers, sons of al-Harith and of 'Afra', and 'Abdullah ibn Rawaha. The Qurayshis called them noble equals, but their herald demanded opponents from their own people. Then 'Ubayda ibn al-Harith, Hamza ibn 'Abd al-Muttalib and 'Ali ibn Abi Talib went out instead.",
            "bn": "বাগাভী দৃশ্যটির বিবরণ দেন মুহাম্মাদ ইবন ইসহাক থেকে, ঘটনা পর্যন্ত কোনো সনদ ছাড়াই। উতবা ইবন রাবীআ তার ভাই শায়বা আর ছেলে ওয়ালীদের মাঝখান থেকে বেরিয়ে এসে দ্বন্দ্বযুদ্ধের আহ্বান জানাল। আনসারের তিন যুবক সাড়া দিলেন: হারিস ও আফরার দুই ছেলে, আর আবদুল্লাহ ইবন রাওয়াহা। কুরাইশের ওই তিনজন বলল, এঁরা সম্মানিত সমকক্ষ। কিন্তু তাদের ঘোষক দাবি করল, প্রতিপক্ষ হতে হবে তাদের নিজেদের গোত্র থেকে। তখন তাঁদের বদলে বেরিয়ে এলেন উবায়দা ইবনুল হারিস, হামযা ইবন আবদিল মুত্তালিব আর আলী ইবন আবী তালিব।"
          },
          {
            "en": "In Ibn Ishaq's account, 'Ubayda, the eldest, faced 'Utba, Hamza faced Shayba and 'Ali faced al-Walid. Hamza and 'Ali killed their men quickly. 'Ubayda and 'Utba traded two blows and each wounded the other, until Hamza and 'Ali turned on 'Utba and finished him, then carried 'Ubayda back to his companions with his leg cut through. This is why al-Bukhari's chains call them men of Quraysh: three on each side, all of one tribe, divided on that field by what each held about his Lord.",
            "bn": "ইবন ইসহাকের বর্ণনায় সবচেয়ে বয়স্ক উবায়দা লড়লেন উতবার সঙ্গে, হামযা শায়বার সঙ্গে আর আলী ওয়ালীদের সঙ্গে। হামযা ও আলী দ্রুতই নিজ নিজ প্রতিপক্ষকে হত্যা করলেন। উবায়দা আর উতবা পরস্পরকে দুটি আঘাত করল, দুজনেই আহত হলো। তখন হামযা ও আলী উতবার দিকে ফিরে তাকে শেষ করলেন, আর উবায়দাকে বয়ে নিয়ে গেলেন সঙ্গীদের কাছে, তাঁর পা তখন কাটা। এ কারণেই বুখারীর বর্ণনায় তাঁদের বলা হয়েছে কুরাইশের লোক। দুই দিকে তিনজন করে, সবাই একই গোত্রের মানুষ। সেই ময়দানে তাদের ভাগ করে দিয়েছিল একটা জিনিস: নিজের রব সম্পর্কে কে কী বিশ্বাস রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Stands on the Other Side",
          "bn": "অপর পক্ষে কারা দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that the commentators differed over the two adversaries. One reading pits the believers against the People of the Book. At-Tabari gives it from Ibn 'Abbas, and al-Baghawi from Ibn 'Abbas and Qatada: the People of the Book said, we are nearer to Allah, our book is older and our prophet came before yours. The believers answered that they had believed in Muhammad ﷺ, in their own prophet and in every book Allah sent down, while the others knew the truth and rejected it out of envy.",
            "bn": "তাবারী শুরুতেই জানান, দুই প্রতিপক্ষ কারা, তা নিয়ে তাফসীরবিদদের মতভেদ আছে। একটি ব্যাখ্যায় মুমিনদের বিপরীতে আহলে কিতাব। তাবারী এটি আনেন ইবন আব্বাস (রাঃ) থেকে, বাগাভী আনেন ইবন আব্বাস ও কাতাদা থেকে। আহলে কিতাব বলেছিল: আল্লাহর কাছে আমরাই বেশি আপন, আমাদের কিতাব পুরোনো, আমাদের নবী তোমাদের নবীর আগে এসেছেন। মুমিনরা জবাব দিয়েছিলেন: আমরা মুহাম্মাদ ﷺ-এর উপর ঈমান এনেছি, তোমাদের নবীর উপরও, আর আল্লাহ যত কিতাব নাযিল করেছেন সবগুলোর উপর। তোমরা সত্য জানতে, তবু হিংসার বশে তা প্রত্যাখ্যান করেছ।"
          },
          {
            "en": "A wider reading makes the two sides every believer and every disbeliever, of whatever religion. Al-Qurtubi names Mujahid, al-Hasan, 'Ata' ibn Abi Rabah, 'Asim and al-Kalbi for it. Ibn Jurayj, in at-Tabari, calls it the worldly quarrel of every religion, each sure of its greater claim to Allah. Mujahid in another report narrows it to the believer and the disbeliever arguing over the resurrection. Al-Baghawi adds that some counted six religions, as in the list of 22:17, and gave five to the Fire and one to the Garden.",
            "bn": "আরও বিস্তৃত এক ব্যাখ্যায় দুই পক্ষ হলো সব মুমিন আর সব কাফির, তারা যে ধর্মেরই হোক। কুরতুবী এ মতের পক্ষে মুজাহিদ, হাসান, আতা ইবন আবী রাবাহ, আসিম ও কালবীর নাম নেন। তাবারীর বর্ণনায় ইবন জুরাইজ এই বিবাদকে বলেন দুনিয়ায় সব ধর্মের লোকের ঝগড়া, যেখানে প্রত্যেকে ভাবে আল্লাহর উপর তার দাবিই বেশি। আরেক বর্ণনায় মুজাহিদ এটাকে সীমিত করেন মুমিন আর কাফিরের মধ্যে পুনরুত্থান নিয়ে তর্কে। বাগাভী জানান, কেউ কেউ ২২:১৭ আয়াতের তালিকার মতো ছয়টি ধর্ম গুনেছেন। তার পাঁচটিকে দিয়েছেন জাহান্নামে, একটিকে জান্নাতে।"
          },
          {
            "en": "'Ikrima took the two adversaries to be the Garden and the Fire themselves: the Fire said Allah created it for His punishment, and the Garden said He created it for His mercy. Al-Qurtubi sets beside this a sound hadith in al-Bukhari (4850) from Abu Hurayra in which the Garden and the Fire argue, though that hadith does not mention this verse. He also relays al-Farra', who made the second party the Jews and Christians, and an-Nahhas's sharp reply that this is the reading of someone unacquainted with hadith, since the report about this verse is well known.",
            "bn": "ইকরিমার মতে দুই প্রতিপক্ষ হলো স্বয়ং জান্নাত আর জাহান্নাম। জাহান্নাম বলেছিল, আল্লাহ আমাকে বানিয়েছেন তাঁর শাস্তির জন্য। আর জান্নাত বলেছিল, তিনি আমাকে বানিয়েছেন তাঁর রহমতের জন্য। কুরতুবী এর পাশে রাখেন বুখারীর (৪৮৫০) একটি সহীহ হাদীস, আবু হুরায়রা (রাঃ) থেকে, যেখানে জান্নাত ও জাহান্নাম পরস্পর তর্ক করে। তবে সেই হাদীসে এই আয়াতের কোনো উল্লেখ নেই। তিনি ফাররার মতও আনেন, যিনি অপর পক্ষ বানিয়েছিলেন ইয়াহুদি ও খ্রিস্টানদের। সঙ্গে আনেন নাহহাসের কড়া জবাব: এ ব্যাখ্যা এমন লোকের, যার হাদীসের খবর নেই, কারণ এই আয়াত নিয়ে বর্ণনাটি সুপরিচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "An Occasion, and a Rule Wider",
          "bn": "এক উপলক্ষ, তার চেয়ে বড় বিধান"
        },
        "p": [
          {
            "en": "At-Tabari weighs the readings and chooses the widest: the two adversaries are all the disbelievers, of every kind of disbelief, and all the believers. His reason is the passage itself. In 22:18 Allah has just named two kinds of His creatures, those who prostrate to Him and the many on whom the punishment is justified. Then He describes what He will do with each: those who disbelieved have garments of fire cut for them, and in 22:23 the believers enter gardens beneath which rivers flow. What lies between, he concludes, must be news about those same two.",
            "bn": "তাবারী সব ব্যাখ্যা ওজন করে সবচেয়ে বিস্তৃতটি বেছে নেন। দুই প্রতিপক্ষ হলো সব কাফির, কুফরির যে রূপেই হোক, আর সব মুমিন। তাঁর যুক্তি আসে আয়াতের প্রসঙ্গ থেকেই। ২২:১৮ আয়াতে আল্লাহ মাত্রই তাঁর সৃষ্টির দুই শ্রেণির কথা বলেছেন: যারা তাঁকে সিজদা করে, আর সেই অনেকে যাদের উপর শাস্তি অবধারিত। এরপর তিনি বলেন, প্রত্যেকের সঙ্গে কী করবেন। কাফিরদের জন্য কাটা হয়েছে আগুনের পোশাক, আর ২২:২৩ আয়াতে মুমিনরা প্রবেশ করে এমন জান্নাতে যার নিচ দিয়ে নহর বয়ে যায়। তাবারীর সিদ্ধান্ত: মাঝখানে যা আছে, তা ওই দুই দলেরই খবর।"
          },
          {
            "en": "What, then, of Abu Dharr's report about Badr? It stands as narrated, he says, but a verse may come down for a particular cause and then be general for everything like that cause. The duellists were disbelief facing faith, so every disbeliever falls under the first party and every believer under the second. Ibn Kathir calls this choice good, since it gathers all the views, Badr among them. Al-Qurtubi ranks the report of Badr above the People of the Book reading, and says the general reading gathers those the verse came down about and others besides.",
            "bn": "তারপর তিনি স্বাভাবিক আপত্তিটার জবাব দেন: তাহলে বদরের দ্বন্দ্বযোদ্ধাদের ব্যাপারে আবু যার (রাঃ)-এর বর্ণনার কী হবে? তিনি বলেন, বর্ণনাটি যেমন এসেছে তেমনই থাকবে। কিন্তু কোনো আয়াত বিশেষ এক কারণে নাযিল হয়ে সেই কারণের মতো সব কিছুর ক্ষেত্রে সাধারণ হতে পারে। দ্বন্দ্বযোদ্ধাদের একটি দল ছিল কুফরের, অন্যটি ঈমানের। তাই প্রত্যেক কাফির প্রথম দলের হুকুমে, প্রত্যেক মুমিন দ্বিতীয় দলের। ইবন কাসীর এই পছন্দকে ভালো বলেন, কারণ তাঁর মতে এতে সব মত এসে যায়, বদরও। অন্যদিকে কুরতুবী আহলে কিতাবের ব্যাখ্যার তুলনায় বদরের বর্ণনাকে বেশি সঠিক বলেন। আর সাধারণ ব্যাখ্যা সম্পর্কে বলেন, এতে যাদের ব্যাপারে আয়াত নাযিল হয়েছে তারাও আসে, অন্যরাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Garments Cut From Fire",
          "bn": "আগুন কেটে বানানো পোশাক"
        },
        "p": [
          {
            "en": "Fa-lladhina kafaru qutti'at lahum thiyabun min nar: as for those who disbelieved, garments of fire have been cut out for them. Ibn Kathir glosses it as pieces of fire tailored for them. Al-Qurtubi says the garments are sewn and shaped, and that the fire is called clothing because it is worn like clothing. Why the past tense? He gives two answers: what the Hereafter promises is as certain as what has already happened, as in 5:116, where Allah's question to 'Isa (AS) is told in the past; or the garments are already prepared now.",
            "bn": "ফাল্লাযীনা কাফারূ কুত্তিআত লাহুম সিয়াবুম মিন নার: যারা কুফরি করেছে, তাদের জন্য আগুনের পোশাক কেটে রাখা হয়েছে। ইবন কাসীর এর অর্থ করেন: তাদের মাপে কেটে বানানো আগুনের টুকরো। কুরতুবী বলেন, পোশাকগুলো সেলাই করা, গড়ে তোলা। আর আগুনকে পোশাক বলা হয়েছে, কারণ তা পোশাকের মতোই গায়ে জড়ানো থাকবে। ক্রিয়াটি কেন অতীতকালে, সে প্রশ্নও তিনি তোলেন। দুটি উত্তর দেন। আখিরাতের প্রতিশ্রুতি এতটাই নিশ্চিত যে তা ঘটে যাওয়া ঘটনার মতো, যেমন ৫:১১৬ আয়াতে ঈসা (আঃ)-কে আল্লাহর প্রশ্ন অতীতকালে বলা হয়েছে। অথবা পোশাকগুলো এখনই তৈরি হয়ে আছে।"
          },
          {
            "en": "What are they made of? Sa'id ibn Jubayr, reported in at-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi, says copper, molten copper in al-Baghawi's wording, because nothing grows hotter once it is heated. Al-Qurtubi links these to the garments of pitch, sarabiluhum min qatiran, of 14:50. As-Sa'di describes garments of pitch set alight so that the punishment reaches them from every side. The image is not of a flame that touches and passes. It is of something fitted to the body and worn, with no gap left for relief.",
            "bn": "এগুলো কী দিয়ে তৈরি? তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী সবাই সাঈদ ইবন জুবাইরের কথা আনেন: তামা দিয়ে। বাগাভীর ভাষায় গলানো তামা, কারণ গরম করলে এর চেয়ে বেশি উত্তপ্ত আর কিছু হয় না। কুরতুবী এর সঙ্গে মিলিয়ে দেন ১৪:৫০ আয়াতের আলকাতরার জামা, সারাবীলুহুম মিন কাতিরান। সা'দী বর্ণনা দেন আলকাতরার পোশাকের, যাতে আগুন ধরিয়ে দেওয়া হয়, যেন শাস্তি চারদিক থেকে তাদের ঘিরে ধরে। ছবিটা এমন আগুনের নয়, যা ছুঁয়ে সরে যায়। এ যেন শরীরের মাপে বানানো, গায়ে পরা কিছু, যেখানে স্বস্তির কোনো ফাঁক নেই।"
          },
          {
            "en": "A further reading, in al-Qurtubi, takes the garments as a figure: the fire encloses them the way cut garments enclose whoever wears them, just as the Qur'an calls the night a garment in 78:10. The Muyassar holds the two together, saying the punishment surrounds them in the form of garments made of fire, which they wear. Mujahid, in at-Tabari, sets the two outcomes side by side: the disbeliever has garments of fire cut for him, and the believer Allah admits to gardens beneath which rivers flow.",
            "bn": "কুরতুবীতে আরেকটি ব্যাখ্যা আছে, যা পোশাককে উপমা হিসেবে নেয়। কাটা পোশাক যেমন পরিধানকারীকে ঘিরে রাখে, আগুনও তেমনি তাদের ঘিরে রাখবে। যেমন কুরআন ৭৮:১০ আয়াতে রাতকে পোশাক বলেছে। মুয়াসসার দুটোকে একসঙ্গে ধরে: শাস্তি তাদের ঘিরে ফেলবে আগুনের তৈরি পোশাকের আকারে, যা তারা পরবে। তাবারীর বর্ণনায় মুজাহিদ দুই পরিণতি পাশাপাশি রাখেন: কাফিরের জন্য কাটা হয়েছে আগুনের পোশাক, আর মুমিনকে আল্লাহ প্রবেশ করাবেন এমন জান্নাতে যার নিচ দিয়ে নহর বয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Poured Over Their Heads",
          "bn": "মাথার উপর ঢালা পানি"
        },
        "p": [
          {
            "en": "Yusabbu min fawqi ru'usihimu l-hamim: scalding water is poured from above their heads. At-Tabari glosses al-hamim as boiled water, al-Baghawi as water whose heat has reached its limit, and al-Qurtubi as hot water brought to the boil by the fire of Hell. As-Sa'di carries the sentence straight into the next verse: the water is so hot that it melts the flesh, fat and entrails in their bellies. The garment encloses from outside and the water enters from above, so the punishment leaves no side of them untouched.",
            "bn": "ইউসাব্বু মিন ফাওকি রুঊসিহিমুল হামীম: তাদের মাথার উপর থেকে ঢালা হবে ফুটন্ত পানি। তাবারী আল-হামীমের অর্থ করেন টগবগে ফোটানো পানি, বাগাভী বলেন এমন পানি যার উত্তাপ শেষ সীমায় পৌঁছেছে, আর কুরতুবী বলেন জাহান্নামের আগুনে ফোটানো গরম পানি। সা'দী বাক্যটিকে সোজা পরের আয়াতের সঙ্গে জুড়ে দেন: পানি এতটাই গরম যে পেটের ভেতরের মাংস, চর্বি আর নাড়িভুঁড়ি গলিয়ে দেয়। পোশাক বাইরে থেকে ঘিরে ধরে, আর পানি ঢোকে উপর থেকে। ফলে শাস্তি তাদের কোনো দিকই বাকি রাখে না।"
          },
          {
            "en": "At-Tirmidhi records a report from Abu Hurayra, raised to the Prophet ﷺ, about what the scalding water does once it is poured, and at-Tabari relays it as well. At-Tirmidhi grades it hasan sahih gharib, so it is only mentioned here and nothing is built on it. The next verses carry it on: 22:20 names what the water melts, 22:21 the iron maces, and 22:22 the return of everyone who tries to escape. After them, 22:23 answers with the believers' side.",
            "bn": "তিরমিযী আবু হুরায়রা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা এনেছেন, ঢেলে দেওয়ার পর ফুটন্ত পানি কী করে সে বিষয়ে। তাবারীও বর্ণনাটি এনেছেন। তিরমিযী একে হাসান সহীহ গরীব বলেছেন। তাই এখানে কেবল এর উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। পরের আয়াতগুলো দৃশ্যটি এগিয়ে নেয়। ২২:২০ আয়াত বলে পানি কী গলায়, ২২:২১ আয়াত লোহার মুগুরের কথা বলে, আর ২২:২২ আয়াত বলে পালাতে চাওয়া প্রত্যেককে ফিরিয়ে দেওয়ার কথা। আর এর পরের ২২:২৩ আয়াত জবাব দেয় মুমিনদের দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarrel Decided Elsewhere",
          "bn": "বিবাদের রায় অন্য জায়গায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The men of Badr belong to history: a morning, a field, and a verse that names none of them. It gives no licence for hostility, contempt or harm toward any descendant of those men, any tribe, or any living person or community, the People of the Book of the second reading included. The verse describes a judgment that 22:17 places with Allah on the Day of Resurrection, and what He does there. It hands that judgment to no one on earth, and it makes no believer the one who cuts the garments.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। বদরের সেই মানুষেরা ইতিহাসের অংশ: একটা সকাল, একটা ময়দান, আর এমন আয়াত যা তাঁদের কারও নাম নেয় না। ওই মানুষগুলোর কোনো বংশধরের প্রতি, কোনো গোত্রের প্রতি, কিংবা জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের প্রতি শত্রুতা, অবজ্ঞা বা ক্ষতি করার কোনো অনুমতি এ আয়াত দেয় না। দ্বিতীয় ব্যাখ্যায় যে আহলে কিতাবের কথা এসেছে, তারাও এর বাইরে নয়। আয়াতটি এমন এক ফয়সালার বর্ণনা দেয়, যা ২২:১৭ আয়াত অনুযায়ী কিয়ামতের দিন আল্লাহর হাতে। দুনিয়ার কারও হাতে সেই ফয়সালা তুলে দেয় না, কোনো মুমিনকে পোশাক কাটার দায়িত্বও দেয় না।"
          },
          {
            "en": "What the verse does hand the reader is a question. Ibn Jurayj saw in the dispute every religion's certainty that it has more claim to Allah than the rest. The verse settles nothing by who argued best. It moves straight from the quarrel to what each side receives. Al-Qurtubi says 'Ali, speaking of kneeling first for the dispute, meant his duel that day: what he expected to bring before the Most Merciful was something he had done.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা একটা প্রশ্ন। ইবন জুরাইজ এই বিবাদে দেখেছিলেন প্রত্যেক ধর্মের নিশ্চয়তা যে আল্লাহর উপর তার দাবিই বাকিদের চেয়ে বেশি। কিন্তু কে ভালো তর্ক করল, তা দিয়ে আয়াত কিছুই মীমাংসা করে না। বিবাদের কথা বলেই সোজা চলে যায় কে কী পাবে সেই কথায়। কুরতুবী বলেন, বিবাদের জন্য সবার আগে হাঁটু গেড়ে বসার কথা বলে আলী (রাঃ) বুঝিয়েছিলেন সেদিনের দ্বন্দ্বযুদ্ধ। অর্থাৎ পরম দয়াময়ের সামনে তিনি যা নিয়ে যাওয়ার আশা করেছিলেন, তা ছিল তাঁর করা একটি কাজ।"
          },
          {
            "en": "That is the turn the verse asks of us. It is easy to argue about one's Lord, and easy to assume one already stands on the right side of the line. The verse puts the weight elsewhere: on faith that is lived and on the deeds that 22:23 names alongside it. Before I take my place in any argument about the truth, the better question is what I would bring to that judgment if it began today, and whether it would be a claim or a deed.",
            "bn": "আয়াত আমাদের কাছে এই বাঁকটাই চায়। নিজের রবকে নিয়ে তর্ক করা সহজ। এটা ধরে নেওয়াও সহজ যে আমি আগে থেকেই সঠিক পক্ষে দাঁড়িয়ে আছি। আয়াত ভারটা রাখে অন্য জায়গায়: এমন ঈমানে, যা জীবনে দেখা যায়, আর সেই আমলে, যার কথা ২২:২৩ আয়াত ঈমানের পাশাপাশি বলেছে। সত্য নিয়ে কোনো তর্কে নিজের জায়গা নেওয়ার আগে ভালো প্রশ্নটা হলো: সেই ফয়সালা যদি আজই শুরু হয়, আমি কী নিয়ে যাব? তা কি একটা দাবি, নাকি একটা আমল?"
          }
        ]
      }
    ]
  },
  "22:21": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Water",
          "bn": "পানির পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Wa lahum maqami'u min hadid: and for them are maqami' of iron. The verse is four words long and does not stand alone. It is the third link in a chain that begins at 22:19, where those who disbelieved are given garments cut from fire, with scalding water poured over their heads. Verse 22:20 carries that water inward, melting their insides and their skins. This verse adds the blow, and 22:22 says what the blow is for.",
            "bn": "ওয়া লাহুম মাকামি'উ মিন হাদীদ: আর তাদের জন্য আছে লোহার মাকামি'। আয়াতটি মাত্র চারটি শব্দের, তবে একা দাঁড়িয়ে নেই। এর শুরু ২২:১৯ আয়াতে, যেখানে কাফিরদের জন্য কাটা হয়েছে আগুনের পোশাক, আর মাথার উপর ঢালা হচ্ছে ফুটন্ত পানি। ২২:২০ আয়াত সেই পানিকে ভেতরে নিয়ে যায়, পেটের ভেতরের সবকিছু আর চামড়া গলিয়ে দেয়। এই শিকলের তৃতীয় কড়া আমাদের আয়াত। এখানে যোগ হলো আঘাত, আর সেই আঘাত কীসের জন্য, তা বলে ২২:২২।"
          },
          {
            "en": "Al-Muyassar reads 22:19 to 22:22 as one scene and sets it out in order. Garments of fire made for the disbelievers roast their bodies. Water at the furthest limit of heat is poured on their heads, goes down into their insides and melts what is there, until it reaches their skins. The angels strike them on their heads with hammers of iron. And whenever they try to leave the Fire, from the weight of their anguish, they are returned to it.",
            "bn": "মুয়াসসার ২২:১৯ থেকে ২২:২২ পর্যন্ত আয়াতগুলোকে একটি দৃশ্য হিসেবে পড়ে, আর ধাপে ধাপে সাজিয়ে দেয়। কাফিরদের জন্য বানানো আগুনের পোশাক তাদের শরীর ঝলসে দেয়। চরম উত্তপ্ত পানি তাদের মাথায় ঢালা হয়, নেমে যায় পেটের ভেতরে, সেখানে যা আছে গলিয়ে দেয়, শেষে পৌঁছায় চামড়া পর্যন্ত। ফেরেশতারা লোহার হাতুড়ি দিয়ে তাদের মাথায় আঘাত করে। আর কষ্টের ভারে যখনই তারা আগুন থেকে বেরোতে চায়, তাদের সেখানেই ফিরিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Root Without a Twin",
          "bn": "জোড়াহীন এক ধাতু"
        },
        "p": [
          {
            "en": "Maqami' is a plural. Al-Qurtubi gives its singular as miqma'a, and also miqma', and explains the verb: qama'tuhu, I struck him with it. In the Qur'anic morphology data this app uses, the root q-m-' occurs in the whole Qur'an only here, in this single word. There is no second verse to set beside it, which is one reason the commentators turn to the Arabic language itself, and one reason their descriptions of the object do not agree.",
            "bn": "মাকামি' বহুবচন। কুরতুবী এর একবচন বলেন মিকমা'আ, আবার মিকমা'ও বলা হয়। ক্রিয়াটিও তিনি বুঝিয়ে দেন: কামা'তুহু, অর্থাৎ আমি তাকে ওটা দিয়ে আঘাত করলাম। এই অ্যাপ যে শব্দতাত্ত্বিক তথ্য ব্যবহার করে, সে অনুযায়ী ক-ম-আ ধাতু গোটা কুরআনে শুধু এখানে, এই একটি শব্দে এসেছে। পাশে রেখে মিলিয়ে দেখার মতো দ্বিতীয় কোনো আয়াত নেই। তাফসীরকারেরা তাই আরবি ভাষার দিকেই ফিরে যান, আর জিনিসটির বর্ণনায় তাঁদের মধ্যে মিল হয় না।"
          },
          {
            "en": "Al-Qurtubi then gives the wider sense of the root. Qama'tuhu and aqma'tuhu mean the same: I overpowered him and humbled him, so he was subdued, fa-nqama'a. He adds a line from the philologist Ibn as-Sikkit: aqma'tu r-rajula 'anni, said when a man comes at you and you turn him back from yourself. The root therefore holds three things in one: a blow, a defeat, and a driving back. All three will meet again in the next verse.",
            "bn": "এরপর কুরতুবী ধাতুটির বড় অর্থটা দেন। কামা'তুহু আর আকমা'তুহু একই কথা: আমি তাকে পরাস্ত করলাম, অপদস্থ করলাম, ফলে সে দমে গেল, ফানকামা'আ। ভাষাবিদ ইবনুস সিক্কীতের একটি কথাও তিনি যোগ করেন: আকমা'তুর রাজুলা আন্নী, অর্থাৎ কেউ আপনার দিকে এগিয়ে এলে আপনি তাকে নিজের কাছ থেকে ফিরিয়ে দিলেন। এক ধাতুতে তাই তিনটি জিনিস একসঙ্গে বাঁধা: আঘাত, পরাজয় আর ফিরিয়ে দেওয়া। পরের আয়াতে এই তিনটিই আবার একত্র হবে।"
          },
          {
            "en": "Al-Qurtubi closes his entry with the reason for the name. After reporting a view that the maqami' are whips of fire, he says they were called so because they qama' the one who is struck, that is, they humble him. The name of the instrument already announces what it does. Al-Baghawi reaches the root by another road, quoting al-Layth: qama'tu ra'sahu, I struck his head, said when the blow is a violent one.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন নামের কারণ বলে। মাকামি' আগুনের চাবুক, এমন একটি মত উল্লেখ করার পর তিনি বলেন, এগুলোকে এ নাম দেওয়া হয়েছে কারণ এগুলো আঘাতপ্রাপ্তকে দমিয়ে দেয়, মানে অপদস্থ করে। হাতিয়ারের নামই বলে দিচ্ছে সে কী করে। বাগাভী অন্য পথে একই ধাতুতে পৌঁছান। তিনি লাইসের কথা আনেন: কামা'তু রা'সাহু, আমি তার মাথায় আঘাত করলাম। কথাটা বলা হয় যখন আঘাতটা হয় প্রচণ্ড।"
          }
        ]
      },
      {
        "h": {
          "en": "Goad, Hammer or Whip",
          "bn": "অঙ্কুশ, হাতুড়ি না চাবুক"
        },
        "p": [
          {
            "en": "What, then, is a miqma'a? The commentators offer several pictures and do not settle on one. Al-Qurtubi's first is that a miqma' is like the mihjan, the hooked staff with which an elephant is struck on the head. Then, under the word qila, it has been said, he gives a second: the maqami' are hammers, matariq, which are also called marazib. Then, again under qila, a third: they are whips of fire. He does not weigh these views against one another.",
            "bn": "তাহলে মিকমা'আ আসলে কী? তাফসীরকারেরা কয়েকটি ছবি দেন, কোনো একটিতে স্থির হন না। কুরতুবীর প্রথম কথা: মিকমা' হলো মিহজানের মতো, মাথা-বাঁকা সেই লাঠি যা দিয়ে হাতির মাথায় আঘাত করা হয়। তারপর 'কীলা', অর্থাৎ 'বলা হয়েছে' বলে তিনি দ্বিতীয় মত আনেন: মাকামি' হলো হাতুড়ি, মাতারিক, যাকে মারাযিবও বলে। আবার 'কীলা' বলে তৃতীয় মত: এগুলো আগুনের চাবুক। এই মতগুলোর কোনটি বেশি ভারী, তা তিনি মেপে দেখান না।"
          },
          {
            "en": "Al-Baghawi opens with whips, but of iron: siyat min hadid. He then cites al-Layth, for whom the miqma'a resembles the jurz of iron, a heavy club. Al-Muyassar names hammers, matariq of iron, as we saw. In the English of al-Jalalayn on quranx, they are rods for their heads to be beaten with. The commentary attributed to Ibn 'Abbas (RA), Tanwir al-Miqbas, calls them hot rods of iron with which they are struck on their heads.",
            "bn": "বাগাভী শুরু করেন চাবুক দিয়ে, তবে লোহার: সিয়াত মিন হাদীদ। এরপর তিনি লাইসের কথা আনেন, যাঁর মতে মিকমা'আ দেখতে লোহার জুরযের মতো, অর্থাৎ ভারী মুগুর। মুয়াসসার বলে হাতুড়ি, লোহার মাতারিক, যা আগেই দেখেছি। কুরআনএক্স সাইটে জালালাইনের ইংরেজি অনুবাদে এগুলো এমন দণ্ড, যা দিয়ে তাদের মাথায় পেটানো হবে। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বলে, এগুলো লোহার উত্তপ্ত দণ্ড, যা দিয়ে তাদের মাথায় আঘাত করা হবে।"
          },
          {
            "en": "So there are three families of meaning: a hooked goad, a hammer or heavy club, and a whip, of iron for al-Baghawi and of fire in one of al-Qurtubi's reports. The English used in this app says maces; the Bengali says mugur, a club. The verse itself fixes two things only: the maqami' are for them, and they are of iron. Beyond that the commentators differ, and the difference stays where they left it.",
            "bn": "অর্থের তাই তিনটি পরিবার: মাথা-বাঁকা অঙ্কুশ, হাতুড়ি বা ভারী মুগুর, আর চাবুক। বাগাভীর মতে সে চাবুক লোহার, কুরতুবীর উল্লেখ করা একটি মতে আগুনের। এই অ্যাপের ইংরেজি অনুবাদে আছে maces, বাংলায় মুগুর। আয়াত নিজে শুধু দুটি কথা স্থির করে দেয়: মাকামি' তাদের জন্য, আর তা লোহার তৈরি। এর বাইরে তাফসীরকারদের মধ্যে মতভেদ আছে, আর সেই মতভেদ যেখানে তাঁরা রেখে গেছেন, সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Held by the Keepers",
          "bn": "রক্ষী ফেরেশতাদের হাতে"
        },
        "p": [
          {
            "en": "The verse does not say who holds the maqami'. The commentators who name the holder agree on it: the angels set over the Fire. At-Tabari's whole comment on the verse is a single sentence. The keepers, al-khazana, strike their heads with them when they want to leave the Fire, until they send them back into it. Al-Muyassar likewise has the angels strike them on their heads, and al-Jalalayn's rendering, as we saw, also names the heads.",
            "bn": "মাকামি' কার হাতে থাকবে, আয়াত তা বলে না। যে তাফসীরকারেরা তা জানান, তাঁরা এ বিষয়ে একমত: জাহান্নামের দায়িত্বে থাকা ফেরেশতারা। এ আয়াতে তাবারীর গোটা আলোচনা একটিমাত্র বাক্য। রক্ষীরা, আল-খাযানা, জাহান্নাম থেকে বেরোতে চাইলে এগুলো দিয়ে তাদের মাথায় আঘাত করে, যতক্ষণ না তাদের ভেতরে ফিরিয়ে দেয়। মুয়াসসারেও ফেরেশতারা তাদের মাথায় আঘাত করে। জালালাইনের অনুবাদেও, যেমন দেখেছি, মাথার কথাই আছে।"
          },
          {
            "en": "As-Sa'di describes the hands. The maqami' are in the hand of the angels, al-ghilaz ash-shidad, the harsh and the stern, who strike them with them and subdue them. His two adjectives are the words of 66:6, where the believers are told to guard themselves and their families against a Fire over which stand angels, harsh and severe, who do not disobey Allah in what He commands them and do what they are commanded.",
            "bn": "সা'দী হাতগুলোর বর্ণনা দেন। মাকামি' থাকবে কঠোর ও রূঢ় ফেরেশতাদের হাতে, আল-গিলায আশ-শিদাদ। তারা এগুলো দিয়ে আঘাত করবে, তাদের দমিয়ে রাখবে। এ দুটি বিশেষণ হুবহু ৬৬:৬ আয়াতের শব্দ। সেখানে মু'মিনদের বলা হয়েছে নিজেদের ও পরিবারকে এমন আগুন থেকে বাঁচাতে, যার উপর মোতায়েন আছে কঠোর, রূঢ় ফেরেশতারা। আল্লাহ যা আদেশ করেন তারা তা অমান্য করে না, আর যা করতে বলা হয় তা-ই করে।"
          },
          {
            "en": "That last clause shapes how the scene is read. The blows are not cruelty let loose; they are carried out by servants who do only what they are commanded. On 22:22 al-Baghawi calls the strikers az-zabaniya, and al-Qurtubi says the keepers return the people of the Fire with the maqami'. In every account fetched here the hand is an angel's, and the command behind it is Allah's.",
            "bn": "শেষ কথাটি দৃশ্যটি পড়ার ধরন ঠিক করে দেয়। এই আঘাত লাগামছাড়া নিষ্ঠুরতা নয়। যারা আঘাত করছে, তারা কেবল সেটুকুই করে যা তাদের আদেশ করা হয়। ২২:২২ আয়াতে বাগাভী আঘাতকারীদের বলেন যাবানিয়া, আর কুরতুবী বলেন রক্ষীরা মাকামি' দিয়ে জাহান্নামবাসীদের ফিরিয়ে দেয়। এখানে আনা প্রতিটি বর্ণনায় হাতটি ফেরেশতার, আর তার পেছনের আদেশ আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Driven Back From the Rim",
          "bn": "কিনারা থেকে আবার ভেতরে"
        },
        "p": [
          {
            "en": "Verse 22:22 says what the blows are for: every time they want to get out of it, from anguish, they are returned to it. At-Tabari, on that verse, adds a picture he introduces with wa-qad dhukira, it has been mentioned. They try to leave when Hell surges and throws those in it up to its highest gates. They want to get out, and the keepers return them with the maqami', saying to them as they strike: taste the punishment of burning.",
            "bn": "আঘাতগুলো কীসের জন্য, তা বলে ২২:২২: যন্ত্রণায় যখনই তারা সেখান থেকে বেরোতে চায়, তাদের সেখানেই ফিরিয়ে দেওয়া হয়। ওই আয়াতে তাবারী একটি ছবি যোগ করেন, শুরু করেন 'ওয়া কাদ যুকিরা' বলে, অর্থাৎ 'উল্লেখ করা হয়েছে'। জাহান্নাম যখন উথলে ওঠে আর ভেতরের লোকদের ছুড়ে দেয় তার সবচেয়ে উঁচু দরজাগুলোর কাছে, তখন তারা বেরোতে চায়। রক্ষীরা মাকামি' দিয়ে তাদের ফিরিয়ে দেয়, আর আঘাত করতে করতে বলে: দহনের শাস্তি আস্বাদন কর।"
          },
          {
            "en": "Al-Qurtubi, on 22:22, gives the same picture in the name of Abu Zabyan and adds a second view: when their anguish grows severe they flee, and whoever of them reaches its edge, the angels return to it with the maqami'. Al-Baghawi gives the scene too, under the words fi t-tafsir, in the commentary, adding that the struck fall back down for seventy autumns. None of the three raises this picture to the Prophet ﷺ.",
            "bn": "২২:২২ আয়াতে কুরতুবী একই ছবি আনেন আবু যাবইয়ানের নামে, সঙ্গে দেন আরেকটি মত: কষ্ট তীব্র হলে তারা পালাতে চায়, আর তাদের কেউ কিনারা পর্যন্ত পৌঁছে গেলে ফেরেশতারা মাকামি' দিয়ে তাকে আবার ভেতরে ফিরিয়ে দেয়। বাগাভীও দৃশ্যটি আনেন 'ফিত তাফসীর', অর্থাৎ 'তাফসীরে আছে' বলে। তিনি যোগ করেন, আঘাত খেয়ে তারা সত্তর খারীফ, অর্থাৎ সত্তর বছর ধরে নিচে পড়তে থাকে। এই তিনজনের কেউই ছবিটিকে নবী ﷺ-এর বাণী হিসেবে উল্লেখ করেননি।"
          },
          {
            "en": "Ibn Kathir, on 22:22, quotes al-Fudayl ibn 'Iyad, who swears that they have no hope of getting out: the feet are shackled and the hands are bound, but the flames lift them and the maqami' send them back. Read this way, the rising is the Fire's own surge rather than an escape, and the maqami' answer it. Either way the two verses make one movement, up, struck, and down again, and no step in it ends in a way out.",
            "bn": "২২:২২ আয়াতে ইবন কাসীর ফুদাইল ইবন ইয়াদের কথা আনেন। ফুদাইল কসম করে বলেন, বেরোনোর কোনো আশা তারা করে না। পা শিকলে বাঁধা, হাত বাঁধা, কিন্তু আগুনের শিখা তাদের উপরে তুলে আনে, আর মাকামি' আবার নিচে পাঠিয়ে দেয়। এভাবে পড়লে উপরে ওঠাটা পালানোর চেষ্টা নয়, আগুনেরই উথলে ওঠা, আর মাকামি' তার জবাব। যেভাবেই পড়ি, দুই আয়াত মিলে একটিই চলন: উপরে ওঠা, আঘাত, আবার নিচে। এর কোনো ধাপই বেরোনোর পথে গিয়ে শেষ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Around the Maces",
          "bn": "মুগুর ঘিরে যত বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir cites Ibn 'Abbas (RA) on this verse: they will be struck with them, every limb will fall away on its own, and they will cry out for destruction, yad'una bi-th-thubur. Ibn Kathir gives no chain for it here. It is a Companion's description of the scene, not a saying of the Prophet ﷺ, and it is reported as his words alone. It fits the root's sense of a blow that breaks and humbles.",
            "bn": "এ আয়াতে ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: এগুলো দিয়ে তাদের আঘাত করা হবে, প্রতিটি অঙ্গ আলাদা হয়ে খসে পড়বে, আর তারা ধ্বংস ডেকে চিৎকার করবে, ইয়াদ'ঊনা বিস সুবূর। এখানে ইবন কাসীর এর কোনো সনদ দেননি। এটি একজন সাহাবীর দেওয়া দৃশ্যের বর্ণনা, নবী ﷺ-এর বাণী নয়, তাই তা আনা হলো শুধু তাঁরই কথা হিসেবে। ভাঙে আর অপদস্থ করে এমন আঘাতের যে অর্থ ধাতুতে আছে, কথাটি তার সঙ্গে মিলে যায়।"
          },
          {
            "en": "Ibn Kathir also relays two reports from the Musnad of Imam Ahmad, both through Ibn Lahi'a from Darraj from Abu l-Haytham from Abu Sa'id al-Khudri (RA), raised to the Prophet ﷺ. One concerns the weight of a single iron miqma'; the other, what its blow would do to a mountain. Ibn Kathir gives neither a grading, so this article names them and builds nothing on what they say.",
            "bn": "ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আরও দুটি বর্ণনা আনেন। দুটিই এসেছে ইবন লাহীআ, তিনি দাররাজ থেকে, তিনি আবুল হাইসাম থেকে, তিনি আবু সাঈদ খুদরী (রাঃ) থেকে, নবী ﷺ পর্যন্ত পৌঁছানো সূত্রে। একটির বিষয় লোহার একটিমাত্র মিকমা'-এর ওজন, অন্যটির বিষয় এর আঘাতে একটি পাহাড়ের কী হতো। ইবন কাসীর কোনোটির মান উল্লেখ করেননি। তাই এ প্রবন্ধ শুধু এদের উল্লেখ করছে, এদের বক্তব্যের উপর কিছুই দাঁড় করাচ্ছে না।"
          },
          {
            "en": "Al-Baghawi carries the first of these under the words fi l-khabar, in the report, with no chain and no collector named. Al-Qurtubi has a different report, introduced only as fi l-hadith, about what each keeper of Hell holds, with no source given. Neither is graded where it is cited, so both stay as mentions. No commentary fetched for this verse attaches a sound hadith to it. A report from Abu Hurayrah (RA) on the scalding water belongs to 22:20, not here.",
            "bn": "প্রথম বর্ণনাটি বাগাভী আনেন 'ফিল খাবার', অর্থাৎ 'বর্ণনায় আছে' বলে, কোনো সনদ বা সংকলকের নাম ছাড়া। কুরতুবী আনেন ভিন্ন একটি বর্ণনা, শুধু 'ফিল হাদীস' বলে। তার বিষয় জাহান্নামের প্রত্যেক রক্ষীর হাতে কী থাকে, কিন্তু কোনো উৎস তিনি জানান না। যেখানে এগুলো এসেছে, সেখানে কোনোটির মান বলা নেই, তাই দুটিই শুধু উল্লেখ হিসেবে থাকল। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ফুটন্ত পানি নিয়ে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আছে, তবে সেটি ২২:২০ আয়াতের, এখানকার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Humbled in Word and Deed",
          "bn": "কথায় ও কাজে অপমান"
        },
        "p": [
          {
            "en": "The root's sense of humbling runs through the passage. Ibn Kathir, closing his comment on 22:22, sets its last words, taste the punishment of burning, beside 32:20, where the defiantly disobedient are returned to the Fire and told: taste the punishment of the Fire which you used to deny. The meaning, he says, is that they are humiliated by the punishment in word and in deed. As-Sa'di likewise calls the words of 22:22 a rebuke, tawbikh.",
            "bn": "অপদস্থ করার যে অর্থ ধাতুটিতে আছে, তা পুরো অংশ জুড়ে চলে। ২২:২২ আয়াতের আলোচনা শেষে ইবন কাসীর এর শেষ কথা, দহনের শাস্তি আস্বাদন কর, পাশে রাখেন ৩২:২০ আয়াতের। সেখানে পাপাচারীদের আগুনে ফিরিয়ে দেওয়া হয়, আর বলা হয়: যে আগুনকে তোমরা মিথ্যা বলতে, তার শাস্তি আস্বাদন কর। ইবন কাসীর বলেন, এর অর্থ শাস্তির মাধ্যমে কথায় ও কাজে তাদের অপমান করা হয়। সা'দীও ২২:২২ আয়াতের কথাটিকে বলেন তিরস্কার, তাওবীখ।"
          },
          {
            "en": "The blow is the deed and the taunt is the word. Three verses earlier the sura has already said where such an end comes from: wa man yuhini llahu fa-ma lahu min mukrim, and he whom Allah humiliates, for him there is no bestower of honour (22:18). Whoever Allah abases, no one can raise. The maqami', whose very name means to subdue and to humble, give that verse a shape, and 22:22 gives it a voice.",
            "bn": "আঘাত হলো কাজ, আর তিরস্কার হলো কথা। এমন পরিণতির উৎস কোথায়, তিনটি আয়াত আগেই সূরাটি তা বলে দিয়েছে: ওয়া মাই ইউহিনিল্লাহু ফামা লাহূ মিম মুকরিম, আল্লাহ যাকে লাঞ্ছিত করেন, তাকে সম্মান দেওয়ার কেউ নেই (২২:১৮)। আল্লাহ যাকে নিচে নামান, তাকে কেউ তুলতে পারে না। মাকামি' শব্দের নামেই আছে দমন আর অপদস্থ করার অর্থ। ওই আয়াতের কথাকে মাকামি' দেয় একটি আকার, আর ২২:২২ দেয় তার কণ্ঠ।"
          },
          {
            "en": "The same sura drew its portrait of the arrogant disputer in 22:8 and 22:9: one who argues about Allah without knowledge, guidance or an enlightening book, twisting his neck in pride. Of him Allah says: for him in the world is disgrace, and We will make him taste on the Day of Resurrection 'adhab al-hariq, the punishment of burning, the very words that close 22:22. The neck turned in pride and the head struck with iron belong to one sura.",
            "bn": "অহংকারী তর্কবাজের ছবি এই সূরাই এঁকেছে ২২:৮ ও ২২:৯ আয়াতে। জ্ঞান, পথনির্দেশ বা আলো দেয় এমন কিতাব ছাড়াই সে আল্লাহকে নিয়ে তর্ক করে, অহংকারে ঘাড় বাঁকিয়ে রাখে। তার সম্পর্কে আল্লাহ বলেন: দুনিয়ায় তার জন্য লাঞ্ছনা, আর কিয়ামাতের দিন আমি তাকে আস্বাদন করাব আযাবুল হারীক, দহনের শাস্তি। ২২:২২ আয়াত শেষ হয় ঠিক এই শব্দগুলো দিয়েই। অহংকারে ফেরানো ঘাড় আর লোহায় আঘাত পাওয়া মাথা, দুটিই একই সূরার ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Iron Given, Iron Turned",
          "bn": "দানের লোহা, শাস্তির লোহা"
        },
        "p": [
          {
            "en": "Iron appears elsewhere in the Qur'an as a gift. Allah sent it down, wherein is great might and benefits for the people (57:25). He made it pliable for Dawud (AS) (34:10). Dhul-Qarnayn built his barrier from its bars (18:96). Here the same metal is named once more, now in the hands of the keepers of the Fire. The metal does not change; what changes is whom it serves.",
            "bn": "কুরআনের অন্য জায়গায় লোহা এসেছে দান হিসেবে। আল্লাহ তা নাজিল করেছেন, যাতে আছে প্রচণ্ড শক্তি আর মানুষের জন্য নানা উপকার (৫৭:২৫)। দাঊদ (আঃ)-এর জন্য তিনি লোহা নরম করে দিয়েছিলেন (৩৪:১০)। যুলকারনাইন লোহার পাত দিয়ে প্রাচীর গড়েছিলেন (১৮:৯৬)। এখানে সেই একই ধাতুর নাম আবার এল, এবার জাহান্নামের রক্ষীদের হাতে। ধাতু বদলায় না, বদলায় সে কার কাজে লাগছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the punishment in the Fire of those who disbelieved, the one side of the dispute named in 22:19. It licenses nothing against any living person or community. It hands no one a maqma' in this world, and no reader knows anyone's end. While a person lives, the door of return to Allah stays open, to them and to us, and the verse is no warrant to treat anyone as already in the Fire.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে তা-ই বর্ণনা করে: ২২:১৯ আয়াতে উল্লেখিত বিবাদের একটি পক্ষ, যারা কুফরি করেছে, জাহান্নামে তাদের শাস্তি। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এ দুনিয়ায় কারও হাতে এটি মাকামি' তুলে দেয় না, আর কারও শেষ পরিণতি কোনো পাঠক জানেন না। মানুষ যতদিন বেঁচে থাকে, আল্লাহর দিকে ফেরার দরজা খোলা থাকে, তাদের জন্যও, আমাদের জন্যও। কাউকে আগেভাগেই জাহান্নামি ধরে নেওয়ার কোনো সনদ এ আয়াত নয়।"
          },
          {
            "en": "The verse is told now so that it need not be met then. Its reader is meant to be moved toward Allah, toward repentance, and toward the other side of the dispute, which al-Baghawi, relaying the grammarian az-Zajjaj, finds in the very next verse, 22:23. A warning that sends a person back to his Lord has done its work. The commentators' many pictures of the maqami' all serve that end: that the hearer turns while turning is still possible.",
            "bn": "আয়াতটি এখন শোনানো হচ্ছে, যাতে সেদিন এর মুখোমুখি হতে না হয়। পাঠককে নাড়া দেওয়াই এর উদ্দেশ্য: আল্লাহর দিকে, তওবার দিকে, আর বিবাদের সেই অন্য পক্ষের দিকে, ব্যাকরণবিদ যাজ্জাজের কথা এনে বাগাভী যাকে খুঁজে পান ঠিক পরের আয়াতে, ২২:২৩। যে সতর্কবাণী মানুষকে তার রবের কাছে ফিরিয়ে আনে, সে তার কাজ করে ফেলেছে। মাকামি' নিয়ে তাফসীরকারদের নানা ছবি সেই একটি লক্ষ্যেই: যে শোনে, সে যেন ফেরার সুযোগ থাকতে থাকতেই ফিরে আসে।"
          }
        ]
      }
    ]
  },
  "22:23": {
    "sections": [
      {
        "h": {
          "en": "The Answer to the Fire",
          "bn": "আগুনের কথার জবাব"
        },
        "p": [
          {
            "en": "Four verses before this, the sūrah drew two adversaries who disputed about their Lord, and it settled the first of them first. For those who disbelieved, garments were cut from fire, scalding water was poured over their heads, and iron maces waited (22:19 to 22:22). Ibn Kathir and al-Qurtubi both read this verse as the deliberate turn to the second adversary: once the state of the people of the Fire had been described, Allah describes the state of the people of the Garden. The sentence is built as a reply.",
            "bn": "এর চার আয়াত আগে সূরাটি দুই বিবাদী পক্ষের ছবি এঁকেছিল, যারা নিজেদের রবকে নিয়ে বিতর্ক করেছিল। আর প্রথম পক্ষের ফয়সালা শুনিয়েছিল আগে। যারা কুফরি করল, তাদের জন্য কাটা হলো আগুনের পোশাক, মাথার উপর ঢালা হলো ফুটন্ত পানি, অপেক্ষায় রইল লোহার মুগুর (২২:১৯ থেকে ২২:২২)। ইবন কাসীর ও কুরতুবী দুজনেই এ আয়াতকে পড়েন দ্বিতীয় পক্ষের দিকে ইচ্ছাকৃত মোড় হিসেবে। জাহান্নামীদের অবস্থা বলা শেষ হতেই আল্লাহ জান্নাতীদের অবস্থা বলেন। বাক্যটাই গড়া হয়েছে জবাবের ঢঙে।"
          },
          {
            "en": "A word of care belongs here, at the single point where the two sides touch. The verse tells what belief and its reward are, and what disbelief and its end are; it hands no reader a weapon against any living person or community. No person on earth is assigned to either group by this āyah. The weight of the passage is not on the fire it leaves behind but on the garden it now opens, and that is where the rest of these lines will stay.",
            "bn": "এখানে, যেখানে দুই পক্ষের কথা এসে মেলে, একটু সাবধানে একটা কথা বলা দরকার। আয়াত বলে দেয় ঈমান কী আর তার প্রতিদান কী, কুফর কী আর তার পরিণতি কী। কিন্তু কোনো পাঠকের হাতে জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে অস্ত্র তুলে দেয় না। এ আয়াত দিয়ে দুনিয়ার কাউকে এ দুই দলের কোনোটিতে বসিয়ে দেওয়া যায় না। অনুচ্ছেদের ভার পেছনে ফেলে আসা আগুনের উপর নয়, সামনে খুলে যাওয়া জান্নাতের উপর। এ লেখার বাকি অংশও সেখানেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Admitted by Allah Himself",
          "bn": "আল্লাহ নিজেই প্রবেশ করান"
        },
        "p": [
          {
            "en": "Inna Allāha yudkhilu: indeed, Allah will admit. At-Tabari unfolds who is meant: those who believed in Allah and His Messenger and obeyed the two of them through the righteous deeds Allah commanded, and He admits them to everlasting gardens. Belief is never left standing alone in the verse; it is bound to ʿamilū al-ṣāliḥāt, and did righteous deeds. The reward is not earned as wages are earned, for the verb is His, He admits, yet neither is it promised to a bare claim of faith that never moved a hand.",
            "bn": "ইন্নাল্লাহা ইউদখিলু: নিশ্চয় আল্লাহ প্রবেশ করাবেন। কারা এরা, তাবারী তা খুলে বলেন: যারা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান এনেছে, আর আল্লাহর আদেশ করা সৎকাজ করে দুজনেরই আনুগত্য করেছে, তাদের তিনি প্রবেশ করাবেন চিরস্থায়ী জান্নাতে। এ আয়াতে ঈমান কখনো একা আসে না; তার সঙ্গে জুড়ে আছে ‘আমিলুস সালিহাত’, অর্থাৎ সৎকাজ করা। প্রতিদানটা মজুরির মতো কামাই করা নয়, কারণ ক্রিয়াটি তাঁর: তিনিই প্রবেশ করান। আবার এমন মুখসর্বস্ব ঈমানের জন্যও এ প্রতিশ্রুতি নয়, যা কোনোদিন হাত দিয়ে একটা আমলও করায়নি।"
          },
          {
            "en": "As-Sa'di draws the boundary tighter. This description, he says, is true of none but the Muslims, who believed in all the Books and all the Messengers rather than some and not others. The point matters, because the same sūrah has just listed many communities who dispute about God (22:17). The Garden here is not thrown open to every party in that dispute; it is named for a faith that accepted the whole of what God sent, and then lived it.",
            "bn": "সাদী সীমাটা আরও স্পষ্ট করে টানেন। তাঁর মতে এ বর্ণনা কেবল মুসলিমদের বেলায়ই খাটে, যারা কিছু কিতাব আর কিছু রাসূলের প্রতি নয়, সব কিতাব আর সব রাসূলের প্রতি ঈমান এনেছে। কথাটা গুরুত্বপূর্ণ, কারণ এই সূরাই একটু আগে আল্লাহকে নিয়ে বিবাদে জড়ানো বহু জনগোষ্ঠীর নাম গুনিয়েছে (২২:১৭)। জান্নাত এখানে সেই বিবাদের সব পক্ষের জন্য খুলে দেওয়া হয়নি। এর কথা বলা হয়েছে এমন ঈমানের জন্য, যা আল্লাহর পাঠানো সবকিছু মেনে নিয়েছে, তারপর সে অনুযায়ী জীবন চালিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens the Rivers Cross",
          "bn": "যে বাগানে নদী বয়"
        },
        "p": [
          {
            "en": "Jannātin tajrī min taḥtihā al-anhār: gardens beneath which the rivers run. Ibn Kathir will not let the phrase stay flat. The rivers, he says, cut through the garden's every quarter and side, beneath its trees and beneath its palaces, and the people there turn them wherever and however they wish. The water is no fixed canal to be admired from a bank; it answers to those who live among it. Al-Muyassar adds that this is a bliss whose delight does not end.",
            "bn": "জান্নাতিন তাজরী মিন তাহতিহাল আনহার: এমন বাগান, যার নিচ দিয়ে নদী বয়ে যায়। ইবন কাসীর কথাটাকে সাদামাটা থাকতে দেন না। তিনি বলেন, নদীগুলো বাগানের প্রতিটি কোণ আর প্রতিটি দিক দিয়ে বয়ে যায়, গাছের নিচ দিয়ে, প্রাসাদের নিচ দিয়ে। আর সেখানকার বাসিন্দারা যেদিকে চায়, যেভাবে চায়, সেগুলোকে ঘুরিয়ে নেয়। এ পানি তীরে দাঁড়িয়ে দেখার মতো কোনো বাঁধা খাল নয়; যারা তার মাঝে থাকে, পানি চলে তাদের ইচ্ছামতো। মুয়াসসার যোগ করেন, এ এমন সুখ, যার আনন্দ কখনো ফুরায় না।"
          },
          {
            "en": "As-Sa'di reads the single word gardens as a container for far more than trees. Under it he gathers the kinds of delicious food the gardens hold, and he names the flowing rivers by their kinds: rivers of water, of milk, of honey, and of wine. So the opening clause is not only scenery. It is the first of a series of gifts the verse will pile up, and the tafsir hears in gardens an invitation to imagine the table, not merely the view from beside it.",
            "bn": "সাদীর কাছে ‘জান্নাত’ শব্দটি শুধু গাছপালার নাম নয়, এর ভেতরে আছে আরও অনেক কিছু। এই এক শব্দের মধ্যেই তিনি ধরেন জান্নাতের নানা স্বাদের খাবার। আর বয়ে চলা নদীগুলোর রকমও তিনি গুনিয়ে দেন: পানির নদী, দুধের নদী, মধুর নদী আর শরাবের নদী। তাই শুরুর কথাটা কেবল দৃশ্যের বর্ণনা নয়। আয়াত একের পর এক যে উপহার সাজাবে, এ তার প্রথমটি। তাফসীর ‘জান্নাত’ শব্দে শুনতে পায় দস্তরখানটা কল্পনা করার ডাক, শুধু পাশে দাঁড়িয়ে দৃশ্য দেখার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bracelets on the Believer's Arm",
          "bn": "মুমিনের হাতে কাঁকন"
        },
        "p": [
          {
            "en": "Yuḥallawna fīhā min asāwira min dhahabin wa-luʾluʾā: they are adorned there with bracelets of gold and pearl. Ibn Kathir places the bracelets on their arms, and he links the adornment to a report he calls agreed upon, that the jewellery of the believer will reach as far as the water of his wuḍūʾ once reached. Al-Qurtubi notes that asāwir is the plural of siwār, a bracelet, and pauses on the fact that kings of this world wore bracelets and crowns as marks of rank.",
            "bn": "ইউহাল্লাওনা ফীহা মিন আসাওয়িরা মিন যাহাবিন ওয়া লু'লু'আ: সেখানে তাদের সাজানো হবে সোনা আর মুক্তার কাঁকনে। ইবন কাসীর বলেন, কাঁকনগুলো থাকবে তাদের হাতে। এই সাজের সঙ্গে তিনি জুড়ে দেন একটি বর্ণনা, যাকে তিনি মুত্তাফাকুন আলাইহি বলেছেন: মু'মিনের গয়না পৌঁছাবে ততদূর, যতদূর দুনিয়ায় তার অজুর পানি পৌঁছাত। কুরতুবী জানান, ‘আসাওয়ির’ শব্দটি ‘সিওয়ার’ অর্থাৎ কাঁকনের বহুবচন। তিনি এ কথাও মনে করিয়ে দেন যে দুনিয়ার বাদশাহরা পদমর্যাদার চিহ্ন হিসেবে কাঁকন আর মুকুট পরতেন।"
          },
          {
            "en": "From that, al-Qurtubi passes on the commentators' picture: no dweller of the Garden is without three bracelets on the hand, one of gold, one of silver, and one of pearl. He reconciles the verses, for this āyah and Sūrah Fāṭir name gold, while Sūrah al-Insān names silver (76:21). Both as-Sa'di and al-Muyassar are careful to say the adornment is for the men and the women alike; the gold is not the women's share and the silver the men's, a division al-Qurtubi weighs and rejects as unsupported by the text.",
            "bn": "এরপর কুরতুবী তাফসীরকারদের আঁকা ছবিটা তুলে ধরেন: জান্নাতের কোনো বাসিন্দার হাতই তিনটি কাঁকন ছাড়া থাকবে না, একটি সোনার, একটি রুপার আর একটি মুক্তার। তিনি আয়াতগুলোর মধ্যে মিল দেখান, কারণ এই আয়াত আর সূরা ফাতির বলে সোনার কথা, আর সূরা ইনসান বলে রুপার কথা (৭৬:২১)। সাদী আর মুয়াসসার দুজনেই সাবধানে বলে দেন, এ সাজ পুরুষ আর নারী দুজনেরই। সোনা নারীদের ভাগ আর রুপা পুরুষদের, এমন ভাগাভাগিও নয়। কুরতুবী এ মত যাচাই করে নাকচ করেছেন, কারণ আয়াতে এর কোনো ভিত্তি নেই।"
          },
          {
            "en": "There is even a small matter of reading here. At-Tabari and al-Baghawi both record that the word for pearl, wa-luʾluʾā, was recited in two ways, one placing it in the accusative and one in the genitive, and that the reciters differed over the extra alif written in the codices. At-Tabari's verdict is that both are well-known, sound readings carried by scholars of recitation, identical in meaning, so a reader is correct with either. The difference touches the grammar, never the pearl itself.",
            "bn": "এখানে কিরাআতের একটা ছোট্ট বিষয়ও আছে। তাবারী আর বাগভী দুজনেই জানান, মুক্তার শব্দ ‘লু'লু'আ’ দুইভাবে পড়া হয়েছে: একটিতে নাসব দিয়ে, আরেকটিতে জার দিয়ে। মুসহাফে লেখা বাড়তি আলিফটি নিয়েও ক্বারীদের মধ্যে মতভেদ হয়েছে। তাবারীর সিদ্ধান্ত: দুটোই প্রসিদ্ধ ও বিশুদ্ধ কিরাআত, কিরাআতের আলিমরা দুটোই বর্ণনা করে এসেছেন, আর অর্থও এক। তাই যেটিতেই পড়ুন, ঠিক আছে। তফাতটা ব্যাকরণে, মুক্তায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Men Wear Bracelets",
          "bn": "পুরুষের হাতে কেন কাঁকন"
        },
        "p": [
          {
            "en": "A reader may stumble on the picture of grown men wearing bracelets, since in this world they are counted as women's ornament. Ma'arif al-Qur'an meets the objection head on. Down the ages, it says, monarchs have decked themselves in costly jewellery, crowns and bracelets as emblems of might and wealth; the bracelet on a king's arm signals rank, not vanity. So when men are admitted to the Garden wearing bracelets, they wear them exactly as a crown is worn, as a token of honour and of favour from God.",
            "bn": "পুরুষের হাতে কাঁকনের ছবি দেখে পাঠক থমকে যেতে পারেন, কারণ দুনিয়ায় কাঁকন মেয়েদের গয়না বলেই গণ্য। মাআরিফুল কুরআন এ আপত্তির জবাব দেয় সরাসরি। তার কথা হলো, যুগে যুগে বাদশাহরা ক্ষমতা আর ঐশ্বর্যের প্রতীক হিসেবে দামি গয়না, মুকুট আর কাঁকন পরে এসেছেন। বাদশাহর হাতের কাঁকন শৌখিনতা নয়, পদমর্যাদার চিহ্ন। তাই পুরুষেরা যখন কাঁকন পরে জান্নাতে প্রবেশ করবেন, তা পরবেন ঠিক যেভাবে মুকুট পরা হয়: সম্মান আর আল্লাহর অনুগ্রহের নিশানা হিসেবে।"
          },
          {
            "en": "Ma'arif fastens the point to a remembered event. Surāqah ibn Mālik (raḍiyallāhu ʿanhu) once rode out to seize the Prophet ﷺ on the road to Madinah, and his horse sank in the sand; when he begged for rescue and was freed by the Prophet's prayer, he was promised the bracelets of the emperor of Persia. Later, under the caliphate of ʿUmar (raḍiyallāhu ʿanhu), Persia fell, the emperor's bracelets reached Madinah among the spoils, and Surāqah came forward and received them. A king's bracelets, once a distant promise, laid in a Bedouin's hands.",
            "bn": "মাআরিফ কথাটা জুড়ে দেয় এক স্মরণীয় ঘটনার সঙ্গে। মদীনার পথে নবী ﷺ-কে ধরতে একবার ঘোড়া ছুটিয়েছিলেন সুরাকা ইবন মালিক (রাঃ)। তাঁর ঘোড়া বালিতে দেবে গেল। তিনি রক্ষা চাইলেন, নবী ﷺ-এর দোয়ায় ছাড়া পেলেন, আর তাঁকে পারস্য-সম্রাটের কাঁকনের ওয়াদা দেওয়া হলো। পরে উমর (রাঃ)-এর খিলাফতকালে পারস্যের পতন হলো। গনিমতের মালের সঙ্গে সম্রাটের সেই কাঁকন এসে পৌঁছাল মদীনায়, আর সুরাকা এগিয়ে এসে তা গ্রহণ করলেন। একদিন যা ছিল দূরের এক ওয়াদা, বাদশাহর সেই কাঁকন উঠল এক বেদুইনের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Garments Woven of Silk",
          "bn": "রেশমে গড়া পোশাক"
        },
        "p": [
          {
            "en": "Wa-libāsuhum fīhā ḥarīr: and their garment there is silk. At-Tabari reads libās closely as the clothing that lies against the skin, so the silk is not an outer show but what touches the body. Ibn Kathir names its kinds, sundus and istabraq, fine and heavy silk shot with gold, and he sets the picture directly against the garments cut from fire that the disbelievers wear. He cites the promise elsewhere that they are clothed in green silk and given a pure drink (76:21 and 76:22).",
            "bn": "ওয়া লিবাসুহুম ফীহা হারীর: আর সেখানে তাদের পোশাক রেশমের। তাবারী ‘লিবাস’ শব্দটিকে খুঁটিয়ে দেখেন: এ সেই কাপড়, যা গায়ের চামড়া ছুঁয়ে থাকে। তাই রেশম এখানে বাইরের দেখানো সাজ নয়, শরীরের সঙ্গে লেগে থাকা কাপড়। ইবন কাসীর এর রকমও বলে দেন: ‘সুন্দুস’ আর ‘ইসতাবরাক’, সোনার সুতোয় বোনা পাতলা আর ভারী রেশম। আর এ ছবিকে তিনি সরাসরি দাঁড় করান কাফিরদের গায়ে চড়ানো আগুনের পোশাকের বিপরীতে। অন্য জায়গার সেই ওয়াদাও তিনি উল্লেখ করেন: তাদের পরানো হবে সবুজ রেশম, আর পান করানো হবে পবিত্র পানীয় (৭৬:২১ ও ৭৬:২২)।"
          },
          {
            "en": "Al-Qurtubi widens libās past the shirt. Everything they wear and use, he says, their bedding and their clothes and their hangings, is silk, and it is far finer than anything of the kind in this world. Ma'arif al-Qur'an presses the same warning against imagining it too cheaply: the silk of the Garden and the silk we know share only their name, for in quality there is no comparison between the two. The word is borrowed from earth only because we have no other word to reach for.",
            "bn": "কুরতুবী ‘লিবাস’-কে জামার গণ্ডি ছাড়িয়ে নিয়ে যান। তাঁর কথায়, তারা যা পরে আর যা ব্যবহার করে, বিছানা, পোশাক, পর্দা, সবই রেশমের। আর দুনিয়ার এমন যেকোনো জিনিসের চেয়ে তা বহু গুণ সূক্ষ্ম। মাআরিফুল কুরআনও একই সতর্কতা দেয়, যেন আমরা একে সস্তা করে না ভাবি: জান্নাতের রেশম আর আমাদের চেনা রেশমের মধ্যে মিল শুধু নামে; গুণে দুইয়ের কোনো তুলনাই হয় না। শব্দটা দুনিয়া থেকে ধার করা, কারণ এ ছাড়া আমাদের হাতে আর কোনো শব্দ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden Here, Worn There",
          "bn": "এখানে নিষিদ্ধ, ওখানে প্রাপ্য"
        },
        "p": [
          {
            "en": "Al-Baghawi points to the sharp edge of the gift: the silk given so freely there is the very cloth whose wearing was forbidden to men here. The clearest word on this is a report Ḥudhayfah (raḍiyallāhu ʿanhu) carried. In Ṣaḥīḥ al-Bukhari (5426), by way of ʿAbd al-Raḥmān ibn Abī Laylā, the Prophet ﷺ said: \"Do not wear silk or brocade, and do not drink in vessels of gold and silver, nor eat from plates of them, for they are for the disbelievers in this world and for you in the Hereafter.\" Bukhari entered it among the sound reports of his Ṣaḥīḥ.",
            "bn": "বাগভী এ উপহারের ভেতরের তীক্ষ্ণ দিকটা দেখিয়ে দেন: যে রেশম সেখানে এত অবাধে দেওয়া হবে, এখানে পুরুষের জন্য সেটাই পরা নিষিদ্ধ ছিল। এ বিষয়ে সবচেয়ে স্পষ্ট কথা আছে হুযাইফা (রাঃ)-এর বর্ণিত একটি হাদিসে। সহীহ বুখারীতে (৫৪২৬) আব্দুর রহমান ইবন আবি লাইলার সূত্রে বর্ণিত, নবী ﷺ বলেছেন: ‘তোমরা রেশম আর মোটা রেশমি কাপড় পরো না, সোনা-রুপার পাত্রে পান কোরো না, আর সেগুলোর থালায় খেয়ো না, কারণ এসব দুনিয়ায় কাফিরদের জন্য আর আখিরাতে তোমাদের জন্য।’ বুখারী হাদিসটি রেখেছেন তাঁর সহীহ গ্রন্থের বিশুদ্ধ বর্ণনাগুলোর মধ্যেই।"
          },
          {
            "en": "Read the last clause slowly, because it carries the whole reversal. The gold and silk are handed to the disbelievers as their portion in this brief world; they are held back from the believers here and kept for them there. Al-Baghawi and al-Qurtubi both carry a further report, from Abū Saʿīd al-Khudrī (raḍiyallāhu ʿanhu), that whoever wore silk in this world will not wear it in the next, and even if he enters the Garden its people will wear it while he does not. What is taken now is not lost; it is deferred to a better hand.",
            "bn": "শেষ কথাটা ধীরে পড়ুন, কারণ পুরো উল্টো হিসাবটা এর মধ্যেই আছে। এই ক্ষণস্থায়ী দুনিয়ায় সোনা আর রেশম কাফিরদের ভাগ হিসেবে তাদের হাতে দেওয়া হয়। মুমিনদের কাছ থেকে এখানে তা সরিয়ে রাখা হয়, জমা রাখা হয় সেখানকার জন্য। বাগভী আর কুরতুবী দুজনেই আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে আরও একটি বর্ণনা আনেন: যে দুনিয়ায় রেশম পরেছে, সে আখিরাতে তা পরবে না; জান্নাতে ঢুকলেও জান্নাতবাসীরা রেশম পরবে, অথচ সে পরবে না। এখন যা থেকে বঞ্চিত রাখা হলো, তা হারিয়ে যায় না; তা তুলে রাখা হয় আরও ভালো হাতে।"
          },
          {
            "en": "A hard question follows, and al-Qurtubi does not dodge it. If a man is admitted to the Garden yet denied its silk, will he not grieve, when the Garden is no place for grief? Ma'arif al-Qur'an relays al-Qurtubi's answer. The people of the Garden are set at different ranks according to how they stood with God, and everyone knows the differences exist; yet Allah fills their hearts with such contentment that none aches over what another has. The deprivation is real, but it wounds nobody, because no wound is left in that place.",
            "bn": "এরপর একটা কঠিন প্রশ্ন আসে, আর কুরতুবী তা এড়িয়ে যান না। কেউ জান্নাতে ঢুকেও যদি সেখানকার রেশম থেকে বঞ্চিত হয়, তবে কি তার মনে কষ্ট হবে না? অথচ জান্নাত তো কষ্টের জায়গা নয়। মাআরিফুল কুরআন কুরতুবীর জবাবটা তুলে ধরে। আল্লাহর কাছে কার অবস্থান কেমন ছিল, সে অনুযায়ী জান্নাতিদের রাখা হবে নানা স্তরে, আর এই তফাতের কথা সবাই জানবে। তবু আল্লাহ তাদের অন্তর এমন সন্তুষ্টিতে ভরে দেবেন যে অন্যের কী আছে, তা নিয়ে কারও মনে খেদ থাকবে না। বঞ্চনাটা সত্যি, কিন্তু তাতে কেউ আঘাত পায় না, কারণ সেখানে কোনো ক্ষতের জায়গাই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Silk Is For",
          "bn": "রেশম কীসের জন্য"
        },
        "p": [
          {
            "en": "Notice what the verse chose to name. Not abstractions, but gold, pearl, silk, running water, the ease that this world reserves for its kings, the very goods a person spends a life reaching for. The reward is spoken in the currency the reader already trusts, so that the trade can be weighed honestly. Everything you strain toward here is offered there, without the striving, and offered besides to people who often had little of it in this life at all.",
            "bn": "খেয়াল করুন, আয়াত কোন কোন জিনিসের নাম নিল। কোনো বিমূর্ত ধারণা নয়: সোনা, মুক্তা, রেশম, বয়ে চলা পানি, দুনিয়া যে আরাম কেবল বাদশাহদের জন্য তুলে রাখে সেই আরাম। ঠিক এসব জিনিসের পেছনেই মানুষ সারা জীবন ছোটে। প্রতিদানের কথা বলা হলো এমন মুদ্রায়, যার দামে পাঠকের আগে থেকেই আস্থা আছে, যাতে লেনদেনটা সৎভাবে মেপে দেখা যায়। এখানে আপনি যা পাওয়ার জন্য প্রাণপণ খাটেন, তার সবই সেখানে দেওয়া হয়, কোনো খাটুনি ছাড়াই। আর দেওয়া হয় এমন মানুষদেরও, যাদের অনেকের এ জীবনে এসবের প্রায় কিছুই ছিল না।"
          },
          {
            "en": "And it is given, not sold. The verb stayed with God from the first word, Allah admits, so no person buys the Garden with gold he never had. What the verse asks of a person is exactly what its opening names: that he believe, and that his belief reach his hands as good deeds. Then the arithmetic of this life inverts. The comfort withheld from you for your faith, and the comfort you let go for its sake, is not spent; it is being kept, in a better world, by Him who withheld it.",
            "bn": "আর তা দেওয়া হয় দান হিসেবে, বিক্রি করা হয় না। প্রথম শব্দ থেকেই ক্রিয়াটি আল্লাহর: আল্লাহ প্রবেশ করান। তাই যে সোনা কারও কখনো ছিলই না, তা দিয়ে কেউ জান্নাত কেনে না। আয়াত মানুষের কাছে চায় ঠিক সেটুকুই, যা তার শুরুতেই বলা আছে: সে ঈমান আনবে, আর সেই ঈমান তার হাতে এসে সৎকাজ হয়ে দেখা দেবে। তখন এ জীবনের হিসাব উল্টে যায়। ঈমানের কারণে যে আরাম আপনাকে দেওয়া হয়নি, আর ঈমানের খাতিরে যে আরাম আপনি নিজে ছেড়ে দিয়েছেন, তা খরচ হয়ে যায়নি। আরও ভালো এক জগতে তা তুলে রাখা আছে, তাঁরই কাছে, যিনি তা আটকে রেখেছিলেন।"
          }
        ]
      }
    ]
  },
  "22:25": {
    "sections": [
      {
        "h": {
          "en": "Barring as a Settled Habit",
          "bn": "বাধা দেওয়াই যাদের স্বভাব"
        },
        "p": [
          {
            "en": "Inna alladhina kafaru wa yasudduna: those who disbelieved, and who bar people from the way of Allah and from al-Masjid al-Haram. The Muyassar places the barring in the year of al-Hudaybiya, when the Prophet ﷺ and the believers were kept from the Mosque. Al-Qurtubi says the same, adding that before it only individuals are known to have been barred, early in the mission. Ibn Kathir takes the verse as evidence that it came down in Madina, and sets 2:217 beside it. The reflection on 48:25 tells the scene itself.",
            "bn": "ইন্নাল্লাযীনা কাফারূ ওয়া ইয়াসুদ্দূনা: যারা কুফরি করেছে, আর মানুষকে আল্লাহর পথ ও মাসজিদুল হারাম থেকে আটকে রাখে। মুয়াসসার এই বাধা দেওয়াকে বসায় হুদায়বিয়ার বছরে, যখন নবী ﷺ ও মুমিনদের মসজিদে ঢুকতে দেওয়া হয়নি। কুরতুবীও তা-ই বলেন। তিনি যোগ করেন, এর আগে শুধু আলাদা আলাদা মানুষকে আটকানোর কথা জানা যায়, নবুয়তের শুরুর দিকে। ইবন কাসীর এ আয়াতকে মদীনায় নাজিল হওয়ার প্রমাণ হিসেবে দেখেন, আর পাশে রাখেন ২:২১৭। মূল ঘটনাটা আছে ৪৮:২৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "The two verbs do not match. Kafaru is past, yasudduna is not. At-Tabari answers that barring is named here as a lasting attribute of theirs, so a past form would not have served. Al-Qurtubi and Ibn Kathir explain it the same way, and all three compare 13:28, those who believed and whose hearts find rest in the remembrance of Allah. The sentence also never states outright what became of these people. Al-Qurtubi supplies the missing words after al-bad, the visitor: they have lost.",
            "bn": "দুটি ক্রিয়ার কাল মেলে না। কাফারূ অতীতের কথা, ইয়াসুদ্দূনা তা নয়। তাবারীর উত্তর: বাধা দেওয়াটা এখানে তাদের স্থায়ী স্বভাব হিসেবে এসেছে, তাই অতীতের রূপে কথাটা ফুটত না। কুরতুবী ও ইবন কাসীরের ব্যাখ্যাও একই। তিনজনেই মিলিয়ে দেখান ১৩:২৮ আয়াতের সঙ্গে: যারা ঈমান এনেছে আর আল্লাহর জিকিরে যাদের অন্তর শান্তি পায়। এই লোকদের কী পরিণতি হলো, বাক্যে তা খোলাখুলি বলাও নেই। কুরতুবী আল-বাদ, অর্থাৎ আগন্তুক শব্দটির পরে না-বলা কথাটুকু বসিয়ে দেন: তারা ক্ষতিগ্রস্ত হয়েছে।"
          },
          {
            "en": "Alladhi ja'alnahu lin-nas, which We made for the people: at-Tabari takes this as all who believe in Him, with none singled out over others. Al-Baghawi spells out what it was made for, a direction for their prayer and a place for their rites and worship, and recalls 3:96, the House set up for mankind. As-Sa'di is blunter. The Mosque belonged neither to them nor to their fathers, yet they kept from it the best of creation, Muhammad ﷺ, and his Companions. Its true guardians are the subject of 8:34.",
            "bn": "আল্লাযী জাআলনাহু লিন্নাস, যাকে আমি মানুষের জন্য বানিয়েছি। তাবারীর মতে এরা তাঁর উপর ঈমান আনা সব মানুষ, কাউকে বাদ দিয়ে কাউকে বেছে নেওয়া হয়নি। কিসের জন্য বানানো, বাগাভী তা খুলে বলেন: নামাজের কিবলা, হজের কাজ আর ইবাদতের জায়গা। তিনি মনে করিয়ে দেন ৩:৯৬, মানবজাতির জন্য স্থাপিত ঘরের কথা। সা'দী আরও সোজা বলেন। মসজিদটা তাদের সম্পত্তি ছিল না, তাদের বাপ-দাদারও না। অথচ তারা সেখান থেকে ফিরিয়ে দিল সৃষ্টির সেরা মানুষ মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের। এর আসল অভিভাবক কারা, সে কথা ৮:৩৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Resident and Newcomer on One Footing",
          "bn": "বাসিন্দা আর আগন্তুক সমান"
        },
        "p": [
          {
            "en": "Sawa'an al-'akifu fihi wal-bad: equal in it are the resident and the visitor. The 'akif is whoever stays there; the badi, says al-Qurtubi, is the desert dweller and whoever arrives from outside. In at-Tabari, Abu Hasin asked Sa'id ibn Jubayr about making i'tikaf in Makkah, and he said, You are already an 'akif, and recited these words. They are recited in two ways. Hafs from 'Asim, and Ya'qub, read sawa'an, which completes \"We made it\"; the others read sawa'un, which begins afresh after \"for the people\".",
            "bn": "সাওয়াআনিল আকিফু ফীহি ওয়াল বাদ: যে সেখানে থাকে আর যে বাইরে থেকে আসে, দুজনেই সেখানে সমান। আকিফ মানে স্থায়ী বাসিন্দা। আর বাদী, কুরতুবীর কথায়, মরুবাসী ও বাইরে থেকে আসা যে কেউ। তাবারীর বর্ণনায় আবু হাসীন সাঈদ ইবন জুবাইরকে মক্কায় ইতিকাফ করার কথা জিজ্ঞেস করলেন। তিনি বললেন, আপনি তো আকিফই আছেন, তারপর এই অংশ তিলাওয়াত করলেন। শব্দটির কিরাআত দুই রকম। আসিম থেকে হাফস, আর ইয়াকুব পড়েন সাওয়াআন, যা 'আমি বানিয়েছি' কথাটাকে পূর্ণ করে। বাকিরা পড়েন সাওয়াউন, যাতে 'মানুষের জন্য' কথাটির পর নতুন বাক্য শুরু হয়।"
          },
          {
            "en": "Equal in what? Mujahid, al-Hasan and others, as al-Baghawi lists them, said in honouring its sanctity and performing the rites, so the Mosque itself is meant. Ibn 'Abbas (RA), Sa'id ibn Jubayr, Qatada and Ibn Zayd said in lodging, so the whole Haram is meant: no one has a better right to a place there than another, though whoever came first is not disturbed. At-Tabari chose the first. The verse opens with believers barred from their rites, he argues, so its equality concerns those rites and not ownership.",
            "bn": "সমান কিসে? বাগাভীর তালিকায় মুজাহিদ, হাসান ও আরও কয়েকজন বলেছেন, এর মর্যাদা রাখা আর হজের কাজগুলো করায়। তাহলে উদ্দেশ্য মসজিদটাই। ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর, কাতাদা ও ইবন যায়দ বলেছেন, থাকার জায়গায়। তাহলে উদ্দেশ্য গোটা হারাম: সেখানে থাকার জায়গায় কারও হক অন্যের চেয়ে বেশি নয়, তবে যে আগে এসে জায়গা নিয়েছে তাকে সরানো হবে না। তাবারী বেছে নেন আগের মতটি। তাঁর যুক্তি, আয়াতের শুরুতেই আছে মুমিনদের ইবাদতে বাধা দেওয়ার কথা, তাই সমতাও সেই ইবাদতেই, মালিকানায় নয়।"
          },
          {
            "en": "Al-Qurtubi reports that all agree on equality in the Mosque itself, and differ only over Makkah. The plain wording points to the mosque, he says, while others take the name for the whole Haram, since that is what was closed at al-Hudaybiya. Ma'arif al-Qur'an reads it so, and adds that the jurists are unanimous about the places of the rites, the walk between Safa and Marwa and the open grounds of Mina, 'Arafat and Muzdalifa: these are held in trust for all Muslims, and no individual can own them.",
            "bn": "কুরতুবী জানান, মসজিদটার ভেতরে সবাই যে সমান, তাতে কারও দ্বিমত নেই। মতভেদ শুধু মক্কা শহর নিয়ে। তিনি বলেন, শব্দের সোজা অর্থ মসজিদ, আবার কেউ কেউ নামটা দিয়ে গোটা হারাম বোঝেন, কারণ হুদায়বিয়ায় বন্ধ করা হয়েছিল সেটাই। মাআরিফুল কুরআনও তা-ই ধরে। সেখানে আরও আছে, হজের কাজের জায়গাগুলো নিয়ে ফকীহরা একমত: সাফা ও মারওয়ার মাঝের পথ, আর মিনা, আরাফা ও মুযদালিফার খোলা মাঠ সব মুসলিমের জন্য ওয়াকফ, কোনো ব্যক্তি এর মালিক হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Doors in Makkah",
          "bn": "মক্কার ঘরে প্রথম দরজা"
        },
        "p": [
          {
            "en": "The view about lodging had a history in the town's own houses. At-Tabari relates from Ibn Sabit that when pilgrims arrived, no one in Makkah had a better right to his lodging than they had, and a man stayed wherever he found room. Then theft spread, and someone fitted a door. 'Umar (RA) sent to ask him: have you taken a door against the pilgrims of Allah's House? No, he said, I only made it to keep their goods safe. Al-Qurtubi's account adds that 'Umar let him be, and people took to having doors.",
            "bn": "থাকার জায়গা নিয়ে যে মত, তার পেছনে মক্কার ঘরবাড়ির এক ইতিহাস আছে। ইবন সাবিত থেকে তাবারী বর্ণনা করেন, হাজিরা মক্কায় এলে নিজের থাকার জায়গায়ও কোনো মক্কাবাসীর হক তাঁদের চেয়ে বেশি ছিল না। যে যেখানে জায়গা পেত, সেখানেই উঠত। তারপর চুরি বেড়ে গেল, আর একজন নিজের ঘরে দরজা লাগাল। উমর (রাঃ) লোক পাঠিয়ে জানতে চাইলেন, আল্লাহর ঘরের হাজিদের মুখের উপর তুমি দরজা লাগিয়েছ? সে বলল, না, আমি তো লাগিয়েছি শুধু তাঁদের মালপত্র বাঁচাতে। কুরতুবীর বর্ণনায় আরও আছে, উমর (রাঃ) তাকে ছেড়ে দিলেন, এরপর লোকেরা দরজা রাখতে শুরু করল।"
          },
          {
            "en": "One house entered the debate for another reason. 'Umar (RA), it is related, bought it in Makkah from Safwan ibn Umayya for four thousand dirhams and turned it into a prison. Al-Qurtubi sets beside this the feeling of Tawus, who disliked having a prison in Makkah at all and used to say that a house of punishment ought not to stand in a house of mercy. The purchase became an argument, because what is bought must have an owner.",
            "bn": "একটা বাড়ি এই আলোচনায় ঢুকেছে অন্য কারণে। বর্ণিত আছে, উমর (রাঃ) মক্কায় সাফওয়ান ইবন উমাইয়ার কাছ থেকে ৪ হাজার দিরহামে সেটি কিনে কয়েদখানা বানিয়েছিলেন। এর পাশে কুরতুবী রাখেন তাউসের মনোভাব। মক্কায় কয়েদখানা থাকাটাই তাঁর অপছন্দ ছিল। তিনি বলতেন, রহমতের ঘরে আজাবের ঘর থাকা উচিত নয়। কেনার ঘটনাটা দলিল হয়ে দাঁড়াল, কারণ যা কেনা হয়, তার মালিক থাকতেই হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Can a House There Be Sold?",
          "bn": "সেখানকার বাড়ি কি বেচা যায়?"
        },
        "p": [
          {
            "en": "Here the jurists part, and each ruling belongs to the one who gave it. Ash-Shafi'i held that the dwellings of Makkah are owned, inherited and rented out, and Ibn Kathir names Tawus and 'Amr ibn Dinar with him. Ash-Shafi'i's evidence was that purchase, and a hadith: asked by Usama ibn Zayd (RA) about staying in his own house in Makkah, the Prophet ﷺ asked in reply whether 'Aqil had left any property (Bukhari 1588). Al-Baghawi and al-Qurtubi bring 22:40 for this side too, where the homes people were driven from are called theirs. Al-Baghawi counts the reading behind this side nearer to what is right.",
            "bn": "এখানে এসে ফকীহদের পথ আলাদা হয়, আর প্রতিটি মত যিনি দিয়েছেন তাঁরই। শাফিঈর মতে মক্কার ঘরবাড়ির মালিক হওয়া যায়, উত্তরাধিকার চলে, ভাড়াও দেওয়া যায়। ইবন কাসীর তাঁর সঙ্গে নাম নেন তাউস ও আমর ইবন দীনারের। শাফিঈর দলিল ওই কেনার ঘটনা, আর একটি হাদিস। উসামা ইবন যায়দ (রাঃ) নবী ﷺ-কে মক্কায় নিজের বাড়িতে ওঠার কথা জিজ্ঞেস করলে তিনি পাল্টা জানতে চান, আকীল কোনো সম্পত্তি রেখে গেছে কি না (বুখারী ১৫৮৮)। এ মতের পক্ষে বাগাভী ও কুরতুবী ২২:৪০ আয়াতও আনেন, যেখানে ঘর থেকে বের করে দেওয়ার কথায় ঘরগুলোকে তাদেরই বলা হয়েছে। এ মতের পেছনের ব্যাখ্যাকে বাগাভী সঠিকের বেশি কাছাকাছি ধরেন।"
          },
          {
            "en": "Others said no. 'Abdullah ibn 'Amr (RA) is reported as saying that neither selling the houses of Makkah nor renting them is lawful. Mujahid and 'Ata' opposed renting, and Ishaq ibn Rahwayh argued their side against ash-Shafi'i. Al-Qurtubi traces the split to how Makkah was opened: by force, held Malik, Abu Hanifa and al-Awza'i, so its houses are not sold or rented; by treaty, held ash-Shafi'i, so they stayed with their owners. Yet al-Qurtubi also relates from Malik that owners may keep others out, and Ma'arif records both views from Abu Hanifa.",
            "bn": "অন্যেরা বলেছেন, না। আবদুল্লাহ ইবন আমর (রাঃ)-এর কথা হিসেবে বর্ণিত, মক্কার ঘর বেচাও হালাল নয়, ভাড়া দেওয়াও নয়। মুজাহিদ ও আতা ভাড়ার বিপক্ষে ছিলেন, আর ইসহাক ইবন রাহওয়াইহ শাফিঈর সামনে এই পক্ষেই যুক্তি দেন। কুরতুবী প্রশ্নটাকে জুড়ে দেন মক্কা বিজয়ের ধরনের সঙ্গে। ইমাম মালিক, আবু হানীফা ও আওযাঈর মতে বিজয় হয়েছিল শক্তি দিয়ে, তাই সেখানকার ঘর বেচা বা ভাড়া দেওয়া চলে না। শাফিঈর মতে হয়েছিল সন্ধিতে, তাই ঘর মালিকদেরই থেকে যায়। তবে ইমাম মালিক থেকে কুরতুবী এ কথাও আনেন যে ঘরের মালিক অন্যকে ঢুকতে না-ও দিতে পারে। আর মাআরিফে আবু হানীফার নামে দুটি মতই আছে।"
          },
          {
            "en": "Ahmad ibn Hanbal was present when ash-Shafi'i and Ishaq debated this in the mosque of al-Khayf. By his son Salih's account he took a middle road, owned and inherited but not rented, so as to bring the evidence together. Al-Qurtubi adds a hadith about Mina: 'A'isha (RA) asked whether to build the Prophet ﷺ something to shade him from the sun, and he declined, since the place belongs to whoever reaches it first (Abu Dawud 2019, with no grading from him). This article settles nothing between them and gives no ruling.",
            "bn": "মাসজিদুল খাইফে শাফিঈ ও ইসহাক যখন এ নিয়ে তর্ক করেন, আহমাদ ইবন হাম্বলও সেখানে ছিলেন। ছেলে সালিহের বর্ণনায় তিনি মাঝের পথ নেন: মালিকানা আর উত্তরাধিকার চলবে, ভাড়া চলবে না, যাতে সব দলিল একসঙ্গে মেলে। কুরতুবী মিনা নিয়ে একটি হাদিসও আনেন। আয়েশা (রাঃ) নবী ﷺ-এর জন্য রোদ থেকে ছায়া দেওয়ার মতো কিছু বানাতে চাইলে তিনি রাজি হননি, কারণ জায়গাটা তার, যে আগে পৌঁছায় (আবু দাউদ ২০১৯, তিনি কোনো মান বলেননি)। এ লেখা কোনো পক্ষকে জিতিয়ে দেয় না, ফতোয়াও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning Away by Wrongdoing",
          "bn": "জুলুমের দিকে হেলে পড়া"
        },
        "p": [
          {
            "en": "Wa man yurid fihi bi-ilhadin bi-zulmin: and whoever intends in it a deviation by wrongdoing. Ilhad in the language is leaning, says al-Qurtubi, and Allah made clear that leaning by wrongdoing is what is meant. Ibn Kathir reads bi-zulm as knowingly, of someone who means the wrong and is not merely mistaken. Which wrong? Shirk, said Ibn 'Abbas (RA) in one report, and so said Mujahid and Qatada. In another, Ibn 'Abbas spoke of making lawful there what Allah forbade: wronging one who does not wrong you, and killing one who would not kill you.",
            "bn": "ওয়া মাইঁ ইউরিদ ফীহি বিইলহাদিম বিযুলম: আর যে সেখানে জুলুম করে বাঁকা পথে যেতে চায়। কুরতুবী বলেন, ভাষায় ইলহাদ মানে হেলে পড়া, আর আল্লাহ পরিষ্কার করে দিয়েছেন, এখানে উদ্দেশ্য জুলুমের দিকে হেলে পড়া। ইবন কাসীর বিযুলমের অর্থ করেন জেনেশুনে: মানুষটা অন্যায়ই চায়, শুধু ভুল বোঝেনি। কোন অন্যায়? একটি বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন শিরক, মুজাহিদ ও কাতাদাও তা-ই বলেছেন। আরেক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহ যা হারাম করেছেন সেখানে তা হালাল বানিয়ে নেওয়া: যে আপনার উপর জুলুম করে না তার উপর জুলুম করা, যে আপনাকে মারতে চায় না তাকে মেরে ফেলা।"
          },
          {
            "en": "Then the answers grow smaller. 'Ata' named entering the Haram without ihram, killing its game and cutting its trees. Habib ibn Abi Thabit named hoarding food in Makkah; Abu Dawud (2020) has a narration on that subject from Ya'la ibn Umayya (RA), and gives it no grading. Sa'id ibn Jubayr counted abusing a servant, and anything beyond it. At-Tabari relates that 'Abdullah ibn 'Amr (RA) kept two tents, one outside the Haram and one inside, and reproved his family only in the outer one, because they used to be told that even No, by Allah and Yes, by Allah were deviation there.",
            "bn": "এরপর উত্তরগুলো ছোট থেকে আরও ছোট বিষয়ে নামে। আতা বলেন ইহরাম ছাড়া হারামে ঢোকা, সেখানকার শিকার মারা আর গাছ কাটার কথা। হাবীব ইবন আবী সাবিত বলেন মক্কায় খাবার মজুত করে রাখার কথা। এ বিষয়ে ইয়া'লা ইবন উমাইয়া (রাঃ) থেকে আবু দাউদে (২০২০) একটি বর্ণনা আছে, তিনি এর কোনো মান বলেননি। সাঈদ ইবন জুবাইর ধরেন খাদেমকে গালি দেওয়া, আর তার চেয়ে বড় যা কিছু। তাবারী বর্ণনা করেন, আবদুল্লাহ ইবন আমর (রাঃ)-এর দুটি তাঁবু ছিল, একটি হারামের বাইরে, একটি ভেতরে। পরিবারকে বকাঝকা করতে হলে তিনি বাইরের তাঁবুতে গিয়ে করতেন। কারণ তাঁদের বলা হতো, 'না, আল্লাহর কসম' আর 'হ্যাঁ, আল্লাহর কসম' বলাও সেখানে ইলহাদ।"
          },
          {
            "en": "At-Tabari then declines to pick one item from the list. Allah spoke generally and singled out no wrong above another, so every disobedience to Him is meant. Ibn Kathir agrees that the verse is wider than all these reports. They name true examples, he says, and point to what is graver still, as when the People of the Elephant set out to ruin the House (105:1). Al-Qurtubi gathers it into one phrase: from disbelief down to the small sins.",
            "bn": "তাবারী এই তালিকা থেকে কোনো একটিকে বেছে নিতে রাজি নন। আল্লাহ সাধারণভাবে বলেছেন, কোনো জুলুমকে আলাদা করেননি। তাই তাঁর যেকোনো নাফরমানিই এর মধ্যে পড়ে। ইবন কাসীরও মনে করেন, আয়াতটি এসব বর্ণনার চেয়ে ব্যাপক। তাঁর কথা, এগুলো সত্যিকারের উদাহরণ, আর ইশারা করে আরও গুরুতর কিছুর দিকে, যেমন হাতিওয়ালারা বেরিয়েছিল ঘরটি ধ্বংস করতে (১০৫:১)। কুরতুবী এক কথায় গুটিয়ে আনেন: কুফর থেকে শুরু করে ছোট গুনাহ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Intending Is Enough",
          "bn": "যেখানে নিয়তই যথেষ্ট"
        },
        "p": [
          {
            "en": "The verb is yurid, intends, and early readers took it at its word. Al-Baghawi relates from Ibn Mas'ud (RA): \"If a man intended a sin, it would not be written against him so long as he did not do it. But if a man intended to kill a man in Makkah while he was in Aden Abyan, or in another land, Allah would make him taste of a painful punishment\" (our translation). Ibn Kathir notes that its transmitters differed over raising it to the Prophet ﷺ, and thinks it likelier to stop at Ibn Mas'ud, so it is given here as his.",
            "bn": "ক্রিয়াটি ইউরিদ, ইচ্ছা করে। শুরুর যুগের মানুষেরা শব্দটাকে সেভাবেই ধরেছেন। বাগাভী ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন: 'কেউ কোনো গুনাহের ইচ্ছা করলে, না করা পর্যন্ত তা তার বিরুদ্ধে লেখা হয় না। কিন্তু কেউ যদি আদন আবইয়ানে বা অন্য কোনো দেশে বসে মক্কার কোনো মানুষকে হত্যার ইচ্ছা করে, আল্লাহ তাকে যন্ত্রণাদায়ক শাস্তির স্বাদ দেবেন' (আমাদের অনুবাদ)। ইবন কাসীর জানান, কথাটা নবী ﷺ পর্যন্ত পৌঁছায় কি না, তা নিয়ে বর্ণনাকারীদের মধ্যে ভিন্নতা আছে। তাঁর মতে এটি ইবন মাসউদ (রাঃ)-এর নিজের কথা হওয়াই বেশি সম্ভব। এখানেও তাই তাঁর কথা হিসেবেই দেওয়া হলো।"
          },
          {
            "en": "Al-Qurtubi calls this view correct, names ad-Dahhak and Ibn Zayd for it, and refers ahead to Surat al-Qalam (see 68:19). As-Sa'di draws the contrast: in the Haram the mere will to do wrong brings punishment, while elsewhere a servant is punished only for the deed. Ibn Kathir finds the sense in the grammar. Some call the ba' of bi-ilhad extra, as in 23:20; he prefers that the verb carries the meaning of resolving on something. As-Suddi, in al-Baghawi, leaves the way back open: unless he repents.",
            "bn": "কুরতুবী এ মতকে সঠিক বলেন, এর পক্ষে দাহহাক ও ইবন যায়দের নাম নেন, আর সামনে সূরা আল-কলমের দিকে ইশারা করেন (দেখুন ৬৮:১৯)। সা'দী তফাতটা দেখিয়ে দেন: হারামে জুলুমের ইচ্ছাটুকুই শাস্তি ডেকে আনে, অন্য জায়গায় বান্দা শাস্তি পায় শুধু কাজের জন্য। ইবন কাসীর অর্থটা খুঁজে পান ভাষার ভেতরেই। কেউ কেউ বিইলহাদের বা অক্ষরটিকে অতিরিক্ত ধরেন, যেমন ২৩:২০ আয়াতে। তাঁর পছন্দ, ক্রিয়াটির মধ্যেই আছে মনস্থির করার অর্থ। আর বাগাভীর বর্ণনায় সুদ্দী ফেরার পথ খোলা রাখেন: তবে যদি সে তওবা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Army, Many Intentions",
          "bn": "এক বাহিনী, অনেক নিয়ত"
        },
        "p": [
          {
            "en": "A narration in Sahih al-Bukhari (2118) turns on intention too: Narrated `Aisha: Allah's Messenger (ﷺ) said, \"An army will invade the Ka`ba and when the invaders reach Al-Baida', all the ground will sink and swallow the whole army.\" I said, \"O Allah's Messenger (ﷺ)! How will they sink into the ground while amongst them will be their markets (the people who worked in business and not invaders) and the people not belonging to them?\" The Prophet (ﷺ) replied, \"all of those people will sink but they will be resurrected and judged according to their intentions.\"",
            "bn": "নিয়তের কথা আছে সহীহ বুখারীর এক হাদিসেও (২১১৮)। আয়েশা (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন, 'এক বাহিনী কাবায় হামলা করতে আসবে। তারা যখন বাইদায় পৌঁছাবে, তখন তাদের প্রথম থেকে শেষ সবাইকে নিয়ে জমিন ধসে যাবে।' আমি বললাম, 'হে আল্লাহর রাসূল, প্রথম থেকে শেষ সবাইকে নিয়ে কীভাবে ধসবে, অথচ তাদের মধ্যে থাকবে বাজারের লোকজন, আর এমন মানুষ যারা তাদের কেউ নয়?' তিনি বললেন, 'প্রথম থেকে শেষ সবাইকে নিয়েই ধসবে, তারপর তাদের ওঠানো হবে যার যার নিয়ত অনুযায়ী' (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Bukhari does not attach these words to 22:25. Under this verse Ibn Kathir cites the opening of such a narration, where he speaks of those who mean harm to the House. Side by side, the two look at intention from opposite ends. The verse warns that in the Haram a wrong may be answered for before it is carried out. The narration speaks of people overtaken together on the same ground, traders among fighters, and yet raised to be judged by what each of them had meant.",
            "bn": "বুখারী এই কথাগুলোকে ২২:২৫ আয়াতের সঙ্গে জুড়ে দেননি। তবে এমন এক বাহিনীর হাদিসের শুরুটুকু ইবন কাসীর এ আয়াতের আলোচনায় আনেন, যেখানে তিনি ঘরটির ক্ষতি চাওয়া লোকদের কথা বলেন। পাশাপাশি রাখলে দেখা যায়, দুটোই নিয়তের কথা বলে, তবে দুই দিক থেকে। আয়াত সতর্ক করে, হারামে অন্যায় ঘটানোর আগেই তার জবাব দিতে হতে পারে। আর হাদিসে একই মাটিতে একসঙ্গে ধসে যায় যোদ্ধা আর বাজারের মানুষ, অথচ ওঠার পর প্রত্যেকের বিচার হয় তার নিজের নিয়ত ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour the Place, Accuse No One",
          "bn": "জায়গার মর্যাদা, কাউকে দোষারোপ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the idolaters of Makkah in the Prophet's ﷺ own time, who disbelieved and barred the believers from the Mosque. It licenses nothing against any living person or community. The views about houses and rent stay with the jurists who held them, and a reader with a practical question should take it to a qualified scholar.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতে আছে নবী ﷺ-এর সময়ের মক্কার মুশরিকদের কথা, যারা কুফরি করেছিল আর মুমিনদের মসজিদে যেতে দেয়নি। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। ঘরবাড়ি আর ভাড়ার মতগুলো যে ফকীহদের, তাঁদেরই থাকে। বাস্তব কোনো প্রশ্ন থাকলে তা নিয়ে যোগ্য আলেমের কাছে যাওয়াই উচিত।"
          },
          {
            "en": "As-Sa'di draws three things from the verse: respect for the Haram is a duty, its sanctity is to be held in the highest regard, and one must beware of both wanting to sin there and doing so. The first half leaves a question for anyone long settled in a good place: do I make room for the one who arrives late and from far away? The second leaves another: what wrong am I still only planning, and why not drop it now?",
            "bn": "সা'দী এ আয়াত থেকে তিনটি কথা নেন: হারামকে সম্মান করা ওয়াজিব, এর মর্যাদাকে খুব বড় করে দেখতে হবে, আর সেখানে গুনাহ করা তো বটেই, গুনাহের ইচ্ছা থেকেও সাবধান থাকতে হবে। ভালো কোনো জায়গায় যিনি অনেক দিন ধরে আছেন, আয়াতের শুরুর অংশ তাঁর জন্য একটা প্রশ্ন রেখে যায়: দূর থেকে দেরিতে যে এল, আমি কি তার জন্য জায়গা ছাড়ি? শেষের অংশ রাখে আরেকটা: কোন অন্যায়টা এখনো শুধু আমার মনের ফন্দি, আর এখনই সেটা ছেড়ে দিচ্ছি না কেন?"
          }
        ]
      }
    ]
  },
  "22:26": {
    "sections": [
      {
        "h": {
          "en": "A Rebuke Folded In",
          "bn": "স্মরণে লুকানো তিরস্কার"
        },
        "p": [
          {
            "en": "The verse just before this one warned those who bar people from al-Masjid al-Ḥarām and try to twist the sacred precinct to wrongdoing. Then, without pause, Allah turns to how that very House began. Ibn Kathir reads the opening as a reproach and a rebuke to those of Quraysh who worshipped others beside Allah, and set up partners with Him, in the one place that from its first day was founded on tawḥīd, the worship of Allah alone with no partner or associate. The idols they had planted stood on ground given to Ibrāhīm for the opposite purpose.",
            "bn": "ঠিক আগের আয়াতটি সতর্ক করেছিল তাদের, যারা মানুষকে মাসজিদুল হারামে যেতে বাধা দেয় আর পবিত্র এলাকাকে জুলুমের দিকে বাঁকাতে চায়। এরপর কোনো বিরতি না দিয়েই আল্লাহ সেই ঘরের শুরুর কথায় চলে যান। ইবন কাসীর আয়াতের শুরুটাকে কুরাইশের সেই লোকদের প্রতি তিরস্কার ও ধমক হিসেবে পড়েন, যারা আল্লাহর পাশাপাশি অন্যদের ইবাদত করত, তাঁর সঙ্গে শরিক দাঁড় করাত। আর তা করত এমন এক জায়গায়, যার ভিত প্রথম দিন থেকেই তাওহিদের উপর, অর্থাৎ কোনো শরিক ছাড়া একমাত্র আল্লাহর ইবাদতের উপর। তাদের বসানো মূর্তিগুলো দাঁড়িয়ে ছিল এমন জমিনে, যা ইবরাহীমকে দেওয়া হয়েছিল ঠিক উল্টো উদ্দেশ্যে।"
          },
          {
            "en": "Al-Qurtubi hears the same charge inside the words. He finds in the verse a reproach against the idol-worshippers who dwelt at the House: this was the condition laid on your father before you and on those after him, and you did not keep it, but associated others with Allah instead. So the remembrance is no idle nostalgia. It sets the founding covenant of the place directly beside what its later keepers had made of it, and lets the distance between the two do the accusing.",
            "bn": "কুরতুবীও আয়াতের শব্দে একই অভিযোগ শুনতে পান। তাঁর মতে আয়াতে আছে গৃহের পাশে বাস করা মূর্তিপূজকদের প্রতি তিরস্কার: তোমাদের আগে তোমাদের পিতার উপর আর তাঁর পরের লোকদের উপর এই শর্তই রাখা হয়েছিল। তোমরা তা রক্ষা করোনি, উল্টো আল্লাহর সাথে অন্যদের শরিক করেছ। তাই এই স্মরণ নিছক পুরোনো দিনের জন্য মন-কেমন নয়। জায়গাটির গোড়ার অঙ্গীকার আর পরের রক্ষকেরা একে যা বানিয়ে ফেলেছিল, আয়াত দুটোকে পাশাপাশি রেখে দেয়। দুইয়ের মাঝের দূরত্বই তখন অভিযোগ হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb That Settles",
          "bn": "যে ক্রিয়া বসত দেয়"
        },
        "p": [
          {
            "en": "The verb bawwaʾnā carries the whole picture of a place made ready for someone. At-Tabari glosses it as waṭṭaʾnā, We levelled and prepared the site of the House for him. Al-Baghawi gathers the readings side by side: Ibn ʿAbbās said it means \"We made it\"; another said \"We made it clear\"; az-Zajjāj, \"We made the site of the House a settled place for Ibrāhīm\"; Muqātil ibn Ḥayyān, \"We readied it.\" Ma'arif al-Qur'an adds that the word literally means to assign someone a place in which to reside.",
            "bn": "বাউওয়া'না ক্রিয়াটির মধ্যেই আছে কারও জন্য জায়গা তৈরি করে রাখার পুরো ছবি। তাবারী এর অর্থ করেন ওয়াত্তা'না: আমি তাঁর জন্য গৃহের জায়গাটি সমান করে প্রস্তুত করে দিয়েছিলাম। বাগাভী ব্যাখ্যাগুলো পাশাপাশি সাজিয়ে দেন: ইবন আব্বাস বলেন এর মানে \"আমি তা বানিয়েছি\"; আরেকজন বলেন \"আমি তা স্পষ্ট করে দিয়েছি\"; যাজ্জাজ বলেন, \"গৃহের জায়গাটিকে আমি ইবরাহীমের জন্য স্থায়ী বসতি করে দিয়েছি\"; মুকাতিল ইবন হাইয়ান বলেন, \"আমি তা প্রস্তুত করে দিয়েছি।\" মাআরিফুল কুরআন যোগ করে, শব্দটির আক্ষরিক অর্থ কাউকে থাকার জন্য একটা জায়গা ঠিক করে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi notes a grammatical nicety. One says bawwaʾtuhu a dwelling, or bawwaʾtu lahu, and the lām in \"for Ibrāhīm\" is there for emphasis, on al-Farrāʾ's reading, just as one says makkantuka and makkantu laka for the same sense. As-Sa'di draws the meaning together: Allah readied the place for him, settled him upon it, and made a portion of his offspring among its dwellers. The Muyassar adds the detail that fixes the scene, that He pointed out the site of the House to Ibrāhīm when it was not [then] known.",
            "bn": "কুরতুবী ব্যাকরণের একটা সূক্ষ্ম দিক ধরিয়ে দেন। কাউকে বাসস্থান দেওয়ার অর্থে বাউওয়া'তুহু যেমন বলা যায়, তেমনি বাউওয়া'তু লাহু-ও বলা যায়। ফাররার মতে \"ইবরাহীমের জন্য\" কথায় লাম এসেছে জোর দেওয়ার জন্য, ঠিক যেমন একই অর্থে মাক্কানতুকা আর মাক্কানতু লাকা দুটোই বলা হয়। সা'দী পুরো অর্থটা এক জায়গায় আনেন: আল্লাহ জায়গাটি তাঁর জন্য প্রস্তুত করলেন, তাঁকে সেখানে বসালেন, আর তাঁর বংশধরদের একাংশকে সেখানকার বাসিন্দা করলেন। মুয়াসসার এমন একটি খুঁটিনাটি যোগ করে, যাতে দৃশ্যটা স্পষ্ট হয়ে যায়: যে জায়গা তখন কারও জানা ছিল না, আল্লাহ ইবরাহীমকে গৃহের সেই জায়গা চিনিয়ে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "First Builder or Restorer",
          "bn": "প্রথম নির্মাতা নাকি পুনর্নির্মাতা"
        },
        "p": [
          {
            "en": "Here the commentators divide, and the verse's own words, \"the site of the House,\" are what they divide over. Ibn Kathir reports that many scholars took this verse as evidence that Ibrāhīm was the first to build the House and that it had not been built before his time. Against them stand the reports gathered by at-Tabari and others, that the House already had a place, and foundations, before Ibrāhīm ever arrived. Both readings work from the same phrase; what separates them is whether Ibrāhīm began the House or raised it again on ground already marked.",
            "bn": "এখানে তাফসীরকারেরা দুই ভাগ হয়ে যান, আর মতভেদ আয়াতের নিজের কথা \"গৃহের জায়গা\" নিয়েই। ইবন কাসীর জানান, অনেক আলিম এই আয়াতকে দলিল ধরেছেন যে ইবরাহীমই প্রথম গৃহ নির্মাণ করেন, তাঁর আগে তা গড়া হয়নি। অন্যদিকে তাবারী ও অন্যরা এমন বর্ণনা জড়ো করেছেন যে ইবরাহীম আসার আগেই গৃহের জায়গা ছিল, ভিতও ছিল। দুই মতই একই শব্দগুচ্ছ থেকে শুরু করে। তফাত শুধু এখানে: ইবরাহীম কি গৃহের সূচনা করলেন, নাকি আগে থেকে চিহ্নিত জমিতে তা আবার দাঁড় করালেন।"
          },
          {
            "en": "On the first side, Ibn Kathir sets out the case. Those who held Ibrāhīm to be the first builder lean on the Prophet's own answer that al-Masjid al-Ḥarām was the first mosque set upon the earth, which the next section quotes in full, and on the verse, \"Indeed, the first House appointed for mankind was that at Bakkah, blessed\" (3:96). Read this way, the opening means that Allah guided Ibrāhīm to the site, entrusted it to him, and granted him leave to build it, the language throughout being of showing and handing over, not of finding a ruin.",
            "bn": "প্রথম পক্ষের যুক্তি ইবন কাসীর সাজিয়ে দেন। যাঁরা ইবরাহীমকে প্রথম নির্মাতা মানেন, তাঁদের প্রথম ভরসা নবী ﷺ-এর নিজের জবাব: জমিনে স্থাপিত প্রথম মসজিদ মাসজিদুল হারাম। পরের অংশে হাদিসটি পুরো তুলে দেওয়া আছে। তাঁদের দ্বিতীয় ভরসা এই আয়াত: \"নিশ্চয় মানুষের জন্য নির্ধারিত প্রথম গৃহ হলো বাক্কায়, বরকতময়\" (৩:৯৬)। এভাবে পড়লে আয়াতের শুরুর অর্থ দাঁড়ায়: আল্লাহ ইবরাহীমকে জায়গাটি চিনিয়ে দিলেন, তাঁর হাতে সঁপে দিলেন আর তা নির্মাণের অনুমতি দিলেন। পুরো ভাষাটাই দেখিয়ে দেওয়া আর তুলে দেওয়ার, কোনো ধ্বংসাবশেষ খুঁজে পাওয়ার নয়।"
          },
          {
            "en": "On the other side, at-Tabari cites Qatadah that Allah set the House down in the time of Ādam, when Ādam was sent to the earth, and that Ādam and the prophets after him made ṭawāf around it. Ma'arif al-Qur'an argues the same from the wording: \"the site of the House\" hints that the House pre-existed Ibrāhīm, its first foundations laid about Ādam's time, and that in the Flood of Nūḥ's day its upper structure was taken away while the foundations stayed intact. Al-Qurtubi's version is that it had been effaced by the Flood, and Ibrāhīm was shown its base to build upon. This article does not settle between the two.",
            "bn": "অন্য পক্ষে তাবারী কাতাদার সূত্রে আনেন: আদমকে যখন জমিনে পাঠানো হয়, আল্লাহ তখনই গৃহটি স্থাপন করেন, আর আদম ও তাঁর পরের নবীরা এর চারপাশে তাওয়াফ করতেন। মাআরিফুল কুরআন আয়াতের শব্দ থেকেই একই যুক্তি দেয়। \"গৃহের জায়গা\" কথাটি ইঙ্গিত দেয়, গৃহ ইবরাহীমের আগেই ছিল। এর প্রথম ভিত গাঁথা হয় মোটামুটি আদমের সময়ে, আর নূহের যুগের প্লাবনে উপরের কাঠামো সরে গেলেও ভিত অক্ষত থেকে যায়। কুরতুবীর বর্ণনায় প্লাবনে গৃহ মুছে গিয়েছিল, পরে ইবরাহীমকে এর ভিত দেখিয়ে দেওয়া হয়, যাতে তিনি তার উপর গড়েন। এই লেখা দুই মতের কোনোটিকে চূড়ান্ত বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sign on the Ground",
          "bn": "জমিনের নিশানা"
        },
        "p": [
          {
            "en": "The reports that place a foundation before Ibrāhīm also describe how he found it, since the ground itself had been lost. At-Tabari relates from as-Suddī that when Allah charged Ibrāhīm and Ismāʿīl to purify His House, Ibrāhīm came to Mecca; the two took up picks, not knowing where the House was. So Allah sent a wind called al-Khajūj, with two wings and a head like a serpent, and it swept away what lay around the Kaaba down to the foundation of the first House, and they followed it with the picks, digging, until they set the foundation in place.",
            "bn": "যেসব বর্ণনা বলে ইবরাহীমের আগেই ভিত ছিল, সেগুলোই আবার জানায় তিনি কীভাবে তা খুঁজে পেলেন, কারণ জায়গাটাই তখন হারিয়ে গিয়েছিল। তাবারী সুদ্দীর সূত্রে আনেন: আল্লাহ যখন ইবরাহীম ও ইসমাঈলকে তাঁর গৃহ পবিত্র করার দায়িত্ব দিলেন, ইবরাহীম মক্কায় এলেন। দুজনে কোদাল হাতে নিলেন, কিন্তু গৃহ কোথায় তা জানতেন না। তখন আল্লাহ খাজূজ নামে এক বাতাস পাঠালেন। তার ছিল দুটি ডানা আর সাপের মতো মাথা। সে কা'বার চারপাশের সব উড়িয়ে নিয়ে প্রথম গৃহের ভিত পর্যন্ত খালি করে দিল। তাঁরা কোদাল হাতে তার পিছু পিছু খুঁড়তে খুঁড়তে গেলেন, শেষে ভিতটা জায়গামতো বসিয়ে দিলেন।"
          },
          {
            "en": "Al-Baghawi tells it more briefly. The Kaaba, he says, had been raised up to heaven at the time of the Flood; then, when commanded to build, Ibrāhīm did not know where, so Allah sent a khajūj wind that swept clear for him what was around the House down to the foundation. Al-Qurtubi's telling matches this: a wind uncovered the foundation of Ādam, and Ibrāhīm arranged his courses upon it. These are reports of the unseen, passed on as the early generations told them, not matters this article can confirm.",
            "bn": "বাগাভী ঘটনাটা আরও সংক্ষেপে বলেন। তাঁর মতে প্লাবনের সময় কা'বা আসমানে তুলে নেওয়া হয়েছিল। পরে নির্মাণের নির্দেশ পেয়ে ইবরাহীম জানতেন না কোথায় গড়বেন। তাই আল্লাহ খাজূজ বাতাস পাঠালেন, যা তাঁর জন্য গৃহের চারপাশের সব সরিয়ে ভিত পর্যন্ত পরিষ্কার করে দিল। কুরতুবীর বর্ণনাও এর সাথে মেলে: এক বাতাস আদমের ভিত উন্মুক্ত করে দিল, আর ইবরাহীম তার উপর একের পর এক স্তর গাঁথলেন। এগুলো গায়েবের বর্ণনা। পূর্ববর্তী প্রজন্ম যেভাবে বলেছেন, সেভাবেই এগুলো চলে এসেছে; এই লেখা নিজে তা যাচাই করতে পারে না।"
          },
          {
            "en": "Al-Baghawi records a second account, from al-Kalbī, that Allah sent a cloud the size of the House, which came and stood facing the site; in it was a head that spoke, \"O Ibrāhīm, build to my measure,\" and he built upon it. Al-Baghawi sets this beside the wind report without ruling between them. Whatever the mechanism, every version agrees on one note: Ibrāhīm did not survey the land and choose a promising spot. The place was shown to him, and his part was to obey the showing.",
            "bn": "বাগাভী কালবীর সূত্রে আরেকটি বর্ণনাও এনেছেন: আল্লাহ গৃহের মাপের একটি মেঘ পাঠালেন। মেঘটি এসে জায়গাটির ঠিক সামনে থামল। তার ভেতরে ছিল একটি মাথা, যা বলল, \"হে ইবরাহীম, আমার মাপে গড়ো।\" তিনি সেই মাপেই গড়লেন। বাগাভী এটিকে বাতাসের বর্ণনার পাশে রেখেছেন, কোনোটিকে প্রাধান্য দেননি। ঘটনা যেভাবেই ঘটুক, সব বর্ণনা একটি কথায় একমত: ইবরাহীম জমি জরিপ করে নিজে ভালো একটা জায়গা বেছে নেননি। জায়গাটা তাঁকে দেখিয়ে দেওয়া হয়েছিল, আর তাঁর কাজ ছিল সেই দেখানো মেনে চলা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oldest House of Worship",
          "bn": "সবচেয়ে পুরনো ইবাদতগৃহ"
        },
        "p": [
          {
            "en": "Ibn Kathir grounds the first-builder view in a report from Abu Dharr that he says is recorded in the two Ṣaḥīḥs. In the wording of Sahih al-Bukhari (no. 3366): \"I said, 'O Allah's Messenger, which mosque was first built on the surface of the earth?' He said, 'Al-Masjid al-Ḥarām.' I said, 'Which was built next?' He replied, 'The mosque of al-Aqṣā.' I said, 'What was the period between the two?' He said, 'Forty years.' He added, 'Wherever the prayer time becomes due, perform the prayer there, for the best thing is to do so.'\" Its place in al-Bukhari makes it sound.",
            "bn": "প্রথম নির্মাতার মতের পক্ষে ইবন কাসীর আবূ যার থেকে বর্ণিত একটি হাদিস আনেন, আর বলেন যে তা দুই সহীহ গ্রন্থেই আছে। সহীহ বুখারীর ভাষায় (নং ৩৩৬৬): \"আমি বললাম, 'হে আল্লাহর রাসূল, পৃথিবীর বুকে সবার আগে কোন মসজিদ তৈরি হয়েছিল?' তিনি বললেন, 'মাসজিদুল হারাম।' আমি বললাম, 'তারপর কোনটি?' তিনি বললেন, 'মাসজিদুল আকসা।' আমি বললাম, 'দুটির মাঝে ব্যবধান কত ছিল?' তিনি বললেন, 'চল্লিশ বছর।' তিনি আরও বললেন, 'যেখানেই নামাজের সময় হয়, সেখানেই নামাজ পড়ে নিও, কারণ সেটাই উত্তম।'\" বুখারীতে থাকায় হাদিসটি সহীহ।"
          },
          {
            "en": "The hadith and the verse \"the first House appointed for mankind was that at Bakkah\" (3:96) say together that this precinct is the oldest place set apart for worship on earth. Whichever side of the dispute you take, what the verse presses does not change. The ground was consecrated to the worship of Allah alone from its first day, so to plant idols in it, as Quraysh had done, was to betray the very meaning of the place. Ibn Kathir puts it plainly: the spot was founded, from the outset, on tawḥīd.",
            "bn": "হাদিসটি আর \"মানুষের জন্য নির্ধারিত প্রথম গৃহ বাক্কায়\" (৩:৯৬) আয়াত মিলে জানায়: এই চত্বরই পৃথিবীতে ইবাদতের জন্য আলাদা করা সবচেয়ে পুরনো জায়গা। বিতর্কে আপনি যে পক্ষই নিন, আয়াতের মূল দাবি বদলায় না। প্রথম দিন থেকেই এ জায়গা শুধু আল্লাহর ইবাদতের জন্য পবিত্র করা। তাই কুরাইশ যে এখানে মূর্তি বসিয়েছিল, তা ছিল জায়গাটির মূল অর্থের সাথেই বিশ্বাসঘাতকতা। ইবন কাসীর সোজা কথায় বলেন: একেবারে শুরু থেকেই এ জায়গার ভিত তাওহিদের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Associate Nothing First",
          "bn": "সবার আগে শিরকের নিষেধ"
        },
        "p": [
          {
            "en": "The first thing said to the builder is not a plan for the walls but a creed: do not associate anything with Me. Ibn Kathir glosses it, build it upon My name alone. As-Sa'di reads it as an order to keep his deeds pure for Allah and to raise the House on Allah's name. The order of the words is the lesson. Before \"purify,\" before the worshippers are even named, comes the clearing of the heart, that nothing stand beside Allah. The building begins in tawḥīd, and only then in stone.",
            "bn": "নির্মাতাকে প্রথম যে কথাটা বলা হয়, তা দেয়ালের নকশা নয়, একটি আকীদা: আমার সাথে কিছুকে শরিক কোরো না। ইবন কাসীর এর অর্থ করেন, কেবল আমার নামেই একে গড়ো। সা'দীর মতে এটি নির্দেশ: তিনি যেন নিজের আমল আল্লাহর জন্য খাঁটি রাখেন আর আল্লাহর নামেই গৃহ তোলেন। শব্দের এই ক্রমটাই শিক্ষা। \"পবিত্র করো\"-র আগে, এমনকি ইবাদতকারীদের নাম আসারও আগে আসে অন্তর পরিষ্কার করার কথা, যেন আল্লাহর পাশে কিছু না দাঁড়ায়। নির্মাণ শুরু হয় তাওহিদ দিয়ে, পাথর আসে তার পরে।"
          },
          {
            "en": "Al-Qurtubi records a dispute over who is being addressed. The majority, and the sounder view, is that \"do not associate\" is spoken to Ibrāhīm; ʿIkrimah read it with a yāʾ, \"that he not associate,\" carrying it as a report of what was said to him. A group held the address to be to the Prophet Muhammad ﷺ. Ma'arif al-Qur'an observes that Ibrāhīm could not himself have fallen into shirk, having already suffered at the idolaters' hands when they accused him of breaking their idols, so the warning reaches past him to people at large.",
            "bn": "সম্বোধনটি কার প্রতি, তা নিয়ে কুরতুবী একটি মতভেদ উল্লেখ করেন। অধিকাংশের মত, আর সেটিই অধিক গ্রহণযোগ্য, \"শরিক কোরো না\" কথাটি ইবরাহীমকে বলা হয়েছে। ইকরিমা একে ইয়া দিয়ে পড়েছেন, \"যেন সে শরিক না করে\", অর্থাৎ তাঁকে যা বলা হয়েছিল তার বিবরণ। একদল মনে করেন সম্বোধনটি নবী মুহাম্মদ ﷺ-এর প্রতি। মাআরিফুল কুরআন বলে, ইবরাহীমের নিজের শিরকে পড়ার প্রশ্নই ওঠে না; মূর্তি ভাঙার অভিযোগে মূর্তিপূজকদের হাতে তিনি আগেই নির্যাতন সয়েছেন। তাই সতর্কবাণীটি তাঁকে ছাড়িয়ে সব মানুষের কাছে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Purifying Means",
          "bn": "পবিত্র রাখার অর্থ"
        },
        "p": [
          {
            "en": "The second command, \"purify My House,\" the commentators read first of all as an inward cleansing. Mujāhid and Qatadah, cited by both at-Tabari and Ibn Kathir, say it means purify it from shirk. Qatadah adds, from shirk and the worship of idols; and ʿUbayd ibn ʿUmayr, quoted by at-Tabari, glosses it as from blights and doubts. Al-Qurtubi ties the sense to another verse, \"so shun the filth of idols\" (22:30), noting that the tribes of Jurhum and the Amalekites had set idols at the House and around it before Ibrāhīm built, so purifying it meant emptying it of those.",
            "bn": "দ্বিতীয় নির্দেশ, \"আমার গৃহ পবিত্র করো\"। তাফসীরকারেরা একে প্রথমত ভেতরের পবিত্রতা হিসেবে বোঝেন। তাবারী ও ইবন কাসীর দুজনেই মুজাহিদ ও কাতাদার কথা আনেন: এর মানে গৃহকে শিরক থেকে পবিত্র করা। কাতাদা আরও বলেন, শিরক ও মূর্তিপূজা থেকে। তাবারীর উদ্ধৃতিতে উবাইদ ইবন উমাইর এর অর্থ করেন নানা আপদ ও সংশয় থেকে। কুরতুবী অর্থটিকে আরেক আয়াতের সাথে মেলান: \"সুতরাং মূর্তির অপবিত্রতা থেকে দূরে থাকো\" (২২:৩০)। তিনি জানান, ইবরাহীমের নির্মাণের আগে জুরহুম ও আমালিকা গোত্র গৃহে ও তার চারপাশে মূর্তি বসিয়েছিল, তাই একে পবিত্র করা মানে সেগুলো সরিয়ে খালি করা।"
          },
          {
            "en": "As-Sa'di widens the sense: purify it from shirk and disobedience, and from filth and grime as well. Al-Qurtubi makes it general, taking in unbelief, innovations, and every impurity and blood. Ma'arif al-Qur'an offers a second reading, that the command reaches the coming generations too, to keep the place clear of unbelief and shirk and also to attend to its outward cleanliness and purity. So the two senses stand together, in order: first the House is emptied of every rival to Allah, and then it is kept clean, in body as in creed, for those who come to it to worship.",
            "bn": "সা'দী অর্থটাকে আরও প্রশস্ত করেন: একে পবিত্র করো শিরক ও নাফরমানি থেকে, ময়লা-আবর্জনা থেকেও। কুরতুবী একে সাধারণ অর্থে নেন, যাতে কুফর, বিদআত, সব ধরনের অপবিত্রতা আর রক্তও পড়ে। মাআরিফুল কুরআন আরেকটি ব্যাখ্যা দেয়: নির্দেশটি পরের প্রজন্মগুলোর জন্যও, যেন তারা জায়গাটিকে কুফর ও শিরক থেকে মুক্ত রাখে, আবার এর বাহ্যিক পরিচ্ছন্নতা ও পবিত্রতারও যত্ন নেয়। তাই দুটি অর্থ পাশাপাশি থাকে, একটা ক্রম মেনে। আগে গৃহ থেকে আল্লাহর সব শরিক সরানো হয়, তারপর যারা ইবাদত করতে আসে তাদের জন্য তা পরিষ্কার রাখা হয়, বাইরেও, আকীদাতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Circle and Bow",
          "bn": "যারা তাওয়াফ করে ও রুকু করে"
        },
        "p": [
          {
            "en": "The House is purified for four named kinds of worshipper: aṭ-ṭāʾifīn, those who circle it; al-qāʾimīn, those who stand; ar-rukkaʿ, those who bow; and as-sujūd, those who prostrate. At-Tabari, on the authority of ʿAṭāʾ and Qatadah, glosses \"those who stand\" as those standing in their prayer, and reports from Ibn Zayd that standing, bowing and prostrating all describe the worshipper at prayer, while the ṭāʾif is he who circles the House. Ibn Kathir notes that ṭawāf is the act of worship most particular to the House, performed at no other spot on earth.",
            "bn": "চার ধরনের ইবাদতকারীর নাম নিয়ে গৃহ পবিত্র করার কথা এসেছে: আত-তাইফীন, যারা তাওয়াফ করে; আল-কাইমীন, যারা দাঁড়ায়; আর-রুক্কা, যারা রুকু করে; আর আস-সুজূদ, যারা সিজদা করে। তাবারী আতা ও কাতাদার সূত্রে \"যারা দাঁড়ায়\" কথার অর্থ করেন নামাজে দাঁড়ানো মানুষ। ইবন যাইদ থেকে তিনি আনেন: দাঁড়ানো, রুকু ও সিজদা সবই নামাজির অবস্থা, আর তাইফ হলো যে গৃহের চারপাশে ঘোরে। ইবন কাসীর জানান, তাওয়াফই এই গৃহের সবচেয়ে নিজস্ব ইবাদত; পৃথিবীর আর কোথাও তা করা হয় না।"
          },
          {
            "en": "Ibn Kathir adds that ṭawāf and prayer are named together because neither is prescribed except in relation to the House: the ṭawāf around it, the prayer offered facing it in most cases. As-Sa'di notes that ṭawāf is set first here because it belongs to this House alone. The parallel command given to Ibrāhīm and Ismāʿīl, \"purify My House for those who circle, and those in iʿtikāf, and those who bow and prostrate\" (2:125), which Ibn Kathir quotes, lists the same worshippers, with those keeping iʿtikāf standing where this verse names those who stand.",
            "bn": "ইবন কাসীর আরও বলেন, তাওয়াফ আর নামাজের কথা একসাথে এসেছে, কারণ দুটোর কোনোটাই এই গৃহ ছাড়া বিধিবদ্ধ নয়: তাওয়াফ এর চারপাশে, আর নামাজ বেশির ভাগ ক্ষেত্রে এর দিকে মুখ করে। সা'দী বলেন, এখানে তাওয়াফ আগে এসেছে, কারণ তা শুধু এই গৃহেরই। ইবরাহীম ও ইসমাঈলকে দেওয়া একই রকম আরেকটি নির্দেশ ইবন কাসীর উদ্ধৃত করেন: \"আমার গৃহ পবিত্র রাখো তাওয়াফকারী, ইতিকাফকারী আর রুকু ও সিজদাকারীদের জন্য\" (২:১২৫)। সেখানেও একই ইবাদতকারীদের নাম, শুধু এই আয়াতে যেখানে দাঁড়ানো লোকদের কথা, সেখানে আছে ইতিকাফকারীরা।"
          },
          {
            "en": "Read the sequence whole and the verse's argument stands clear. The site is shown; the first word is tawḥīd; the House is purified of every rival; and only then are the worshippers named. The place exists for one thing, the worship of the One, and its worshippers are described not by rank or lineage but by what they do with their bodies before Allah: circling, standing, bowing, laying the face on the ground. To crowd such a place with idols, as the generations before the Prophet ﷺ had done, was to turn its whole reason for being upside down.",
            "bn": "পুরো ক্রমটা একসাথে পড়ুন, আয়াতের যুক্তি পরিষ্কার হয়ে যায়। আগে জায়গা দেখানো হলো; প্রথম কথা তাওহিদ; তারপর গৃহকে সব শরিক থেকে পবিত্র করা; আর তারপরই কেবল ইবাদতকারীদের নাম। জায়গাটি আছেই একটি কাজের জন্য: এক আল্লাহর ইবাদত। এর ইবাদতকারীদের পরিচয় পদমর্যাদা বা বংশে নয়, আল্লাহর সামনে তারা শরীর দিয়ে যা করে তাতে: তাওয়াফ, দাঁড়ানো, রুকু, মাটিতে কপাল রাখা। নবী ﷺ-এর আগের প্রজন্মগুলো যেমন করেছিল, এমন জায়গা মূর্তিতে ভরে ফেলা মানে এর অস্তিত্বের গোটা কারণটাই উল্টে দেওয়া।"
          }
        ]
      }
    ]
  },
  "22:28": {
    "sections": [
      {
        "h": {
          "en": "Why the Long Road Is Walked",
          "bn": "এত দূরের পথ কেন"
        },
        "p": [
          {
            "en": "Li-yashhadu manafi'a lahum: so that they may witness benefits for themselves. The verse finishes the sentence that 22:27 began. Ibrahim (AS) is told to proclaim the pilgrimage, and people will come on foot and on lean camels from every distant pass; this verse then gives the purpose of their coming. Al-Muyassar reads the whole passage as still addressed to Ibrahim: announce to the people, O Ibrahim, that the Hajj is obligatory on them, and they will come to you, walking and riding, so as to attend benefits for themselves.",
            "bn": "লিয়াশহাদূ মানাফিআ লাহুম: যাতে তারা নিজেদের জন্য রাখা কল্যাণগুলো প্রত্যক্ষ করতে পারে। ২২:২৭ আয়াতে যে বাক্য শুরু হয়েছিল, এ আয়াত তা শেষ করে। ইবরাহীম (আঃ)-কে বলা হয়েছিল হজের ঘোষণা দিতে। মানুষ আসবে পায়ে হেঁটে, আসবে শীর্ণ উটের পিঠে, বহু দূরের গিরিপথ বেয়ে। কেন আসবে, সেটাই এখানে বলা হচ্ছে। মুয়াসসারের পাঠে পুরো অংশটাই তখনও ইবরাহীমকে সম্বোধন করে বলা: হে ইবরাহীম, মানুষকে জানিয়ে দাও যে তাদের উপর হজ ফরজ। তারা হেঁটে ও সওয়ার হয়ে তোমার কাছে আসবে, নিজেদের কল্যাণের জায়গায় হাজির হতে।"
          },
          {
            "en": "Yashhadu here does not mean to bear testimony. Al-Baghawi glosses it as li-yahduru, to be present, and al-Qurtubi says the same and defines ash-shuhud as al-hudur, attendance. What is promised is something to be present at, not only something to hear about: the good of the Hajj belongs to those who make the journey of the previous verse and stand where it happens.",
            "bn": "ইয়াশহাদূ শব্দটি এখানে সাক্ষ্য দেওয়ার অর্থে আসেনি। বাগাভী এর ব্যাখ্যা দেন লিয়াহদুরূ দিয়ে, অর্থাৎ যাতে তারা উপস্থিত হয়। কুরতুবীও তাই বলেন, আর সংজ্ঞা দেন: শুহূদ মানে হুদূর, হাজির থাকা। তাহলে প্রতিশ্রুতিটা শুধু কানে শোনার কিছু নয়, নিজে গিয়ে হাজির হওয়ার মতো কিছু। হজের কল্যাণ তাদের, যারা আগের আয়াতের সেই সফর পাড়ি দিয়ে, যেখানে তা ঘটে সেখানে গিয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Markets, Reward or Pardon",
          "bn": "বাজার, সওয়াব নাকি মাফ"
        },
        "p": [
          {
            "en": "What are these benefits? At-Tabari says the people of interpretation differed, and sets out three groups. Some said trade and the goods of this world: Ibn 'Abbas, through Abu Razin, said the markets; Abu Razin himself said their markets; Sa'id ibn Jubayr said trade. Others joined reward in the next life to trade. Mujahid is reported both ways, once as trade and whatever of this world and the next pleases Allah, and once as reward in the hereafter and trade in this world.",
            "bn": "এই কল্যাণগুলো আসলে কী? তাবারী শুরুতেই বলেন, ব্যাখ্যাকারেরা এ নিয়ে মতভেদ করেছেন, তারপর তিনটি দল সাজিয়ে দেখান। কেউ বলেছেন ব্যবসা আর দুনিয়ার লাভ। আবূ রযীনের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন: বাজারগুলো। আবূ রযীন নিজে বলেছেন: তাদের বাজার। সাঈদ ইবন জুবাইর বলেছেন: ব্যবসা। অন্যরা বলেছেন আখিরাতের সওয়াব আর সঙ্গে দুনিয়ার ব্যবসা। মুজাহিদের কাছ থেকে দুরকম শব্দেই কথাটি এসেছে। কোথাও তিনি বলেন ব্যবসা, আর দুনিয়া ও আখিরাতের যা কিছু আল্লাহকে সন্তুষ্ট করে। কোথাও বলেন আখিরাতে সওয়াব, দুনিয়ায় ব্যবসা।"
          },
          {
            "en": "A third group said pardon and forgiveness. At-Tabari gives it from Abu Ja'far, Muhammad ibn 'Ali, in two reports, the first with the single word al-'afw, pardon, and the second with maghfira, forgiveness. Al-Qurtubi adds a reading that at-Tabari does not list, and puts it first as his own gloss: the benefits are the rites themselves, such as 'Arafat and al-Mash'ar al-Haram. Forgiveness and trade follow, each introduced with it is said.",
            "bn": "তৃতীয় দল বলেছেন: মাফ আর মাগফিরাত। তাবারী মতটি এনেছেন আবূ জাফর মুহাম্মাদ ইবন আলীর কাছ থেকে, দুটি বর্ণনায়। প্রথমটিতে শুধু একটি শব্দ, আল-আফও, মাফ। দ্বিতীয়টিতে মাগফিরাত। কুরতুবী এমন একটি ব্যাখ্যা যোগ করেন যা তাবারীর তালিকায় নেই, আর সেটিকেই নিজের ব্যাখ্যা হিসেবে সবার আগে রাখেন: কল্যাণ মানে হজের আচারগুলো নিজেই, যেমন আরাফাত আর মাশআরুল হারাম। এরপর আসে মাগফিরাত আর ব্যবসার কথা, দুটোই 'বলা হয়' দিয়ে শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plural Left Wide Open",
          "bn": "খোলা রাখা বহুবচন"
        },
        "p": [
          {
            "en": "At-Tabari judges the nearest to the truth to be that Allah meant benefits of both kinds, the deeds that please Him and trade, because He made them general: everything the season brings and everything Makkah is visited for, of this world and the next, without singling any of it out by a report or by reason. Al-Qurtubi gives the general reading from Mujahid and 'Ata', says Ibn al-'Arabi chose it, and explains why: it gathers rite, trade, forgiveness and the good of both worlds.",
            "bn": "তাবারীর বিচারে সত্যের সবচেয়ে কাছের কথা হলো, আল্লাহ দুই ধরনের কল্যাণই বুঝিয়েছেন: যে আমল তাঁকে খুশি করে, আর ব্যবসা। কারণ আল্লাহ কল্যাণকে ব্যাপক রেখেছেন। হজের মৌসুম যা কিছু নিয়ে আসে, মক্কায় মানুষ যে কারণেই আসে, দুনিয়ার হোক বা আখিরাতের, সবই এর ভেতরে। কোনো বর্ণনা বা যুক্তি দিয়ে তিনি এর কোনো অংশকে আলাদা করে নির্দিষ্ট করেননি। কুরতুবী ব্যাপক অর্থটি আনেন মুজাহিদ ও আতা থেকে, বলেন ইবনুল আরাবী এটিই বেছে নিয়েছেন, আর কারণও দেন: এ অর্থ হজের আচার, ব্যবসা, মাগফিরাত আর দুই জাহানের কল্যাণ, সবকিছুকে এক করে।"
          },
          {
            "en": "Ibn Kathir gives the same breadth from Ibn 'Abbas: the benefits of the next world are the pleasure of Allah, and those of this world are what the pilgrims gain in profit and trade. He cites 2:198, there is no blame on you in seeking bounty from your Lord, and al-Qurtubi notes there is no disagreement that the bounty there means trade. As-Sa'di adds that some acts of worship can only be done at the House, and that the worldly gains are plain for anyone to see.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে একই ব্যাপ্তির কথা আনেন। আখিরাতের কল্যাণ হলো আল্লাহর সন্তুষ্টি, আর দুনিয়ার কল্যাণ হলো হাজীরা মুনাফা আর ব্যবসায় যা পায়। তিনি ২:১৯৮ আয়াতের উল্লেখ করেন: তোমাদের রবের অনুগ্রহ খোঁজায় তোমাদের কোনো দোষ নেই। কুরতুবী জানান, সেখানে অনুগ্রহ মানে যে ব্যবসা, তাতে কোনো মতভেদ নেই। সাদী যোগ করেন, কিছু ইবাদত আছে যা কেবল ওই ঘরের কাছেই করা যায়। আর দুনিয়াবি লাভের কথা তো সবার চোখের সামনেই।"
          },
          {
            "en": "Ma'arif al-Qur'an notices that manafi' comes without the definite article, and takes that as pointing to benefits without a fixed limit, spiritual and material. Among the spiritual ones it cites a report from Abu Hurayrah, which al-Bukhari records (1521): \"Narrated Abu Huraira: The Prophet (p.b.u.h) said, 'Whoever performs Hajj for Allah's pleasure and does not have sexual relations with his wife, and does not do evil or sins then he will return (after Hajj free from all sins) as if he were born anew.'\"",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, মানাফি শব্দটি নির্দিষ্টবাচক আলিফ-লাম ছাড়া এসেছে। তার মতে এটি এমন কল্যাণের দিকে ইশারা, যার কোনো বাঁধা সীমা নেই, আত্মিকও আছে, বস্তুগতও আছে। আত্মিক কল্যাণের দৃষ্টান্তে সে আবূ হুরাইরা (রাঃ)-এর একটি বর্ণনা আনে, যা বুখারী উদ্ধৃত করেছেন (১৫২১): নবী ﷺ বলেছেন, \"যে আল্লাহর জন্য হজ করল, অশ্লীল কথা ও কাজে জড়াল না, গুনাহেও লিপ্ত হলো না, সে ফিরে আসবে সেই দিনের মতো, যেদিন তার মা তাকে জন্ম দিয়েছিল।\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Four Answers on the Days",
          "bn": "দিন নিয়ে চারটি জবাব"
        },
        "p": [
          {
            "en": "Wa-yadhkuru isma llahi fi ayyamin ma'lumat: and mention the name of Allah on known days. Which days? Ibn Kathir sets out four views. The first is the ten days of Dhu l-Hijja, from Ibn 'Abbas through Sa'id ibn Jubayr, a report he says al-Bukhari gives without its chain but in a form of certainty. Al-Baghawi calls it the view of most mufassirun, and says the days are called known because people take care to reckon them, the Hajj falling at their end.",
            "bn": "ওয়া ইয়াযকুরুসমাল্লাহি ফী আইয়ামিম মা'লূমাত: আর নির্দিষ্ট দিনগুলোতে আল্লাহর নাম উচ্চারণ করে। কোন দিনগুলো? ইবন কাসীর চারটি মত সাজান। প্রথম মত: জিলহজের প্রথম দশটি দিন। এটি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা। ইবন কাসীর বলেন, বুখারী এটি সনদ ছাড়া আনলেও নিশ্চয়তার ভঙ্গিতে এনেছেন। বাগাভী একে অধিকাংশ মুফাসসিরের মত বলেন। দিনগুলোকে 'জানা' বলা হয়েছে, কারণ মানুষ যত্ন করে এর হিসাব রাখে, হজ যে এর শেষ মাথায়।"
          },
          {
            "en": "The second is the Day of Sacrifice and the three days after it, from Ibn 'Abbas through Miqsam; al-Baghawi reports it from 'Ali. The third is the Day of Sacrifice and the two days after it: Ibn 'Umar, by a chain Ibn Kathir calls sound up to him, counted the known days and the counted days together as four. The fourth adds 'Arafa: Ibn Kathir gives 'Arafa, the Day of Sacrifice and the day after, and Zayd ibn Aslam's 'Arafa, the Day of Sacrifice and the days of tashriq, which al-Baghawi reports from Ibn 'Abbas through 'Ata'.",
            "bn": "দ্বিতীয় মত: কুরবানীর দিন আর তার পরের তিনটি দিন। এটি মিকসামের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা। বাগাভী মতটি আলী (রাঃ) থেকে বর্ণনা করেন। তৃতীয় মত: কুরবানীর দিন আর তার পরের দুটি দিন। ইবন কাসীর যে সনদকে ইবন উমার (রাঃ) পর্যন্ত বিশুদ্ধ বলেন, তাতে ইবন উমার 'জানা দিন' আর 'গোনা দিন' মিলিয়ে মোট চারটি দিন ধরেছেন। চতুর্থ মতে আরাফার দিনও ঢুকে পড়ে। ইবন কাসীর একটি রূপ দেন: আরাফা, কুরবানীর দিন আর তার পরের দিন। আরেকটি রূপ যায়দ ইবন আসলামের: আরাফা, কুরবানীর দিন আর আইয়ামে তাশরীক। বাগাভী এই শেষ কথাটি আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন।"
          },
          {
            "en": "Ibn Kathir notes that the second and third views draw support from the verse's own words, over what He has provided them of livestock, since that means naming Allah at the slaughter; al-Baghawi reports that az-Zajjaj chose the Day of Sacrifice with the days of tashriq for the same reason. At-Tabari lists three views here and refers the decision back to his commentary on al-Baqara. Al-Muyassar gives the tenth and three days after; Ma'arif al-Qur'an gives the tenth to the twelfth. Ibn 'Abbas himself is reported on more than a single side, and this article settles none of it.",
            "bn": "ইবন কাসীর দেখান, দ্বিতীয় আর তৃতীয় মত আয়াতের নিজের শব্দ থেকেই সমর্থন পায়: তিনি তাদের যে চতুষ্পদ জন্তু রিযিক হিসেবে দিয়েছেন, তার উপর। কারণ এর মানে জবাইয়ের সময় আল্লাহর নাম নেওয়া। বাগাভী জানান, যাজ্জাজও একই কারণে কুরবানীর দিন আর আইয়ামে তাশরীককে বেছে নিয়েছেন। তাবারী এখানে তিনটি মত গুনিয়ে মীমাংসার জন্য পাঠককে সূরা বাকারার তাফসীরে ফেরত পাঠান। মুয়াসসার বলে দশম দিন আর তার পরের তিনটি দিন। মাআরিফুল কুরআন বলে দশম থেকে দ্বাদশ। ইবন আব্বাস (রাঃ) থেকেই একাধিক দিকের বর্ণনা এসেছে। এ লেখা কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ten Days Carry",
          "bn": "দশটি দিনের মর্যাদা"
        },
        "p": [
          {
            "en": "Under the first view Ibn Kathir brings the hadith of Ibn 'Abbas with al-Bukhari's own chain. Al-Bukhari records it (969): \"Narrated Ibn `Abbas: The Prophet (ﷺ) said, 'No good deeds done on other days are superior to those done on these (first ten days of Dhul Hijja).' Then some companions of the Prophet (ﷺ) said, 'Not even Jihad?' He replied, 'Not even Jihad, except that of a man who does it by putting himself and his property in danger (for Allah's sake) and does not return with any of those things.'\"",
            "bn": "প্রথম মতের আলোচনায় ইবন কাসীর বুখারীর নিজস্ব সনদে ইবন আব্বাস (রাঃ)-এর হাদীসটি আনেন। বুখারী এটি বর্ণনা করেছেন (৯৬৯): নবী ﷺ বলেছেন, \"অন্য কোনো দিনের আমল এই দিনগুলোর (জিলহজের প্রথম দশটি দিনের) আমলের চেয়ে উত্তম নয়।\" কয়েকজন সাহাবী জিজ্ঞেস করলেন, \"জিহাদও নয়?\" তিনি বললেন, \"জিহাদও নয়। তবে সেই মানুষের কথা আলাদা, যে নিজের জান আর মাল ঝুঁকিতে ফেলে (আল্লাহর পথে) বেরিয়ে গেল, আর এর কোনো কিছু নিয়েই ফিরল না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "At-Tirmidhi records it too (757), with the wording those ten days, and grades it hasan sahih gharib. It supports the first view without by itself deciding what the verse means. Ibn Kathir also relays from al-Bukhari that Ibn 'Umar and Abu Hurayrah would go out to the market in the ten days and say the takbir, and the people said it with them. He records a debate as well: some rank these ten above the last ten of Ramadan, others prefer Ramadan's for the Night of Decree, and others say these days are better and those nights.",
            "bn": "তিরমিযীও হাদীসটি বর্ণনা করেছেন (৭৫৭), 'এই দশটি দিন' শব্দে, আর একে হাসান সহীহ গরীব বলেছেন। প্রথম মতের পেছনে এর সমর্থন আছে, তবে আয়াতের অর্থ এটি একাই ঠিক করে দেয় না। ইবন কাসীর বুখারী থেকে আরও জানান, ইবন উমার (রাঃ) আর আবূ হুরাইরা (রাঃ) এই দশ দিনে বাজারে গিয়ে তাকবীর দিতেন, আর তাঁদের সঙ্গে লোকেরাও তাকবীর দিত। তিনি একটি বিতর্কও তুলে ধরেন। কেউ এই দশটি দিনকে রমজানের শেষ দশকের উপরে রাখেন। কেউ লাইলাতুল কদরের কারণে রমজানের শেষ দশককে এগিয়ে রাখেন। আর কেউ মাঝামাঝি পথ নেন: এই দিনগুলোর দিন উত্তম, ওই দিনগুলোর রাত।"
          }
        ]
      },
      {
        "h": {
          "en": "His Name Over the Provision",
          "bn": "রিযিকের উপর তাঁর নাম"
        },
        "p": [
          {
            "en": "The remembrance named here has an object: 'ala ma razaqahum min bahimati l-an'am, over what He has provided them of livestock. Al-Qurtubi says the mention of Allah's name means the tasmiya at slaughter, such as saying bismillah wa-llahu akbar, O Allah, from You and for You, or reciting my prayer and my sacrifice from 6:162. He gives the reason: the unbelievers slaughtered over the names of their idols, so the Lord made plain that slaughter is due in His name. At-Tabari identifies the animals as the offerings and sacrificial camels the pilgrims brought, of camels, cattle and sheep.",
            "bn": "এখানে যে জিকিরের কথা, তার একটা লক্ষ্য আছে: আলা মা রাযাকাহুম মিন বাহীমাতিল আনআম, তিনি তাদের যে চতুষ্পদ জন্তু রিযিক হিসেবে দিয়েছেন তার উপর। কুরতুবী বলেন, আল্লাহর নাম উচ্চারণ মানে জবাইয়ের সময় তাসমিয়া। যেমন বলা: বিসমিল্লাহি ওয়াল্লাহু আকবার, হে আল্লাহ, তোমার কাছ থেকে, তোমারই জন্য। অথবা ৬:১৬২ আয়াতের 'আমার নামাজ, আমার কুরবানী' পড়া। কারণটাও তিনি বলেন। কাফেররা জবাই করত তাদের মূর্তির নামে। তাই রব স্পষ্ট করে দিলেন, জবাই হতে হবে তাঁর নামে। তাবারী পশুগুলোকে চিহ্নিত করেন হাজীদের আনা হাদী আর কুরবানীর উট হিসেবে, যা উট, গরু আর ছাগল-ভেড়া থেকে।"
          },
          {
            "en": "Ibn Kathir names the livestock as camels, cattle, and sheep and goats, as Surat al-An'am lays them out in eight in pairs (6:143). The verb is razaqahum, He provided them: the animal is a gift before it is an offering. As-Sa'di says the name is spoken in thanks for what He provided and made easy. Ma'arif al-Qur'an puts it bluntly: the main object of this slaughter is not the meat but the name of Allah recited over the animal, which is the essence of the worship, and the meat is a further favour. The phrase returns in 22:34, said there of every community given a rite.",
            "bn": "ইবন কাসীর চতুষ্পদ জন্তুগুলোর নাম দেন: উট, গরু আর ছাগল-ভেড়া, সূরা আনআমে যেমন জোড়ায় জোড়ায় আটটি করে গোনা হয়েছে (৬:১৪৩)। ক্রিয়াপদটি রাযাকাহুম, তিনি তাদের রিযিক দিয়েছেন। অর্থাৎ পশুটি কুরবানী হওয়ার আগে একটি দান। সাদী বলেন, আল্লাহ যা দিয়েছেন আর সহজ করে দিয়েছেন, তার শোকর হিসেবেই নামটি নেওয়া হয়। মাআরিফুল কুরআন সোজাসুজি বলে: এই জবাইয়ের মূল উদ্দেশ্য গোশত নয়, বরং পশুর উপর উচ্চারিত আল্লাহর নাম। সেটাই ইবাদতের প্রাণ। গোশত তার উপর বাড়তি এক অনুগ্রহ। একই কথা আবার আসে ২২:৩৪ আয়াতে, সেখানে প্রত্যেক জাতির প্রসঙ্গে, যাদের ইবাদতের রীতি দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave to Eat One's Own",
          "bn": "নিজের কুরবানী খাওয়ার অনুমতি"
        },
        "p": [
          {
            "en": "Fa-kulu minha: so eat of them. At-Tabari calls it a command of permission, not of obligation, and argues from agreement: all the authorities hold that a man who slaughters his offering there and does not eat from it has neglected no duty, so eating cannot be a duty. Mujahid, Ibrahim and 'Ata', in his reports, called it a rukhsa, a concession: eat if you wish, or do not. Mujahid compares it to 5:2, when you leave ihram, hunt, and 62:10, when the prayer is ended, disperse.",
            "bn": "ফাকুলূ মিনহা: তাই তা থেকে খাও। তাবারী একে বলেন অনুমতির আদেশ, বাধ্যবাধকতার নয়। যুক্তি দেন সবার ঐকমত্য থেকে। সব আলিমই মানেন, যে সেখানে নিজের হাদী জবাই করে তা থেকে খেল না, সে কোনো ফরজ ছেড়ে দেয়নি। কাজেই খাওয়া ফরজ হতে পারে না। তাঁর বর্ণনায় মুজাহিদ, ইবরাহীম আর আতা একে বলেছেন রুখসাত, ছাড়: চাইলে খাও, না চাইলে খেয়ো না। মুজাহিদ এর তুলনা দেন ৫:২ আয়াতের সঙ্গে, ইহরাম খুললে শিকার করো, আর ৬২:১০ আয়াতের সঙ্গে, নামাজ শেষ হলে ছড়িয়ে পড়ো।"
          },
          {
            "en": "Ibn Kathir calls the view that eating is obligatory strange, gharib, and says most hold it a concession or a recommendation. Al-Qurtubi gives recommendation to the majority, and says a stray group made both eating and feeding obligatory from the outward wording. Ibn Kathir has Malik, through Ibn Wahb, liking that a man eat from his sacrifice because Allah says eat. The same command comes again in 22:36.",
            "bn": "খাওয়া ওয়াজিব, এই মতকে ইবন কাসীর বলেন গরীব, অদ্ভুত। তাঁর মতে অধিকাংশের কাছে এটি ছাড় অথবা মুস্তাহাব। কুরতুবী মুস্তাহাব হওয়ার মতটিকে জমহুরের মত বলেন, আর জানান, একটি বিচ্ছিন্ন দল শব্দের বাহ্যিক রূপ ধরে খাওয়া আর খাওয়ানো দুটোকেই ওয়াজিব বানিয়েছিল। ইবন কাসীর ইবন ওয়াহবের সূত্রে মালিকের কথা আনেন: নিজের কুরবানী থেকে খাওয়া তাঁর পছন্দ, কারণ আল্লাহ বলেছেন 'খাও'। একই আদেশ আবার এসেছে ২২:৩৬ আয়াতে।"
          },
          {
            "en": "Why tell people to eat at all? Ibrahim an-Nakha'i, in Ibn Kathir, says the idolaters did not eat from their sacrifices, so the Muslims were given leave; al-Baghawi says the people of the Jahiliyya ate nothing of the meat of their offerings, and al-Qurtubi that Allah commanded His Prophet ﷺ to differ from them. The Prophet's own practice is reported by Jabir in his account of the Farewell Hajj, recorded by Muslim (1218): after the sacrifice he ordered a piece from each camel to be cooked in a pot, and he and 'Ali ate of the meat and drank of the broth.",
            "bn": "খেতে বলারই বা দরকার কেন? ইবন কাসীরে ইবরাহীম নাখঈর কথা আছে: মুশরিকরা নিজেদের কুরবানী থেকে খেত না, তাই মুসলিমদের অনুমতি দেওয়া হলো। বাগাভী বলেন, জাহিলিয়াতের লোকেরা তাদের হাদীর গোশত থেকে কিছুই খেত না। কুরতুবী বলেন, আল্লাহ তাঁর নবী ﷺ-কে তাদের উল্টো করার আদেশ দিলেন। নবী ﷺ নিজে কী করেছিলেন, তা জাবির (রাঃ) বিদায় হজের বিবরণে জানান, যা মুসলিম বর্ণনা করেছেন (১২১৮)। কুরবানীর পর তিনি প্রতিটি উট থেকে এক টুকরো করে নিয়ে হাঁড়িতে রান্না করার আদেশ দেন। তারপর তিনি আর আলী (রাঃ) সেই গোশত খান, ঝোলও পান করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Worn Down and Empty-Handed",
          "bn": "দুর্দশায় জীর্ণ, হাত শূন্য"
        },
        "p": [
          {
            "en": "Wa-at'imu l-ba'isa l-faqir: and feed the miserable and poor. At-Tabari defines al-ba'is as a person afflicted by hunger, chronic illness and need, and al-faqir as a person who has nothing. In his report from Ibn 'Abbas the phrase means the chronically ill poor man. Al-Qurtubi reads al-faqir as a description of al-ba'is, a single person touched by bu's, hardship and severe poverty, and notes that the word is also used of someone struck by a calamity even when he is not poor.",
            "bn": "ওয়া আতইমুল বাইসাল ফাকীর: আর দুর্দশাগ্রস্ত অভাবীকে খাওয়াও। তাবারীর সংজ্ঞায় বাইস সেই মানুষ, যাকে ক্ষুধা, দীর্ঘস্থায়ী রোগ আর অভাব কাবু করেছে। আর ফাকীর সে, যার কিছুই নেই। ইবন আব্বাস (রাঃ) থেকে তাঁর বর্ণনায় এর অর্থ দীর্ঘ রোগে পঙ্গু অভাবী মানুষ। কুরতুবী ফাকীর শব্দটিকে বাইসের বিশেষণ হিসেবে পড়েন, অর্থাৎ দুজন নয়, একই মানুষ। যাকে বু'স, মানে কষ্ট আর কঠিন দারিদ্র্য, ছুঁয়ে গেছে। তিনি এটাও জানান, কেউ গরীব না হলেও কোনো বিপদে পড়লে তাকেও বাইস বলা হয়।"
          },
          {
            "en": "The early authorities draw the figure differently. 'Ikrima said al-ba'is is the person driven by need, with misery upon him, and al-faqir the person who holds back from asking. In at-Tabari, Mujahid's ba'is is the person who stretches out his hands to you; in Ibn Kathir's text Mujahid says he is the person who does not stretch out his hand, so the two books carry opposite wordings from him, and neither is preferred here. Qatada said the chronically ill, Muqatil ibn Hayyan the blind, and Ibn Zayd identified him with al-qani', a word that 22:36 takes up.",
            "bn": "প্রথম যুগের আলিমরা মানুষটির ছবি আঁকেন ভিন্ন ভিন্নভাবে। ইকরিমা বলেন, বাইস হলো অভাবে নিরুপায় মানুষ, দুর্দশা যার উপর চেপে আছে। আর ফাকীর সে, যে চাওয়া থেকে নিজেকে সংযত রাখে। তাবারীর বর্ণনায় মুজাহিদের বাইস সে, যে আপনার দিকে হাত বাড়িয়ে দেয়। ইবন কাসীরের পাঠে মুজাহিদ বলেন উল্টো: যে হাত বাড়ায় না। দুই কিতাবে তাঁর কাছ থেকে দুটি বিপরীত শব্দ এসেছে, এখানে কোনোটিকে এগিয়ে রাখা হচ্ছে না। কাতাদা বলেছেন দীর্ঘস্থায়ী রোগী, মুকাতিল ইবন হাইয়ান বলেছেন অন্ধ। আর ইবন যায়দ তাকে কানি' বলেছেন, যে শব্দটি ২২:৩৬ আয়াতে আসে।"
          },
          {
            "en": "As-Sa'di and al-Muyassar keep to the core: a person whose poverty is severe. Whichever face is meant, the verse joins its two commands in a single breath. The pilgrims came from far roads to witness benefits for themselves, and the instruction that closes the verse sends part of that benefit straight to people who could not have come for it on their own.",
            "bn": "সাদী আর মুয়াসসার মূল কথাতেই থাকেন: যার দারিদ্র্য কঠিন। যে চেহারাই উদ্দেশ্য হোক, আয়াত দুটি আদেশকে এক নিঃশ্বাসে জুড়ে দিয়েছে। হাজীরা দূরের পথ পাড়ি দিয়ে এসেছিলেন নিজেদের কল্যাণ দেখতে। আর আয়াতের শেষ নির্দেশটি সে কল্যাণের একটা অংশ সোজা পৌঁছে দেয় এমন মানুষের কাছে, যারা নিজের জোরে তার জন্য আসতে পারত না।"
          }
        ]
      }
    ]
  },
  "22:30": {
    "sections": [
      {
        "h": {
          "en": "One Word Closing the Rites",
          "bn": "অনুষ্ঠানের শেষে একটি শব্দ"
        },
        "p": [
          {
            "en": "Dhalika: that. The verse opens on a single pointing word. At-Tabari reads it as pointing back to what 22:29 has just commanded, ending the pilgrims' unkemptness, fulfilling their vows and circling the Ancient House: that is the obligation upon you, people, in your Hajj. Ibn Kathir reads it a little wider: this is what We commanded of obedience in performing the rites, and the great reward of whoever does it. The Muyassar draws the consequence: so honour it.",
            "bn": "যালিকা: এটাই। আয়াতটি শুরু হয় একটিমাত্র ইঙ্গিতবাচক শব্দে। তাবারীর মতে শব্দটি ইঙ্গিত করে ঠিক আগের ২২:২৯ আয়াতের আদেশগুলোর দিকে: হাজীদের দৈহিক অপরিচ্ছন্নতা দূর করা, মানত পূর্ণ করা আর প্রাচীন ঘরের তাওয়াফ। হে মানুষ, এটাই তোমাদের হজ্জে তোমাদের উপর ফরয। ইবন কাসীর একটু বড় করে পড়েন: হজ্জের অনুষ্ঠান পালনে আমি যে আনুগত্যের আদেশ দিয়েছি, এটাই তা, আর যে তা করে তার জন্য রয়েছে বিরাট প্রতিদান। মুয়াসসার এর ফল টেনে বলে: কাজেই একে সম্মান করো।"
          },
          {
            "en": "Al-Qurtubi looks at the grammar. Dhalika may be the predicate of an unstated subject, your obligation is that, or the object of an unstated verb, comply with that. The word is a hinge. Behind it lies the Hajj passage that began at 22:26 with the site of the House designated for Ibrahim (AS); ahead of it the verse names the hurumat of Allah, and the commentators differ on how far that word reaches.",
            "bn": "কুরতুবী দেখেন ব্যাকরণের দিক। যালিকা হতে পারে এক অনুক্ত উদ্দেশ্যের বিধেয়, অর্থাৎ তোমাদের ফরয এটাই। আবার হতে পারে এক অনুক্ত ক্রিয়ার কর্ম, অর্থাৎ এটা পালন করো। শব্দটি যেন দরজার কব্জা। এর পেছনে হজ্জের সেই আলোচনা, যা ২২:২৬ আয়াতে ইবরাহীম (আঃ)-এর জন্য ঘরের স্থান নির্ধারণ করে দেওয়ার কথা দিয়ে শুরু হয়েছিল। আর সামনে আয়াতটি উল্লেখ করে আল্লাহর 'হুরুমাত', আর শব্দটি কতদূর বিস্তৃত, তা নিয়ে তাফসীরকারদের মত ভিন্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far Hurumat Reaches",
          "bn": "হুরুমাত শব্দের পরিসর"
        },
        "p": [
          {
            "en": "Hurumat is the plural of hurma, a thing held inviolable. Al-Baghawi gives two definitions from the philologists: al-Layth says the hurumat of Allah are what may not be violated, and az-Zajjaj says a hurma is what must be upheld and whose neglect is forbidden. The commentators then ask which things the verse means here, and their answers run from a short list of sacred places to the whole of the law.",
            "bn": "হুরুমাত শব্দটি 'হুরমা'-র বহুবচন, অর্থাৎ যা অলঙ্ঘ্য বলে মানা হয়। বাগাভী ভাষাবিদদের কাছ থেকে দুটি সংজ্ঞা আনেন। লাইস বলেন, আল্লাহর হুরুমাত হলো সেসব জিনিস, যা লঙ্ঘন করা বৈধ নয়। যাজ্জাজ বলেন, হুরমা হলো তা, যা পালন করা আবশ্যক আর যাতে অবহেলা করা নিষিদ্ধ। এরপর তাফসীরকারেরা প্রশ্ন তোলেন, এখানে আয়াতটি ঠিক কোন জিনিসগুলো বোঝাচ্ছে। তাঁদের উত্তর কয়েকটি পবিত্র স্থানের ছোট তালিকা থেকে শুরু করে গোটা শরীয়ত পর্যন্ত বিস্তৃত।"
          },
          {
            "en": "Mujahid, in the report at-Tabari and Ibn Kathir both carry through Ibn Jurayj, says: the hurma is Makkah, the Hajj and the Umrah, and every act of disobedience Allah has forbidden. Ibn Kathir adds that Ibn Zayd said the same. The other two books give Ibn Zayd a list of places instead, and not the same list. In at-Tabari he names al-Mash'ar al-Haram, the Sacred House, the Sacred Mosque and the Sacred Land. In al-Baghawi he names the Sacred House, the Sacred Land, the Sacred Month, the Sacred Mosque and ihram.",
            "bn": "ইবন জুরাইজের সূত্রে তাবারী ও ইবন কাসীর দুজনেই মুজাহিদের যে বর্ণনা আনেন, তাতে তিনি বলেন: হুরমা হলো মক্কা, হজ্জ ও উমরা, আর আল্লাহ যত পাপ নিষেধ করেছেন তার সবকিছু। ইবন কাসীর যোগ করেন, ইবন যায়দও একই কথা বলেছেন। অথচ অন্য দুটি গ্রন্থে ইবন যায়দের মুখে আছে স্থানের একটি তালিকা, আর সে তালিকাও এক নয়। তাবারীর বর্ণনায় তিনি বলেন মাশআরুল হারাম, বাইতুল হারাম, মাসজিদুল হারাম ও বালাদুল হারামের কথা। বাগাভীর বর্ণনায় তিনি বলেন বাইতুল হারাম, বালাদুল হারাম, পবিত্র মাস, মাসজিদুল হারাম ও ইহরামের কথা।"
          },
          {
            "en": "Al-Qurtubi ties the word to its setting: the hurumat meant here are the acts of Hajj that 22:29 has just listed, and honouring the sacred places enters into them; in sum, obedience to the command in its obligations and sunnas. Al-Baghawi notes that some took the word to mean the rites, because of the verses joined to it. As-Sa'di reads it widest: everything that has sanctity and that Allah commanded to be respected, the rites, the sanctuary, ihram, the offerings and every act of worship. Ma'arif al-Qur'an says simply: the religious laws.",
            "bn": "কুরতুবী শব্দটিকে প্রসঙ্গের সাথে বাঁধেন। তাঁর মতে এখানে হুরুমাত মানে হজ্জের সেই কাজগুলো, যার তালিকা ঠিক আগে ২২:২৯ আয়াতে এসেছে, আর পবিত্র স্থানগুলোর সম্মানও এর মধ্যে পড়ে। এক কথায়, ফরয ও সুন্নাত মিলিয়ে আল্লাহর আদেশ পালন। বাগাভী জানান, কেউ কেউ শব্দটির অর্থ নিয়েছেন হজ্জের অনুষ্ঠান, কারণ সংলগ্ন আয়াতগুলো সেদিকেই ইঙ্গিত করে। সা'দী নেন সবচেয়ে বিস্তৃত অর্থ: যার কোনো পবিত্রতা আছে আর যাকে সম্মান করার আদেশ আল্লাহ দিয়েছেন, সবই এর মধ্যে। হজ্জের সব অনুষ্ঠান, হারাম এলাকা, ইহরাম, কুরবানীর পশু আর প্রতিটি ইবাদত। মাআরিফুল কুরআন সংক্ষেপে বলে: দ্বীনের বিধিবিধান।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Shown by Keeping Clear",
          "bn": "দূরে থাকাই যেখানে সম্মান"
        },
        "p": [
          {
            "en": "Ibn Kathir reads yu'azzim, honours, as a kind of restraint: whoever avoids disobeying Allah and what He has forbidden, and for whom committing it is a grave thing in his own eyes. At-Tabari keeps it inside the pilgrimage: whoever avoids what Allah told him to avoid while in ihram, out of reverence for Allah's limits, lest he fall into them, and for His sanctities, lest he treat them as lawful. Al-Baghawi: honouring them means keeping clear of them.",
            "bn": "ইবন কাসীর 'ইউআযযিম', অর্থাৎ সম্মান করে, শব্দটিকে পড়েন এক ধরনের সংযম হিসেবে: যে আল্লাহর অবাধ্যতা আর তাঁর নিষিদ্ধ কাজ এড়িয়ে চলে, আর সেসব করা যার নিজের চোখে গুরুতর ব্যাপার। তাবারী কথাটিকে হজ্জের ভেতরেই রাখেন: ইহরাম অবস্থায় আল্লাহ যা এড়িয়ে চলতে বলেছেন, যে তা এড়িয়ে চলে আল্লাহর সীমারেখার প্রতি শ্রদ্ধা থেকে, যাতে তাতে জড়িয়ে না পড়ে, আর তাঁর পবিত্র বিষয়গুলোর প্রতি শ্রদ্ধা থেকে, যাতে সেগুলোকে বৈধ মনে না করে। বাগাভী বলেন: এগুলোর সম্মান মানে এগুলো থেকে দূরে থাকা।"
          },
          {
            "en": "As-Sa'di and the Muyassar put the weight on doing. For as-Sa'di, honouring Allah's hurumat is revering them with the heart, loving them and completing their servitude in them, without carelessness, laziness or reluctance. The Muyassar counts the rites among them, honoured by performing them completely and sincerely for Allah. The emphasis differs: restraint from what He forbade in the first group, full-hearted performance of what He commanded in the second.",
            "bn": "সা'দী ও মুয়াসসার জোর দেন করার দিকে। সা'দীর মতে আল্লাহর হুরুমাতের সম্মান মানে অন্তর দিয়ে এগুলোকে মর্যাদা দেওয়া, ভালোবাসা, আর এগুলোতে দাসত্ব পরিপূর্ণ করা, কোনো অবহেলা, আলস্য বা অনীহা ছাড়া। মুয়াসসার হজ্জের অনুষ্ঠানগুলোকেও এর মধ্যে গণ্য করে, যার সম্মান হলো আল্লাহর জন্য একনিষ্ঠভাবে সেগুলো পূর্ণভাবে আদায় করা। পার্থক্যটা জোরের জায়গায়: প্রথম দলের কাছে নিষিদ্ধ কাজ থেকে সংযম, দ্বিতীয় দলের কাছে আদিষ্ট কাজ পূর্ণ মনোযোগে পালন।"
          },
          {
            "en": "Fa-huwa khayrun lahu: then it is better for him. Al-Qurtubi offers two readings. It may compare: honouring them is better for him with his Lord than treating any of them lightly. Or khayr may not compare at all but promise good he will benefit from. Where the good arrives is read differently too. At-Tabari and al-Baghawi place it in the Hereafter; as-Sa'di says it is good for him in his religion, his world and his Hereafter; the Muyassar says in this world and the next.",
            "bn": "ফাহুয়া খাইরুল লাহু: তবে তা তার জন্য উত্তম। কুরতুবী দুটি পাঠ দেন। এটি তুলনা হতে পারে: এগুলোর কোনোটিকে হালকা করে দেখার চেয়ে সম্মান করা তার রবের কাছে তার জন্য উত্তম। আবার 'খাইর' শব্দটি তুলনা না হয়ে প্রতিশ্রুতিও হতে পারে: এক কল্যাণ, যা থেকে সে উপকৃত হবে। কল্যাণটি কোথায় পৌঁছায়, তা নিয়েও পাঠ ভিন্ন। তাবারী ও বাগাভী একে রাখেন আখিরাতে। সা'দী বলেন, তা তার দ্বীন, দুনিয়া ও আখিরাত সবখানেই তার জন্য কল্যাণ। মুয়াসসার বলে দুনিয়া ও আখিরাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Livestock Released From Taboo",
          "bn": "নিষেধের বাঁধন খোলা পশু"
        },
        "p": [
          {
            "en": "Wa-uhillat lakum al-an'am: and the livestock are made lawful to you. At-Tabari explains: Allah has made the livestock lawful for you to eat once you have slaughtered them properly, and has forbidden you none of them as a bahira, a sa'iba, a wasila or a ham, nor what you had set aside from them for your gods. Ibn Kathir names the same four categories. The Muyassar states the point outright: the verse annuls what the Arabs used to forbid of some of their livestock.",
            "bn": "ওয়া উহিল্লাত লাকুমুল আনআম: আর চতুষ্পদ জন্তু তোমাদের জন্য হালাল করা হয়েছে। তাবারী ব্যাখ্যা করেন: আল্লাহ তোমাদের জন্য চতুষ্পদ জন্তু খাওয়া হালাল করেছেন, যখন তোমরা সেগুলো যথাযথভাবে যবেহ করো। বাহীরা, সাইবা, ওয়াসীলা বা হাম নাম দিয়ে তিনি এগুলোর কোনোটিকেই তোমাদের উপর হারাম করেননি, আর তোমরা তোমাদের দেবতাদের জন্য যেগুলো আলাদা করে রেখেছিলে, সেগুলোকেও না। ইবন কাসীরও একই চারটি শ্রেণির নাম নেন। মুয়াসসার কথাটা সরাসরি বলে: আরবরা তাদের কিছু পশুকে নিজেরা যে হারাম করে রেখেছিল, আয়াতটি তা বাতিল করে দেয়।"
          },
          {
            "en": "Al-Qurtubi, al-Baghawi and as-Sa'di name the an'am as camels, cattle and sheep. Al-Qurtubi explains why the ruling sits in a Hajj passage: the Hajj includes slaughter, so the verse makes clear what may lawfully be slaughtered and eaten. As-Sa'di sees a double favour in it: these animals are lawful food, and Allah also made them part of the rites by which a servant draws near to Him.",
            "bn": "কুরতুবী, বাগাভী ও সা'দী আনআম বলতে বোঝান উট, গরু ও ছাগল-ভেড়া। কুরতুবী ব্যাখ্যা করেন, হজ্জের আলোচনার মধ্যে এই বিধান কেন এল: হজ্জে পশু যবেহ আছে, তাই আয়াতটি স্পষ্ট করে দেয় কোন পশু যবেহ করা ও তার গোশত খাওয়া হালাল। সা'দী এতে দেখেন দ্বিগুণ অনুগ্রহ: এই পশুগুলো হালাল খাদ্য, আবার আল্লাহ এগুলোকে সেই অনুষ্ঠানগুলোর অংশও করেছেন, যার মাধ্যমে বান্দা তাঁর নৈকট্য লাভ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception Already Named",
          "bn": "যে ব্যতিক্রম আগেই বলা"
        },
        "p": [
          {
            "en": "Illa ma yutla 'alaykum: except what is recited to you. Ibn Kathir, al-Baghawi and as-Sa'di identify it as the list in 5:3, which opens: carrion, blood, the flesh of swine and what is dedicated to other than Allah. Ibn Kathir says this was at-Tabari's view, and that at-Tabari relayed it from Qatada. At-Tabari spells the list out in full, down to what was slaughtered on the stone altars, and closes it by saying that all of it is rijs, filth.",
            "bn": "ইল্লা মা ইউতলা আলাইকুম: তবে যা তোমাদের পড়ে শোনানো হয়। ইবন কাসীর, বাগাভী ও সা'দী একে চিহ্নিত করেন ৫:৩ আয়াতের তালিকা হিসেবে, যার শুরু এভাবে: মৃত পশু, রক্ত, শূকরের গোশত আর আল্লাহ ছাড়া অন্যের নামে উৎসর্গ করা পশু। ইবন কাসীর বলেন, এটা তাবারীর মত, আর তাবারী তা কাতাদা থেকে বর্ণনা করেছেন। তাবারী পুরো তালিকাটি বলেন, পূজার বেদীতে যবেহ করা পশু পর্যন্ত, আর শেষে বলেন, এর সবই 'রিজস', অপবিত্র।"
          },
          {
            "en": "The report at-Tabari gives from Qatada is shorter: except carrion, and what Allah's name was not mentioned over. Al-Qurtubi records a second view under it is said: the exception means game, which is not lawful while you are in ihram, the wording of 5:1. At-Tabari's word rijs is the very word the verse uses next. As-Sa'di builds the same bridge in his own terms: forbidding these things was a mercy, cleansing His servants of shirk and of false speech, and for that reason the verse goes on, so shun.",
            "bn": "কাতাদা থেকে তাবারী যে বর্ণনা আনেন, তা আরও সংক্ষিপ্ত: মৃত পশু, আর যার উপর আল্লাহর নাম নেওয়া হয়নি, তা ছাড়া। কুরতুবী 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন: ব্যতিক্রম বলতে বোঝানো হয়েছে শিকার, যা ইহরাম অবস্থায় হালাল নয়, ৫:১ আয়াতের ভাষায়। তাবারীর 'রিজস' শব্দটিই আয়াত ঠিক পরে ব্যবহার করে। সা'দী নিজের ভাষায় একই সেতু বাঁধেন: এগুলো হারাম করা ছিল রহমত, বান্দাদের শিরক ও মিথ্যা কথা থেকে পবিত্র করার জন্য। এ কারণেই আয়াত এরপর বলে, কাজেই বর্জন করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Idols Given the Name Filth",
          "bn": "মূর্তির নাম যখন অপবিত্রতা"
        },
        "p": [
          {
            "en": "Fa-jtanibu ar-rijsa mina al-awthan: so shun the filth of idols. Al-Qurtubi defines both nouns. Rijs is a filthy thing. A wathan is a figure of wood, iron, gold, silver or the like, which the Arabs used to set up and worship; the word comes from wathana, to stay fixed, because an idol is planted in a spot and never leaves it. Al-Qurtubi and al-Baghawi both say it is called filth as a cause of rijz, punishment. Al-Qurtubi adds a second reading: idols are impure by legal ruling, an impurity removed only by faith.",
            "bn": "ফাজতানিবুর রিজসা মিনাল আওসান: কাজেই মূর্তির অপবিত্রতা বর্জন করো। কুরতুবী দুটি বিশেষ্যেরই সংজ্ঞা দেন। রিজস মানে নোংরা জিনিস। ওয়াসান হলো কাঠ, লোহা, সোনা, রুপা বা এমন কিছু দিয়ে তৈরি মূর্তি, যা আরবরা দাঁড় করিয়ে পূজা করত। শব্দটি এসেছে 'ওয়াসানা' থেকে, যার অর্থ এক জায়গায় স্থির থাকা, কারণ মূর্তিকে এক স্থানে গেঁথে দেওয়া হয় আর তা সেখান থেকে নড়ে না। কুরতুবী ও বাগাভী দুজনেই বলেন, একে অপবিত্রতা বলা হয়েছে, কারণ এটি 'রিজয' অর্থাৎ শাস্তির কারণ। কুরতুবী আরেকটি পাঠ যোগ করেন: মূর্তি শরীয়তের বিধানে অপবিত্র, আর এ অপবিত্রতা দূর হয় কেবল ঈমানে।"
          },
          {
            "en": "The small word min divides them. Ibn Kathir, and az-Zajjaj as al-Baghawi reports him, read it as naming the kind: shun the filth, which is the idols. Al-Qurtubi allows that, or that min marks a starting point: Allah forbade filth in general and then named its source, since idol worship gathers every corruption. He says that whoever takes min as partitive has turned the verse's meaning upside down. As-Sa'di, against many commentators, takes it as partitive in his own sense: rijs covers every forbidden thing, and the idols are named as one part of it.",
            "bn": "ছোট্ট শব্দ 'মিন' তাঁদের মত ভাগ করে দেয়। ইবন কাসীর, আর বাগাভীর বর্ণনায় যাজ্জাজ, একে পড়েন শ্রেণি বোঝানোর জন্য: সেই অপবিত্রতা বর্জন করো, যা হলো মূর্তি। কুরতুবী এটা মেনে নেন, আবার বলেন 'মিন' সূচনাবিন্দুও বোঝাতে পারে: আল্লাহ সাধারণভাবে অপবিত্রতা নিষেধ করে তারপর তার উৎসের নাম বলেছেন, কারণ মূর্তিপূজা সব অনাচারকে এক করে। তাঁর মতে যে 'মিন'-কে আংশিকতা বোঝানোর জন্য নেয়, সে আয়াতের অর্থ উল্টে দেয়। অনেক তাফসীরকারের বিপরীতে সা'দী নিজের অর্থে একে আংশিকতাই ধরেন: রিজস সব নিষিদ্ধ জিনিসকে ঘিরে রাখে, আর মূর্তির নাম এসেছে তার একটি অংশ হিসেবে।"
          },
          {
            "en": "At-Tabari puts the filth in the act: guard against the worship of idols and against obeying Satan in it, the second phrase relayed from Ibn Abbas, while Ibn Jurayj says simply, the worship of idols. He raises an objection himself: are there idols that are not filth, that the verse should say the filth of them? All of them are filth, he answers; the meaning is the filth that comes from idols, which is their worship.",
            "bn": "তাবারী অপবিত্রতাকে রাখেন কাজের মধ্যে: মূর্তিপূজা থেকে, আর তাতে শয়তানের আনুগত্য থেকে বেঁচে থাকো। দ্বিতীয় কথাটি তিনি আনেন ইবন আব্বাস (রাঃ) থেকে, আর ইবন জুরাইজ শুধু বলেন, মূর্তিপূজা। তাবারী নিজেই একটি আপত্তি তোলেন: এমন মূর্তিও কি আছে যা অপবিত্র নয়, যে কারণে আয়াত বলল 'মূর্তির অপবিত্রতা'? তাঁর উত্তর, সব মূর্তিই অপবিত্র। অর্থ হলো মূর্তি থেকে যে অপবিত্রতা আসে, অর্থাৎ তার পূজা।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech That Leans From Truth",
          "bn": "সত্য থেকে হেলে পড়া কথা"
        },
        "p": [
          {
            "en": "Wa-jtanibu qawla az-zur: and shun false speech. Al-Qurtubi defines zur as falsehood and lying, and explains the name by its root sense of leaning: it inclines away from the truth. He points to tazawaru in 18:17, the sun inclining away from the cave, and to the phrase madina zawra', a crooked city. Whatever is other than the truth, he says, is lie, falsehood and zur. Mujahid, in at-Tabari's report, says simply: lying. Al-Baghawi: lying and slander.",
            "bn": "ওয়াজতানিবু কাওলায যূর: আর মিথ্যা কথা বর্জন করো। কুরতুবী 'যূর'-এর সংজ্ঞা দেন অসার ও মিথ্যা বলে, আর নামটির কারণ ব্যাখ্যা করেন এর মূল অর্থ দিয়ে, যা হলো হেলে পড়া: এটা সত্য থেকে সরে যায়। তিনি দেখান ১৮:১৭ আয়াতের 'তাযাওয়ারু', গুহা থেকে সূর্যের হেলে সরে যাওয়া, আর 'মাদীনা যাওরা', এক দিকে হেলে থাকা শহর। তাঁর কথায়, সত্যের বাইরে যা কিছু, সবই মিথ্যা, অসার আর যূর। তাবারীর বর্ণনায় মুজাহিদ শুধু বলেন: মিথ্যা। বাগাভী বলেন: মিথ্যা ও অপবাদ।"
          },
          {
            "en": "At-Tabari reads it inside the verse's own world: guard against the lie and the fabrication against Allah in what you say of your gods, we worship them only so that they bring us near to Allah, as in 39:3, and in calling the angels Allah's daughters, for all of that is lie, zur and shirk. Ibn Abbas, in his report, says: fabricating against Allah, and denial. Al-Baghawi records a view under it is said that keeps the Hajj in sight: the zur is what the polytheists said in their talbiya.",
            "bn": "তাবারী একে পড়েন আয়াতের নিজের পরিমণ্ডলে: আল্লাহর বিরুদ্ধে মিথ্যা ও বানোয়াট কথা থেকে বাঁচো, যা তোমরা তোমাদের দেবতাদের নিয়ে বলো, যেমন ৩৯:৩ আয়াতে আছে: আমরা তো এদের পূজা করি শুধু এজন্য যে এরা আমাদের আল্লাহর নিকটবর্তী করে দেবে। আর ফেরেশতাদের আল্লাহর কন্যা বলা থেকেও বাঁচো, কারণ এর সবই মিথ্যা, যূর ও শিরক। ইবন আব্বাস (রাঃ)-এর বর্ণনায় আছে: আল্লাহর বিরুদ্ধে মিথ্যা রটানো আর সত্যকে অস্বীকার করা। বাগাভী 'বলা হয়' বলে এমন একটি মত আনেন, যা হজ্জকে চোখের সামনে রাখে: যূর হলো মুশরিকদের তালবিয়ার কথা।"
          },
          {
            "en": "That talbiya, as al-Baghawi quotes it, ran: here I am, You have no partner, here I am, except a partner who is Yours; You own him and what he owns. Others widen the phrase. Ibn Mas'ud, in al-Baghawi's report, says it is false testimony. As-Sa'di includes all forbidden speech, because all of it belongs to zur, which is lying, and false testimony is part of it.",
            "bn": "বাগাভীর উদ্ধৃতিতে সেই তালবিয়া ছিল এমন: আমি হাজির, তোমার কোনো শরীক নেই, আমি হাজির, তবে এমন এক শরীক ছাড়া যে তোমারই; তুমি তার মালিক আর তার যা আছে তারও। অন্যরা কথাটির পরিধি বাড়ান। বাগাভীর বর্ণনায় ইবন মাসউদ (রাঃ) বলেন, এ হলো মিথ্যা সাক্ষ্য। সা'দী সব হারাম কথাকে এর মধ্যে ধরেন, কারণ তার সবই যূর, অর্থাৎ মিথ্যার অন্তর্ভুক্ত, আর মিথ্যা সাক্ষ্য তার একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Idol Set Beside a Lie",
          "bn": "মূর্তির পাশে মিথ্যা কথা"
        },
        "p": [
          {
            "en": "Why set false speech beside idols? Ibn Kathir answers with a parallel: Allah paired shirk with false speech here as in 7:33, which forbids associating with Allah what He sent down no authority for and saying about Allah what you do not know; false testimony, he adds, falls under it. In at-Tabari's reading the two are nearly one, since the false speech is the talk that props up the idols. Al-Qurtubi explains the pairing through a report: false testimony has been joined with idol worship in the prohibition.",
            "bn": "মিথ্যা কথাকে মূর্তির পাশে রাখা হলো কেন? ইবন কাসীর উত্তর দেন একটি সমান্তরাল আয়াত দিয়ে: এখানে আল্লাহ শিরককে মিথ্যা কথার সাথে জুড়েছেন, যেমন জুড়েছেন ৭:৩৩ আয়াতে, যেখানে নিষেধ করা হয়েছে আল্লাহর সাথে এমন কিছুকে শরীক করা, যার পক্ষে তিনি কোনো প্রমাণ নাযিল করেননি, আর আল্লাহ সম্পর্কে না জেনে কিছু বলা। তিনি যোগ করেন, মিথ্যা সাক্ষ্যও এর অন্তর্ভুক্ত। তাবারীর পাঠে দুটি প্রায় একই জিনিস, কারণ মিথ্যা কথাটাই সেই কথা, যা মূর্তিগুলোকে টিকিয়ে রাখে। কুরতুবী জোড়টির ব্যাখ্যা দেন একটি বর্ণনা দিয়ে: নিষেধের ক্ষেত্রে মিথ্যা সাক্ষ্যকে মূর্তিপূজার সাথে এক করে রাখা হয়েছে।"
          },
          {
            "en": "That report is the hadith that ties itself to this verse. Abu Dawud (3599) records from Khuraym ibn Fatik (RA): \"The Messenger of Allah ﷺ prayed the morning prayer. When he finished, he stood up and said: False testimony has been made equal to associating partners with Allah, three times. Then he recited: So shun the filth of idols and shun false speech, upright for Allah, not associating anything with Him.\" Ibn Majah (2372) and at-Tirmidhi (2300) carry it by the same route.",
            "bn": "এই বর্ণনাটিই সেই হাদিস, যা নিজেই এ আয়াতের সাথে যুক্ত। আবু দাউদ (৩৫৯৯) খুরাইম ইবন ফাতিক (রাঃ) থেকে বর্ণনা করেন: \"রাসূলুল্লাহ ﷺ ফজরের নামায পড়লেন। নামায শেষ করে তিনি উঠে দাঁড়ালেন আর তিনবার বললেন: মিথ্যা সাক্ষ্যকে আল্লাহর সাথে শিরক করার সমান করা হয়েছে। তারপর তিলাওয়াত করলেন: কাজেই মূর্তির অপবিত্রতা বর্জন করো আর মিথ্যা কথা বর্জন করো, আল্লাহর প্রতি একনিষ্ঠ হয়ে, তাঁর সাথে কিছুকে শরীক না করে।\" ইবন মাজাহ (২৩৭২) ও তিরমিযী (২৩০০) একই সূত্রে এটি এনেছেন।"
          },
          {
            "en": "Abu Dawud adds no grading. At-Tirmidhi first records a version from Ayman ibn Khuraym (2299), calls it gharib, known only through Sufyan ibn Ziyad, and says he knows of no hearing by Ayman from the Prophet ﷺ. Of the Khuraym ibn Fatik route he says only that it is, in his view, more correct: a comparison between two routes, not a verdict that the hadith is sound.",
            "bn": "আবু দাউদ কোনো মান উল্লেখ করেননি। তিরমিযী প্রথমে আইমান ইবন খুরাইমের সূত্রে একটি পাঠ আনেন (২২৯৯), একে গরীব বলেন, যা কেবল সুফইয়ান ইবন যিয়াদের মাধ্যমেই জানা যায়, আর বলেন, নবী ﷺ থেকে আইমানের সরাসরি শোনার কথা তাঁর জানা নেই। খুরাইম ইবন ফাতিকের সূত্র সম্পর্কে তিনি শুধু বলেন, তাঁর মতে এটি বেশি সঠিক। এটা দুই সূত্রের মধ্যে তুলনা, হাদিসটি সহীহ হওয়ার রায় নয়।"
          },
          {
            "en": "A sound narration gives false speech the same weight, though it does not mention this verse. Al-Bukhari (2654) records from Abu Bakra (RA) that the Prophet ﷺ asked three times, \"Shall I not tell you of the greatest of the major sins?\" They said, \"Yes, Messenger of Allah.\" He said: \"Associating partners with Allah, and undutifulness to parents.\" He sat up, having been reclining, and said: \"Indeed, and false speech.\" He kept repeating it until we said: if only he would stop.",
            "bn": "একটি সহীহ বর্ণনাও মিথ্যা কথাকে একই ওজন দেয়, যদিও তাতে এ আয়াতের উল্লেখ নেই। বুখারী (২৬৫৪) আবু বাকরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ তিনবার জিজ্ঞেস করলেন: \"আমি কি তোমাদের সবচেয়ে বড় কবীরা গুনাহের কথা বলব না?\" তাঁরা বললেন: \"অবশ্যই, হে আল্লাহর রাসূল।\" তিনি বললেন: \"আল্লাহর সাথে শিরক করা আর পিতামাতার অবাধ্য হওয়া।\" তিনি হেলান দিয়ে ছিলেন, এবার উঠে বসে বললেন: \"শুনে রাখো, আর মিথ্যা কথা।\" তিনি কথাটি বারবার বলতে থাকলেন, এমনকি আমরা বললাম, আহা, তিনি যদি থামতেন।"
          }
        ]
      }
    ]
  },
  "22:31": {
    "sections": [
      {
        "h": {
          "en": "Where the Shunning Leads",
          "bn": "বর্জনের পরের পথ"
        },
        "p": [
          {
            "en": "Hunafa'a lillah: upright for Allah. Al-Qurtubi explains the grammar: hunafa' stands in the accusative as a hal, a word that describes the state of the people addressed. Those people are the ones 22:30 has just told, twice, to shun: the filth of idols and false speech. At-Tabari runs the two verses together: shun, people, the worship of idols and the speech of shirk, being upright for Allah in sincere tawhid, and giving obedience and worship to Him alone.",
            "bn": "হুনাফাআ লিল্লাহ: আল্লাহর জন্য একনিষ্ঠ হয়ে। কুরতুবী এর ব্যাকরণ বলেন: হুনাফা শব্দটি 'হাল' হিসেবে মানসূব, অর্থাৎ যাদের সম্বোধন করা হচ্ছে, এটি তাদের অবস্থার বিবরণ। এরা সেই লোকেরাই, যাদের ২২:৩০ আয়াত এইমাত্র দুবার বর্জন করতে বলেছে: মূর্তির অপবিত্রতা আর মিথ্যা কথা। তাবারী দুই আয়াতকে মিলিয়ে পড়েন: হে লোকেরা, মূর্তিপূজা আর শিরকের কথা বর্জন কর। তাওহীদে খাঁটি থেকে আল্লাহর জন্য সোজা হয়ে দাঁড়াও, আনুগত্য আর ইবাদত কেবল তাঁকেই দাও।"
          },
          {
            "en": "The shunning in 22:30 clears a space, and 22:31 says what is to stand in it. Ibn Kathir shows how closely the two verses were read together. He relays through Sufyan ath-Thawri that Ibn Mas'ud (RA) said false testimony is made equal to associating partners with Allah, and then recited this verse. That is a Companion's own statement in Ibn Kathir's report. The Prophet's ﷺ words on the same pairing, in the hadith of Khuraym ibn Fatik, were taken up in the article on 22:30 and are not retold here.",
            "bn": "২২:৩০ আয়াতের বর্জন একটা জায়গা খালি করে দেয়, আর ২২:৩১ বলে দেয় সেখানে কী দাঁড়াবে। দুই আয়াতকে কতটা ঘনিষ্ঠভাবে একসঙ্গে পড়া হতো, ইবন কাসীর তা দেখান। সুফিয়ান সাওরীর সূত্রে তিনি বর্ণনা করেন, ইবন মাসঊদ (রাঃ) বলেছেন, মিথ্যা সাক্ষ্যকে আল্লাহর সাথে শরীক করার সমান গণ্য করা হয়েছে। তারপর তিনি এই আয়াত পড়েন। ইবন কাসীরের বর্ণনায় এটি একজন সাহাবীর নিজের কথা। একই জোড়া নিয়ে নবী ﷺ-এর বাণী, খুরাইম ইবন ফাতিকের হাদীসে, ২২:৩০ আয়াতের প্রবন্ধে আলোচিত হয়েছে, এখানে তার পুনরাবৃত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Straight and Leaning at Once",
          "bn": "সোজা, আবার ঝুঁকে থাকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives two glosses for hunafa': upright, or Muslims inclining toward the truth. He then notes that the word belongs to the addad, the words that carry opposite senses, since it is used both for being straight and for leaning. A hanif stands straight toward Allah because he leans away from everything else, and the straightness and the leaning describe one posture seen from two sides.",
            "bn": "কুরতুবী হুনাফা শব্দের দুটি অর্থ দেন: সোজা হয়ে থাকা মানুষ, অথবা সত্যের দিকে ঝুঁকে থাকা মুসলিম। তারপর তিনি জানান, শব্দটি 'আদদাদ' শ্রেণির, অর্থাৎ যে শব্দ পরস্পরবিরোধী দুই অর্থ বহন করে। একে সোজা থাকা অর্থেও বলা হয়, ঝুঁকে পড়া অর্থেও। হানীফ আল্লাহর দিকে সোজা হয়ে দাঁড়ান, কারণ বাকি সবকিছু থেকে তিনি সরে এসেছেন। সোজা থাকা আর ঝুঁকে থাকা আসলে একই ভঙ্গি, দুই পাশ থেকে দেখা।"
          },
          {
            "en": "The other commentators fill in the two sides. At-Tabari reads mustaqimin, upright for Allah in sincere tawhid. The Muyassar uses the same word and adds both directions: turned toward Him with worship of Him alone and obedience to Him alone, and turned away from everything besides Him by casting off shirk. As-Sa'di frames it as a command, He ordered them to be hunafa', and gives the same two movements: facing Him and His worship, and turning from all else.",
            "bn": "বাকি তাফসীরকারেরা এই দুই দিক পূর্ণ করেন। তাবারী অর্থ করেন 'মুস্তাকীমীন': তাওহীদে খাঁটি থেকে আল্লাহর জন্য সোজা। মুয়াসসারও একই শব্দ নেয়, আর দুই দিকই জুড়ে দেয়: কেবল তাঁরই ইবাদত আর তাঁরই আনুগত্য নিয়ে তাঁর দিকে মুখ করা, আর শিরক ছুঁড়ে ফেলে বাকি সবকিছু থেকে মুখ ফেরানো। সা'দী একে আদেশ হিসেবে পড়েন: আল্লাহ তাদের হানীফ হতে বলেছেন। দুটি গতি তিনিও দেন: তাঁর ও তাঁর ইবাদতের দিকে এগিয়ে আসা, আর অন্য সবকিছু থেকে সরে যাওয়া।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi put the weight on sincerity. Al-Baghawi says simply: sincere toward Him. Ibn Kathir: making the religion sincerely His, swerving away from falsehood with the truth as the aim. He then draws the next phrase out of that meaning: for this reason Allah said, ghayra mushrikina bihi, not associating anything with Him. To be turned to Allah and still keep a partner beside Him is not a weaker form of the same thing; the two cannot be held together.",
            "bn": "ইবন কাসীর আর বাগাভী জোর দেন ইখলাসের উপর। বাগাভী সংক্ষেপে বলেন: তাঁর জন্য খাঁটি। ইবন কাসীর বলেন: দ্বীনকে কেবল তাঁর জন্য খাঁটি করা, বাতিল থেকে সরে এসে সত্যকে লক্ষ্য বানানো। এই অর্থ থেকেই তিনি পরের অংশটি বের করেন: এ জন্যই আল্লাহ বলেছেন 'গাইরা মুশরিকীনা বিহী', তাঁর সাথে কাউকে শরীক না করে। আল্লাহর দিকে ফিরেও তাঁর পাশে কাউকে রেখে দেওয়া একই জিনিসের দুর্বল রূপ নয়। দুটি একসঙ্গে টেকেই না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pilgrims Who Kept a Partner",
          "bn": "শরীক রেখেই যারা হজ করত"
        },
        "p": [
          {
            "en": "Al-Baghawi records a report from Qatada. In their shirk, he says, the Arabs used to perform the Hajj and to forbid marriage with daughters, mothers and sisters, and they were called hunafa'. Then came the words hunafa'a lillahi ghayra mushrikina bihi, which al-Baghawi glosses: pilgrims for Allah, Muslims, monotheists. He adds: whoever associates is not a hanif. Al-Baghawi frames the report as the cause of the verse's coming down, but he gives no chain for it, so this article does not treat it as an established occasion of revelation.",
            "bn": "বাগাভী কাতাদার একটি বর্ণনা আনেন। কাতাদা বলেন, শিরকের যুগেও আরবরা হজ করত, মেয়ে, মা আর বোনকে বিয়ে করা হারাম মানত, আর তাদের ডাকা হতো 'হুনাফা' নামে। তখন নাযিল হলো 'হুনাফাআ লিল্লাহি গাইরা মুশরিকীনা বিহী'। বাগাভী এর অর্থ করেন: আল্লাহর জন্য হজকারী, মুসলিম, তাওহীদপন্থী। তিনি যোগ করেন: যে শরীক করে, সে হানীফ হয় না। বাগাভী বর্ণনাটিকে আয়াত নাযিলের কারণ হিসেবে উপস্থাপন করেন, কিন্তু এর কোনো সনদ দেন না। তাই এই প্রবন্ধ একে প্রতিষ্ঠিত শানে নুযূল হিসেবে ধরছে না।"
          },
          {
            "en": "Al-Qurtubi disputes it. It is said, he writes, that hunafa' here means pilgrims; this is a restriction with no proof behind it. So the two differ: al-Baghawi, through Qatada, ties the word to the Hajj that the surrounding verses describe, and al-Qurtubi keeps its general sense of uprightness and inclining to the truth. On either reading, the qualifier draws the line. A name for devotion can survive among people who have kept a partner beside Allah; the verse takes the name back and gives it only to those who associate nothing with Him.",
            "bn": "কুরতুবী এই পাঠ মানেন না। তিনি লেখেন, বলা হয়, এখানে হুনাফা মানে হজকারী। কিন্তু এ এমন এক সীমাবদ্ধকরণ, যার পক্ষে কোনো প্রমাণ নেই। দুজনের মত তাই আলাদা। বাগাভী কাতাদার সূত্রে শব্দটিকে বেঁধে দেন সেই হজের সঙ্গে, যার বর্ণনা আশপাশের আয়াতে চলছে। কুরতুবী রেখে দেন এর সাধারণ অর্থ: সোজা থাকা আর সত্যের দিকে ঝোঁকা। যে পাঠই নেওয়া হোক, সীমারেখা টানে পরের শর্তটি। আল্লাহর পাশে শরীক রেখেও মানুষের মুখে ভক্তির নাম টিকে থাকতে পারে। আয়াতটি সেই নাম ফিরিয়ে নিয়ে কেবল তাদেরই দেয়, যারা তাঁর সাথে কিছুই শরীক করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fall With Nothing Below",
          "bn": "নিচে ধরার কিছু নেই"
        },
        "p": [
          {
            "en": "Wa man yushrik billahi fa-ka'annama kharra mina as-sama': and whoever associates with Allah, it is as though he fell from the sky. Ibn Kathir and as-Sa'di gloss kharra as fell from it; al-Baghawi says fell from the sky to the earth. Ka'annama, as though, marks a likeness. Qatada, in the report at-Tabari gives by two routes, says: this is a parable Allah struck for whoever associates with Him, in his distance from guidance and his ruin.",
            "bn": "ওয়া মান ইউশরিক বিল্লাহি ফাকাআন্নামা খাররা মিনাস সামা: আর যে আল্লাহর সাথে শরীক করে, সে যেন আকাশ থেকে পড়ে গেল। ইবন কাসীর আর সা'দী 'খাররা' শব্দের অর্থ করেন: সেখান থেকে পড়ে গেল। বাগাভী বলেন: আকাশ থেকে মাটিতে পড়ল। 'কাআন্নামা', অর্থাৎ 'যেন', বুঝিয়ে দেয় এটি একটি উপমা। তাবারী দুই সূত্রে কাতাদার কথা আনেন: শরীককারী হেদায়াত থেকে কতটা দূরে আর কীভাবে ধ্বংস হয়, তা বোঝাতে আল্লাহ এই উপমা দিয়েছেন।"
          },
          {
            "en": "At-Tabari widens it a little: the associator's likeness, in his distance from guidance and from reaching the truth, in his ruin and in his going away from his Lord, is that of a man who fell from the sky. Ibn Kathir names the same three: his misguidance, his doom, and his distance from guidance. Each of these readings measures the fall in distance and in loss: what the man has fallen away from is guidance, the truth and his Lord.",
            "bn": "তাবারী অর্থটা একটু বড় করে বলেন: শরীককারী হেদায়াত থেকে দূরে, সত্যে পৌঁছানো থেকে দূরে, সে ধ্বংসের পথে, আর নিজের রব থেকে সরে গেছে। এসবে তার উপমা হলো আকাশ থেকে পড়ে যাওয়া মানুষ। ইবন কাসীরও এই তিনটিই বলেন: তার পথভ্রষ্টতা, তার ধ্বংস, আর হেদায়াত থেকে তার দূরত্ব। প্রতিটি পাঠে পতনের মাপ হলো দূরত্ব আর ক্ষতি। লোকটি যা থেকে সরে পড়েছে, তা হলো হেদায়াত, সত্য আর তার রব।"
          },
          {
            "en": "Two commentators say what the sky stands for. As-Sa'di: faith is in the place of the sky, guarded and raised high, and whoever leaves faith is like a man falling from it, laid open to every blight and calamity. The Muyassar speaks of a fall from the height of faith to the lowest depth of disbelief. On their reading the parable starts at a height. The danger it pictures belongs to whoever stood on faith and let it go, not only to someone who never had it.",
            "bn": "দুজন তাফসীরকার বলেন, আকাশ এখানে কিসের প্রতীক। সা'দী বলেন: ঈমান আকাশের মতো, সুরক্ষিত আর উঁচুতে তোলা। যে ঈমান ছেড়ে দেয়, সে আকাশ থেকে পড়ে যাওয়া মানুষের মতো, সব রকম বিপদ আর মুসিবতের মুখে খোলা। মুয়াসসার বলে, ঈমানের উঁচু চূড়া থেকে কুফরের সবচেয়ে নিচু গর্তে পতন। তাঁদের পাঠে উপমাটির শুরু এক উচ্চতা থেকে। যে বিপদের ছবি এখানে, তা কেবল তার নয় যে কখনো ঈমান পায়নি। তা তারও, যে ঈমানের উপর দাঁড়িয়ে ছিল, তারপর তা ছেড়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken by Birds in Midair",
          "bn": "শূন্যেই পাখির ছোঁ"
        },
        "p": [
          {
            "en": "Fa-takhtafuhu at-tayr: and the birds snatch him. Al-Baghawi defines the verb: khatf and ikhtitaf mean taking a thing quickly, and the birds seize him and carry him off. As-Sa'di adds the same speed, quickly. The others describe what the snatching does. Ibn Kathir: the birds cut him to pieces in the air. Al-Qurtubi: they tear him with their talons. The Muyassar: they tear his limbs apart. The picture is of a body that never reaches the ground whole, broken up while it is still falling.",
            "bn": "ফাতাখতাফুহুত তাইর: আর পাখি তাকে ছোঁ মেরে নেয়। বাগাভী ক্রিয়াটির সংজ্ঞা দেন: 'খাতফ' আর 'ইখতিতাফ' মানে কোনো কিছু দ্রুত তুলে নেওয়া। পাখিরা তাকে কেড়ে নিয়ে উড়ে যায়। সা'দীও একই দ্রুততার কথা বলেন। বাকিরা বর্ণনা করেন ছোঁ মারার পরিণাম। ইবন কাসীর বলেন: পাখিরা শূন্যেই তাকে টুকরো টুকরো করে ফেলে। কুরতুবী বলেন: নখর দিয়ে তাকে ছিঁড়ে ফেলে। মুয়াসসার বলে: তার অঙ্গপ্রত্যঙ্গ আলাদা করে ফেলে। ছবিটা এমন এক দেহের, যা আস্ত অবস্থায় মাটিতে পৌঁছায়ই না। পড়ার পথেই ভেঙে টুকরো হয়ে যায়।"
          },
          {
            "en": "Who are the birds? As-Sa'di answers: so it is with the associator when he gives up holding fast to faith; the devils snatch him from every side, tear him apart and take from him his religion and his world. The Muyassar names the same snatching by devils from every side. Ibn Kathir does not decode the birds, but he sets beside this verse another parable of the associator, in 6:71: like a man whom the devils have lured into bewilderment in the land, while his companions call him to guidance, saying, come to us.",
            "bn": "পাখিগুলো কারা? সা'দী উত্তর দেন: শরীককারীর অবস্থা এমনই। ঈমান আঁকড়ে ধরা ছেড়ে দিলে শয়তানরা চারদিক থেকে তাকে ছোঁ মেরে নেয়, ছিঁড়ে ফেলে, আর তার দ্বীন ও দুনিয়া দুটোই কেড়ে নেয়। মুয়াসসারও চারদিক থেকে শয়তানদের এই ছোঁ মারার কথা বলে। ইবন কাসীর পাখির অর্থ খুলে বলেন না। তবে এই আয়াতের পাশে তিনি শরীককারীর আরেকটি উপমা রাখেন, ৬:৭১ আয়াতে: সেই লোকের মতো, যাকে শয়তানরা ভুলিয়ে জমিনে দিশেহারা করে ছেড়েছে, আর তার সাথীরা তাকে হেদায়াতের দিকে ডাকছে: আমাদের কাছে এসো।"
          },
          {
            "en": "Two small points of language sit in the clause. At-Tabari notices the tenses: kharra is past, while takhtafuhu is imperfect, so an imperfect is joined to a past verb, as in 22:25, inna alladhina kafaru wa yasudduna, those who disbelieved and who bar the way. Al-Baghawi records a reading: the people of Madina recite fa-takhattafuhu, with a fatha on the kha and a doubled ta, meaning yatakhattafuhu.",
            "bn": "এই অংশে ভাষার দুটি ছোট বিষয় আছে। তাবারী কালের দিকে নজর দেন। 'খাররা' অতীত কাল, আর 'তাখতাফুহু' বর্তমান-ভবিষ্যৎ কাল। অর্থাৎ অতীত ক্রিয়ার সঙ্গে বর্তমান-ভবিষ্যৎ কালের ক্রিয়া জোড়া হয়েছে, যেমন ২২:২৫ আয়াতে: ইন্নাল্লাযীনা কাফারূ ওয়া ইয়াসুদ্দূনা, যারা কুফরী করেছে আর পথে বাধা দেয়। বাগাভী একটি কিরাআত উল্লেখ করেন: মদীনার কারীরা পড়েন 'ফাতাখাত্তাফুহু', খা-তে যবর আর তা-তে তাশদীদ দিয়ে, যার অর্থ 'ইয়াতাখাত্তাফুহু'।"
          }
        ]
      },
      {
        "h": {
          "en": "Swept Into the Far Place",
          "bn": "বাতাসে ভেসে বহু দূরে"
        },
        "p": [
          {
            "en": "Aw tahwi bihi ar-rihu fi makanin sahiq: or the wind sweeps him down into a far place. Al-Baghawi glosses tahwi bihi as the wind bending him off course and carrying him away. The Muyassar makes the wind a violent storm that seizes him and hurls him into a place far off, as far as can be. Ibn Kathir describes the place itself: remote, and deadly for whoever falls into it. In this half there is no tearing.",
            "bn": "আও তাহবী বিহির রীহু ফী মাকানিন সাহীক: অথবা বাতাস তাকে উড়িয়ে নিয়ে বহু দূরের কোনো জায়গায় ফেলে। বাগাভী 'তাহবী বিহী' অর্থ করেন: বাতাস তাকে পথ থেকে সরিয়ে নিয়ে যায়। মুয়াসসারের ভাষায় বাতাসটি এক প্রচণ্ড ঝড়, যা তাকে ধরে নিয়ে ছুঁড়ে ফেলে দূরে, যত দূরে সম্ভব। ইবন কাসীর জায়গাটির বর্ণনা দেন: অনেক দূরের, আর যে সেখানে পড়ে, তার জন্য প্রাণঘাতী। এই অংশে ছিঁড়ে ফেলার কথা নেই।"
          },
          {
            "en": "Sahiq means far. Mujahid says so in at-Tabari's two reports, and as-Sa'di, al-Baghawi and al-Qurtubi give the same gloss. At-Tabari traces the word: it comes from the Arabs' saying ab'adahu Allah wa ashaqahu, may Allah put him far away, and there are two forms, ashaqathu ar-rih and sahaqathu, the wind carried him far. A tall palm, he adds, is called nakhla sahuq. Al-Qurtubi points to the same root in 67:11, fa-suhqan li-ashabi as-sa'ir: so away with the companions of the blaze.",
            "bn": "সাহীক মানে বহু দূর। তাবারীর দুটি বর্ণনায় মুজাহিদ এই অর্থই দেন, আর সা'দী, বাগাভী ও কুরতুবীও তাই বলেন। তাবারী শব্দটির উৎস দেখান: আরবরা বলে 'আবআদাহুল্লাহু ওয়া আসহাকাহু', আল্লাহ তাকে দূর করুন। শব্দটির দুটি রূপ আছে, 'আসহাকাতহুর রীহ' আর 'সাহাকাতহু', অর্থাৎ বাতাস তাকে দূরে নিয়ে গেল। তিনি আরও বলেন, লম্বা খেজুর গাছকে বলা হয় 'নাখলা সাহূক'। কুরতুবী একই ধাতু দেখান ৬৭:১১ আয়াতে: ফাসুহকান লিআসহাবিস সাঈর, জ্বলন্ত আগুনের অধিবাসীরা দূর হোক।"
          },
          {
            "en": "Al-Qurtubi also cites the Prophet's ﷺ words suhqan suhqan, and al-Bukhari records them. In the report from Abu Sa'id al-Khudri (RA) at the end of al-Bukhari 6584, the Prophet ﷺ said: \"I will say: They are of me. It will be said: You do not know what they introduced after you. I will say: Far away, far away, whoever changed after me.\" Al-Bukhari adds that Ibn Abbas (RA) said suhqan means bu'dan, distance, and that sahiq is said for far. The narration is not about this verse; it is cited only for the word.",
            "bn": "কুরতুবী নবী ﷺ-এর 'সুহকান সুহকান' কথাটিও উল্লেখ করেন, আর বুখারী তা বর্ণনা করেছেন। বুখারী ৬৫৮৪-এর শেষে আবু সাঈদ খুদরী (রাঃ)-এর বর্ণনায় নবী ﷺ বলেন: \"আমি বলব: এরা তো আমার লোক। বলা হবে: আপনি জানেন না, আপনার পরে এরা কী নতুন জিনিস চালু করেছে। তখন আমি বলব: দূর হোক, দূর হোক, যারা আমার পরে বদলে দিয়েছে।\" বুখারী আরও জানান, ইবন আব্বাস (রাঃ) বলেছেন, 'সুহকান' মানে 'বু'দান', দূরত্ব, আর 'সাহীক' বলা হয় দূর অর্থে। এই বর্ণনা এ আয়াত নিয়ে নয়, এখানে আনা হয়েছে কেবল শব্দটির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Two Endings",
          "bn": "দুই পরিণতির পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari reads the birds and the wind as two sides of one likeness. The associator's distance from his Lord and from the truth is like the distance of the one falling from the sky to the earth; or his ruin is like the ruin of the one the birds snatch in the air. He adds that the people of interpretation said the same. Al-Baghawi's main reading stays with distance: the associator is as far from the truth as the one the birds took or the wind carried off, and cannot reach it in any way.",
            "bn": "তাবারী পাখি আর বাতাসকে একই উপমার দুই দিক হিসেবে পড়েন। রব আর সত্য থেকে শরীককারীর দূরত্ব আকাশ থেকে মাটিতে পড়া মানুষের দূরত্বের মতো। অথবা তার ধ্বংস সেই মানুষের ধ্বংসের মতো, যাকে পাখি শূন্যে ছোঁ মেরে নিয়েছে। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন। বাগাভীর মূল পাঠ দূরত্বকে ঘিরেই। যাকে পাখি নিয়ে গেছে বা বাতাস উড়িয়ে নিয়েছে, শরীককারী সত্য থেকে ঠিক ততটাই দূরে, আর কোনোভাবেই সেখানে পৌঁছাতে পারে না।"
          },
          {
            "en": "Al-Baghawi then records a second view, under it is said: the likeness lies in helplessness. A man falling has no means of saving himself until he lands wherever the wind drops him, and he is doomed without fail, either as the birds tear away his flesh or as he falls into the far place. Al-Hasan, in al-Baghawi's report, applies the picture to deeds instead: the disbelievers' works go the same way and come to nothing, and they cannot hold on to any of them.",
            "bn": "এরপর বাগাভী 'বলা হয়' বলে আরেকটি মত আনেন: উপমাটির মূল অসহায়ত্বে। যে পড়ছে, তার নিজেকে বাঁচানোর কোনো উপায় নেই, বাতাস তাকে যেখানে ফেলবে, সেখানে গিয়েই পড়বে। আর তার ধ্বংস অনিবার্য: হয় পাখিরা তার মাংস ছিঁড়ে নেবে, নয়তো সে বহু দূরের সেই জায়গায় আছড়ে পড়বে। বাগাভীর বর্ণনায় হাসান বসরী ছবিটিকে মানুষের আমলের উপর বসান। কাফিরদের আমলও এভাবেই হারিয়ে যায়, নিষ্ফল হয়ে পড়ে, আর তার কিছুই তারা ধরে রাখতে পারে না।"
          },
          {
            "en": "Al-Qurtubi moves the scene to the Day of Resurrection. There, he says, the associator is like one who has no power to bring himself benefit or to ward off harm or punishment, like a man fallen from the sky who cannot defend himself. He also records, under it is said, a reading that places the fall at death and the soul's journey after it, pointing to a long narration from al-Bara' (RA). Ibn Kathir cites the same narration. Neither page grades it, the version in Abu Dawud (4753) does not contain the lines tied to this verse, and this article builds nothing on it.",
            "bn": "কুরতুবী দৃশ্যটিকে নিয়ে যান কিয়ামতের দিনে। তিনি বলেন, সেদিন শরীককারী এমন মানুষের মতো, যে নিজের কোনো উপকার করতে পারে না, কোনো ক্ষতি বা শাস্তিও ঠেকাতে পারে না। ঠিক আকাশ থেকে পড়া সেই মানুষের মতো, যে নিজেকে রক্ষা করতে অক্ষম। 'বলা হয়' বলে তিনি আরেকটি পাঠও আনেন, যা পতনকে বসায় মৃত্যুর সময়ে আর তার পরে রূহের যাত্রায়। এর জন্য তিনি বারা (রাঃ)-এর একটি দীর্ঘ বর্ণনার দিকে ইঙ্গিত করেন। ইবন কাসীরও একই বর্ণনা উল্লেখ করেন। দুজনের কেউই এখানে এর মান উল্লেখ করেননি। আবু দাউদে (৪৭৫৩) বর্ণনাটির যে পাঠ আছে, তাতে এ আয়াতের সঙ্গে যুক্ত অংশটুকু নেই। তাই এই প্রবন্ধ এর উপর কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Hold of the Height",
          "bn": "উচ্চতা আঁকড়ে থাকা"
        },
        "p": [
          {
            "en": "The verse carries its own remedy in its first words. The fall belongs to whoever associates; the height belongs to the hanif, turned to Allah and away from every rival. As-Sa'di's phrase for what is lost is precise: the associator gave up i'tisam, holding fast, to faith, and once he did, the devils took him from every side. The next verse, 22:32, turns to the same hearts from the other direction: whoever honours the rites of Allah, that comes from the taqwa of the hearts.",
            "bn": "আয়াতের প্রথম শব্দগুলোতেই তার প্রতিকার রয়েছে। পতন তার, যে শরীক করে। উচ্চতা হানীফের, যিনি সব প্রতিদ্বন্দ্বী থেকে মুখ ফিরিয়ে আল্লাহর দিকে ফিরেছেন। কী হারিয়ে যায়, তা বোঝাতে সা'দীর শব্দটি খুব নিখুঁত: শরীককারী ঈমানকে 'ই'তিসাম', অর্থাৎ আঁকড়ে ধরা ছেড়ে দিয়েছে। তারপরই শয়তানরা চারদিক থেকে তাকে ছোঁ মেরে নিয়েছে। পরের আয়াত ২২:৩২ একই অন্তরের দিকে ফেরে উল্টো দিক থেকে: যে আল্লাহর নিদর্শনগুলোর সম্মান করে, তা আসে অন্তরের তাকওয়া থেকে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the state of whoever associates partners with Allah, drawn as a fall, and the commentators read it as a likeness of misguidance, ruin and distance from the truth. It licenses nothing against any living person or community. It gives no one the right to declare another fallen, and no right to harm anyone. Its address runs the other way, to the reader: be hunafa' for Allah. The question it leaves is about your own grip on faith, not about anyone else's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা এর ভাষায় আছে: আল্লাহর সাথে যে শরীক করে, তার অবস্থা, পতনের ছবিতে আঁকা। তাফসীরকারেরা একে পড়েছেন পথভ্রষ্টতা, ধ্বংস আর সত্য থেকে দূরত্বের উপমা হিসেবে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে পতিত ঘোষণা করার অধিকারও কাউকে দেয় না, কারও ক্ষতি করার অধিকারও না। এর সম্বোধন বরং পাঠকের দিকে: আল্লাহর জন্য হানীফ হও। প্রশ্নটা রেখে যায় নিজের ঈমান আঁকড়ে রাখা নিয়ে, অন্য কারও নয়।"
          }
        ]
      }
    ]
  },
  "22:33": {
    "sections": [
      {
        "h": {
          "en": "Honour First, Then Use",
          "bn": "আগে সম্মান, তারপর ব্যবহার"
        },
        "p": [
          {
            "en": "The verse before this one says that whoever honours the rites of Allah, it comes from the piety of hearts (22:32). A listener might now expect a list of things he must not touch. Instead he hears lakum fiha manafi': for you in them are benefits. In 11 Arabic words the verse makes a gift, sets a limit to it, ila ajalin musamma, until a named term, and gives the whole a direction, thumma mahilluha ila l-bayti l-'atiq, then their place is at the Ancient House.",
            "bn": "আগের আয়াতে বলা হয়েছে, যে আল্লাহর নিদর্শনগুলোকে সম্মান করে, তার সেই সম্মান আসে অন্তরের তাকওয়া থেকে (২২:৩২)। এরপর শ্রোতা হয়তো ভাববেন, এবার আসবে কী কী ছোঁয়া যাবে না তার তালিকা। অথচ কানে আসে লাকুম ফীহা মানাফি: এগুলোতে তোমাদের জন্য আছে নানা উপকার। আরবিতে মাত্র ১১টি শব্দ। তাতেই আছে একটি দান, আছে তার সীমা, ইলা আজালিম মুসাম্মা, নির্দিষ্ট এক সময় পর্যন্ত। আর আছে গন্তব্য, সুম্মা মাহিল্লুহা ইলাল বাইতিল আতীক, তারপর এদের জায়গা প্রাচীন ঘরের কাছে।"
          },
          {
            "en": "Almost every question about the verse hangs on one small word, fiha, in them. In what? At-Tabari says the interpreters differed over these benefits just as they had differed over the rites, the sha'a'ir, of 22:32. Those who took the rites to be the sacrificial camels heard a promise about animals: milk, wool, a back to ride. Those who took them to be the places and acts of the Hajj heard a promise about markets or reward. Each side also had to say when the term runs out. Four answers have come down, and this reflection settles none of them.",
            "bn": "আয়াতটি নিয়ে প্রায় সব প্রশ্ন ঝুলে আছে ছোট্ট একটি শব্দে: ফীহা, এগুলোতে। কোনগুলোতে? তাবারী বলেন, ২২:৩২ আয়াতের শাআইর বা নিদর্শন নিয়ে ব্যাখ্যাকারদের যে মতভেদ, এই উপকার নিয়েও ঠিক সেই মতভেদ। যাঁরা নিদর্শন বলতে কুরবানীর উট বুঝেছেন, তাঁরা এখানে পশুর কথা শুনেছেন: দুধ, পশম, চড়ার মতো পিঠ। যাঁরা বুঝেছেন হজের জায়গা আর কাজ, তাঁরা শুনেছেন বাজার কিংবা সওয়াবের কথা। সময়টা কখন ফুরায়, সেটাও দুই পক্ষকে বলতে হয়েছে। এভাবে চারটি জবাব আমাদের কাছে পৌঁছেছে। এ লেখা তার কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Animal Is Named",
          "bn": "হাদী নাম দেওয়ার আগে"
        },
        "p": [
          {
            "en": "The first answer places the benefits before the offering is made. Ibn 'Abbas, through Miqsam, explains the term in at-Tabari as so long as they have not been named budn, sacrificial camels. Mujahid is reported at greater length: riding, milk and young, and once the animal is named a badana or an offering, all of that goes. Other reports from him add wool and hair. Qatada speaks of their backs and their milk, until they are garlanded, and at-Tabari reports the garland as the limit from ad-Dahhak too.",
            "bn": "প্রথম জবাবে উপকারের সময়টা পশু উৎসর্গ করার আগে। তাবারীতে মিকসামের সূত্রে ইবন আব্বাস (রাঃ) সময়সীমার ব্যাখ্যা দেন: যতক্ষণ এগুলোর নাম বুদন, অর্থাৎ কুরবানীর উট, রাখা হয়নি। মুজাহিদের বর্ণনা আরেকটু লম্বা: চড়া, দুধ আর বাচ্চা, তবে পশুটিকে বাদানা বা হাদী নাম দিলেই এসব শেষ। তাঁর অন্য বর্ণনায় পশম আর লোমের কথাও আছে। কাতাদা বলেন পিঠ আর দুধের কথা, গলায় মালা পরানো পর্যন্ত। দাহহাক থেকেও তাবারী মালা পরানোকেই সীমা হিসেবে বর্ণনা করেন।"
          },
          {
            "en": "On this reading it is the naming that changes things. Al-Baghawi spells it out: the set term is the moment the owner names the animal and binds it as an offering, and after that none of its benefits are his. Al-Qurtubi puts the line at the owner's sending it as an offering, and gives this from Ibn 'Abbas. Nothing in the camel's body has altered. Her milk still comes and her back still carries. What is new is the word her owner has spoken over her, and the One for whom he spoke it.",
            "bn": "এ ব্যাখ্যায় সবকিছু বদলে দেয় ওই নাম দেওয়াটাই। বাগাভী খুলে বলেন: নির্দিষ্ট সময় মানে সেই মুহূর্ত, যখন মালিক পশুটির নাম দেয় হাদী আর তা নিজের উপর আবশ্যক করে নেয়। এরপর তার কোনো উপকারই আর মালিকের নয়। কুরতুবী সীমাটা টানেন মালিক যখন তাকে হাদী হিসেবে পাঠিয়ে দেয় তখন, আর কথাটি আনেন ইবন আব্বাস (রাঃ) থেকে। উটের শরীরে কিছুই বদলায়নি। দুধ আগের মতোই আসে, পিঠও আগের মতোই বোঝা নেয়। নতুন শুধু মালিকের মুখের একটি কথা, আর যাঁর জন্য সে কথাটা বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Useful Until the Last Day",
          "bn": "শেষ দিনটি পর্যন্ত কাজে লাগা"
        },
        "p": [
          {
            "en": "The second answer puts the benefits after the naming. It is the view of 'Ata' ibn Abi Rabah. In at-Tabari he explains the benefits as riding the camels and drinking their milk if there is need, and the term as until they are slaughtered; al-Qurtubi and al-Baghawi give his view the same way. At-Tabari describes what its holders meant: after you have taken the animals as offerings you still have benefits in them, riding when you need to, and drinking the milk if you are driven to it.",
            "bn": "দ্বিতীয় জবাবে উপকারের সময়টা নাম দেওয়ার পরে। এটি আতা ইবন আবি রাবাহর মত। তাবারীতে তিনি উপকারের ব্যাখ্যা দেন: প্রয়োজন হলে উটে চড়া আর তার দুধ খাওয়া। আর সময়সীমা হলো জবাই পর্যন্ত। কুরতুবী আর বাগাভীও তাঁর মত এভাবেই আনেন। এই মতের লোকেরা কী বোঝাতে চেয়েছেন, তাবারী তা বলে দেন: পশুগুলোকে হাদী বানানোর পরও সেগুলোতে তোমাদের উপকার আছে। দরকার পড়লে তোমরা চড়বে, আর নিরুপায় হলে দুধ খাবে।"
          },
          {
            "en": "The names are not perfectly tidy. At-Tabari also has a report, through Hajjaj, in which 'Ata' says until they are garlanded, and Ibn Kathir counts him with the first group. As-Sa'di explains the verse of offerings already being driven, the Muyassar of these offerings, and both place the term at the slaughter. Ma'arif al-Qur'an stands nearer the first answer: once an animal is reserved for the Haram, no benefit may be derived from it except in extreme emergency. All of them keep the order of the verse, first the use and then its end.",
            "bn": "তবে কে কোন পক্ষে, তা একেবারে পরিপাটি নয়। হাজ্জাজের সূত্রে তাবারীর আরেক বর্ণনায় আতা বলেন, মালা পরানো পর্যন্ত। ইবন কাসীর তাঁকে প্রথম দলেই গোনেন। সা'দীর ব্যাখ্যায় কথাটা সেই হাদী নিয়ে, যা এর মধ্যেই হাঁকিয়ে নেওয়া হচ্ছে। মুয়াসসার বলেন, এই হাদীগুলো। দুজনের কাছেই সময়সীমা জবাই পর্যন্ত। মাআরিফুল কুরআন প্রথম জবাবের কাছাকাছি: হারামের জন্য নির্দিষ্ট হয়ে গেলে চরম জরুরি অবস্থা ছাড়া পশুটি থেকে উপকার নেওয়া যাবে না। আয়াতের ক্রমটা অবশ্য সবাই ধরে রাখেন: আগে ব্যবহার, পরে তার শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Again to Ride",
          "bn": "চড়ো, আবার বলা হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both bring a scene from the road to this verse, and al-Bukhari records it (1689): \"Narrated Abu Huraira': Allah's Messenger (ﷺ) (p.b.u.h) saw a man driving his Badana (sacrificial camel). He said, 'Ride on it.' The man said, 'It is a Badana.' The Prophet (ﷺ) said, 'Ride on it.' He (the man) said, 'It is a Badana.' The Prophet said, 'Ride on it.' And on the second or the third time he (the Prophet (ﷺ) ) added, 'Woe to you.'\" It is a report about riding, not an account of why the verse came down.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই এ আয়াতের আলোচনায় পথের একটি ঘটনা আনেন। বুখারী তা বর্ণনা করেছেন (১৬৮৯): \"আবূ হুরাইরা (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ দেখলেন, এক লোক তার বাদানা হাঁকিয়ে নিয়ে যাচ্ছে। তিনি বললেন, 'এতে চড়ো।' লোকটি বলল, 'এটা তো বাদানা।' তিনি বললেন, 'এতে চড়ো।' সে বলল, 'এটা তো বাদানা।' তিনি বললেন, 'এতে চড়ো, তোমার জন্য আফসোস!' কথাটি তিনি বলেছিলেন তৃতীয়বারে কিংবা দ্বিতীয়বারে।\" (আমাদের অনুবাদ) এটি চড়া নিয়ে একটি বর্ণনা, আয়াত নাযিলের কারণ নয়।"
          },
          {
            "en": "The man answers as if the word badana settled the matter. Al-Bukhari has the exchange from Anas (RA) too (1690), without the closing 'Woe to you'. Another report adds a measure, and Muslim records it (1324). Jabir (RA) was asked about riding an offering, and he passed on what he had heard from the Prophet ﷺ: that it may be ridden in a fair way by someone driven to it, until he finds another mount. Al-Qurtubi lets this report limit the first: the open command to ride is to be read through the condition of need.",
            "bn": "লোকটির জবাব শুনে মনে হয়, বাদানা শব্দটাই যেন সব প্রশ্নের শেষ কথা। আনাস (রাঃ) থেকেও বুখারী ঘটনাটি এনেছেন (১৬৯০), তবে সেখানে শেষের আফসোসের কথাটি নেই। আরেকটি বর্ণনা এর সঙ্গে একটা মাপ জুড়ে দেয়, মুসলিম তা এনেছেন (১৩২৪)। জাবির (রাঃ)-কে হাদীর পশুতে চড়া নিয়ে জিজ্ঞেস করা হয়েছিল। নবী ﷺ-এর কাছে যা শুনেছেন, তিনি তা-ই জানান: যে নিরুপায়, সে ভালোভাবে তাতে চড়তে পারে, অন্য বাহন পাওয়া পর্যন্ত। কুরতুবীর মতে এই বর্ণনা প্রথমটির সীমা ঠিক করে দেয়। চড়ার খোলা আদেশটি পড়তে হবে প্রয়োজনের শর্ত মাথায় রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Scholars Weighed the Riding",
          "bn": "চড়া নিয়ে আলেমদের মত"
        },
        "p": [
          {
            "en": "The scholars drew different conclusions. Al-Baghawi lists three. One group allows the owner to ride his offering and load it so long as this does not harm it, and he names Malik, ash-Shafi'i, Ahmad and Ishaq. The People of Opinion say he does not ride it. Others say he does not ride it unless he is forced to. Al-Qurtubi adds a further view: some held that the badana must be ridden, because the report says ride. Among those who took its outward wording he names Ahmad and Ishaq.",
            "bn": "এসব থেকে আলেমরা এক সিদ্ধান্তে পৌঁছাননি। বাগাভী তিনটি মত গোনেন। একদল বলেন, ক্ষতি না হলে মালিক নিজের হাদীতে চড়তে পারে, বোঝাও চাপাতে পারে। এই দলে তিনি মালেক, শাফেয়ী, আহমাদ আর ইসহাকের নাম নেন। আসহাবুর রায় বলেন, সে চড়বে না। অন্যরা বলেন, নিরুপায় না হলে চড়বে না। কুরতুবী আরও একটি মত যোগ করেন: কারও কারও কাছে বাদানায় চড়া আবশ্যক, কারণ হাদীসে আছে চড়ো। যাঁরা কথাটির বাহ্যিক অর্থ নিয়েছেন, তাঁদের মধ্যে তিনি আহমাদ আর ইসহাকের নাম করেন।"
          },
          {
            "en": "Al-Qurtubi calls it the better-known view that a man rides only when forced, and reports something similar from ash-Shafi'i and Abu Hanifa, so the two books do not place every name alike. Through Ibn Nafi' he relays from Malik that riding which does not overburden the animal is no harm. If the riding lowers its worth, Abu Hanifa and ash-Shafi'i say, the rider gives that value in charity. These are the scholars' positions as the commentaries report them. No ruling is given here, and anyone with an offering to bring should ask a person of knowledge.",
            "bn": "কুরতুবীর কাছে বেশি পরিচিত মত হলো, নিরুপায় হলেই কেবল চড়বে। শাফেয়ী আর আবু হানীফা থেকেও তিনি কাছাকাছি কথা আনেন। তাই দুই কিতাবে সব নাম একই ঘরে বসে না। ইবন নাফির সূত্রে মালেক থেকে তিনি বর্ণনা করেন, পশুর উপর বেশি চাপ না পড়লে চড়ায় দোষ নেই। চড়ার কারণে পশুর দাম কমে গেলে আবু হানীফা আর শাফেয়ীর মতে সেই পরিমাণ মূল্য সদকা করতে হবে। এগুলো আলেমদের মত, তাফসীরে যেমন এসেছে। এখানে কোনো ফতোয়া দেওয়া হচ্ছে না। যাঁর হাদী নেওয়ার আছে, তিনি আলেমের কাছে জেনে নেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Calf Drinks First",
          "bn": "আগে খাবে বাচ্চাটি"
        },
        "p": [
          {
            "en": "The reports about milk are the gentlest part of the discussion. Ibn Kathir relays that 'Ali (RA) saw a man driving a badana with her young beside her, and told him: \"Do not drink of her milk except what is left over from her young\" (our translation). The report goes on to say that mother and young are both slaughtered on the Day of Sacrifice. Al-Qurtubi puts the same order in his own words: her milk is drunk after her calf has had its fill.",
            "bn": "এ আলোচনার সবচেয়ে কোমল অংশ দুধ নিয়ে বর্ণনাগুলো। ইবন কাসীর বর্ণনা করেন, আলী (রাঃ) এক লোককে বাদানা হাঁকিয়ে নিতে দেখলেন, সঙ্গে ছিল তার বাচ্চা। তিনি লোকটিকে বললেন: \"এর দুধ খেয়ো না, তবে বাচ্চার খাওয়ার পর যা বাড়তি থাকে তা ছাড়া।\" (আমাদের অনুবাদ) বর্ণনাটির পরের অংশে আছে, কুরবানীর দিন মা আর বাচ্চা দুটিকেই জবাই করা হবে। কুরতুবী নিজের ভাষায় একই ক্রম রাখেন: বাচ্চার পেট ভরার পরই তার দুধ খাওয়া হবে।"
          },
          {
            "en": "'Ata', in at-Tabari, widens the kindness. Out of necessity the owner may seat on her the weary and the stranded, and when Ibn Jurayj asks whom he means, he names the man on foot and the man cut off on the road. If she gives birth, her young is carried on her. Whatever milk the young leaves may be drunk by the one who offered her and by the one who did not. As-Sa'di and the Muyassar keep one condition over every use: that it does her no harm.",
            "bn": "তাবারীতে আতার কথায় এই মমতা আরও ছড়ায়। প্রয়োজনে মালিক তার পিঠে তুলে নিতে পারে ক্লান্ত আর পথে আটকে পড়া মানুষকে। ইবন জুরাইজ জানতে চান, এরা কারা? তিনি বলেন, যে হেঁটে চলেছে, আর যে পথে নিরুপায় হয়ে পড়েছে। উটনী বাচ্চা দিলে বাচ্চাটিকেও তার পিঠে তুলে নেওয়া হবে। বাচ্চা খাওয়ার পর দুধ বাড়তি থাকলে তা খেতে পারে যে হাদী দিয়েছে সে, আর যে দেয়নি সেও। সা'দী আর মুয়াসসার সব ব্যবহারের উপর একটি শর্ত রাখেন: তাতে পশুটির ক্ষতি হওয়া চলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Markets, 'Arafa and Reward",
          "bn": "বাজার, আরাফা আর সওয়াব"
        },
        "p": [
          {
            "en": "Other interpreters did not hear camels in fiha at all. For them the rites are the places and acts of the Hajj. Ibn 'Abbas, through Abu Razin, says in at-Tabari: their markets, for He mentions no benefits except those of this world. So he too is reported on two sides. At-Tabari sets beside this the words of Muhammad ibn Abi Musa on the term: leaving that place for another. Al-Baghawi describes the view as trade and markets, until people leave Makkah. The pilgrims' trade is told more fully at 22:28.",
            "bn": "অন্য ব্যাখ্যাকারেরা ফীহা শব্দে উটের কথা শোনেনইনি। তাঁদের কাছে নিদর্শন হলো হজের জায়গা আর কাজ। আবু রাযীনের সূত্রে তাবারীতে ইবন আব্বাস (রাঃ) বলেন: তাদের বাজার, কারণ আল্লাহ এখানে দুনিয়ার উপকার ছাড়া অন্য উপকারের কথা বলেননি। কাজেই তাঁর কথাও দুই পক্ষে বর্ণিত। সময়সীমা নিয়ে তাবারী এর পাশে রাখেন মুহাম্মাদ ইবন আবি মূসার কথা: সে জায়গা ছেড়ে অন্য জায়গায় যাওয়া। বাগাভীর ভাষায় মতটি হলো ব্যবসা আর বাজার, মক্কা থেকে বের হওয়া পর্যন্ত। হাজীদের ব্যবসার কথা আরও খুলে বলা আছে ২২:২৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Zayd hears reward. The term, for him, is the end of the days of Hajj, and his proof is something anyone could see: when those days have gone, you see no one coming to stand at 'Arafa seeking the reward, nor at Muzdalifa, nor at the stoning of the pillars, though people had travelled from their lands for those very days. Al-Baghawi gives the reading without a name: reward for performing the rites, until the days of Hajj are over.",
            "bn": "ইবন যায়দ শোনেন সওয়াবের কথা। তাঁর কাছে সময়সীমা মানে হজের দিনগুলোর শেষ। প্রমাণও দেন এমন, যা যে কেউ চোখে দেখতে পারে। সে দিনগুলো চলে গেলে আপনি কাউকে দেখবেন না সওয়াবের আশায় আরাফায় এসে দাঁড়াতে, মুযদালিফায় যেতে বা জামারায় পাথর মারতে। অথচ ঠিক ওই দিনগুলোর জন্যই মানুষ দেশ-দেশান্তর থেকে পাড়ি দিয়ে এসেছিল। বাগাভী কারও নাম না নিয়ে মতটি আনেন: হজের কাজগুলো আদায়ের সওয়াব, হজের দিন শেষ হওয়া পর্যন্ত।"
          },
          {
            "en": "At-Tabari keeps the wording open to all of it. The rites, he argues, are every act or place Allah made a mark of the Hajj, since He singled none of them out. So each has its own benefit and its own term. For animals it runs from owning them until they are bound as offerings; for places, it is trade and commanded worship until people depart; for the appointed times, obedience and earning a living, until the House is circled or the Haram is reached or left.",
            "bn": "তাবারী শব্দটিকে সবগুলোর জন্যই খোলা রাখেন। তাঁর যুক্তি, আল্লাহ যে কাজ বা যে জায়গাকেই হজের চিহ্ন বানিয়েছেন, সবই নিদর্শন, কারণ তিনি কোনোটিকে আলাদা করে নির্দিষ্ট করেননি। তাই প্রতিটির উপকার আলাদা, সময়সীমাও আলাদা। পশুর বেলায় তা মালিক হওয়া থেকে শুরু করে হাদী বানানো পর্যন্ত। জায়গার বেলায় ব্যবসা আর আদেশ করা ইবাদত, সেখান থেকে চলে যাওয়া পর্যন্ত। নির্ধারিত সময়ের বেলায় আনুগত্য আর জীবিকা খোঁজা, বাইতুল্লাহর তাওয়াফ পর্যন্ত, কিংবা হারামে পৌঁছা বা হারাম ছাড়া পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Arrivals at the House",
          "bn": "সেই ঘরে দুই রকম পৌঁছানো"
        },
        "p": [
          {
            "en": "Thumma mahilluha ila l-bayti l-'atiq. Those who read camels hear the place of their slaughter. Al-Baghawi says the House here means the whole land of the Haram, as the Sacred Mosque does in 9:28, and at-Tabari reports the same argument. The Muyassar also says the whole Haram, as-Sa'di Mina and the rest of it. Al-Baghawi cites Jabir's report from the Farewell Hajj, which Muslim records (1218): after sacrificing at his own spot, the Prophet ﷺ said that all of Mina is a place of sacrifice. Ma'arif al-Qur'an likewise puts the slaughter within the Haram, not outside it.",
            "bn": "সুম্মা মাহিল্লুহা ইলাল বাইতিল আতীক। যাঁরা উটের কথা বোঝেন, তাঁরা এখানে শোনেন জবাইয়ের জায়গার কথা। বাগাভী বলেন, এখানে ঘর মানে হারামের পুরো এলাকা, ৯:২৮ আয়াতে মসজিদুল হারাম বলতে যেমন বোঝানো হয়েছে। তাবারীও এই যুক্তি বর্ণনা করেন। মুয়াসসারও বলেন পুরো হারাম, আর সা'দী বলেন মিনা ও হারামের বাকি অংশ। বাগাভী বিদায় হজ নিয়ে জাবির (রাঃ)-এর বর্ণনা আনেন, যা মুসলিমে আছে (১২১৮): নিজের জায়গায় কুরবানী করে নবী ﷺ জানিয়ে দেন, মিনার সবটাই কুরবানীর জায়গা। মাআরিফুল কুরআনও বলে, জবাই হবে হারামের ভেতরে, বাইরে নয়।"
          },
          {
            "en": "Ibn Kathir stays with the building: the offering ends at the Ancient House, which is the Ka'ba. He points to the offering that reaches the Ka'ba in 5:95, and to the offering held back from its place in 48:25, where the word mahill returns. Mujahid's gloss on the name 'atiq also stands in at-Tabari under this verse: Allah freed the Ka'ba from tyrants.",
            "bn": "ইবন কাসীর থাকেন ঘরটির কাছেই: হাদীর শেষ গন্তব্য প্রাচীন ঘর, আর তা হলো কাবা। তিনি ৫:৯৫ আয়াতের কথা তোলেন, যেখানে হাদী কাবায় পৌঁছে। আরও তোলেন ৪৮:২৫ আয়াতের কথা, যেখানে হাদীকে তার জায়গায় পৌঁছাতে দেওয়া হয়নি। মাহিল্ল শব্দটি সেখানেও আছে। আতীক নামটি নিয়ে মুজাহিদের ব্যাখ্যাও তাবারী এ আয়াতের নিচেই এনেছেন: আল্লাহ কাবাকে অত্যাচারীদের হাত থেকে মুক্ত করেছেন।"
          },
          {
            "en": "Others hear people arriving. Muhammad ibn Abi Musa says the end of all these rites is the tawaf of the House. Al-Qurtubi gives this from Malik, deriving mahill from the pilgrim's release from ihram: 'Arafa, the stoning and the sa'y all end in the tawaf of ifada. To confine the rites to camels, he objects, narrows a general word and empties the mention of the House; then he adds, Allah knows best. At-Tabari gives each its own arrival: an offering by reaching the Haram, a rite by the tawaf. This reflection leaves both standing.",
            "bn": "অন্যরা শোনেন মানুষের পৌঁছানোর কথা। মুহাম্মাদ ইবন আবি মূসা বলেন, এই সব নিদর্শনের শেষ হলো বাইতুল্লাহর তাওয়াফ। কুরতুবী কথাটি আনেন মালেক থেকে, আর মাহিল্ল শব্দটিকে মেলান হাজীর ইহরাম থেকে হালাল হওয়ার সঙ্গে: আরাফায় দাঁড়ানো, পাথর মারা, সাঈ, সবই শেষ হয় তাওয়াফে ইফাদায়। তাঁর আপত্তি, নিদর্শনকে শুধু উটে আটকে রাখলে ব্যাপক একটি শব্দ ছোট হয়ে যায়, আর আলাদা করে ঘরের উল্লেখও অর্থ হারায়। তারপর যোগ করেন, আল্লাহই ভালো জানেন। তাবারী দুটিকেই নিজের মতো পৌঁছাতে দেন: হাদী পৌঁছায় হারামে এসে, আর হজের কাজ পৌঁছায় তাওয়াফে। এ লেখা দুটি মতকেই বহাল রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Things on Loan",
          "bn": "কিছুদিনের জন্য হাতে পাওয়া"
        },
        "p": [
          {
            "en": "However fiha is read, the shape of the verse holds. Something good is put within reach, lakum, for you; it stays for a term; then it goes to the House. Later verses say more about the camels, their good in 22:36 and what of them reaches Allah in 22:37. This one looks at the road in between, where, as 'Ata' tells it, an animal meant for Allah may still carry a stranded traveller and her own calf drinks first. What has been placed in my hands for a while, and how gently do I use it before its day comes?",
            "bn": "ফীহা যেভাবেই পড়া হোক, আয়াতের গড়ন একই থাকে। ভালো কিছু হাতের নাগালে রাখা হলো, লাকুম, তোমাদের জন্য। তা থাকল একটা সময় পর্যন্ত। তারপর তা চলল সেই ঘরের দিকে। উট নিয়ে আরও কথা আছে পরের আয়াতগুলোতে: তাদের ভেতরের কল্যাণ ২২:৩৬ আয়াতে, আর তাদের কী আল্লাহর কাছে পৌঁছে তা ২২:৩৭ আয়াতে। এ আয়াতের চোখ মাঝখানের পথটুকুর দিকে। আতার কথামতো, সেখানে আল্লাহর জন্য ঠিক করা পশুও পথে আটকে পড়া মুসাফিরকে বইতে পারে, আর তার দুধ সবার আগে পায় নিজের বাচ্চা। আমার হাতে কিছুদিনের জন্য কী রাখা হয়েছে? তার দিন আসার আগে আমি তা কতটা যত্ন করে ব্যবহার করছি?"
          }
        ]
      }
    ]
  },
  "22:34": {
    "sections": [
      {
        "h": {
          "en": "A Rite in Every Community",
          "bn": "প্রতিটি উম্মতের কুরবানী"
        },
        "p": [
          {
            "en": "The verses just before this one speak of the animals brought to the Ancient House: there are benefits in them until a set term, and then their place of sacrifice is at the House (22:33). Al-Qurtubi joins the two passages. Having mentioned the animals of sacrifice, he says, Allah made clear that no community was ever without them. Ibn Kathir opens the same way: Allah is telling us that slaughtering the rites and shedding blood in His name has always been prescribed in every religion. The rite taught at the House had a long ancestry.",
            "bn": "এর ঠিক আগের আয়াতগুলোর বিষয় প্রাচীন ঘরের দিকে নিয়ে যাওয়া পশু। নির্দিষ্ট সময় পর্যন্ত তাতে নানা উপকার আছে, তারপর সেগুলোর কুরবানীর জায়গা সেই ঘরের কাছে (২২:৩৩)। কুরতুবী দুই অংশকে জোড়া দেন। তাঁর কথায়, কুরবানীর পশুর কথা বলার পর আল্লাহ জানিয়ে দিলেন, কোনো উম্মতই এ থেকে খালি ছিল না। ইবন কাসীরও শুরু করেন একইভাবে: আল্লাহ জানাচ্ছেন, কুরবানী করা আর তাঁর নামে রক্ত প্রবাহিত করা সব ধর্মেই সবসময় বিধিবদ্ধ ছিল। প্রাচীন ঘরে যে আমল শেখানো হচ্ছিল, তার শিকড় অনেক পুরোনো।"
          },
          {
            "en": "Who is meant by every umma? At-Tabari answers: every group of the people of faith in Allah who went before among you, O people. The Muyassar says every believing group that went before, and al-Baghawi says a believing community that went before you. Al-Qurtubi first defines the word, an umma being a people gathered on one way, and then glosses it the same: every believing community. As-Sa'di writes every umma of the earlier nations. On this reading the verse is speaking of believers, not of every crowd that ever slaughtered an animal.",
            "bn": "প্রতিটি উম্মত বলতে কাদের বোঝানো হয়েছে? তাবারী বলেন: হে মানুষ, তোমাদের আগে আল্লাহর উপর ঈমান আনা যত দল গত হয়েছে, তাদের প্রত্যেকটি। মুয়াসসারের ভাষায়, আগে চলে যাওয়া প্রতিটি মুমিন দল। বাগাভী বলেন, তোমাদের আগে গত হওয়া মুমিন সম্প্রদায়। কুরতুবী আগে শব্দটির সংজ্ঞা দেন: উম্মত হলো এক পথের উপর একত্র হওয়া জনগোষ্ঠী। তারপর তিনিও একই ব্যাখ্যা দেন, প্রতিটি মুমিন সম্প্রদায়। সা'দী লেখেন, আগের জাতিগুলোর প্রতিটি উম্মত। এ পাঠ অনুযায়ী আয়াতের কথা মুমিনদের নিয়ে, পশু জবাই করা যেকোনো জনসমষ্টি নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Mansak Can Mean",
          "bn": "মানসাক শব্দের নানা অর্থ"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts from the root. The verb nasaka is used when someone slaughters; the slaughtered animal is a nasika, its plural nusuk, as in or a charity or a sacrifice (2:196). Nusk also means obedience. Then the readings of mansak here. Mujahid said it is the shedding of blood, and at-Tabari relays this from him through several chains, giving his own gloss as a slaughter whose blood they shed. Ibn Kathir records 'Ikrima saying simply: a slaughter. On this side, the rite given to every community is the sacrifice itself.",
            "bn": "কুরতুবী শুরু করেন ধাতু থেকে। কেউ জবাই করলে বলা হয় নাসাকা। জবাই করা পশুকে বলে নাসীকা, বহুবচনে নুসুক, যেমন আছে 'অথবা সাদাকা কিংবা কুরবানী' (২:১৯৬)। আবার নুসক অর্থ আনুগত্যও। এরপর আসে এ আয়াতে মানসাকের ব্যাখ্যা। মুজাহিদ বলেছেন, এর অর্থ রক্ত প্রবাহিত করা। তাবারী একাধিক সূত্রে তাঁর এ কথা বর্ণনা করেন, আর নিজের ব্যাখ্যায় বলেন: এমন জবাই, যার রক্ত তারা প্রবাহিত করে। ইবন কাসীর ইকরিমার কথা আনেন এক শব্দে: জবাই। এ পক্ষের মতে প্রতিটি উম্মতকে দেওয়া নিয়মটি স্বয়ং কুরবানী।"
          },
          {
            "en": "Others heard a wider word. Ibn Kathir records, through 'Ali ibn Abi Talha, that Ibn 'Abbas said: a festival, and al-Qurtubi gives the same gloss from al-Farra'. Qatada said: Hajj, according to al-Qurtubi, and Ma'arif al-Qur'an reports him as meaning the rites of pilgrimage. Al-Qurtubi also records why the rites of Hajj are called manasik: people return to them again and again, the standing at 'Arafa, the stoning of the pillars, the walking between the hills. Ibn 'Arafa read it as a way of obedience to Allah, since one says that a man followed his people's nusk when he took their way.",
            "bn": "অন্যরা শব্দটিকে আরও প্রশস্ত অর্থে নিয়েছেন। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে আনেন, ইবন আব্বাস (রাঃ) বলেছেন: ঈদ। কুরতুবী একই ব্যাখ্যা দেন ফাররার নামে। কুরতুবীর বর্ণনায় কাতাদা বলেছেন: হজ্জ। মাআরিফুল কুরআন তাঁর মত তুলে ধরে হজ্জের আনুষ্ঠানিকতা হিসেবে। হজ্জের আমলগুলোকে মানাসিক কেন বলা হয়, সে ব্যাখ্যাও কুরতুবী উল্লেখ করেন: মানুষ বারবার এগুলোর কাছে ফিরে আসে। আরাফায় অবস্থান, জামরায় পাথর মারা, সাঈ। ইবন আরাফা এর অর্থ নিয়েছেন আল্লাহর আনুগত্যের পথ। কারণ কেউ নিজের লোকদের পথ ধরলে আরবরা বলে, সে তাদের নুসক অনুসরণ করেছে।"
          },
          {
            "en": "A third group heard a place. Al-Azhari, in al-Qurtubi's report, held that mansak here points to the place of slaughter, meaning the place of the rite. Al-Farra' said that in Arab speech a mansak is the place a person habitually frequents, for good or for evil. Zayd ibn Aslam went furthest, in Ibn Kathir's record: it is Makka, and Allah never appointed any other mansak for any community. None of these scholars is arguing about what happened. They are asking which sense of a many-sided word this sentence carries.",
            "bn": "আরেক দল শব্দটিতে দেখেছেন একটি জায়গা। কুরতুবীর বর্ণনায় আযহারীর মত হলো, এখানে মানসাক বলতে জবাইয়ের জায়গা বোঝায়, অর্থাৎ আমল পালনের স্থান। ফাররা বলেছেন, আরবদের ভাষায় মানসাক হলো সেই জায়গা, যেখানে মানুষ ভালো বা মন্দের জন্য নিয়মিত যাতায়াত করে। সবচেয়ে দূরে গেছেন যায়দ ইবন আসলাম। ইবন কাসীরের বর্ণনায় তিনি বলেছেন: এটি মক্কা, আল্লাহ কোনো উম্মতের জন্য এ ছাড়া অন্য কোনো মানসাক কখনো নির্ধারণ করেননি। এই আলেমদের কেউ কী ঘটেছিল তা নিয়ে তর্ক করছেন না। প্রশ্নটা হলো, বহু অর্থের একটি শব্দের কোন অর্থ এই বাক্যে বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clause That Tips It",
          "bn": "যে বাক্যে পাল্লা ঝোঁকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave the list open. After setting out the readings he says that the first, Mujahid's, is the clearer, and he gives his reason from the verse itself: that they may mention the name of Allah over what He has provided them of the cattle, which he glosses as over the slaughter of what He provided. For al-Qurtubi the purpose clause tells us which rite is meant.",
            "bn": "কুরতুবী তালিকাটা খোলা রেখে দেন না। মতগুলো সাজানোর পর তিনি বলেন, প্রথম মত, অর্থাৎ মুজাহিদের মত, বেশি স্পষ্ট। কারণটা তিনি আয়াত থেকেই দেন: যাতে তারা আল্লাহর দেওয়া চতুষ্পদ জন্তুর উপর তাঁর নাম নেয়। তাঁর ব্যাখ্যায় এর মানে, তিনি যা রিযক দিয়েছেন তা জবাইয়ের সময়। কুরতুবীর কাছে উদ্দেশ্য বোঝানো বাক্যটিই বলে দেয়, কোন আমলের কথা হচ্ছে।"
          },
          {
            "en": "Ma'arif al-Qur'an keeps the word wide. It says mansak can mean the sacrifice of animals, the rites of pilgrimage or the worship of Allah, and that here it can carry all three. It then spells out each. On Mujahid's reading, the sacrifice placed on this umma is nothing new, since earlier peoples were bound to it too. On Qatada's, the rites of pilgrimage were obligatory on earlier ages as well. On Ibn 'Arafa's, worship was owed by every past people, its forms differing while its essence stayed the same. We report al-Qurtubi's preference and Ma'arif's breadth, and settle nothing beyond them.",
            "bn": "মাআরিফুল কুরআন শব্দটিকে প্রশস্তই রাখে। সেখানে বলা হয়েছে, মানসাক অর্থ হতে পারে পশু কুরবানী, হজ্জের আনুষ্ঠানিকতা কিংবা আল্লাহর ইবাদত, আর এখানে শব্দটি তিনটি অর্থই বহন করতে পারে। তারপর প্রতিটির ফল খুলে বলা হয়েছে। মুজাহিদের ব্যাখ্যায়, এ উম্মতের উপর কুরবানীর দায়িত্ব নতুন কিছু নয়, আগের জাতিগুলোর উপরও তা ছিল। কাতাদার ব্যাখ্যায়, হজ্জের আনুষ্ঠানিকতা আগের যুগের মানুষের উপরও ফরয ছিল। ইবন আরাফার ব্যাখ্যায়, অতীতের সব জাতির উপর ইবাদত ছিল ফরয। ধরন আলাদা ছিল, মূল ছিল একই। আমরা কুরতুবীর পছন্দ আর মাআরিফের প্রশস্ত পাঠ তুলে ধরলাম, এর বাইরে কোনো ফয়সালা দিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mansak or Mansik",
          "bn": "মানসাক নাকি মানসিক"
        },
        "p": [
          {
            "en": "The word has also been recited in two ways. Al-Qurtubi says mansak and mansik are two dialect forms and that the verse has been read with both: the Kufan readers other than 'Asim read the sin with kasra, the rest with fatha. Al-Baghawi names those readers, Hamza and al-Kisa'i, and gives the sense of each. Mansik, like masjid and matla', is a noun of place: a place of slaughter, where the offering is made. Mansak, like madkhal and makhraj, is a verbal noun: the shedding of blood and the slaughter of offerings.",
            "bn": "শব্দটি দুইভাবে তিলাওয়াতও করা হয়েছে। কুরতুবী বলেন, মানসাক আর মানসিক একই শব্দের দুটি আঞ্চলিক রূপ, আর আয়াতটি দুইভাবেই পড়া হয়েছে। আসিম ছাড়া কুফার কারীরা সীন হরফে যের দিয়ে পড়েছেন, বাকিরা যবর দিয়ে। বাগাভী সেই কারীদের নাম বলেন, হামযা ও কিসাঈ, আর দুই পাঠের অর্থও দেন। মানসিক হলো স্থানবাচক বিশেষ্য, যেমন মাসজিদ ও মাতলা: জবাইয়ের জায়গা, যেখানে কুরবানী দেওয়া হয়। মানসাক হলো ক্রিয়াবাচক বিশেষ্য, যেমন মাদখাল ও মাখরাজ: রক্ত প্রবাহিত করা আর কুরবানীর পশু জবাই করা।"
          },
          {
            "en": "So the two recitations line up with two of the senses already met: the kasra leans toward the place, the fatha toward the act. Al-Baghawi adds that Hamza and al-Kisa'i read the word the same way at the end of the sura, which points to 22:67, where the same phrase returns: for every umma We appointed a mansak which they perform. That verse belongs to its own place in the sura. Here it is enough to see that both recitations keep the slaughter and the name of Allah in view.",
            "bn": "ফলে দুই তিলাওয়াত আগে দেখা দুটি অর্থের সাথে মিলে যায়। যের ঝোঁকে জায়গার দিকে, যবর ঝোঁকে কাজের দিকে। বাগাভী যোগ করেন, সূরার শেষ দিকেও হামযা ও কিসাঈ শব্দটি একইভাবে পড়েছেন। এতে ২২:৬৭ আয়াতের দিকে ইঙ্গিত মেলে, যেখানে একই কথা ফিরে আসে: প্রতিটি উম্মতের জন্য আমি একটি মানসাক নির্ধারণ করেছি, যা তারা পালন করে। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে এটুকু দেখাই যথেষ্ট যে দুই তিলাওয়াতেই জবাই আর আল্লাহর নাম চোখের সামনে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Over the Provision",
          "bn": "রিযকের উপর আল্লাহর নাম"
        },
        "p": [
          {
            "en": "Li-yadhkuru, that they may mention: the verse names the purpose of the rite. As-Sa'di says the wisdom in giving every umma a mansak is to establish His remembrance and to turn people toward thanking Him. The Muyassar reads it the same way: that they mention Allah's name when slaughtering what He provided of these animals, and thank Him. Al-Qurtubi adds the reason the name is owed. Allah commanded that He be mentioned at the slaughter and that the slaughter be for Him, because He is the one who provided it.",
            "bn": "লি-ইয়াযকুরূ, যাতে তারা উচ্চারণ করে: আয়াত নিজেই আমলের উদ্দেশ্য বলে দেয়। সা'দী বলেন, প্রতিটি উম্মতকে মানসাক দেওয়ার হিকমত হলো আল্লাহর জিকির কায়েম রাখা আর মানুষকে তাঁর শুকরিয়ার দিকে ফেরানো। মুয়াসসারও একইভাবে পড়ে: তিনি যে পশু রিযক দিয়েছেন, তা জবাইয়ের সময় যেন তারা আল্লাহর নাম নেয় আর তাঁর শুকরিয়া আদায় করে। নাম কেন তাঁরই প্রাপ্য, কুরতুবী সে কারণটা যোগ করেন। আল্লাহ হুকুম দিয়েছেন, জবাইয়ের সময় তাঁকে স্মরণ করতে হবে আর জবাই হতে হবে তাঁরই জন্য, কারণ তিনিই এর রিযকদাতা।"
          },
          {
            "en": "The animals are bahimat al-an'am, the beasts of the grazing livestock. At-Tabari explains the restriction: there are beasts that are not livestock, such as horses, mules and donkeys. Al-Baghawi says the same and adds that these may not be brought as offerings. Both record that beasts are called baha'im because they do not speak, at-Tabari introducing it with it is said. The same naming over the same provided animals appears in 22:28, tied there to appointed days, and that verse is read in its own place.",
            "bn": "পশুগুলো হলো বাহীমাতুল আনআম, গৃহপালিত চতুষ্পদ জন্তু। তাবারী এই সীমা টানার কারণ বলেন: এমন জন্তুও আছে যা আনআম নয়, যেমন ঘোড়া, খচ্চর ও গাধা। বাগাভীও তাই বলেন, আর যোগ করেন যে এগুলো কুরবানীতে চলে না। দুজনেই উল্লেখ করেন, জন্তুগুলোকে বাহাইম বলা হয় কারণ তারা কথা বলে না। তাবারী কথাটি আনেন 'বলা হয়' দিয়ে। দেওয়া পশুর উপর একই নাম নেওয়ার কথা ২২:২৮ আয়াতেও আছে, সেখানে নির্দিষ্ট দিনগুলোর সাথে যুক্ত। সে আয়াতের আলোচনা তার নিজের জায়গায়।"
          },
          {
            "en": "Ibn Kathir illustrates the naming with the report of Anas found in both Sahihs. Sahih Muslim (1966) records it: \"Anas reported that Allah's Messenger (ﷺ) sacrificed with his own hands two horned rams which were white with black markings reciting the name of Allah and glorifying Him (saying Allah-o-Akbar). He placed his foot on their sides (while sacrificing).\" Al-Bukhari (5565) has it too. It records his practice, not an occasion of revelation. Ibn Kathir also relays from Ahmad and Ibn Majah a report of Zayd ibn Arqam on the udhiya's origin and reward; the fetched files give it no grading, so we only mention it.",
            "bn": "নাম নেওয়ার দৃষ্টান্ত হিসেবে ইবন কাসীর আনাস (রাঃ)-এর বর্ণনা আনেন, যা দুই সহীহ গ্রন্থেই আছে। সহীহ মুসলিম (১৯৬৬) এভাবে বর্ণনা করে: \"আনাস (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ নিজ হাতে শিংওয়ালা দুটি দুম্বা কুরবানী করলেন, যেগুলো ছিল সাদা, গায়ে কালো ছোপ। তিনি আল্লাহর নাম নিলেন আর তাঁর বড়ত্ব ঘোষণা করলেন (আল্লাহু আকবার বলে)। তিনি সেগুলোর পাঁজরের উপর পা রাখলেন (জবাইয়ের সময়)।\" বুখারীতেও (৫৫৬৫) এটি আছে। এ বর্ণনা তাঁর আমলের কথা বলে, আয়াত নাযিলের উপলক্ষ নয়। ইবন কাসীর আহমাদ ও ইবন মাজাহ থেকে যায়দ ইবন আরকাম (রাঃ)-এর একটি বর্ণনাও আনেন, যার বিষয় কুরবানীর সূচনা আর তার সওয়াব। আমাদের সংগৃহীত তাফসীরে এর কোনো মান উল্লেখ নেই, তাই শুধু উল্লেখ করে রাখলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Laws Many, Lord One",
          "bn": "শরীয়ত অনেক, ইলাহ একজন"
        },
        "p": [
          {
            "en": "Fa-ilahukum ilahun wahid: for your god is one God. Al-Qurtubi notices the turn. The speech moves from reporting about the past communities to addressing those present: the God is one for all of you, so the sacrifice too should be devoted to Him alone. Al-Baghawi draws the practical line: name only Allah over the sacrifices, since your god is one God. At-Tabari ties the clause further back, to avoiding the filth of idols and false speech (22:30): your god has no partner, so worship Him alone.",
            "bn": "ফা-ইলাহুকুম ইলাহুন ওয়াহিদ: কারণ তোমাদের ইলাহ একমাত্র ইলাহ। কুরতুবী এখানে কথার মোড় ঘোরা লক্ষ করেন। আগের উম্মতদের খবর দেওয়া থেকে কথা ঘুরে যায় উপস্থিত শ্রোতাদের দিকে: তোমাদের সবার ইলাহ একজনই, তাই কুরবানীও শুধু তাঁর জন্যই হওয়া উচিত। বাগাভী এর ব্যবহারিক দিকটা বলেন: কুরবানীর পশুর উপর শুধু আল্লাহর নাম নাও, কারণ তোমাদের ইলাহ একমাত্র ইলাহ। তাবারী বাক্যটিকে আরও পেছনে বাঁধেন, মূর্তির অপবিত্রতা আর মিথ্যা কথা বর্জনের আদেশের সাথে (২২:৩০): তোমাদের ইলাহর কোনো শরীক নেই, তাই শুধু তাঁরই ইবাদত করো।"
          },
          {
            "en": "Ibn Kathir reads the clause as the thread through every law. Your object of worship is one, he says, even though the laws of the prophets varied and some abrogated others; all of them called people to worship Allah alone, with no partner, and he cites 21:25 for it. As-Sa'di says the same in his own words: though the kinds of law differ, they all agree on this root, the divinity of Allah, singling Him out in worship and leaving shirk. The rites changed shape; the One they were for did not.",
            "bn": "ইবন কাসীর বাক্যটিকে দেখেন সব শরীয়তের ভেতর দিয়ে চলা এক সুতা হিসেবে। তাঁর কথায়, নবীদের শরীয়ত ভিন্ন ভিন্ন ছিল, একটি আরেকটিকে রহিতও করেছে, তবু তোমাদের মাবুদ একজনই। তাঁরা সবাই মানুষকে ডেকেছেন শরীকবিহীন এক আল্লাহর ইবাদতের দিকে। এর সমর্থনে তিনি ২১:২৫ আয়াত উল্লেখ করেন। সা'দী নিজের ভাষায় একই কথা বলেন: শরীয়তের ধরন আলাদা হলেও সবগুলো এই মূলনীতিতে একমত, আল্লাহর উলূহিয়্যাত, ইবাদতে তাঁকে একক রাখা আর শিরক বর্জন। আমলের রূপ বদলেছে, যাঁর জন্য আমল তিনি বদলাননি।"
          },
          {
            "en": "Then fa-lahu aslimu: so to Him submit. As-Sa'di keeps the exclusivity: yield and submit to Him, not to another, for submission to Him is a road to the Abode of Peace. At-Tabari: humble yourselves to your God in obedience, and lower yourselves before Him by acknowledging servitude. Ibn Kathir: be sincere, and yield to His ruling and His obedience. Al-Qurtubi offers two senses: believe and submit for His right, for His sake and for His favour; or simply obey and comply. The Muyassar adds the command of His Messenger.",
            "bn": "তারপর ফা-লাহূ আসলিমূ: কাজেই তাঁর কাছেই আত্মসমর্পণ করো। সা'দী একক রাখার দিকটা ধরে রাখেন: অনুগত হও, আত্মসমর্পণ করো তাঁরই কাছে, অন্য কারও কাছে নয়, কারণ তাঁর কাছে আত্মসমর্পণই দারুস সালামে পৌঁছার পথ। তাবারীর ভাষায়: আনুগত্যে তোমাদের ইলাহর সামনে বিনত হও, বান্দা হওয়ার স্বীকৃতি দিয়ে তাঁর সামনে নিজেকে নিচু করো। ইবন কাসীর বলেন: ইখলাস রাখো, তাঁর হুকুম আর আনুগত্যের কাছে নিজেকে সঁপে দাও। কুরতুবী দুটি অর্থ দেন: তাঁর হকের জন্য, তাঁর ওয়াস্তে আর তাঁর নিয়ামতের জন্য ঈমান আনো ও আত্মসমর্পণ করো, অথবা শুধু আনুগত্য করো ও মেনে চলো। মুয়াসসার যোগ করে তাঁর রাসূলের আদেশও।"
          }
        ]
      },
      {
        "h": {
          "en": "Land That Lies Low",
          "bn": "নিচু হয়ে থাকা জমি"
        },
        "p": [
          {
            "en": "The verse closes: wa-bashshiri l-mukhbitin, give good tidings to the humble. Al-Qurtubi gives the root: khabt is land that lies low; al-Baghawi calls it low, settled ground, and Ma'arif al-Qur'an a depressed tract of land, the mukhbit being a person who counts himself lowly. Al-Qurtubi defines him as the humble, reverent believer. At-Tabari's own gloss joins three things: those humbled before Allah in obedience, yielding to Him in servitude, turning back to Him in repentance. He then notes that the interpreters differed over who is meant here.",
            "bn": "আয়াতের শেষ কথা: ওয়া বাশশিরিল মুখবিতীন, বিনীতদের সুসংবাদ দাও। কুরতুবী শব্দের মূল বলেন: খাবত হলো নিচু হয়ে থাকা জমি। বাগাভী বলেন নিচু, স্থির ভূমি, আর মাআরিফুল কুরআন বলে নিম্নভূমি। মুখবিত হলো সে, যে নিজেকে নিচু মনে করে। কুরতুবীর সংজ্ঞায় মুখবিত হলো বিনয়ী, খুশুওয়ালা মুমিন। তাবারী নিজের ব্যাখ্যায় তিনটি দিক একসাথে আনেন: যারা আনুগত্যে আল্লাহর সামনে বিনত, বান্দা হিসেবে তাঁর কাছে অনুগত, আর তওবা করে তাঁর দিকে ফেরে। তারপর তিনি জানান, এখানে কারা উদ্দেশ্য, তা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে।"
          },
          {
            "en": "The early glosses each catch a different side. Mujahid: those at rest in Allah, carried by at-Tabari and al-Baghawi. Qatada: the humble, joined by ad-Dahhak in Ibn Kathir and by Ibn 'Abbas in al-Baghawi. As-Suddi: the fearful. Al-Akhfash: the reverent. An-Nakha'i: the sincere. Al-Kalbi: those whose hearts are soft. Ath-Thawri, in Ibn Kathir: those at rest, content with Allah's decree, surrendered to Him; Ma'arif gives Sufyan's gloss as content with Allah's will in comfort and trouble, poverty and plenty.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো প্রত্যেকটি আলাদা একটি দিক ধরে। মুজাহিদ: যারা আল্লাহতে প্রশান্ত। তাবারী ও বাগাভী তা বর্ণনা করেন। কাতাদা: বিনয়ী। ইবন কাসীরে তাঁর সাথে আছেন দাহহাক, বাগাভীতে ইবন আব্বাস (রাঃ)। সুদ্দী: যারা ভীত। আখফাশ: যারা খুশুওয়ালা। নাখঈ: যারা মুখলিস। কালবী: যাদের অন্তর নরম। ইবন কাসীরে সাওরীর ব্যাখ্যা: যারা প্রশান্ত, আল্লাহর ফয়সালায় সন্তুষ্ট, তাঁর কাছে আত্মসমর্পিত। মাআরিফুল কুরআন সুফইয়ানের ব্যাখ্যা দেয় এভাবে: স্বস্তি ও কষ্টে, অভাব ও প্রাচুর্যে আল্লাহর ইচ্ছায় যারা সন্তুষ্ট।"
          },
          {
            "en": "At-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and Ma'arif al-Qur'an all carry the gloss of 'Amr ibn Aws: the mukhbitun are those who do no wrong, and when they are wronged do not take revenge. Ibn Kathir then prefers to let the next verse define them, 22:35, which lists their marks and is read in its own place. As to what the tidings bring, al-Qurtubi says abundant reward, while as-Sa'di and the Muyassar say the good of this world and the next.",
            "bn": "তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর আর মাআরিফুল কুরআন, সবাই আমর ইবন আওসের ব্যাখ্যা এনেছেন: মুখবিত তারা, যারা অন্যায় করে না, আর তাদের উপর অন্যায় হলে প্রতিশোধ নেয় না। ইবন কাসীর এরপর পরের আয়াত দিয়েই তাদের পরিচয় দেওয়া পছন্দ করেন, ২২:৩৫, যেখানে তাদের গুণগুলো গোনা হয়েছে, আর তার আলোচনা সেখানেই। সুসংবাদটা কিসের, সে প্রশ্নে কুরতুবী বলেন বিপুল সওয়াব, আর সা'দী ও মুয়াসসার বলেন দুনিয়া ও আখিরাতের কল্যাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Believers, No Verdict Today",
          "bn": "পূর্বসূরিদের কথা, আজকের রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The commentators read every umma as the believing communities that went before, and the verse describes the rite given to them. It passes no verdict on any community living today and licenses nothing against any person or people. Ibn Kathir's remark that the laws of the prophets varied and abrogated one another is a statement about law, not a warrant for contempt toward anyone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মুফাসসিররা প্রতিটি উম্মত বলতে বুঝেছেন আগে গত হওয়া মুমিন সম্প্রদায়গুলো, আর আয়াতটি তাদের দেওয়া আমলের বর্ণনা দেয়। আজ বেঁচে থাকা কোনো সম্প্রদায় সম্পর্কে এটি কোনো রায় দেয় না, কোনো মানুষ বা জাতির বিরুদ্ধে কিছু করার অনুমতিও দেয় না। নবীদের শরীয়ত ভিন্ন ছিল আর একটি আরেকটিকে রহিত করেছে, ইবন কাসীরের এ কথা শরীয়ত সম্পর্কে। কাউকে তুচ্ছ করার ছাড়পত্র এতে নেই।"
          },
          {
            "en": "What the verse leaves the reader is a short chain. The rite was given so that the name would be said; the name is said because He is the Provider; the Provider is one God, so submission belongs to Him alone; and the tidings go to those whose hearts have settled low before Him. Each of us can ask which link we keep only in form, and which we have let go.",
            "bn": "আয়াতটি পাঠকের হাতে ছোট একটি শিকল রেখে যায়। আমল দেওয়া হয়েছে যাতে নাম নেওয়া হয়। নাম নেওয়া হয় কারণ তিনিই রিযকদাতা। রিযকদাতা একমাত্র ইলাহ, তাই আত্মসমর্পণ শুধু তাঁরই প্রাপ্য। আর সুসংবাদ তাদের জন্য, যাদের অন্তর তাঁর সামনে নিচু হয়ে স্থির হয়েছে। আমরা প্রত্যেকে নিজেকে জিজ্ঞেস করতে পারি, কোন কড়াটা আমি শুধু বাইরের রূপে ধরে রেখেছি, আর কোনটা হাত থেকে ছেড়ে দিয়েছি।"
          }
        ]
      }
    ]
  },
  "22:35": {
    "sections": [
      {
        "h": {
          "en": "Who the Tidings Are For",
          "bn": "সুসংবাদ কাদের জন্য"
        },
        "p": [
          {
            "en": "The verse just before this one ends with a command: give good tidings to the humble, al-mukhbitīn. It is a warm word, but a vague one on its own, and the listener is left asking who exactly is meant. At-Tabari answers by pointing straight ahead: he says this verse is the description of the mukhbitīn, so the good tidings and the people who receive them arrive in the same breath. Allah names a reward and then, rather than leaving us to guess, spells out the character He is rewarding.",
            "bn": "ঠিক এর আগের আয়াত শেষ হয় একটা নির্দেশে: সুসংবাদ দাও বিনীতদের, আল-মুখবিতীনদের। কথাটা মধুর, কিন্তু একা দাঁড়ালে অস্পষ্ট, আর শ্রোতা জিজ্ঞেস করে বসে ঠিক কাদের কথা বলা হচ্ছে। তাবারী উত্তর দেন সামনের দিকে আঙুল তুলে। তিনি বলেন, এ আয়াতটাই সেই মুখবিতীনদের পরিচয়। ফলে সুসংবাদ আর যারা তা পায়, দুটো আসে একসঙ্গে এক নিঃশ্বাসে। আল্লাহ একটা পুরস্কারের নাম বলেন, তারপর আমাদের আন্দাজে ছেড়ে না দিয়ে খুলে বলেন তিনি কোন চরিত্রকে পুরস্কার দিচ্ছেন।"
          },
          {
            "en": "What does the humble word itself carry? Ibn Kathir, in the abridged commentary, gathers the early readings. Mujahid glossed the mukhbitīn as those who find contentment in their faith. Ath-Thawri added a second layer: those content in their faith who also accept the decree of Allah and submit to Him. Ibn Kathir then makes a quiet methodological choice. He says it is better to interpret the word by what comes immediately after it, and lets this verse define the humble rather than reaching for an outside gloss.",
            "bn": "বিনীত শব্দটির ভেতরে আসলে কী আছে? সংক্ষিপ্ত তাফসীরে ইবন কাসীর পূর্বসূরিদের ব্যাখ্যাগুলো একত্র করেছেন। মুজাহিদের মতে মুখবিতীন তারা, যারা নিজের ঈমানে প্রশান্তি পায়। সাওরী এর সঙ্গে আরেকটা স্তর যোগ করেন: যারা ঈমানে প্রশান্ত, আবার আল্লাহর ফয়সালাও মেনে নেয় আর তাঁর কাছে নিজেকে সঁপে দেয়। তারপর ইবন কাসীর নিঃশব্দে পদ্ধতির একটা সিদ্ধান্ত নেন। তিনি বলেন, শব্দটির অর্থ ঠিক পরের কথা দিয়ে করাই ভালো। তাই বাইরের কোনো ব্যাখ্যা না খুঁজে তিনি এই আয়াতকেই বিনীতদের পরিচয় দিতে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Marks, Not Four Slogans",
          "bn": "চার চিহ্ন, চার স্লোগান নয়"
        },
        "p": [
          {
            "en": "The Muyassar sums up the whole verse before parsing it. When Allah alone is mentioned they fear His punishment and are wary of crossing Him; when hardship strikes they bear it in hope of reward; they perform the prayer in full; and they spend from what He has provided, in what is due and in what is recommended. Four marks, and not one of them is a slogan but a thing a person either does or does not do.",
            "bn": "মুয়াসসার আয়াতটা বিশ্লেষণের আগে গোটাটার সার টেনে দেন। কেবল আল্লাহর নাম উচ্চারিত হলে এরা তাঁর শাস্তিকে ভয় পায় আর তাঁকে অমান্য করতে সতর্ক থাকে। বিপদ এলে পুরস্কারের আশায় তা সয়ে নেয়। নামাজ পুরোপুরি আদায় করে। আর তিনি যা দিয়েছেন তা থেকে খরচ করে, যা ওয়াজিব আর যা মুস্তাহাব দুই ক্ষেত্রেই। চারটি চিহ্ন, একটাও নিছক স্লোগান নয়, বরং এমন কিছু যা মানুষ হয় করে, নয় করে না।"
          },
          {
            "en": "The sequence rewards attention. The verse starts with the heart, moves to the nerves that hold under pain, then to the body kept in prayer, and only last to the wealth let go from the hand. It travels from the most hidden thing a person owns to the most public. You cannot fake the first and you cannot hide the last. A religion that lived only in the trembling and never reached the spending would be half a religion; so would a charity with no fear of God underneath it. The verse refuses to let us pick.",
            "bn": "ক্রমটা মনোযোগের দাবি রাখে। আয়াত শুরু হয় অন্তর দিয়ে, এগোয় ব্যথার মুখে অটল থাকা স্নায়ুর দিকে, তারপর নামাজে ধরে রাখা দেহ, আর সবশেষে হাত থেকে ছেড়ে দেওয়া সম্পদ। এটা চলে মানুষের সবচেয়ে গোপন সম্পদ থেকে সবচেয়ে প্রকাশ্যের দিকে। প্রথমটা আপনি বানিয়ে দেখাতে পারবেন না, শেষটা লুকাতে পারবেন না। যে দ্বীন কেবল কম্পনে বাঁচে অথচ খরচ পর্যন্ত পৌঁছায় না, তা অর্ধেক দ্বীন। তলায় আল্লাহভীতি নেই এমন দানও তাই। আয়াত আমাদের বেছে নিতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Heart Trembles",
          "bn": "যখন অন্তর কেঁপে ওঠে"
        },
        "p": [
          {
            "en": "The first mark is a movement inside: when Allah is mentioned, their hearts wajilat. Ibn Kathir reads the word plainly as fear: their hearts are afraid of Him. Al-Qurtubi says they feared and grew wary of ever opposing Him, and he traces the trembling back to a cause. It comes, he says, from the strength of their certainty and their constant sense of their Lord, as though they were standing in front of Him. The quake is not nerves; it is what happens to a heart that has taken God seriously.",
            "bn": "প্রথম চিহ্নটা ভেতরের এক নড়াচড়া: আল্লাহর নাম উচ্চারিত হলে এদের অন্তর ওয়াজিলাত। ইবন কাসীর শব্দটার সোজা অর্থ করেন ভয়: এদের অন্তর তাঁকে ভয় পায়। কুরতুবী বলেন, এরা ভয় পেত আর তাঁকে অমান্য করতে সতর্ক থাকত, আর সেই কম্পনের কারণটাও তিনি ধরিয়ে দেন। তাঁর মতে এটা আসে এদের ইয়াকীনের জোর থেকে আর রবকে সারাক্ষণ অনুভব করা থেকে, যেন এরা তাঁর সামনেই দাঁড়িয়ে আছে। এ কাঁপুনি স্নায়ুর দুর্বলতা নয়, এ হলো সেই অন্তরের অবস্থা যে আল্লাহকে সত্যিই গুরুত্ব দিয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an weighs the exact word and hears more than fright in it. Wajal, it says, is a feeling of awe inspired by something majestic and sublime, describing the pious who are overwhelmed with awe whenever Allah's name is spoken near them. So there is a shade of difference among the commentators: Ibn Kathir and al-Qurtubi press the note of fear and wariness, while Ma'arif hears awe before greatness. The two are not rivals. Awe of what is majestic and fear of crossing it are one response seen from two sides.",
            "bn": "মাআরিফুল কুরআন শব্দটা মেপে দেখে আর তাতে নিছক ভীতির চেয়ে বেশি কিছু শোনে। এটা বলে, ওয়াজাল হলো মহান ও সমুন্নত কিছুর সামনে জেগে ওঠা এক শ্রদ্ধামিশ্রিত ভয়, যা বোঝায় সেই মুত্তাকীদের অবস্থা যারা সামনে আল্লাহর নাম উচ্চারিত হলেই শ্রদ্ধায় অভিভূত হয়। তাই তাফসীরকারদের মধ্যে একটা সূক্ষ্ম পার্থক্য থাকে। ইবন কাসীর আর কুরতুবী ভয় ও সতর্কতার সুরে জোর দেন, আর মাআরিফ শোনে মহত্ত্বের সামনে শ্রদ্ধা। দুটো প্রতিপক্ষ নয়। মহানের সামনে শ্রদ্ধা আর তাঁকে অমান্য করার ভয়, এক প্রতিক্রিয়ারই দুই পিঠ।"
          },
          {
            "en": "At-Tabari preserves a line from Ibn Zayd that turns the mark into a test you can apply. Of the phrase their hearts tremble he says simply: their hearts do not harden. That is the quiet failure the verse is measuring against. A hardened heart hears the name of God and registers nothing, the way a callus feels no touch. As-Sa'di draws the consequence out further still: because they trembled and feared Allah alone, they left the forbidden things. The trembling was not a mood that came and went. It changed what their hands would and would not do.",
            "bn": "তাবারী ইবন যায়দের একটি কথা সংরক্ষণ করেছেন, যাতে চিহ্নটা এমন এক পরীক্ষা হয়ে যায় যা আপনি নিজের উপর চালাতে পারেন। \"এদের অন্তর কেঁপে ওঠে\" কথাটির ব্যাখ্যায় তিনি শুধু বলেন: এদের অন্তর শক্ত হয়ে যায় না। আয়াত আসলে এই নিঃশব্দ ব্যর্থতার সাথেই মিলিয়ে মাপছে। শক্ত অন্তর আল্লাহর নাম শোনে, কিন্তু কিছুই টের পায় না, যেমন কড়া পড়া চামড়া ছোঁয়া টের পায় না। সাদী এর ফলটা আরও খুলে বলেন: কেবল আল্লাহকে ভয় করে এদের অন্তর কাঁপত বলেই এরা হারাম কাজ ছেড়ে দিয়েছিল। এ কাঁপুনি আসা-যাওয়া করা কোনো মেজাজ ছিল না। এটা বদলে দিয়েছিল এদের হাত কী করবে আর কী করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Awe, or Only Noise",
          "bn": "শ্রদ্ধা, নাকি নিছক আওয়াজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears this verse echo across the Qur'an and lines up its sisters. It matches, he says, the opening of Sūrah al-Anfāl: the believers are only those whose hearts tremble when Allah is mentioned, and whose faith grows when His verses are recited, and who rely on their Lord (8:2). It matches too the description in 39:23, where the skins of those who fear their Lord shiver at the finest of speech, then their skins and hearts soften to the remembrance of Allah. The same heart is being drawn again and again: it trembles, and then it softens.",
            "bn": "কুরতুবী শোনেন, এ আয়াতের প্রতিধ্বনি কুরআনের নানা জায়গায় বাজছে, আর তিনি এর মতো অন্য আয়াতগুলো পাশাপাশি সাজিয়ে দেন। তিনি বলেন, এটা মেলে সূরা আল-আনফালের শুরুর সঙ্গে: মু'মিন তো তারাই, আল্লাহর নাম উচ্চারিত হলে যাদের অন্তর কেঁপে ওঠে, তাঁর আয়াত পড়া হলে যাদের ঈমান বাড়ে, আর যারা রবের উপর ভরসা রাখে (৮:২)। মেলে ৩৯:২৩ আয়াতের বর্ণনার সঙ্গেও, যেখানে সর্বোত্তম বাণী শুনে রবভীরুদের চামড়া শিউরে ওঠে, তারপর তাদের চামড়া আর অন্তর আল্লাহর স্মরণে নরম হয়ে যায়। একই অন্তরের ছবি বারবার আঁকা হচ্ছে। সে কাঁপে, তারপর নরম হয়।"
          },
          {
            "en": "Then al-Qurtubi turns sharp. This, he says, is the state of those who truly know Allah and fear His power, not what the ignorant crowd does when they shriek and roar and bray like donkeys and then call it ecstasy and reverence. To anyone who performs such a display he puts a blunt sentence: you have not reached the rank of the Messenger of Allah ﷺ or his Companions in knowing and fearing Allah, whose state under admonition was to understand from Allah and weep out of fear of Him. Real awe, he insists, is quiet and comprehending, not loud and staged.",
            "bn": "তারপর কুরতুবী তীক্ষ্ণ হয়ে ওঠেন। তিনি বলেন, এটা তাদের অবস্থা যারা আল্লাহকে সত্যিই চেনে আর তাঁর ক্ষমতাকে ভয় করে। এটা সেই মূর্খ ভিড়ের কাণ্ড নয়, যারা চিৎকার করে, গর্জায়, গাধার মতো আওয়াজ তোলে, তারপর তাকে বলে ওয়াজদ আর খুশু। এমন প্রদর্শনী যে করে তার উদ্দেশে তিনি একটা সোজা কথা বলেন: আল্লাহকে চেনায় আর ভয় করায় তুমি রাসূলুল্লাহ ﷺ বা তাঁর সাহাবীদের স্তরে পৌঁছাওনি, উপদেশের মুখে যাঁদের অবস্থা ছিল আল্লাহর কথা বোঝা আর তাঁর ভয়ে কাঁদা। প্রকৃত শ্রদ্ধা নিরিবিলি আর বোধসম্পন্ন, উচ্চকিত আর সাজানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart That Weeps Alone",
          "bn": "নির্জনে কাঁদে যে অন্তর"
        },
        "p": [
          {
            "en": "A hadith in Sahih al-Bukhari paints this inner state in a face. Abu Hurayra reported that the Prophet ﷺ said: Allah will shade seven on the Day when there is no shade but His — a just ruler; a youth raised worshipping his Lord; a man whose heart is attached to the mosques; two who love one another for Allah's sake, meeting and parting on that; a man who, called by a woman of rank and beauty, says, I fear Allah; a man whose charity is so hidden his left hand knows not what his right gave; and a man who remembers Allah alone and his eyes flood with tears.",
            "bn": "সহীহ বুখারীর একটি হাদিস এই ভেতরের অবস্থাকে একটা মুখের ছবিতে এঁকে দেয়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: যেদিন আল্লাহর ছায়া ছাড়া আর কোনো ছায়া থাকবে না, সেদিন আল্লাহ সাত শ্রেণির মানুষকে ছায়া দেবেন: ন্যায়পরায়ণ শাসক; যে যুবক তার রবের ইবাদতে বড় হয়েছে; যে ব্যক্তির অন্তর মসজিদের সাথে লেগে থাকে; যে দুজন আল্লাহর জন্য একে অপরকে ভালোবাসে, এই ভালোবাসাতেই মিলিত হয় আর এর উপরই আলাদা হয়; যে পুরুষকে কোনো অভিজাত সুন্দরী নারী ডাকে, আর সে বলে, আমি আল্লাহকে ভয় করি; যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী দিল; আর যে নির্জনে আল্লাহকে স্মরণ করে আর তার চোখ বেয়ে অশ্রু ঝরে।"
          },
          {
            "en": "The last of the seven is this verse made visible: a man remembers Allah alone, with nobody watching, and his eyes spill over. That is the trembling heart of 22:35 caught in a single image, and its being alone is the whole point. No audience, no performance, nothing of the shrieking al-Qurtubi condemned. The awe is real precisely because there is no one to perform it for. What the verse calls a quaking heart, the hadith shows as tears shed in private.",
            "bn": "সাতজনের শেষজন যেন এই আয়াতেরই চোখে দেখা রূপ: একজন মানুষ একা আল্লাহকে স্মরণ করছে, কেউ দেখছে না, আর তার চোখ উপচে পড়ছে। ২২:৩৫-এর কেঁপে ওঠা অন্তর এখানে একটি ছবিতে ধরা পড়েছে, আর তার একা থাকাটাই আসল কথা। কোনো দর্শক নেই, কোনো প্রদর্শনী নেই, কুরতুবী যে চিৎকারের নিন্দা করেছেন তার ছিটেফোঁটাও নেই। শ্রদ্ধা খাঁটি ঠিক এই কারণেই যে দেখানোর মতো কেউ সেখানে নেই। আয়াত যাকে বলে কেঁপে ওঠা অন্তর, হাদিস তাকেই দেখায় নির্জনে ঝরা অশ্রু হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience That Does Not Sour",
          "bn": "যে ধৈর্যে তিক্ততা নেই"
        },
        "p": [
          {
            "en": "The second mark is patience over what strikes them. Al-Baghawi reads it as the affliction of trial and calamity, the ordinary blows of a life. At-Tabari widens the frame: it is the hardship met in Allah's cause and the harm that reaches a person for His sake, not only misfortune in general but the cost of standing where He wants you to stand. Both readings leave the believer somewhere painful. The verse does not promise the humble a life without wounds; it promises them a certain way of carrying the wounds.",
            "bn": "দ্বিতীয় চিহ্ন: বিপদ এলে ধৈর্য। বাগাভীর মতে এ হলো পরীক্ষা আর বিপর্যয়ের কষ্ট, জীবনের সাধারণ আঘাতগুলো। তাবারী পরিসরটা আরও বড় করেন: আল্লাহর পথে যে কষ্ট আসে, তাঁর জন্য যে ক্ষতি সইতে হয়, সেটাও। কেবল সাধারণ দুর্ভাগ্য নয়, বরং তিনি আপনাকে যেখানে দাঁড়াতে বলেন সেখানে দাঁড়ানোর মূল্য। দুই ব্যাখ্যাতেই মু'মিন কোনো না কোনো যন্ত্রণার মধ্যে আছে। আয়াত বিনীতদের ক্ষতহীন জীবনের ওয়াদা দেয় না; ওয়াদা দেয় ক্ষত বয়ে নেওয়ার একটা বিশেষ পথের।"
          },
          {
            "en": "As-Sa'di names the quality that makes their patience patience. No displeasure escapes them over any of it, he writes; they do not sour or complain against the decree, but bear it seeking the Face of their Lord, counting on His reward and awaiting His recompense. That is the hinge. Endurance alone can be mere grim teeth. What lifts theirs is the direction it faces: toward Allah, for His sake, in expectation of Him. The pain is the same pain anyone feels; the intention underneath it is what the verse counts.",
            "bn": "সাদী সেই গুণের নাম বলেন, যা এদের ধৈর্যকে সত্যিকারের ধৈর্য বানায়। তিনি লেখেন, এসবের কোনো কিছুতেই এদের মুখে বিরক্তি ফোটে না। এরা ফয়সালার বিরুদ্ধে তিক্ত হয় না, অভিযোগও করে না, বরং রবের সন্তুষ্টির আশায় তা সয়ে নেয়, তাঁর প্রতিদানের হিসাব রাখে আর তাঁর পুরস্কারের অপেক্ষায় থাকে। আসল কথা এখানেই। শুধু সহ্য করা নিছক দাঁতে দাঁত চেপে থাকাও হতে পারে। এদের ধৈর্যকে উঁচুতে তোলে তার অভিমুখ: আল্লাহর দিকে, তাঁর জন্য, তাঁরই আশায়। ব্যথা সবার মতোই, কিন্তু আয়াত হিসাব করে তার নিচের নিয়ত।"
          },
          {
            "en": "Ibn Kathir sets beside the verse a stark line from al-Hasan al-Basri, who swore by Allah: you will be patient, or you will perish. It sounds severe until you see it is only honest. Trouble is not optional in this life, so patience is not a refinement added on top of faith; it is the difference between a faith that survives the trouble and one that breaks under it. The humble are not those to whom nothing happens. They are those who, when it happens, do not let it undo them.",
            "bn": "ইবন কাসীর আয়াতের পাশে রাখেন হাসান বসরীর একটি কঠোর কথা। তিনি আল্লাহর কসম খেয়ে বলেছিলেন: হয় তুমি ধৈর্য ধরবে, নয়তো ধ্বংস হবে। কথাটা কঠিন শোনায়, যতক্ষণ না বোঝেন যে এটা নিছক সত্য কথা। এ জীবনে বিপদ আসবেই, তাই ধৈর্য ঈমানের উপর বাড়তি কোনো অলংকার নয়। বিপদ পেরিয়ে যে ঈমান টিকে থাকে আর যে ঈমান তার চাপে ভেঙে পড়ে, দুইয়ের তফাতই এই ধৈর্য। বিনীতরা এমন নয় যে তাদের জীবনে কিছুই ঘটে না। তারা এমন, যাদের জীবনে কিছু ঘটলে তারা তাতে ভেঙে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Kept Standing",
          "bn": "খাড়া রাখা নামাজ"
        },
        "p": [
          {
            "en": "The third mark is not that they pray but that they keep the prayer standing, and the wording matters. Al-Baghawi reads it as those who establish the prayer in its appointed times, so the mark includes when, not only whether. Ibn Kathir glosses it as those who discharge the right of Allah in the obligatory duties He has laid on them. The prayer, on his reading, is a debt owed and paid on time, not a favour done to God when the mood is right.",
            "bn": "তৃতীয় চিহ্ন শুধু নামাজ পড়া নয়, নামাজকে খাড়া রাখা, আর শব্দটা এখানে গুরুত্বপূর্ণ। বাগাভীর ব্যাখ্যায় এরা নির্ধারিত সময়ে নামাজ কায়েম করে। তাই চিহ্নটির মধ্যে আছে কখন পড়ছে সেটাও, শুধু পড়ছে কি না তা নয়। ইবন কাসীরের ব্যাখ্যায় এরা আল্লাহর দেওয়া ফরজ দায়িত্বগুলোতে তাঁর হক আদায় করে। তাঁর মতে নামাজ একটা ঋণ, যা সময়মতো শোধ করতে হয়; মেজাজ ভালো থাকলে আল্লাহকে করা কোনো অনুগ্রহ নয়।"
          },
          {
            "en": "As-Sa'di lingers on the word iqāma, to keep upright. The establishers, he says, are those who made the prayer standing, straight and complete, performing both its obligatory parts and its recommended ones, and both its outward servitude and its inward. That last pairing is the whole of it. A prayer can stand perfectly upright in its outward form, every posture correct, and be lying down inside, the heart absent from the first word to the last. To keep it standing is to hold the body and the heart in it at once.",
            "bn": "সাদী থামেন ইকামা শব্দে, যার মানে খাড়া রাখা। তিনি বলেন, নামাজ কায়েমকারী তারা, যারা নামাজকে সোজা ও পূর্ণ করে দাঁড় করিয়েছে: এর ফরজ অংশ আর মুস্তাহাব অংশ দুটোই আদায় করে, বাইরের বন্দেগি আর ভেতরের বন্দেগি দুটোই। শেষ জোড়াটাই আসল কথা। বাইরের গড়নে নামাজ একেবারে সোজা দাঁড়িয়ে থাকতে পারে, প্রতিটি ভঙ্গি নিখুঁত, অথচ ভেতরে তা শুয়ে আছে: প্রথম শব্দ থেকে শেষ শব্দ পর্যন্ত অন্তর অনুপস্থিত। নামাজ খাড়া রাখা মানে দেহ আর অন্তর দুটোকেই একসাথে তার ভেতরে ধরে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Part of the Gift",
          "bn": "উপহারের ছোট্ট অংশ"
        },
        "p": [
          {
            "en": "The fourth mark reaches the hand: and from what We have provided them, they spend. Al-Baghawi reads the spending simply as giving in charity. At-Tabari and the Muyassar fill it in: it is spending in what is due, the zakāh, the maintenance of dependents and of everyone whose upkeep is a duty, and giving in the path of Allah, with the Muyassar adding the recommended charities on top. So the mark is wide. It covers the fixed obligation and the free gift, the family at home and the stranger in need.",
            "bn": "চতুর্থ চিহ্ন হাত পর্যন্ত পৌঁছায়: আর আমি তাদের যা দিয়েছি তা থেকে তারা খরচ করে। বাগাভী সোজাভাবে এর অর্থ করেন দান-সদকা। তাবারী আর মুয়াসসার বিস্তারিত বলেন: এ হলো ওয়াজিব খাতে খরচ, যেমন যাকাত, পরিবারের পোষ্য আর যাদের ভরণপোষণ দায়িত্ব তাদের সবার খরচ, আর আল্লাহর পথে দান। মুয়াসসার এর সাথে মুস্তাহাব দানগুলোও যোগ করেন। তাই চিহ্নটা বেশ চওড়া। এতে আছে নির্ধারিত ফরজ আর নিজের ইচ্ছার দান, ঘরের পরিবার আর অভাবী অপরিচিত মানুষ, সবই।"
          },
          {
            "en": "As-Sa'di catches a single word doing quiet work. The verse says from what We provided, not all of what We provided, and that little preposition, he notes, tells you how light the command is. What you are asked to give is a small portion of what Allah gave you first, a gift you had no power to obtain except that He made it easy and provided it. Nothing in your hand was yours before it was His; giving from it only returns a fraction of a loan.",
            "bn": "সাদী লক্ষ করেন, একটা ছোট শব্দ চুপচাপ বড় কাজ করছে। আয়াত বলে, আমি যা দিয়েছি তা থেকে; আমি যা দিয়েছি তার সবটা নয়। এই ছোট্ট অব্যয়টি, তিনি বলেন, বুঝিয়ে দেয় নির্দেশটা কত হালকা। আল্লাহ আগে আপনাকে যা দিয়েছেন, আপনাকে দিতে বলা হচ্ছে তার সামান্য একটা অংশ। সেটা এমন উপহার, যা নিজের ক্ষমতায় আপনি পেতেন না; তিনি সহজ করে দিয়েছেন, জোগান দিয়েছেন বলেই পেয়েছেন। আপনার হাতে যা আছে, আপনার হওয়ার আগে তা ছিল তাঁরই। তা থেকে দেওয়া মানে ধারের সামান্য একটা অংশ ফিরিয়ে দেওয়া।"
          },
          {
            "en": "As-Sa'di ends on a promise rather than a demand. O you who are provided from the bounty of Allah, he writes, spend from what Allah has provided you, and Allah will provide for you and increase you from His bounty. Read the four marks back together and they are one life, not four errands: a heart that trembles at His name, patience that keeps its footing, a prayer held upright, a hand that opens. This is the humble person Allah promised good tidings to, and the tidings, as-Sa'di reminds us, keep coming even as we give.",
            "bn": "সাদী শেষ করেন দাবি দিয়ে নয়, একটা ওয়াদা দিয়ে। তিনি লেখেন, হে আল্লাহর অনুগ্রহে রিজিক পাওয়া মানুষ, আল্লাহ তোমাকে যা দিয়েছেন তা থেকে খরচ করো; আল্লাহ তোমাকে দেবেন, আর নিজ অনুগ্রহে আরও বাড়িয়ে দেবেন। চারটি চিহ্ন আবার একসাথে পড়ুন। এরা মিলে একটাই জীবন, চারটি আলাদা ফরমায়েশ নয়: তাঁর নামে কেঁপে ওঠা অন্তর, পা না টলা ধৈর্য, খাড়া রাখা নামাজ, আর খুলে যাওয়া হাত। এই সেই বিনীত মানুষ, যাকে আল্লাহ সুসংবাদ দেওয়ার ওয়াদা করেছেন। আর সাদী মনে করিয়ে দেন, আমরা দিতে থাকলেও সেই সুসংবাদ আসতেই থাকে।"
          }
        ]
      }
    ]
  },
  "22:36": {
    "sections": [
      {
        "h": {
          "en": "A Camel Among the Rites",
          "bn": "নিদর্শনের তালিকায় উট"
        },
        "p": [
          {
            "en": "The verse opens with wa-l-budna, the great sacrificial animals, and it follows 22:32, where honouring the rites of Allah is called a matter of the heart's piety. As-Sa'di draws the link: this verse shows that the sha'a'ir include every visible mark of the religion, and now Allah names the budn among them. So they are honoured, he says, by being fattened and chosen well. The Muyassar reads the rite as the slaughter itself, made a mark of the religion so that people draw near to Allah by it.",
            "bn": "আয়াতের শুরু ওয়াল বুদনা দিয়ে, অর্থাৎ কুরবানির বড় পশুগুলো। এর আগে ২২:৩২ আয়াতে বলা হয়েছে, আল্লাহর নিদর্শনকে সম্মান করা অন্তরের তাকওয়ার অংশ। সা'দী দুই আয়াতকে জুড়ে দেন। তাঁর মতে এ আয়াত প্রমাণ করে যে শাআইর বলতে দ্বীনের সব প্রকাশ্য চিহ্নই বোঝায়, আর এখানে আল্লাহ বুদনকে সেগুলোর মধ্যে গণ্য করলেন। তাই এগুলোর সম্মান হলো মোটাতাজা করে রাখা আর সুন্দরটা বেছে নেওয়া। মুয়াসসার নিদর্শন বলতে জবাইকেই বোঝায়: আল্লাহর নৈকট্য পাওয়ার জন্য একে দ্বীনের চিহ্ন বানানো হয়েছে।"
          },
          {
            "en": "The word itself carries size. Al-Baghawi explains budn as the plural of badana, named for its bulk: large camels with sound bodies. At-Tabari says al-badan is the huge of anything, so the phrase means the camels great of body. Why call them rites? Al-Baghawi answers from the custom of marking: an iron point was pressed into the hump so all would know the animal was an offering. At-Tabari adds garlanding and covering. Ibn Kathir calls them the best of what is sent to the Sacred House.",
            "bn": "শব্দটির ভেতরেই আকারের কথা আছে। বাগাভী বলেন, বুদন হলো বাদানার বহুবচন। বিশাল দেহের কারণে এই নাম: সুস্থ সবল বড় উট। তাবারীর ব্যাখ্যায় আল-বাদান মানে যেকোনো কিছুর বিশালটি, তাই কথাটির মানে বড় দেহের উট। এগুলোকে নিদর্শন বলা হলো কেন? বাগাভী উত্তর দেন চিহ্ন দেওয়ার প্রথা থেকে। কুঁজে লোহার একটি ফলা বিঁধিয়ে দেওয়া হতো, যেন সবাই জানে এটি হাদি। তাবারী এর সঙ্গে গলায় মালা পরানো আর গায়ে চাদর জড়ানোর কথাও বলেন। ইবন কাসীরের মতে, পবিত্র ঘরে যা পাঠানো হয় তার মধ্যে এগুলোই শ্রেষ্ঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels Alone, or Cattle Too",
          "bn": "শুধু উট, নাকি গরুও"
        },
        "p": [
          {
            "en": "The English translation shown with this verse says camels and cattle; the Bengali one says camels. Both follow a real disagreement. Al-Qurtubi reports that scholars differed over whether budn covers cattle as well as camels. Ibn Mas'ud, Ata' and ash-Shafi'i said no; Malik and Abu Hanifa said yes. He names the practical stake: a person vows a badana, cannot find or afford one, but can manage a cow. Does the cow fulfil the vow? On one side it does not, on the other it does.",
            "bn": "এ আয়াতের সঙ্গে দেখানো ইংরেজি অনুবাদে আছে উট ও গরু, বাংলা অনুবাদে শুধু উট। দুটির পেছনেই আছে আলেমদের প্রকৃত মতভেদ। কুরতুবী জানান, বুদন শব্দে উটের পাশাপাশি গরুও পড়ে কি না, তা নিয়ে আলেমরা ভিন্নমত পোষণ করেছেন। ইবন মাসউদ (রাঃ), আতা আর শাফেয়ী বলেছেন, পড়ে না। মালেক আর আবু হানীফা বলেছেন, পড়ে। মতভেদের বাস্তব ফল কোথায়, তাও তিনি দেখান। কেউ একটি বাদানা মানত করল, কিন্তু উট পেল না বা কেনার সামর্থ্য হলো না, গরু জোগাড় করতে পারল। গরু দিলে কি মানত আদায় হবে? এক পক্ষের মতে হবে না, অন্য পক্ষের মতে হবে।"
          },
          {
            "en": "Al-Qurtubi sets out the arguments. For camels alone: in a hadith he cites on the Friday prayer, the Prophet ﷺ speaks of offering a badana and then of offering a cow, keeping the two apart; and the verse's own phrase, when their sides fall, fits camels, since cattle are laid down and slaughtered like sheep. For the wider view: the word is taken from al-badana, bulkiness, and bulk is found in both; and a cow stands in place of a camel when blood is shed to draw near to Allah, shared among seven as a camel is.",
            "bn": "দুই পক্ষের যুক্তিও কুরতুবী তুলে ধরেন। শুধু উটের পক্ষে প্রথম যুক্তি: জুমআ নিয়ে তাঁর উদ্ধৃত এক হাদীসে নবী ﷺ বাদানা কুরবানিকারী আর গরু কুরবানিকারীর কথা আলাদা করে বলেছেন। দ্বিতীয় যুক্তি আয়াতের নিজের কথা: যখন তাদের পার্শ্ব পড়ে যায়। এ বর্ণনা উটের সঙ্গেই মেলে, কারণ গরুকে ছাগল-ভেড়ার মতো শুইয়ে জবাই করা হয়। অন্য পক্ষের যুক্তি: শব্দটি এসেছে আল-বাদানা থেকে, যার মানে দেহের বিশালতা, আর বিশালতা দুটোতেই আছে। তা ছাড়া রক্ত প্রবাহিত করে আল্লাহর নৈকট্য লাভে গরু উটের জায়গায় দাঁড়ায়, উটের মতো গরুও সাতটি ভাগে সাতজনের পক্ষ থেকে চলে।"
          },
          {
            "en": "The names do not line up neatly. Al-Qurtubi counts Ata' on the camels-only side, yet at-Tabari and Ibn Kathir both report him, through Ibn Jurayj, saying the budn are the cow and the camel, and al-Baghawi gives Ata' and as-Suddi the same. Ibn Kathir reports the wider view also from Ibn Umar, Sa'id ibn al-Musayyib and al-Hasan al-Basri, and from Mujahid that budn are camels only. He calls it the sounder of two views that the word applies to a cow in the Shari'a. As-Sa'di says camels and cattle, on one of two views. This article settles nothing.",
            "bn": "কোন নাম কোন পক্ষে, তা সব বর্ণনায় এক নয়। কুরতুবী আতাকে শুধু উটের পক্ষে গুনেছেন, অথচ তাবারী আর ইবন কাসীর দুজনেই ইবন জুরাইজের সূত্রে আতার উক্তি আনেন: বুদন হলো গরু আর উট। বাগাভীও আতা আর সুদ্দীর নামে একই কথা আনেন। ইবন কাসীর এই ব্যাপক মত ইবন উমর (রাঃ), সাঈদ ইবনুল মুসাইয়্যিব আর হাসান বসরীর নামেও বর্ণনা করেন। আবার মুজাহিদের নামে আনেন যে বুদন শুধু উট। ইবন কাসীরের নিজের বিচারে দুই মতের মধ্যে বেশি সঠিক হলো, শরীয়তে গরুকেও বাদানা বলা যায়। সা'দী বলেন উট ও গরু, তবে দুই মতের একটি অনুযায়ী। এ লেখা কোনো পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Carried in the Animal",
          "bn": "পশুর ভেতরে রাখা কল্যাণ"
        },
        "p": [
          {
            "en": "Lakum fiha khayr: for you in them is good. At-Tabari divides the good in two: reward in the Hereafter for slaughtering them and giving them in charity, and in this world, riding it when there is need. Ibrahim an-Nakha'i is concrete: if you are forced to it, ride your badana and drink its milk. Ibn Kathir reads the phrase as reward in the next life, and as-Sa'di lists eating, charity, use and reward together. Al-Qurtubi links it to the benefits named in 22:33 and judges the correct reading to be general, the good of both worlds.",
            "bn": "লাকুম ফীহা খাইর: এগুলোতে তোমাদের জন্য কল্যাণ আছে। তাবারী কল্যাণকে দুই ভাগে দেখান। আখিরাতে আছে জবাই আর সদকার সওয়াব, আর দুনিয়াতে আছে প্রয়োজনে তার পিঠে চড়া। ইবরাহীম নাখঈ আরও সোজাসুজি বলেন, ঠেকায় পড়লে নিজের বাদানায় চড়ো আর তার দুধ পান করো। ইবন কাসীর কথাটিকে আখিরাতের সওয়াব হিসেবে পড়েন। সা'দী খাওয়া, সদকা, কাজে লাগানো আর সওয়াব, সব একসঙ্গে গোনেন। কুরতুবী একে ২২:৩৩ আয়াতে বলা উপকারের সঙ্গে জোড়েন, আর তাঁর বিচারে সঠিক অর্থ ব্যাপক: দুনিয়া ও আখিরাত দুটোরই কল্যাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways to Say Sawaff",
          "bn": "সাওয়াফ্ফ পড়ার তিন রূপ"
        },
        "p": [
          {
            "en": "Fa-dhkuru isma llahi 'alayha sawaffa: so mention Allah's name over them, sawaff. At-Tabari reports that most reciters of the cities read sawaffa, with the fa doubled, meaning lined up: the camel standing in line between its forelegs. He prefers that reading because the authoritative reciters agree on it, and Ma'arif al-Qur'an likewise explains the word as standing in a row.",
            "bn": "ফাযকুরুসমাল্লাহি আলাইহা সাওয়াফ্ফা: সুতরাং সাওয়াফ্ফ অবস্থায় এগুলোর উপর আল্লাহর নাম নাও। তাবারী জানান, বিভিন্ন শহরের অধিকাংশ কারী পড়েছেন সাওয়াফ্ফা, ফা-তে তাশদীদ দিয়ে। অর্থ সারিবদ্ধ: উট তার সামনের পা দুটির মাঝে সারি বেঁধে দাঁড়ানো। তিনি এই কিরাআতকেই অগ্রাধিকার দেন, কারণ নির্ভরযোগ্য কারীগণ এতে একমত। মাআরিফুল কুরআনও শব্দটির ব্যাখ্যা দেয় সারি বেঁধে দাঁড়ানো।"
          },
          {
            "en": "A second reading, sawafiya, with a ya, is reported by at-Tabari from al-Hasan, Mujahid, Zayd ibn Aslam and others; al-Qurtubi adds al-A'raj and Abu Musa al-Ash'ari, and al-Baghawi names Ubayy among its readers. It means pure for Allah, with no partner in it. Ibn Zayd, in at-Tabari, sharpens the contrast: no partner, as the idolaters used to do, setting aside a share for Allah and a share for their gods. Al-Qurtubi puts it as naming no one else with Allah when the animal is slaughtered.",
            "bn": "দ্বিতীয় কিরাআত সাওয়াফিয়া, ইয়া দিয়ে। তাবারী এটি বর্ণনা করেন হাসান, মুজাহিদ, যাইদ ইবন আসলাম ও আরও কয়েকজনের নামে। কুরতুবী সঙ্গে যোগ করেন আ'রাজ আর আবু মূসা আশআরী (রাঃ)-কে, আর বাগাভী এর কারীদের মধ্যে উবাই (রাঃ)-এর নাম নেন। অর্থ: খাঁটিভাবে আল্লাহর জন্য, এতে কোনো শরীক নেই। তাবারীর উদ্ধৃতিতে ইবন যাইদ পার্থক্যটা আরও স্পষ্ট করেন। মুশরিকরা যেমন করত, এক ভাগ আল্লাহর আর এক ভাগ তাদের দেবতাদের জন্য রাখত, এখানে তেমন কোনো শরীক নেই। কুরতুবীর ভাষায়: জবাইয়ের সময় আল্লাহর নামের সঙ্গে আর কারও নাম না নেওয়া।"
          },
          {
            "en": "A last reading, sawafina, with a nun, is reported from Ibn Mas'ud; Qatada, in at-Tabari, says that in Ibn Mas'ud's reading it meant hobbled and standing. Al-Qurtubi adds Ibn Abbas, Ibn Umar and Abu Ja'far Muhammad ibn Ali among its readers. He traces the word to horses: a horse is safin when it stands on three legs and bends the tip of the fourth hoof, as in as-safinat al-jiyad of 38:31. The text recited in the mushaf is sawaffa; the others are reported readings, given here as the tafsirs give them.",
            "bn": "তৃতীয় কিরাআত সাওয়াফিনা, নূন দিয়ে, ইবন মাসউদ (রাঃ)-এর নামে বর্ণিত। তাবারীর উদ্ধৃতিতে কাতাদা বলেন, ইবন মাসউদের পাঠে এর অর্থ ছিল পা বাঁধা অবস্থায় দাঁড়ানো। কুরতুবী এর কারীদের মধ্যে ইবন আব্বাস (রাঃ), ইবন উমর (রাঃ) আর আবু জাফর মুহাম্মাদ ইবন আলীর নামও যোগ করেন। শব্দটির মূল তিনি খোঁজেন ঘোড়ার মধ্যে। ঘোড়া তিনটি পায়ে দাঁড়িয়ে চতুর্থ খুরের ডগা ভাঁজ করে রাখলে তাকে বলে সাফিন, যেমন ৩৮:৩১ আয়াতে আস-সাফিনাতুল জিয়াদ। মুসহাফে যা পড়া হয় তা সাওয়াফ্ফা। বাকিগুলো বর্ণিত কিরাআত, তাফসীরগুলো যেভাবে এনেছে সেভাবেই এখানে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing, One Foreleg Bound",
          "bn": "দাঁড়িয়ে, এক পা বাঁধা"
        },
        "p": [
          {
            "en": "How was the camel to stand? Ibn Abbas, in reports at-Tabari and Ibn Kathir both carry, says: standing on three legs, its left foreleg tied. In Ibn Kathir's wording he adds what is said over it: in the name of Allah, Allah is greatest, O Allah, from You and to You. Mujahid's report in Ibn Kathir and al-Baghawi ties its left rijl, the word for a leg, where Ibn Abbas said yad, foreleg, and ad-Dahhak says simply that one leg is tied, so it stands on three.",
            "bn": "উট কীভাবে দাঁড়াবে? তাবারী আর ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন: তিনটি পায়ে দাঁড়ানো, বাঁ দিকের সামনের পা বাঁধা। ইবন কাসীরের শব্দে তিনি সেই সময়ের বাক্যটিও বলে দেন: বিসমিল্লাহ, আল্লাহু আকবার, আল্লাহুম্মা মিনকা ওয়া লাকা, অর্থাৎ হে আল্লাহ, তোমার কাছ থেকে, তোমারই জন্য। ইবন কাসীর আর বাগাভীতে মুজাহিদের বর্ণনায় বাঁধা হয় বাঁ দিকের রিজল, অর্থাৎ পা। ইবন আব্বাস (রাঃ) বলেছিলেন ইয়াদ, অর্থাৎ সামনের পা। দাহহাক শুধু বলেন, একটি পা বাঁধা থাকবে, ফলে পশুটি তিন পায়ে দাঁড়াবে।"
          },
          {
            "en": "Ibn Umar's practice is the best documented. Al-Bukhari records it, hadith 1713 in the Darussalam numbering: \"Narrated Ziyad bin Jubair: I saw Ibn `Umar passing by a man who had made his Badana sit to slaughter it. Ibn `Umar said, 'Slaughter it while it is standing with one leg tied up as is the tradition of Muhammad.'\" Ibn Kathir places it in both Sahihs. It is a report about how the rite was done, not an account of why the verse came down.",
            "bn": "এ বিষয়ে সবচেয়ে মজবুত বর্ণনা ইবন উমর (রাঃ)-এর আমল। বুখারী এটি এনেছেন, দারুস সালাম গণনায় হাদীস ১৭১৩: \"যিয়াদ ইবন জুবাইর বলেন, আমি দেখলাম, ইবন উমর (রাঃ) এক ব্যক্তির কাছে এলেন, যে তার বাদানাকে জবাই করার জন্য বসিয়ে দিয়েছিল। তিনি বললেন, একে দাঁড় করাও, একটি পা বাঁধা অবস্থায়। এটাই মুহাম্মাদ ﷺ-এর সুন্নাত।\" ইবন কাসীর বলেন, হাদীসটি দুই সহীহতেই আছে। এটি কুরবানি কীভাবে করা হতো তার বর্ণনা, আয়াত নাযিলের প্রেক্ষাপট নয়।"
          },
          {
            "en": "Al-Qurtubi records the range of practice. Ibn Shihab, asked about sawaff, said: tie it, then line it up, and Malik said the same. Most scholars, he says, hold this to be preferred, while Abu Hanifa and ath-Thawri allowed kneeling or standing, and Ata' stood alone in preferring kneeling. Malik made room for weakness: if a man is frail or fears the camel will bolt, he saw no harm in slaughtering it hobbled. Ibn Umar himself, al-Qurtubi notes, wielded the spear in his own hand while strong, and slaughtered kneeling once age weakened him.",
            "bn": "কুরতুবী আমলের বিভিন্ন রূপ লিপিবদ্ধ করেন। ইবন শিহাবকে সাওয়াফ্ফ সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, আগে বাঁধো, তারপর সারি করে দাঁড় করাও। মালেকও একই কথা বলেছেন। কুরতুবীর ভাষ্যে অধিকাংশ আলেম এ পদ্ধতিকেই উত্তম মনে করেন। আবু হানীফা আর সাওরী বসানো ও দাঁড়ানো দুটোই জায়েয বলেছেন, আর বসিয়ে জবাইকে উত্তম বলায় আতা ছিলেন একা। দুর্বলতার জন্যও মালেক জায়গা রেখেছেন। কেউ দুর্বল হলে বা উট ছুটে যাওয়ার ভয় থাকলে পা বেঁধে জবাই করায় তিনি দোষ দেখেননি। কুরতুবী জানান, ইবন উমর (রাঃ) শক্তির দিনে নিজ হাতে বর্শা চালাতেন, আর বার্ধক্যে দুর্বল হয়ে পড়লে বসিয়ে জবাই করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Flank Comes to Rest",
          "bn": "যখন পাঁজর মাটিতে থামে"
        },
        "p": [
          {
            "en": "Fa-idha wajabat junubuha: and when their sides fall. At-Tabari explains it as falling, the sides coming to the ground after the slaughter, and draws on the Arab saying wajabat ash-shams, the sun has set. Al-Baghawi says the root sense of wujub is falling. Mujahid says it fell to the ground. Others in at-Tabari, among them Ibn Ishaq and a report from Ibn Abbas, gloss it as once it is slaughtered, while Ibn Zayd says once it has died. Ibn Kathir holds that dying is what Ibn Abbas and Mujahid meant.",
            "bn": "ফাইযা ওয়াজাবাত জুনূবুহা: আর যখন তাদের পার্শ্ব পড়ে যায়। তাবারী এর ব্যাখ্যা দেন পড়ে যাওয়া দিয়ে: জবাইয়ের পর পাঁজর মাটিতে এসে ঠেকে। দলিল হিসেবে আনেন আরবদের কথা ওয়াজাবাতিশ শামস, সূর্য অস্ত গেছে। বাগাভী বলেন, উজূব শব্দের মূল অর্থই পড়ে যাওয়া। মুজাহিদের ভাষায়: মাটিতে পড়ে গেল। তাবারীতে অন্যরা, যেমন ইবন ইসহাক আর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা, এর অর্থ করেন জবাই হয়ে গেলে। ইবন যাইদ বলেন, যখন মারা যায়। ইবন কাসীরের মতে ইবন আব্বাস আর মুজাহিদও মৃত্যুই বুঝিয়েছেন।"
          },
          {
            "en": "His reason is a rule, which he backs with mercy: one may not eat from the animal until it has died and its movement has stilled. He cites Umar's saying, do not hurry the souls to leave, and supports it with a hadith in Sahih Muslim, number 1955, where Shaddad ibn Aws names two things he remembered from the Messenger ﷺ: \"Verily Allah has enjoined goodness to everything; so when you kill, kill in a good way and when you slaughter, slaughter in a good way. So every one of you should sharpen his knife, and let the slaughtered animal die comfortably.\" It is general, not tied to this verse.",
            "bn": "ইবন কাসীরের কারণটি একটি বিধান, আর তার পেছনে দয়ার দলিল। পশুটি মারা গিয়ে নড়াচড়া থেমে না যাওয়া পর্যন্ত তা থেকে খাওয়া যায় না। তিনি উমর (রাঃ)-এর উক্তি আনেন: প্রাণ বের হওয়ার জন্য তাড়াহুড়া কোরো না। আর এর সমর্থনে আনেন সহীহ মুসলিমের হাদীস, নম্বর ১৯৫৫। শাদ্দাদ ইবন আওস (রাঃ) রাসূলুল্লাহ ﷺ থেকে মনে রাখা দুটি কথা বর্ণনা করেন: \"আল্লাহ সব কিছুর উপর ইহসান লিখে দিয়েছেন। তাই যখন হত্যা করবে, উত্তমভাবে হত্যা করবে। আর যখন জবাই করবে, উত্তমভাবে জবাই করবে। তোমাদের প্রত্যেকে যেন তার ছুরি ধার দিয়ে নেয় আর জবাইয়ের পশুকে আরাম দেয়।\" হাদীসটি সাধারণ, এ আয়াতের সঙ্গে বিশেষভাবে যুক্ত নয়।"
          },
          {
            "en": "Al-Qurtubi reads the phrase as a gentle way of naming death, just as mentioning Allah's name over them gently names the slaughter. The fall on the side, he says, is the sign that the blood has drained and life has left, and the animal is not skinned until it has cooled, since that would be a form of torment. The verse that names the knife also makes the eater wait.",
            "bn": "কুরতুবীর মতে কথাটি মৃত্যুর কোমল ইঙ্গিত, ঠিক যেমন এগুলোর উপর আল্লাহর নাম নেওয়ার কথা দিয়ে জবাইয়ের ইঙ্গিত করা হয়েছে। তিনি বলেন, কাত হয়ে পড়া হলো রক্ত ঝরে যাওয়া আর প্রাণ বেরিয়ে যাওয়ার আলামত। ঠান্ডা না হওয়া পর্যন্ত চামড়া ছাড়ানো হবে না, কারণ তা কষ্ট দেওয়ার শামিল। যে আয়াত ছুরির কথা বলে, সেই আয়াতই খাওয়ার আগে অপেক্ষা করতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eat: Leave Given or Duty",
          "bn": "খাওয়া: অনুমতি, নাকি দায়িত্ব"
        },
        "p": [
          {
            "en": "Fa-kulu minha: then eat from them. At-Tabari says the form is a command but the meaning is permission, not obligation, and Ibrahim an-Nakha'i gives the background: the idolaters did not eat from their own sacrifices, so the Muslims were given leave, and whoever wished ate. Al-Baghawi likewise calls it a command of permission. Al-Qurtubi calls it a recommendation, and reports ash-Shafi'i as holding that in a voluntary offering eating is recommended and feeding the poor obligatory. Ibn Kathir records Malik for recommendation, and others, with a view held among some Shafi'is, for obligation.",
            "bn": "ফাকুলূ মিনহা: তারপর তা থেকে খাও। তাবারী বলেন, বাক্যের রূপ আদেশের, কিন্তু অর্থ অনুমতি, বাধ্যতামূলক নির্দেশ নয়। ইবরাহীম নাখঈর বর্ণনায় পেছনের প্রেক্ষাপটও আছে। মুশরিকরা নিজেদের কুরবানির গোশত খেত না, তাই মুসলিমদের অনুমতি দেওয়া হলো। যার ইচ্ছা, সে খেয়েছে। বাগাভীও একে অনুমতিসূচক আদেশ বলেন। কুরতুবীর মতে এটি মুস্তাহাব। তিনি শাফেয়ীর মত জানান: নফল কুরবানিতে নিজে খাওয়া মুস্তাহাব, আর গরিবদের খাওয়ানো ওয়াজিব। ইবন কাসীর জানান, মালেকের মতে খাওয়া মুস্তাহাব, আর অন্য কারও মতে ওয়াজিব, শাফেয়ী মাযহাবের কিছু আলেমেরও এমন একটি মত আছে।"
          },
          {
            "en": "Ibn Kathir reports that some scholars took this verse as the basis for dividing a sacrifice in thirds: a third for the owner to eat, a third given as gifts to his companions, and a third in charity to the poor. A second view rests on the earlier 22:28, eat from them and feed the miserable and poor, and divides it in halves. Both are reported positions, and this article prefers neither.",
            "bn": "ইবন কাসীর জানান, কিছু আলেম এ আয়াতকে কুরবানির গোশত তিন ভাগ করার দলিল হিসেবে নিয়েছেন। এক ভাগ মালিক নিজে খাবেন, এক ভাগ সঙ্গী-সাথীদের উপহার দেবেন, আর এক ভাগ গরিবদের সদকা করবেন। দ্বিতীয় মতটি দাঁড়িয়ে আছে আগের ২২:২৮ আয়াতের উপর: তা থেকে খাও আর দুর্দশাগ্রস্ত অভাবীকে খাওয়াও। এ মতে ভাগ দুটি, অর্ধেক অর্ধেক। দুটিই বর্ণিত মত, এ লেখা কোনোটিকে অগ্রাধিকার দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Asks, or Waits",
          "bn": "যে চায়, আর যে চায় না"
        },
        "p": [
          {
            "en": "Wa-at'imu l-qani'a wa-l-mu'tarr: and feed the qani' and the mu'tarr. The definitions are many. Al-Qurtubi, citing al-Khalil, notes that the root pulls two ways: qana'a means to ask, and qani'a means to be content and refrain from asking. In one report Ibn Abbas makes the qani' the one content at home and the mu'tarr the one who hovers near, hoping for meat, without asking; Ibn Kathir gives the same from Mujahid and al-Qurazi. In another, the qani' refrains and the mu'tarr asks, the view of Qatada and an-Nakha'i, and the one the Muyassar and as-Sa'di give.",
            "bn": "ওয়া আতইমুল কানিআ ওয়াল মু'তার্র: আর কানি' ও মু'তার্রকে খাওয়াও। এ দুটি শব্দের সংজ্ঞা অনেক। কুরতুবী খলীলের সূত্রে দেখান, ধাতুটি দুই দিকে যায়। কানাআ মানে চাওয়া, আর কানিআ মানে অল্পে তুষ্ট থাকা, হাত না পাতা। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় কানি' হলো যে ঘরে বসে যা পায় তাতেই তুষ্ট। আর মু'তার্র হলো যে গোশতের আশায় কাছে ঘোরাফেরা করে, কিন্তু মুখ ফুটে চায় না। ইবন কাসীর মুজাহিদ আর কুরাযীর নামেও একই কথা আনেন। আরেক বর্ণনায় কানি' হাত পাতে না, মু'তার্র চায়। এটি কাতাদা আর নাখঈর মত, মুয়াসসার আর সা'দীও এ অর্থই দেন।"
          },
          {
            "en": "Al-Hasan reverses the pair: the qani' comes and asks, while the mu'tarr presents himself humbly and does not ask. Ibn Kathir names Ikrima and Malik among others with him, and Sa'id ibn Jubayr also took the qani' as the asker. At-Tabari prefers this view and argues from the wording: had the qani' meant someone who makes do with what he has, the verse would have said the qani' and the asker. Pairing it with the mu'tarr shows the qani' is the asker. The scholars differ; the verse feeds both.",
            "bn": "হাসান জোড়াটিকে উল্টে দেন। তাঁর মতে কানি' এসে চায়, আর মু'তার্র বিনয়ের সঙ্গে সামনে আসে কিন্তু চায় না। ইবন কাসীর তাঁর সঙ্গে আরও কয়েকজনের মধ্যে ইকরিমা আর মালেকের নাম নেন। সাঈদ ইবন জুবাইরও কানি' বলতে প্রার্থীকে বুঝেছেন। তাবারী এই মতকেই অগ্রাধিকার দেন, আর যুক্তি আনেন শব্দ থেকে। কানি' মানে যদি হতো নিজের যা আছে তাতেই চলে যায় এমন কেউ, তবে আয়াতে বলা হতো কানি' আর প্রার্থী। মু'তার্রের সঙ্গে জোড়া বাঁধাই দেখায় যে কানি' হলো সে, যে চায়। আলেমদের মত ভিন্ন, তবে আয়াত দুজনকেই খাওয়াতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Yield, Then Thanks",
          "bn": "বশ করে দেওয়া, তাই শোকর"
        },
        "p": [
          {
            "en": "Kadhalika sakhkharnaha lakum: thus have We made them subject to you. Al-Baghawi takes thus to point back to the standing slaughter just described, a favour that lets you slaughter them. Ibn Kathir explains it as made submissive, so that you may ride, milk or slaughter as you wish. As-Sa'di says that had Allah not subjected them, you would have had no strength over them; He made them docile as a mercy, so praise Him. An animal far stronger than the man stands still for his blade. The next verse, 22:37, will say what of all this reaches Allah.",
            "bn": "কাযালিকা সাখখারনাহা লাকুম: এভাবে আমি এগুলোকে তোমাদের বশ করে দিয়েছি। বাগাভীর মতে \"এভাবে\" কথাটি ফিরে যায় একটু আগে বলা দাঁড় করিয়ে জবাইয়ের দিকে। এটি এমন এক অনুগ্রহ, যার ফলে তোমরা এগুলো জবাই করতে পারো। ইবন কাসীর ব্যাখ্যা দেন: অনুগত করে দেওয়া হয়েছে, চাইলে চড়ো, চাইলে দুধ দোয়াও, চাইলে জবাই করো। সা'দী বলেন, আল্লাহ বশ না করলে এদের উপর তোমাদের কোনো ক্ষমতাই থাকত না। দয়া করেই তিনি এদের নরম করেছেন, তাই তাঁর প্রশংসা করো। মানুষের চেয়ে বহু গুণ শক্তিশালী একটি প্রাণী তার ছুরির সামনে স্থির দাঁড়িয়ে থাকে। এর মধ্যে কী আল্লাহর কাছে পৌঁছায়, পরের আয়াত ২২:৩৭ সে কথা বলবে।"
          }
        ]
      }
    ]
  },
  "22:37": {
    "sections": [
      {
        "h": {
          "en": "What Never Reaches Him",
          "bn": "যা তাঁর কাছে পৌঁছায় না"
        },
        "p": [
          {
            "en": "Lan yanala Allaha luhumuha wa la dima'uha: their meat will not reach Allah, nor their blood. The verse comes straight after 22:36, which lined the camels up, named Allah over them and told the owner to eat and to feed. Now it says what, of all that, arrives. Al-Qurtubi notes that reaching, nayl, cannot literally attach to the Creator; the word is used figuratively for acceptance. He lists the glosses: Ibn Abbas, it will not ascend to Him; Ibn Isa, He will not accept their meat or their blood.",
            "bn": "লান ইয়ানালাল্লাহা লুহূমুহা ওয়া লা দিমাউহা: ওগুলোর গোশত আল্লাহর কাছে পৌঁছায় না, রক্তও না। ঠিক আগের আয়াত ২২:৩৬ উটগুলোকে সারিতে দাঁড় করিয়েছে, ওগুলোর উপর আল্লাহর নাম নিতে বলেছে, মালিককে খেতে ও খাওয়াতে বলেছে। এবার জানানো হচ্ছে, এত কিছুর মধ্যে আসলে কী পৌঁছায়। কুরতুবী বলেন, 'পৌঁছানো' বা নায়ল শব্দটি আক্ষরিক অর্থে স্রষ্টার সঙ্গে খাটে না। এখানে এটি রূপক, বোঝায় কবুল হওয়া। তিনি কয়েকটি ব্যাখ্যা তুলে ধরেন। ইবন আব্বাস (রাঃ) বলেন, তাঁর কাছে উঠে যায় না। ইবন ঈসা বলেন, তিনি ওগুলোর গোশত ও রক্ত কবুল করেন না।"
          },
          {
            "en": "Al-Baghawi gives Muqatil's version, it will not be raised to Allah, and adds what is raised in its place: righteous deeds, taqwa, and the sincerity that seeks His face. Ibn Kathir and as-Sa'di give the reason the meat cannot reach Him. He is al-Ghani, free of need for anything besides Himself, as Ibn Kathir puts it; the Rich and the Praiseworthy, in as-Sa'di's words. Al-Qurtubi and al-Baghawi also record a reading: Ya'qub reads both verbs with ta, with an eye to the plural luhum, while the majority read both with ya.",
            "bn": "বাগাভী মুকাতিলের কথা আনেন: আল্লাহর কাছে তুলে নেওয়া হয় না। সঙ্গে বলেন, তার বদলে কী তুলে নেওয়া হয়: নেক আমল, তাকওয়া, আর সেই ইখলাস যা কেবল তাঁর সন্তুষ্টি চায়। গোশত কেন তাঁর কাছে পৌঁছাতে পারে না, ইবন কাসীর ও সা'দী তার কারণও বলেন। ইবন কাসীরের ভাষায়, তিনি গনী, নিজেকে ছাড়া আর কিছুরই মুখাপেক্ষী নন। সা'দীর ভাষায়, তিনি অভাবমুক্ত, প্রশংসিত। কুরতুবী ও বাগাভী একটি কিরাআতের কথাও জানান। ইয়াকুব দুটি ক্রিয়াই 'তা' দিয়ে পড়েন, বহুবচন গোশতের সঙ্গে মিলিয়ে। আর অধিকাংশ কারী দুটিই পড়েন 'ইয়া' দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blood Splashed on the House",
          "bn": "ঘরের দেয়ালে ছিটানো রক্ত"
        },
        "p": [
          {
            "en": "Why say it at all? The commentators recall a pre-Islamic custom. Ibn Kathir, through Ibn Abi Hatim, relays from Ibn Jurayj that the people of the Jahiliyya used to splash the House with the meat and blood of camels. The Companions of the Messenger of Allah ﷺ said, we have more right to splash it, and Allah sent down this verse. Al-Qurtubi gives the story from Ibn Abbas, without a chain: they reddened the House with the blood of the budn, the Muslims wanted to do the same, and the verse came down.",
            "bn": "কথাটা বলার দরকার হলো কেন? তাফসীরকারেরা জাহিলী যুগের এক প্রথার কথা মনে করিয়ে দেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন জুরাইজের বর্ণনা আনেন: জাহিলিয়্যাতের লোকেরা উটের গোশত আর রক্ত কাবাঘরে ছিটিয়ে দিত। রাসূলুল্লাহ ﷺ-এর সাহাবীরা বললেন, এভাবে ছিটানোর অধিকার তো আমাদেরই বেশি। তখন আল্লাহ এ আয়াত নাযিল করেন। কুরতুবী একই ঘটনা ইবন আব্বাস (রাঃ)-এর নামে আনেন, কোনো সনদ ছাড়া। তাঁর বর্ণনায় জাহিলী লোকেরা কুরবানীর উটের রক্তে ঘর রাঙিয়ে দিত। মুসলমানরাও তা করতে চাইলেন, আর তখন আয়াতটি নাযিল হলো।"
          },
          {
            "en": "Al-Baghawi tells it without naming anyone: when they slaughtered the budn they smeared the Ka'ba with their blood, as a way of drawing near to Allah. Ibn Kathir adds, in his own words, that when they slaughtered for their gods they laid some of the meat on the idols and sprinkled the blood over them. None of these reports carries a grading in the texts fetched, so read them as the background the commentators record, not as a settled occasion. The verse stands without them: whatever people thought blood could carry to God, it carries nothing.",
            "bn": "বাগাভী কারও নাম না নিয়েই ঘটনাটি বলেন: কুরবানীর উট যবেহ করে তারা আল্লাহর নৈকট্য পাওয়ার আশায় কাবার গায়ে রক্ত মেখে দিত। ইবন কাসীর নিজের কথায় যোগ করেন, তারা দেবতাদের নামে যবেহ করলে মূর্তিগুলোর উপর গোশতের কিছু অংশ রেখে দিত, আর রক্ত ছিটিয়ে দিত। আমাদের সংগ্রহ করা পাঠে এর কোনো বর্ণনার সঙ্গেই মান নির্ণয় নেই। তাই এগুলোকে তাফসীরকারদের লিখে রাখা প্রেক্ষাপট হিসেবে পড়ুন, প্রমাণিত শানে নুযূল হিসেবে নয়। আয়াতের কথা এসব ছাড়াও দাঁড়িয়ে থাকে। মানুষ ভাবত রক্ত আল্লাহর কাছে কিছু বয়ে নিয়ে যায়। আসলে তা কিছুই নিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa Is What Arrives",
          "bn": "পৌঁছায় শুধু তাকওয়া"
        },
        "p": [
          {
            "en": "Wa lakin yanaluhu t-taqwa minkum: but taqwa from you reaches Him. At-Tabari paraphrases the clause at length. What reaches Him is your guarding yourselves against Him in these animals: that you sought His face with them, did in them what He urged and commanded you to do, and honoured His sanctities through them. He says the people of interpretation held the same, and reports Ibrahim an-Nakha'i in a single phrase: what was intended for the face of Allah. Al-Muyassar keeps it brief: what reaches Him is sincerity, the aim being His face alone.",
            "bn": "ওয়া লাকিন ইয়ানালুহুত তাকওয়া মিনকুম: বরং তাঁর কাছে পৌঁছায় তোমাদের তাকওয়া। তাবারী অংশটি খুলে বলেন বিস্তারিতভাবে। তাঁর কাছে পৌঁছায় এই পশুগুলোর ব্যাপারে তোমাদের আল্লাহকে ভয় করে চলা। অর্থাৎ এগুলো দিয়ে তোমরা তাঁর সন্তুষ্টি চেয়েছ, এগুলোর ব্যাপারে তিনি যা করতে উৎসাহ দিয়েছেন ও আদেশ করেছেন তা পালন করেছ, আর এগুলোর মাধ্যমে তাঁর মর্যাদার জিনিসগুলোকে সম্মান দিয়েছ। তাবারী বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। ইবরাহীম নাখাঈর কথা তিনি আনেন এক বাক্যে: যা আল্লাহর সন্তুষ্টির জন্য করা হয়েছে। মুয়াসসার সংক্ষেপে বলে, তাঁর কাছে পৌঁছায় ইখলাস, উদ্দেশ্য হতে হবে কেবল তাঁর সন্তুষ্টি।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, ties the verse back into its passage. If you feared Allah in these budn, acted in them for Allah, and sought what He commanded out of honour for His rites and His sanctities, then, he says, Allah has said that honouring His rites is from the taqwa of hearts, which is 22:32, and that honouring His sanctities is better for him with his Lord, which is 22:30. Make it good, and that is what Allah accepts. As for the meat and the blood, he asks, from where would they reach Allah?",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ আয়াতটিকে তার আশপাশের আয়াতগুলোর সঙ্গে জুড়ে দেন। তিনি বলেন, এই উটগুলোর ব্যাপারে যদি তুমি আল্লাহকে ভয় করো, এগুলো নিয়ে যা করো আল্লাহর জন্য করো, আর আল্লাহর নিদর্শন ও মর্যাদার জিনিসগুলোর সম্মানে তিনি যা বলেছেন তা-ই চাও, তবে মনে রেখো, আল্লাহ বলেছেন তাঁর নিদর্শনকে সম্মান করা অন্তরের তাকওয়া থেকে আসে (২২:৩২)। আরও বলেছেন, তাঁর মর্যাদার জিনিসকে সম্মান করা রবের কাছে মানুষের জন্য উত্তম (২২:৩০)। আমলটাকে খাঁটি করো, আল্লাহ সেটাই কবুল করেন। আর গোশত ও রক্ত? ইবন যায়দ প্রশ্ন রাখেন, ওগুলো আল্লাহর কাছে পৌঁছাবে কোন পথে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Husk Without Its Kernel",
          "bn": "শাঁস ছাড়া খোসা"
        },
        "p": [
          {
            "en": "As-Sa'di draws out the lesson the verse invites. The point of the sacrifice is not the slaughter alone; what reaches Allah is sincerity in it, the hope of His reward and a sound intention. So the verse urges ikhlas in the offering, the aim being His face alone: not pride, not showing off, not seeking a name, and not mere habit. Then he widens it to every act of worship. Without sincerity and taqwa, he says, worship is like a husk with no kernel inside it, a body with no soul.",
            "bn": "আয়াতটি যে শিক্ষার দিকে ডাকে, সা'দী তা স্পষ্ট করে দেন। কুরবানীর উদ্দেশ্য শুধু যবেহ করা নয়। আল্লাহর কাছে পৌঁছায় এর ভেতরের ইখলাস, তাঁর কাছে সওয়াবের আশা আর সৎ নিয়ত। তাই আয়াতটি কুরবানীতে ইখলাসের তাগিদ দেয়। উদ্দেশ্য হবে কেবল আল্লাহর সন্তুষ্টি, অহংকার নয়, লোক দেখানো নয়, নাম কামানো নয়, নিছক অভ্যাসও নয়। তারপর তিনি কথাটা সব ইবাদতে ছড়িয়ে দেন। তাঁর ভাষায়, ইখলাস আর তাকওয়া না থাকলে ইবাদত হয়ে যায় শাঁসহীন খোসার মতো, প্রাণহীন দেহের মতো।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the same comparison and adds a check. The object of prayer is not the movement of the limbs alone, nor is the object of fasting merely going without food and drink; the purpose is to obey Allah's commands with all sincerity, and without it worship is a body without a soul. Yet, it says, the forms remain very important, because Allah Himself prescribed them. The verse does not tell anyone to drop the rite and keep the feeling. It tells them which part of the rite is weighed.",
            "bn": "মাআরিফুল কুরআনও একই তুলনা টানে, সঙ্গে একটা সতর্কতাও যোগ করে। নামাযের উদ্দেশ্য শুধু হাত-পা নাড়ানো নয়, রোযার উদ্দেশ্যও শুধু পানাহার থেকে বিরত থাকা নয়। আসল উদ্দেশ্য পূর্ণ ইখলাসের সঙ্গে আল্লাহর হুকুম মানা। ইখলাস না থাকলে ইবাদত প্রাণহীন দেহ। তবু মাআরিফ বলে, ইবাদতের এই বাহ্যিক রূপগুলোও খুব গুরুত্বপূর্ণ, কারণ আল্লাহ নিজেই এগুলো নির্ধারণ করে দিয়েছেন। আয়াতটি কাউকে বলে না, আমল ছেড়ে দিয়ে শুধু মনের অনুভূতিটুকু রাখো। বলে দেয়, আমলের কোন অংশটা মাপা হয়।"
          },
          {
            "en": "Ibn Kathir's notes on the verse include a Companion's memory of how quickly the husk can grow. Jami' at-Tirmidhi (1505) records that Ata' ibn Yasar asked Abu Ayyub al-Ansari how sacrifices were made in the time of the Messenger of Allah ﷺ. He said: 'A man would sacrifice a sheep for himself and the people of his household. They would eat from it and feed others, until the people began to boast about it, and it became as you see.' At-Tirmidhi grades it hasan sahih.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর এক সাহাবীর স্মৃতি এনেছেন, যা দেখায় খোসাটা কত দ্রুত মোটা হয়ে ওঠে। জামি' তিরমিযী (১৫০৫) বর্ণনা করে, আতা ইবন ইয়াসার আবু আইয়ুব আনসারী (রাঃ)-কে জিজ্ঞেস করেছিলেন, রাসূলুল্লাহ ﷺ-এর যুগে কুরবানী কেমন হতো। তিনি বললেন: 'একজন লোক নিজের ও তার পরিবারের পক্ষ থেকে একটি বকরি কুরবানী করত। তারা তা থেকে খেত, অন্যদেরও খাওয়াত। এরপর মানুষ এ নিয়ে বড়াই করতে লাগল, আর অবস্থা দাঁড়াল যা তুমি এখন দেখছ।' তিরমিযী একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts, Not Faces or Wealth",
          "bn": "চেহারা বা সম্পদ নয়, অন্তর"
        },
        "p": [
          {
            "en": "Ibn Kathir explains 'reaches Him' as: He accepts it and rewards it, and he sets beside it a narration 'in the Sahih'. Sahih Muslim (2564) records it from Abu Hurayra, that the Messenger of Allah ﷺ said: 'Indeed Allah does not look at your forms and your wealth, but He looks at your hearts and your deeds.' The hadith is general; no report attaches it to this verse, and Ibn Kathir brings it to show what the verse means. Notice that it ends on deeds: the heart is looked at, and the deeds as well.",
            "bn": "ইবন কাসীর 'তাঁর কাছে পৌঁছায়' কথাটির ব্যাখ্যা দেন এভাবে: তিনি তা কবুল করেন এবং তার প্রতিদান দেন। এর পাশে তিনি 'সহীহ'-তে আসা একটি বর্ণনা রাখেন। সহীহ মুসলিম (২৫৬৪) আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করে। রাসূলুল্লাহ ﷺ বলেছেন: 'নিশ্চয়ই আল্লাহ তোমাদের চেহারা ও তোমাদের সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর ও তোমাদের আমলের দিকে।' হাদীসটি সাধারণ। কোনো বর্ণনা একে এ আয়াতের সঙ্গে যুক্ত করেনি। ইবন কাসীর এটি এনেছেন আয়াতের অর্থ বোঝাতে। খেয়াল করুন, হাদীসে অন্তরের পাশাপাশি আমলের কথাও আছে। অন্তর দেখা হয়, আমলও দেখা হয়।"
          },
          {
            "en": "Al-Qurtubi reaches under the same clause for another general hadith, the one on deeds being by their intentions, which Sahih al-Bukhari places first. Ibn Kathir then relays a narration from A'isha about the blood of the sacrifice, which at-Tirmidhi himself grades hasan gharib; it is noted here and nothing is built on it. Ibn Kathir says careful scholars read it only as being about acceptance from one who is sincere. He also reports that ash-Sha'bi, asked about the hides of sacrificed animals, recited this verse and said: sell if you wish, keep if you wish, give in charity if you wish.",
            "bn": "একই অংশের আলোচনায় কুরতুবী আরেকটি সাধারণ হাদীসের কথা আনেন, যে হাদীসে বলা হয়েছে আমল নিয়তের উপর নির্ভরশীল। সহীহ বুখারী এ হাদীস দিয়েই শুরু হয়েছে। এরপর ইবন কাসীর কুরবানীর রক্ত নিয়ে আয়িশা (রাঃ) থেকে একটি বর্ণনা উল্লেখ করেন, যাকে তিরমিযী নিজেই হাসান গরীব বলেছেন। এখানে শুধু তার উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হচ্ছে না। ইবন কাসীর বলেন, বিচক্ষণ আলেমরা একে কেবল ইখলাসওয়ালা ব্যক্তির আমল কবুল হওয়ার অর্থেই বোঝেন। তিনি আরও জানান, শা'বীকে কুরবানীর পশুর চামড়া সম্পর্কে জিজ্ঞেস করা হলে তিনি এ আয়াত পড়ে বলেছিলেন: চাইলে বিক্রি করো, চাইলে রেখে দাও, চাইলে সদকা করো।"
          }
        ]
      },
      {
        "h": {
          "en": "From Thanks to Takbir",
          "bn": "শোকর থেকে তাকবীরে"
        },
        "p": [
          {
            "en": "Kadhalika sakhkharaha lakum: thus He subjected them to you. The previous verse closed the same subjection on la'allakum tashkurun, that you may give thanks; this one closes it on li-tukabbiru Allaha 'ala ma hadakum, that you may magnify Allah for what He guided you to. In 22:36 the Arabic says We subjected; here it says He subjected. Al-Qurtubi finds a favour in the subjection. The animals are larger in body and stronger in limb than we are, yet are made to yield, so that the servant learns that matters go not by appearances but by what the Mighty, the Able wills.",
            "bn": "কাযালিকা সাখখারাহা লাকুম: এভাবে তিনি ওগুলোকে তোমাদের বশ করে দিয়েছেন। আগের আয়াতে একই বশ করে দেওয়ার কথা শেষ হয়েছিল লাআল্লাকুম তাশকুরূন দিয়ে, যাতে তোমরা শোকর করো। এ আয়াতে তা শেষ হচ্ছে লিতুকাব্বিরুল্লাহা আলা মা হাদাকুম দিয়ে, যাতে তিনি তোমাদের যে পথ দেখিয়েছেন তার জন্য তোমরা আল্লাহর বড়ত্ব ঘোষণা করো। ২২:৩৬ আয়াতের আরবিতে আছে 'আমি বশ করেছি', এখানে আছে 'তিনি বশ করেছেন'। কুরতুবী এই বশ করে দেওয়ার মধ্যে অনুগ্রহ দেখেন। পশুগুলো দেহে আমাদের চেয়ে বড়, অঙ্গে আমাদের চেয়ে শক্তিশালী, তবু তাদের অনুগত করে দেওয়া হয়েছে। এতে বান্দা শেখে, সবকিছু বাইরের চেহারা অনুযায়ী চলে না, চলে মহাপরাক্রমশালী, সর্বশক্তিমানের ইচ্ছায়।"
          },
          {
            "en": "On the guidance itself the commentators differ in reach. At-Tabari reads it as His granting you success in His religion and in the rites of your Hajj. Ibn Zayd, in at-Tabari, ties it to a single moment: upon slaughtering them in those days. Al-Baghawi has: He directed you to the landmarks of His religion and the rites of His Hajj. Ibn Kathir makes it wider: He guided you to His religion, His law and what He loves and is pleased with, and forbade you what He dislikes. As-Sa'di calls the takbir a return for His guidance, since He deserves the fullest praise.",
            "bn": "হেদায়েত বলতে কতটুকু বোঝায়, তা নিয়ে তাফসীরকারদের ব্যাখ্যার পরিধি ভিন্ন। তাবারী বলেন, তিনি তোমাদেরকে তাঁর দ্বীন আর তোমাদের হজ্জের আমলগুলোর তাওফীক দিয়েছেন। তাবারীর বর্ণনায় ইবন যায়দ একে এক নির্দিষ্ট মুহূর্তে বেঁধে দেন: সেই দিনগুলোতে এগুলো যবেহ করার সময়। বাগাভী বলেন, তিনি তোমাদেরকে তাঁর দ্বীনের নিদর্শন আর তাঁর হজ্জের বিধানের পথ দেখিয়েছেন। ইবন কাসীর একে আরও প্রশস্ত করেন: তিনি তোমাদেরকে তাঁর দ্বীন, তাঁর শরীয়ত আর যা তিনি ভালোবাসেন ও পছন্দ করেন সেদিকে পথ দেখিয়েছেন, আর যা তিনি অপছন্দ করেন তা থেকে নিষেধ করেছেন। সা'দী তাকবীরকে বলেন হেদায়েতের প্রতিদান, কারণ তিনিই পূর্ণতম প্রশংসার যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Bismillah, Then Allahu Akbar",
          "bn": "বিসমিল্লাহ, তারপর আল্লাহু আকবার"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices that the previous verse ordered the mention of His name over the animals, while this verse names takbir. Ibn Umar, he says, used to join the two when he slaughtered his offering, saying bismillah wa-llahu akbar, and al-Qurtubi counts this as part of his understanding. Al-Baghawi gives a fuller form: that the slaughterer says, Allah is greatest for what He guided us to, and praise is Allah's for what He tried us with and granted us. He gives no chain for it and does not present it as the Prophet's words.",
            "bn": "কুরতুবী লক্ষ করেন, আগের আয়াতে পশুগুলোর উপর আল্লাহর নাম নেওয়ার আদেশ ছিল, আর এ আয়াতে বলা হয়েছে তাকবীরের কথা। তিনি জানান, ইবন উমার (রাঃ) নিজের হাদী যবেহ করার সময় দুই বাক্য একসঙ্গে বলতেন: বিসমিল্লাহি ওয়াল্লাহু আকবার। কুরতুবী একে তাঁর গভীর বোঝাপড়ার নিদর্শন বলেন। বাগাভী আরও পূর্ণ একটি রূপ দেন: যবেহকারী বলবে, আল্লাহ মহান, কারণ তিনি আমাদের পথ দেখিয়েছেন। সব প্রশংসা আল্লাহর, যিনি আমাদের পরীক্ষা করেছেন এবং দান করেছেন। বাগাভী এর কোনো সনদ দেননি, আর একে নবী ﷺ-এর কথা হিসেবেও উপস্থাপন করেননি।"
          },
          {
            "en": "Al-Qurtubi also cites, from the Sahih, the report of Anas. Sahih al-Bukhari (5565) records it: 'The Prophet ﷺ sacrificed two horned rams, white mixed with black. He slaughtered them with his own hand, mentioned the name of Allah, said the takbir and placed his foot on their sides.' It describes his practice at a sacrifice, and no report makes it the occasion of this verse. It does show the name and the takbir together, at the very moment the verse is speaking of, from him who was told to bring the good tidings.",
            "bn": "কুরতুবী 'সহীহ' থেকে আনাস (রাঃ)-এর বর্ণনাও উল্লেখ করেন। সহীহ বুখারী (৫৫৬৫) তা এভাবে বর্ণনা করে: 'নবী ﷺ শিংওয়ালা, সাদাকালো মেশানো রঙের দুটি দুম্বা কুরবানী করেছিলেন। তিনি নিজ হাতে সেগুলো যবেহ করেন, আল্লাহর নাম নেন, তাকবীর বলেন এবং সেগুলোর পাঁজরের উপর পা রাখেন।' এ বর্ণনা কুরবানীর সময় তাঁর আমলের কথা বলে। কোনো বর্ণনা একে এ আয়াত নাযিলের উপলক্ষ বানায়নি। তবে আয়াত যে মুহূর্তের কথা বলছে, ঠিক সেই মুহূর্তে নাম আর তাকবীর একসঙ্গে কেমন শোনায়, তা দেখা যায় তাঁরই আমলে, যাঁকে সুসংবাদ দিতে বলা হয়েছে।"
          },
          {
            "en": "Both commentators then open questions of law. Al-Qurtubi records that Abu Thawr held the naming to have a set form, like the takbir of prayer, while scholars at large, he says, consider that recommended; another phrase holding one of Allah's names, said with the intention of naming, is valid. Ibn Kathir reports Abu Hanifa, Malik and ath-Thawri holding the udhiya obligatory on one with the means, and ash-Shafi'i and Ahmad holding it recommended, not obligatory. This article reports those positions and settles none of them; the rulings belong with a scholar who can be asked.",
            "bn": "এরপর দুই তাফসীরকারই ফিকহের প্রশ্নে যান। কুরতুবী জানান, আবু সাওর মনে করতেন নাম নেওয়ার একটি নির্দিষ্ট রূপ আছে, যেমন নামাযের তাকবীরের নির্দিষ্ট রূপ আছে। তবে তাঁর ভাষায়, আলেমদের ব্যাপক অংশ একে মুস্তাহাব মনে করেন। আল্লাহর কোনো নাম আছে এমন অন্য কোনো বাক্য নাম নেওয়ার নিয়তে বললেও তা যথেষ্ট। ইবন কাসীর জানান, আবু হানীফা, মালিক ও সাওরীর মতে সামর্থ্যবানের উপর কুরবানী ওয়াজিব। আর শাফিঈ ও আহমাদের মতে তা ওয়াজিব নয়, মুস্তাহাব। এ লেখা এই মতগুলো শুধু তুলে ধরে, কোনোটির পক্ষে রায় দেয় না। বিধানের প্রশ্ন এমন আলেমের কাছে নিয়ে যান, যাঁকে জিজ্ঞেস করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Tidings for the Muhsinin",
          "bn": "মুহসিনদের জন্য খোশখবর"
        },
        "p": [
          {
            "en": "Wa bashshiri l-muhsinin: and give good tidings to those who do good. The passage has already said wa bashshiri l-mukhbitin in 22:34, give good tidings to the humble, and 22:35 described them; now it closes on the muhsinin. At-Tabari: give good tidings, Muhammad, to those who obeyed Allah and did their obedience well in this world, of Paradise in the next. Al-Baghawi reports Ibn Abbas: they are the people of tawhid. Ibn Kathir: those whose deeds are good, who keep within Allah's limits, follow what He laid down and believe the Messenger in what he conveyed.",
            "bn": "ওয়া বাশশিরিল মুহসিনীন: আর সৎকর্মশীলদের সুসংবাদ দাও। এই আয়াতগুচ্ছ আগেই ২২:৩৪ আয়াতে বলেছে ওয়া বাশশিরিল মুখবিতীন, বিনয়ীদের সুসংবাদ দাও, আর ২২:৩৫ তাদের পরিচয় দিয়েছে। এবার শেষ হচ্ছে মুহসিনদের কথা দিয়ে। তাবারী বলেন, হে মুহাম্মাদ, যারা আল্লাহর আনুগত্য করেছে এবং দুনিয়াতে সেই আনুগত্য সুন্দরভাবে পালন করেছে, তাদের আখিরাতে জান্নাতের সুসংবাদ দাও। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এরা তাওহীদের অনুসারী। ইবন কাসীরের ব্যাখ্যায় এরা সেই লোক, যাদের আমল সুন্দর, যারা আল্লাহর সীমার ভেতরে থাকে, তাঁর দেওয়া বিধান মেনে চলে, আর রাসূল যা পৌঁছে দিয়েছেন তাতে তাঁকে সত্য বলে মানে।"
          },
          {
            "en": "As-Sa'di gives ihsan two directions. Toward Allah, it is to worship Him as though one sees Him, and failing that, to worship Him in the awareness that He sees. Toward His servants, it is every kind of good: benefit through wealth, knowledge or standing, sincere advice, enjoining right and forbidding wrong, a good word. Al-Muyassar likewise names both: excellence in worshipping Allah alone, and doing every good to His creation. As-Sa'di closes with 55:60, is the reward of ihsan anything but ihsan, and 10:26, for those who did good, the best and more.",
            "bn": "সা'দী ইহসানের দুটি দিক দেখান। আল্লাহর দিকে ইহসান হলো তাঁর ইবাদত এমনভাবে করা যেন তাঁকে দেখছেন। সে স্তরে না পৌঁছালে অন্তত এই বিশ্বাস নিয়ে ইবাদত করা যে তিনি আপনাকে দেখছেন। আর বান্দাদের দিকে ইহসান হলো সব রকম কল্যাণ: সম্পদ, জ্ঞান বা প্রভাব দিয়ে উপকার করা, আন্তরিক পরামর্শ দেওয়া, ভালো কাজের আদেশ ও মন্দ কাজে নিষেধ করা, একটি সুন্দর কথা বলা। মুয়াসসারও দুটো দিকই বলে: একমাত্র আল্লাহর ইবাদতে উৎকর্ষ, আর তাঁর সৃষ্টির প্রতি সব রকম কল্যাণ। সা'দী শেষ করেন ৫৫:৬০ দিয়ে, ইহসানের প্রতিদান ইহসান ছাড়া আর কী, আর ১০:২৬ দিয়ে, যারা সৎকাজ করেছে তাদের জন্য আছে উত্তম প্রতিদান, আর তারও বেশি।"
          },
          {
            "en": "Al-Qurtubi mentions a report, introduced with 'it is narrated' and given no chain, that the phrase came down about the four caliphs, and then says the outward wording is general, covering every doer of good. This article reads it that way. The next verse, 22:38, turns from the sacrifice to a promise, that Allah defends those who believe. Here the last word goes to whoever gave with taqwa and then, over what was given, said Allahu akbar for the guidance that brought him there.",
            "bn": "কুরতুবী একটি বর্ণনার কথা বলেন, 'বর্ণিত আছে' বলে শুরু করে এবং কোনো সনদ ছাড়া, যে অংশটি চারজন খলীফা সম্পর্কে নাযিল হয়েছিল। এরপর তিনিই বলেন, শব্দের বাহ্যিক অর্থ ব্যাপক, প্রত্যেক সৎকর্মশীলকে শামিল করে। এ লেখাও আয়াতটিকে সেভাবেই পড়ে। পরের আয়াত ২২:৩৮ কুরবানী থেকে সরে এক প্রতিশ্রুতির কথা বলে: আল্লাহ মুমিনদের রক্ষা করেন। এখানে শেষ কথাটা তার জন্য, যে তাকওয়া নিয়ে দিয়েছে, তারপর দেওয়া জিনিসের উপর আল্লাহু আকবার বলেছে সেই হেদায়েতের জন্য, যা তাকে এ পর্যন্ত এনেছে।"
          }
        ]
      }
    ]
  },
  "22:39": {
    "sections": [
      {
        "h": {
          "en": "Leave Given, Its Object Unsaid",
          "bn": "অনুমতি এল, কীসের তা উহ্য"
        },
        "p": [
          {
            "en": "Udhina lilladhina yuqataluna bi-annahum zulimu, wa-inna Allaha 'ala nasrihim la-qadir: permission is given to those who are being fought, because they were wronged, and indeed Allah is able to help them. In Arabic the verse is ten words. The verse before it has just said that Allah defends those who believe (22:38), and al-Qurtubi reports a view that joins the two: this verse explains that defence. Allah turned the harm of the disbelievers away from those believers by allowing them to fight and by helping them.",
            "bn": "উযিনা লিল্লাযীনা ইউকাতালূনা বিআন্নাহুম যুলিমূ, ওয়া ইন্নাল্লাহা আলা নাসরিহিম লাকাদীর: যাদের বিরুদ্ধে যুদ্ধ করা হচ্ছে তাদের অনুমতি দেওয়া হলো, কারণ তাদের উপর জুলুম হয়েছে; আর আল্লাহ তাদের সাহায্য করতে অবশ্যই সক্ষম। আরবিতে আয়াতটি মাত্র দশটি শব্দের। ঠিক আগের আয়াত বলেছে, আল্লাহ মুমিনদের রক্ষা করেন (২২:৩৮)। কুরতুবী একটি মত এনেছেন, যা দুই আয়াতকে জুড়ে দেয়: সেই রক্ষা কেমন, এ আয়াত তারই ব্যাখ্যা। আল্লাহ সেই মুমিনদের লড়াইয়ের অনুমতি দিয়েছিলেন, তাদের সাহায্য করেছিলেন, আর এভাবেই কাফিরদের অনিষ্ট তাদের থেকে সরিয়ে দিয়েছিলেন।"
          },
          {
            "en": "The verse does not say what the permission is for. Al-Qurtubi notices the gap and fills it: leave was given to those fit for fighting, to fight, and the words were dropped because the rest of the sentence points to them. He then explains the verb. Udhina means that a thing has been made allowable, and in the language the word is used for allowing whatever had been barred. As-Sa'di hears the same thing in it: we understand from this verse that until then they had been forbidden.",
            "bn": "কীসের অনুমতি, আয়াত তা মুখে বলে না। কুরতুবীর চোখে এই ফাঁকটা পড়ে, আর তিনি তা পূরণ করে দেন: যারা যুদ্ধের উপযুক্ত, তাদের যুদ্ধের অনুমতি দেওয়া হলো। বাকি বাক্য থেকেই কথাটা বোঝা যায়, তাই শব্দগুলো উহ্য রয়ে গেছে। এরপর তিনি ক্রিয়াটির অর্থ খোলেন। উযিনা মানে বৈধ করা হলো। যা কিছু আগে নিষিদ্ধ ছিল, তা বৈধ করার জন্যই ভাষায় এ শব্দের ব্যবহার। সা'দীও এখানে একই কথা শোনেন: আয়াতটি থেকে বোঝা যায়, এর আগে তাদের জন্য লড়াই নিষেধ ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Letters, Different Vowels",
          "bn": "একই হরফ, আলাদা হরকত"
        },
        "p": [
          {
            "en": "Both verbs of the opening are recited in two ways, and al-Baghawi lists who reads what. The people of Madinah, the people of Basra and 'Asim read udhina, permission is given; the rest read adhina, He has permitted, meaning Allah. The people of Madinah, Ibn 'Amir and Hafs read yuqataluna, those who are being fought, meaning the believers whom the idolaters were fighting. The others read yuqatiluna, those who fight, meaning the ones who were given leave and who were fighting the idolaters.",
            "bn": "শুরুর দুটি ক্রিয়াই দুভাবে পড়া হয়, আর কে কীভাবে পড়েন বাগাভী তার তালিকা দিয়েছেন। মদীনাবাসী, বসরাবাসী ও আসিম পড়েন উযিনা, অনুমতি দেওয়া হলো। বাকিরা পড়েন আযিনা, তিনি অনুমতি দিলেন, অর্থাৎ আল্লাহ। মদীনাবাসী, ইবন আমির ও হাফস পড়েন ইউকাতালূনা, যাদের বিরুদ্ধে যুদ্ধ করা হচ্ছে, মানে সেই মুমিনরা যাদের সঙ্গে মুশরিকরা লড়ছিল। অন্যরা পড়েন ইউকাতিলূনা, যারা যুদ্ধ করে, মানে যারা অনুমতি পেয়েছিলেন এবং মুশরিকদের সঙ্গে লড়ছিলেন।"
          },
          {
            "en": "At-Tabari finds three combinations of these in use, and says their meanings lie close together. Where the one who gives permission is left unnamed, the sense still comes back to the reading that names Him. And when one person fights another, the other is fighting him as well, so each of them is a fighter. Whichever of these a reciter reads, he concludes, he has met what is right.",
            "bn": "তাবারী এগুলোর তিনটি বিন্যাস চালু দেখতে পান, আর বলেন যে অর্থে তারা কাছাকাছি। অনুমতিদাতার নাম যেখানে বলা হয়নি, সেখানেও অর্থ ফিরে যায় সেই পাঠের দিকে যেখানে তাঁর নাম আছে। আবার একজন যখন আরেকজনের সঙ্গে লড়ে, তখন অন্যজনও তার সঙ্গে লড়ছে, তাই দুজনেই যোদ্ধা। তাঁর সিদ্ধান্ত, এর যেটিই কেউ পড়ুক, সে ঠিক পড়েছে।"
          },
          {
            "en": "He still has a favourite, adhina with yuqatiluna, and his reason is the verse before. 22:38 ends by saying that Allah does not love anyone treacherous and ungrateful. On this reading the next words carry straight on: Allah does not love them, and He gave leave to those who were fighting them. Who the two sides were he has said at the start: the believers, and the idolaters who had wronged them by fighting them. The words as written above, udhina and yuqataluna, leave the doer of both verbs unnamed.",
            "bn": "তবু তাঁর একটা পছন্দ আছে: আযিনা, সঙ্গে ইউকাতিলূনা। কারণ আগের আয়াতটি। ২২:৩৮ শেষ হয় এ কথা বলে যে কোনো বিশ্বাসঘাতক অকৃতজ্ঞকে আল্লাহ ভালোবাসেন না। এভাবে পড়লে পরের কথাটা সেখান থেকেই এগোয়: আল্লাহ তাদের ভালোবাসেন না, আর তাদের সঙ্গে যারা লড়ছিলেন তাদের তিনি অনুমতি দিলেন। দুই পক্ষ কারা, তাবারী তা শুরুতেই বলে রেখেছেন: এক দিকে মুমিনরা, অন্য দিকে সেই মুশরিকরা, যারা যুদ্ধ করে তাদের উপর জুলুম করেছিল। উপরে যে উযিনা আর ইউকাতালূনা লেখা আছে, তাতে দুটি কাজের কোনোটিরই কর্তার নাম বলা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "All the Emigrants, or Some",
          "bn": "সব মুহাজির, নাকি কয়েকজন"
        },
        "p": [
          {
            "en": "Who were they? At-Tabari records two answers. The first is the Prophet ﷺ and his Companions. Al-'Awfi relays it from Ibn 'Abbas: Muhammad ﷺ and his Companions, when they were driven out of Makkah to Madinah. A report that stops at Sa'id ibn Jubayr says the same, running this verse into the opening of the next one, about those driven from their homes. Ibn Zayd also read that next opening here, and said of the people in it: these are the believers.",
            "bn": "তারা কারা ছিলেন? তাবারী দুটি উত্তর এনেছেন। প্রথমটি হলো নবী ﷺ ও তাঁর সাহাবীরা। আওফী ইবন আব্বাস থেকে কথাটি বর্ণনা করেন: মুহাম্মাদ ﷺ ও তাঁর সাহাবীরা, যখন মক্কা থেকে তাঁদের মদীনার দিকে বের করে দেওয়া হলো। সাঈদ ইবন জুবাইর পর্যন্ত পৌঁছানো এক বর্ণনাও একই কথা বলে। সেখানে এ আয়াতের সঙ্গে জুড়ে দেওয়া হয়েছে পরের আয়াতের শুরুটা, যেখানে ঘর থেকে বের করে দেওয়া মানুষদের কথা আছে। ইবন যায়দও এখানে সেই শুরুটা পড়েছেন, আর তাদের সম্পর্কে বলেছেন: এরা মুমিনরা।"
          },
          {
            "en": "The second answer is narrower. Mujahid says they were believing people who set out from Makkah as emigrants to Madinah and were being held back, so Allah gave the believers leave to fight the disbelievers, in al-Baghawi's wording those who were keeping them from emigrating. Another chain from Mujahid adds that the disbelievers had caught up with them. At-Tabari introduces this as the view that particular people were meant, and al-Baghawi keeps it as well, after the wider account. In the text read here, neither author states a choice between the two.",
            "bn": "দ্বিতীয় উত্তরের পরিধি ছোট। মুজাহিদ বলেন, তারা ছিলেন কিছু মুমিন, যারা মক্কা থেকে মদীনার পথে হিজরতে বেরিয়েছিলেন, আর তাদের বাধা দেওয়া হচ্ছিল। তাই আল্লাহ মুমিনদের কাফিরদের সঙ্গে লড়ার অনুমতি দেন। বাগাভীর ভাষায়, তারা সেই কাফির, যারা তাদের হিজরতে বাধা দিচ্ছিল। মুজাহিদ থেকে আসা আরেক সনদে বাড়তি আছে, কাফিররা তাদের ধরে ফেলেছিল। তাবারী মতটি আনেন এভাবে যে এখানে নির্দিষ্ট কিছু মানুষ উদ্দেশ্য। বাগাভীও ব্যাপক বর্ণনাটির পরে এটি রেখেছেন। এখানে পড়া পাঠে দুজনের কেউই দুই মতের মধ্যে কোনোটি বেছে নেওয়ার কথা বলেননি।"
          },
          {
            "en": "Set side by side, and the comparison is ours, the two answers describe two shapes of one wrong. In the first, people are forced to leave the city that was their home. In the second, people who have decided to leave are not allowed to go. Either way the road between Makkah and Madinah is the scene, and either way the people on it are believers who suffered for their faith.",
            "bn": "পাশাপাশি রাখলে দুই উত্তরে একই জুলুমের দুই চেহারা দেখা যায়; তুলনাটা আমাদের নিজেদের। প্রথমটিতে মানুষকে নিজের শহর ছাড়তে বাধ্য করা হচ্ছে। দ্বিতীয়টিতে যারা চলে যাবেন বলে ঠিক করেছেন, তাদের যেতেই দেওয়া হচ্ছে না। দুই বেলাতেই দৃশ্যপট মক্কা আর মদীনার মাঝের পথ। দুই বেলাতেই সে পথের মানুষেরা মুমিন, আর ঈমানের কারণেই তারা কষ্ট সয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Wrong Consisted Of",
          "bn": "জুলুমটা আসলে কী ছিল"
        },
        "p": [
          {
            "en": "Bi-annahum zulimu: because they were wronged. Al-Baghawi spells out the link as a cause: by reason of the wrong done to them, and the hurt by which others had transgressed against them. When the commentators say what the wrong was, they do not all name the same thing. For at-Tabari the idolaters wronged them by fighting them. For al-Qurtubi it means that they were driven out of their homes.",
            "bn": "বিআন্নাহুম যুলিমূ: কারণ তাদের উপর জুলুম হয়েছে। সম্পর্কটা যে কারণের, বাগাভী তা খুলে বলেন: তাদের উপর জুলুম হয়েছে বলে, কষ্ট দিয়ে তাদের উপর সীমালঙ্ঘন করা হয়েছে বলে। জুলুমটা কী ছিল, তা বলতে গিয়ে তাফসীরকারেরা সবাই এক জিনিসের নাম নেন না। তাবারীর কাছে মুশরিকদের জুলুম হলো তাদের সঙ্গে যুদ্ধ করা। কুরতুবীর কাছে এর মানে, তাদের ঘরবাড়ি থেকে বের করে দেওয়া হয়েছিল।"
          },
          {
            "en": "As-Sa'di counts three things: they were kept from their religion, hurt because of it, and driven from their homes. Al-Baghawi passes on the commentators' picture of Makkah, where the Companions kept coming to the Prophet ﷺ in grief, some beaten, some with wounds to the head, and complained to him of it. Ma'arif al-Qur'an says that day after day people arrived with the marks of ill-treatment on them. The eviction itself is told in the reflection on 22:40.",
            "bn": "সা'দী তিনটি জিনিস গোনেন: তাদের দীন পালনে বাধা দেওয়া হয়েছে, দীনের কারণে কষ্ট দেওয়া হয়েছে, আর ঘর থেকে বের করে দেওয়া হয়েছে। বাগাভী তাফসীরকারদের বর্ণনায় মক্কার ছবিটা তুলে ধরেন। সাহাবীরা ভারাক্রান্ত মনে নবী ﷺ-এর কাছে আসতেন, কেউ মার খেয়ে, কেউ মাথায় জখম নিয়ে, আর তাঁর কাছে সে কষ্টের কথা বলতেন। মাআরিফুল কুরআন বলে, দিনের পর দিন মানুষ নির্যাতনের দাগ গায়ে নিয়ে এসে পৌঁছাত। ঘর থেকে উচ্ছেদের কথাটা বলা হয়েছে ২২:৪০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Came When It Did",
          "bn": "অনুমতি তখনই কেন এল"
        },
        "p": [
          {
            "en": "As-Sa'di sets the verse in time. At the start of Islam the Muslims were barred from fighting the disbelievers and commanded to be patient with them, for a wisdom that was Allah's. Then they emigrated to Madinah, they were hurt, and they came to have protection and strength; and leave was given to them. Al-Muyassar tells it in nearly the same order, with the harm reaching its limit before the Prophet ﷺ left Makkah for Madinah.",
            "bn": "সা'দী আয়াতটিকে তার সময়ে বসান। ইসলামের শুরুর দিকে কাফিরদের সঙ্গে লড়াই মুসলিমদের জন্য নিষেধ ছিল, হুকুম ছিল সবর করার। এর পেছনে ছিল আল্লাহর হিকমত। তারপর তারা মদীনায় হিজরত করলেন, কষ্ট পেলেন, নিরাপত্তা ও শক্তিও পেলেন। তখন তাদের অনুমতি দেওয়া হলো। মুয়াসসারের বর্ণনাও প্রায় এই ক্রমেই চলে। সেখানে কষ্ট চূড়ান্ত সীমায় পৌঁছানোর পর নবী ﷺ মক্কা ছেড়ে মদীনায় যান।"
          },
          {
            "en": "Ibn Kathir says Allah laid this down at the time that suited it best. In Makkah the idolaters were more in number and the Muslims fewer than a tenth; a command to fight the rest would have been hard on them. Then the idolaters overstepped, drove the Prophet ﷺ out from among them and meant to kill him, and scattered his Companions, some to Abyssinia and others to Madinah. Once they had settled in Madinah, and he had joined them and they stood by him, they had a home and a stronghold to turn to.",
            "bn": "ইবন কাসীর বলেন, আল্লাহ এ বিধান দিয়েছেন সবচেয়ে উপযুক্ত সময়ে। মক্কায় মুশরিকরা ছিল সংখ্যায় বেশি, মুসলিমরা দশ ভাগের এক ভাগেরও কম। তখন বাকি সবার সঙ্গে লড়ার হুকুম এলে তা তাদের জন্য কঠিন হতো। এরপর মুশরিকরা সীমা ছাড়াল। নবী ﷺ-কে নিজেদের মাঝ থেকে বের করে দিল, তাঁকে হত্যা করতে চাইল, সাহাবীদের ছত্রভঙ্গ করল। কেউ গেলেন হাবশায়, কেউ মদীনায়। শেষে তারা মদীনায় থিতু হলেন, নবী ﷺ তাদের সঙ্গে মিলিত হলেন, তারা তাঁর পাশে দাঁড়ালেন। তখন তাদের একটা ঘর হলো, আশ্রয় নেওয়ার মতো একটা দুর্গ হলো।"
          },
          {
            "en": "How long was the wait? Ibn Zayd, in at-Tabari, says leave to fight them came after ten years of pardoning them. Ma'arif al-Qur'an also gives about ten years, and says that more than seventy earlier verses had forbidden armed resistance. One caution, and it is our own: the commentators are telling why leave came to those people at that hour, not giving a measure of years, numbers or strength by which anyone later could decide that an hour of his own has come.",
            "bn": "অপেক্ষাটা কত দিনের ছিল? তাবারীর কিতাবে ইবন যায়দ বলেন, তাদের দশটি বছর ক্ষমা করে যাওয়ার পর লড়াইয়ের অনুমতি এসেছে। মাআরিফুল কুরআনও প্রায় দশ বছরের কথা বলে, আর জানায় যে এর আগের সত্তরটিরও বেশি আয়াতে সশস্ত্র প্রতিরোধ নিষেধ ছিল। একটা সতর্কতা, আর তা আমাদের নিজেদের: ওই মানুষগুলোর কাছে ওই সময়ে অনুমতি কেন এল, তাফসীরকারেরা এখানে সেটাই বলছেন। বছর, সংখ্যা বা শক্তির এমন কোনো মাপ তাঁরা দিচ্ছেন না, যা দেখে পরের কেউ ধরে নেবে যে তার নিজের সময়ও এসে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Abu Bakr Understood",
          "bn": "আবু বকর (রাঃ) যা বুঝেছিলেন"
        },
        "p": [
          {
            "en": "At-Tirmidhi (3171) and an-Nasa'i (3085) both record from Ibn 'Abbas that this verse came down when the Prophet ﷺ had been driven out of Makkah, and at-Tirmidhi's text has Abu Bakr (RA) say that he then knew fighting would come. The reflection on 22:40 already tells the report, so only its standing is added here. At-Tirmidhi calls it hasan, and notes that others narrated it from Sufyan with a chain that stops at Sa'id ibn Jubayr and does not mention Ibn 'Abbas. An-Nasa'i gives no grading.",
            "bn": "তিরমিযী (৩১৭১) ও নাসাঈ (৩০৮৫) দুজনেই ইবন আব্বাস থেকে বর্ণনা করেন যে নবী ﷺ-কে মক্কা থেকে বের করে দেওয়ার পর এ আয়াত নাযিল হয়। তিরমিযীর বর্ণনায় আবু বকর (রাঃ) বলেন, তখনই তিনি বুঝেছিলেন যে সামনে যুদ্ধ আসছে। ২২:৪০ আয়াতের আলোচনায় বর্ণনাটি আগেই এসেছে, তাই এখানে শুধু এর মানটুকু যোগ করা হলো। তিরমিযী একে হাসান বলেছেন। তিনি এ-ও জানান যে অন্যরা সুফিয়ান থেকে এটি এমন সনদে বর্ণনা করেছেন যা সাঈদ ইবন জুবাইরে এসে থেমে যায়, তাতে ইবন আব্বাসের নাম নেই। নাসাঈ কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "At-Tabari keeps both forms. In the form that goes back to Ibn 'Abbas, the person who grieves aloud at the departure is Abu Bakr (RA). In the form that stops at Sa'id ibn Jubayr, the speaker is only a man, without a name. An-Nasa'i's version closes with Ibn 'Abbas saying that this was the first verse revealed about fighting. Qatadah says the same in at-Tabari, Ibn Jurayj calls it the first fighting that Allah permitted to the believers, and Ibn Kathir reports the view from a number of the early authorities.",
            "bn": "তাবারী দুটি রূপই রেখেছেন। যেটি ইবন আব্বাস পর্যন্ত যায়, তাতে বিদায়ের সময় মুখ ফুটে দুঃখ করেন আবু বকর (রাঃ)। যেটি সাঈদ ইবন জুবাইরে থেমে যায়, তাতে কথাটা বলেন শুধু এক ব্যক্তি, নাম নেই। নাসাঈর বর্ণনার শেষে ইবন আব্বাস বলেন, যুদ্ধ নিয়ে নাযিল হওয়া প্রথম আয়াত এটিই। তাবারীর কিতাবে কাতাদাও তা-ই বলেন। ইবন জুরাইজ বলেন, আল্লাহ মুমিনদের যে লড়াইয়ের অনুমতি দিয়েছিলেন, এটিই তার প্রথম। আর ইবন কাসীর সালাফের একাধিক জন থেকে এই মত বর্ণনা করেন।"
          },
          {
            "en": "Al-Baghawi concludes that it was sent down in Madinah. Al-Qurtubi relays from Ibn 'Abbas and Ibn Jubayr that it came at the Prophet's ﷺ emigration to Madinah. Ibn Kathir mentions that some argued from this verse that the surah itself is Madinan. What this verse gives is leave, and it gives it to them. What was written upon those believers later belongs to 2:216, and the reflection there takes it up.",
            "bn": "বাগাভীর সিদ্ধান্ত, আয়াতটি মদীনায় নাযিল হয়েছে। কুরতুবী ইবন আব্বাস ও ইবন জুবাইর থেকে বর্ণনা করেন যে নবী ﷺ মদীনায় হিজরত করার সময় এটি নাযিল হয়। ইবন কাসীর জানান, কেউ কেউ এ আয়াত দিয়েই দলিল দিয়েছেন যে গোটা সূরাটি মাদানী। এ আয়াত যা দেয় তা অনুমতি, আর দেয় তাদেরকেই। সেই মুমিনদের উপর পরে যা লিখে দেওয়া হয়, তা ২:২১৬ আয়াতের কথা, আর তার আলোচনা সেখানেই হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Help Without a Battle",
          "bn": "যুদ্ধ ছাড়াও তিনি সক্ষম"
        },
        "p": [
          {
            "en": "Wa-inna Allaha 'ala nasrihim la-qadir: and indeed Allah is able to help them. Ibn Kathir reads this first as a truth about Allah. He is able to help His believing servants with no fighting at all, but He wants them to spend their utmost in obeying Him. For this Ibn Kathir points to other verses about striving and being tested, among them 3:142 and 47:31. On his reading, then, the leave was not given because Allah needed anyone's arm.",
            "bn": "ওয়া ইন্নাল্লাহা আলা নাসরিহিম লাকাদীর: আর আল্লাহ তাদের সাহায্য করতে অবশ্যই সক্ষম। ইবন কাসীর একে আগে পড়েন আল্লাহ সম্পর্কে এক সত্য হিসেবে। কোনো যুদ্ধ ছাড়াই তিনি মুমিন বান্দাদের সাহায্য করতে পারেন। তবে তিনি চান, বান্দারা তাঁর আনুগত্যে সাধ্যের সবটুকু ঢেলে দিক। এর জন্য ইবন কাসীর চেষ্টা ও পরীক্ষার কথা বলা আরও কিছু আয়াতের দিকে নিয়ে যান, যেমন ৩:১৪২ ও ৪৭:৩১। তাঁর এ ব্যাখ্যা ধরলে, কারও বাহুর দরকার ছিল বলে আল্লাহ এ অনুমতি দেননি।"
          },
          {
            "en": "Ibn 'Abbas adds a brief comment to these words: and He has done so. At-Tabari says likewise that Allah did help them, gave them honour and raised them. For the people the verse was spoken about, then, its closing words were not left hanging. Both comments speak of the help as something that had already come, to those people, from the One who had said He was able.",
            "bn": "এ কথার সঙ্গে ইবন আব্বাস ছোট্ট একটি মন্তব্য জুড়ে দেন: আর তিনি তা করেছেন। তাবারীও বলেন, আল্লাহ তাদের সাহায্য করেছেন, সম্মান দিয়েছেন, উঁচুতে তুলেছেন। যাদের নিয়ে আয়াতটি বলা, তাদের বেলায় শেষ কথাটা তাই ঝুলে থাকেনি। দুটি মন্তব্যেই এ সাহায্য এমন কিছু, যা ততদিনে এসে গেছে। এসেছে সেই মানুষদের কাছেই, আর দিয়েছেন তিনিই, যিনি বলেছিলেন যে তিনি সক্ষম।"
          },
          {
            "en": "As-Sa'di turns the sentence into something for them to do: so let them seek His help, and let them ask Him for aid. The ability is His, so the asking goes to Him. Al-Muyassar keeps the plain sense, that Allah is able to help them and to humble their enemy. Later the surah comes back to help for the wronged, in 22:60, and there it closes on pardon; the reflection on that verse follows the thread from here.",
            "bn": "সা'দী বাক্যটিকে তাদের জন্য এক কাজে বদলে দেন: তাহলে তারা তাঁরই কাছে সাহায্য চাক, তাঁরই কাছে সহায়তা প্রার্থনা করুক। সক্ষম যখন তিনিই, চাওয়াটাও যাবে তাঁর কাছে। মুয়াসসার সোজা অর্থটুকু রাখেন: আল্লাহ তাদের সাহায্য করতে এবং তাদের শত্রুকে অপদস্থ করতে সক্ষম। মজলুমের সাহায্যের কথায় সূরাটি পরে আবার ফেরে, ২২:৬০ আয়াতে, আর সেখানে কথা শেষ হয় ক্ষমায়। এখান থেকে শুরু হওয়া সুতোটা সেই আয়াতের আলোচনায় ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound to Its Own People",
          "bn": "সেই মানুষদের সঙ্গেই বাঁধা"
        },
        "p": [
          {
            "en": "One thing has to be said without softening. The verse describes the believers around the Prophet ﷺ, who were hurt for their faith, held back and driven out, and a leave that Allah gave to them. That leave stays in its own time and with its own people. The verse gives no permission to any person, group or fight of today, and it licenses nothing against any living person or community. Nobody may declare himself wronged and then take this verse as his warrant.",
            "bn": "একটা কথা কোনো রাখঢাক ছাড়াই বলা দরকার। আয়াতটি বলছে নবী ﷺ-এর চারপাশের মুমিনদের কথা, ঈমানের কারণে যাদের কষ্ট দেওয়া হয়েছে, পথে আটকানো হয়েছে, ঘর থেকে বের করে দেওয়া হয়েছে। আর বলছে সেই অনুমতির কথা, যা আল্লাহ তাদের দিয়েছিলেন। সে অনুমতি তার নিজের সময়ে, নিজের মানুষদের সঙ্গেই থাকে। আজকের কোনো ব্যক্তি, দল বা লড়াইকে এ আয়াত কোনো অনুমতি দেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধেও এ আয়াত কোনো কিছুর অনুমতি দেয় না। নিজেকে মজলুম ঘোষণা করে এ আয়াতকে নিজের সনদ বানানোর সুযোগ কারও নেই।"
          },
          {
            "en": "Its own words hold it in place; reading them this way is our own step. The leave was given, not taken: people with wounds on their heads waited until Allah spoke, and did not write a permission for themselves. It was given to those already being fought, and for a cause that is stated. And the commentaries read here tie it to one road, out of Makkah and into Madinah. Take away the giver, the cause or the people, and what is left is no longer this verse.",
            "bn": "আয়াতের নিজের শব্দই তাকে জায়গায় ধরে রাখে; শব্দগুলোকে এভাবে পড়াটা আমাদের নিজেদের। অনুমতি তখন দেওয়া হয়েছিল, কেউ নিজে নিয়ে নেয়নি। মাথায় জখম নিয়েও মানুষগুলো আল্লাহর কথা আসা পর্যন্ত অপেক্ষা করেছেন, নিজেরা নিজেদের অনুমতি লিখে নেননি। অনুমতি পেয়েছিলেন তারাই, যাদের বিরুদ্ধে আগে থেকেই যুদ্ধ চলছিল, আর তার কারণও বলে দেওয়া আছে। এখানে পড়া তাফসীরগুলো একে বাঁধে একটিই পথের সঙ্গে, মক্কা থেকে বেরিয়ে মদীনার দিকে। অনুমতিদাতা, কারণ কিংবা সেই মানুষগুলোকে সরিয়ে নিলে যা পড়ে থাকে, তা আর এই আয়াত নয়।"
          },
          {
            "en": "What a reader can carry away is not the leave, which was theirs. It is the trust beneath these ten words: Allah knew of the wrong, they waited on Him, and help was His to give. The next verse says more of who they were, and 22:41 says what they would do if given a place in the land: keep up the prayer, give zakah, enjoin what is right and forbid what is wrong. As-Sa'di's counsel stays the simplest: ask Him for help.",
            "bn": "পাঠক যা সঙ্গে নিতে পারেন তা অনুমতিটা নয়, সেটা ছিল তাদেরই। নিতে পারেন এই দশটি শব্দের ভেতরের ভরসাটুকু: জুলুমের কথা আল্লাহ জানতেন, তারা তাঁর অপেক্ষায় ছিলেন, আর সাহায্য দেওয়ার মালিক তিনিই। তারা কারা ছিলেন, পরের আয়াত তা আরও খুলে বলে। আর যমীনে প্রতিষ্ঠা পেলে তারা কী করবেন, তা বলে ২২:৪১: নামায কায়েম করবেন, যাকাত দেবেন, ভালো কাজের আদেশ দেবেন, মন্দ কাজে নিষেধ করবেন। সা'দীর উপদেশটাই সবচেয়ে সহজ: তাঁর কাছেই সাহায্য চান।"
          }
        ]
      }
    ]
  },
  "22:40": {
    "sections": [
      {
        "h": {
          "en": "A Crime Named Plainly",
          "bn": "স্পষ্ট করে বলা অপরাধ"
        },
        "p": [
          {
            "en": "The verse before opened a door: permission to fight, given to those fought against, because they were wronged (22:39). Now the wronged are named — those evicted from their homes without right. At-Tabari identifies them as the believers whom the disbelievers of Quraysh drove out of Makkah, torturing some over their faith in Allah and His Messenger, reviling and threatening them until they left. Their treatment was without right, he says, because the persecutors stood on falsehood and the believers on the truth.",
            "bn": "এর ঠিক আগের আয়াতটি একটা দরজা খুলে দিয়েছিল: যাদের বিরুদ্ধে যুদ্ধ করা হয় তাদের যুদ্ধের অনুমতি, কারণ তাদের উপর অন্যায় করা হয়েছে (২২:৩৯)। এবার সেই নির্যাতিতদের পরিচয় দেওয়া হচ্ছে। এরা তারাই, যাদের অন্যায়ভাবে ঘর থেকে বের করে দেওয়া হয়েছে। তাবারী বলেন, এরা সেই মু'মিন যাদের কুরাইশের কাফিররা মক্কা থেকে তাড়িয়ে দিয়েছিল। আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনার কারণে কাউকে তারা নির্যাতন করেছে, গালি দিয়েছে, ভয় দেখিয়েছে, শেষে বের হয়ে যেতে বাধ্য করেছে। তাবারীর মতে এটা ছিল অন্যায়, কারণ নির্যাতনকারীরা ছিল বাতিলের উপর আর মু'মিনরা হকের উপর।"
          },
          {
            "en": "What was the charge? The verse answers with a startling exception: only because they say, our Lord is Allah. Ibn Kathir, reading al-Awfi from Ibn Abbas, says they were driven from Makkah to Madinah unjustly, meaning Muhammad ﷺ and his Companions. They had wronged their people in nothing, he explains, except that they worshipped Allah alone with no partner. In the idolaters' eyes this was the gravest sin; in the matter itself it was no sin at all.",
            "bn": "অপরাধটা কী ছিল? আয়াত জবাব দেয় এক চমকে দেওয়া ব্যতিক্রম দিয়ে: শুধু এ কথা বলার কারণে যে, আমাদের রব আল্লাহ। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বলেন, তাদের অন্যায়ভাবে মক্কা থেকে মদীনায় বের করা হয়েছিল, অর্থাৎ মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের। তিনি ব্যাখ্যা করেন, নিজের গোত্রের প্রতি তাদের কোনো অন্যায় ছিল না, কোনো অপরাধ ছিল না, শুধু এটুকু যে তারা শরিকহীন এক আল্লাহর ইবাদত করত। মুশরিকদের চোখে এটাই ছিল সবচেয়ে বড় গুনাহ। অথচ প্রকৃত বিচারে এটা কোনো গুনাহই নয়।"
          },
          {
            "en": "That the crime should be belief is not new. Ibn Kathir sets this verse beside two others: they drive out the Messenger and you because you believe in Allah your Lord (60:1), and, of the People of the Ditch, they resented them for nothing but that they believed in Allah (85:8). A faith that costs a person their home is a thread that runs through the whole Book. Here it is named plainly, so the reader will not mistake the aggressor for the aggrieved.",
            "bn": "অপরাধ যে আসলে ঈমান, এ কথা নতুন নয়। ইবন কাসীর এ আয়াতের পাশে আরও দুটি আয়াত রাখেন: তারা রাসূল ও তোমাদের বের করে দেয় এ কারণে যে তোমরা তোমাদের রব আল্লাহর প্রতি ঈমান আন (৬০:১), আর গর্তের অধিবাসীদের প্রসঙ্গে, তারা এদের উপর শুধু এ কারণেই ক্ষুব্ধ ছিল যে তারা আল্লাহর প্রতি ঈমান এনেছিল (৮৫:৮)। যে ঈমানের দাম একজনকে নিজের ঘর দিয়ে চোকাতে হয়, তা গোটা কিতাব জুড়ে বয়ে চলা এক সুতো। এখানে স্পষ্ট করে নাম ধরা হয়েছে, যাতে পাঠক আগ্রাসীকে নির্যাতিত বলে ভুল না করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission, Not a License",
          "bn": "অনুমতি, ঢালাও ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This permission had been long withheld. Al-Qurtubi relates from Ibn al-Arabi that before the pledge of Aqabah the Messenger ﷺ was not allowed war and no blood was lawful to him; for roughly a decade he was commanded only to call people to Allah, to bear patiently the harm done to him, and to turn away from the ignorant. When Quraysh grew defiant, rejected his call and tortured those who believed, only then did Allah permit His Messenger to fight and to defend himself against those who had wronged him.",
            "bn": "এই অনুমতি বহুদিন আটকে রাখা হয়েছিল। কুরতুবী ইবনুল আরাবীর সূত্রে জানান, আকাবার বাইআতের আগে রাসূল ﷺ-কে যুদ্ধের অনুমতি দেওয়া হয়নি, কোনো রক্ত তাঁর জন্য হালাল ছিল না। প্রায় দশ বছর তাঁকে শুধু আল্লাহর দিকে ডাকতে, কষ্টে ধৈর্য ধরতে আর মূর্খদের এড়িয়ে চলতে বলা হয়েছিল। কুরাইশ যখন সীমা ছাড়িয়ে গেল, তাঁর ডাক প্রত্যাখ্যান করল আর যারা ঈমান আনল তাদের নির্যাতন করল, তখনই আল্লাহ তাঁর রাসূলকে যুদ্ধের আর নিজের উপর অন্যায়কারীদের বিরুদ্ধে প্রতিরোধের অনুমতি দিলেন।"
          },
          {
            "en": "A sound report fixes the moment. At-Tirmidhi records from Ibn Abbas that when the Prophet ﷺ was expelled from Makkah, Abu Bakr said, they have driven out their Prophet, they are surely doomed; so Allah revealed, permission to fight is given to those who are fought against, because they were wronged (22:39); and Abu Bakr said, then I knew there would be fighting. At-Tirmidhi graded it a hasan hadith. It is attached to the permission verse, the immediate setting of the eviction described here.",
            "bn": "একটি নির্ভরযোগ্য বর্ণনা মুহূর্তটিকে চিহ্নিত করে। তিরমিযী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ-কে যখন মক্কা থেকে বের করে দেওয়া হলো, আবু বকর (রাঃ) বললেন, এরা এদের নবীকে বের করে দিল, এরা নিশ্চয়ই ধ্বংস হবে। তখন আল্লাহ নাজিল করলেন, যাদের বিরুদ্ধে যুদ্ধ করা হয় তাদের যুদ্ধের অনুমতি দেওয়া হলো, কারণ তাদের উপর জুলুম করা হয়েছে (২২:৩৯)। আবু বকর (রাঃ) বললেন, তখনই বুঝলাম যুদ্ধ হবে। তিরমিযী একে হাসান হাদিস বলেছেন। বর্ণনাটি অনুমতির আয়াতের সাথে যুক্ত, আর সেই আয়াতই এখানে বর্ণিত বহিষ্কারের নিকটতম প্রেক্ষাপট।"
          },
          {
            "en": "This needs saying plainly. The verse describes a wrongful eviction and a permission to those driven out to defend themselves and seek redress; it licenses nothing against any living person or community. Its frame is the frame the text gives it: the right of the wronged not to be crushed for their belief. Read as a warrant for aggression it is turned inside out, for it was revealed to answer aggression, not to begin it. The permission is defensive, and the verse keeps it there.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি অন্যায় বহিষ্কারের কথা বলে, আর যাদের তাড়ানো হয়েছে তাদের আত্মরক্ষা ও প্রতিকার চাওয়ার অনুমতি দেয়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। আয়াতের পরিসর ততটুকুই, যতটুকু এর নিজের ভাষা বলে: জুলুমের শিকার মানুষের হক, যেন বিশ্বাসের কারণে তাদের পিষে ফেলা না হয়। একে আগ্রাসনের ছাড়পত্র হিসেবে পড়লে অর্থটাই উল্টে যায়, কারণ এটি নাজিল হয়েছিল আগ্রাসনের জবাব দিতে, আগ্রাসন শুরু করতে নয়। অনুমতিটা আত্মরক্ষার, আর আয়াত তাকে সেখানেই সীমিত রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Answers for the Pushing",
          "bn": "ঠেলার দায় কার"
        },
        "p": [
          {
            "en": "The words without right are not decoration. At-Tabari stresses that the expulsion was wrongful precisely because the ones expelling stood on falsehood. The exception that follows, only because they say our Lord is Allah, the grammarians call a disjoined exception. Sibawayh reads it so; al-Farra and az-Zajjaj allow it to stand in place of the earlier phrase, as if to say they were driven out for nothing but their saying our Lord is Allah. As-Sa'di puts it sharply: if declaring the oneness of Allah is a sin, that was their sin.",
            "bn": "অন্যায়ভাবে কথাটা এখানে সাজসজ্জা নয়। তাবারী জোর দিয়ে বলেন, বহিষ্কার অন্যায় ছিল ঠিক এ কারণেই যে যারা বের করছিল তারা ছিল বাতিলের উপর। এরপরের ব্যতিক্রম, শুধু এ কথা বলার কারণে যে আমাদের রব আল্লাহ, ব্যাকরণবিদদের ভাষায় বিচ্ছিন্ন ব্যতিক্রম। সীবাওয়াইহ এভাবেই পড়েন। ফাররা ও যাজ্জাজ মেনে নেন যে এটি আগের অংশের জায়গায় বসতে পারে, যেন বলা হচ্ছে, শুধু আমাদের রব আল্লাহ বলার কারণেই তাদের তাড়ানো হলো। সা'দী কথাটা তীক্ষ্ণ করে বলেন: আল্লাহর একত্ব ঘোষণা যদি অপরাধ হয়, তবে এটাই ছিল তাদের অপরাধ।"
          },
          {
            "en": "Al-Qurtubi draws a point of law from the wording. Because Allah ascribes the driving out to the disbelievers, the verse shows that a deed forced from someone under compulsion is charged to whoever compelled it, since the sentence means to fix the blame. He sets it beside the words when the disbelievers drove him out (9:40), where the same reasoning holds. Whoever is pushed does not answer for the pushing.",
            "bn": "কুরতুবী শব্দচয়ন থেকে একটি ফিকহি বিষয় টানেন। আল্লাহ যেহেতু বের করে দেওয়ার কাজটি কাফিরদের দিকে আরোপ করেছেন, আয়াত দেখায় যে জোরপূর্বক কারও কাছ থেকে আদায় করা কাজের দায় বর্তায় সেই ব্যক্তির উপর যে জোর করেছে, কারণ বাক্যের উদ্দেশ্যই হলো দোষটা নির্ধারণ করা। তিনি এর পাশে রাখেন, যখন কাফিররা তাঁকে বের করে দিয়েছিল (৯:৪০), যেখানে একই যুক্তি খাটে। যাকে ঠেলে বের করা হয়, ঠেলার জবাব তাকে দিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back by Another",
          "bn": "মানুষ দিয়ে মানুষ ঠেকানো"
        },
        "p": [
          {
            "en": "Then the verse lifts from one persecuted community to a law that holds the world together: were it not that Allah checks people, some by means of others. Ibn Kathir reads it directly, were it not that He repels one people by another and restrains the evil of some against others by the circumstances He creates and decrees, the earth would be corrupted and the strong would destroy the weak. The permission just granted is one instance of a far wider mercy.",
            "bn": "এরপর আয়াত এক নির্যাতিত জনগোষ্ঠী থেকে উঠে গিয়ে এমন এক বিধানে পৌঁছায় যা গোটা দুনিয়াকে ধরে রাখে: আল্লাহ যদি মানুষদের এক দলকে দিয়ে অন্য দলকে প্রতিহত না করতেন। ইবন কাসীর সরাসরি পড়েন, তিনি যদি এক দলকে দিয়ে অন্য দলকে না ঠেকাতেন আর নিজের সৃষ্ট ও নির্ধারিত নানা উপলক্ষে কিছু মানুষের অনিষ্ট অন্যদের থেকে না সরাতেন, তবে যমীন বিপর্যস্ত হতো আর শক্তিশালী দুর্বলকে ধ্বংস করে দিত। মাত্র দেওয়া অনুমতিটা এই বিশাল রহমতেরই একটা নমুনা।"
          },
          {
            "en": "At-Tabari gathers the readings the early authorities gave. Ibn Jurayj: Allah repelling the idolaters by the Muslims. Ibn Zayd: were it not for fighting and jihad. A report from Ali, carried by many of his and Ibn Masud's companions, that Allah repels by the Prophet's Companions those who came after them. Mujahid: Allah repelling a man's wrong by the testimony of upright witnesses and the justice of rulers. Each names a different way the same restraining hand works.",
            "bn": "তাবারী পূর্বসূরিদের দেওয়া পাঠগুলো একত্র করেন। ইবন জুরাইজ: মুসলিমদের দিয়ে আল্লাহর মুশরিকদের প্রতিহত করা। ইবন যাইদ: যুদ্ধ ও জিহাদ না থাকলে। আলী (রাঃ) থেকে বর্ণনা, যা তাঁর ও ইবন মাসঊদের বহু সঙ্গী বহন করেছেন, আল্লাহ রাসূলের সাহাবীদের দিয়ে তাঁদের পরের তাবিঈদের রক্ষা করেন। মুজাহিদ: ন্যায়পরায়ণ সাক্ষীদের সাক্ষ্য দিয়ে আর শাসকদের ইনসাফ দিয়ে এক মানুষের অন্যায় ঠেকানো। প্রত্যেকে সেই একই প্রতিরোধী হাতের ভিন্ন এক পথ চিনিয়ে দেন।"
          },
          {
            "en": "At-Tabari's own choice is not to narrow it. The soundest view, he says, is that Allah restrains people by means of each other in all these ways at once: the ruler who keeps his subjects from wronging each other, the accepted witness who keeps a right from being lost, the believers who hold back the idolaters. He left the expression general, since nothing in reason or report confines it to a single sort. As-Sa'di reads it alongside the twin verse, were it not that Allah checks people, some by others, the earth would be corrupted (2:251).",
            "bn": "তাবারীর নিজের পছন্দ একে সংকুচিত না করা। তাঁর মতে সবচেয়ে সঠিক কথা হলো, আল্লাহ এই সব পথেই একসঙ্গে মানুষকে দিয়ে মানুষকে ঠেকান: যে শাসক প্রজাদের পরস্পরের উপর জুলুম থেকে বিরত রাখেন, যে গ্রহণযোগ্য সাক্ষী কারও হক নষ্ট হতে দেন না, যে মু'মিনরা মুশরিকদের ঠেকিয়ে রাখেন। আল্লাহ কথাটা ব্যাপক রেখেছেন, কারণ বুদ্ধি বা বর্ণনায় এমন কিছু নেই যা একে এক প্রকারে বেঁধে ফেলে। সা'দী একে যমজ আয়াতের সঙ্গে পড়েন, আল্লাহ মানুষদের এক দলকে দিয়ে অন্য দলকে প্রতিহত না করলে যমীন বিপর্যস্ত হতো (২:২৫১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Names, One Loss",
          "bn": "চার নাম, এক ক্ষতি"
        },
        "p": [
          {
            "en": "Had that restraint failed, the verse says, there would have been demolished monasteries, churches, synagogues and mosques. Sawami, most held, are the small cells of monks and hermits, so Ibn Abbas, Mujahid, Abu al-Aliyah, Ikrimah and ad-Dahhak. Qatadah read them instead as the worship-places of the Sabians, and in another report of the Magians; Muqatil bin Hayyan as wayside houses. Al-Qurtubi describes the sawmaa as a tall, sharp-topped building, once special to Christian monks, later lending its name to the Muslim minaret.",
            "bn": "সেই প্রতিরোধ না থাকলে, আয়াত বলে, ধ্বংস হয়ে যেত সন্ন্যাসীদের কুঠুরি, গির্জা, ইয়াহূদীদের উপাসনালয় আর মাসজিদ। অধিকাংশের মতে সাওয়ামি হলো সন্ন্যাসী ও বৈরাগীদের ছোট কুঠুরি; ইবন আব্বাস (রাঃ), মুজাহিদ, আবুল আলিয়া, ইকরিমা ও দাহহাক এ কথাই বলেন। কাতাদা অবশ্য এর অর্থ করেন সাবিঈদের উপাসনাস্থল, আর অন্য এক বর্ণনায় মাজুসিদের। মুকাতিল বিন হাইয়ানের মতে এগুলো পথের ধারের ঘর। কুরতুবী সাওমাআর বর্ণনা দেন উঁচু, চোখা-মাথা ভবন হিসেবে, যা একসময় খ্রিষ্টান সন্ন্যাসীদের জন্য নির্দিষ্ট ছিল; পরে এই নামটি মুসলিমদের মিনারের ক্ষেত্রেও ব্যবহৃত হয়।"
          },
          {
            "en": "Biya, the second word, the majority took as the churches of the Christians, larger and holding more worshippers, so Abu al-Aliyah, Qatadah and ad-Dahhak; Mujahid, by another chain, read them as synagogues. Salawat drew the widest disagreement: al-Awfi from Ibn Abbas glossed it as churches, Ikrimah and Qatadah as Jewish synagogues, which they called saluta in Hebrew, Abu al-Aliyah as Sabian worship-places, and Mujahid as roadside places of prayer for the People of the Book and Muslims alike. Al-Qurtubi counts nearly ten variant readings of the word.",
            "bn": "দ্বিতীয় শব্দ বিয়া। অধিকাংশ তাফসীরকার একে খ্রিষ্টানদের গির্জা বলেছেন, যা কুঠুরির চেয়ে বড় আর তাতে বেশি মানুষের জায়গা হয়; আবুল আলিয়া, কাতাদা ও দাহহাক এ মতের। মুজাহিদ ভিন্ন এক সূত্রে একে ইয়াহূদীদের উপাসনালয় বলেছেন। সালাওয়াত নিয়ে মতভেদ সবচেয়ে বেশি: আওফী ইবন আব্বাস (রাঃ) থেকে একে গির্জা বলেন; ইকরিমা ও কাতাদা বলেন ইয়াহূদীদের উপাসনালয়, যাকে তারা হিব্রু ভাষায় সালুতা বলত; আবুল আলিয়া বলেন সাবিঈদের উপাসনাস্থল; আর মুজাহিদ বলেন পথের ধারে আহলে কিতাব ও মুসলিম উভয়ের নামাজের জায়গা। কুরতুবী এ শব্দের প্রায় দশটি ভিন্ন কিরাআত গুনেছেন।"
          },
          {
            "en": "Faced with the tangle, Ibn Jarir at-Tabari settled on the plainest alignment: the monasteries of the monks, the churches of the Christians, the synagogues of the Jews, and the mosques of the Muslims, because that is the established usage of the Arabs. Khusayf saw the four names as a deliberate division of the nations' houses of worship along just those lines. Ibn Atiyyah judged that the point is rather an emphatic sweep across every place of worship, the names shared among the nations except biaa, which in Arabic belongs to the Christians alone.",
            "bn": "এই জটিলতার মধ্যে ইবন জারীর তাবারী সবচেয়ে সরল বিন্যাসটি বেছে নেন: সন্ন্যাসীদের কুঠুরি, খ্রিষ্টানদের গির্জা, ইয়াহূদীদের উপাসনালয় আর মুসলিমদের মাসজিদ, কারণ আরবদের প্রচলিত ব্যবহার এটাই। খুসাইফ মনে করেন, চারটি নাম ইচ্ছা করেই ঠিক এভাবে বিভিন্ন জাতির উপাসনালয় ভাগ করে দেখিয়েছে। ইবন আতিয়ার মত ভিন্ন: উদ্দেশ্য হলো জোর দিয়ে সব ধরনের ইবাদতের ঘরকে একসাথে ধরা। তাঁর মতে নামগুলো বিভিন্ন জাতির মধ্যে সাধারণ, কেবল বিআ ছাড়া, যা আরবিতে শুধু খ্রিষ্টানদেরই বোঝায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls Not Our Own",
          "bn": "যে দেয়াল আমাদের নয়"
        },
        "p": [
          {
            "en": "One feature of the list is easy to pass over: three of the four houses are not the Muslims' own, and they are named first. Al-Qurtubi asks why the sanctuaries of the People of the Book come before the mosques, and answers that they are older in construction, and the mosques placed last for their nearness to the remembrance of God. The verse counts a monk's cell, a church and a synagogue among the losses Allah's restraining hand prevents.",
            "bn": "তালিকার একটা দিক সহজেই চোখ এড়িয়ে যায়: চারটি ঘরের তিনটিই মুসলিমদের নিজের নয়, আর সেগুলোর নামই আগে এসেছে। কুরতুবী প্রশ্ন তোলেন, আহলে কিতাবের উপাসনালয় কেন মাসজিদের আগে এলো। তাঁর জবাব: সেগুলো আগে নির্মিত, আর মাসজিদকে শেষে রাখা হয়েছে আল্লাহর জিকিরের সাথে তার নৈকট্যের কারণে। আয়াত সন্ন্যাসীর কুঠুরি, গির্জা আর ইয়াহূদীদের উপাসনালয়কেও সেই ক্ষতির তালিকায় রাখে, যা আল্লাহর প্রতিরোধী হাত ঠেকিয়ে দেয়।"
          },
          {
            "en": "The mufassirun drew consequences from this. Ibn Khuwayz Mindad, cited by al-Qurtubi, held that the verse forbids demolishing the churches and synagogues of the protected non-Muslims under the covenant, since these stand in place of the homes and property whose safety was guaranteed them, though on his view they may not build new ones or enlarge the old. What is found in enemy territory, he adds, is another matter. The reading is his, set down here as he set it down.",
            "bn": "তাফসীরকারেরা এখান থেকে বিধানও বের করেছেন। কুরতুবী ইবন খুওয়াইয মিনদাদের মত উদ্ধৃত করেন: আয়াতটি চুক্তির অধীনে থাকা অমুসলিম যিম্মিদের গির্জা ও উপাসনালয় ভাঙতে নিষেধ করে। কারণ এগুলো তাদের সেই ঘরবাড়ি ও সম্পদের মতোই, যার নিরাপত্তার নিশ্চয়তা তাদের দেওয়া হয়েছে। তবে তাঁর মতে তারা নতুন উপাসনালয় বানাতে বা পুরোনোটা বড় করতে পারবে না। তিনি আরও বলেন, শত্রুভূমিতে যা আছে তার হুকুম আলাদা। ব্যাখ্যাটি তাঁর নিজের; তিনি যেভাবে লিখেছেন, এখানে সেভাবেই রাখা হলো।"
          },
          {
            "en": "The protection, as the commentators frame it, has a boundary. Ma'arif al-Quran, following al-Qurtubi, takes the honoured houses to be those of religions founded on prophethood and revelation in their true period, not the sanctuaries of creeds never built on a prophet's call. Yet the disagreement is real and left standing: Qatadah, as we saw, read the sawami and salawat as Sabian, and the early authorities did not agree on which walls the verse gathers. What they share is that the walls at stake shelter the worship of God.",
            "bn": "তাফসীরকারদের ব্যাখ্যায় এই সুরক্ষার একটা সীমা আছে। মাআরিফুল কুরআন কুরতুবীকে অনুসরণ করে বলে, সম্মানিত ঘরগুলো সেই ধর্মগুলোর, যেগুলো তাদের সঠিক যুগে নবুওয়াত ও ওহির উপর প্রতিষ্ঠিত ছিল; নবীর দাওয়াতের উপর কখনো গড়ে ওঠেনি এমন মতবাদের উপাসনালয় এর মধ্যে পড়ে না। তবু মতভেদটা বাস্তব, আর তা মীমাংসা ছাড়াই রয়ে গেছে: আগেই দেখেছি, কাতাদা সাওয়ামি ও সালাওয়াতকে সাবিঈদের বলে পড়েছেন, আর আয়াত কোন কোন দেয়ালকে ধরে, সে বিষয়ে পূর্বসূরিরা একমত হননি। তাঁরা যেখানে একমত, তা হলো: যে দেয়ালগুলোর কথা হচ্ছে, সেগুলো আল্লাহর ইবাদতকেই আশ্রয় দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Given to the Helper",
          "bn": "সাহায্যকারীকে দেওয়া সাহায্য"
        },
        "p": [
          {
            "en": "The verse turns from the houses to the ones who defend them: and Allah will surely help those who help Him. The commentators are careful about what this means. Al-Qurtubi glosses it as whoever helps His religion and His Prophet; as-Sa'di as whoever rises to aid His cause sincerely, so that the word of Allah be uppermost; at-Tabari as whoever fights in His way for the same end. To help Allah is to stand for what He revealed, not to add to Him who needs nothing.",
            "bn": "আয়াত ঘরগুলো থেকে ফিরে তাকায় সেই মানুষদের দিকে, যারা এগুলো রক্ষা করে: আর যে আল্লাহকে সাহায্য করে, আল্লাহ অবশ্যই তাকে সাহায্য করবেন। আল্লাহকে সাহায্য করার মানে কী, তাফসীরকারেরা তা খুব সাবধানে বলেন। কুরতুবীর ব্যাখ্যায়, যে তাঁর দ্বীন ও তাঁর নবীকে সাহায্য করে। সা'দীর ব্যাখ্যায়, যে খাঁটি নিয়তে তাঁর দ্বীনের সাহায্যে দাঁড়ায়, যেন আল্লাহর বাণী সবার উপরে থাকে। তাবারীর ব্যাখ্যায়, যে একই লক্ষ্যে তাঁর পথে লড়াই করে। আল্লাহকে সাহায্য করা মানে তিনি যা নাজিল করেছেন তার পক্ষে দাঁড়ানো; যিনি কিছুরই মুখাপেক্ষী নন, তাঁকে কিছু যোগ করে দেওয়া নয়।"
          },
          {
            "en": "And the promise rests on a name: indeed, Allah is strong and mighty. Ibn Kathir reads it as reassurance. By His strength He created all things and set their measure; by His might no power overcomes Him; and whoever is helped by the Strong, the Mighty is helped indeed, and his enemy overpowered. Al-Khattabi, in al-Qurtubi, glosses the Strong as the fully able and the Mighty as beyond all reach. The helper who leans on such a support does not lean on his own numbers.",
            "bn": "আর প্রতিশ্রুতিটা দাঁড়িয়ে আছে এক নামের উপর: নিশ্চয়ই আল্লাহ শক্তিমান, পরাক্রমশালী। ইবন কাসীর একে পড়েন আশ্বাস হিসেবে। নিজ শক্তিতে তিনি সব কিছু সৃষ্টি করে তার পরিমাপ ঠিক করে দিয়েছেন, নিজ পরাক্রমে কোনো শক্তি তাঁকে হারাতে পারে না, আর শক্তিমান পরাক্রমশালী যাকে সাহায্য করেন সে সত্যিই সাহায্যপ্রাপ্ত আর তার শত্রু পরাভূত। কুরতুবীতে খাত্তাবী শক্তিমানকে পূর্ণ সক্ষম আর পরাক্রমশালীকে নাগালের বাইরে বলে ব্যাখ্যা করেন। এমন অবলম্বনে যে ভর দেয়, সে নিজের সংখ্যায় ভর দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where His Name Lives",
          "bn": "যেখানে তাঁর নাম বেঁচে থাকে"
        },
        "p": [
          {
            "en": "One clause has been waiting: houses in which the name of Allah is mentioned much. The grammarians note that the description sits closest to the mosques and may belong to them alone, though ad-Dahhak held that in all four the name of Allah is remembered much, and at-Tabari allowed the phrase to reach back over the whole list. As-Sa'di reads it as the life inside the walls: prayers established, the Books of Allah recited, His name invoked in every kind of remembrance. The stone is not the point; the remembrance is.",
            "bn": "একটি অংশ এতক্ষণ অপেক্ষায় ছিল: যেসব ঘরে আল্লাহর নাম বেশি বেশি স্মরণ করা হয়। ব্যাকরণবিদেরা বলেন, এই বিশেষণ মাসজিদের সবচেয়ে কাছে বসেছে, তাই হয়তো শুধু মাসজিদের জন্যই। তবে দাহহাকের মতে চারটি ঘরেই আল্লাহর নাম বেশি স্মরণ করা হয়, আর তাবারী কথাটিকে পুরো তালিকার উপর প্রযোজ্য হতে দেন। সা'দী একে দেখেন দেয়ালের ভেতরের প্রাণ হিসেবে: সেখানে নামাজ কায়েম হয়, আল্লাহর কিতাবগুলো তিলাওয়াত হয়, নানা রকম জিকিরে তাঁর নাম নেওয়া হয়। পাথর আসল কথা নয়, আসল হলো জিকির।"
          },
          {
            "en": "So the verse guards not buildings but the memory of God kept alive in them, and it guards that memory through people willing to stand for it. That reframes the reader's place. The standing of any house where God is remembered is a trust carried by someone, and to be among those by whom Allah repels the aggressor is no accident of history but a station to be sought. When His name is being crowded out of a place or a life, the verse leaves a single question: which side of that restraining hand you are on.",
            "bn": "তাই আয়াত পাহারা দেয় ইমারতকে নয়, বরং তার ভেতরে জিইয়ে রাখা আল্লাহর স্মরণকে। আর সেই স্মরণকে পাহারা দেয় এমন মানুষদের দিয়ে, যারা এর পক্ষে দাঁড়াতে প্রস্তুত। এতে পাঠককেও নিজের জায়গাটা নতুন করে ভাবতে হয়। আল্লাহকে স্মরণ করা হয় এমন যেকোনো ঘর টিকে থাকে কারও না কারও কাঁধে রাখা আমানত হয়ে। আল্লাহ যাদের দিয়ে আগ্রাসীকে ঠেকান, তাদের একজন হওয়া ইতিহাসের কোনো আকস্মিক ঘটনা নয়, বরং চেয়ে নেওয়ার মতো এক মর্যাদা। কোনো জায়গা বা কোনো জীবন থেকে যখন তাঁর নাম ঠেলে সরিয়ে দেওয়া হচ্ছে, আয়াত তখন একটাই প্রশ্ন রেখে যায়: সেই প্রতিরোধী হাতের কোন পাশে আপনি আছেন?"
          }
        ]
      }
    ]
  },
  "22:42": {
    "sections": [
      {
        "h": {
          "en": "The Passage Turns to Him",
          "bn": "কথার মুখ এবার তাঁর দিকে"
        },
        "p": [
          {
            "en": "The verses just before speak about the believers in the third person: Allah defends those who believe (22:38), permission is given to those who are fought because they were wronged (22:39), they were driven from their homes only for saying our Lord is Allah (22:40), and if established in the land they keep up the prayer (22:41). Then the address turns to one person. Wa-in yukadhdhibuka fa-qad kadhdhabat qablahum qawmu Nuhin wa-'Adun wa-Thamud: and if they deny you, then before them the people of Nuh denied, and 'Ad, and Thamud.",
            "bn": "আগের আয়াতগুলো মু'মিনদের কথা বলছিল খানিকটা দূর থেকে, তাদের সম্পর্কে: আল্লাহ মু'মিনদের রক্ষা করেন (২২:৩৮), যাদের বিরুদ্ধে যুদ্ধ করা হয় তাদের অনুমতি দেওয়া হলো কারণ তাদের উপর জুলুম হয়েছে (২২:৩৯), শুধু 'আমাদের রব আল্লাহ' বলার কারণে তাদের ঘর থেকে বের করে দেওয়া হয়েছে (২২:৪০), আর ক্ষমতা পেলে তারা নামায কায়েম করে (২২:৪১)। এরপর কথা ঘুরে যায় একজন মানুষের দিকে। ওয়া ইন ইউকাযযিবূকা ফাকাদ কাযযাবাত কাবলাহুম কাওমু নূহিন ওয়া ‘আদুন ওয়া সামূদ: তারা যদি আপনাকে মিথ্যা বলে, তবে তাদের আগে নূহের সম্প্রদায়ও মিথ্যা বলেছিল, ‘আদও, সামূদও।"
          },
          {
            "en": "Who are they? The verse does not say, and the commentators fill the gap the same way. At-Tabari paraphrases it as: if these who associate partners with Allah deny you, O Muhammad, and he glosses before them as before the idolaters of Quraysh. The Muyassar reads it as your people, O Messenger. As-Sa'di has these idolaters, and Ibn Kathir speaks of those among his own people who opposed him. The denial in view, then, is the one the Prophet ﷺ met at home, from his own kin and city.",
            "bn": "তারা কারা? আয়াত নাম বলে না, আর তাফসীরকারেরা ফাঁকটা পূরণ করেন একইভাবে। তাবারী আয়াতটি খুলে বলেন এভাবে: হে মুহাম্মাদ, আল্লাহর সঙ্গে শরীককারী এই লোকেরা যদি আপনাকে মিথ্যা বলে। আর 'তাদের আগে' কথাটির ব্যাখ্যায় তিনি বলেন, কুরাইশের মুশরিকদের আগে। মুয়াসসার পড়ে: হে রাসূল, আপনার সম্প্রদায়। সা'দী বলেন এই মুশরিকরা, আর ইবন কাসীর বলেন তাঁর নিজের সম্প্রদায়ের মধ্যে যারা তাঁর বিরোধিতা করেছিল। অর্থাৎ এখানে যে অস্বীকারের কথা, তা নবী ﷺ পেয়েছিলেন ঘরের ভেতর থেকে, নিজের আত্মীয় আর নিজের শহরের মানুষের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Condolence Before Any Command",
          "bn": "আদেশের আগে সমবেদনা"
        },
        "p": [
          {
            "en": "On what the verse is for, every commentary fetched for it says the same thing in nearly the same words. Ibn Kathir: Allah says this consoling His Prophet Muhammad over the denial of those of his people who opposed him. Al-Baghawi: He consoles His Prophet ﷺ. At-Tabari: consoling His Prophet over the harm the idolaters did him. Al-Qurtubi uses two words together, tasliya and ta'ziya, consolation and condolence, the second being the word Arabic also uses for comforting someone in grief. There is no rival reading in these files to report.",
            "bn": "আয়াতটি কী উদ্দেশ্যে, এ প্রশ্নে এ আয়াতের যত তাফসীর আনা হয়েছে, সবাই প্রায় একই ভাষায় একই কথা বলেন। ইবন কাসীর বলেন, আল্লাহ এ কথা বলছেন তাঁর নবী মুহাম্মাদকে সান্ত্বনা দিতে, কারণ তাঁর সম্প্রদায়ের বিরোধীরা তাঁকে মিথ্যা বলছিল। বাগাভী বলেন, তিনি তাঁর নবী ﷺ-কে সান্ত্বনা দিচ্ছেন। তাবারী বলেন, মুশরিকদের দেওয়া কষ্টের মুখে তিনি নবীকে সান্ত্বনা দিচ্ছেন। কুরতুবী দুটি শব্দ পাশাপাশি রাখেন: তাসলিয়া আর তা'যিয়া, অর্থাৎ সান্ত্বনা আর সমবেদনা। দ্বিতীয় শব্দটি আরবিতে শোকগ্রস্ত মানুষকে প্রবোধ দেওয়ার বেলায়ও ব্যবহৃত হয়। এসব তাফসীরে এর বিপরীত কোনো ব্যাখ্যা নেই।"
          },
          {
            "en": "At-Tabari adds a second purpose beside the first: the verse also urges him to patience over the insult and the denial that reached him from them. Yet the verse itself contains no command. It does not say be patient, or answer them, or leave them. It states a fact about the past and lets the fact do the work. The instruction to be patient sits in the commentators' glosses, drawn out of the comfort, as if the comfort were meant to make the patience possible before anyone asked for it.",
            "bn": "তাবারী প্রথম উদ্দেশ্যের পাশে আরেকটি উদ্দেশ্য যোগ করেন: আয়াতটি তাদের দেওয়া গালমন্দ আর মিথ্যা বলার মুখে নবীকে ধৈর্যের দিকে উৎসাহও দেয়। অথচ আয়াতের ভেতরে কোনো আদেশ নেই। ধৈর্য ধরুন, জবাব দিন, কিংবা তাদের ছেড়ে দিন, এমন কিছুই বলা হয়নি। আয়াত অতীতের একটি সত্য জানিয়ে দেয়, তারপর সেই সত্যকেই কাজ করতে দেয়। ধৈর্যের নির্দেশটা এসেছে তাফসীরকারদের ব্যাখ্যায়, সান্ত্বনার ভেতর থেকে বের করে আনা। যেন সান্ত্বনাটা দেওয়াই হয়েছে এমনভাবে, যাতে কেউ চাওয়ার আগেই ধৈর্য ধরা সহজ হয়ে যায়।"
          },
          {
            "en": "The Qur'an makes the same move elsewhere with the first of the three names. At the close of Nuh's long story in Surat Hud, the Prophet ﷺ is told that this is news of the unseen he did not know before, and then: fa-sbir, inna l-'aqibata li-l-muttaqin, so be patient; the outcome belongs to the God-conscious (11:49). There the story comes first and the word patience follows it openly. Here the story is reduced to a single name, and the patience is left for the listener to supply.",
            "bn": "তিনটি নামের প্রথমটি নিয়ে কুরআন অন্য জায়গায়ও একই কাজ করেছে। সূরা হূদে নূহ (আঃ)-এর দীর্ঘ কাহিনির শেষে নবী ﷺ-কে বলা হয়, এগুলো অদৃশ্যের খবর, যা আপনি আগে জানতেন না। তারপর: ফাসবির, ইন্নাল ‘আকিবাতা লিল মুত্তাকীন, অতএব ধৈর্য ধরুন, শেষ পরিণাম মুত্তাকীদেরই (১১:৪৯)। সেখানে আগে কাহিনি এসেছে, তারপর খোলাখুলি ধৈর্যের কথা। এখানে গোটা কাহিনি ছোট হয়ে একটি নামে এসে ঠেকেছে, আর ধৈর্যের কথাটা শ্রোতাকেই নিজে থেকে বুঝে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Refused Despite the Proof",
          "bn": "প্রমাণ থাকা সত্ত্বেও প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "At-Tabari names what was being denied. If they deny you, he writes, in what you have brought them of the truth and the proof, and in the punishment you promise them for their disbelief. Two things, then: a message carrying its own evidence, and a warning. Ibn Kathir, quoting the passage from this verse to and Musa was denied in 22:44, adds a single qualifier: this was despite the clear signs and plain proofs that had come. In both glosses the refusal is not presented as a gap in the evidence.",
            "bn": "কী অস্বীকার করা হচ্ছিল, তাবারী তা স্পষ্ট করে দেন। তাঁর ভাষায়: তারা যদি আপনাকে মিথ্যা বলে, আপনি তাদের কাছে যে সত্য আর প্রমাণ নিয়ে এসেছেন সে বিষয়ে, আর কুফরের জন্য তাদের যে শাস্তির কথা আপনি শোনান সে বিষয়ে। অর্থাৎ দুটি জিনিস: নিজের প্রমাণ নিজেই বহন করে এমন একটি বার্তা, আর একটি সতর্কবাণী। ইবন কাসীর এ আয়াত থেকে ২২:৪৪ আয়াতের 'আর মূসাকে মিথ্যা বলা হয়েছিল' পর্যন্ত উদ্ধৃত করে একটি কথা জুড়ে দেন: এটা ঘটেছিল স্পষ্ট নিদর্শন আর পরিষ্কার প্রমাণ আসার পরও। দুই ব্যাখ্যাতেই প্রত্যাখ্যানের কারণ হিসেবে প্রমাণের ঘাটতির কথা আসেনি।"
          },
          {
            "en": "The Qur'an says as much in a verse that opens almost the same way. Fa-in kadhdhabuka, then if they deny you, messengers before you were denied who came with clear proofs, and scriptures, and the illuminating Book (3:184). Clarity on one side and refusal on the other stand together in one sentence. Nothing in the commentaries fetched for 22:42 attaches a hadith to this verse; the one narration quoted in the grouped commentary concerns the respite in 22:44 and is left to that verse.",
            "bn": "প্রায় একই ভঙ্গিতে শুরু হওয়া আরেকটি আয়াতে কুরআন নিজেই কথাটা বলেছে। ফাইন কাযযাবূকা: তারা যদি আপনাকে মিথ্যা বলে, তবে আপনার আগেও রাসূলদের মিথ্যা বলা হয়েছে, যাঁরা এসেছিলেন স্পষ্ট প্রমাণ, সহীফা আর আলো দানকারী কিতাব নিয়ে (৩:১৮৪)। এক বাক্যেই এক দিকে স্পষ্টতা, অন্য দিকে প্রত্যাখ্যান। ২২:৪২ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। দলবদ্ধ তাফসীরে যে একটি বর্ণনা উদ্ধৃত হয়েছে, সেটি ২২:৪৪ আয়াতের অবকাশ দেওয়ার প্রসঙ্গে, তাই সেটি ওই আয়াতের জন্যই রাখা হলো।"
          },
          {
            "en": "This matters for how the comfort works. If the earlier peoples had refused for lack of evidence, their story would say nothing to a messenger whose evidence was plain. Because they refused with the proofs in front of them, their story says something exact: refusal is not a verdict on what was brought. A truth does not become doubtful because it is turned down, and the one who carries it need not read rejection as failure of the message.",
            "bn": "সান্ত্বনাটা কীভাবে কাজ করে, এখানেই তা বোঝা যায়। আগের জাতিগুলো যদি প্রমাণের অভাবে অস্বীকার করত, তাহলে যে রাসূলের প্রমাণ স্পষ্ট, তাঁর জন্য সেই কাহিনিতে কোনো বার্তা থাকত না। কিন্তু তারা প্রমাণ চোখের সামনে রেখেই অস্বীকার করেছিল। তাই কাহিনিটা একটা নির্দিষ্ট কথা বলে: প্রত্যাখ্যান আনা বার্তার বিরুদ্ধে কোনো রায় নয়। কেউ না মানলেই সত্য সন্দেহজনক হয়ে যায় না। আর যিনি তা বহন করেন, প্রত্যাখ্যানকে তাঁর বার্তার ব্যর্থতা ভাবার কারণ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the First Messenger Refused",
          "bn": "প্রত্যাখ্যাত প্রথম রাসূল নন"
        },
        "p": [
          {
            "en": "As-Sa'di puts the comfort in a sentence with two halves. If these idolaters deny you, you are not the first messenger to be denied, and they are not the first nation to deny its messenger. The first half takes away the loneliness of being the first to suffer something. The second half does something less expected: it places the deniers too in a company, and a company with a known ending. Both the one refused and those refusing are shown that they stand in a line much older than themselves.",
            "bn": "সা'দী সান্ত্বনাটা দেন দুই অংশের একটি বাক্যে। এই মুশরিকরা যদি আপনাকে মিথ্যা বলে, তবে আপনি প্রথম রাসূল নন যাঁকে মিথ্যা বলা হলো, আর তারাও প্রথম জাতি নয় যারা নিজেদের রাসূলকে মিথ্যা বলল। প্রথম অংশ সেই একাকীত্ব দূর করে, যা কোনো কষ্টের প্রথম ভুক্তভোগী হলে আসে। দ্বিতীয় অংশ যা করে, তা ততটা প্রত্যাশিত নয়। অস্বীকারকারীদেরও সে একটি দলে দাঁড় করায়, আর সে দলের পরিণতি জানা। যাঁকে প্রত্যাখ্যান করা হলো আর যারা প্রত্যাখ্যান করল, দুই পক্ষই দেখতে পায়, তারা দাঁড়িয়ে আছে নিজেদের চেয়ে অনেক পুরোনো এক সারিতে।"
          },
          {
            "en": "At-Tabari gives that line a name. Their denial, he says, is the sunna of their brothers among the nations that have passed away, nations that denied the messengers of Allah and associated others with Him, and it is their minhaj, their method, before them. The word brothers is his, and it makes the kinship one of conduct, not of blood or land. Then he draws the consequence for the Prophet ﷺ: fa-la yasuddannaka dhalik, so let that not turn you aside. A pattern that has a name cannot ambush anyone.",
            "bn": "তাবারী এ সারির একটা নাম দেন। তাঁর মতে তাদের এই অস্বীকার হলো বিগত জাতিগুলোর মধ্যে তাদের ভাইদের সুন্নাত, অর্থাৎ চলে আসা রীতি। সেসব জাতি আল্লাহর রাসূলদের মিথ্যা বলেছিল আর আল্লাহর সঙ্গে শরীক করেছিল। এটাই তাদের আগের লোকদের মিনহাজ, অর্থাৎ চলার পথ। 'ভাই' শব্দটা তাবারীর নিজের, আর তা আত্মীয়তাকে রক্ত বা ভূখণ্ডের নয়, আচরণের সম্পর্ক বানিয়ে দেয়। তারপর নবী ﷺ-এর জন্য তিনি সিদ্ধান্ত টানেন: ফালা ইয়াসুদ্দান্নাকা যালিক, এটা যেন আপনাকে পথ থেকে সরিয়ে না দেয়। যে ধারার নাম জানা, সে ধারা কাউকে অতর্কিতে ধরতে পারে না।"
          },
          {
            "en": "There is a second line implied in the first. If denial has a lineage, so does the patience of those who were denied. Nothing here makes any reader a prophet, and the verse is addressed to one man. But whoever holds to what is true and meets scorn for it may take from the verse that the scorn is not new, that it was met before by better people, and that it decided nothing about the truth then either.",
            "bn": "প্রথম সারির ভেতরেই আরেকটি সারির ইঙ্গিত আছে। অস্বীকারের যদি বংশধারা থাকে, তবে যাঁদের অস্বীকার করা হয়েছিল তাঁদের ধৈর্যেরও আছে। এখানে কোনো পাঠককে নবী বানানো হচ্ছে না, আয়াতের সম্বোধনও একজন মানুষের প্রতি। তবু যে কেউ সত্য আঁকড়ে ধরে বিদ্রূপের মুখে পড়েন, তিনি এ আয়াত থেকে এতটুকু নিতে পারেন: এই বিদ্রূপ নতুন নয়। তাঁর চেয়ে অনেক উত্তম মানুষেরা আগেই এর মুখোমুখি হয়েছেন। আর তখনও এ বিদ্রূপ সত্য সম্পর্কে কোনো কিছুর মীমাংসা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Refusers Named, Not the Refused",
          "bn": "নাম এসেছে প্রত্যাখ্যানকারীদের"
        },
        "p": [
          {
            "en": "Set this verse beside 35:4. Both open with the same words, wa-in yukadhdhibuka fa-qad, and if they deny you, then. In 35:4 the sentence goes on kudhdhibat rusulun min qablik, messengers before you were denied: the verb is passive and the messengers are its subject. In 22:42 the verb is active, kadhdhabat, and its subject is the peoples who did the denying, named one by one. The same comfort is told from two sides. There the Prophet ﷺ is shown his companions; here he is shown the record of his opponents' forerunners.",
            "bn": "এ আয়াতটি ৩৫:৪ আয়াতের পাশে রেখে দেখুন। দুটোই শুরু হয় একই শব্দে: ওয়া ইন ইউকাযযিবূকা ফাকাদ, তারা যদি আপনাকে মিথ্যা বলে, তবে। ৩৫:৪ আয়াতে বাক্যটি এগোয় এভাবে: কুযযিবাত রুসুলুম মিন কাবলিক, আপনার আগে রাসূলদের মিথ্যা বলা হয়েছে। সেখানে মিথ্যা বলার শিকার রাসূলরাই বাক্যের কেন্দ্রে। ২২:৪২ আয়াতে কাজটি করছে জাতিগুলো: কাযযাবাত, তারা মিথ্যা বলেছিল, আর একে একে তাদের নাম আসে। একই সান্ত্বনা দুই দিক থেকে বলা। সেখানে নবী ﷺ-কে দেখানো হয় তাঁর সঙ্গীদের, এখানে দেখানো হয় তাঁর বিরোধীদের পূর্বসূরিদের খতিয়ান।"
          },
          {
            "en": "The phrase kadhdhabat qablahum qawmu Nuh, before them the people of Nuh denied, opens a roll of nations again at 38:12 and at 50:12. Surat ash-Shu'ara gives each people its own verse: the people of Nuh denied the messengers (26:105), 'Ad denied the messengers (26:123), Thamud denied the messengers (26:141). Here the three are packed into the end of one short verse. Nuh's people are named after their prophet, while 'Ad and Thamud are named by their own names, as at-Tabari's paraphrase also gives them: the people of Nuh, and the people of 'Ad and Thamud.",
            "bn": "কাযযাবাত কাবলাহুম কাওমু নূহ, তাদের আগে নূহের সম্প্রদায় মিথ্যা বলেছিল: এই বাক্যাংশ দিয়ে ৩৮:১২ ও ৫০:১২ আয়াতেও জাতিগুলোর তালিকা শুরু হয়। সূরা আশ-শু'আরা প্রতিটি জাতিকে আলাদা আয়াত দিয়েছে: নূহের সম্প্রদায় রাসূলদের মিথ্যা বলেছিল (২৬:১০৫), ‘আদ রাসূলদের মিথ্যা বলেছিল (২৬:১২৩), সামূদ রাসূলদের মিথ্যা বলেছিল (২৬:১৪১)। এখানে তিনটি নাম একটি ছোট আয়াতের শেষ অংশে একসঙ্গে গাঁথা। নূহের জাতির পরিচয় তাদের নবীর নামে, অথচ ‘আদ আর সামূদ এসেছে নিজেদের নামে। তাবারীর ব্যাখ্যাতেও তাদের এভাবেই আনা হয়েছে: নূহের সম্প্রদায়, আর ‘আদ ও সামূদের সম্প্রদায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A List That Keeps Going",
          "bn": "যে তালিকা থামে না"
        },
        "p": [
          {
            "en": "The list does not stop at Thamud. The next verse adds two more peoples without a verb of its own: wa-qawmu Ibrahima wa-qawmu Lut, and the people of Ibrahim and the people of Lut (22:43). The verse after that carries the roll on to Madyan and to Musa, and only then says what followed the denial; that belongs to 22:44. The Muyassar reads 22:42 to 22:44 as one continuous sentence, and as-Sa'di comments on them together. The verse studied here holds its opening and its first three names.",
            "bn": "তালিকা সামূদে এসে থামে না। পরের আয়াত নিজস্ব কোনো ক্রিয়া ছাড়াই আরও দুটি জাতির নাম যোগ করে: ওয়া কাওমু ইবরাহীমা ওয়া কাওমু লূত, আর ইবরাহীমের সম্প্রদায় ও লূতের সম্প্রদায় (২২:৪৩)। তার পরের আয়াত তালিকাটিকে মাদইয়ান আর মূসা (আঃ) পর্যন্ত নিয়ে যায়, আর তখনই বলে অস্বীকারের পর কী ঘটেছিল। সে আলোচনা ২২:৪৪ আয়াতের। মুয়াসসার ২২:৪২ থেকে ২২:৪৪ পর্যন্ত পুরোটা একটানা এক বাক্য হিসেবে পড়ে, আর সা'দী তিনটি আয়াতের ব্যাখ্যা একসঙ্গে দেন। এখানে আমাদের আয়াতের ভাগে পড়েছে শুরুর কথাটি আর প্রথম তিনটি নাম।"
          },
          {
            "en": "Each name stands for a story the Qur'an tells at length elsewhere, and the verse only points to it. Nuh and his people: 11:25 to 11:49, and the whole of Surat Nuh. 'Ad and their brother Hud: 11:50 to 11:60, and 46:21 to 46:25. Thamud and their brother Salih: 11:61 to 11:68, and 91:11 to 91:15. A single name here works like a reference in a margin. Whoever knows the story hears all of it in one word; whoever does not is sent to find it.",
            "bn": "প্রতিটি নামের পেছনে একটি কাহিনি, যা কুরআন অন্য জায়গায় বিস্তারিত বলেছে। এ আয়াত শুধু সেদিকে ইশারা করে। নূহ (আঃ) ও তাঁর সম্প্রদায়: ১১:২৫ থেকে ১১:৪৯, আর পুরো সূরা নূহ। ‘আদ ও তাদের ভাই হূদ (আঃ): ১১:৫০ থেকে ১১:৬০, আর ৪৬:২১ থেকে ৪৬:২৫। সামূদ ও তাদের ভাই সালিহ (আঃ): ১১:৬১ থেকে ১১:৬৮, আর ৯১:১১ থেকে ৯১:১৫। এখানে একটি নাম যেন বইয়ের কিনারায় লেখা একটি সূত্র। যিনি কাহিনিটা জানেন, এক শব্দেই পুরোটা তাঁর মনে পড়ে যায়। আর যিনি জানেন না, তাঁকে তা খুঁজে পড়তে পাঠানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Until the Term",
          "bn": "নির্ধারিত সময় পর্যন্ত ধৈর্য"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the list into an example to follow. Prophets before you were denied, he writes, and they were patient until Allah destroyed those who denied, so take them as your model and be patient: fa-qtadi bihim wa-sbir. The Qur'an says the same of the messengers in 6:34: they were patient over being denied and harmed until Our help came to them. In both, the patience comes first and lasts for a while, and the help comes at the end of it, not at the start.",
            "bn": "কুরতুবী তালিকাটিকে অনুসরণযোগ্য দৃষ্টান্তে পরিণত করেন। তিনি লেখেন, আপনার আগের নবীদেরও মিথ্যা বলা হয়েছিল, আর তাঁরা ধৈর্য ধরেছিলেন যতক্ষণ না আল্লাহ মিথ্যা বলা লোকদের ধ্বংস করেছেন। অতএব তাঁদের অনুসরণ করুন আর ধৈর্য ধরুন: ফাকতাদি বিহিম ওয়াসবির। ৬:৩৪ আয়াতে কুরআনও রাসূলদের সম্পর্কে একই কথা বলে: তাঁদের মিথ্যা বলা হয়েছিল, কষ্ট দেওয়া হয়েছিল, আর তাঁরা ধৈর্য ধরেছিলেন, যতক্ষণ না আমার সাহায্য তাঁদের কাছে এসেছিল। দুই জায়গাতেই আগে ধৈর্য, আর তা চলে কিছুকাল। সাহায্য আসে তার শেষে, শুরুতে নয়।"
          },
          {
            "en": "At-Tabari sets out the order in full. Let the denial not turn you aside, he says, for the humiliating punishment lies ahead of them, and My help to you and your followers against them comes after that, just as My punishment came upon their forebears among the earlier nations after a respite, once their appointed terms were reached. The respite and the seizing are the subject of 22:44 and 22:48 and are not retold here. What 22:42 holds is the promise that the pattern has an ending.",
            "bn": "তাবারী পুরো ক্রমটা সাজিয়ে দেন। তিনি বলেন, এই অস্বীকার যেন আপনাকে পথ থেকে সরিয়ে না দেয়। কারণ লাঞ্ছনাকর শাস্তি তাদের সামনে অপেক্ষা করছে, আর তাদের বিরুদ্ধে আপনার ও আপনার অনুসারীদের প্রতি আমার সাহায্য আসবে তার পরে। ঠিক যেভাবে আগের জাতিগুলোর মধ্যে তাদের পূর্বপুরুষদের উপর আমার শাস্তি এসেছিল অবকাশের পর, যখন তাদের নির্ধারিত মেয়াদ পূর্ণ হয়েছিল। অবকাশ আর পাকড়াও ২২:৪৪ ও ২২:৪৮ আয়াতের বিষয়, তাই এখানে আবার বলা হলো না। ২২:৪২ আয়াতের ভাগে আছে এই প্রতিশ্রুতি: এ ধারার একটা শেষ আছে।"
          },
          {
            "en": "As-Sa'di draws the warning that the comfort carries for the other side. Let these deniers take a lesson from those peoples, he writes, lest what struck them strike these too, for they are no better than them, and no exemption has been written for them in the books Allah sent down. His wording recalls 54:43: are your disbelievers better than those, or do you have an exemption in the scriptures? The same verse that steadies the messenger tells his opponents that being later is no protection.",
            "bn": "সান্ত্বনার ভেতরে অপর পক্ষের জন্য যে সতর্কবাণী আছে, সা'দী তা বের করে আনেন। তিনি লেখেন, এই অস্বীকারকারীরা যেন ওই জাতিগুলো থেকে শিক্ষা নেয়, নইলে তাদের উপর যা এসেছিল, এদের উপরও তা আসতে পারে। কেননা এরা তাদের চেয়ে উত্তম নয়, আর আল্লাহর নাযিল করা কিতাবগুলোতে এদের জন্য কোনো দায়মুক্তিও লেখা হয়নি। তাঁর এ ভাষা মনে করিয়ে দেয় ৫৪:৪৩ আয়াত: তোমাদের কাফিররা কি ওদের চেয়ে উত্তম, নাকি কিতাবগুলোতে তোমাদের জন্য কোনো দায়মুক্তি আছে? যে আয়াত রাসূলকে স্থির রাখে, সে-ই তাঁর বিরোধীদের জানিয়ে দেয়, পরে আসাটা কোনো রক্ষাকবচ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Names From the Past Only",
          "bn": "নামগুলো শুধু অতীতের"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names peoples of the distant past and says of them what the Qur'an says: they denied their messengers. It describes what the text describes and licenses nothing against any living person or community. It gives no one the right to call a neighbour, a rival or a nation of today 'Ad or Thamud, and the deniers it has in view are those who opposed the Prophet ﷺ in his own time. Who stands where before Allah is His to judge, not ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সুদূর অতীতের কয়েকটি জাতির নাম নেয়, আর তাদের সম্পর্কে কুরআন যা বলে তা-ই বলে: তারা নিজেদের রাসূলদের মিথ্যা বলেছিল। আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু কুরআনের ভাষ্যে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, প্রতিপক্ষ বা আজকের কোনো জাতিকে ‘আদ বা সামূদ বলে ডাকার অধিকারও কাউকে দেয় না। আয়াতে যে অস্বীকারকারীদের কথা, তারা নবী ﷺ-এর নিজের যুগের বিরোধী। আল্লাহর কাছে কে কোথায় দাঁড়িয়ে, তার বিচার তাঁর, আমাদের নয়।"
          },
          {
            "en": "What the verse leaves with the reader is a comfort and a question. The comfort: when something true is refused, the refusal is old and proves nothing against it, and patience has walked this road before. The question is harder. The list is a list of people who heard the truth with its proofs and turned it away. Before taking comfort as the one refused, it is worth asking where I stand when a truth reaches me and accepting it would cost me something.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় একটি সান্ত্বনা আর একটি প্রশ্ন। সান্ত্বনাটা হলো: সত্য কোনো কথা কেউ না মানলে, সেই প্রত্যাখ্যান পুরোনো ব্যাপার, তা সত্যকে মিথ্যা প্রমাণ করে না, আর এ পথে ধৈর্য আগেও হেঁটেছে। প্রশ্নটা কঠিন। তালিকাটা এমন মানুষদের, যারা প্রমাণসহ সত্য শুনেছিল, তারপর ফিরিয়ে দিয়েছিল। প্রত্যাখ্যাতের আসনে বসে সান্ত্বনা নেওয়ার আগে নিজেকে জিজ্ঞেস করা ভালো: কোনো সত্য যখন আমার কাছে আসে, আর তা মানতে গেলে আমার কিছু হারাতে হয়, তখন আমি কোন দিকে দাঁড়াই?"
          }
        ]
      }
    ]
  },
  "22:44": {
    "sections": [
      {
        "h": {
          "en": "Madyan Closes the Roll",
          "bn": "মাদইয়ানে এসে তালিকা শেষ"
        },
        "p": [
          {
            "en": "Wa-ashabu Madyana, wa-kudhdhiba Musa, fa-amlaytu lil-kafirina thumma akhadhtuhum, fa-kayfa kana nakir: and the people of Madyan; and Musa was denied; so I gave the disbelievers respite, then I seized them, and how was My nakir! The sentence began two verses earlier. Verse 22:42 opened with and if they deny you, naming the people of Nuh (AS), Ad and Thamud; 22:43 added the people of Ibrahim (AS) and of Lut (AS). Those verses carry the consolation; this verse closes the roll and gives the outcome.",
            "bn": "ওয়া আসহাবু মাদইয়ানা, ওয়া কুযযিবা মূসা, ফা-আমলাইতু লিল-কাফিরীনা সুম্মা আখাযতুহুম, ফা-কাইফা কানা নাকীর: আর মাদইয়ানবাসীরাও; আর মূসাকে অস্বীকার করা হয়েছিল; তখন আমি কাফিরদের অবকাশ দিলাম, তারপর তাদের পাকড়াও করলাম, তো কেমন ছিল আমার নাকীর! বাক্যটা শুরু হয়েছিল দুই আয়াত আগে। ২২:৪২ আয়াত খুলেছিল এই কথায়: তারা যদি তোমাকে অস্বীকার করে। সেখানে নাম এসেছে নূহ (আঃ)-এর কওম, আদ ও সামূদের। ২২:৪৩ আয়াত যোগ করেছে ইবরাহীম (আঃ) ও লূত (আঃ)-এর কওমকে। সান্ত্বনার কথা ওই আয়াতগুলোর। এ আয়াত তালিকাটা শেষ করে, আর জানিয়ে দেয় পরিণাম কী হয়েছিল।"
          },
          {
            "en": "At-Tabari identifies the people of Madyan as the people of Shu'ayb (AS) and sums up the list: each of these peoples denied its messengers. As-Sa'di, commenting on 22:42 to 22:44 as a group, also glosses Madyan as Shu'ayb's people and frames the passage as Allah telling His Prophet ﷺ: if these idolaters deny you, you are not the first messenger denied, nor are they the first nation to deny its messenger. The Muyassar, grouping 22:43 with 22:44, calls Madyan those who denied Shu'ayb.",
            "bn": "তাবারী জানান, মাদইয়ানবাসী হল শুআইব (আঃ)-এর কওম। তারপর পুরো তালিকাটা তিনি সংক্ষেপে গুটিয়ে আনেন: এরা প্রত্যেকে নিজ নিজ রাসূলকে অস্বীকার করেছিল। সা'দী ২২:৪২ থেকে ২২:৪৪ পর্যন্ত একসঙ্গে ব্যাখ্যা করেন। তিনিও মাদইয়ান বলতে শুআইবের কওম বোঝান। তাঁর ভাষ্যে পুরো অংশটা আল্লাহর পক্ষ থেকে তাঁর নবী ﷺ-কে বলা কথা: এই মুশরিকরা যদি তোমাকে অস্বীকার করে, তবে তুমি প্রথম রাসূল নও যাঁকে অস্বীকার করা হল, আর তারাও প্রথম জাতি নয় যারা নিজেদের রাসূলকে অস্বীকার করল। মুয়াসসার ২২:৪৩ ও ২২:৪৪ একসঙ্গে ধরে, আর মাদইয়ানবাসীর পরিচয় দেয় শুআইবকে অস্বীকারকারী হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Turned Passive",
          "bn": "কর্মবাচ্যে ঘুরে যাওয়া ক্রিয়া"
        },
        "p": [
          {
            "en": "Read the list again and an entry breaks the pattern. Every earlier name is a people standing as the subject of kadhdhabat, they denied: Nuh's people, Ad, Thamud, Ibrahim's people, Lut's people, Madyan. The verse does not go on with wa-qawmu Musa, and the people of Musa. It repeats the verb in the passive, kudhdhiba, was denied, and names Musa (AS) as the person refused. At-Tabari and al-Qurtubi both stop on this change and explain it.",
            "bn": "তালিকাটা আবার পড়লে দেখা যায়, একটি জায়গায় ধারা ভেঙে গেছে। আগের প্রতিটি নাম একেকটি কওম, আর তারাই কাযযাবাত ক্রিয়ার কর্তা, অর্থাৎ তারা অস্বীকার করেছিল: নূহের কওম, আদ, সামূদ, ইবরাহীমের কওম, লূতের কওম, মাদইয়ানবাসী। এরপর আয়াত বলে না ওয়া কওমু মূসা, অর্থাৎ মূসার কওম। ক্রিয়াটা আবার আসে, তবে কর্মবাচ্যে: কুযযিবা, অস্বীকার করা হয়েছিল। আর মূসা (আঃ) বসেন প্রত্যাখ্যাত ব্যক্তির জায়গায়। তাবারী ও কুরতুবী দুজনেই এই বদলে থেমে তার কারণ ব্যাখ্যা করেছেন।"
          },
          {
            "en": "At-Tabari gives the reason in his own voice: it did not say and the people of Musa, because his people are the Children of Israel, who answered his call and did not deny him; only Pharaoh and his people from the Copts denied him. Al-Qurtubi says the same more briefly: Pharaoh and his people denied him, while the Children of Israel did not, and that is why it was not joined to what came before as and the people of Musa.",
            "bn": "তাবারী কারণটা বলেন নিজের ভাষ্য হিসেবে। এখানে মূসার কওম বলা হয়নি, কেননা মূসার কওম হল বনী ইসরাঈল। তারা তাঁর ডাকে সাড়া দিয়েছিল, তাঁকে অস্বীকার করেনি। তাঁকে অস্বীকার করেছিল কেবল ফিরআউন আর কিবতীদের মধ্য থেকে তার লোকজন। কুরতুবী একই কথা বলেন আরও সংক্ষেপে: ফিরআউন ও তার লোকেরা তাঁকে অস্বীকার করেছিল। আর বনী ইসরাঈল তাঁকে অস্বীকার করেনি। এ কারণেই আগের নামগুলোর সঙ্গে জুড়ে মূসার কওম বলা হয়নি।"
          },
          {
            "en": "At-Tabari then records a second explanation, introduced with wa-qad qila, it has been said: the wording came this way because Musa was born among them, as the Prophet ﷺ was born among the people of Makka. He sets it down without weighing or expanding it; the first reason is the reading he states as his own. Al-Qurtubi gives only that first reason. The Muyassar, without discussing the grammar, puts the plain sense into its paraphrase: Pharaoh and his people denied Musa.",
            "bn": "এরপর তাবারী আরেকটি ব্যাখ্যা উল্লেখ করেন, ওয়া কাদ কীলা দিয়ে, অর্থাৎ বলা হয়েছে: শব্দগুলো এভাবে এসেছে, কারণ মূসা তাদের মধ্যেই জন্মেছিলেন, যেমন নবী ﷺ জন্মেছিলেন মক্কাবাসীদের মধ্যে। তাবারী কথাটা শুধু উল্লেখ করেন। একে যাচাই করেন না, বিস্তারও করেন না। নিজের মত হিসেবে তিনি বলেছেন প্রথম কারণটাই। কুরতুবী কেবল সেই প্রথম কারণ দেন। মুয়াসসার ব্যাকরণের আলোচনায় যায় না, তবে তার ব্যাখ্যায় সরল অর্থটা বসিয়ে দেয়: ফিরআউন ও তার লোকেরা মূসাকে অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Respite for Every Name",
          "bn": "সব নামের জন্য একই অবকাশ"
        },
        "p": [
          {
            "en": "Lil-kafirin, to the disbelievers, reaches wider than the passive clause before it. At-Tabari glosses it as the people of disbelief in Allah from these nations. The Muyassar: I did not hasten these nations with punishment but gave them time, then I seized each of them. As-Sa'di glosses the disbelievers as those who denied, and Ibn Kathir's abridged English commentary adds that they denied despite all the clear signs and evidence the messengers brought. The respite and the seizure cover every name on the roll, six peoples and a king's court gathered under a single word.",
            "bn": "লিল-কাফিরীন, কাফিরদের জন্য: শব্দটা আগের কর্মবাচ্য বাক্যের চেয়ে অনেক বড় পরিসর ধরে। তাবারীর ব্যাখ্যায় এর অর্থ এই জাতিগুলোর মধ্যে যারা আল্লাহকে অস্বীকার করেছিল। মুয়াসসার বলে: এই জাতিগুলোকে আমি তাড়াতাড়ি শাস্তি দিইনি, বরং সময় দিয়েছি, তারপর প্রত্যেককে পাকড়াও করেছি। সা'দী কাফিরদের অর্থ করেন অস্বীকারকারীরা। আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর যোগ করে, রাসূলেরা যে সব স্পষ্ট নিদর্শন ও প্রমাণ এনেছিলেন, তা সত্ত্বেও তারা অস্বীকার করেছিল। তাই অবকাশ আর পাকড়াও তালিকার প্রতিটি নামের উপর প্রযোজ্য, নূহের কওম থেকে ফিরআউন ও তার লোকজন পর্যন্ত। ছয়টি জাতি আর এক রাজার দরবার, সবাইকে আয়াত একটি শব্দের নিচে জড়ো করেছে।"
          },
          {
            "en": "The speaker changes with it. The roll was told about others: they denied, he was denied. Now Allah speaks of Himself as I, three times in a few words: amlaytu, I gave respite; akhadhtuhum, I seized them; nakiri, My nakir. At-Tabari makes the address explicit at the last phrase, turning it to the Prophet ﷺ: so look, O Muhammad. The history of the deniers has become His own account of what He did with them.",
            "bn": "সঙ্গে বদলে যায় বক্তার স্বরও। তালিকাটা বলা হয়েছিল অন্যদের বিবরণ হিসেবে: তারা অস্বীকার করল, তাঁকে অস্বীকার করা হল। এবার আল্লাহ নিজের কথা বলেন 'আমি' বলে, অল্প কয়েকটি শব্দে তিনবার: আমলাইতু, আমি অবকাশ দিলাম; আখাযতুহুম, আমি তাদের পাকড়াও করলাম; নাকীরি, আমার নাকীর। শেষ শব্দে পৌঁছে তাবারী সম্বোধনটা খুলে বলেন, নবী ﷺ-কে উদ্দেশ করে: অতএব দেখো, হে মুহাম্মাদ। অস্বীকারকারীদের ইতিহাস এখানে হয়ে উঠেছে তাঁর নিজের বিবরণ: তাদের সঙ্গে তিনি কী করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Time Was Used For",
          "bn": "সময় পেয়ে তারা যা করল"
        },
        "p": [
          {
            "en": "Fa-amlaytu, so I gave respite. The glosses are near synonyms. Ibn Kathir: I granted them time and deferred them. Al-Baghawi: I granted them time and deferred their punishment. Al-Qurtubi: I put the punishment off from them. At-Tabari: I granted time to the people of disbelief and did not hasten vengeance and punishment upon them. The Muyassar agrees. Each gloss describes a delay that Allah chose; none suggests an oversight, or that the refusal went unseen.",
            "bn": "ফা-আমলাইতু, তখন আমি অবকাশ দিলাম। তাফসীরকারেরা ক্রিয়াটার ব্যাখ্যা দেন কাছাকাছি অর্থের শব্দে। ইবন কাসীর: আমি তাদের সময় দিলাম, পিছিয়ে রাখলাম। বাগাভী: আমি তাদের সময় দিলাম, তাদের শাস্তি পিছিয়ে দিলাম। কুরতুবী: আমি তাদের থেকে শাস্তি সরিয়ে রাখলাম। তাবারী: কুফরকারীদের আমি সময় দিলাম, তাদের উপর প্রতিশোধ ও শাস্তি তাড়াতাড়ি নামাইনি। মুয়াসসারও একই কথা বলে। প্রতিটি ব্যাখ্যাই এমন দেরির কথা বলে, যা আল্লাহ নিজে বেছে নিয়েছিলেন। কোনোটিই বলে না যে কিছু নজর এড়িয়ে গিয়েছিল বা প্রত্যাখ্যানটা অদেখা থেকে গিয়েছিল।"
          },
          {
            "en": "As-Sa'di goes one step further and says what the deniers did with that time. I did not hasten their punishment, he writes, but gave them respite, until they carried on wandering blindly in their transgression and kept increasing in their disbelief and evil. In his reading the respite was not wasted on them by accident. It became the space in which the refusal grew. The time that could have been used to turn back was used to go further in the same direction. Verse 22:48 later applies the same pair of verbs, respite and then seizure, to towns left uncounted.",
            "bn": "সা'দী আরও এক ধাপ এগিয়ে বলেন, অস্বীকারকারীরা সেই সময় দিয়ে কী করেছিল। তাঁর ভাষায়: আমি তাদের শাস্তি তাড়াতাড়ি দিইনি, বরং অবকাশ দিয়েছি। আর এর মধ্যে তারা নিজেদের সীমালঙ্ঘনে অন্ধের মতো ঘুরপাক খেতে থাকল, কুফর আর মন্দে বাড়তেই থাকল। তাঁর পাঠে অবকাশটা হঠাৎ করে নষ্ট হয়নি। বরং ওই সময়টুকুর ভেতরেই প্রত্যাখ্যান আরও বেড়ে উঠেছিল। যে সময় ফিরে আসার কাজে লাগতে পারত, তা খরচ হয়েছিল একই পথে আরও দূরে যেতে। পরে ২২:৪৮ আয়াত একই জোড়া ক্রিয়া, প্রথমে অবকাশ তারপর পাকড়াও, অগণিত জনপদের ক্ষেত্রে ব্যবহার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grip That Followed",
          "bn": "অবকাশের পরে পাকড়াও"
        },
        "p": [
          {
            "en": "Thumma akhadhtuhum, then I seized them. At-Tabari: then I brought the punishment down on them after the respite. Al-Baghawi and al-Qurtubi gloss it in a word: I punished them. As-Sa'di adds how: with punishment, akhdha 'azizin muqtadir, the seizing of the Mighty, the Able. Those three words are the Qur'an's own, from 54:42, where they describe the seizing of Pharaoh's people after they denied all Allah's signs; as-Sa'di borrows them for every people on this roll.",
            "bn": "সুম্মা আখাযতুহুম, তারপর আমি তাদের পাকড়াও করলাম। তাবারী: অবকাশের পর আমি তাদের উপর শাস্তি নামিয়ে দিলাম। বাগাভী ও কুরতুবী ছোট্ট কথায় ব্যাখ্যা করেন: আমি তাদের শাস্তি দিলাম। সা'দী বলেন কীভাবে: শাস্তি দিয়ে, আখযা আযীযিন মুকতাদির, অর্থাৎ পরাক্রমশালী, সর্বশক্তিমানের পাকড়াও। এই তিনটি শব্দ কুরআনেরই, ৫৪:৪২ আয়াত থেকে নেওয়া। সেখানে শব্দগুলো এসেছে ফিরআউনের লোকজনের পাকড়াওয়ের বর্ণনায়, যারা আল্লাহর সব নিদর্শন অস্বীকার করেছিল। সা'দী সেই বাক্যাংশ ধার করে এই তালিকার প্রতিটি জাতির পরিণাম বোঝান।"
          },
          {
            "en": "He then lists the forms it took: some He drowned, some the Cry took, some the barren wind destroyed, some the earth swallowed, and on some He sent the punishment of the Day of the Canopy, a phrase the Qur'an uses in 26:189. He does not pair each fate with a name here, and this article does not pair them for him. His list shows a single verb, I seized them, covering endings as different as water, sound, wind and earth.",
            "bn": "এরপর তিনি পাকড়াওয়ের রূপগুলো গুনে দেখান: কাউকে তিনি ডুবিয়ে দিয়েছেন, কাউকে ধরেছে বিকট আওয়াজ, কাউকে ধ্বংস করেছে বন্ধ্যা বাতাস, কাউকে মাটি গিলে নিয়েছে, আর কারও উপর পাঠিয়েছেন ছায়ার দিনের শাস্তি। এই শেষ কথাটা কুরআন ২৬:১৮৯ আয়াতে ব্যবহার করেছে। এ আলোচনায় সা'দী কোন পরিণাম কোন জাতির, তা মিলিয়ে দেননি, আর এই প্রবন্ধও তাঁর হয়ে মেলাচ্ছে না। তাঁর তালিকা যা দেখায় তা হল, আমি তাদের পাকড়াও করলাম, এই একটি ক্রিয়ার ভেতরে ধরা আছে পানি, শব্দ, বাতাস আর মাটির মতো এত ভিন্ন ভিন্ন পরিণতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Disapproval and Reversal",
          "bn": "অসন্তোষ ও পালাবদল"
        },
        "p": [
          {
            "en": "Fa-kayfa kana nakir: and how was My nakir? The word has two shades, and the commentators lean to either. Ibn Kathir: how was My inkar, My disapproval, against them, and My punishing of them. Al-Baghawi: how I disapproved of their denial, through punishment and destruction; by this, he adds, Allah warns whoever opposes and denies the Prophet ﷺ. As-Sa'di: My disapproval of their disbelief and denial, the severest of punishments and the most dreadful of exemplary penalties.",
            "bn": "ফা-কাইফা কানা নাকীর: তো কেমন ছিল আমার নাকীর? শব্দটার দুটি রং আছে, আর তাফসীরকারেরা এই দুই দিকে ভাগ হয়েছেন। ইবন কাসীর: তাদের বিরুদ্ধে আমার ইনকার, অর্থাৎ অসন্তোষ, আর তাদের প্রতি আমার শাস্তি কেমন ছিল। বাগাভী: আমার ইনকার, মানে তারা যে অস্বীকার করেছিল, শাস্তি আর ধ্বংস দিয়ে আমি তার প্রতি কীভাবে অসন্তোষ জানালাম। তিনি যোগ করেন, এ দিয়ে আল্লাহ সতর্ক করেন নবী ﷺ-এর বিরোধিতাকারী ও তাঁকে অস্বীকারকারীদের। সা'দী: তাদের কুফর আর অস্বীকারের প্রতি আমার অসন্তোষ, যা ছিল সবচেয়ে কঠিন শাস্তি, সবচেয়ে ভয়াবহ দৃষ্টান্তমূলক সাজা।"
          },
          {
            "en": "At-Tabari and al-Qurtubi read the word as change. At-Tabari: look, O Muhammad, how I changed the blessing they were in and turned from the kindness I had shown them. Did I not exchange their great numbers for few, their life for death and destruction, their flourishing land for ruin? Al-Qurtubi calls it a question meaning change: how I changed their blessings into punishment and destruction. He cites the lexicographer al-Jawhari: nakir and inkar are the changing of the munkar, what is wrong.",
            "bn": "তাবারী ও কুরতুবী শব্দটা পড়েন পরিবর্তন অর্থে। তাবারী: দেখো, হে মুহাম্মাদ, তারা যে নিয়ামতের মধ্যে ছিল, আমি তা কেমন বদলে দিলাম, তাদের প্রতি যে দয়া দেখাতাম, তা থেকে কেমন মুখ ফিরিয়ে নিলাম। আমি কি তাদের সংখ্যার প্রাচুর্যকে স্বল্পতায়, জীবনকে মৃত্যু ও ধ্বংসে, আর আবাদ জনপদকে বিরানে বদলে দিইনি? কুরতুবী বলেন, বাক্যটা প্রশ্নের আকারে এসেছে, অর্থ পরিবর্তন: দেখো, তারা যে নিয়ামতে ছিল, আমি তা কীভাবে শাস্তি আর ধ্বংসে বদলে দিলাম। এর সমর্থনে তিনি আনেন অভিধানবিদ জাওহারীর কথা: নাকীর আর ইনকার মানে মুনকার, অর্থাৎ অন্যায়কে বদলে দেওয়া।"
          },
          {
            "en": "The two sides do not collide, and the Muyassar holds both in a single sentence: how was My disapproval of their disbelief and denial, and My replacing of their blessing with punishment and destruction? Disapproval names the judgment; change names what the judgment did to their world. Both start from a refusal that was seen in full, and both end in a blessing that did not last.",
            "bn": "দুই পক্ষের মধ্যে সংঘাত নেই। মুয়াসসার দুটোকে এক বাক্যে ধরে রাখে: তাদের কুফর আর অস্বীকারের প্রতি আমার অসন্তোষ, আর তাদের নিয়ামতকে শাস্তি ও ধ্বংসে বদলে দেওয়া, কেমন ছিল? অসন্তোষ বলে রায়ের কথা। পরিবর্তন বলে, সেই রায় তাদের দুনিয়াকে কী করেছিল। দুটোরই শুরু একই জায়গা থেকে, এমন এক প্রত্যাখ্যান যা পুরোপুরি দেখা হয়েছিল। আর দুটোরই শেষ একই জায়গায়, এমন এক নিয়ামতে যা টিকে থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite on the Prophet's Tongue",
          "bn": "রাসূলের ﷺ মুখে অবকাশের কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith to this verse, saying it is in the two Sahihs from Abu Musa. Al-Bukhari records it (4686): \"Narrated Abu Musa: Allah's Messenger (ﷺ) said, 'Allah gives respite to the oppressor, but when He takes him over, He never releases him.' Then he recited:-- 'Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: Painful indeed, and severe is His seizure.' (11:102)\" Muslim records it as well (2583), through the same Abu Mu'awiya and Burayd from Abu Burda.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে একটি হাদীস যুক্ত করেন, আর বলেন তা আবূ মূসা (রাঃ) থেকে দুই সহীহ গ্রন্থে আছে। বুখারী তা বর্ণনা করেছেন (৪৬৮৬): \"আবূ মূসা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন, তখন আর ছাড়েন না। তারপর তিনি তিলাওয়াত করলেন: এরকমই তোমার রবের পাকড়াও, যখন তিনি জনপদগুলোকে পাকড়াও করেন তাদের অন্যায়ে লিপ্ত থাকা অবস্থায়। নিশ্চয়ই তাঁর পাকড়াও যন্ত্রণাদায়ক, কঠিন। (১১:১০২)\" (আমাদের অনুবাদ) মুসলিমও হাদীসটি বর্ণনা করেছেন (২৫৮৩), একই আবূ মুআবিয়া ও বুরাইদ থেকে, আবূ বুরদার সূত্রে।"
          },
          {
            "en": "The Prophet's ﷺ word yumli is the verb of amlaytu in this verse, and 11:102, which he recited, joins the seizing to wrong still in progress. The hadith carries both halves of 22:44: time is granted, and when the seizing comes there is no slipping out of it. Neither half cancels the other. Read beside the roll of peoples, it turns their history into a rule about how Allah deals with wrong.",
            "bn": "অবকাশ দেওয়ার জন্য রাসূল ﷺ যে শব্দ বলেছেন, ইউমলী, এই আয়াতের আমলাইতু সেই একই ক্রিয়া। আর তিনি যে আয়াত তিলাওয়াত করেছেন, ১১:১০২, তা পাকড়াওকে জুড়ে দেয় চলমান অন্যায়ের সঙ্গে। তাই হাদীসটি ২২:৪৪-এর দুই অংশই বহন করে: সময় দেওয়া হয়, আর পাকড়াও যখন আসে, তখন তা থেকে আর ফসকে যাওয়া যায় না। কোনো অংশ অন্যটিকে বাতিল করে না। জাতিগুলোর তালিকার পাশে রেখে পড়লে হাদীসটি তাদের ইতিহাসকে অন্যায়ের ব্যাপারে আল্লাহর আচরণের এক নিয়মে পরিণত করে।"
          },
          {
            "en": "Ibn Kathir also relays, from some of the early generations whom he does not name, an estimate of the years that passed between Pharaoh's claim in 79:24, I am your lord, the most high, and his destruction. He gives no source or chain for it, and nothing here rests on the figure. The verse itself sets no length for any respite on its roll. What it fixes is the sequence, and the hadith confirms that sequence from the Prophet ﷺ himself.",
            "bn": "ইবন কাসীর আরও উল্লেখ করেন, পূর্বসূরিদের কেউ কেউ, যাঁদের নাম তিনি বলেননি, ফিরআউনের দাবি আর তার ধ্বংসের মাঝে কত বছর কেটেছিল তার একটা হিসাব দিয়েছেন। দাবিটা ৭৯:২৪ আয়াতে: আমিই তোমাদের সর্বোচ্চ রব। এই হিসাবের কোনো উৎস বা সনদ তিনি দেননি, আর এখানে কোনো কথা সেই সংখ্যার উপর দাঁড়িয়ে নেই। আয়াত নিজেও তার তালিকার কোনো অবকাশের মেয়াদ বলে না। আয়াত যা নির্দিষ্ট করে তা হল ক্রম, আর হাদীসটি সেই ক্রমকে নিশ্চিত করে রাসূল ﷺ-এর নিজের মুখ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Kept, Not a Map",
          "bn": "পূর্ণ হওয়া ওয়াদা, মানচিত্র নয়"
        },
        "p": [
          {
            "en": "At-Tabari closes with the verse's purpose for its first hearer. So will I do with those of Quraysh who deny you, Allah says in his paraphrase: even if I give them respite until their appointed terms, I will fulfil My promise to you concerning them, as I fulfilled My promise to others of My messengers concerning their nations; I destroyed those nations and saved the messengers from among them. Al-Qurtubi says the same in one line: so will I do with the deniers from Quraysh.",
            "bn": "আয়াতটি প্রথম যাঁকে শোনানো হয়েছিল, তাঁর জন্য এর উদ্দেশ্য কী, তা দিয়ে তাবারী শেষ করেন। তাঁর ব্যাখ্যায় আল্লাহ বলছেন: কুরাইশের যারা তোমাকে অস্বীকার করে, তাদের সঙ্গেও আমি এমনই করব। তাদের নির্ধারিত মেয়াদ পর্যন্ত অবকাশ দিলেও তাদের ব্যাপারে তোমাকে দেওয়া ওয়াদা আমি পূর্ণ করব, যেমন আমার অন্য রাসূলদের তাঁদের জাতির ব্যাপারে দেওয়া ওয়াদা পূর্ণ করেছি। সেই জাতিগুলোকে ধ্বংস করেছি, আর রাসূলদের তাদের মাঝখান থেকে উদ্ধার করেছি। কুরতুবী একই কথা বলেন এক বাক্যে: কুরাইশের অস্বীকারকারীদের সঙ্গেও আমি এমনই করব।"
          },
          {
            "en": "As-Sa'di turns the verse into a warning for the deniers of the Prophet's ﷺ own time: let them take a lesson from those peoples, lest what struck them strike these, for they are no better than them, and no immunity has been written for them in the revealed books. His wording echoes 54:43. At-Tabari, al-Qurtubi and as-Sa'di all apply the verse to the Prophet's ﷺ opponents in his own lifetime, within a promise that Allah kept, and that is where this article leaves it.",
            "bn": "সা'দী আয়াতটিকে নবী ﷺ-এর সমকালীন অস্বীকারকারীদের জন্য সতর্কবাণী বানান: ওই জাতিগুলো থেকে তারা শিক্ষা নিক, পাছে তাদের উপর যা এসেছিল তা এদের উপরও আসে। কেননা এরা তাদের চেয়ে ভালো নয়, আর আল্লাহর নাযিল করা কিতাবগুলোতে এদের জন্য কোনো দায়মুক্তিও লেখা হয়নি। তাঁর কথায় ৫৪:৪৩ আয়াতের প্রতিধ্বনি শোনা যায়। তাবারী, কুরতুবী ও সা'দী তিনজনই আয়াতটি প্রয়োগ করেছেন নবী ﷺ-এর জীবদ্দশার বিরোধীদের উপর, এমন এক ওয়াদার প্রসঙ্গে যা আল্লাহ পূর্ণ করেছেন। এই প্রবন্ধও আয়াতটিকে সেখানেই রাখছে।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of the people of Madyan, of Pharaoh and his people, and of those it calls the disbelievers, and of what Allah did to them. It describes what the text describes. It licenses nothing against any living person or community: not against those who live today where Madyan or Pharaoh's land once lay, and not against anyone a reader might be tempted to call a disbeliever. The seizing in this verse belongs to Allah, who speaks in it as I; no human being is handed it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলে মাদইয়ানবাসীর কথা, ফিরআউন ও তার লোকজনের কথা, আর যাদের সে কাফির বলেছে তাদের কথা, এবং আল্লাহ তাদের সঙ্গে কী করেছিলেন সেই কথা। পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। মাদইয়ান বা ফিরআউনের দেশ যেখানে ছিল, আজ সেখানে যারা থাকে তাদের বিরুদ্ধেও নয়। পাঠকের মন যাকে কাফির বলে চিহ্নিত করতে চায়, তার বিরুদ্ধেও নয়। এ আয়াতের পাকড়াও কেবল তাঁর, যিনি 'আমি' বলে কথা বলছেন। কোনো মানুষের হাতে তা তুলে দেওয়া হয়নি।"
          },
          {
            "en": "What the verse does hand the reader is a way to read quiet in his own life. A wrong that has brought no consequence yet has not been approved; as-Sa'di's gloss shows how a respite can be spent going further in the same direction. The time between amlaytu and akhadhtu is the time in which turning back is still possible. The question the verse leaves is not about Madyan or Pharaoh but about the reader: what is being done with the time already given.",
            "bn": "আয়াত পাঠকের হাতে যা দেয়, তা হল নিজের জীবনের নীরবতা পড়ার একটা উপায়। যে অন্যায়ের এখনো কোনো পরিণাম আসেনি, তা অনুমোদন পেয়ে যায়নি। সা'দীর ব্যাখ্যা দেখায়, অবকাশের সময়টা কীভাবে একই পথে আরও দূরে যেতে খরচ হয়ে যেতে পারে। আমলাইতু আর আখাযতু, এই দুইয়ের মাঝের সময়টাই ফিরে আসার সময়। আয়াত যে প্রশ্ন রেখে যায়, তা মাদইয়ান বা ফিরআউনকে নিয়ে নয়, পাঠককে নিয়ে: যে সময় ইতিমধ্যে দেওয়া হয়েছে, তা দিয়ে কী করা হচ্ছে?"
          }
        ]
      }
    ]
  },
  "22:45": {
    "sections": [
      {
        "h": {
          "en": "Counting Left Open",
          "bn": "খোলা রাখা গণনা"
        },
        "p": [
          {
            "en": "Fa-ka-ayyin min qaryatin ahlaknaha wa-hiya zalimah: and how many a town We destroyed while it was doing wrong. Ibn Kathir, as-Sa'di and al-Baghawi all gloss ka-ayyin with kam, how many, and al-Qurtubi refers the reader back to his discussion of the word in Al Imran. The verses just before it ended a list of names: the people of Nuh (AS), Ad, Thamud, the people of Ibrahim (AS) and of Lut (AS), the dwellers of Madyan, and the denial of Musa (AS). Here the names stop and the count opens. The verse gives no number and names no town.",
            "bn": "ফাকাআইয়িন মিন কারইয়াতিন আহলাকনাহা ওয়া হিয়া যালিমাহ: আর কত জনপদ আমি ধ্বংস করেছি, যখন তা জুলুমে লিপ্ত ছিল। ইবন কাসীর, সা'দী আর বাগাভী তিনজনই কাআইয়িন শব্দের অর্থ দেন কাম, অর্থাৎ কত। কুরতুবী পাঠককে ফেরত পাঠান সূরা আলে ইমরানে, যেখানে শব্দটি নিয়ে তিনি আগেই আলোচনা করেছেন। ঠিক আগের আয়াতগুলো শেষ হয়েছে নামের এক তালিকায়: নূহ (আঃ)-এর সম্প্রদায়, আদ, সামূদ, ইবরাহীম (আঃ) ও লূত (আঃ)-এর সম্প্রদায়, মাদইয়ানবাসী, আর মূসা (আঃ)-কেও অস্বীকার করা হয়েছিল। এখানে এসে নাম থেমে যায়, গণনা খুলে যায়। আয়াত কোনো সংখ্যা দেয় না, কোনো জনপদের নামও বলে না।"
          },
          {
            "en": "At-Tabari hears the verse addressed to the Prophet ﷺ: and how many, O Muhammad, a town whose people I destroyed while they were doing wrong. He and al-Qurtubi both read the town as its people; al-Qurtubi glosses We destroyed it as We destroyed its people. As-Sa'di says what the destruction was: severe punishment and disgrace in this world.",
            "bn": "তাবারী আয়াতটিকে শোনেন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে: হে মুহাম্মাদ, কত জনপদের অধিবাসীদের আমি ধ্বংস করেছি, যখন তারা জুলুম করছিল। তিনি ও কুরতুবী দুজনেই জনপদ বলতে বোঝেন তার মানুষদের। কুরতুবীর ব্যাখ্যায় আমি তাকে ধ্বংস করেছি মানে আমি তার অধিবাসীদের ধ্বংস করেছি। ধ্বংসটা কেমন ছিল, সা'দী তা বলে দেন: কঠিন আযাব আর দুনিয়ার লাঞ্ছনা।"
          },
          {
            "en": "The clause wa-hiya zalimah, while it was doing wrong, comes before any ruin is described, and each commentator names the wrong. Ibn Kathir: denying its messenger. At-Tabari: worshipping someone other than Him who alone should be worshipped, and disobeying Him whom they should not disobey. Al-Qurtubi: through disbelief. As-Sa'di: through its disbelief in Allah and its denial of His messengers, and he adds that Our punishment of it was no wrong on Our part. The Muyassar speaks of towns doing wrong through their disbelief.",
            "bn": "ওয়া হিয়া যালিমাহ, অর্থাৎ যখন তা জুলুম করছিল। ধ্বংসের কোনো বর্ণনা আসার আগেই এ অংশটি আসে, আর প্রত্যেক তাফসীরকার জুলুমটার নাম বলে দেন। ইবন কাসীরের মতে, নিজের রাসূলকে মিথ্যা বলা। তাবারীর মতে, যাঁর ইবাদত করা উচিত তাঁকে ছেড়ে অন্যের ইবাদত করা, আর যাঁর নাফরমানি করা উচিত নয় তাঁর নাফরমানি করা। কুরতুবীর মতে, কুফর। সা'দীর মতে, আল্লাহর সঙ্গে কুফর আর তাঁর রাসূলদের অস্বীকার। তিনি আরও বলেন, তাদের আমি যে শাস্তি দিয়েছি তা আমার দিক থেকে কোনো জুলুম ছিল না। মুয়াসসার বলে, জনপদগুলো জুলুম করেছিল কুফরের মাধ্যমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fallen on Its Own Roofs",
          "bn": "নিজের ছাদের উপর ধসে পড়া"
        },
        "p": [
          {
            "en": "Fa-hiya khawiyatun 'ala 'urushiha: so it lies fallen on its roofs. At-Tabari unfolds the phrase as a sequence. Its people perished; it emptied and stood vacant of its dwellers; it fell to ruin, gave way, and collapsed onto its 'urush, which he explains as its buildings and its roofs. He supports this with two early glosses. Ad-Dahhak: its khawa' is its ruin, and its 'urush are its roofs. Qatada: khawiyah means in ruins, with no one in it. Al-Baghawi keeps it to two words: fallen, onto its roofs.",
            "bn": "ফাহিয়া খাবিয়াতুন আলা উরূশিহা: ফলে তা নিজের ছাদের উপর ধসে পড়ে আছে। তাবারী কথাটিকে খুলে বলেন ধাপে ধাপে। আগে এর মানুষেরা শেষ হয়ে গেল। তারপর জনপদ খালি হল, বাসিন্দাশূন্য হয়ে পড়ে রইল। তারপর বিরান হল, ভেঙে পড়তে লাগল, আর ধসে পড়ল উরূশের উপর। উরূশ মানে, তাঁর ব্যাখ্যায়, এর দালানকোঠা আর ছাদ। এর সমর্থনে তিনি আনেন প্রথম যুগের দুটি ব্যাখ্যা। দাহহাক বলেন, খাওয়া মানে বিরান হওয়া, আর উরূশ মানে ছাদ। কাতাদা বলেন, খাবিয়াহ মানে এমন বিরান জায়গা যেখানে কেউ নেই। বাগাভী থামেন দুই কথায়: ধসে পড়া, ছাদের উপর।"
          },
          {
            "en": "As-Sa'di turns the phrase into a before and after. Their homes lie demolished, palaces and walls alike, their roofs fallen in; the place became a ruin after it had been lived in, and desolate after it had been full of its people and at ease with them. Ibn Kathir, citing ad-Dahhak for roofs, adds that its dwellings were ruined and its settled quarters fell idle.",
            "bn": "সা'দী কথাটিকে সাজান আগে আর পরে মিলিয়ে। তাদের ঘরবাড়ি ভেঙে পড়ে আছে, প্রাসাদ আর দেয়াল সবই। ছাদগুলো ধসে গেছে। যে জায়গা একসময় আবাদ ছিল, তা হয়ে গেল ধ্বংসস্তূপ। যেখানে মানুষে ভরা ছিল, মানুষের সঙ্গে জমজমাট ছিল, সেখানে এখন খাঁ খাঁ নির্জনতা। ইবন কাসীর ছাদের অর্থের জন্য দাহহাকের কথা উল্লেখ করেন, তারপর যোগ করেন: এর ঘরবাড়ি বিরান হয়ে গেছে, এর বসতিগুলো অচল হয়ে পড়েছে।"
          },
          {
            "en": "The phrase is not new to the Qur'an's reader. Al-Qurtubi notes that he explained it earlier, in al-Kahf, where 18:42 uses the same words of a garden destroyed while its owner turned his hands over what he had spent on it. And 2:259 uses them of a town that a man passed while it lay fallen on its roofs, which made him ask how Allah would bring it to life after its death. In all three places the same words describe what was once full and now stands empty.",
            "bn": "কুরআনের পাঠকের কাছে কথাটি নতুন নয়। কুরতুবী জানান, সূরা কাহফে তিনি এর ব্যাখ্যা আগেই দিয়েছেন। সেখানে ১৮:৪২ আয়াতে ঠিক এই শব্দগুলো এসেছে এক বিধ্বস্ত বাগানের বেলায়, যার মালিক বাগানে যা খরচ করেছিল তার জন্য হাত কচলাচ্ছিল। আবার ২:২৫৯ আয়াতে একই শব্দ এসেছে এমন এক জনপদের বেলায়, যার পাশ দিয়ে এক ব্যক্তি যাচ্ছিলেন, আর জনপদটি ছাদের উপর ধসে পড়ে ছিল। তা দেখে তিনি প্রশ্ন করেছিলেন, মৃত্যুর পর আল্লাহ একে কীভাবে জীবিত করবেন। তিনটি জায়গাতেই একই শব্দ বর্ণনা করে এমন কিছু, যা একসময় পূর্ণ ছিল আর এখন শূন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Well No One Visits",
          "bn": "যে কূপে কেউ আর যায় না"
        },
        "p": [
          {
            "en": "Wa-bi'rin mu'attalah: and a well left idle. At-Tabari reads the idleness as the result of its people's end: wells We made idle by annihilating their owners and destroying those who came to draw from them, so that they filled in and fell out of use, with none coming to water and none drinking. He records Ibn Abbas, through Ata al-Khurasani: the well that has been abandoned; someone else said: it has no people. Qatada: its people idled it and left it. Ad-Dahhak: it has no people.",
            "bn": "ওয়া বি'রিন মুআত্তালাহ: আর অচল পড়ে থাকা কূপ। তাবারী অচল হওয়াটাকে দেখেন মানুষগুলোর পরিণতির ফল হিসেবে। আমি কূপগুলো অচল করে দিয়েছি তাদের মালিকদের নিশ্চিহ্ন করে, আর যারা পানি নিতে আসত তাদের ধ্বংস করে। ফলে কূপগুলো মাটিতে ভরে গেল, কাজে লাগার মতো রইল না। পানি নিতে কেউ আসে না, পান করার কেউ নেই। আতা আল-খুরাসানীর সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: যে কূপ পরিত্যক্ত। অন্য একজন বলেছেন: যার কোনো মালিক নেই। কাতাদা বলেন, এর মালিকেরা একে অচল করে রেখে চলে গেছে। দাহহাক বলেন, এর কোনো মানুষ নেই।"
          },
          {
            "en": "Al-Qurtubi lists four meanings and calls them close in meaning: left abandoned, which he gives from ad-Dahhak; empty of its people because they perished; its water sunk away; and idle of its buckets and ropes. Ibn Kathir and as-Sa'di dwell on the crowd that is gone. Ibn Kathir: no water is drawn from it and no one comes to it, after many had come and pressed around it. As-Sa'di: a well where people once crowded for their own drinking and their livestock's, which then lost its people, so that no one came to it and no one left it.",
            "bn": "কুরতুবী চারটি অর্থ উল্লেখ করেন এবং বলেন, অর্থগুলো কাছাকাছি। প্রথমটি দাহহাকের: পরিত্যক্ত। দ্বিতীয়টি: মানুষগুলো ধ্বংস হয়ে যাওয়ায় খালি। তৃতীয়টি: পানি নিচে নেমে গেছে। চতুর্থটি: বালতি আর দড়ি ছাড়া অকেজো পড়ে আছে। ইবন কাসীর আর সা'দী জোর দেন সেই ভিড়ের উপর, যা আর নেই। ইবন কাসীর বলেন, এ থেকে কেউ পানি তোলে না, কেউ এর কাছে আসে না, অথচ একসময় বহু মানুষ আসত, ভিড় করত। সা'দীর ছবিটা এমন: মানুষ নিজেরা পান করতে আর পশুদের পান করাতে এই কূপে ভিড় জমাত। তারপর কূপ তার মানুষ হারাল। এখন কেউ পানি নিতে আসেও না, নিয়ে ফিরেও যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Plaster or Height",
          "bn": "চুনকাম, নাকি উচ্চতা"
        },
        "p": [
          {
            "en": "Wa-qasrin mashid: and a palace mashid. Here the early authorities divide, and at-Tabari says so in as many words: the people of interpretation differed. Some took mashid as plastered, finished with gypsum. He gives it from Ikrimah through several chains, from Mujahid, who said with qassah, meaning plaster, from Ata, and from Sa'id ibn Jubayr. Ikrimah added that in Madina plaster is called shid. Ja'far ibn Burqan recalled walking with Ikrimah, who saw a plastered wall of baked brick, laid his hand on it and said: this is the mashid Allah spoke of.",
            "bn": "ওয়া কাসরিন মাশীদ: আর মাশীদ প্রাসাদ। এখানে এসে প্রথম যুগের আলিমরা দুই ভাগ হয়ে যান, আর তাবারী তা স্পষ্ট করেই বলেন: তাফসীরের লোকেরা এতে মতভেদ করেছেন। কারও কারও মতে মাশীদ মানে চুনকাম করা, জিপসামের প্রলেপ দেওয়া। তাবারী এ মত আনেন কয়েকটি সূত্রে ইকরিমা থেকে, মুজাহিদ থেকে, যিনি বলেছেন কাসসাহ দিয়ে, অর্থাৎ চুন দিয়ে, আর আতা ও সাঈদ ইবন জুবাইর থেকে। ইকরিমা আরও বলেছেন, মদীনায় চুনকে বলা হয় শীদ। জাফর ইবন বুরকান স্মরণ করেন, তিনি ইকরিমার সঙ্গে হাঁটছিলেন। ইকরিমা পোড়া ইটের এক চুনকাম করা দেয়াল দেখে তাতে হাত রাখলেন আর বললেন: এটাই সেই মাশীদ, যার কথা আল্লাহ বলেছেন।"
          },
          {
            "en": "Others took it as high and tall. Qatada: its people built it high and fortified it, then perished and left it. Al-Baghawi sets the two sides out by name: Qatada, ad-Dahhak and Muqatil for raised and tall, from shada bina'ahu, he raised his building; Sa'id ibn Jubayr, Mujahid and Ata for plastered, from shid, plaster. Al-Qurtubi gives the same two lists and adds a third gloss from Ibn Abbas: fortified. Ibn Kathir, by contrast, counts ad-Dahhak among those who said plastered, so his name appears on both sides across the sources.",
            "bn": "অন্যদের মতে এর অর্থ উঁচু, দীর্ঘ। কাতাদা বলেন, এর মালিকেরা একে উঁচু করে গেঁথেছিল, সুরক্ষিত করেছিল, তারপর নিজেরা ধ্বংস হয়ে একে ফেলে গেছে। বাগাভী দুই পক্ষকে নাম ধরে আলাদা করেন। কাতাদা, দাহহাক আর মুকাতিল বলেন উঁচু ও দীর্ঘ, শাদা বিনাআহু থেকে, অর্থাৎ সে তার দালান উঁচু করল। সাঈদ ইবন জুবাইর, মুজাহিদ আর আতা বলেন চুনকাম করা, শীদ থেকে, যার অর্থ চুন। কুরতুবী একই দুই তালিকা দেন, সঙ্গে ইবন আব্বাস (রাঃ) থেকে তৃতীয় এক ব্যাখ্যা যোগ করেন: সুরক্ষিত। অন্যদিকে ইবন কাসীর দাহহাককে গোনেন চুনকামের পক্ষে। ফলে বিভিন্ন সূত্রে দাহহাকের নাম দুই পক্ষেই পাওয়া যায়।"
          },
          {
            "en": "At-Tabari then decides. The sounder of the two views, he says, is plastered, because shid in the speech of the Arabs is plaster itself, and mashid is the passive form made from it. He cites a line of Imru' al-Qays about Tayma', where nothing was left standing but what was mashid with stone, and explains it as built with shid and stone. Yet he allows a bridge: mashid may mean a building raised up by means of plaster, which may be what those who said tall were reaching for.",
            "bn": "এরপর তাবারী রায় দেন। তাঁর মতে দুই মতের মধ্যে অধিক সঠিক হল চুনকাম করা। কারণ আরবদের ভাষায় শীদ মানেই চুন, আর মাশীদ সেই শীদ থেকেই তৈরি কর্মবাচ্য রূপ। প্রমাণ হিসেবে তিনি ইমরুল কায়সের একটি পঙক্তি আনেন তাইমা নিয়ে, যেখানে পাথর দিয়ে মাশীদ করা দালান ছাড়া আর কিছুই টিকে থাকেনি। তাবারী এর ব্যাখ্যা দেন: চুন আর পাথর দিয়ে গাঁথা। তবে তিনি দুই মতের মাঝে একটা সেতুও রাখেন। মাশীদ বলতে এমন দালানও বোঝাতে পারে, যা চুন দিয়ে উঁচু করে গাঁথা। যাঁরা দীর্ঘ বলেছেন, তাঁরা হয়তো এ অর্থের দিকেই ইঙ্গিত করছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Well Belongs",
          "bn": "কূপ জুড়েছে কার সঙ্গে"
        },
        "p": [
          {
            "en": "A grammatical question sits inside the verse: what are the well and the palace attached to? At-Tabari's answer is the town. Both nouns take the genitive by conjunction with qaryah: how many a town We destroyed, and how many a well We left idle, and how many a palace. He reports that a Kufan grammarian joined them instead to 'urush, in case only. That attachment, at-Tabari notes, does not suit the meaning, since roofs are the tops of houses while a well lies in the ground, and the town did not fall onto the palace.",
            "bn": "আয়াতের ভেতরে একটি ব্যাকরণের প্রশ্ন আছে: কূপ আর প্রাসাদ শব্দ দুটি কার সঙ্গে যুক্ত? তাবারীর উত্তর, জনপদের সঙ্গে। দুটি শব্দই কারইয়াহ-র সঙ্গে সংযোগের কারণে যের পেয়েছে। অর্থাৎ কত জনপদ আমি ধ্বংস করেছি, কত কূপ অচল করেছি, কত প্রাসাদ খালি করেছি। তিনি জানান, কুফার এক ব্যাকরণবিদ শব্দ দুটিকে জুড়েছিলেন উরূশের সঙ্গে, শুধু বিভক্তির দিক থেকে। তাবারী বলেন, অর্থের দিক থেকে এ সংযোগ খাপ খায় না। কারণ উরূশ হল ঘরের উপরের অংশ, আর কূপ থাকে মাটির ভেতরে। জনপদ তো প্রাসাদের উপর ধসে পড়েনি।"
          },
          {
            "en": "On that grammarian's account, at-Tabari explains, the sense would be: and it has an idle well and a lofty palace; since nothing in the sentence governed the well, it simply followed 'urush in its ending. Al-Qurtubi names al-Farra' for the attachment to 'urush, and gives az-Zajjaj's reading instead: the well is joined to min qaryah, so that the sense is how many people of a town, and people of a well. On every reading, well and palace share the town's emptiness.",
            "bn": "তাবারী ব্যাখ্যা করেন, ওই ব্যাকরণবিদের হিসাবে অর্থ দাঁড়ায়: আর তার আছে অচল এক কূপ ও সুউচ্চ এক প্রাসাদ। বাক্যে কূপকে নিয়ন্ত্রণ করার মতো কোনো শব্দ না থাকায় সেটি শুধু শব্দশেষের দিক থেকে উরূশের অনুসরণ করেছে। কুরতুবী উরূশের সঙ্গে সংযোগের মতটি ফাররার নামে উল্লেখ করেন। তার বদলে তিনি দেন যাজ্জাজের ব্যাখ্যা: কূপ জুড়েছে মিন কারইয়াহ-র সঙ্গে। তখন অর্থ হয়, কত জনপদের মানুষ, আর কত কূপের মানুষ। যেভাবেই পড়া হোক, কূপ আর প্রাসাদ জনপদের মতোই শূন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Walls Could Not Do",
          "bn": "দেয়াল যা ঠেকাতে পারেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir calls all the readings of mashid close, with no conflict among them, and his reason is the verse's own point. Whether the palace was plastered, high or fortified, he writes, neither the strength of its building, nor its height, nor its solidity, nor its defences protected its people when Allah's might came down on them. He sets beside it 4:78: wherever you are, death will overtake you, even if you are in buruj mushayyadah, lofty towers, a word from the same root. Al-Qurtubi relays al-Kisa'i on the pair: mashid for the single palace here, mushayyad for the plural towers there.",
            "bn": "ইবন কাসীর বলেন, মাশীদের সব ব্যাখ্যাই কাছাকাছি, এদের মধ্যে কোনো বিরোধ নেই। কারণটা আয়াতের মূল বক্তব্যেই। প্রাসাদটি চুনকাম করা হোক, উঁচু হোক বা সুরক্ষিত, তাঁর কথায়, আল্লাহর আযাব যখন নেমে এল, তখন দালানের মজবুতি, উচ্চতা, নিখুঁত গাঁথুনি বা প্রতিরক্ষা কোনোটাই এর বাসিন্দাদের রক্ষা করতে পারেনি। এর পাশে তিনি রাখেন ৪:৭৮ আয়াত: তোমরা যেখানেই থাকো, মৃত্যু তোমাদের নাগাল পাবেই, যদিও তোমরা থাকো বুরূজ মুশাইয়াদায়, সুউচ্চ দুর্গে। শব্দটি একই ধাতু থেকে। কুরতুবী এই জোড়া নিয়ে কিসাঈর কথা আনেন: এখানে একটি প্রাসাদের বেলায় মাশীদ, আর সেখানে বহু দুর্গের বেলায় মুশাইয়াদ।"
          },
          {
            "en": "As-Sa'di gives the palace a history. Its people laboured over it, built it up, raised it, fortified it and adorned it; when Allah's command came, it availed them nothing, and it stood empty of them. The Muyassar: their high, ornamented palaces did not ward off the evil punishment from their owners. At-Tabari: a palace raised with rock and plaster, now empty of its dwellers because of the punishment Allah made its people taste for their evil deeds; they perished, and their palaces remained, empty of them.",
            "bn": "সা'দী প্রাসাদটির একটা ইতিহাস বলেন। এর মালিকেরা এর পেছনে খেটেছিল। গেঁথে তুলেছিল, উঁচু করেছিল, সুরক্ষিত করেছিল, সাজিয়েছিল। কিন্তু আল্লাহর হুকুম যখন এল, প্রাসাদ তাদের কোনো কাজে আসেনি। এখন তা পড়ে আছে তাদের ছাড়াই। মুয়াসসার বলে, তাদের সুউচ্চ, কারুকাজ করা প্রাসাদগুলো মালিকদের উপর থেকে নিকৃষ্ট আযাব সরাতে পারেনি। তাবারী বলেন, পাথর আর চুন দিয়ে উঁচু করা প্রাসাদ, যা এখন বাসিন্দাশূন্য। কারণ এর মালিকদের মন্দ কাজের জন্য আল্লাহ তাদের আযাবের স্বাদ দিয়েছেন। তারা শেষ হয়ে গেছে, আর তাদের প্রাসাদগুলো রয়ে গেছে তাদের ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Lore Hung on the Ruins",
          "bn": "ধ্বংসাবশেষ ঘিরে লোককথা"
        },
        "p": [
          {
            "en": "Some commentators relay attempts to put the well and the palace on a map. Al-Baghawi gives, under it is said, a location in Yemen, and then, through Abu Rawq from ad-Dahhak, a story that sets the well in Hadramawt and ties it to survivors of the people of Salih (AS) and to a prophet later sent to their descendants. Al-Qurtubi relays a longer version of the same story through al-Tha'labi and others and an identification of the palace's builder from as-Suhayli.",
            "bn": "কয়েকজন তাফসীরকার কূপ আর প্রাসাদকে মানচিত্রে বসানোর কিছু চেষ্টার কথা উল্লেখ করেন। বাগাভী 'বলা হয়' কথাটি দিয়ে ইয়ামানের একটি জায়গার কথা আনেন। তারপর আবু রাওকের সূত্রে দাহহাক থেকে তিনি একটি কাহিনি আনেন। তাতে কূপটি হাদরামাওতে, আর কাহিনিটি জড়ানো সালিহ (আঃ)-এর সম্প্রদায়ের বেঁচে যাওয়া লোকদের সঙ্গে, এবং পরে তাদের বংশধরদের কাছে পাঠানো এক নবীর সঙ্গে। কুরতুবী সা'লাবী ও অন্যদের সূত্রে একই কাহিনির দীর্ঘতর রূপ আনেন। সঙ্গে আনেন প্রাসাদটি কে বানিয়েছিল সে বিষয়ে সুহাইলীর একটি শনাক্তকরণ।"
          },
          {
            "en": "The palace report, as al-Qurtubi relays it, carries its own hedge, as they mentioned and claimed, and none of these reports comes with a chain that the commentators grade or rest anything on. At-Tabari, Ibn Kathir, as-Sa'di and the Muyassar name no place at all. The verse itself leaves its town, its well and its palace without names, each in the indefinite, as members of a count it leaves open. This article therefore retells none of the lore and builds nothing on it. The verse asks what such ruins mean, not where they lie.",
            "bn": "কুরতুবী প্রাসাদের যে বর্ণনা আনেন, তার ভেতরেই একটা সতর্কতা আছে: যেমনটা তারা উল্লেখ করেছে ও দাবি করেছে। এসব বর্ণনার কোনোটির সঙ্গেই এমন সনদ নেই, যার মান তাফসীরকারেরা যাচাই করেছেন বা যার উপর কিছু দাঁড় করিয়েছেন। তাবারী, ইবন কাসীর, সা'দী আর মুয়াসসার কোনো জায়গার নামই বলেন না। আয়াত নিজেও তার জনপদ, কূপ আর প্রাসাদকে নামহীন রাখে। তিনটিই অনির্দিষ্ট রূপে এসেছে, এমন এক গণনার অংশ হিসেবে যা খোলা রাখা হয়েছে। তাই এই প্রবন্ধ সেসব লোককথার কিছুই পুনরায় বলে না, সেগুলোর উপর কিছু দাঁড়ও করায় না। আয়াত জানতে চায় এমন ধ্বংসাবশেষের অর্থ কী, সেগুলো কোথায় তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins That Accuse No One",
          "bn": "যে ধ্বংসাবশেষ কাউকে দোষী করে না"
        },
        "p": [
          {
            "en": "No fetched commentary attaches a hadith of the Prophet ﷺ to this verse; the narration on respite that Ibn Kathir cites in his grouped comment belongs to 22:44 and is not attached here. What the commentators do attach is a purpose. As-Sa'di closes his comment by saying that the destroyed peoples became a lesson for whoever takes lesson, and an example for whoever reflects and looks. The ruins, on his reading, exist to be thought about, and the thinking they ask for is the reader's own.",
            "bn": "যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করে না। ইবন কাসীর তাঁর সম্মিলিত আলোচনায় অবকাশ নিয়ে যে বর্ণনাটি আনেন, তা ২২:৪৪ আয়াতের, এ আয়াতের সঙ্গে যুক্ত নয়। তাফসীরকারেরা এ আয়াতের সঙ্গে যা যুক্ত করেন, তা একটি উদ্দেশ্য। সা'দী তাঁর আলোচনা শেষ করেন এ কথায়: ধ্বংস হওয়া এ লোকেরা হয়ে গেছে শিক্ষা, যে শিক্ষা নিতে চায় তার জন্য, আর দৃষ্টান্ত, যে চিন্তা করে ও তাকিয়ে দেখে তার জন্য। তাঁর পাঠে ধ্বংসাবশেষ আছে ভাবনার জন্য, আর সে ভাবনা পাঠকের নিজের।"
          },
          {
            "en": "That lesson has a firm edge, and it needs saying plainly. The verse describes what the text describes: towns that denied their messengers and did wrong, and their end. It licenses nothing against any living person or community, including anyone who lives today among ancient ruins or in lands once theirs. No present-day ruin, abandoned town, earthquake, flood or war may be read through this verse as a punishment of this kind, and no one struck by such things may be counted among these wrongdoers. The verse names no town, and no reader may name one for it.",
            "bn": "এ শিক্ষার একটি দৃঢ় সীমা আছে, আর তা সোজাসুজি বলা দরকার। আয়াত বর্ণনা করে কেবল তা-ই, যা আয়াতে আছে: এমন সব জনপদ, যারা নিজেদের রাসূলদের অস্বীকার করেছিল ও জুলুম করেছিল, আর তাদের পরিণতি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যারা আজ প্রাচীন ধ্বংসাবশেষের মাঝে বা একসময় ওদের ছিল এমন ভূখণ্ডে বাস করে, তাদের বিরুদ্ধেও না। আজকের কোনো ধ্বংসাবশেষ, পরিত্যক্ত শহর, ভূমিকম্প, বন্যা বা যুদ্ধকে এ আয়াত দিয়ে এ ধরনের শাস্তি বলে পড়া যাবে না। এসবে যারা আক্রান্ত হয়েছে, তাদের এই জালিমদের দলে গোনা যাবে না। আয়াত কোনো জনপদের নাম বলেনি, কোনো পাঠকও তার হয়ে নাম বসাতে পারে না।"
          },
          {
            "en": "Its charge points the other way, toward the reader's own building. The next verse, 22:46, takes up what travellers do with such sights; that belongs to it. Here the verse sets down the evidence: a house fallen on its roofs, a well no one visits, a palace finished with care and left empty, and before all three, the wrong that brought them there. It leaves the question of what I am building, and which wrong of mine I trust the walls to outlast.",
            "bn": "আয়াতের আঙুল বরং উল্টো দিকে, পাঠকের নিজের গড়ার দিকে। এমন দৃশ্য দেখে পথিক কী করবে, সে প্রসঙ্গ পরের আয়াতের, ২২:৪৬। এখানে আয়াত শুধু সাক্ষ্যগুলো সামনে রাখে: ছাদের উপর ধসে পড়া ঘর, যে কূপে কেউ যায় না, যত্নে সাজানো অথচ খালি পড়ে থাকা প্রাসাদ। আর তিনটির আগেই সেই জুলুম, যা তাদের এ দশায় এনেছে। আয়াত প্রশ্নটা রেখে যায় আমার কাছে: আমি কী গড়ছি, আর আমার কোন অন্যায় দেয়ালের আড়ালে টিকে যাবে বলে ভরসা করছি?"
          }
        ]
      }
    ]
  },
  "22:46": {
    "sections": [
      {
        "h": {
          "en": "Ruins Named One Verse Earlier",
          "bn": "এক আয়াত আগের ধ্বংসস্তূপ"
        },
        "p": [
          {
            "en": "Surah al-Hajj has just listed, in 22:42 to 22:44, the peoples who denied their messengers: the people of Nuh (AS), Ad and Thamud, the people of Ibrahim (AS) and of Lut (AS), the dwellers of Madyan, and Musa (AS) was denied too. Then 22:45: how many a town We destroyed while it was doing wrong, so that it lies fallen on its roofs, and a well left idle, and a lofty palace. Ibn Kathir's abridged commentary on the group reads the first image through ad-Dahhak: levelled to their roofs, their houses and cities destroyed.",
            "bn": "ঠিক আগে ২২:৪২ থেকে ২২:৪৪ আয়াতে সূরা হজ্জ সেই জাতিগুলোর নাম গুনিয়েছে, যারা নিজেদের রসূলদের মিথ্যা বলেছিল: নূহ (আঃ)-এর কওম, আদ ও সামূদ, ইবরাহীম (আঃ) ও লূত (আঃ)-এর কওম, মাদইয়ানবাসী। মূসা (আঃ)-কেও মিথ্যা বলা হয়েছিল। তারপর ২২:৪৫ আয়াত: কত জনপদ আমি ধ্বংস করেছি যখন তা জুলুমে লিপ্ত ছিল, এখন তা ছাদসহ মুখ থুবড়ে পড়ে আছে, কত কূপ অকেজো পড়ে আছে, কত সুউচ্চ প্রাসাদ! আয়াতগুচ্ছের সংক্ষিপ্ত ইবন কাসীরে প্রথম ছবিটির ব্যাখ্যা এসেছে দাহহাকের কথায়: ছাদ পর্যন্ত মাটিতে মিশে গেছে, অর্থাৎ তাদের ঘরবাড়ি আর শহর ধ্বংস হয়েছে।"
          },
          {
            "en": "The idle well, he explains, is a well from which no water is drawn and to which no one comes, after crowds had once frequented it. For mashid he gives Ikrimah's whitened with plaster, with similar reports from Ali ibn Abi Talib, Mujahid and others, and from others high, impenetrable fortresses. He calls these readings close in meaning and not in conflict, since neither height nor solid building protected the occupants when Allah's punishment came, and he cites 4:78: death will overtake you even in towers built high. Into that scene 22:46 puts its question.",
            "bn": "অকেজো কূপ মানে, তিনি বলেন, যে কূপ থেকে আর কেউ পানি তোলে না, যার কাছে কেউ আসে না, অথচ একসময় সেখানে মানুষের ভিড় লেগে থাকত। মাশীদ শব্দের অর্থে তিনি আনেন ইকরিমার কথা: চুনকাম করা সাদা। আলী ইবন আবী তালিব (রাঃ), মুজাহিদ ও আরও কয়েকজন থেকেও কাছাকাছি কথা এসেছে। অন্যরা বলেছেন: উঁচু, দুর্ভেদ্য দুর্গ। ইবন কাসীরের মতে এসব অর্থ কাছাকাছি, পরস্পরবিরোধী নয়। আল্লাহর শাস্তি যখন এল, তখন না উচ্চতা কাজে এল, না মজবুত গাঁথুনি। প্রমাণ হিসেবে তিনি আনেন ৪:৭৮: সুউচ্চ দুর্গে থাকলেও মৃত্যু তোমাদের ধরবেই। এই দৃশ্যের মাঝখানেই ২২:৪৬ তার প্রশ্নটা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Question Addresses",
          "bn": "প্রশ্নটা কাদের দিকে"
        },
        "p": [
          {
            "en": "A-fa-lam yasiru fil-ard: have they not travelled through the land? The commentators name the travellers. At-Tabari: these who deny Allah's signs and reject His power. Al-Qurtubi and al-Baghawi: the disbelievers of Makka. The Muyassar: the deniers from Quraysh. At-Tabari then spells out what the road would set before them: the places where their like had fallen, the deniers of Allah's messengers who passed before them, such as Ad, Thamud, the people of Lut and Shu'ayb, together with their homelands and their dwellings.",
            "bn": "আফালাম ইয়াসীরূ ফিল আরদ: তারা কি জমিনে ভ্রমণ করেনি? ভ্রমণকারীরা কারা, তাফসীরকারেরা তা বলে দেন। তাবারীর ভাষায়: যারা আল্লাহর আয়াতকে মিথ্যা বলে আর তাঁর কুদরত অস্বীকার করে। কুরতুবী ও বাগাভীর ভাষায়: মক্কার কাফিররা। মুয়াসসার বলে: কুরাইশের মিথ্যারোপকারীরা। পথ তাদের সামনে কী তুলে ধরত, তাবারী তাও খুলে বলেন। তাদের আগে আল্লাহর রসূলদের যারা মিথ্যা বলেছিল, তাদেরই মতো লোকেরা যেখানে যেখানে ধ্বংস হয়ে পড়েছিল, সেসব জায়গা। যেমন আদ, সামূদ, লূতের কওম ও শুআইবের কওম। সঙ্গে তাদের দেশ আর বসতবাড়ি।"
          },
          {
            "en": "At-Tabari continues: they would think on those places, take lesson from them, and know by pondering the fate of the places and their people Allah's way with whoever disbelieved, worshipped another and denied His messengers, and so turn back from their arrogance. Al-Qurtubi has them witness these towns, take admonition, and beware lest Allah's punishment descend on them as it did on those before. Al-Baghawi says they would look at the places where the deniers of past nations fell; the Muyassar, that they would see the traces of the destroyed.",
            "bn": "তাবারী আরও বলেন, তারা সেসব জায়গা নিয়ে ভাবত, শিক্ষা নিত। জায়গাগুলো আর তার বাসিন্দাদের পরিণাম নিয়ে চিন্তা করে বুঝত, যে কুফরি করে, আল্লাহ ছাড়া অন্যের ইবাদত করে আর তাঁর রসূলদের মিথ্যা বলে, তার বেলায় আল্লাহর নিয়ম কী। তারপর নিজেদের অহংকার ছেড়ে ফিরে আসত। কুরতুবীর বর্ণনায় তারা এই জনপদগুলো নিজের চোখে দেখত, উপদেশ নিত, আর সাবধান হত যেন আগের লোকদের মতো তাদের উপরও আল্লাহর শাস্তি না নামে। বাগাভী বলেন, তারা অতীত জাতির মিথ্যারোপকারীদের পতনের জায়গাগুলো দেখত। মুয়াসসার বলে, ধ্বংসপ্রাপ্তদের চিহ্ন তারা দেখতে পেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Feet and Thought Together",
          "bn": "পা আর ভাবনা একসঙ্গে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the travel two ways at once: with their bodies, and with their thought as well, and he adds that this is enough. As-Sa'di says the same with bodies and hearts, adding: the mere looking of the eye, hearing of the ear and walking of the body, empty of reflection and of taking lesson, brings no benefit and does not reach what is sought. Ma'arif al-Qur'an calls such travel, for insight and the lessons of the past, a religious aim, provided the traveller keeps his eyes open.",
            "bn": "ইবন কাসীর ভ্রমণটাকে একসঙ্গে দুইভাবে পড়েন: শরীর দিয়ে, আবার চিন্তা দিয়েও। সঙ্গে বলেন, এটুকুই যথেষ্ট। সা'দীও একই কথা বলেন শরীর আর অন্তরের কথা তুলে এবং যোগ করেন: শুধু চোখে দেখা, কানে শোনা আর শরীর নিয়ে হাঁটা, তাতে যদি চিন্তা আর শিক্ষা না থাকে, তবে কোনো ফায়দা নেই। যা চাওয়া হয়েছে, তাতে তা পৌঁছায় না। মাআরিফুল কুরআন অন্তর্দৃষ্টি আর অতীতের শিক্ষা নেওয়ার জন্য ভ্রমণকে দ্বীনের একটি উদ্দেশ্য বলেছে। শর্ত একটাই: পথিকের চোখ খোলা থাকতে হবে।"
          },
          {
            "en": "For the inward journey Ibn Kathir quotes, from Ibn Abi ad-Dunya's book on reflection and taking lesson, a saying of some of the wise: give your heart life with admonitions and light it with thought, set before it the reports of those who passed, walk among their dwellings and traces, and look at what they did, where they settled and what they came to. Ibn Kathir's gloss: look at the vengeance and exemplary punishment that came down on the nations who denied.",
            "bn": "ভেতরের সফরের কথা বোঝাতে ইবন কাসীর ইবন আবিদ দুনইয়ার চিন্তা ও শিক্ষা বিষয়ক বই থেকে কয়েকজন জ্ঞানীর একটি উক্তি আনেন। অন্তরকে উপদেশ দিয়ে জীবিত রাখুন, চিন্তা দিয়ে আলোকিত করুন। চলে যাওয়া মানুষদের খবর তার সামনে রাখুন। তাদের ঘরবাড়ি আর চিহ্নের মাঝ দিয়ে হাঁটুন। দেখুন তারা কী করেছিল, কোথায় থেমেছিল, শেষে কোথায় গিয়ে ঠেকেছিল। ইবন কাসীর এ আয়াতের সঙ্গে মিলিয়ে কথাটার অর্থ করেন: যে জাতিগুলো মিথ্যা বলেছিল, তাদের উপর যে প্রতিশোধ আর দৃষ্টান্তমূলক শাস্তি নেমেছিল, সেদিকে তাকাও।"
          },
          {
            "en": "He relays from the same book, through a chain ending at Malik ibn Dinar, that Allah revealed to Musa (AS): take two sandals of iron and a staff, then roam the earth seeking traces and lessons until the sandals wear through and the staff breaks. Ma'arif al-Qur'an, citing the report through Ruh al-Ma'ani, adds a caution: if this narration is true, it means acquiring knowledge and lessons from the past. It stops at Malik ibn Dinar; it is not a hadith of the Prophet ﷺ.",
            "bn": "একই বই থেকে তিনি মালিক ইবন দীনার পর্যন্ত পৌঁছানো এক সনদে আরেকটি বর্ণনা আনেন। আল্লাহ মূসা (আঃ)-কে ওহি পাঠালেন: লোহার দুটি জুতা আর একটি লাঠি নাও। তারপর জমিনে ঘুরে বেড়াও, চিহ্ন আর শিক্ষা খোঁজো, যতক্ষণ না জুতা ক্ষয়ে ফুটো হয় আর লাঠি ভেঙে যায়। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে বর্ণনাটি এনে সাবধানতার কথা জুড়ে দেয়: বর্ণনাটি সত্য হলে এর অর্থ অতীত থেকে জ্ঞান আর শিক্ষা অর্জন। কথাটা মালিক ইবন দীনারে গিয়ে থামে, এটি নবী ﷺ-এর হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ears Meant for the Stories",
          "bn": "কাহিনি শোনার জন্য কান"
        },
        "p": [
          {
            "en": "The verse pairs the heart with the ear: aw adhanun yasma'una biha, or ears with which to hear. Hear what? Al-Baghawi: what is told to them of the reports of past generations, so that they take lesson from them. As-Sa'di: the reports of the nations that passed and the tidings of the generations that were punished. The Muyassar: that they hear their reports with the hearing of reflection, and are admonished. So the eye was to meet the ruins of 22:45, and the ear their stories.",
            "bn": "আয়াতটি অন্তরের পাশে কানকেও রেখেছে: আও আযানুন ইয়াসমাঊনা বিহা, কিংবা এমন কান যা দিয়ে তারা শোনে। কী শোনে? বাগাভী বলেন: অতীত প্রজন্মগুলোর যে খবর তাদের শোনানো হয়, যাতে তারা শিক্ষা নেয়। সা'দী বলেন: বিগত জাতিগুলোর খবর আর শাস্তিপ্রাপ্ত প্রজন্মগুলোর বৃত্তান্ত। মুয়াসসার বলে: তাদের খবর চিন্তা নিয়ে শোনা, তারপর উপদেশ গ্রহণ। তাহলে চোখ দেখবে ২২:৪৫ আয়াতের ধ্বংসস্তূপ, আর কান শুনবে তাদের কাহিনি।"
          },
          {
            "en": "At-Tabari gives the ear a sharper task: ears that incline to hear the truth, take it in, and tell it apart from falsehood. The hearts, for him, would understand Allah's arguments against His creation and His power. He also places the faculties at the end of the road: they would have such hearts once they had pondered, taken lesson and turned back to the truth. Ma'arif al-Qur'an reads fa-takuna lahum qulubun likewise: wisdom can be gained by carefully studying bygone peoples.",
            "bn": "তাবারী কানকে আরও সূক্ষ্ম কাজ দেন। এমন কান, যা হক শোনার দিকে ঝুঁকে থাকে, তা ধরে রাখে, আর বাতিল থেকে আলাদা করে চেনে। তাঁর মতে অন্তর বুঝবে সৃষ্টির উপর আল্লাহর প্রমাণ আর তাঁর কুদরত। খেয়াল করার মতো বিষয়, তিনি এই ক্ষমতাগুলোকে রেখেছেন পথের শেষে। চিন্তা করে, শিক্ষা নিয়ে, হকের দিকে ফিরে আসার পরেই তাদের এমন অন্তর হত। মাআরিফুল কুরআনও ফাতাকূনা লাহুম কুলূব অংশটিকে একই দিকে পড়েছে: অতীত জাতিগুলোর ইতিহাস মনোযোগ দিয়ে পড়লে প্রজ্ঞা অর্জন করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Reason Is Seated",
          "bn": "বুদ্ধির আসন কোথায়"
        },
        "p": [
          {
            "en": "Qulubun ya'qiluna biha: hearts with which they reason. Al-Qurtubi stops at the pairing of the two words. The verse, he says, attaches reason, 'aql, to the heart because the heart is its seat, just as the seat of hearing is the ear. He then records another view: it has been said that the seat of reason is the brain, and this is reported from Abu Hanifa. Al-Qurtubi adds his own judgment on the report, not on the view alone: he does not consider it authentically from Abu Hanifa.",
            "bn": "কুলূবুন ইয়া'কিলূনা বিহা: এমন অন্তর, যা দিয়ে তারা বোঝে। শব্দ দুটি পাশাপাশি বসেছে, কুরতুবী এখানে থামেন। তিনি বলেন, আয়াতটি আকল বা বুদ্ধিকে অন্তরের সঙ্গে যুক্ত করেছে, কারণ অন্তরই তার আসন, যেমন শোনার আসন কান। তারপর তিনি আরেকটি মত উল্লেখ করেন: বলা হয়েছে, বুদ্ধির আসন মস্তিষ্ক, আর এ কথা আবূ হানীফা থেকে বর্ণিত। কুরতুবী এখানে নিজের একটি বিচার যোগ করেন, আর তা মতটির চেয়ে বর্ণনাটি নিয়েই বেশি। তাঁর ধারণা, এ বর্ণনা আবূ হানীফা থেকে সহীহভাবে আসেনি।"
          },
          {
            "en": "So al-Qurtubi states his reading, keeps the other on record, and doubts its ascription; the article reports both as he gives them and takes no position of its own on anatomy. The other commentators fetched here do not raise the question. They read the heart's reasoning by its object instead: at-Tabari, Allah's proofs and His power; as-Sa'di, hearts that reason about Allah's signs and contemplate the places where His lessons lie.",
            "bn": "কুরতুবী তাহলে নিজের ব্যাখ্যা দিয়েছেন, অন্য মতটিও লিখে রেখেছেন, আর তার সম্বন্ধ নিয়ে সন্দেহ প্রকাশ করেছেন। এই লেখা দুটো মতই তাঁর ভাষায় তুলে ধরছে, শরীরবিদ্যা নিয়ে নিজে কোনো পক্ষ নিচ্ছে না। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের অন্য কেউ প্রশ্নটা তোলেননি। তাঁরা অন্তরের বোঝাকে চিনেছেন তার বিষয় দিয়ে। তাবারীর কাছে সেটা আল্লাহর প্রমাণ আর কুদরত। সা'দীর কাছে এমন অন্তর, যা আল্লাহর আয়াত বোঝে আর তাঁর শিক্ষাগুলো কোথায় ছড়িয়ে আছে তা নিয়ে ভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Small Ha of Fa-innaha",
          "bn": "ফাইন্নাহার ছোট্ট সর্বনাম"
        },
        "p": [
          {
            "en": "Fa-innaha la ta'ma al-absar: literally, for indeed it, the eyes do not go blind. What is the it? At-Tabari calls the ha a ha' 'imad, a propping pronoun that points ahead to the whole sentence, as in innahu Abdullah qa'im, it is that Abdullah is standing. He notes that the reading of Abdullah ibn Mas'ud has fa-innahu, in the masculine. Al-Baghawi gives the same label in two words. Al-Qurtubi cites al-Farra for 'imad, says fa-innahu is permissible and is Ibn Mas'ud's reading, and that the meaning is one either way.",
            "bn": "ফাইন্নাহা লা তা'মাল আবসার: শব্দে শব্দে, নিশ্চয়ই তা, চোখ অন্ধ হয় না। এই 'তা' কী? তাবারী বলেন, এটি 'হায়ে ইমাদ', অর্থাৎ ভর দেওয়ার সর্বনাম, যা পুরো বাক্যটার দিকে আগাম ইশারা করে। যেমন আরবিতে বলা হয়, ইন্নাহু আবদুল্লাহি কায়িম: ব্যাপার হল, আবদুল্লাহ দাঁড়িয়ে আছে। তিনি জানান, আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কিরাআতে আছে পুংলিঙ্গে ফাইন্নাহু। বাগাভী দুই শব্দে একই নাম দেন। কুরতুবী ইমাদের কথা আনেন ফাররা থেকে। তিনি বলেন, ফাইন্নাহু বলাও বৈধ, আর সেটাই ইবন মাসউদের কিরাআত। দুই অবস্থাতেই অর্থ এক।"
          },
          {
            "en": "He then explains the two genders. The masculine looks to the statement as a whole; the feminine looks either to the eyes or to al-qissa, the matter: for indeed the eyes do not go blind, or for indeed the matter is this. Then the closing words, allati fis-sudur, which are in the breasts. Hearts are only ever in breasts, so why say it? At-Tabari: to emphasise the speech, as in 3:167, they say with their mouths what is not in their hearts. Al-Baghawi: emphasis, as in 6:38, a bird that flies with its two wings.",
            "bn": "তারপর তিনি দুই লিঙ্গের ব্যাখ্যা দেন। পুংলিঙ্গ গোটা বক্তব্যের দিকে ইঙ্গিত করে। স্ত্রীলিঙ্গ ইঙ্গিত করে হয় চোখগুলোর দিকে, নয়তো 'কিসসা' অর্থাৎ ব্যাপারটার দিকে। মানে দাঁড়ায়: নিশ্চয়ই চোখ অন্ধ হয় না, অথবা নিশ্চয়ই ব্যাপারটা এই। এরপর শেষ কথাগুলো, আল্লাতী ফিস সুদূর: যা বুকের ভেতরে আছে। অন্তর তো বুকের ভেতরেই থাকে, তাহলে আলাদা করে বলা কেন? তাবারী বলেন, কথাকে জোরালো করতে। যেমন ৩:১৬৭ আয়াতে আছে: তারা মুখে এমন কথা বলে যা তাদের অন্তরে নেই। বাগাভীও বলেন জোর দেওয়ার জন্য, যেমন ৬:৩৮ আয়াতে: দুই ডানায় ভর করে উড়ে চলা পাখি।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Eyes, Two That Matter",
          "bn": "চার চোখ, কাজের দুটি"
        },
        "p": [
          {
            "en": "The commentators agree that the eyes in the head still work. Al-Qurtubi: the sight of their eyes is intact. At-Tabari: their eyes do not fail to see people and things; they see them; what is blind is their hearts in their chests, blind to the truth and to knowing it. Ibn Kathir: blindness is not blindness of sight but of basira, insight; even when the faculty of seeing is sound, it does not get through to the lessons, and does not grasp what the news means.",
            "bn": "তাফসীরকারেরা একমত, মাথার চোখ ঠিকই কাজ করছে। কুরতুবী বলেন, তাদের চোখের দৃষ্টি অটুট আছে। তাবারী বলেন, মানুষ আর জিনিসপত্র দেখতে তাদের চোখ ব্যর্থ হয় না, তারা ঠিকই দেখে। অন্ধ হল বুকের ভেতরের অন্তর, হক থেকে আর হককে চেনা থেকে অন্ধ। ইবন কাসীর বলেন, আসল অন্ধত্ব চোখের নয়, বাসীরার, অর্থাৎ অন্তর্দৃষ্টির। দেখার শক্তি সুস্থ থাকলেও তা শিক্ষা পর্যন্ত পৌঁছায় না। খবরটার মানে কী, তাও বোঝে না।"
          },
          {
            "en": "They then weigh the two blindnesses. As-Sa'di: the blindness that harms in religion is the heart's blindness to the truth, so that it does not see it, as the blind do not see what is visible; the loss in blindness of the eye reaches no further than getting by and worldly benefit. Al-Baghawi and al-Qurtubi quote Qatada: outward sight is given for getting by and for use, and the sight that benefits is in the heart. The Muyassar names the other kind al-'ama al-muhlik, the ruinous blindness.",
            "bn": "তারপর তাঁরা দুই অন্ধত্বকে পাশাপাশি মাপেন। সা'দী বলেন, দ্বীনের ক্ষতি করে অন্তরের অন্ধত্ব, যখন অন্তর হক দেখতে পায় না, যেমন অন্ধ মানুষ দৃশ্যমান জিনিস দেখে না। চোখের অন্ধত্বে বড়জোর দুনিয়ার জীবনধারণ আর পার্থিব সুবিধাটুকু হাতছাড়া হয়। বাগাভী ও কুরতুবী দুজনেই কাতাদার কথা আনেন: বাইরের দৃষ্টি দেওয়া হয়েছে জীবন চালানো আর কাজে লাগানোর জন্য, আর উপকারী দৃষ্টি থাকে অন্তরে। মুয়াসসার অন্তর্দৃষ্টির অন্ধত্বকে বলে আল-আমাল মুহলিক, সর্বনাশা অন্ধত্ব।"
          },
          {
            "en": "Al-Qurtubi gives Mujahid's image: every person has four eyes, two in his head for his world and two in his heart for his Hereafter. If the head's eyes go blind while the heart's see, his blindness harms him nothing; if the head's see while the heart's are blind, his sight benefits him nothing. Ibn Kathir closes with lines by Ibn Sara al-Andalusi ash-Shantarini, who died in 517 AH: none is truly deaf or blind but a man whom the two guides, the eye and the trace, did not guide.",
            "bn": "কুরতুবী মুজাহিদের একটি ছবি আনেন। প্রত্যেক মানুষের চারটি চোখ: দুটি মাথায়, দুনিয়ার জন্য, আর দুটি অন্তরে, আখিরাতের জন্য। মাথার চোখ অন্ধ হয়ে গেলেও যদি অন্তরের চোখ দেখে, তবে সেই অন্ধত্ব তার কোনো ক্ষতি করে না। আর মাথার চোখ দেখলেও যদি অন্তরের চোখ অন্ধ থাকে, তবে সেই দেখা তার কোনো কাজে আসে না। ইবন কাসীর শেষ করেন ইবন সারা আল-আন্দালুসী আশ-শানতারীনীর কবিতা দিয়ে, যিনি ৫১৭ হিজরিতে মারা যান। সত্যিকারের বধির বা অন্ধ শুধু সেই লোক, যাকে দুই পথপ্রদর্শক পথ দেখাতে পারেনি: চোখ আর চিহ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Around the Passage",
          "bn": "আয়াতগুচ্ছ ঘিরে বর্ণনা"
        },
        "p": [
          {
            "en": "No fetched commentary attaches a hadith of the Prophet ﷺ to 22:46 itself. Ibn Kathir's grouped commentary attaches one to 22:44, on so I gave the disbelievers respite, then I seized them. Al-Bukhari records it in his Sahih (4686): \"Narrated Abu Musa: Allah's Messenger (ﷺ) said, 'Allah gives respite to the oppressor, but when He takes him over, He never releases him.' Then he recited: 'Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: Painful indeed, and severe is His seizure.' (11:102)\" Muslim records it as well.",
            "bn": "সংগৃহীত কোনো তাফসীর ২২:৪৬ আয়াতের সঙ্গে সরাসরি নবী ﷺ-এর কোনো হাদীস জোড়েনি। আয়াতগুচ্ছের আলোচনায় ইবন কাসীর একটি হাদীস জুড়েছেন ২২:৪৪ আয়াতের সঙ্গে, যেখানে আছে: আমি কাফিরদের অবকাশ দিয়েছিলাম, তারপর তাদের পাকড়াও করেছিলাম। বুখারী তাঁর সহীহ গ্রন্থে (৪৬৮৬) বর্ণনা করেছেন, আবূ মূসা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন, তখন আর ছাড়েন না।\" তারপর তিনি পড়লেন: \"এমনই তোমার রবের পাকড়াও, যখন তিনি জনপদগুলোকে পাকড়াও করেন, যখন সেগুলো জুলুমে লিপ্ত থাকে। নিশ্চয়ই তাঁর পাকড়াও যন্ত্রণাদায়ক, কঠোর।\" (১১:১০২) মুসলিমও হাদীসটি বর্ণনা করেছেন।"
          },
          {
            "en": "Al-Qurtubi also relays, from Qatada and Sa'id ibn Jubayr, that this verse came down about Ibn Umm Maktum, the blind Companion, and from Ibn Abbas and Muqatil that when 17:72 was revealed, whoever is blind in this world is blind in the Hereafter, he asked whether he, blind in this world, would be blind in the next. Al-Qurtubi gives no chain for it, and none of the other commentators fetched here mentions it. This article therefore does not treat it as the verse's occasion, and reads the verse by its place after 22:45.",
            "bn": "কুরতুবী আরও একটি বর্ণনা আনেন। কাতাদা ও সাঈদ ইবন জুবাইর থেকে: এ আয়াত নাজিল হয়েছিল অন্ধ সাহাবী ইবন উম্মে মাকতূম (রাঃ)-কে কেন্দ্র করে। ইবন আব্বাস ও মুকাতিল থেকে: যখন ১৭:৭২ নাজিল হল, যে এ দুনিয়ায় অন্ধ সে আখিরাতেও অন্ধ, তখন তিনি জিজ্ঞেস করেছিলেন, দুনিয়ায় তো তিনি অন্ধ, তবে কি আখিরাতেও অন্ধ থাকবেন? কুরতুবী এর কোনো সনদ দেননি। এখানে দেখা অন্য তাফসীরকারদের কেউ এর উল্লেখও করেননি। তাই এই লেখা একে আয়াতের শানে নুযূল হিসেবে ধরছে না। আয়াতটিকে পড়ছে তার অবস্থান দিয়ে, ২২:৪৫ আয়াতের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Against the Living",
          "bn": "জীবিতদের উপর কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The towns of 22:45 are peoples the Qur'an names as having denied their messengers, and the verse describes what the text describes: their end, and the lesson Makka's deniers were asked to draw from it. It licenses nothing against any living person or community, including anyone who lives today among ancient ruins or in the lands once theirs. Its charge points inward. The commentators place the blindness in the heart of whoever sees and hears without reflecting, and that description can fit any reader at all.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ২২:৪৫ আয়াতের জনপদগুলো সেই জাতি, যাদের কথা কুরআন বলেছে রসূলদের মিথ্যা বলার কারণে। আয়াতটি শুধু তা-ই বর্ণনা করে, যা কুরআনের বর্ণনায় আছে: তাদের পরিণাম, আর সেখান থেকে মক্কার মিথ্যারোপকারীদের কী শিক্ষা নিতে বলা হয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যারা আজ প্রাচীন ধ্বংসাবশেষের পাশে বা ওই জাতিগুলোর পুরোনো ভূমিতে বাস করে, তাদের বিরুদ্ধেও না। আয়াতের অভিযোগ ভেতরের দিকে। তাফসীরকারেরা অন্ধত্বকে রাখেন সেই মানুষের অন্তরে, যে দেখে আর শোনে কিন্তু চিন্তা করে না। এ বর্ণনা যেকোনো পাঠকের বেলায় খাটতে পারে।"
          },
          {
            "en": "The passage then moves on in 22:47 and 22:48: they urge the Prophet ﷺ to hasten the punishment, Allah does not break His promise, a day with your Lord is like a thousand years of your counting, and many a town was given respite while doing wrong, then seized. The ruins come first, then the respite. What the commentators draw from the verse for its reader is that sight must reach the heart.",
            "bn": "এরপর ২২:৪৭ ও ২২:৪৮ আয়াতে কথা এগিয়ে যায়। তারা নবী ﷺ-কে শাস্তি তাড়াতাড়ি আনতে বলে। আল্লাহ তাঁর ওয়াদা ভঙ্গ করেন না। তোমার রবের কাছে একদিন তোমাদের গণনার হাজার বছরের মতো। কত জনপদকে জুলুমে লিপ্ত থাকা অবস্থায় অবকাশ দেওয়া হয়েছিল, তারপর পাকড়াও করা হয়েছিল। আগে ধ্বংসস্তূপ, তারপর অবকাশের কথা। তাফসীরকারদের ভাষায়, পাঠকের কাছে আয়াতটির দাবি একটাই: চোখের দেখা যেন অন্তর পর্যন্ত পৌঁছায়।"
          }
        ]
      }
    ]
  },
  "22:48": {
    "sections": [
      {
        "h": {
          "en": "One Opening, Two Verses",
          "bn": "এক সূচনা, দুই আয়াত"
        },
        "p": [
          {
            "en": "Wa-ka-ayyin min qaryatin amlaytu laha wa-hiya zalimatun, thumma akhadhtuha, wa-ilayya al-masir: and how many a town I gave respite while it was doing wrong, then I seized it, and to Me is the final return. The passage behind it has named the peoples who denied their messengers, in 22:42 to 22:44, and closed that list with fa-amlaytu lil-kafirina thumma akhadhtuhum: so I gave the disbelievers respite, then I seized them. Verse 48 takes that same pair of verbs and spreads it over towns beyond counting.",
            "bn": "ওয়া কাআইয়্যিন মিন কারইয়াতিন আমলাইতু লাহা ওয়া হিয়া যালিমাতুন, সুম্মা আখাযতুহা, ওয়া ইলাইয়্যাল মাসীর: কত জনপদকে আমি অবকাশ দিয়েছি, অথচ তারা তখন অন্যায়ে লিপ্ত ছিল, তারপর আমি তাকে পাকড়াও করেছি, আর শেষ প্রত্যাবর্তন আমারই কাছে। এর আগে ২২:৪২ থেকে ২২:৪৪ আয়াতে সেই জাতিগুলোর নাম এসেছে, যারা নিজেদের রাসূলদের অস্বীকার করেছিল। তালিকাটা শেষ হয়েছে এই কথায়: ফা আমলাইতু লিল কাফিরীনা সুম্মা আখাযতুহুম, আমি কাফিরদের অবকাশ দিয়েছিলাম, তারপর পাকড়াও করেছিলাম। ৪৮ নম্বর আয়াত ঠিক ওই দুটি ক্রিয়াকেই তুলে নিয়ে ছড়িয়ে দেয় অগণিত জনপদের উপর।"
          },
          {
            "en": "The opening words have been heard before. Verse 22:45 began fa-ka-ayyin min qaryatin ahlaknaha wa-hiya zalimatun: and how many a town We destroyed while it was doing wrong, so that it lies fallen on its roofs, with an abandoned well and a lofty palace. Side by side, the two verses share their first words and their middle clause. Verse 45 looks at the town after the end, at what is left standing. Verse 48 looks at the time before the end, when the wrong was under way and no punishment had yet come.",
            "bn": "শুরুর শব্দগুলো পাঠক আগেও শুনেছেন। ২২:৪৫ আয়াত শুরু হয়েছিল এভাবে: ফা কাআইয়্যিন মিন কারইয়াতিন আহলাকনাহা ওয়া হিয়া যালিমাতুন, কত জনপদ আমি ধ্বংস করেছি যখন তারা অন্যায় করছিল। ফলে সেগুলো ছাদসহ ধসে পড়ে আছে, পড়ে আছে পরিত্যক্ত কূপ আর সুউচ্চ প্রাসাদ। দুটি আয়াত পাশাপাশি রাখলে দেখা যায়, প্রথম শব্দগুলো আর মাঝের অংশটা একই। ৪৫ নম্বর আয়াত তাকায় শেষের পরের দিকে, যা টিকে আছে তার দিকে। ৪৮ নম্বর আয়াত তাকায় শেষের আগের সময়ে, যখন অন্যায় চলছিল, অথচ শাস্তি তখনো আসেনি।"
          },
          {
            "en": "The wording shifts as well. In 22:45 the verb is ahlaknaha, We destroyed it; in 22:48 the speaker is singular throughout: amlaytu, akhadhtuha, ilayya, I gave respite, I seized, to Me. Al-Baghawi records that the people of Basra and Ya'qub read the earlier verb as ahlaktuha, in the singular, while the others read ahlaknaha in the plural of majesty. None of the commentators fetched for this verse stops to explain why the opening repeats. What they do explain is why verse 48 stands where it does, straight after 22:47.",
            "bn": "শব্দেও একটা বদল আছে। ২২:৪৫ আয়াতে ক্রিয়া হলো আহলাকনাহা, আমরা ধ্বংস করেছি। ২২:৪৮ আয়াতে বক্তা আগাগোড়া একবচন: আমলাইতু, আখাযতুহা, ইলাইয়্যা। আমি অবকাশ দিয়েছি, আমি পাকড়াও করেছি, আমারই কাছে। বাগাভী জানান, বসরার কারীগণ ও ইয়াকূব আগের আয়াতের ক্রিয়াটি পড়েছেন আহলাকতুহা, অর্থাৎ একবচনে। বাকিরা পড়েছেন আহলাকনাহা, মর্যাদা বোঝানো বহুবচনে। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কেউই শুরুর কথাটা কেন ফিরে এল, তা নিয়ে থামেননি। তাঁরা ব্যাখ্যা করেছেন অন্য একটা জিনিস: ৪৮ নম্বর আয়াত ঠিক ২২:৪৭ আয়াতের পরেই কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer to the Hurried",
          "bn": "তাড়া দেওয়া লোকদের জবাব"
        },
        "p": [
          {
            "en": "Verse 22:47 reports the demand: and they urge you to hasten the punishment. Ibn Kathir identifies the speakers as disbelievers who deny Allah, His Book, His Messenger and the Last Day, and sets beside their demand two others the Qur'an records: O Allah, if this is the truth from You, rain stones on us from the sky (8:32), and our Lord, hasten our share to us before the Day of Reckoning (38:16). Allah will not fail His promise, he adds, meaning the Hour, vengeance on His enemies and honour for His friends.",
            "bn": "২২:৪৭ আয়াত দাবিটা তুলে ধরে: তারা তোমাকে শাস্তি তাড়াতাড়ি আনতে বলে। ইবন কাসীরের মতে এরা সেই কাফির, যারা আল্লাহ, তাঁর কিতাব, তাঁর রাসূল ও আখিরাতকে অস্বীকার করে। তাদের এ দাবির পাশে তিনি কুরআনে উল্লেখিত আরও দুটি দাবি রাখেন। একটি: হে আল্লাহ, এটা যদি তোমার পক্ষ থেকে সত্য হয়, তবে আকাশ থেকে আমাদের উপর পাথর বর্ষণ করো (৮:৩২)। আরেকটি: হে আমাদের রব, হিসাবের দিনের আগেই আমাদের ভাগটা তাড়াতাড়ি দিয়ে দাও (৩৮:১৬)। তিনি আরও বলেন, আল্লাহ তাঁর ওয়াদা ভঙ্গ করেন না। সে ওয়াদা হলো কিয়ামত কায়েম করা, শত্রুদের থেকে প্রতিশোধ নেওয়া আর বন্ধুদের সম্মান দেওয়া।"
          },
          {
            "en": "He then reads the clause about a day with your Lord being like a thousand years of your counting as a statement that Allah does not hurry: He knows He is able to exact His due and that nothing escapes Him, even if He postpones, waits and gives respite. The Arabic word he uses for that last is amla, the verb of 22:48. For this reason, he writes, He says after this: and how many a town I gave respite. In his reading the second count of towns is the reply to the hasty demand.",
            "bn": "এরপর তিনি 'তোমার রবের কাছে একদিন তোমাদের গণনার হাজার বছরের মতো' কথাটিকে পড়েন এভাবে: আল্লাহ তাড়াহুড়া করেন না। তিনি জানেন, প্রতিশোধ নেওয়ার ক্ষমতা তাঁর আছে, কিছুই তাঁর হাত ফসকে যায় না, তিনি সময় পিছিয়ে দিলেও, অপেক্ষা করলেও, অবকাশ দিলেও। শেষ কথাটার জন্য তিনি যে আরবি শব্দ ব্যবহার করেন তা আমলা, অর্থাৎ ২২:৪৮ আয়াতেরই ক্রিয়া। তারপর লেখেন: এ কারণেই এর পরে তিনি বলেছেন, কত জনপদকে আমি অবকাশ দিয়েছি। তাঁর পাঠে জনপদের এই দ্বিতীয় হিসাব হলো তাড়াহুড়ার দাবির জবাব।"
          },
          {
            "en": "At-Tabari draws the same line from the other end. After glossing the verse, he turns it toward the Prophet's ﷺ own time: so likewise is the state of those of your people, the idolaters, who hasten the punishment. Even if I give them respite until the terms I have fixed for them, I will seize them with punishment and kill them by the sword, and after that their destination is to Me. For him the verse is the history of earlier towns, told as an answer to the people who were asking for their own end.",
            "bn": "তাবারী একই রেখা টানেন অন্য প্রান্ত থেকে। আয়াতের ব্যাখ্যা শেষে তিনি একে ফেরান নবী ﷺ-এর নিজের সময়ের দিকে: তোমার কওমের যে মুশরিকরা শাস্তি তাড়াতাড়ি চায়, তাদের অবস্থাও এমনই। তাদের জন্য যে মেয়াদ আমি ঠিক করে রেখেছি, সে পর্যন্ত অবকাশ দিলেও আমি তাদের শাস্তি দিয়ে পাকড়াও করব, তলোয়ারে তাদের হত্যা করব। তারপর তাদের ফিরে আসা আমারই কাছে। তাবারীর কাছে আয়াতটি তাই আগের জনপদগুলোর ইতিহাস, যা শোনানো হয়েছে সেই লোকদের জবাবে, যারা নিজেদের সর্বনাশই চেয়ে বসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses on a Single Verb",
          "bn": "একটি ক্রিয়ার নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators gloss amlaytu almost with one voice. At-Tabari: amhaltuhum wa-akhkhartu 'adhabahum, I gave them time and put off their punishment, and then, so I did not hasten their punishment. Al-Baghawi says only amhaltuha, I granted it time. Al-Qurtubi has amhaltuha ma'a 'utuwwiha, I granted it time despite its insolence. As-Sa'di lengthens it: amhaltuha muddatan tawilah, I granted it time for a long while. The Muyassar puts it as I gave them time and did not rush them with the penalty.",
            "bn": "আমলাইতু শব্দের ব্যাখ্যায় তাফসীরকারেরা প্রায় একই সুরে কথা বলেন। তাবারী বলেন: আমহালতুহুম ওয়া আখখারতু আযাবাহুম, আমি তাদের সময় দিয়েছি আর তাদের শাস্তি পিছিয়ে দিয়েছি। সঙ্গে যোগ করেন: তাই তাদের শাস্তিতে আমি তাড়াহুড়া করিনি। বাগাভী শুধু বলেন আমহালতুহা, আমি তাকে সময় দিয়েছি। কুরতুবীর ভাষায় আমহালতুহা মাআ উতুওয়্যিহা, তার ঔদ্ধত্য সত্ত্বেও তাকে সময় দিয়েছি। সা'দী একটু বাড়িয়ে বলেন: আমহালতুহা মুদ্দাতান তাওয়ীলাহ, দীর্ঘ সময় ধরে অবকাশ দিয়েছি। মুয়াসসারের ভাষায়: আমি তাদের সময় দিয়েছি, শাস্তি দিতে তাড়াহুড়া করিনি।"
          },
          {
            "en": "Ibn Kathir, on the same verb in 22:44, glosses it as I delayed and postponed. The two verses use it in the same order: first the respite, then thumma, then the seizure. In 22:44 the respite was given to named peoples, the people of Nuh (AS), Ad, Thamud and the rest; in 22:48 it reaches how many a town, a count the verse leaves open. At-Tabari, as the previous section showed, sets the Prophet's ﷺ own people inside that open count.",
            "bn": "২২:৪৪ আয়াতে একই ক্রিয়ার ব্যাখ্যায় ইবন কাসীর বলেন: আমি দেরি করেছি, পিছিয়ে দিয়েছি। দুটি আয়াতে ক্রিয়াটি আসে একই ক্রমে। প্রথমে অবকাশ, তারপর সুম্মা, তারপর পাকড়াও। ২২:৪৪ আয়াতে অবকাশ পেয়েছিল নাম ধরে বলা জাতিগুলো: নূহ (আঃ)-এর কওম, আদ, সামূদ ও অন্যরা। ২২:৪৮ আয়াতে তা পৌঁছায় 'কত জনপদ' পর্যন্ত, যার সংখ্যা আয়াত খোলা রেখে দিয়েছে। আগের অংশে দেখা গেছে, তাবারী এই খোলা হিসাবের ভেতরে নবী ﷺ-এর নিজের কওমকেও রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrongdoing Inside the Respite",
          "bn": "অবকাশের ভেতরেও জুলুম"
        },
        "p": [
          {
            "en": "Wa-hiya zalimah, while it was doing wrong: the respite and the wrongdoing ran together. As-Sa'di glosses the clause as ma'a zulmihim, along with their wrong, and al-Qurtubi's ma'a 'utuwwiha says the same. The commentators also name the wrong. At-Tabari: they associated others with Allah and opposed His command, and that was the wrong Allah described them with. The Muyassar: the towns did wrong through their people's persistence in disbelief. Ibn Kathir, on the identical phrase in 22:45, says they were rejecting their messengers.",
            "bn": "ওয়া হিয়া যালিমাহ, অথচ সে জুলুমে লিপ্ত ছিল। অর্থাৎ অবকাশ আর অন্যায় একসঙ্গে চলছিল। সা'দী এ অংশের ব্যাখ্যা করেন মাআ যুলমিহিম, তাদের জুলুম থাকা অবস্থায়। কুরতুবীর মাআ উতুওয়্যিহা কথাটাও একই কথা বলে। তাফসীরকারেরা জুলুমটা কী, তাও বলে দেন। তাবারী বলেন: তারা আল্লাহর সঙ্গে শরীক করত, তাঁর আদেশের বিরোধিতা করত, আর এটাই সেই জুলুম যা দিয়ে আল্লাহ তাদের বর্ণনা করেছেন। মুয়াসসার বলে: জনপদগুলোর জুলুম ছিল তাদের অধিবাসীদের কুফরিতে অটল থাকা। ২২:৪৫ আয়াতের হুবহু একই কথার ব্যাখ্যায় ইবন কাসীর বলেন: তারা তাদের রাসূলদের অস্বীকার করছিল।"
          },
          {
            "en": "As-Sa'di draws the sharpest line from this clause. Their hurrying into wrong, he writes, did not oblige Us to hurry into punishment: fa-lam yakun mubadaratuhum bil-zulmi mujiban li-mubadaratina bil-'uqubah. The wrongdoer moves fast, and the response does not match his pace. On this reading the town is not spared because its wrong went unseen. It is spared for a time because He who grants the respite is pressed neither by the wrongdoer's speed nor by the demand recorded in 22:47.",
            "bn": "এ অংশ থেকে সবচেয়ে ধারালো কথাটা বের করেন সা'দী। তিনি লেখেন: ফা লাম ইয়াকুন মুবাদারাতুহুম বিয যুলমি মূজিবান লি মুবাদারাতিনা বিল উকূবাহ। তারা জুলুমে তাড়াহুড়া করেছে বলেই আমাদের শাস্তিতে তাড়াহুড়া করতে হবে, এমন নয়। জালিম দ্রুত ছোটে, কিন্তু জবাব তার গতির সঙ্গে তাল মেলায় না। এ পাঠে জনপদটা ছাড় পায় না এজন্য যে তার অন্যায় কারও চোখে পড়েনি। কিছুকাল ছাড় পায় কারণ যিনি অবকাশ দেন, তাঁকে জালিমের গতিও তাড়া দিতে পারে না, ২২:৪৭ আয়াতের দাবিও না।"
          },
          {
            "en": "The town also stands for its people. At-Tabari glosses the verse's feminine it with them, and moves straight from the town to those who lived in it: I gave them time, they associated others with Allah. Al-Qurtubi says the same of the parallel verse, 22:45: We destroyed it means We destroyed its people, and the Muyassar's gloss there speaks of the towns' people too. The walls were never the subject. The fallen roofs, the well and the palace of verse 45 are what remained when the people were gone.",
            "bn": "জনপদ বলতে এখানে তার মানুষ। আয়াতে সর্বনামটা স্ত্রীলিঙ্গ একবচন, জনপদকে বোঝায়। তাবারী তার ব্যাখ্যা করেন বহুবচনে, জনপদ থেকে সোজা চলে যান এর বাসিন্দাদের কাছে: আমি তাদের সময় দিয়েছি, তারা আল্লাহর সঙ্গে শরীক করত। ২২:৪৫ আয়াত সম্পর্কে কুরতুবীও একই কথা বলেন: 'আমরা তাকে ধ্বংস করেছি' মানে তার অধিবাসীদের ধ্বংস করেছি। সেখানে মুয়াসসারও জনপদের অধিবাসীদের কথাই বলে। দেয়াল কখনো আসল বিষয় ছিল না। ৪৫ নম্বর আয়াতের ধসে পড়া ছাদ, কূপ আর প্রাসাদ হলো মানুষগুলো চলে যাওয়ার পর যা পড়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "When Delay Breeds Delusion",
          "bn": "দেরি যখন ধোঁকা হয়ে ওঠে"
        },
        "p": [
          {
            "en": "The Muyassar adds a word the other glosses leave unsaid: fa-ghtarru. I gave them time and did not rush them with the penalty, so they were deceived. The respite itself became the occasion of their delusion, as if the absence of punishment were proof that none was coming. As-Sa'di ends his comment by turning this into a warning for the verse's own hearers: let these wrongdoers beware of Allah's punishment descending on them, wa-la yaghtarru bil-imhal, and let them not be deceived by the respite.",
            "bn": "অন্যরা যে কথাটা মুখে আনেননি, মুয়াসসার সেটা একটি শব্দে বলে দেয়: ফাগতাররূ। আমি তাদের সময় দিয়েছি, শাস্তি দিতে তাড়াহুড়া করিনি, ফলে তারা ধোঁকায় পড়েছে। অবকাশটাই হয়ে দাঁড়াল তাদের আত্মপ্রবঞ্চনার উপলক্ষ। শাস্তি আসেনি, তাই ধরে নিল আর আসবেও না। সা'দী তাঁর ব্যাখ্যা শেষ করেন এ কথাকে আয়াতের তখনকার শ্রোতাদের জন্য সতর্কবাণী বানিয়ে: এই জালিমরা যেন আল্লাহর শাস্তি নেমে আসার ব্যাপারে সাবধান হয়, ওয়া লা ইয়াগতাররূ বিল ইমহাল, আর অবকাশ দেখে যেন ধোঁকা না খায়।"
          },
          {
            "en": "The verb amlaytu echoes a saying of the Prophet ﷺ that Ibn Kathir cites on the same verb in 22:44; no fetched commentary attaches a hadith to 22:48 by name. Al-Bukhari records it in his Sahih (4686): \"Narrated Abu Musa: Allah's Messenger (ﷺ) said, 'Allah gives respite to the oppressor, but when He takes him over, He never releases him.' Then he recited: 'Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: Painful indeed, and severe is His seizure.' (11:102)\" Muslim records it as well. Its yumli is the verb of amlaytu, and 11:102 shares wa-hiya zalimah with 22:48.",
            "bn": "আমলাইতু ক্রিয়াটির প্রতিধ্বনি আছে নবী ﷺ-এর একটি বাণীতে। ইবন কাসীর হাদীসটি এনেছেন ২২:৪৪ আয়াতে, যেখানে একই ক্রিয়া আছে। ২২:৪৮ আয়াতের নাম ধরে সংগৃহীত কোনো তাফসীর কোনো হাদীস জোড়েনি। বুখারী তাঁর সহীহ গ্রন্থে (৪৬৮৬) বর্ণনা করেছেন, আবূ মূসা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন, তখন আর ছাড়েন না।\" তারপর তিনি পড়লেন: \"এমনই তোমার রবের পাকড়াও, যখন তিনি জনপদগুলোকে পাকড়াও করেন, যখন সেগুলো জুলুমে লিপ্ত থাকে। নিশ্চয়ই তাঁর পাকড়াও যন্ত্রণাদায়ক, কঠোর।\" (১১:১০২) মুসলিমও হাদীসটি বর্ণনা করেছেন। হাদীসের ক্রিয়া ইউমলী আর আয়াতের আমলাইতু একই শব্দমূল থেকে। আর ১১:১০২ আয়াতেও আছে ২২:৪৮ আয়াতের সেই অংশ: ওয়া হিয়া যালিমাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Taking Came",
          "bn": "তারপর এল পাকড়াও"
        },
        "p": [
          {
            "en": "Thumma akhadhtuha, then I seized it. Al-Qurtubi adds only bil-'adhab, with punishment. At-Tabari: I seized it with punishment and punished it in this world by bringing down Our penalty on them. The Muyassar: then I seized them with My punishment in this world. The commentators therefore place this seizure inside the world, before the return named in the verse's last clause. The verse does not say how long the respite ran before thumma; as-Sa'di's long while is as far as the commentators go.",
            "bn": "সুম্মা আখাযতুহা, তারপর আমি তাকে পাকড়াও করেছি। কুরতুবী শুধু যোগ করেন বিল আযাব, শাস্তি দিয়ে। তাবারী বলেন: শাস্তি দিয়ে তাকে পাকড়াও করেছি, তাদের উপর আমাদের সাজা নামিয়ে দুনিয়াতেই তাকে শাস্তি দিয়েছি। মুয়াসসার বলে: তারপর দুনিয়াতে আমার শাস্তি দিয়ে তাদের পাকড়াও করেছি। কাজেই তাফসীরকারেরা এই পাকড়াওকে রাখেন দুনিয়ার ভেতরে, আয়াতের শেষ অংশে বলা প্রত্যাবর্তনের আগে। সুম্মা আসার আগে অবকাশ কতদিন চলেছিল, আয়াত তা বলে না। সা'দীর 'দীর্ঘ সময়' পর্যন্তই তাফসীরকারেরা যান।"
          },
          {
            "en": "At-Tabari's application to the Prophet's ﷺ own people makes the worldly seizure concrete: I will seize them with punishment and kill them by the sword. He names no battle in the passage fetched here, and this article does not supply one. What his gloss shows is how he read the verse: as an assurance that the respite granted to the hasteners of 22:47 had a term, and that the term was fixed by Allah, not set by their demand.",
            "bn": "নবী ﷺ-এর নিজের কওমের উপর আয়াতটি প্রয়োগ করতে গিয়ে তাবারী দুনিয়ার পাকড়াওকে স্পষ্ট করে দেন: আমি তাদের শাস্তি দিয়ে পাকড়াও করব, তলোয়ারে তাদের হত্যা করব। এখানে সংগৃহীত অংশে তিনি কোনো যুদ্ধের নাম বলেননি, এ লেখাও কোনো নাম বসাচ্ছে না। তাঁর ব্যাখ্যা থেকে বোঝা যায় তিনি আয়াতটি কীভাবে পড়েছেন। ২২:৪৭ আয়াতে যারা তাড়া দিচ্ছিল, তাদের অবকাশের একটা মেয়াদ ছিল। সে মেয়াদ ঠিক করেছিলেন আল্লাহ, তাদের দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Every Road Ends",
          "bn": "সব পথ যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Wa-ilayya al-masir, and to Me is the return, is not a restatement of the seizure. At-Tabari: and to Me is their destination too, after their destruction, when they meet a punishment that does not cease. The Muyassar: to Me is their return after their destruction, and I will punish them as they deserve. As-Sa'di: along with its punishment in this world, it will return to Allah, who will punish it for its sins. All three read the clause as a second stage, beyond the worldly seizure.",
            "bn": "ওয়া ইলাইয়্যাল মাসীর, আর ফিরে আসা আমারই কাছে। এ কথা পাকড়াওয়ের পুনরাবৃত্তি নয়। তাবারী বলেন: ধ্বংসের পরেও তাদের গন্তব্য আমারই কাছে, তখন তারা এমন শাস্তির মুখোমুখি হবে যা কখনো থামবে না। মুয়াসসার বলে: ধ্বংসের পর তাদের ফিরে আসা আমার কাছে, তখন তাদের প্রাপ্য শাস্তি দেব। সা'দী বলেন: দুনিয়ার শাস্তির পাশাপাশি সে আল্লাহর কাছে ফিরে যাবে, আর তিনি তার গুনাহের জন্য তাকে শাস্তি দেবেন। তিনজনই অংশটিকে পড়েন দ্বিতীয় ধাপ হিসেবে, দুনিয়ার পাকড়াওয়ের ওপারে।"
          },
          {
            "en": "So the verse ends on the thing a respite most easily hides. A town given time sees only that the punishment has not come. The seizure ends that illusion in this world, and the closing clause says that even the seizure is not the end of the account. The passage then turns, in 22:49 to 22:51, to the Prophet ﷺ as a clear warner, with forgiveness and noble provision for those who believe and do good, and the Fire for those who strive against the verses.",
            "bn": "অবকাশ যে জিনিসটা সবচেয়ে সহজে আড়াল করে, আয়াত শেষ হয় ঠিক সেটা দিয়েই। সময় পাওয়া জনপদ শুধু এটুকু দেখে যে শাস্তি আসেনি। দুনিয়াতে পাকড়াও এসে সে ভুল ভেঙে দেয়। আর শেষ অংশ জানিয়ে দেয়, পাকড়াওতেও হিসাব শেষ হয় না। এরপর ২২:৪৯ থেকে ২২:৫১ আয়াতে প্রসঙ্গ ফেরে নবী ﷺ-এর দিকে, যিনি সুস্পষ্ট সতর্ককারী। যারা ঈমান আনে ও সৎকাজ করে তাদের জন্য মাগফিরাত আর সম্মানজনক রিযিক। আর যারা আয়াতগুলোকে ব্যর্থ করতে চেষ্টা চালায়, তাদের জন্য জাহান্নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Map of Today",
          "bn": "আজকের মানচিত্র এটি নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic commentary under 22:48 goes on to narrations about the measure of the day in 22:47, not about the respite. Among them is a report at-Tirmidhi records (2353): \"Abu Hurairah narrated that the Messenger of Allah (s.a.w) said: 'The poor are admitted into Paradise before the rich, by five hundred years, (i.e.) half a day.'\" At-Tirmidhi grades it hasan sahih. It explains the thousand years of the previous verse, and it is noted here only because the commentary sets it beside this one.",
            "bn": "২২:৪৮ আয়াতের নিচে ইবন কাসীরের আরবি তাফসীর এরপর যে বর্ণনাগুলো আনে, সেগুলো অবকাশ নিয়ে নয়, ২২:৪৭ আয়াতের দিনের পরিমাপ নিয়ে। তার একটি তিরমিযী বর্ণনা করেছেন (২৩৫৩): আবূ হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"দরিদ্ররা ধনীদের পাঁচশো বছর আগে জান্নাতে প্রবেশ করবে, অর্থাৎ অর্ধেক দিন আগে।\" তিরমিযী একে হাসান সহীহ বলেছেন। হাদীসটি আগের আয়াতের হাজার বছরের ব্যাখ্যা। এখানে উল্লেখ করা হলো শুধু এজন্য যে তাফসীরে এটি এ আয়াতের পাশে রাখা।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of towns that the text describes as doing wrong, given respite and then seized by Allah. It names none of them, and the commentators fetched here name none either. It licenses nothing against any living person or community. It does not entitle anyone to point at a present-day city, a disaster or a people and declare it one of these towns, and it hands no human being the seizure that the verse keeps for the One who says I.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতে সেসব জনপদের কথা, যাদের আল্লাহর কালাম জালিম বলে বর্ণনা করেছে, যারা অবকাশ পেয়েছিল, তারপর আল্লাহ তাদের পাকড়াও করেছেন। আয়াত তাদের কারও নাম বলেনি, এখানে সংগৃহীত তাফসীরকারেরাও বলেননি। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো শহর, কোনো দুর্যোগ বা কোনো জাতির দিকে আঙুল তুলে 'এ সেই জনপদ' বলার অধিকার কাউকে দেয় না। আর যে পাকড়াও আয়াত রেখেছে 'আমি' বলা সেই একজনের হাতে, তা কোনো মানুষের হাতে তুলে দেয় না।"
          },
          {
            "en": "What it does hand the reader is a way to read quiet. A wrong that has brought no consequence yet has not thereby been approved; in the verse's terms it may simply be running inside a respite. That cuts two ways for a believer. It leaves no room for gloating over another person's apparent escape, since the timing belongs to Allah alone, and no room for treating one's own unpunished faults as settled. The respite is real time, and the verse's last word says where all of it leads.",
            "bn": "পাঠকের হাতে আয়াত বরং তুলে দেয় নীরবতাকে বোঝার একটা উপায়। কোনো অন্যায়ের ফল এখনো দেখা দেয়নি বলেই তা অনুমোদন পেয়ে যায় না। আয়াতের ভাষায়, হয়তো তা কেবল অবকাশের ভেতর দিয়ে চলছে। একজন মুমিনের জন্য এর দুই দিক। অন্যের আপাত বেঁচে যাওয়া দেখে উল্লাস করার সুযোগ নেই, কারণ সময়টা একমাত্র আল্লাহর হাতে। আবার নিজের যে ভুলের সাজা হয়নি, তাকে চুকে যাওয়া হিসাব ভাবারও সুযোগ নেই। অবকাশ সত্যিকারের সময়, আর আয়াতের শেষ কথাটাই বলে দেয়, এ সময় কোথায় গিয়ে শেষ হয়।"
          }
        ]
      }
    ]
  },
  "22:49": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Towns",
          "bn": "জনপদের কথার পর আট শব্দ"
        },
        "p": [
          {
            "en": "Qul ya ayyuha-n-nasu, innama ana lakum nadhirun mubin: say, O people, I am only a clear warner to you. In Arabic it is eight words, and it opens with a command. The Prophet ﷺ is not speaking on his own initiative here; he is told what to say. The verse comes straight after two verses about a punishment that was being demanded. In 22:47 the deniers urge him to hasten it, and in 22:48 Allah speaks of towns He gave respite while they did wrong, and then seized.",
            "bn": "কুল ইয়া আইয়ুহান নাসু, ইন্নামা আনা লাকুম নাযীরুম মুবীন: বলো, হে মানুষ, আমি তোমাদের জন্য কেবল এক সুস্পষ্ট সতর্ককারী। আরবিতে আটটি শব্দ, আর শুরুটা একটি আদেশ দিয়ে। নবী ﷺ এখানে নিজে থেকে কথা বলছেন না, কী বলতে হবে তা তাঁকে বলে দেওয়া হচ্ছে। আয়াতটি আসে এমন দুটি আয়াতের ঠিক পরে, যেখানে এক শাস্তির দাবি উঠেছিল। ২২:৪৭ আয়াতে অস্বীকারকারীরা তাঁকে শাস্তি তাড়াতাড়ি আনতে বলে। ২২:৪৮ আয়াতে আল্লাহ সেই জনপদগুলোর কথা বলেন, যাদের তিনি জুলুমের মধ্যেই অবকাশ দিয়েছিলেন, তারপর পাকড়াও করেছিলেন।"
          },
          {
            "en": "Ibn Kathir places the command at exactly that point. Allah says this to His Prophet, he writes, when the disbelievers demanded that the punishment fall on them and pressed him to hasten it. At-Tabari reaches the same occasion from inside the reply: in his paraphrase the Prophet ﷺ speaks of the hastening which you press me for, so the demand is already present when the words are spoken. So the passage turns from the towns of the past to the people standing in front of him.",
            "bn": "ইবন কাসীর আদেশটিকে ঠিক এই জায়গাতেই বসান। তিনি লেখেন, কাফিররা যখন দাবি করল যে শাস্তি তাদের উপর নেমে আসুক, আর তা তাড়াতাড়ি আনার জন্য তাঁকে চাপ দিল, তখন আল্লাহ তাঁর নবীকে এ কথা বলতে বলেন। তাবারী একই প্রেক্ষাপটে পৌঁছান জবাবের ভেতর থেকে। তাঁর ভাষ্যে নবী ﷺ নিজেই উল্লেখ করেন সেই তাড়াহুড়োর কথা, যার জন্য তোমরা আমাকে চাপ দিচ্ছ। অর্থাৎ কথাগুলো যখন বলা হচ্ছে, দাবিটা তখন সামনেই আছে। এভাবে আলোচনা অতীতের জনপদ ছেড়ে ঘুরে দাঁড়ায় তাঁর সামনে উপস্থিত মানুষগুলোর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Makka, Disputers, or Everyone",
          "bn": "মক্কাবাসী, তর্কবাজ, না সবাই"
        },
        "p": [
          {
            "en": "Ya ayyuha-n-nas, O people: whom does the call reach? Al-Qurtubi answers in a short phrase, ya'ni ahla Makka, meaning the people of Makka. At-Tabari gives the addressees a description. Say, O Muhammad, he writes, to the idolaters of your people who dispute with you about Allah without knowledge, following every rebellious devil. Those last words echo the opening of the surah. Verse 22:3 reads: and of the people is he who disputes about Allah without knowledge and follows every rebellious devil. For at-Tabari, the people addressed here are the ones the surah began by describing.",
            "bn": "ইয়া আইয়ুহান নাস, হে মানুষ: ডাকটা কার কাছে পৌঁছায়? কুরতুবী জবাব দেন ছোট্ট এক কথায়, ইয়া'নী আহলা মাক্কা, অর্থাৎ মক্কার অধিবাসীরা। তাবারী শ্রোতাদের একটা পরিচয় দেন। তিনি লেখেন, হে মুহাম্মাদ, তোমার কওমের সেই মুশরিকদের বলো, যারা জ্ঞান ছাড়াই আল্লাহ সম্পর্কে তোমার সঙ্গে তর্ক করে আর প্রত্যেক অবাধ্য শয়তানের পেছনে চলে। শেষ কথাগুলো সূরার শুরুর দিকের প্রতিধ্বনি। ২২:৩ আয়াতে আছে: মানুষের মধ্যে এমন লোক আছে যে জ্ঞান ছাড়াই আল্লাহ সম্পর্কে তর্ক করে আর প্রত্যেক অবাধ্য শয়তানের অনুসরণ করে। তাবারীর কাছে এখানে যাদের ডাকা হচ্ছে, তারা সেই লোকেরাই, যাদের বর্ণনা দিয়ে সূরাটি শুরু হয়েছিল।"
          },
          {
            "en": "As-Sa'di reads the same call at its widest. Allah commands His servant and Messenger Muhammad, he writes, to address the people all together: that he is truly the Messenger of Allah, giving good news of Allah's reward to the believers and warning the disbelievers and the wrongdoers of His punishment. On this reading the call is not limited to one city or one party of opponents. The surah itself uses the call more than once: it opens with O people, fear your Lord in 22:1, and returns to it in 22:5 and 22:73.",
            "bn": "সা'দী একই ডাককে পড়েন সবচেয়ে বড় পরিসরে। তিনি লেখেন, আল্লাহ তাঁর বান্দা ও রাসূল মুহাম্মাদকে আদেশ দিচ্ছেন সব মানুষকে একসঙ্গে সম্বোধন করতে। বলতে, তিনি সত্যিই আল্লাহর রাসূল। মুমিনদের তিনি আল্লাহর প্রতিদানের সুসংবাদ দেন, আর কাফির ও জালিমদের সতর্ক করেন তাঁর শাস্তি সম্পর্কে। এই পাঠে ডাকটা কোনো এক শহর বা এক দল বিরোধীর মধ্যে আটকে থাকে না। সূরাটি নিজেও এই ডাক একাধিকবার ব্যবহার করেছে। শুরুই হয়েছে ২২:১ আয়াতে, হে মানুষ, তোমাদের রবকে ভয় করো দিয়ে। এরপর আবার ফিরে এসেছে ২২:৫ ও ২২:৭৩ আয়াতে।"
          },
          {
            "en": "The three answers stand side by side, and none of the three argues against the others. Al-Qurtubi names a city, at-Tabari a party within it, and as-Sa'di everyone. On the first two readings the verse is a reply given to a particular crowd at a particular moment; on the third it is also a statement of the Messenger's role for all who hear it. This article does not choose between them.",
            "bn": "তিনটি জবাব পাশাপাশি দাঁড়িয়ে আছে, কেউ অন্যের বিরুদ্ধে যুক্তি দেননি। কুরতুবী বলেন একটি শহরের কথা, তাবারী সেই শহরের ভেতরের একটি দলের কথা, আর সা'দী সবার কথা। প্রথম দুই পাঠে আয়াতটি নির্দিষ্ট মুহূর্তে নির্দিষ্ট জনতার প্রতি দেওয়া জবাব। তৃতীয় পাঠে তা সেই সঙ্গে রাসূলের দায়িত্বের ঘোষণা, যে-ই তা শুনুক না কেন। এ লেখা তিনটির কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Only, and Nothing Further",
          "bn": "কেবল এটুকুই, এর বেশি নয়"
        },
        "p": [
          {
            "en": "Innama ana: I am only. The particle restricts. It does not say that he is a warner among other things; it says that in this matter warning is the whole of his part. Ibn Kathir spells out what lies inside that restriction. Allah sent me to you, he paraphrases, as a warner ahead of a severe punishment, and nothing of your reckoning is mine. Your affair belongs to Allah. If He wills, He hastens the punishment for you, and if He wills, He delays it.",
            "bn": "ইন্নামা আনা: আমি কেবল। শব্দটি সীমা টেনে দেয়। এ কথা বলে না যে তিনি অনেক কিছুর পাশাপাশি সতর্ককারীও। বলে, এই ব্যাপারে সতর্ক করাই তাঁর পুরো ভূমিকা। এই সীমার ভেতরে কী আছে, ইবন কাসীর তা খুলে বলেন। তাঁর ভাষ্যে নবী ﷺ বলছেন: আল্লাহ আমাকে তোমাদের কাছে পাঠিয়েছেন এক কঠিন শাস্তির আগে সতর্ককারী করে। তোমাদের হিসাবের কোনো কিছুই আমার দায়িত্বে নয়। তোমাদের ব্যাপার আল্লাহর হাতে। তিনি চাইলে শাস্তি তাড়াতাড়ি আনবেন, চাইলে পিছিয়ে দেবেন।"
          },
          {
            "en": "He goes on in the same voice. If He wills, He accepts the repentance of whoever turns to Him, and if He wills, He sends astray the one for whom wretchedness has been written. He is the One who does what He wills, wants and chooses. Then he closes with a verse of Surat ar-Ra'd: there is none to reverse His judgment, and He is swift in reckoning (13:41). Read this way, the restriction in innama is no admission of weakness. It hands the timing, the outcome and the reckoning to the One they belong to.",
            "bn": "একই ভঙ্গিতে তিনি আরও বলেন: তিনি চাইলে যে তাঁর দিকে ফেরে তার তওবা কবুল করেন, আর চাইলে যার ভাগ্যে দুর্ভাগ্য লেখা হয়েছে তাকে পথভ্রষ্ট করেন। তিনিই সেই সত্তা, যিনি যা চান, যা ইচ্ছা করেন আর যা বেছে নেন, তা-ই করেন। শেষে তিনি সূরা রা'দের একটি আয়াত আনেন: তাঁর ফয়সালা উল্টে দেওয়ার কেউ নেই, আর তিনি দ্রুত হিসাব গ্রহণকারী (১৩:৪১)। এভাবে পড়লে ইন্নামার সীমা দুর্বলতার স্বীকারোক্তি নয়। সময়, পরিণতি আর হিসাব, এই তিনটিকে তা তুলে দেয় তাঁর হাতে, যাঁর এগুলো প্রাপ্য।"
          },
          {
            "en": "Ibn Kathir does not quote it, but the verse just before the one he cites draws the same division in plain terms: upon you is only the notification, and upon Us is the account (13:40). The Muyassar glosses 22:49 in the same spirit: say, O Messenger, O people, I am nothing but a warner to you, conveying from Allah His message. Its ma ana illa, nothing but, does the work of the verse's innama. One task is named, and the sentence leaves no room for a second one.",
            "bn": "ইবন কাসীর আয়াতটি উদ্ধৃত করেননি, তবে তাঁর আনা আয়াতের ঠিক আগের আয়াতে একই ভাগাভাগি সরল ভাষায় আছে: তোমার দায়িত্ব শুধু পৌঁছে দেওয়া, আর হিসাব নেওয়ার কাজ আমার (১৩:৪০)। মুয়াসসার ২২:৪৯ আয়াতের ব্যাখ্যা দেয় একই সুরে: হে রাসূল, বলুন, হে মানুষ, আমি তোমাদের জন্য একজন সতর্ককারী ছাড়া কিছু নই, আল্লাহর পক্ষ থেকে তাঁর বার্তা পৌঁছে দিই। মুয়াসসারের মা আনা ইল্লা, অর্থাৎ ছাড়া কিছু নই, আয়াতের ইন্নামার কাজটাই করে। একটি দায়িত্বের নাম আসে, দ্বিতীয় কোনোটির জায়গা বাক্যে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Timing Is Not His",
          "bn": "সময় ঠিক করা তাঁর কাজ নয়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss sets out what the warning covers and what it does not. I warn you, the Prophet ﷺ says in his paraphrase, that Allah's punishment may come down on you in this world, and that you may burn in His torment in the next. Then the limit is drawn: I have no power for you beyond that. As for hastening the punishment or delaying it, which you press me for, that belongs to Allah and not to me, and I have no power over it.",
            "bn": "তাবারীর ব্যাখ্যা দেখিয়ে দেয়, সতর্কবাণী কোন পর্যন্ত যায় আর কোথায় থামে। তাঁর ভাষ্যে নবী ﷺ বলছেন: আমি তোমাদের সতর্ক করছি, আল্লাহর শাস্তি দুনিয়াতেই তোমাদের উপর নেমে আসতে পারে, আর আখিরাতে তাঁর আযাবে তোমরা গিয়ে পড়তে পারো। তারপর সীমাটা টানা হয়: এর বাইরে তোমাদের জন্য আমার হাতে কিছু নেই। শাস্তি আগে আনা বা পিছিয়ে দেওয়া, যার জন্য তোমরা আমাকে তাড়া দিচ্ছ, তা আল্লাহর কাছে, আমার কাছে নয়। সে ক্ষমতাও আমার নেই।"
          },
          {
            "en": "As-Sa'di, writing on 22:47, names what drove the demand: ignorance, wrongdoing and stubbornness, an attempt to declare Allah incapable, and denial of His messengers. Then he turns to the Prophet ﷺ himself. Its hastening and the rushing of it, he writes, are not your affair, O Muhammad, and do not let their haste and their challenge unsettle you. Set beside 22:49, his words read as the inner side of the public reply. Aloud, the Messenger says the timing is not his; within, he is told not to let the taunt move him.",
            "bn": "২২:৪৭ আয়াতের আলোচনায় সা'দী বলেন, দাবিটার পেছনে কী কাজ করছিল: অজ্ঞতা, জুলুম আর হঠকারিতা, আল্লাহকে অক্ষম প্রমাণের চেষ্টা, আর তাঁর রাসূলদের অস্বীকার। তারপর তিনি সরাসরি নবী ﷺ-এর দিকে ফেরেন। লেখেন, শাস্তি তাড়াতাড়ি আনা বা আগেভাগে নামানো, হে মুহাম্মাদ, আপনার কাজ নয়। তাদের তাড়াহুড়ো আর চ্যালেঞ্জ যেন আপনাকে অস্থির করে না তোলে। ২২:৪৯ আয়াতের পাশে রাখলে তাঁর কথাগুলো প্রকাশ্য জবাবের ভেতরের দিক হয়ে ওঠে। প্রকাশ্যে রাসূল বলছেন, সময় তাঁর হাতে নয়। আর ভেতরে তাঁকে বলা হচ্ছে, খোঁচাটা যেন তাঁকে নাড়াতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Time Enough to Take Care",
          "bn": "সাবধান হওয়ার মতো সময়"
        },
        "p": [
          {
            "en": "What is a nadhir? Al-Qurtubi's gloss on this verse is brief: mundhir mukhawwif, one who warns and makes afraid. He adds that indhar was already treated at the start of Surat al-Baqarah, and there, on 2:6, he gives the definition. Indhar, he writes, is conveying and informing, and the word is hardly ever used except of a frightening whose time is wide enough for taking precautions. If the time is not wide enough to guard oneself, it is a notification, ish'ar, and not a warning.",
            "bn": "নাযীর কাকে বলে? এ আয়াতে কুরতুবীর ব্যাখ্যা ছোট: মুনযির মুখাওয়িফ, এমন একজন যে সতর্ক করে আর ভয় দেখায়। তিনি জানান, ইনযার নিয়ে আলোচনা সূরা বাকারার শুরুতেই হয়ে গেছে। সেখানে, ২:৬ আয়াতে, তিনি সংজ্ঞাটা দেন। তাঁর ভাষায় ইনযার মানে পৌঁছে দেওয়া ও জানিয়ে দেওয়া। আর শব্দটি প্রায় কখনোই ব্যবহার হয় না এমন ভয় দেখানো ছাড়া, যার পরে সাবধান হওয়ার মতো যথেষ্ট সময় থাকে। আত্মরক্ষার সময় যদি না থাকে, তবে তা ইশ'আর, নিছক খবর দেওয়া, ইনযার নয়।"
          },
          {
            "en": "He supports it with a line of poetry: I warned 'Amr while he still had time, before the morning, but 'Amr disobeyed (our translation). The line holds the definition in small: the warning came while there was respite, and the fault lay in ignoring it. As-Sa'di's gloss of the word, given on 22:49 itself, matches the first half of al-Qurtubi's: indhar is frightening together with informing of the thing that is feared. A warner does not only alarm; he tells you exactly what there is to fear.",
            "bn": "কথাটির সমর্থনে তিনি একটি কবিতার চরণ আনেন: আমি আমরকে সতর্ক করেছিলাম যখন তার হাতে সময় ছিল, ভোর হওয়ার আগে, তবু আমর অমান্য করল (আমাদের অনুবাদ)। ছোট্ট চরণটিতেই গোটা সংজ্ঞা ধরা আছে। সতর্কবাণী এসেছিল অবকাশ থাকতেই, দোষ ছিল তা উপেক্ষা করায়। ২২:৪৯ আয়াতেই সা'দী শব্দটির যে ব্যাখ্যা দেন, তা কুরতুবীর সংজ্ঞার প্রথম অংশের সঙ্গে মেলে: ইনযার মানে ভয় দেখানো, সঙ্গে যে জিনিসের ভয় তা জানিয়ে দেওয়া। সতর্ককারী শুধু আতঙ্ক ছড়ান না, ঠিক কিসের ভয় তা-ও বলে দেন।"
          },
          {
            "en": "Placed beside 22:48, the definition lights up the passage. That verse speaks of towns given respite while they did wrong. If al-Qurtubi's account of the word holds, the respite is part of what makes a warning a warning: a word of danger spoken when there is no longer time to act on it would only be news. Read with that definition, the demand to hasten the punishment asked for the very interval in which a warning does its work to be closed. The reply leaves that interval open.",
            "bn": "২২:৪৮ আয়াতের পাশে রাখলে সংজ্ঞাটা গোটা অংশে আলো ফেলে। সে আয়াত বলে সেই জনপদগুলোর কথা, যাদের জুলুমের মধ্যেই অবকাশ দেওয়া হয়েছিল। শব্দটির ব্যাপারে কুরতুবীর বিবরণ যদি মেনে নিই, তবে এই অবকাশও সতর্কবাণীকে সতর্কবাণী বানানোর অংশ। কাজ করার সময় ফুরিয়ে যাওয়ার পর বিপদের কথা বললে তা শুধু খবরই হয়। এই সংজ্ঞা মাথায় রেখে পড়লে, শাস্তি তাড়াতাড়ি আনার দাবি আসলে চাইছিল ঠিক সেই সময়টুকু বন্ধ করে দিতে, যার মধ্যে সতর্কবাণী কাজ করে। জবাবটি সে সময় খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of Mubin",
          "bn": "মুবীনের তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "Mubin, clear, is read three ways in the commentaries fetched for this verse. At-Tabari takes it as the act of the warner: I make my warning plain to you and show it openly, so that you turn back from your shirk and beware of what I warn you of. Al-Qurtubi takes it as the content: I make plain to you what you need in the matter of your religion. As-Sa'di takes it as the proof behind it: the warning is plain because he set up shining proofs of the truth of what he warned them of.",
            "bn": "মুবীন, অর্থাৎ সুস্পষ্ট, শব্দটি এ আয়াতের তাফসীরগুলোতে তিনটি ভিন্ন ভাবে পড়া হয়েছে। তাবারী একে দেখেন সতর্ককারীর কাজ হিসেবে: আমি আমার সতর্কবাণী তোমাদের কাছে পরিষ্কার করে খুলে বলি, যাতে তোমরা শিরক থেকে ফিরে আসো আর যে বিষয়ে সতর্ক করছি তা থেকে বাঁচো। কুরতুবী দেখেন বিষয়বস্তুর দিক থেকে: তোমাদের দ্বীনের ব্যাপারে যা কিছু দরকার, তা আমি স্পষ্ট করে দিই। সা'দী দেখেন পেছনের প্রমাণের দিক থেকে: সতর্কবাণী স্পষ্ট, কারণ যা নিয়ে তিনি সতর্ক করেছেন তার সত্যতার উপর তিনি উজ্জ্বল প্রমাণ দাঁড় করিয়েছেন।"
          },
          {
            "en": "The three are not set against each other by anyone. One concerns how the warning is delivered, one what it contains, one what stands behind it. Taken together they describe a warning that leaves no hearer the excuse of not having understood. At-Tabari's wording also names a purpose: the plainness is there so that the listeners turn, tunibu, from their shirk. On his reading, a clear warning is not given to win an argument. It is given for the sake of the one who is being warned.",
            "bn": "তিনটি ব্যাখ্যাকে কেউ পরস্পরের বিরুদ্ধে দাঁড় করাননি। একটি বলে সতর্কবাণী কীভাবে পৌঁছে দেওয়া হয়, একটি বলে তাতে কী থাকে, আরেকটি বলে তার পেছনে কী দাঁড়িয়ে আছে। তিনটি মিলিয়ে এমন এক সতর্কবাণীর ছবি পাওয়া যায়, যা শোনার পর না বোঝার অজুহাত কারও থাকে না। তাবারীর ভাষায় একটা উদ্দেশ্যও আছে: স্পষ্ট করা হয়েছে যাতে শ্রোতারা শিরক থেকে ফিরে আসে, তুনীবূ। তাঁর পাঠে স্পষ্ট সতর্কবাণী তর্কে জেতার জন্য নয়। তা দেওয়া হয় যাকে সতর্ক করা হচ্ছে, তারই কল্যাণে।"
          },
          {
            "en": "The phrase nadhirun mubin returns elsewhere at moments much like this. When the deniers ask why signs are not sent down to him, the reply is: the signs are only with Allah, and I am only a clear warner (29:50). When they ask when the promise will come, in 67:25, the reply is: the knowledge is only with Allah, and I am only a clear warner (67:26). Each time, what they demand is placed with Allah, and what is left with the Messenger ﷺ is the plain warning.",
            "bn": "নাযীরুম মুবীন কথাটি কুরআনের অন্য জায়গাতেও ফিরে আসে, ঠিক এমনই মুহূর্তে। অস্বীকারকারীরা যখন জিজ্ঞেস করে, তাঁর কাছে নিদর্শন নামে না কেন, জবাব আসে: নিদর্শন তো আল্লাহর কাছে, আমি কেবল এক সুস্পষ্ট সতর্ককারী (২৯:৫০)। ৬৭:২৫ আয়াতে তারা যখন জানতে চায়, ওয়াদা কবে আসবে, জবাব আসে: সে জ্ঞান কেবল আল্লাহর কাছে, আমি কেবল এক সুস্পষ্ট সতর্ককারী (৬৭:২৬)। প্রতিবারই তারা যা দাবি করে, তা রাখা হয় আল্লাহর কাছে। আর রাসূল ﷺ-এর কাছে থাকে কেবল স্পষ্ট সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Left Unspoken",
          "bn": "না-বলা সুসংবাদ"
        },
        "p": [
          {
            "en": "The verse names only one role, the warner. Yet the very next verse speaks of reward. At-Tabari notices the gap and explains it. Then He described his warning and his good news, he writes, though no mention had been made of the good news, because once the warning was tied to a deed, it was known that the good news belongs to its opposite. Verse 22:50 supplies it: and those who believed and did righteous deeds, for them is forgiveness and noble provision.",
            "bn": "আয়াতটি একটিমাত্র ভূমিকার নাম বলে, সতর্ককারী। অথচ ঠিক পরের আয়াতেই প্রতিদানের কথা। তাবারী ফাঁকটা লক্ষ করেন এবং ব্যাখ্যা দেন। তিনি লেখেন, এরপর আল্লাহ তাঁর সতর্কবাণী আর সুসংবাদ দুটোরই বিবরণ দিলেন, যদিও সুসংবাদের কোনো উল্লেখ আগে আসেনি। কারণ সতর্কবাণী যখন একটি আমলের সঙ্গে জুড়ে বলা হলো, তখন বোঝা গেল যে সুসংবাদ তার উল্টো আমলের জন্য। ২২:৫০ আয়াত সেটাই এনে দেয়: যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের জন্য আছে মাগফিরাত আর সম্মানজনক রিজিক।"
          },
          {
            "en": "At-Tabari's gloss on 22:50 keeps the promise open wide: those who believe in Allah and His Messenger and do righteous deeds, from among you, O people, and from others besides you. As-Sa'di had already placed both roles in his reading of 22:49: good news of Allah's reward for the believers, and warning of His punishment for the disbelievers and the wrongdoers. The Qur'an joins the two words elsewhere: and We have not sent you except to all people as a bringer of good tidings and a warner (34:28).",
            "bn": "২২:৫০ আয়াতের ব্যাখ্যায় তাবারী প্রতিশ্রুতিটা সবার জন্য খোলা রাখেন। তাঁর ভাষায় এরা তারা, যারা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনে আর নেক আমল করে, হে মানুষ, তোমাদের মধ্য থেকে এবং তোমাদের বাইরের লোকদের মধ্য থেকেও। সা'দী ২২:৪৯ আয়াতের পাঠেই দুটি ভূমিকা একসঙ্গে রেখেছিলেন: মুমিনদের জন্য আল্লাহর প্রতিদানের সুসংবাদ, আর কাফির ও জালিমদের জন্য তাঁর শাস্তির সতর্কবাণী। কুরআন অন্য জায়গাতেও শব্দ দুটি একসঙ্গে এনেছে: আমি তোমাকে সমগ্র মানবজাতির জন্য সুসংবাদদাতা ও সতর্ককারী হিসেবেই পাঠিয়েছি (৩৪:২৮)।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Warning Still Stands",
          "bn": "সতর্কবাণী যতক্ষণ বহাল থাকে"
        },
        "p": [
          {
            "en": "Three limits apply to what this verse can carry. No commentator fetched for it attaches a hadith to it or names a person behind it; Ma'arif al-Qur'an's comment under the grouped slot is entirely about the thousand years of 22:47, with a narration it relays from Ahmad and at-Tirmidhi on that subject, so it is not used here. And the verse records a reply given to deniers who demanded their own punishment, which at-Tabari and al-Baghawi, on 22:47, say was fulfilled at Badr. It licenses nothing against any living person or community.",
            "bn": "এ আয়াত থেকে কতটুকু টানা যায়, তার তিনটি সীমা আছে। এর জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এর পেছনে কোনো ব্যক্তির নামও বলেনি। মাআরিফুল কুরআন গোটা আয়াতগুচ্ছের নিচে যে আলোচনা রেখেছে, তার পুরোটাই ২২:৪৭ আয়াতের হাজার বছর নিয়ে। সেখানে ওই বিষয়েই আহমাদ ও তিরমিযী থেকে একটি বর্ণনা উল্লেখ আছে, তাই এখানে তা আনা হয়নি। আর আয়াতটি সেই অস্বীকারকারীদের প্রতি দেওয়া এক জবাবের বিবরণ, যারা নিজেদের শাস্তি নিজেরাই চেয়েছিল। ২২:৪৭ আয়াতে তাবারী ও বাগাভী বলেন, সে শাস্তি পূর্ণ হয়েছিল বদরে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না।"
          },
          {
            "en": "Nor does the restriction in innama describe a shortfall. The Messenger ﷺ said these words because he was told to say them, and Ibn Kathir's paraphrase hands the timing and the reckoning to Allah, to whom they belong. What the verse leaves the reader is the warner's gift as al-Qurtubi defines it: news of danger that arrives while there is still time to take care. The delay the deniers wanted cut short was that time. The question it puts to anyone who hears it is whether the time is being used.",
            "bn": "ইন্নামার সীমা কোনো ঘাটতির বর্ণনাও নয়। রাসূল ﷺ কথাগুলো বলেছেন, কারণ তাঁকে বলতে আদেশ দেওয়া হয়েছিল। আর ইবন কাসীরের ভাষ্য সময় ও হিসাব দুটোই তুলে দেয় আল্লাহর হাতে, যাঁর এগুলো প্রাপ্য। পাঠকের জন্য আয়াতটি রেখে যায় সতর্ককারীর সেই দান, কুরতুবী যার সংজ্ঞা দিয়েছেন: বিপদের খবর, যা আসে সাবধান হওয়ার সময় থাকতেই। অস্বীকারকারীরা যে দেরি ছেঁটে ফেলতে চেয়েছিল, সেটাই ছিল সেই সময়। যে-ই আয়াতটি শোনে, তার সামনে প্রশ্ন একটাই: সময়টা কি কাজে লাগানো হচ্ছে?"
          }
        ]
      }
    ]
  },
  "22:51": {
    "sections": [
      {
        "h": {
          "en": "A Warning That Divides",
          "bn": "সতর্কবাণী যেখানে ভাগ করে"
        },
        "p": [
          {
            "en": "The verse is the last of three. In 22:49 the Prophet ﷺ is told to say: O people, I am only a clear warner to you. Ibn Kathir, in the abridged English, places this at the moment the disbelievers asked him to hasten their punishment, and has him say that their reckoning is not his business but Allah's. As-Sa'di, on 22:49, explains mubin, clear: the warning is plain because it frightens while also telling what is to be feared, and because he set up shining proofs for it.",
            "bn": "আয়াতটি তিনটি আয়াতের শেষটি। ২২:৪৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: হে মানুষ, আমি তো তোমাদের জন্য কেবল এক সুস্পষ্ট সতর্ককারী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ কথাকে বসায় সেই মুহূর্তে, যখন কাফিররা তাঁকে শাস্তি তাড়াতাড়ি এনে দিতে বলছিল। সেখানে তিনি বলছেন, তাদের হিসাব নেওয়া তাঁর কাজ নয়, সেটা আল্লাহর হাতে। সা'দী ২২:৪৯ আয়াতে মুবীন বা সুস্পষ্ট শব্দের ব্যাখ্যা দেন। সতর্কবাণীটা স্পষ্ট, কারণ তা ভয় দেখায় আর কিসের ভয় তা-ও জানিয়ে দেয়। তা ছাড়া তিনি এর পক্ষে উজ্জ্বল প্রমাণও দাঁড় করিয়েছেন।"
          },
          {
            "en": "Then, says as-Sa'di on 22:50, the warning and the good news are laid out in detail. Those who believed with their hearts and did righteous deeds with their limbs have forgiveness and noble provision. Ibn Kathir reports Muhammad ibn Ka'b al-Qurazi saying that rizq karim means Paradise, and the Muyassar calls it a good provision that never ends. Verse 51 gives the other side. Notice how each group is named: the first by what it believed and did, the second only by what it did against the verses.",
            "bn": "সা'দী ২২:৫০ আয়াতে বলেন, এরপর সতর্কবাণী আর সুসংবাদ বিস্তারিত করা হলো। যারা অন্তর দিয়ে ঈমান এনেছে আর অঙ্গপ্রত্যঙ্গ দিয়ে নেক আমল করেছে, তাদের জন্য মাগফিরাত আর সম্মানজনক রিজিক। ইবন কাসীর মুহাম্মাদ ইবন কা‘ব আল-কুরাযীর কথা আনেন: রিযকুন কারীম মানে জান্নাত। মুয়াসসার একে বলে এমন উত্তম রিজিক যা কখনো ফুরায় না। ৫১ আয়াত দেখায় অন্য দিকটা। খেয়াল করুন দুই দলের পরিচয় কীভাবে দেওয়া হলো। প্রথম দলকে চেনানো হলো তাদের ঈমান ও আমল দিয়ে। দ্বিতীয় দলকে চেনানো হলো শুধু আয়াতের বিরুদ্ধে তাদের কাজ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Effort Aimed at Cancelling",
          "bn": "বাতিল করার পেছনে খাটুনি"
        },
        "p": [
          {
            "en": "Wa-lladhina sa'aw fi ayatina: and those who strove in Our signs. At-Tabari glosses the verb as 'amilu, they worked, and the signs as Allah's proofs: they worked against Our proofs and turned away from following Our messenger and from accepting the Book We sent down. He also comments on the small preposition fi, in. It is used, he says, the way Arabs say sa'a fulan fi amri fulan, so-and-so busied himself in another's affair. The effort is aimed at the signs themselves.",
            "bn": "ওয়াল্লাযীনা সা‘আও ফী আয়াতিনা: আর যারা আমার আয়াতে চেষ্টা চালাল। তাবারী ক্রিয়াটির অর্থ করেন ‘আমিলূ, অর্থাৎ তারা কাজ করল। আর আয়াত বলতে বোঝেন আল্লাহর প্রমাণসমূহ। তাঁর ভাষায়, তারা আমার প্রমাণের বিরুদ্ধে কাজ করল, আমার রাসূলের অনুসরণ থেকে সরে গেল, আর আমার নাযিল করা কিতাব মেনে নেওয়া থেকেও। ছোট্ট অব্যয় ফী, অর্থাৎ ‘মধ্যে’, তা নিয়েও তিনি কথা বলেন। আরবরা যেমন বলে সা‘আ ফুলানুন ফী আমরি ফুলান, অমুক অমুকের ব্যাপারে খাটাখাটনি করল, এখানেও ফী সেভাবেই এসেছে। খাটুনিটা তাক করা আয়াতগুলোর দিকেই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both supply the word the phrase leaves unsaid: they strove fi ibtali ayatina, in nullifying Our signs. The Muyassar puts it most fully: they exerted themselves in scheming to nullify the verses of the Qur'an by calling them lies, contending and trying to overpower. So the striving is real effort, not idle disbelief, and its goal is cancellation. Almost the same opening, those who strive in Our signs mu'ajizin, returns at 34:5 and 34:38, each time with its own ending.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই সেই শব্দটা জুড়ে দেন যা বাক্যে উহ্য আছে: তারা চেষ্টা চালাল ফী ইবতালি আয়াতিনা, আমার আয়াত বাতিল করার কাজে। মুয়াসসার কথাটা সবচেয়ে পূর্ণ করে বলে: তারা কুরআনের আয়াত মিথ্যা বলে উড়িয়ে দিয়ে সেগুলো বাতিল করার চক্রান্তে উঠেপড়ে লেগেছিল, বিরোধিতা করছিল, জোর খাটিয়ে হারাতে চাইছিল। অর্থাৎ এ শুধু অলস অবিশ্বাস নয়, রীতিমতো খাটুনি, আর তার লক্ষ্য আয়াতকে নাকচ করা। প্রায় একই সূচনা, যারা আমার আয়াতে মু‘আজিযীন হয়ে চেষ্টা চালায়, আবার এসেছে ৩৪:৫ ও ৩৪:৩৮ আয়াতে, প্রতিবার আলাদা সমাপ্তি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Read Two Ways",
          "bn": "এক শব্দের দুই কিরাআত"
        },
        "p": [
          {
            "en": "The key word has two readings, and at-Tabari reports where each was read. Mu'ajizin, with a long a after the mim, is the reading of most reciters of Madinah and Kufah. Some reciters of Makkah and Basrah read mu'ajjizin, with a doubled jim and no long a. Al-Baghawi and al-Qurtubi name those two as Ibn Kathir and Abu 'Amr, and al-Baghawi adds that they read it this way here and in Surah Saba' too. This Ibn Kathir is a Qur'an reader in a list of readers, not the commentator quoted elsewhere here.",
            "bn": "মূল শব্দটির দুটি কিরাআত আছে, আর কোনটি কোথায় পড়া হতো তাবারী তা জানান। মু‘আজিযীন, মীমের পরে দীর্ঘ আ সহ, মদীনা ও কূফার অধিকাংশ কারীর কিরাআত। মক্কা ও বসরার কিছু কারী পড়েছেন মু‘আজ্জিযীন, জীমে তাশদীদ দিয়ে, দীর্ঘ আ ছাড়া। বাগাভী ও কুরতুবী এই দুজনের নাম বলেন: ইবন কাসীর ও আবূ ‘আমর। বাগাভী আরও জানান, তাঁরা এখানে যেমন পড়েছেন, সূরা সাবাতেও তেমনই পড়েছেন। এখানে ইবন কাসীর কারীদের তালিকার এক কারীর নাম। এ লেখার অন্যত্র যে মুফাসসিরের কথা আসছে, তিনি নন।"
          },
          {
            "en": "At-Tabari records that Ibn 'Abbas read the word with the long a throughout the Qur'an and explained it as mushaqqin, those who set themselves in hostile opposition. He then spells out the grammar of each form. Mu'ajazah is the mufa'alah pattern from 'ajz, incapacity: a contest between two parties in which each tries to make the other fail, so that one overpowers and subdues the other. Ta'jiz is the taf'il pattern from the same root and means weakening. One reading pictures a contest; the other pictures disabling somebody.",
            "bn": "তাবারী জানান, ইবন আব্বাস (রাঃ) গোটা কুরআনেই শব্দটি দীর্ঘ আ দিয়ে পড়তেন, আর এর অর্থ বলতেন মুশাক্কীন, অর্থাৎ যারা শত্রুতা নিয়ে বিরোধিতায় নামে। এরপর তাবারী দুই রূপের ব্যাকরণ খুলে বলেন। মু‘আজাযা হলো ‘আজয, মানে অক্ষমতা, ধাতুর মুফা‘আলা ছাঁচ। এর মানে দুই পক্ষের পাল্লা, যেখানে প্রত্যেকে অন্যকে অক্ষম করে দিতে চায়, যাতে একজন অন্যজনকে হারিয়ে কাবু করতে পারে। একই ধাতুর তাফ‘ঈল ছাঁচ তা‘জীয, যার অর্থ দুর্বল করে দেওয়া। এক কিরাআতে তাই প্রতিযোগিতার ছবি, আরেকটিতে কাউকে অচল করে দেওয়ার ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Thinking They Could Get Away",
          "bn": "ফসকে যাওয়ার ভুল ধারণা"
        },
        "p": [
          {
            "en": "On the reading with the long a, at-Tabari gives two views among the commentators. The first is Ibn 'Abbas's mushaqqin, hostile opponents. The second comes from Qatada, through two chains from Ma'mar: they denied Allah's signs and thought they could escape Allah's power, and they never will. Al-Qurtubi gives the same sense from az-Zajjaj and notes that Qatada said it: they supposed they would slip from Our hold, because they thought there would be no resurrection and that Allah had no power over them.",
            "bn": "দীর্ঘ আ সহ কিরাআতের অর্থ নিয়ে তাবারী মুফাসসিরদের দুটি মত আনেন। প্রথমটি ইবন আব্বাস (রাঃ)-এর মুশাক্কীন, শত্রুতা নিয়ে বিরোধিতাকারী। দ্বিতীয়টি কাতাদার, মা‘মারের সূত্রে দুটি সনদে: তারা আল্লাহর আয়াতকে মিথ্যা বলল আর ভাবল আল্লাহর ক্ষমতার নাগাল এড়িয়ে যেতে পারবে, অথচ কখনোই পারবে না। কুরতুবী একই অর্থ আনেন যাজ্জাজ থেকে, আর জানান কাতাদাও এ কথা বলেছেন। তাদের ধারণা ছিল তারা আমার হাত ফসকে যাবে। কারণ তারা ভেবেছিল পুনরুত্থান বলে কিছু নেই, আর আল্লাহ তাদের উপর ক্ষমতা রাখেন না।"
          },
          {
            "en": "Al-Baghawi words Qatada's view most sharply. They supposed and reckoned that they would escape Us, by claiming there is no resurrection, no raising up, no Paradise and no Fire. To escape Us, he explains, means to get past Us so that We cannot reach them. He sets this beside 29:4: or do those who do evil deeds think they can outrun Us? Evil is what they judge. On this sense the word describes a false belief about Allah before it describes anything they did.",
            "bn": "কাতাদার মতটা সবচেয়ে ধারালো ভাষায় বলেন বাগাভী। তারা ধরে নিয়েছিল, হিসাব কষে রেখেছিল যে আমাকে এড়িয়ে যাবে। তাদের দাবি ছিল, পুনরুত্থান নেই, কবর থেকে ওঠানো নেই, জান্নাত নেই, জাহান্নামও নেই। আমাকে এড়িয়ে যাওয়ার মানে তিনি বুঝিয়ে দেন: আমাকে পেরিয়ে চলে যাওয়া, যাতে আমি আর তাদের ধরতে না পারি। এর পাশে তিনি রাখেন ২৯:৪ আয়াত: যারা মন্দ কাজ করে তারা কি ভেবেছে আমাকে ছাড়িয়ে যাবে? কত মন্দ তাদের বিচার! এ অর্থে শব্দটি তাদের কোনো কাজের আগে আল্লাহ সম্পর্কে তাদের এক ভ্রান্ত বিশ্বাসের কথা বলে।"
          },
          {
            "en": "Other glosses on the same reading keep the idea of a contest. Al-Qurtubi gives Ibn 'Abbas as mughalibin mushaqqin, trying to overpower and opposing. Ibn Kathir's wording from Ibn 'Abbas is different, muraghimin, defiant in resistance, which the abridged English renders as resisting the believers stubbornly. Al-Qurtubi also reports al-Farra' with mu'anidin, obstinate, and al-Akhfash with mu'anidin musabiqin, obstinate and racing ahead. Al-Baghawi closes with an unnamed view, mughalibin: each side wants to expose the other's incapacity.",
            "bn": "একই কিরাআতের অন্য ব্যাখ্যাগুলোতেও পাল্লার ভাবটা থেকে যায়। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন মুগালিবীন মুশাক্কীন, অর্থাৎ হারানোর চেষ্টায় লিপ্ত বিরোধী। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন ভিন্ন শব্দ, মুরাগিমীন, জেদ ধরে প্রতিরোধকারী। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে ঈমানদারদের একগুঁয়ে প্রতিরোধ। কুরতুবী আরও জানান, ফাররা বলেছেন মু‘আনিদীন, হঠকারী, আর আখফাশ বলেছেন মু‘আনিদীন মুসাবিকীন, হঠকারী আর আগে বেরিয়ে যেতে চাওয়া। বাগাভী শেষ করেন নামহীন এক মত দিয়ে, মুগালিবীন: প্রতিটি পক্ষ চায় অন্য পক্ষের অক্ষমতা ফাঁস করে দিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Others Back",
          "bn": "অন্যকে পিছু টেনে রাখা"
        },
        "p": [
          {
            "en": "The doubled reading turns the word outward, towards people. At-Tabari explains mu'ajjizin as those who made people incapable and held them back from following the Messenger ﷺ and from believing in the Qur'an. He gives Mujahid, through Ibn Abi Najih and again through Ibn Jurayj: mubatti'in, slowing people down from following the Prophet ﷺ. Ibn Kathir quotes Mujahid in near words, they discourage people from following the Prophet ﷺ, and adds 'Abdullah ibn az-Zubayr with muthabbitin, discouragers. Al-Qurtubi has Ibn az-Zubayr say discouragers from Islam.",
            "bn": "তাশদীদওয়ালা কিরাআত শব্দটির মুখ ঘুরিয়ে দেয় মানুষের দিকে। তাবারী মু‘আজ্জিযীনের ব্যাখ্যা দেন এভাবে: যারা মানুষকে অক্ষম করে দিত, রাসূল ﷺ-এর অনুসরণ আর কুরআনে ঈমান আনা থেকে আটকে রাখত। তিনি মুজাহিদের কথা আনেন ইবন আবী নাজীহের সূত্রে, আবার ইবন জুরাইজের সূত্রেও: মুবাত্তিঈন, যারা মানুষকে নবী ﷺ-এর অনুসরণে ধীর করে দিত। ইবন কাসীর মুজাহিদের কথা আনেন কাছাকাছি শব্দে: তারা মানুষকে নবী ﷺ-এর অনুসরণে নিরুৎসাহিত করে। সঙ্গে আনেন আবদুল্লাহ ইবন যুবাইর (রাঃ)-এর মুসাব্বিতীন, অর্থাৎ নিরুৎসাহকারী। কুরতুবীর বর্ণনায় ইবন যুবাইর (রাঃ) বলেছেন: ইসলাম থেকে নিরুৎসাহকারী।"
          },
          {
            "en": "Al-Qurtubi adds two more senses. As-Suddi said they make the believers fail in their faith in the Prophet ﷺ and in the signs. And a view al-Qurtubi gives without a name says they ascribed incapacity to those who followed Muhammad ﷺ, calling them weak, the way Arabic says jahhaltuhu, I called him ignorant, or fassaqtuhu, I called him corrupt. So the same verb can mean blocking a person's way to faith, or mocking the ones already on it as feeble. Both are effort spent on other people's belief.",
            "bn": "কুরতুবী আরও দুটি অর্থ যোগ করেন। সুদ্দী বলেছেন, তারা মুমিনদের নবী ﷺ ও আয়াতের প্রতি ঈমানে ব্যর্থ করে দিতে চায়। আর নাম ছাড়া এক মত কুরতুবী আনেন: যারা মুহাম্মাদ ﷺ-কে অনুসরণ করেছে, তারা তাদের অক্ষমতার অপবাদ দিত, দুর্বল বলত। আরবিতে যেমন জাহহালতুহু মানে আমি তাকে মূর্খ বললাম, ফাসসাকতুহু মানে আমি তাকে পাপী বললাম, এ রূপটাও তেমন। অর্থাৎ একই ক্রিয়া বোঝাতে পারে কারও ঈমানের পথ আটকে দেওয়া, আবার যারা সে পথে উঠে এসেছে তাদের দুর্বল বলে বিদ্রূপ করা। দুটোই অন্যের ঈমানের পেছনে খরচ করা খাটুনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Readings Stand",
          "bn": "দুই কিরাআতই সঠিক"
        },
        "p": [
          {
            "en": "The commentators do not line up neatly by reading. Al-Baghawi pairs them cleanly: the doubled form means discouraging people from faith, the long form means obstinate opposition. Al-Qurtubi instead says the doubled reading of Ibn Kathir and Abu 'Amr carries Qatada's sense too, of thinking they could escape, and only then allows as-Suddi's meaning as a possibility. At-Tabari goes further. Both, he says, are well-known readings, each read by learned reciters, and close in meaning, so whichever a reader follows, he is correct.",
            "bn": "কোন কিরাআতে কোন অর্থ, এ নিয়ে মুফাসসিররা এক ছকে দাঁড়ান না। বাগাভী দুটিকে পরিষ্কার ভাগ করেন: তাশদীদওয়ালা রূপের মানে মানুষকে ঈমান থেকে নিরুৎসাহিত করা, দীর্ঘ আ-ওয়ালা রূপের মানে হঠকারী বিরোধিতা। কুরতুবী আবার বলেন, ইবন কাসীর ও আবূ ‘আমরের তাশদীদওয়ালা কিরাআতেও কাতাদার অর্থটা আছে, অর্থাৎ ফসকে যাওয়ার ধারণা। এরপরই তিনি সুদ্দীর অর্থকে সম্ভাব্য বলে মেনে নেন। তাবারী আরও এক ধাপ এগোন। তাঁর মতে দুটিই প্রসিদ্ধ কিরাআত, প্রতিটি পড়েছেন বিজ্ঞ কারীরা, আর অর্থেও দুটি কাছাকাছি। তাই পাঠক যেটিই পড়ুন, তিনি সঠিক।"
          },
          {
            "en": "His reason ties the two together. Whoever disables people from Allah's signs has contended with Allah, and contending with Allah includes disabling people from His signs, acting in disobedience to Him and opposing His command. He then describes the people these verses were revealed about: they slowed others from faith in Allah and from following His Messenger, and they strove against the Messenger ﷺ, reckoning they would outmatch and overpower him, though Allah had guaranteed him victory over them. That, he says, was their contending with Allah.",
            "bn": "দুটিকে তিনি এক সুতোয় গাঁথেন এই যুক্তিতে: যে মানুষকে আল্লাহর আয়াত থেকে অচল করে রাখে, সে আসলে আল্লাহর সঙ্গেই পাল্লা দেয়। আর আল্লাহর সঙ্গে পাল্লার মধ্যেই পড়ে তাঁর আয়াত থেকে মানুষকে আটকানো, তাঁর নাফরমানি করা, তাঁর হুকুমের বিরোধিতা করা। এরপর তিনি সেই লোকদের বর্ণনা দেন, যাদের ব্যাপারে এ আয়াতগুলো নাযিল হয়েছিল। তারা মানুষকে আল্লাহর প্রতি ঈমান আর তাঁর রাসূলের অনুসরণে ধীর করে দিত, রাসূল ﷺ-এর সঙ্গে টক্কর দিত, ভাবত তাঁকে হারিয়ে কাবু করে ফেলবে। অথচ আল্লাহ তাঁর বিজয়ের জিম্মা নিয়েছিলেন। তাবারী বলেন, এটাই ছিল আল্লাহর সঙ্গে তাদের পাল্লা।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions Who Stay Put",
          "bn": "যে সঙ্গ কখনো ছাড়ে না"
        },
        "p": [
          {
            "en": "Ula'ika ashabu l-jahim: those are the companions of the Blaze. At-Tabari reads it plainly: the people so described are the dwellers of Jahannam on the Day of Resurrection, its people who belong to it. Ibn Kathir describes al-jahim as the hot, painful fire, severe in its punishment and its chastisement, and adds a prayer that Allah protect us from it. He then quotes 16:88: those who disbelieved and barred others from Allah's way, We will add punishment upon punishment for the corruption they used to cause.",
            "bn": "উলাইকা আসহাবুল জাহীম: তারাই জাহীম বা জ্বলন্ত আগুনের বাসিন্দা। তাবারী কথাটা সোজাভাবে পড়েন: যাদের এই বর্ণনা, তারাই কিয়ামতের দিন জাহান্নামের অধিবাসী, তারাই তার আপন লোক। ইবন কাসীর জাহীমের বর্ণনা দেন এমন আগুন হিসেবে, যা উত্তপ্ত, যন্ত্রণাদায়ক, শাস্তি আর দৃষ্টান্তমূলক সাজায় ভীষণ কঠিন। সঙ্গে দোয়া করেন, আল্লাহ যেন আমাদের তা থেকে রক্ষা করেন। এরপর তিনি উদ্ধৃত করেন ১৬:৮৮ আয়াত: যারা কুফরি করেছে আর অন্যদের আল্লাহর পথ থেকে ফিরিয়ে রেখেছে, তাদের ফাসাদের কারণে আমি শাস্তির উপর শাস্তি বাড়িয়ে দেব।"
          },
          {
            "en": "The verse Ibn Kathir chose speaks of barring others from Allah's way, which sits close to the glosses of Mujahid and Ibn az-Zubayr he had just quoted. As-Sa'di, in the entry filed under this verse, dwells on the word ashab, companions: they are the ones who cling to the Fire and keep it company at every moment, so that its punishment is not lightened for them and does not ease for an instant. The Muyassar says the same in a line: they enter the kindled Fire and remain in it forever.",
            "bn": "ইবন কাসীর যে আয়াতটি বেছে নিলেন, তা অন্যদের আল্লাহর পথ থেকে ফিরিয়ে রাখার কথা বলে। এটি তাঁর একটু আগে আনা মুজাহিদ ও ইবন যুবাইর (রাঃ)-এর ব্যাখ্যার খুব কাছাকাছি। এ আয়াতের নিচে রাখা ভুক্তিতে সা'দী থামেন আসহাব, অর্থাৎ সঙ্গী শব্দে। তারা আগুনকে আঁকড়ে থাকে, প্রতিটি মুহূর্তে তার সঙ্গে থাকে। তাই তাদের শাস্তি হালকা করা হয় না, এক পলকের জন্যও তা থামে না। মুয়াসসার এক বাক্যে একই কথা বলে: তারা জ্বালানো আগুনে ঢুকবে আর সেখানে চিরকাল থাকবে।"
          },
          {
            "en": "Set the two endings of 22:50 and 22:51 side by side. Those who believed and did good are promised forgiveness and a noble provision; those who strove against the signs are given a companionship. On as-Sa'di's gloss the word means a company kept close, not a place passed through, and the commentators stress that this company does not leave them. The effort spent trying to escape Allah ends in a place from which there is no escaping.",
            "bn": "২২:৫০ ও ২২:৫১, এই দুই আয়াতের সমাপ্তি পাশাপাশি রাখুন। যারা ঈমান এনে নেক আমল করেছে, তাদের প্রতিশ্রুতি দেওয়া হলো মাগফিরাত আর সম্মানজনক রিজিকের। আর যারা আয়াতের বিরুদ্ধে খেটেছে, তাদের দেওয়া হলো এক সঙ্গ। সা'দীর ব্যাখ্যায় শব্দটা বোঝায় সারাক্ষণের সঙ্গ, পথে পড়া কোনো জায়গা নয়। মুফাসসিররা জোর দিয়ে বলেন, এ সঙ্গ তাদের ছাড়ে না। আল্লাহকে এড়িয়ে যাওয়ার চেষ্টায় যে খাটুনি, তার শেষ এমন এক জায়গায়, যেখান থেকে আর এড়ানোর পথ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Our Own Effort Points",
          "bn": "আমাদের খাটুনির মুখ কোন দিকে"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. The one narration in this stretch of Ma'arif al-Qur'an concerns the thousand years of 22:47, not this verse, and no report of an occasion of revelation is given for it. At-Tabari's description of the people the passage was revealed about is as close as the sources come. The next verse, 22:52, on the messengers and prophets sent before and what Satan casts in, opens a new subject and needs its own discussion; it is not taken up here.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। মাআরিফুল কুরআনের এ অংশে যে একটি বর্ণনা আছে, তা ২২:৪৭ আয়াতের হাজার বছর নিয়ে, এ আয়াত নিয়ে নয়। এ আয়াত নাযিলের কোনো উপলক্ষের বর্ণনাও আনা হয়নি। যাদের ব্যাপারে আয়াতগুলো নাযিল হয়েছিল, তাদের নিয়ে তাবারীর বর্ণনাই এ পর্যন্ত সবচেয়ে কাছের কথা। পরের আয়াত ২২:৫২, আগের রাসূল ও নবীদের কথা আর শয়তান যা ছুড়ে দেয় তার কথা নিয়ে, এক নতুন প্রসঙ্গ খোলে। তার আলোচনা আলাদা জায়গার দাবি রাখে, এখানে তা তোলা হলো না।"
          },
          {
            "en": "The verse describes, as the commentators describe, those who worked against Allah's signs and His Messenger ﷺ in their own time and the end they were warned of. It licenses nothing against any living person or community. It gives no one the right to name a neighbour, a rival or a group as the companions of the Fire. The Messenger ﷺ himself was told in 22:49 to say he is only a warner, and Ibn Kathir's gloss leaves the reckoning with Allah. No reader of the verse holds a larger role than his.",
            "bn": "আয়াতটি বর্ণনা করে, মুফাসসিররা যেমন বলেছেন, সেই লোকদের কথা যারা নিজেদের সময়ে আল্লাহর আয়াত আর তাঁর রাসূল ﷺ-এর বিরুদ্ধে খেটেছিল, আর যে পরিণামের ব্যাপারে তাদের সতর্ক করা হয়েছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো দলকে জাহান্নামের বাসিন্দা বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। স্বয়ং রাসূল ﷺ-কে ২২:৪৯ আয়াতে বলতে বলা হয়েছে, তিনি কেবল সতর্ককারী। ইবন কাসীরের ব্যাখ্যাও হিসাবটা আল্লাহর হাতেই রাখে। পাঠকের ভূমিকা তার চেয়ে বড় হতে পারে না।"
          },
          {
            "en": "What the verse leaves for the reader is a question about direction. Its two readings name two ways effort goes wrong: imagining that Allah can be outrun because the consequence has not yet arrived, and standing in the road so that others are slowed on their way to faith. Neither needs open unbelief to begin; a sneer at the weak believer or a habit of explaining a verse away will do. The verse before it shows the other road, belief and good deeds, and asks each reader which of the two their own effort is serving.",
            "bn": "আয়াতটি পাঠকের জন্য রেখে যায় দিকের প্রশ্ন। এর দুই কিরাআত খাটুনি ভুল পথে যাওয়ার দুটি ধরন দেখায়। এক, পরিণাম এখনো আসেনি বলে ভাবা যে আল্লাহকে ছাড়িয়ে যাওয়া যাবে। দুই, পথের মাঝে দাঁড়িয়ে থাকা, যাতে অন্যরা ঈমানের দিকে যেতে পিছিয়ে পড়ে। কোনোটার শুরুতেই খোলাখুলি কুফরি লাগে না। দুর্বল মুমিনকে নিয়ে একটু তাচ্ছিল্য, কিংবা আয়াতকে ব্যাখ্যা করে উড়িয়ে দেওয়ার অভ্যাসই যথেষ্ট। ঠিক আগের আয়াত দেখায় অন্য পথটা, ঈমান আর নেক আমল। এখন প্রত্যেক পাঠকের প্রশ্ন, তার খাটুনি কোন পথের সেবা করছে।"
          }
        ]
      }
    ]
  },
  "22:52": {
    "sections": [
      {
        "h": {
          "en": "Others Before Him Met This",
          "bn": "আগের নবীরাও এর মুখে পড়েছেন"
        },
        "p": [
          {
            "en": "Three verses earlier, in 22:49, the Prophet ﷺ is told to say that he is only a clear warner. Now the address turns to him: wa ma arsalna min qablika min rasulin wa la nabiyyin. We did not send before you any messenger or prophet but that, when he recited, Satan cast doubts about what he recited, as Ma'arif al-Qur'an renders it. Then Allah removes what Satan casts and establishes His own verses, and Allah is Knowing, Wise.",
            "bn": "তিনটি আয়াত আগে, ২২:৪৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, তিনি কেবল এক স্পষ্ট সতর্ককারী। এবার কথা ফেরে সরাসরি তাঁর দিকে: ওয়া মা আরসালনা মিন কাবলিকা মির রাসূলিন ওয়ালা নাবিয়্যিন। মাআরিফুল কুরআনের অনুবাদ ধরে অর্থটা এই: আপনার আগে আমি এমন কোনো রাসূল বা নবী পাঠাইনি, যাঁর তিলাওয়াত নিয়ে শয়তান সন্দেহ ছোড়েনি। তারপর শয়তান যা ছোড়ে আল্লাহ তা মুছে দেন, আর নিজের আয়াতগুলো সুপ্রতিষ্ঠিত করেন। আল্লাহ সর্বজ্ঞ, প্রজ্ঞাময়।"
          },
          {
            "en": "Ibn Kathir hears comfort in it. Let this not trouble you, he explains, for the like of it befell the messengers and prophets before you. Ma'arif al-Qur'an comes to the same point from the other side: the disputes the disbelievers raised over Allah's message were nothing new, since earlier people raised similar doubts when their prophets brought them the truth. Elsewhere, 6:112 and 25:31 both say that every prophet was given an enemy. Opposition is part of the road.",
            "bn": "ইবন কাসীর এখানে সান্ত্বনার সুর শোনেন। তাঁর ব্যাখ্যায় কথাটা এই: এতে আপনি বিচলিত হবেন না, আপনার আগের রাসূল ও নবীদের বেলায়ও এমনই ঘটেছে। মাআরিফুল কুরআন একই জায়গায় পৌঁছায় অন্য দিক থেকে। আল্লাহর বাণী নিয়ে কাফিররা যে তর্ক তুলত, তা নতুন কিছু ছিল না। আগের যুগের লোকেরাও নবীদের মুখে সত্য শুনে এমন সন্দেহই তুলেছে। অন্য জায়গায় ৬:১১২ আর ২৫:৩১, দুই আয়াতই বলে, প্রত্যেক নবীর জন্য শত্রু রাখা হয়েছিল। বিরোধিতা এ পথেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Messenger, and Also Prophet",
          "bn": "রাসূল, আবার নবীও"
        },
        "p": [
          {
            "en": "The verse names two offices, rasul and nabi, and the commentators ask how they differ. Al-Qurtubi gives al-Farra's answer: a messenger is sent to people with Jibril (AS) coming to him openly, while a prophet's prophethood comes by inspiration or in a dream, so every messenger is a prophet but not every prophet is a messenger. Al-Baghawi explains the two words the same way. That not every prophet is a messenger is the correct view, al-Mahdawi says, and Qadi 'Iyad says the great majority hold it.",
            "bn": "আয়াতে দুটি পরিচয় পাশাপাশি এসেছে, রাসূল আর নবী। মুফাসসিরদের প্রশ্ন, দুটোর তফাত কোথায়? কুরতুবী ফাররার জবাব তুলে ধরেন। রাসূল তিনি, যাঁকে মানুষের কাছে পাঠানো হয় আর জিবরীল (আঃ) যাঁর কাছে প্রকাশ্যে আসেন। আর নবীর নবুওয়াত আসে ইলহামে বা স্বপ্নে। তাই প্রত্যেক রাসূলই নবী, কিন্তু প্রত্যেক নবী রাসূল নন। বাগাভীও শব্দ দুটির একই ব্যাখ্যা দেন। প্রত্যেক নবী যে রাসূল নন, এ কথাকে মাহদাবী সঠিক বলেন, আর কাযী ইয়ায জানান, বিপুল সংখ্যাগরিষ্ঠ আলিমের মতও তা-ই।"
          },
          {
            "en": "Ma'arif al-Qur'an says there is no agreement on the exact difference, and draws the line by what each brings. A messenger receives a Scripture and a code of laws. A prophet is appointed to reform his people and receives revelation, but he may be told to carry an earlier Book and law. Musa (AS) and 'Isa (AS) received their own; Harun (AS), whom 19:53 calls a prophet, was directed to spread the teachings of the Torah. The distinction is for human beings only, it adds, since an angel who carries revelation is also called a messenger, as in 22:75.",
            "bn": "মাআরিফুল কুরআন বলে, তফাতটা ঠিক কোথায় তা নিয়ে সবাই একমত নন। এরপর তাফসীরটি রেখা টানে কে কী নিয়ে আসেন, তা দিয়ে। রাসূল পান কিতাব আর শরীয়ত। নবীকে নিয়োগ করা হয় নিজের জাতিকে শোধরাতে, তাঁর কাছেও ওহি আসে, তবে তাঁকে আগের কোনো কিতাব ও শরীয়ত পৌঁছে দিতে বলা হতে পারে। মূসা (আঃ) ও ঈসা (আঃ) নিজস্ব কিতাব পেয়েছেন। আর হারূন (আঃ), ১৯:৫৩ যাঁকে নবী বলেছে, তাওরাতের শিক্ষা ছড়ানোর দায়িত্ব পেয়েছিলেন। তাফসীরটি আরও বলে, এই ভাগ শুধু মানুষের বেলায়। ওহি বয়ে আনা ফেরেশতাকেও রাসূল বলা হয়, ২২:৭৫ আয়াতে শব্দটি সেভাবেই এসেছে।"
          },
          {
            "en": "Others, al-Qurtubi reports, hold that no one may be called a prophet unless he is sent. Their proof is this very verse, because the words We did not send cover the prophet as well as the messenger. They add that nabi means a person who brings news from Allah, and that bringing news from Allah is itself being sent. The question stays open between them, and the comfort of the verse does not depend on settling it.",
            "bn": "কুরতুবী আরেক দলের কথাও জানান। তাঁদের মতে, পাঠানো না হলে কাউকে নবী বলাই চলে না। তাঁদের দলিল খোদ এই আয়াত, কারণ 'আমি পাঠাইনি' কথাটা রাসূলের সঙ্গে নবীকেও ধরে। তাঁরা আরও বলেন, নবী মানে যিনি আল্লাহর পক্ষ থেকে খবর দেন, আর আল্লাহর পক্ষ থেকে খবর দেওয়াটাই তো প্রেরিত হওয়া। দুই পক্ষের মাঝে প্রশ্নটা খোলাই থাকে। আয়াতের সান্ত্বনা পেতে এর মীমাংসা লাগে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited, Spoke or Said",
          "bn": "তিলাওয়াত, না কথা বলা"
        },
        "p": [
          {
            "en": "What was the prophet doing when Satan cast? The verb is tamanna. Most commentators, al-Baghawi reports, take it as he recited Allah's Book, and umniyya as his recitation. Ad-Dahhak says the same, and as-Sa'di, al-Muyassar and Ma'arif al-Qur'an explain it so. As-Sa'di fills in the scene: it is the recitation by which he reminds people, commands and forbids. Ibn 'Abbas (RA), through 'Ali ibn Abi Talha, says when he spoke, and Mujahid says when he said something.",
            "bn": "শয়তান যখন ছুড়ে দেয়, নবী তখন কী করছিলেন? ক্রিয়াটি হলো তামান্না। বাগাভী জানান, বেশিরভাগ মুফাসসিরের কাছে এর মানে আল্লাহর কিতাব তিলাওয়াত করা, আর উমনিয়্যা মানে সেই তিলাওয়াত। দাহহাকও তা-ই বলেন। সা'দী, মুয়াসসার আর মাআরিফুল কুরআনের ব্যাখ্যাও এটাই। সা'দী দৃশ্যটা আরেকটু খুলে দেন: এ সেই তিলাওয়াত, যা দিয়ে নবী মানুষকে উপদেশ দেন, আদেশ করেন, নিষেধ করেন। আলী ইবন আবু তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, যখন তিনি কথা বলেন। আর মুজাহিদ বলেন, যখন তিনি কিছু বলেন।"
          },
          {
            "en": "Can the verb carry the sense of reading aloud? Al-Qurtubi reports from al-Kisa'i and al-Farra' that it can mean recited. Al-Baghawi and Ibn Kathir cite a poet's line on the killing of 'Uthman (RA), where the same verb describes him reciting the Book of Allah in the first part of a night at whose end he met his decreed death. The noun has company too: the reflection on 2:78 and 2:79 shows its plural, amani, read as recitation by some and otherwise by others.",
            "bn": "এই ক্রিয়া কি সত্যিই তিলাওয়াতের অর্থ দেয়? কুরতুবী কিসাঈ ও ফাররা দুজনের কাছ থেকেই জানান, দেয়। বাগাভী ও ইবন কাসীর উসমান (রাঃ)-এর নিহত হওয়া নিয়ে এক কবির চরণ আনেন। সেখানে এই ক্রিয়া দিয়েই বলা হয়েছে, রাতের প্রথম ভাগে তিনি আল্লাহর কিতাব তিলাওয়াত করছিলেন, আর রাতের শেষে তাকদীরে লেখা মৃত্যু তাঁর কাছে এল। বিশেষ্যটিরও সঙ্গী আছে। ২:৭৮ ও ২:৭৯ নিয়ে লেখায় দেখা যায়, এর বহুবচন আমানীকে কেউ তিলাওয়াত অর্থে পড়েছেন, কেউ অন্য অর্থে।"
          },
          {
            "en": "At-Tabari prefers recited, and his reason comes from the verse itself. What Allah makes firm at the end is His verses, and those are beyond doubt the verses He sent down, so the moment in question is one in which His Book was being read out. His closing summary still leaves room for spoke. Either way, the scene is a messenger delivering his message while Satan works against the delivery.",
            "bn": "তাবারীর পছন্দ তিলাওয়াতের অর্থ, আর যুক্তিটা তিনি নেন আয়াত থেকেই। শেষে আল্লাহ যা মজবুত করেন, তা তাঁর আয়াত। সেগুলো যে তাঁর নাযিল করা আয়াত, এতে কোনো সন্দেহ নেই। তাহলে কথা হচ্ছে সেই মুহূর্তের, যখন তাঁর কিতাব পড়া হচ্ছিল। তবে সারকথা বলার সময় তাবারী কথা বলার অর্থটাও খোলা রাখেন। যে অর্থই নিন, দৃশ্য একটাই: রাসূল বার্তা পৌঁছে দিচ্ছেন, আর শয়তান তার বিরুদ্ধে লেগে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubts Thrown at the Listeners",
          "bn": "নিশানা ছিল শ্রোতার মন"
        },
        "p": [
          {
            "en": "What does Satan cast? Al-Muyassar answers: whispers and doubts, to turn people away from following what is being read and recited to them. Ma'arif al-Qur'an says that he cast doubts about the message into the hearts of the disbelievers, and it notes that many commentators took the verse this way, Abu Hayyan among them. In both accounts his target is the listeners. He has no power over the message itself.",
            "bn": "শয়তান কী ছোড়ে? মুয়াসসারের জবাব: কুমন্ত্রণা আর সন্দেহ, যাতে মানুষ তাদের সামনে যা পড়া হচ্ছে তার অনুসরণ থেকে সরে যায়। মাআরিফুল কুরআন বলে, সে কাফিরদের অন্তরে বার্তাটি নিয়ে সন্দেহ ঢুকিয়ে দেয়। তাফসীরটি জানায়, আবু হাইয়ানসহ অনেক মুফাসসির আয়াতটি এভাবেই বুঝেছেন। দুই ব্যাখ্যাতেই তার নিশানা শ্রোতা। খোদ বার্তার উপর তার কোনো ক্ষমতা নেই।"
          },
          {
            "en": "One small word needs care: fi umniyyatihi, in his recitation. Al-Qurtubi relays Sulayman ibn Harb, who reads fi here in the sense of 'inda, at: Satan cast into the hearts of the disbelievers at the time the Prophet ﷺ was reciting. He compares the words spoken to Musa (AS) in 26:18, labithta fina, you stayed in us, which means with us. So the phrase tells us when the casting happened. It does not say that anything entered the revelation, and nothing did. Where it landed is taken up in 22:53, which speaks of the hearts tried by it.",
            "bn": "একটা ছোট শব্দ খেয়াল করে পড়া দরকার: ফী উমনিয়্যাতিহী, তাঁর তিলাওয়াতের মধ্যে। কুরতুবী সুলাইমান ইবন হারবের কথা আনেন। তিনি এখানে 'ফী' পড়েন 'ইনদা', অর্থাৎ 'সময়ে' বা 'কাছে' অর্থে: নবী ﷺ যখন তিলাওয়াত করছিলেন, তখন শয়তান কাফিরদের অন্তরে ছুড়ে দিয়েছিল। তিনি তুলনা দেন ২৬:১৮ আয়াতে মূসা (আঃ)-কে বলা কথার সঙ্গে: লাবিসতা ফীনা, যার মানে তুমি আমাদের কাছে থেকেছ। তাই কথাটা জানায় শুধু ছোড়ার সময়টা। ওহিতে কিছু ঢুকেছে, এমন কথা এতে নেই, আর ঢোকেওনি। তা কোথায় গিয়ে পড়ল, সে কথা বলে ২২:৫৩, যেখানে পরীক্ষায় পড়া অন্তরগুলোর বর্ণনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Delivery Was Protected",
          "bn": "পৌঁছে দেওয়ায় ছিল আল্লাহর হেফাজত"
        },
        "p": [
          {
            "en": "As-Sa'di does not let the reader reach the end of the sentence with a wrong idea. Satan casts, by his ways and his plots, what runs against the recitation; yet Allah has protected the messengers in what they convey from Him, and has guarded His revelation from being confused or mixed with anything else. As for the casting itself, he says, it neither settles nor continues. It is a passing thing that comes up and then goes.",
            "bn": "বাক্যের শেষে পৌঁছে পাঠক ভুল কিছু ভেবে বসবেন, সা'দী সে সুযোগই রাখেন না। শয়তান তার নানা পথ ও চক্রান্ত দিয়ে এমন কিছু ছোড়ে, যা তিলাওয়াতের উল্টো। অথচ রাসূলগণ আল্লাহর পক্ষ থেকে যা পৌঁছে দেন, তাতে আল্লাহ তাঁদের হেফাজত করেছেন। নিজের ওহিকেও তিনি পাহারা দিয়েছেন, যাতে তা নিয়ে গোলমাল না হয়, অন্য কিছু তাতে না মেশে। আর শয়তানের ওই ছুড়ে দেওয়া জিনিস? সা'দী বলেন, তা থিতুও হয় না, চলতেও থাকে না। হঠাৎ এসে পড়ে, আবার চলে যায়।"
          },
          {
            "en": "Al-Qurtubi quotes Qadi 'Iyad to the same effect. In whatever is conveyed from Allah, the community agrees that the Prophet ﷺ was protected from reporting a thing as other than it is, whether on purpose or by mistake. Ibn Kathir, on the verses that follow, says that Allah revealed the truth under His protection and guards it from being mixed with anything else, and he cites 41:42, that falsehood cannot come to it from before it or behind it. In 15:9 Allah takes the guarding of the Reminder upon Himself.",
            "bn": "কুরতুবী কাযী ইয়াযের যে কথা উদ্ধৃত করেন, তার সুরও এক। আল্লাহর পক্ষ থেকে যা পৌঁছানো হয়, তাতে আসল কথার বাইরে কিছু জানানো থেকে নবী ﷺ সুরক্ষিত, ইচ্ছায়ও নয়, ভুলেও নয়। এ ব্যাপারে গোটা উম্মত একমত। পরের আয়াতগুলোর ব্যাখ্যায় ইবন কাসীর বলেন, আল্লাহ সত্যকে নিজের হেফাজতে নাযিল করেছেন আর অন্য কিছুর সঙ্গে মিশে যাওয়া থেকে তাকে পাহারা দেন। তিনি ৪১:৪২ আয়াত আনেন: বাতিল এর কাছে সামনে থেকেও আসতে পারে না, পেছন থেকেও না। আর ১৫:৯ আয়াতে এই উপদেশবাণী হেফাজতের ভার আল্লাহ নিজেই নিয়েছেন।"
          },
          {
            "en": "Some books attach reports to this verse, and the commentators who weighed them do not accept them: Ibn Kathir saw no sound, connected chain for any of them, al-Qurtubi says that none of them is sound, and Ma'arif al-Qur'an says that authentic sources do not prove them. Nothing here rests on them, and the reflection on 22:53 says more about why. None of the commentaries read here brings a sound hadith that explains the verse, so its meaning is taken from its own words.",
            "bn": "কিছু কিতাবে এ আয়াতের সঙ্গে কয়েকটি বর্ণনা জুড়ে দেওয়া হয়েছে, আর যে মুফাসসিররা সেগুলো যাচাই করেছেন তাঁরা তা মানেননি: ইবন কাসীর এর কোনোটির সহীহ ও অবিচ্ছিন্ন সনদ পাননি, কুরতুবী বলেন এর কিছুই সহীহ নয়, আর মাআরিফুল কুরআন জানায়, নির্ভরযোগ্য সূত্রে এগুলো প্রমাণিত নয়। এ লেখার কোনো কথা সেগুলোর উপর দাঁড়িয়ে নেই। কারণটা আরও খুলে বলা আছে ২২:৫৩ নিয়ে লেখায়। এখানে পড়া তাফসীরগুলোর কোনোটি আয়াতের ব্যাখ্যায় কোনো সহীহ হাদীস আনে না। তাই অর্থটা নেওয়া হলো আয়াতের নিজের শব্দ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifted Away, Then Made Firm",
          "bn": "আগে মুছে দেওয়া, তারপর মজবুত করা"
        },
        "p": [
          {
            "en": "Fa-yansakhu llahu ma yulqi sh-shaytan. Naskh in the language, says Ibn Kathir, is removing and lifting away, and he passes on Ibn 'Abbas's gloss: Allah cancels what Satan cast. As-Sa'di uses three verbs, He removes it, takes it away and cancels it, and adds that Allah makes clear that it is not from His verses. The object of the verb matters. What is lifted here is Satan's doubt, which was never part of Allah's word. In 2:106 the same verb is used of a verse, and that is another subject.",
            "bn": "ফাইয়ানসাখুল্লাহু মা ইয়ুলকিশ শাইতান। ইবন কাসীর বলেন, ভাষার দিক থেকে নাসখ মানে সরিয়ে দেওয়া, তুলে নেওয়া। ইবন আব্বাসের ব্যাখ্যাও তিনি জানান: শয়তান যা ছুড়েছে আল্লাহ তা বাতিল করে দেন। সা'দী পরপর তিনটি ক্রিয়া আনেন: আল্লাহ তা সরান, দূর করেন, বাতিল করেন। সঙ্গে জানান, তা যে আল্লাহর আয়াত নয়, এটাও আল্লাহ পরিষ্কার করে দেন। এখানে কী মোছা হচ্ছে, সেটাই আসল কথা। মোছা হচ্ছে শয়তানের ছোড়া সন্দেহ, যা কখনোই আল্লাহর বাণীর অংশ ছিল না। ২:১০৬-এ একই ক্রিয়া এসেছে আয়াতের বেলায়, সে আলোচনা আলাদা।"
          },
          {
            "en": "Thumma yuhkimu llahu ayatihi: then Allah establishes His verses. This is where the sentence has been heading. As-Sa'di explains that He perfects them, makes them exact and guards them, so that they remain pure, with nothing of Satan's casting mixed in. Remain is the word to notice: they were pure all along. Al-Muyassar joins the two steps: Allah cancels Satan's scheme, clears away his whispers and establishes His own plain verses. The first step deals with Satan's scheme, the second with the Book.",
            "bn": "সুম্মা ইয়ুহকিমুল্লাহু আয়াতিহী: তারপর আল্লাহ নিজের আয়াতগুলো সুপ্রতিষ্ঠিত করেন। বাক্যটা শুরু থেকে এখানেই আসছিল। সা'দীর ব্যাখ্যায় আল্লাহ সেগুলো নিখুঁত করেন, নির্ভুল রাখেন, হেফাজত করেন। ফলে আয়াতগুলো খাঁটিই থেকে যায়, শয়তানের ছোড়া কিছুই তাতে মেশে না। 'থেকে যায়' কথাটা খেয়াল করুন: এগুলো বরাবরই খাঁটি ছিল। মুয়াসসার দুই ধাপ একসঙ্গে বলে: আল্লাহ শয়তানের চক্রান্ত বাতিল করেন, তার কুমন্ত্রণা দূর করেন, আর নিজের সুস্পষ্ট আয়াতগুলো প্রতিষ্ঠিত রাখেন। প্রথম ধাপ শয়তানের চক্রান্ত নিয়ে, দ্বিতীয় ধাপ কিতাব নিয়ে।"
          },
          {
            "en": "Count the names. Satan is named twice, both times with the same verb, to cast. Allah, who says We when He speaks of sending the messengers, is then named three times: He removes, He establishes, and He is Knowing, Wise. Satan's act sits in the middle of the verse; the end belongs to Allah and His verses. A listener who stops there hears only the noise. Whoever hears the verse through finds that the noise has already been answered.",
            "bn": "আয়াতের নামগুলো গুনে দেখুন। শয়তানের নাম এসেছে দুবার, দুবারই তার কাজ একটাই, ছুড়ে দেওয়া। রাসূল পাঠানোর কথায় আল্লাহ বলেছেন 'আমি', তারপর তাঁর নাম এসেছে তিনবার: তিনি মুছে দেন, তিনি সুপ্রতিষ্ঠিত করেন, তিনি সর্বজ্ঞ, প্রজ্ঞাময়। শয়তানের কাজটা আয়াতের মাঝখানে; শেষটা আল্লাহর আর তাঁর আয়াতের। যে শ্রোতা ওখানেই থেমে যান, তাঁর কানে বাজে শুধু হট্টগোল। যিনি পুরো আয়াত শোনেন, তিনি দেখেন হট্টগোলের জবাব দেওয়া হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names That Seal It",
          "bn": "যে দুই নামে আয়াত থামে"
        },
        "p": [
          {
            "en": "Wa-llahu 'alimun hakim. Ibn Kathir explains Knowing as aware of all that will be, affairs and events, with nothing hidden from Him, and Wise as wise in His decree, His creation and His command, with complete wisdom and conclusive argument. Al-Muyassar adds to the first that He knows what was as well as what will be. Al-Qurtubi ties the first Name to this very scene: Allah knows what He revealed to His Prophet ﷺ, and He is wise in His creation.",
            "bn": "ওয়াল্লাহু আলীমুন হাকীম। ইবন কাসীরের ব্যাখ্যায় সর্বজ্ঞ মানে যা কিছু ঘটবে, সব বিষয় ও ঘটনা তিনি জানেন, কিছুই তাঁর কাছে লুকানো নয়। আর প্রজ্ঞাময় মানে তাঁর ফয়সালা, সৃষ্টি ও হুকুমে তিনি প্রজ্ঞাবান; পূর্ণ হিকমত আর অকাট্য প্রমাণ তাঁরই। মুয়াসসার প্রথম নামের সঙ্গে যোগ করে, যা হয়ে গেছে তা-ও তিনি জানেন, যা হবে তা-ও। কুরতুবী প্রথম নামটিকে এই দৃশ্যের সঙ্গেই বেঁধে দেন: নিজের নবী ﷺ-এর কাছে আল্লাহ কী ওহি করেছেন তা তিনি জানেন, আর নিজের সৃষ্টিতে তিনি প্রজ্ঞাময়।"
          },
          {
            "en": "So the One who removes what Satan casts is the One who knows exactly what He sent down, and nothing foreign can pass for His word. Why let the casting happen at all? This verse answers only with a Name, Wise. The next two give reasons: a trial for hearts that are sick or hard (22:53), and, for those given knowledge, the certainty that this is the truth from their Lord (22:54).",
            "bn": "তাহলে শয়তানের ছোড়া জিনিস যিনি মোছেন, তিনিই ঠিক ঠিক জানেন কী তিনি নাযিল করেছেন। তাই বাইরের কিছু তাঁর বাণী বলে চলে যেতে পারে না। কিন্তু শয়তানকে ছুড়তে দেওয়াই বা কেন? এ আয়াত জবাব দেয় শুধু একটি নামে: প্রজ্ঞাময়। কারণ জানায় পরের দুই আয়াত। রোগা আর কঠিন অন্তরের জন্য তা পরীক্ষা (২২:৫৩)। আর যাদের জ্ঞান দেওয়া হয়েছে, তারা যেন নিশ্চিত জানে, এ তাদের রবের পক্ষ থেকে আসা সত্য (২২:৫৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "When Doubt Reaches Your Reading",
          "bn": "আপনার তিলাওয়াতে সংশয় এলে"
        },
        "p": [
          {
            "en": "The protection in this verse belongs to the messengers and the revelation. An ordinary reader has no such guarantee, and a hadith in Sahih Muslim (2203), not attached to this verse, shows what he has instead. 'Uthman ibn Abi al-'As (RA) told the Prophet ﷺ that Satan came between him and his prayer and recitation. The reply, and what followed: 'That is (the doing of a) Satan (devil) who is known as Khinzab, and when you perceive its effect, seek refuge with Allah from it and spit three times to your left. I did that and Allah dispelled that from me.'",
            "bn": "এ আয়াতের হেফাজত রাসূলদের জন্য, ওহির জন্য। সাধারণ পাঠকের এমন নিশ্চয়তা নেই। তার হাতে কী আছে, তা দেখায় সহীহ মুসলিমের একটি হাদীস (২২০৩), যদিও হাদীসটি এ আয়াতের সঙ্গে জোড়া নয়। উসমান ইবন আবুল আস (রাঃ) নবী ﷺ-কে জানালেন, শয়তান তাঁর আর তাঁর নামাজ ও তিলাওয়াতের মাঝে এসে দাঁড়ায়। জবাব আর তার ফল: 'ওটা এক শয়তান, যাকে খিনযাব বলা হয়। তাকে টের পেলে তার থেকে আল্লাহর আশ্রয় চাইবে আর বাঁ দিকে তিনবার থুতু ফেলবে। তিনি বলেন: আমি তা-ই করলাম, আর আল্লাহ তাকে আমার কাছ থেকে দূর করে দিলেন।' (আমাদের অনুবাদ)"
          },
          {
            "en": "The Companion was not told that his faith was false, nor left to argue with the whisper. He was told to turn to Allah, and it left him. The same refuge is asked for before reciting in 16:98. So when an objection to the Qur'an unsettles you, do not hand it the last word. Seek refuge, go back to the verse, read what comes before and after it, and ask someone who knows. What Satan casts passes; the verses stay.",
            "bn": "সাহাবীকে বলা হয়নি যে তাঁর ঈমান মিথ্যা। কুমন্ত্রণার সঙ্গে তর্ক করতেও তাঁকে ছেড়ে দেওয়া হয়নি। তাঁকে বলা হলো আল্লাহর দিকে ফিরতে, আর তা দূর হয়ে গেল। তিলাওয়াতের আগে এই আশ্রয় চাওয়ার কথাই আছে ১৬:৯৮ আয়াতে। তাই কুরআন নিয়ে কোনো আপত্তি যখন আপনাকে নাড়িয়ে দেয়, শেষ কথাটা তার হাতে তুলে দেবেন না। আশ্রয় চান, আয়াতে ফিরে যান, আগে-পরে কী আছে পড়ুন, যিনি জানেন তাঁকে জিজ্ঞেস করুন। শয়তানের ছোড়া জিনিস চলে যায়, আয়াত থেকে যায়।"
          },
          {
            "en": "One caution needs saying plainly. The verse describes what Satan did against the message and what Allah did for His revelation, and it licenses nothing against any living person or community. It gives no one the right to call a questioner's doubt the voice of Satan, or to shame a person who asks. The Prophet ﷺ himself was told, three verses earlier, that he is only a clear warner. Answer a question with knowledge and patience, and leave the rest to the One who removes what Satan casts and establishes His verses.",
            "bn": "একটা সাবধানতা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, বার্তার বিরুদ্ধে শয়তান কী করেছে আর নিজের ওহির জন্য আল্লাহ কী করেছেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও প্রশ্নকে শয়তানের কথা বলে দাগিয়ে দেওয়ার, কিংবা যে জানতে চায় তাকে লজ্জা দেওয়ার অধিকারও কাউকে দেয় না। স্বয়ং নবী ﷺ-কে তিনটি আয়াত আগে বলতে বলা হয়েছে, তিনি কেবল স্পষ্ট সতর্ককারী। প্রশ্নের জবাব দিন জ্ঞান আর ধৈর্য দিয়ে। বাকিটা ছেড়ে দিন তাঁর হাতে, যিনি শয়তানের ছোড়া জিনিস মুছে দেন আর নিজের আয়াতগুলো সুপ্রতিষ্ঠিত করেন।"
          }
        ]
      }
    ]
  },
  "22:53": {
    "sections": [
      {
        "h": {
          "en": "When the Whisper Lands",
          "bn": "যখন কুমন্ত্রণা এসে পড়ে"
        },
        "p": [
          {
            "en": "The verse before this one draws a line that runs through every prophet. Allah says He sent no messenger or nabi before Muhammad except that, when he tamanna, Satan cast something into his umniyya, whereupon Allah nullifies what Satan casts and makes His own verses firm (22:52). Ma'arif al-Qur'an reads tamanna here as qara'a, to recite, so umniyya means his recitation, an explanation it calls plain and straightforward and traces to many commentators. Ibn Kathir records the same reading from al-Baghawi and most exegetes, and preserves a second: Ibn Abbas glossed it as when he spoke or wished.",
            "bn": "এর আগের আয়াত এমন এক রেখা টানে, যা সব নবীর জীবনের ভেতর দিয়ে গেছে। আল্লাহ বলেন, মুহাম্মদ ﷺ-এর আগে তিনি যে রাসূল বা নবীই পাঠিয়েছেন, তিনি যখনই তামান্না করেছেন, শয়তান তাঁর উমনিয়াহতে কিছু ছুড়ে দিয়েছে; তারপর আল্লাহ শয়তানের ছুড়ে দেওয়া জিনিস মুছে দেন আর নিজের আয়াতগুলোকে মজবুত করেন (২২:৫২)। মাআরিফুল কুরআন এখানে তামান্না-র অর্থ নেয় ‘কারাআ’, অর্থাৎ তিলাওয়াত করা; তাই উমনিয়াহ মানে তাঁর তিলাওয়াত। এই ব্যাখ্যাকে সে সহজ ও সোজা বলে, আর জানায় যে বহু তাফসীরকার এ মত দিয়েছেন। ইবন কাসীর বাগাভী ও অধিকাংশ মুফাসসির থেকে একই অর্থ উল্লেখ করেন, আর দ্বিতীয় একটি অর্থও রাখেন: ইবন আব্বাসের ব্যাখ্যায়, যখন তিনি কথা বলতেন বা কিছু কামনা করতেন।"
          },
          {
            "en": "Then 22:53 states the purpose behind letting the casting happen at all: so that Allah may make what Satan throws in a trial. Ibn Kathir explains the naskh of the previous verse by its root meaning in Arabic, izala and raf', to remove and lift away; on the authority of Ibn Abbas he adds that Allah cancels out what Satan cast. Nothing false is left standing in the revelation. What remains is the deliberate design named in our verse: the discarded whisper is turned into a test, and a test always has its subjects.",
            "bn": "এরপর ২২:৫৩ বলে দেয়, এই নিক্ষেপ ঘটতে দেওয়াই বা হলো কেন: যাতে শয়তান যা ছুড়ে দেয়, আল্লাহ তাকে পরীক্ষা বানিয়ে দেন। আগের আয়াতের নাসখ শব্দটি ইবন কাসীর বোঝান এর আরবি মূল অর্থ দিয়ে, ইযালা ও রফ’, অর্থাৎ মুছে ফেলা ও তুলে নেওয়া। ইবন আব্বাসের সূত্রে তিনি আরও বলেন, শয়তান যা ছুড়ে দিয়েছিল, আল্লাহ তা বাতিল করে দেন। ওহির মধ্যে মিথ্যা কিছুই টিকে থাকে না। বাকি থাকে আমাদের আয়াতে বলা সেই সুচিন্তিত ব্যবস্থা: ফেলে দেওয়া কুমন্ত্রণাটাই পরীক্ষায় পরিণত হয়, আর পরীক্ষা থাকলে পরীক্ষার্থীও থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Test, Not an Accident",
          "bn": "পরীক্ষা, দুর্ঘটনা নয়"
        },
        "p": [
          {
            "en": "The opening word li-yajala carries the lam of purpose: this is why the casting is permitted. At-Tabari reads the fitna as an ikhtibar, a testing by which Allah tries those in whose hearts is disease, and he specifies that disease as nifaq, the doubt about the truthfulness of Allah's Messenger and the reality of what he brings. Al-Muyassar agrees in a single line that the whole episode was made an ikhtibar, a trial. Al-Qurtubi takes fitna in a neighbouring sense, as dalala, the misguidance into which such a heart is led.",
            "bn": "আয়াতের প্রথম শব্দ লিইয়াজআলা-তে আছে উদ্দেশ্য বোঝানোর লাম: নিক্ষেপ ঘটতে দেওয়ার কারণ এটাই। তাবারী ফিতনাকে বোঝেন ইখতিবার অর্থে, অর্থাৎ পরীক্ষা, যা দিয়ে আল্লাহ যাচাই করেন যাদের অন্তরে রোগ আছে তাদের। সেই রোগ বলতে তিনি নির্দিষ্ট করে বোঝান নিফাক: আল্লাহর রাসূল সত্যবাদী কি না, আর তিনি যা নিয়ে এসেছেন তা সত্যি কি না, এ নিয়ে সন্দেহ। মুয়াসসারও এক লাইনে একই কথা বলে, পুরো ঘটনাটাকে বানানো হয়েছে ইখতিবার, পরীক্ষা। কুরতুবী ফিতনাকে নেন কাছাকাছি আরেক অর্থে, দালালাহ, অর্থাৎ পথভ্রষ্টতা, যার মধ্যে এমন অন্তর গিয়ে পড়ে।"
          },
          {
            "en": "As-Sadi sets the design out plainly. What Satan casts becomes a fitna for two kinds of people whom, he says, Allah does not concern Himself with. The suggestion is not aimed at harming the truth, which Allah has already made firm; it is allowed so that the inner state of each heart is drawn out into the open. A trial does not create what it finds in a person. It exposes it. The same words fall on every ear, and only then does it become clear which hearts were sound all along and which were not.",
            "bn": "সা’দী পুরো ব্যবস্থাটা খোলাখুলি বুঝিয়ে দেন। শয়তান যা ছুড়ে দেয়, তা দুই ধরনের মানুষের জন্য ফিতনা হয়ে ওঠে, যাদের প্রতি, তাঁর ভাষায়, আল্লাহর কোনো ভ্রূক্ষেপ নেই। এই কুমন্ত্রণা সত্যের ক্ষতি করতে আসেনি, সত্যকে তো আল্লাহ আগেই মজবুত করে রেখেছেন। একে ঘটতে দেওয়া হয় যাতে প্রতিটি অন্তরের ভেতরের অবস্থা বাইরে বেরিয়ে আসে। পরীক্ষা মানুষের ভেতরে নতুন কিছু তৈরি করে না, যা আছে শুধু তা-ই ফাঁস করে দেয়। একই কথা সবার কানে পৌঁছায়, আর তখনই বোঝা যায় কোন অন্তর শুরু থেকেই সুস্থ ছিল, আর কোনটা ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story the Scholars Refused",
          "bn": "যে কাহিনি আলিমরা মানেননি"
        },
        "p": [
          {
            "en": "Many books of tafsir attach an incident-narration to the previous verse, known as the hadith of the gharaniq. It must be handled exactly as the scholars of hadith handled it. Ibn Kathir reports these narrations and then states flatly that they all come through mursal and broken chains, and that he does not consider any of them authentic. He notes that al-Bayhaqi weighed their chains in Dala'il an-Nubuwwa, and that the versions carried by Ibn Ishaq's Sira and by Musa ibn Uqba are likewise cut off from the Prophet. And Allah knows best, he closes.",
            "bn": "অনেক তাফসীরগ্রন্থ আগের আয়াতের সঙ্গে একটি ঘটনার বর্ণনা জুড়ে দেয়, যা গারানীকের হাদিস নামে পরিচিত। হাদিসের আলিমরা এটিকে যেভাবে বিচার করেছেন, আমাদেরও ঠিক সেভাবেই করতে হবে। ইবন কাসীর বর্ণনাগুলো উল্লেখ করেন, তারপর সাফ বলে দেন: এগুলো সবই এসেছে মুরসাল ও বিচ্ছিন্ন সনদে, এর একটিকেও তিনি সহীহ মনে করেন না। তিনি জানান, বায়হাকী তাঁর দালাইলুন নুবুওয়াহ গ্রন্থে এগুলোর সনদ যাচাই করেছেন। ইবন ইসহাকের সীরাত আর মূসা ইবন উকবার বর্ণনাও একইভাবে নবী ﷺ পর্যন্ত পৌঁছায় না। শেষে তিনি বলেন, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi is blunter still. What some have attributed to the Prophet in this story, he says, is a lie against him, for it would amount to exalting the idols, and that can never be ascribed to the prophets. Ma'arif al-Qur'an reports that the incident is not established by authentic sources, and that some scholars judged it a fabrication planted by heretics and enemies of Islam. To weave it into the commentary and then labour to answer the doubts it raises, Ma'arif adds, is a futile and thoroughly undesirable exercise.",
            "bn": "কুরতুবী আরও সোজাসুজি কথা বলেন। এই কাহিনিতে নবী ﷺ-এর নামে যা কিছু আরোপ করা হয়েছে, তা তাঁর বিরুদ্ধে মিথ্যা, কারণ তাতে মূর্তিগুলোকে মহিমান্বিত করা হয়, আর নবীদের প্রতি এমন কথা কখনোই আরোপ করা চলে না। মাআরিফুল কুরআন জানায়, ঘটনাটি কোনো নির্ভরযোগ্য সূত্রে প্রমাণিত নয়, আর কিছু আলিম একে ইসলামের শত্রু ও ধর্মদ্রোহীদের বানানো জিনিস বলে রায় দিয়েছেন। একে তাফসীরের অংশ বানিয়ে তারপর তা থেকে জন্ম নেওয়া সন্দেহগুলোর জবাব খুঁজতে বসা, মাআরিফের ভাষায়, এক অর্থহীন ও সম্পূর্ণ অবাঞ্ছিত কসরত।"
          },
          {
            "en": "This article therefore rests no part of its meaning on that story and does not repeat its words. The plain reading stands without it. Satan's suggestions and objections come against the message, Allah clears the revelation of them, and what remains is a firm text and a test for hearts. That is the sense Ma'arif calls clear and straightforward and traces to many commentators, including Abu Hayyan. A sound verse never needs a doubtful tale to hold it up.",
            "bn": "তাই এই লেখার কোনো কথাই ওই কাহিনির উপর দাঁড়িয়ে নেই, আর এর শব্দগুলোও এখানে তুলে আনা হয়নি। কাহিনি ছাড়াই আয়াতের সরল অর্থ পরিষ্কার। শয়তান কুমন্ত্রণা আর আপত্তি নিয়ে বার্তার বিরুদ্ধে আসে, আল্লাহ ওহিকে তা থেকে পরিষ্কার করে দেন, আর থেকে যায় মজবুত বাণী এবং অন্তরের জন্য একটি পরীক্ষা। মাআরিফুল কুরআন এই অর্থকেই স্পষ্ট ও সোজাসাপ্টা বলেছে, আর জানিয়েছে, আবু হাইয়ানসহ বহু তাফসীরকার এ অর্থই নিয়েছেন। যে আয়াত নিজেই মজবুত, তার ঠেকনা হিসেবে সন্দেহজনক কিসসা কখনো লাগে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mat and the Heart",
          "bn": "চাটাই আর অন্তর"
        },
        "p": [
          {
            "en": "The Qur'an's picture of a trial that sorts hearts has a striking parallel in a hadith recorded in Sahih Muslim, narrated by Hudhayfa ibn al-Yaman. The Prophet said that trials are presented to hearts like a reed mat woven stick by stick. Any heart that soaks a trial in has a black mark placed on it, and any heart that rejects it has a white mark placed on it. The report sits in Muslim's Sahih, and its wording turns the abstract sorting of our verse into something you can almost watch being woven.",
            "bn": "কুরআন এখানে এমন পরীক্ষার ছবি আঁকে, যা অন্তরগুলোকে আলাদা করে দেয়। এর চমৎকার মিল পাওয়া যায় সহীহ মুসলিমের একটি হাদিসে, যা বর্ণনা করেছেন হুযাইফা ইবনুল ইয়ামান (রাঃ)। নবী ﷺ বলেছেন, পরীক্ষাগুলো অন্তরের সামনে পেশ করা হয় চাটাইয়ের মতো, একটি একটি কাঠি করে বোনা। যে অন্তর পরীক্ষাকে নিজের ভেতরে শুষে নেয়, তাতে একটি কালো দাগ পড়ে। আর যে অন্তর তা ফিরিয়ে দেয়, তাতে পড়ে একটি সাদা দাগ। বর্ণনাটি সহীহ মুসলিমে আছে, আর এর ভাষা আমাদের আয়াতের অদৃশ্য বাছাইটাকে এমন ছবিতে বদলে দেয়, যেন চোখের সামনেই বোনা হচ্ছে।"
          },
          {
            "en": "The result, the hadith goes on, is two kinds of hearts. One is white like a smooth stone, and no fitna can harm it for as long as the heavens and the earth endure. The other is black and overturned, like a vessel tipped upside down, recognising no good and rejecting no evil except whatever its own desire has soaked into it. That is 22:53 drawn small: the same trials, presented to everyone alike, and two outcomes settled entirely by the heart that takes them in.",
            "bn": "হাদিসটি এরপর বলে, শেষে অন্তর দাঁড়ায় দুই রকম। একটি মসৃণ পাথরের মতো সাদা; যতদিন আসমান ও জমিন থাকবে, কোনো ফিতনা তার ক্ষতি করতে পারবে না। অন্যটি কালো আর উল্টানো, উপুড় করা পাত্রের মতো। সে ভালোকে ভালো বলে চেনে না, মন্দকে মন্দ বলে ফেরায় না; নিজের প্রবৃত্তি তার ভেতরে যা শুষিয়ে দিয়েছে, তার বাইরে কিছুই মানে না। এ যেন ২২:৫৩ আয়াতেরই ছোট্ট ছবি: একই পরীক্ষা সবার সামনে সমানভাবে আসে, আর পরিণতি দুই রকম হয় শুধু সেই অন্তরের কারণে, যে তা গ্রহণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart With a Sickness",
          "bn": "রোগে ভোগা অন্তর"
        },
        "p": [
          {
            "en": "The verse names two groups, and the first is those in whose hearts is disease. Ibn Kathir glosses the disease as doubt, shirk, disbelief and hypocrisy, the state of people who were pleased by the whisper and imagined it was truly from Allah. Ibn Jurayj, quoted by both Ibn Kathir and at-Tabari, identifies this first group as the hypocrites. At-Tabari had already fixed the disease as nifaq, the doubt about the Messenger's truthfulness, and al-Qurtubi names it as shirk and hypocrisy together. The label points to a divided, uncertain heart.",
            "bn": "আয়াতে দুই দলের কথা আছে। প্রথম দল তারা, যাদের অন্তরে রোগ আছে। ইবন কাসীর বলেন, এই রোগ হলো সন্দেহ, শিরক, কুফর আর নিফাক। এরা সেই লোক, যারা কুমন্ত্রণা শুনে খুশি হয়েছিল আর ভেবেছিল সেটা সত্যিই আল্লাহর পক্ষ থেকে এসেছে। ইবন কাসীর ও তাবারী দুজনেই ইবন জুরাইজের কথা উদ্ধৃত করেন: এই প্রথম দল হলো মুনাফিকরা। তাবারী আগেই রোগটাকে নিফাক বলে চিহ্নিত করেছিলেন, অর্থাৎ রাসূল সত্যবাদী কি না, তা নিয়ে সন্দেহ। কুরতুবী একে বলেন শিরক ও নিফাক দুটোই। নামটাই দেখিয়ে দেয় দোটানায় পড়া, অস্থির এক অন্তরকে।"
          },
          {
            "en": "As-Sadi describes how such a heart works with unusual precision. Its disease is weakness, a faith that is not complete and a conviction that is not firm, so that the slightest passing doubt leaves its mark. When a heart like this hears what Satan casts, misgiving and uncertainty move into it, and the whisper has become a trial for it. Notice where the fault lies. It was never in the strength of the objection, which Allah had already stripped of any truth, but in the thinness of the faith it happened to meet.",
            "bn": "এমন অন্তর কীভাবে কাজ করে, সা’দী তা আশ্চর্য নিখুঁতভাবে বুঝিয়ে দেন। এর রোগ হলো দুর্বলতা: ঈমান পূর্ণ নয়, বিশ্বাস দৃঢ় নয়, তাই সামান্য একটা সন্দেহ ছুঁয়ে গেলেও দাগ রেখে যায়। এমন অন্তর যখন শয়তানের ছুড়ে দেওয়া কথা শোনে, তখন তার ভেতরে সংশয় আর দ্বিধা ঢুকে বসে, আর কুমন্ত্রণাটা তার জন্য পরীক্ষা হয়ে দাঁড়ায়। খেয়াল করুন, দোষটা কোথায়। আপত্তির জোরে নয়, কারণ সেখান থেকে সত্যের ছিটেফোঁটাও আল্লাহ আগেই সরিয়ে দিয়েছেন। দোষ সেই ঈমানের পাতলা হওয়ায়, যার সামনে আপত্তিটা গিয়ে পড়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart Turned to Stone",
          "bn": "পাথর হয়ে যাওয়া অন্তর"
        },
        "p": [
          {
            "en": "The second group is those whose hearts are hardened. Ibn Jurayj, again in at-Tabari, describes hearts grown hard against faith in Allah, hearts that will not soften and will not relent, and he identifies them as the idolaters. Al-Muyassar reads the same way: the hard-hearted among the mushrikun whom no rebuke moves. Al-Qurtubi says their hearts do not soften to the command of Allah, and as-Sadi calls them coarse hearts that no warning or reminder touches, hearts that take nothing in from Allah or His Messenger because of their hardness.",
            "bn": "দ্বিতীয় দল তারা, যাদের অন্তর কঠিন হয়ে গেছে। এখানেও তাবারীর বরাতে ইবন জুরাইজ বলেন, এ হলো আল্লাহর প্রতি ঈমানের বিরুদ্ধে শক্ত হয়ে যাওয়া অন্তর, যা নরমও হয় না, ফেরেও না; আর তিনি বলেন, এরা মুশরিক। মুয়াসসারও একই কথা বলে: মুশরিকদের মধ্যে সেই কঠিন-হৃদয় লোকেরা, কোনো ধমকেই যাদের কিছু হয় না। কুরতুবী বলেন, আল্লাহর হুকুমের সামনে তাদের অন্তর নরম হয় না। আর সা’দী বলেন, এগুলো রুক্ষ অন্তর, কোনো সতর্কবাণী বা নসিহত যাদের ছোঁয় না; এত শক্ত যে আল্লাহ ও তাঁর রাসূলের কাছ থেকে কিছুই গ্রহণ করে না।"
          },
          {
            "en": "The two groups fail in opposite ways, and as-Sadi draws the line cleanly. Where the sick heart caves in and begins to doubt, the hard heart does the reverse: it seizes the very same whisper and turns it into a proof for its own falsehood, argues by it, and sets itself in open opposition to Allah and His Messenger. One is dragged down by weakness, the other digs in out of pride. One disagreement is worth keeping: Muqatil ibn Hayyan, cited by Ibn Kathir, read the hardened here as the Jews rather than the idolaters.",
            "bn": "দুই দলের ব্যর্থতা দুই উল্টো রকমের, আর সা’দী রেখাটা পরিষ্কার করে টানেন। রোগা অন্তর ভেঙে পড়ে সন্দেহ করতে শুরু করে; শক্ত অন্তর করে ঠিক উল্টোটা। সেই একই কুমন্ত্রণা আঁকড়ে ধরে সে নিজের বাতিল মতের পক্ষে প্রমাণ বানায়, তা দিয়ে তর্ক করে, আর আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে খোলাখুলি দাঁড়িয়ে যায়। একজনকে দুর্বলতা টেনে নামায়, আরেকজন অহংকারে গোঁ ধরে বসে থাকে। একটি ভিন্নমতও মনে রাখার মতো: ইবন কাসীর মুকাতিল ইবন হাইয়ানের মত উল্লেখ করেন, যিনি এখানে কঠিন-হৃদয় বলতে মুশরিকদের নয়, ইহুদিদের বুঝেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Far From the Truth",
          "bn": "সত্য থেকে বহু দূরে"
        },
        "p": [
          {
            "en": "The verse ends with a verdict: and indeed the wrongdoers are in far-off dissension. Ibn Kathir reads shiqaq baid as misguidance, opposition and stubbornness, a state far from truth and from what is right. Al-Qurtubi glosses the wrongdoers as the disbelievers, caught in opposition, disobedience and dissension against Allah and His Messenger. At-Tabari names the mushrikun of the Prophet's people, standing against Allah's command and far from the truth. Al-Muyassar gathers both earlier groups: the wrongdoers among them are in severe enmity toward Allah and His Messenger.",
            "bn": "আয়াত শেষ হয় এক রায় দিয়ে: আর অন্যায়কারীরা নিশ্চিতভাবেই বহুদূরের মতভেদে লিপ্ত। ইবন কাসীর শিকাক বাঈদ পড়েন বিভ্রান্তি, বিরোধিতা ও একগুঁয়েমি হিসেবে, এমন এক অবস্থা যা সত্য ও ন্যায় থেকে বহু দূরে। কুরতুবী অন্যায়কারীদের ব্যাখ্যা দেন কাফির হিসেবে, যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে বিরোধিতা, নাফরমানি ও দ্বন্দ্বে আটকে আছে। তাবারী নাম করেন নবীর কওমের মুশরিকদের, যারা আল্লাহর হুকুমের বিরুদ্ধে দাঁড়িয়ে সত্য থেকে বহু দূরে সরে আছে। মুয়াসসার দুই দলকেই একত্র করে: তাদের মধ্যকার অন্যায়কারীরা আল্লাহ ও তাঁর রাসূলের প্রতি তীব্র শত্রুতায় লিপ্ত।"
          },
          {
            "en": "One thing must be said plainly. This verse describes wrongdoers, the diseased and the hardened who take a whisper and make a weapon of it, and it licenses nothing against any living person or community. It is a diagnosis of a spiritual condition that the text names, not a charge to be pinned on some group of people today. The readings of Ibn Jurayj and Muqatil describe hearts in the past; they are not warrants against a neighbour. The mirror the verse holds up is turned, first of all, on the reader's own heart.",
            "bn": "একটি কথা পরিষ্কার করে বলা দরকার। এই আয়াত জালিমদের কথা বলে, সেই রোগা আর শক্ত অন্তরের লোকদের, যারা কুমন্ত্রণাকে অস্ত্র বানায়। কিন্তু কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আয়াত একটি আত্মিক অবস্থার নাম ধরে দোষ ধরিয়ে দেয়; আজকের কোনো দলের ঘাড়ে চাপানোর মতো অভিযোগ এটা নয়। ইবন জুরাইজ ও মুকাতিলের ব্যাখ্যা অতীতের কিছু অন্তরের বর্ণনা, প্রতিবেশীর বিরুদ্ধে কোনো ছাড়পত্র নয়। আয়াত যে আয়না তুলে ধরে, তা সবার আগে পাঠকের নিজের অন্তরের দিকে ফেরানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy for the Third Heart",
          "bn": "তৃতীয় অন্তরের জন্য রহমত"
        },
        "p": [
          {
            "en": "As-Sadi points out a third group that the verse implies by contrast. The very casting that becomes a fitna for the diseased and the hardened is, for the believers, a mercy. The next verse names them: those given knowledge, who come to know that it is the truth from their Lord, believe in it, and whose hearts submit to it in humility (22:54). What wounds the weak heart heals the sound one. The same storm that topples a rotted tree only drives the living tree's roots deeper into the ground.",
            "bn": "সা’দী একটি তৃতীয় দলের কথাও বলেন, বৈপরীত্যের মধ্য দিয়ে আয়াত যাদের দিকে ইঙ্গিত করে। যে নিক্ষেপ রোগা ও শক্ত অন্তরের জন্য ফিতনা, ঠিক সেটাই মুমিনদের জন্য রহমত। পরের আয়াত তাদের পরিচয় দেয়: যাদের জ্ঞান দেওয়া হয়েছে, তারা বুঝে নেয় এটা তাদের রবের পক্ষ থেকে আসা সত্য, এতে ঈমান আনে, আর তাদের অন্তর বিনয়ে এর সামনে নত হয় (২২:৫৪)। যা দুর্বল অন্তরকে আহত করে, তা-ই সুস্থ অন্তরকে সারিয়ে তোলে। যে ঝড় পচা গাছকে উপড়ে ফেলে, সেই ঝড়ই জীবন্ত গাছের শিকড় আরও গভীরে বসিয়ে দেয়।"
          },
          {
            "en": "So the verse leaves the reader with a task rather than a fright. Doubts will keep coming; the Prophet said as much of every heart, and no one can stop the reed mat from being woven stick by stick. What can be tended is the heart it is woven onto. Keep it soft enough to be moved by a reminder and firm enough not to be swept off by a clever objection, and the next trial that reaches you will pass over you as the fitna passed over the white heart, leaving no harm behind.",
            "bn": "তাই আয়াত পাঠকের হাতে ভয় নয়, একটা দায়িত্ব তুলে দেয়। সন্দেহ আসতেই থাকবে। নবী ﷺ প্রতিটি অন্তরের ব্যাপারে এ কথাই বলেছেন, আর চাটাই যে কাঠি কাঠি করে বোনা হতে থাকবে, তা কেউ ঠেকাতে পারে না। যার যত্ন নেওয়া যায়, তা হলো সেই অন্তর, যার উপর চাটাইটা বোনা হচ্ছে। অন্তরটাকে এতটা নরম রাখুন যেন একটু নসিহতেই তা নড়ে ওঠে, আর এতটা দৃঢ় রাখুন যেন চালাক কোনো আপত্তি তাকে ভাসিয়ে নিতে না পারে। তাহলে পরের পরীক্ষা যখন আসবে, তা আপনার উপর দিয়ে চলে যাবে, যেমন ফিতনা সাদা অন্তরের উপর দিয়ে চলে গিয়েছিল, কোনো ক্ষতি না রেখে।"
          }
        ]
      }
    ]
  },
  "22:56": {
    "sections": [
      {
        "h": {
          "en": "Where the Doubting Stops",
          "bn": "যেখানে এসে সন্দেহ থামে"
        },
        "p": [
          {
            "en": "Al-mulku yawma'idhin lillah: sovereignty, that Day, is Allah's. Its word for time, yawma'idhin, on that day, points back. The passage behind it opens at 22:52. When any messenger or prophet before him recited, Satan cast something into it; Allah abolishes what he casts and makes His verses firm. Then 22:55: the disbelievers will not cease to doubt it until the Hour comes upon them suddenly, or the punishment of a barren day.",
            "bn": "আল-মুলকু ইয়াওমায়িযিল লিল্লাহ: সেদিন রাজত্ব আল্লাহর। এর সময়বাচক শব্দ ইয়াওমায়িযিন, মানে 'সেদিন', পেছনের কথার দিকে ইশারা করে। পেছনের ধারাটা শুরু হয়েছে ২২:৫২ থেকে। আগের কোনো রাসূল বা নবী যখনই তিলাওয়াত করেছেন, শয়তান তাতে কিছু ছুড়ে দিয়েছে। আল্লাহ সেটা মুছে দেন আর নিজের আয়াতকে মজবুত করেন। তারপর ২২:৫৫ আয়াত: কাফিররা এ নিয়ে সন্দেহ করতেই থাকবে, যতক্ষণ না কিয়ামাত হঠাৎ এসে পড়ে, কিংবা এসে পড়ে এক বন্ধ্যা দিনের শাস্তি।"
          },
          {
            "en": "That is where 22:56 begins. The doubt has an end point, and this verse describes what waits there: one Owner of all authority, one Judge, and a verdict given in the same breath. Al-Muyassar, which explains 22:56 and 22:57 together, sets out the plain sequence. Sovereignty and authority on this day belong to Allah alone; He decides between the believers and the disbelievers. Then the two outcomes: lasting bliss in the gardens, and a punishment in Hell that disgraces and humiliates.",
            "bn": "২২:৫৬ আয়াতের শুরু ঠিক সেখান থেকে। সন্দেহেরও একটা শেষ সীমা আছে, আর সেখানে কী অপেক্ষা করছে, আয়াতটি তা জানায়। সব কর্তৃত্বের একজনই মালিক, একজনই বিচারক, আর রায়টাও শোনানো হয় একই নিঃশ্বাসে। মুয়াসসার ২২:৫৬ ও ২২:৫৭ আয়াত একসঙ্গে ব্যাখ্যা করে, আর ক্রমটা সাদামাটা ভাষায় সাজিয়ে দেয়। সেদিন রাজত্ব ও ক্ষমতা কেবল আল্লাহর। তিনি মুমিন ও কাফিরের মাঝে ফয়সালা করবেন। তারপর দুই পরিণাম: জান্নাতে স্থায়ী নিয়ামত, আর জাহান্নামে এমন শাস্তি যা লাঞ্ছিত ও অপমানিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Barren Day, Read Twice",
          "bn": "বন্ধ্যা দিনের দুই পাঠ"
        },
        "p": [
          {
            "en": "Which day is that day? 22:55 offers two: the Hour, and a yawm 'aqim, a barren day. Al-Qurtubi explains the word. In the language, 'aqim is one who has no child. Days follow one another, so the day that comes after is treated like offspring; since no day comes after that one, it is called barren. He gives this from an-Nahhas. A further reading he records: barren of every good, without compassion or mercy, as the barren wind of 51:41 brings no rain.",
            "bn": "'সেদিন' কোন দিন? ২২:৫৫ আয়াতে দুটি দিনের কথা আছে: কিয়ামাত, আর ইয়াওমুন আকীম, এক বন্ধ্যা দিন। শব্দটা কুরতুবী খুলে বলেন। ভাষায় আকীম বলে তাকে, যার কোনো সন্তান হয় না। দিনগুলো একটার পর একটা আসে, তাই পরের দিনটাকে আগের দিনের সন্তানের মতো ধরা হয়। ওই দিনের পরে আর কোনো দিন আসবে না, তাই তাকে বলা হয়েছে বন্ধ্যা। কথাটা তিনি নাহহাস থেকে আনেন। আরেকটি ব্যাখ্যাও তিনি লেখেন: সব কল্যাণ থেকে বন্ধ্যা, যাতে দয়া বা রহমত কিছুই নেই, যেমন ৫১:৪১ আয়াতের বন্ধ্যা বাতাস কোনো বৃষ্টি আনে না।"
          },
          {
            "en": "A second line of reports names the day of Badr. At-Tabari gives it from Mujahid, from Sa'id ibn Jubayr, and from Qatada, who relays it from Ubay ibn Ka'b (RA); Ibn Jurayj explains that they were given no respite until nightfall but were killed before evening. At-Tabari prefers this reading. If the barren day were also the Hour, he argues, the verse would be saying until the Hour comes or the Hour comes, naming it twice in different words, which he says carries no meaning.",
            "bn": "আরেক ধারার বর্ণনা বলে, দিনটি বদরের দিন। তাবারী এটা আনেন মুজাহিদ থেকে, সাঈদ ইবন জুবাইর থেকে, আর কাতাদা থেকে, যিনি কথাটা বর্ণনা করেন উবাই ইবন কা'ব (রাঃ) থেকে। ইবন জুরাইজ কারণটা বলেন: রাত পর্যন্ত তাদের অবকাশ দেওয়া হয়নি, সন্ধ্যার আগেই তারা নিহত হয়েছিল। তাবারী এই ব্যাখ্যাকেই বেশি সঠিক মনে করেন। তাঁর যুক্তি হলো, বন্ধ্যা দিনও যদি কিয়ামাতই হয়, তবে আয়াতের কথা দাঁড়ায়: যতক্ষণ না কিয়ামাত আসে, অথবা কিয়ামাত আসে। একই জিনিসের নাম দুবার, শুধু শব্দ আলাদা। তাঁর মতে এর কোনো অর্থ হয় না।"
          },
          {
            "en": "Ibn Kathir records both lines. Ubay's report through Mujahid, with Ikrimah, Sa'id ibn Jubayr, Qatada and others, says Badr, and he notes that Ibn Jarir chose it. Ikrimah and Mujahid, in another report from each, with ad-Dahhak and al-Hasan al-Basri, say the Day of Resurrection, which has no night. Then he rules: this is the correct view, even though Badr is among what they were threatened with, and for this reason He said, and his next words are 22:56 itself. Both readings are kept here.",
            "bn": "ইবন কাসীর দুই ধারাই উল্লেখ করেন। মুজাহিদের সূত্রে উবাই (রাঃ)-এর বর্ণনা, সঙ্গে ইকরিমা, সাঈদ ইবন জুবাইর, কাতাদা ও আরও অনেকে বলেন, দিনটি বদর। তিনি এ-ও জানান যে ইবন জারীর এ মতটি বেছে নিয়েছেন। আবার ইকরিমা ও মুজাহিদ থেকে অন্য এক বর্ণনায়, সঙ্গে দাহহাক ও হাসান বাসরী বলেন, দিনটি কিয়ামাত, যার কোনো রাত নেই। তারপর ইবন কাসীর রায় দেন: এটাই সঠিক মত, যদিও বদরও সেসব বিষয়ের একটি যার হুমকি তাদের দেওয়া হয়েছিল। আর এ কারণেই তিনি বলেছেন। এর পরের কথাটাই ২২:৫৬ আয়াত। এখানে দুই ব্যাখ্যাই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Kings Who Bore the Name",
          "bn": "রাজা নামধারীদের কথা"
        },
        "p": [
          {
            "en": "Why say that Day, when sovereignty is always Allah's? At-Tabari answers in a sentence. Authority and kingship, when the Hour comes, belong to Allah alone, without partner, and on that day no contender disputes it with Him. In this world there were kings who were called by this name; on that day no one is called king except Him. The verse does not mean His kingship begins then. It means every borrowed title ends then.",
            "bn": "রাজত্ব তো সবসময়ই আল্লাহর, তাহলে 'সেদিন' বলার মানে কী? তাবারী এক বাক্যে উত্তর দেন। কিয়ামাত যখন আসবে, ক্ষমতা ও রাজত্ব থাকবে কেবল আল্লাহর, তাঁর কোনো শরিক নেই, সেদিন কেউ তাঁর সঙ্গে বিরোধে নামবে না। দুনিয়ায় এমন অনেক রাজা ছিল, যাদের এই নামে ডাকা হতো। সেদিন তিনি ছাড়া আর কাউকে রাজা বলা হবে না। অর্থাৎ আয়াতটি বলছে না যে তাঁর রাজত্ব সেদিন শুরু হবে। বলছে, ধার করা সব উপাধি সেদিন শেষ।"
          },
          {
            "en": "Al-Qurtubi: the Day of Resurrection is Allah's alone, with no rival in it and no one to resist Him. Al-Baghawi: Allah's alone, without a contender. As-Sa'di: Allah's, not anyone else's. Al-Qurtubi then defines the word itself: al-mulk is the breadth of what lies within the power of whoever directs affairs. On that definition, kingship is two things together, reach and the right to arrange, and on that Day no one but Allah holds either.",
            "bn": "কুরতুবী: কিয়ামাতের দিন কেবল আল্লাহর, সেদিন তাঁর কোনো প্রতিদ্বন্দ্বী নেই, তাঁকে ঠেকানোর মতো কেউ নেই। বাগাভী: কেবল আল্লাহর, কোনো প্রতিপক্ষ ছাড়া। সা'দী: আল্লাহর, আর কারও নয়। তারপর কুরতুবী শব্দটার সংজ্ঞা দেন। আল-মুলক মানে ক্ষমতার আওতার প্রশস্ততা, যা থাকে সব বিষয়ের পরিচালনা যাঁর হাতে তাঁর কাছে। এই সংজ্ঞা ধরলে রাজত্ব দুটি জিনিসের মিলন: নাগাল আর বন্দোবস্ত করার অধিকার। সেদিন আল্লাহ ছাড়া আর কারও হাতে এর কোনোটাই থাকবে না।"
          },
          {
            "en": "Ibn Kathir places the verse beside two others. One is 1:4, recited in every prayer. The other is 25:26: sovereignty that Day, the true sovereignty, belongs to the Most Merciful, and it will be a hard day for the disbelievers. 40:16 makes the same claim again. In each of these verses the Qur'an brings its reader to that Day and names its one Owner, before any other detail of it.",
            "bn": "ইবন কাসীর আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন। একটি ১:৪, যা প্রতি নামাযে পড়া হয়। অন্যটি ২৫:২৬: সেদিন সত্যিকারের রাজত্ব হবে পরম দয়াময়ের, আর কাফিরদের জন্য সেটা হবে বড় কঠিন দিন। ৪০:১৬ আয়াতও একই দাবি আবার তোলে। এই আয়াতগুলোর প্রতিটিতে কুরআন পাঠককে সেই দিনের সামনে দাঁড় করায়, আর দিনটির অন্য কোনো খুঁটিনাটির আগে তার একক মালিকের নাম বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Day at Badr",
          "bn": "নাকি বদরের সেই দিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi, al-Baghawi and as-Sa'di gloss yawma'idhin in 22:56 plainly as the Day of Resurrection. Al-Qurtubi then adds a thought of his own, introduced with qultu, I say: the pointer that Day may possibly refer to the day of Badr, for on it He ruled the destruction of the disbeliever and the happiness of the believer. That fits the Badr reading of the barren day in 22:55, which at-Tabari preferred. Yet at-Tabari himself, on this verse, explains the authority as Allah's when the Hour comes.",
            "bn": "কুরতুবী, বাগাভী ও সা'দী ২২:৫৬ আয়াতের ইয়াওমায়িযিন বলতে স্পষ্ট ভাষায় কিয়ামাতের দিন বোঝান। তারপর কুরতুবী 'আমি বলি' কথাটি দিয়ে নিজের একটা ভাবনা যোগ করেন। 'সেদিন' শব্দের ইশারা বদরের দিনের দিকেও হতে পারে, কারণ সেদিন তিনি কাফিরের ধ্বংস আর মুমিনের সৌভাগ্যের ফয়সালা করেছিলেন। ২২:৫৫ আয়াতের বন্ধ্যা দিনকে বদর ধরার যে ব্যাখ্যা তাবারী বেশি সঠিক মনে করেছেন, এ কথা তার সঙ্গে মেলে। অথচ তাবারী নিজেই এ আয়াতের ব্যাখ্যায় বলেন, কিয়ামাত এলে ক্ষমতা হবে আল্লাহর।"
          },
          {
            "en": "Al-Qurtubi supports his possibility with a narration about the people of Badr. In al-Bukhari's wording (3983), Ali (RA) tells how a letter from Hatib ibn Abi Balta'a (RA) to the idolaters of Makkah was intercepted, and Umar (RA) asked leave to strike his neck. The Prophet ﷺ said: \"Is he not one of the people of Badr? Perhaps Allah has looked upon the people of Badr and said: Do whatever you wish, Paradise has become due for you, or: I have forgiven you.\" Umar's eyes filled with tears, and he said: Allah and His Messenger know best.",
            "bn": "নিজের এই সম্ভাবনার পক্ষে কুরতুবী বদরের সাহাবিদের নিয়ে একটি বর্ণনা আনেন। বুখারীর ভাষ্যে (৩৯৮৩) আলী (রাঃ) জানান, মক্কার মুশরিকদের কাছে লেখা হাতিব ইবন আবী বালতা'আ (রাঃ)-এর একটি চিঠি পথে ধরা পড়ে, আর উমর (রাঃ) তাঁর গর্দান নেওয়ার অনুমতি চান। নবী ﷺ বললেন: \"সে কি বদরের লোকদের একজন নয়? হয়তো আল্লাহ বদরের লোকদের দিকে তাকিয়ে বলেছেন: তোমরা যা খুশি করো, তোমাদের জন্য জান্নাত অবধারিত হয়ে গেছে, অথবা: আমি তোমাদের ক্ষমা করে দিয়েছি।\" উমর (রাঃ)-এর চোখ ভিজে গেল। তিনি বললেন: আল্লাহ ও তাঁর রাসূলই ভালো জানেন।"
          },
          {
            "en": "Two cautions go with it. The narration is in al-Bukhari's Sahih, but it is not attached to this verse: it concerns the people of Badr, and al-Qurtubi brings it only in support of a reading he himself frames as a possibility. None of the tafsirs fetched for 22:56 attaches a sound hadith to the verse itself. The Badr reading is one view among others: al-Qurtubi offers it, at-Tabari's choice on 22:55 lends it weight, Ibn Kathir's ruling on 22:55 runs against it, and this article keeps the difference without choosing.",
            "bn": "এর সঙ্গে দুটি সতর্কতা আছে। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, কিন্তু এ আয়াতের সঙ্গে যুক্ত নয়। এর বিষয় বদরের সাহাবিরা, আর কুরতুবী এটা এনেছেন কেবল এমন এক ব্যাখ্যার সমর্থনে, যাকে তিনি নিজেই সম্ভাবনা বলে উপস্থাপন করেছেন। ২২:৫৬ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। বদরের ব্যাখ্যাটি কয়েকটি মতের একটি মাত্র: কুরতুবী এটা প্রস্তাব করেন, ২২:৫৫ আয়াতে তাবারীর পছন্দ একে কিছুটা জোর দেয়, আর একই আয়াতে ইবন কাসীরের রায় যায় এর বিপক্ষে। এই লেখা মতভেদটা রেখে দিচ্ছে, কোনো পক্ষ না নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ruling Comes Straight After",
          "bn": "রায় আসে সঙ্গে সঙ্গে"
        },
        "p": [
          {
            "en": "Yahkumu baynahum: He will judge between them. At-Tabari explains the verb as separating: He divides between His creation, those who associated partners with Him and the believers. Al-Muyassar says He decides between the believers and the disbelievers. As-Sa'di describes the manner: by His just ruling and His decisive judgement. So the pronoun them, which follows the doubting disbelievers of 22:55, is read by these commentators as the two parties together.",
            "bn": "ইয়াহকুমু বাইনাহুম: তিনি তাদের মাঝে বিচার করবেন। তাবারী ক্রিয়াটিকে ব্যাখ্যা করেন আলাদা করে দেওয়া অর্থে: তিনি তাঁর সৃষ্টিকে ভাগ করে দেবেন, একদিকে যারা তাঁর সঙ্গে শরিক করেছে, অন্যদিকে মুমিনরা। মুয়াসসার বলে, তিনি মুমিন ও কাফিরের মাঝে ফয়সালা করবেন। সা'দী জানান বিচারের ধরন: তাঁর ন্যায়সংগত রায় আর চূড়ান্ত ফয়সালা দিয়ে। ২২:৫৫ আয়াতের সন্দেহকারী কাফিরদের পরেই 'তাদের' সর্বনামটা এসেছে। তবু এই তাফসীরকারেরা একে দুই পক্ষকে একসঙ্গে ধরে পড়েন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi mark the next step in the same words: thumma bayyana hukmahu, then He made His ruling clear. The verse does not describe the hearing; it states the outcome. Its own half of the outcome is the believers in gardens of bliss. The other half is 22:57: those who disbelieved and denied Our signs, for them is a humiliating punishment. Ibn Kathir explains the humiliation as a recompense for their arrogance in turning away from the truth.",
            "bn": "পরের ধাপটা কুরতুবী ও বাগাভী একই শব্দে চিহ্নিত করেন: সুম্মা বাইয়ানা হুকমাহু, তারপর তিনি তাঁর রায় স্পষ্ট করে দিলেন। আয়াতে শুনানির বর্ণনা নেই, আছে শুধু ফলাফল। এ আয়াতের ভাগে পড়েছে ফলাফলের এক অংশ: মুমিনরা নিয়ামতে ভরা জান্নাতে। বাকি অংশ ২২:৫৭ আয়াতে: যারা কুফরি করেছে আর আমার আয়াতকে মিথ্যা বলেছে, তাদের জন্য অপমানজনক শাস্তি। ইবন কাসীর বলেন, এই অপমান সত্য থেকে অহংকারভরে মুখ ফিরিয়ে নেওয়ার প্রতিফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Tongue and Hand Agreeing",
          "bn": "অন্তর, মুখ আর হাতের মিল"
        },
        "p": [
          {
            "en": "Fa-lladhina amanu wa 'amilu s-salihat: so those who believed and did righteous deeds. Ibn Kathir unpacks the pair. Their hearts believed, and they affirmed Allah and His Messenger; they acted on what they knew; and their hearts, their words and their deeds agreed. That last clause names three things that have to line up: what sits in the heart, what is said with the tongue, and what the limbs carry out. In his gloss, the believers of this verse are people in whom the three agree.",
            "bn": "ফাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত: অতএব যারা ঈমান এনেছে আর নেক আমল করেছে। ইবন কাসীর জোড়াটা খুলে বলেন। তাদের অন্তর ঈমান এনেছে, তারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে। যা জেনেছে সে অনুযায়ী আমল করেছে। আর তাদের অন্তর, কথা ও কাজ একে অপরের সঙ্গে মিলে গেছে। শেষ কথাটায় তিনটি জিনিসের নাম আছে, যাদের এক সারিতে আসতে হয়: অন্তরে যা আছে, মুখে যা বলা হয়, আর হাত-পা যা করে। তাঁর ব্যাখ্যায় এ আয়াতের মুমিন সেই মানুষ, যার ভেতরে এই তিনের মিল আছে।"
          },
          {
            "en": "At-Tabari makes the object of belief specific: those who believed in this Qur'an, in Him who sent it down and in him who brought it, and acted on what it contains of its lawful and unlawful, its limits and its obligations. That matches his reading of 22:55, where he takes minhu, in doubt of it, to mean the Qur'an, following Ibn Jurayj. Al-Qurtubi records that others said the religion, and Ibn Kathir that Sa'id ibn Jubayr and Ibn Zayd said what Satan cast. On at-Tabari's line, the believers stand exactly where the doubters would not.",
            "bn": "তাবারী ঈমানের বিষয়টা নির্দিষ্ট করে দেন: যারা এই কুরআনের উপর ঈমান এনেছে, যিনি তা নাযিল করেছেন তাঁর উপর, আর যিনি তা নিয়ে এসেছেন তাঁর উপর। আর এতে যা হালাল-হারাম, যত সীমারেখা ও ফরজ আছে, সে অনুযায়ী আমল করেছে। ২২:৫৫ আয়াতের যে ব্যাখ্যা তিনি দেন, এটা তার সঙ্গে মেলে। সেখানে মিনহু, অর্থাৎ 'এ নিয়ে সন্দেহ', বলতে তিনি ইবন জুরাইজের অনুসরণে কুরআনকেই বোঝেন। কুরতুবী জানান, অন্যরা বলেছেন দ্বীন। আর ইবন কাসীর জানান, সাঈদ ইবন জুবাইর ও ইবন যায়দ বলেছেন শয়তানের ছুড়ে দেওয়া জিনিস। তাবারীর ধারায় মুমিনরা ঠিক সেখানে দাঁড়ায়, যেখানে সন্দেহকারীরা দাঁড়াতে রাজি হয়নি।"
          },
          {
            "en": "As-Sa'di gives the deeds a purpose. They believed in Allah, in His messengers and in what the messengers brought, and they did righteous deeds li-yusaddiqu bi-dhalika imanahum, so that by them they would confirm their faith. The deed, on this reading, is the evidence that the belief was real. However the commentators phrase it, none of them lets the two words separate: in their glosses belief is never left as a private conviction, and deeds never appear apart from belief.",
            "bn": "সা'দী আমলের একটা উদ্দেশ্য দেখান। তারা ঈমান এনেছে আল্লাহর উপর, তাঁর রাসূলদের উপর, আর রাসূলরা যা নিয়ে এসেছেন তার উপর। তারপর নেক আমল করেছে লিইউসাদ্দিকূ বিযালিকা ঈমানাহুম, যাতে আমল দিয়ে নিজেদের ঈমানের সত্যতা প্রমাণ করে। এই ব্যাখ্যায় আমল হলো ঈমান যে খাঁটি ছিল তার সাক্ষ্য। তাফসীরকারেরা যেভাবেই বলুন, কেউই দুটি শব্দকে আলাদা হতে দেন না। তাঁদের ব্যাখ্যায় ঈমান কখনো কেবল মনের ভেতরের বিশ্বাস হয়ে থাকে না, আর আমলও কখনো ঈমান থেকে আলাদা হয়ে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bliss Described by Negation",
          "bn": "না-বাচক শব্দে নিয়ামতের ছবি"
        },
        "p": [
          {
            "en": "Fi jannati n-na'im: in the gardens of bliss. Ibn Kathir describes it with three negatives: for them is the abiding bliss, which does not shift, does not cease and does not perish. The choice of words suits the passage. Everything before it has been about what changes: hearts that harden, doubts that last until something sudden arrives, a day that, on one reading, cut its people off before evening. Against that, the bliss is defined by what it will never do.",
            "bn": "ফী জান্নাতিন নাঈম: নিয়ামতে ভরা জান্নাতে। ইবন কাসীর একে বর্ণনা করেন তিনটি না-বাচক শব্দে: তাদের জন্য আছে স্থায়ী নিয়ামত, যা বদলায় না, ফুরায় না, ধ্বংসও হয় না। শব্দ বাছাইটা এই ধারার সঙ্গে মানানসই। আগের সব কথা ছিল বদলে যাওয়া জিনিস নিয়ে। অন্তর কঠিন হয়ে যায়, সন্দেহ টিকে থাকে যতক্ষণ না হঠাৎ কিছু এসে পড়ে, আর একটি ব্যাখ্যায় এমন এক দিন, যা সন্ধ্যার আগেই মানুষগুলোকে শেষ করে দিয়েছিল। এর বিপরীতে নিয়ামতের পরিচয় দেওয়া হলো, সে কখনো কী করবে না তা দিয়ে।"
          },
          {
            "en": "As-Sa'di widens the picture: the bliss of the heart, of the spirit and of the body, of a kind that no describer can describe and no mind can grasp. His gloss names the three places that bliss reaches, then stops at the limit of words. The passage does not end here. The next two verses, 22:58 and 22:59, carry the promise to those who emigrated in Allah's way and were then killed or died: a good provision, and an entrance with which they will be pleased.",
            "bn": "সা'দী ছবিটা আরও বড় করেন: অন্তরের নিয়ামত, রূহের নিয়ামত, দেহের নিয়ামত, এমন ধরনের যা কোনো বর্ণনাকারী বর্ণনা করতে পারে না, কোনো বুদ্ধি নাগাল পায় না। তাঁর ব্যাখ্যা নিয়ামতের পৌঁছানোর তিনটি জায়গার নাম বলে, তারপর ভাষার সীমায় এসে থেমে যায়। ধারাটা এখানেই শেষ নয়। পরের দুই আয়াত, ২২:৫৮ ও ২২:৫৯, একই প্রতিশ্রুতি পৌঁছে দেয় তাদের কাছে, যারা আল্লাহর পথে হিজরত করেছে, তারপর নিহত হয়েছে বা মারা গেছে: উত্তম রিযিক, আর এমন এক প্রবেশস্থল যাতে তারা খুশি হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Hour Still Waits",
          "bn": "কিয়ামাত এখনো যখন আসেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir records Qatada on baghtatan, suddenly, in 22:55: Allah's command took the people by surprise, and Allah never seized a people except at the moment of their intoxication, their heedlessness and their ease; so do not be deceived about Allah, for none are deceived about Allah except the defiantly disobedient. That warning stands directly before the verse of sovereignty. Because the Hour comes suddenly, the verdict of 22:56 is not something to wait and see about. It is something to prepare for while the preparing is still possible.",
            "bn": "২২:৫৫ আয়াতের বাগতাতান, অর্থাৎ হঠাৎ, শব্দের ব্যাখ্যায় ইবন কাসীর কাতাদার কথা আনেন: আল্লাহর আদেশ লোকদের উপর আচমকা এসে পড়েছিল। আল্লাহ কোনো জাতিকে কখনো পাকড়াও করেননি, যখন তারা মত্ত, উদাসীন আর আরাম-আয়েশে ডুবে ছিল তখন ছাড়া। তাই আল্লাহর ব্যাপারে ধোঁকায় পড়বেন না, কারণ আল্লাহর ব্যাপারে ধোঁকায় পড়ে কেবল নাফরমান লোকেরাই। এই সতর্কবাণীর ঠিক পরেই রাজত্বের আয়াত। কিয়ামাত হঠাৎ আসে বলেই ২২:৫৬ আয়াতের রায় দেখি-কী-হয় বলে অপেক্ষা করার বিষয় নয়। প্রস্তুতির সুযোগ যতক্ষণ আছে, ততক্ষণ এর জন্য প্রস্তুত হওয়ার বিষয়।"
          },
          {
            "en": "As-Sa'di, on 22:55, describes the moment the doubt ends. When the Hour comes, those who disbelieved will know that they were liars; they will regret where regret is of no use, despair of every good, and wish they had believed in the Messenger and taken a path with him. Then he adds: in this is a warning to them against persisting in their doubt and their fabrication. The passage, in other words, speaks to the doubter while the doubt can still be left.",
            "bn": "২২:৫৫ আয়াতের ব্যাখ্যায় সা'দী সেই মুহূর্তের বর্ণনা দেন, যখন সন্দেহ শেষ হয়। কিয়ামাত এলে কাফিররা জানবে যে তারা মিথ্যাবাদী ছিল। তারা আফসোস করবে, যখন আফসোসে আর কোনো লাভ নেই। সব কল্যাণ থেকে নিরাশ হবে, আর কামনা করবে, যদি রাসূলের উপর ঈমান আনত আর তাঁর সঙ্গে পথ ধরত! তারপর তিনি যোগ করেন: এতে তাদের জন্য সতর্কবাণী আছে, যেন তারা নিজেদের সন্দেহ আর মিথ্যা রটনায় অটল না থাকে। অর্থাৎ সন্দেহ ছেড়ে আসার সুযোগ যতক্ষণ আছে, ধারাটা ততক্ষণ সন্দেহকারীকেই সম্বোধন করছে।"
          },
          {
            "en": "One thing should be said plainly. The verse describes what the text describes: a verdict on that Day, given by Allah between those who believed and those who denied, and, in al-Qurtubi's possibility, a verdict that came at Badr. It licenses nothing against any living person or community. The ruling it speaks of belongs to the One whose sovereignty it announces, and it hands no reader a verdict to pass on anyone else. What it asks of the reader is narrower and harder: to check whether his own heart, words and deeds agree.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি কেবল তা-ই বর্ণনা করে, যা এর ভাষায় আছে: সেদিন আল্লাহর দেওয়া রায়, যারা ঈমান এনেছে আর যারা অস্বীকার করেছে তাদের মাঝে। আর কুরতুবীর প্রস্তাবিত সম্ভাবনায়, বদরের দিনে আসা এক রায়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। যে রায়ের কথা এখানে, তা সেই সত্তার, যাঁর রাজত্বের ঘোষণা আয়াতটি দিচ্ছে। অন্য কারও উপর রায় দেওয়ার ভার কোনো পাঠকের হাতে এটি তুলে দেয় না। পাঠকের কাছে এর দাবি আরও সংকীর্ণ, আরও কঠিন: নিজের অন্তর, কথা আর কাজ পরস্পরের সঙ্গে মেলে কি না, তা যাচাই করা।"
          }
        ]
      }
    ]
  },
  "22:58": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs, One Line",
          "bn": "দুই ক্রিয়া, এক লাইন"
        },
        "p": [
          {
            "en": "Wa'lladhīna hājarū fī sabīli-llāhi thumma qutilū aw mātū: and those who emigrated in the cause of Allah, then were killed or died. At-Tabari reads the opening as those who parted from their homelands and their clans, leaving all of that for the pleasure of Allah, His obedience, and the struggle against His enemies, then were killed or died while in that very state. Everything in the verse turns on the small word that joins the two verbs: killed, or died.",
            "bn": "ওয়াল্লাযীনা হা-জারূ ফী সাবীলিল্লা-হি ছুম্মা কুতিলূ আও মা-তূ: আর যারা আল্লাহর পথে হিজরাত করেছে, অতঃপর নিহত হয়েছে কিংবা মারা গেছে। তাবারী আয়াতের শুরুটা এভাবে পড়েন, যারা নিজেদের দেশ ও গোত্র ছেড়ে দিয়েছে, আল্লাহর সন্তুষ্টি, তাঁর আনুগত্য আর তাঁর শত্রুদের বিরুদ্ধে জিহাদের জন্য সে সব ত্যাগ করেছে, তারপর সেই অবস্থাতেই নিহত হয়েছে বা মারা গেছে। গোটা আয়াতের ভার ছোট্ট একটি শব্দের ওপর, যা দুই ক্রিয়াকে জোড়া দেয়: নিহত, অথবা মৃত।"
          },
          {
            "en": "The whole weight rests on that or. Ibn Kathir spells it out: then they are killed, meaning in Jihad, or they die, meaning they pass away without being involved in any fighting. Al-Muyassar keeps the same two doors open: whoever among them was killed while fighting the disbelievers, and whoever died without fighting. The verse will not let the second man's death be counted as a smaller thing than the first man's.",
            "bn": "গোটা ভার ওই 'অথবা'-এর ওপর। ইবন কাসীর খুলে বলেন, অতঃপর নিহত হয়েছে মানে জিহাদে, কিংবা মারা গেছে মানে কোনো যুদ্ধ ছাড়াই স্বাভাবিকভাবে মৃত্যুবরণ করেছে। মুয়াসসারও একই দুটি দরজা খোলা রাখেন: তাদের মধ্যে যে কাফিরদের সঙ্গে যুদ্ধ করতে গিয়ে নিহত হয়েছে, আর যে যুদ্ধ ছাড়াই মারা গেছে। আয়াতটি দ্বিতীয় জনের মৃত্যুকে প্রথম জনের চেয়ে ছোট করে গুনতে রাজি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Leaving Costs",
          "bn": "যা ছেড়ে আসতে হয়"
        },
        "p": [
          {
            "en": "Before either death, there is the leaving. Ibn Kathir describes it as leaving behind homelands, families and friends, leaving his own country for the sake of Allah and His Messenger to support His religion. As-Sa'di calls the whole verse a great glad tiding for the believer who emigrated in Allah's cause, who went out from his home, his homeland, his children and his wealth, seeking the Face of Allah and the victory of His religion.",
            "bn": "দুই মৃত্যুর আগে আছে সেই বেরিয়ে পড়া। ইবন কাসীর একে বর্ণনা করেন এভাবে, দেশ, পরিবার আর বন্ধুদের পেছনে ফেলে আসা, আল্লাহ ও তাঁর রাসূল ﷺ-এর জন্য এবং তাঁর দ্বীনকে সাহায্য করতে নিজের দেশ ছেড়ে বেরিয়ে যাওয়া। সাদী গোটা আয়াতটিকে বলেন এক বিরাট সুসংবাদ সেই মানুষের জন্য, যে আল্লাহর পথে হিজরাত করেছে, আল্লাহর সন্তুষ্টি আর তাঁর দ্বীনের জয়ের আশায় ঘর, দেশ, সন্তান আর সম্পদ ছেড়ে বেরিয়ে গেছে।"
          },
          {
            "en": "Al-Baghawi puts the same act in plain words: they parted from their homelands and their tribes in obedience to Allah and in seeking His pleasure. Notice that the setting-out itself is the deed being weighed. Before a single blow is struck, before a single day of the journey has passed, the leaving is already written on the record. It is the act the believer can actually choose, and Allah has fixed His promise to it.",
            "bn": "বাগাভী একই কাজটিকে সোজা কথায় রাখেন: তারা আল্লাহর আনুগত্যে আর তাঁর সন্তুষ্টির খোঁজে নিজেদের দেশ ও গোত্র ছেড়ে এসেছে। খেয়াল করুন, বেরিয়ে পড়াটাই এখানে ওজন করা হচ্ছে। একটি আঘাত পড়ার আগেই, যাত্রার একটি দিন পার হওয়ার আগেই, সেই ত্যাগটা খাতায় লেখা হয়ে গেছে। এ কাজটাই বান্দা সত্যিকারভাবে বেছে নিতে পারে, আর আল্লাহ তাঁর প্রতিশ্রুতি বেঁধে দিয়েছেন এর সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bed and the Battlefield",
          "bn": "বিছানা আর যুদ্ধক্ষেত্র"
        },
        "p": [
          {
            "en": "Now the two deaths, side by side. Ibn Kathir reads them as killed in Jihad, or dying a natural death, ḥatfa anfihi, passing away on his bed without any fighting. He anchors the reading in another verse, 4:100: and whoever leaves his home as an emigrant unto Allah and His Messenger, and death then overtakes him, his reward is surely incumbent upon Allah. The man whom plain death overtakes on the road is named in the Book beside the man struck down in battle.",
            "bn": "এবার দুই মৃত্যু, পাশাপাশি। ইবন কাসীর বলেন: হয় জিহাদে নিহত হওয়া, নয়তো স্বাভাবিক মৃত্যু, হাতফা আনফিহি, অর্থাৎ কোনো যুদ্ধ ছাড়াই বিছানায় মারা যাওয়া। এই ব্যাখ্যার ভিত্তি হিসেবে তিনি আনেন আরেক আয়াত, ৪:১০০: আর যে আল্লাহ ও তাঁর রাসূল ﷺ-এর দিকে হিজরত করে ঘর থেকে বের হয়, তারপর মৃত্যু তাকে পেয়ে বসে, তার প্রতিদান আল্লাহর জিম্মায় অবধারিত হয়ে যায়। পথে যাকে সাধারণ মৃত্যু এসে ধরে, আল্লাহর কিতাব তার নাম রেখেছে যুদ্ধে নিহত মানুষের পাশেই।"
          },
          {
            "en": "As-Sa'di states the equation directly: his reward has become due upon Allah, whether he died on his bed or was killed while striving in Allah's cause. The man who never reached the fighting, who took ill on the road and died in obscurity, is not left outside the promise. The verse was built precisely to hold him. His unfinished journey is not counted as a failed attempt.",
            "bn": "সাদী হিসাবটা সরাসরি বলে দেন: তার প্রতিদান আল্লাহর ওপর অবধারিত হয়ে গেছে, সে বিছানায় মরুক বা আল্লাহর পথে জিহাদ করতে গিয়ে নিহত হোক। যে মানুষ যুদ্ধ পর্যন্ত পৌঁছাতেই পারল না, পথের মধ্যে অসুস্থ হয়ে অখ্যাত অবস্থায় মারা গেল, সে প্রতিশ্রুতির বাইরে পড়ে থাকে না। আয়াতটি তো ঠিক তাকে ধরে রাখতেই গড়া। তার অসমাপ্ত যাত্রাকে ব্যর্থ যাত্রা বলে পড়া হয় না।"
          },
          {
            "en": "Ma'arif al-Qur'an sums the point for the ordinary reader: those who left hearth and home in the cause of Allah and were killed, or died a natural death, will most certainly be rewarded; and if they did not benefit from it in this world, their reward waits for them in the Hereafter. Nothing about the reward is made to depend on how the life happened to end.",
            "bn": "মাআরিফুল কুরআন সাধারণ পাঠকের জন্য কথাটা গুছিয়ে দেয়: যারা আল্লাহর পথে ঘরবাড়ি ছেড়ে এসেছে আর নিহত হয়েছে, কিংবা স্বাভাবিকভাবে মারা গেছে, তারা নিশ্চিতভাবেই প্রতিদান পাবে। দুনিয়াতে যদি তারা এর ফল না-ও পায়, আখিরাতে তাদের প্রতিদান অপেক্ষা করছে। জীবনটা শেষে কীভাবে ফুরাল, প্রতিদান তার উপর একটুও নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Companions Argued",
          "bn": "সাহাবিরা কেন তর্ক করলেন"
        },
        "p": [
          {
            "en": "At-Tabari reports an occasion for the verse. It came down, he says, about a group of the Companions of the Messenger of Allah ﷺ who differed over the ruling on one who dies in Allah's path: some said the killed among them and the one who died are equal, while others said the killed is the more excellent. So Allah sent this verse down to His Prophet ﷺ, teaching them that the one who dies in His cause and the one killed in it stand equal in the reward with Him.",
            "bn": "তাবারী আয়াতটির একটি শানে-নুযূল বর্ণনা করেন। তিনি বলেন, এটি নাজিল হয়েছিল রাসূলুল্লাহ ﷺ-এর একদল সাহাবির ব্যাপারে, যাঁরা আল্লাহর পথে মৃত্যুবরণকারীর বিধান নিয়ে মতভেদ করেছিলেন। কেউ বললেন, তাদের নিহত জন আর মৃত জন সমান; কেউ বললেন, নিহত জনই বেশি মর্যাদাবান। তখন আল্লাহ তাঁর নবী ﷺ-এর ওপর এ আয়াত নাজিল করেন, তাঁদের শেখাতে যে তাঁর পথে মৃত ও নিহত উভয়ে তাঁর কাছে প্রতিদানে সমান।"
          },
          {
            "en": "Al-Qurtubi names the occasion more closely. When Uthman ibn Maz'un (RA) and Abu Salama ibn Abd al-Asad (RA) died at Medina, some people said that a man killed in Allah's path is better than a man who died a natural death; so this verse came down making the two equal, and declaring that Allah provides all of them a good provision. He notes that the emigrants who died and were killed are singled out here as an honour raised above the rest of the dead.",
            "bn": "কুরতুবী উপলক্ষটা আরও নির্দিষ্ট করে বলেন। মদীনায় যখন উসমান ইবন মাযঊন (রাঃ) আর আবু সালামা ইবন আবদুল আসাদ (রাঃ) মারা গেলেন, তখন কিছু লোক বলল, আল্লাহর পথে নিহত মানুষ স্বাভাবিকভাবে মারা যাওয়া মানুষের চেয়ে উত্তম। তখন এই আয়াত নাজিল হয়ে দুজনকে সমান ঘোষণা করে, আর জানিয়ে দেয় যে আল্লাহ তাদের সবাইকেই উৎকৃষ্ট রিযক দেবেন। কুরতুবী আরও বলেন, হিজরতকারীদের মধ্যে যারা মারা গেছেন বা নিহত হয়েছেন, তাঁদের এখানে আলাদা করে উল্লেখ করা হয়েছে বাকি মৃতদের চেয়ে বাড়তি সম্মান দিতে।"
          },
          {
            "en": "Al-Qurtubi keeps the disagreement open rather than closing it. The apparent sense of the Shariah, he says, shows the killed has a special merit, and he cites the Prophet's ﷺ answer, when asked which struggle is best, that it is the one whose blood is shed and whose horse is hamstrung. Yet others held the two fully equal, arguing from this very verse and from 4:100. The verse settles that both are within the promise; it does not erase every difference of rank between them.",
            "bn": "কুরতুবী মতভেদটা মীমাংসা না করে খোলা রাখেন। তিনি বলেন, শরীয়তের বাহ্যিক দিক থেকে বোঝা যায়, নিহত ব্যক্তির আলাদা একটা মর্যাদা আছে। এর পক্ষে তিনি নবী ﷺ-এর একটি জবাব উদ্ধৃত করেন: কোন জিহাদ সবচেয়ে উত্তম, জিজ্ঞেস করা হলে তিনি বলেছিলেন, যাতে নিজের রক্ত ঝরে আর ঘোড়ার পা কেটে ফেলা হয়। তবু অন্য আলিমরা দুজনকে পুরোপুরি সমান মনে করেছেন, আর দলীল নিয়েছেন এই আয়াত ও ৪:১০০ থেকে। আয়াত এটুকু মীমাংসা করে দেয় যে দুজনই প্রতিশ্রুতির ভেতরে আছেন; তবে তাঁদের মধ্যে মর্যাদার সব পার্থক্য মুছে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Good Provision",
          "bn": "উৎকৃষ্ট রিযক"
        },
        "p": [
          {
            "en": "Rizqan ḥasanan: a good provision. At-Tabari reads the good as the generous, the noble, and the good provision itself as the abundant reward. Ibn Kathir gives it as Allah granting them, from His bounty and His provision in Paradise, that which will bring joy to their eyes. The word is not vague comfort; the commentators fill it with a definite thing, the reward of the Garden.",
            "bn": "রিযক়ান হাসানান: উৎকৃষ্ট রিযক। তাবারী 'হাসান' শব্দের অর্থ নেন সম্মানজনক, মহৎ, আর উৎকৃষ্ট রিযক বলতে বোঝেন প্রচুর প্রতিদান। ইবন কাসীরের ব্যাখ্যা: আল্লাহ নিজের অনুগ্রহ আর জান্নাতের রিযক থেকে তাদের এমন কিছু দেবেন, যাতে তাদের চোখ জুড়িয়ে যায়। শব্দটা কোনো ঝাপসা সান্ত্বনা নয়; তাফসীরকারেরা এর ভেতরে রাখেন একটি নির্দিষ্ট জিনিস, জান্নাতের প্রতিদান।"
          },
          {
            "en": "As-Sa'di locates the provision in two stages. There is the good provision in the Barzakh, the interval after death, and then on the Day of Resurrection by entering the Paradise that gathers rest and fragrance, goodness and kindness, and the delight of both heart and body. Al-Muyassar names it as the Paradise and its bliss that neither is cut off nor passes away. The promised provision is not thin; it is the fullest thing there is.",
            "bn": "সাদী এই রিযককে দুই ধাপে দেখান। প্রথমে বারযাখে, অর্থাৎ মৃত্যুর পরের মধ্যবর্তী জীবনে, উৎকৃষ্ট রিযক। তারপর কিয়ামতের দিন জান্নাতে প্রবেশ, যেখানে একসঙ্গে মেলে প্রশান্তি আর সুবাস, কল্যাণ আর অনুগ্রহ, আর অন্তর ও দেহ দুয়েরই আনন্দ। মুয়াসসার বলেন, এ হলো জান্নাত আর তার নিয়ামত, যা কখনো ফুরায় না, কখনো শেষ হয় না। প্রতিশ্রুত রিযক তাই সামান্য কিছু নয়; এর চেয়ে পূর্ণ আর কিছু নেই।"
          },
          {
            "en": "Al-Baghawi adds a further reading: it is said that this good provision is what another verse names, they are rather alive with their Lord, being provided for (3:169). If that is the sense, then for the slain the provision has already begun; it is not held back for a distant Day alone. The dead of Allah's road are eating at His table now.",
            "bn": "বাগাভী আরও একটি ব্যাখ্যা যোগ করেন: কেউ কেউ বলেছেন, এই উৎকৃষ্ট রিযক সেটাই, যার কথা আরেক আয়াতে আছে: বরং তারা তাদের রবের কাছে জীবিত, তাদের রিযক দেওয়া হচ্ছে (৩:১৬৯)। অর্থ যদি এটাই হয়, তবে নিহতদের রিযক এখনই শুরু হয়ে গেছে, শুধু দূরের কোনো দিনের জন্য তোলা নেই। আল্লাহর পথের মৃতরা এখনই তাঁর দস্তরখান থেকে খাচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "She Died at the Journey's End",
          "bn": "যাত্রার শেষে তাঁর মৃত্যু"
        },
        "p": [
          {
            "en": "For the point that the one who merely dies is included, al-Qurtubi reaches for a sound narration, the hadith of Umm Haram (RA). Bukhari records from Anas (RA) that the Messenger of Allah ﷺ used to visit Umm Haram bint Milhan, wife of Ubada ibn as-Samit (RA). Once he slept in her house and woke smiling. He told her he had been shown people of his community as fighters in Allah's cause riding upon this sea, like kings upon thrones.",
            "bn": "যে নিহত হয় না, শুধু মারা যায়, সেও যে এর ভেতরে আছে, তা দেখাতে কুরতুবী একটি সহীহ বর্ণনা আনেন: উম্মে হারাম (রাঃ)-এর হাদিস। বুখারী আনাস (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ উম্মে হারাম বিনতে মিলহান (রাঃ)-এর বাড়িতে যেতেন। তিনি ছিলেন উবাদা ইবন সামিত (রাঃ)-এর স্ত্রী। একদিন নবী ﷺ তাঁর ঘরে ঘুমালেন, তারপর হাসতে হাসতে জেগে উঠলেন। তিনি জানালেন, তাঁকে তাঁর উম্মতের কিছু মানুষ দেখানো হয়েছে, যারা আল্লাহর পথের যোদ্ধা হয়ে এই সমুদ্রে চড়ে যাচ্ছে, যেন সিংহাসনে বসা রাজা।"
          },
          {
            "en": "She asked him to pray that Allah make her one of them, and he prayed for her; then he told her, You are among the first ones. Bukhari's narration closes: she sailed the sea in the time of Mu'awiya (RA), and when she came out of the sea and dismounted, she fell from her riding animal and died. She was not killed in battle. She died on the way home, and the Prophet's ﷺ promise had already set her among the fighters. The report is Bukhari's, and it is sound.",
            "bn": "উম্মে হারাম অনুরোধ করলেন, নবী ﷺ যেন দোয়া করেন আল্লাহ তাঁকেও তাদের একজন করেন। নবী ﷺ তাঁর জন্য দোয়া করলেন, তারপর বললেন, তুমি প্রথম দলের একজন। বুখারীর বর্ণনা শেষ হয় এভাবে: মুয়াবিয়া (রাঃ)-এর সময়ে তিনি সমুদ্রপথে অভিযানে যান, আর সমুদ্র পেরিয়ে নামার পর বাহন থেকে পড়ে গিয়ে মারা যান। তিনি যুদ্ধে নিহত হননি। মারা গেছেন ফেরার পথে, অথচ নবী ﷺ-এর প্রতিশ্রুতি আগেই তাঁকে যোদ্ধাদের কাতারে বসিয়ে দিয়েছিল। বর্ণনাটি বুখারীর, এবং তা সহীহ।"
          },
          {
            "en": "This is the verse walking on the ground. The promise did not wait for a sword; it did not require that death come the dramatic way. She set out for Allah's cause and died undramatically, thrown from a mount on solid land, and the word already given to her held. The manner of her death changed nothing about where she stood.",
            "bn": "এ যেন আয়াতটি মাটিতে নেমে হাঁটছে। প্রতিশ্রুতি তরবারির অপেক্ষা করেনি; মৃত্যু নাটকীয় পথে আসতে হবে, এমন শর্তও রাখেনি। তিনি আল্লাহর পথে বেরিয়েছিলেন আর মারা গেলেন অতি সাধারণভাবে, শক্ত মাটিতে বাহন থেকে ছিটকে পড়ে। তাঁকে আগে দেওয়া কথাটাই টিকে রইল। মৃত্যুর ধরন তাঁর অবস্থান নিয়ে কিছুই বদলায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Provider Behind the Promise",
          "bn": "প্রতিশ্রুতির পেছনে রিযকদাতা"
        },
        "p": [
          {
            "en": "Wa-inna-llaha lahuwa khayru r-rāziqīn: and indeed Allah, He is the best of providers. At-Tabari reads it as Allah being the best of those who spread His bounty over the people of His obedience and honour them. The closing clause answers a fear buried inside the whole act of emigration, the quiet worry that leaving home and wealth behind means walking into ruin.",
            "bn": "ওয়া ইন্নাল্লা-হা লাহুওয়া খাইরুর রা-যিক়ীন: আর নিশ্চয়ই আল্লাহ, তিনিই সর্বোত্তম রিযকদাতা। তাবারীর ব্যাখ্যায়, যারা আল্লাহর আনুগত্য করে, তাদের উপর নিজের অনুগ্রহ ছড়িয়ে দেওয়া আর তাদের সম্মানিত করায় আল্লাহই সবার সেরা। এই শেষ বাক্যটি হিজরতের ভেতরে লুকিয়ে থাকা এক ভয়ের জবাব দেয়। সেই চাপা দুশ্চিন্তা হলো, ঘর আর সম্পদ ফেলে গেলে বুঝি নিঃস্ব হয়ে যেতে হবে।"
          },
          {
            "en": "As-Sa'di raises a second sense of the good provision alongside the reward of the Garden. The emigrant's provision in this world, he says, is itself guaranteed, wide and good; so let nobody imagine that leaving his home and his property will end him in poverty and need, for his Provider is the best of providers. The fear is named, and then it is answered.",
            "bn": "সাদী জান্নাতের প্রতিদানের পাশাপাশি উৎকৃষ্ট রিযকের আরেকটি অর্থ তুলে ধরেন। তিনি বলেন, হিজরতকারীর দুনিয়ার রিযকও নিশ্চিত করা আছে, প্রশস্ত ও উত্তম; তাই কেউ যেন না ভাবে যে ঘর আর সম্পদ ছেড়ে এসেছে বলে সে গরিব আর মুখাপেক্ষী হয়ে পড়বে, কারণ যিনি তাকে রিযক দেন তিনিই সর্বোত্তম রিযকদাতা। ভয়টাকে নাম ধরে বলা হয়, তারপর তার জবাব দেওয়া হয়।"
          },
          {
            "en": "And it happened exactly so, as-Sa'di adds. The early emigrants left their homes, their children and their wealth to support the religion of Allah, and stayed only a little while before Allah opened the lands to them and gave them the upper hand, until they were among the wealthiest of people. The promise did not stay a distant hope; it proved itself within their own lifetimes.",
            "bn": "আর হয়েছেও ঠিক তাই, সাদী যোগ করেন। প্রথম যুগের হিজরতকারীরা আল্লাহর দ্বীনকে সাহায্য করতে ঘর, সন্তান আর সম্পদ ছেড়ে এসেছিলেন। অল্প কিছুদিন পরেই আল্লাহ তাঁদের সামনে দেশের পর দেশ খুলে দিলেন, তাঁদের হাতে কর্তৃত্ব দিলেন, শেষে তাঁরা উঠে এলেন মানুষের মধ্যে সবচেয়ে ধনীদের কাতারে। প্রতিশ্রুতি দূরের আশা হয়ে থাকেনি; তাঁদের নিজেদের জীবদ্দশাতেই তা সত্য প্রমাণিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road Already Counts",
          "bn": "পথই যেখানে গোনা হয়"
        },
        "p": [
          {
            "en": "The mercy in this verse is that it refuses to make the reward hostage to the manner of the death. A believer cannot choose whether he falls in battle or slips away in his sleep. That much is out of his hands. What he can choose is the road he sets out on, and it is to the setting-out that Allah has bound the promise.",
            "bn": "এ আয়াতের রহমত হলো, প্রতিদানকে এটি মৃত্যুর ধরনের হাতে জিম্মি করে রাখে না। বান্দা বেছে নিতে পারে না, সে যুদ্ধে শহীদ হবে নাকি ঘুমের মধ্যে চলে যাবে। সেটা তার হাতে নেই। সে বেছে নিতে পারে কেবল কোন পথে বেরোবে, আর আল্লাহ তাঁর প্রতিশ্রুতি বেঁধে দিয়েছেন সেই বেরিয়ে পড়ার সঙ্গেই।"
          },
          {
            "en": "So the weight is lifted off the ending and set on the intention and the leaving. 4:100 said it without hedging: once a man leaves his home as an emigrant to Allah and His Messenger and death overtakes him, his reward is surely incumbent upon Allah. For the believer who serves and then dies quietly, mid-task, his work unfinished, this verse was written. The ending he could not choose does not shrink what he was owed. The road counted.",
            "bn": "তাই ভারটা শেষ মুহূর্ত থেকে সরিয়ে রাখা হয় নিয়ত আর বেরিয়ে পড়ার উপর। ৪:১০০ কোনো রাখঢাক ছাড়াই বলে দিয়েছে: কেউ আল্লাহ ও তাঁর রাসূলের দিকে হিজরত করে ঘর ছাড়লে, তারপর মৃত্যু তাকে পেয়ে বসলে, তার প্রতিদান আল্লাহর জিম্মায় অবধারিত। যে বান্দা খেদমত করতে করতে কাজের মাঝপথে চুপচাপ মারা যায়, কাজটা অসমাপ্ত থেকে যায়, এ আয়াত তারই জন্য। যে শেষটা সে বেছে নিতে পারেনি, তা তার প্রাপ্য কমায় না। পথটাই গোনা হয়েছে।"
          }
        ]
      }
    ]
  },
  "22:60": {
    "sections": [
      {
        "h": {
          "en": "A Hinge Called Dhalika",
          "bn": "যালিকা: দুই কথার জোড়া"
        },
        "p": [
          {
            "en": "The verse opens with one word, dhalika, that is so, and then turns to a new subject. The two verses before it promised the emigrants who were killed or died on Allah's road a good provision and an entrance they will be pleased with. Al-Muyassar, al-Baghawi and al-Qurtubi all read dhalika as a seal on that: that is the matter We have related to you. Al-Qurtubi adds a note of grammar: the word is in the nominative case.",
            "bn": "আয়াতটি শুরু হয় একটি শব্দে, যালিকা, অর্থাৎ এ-ই হলো কথা। তারপরই প্রসঙ্গ বদলায়। আগের দুই আয়াতে ওয়াদা ছিল, যারা আল্লাহর পথে হিজরত করে নিহত হয়েছে বা মারা গেছে, তারা পাবে উত্তম রিযক আর এমন প্রবেশস্থল, যাতে তারা খুশি হবে। মুয়াসসার, বাগাভী ও কুরতুবী তিনজনই যালিকাকে সেই কথার সমাপ্তি হিসেবে পড়েন: এ-ই সেই বিষয়, যা আমি তোমাকে শুনিয়েছি। কুরতুবী ব্যাকরণটাও বলে দেন: শব্দটি রফা অবস্থায় আছে।"
          },
          {
            "en": "At-Tabari makes the hinge do more work. For him, dhalika means: this is for those who emigrated and were then killed or died, and they have, besides that, a further promise, that Allah will help them against the idolaters who wronged them and drove them from their homes. So the help named in this verse is, in his reading, an addition to the reward of the verses before, not a change of subject. That reward is told in its own place; here it is only the doorway.",
            "bn": "তাবারীর কাছে এই জোড়ার কাজ আরও বেশি। তাঁর ব্যাখ্যায় যালিকা মানে: এ হলো তাদের জন্য, যারা হিজরত করেছে, তারপর নিহত হয়েছে বা মারা গেছে। এর সঙ্গে তাদের জন্য আরেকটি ওয়াদাও আছে। যে মুশরিকরা তাদের উপর জুলুম করেছে আর ঘরবাড়ি থেকে বের করে দিয়েছে, তাদের বিরুদ্ধে আল্লাহ তাদের সাহায্য করবেন। অর্থাৎ তাবারীর পাঠে এ আয়াতের সাহায্যের কথা আগের আয়াতের প্রতিদানের সঙ্গে বাড়তি পাওনা, প্রসঙ্গ বদল নয়। সেই প্রতিদানের আলোচনা নিজ জায়গায় আছে। এখানে তা কেবল প্রবেশপথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Requital Wearing Punishment's Name",
          "bn": "বদলার গায়ে শাস্তির নাম"
        },
        "p": [
          {
            "en": "Then the new clause: wa-man 'aqaba bi-mithli ma 'uqiba bihi, and whoever penalises with the like of that with which he was penalised. Both verbs come from the root '-q-b, the word for punishment. Yet the first person did nothing that deserves the name. He was wronged, and he answered. Al-Baghawi says it directly: the first 'iqab here means jaza', a requital, and the phrase means he repaid the wrongdoer with the like of his wrong.",
            "bn": "এরপর নতুন বাক্য: ওয়া মান আকাবা বিমিসলি মা উকিবা বিহি, আর যে ব্যক্তি ঠিক ততটুকুই শাস্তি দেয়, যতটুকু তাকে দেওয়া হয়েছিল। দুটি ক্রিয়াই আইন-কাফ-বা ধাতু থেকে, যার অর্থ শাস্তি। অথচ প্রথম মানুষটি এমন কিছু করেনি যাকে শাস্তি বলা যায়। তার উপর জুলুম হয়েছিল, সে জবাব দিয়েছে। বাগাভী সোজা বলে দেন: এখানে প্রথম ইকাব মানে জাযা, অর্থাৎ বদলা। বাক্যের অর্থ, সে জালিমকে তার জুলুমের সমান প্রতিদান দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi explains why the Qur'an chose the harsher word anyway. The requital is called a punishment because the two acts are equal in their outward form. He sets it beside two other verses built the same way: the recompense of an evil is an evil like it (42:40), and whoever transgresses against you, transgress against him with the like of what he did to you (2:194). In each, the answer borrows the name of the wrong it answers, and in each, the like is what it is held to.",
            "bn": "কুরআন তবু কেন কড়া শব্দটাই বেছে নিল, কুরতুবী তার ব্যাখ্যা দেন। বাহ্যিক চেহারায় দুটি কাজ একই রকম, তাই বদলাকেও শাস্তি বলা হয়েছে। এর পাশে তিনি একই ধাঁচের আরও দুটি আয়াত রাখেন। মন্দের প্রতিফল তারই মতো মন্দ (৪২:৪০)। আর যে তোমাদের উপর বাড়াবাড়ি করে, তোমরাও তার উপর ততটুকু বাড়াবাড়ি করো, যতটুকু সে করেছে (২:১৯৪)। প্রতিটি জায়গায় জবাবটা যে অন্যায়ের জবাব, তারই নাম ধার করে। আর প্রতিটি জায়গায় জবাব বাঁধা থাকে সেই সমানের মধ্যে।"
          },
          {
            "en": "Who is the one answering? Al-Baghawi relays al-Hasan: he fought the idolaters as they had fought him. Ibn Jurayj, in at-Tabari, also reads the verse about the idolaters who wronged the Prophet ﷺ, and then adds a short second line: he said it concerns qisas as well, the law of equal retribution. So the clause is read about a community under attack and, alongside that, about the legal answer to an injury.",
            "bn": "জবাবদাতা কে? বাগাভী হাসানের কথা উদ্ধৃত করেন: মুশরিকরা যেভাবে তার সঙ্গে লড়েছে, সে-ও তাদের সঙ্গে সেভাবে লড়েছে। তাবারীর বর্ণনায় ইবন জুরাইজও আয়াতটি পড়েন সেই মুশরিকদের প্রসঙ্গে, যারা নবী ﷺ-এর উপর জুলুম করেছিল। তারপর ছোট্ট একটা কথা জুড়ে দেন: তিনি কিসাসের ব্যাপারেও এটা বলেছেন, অর্থাৎ সমান বদলার বিধানের ব্যাপারে। ফলে বাক্যটির এক পাঠ আক্রান্ত এক জামাআতকে নিয়ে, আর তার পাশাপাশি আরেক পাঠ আঘাতের আইনি জবাব নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Like, and No More",
          "bn": "সমান, এক চুলও বেশি নয়"
        },
        "p": [
          {
            "en": "Everything in the permission hangs on one word, mithl, the like. Al-Muyassar puts the rule in plain terms: whoever is attacked and wronged has been given leave to meet the offender with the like of his deed, and there is no blame on him. As-Sa'di uses almost the same words. It is permissible for the injured party to answer the one who injured him with the like of his injury, and if he does so, there is no way against him and he is not to be reproached.",
            "bn": "পুরো অনুমতিটা ঝুলে আছে একটি শব্দে: মিসল, অর্থাৎ সমান। মুয়াসসার নিয়মটা সাদা ভাষায় বলেন। যার উপর হামলা হয়েছে, জুলুম হয়েছে, তাকে অনুমতি দেওয়া হয়েছে অপরাধীর কাজের সমান জবাব দিতে, আর এতে তার কোনো দোষ নেই। সা'দীও প্রায় একই কথা বলেন। যার ক্ষতি করা হয়েছে, সে ক্ষতিকারীকে তার ক্ষতির সমান জবাব দিতে পারে। এমন করলে তার বিরুদ্ধে কোনো অভিযোগের পথ থাকে না, তাকে তিরস্কারও করা যায় না।"
          },
          {
            "en": "Read the other way, the same word is a ceiling. The leave covers the like of what was done, and nothing in the clause reaches past it. Ma'arif al-Qur'an describes the result: the one who retaliates serves a full measure of retribution, and that should place the two of them on even terms, as quits. The account is closed at that point. Whatever goes beyond the like is no longer an answer to the first wrong; it is a fresh wrong, and the verse has given it no cover.",
            "bn": "উল্টো দিক থেকে পড়লে এই একই শব্দ একটা সীমারেখা। অনুমতি কেবল যা করা হয়েছে তার সমানটুকুর জন্য, বাক্যের কোথাও এর বাইরের কিছু নেই। মাআরিফুল কুরআন ফলটা বর্ণনা করে। যে বদলা নেয়, সে পূর্ণ মাপে প্রতিশোধ নিয়েছে। এতে দুজন সমান সমান হয়ে যাওয়ার কথা, কারও কাছে কারও পাওনা আর থাকে না। হিসাব সেখানেই বন্ধ। সমানের বাইরে যা যায়, তা আর প্রথম অন্যায়ের জবাব থাকে না। সেটা নতুন এক অন্যায়, আর আয়াত তাকে কোনো আশ্রয় দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wronged After Taking His Due",
          "bn": "হক নেওয়ার পর আবার জুলুম"
        },
        "p": [
          {
            "en": "Then comes thumma bughiya 'alayhi, then he is wronged, from baghy, aggression that oversteps. Here the commentators part ways over what the then refers to. Al-Muyassar, as-Sa'di and Ma'arif al-Qur'an take it as a second wrong. The account was settled, and then the offender came back and attacked again; Ma'arif pictures him incensed at the retaliation. Al-Muyassar and as-Sa'di give the reason Allah sides with him: it is not allowed to wrong a man because he took his own due.",
            "bn": "এরপর আসে সুম্মা বুগিয়া আলাইহি, তারপর তার উপর জুলুম করা হয়। বাগই মানে সীমা ছাড়ানো আগ্রাসন। এখানে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়, 'তারপর' শব্দটি কোন ঘটনার দিকে ইশারা করছে তা নিয়ে। মুয়াসসার, সা'দী আর মাআরিফুল কুরআন একে দ্বিতীয় জুলুম হিসেবে পড়েন। হিসাব মিটে গিয়েছিল। তারপর অপরাধী ফিরে এসে আবার হামলা করল। মাআরিফের ছবিতে সে বদলা খেয়ে রাগে জ্বলছে। আল্লাহ কেন তার পক্ষে, মুয়াসসার ও সা'দী সে কারণও বলেন: নিজের হক আদায় করে নেওয়ার কারণে কারও উপর জুলুম করা জায়েজ নয়।"
          },
          {
            "en": "At-Tabari's text reads the then differently. In the occasion report he relays, bughiya 'alayhi is glossed as being attacked first, made to fight while he was unwilling. The aggression meant is the first, the thing that forced the answer. Al-Baghawi and al-Qurtubi read it as the wider wrong done to the believers. For al-Baghawi it was being driven from their homes until the idolaters forced the believers to leave their lands; for al-Qurtubi it was harsh words and being pushed out of the homeland.",
            "bn": "তাবারীর পাঠে 'তারপর' অন্য অর্থ বহন করে। তিনি শানে নুযূলের যে বর্ণনা আনেন, তাতে বুগিয়া আলাইহির ব্যাখ্যা হলো: তার বিরুদ্ধে আগে যুদ্ধ শুরু করা হয়েছে, অথচ সে লড়তে চায়নি। এখানে আগ্রাসনটা প্রথমটিই, যা তাকে জবাব দিতে বাধ্য করেছে। বাগাভী ও কুরতুবী একে পড়েন মুমিনদের উপর হওয়া বৃহত্তর জুলুম হিসেবে। বাগাভীর কাছে তা হলো ঘর থেকে বের করে দেওয়া। মুশরিকরা এমন অবস্থা তৈরি করেছিল যে মুমিনরা নিজেদের দেশ ছাড়তে বাধ্য হয়। কুরতুবীর কাছে তা কটু কথা আর জন্মভূমি থেকে উৎখাত করা।"
          },
          {
            "en": "The two readings are not resolved in the texts, and they need not be. On the first, the verse protects a man who has already been made whole and is struck again for it. On the second, it describes a believer who answered aggression he never wanted. Either way the help is promised to the wronged party, and either way whoever receives it has stayed inside the like. Neither reading turns the promise towards whoever goes first or goes further.",
            "bn": "তাফসীরগুলোতে এ দুই পাঠের মীমাংসা হয়নি, হওয়ার দরকারও নেই। প্রথম পাঠে আয়াত সেই মানুষকে রক্ষা করে, যার পাওনা মিটে গেছে, আর সেজন্যই যার উপর আবার আঘাত আসে। দ্বিতীয় পাঠে আয়াত এমন এক মুমিনের কথা বলে, যে না চাইতেই আসা আগ্রাসনের জবাব দিয়েছে। দুই পাঠেই সাহায্যের ওয়াদা মজলুমের জন্য। দুই পাঠেই যে সাহায্য পায়, সে সমানের সীমার ভেতরে থেকেছে। কোনো পাঠেই এ ওয়াদা তার দিকে যায় না, যে আগে হাত তোলে বা সীমা ছাড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Skirmish in the Sacred Month",
          "bn": "হারাম মাসের এক সংঘর্ষ"
        },
        "p": [
          {
            "en": "Several commentators record an occasion. Ibn Kathir says that Muqatil ibn Hayyan and Ibn Jurayj mentioned it was revealed about a small party of Companions who met a band of idolaters in the month of Muharram. The Muslims pleaded with them not to fight in the sacred month; the idolaters refused anything but fighting and wronged them. So the Muslims fought, and Allah gave them victory. Al-Baghawi gives the same account without a name and dates it to two nights before Muharram ended.",
            "bn": "কয়েকজন তাফসীরকার একটি শানে নুযূল উল্লেখ করেন। ইবন কাসীর বলেন, মুকাতিল ইবন হাইয়ান ও ইবন জুরাইজ জানিয়েছেন, আয়াতটি নাযিল হয় সাহাবীদের ছোট্ট এক দলকে নিয়ে। মুহাররম মাসে মুশরিকদের এক দলের সঙ্গে তাঁদের দেখা হয়। মুসলমানরা মিনতি করেন, হারাম মাসে যেন লড়াই না হয়। মুশরিকরা লড়াই ছাড়া আর কিছুতে রাজি হয়নি, তারা জুলুম করে বসে। তখন মুসলমানরা লড়েন, আর আল্লাহ তাঁদের বিজয় দেন। বাগাভী একই ঘটনা কারও নাম ছাড়া আনেন, আর তারিখ দেন মুহাররম শেষ হওয়ার দুই রাত আগে।"
          },
          {
            "en": "Al-Qurtubi gives it from Muqatil with more texture. The idolaters of Makkah told one another that the companions of Muhammad ﷺ dislike fighting in the sacred month, so charge them. The Muslims stood firm and were helped, but something stayed in their hearts over having fought in that month, and the verse came down. At-Tabari reports the same story but opens it with the words: some of them claimed. He gives it no name and no chain, after first quoting Ibn Jurayj's more general reading.",
            "bn": "কুরতুবী ঘটনাটি আনেন মুকাতিল থেকে, আরও খুঁটিনাটিসহ। মক্কার মুশরিকরা একে অপরকে বলল, মুহাম্মাদ ﷺ-এর সাথীরা হারাম মাসে লড়তে চায় না, কাজেই ওদের উপর হামলে পড়ো। মুসলমানরা অটল থাকলেন, আল্লাহ তাঁদের সাহায্য করলেন। তবু সেই মাসে লড়াই করা নিয়ে তাঁদের মনে খচখচানি রয়ে গেল, তখন আয়াতটি নাযিল হয়। তাবারীও একই কাহিনি আনেন, তবে শুরু করেন এ কথায়: তাঁদের কেউ কেউ দাবি করতেন। কারও নাম বা সনদ তিনি দেন না। তার আগে তিনি ইবন জুরাইজের আরও সাধারণ ব্যাখ্যাটি উদ্ধৃত করে নিয়েছেন।"
          },
          {
            "en": "That is the extent of what these sources hold. None of the commentaries fetched for this verse attaches a hadith to it, and none of them takes up whether this passage was revealed in Makkah or in Madinah. The occasion, then, is a report the mufassirs relay with varying confidence, and the verse's wording is general. It speaks of whoever answers a wrong with its like, which is how al-Muyassar and as-Sa'di explain it, as a rule about any person wronged.",
            "bn": "এই সূত্রগুলোতে এর বেশি কিছু নেই। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। এ অংশ মক্কায় নাযিল হয়েছে নাকি মদীনায়, সে প্রশ্নও কেউ তোলেননি। শানে নুযূলটি তাই এমন এক বর্ণনা, যা মুফাসসিররা ভিন্ন ভিন্ন মাত্রার আস্থায় উদ্ধৃত করেন। আর আয়াতের ভাষা সাধারণ। সে বলে, যে-ই অন্যায়ের সমান জবাব দেয়। মুয়াসসার ও সা'দী আয়াতটি এভাবেই ব্যাখ্যা করেন, যে কোনো মজলুম মানুষের ব্যাপারে এক নিয়ম হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Sworn to the Wronged",
          "bn": "মজলুমের জন্য কসমের ওয়াদা"
        },
        "p": [
          {
            "en": "La-yansurannahu Allah: Allah will surely help him. The verb carries the emphatic ending of an oath, and the same ending ran through the two promises before it, la-yarzuqannahum and la-yudkhilannahum. Al-Qurtubi names who was meant first: Allah will help Muhammad ﷺ and his companions, because the disbelievers had wronged them. Ma'arif al-Qur'an ties the promise back to an earlier verse of the surah, and indeed Allah is able to give them victory (22:39), and reads this verse as extending that help to the person wronged a second time.",
            "bn": "লাইয়ানসুরান্নাহুল্লাহ: আল্লাহ অবশ্যই তাকে সাহায্য করবেন। ক্রিয়াটির শেষে কসমের জোরালো রূপ। আগের দুই ওয়াদাতেও ছিল ঠিক এই রূপ: লাইয়ারযুকান্নাহুম আর লাইউদখিলান্নাহুম। প্রথমে কারা উদ্দেশ্য, কুরতুবী তা বলে দেন। আল্লাহ সাহায্য করবেন মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের, কারণ কাফিররা তাঁদের উপর জুলুম করেছিল। মাআরিফুল কুরআন ওয়াদাটিকে জুড়ে দেয় এই সূরারই আগের এক আয়াতের সঙ্গে: আর আল্লাহ অবশ্যই তাদের সাহায্য করতে সক্ষম (২২:৩৯)। তার পাঠে এ আয়াত সেই সাহায্যকে প্রসারিত করে দ্বিতীয়বার জুলুমের শিকার মানুষটির দিকেও।"
          },
          {
            "en": "As-Sa'di draws an inference from the promise that turns it gently against the urge to retaliate. If Allah helps the person who repaid a wrong with its like and was then wronged again, then the person who in the first place punished no one when he was wronged and injured is nearer still to that help. The promise covers the man who took his due. It reaches further, in as-Sa'di's reasoning, towards the man who did not take it at all.",
            "bn": "সা'দী এই ওয়াদা থেকে এক সিদ্ধান্ত টানেন, যা নরমভাবে বদলার ঝোঁকের বিপরীতে দাঁড়ায়। যে সমান বদলা নিয়েছে, তারপর আবার জুলুমের শিকার হয়েছে, আল্লাহ যদি তাকে সাহায্য করেন, তবে যে শুরু থেকেই জুলুম ও আঘাতের পরও কাউকে শাস্তি দেয়নি, সাহায্য তার আরও কাছে। হক আদায় করে নেওয়া মানুষটিও ওয়াদার ভেতরে আছে। কিন্তু সা'দীর যুক্তিতে ওয়াদা আরও বেশি করে পৌঁছায় তার কাছে, যে হকটা আদৌ আদায় করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Ends on Pardon",
          "bn": "শেষ কথা কেন মাফ"
        },
        "p": [
          {
            "en": "Inna Allaha la-'afuwwun ghafur: indeed Allah is Pardoning, Forgiving. A verse about answering a wrong closes on two names of mercy, and the commentators explain the pairing in different ways. At-Tabari applies both names to the person who answered. Allah is the possessor of pardon and overlooking for whoever took redress from the man who wronged him, after being wronged; and forgiving for what he did to the man who began the wrong, the like of what was done to him, not punishing him for it.",
            "bn": "ইন্নাল্লাহা লাআফুউউন গাফূর: নিশ্চয়ই আল্লাহ মাফকারী, ক্ষমাশীল। অন্যায়ের জবাব নিয়ে যে আয়াত, তার শেষে রহমতের দুটি নাম। এই জোড়ার ব্যাখ্যা তাফসীরকাররা দেন ভিন্ন ভিন্নভাবে। তাবারী দুটি নামই প্রয়োগ করেন জবাবদাতার উপর। যে জুলুমের শিকার হয়ে জালিমের কাছ থেকে প্রতিকার নিয়েছে, আল্লাহ তার প্রতি মাফ ও উদারতার মালিক। আর যে প্রথম জুলুম শুরু করেছিল, তার সঙ্গে সে যা করেছে, অর্থাৎ নিজের সঙ্গে যা হয়েছিল তার সমান, তা আল্লাহ ক্ষমা করেন, এর জন্য তাকে শাস্তি দেন না।"
          },
          {
            "en": "Al-Qurtubi ties the names to the occasion. Allah pardoned the believers their sins and their fighting in the sacred month, and covered it. Al-Baghawi keeps it wider: He pardoned the believers' misdeeds and forgave their sins. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, sees a worry being answered. The Qur'an elsewhere prefers pardon, so a reader might think the retaliator loses Allah's support. The closing names remove that doubt: Allah will not punish him for this lapse, and will help him if wronged again.",
            "bn": "কুরতুবী নাম দুটিকে জুড়ে দেন শানে নুযূলের সঙ্গে। আল্লাহ মুমিনদের গুনাহ আর হারাম মাসে তাঁদের লড়াই মাফ করে দিয়েছেন, ঢেকে রেখেছেন। বাগাভী কথাটা রাখেন আরও ব্যাপক: তিনি মুমিনদের ভুলত্রুটি মাফ করেছেন, তাঁদের গুনাহ ক্ষমা করেছেন। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে এখানে এক দুশ্চিন্তার জবাব দেখে। কুরআন অন্যত্র মাফ করাকেই বেশি পছন্দ করে, তাই কেউ ভাবতে পারে, বদলা নিলে আল্লাহর সাহায্য হাতছাড়া হবে। শেষের নাম দুটি সেই সংশয় দূর করে। এই ত্রুটির জন্য আল্লাহ তাকে শাস্তি দেবেন না, আবার জুলুম হলে তাকে সাহায্যও করবেন।"
          },
          {
            "en": "As-Sa'di reads the names as a call to the wronged themselves. Pardon and forgiveness are Allah's settled attribute, and His dealing with His servants at every moment. So, he says, you who are wronged and injured ought to pardon, overlook and forgive, so that Allah may treat you as you treat His servants, and he cites 42:40: whoever pardons and makes peace, his reward is with Allah. Al-Muyassar gives the general sense, that He does not hasten punishment on sinners but forgives them.",
            "bn": "সা'দী নাম দুটিকে পড়েন খোদ মজলুমদের প্রতি এক আহ্বান হিসেবে। মাফ আর ক্ষমা আল্লাহর স্থায়ী গুণ, প্রতিটি মুহূর্তে বান্দাদের সঙ্গে এটাই তাঁর আচরণ। তাই তিনি বলেন, হে জুলুম ও আঘাতের শিকার মানুষেরা, তোমাদের উচিত মাফ করা, এড়িয়ে যাওয়া, ক্ষমা করা। তাহলে তোমরা তাঁর বান্দাদের সঙ্গে যেমন আচরণ করো, আল্লাহও তোমাদের সঙ্গে তেমন করবেন। এর সমর্থনে তিনি আনেন ৪২:৪০: যে মাফ করে ও সংশোধন করে, তার প্রতিদান আল্লাহর জিম্মায়। মুয়াসসার দেন সাধারণ অর্থ। গুনাহগারদের তিনি তাড়াহুড়ো করে শাস্তি দেন না, বরং ক্ষমা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ceiling, and a Higher Door",
          "bn": "এক সীমা, আর উঁচু এক দরজা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what its text describes: a party wronged, an answer held to the like, help promised against renewed aggression, and two names of pardon. It sets a limit on retaliation and praises pardon. It licenses nothing against any living person or community, and it gives no individual a warrant for private revenge. The commentators read the permission through the bound of equivalence, and as-Sa'di and Ma'arif al-Qur'an through the preference for pardon. To use it to justify going further is to read past its own words.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত বর্ণনা করে কেবল তা-ই, যা তার ভাষায় আছে: এক পক্ষ জুলুমের শিকার, তার জবাব সমানের মধ্যে বাঁধা, নতুন আগ্রাসনের বিরুদ্ধে সাহায্যের ওয়াদা, আর মাফের দুটি নাম। আয়াত বদলার উপর সীমা টেনে দেয় আর মাফ করার প্রশংসা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে সে কিছুরই অনুমতি দেয় না। কোনো ব্যক্তিকে নিজ হাতে প্রতিশোধ নেওয়ার ছাড়পত্রও দেয় না। তাফসীরকাররা অনুমতিটা পড়েন সমতার সীমা দিয়ে, আর সা'দী ও মাআরিফুল কুরআন পড়েন মাফের শ্রেষ্ঠত্ব দিয়ে। একে আরও এগিয়ে যাওয়ার অজুহাত বানানো মানে আয়াতের নিজের কথার বাইরে চলে যাওয়া।"
          },
          {
            "en": "The sources do not weigh the permitted answer the same way. Al-Muyassar and as-Sa'di say there is no blame on whoever takes his like. Ma'arif al-Qur'an, setting it beside 42:40, 42:43 and 2:237, which praise pardon and patience, calls it a departure from the course Allah prefers, which the closing names then cover. Both agree on the ceiling and on what lies above it. The next two verses turn to Him who makes night enter day, who hears and sees, and who alone is the Truth.",
            "bn": "অনুমোদিত জবাবকে সূত্রগুলো এক পাল্লায় মাপে না। মুয়াসসার ও সা'দী বলেন, যে সমান বদলা নেয়, তার কোনো দোষ নেই। মাআরিফুল কুরআন একে রাখে ৪২:৪০, ৪২:৪৩ ও ২:২৩৭ আয়াতের পাশে, যেগুলো মাফ আর সবরের প্রশংসা করে। তার মতে এ পথ আল্লাহর পছন্দের পথের উল্টো, আর শেষের নাম দুটি সেটুকু ঢেকে দেয়। সীমা কোথায় আর তার উপরে কী, এ নিয়ে দুই পক্ষই একমত। পরের দুই আয়াত চোখ ফেরায় তাঁর দিকে, যিনি রাতকে দিনে প্রবেশ করান, যিনি সব শোনেন, সব দেখেন, আর যিনি একাই সত্য।"
          },
          {
            "en": "For a reader, the verse is a measure to carry into small quarrels as much as large ones. A wrong may be answered, but only with its equal, and the equal is harder to keep than it sounds, because hurt always feels larger from the inside. Above that line the verse opens a higher door, the quality by which Allah Himself is described. The question it leaves is not whether I may answer, but whether I need to, and whether I can stop where the like ends.",
            "bn": "পাঠকের জন্য আয়াতটি এক মাপকাঠি, যা বড় বিবাদের মতো ছোট ঝগড়াতেও কাজে লাগে। অন্যায়ের জবাব দেওয়া যায়, তবে কেবল তার সমান দিয়ে। আর এই সমান ধরে রাখা যত সহজ শোনায়, আসলে তত সহজ নয়। ভেতর থেকে আঘাত সবসময় বড় মনে হয়। সেই রেখার উপরে আয়াত খুলে দেয় আরও উঁচু এক দরজা, যে গুণে আল্লাহ নিজেকে পরিচয় দিয়েছেন। আয়াত যে প্রশ্ন রেখে যায়, তা এই নয় যে আমি জবাব দিতে পারি কি না। প্রশ্ন হলো, জবাব দেওয়া আদৌ দরকার কি না, আর সমান যেখানে শেষ, সেখানে আমি থামতে পারি কি না।"
          }
        ]
      }
    ]
  },
  "22:61": {
    "sections": [
      {
        "h": {
          "en": "Two Reasons Under One Bi",
          "bn": "এক বি-এর নিচে দুই কারণ"
        },
        "p": [
          {
            "en": "Dhalika bi-anna Allaha: that is because Allah. The verse opens on a pointer and a reason. Dhalika, that, looks back at something already said; bi-anna, because, gives what it rests on. The verse before it, 22:60, ended with a promise that Allah will surely help the one who is wronged, and closed on two names of pardon. It stops to explain, and it draws the explanation from the sky over every reader's head and from Allah's own names.",
            "bn": "যালিকা বিআন্নাল্লাহ: এটা এজন্য যে আল্লাহ। আয়াতের শুরুতে একটি ইশারা, তারপর একটি কারণ। যালিকা মানে 'ওটা', আগে বলা কোনো কথার দিকে সে ফিরে তাকায়। বিআন্না মানে 'এজন্য যে', সেই কথা কিসের উপর দাঁড়িয়ে আছে তা জানায়। আগের আয়াত ২২:৬০ শেষ হয়েছে এক ওয়াদায়: যার উপর জুলুম হয়, আল্লাহ অবশ্যই তাকে সাহায্য করবেন। তার পরে এসেছে মাফের দুটি নাম। সে থেমে ব্যাখ্যা দেয়। আর সেই ব্যাখ্যা নেয় প্রত্যেক পাঠকের মাথার উপরের আকাশ থেকে, আর আল্লাহর নিজের নাম থেকে।"
          },
          {
            "en": "The one particle bi governs two clauses, joined by wa-anna: because Allah makes the night enter the day and the day enter the night, and because Allah is Hearing, Seeing. So the pair of names at the end is not a refrain added after the point is made. It is the second half of the reason. The next verse, 22:62, opens the same way, dhalika bi-anna Allaha huwa al-haqq, that is because Allah is the Truth, and the passage then turns to rain and green earth in 22:63.",
            "bn": "একটিমাত্র বি অব্যয় দুটি বাক্যাংশকে ধরে রেখেছে, আর দুটিকে জুড়েছে ওয়া আন্না। এক, আল্লাহ রাতকে দিনের ভেতর আর দিনকে রাতের ভেতর ঢুকিয়ে দেন। দুই, আল্লাহ সব শোনেন, সব দেখেন। তাই শেষের নাম দুটি কথা শেষ হওয়ার পরে জুড়ে দেওয়া কোনো ধুয়া নয়। এগুলো কারণেরই দ্বিতীয় অর্ধেক। পরের আয়াত ২২:৬২ শুরু হয় ঠিক এভাবেই, যালিকা বিআন্নাল্লাহা হুয়াল হাক্ক: এটা এজন্য যে আল্লাহই সত্য। তারপর ২২:৬৩ আয়াতে প্রসঙ্গ চলে যায় বৃষ্টি আর সবুজ হয়ে ওঠা মাটির দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pointer Looks Back To",
          "bn": "ইশারাটা কোথায় গিয়ে থামে"
        },
        "p": [
          {
            "en": "At-Tabari reads dhalika as the help itself. Allah, he paraphrases, is saying: this help that I give the one who was wronged, against the one who wronged him, I give because I am able to do whatever I will. Then he draws a line from the hours of the clock to history. By the very power that does this, he writes, Allah helps Muhammad ﷺ and his companions against those who wronged them and drove them out of their homes and their wealth. Al-Baghawi says only: that help, from Allah who is able to do what He wills.",
            "bn": "তাবারী যালিকাকে পড়েন খোদ সাহায্য হিসেবে। তাঁর ভাষ্যে আল্লাহ যেন বলছেন: যার উপর বাড়াবাড়ি হয়েছে, বাড়াবাড়িকারীর বিরুদ্ধে তাকে আমি যে সাহায্য করি, তা এজন্য যে আমি যা চাই তা-ই করতে সক্ষম। তারপর তিনি ঘণ্টার হিসাব থেকে ইতিহাস পর্যন্ত একটা রেখা টানেন। যে কুদরত দিয়ে এটা ঘটে, সেই কুদরত দিয়েই আল্লাহ মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের সাহায্য করেন তাদের বিরুদ্ধে, যারা তাঁদের উপর বাড়াবাড়ি করেছিল আর তাঁদের ঘরবাড়ি ও সম্পদ থেকে বের করে দিয়েছিল। বাগাভী শুধু এটুকু বলেন: ওই সাহায্য, সেই আল্লাহর পক্ষ থেকে, যিনি যা চান তা-ই করতে পারেন।"
          },
          {
            "en": "Al-Qurtubi keeps the same pointer and states the argument as a condition. That which I have related to you, the help of the wronged, rests on My being the One who makes the night enter the day, and no one is able to do what I am able to do. In his words: whoever is able to do this is able to help His servant. For the meaning of the merging itself he sends the reader back to his commentary on Al 'Imran, the sura where the same words occur, at 3:27.",
            "bn": "কুরতুবীও ইশারাটাকে একই জায়গায় রাখেন, তবে যুক্তিটা দেন শর্তের আকারে। আল্লাহর ভাষায় তিনি বলেন: মজলুমকে সাহায্যের যে কথা তোমাকে শোনালাম, তার ভিত্তি হলো, আমিই সেই সত্তা যিনি রাতকে দিনের ভেতর ঢুকিয়ে দেন। আমি যা পারি, অন্য কেউ তা পারে না। তাঁর নিজের কথায়: যে এটা করতে পারে, সে নিজের বান্দাকে সাহায্যও করতে পারে। রাতকে দিনে ঢোকানোর অর্থ কী, সেটা জানতে তিনি পাঠককে পাঠিয়ে দেন সূরা আলে ইমরানের আলোচনায়। এই একই শব্দগুলো সেখানে এসেছে ৩:২৭ আয়াতে।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di point dhalika somewhere else: at the rulings just laid down. For al-Muyassar, He who legislated those just rulings for you is the Truth, and is able to do what He wills. As-Sa'di calls the rulings good and just, and says their Legislator is excellent in His disposal, in what He decrees and how He manages it. Ibn Kathir does not gloss the pointer. He reads the verse as Allah drawing attention to His being the Creator who disposes His creation as He wills, and cites 3:26 and 3:27. The texts leave all three readings standing.",
            "bn": "মুয়াসসার ও সা'দী যালিকার ইশারা দেখেন অন্য দিকে: এইমাত্র দেওয়া বিধানগুলোর দিকে। মুয়াসসারের ভাষায়, যিনি তোমাদের জন্য সেই ন্যায্য বিধানগুলো দিয়েছেন, তিনিই সত্য, আর যা চান তা করতে সক্ষম। সা'দী বিধানগুলোকে বলেন সুন্দর ও ন্যায্য। তাঁর মতে এর বিধানদাতা তাকদীর নির্ধারণে আর সবকিছুর ব্যবস্থাপনায় চমৎকারভাবে কাজ করেন। ইবন কাসীর ইশারাটার কোনো ব্যাখ্যা দেন না। তিনি আয়াতটিকে পড়েন এভাবে: আল্লাহ মনে করিয়ে দিচ্ছেন যে তিনিই স্রষ্টা, নিজের সৃষ্টিকে যেভাবে ইচ্ছা পরিচালনা করেন। সঙ্গে আনেন ৩:২৬ ও ৩:২৭। তাফসীরগুলো তিনটি পাঠকেই দাঁড়িয়ে থাকতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hours Passed Across the Line",
          "bn": "সীমানা পেরিয়ে যাওয়া ঘণ্টা"
        },
        "p": [
          {
            "en": "Yuliju al-layla fi an-nahar: He makes the night enter the day. The verb is from the root w-l-j, to go in, and Ibn Kathir glosses the merging with a plain word, idkhal, putting in: putting some of this into that, and some of that into this. At-Tabari makes the picture exact. What is lost from the hours of the night He puts into the hours of the day, so whatever this one loses, that one gains. The same runs the other way, from the day into the night.",
            "bn": "ইউলিজুল লাইলা ফিন নাহার: তিনি রাতকে দিনের ভেতর ঢুকিয়ে দেন। ক্রিয়াটি এসেছে ও-ল-জ ধাতু থেকে, যার অর্থ ভেতরে ঢোকা। ইবন কাসীর এই ঢোকানোর ব্যাখ্যা দেন এক সাদামাটা শব্দে, ইদখাল, অর্থাৎ ভেতরে পুরে দেওয়া। এর কিছুটা ওর ভেতরে, ওর কিছুটা এর ভেতরে। তাবারী ছবিটা একেবারে মেপে দেখান। রাতের ঘণ্টা থেকে যা কমে, আল্লাহ তা দিনের ঘণ্টায় ঢুকিয়ে দেন। ফলে একটি যা হারায়, অন্যটি তা পায়। উল্টো দিকেও একই কথা, দিন থেকে রাতের ভেতর।"
          },
          {
            "en": "Al-Muyassar repeats at-Tabari's sentence almost word for word. Ibn Kathir then gives the reader something to check against the year: sometimes the night grows long and the day short, as in winter, and sometimes the day grows long and the night short, as in summer. None of these commentators goes further into how it happens. What interests them is what it shows, and at-Tabari, al-Muyassar and al-Baghawi each name that in one word, qudra, power. Among His power, they write, is that He makes the night enter the day.",
            "bn": "মুয়াসসার তাবারীর বাক্যটিই প্রায় হুবহু আবার বলেন। ইবন কাসীর এরপর পাঠকের হাতে এমন কিছু দেন, যা বছরের সঙ্গে মিলিয়ে দেখা যায়। কখনো রাত লম্বা হয়, দিন ছোট, যেমন শীতকালে। কখনো দিন লম্বা হয়, রাত ছোট, যেমন গ্রীষ্মকালে। এটা কীভাবে ঘটে, সে আলোচনায় এই তাফসীরকারদের কেউ যান না। তাঁদের আগ্রহ এটা কী দেখিয়ে দেয় তাতে। তাবারী, মুয়াসসার ও বাগাভী তিনজনই সেটার নাম দেন এক শব্দে: কুদরত, ক্ষমতা। তাঁরা লেখেন, তাঁর কুদরতেরই একটি নিদর্শন হলো, তিনি রাতকে দিনের ভেতর ঢুকিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seasons Counted Among Gifts",
          "bn": "নিয়ামতের তালিকায় ঋতু"
        },
        "p": [
          {
            "en": "As-Sa'di describes the same exchange in two movements. First the succession: He brings the night after the day, and the day after the night. Then the measure: He adds to one what He takes from the other, and then the reverse. From that, he says, follow the establishment of the seasons, the benefits of night and day, and the benefits of the sun and the moon. He counts these among the greatest of Allah's blessings on His servants, and among the necessities they cannot live without.",
            "bn": "সা'দী একই অদলবদলকে দেখান দুই ধাপে। প্রথমে পালাক্রম: তিনি দিনের পরে রাত আনেন, রাতের পরে দিন। তারপর মাপ: একটি থেকে যা কমান, অন্যটিতে তা বাড়িয়ে দেন, পরে আবার উল্টোটা। তিনি বলেন, এর উপরই দাঁড়িয়ে আছে ঋতুর পালাবদল, রাত ও দিনের উপকার, আর সূর্য ও চাঁদের উপকার। এগুলোকে তিনি গণ্য করেন বান্দাদের প্রতি আল্লাহর সবচেয়ে বড় নিয়ামতের মধ্যে। তাঁর ভাষায়, এগুলো মানুষের জন্য এমন প্রয়োজন, যা ছাড়া তাদের চলে না।"
          },
          {
            "en": "The words of this clause, yuliju al-layla fi an-nahari wa-yuliju an-nahara fi al-layl, occur five times in the Qur'an. At 3:27 they address Allah directly, tulij, You make enter. At 22:61, 31:29, 35:13 and 57:6 they speak of Him. In 31:29 and 35:13 the next clause is the sun and the moon made subservient, each running for a set term, which is where as-Sa'di's own comment travels. In 57:6 the next clause is His knowing what lies in the breasts. Here the clause is followed by hearing and seeing.",
            "bn": "এই বাক্যাংশ, ইউলিজুল লাইলা ফিন নাহারি ওয়া ইউলিজুন নাহারা ফিল লাইল, কুরআনে এসেছে পাঁচবার। ৩:২৭ আয়াতে শব্দগুলো সরাসরি আল্লাহকে সম্বোধন করে: তুলিজু, তুমি ঢুকিয়ে দাও। ২২:৬১, ৩১:২৯, ৩৫:১৩ ও ৫৭:৬ আয়াতে বলা হয়েছে তাঁর সম্পর্কে। ৩১:২৯ ও ৩৫:১৩ আয়াতে এর পরের কথাটি হলো সূর্য ও চাঁদকে বশীভূত করে রাখা, প্রত্যেকে চলছে নির্দিষ্ট মেয়াদ পর্যন্ত। সা'দীর মন্তব্যও ঠিক সেদিকেই যায়। ৫৭:৬ আয়াতে পরের কথা হলো, অন্তরের ভেতরে যা আছে তিনি তা জানেন। আর এখানে বাক্যাংশটির পরে এসেছে শোনা ও দেখা।"
          },
          {
            "en": "So the commentators read the clause at two levels at once. On the surface it is the plainest fact of any day, there for anyone who has watched a winter evening come early. Underneath it is an argument, the one al-Qurtubi put as a condition. A person cannot watch the help promised in 22:60 arrive, but he can watch the hours move, and on that reading the One who moves them is the One who promised. The verse sets the visible beside the unseen and lets the first speak for the second.",
            "bn": "তাফসীরকাররা তাই বাক্যাংশটিকে একসঙ্গে দুই স্তরে পড়েন। উপরের স্তরে এটা যে কোনো দিনের সবচেয়ে সাধারণ সত্য। শীতের সন্ধ্যা আগে আগে নেমে আসতে যে দেখেছে, সে-ই এটা জানে। নিচের স্তরে এটা একটা যুক্তি, যেটা কুরতুবী শর্তের আকারে বলেছেন। ২২:৬০ আয়াতে ওয়াদা করা সাহায্য এসে পৌঁছাতে মানুষ চোখে দেখতে পায় না। কিন্তু ঘণ্টাগুলো সরে যেতে সে দেখতে পায়। আর সেই পাঠ অনুযায়ী, যিনি এগুলো সরান, তিনিই ওয়াদা দিয়েছেন। আয়াত দৃশ্যমানকে অদৃশ্যের পাশে বসিয়ে দেয়, যাতে প্রথমটি দ্বিতীয়টির পক্ষে সাক্ষ্য দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Voice, Every Tongue",
          "bn": "সব কণ্ঠ, সব ভাষা"
        },
        "p": [
          {
            "en": "Wa-anna Allaha sami'un basir: and because Allah is Hearing, Seeing. The commentators give each name an object. At-Tabari: He has hearing for whatever they say, and nothing of it is hidden from Him. Al-Qurtubi: He hears the sayings. Al-Muyassar: Hearing every voice. Ibn Kathir: Hearing the words of His servants. Read across them, the object widens, from what they say, in at-Tabari, to every sound whatever, in al-Muyassar.",
            "bn": "ওয়া আন্নাল্লাহা সামী'উন বাসীর: আর এজন্য যে আল্লাহ সব শোনেন, সব দেখেন। তাফসীরকাররা প্রতিটি নামের সঙ্গে জুড়ে দেন তার বিষয়। তাবারী বলেন, তারা যা-ই বলে তা তিনি শোনেন, তার কিছুই তাঁর কাছে গোপন থাকে না। কুরতুবী বলেন, তিনি কথাগুলো শোনেন। মুয়াসসার বলেন, প্রতিটি আওয়াজ তিনি শোনেন। ইবন কাসীর বলেন, বান্দাদের কথা তিনি শোনেন। পাশাপাশি পড়লে বিষয়টা ক্রমে বড় হয়। তাবারীতে 'তারা যা বলে', মুয়াসসারে যে কোনো আওয়াজ।"
          },
          {
            "en": "As-Sa'di turns the name into a scene. He hears the clamour of voices, in all their different languages, across every variety of need. The point is not loudness but distinction. Countless people speak at once, in tongues strange to one another, each asking for something different, and nothing blurs. Read beside the promise in 22:60, that is the comfort in the word. The person who was wronged did not lose his complaint in the noise of everyone else's, and he did not need to raise his voice to be heard.",
            "bn": "সা'দী নামটিকে একটি দৃশ্যে পরিণত করেন। ভাষা যত রকমই হোক, প্রয়োজন যত বিচিত্রই হোক, আওয়াজের সমস্ত কোলাহল তিনি শোনেন। কথাটা জোরের নয়, আলাদা করে চেনার। অগণিত মানুষ একসঙ্গে কথা বলছে, একে অন্যের অচেনা ভাষায়। প্রত্যেকে চাইছে আলাদা কিছু। তবু কিছুই গুলিয়ে যায় না। ২২:৬০ আয়াতের ওয়াদার পাশে রেখে পড়লে শব্দটির সান্ত্বনা এখানেই। যার উপর জুলুম হয়েছে, তার ফরিয়াদ আর সবার শোরগোলে হারিয়ে যায়নি। শোনানোর জন্য তাকে গলা চড়াতেও হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ant Beneath Solid Rock",
          "bn": "নিরেট পাথরের নিচে পিঁপড়া"
        },
        "p": [
          {
            "en": "Basir, Seeing, gets the same treatment. At-Tabari: He sees what they do, and none of it is absent from Him. Ibn Kathir: He sees them, and nothing of them is hidden from Him, in their states, their movements and their stillness. Al-Qurtubi joins the two names and takes them down to the smallest scale. Since He hears the sayings and sees the deeds, he writes, not an atom's weight escapes Him, nor the creeping of an ant, but that He knows it, hears it and sees it.",
            "bn": "বাসীর, অর্থাৎ যিনি সব দেখেন, এই নামটিরও একই রকম ব্যাখ্যা আসে। তাবারী বলেন, তারা যা করে তিনি দেখেন, তার কিছুই তাঁর অগোচরে থাকে না। ইবন কাসীর বলেন, তিনি তাদের দেখেন। তাদের অবস্থা, তাদের নড়াচড়া, তাদের স্থির থাকা, কিছুই তাঁর কাছে লুকানো নেই। কুরতুবী নাম দুটিকে একসঙ্গে ধরে একেবারে ক্ষুদ্রতম মাত্রায় নামিয়ে আনেন। তিনি লেখেন, যেহেতু আল্লাহ কথা শোনেন আর কাজ দেখেন, তাই অণু পরিমাণ কিছুও তাঁর কাছ থেকে সরে যায় না। একটা পিঁপড়ার চলাও না। সবকিছুই তিনি জানেন, শোনেন ও দেখেন।"
          },
          {
            "en": "As-Sa'di gives the name its own picture, built from three layers of hiding. He sees the creeping of the black ant, beneath the solid rock, in the pitch-dark night: a small dark thing, under something that cannot be seen through, at the hour when nothing can be seen at all. He then closes his comment with a verse, given without a reference, that comes from 13:10: alike of you is the one who conceals his speech and the one who speaks it openly, the one who hides by night and the one who goes about by day.",
            "bn": "সা'দী এই নামটির জন্য আলাদা একটা ছবি আঁকেন, যেখানে লুকানোর তিনটি স্তর। ঘোর অন্ধকার রাতে নিরেট পাথরের নিচে কালো পিঁপড়ার চলা তিনি দেখেন। ছোট একটা কালো জিনিস, এমন কিছুর নিচে যার ভেতর দিয়ে দেখা যায় না, আর এমন সময়ে যখন কিছুই চোখে পড়ে না। তারপর তিনি মন্তব্য শেষ করেন একটি আয়াত দিয়ে। সূত্র উল্লেখ করেননি, আয়াতটি ১৩:১০: তোমাদের মধ্যে যে কথা গোপন রাখে আর যে তা প্রকাশ্যে বলে, যে রাতে লুকিয়ে থাকে আর যে দিনে প্রকাশ্যে চলাফেরা করে, সবাই তাঁর কাছে সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard, Seen and Kept",
          "bn": "শোনা, দেখা, তুলে রাখা"
        },
        "p": [
          {
            "en": "At-Tabari does something with the two names that the others leave unsaid. He reads them as a further reason for the same help: He does that also, he says, because He has hearing for what they say and sight of what they do. All of it lies before His sight and within His hearing, and He is the keeper of all of it, until He repays every one of them for what they said and did. On this reading, hearing and seeing are more than knowledge. They are a record kept for a reckoning.",
            "bn": "নাম দুটি নিয়ে তাবারী এমন একটা কথা বলেন, যা অন্যরা মুখে আনেন না। তিনি এগুলোকে পড়েন সেই একই সাহায্যের আরেকটি কারণ হিসেবে। তাঁর ভাষায়, আল্লাহ এটা করেন এজন্যও যে তারা যা বলে তিনি শোনেন, আর যা করে তা দেখেন। সবকিছুই তাঁর চোখের সামনে আর কানের নাগালে। তিনিই এর সবকিছু সংরক্ষণ করেন, যতক্ষণ না প্রত্যেককে তার কথা ও কাজের প্রতিদান দেন। এই পাঠে শোনা ও দেখা শুধু জানা নয়। এটা হিসাবের দিনের জন্য রেখে দেওয়া এক খাতা।"
          },
          {
            "en": "That gives the closing pair two edges. For the one who was wronged, it means the wrong was witnessed. For the one who did the wrong, it means exactly the same. At-Tabari names the wrongdoers of his reading as those who wronged Muhammad ﷺ and his companions and drove them from their homes. This needs saying plainly. The verse describes what its text describes, a promise of help and a reminder that Allah hears and sees, and it licenses nothing against any living person or community. It hands no reader a verdict on anyone.",
            "bn": "এতে শেষের নাম দুটির দুই দিকেই ধার আসে। যার উপর জুলুম হয়েছে, তার জন্য এর মানে, জুলুমটার একজন সাক্ষী আছেন। যে জুলুম করেছে, তার জন্যও এর মানে হুবহু একই। তাবারী তাঁর পাঠে জালিমদের পরিচয় দেন এভাবে: যারা মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের উপর বাড়াবাড়ি করেছিল আর তাঁদের ঘরবাড়ি থেকে বের করে দিয়েছিল। কথাটা সোজাসুজি বলা দরকার। আয়াত বর্ণনা করে কেবল তা-ই, যা তার ভাষায় আছে: সাহায্যের একটি ওয়াদা, আর এই স্মরণ যে আল্লাহ শোনেন ও দেখেন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে আয়াত কিছুরই অনুমতি দেয় না। কোনো পাঠকের হাতে কারও বিরুদ্ধে রায় তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pair of Names Per Verse",
          "bn": "প্রতি আয়াতে নামের জোড়া"
        },
        "p": [
          {
            "en": "The verse sits in a run where nearly every verse closes on a pair of Allah's names. 22:59 ends on 'Alim, Halim, Knowing, Forbearing; 22:60 on 'Afuww, Ghafur, Pardoning, Forgiving; 22:61 on Sami', Basir; 22:62 on al-'Aliyy, al-Kabir, the Most High, the Great; 22:63 on Latif, Khabir, Subtle, Aware; 22:64 on al-Ghaniyy, al-Hamid, the Free of need, the Praiseworthy; 22:65 on Ra'uf, Rahim, Kind, Merciful. A promise to the wronged is followed by the names of Him who hears the wronged and sees the wrong.",
            "bn": "আয়াতটি এমন এক ধারার ভেতরে, যেখানে প্রায় প্রতিটি আয়াত শেষ হয় আল্লাহর দুটি নাম দিয়ে। ২২:৫৯ শেষ হয় আলীম ও হালীমে, সর্বজ্ঞ ও সহনশীল। ২২:৬০ আফুউ ও গাফূরে, মাফকারী ও ক্ষমাশীল। ২২:৬১ সামী ও বাসীরে। ২২:৬২ আল-আলিয়্য ও আল-কাবীরে, সর্বোচ্চ ও মহান। ২২:৬৩ লাতীফ ও খাবীরে, সূক্ষ্মদর্শী ও সব খবর রাখেন যিনি। ২২:৬৪ আল-গানিয়্য ও আল-হামীদে, অভাবমুক্ত ও প্রশংসিত। ২২:৬৫ রাঊফ ও রাহীমে, স্নেহশীল ও দয়ালু। মজলুমকে দেওয়া ওয়াদার পরে আসে তাঁর নাম, যিনি মজলুমের কথা শোনেন আর জুলুম দেখেন।"
          },
          {
            "en": "The same pair returns at 22:75, where Allah chooses messengers from the angels and from people, and that verse too closes, inna Allaha sami'un basir. The next verse here keeps the chain of reasons going: dhalika bi-anna Allaha huwa al-haqq, that is because Allah is the Truth, and what they call on besides Him is falsehood, and Allah is the Most High, the Great. As for reports, none of the commentaries fetched for this verse attaches a hadith to it, and none of them gives an occasion for its revelation.",
            "bn": "একই জোড়া আবার আসে ২২:৭৫ আয়াতে, যেখানে আল্লাহ ফেরেশতাদের মধ্য থেকে আর মানুষের মধ্য থেকে রাসূল বেছে নেন। সে আয়াতও শেষ হয় ইন্নাল্লাহা সামী'উন বাসীর দিয়ে। আর এখানে পরের আয়াত কারণের ধারাটা চালিয়ে যায়: যালিকা বিআন্নাল্লাহা হুয়াল হাক্ক। এটা এজন্য যে আল্লাহই সত্য, তাঁকে বাদ দিয়ে তারা যাকে ডাকে তা অসত্য, আর আল্লাহই সর্বোচ্চ, মহান। বর্ণনার কথা বললে, এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কোনোটিই এর নাযিলের কোনো উপলক্ষও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Night Runs Long",
          "bn": "রাত যখন দীর্ঘ হয়"
        },
        "p": [
          {
            "en": "The commentators keep the night and the day literal. None of the texts fetched for this verse reads the night as a figure for hardship or the day as a figure for relief. Yet the argument they draw from the literal sight is close enough to carry into a life. The hours of a long winter night are handed back to the day a little at a time, and no one sees the hand that moves them. The help promised in 22:60 rests on that same power, whether or not anyone can see it working.",
            "bn": "তাফসীরকাররা রাত ও দিনকে আক্ষরিক অর্থেই রাখেন। এ আয়াতের জন্য দেখা কোনো তাফসীরে রাতকে কষ্টের প্রতীক বা দিনকে স্বস্তির প্রতীক হিসেবে পড়া হয়নি। তবু আক্ষরিক দৃশ্যটি থেকে তাঁরা যে যুক্তি টানেন, তা জীবনের ভেতরে বয়ে নেওয়ার মতো কাছের। শীতের লম্বা রাতের ঘণ্টাগুলো অল্প অল্প করে দিনের কাছে ফিরিয়ে দেওয়া হয়। যে হাত এগুলো সরায়, কেউ তা দেখে না। ২২:৬০ আয়াতে ওয়াদা করা সাহায্যও দাঁড়িয়ে আছে সেই একই কুদরতের উপর, কেউ তাকে কাজ করতে দেখুক বা না দেখুক।"
          },
          {
            "en": "The two names then close the gap from the other side. A complaint made to people may go unheard, and a wrong done in private may never come to light among them. Neither is true before the Hearing, the Seeing. So the verse asks two things of a reader. Keep bringing the complaint to Allah, however long the night feels, rather than settling it past what is fair. And keep watch over your own words and deeds, since by at-Tabari's account both are being kept until they are repaid.",
            "bn": "এরপর নাম দুটি অন্য দিক থেকে ফাঁকটা বন্ধ করে দেয়। মানুষের কাছে করা ফরিয়াদ না শোনা থেকে যেতে পারে। গোপনে করা জুলুম মানুষের সামনে কখনো ধরা না-ও পড়তে পারে। যিনি শোনেন ও দেখেন, তাঁর সামনে এর কোনোটাই খাটে না। তাই আয়াত পাঠকের কাছে দুটি জিনিস চায়। রাত যত দীর্ঘই মনে হোক, ফরিয়াদটা আল্লাহর কাছেই নিয়ে যান, ন্যায্য সীমা পেরিয়ে নিজে শোধ নিতে যাবেন না। আর নিজের কথা ও কাজের উপর নজর রাখুন। কারণ তাবারীর বর্ণনায়, দুটোই সংরক্ষিত থাকছে, যতক্ষণ না এর প্রতিদান দেওয়া হয়।"
          }
        ]
      }
    ]
  },
  "22:63": {
    "sections": [
      {
        "h": {
          "en": "After the Truth Is Named",
          "bn": "সত্যের ঘোষণার পর বৃষ্টি"
        },
        "p": [
          {
            "en": "The verses before this one close a run of reasons. 22:61 speaks of night entering day, and 22:62 declares that Allah is the Truth, that what they call on besides Him is falsehood, and that He is the Most High, the Great. Then the surah turns from statement to the open air: alam tara, do you not see that Allah sent down water from the sky, and the earth becomes green? Ibn Kathir opens his comment by saying that this too is among the proofs of His power and the greatness of His sovereignty.",
            "bn": "এর আগের আয়াতগুলো একের পর এক কারণ দেখিয়ে শেষ হয়েছে। ২২:৬১ আয়াতে রাতকে দিনের ভেতরে প্রবেশ করানোর কথা। ২২:৬২ ঘোষণা করে, আল্লাহই সত্য, তাঁকে ছাড়া তারা যাকে ডাকে তা বাতিল, আর তিনিই সর্বোচ্চ, মহান। এরপর সূরা ঘোষণা ছেড়ে পাঠককে নিয়ে আসে খোলা আকাশের নিচে: আলাম তারা, তুমি কি দেখ না, আল্লাহ আকাশ থেকে পানি নামিয়েছেন, ফলে পৃথিবী সবুজ হয়ে ওঠে? ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন এ কথা দিয়ে: এটাও তাঁর কুদরত আর বিশাল রাজত্বের প্রমাণগুলোর একটি।"
          },
          {
            "en": "Whom does the question address? At-Tabari supplies the vocative, O Muhammad, so the Prophet ﷺ is the first one asked, and the Muyassar reads it the same way, O Messenger. As-Sa'di widens it. He calls the verse an urging from Allah and an encouragement to look at His signs that point to His oneness and His perfection, and he glosses alam tara as: did you not witness, with your sight and your insight? The same opening returns two verses later, in 22:65, whose article dwells on the question itself. Here the weight falls on what follows it.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারী সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ। অর্থাৎ প্রথম প্রশ্নটা নবী ﷺ-কে। মুয়াসসারও একইভাবে পড়ে: হে রাসূল। সা'দী পরিধিটা বড় করেন। তাঁর মতে আয়াতটি আল্লাহর পক্ষ থেকে তাগিদ, তাঁর সেই নিদর্শনগুলোর দিকে তাকানোর উৎসাহ, যা তাঁর একত্ব আর পূর্ণতার দিকে পথ দেখায়। আলাম তারা-র অর্থ তিনি করেন: তুমি কি চোখ দিয়ে আর অন্তর্দৃষ্টি দিয়ে প্রত্যক্ষ করোনি? এই একই সূচনা দুই আয়াত পরে ২২:৬৫-এ আবার আসে, আর সেই আয়াতের প্রবন্ধে প্রশ্নটা নিয়েই আলোচনা আছে। এখানে ভার পড়েছে প্রশ্নের পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past Verb, a Present Green",
          "bn": "অতীতের বর্ষণ, বর্তমানের সবুজ"
        },
        "p": [
          {
            "en": "The verse joins two tenses. Anzala, He sent down, is past; fa-tusbihu, and it becomes, is present, and it ends in u, the indicative, where a reader might expect the subjunctive that a fa after a question usually takes. Al-Qurtubi meets this head on. Fa-tusbihu is not the answer to the question, he says, for then it would be mansub; for al-Khalil and Sibawayh it is a statement. Al-Khalil's paraphrase runs: take note! Allah sent down water from the sky, and such and such came about.",
            "bn": "আয়াতটি দুটি কালকে পাশাপাশি জুড়ে দিয়েছে। আনযালা, তিনি নামিয়েছেন, অতীত কাল। ফাতুসবিহু, ফলে হয়ে ওঠে, বর্তমান কাল। তার শেষে আবার পেশ, অথচ প্রশ্নের পরে ফা এলে সাধারণত যবর আশা করা হয়। কুরতুবী প্রশ্নটার মুখোমুখি হন সরাসরি। তিনি বলেন, ফাতুসবিহু প্রশ্নের জবাব নয়। জবাব হলে শেষে যবর হতো। খলীল ও সীবাওয়াইহ-এর মতে এটি খবর, মানে একটা বিবরণ। খলীল অর্থটা এভাবে বলেন: খেয়াল করো! আল্লাহ আকাশ থেকে পানি নামিয়েছেন, ফলে এই এই ঘটেছে।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both lean on the same line of poetry, which al-Qurtubi gives to Jamil: have you not asked the abandoned campsite, so it speaks, and can a barren waste tell you anything today? Its meaning, both say, is: you did ask it, and it spoke. At-Tabari states the reason for the indicative in his own words. The sense of the speech is a report, as though it were said: know, O Muhammad, that Allah sends down water from the sky, and the earth becomes green.",
            "bn": "তাবারী ও কুরতুবী দুজনেই একই কবিতার পঙক্তি দিয়ে কথাটা পোক্ত করেন। কুরতুবী পঙক্তিটি জামীলের বলে উল্লেখ করেন: তুমি কি পরিত্যক্ত বসতির ভিটাকে জিজ্ঞেস করোনি, আর সে কথা বলে ওঠে? আজ কি কোনো ধু ধু মরুপ্রান্তর তোমাকে কিছু জানাতে পারে? দুজনেই বলেন, এর মানে: তুমি জিজ্ঞেস করেছ, আর সে কথা বলেছে। শেষে পেশ কেন, তাবারী নিজের ভাষায় তার কারণও বলেন। কথাটার মর্ম বিবরণ দেওয়া, যেন বলা হচ্ছে: জেনে রাখো হে মুহাম্মাদ, আল্লাহ আকাশ থেকে পানি নামান, ফলে পৃথিবী সবুজ হয়ে ওঠে।"
          },
          {
            "en": "Al-Qurtubi records two more readings. Some take it as a question of confirmation: you have indeed seen, so consider how the earth turns green! Others join the verb to what precedes it, because the meaning is: do you not see that Allah sends down. Al-Farra, as al-Qurtubi reports him, also reads alam tara as a statement, as people say: know that Allah sends down water from the sky. The routes differ, but all arrive at one place: the verse states a fact it expects you to have seen already.",
            "bn": "কুরতুবী আরও দুটি পাঠ উল্লেখ করেন। কারও মতে প্রশ্নটা নিশ্চিত করার জন্য: তুমি তো দেখেছই, এবার ভেবে দেখো, মাটি কীভাবে সবুজ হয়ে ওঠে! আবার কারও মতে ক্রিয়াটি আগের অংশের সঙ্গে জোড়া, কারণ অর্থটা দাঁড়ায়: তুমি কি দেখ না যে আল্লাহ নামান। কুরতুবীর বর্ণনায় ফাররাও আলাম তারা-কে খবর হিসেবেই পড়েন, যেমন কথায় বলা হয়: জেনে রাখো, আল্লাহ আকাশ থেকে পানি নামান। পথ আলাদা, কিন্তু সব পথ এসে মেলে একটিই জায়গায়। আয়াতটি এমন এক সত্য জানাচ্ছে, যা আপনি আগেই দেখেছেন বলে সে ধরে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Clothed in Every Noble Kind",
          "bn": "সবুজের পোশাকে সাজা মাটি"
        },
        "p": [
          {
            "en": "What does mukhdarra mean? At-Tabari says green with the plants that grow in it, and al-Baghawi says simply, with vegetation. Al-Qurtubi explains the word's form: it means possessed of greenness, like mabqala, a place of herbs, and masba'a, a place of wild beasts. Then he makes the point the present tense carries. The phrase, he writes, expresses the earth's hastening to put out plants right after the water falls, and its going on doing so as a settled habit. The rain fell once; the greening keeps happening.",
            "bn": "মুখদাররা শব্দের অর্থ কী? তাবারী বলেন: মাটিতে যে উদ্ভিদ জন্মায় তা দিয়ে সবুজ। বাগাভী শুধু বলেন: উদ্ভিদে। কুরতুবী শব্দের গড়নটা ব্যাখ্যা করেন। এর মানে সবুজের অধিকারী, যেমন শাকসবজির জায়গাকে বলা হয় মাবকালা, আর হিংস্র জন্তুর জায়গাকে মাসবাআ। এরপর তিনি সেই কথাটা বলেন, যা বর্তমান কালটা বহন করছে। তাঁর ভাষায়, কথাটা বোঝায় পানি পড়ার পরপরই উদ্ভিদ বের করে দিতে মাটির তাড়াহুড়া, আর অভ্যাসমতো বারবার এমনই করে যাওয়া। বৃষ্টি পড়েছে একবার। সবুজ হয়ে ওঠাটা চলতেই থাকে।"
          },
          {
            "en": "As-Sa'di paints both the before and the after. The rain comes down on a land humbled and parched, its reaches gone dusty, its trees and plants dried out. Then it becomes green, clothed in every noble kind, and takes on a delightful look. Ibn Kathir describes the same ground before rain as barren land with nothing growing on it, still, dry, darkened and bare, and he glosses mukhdarra as green after its dryness and its barrenness. The scene is not rare. Its force lies in how ordinary it is, set before every eye.",
            "bn": "সা'দী আগের আর পরের দুটো ছবিই আঁকেন। বৃষ্টি নামে এমন মাটিতে, যা নিস্তেজ, খরায় পোড়া, যার চারপাশ ধুলোয় ঢাকা, গাছপালা শুকিয়ে গেছে। তারপর সে সবুজ হয়ে ওঠে, সব রকম উৎকৃষ্ট উদ্ভিদে সেজে ওঠে, দেখতে হয় মনোরম। ইবন কাসীরও বৃষ্টির আগের মাটিকে বর্ণনা করেন এমন অনুর্বর জমি হিসেবে, যেখানে কিছুই জন্মায় না, নিথর, শুকনো, কালচে আর রুক্ষ। মুখদাররা-র অর্থ তিনি করেন: শুষ্কতা আর অনুর্বরতার পরে সবুজ। দৃশ্যটা দুর্লভ কিছু নয়। এর জোর এখানেই যে তা একেবারে সাধারণ, সবার চোখের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Sequel by Its Measure",
          "bn": "প্রতিটি পরম্পরার নিজস্ব মাপ"
        },
        "p": [
          {
            "en": "Ibn Kathir turns to the small letter fa, and then. Here, he says, it marks succession, and each thing follows according to its own nature. His example is 23:14, where the stages of the embryo are joined by the same fa: We made the drop a clinging clot, then We made the clot a lump, then We made the lump bones. He adds that it is established in the two Sahihs that between each two stages lie forty days, and still they are linked by fa. So too here: the greening follows the rain, in its own time.",
            "bn": "ইবন কাসীর নজর দেন ছোট্ট হরফ ফা-এর দিকে, যার অর্থ 'ফলে' বা 'তারপর'। তিনি বলেন, এখানে ফা বোঝায় একটির পর আরেকটি আসা, আর প্রত্যেক জিনিস পরে আসে তার নিজের স্বভাব অনুযায়ী। উদাহরণ হিসেবে তিনি আনেন ২৩:১৪, যেখানে ভ্রূণের ধাপগুলো একই ফা দিয়ে জোড়া: আমি শুক্রবিন্দুকে পরিণত করলাম জমাট রক্তে, তারপর জমাট রক্তকে মাংসপিণ্ডে, তারপর মাংসপিণ্ডকে হাড়ে। তিনি যোগ করেন, দুই সহীহ গ্রন্থে প্রমাণিত যে প্রতি দুই ধাপের মাঝে চল্লিশ দিন। তবু ধাপগুলো ফা দিয়েই জোড়া। এখানেও তাই। সবুজ আসে বৃষ্টির পরে, তবে নিজের সময় মেনে।"
          },
          {
            "en": "The hadith he means is in al-Bukhari (3208), from 'Abdullah ibn Mas'ud. In the Darussalam English its opening reads: \"(The matter of the Creation of) a human being is put together in the womb of the mother in forty days, and then he becomes a clot of thick blood for a similar period, and then a piece of flesh for a similar period.\" It is not attached to this verse; Ibn Kathir uses it only to show how fa can bridge a span of time. None of the tafsirs read for 22:63 attaches a hadith to the verse itself.",
            "bn": "তিনি যে হাদীসের কথা বলছেন, তা আছে বুখারীতে (৩২০৮), আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে। এর শুরুর অংশ: \"তোমাদের প্রত্যেকের সৃষ্টির উপাদান মায়ের পেটে চল্লিশ দিন ধরে একত্র করা হয়, তারপর সমান সময় ধরে সে হয় জমাট রক্ত, তারপর সমান সময় ধরে মাংসপিণ্ড।\" হাদীসটি এ আয়াতের সঙ্গে যুক্ত নয়। ইবন কাসীর এটি এনেছেন শুধু দেখাতে যে ফা কীভাবে মাঝখানের সময়ের ফাঁক পেরিয়ে দুটো জিনিসকে জোড়ে। ২২:৬৩-এর জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Green by the Next Morning",
          "bn": "রাত পোহালেই সবুজ"
        },
        "p": [
          {
            "en": "Does the greening come at once? Ibn Kathir mentions, from some of the people of the Hijaz, that the earth turns green immediately after the rain, and leaves it there: Allah knows best. Al-Qurtubi quotes Ibn 'Atiyya relaying from 'Ikrima that this happens only in Makkah and Tihama. Ibn 'Atiyya explains the reasoning. 'Ikrima took fa-tusbihu to mean the very morning after the night of rain, and held that in other lands the greening is slower to come. On that reading the verse pictures one night and one dawn.",
            "bn": "সবুজ কি সঙ্গে সঙ্গেই আসে? ইবন কাসীর হিজাযের কিছু লোকের বরাতে বলেন, বৃষ্টির ঠিক পরেই মাটি সবুজ হয়ে যায়। তারপর কথাটা ওখানেই রেখে দেন: আল্লাহই ভালো জানেন। কুরতুবী ইবন আতিয়্যার উদ্ধৃতি দেন, যিনি ইকরিমা থেকে বর্ণনা করেন যে এমনটা শুধু মক্কা আর তিহামাতেই হয়। ইবন আতিয়্যা যুক্তিটা খুলে বলেন। ইকরিমা ফাতুসবিহু বলতে বুঝেছেন বৃষ্টির রাতের ঠিক পরের সকাল, আর তাঁর মত ছিল, অন্য দেশে সবুজ আসতে সময় লাগে। এই পাঠে আয়াতটি আঁকে একটি রাত আর একটি ভোরের ছবি।"
          },
          {
            "en": "The quoted passage then adds a first-hand note: I have seen this in the far Sus. Rain fell by night after a drought, and by morning a sandy land the winds had scoured had turned green with a weak, fine growth. Al-Qurtubi's own gloss, given above, speaks instead of the earth hastening after rain as a lasting habit, tied to no one place. The two notes hardly quarrel. One records a dawn someone witnessed; the other reads the present tense as a pattern. Neither is offered here as a claim about how fast plants grow.",
            "bn": "উদ্ধৃত অংশে এরপর নিজের চোখে দেখা একটা ঘটনা জুড়ে দেওয়া হয়: দূর সূস অঞ্চলে আমি এটা দেখেছি। খরার পর রাতে বৃষ্টি নেমেছিল, আর সকালে বাতাসে ক্ষয়ে যাওয়া বালুময় সেই মাটি দুর্বল, সরু চারায় সবুজ হয়ে উঠেছিল। কুরতুবীর নিজের যে ব্যাখ্যা আগে এসেছে, তা বরং বলে বৃষ্টির পর মাটির তাড়াতাড়ি সাড়া দেওয়ার কথা, স্থায়ী অভ্যাস হিসেবে, কোনো এক জায়গার সঙ্গে বেঁধে না দিয়ে। দুটি কথার মধ্যে তেমন বিরোধ নেই। একটি কারও চোখে দেখা এক ভোরের বিবরণ, অন্যটি বর্তমান কালকে পড়ে চলমান নিয়ম হিসেবে। উদ্ভিদ কত দ্রুত গজায়, সে বিষয়ে এখানে কোনো দাবি করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Led to the Hidden Seed",
          "bn": "লুকোনো বীজের কাছে পানি"
        },
        "p": [
          {
            "en": "The verse closes: inna Allaha latifun khabir, Allah is Subtle, Aware. The tafsirs read Latif in two directions. One faces the earth. At-Tabari says He is Latif in drawing the plants out of the ground by that water, and in originating whatever else He wills. An unnamed view in al-Qurtubi says the same. The other faces people. Ibn 'Abbas, as al-Qurtubi reports him, says Latif with the provision of His servants. Al-Baghawi joins the two, and the Muyassar says He is kind to His servants in bringing the plants out.",
            "bn": "আয়াতটি শেষ হয়: ইন্নাল্লাহা লাতীফুন খাবীর, নিশ্চয় আল্লাহ সূক্ষ্মদর্শী, সব খবর রাখেন। তাফসীরগুলো লাতীফের ব্যাখ্যা নেয় দুই দিকে। একদিকে মাটি। তাবারী বলেন, ওই পানি দিয়ে মাটি থেকে উদ্ভিদ বের করে আনায় তিনি লাতীফ, আর যা কিছু নতুন করে সৃষ্টি করতে চান, তাতেও। কুরতুবীতে নাম ছাড়া একটি মতও একই কথা বলে। অন্যদিকে মানুষ। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, বান্দাদের রিযকের ব্যাপারে তিনি লাতীফ। বাগাভী দুটোকে একসঙ্গে বলেন। আর মুয়াসসার বলে, উদ্ভিদ বের করে এনে তিনি বান্দাদের প্রতি দয়া করেন।"
          },
          {
            "en": "Ibn Kathir makes Latif a knowledge that reaches the smallest thing. Allah knows, he says, every grain in every region and corner of the earth, however small; nothing is hidden from Him, and He brings to each its share of the water and makes it grow. He sets beside it Luqman's words in 31:16, which end on the same pair of names: a mustard seed, even inside a rock, Allah will bring it out. He also cites 27:25, 6:59 and 10:61 on what lies hidden in the heavens and the earth.",
            "bn": "ইবন কাসীরের কাছে লাতীফ মানে এমন জ্ঞান, যা সবচেয়ে ছোট জিনিসেও পৌঁছে যায়। তিনি বলেন, পৃথিবীর প্রতিটি অঞ্চলে, প্রতিটি কোণে যত দানা আছে, যত ছোটই হোক, আল্লাহ সব জানেন। কিছুই তাঁর কাছে গোপন নয়। প্রতিটি দানার কাছে তিনি তার ভাগের পানি পৌঁছে দেন, আর তা দিয়ে তাকে গজিয়ে তোলেন। এর পাশে তিনি রাখেন ৩১:১৬-তে লুকমানের কথা, যা শেষ হয় এই একই দুই নামে: সরিষার দানা পাথরের ভেতরে থাকলেও আল্লাহ তা বের করে আনবেন। আকাশ ও পৃথিবীর গোপন জিনিস নিয়ে তিনি ২৭:২৫, ৬:৫৯ ও ১০:৬১ আয়াতও উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di draws the two directions together. Al-Latif is the One who perceives the inner and hidden sides of things, who drives good to His servant and turns harm from him by subtle ways the servant cannot see. Part of that subtlety, he says, is that Allah shows His servant His might in requital and the fullness of His power, and then shows His kindness after the servant has come near to ruin. And part of it is here: He knows where each drop falls and which seeds lie buried, and drives that water to that seed, hidden from every creature's knowledge.",
            "bn": "সা'দী দুই দিককে এক জায়গায় আনেন। লাতীফ তিনি, যিনি সব জিনিসের ভেতরের ও গোপন দিক জানেন, যিনি বান্দার কাছে কল্যাণ পৌঁছে দেন আর অকল্যাণ সরিয়ে দেন এমন সূক্ষ্ম পথে, যা বান্দার চোখে পড়ে না। তাঁর মতে এই সূক্ষ্মতার একটা দিক হলো, আল্লাহ বান্দাকে আগে দেখান প্রতিফল দেওয়ায় তাঁর প্রতাপ আর তাঁর পূর্ণ ক্ষমতা। তারপর বান্দা যখন ধ্বংসের কিনারায়, তখন প্রকাশ করেন নিজের দয়া। আরেকটা দিক এখানেই। তিনি জানেন কোথায় প্রতিটি ফোঁটা পড়বে, মাটির নিচে কোন বীজ লুকিয়ে আছে। তারপর সেই পানিকে নিয়ে যান সেই বীজের কাছে, যার খবর সৃষ্টির কারও জানা ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Despair Hidden Under Drought",
          "bn": "খরার নিচে চাপা হতাশা"
        },
        "p": [
          {
            "en": "Khabir, Aware, is glossed with the same split. At-Tabari keeps to the field: He is aware of the grain the plant will yield. The Muyassar turns to people: aware of what is good for them. Al-Qurtubi's unnamed view says aware of their need and their want. The most searching gloss is the one al-Qurtubi gives from Ibn 'Abbas: Khabir of the despair a servant hides within when the rain is delayed. Al-Baghawi words it close to that: aware of what is in the servants' hearts when the rain holds back from them.",
            "bn": "খাবীর, অর্থাৎ যিনি সব খবর রাখেন, তার ব্যাখ্যাতেও একই রকম দুই ভাগ। তাবারী মাঠেই থাকেন: উদ্ভিদ থেকে যে দানা হবে, তিনি তার খবর রাখেন। মুয়াসসার ফেরে মানুষের দিকে: তাদের কল্যাণ কিসে, তিনি জানেন। কুরতুবীর নামহীন মতটি বলে, তাদের অভাব আর প্রয়োজনের খবর তিনি রাখেন। সবচেয়ে গভীরে যায় ইবন আব্বাস (রাঃ)-এর কথা, যা কুরতুবী বর্ণনা করেন: বৃষ্টি দেরিতে এলে বান্দা মনের ভেতরে যে হতাশা লুকিয়ে রাখে, তিনি তার খবর রাখেন। বাগাভীর ভাষাও কাছাকাছি: বৃষ্টি আটকে থাকলে বান্দাদের অন্তরে কী আছে, তিনি জানেন।"
          },
          {
            "en": "As-Sa'di ends on the widest form: Khabir of the secrets of affairs, the hidden things of the breast, and the concealed sides of every matter. Side by side, these glosses do not compete; each reads the same name from where it stands, beside the seed or beside the farmer who has stopped looking at the sky. The pairing shows that the One who finds the buried grain also finds the buried discouragement, and the verse holds both inside one sentence about rain. A long dry spell is no sign that no one is watching.",
            "bn": "সা'দী শেষ করেন সবচেয়ে প্রশস্ত অর্থে: সব বিষয়ের ভেতরের রহস্য, বুকের ভেতরের গোপন কথা, প্রতিটি ব্যাপারের লুকোনো দিক, সবকিছুর খবর তিনি রাখেন। পাশাপাশি রাখলে ব্যাখ্যাগুলো একে অপরের প্রতিদ্বন্দ্বী নয়। প্রত্যেকে একই নামকে পড়ছে নিজের দাঁড়ানোর জায়গা থেকে। কেউ দাঁড়িয়ে বীজের পাশে, কেউ সেই চাষির পাশে, যে আকাশের দিকে তাকানো ছেড়ে দিয়েছে। দুই নামের এই জুটি দেখায়, যিনি মাটির নিচে চাপা পড়া দানাকে খুঁজে পান, তিনি মনের নিচে চাপা পড়া হতাশাকেও খুঁজে পান। আর আয়াতটি দুটোকেই ধরে রেখেছে বৃষ্টির এক বাক্যে। লম্বা খরা মানে এই নয় যে কেউ দেখছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Greening Argues",
          "bn": "সবুজ মাটির যুক্তি"
        },
        "p": [
          {
            "en": "Two commentators read the scene as an argument. Al-Qurtubi calls it a proof of the perfection of Allah's power: whoever can do this can bring life back after death. He cites the parallel earlier in the surah, 22:5: when We send down water upon it, it stirs and swells. As-Sa'di says the same in his own words. The One who gave the earth life after its death and stillness is the One who gives life to the dead after they have become crumbled bones. Ibn Kathir cites 22:5 here as well.",
            "bn": "দুজন তাফসীরকার দৃশ্যটিকে যুক্তি হিসেবে পড়েন। কুরতুবীর মতে এটি আল্লাহর পরিপূর্ণ কুদরতের প্রমাণ: যিনি এ কাজ করতে পারেন, তিনি মৃত্যুর পর আবার জীবন ফিরিয়ে দিতেও পারেন। তিনি এই সূরারই আগের একটি আয়াত টেনে আনেন, ২২:৫: যখন আমি তার উপর পানি বর্ষণ করি, তখন তা আন্দোলিত হয় ও ফুলে ওঠে। সা'দী একই কথা বলেন নিজের ভাষায়। যিনি মাটিকে তার মৃত্যু ও নিথরতার পর জীবিত করেছেন, তিনিই মৃতদের জীবিত করবেন, পচে-গলে হাড় হয়ে যাওয়ার পরও। ইবন কাসীরও এখানে ২২:৫ উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir closes with lines he gives to Umayya ibn Abi as-Salt or to Zayd ibn 'Amr ibn Nufayl, leaving the poet open: say to him, who makes the grain sprout in the soil, so that green herbs rise from it, stirring and swelling, and brings out its grain at the heads of the stalks? In that are signs for whoever is mindful. The Qur'an returns to rain and revival elsewhere, in 35:9 and 41:39. Here the next verses widen the frame: 22:64 says all in the heavens and the earth is His, and 22:65 turns to what He has subjected to people.",
            "bn": "ইবন কাসীর শেষ করেন কয়েকটি পঙক্তি দিয়ে। কবি উমাইয়া ইবন আবিস সালত, নাকি যায়দ ইবন আমর ইবন নুফাইল, সেটা তিনি খোলা রাখেন: তাকে বলো, মাটিতে দানা গজায় কে, যাতে তা থেকে সবুজ শাক বেরিয়ে আসে, দোলে আর বেড়ে ওঠে? আর কে শিষের মাথায় মাথায় দানা বের করে আনে? এতে নিদর্শন আছে সজাগ মানুষের জন্য। বৃষ্টি আর মরা মাটির জীবন পাওয়ার কথা কুরআনে অন্যত্রও আছে, ৩৫:৯ ও ৪১:৩৯ আয়াতে। এখানে পরের আয়াতগুলো ছবিটা আরও বড় করে। ২২:৬৪ বলে, আকাশ ও পৃথিবীর সবকিছু তাঁরই। আর ২২:৬৫ তাকায় সেসব জিনিসের দিকে, যা তিনি মানুষের অধীন করে দিয়েছেন।"
          },
          {
            "en": "What, then, does the verse ask? Only that you look, and finish the thought. Rain is no rarity. But alam tara will not let the familiar pass unexamined. A heart that watches dry ground turn green has been shown, without a single argument spoken, that Allah reaches what is buried, knows what is concealed, and brings back what seemed dead. Whatever in a life feels like that ground, long parched and past hoping, belongs under the two names on which the verse ends: Subtle, and Aware.",
            "bn": "তাহলে আয়াতটি কী চায়? শুধু এটুকু যে আপনি তাকান, আর ভাবনাটা শেষ পর্যন্ত নিয়ে যান। বৃষ্টি দুর্লভ কিছু নয়। কিন্তু আলাম তারা প্রশ্নটা চেনা জিনিসকে না ভেবে পেরিয়ে যেতে দেয় না। শুকনো মাটিকে সবুজ হতে দেখা অন্তর একটি যুক্তিও না শুনে বুঝে নেয়, আল্লাহ চাপা পড়া জিনিসের কাছে পৌঁছান, লুকোনো কথা জানেন, আর যা মরা মনে হয়েছিল তাকে ফিরিয়ে আনেন। জীবনের যে অংশটা ওই মাটির মতো, বহুদিন শুকনো, আশার বাইরে, সেটাও রাখুন সেই দুই নামের ছায়ায়, যা দিয়ে আয়াতটি শেষ হয়েছে: লাতীফ, খাবীর।"
          }
        ]
      }
    ]
  },
  "22:65": {
    "sections": [
      {
        "h": {
          "en": "The Look It Asks For",
          "bn": "যে দেখা আয়াত চায়"
        },
        "p": [
          {
            "en": "The verse opens with alam tara, do you not see. at-Tabari reads it as a direct address to the reader, do you not see, O people. But it is not asking after eyesight alone. as-Sa'di glosses the opening as seeing with your eye and your heart the overflowing favour of your Lord and His wide-open hands. The question expects an answer already in hand: of course you see it. Its work is to move the seen thing from the edge of your attention to the centre of it, and then to ask what you will do now that you have looked.",
            "bn": "আয়াত শুরু হয় আলাম তারা দিয়ে: তুমি কি দেখ না? তাবারী একে পড়েন পাঠকের প্রতি সরাসরি সম্বোধন হিসেবে: হে মানুষ, তোমরা কি দেখ না? তবে এখানে শুধু চোখের দেখার কথা হচ্ছে না। সা'দী এই শুরুটার ব্যাখ্যা দেন এভাবে: চোখ আর অন্তর দিয়ে দেখা তোমার রবের উপচে পড়া নিয়ামত আর তাঁর দানের খোলা হাত। প্রশ্নটার জবাব আগেই জানা: অবশ্যই আপনি দেখছেন। প্রশ্নের কাজ হলো দেখা জিনিসটাকে মনোযোগের কিনারা থেকে টেনে মাঝখানে আনা, তারপর জিজ্ঞেস করা, দেখলেন তো, এবার কী করবেন?"
          },
          {
            "en": "This is the last of a run of such questions in the surah. A few lines earlier the same words open on rain and the greening earth (22:63). Here they open on things nearer still: the ground beneath the reader, the animals, the ships, the sky overhead. al-Qurtubi says the verse mentions yet another favour, telling that Allah subjected for His servants the things they need. The register is not the proof of a distant Maker so much as a tallying of gifts already resting in the hand, gifts so familiar the eye slides past them.",
            "bn": "সূরায় এমন প্রশ্নের একটা ধারা চলছে, এটি তার শেষটি। কয়েক লাইন আগে এই একই শব্দ দিয়ে শুরু হয়েছিল বৃষ্টি আর সবুজ হয়ে ওঠা জমিনের কথা (২২:৬৩)। এখানে কথা আরও কাছের জিনিস নিয়ে: পাঠকের পায়ের নিচের মাটি, পশু, নৌযান, মাথার উপরের আকাশ। কুরতুবী বলেন, আয়াতটি আরও একটি নিয়ামতের কথা তোলে: আল্লাহ তাঁর বান্দাদের প্রয়োজনের জিনিসগুলো তাদের বশ করে দিয়েছেন। এখানকার সুর দূরের কোনো স্রষ্টার প্রমাণ দেওয়ার চেয়ে বেশি হাতে থাকা দানের হিসাব মেলানোর। এই দানগুলো এত চেনা যে চোখ এদের পাশ কাটিয়ে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bent to Your Use",
          "bn": "আপনার কাজের জন্য বশ করা"
        },
        "p": [
          {
            "en": "Sakhkhara lakum ma fi l-ard, He subjected to you whatever is on the earth. at-Tabari lists it first as the beasts and cattle, all of it yours to turn to your needs. as-Sa'di widens the catalogue: the animals for riding, carrying, labour, food and every kind of benefit; the trees and their fruit for nourishment; man set over their planting and their yield; and the earth's minerals, which he digs out and puts to use. Ibn Kathir keeps the same sweep briefly, animal and inanimate thing and crop and fruit, and al-Muyassar adds that all of it is made low for your riding, your food and your every use.",
            "bn": "সাখখারা লাকুম মা ফিল আরদ, পৃথিবীতে যা কিছু আছে সব তিনি তোমাদের বশ করে দিয়েছেন। তাবারী প্রথমে গুনে দেন পশু আর গবাদি, সবই তোমাদের, প্রয়োজনে যেমন খুশি খাটাও। সা'দী তালিকাটা আরও বড় করেন: চড়ার, বোঝা বওয়ার, খাটানোর, খাওয়ার আর নানা কাজের পশু; খাবারের জন্য গাছ আর তার ফল; গাছ লাগানো আর ফলানোর উপর মানুষকে ক্ষমতা দেওয়া হয়েছে; আর মাটির খনিজ, যা সে খুঁড়ে বের করে কাজে লাগায়। ইবন কাসীর একই ব্যাপ্তি সংক্ষেপে ধরেন, পশু, জড় বস্তু, ফসল আর ফল। মুয়াসসার যোগ করেন, এর সবকিছুকে অনুগত করে দেওয়া হয়েছে তোমাদের চড়া, খাওয়া আর যাবতীয় কাজের জন্য।"
          },
          {
            "en": "But in what sense is a mountain or a bird subjected to a man? Ma'arif al-Qur'an meets the objection: rivers, beasts and birds plainly do not obey a man's orders. Its answer is that to place a thing at someone's service is itself a kind of subjection, and here the word taskhir carries the meaning to serve. The things the verse names are, at every moment, working in man's service by the command of Allah, not by any word man speaks. Ibn Kathir ties the line to 45:13, that He subjected all in the heavens and earth, from Him, out of His grace and favour.",
            "bn": "কিন্তু পাহাড় বা পাখি কোন অর্থে মানুষের বশ? মাআরিফুল কুরআন প্রশ্নটার সরাসরি মোকাবিলা করে: নদী, পশু, পাখি তো স্পষ্টতই মানুষের হুকুম মানে না। মাআরিফের জবাব, কোনো জিনিসকে কারও সেবায় লাগিয়ে দেওয়াও এক ধরনের বশ করা; এখানে তাসখীর শব্দের অর্থ সেবায় নিয়োজিত করা। আয়াতে যেসব জিনিসের নাম এসেছে, সেগুলো প্রতি মুহূর্তে মানুষের সেবায় খেটে চলেছে আল্লাহর হুকুমে, মানুষের কোনো কথায় নয়। ইবন কাসীর এ কথাকে জুড়ে দেন ৪৫:১৩ আয়াতের সঙ্গে: আকাশ ও পৃথিবীর সবকিছু তিনি বশ করে দিয়েছেন নিজের পক্ষ থেকে, অর্থাৎ নিজের অনুগ্রহ আর দয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Keeps the Command",
          "bn": "হুকুম কার হাতে"
        },
        "p": [
          {
            "en": "Ma'arif draws a mercy out of the arrangement itself. It was well within Allah's power to hand man the controls of these things. But had He done so, Ma'arif reasons, man himself would have been the loser, because human natures and wants and needs differ. If one person ordered a river to turn one way and another ordered it the opposite, the result would be sheer chaos. So Allah has kept the command of these things with Himself alone, while the benefit of them flows to human beings. The gift is fully real; the steering wheel is simply not handed over, and that withholding is part of the kindness.",
            "bn": "মাআরিফ এই বন্দোবস্তের ভেতর থেকেই এক রহমত টেনে বের করে। এসব জিনিসের আসল লাগাম মানুষের হাতে তুলে দেওয়া আল্লাহর সাধ্যের মধ্যেই ছিল। কিন্তু তা করলে, মাআরিফ যুক্তি দেয়, মানুষ নিজেই ক্ষতিগ্রস্ত হতো, কারণ মানুষের স্বভাব, চাওয়া আর প্রয়োজন একেকজনের একেক রকম। একজন যদি নদীকে হুকুম দিত এক দিকে ঘুরতে আর অন্যজন উল্টো দিকে, ফল হতো নিছক বিশৃঙ্খলা আর গোলমাল। তাই আল্লাহ এসব জিনিসের হুকুম কেবল নিজের হাতে রেখে দিয়েছেন, আর এগুলোর ফায়দা গড়িয়ে যায় মানুষের দিকে। দানটা পুরোপুরি সত্যি; লাগামটা শুধু তুলে দেওয়া হয়নি, আর সেই না-দেওয়াটাও দয়ার অংশ।"
          },
          {
            "en": "This fits how the mufassirun read the ships. al-Muyassar says He made the sea-going vessels run by His power and His command, to carry you and your goods to whatever lands and places you wish. The service is dependable precisely because He who directs it does not tire, does not forget, and quarrels with no rival will. To be served while another and wiser hand keeps the controls is, on this reading, safer than to hold them yourself. The mercy is not only in the gift but in who was trusted to run it.",
            "bn": "নৌযান নিয়ে তাফসীরকারদের ব্যাখ্যাও এর সঙ্গে মেলে। মুয়াসসার বলেন, আল্লাহ নিজের কুদরত আর হুকুমে সমুদ্রগামী জাহাজ চালান, যাতে তা তোমাদের আর তোমাদের মালপত্র যেখানে চাও সেখানে বয়ে নিয়ে যায়। এই সেবার উপর ভরসা করা যায় ঠিক এ কারণেই: যিনি এটা চালান, তিনি ক্লান্ত হন না, ভোলেন না, আর কোনো প্রতিদ্বন্দ্বীর ইচ্ছার সঙ্গে তাঁর টানাটানি নেই। এই ব্যাখ্যা অনুযায়ী, নিজে লাগাম ধরার চেয়ে নিরাপদ হলো সেবা পাওয়া, আর লাগামটা থাকুক আরও প্রজ্ঞাবান এক হাতে। রহমত শুধু দানের মধ্যে নয়, কার হাতে তা চালানোর ভার দেওয়া হলো, তার মধ্যেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships on a Heaving Sea",
          "bn": "উত্তাল সাগরে নৌযান"
        },
        "p": [
          {
            "en": "Wa-l-fulka tajri fi l-bahri bi-amrih, and the ships that run in the sea by His command. Ibn Kathir paints the picture: in the raging sea with its clashing waves, the ships run with their people on a fair wind, gently and steadily, carrying whatever they wish of trade and goods from land to land and region to region, bringing what is here over to there and what is there over to here, whatever people need and seek and want. as-Sa'di adds that from the sea itself you draw the ornaments you wear. And bi-amrih, at-Tabari says, means by His power and by His making the ships yield to you.",
            "bn": "ওয়াল ফুলকা তাজরী ফিল বাহরি বিআমরিহ, আর নৌযানগুলো সমুদ্রে চলে তাঁর হুকুমে। ইবন কাসীর ছবিটা এঁকে দেন: উত্তাল সাগর, ঢেউয়ের সঙ্গে ঢেউয়ের ধাক্কা, তার মধ্যেও জাহাজ আরোহীদের নিয়ে অনুকূল বাতাসে ধীরে, স্থিরভাবে চলে। মানুষ যে ব্যবসার মাল চায়, তা বয়ে নেয় এক দেশ থেকে আরেক দেশে, এক অঞ্চল থেকে আরেক অঞ্চলে। এখানকার জিনিস যায় ওখানে, ওখানকার জিনিস আসে এখানে, মানুষের যা দরকার, যা তারা খোঁজে আর চায়। সা'দী যোগ করেন, তোমরা যে গয়না পরো, তা-ও সাগর থেকেই তোলো। আর তাবারী বলেন, বিআমরিহ মানে তাঁর কুদরতে, আর জাহাজকে তোমাদের বশ করে দেওয়ায়।"
          },
          {
            "en": "There is an old reading-difference worth naming here, not because it changes the meaning but because the mufassirun themselves record it. at-Tabari and al-Qurtubi both note that the general reading of the reciters of the great cities is al-fulka in the accusative, tied to whatever is on the earth, so that the ships too stand among the subjected things. al-A'raj was reported to have read al-fulku in the nominative, as the start of a fresh sentence. at-Tabari settles on the accusative, following what he calls the consensus of the reciters, and al-Qurtubi reports the two readings side by side.",
            "bn": "এখানে একটা পুরনো কিরাআতের ভিন্নতা উল্লেখ করার মতো, অর্থ বদলায় বলে নয়, বরং তাফসীরকারেরা নিজেরাই তা লিখে রেখেছেন বলে। তাবারী আর কুরতুবী দুজনেই জানান, বড় বড় শহরের কারীদের সাধারণ পড়া হলো আল-ফুলকা নাসব দিয়ে, যা যুক্ত হয় পৃথিবীতে যা আছে তার সঙ্গে, ফলে নৌযানও বশ করা জিনিসের কাতারে দাঁড়ায়। আ'রাজ থেকে বর্ণিত যে তিনি পড়তেন আল-ফুলকু রফ দিয়ে, নতুন এক বাক্যের শুরু হিসেবে। তাবারী নাসবের পড়াতেই স্থির হন, যাকে তিনি বলেন কারীদের ইজমা, আর কুরতুবী দুটি পড়া পাশাপাশি তুলে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ceiling Overhead",
          "bn": "মাথার উপরের ছাদ"
        },
        "p": [
          {
            "en": "Wa-yumsiku l-sama'a an taqa'a 'ala l-ard, and He holds the sky back from falling upon the earth. at-Tabari reads an taqa'a as meaning that it not fall, and says Allah holds the sky by His power so that it does not come down. al-Qurtubi records the phrasings the grammarians reached for: out of aversion that it fall, or in the wording of the Kufans, so that it may not fall. He adds a striking gloss on the holding itself: His holding it is His creating stillness within it, state after state, moment upon moment, a thing renewed and not a thing left standing on its own.",
            "bn": "ওয়া ইউমসিকুস সামাআ আন তাকাআ আলাল আরদ, আর তিনি আকাশকে ধরে রাখেন, যাতে তা পৃথিবীর উপর ভেঙে না পড়ে। তাবারী বলেন, আন তাকাআ মানে যাতে তা না পড়ে; আল্লাহ নিজের কুদরতে আকাশ ধরে রাখেন, যেন তা নেমে না আসে। কুরতুবী ব্যাকরণবিদদের দেওয়া ব্যাখ্যাগুলো উল্লেখ করেন: তা পড়ে যাওয়া অপছন্দ করেন বলে, অথবা কূফীদের ভাষায়, যাতে তা না পড়ে। ধরে রাখা নিয়ে তিনি একটি চমৎকার ব্যাখ্যাও যোগ করেন: আকাশকে ধরে রাখা মানে তার ভেতরে স্থিরতা সৃষ্টি করা, অবস্থার পর অবস্থা, মুহূর্তের পর মুহূর্ত। এটা প্রতিনিয়ত নতুন করে ঘটে; আকাশ নিজে নিজে দাঁড়িয়ে নেই।"
          },
          {
            "en": "as-Sa'di and Ibn Kathir press the mercy inside the line. Were it not for His mercy and His power, as-Sa'di says, the sky would fall upon the earth and everything on it would perish; and he reaches for 35:41, that Allah holds the heavens and earth lest they cease, and none could hold them after Him. Ibn Kathir says the same: had He willed, He could let the sky fall, and whoever was under it would die, but by His gentleness and mercy and power He holds it. The classical readings stay here; they do not turn the line into a claim about how the heavens are physically built.",
            "bn": "সা'দী আর ইবন কাসীর এ বাক্যের ভেতরের রহমতের উপর জোর দেন। সা'দী বলেন, তাঁর রহমত আর কুদরত না থাকলে আকাশ পৃথিবীর উপর ভেঙে পড়ত, আর পৃথিবীর সবকিছু ধ্বংস হয়ে যেত। তিনি টেনে আনেন ৩৫:৪১ আয়াত: আল্লাহ আকাশ আর পৃথিবীকে ধরে রাখেন যাতে তারা টলে না যায়, আর টলে গেলে তিনি ছাড়া কেউ তাদের ধরে রাখতে পারত না। ইবন কাসীরও একই কথা বলেন: তিনি চাইলে আকাশকে পড়ে যেতে দিতে পারতেন, তখন এর নিচে যে থাকত সে মারা যেত; কিন্তু নিজের কোমলতা, রহমত আর কুদরতে তিনি তা ধরে রাখেন। ক্লাসিক তাফসীরকারেরা এখানেই থামেন; আকাশ বস্তুগতভাবে কীভাবে গড়া, এমন কোনো দাবি তাঁরা এ বাক্য থেকে বের করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Except by His Leave",
          "bn": "কেবল তাঁর অনুমতিতে"
        },
        "p": [
          {
            "en": "Illa bi-idhnih, except by His leave. The qualifier does not soften the holding; it dates it. al-Qurtubi reads it as except by Allah's leave to the sky to fall, so that it will fall by His leave, that is, by His will. In other words, the sky is held now, and it will come down only when He permits it, on the Day He has appointed. The restraint is not a standing law that runs on its own; it is a decision He keeps making, one He can one day unmake. What holds the ceiling up is a permission, and the permission is His.",
            "bn": "ইল্লা বিইযনিহ, কেবল তাঁর অনুমতিতে। এই শর্ত ধরে রাখাকে হালকা করে না, বরং তার একটা মেয়াদ বেঁধে দেয়। কুরতুবীর ব্যাখ্যা: আল্লাহ যখন আকাশকে পড়ার অনুমতি দেবেন, তখনই তা পড়বে, অর্থাৎ তাঁর ইচ্ছায়। সোজা কথায়, আকাশকে এখন ধরে রাখা হয়েছে, আর তা নেমে আসবে কেবল তখনই, যখন তিনি অনুমতি দেবেন, তাঁর ঠিক করা সেই দিনে। এই ধরে রাখা এমন কোনো স্থায়ী নিয়ম নয় যা নিজে নিজে চলে; এ এমন এক সিদ্ধান্ত যা তিনি প্রতিনিয়ত নিয়ে চলেছেন, আর একদিন তা তুলে নিতেও পারেন। ছাদটাকে যা ধরে রেখেছে তা একটা অনুমতি, আর অনুমতিটা তাঁর।"
          },
          {
            "en": "It is worth marking what the mufassirun do not do with this clause. They do not read it as a description of physical forces, and they do not treat by His leave as a gap waiting for a later theory to fill. They keep it exactly where the verse keeps it: as evidence that the sky's staying up is not automatic but permitted, and that the permission belongs to Allah alone. That is the whole weight the tafsir lays on the word, and for the verse's own argument it is enough, because the point was never mechanics but mercy.",
            "bn": "এই অংশ নিয়ে তাফসীরকারেরা কী করেন না, সেটাও খেয়াল করার মতো। তাঁরা একে বস্তুগত শক্তির বর্ণনা হিসেবে পড়েন না, আর 'তাঁর অনুমতিতে' কথাটাকে এমন ফাঁক হিসেবেও দেখেন না, যা পরে কোনো তত্ত্ব এসে ভরাট করবে। আয়াত একে যেখানে রেখেছে, তাঁরাও ঠিক সেখানেই রাখেন: আকাশ আপনাআপনি টিকে নেই, টিকে আছে অনুমতিতে, আর সেই অনুমতি কেবল আল্লাহর। তাফসীর এ শব্দের উপর এটুকুই ভার দেয়। আয়াতের নিজের যুক্তির জন্য এটুকুই যথেষ্ট, কারণ কথাটা কখনো যন্ত্রকৌশল নিয়ে ছিল না, ছিল দয়া নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kinder Than a Mother",
          "bn": "মায়ের চেয়ে বেশি দয়াবান"
        },
        "p": [
          {
            "en": "The verse seals all of this with inna llaha bi-n-nasi la-ra'ufun rahim, indeed Allah is, to people, Kind and Merciful. at-Tabari joins the ending straight to what came before: out of His ra'fa and His rahma He holds the sky from falling and He subjected for them all that the verse described, as a favour poured out upon them. as-Sa'di goes further still: He is more merciful to them than their own parents are, and than they are to themselves; He wants good for them while they want harm and hurt for their own souls; and of His mercy is that He subjected for them the things He subjected.",
            "bn": "এই সবকিছুর শেষে আয়াত বলে: ইন্নাল্লাহা বিন্নাসি লারাউফুন রাহীম, নিশ্চয় আল্লাহ মানুষের প্রতি বড়ই স্নেহশীল, বড়ই দয়াবান। তাবারী এই শেষ কথাটাকে সরাসরি আগের কথার সঙ্গে জুড়ে দেন: নিজের রাফাত আর রহমত থেকেই তিনি আকাশকে পড়া থেকে ধরে রাখেন, আর আয়াতে যা কিছুর কথা এল সবই মানুষের বশ করে দিয়েছেন, তাদের উপর ঢেলে দেওয়া অনুগ্রহ হিসেবে। সা'দী আরও এগিয়ে বলেন: তিনি মানুষের প্রতি তাদের বাবা-মায়ের চেয়েও দয়ালু, তারা নিজেরা নিজেদের প্রতি যতটা, তার চেয়েও বেশি। তিনি তাদের ভালো চান, অথচ তারা নিজেরাই নিজেদের জন্য ক্ষতি আর কষ্ট চায়। যা কিছু তিনি বশ করে দিয়েছেন, তা-ও তাঁর দয়ারই অংশ।"
          },
          {
            "en": "Ibn Kathir hears something sharper. Kind to people, he says, even with their wrongdoing; he sets beside it 13:6, your Lord forgives people despite it, though He is severe in punishment. On mercy that outreaches a parent's, the plainest sound report is Bukhari's, from Umar (RA): captives were brought before the Prophet, and a woman among them, her breast heavy with milk, would snatch any child she found and nurse it. He asked, Do you think this woman would throw her child into the fire? They said no, not while she could help it. He said, Allah is more merciful to His servants than this woman to her child.",
            "bn": "ইবন কাসীর এখানে আরও তীক্ষ্ণ একটা কথা শোনেন। তিনি বলেন, মানুষের প্রতি স্নেহশীল, তাদের জুলুম সত্ত্বেও। এর পাশে তিনি রাখেন ১৩:৬ আয়াত: তোমার রব মানুষের সীমালঙ্ঘন সত্ত্বেও তাদের ক্ষমা করেন, যদিও তোমার রব শাস্তিদানেও কঠোর। বাবা-মায়ের দয়াকেও ছাড়িয়ে যাওয়া এই রহমত নিয়ে সবচেয়ে স্পষ্ট সহীহ বর্ণনাটি বুখারীর, উমার ইবনুল খাত্তাব (রাঃ) থেকে: নবী ﷺ-এর সামনে কিছু বন্দি আনা হলো। তাদের মধ্যে এক মহিলার বুক দুধে ভরা; বন্দিদের মধ্যে যে শিশুকেই পেত, তুলে নিয়ে দুধ খাওয়াত। নবী ﷺ জিজ্ঞেস করলেন, তোমাদের কী মনে হয়, এই মহিলা কি নিজের সন্তানকে আগুনে ছুড়ে ফেলবে? তারা বলল, না, তার সাধ্যে যতক্ষণ কুলায়, কখনো ফেলবে না। তিনি বললেন, এই মহিলা নিজের সন্তানের প্রতি যতটা দয়ালু, আল্লাহ তাঁর বান্দাদের প্রতি তার চেয়েও বেশি দয়ালু।"
          }
        ]
      },
      {
        "h": {
          "en": "From Use to Worship",
          "bn": "ব্যবহার থেকে ইবাদতে"
        },
        "p": [
          {
            "en": "Set the pieces in the order the verse sets them and the argument stands plain. Earth subjected, ships running, a sky held up, and then the reason for all of it: because He is Kind, Merciful. The subjection is not neutral machinery; each item is offered as evidence of a kindness. Ma'arif's point returns here with weight: the command stays with Allah and the benefit comes to you, which means every working thing around you is a gift you never steered into place. as-Sa'di names the whole list, once more, as an instance of His mercy poured out.",
            "bn": "আয়াত যে ক্রমে টুকরোগুলো সাজিয়েছে, সেই ক্রমে সাজালেই যুক্তিটা পরিষ্কার হয়ে যায়। মাটি বশ করা, নৌযান চলছে, আকাশ ধরে রাখা, তারপর এ সবকিছুর কারণ: তিনি স্নেহশীল, দয়াবান। এই বশ করে দেওয়া কোনো নিরপেক্ষ যন্ত্রব্যবস্থা নয়; প্রতিটি জিনিস সামনে আনা হয়েছে দয়ার প্রমাণ হিসেবে। মাআরিফের কথাটা এখানে নতুন ওজন নিয়ে ফিরে আসে: হুকুম থাকে আল্লাহর হাতে, আর ফায়দা আসে আপনার কাছে। মানে, আপনার চারপাশে যা কিছু কাজ করে চলেছে, তার প্রতিটিই এমন এক দান, যা আপনি কখনো নিজে চালিয়ে জায়গামতো বসাননি। সা'দী গোটা তালিকাটাকে আরেকবার তাঁর ঢেলে দেওয়া দয়ার নমুনা বলে উল্লেখ করেন।"
          },
          {
            "en": "The next verse turns the screw: He is the One who gave you life, then will cause you to die, then will give you life again, and yet man is deeply ungrateful (22:66). The kindness of this verse is set directly against the ingratitude of the one after it. So the seen thing the opening asked about was never meant to end in the seeing. To notice the earth bent to your use, the ship carried safe across the waves, the sky held up one more day, and then to name the One behind them all and turn to Him, that is what the look was always for.",
            "bn": "পরের আয়াত কথাটাকে আরও ধারালো করে: তিনিই তোমাদের জীবন দিয়েছেন, তারপর মৃত্যু দেবেন, তারপর আবার জীবিত করবেন, তবু মানুষ বড়ই অকৃতজ্ঞ (২২:৬৬)। এই আয়াতের দয়াকে সরাসরি দাঁড় করানো হয়েছে পরের আয়াতের অকৃতজ্ঞতার মুখোমুখি। তাই শুরুর প্রশ্নে যে দেখার কথা ছিল, তা শুধু দেখাতেই থেমে থাকার জন্য ছিল না। মাটি আপনার কাজে লেগে আছে, নৌযান ঢেউ পেরিয়ে নিরাপদে পৌঁছে দিচ্ছে, আকাশ আরও একটা দিন ধরে রাখা আছে, এসব খেয়াল করা, তারপর এসবের পেছনে যিনি আছেন তাঁকে চেনা আর তাঁর দিকে ফেরা: দেখার উদ্দেশ্য বরাবর এটাই ছিল।"
          }
        ]
      }
    ]
  },
  "22:67": {
    "sections": [
      {
        "h": {
          "en": "After Man Is Called Ungrateful",
          "bn": "অকৃতজ্ঞতার পরে ইবাদতের কথা"
        },
        "p": [
          {
            "en": "Li-kulli ummatin ja'alna mansakan hum nasikuhu: for every community We appointed a mansak which they perform. The verse comes straight after a run of signs. Verses 22:63 to 22:66 show rain greening the earth, the earth and the ships made to serve, the sky held from falling, and life given, taken and given again, closing on a blunt line: indeed, man is ungrateful. Our verse turns from what Allah gives to how He is worshipped, and to those who quarrelled over it.",
            "bn": "লিকুল্লি উম্মাতিন জাআলনা মানসাকান হুম নাসিকূহু: প্রত্যেক উম্মতের জন্য আমি এক মানসাক নির্ধারণ করেছি, যা তারা পালন করে। আয়াতটি এসেছে একের পর এক নিদর্শনের ঠিক পরে। ২২:৬৩ থেকে ২২:৬৬ আয়াতে বৃষ্টিতে মাটি সবুজ হয়, পৃথিবী আর নৌযান মানুষের কাজে লাগে, আকাশকে পড়ে যাওয়া থেকে ধরে রাখা হয়, জীবন দেওয়া হয়, নেওয়া হয়, আবার দেওয়া হয়। শেষ হয় এক কাটা কাটা বাক্যে: মানুষ বড়ই অকৃতজ্ঞ। আমাদের আয়াত আল্লাহর দানের কথা থেকে চলে আসে তাঁর ইবাদতের ধরনে, আর তা নিয়ে যারা বিবাদ করত তাদের কথায়।"
          },
          {
            "en": "The surah has used almost these words before. Verse 22:34 opens wa-li-kulli ummatin ja'alna mansakan, then speaks of Allah's name mentioned over the livestock and of good news for the humble. That verse belongs to the sacrifice; this one belongs to a dispute and a call. The next verse, 22:68, gives the Prophet ﷺ words for a dispute that persists: say, Allah knows best what you do. Here the subject is the ground under those words.",
            "bn": "প্রায় এই শব্দগুলো সূরাটি আগেও ব্যবহার করেছে। ২২:৩৪ আয়াত শুরু হয় ওয়া লিকুল্লি উম্মাতিন জাআলনা মানসাকান দিয়ে, তারপর বলে গবাদি পশুর উপর আল্লাহর নাম নেওয়ার কথা, আর বিনয়ীদের সুসংবাদের কথা। সে আয়াতের জায়গা কুরবানি। এ আয়াতের জায়গা একটা বিবাদ আর একটা দাওয়াত। পরের আয়াত, ২২:৬৮, বিবাদ না থামলে নবী ﷺ-কে বলার কথা শিখিয়ে দেয়: বলো, তোমরা যা কর আল্লাহ তা ভালো জানেন। এখানে আলোচনা সেই কথার নিচের ভিত নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Festival, Blood, or Law",
          "bn": "উৎসব, রক্ত, নাকি শরীয়ত"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over which mansak is meant. From Ibn 'Abbas, through 'Ali ibn Abi Talha, he reports a single word: 'id, a festival, the one each nation keeps by habit. From Mujahid he reports the shedding of blood at Makka, and in a second chain, on hum nasikuhu, the shedding of the blood of the hady, the animals sent as offerings. From Qatada he reports two words together: slaughter and Hajj. Three early authorities give three different pictures of one noun.",
            "bn": "তাবারী শুরুতেই বলেন, কোন মানসাক বোঝানো হয়েছে তা নিয়ে তাফসীরকারদের মতভেদ আছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি একটিমাত্র শব্দ আনেন: ঈদ, অর্থাৎ উৎসব, যা প্রত্যেক জাতি অভ্যাসমতো পালন করে। মুজাহিদ থেকে আনেন মক্কায় রক্ত প্রবাহিত করা। আরেক সূত্রে হুম নাসিকূহুর ব্যাখ্যায় মুজাহিদ বলেন: হাদির রক্ত প্রবাহিত করা, অর্থাৎ কুরবানির জন্য পাঠানো পশুর রক্ত। কাতাদা থেকে আনেন দুটি শব্দ একসঙ্গে: জবাই আর হজ্জ। প্রথম যুগের তিনজন একই শব্দের তিন রকম ছবি দেন।"
          },
          {
            "en": "Al-Baghawi widens the list. From Ibn 'Abbas he reports a shari'a they act on, and, as a second report from him, a festival. From Qatada and Mujahid he gives a place of offering where they slaughter. Then come two views introduced only with qila, it is said: a place of worship, and a familiar place people grow attached to. Al-Qurtubi gives one gloss, shar', a law. Al-Muyassar runs the same way: a law and an act of worship that Allah commanded each past nation, which it carried out.",
            "bn": "বাগাভী তালিকাটা আরও বড় করেন। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: এমন শরীয়ত, যার উপর তারা আমল করে। তাঁর থেকেই দ্বিতীয় বর্ণনায় আনেন: উৎসব। কাতাদা ও মুজাহিদ থেকে আনেন কুরবানির জায়গা, যেখানে তারা জবাই করে। তারপর 'কীলা', অর্থাৎ 'বলা হয়' বলে আরও দুটি মত দেন: ইবাদতের জায়গা, আর এমন পরিচিত জায়গা যার প্রতি মানুষের টান জন্মে যায়। কুরতুবী একটিই অর্থ দেন: শার', অর্থাৎ বিধান। মুয়াসসারও একই পথে: আগের প্রত্যেক জাতিকে আল্লাহ এক শরীয়ত আর এক ইবাদতের হুকুম দিয়েছিলেন, আর তারা তা পালন করত।"
          },
          {
            "en": "Ma'arif al-Qur'an reports that most commentators take mansak here as the general rules of a shari'a, naming Ibn Jarir, Ibn Kathir, al-Qurtubi and Ruh al-Ma'ani, though at-Tabari's fetched text, as shown below, settles on something narrower. As-Sa'di holds both sides at once: ma'bad wa 'ibada, a place and an act of worship, which may differ between nations in some matters while agreeing on justice and wisdom. He cites 5:48: to each of you We prescribed a law and a method.",
            "bn": "মাআরিফুল কুরআন জানায়, বেশির ভাগ তাফসীরকার এখানে মানসাক বলতে শরীয়তের সাধারণ বিধান বোঝেন। এ দলে সে ইবন জারীর, ইবন কাসীর, কুরতুবী ও রূহুল মাআনীর নাম নেয়। তবে তাবারীর যে লেখা আমরা হাতে পেয়েছি, তা নিচে দেখা যাবে, আরও সংকীর্ণ এক অর্থে থামে। সা'দী শব্দটির দুই দিকই একসঙ্গে ধরেন: মা'বাদ ওয়া ইবাদা, ইবাদতের জায়গা এবং ইবাদতের কাজ। জাতিভেদে কিছু বিষয়ে তা আলাদা হতে পারে, কিন্তু ন্যায় আর হিকমতে সবাই এক। তিনি ৫:৪৮ উদ্ধৃত করেন: তোমাদের প্রত্যেকের জন্য আমি নির্ধারণ করেছি এক শরীয়ত আর এক পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pronoun in Nasikuhu",
          "bn": "নাসিকূহুর সর্বনামটি"
        },
        "p": [
          {
            "en": "The root sense pulls towards place. Ibn Kathir relays Ibn Jarir: every prophet's nation had its mansak, and in the speech of the Arabs a mansak is first the place a person frequents and returns to, for good or for evil; hence the rites of Hajj are called manasik, because people keep returning to them and staying at them. Ma'arif al-Qur'an gives the same root sense and adds the prayer of 2:128, show us our manasik, for ways of worship.",
            "bn": "শব্দটির মূল অর্থ টানে জায়গার দিকে। ইবন কাসীর ইবন জারীরের কথা আনেন: প্রত্যেক নবীর উম্মতের ছিল নিজস্ব মানসাক। আরবদের ভাষায় মানসাক আসলে সেই জায়গা, যেখানে মানুষ বারবার যায়, বারবার ফিরে আসে, ভালো কাজে হোক বা মন্দ কাজে। তিনি বলেন, এ কারণেই হজ্জের আমলগুলোকে মানাসিক বলা হয়, কারণ মানুষ বারবার সেগুলোর কাছে ফিরে যায় আর সেখানে অবস্থান করে। মাআরিফুল কুরআনও একই মূল অর্থ দেয়, আর ইবাদতের নিয়ম অর্থে শব্দটির ব্যবহার দেখাতে ২:১২৮ আয়াতের দোয়া আনে: আমাদের মানাসিক আমাদের দেখিয়ে দাও।"
          },
          {
            "en": "Al-Qurtubi reads the verse's own grammar the other way. Hum nasikuhu, they perform it, shows that the mansak is a masdar, the act itself, he argues; had it meant the place, the phrase would have been hum nasikuna fihi, they perform rites in it. The glosses of the others agree on the act: Ibn Kathir has fa'iluhu, doing it, and al-Qurtubi and al-Baghawi have 'amiluna bihi, acting on it.",
            "bn": "কুরতুবী আয়াতের নিজের ব্যাকরণ থেকে উল্টো দিকে যান। তাঁর যুক্তি: হুম নাসিকূহু, তারা তা পালন করে, এ কথা দেখায় যে মানসাক এখানে মাসদার, অর্থাৎ কাজটাই। জায়গা বোঝালে বলা হতো হুম নাসিকূনা ফীহি, তারা সেখানে ইবাদত করে। অন্যদের ব্যাখ্যাও কাজের দিকেই যায়। ইবন কাসীর বলেন ফাইলূহু, তারা তা করে। কুরতুবী ও বাগাভী বলেন আমিলূনা বিহি, তারা তার উপর আমল করে।"
          },
          {
            "en": "At-Tabari, after laying out his reports, chooses the narrowest reading. The mansak meant here, he says, is the shedding of blood on the days of sacrifice at Mina, because those were the rites over which the idolaters disputed with the Messenger ﷺ. He grants that they also argued over the blood of slaughtered livestock, as Allah reports of them in Surat al-An'am, but that was not a rite; rites are only offerings, hady or udhiyya. For him the occasion of the quarrel decides the meaning of the word.",
            "bn": "তাবারী সব বর্ণনা সাজিয়ে দেওয়ার পর সবচেয়ে সংকীর্ণ অর্থটি বেছে নেন। তাঁর মতে এখানে মানসাক মানে মিনায় কুরবানির দিনগুলোতে রক্ত প্রবাহিত করা। কারণ মুশরিকরা রাসূল ﷺ-এর সঙ্গে ঠিক এই আমলগুলো নিয়েই তর্ক করেছিল। তিনি মানেন, সাধারণ গবাদি পশু জবাইয়ের রক্ত নিয়েও তারা তর্ক করেছিল, যেমন সূরা আনআমে আল্লাহ তাদের কথা জানিয়েছেন। কিন্তু সেটা কোনো ইবাদতের আমল ছিল না। ইবাদতের আমল তো কেবল হাদি বা উদহিয়া, অর্থাৎ কুরবানি। তাঁর কাছে ঝগড়ার উপলক্ষই শব্দটির অর্থ ঠিক করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Appointed by Law or Decree",
          "bn": "শরীয়তে নির্ধারিত, নাকি তাকদীরে"
        },
        "p": [
          {
            "en": "Ibn Kathir does not decide which kind of appointing ja'alna means; he sets out both. If it is by law, each prophet's nation given its rites, then those told not to contend are the idolaters. If it is by decree, as in 2:148, for each there is a direction he turns to, then the pronoun in hum nasikuhu returns to those nations: they act by Allah's decree and will, so do not let their contention move you or turn you from the truth you are on.",
            "bn": "জাআলনা দিয়ে কোন ধরনের নির্ধারণ বোঝানো হয়েছে, ইবন কাসীর তা চূড়ান্ত করেন না। তিনি দুটো সম্ভাবনাই সামনে রাখেন। যদি শরীয়তের মাধ্যমে নির্ধারণ হয়, অর্থাৎ প্রত্যেক নবীর উম্মতকে তার ইবাদতের নিয়ম দেওয়া হয়েছে, তাহলে যাদের বিবাদ করতে নিষেধ করা হচ্ছে তারা মুশরিকরা। আর যদি তাকদীরের মাধ্যমে নির্ধারণ হয়, যেমন ২:১৪৮ আয়াতে আছে, প্রত্যেকের এক দিক আছে যেদিকে সে মুখ ফেরায়, তাহলে হুম নাসিকূহুর সর্বনাম ফিরে যায় ওই জাতিগুলোর দিকে। তারা যা করে, আল্লাহর তাকদীর আর ইচ্ছাতেই করে। তাই তিনি বলেন, তাদের বিবাদ যেন নবী ﷺ-কে নাড়া না দেয়, তিনি যে সত্যের উপর আছেন তা থেকে সরিয়ে না দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a line between this verse and 22:34. There, it says, mansak belongs to the Hajj and means the sacrifice of animals; here it means the rules of slaughter or of worship in general, which is why this verse, unlike 22:34, opens without the conjunction wa. It records two interpretations: one, from Ruh al-Ma'ani, makes the verse an answer to an argument over slaughter; the other, which it calls the view of most commentators, makes mansak the whole shari'a.",
            "bn": "মাআরিফুল কুরআন এ আয়াত আর ২২:৩৪ আয়াতের মধ্যে একটা পার্থক্য টানে। তার মতে সেখানে মানসাক হজ্জের আমলের অংশ, অর্থ পশু কুরবানি। আর এখানে অর্থ জবাইয়ের নিয়ম, কিংবা ইবাদতের সাধারণ বিধান। সে ব্যাখ্যা করে, এ কারণেই ২২:৩৪ আয়াতের মতো এ আয়াতের শুরুতে 'ওয়া' অব্যয়টি নেই। সে দুটি ব্যাখ্যা উল্লেখ করে। রূহুল মাআনী থেকে নেওয়া প্রথমটিতে আয়াতটি জবাই নিয়ে এক তর্কের জবাব। দ্বিতীয়টি, যাকে সে বেশির ভাগ তাফসীরকারের মত বলে, মানসাককে গোটা শরীয়ত অর্থে নেয়।"
          },
          {
            "en": "It then reconciles them: the verse may have come down over one dispute about slaughter, yet its words reach every ruling. In its account each nation's shari'a bound it until the next came, so no one may dispute the latest with the Prophet ﷺ because an older law differed. Al-Muyassar runs close: let the idolaters of Quraysh not contend with you over your shari'a and the rites Allah commanded you. These are the commentators' positions; the article chooses none.",
            "bn": "এরপর মাআরিফুল কুরআন দুটিকে মিলিয়ে দেয়। আয়াতটি হয়তো জবাই নিয়ে একটি বিবাদ উপলক্ষে নাযিল হয়েছে, কিন্তু এর শব্দ সব বিধানেই পৌঁছায়। তাই দুই ব্যাখ্যায় কোনো সংঘাত নেই। তার বর্ণনায় প্রত্যেক জাতিকে এমন শরীয়ত দেওয়া হয়েছিল, যা পরেরটি আসা পর্যন্ত তার উপর বাধ্যতামূলক ছিল। পুরোনো কোনো বিধান আলাদা ছিল বলে সর্বশেষ শরীয়ত নিয়ে নবী ﷺ-এর সঙ্গে বিবাদ করার অধিকার কারও নেই। মুয়াসসারের কথাও কাছাকাছি: হে রাসূল, কুরাইশের মুশরিকরা যেন তোমার শরীয়ত আর আল্লাহর দেওয়া ইবাদতের নিয়ম নিয়ে তোমার সঙ্গে বিবাদ না করে। এগুলো তাফসীরকারদের মত, পাশাপাশি রাখা হলো। এ লেখা কোনোটিকেই বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Allah Killed, They Said",
          "bn": "মরা পশু নিয়ে তাদের যুক্তি"
        },
        "p": [
          {
            "en": "What was the quarrel? At-Tabari, explaining fa-la yunazi'unnaka fi al-amr, quotes the idolaters' saying: do you eat what you have killed, and not eat the carrion that Allah killed? Let them not contend with you, Muhammad, over your slaughter and your rite, he writes, for you have more right to the truth than they do. He quotes Mujahid on fi al-amr: the slaughter. As-Sa'di reports the same saying and calls it a corrupt analogy, one of their objections alongside the claim in 2:275 that trade is only like usury.",
            "bn": "ঝগড়াটা কী নিয়ে ছিল? ফালা ইউনাযিউন্নাকা ফিল আমর ব্যাখ্যা করতে গিয়ে তাবারী মুশরিকদের কথাটা তুলে আনেন: তোমরা নিজেরা যা মারো তা খাও, আর আল্লাহ যে মরা পশু মেরেছেন তা খাও না? তিনি লেখেন, হে মুহাম্মাদ, তারা যেন তোমার জবাই আর তোমার ইবাদত নিয়ে তোমার সঙ্গে বিবাদ না করে, কারণ সত্যের উপর তাদের চেয়ে তোমার হক বেশি। ফিল আমর সম্পর্কে তিনি মুজাহিদের কথা আনেন: অর্থাৎ জবাই। সা'দীও একই কথা উল্লেখ করে একে ভ্রান্ত কিয়াস বলেন। তাঁর মতে এটা তাদের আরেক আপত্তির মতোই, যা ২:২৭৫ আয়াতে আছে: ব্যবসা তো সুদেরই মতো।"
          },
          {
            "en": "Whether that argument occasioned the verse is reported less firmly. Al-Qurtubi writes that a group narrated, rawat firqa, that it came down over the disbelievers' arguing about slaughtered animals, and refers back to al-An'am. Al-Baghawi says it came down about Budayl ibn Warqa', Bishr ibn Sufyan and Yazid ibn Khunays, who asked the Companions why they ate what they killed and not what Allah had killed. He gives no chain. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, gives it as one interpretation of two.",
            "bn": "এই তর্কই আয়াত নাযিলের উপলক্ষ কি না, সে বর্ণনা ততটা দৃঢ় নয়। কুরতুবী লেখেন, 'রাওয়াত ফিরকা', একদল বর্ণনা করেছে যে জবাই করা পশু নিয়ে কাফিরদের তর্কের কারণে আয়াতটি নাযিল হয়েছে। আর এ আলোচনার জন্য তিনি সূরা আনআমের দিকে ইঙ্গিত করেন। বাগাভী বলেন, আয়াতটি নাযিল হয়েছে বুদাইল ইবন ওয়ারকা, বিশর ইবন সুফিয়ান আর ইয়াযীদ ইবন খুনাইস সম্পর্কে। তারা সাহাবীদের জিজ্ঞেস করেছিল, নিজেরা যা মারো তা খাও, আর আল্লাহ যা মেরেছেন তা খাও না কেন? তিনি কোনো সনদ দেন না। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে এটিকে দুই ব্যাখ্যার একটি হিসেবে রাখে।"
          },
          {
            "en": "So the occasion stands as a report the commentators relay, which the fetched texts do not establish, and the three names belong to al-Baghawi alone. Ma'arif, again from Ruh al-Ma'ani, adds that carrion was forbidden in all the earlier codes too, so the objection had no footing even there. Read with al-Qurtubi's gloss, that there were laws in every age, the verse's wording makes its point without the report: each nation received its mansak from Allah, and the Prophet ﷺ received his.",
            "bn": "তাই এ উপলক্ষ এমন এক বর্ণনা, যা তাফসীরকারেরা উল্লেখ করেন, কিন্তু আমাদের হাতে থাকা লেখাগুলো তা প্রতিষ্ঠিত করে না। আর তিনজনের নাম কেবল বাগাভীর বর্ণনায় আছে। মাআরিফুল কুরআন আবারও রূহুল মাআনীর বরাতে যোগ করে, আগের সব শরীয়তেও মরা পশু খাওয়া হারাম ছিল। ফলে পুরোনো বিধানেও এ আপত্তির কোনো ভিত্তি ছিল না। কুরতুবীর কথা, প্রত্যেক যুগেই শরীয়ত ছিল, সেটা মাথায় রেখে পড়লে আয়াতের শব্দই বর্ণনা ছাড়া কথাটা বুঝিয়ে দেয়। প্রত্যেক জাতি তার মানসাক পেয়েছে আল্লাহর কাছ থেকে, আর নবী ﷺ পেয়েছেন তাঁর নিজেরটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Worded to Them, Meant for Him",
          "bn": "শব্দে তারা, উদ্দেশ্যে তিনি"
        },
        "p": [
          {
            "en": "Fa-la yunazi'unnaka: let them not contend with you. The command is grammatically aimed at the disbelievers, yet az-Zajjaj, whom both al-Qurtubi and al-Baghawi relay, reads it as: do not you contend with them. That works only for a verb of mutual action. Al-Baghawi explains that munaza'a, like mukhasama, needs two to be complete, so when one of them leaves off, no dispute remains. Al-Qurtubi asks how it can say let them not, when they did contend with him, and answers in the same way.",
            "bn": "ফালা ইউনাযিউন্নাকা: তারা যেন তোমার সঙ্গে বিবাদ না করে। ব্যাকরণে নিষেধটা কাফিরদের দিকে। কিন্তু যাজ্জাজ, যাঁর কথা কুরতুবী ও বাগাভী দুজনেই আনেন, এর অর্থ করেন: তুমি তাদের সঙ্গে বিবাদ করো না। এমন অর্থ চলে কেবল সেই ক্রিয়ায়, যেখানে কাজটা দুই পক্ষের মধ্যে হয়। বাগাভী বুঝিয়ে বলেন, মুনাযাআ, মুখাসামার মতোই, দুজন ছাড়া পূর্ণ হয় না। একজন ছেড়ে দিলে বিবাদ আর থাকে না। কুরতুবী প্রশ্ন তোলেন, তারা তো বিবাদ করেছিলই, তাহলে 'তারা যেন না করে' বলা হলো কীভাবে? উত্তরও তিনি দেন একইভাবে।"
          },
          {
            "en": "Al-Qurtubi adds that the verse came down before the command to fight, and records a different reading from Abu Mijlaz: fa-la yanzi'annaka, from naza'a, to pull away, which he glosses as let them not get the better of you in your religion. The body of reciters read it from munaza'a. In both readings, he says, the prohibition is worded to the disbelievers and the Prophet ﷺ is the one meant. Either way the sentence is a direction for the road ahead, and the assurance comes in the same verse.",
            "bn": "কুরতুবী আরও বলেন, আয়াতটি যুদ্ধের নির্দেশ আসার আগে নাযিল হয়েছে। তিনি আবু মিজলাযের একটি ভিন্ন কিরাআতও উল্লেখ করেন: ফালা ইয়ানযিআন্নাকা, নাযাআ থেকে, যার অর্থ টেনে সরিয়ে নেওয়া। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: তোমার দ্বীনের ব্যাপারে তারা যেন তোমাকে পরাস্ত করতে না পারে। সাধারণ কারীরা পড়েন মুনাযাআ থেকে। তিনি বলেন, দুই কিরাআতেই নিষেধের শব্দ কাফিরদের উদ্দেশে, আর উদ্দিষ্ট নবী ﷺ। যেভাবেই পড়া হোক, বাক্যটি সামনের পথচলার নির্দেশ। আর আশ্বাসটাও আসে একই আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Root Before the Branches",
          "bn": "ডালপালার আগে শিকড়"
        },
        "p": [
          {
            "en": "As-Sa'di draws a method out of the verse. Once a messenger's message is established by its proofs, all he brings is to be received with acceptance, and objection set aside. The deniers instead picked at single rulings, like the argument over carrion, while rejecting the message itself. Such objections, he says, need not be answered one by one: li-kulli maqamin maqal, every situation has its fitting word. If such a person claims he argues to be guided, the discussion is whether the message is established; staying on the detail shows his aim is obstinacy.",
            "bn": "সা'দী আয়াতটি থেকে একটা পদ্ধতি বের করে আনেন। রাসূলের রিসালাত দলিল দিয়ে প্রমাণিত হয়ে গেলে তিনি যা আনেন সবই মেনে নিতে হয়, আপত্তি ছেড়ে দিতে হয়। কিন্তু অস্বীকারকারীরা আলাদা আলাদা বিধানে খুঁত ধরত, যেমন মরা পশুর তর্ক, অথচ রিসালাতটাকেই মানত না। তাঁর মতে এমন আপত্তির জবাব একটা একটা করে দেওয়া জরুরি নয়। লিকুল্লি মাকামিন মাকাল: প্রত্যেক অবস্থার জন্য আছে তার উপযুক্ত কথা। এমন কেউ যদি দাবি করে যে সঠিক পথ পেতেই তর্ক করছে, তাহলে আলোচনা হবে রিসালাত প্রমাণিত কি না, তা নিয়ে। আর শুধু খুঁটিনাটিতে আটকে থাকলে বোঝা যায়, তার উদ্দেশ্য জেদ।"
          },
          {
            "en": "Yet as-Sa'di does not set reason aside. The closing words, innaka la-'ala hudan mustaqim, also point, he says, to answers for those who object to particular rulings, answers given by sound reason. Hudan describes everything the Messenger brought, in its roots and its branches alike, and these are matters whose goodness, justice and wisdom are recognised by sound reason and an unspoiled fitra. That, he adds, is learned by reflecting on the details of what is commanded and what is forbidden.",
            "bn": "তবু সা'দী যুক্তিকে বাদ দেন না। তিনি বলেন, আয়াতের শেষ কথা, ইন্নাকা লাআলা হুদাম মুস্তাকীম, বিশেষ বিশেষ বিধানে যারা আপত্তি তোলে তাদের জবাবের দিকেও ইশারা করে, সুস্থ যুক্তির জবাব। রাসূল যা কিছু এনেছেন, মূলনীতি হোক বা শাখা-প্রশাখা, সবই হুদা। আর এগুলো এমন বিষয়, যার সৌন্দর্য, ইনসাফ আর হিকমত সুস্থ বুদ্ধি আর নির্মল ফিতরাত চিনে নেয়। তিনি যোগ করেন, কী আদেশ করা হয়েছে আর কী নিষেধ, তার খুঁটিনাটি নিয়ে চিন্তা করলেই তা জানা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain Footing, Open Call",
          "bn": "নিশ্চিত পায়ে, খোলা দাওয়াত"
        },
        "p": [
          {
            "en": "Wad'u ila rabbik: and invite to your Lord. At-Tabari keeps the call inside the dispute: invite those who contend over your rite to follow your Lord's command in it, eating only what they slaughter after following you and leaving slaughter for idols. Al-Qurtubi makes it a call to His oneness, His religion and faith in Him; al-Muyassar, to your Lord's oneness, sincere worship and His command. Ibn Kathir sets beside it 28:87: never let them avert you from the verses of Allah after they have been revealed to you, and invite to your Lord.",
            "bn": "ওয়াদউ ইলা রাব্বিক: আর তোমার রবের দিকে ডাকো। তাবারী দাওয়াতটাকে বিবাদের ভেতরেই রাখেন: যারা তোমার ইবাদত নিয়ে বিবাদ করে, তাদের ডাকো এ বিষয়ে তোমার রবের হুকুম মানতে। অর্থাৎ তোমার অনুসরণ করার পর তারা যা জবাই করবে কেবল তা-ই খাবে, আর দেবদেবী ও মূর্তির নামে জবাই থেকে দূরে থাকবে। কুরতুবীর মতে দাওয়াত তাঁর তাওহীদ, তাঁর দ্বীন আর তাঁর উপর ঈমানের দিকে। মুয়াসসারের মতে রবের তাওহীদ, তাঁর জন্য খাঁটি ইবাদত আর তাঁর হুকুম মানার দিকে। ইবন কাসীর এর পাশে রাখেন ২৮:৮৭ আয়াত: আল্লাহর আয়াত তোমার কাছে নাযিল হওয়ার পর তারা যেন কিছুতেই তোমাকে তা থেকে ফিরিয়ে না রাখে, আর তুমি তোমার রবের দিকে ডাকো।"
          },
          {
            "en": "Then the assurance: innaka la-'ala hudan mustaqim, indeed you are upon straight guidance. Ibn Kathir: a clear, straight road that reaches the goal. At-Tabari: a straight road that never leaves the highway of truth, while those who dispute have strayed. As-Sa'di: you are confident of your affair and certain of your religion, not on a doubtful matter or an invented report that would halt you before people's whims, and that certainty gives firmness. He compares 27:79: so rely upon Allah; indeed, you are upon the clear truth.",
            "bn": "তারপর আশ্বাস: ইন্নাকা লাআলা হুদাম মুস্তাকীম, তুমি তো সরল হিদায়াতের উপর আছ। ইবন কাসীরের ব্যাখ্যায় এ এক স্পষ্ট সোজা পথ, যা গন্তব্যে পৌঁছে দেয়। তাবারীর ভাষায়: এমন সোজা পথ, যা সত্যের রাজপথ থেকে সরে যায় না, আর বিবাদকারীরা সে পথ থেকে বিচ্যুত। সা'দী বলেন, তুমি নিজের বিষয়ে আস্থাবান, নিজের দ্বীনে নিশ্চিত। তুমি সন্দেহজনক কোনো বিষয় বা বানানো কোনো কথার উপর নেই, যা তোমাকে মানুষের খেয়ালখুশির সামনে থামিয়ে দেবে। এই নিশ্চয়তাই দৃঢ়তা দেয়। তিনি তুলনা করেন ২৭:৭৯ আয়াতের সঙ্গে: অতএব আল্লাহর উপর ভরসা করো, তুমি তো সুস্পষ্ট সত্যের উপর আছ।"
          },
          {
            "en": "These verses concern the idolaters who disputed with the Prophet ﷺ over his rites and his message, as the commentators report. The verse describes what the text describes and licenses nothing against any living person or community. None of the fetched commentaries attaches a hadith to it, so none is cited here. What it leaves a reader is a posture: when objections gather around a detail, look to the root, keep the invitation open, and draw steadiness, not heat, from knowing the road you stand on.",
            "bn": "এ আয়াতগুলো সেই মুশরিকদের নিয়ে, যারা নবী ﷺ-এর ইবাদতের নিয়ম আর তাঁর রিসালাত নিয়ে তাঁর সঙ্গে বিবাদ করেছিল, তাফসীরকারেরা যেমন জানান। আয়াতটি কেবল সেটুকুই বর্ণনা করে যা এর শব্দে আছে, আর আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। আমাদের হাতে থাকা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি, তাই এখানে কোনো হাদীস উল্লেখ করা হয়নি। পাঠকের জন্য আয়াতটি রেখে যায় একটা অবস্থান। খুঁটিনাটি ঘিরে আপত্তি জমলে শিকড়ের দিকে তাকান, দাওয়াতের দরজা খোলা রাখুন। আর যে পথে দাঁড়িয়ে আছেন তা জানেন বলেই শান্ত থাকুন, উত্তেজিত নয়।"
          }
        ]
      }
    ]
  },
  "22:69": {
    "sections": [
      {
        "h": {
          "en": "Words Given for a Quarrel",
          "bn": "ঝগড়ার জন্য শেখানো কথা"
        },
        "p": [
          {
            "en": "The verse is nine Arabic words: Allahu yahkumu baynakum yawma al-qiyamati fima kuntum fihi takhtalifun, Allah will judge between you on the Day of Resurrection concerning that over which you used to differ. It completes a sentence that opens in 22:68: and if they dispute with you, say: Allah knows best what you do. The Prophet ﷺ is handed the words he is to speak, and this verse is their second half. As-Sa'di explains 22:68 and 22:69 together, as a single statement.",
            "bn": "আয়াতটি আরবিতে মাত্র নয়টি শব্দের: আল্লাহু ইয়াহকুমু বাইনাকুম ইয়াওমাল কিয়ামাতি ফীমা কুনতুম ফীহি তাখতালিফূন। অর্থাৎ যে বিষয়ে তোমরা মতভেদ করতে, কিয়ামাতের দিন আল্লাহ তোমাদের মধ্যে তার ফয়সালা করবেন। বাক্যটা শুরু হয়েছে ২২:৬৮ আয়াতে: তারা যদি তোমার সঙ্গে বিতর্ক করে, তবে বলো, তোমরা যা করো আল্লাহ তা ভালো জানেন। নবী ﷺ-কে কী বলতে হবে, সে কথা তাঁর মুখে তুলে দেওয়া হচ্ছে। এ আয়াত সেই কথারই দ্বিতীয় অংশ। সা'দী ২২:৬৮ ও ২২:৬৯ একসঙ্গে ব্যাখ্যা করেছেন, একটিমাত্র বক্তব্য হিসেবে।"
          },
          {
            "en": "Look at what surrounds it. Verses 22:63 to 22:66 lay out rain that greens the earth, the earth made to serve, ships on the sea, the sky held back from falling, life, death and life again, and close on: indeed, man is ungrateful. Then 22:67 turns to worship: for every nation We appointed rites which they perform, so let them not contend with you over the matter, and invite to your Lord, for you are upon straight guidance. After our verse, 22:70 widens the frame: Allah knows all that is in heaven and earth, and it is in a Book.",
            "bn": "চারপাশটা একবার দেখুন। ২২:৬৩ থেকে ২২:৬৬ আয়াতে আসে বৃষ্টি, যাতে মাটি সবুজ হয়ে ওঠে। আসে মানুষের কাজে লাগানো পৃথিবী, সাগরে চলা নৌকা, ভেঙে পড়া থেকে আটকে রাখা আকাশ, জীবন, মৃত্যু, তারপর আবার জীবন। শেষে বলা হয়: মানুষ বড়ই অকৃতজ্ঞ। তারপর ২২:৬৭ আয়াত ইবাদতের প্রসঙ্গে আসে: প্রত্যেক উম্মতের জন্য আমি ইবাদতের নিয়ম ঠিক করে দিয়েছি, যা তারা পালন করে। কাজেই এ বিষয়ে তারা যেন তোমার সঙ্গে বিবাদ না করে। তুমি তোমার রবের দিকে ডাকো, তুমি তো সরল হিদায়াতের উপর আছ। আমাদের আয়াতের পরে ২২:৭০ দৃষ্টিটা আরও বড় করে দেয়: আকাশ ও পৃথিবীর সবকিছু আল্লাহ জানেন, আর সবই এক কিতাবে লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Readings of Mansak",
          "bn": "মানসাকের নানা অর্থ"
        },
        "p": [
          {
            "en": "What is the mansak given to each nation? At-Tabari records a real disagreement. Ibn Abbas said a festival, an 'id. Mujahid said the shedding of blood at Makka, and on hum nasikuhu, the shedding of the blood of the sacrificial animals. Qatada said slaughter and Hajj. At-Tabari's own choice is the shedding of blood on the days of sacrifice at Mina, because those were the rites over which the idolaters argued with the Prophet ﷺ. Their quarrel over ordinary slaughter, he adds, belongs to Surat al-An'am, and that was not a rite.",
            "bn": "প্রত্যেক উম্মতকে যে মানসাক দেওয়া হয়েছে, তা আসলে কী? এ নিয়ে তাবারী সত্যিকারের মতভেদ তুলে ধরেছেন। ইবন আব্বাস (রাঃ) বলেছেন, এর অর্থ ঈদ। মুজাহিদ বলেছেন, মক্কায় রক্ত প্রবাহিত করা। আর হুম নাসিকূহু অংশের ব্যাখ্যায় তিনি বলেছেন, হাদির পশুর রক্ত প্রবাহিত করা। কাতাদা বলেছেন, কুরবানি ও হজ। তাবারীর নিজের পছন্দ হলো মিনায় কুরবানির দিনগুলোতে রক্ত প্রবাহিত করা। কারণ মুশরিকরা নবী ﷺ-এর সঙ্গে ঠিক এই আমলগুলো নিয়েই বিতর্ক করেছিল। তিনি যোগ করেন, সাধারণ জবাই নিয়ে তাদের বিবাদের কথা আছে সূরা আনআমে, তবে সেটা কোনো ইবাদতের আমল ছিল না।"
          },
          {
            "en": "Others read the word more broadly. Al-Qurtubi glosses mansak as a law, shar', and hum nasikuhu as acting on it, since there were laws in every age. Al-Baghawi reports from Ibn Abbas a law they act on, and also a festival, and gives the Arab usage: the place a person returns to habitually, for good or ill, which is why the rites of Hajj are called manasik. As-Sa'di says a place and an act of worship, which may differ in some matters while agreeing on justice and wisdom, and cites 5:48: to each of you We gave a law and a way.",
            "bn": "অন্যরা শব্দটাকে আরও বড় অর্থে নিয়েছেন। কুরতুবী মানসাকের অর্থ করেছেন শরীয়ত, আর হুম নাসিকূহু মানে তারা সে অনুযায়ী আমল করে। কারণ প্রতিটি যুগেই শরীয়ত ছিল। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর অর্থ এমন শরীয়ত যা তারা মেনে চলে। আবার ঈদ অর্থটাও তাঁর থেকে বর্ণিত। বাগাভী আরবদের ব্যবহারও জানান: যে জায়গায় মানুষ বারবার ফিরে যায়, ভালো কাজে হোক বা মন্দে। এ কারণেই হজের আমলগুলোকে মানাসিক বলা হয়। সা'দী বলেন, এর অর্থ ইবাদতের স্থান ও ইবাদত। কিছু বিষয়ে তা আলাদা হতে পারে, তবে ন্যায় ও হিকমতে সব এক। তিনি ৫:৪৮ আয়াত উদ্ধৃত করেন: তোমাদের প্রত্যেকের জন্য আমি দিয়েছি শরীয়ত ও পথ।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out the two lines side by side. One, which it takes from Ruh al-Ma'ani, makes mansak the method of slaughter; the other, which it says most commentators hold, makes it the general rules of a shari'a. It sees no conflict: the verse may have come over one dispute and still reach every ruling. Ibn Kathir adds a fork. If mansak is a rite Allah gave each prophet's nation, those told not to contend are the idolaters; if it is a matter of decree, as in 2:148, then the nations act as Allah decreed, and their contention should not move the Prophet ﷺ from the truth he holds.",
            "bn": "মাআরিফুল কুরআন দুটি ধারা পাশাপাশি রেখেছে। একটি ধারা, যা সে রূহুল মাআনী থেকে নিয়েছে, মানসাক বলতে জবাইয়ের পদ্ধতি বোঝে। অন্যটি, যাকে সে অধিকাংশ মুফাসসিরের মত বলে, মানসাক বলতে শরীয়তের সাধারণ বিধান বোঝে। তারপর তার যুক্তি, দুইয়ের মধ্যে বিরোধ নেই। আয়াতটি হয়তো নির্দিষ্ট এক বিবাদ উপলক্ষে এসেছে, তবু তার আওতায় পড়ে সব বিধান। ইবন কাসীর আরেকটি ভাগ দেখান। মানসাক যদি হয় প্রত্যেক নবীর উম্মতকে আল্লাহর দেওয়া আমল, তাহলে যাদের বিবাদ করতে নিষেধ করা হচ্ছে তারা এই মুশরিকরা। আর যদি হয় তাকদীরের বিষয়, যেমন ২:১৪৮ আয়াতে, তাহলে উম্মতগুলো আল্লাহর ফয়সালা অনুযায়ীই চলে। কাজেই তাদের বিবাদ যেন নবী ﷺ-কে তাঁর সত্য পথ থেকে টলাতে না পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrion and the Knife",
          "bn": "মৃত পশু আর ছুরি"
        },
        "p": [
          {
            "en": "Who were the disputants, and over what? At-Tabari explains fa-la yunazi'unnaka fi al-amr as: let these idolaters not contend with you, Muhammad, over your slaughter and your rite, saying: do you eat what you have killed, and not eat the carrion that Allah killed? You are nearer the truth than they are. He cites Mujahid that the matter was slaughter, and on 22:68 Mujahid again: the idolaters' saying, as for what Allah slaughtered with His right hand. As-Sa'di gives the same objection, calls it a corrupt analogy, and sets it beside their claim that trade is only like usury.",
            "bn": "বিবাদকারী কারা ছিল, আর বিবাদটা কী নিয়ে? তাবারী ফালা ইউনাযিউন্নাকা ফিল আমর অংশের ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, এই মুশরিকরা যেন তোমার জবাই আর তোমার কুরবানি নিয়ে তোমার সঙ্গে বিবাদ না করে। তাদের কথা ছিল, তোমরা নিজেরা যা মেরেছ তা খাও, অথচ আল্লাহ যে মৃত পশু মেরেছেন তা খাও না? তাবারী বলেন, তাদের চেয়ে তুমিই সত্যের বেশি নিকটে। তিনি মুজাহিদকে উদ্ধৃত করেন যে বিষয়টা ছিল জবাই। ২২:৬৮ আয়াতেও মুজাহিদ বলেন, এ হলো মুশরিকদের কথা: আর আল্লাহ যা নিজ ডান হাতে জবাই করেছেন, সেটা? সা'দীও একই আপত্তির কথা বলেন এবং একে ভ্রান্ত কিয়াস বলেন। পাশে রাখেন তাদের আরেক দাবি: বেচাকেনা তো সুদেরই মতো।"
          },
          {
            "en": "Did this argument occasion the verse? Al-Qurtubi writes that a group narrated, rawat firqa, that it came down because of the disbelievers' quarrel over slaughtered animals, while his own gloss reads mansak as law. Al-Baghawi states it was revealed about three named men who put the question to the Companions. Neither text gives a chain for the report, and Ma'arif al-Qur'an presents it as one of two interpretations. So it is best held as a reported occasion, not an established one; the reading that the disputants were the idolaters of Makka does not depend on it.",
            "bn": "এই বিতর্কই কি আয়াত নাজিলের উপলক্ষ? কুরতুবী লেখেন, একদল বর্ণনা করেছে (রাওয়াত ফিরকা) যে জবাই করা পশু নিয়ে কাফিরদের বিবাদের কারণেই আয়াতটি নাজিল হয়। অথচ তাঁর নিজের ব্যাখ্যায় মানসাক মানে শরীয়ত। বাগাভী বলেন, আয়াতটি নাজিল হয়েছে নাম উল্লেখ করা তিনজন লোক সম্পর্কে, যারা সাহাবিদের কাছে প্রশ্নটা তুলেছিল। কোনো বর্ণনাতেই সনদ দেওয়া নেই। আর মাআরিফুল কুরআন একে দুই ব্যাখ্যার একটি হিসেবেই রেখেছে। তাই একে নাজিলের প্রতিষ্ঠিত কারণ না ধরে বর্ণিত উপলক্ষ হিসেবে দেখাই নিরাপদ। বিবাদকারীরা যে মক্কার মুশরিক ছিল, এ ব্যাখ্যা অবশ্য ওই বর্ণনার উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarrel Takes Two",
          "bn": "ঝগড়ায় লাগে দুজন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both take a point of grammar from az-Zajjaj. The verb in fa-la yunazi'unnaka is aimed at the disbelievers, yet the one meant is the Prophet ﷺ: let them not contend with you means do not you contend with them. Al-Qurtubi ties this to the verb's pattern, which names an act between two parties. Al-Baghawi spells it out: munaza'a, like mukhasama, is only completed by two, and if one leaves off there is no quarrel left. Both give the same contrast: you could not say let Zayd not strike you and mean do not strike Zayd.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই যাজ্জাজ থেকে একটি ব্যাকরণগত সূক্ষ্ম কথা নিয়েছেন। ফালা ইউনাযিউন্নাকা ক্রিয়াটি বাহ্যত কাফিরদের উদ্দেশে, কিন্তু আসলে উদ্দেশ্য নবী ﷺ। অর্থাৎ তারা যেন তোমার সঙ্গে বিবাদ না করে, মানে তুমি তাদের সঙ্গে বিবাদে যেয়ো না। কুরতুবী এর কারণ খুঁজেছেন ক্রিয়ার গড়নে, যা দুই পক্ষের মধ্যকার কাজ বোঝায়। বাগাভী কথাটা খোলাসা করে বলেন: মুনাযাআ, মুখাসামার মতোই, দুজন ছাড়া পূর্ণ হয় না। একপক্ষ ছেড়ে দিলে আর কোনো ঝগড়াই থাকে না। দুজনেই একই তুলনা দেন: যায়দ যেন তোমাকে না মারে বলে তুমি যায়দকে মেরো না বোঝানো যায় না।"
          },
          {
            "en": "Al-Qurtubi raises the obvious objection: they did contend with him, so how can the verse say let them not? His answer is the one above, and he adds that the verse came down before the command to fight. He also records a variant reading from Abu Mijlaz, fa-la yanzi'annaka, meaning let them not draw you away or overpower you in your religion. The body of reciters read it from munaza'a. In both readings, he notes, the prohibition is worded to the disbelievers while the Prophet ﷺ is the one intended.",
            "bn": "কুরতুবী স্বাভাবিক একটা আপত্তি তোলেন: তারা তো তাঁর সঙ্গে বিবাদ করেছিলই, তাহলে আয়াত কেন বলছে তারা যেন বিবাদ না করে? উত্তর সেটাই, যা ওপরে বলা হলো। সঙ্গে তিনি জানান, আয়াতটি নাজিল হয়েছিল যুদ্ধের নির্দেশ আসার আগে। আবু মিজলায থেকে তিনি একটি ভিন্ন কিরাআতও উল্লেখ করেন: ফালা ইয়ানযিআন্নাকা, অর্থাৎ তারা যেন তোমাকে তোমার দীন থেকে টেনে সরিয়ে না নেয়, তোমার উপর প্রবল না হয়। অধিকাংশ কারী অবশ্য পড়েছেন মুনাযাআ থেকে। কুরতুবী বলেন, দুই কিরাআতেই নিষেধের শব্দ কাফিরদের উদ্দেশে, অথচ উদ্দেশ্য নবী ﷺ।"
          },
          {
            "en": "Stepping back from the quarrel is not stepping back from the call. The same verse says wad'u ila rabbik, and invite to your Lord. At-Tabari spells it out: invite those idolaters who dispute your rite to follow your Lord's command in it, eating only what they slaughter after following you, and leaving slaughter for idols behind. Al-Qurtubi says invite to His oneness, His religion and faith in Him. Ibn Kathir sets it beside 28:87: let them not turn you from the signs of Allah after they were sent down to you, and invite to your Lord.",
            "bn": "ঝগড়া থেকে সরে আসা মানে দাওয়াত থেকে সরে আসা নয়। একই আয়াত বলছে, ওয়াদউ ইলা রাব্বিক: তোমার রবের দিকে ডাকো। তাবারী তা খুলে বলেন: যে মুশরিকরা তোমার কুরবানি নিয়ে বিবাদ করে, তাদের ডাকো এ বিষয়ে তোমার রবের হুকুম মেনে চলতে। অর্থাৎ তোমাকে অনুসরণ করার পর তারা যা জবাই করবে শুধু তা-ই খাবে, আর মূর্তির নামে জবাই ছেড়ে দেবে। কুরতুবী বলেন, ডাকো তাঁর তাওহীদের দিকে, তাঁর দীনের দিকে, তাঁর উপর ঈমানের দিকে। ইবন কাসীর এর পাশে রাখেন ২৮:৮৭ আয়াত: তোমার কাছে নাজিল হওয়ার পর আল্লাহর আয়াত থেকে তারা যেন তোমাকে ফিরিয়ে না রাখে, আর তুমি তোমার রবের দিকে ডাকো।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows What You Do",
          "bn": "তোমাদের কাজ তিনি জানেন"
        },
        "p": [
          {
            "en": "The first half of the reply is 22:68. At-Tabari: if these idolaters dispute with you over your rite, say, Allah knows best what you do and what we do; and Mujahid explains it as, to us our deeds and to you yours. Al-Qurtubi names the disputants as the idolaters of Makka and, from Ibn Abbas, glosses what you do as their denial of Muhammad ﷺ. He then relays Muqatil, who places the verse on the night of the Night Journey, a claim no other fetched text makes; in that account Allah ordered him to turn from their wrangling, for the stubborn have no answer.",
            "bn": "জবাবের প্রথম অংশ ২২:৬৮ আয়াত। তাবারী বলেন: এই মুশরিকরা যদি তোমার কুরবানি নিয়ে তোমার সঙ্গে বিতর্ক করে, তবে বলো, তোমরা যা করো আর আমরা যা করি, আল্লাহ তা ভালো জানেন। মুজাহিদ এর ব্যাখ্যা দেন: আমাদের আমল আমাদের, তোমাদের আমল তোমাদের। কুরতুবী বিবাদকারীদের চিহ্নিত করেন মক্কার মুশরিক হিসেবে। আর ইবন আব্বাস (রাঃ) থেকে বলেন, তোমরা যা করো মানে মুহাম্মাদ ﷺ-কে তাদের মিথ্যা প্রতিপন্ন করা। এরপর তিনি মুকাতিলের বক্তব্য আনেন, যিনি আয়াতটির নাজিল মিরাজের রাতে বলে উল্লেখ করেছেন। সংগৃহীত অন্য কোনো তাফসীরে এ দাবি নেই। মুকাতিলের ওই বর্ণনায় আছে, আল্লাহ তাঁকে তাদের তর্কাতর্কি থেকে মুখ ফিরিয়ে নিতে বলেছেন, কারণ হঠকারীর কোনো জবাব হয় না।"
          },
          {
            "en": "Ibn Kathir hears two notes in the sentence. It resembles 10:41: if they deny you, say, for me my deeds and for you your deeds; you are clear of what I do and I am clear of what you do. And he calls Allah knows best what you do a severe threat and a firm warning, like 46:8: He knows best what you are pouring forth about it; He suffices as witness between me and you. As-Sa'di reads it as: He knows your aims and your intentions, and will repay you for them on the Day of Resurrection. The words are calm, but they are not empty.",
            "bn": "ইবন কাসীর এ বাক্যে দুটি সুর শোনেন। একদিকে এটা ১০:৪১ আয়াতের মতো: তারা যদি তোমাকে মিথ্যা বলে, তবে বলো, আমার আমল আমার, তোমাদের আমল তোমাদের। আমি যা করি তার দায় তোমাদের নেই, আর তোমরা যা করো তার দায় আমার নেই। অন্যদিকে তিনি বলেন, তোমরা যা করো আল্লাহ তা ভালো জানেন কথাটি কঠিন হুঁশিয়ারি, পাকা সতর্কবাণী। যেমন ৪৬:৮ আয়াতে: তোমরা এ নিয়ে যা বলাবলি করো তা তিনি ভালো জানেন, আমার ও তোমাদের মধ্যে সাক্ষী হিসেবে তিনিই যথেষ্ট। সা'দীর ব্যাখ্যা: তিনি তোমাদের উদ্দেশ্য ও নিয়ত জানেন, আর কিয়ামাতের দিন সে অনুযায়ী প্রতিদান দেবেন। কথাগুলো শান্ত, কিন্তু ফাঁপা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day the Differing Ends",
          "bn": "যেদিন মতভেদ শেষ হবে"
        },
        "p": [
          {
            "en": "Then the verse itself. At-Tabari: Allah will decide between you on the Day of Resurrection in what you used to differ over in the matter of your religion, and then you will know, you idolaters, who was in the right and who was in falsehood. Al-Qurtubi: between the Prophet ﷺ and his people, in your opposing My signs, and then you will recognise truth from falsehood. Al-Baghawi has the same closing line, and defines ikhtilaf: each of two disputants going to the opposite of where the other goes.",
            "bn": "এবার আয়াতটি নিজে। তাবারী বলেন: তোমরা নিজেদের দীনের বিষয়ে যে মতভেদ করতে, কিয়ামাতের দিন আল্লাহ তোমাদের মধ্যে তার মীমাংসা করবেন। হে মুশরিকরা, তখন তোমরা জানবে কে সত্যের উপর ছিল আর কে বাতিলের উপর। কুরতুবী বলেন, এ ফয়সালা নবী ﷺ ও তাঁর কওমের মধ্যে, আমার আয়াতের বিরোধিতা নিয়ে। তখন তোমরা চিনবে কোনটা হক, কোনটা বাতিল। বাগাভীর শেষ কথাটাও একই। তিনি ইখতিলাফের সংজ্ঞাও দেন: বিবাদের দুই পক্ষের প্রত্যেকে অন্যজন যেদিকে যায় তার উল্টো দিকে যাওয়া।"
          },
          {
            "en": "Al-Muyassar names the parties more widely: the Muslims and the disbelievers, in their difference over religion. As-Sa'di states the outcome: whoever kept to the straight path is among the people of bliss, and whoever swerved from it among the people of the Fire. Ibn Kathir pairs the verse with 42:15, where the Prophet ﷺ is told to say: Allah is our Lord and your Lord; to us our deeds and to you yours; there is no argument between us and you; Allah will bring us together, and to Him is the return.",
            "bn": "মুয়াসসার পক্ষ দুটিকে আরও বড় করে চিহ্নিত করে: মুসলিম ও কাফির, দীন নিয়ে তাদের মতভেদের ব্যাপারে। সা'দী পরিণতিটা বলে দেন: যে সরল পথে টিকে ছিল সে জান্নাতের নিয়ামতের লোক, আর যে তা থেকে সরে গেছে সে জাহান্নামের লোক। ইবন কাসীর আয়াতটির পাশে রাখেন ৪২:১৫, যেখানে নবী ﷺ-কে বলতে বলা হয়েছে: আল্লাহ আমাদের রব, তোমাদেরও রব। আমাদের আমল আমাদের, তোমাদের আমল তোমাদের। আমাদের আর তোমাদের মধ্যে কোনো তর্ক নেই। আল্লাহ আমাদের সবাইকে একত্র করবেন, আর তাঁর কাছেই ফিরে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Etiquette or Superseded Command",
          "bn": "আদব, নাকি রহিত বিধান"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the verse: it holds a fine etiquette that Allah taught His servants for replying to one who argues out of obstinacy and contention, ta'annutan wa mira'an. Such a person is not answered and not debated; he is turned aside with these very words that Allah taught His Prophet ﷺ. Al-Muyassar says nearly the same: the verse carries a fine etiquette for replying to one who argues from obstinacy and arrogance. Both read it as a lasting manner.",
            "bn": "কুরতুবী আয়াত থেকে একটি মাসআলা বের করেন: এতে আছে এক সুন্দর আদব, যা আল্লাহ তাঁর বান্দাদের শিখিয়েছেন। কেউ যদি একগুঁয়েমি আর ঝগড়ার মনোভাব নিয়ে তর্ক করে (তাআন্নুতান ওয়া মিরাআন), তাকে জবাব দেওয়া হবে না, তার সঙ্গে বাহাসও হবে না। আল্লাহ তাঁর নবী ﷺ-কে যে কথা শিখিয়েছেন, সেটা দিয়েই তাকে ফিরিয়ে দেওয়া হবে। মুয়াসসারও প্রায় একই কথা বলে: একগুঁয়েমি ও অহংকার নিয়ে যে তর্ক করে, তাকে জবাব দেওয়ার সুন্দর আদব আছে এ আয়াতে। দুজনেই একে স্থায়ী আচরণবিধি হিসেবে পড়েছেন।"
          },
          {
            "en": "Al-Qurtubi then records the other view without naming who held it: it has been said, qad qila, that this verse is abrogated by the sword. He specifies what would be abrogated: the silence towards the opponent, and contenting oneself with Allah will judge between you. His note on 22:67, that the passage came before the command to fight, sits beside it. The fetched texts give both positions and settle neither, and this article does not settle it either.",
            "bn": "এরপর কুরতুবী অন্য মতটিও উল্লেখ করেন, তবে কার মত তা বলেন না: বলা হয়েছে (কাদ কীলা), এ আয়াত তরবারির আয়াত দিয়ে রহিত। কী রহিত হয়েছে তাও তিনি নির্দিষ্ট করে দেন: বিরোধীর ব্যাপারে চুপ থাকা, আর আল্লাহ তোমাদের মধ্যে ফয়সালা করবেন বলেই ক্ষান্ত হওয়া। ২২:৬৭ আয়াতে তাঁর মন্তব্য, যে আয়াতগুলো যুদ্ধের নির্দেশের আগে নাজিল হয়েছে, এর পাশেই থাকে। সংগৃহীত তাফসীরগুলো দুটি মতই দিয়েছে, কোনোটির পক্ষে রায় দেয়নি। এ লেখাও কোনো পক্ষ নিচ্ছে না।"
          },
          {
            "en": "As-Sa'di, on 22:67, explains why the reply is so short. Objections like these need not be answered one by one when the objector denies the message itself; every situation has its fitting word. If such a person claims he argues in order to be guided, he is told that the real question is whether the message is established. Allah still ordered His Messenger to call with wisdom and good admonition and to carry on, whether objectors objected or not.",
            "bn": "২২:৬৭ আয়াতে সা'দী ব্যাখ্যা করেন, জবাবটা কেন এত ছোট। আপত্তিকারী যখন রিসালাতকেই অস্বীকার করে, তখন এ ধরনের আপত্তির একটি একটি করে জবাব দেওয়া জরুরি নয়। প্রতিটি অবস্থার জন্য আছে তার উপযুক্ত কথা। এমন লোক যদি দাবি করে যে সে পথ পাওয়ার জন্যই তর্ক করছে, তাকে বলা হবে: আসল আলোচনা তো রিসালাত প্রমাণিত কি না, তা নিয়ে। তবু আল্লাহ তাঁর রাসূলকে হিকমত আর সুন্দর উপদেশ দিয়ে দাওয়াত দিতে এবং সে কাজে এগিয়ে যেতে বলেছেন, আপত্তিকারীরা আপত্তি করুক বা না করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Handing the Verdict to Allah",
          "bn": "শেষ রায় তাঁর হাতে"
        },
        "p": [
          {
            "en": "These verses concern the idolaters of Makka who contended with the Prophet ﷺ over his rites and his message, as the commentators above report. The verse describes what the text describes and licenses nothing against any living person or community. Its posture is the reverse of hostility: end the quarrel, keep the invitation, and leave the final verdict to Allah. None of the fetched commentaries attaches a hadith to this verse, so none is cited here.",
            "bn": "ওপরের মুফাসসিরদের বর্ণনামতে, এ আয়াতগুলো মক্কার সেই মুশরিকদের নিয়ে, যারা নবী ﷺ-এর সঙ্গে তাঁর ইবাদতের আমল আর তাঁর রিসালাত নিয়ে বিবাদ করেছিল। আয়াতটি শুধু সেটুকুই বর্ণনা করে যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এর মেজাজ শত্রুতার ঠিক উল্টো: ঝগড়া থামাও, দাওয়াত চালু রাখো, শেষ রায় আল্লাহর হাতে ছেড়ে দাও। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস উদ্ধৃত হয়নি।"
          },
          {
            "en": "As-Sa'di, on the closing words of 22:67, says the Prophet ﷺ is sure of his affair and certain of his religion, not on a doubtful matter that would make him stop with people and their whims and let their objections halt him. That certainty is what makes the short reply possible. A reader can carry it into his own disputes: invite while someone is listening, and when only a contest is left, say the words and step away. The judgement is between you, and whoever says these words will stand before that Judge as well.",
            "bn": "২২:৬৭ আয়াতের শেষ অংশের ব্যাখ্যায় সা'দী বলেন, নবী ﷺ নিজের বিষয়ে নিশ্চিত, নিজের দীনের ব্যাপারে দৃঢ় বিশ্বাসী। তিনি কোনো সন্দেহের ব্যাপারের উপর নেই যে মানুষের খেয়ালখুশি আর মতামতের সামনে থেমে যাবেন, তাদের আপত্তি তাঁকে আটকে দেবে। এই নিশ্চয়তা আছে বলেই ছোট্ট জবাবটা দেওয়া সম্ভব। পাঠকও নিজের বিবাদে এটা কাজে লাগাতে পারেন। কেউ শুনতে চাইলে দাওয়াত দিন। আর যখন শুধু জেতার লড়াই বাকি থাকে, তখন কথাটা বলে সরে আসুন। ফয়সালা হবে তোমাদের মধ্যে। কাজেই যে-ই এ কথা বলুক, তাকেও একদিন তাঁরই সামনে দাঁড়াতে হবে।"
          }
        ]
      }
    ]
  },
  "22:71": {
    "sections": [
      {
        "h": {
          "en": "Worship on What Ground?",
          "bn": "কোন ভিতের উপর ইবাদত?"
        },
        "p": [
          {
            "en": "Surah al-Hajj here turns to the people of Makkah and puts their worship on trial. The complaint is not first that their gods are weak or lifeless; that argument comes two verses later, in a different image. The charge in 22:71 is sharper and stranger: they worship besides Allah that for which He sent down no authority, and of which they have no knowledge. The verse quietly lists the only two things that could ever justify worship, a proof that comes from God and knowledge a person genuinely holds, and then states that the idolaters possess neither of them.",
            "bn": "সূরা হাজ্জ এখানে মক্কার মানুষের দিকে ফিরে তাদের ইবাদতকে কাঠগড়ায় দাঁড় করায়। প্রথম অভিযোগ এই নয় যে তাদের উপাস্যরা দুর্বল বা প্রাণহীন; সে যুক্তি আসে দুই আয়াত পরে, ভিন্ন এক ছবিতে। ২২:৭১-এর অভিযোগ আরও ধারালো, আরও অদ্ভুত: তারা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে, যার পক্ষে তিনি কোনো দলীল নাজিল করেননি, আর যার ব্যাপারে তাদের কোনো জ্ঞানও নেই। আয়াত চুপচাপ সেই দুটি জিনিসের কথা বলে দেয়, যা ছাড়া কোনো ইবাদতের পক্ষে যুক্তি দাঁড়ায় না: আল্লাহর কাছ থেকে আসা প্রমাণ, আর মানুষের কাছে থাকা সত্যিকারের জ্ঞান। তারপর জানায়, মুশরিকদের কাছে এর একটাও নেই।"
          },
          {
            "en": "Read slowly, that is a claim about grounds, not merely about gods. A belief can rest on an external warrant, something sent down and authorised, or on inward knowledge that has been examined and found true. The verse says the idolater has access to neither. Al-Muyassar frames the whole line this way: the disbelievers of Quraysh cling to their idols while the falsehood of their position is plain, worshipping what no revealed book calls fit for worship, following only what their fathers followed, with no evidence at all behind them.",
            "bn": "ধীরে পড়লে বোঝা যায়, এটা উপাস্য নিয়ে নয়, ভিত নিয়ে কথা। বিশ্বাস দাঁড়াতে পারে বাইরের কোনো দলীলের উপর, যা নামানো ও অনুমোদিত, কিংবা ভেতরের কোনো জ্ঞানের উপর, যা যাচাই করে সত্য পাওয়া গেছে। আয়াত বলছে মুশরিকের কাছে এর কোনোটিই নেই। মুয়াসসার গোটা কথাটা এভাবেই ধরেন। কুরাইশের কাফিররা নিজেদের অবস্থানের স্পষ্ট বাতিলতা সত্ত্বেও মূর্তি আঁকড়ে থাকে, এমন কিছুর ইবাদত করে যাকে কোনো নাজিলকৃত কিতাব ইবাদতযোগ্য বলে না, শুধু বাপ-দাদার পথ ধরে চলে, কোনো দলীল ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warrant That Descends",
          "bn": "যে দলীল নেমে আসে"
        },
        "p": [
          {
            "en": "The first missing ground is sultan. The commentators are of one voice on the word here. Ibn Kathir glosses it as hujjah wa burhan, a proof and a clear evidence, and al-Qurtubi and al-Baghawi give the same reading, hujjah, a decisive argument. Sultan in this sense is not power in the political meaning we tend to hear today; it is the authority of a case that settles a matter beyond dispute. The verse denies that any such warrant was ever issued for the worship the idolaters offer to their gods.",
            "bn": "প্রথম যে ভিত অনুপস্থিত, তা হলো সুলতান। এই শব্দটি নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর একে বলেন হুজ্জাত ওয়া বুরহান, অর্থাৎ প্রমাণ ও সুস্পষ্ট দলীল। কুরতুবী আর বাগাভীও একই অর্থ দেন, হুজ্জাত, চূড়ান্ত যুক্তি। এখানে সুলতান মানে আজকের রাজনৈতিক অর্থে ক্ষমতা নয়, বরং এমন এক যুক্তির জোর যা কোনো বিষয় নিষ্পত্তি করে দেয়। মুশরিকরা যে ইবাদত পেশ করে, তার পক্ষে এমন কোনো দলীল কখনো জারি হয়নি, আয়াত সেটাই অস্বীকার করছে।"
          },
          {
            "en": "At-Tabari draws the word out further, and his is the reading to sit with. He says these idolaters worship besides Allah that for which He never sent down to them a proof from heaven, in any of the books He revealed to His messengers, declaring these things to be gods fit to be worshipped, so that they might worship them knowing Allah had permitted it. The point is exact: a warrant for worship would have to descend from God, in revelation, naming the object as worthy. No such page was ever sent down.",
            "bn": "তাবারী শব্দটাকে আরও খুলে বলেন, আর তাঁর ব্যাখ্যাটিই বেশি ভাবার মতো। তিনি বলেন, এই মুশরিকরা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে যার পক্ষে তিনি আসমান থেকে কোনো প্রমাণ নামাননি, তাঁর রাসূলদের কাছে পাঠানো কোনো কিতাবেই নামাননি, যাতে বলা থাকত এগুলো ইবাদতযোগ্য উপাস্য, আর তাতে তারা জানত আল্লাহ এদের ইবাদতের অনুমতি দিয়েছেন। কথাটা নিখুঁত। ইবাদতের কোনো দলীলকে আল্লাহর কাছ থেকে ওহির মধ্য দিয়ে নেমে আসতে হতো, উপাস্যকে যোগ্য বলে নাম নিয়ে। এমন কোনো পৃষ্ঠা কখনো পাঠানো হয়নি।"
          },
          {
            "en": "Notice the verb: lam yunazzil, He did not send down. Authority in this matter is something that comes down from above, not something a community manufactures for itself and then defends. Ibn Kathir reads the line beside another verse, 23:117: whoever calls upon another god alongside Allah, for which he has no proof, his reckoning is only with his Lord. The two verses set the same measure. A god you call upon must come with a proof that was sent down, and where there is none, the very calling has nothing beneath it.",
            "bn": "ক্রিয়াটা খেয়াল করুন, লাম ইউনায্যিল, তিনি নামাননি। এই বিষয়ে দলীল উপর থেকে নেমে আসার জিনিস, কোনো সম্প্রদায়ের নিজের বানিয়ে নিয়ে তারপর তার পক্ষ নেওয়ার জিনিস নয়। ইবন কাসীর আয়াতটিকে আরেক আয়াতের পাশে রেখে পড়েন, ২৩:১১৭। যে আল্লাহর সঙ্গে অন্য উপাস্যকে ডাকে, যার পক্ষে তার কোনো প্রমাণ নেই, তার হিসাব তো তার রবের কাছেই। দুই আয়াত একই মাপকাঠি দেয়। যাকে ডাকা হবে, তার সঙ্গে নেমে আসা প্রমাণ থাকতে হবে। প্রমাণ না থাকলে ডাকাটার নিচে কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge or Only Inheritance",
          "bn": "জ্ঞান নাকি শুধু উত্তরাধিকার"
        },
        "p": [
          {
            "en": "The second missing ground is 'ilm, knowledge. If no warrant came down from outside, perhaps they know from within that these gods are real? The verse closes that door too: and of which they have no knowledge. Ibn Kathir explains that they have no knowledge of the thing they invented and forged; it is only something handed to them from their fathers and forefathers, with no evidence or proof. Al-Baghawi puts it in a single stroke: they did what they did out of ignorance, not out of knowledge at all.",
            "bn": "দ্বিতীয় যে ভিত অনুপস্থিত, তা হলো ইলম, জ্ঞান। বাইরে থেকে যদি কোনো দলীল না-ই নামে, তবে হয়তো তারা ভেতর থেকে জানে এই উপাস্যরা সত্য? আয়াত সে দরজাও বন্ধ করে দেয়, যার কোনো জ্ঞানও তাদের নেই। ইবন কাসীর বলেন, তারা যা বানিয়ে ও গড়ে তুলেছে তার কোনো জ্ঞান তাদের নেই, এটা কেবল বাপ-দাদা আর পূর্বপুরুষদের কাছ থেকে পাওয়া, কোনো দলীল বা প্রমাণ ছাড়াই। বাগাভী এক কথায় সারেন, তারা যা করেছে জেনে করেনি, না জেনেই করেছে।"
          },
          {
            "en": "As-Sa'di sharpens the distinction the verse is built on. He notes that a person may do something he has no knowledge of, while in truth a valid argument for it exists that he simply never learned. So the verse forecloses even that escape. It is not merely that they are personally ignorant; it is that no proof exists to be ignorant of. Their worship is pure taqlid, he says, blind imitation received from their straying fathers. The outward warrant is absent, the inward knowledge is absent, and nothing fills the gap but habit.",
            "bn": "সাদী আয়াতের মূল পার্থক্যটাকে আরও ধারালো করেন। তিনি বলেন, মানুষ এমন কিছু করতে পারে যার জ্ঞান তার নেই, অথচ বাস্তবে তার পক্ষে হয়তো এমন যুক্তি আছে যা সে জানে না। তাই আয়াত সেই পালানোর পথটাও বন্ধ করে দেয়। ব্যাপারটা শুধু এই নয় যে তারা নিজেরা অজ্ঞ, বরং জানার মতো কোনো প্রমাণই নেই। সাদীর কথায়, তাদের ইবাদত নিছক তাকলীদ, পথভ্রষ্ট বাপ-দাদার কাছ থেকে পাওয়া অন্ধ অনুকরণ। বাইরের দলীল নেই, ভেতরের জ্ঞানও নেই, আর সেই শূন্যতা ভরাট করে কেবল অভ্যাস।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant, and Proof Against",
          "bn": "পক্ষে দলীল নেই, বিপক্ষে আছে"
        },
        "p": [
          {
            "en": "There is a further turn in as-Sa'di that lifts the verse above a simple lack. He says Allah not only sent down no authority in favour of their worship; He sent down the decisive proofs of its corruption and falsehood. So the idolater is not standing on empty ground, waiting for evidence that has not yet arrived. He is standing against evidence that has already come. The scales are not merely bare on his side; they are weighted openly on the other. That makes his position, in as-Sa'di's words, the ugliest of all states.",
            "bn": "সাদীর ব্যাখ্যায় আরেকটা দিক আছে, যা আয়াতকে নিছক 'কিছু নেই'-এর কথার চেয়ে উপরে তুলে নেয়। তিনি বলেন, আল্লাহ তাদের ইবাদতের পক্ষে কোনো দলীল তো নামাননিই, উল্টো এর বাতিল ও অসার হওয়ার চূড়ান্ত প্রমাণ নামিয়ে দিয়েছেন। তাই মুশরিক এমন ফাঁকা জমিনে দাঁড়িয়ে নেই, যেখানে সে এখনো না-আসা প্রমাণের অপেক্ষা করছে। সে দাঁড়িয়ে আছে এমন প্রমাণের বিপক্ষে, যা আগেই এসে গেছে। তার দিকের পাল্লা শুধু খালি নয়, অন্য দিকের পাল্লা স্পষ্টভাবে ভারী। সাদীর ভাষায়, এ কারণে তার অবস্থা সব অবস্থার মধ্যে সবচেয়ে কুৎসিত।"
          },
          {
            "en": "Al-Qurtubi, keeping his comment short, gives the same gloss of sultan as hujjah and points the reader back to Surah Al Imran, where the identical phrase, that for which He sent down no authority, has already been explained. It is worth pausing on the agreement of the commentators here. On many verses they divide, and the honest reading holds both sides at once. On this one they do not divide. At-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi, as-Sa'di and al-Muyassar all read one single indictment: worship with no ground beneath it.",
            "bn": "কুরতুবী ছোট্ট মন্তব্যে সুলতানের একই অর্থ দেন, হুজ্জাত, আর পাঠককে পাঠিয়ে দেন সূরা আলে ইমরানে, যেখানে হুবহু এই বাক্য, যার পক্ষে তিনি কোনো দলীল নামাননি, আগেই ব্যাখ্যা করা হয়েছে। এখানে তাফসীরকারদের একমত হওয়াটা একটু থেমে দেখার মতো। অনেক আয়াতে তাঁদের মত ভিন্ন হয়, আর সৎ পাঠ তখন দুই দিকই একসঙ্গে ধরে রাখে। এই আয়াতে তাঁদের মত ভিন্ন নয়। তাবারী, ইবন কাসীর, কুরতুবী, বাগাভী, সাদী ও মুয়াসসার সবাই এখানে একটিই অভিযোগ দেখেন: এমন ইবাদত, যার নিচে কোনো ভিত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When Belief Is Inherited",
          "bn": "বিশ্বাস যখন উত্তরাধিকারে পাওয়া"
        },
        "p": [
          {
            "en": "Every commentator traces the idolaters' worship to a single source: their fathers. That detail is where the verse stops being about them and starts being about us. Inheritance is how most of what any person believes first arrives. It is received before it is examined, absorbed from a household and a culture long before a reason is ever asked for. And from the inside, an inherited conviction feels no different from a belief that has been tested. The verse does not condemn having received your belief; it condemns resting on the receiving as though that were a proof.",
            "bn": "প্রত্যেক তাফসীরকার মুশরিকদের ইবাদতের উৎস খুঁজে পান একটাই: তাদের বাপ-দাদা। ঠিক এই জায়গায় এসে আয়াত আর শুধু তাদের কথা থাকে না, আমাদেরও কথা হয়ে যায়। যেকোনো মানুষের বেশির ভাগ বিশ্বাস প্রথমে আসে উত্তরাধিকার সূত্রেই। যাচাইয়ের আগেই তা হাতে আসে; কারণ জিজ্ঞেস করার বহু আগেই ঘর আর সমাজ থেকে তা মনের ভেতর ঢুকে যায়। আর ভেতর থেকে দেখলে, উত্তরাধিকারে পাওয়া বিশ্বাস আর যাচাই করা বিশ্বাসের মধ্যে কোনো পার্থক্য টের পাওয়া যায় না। আয়াত বিশ্বাস উত্তরাধিকারে পাওয়াকে দোষ দেয় না; দোষ দেয় পাওয়াটাকেই প্রমাণ ভেবে তার উপর ভর করে থাকাকে।"
          },
          {
            "en": "So the verse is not an argument for doubting everything you were given. What you inherited may be entirely true, and Islam itself reaches most people first as an inheritance. The demand is different: that a belief worth holding be a conviction you have since set on a ground. Seek the warrant that Allah did send down, in His revelation, and seek the knowledge He made reachable, in evidence you can weigh. Faith that has done this is inherited in origin but grounded in fact. Faith that refuses is only the idolater's habit wearing a better name.",
            "bn": "তাই আয়াত সবকিছু নিয়ে সন্দেহ করার পক্ষে যুক্তি নয়। যা উত্তরাধিকারে পেয়েছেন তা পুরোপুরি সত্য হতে পারে, আর ইসলাম নিজেও বেশির ভাগ মানুষের কাছে প্রথমে উত্তরাধিকার হিসেবেই পৌঁছায়। দাবিটা ভিন্ন। ধরে রাখার মতো বিশ্বাসকে এমন হতে হবে যাকে আপনি এরপর কোনো ভিতের উপর দাঁড় করিয়েছেন। আল্লাহ যে দলীল সত্যিই নামিয়েছেন তা খুঁজুন তাঁর ওহিতে, আর তিনি যে জ্ঞান নাগালে রেখেছেন তা খুঁজুন যাচাইযোগ্য প্রমাণে। এভাবে গড়া ঈমান উৎসে উত্তরাধিকার, কিন্তু ভিতে প্রমাণিত। যে ঈমান এতে রাজি নয়, তা কেবল মুশরিকের অভ্যাস, ভালো নামের আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Right Allah Holds",
          "bn": "আল্লাহর প্রাপ্য হক"
        },
        "p": [
          {
            "en": "None of the commentaries gathered for this verse attaches a hadith to it; the indictment of groundless worship is made by the Qur'an in its own words, and the mufassirun explain it without a supporting narration. It is better to say that plainly than to reach for a report that was never tied to the verse. What the Sunnah does supply is the positive side of the same coin, the worship that does rest on authority and knowledge, and one narration states it as directly as anything could.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয় না। ভিতহীন ইবাদতের অভিযোগ কুরআন নিজের ভাষাতেই করেছে, আর তাফসীরকারেরা কোনো সহায়ক বর্ণনা ছাড়াই তা ব্যাখ্যা করেছেন। যে বর্ণনা কখনো এ আয়াতের সঙ্গে যুক্ত ছিল না, তা টেনে আনার চেয়ে এ কথা খোলাখুলি বলে দেওয়াই ভালো। সুন্নাহ যা দেয় তা একই মুদ্রার অন্য পিঠ: এমন ইবাদত, যা সত্যিই দলীল আর জ্ঞানের উপর দাঁড়িয়ে। একটি বর্ণনা কথাটা একেবারে সরাসরি বলে দেয়।"
          },
          {
            "en": "Riding behind the Prophet, peace be upon him, Mu'adh ibn Jabal was asked what Allah's right over His servants is. The answer, recorded by al-Bukhari, is that they worship Him and associate nothing with Him. The report is not revealed about this verse and should not be read as its occasion; it is a general statement of tawhid. But it names exactly what 22:71 finds missing. The idolater worships what carries no warrant; the servant here is directed to worship the One whose sole right to be worshipped is the whole of the case.",
            "bn": "মুআয ইবন জাবাল (রাঃ) নবী ﷺ-এর পেছনে একই বাহনে বসে ছিলেন, তখন তাঁকে জিজ্ঞেস করা হলো, বান্দাদের উপর আল্লাহর হক কী। বুখারীতে বর্ণিত জবাব: তারা তাঁর ইবাদত করবে, আর তাঁর সঙ্গে কোনো কিছুকে শরিক করবে না। বর্ণনাটি এ আয়াত প্রসঙ্গে আসেনি, একে আয়াতের শানে নুযূল ভাবা ঠিক নয়; এটি তাওহিদের একটি সাধারণ ঘোষণা। তবে ২২:৭১ যা অনুপস্থিত দেখায়, এ হাদিস ঠিক সেটারই নাম বলে দেয়। মুশরিক এমন কিছুর ইবাদত করে যার কোনো দলীল নেই; আর এখানে বান্দাকে বলা হচ্ছে সেই একজনের ইবাদত করতে, ইবাদতের হক একমাত্র যাঁর, আর এটুকুই পুরো যুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Helper for the Wrongdoer",
          "bn": "জালিমের কোনো সহায় নেই"
        },
        "p": [
          {
            "en": "The verse ends with a warning: and the wrongdoers have no helper. The commentators read az-zalimin here as the idolaters themselves, called wrongdoers because shirk is the gravest wrong a person can place against his Lord. Ibn Kathir explains min nasir as none to help them against Allah when His punishment descends. At-Tabari sets the scene on the Day of Resurrection, with no helper to rescue them from the punishment. Al-Baghawi reads the helper as a preventer, someone who could hold Allah's punishment back. There is none.",
            "bn": "আয়াত শেষ হয় এক সতর্কবাণীতে, জালিমদের কোনো সাহায্যকারী নেই। তাফসীরকারেরা এখানে জালিমীন বলতে মুশরিকদেরই বোঝেন, যাদের জালিম বলা হয় কারণ শিরকই মানুষের রবের বিরুদ্ধে সবচেয়ে বড় অন্যায়। ইবন কাসীর মিন নাসীর ব্যাখ্যা করেন এভাবে, আল্লাহর শাস্তি যখন নেমে আসবে তখন তাদের সাহায্য করার কেউ থাকবে না। তাবারী দৃশ্যটা রাখেন কিয়ামতের দিনে, যখন আল্লাহর শাস্তি থেকে উদ্ধার করার কোনো সাহায্যকারী নেই। বাগাভী সাহায্যকারীকে পড়েন প্রতিরোধকারী হিসেবে, যে আল্লাহর শাস্তি ঠেকিয়ে রাখতে পারে। এমন কেউ নেই।"
          },
          {
            "en": "This must be said plainly, in both what it means and what it does not. The verse describes the idolaters of that account and the reckoning their choice earns before Allah; it licenses nothing against any living person or community, and hands nobody the right to name and punish a wrongdoer in Allah's place. The judgement it speaks of is Allah's alone, and its time is the Day of Resurrection. For the reader now, the warning turns inward. If worship without a helper is the wrongdoer's end, the mercy is that the door back to grounded worship still stands open.",
            "bn": "কথাটা পরিষ্কার করে বলা দরকার: আয়াত কী বোঝায় আর কী বোঝায় না। আয়াতে আছে সেই ঘটনার মুশরিকদের কথা, আর নিজেদের বেছে নেওয়া পথের কারণে আল্লাহর কাছে তাদের যে হিসাব দিতে হবে, তার কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, আর আল্লাহর জায়গায় দাঁড়িয়ে কাউকে জালিম বলে চিহ্নিত করে শাস্তি দেওয়ার অধিকারও কাউকে দেয় না। এখানে যে বিচারের কথা, তা কেবল আল্লাহর, আর তার সময় কিয়ামতের দিন। আজকের পাঠকের জন্য সতর্কবাণীটা নিজের দিকে ফেরে। সাহায্যকারীহীন ইবাদত যদি জালিমের পরিণতি হয়, তবে রহমত হলো, মজবুত ভিতের ইবাদতে ফেরার দরজা এখনো খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Building on Solid Ground",
          "bn": "মজবুত ভিতের উপর গড়া"
        },
        "p": [
          {
            "en": "So the verse leaves a practical task, not only a picture of someone else's error. It invites a person to walk through his own convictions and ask, of each of them, which ground it stands on. Some will rest on a warrant he can name and knowledge he has weighed. Others, honestly examined, will turn out to be held for no better reason than that they were always there. The verse does not ask him to throw those away. It asks him to go and find whether a ground exists, and to stand on it if it does.",
            "bn": "তাই আয়াত শুধু অন্যের ভুলের ছবি দেখিয়ে থামে না, একটা বাস্তব কাজও দিয়ে যায়। আয়াত মানুষকে ডাকে নিজের বিশ্বাসগুলো একে একে দেখে নিতে, আর প্রতিটির ব্যাপারে জিজ্ঞেস করতে: এটা কোন ভিতের উপর দাঁড়িয়ে? কিছু বিশ্বাস দাঁড়িয়ে থাকবে এমন দলীলের উপর যার নাম সে বলতে পারে, আর এমন জ্ঞানের উপর যা সে যাচাই করেছে। আর কিছু, সৎভাবে খতিয়ে দেখলে, দেখা যাবে শুধু এ কারণেই ধরে রাখা যে সেগুলো বরাবরই ছিল। আয়াত সেগুলো ছুড়ে ফেলতে বলে না। বলে খুঁজে দেখতে, কোনো ভিত আছে কি না, আর থাকলে তার উপর দাঁড়াতে।"
          },
          {
            "en": "The whole of the verse points in a single direction. The idolater fails on both counts at once, with no authority sent down and no knowledge held. The believer's answer is to succeed on both: to worship the God whose right to be worshipped revelation has established, and to hold that worship with knowledge he keeps seeking rather than assuming. Belief built this way does not fear the question, where is your proof? It has an answer, because it once went looking for a proof. That is the difference between worship that stands and worship with nothing at all beneath it.",
            "bn": "গোটা আয়াতটা একটা দিকেই ইঙ্গিত করে। মুশরিক একসঙ্গে দুই জায়গাতেই ব্যর্থ: আল্লাহর নাজিল করা কোনো দলিল তার হাতে নেই, নিজের কোনো জ্ঞানও নেই। মুমিনের জবাব হলো দুই জায়গাতেই উতরে যাওয়া। সে ইবাদত করে সেই আল্লাহর, ওহি যাঁর ইবাদতের হক প্রমাণ করে দিয়েছে। আর সেই ইবাদত সে ধরে রাখে জ্ঞান দিয়ে; সে জ্ঞান সে ধরে নেয় না, বরং খুঁজতেই থাকে। এভাবে গড়ে ওঠা ঈমান 'তোমার দলিল কোথায়?' প্রশ্নটাকে ভয় পায় না। তার কাছে জবাব আছে, কারণ একদিন সে নিজেই দলিল খুঁজতে বেরিয়েছিল। মজবুত ভিতের ওপর দাঁড়ানো ইবাদত আর নিচে কিছুই নেই এমন ইবাদতের তফাত এখানেই।"
          }
        ]
      }
    ]
  },
  "22:73": {
    "sections": [
      {
        "h": {
          "en": "A Call to All People",
          "bn": "সব মানুষকে এক ডাক"
        },
        "p": [
          {
            "en": "Ya ayyuha-n-nasu, duriba mathalun fa-stami'u lah: O people, a likeness has been struck, so listen to it. Al-Qurtubi ties the verse to 22:71, two verses back, where people worship besides Allah that for which He sent down no warrant and of which they have no knowledge. The likeness answers that worship. He also records a reading difference: most read tad'una, those you call on, addressing the hearers, while as-Sulami, Abu al-'Aliya and Ya'qub read yad'una, those they call on, as a report about them. Al-Baghawi names Ya'qub for it too.",
            "bn": "ইয়া আইয়ুহান নাস, দুরিবা মাসালুন ফাসতামি'উ লাহ: হে মানুষ, একটি দৃষ্টান্ত দেওয়া হলো, তাই মন দিয়ে শোনো। কুরতুবী আয়াতটিকে জুড়ে দেন দুই আয়াত আগের ২২:৭১-এর সঙ্গে। সেখানে বলা হয়েছে, মানুষ আল্লাহকে বাদ দিয়ে এমন কিছুর ইবাদত করে, যার পক্ষে তিনি কোনো দলিল নামাননি, আর যার ব্যাপারে তাদের কোনো জ্ঞানও নেই। এই দৃষ্টান্ত সেই ইবাদতেরই জবাব। কুরতুবী একটি কিরাআতের পার্থক্যও উল্লেখ করেন। অধিকাংশ পড়েন তাদ'ঊনা, অর্থাৎ তোমরা যাদের ডাকো, শ্রোতাদের সরাসরি সম্বোধন করে। আর সুলামী, আবুল আলিয়া ও ইয়া'কূব পড়েন ইয়াদ'ঊনা, অর্থাৎ তারা যাদের ডাকে, তাদের সম্পর্কে খবর হিসেবে। বাগাভীও এ কিরাআতের জন্য ইয়া'কূবের নাম নেন।"
          },
          {
            "en": "Whom does the call reach? As-Sa'di says it takes in believers and disbelievers alike: the believers grow in knowledge and insight from it, and against the disbelievers the proof is established. His gloss on listen asks for more than hearing. Give it your ears, he says, understand what it holds, and do not let it meet distracted hearts and turned-away hearing; bring heart and ear to it together. Ibn Kathir's gloss is shorter: be silent and understand. The Muyassar adds a verb of its own: listen, and reflect on it.",
            "bn": "ডাকটা কাদের কাছে পৌঁছায়? সা'দী বলেন, মুমিন ও কাফির দুই দলই এর আওতায়। মুমিনদের জ্ঞান আর অন্তর্দৃষ্টি এতে বাড়ে, আর কাফিরদের বিরুদ্ধে প্রমাণ দাঁড়িয়ে যায়। 'শোনো' কথাটির ব্যাখ্যায় তিনি শুধু কানে শোনার চেয়ে বেশি কিছু চান। তাঁর ভাষায়: কান পেতে দাও, এর ভেতরে যা আছে তা বোঝো। দৃষ্টান্তটা যেন উদাসীন মন আর মুখ ফিরিয়ে রাখা কানের সামনে না পড়ে। মন আর কান দুটোই এর দিকে ফেরাও। ইবন কাসীরের ব্যাখ্যা আরও ছোট: চুপ করো, আর বোঝো। মুয়াসসার নিজের পক্ষ থেকে আরেকটি ক্রিয়া যোগ করে: শোনো, আর এ নিয়ে তাদাব্বুর করো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness With No Story",
          "bn": "গল্পহীন এক দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "No story follows the words a likeness has been struck; what follows is a claim about inability. At-Tabari meets this through the vocabulary. Daraba here means ja'ala, to set or impose, as when people say a ruler imposed a levy on his subjects, or a poll tax was imposed on the Christians. Mathal means shabah, a likeness or counterpart. So the sentence says: a likeness has been set up for Me, O people. The likeness is the gods themselves, whom the idolaters made Allah's counterparts by worshipping them alongside Him.",
            "bn": "দৃষ্টান্তের ঘোষণার পর কোনো কাহিনি আসে না। আসে অক্ষমতার একটি দাবি। তাবারী এর সমাধান খোঁজেন শব্দের ভেতরে। এখানে দারাবা মানে জা'আলা, অর্থাৎ নির্ধারণ করা বা চাপিয়ে দেওয়া। আরবরা বলে, শাসক প্রজাদের উপর বাহিনীতে যোগদান চাপিয়ে দিলেন, কিংবা খ্রিস্টানদের উপর জিযয়া ধার্য হলো। আর মাসাল মানে শাবাহ, অর্থাৎ সাদৃশ্য বা সমকক্ষ। তাহলে বাক্যের অর্থ দাঁড়ায়: হে মানুষ, আমার জন্য একটা সমকক্ষ দাঁড় করানো হয়েছে। সেই সমকক্ষ হলো দেবতাগুলো নিজেই। মুশরিকরা তাদেরকে আল্লাহর সঙ্গে ইবাদতে শরিক করে তাঁর সমকক্ষ বানিয়েছিল।"
          },
          {
            "en": "On that reading, listen to it means: listen to the state and description of what they set up for Me, and al-Baghawi says the same in nearly the same words. Al-Qurtubi asks the question openly: where, then, is the likeness that was struck? He gives two answers. Al-Akhfash said there is no likeness here as such; the sense is that they struck a likeness for Me, so hear what they say, since the disbelievers made a likeness for Allah by worshipping others besides Him.",
            "bn": "এই ব্যাখ্যায় 'মন দিয়ে শোনো' মানে দাঁড়ায়: তারা আমার জন্য যা দাঁড় করিয়েছে, তার অবস্থা আর বৈশিষ্ট্য শোনো। বাগাভীও প্রায় একই ভাষায় একই কথা বলেন। কুরতুবী প্রশ্নটা সরাসরি তোলেন: তাহলে যে দৃষ্টান্ত দেওয়া হলো, সেটা কোথায়? তিনি দুটি জবাব দেন। আখফাশের মতে, এখানে আসলে কোনো দৃষ্টান্ত নেই। অর্থ হলো, তারা আমার জন্য একটা সমকক্ষ বানিয়েছে, তাদের কথাটা শোনো। কারণ আল্লাহ ছাড়া অন্যের ইবাদত করে কাফিররা আল্লাহর জন্য একটা সমকক্ষ বানিয়ে নিয়েছিল।"
          },
          {
            "en": "The second answer is al-Qutabi's: the likeness is that of anyone who worships gods unable to create a fly, or to recover what a fly takes. An-Nahhas, also quoted by al-Qurtubi, read it as Allah setting forth what is worshipped besides Him as a likeness, making plain a picture for you and for what you worship, and he counted this among the best things said on it. Why a likeness at all? Al-Qurtubi answers that Allah's proofs, given through likenesses, come nearer to their understanding. Ma'arif al-Qur'an notes the phrase usually introduces an incident, but here it illustrates the folly of idol worship.",
            "bn": "দ্বিতীয় জবাব কুতাবীর। তাঁর মতে, দৃষ্টান্তটি এমন লোকের, যে এমন দেবতার ইবাদত করে যারা একটা মাছিও বানাতে পারে না, আর মাছি কিছু নিয়ে গেলে তা ফিরিয়েও আনতে পারে না। কুরতুবী নাহহাসের মতও উদ্ধৃত করেন। নাহহাসের ব্যাখ্যায় আল্লাহ নিজেই তাঁকে বাদ দিয়ে যাদের ইবাদত করা হয় তাদের দৃষ্টান্ত হিসেবে পেশ করেছেন, তোমাদের জন্য আর তোমাদের উপাস্যদের জন্য একটা ছবি স্পষ্ট করে দিয়েছেন। নাহহাস একে এ বিষয়ে বলা সবচেয়ে সুন্দর কথাগুলোর একটি মনে করতেন। কিন্তু দৃষ্টান্ত বলা কেন? কুরতুবীর জবাব: দৃষ্টান্তের মাধ্যমে আল্লাহর দলিল তাদের বুঝের বেশি কাছে আসে। মাআরিফুল কুরআন বলে, শব্দগুচ্ছটি সাধারণত কোনো ঘটনা উদাহরণ হিসেবে আনতে ব্যবহৃত হয়। এখানে তা নয়, এখানে মূর্তিপূজার নির্বুদ্ধিতা একটা দৃষ্টান্তে তুলে ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Fly Between Them",
          "bn": "সবাই মিলেও একটি মাছি নয়"
        },
        "p": [
          {
            "en": "Inna-lladhina tad'una min duni-llah: those you call on besides Allah. Al-Qurtubi gives three identifications. First, the idols, which stood around the Ka'bah, 360 of them. It was also said: the chiefs who turned people away from obeying Allah; and: the devils who drove them to disobey Him. Al-Qurtubi judges the first the most correct, and al-Baghawi glosses the phrase simply as the idols. As-Sa'di draws the circle wider: the phrase, he says, includes everything that is called on besides Allah.",
            "bn": "ইন্নাল্লাযীনা তাদ'ঊনা মিন দূনিল্লাহ: আল্লাহকে বাদ দিয়ে তোমরা যাদের ডাকো। কুরতুবী এদের তিনটি পরিচয় দেন। প্রথমত মূর্তিগুলো, যেগুলো কা'বার চারপাশে দাঁড়িয়ে ছিল, সংখ্যায় ৩৬০টি। আরেক মতে, সেই নেতারা যারা মানুষকে আল্লাহর আনুগত্য থেকে ফিরিয়ে রেখেছিল। আরেক মতে, সেই শয়তানেরা যারা তাদের আল্লাহর নাফরমানিতে ঠেলে দিয়েছিল। কুরতুবীর বিচারে প্রথম মতটিই বেশি সঠিক। বাগাভীও শব্দগুচ্ছের ব্যাখ্যা দেন সোজা কথায়: মূর্তিগুলো। সা'দী পরিধিটা আরও বড় করেন। তাঁর মতে, আল্লাহকে বাদ দিয়ে যাকেই ডাকা হয়, সবই এর অন্তর্ভুক্ত।"
          },
          {
            "en": "Lan yakhluqu dhubaban wa lawi-jtama'u lah: they will never create a fly, even if they gathered together for it. Ibn Kathir spells out the gathering: if every idol and rival you worship came together to manage the creation of a single fly, they could not. At-Tabari says the fly is meant in its smallness and littleness, and that they fail because it lies beyond their power, even with all of them joined for its making. The Muyassar draws the conclusion: then how could they create anything greater? As-Sa'di agrees that what lies above the fly is all the more beyond them.",
            "bn": "লান ইয়াখলুকূ যুবাবান ওয়া লাওইজতামা'ঊ লাহ: তারা কখনো একটা মাছিও সৃষ্টি করতে পারবে না, এ কাজে সবাই একজোট হলেও। একজোট হওয়ার ছবিটা ইবন কাসীর খুলে বলেন। তোমরা যত মূর্তি আর শরিকের ইবাদত করো, সবগুলো মিলে যদি একটা মাছি বানাতে চায়, তবুও পারবে না। তাবারী বলেন, মাছির কথা আসছে তার ক্ষুদ্রতা আর তুচ্ছতার জন্য। তারা ব্যর্থ, কারণ এটা তাদের সাধ্যের বাইরে, সবাই মিলে চেষ্টা করলেও। মুয়াসসার উপসংহার টানে: তাহলে এর চেয়ে বড় কিছু তারা কীভাবে বানাবে? সা'দীও বলেন, মাছির চেয়ে বড় যা কিছু, তা তো আরও বেশি তাদের নাগালের বাইরে।"
          },
          {
            "en": "Why the fly, and not another creature? Al-Qurtubi names four qualities particular to it: its lowliness, its weakness, its being thought filthy, and its great numbers. He adds that it was called dhubab for its constant movement. If those worshipped besides Allah cannot create the like of the weakest and most despised of animals, he asks, or fend off its harm, how could they be gods to be worshipped and lords to be obeyed? He calls this among the strongest proofs and the clearest demonstrations. Ibn Kathir places the fly among the weakest and most despised of Allah's creatures, as-Sa'di among the most despised and lowly.",
            "bn": "মাছিই কেন, অন্য কোনো প্রাণী নয় কেন? কুরতুবী মাছির চারটি বৈশিষ্ট্যের কথা বলেন: তার তুচ্ছতা, তার দুর্বলতা, মানুষ তাকে নোংরা মনে করে, আর তার সংখ্যা অগণিত। তিনি আরও বলেন, সারাক্ষণ নড়াচড়ার কারণে তার নাম হয়েছে যুবাব। তাঁর প্রশ্ন: প্রাণীদের মধ্যে সবচেয়ে দুর্বল আর তুচ্ছটির মতো একটা কিছুও যদি আল্লাহ ছাড়া অন্য উপাস্যরা বানাতে না পারে, তার কষ্ট থেকেও বাঁচাতে না পারে, তবে তারা কীভাবে ইবাদতের যোগ্য ইলাহ আর আনুগত্যের যোগ্য রব হয়? কুরতুবী একে সবচেয়ে মজবুত দলিল আর সবচেয়ে স্পষ্ট প্রমাণগুলোর একটি বলেন। ইবন কাসীরের চোখে মাছি আল্লাহর সবচেয়ে দুর্বল ও তুচ্ছ সৃষ্টিগুলোর একটি, আর সা'দীর চোখে সবচেয়ে হীন ও নগণ্য সৃষ্টিগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ant and a Barley Grain",
          "bn": "পিঁপড়ে আর যবের দানা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a narration to this clause. He gives it first from Imam Ahmad, from Abu Hurayrah (RA), then says the two Sahihs carry it by way of 'Umarah from Abu Zur'ah from Abu Hurayrah. Al-Bukhari includes it in his Sahih (no. 7559) in this wording: Abu Hurayrah (RA) said, I heard the Prophet ﷺ say: Allah, Mighty and Majestic, said: and who is more unjust than one who sets out to create as I create? Let them create a tiny ant, or let them create a grain, or a barley grain.",
            "bn": "এই অংশে ইবন কাসীর একটি বর্ণনা জুড়ে দেন। প্রথমে তিনি এটি আনেন ইমাম আহমাদ থেকে, আবু হুরায়রা (রাঃ)-এর সূত্রে। তারপর বলেন, দুই সহীহ গ্রন্থেও এটি আছে, উমারা থেকে, তিনি আবু যুর'আ থেকে, তিনি আবু হুরায়রা থেকে। বুখারী তাঁর সহীহ গ্রন্থে (নং ৭৫৫৯) এটি এনেছেন এই ভাষায়: আবু হুরায়রা (রাঃ) বলেন, আমি নবী ﷺ-কে বলতে শুনেছি: মহান ও মহিমান্বিত আল্লাহ বলেছেন: তার চেয়ে বড় জালিম আর কে, যে আমার সৃষ্টির মতো সৃষ্টি করতে যায়? তারা একটা ক্ষুদ্র পিঁপড়ে বানাক, কিংবা একটা দানা বা একটা যবের দানা বানাক।"
          },
          {
            "en": "Muslim has it as well (no. 2111), and his chains give its setting: Abu Hurayrah (RA), in a house in Madinah, saw pictures, in one chain a painter at work, and recalled these words. So the narration was spoken about image-making; it is not reported as the occasion of this verse. Ibn Kathir introduces it with the words just as, setting it beside the verse as a parallel challenge. The verse names a fly; the narration names a tiny ant and a grain of barley. Both choose the smallest thing a person could name, and both leave the challenge standing.",
            "bn": "মুসলিমও এটি এনেছেন (নং ২১১১), আর তাঁর সনদগুলো ঘটনার প্রেক্ষাপটও জানায়। মদীনার একটি বাড়িতে আবু হুরায়রা (রাঃ) ছবি দেখতে পান। এক সনদে আছে, একজন চিত্রকর তখন ছবি আঁকছিল। তা দেখে তিনি এই কথাগুলো স্মরণ করেন। অর্থাৎ বর্ণনাটি এসেছে ছবি বানানো প্রসঙ্গে। এ আয়াত নাযিলের উপলক্ষ হিসেবে এটি বর্ণিত হয়নি। ইবন কাসীর এটি এনেছেন 'যেমন' শব্দ দিয়ে, আয়াতের চ্যালেঞ্জের পাশে একই রকম আরেকটি চ্যালেঞ্জ হিসেবে। আয়াত নাম নেয় মাছির, বর্ণনাটি নাম নেয় ক্ষুদ্র পিঁপড়ে আর যবের দানার। দুই জায়গাতেই বেছে নেওয়া হয়েছে মানুষের মুখে আসা সবচেয়ে ছোট জিনিসটা, আর দুই জায়গাতেই চ্যালেঞ্জটা আজও দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Fly Carries Off",
          "bn": "মাছি যা উড়িয়ে নেয়"
        },
        "p": [
          {
            "en": "Wa in yaslubhumu-dh-dhubabu shay'an la yastanqidhuhu minh: and if the fly snatches something from them, they cannot rescue it from it. Istinqadh, al-Qurtubi explains, is rescue and recovery. What would a fly take from an idol? Al-Qurtubi and al-Baghawi both carry, as Ibn 'Abbas's (RA) report, that they used to smear their idols with saffron, and when it dried the fly came and took some. As-Suddi, in both, said they set food before the idols and the flies settled on it and ate. Al-Baghawi adds Ibn Zayd's report of jewels and perfume, of which a fly or a bird might carry off a piece.",
            "bn": "ওয়া ইন ইয়াসলুবহুমুয যুবাবু শাই'আন লা ইয়াসতানকিযূহু মিনহ: আর মাছি যদি তাদের কাছ থেকে কিছু ছিনিয়ে নেয়, তারা তার কাছ থেকে তা উদ্ধার করতে পারে না। কুরতুবী বলেন, ইসতিনকায মানে উদ্ধার করা, ছাড়িয়ে আনা। মূর্তির কাছ থেকে মাছি কী নেবে? কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর বর্ণনা হিসেবে আনেন: তারা মূর্তির গায়ে জাফরান মাখাত, তা শুকিয়ে গেলে মাছি এসে খানিকটা নিয়ে যেত। দুজনের কাছেই সুদ্দীর বর্ণনা আছে: তারা মূর্তির সামনে খাবার রাখত, আর মাছি তাতে বসে খেত। বাগাভী ইবন যায়দের বর্ণনাও যোগ করেন। মূর্তিগুলো রত্ন আর সুগন্ধিতে সাজানো থাকত, তার কোনো টুকরো পড়ে গেলে মাছি বা পাখি তা নিয়ে যেত।"
          },
          {
            "en": "At-Tabari and Ibn Kathir keep to the general case, the perfume and whatever else was on the idol. Al-Qurtubi also records, as something said, that the snatching is the pain of the fly's bite on their bodies, which robs them of patience and composure. Ibn Kathir reads the clause as a step beyond the first: they cannot create one fly, and, more telling still, cannot resist it or get redress from it. As-Sa'di calls this the utmost limit of incapacity. Ma'arif al-Qur'an asks the worshipper the obvious question: if they cannot guard their offerings against flies, how can they protect you from any calamity?",
            "bn": "তাবারী ও ইবন কাসীর সাধারণ কথাতেই থাকেন: সুগন্ধি, আর মূর্তির গায়ে যা কিছু থাকত। কুরতুবী 'বলা হয়' বলে আরেকটি মতও উল্লেখ করেন। সেই মতে ছিনিয়ে নেওয়া মানে মাছির কামড়ের যন্ত্রণা, যা তাদের ধৈর্য আর স্থিরতা কেড়ে নেয়। ইবন কাসীর এ অংশকে প্রথম অংশের চেয়ে এক ধাপ বেশি দেখেন। তারা একটা মাছি বানাতে পারে না, এর চেয়েও বড় কথা, মাছির মোকাবিলা করতে বা তার কাছ থেকে প্রতিশোধ নিতেও পারে না। সা'দী একে অক্ষমতার চূড়ান্ত সীমা বলেন। মাআরিফুল কুরআন উপাসককে সোজা প্রশ্নটি করে: যারা নিজেদের সামনে রাখা খাবারও মাছির হাত থেকে বাঁচাতে পারে না, তারা তোমাকে বিপদ থেকে কীভাবে বাঁচাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Who Seeks, and Who Is Sought",
          "bn": "কে চায়, কাকে চাওয়া হয়"
        },
        "p": [
          {
            "en": "Da'ufa-t-talibu wal-matlub: weak are the seeker and the sought. The Arabic names neither, and the fetched commentators carry three readings. In the first, the seeker is the false gods, trying to recover what was taken, and the sought is the fly. At-Tabari narrates it from Ibn 'Abbas (RA) through Ibn Jurayj and calls it the correct view, since the verse is an account of the gods and the fly, and a clause is likelier to speak of what it is joined to. Ibn Kathir calls it the apparent sense of the context.",
            "bn": "দা'উফাত তালিবু ওয়াল মাতলূব: প্রার্থী আর প্রার্থিত, দুজনেই দুর্বল। আরবি বাক্য কারও নাম বলে না, আর সংগৃহীত তাফসীরগুলোতে তিনটি ব্যাখ্যা পাওয়া যায়। প্রথম ব্যাখ্যায় প্রার্থী হলো মিথ্যা উপাস্যরা, যারা হারানো জিনিস ফিরে পেতে চায়, আর প্রার্থিত হলো মাছি। তাবারী এটি ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন এবং একেই সঠিক মত বলেন। তাঁর যুক্তি: আয়াতের পুরো আলোচনা উপাস্য আর মাছিকে নিয়ে, আর বাক্যের শেষাংশ তার সঙ্গে যুক্ত বিষয়ের কথা বলবে, এটাই বেশি স্বাভাবিক। ইবন কাসীর বলেন, প্রসঙ্গের বাহ্যিক অর্থও এটাই।"
          },
          {
            "en": "The Muyassar and as-Sa'di follow this first reading: the seeker is the deity worshipped besides Allah, the sought is the fly, and each is weak. Al-Baghawi, however, reports Ibn 'Abbas (RA) the other way round. In his version the seeker is the fly, seeking the perfume it takes from the idol, and the sought is the idol, from which the fly seeks its plunder. He then gives the first reading as the reverse view. Al-Qurtubi lists both orders without naming anyone. The two fetched reports from Ibn 'Abbas therefore do not agree.",
            "bn": "মুয়াসসার ও সা'দী এই প্রথম ব্যাখ্যাই অনুসরণ করেন। তাঁদের কাছে প্রার্থী হলো আল্লাহকে বাদ দিয়ে যার ইবাদত করা হয় সে, আর প্রার্থিত হলো মাছি, আর দুজনেই দুর্বল। কিন্তু বাগাভী ইবন আব্বাস (রাঃ)-এর কথাটি আনেন উল্টো করে। তাঁর বর্ণনায় প্রার্থী হলো মাছি, যে মূর্তির গা থেকে সুগন্ধি নিতে চায়। আর প্রার্থিত হলো মূর্তি, যার কাছ থেকে মাছি তার লুটের মাল চায়। প্রথম ব্যাখ্যাটিকে বাগাভী উল্লেখ করেন উল্টো মত হিসেবে। কুরতুবী কারও নাম না নিয়ে দুই ক্রমই উল্লেখ করেন। ফলে সংগৃহীত দুটি সূত্রে ইবন আব্বাসের কথা দুই রকম এসেছে।"
          },
          {
            "en": "The third reading moves the seeker out of the scene with the fly. The seeker is the worshipper, who asks the idol for his need, and the sought is the idol, asked to give what it is asked, and both are too weak for it. Ibn Kathir gives this from as-Suddi and others, al-Baghawi from ad-Dahhak, at-Tabari from some he leaves unnamed, and al-Qurtubi as one view. Ma'arif al-Qur'an renders it the invoker and the invoked: if the object of worship is so utterly weak, those worshipping it must be weaker still. This article takes none of the three as settled.",
            "bn": "তৃতীয় ব্যাখ্যা প্রার্থীকে মাছির দৃশ্য থেকে সরিয়ে আনে। এখানে প্রার্থী হলো উপাসক, যে মূর্তির কাছে নিজের প্রয়োজন চায়। আর প্রার্থিত হলো মূর্তি, যার কাছে চাওয়া হয় যেন সে চাওয়া জিনিস দেয়। এ কাজে দুজনেই অক্ষম। ইবন কাসীর এ মত আনেন সুদ্দী ও অন্যদের থেকে, বাগাভী দাহহাক থেকে, তাবারী নাম না বলে 'কেউ কেউ' থেকে, আর কুরতুবী একটি মত হিসেবে। মাআরিফুল কুরআন অনুবাদ করে: আহ্বানকারী আর আহূত দুজনেই দুর্বল। যার ইবাদত করা হয় সে-ই যদি এত দুর্বল হয়, তবে তার উপাসক আরও বেশি দুর্বল। এই লেখা তিনটির কোনোটিকেই চূড়ান্ত বলে ধরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Estimate Far Too Small",
          "bn": "আল্লাহর কদর যারা বোঝেনি"
        },
        "p": [
          {
            "en": "At-Tabari sets the contrast out in Allah's own voice as he paraphrases the verse. The passage was a rebuke, he says, to the idolaters of Quraysh: how can something be made My likeness in worship that has no power to create a fly, and cannot defend itself when a fly takes from it, while I am the Creator of all in the heavens and the earth, their Owner, giving life and death as I will? Whoever does that, at-Tabari concludes, is beyond doubt at the very end of ignorance.",
            "bn": "তাবারী আয়াতের ব্যাখ্যায় পার্থক্যটা তুলে ধরেন আল্লাহর নিজের জবানিতে। তিনি বলেন, এ আয়াত ছিল কুরাইশের মুশরিকদের প্রতি ভর্ৎসনা। ভাবটা এই: যে একটা মাছিও সৃষ্টি করতে পারে না, মাছি কিছু নিয়ে গেলে নিজেকে রক্ষাও করতে পারে না, তাকে কীভাবে ইবাদতে আমার সমকক্ষ বানানো হয়? অথচ আসমান ও জমিনের সবকিছুর স্রষ্টা আমি, সবকিছুর মালিক আমি, যাকে ইচ্ছা জীবন দিই, যাকে ইচ্ছা মৃত্যু দিই। তাবারীর উপসংহার: যে এমন করে, সে নিঃসন্দেহে অজ্ঞতার শেষ সীমায় পৌঁছে গেছে।"
          },
          {
            "en": "The verdict the next verse gives, 22:74, names the root of it: they have not esteemed Allah as He deserves; Allah is Strong, Mighty. At-Tabari explains that those who made gods His partners did not magnify Him with His due greatness, did not make their worship His alone, and did not know Him as He should be known. Ibn Kathir: they failed to recognise His might and power when they set beside Him what cannot even ward off a fly.",
            "bn": "পরের আয়াত ২২:৭৪ রায় দেয়, আর তাতে গোড়ার কথাটা ধরা পড়ে: তারা আল্লাহর যথাযোগ্য কদর করেনি; নিশ্চয়ই আল্লাহ মহাশক্তিমান, মহাপরাক্রমশালী। তাবারী ব্যাখ্যা করেন, যারা উপাস্যদের তাঁর শরিক বানিয়েছে, তারা তাঁর প্রাপ্য মহিমা দেয়নি, ইবাদত কেবল তাঁর জন্য খাঁটি করেনি, আর তাঁকে যেভাবে চেনা উচিত সেভাবে চেনেনি। ইবন কাসীরের ভাষায়, যে একটা মাছিও তাড়াতে পারে না, তাকে তাঁর পাশে দাঁড় করিয়ে তারা তাঁর পরাক্রম ও শক্তি চিনতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Questions for the Heart",
          "bn": "নিজের মনের কাছে দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "A word on who is addressed. The verse answers the idol worship of Makkah, and at-Tabari names the idolaters of Quraysh as its first target. It describes what the text describes and licenses nothing against any living person or community, neither contempt nor harm. Its audience, as-Sa'di said, includes the believers, who are meant to grow in insight from it. The reader's work with it, then, is not to point outward but to turn its two questions on whatever he himself leans on.",
            "bn": "কাকে সম্বোধন করা হচ্ছে, সে বিষয়ে একটা কথা। আয়াতটি মক্কার মূর্তিপূজার জবাব, আর তাবারী এর প্রথম লক্ষ্য হিসেবে কুরাইশের মুশরিকদের নাম নেন। আয়াতটি কেবল তা-ই বর্ণনা করে যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে অবজ্ঞা বা ক্ষতির কোনো অনুমতি এটি দেয় না। সা'দী বলেছেন, এর শ্রোতাদের মধ্যে মুমিনরাও আছে, যাদের অন্তর্দৃষ্টি এতে বাড়ার কথা। তাই পাঠকের কাজ অন্যের দিকে আঙুল তোলা নয়। তার কাজ হলো, নিজে যার উপর ভর দিয়ে আছে, তার সামনে আয়াতের দুটি প্রশ্ন রাখা।"
          },
          {
            "en": "The questions are easy to carry. Could it make a fly? Could it get back what a fly takes? Put them to whatever quietly receives the hope, fear or trust that belongs to Allah: money, a patron, a reputation, a plan. The verse does not despise any of these in its proper place. It asks only whether one is being asked to do what only the Strong and Mighty can do. Answered honestly, the questions return each thing to its size, and the esteem it had borrowed goes back to the One it is due to.",
            "bn": "প্রশ্ন দুটি মনে রাখা সহজ। এটা কি একটা মাছি বানাতে পারে? মাছি যা নিয়ে যায়, এটা কি তা ফিরিয়ে আনতে পারে? যে আশা, ভয় বা ভরসা আল্লাহর প্রাপ্য, তার কিছুটা চুপিচুপি যার কাছে চলে যায়, তার সামনে প্রশ্ন দুটি রাখুন। হতে পারে তা টাকা, কোনো পৃষ্ঠপোষক, সুনাম, কিংবা নিজের কোনো পরিকল্পনা। নিজের জায়গায় এগুলোর কোনোটিকেই আয়াত তুচ্ছ করে না। আয়াত শুধু জানতে চায়, যা কেবল মহাশক্তিমান ও মহাপরাক্রমশালী পারেন, সে কাজ এদের কাছে চাওয়া হচ্ছে কি না। সৎভাবে জবাব দিলে প্রতিটি জিনিস তার আসল মাপে ফিরে যায়। আর যে কদর সে ধার করে নিয়েছিল, তা ফিরে যায় তাঁর কাছে, যিনি এর প্রকৃত হকদার।"
          }
        ]
      }
    ]
  },
  "22:75": {
    "sections": [
      {
        "h": {
          "en": "From Idols to Envoys",
          "bn": "মূর্তির কথা থেকে দূতের কথায়"
        },
        "p": [
          {
            "en": "The verses just before this one set out a likeness: those invoked besides Allah cannot create a fly, and cannot win back what a fly snatches from them (22:73). Then 22:74 passes judgement: \"They have not appraised Allah with true appraisal. Indeed, Allah is Powerful and Exalted in Might.\" This verse then turns from the false objects of worship to the true bearers of His word: Allahu yastafi mina l-mala'ikati rusulan wa mina n-nas, Allah chooses messengers from the angels and from people. Inna llaha sami'un basir: Allah is Hearing, Seeing.",
            "bn": "ঠিক আগের আয়াতগুলোতে একটি দৃষ্টান্ত এসেছে: আল্লাহকে ছেড়ে যাদের ডাকা হয়, তারা একটা মাছিও সৃষ্টি করতে পারে না, আর মাছি কিছু ছিনিয়ে নিলে তা উদ্ধারও করতে পারে না (২২:৭৩)। তারপর ২২:৭৪ রায় দেয়: \"তারা আল্লাহর যথাযোগ্য মর্যাদা দেয় না, আল্লাহ নিশ্চিতই ক্ষমতাশালী, মহা পরাক্রান্ত।\" এরপর এ আয়াত মিথ্যা উপাস্যদের প্রসঙ্গ ছেড়ে তাঁর বাণীর সত্যিকার বাহকদের দিকে ফেরে: আল্লাহু ইয়াসতাফী মিনাল মালাইকাতি রুসুলাও ওয়া মিনান নাস, আল্লাহ ফেরেশতাদের মধ্য থেকে রাসূল বেছে নেন, মানুষের মধ্য থেকেও। ইন্নাল্লাহা সামীউম বাসীর: আল্লাহ সব শোনেন, সব দেখেন।"
          },
          {
            "en": "As-Sa'di reads the turn as a planned sequence. Once Allah had made clear His own perfection and the weakness of the idols, and that He alone is worshipped by right, He made clear the standing of the messengers and the virtues that set them apart from the rest of creation. He comments on verses 75 and 76 together, as one passage.",
            "bn": "সা'দী এই মোড়কে দেখেন সাজানো একটি ধারা হিসেবে। আল্লাহ প্রথমে নিজের পূর্ণতা দেখালেন, মূর্তিগুলোর দুর্বলতা দেখালেন, আর জানিয়ে দিলেন যে সত্যিকার উপাস্য কেবল তিনিই। এরপর তিনি দেখালেন রাসূলদের অবস্থান, আর যেসব গুণে তাঁরা বাকি সৃষ্টি থেকে আলাদা। সা'দী ৭৫ ও ৭৬ নম্বর আয়াতের ব্যাখ্যা একসঙ্গে দেন, একটি অংশ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi reads the verse as part of the surah's closing. In his words the surah ends by affirming that Allah chose Muhammad ﷺ to convey the message, so his being sent is nothing unprecedented; his word is bid'i, a thing with nothing before it. If Allah has always chosen messengers, from angels and from people, the sending of Muhammad ﷺ continues the pattern rather than breaking it.",
            "bn": "কুরতুবী আয়াতটিকে পড়েন সূরার সমাপ্তির অংশ হিসেবে। তাঁর ভাষায় সূরাটি শেষ হচ্ছে এই ঘোষণা দিয়ে যে, রিসালাত পৌঁছে দেওয়ার জন্য আল্লাহ মুহাম্মাদ ﷺ-কে বেছে নিয়েছেন। কাজেই তাঁর আগমন অভূতপূর্ব কিছু নয়। কুরতুবীর শব্দটি 'বিদয়ী', মানে এমন নতুন কিছু, যার আগে কোনো নজির নেই। আল্লাহ যদি সবসময়ই ফেরেশতা ও মানুষের মধ্য থেকে রাসূল বেছে থাকেন, তবে মুহাম্মাদ ﷺ-এর প্রেরণ সেই ধারায় ছেদ নয়, ধারারই ধারাবাহিকতা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Selection",
          "bn": "বাছাইয়ের ক্রিয়া"
        },
        "p": [
          {
            "en": "The sentence places the name of Allah before the verb: Allahu yastafi. The verb is form VIII of the root s-f-w, in the imperfect; al-Qurtubi, speaking of the Prophet ﷺ, uses the past form, istafa, He chose. Al-Baghawi glosses yastafi with one word, yakhtar, He chooses. As-Sa'di gives two, yakhtar wa yajtabi, He chooses and He singles out, and later calls the messengers safwat al-khalq, the choicest of creation, using a noun from the same root as the verb.",
            "bn": "বাক্যে ক্রিয়ার আগে এসেছে আল্লাহর নাম: আল্লাহু ইয়াসতাফী। ক্রিয়াটি স-ফ-ও ধাতুর অষ্টম রূপ, বর্তমান-ভবিষ্যৎ কালে। কুরতুবী নবী ﷺ-এর প্রসঙ্গে অতীত রূপটি ব্যবহার করেন: ইসতাফা, তিনি বেছে নিয়েছেন। বাগাভী ইয়াসতাফীর অর্থ দেন এক শব্দে: ইয়াখতার, তিনি বেছে নেন। সা'দী দেন দুই শব্দে: ইয়াখতারু ওয়া ইয়াজতাবী, তিনি বাছেন ও আলাদা করে নেন। পরে তিনি রাসূলদের বলেন সাফওয়াতুল খালক, সৃষ্টির বাছাই করা সেরা অংশ। সাফওয়া শব্দটি ক্রিয়ার একই ধাতু থেকে।"
          },
          {
            "en": "At-Tabari draws out something the wording leaves unsaid. The word rusulan, messengers, appears once, after the angels. When the verse adds wa mina n-nas, and from people, it does not repeat the noun. At-Tabari spells out the sense: Allah chooses messengers from the angels, and from people also messengers. One noun serves both halves of the sentence, so the angel who carries revelation and the human who delivers it share a single title.",
            "bn": "শব্দবিন্যাসে যা অনুক্ত থেকে গেছে, তাবারী তা খুলে বলেন। রুসুলান, অর্থাৎ রাসূলগণ, শব্দটি এসেছে একবার, ফেরেশতাদের পরে। ওয়া মিনান নাস, মানুষের মধ্য থেকেও, বলার সময় আয়াত শব্দটি আর পুনরাবৃত্তি করেনি। তাবারী অর্থটা স্পষ্ট করে দেন: আল্লাহ ফেরেশতাদের মধ্য থেকে রাসূল বেছে নেন, আর মানুষের মধ্য থেকেও রাসূল। একটি শব্দই বাক্যের দুই অংশের কাজ করছে। তাই যে ফেরেশতা ওহী বহন করেন আর যে মানুষ তা অন্যদের কাছে পৌঁছে দেন, দুজনের উপাধি একই।"
          },
          {
            "en": "The choosing has two fields, then, but one Chooser. The verse does not say how the chosen are found, and it leaves no one else room to put a name forward. It reports an act that belongs to Allah alone. Al-Baghawi puts the point in a phrase: the choice is His, and He chooses whom He wills of His creation.",
            "bn": "বাছাইয়ের ক্ষেত্র তাহলে দুটি, কিন্তু যিনি বাছেন তিনি একজন। কাকে কীভাবে খুঁজে নেওয়া হয়, আয়াত তা বলে না। অন্য কারও নাম প্রস্তাব করার সুযোগও রাখে না। আয়াত শুধু এমন এক কাজের খবর দেয়, যা একান্তই আল্লাহর। বাগাভী কথাটা বলেন এক বাক্যে: বাছাইয়ের অধিকার তাঁর, তিনি নিজের সৃষ্টির মধ্য থেকে যাকে ইচ্ছা বেছে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Carriers From the Unseen",
          "bn": "অদৃশ্য জগতের বাহক"
        },
        "p": [
          {
            "en": "Who are the angel messengers? At-Tabari answers with examples: messengers such as Jibril and Mika'il, whom Allah used to send to His prophets. The Muyassar says the same in brief: Allah chooses from the angels messengers to His prophets, and from people messengers to convey His messages to creation. On this reading the angel's errand runs from Allah to the human prophet, and the prophet's errand runs from Allah's word to the people.",
            "bn": "ফেরেশতা রাসূল কারা? তাবারী উদাহরণ দিয়ে উত্তর দেন: জিবরীল ও মীকাঈলের মতো রাসূল, যাঁদের আল্লাহ তাঁর নবীদের কাছে পাঠাতেন। মুয়াসসার সংক্ষেপে একই কথা বলে: আল্লাহ ফেরেশতাদের মধ্য থেকে বেছে নেন নবীদের কাছে পাঠানোর রাসূল, আর মানুষের মধ্য থেকে বেছে নেন সৃষ্টির কাছে তাঁর বাণী পৌঁছানোর রাসূল। এ ব্যাখ্যায় ফেরেশতার কাজ আল্লাহর কাছ থেকে মানুষ-নবী পর্যন্ত, আর নবীর কাজ আল্লাহর বাণীকে মানুষের কাছে পৌঁছানো।"
          },
          {
            "en": "Ibn Kathir widens the angels' office. He says Allah chooses messengers from the angels \"in what He wills of His law and His decree\". The law, shar', is what He reveals; the decree, qadar, is what He ordains shall happen. On his wording, angels are sent not only with revelation to prophets but also with whatever of His decree He wills. The Qur'an says in another place that Allah \"made the angels messengers\" (35:1).",
            "bn": "ইবন কাসীর ফেরেশতাদের দায়িত্বের পরিধি আরও বড় করে দেখান। তিনি বলেন, আল্লাহ ফেরেশতাদের মধ্য থেকে রাসূল বেছে নেন \"তাঁর শরীয়ত ও তাঁর তাকদীরের যে বিষয়ে তিনি চান\"। শরীয়ত মানে তাঁর নাযিল করা বিধান। তাকদীর মানে যা ঘটবে বলে তিনি ফয়সালা করেন। তাঁর এ কথা অনুযায়ী ফেরেশতারা কেবল নবীদের কাছে ওহী নিয়েই আসেন না, আল্লাহর তাকদীরের যে কাজে তিনি চান, সে কাজেও প্রেরিত হন। কুরআন অন্য জায়গায় বলেছে, আল্লাহ \"ফেরেশতাদের দূত বানিয়েছেন\" (৩৫:১)।"
          },
          {
            "en": "Al-Baghawi names four: Jibril, Mika'il, Israfil and 'Azra'il, \"and others\". The last of those names is al-Baghawi's naming; the verse itself names no angel, and at-Tabari stops at the first two. What the verse fixes is the office rather than a roster: among the angels, as among people, some are chosen to carry what Allah sends, and the choosing is His.",
            "bn": "বাগাভী চারজনের নাম বলেন: জিবরীল, মীকাঈল, ইসরাফীল ও আযরাঈল, \"এবং অন্যরা\"। শেষ নামটি বাগাভীর দেওয়া নাম। আয়াত নিজে কোনো ফেরেশতার নাম নেয়নি, আর তাবারী থেমেছেন প্রথম দুজনে। আয়াত যা নির্দিষ্ট করে, তা নামের তালিকা নয়, দায়িত্বের পদ। মানুষের মতো ফেরেশতাদের মধ্যেও কিছুজনকে বেছে নেওয়া হয় আল্লাহর পাঠানো জিনিস বহন করার জন্য, আর বাছাই করেন তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen From Among People",
          "bn": "মানুষের মধ্য থেকে বাছাই"
        },
        "p": [
          {
            "en": "The second half, wa mina n-nas, is where the verse meets its first listeners. At-Tabari explains it as His prophets whom He sent to His servants from the children of Adam. Al-Baghawi gives names: Ibrahim, Musa, 'Isa and Muhammad ﷺ, and others of the prophets, peace be upon them. Ibn Kathir and the Muyassar state the purpose in almost the same words. These messengers are chosen to convey His messages, and the Muyassar adds to whom: to creation.",
            "bn": "দ্বিতীয় অংশে, ওয়া মিনান নাস, আয়াত তার প্রথম শ্রোতাদের সামনে এসে দাঁড়ায়। তাবারী এর ব্যাখ্যা দেন: তাঁর নবীগণ, যাঁদের তিনি আদম সন্তানদের মধ্য থেকে নিজের বান্দাদের কাছে পাঠিয়েছেন। বাগাভী নাম উল্লেখ করেন: ইবরাহীম (আঃ), মূসা (আঃ), ঈসা (আঃ) ও মুহাম্মাদ ﷺ, আর অন্য নবীগণ। ইবন কাসীর ও মুয়াসসার উদ্দেশ্যটা বলেন প্রায় একই ভাষায়: এই রাসূলদের বাছাই করা হয় তাঁর বাণী পৌঁছে দেওয়ার জন্য। মুয়াসসার যোগ করে, কাদের কাছে: সৃষ্টির কাছে।"
          },
          {
            "en": "As-Sa'di gives a description that covers both halves. The messengers, from the angels and from people, are the purest of their kind, the most complete in the qualities of honour, and the most deserving of being chosen. The messengers, he says, are nothing other than the choicest of creation, without qualification. The verse itself ranks neither kind above the other. It names both and gives each the same title, and as-Sa'di's reading leaves each the best of its own kind.",
            "bn": "সা'দী এমন এক বর্ণনা দেন, যা দুই অংশকেই ধরে। ফেরেশতা হোক বা মানুষ, রাসূলগণ নিজ নিজ জাতের সবচেয়ে পবিত্রজন। মর্যাদার গুণে তাঁরা সবচেয়ে পূর্ণ, বাছাই হওয়ার সবচেয়ে বেশি যোগ্য। তাঁর ভাষায়, রাসূলগণ কোনো শর্ত ছাড়াই সৃষ্টির বাছাই করা সেরা অংশ। আয়াত নিজে এক জাতকে আরেক জাতের উপরে স্থান দেয় না। দুই জাতেরই উল্লেখ করে, দুজনকেই এক উপাধি দেয়। আর সা'দীর ব্যাখ্যায় প্রত্যেকে নিজ জাতের সেরা।"
          },
          {
            "en": "For the people first addressed, the human half was the harder one to accept. An angel's errand takes place out of sight; a human messenger stands among the people he is sent to, known by name and by family. It is much harder to accept that a man one knows has been chosen over oneself, and that is where the objection gathered.",
            "bn": "প্রথম শ্রোতাদের কাছে মানুষ-রাসূলের অংশটাই মেনে নেওয়া ছিল কঠিন। ফেরেশতার কাজ চলে চোখের আড়ালে। কিন্তু মানুষ-রাসূল দাঁড়িয়ে থাকেন সেই লোকদেরই মাঝে, যাদের কাছে তাঁকে পাঠানো হয়েছে। সবাই তাঁর নাম জানে, বংশ জানে। চেনা একজন মানুষকে নিজের উপর বেছে নেওয়া হয়েছে, এ মেনে নেওয়া অনেক কঠিন। আপত্তিটা জমাট বেঁধেছিল ঠিক এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Him and Not Us",
          "bn": "আমরা নই, সে কেন"
        },
        "p": [
          {
            "en": "Three of the commentators connect the verse with one objection. At-Tabari introduces it with \"it has been said\", qila: the verse was sent down when the idolaters said, a-unzila 'alayhi dh-dhikru min baynina, has the Reminder been sent down to him from among us? Allah's reply to them, in at-Tabari's paraphrase, was: that is Mine and in My hand, not in the hand of My creation; I choose from among them whom I will for the message. Al-Baghawi states the occasion directly, without a qualifying word.",
            "bn": "তিনজন মুফাসসির আয়াতটিকে একটি আপত্তির সঙ্গে যুক্ত করেন। তাবারী কথাটি আনেন 'বলা হয়েছে', কীলা, শব্দ দিয়ে: মুশরিকরা যখন বলল, আউনযিলা আলাইহিয যিকরু মিম বাইনিনা, আমাদের মধ্যে তার উপরই কি উপদেশবাণী নামল? তখন এ আয়াত নাযিল হয়। তাবারীর ভাষ্যে তাদের প্রতি আল্লাহর জবাব ছিল এই: সেটা আমার এখতিয়ার, আমার হাতে, আমার সৃষ্টির হাতে নয়। রিসালাতের জন্য তাদের মধ্যে যাকে চাই, আমি বেছে নিই। বাগাভী নাযিলের এ উপলক্ষ বলেন সরাসরি, কোনো সংশয়সূচক শব্দ ছাড়া।"
          },
          {
            "en": "Al-Qurtubi also reports it with qila, and he alone names the speaker: al-Walid ibn al-Mughira said it, and the verse came down. He draws the same conclusion as al-Baghawi, that the choosing belongs to Allah. The objection's wording appears in the Qur'an itself, at 38:8: \"Has the message been revealed to him out of [all of] us?\" None of the commentaries fetched for this verse attaches a hadith to it or gives a chain for the occasion.",
            "bn": "কুরতুবীও কথাটি আনেন কীলা দিয়ে, আর বক্তার নাম বলেন কেবল তিনিই: ওয়ালীদ ইবনুল মুগীরা এ কথা বলেছিল, তখন আয়াত নাযিল হয়। তাঁর সিদ্ধান্তও বাগাভীর মতো: বাছাইয়ের অধিকার আল্লাহর। আপত্তির শব্দগুলো কুরআনেই আছে, ৩৮:৮ আয়াতে: \"আমাদের মধ্যে তার কাছেই কি বাণী পাঠানো হয়েছে?\" এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, উপলক্ষের কোনো সনদও দেয়নি।"
          },
          {
            "en": "One thing should be said plainly. The verse describes the objection of idolaters who opposed the Prophet ﷺ in his own time, and the answer Allah gave them. It licenses nothing against any living person or community, and it gives no one the right to cast a present-day opponent as the man the verse had in view. The objection is recorded so that the reader can recognise its shape, first of all in his own heart.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে নবী ﷺ-এর সমকালীন সেই মুশরিকদের আপত্তি, যারা তাঁর বিরোধিতা করেছিল, আর আল্লাহ তাদের যে জবাব দিয়েছেন তা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো প্রতিপক্ষকে আয়াতের সেই লোক বানিয়ে দেওয়ার অধিকারও কাউকে দেয় না। আপত্তিটা লিখে রাখা হয়েছে যাতে পাঠক তার চেহারা চিনতে পারেন, সবার আগে নিজের অন্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Heard What They Said",
          "bn": "তাদের কথা তিনি শুনেছেন"
        },
        "p": [
          {
            "en": "The verse ends inna llaha sami'un basir, and the commentators give each name its own object. At-Tabari: Allah hears what the idolaters say about Muhammad ﷺ and about what he brought from his Lord, and He sees whom He chooses for His message from His creation. Al-Qurtubi: He hears the words of His servants and sees whom He chooses. Al-Baghawi is the shortest: He hears their saying, and sees whom He chooses for His message. In all three, the hearing answers the objection and the seeing answers the choice.",
            "bn": "আয়াত শেষ হয় ইন্নাল্লাহা সামীউম বাসীর দিয়ে, আর মুফাসসিররা দুটি নামের প্রত্যেকটিকে আলাদা বিষয়ের সঙ্গে যুক্ত করেন। তাবারী বলেন, মুহাম্মাদ ﷺ সম্পর্কে আর তিনি রবের কাছ থেকে যা এনেছেন সে সম্পর্কে মুশরিকরা যা বলে, আল্লাহ তা শোনেন। আর নিজের সৃষ্টির মধ্যে যাকে তিনি রিসালাতের জন্য বাছেন, তাকে দেখেন। কুরতুবী বলেন, তিনি বান্দাদের কথা শোনেন, আর যাকে বাছেন তাকে দেখেন। বাগাভী সবচেয়ে সংক্ষেপে: তিনি তাদের কথা শোনেন, আর রিসালাতের জন্য যাকে বাছেন তাকে দেখেন। তিনজনের ব্যাখ্যাতেই শোনা হলো আপত্তির জবাব, আর দেখা হলো বাছাইয়ের জবাব।"
          },
          {
            "en": "Ibn Kathir adds a third element to the pair. Allah hears what His servants say, sees them, and knows who among them deserves the message. He cites 6:124: \"Allah is most knowing of where He places His message.\" The Muyassar widens basir to cover everything: He sees all things, and among them whom He chooses for the message. Each reading ties the two names to the matter of the verse.",
            "bn": "ইবন কাসীর এ জোড়ার সঙ্গে তৃতীয় একটি বিষয় যোগ করেন। আল্লাহ বান্দাদের কথা শোনেন, তাদের দেখেন, আর জানেন তাদের মধ্যে কে রিসালাতের যোগ্য। তিনি ৬:১২৪ আয়াত উদ্ধৃত করেন: \"আল্লাহ খুব ভালভাবেই জানেন তাঁর রিসালাতের দায়িত্ব কোথায় দিতে হবে।\" মুয়াসসার বাসীর শব্দটিকে সবকিছুর উপর ছড়িয়ে দেয়: তিনি সবকিছু দেখেন, আর সেসবের মধ্যে দেখেন রিসালাতের জন্য যাকে বাছেন তাকেও। প্রতিটি ব্যাখ্যা দুটি নামকে আয়াতের মূল বিষয়ের সঙ্গে বেঁধে রাখে।"
          },
          {
            "en": "The same pair of names closes 22:61 in this surah. Here they arrive at a point of dispute. The objectors spoke, and their speech was heard in full; the one they objected to was seen, and seen more completely than they could ever see him. The two names settle the argument without answering it word for word.",
            "bn": "এ সূরার ২২:৬১ আয়াতও শেষ হয়েছে এই একই জোড়া নাম দিয়ে। এখানে নাম দুটি আসে বিতর্কের এক জায়গায়। আপত্তিকারীরা কথা বলেছিল, আর তাদের কথা পুরোটাই শোনা হয়েছে। যাঁর বিরুদ্ধে আপত্তি, তাঁকে দেখা হয়েছে, আর তারা তাঁকে যতটা দেখতে পেত, তার চেয়ে অনেক বেশি পূর্ণভাবে। দুটি নাম যুক্তির প্রতিটি শব্দের জবাব না দিয়েও বিতর্কের মীমাংসা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Choice Made in Full Knowledge",
          "bn": "পূর্ণ জ্ঞানে করা বাছাই"
        },
        "p": [
          {
            "en": "As-Sa'di turns the closing names into an argument. The One who chose and selected the messengers is not ignorant of the realities of things, and does not know one thing while missing another. He is the Hearing, the Seeing, whose knowledge, hearing and sight encompass all things. So His choice of them comes from knowledge on His part that they are fit for it, and that revelation is rightly placed in them, as He says: \"Allah is most knowing of where He places His message.\"",
            "bn": "সা'দী আয়াতের শেষের নাম দুটিকে একটি যুক্তিতে পরিণত করেন। যিনি রাসূলদের বাছাই করেছেন ও বেছে নিয়েছেন, তিনি বস্তুর প্রকৃত অবস্থা সম্পর্কে অজ্ঞ নন। এমনও নন যে এক জিনিস জানেন আর আরেক জিনিস জানেন না। তিনি সামী, বাসীর। তাঁর জ্ঞান, শোনা ও দেখা সবকিছুকে ঘিরে রেখেছে। কাজেই রাসূলদের তিনি বাছেন এই জ্ঞান থেকে যে, তাঁরা এর উপযুক্ত, আর ওহী তাঁদের মধ্যেই ঠিকঠাক স্থান পায়। যেমন তিনি বলেছেন: \"আল্লাহ খুব ভালভাবেই জানেন তাঁর রিসালাতের দায়িত্ব কোথায় দিতে হবে।\""
          },
          {
            "en": "The shape of that argument is worth noticing. A human choice can fail in two ways: the chooser may not know the candidate well enough, or may know part of him and miss the rest. As-Sa'di's wording closes both doors. The Chooser here lacks no knowledge, and His knowledge is not partial, so the choice is never a gamble and never a favour handed to someone unfit to carry it.",
            "bn": "যুক্তিটার গড়ন লক্ষ করার মতো। মানুষের বাছাই দুইভাবে ভুল হতে পারে। যে বাছে, সে হয়তো প্রার্থীকে যথেষ্ট চেনে না। অথবা তার কিছুটা চেনে, বাকিটা তার চোখ এড়িয়ে যায়। সা'দীর কথায় দুটি পথই বন্ধ। এখানে যিনি বাছেন, তাঁর জ্ঞানে কোনো ঘাটতি নেই, আর তাঁর জ্ঞান আংশিকও নয়। তাই এ বাছাই কখনো ঝুঁকির খেলা নয়, আবার অযোগ্য কারও হাতে তুলে দেওয়া অনুগ্রহও নয়।"
          },
          {
            "en": "The next verse follows straight on: \"He knows what is [presently] before them and what will be after them. And to Allah will be returned [all] matters\" (22:76). It has its own place, and it is quoted here only because as-Sa'di reads the two verses as one passage. The present verse is complete without it.",
            "bn": "পরের আয়াত ঠিক এর পরেই আসে: \"তিনি জানেন তাদের সামনে যা আছে আর তাদের পেছনে যা আছে, আর সমস্ত ব্যাপার (চূড়ান্ত ফয়সালার জন্য) আল্লাহর কাছে ফিরে যায়\" (২২:৭৬)। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে তা উদ্ধৃত হলো শুধু এ কারণে যে, সা'দী দুটি আয়াতকে একটি অংশ হিসেবে পড়েন। বর্তমান আয়াত তাকে ছাড়াই পূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking the Chooser at His Word",
          "bn": "যিনি বাছেন, তাঁর উপর আস্থা"
        },
        "p": [
          {
            "en": "The objection recorded in 38:8 was not a request for evidence. It was a complaint about rank: why him, from among us? At-Tabari's paraphrase answers it at that level. It says whose decision this is, that is Mine and in My hand, and the verse closes on His hearing and His sight. A choice made by Allah does not wait on the approval of those who were passed over.",
            "bn": "৩৮:৮ আয়াতে যে আপত্তির কথা আছে, তা প্রমাণ চাওয়া ছিল না। ছিল মর্যাদা নিয়ে নালিশ: আমাদের মধ্যে সে কেন? তাবারীর ভাষ্য জবাব দেয় ঠিক সেই স্তরে। বলে দেয়, সিদ্ধান্তটা কার: সেটা আমার এখতিয়ার, আমার হাতে। আর আয়াত শেষ হয় তাঁর শোনা ও দেখার কথা দিয়ে। আল্লাহর বাছাই তাদের সম্মতির অপেক্ষায় থাকে না, যাদের বাছাই করা হয়নি।"
          },
          {
            "en": "The verse concerns messengers alone, but the reflex it exposes is wider. Few now complain that revelation came to the wrong man, yet the same question wakes when a gift, a role or a trust goes to someone else: why them, and not me? Human choosers can be ignorant or partial. Of Allah's own choosing, the verse says plainly that it is made by the One who hears and sees.",
            "bn": "আয়াতের বিষয় কেবল রাসূলগণ। কিন্তু যে মনোভাব এতে ধরা পড়ে, তার পরিসর আরও বড়। ওহী ভুল মানুষের কাছে গেছে, এমন অভিযোগ আজ কম লোকেই তোলে। অথচ কোনো নিয়ামত, দায়িত্ব বা আমানত অন্য কারও হাতে গেলে সেই একই প্রশ্ন জেগে ওঠে: ও কেন, আমি কেন নই? মানুষ যখন বাছে, সে অজ্ঞ হতে পারে, পক্ষপাতদুষ্টও হতে পারে। কিন্তু আল্লাহর নিজের বাছাই সম্পর্কে আয়াত স্পষ্ট জানিয়ে দেয়: তা করেন তিনি, যিনি শোনেন ও দেখেন।"
          },
          {
            "en": "For a believer the practical consequence is simple. If Allah chose Muhammad ﷺ in full knowledge, then following him is not deference to a man who happened to rise, but acceptance of a choice made by the Hearing, the Seeing. And if the messengers are, in as-Sa'di's phrase, the choicest of creation, then the fitting response to them is not rivalry or suspicion but learning: reading what they brought, and letting it shape what one does.",
            "bn": "একজন মু'মিনের জন্য এর বাস্তব ফল সহজ। আল্লাহ যদি পূর্ণ জ্ঞানে মুহাম্মাদ ﷺ-কে বেছে থাকেন, তবে তাঁকে অনুসরণ করা কোনো সফল মানুষের প্রতি শ্রদ্ধা জানানো নয়। তা হলো সামী, বাসীর আল্লাহর করা বাছাইকে মেনে নেওয়া। আর সা'দীর ভাষায় রাসূলগণ যদি সৃষ্টির বাছাই করা সেরা অংশ হন, তবে তাঁদের প্রতি সঠিক সাড়া প্রতিদ্বন্দ্বিতা বা সন্দেহ নয়, শেখা। তাঁরা যা নিয়ে এসেছেন তা পড়া, আর সে শিক্ষাকে নিজের আমলের গড়ন ঠিক করতে দেওয়া।"
          }
        ]
      }
    ]
  },
  "22:78": {
    "sections": [
      {
        "h": {
          "en": "Where al-Hajj Comes to Rest",
          "bn": "সূরা হজ্জ যেখানে থামে"
        },
        "p": [
          {
            "en": "This is the last verse of Surat al-Hajj, forty-four words in the Arabic. The verse before it turns to the believers directly: O you who have believed, bow, prostrate, worship your Lord and do good, that you may succeed. This verse carries that address to its end. It opens with a command to strive, gives three reasons in the middle, and closes with prayer, zakah, holding fast to Allah, and a double praise of Him as Protector and Helper.",
            "bn": "এটি সূরা হজ্জের শেষ আয়াত, আরবিতে ৪৪টি শব্দ। আগের আয়াত সরাসরি মুমিনদের ডেকে বলে: হে ঈমানদারগণ, রুকু করো, সিজদা করো, তোমাদের রবের ইবাদত করো আর ভালো কাজ করো, যাতে সফল হতে পারো। এ আয়াত সেই সম্বোধনকেই শেষ পর্যন্ত নিয়ে যায়। শুরুতে জিহাদের আদেশ, মাঝখানে তিনটি কারণ, আর শেষে নামায, যাকাত, আল্লাহকে আঁকড়ে ধরা। সবশেষে দুবার প্রশংসা: তিনি কত উত্তম অভিভাবক, কত উত্তম সাহায্যকারী।"
          },
          {
            "en": "The prostration mark sits on 22:77, not on this verse, but the abridged Ibn Kathir, which takes the two verses together, opens with a report from 'Uqbah ibn 'Amir. At-Tirmidhi (578) has it: \"I said: 'O Messenger of Allah! Surah Al-Hajj has been esteemed by two prostrations?' He said: 'Yes, and whoever does not prostrate for them, he should not recite them.'\" At-Tirmidhi says its chain is not that strong, and records a difference: 'Umar, Ibn 'Umar, Ibn al-Mubarak, ash-Shafi'i, Ahmad and Ishaq held two; Sufyan ath-Thawri, Malik and the people of Kufa held one.",
            "bn": "সিজদার চিহ্ন আছে ২২:৭৭ আয়াতে, এ আয়াতে নয়। তবু ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই দুই আয়াত একসঙ্গে ধরে ব্যাখ্যা শুরু করে উকবা ইবন আমির (রাঃ)-এর একটি বর্ণনা দিয়ে। তিরমিযীতে (৫৭৮) তা এভাবে আছে: \"আমি বললাম, হে আল্লাহর রাসূল! সূরা হজ্জকে কি দুটি সিজদা দিয়ে মর্যাদা দেওয়া হয়েছে? তিনি বললেন, হ্যাঁ। আর যে এ দুটিতে সিজদা করবে না, সে যেন এগুলো তিলাওয়াত না করে।\" তিরমিযী নিজেই বলেন, এর সনদ তেমন শক্তিশালী নয়। তিনি মতভেদটাও লিখে রাখেন। উমর (রাঃ), ইবন উমর (রাঃ), ইবনুল মুবারক, শাফেয়ী, আহমদ ও ইসহাক দুটি সিজদার কথা বলেছেন। সুফিয়ান সাওরী, মালিক ও কুফার আলেমরা বলেছেন একটির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Striving That Is His Due",
          "bn": "যে জিহাদ তাঁর প্রাপ্য"
        },
        "p": [
          {
            "en": "Wa-jahidu fi-llahi haqqa jihadih: and strive for Allah with the striving due to Him. At-Tabari records a difference. Some read it as striving against the idolaters in the way of Allah. From Ibn 'Abbas he brings two sayings: strive as you strove the first time, and, through Ibn Jurayj, do not fear the blame of any blamer for Allah's sake, which, they said, is the true right of jihad. A third view, act on the truth as it is due, he reports from ad-Dahhak through a chain he questions.",
            "bn": "ওয়া জাহিদূ ফিল্লাহি হাক্কা জিহাদিহ: আর আল্লাহর জন্য জিহাদ করো, যেমন জিহাদ তাঁর প্রাপ্য। তাবারী এখানে মতভেদের কথা জানান। কেউ বলেছেন, এর মানে আল্লাহর পথে মুশরিকদের বিরুদ্ধে জিহাদ। ইবন আব্বাস (রাঃ) থেকে তিনি দুটি কথা আনেন। একটি: প্রথমবার যেভাবে জিহাদ করেছিলে, সেভাবে করো। অন্যটি, ইবন জুরাইজের সূত্রে: আল্লাহর ব্যাপারে কোনো নিন্দুকের নিন্দাকে ভয় কোরো না, আর তাঁদের মতে এটাই জিহাদের আসল হক। তৃতীয় মত, সত্যের উপর আমল করো যেমন আমল তার প্রাপ্য, তিনি দাহহাক থেকে এমন সূত্রে আনেন যাকে তিনি নিজেই প্রশ্নবিদ্ধ বলেন।"
          },
          {
            "en": "His own choice is clear. The correct view, he says, is that jihad in the way of Allah is meant, because that is the known sense of the word, and the usual sense of saying jahadtu fi-llah, I strove for Allah. Then he defines the second half briefly: haqq al-jihad is istifragh at-taqa, emptying out the whole of your capacity in it. Al-Baghawi also has this from Ibn 'Abbas: striving in Allah's way against the enemies of Allah, with the whole of your strength.",
            "bn": "তাবারীর নিজের পছন্দ স্পষ্ট। তাঁর মতে সঠিক কথা হলো, এখানে আল্লাহর পথে জিহাদই উদ্দেশ্য। কারণ শব্দটির পরিচিত অর্থ সেটাই, আর কেউ যখন বলে জাহাদতু ফিল্লাহ, আমি আল্লাহর জন্য জিহাদ করেছি, তখন সাধারণত সেটাই বোঝায়। তারপর আয়াতের দ্বিতীয় অংশের সংজ্ঞা তিনি দেন অল্প কথায়: জিহাদের হক মানে ইসতিফরাগুত তাকা, নিজের সব সামর্থ্য তাতে ঢেলে দেওয়া। বাগাভীও ইবন আব্বাস (রাঃ) থেকে এ কথা আনেন: আল্লাহর পথে আল্লাহর শত্রুদের বিরুদ্ধে জিহাদ, নিজের পুরো শক্তি দিয়ে।"
          },
          {
            "en": "Ibn Kathir reads the same phrase through the means used: with your wealth, your tongues and your selves. He sets it beside 3:102, fear Allah as He should be feared. Ma'arif al-Qur'an adds what makes a striving \"due to Him\": that every effort and sacrifice aims only at Allah's pleasure, free of any worldly return such as fame or the spoils of war. The measure, on every reading, is not only how much is given but for whom.",
            "bn": "ইবন কাসীর একই কথা পড়েন উপায়ের দিক থেকে: তোমাদের সম্পদ দিয়ে, জিহ্বা দিয়ে আর নিজেদের জান দিয়ে। পাশে রাখেন ৩:১০২ আয়াত, আল্লাহকে ভয় করো যেমন ভয় করা তাঁর হক। মাআরিফুল কুরআন যোগ করে, কোন জিনিস জিহাদকে তাঁর প্রাপ্য করে তোলে: সব চেষ্টা আর ত্যাগের লক্ষ্য হবে শুধু আল্লাহর সন্তুষ্টি, খ্যাতি বা গনিমতের মতো দুনিয়ার কোনো লাভ নয়। তাই প্রতিটি ব্যাখ্যায় মাপকাঠি শুধু কতটা দেওয়া হলো তা নয়, কার জন্য দেওয়া হলো তা-ও।"
          }
        ]
      },
      {
        "h": {
          "en": "Against the Self and the Whisperer",
          "bn": "নফস আর ওয়াসওয়াসার বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives both readings in two short lines. It is said the verse means jihad against the disbelievers. It is also said it points to obeying all that Allah commanded and refraining from all He forbade: strive against your own selves in obeying Allah and turn them back from desire; strive against Satan in repelling his whispering, against the oppressors in repelling their oppression, and against the disbelievers in repelling their disbelief. The fighting is kept, and placed inside a larger obedience.",
            "bn": "কুরতুবী দুটো ব্যাখ্যাই আনেন দুই ছোট বাক্যে। বলা হয়, এর মানে কাফিরদের বিরুদ্ধে জিহাদ। আবার বলা হয়, এর ইশারা আল্লাহর সব আদেশ মানা আর তাঁর সব নিষেধ থেকে বিরত থাকার দিকে। অর্থাৎ আল্লাহর আনুগত্যে নিজের নফসের বিরুদ্ধে লড়ো, তাকে প্রবৃত্তি থেকে ফিরিয়ে আনো। শয়তানের বিরুদ্ধে লড়ো তার ওয়াসওয়াসা ঠেকাতে, জালিমদের বিরুদ্ধে তাদের জুলুম ঠেকাতে, আর কাফিরদের বিরুদ্ধে তাদের কুফর ঠেকাতে। লড়াই এখানে বাদ পড়েনি, তাকে রাখা হয়েছে আরও বড় এক আনুগত্যের ভেতরে।"
          },
          {
            "en": "Al-Baghawi lists more voices. Ad-Dahhak and Muqatil: work for Allah as His work deserves and worship Him as His worship deserves. Most of the commentators, he says, take the right of jihad to be an intention sincere and true for Allah. As-Suddi: that He is obeyed and not disobeyed. Ibn al-Mubarak: it is striving against the self and its desire, which he calls the greater jihad and the true right of jihad. The Muyassar holds the two together: strive against yourselves, and strive with your wealth, your tongues and your lives.",
            "bn": "বাগাভী আরও কয়েকজনের কথা আনেন। দাহহাক ও মুকাতিল বলেন: আল্লাহর জন্য আমল করো যেমন আমল তাঁর প্রাপ্য, আর তাঁর ইবাদত করো যেমন ইবাদত তাঁর প্রাপ্য। তাঁর ভাষায় অধিকাংশ মুফাসসিরের মতে জিহাদের হক হলো আল্লাহর জন্য খাঁটি ও সত্যিকারের নিয়ত। সুদ্দী বলেন: তাঁর আনুগত্য করা হবে, নাফরমানি নয়। আবদুল্লাহ ইবনুল মুবারক বলেন: এ হলো নফস ও প্রবৃত্তির বিরুদ্ধে সংগ্রাম, একেই তিনি বলেন বড় জিহাদ, আর এটাই জিহাদের হক। মুয়াসসার দুটি দিককে একসঙ্গে রাখে: নিজের নফসের বিরুদ্ধে জিহাদ করো, আর সম্পদ, জিহ্বা ও জান দিয়ে জিহাদ করো।"
          },
          {
            "en": "As-Sa'di starts from the word itself: jihad is spending all one's capacity to reach the goal sought. Striving for Allah as is His due, then, is carrying out Allah's command in full and calling people to His path by every route that leads there, which he lists: sincere counsel, teaching, fighting, discipline, restraint and admonition. None of these commentators drops the battlefield, and none of them stops there. The verse is read as a whole life given over, of which armed struggle is one part.",
            "bn": "সা’দী শুরু করেন শব্দটি থেকেই: কাঙ্ক্ষিত লক্ষ্যে পৌঁছাতে নিজের সব সামর্থ্য ব্যয় করার নাম জিহাদ। তাহলে আল্লাহর জন্য তাঁর প্রাপ্য জিহাদ মানে আল্লাহর আদেশ পুরোপুরি পালন করা, আর যে পথে মানুষকে তাঁর দিকে ডাকা যায় সব পথে ডাকা। তিনি পথগুলোর নামও বলেন: নসিহত, শিক্ষা, লড়াই, আদব শেখানো, বাধা দেওয়া আর ওয়াজ। এই মুফাসসিরদের কেউ যুদ্ধক্ষেত্রকে বাদ দেননি, আবার কেউ সেখানেই থেমেও যাননি। আয়াতটিকে তাঁরা পড়েন গোটা জীবন সঁপে দেওয়ার ডাক হিসেবে, সশস্ত্র লড়াই যার একটি অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Meant From the Start",
          "bn": "রহিত, নাকি শুরু থেকেই এই অর্থ"
        },
        "p": [
          {
            "en": "Was the command later lightened? Al-Baghawi reports that Muqatil ibn Sulayman said it was abrogated by 64:16, fear Allah as much as you are able. Al-Qurtubi relays the same from Muqatil through Ibn 'Atiyya, and adds Hibat Allah, who held that haqqa jihadih here and haqqa tuqatih in 3:102 were both abrogated by the easing of these commands down to what a person is able to do.",
            "bn": "পরে কি আদেশটা হালকা করা হয়েছিল? বাগাভী জানান, মুকাতিল ইবন সুলায়মান বলেছেন, এটি ৬৪:১৬ আয়াত দিয়ে রহিত হয়ে গেছে: তোমরা যথাসাধ্য আল্লাহকে ভয় করো। কুরতুবীও ইবন আতিয়্যার সূত্রে মুকাতিলের একই কথা আনেন। সঙ্গে আনেন হিবাতুল্লাহর মত। তাঁর মতে এখানকার হাক্কা জিহাদিহ আর ৩:১০২ আয়াতের হাক্কা তুকাতিহ, দুটোই রহিত হয়েছে, কারণ এসব আদেশ পরে সামর্থ্যের সীমায় নামিয়ে আনা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi does not accept it. There is no need, he says, to suppose abrogation, because this was what was meant from the first: the striving due to Him is the striving from which hardship has been lifted. He adds an-Nahhas, who said this is a duty on every person and cannot be abrogated. As-Sa'di reaches the same point from the verse's own order. Someone might imagine, he says, that the command asks for what cannot be borne, so the next words guard against it: He has not placed on you any difficulty.",
            "bn": "কুরতুবী এ মত মানেন না। তাঁর কথা, রহিত হওয়ার কথা ধরে নেওয়ার কোনো দরকার নেই। শুরু থেকেই এটাই উদ্দেশ্য ছিল, কারণ তাঁর প্রাপ্য জিহাদ মানেই সেই জিহাদ, যার উপর থেকে কষ্ট তুলে নেওয়া হয়েছে। তিনি নাহহাসের কথাও আনেন: এটি প্রত্যেক মানুষের উপর ফরজ, তাই রহিত হতে পারে না। সা’দী একই জায়গায় পৌঁছান আয়াতের নিজের বিন্যাস থেকে। তিনি বলেন, কেউ ভাবতে পারত আদেশটা সাধ্যের বাইরের কিছু চাইছে। তাই পরের কথাগুলোই সে ভুল আগে থেকে ঠেকিয়ে দেয়: তিনি তোমাদের উপর কোনো সংকীর্ণতা রাখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen, and Never Cornered",
          "bn": "বাছাই করা, কোণঠাসা নয়"
        },
        "p": [
          {
            "en": "Huwa-jtabakum: He has chosen you. At-Tabari: He chose you for His religion, and selected you to fight His enemies and strive in His way; Ibn Zayd said simply, He guided you. Al-Qurtubi reads it as a reason attached to the command: He chose you to defend His religion and keep to His command, so the striving is owed because the choosing came first.",
            "bn": "হুওয়াজতাবাকুম: তিনি তোমাদের বেছে নিয়েছেন। তাবারী বলেন, তিনি তোমাদের বেছে নিয়েছেন তাঁর দ্বীনের জন্য, আর মনোনীত করেছেন তাঁর শত্রুদের বিরুদ্ধে লড়তে ও তাঁর পথে জিহাদ করতে। ইবন যায়দ সংক্ষেপে বলেন, তিনি তোমাদের হিদায়াত দিয়েছেন। কুরতুবী একে দেখেন আদেশের সঙ্গে জোড়া কারণ হিসেবে। তিনি তোমাদের বেছেছেন তাঁর দ্বীন রক্ষা আর তাঁর আদেশ আঁকড়ে থাকার জন্য, তাই বাছাই আগে এসেছে বলেই জিহাদ পাওনা হয়েছে।"
          },
          {
            "en": "Then the word haraj. At-Tabari records that Ibn 'Abbas, asked about it, asked whether anyone from Hudhayl was present. A man said yes. \"What do you count as haraja among you?\" \"Something narrow.\" \"So it is.\" In another report he first said that when a word of the Qur'an is unclear you should look to poetry, for poetry is Arabic; then he called a Bedouin, asked the same question, got the same answer, and told him he was right. Al-Hasan, Qatada and Abu l-'Aliya all gave narrowness.",
            "bn": "এরপর হারাজ শব্দটি। তাবারী বর্ণনা করেন, ইবন আব্বাস (রাঃ)-কে এ নিয়ে জিজ্ঞেস করা হলে তিনি জানতে চাইলেন, এখানে হুযাইল গোত্রের কেউ আছে কি না। একজন বলল, আছি। তিনি বললেন, তোমরা হারাজা বলতে কী বোঝো? সে বলল, সংকীর্ণ জিনিস। তিনি বললেন, এটাও তাই। আরেক বর্ণনায় তিনি আগে বলেন, কুরআনের কোনো শব্দ অস্পষ্ট লাগলে কবিতায় খোঁজো, কারণ কবিতা আরবি। তারপর এক বেদুইনকে ডেকে একই প্রশ্ন করেন, একই উত্তর পান, আর বলেন, তুমি ঠিক বলেছ। হাসান, কাতাদা ও আবুল আলিয়াও অর্থ করেছেন সংকীর্ণতা।"
          },
          {
            "en": "Narrow how? At-Tabari answers: no narrowness with no way out. He made repentance an exit from some sins, expiation from others and retaliation from others, so there is no sin a believer commits without an exit from it in Islam. Al-Baghawi says the same and adds the return of what was wrongly taken. Other readings sit beside it: at-Tabari has Ibn 'Abbas apply it to doubt over the new moon of Ramadan and of the Hajj, and al-Baghawi has him apply it to the burdens laid on the Children of Israel.",
            "bn": "কেমন সংকীর্ণতা? তাবারীর উত্তর: এমন সংকীর্ণতা, যার থেকে বেরোনোর পথ নেই, দ্বীনে তা রাখা হয়নি। কিছু গুনাহ থেকে বেরোনোর পথ তিনি করেছেন তওবা, কিছুর কাফফারা, কিছুর কিসাস। তাই মুমিন এমন কোনো গুনাহ করে না, যার থেকে ইসলামে বেরোনোর পথ নেই। বাগাভীও একই কথা বলেন, সঙ্গে যোগ করেন অন্যায়ভাবে নেওয়া হক ফিরিয়ে দেওয়ার কথা। পাশে আরও ব্যাখ্যা আছে। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন, এটা রমজান ও হজ্জের নতুন চাঁদ নিয়ে সন্দেহের ক্ষেত্রে। আর বাগাভী তাঁর থেকে আনেন, এটা বনী ইসরাঈলের উপর চাপানো বোঝার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Out Built In",
          "bn": "শরিয়তের ভেতরেই সহজতা"
        },
        "p": [
          {
            "en": "Ibn Kathir makes the clause concrete. Allah did not charge you with what you cannot bear, and whatever weighs on you He gave a relief and a way out. Prayer is 4 units at home and 2 on a journey; in fear, some imams pray a single unit; it may be prayed walking or riding, facing the qiblah or not; the sick pray sitting, or lying on their side. As-Sa'di draws two legal maxims from the verse: hardship brings ease, and necessity makes the forbidden permissible.",
            "bn": "ইবন কাসীর কথাটিকে হাতে-কলমে দেখান। আল্লাহ তোমাদের উপর সাধ্যের বাইরের কিছু চাপাননি। যা কিছু ভারী লাগে, তার জন্য তিনি রেখেছেন স্বস্তি আর বেরোনোর পথ। নামায বাড়িতে ৪ রাকাত, সফরে ২ রাকাত। ভয়ের অবস্থায় কোনো কোনো ইমাম এক রাকাত পড়েন। হেঁটে বা বাহনে চড়ে পড়া যায়, কিবলামুখী হয়ে বা না হয়ে। অসুস্থ মানুষ বসে পড়ে, না পারলে কাত হয়ে শুয়ে। সা’দী আয়াত থেকে দুটি ফিকহি মূলনীতি বের করেন: কষ্ট সহজতা টেনে আনে, আর জরুরত নিষিদ্ধকে বৈধ করে দেয়।"
          },
          {
            "en": "Ibn Kathir cites this charge here. Al-Bukhari (3038) has it from Abu Burda's father: \"The Prophet (ﷺ) sent Mu'adh and Abu Musa to Yemen telling them, 'Treat the people with ease and don't be hard on them; give them glad tidings and don't fill them with aversion; and love each other, and don't differ.'\" Al-Qurtubi adds a limit: the lifting of hardship is for whoever keeps to the law's path. Robbers, thieves and those liable to its penalties bring the hardship on themselves by leaving it.",
            "bn": "ইবন কাসীর এখানে এই নির্দেশটি আনেন। বুখারী (৩০৩৮) তা এনেছেন আবু বুরদার পিতার সূত্রে: \"নবী ﷺ মুআয ও আবু মূসাকে ইয়েমেনে পাঠালেন, আর বললেন: তোমরা সহজ করো, কঠিন কোরো না। সুসংবাদ দাও, বিতৃষ্ণ কোরো না। একে অপরের কথা মেনে চলো, মতবিরোধ কোরো না।\" কুরতুবী একটা সীমাও টেনে দেন। কষ্ট তুলে নেওয়া তাদের জন্য, যারা শরিয়তের পথে অবিচল থাকে। ডাকাত, চোর আর যাদের উপর হদ্দের শাস্তি প্রযোজ্য, তারা সে পথ ছেড়ে নিজেরাই নিজেদের উপর কষ্ট ডেকে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Gave the Name",
          "bn": "নামটি দিয়েছেন কে"
        },
        "p": [
          {
            "en": "Millata abikum Ibrahim: the religion of your father Ibrahim. At-Tabari reads the grammar two ways: He made the religion wide for you, like the religion of your father, or, keep to the religion of your father. Ibn Kathir sets it beside 6:161. Why father? Al-Baghawi gives two answers: the Arabs are addressed, as his descendants, or all Muslims, owing Ibrahim (AS) a father's respect, as 33:6 calls the Prophet's wives the believers' mothers.",
            "bn": "মিল্লাতা আবীকুম ইবরাহীম: তোমাদের পিতা ইবরাহীমের দ্বীন। তাবারী বাক্যের গঠন পড়েন দুইভাবে। এক, তিনি দ্বীনকে তোমাদের জন্য প্রশস্ত করেছেন, তোমাদের পিতার দ্বীনের মতো। দুই, তোমাদের পিতার দ্বীন আঁকড়ে থাকো। ইবন কাসীর এর পাশে রাখেন ৬:১৬১ আয়াত। পিতা কেন? বাগাভী দুটি উত্তর দেন। হয় সম্বোধন আরবদের প্রতি, যারা তাঁর বংশধর। নয়তো সব মুসলিমের প্রতি, কারণ ইবরাহীম (আঃ)-এর প্রাপ্য পিতার মতো সম্মান, যেমন ৩৩:৬ আয়াত নবীর স্ত্রীদের বলেছে মুমিনদের মা।"
          },
          {
            "en": "Then huwa sammakumu l-muslimin: He named you Muslims. Most say Allah: at-Tabari has it from Ibn 'Abbas, Mujahid, Qatada and ad-Dahhak, and Ibn Kathir adds as-Suddi and Muqatil ibn Hayyan. Ibn Zayd said Ibrahim, pointing to his prayer in 2:128, make us Muslims to You and of our descendants a Muslim community; al-Qurtubi puts al-Hasan beside him. Ma'arif al-Qur'an explains the phrase by that prayer: Ibrahim (AS) proposed the name, and the Qur'an took it up.",
            "bn": "তারপর হুওয়া সাম্মাকুমুল মুসলিমীন: তিনি তোমাদের নাম রেখেছেন মুসলিম। অধিকাংশের মতে আল্লাহ। তাবারী এ কথা আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও দাহহাক থেকে, আর ইবন কাসীর যোগ করেন সুদ্দী ও মুকাতিল ইবন হাইয়ানকে। ইবন যায়দ বলেন, তিনি ইবরাহীম। প্রমাণ হিসেবে দেখান ২:১২৮ আয়াতে তাঁর দোয়া: আমাদের তোমার অনুগত মুসলিম বানাও, আর আমাদের বংশ থেকেও তোমার অনুগত এক উম্মাহ বানাও। কুরতুবী তাঁর পাশে রাখেন হাসানকে। মাআরিফুল কুরআন কথাটির ব্যাখ্যা করে ওই দোয়া দিয়েই: ইবরাহীম (আঃ) নামটি প্রস্তাব করেছিলেন, কুরআন তা গ্রহণ করেছে।"
          },
          {
            "en": "At-Tabari states his preference sharply: there is no basis for what Ibn Zayd said, since Ibrahim did not name this community Muslims in the Qur'an, which came down a long age after him; He who named us before the Qur'an and in it is Allah. Ibn Kathir calls the same view correct, and al-Qurtubi relays an-Nahhas calling Ibn Zayd's view contrary to the great scholars of the community. Mujahid explains the two times: before, in all the earlier books; in this, the Qur'an.",
            "bn": "তাবারী নিজের পছন্দ বলেন জোর দিয়ে: ইবন যায়দের কথার কোনো ভিত্তি নেই। কারণ ইবরাহীম কুরআনে এই উম্মাহর নাম মুসলিম রাখেননি, কুরআন তো নাযিল হয়েছে তাঁর বহুকাল পরে। কুরআনের আগে আর কুরআনে যিনি আমাদের নাম মুসলিম রেখেছেন, তিনি আল্লাহ। ইবন কাসীর এই মতকেই সঠিক বলেন। আর কুরতুবী নাহহাসের কথা আনেন, যিনি ইবন যায়দের মতকে উম্মাহর বড় আলেমদের মতের বিপরীত বলেছেন। দুই সময়ের ব্যাখ্যা দেন মুজাহিদ: আগে মানে আগের সব কিতাবে, আর এতে মানে কুরআনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses Who Must Still Pray",
          "bn": "সাক্ষী, তবু নামাযে দাঁড়াতে হয়"
        },
        "p": [
          {
            "en": "The naming has a purpose: that the Messenger may be a witness over you, and you witnesses over the people. At-Tabari explains it of the Day of Resurrection: Muhammad ﷺ bears witness that he conveyed to you what he was sent with, and you bear witness over all the messengers that they conveyed it to their nations. Ibn Kathir links it to 2:143, thus We have made you a middle community, and refers back to the hadith of Nuh (AS) he gave there.",
            "bn": "নামকরণের একটা উদ্দেশ্য আছে: যাতে রাসূল তোমাদের উপর সাক্ষী হন, আর তোমরা সাক্ষী হও মানুষের উপর। তাবারী এর ব্যাখ্যা দেন কিয়ামতের দিন দিয়ে। মুহাম্মাদ ﷺ সাক্ষ্য দেবেন, তাঁকে যা দিয়ে পাঠানো হয়েছিল তা তিনি তোমাদের কাছে পৌঁছে দিয়েছেন। আর তোমরা সব রাসূল সম্পর্কে সাক্ষ্য দেবে যে তাঁরা নিজ নিজ উম্মতের কাছে বাণী পৌঁছে দিয়েছেন। ইবন কাসীর একে জুড়ে দেন ২:১৪৩ আয়াতের সঙ্গে, এভাবেই আমি তোমাদের মধ্যপন্থী উম্মাহ বানিয়েছি, আর সেখানে আনা নূহ (আঃ)-এর হাদীসের কথা মনে করিয়ে দেন।"
          },
          {
            "en": "Al-Bukhari (4487) has it from Abu Sa'id al-Khudri: \"Noah will be called on the Day of Resurrection and he will say, 'Labbaik and Sa'daik, O my Lord!' Allah will say, 'Did you convey the Message?' Noah will say, 'Yes.' His nation will then be asked, 'Did he convey the Message to you?' They will say, 'No Warner came to us.' Then Allah will say (to Noah), 'Who will bear witness in your favor?' He will say, 'Muhammad and his followers.' So they (i.e. Muslims) will testify that he conveyed the Message.\" Al-Bukhari's text then ties it to 2:143.",
            "bn": "বুখারী (৪৪৮৭) আবু সাঈদ খুদরী (রাঃ) থেকে এনেছেন: \"কিয়ামতের দিন নূহকে ডাকা হবে। তিনি বলবেন, হাজির, হে আমার রব, আপনার খেদমতে হাজির। আল্লাহ বলবেন, তুমি কি পৌঁছে দিয়েছিলে? তিনি বলবেন, হ্যাঁ। তখন তাঁর উম্মতকে জিজ্ঞেস করা হবে, সে কি তোমাদের কাছে পৌঁছে দিয়েছিল? তারা বলবে, আমাদের কাছে কোনো সতর্ককারী আসেনি। তখন আল্লাহ বলবেন, তোমার পক্ষে কে সাক্ষ্য দেবে? তিনি বলবেন, মুহাম্মাদ ও তাঁর উম্মত। তখন তোমরা সাক্ষ্য দেবে যে তিনি পৌঁছে দিয়েছিলেন।\" বুখারীর পাঠ এরপর একে ২:১৪৩ আয়াতের সঙ্গে জুড়ে দেয়।"
          },
          {
            "en": "The honour turns at once into duty: establish prayer, give zakah, hold fast to Allah. Ibn Kathir: meet this great favour by thanking Him for it. Hold fast, he says, means seek His help and rely on Him; as-Sa'di adds, and do not lean on your own strength. At-Tabari reads the final praise as a promise: an excellent Protector is Allah to whoever prays, gives, strives as is His due and holds to Him, and an excellent Helper against whoever seeks him harm.",
            "bn": "সম্মানটা সঙ্গে সঙ্গে দায়িত্বে বদলে যায়: নামায কায়েম করো, যাকাত দাও, আল্লাহকে আঁকড়ে ধরো। ইবন কাসীর বলেন, এই বিরাট নিয়ামতের জবাব দাও তাঁর শোকর আদায় করে। আঁকড়ে ধরা মানে, তাঁর কাছে সাহায্য চাও আর তাঁর উপর ভরসা করো। সা’দী যোগ করেন, নিজের শক্তি-সামর্থ্যের উপর ভরসা কোরো না। শেষের প্রশংসাকে তাবারী পড়েন এক প্রতিশ্রুতি হিসেবে। যে নামায কায়েম করে, যাকাত দেয়, তাঁর প্রাপ্য জিহাদ করে আর তাঁকে আঁকড়ে ধরে, আল্লাহ তার কত উত্তম অভিভাবক। আর যে তার অনিষ্ট চায়, তার বিরুদ্ধে কত উত্তম সাহায্যকারী।"
          }
        ]
      }
    ]
  }
});
