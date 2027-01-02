/**
 * Tadabbur long-form articles — surah 77.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "77:1": {
    "sections": [
      {
        "h": {
          "en": "An Oath Without a Noun",
          "bn": "নামহীন এক শপথ"
        },
        "p": [
          {
            "en": "Wa-l-mursalati 'urfa: by those sent forth, 'urfan. The surah opens on two Arabic words. The first is a feminine plural participle, those that are sent, and the verse never says what they are. Ma'arif al-Qur'an, on 77:1 to 77:5, makes the point directly: the names of the things sworn by are not given, only their attributes, five in a row. The second word, 'urfan, describes the sending, and it too carries several meanings.",
            "bn": "ওয়াল মুরসালাতি উরফা: শপথ সেই প্রেরিতদের, উরফান। সূরা শুরু হয় মাত্র দুটি আরবি শব্দে। প্রথমটি ক্রিয়া থেকে গড়া স্ত্রীলিঙ্গ বহুবচন শব্দ, অর্থ যাদের পাঠানো হয়। কিন্তু তারা কারা, আয়াত তা বলে না। মাআরিফুল কুরআন ৭৭:১ থেকে ৭৭:৫ আয়াতের আলোচনায় কথাটা সরাসরি বলে: যেসব জিনিসের শপথ করা হয়েছে, তাদের নাম আসেনি, এসেছে শুধু তাদের গুণ, পরপর পাঁচটি। দ্বিতীয় শব্দ উরফান বলে পাঠানোর ধরন, আর এরও অর্থ কয়েকটি।"
          },
          {
            "en": "What the oath is for is not in doubt. As-Sa'di says Allah swears here on the resurrection and on recompense for deeds. The Muyassar reads 77:1 to 77:7 as one movement: an oath by winds that blow in succession, one following another, by violent winds, by the angels who drive the clouds wherever Allah wills, by angels who bring what separates truth from falsehood, and by angels who carry revelation down to the prophets, as an excuse and a warning from Allah to His creation. Then comes the answer in 77:7: what you are promised will surely occur.",
            "bn": "শপথটা কিসের জন্য, তাতে কোনো সন্দেহ নেই। সা'দী বলেন, আল্লাহ এখানে শপথ করছেন পুনরুত্থান আর আমলের প্রতিদানের উপর। মুয়াসসার ৭৭:১ থেকে ৭৭:৭ পর্যন্ত পুরোটাকে একটানা পড়ে। শপথ সেই বাতাসের, যা একটার পর একটা বয়ে আসে। শপথ প্রচণ্ড ঝড়ো বাতাসের, সেই ফেরেশতাদের যারা আল্লাহর ইচ্ছামতো মেঘ হাঁকিয়ে নেয়, যারা হক আর বাতিলের পার্থক্য নিয়ে নামে, আর যারা নবীদের কাছে ওহি নিয়ে আসে। এসবই সৃষ্টির প্রতি আল্লাহর পক্ষ থেকে ওজর মিটিয়ে দেওয়া আর সতর্ক করা। তারপর আসে জবাব, ৭৭:৭ আয়াতে: তোমাদের যার ওয়াদা দেওয়া হয়েছে, তা ঘটবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds, Angels or Messengers",
          "bn": "বাতাস, ফেরেশতা, না রাসূল"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over this verse. One group said the mursalat are the winds, following one another. He gives this through several chains from 'Abdullah ibn Mas'ud (RA), who was asked by Abu al-'Ubaydayn and answered: the wind. He reports the same from Ibn 'Abbas (RA), from Abu Salih, from Mujahid and from Qatadah. Al-Qurtubi goes further and says that the majority of the commentators hold the mursalat to be the winds, and he points to the Qur'an's own usage in 15:22 and 7:57, where Allah sends the winds.",
            "bn": "তাবারী শুরুতেই জানান, এ আয়াতের ব্যাখ্যায় মুফাসসিরদের মধ্যে মতভেদ আছে। একদল বলেছেন, মুরসালাত মানে বাতাস, যা একটার পর একটা আসে। এ মত তিনি একাধিক সূত্রে আনেন আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে। আবুল উবাইদাইন তাঁকে জিজ্ঞেস করেছিলেন, আর তিনি জবাব দিয়েছিলেন: বাতাস। একই কথা তাবারী আনেন ইবন আব্বাস (রাঃ), আবু সালিহ, মুজাহিদ আর কাতাদা থেকে। কুরতুবী আরও এগিয়ে বলেন, অধিকাংশ মুফাসসির মুরসালাতকে বাতাসই ধরেছেন। এর পক্ষে তিনি দেখান কুরআনেরই ব্যবহার, ১৫:২২ আর ৭:৫৭ আয়াতে, যেখানে আল্লাহ বাতাস পাঠানোর কথা বলেছেন।"
          },
          {
            "en": "A second group said they are the angels, sent with al-'urf. At-Tabari reports Masruq saying so, and also relating it from 'Abdullah; al-Baghawi identifies that report as Masruq's from Ibn Mas'ud (RA), and gives the same reading from Muqatil: the angels sent with what is right of Allah's command and prohibition. Ibn Kathir, in the Arabic text, brings Abu Hurayrah (RA) through Ibn Abi Hatim saying: the angels. He adds that the like is reported from Masruq, Abu ad-Duha, Mujahid in one of his reports, as-Suddi and ar-Rabi' ibn Anas.",
            "bn": "আরেক দল বলেছেন, এরা ফেরেশতা, যাদের পাঠানো হয় উরফসহ। তাবারী মাসরূকের এ মত আনেন, আর আনেন মাসরূকের সূত্রে আবদুল্লাহর বর্ণনাও। বাগাভী স্পষ্ট করেন, এটি ইবন মাসউদ (রাঃ) থেকে মাসরূকের বর্ণনা। একই ব্যাখ্যা তিনি দেন মুকাতিল থেকে: সেই ফেরেশতারা, যাদের পাঠানো হয়েছে আল্লাহর আদেশ-নিষেধের ভালো বিষয়গুলো নিয়ে। ইবন কাসীর আরবি তাফসীরে ইবন আবি হাতিমের সূত্রে আবু হুরায়রা (রাঃ)-এর কথা আনেন: ফেরেশতা। তিনি যোগ করেন, মাসরূক, আবুদ দুহা, এক বর্ণনায় মুজাহিদ, সুদ্দী আর রাবী ইবন আনাস থেকেও এমনই বর্ণিত।"
          },
          {
            "en": "A third answer points to messengers. Asked about the verse, Abu Salih said: they are al-rusul, sent with what is right; at-Tabari files this under the angels reading, since the word can mean angelic envoys. Al-Qurtubi reports Abu Salih as meaning messengers sent with the miracles that identify them, and Ibn 'Abbas (RA) as saying they are the prophets, sent with la ilaha illa Allah. So names cross sides: Ibn Mas'ud (RA) is reported for winds and for angels by different students, Ibn 'Abbas (RA) for winds and for prophets.",
            "bn": "তৃতীয় জবাব হলো, এরা রাসূলগণ। আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে আবু সালিহ বলেন: এরা আর-রুসুল, যাদের পাঠানো হয় ভালো বার্তা দিয়ে। তাবারী অবশ্য একে রেখেছেন ফেরেশতাদের মতের তালিকায়, কারণ শব্দটি ফেরেশতা দূতদেরও বোঝাতে পারে। কুরতুবীর বর্ণনায় আবু সালিহর উদ্দেশ্য সেই রাসূলগণ, যাদের চেনা যায় তাঁদের মুজিযা দেখে। আর ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: এরা নবীগণ, যাদের পাঠানো হয়েছে লা ইলাহা ইল্লাল্লাহ দিয়ে। ফলে একই নাম একাধিক মতে পাওয়া যায়। ভিন্ন ভিন্ন শিষ্যের সূত্রে ইবন মাসউদ (রাঃ) আছেন বাতাস আর ফেরেশতা দুই মতেই, আর ইবন আব্বাস (রাঃ) আছেন বাতাস আর নবী দুই মতে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Keeps the Oath Wide",
          "bn": "তাবারী শপথকে সংকুচিত করেন না"
        },
        "p": [
          {
            "en": "Having set out the reports, at-Tabari gives his own judgment, and it is worth hearing in full. The correct view, he says, is that Allah swore by al-mursalat 'urfan; angels are sent 'urfan, and winds are sent in the same way, and there is no indication that one of the two parties is meant rather than the other. Allah made His oath general, covering everything that has this description. So whatever fits it falls within the oath, whether an angel, a wind, or a messenger sent from among the children of Adam.",
            "bn": "বর্ণনাগুলো সাজিয়ে তাবারী নিজের রায় দেন, আর পুরোটা শোনার মতো। তিনি বলেন, সঠিক কথা হলো, আল্লাহ শপথ করেছেন আল-মুরসালাতি উরফা দিয়ে। ফেরেশতাদেরও উরফান পাঠানো হয়, বাতাসকেও তেমনি পাঠানো হয়। দুই দলের কোনো একটিকেই বোঝানো হয়েছে, অন্যটিকে নয়, এমন কোনো প্রমাণ নেই। আল্লাহ তাঁর শপথকে ব্যাপক রেখেছেন, এই গুণ যার মধ্যে আছে তার সবটাকে ঘিরে। তাই যা-ই এ গুণে মেলে, তা শপথের ভেতরে পড়ে: ফেরেশতা হোক, বাতাস হোক, কিংবা আদম সন্তানদের মধ্য থেকে পাঠানো কোনো রাসূল।"
          },
          {
            "en": "Ma'arif al-Qur'an summarises at-Tabari as holding it safer to keep silent and side with no particular interpretation. The text consulted for this verse does decline to choose between the parties, but it does not stop at silence. It gathers all three into the oath, naming the human messenger beside the angel and the wind. His answer to the dispute is not that the matter is unknown, but that the verse is wide enough to hold every sent thing.",
            "bn": "মাআরিফুল কুরআন তাবারীর অবস্থানকে এভাবে সংক্ষেপ করে: চুপ থাকাই নিরাপদ, কোনো নির্দিষ্ট ব্যাখ্যার পক্ষ নেওয়া নয়। এ আয়াতের যে তাফসীর আনা হয়েছে, তাতে তিনি সত্যিই দুই দলের মধ্যে বাছাই করেননি। কিন্তু নীরবতায় থেমেও যাননি। শেষে তিনি তিনটিকেই শপথের ভেতরে জড়ো করেন, ফেরেশতা আর বাতাসের পাশে মানুষ রাসূলের নামও নেন। বিতর্কের জবাবে তাঁর কথা এই নয় যে বিষয়টা অজানা। তাঁর কথা হলো, আয়াতটি এত প্রশস্ত যে প্রেরিত সবকিছুকেই ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like the Mane of a Horse",
          "bn": "ঘোড়ার কেশরের মতো সারি"
        },
        "p": [
          {
            "en": "The second word divides the readers again. At-Tabari reports some who said 'urfan means in succession, like the mane of a horse, the 'urf al-faras, its hairs lying one after another. He cites the Arab saying that the people are a single 'urf towards so-and-so when they flock to him, and Salih ibn Buraydah's gloss: they follow one another. Al-Qurtubi repeats the mane and the saying. Al-Baghawi adds from the same saying a further sense, 'urfan as many, the meaning, he says, of what Mujahid and Qatadah held.",
            "bn": "দ্বিতীয় শব্দটি নিয়েও পাঠকেরা ভাগ হয়ে যান। তাবারী কারও কারও মত আনেন: উরফান মানে পরপর, ঘোড়ার কেশরের মতো, যাকে বলে উরফুল ফারাস, যার চুলগুলো একটার পর একটা সাজানো। তিনি আরবদের একটি কথা উদ্ধৃত করেন: লোকেরা অমুকের দিকে এক উরফ, অর্থাৎ দলে দলে তার দিকে ছুটে গেছে। সালিহ ইবন বুরাইদার ব্যাখ্যাও তিনি আনেন: একটার পেছনে আরেকটা আসে। কুরতুবী কেশর আর প্রবাদটি দুটোই আবার উল্লেখ করেন। সেই প্রবাদ থেকে বাগাভী আরেকটি অর্থও আনেন, উরফান মানে অনেক। তাঁর মতে মুজাহিদ আর কাতাদার কথার অর্থ এটাই।"
          },
          {
            "en": "The other sense takes 'urf as what is right and known to be good, al-ma'ruf. At-Tabari's angels group read the verse as the angels sent with Allah's command and prohibition, and he adds: that is al-'urf. Al-Qurtubi sets out the grammar. Taken as a circumstantial accusative or as a verbal noun, 'urfan means in succession; or a preposition is understood, sent with al-'urf, and then the angels, or the angels and the messengers, are meant. As-Sa'di reads it so: sent with what is right, with wisdom and benefit, not with evil or idle purpose.",
            "bn": "আরেক অর্থে উরফ মানে যা ভালো বলে জানা, আল-মারূফ। তাবারীর ফেরেশতা-দল আয়াতটি পড়েন এভাবে: সেই ফেরেশতারা, যাদের পাঠানো হয়েছে আল্লাহর আদেশ আর নিষেধ নিয়ে। তাবারী যোগ করেন, এটাই উরফ। কুরতুবী ব্যাকরণটা খুলে বলেন। অবস্থাবাচক বা ক্রিয়াবিশেষ্য হিসেবে নিলে উরফান মানে পরপর। কিংবা একটি অব্যয় উহ্য ধরা হয়, যেন আয়াত বলছে উরফসহ পাঠানো, আর তখন উদ্দেশ্য ফেরেশতা, অথবা ফেরেশতা ও রাসূল উভয়ে। সা'দী এভাবেই পড়েন: পাঠানো হয়েছে ভালো, প্রজ্ঞা আর কল্যাণ নিয়ে, মন্দ বা অনর্থক কিছু নিয়ে নয়।"
          },
          {
            "en": "The two questions travel together. Succession suits the winds, gust after gust; what is right suits angels and messengers who carry a command. Ma'arif al-Qur'an, following its reading of Ibn Kathir, keeps both senses open even for the winds: 'urfan could mean beneficial and useful, since rain-bearing winds plainly are, or it could mean one after another. Al-Qurtubi also records, each under it was said, that the mursalat may be the clouds, which bring both blessing and punishment, or the warnings and admonitions, which come in succession or, in al-Hasan's gloss, flow through the hearts.",
            "bn": "দুটি প্রশ্ন একসঙ্গে চলে। পরপর আসার অর্থটা বাতাসের সঙ্গে মেলে, এক ঝাপটার পর আরেক ঝাপটা। ভালোর অর্থটা মেলে ফেরেশতা আর রাসূলদের সঙ্গে, যারা আদেশ বয়ে আনেন। মাআরিফুল কুরআন ইবন কাসীরের পাঠ অনুসরণ করে বাতাসের বেলাতেও দুটি অর্থ খোলা রাখে। উরফান মানে হতে পারে উপকারী, কারণ বৃষ্টি আনা বাতাস নিঃসন্দেহে উপকারী। আবার হতে পারে একটার পর একটা। কুরতুবী 'বলা হয়েছে' বলে আরও দুটি মত লিখে রাখেন। মুরসালাত হতে পারে মেঘ, যা রহমত আর আজাব দুটোই আনে। কিংবা সেই সতর্কবাণী আর উপদেশ, যা আসে পরপর, অথবা হাসানের ব্যাখ্যায়, বয়ে চলে অন্তরের ভেতর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Winds, Then Angels",
          "bn": "আগে তিন বাতাস, পরে ফেরেশতা"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English text that covers 77:1 to 77:10, divides the five oaths. After setting out both camps, he says the most obvious meaning is the winds, quoting 15:22, And We send the winds fertilising, and 7:57, It is He who sends the winds as glad tidings before His mercy. The 'asifat of 77:2 are winds that roar as they blow, and the nashirat of 77:3 are winds that spread clouds across the horizons. Then for 77:4 and 77:5 he turns to the angels, and says there is no difference of opinion there.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৭৭:১ থেকে ৭৭:১০ পর্যন্ত আয়াত একসঙ্গে আলোচনা করে। সেখানে তিনি পাঁচটি শপথকে ভাগ করেন। দুই দলের মত তুলে ধরার পর তিনি বলেন, সবচেয়ে স্পষ্ট অর্থ বাতাস। প্রমাণ হিসেবে আনেন ১৫:২২, আমি বাতাস পাঠাই উর্বরকারী করে, আর ৭:৫৭, তিনিই তাঁর রহমতের আগে সুসংবাদবাহী বাতাস পাঠান। ৭৭:২ আয়াতের আসিফাত হলো সেই বাতাস যা গর্জন তুলে বয়। ৭৭:৩ আয়াতের নাশিরাত হলো সেই বাতাস যা দিগন্তজুড়ে মেঘ ছড়িয়ে দেয়। এরপর ৭৭:৪ ও ৭৭:৫ আয়াতে তিনি ফেরেশতাদের দিকে ফেরেন, আর বলেন, সেখানে কোনো মতভেদ নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an adopts this division. No traceable hadith gives the exact interpretation, it says, so the Companions and their students differed. Some attributes fit the angels and stretch to cover winds, and others fit the winds and stretch to cover angels, so it judges Ibn Kathir's approach the best. Then, granting that the wisdom of Allah's speech cannot be fathomed, it offers a hypothesis: the winds belong to the seen world and come first, and the unseen world of angels and revelation follows.",
            "bn": "মাআরিফুল কুরআন এ ভাগটাই গ্রহণ করে। তার কথায়, সঠিক ব্যাখ্যা জানিয়ে দেয় এমন কোনো সূত্রবদ্ধ হাদিস নেই, তাই সাহাবি আর তাঁদের শিষ্যদের মধ্যে মতভেদ হয়েছে। কয়েকটি গুণ ফেরেশতার সঙ্গে মেলে, বাতাসের উপর খাটাতে হলে টেনে আনতে হয়। আবার কয়েকটি মেলে বাতাসের সঙ্গে, ফেরেশতার উপর খাটাতে টানাটানি লাগে। তাই ইবন কাসীরের পথকেই সে সবচেয়ে ভালো মনে করে। আল্লাহর কালামের হিকমত পুরোপুরি বোঝা যায় না, এ কথা মেনে নিয়ে সে একটা অনুমান দেয়: বাতাস দৃশ্যমান জগতের, তাই আগে এসেছে, তারপর অদৃশ্য জগৎ, ফেরেশতা আর ওহি।"
          },
          {
            "en": "As-Sa'di reads 77:1 differently again. For him the mursalat are the angels, sent with Allah's affairs of decree and the running of the world, and with His affairs of law and His revelation to His messengers. So the commentators consulted here stand in three places: at-Tabari holds all three in the oath; Ibn Kathir and Ma'arif, like the Muyassar, read winds here and angels further on; as-Sa'di reads angels from the start. The difference is real, and this article leaves it standing.",
            "bn": "সা'দী ৭৭:১ আয়াতকে আবার ভিন্নভাবে পড়েন। তাঁর কাছে মুরসালাত হলো ফেরেশতা। আল্লাহ তাদের পাঠান তাঁর তাকদীরের কাজ আর জগৎ পরিচালনার জন্য, আবার পাঠান শরীয়তের কাজ আর রাসূলদের কাছে ওহি পৌঁছানোর জন্য। ফলে এখানে যাঁদের তাফসীর দেখা হলো, তাঁরা তিন জায়গায় দাঁড়িয়ে। তাবারী শপথে তিনটিকেই রাখেন। ইবন কাসীর আর মাআরিফ, মুয়াসসারের মতোই, এখানে পড়েন বাতাস, আর পরের আয়াতগুলোতে ফেরেশতা। সা'দী শুরু থেকেই পড়েন ফেরেশতা। মতভেদটা সত্যিকারের, আর এ লেখা সেটাকে মতভেদ হিসেবেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Received From His Mouth",
          "bn": "তাঁর মুখ থেকে শিখে নেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with a report from al-Bukhari, and al-Bukhari's Sahih carries it as Hadith 4934. 'Abdullah ibn Mas'ud (RA) said: \"While we were with the Prophet (ﷺ) in a cave, Surat wal-Mursalat was revealed to him and he recited it, and I heard it directly from his mouth as soon as he recited its revelation. Suddenly a snake sprang at us, and the Prophet (ﷺ) said, 'Kill it!' We ran to kill it but it escaped quickly. The Prophet (ﷺ) said, 'It has escaped your evil, and you too have escaped its evil.'\"",
            "bn": "ইবন কাসীর সূরার শুরুতে বুখারীর একটি বর্ণনা আনেন। সহীহ বুখারীতে এটি ৪৯৩৪ নম্বর হাদিস। আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেন: \"আমরা একটি গুহায় নবী ﷺ-এর সঙ্গে ছিলাম, তখন তাঁর উপর সূরা ওয়াল মুরসালাত নাজিল হলো। তিনি তা তিলাওয়াত করলেন, আর নাজিল হওয়া আয়াতগুলো তিনি পড়ার সঙ্গে সঙ্গেই আমি সরাসরি তাঁর মুখ থেকে তা শুনে নিলাম। হঠাৎ একটি সাপ আমাদের দিকে লাফিয়ে এল। নবী ﷺ বললেন, 'ওটাকে মেরে ফেলো!' আমরা মারতে ছুটলাম, কিন্তু সেটা দ্রুত পালিয়ে গেল। নবী ﷺ বললেন, 'সে তোমাদের অনিষ্ট থেকে বেঁচে গেল, যেমন তোমরা বেঁচে গেলে তার অনিষ্ট থেকে।'\""
          },
          {
            "en": "The Arabic has a phrase the English softens: wa inna fahu la-ratbun biha, his mouth was still moist with it. The place comes from the chain. In al-Bukhari's own text the narrator 'Umar ibn Hafs adds that he memorised from his father the words in a cave at Mina, and Ibn Kathir, quoting through the same chain, puts at Mina into the report. Ibn Kathir notes that Muslim also recorded it by way of al-A'mash. Al-Bukhari placed it in his Sahih; that is the collector's own standing for it, and nothing here goes beyond it.",
            "bn": "আরবিতে একটি কথা আছে, যা ইংরেজি অনুবাদে নরম হয়ে গেছে: ওয়া ইন্না ফাহু লারাতবুন বিহা, তাঁর মুখ তখনও এর তিলাওয়াতে ভেজা। জায়গার নামটা এসেছে সনদের ভেতর থেকে। বুখারীর নিজের পাঠে বর্ণনাকারী উমর ইবন হাফস যোগ করেন, তিনি বাবার কাছ থেকে 'মিনার একটি গুহায়' কথাটা মুখস্থ করেছিলেন। ইবন কাসীর একই সনদে উদ্ধৃত করে বর্ণনার ভেতরেই মিনার নাম রেখেছেন। তিনি এও জানান, মুসলিমও আ'মাশের সূত্রে এটি বর্ণনা করেছেন। বুখারী এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন। সংকলকের নিজের দেওয়া মর্যাদা এটুকুই, আর এখানে তার বেশি কিছু দাবি করা হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir also brings the report of Ibn 'Abbas (RA), carried in al-Bukhari as Hadith 763: \"(My mother) Umu-l-Fadl heard me reciting 'Wal Mursalati 'Urfan' and said, 'O my son! By Allah, your recitation made me remember that it was the last Sura I heard from Allah's Messenger (ﷺ). He recited it in the Maghrib prayer.'\" Both reports concern the surah as a whole, its revelation and its recitation. Neither explains what the mursalat are, and no sound hadith in these sources fixes that meaning, which is why the commentators differ.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর বর্ণনাও আনেন, যা বুখারীতে ৭৬৩ নম্বর হাদিস: \"(আমার মা) উম্মুল ফজল আমাকে 'ওয়াল মুরসালাতি উরফা' পড়তে শুনে বললেন, 'বাছা! আল্লাহর কসম, তোমার তিলাওয়াত আমাকে মনে করিয়ে দিল, এটাই শেষ সূরা যা আমি আল্লাহর রাসূল ﷺ-এর মুখে শুনেছি। তিনি মাগরিবের নামাজে এটি পড়েছিলেন।'\" দুটি বর্ণনাই পুরো সূরা নিয়ে, তার নাজিল হওয়া আর তিলাওয়াত নিয়ে। মুরসালাত কারা, তা কোনোটিই ব্যাখ্যা করে না। এখানকার উৎসগুলোতে এমন কোনো সহীহ হাদিস নেই যা সেই অর্থ ঠিক করে দেয়, আর এ কারণেই মুফাসসিরদের মধ্যে মতভেদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Five Oaths Land",
          "bn": "পাঁচ শপথ যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "77:1 is the first link in a chain. The five descriptions run from 77:1 to 77:5, then 77:6 gives their purpose, 'udhran aw nudhran, as an excuse or a warning, and 77:7 gives the answer: what you are promised will surely occur. Ibn Kathir calls 77:7 the subject of these oaths, and spells out the promise: the Hour, the blowing of the horn, the raising of bodies, the gathering of the first and the last on one plain, and every doer repaid for his deed, good for good and evil for evil.",
            "bn": "৭৭:১ একটি শিকলের প্রথম কড়া। পাঁচটি গুণ চলে ৭৭:১ থেকে ৭৭:৫ পর্যন্ত। তারপর ৭৭:৬ বলে তাদের উদ্দেশ্য, উযরান আও নুযরান, ওজর মিটিয়ে দেওয়া অথবা সতর্ক করা। আর ৭৭:৭ দেয় জবাব: তোমাদের যার ওয়াদা দেওয়া হয়েছে, তা ঘটবেই। ইবন কাসীর ৭৭:৭ আয়াতকে বলেন এই শপথগুলোর মূল বিষয়। প্রতিশ্রুতিটা তিনি খুলে বলেন: কিয়ামত, শিঙায় ফুঁ, দেহগুলোর পুনরুত্থান, আগের ও পরের সবাইকে এক ময়দানে জড়ো করা, আর প্রত্যেককে তার আমলের প্রতিদান দেওয়া। ভালোর বদলে ভালো, মন্দের বদলে মন্দ।"
          },
          {
            "en": "The Muyassar names the reason for the whole sending: an excuse and a warning from Allah to His creation, so that they have no argument left. Whatever the mursalat are, they arrive before the promise does, so that nobody meets the Day unwarned. The verses after 77:7 describe that Day and have their own pages; here it is enough to see that the opening oath and its answer belong together.",
            "bn": "পুরো পাঠানোর কারণ মুয়াসসার বলে দেয়: সৃষ্টির প্রতি আল্লাহর পক্ষ থেকে ওজর মিটিয়ে দেওয়া আর সতর্ক করা, যাতে তাদের হাতে কোনো যুক্তি না থাকে। মুরসালাত যা-ই হোক, প্রতিশ্রুত দিনের আগেই তারা এসে পৌঁছায়, যাতে কেউ সতর্কবাণী না পেয়ে সেদিনের মুখোমুখি না হয়। ৭৭:৭ আয়াতের পরের আয়াতগুলো সেই দিনের বর্ণনা দেয়, আর সেগুলোর আলোচনা আলাদা। এখানে এটুকু দেখাই যথেষ্ট যে শুরুর শপথ আর তার জবাব একসঙ্গে বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything That Reaches You Was Sent",
          "bn": "যা পৌঁছায়, সবই পাঠানো"
        },
        "p": [
          {
            "en": "Whichever reading a reader follows, the verse fixes attention on being sent. Winds do not wander in, angels do not come of their own accord, and prophets do not appoint themselves. At-Tabari's verdict that everything so sent falls within the oath lets the verse reach the reader's own day: the wind that turns the weather, the verse heard in prayer, a friend's reminder. Each was sent for something, and as-Sa'di's gloss on 'urfan names what it was not sent with: evil or idle purpose.",
            "bn": "পাঠক যে ব্যাখ্যাই মানুন, আয়াতটি নজর টেনে আনে পাঠানোর দিকে। বাতাস পথ ভুলে আসে না, ফেরেশতারা নিজের ইচ্ছায় নামেন না, নবীরাও নিজেদের নিযুক্ত করেন না। তাবারীর রায় হলো, এভাবে পাঠানো সবকিছুই শপথের ভেতরে পড়ে। এই রায় আয়াতটিকে পাঠকের নিজের দিন পর্যন্ত নিয়ে আসে: যে বাতাস আবহাওয়া বদলে দেয়, নামাজে শোনা কোনো আয়াত, বন্ধুর মুখের একটি উপদেশ। প্রতিটিই কোনো উদ্দেশ্যে পাঠানো। আর উরফানের ব্যাখ্যায় সা'দী বলে দেন, কোনোটিই মন্দ বা অনর্থক উদ্দেশ্যে পাঠানো হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an's hypothesis suggests a way to read. Begin with the seen: the wind on your face, the clouds it brings, the rain that follows. Let that lead to the unseen, the angels and the revelation whose arrival cannot be watched. Then hold both against 77:7. The Lord who sends the wind in succession has made a promise, and the oath says it will surely occur. The question left is whether we treat what reaches us as sent, and live as people expecting that Day.",
            "bn": "মাআরিফুল কুরআনের অনুমানটি আয়াত পড়ার একটা পথ দেখায়। শুরু করুন দৃশ্যমান থেকে: মুখে লাগা বাতাস, তার বয়ে আনা মেঘ, তারপরের বৃষ্টি। সেখান থেকে যান অদৃশ্যের দিকে, ফেরেশতা আর ওহি, যাদের আসা চোখে দেখা যায় না। তারপর দুটিকেই মিলিয়ে দেখুন ৭৭:৭ আয়াতের সঙ্গে। যে রব পরপর বাতাস পাঠান, তিনিই একটি ওয়াদা দিয়েছেন, আর শপথটি বলছে সেই ওয়াদা অবশ্যই পূর্ণ হবে। প্রশ্ন রয়ে যায়: যা আমাদের কাছে পৌঁছায় তাকে কি আমরা পাঠানো বলে চিনি, আর সেই দিনের অপেক্ষায় থাকা মানুষের মতো বাঁচি?"
          }
        ]
      }
    ]
  },
  "77:3": {
    "sections": [
      {
        "h": {
          "en": "Spreaders Left Unnamed",
          "bn": "যারা ছড়ায়, তাদের নাম নেই"
        },
        "p": [
          {
            "en": "Wa-n-nashirati nashra: and by those that spread, a spreading. In Arabic it is two words, the third link in the chain of oaths that opens the surah. The first comes from the root n-sh-r, to spread out or unfold, and is a feminine plural participle: those that spread. As in 77:1, no noun stands beside it. The second word, nashran, is the verbal noun of the same root, so the act is named twice. What is spread, and who spreads it, the verse leaves open.",
            "bn": "ওয়ান নাশিরাতি নাশরা: শপথ তাদের, যারা ছড়িয়ে দেয়। আরবিতে মাত্র দুটি শব্দ। সূরার শুরুতে শপথের যে শিকল, এটি তার তৃতীয় কড়া। প্রথম শব্দটি এসেছে ন-শ-র ধাতু থেকে, যার অর্থ ছড়ানো বা মেলে ধরা। রূপটা স্ত্রীলিঙ্গ বহুবচন: যারা ছড়ায়। ৭৭:১ আয়াতের মতো এখানেও পাশে কোনো বিশেষ্য নেই। দ্বিতীয় শব্দ নাশরান একই ধাতুর ক্রিয়াবাচক বিশেষ্য, তাই কাজটার নাম আয়াতে দুবার আসে। কী ছড়ানো হয়, আর কে ছড়ায়, আয়াত তা খোলা রেখে দেয়।"
          },
          {
            "en": "The verse before it, fa-l-'asifati 'asfa, swears by those that blow violently, which the Muyassar reads as winds that blow hard and destroy. After 77:3 come 77:4 and 77:5, then 77:6 gives the purpose of the whole run and 77:7 its answer: what you are promised will surely occur. The pages on 77:1 and 77:5 follow that run from start to finish and are not retold here. This page stays with what nashirat itself adds, beginning with a single letter at its front.",
            "bn": "এর আগের আয়াত ফাল আসিফাতি আসফা শপথ করে তাদের নামে, যারা প্রচণ্ড বেগে বয়ে যায়। মুয়াসসার একে পড়ে তীব্র, ধ্বংসকারী বাতাস হিসেবে। ৭৭:৩-এর পরে আসে ৭৭:৪ ও ৭৭:৫। তারপর ৭৭:৬ পুরো শপথমালার উদ্দেশ্য জানায়, আর ৭৭:৭ দেয় তার জবাব: তোমাদের যার ও‘য়াদা দেওয়া হয়েছে, তা অবশ্যই ঘটবে। শুরু থেকে শেষ পর্যন্ত এই ধারাটা ৭৭:১ ও ৭৭:৫ আয়াতের পাতায় আলোচিত হয়েছে, এখানে তার পুনরাবৃত্তি নেই। এ পাতা থাকবে শুধু সেই কথায়, যা নাশিরাত শব্দটি নিজে যোগ করে। শুরু করা যাক তার সামনের একটিমাত্র অক্ষর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Waw That Starts Again",
          "bn": "নতুন শপথের ওয়াও"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his note on this verse with a remark about that letter. Wa-n-nashirat, he says, comes with waw because it is the start of another oath, isti'naf qasam akhar. Its neighbours open with fa: fa-l-'asifat in 77:2, then fa-l-fariqat and fa-l-mulqiyat in 77:4 and 77:5, links the page on 77:5 discusses. Read with al-Qurtubi's remark, the five descriptions fall into two runs, the first beginning at 77:1 and the second here, each opened by a waw and carried on by fa.",
            "bn": "এ আয়াতের আলোচনা কুরতুবী শেষ করেন ওই অক্ষরটি নিয়ে একটি মন্তব্য দিয়ে। তিনি বলেন, ওয়ান নাশিরাত এসেছে ওয়াও দিয়ে, কারণ এখান থেকে আরেকটি শপথ নতুন করে শুরু হয়েছে: ইস্তি'নাফু কাসামিন আখার। আশপাশের আয়াতগুলো শুরু হয় ফা দিয়ে। ৭৭:২-এ ফাল আসিফাত, আর ৭৭:৪ ও ৭৭:৫-এ ফাল ফারিকাত ও ফাল মুলকিয়াত। এই ফা-বন্ধনের আলোচনা ৭৭:৫ আয়াতের পাতায় আছে। কুরতুবীর মন্তব্য মাথায় রেখে পড়লে পাঁচটি বর্ণনা দুই ধারায় ভাগ হয়ে যায়। প্রথম ধারা শুরু ৭৭:১ থেকে, দ্বিতীয়টি এখান থেকে। প্রতিটির শুরুতে ওয়াও, তারপর ফা দিয়ে এগিয়ে চলা।"
          },
          {
            "en": "That break does not line up with every division the commentators make. Ibn Kathir, as the page on 77:1 explains, reads the first three as winds and turns to the angels at 77:4, so for him the change of subject falls a verse after the waw. The Muyassar turns at this very verse: after two kinds of wind it names the angels charged with the clouds. Of 77:4, those that separate, it says: angels who come down from Allah with what separates truth from falsehood and the lawful from the forbidden. Al-Qurtubi does not say which reading his remark supports, and this page draws nothing from it.",
            "bn": "তবে এই ভাগ তাফসীরকারদের সব বিভাজনের সঙ্গে মেলে না। ৭৭:১ আয়াতের পাতায় যেমন আছে, ইবন কাসীর প্রথম তিনটিকে বাতাস ধরেন এবং ৭৭:৪-এ গিয়ে ফেরেশতার দিকে ফেরেন। তাঁর হিসাবে বিষয়বস্তু বদলায় ওয়াওয়ের এক আয়াত পরে। মুয়াসসার মোড় নেয় ঠিক এই আয়াতেই। দুই রকম বাতাসের পর সে নাম নেয় মেঘের দায়িত্বে থাকা ফেরেশতাদের। আর ৭৭:৪ আয়াতের বিচ্ছিন্নকারীদের ব্যাপারে মুয়াসসার বলে: তাঁরা ফেরেশতা, যাঁরা আল্লাহর কাছ থেকে এমন বাণী নিয়ে নামেন, যা হক আর বাতিলকে, হালাল আর হারামকে আলাদা করে দেয়। কুরতুবী বলেননি তাঁর মন্তব্য কোন ব্যাখ্যাকে সমর্থন করে, আর এ পাতাও তা থেকে কোনো সিদ্ধান্ত টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Answers on Record",
          "bn": "নথিতে ছয় রকম উত্তর"
        },
        "p": [
          {
            "en": "At-Tabari opens with the familiar sentence: the people of interpretation differed. He records three answers, each with its chains. Some said the wind. Others said the rain. Others said the angels who spread the books. Al-Qurtubi gathers more. He begins, without naming anyone, with the angels charged with the clouds, who spread them. Then he gives the winds from Ibn Mas'ud (RA) and Mujahid, the rain and the angels with Allah's books from Abu Salih, and three further answers: the books and deeds, the scrolls of deeds, and the Resurrection.",
            "bn": "তাবারী শুরু করেন সেই পরিচিত বাক্য দিয়ে: ব্যাখ্যাকারেরা এ নিয়ে মতভেদ করেছেন। তিনি তিনটি উত্তর লেখেন, প্রতিটির সঙ্গে সনদসহ। কেউ বলেছেন বাতাস। কেউ বলেছেন বৃষ্টি। আবার কেউ বলেছেন সেই ফেরেশতারা, যাঁরা কিতাব মেলে ধরেন। কুরতুবী আরও বেশি জড়ো করেন। কারও নাম না নিয়ে তিনি শুরু করেন মেঘের দায়িত্বে থাকা ফেরেশতাদের দিয়ে, যাঁরা মেঘ ছড়িয়ে দেন। তারপর ইবন মাসউদ (রাঃ) ও মুজাহিদ থেকে আনেন বাতাসের ব্যাখ্যা, আবু সালিহ থেকে বৃষ্টি আর আল্লাহর কিতাব মেলে ধরা ফেরেশতার ব্যাখ্যা। এরপর আরও তিনটি উত্তর: কিতাব ও আমল, আমলনামার পাতা, আর কিয়ামতের পুনরুত্থান।"
          },
          {
            "en": "Al-Baghawi and as-Sa'di give shorter lists. Al-Baghawi leads with the winds, the gentle ones, adds al-Hasan and an unnamed view on what the winds do, and records the angels who spread the books from Muqatil. As-Sa'di offers two possibilities only: angels spreading what they have been charged to spread, or the clouds by which Allah revives the earth. Taken together the answers fall into three groups: what moves through the sky, what happens to the earth, and what is laid open on the Day of Judgement.",
            "bn": "বাগাভী ও সা'দীর তালিকা ছোট। বাগাভী শুরু করেন বাতাস দিয়ে, কোমল বাতাস। বাতাস কী করে, সে বিষয়ে হাসানের কথা ও নামহীন আরেকটি মত যোগ করেন, আর মুকাতিল থেকে আনেন কিতাব মেলে ধরা ফেরেশতার ব্যাখ্যা। সা'দী দেন মাত্র দুটি সম্ভাবনা। হয় ফেরেশতা, যাঁরা ছড়ান যা ছড়ানোর দায়িত্ব তাঁদের দেওয়া হয়েছে। নয়তো মেঘ, যা দিয়ে আল্লাহ জমিনকে জীবিত করেন। সব উত্তর একসঙ্গে রাখলে তিনটি দল দাঁড়ায়: আকাশে যা চলাফেরা করে, জমিনে যা ঘটে, আর বিচারের দিনে যা খুলে মেলে ধরা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds Ahead of the Rain",
          "bn": "বৃষ্টির আগে আগে বাতাস"
        },
        "p": [
          {
            "en": "The wind reading has the longest run of chains in at-Tabari. Abu al-'Ubaydayn asked 'Abdullah ibn Mas'ud (RA) about an-nashirati nashra, and he answered: the wind. At-Tabari carries this by four chains, all through Salamah ibn Kuhayl. He gives the same answer from Mujahid by two chains, from Abu Salih through Isma'il as-Suddi, and from Qatadah through Ma'mar: the winds. Ibn Kathir's abridged English has Ibn Mas'ud (RA) saying the wind for all of the first three, and adds Ibn 'Abbas (RA), Mujahid and Qatadah.",
            "bn": "তাবারীর কাছে সবচেয়ে বেশি সনদ এসেছে বাতাসের ব্যাখ্যায়। আবুল উবাইদাইন আবদুল্লাহ ইবন মাসউদ (রাঃ)-কে আন নাশিরাতি নাশরা সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি উত্তর দেন: বাতাস। তাবারী এ বর্ণনা আনেন চারটি সনদে, যার সবগুলোই সালামা ইবন কুহাইলের মাধ্যমে। একই উত্তর তিনি আনেন মুজাহিদ থেকে দুই সনদে, ইসমাঈল আস-সুদ্দীর মাধ্যমে আবু সালিহ থেকে, আর মা'মারের মাধ্যমে কাতাদা থেকে: বাতাস। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর জানায়, ইবন মাসউদ (রাঃ) প্রথম তিনটি বর্ণনাকেই বাতাস বলেছেন। ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদাও একই কথা বলেছেন বলে সেখানে যোগ করা হয়েছে।"
          },
          {
            "en": "What the winds spread, the commentators fill in. Ibn Kathir's Arabic text on the verse is a single sentence: they are the winds that spread the clouds across the horizons of the sky, as the Lord, Mighty and Majestic, wills. In the abridged English he calls the winds the most obvious meaning, citing 15:22 and 7:57. Al-Qurtubi glosses the reading of Ibn Mas'ud (RA) and Mujahid as winds Allah sends spreading before His mercy, that is, spreading the clouds for rain. Al-Baghawi calls them the gentle winds, and adds, under it was said, winds that spread the clouds and bring the rain.",
            "bn": "বাতাস কী ছড়ায়, তাফসীরকারেরা তা খুলে বলেন। এ আয়াতে ইবন কাসীরের আরবি তাফসীর মাত্র এক বাক্যের: এরা সেই বাতাস, যা মহামহিম রবের ইচ্ছামতো আকাশের দিগন্তে দিগন্তে মেঘ ছড়িয়ে দেয়। সংক্ষিপ্ত ইংরেজি পাঠে তিনি বাতাসকেই সবচেয়ে স্পষ্ট অর্থ বলেন, আর প্রমাণ হিসেবে আনেন ১৫:২২ ও ৭:৫৭। ইবন মাসউদ (রাঃ) ও মুজাহিদের ব্যাখ্যাকে কুরতুবী খুলে বলেন এভাবে: সেই বাতাস, যা আল্লাহ তাঁর রহমতের আগে আগে ছড়িয়ে পাঠান, অর্থাৎ বৃষ্টির জন্য মেঘ ছড়িয়ে দেয়। বাগাভী একে বলেন কোমল বাতাস। 'বলা হয়' কথাটি জুড়ে তিনি আরও আনেন: সেই বাতাস, যা মেঘ ছড়ায় আর বৃষ্টি নিয়ে আসে।"
          },
          {
            "en": "Al-Hasan, in al-Baghawi, speaks in the words of 7:57: the winds Allah sends as glad tidings before His mercy. On these readings the spreading comes before the rain, as its herald. Ma'arif al-Qur'an, which adopts Ibn Kathir's division, places it at the other end: nashirat are winds that spread the clouds all over after the rain is over. It gives no source for that timing, and this page does not choose between before and after. Both agree on the main point, which Ibn Kathir's as the Lord wills makes plain: the wind does not spread itself, but is sent.",
            "bn": "বাগাভীর বর্ণনায় হাসান কথা বলেন ৭:৫৭ আয়াতের ভাষায়: সেই বাতাস, যা আল্লাহ তাঁর রহমতের আগে সুসংবাদ হিসেবে পাঠান। এসব ব্যাখ্যায় ছড়ানোর কাজটা ঘটে বৃষ্টির আগে, যেন বৃষ্টির আগাম খবর। মাআরিফুল কুরআন ইবন কাসীরের বিভাজন গ্রহণ করে, কিন্তু সময়টা রাখে উল্টো দিকে। তার মতে নাশিরাত হলো সেই বাতাস, যা বৃষ্টি থেমে যাওয়ার পর মেঘকে চারদিকে ছড়িয়ে দেয়। এই সময়ের পক্ষে সে কোনো সূত্র দেয় না, আর আগে না পরে, এ পাতা তার কোনোটিকে বেছে নিচ্ছে না। মূল কথায় দুই পক্ষই একমত, ইবন কাসীরের 'রবের ইচ্ছামতো' কথাটা যা পরিষ্কার করে দেয়। বাতাস নিজে নিজে ছড়ায় না, তাকে পাঠানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain That Raises the Ground",
          "bn": "যে বৃষ্টি মাটিকে জাগায়"
        },
        "p": [
          {
            "en": "The second answer is the rain. At-Tabari gives it from Abu Salih by three chains, each through a narrator named Isma'il: asked about an-nashirati nashra, he said, the rain. Al-Qurtubi explains how rain can be called a spreader: because it spreads the plants, and nashr here means ihya', bringing to life. He cites the Arabic usage nashara Allahu al-mayyita wa ansharahu, Allah raised the dead, that is, brought him to life. On this reading the verse swears by the rain as what makes dead land live.",
            "bn": "দ্বিতীয় উত্তর বৃষ্টি। তাবারী এটি আবু সালিহ থেকে আনেন তিনটি সনদে, প্রতিটিতে ইসমাঈল নামের এক বর্ণনাকারী আছেন। আন নাশিরাতি নাশরা সম্পর্কে জিজ্ঞেস করা হলে আবু সালিহ বলেন: বৃষ্টি। বৃষ্টিকে কেন ছড়ানেওয়ালা বলা যায়, কুরতুবী তা ব্যাখ্যা করেন। কারণ বৃষ্টি গাছপালা ছড়িয়ে দেয়। এখানে নাশর মানে ইহইয়া, অর্থাৎ জীবন দান। তিনি আরবি বাগধারা উদ্ধৃত করেন: নাশারাল্লাহুল মাইয়িতা ওয়া আনশারাহু, অর্থাৎ আল্লাহ মৃতকে জীবিত করলেন। এই ব্যাখ্যায় আয়াতটি শপথ করে বৃষ্টির নামে, যা মরা জমিনকে জীবিত করে তোলে।"
          },
          {
            "en": "At-Tabari puts it a little differently in his verdict: the rain spreads the earth, al-matar yanshuru al-ard. Where al-Qurtubi's gloss makes the plants the thing spread, at-Tabari makes it the ground itself. As-Sa'di's second possibility comes close from another side: the clouds by which Allah spreads the earth and revives it after its death. Two subjects, rain or cloud, and in each case the result is the same: land that was dead is made to live.",
            "bn": "তাবারী তাঁর সিদ্ধান্তে কথাটা একটু অন্যভাবে বলেন: বৃষ্টি জমিনকে ছড়িয়ে দেয়, আল মাতারু ইয়ানশুরুল আরদ। কুরতুবীর ব্যাখ্যায় যা ছড়ানো হয় তা গাছপালা, আর তাবারীর কথায় তা খোদ জমিন। সা'দীর দ্বিতীয় সম্ভাবনা আরেক দিক থেকে কাছাকাছি আসে: সেই মেঘ, যা দিয়ে আল্লাহ জমিনকে ছড়িয়ে দেন এবং মরে যাওয়ার পর তাকে জীবিত করেন। কর্তা দুটি, বৃষ্টি অথবা মেঘ। কিন্তু দুই ক্ষেত্রেই ফল এক: যে মাটি মরে ছিল, তা প্রাণ ফিরে পায়।"
          },
          {
            "en": "77:7 says what you are promised will surely occur, and the Muyassar names the promise: the Day of Resurrection, with its reckoning and recompense, will come upon you without fail. The usage al-Qurtubi cites for reviving is the usage for raising the dead. And 7:57, which Ibn Kathir cites for the winds, ends on the same comparison: kadhalika nukhriju al-mawta, thus We bring forth the dead. Read this way, the oath holds a small picture of the very thing it swears will happen.",
            "bn": "৭৭:৭ বলে, তোমাদের যার ও‘য়াদা দেওয়া হয়েছে তা অবশ্যই ঘটবে। মুয়াসসার সেই প্রতিশ্রুতির নাম বলে দেয়: হিসাব আর প্রতিদানসহ কিয়ামতের দিন তোমাদের উপর আসবেই, এর কোনো নড়চড় নেই। জীবিত করার অর্থে কুরতুবী যে বাগধারা আনেন, মৃতকে ওঠানোর কথাও বলা হয় সেই বাগধারায়। আর ইবন কাসীর বাতাসের প্রসঙ্গে যে ৭:৫৭ আয়াত আনেন, তার শেষেও একই তুলনা: কাযালিকা নুখরিজুল মাওতা, এভাবেই আমি মৃতদের বের করে আনব। এভাবে পড়লে শপথের ভেতরেই ধরা থাকে সেই ঘটনার ছোট্ট এক ছবি, যা ঘটবে বলে শপথ করা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, Books and Scrolls",
          "bn": "ফেরেশতা, কিতাব ও আমলনামা"
        },
        "p": [
          {
            "en": "The third answer in at-Tabari is the angels who spread the books, given from Abu Salih through as-Suddi: the angels spread the books. Al-Qurtubi reports the same from Abu Salih by as-Suddi's route and calls them the books of Allah, Mighty and Majestic. Al-Baghawi has it from Muqatil: they are the angels who spread the books. As-Sa'di's first possibility is wider: the angels, spreading whatever they have been charged to spread. He does not say what that is.",
            "bn": "তাবারীর তৃতীয় উত্তর সেই ফেরেশতারা, যাঁরা কিতাব মেলে ধরেন। তিনি এটি আনেন সুদ্দীর মাধ্যমে আবু সালিহ থেকে: ফেরেশতারা কিতাব মেলে ধরেন। কুরতুবীও সুদ্দীর সূত্রে আবু সালিহ থেকে একই কথা আনেন, আর কিতাবগুলোকে বলেন মহামহিম আল্লাহর কিতাব। বাগাভী এটি আনেন মুকাতিল থেকে: তাঁরা সেই ফেরেশতা, যাঁরা কিতাব মেলে ধরেন। সা'দীর প্রথম সম্ভাবনা আরও প্রশস্ত। ফেরেশতারা তা-ই ছড়ান, যা ছড়ানোর দায়িত্ব তাঁদের দেওয়া হয়েছে। সেটা কী, তিনি বলেন না।"
          },
          {
            "en": "Al-Qurtubi opens his note with a different angelic reading and gives it first, with no name attached: the angels charged with the clouds, who spread them. The Muyassar reads the verse the same way, as the angels charged with the clouds, driving them wherever Allah wills. On this reading the clouds are still spread, as in the wind reading, but the ones spreading them are angels sent to do it. The two readings differ over who does the spreading, not over what is seen in the sky.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন ফেরেশতা-সংক্রান্ত ভিন্ন এক ব্যাখ্যা দিয়ে, প্রথমেই, কারও নাম ছাড়া: মেঘের দায়িত্বে থাকা ফেরেশতারা, যাঁরা মেঘ ছড়িয়ে দেন। মুয়াসসারও আয়াতটি এভাবেই পড়ে। তার ভাষায় এঁরা মেঘের দায়িত্বপ্রাপ্ত ফেরেশতা, যাঁরা আল্লাহ যেখানে চান সেখানে মেঘ হাঁকিয়ে নিয়ে যান। এই ব্যাখ্যাতেও মেঘ ছড়ায়, বাতাসের ব্যাখ্যার মতোই। তফাত শুধু এই যে, ছড়ানোর কাজটা করেন সে কাজে পাঠানো ফেরেশতারা। দুই ব্যাখ্যার মতভেদ কাজটা কে করে তা নিয়ে, আকাশে যা চোখে পড়ে তা নিয়ে নয়।"
          },
          {
            "en": "Al-Qurtubi then carries the word to the Day of Judgement. Ad-Dahhak, he reports, said the nashirat are the scrolls spread before Allah with the deeds of the servants, and ad-Dahhak relays from Ibn 'Abbas (RA): what is meant is what is spread of the books and the deeds of the children of Adam. Ar-Rabi' said it is the raising for the Resurrection, in which the souls are spread. No commentator consulted cites it here, but the Qur'an uses the same verb of the scrolls in 81:10: wa idha s-suhufu nushirat, and when the scrolls are spread open.",
            "bn": "এরপর কুরতুবী শব্দটিকে নিয়ে যান বিচারের দিনে। তিনি জানান, দাহহাক বলেছেন, নাশিরাত হলো সেই পাতাগুলো, যা বান্দাদের আমলসহ আল্লাহর সামনে মেলে ধরা হবে। দাহহাক ইবন আব্বাস (রাঃ) থেকেও বর্ণনা করেন: উদ্দেশ্য হলো কিতাব আর আদম সন্তানের আমলের যা কিছু মেলে ধরা হয়। রাবী বলেন, এ হলো কিয়ামতের পুনরুত্থান, যেদিন রূহগুলো ছড়িয়ে দেওয়া হবে। এখানে আলোচিত কোনো তাফসীরকার আয়াতটি উল্লেখ করেননি, তবে আমলনামার বেলায় কুরআন একই ক্রিয়া ব্যবহার করেছে ৮১:১০ আয়াতে: ওয়া ইযাস সুহুফু নুশিরাত, আর যখন আমলনামাগুলো খুলে মেলে ধরা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Salih in Four Places",
          "bn": "চার জায়গায় আবু সালিহ"
        },
        "p": [
          {
            "en": "One name turns up on almost every side. Abu Salih, whom at-Tabari's first chain to him calls the companion of al-Kalbi, is reported for the wind through Isma'il as-Suddi, for the rain through an Isma'il whom at-Tabari does not further name, and for the angels who spread the books through as-Suddi again. Ibn Kathir's abridged English adds a fourth: Abu Salih said the 'asifat, the nashirat, the fariqat and the mulqiyat all refer to the angels. It also gives his rain reading, and al-Qurtubi repeats three of the four.",
            "bn": "একটি নাম প্রায় সব পক্ষেই দেখা যায়। আবু সালিহ, তাবারী তাঁর দিকে যাওয়া প্রথম সনদে যাঁকে বলেন আল-কালবীর সঙ্গী। ইসমাঈল আস-সুদ্দীর মাধ্যমে তাঁর নামে আসে বাতাসের ব্যাখ্যা। ইসমাঈল নামের আরেক বর্ণনাকারীর মাধ্যমে আসে বৃষ্টির ব্যাখ্যা, যাঁর পুরো পরিচয় তাবারী দেননি। আবার সুদ্দীর মাধ্যমেই আসে কিতাব মেলে ধরা ফেরেশতার ব্যাখ্যা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠ চতুর্থ একটি যোগ করে: আবু সালিহ বলেছেন, আসিফাত, নাশিরাত, ফারিকাত ও মুলকিয়াত সবই ফেরেশতা। সেখানে তাঁর বৃষ্টির ব্যাখ্যাও আছে। আর কুরতুবী এই চারটির তিনটি উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari's verdict follows his three groups. The most correct view, he says, is that Allah swore by an-nashirati nashra and did not single out one of these to the exclusion of the rest: the wind spreads the clouds, the rain spreads the earth, and the angels spread the books, and there is no evidence that must be accepted that some are meant and not others. So the oath covers everything that spreads. The page on 77:1 shows him keeping that verse wide as well; here the width has three named contents.",
            "bn": "তিন দলের বর্ণনার পর তাবারী নিজের সিদ্ধান্ত দেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো, আল্লাহ আন নাশিরাতি নাশরার শপথ করেছেন, এর কোনো একটিকে বাকিগুলো বাদ দিয়ে আলাদা করেননি। বাতাস মেঘ ছড়ায়, বৃষ্টি জমিন ছড়ায়, ফেরেশতারা কিতাব মেলে ধরেন। এমন কোনো প্রমাণ নেই, যা মানতে হবে এবং যা বলে এর কয়েকটি উদ্দেশ্য আর বাকিগুলো নয়। তাই যা কিছু ছড়ায়, সবই এ শপথের আওতায়। ৭৭:১ আয়াতের পাতা দেখায়, সেখানেও তিনি আয়াতটিকে প্রশস্ত রেখেছেন। এখানে সেই প্রশস্ততার ভেতরে তিনটি জিনিসের নাম আছে।"
          },
          {
            "en": "Ibn Kathir's abridged English reads at-Tabari a little more narrowly: Ibn Jarir, it says, affirmed that the 'asifat are the wind, but did not affirm whether the nashirat are the angels or the wind. That matches at-Tabari's refusal to choose, though his own text goes further and names the rain as well. Ma'arif al-Qur'an notes that no traceable hadith gives the exact meaning of these five descriptions, and no commentator consulted attaches a hadith to this verse. The reports about the surah's revelation and recitation are on the page for 77:1.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠ তাবারীকে একটু সরু করে পড়ে। সেখানে বলা হয়, ইবন জারীর আসিফাতকে নিশ্চিতভাবে বাতাস বলেছেন, কিন্তু নাশিরাত ফেরেশতা না বাতাস, সে বিষয়ে কিছু নিশ্চিত করেননি। তাবারী যে বেছে নিতে রাজি হননি, তার সঙ্গে কথাটা মেলে। তবে তাবারীর নিজের লেখা আরও এগিয়ে বৃষ্টির নামও নেয়। মাআরিফুল কুরআন জানায়, এই পাঁচটি বর্ণনার সঠিক অর্থ বলে দেয় এমন কোনো সূত্রযুক্ত হাদীস নেই। আর এখানে আলোচিত কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। সূরাটি নাযিল হওয়া ও তিলাওয়াতের বর্ণনাগুলো আছে ৭৭:১ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up, Then Inward",
          "bn": "আকাশ দেখে নিজের দিকে"
        },
        "p": [
          {
            "en": "Whichever reading a reader follows, the verse shows something moving outward under Allah's command. Ibn Kathir's as the Lord wills is said of the wind; the Muyassar's wherever Allah wills, of the angels driving the clouds. In these readings the sky filling with cloud and the rain greening a field are not accidents of weather but things sent and spread. Anyone who has watched dry ground turn green after rain has watched what al-Qurtubi calls ihya', and 77:7 says the same Lord has promised a greater raising.",
            "bn": "যে ব্যাখ্যাই কেউ অনুসরণ করুন, আয়াতটি দেখায় আল্লাহর হুকুমে কিছু একটা বাইরের দিকে ছড়িয়ে পড়ছে। ইবন কাসীরের 'রবের ইচ্ছামতো' কথাটা বাতাস সম্পর্কে। মুয়াসসারের 'আল্লাহ যেখানে চান' কথাটা মেঘ হাঁকিয়ে নেওয়া ফেরেশতাদের সম্পর্কে। এসব ব্যাখ্যায় মেঘে আকাশ ভরে যাওয়া বা বৃষ্টিতে মাঠ সবুজ হওয়া আবহাওয়ার আকস্মিক ঘটনা নয়। এগুলো পাঠানো হয়, ছড়িয়ে দেওয়া হয়। বৃষ্টির পর শুকনো মাটিকে সবুজ হতে যিনি দেখেছেন, তিনি দেখেছেন কুরতুবী যাকে ইহইয়া বলেন। আর ৭৭:৭ বলে, সেই একই রব এর চেয়ে বড় এক পুনরুত্থানের প্রতিশ্রুতি দিয়েছেন।"
          },
          {
            "en": "The last readings turn the word towards the reader. If ad-Dahhak's reading is followed, there are scrolls that will one day be spread open with every servant's deeds; if ar-Rabi's, souls will be spread out at the Resurrection. The page on 77:8 begins the description of that Day, and the page on 77:13 calls it the Day of Decision. Between the spreading of clouds and the spreading of scrolls lies a life in which each of us writes what will one day be unrolled. The oath asks us to look up at the sky, then down at our own pages.",
            "bn": "শেষ ব্যাখ্যাগুলো শব্দটিকে পাঠকের দিকেই ঘুরিয়ে দেয়। দাহহাকের ব্যাখ্যা ধরলে এমন পাতা আছে, যা একদিন প্রত্যেক বান্দার আমলসহ খুলে মেলে ধরা হবে। রাবীর ব্যাখ্যা ধরলে কিয়ামতে রূহগুলো ছড়িয়ে দেওয়া হবে। সেই দিনের বর্ণনা শুরু হয় ৭৭:৮ আয়াতের পাতায়, আর ৭৭:১৩ আয়াতের পাতা তাকে বলে ফয়সালার দিন। মেঘ ছড়ানো আর আমলনামা মেলে ধরার মাঝখানে আছে একটা জীবন। সেখানে আমরা প্রত্যেকে লিখে চলেছি, যা একদিন খুলে দেখানো হবে। শপথটি আমাদের বলে, আকাশের দিকে তাকান, তারপর চোখ ফেরান নিজের পাতার দিকে।"
          }
        ]
      }
    ]
  },
  "77:4": {
    "sections": [
      {
        "h": {
          "en": "Named Only by Their Parting",
          "bn": "শুধু আলাদা করার কাজেই পরিচয়"
        },
        "p": [
          {
            "en": "Fa-l-fariqati farqa: then by those that separate, a separating. The verse is two words long in Arabic, and both grow from one root, f-r-q, to part one thing from another. The first names the doers by what they do; the second names the deed itself. No noun stands beside them. So a listener learns that a parting takes place and that Allah swears by it, and two questions stay open. Who does the parting? And what is parted from what?",
            "bn": "ফাল ফারিকাতি ফারকা: তারপর শপথ তাদের, যারা আলাদা করে দেয়। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর দুটিই এসেছে এক ধাতু থেকে: ফ-র-ক, এক জিনিসকে আরেকটা থেকে আলাদা করা। প্রথম শব্দ কর্তাদের চেনায় তাদের কাজ দিয়ে, দ্বিতীয়টি খোদ কাজটির নাম। পাশে আর কোনো বিশেষ্য নেই। শ্রোতা তাই জানতে পারে যে আলাদা করার একটা ঘটনা ঘটে, আর আল্লাহ তার শপথ করছেন। খোলা থেকে যায় দুটি প্রশ্ন। আলাদা করে কে? আর কী থেকে কী আলাদা হয়?"
          },
          {
            "en": "The commentators answer both, and the second answer shifts with the first. If the separators are angels, what they part may be truth and falsehood, or it may be people's provisions and the lengths of their lives. If they are winds, it is cloud. The page on 77:1 follows all five oaths to their answer in 77:7, and the page on 77:3 looks at the small letters that link them. This page keeps to the fourth oath.",
            "bn": "তাফসীরকারেরা দুটিরই জবাব দেন, আর প্রথম জবাব বদলালে দ্বিতীয়টিও বদলে যায়। আলাদাকারীরা ফেরেশতা হলে তারা আলাদা করতে পারে হক ও বাতিল, আবার হতে পারে মানুষের রিজিক আর আয়ু। তারা বাতাস হলে আলাদা হয় মেঘ। পাঁচটি শপথ কীভাবে ৭৭:৭ আয়াতের জবাবে পৌঁছায়, তা আছে ৭৭:১ আয়াতের পাতায়। যে ছোট ছোট হরফ শপথগুলোকে জোড়ে, তার আলোচনা ৭৭:৩ আয়াতের পাতায়। এ পাতা থাকছে চতুর্থ শপথটি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming Down With the Difference",
          "bn": "পার্থক্য নিয়ে যাঁরা নামেন"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed. The first group he records said: the angels, who separate truth from falsehood. He brings two witnesses. Abu Salih's answer is listed three times, each time through a narrator called Isma'il, and it is a single word: the angels. Ibn 'Abbas (RA) is reported with the same word. The phrase about truth and falsehood is at-Tabari's own description of the view.",
            "bn": "তাবারী শুরুতেই বলেন, এর অর্থ নিয়ে ব্যাখ্যাকারদের মতভেদ আছে। প্রথম যে দলের কথা তিনি আনেন, তাঁরা বলেছেন: এরা ফেরেশতা, যারা হক ও বাতিলকে আলাদা করে। সাক্ষী আনেন দুজন। আবু সালিহের জবাব এসেছে তিনবার, প্রতিবার ইসমাঈল নামের এক বর্ণনাকারীর সূত্রে, আর জবাবটা এক শব্দের: ফেরেশতা। ইবন আব্বাস (রাঃ) থেকেও একই শব্দ বর্ণিত। হক ও বাতিলের কথাটা তাবারীর নিজের, মতটিকে তিনি এভাবেই তুলে ধরেছেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give a longer form. In al-Qurtubi the angels descend with al-farq, the difference, between truth and falsehood, and he names Ibn 'Abbas (RA), Mujahid, ad-Dahhak and Abu Salih for it. In al-Baghawi, who names the first three, the angels bring what separates truth from falsehood. At-Tabari has the angels themselves separating; in these two the dividing line is something they carry.",
            "bn": "কুরতুবী ও বাগাভীতে কথাটা আরেকটু লম্বা। কুরতুবীর ভাষায় ফেরেশতারা হক ও বাতিলের মধ্যকার আল-ফারক, অর্থাৎ পার্থক্য, নিয়ে নেমে আসে। এ মতের পক্ষে তিনি নাম নেন ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক ও আবু সালিহের। বাগাভী প্রথম তিনজনের নাম নিয়ে বলেন, ফেরেশতারা এমন কিছু নিয়ে আসে যা হক ও বাতিলকে আলাদা করে। তাবারীর কথায় ফেরেশতারা নিজেরাই আলাদা করে, আর এই দুজনের কথায় সীমারেখাটা তাদের বয়ে আনা জিনিস।"
          },
          {
            "en": "Ibn Kathir widens the list of what is parted. The angels, he says, come down by Allah's command upon the messengers, separating truth from falsehood, guidance from error, and the lawful from the forbidden. The Muyassar keeps the first and third pairs: angels who descend from Allah with what separates them. Ma'arif al-Qur'an says how it is done, by bringing down the revelation. On this reading, then, the angels are not judges issuing verdicts of their own. The line is Allah's, and they deliver it.",
            "bn": "কী কী আলাদা হয়, ইবন কাসীর সে তালিকা বড় করেন। তিনি বলেন, ফেরেশতারা আল্লাহর হুকুমে রাসূলগণের কাছে নামে, আর আলাদা করে হক থেকে বাতিল, হেদায়েত থেকে গোমরাহি, হালাল থেকে হারাম। মুয়াসসার প্রথম আর তৃতীয় জোড়াটি রাখে: ফেরেশতারা আল্লাহর কাছ থেকে নামে এমন কিছু নিয়ে, যা এগুলোকে আলাদা করে। কাজটা কীভাবে হয়, মাআরিফুল কুরআন তা জানায়: ওহি নিয়ে আসার মাধ্যমে। তাই এই পাঠে ফেরেশতারা নিজেদের রায় শোনানো বিচারক নয়। রেখাটা আল্লাহর, তারা সেটা পৌঁছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provisions and Spans of Life",
          "bn": "রিজিক আর আয়ুর ভাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi follows this with a second report, and it gives the angels other work. Ad-Dahhak relates from Ibn 'Abbas (RA): what the angels separate of foods, provisions and terms of life. The Arabic nouns are aqwat, the food people live on, arzaq, provisions, and ajal, the appointed terms of their lives. What is parted here is not true from false, but one person's share from another's. Al-Qurtubi sets this beside the first report and does not choose.",
            "bn": "এরপর কুরতুবী দ্বিতীয় আরেকটি বর্ণনা আনেন, আর তাতে ফেরেশতাদের কাজ অন্য। ইবন আব্বাস (রাঃ) থেকে দাহহাকের বর্ণনা: ফেরেশতারা যা আলাদা করে, অর্থাৎ খাদ্য, রিজিক আর আয়ু। আরবি শব্দগুলো হলো আকওয়াত, যে খাবারে মানুষ বাঁচে; আরযাক, রিজিক; আর আজাল, জীবনের বেঁধে দেওয়া মেয়াদ। এখানে সত্য থেকে মিথ্যা নয়, আলাদা হচ্ছে একজনের ভাগ থেকে আরেকজনের ভাগ। কুরতুবী এটিকে প্রথম বর্ণনার পাশে রাখেন, কোনোটি বেছে নেন না।"
          },
          {
            "en": "The Qur'an puts the same root to a similar use in 44:4: therein every wise matter is separated, yufraqu. Al-Baghawi reports there from Ibn 'Abbas (RA) that the year's good and evil, provisions and terms are written on the Night of Decree. The page on 44:4 tells this in full, and the page on 51:4 treats the angels who distribute a matter. No commentator read here cites 44:4. Setting it beside 77:4 is this page's own step, a parallel and not a proof.",
            "bn": "কুরআন একই ধাতু কাছাকাছি অর্থে ব্যবহার করেছে ৪৪:৪ আয়াতে: সে রাতে প্রতিটি হিকমতপূর্ণ বিষয় আলাদা করা হয়, ইউফরাকু। সেখানে বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন, বছরের ভালো-মন্দ, রিজিক আর আয়ু লেখা হয় কদরের রাতে। পুরো আলোচনা আছে ৪৪:৪ আয়াতের পাতায়, আর যে ফেরেশতারা বিষয় বণ্টন করে তাদের কথা ৫১:৪ আয়াতের পাতায়। এখানে পড়া কোনো তাফসীরকার ৪৪:৪ আয়াতটি আনেননি। ৪৪:৪ আর ৭৭:৪ পাশাপাশি রাখা এ পাতার নিজের কাজ। এটা মিল দেখানো, প্রমাণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book That Draws Lines",
          "bn": "যে কিতাব সীমারেখা টানে"
        },
        "p": [
          {
            "en": "At-Tabari's second group said the Qur'an is meant. He brings one report, through Sa'id from Qatada: it means the Qur'an, what Allah separated in it between truth and falsehood. Al-Qurtubi has the saying by the same route with another noun. The fariqat, in his wording, are al-Furqan, in which Allah separated truth from falsehood and the forbidden from the lawful. He adds that al-Hasan and Ibn Kaysan said this as well. In both wordings it is Allah who separates, and the Book is where the line is found. The name al-Furqan is from the same root, and the page on 25:1 explains it.",
            "bn": "তাবারীর আনা দ্বিতীয় দলের মতে এখানে কুরআনের কথা বলা হয়েছে। তিনি একটিই বর্ণনা আনেন, কাতাদা থেকে সাঈদের সূত্রে: এর অর্থ কুরআন, আল্লাহ তাতে হক ও বাতিলের মধ্যে যা আলাদা করেছেন। কুরতুবীও একই সূত্রে কথাটা এনেছেন, তবে শব্দটা অন্য। তাঁর ভাষায় ফারিকাত হলো আল-ফুরকান, যাতে আল্লাহ হক থেকে বাতিল আর হালাল থেকে হারাম আলাদা করেছেন। তিনি আরও জানান, হাসান ও ইবন কাইসানও এ কথা বলেছেন। দুই বর্ণনাতেই আলাদা করেছেন আল্লাহ, আর রেখাটা পাওয়া যায় কিতাবে। আল-ফুরকান নামটিও এই ধাতুরই, তার আলোচনা আছে ২৫:১ আয়াতের পাতায়।"
          },
          {
            "en": "Al-Baghawi reports Qatada and al-Hasan in another form: they are the verses of the Qur'an, ay al-Qur'an, which separate the lawful from the forbidden. That wording helps with a question a reader may have, since the oath speaks of separators in the plural and the Qur'an is one Book. Al-Baghawi does not raise the point; the observation is this page's own. On his wording, each verse can be heard as a separator, marking its own line as it is recited.",
            "bn": "বাগাভী কাতাদা ও হাসানের কথা আনেন আরেক ভাষায়: এরা কুরআনের আয়াতসমূহ, আয়ুল কুরআন, যা হালাল ও হারামকে আলাদা করে। পাঠকের মনে একটা প্রশ্ন আসতে পারে: শপথে আলাদাকারী অনেক, অথচ কুরআন তো এক কিতাব। বাগাভীর এই ভাষা সেখানে কাজে লাগে। তিনি নিজে প্রসঙ্গটা তোলেননি, লক্ষ করাটা এ পাতার। তাঁর কথা ধরে নিলে প্রতিটি আয়াতকেই একেকটি আলাদাকারী হিসেবে শোনা যায়, তিলাওয়াতের সঙ্গে সঙ্গে যা নিজের রেখাটা চিনিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds That Scatter the Cloud",
          "bn": "যে বাতাস মেঘ ছিন্নভিন্ন করে"
        },
        "p": [
          {
            "en": "The next reading leaves speech behind and looks up. Ibn Abi Najih relates from Mujahid, in al-Qurtubi: the fariqat are the winds, which separate the clouds and scatter them. Al-Baghawi has nearly the same sentence from Mujahid, introduced with the words it was reported. At-Tabari does not record this view in his comment on the verse.",
            "bn": "পরের পাঠটি বাণীর কথা ছেড়ে আকাশের দিকে তাকায়। কুরতুবীতে মুজাহিদ থেকে ইবন আবি নাজীহের বর্ণনা: ফারিকাত হলো বাতাস, যা মেঘকে আলাদা করে আর ছড়িয়ে ছিটিয়ে দেয়। বাগাভীতেও মুজাহিদের প্রায় একই বাক্য, শুরুতে শুধু 'বর্ণিত আছে' কথাটি জোড়া। এ আয়াতের ব্যাখ্যায় তাবারী এ মতের উল্লেখ করেননি।"
          },
          {
            "en": "Set beside 77:3, the picture turns round. There, for those who read winds, the winds spread cloud across the sky; here they pull it apart. No commentator read here draws that contrast; it is this page's own. Ma'arif al-Qur'an, for its part, finds the winds at home in the first three oaths, and says that to apply the fourth and fifth to them stretches the imagination far.",
            "bn": "৭৭:৩ আয়াতের পাশে রাখলে ছবিটা উল্টে যায়। সেখানে যাঁরা বাতাস বলেছেন, তাঁদের কাছে বাতাস আকাশজুড়ে মেঘ ছড়ায়। এখানে বাতাস সেই মেঘ ছিঁড়ে আলাদা করে। এখানে পড়া কোনো তাফসীরকার অবশ্য এ তুলনা টানেননি, এটা এ পাতার নিজের। মাআরিফুল কুরআন প্রথম তিনটি শপথে বাতাসকে মানানসই মনে করে। তবে চতুর্থ আর পঞ্চমে বাতাস ধরতে গেলে, তার মতে, কল্পনাকে অনেক দূর টানতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cloud Like a Lone Camel",
          "bn": "দলছুট উটনীর মতো মেঘ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more reading of the sky, under it was said and with no name: the rain-bearing clouds, likened to a naqa fariq. That, he explains, is a pregnant she-camel that goes out and wanders off across the land when she gives birth. People sometimes likened to her, he says, the single cloud that draws apart from the other clouds. He closes with a line by the poet Dhu ar-Rumma about a muzna fariq, a rain cloud standing apart, its upper parts lit up by flashes of lightning against black darkness. In this image the one that parts is itself the thing that moves away.",
            "bn": "কুরতুবী আকাশের আরও একটি পাঠ আনেন, 'বলা হয়েছে' বলে, কারও নাম ছাড়া: এরা বৃষ্টিভরা মেঘ, যাদের তুলনা নাকা ফারিকের সঙ্গে। তিনি বুঝিয়ে বলেন, নাকা ফারিক হলো সেই গর্ভবতী উটনী, যে বাচ্চা দেওয়ার সময় বেরিয়ে দূরে কোথাও চলে যায়। যে মেঘ অন্য মেঘ থেকে সরে একা হয়ে যায়, তাকে লোকে কখনো কখনো এই উটনীর সঙ্গে তুলনা করত। শেষে তিনি কবি যুর রুম্মার একটি পঙ্ক্তি আনেন। তাতে আছে এক মুযনা ফারিক, দল থেকে সরে যাওয়া বৃষ্টির মেঘ, ঘন কালো অন্ধকারে বিদ্যুতের ঝলকে যার উপরের অংশ আলো হয়ে ওঠে। এই ছবিতে যে আলাদা হচ্ছে, সে নিজেই সরে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers, and Ibn Kathir's Words",
          "bn": "রাসূলগণ, আর ইবন কাসীরের কথা"
        },
        "p": [
          {
            "en": "One reading remains, also under it was said in al-Qurtubi: the messengers are meant, for they separated what Allah commanded from what He forbade. He explains the verb at once: that is, they made it clear. On this view the separators are the human bearers of the message, who make the line plain to people.",
            "bn": "আর একটি পাঠ বাকি, কুরতুবীতে সেটিও এসেছে 'বলা হয়েছে' বলে: এরা রাসূলগণ, কারণ আল্লাহ যা আদেশ করেছেন আর যা নিষেধ করেছেন, তাঁরা তা আলাদা করে দিয়েছেন। ক্রিয়াটির অর্থও তিনি সঙ্গে সঙ্গে বলে দেন: অর্থাৎ তাঁরা তা স্পষ্ট করেছেন। এই মতে আলাদাকারী হলেন বার্তার মানুষ বাহকেরা, রেখাটা তাঁরাই মানুষকে স্পষ্ট করে বুঝিয়ে দেন।"
          },
          {
            "en": "Ibn Kathir's sentence stands beside these reports. The angels are meant, he says, and he names Ibn Mas'ud, Ibn 'Abbas, Masruq, Mujahid, Qatada, ar-Rabi' ibn Anas, as-Suddi and ath-Thawri. Then he adds, in his own words: there is no disagreement here. He is speaking of 77:4, 77:5 and 77:6 together. At-Tabari, for his part, opens his comment on this verse by saying that the interpreters differed, and al-Qurtubi and al-Baghawi each record other answers beside the angels.",
            "bn": "এসব বর্ণনার পাশে আছে ইবন কাসীরের বাক্যটি। তিনি বলেন, এরা ফেরেশতা। এ কথা যাঁরা বলেছেন, তাঁদের নামও দেন: ইবন মাসঊদ, ইবন আব্বাস, মাসরূক, মুজাহিদ, কাতাদা, রাবী ইবন আনাস, সুদ্দী ও সাওরী। তারপর নিজের ভাষায় যোগ করেন: এখানে কোনো মতভেদ নেই। কথাটা তিনি বলছেন ৭৭:৪, ৭৭:৫ ও ৭৭:৬ আয়াত একসঙ্গে ধরে। তাবারী এ আয়াতের ব্যাখ্যা শুরু করেন মতভেদের কথা দিয়ে, আর কুরতুবী ও বাগাভী দুজনেই ফেরেশতার পাশে অন্য জবাবও আনেন।"
          },
          {
            "en": "Two names stand in two places. Qatada is on Ibn Kathir's list for the angels, while at-Tabari, al-Qurtubi and al-Baghawi all report him for the Qur'an. Mujahid is on the same list, and al-Qurtubi and al-Baghawi give him both for the angels and for the winds. None of these commentaries says how the reports fit together or how they stand with Ibn Kathir's sentence, and this page does not settle it.",
            "bn": "দুটি নাম দুই জায়গায় দেখা যায়। ইবন কাসীরের তালিকায় কাতাদা ফেরেশতার পক্ষে, অথচ তাবারী, কুরতুবী ও বাগাভী তিনজনই তাঁর থেকে এনেছেন কুরআনের কথা। মুজাহিদও ওই তালিকায় আছেন। আবার কুরতুবী ও বাগাভী তাঁর থেকে ফেরেশতা আর বাতাস দুটোই এনেছেন। বর্ণনাগুলো কীভাবে মেলে, কিংবা ইবন কাসীরের বাক্যটির সঙ্গে কীভাবে যায়, এই তাফসীরগুলোর কোনোটিই তা বলে না, এ পাতাও মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Over Every Separator",
          "bn": "প্রতিটি আলাদাকারীর নামে শপথ"
        },
        "p": [
          {
            "en": "At-Tabari gives his verdict after the two views he recorded, the angels and the Qur'an. Our Lord, he says, swore by the fariqat, and they are al-fasilat, those that divide truth from falsehood. He did not single out some of them to the exclusion of others. So it is an oath by every separator between truth and falsehood, whether an angel, or Qur'an, or something other than that. Who separates is left open; what is separated is named. The pages on 77:1 and 77:3 show him keeping the first and third oaths wide in the same way.",
            "bn": "ফেরেশতা আর কুরআন, এ দুই মত আনার পর তাবারী নিজের রায় দেন। তিনি বলেন, আমাদের রব শপথ করেছেন ফারিকাতের, আর তারা হলো আল-ফাসিলাত, যারা হক ও বাতিলকে আলাদা করে। তাদের কিছুকে রেখে কিছুকে তিনি বাদ দেননি। তাই এ শপথ হক ও বাতিলের মধ্যে প্রতিটি আলাদাকারীর: ফেরেশতা হোক, কুরআন হোক, বা এ ছাড়া অন্য কিছু। কে আলাদা করে, তা খোলা থাকে; কী আলাদা হয়, তা বলা আছে। প্রথম আর তৃতীয় শপথকেও তিনি একইভাবে প্রশস্ত রেখেছেন, তা আছে ৭৭:১ ও ৭৭:৩ আয়াতের পাতায়।"
          },
          {
            "en": "No commentator read here attaches a hadith to this verse. Ma'arif al-Qur'an says that no traceable hadith gives the exact meaning of these five descriptions, and that this is why the Companions and their students explained them differently. What stands above is their understanding and that of the commentators after them. The reports about the revelation and recitation of the surah are on the page for 77:1.",
            "bn": "এখানে পড়া কোনো তাফসীরকার এ আয়াতের সঙ্গে কোনো হাদীস আনেননি। মাআরিফুল কুরআন বলে, এই পাঁচটি গুণের সুনির্দিষ্ট অর্থ জানায় এমন কোনো হাদীস পাওয়া যায় না, তাই সাহাবী ও তাঁদের ছাত্রদের ব্যাখ্যা ভিন্ন ভিন্ন হয়েছে। উপরে যা এসেছে তা তাই তাঁদের আর পরের তাফসীরকারদের বোঝা। সূরাটি নাযিল হওয়া আর তিলাওয়াতের বর্ণনাগুলো আছে ৭৭:১ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Line Meets Us",
          "bn": "রেখাটা যেখানে আমাদের ছোঁয়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss, al-fasilat, shares its root with a name that comes further on in the surah: yawm al-fasl, the Day of Decision, in 77:13 and 77:14. None of the commentators points to this here; the link is this page's own. In this life the parting comes to us as teaching: this is true and that is false, this is lawful and that is not. On that Day, as the page on 77:13 explains, people themselves are parted by their deeds. The first is given while there is still time to prepare for the second.",
            "bn": "তাবারীর ব্যাখ্যার শব্দ আল-ফাসিলাত যে ধাতুর, এ সূরারই একটু পরের একটি নামও সেই ধাতুর: ইয়াওমুল ফাসল, ফয়সালার দিন, ৭৭:১৩ ও ৭৭:১৪ আয়াতে। তাফসীরকারদের কেউ এখানে এ মিলের কথা বলেননি, যোগটা এ পাতার। এ জীবনে আলাদা করার কাজটা আমাদের কাছে আসে শিক্ষা হয়ে: এটা সত্য, ওটা মিথ্যা; এটা হালাল, ওটা হারাম। আর সেই দিন আলাদা করা হবে খোদ মানুষকে, তাদের আমল দিয়ে, যেমনটা আছে ৭৭:১৩ আয়াতের পাতায়। দ্বিতীয়টির প্রস্তুতির সময় থাকতেই প্রথমটি দেওয়া হয়েছে।"
          },
          {
            "en": "One limit belongs here. The commentaries give this parting to angels, to the Qur'an, to messengers, to winds and clouds, and at-Tabari gives it to whatever divides truth from falsehood. None of them hands it to an ordinary person as a title. The verse gives nobody leave to set up as the separator over other people, sorting them into the saved and the lost. What a believer can do is recognise the line Allah has drawn and move to the right side of it.",
            "bn": "একটা সীমার কথা এখানে বলা দরকার। তাফসীরগুলো আলাদা করার এ কাজ দেয় ফেরেশতাকে, কুরআনকে, রাসূলগণকে, বাতাস আর মেঘকে। তাবারী দেন হক ও বাতিলকে আলাদা করে এমন সবকিছুকে। সাধারণ কোনো মানুষের হাতে কেউ এটা উপাধি হিসেবে তুলে দেননি। অন্যদের উপর নিজেকে আলাদাকারী সাজিয়ে কে নাজাত পাবে আর কে ধ্বংস হবে তা ভাগ করার অনুমতি এ আয়াত কাউকে দেয় না। মুমিন যা পারে তা হলো আল্লাহর টানা রেখাটা চিনে নেওয়া, আর নিজে তার সঠিক পাশে সরে আসা।"
          },
          {
            "en": "So the use of the verse begins close to home. Most of us keep a few matters blurred because the blur is comfortable: an earning we do not look into, a story we repeat without checking, a duty we keep calling optional. Take one of them this week to the verses that speak about it, and ask someone who knows them well. Then let the line stand where it falls. And when envy stirs over another's share, remember the report from Ibn 'Abbas (RA): provisions and terms are among the things that angels part.",
            "bn": "আয়াতটির কাজ তাই শুরু হয় নিজের ঘর থেকে। আমাদের বেশির ভাগেরই কিছু বিষয় ঘোলাটে রাখা থাকে, কারণ ঘোলাটে থাকলেই আরাম। কোনো আয়, যার খোঁজ নিই না। কোনো কথা, যা যাচাই না করেই বলে বেড়াই। কোনো দায়িত্ব, যাকে বারবার ঐচ্ছিক বলি। এ সপ্তাহে এর একটা নিয়ে যান সেই আয়াতগুলোর কাছে, যেগুলো এ বিষয়ে কথা বলে। ভালো জানেন এমন কাউকে জিজ্ঞেসও করুন। তারপর রেখাটা যেখানে পড়ে, সেখানেই থাকতে দিন। আর অন্যের ভাগ দেখে হিংসা জাগলে ইবন আব্বাস (রাঃ)-এর বর্ণনাটি মনে করুন: ফেরেশতারা যা আলাদা করে, রিজিক আর আয়ু তার মধ্যেই আছে।"
          }
        ]
      }
    ]
  },
  "77:5": {
    "sections": [
      {
        "h": {
          "en": "Those Who Cast a Reminder",
          "bn": "যারা যিকর পৌঁছে দেয়"
        },
        "p": [
          {
            "en": "Fa-l-mulqiyati dhikra: then by those who cast down a reminder. Two Arabic words, and they close a run of five. Like the four before it, the first word is a feminine plural participle with no noun beside it: al-mulqiyat, those that cast, from alqa, to throw down or to deliver. The second word, dhikran, names what is cast. At-Tabari glosses the participle as al-muballighat, those that convey, and says that what they convey is Allah's revelation to His messengers.",
            "bn": "ফাল-মুলকিয়াতি যিকরা: অতঃপর শপথ তাদের, যারা যিকর নামিয়ে দেয়। আরবিতে দুটি শব্দ, আর এ দুটি দিয়েই পাঁচ শপথের সারি শেষ হয়। আগের চারটির মতো প্রথম শব্দটিও স্ত্রীলিঙ্গ বহুবচনের কর্তৃবাচক রূপ, পাশে কোনো বিশেষ্য নেই। আল-মুলকিয়াত মানে যারা ফেলে বা পৌঁছে দেয়, এসেছে আলকা থেকে, যার অর্থ নিচে ছুঁড়ে দেওয়া বা হাতে তুলে দেওয়া। দ্বিতীয় শব্দ যিকরান বলে দেয় কী পৌঁছানো হচ্ছে। তাবারী শব্দটির ব্যাখ্যা দেন আল-মুবাল্লিগাত দিয়ে, অর্থাৎ যারা পৌঁছে দেয়। আর যা তারা পৌঁছায়, তা আল্লাহর ওহি, তাঁর রাসূলদের কাছে।"
          },
          {
            "en": "The opening fa joins the verse to the one before it, as it joins 77:2 to 77:1 and 77:4 to 77:3, so the five descriptions run on without a pause. Then 77:6 says why the reminder is cast, 'udhran aw nudhra, as an excuse or a warning, and 77:7 gives the sentence the oaths were sworn for: what you are promised will surely occur. The page on 77:1 follows the oath through to that answer. This page stays with the fifth link, the one that names the reminder itself.",
            "bn": "শুরুর ফা আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে দেয়, যেমন জুড়েছে ৭৭:২-কে ৭৭:১-এর সঙ্গে আর ৭৭:৪-কে ৭৭:৩-এর সঙ্গে। তাই পাঁচটি বিবরণ একটানা চলে, মাঝে থামে না। এরপর ৭৭:৬ জানায় যিকর কেন পৌঁছানো হয়: উযরান আও নুযরা, ওজর শেষ করতে অথবা সতর্ক করতে। আর ৭৭:৭ আয়াতে আসে সেই বাক্য, যার জন্য এত শপথ: তোমাদের যে ওয়াদা দেওয়া হয়েছে, তা অবশ্যই ঘটবে। ৭৭:১ আয়াতের পাতা শপথটিকে সেই জবাব পর্যন্ত অনুসরণ করেছে। এ পাতা থাকবে পঞ্চম কড়িটির কাছে, যেখানে যিকরের নাম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Disputed, One Settled",
          "bn": "চারটিতে মতভেদ, একটিতে মীমাংসা"
        },
        "p": [
          {
            "en": "Who the first four are is disputed, and the page for 77:1 sets the dispute out. In brief: Ibn Kathir, in the abridged English text covering 77:1 to 77:10, reports Ibn Mas'ud (RA), Ibn 'Abbas (RA), Mujahid and Qatadah reading the first three as winds, and Abu Hurayrah (RA), Masruq and others reading the mursalat as angels. Abu Salih is reported once as saying they are messengers. Ibn Kathir himself judges the first three to be winds, citing 15:22 and 7:57, and turns to the angels at 77:4.",
            "bn": "প্রথম চারটি কারা, তা নিয়ে মতভেদ আছে, আর ৭৭:১ আয়াতের পাতায় সে আলোচনা বিস্তারিত এসেছে। সংক্ষেপে বলা যায়: ইবন কাসীর তাঁর সংক্ষিপ্ত ইংরেজি পাঠে, যা ৭৭:১ থেকে ৭৭:১০ পর্যন্ত জুড়ে আছে, জানান যে ইবন মাসঊদ (রাঃ), ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা প্রথম তিনটিকে বাতাস বলেছেন। আবূ হুরায়রা (রাঃ), মাসরূক ও আরও কয়েকজন মুরসালাতকে বলেছেন ফেরেশতা। আবু সালিহ থেকে একটি বর্ণনায় এসেছে, এরা রাসূল। ইবন কাসীর নিজে প্রথম তিনটিকে বাতাস ধরেন, দলিল দেন ১৫:২২ ও ৭:৫৭ আয়াত থেকে, আর ৭৭:৪ থেকে ফেরেশতার দিকে যান।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 77:1 to 77:5, lists the range: some say all five attributes are angels, some that different groups of angels bear them, some that they are kinds of winds, and some that they are the prophets and messengers. It adopts Ibn Kathir's division as the reading that needs the least stretching. The Muyassar, which treats 77:2 to 77:7 together, reads two winds and then three companies of angels: those who drive the clouds, those who bring what separates truth from falsehood, and those who receive the revelation and bring it down.",
            "bn": "মাআরিফুল কুরআন ৭৭:১ থেকে ৭৭:৫ আয়াতের আলোচনায় মতগুলো গুনে দেখায়। কেউ বলেন পাঁচটি গুণই ফেরেশতাদের, কেউ বলেন ফেরেশতাদের ভিন্ন ভিন্ন দল এগুলোর ধারক। কারও মতে এগুলো নানা ধরনের বাতাস, আর কারও মতে নবী ও রাসূলগণ। মাআরিফ শেষে ইবন কাসীরের ভাগটাই গ্রহণ করে, কারণ এতে টেনেটুনে অর্থ মেলাতে হয় সবচেয়ে কম। মুয়াসসার ৭৭:২ থেকে ৭৭:৭ একসঙ্গে ব্যাখ্যা করে। তার পাঠে প্রথমে দুই রকম বাতাস, তারপর ফেরেশতাদের তিনটি দল: যারা মেঘ হাঁকিয়ে নেয়, যারা হক ও বাতিলের মধ্যে পার্থক্য করার বাণী নিয়ে নামে, আর যারা ওহি গ্রহণ করে তা নিয়ে নেমে আসে।"
          },
          {
            "en": "So the first four descriptions are contested in more than one direction; the fifth very nearly is not. Every commentator consulted for this verse names the angels, and the one dissent on record comes through al-Qurtubi, with a name attached. What remains is a difference of emphasis: what the angels do with the reminder, and what the reminder is.",
            "bn": "অর্থাৎ প্রথম চারটি বিবরণ নিয়ে টানাটানি একাধিক দিকে, পঞ্চমটি নিয়ে প্রায় কোনো মতভেদ নেই। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, সবগুলোই ফেরেশতার কথা বলে। একমাত্র ভিন্নমতটি আসে কুরতুবীর মাধ্যমে, একজনের নাম সহ। বাকি যা থাকে, তা জোরের তফাত: যিকর নিয়ে ফেরেশতারা কী করে, আর যিকর জিনিসটা কী।"
          }
        ]
      },
      {
        "h": {
          "en": "No Disagreement Here",
          "bn": "এখানে কোনো মতভেদ নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic text on this verse is a single sentence, and it is worth reading whole. It means the angels, he says, and he names those who said so: Ibn Mas'ud, Ibn 'Abbas, Masruq, Mujahid, Qatadah, ar-Rabi' ibn Anas, as-Suddi and ath-Thawri. Then: there is no disagreement here, for they descend by Allah's command upon the messengers and cast revelation to them. Ibn Mas'ud (RA), reported in the same tafsir as reading the opening oaths as winds, is the first name on this list.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি পাঠ মাত্র এক বাক্যের, আর পুরোটাই পড়ার মতো। তিনি বলেন, এর অর্থ ফেরেশতা। কারা এ কথা বলেছেন, তাও জানান: ইবন মাসঊদ, ইবন আব্বাস, মাসরূক, মুজাহিদ, কাতাদা, রাবী ইবন আনাস, সুদ্দী ও সাওরী। তারপর বলেন: এখানে কোনো মতভেদ নেই। কারণ ফেরেশতারাই আল্লাহর আদেশে রাসূলদের কাছে নেমে আসে এবং তাঁদের কাছে ওহি পৌঁছে দেয়। লক্ষ করার মতো বিষয়, ইবন মাসঊদ (রাঃ) এই তালিকার প্রথম নাম। অথচ একই তাফসীরে তাঁর থেকেই বর্ণিত হয়েছে যে শুরুর শপথগুলো বাতাসের।"
          },
          {
            "en": "Ma'arif al-Qur'an describes at-Tabari as declining to side with either reading of the opening oaths. On this verse he names one party without hesitation. Fa-l-mulqiyati dhikra, he says, means those that convey Allah's revelation to His messengers, and they are the angels; the people of interpretation said the same. He gives four reports. From Ibn 'Abbas (RA): the angels. From Qatadah, by two routes: the angels who cast the reminder to the messengers and convey it, and, in the other, the angels cast the Qur'an. From Sufyan: the angels.",
            "bn": "মাআরিফুল কুরআনের বর্ণনায় তাবারী শুরুর শপথগুলোর ব্যাপারে কোনো একটি পাঠের পক্ষ নেননি। কিন্তু এ আয়াতে তিনি দ্বিধা ছাড়াই একটি পক্ষের নাম বলেন। তাঁর ব্যাখ্যায় ফাল-মুলকিয়াতি যিকরা মানে যারা আল্লাহর ওহি তাঁর রাসূলদের কাছে পৌঁছে দেয়, আর তারা ফেরেশতা। তিনি জানান, তাফসীরবিদরাও এ কথাই বলেছেন। এর পক্ষে তিনি চারটি বর্ণনা আনেন। ইবন আব্বাস (রাঃ) থেকে: ফেরেশতারা। কাতাদা থেকে দুই সূত্রে: একটিতে, ফেরেশতারা রাসূলদের কাছে যিকর পৌঁছে দেয় ও প্রচার করে; অন্যটিতে, ফেরেশতারা কুরআন পৌঁছে দেয়। সুফইয়ান থেকে: ফেরেশতারা।"
          },
          {
            "en": "As-Sa'di and al-Baghawi agree in a line each: the angels, casting the reminder to the messengers, or in al-Baghawi's word, to the prophets. Al-Baghawi adds a parallel from the Qur'an, 40:15, yulqi ar-ruha min amrihi, He casts the spirit by His command. The verb is the same one. In 40:15 Allah is its subject, and the verse goes on, upon whom He wills of His servants, to warn of the Day of Meeting. In 77:5 the angels carry out the casting, and 77:6 names the same purpose: a warning.",
            "bn": "সা'দী আর বাগাভী এক লাইনেই একমত: এরা ফেরেশতা, যারা রাসূলদের কাছে যিকর পৌঁছে দেয়, বাগাভীর ভাষায় নবীদের কাছে। বাগাভী কুরআন থেকে একটি মিল দেখান, ৪০:১৫ আয়াত: ইউলকির রূহা মিন আমরিহী, তিনি নিজ আদেশে রূহ নাজিল করেন। ক্রিয়াটি একই। ৪০:১৫ আয়াতে কর্তা আল্লাহ নিজে, আর আয়াতটি এগিয়ে যায়: তাঁর বান্দাদের মধ্যে যার উপর তিনি চান, যাতে সে সাক্ষাতের দিন সম্পর্কে সতর্ক করে। ৭৭:৫ আয়াতে পৌঁছে দেওয়ার কাজটি করে ফেরেশতারা। আর ৭৭:৬ আয়াতও একই উদ্দেশ্যের নাম নেয়: সতর্ক করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Consensus and Two Asides",
          "bn": "ইজমা, আর পাশে দুটি কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with the strongest word available. The mulqiyat are the angels bi-ijma', by consensus, casting the books of Allah to the prophets, and he credits that wording to al-Mahdawi. Then, in the manner of his tafsir, he records what else has been said. One view, introduced with it was said, is that Jibril alone is meant, called by a plural because he was the one who brought the revelation down. That does not leave the angels reading; it narrows the group to a single angel.",
            "bn": "কুরতুবী শুরু করেন সবচেয়ে জোরালো শব্দ দিয়ে। মুলকিয়াত হলো ফেরেশতা, বিল-ইজমা, অর্থাৎ সর্বসম্মতভাবে। তারা আল্লাহর কিতাবসমূহ নবীদের কাছে পৌঁছে দেয়, আর এ ভাষ্য তিনি মাহদাভীর বলে উল্লেখ করেন। তারপর নিজের তাফসীরের ধারা মেনে আর কী কী বলা হয়েছে, তা লিখে রাখেন। 'বলা হয়েছে' দিয়ে আনা একটি মত হলো, এখানে শুধু জিবরীলকে বোঝানো হয়েছে। বহুবচনে তাঁর নাম এসেছে, কারণ ওহি নিয়ে তিনিই নামতেন। এ মত ফেরেশতার ব্যাখ্যা থেকে সরে যায় না, দলটিকে শুধু একজন ফেরেশতায় এনে ঠেকায়।"
          },
          {
            "en": "The second aside is a real dissent. It was said, al-Qurtubi continues, that the messengers are meant, who cast to their nations what Allah sent down to them, and he names who held it: Qutrub. On this reading the casting happens one step further down, from messenger to people. Al-Qurtubi does not explain how a named dissent sits beside the word consensus, and this page does not try to settle it. The consensus is his claim and Qutrub's view is his report; both stand as he gives them.",
            "bn": "দ্বিতীয় কথাটি সত্যিকারের ভিন্নমত। কুরতুবী লেখেন, বলা হয়েছে এখানে রাসূলদের বোঝানো হয়েছে, যারা আল্লাহর নাজিল করা বাণী নিজ নিজ উম্মতের কাছে পৌঁছে দেন। মতটি কার, তাও তিনি জানান: কুতরুবের। এ পাঠে পৌঁছে দেওয়ার কাজটা ঘটে এক ধাপ নিচে, রাসূল থেকে মানুষের কাছে। সর্বসম্মতির কথা বলার পর নাম সহ একটি ভিন্নমত কীভাবে পাশাপাশি থাকে, কুরতুবী তা ব্যাখ্যা করেননি। এ পাতাও তার মীমাংসা করতে যাবে না। ইজমার দাবি তাঁর নিজের, আর কুতরুবের মত তাঁর বর্ণনা। দুটোই থাকুক যেভাবে তিনি রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi also records a variant reading from Ibn 'Abbas (RA), with the qaf given a fatha and doubled. He offers no gloss, only a parallel, 27:6, wa innaka la-tulaqqa al-Qur'an, and indeed you receive the Qur'an. The parallel points from casting towards receiving. The Muyassar, without mentioning any variant, describes the angels of this verse in just those terms: those who receive the revelation from Allah and bring it down to His prophets. Receiving and delivering are the two halves of one errand.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি ভিন্ন কিরাআতও উল্লেখ করেন, যেখানে কাফ বর্ণে যবর ও তাশদীদ। তিনি কোনো ব্যাখ্যা দেন না, শুধু মিলিয়ে দেখান ২৭:৬ আয়াতের সঙ্গে: ওয়া ইন্নাকা লাতুলাক্কাল কুরআন, নিশ্চয়ই আপনি কুরআন গ্রহণ করছেন। এই মিল ইঙ্গিত দেয়, অর্থটা পৌঁছে দেওয়া থেকে গ্রহণ করার দিকে সরে যায়। মুয়াসসার কোনো কিরাআতের উল্লেখ না করেই এ আয়াতের ফেরেশতাদের বর্ণনা দেয় ঠিক সেভাবে: যারা আল্লাহর কাছ থেকে ওহি গ্রহণ করে আর তা নিয়ে তাঁর নবীদের কাছে নেমে আসে। গ্রহণ আর পৌঁছানো একই দায়িত্বের দুই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Revelation, Qur'an, or Books",
          "bn": "ওহি, কুরআন, নাকি কিতাবসমূহ"
        },
        "p": [
          {
            "en": "The second word is dhikran, a reminder, and the commentators consulted give it different widths. At-Tabari's gloss makes it revelation in general, Allah's wahy to His messengers. Qatadah, in the second report at-Tabari gives, makes it the Qur'an. Ma'arif al-Qur'an keeps both: dhikr, it says, refers to the Qur'an or to revelation in general. Al-Qurtubi, through al-Mahdawi, speaks of the books of Allah, in the plural, cast to the prophets. The word in the verse is indefinite, and the readings do not compete: each names a reminder.",
            "bn": "দ্বিতীয় শব্দ যিকরান, অর্থাৎ উপদেশ বা স্মরণ করিয়ে দেওয়ার বাণী। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো শব্দটিকে ভিন্ন ভিন্ন পরিসরে বোঝে। তাবারীর ব্যাখ্যায় এ হলো সাধারণভাবে ওহি, রাসূলদের প্রতি আল্লাহর প্রত্যাদেশ। তাবারীর আনা দ্বিতীয় বর্ণনায় কাতাদা একে বলেন কুরআন। মাআরিফুল কুরআন দুটোই রাখে: যিকর মানে কুরআন, অথবা সাধারণভাবে ওহি। কুরতুবী মাহদাভীর সূত্রে বলেন আল্লাহর কিতাবসমূহের কথা, বহুবচনে, যা নবীদের কাছে পৌঁছানো হয়। আয়াতের শব্দটি অনির্দিষ্ট। তাই এ পাঠগুলো পরস্পরের প্রতিদ্বন্দ্বী নয়, প্রতিটিই কোনো না কোনো যিকরের নাম।"
          },
          {
            "en": "As-Sa'di describes what the reminder contains rather than what form it takes. The angels, he says, cast the noblest of commands, and that is the dhikr by which Allah shows mercy to His servants, reminding them in it of what benefits them and what sets their affairs right. In his reading the reminder is first of all a mercy. His verb for what it does, yudhakkiruhum, he reminds them, is from the same root as dhikr. The revelation brings the servant back to what is good for him.",
            "bn": "সা'দী যিকরের রূপ নয়, তার ভেতরের কথা বলেন। তাঁর মতে ফেরেশতারা পৌঁছে দেয় সবচেয়ে মর্যাদাপূর্ণ আদেশ। সেটিই যিকর, যার মাধ্যমে আল্লাহ তাঁর বান্দাদের প্রতি রহমত করেন। এতে তিনি তাদের মনে করিয়ে দেন কোনটা তাদের উপকারে আসে, কোনটা তাদের জীবন ঠিকঠাক রাখে। সা'দীর পাঠে যিকর সবার আগে রহমত। যিকর কী করে, তা বোঝাতে তিনি যে ক্রিয়া ব্যবহার করেন, ইউযাক্কিরুহুম, অর্থাৎ তিনি তাদের মনে করিয়ে দেন, সেটি যিকরেরই ধাতু থেকে। ওহি বান্দাকে ফিরিয়ে আনে তার নিজের কল্যাণের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Angel in a Man's Form",
          "bn": "মানুষের রূপ ধরে আসা ফেরেশতা"
        },
        "p": [
          {
            "en": "No commentator consulted attaches a hadith to this verse, and Ma'arif al-Qur'an notes that no traceable hadith fixes the meaning of these five descriptions. The report of the surah coming down in a cave at Mina is given on the page for 77:1 and is not repeated here. One sound narration, attached to this verse by none of these commentators, does describe the delivery the verse speaks of, told from the side of the one who received it.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। মাআরিফুল কুরআন জানায়, এই পাঁচ বিবরণের অর্থ নির্দিষ্ট করে দেয় এমন কোনো সূত্রযুক্ত হাদীস নেই। মিনার একটি গুহায় সূরাটি নাজিল হওয়ার বর্ণনা ৭৭:১ আয়াতের পাতায় এসেছে, এখানে আর তা দোহরানো হলো না। তবে একটি সহীহ বর্ণনা আছে, যা এ তাফসীরকারদের কেউ এ আয়াতের সঙ্গে যুক্ত করেননি। সেটি এই আয়াতে বলা পৌঁছে দেওয়ার কাজটিকেই বর্ণনা করে, যিনি গ্রহণ করতেন তাঁর দিক থেকে।"
          },
          {
            "en": "In al-Bukhari's Sahih, Hadith 2, it reads: Narrated 'Aisha: (the mother of the faithful believers) Al-Harith bin Hisham asked Allah's Messenger (ﷺ) \"O Allah's Messenger (ﷺ)! How is the Divine Inspiration revealed to you?\" Allah's Messenger (ﷺ) replied, \"Sometimes it is (revealed) like the ringing of a bell, this form of Inspiration is the hardest of all and then this state passes off after I have grasped what is inspired. Sometimes the Angel comes in the form of a man and talks to me and I grasp whatever he says.\"",
            "bn": "সহীহ বুখারীর ২ নম্বর হাদীসে এসেছে: উম্মুল মুমিনীন আয়েশা (রাঃ) বর্ণনা করেন, হারিস ইবন হিশাম (রাঃ) রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করলেন, হে আল্লাহর রাসূল, আপনার কাছে ওহি কীভাবে আসে? রাসূলুল্লাহ ﷺ বললেন: কখনো তা আসে ঘণ্টার ঝনঝন ধ্বনির মতো, আর এটাই আমার জন্য সবচেয়ে কঠিন। তারপর সে অবস্থা কেটে যায়, ততক্ষণে তিনি যা বলেছেন তা আমি আত্মস্থ করে নিই। আর কখনো ফেরেশতা মানুষের রূপ ধরে আমার সামনে আসেন, আমার সঙ্গে কথা বলেন, আর তিনি যা বলেন আমি তা আত্মস্থ করি।"
          },
          {
            "en": "The report goes on: 'Aisha added: Verily I saw the Prophet (ﷺ) being inspired divinely on a very cold day and noticed the sweat dropping from his forehead (as the Inspiration was over). The hadith speaks of revelation to the Prophet ﷺ in general and does not mention this verse; it is quoted to show what the verse's two words carry. Al-Bukhari placed it in his Sahih, and that is the collector's own standing for it.",
            "bn": "বর্ণনাটি আরও বলে: আয়েশা (রাঃ) বলেন, আমি প্রচণ্ড শীতের দিনেও তাঁর উপর ওহি নাজিল হতে দেখেছি। ওহি শেষ হলে দেখতাম তাঁর কপাল থেকে ঘাম ঝরছে। হাদীসটি সাধারণভাবে নবী ﷺ-এর কাছে ওহি আসার কথা বলে, এ আয়াতের উল্লেখ এতে নেই। এখানে আনা হয়েছে শুধু এটুকু দেখাতে যে আয়াতের দুটি শব্দের ভেতরে কী আছে। ইমাম বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। সংকলকের নিজের দেওয়া মর্যাদা এটুকুই।"
          },
          {
            "en": "Set beside the verse, the hadith fills in what the commentators summarise. Sometimes the reminder came as a sound so heavy that it passed only once its words were taken in; sometimes the angel spoke as a man and the Prophet ﷺ grasped what he said. Either way it arrived whole, at a cost the body showed: the casting of 77:5, seen from the receiving end.",
            "bn": "আয়াতের পাশে রাখলে তাফসীরকারেরা যা সংক্ষেপে বলেছেন, হাদীসটি তা ভরাট করে দেয়। কখনো যিকর আসত এমন ভারী ধ্বনিতে, যা কেটে যেত কেবল কথাগুলো আত্মস্থ হওয়ার পর। কখনো ফেরেশতা মানুষের রূপে কথা বলতেন, আর নবী ﷺ তাঁর কথা আত্মস্থ করতেন। দুই অবস্থাতেই যিকর পৌঁছাত পুরোপুরি, আর তার ভার দেখা যেত শরীরে। গ্রহণকারীর দিক থেকে দেখলে ৭৭:৫ আয়াতের পৌঁছে দেওয়া এমনই।"
          }
        ]
      },
      {
        "h": {
          "en": "Cast as Excuse or Warning",
          "bn": "ওজর শেষ করতে, নয়তো সতর্ক করতে"
        },
        "p": [
          {
            "en": "77:6 finishes the thought: 'udhran aw nudhra. At-Tabari reads it straight on from 77:5: those who cast a reminder to the messengers, as an excuse from Allah to His creation and a warning from Him to them. Al-Qurtubi lists, among the grammatical options, that the two words may stand in apposition to dhikran, so that the reminder itself is the excuse or the warning. As-Sa'di explains both halves: it warns people of the fears that lie ahead of them and cuts off their excuse, so they have no argument against Allah.",
            "bn": "৭৭:৬ আয়াতে কথাটি পূর্ণ হয়: উযরান আও নুযরা। তাবারী একে পড়েন ৭৭:৫ আয়াতের সঙ্গে টানা: যারা রাসূলদের কাছে যিকর পৌঁছে দেয়, সৃষ্টির প্রতি আল্লাহর পক্ষ থেকে ওজর শেষ করে দিতে এবং তাঁর পক্ষ থেকে তাদের সতর্ক করতে। কুরতুবী ব্যাকরণের সম্ভাব্য দিকগুলোর মধ্যে উল্লেখ করেন, শব্দ দুটি যিকরান-এর বদল হতে পারে। তখন যিকর নিজেই ওজর শেষ করার বাণী, অথবা সতর্কবাণী। সা'দী দুটো দিকই খুলে বলেন: সামনে যে ভয়ের বিষয়গুলো আছে, যিকর মানুষকে সে সম্পর্কে সতর্ক করে আর তাদের অজুহাতের পথ বন্ধ করে দেয়। ফলে আল্লাহর বিরুদ্ধে তাদের কোনো যুক্তি থাকে না।"
          },
          {
            "en": "Who each half is for, the early authorities put differently. Qatadah, in both at-Tabari and al-Qurtubi, says: an excuse for Allah to His creation, and a warning for the believers, who benefit from it and take it up. Al-Qurtubi also brings Ibn 'Abbas (RA), through ad-Dahhak, reading 'udhr as what Allah casts of the excuses of His friends, which is repentance, and nudhr as the warning to His enemies. From Abu Salih he reports that the messengers are meant, who excuse and warn.",
            "bn": "কোন অংশ কার জন্য, এ নিয়ে পূর্বসূরিদের কথা ভিন্ন। তাবারী ও কুরতুবী দুজনের কাছেই কাতাদার কথা আছে: সৃষ্টির প্রতি আল্লাহর ওজর শেষ করা, আর মুমিনদের জন্য সতর্কবাণী, যারা তা থেকে উপকার নেয় ও তা আঁকড়ে ধরে। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও আনেন। তাঁর মতে উযর হলো আল্লাহ তাঁর বন্ধুদের যে ওজর দান করেন, আর সেটি হলো তওবা। আর নুযর হলো তাঁর শত্রুদের প্রতি সতর্কবাণী। আবু সালিহ থেকে কুরতুবী বর্ণনা করেন, এখানে রাসূলদের বোঝানো হয়েছে, যারা ওজর শেষ করেন ও সতর্ক করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Delivered the Whole Way",
          "bn": "পুরো পথ পেরিয়ে পৌঁছেছে"
        },
        "p": [
          {
            "en": "Read together, the commentators describe a chain of handing on. In the Muyassar the angels receive the revelation from Allah and bring it down; in at-Tabari they convey it to the messengers; in Ibn Kathir they descend by His command and cast it; in Qutrub's view the messengers cast it on to their nations. Each link is someone sent, carrying what is not his own. By the time a verse is recited in a mosque near you, or read from a printed copy, the reminder has come the whole way.",
            "bn": "সব তাফসীর একসঙ্গে পড়লে হাতবদলের একটি ধারা চোখে পড়ে। মুয়াসসারে ফেরেশতারা আল্লাহর কাছ থেকে ওহি গ্রহণ করে তা নিয়ে নামে। তাবারীতে তারা তা রাসূলদের কাছে পৌঁছে দেয়। ইবন কাসীরে তারা আল্লাহর আদেশে নেমে এসে তা পৌঁছায়। আর কুতরুবের মতে রাসূলরা তা পৌঁছে দেন নিজ নিজ উম্মতের কাছে। প্রতিটি কড়িই কারও পাঠানো, আর বহন করে এমন কিছু যা তার নিজের নয়। আপনার কাছের মসজিদে যখন একটি আয়াত তিলাওয়াত হয়, বা ছাপা মুসহাফ থেকে পড়া হয়, ততক্ষণে যিকর পুরো পথ পেরিয়ে এসেছে।"
          },
          {
            "en": "That is why 77:6 follows so closely. As-Sa'di says the reminder cuts off excuses, and the Muyassar says it is sent so that people have no argument left. The verse does not ask anyone to go and fetch the reminder; others have carried it. Only the receiving is left. Ibn 'Abbas's reading keeps the gentler half in view as well: for Allah's friends, the excuse He gives is repentance. Then 77:7 names what the reminder is about, a promise that will surely occur.",
            "bn": "এ কারণেই ৭৭:৬ আয়াত এত কাছাকাছি আসে। সা'দী বলেন, যিকর অজুহাতের পথ বন্ধ করে দেয়। মুয়াসসার বলে, যিকর পাঠানো হয় যাতে মানুষের হাতে আর কোনো যুক্তি না থাকে। আয়াতটি কাউকে যিকর খুঁজে আনতে বলে না, অন্যরা তা বয়ে এনেছে। বাকি আছে শুধু গ্রহণ করা। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা কোমল দিকটিও সামনে রাখে: আল্লাহর বন্ধুদের জন্য তাঁর দেওয়া ওজর হলো তওবা। তারপর ৭৭:৭ আয়াত বলে দেয় যিকরের বিষয় কী: এমন এক ওয়াদা, যা অবশ্যই ঘটবে।"
          }
        ]
      }
    ]
  },
  "77:8": {
    "sections": [
      {
        "h": {
          "en": "A Sign Instead of a Date",
          "bn": "তারিখের বদলে আলামত"
        },
        "p": [
          {
            "en": "Fa-idha an-nujumu tumisat: so when the stars are effaced. Three Arabic words, and they come straight after the sentence for which the opening oaths of the surah were sworn. Ibn Kathir names 77:7, innama tu'aduna la-waqi', what you are promised will surely occur, as the subject of those oaths, and Ma'arif al-Qur'an says the same. The promise has been made and sworn to. The next question any listener would ask is when, and 77:8 is where the surah begins to answer it.",
            "bn": "ফা ইযান নুজূমু তুমিসাত: অতঃপর যখন নক্ষত্রগুলোকে মুছে দেওয়া হবে। আরবিতে মাত্র তিনটি শব্দ। এগুলো আসে ঠিক সেই বাক্যের পরে, যার জন্য সূরার শুরুর শপথগুলো করা হয়েছে। ইবন কাসীর বলেন, ৭৭:৭ আয়াতই ওই শপথগুলোর বিষয়: ইন্নামা তূআদূনা লাওয়াকি', তোমাদের যার ওয়াদা দেওয়া হয়েছে তা অবশ্যই ঘটবে। মাআরিফুল কুরআনও একই কথা বলে। ওয়াদা দেওয়া হয়ে গেছে, শপথ করে পাকা করাও হয়েছে। এরপর যে কোনো শ্রোতার মনে প্রশ্ন জাগে: কবে? ৭৭:৮ আয়াত থেকেই সূরা সেই প্রশ্নের জবাব দিতে শুরু করে।"
          },
          {
            "en": "Al-Qurtubi reads the link in just this way. His comment opens: then He made clear the time of its occurrence, and said, so when the stars are effaced. The fa that begins the verse carries the listener forward from the promise to its moment. Notice what kind of answer it is. No year is named and no count of days is given. The time is fixed by an event, and by an event that no human hand can bring about or hold back. The listener is told not the date of the Day but how it will be recognised.",
            "bn": "কুরতুবী সংযোগটা ঠিক এভাবেই পড়েন। তাঁর ব্যাখ্যা শুরু হয় এ কথায়: তারপর তিনি তা ঘটার সময় স্পষ্ট করলেন এবং বললেন, অতঃপর যখন নক্ষত্রগুলোকে মুছে দেওয়া হবে। আয়াতের শুরুর 'ফা' শ্রোতাকে ওয়াদা থেকে তার মুহূর্তের দিকে এগিয়ে নেয়। জবাবটা কেমন, খেয়াল করুন। কোনো সাল বলা হয়নি, দিনের কোনো হিসাবও দেওয়া হয়নি। সময়টা বাঁধা হয়েছে একটা ঘটনা দিয়ে। আর সে ঘটনা কোনো মানুষের হাতে ঘটানো যায় না, ঠেকানোও যায় না। শ্রোতা জানতে পারে দিনটার তারিখ নয়, বরং দিনটাকে চেনা যাবে কীভাবে।"
          },
          {
            "en": "Ibn Kathir spells out what the promise contains: the establishment of the Hour, the blowing of the horn, the raising of bodies, the gathering of the first and the last on one common ground, and the repaying of every doer according to his deed, good for good and evil for evil. All of this, he says, will come to pass and there is no avoiding it. Then, before turning to 77:8, he puts a heading over the verses that follow: a mention of some of what will occur on the Day of Judgement.",
            "bn": "ওয়াদার ভেতরে কী কী আছে, ইবন কাসীর তা খুলে বলেন: কিয়ামত কায়েম হওয়া, শিঙায় ফুঁক দেওয়া, দেহগুলোকে আবার জীবিত করা, আগের ও পরের সবাইকে এক ময়দানে জড়ো করা, আর প্রত্যেক আমলকারীকে তার আমল অনুযায়ী প্রতিদান দেওয়া। ভালোর বদলে ভালো, মন্দের বদলে মন্দ। তিনি বলেন, এর সবই ঘটবে, এড়ানোর কোনো পথ নেই। এরপর ৭৭:৮ আয়াতে যাওয়ার আগে তিনি সামনের আয়াতগুলোর ওপর একটা শিরোনাম বসান: বিচার দিবসে যা ঘটবে, তার কিছু বিবরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Writing Worn Away",
          "bn": "ক্ষয়ে যাওয়া লেখার মতো"
        },
        "p": [
          {
            "en": "The verb is tumisat, from the root t-m-s. Al-Qurtubi gives the most textured account of it among the commentators consulted for this verse. Their light goes, he says, and their brightness is erased, ka-tamsi al-kitab, like the effacing of writing. Then he gives the word's everyday use: it is said of a thing, tamasa, when it wears away and is rubbed out, and the thing is then matmus. His last example comes from the open ground: the wind effaces tracks, so the wind is the effacer and the track is the effaced.",
            "bn": "ক্রিয়াটি হলো তুমিসাত, ধাতু ত-ম-স। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে কুরতুবীর বিবরণই সবচেয়ে খুঁটিনাটি। তিনি বলেন, তারাগুলোর আলো চলে যাবে, তাদের জ্যোতি মুছে দেওয়া হবে, কাতামসিল কিতাব, যেমন লেখা মুছে যায়। তারপর শব্দটির রোজকার ব্যবহার দেখান। কোনো জিনিস ক্ষয়ে গিয়ে মুছে গেলে বলা হয় তামাসা, আর জিনিসটা তখন মাতমূস। শেষ উদাহরণটা তিনি আনেন খোলা মাঠ থেকে। বাতাস পায়ের ছাপ মুছে দেয়। তাই বাতাস হলো মোছনেওয়ালা, আর ছাপটা হলো মুছে যাওয়া জিনিস।"
          },
          {
            "en": "Both of al-Qurtubi's pictures are of a mark losing its legibility. Writing that has been effaced may leave the page behind, but what was on it can no longer be read. A track the wind has covered was once a sign of who passed that way; afterwards the ground says nothing. Read through his examples, tumisat is less about a thing being smashed than about a thing ceasing to show what it used to show. Whatever else happens to the stars, the light by which they were seen is what the word takes away.",
            "bn": "কুরতুবীর দুটি ছবিই এমন চিহ্নের, যা আর পড়া যায় না। মুছে যাওয়া লেখার কাগজটা হয়তো থেকে যায়, কিন্তু তাতে যা লেখা ছিল তা আর পড়া যায় না। বাতাসে ঢাকা পড়া পায়ের ছাপ একসময় বলে দিত কে এ পথে গেছে। তারপর মাটি আর কিছুই বলে না। তাঁর উদাহরণগুলো দিয়ে পড়লে তুমিসাত মানে কোনো কিছু ভেঙে চুরমার হওয়া ততটা নয়, যতটা আগে যা দেখাত তা আর না দেখানো। তারাগুলোর আর যা-ই ঘটুক, যে আলোয় তাদের দেখা যেত, শব্দটা কেড়ে নেয় সেটাই।"
          },
          {
            "en": "The verb is also passive. The stars do not fade; they are effaced, and the verse does not stop to name who effaces them. The same is true of the three verses that follow. Each of 77:8 to 77:11 is three Arabic words long, each opens with idha, when, followed by a noun, and each ends in a passive verb. Sky, mountains and messengers are all acted upon, like the stars. Only the first of the four opens with fa; the other three join on with wa, and.",
            "bn": "ক্রিয়াটি কর্মবাচ্যেও। তারাগুলো নিজে নিজে ম্লান হয় না, তাদের মুছে দেওয়া হয়। কে মোছেন, আয়াত থেমে তা বলে না। পরের তিনটি আয়াতও একই রকম। ৭৭:৮ থেকে ৭৭:১১ পর্যন্ত প্রতিটি আয়াত আরবিতে তিন শব্দের। প্রতিটি শুরু হয় ইযা, অর্থাৎ যখন, দিয়ে, তারপর একটি বিশেষ্য, আর শেষে একটি কর্মবাচ্য ক্রিয়া। তারার মতোই আকাশ, পাহাড় আর রাসূলগণ, সবার ওপরই কিছু একটা ঘটানো হয়। চারটির মধ্যে শুধু প্রথমটি শুরু হয় 'ফা' দিয়ে। বাকি তিনটি জুড়েছে 'ওয়া', অর্থাৎ এবং, দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Light Nor Glow",
          "bn": "না আলো, না দীপ্তি"
        },
        "p": [
          {
            "en": "Most of the commentators consulted for this verse read tumisat as the loss of the stars' light. At-Tabari puts it fully: the stars, their brightness gone, so that they had neither light nor glow. Al-Baghawi needs only two words, muhiya nuruha, their light was erased. Ibn Kathir in his Arabic tafsir says dhahaba daw'uha, their light went, and the abridged English rendering of his work gives the same: their light will leave. The Muyassar keeps to one line: the stars were effaced and their brightness went.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরকারদের বেশিরভাগই তুমিসাত মানে বোঝেন তারাগুলোর আলো হারানো। তাবারী কথাটা পুরো করে বলেন: নক্ষত্রগুলোর দীপ্তি চলে গেল, তাদের আর না রইল আলো, না রইল উজ্জ্বলতা। বাগাভীর লাগে মাত্র দুটি শব্দ: মুহিয়া নূরুহা, তাদের আলো মুছে দেওয়া হলো। ইবন কাসীর তাঁর আরবি তাফসীরে বলেন যাহাবা দাওউহা, তাদের আলো চলে গেল। তাঁর গ্রন্থের সংক্ষিপ্ত ইংরেজি রূপেও একই কথা: তাদের আলো বিদায় নেবে। মুয়াসসার এক লাইনেই থামে: নক্ষত্রগুলো মুছে দেওয়া হলো, আর তাদের দীপ্তি চলে গেল।"
          },
          {
            "en": "On this reading the stars stay in the sentence as its subject, and what is taken from them is their shining. At-Tabari's doubled negative, neither light nor glow, leaves no remainder: not a dimming but an ending of the light. Al-Qurtubi, whose word study was traced above, stands with this group too, since his first gloss is that their light goes and their brightness is erased. Put together, these five texts describe a night sky in which the stars give nothing more to be seen by.",
            "bn": "এই পাঠে তারাগুলো বাক্যের কর্তা হয়েই থাকে, কেড়ে নেওয়া হয় শুধু তাদের ঝলক। তাবারী দুবার 'না' বলেছেন, না আলো, না উজ্জ্বলতা, তাতে কিছুই বাকি থাকে না। এ আলো কমে আসা নয়, আলো একেবারে ফুরিয়ে যাওয়া। ওপরে যাঁর শব্দ বিশ্লেষণ দেখা হলো, সেই কুরতুবীও এই দলেই পড়েন। কারণ তাঁর প্রথম ব্যাখ্যাই হলো, তাদের আলো চলে যাবে আর জ্যোতি মুছে দেওয়া হবে। এই পাঁচটি তাফসীর মিলিয়ে যে রাতের আকাশের ছবি দাঁড়ায়, সেখানে তারাগুলো দেখার মতো আর কোনো আলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattered From Their Places",
          "bn": "নিজের জায়গা থেকে ছিটকে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse differently. He first sets it inside the event as a whole: when what was promised occurs, the world undergoes such change, and such severe terrors arrive, as unsettle hearts and make distress grow heavy. Then he glosses the verse: fa-tantamisu an-nujumu, the stars are effaced, that is, tatanatharu wa tazulu 'an amakiniha, they scatter and are removed from their places. His explanation does not speak of light at all. For him the effacing is the stars' leaving the places they held.",
            "bn": "সা'দী আয়াতটি পড়েন অন্যভাবে। প্রথমে তিনি একে পুরো ঘটনার ভেতরে বসান: ওয়াদা করা দিনটি এলে দুনিয়ায় এমন পরিবর্তন ঘটবে, আর এমন কঠিন বিভীষিকা নেমে আসবে, যা অন্তরকে অস্থির করে তোলে আর কষ্টকে ভারী করে। তারপর আয়াতের ব্যাখ্যা দেন: নক্ষত্রগুলো মুছে যাবে, অর্থাৎ তাতানাসারু ওয়া তাযূলু আন আমাকিনিহা, তারা ছড়িয়ে পড়বে আর নিজেদের জায়গা থেকে সরে যাবে। তাঁর ব্যাখ্যায় আলোর কথা নেই। তাঁর কাছে মুছে যাওয়া মানে তারাগুলোর নিজ নিজ জায়গা ছেড়ে চলে যাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an holds the question open. The stars will be extinguished, it says, which could mean that they will be completely destroyed, or that they will remain but their light will be lost; either way the whole world will be plunged into total darkness. So the texts give two readings. The light goes and the stars remain, in at-Tabari, al-Baghawi, al-Qurtubi, Ibn Kathir and the Muyassar; the stars themselves scatter and leave their places, in as-Sa'di. The verse's word allows the difference, and this article does not settle it.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটা খোলা রাখে। সেখানে বলা হয়েছে, নক্ষত্রগুলো নিভিয়ে দেওয়া হবে। এর মানে হতে পারে সেগুলো পুরোপুরি ধ্বংস হয়ে যাবে, আবার হতে পারে সেগুলো থেকে যাবে কিন্তু তাদের আলো হারিয়ে যাবে। যেভাবেই হোক, গোটা দুনিয়া ডুবে যাবে নিকষ অন্ধকারে। তাহলে তাফসীরগুলোতে দুটি পাঠ পাওয়া গেল। তাবারী, বাগাভী, কুরতুবী, ইবন কাসীর ও মুয়াসসারের মতে আলো চলে যাবে, তারাগুলো থেকে যাবে। সা'দীর মতে তারাগুলো নিজেরাই ছড়িয়ে পড়বে, জায়গা ছেড়ে সরে যাবে। আয়াতের শব্দে দুটোরই অবকাশ আছে, আর এ লেখা কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verses Ibn Kathir Adds",
          "bn": "ইবন কাসীরের জোড়া দুই আয়াত"
        },
        "p": [
          {
            "en": "Ibn Kathir does not leave the verse alone. Right after his gloss, their light went, he sets two other verses beside it, introducing each with ka-qawlihi, like His saying. The first is 81:2, wa idha an-nujumu nkadarat, which the abridged English renders as and when the stars fall. The second is 82:2, wa idha al-kawakibu ntatharat, rendered and when the stars have fallen and scattered. All three verses open with idha and name the stars, and all three belong to a run of such when-clauses.",
            "bn": "ইবন কাসীর আয়াতটিকে একা ছেড়ে দেন না। 'তাদের আলো চলে গেল', এই ব্যাখ্যার ঠিক পরেই তিনি পাশে আরও দুটি আয়াত বসান, প্রতিটির আগে লেখেন কাকাওলিহি, যেমন তাঁর বাণী। প্রথমটি ৮১:২, ওয়া ইযান নুজূমুন কাদারাত। সংক্ষিপ্ত ইংরেজি রূপে এর অনুবাদ: আর যখন নক্ষত্রগুলো খসে পড়বে। দ্বিতীয়টি ৮২:২, ওয়া ইযাল কাওয়াকিবুন তাসারাত, অনুবাদে: আর যখন নক্ষত্রগুলো খসে পড়ে ছড়িয়ে যাবে। তিনটি আয়াতই শুরু হয় ইযা দিয়ে, তিনটিতেই আছে তারার নাম। আর তিনটিই এমন কিছু 'যখন'-বাক্যের সারির অংশ।"
          },
          {
            "en": "One detail in this pairing is worth seeing. Ibn Kathir's own gloss speaks of light leaving, yet the second verse he cites carries the verb intatharat, from the root n-th-r, to scatter. That is the same root as as-Sa'di's word for the stars in this verse, tatanatharu, they scatter. Ibn Kathir does not comment on the overlap, and nothing here suggests that either scholar was answering the other. But the two readings set out above meet on one page, in the verses a single commentator chose to set beside 77:8.",
            "bn": "এই জোড়া লাগানোর মধ্যে একটা খুঁটিনাটি দেখার মতো। ইবন কাসীরের নিজের ব্যাখ্যায় আছে আলো চলে যাওয়ার কথা। অথচ তাঁর উদ্ধৃত দ্বিতীয় আয়াতের ক্রিয়া ইনতাসারাত, ধাতু ন-স-র, যার অর্থ ছড়িয়ে পড়া। এ আয়াতে তারাগুলো সম্পর্কে সা'দী যে শব্দ ব্যবহার করেছেন, তাতানাসারু, অর্থাৎ ছড়িয়ে পড়ে, সেটিও একই ধাতুর। এই মিল নিয়ে ইবন কাসীর কিছু বলেননি। কেউ কারও জবাব দিচ্ছিলেন, এমন কোনো ইঙ্গিতও এখানে নেই। তবু ওপরের দুটি পাঠ এক পাতায় এসে মিলে যায়: একই তাফসীরকার ৭৭:৮ আয়াতের পাশে যে আয়াতগুলো বেছে বসিয়েছেন, তাদের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The First of Four Whens",
          "bn": "চারটি 'যখন'-এর প্রথমটি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an counts the events in order: the stars are the first, the splitting of the sky the second, the mountains blown away as dust the third, and the fourth comes in 77:11. Ibn Kathir describes the sky as cleft and its edges weakened, and the mountains as removed until no sight or trace of them remains. The Muyassar reads 77:11 as the messengers being given an appointed time for the judgement between them and their nations. Those verses have their own entries; here they matter as the line 77:8 heads.",
            "bn": "মাআরিফুল কুরআন ঘটনাগুলো ক্রমানুসারে গোনে: প্রথম তারাগুলো, দ্বিতীয় আকাশ ফেটে যাওয়া, তৃতীয় পাহাড়গুলো ধূলির মতো উড়ে যাওয়া, আর চতুর্থটি আসে ৭৭:১১ আয়াতে। ইবন কাসীর বলেন, আকাশ ফেটে চৌচির হবে, তার কিনারাগুলো দুর্বল হয়ে পড়বে। আর পাহাড়গুলো এমনভাবে সরিয়ে নেওয়া হবে যে তাদের কোনো চিহ্ন বা ছাপ থাকবে না। মুয়াসসার ৭৭:১১ পড়ে এভাবে: রাসূলগণকে তাঁদের ও তাঁদের উম্মতের মধ্যে ফয়সালার জন্য একটা নির্দিষ্ট সময় দেওয়া হবে। ওই আয়াতগুলোর আলোচনা আলাদা। এখানে সেগুলোর গুরুত্ব শুধু এটুকু যে ৭৭:৮ সেই সারির শুরুতে দাঁড়িয়ে।"
          },
          {
            "en": "Read as a line, the four move from what is highest and farthest to what stands on the earth, and then to the messengers, to people. The stars come first, the lights that seem most remote from any human affair. In the Muyassar's reading of the group, the run ends with the Day of Judgement between all creatures, and with great ruin on that Day for those who deny it. That warning speaks only of what it names, and it licenses nothing against any living person or community; it is addressed to whoever hears it.",
            "bn": "সারি হিসেবে পড়লে চারটি ঘটনা এগোয় সবচেয়ে উঁচু আর দূরের জিনিস থেকে মাটির ওপরের জিনিসের দিকে, তারপর রাসূলগণের দিকে, অর্থাৎ মানুষের দিকে। সবার আগে আসে তারাগুলো, যে আলোগুলোকে মানুষের সব ব্যাপার থেকে সবচেয়ে দূরের মনে হয়। মুয়াসসারের পাঠে এই সারি গিয়ে থামে সেই দিনে, যেদিন সমস্ত সৃষ্টির মধ্যে ফয়সালা হবে, আর যারা সেই দিনকে অস্বীকার করে তাদের জন্য সেদিনের মহাধ্বংসে। এ সতর্কবাণী শুধু তা-ই বলে, যা আয়াতে বলা আছে। এর জোরে কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি মেলে না। কথাটা তাকেই বলা, যে শুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at the Hour of Maghrib",
          "bn": "মাগরিবের সময়ের তিলাওয়াত"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a sound hadith to it, and none gives an occasion of revelation for it. There is a narration about the surah as a whole, which is not attached to this verse. Al-Bukhari records in his Sahih (Bukhari 763) from Ibn 'Abbas: (My mother) Umm al-Fadl heard me reciting Wal-mursalati 'urfan and said, \"O my son! By Allah, your recitation made me remember that it was the last surah I heard from Allah's Messenger ﷺ. He recited it in the Maghrib prayer.\"",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, নাজিলের কোনো উপলক্ষও উল্লেখ করেনি। পুরো সূরা নিয়ে একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী তাঁর সহীহ গ্রন্থে (বুখারী ৭৬৩) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: (আমার মা) উম্মুল ফাদল (রাঃ) আমাকে ওয়াল মুরসালাতি উরফা পড়তে শুনে বললেন, \"হে আমার ছেলে! আল্লাহর কসম, তোমার তিলাওয়াত আমাকে মনে করিয়ে দিল যে এটাই ছিল আল্লাহর রাসূল ﷺ-এর কাছ থেকে শোনা আমার শেষ সূরা। তিনি মাগরিবের নামাজে এটি পড়েছিলেন।\""
          },
          {
            "en": "The narration says nothing about this verse in particular, and nothing should be drawn from it about the stars. But a reader may notice the hour it names. Maghrib is prayed as the daylight leaves and the night begins. Whoever recites this surah in that prayer reaches the words so when the stars are effaced just as the first stars of the evening are coming into view. The sky that the verse speaks of losing is the very sky that is appearing overhead while it is recited.",
            "bn": "এ বর্ণনায় এই আয়াত সম্পর্কে আলাদা কোনো কথা নেই, তাই এ থেকে তারাগুলো নিয়ে কিছু বের করা ঠিক নয়। তবে পাঠক বর্ণনায় উল্লিখিত সময়টা খেয়াল করতে পারেন। মাগরিব পড়া হয় দিনের আলো বিদায় নেওয়ার সময়, রাত যখন শুরু হয়। যে এ নামাজে সূরাটি পড়ে, সে 'যখন নক্ষত্রগুলোকে মুছে দেওয়া হবে' কথাটায় পৌঁছায় ঠিক তখন, যখন সন্ধ্যার প্রথম তারাগুলো চোখে পড়তে শুরু করেছে। যে আকাশ হারিয়ে যাওয়ার কথা আয়াত বলছে, তিলাওয়াতের সময় মাথার ওপর সেই আকাশই ফুটে উঠছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lights We Steer By",
          "bn": "যে আলো দেখে পথ চলি"
        },
        "p": [
          {
            "en": "For anyone who has looked up on a clear night, the stars seem the least changeable thing in view. Seasons turn, cities rise and fall, and the same lights appear in their places. The verse chooses exactly these as the first sign that the promised Day has come. If what looks most permanent is effaced first, then every lesser light a person leans on, wealth, health, a name, the people one depends on, is held on the same terms. None of them is worthless; none of them was ever the ground to stand on.",
            "bn": "পরিষ্কার রাতে যে কখনো আকাশের দিকে তাকিয়েছে, তার কাছে তারাগুলোকেই মনে হয় চোখের সামনে সবচেয়ে অপরিবর্তনীয় জিনিস। ঋতু বদলায়, শহর গড়ে ওঠে আর ভেঙে পড়ে, অথচ সেই একই আলো নিজ নিজ জায়গায় দেখা দেয়। ওয়াদা করা দিন যে এসে গেছে, তার প্রথম আলামত হিসেবে আয়াত বেছে নিয়েছে ঠিক এগুলোকেই। যা সবচেয়ে স্থায়ী দেখায়, তা-ই যদি আগে মুছে যায়, তবে মানুষ যে ছোট ছোট আলোর ওপর ভর করে, সম্পদ, সুস্থতা, সুনাম, ভরসার মানুষজন, সবই সেই একই শর্তে তার হাতে আছে। এগুলো মূল্যহীন নয়। কিন্তু এগুলো কখনোই দাঁড়ানোর মাটি ছিল না।"
          },
          {
            "en": "What does not fail is the sentence the stars were made to time. The surah swears to 77:7 and then gives signs, not dates, so that the promise can be recognised when it arrives. Ibn Kathir says the angels bring revelation to the messengers carrying excuse for the creatures and warning of Allah's punishment for those who defy His command. The warning, then, comes first, while the stars are still shining. By the time they are effaced, the warning will long since have been given, and heard or ignored.",
            "bn": "যা ব্যর্থ হয় না, তা হলো সেই বাক্য, যার সময় জানাতে তারাগুলোকে আলামত বানানো হয়েছে। সূরা ৭৭:৭ আয়াতের ওপর শপথ করে, তারপর তারিখ নয়, আলামত দেয়, যাতে ওয়াদা এসে পড়লে চেনা যায়। ইবন কাসীর বলেন, ফেরেশতারা রাসূলগণের কাছে ওহি নিয়ে আসেন। তাতে থাকে সৃষ্টির জন্য অজুহাত দূর করার কথা, আর যারা আল্লাহর আদেশের বিরোধিতা করে তাদের জন্য তাঁর শাস্তির সতর্কবাণী। তাহলে সতর্কবাণী আসে আগে, তারাগুলো যখনও জ্বলছে। তারা যখন মুছে যাবে, তার অনেক আগেই সতর্কবাণী পৌঁছে গেছে। কেউ তা শুনেছে, কেউ উপেক্ষা করেছে।"
          },
          {
            "en": "So the verse leaves a quiet task for tonight. Look up, if the sky is clear, and see lights that seem to have been there forever. Each of them has a last night, known to Allah alone. The question is not when that night will be, since the surah has already declined to give a date, but what is being done with the nights before it. The promise of 77:7 will occur. The stars are only how it will be known; the preparing has to happen while they still shine.",
            "bn": "তাই আয়াতটি আজ রাতের জন্য একটা নীরব কাজ রেখে যায়। আকাশ পরিষ্কার থাকলে ওপরে তাকান। দেখবেন এমন সব আলো, যেগুলোকে মনে হয় চিরকাল ওখানেই ছিল। প্রতিটিরই একটা শেষ রাত আছে, যা কেবল আল্লাহই জানেন। প্রশ্নটা সেই রাত কবে, তা নয়। সূরা তো তারিখ দিতে আগেই অস্বীকার করেছে। প্রশ্ন হলো, তার আগের রাতগুলো দিয়ে কী করা হচ্ছে। ৭৭:৭ আয়াতের ওয়াদা ঘটবেই। তারাগুলো শুধু জানিয়ে দেবে কখন। প্রস্তুতি নিতে হবে তারা জ্বলতে জ্বলতেই।"
          }
        ]
      }
    ]
  },
  "77:9": {
    "sections": [
      {
        "h": {
          "en": "From the Lights to the Vault",
          "bn": "আলো থেকে আকাশের গম্বুজে"
        },
        "p": [
          {
            "en": "Wa-idha as-sama'u furijat: and when the sky is split open. Three Arabic words, joined by wa, and, to the verse before. Ma'arif al-Qur'an, which counts the events of this passage in order, names it in a single line: the second event to occur is the splitting of the sky. The first was the stars in 77:8, which has its own entry. Here it is enough to recall what Ma'arif says follows from that first sign: the entire world will be plunged into absolute darkness. The second sign arrives into that darkness.",
            "bn": "ওয়া ইযাস সামাউ ফুরিজাত: আর যখন আকাশ বিদীর্ণ করা হবে। আরবিতে তিনটি শব্দ, আগের আয়াতের সঙ্গে ওয়া, অর্থাৎ 'আর' দিয়ে জোড়া। মাআরিফুল কুরআন এ অংশের ঘটনাগুলো ক্রম ধরে গোনে, আর এটিকে এক লাইনে চিনিয়ে দেয়: দ্বিতীয় যে ঘটনা ঘটবে, তা আকাশ বিদীর্ণ হওয়া। প্রথমটি ছিল ৭৭:৮ আয়াতের তারাগুলো, যার আলোচনা আলাদা জায়গায় আছে। এখানে শুধু মনে রাখা দরকার, প্রথম আলামতের পর কী হবে বলে মাআরিফ জানায়: গোটা দুনিয়া ডুবে যাবে নিকষ অন্ধকারে। দ্বিতীয় আলামতটি আসে সেই অন্ধকারের ভেতরে।"
          },
          {
            "en": "The step from the first sign to the second is a step from what the sky holds to the sky itself. Stars are lights set in it; when they go out, the vault is dark but still standing. In this verse the vault is what gives way. None of the commentators consulted draws that contrast in words, so it is offered here as a reading of the order, not as anyone's comment. The order itself is the Qur'an's, and in it the listener watches the frame of the world come apart one piece at a time.",
            "bn": "প্রথম আলামত থেকে দ্বিতীয়টিতে যাওয়া মানে আকাশে যা আছে তা থেকে খোদ আকাশে পৌঁছানো। তারা হলো আকাশে বসানো আলো। সেগুলো নিভে গেলে আকাশ অন্ধকার হয়, কিন্তু দাঁড়িয়েই থাকে। এ আয়াতে ভেঙে পড়ছে খোদ আকাশটাই। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই তুলনা মুখে বলেনি। তাই এটা এখানে ক্রমটা পড়ার একটা উপায় হিসেবে রাখা হলো, কারও মন্তব্য হিসেবে নয়। তবে ক্রমটা কুরআনেরই। সেই ক্রম ধরে শ্রোতা দেখতে থাকেন, দুনিয়ার কাঠামো একটা একটা করে খুলে পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Split and Cracked Through",
          "bn": "চিরে যাওয়া, ফেটে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's whole comment on the verse is one sentence. He quotes it and says: yaqulu, wa-idha as-sama'u shuqqiqat wa-suddi'at, He is saying, and when the sky is split and cracked. Two verbs stand where the verse has one. The first, shuqqiqat, is from the root sh-q-q, to split. The second, suddi'at, is from s-d-', the root of a crack or fissure. He does not add a word on how or why, and he cites no one. For him the meaning of furijat is settled by restating it.",
            "bn": "এ আয়াতে তাবারীর পুরো ব্যাখ্যা একটিমাত্র বাক্য। আয়াতটি উদ্ধৃত করে তিনি বলেন: ইয়াকূলু, ওয়া ইযাস সামাউ শুক্কিকাত ওয়া সুদ্দিআত। অর্থাৎ আল্লাহ বলছেন, আর যখন আকাশ চিরে দেওয়া হবে আর ফাটিয়ে দেওয়া হবে। আয়াতে ক্রিয়া একটি, তিনি দিলেন দুটি। প্রথমটি শুক্কিকাত, শ-ক-ক ধাতু থেকে, যার অর্থ চিরে ফেলা। দ্বিতীয়টি সুদ্দিআত, স-দ-আ ধাতু থেকে, যা দিয়ে ফাটল বা চিড় বোঝায়। কীভাবে বা কেন, সে বিষয়ে তিনি একটা শব্দও যোগ করেননি, কারও উদ্ধৃতিও দেননি। তাঁর কাছে ফুরিজাতের অর্থ পরিষ্কার, নতুন শব্দে বলে দিলেই যথেষ্ট।"
          },
          {
            "en": "Al-Baghawi is shorter still. After the verse he writes a single word, shuqqat, it was split. The Muyassar, which paraphrases 77:8 to 77:15 as one passage, gives the sky one verb in its run of events: wa-idha as-sama'u tasadda'at, and when the sky is cracked apart. That verb shares its root, s-d-', with at-Tabari's second word. So the three shortest texts on this verse use between them only two roots, one for splitting and one for cracking, and they agree on what is said.",
            "bn": "বাগাভী আরও সংক্ষিপ্ত। আয়াতের পরে তিনি লেখেন একটিমাত্র শব্দ: শুক্কাত, চিরে দেওয়া হলো। মুয়াসসার ৭৭:৮ থেকে ৭৭:১৫ পর্যন্ত অংশটিকে এক টানে নিজের ভাষায় বলে, আর ঘটনার সেই সারিতে আকাশের জন্য রাখে একটি ক্রিয়া: ওয়া ইযাস সামাউ তাসাদ্দাআত, আর যখন আকাশ ফেটে চৌচির হবে। এ ক্রিয়ার ধাতু স-দ-আ, তাবারীর দ্বিতীয় শব্দেরও তা-ই। ফলে এ আয়াতের সবচেয়ে ছোট তিনটি ব্যাখ্যা মিলে মাত্র দুটি ধাতু ব্যবহার করে: একটি চিরে যাওয়ার, অন্যটি ফেটে যাওয়ার। আর কী বলা হচ্ছে, সে নিয়ে তিনটিই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sky Made Into Gateways",
          "bn": "দরজায় দরজায় খোলা আকাশ"
        },
        "p": [
          {
            "en": "Al-Qurtubi puts a different verb first. Furijat, he says, means futihat wa-shuqqat, it was opened and split. Then he gives a verse of the same kind, introducing it with wa-minhu, and from this is: wa-futihati as-sama'u fa-kanat abwaba, and the sky is opened and becomes gateways. That is 78:19, the next surah in the mushaf. His first gloss, futihat, is the very verb that verse uses. He sets the two verses side by side and leaves it there, without a further word.",
            "bn": "কুরতুবী প্রথমে রাখেন ভিন্ন একটি ক্রিয়া। তাঁর মতে ফুরিজাত মানে ফুতিহাত ওয়া শুক্কাত, খুলে দেওয়া হলো আর চিরে দেওয়া হলো। তারপর ওয়া মিনহু, অর্থাৎ 'এ রকমই হলো', বলে তিনি একই ধরনের আরেকটি আয়াত আনেন: ওয়া ফুতিহাতিস সামাউ ফাকানাত আবওয়াবা, আকাশ খুলে দেওয়া হবে আর তা হয়ে যাবে অনেক দরজা। আয়াতটি ৭৮:১৯, মুসহাফে ঠিক পরের সূরায়। তাঁর প্রথম ব্যাখ্যার শব্দ ফুতিহাত হুবহু সেই আয়াতেরই ক্রিয়া। দুই আয়াত পাশাপাশি রেখে তিনি থেমে যান, আর কিছু যোগ করেন না।"
          },
          {
            "en": "His pairing adds a second picture to the first. Split and cracked describe damage, a whole broken into pieces. Opened and made into gateways describe passage, a closed surface now holding openings. Al-Qurtubi does not choose between them; his gloss joins them with a single wa, and. This article does not set them against each other either. They are not two readings in dispute, only two sides of one event: the sky that stood closed above every head is, on that Day, opened into gateways.",
            "bn": "তাঁর এই জোড়া প্রথম ছবির পাশে আরেকটা ছবি যোগ করে। চিরে যাওয়া আর ফেটে যাওয়া বোঝায় ক্ষতি, আস্ত জিনিস টুকরো টুকরো হয়ে যাওয়া। খুলে যাওয়া আর দরজা হয়ে যাওয়া বোঝায় চলাচলের পথ, বন্ধ পর্দায় অনেক মুখ খুলে যাওয়া। কুরতুবী দুটোর একটিকে বেছে নেন না। তাঁর ব্যাখ্যায় দুটোই একটি 'ওয়া', মানে 'আর' দিয়ে জোড়া। এ লেখাও দুটোকে মুখোমুখি দাঁড় করায় না। এ দুটি পরস্পরবিরোধী মত নয়, একই ঘটনার দুই দিক। প্রতিটি মাথার ওপর যে আকাশ বন্ধ হয়ে ছিল, সেদিন তা খুলে গিয়ে হয়ে যাবে অনেক দরজা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sagging Sides, Weakened Edges",
          "bn": "ঝুলে পড়া পাশ, দুর্বল কিনারা"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the fullest picture, and he gives it in four short clauses: infatarat, wa-nshaqqat, wa-tadallat arja'uha, wa-wahat atrafuha. It broke apart, and it split, and its sides hung down, and its edges grew weak. The abridged English rendering of his work keeps all four: it is cleft asunder, becomes split, its sides fall and its edges become weak. He cites nobody for this, and it is the only comment on 77:9 in his tafsir. The next line already turns to the mountains of 77:10.",
            "bn": "সবচেয়ে পূর্ণ ছবিটা দেন ইবন কাসীর, আর দেন চারটি ছোট বাক্যাংশে: ইনফাতারাত, ওয়ানশাক্কাত, ওয়া তাদাল্লাত আরজাউহা, ওয়া ওয়াহাত আতরাফুহা। আকাশ ফেটে গেল, চিরে গেল, তার পাশগুলো নিচে ঝুলে পড়ল, আর তার কিনারাগুলো দুর্বল হয়ে গেল। তাঁর গ্রন্থের সংক্ষিপ্ত ইংরেজি রূপেও চারটিই আছে: আকাশ বিদীর্ণ হয়, চিরে যায়, তার পাশগুলো খসে পড়ে আর কিনারাগুলো দুর্বল হয়ে যায়। এর জন্য তিনি কারও উদ্ধৃতি দেননি। ৭৭:৯ আয়াতে তাঁর তাফসীরে এটুকুই আছে। পরের লাইনেই তিনি চলে যান ৭৭:১০ আয়াতের পাহাড়গুলোর কথায়।"
          },
          {
            "en": "The four clauses move in a direction. The first two name a break, a line running through the whole. The last two name what happens to the structure once it is broken: the sides no longer hold their place and droop downward, and the edges lose their strength. At-Tabari and al-Baghawi describe the moment of splitting; Ibn Kathir also describes what the sky looks like after it. The result is not a sky that vanishes cleanly, but a sky that is torn, slackened and weakened, still there and no longer whole.",
            "bn": "চারটি বাক্যাংশ একটা দিকে এগোয়। প্রথম দুটি বলে ভাঙনের কথা, গোটা জিনিসের ভেতর দিয়ে চলে যাওয়া একটা চিড়। শেষ দুটি বলে, ভাঙার পর কাঠামোটার কী হয়। পাশগুলো আর নিজের জায়গায় টিকে থাকে না, নিচের দিকে ঝুলে পড়ে। কিনারাগুলো শক্তি হারায়। তাবারী আর বাগাভী বর্ণনা করেন চিরে যাওয়ার মুহূর্তটুকু। ইবন কাসীর তার পরের চেহারাটাও এঁকে দেন। ফলে যে আকাশ চোখে ভাসে, তা নিখুঁতভাবে উধাও হয়ে যাওয়া আকাশ নয়। তা ছেঁড়া, ঢিলে আর দুর্বল এক আকাশ, এখনো আছে, কিন্তু আর আস্ত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Verbs Heard in Other Surahs",
          "bn": "অন্য সূরায় শোনা ক্রিয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir does not cite any parallel verse for 77:9, so what follows is this article's observation, not his. His first two verbs are the verbs that open two later surahs. Surah 82 begins idha as-sama'u nfatarat, when the sky breaks apart, at 82:1. Surah 84 begins idha as-sama'u nshaqqat, when the sky is split, at 84:1. Both have the same shape as 77:9: idha, when, then the sky, then a single verb. In glossing furijat, Ibn Kathir reaches for exactly those two words.",
            "bn": "৭৭:৯ আয়াতের জন্য ইবন কাসীর কোনো সমার্থক আয়াত উল্লেখ করেননি। তাই নিচের কথাটা এ লেখার নিজের পর্যবেক্ষণ, তাঁর নয়। তাঁর প্রথম দুটি ক্রিয়াই পরের দুটি সূরার শুরুর ক্রিয়া। সূরা ৮২ শুরু হয় ৮২:১ আয়াত দিয়ে: ইযাস সামাউন ফাতারাত, যখন আকাশ ফেটে যাবে। সূরা ৮৪ শুরু হয় ৮৪:১ আয়াত দিয়ে: ইযাস সামাউন শাক্কাত, যখন আকাশ চিরে যাবে। দুটিরই গড়ন ৭৭:৯ আয়াতের মতো: প্রথমে ইযা, অর্থাৎ যখন, তারপর আকাশ, তারপর একটিমাত্র ক্রিয়া। ফুরিজাতের ব্যাখ্যা দিতে গিয়ে ইবন কাসীর হাত বাড়ান ঠিক এই দুটি শব্দের দিকেই।"
          },
          {
            "en": "His last two clauses have a neighbour too. In 69:16 the sky is split and on that Day it is wahiya, frail; in 69:17 the angels stand 'ala arja'iha, at its edges. Ibn Kathir's wahat, grew weak, is from the same root as wahiya, and his arja'uha, its sides, is the same word as arja'iha. Whether he had these verses in mind he does not say, and nothing here claims he did. What the comparison does show is that the Qur'an speaks of the sky's breaking in a shared vocabulary, which a reader of 77:9 can learn to hear.",
            "bn": "তাঁর শেষ দুটি বাক্যাংশেরও একটা প্রতিবেশী আছে। ৬৯:১৬ আয়াতে আকাশ চিরে যায়, আর সেদিন তা ওয়াহিয়া, দুর্বল। ৬৯:১৭ আয়াতে ফেরেশতারা থাকেন আলা আরজাইহা, তার পাশে পাশে। ইবন কাসীরের ওয়াহাত, দুর্বল হয়ে গেল, এসেছে ওয়াহিয়ার ধাতু থেকেই। আর তাঁর আরজাউহা, তার পাশগুলো, আর আরজাইহা একই শব্দ। এ আয়াতগুলো তাঁর মাথায় ছিল কি না, তিনি বলেননি। এ লেখাও তেমন দাবি করে না। তুলনাটা শুধু এটুকু দেখায় যে আকাশ ভেঙে পড়ার কথা কুরআন বলে একই ধরনের শব্দে। ৭৭:৯ আয়াতের পাঠক সেই মিল কান পেতে শুনতে শিখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened for the Folding",
          "bn": "গুটিয়ে নেওয়ার জন্য খোলা"
        },
        "p": [
          {
            "en": "One comment in the sources is not a synonym. After his gloss, al-Qurtubi adds a report: ad-Dahhak narrated from Ibn 'Abbas (RA) that he said, furijat lit-tayy, it was opened for the folding. Al-Qurtubi gives it in that one line, with no comment and no grading, and none of the other texts consulted for this verse repeats it or explains it. It is recorded here as his report and left as he left it. This article builds nothing further on it.",
            "bn": "উৎসগুলোর একটি মন্তব্য নিছক সমার্থক শব্দ নয়। নিজের ব্যাখ্যার পর কুরতুবী একটি বর্ণনা যোগ করেন: দাহহাক বর্ণনা করেছেন ইবন আব্বাস (রাঃ) থেকে, তিনি বলেছেন, ফুরিজাত লিত তাই, গুটিয়ে নেওয়ার জন্য খোলা হলো। কুরতুবী এটি দেন ওই এক লাইনেই, কোনো মন্তব্য বা মান নির্ণয় ছাড়া। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীর কথাটি আবার বলেনি, ব্যাখ্যাও করেনি। তাই এখানে এটি তাঁর বর্ণনা হিসেবেই রাখা হলো, তিনি যেভাবে রেখেছেন সেভাবে। এর ওপর এ লেখা আর কিছু দাঁড় করায় না।"
          },
          {
            "en": "Ibn Kathir does give a verse about the heavens in this group, though not on 77:9. Explaining 77:12 and 77:13, the Day for which all this is postponed, he quotes 14:47 and 14:48: think not that Allah will fail His promise to His messengers, on the Day when the earth is changed into another earth, and the heavens too, and they come forth before Allah, the One, the Irresistible. The sky's splitting in 77:9 is one sign of that Day; 14:48, in the place Ibn Kathir cites it, names the heavens among what is changed.",
            "bn": "এই অংশে ইবন কাসীর আকাশ নিয়ে একটি আয়াত ঠিকই আনেন, তবে ৭৭:৯ আয়াতে নয়। ৭৭:১২ আর ৭৭:১৩ আয়াতে, যে দিনের জন্য এসব স্থগিত রাখা হয়েছে তার ব্যাখ্যায়, তিনি উদ্ধৃত করেন ১৪:৪৭ ও ১৪:৪৮: মনে কোরো না আল্লাহ তাঁর রাসূলদের দেওয়া ওয়াদা ভঙ্গ করবেন। সেদিন এই পৃথিবী বদলে হবে অন্য পৃথিবী, আসমানগুলোও। আর সবাই হাজির হবে এক ও প্রবল পরাক্রান্ত আল্লাহর সামনে। ৭৭:৯ আয়াতে আকাশ বিদীর্ণ হওয়া সেই দিনের একটি আলামত। আর ইবন কাসীর যেখানে ১৪:৪৮ আনেন, সেখানে ওই আয়াত যা বদলে যাবে তার মধ্যে আসমানের নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Little the Texts Say",
          "bn": "উৎসগুলো কত কম বলে"
        },
        "p": [
          {
            "en": "It is worth being plain about how little the sources say. At-Tabari gives one sentence, al-Baghawi one word, Ibn Kathir one line in Arabic, and Ma'arif al-Qur'an only counts the event as second. As-Sa'di has no comment at all: his text on 77:8 ends with the stars, and his text on 77:10 begins with the mountains. None of the commentaries consulted attaches a sound hadith to this verse, and none names an occasion of revelation for it. The narrations Ibn Kathir gives about the surah as a whole are not attached to this verse.",
            "bn": "উৎসগুলো কত কম বলে, সেটা খোলাখুলি স্বীকার করা ভালো। তাবারী দেন একটি বাক্য, বাগাভী একটি শব্দ, ইবন কাসীর আরবিতে একটি লাইন। মাআরিফুল কুরআন ঘটনাটিকে শুধু দ্বিতীয় বলে গোনে। সা'দীর কোনো মন্তব্যই নেই। ৭৭:৮ আয়াতে তাঁর লেখা শেষ হয় তারাদের কথায়, আর ৭৭:১০ আয়াতে শুরু হয় পাহাড়ের কথা দিয়ে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, নাজিলের কোনো উপলক্ষও বলেনি। পুরো সূরা নিয়ে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "The brevity is itself instructive. The commentators restate the word and move on, because the verse does not ask to be decoded. It does not say how the sky will split, what force will split it, or when. This article will not supply those answers either, whether from speculation about the physical universe or from any attempt to set a date. The Qur'an gives a sign, and the classical commentators explain the sign's words. Anything beyond that would be a claim about the unseen that none of these sources makes.",
            "bn": "এই সংক্ষিপ্ততা নিজেই কিছু শেখায়। তাফসীরকারেরা শব্দটা নতুন করে বলে এগিয়ে যান, কারণ আয়াতটি কোনো ধাঁধা নয় যার জট খুলতে হবে। আকাশ কীভাবে চিরবে, কোন শক্তিতে চিরবে, কখন চিরবে, আয়াত তা বলে না। এ লেখাও সে উত্তর জোগাবে না। বস্তুজগৎ নিয়ে অনুমান থেকেও না, তারিখ ঠিক করার চেষ্টা থেকেও না। কুরআন দেয় একটা আলামত, আর প্রাচীন তাফসীরকারেরা সেই আলামতের শব্দগুলো বুঝিয়ে দেন। এর বাইরে যা কিছু, তা হবে গায়েব সম্পর্কে এমন দাবি, যা এ উৎসগুলোর কেউ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Before the Woe",
          "bn": "দুর্ভোগের আগে আলামত"
        },
        "p": [
          {
            "en": "The verse does not stand alone. It is part of the answer to 77:7, what you are promised will surely occur, which Ibn Kathir and Ma'arif al-Qur'an both name as the subject of the surah's oaths. After the sky come the mountains in 77:10 and the messengers in 77:11, and then the question and answer of 77:12 and 77:13 name the Day of Decision. Those verses have their own entries. Here the point is only that the sky's splitting is not a spectacle told for itself; it marks the arrival of a promise.",
            "bn": "আয়াতটি একা দাঁড়িয়ে নেই। এটি ৭৭:৭ আয়াতের জবাবের অংশ: তোমাদের যে ওয়াদা দেওয়া হয়েছে, তা ঘটবেই। ইবন কাসীর আর মাআরিফুল কুরআন দুজনেই এ আয়াতকে সূরার শপথগুলোর বিষয় বলে চিহ্নিত করেন। আকাশের পরে আসে ৭৭:১০ আয়াতের পাহাড় আর ৭৭:১১ আয়াতের রাসূলগণ। তারপর ৭৭:১২ ও ৭৭:১৩ আয়াতের প্রশ্ন আর উত্তর সেই ফয়সালার দিনের নাম বলে দেয়। সে আয়াতগুলোর আলোচনা আলাদা জায়গায়। এখানে কথা শুধু এটুকু: আকাশ বিদীর্ণ হওয়ার বর্ণনা নিছক দৃশ্য দেখানোর জন্য নয়। এ হলো একটা ওয়াদা এসে পৌঁছানোর চিহ্ন।"
          },
          {
            "en": "Then comes 77:15: woe, that Day, to the deniers. The Muyassar closes its paraphrase of the passage with it: great ruin on that Day for those who deny this promised Day. Ibn Kathir reads it as woe to them from Allah's punishment, which is coming. The woe speaks of what it names, those who deny on that Day, and it licenses nothing against any living person or community. It is not a label for anyone to place on others. It is a warning to whoever hears it, the reader first.",
            "bn": "তারপর আসে ৭৭:১৫: সেদিন দুর্ভোগ মিথ্যা প্রতিপন্নকারীদের জন্য। মুয়াসসার এ অংশের ব্যাখ্যা শেষ করে এ কথায়: ওয়াদা করা এই দিনকে যারা অস্বীকার করে, সেদিন তাদের জন্য মহাধ্বংস। ইবন কাসীর এর অর্থ করেন আল্লাহর আসন্ন আজাব থেকে তাদের জন্য দুর্ভোগ। এ দুর্ভোগের কথা কেবল তাদের বেলায়, যাদের কথা আয়াত বলছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এটা অন্যের গায়ে লাগিয়ে দেওয়ার কোনো তকমা নয়। এ এক সতর্কবাণী, যে শোনে তার জন্য, আর সবার আগে পাঠকের নিজের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Under a Sky Due to Open",
          "bn": "যে আকাশ খুলবে, তার নিচে"
        },
        "p": [
          {
            "en": "Of all the things a person sees in a lifetime, the sky is the thing most taken for granted. Walls crack and are mended, roofs leak and are patched, but nobody inspects the sky. It has been overhead, whole and unbroken, for every generation that ever looked up. The verse picks exactly this to say: it too will be split, its sides will hang and its edges weaken. If the widest and steadiest covering there is has an appointed end, no lesser covering a person relies on is any safer.",
            "bn": "মানুষ সারাজীবনে যা কিছু দেখে, তার মধ্যে আকাশকেই সবচেয়ে বেশি ধরে নেওয়া হয় চিরস্থায়ী বলে। দেয়ালে ফাটল ধরে, মেরামত হয়। ছাদ চুইয়ে পানি পড়ে, তালি দেওয়া হয়। কিন্তু আকাশ কেউ পরখ করে দেখে না। যত প্রজন্ম ওপরে তাকিয়েছে, সবার মাথার ওপর তা আস্ত আর অটুট। আয়াত ঠিক এটাকেই বেছে নেয়: এটাও চিরে যাবে, এর পাশগুলো ঝুলে পড়বে, কিনারা দুর্বল হবে। সবচেয়ে বিস্তৃত আর সবচেয়ে স্থির আচ্ছাদনেরও যদি নির্ধারিত শেষ থাকে, তবে মানুষ যেসব ছোট আচ্ছাদনের ওপর ভরসা করে, সেগুলো এর চেয়ে নিরাপদ নয়।"
          },
          {
            "en": "Wealth, a household, good health, a settled routine: none of these is worthless, and none was ever the shelter that cannot fail. The only shelter the surah points to is readiness for the promised Day. The verse gives no date, and the commentators add none. What it gives instead is a reason to act now, while the sky still stands whole overhead. Tonight, if it is clear, look up at it once with this verse in mind, and then ask what has to be put right before it opens.",
            "bn": "সম্পদ, পরিবার, সুস্বাস্থ্য, গোছানো দিনযাপন, এগুলোর কোনোটিই মূল্যহীন নয়। আবার কোনোটিই এমন আশ্রয় নয়, যা কখনো ভাঙবে না। সূরাটি যে আশ্রয়ের দিকে ইশারা করে, তা হলো ওয়াদা করা দিনের জন্য প্রস্তুত থাকা। আয়াত কোনো তারিখ দেয় না, তাফসীরকারেরাও দেন না। তার বদলে আয়াত দেয় এখনই আমল করার কারণ, যতক্ষণ মাথার ওপরের আকাশ আস্ত আছে। আজ রাতে আকাশ পরিষ্কার থাকলে এ আয়াত মনে রেখে একবার ওপরে তাকান। তারপর নিজেকে জিজ্ঞেস করুন, আকাশ খোলার আগে কোন জিনিসটা ঠিক করে নিতে হবে।"
          }
        ]
      }
    ]
  },
  "77:13": {
    "sections": [
      {
        "h": {
          "en": "An Answer in Two Words",
          "bn": "দুই শব্দের জবাব"
        },
        "p": [
          {
            "en": "Li-yawmi al-fasl: for the Day of Decision. The whole verse is two Arabic words, and it is an answer. Surat al-Mursalat has just run through four conditions, each opened by wa-idha, and when: when the stars are blotted out, when the sky is split, when the mountains are blown away, and when the messengers are given their appointed time (77:8 to 77:11). Then comes a question in 77:12, for what day was it deferred? This verse replies without a verb, naming only the day.",
            "bn": "লিয়াওমিল ফাসল: চূড়ান্ত ফয়সালার দিনের জন্য। গোটা আয়াত আরবিতে মাত্র দুটি শব্দ, আর পুরোটাই একটা জবাব। সূরা আল-মুরসালাত এর ঠিক আগে চারটি অবস্থার কথা বলেছে, প্রতিটির শুরু ওয়া ইযা, অর্থাৎ যখন দিয়ে। যখন নক্ষত্রের আলো মুছে যাবে, যখন আকাশ ফেটে যাবে, যখন পাহাড় উড়িয়ে দেওয়া হবে, আর যখন রাসূলদের জন্য সময় ঠিক করে দেওয়া হবে (৭৭:৮ থেকে ৭৭:১১)। তারপর ৭৭:১২ আয়াতে প্রশ্ন: কোন দিনের জন্য একে পিছিয়ে রাখা হয়েছে? এ আয়াত জবাব দেয় কোনো ক্রিয়া ছাড়াই, শুধু দিনটির নাম বলে।"
          },
          {
            "en": "The shape matters. A question raised and answered by the same speaker is not a request for information; it is a way of making the listener wait for the name. Al-Baghawi marks the turn with a single phrase: then He made it clear, and said, for the Day of Decision. As-Sa'di does the same: then He answered with His words. This article stays with the name and with the deferral it answers. The cosmic signs before it and the refrain after it belong to their own verses.",
            "bn": "গঠনটাই এখানে কথা বলে। একই বক্তা যখন প্রশ্ন তোলেন আর নিজেই জবাব দেন, তখন সেটা তথ্য জানতে চাওয়া নয়। শ্রোতাকে নামটার জন্য একটু অপেক্ষা করানোই উদ্দেশ্য। বাগাভী মোড়টা চিহ্নিত করেন এক কথায়: তারপর তিনি স্পষ্ট করে বললেন, ফয়সালার দিনের জন্য। সা'দীও একই কথা বলেন: তারপর তিনি নিজের বাণী দিয়ে জবাব দিলেন। এ লেখা শুধু নামটি নিয়ে, আর নামটি পিছিয়ে রাখার যে প্রশ্নের জবাব দেয়, সেটি নিয়ে। আগের মহাজাগতিক আলামত আর পরের ধুয়া, দুটোর আলোচনাই তাদের নিজ নিজ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Meant to Awe",
          "bn": "বিস্ময় জাগানো প্রশ্ন"
        },
        "p": [
          {
            "en": "Why ask at all? The commentators agree that 77:12 is not a real question. At-Tabari says Allah asks it to make His servants marvel at the terror and severity of that day: for what day were the messengers deferred and given their time, how immense it is and how dreadful. Al-Qurtubi glosses ujjilat as ukhkhirat, it was put back, and calls it a question of ta'zim, of magnifying the day. As-Sa'di uses three words for it: exalting, magnifying and making fearful.",
            "bn": "প্রশ্নটা করার দরকার কী? তাফসীরকারেরা একমত যে ৭৭:১২ আসলে কিছু জানতে চাওয়া নয়। তাবারী বলেন, আল্লাহ এ প্রশ্ন করেন সেই দিনের ভয়াবহতা আর কঠোরতা দেখিয়ে বান্দাদের বিস্মিত করতে। কোন দিনের জন্য রাসূলদের পিছিয়ে রাখা হলো, সময় বেঁধে দেওয়া হলো? কত বিরাট সেই দিন, কত ভয়ংকর! কুরতুবী উজ্জিলাত শব্দের অর্থ করেন উখখিরাত, পিছিয়ে দেওয়া হয়েছে। তাঁর মতে প্রশ্নটা তা'যীমের, দিনটির মহিমা বোঝানোর। সা'দী এর জন্য তিনটি শব্দ ব্যবহার করেন: মর্যাদা বাড়ানো, বড় করে দেখানো আর ভয় জাগানো।"
          },
          {
            "en": "Al-Baghawi adds the listener's side. A term was struck for gathering the messengers, he says, and so the servants were made to wonder at that day. Then 77:13 gives the name, and 77:14 asks again, and what will make you know what the Day of Decision is? Al-Qurtubi's comment there is short: He followed magnifying with more magnifying. The pattern is question, name, then a further question, so that the name arrives framed on both sides by wonder. The verse is the still point between them.",
            "bn": "বাগাভী যোগ করেন শ্রোতার দিকটা। তিনি বলেন, রাসূলদের একত্র করার জন্য একটা মেয়াদ বেঁধে দেওয়া হয়েছিল, তাই বান্দারা সেই দিনটি নিয়ে বিস্মিত হলো। তারপর ৭৭:১৩ আয়াত নামটা বলে দেয়, আর ৭৭:১৪ আবার জিজ্ঞেস করে: ফয়সালার দিন কী, তা তোমাকে কিসে জানাবে? সেখানে কুরতুবীর মন্তব্য ছোট্ট: মহিমার পরে আরও মহিমা জুড়ে দিলেন। ক্রমটা তাই এরকম: প্রশ্ন, তারপর নাম, তারপর আরেক প্রশ্ন। নামটা আসে দুই দিক থেকে বিস্ময়ে ঘেরা হয়ে। আয়াতটি সেই দুইয়ের মাঝখানের স্থির বিন্দু।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers Given Their Time",
          "bn": "রাসূলদের বেঁধে দেওয়া সময়"
        },
        "p": [
          {
            "en": "What was deferred? The subject of ujjilat is the messengers of 77:11, wa-idha al-rusulu uqqitat. At-Tabari reads it as: when the messengers are deferred to assemble at their time on the Day of Resurrection. He then gives the early glosses. Ibn 'Abbas said uqqitat means they were gathered. Mujahid said it means they were deferred. Ibrahim said they were promised. Ibn Zayd recited 5:109, the Day Allah will gather the messengers, and said their term runs to that day until they reach it.",
            "bn": "পিছিয়ে রাখা হয়েছিল কাকে? উজ্জিলাত ক্রিয়ার কর্তা ৭৭:১১ আয়াতের রাসূলগণ: ওয়া ইযার রুসুলু উক্কিতাত। তাবারী অর্থ করেন: যখন রাসূলদের কিয়ামতের দিন তাঁদের নির্ধারিত সময়ে একত্র হওয়ার জন্য পিছিয়ে রাখা হবে। তারপর তিনি আগের যুগের ব্যাখ্যাগুলো আনেন। ইবন আব্বাস (রাঃ) বলেন, উক্কিতাত মানে তাঁদের একত্র করা হলো। মুজাহিদ বলেন, পিছিয়ে রাখা হলো। ইবরাহীম বলেন, তাঁদের ওয়াদা দেওয়া হলো। ইবন যায়দ পড়েন ৫:১০৯ আয়াত, যেদিন আল্লাহ রাসূলদের একত্র করবেন। তিনি বলেন, সেই দিন পর্যন্তই তাঁদের মেয়াদ, যতক্ষণ না তাঁরা সেখানে পৌঁছান।"
          },
          {
            "en": "Al-Qurtubi sets out two views. The first: the messengers were given a time and a term for the decision and judgement between them and their nations, on the Day of Resurrection. The second, introduced with it is said: this happens in this world, the messengers being gathered to the time set for punishing those who denied them. He judges the first better, because the timing in 77:11 belongs with the blotting of stars and the scattering of mountains, which happen on that Day, and a timing before it does not fit.",
            "bn": "কুরতুবী দুটি মত তুলে ধরেন। প্রথম মত: কিয়ামতের দিন রাসূল আর তাঁদের উম্মতদের মধ্যে ফয়সালা ও বিচারের জন্য তাঁদের একটা সময় ও মেয়াদ দেওয়া হয়েছে। দ্বিতীয় মতটি তিনি আনেন 'বলা হয়' দিয়ে: ব্যাপারটা দুনিয়াতেই, যারা রাসূলদের অস্বীকার করেছিল তাদের শাস্তির জন্য ঠিক করা সময়ে রাসূলদের জমা করা হয়েছে। কুরতুবী প্রথমটিকে উত্তম বলেন। কারণ ৭৭:১১ আয়াতের সময় বেঁধে দেওয়া নক্ষত্রের আলো মুছে যাওয়া আর পাহাড় উড়ে যাওয়ার সঙ্গেই গাঁথা। সেগুলো ঘটবে সেই দিনেই, আর তার আগের কোনো সময় নির্ধারণ এখানে খাপ খায় না।"
          },
          {
            "en": "The word itself was read in more than one way. At-Tabari reports uqqitat with alif and a doubled qaf, wuqqitat with waw and a doubled qaf, and Abu Ja'far's wuqitat with a single qaf. He rules that all are known readings of one meaning, from waqt, time, the waw becoming a hamza because some Arabs find a waw with damma heavy. Ma'arif al-Qur'an cites az-Zamakhshari, through Ruh al-Ma'ani, for the sense of arriving at an appointed time, and prefers it here.",
            "bn": "শব্দটি একাধিকভাবে পড়া হয়েছে। তাবারী জানান, কেউ পড়েছেন আলিফ ও তাশদীদযুক্ত কাফ দিয়ে উক্কিতাত, কেউ ওয়াও ও তাশদীদযুক্ত কাফ দিয়ে ওয়ুক্কিতাত, আর আবু জা'ফর পড়েছেন তাশদীদ ছাড়া ওয়ুকিতাত। তাবারীর রায়: সবগুলোই পরিচিত কিরাআত, অর্থ একটাই। মূল শব্দ ওয়াকত, অর্থাৎ সময়। আরবদের কেউ কেউ পেশযুক্ত ওয়াওকে ভারী মনে করে হামযা বানিয়ে ফেলে, পার্থক্য সেখান থেকেই। মাআরিফুল কুরআন রূহুল মাআনীর সূত্রে যামাখশারীর ব্যাখ্যা আনে: নির্ধারিত সময়ে এসে পৌঁছানো। এখানে এ অর্থটিকেই বেশি মানানসই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Over Until the Hour",
          "bn": "কিয়ামত পর্যন্ত তোলা রাখা"
        },
        "p": [
          {
            "en": "Ibn Kathir names what the deferral holds back: for what day were the messengers deferred and their matter postponed, until the Hour stands. He then reads it beside 14:47 and 14:48: so never think that Allah will fail His promise to His messengers, on the Day the earth is replaced by another earth, and the heavens, and they come out before Allah, the One, the Prevailing. That, he says, is the Day of Decision, as Allah said, li-yawmi al-fasl.",
            "bn": "স্থগিত রাখা হয়েছে কী, ইবন কাসীর তা নাম ধরে বলেন: কোন দিনের জন্য রাসূলদের পিছিয়ে রাখা হলো আর তাঁদের বিষয়টা মুলতবি রাখা হলো? কিয়ামত কায়েম হওয়া পর্যন্ত। এরপর তিনি পাশে রাখেন ১৪:৪৭ ও ১৪:৪৮ আয়াত: কখনো ভেবো না আল্লাহ তাঁর রাসূলদের দেওয়া ওয়াদা ভঙ্গ করবেন। সেদিন এ পৃথিবী বদলে অন্য পৃথিবী হবে, আসমানও বদলে যাবে, আর সবাই হাজির হবে একমাত্র ও প্রবল আল্লাহর সামনে। ইবন কাসীর বলেন, এটাই ফয়সালার দিন, যেমন আল্লাহ বলেছেন: লিয়াওমিল ফাসল।"
          },
          {
            "en": "Put the two readings together and the deferral has a content. The messengers were sent, they called, and their peoples answered as they answered. In this world their case with those peoples is left open. The Muyassar puts it plainly: the messengers were given a time and a term for the decision between them and the nations. As-Sa'di says the same: deferred for the judgement between them and their nations. What the messengers carried is not closed when they die; it is held over to a day appointed for closing it.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি রাখলে বোঝা যায়, স্থগিতের ভেতরে কী আছে। রাসূলদের পাঠানো হয়েছিল, তাঁরা দাওয়াত দিয়েছেন, আর তাঁদের কওম যেভাবে সাড়া দেওয়ার দিয়েছে। দুনিয়াতে কওমের সঙ্গে তাঁদের এ মামলা খোলাই থেকে যায়। মুয়াসসার সোজা কথায় বলে: রাসূলদের জন্য একটা সময় আর মেয়াদ ঠিক করা হয়েছে, যাতে তাঁদের আর উম্মতদের মধ্যে ফয়সালা হয়। সা'দীও তাই বলেন: তাঁদের আর তাঁদের উম্মতদের মধ্যে বিচারের জন্য পিছিয়ে রাখা হয়েছে। রাসূলরা যা বয়ে এনেছিলেন, তাঁদের মৃত্যুতে তার নিষ্পত্তি হয় না। নিষ্পত্তির জন্য একটা দিন ঠিক করা আছে, সব তোলা থাকে সেই দিনের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Sorting Creatures, Settling Claims",
          "bn": "সৃষ্টিকে বাছাই, দাবির নিষ্পত্তি"
        },
        "p": [
          {
            "en": "Why call it al-fasl? The root f-s-l means to part things from each other, and from that, to decide between parties. At-Tabari gives the fullest gloss: the day on which Allah separates between His creation in judgement, so He takes for the wronged from whoever wronged him, and repays whoever did good for his good and whoever did evil for his evil. He adds that the people of interpretation said the same. Al-Baghawi reports Ibn 'Abbas: the day the Most Merciful decides between the creatures.",
            "bn": "নাম কেন আল-ফাসল? ফ-স-ল ধাতুর মূল অর্থ এক জিনিসকে আরেকটা থেকে আলাদা করা। সেখান থেকেই দুই পক্ষের মধ্যে রায় দেওয়া। তাবারীর ব্যাখ্যা সবচেয়ে বিস্তারিত: সেদিন আল্লাহ বিচারের মাধ্যমে তাঁর সৃষ্টির মধ্যে ফয়সালা করবেন। মাযলুমের পাওনা জালিমের কাছ থেকে আদায় করে দেবেন। সৎকর্মশীলকে তার সৎকাজের প্রতিদান দেবেন, আর মন্দকারীকে তার মন্দের। তাবারী যোগ করেন, তাফসীরবিদরাও এরকমই বলেছেন। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: সেদিন পরম দয়ালু সৃষ্টিজগতের মধ্যে ফয়সালা করবেন।"
          },
          {
            "en": "Qatada, in a report at-Tabari carries and al-Qurtubi repeats, puts it as a sorting: the day on which people are separated by their deeds, to the Garden and to the Fire. At-Tabari has and to the Fire; al-Qurtubi's wording has or to the Fire. So the name holds two pictures at once. One is a court, where claims between creatures are settled and every wrong is paid back. The other is a parting of ways, where each person goes, by what he did, to one of two homes.",
            "bn": "কাতাদা এটাকে দেখেন বাছাই হিসেবে। তাবারী তাঁর বর্ণনাটি এনেছেন, কুরতুবীও তা উদ্ধৃত করেছেন: সেদিন মানুষকে তাদের আমল অনুযায়ী আলাদা করা হবে, জান্নাতের দিকে আর জাহান্নামের দিকে। তাবারীর পাঠে আছে 'আর জাহান্নামের দিকে', কুরতুবীর পাঠে 'অথবা জাহান্নামের দিকে'। নামটির ভেতরে তাই একসঙ্গে দুটি ছবি। একটি আদালতের ছবি, যেখানে সৃষ্টির পরস্পরের দাবির নিষ্পত্তি হবে, প্রতিটি জুলুমের বদলা আদায় হবে। আরেকটি পথ ভাগ হয়ে যাওয়ার ছবি, যেখানে প্রত্যেকে নিজের আমল অনুযায়ী দুই ঠিকানার একটিতে যাবে।"
          },
          {
            "en": "These two are not set against each other in the sources. At-Tabari gives the judgement gloss and then cites Qatada's sorting as agreeing with it. As-Sa'di joins them in one line: between the creatures, some of them against others, and the reckoning of each of them on his own. The first half is the court of claims; the second is each person's own account. The Muyassar, glossing the group, calls it the Day of judgement and of decision between the creatures.",
            "bn": "সূত্রগুলো এ দুটিকে পরস্পরের বিপরীতে দাঁড় করায় না। তাবারী আগে বিচারের ব্যাখ্যা দেন, তারপর কাতাদার বাছাইয়ের কথাকে তারই সমর্থন হিসেবে আনেন। সা'দী দুটিকে একটি বাক্যে জোড়েন: সৃষ্টিজগতের মধ্যে, একের বিরুদ্ধে অন্যের দাবি, আর প্রত্যেকের আলাদা আলাদা হিসাব। প্রথম অংশ পরস্পরের দাবির আদালত, দ্বিতীয় অংশ প্রত্যেকের নিজের হিসাব। মুয়াসসার পুরো অংশের ব্যাখ্যায় দিনটিকে বলে সৃষ্টিজগতের মধ্যে বিচার ও ফয়সালার দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Again, Named Again",
          "bn": "আবার প্রশ্ন, আবার নাম"
        },
        "p": [
          {
            "en": "The name is no sooner given than it is questioned. In 77:14, wa-ma adraka ma yawmu al-fasl, at-Tabari hears Allah addressing His Prophet Muhammad ﷺ: and what has made you know, O Muhammad, what the Day of Decision is, magnifying its matter and the severity of its terror. He cites Qatada: a magnifying of that day. The Muyassar addresses the line instead to you, O human being: what will make you know what the Day of Decision is, its severity and its terror?",
            "bn": "নামটা বলার সঙ্গে সঙ্গেই আবার প্রশ্ন ওঠে। ৭৭:১৪ আয়াতে, ওয়ামা আদরাকা মা ইয়াওমুল ফাসল, তাবারী শোনেন নবী মুহাম্মাদ ﷺ-কে আল্লাহর সম্বোধন: হে মুহাম্মাদ, ফয়সালার দিন কী, তা তোমাকে কিসে জানাল? এতে দিনটির গুরুত্ব আর তার ভয়াবহতার তীব্রতা বড় করে দেখানো হয়েছে। তিনি কাতাদার কথা আনেন: সেই দিনের মহিমা বোঝানো। মুয়াসসার সম্বোধনটা ধরে ভিন্নভাবে: হে মানুষ, ফয়সালার দিন কী, তার কঠোরতা আর ভয়াবহতা কেমন, তা তোমাকে কিসে জানাবে?"
          },
          {
            "en": "So the sources differ on who is first addressed: at-Tabari names the Prophet ﷺ, and the Muyassar names the human being. Both readings leave the same weight on the listener, since what is beyond the Messenger's knowing until it is told is beyond everyone's. The surah does not leave the name there. In 77:38 it returns as a statement on the day itself: this is the Day of Decision; We have gathered you and the former peoples. The deferral of 77:12 ends in that gathering.",
            "bn": "অর্থাৎ প্রথম সম্বোধন কার প্রতি, তা নিয়ে সূত্রগুলো আলাদা কথা বলে। তাবারী বলেন নবী ﷺ-এর কথা, মুয়াসসার বলে মানুষের কথা। দুই ব্যাখ্যাতেই শ্রোতার উপর ভার একই থাকে। রাসূলও যা না বলে দেওয়া পর্যন্ত জানেন না, তা অন্য কারও জানার বাইরে তো আরও বেশি। সূরাটি নামটাকে এখানেই ছেড়ে দেয় না। ৭৭:৩৮ আয়াতে সেটা ফিরে আসে সেদিনের ঘোষণা হয়ে: এটাই ফয়সালার দিন, আমি তোমাদেরকে আর আগের লোকেদের একত্র করেছি। ৭৭:১২ আয়াতের স্থগিত শেষ হয় এই সমাবেশে।"
          },
          {
            "en": "Between those two points the surah sets its refrain for the first time, in 77:15: woe that day to the deniers. The Muyassar, closing its gloss on this passage, reads the woe as great ruin on that day for those who deny this promised day. The deniers there are named by what they deny, which is the very day this verse names. What the woe consists of is left as the verse gives it here; the refrain recurs through the surah and is treated where it stands.",
            "bn": "এ দুইয়ের মাঝে সূরাটি প্রথমবারের মতো তার ধুয়া বসায়, ৭৭:১৫ আয়াতে: সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। মুয়াসসার এ অংশের ব্যাখ্যা শেষ করে এভাবে: এই প্রতিশ্রুত দিনকে যারা অস্বীকার করে, সেদিন তাদের জন্য মহা ধ্বংস। সেখানে মিথ্যারোপকারীদের পরিচয় তারা কী অস্বীকার করে তা দিয়ে, আর সেটা ঠিক সেই দিন, যার নাম এ আয়াত বলছে। দুর্ভোগটা কী, এখানে তা আয়াতের ভাষাতেই রেখে দেওয়া হলো। ধুয়াটি সূরাজুড়ে বারবার ফিরে আসে, আর প্রতিটি জায়গায় তার আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Left Unclaimed Here",
          "bn": "যে বর্ণনা এখানে আনা হলো না"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a sound hadith to it with a collection and a grading. Al-Qurtubi quotes one narration about people waiting for the decision, introduced only with in the hadith, and names no collection; it could not be confirmed, so it is not reproduced. A report that woe in the refrain is a valley in Jahannam is also left out, since no source consulted here carries it. No occasion of revelation is given for the verse in these texts.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই সংকলন ও মানসহ কোনো সহীহ হাদিস এর সঙ্গে যুক্ত করেনি। কুরতুবী ফয়সালার অপেক্ষায় থাকা মানুষদের নিয়ে একটি বর্ণনা আনেন শুধু 'হাদিসে আছে' বলে, কোনো সংকলনের নাম দেন না। সেটা যাচাই করা যায়নি, তাই এখানে আনা হলো না। ধুয়ার ওয়াইল শব্দটি জাহান্নামের একটি উপত্যকা, এমন বর্ণনাও বাদ রাখা হলো, কারণ এখানে দেখা কোনো সূত্রে তা নেই। এসব সূত্রে আয়াতটির কোনো শানে নুযূলও উল্লেখ নেই।"
          },
          {
            "en": "One thing must be said plainly. The deniers of 77:15 and the former peoples of 77:16 are described as the text describes them, as those who deny the promised day, and the decision on them belongs to Allah on that day. The verse licenses nothing against any living person or community. It names a day on which Allah decides, and that is the point: the judging is His, and it is deferred to Him. No reader is made a judge of anyone by reading it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। ৭৭:১৫ আয়াতের মিথ্যারোপকারী আর ৭৭:১৬ আয়াতের আগেকার লোকেদের কথা আয়াত যেভাবে বলেছে, সেভাবেই এসেছে: তারা প্রতিশ্রুত দিনকে অস্বীকার করেছে। তাদের ব্যাপারে ফয়সালা সেদিন আল্লাহর হাতে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতটি এমন এক দিনের নাম বলে, যেদিন আল্লাহ ফয়সালা করবেন। মূল কথা এটাই: বিচার তাঁর, আর তা তাঁর কাছেই তোলা রাখা হয়েছে। এ আয়াত পড়ে কোনো পাঠক কারও বিচারক হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Before a Fixed Verdict",
          "bn": "নির্ধারিত রায়ের আগের জীবন"
        },
        "p": [
          {
            "en": "The verse teaches a way of reading delay. In 77:12 something is deferred, and the next verse says it is deferred to a named day, not cancelled. Ibn Kathir's pairing with 14:47 makes the same point from the other side: never think Allah will fail His promise. A wronged person who saw no justice in this life has not been overlooked; his claim is on the list of a day whose purpose, in at-Tabari's words, is to take for the wronged from the one who wronged him.",
            "bn": "আয়াতটি দেরিকে কীভাবে দেখতে হয়, তা শেখায়। ৭৭:১২ আয়াতে কিছু একটা পিছিয়ে রাখা হয়েছে, আর পরের আয়াত বলে, পিছিয়েছে একটা নির্দিষ্ট দিনের জন্য, বাতিল হয়নি। ইবন কাসীর ১৪:৪৭ আয়াতকে পাশে রেখে একই কথা অন্য দিক থেকে বলেন: কখনো ভেবো না আল্লাহ ওয়াদা ভঙ্গ করবেন। যে মাযলুম এ জীবনে ইনসাফ দেখেনি, তাকে কেউ ভুলে যায়নি। তার দাবি তোলা আছে এমন এক দিনের তালিকায়, যার কাজই তাবারীর ভাষায় মাযলুমের পাওনা জালিমের কাছ থেকে আদায় করা।"
          },
          {
            "en": "The same reading turns back on the reader. If claims are held over, so are the claims against me. Qatada's sorting is by deeds, and as-Sa'di's reckoning is of each person on his own, so the day that comforts the wronged also waits for whoever wronged them. There is still time on this side of it: to return what was taken, to ask pardon of the one I hurt, and to leave to the Day of Decision the verdicts I was never meant to give.",
            "bn": "একই কথা পাঠকের দিকেও ফিরে আসে। দাবিগুলো যদি তোলা থাকে, তবে আমার বিরুদ্ধে যে দাবি, সেগুলোও তোলা আছে। কাতাদার বাছাই আমল দিয়ে, আর সা'দীর হিসাব প্রত্যেকের আলাদা। তাই যে দিন মাযলুমকে সান্ত্বনা দেয়, সেই দিনই জালিমের জন্যও অপেক্ষা করে আছে। সেই দিনের এপারে এখনো সময় আছে। যা কেড়ে নিয়েছি তা ফিরিয়ে দেওয়ার, যাকে কষ্ট দিয়েছি তার কাছে মাফ চাওয়ার। আর যে রায় দেওয়ার দায়িত্ব কখনো আমার ছিল না, তা ফয়সালার দিনের হাতে ছেড়ে দেওয়ার।"
          }
        ]
      }
    ]
  },
  "77:16": {
    "sections": [
      {
        "h": {
          "en": "Three Words Over the Ruins",
          "bn": "ধ্বংসস্তূপের ওপর তিন শব্দ"
        },
        "p": [
          {
            "en": "A-lam nuhliki al-awwalin: did We not destroy the former peoples? Three Arabic words, and the surah changes its approach. Until this point it has described the Day itself: the stars put out, the mountains blown away, the messengers given their appointed time, and then the first woe in 77:15 on those who deny it. Here it turns to evidence the listener can check for himself. The verse asks about something that has already happened, so that what is promised can be weighed against what is on record.",
            "bn": "আলাম নুহলিকিল আওয়ালীন: আমি কি আগেকার লোকদের ধ্বংস করিনি? আরবিতে মাত্র তিনটি শব্দ, আর এতেই সূরার ধরন বদলে যায়। এতক্ষণ সূরা সেই দিনটির ছবি আঁকছিল। তারকারা নিভে যাবে, পাহাড় উড়ে যাবে, রাসূলদের জন্য নির্ধারিত সময় এসে পড়বে। তারপর ৭৭:১৫ আয়াতে প্রথমবার এল অস্বীকারকারীদের জন্য দুর্ভোগের ঘোষণা। এখানে এসে সূরা এমন প্রমাণের দিকে ফেরে, যা শ্রোতা নিজেই যাচাই করে দেখতে পারে। প্রশ্নটা এমন এক বিষয়ে, যা ঘটে গেছে। যাতে ভবিষ্যতের প্রতিশ্রুতিকে মেলানো যায় অতীতের নথির সঙ্গে।"
          },
          {
            "en": "The form is a question that expects the answer yes. As-Sa'di recasts it in one line: a-ma ahlakna al-mukadhdhibin as-sabiqin, did We not destroy the earlier deniers? His paraphrase adds a word the verse leaves unspoken. The former peoples are not simply those who lived earlier; they are the earlier deniers. Al-Baghawi says the same from another side: the past nations, destroyed with punishment in this world when they denied their messengers. The destruction he describes is worldly, and its cause is named.",
            "bn": "প্রশ্নটা এমন, যার উত্তর একটাই: হ্যাঁ। সা'দী একে এক লাইনে নতুন করে বলেন: আমা আহলাকনাল মুকাযযিবীনাস সাবিকীন, আমি কি আগেকার মিথ্যারোপকারীদের ধ্বংস করিনি? আয়াতে যে শব্দটা উহ্য ছিল, তাঁর ব্যাখ্যায় সেটা স্পষ্ট হয়ে ওঠে। আগেকার লোক মানে শুধু আগে যারা জন্মেছিল তারা নয়। তারা আগেকার অস্বীকারকারী। বাগাভী অন্য দিক থেকে একই কথা বলেন: অতীতের জাতিগুলো, যারা নিজেদের রাসূলদের মিথ্যা বলেছিল, তখন দুনিয়াতেই শাস্তি দিয়ে তাদের ধ্বংস করা হয়। তিনি যে ধ্বংসের কথা বলেন তা এই দুনিয়ার, আর তার কারণও তিনি নাম ধরে বলে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Nations Named First",
          "bn": "প্রথমে যাদের নাম আসে"
        },
        "p": [
          {
            "en": "At-Tabari gives them names. In his paraphrase Allah says: did We not destroy the past nations who denied My messengers and rejected My signs, the people of Nuh (AS), 'Ad and Thamud? The Muyassar gives the same three and the same cause: the earlier ones among the past nations, destroyed for denying the messengers. Ibn Kathir, citing Ibn Jarir, who is at-Tabari, keeps to the description without names: those who denied the messengers and opposed what the messengers brought them.",
            "bn": "তাবারী তাদের নাম বলে দেন। তাঁর ভাষ্যে আল্লাহ বলছেন: আমি কি সেই অতীত জাতিগুলোকে ধ্বংস করিনি, যারা আমার রাসূলদের মিথ্যা বলেছিল আর আমার আয়াতগুলো অস্বীকার করেছিল? নূহ (আঃ)-এর কওম, আদ আর সামূদ। মুয়াসসার একই তিনটি নাম দেয়, কারণও একই: অতীত জাতিগুলোর মধ্যে আগেকার যারা, রাসূলদের মিথ্যারোপের কারণে যাদের ধ্বংস করা হয়েছে। ইবন কাসীর ইবন জারীরের বরাত দেন, অর্থাৎ তাবারীর। তবে তিনি নাম না নিয়ে শুধু পরিচয়টা দেন: যারা রাসূলদের মিথ্যা বলেছিল, আর রাসূলরা যা নিয়ে এসেছিলেন তার বিরোধিতা করেছিল।"
          },
          {
            "en": "Two sources draw the circle differently. Ma'arif al-Qur'an lists 'Ad, Thamud, the people of Lut (AS) and Pharaoh, destroyed for their obstinacy. Al-Qurtubi draws it widest of all: the verse tells of the destruction of the disbelievers among the past nations from the time of Adam (AS) to Muhammad ﷺ. The core of the list is shared, and its edges differ. What none of them does is define the former peoples by date alone. Every gloss names them by what they did with their messengers.",
            "bn": "দুটি উৎস বৃত্তটা একটু অন্যভাবে আঁকে। মাআরিফুল কুরআনের তালিকায় আছে আদ, সামূদ, লূত (আঃ)-এর কওম আর ফিরআউন, যারা নিজেদের হঠকারিতার জন্য ধ্বংস হয়েছিল। কুরতুবী বৃত্তটা টানেন সবচেয়ে বড় করে। তাঁর মতে আয়াতটি আদম (আঃ)-এর সময় থেকে মুহাম্মাদ ﷺ পর্যন্ত অতীত জাতিগুলোর কাফিরদের ধ্বংসের খবর দেয়। তালিকার মূল অংশ সবার এক, পার্থক্য কেবল কিনারায়। তবে কেউই আগেকার লোকদের শুধু সময় দিয়ে চেনান না। প্রত্যেকের ব্যাখ্যায় তাদের পরিচয় তারা নিজেদের রাসূলদের সঙ্গে কী আচরণ করেছিল তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Later Ones Named Twice",
          "bn": "পরবর্তীদের দুই পরিচয়"
        },
        "p": [
          {
            "en": "Then 77:17: thumma nutbi'uhum al-akhirin, then We make the later ones follow them. At-Tabari reads the later ones as later nations of the past: those who took the same road of disbelief in Allah and His messenger, such as the people of Ibrahim (AS), the people of Lut (AS) and the people of Madyan, so that Allah destroys them as He destroyed the former ones before them. In his reading both groups lie in history, and the second simply comes after the first in time.",
            "bn": "তারপর ৭৭:১৭: সুম্মা নুতবিউহুমুল আখিরীন, অতঃপর পরবর্তীদেরও আমি তাদের পেছনে পাঠাব। তাবারীর কাছে এই পরবর্তীরাও অতীতেরই জাতি। আল্লাহ ও তাঁর রাসূলকে অস্বীকারের সেই একই পথে যারা হেঁটেছিল, যেমন ইবরাহীম (আঃ)-এর কওম, লূত (আঃ)-এর কওম আর মাদইয়ানবাসী। আগেরদের যেভাবে ধ্বংস করা হয়েছিল, এদেরও সেভাবেই ধ্বংস করা হয়। তাঁর পাঠে দুটি দলই ইতিহাসের মানুষ। দ্বিতীয় দলটা প্রথম দলের পরে এসেছে, পার্থক্য শুধু এটুকু।"
          },
          {
            "en": "Al-Baghawi reads the same words differently. The later ones are those who walk the former peoples' road in disbelief and denial, and he names them: the disbelievers of Makka, for their denial of Muhammad ﷺ. The Muyassar, glossing 77:17 and 77:18 together, says the later ones who were like them in denial and disobedience will be joined to them, and it identifies the criminals of 77:18 as the disbelievers of Makka who denied the Messenger ﷺ. On this reading the later ones are the Prophet's own first audience.",
            "bn": "বাগাভী একই শব্দ পড়েন অন্যভাবে। তাঁর মতে পরবর্তীরা হলো তারা, যারা কুফর আর মিথ্যারোপে আগেরদের পথ ধরেছে। তিনি নামও বলে দেন: মক্কার কাফিররা, যারা মুহাম্মাদ ﷺ-কে মিথ্যা বলেছিল। মুয়াসসার ৭৭:১৭ ও ৭৭:১৮ একসঙ্গে ব্যাখ্যা করে। সেখানে বলা হয়েছে, মিথ্যারোপ আর নাফরমানিতে যারা আগেরদের মতো ছিল, তাদেরও তাদের সঙ্গে মিলিয়ে দেওয়া হবে। আর ৭৭:১৮-এর অপরাধীদের মুয়াসসার চিহ্নিত করে মক্কার সেই কাফিরদের হিসেবে, যারা রাসূল ﷺ-কে মিথ্যা বলেছিল। এই পাঠে পরবর্তীরা নবী ﷺ-এর প্রথম শ্রোতারাই।"
          },
          {
            "en": "Two sources keep the description open. Ibn Kathir says only: those who resemble them. As-Sa'di says: then We make them follow by destroying whoever denied among the later ones. So the difference is real, and both sides stand: at-Tabari names past nations, while al-Baghawi and the Muyassar name the disbelievers of Makka. One small sign of how fluid the grouping is: the people of Lut (AS), whom Ma'arif al-Qur'an counts among the former peoples, appear in at-Tabari's list of the later ones.",
            "bn": "দুটি উৎস পরিচয়টা খোলা রাখে। ইবন কাসীর শুধু বলেন: যারা তাদের মতো। সা'দী বলেন: পরবর্তীদের মধ্যে যারা মিথ্যারোপ করেছে, তাদের ধ্বংস করে আমি আগেরদের পেছনে জুড়ে দিই। তাহলে মতভেদটা সত্যিকারের, আর দুই পক্ষই টিকে থাকে। তাবারী নাম দেন অতীতের জাতিগুলোর, বাগাভী ও মুয়াসসার নাম দেন মক্কার কাফিরদের। দলগুলোর সীমা যে কত নমনীয়, তার একটা ছোট নমুনাও আছে। লূত (আঃ)-এর কওমকে মাআরিফুল কুরআন রেখেছে আগেরদের তালিকায়, আর তাবারী রেখেছেন পরবর্তীদের তালিকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vowel, Two Timelines",
          "bn": "এক স্বরচিহ্নে দুই কাল"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the verb of 77:17 was read. The general body of readers read thumma nutbi'uhum with a final u, the raf', as a new sentence: then We make them follow. Al-A'raj read it with the final vowel dropped, the jazm, joined to nuhlik inside the question, as in the phrase a-lam tazurni thumma ukrimka, did you not visit me and then I honour you. On that reading, al-Qurtubi explains, the meaning is that Allah destroyed people after people, at the different times of the messengers.",
            "bn": "৭৭:১৭-এর ক্রিয়াটি কীভাবে পড়া হয়েছে, কুরতুবী তা লিখে রেখেছেন। অধিকাংশ কারী পড়েছেন সুম্মা নুতবিউহুম, শেষে পেশ দিয়ে, যাকে রাফ' বলে। তখন এটি নতুন বাক্য: তারপর আমি তাদের পেছনে পাঠাই। আ'রাজ পড়েছেন শেষের স্বর ফেলে দিয়ে, যাকে জযম বলে। তখন ক্রিয়াটি প্রশ্নের ভেতরে নুহলিক-এর সঙ্গে যুক্ত হয়ে যায়। যেমন আরবিতে বলা হয়: আলাম তাযুরনী সুম্মা উকরিমকা, তুমি কি আমার কাছে আসোনি, তারপর আমি তোমাকে সম্মান করিনি? কুরতুবী বলেন, এই পাঠে অর্থ দাঁড়ায়: রাসূলদের ভিন্ন ভিন্ন সময়ে আল্লাহ এক কওমের পর আরেক কওমকে ধ্বংস করেছেন।"
          },
          {
            "en": "He adds two further notes. The silent final letter in al-A'raj's reading may instead be only a lightening of nutbi'uhum, since several short vowels follow each other, and that lightening is also reported from al-A'raj himself. And in the reading of Ibn Mas'ud (RA) the verse runs thumma sa-nutbi'uhum, with the particle sa- that marks the future: then We shall make them follow. Al-Qurtubi reports these readings and leaves them there, beyond calling the raf' the reading of the general body.",
            "bn": "এরপর তিনি আরও দুটি কথা যোগ করেন। আ'রাজের পাঠে শেষ অক্ষরের সাকিন হয়তো জযমই নয়। পরপর কয়েকটি স্বর আসায় নুতবিউহুম উচ্চারণ হালকা করা হয়েছে মাত্র, আর এই হালকা উচ্চারণের বর্ণনাও আ'রাজ থেকেই এসেছে। আর ইবন মাসউদ (রাঃ)-এর কিরাআতে আয়াতটি সুম্মা সানুতবিউহুম। এখানে সা অব্যয়টি ভবিষ্যৎ বোঝায়: তারপর আমি অচিরেই তাদের পেছনে পাঠাব। কুরতুবী এই কিরাআতগুলো শুধু উল্লেখ করেন। রাফ'কে অধিকাংশের পাঠ বলা ছাড়া তিনি আর কোনো বিচারে যান না।"
          },
          {
            "en": "The grammar carries a real difference in time. With the raf', the question ends at 77:16 and 77:17 becomes a fresh statement about what Allah does and will do, which is how the verse is usually translated. With the jazm, both verbs stand inside the question and both look back at what has already happened. Ibn Mas'ud's sa- points plainly forward. None of the commentators ties his list of the later ones to a reading, so the readings and the identifications should be kept as two separate questions.",
            "bn": "ব্যাকরণের এই পার্থক্যে সময়ের হিসাবও বদলে যায়। রাফ' দিয়ে পড়লে প্রশ্ন শেষ হয় ৭৭:১৬-এ, আর ৭৭:১৭ হয়ে যায় আলাদা একটি ঘোষণা: আল্লাহ যা করেন এবং করবেন। আয়াতটির প্রচলিত অনুবাদ এভাবেই করা হয়। জযম দিয়ে পড়লে দুটি ক্রিয়াই প্রশ্নের ভেতরে থাকে, আর দুটিই তাকায় ঘটে যাওয়া অতীতের দিকে। ইবন মাসউদ (রাঃ)-এর সা স্পষ্টতই সামনের দিকে ইঙ্গিত করে। তবে কোনো তাফসীরকারই পরবর্তীদের পরিচয়কে কোনো কিরাআতের সঙ্গে বাঁধেননি। তাই কিরাআতের প্রশ্ন আর পরিচয়ের প্রশ্ন আলাদা করেই রাখা উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Kept With Criminals",
          "bn": "অপরাধীদের বেলায় একই রীতি"
        },
        "p": [
          {
            "en": "Then 77:18: kadhalika naf'alu bi-l-mujrimin, thus do We deal with the criminals. At-Tabari reads it as a statement of Allah's settled way. As We destroyed these for their disbelief in Me and their denial of My messengers, so is My sunna among their like of the disbelieving nations: We destroy the criminals for their crimes when they transgress and oppress. The condition in his last clause matters. The destruction he describes falls on transgression and oppression, not on a people merely for being a people.",
            "bn": "তারপর ৭৭:১৮: কাযালিকা নাফআলু বিলমুজরিমীন, অপরাধীদের সঙ্গে আমি এমনই করে থাকি। তাবারী একে পড়েন আল্লাহর স্থির নিয়মের ঘোষণা হিসেবে। আমার প্রতি কুফর আর আমার রাসূলদের মিথ্যা বলার কারণে যেভাবে এদের ধ্বংস করেছি, কাফির জাতিগুলোর মধ্যে তাদের মতো লোকদের বেলায় এটাই আমার সুন্নাত। অপরাধীরা যখন সীমা ছাড়ায় আর জুলুম করে, তখন তাদের অপরাধের জন্যই তাদের ধ্বংস করি। তাঁর শেষ শর্তটা খেয়াল করার মতো। তিনি যে ধ্বংসের কথা বলেন তা নেমে আসে সীমালঙ্ঘন আর জুলুমের ওপর, কোনো জাতি শুধু জাতি হওয়ার কারণে নয়।"
          },
          {
            "en": "As-Sa'di uses the same word, sunna. This is His way, he says, past and to come, with every criminal: their punishment is bound to come. Then he turns the verse into a question for the listener: why then do you not take a lesson from what you see and hear? The Muyassar calls what fell on the earlier nations a terrible destruction. In as-Sa'di's hands the ruins become evidence. They are there to be looked at and learned from before the same pattern reaches the one who is looking.",
            "bn": "সা'দীও একই শব্দ ব্যবহার করেন: সুন্নাত। তিনি বলেন, আগে ও পরে প্রত্যেক অপরাধীর বেলায় এটাই তাঁর নিয়ম, তাদের শাস্তি আসবেই। তারপর আয়াতটিকে তিনি শ্রোতার দিকে প্রশ্ন বানিয়ে ঘুরিয়ে দেন: তাহলে যা দেখছ আর শুনছ, তা থেকে শিক্ষা নাও না কেন? আগের জাতিগুলোর ওপর যা নেমেছিল, মুয়াসসার তাকে বলে ভয়াবহ ধ্বংস। সা'দীর ব্যাখ্যায় সেই ধ্বংসাবশেষ হয়ে ওঠে প্রমাণ। তা পড়ে আছে দেখার জন্য, শেখার জন্য। যে দেখছে, একই নিয়ম তার কাছে পৌঁছানোর আগেই।"
          },
          {
            "en": "Al-Qurtubi applies the verse to its first audience: as We did with those before, We do with the polytheists of Quraysh, either by the sword or by destruction. He takes the kaf of kadhalika as a likeness: like that destruction, We do it with every polytheist. Then he records two views on what the verse threatens. Some said it is a dreadful portrayal of their destruction in this world, to be taken as a lesson; others said it is a report of their punishment in the Hereafter. He leaves both standing.",
            "bn": "কুরতুবী আয়াতটিকে প্রয়োগ করেন এর প্রথম শ্রোতাদের ওপর। আগেরদের সঙ্গে যা করেছি, কুরাইশের মুশরিকদের সঙ্গেও তাই করি, হয় তলোয়ারে, নয়তো ধ্বংস দিয়ে। কাযালিকা-র কাফ অক্ষরকে তিনি সাদৃশ্য অর্থে নেন: সেই ধ্বংসের মতোই ধ্বংস আমি প্রত্যেক মুশরিকের বেলায় ঘটাই। এরপর আয়াতের হুমকি নিয়ে তিনি দুটি মত উল্লেখ করেন। কেউ বলেছেন, দুনিয়াতে তাদের ধ্বংসের ভয়াবহতা তুলে ধরা হয়েছে, যাতে মানুষ শিক্ষা নেয়। কেউ বলেছেন, এটা আখিরাতে তাদের শাস্তির খবর। তিনি দুটি মতই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Woe Said Again",
          "bn": "দুর্ভোগের কথা আবার"
        },
        "p": [
          {
            "en": "Then 77:19 repeats, word for word, the line of 77:15: wayl yawma'idhin li-l-mukadhdhibin, woe that Day to the deniers. What the first refrain means is not retold here. What this passage adds is a reason for saying it again. Al-Qurtubi, on 77:19, explains the repetition across the surah: Allah divides the woe among the deniers according to their denial, since each thing a person denies carries its own punishment, and some denials are graver than others, being uglier and a greater rejection of Allah.",
            "bn": "তারপর ৭৭:১৯ হুবহু ফিরিয়ে আনে ৭৭:১৫-এর লাইনটি: ওয়াইলুঁ ইয়াওমাইযিল লিলমুকাযযিবীন, সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। প্রথমবারের এই ধুয়ার অর্থ এখানে আবার বলা হচ্ছে না। এখানে নতুন যা আছে, তা হলো কথাটা আবার বলার কারণ। কুরতুবী ৭৭:১৯-এর আলোচনায় পুরো সূরায় এই পুনরাবৃত্তির ব্যাখ্যা দেন। আল্লাহ দুর্ভোগ ভাগ করে দেন অস্বীকারকারীদের মধ্যে, যার অস্বীকার যতটা, সেই অনুপাতে। কারণ মানুষ যা যা অস্বীকার করে, তার প্রতিটির আলাদা শাস্তি আছে। আর কোনো কোনো অস্বীকার অন্যগুলোর চেয়ে গুরুতর, কারণ তা আরও কদর্য, আল্লাহর কথা ফিরিয়ে দেওয়ায় আরও বড়।"
          },
          {
            "en": "He ties this to 78:26, jaza'an wifaqa, a recompense that fits. The woe, on his account, is measured to the denial. At-Tabari, on 77:19, names what is being denied at this point: Allah's reports given in these verses, and His power over whatever He wills. As-Sa'di adds the aggravating fact: they deny after having seen clear signs, punishments and examples. Placed straight after the ruins of 77:16 and 77:17, the refrain falls on people who were shown the evidence and denied it anyway.",
            "bn": "এর সঙ্গে তিনি জুড়ে দেন ৭৮:২৬: জাযাআঁও ওয়িফাকা, যথাযথ প্রতিফল। তাঁর ব্যাখ্যায় দুর্ভোগ মাপা হয় অস্বীকারের মাপে। তাবারী ৭৭:১৯-এর আলোচনায় বলে দেন, এখানে কী অস্বীকার করা হচ্ছে: এই আয়াতগুলোতে আল্লাহ যে খবর দিয়েছেন সেগুলো, আর তিনি যা চান তা করার ক্ষমতা। সা'দী যোগ করেন অপরাধকে আরও ভারী করে তোলা কথাটি। তারা অস্বীকার করে স্পষ্ট নিদর্শন, শাস্তি আর দৃষ্টান্ত দেখার পরেও। ৭৭:১৬ ও ৭৭:১৭-এর ধ্বংসাবশেষের ঠিক পরে বসায় এই ধুয়া গিয়ে পড়ে তাদের ওপর, যাদের প্রমাণ দেখানো হয়েছিল, তবু তারা অস্বীকার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports and a Plain Limit",
          "bn": "বর্ণনা আর স্পষ্ট সীমা"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a sound hadith to 77:16, and none gives an occasion of revelation for it. On 77:19, al-Qurtubi relays a report raised to the Prophet ﷺ about the word wayl, introduced only with it is narrated; he names no collection and gives no grading, so it is mentioned here and nothing is built on it. The surah's verses are enough for the point this passage makes, and the commentators quoted above all argue from those verses, not from a narration.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৭৭:১৬-এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, আর কোনোটিই এর নাযিলের প্রেক্ষাপট দেয়নি। ৭৭:১৯-এর আলোচনায় কুরতুবী ওয়াইল শব্দটি নিয়ে নবী ﷺ-এর দিকে সম্বন্ধিত একটি বর্ণনা আনেন, শুধু 'বর্ণিত আছে' বলে। তিনি কোনো হাদীসগ্রন্থের নাম বলেননি, মানও জানাননি। তাই এখানে কেবল এর উল্লেখ রইল, এর ওপর কিছু দাঁড় করানো হয়নি। এ অংশের বক্তব্যের জন্য সূরার আয়াতগুলোই যথেষ্ট। ওপরে যাঁদের কথা এসেছে, তাঁরা সবাই যুক্তি দিয়েছেন আয়াত থেকেই, কোনো বর্ণনা থেকে নয়।"
          },
          {
            "en": "This needs saying plainly. The verses describe the former and the later deniers as the text describes them, and the names the commentators give belong to history: the people of Nuh (AS), 'Ad and Thamud, the people of Ibrahim (AS), of Lut (AS) and of Madyan, and the disbelievers of Makka in the Prophet's time. The verse licenses nothing against any living person or community. It names no people of today as the later ones, and it makes no reader a judge of which disaster is a punishment or whom Allah will destroy.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আগের ও পরের অস্বীকারকারীদের আয়াতগুলো যেভাবে বর্ণনা করেছে, তারা ঠিক সেভাবেই। তাফসীরকারেরা যে নামগুলো দিয়েছেন, সবই ইতিহাসের: নূহ (আঃ)-এর কওম, আদ ও সামূদ, ইবরাহীম (আঃ)-এর কওম, লূত (আঃ)-এর কওম ও মাদইয়ানবাসী, আর নবী ﷺ-এর যুগের মক্কার কাফিররা। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। বর্তমানের কোনো জাতিকে এটি পরবর্তীদের দলে ফেলে না। কোন বিপর্যয় শাস্তি, কিংবা আল্লাহ কাকে ধ্বংস করবেন, তা ঠিক করার বিচারকও কোনো পাঠককে বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins Read as a Mirror",
          "bn": "ধ্বংসাবশেষে নিজের মুখ"
        },
        "p": [
          {
            "en": "What the verse asks of its listener is an answer: yes, He destroyed them. To give that answer honestly is to accept the next line too, that the same pattern runs on, and the line after it, that the pattern follows a crime and not a calendar. At-Tabari's condition, when they transgress and oppress, and as-Sa'di's question, why do you not take a lesson, both turn the verse back on the one who hears it rather than on anyone else. Neither of them asks the listener to look for the guilty elsewhere; both ask what the listener will do now that the record has been read out.",
            "bn": "আয়াতটি শ্রোতার কাছে একটা উত্তর চায়: হ্যাঁ, তিনি তাদের ধ্বংস করেছেন। এই উত্তর সৎভাবে দিলে পরের লাইনটাও মেনে নিতে হয়, যে একই নিয়ম চলতে থাকে। তার পরের লাইনটাও, যে এ নিয়ম চলে অপরাধ ধরে, পঞ্জিকা ধরে নয়। তাবারীর শর্ত, যখন তারা সীমা ছাড়ায় আর জুলুম করে, আর সা'দীর প্রশ্ন, তোমরা শিক্ষা নাও না কেন, দুটোই আয়াতটিকে ফিরিয়ে দেয় শ্রোতার নিজের দিকে, অন্য কারও দিকে নয়। দোষী খুঁজতে তাঁরা কেউই শ্রোতাকে অন্যত্র পাঠান না। দুজনেই জানতে চান, এই নথি শোনার পর শ্রোতা এখন কী করবে।"
          },
          {
            "en": "So the useful reading is personal. Stories of fallen nations can be told as entertainment, as politics, or as proof that someone else deserved what came to them. These verses tell them as a mirror. The question for the reader is not which people today resemble 'Ad or Thamud. It is where denial, transgression and the refusal to learn might already have a place in the reader's own life, and what to change while the Day of Decision is still ahead and the door to repentance is open.",
            "bn": "তাই কাজের পাঠ হলো নিজের দিকে তাকানো। ধ্বংস হয়ে যাওয়া জাতির কাহিনি বলা যায় বিনোদন হিসেবে, রাজনীতি হিসেবে, কিংবা অন্যরা যা পেয়েছে তা তাদের প্রাপ্য ছিল, এর প্রমাণ হিসেবে। এই আয়াতগুলো সেই কাহিনি বলে আয়না হিসেবে। পাঠকের প্রশ্ন এটা নয় যে আজ কোন জাতি আদ বা সামূদের মতো। প্রশ্ন হলো, অস্বীকার, সীমালঙ্ঘন আর শিক্ষা নিতে না চাওয়া হয়তো নিজের জীবনেই কোথাও জায়গা করে নিয়েছে। ফয়সালার দিন এখনো সামনে, তওবার দরজাও খোলা। তাই এখনই ভেবে দেখার সময়, কী বদলাতে হবে।"
          }
        ]
      }
    ]
  },
  "77:20": {
    "sections": [
      {
        "h": {
          "en": "Turning From Ruins to Origins",
          "bn": "ধ্বংসস্তূপ থেকে নিজের শুরুতে"
        },
        "p": [
          {
            "en": "Alam nakhluqkum min ma'in mahin: did We not create you from a water held cheap? Five Arabic words, and the address turns. The verses just before it look outward and backward, to the former peoples destroyed in 77:16 and the later ones made to follow them in 77:17. This verse looks at the listener himself. Ibn Kathir marks the turn in one clause: Allah then speaks, reminding His creatures of His favour upon them, and arguing for the second creation from the first.",
            "bn": "আলাম নাখলুক্কুম মিম মা-ইম মাহীন: আমি কি তোমাদেরকে নগণ্য পানি থেকে সৃষ্টি করিনি? আরবিতে মাত্র পাঁচটি শব্দ, আর এখানেই কথার মুখ ঘুরে যায়। আগের আয়াতগুলোর চোখ ছিল বাইরে আর অতীতে। ৭৭:১৬ আয়াতে ধ্বংস হয়ে যাওয়া আগেকার জাতিগুলো, ৭৭:১৭ আয়াতে তাদের পেছনে পরের লোকেরা। এ আয়াত তাকায় শ্রোতার নিজের দিকে। ইবন কাসীর এই মোড়টা একটিমাত্র বাক্যে ধরিয়ে দেন। তাঁর ভাষায়, এরপর আল্লাহ সৃষ্টিকে নিজের অনুগ্রহের কথা মনে করিয়ে দেন, আর প্রথম সৃষ্টি দিয়ে দ্বিতীয়বার সৃষ্টির পক্ষে দলিল দেন।"
          },
          {
            "en": "The surah asks its listener three such questions, each opening with alam: did We not destroy the former peoples (77:16), did We not create you (77:20), have We not made the earth a container (77:25). The first points to history, the second to the body, the third to the ground underfoot. The text answers none of them aloud. The commentators show the expected answer by how they paraphrase. As-Sa'di recasts it as a-ma khalaqnakum, have We not created you; the Muyassar keeps one question running across four verses, to the end of 77:23.",
            "bn": "সূরাটি শ্রোতাকে এমন তিনটি প্রশ্ন করে, প্রতিটির শুরু আলাম দিয়ে। আমি কি আগেকার লোকদের ধ্বংস করিনি (৭৭:১৬)? আমি কি তোমাদের সৃষ্টি করিনি (৭৭:২০)? আমি কি পৃথিবীকে ধারণকারী বানাইনি (৭৭:২৫)? প্রথমটি দেখায় ইতিহাস, দ্বিতীয়টি নিজের শরীর, তৃতীয়টি পায়ের নিচের মাটি। কোনোটির উত্তর আয়াতে মুখে বলা নেই। প্রত্যাশিত উত্তরটা বোঝা যায় তাফসীরকারদের ব্যাখ্যার ধরন থেকে। সা'দী প্রশ্নটা নতুন করে বলেন আমা খালাকনাকুম, আমি কি তোমাদের সৃষ্টি করিনি। আর মুয়াসসার একটিমাত্র প্রশ্নকে টেনে নেয় চারটি আয়াত জুড়ে, ৭৭:২৩ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Weak, or Held Cheap?",
          "bn": "দুর্বল, নাকি তুচ্ছ?"
        },
        "p": [
          {
            "en": "What does mahin mean here? The commentators consulted for this verse answer with two words, and not all of them use both. At-Tabari glosses the phrase as min nutfa da'ifa, from a weak drop, and backs it with a chain to Ibn 'Abbas (RA): by al-mahin is meant al-da'if, the weak. Weakness is the whole of his gloss; he says nothing of lowness or contempt. Al-Baghawi gives no gloss of the adjective at all. He names the water and stops: ya'ni al-nutfa, meaning the drop.",
            "bn": "মাহীন শব্দের মানে এখানে কী? এ আয়াতের যেসব তাফসীর দেখা হয়েছে, সেগুলো উত্তর দেয় দুটি শব্দে, তবে সবাই দুটোই ব্যবহার করেন না। তাবারী ব্যাখ্যা করেন মিন নুতফাতিন দাঈফা, অর্থাৎ দুর্বল এক ফোঁটা থেকে। সঙ্গে সনদসহ ইবন আব্বাস (রাঃ)-এর কথা আনেন: মাহীন বলতে বোঝানো হয়েছে দাঈফ, দুর্বল। তাবারীর ব্যাখ্যায় আছে শুধু দুর্বলতা। নিচুতা বা অবজ্ঞার কথা তিনি বলেন না। বাগাভী বিশেষণটির কোনো ব্যাখ্যাই দেন না। পানিটা কী, শুধু সেটুকু বলে থামেন: ইয়া'নিন নুতফা, মানে বীর্যের ফোঁটা।"
          },
          {
            "en": "Others add the second word. Al-Qurtubi has da'if haqir, weak and lowly, and also names the water as the drop. The Muyassar uses the same pair, ma' da'if haqir, and likewise calls it the nutfa. As-Sa'di leaves weakness aside and takes lowliness to its limit: fi ghayat al-haqara, at the utmost degree of lowliness. Ibn Kathir has da'if haqir as well, but he adds a qualifier that changes the weight of the second word, and the next section turns to it.",
            "bn": "অন্যরা দ্বিতীয় শব্দটাও যোগ করেন। কুরতুবী বলেন দাঈফ হাকীর, দুর্বল ও তুচ্ছ, আর তিনিও পানিটিকে নুতফা বলেই চিহ্নিত করেন। মুয়াসসার একই জোড়া শব্দ নেয়, মা-উন দাঈফুন হাকীর, এবং একেও নুতফা বলে। সা'দী দুর্বলতার কথা তোলেন না। তুচ্ছতাকে তিনি নিয়ে যান শেষ সীমায়: ফী গায়াতিল হাকারা, চরম তুচ্ছতার মধ্যে। ইবন কাসীরও বলেন দাঈফ হাকীর। তবে তিনি এর সঙ্গে একটা শর্ত জুড়ে দেন, যাতে দ্বিতীয় শব্দটির ভার বদলে যায়। পরের অংশে সেই কথা।"
          },
          {
            "en": "The renderings split along the same line. The English translation shown with the verse here gives a liquid disdained; the abridged English Ibn Kathir has a despised water, glossed as weak and despised. The Bengali shown with the verse says nagonno pani, insignificant water, which sits nearer the weakness reading. None of these is wrong, since the commentators carry both senses. What a reader should avoid is taking one English word for the whole of the Arabic, when at-Tabari and Ibn 'Abbas (RA) give only weak, and as-Sa'di gives only lowly.",
            "bn": "অনুবাদগুলোও ভাগ হয়ে যায় এই একই রেখায়। এখানে আয়াতের সঙ্গে দেওয়া ইংরেজি অনুবাদে আছে a liquid disdained, অবজ্ঞাত তরল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে a despised water, যার ব্যাখ্যা দুর্বল ও ঘৃণিত। আয়াতের সঙ্গে দেওয়া বাংলা অনুবাদ বলে নগণ্য পানি, যা দুর্বলতার অর্থের দিকেই বেশি ঝোঁকে। এর কোনোটিই ভুল নয়, কারণ তাফসীরকারদের কথায় দুটো অর্থই আছে। পাঠকের শুধু এটুকু সাবধানতা দরকার: একটি শব্দকে পুরো আরবির সমান ধরে নেবেন না। তাবারী ও ইবন আব্বাস (রাঃ) বলেন শুধু দুর্বল, আর সা'দী বলেন শুধু তুচ্ছ।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Beside His Power",
          "bn": "তাঁর কুদরতের পাশে ছোট"
        },
        "p": [
          {
            "en": "Ibn Kathir's full wording is da'if haqir bi-l-nisba ila qudrat al-Bari 'azza wa jall: weak and lowly in relation to the power of the Maker, mighty and majestic is He. The abridged English keeps the point: weak and despised in comparison to the power of the Creator. The lowliness he names is a comparison, not a verdict on the human being in himself. Set beside its Maker, the drop is next to nothing; that is the measure he gives here, and he gives no other.",
            "bn": "ইবন কাসীরের পুরো কথা হলো: দাঈফ হাকীর বিন-নিসবাতি ইলা কুদরাতিল বারী আযযা ওয়া জাল্ল। অর্থাৎ মহান স্রষ্টার কুদরতের তুলনায় দুর্বল ও তুচ্ছ। সংক্ষিপ্ত ইংরেজি সংস্করণও কথাটা রেখেছে: স্রষ্টার ক্ষমতার তুলনায় দুর্বল ও ঘৃণিত। তিনি যে তুচ্ছতার কথা বলেন, তা তুলনার কথা। মানুষ নিজে কী, তার উপর কোনো রায় নয়। যিনি বানিয়েছেন তাঁর পাশে রাখলে ফোঁটাটা প্রায় কিছুই না। এখানে মাপকাঠি তিনি এটাই দেন, অন্য কোনো মাপকাঠি দেন না।"
          },
          {
            "en": "That qualifier matters for how the verse is heard. The very next verses have Allah placing this water in a secure lodging and determining it, which is care, not scorn. Read with Ibn Kathir's comparison, mahin gives no warrant for contempt toward human origins, still less toward any human being. It asks the listener to measure himself against his Maker, and to find the distance wide enough to quiet the doubt that the same Maker could form him a second time.",
            "bn": "শ্রোতা আয়াতটা কীভাবে শুনবে, তাতে এই শর্তটার বড় ভূমিকা আছে। ঠিক পরের আয়াতগুলোতে আল্লাহ এই পানিকে রাখেন সুরক্ষিত স্থানে, তারপর তাকে নির্ধারিত রূপ দেন। এ তো যত্নের কথা, অবজ্ঞার নয়। ইবন কাসীরের তুলনার আলোয় পড়লে মাহীন শব্দ মানুষের উৎসকে ঘৃণা করার কোনো সনদ দেয় না, কোনো মানুষকে ঘৃণা করার তো নয়ই। শব্দটা বরং শ্রোতাকে বলে নিজেকে স্রষ্টার পাশে মেপে দেখতে। দূরত্বটা এত বড় যে, সেই একই স্রষ্টা তাকে আবার গড়তে পারবেন কি না, এই সন্দেহ সেখানেই থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Whom?",
          "bn": "প্রশ্নটা কার কাছে?"
        },
        "p": [
          {
            "en": "The commentators also differ on who is being asked. At-Tabari supplies the vocative ayyuha al-nas, O people, so the question goes to everyone. As-Sa'di writes ayyuha al-adamiyyun, O children of Adam, which is just as wide. The Muyassar narrows it: ya ma'shar al-kuffar, O company of disbelievers. Its reading fits the run of the passage, since the refrain in 77:19 has just named the deniers, and the question then meets those who deny the Return with the fact of their own making.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে, তা নিয়েও তাফসীরকারদের কথা আলাদা। তাবারী সম্বোধন জুড়ে দেন আইয়ুহান নাস, হে মানুষ। ফলে প্রশ্নটা সবার জন্য। সা'দী লেখেন আইয়ুহাল আদামিয়্যূন, হে আদমসন্তানেরা, এটাও সমান ব্যাপক। মুয়াসসার পরিসর ছোট করে আনে: ইয়া মা'শারাল কুফফার, হে কাফিরদের দল। এই পাঠ আয়াতের ধারার সঙ্গে মেলে। ৭৭:১৯ আয়াতের ধুয়ায় সবে মিথ্যারোপকারীদের কথা এসেছে। তারপরই প্রশ্নটা পুনরুত্থান অস্বীকারকারীদের সামনে তুলে ধরে তাদের নিজেদের সৃষ্টির কথা।"
          },
          {
            "en": "The texts consulted here do not argue the point. Each simply supplies its own vocative, and the difference is left here as it stands. On the wider reading every reader is asked; on the narrower one the reader overhears a question put to those who denied. Either way, this needs saying plainly: the verse speaks only of what it names, a question put in this passage to the deniers of its own setting. It licenses nothing against any living person or community, and gives no one leave to brand another a denier on its strength.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, সেগুলো এ নিয়ে তর্ক করে না। প্রত্যেকে শুধু নিজের সম্বোধনটা বসিয়ে দেয়। পার্থক্যটা তাই এখানে যেমন আছে তেমনই রাখা হলো। ব্যাপক পাঠে প্রশ্নটা প্রত্যেক পাঠকের কাছে। সংকীর্ণ পাঠে প্রশ্নটা অস্বীকারকারীদের উদ্দেশে, আর পাঠক পাশে দাঁড়িয়ে তা শুনছেন। যেভাবেই পড়ুন, একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এই প্রসঙ্গে, সেই সময়ের অস্বীকারকারীদের প্রতি একটি প্রশ্ন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এর জোরে কাউকে অস্বীকারকারী বলে দাগিয়ে দেওয়ারও অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Favour First, Then Proof",
          "bn": "আগে অনুগ্রহ, পরে দলিল"
        },
        "p": [
          {
            "en": "Ibn Kathir names two purposes for the question in a single clause: mumtannan 'ala khalqihi wa muhtajjan 'ala al-i'ada bi-l-bada'a. The first is a reminder of favour. Being made at all, and made from so little, is a gift the listener did nothing to earn. The second is argument: the return, al-i'ada, is proved by the beginning, al-bada'a. The abridged English puts the pair as reminding His creatures of His favour, and using the beginning of creation to support the idea of repeating it.",
            "bn": "ইবন কাসীর এক বাক্যে প্রশ্নটির দুটি উদ্দেশ্য বলেন: মুমতান্নান আলা খালকিহী ওয়া মুহতাজ্জান আলাল ই'আদাতি বিল বাদাআহ। প্রথমটি অনুগ্রহের কথা মনে করিয়ে দেওয়া। আদৌ সৃষ্টি হওয়া, তাও এত সামান্য জিনিস থেকে, এমন এক দান যা শ্রোতা নিজে কিছু করে অর্জন করেনি। দ্বিতীয়টি দলিল। ফিরিয়ে আনা, অর্থাৎ ই'আদা, প্রমাণিত হয় শুরু দিয়ে, অর্থাৎ বাদাআ দিয়ে। সংক্ষিপ্ত ইংরেজি সংস্করণ জোড়াটাকে বলে এভাবে: সৃষ্টিকে নিজের অনুগ্রহ মনে করানো, আর সৃষ্টির শুরু দিয়ে তার পুনরাবৃত্তির কথাকে সমর্থন করা।"
          },
          {
            "en": "On Ibn Kathir's reading the argument can be short, because its premise is one no listener can dispute: he exists, and he did not make himself. If the One who made him once did it from a drop the commentators call weak, a second making asks nothing greater. As-Sa'di adds a phrase about the water's course, kharaja min bayn al-sulb wa-l-tara'ib, it came out from between the backbone and the ribs. Those are the words of 86:7. He brings them in without further comment, and this article adds none.",
            "bn": "ইবন কাসীরের পাঠে যুক্তিটা ছোট হতে পারে, কারণ এর ভিত্তিটা কোনো শ্রোতা অস্বীকার করতে পারে না। সে আছে, আর নিজেকে সে নিজে বানায়নি। যিনি তাকে একবার বানিয়েছেন এমন এক ফোঁটা থেকে, যাকে তাফসীরকারেরা দুর্বল বলেন, তাঁর কাছে দ্বিতীয়বার বানানো এর চেয়ে বড় কিছু নয়। সা'দী পানিটা কোথা থেকে আসে, সে বিষয়ে একটা বাক্যাংশ যোগ করেন: খারাজা মিম বাইনিস সুলবি ওয়াত তারাইব, তা বেরিয়েছে পিঠ ও পাঁজরের মাঝখান থেকে। শব্দগুলো ৮৬:৭ আয়াতের। তিনি বাড়তি কোনো ব্যাখ্যা ছাড়াই তা আনেন, আর এ লেখাও কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spittle in an Open Palm",
          "bn": "খোলা হাতের তালুতে থুতু"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one narration to this verse, pointing back to what he wrote on Surat Ya-Sin: the hadith of Busr bin Jahhash, in which Allah says, ibn Adam, anna tu'jizuni wa qad khalaqtuka min mithli hadhih. The abridged English renders it: O son of Adam, how can you think that I am unable, and yet I created you from something like this. He quotes only that line. The full report is in Sunan Ibn Majah, number 2707, and its wording there is given whole below.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে একটি বর্ণনা জুড়ে দেন, আর তার জন্য পাঠককে ফিরিয়ে নেন সূরা ইয়াসীনের আলোচনায়। এটি বুসর ইবন জাহহাশের হাদিস, যেখানে আল্লাহ বলেন: ইবনা আদামা, আন্না তু'জিযুনী ওয়া কাদ খালাকতুকা মিন মিসলি হাযিহ। সংক্ষিপ্ত ইংরেজি সংস্করণে এর অর্থ: হে আদমসন্তান, তুমি কীভাবে ভাবো আমি অক্ষম, অথচ তোমাকে আমি এর মতো জিনিস থেকে সৃষ্টি করেছি? তিনি শুধু এই অংশটুকুই উদ্ধৃত করেন। পুরো বর্ণনাটি আছে সুনান ইবন মাজাহয়, ২৭০৭ নম্বরে। সেখানকার ভাষ্য নিচে পুরোটা দেওয়া হলো।"
          },
          {
            "en": "Busr bin Jahhash al-Qurashi narrated: \"The Prophet (ﷺ) spat in his palm then pointed to it with his index finger and said: 'Allah (SWT) says: Do you think you can escape from My punishment, O son of Adam, when I have created you from something like this? When your soul reaches here' - and (the Prophet (ﷺ)) pointed to his throat - 'You say: I give charity. But it is too late for charity?'\" (Sunan Ibn Majah 2707)",
            "bn": "বুসর ইবন জাহহাশ আল-কুরাশী বর্ণনা করেন: নবী ﷺ নিজের হাতের তালুতে থুতু ফেললেন, তারপর তর্জনী দিয়ে সেদিকে ইশারা করে বললেন: আল্লাহ বলেন, হে আদমসন্তান, তুমি কি ভাবো আমার শাস্তি থেকে পালিয়ে বাঁচতে পারবে, অথচ তোমাকে আমি এর মতো জিনিস থেকে সৃষ্টি করেছি? যখন তোমার প্রাণ এখানে এসে পৌঁছায় (এ কথা বলে নবী ﷺ নিজের গলার দিকে ইশারা করলেন), তখন তুমি বলো, আমি সদকা করছি। কিন্তু তখন সদকার সময় আর কোথায়? (সুনান ইবন মাজাহ ২৭০৭)"
          },
          {
            "en": "Ibn Majah recorded it without a grading of his own, and the text consulted for this article shows none, so none is added here. The first half, the palm and the question, is what Ibn Kathir quotes, and its fit with the verse is plain: the same small water, shown in a hand, and the same question about whether anything can escape Allah's power. The second half, which Ibn Kathir leaves unquoted here, turns to the throat and to charity offered when it is already too late.",
            "bn": "ইবন মাজাহ নিজে এর কোনো মান নির্ধারণ করেননি, আর এ লেখার জন্য যে পাঠ দেখা হয়েছে, সেখানেও কোনো মান দেওয়া নেই। তাই এখানেও কোনো মান যোগ করা হলো না। হাদিসের প্রথম অংশ, মানে হাতের তালু আর প্রশ্নটুকু, ইবন কাসীর উদ্ধৃত করেছেন। আয়াতের সঙ্গে এর মিল স্পষ্ট: সেই একই সামান্য পানি, হাতে রেখে দেখানো, আর সেই একই প্রশ্ন, আল্লাহর কুদরত এড়িয়ে কিছু কি পালাতে পারে? দ্বিতীয় অংশ ইবন কাসীর এখানে উদ্ধৃত করেননি। সেখানে কথা গলার দিকে যায়, আর সেই সদকার দিকে, যার সময় ততক্ষণে পেরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lodged, Timed and Shaped",
          "bn": "নিরাপদ আশ্রয়, নির্দিষ্ট মেয়াদ, নিখুঁত গড়ন"
        },
        "p": [
          {
            "en": "The question does not stop at the water. The next three verses carry it on: placed in a secure lodging, for a known term, then determined. The Muyassar reads all four as one sentence ending in a single question mark. In its paraphrase the water is set in a protected place, the woman's womb, until a time limited and known to Allah; then We had power over its creation, its forming and its bringing out, and excellent are We who have power. The verse at hand opens that one long question.",
            "bn": "প্রশ্নটা পানিতে এসে থেমে যায় না। পরের তিনটি আয়াত তাকে আরও এগিয়ে নেয়: সুরক্ষিত স্থানে রাখা, নির্দিষ্ট মেয়াদ পর্যন্ত, তারপর নির্ধারণ। মুয়াসসার চারটি আয়াতকে একটাই বাক্য হিসেবে পড়ে, যার শেষে একটাই প্রশ্নচিহ্ন। তার ব্যাখ্যা অনুযায়ী পানিকে রাখা হয় সুরক্ষিত জায়গায়, মানে নারীর গর্ভে, আল্লাহর জানা এক নির্দিষ্ট সময় পর্যন্ত। তারপর আল্লাহ বলেন, তাকে সৃষ্টি করা, আকৃতি দেওয়া আর বের করে আনার ক্ষমতা আমার ছিল, আর আমি কতই না উত্তম ক্ষমতাবান। আলোচ্য আয়াতটি দিয়েই সেই দীর্ঘ প্রশ্নের শুরু।"
          },
          {
            "en": "Ibn Kathir's abridged English, covering the same verses, reads differently in two places. It gives the known term as a fixed period of six to nine months, where the Muyassar says only that the time is known to Allah. And it renders faqadarna as so We did measure, and We are the best to measure, taking the word from measuring out, where the Muyassar takes it from power. Each is reported here as its source gives it. Both belong to the following verses, and this article does not settle them.",
            "bn": "একই আয়াতগুলোর আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুই জায়গায় আলাদা কথা বলে। সেখানে নির্দিষ্ট মেয়াদ মানে ৬ থেকে ৯ মাসের এক নির্ধারিত সময়, অথচ মুয়াসসার শুধু বলে, সময়টা আল্লাহর জানা। আর ফাকাদারনা শব্দকে সংস্করণটি নেয় পরিমাপ অর্থে: আমি পরিমাপ করেছি, আর আমি কতই না উত্তম পরিমাপকারী। মুয়াসসার শব্দটাকে নেয় ক্ষমতা অর্থে। দুটো পাঠই এখানে রাখা হলো, যার যার উৎস যেমন বলেছে তেমন করে। দুটোই পরের আয়াতগুলোর বিষয়, আর এ লেখা এর মীমাংসা করছে না।"
          },
          {
            "en": "Al-Qurtubi adds one remark on this verse that a reader should meet with care. He writes that the verse is a basis for those who held that the embryo is formed from the man's water alone, and that the discussion was given earlier; he does not reopen it here. Ibn Kathir's abridged text, on 77:21, speaks of the womb as where the fluid of the man and the woman settles. Both remarks are reported as theirs. This article makes no claim of its own about how a child is formed.",
            "bn": "এ আয়াতে কুরতুবী একটা মন্তব্য যোগ করেছেন, যা পাঠককে সাবধানে পড়তে হবে। তিনি লেখেন, যাঁরা বলেছেন ভ্রূণ তৈরি হয় শুধু পুরুষের পানি থেকে, এ আয়াত তাঁদের কথার একটি ভিত্তি। আর এ নিয়ে আলোচনা আগেই হয়ে গেছে, এখানে তিনি তা আবার তোলেন না। অন্যদিকে ইবন কাসীরের সংক্ষিপ্ত সংস্করণ ৭৭:২১ আয়াতের আলোচনায় গর্ভকে বলে সেই জায়গা, যেখানে পুরুষ ও নারীর পানি এসে স্থির হয়। দুটো মন্তব্যই তাঁদের নিজেদের কথা হিসেবে উল্লেখ করা হলো। সন্তান কীভাবে গঠিত হয়, সে বিষয়ে এ লেখা নিজে থেকে কোনো দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering the First Drop",
          "bn": "প্রথম ফোঁটার কথা মনে রাখা"
        },
        "p": [
          {
            "en": "What the verse asks of its listener is simple to state. It asks him to remember where he began, and to let that memory do two things at once: soften him with gratitude, since the making was a favour, and steady his certainty in the Return, since the making was also a proof. Ibn Kathir's two words, favour and argument, are the two halves of that. Someone who keeps only the first may be grateful and still doubt; someone who keeps only the second may win the argument and stay proud.",
            "bn": "আয়াতটি শ্রোতার কাছে কী চায়, তা বলা সহজ। চায় সে মনে রাখুক কোথা থেকে তার শুরু, আর সেই স্মৃতি একসঙ্গে দুটি কাজ করুক। কৃতজ্ঞতায় তাকে নরম করুক, কারণ সৃষ্টি ছিল অনুগ্রহ। আবার আখিরাতে ফেরার বিশ্বাসে তাকে দৃঢ় করুক, কারণ সেই সৃষ্টিই প্রমাণ। ইবন কাসীরের দুটি শব্দ, অনুগ্রহ আর দলিল, এরই দুই দিক। যে শুধু প্রথমটা ধরে রাখে, সে কৃতজ্ঞ হয়েও সন্দেহে থাকতে পারে। যে শুধু দ্বিতীয়টা ধরে, সে তর্কে জিতেও অহংকারী থেকে যেতে পারে।"
          },
          {
            "en": "There is a plain humility in it too. Everyone reading this began the same way, from water the commentators call weak and lowly when set beside Allah's power. No lineage, wealth or learning changes that first fact, and none of it was chosen. The verse gives no one a reason to despise anyone; it gives everyone a reason not to think too highly of himself. And the full report in Ibn Majah adds the urgency: the gesture moves from the palm to the throat, so give while there is still time.",
            "bn": "এর মধ্যে সাদামাটা এক বিনয়ের শিক্ষাও আছে। যিনি এ লেখা পড়ছেন, তাঁর শুরুও একইভাবে, এমন পানি থেকে যাকে তাফসীরকারেরা আল্লাহর কুদরতের পাশে দুর্বল ও তুচ্ছ বলেন। বংশ, সম্পদ বা বিদ্যা সেই প্রথম সত্যকে বদলায় না, আর এর কোনোটিই কেউ বেছে নেয়নি। আয়াতটি কাউকে ছোট ভাবার কারণ দেয় না। বরং প্রত্যেককে কারণ দেয় নিজেকে বড় না ভাবার। ইবন মাজাহর পুরো বর্ণনাটি এর সঙ্গে একটা তাগিদও যোগ করে: ইশারা হাতের তালু থেকে সরে যায় গলায়। তাই সময় থাকতেই দান করুন।"
          }
        ]
      }
    ]
  },
  "77:22": {
    "sections": [
      {
        "h": {
          "en": "A Lodging That Runs Out",
          "bn": "যে আশ্রয়ের মেয়াদ ফুরায়"
        },
        "p": [
          {
            "en": "Ila qadar ma'lum: for a known extent. The verse has three words and no verb of its own. The Quranic Arabic Corpus parses them as a preposition, a genitive noun, and an adjective that is a passive participle. They hang on the verse before, and We placed it in a firm lodging, and finish its sentence by naming where the lodging stops. Ila marks a limit. Whatever is placed in that secure place is placed there until something, not for good.",
            "bn": "ইলা কাদার মা'লূম: নির্দিষ্ট এক মেয়াদ পর্যন্ত। আয়াতে মাত্র তিনটি শব্দ, নিজস্ব কোনো ক্রিয়া নেই। কুরআনিক অ্যারাবিক কর্পাসের বিশ্লেষণে প্রথমটি অব্যয়, দ্বিতীয়টি বিশেষ্য, আর তৃতীয়টি বিশেষণ, যার গড়ন কর্মবাচ্যের: যা জানা হয়েছে। শব্দগুলো ঝুলে আছে আগের আয়াতের সঙ্গে: আর আমি তা রেখেছি এক সুরক্ষিত আশ্রয়ে। সে বাক্যটি শেষ হয় এখানে এসে, আশ্রয়টা কোথায় থামবে তা বলে। ইলা মানে সীমা। সুরক্ষিত জায়গায় যা রাখা হলো, তা রাখা হলো একটা সময় পর্যন্ত, চিরকালের জন্য নয়।"
          },
          {
            "en": "The article on 77:20 has already treated the weak water and the secure lodging; this one stays with the limit. The Muyassar reads 77:21 to 77:23 as one sentence and gives the limit two adjectives: until a time bounded and known to Allah, ila waqtin mahdudin wa ma'lumin 'inda Allah. The first adjective says the stay ends. The second says that someone knows when. The rest of this article follows the commentators as they ask what that ending is, and who knows it.",
            "bn": "দুর্বল পানি আর সুরক্ষিত আশ্রয়ের কথা ৭৭:২০ আয়াতের লেখায় আগেই এসেছে। এ লেখা থাকবে সীমাটাকে নিয়ে। মুয়াসসার ৭৭:২১ থেকে ৭৭:২৩ পর্যন্ত একটিমাত্র বাক্য হিসেবে পড়ে, আর সীমাটার গায়ে লাগায় দুটি বিশেষণ: আল্লাহর কাছে সীমাবদ্ধ ও জানা এক সময় পর্যন্ত। আরবিতে ইলা ওয়াকতিন মাহদূদিন ওয়া মা'লূমিন ইনদাল্লাহ। প্রথম বিশেষণ বলে, থাকাটা শেষ হবে। দ্বিতীয়টি বলে, কখন শেষ হবে তা কেউ একজন জানেন। সেই শেষটা কী, আর কে তা জানেন, তাফসীরকারেরা এ প্রশ্ন কীভাবে তোলেন, বাকি লেখা তা-ই অনুসরণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Length or a Day",
          "bn": "পুরো মেয়াদ, নাকি একটি দিন"
        },
        "p": [
          {
            "en": "The first answer reads qadar as a length of time. Ibn Kathir's Arabic gloss is one line: ila muddatin mu'ayyanatin min sittati ashhurin aw tis'ati ashhur, to a specified period, of six months or nine months. The qadar here is the whole stay, measured from its start. A small point of wording: the abridged English edition renders this as from six months to nine months, a range, while the Arabic names two figures joined by or. Both are reported as their texts give them.",
            "bn": "প্রথম উত্তরে কাদার মানে সময়ের দৈর্ঘ্য। ইবন কাসীরের আরবি ব্যাখ্যা এক লাইনের: ইলা মুদ্দাতিন মুআইয়্যানাতিন মিন সিত্তাতি আশহুরিন আও তিস'আতি আশহুর। অর্থাৎ নির্দিষ্ট এক মেয়াদ পর্যন্ত, ৬ মাস বা ৯ মাস। এখানে কাদার হলো শুরু থেকে মাপা পুরো থাকাটা। শব্দের একটা ছোট পার্থক্যও চোখে পড়ে। সংক্ষিপ্ত ইংরেজি সংস্করণ একে লিখেছে ৬ মাস থেকে ৯ মাস, যেন একটা পরিসর। আরবিতে কিন্তু দুটি সংখ্যা, মাঝে আও, মানে বা। দুটোই এখানে রাখা হলো যার যার পাঠ যেমন বলে।"
          },
          {
            "en": "The second answer reads qadar as a point in time. At-Tabari: ila waqtin ma'lumin li-khurujihi min ar-rahim 'inda Allah, to a time known to Allah for its coming out of the womb. Al-Baghawi says it in three words: wa huwa waqt al-wilada, and that is the time of birth. The Jalalayn gives the time for delivery. For these three, the known thing is not how long the stay lasts but the day on which it ends.",
            "bn": "দ্বিতীয় উত্তরে কাদার মানে সময়ের একটি বিন্দু। তাবারী বলেন: ইলা ওয়াকতিন মা'লূমিন লি-খুরূজিহী মিনার রাহিমি ইনদাল্লাহ, অর্থাৎ গর্ভ থেকে বেরিয়ে আসার এমন এক সময় পর্যন্ত, যা আল্লাহর কাছে জানা। বাগাভী বলেন তিন শব্দে: ওয়া হুয়া ওয়াকতুল বিলাদাহ, আর সেটা জন্মের সময়। এ আয়াতের জন্য পড়া জালালাইনও বলে প্রসবের সময়ের কথা। এই তিনজনের কাছে জানা বিষয়টা থাকার দৈর্ঘ্য নয়। জানা বিষয় হলো সেই দিন, যেদিন থাকাটা শেষ হয়।"
          },
          {
            "en": "The two answers sit close together, and no commentator read here calls the other wrong. A length has an end, and an end implies a length. Still they look from different places. One stands at the start of the stay and measures forward; the other stands at the door and names the hour it opens. The preposition ila carries either: up to the close of a measured span, or up to a fixed moment. This article keeps both, as the sources do.",
            "bn": "দুটি উত্তর খুব কাছাকাছি। এখানে পড়া কোনো তাফসীরকার অন্যটিকে ভুল বলেননি। দৈর্ঘ্যের একটা শেষ থাকে, আবার শেষ থাকলে দৈর্ঘ্যও থাকে। তবু দুটি উত্তর তাকায় দুই জায়গা থেকে। একটি দাঁড়িয়ে আছে থাকার শুরুতে, সেখান থেকে সামনের দিকে মাপে। অন্যটি দাঁড়িয়ে আছে দরজায়, বলে দেয় কোন মুহূর্তে দরজা খুলবে। ইলা অব্যয়টি দুটোই বহন করতে পারে: মাপা মেয়াদের শেষ পর্যন্ত, অথবা নির্দিষ্ট একটি মুহূর্ত পর্যন্ত। উৎসগুলোর মতো এ লেখাও দুটোই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Form Is Given",
          "bn": "আকৃতি পাওয়া পর্যন্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi's entry on this verse is two sentences, and the first carries a third answer. Mujahid said: ila an nusawwirahu, until We shape him. Then, without a name, he adds: wa qila, and it was said, until the time of birth. For Mujahid the limit falls inside the stay rather than at its door. The lodging in 77:21 reaches its purpose once the child has been given its form; the known measure is the point of shaping, not of leaving.",
            "bn": "এ আয়াতে কুরতুবীর আলোচনা মাত্র দুই বাক্যের, আর প্রথম বাক্যেই তৃতীয় একটি উত্তর। মুজাহিদ বলেছেন: ইলা আন নুসাওয়িরাহু, যতক্ষণ না আমি তাকে আকৃতি দিই। তারপর কারও নাম না নিয়ে কুরতুবী যোগ করেন: ওয়া কীলা, আর বলা হয়েছে, জন্মের সময় পর্যন্ত। মুজাহিদের মতে সীমাটা থাকার ভেতরেই, দরজায় নয়। ৭৭:২১ আয়াতের আশ্রয় তার উদ্দেশ্যে পৌঁছে যায় যখন শিশুটি আকৃতি পায়। জানা মাপটা তাই আকৃতি দেওয়ার মুহূর্ত, বেরিয়ে আসার নয়।"
          },
          {
            "en": "Mujahid's reading leans towards the next verse, and that is worth noticing without crossing into it. The Muyassar, explaining 77:23, speaks of Allah having power over the child's creation, its forming and its bringing out: khalqihi wa taswirihi wa ikhrajihi. Forming and bringing out are Mujahid's limit and at-Tabari's limit, named one after the other. The answers point at three stations of one stay. Whether they are rivals or parts of one picture, the sources read here do not say; al-Qurtubi lists two side by side without choosing, and this article does not choose either.",
            "bn": "মুজাহিদের পাঠ পরের আয়াতের দিকে ঝুঁকে আছে। সেদিকে পা না বাড়িয়েও কথাটা লক্ষ করার মতো। মুয়াসসার ৭৭:২৩ ব্যাখ্যা করতে গিয়ে বলে, শিশুর সৃষ্টি, তার আকৃতি দান আর তাকে বের করে আনার উপর আল্লাহর ক্ষমতা ছিল: খালকিহী ওয়া তাসবীরিহী ওয়া ইখরাজিহী। আকৃতি দান হলো মুজাহিদের সীমা, বের করে আনা তাবারীর সীমা। মুয়াসসার দুটোকে পরপর উল্লেখ করেছে। উত্তর তিনটি তাই একই থাকার তিনটি ধাপের দিকে ইঙ্গিত করে। এগুলো পরস্পরের প্রতিদ্বন্দ্বী, নাকি একই ছবির অংশ, এখানে পড়া উৎসগুলো তা বলে না। কুরতুবী দুটি পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি। এ লেখাও বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, With the Knower Unnamed",
          "bn": "জানা, কিন্তু জ্ঞাতার নাম নেই"
        },
        "p": [
          {
            "en": "Ma'lum is a passive participle: known, without saying by whom. The verse leaves the knower unnamed, and the commentators supply him. At-Tabari ends his gloss with 'inda Allah, with Allah; the Muyassar does the same. As-Sa'di adds a different shade with two words, wa waqtin muqaddar, and an appointed time. His word muqaddar comes from the same root as qadar itself, so where the others stress that the time is known, he stresses that it was set.",
            "bn": "মা'লূম শব্দের গড়ন কর্মবাচ্যের: জানা, কিন্তু কে জানেন তা বলা নেই। আয়াত জ্ঞাতার নাম নেয় না, তাফসীরকারেরা তা পূরণ করেন। তাবারী তাঁর ব্যাখ্যা শেষ করেন ইনদাল্লাহ দিয়ে, অর্থাৎ আল্লাহর কাছে। মুয়াসসারও তা-ই করে। সা'দী দুই শব্দে একটু ভিন্ন রং যোগ করেন: ওয়া ওয়াকতিন মুকাদ্দার, আর নির্ধারিত এক সময়। তাঁর মুকাদ্দার শব্দটি এসেছে কাদার শব্দের ধাতু থেকেই। অন্যরা জোর দেন সময়টা জানা হওয়ার উপর, তিনি জোর দেন সময়টা ঠিক করে রাখার উপর।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, presses the point furthest. He writes that qadar ma'lum means not only that the term is appointed and fixed, but that it is known to Allah alone. About no child, he says, can anyone know how many months, days, hours, minutes and seconds it will stay in the womb, or the exact time of its birth; Allah alone fixed a term for each child, and He alone knows it. This reading is his, reported here as his.",
            "bn": "তাফহীমুল কুরআনে মওদূদী কথাটাকে সবচেয়ে দূর পর্যন্ত টেনে নেন। তিনি লেখেন, কাদার মা'লূম মানে শুধু এই নয় যে মেয়াদটা নির্ধারিত ও স্থির। এর ভেতরে এ অর্থও আছে যে তা জানা কেবল আল্লাহর কাছে। তাঁর ভাষায়, কোনো শিশুর বেলায়ই মানুষ জানতে পারে না সে কত মাস, কত দিন, ঘণ্টা, মিনিট আর সেকেন্ড মায়ের গর্ভে থাকবে, ঠিক কখন তার জন্ম হবে। প্রতিটি শিশুর জন্য আল্লাহই একটা মেয়াদ ঠিক করেছেন, আর তিনিই কেবল তা জানেন। পাঠটি মওদূদীর, এখানে তাঁর কথা হিসেবেই রাখা হলো।"
          },
          {
            "en": "No tafsir read for this verse attaches a hadith to it. A general narration bears on the same knowledge, though it is not tied to this verse. In Sahih al-Bukhari (4697), Ibn 'Umar reports that the Messenger of Allah ﷺ said: \"The keys of Unseen are five which none knows but Allah: None knows what will happen tomorrow but Allah; none knows what is in the wombs (a male child or a female) but Allah; none knows when it will rain but Allah; none knows at what place one will die; none knows when the Hour will be established but Allah.\"",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা একই জ্ঞানের কথা বলে, যদিও তা এ আয়াতের সঙ্গে বাঁধা নয়। সহীহ বুখারীতে (৪৬৯৭) ইবন উমার (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: গায়েবের চাবি পাঁচটি, আল্লাহ ছাড়া কেউ তা জানে না। আগামীকাল কী হবে, আল্লাহ ছাড়া কেউ জানে না। গর্ভ কী কমিয়ে দেয়, আল্লাহ ছাড়া কেউ জানে না। বৃষ্টি কখন আসবে, আল্লাহ ছাড়া কেউ জানে না। কেউ জানে না কোন মাটিতে সে মারা যাবে। আর কিয়ামত কখন কায়েম হবে, আল্লাহ ছাড়া কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Six Months Come From",
          "bn": "ছয় মাসের হিসাব কোথা থেকে"
        },
        "p": [
          {
            "en": "Ibn Kathir names six months on this verse without giving his basis here. He gives it on 46:15, which says that the carrying and weaning of a child take thirty months. There he reports that Ali joined that verse to 31:14, his weaning is in two years, and to 2:233, mothers nurse their children two complete years, and drew from them that the shortest pregnancy is six months. Ibn Kathir calls it a strong and sound inference, and says Uthman and a group of Companions agreed with him.",
            "bn": "এ আয়াতে ইবন কাসীর ৬ মাসের কথা বলেন, কিন্তু ভিত্তিটা এখানে দেন না। দেন ৪৬:১৫ আয়াতে, যেখানে বলা হয়েছে, সন্তানকে গর্ভে বহন আর দুধ ছাড়ানোয় লাগে ত্রিশ মাস। সেখানে তিনি জানান, আলী (রাঃ) এ আয়াতকে মিলিয়েছিলেন ৩১:১৪ আয়াতের সঙ্গে, যেখানে আছে দুধ ছাড়ানো হয় দুই বছরে। আর মিলিয়েছিলেন ২:২৩৩ আয়াতের সঙ্গে, যেখানে মায়েরা সন্তানকে পূর্ণ দুই বছর দুধ পান করান। এ থেকে তিনি বের করেন, গর্ভের সবচেয়ে কম মেয়াদ ৬ মাস। ইবন কাসীর একে বলেন জোরালো ও সঠিক সিদ্ধান্ত, আর জানান উসমান (রাঃ) ও সাহাবীদের একটি দল এতে তাঁর সঙ্গে একমত হয়েছিলেন।"
          },
          {
            "en": "On the same verse Ibn Kathir relays, through Ibn Abi Hatim, a piece of arithmetic from Ibn Abbas. If a woman gives birth at nine months, twenty-one months of nursing suffice; at seven months, twenty-three; at six months, two full years, because Allah says the carrying and weaning are thirty months. The womb and the breast share one span between them. What one takes, the other gives back. The term of 77:22 is one part of a longer measure that the Qur'an counts as a whole.",
            "bn": "একই আয়াতে ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটা হিসাব তুলে ধরেন। নারী ৯ মাসে সন্তান প্রসব করলে একুশ মাস দুধ খাওয়ানোই যথেষ্ট। ৭ মাসে প্রসব করলে তেইশ মাস। ৬ মাসে করলে পূর্ণ দুই বছর। কারণ আল্লাহ বলেছেন, গর্ভে বহন আর দুধ ছাড়ানো মিলে ত্রিশ মাস। গর্ভ আর মায়ের বুক একটাই মেয়াদ ভাগ করে নেয়। একটা যতটুকু নেয়, অন্যটা ততটুকু ফিরিয়ে দেয়। ৭৭:২২ আয়াতের মেয়াদ তাই এক দীর্ঘ মাপের অংশ, যাকে কুরআন একসঙ্গে গোনে।"
          },
          {
            "en": "The Tanwir al-Miqbas, attributed to Ibn Abbas, leaves the figure open: until the time of its birth, after nine months or less or more. That is as far as the sources read here go. They give six and nine as the commentators' figures, and the Tanwir allows for more. This article adds no medical timeline of its own and makes no claim that any science confirms the verse. The verse's own word for the term is simply known, and that word covers every length a child is given.",
            "bn": "ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তানবীরুল মিকবাস সংখ্যাটা খোলা রাখে: ৯ মাস বা তার কম কিংবা বেশি সময় পর জন্মের সময় পর্যন্ত। এখানে পড়া উৎসগুলো এর বেশি যায় না। তাফসীরকারদের দেওয়া সংখ্যা ৬ আর ৯, আর তানবীর বেশিরও সুযোগ রাখে। এ লেখা নিজে থেকে চিকিৎসাবিজ্ঞানের কোনো সময়রেখা যোগ করে না। কোনো বিজ্ঞান আয়াতটিকে প্রমাণ করেছে, এমন দাবিও করে না। মেয়াদটার জন্য আয়াতের নিজের শব্দ শুধু একটাই: জানা। প্রতিটি শিশুকে যত দিনই দেওয়া হোক, শব্দটি সবটুকু ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pair Heard Again in al-Hijr",
          "bn": "আল-হিজরে আবার সেই জোড়া"
        },
        "p": [
          {
            "en": "The two words qadar ma'lum occur together once more in the Qur'an, in 15:21: there is not a thing but that with Us are its stores, and We do not send it down except according to a known measure. The preposition changes from ila to bi. In al-Hijr the phrase measures a supply as it comes down; in al-Mursalat it measures a stay until it ends. One phrase serves both. What comes down from the stores and a child from the womb both arrive by a measure that is already known.",
            "bn": "কাদার মা'লূম, এই শব্দজোড়া কুরআনে আরেকবার একসঙ্গে এসেছে, ১৫:২১ আয়াতে: এমন কোনো জিনিস নেই যার ভাণ্ডার আমার কাছে নেই, আর আমি তা নামাই কেবল জানা এক পরিমাণে। সেখানে অব্যয় ইলা নয়, বি। আল-হিজরে শব্দজোড়া মাপে ভাণ্ডার থেকে নেমে আসা জিনিসের পরিমাণ। আল-মুরসালাতে মাপে একটা থাকা, যতক্ষণ না তা শেষ হয়। একই কথা দুই কাজ করে। ভাণ্ডার থেকে যা নামে আর গর্ভ থেকে যে সন্তান আসে, দুটোই আসে আগে থেকে জানা এক মাপে।"
          },
          {
            "en": "Two other verses come close in thought. In 22:5, addressed to people in doubt about the Resurrection, Allah says: We settle in the wombs whom We will for a specified term, ila ajalin musamma, then We bring you out as a child. And 13:8 says Allah knows what every female carries and what the wombs fall short of and exceed, and everything with Him is by measure. On that last word, Ibn Kathir reports Qatada: by a term; He kept the provisions and terms of His creation, and set for that a known term.",
            "bn": "আরও দুটি আয়াত ভাবনায় কাছাকাছি। পুনরুত্থান নিয়ে যারা সন্দেহে আছে, তাদের উদ্দেশে ২২:৫ আয়াতে আল্লাহ বলেন: আমি যাকে ইচ্ছা করি, নির্দিষ্ট এক মেয়াদ পর্যন্ত গর্ভে রাখি, ইলা আজালিম মুসাম্মা, তারপর তোমাদের বের করে আনি শিশু হিসেবে। আর ১৩:৮ আয়াত বলে, প্রতিটি নারী কী বহন করে, গর্ভ কী কমায় আর কী বাড়ায়, আল্লাহ জানেন, আর তাঁর কাছে সবকিছু এক পরিমাণ অনুযায়ী। এই শেষ শব্দটির ব্যাখ্যায় ইবন কাসীর কাতাদার কথা আনেন: একটি মেয়াদ অনুযায়ী। আল্লাহ তাঁর সৃষ্টির রিযিক ও মেয়াদ সংরক্ষণ করেছেন, আর এর জন্য ঠিক করেছেন জানা এক মেয়াদ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root Across Two Verses",
          "bn": "দুই আয়াতে একই ধাতু"
        },
        "p": [
          {
            "en": "In the Corpus, qadar in this verse and two words in the next, faqadarna and al-qadirun, all come from the root q-d-r. The term is named, and at once He who set it speaks of having determined. How faqadarna should be read, from measuring or from power, belongs to 77:23, and the article on 77:20 has noted the two readings. Here it is enough to see the thread. The limit of 77:22 is not an accident of the body; the next breath of the passage claims it as His doing.",
            "bn": "কর্পাস অনুযায়ী এ আয়াতের কাদার, আর পরের আয়াতের দুটি শব্দ, ফাকাদারনা ও আল-কাদিরূন, তিনটিই এসেছে ক-দ-র ধাতু থেকে। মেয়াদের নাম নেওয়া হলো, আর সঙ্গে সঙ্গে যিনি তা ঠিক করেছেন তিনি বলেন, আমি নির্ধারণ করেছি। ফাকাদারনা পরিমাপ অর্থে পড়া হবে নাকি ক্ষমতা অর্থে, সে প্রশ্ন ৭৭:২৩ আয়াতের। ৭৭:২০ আয়াতের লেখায় দুটো পাঠের কথা এসেছে। এখানে সুতোটা দেখাই যথেষ্ট। ৭৭:২২ আয়াতের সীমা শরীরের কোনো আকস্মিক ঘটনা নয়। পরের বাক্যেই আল্লাহ একে নিজের কাজ বলে ঘোষণা করেন।"
          },
          {
            "en": "The Muyassar sets an address into its paraphrase of 77:20, ya ma'shar al-kuffar, O company of disbelievers, and the refrain of 77:24 follows these verses. The verse describes what the text describes: a question put to those who deny the Return. It licenses nothing against any living person or community, and it names no one. Maududi, on 77:20 to 77:24, draws from it an argument for the life after death: if Allah had the power to shape you from an insignificant drop, He is not helpless to create you again.",
            "bn": "মুয়াসসার ৭৭:২০ আয়াতের ব্যাখ্যার ভেতরে একটি সম্বোধন বসিয়ে দেয়: ইয়া মা'শারাল কুফফার, হে কাফিরদের দল। আর এ আয়াতগুলোর পরেই আসে ৭৭:২৪ আয়াতের পুনরাবৃত্ত বাক্য। আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠ বর্ণনা করে: আখিরাতে ফেরা অস্বীকারকারীদের প্রতি একটি প্রশ্ন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, কারও নামও নেয় না। মওদূদী ৭৭:২০ থেকে ৭৭:২৪ আয়াতের আলোচনায় এ থেকে আখিরাতের পক্ষে যুক্তি টানেন। তুচ্ছ এক ফোঁটা থেকে আকৃতি দিয়ে গড়ার ক্ষমতা যাঁর ছিল, তোমাদের আবার সৃষ্টি করতে তিনি অক্ষম নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Inside a Measure",
          "bn": "মাপের ভেতরে বেঁচে থাকা"
        },
        "p": [
          {
            "en": "The first lesson is about safety and its limits. The womb is the most guarded place a person will ever live in, and 77:21 calls it firm. Yet even that lodging was given until a measure. No one stayed in it by choice, and no one left it by choice. If the safest home had a term, then no home after it is meant for ever, and the heart that settles anywhere as though it will never move has misread what it was taught before it could read.",
            "bn": "প্রথম শিক্ষা নিরাপত্তা আর তার সীমা নিয়ে। মানুষ জীবনে যত জায়গায় থাকে, তার মধ্যে সবচেয়ে সুরক্ষিত মায়ের গর্ভ, আর ৭৭:২১ আয়াত একে বলে মজবুত আশ্রয়। তবু সেই আশ্রয়ও দেওয়া হয়েছিল একটা মাপ পর্যন্ত। কেউ নিজের ইচ্ছায় সেখানে থাকেনি, নিজের ইচ্ছায় বেরিয়েও আসেনি। সবচেয়ে নিরাপদ ঘরেরই যদি মেয়াদ থাকে, তাহলে পরের কোনো ঘরই চিরকালের জন্য নয়। যে মন কোথাও এমনভাবে থিতু হয় যেন আর কখনো সরতে হবে না, সে পড়তে শেখার আগে পাওয়া শিক্ষাটা ভুল পড়েছে।"
          },
          {
            "en": "The second is for those who wait. Parents counting the weeks know the commentators' figures and still do not know the day. The verse does not ask them to know it. It tells them the day is known, and by whom. That is a different kind of rest from certainty about a date: it is trust in Him who holds the date. Waiting then becomes a time for du'a and patience rather than for dread, since the hour was set before the first week was counted.",
            "bn": "দ্বিতীয় শিক্ষা অপেক্ষায় থাকা মানুষদের জন্য। যে বাবা-মা সপ্তাহ গুনছেন, তাঁরা তাফসীরকারদের দেওয়া সংখ্যাগুলো জানেন, তবু দিনটা জানেন না। আয়াত তাঁদের দিনটা জানতে বলে না। জানিয়ে দেয়, দিনটা জানা আছে, আর কার কাছে জানা। তারিখ নিশ্চিত জানার স্বস্তি এক জিনিস। যিনি তারিখটা হাতে রেখেছেন, তাঁর উপর ভরসার স্বস্তি আরেক জিনিস। অপেক্ষার সময় তখন ভয়ের সময় থাকে না, হয়ে ওঠে দুআ আর সবরের সময়। কারণ প্রথম সপ্তাহ গোনার আগেই মুহূর্তটা ঠিক হয়ে ছিল।"
          },
          {
            "en": "The third reaches past birth. Qatada, on 13:8, speaks of the provisions and terms of all creation kept by Allah with a known term set for them. The stay in the womb ended at its measure, and the stay on earth will end at its own. The question the passage puts to the denier can be put to the believer as well. You were brought out once, on a day you did not choose and could not see coming; what are you doing to be ready for the next going out?",
            "bn": "তৃতীয় শিক্ষা জন্মের সীমা ছাড়িয়ে যায়। ১৩:৮ আয়াতের আলোচনায় কাতাদা বলেন, আল্লাহ গোটা সৃষ্টির রিযিক আর মেয়াদ সংরক্ষণ করেছেন, আর তার জন্য ঠিক করেছেন জানা এক মেয়াদ। গর্ভের থাকা শেষ হয়েছিল তার মাপে। দুনিয়ার থাকাও শেষ হবে নিজের মাপে। অস্বীকারকারীর সামনে এ অংশ যে প্রশ্ন রাখে, তা মুমিনের সামনেও রাখা যায়। একবার আপনাকে বের করে আনা হয়েছে, এমন এক দিনে যা আপনি বেছে নেননি, আসতে দেখেননি। পরের বেরিয়ে যাওয়ার জন্য আপনি কী প্রস্তুতি নিচ্ছেন?"
          }
        ]
      }
    ]
  },
  "77:23": {
    "sections": [
      {
        "h": {
          "en": "Praise at the Sentence's End",
          "bn": "বাক্যের শেষে প্রশংসা"
        },
        "p": [
          {
            "en": "Fa-qadarna, fa-ni'ma l-qadirun: so We determined, and how excellent are those who determine. Three Arabic words close the run that began at 77:20 with a weak water, then a secure lodging in 77:21 and a known term in 77:22. The Muyassar paraphrases 77:20 to 77:22 as a single question, then gives this verse as the statement that follows it: so We had power over its creation, its forming and its bringing out, and excellent are We, the ones with power. Its final word, nahnu, We, names outright who is being praised.",
            "bn": "ফাকাদারনা, ফানি'মাল কাদিরূন: অতঃপর আমি নির্ধারণ করেছি, আর নির্ধারণকারী হিসেবে আমি কতই না উত্তম। এই তিনটি আরবি শব্দে শেষ হয় সেই ধারা, যার শুরু ৭৭:২০ আয়াতের দুর্বল পানিতে। তারপর ৭৭:২১ আয়াতে নিরাপদ আশ্রয়, ৭৭:২২ আয়াতে জানা মেয়াদ। মুয়াসসার ৭৭:২০ থেকে ৭৭:২২ পর্যন্ত আয়াতকে একটিমাত্র প্রশ্ন হিসেবে সাজায়, তারপর এ আয়াতকে আনে তার পরের বক্তব্য হিসেবে: তাকে সৃষ্টি করা, আকৃতি দেওয়া আর বের করে আনার উপর আমাদের ক্ষমতা ছিল, আর ক্ষমতাবান হিসেবে আমরা কতই না উত্তম। শেষ শব্দ নাহনু, অর্থাৎ আমরা, সোজাসুজি বলে দেয় প্রশংসা কার।"
          },
          {
            "en": "In the verse itself the one praised after ni'ma is left unnamed; the context supplies Him. As-Sa'di's text names Him: by this He means His holy Self. He also gives the ground of the praise. It was a measure that followed wisdom and accorded with what deserves praise. So the verse does more than report a measuring; in the same breath it gives the verdict on the One who measured. The refrain of 77:24 follows at once; its article is at 77:16.",
            "bn": "আয়াতে নি'মা শব্দের পরে যাঁর প্রশংসা, তাঁর নাম উল্লেখ নেই। প্রসঙ্গই তাঁকে চিনিয়ে দেয়। সা'দীর তাফসীরে নামটা স্পষ্ট: এখানে তিনি নিজের পবিত্র সত্তাকেই বোঝাচ্ছেন। প্রশংসার কারণও সা'দী বলে দেন। এ ছিল এমন এক পরিমাপ, যা প্রজ্ঞার অনুগামী আর প্রশংসার যোগ্য। তাই আয়াতটি শুধু পরিমাপের খবর দেয় না, একই নিঃশ্বাসে জানিয়ে দেয়, যিনি মেপেছেন তিনি কেমন। ঠিক পরেই আসে ৭৭:২৪ আয়াতের ধুয়া, যার আলোচনা ৭৭:১৬ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter, Doubled or Single",
          "bn": "একটি হরফ, দ্বিত্ব না একক"
        },
        "p": [
          {
            "en": "The verse's chief dispute turns on one consonant. At-Tabari reports that the readers of Madina in general read fa-qaddarna, with the dal doubled, while the readers of Kufa and Basra in general read fa-qadarna, light. Al-Qurtubi names the readers of the doubled form as Nafi' and al-Kisa'i, and says the rest read it light. Al-Baghawi agrees, naming the people of Madina and al-Kisa'i. Al-Qurtubi also relays, through Muhammad ibn al-Jahm, that al-Farra' mentioned the doubled reading from 'Ali (RA), and mentioned the light one too.",
            "bn": "এ আয়াতের মূল মতভেদ একটিমাত্র ব্যঞ্জনবর্ণ নিয়ে। তাবারী জানান, মদীনার কারীরা সাধারণভাবে পড়তেন ফাকাদ্দারনা, দাল হরফে তাশদীদ দিয়ে। আর কূফা ও বসরার কারীরা সাধারণভাবে পড়তেন ফাকাদারনা, তাশদীদ ছাড়া। কুরতুবী তাশদীদওয়ালা পাঠের কারী হিসেবে নাম দেন নাফি' ও কিসাঈর, আর বলেন বাকিরা হালকা পড়েছেন। বাগাভীও একমত, তিনি নাম নেন মদীনাবাসী ও কিসাঈর। কুরতুবী মুহাম্মাদ ইবন জাহমের সূত্রে আরও জানান, ফাররা তাশদীদের পাঠটি আলী (রাঃ) থেকে উল্লেখ করেছেন, হালকা পাঠটিও উল্লেখ করেছেন।"
          },
          {
            "en": "Both forms come from the root q-d-r, the root already heard in qadar, the measure of 77:22, whose article follows that thread across the two verses. What changes between the readings is the verb's pattern, and with it, for some commentators, the sense. So the question is what the verse says Allah did to the drop: did He measure it out, or did He have power over it, or are these one thing said two ways?",
            "bn": "দুটি রূপই এসেছে ক-দ-র ধাতু থেকে। এই ধাতুই শোনা গেছে ৭৭:২২ আয়াতের কাদার শব্দে, যার অর্থ মাপ। দুই আয়াত জুড়ে এই সুতোটার কথা সেখানকার প্রবন্ধে আছে। দুই পাঠে বদলায় ক্রিয়ার গঠন, আর কোনো কোনো মুফাসসিরের মতে তার সঙ্গে অর্থও। তাই প্রশ্নটা হলো, আয়াত অনুযায়ী আল্লাহ ফোঁটাটার সঙ্গে কী করেছেন? তিনি কি তা মেপে ঠিক করেছেন, নাকি তার উপর তাঁর ক্ষমতা ছিল? নাকি দুটো একই কথা, শুধু দুইভাবে বলা?"
          }
        ]
      },
      {
        "h": {
          "en": "Measuring Out, or Being Able",
          "bn": "মেপে দেওয়া, নাকি ক্ষমতা রাখা"
        },
        "p": [
          {
            "en": "Al-Baghawi gives the cleanest split. The doubled reading, he says, is from taqdir, measuring out and appointing; the light one is from qudra, power, and he gives the reason the light readers had: because of His words fa-ni'ma l-qadirun, which is the participle of power. Then he adds a second view under the words it was said: the two have one meaning, and fa-ni'ma l-qadirun means fa-ni'ma l-muqaddirun, excellent are those who measure. He leaves both views standing and does not choose between them.",
            "bn": "সবচেয়ে পরিষ্কার ভাগটা করেন বাগাভী। তাঁর ভাষায়, তাশদীদের পাঠ এসেছে তাকদীর থেকে, অর্থাৎ মেপে ঠিক করে দেওয়া। আর হালকা পাঠ এসেছে কুদরাহ থেকে, অর্থাৎ ক্ষমতা। হালকা পাঠকারীদের যুক্তিও তিনি জানান: আয়াতের শেষে আছে ফানি'মাল কাদিরূন, আর কাদিরূন ক্ষমতার কর্তাবাচক রূপ। এরপর 'বলা হয়েছে' কথাটি দিয়ে তিনি দ্বিতীয় মত আনেন। দুই পাঠের অর্থ একই, আর ফানি'মাল কাদিরূন মানে ফানি'মাল মুকাদ্দিরূন, মাপ ঠিককারী হিসেবে কতই না উত্তম। দুটো মতই তিনি রেখে দেন, কোনোটাকে বেছে নেন না।"
          },
          {
            "en": "Al-Qurtubi starts from the second view. The two are two dialects with one meaning, he reports, and names those who said so: al-Kisa'i, al-Farra' and al-Qutabi. Al-Qutabi explains that qadarna, light, carries the sense of qaddarna, doubled, just as one says qadartu kadha and qaddartuhu, I measured such a thing, in either form. On this view the light verb does not mean power at all; it means measuring, as the doubled one does. The difference with al-Baghawi's first account is real, and the two are reported here as each source gives them.",
            "bn": "কুরতুবী শুরু করেন দ্বিতীয় মত থেকে। তাঁর বর্ণনায়, দুটি আসলে একই অর্থের দুই উপভাষা। যাঁরা এ কথা বলেছেন তাঁদের নামও দেন: কিসাঈ, ফাররা ও কুতাবী। কুতাবী বুঝিয়ে বলেন, হালকা কাদারনা আর তাশদীদওয়ালা কাদ্দারনা একই অর্থ বহন করে। যেমন বলা হয় কাদারতু কাযা, আবার কাদ্দারতুহু, দুই রূপেই অর্থ: আমি জিনিসটা মেপেছি। এ মতে হালকা ক্রিয়ার মানে মোটেই ক্ষমতা নয়, তাশদীদওয়ালাটার মতো তারও মানে মাপা। বাগাভীর প্রথম ব্যাখ্যার সঙ্গে এর পার্থক্যটা বাস্তব। দুটোকেই এখানে রাখা হলো, যার যেমন বক্তব্য।"
          }
        ]
      },
      {
        "h": {
          "en": "An Objection From al-Qadirun",
          "bn": "আল-কাদিরূন থেকে ওঠা আপত্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi, still relaying al-Farra', records the argument of those who read the verb light. If it were doubled, they said, the verse would have closed with fa-ni'ma l-muqaddirun, using the participle of the doubled verb, and not with al-qadirun. The objection rests on a sense of fit: a verb in one pattern should be answered by the participle of the same pattern. Since the verse ends with al-qadirun, they took the verb before it to be the light qadarna as well, and to mean power.",
            "bn": "কুরতুবী ফাররার সূত্রেই হালকা পাঠকারীদের যুক্তিটা তুলে ধরেন। তাঁরা বলতেন, ক্রিয়াটা তাশদীদওয়ালা হলে আয়াত শেষ হতো ফানি'মাল মুকাদ্দিরূন দিয়ে, তাশদীদওয়ালা ক্রিয়ার কর্তাবাচক রূপে, আল-কাদিরূন দিয়ে নয়। আপত্তির ভিত্তি মিলের বোধ। এক গঠনের ক্রিয়ার জবাবে আসা উচিত একই গঠনের কর্তাবাচক শব্দ। আয়াতের শেষে যেহেতু আল-কাদিরূন, তাই তাঁদের মতে আগের ক্রিয়াটাও হালকা কাদারনা, আর তার অর্থ ক্ষমতা।"
          },
          {
            "en": "Al-Farra' answers that the Arabs join the two forms. His first proof is 86:17, fa-mahhili l-kafirina amhilhum ruwayda: so give the disbelievers respite, grant them respite a while. Mahhil is the doubled pattern and amhil another pattern of the same root, set side by side in one verse with one meaning. His second is a line of al-A'sha: wa-ankaratni wa-ma kana lladhi nakirat / mina l-hawadithi illa sh-shayba wa-s-sala'a. She found me strange, and what she found strange of time's doings was nothing but grey hair and baldness. Ankara and nakira, two forms again, in a single line.",
            "bn": "ফাররার জবাব: আরবরা দুই রূপ একসঙ্গে ব্যবহার করে। প্রথম প্রমাণ ৮৬:১৭ আয়াত, ফামাহহিলিল কাফিরীনা আমহিলহুম রুওয়াইদা: কাফিরদের অবকাশ দাও, তাদের কিছুকাল অবকাশ দাও। মাহহিল তাশদীদওয়ালা গঠন, আমহিল একই ধাতুর আরেক গঠন। এক আয়াতে পাশাপাশি বসেছে, অর্থ একটাই। দ্বিতীয় প্রমাণ কবি আ'শার একটি পঙক্তি, যার ভাব: সে আমাকে অচেনা ঠেকল, অথচ কালের যে পরিবর্তন তার অচেনা লাগল, তা পাকা চুল আর টাক ছাড়া কিছু নয়। আনকারা আর নাকিরা, আবারও এক ক্রিয়ার দুই রূপ, একই পঙক্তিতে।"
          },
          {
            "en": "At-Tabari uses the same two proofs, 86:17 and al-A'sha's line, in his own voice, without naming al-Farra'. He then adds a usage reported from the Arabs: qudira 'alayhi l-mawt and quddira, death was decreed for him, said both light and doubled. Al-Qurtubi's al-Farra' gives that usage too, with two more examples. One is 56:60, nahnu qaddarna baynakumu l-mawt, We have decreed death among you, which he says was read both light and doubled. The other is the same pair used of a person's provision.",
            "bn": "তাবারী ফাররার নাম না নিয়ে নিজের কথাতেই এই দুটি প্রমাণ আনেন, ৮৬:১৭ আয়াত আর আ'শার পঙক্তি। এরপর তিনি আরবদের থেকে বর্ণিত একটি প্রয়োগ যোগ করেন: কুদিরা আলাইহিল মাওত, আবার কুদ্দিরা, অর্থাৎ তার জন্য মৃত্যু নির্ধারিত হলো। হালকা আর তাশদীদ, দুইভাবেই বলা হয়। কুরতুবীর বর্ণিত ফাররাও এই প্রয়োগ আনেন, সঙ্গে আরও দুটি উদাহরণ। একটি ৫৬:৬০ আয়াত, নাহনু কাদ্দারনা বাইনাকুমুল মাওত, আমি তোমাদের মধ্যে মৃত্যু নির্ধারণ করেছি। তাঁর কথায় এটি হালকা ও তাশদীদ দুইভাবেই পড়া হয়েছে। অন্যটি মানুষের রিজিকের ক্ষেত্রে একই জোড়ার ব্যবহার।"
          }
        ]
      },
      {
        "h": {
          "en": "Either Reader Is Right",
          "bn": "দুই পাঠকই সঠিক"
        },
        "p": [
          {
            "en": "At-Tabari's ruling is short. They are two known readings, and whichever of them a reader recites, he is right. Yet he states a preference of his own: he favours the light reading, because of fa-ni'ma l-qadirun. In the same passage he allows that the meaning of the doubled and the light may be one. Al-Qurtubi relates the light reading, taken from qudra, from 'Ikrima, and calls it the choice of Abu 'Ubayd, Abu Hatim and al-Kisa'i. He gives al-Kisa'i in that list although he named him among the doubling readers a few lines earlier.",
            "bn": "তাবারীর রায় সংক্ষিপ্ত। দুটিই পরিচিত পাঠ, যে কারী যেটা পড়েন, তিনি সঠিক। তবু নিজের একটা পছন্দ তিনি জানিয়ে দেন: তিনি হালকা পাঠটা বেশি পছন্দ করেন, ফানি'মাল কাদিরূন শব্দের কারণে। একই আলোচনায় তিনি এটাও মেনে নেন যে তাশদীদ আর হালকা, দুই পাঠের অর্থ এক হতে পারে। কুরতুবী কুদরাহ থেকে নেওয়া হালকা পাঠটি ইকরিমা থেকে বর্ণনা করেন। তিনি বলেন, এটি আবু উবাইদ, আবু হাতিম ও কিসাঈর পছন্দ। কয়েক লাইন আগে তিনি কিসাঈকে তাশদীদের কারীদের মধ্যে গুনেছিলেন, তবু এই তালিকাতেও তাঁর নাম রাখেন।"
          },
          {
            "en": "The positions, then, are three, and the sources keep all three. The readers of Madina, with Nafi' and al-Kisa'i, read the verb doubled, from measuring. The readers of Kufa and Basra read it light, as 'Ikrima did, and some took it from power. And al-Kisa'i, al-Farra' and al-Qutabi held that the two forms mean the same, a view at-Tabari allows and al-Baghawi records. At-Tabari's leaning to the light form is reported here as his own.",
            "bn": "তাহলে অবস্থান তিনটি, আর সূত্রগুলো তিনটিকেই ধরে রাখে। মদীনার কারীরা, নাফি' ও কিসাঈসহ, ক্রিয়াটা পড়েছেন তাশদীদ দিয়ে, মাপা অর্থে। কূফা ও বসরার কারীরা পড়েছেন হালকা, ইকরিমাও তাই পড়েছেন, আর কেউ কেউ এর অর্থ নিয়েছেন ক্ষমতা। আর কিসাঈ, ফাররা ও কুতাবীর মতে দুই রূপের অর্থ একই। তাবারী এ সম্ভাবনা মেনে নেন, বাগাভীও মতটি উল্লেখ করেন। হালকা রূপের দিকে তাবারীর ঝোঁক এখানে তাঁর নিজের মত হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "We Owned, Excellent Owners",
          "bn": "মালিক আমরা, কত উত্তম মালিক"
        },
        "p": [
          {
            "en": "At-Tabari closes his entry with a single report, through Ibn Humayd, Mihran, Ibn al-Mubarak and Juwaybir, from ad-Dahhak: fa-qadarna fa-ni'ma l-qadirun, he said, so We owned, and excellent are the owners. Al-Qurtubi gives the same gloss from 'Ikrima, who read the verb light: its meaning is so We owned, and excellent are the owners. He adds something similar from Ibn 'Abbas (RA): qadarna, malakna, We determined, that is, We owned. And he quotes al-Mahdawi: this explanation suits the light reading better.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন একটিমাত্র বর্ণনা দিয়ে, ইবন হুমাইদ, মিহরান, ইবন মুবারক ও জুওয়াইবিরের সূত্রে দাহহাক থেকে। দাহহাক বলেন, ফাকাদারনা ফানি'মাল কাদিরূন মানে: আমি মালিক হয়েছি, আর মালিক হিসেবে কতই না উত্তম। কুরতুবী একই ব্যাখ্যা আনেন ইকরিমা থেকে, যিনি ক্রিয়াটা হালকা পড়তেন: এর অর্থ আমরা মালিক হয়েছি, আর কত উত্তম মালিক। ইবন আব্বাস (রাঃ) থেকেও তিনি কাছাকাছি কথা আনেন: কাদারনা মানে মালাকনা, আমরা মালিক হয়েছি। আর মাহদাবীর কথা উদ্ধৃত করেন: এই ব্যাখ্যা হালকা পাঠের সঙ্গেই বেশি মেলে।"
          },
          {
            "en": "Al-Qurtubi then speaks for himself. That is sound, he says, for it was 'Ikrima who read it light and gave owning as its meaning; so the two words yield two different meanings. Owning belongs to the light reading, and measuring, in all its forms, to the doubled one. He then records once more that it was said the two have one meaning. Owning adds a point that measuring alone does not make. The one hidden in the womb was not only shaped and timed by Allah; he was His throughout, before any parent could hold him.",
            "bn": "এরপর কুরতুবী নিজের কথা বলেন। কথাটা ঠিক, কারণ ইকরিমাই হালকা পড়তেন আর এর অর্থ বলেছেন মালিকানা। তাই দুই শব্দ দুটি আলাদা অর্থ দেয়। মালিকানা হালকা পাঠের, আর মাপা, তার সব রূপসহ, তাশদীদের পাঠের। তারপর তিনি আবারও উল্লেখ করেন, বলা হয়েছে দুটির অর্থ একই। মালিকানার অর্থে এমন একটা কথা যোগ হয়, যা শুধু মাপার অর্থে আসে না। গর্ভে লুকিয়ে থাকা মানুষটিকে আল্লাহ কেবল আকৃতি আর সময় দেননি। মা-বাবা কোলে নেওয়ার আগে থেকেই পুরোটা সময় সে ছিল তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Measured in the Dark",
          "bn": "অন্ধকারে যা মাপা হলো"
        },
        "p": [
          {
            "en": "On the doubled reading, al-Qurtubi lists what was measured. First, the time of birth, and the states of the drop as it was moved from one condition to the next until it became a well-formed human. Second, the wretched and the felicitous. Third, the short and the tall, which he gives with it was said and no name. He sets these out as possibilities, all under the doubled reading, without making any one of them the verse's only sense. The list widens the measure from the body's growth to a person's whole outcome.",
            "bn": "তাশদীদের পাঠ ধরে কুরতুবী জানান কী কী মাপা হয়েছিল। প্রথমত, জন্মের সময়, আর ফোঁটাটি এক অবস্থা থেকে আরেক অবস্থায় যেতে যেতে পূর্ণাঙ্গ মানুষ হয়ে ওঠা পর্যন্ত তার ধাপগুলো। দ্বিতীয়ত, কে হতভাগা আর কে সৌভাগ্যবান। তৃতীয়ত, কে খাটো আর কে লম্বা। শেষটি তিনি আনেন 'বলা হয়েছে' দিয়ে, কারও নাম ছাড়া। সবগুলোই তিনি রাখেন সম্ভাবনা হিসেবে, তাশদীদের পাঠের অধীনে, কোনোটাকে আয়াতের একমাত্র অর্থ বানান না। তালিকাটি মাপকে শরীরের বেড়ে ওঠা থেকে টেনে নিয়ে যায় মানুষের গোটা পরিণতি পর্যন্ত।"
          },
          {
            "en": "On the second of these, the wretched and the felicitous, al-Qurtubi adds that Ibn Mas'ud (RA) narrated it from the Prophet ﷺ. He names no collection and gives no chain or grading, and none of the other sources fetched for this verse carries the report. This article therefore only notes that al-Qurtubi relays such a narration on that topic, unconfirmed here, and does not quote it or build on it. No fetched tafsir attaches a sound hadith to this verse.",
            "bn": "দ্বিতীয়টির ব্যাপারে, অর্থাৎ হতভাগা ও সৌভাগ্যবানের বেলায়, কুরতুবী যোগ করেন যে ইবন মাসউদ (রাঃ) এটি নবী ﷺ থেকে বর্ণনা করেছেন। তিনি কোনো হাদিসগ্রন্থের নাম দেন না, সনদ বা মানও জানান না। এ আয়াতের জন্য আনা অন্য কোনো সূত্রেও বর্ণনাটি নেই। তাই এই প্রবন্ধ শুধু এটুকু জানায় যে এ বিষয়ে কুরতুবী এমন একটি বর্ণনা উল্লেখ করেন, যা এখানে যাচাই হয়নি। বর্ণনাটি উদ্ধৃত করা হয়নি, এর উপর কিছু দাঁড় করানোও হয়নি। আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয় না।"
          },
          {
            "en": "As-Sa'di keeps to the body. We measured and ordered that foetus, he writes, in those darknesses, and moved it from nutfa to 'alaqa to mudgha, until Allah made it a body and then breathed the soul into it; and among them are some who die before that. That last clause is easy to pass over. The measure includes the pregnancy that never reaches birth. The verse does not make such a loss smaller, but it sets it inside a measure that as-Sa'di calls wise and worthy of praise.",
            "bn": "সা'দী শরীরের কথাতেই থাকেন। তিনি লেখেন, ওই অন্ধকারগুলোর ভেতরে আমি সেই ভ্রূণকে মেপেছি ও সাজিয়েছি। তাকে নুতফা থেকে আলাকায়, আলাকা থেকে মুদগায় নিয়ে গেছি, শেষে আল্লাহ তাকে দেহ বানিয়েছেন, তারপর তাতে রূহ ফুঁকে দিয়েছেন। আর তাদের কেউ কেউ এর আগেই মারা যায়। শেষ বাক্যটা সহজেই চোখ এড়িয়ে যায়। জন্ম পর্যন্ত না পৌঁছানো গর্ভও এই মাপের ভেতরে। আয়াতটি এমন হারানোর বেদনা ছোট করে না, তবে তাকে রাখে এমন এক মাপের ভেতরে, যাকে সা'দী বলেছেন প্রজ্ঞাপূর্ণ ও প্রশংসার যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Crescent Behind Clouds",
          "bn": "মেঘে ঢাকা নতুন চাঁদ"
        },
        "p": [
          {
            "en": "Al-Qutabi, in al-Qurtubi's entry, supports his view that the light verb can mean measuring with a word of the Prophet ﷺ about the new moon: if it is clouded over for you, fa-qduru lahu. He explains it as: measure for it its course and its stations. The verb there is the light qadara, and on his reading it means to reckon, not to have power. The narration concerns the month, not this verse, and is not attached to 77:23; he cites it only for the word.",
            "bn": "কুরতুবীর আলোচনায় কুতাবী নিজের মত, অর্থাৎ হালকা ক্রিয়াও মাপার অর্থ দিতে পারে, তার পক্ষে নতুন চাঁদ নিয়ে নবী ﷺ-এর একটি কথা আনেন: যদি মেঘে ঢেকে যায়, ফাকদুরূ লাহু। তিনি এর ব্যাখ্যা দেন: চাঁদের চলার পথ আর তার মনযিলগুলো হিসাব করে নাও। সেখানে ক্রিয়াটি হালকা কাদারা, আর তাঁর ব্যাখ্যায় এর অর্থ হিসাব করা, ক্ষমতা রাখা নয়। বর্ণনাটি মাস নিয়ে, এ আয়াত নিয়ে নয়, ৭৭:২৩ আয়াতের সঙ্গে যুক্তও নয়। কুতাবী এটি এনেছেন শুধু শব্দটির জন্য।"
          },
          {
            "en": "The report is in Sahih al-Bukhari (Dar-us-Salam 1900), from Ibn 'Umar (RA), who heard the Messenger of Allah ﷺ say: \"When you see the crescent (of the month of Ramadan), start fasting, and when you see the crescent (of the month of Shawwal), stop fasting; and if the sky is overcast (and you can't see it) then regard the month of Ramadan as of 30 days.\" The last clause in Arabic is fa-in ghumma 'alaykum fa-qduru lahu. The English renders it as completing 30 days, al-Qutabi as reckoning the moon's course; that is a question for the fiqh of the month.",
            "bn": "বর্ণনাটি সহীহ বুখারীতে আছে (দারুস সালাম ক্রম ১৯০০), ইবন উমার (রাঃ) থেকে। তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: \"যখন তোমরা তা দেখবে, রোজা রাখবে, আর যখন তা দেখবে, রোজা ছাড়বে। আর যদি তোমাদের উপর মেঘে ঢেকে যায়, তবে তার হিসাব করে নেবে।\" (আমাদের অনুবাদ)। শেষ অংশের আরবি: ফাইন গুম্মা আলাইকুম ফাকদুরূ লাহু। বুখারীর ইংরেজি অনুবাদে এর অর্থ করা হয়েছে রমজান ৩০ দিন পূর্ণ করা, আর কুতাবী এর ব্যাখ্যা দেন চাঁদের গতিপথ হিসাব করা। সেটা মাসের ফিকহের প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying Qadar With Praise",
          "bn": "প্রশংসার সুরে তাকদীর"
        },
        "p": [
          {
            "en": "The readings leave two lessons, and they sit together. If He measured, then the length, the timing and the shape of a life were set with care before it began, and as-Sa'di's ground for the praise, a measure that follows wisdom, asks a person to meet those measures with acceptance rather than complaint. If He had power and ownership, then He who formed a person where no other hand could reach is able to bring him back. That is where the passage has been heading since 77:20.",
            "bn": "দুই পাঠ থেকে দুটি শিক্ষা মেলে, আর দুটো একসঙ্গেই চলে। তিনি যদি মেপে থাকেন, তবে জীবনের দৈর্ঘ্য, সময় আর আকৃতি শুরুর আগেই যত্ন করে ঠিক করা হয়েছে। সা'দী প্রশংসার যে কারণ বলেছেন, প্রজ্ঞার অনুগামী পরিমাপ, তা মানুষকে ডাকে সেই মাপগুলো অভিযোগ নিয়ে নয়, মেনে নিয়ে গ্রহণ করতে। আর তিনি যদি ক্ষমতা ও মালিকানার অধিকারী হন, তবে যেখানে আর কারও হাত পৌঁছায় না, সেখানে যিনি মানুষ গড়েছেন, তিনি তাকে ফিরিয়েও আনতে পারেন। ৭৭:২০ আয়াত থেকে এই অংশটা ঠিক সেদিকেই এগোচ্ছে।"
          },
          {
            "en": "The verse also teaches a way of speaking about decree. It does not say only that We determined; it adds, how excellent are those who determine. A believer's word that this was Allah's decree can be said in the same key: not as a sigh of defeat but as a judgement that the One who measured measured well. The refrain of 77:24 follows. It warns of woe for those who deny, names no one, and licenses nothing against any living person. Its question is for the reader: do I deny the measure, or praise it?",
            "bn": "আয়াতটি তাকদীর নিয়ে কথা বলার একটা ধরনও শেখায়। শুধু 'আমি নির্ধারণ করেছি' বলে থামে না, সঙ্গে বলে, নির্ধারণকারী হিসেবে কতই না উত্তম। মুমিন যখন বলেন, এ আল্লাহর তাকদীর, তখন সেটাও একই সুরে বলা যায়। হেরে যাওয়ার দীর্ঘশ্বাস হিসেবে নয়, বরং এই সাক্ষ্য হিসেবে যে যিনি মেপেছেন, তিনি ভালোভাবেই মেপেছেন। এরপরই আসে ৭৭:২৪ আয়াতের ধুয়া। তা অস্বীকারকারীদের দুর্ভোগের সতর্কবাণী দেয়, কারও নাম নেয় না, আর কোনো জীবিত মানুষের বিরুদ্ধে কিছুর অনুমতি দেয় না। প্রশ্নটা পাঠকের নিজের জন্য: আমি কি এই মাপ অস্বীকার করি, নাকি এর প্রশংসা করি?"
          }
        ]
      }
    ]
  },
  "77:25": {
    "sections": [
      {
        "h": {
          "en": "A Word for Gathering In",
          "bn": "টেনে জড়ো করার শব্দ"
        },
        "p": [
          {
            "en": "Alam naj'ali al-arda kifata: have We not made the earth a kifat? The weight of the verse sits on its last word. Al-Baghawi glosses it as a container, wi'a', and gives the root sense: kaft is joining and gathering, so one says kafata the thing when one draws it together and holds it. At-Tabari also gives container, and adds a turn of everyday speech: this is the kift of that, said of anything that holds another thing inside it.",
            "bn": "আলাম নাজ'আলিল আরদা কিফাতা: আমি কি পৃথিবীকে কিফাত বানাইনি? আয়াতের পুরো ভার শেষ শব্দটির উপর। বাগাভী এর অর্থ করেন আধার, ওয়িআ। ধাতুর মূল অর্থও তিনি বলে দেন: কাফত মানে মিলিয়ে নেওয়া আর জড়ো করা। কোনো জিনিসকে টেনে এক জায়গায় এনে ধরে রাখলে বলা হয়, কাফাতাহু। তাবারীও আধার অর্থই নেন। সঙ্গে আরবদের মুখের একটা কথাও জুড়ে দেন: যে জিনিস অন্য কিছুকে নিজের ভেতরে রাখে, তাকে বলা হয় এটা ওটার কিফত।"
          },
          {
            "en": "Al-Qurtubi gathers the philology. Abu 'Ubayd said kifat means containers, and al-Qurtubi adds that the skin bag for milk is called a kift because it holds the milk and encloses it. Sibawayh recited a line about generous men in the season when vipers draw back into their holes from the frost, using a verb from the same root for the snakes' retreat. Ma'arif al-Qur'an says the word names a thing that holds many things within itself. At-Tabari relays from Ibn 'Abbas (RA), through 'Ali ibn Abi Talhah, a one-word gloss that Ibn Kathir also cites: a shelter.",
            "bn": "শব্দতত্ত্বের কথাগুলো কুরতুবী এক জায়গায় জড়ো করেছেন। আবু উবাইদ বলেছেন, কিফাত মানে আধারসমূহ। কুরতুবী যোগ করেন, দুধ রাখার চামড়ার থলেকেও কিফত বলা হয়, কারণ সে দুধ ধরে রাখে, ঘিরে রাখে। সীবাওয়াইহ একটি কবিতার চরণ উদ্ধৃত করেছেন, যেখানে উদার মানুষদের কথা বলা হয়েছে সেই মৌসুমে, যখন সাপেরা শীতে কুঁকড়ে নিজেদের গর্তে ঢুকে যায়। সাপের এই গুটিয়ে ঢোকার জন্য কবি যে ক্রিয়া ব্যবহার করেছেন, তা এই একই ধাতু থেকে। মাআরিফুল কুরআন বলে, শব্দটি এমন জিনিসের নাম যা নিজের ভেতরে অনেক কিছু ধারণ করে। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর এক শব্দের ব্যাখ্যা আনেন, ইবন কাসীরও যা উল্লেখ করেছেন: আশ্রয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Womb to the Ground",
          "bn": "মাতৃগর্ভ থেকে মাটিতে"
        },
        "p": [
          {
            "en": "This is the second question in the surah to open with alam, have We not. The first, at 77:20, asked about the water a person is made from and the place where it is lodged; the refrain of 77:24 then followed. Now the question widens from the body to the ground the body stands on. At-Tabari reads it as Allah alerting His servants to His favours upon them: have We not made the earth, O people, a holder for you? As-Sa'di frames it the same way, as a favour done by subjecting the earth to your interests.",
            "bn": "সূরায় আলাম, অর্থাৎ 'আমি কি... নই', দিয়ে শুরু হওয়া এটি দ্বিতীয় প্রশ্ন। প্রথমটি ছিল ৭৭:২০ আয়াতে, যে পানি থেকে মানুষ তৈরি আর যেখানে তা রাখা হয়, সে বিষয়ে। তারপর এসেছে ৭৭:২৪ আয়াতের ধুয়া। এবার প্রশ্নের পরিসর শরীর থেকে সরে গেল সেই মাটির দিকে, যার উপর শরীর দাঁড়িয়ে আছে। তাবারীর মতে আল্লাহ এখানে বান্দাদের সজাগ করছেন তাদের উপর তাঁর নিয়ামতের ব্যাপারে: হে মানুষ, আমি কি তোমাদের জন্য পৃথিবীকে আধার বানাইনি? সা'দীও একই দৃষ্টিতে দেখেন। তাঁর ভাষায় এ অনুগ্রহ হলো, পৃথিবীকে তোমাদের প্রয়োজনের অধীন করে দেওয়া।"
          },
          {
            "en": "The question is not asking for information. It expects a yes, and the yes is already in the listener's daily life. The next verse, 77:26, completes the sense in two words, ahya'an wa amwata, the living and the dead. The Muyassar reads 77:25 to 77:27 as one sentence: this earth you live on holds on its back the living beyond count and in its belly the dead beyond reckoning, and further favours follow in 77:27. Ibn Kathir's abridged English takes the refrain of 77:28 as woe to whoever reflects on such created things and still rejects their Creator.",
            "bn": "প্রশ্নটা তথ্য জানতে চায় না। সে 'হ্যাঁ' শুনতে চায়, আর সেই 'হ্যাঁ' শ্রোতার রোজকার জীবনেই লেখা আছে। পরের আয়াত ৭৭:২৬ দুই শব্দে অর্থটা পূর্ণ করে: আহইয়াআন ওয়া আমওয়াতা, জীবিত ও মৃত। মুয়াসসার ৭৭:২৫ থেকে ৭৭:২৭ পর্যন্ত একটি বাক্য হিসেবে পড়ে। যে পৃথিবীতে তোমরা বাস কর, তার পিঠে আছে অগণিত জীবিত, আর পেটে অসংখ্য মৃত। তারপর ৭৭:২৭ আয়াতে আরও অনুগ্রহের কথা আসে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৭৭:২৮ আয়াতের ধুয়ার অর্থ করে এভাবে: দুর্ভোগ তার, যে এসব সৃষ্টি নিয়ে ভাবে, তবু এগুলোর স্রষ্টাকে অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Back and Its Belly",
          "bn": "মাটির পিঠ আর পেট"
        },
        "p": [
          {
            "en": "The reading most of the sources share is the plainest. At-Tabari relays from ash-Sha'bi, through Waki', Sharik and Bayan: its belly is for your dead and its back for your living. Ibn Kathir cites the same words. Qatadah, in two reports at-Tabari carries, says the living dwell in it and the dead are buried in it, and then, more pictorially, the living above it on its back and the dead laid in graves within it. Ibn Kathir's abridged English adds that Mujahid and Qatadah also said this.",
            "bn": "বেশির ভাগ সূত্র যে ব্যাখ্যায় মেলে, সেটাই সবচেয়ে সরল। তাবারী ওয়াকী', শারীক ও বায়ানের সূত্রে শা'বী থেকে বর্ণনা করেন: এর পেট তোমাদের মৃতদের জন্য, আর এর পিঠ তোমাদের জীবিতদের জন্য। ইবন কাসীরও হুবহু এই কথা উদ্ধৃত করেন। তাবারীর আনা দুটি বর্ণনায় কাতাদা বলেন, জীবিতরা এতে বাস করে আর মৃতদের এতে দাফন করা হয়। অন্য বর্ণনায় ছবিটা আরও স্পষ্ট: জীবিতরা তার উপরে, তার পিঠে, আর মৃতদের কবর দেওয়া হয় তার ভেতরে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, মুজাহিদ ও কাতাদাও এ কথা বলেছেন।"
          },
          {
            "en": "At-Tabari then states the meaning in his own words. The sentence means: have We not made the earth the kifat of your living and your dead? It holds your living in their dwellings and homes, drawing them together and gathering them there, and holds your dead in its belly, in graves, where they are buried. Al-Baghawi relays al-Farra' in nearly the same terms: it gathers them alive on its back in their houses and dwellings, and gathers them dead in its belly. Al-Qurtubi, the Muyassar and Ma'arif al-Qur'an all keep this picture of surface and interior.",
            "bn": "তারপর তাবারী নিজের ভাষায় অর্থটা বলেন। বাক্যের মানে দাঁড়ায়: আমি কি পৃথিবীকে তোমাদের জীবিত ও মৃতদের কিফাত বানাইনি? জীবিতদের সে ধরে রাখে তাদের ঘরবাড়ি আর বাসস্থানে, সেখানে তাদের টেনে এনে জড়ো করে। আর মৃতদের রাখে নিজের পেটে, কবরে, যেখানে তাদের দাফন করা হয়। বাগাভী ফাররা থেকে প্রায় একই কথা আনেন: জীবিত অবস্থায় সে তাদের পিঠে ধরে রাখে, তাদের ঘরে আর বাসস্থানে, আর মৃত অবস্থায় রাখে নিজের পেটে। কুরতুবী, মুয়াসসার ও মাআরিফুল কুরআন সবাই উপর আর ভেতরের এই ছবিটাই রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi adds a grammarian's angle. Al-Khalil said takfit is turning a thing over, back to belly or belly to back, and one says inkafata al-qawmu ila manazilihim when people turn back to their homes. So, al-Qurtubi concludes, kifat means that people move about on its back, turn back into it, and are buried in it. He offers one more image: people settling on the face of the earth and then lying down upon it is itself a drawing close to it.",
            "bn": "কুরতুবী এখানে ব্যাকরণবিদের একটি দিক যোগ করেন। খলীল বলেছেন, তাকফীত মানে কোনো জিনিস উল্টে দেওয়া, পিঠ থেকে পেটে বা পেট থেকে পিঠে। মানুষ যখন নিজেদের ঘরে ফিরে যায়, তখন বলা হয় ইনকাফাতাল কাওমু ইলা মানাযিলিহিম। কুরতুবীর সিদ্ধান্ত তাই এই: কিফাতের অর্থ হলো, মানুষ তার পিঠে চলাফেরা করে, তারই ভেতরে ফিরে যায়, আর তাতেই দাফন হয়। তিনি আরও একটি ছবি দেন। মানুষের মাটির উপর থিতু হওয়া, তারপর তার উপরই শুয়ে পড়া, এটাও তার সঙ্গে মিশে যাওয়ারই এক রূপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Houses and a Burial Ground",
          "bn": "ঘরবাড়ি আর গোরস্থান"
        },
        "p": [
          {
            "en": "Al-Qurtubi preserves a scene that makes the verse visible. Ash-Sha'bi went out with a funeral, looked at the burial ground and said: these are the kifat of the dead. Then he looked at the houses and said: these are the kifat of the living. The same word served both sights. A town and its cemetery stood side by side, and one Qur'anic noun covered the two of them, because each is a place where the earth gathers people in and keeps them.",
            "bn": "কুরতুবী এমন একটি দৃশ্য সংরক্ষণ করেছেন, যাতে আয়াতটা চোখের সামনে ভেসে ওঠে। শা'বী একটি জানাযার সঙ্গে বের হয়েছিলেন। গোরস্থানের দিকে তাকিয়ে বললেন: এগুলো মৃতদের কিফাত। তারপর ঘরবাড়ির দিকে তাকিয়ে বললেন: আর এগুলো জীবিতদের কিফাত। দুটি দৃশ্যের জন্য একটিই শব্দ। পাশাপাশি একটা জনপদ আর তার কবরস্থান, আর কুরআনের একটি বিশেষ্য দুটোকেই ধরে ফেলে। কারণ দুই জায়গাতেই মাটি মানুষকে নিজের কাছে টেনে এনে রেখে দেয়।"
          },
          {
            "en": "Al-Qurtubi also records that people used to call the graveyard of Baqi' al-Gharqad Kaftah, because it was a graveyard that held the dead. And he quotes a line of poetry addressed to a living man: today you are alive upon the earth, and tomorrow it will hold you in a kifat. The poem and the place-name show that the word was not the commentators' coinage but ordinary speech about homes and graves, which is why the verse could ask its question and trust the listener to see the answer around him.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, মানুষ বাকী'উল গারকাদের গোরস্থানকে বলত কাফতা, কারণ এটি এমন কবরস্থান যা মৃতদের নিজের কাছে ধরে রাখে। তিনি একজন জীবিত মানুষকে সম্বোধন করে লেখা একটি কবিতার চরণও উদ্ধৃত করেন: আজ তুমি মাটির উপরে জীবিত, আর কাল সে তোমাকে এক কিফাতের ভেতরে ঘিরে রাখবে। কবিতা আর জায়গার নামটা দেখায়, শব্দটি তাফসীরকারদের বানানো নয়। ঘর আর কবর নিয়ে মানুষের মুখের সাধারণ কথাতেই এর চল ছিল। তাই আয়াত প্রশ্নটা রেখে নিশ্চিন্ত থাকতে পারে, উত্তর শ্রোতা নিজের চারপাশেই দেখতে পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Living Leave Behind",
          "bn": "জীবিতরা যা রেখে যায়"
        },
        "p": [
          {
            "en": "Not every early reader took the living to mean people in their houses. At-Tabari relays from Mujahid, through 'Uthman ibn al-Aswad, that the earth gathers in their harm, adha, and in a second telling, their harm and what comes out of them: the living, it covers it over; the dead, they are buried. At-Tabari himself allows this as possible. The verse may mean, he says, that the earth takes in people's filth while they live and their remains after they die. A further report from Mujahid says the living hide in it whatever they wish.",
            "bn": "আগের যুগের সব ব্যাখ্যাকার জীবিত বলতে ঘরে থাকা মানুষ বোঝেননি। তাবারী উসমান ইবনুল আসওয়াদের সূত্রে মুজাহিদ থেকে বর্ণনা করেন: মাটি তাদের ময়লা, আযা, নিজের কাছে টেনে নেয়। আরেক বর্ণনায় আছে, তাদের ময়লা আর তাদের দেহ থেকে যা বের হয়। জীবিত অবস্থায় মাটি তা ঢেকে দেয়, আর মৃতদের তাতে দাফন করা হয়। তাবারী নিজেও এ অর্থকে সম্ভব বলে মানেন। তাঁর কথায়, আয়াতের মানে হতে পারে, মানুষ বেঁচে থাকতে মাটি তাদের ময়লা ধারণ করে, আর মরে গেলে তাদের দেহ। মুজাহিদের আরেক বর্ণনায় আছে, জীবিতরা যা ইচ্ছা তাতে লুকিয়ে রাখে।"
          },
          {
            "en": "Al-Qurtubi records the argument behind this reading, under it is said. The earth is a kifat for the living in that what leaves the human body is buried in it, because there is no enfolding in people merely being upon the earth; enfolding implies being surrounded on every side. That is a fair objection to the surface-and-interior reading, and al-Qurtubi lets it stand beside his own. The two do not cancel each other: the earth can hold the living in their homes and also take in what they discard.",
            "bn": "এই ব্যাখ্যার পেছনের যুক্তি কুরতুবী 'বলা হয়' শিরোনামে উল্লেখ করেন। জীবিতদের জন্য মাটি কিফাত এই অর্থে যে মানুষের দেহ থেকে যা বের হয়, তা মাটিতে পুঁতে ফেলা হয়। কারণ শুধু মাটির উপর থাকায় ঘিরে রাখার কিছু নেই। ঘিরে রাখা মানে চারদিক থেকে বেষ্টন করা। উপর আর ভেতরের ব্যাখ্যার বিরুদ্ধে এটা যুক্তিসংগত আপত্তি, আর কুরতুবী নিজের ব্যাখ্যার পাশে এটাকেও থাকতে দেন। দুটি ব্যাখ্যা একে অপরকে বাতিল করে না। মাটি জীবিতদের তাদের ঘরে ধরে রাখতে পারে, আবার তারা যা ফেলে দেয় তাও নিজের ভেতরে নিতে পারে।"
          },
          {
            "en": "At-Tabari attaches two small acts to this reading. Through ar-Rabi' ibn Khuthaym, he relays that 'Abdullah ibn Mas'ud (RA) found a louse in his garment, buried it in the mosque and recited this verse with the next. And Mujahid, speaking of a man who sees a louse in his clothes while in the mosque, said: if you wish, throw it out, and if you wish, cover it over; then he recited the same words. These are what a Companion and a Successor did and said, as at-Tabari reports them.",
            "bn": "তাবারী এ ব্যাখ্যার সঙ্গে দুটি ছোট ঘটনা জুড়ে দেন। রাবী' ইবন খুসাইমের সূত্রে তিনি বর্ণনা করেন, আবদুল্লাহ ইবন মাসউদ (রাঃ) নিজের কাপড়ে একটা উকুন পেয়ে সেটাকে মসজিদে পুঁতে দেন, তারপর এই আয়াত ও পরের আয়াত তিলাওয়াত করেন। মসজিদে থাকা অবস্থায় কেউ কাপড়ে উকুন দেখলে, সে প্রসঙ্গে মুজাহিদ বলেছেন: চাইলে ফেলে দাও, চাইলে ঢেকে দাও। তারপর তিনি একই আয়াত পড়েছেন। তাবারীর বর্ণনা অনুযায়ী এগুলো একজন সাহাবী ও একজন তাবেয়ীর কাজ ও কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Two Words Are Accusative",
          "bn": "দুই শব্দের যবরের কারণ"
        },
        "p": [
          {
            "en": "Ahya'an wa amwata stand in the accusative, and at-Tabari reports that the grammarians differed over what puts them there. Some Basran grammarians said they are circumstantial, a hal. Some Kufan grammarians said the noun kifat itself governs them, as if the verse had said kifata ahya'in wa amwatin, a holder of the living and the dead; when the governing noun takes tanwin, what follows goes into the accusative. They compared the reading aw it'amun fi yawmin dhi masghabatin yatiman, in 90:14 and 90:15. At-Tabari says the Kufan view is closer to correct in his judgement.",
            "bn": "আহইয়াআন ওয়া আমওয়াতা শব্দ দুটি যবরযুক্ত, মানসূব। তাবারী জানান, কিসের কারণে এরা মানসূব, তা নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ আছে। বসরার কিছু ব্যাকরণবিদ বলেছেন, এগুলো হাল, অর্থাৎ অবস্থা বোঝায়। কূফার কিছু ব্যাকরণবিদ বলেছেন, কিফাত বিশেষ্যটি নিজেই এদের নিয়ন্ত্রণ করে, যেন বলা হয়েছে কিফাতা আহইয়াইন ওয়া আমওয়াতিন, জীবিত ও মৃতের আধার। নিয়ন্ত্রক বিশেষ্যে তানবীন থাকলে পরের শব্দ যবর পায়। তাঁরা তুলনা টেনেছেন ৯০:১৪ ও ৯০:১৫ আয়াতের পাঠের সঙ্গে: আও ইত'আমুন ফী ইয়াওমিন যী মাসগাবাতিন ইয়াতীমান। তাবারী বলেন, তাঁর বিবেচনায় কূফার মতটাই সঠিকের বেশি কাছাকাছি।"
          },
          {
            "en": "Al-Qurtubi names al-Farra' as the holder of the Kufan view, and glosses the circumstantial reading as describing the earth: of it, some is this and some is that. He then records a different reading altogether. Al-Akhfash, Abu 'Ubaydah and Mujahid in one of his two views took living and dead to describe the earth itself: land that is alive, which grows plants, and land that is dead, which does not. Al-Akhfash also held that kifat is the plural of kafitah, the earth being meant as a plural and so described with one.",
            "bn": "কুরতুবী কূফার মতের প্রবক্তা হিসেবে ফাররার নাম নেন। আর হালের ব্যাখ্যাকে তিনি পৃথিবীর বর্ণনা হিসেবে পড়েন: তার কিছু অংশ এমন, কিছু অংশ তেমন। তারপর তিনি সম্পূর্ণ ভিন্ন একটি ব্যাখ্যা উল্লেখ করেন। আখফাশ, আবু উবাইদা এবং মুজাহিদ তাঁর দুই মতের একটিতে বলেছেন, জীবিত ও মৃত শব্দ দুটি পৃথিবীরই বিশেষণ। জীবিত জমি, যাতে ফসল গজায়, আর মৃত জমি, যাতে কিছু গজায় না। আখফাশ আরও বলেছেন, কিফাত হলো কাফিতা শব্দের বহুবচন। পৃথিবী বলতে এখানে বহু ভূখণ্ড বোঝানো হয়েছে, তাই বহুবচন দিয়ে তার বর্ণনা।"
          },
          {
            "en": "The choice changes the picture. On the reading at-Tabari prefers, the living and the dead are what the earth holds, people above and people below. On the reading of al-Akhfash and Abu 'Ubaydah, they are two kinds of earth, the fertile and the barren. Both are reported by named authorities, and at-Tabari's preference is his own. Most of the sources fetched for this verse, at-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar among them, explain it in terms of people.",
            "bn": "কোন ব্যাখ্যা নেওয়া হলো, তাতে ছবিটাই বদলে যায়। তাবারী যেটা পছন্দ করেন, সে অনুযায়ী জীবিত ও মৃত হলো সেই মানুষেরা, যাদের মাটি ধরে রাখে, কেউ উপরে, কেউ নিচে। আখফাশ ও আবু উবাইদার ব্যাখ্যায় এরা দুই রকম জমি, উর্বর আর অনুর্বর। দুটি মতই নাম ধরে উল্লেখিত আলেমদের থেকে বর্ণিত, আর পছন্দটা তাবারীর নিজের। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার বেশির ভাগই মানুষের কথা দিয়ে ব্যাখ্যা করেছে। তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার তাদের মধ্যে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grave Counted as Mercy",
          "bn": "কবরও এক রহমত"
        },
        "p": [
          {
            "en": "As-Sa'di, on 77:26, gives the second half of the verse its most tender turn. The living are held in houses and the dead in graves. Then he draws the parallel: just as houses and palaces are among Allah's blessings and favours to His servants, so too are graves. They are a mercy for the dead and a covering for them, so that their bodies do not lie exposed to wild animals and other creatures. On this reading the grave is not only where a life ends. It is a shelter given to the body.",
            "bn": "৭৭:২৬ আয়াতের আলোচনায় সা'দী আয়াতের দ্বিতীয় অর্ধেককে সবচেয়ে কোমল অর্থে পড়েন। জীবিতদের ঠাঁই ঘরে, মৃতদের ঠাঁই কবরে। তারপর তিনি মিলটা দেখান। ঘরবাড়ি আর প্রাসাদ যেমন বান্দাদের প্রতি আল্লাহর নিয়ামত ও অনুগ্রহ, কবরও তেমনই। কবর মৃতদের জন্য রহমত আর পর্দা, যাতে তাদের দেহ বন্য পশু ও অন্যান্য প্রাণীর সামনে খোলা পড়ে না থাকে। এই পাঠ অনুযায়ী কবর শুধু জীবনের শেষ ঠিকানা নয়। এ হলো দেহকে দেওয়া এক আশ্রয়।"
          },
          {
            "en": "Al-Qurtubi draws legal points from the verse, and they are his. He says it indicates that the dead must be covered and buried, and, under the same duty, a person's hair and whatever else is removed from him. He also relays from Rabi'ah that a grave robber's hand is cut, because, Rabi'ah reasoned from this verse, the earth is a secure place of keeping, a hirz; al-Qurtubi refers to al-Ma'idah for it. The article reports these positions as he gives them and offers no ruling of its own.",
            "bn": "কুরতুবী আয়াত থেকে কিছু ফিকহী বিধান বের করেন, আর সেগুলো তাঁরই সিদ্ধান্ত। তিনি বলেন, আয়াতটি নির্দেশ করে যে মৃতকে ঢেকে দেওয়া ও দাফন করা আবশ্যক। একই দায়িত্বের আওতায় তিনি মানুষের চুল এবং তার শরীর থেকে সরানো অন্য সব কিছুকেও রাখেন। তিনি রাবীআ থেকে আরও বর্ণনা করেন, কবরচোরের হাত কাটা হবে। এ আয়াত থেকে রাবীআর যুক্তি ছিল, মাটি এক সুরক্ষিত হেফাজতের স্থান, হিরয। এ জন্য কুরতুবী সূরা মায়িদার দিকে ইঙ্গিত করেন। এখানে মতগুলো তাঁর বয়ান অনুযায়ীই তুলে ধরা হলো। এ লেখা নিজে কোনো বিধান দিচ্ছে না।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. Al-Qurtubi does cite, without a chain or a grading in the text fetched, words he ascribes to the Prophet ﷺ on the subject of nail clippings, and refers back to al-Baqarah for it. It is mentioned here only so that the reader knows it is there; nothing in this article rests on it. What the sources do supply are the reports from Companions and Successors already given, each attributed to the scholar who carries it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। কুরতুবী অবশ্য কাটা নখ প্রসঙ্গে নবী ﷺ-এর নামে কিছু কথা উল্লেখ করেছেন, আর এর ব্যাখ্যার জন্য সূরা বাকারার দিকে ইঙ্গিত করেছেন। তবে দেখা পাঠে তার কোনো সনদ বা মান নির্ণয় নেই। পাঠক যেন জানেন যে এমন বর্ণনা আছে, শুধু সেজন্যই এখানে উল্লেখ। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। সূত্রগুলো যা দিয়েছে, তা হলো উপরে উল্লেখিত সাহাবী ও তাবেয়ীদের বর্ণনা, প্রতিটি সেই আলেমের নামে, যিনি তা বহন করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking on a Keeping Ground",
          "bn": "যে মাটি আগলে রাখে"
        },
        "p": [
          {
            "en": "The surah around this verse is full of warning: the Day of Decision, the refrain of woe repeated after each sign. Yet this verse asks the listener to look down at something ordinary. The ground is presented as a host, not a threat. It holds a person's home, takes in what he discards, and at the end receives his body and covers it. Ash-Sha'bi saw that in one glance at a funeral: houses on one side, graves on the other, and one word for both.",
            "bn": "এ আয়াতের চারপাশে সূরাটি সতর্কবাণীতে ভরা: ফয়সালার দিন, আর প্রতিটি নিদর্শনের পর দুর্ভোগের ধুয়া। তবু এ আয়াত শ্রোতাকে বলে, পায়ের নিচের সাধারণ জিনিসটার দিকে তাকাও। মাটিকে এখানে দেখানো হয়েছে আতিথেয়তা দেওয়া গৃহস্থের মতো, হুমকি হিসেবে নয়। সে মানুষের ঘর ধরে রাখে, মানুষ যা ফেলে দেয় তা নিজের ভেতরে নেয়, আর শেষে তার দেহ গ্রহণ করে ঢেকে দেয়। জানাযায় দাঁড়িয়ে এক নজরেই শা'বী তা দেখেছিলেন। একপাশে ঘরবাড়ি, অন্যপাশে কবর, আর দুটোর জন্য একটি শব্দ।"
          },
          {
            "en": "The verse asks for an answer in the life of whoever hears it. Gratitude for a roof is part of it, since as-Sa'di counts houses among the favours. Respect for the body is part of it, since he counts the grave as a mercy and a covering. Care for what we put into the ground follows from the reading at-Tabari allows. And the refrain that closes the passage at 77:28 is the reminder that a person who sees all this, and still denies the One who made it so, has been warned.",
            "bn": "আয়াতটি উত্তর চায় শ্রোতার জীবনে। মাথার উপরের ছাদের জন্য শোকর তার একটা অংশ, কারণ সা'দী ঘরবাড়িকে নিয়ামতের মধ্যে গুনেছেন। দেহের প্রতি সম্মান তার আরেকটা অংশ, কারণ তিনি কবরকে রহমত ও পর্দা বলেছেন। মাটিতে আমরা যা রাখি তার প্রতি যত্ন আসে সেই ব্যাখ্যা থেকে, যাকে তাবারী সম্ভব বলে মেনেছেন। আর ৭৭:২৮ আয়াতে অংশটির শেষের ধুয়া মনে করিয়ে দেয়, যে এসব দেখেও এর স্রষ্টাকে অস্বীকার করে, তাকে আগেই সতর্ক করা হয়েছে।"
          }
        ]
      }
    ]
  },
  "77:26": {
    "sections": [
      {
        "h": {
          "en": "Only Two Nouns",
          "bn": "দুটি মাত্র বিশেষ্য"
        },
        "p": [
          {
            "en": "Ahya'an wa amwata: the living and the dead. The verse is two nouns joined by an \"and\", with no verb of its own. It finishes the question that 77:25 opened: have We not made the earth a kifat, a thing that gathers and holds? What that word means, the picture of the earth's back and belly, and what ash-Sha'bi said at a funeral are told in the reflection on 77:25. This one stays with the two words that close the question.",
            "bn": "আহইয়াআন ওয়া আমওয়াতা: জীবিত ও মৃত। আয়াতে শুধু দুটি বিশেষ্য, মাঝখানে একটা 'ও', নিজের কোনো ক্রিয়াপদ নেই। ৭৭:২৫ যে প্রশ্ন শুরু করেছিল, এ আয়াত তা শেষ করে: আমি কি পৃথিবীকে কিফাত বানাইনি, এমন কিছু যা টেনে জড়ো করে আর ধরে রাখে? শব্দটির অর্থ কী, পৃথিবীর পিঠ আর পেটের ছবিটা কেমন, এক জানাযায় গিয়ে শা'বী কী বলেছিলেন, এসব আছে ৭৭:২৫ আয়াতের আলোচনায়। এখানে আমরা থাকব প্রশ্নের শেষ দুটি শব্দের সঙ্গে।"
          },
          {
            "en": "Why name the two at all? Ibn 'Ashur says the benefit of mentioning these two plurals lies in what they mean: they remind the listener of life and of death. At-Tantawi gives the whole sense in a plain sentence. Allah has made the earth a vessel and a place where creatures come together: the living among them live on top of it, and the dead among them are buried inside it.",
            "bn": "দুই দলের নাম নেওয়ার দরকার কী ছিল? ইবন আশূর বলেন, এই দুটি বহুবচন উল্লেখের ফায়দা তাদের অর্থেই আছে: শব্দ দুটি শ্রোতাকে জীবন আর মৃত্যুর কথা মনে করিয়ে দেয়। তানতাবী পুরো অর্থটা বলেন সাদামাটা এক বাক্যে। আল্লাহ পৃথিবীকে বানিয়েছেন আধার, এমন জায়গা যেখানে সব সৃষ্টি এসে জড়ো হয়। তাদের মধ্যে জীবিতরা থাকে তার উপরে, মৃতদের দাফন করা হয় তার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living and Dead Without \"the\"",
          "bn": "নির্দিষ্ট না করেই বলা"
        },
        "p": [
          {
            "en": "Both nouns are indefinite. The Arabic does not say al-ahya' wa-l-amwat, with the article. Az-Zamakhshari stops at this and asks why, when the earth gathers all the living and all the dead. His first answer is that leaving a noun indefinite can magnify it, which he calls tafkhim. It is as if the verse said: it gathers living ones who cannot be counted and dead ones who cannot be numbered. Ar-Razi asks the same question of the verse and gives this same answer.",
            "bn": "দুটি বিশেষ্যই অনির্দিষ্ট। আরবিতে আলিফ-লাম বসিয়ে আল-আহইয়া ওয়াল আমওয়াত বলা হয়নি। যামাখশারী এখানে থেমে প্রশ্ন তোলেন: পৃথিবী তো সব জীবিত আর সব মৃতকেই জড়ো করে, তাহলে শব্দ দুটি অনির্দিষ্ট কেন? তাঁর প্রথম উত্তর, বিশেষ্যকে অনির্দিষ্ট রাখলে কখনো কখনো তা আরও বিশাল হয়ে ওঠে। তিনি একে বলেন তাফখীম। যেন বলা হলো, পৃথিবী জড়ো করে এত জীবিতকে যাদের গোনা যায় না, আর এত মৃতকে যাদের হিসাব করা যায় না। রাযীও আয়াতটি নিয়ে একই প্রশ্ন করেন, উত্তরও দেন এটাই।"
          },
          {
            "en": "Az-Zamakhshari adds a second thought: the living and the dead of humankind are not, after all, every living and dead thing. Ibn 'Ashur stays close to the first answer. He says the tanwin on the two words is for magnifying, and that what is meant by it is great number, and this is why they were not brought with the definite article. The Muyassar builds the same sense into its paraphrase: living beings beyond count on the earth's back, and dead beyond reckoning in its belly.",
            "bn": "যামাখশারী আরেকটা কথাও যোগ করেন: মানুষের মধ্যে যারা জীবিত আর যারা মৃত, জগতের সব জীবিত আর সব মৃত তো শুধু তারাই নয়। ইবন আশূর থাকেন প্রথম উত্তরের কাছাকাছি। তাঁর মতে শব্দ দুটির তানবীন এসেছে বিশালতা বোঝাতে, আর উদ্দেশ্য হলো সংখ্যার আধিক্য। সে কারণেই এদের নির্দিষ্ট করে আনা হয়নি। মুয়াসসার এই অর্থটা নিজের ভাষ্যের ভেতরেই বসিয়ে দেয়: পৃথিবীর পিঠে এত জীবিত যে গুনে শেষ হয় না, আর পেটে এত মৃত যে হিসাব মেলে না।"
          },
          {
            "en": "Hearing it this way changes the size of things. I am one among a number nobody has counted, and so is everyone I have lost. By our own observation, not the commentators', 19:94 can stand beside it: it says of all who come to the Most Merciful that He has enumerated them and counted them exactly. Beyond our counting is not beyond His.",
            "bn": "এভাবে শুনলে সবকিছুর মাপ বদলে যায়। আমি এমন এক ভিড়ের একজন, যা কেউ গুনে দেখেনি। আমি যাঁদের হারিয়েছি, তাঁরাও তা-ই। এর পাশে ১৯:৯৪ আয়াতটি রাখা যায়; এ মিল আমাদের নিজেদের পর্যবেক্ষণ, তাফসীরকারদের কথা নয়। যারা পরম দয়াময়ের কাছে হাজির হবে, তাদের সবার ব্যাপারে সেখানে বলা হয়েছে, তিনি তাদের হিসাব রেখেছেন, এক এক করে গুনে রেখেছেন। আমাদের গোনার বাইরে মানে তাঁর গোনার বাইরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Word Holds Them?",
          "bn": "কোন শব্দ এদের ধরে আছে"
        },
        "p": [
          {
            "en": "Both nouns are in the accusative, so something in the sentence must govern them. At-Tabari's account of the Basran and Kufan answers, with the one he prefers, is set out at 77:25. Others add to it. Az-Zamakhshari says kifat itself can do the work, as if the verse said kafitatan, \"gathering\" the living and the dead, or else a hidden verb that kifat points to. At-Tantawi also offers these two. Ibn 'Ashur mentions both and remarks that all of this is close together.",
            "bn": "দুটি বিশেষ্যই মানসূব, অর্থাৎ যবরের অবস্থায়। তাহলে বাক্যের কোনো একটা শব্দ নিশ্চয়ই এদের এ অবস্থায় এনেছে। এ নিয়ে বসরা আর কূফার ব্যাকরণবিদদের উত্তর, আর তাবারী কোনটিকে এগিয়ে রাখেন, তা বলা আছে ৭৭:২৫ আয়াতের আলোচনায়। অন্যরা আরও কিছু যোগ করেন। যামাখশারীর মতে কাজটা কিফাত শব্দ নিজেই করতে পারে, যেন বলা হলো কাফিতাতান, জীবিত ও মৃতদের 'জড়োকারী'। নয়তো আছে একটা উহ্য ক্রিয়া, কিফাত শব্দটিই যার ইশারা দেয়। তানতাবীও এই দুটি সম্ভাবনার কথা বলেন। ইবন আশূর দুটিই উল্লেখ করে মন্তব্য করেন, এসব কথা একে অন্যের কাছাকাছি।"
          },
          {
            "en": "Az-Zamakhshari allows one more possibility, and it turns the two words towards the listener. The meaning may be takfitukum ahya'an wa amwata: it gathers you, alive and dead. The nouns would then describe the state of \"you\". He can supply the pronoun, he says, because it is already known that the earth gathers human beings. Ar-Razi words it with Allah as the one who gathers: We gather you, alive and dead. Read so, the verse is no longer about two groups of people. It is about two states of the same person.",
            "bn": "যামাখশারী আরও একটা সম্ভাবনা খোলা রাখেন, আর তাতে শব্দ দুটি সোজা শ্রোতার দিকে ঘুরে যায়। অর্থ হতে পারে তাকফিতুকুম আহইয়াআন ওয়া আমওয়াতা: পৃথিবী তোমাদের জড়ো করে, জীবিত অবস্থায় আর মৃত অবস্থায়। তখন শব্দ দুটি হবে 'তোমাদের' অবস্থার বিবরণ। তিনি বলেন, সর্বনামটি ধরে নেওয়া যায়, কারণ পৃথিবী যে মানুষকে জড়ো করে তা জানা কথা। রাযীর ভাষ্যে জড়ো করেন আল্লাহ নিজে: আমি তোমাদের জড়ো করি, জীবিত আর মৃত অবস্থায়। এভাবে পড়লে আয়াতটি আর দুই দল মানুষের কথা থাকে না। হয়ে যায় একই মানুষের দুই অবস্থার কথা।"
          },
          {
            "en": "There is also the reading, whose holders are named at 77:25, that takes the words to describe the land. Ibn 'Atiyyah explains it: the earth has living tracts and dead tracts, meaning what grows and what does not, and the accusative then describes the state of the earth. He calls the other interpretation stronger, with the living on its back and the dead in its belly. Ar-Razi lists the reading about land as the last of his four and passes no judgement on it. The difference is left here as they left it.",
            "bn": "আরেকটি মতে শব্দ দুটি মানুষের নয়, জমিনের বিবরণ। মতটি কাদের, তা ৭৭:২৫ আয়াতের আলোচনায় আছে। ইবন আতিয়্যা এর ব্যাখ্যা দেন: পৃথিবীতে আছে জীবিত এলাকা আর মৃত এলাকা, মানে যেখানে গাছপালা গজায় আর যেখানে গজায় না। তখন যবর আসে পৃথিবীর অবস্থা বোঝাতে। তাঁর কাছে অন্য ব্যাখ্যাটি বেশি শক্তিশালী, যেখানে জীবিতরা পৃথিবীর পিঠে আর মৃতরা তার পেটে। রাযী জমিনের মতটি রাখেন তাঁর চারটি অর্থের শেষে, কোনো রায় দেন না। তাঁরা মতভেদটা যেমন রেখে গেছেন, এখানেও তা তেমনই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Favour Rests on Life",
          "bn": "অনুগ্রহের ভার জীবনের উপর"
        },
        "p": [
          {
            "en": "Do the two words carry equal weight? Ibn 'Ashur thinks not. The place where the favour is counted, he says, is the word ahya'an, the living. The words \"and the dead\" are a completion, with a further thought folded into them. That thought is this: we see the living and the dead always keeping company with each other, and for him this shows that life is what was intended in creation.",
            "bn": "দুটি শব্দের ওজন কি সমান? ইবন আশূরের মতে, না। তিনি বলেন, অনুগ্রহের কথাটা আসলে গণ্য হচ্ছে আহইয়াআন, 'জীবিত' শব্দটিতে। 'ও মৃত' কথাটি এসেছে বাক্য পূর্ণ করতে, আর তার ভাঁজে রাখা আছে বাড়তি একটা ভাবনা। ভাবনাটা হলো, জীবিত আর মৃতকে আমরা সব সময় পাশাপাশি দেখি, আর তাঁর কাছে এটাই দেখায় যে সৃষ্টির উদ্দেশ্য ছিল জীবন।"
          },
          {
            "en": "As-Sa'di gives the dead an open share in the favour. On this verse he sets homes and graves side by side as gifts; his words are in the reflection on 77:25. Ibn 'Ashur does not shut that door either. A few lines later he says the verse also counts it a favour that Allah made the earth fit for burying the dead. So the two differ in where the weight falls.",
            "bn": "সা'দী অনুগ্রহে মৃতদের ভাগটা খোলাখুলি দেন। এ আয়াতে তিনি ঘর আর কবরকে পাশাপাশি রাখেন, দুটোই দান হিসেবে। তাঁর কথাগুলো আছে ৭৭:২৫ আয়াতের আলোচনায়। ইবন আশূরও সে দরজা বন্ধ করেন না। কয়েক লাইন পরেই তিনি বলেন, আল্লাহ যে পৃথিবীকে মৃতদের দাফনের উপযোগী করেছেন, আয়াতে সে অনুগ্রহের কথাও আছে। কাজেই দুজনের পার্থক্য শুধু জোর কোথায় পড়বে তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered the Way Children Are",
          "bn": "মা যেমন সন্তানকে টেনে নেন"
        },
        "p": [
          {
            "en": "Ar-Razi counts four senses for the gathering. The first is familiar: the living settle in their homes and the dead are buried in their graves. Because of this, he says, people used to call the earth a mother. In drawing people to itself it is like the mother who draws her child to her and takes care of it. And since people are gathered to it, it is spoken of as though it did the gathering. He puts all of this as a likeness.",
            "bn": "এই জড়ো করার চারটি অর্থ গোনেন রাযী। প্রথমটি চেনা: জীবিতরা নিজেদের ঘরে থাকে, মৃতদের দাফন হয় কবরে। তিনি বলেন, এ কারণেই লোকে পৃথিবীকে মা বলত। মানুষকে নিজের কাছে টেনে নেওয়ায় পৃথিবী সেই মায়ের মতো, যিনি সন্তানকে বুকে টেনে নেন আর তার দেখাশোনা করেন। মানুষ যেহেতু তার কাছেই জড়ো হয়, তাই বলা হয় যেন সে-ই তাদের জড়ো করছে। পুরো কথাটা তিনি বলেন উপমা হিসেবে।"
          },
          {
            "en": "The same verb was used of real children. Explaining this verse, Ibn 'Atiyyah cites a hadith that contains the command ikfitu sibyanakum, gather your children in. A narration with that wording is in Sahih al-Bukhari (3316), from Jabir ibn 'Abdullah (RA), where the Prophet ﷺ teaches households what to do as night comes on. It is not about this verse and does not explain it. It lets us hear the word at home: a parent calling a child indoors when it grows dark.",
            "bn": "এই একই ক্রিয়া সত্যিকারের শিশুদের বেলায়ও বলা হতো। আয়াতটির ব্যাখ্যায় ইবন আতিয়্যা একটি হাদীসের উল্লেখ করেন, যাতে আছে ইকফিতূ সিবইয়ানাকুম, তোমাদের শিশুদের কাছে টেনে নাও। এ শব্দে একটি বর্ণনা আছে সহীহ বুখারীতে (৩৩১৬), জাবির ইবন আবদুল্লাহ (রাঃ) থেকে। রাত নামলে ঘরের লোকেরা কী কী করবে, নবী ﷺ সেখানে তা শিখিয়েছেন। হাদীসটি এ আয়াত নিয়ে নয়, এর ব্যাখ্যাও নয়। তবে শব্দটা তাতে ঘরের ভেতর থেকে শোনা যায়: অন্ধকার নামছে, আর মা-বাবা সন্তানকে ডেকে ঘরে তুলছেন।"
          },
          {
            "en": "Ar-Razi's second sense, about what leaves the bodies of the living, belongs to the discussion at 77:25. His third is wider. The earth is a kifat for the living because it brings together what a person needs in the way of food and drink. All of that comes out of the earth, he says, and the buildings that gather benefits and keep off harm are built from it as well. On this reading the living are held by being provided for. A plate of rice and the wall behind it both belong to the verse.",
            "bn": "রাযীর দ্বিতীয় অর্থ জীবিতদের শরীর থেকে যা বেরোয় তা নিয়ে, সে আলোচনা ৭৭:২৫ আয়াতে আছে। তৃতীয় অর্থটি আরও বড়। পৃথিবী জীবিতদের জন্য কিফাত, কারণ মানুষের যা যা দরকার, খাবার হোক বা পানীয়, সব সে এক জায়গায় এনে দেয়। তিনি বলেন, এর সবই মাটি থেকে বেরোয়। আর যে দালানকোঠা মানুষের উপকার জড়ো করে, ক্ষতি ঠেকায়, তা-ও এই মাটি দিয়েই তৈরি। এ পাঠে জীবিতদের ধরে রাখা মানে তাদের প্রয়োজন মেটানো। সামনের ভাতের থালা আর পেছনের দেয়াল, দুটোই তখন এ আয়াতের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Third Case for Raising",
          "bn": "পুনরুত্থানের তৃতীয় সাক্ষ্য"
        },
        "p": [
          {
            "en": "Ibn 'Ashur then steps back to look at the passage as a whole. It sets out to establish the raising of the dead, he says, with three witnesses: the nations that passed away, the forming of a human being, and the return of everyone to the earth. The first two are treated at 77:16 and 77:20. At-Tantawi sees the same movement, and introduces these verses as a third way of showing that the raising is possible.",
            "bn": "এরপর ইবন আশূর একটু পেছনে সরে পুরো অংশটা একসঙ্গে দেখেন। তাঁর মতে কথা এখানে এগিয়েছে মৃতদের আবার ওঠানোর বিষয়টা প্রমাণ করতে, আর সাক্ষী আনা হয়েছে তিনটি: হারিয়ে যাওয়া জাতিগুলোর পরিণতি, মানুষের গড়ে ওঠা, আর সবার মাটিতে ফিরে যাওয়া। প্রথম দুটির আলোচনা আছে ৭৭:১৬ ও ৭৭:২০ আয়াতে। তানতাবীও একই গতি দেখেন। পুনরুত্থান যে সম্ভব, এ আয়াতগুলোকে তিনি তা দেখানোর তৃতীয় পথ বলে পরিচয় করান।"
          },
          {
            "en": "Ibn 'Ashur is careful about how much this proves. The deniers had claimed that the raising was impossible. These signs establish that it can happen, and once a thing is shown to be possible, the claim of impossibility falls. What is left, he says, is to look into the evidence that it will in fact take place. He adds that the question makes the listeners admit what they can see of the earth for themselves, and that what they see points to Allah alone as God.",
            "bn": "এতে কতটুকু প্রমাণ হয়, সে ব্যাপারে ইবন আশূর সাবধান। অস্বীকারকারীদের দাবি ছিল, পুনরুত্থান অসম্ভব। এসব নিদর্শন দেখিয়ে দেয় যে তা হতে পারে। আর কোনো কিছু সম্ভব প্রমাণ হলে তাকে অসম্ভব বলার দাবি আর টেকে না। এরপর বাকি থাকে, তা যে সত্যিই ঘটবে তার দলিলগুলো খতিয়ে দেখা। তিনি আরও বলেন, পৃথিবীতে যা তারা নিজের চোখে দেখে, প্রশ্নটা শ্রোতাদের মুখ থেকে তার স্বীকৃতি আদায় করে। আর যা তারা দেখে, তা জানিয়ে দেয় ইলাহ একমাত্র আল্লাহ।"
          },
          {
            "en": "Ar-Razi notices the order. The verses before recalled favours inside ourselves, and these recall favours in the world around us. The inner ones come first, because without life, hearing, sight and healthy limbs nothing outside could be enjoyed. The more the favours, he says, the uglier the offence, and so the woe returns at 77:28. That woe describes the deniers as this surah describes them. It licenses nothing against any living person or community, and it gives no one leave to pass a verdict on somebody in a grave.",
            "bn": "রাযীর নজর পড়ে ক্রমের দিকে। আগের আয়াতগুলো মনে করিয়েছিল আমাদের নিজেদের ভেতরের নিয়ামত, এগুলো মনে করায় চারপাশের জগতের নিয়ামত। ভেতরেরগুলো আগে এসেছে, কারণ জীবন, শোনা, দেখা আর সুস্থ হাত-পা না থাকলে বাইরের কিছুই ভোগ করা যেত না। তিনি বলেন, নিয়ামত যত বেশি, অপরাধ তত কুৎসিত। তাই ৭৭:২৮ আয়াতে দুর্ভোগের কথাটা ফিরে আসে। সে দুর্ভোগ অস্বীকারকারীদের বর্ণনা দেয়, এ সূরা যেভাবে তাদের বর্ণনা দিয়েছে সেভাবে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কিছুরই অনুমতি দেয় না। কবরে শোয়া কারও ব্যাপারে রায় দেওয়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered, Not Cast Away",
          "bn": "ফেলে দেওয়া নয়, ঢেকে রাখা"
        },
        "p": [
          {
            "en": "Ibn Kathir relays a short line from Mujahid here: it gathers in the dead person, so that nothing of him is seen. Ibn 'Ashur ties burial to an old story. Allah inspired it, he says, to the son of Adam (AS) when he had killed his brother; that is told at 5:31. He also takes from the verse that the dead are to be buried in the earth unless that cannot be done. That conclusion is his, and the details are for the jurists. Nobody whose dead could not be buried is blamed here.",
            "bn": "মুজাহিদের ছোট্ট একটা কথা ইবন কাসীর এখানে আনেন: মাটি মৃতকে নিজের ভেতরে টেনে নেয়, তার কিছুই আর দেখা যায় না। ইবন আশূর দাফনকে জুড়ে দেন পুরোনো এক ঘটনার সঙ্গে। তিনি বলেন, আদম (আঃ)-এর ছেলে যখন নিজের ভাইকে হত্যা করল, আল্লাহ তখন এটা তার মনে ঢেলে দিয়েছিলেন। সে কাহিনি আছে ৫:৩১ আয়াতের আলোচনায়। আয়াত থেকে তিনি এটাও নেন যে মৃতকে মাটিতে দাফন করতে হবে, যদি না তা অসম্ভব হয়। এ সিদ্ধান্ত তাঁর, আর খুঁটিনাটি ফকীহদের বিষয়। যাঁদের প্রিয়জনকে দাফন করা যায়নি, এখানে তাঁদের কাউকে দোষ দেওয়া হচ্ছে না।"
          },
          {
            "en": "None of the commentaries read here attaches to this verse a hadith about honouring the dead. One narration, not tied to the verse, does bring its two words together. Abu Dawud (3207) records from 'A'ishah (RA): \"The Messenger of Allah (ﷺ) said: Breaking a dead man's bone is like breaking it when he is alive.\" He gives no grading with it. The Arabic has mayyit, a dead person, and hayy, alive, the singulars of this verse's two plurals. The narration speaks of respect for the dead; no verdict on surgeons, post-mortems or organ donors is drawn from it here.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই মৃতের সম্মান নিয়ে কোনো হাদীস এ আয়াতের সঙ্গে জুড়ে দেয়নি। তবে একটি বর্ণনা আছে, আয়াতের সঙ্গে যুক্ত নয়, অথচ আয়াতের শব্দ দুটি তাতে একসঙ্গে এসেছে। আবু দাউদ (৩২০৭) আয়েশা (রাঃ) থেকে বর্ণনা করেন: \"রাসূলুল্লাহ ﷺ বলেছেন: মৃত মানুষের হাড় ভাঙা তার জীবিত অবস্থায় হাড় ভাঙার মতোই।\" (আমাদের অনুবাদ) আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি। আরবিতে আছে মাইয়িত, মৃত, আর হাইয়, জীবিত। এ আয়াতের দুটি বহুবচনের একবচন এ দুটিই। কথাটি মৃতের প্রতি সম্মানের; সার্জন, ময়নাতদন্ত বা অঙ্গদাতাদের ব্যাপারে এখানে তা থেকে কোনো রায় টানা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Someone You Love Lies There",
          "bn": "প্রিয় কেউ যখন মাটির নিচে"
        },
        "p": [
          {
            "en": "Some people will read this verse with a fresh grave in mind, and for them the second word may hurt. It may help to notice how it is placed, when the two words are read as people. The dead are not left out of the sentence. They stand one \"and\" away from the living, in the same question about what Allah has given. The verse says nothing about the state of any particular person in the grave, and nothing should be read into it. What it does say is that the earth which holds them was made by Him.",
            "bn": "কেউ কেউ আয়াতটি পড়বেন সদ্য দেওয়া একটা কবরের কথা মনে নিয়ে। দ্বিতীয় শব্দটা তাঁদের বুকে বাজতে পারে। শব্দ দুটিকে মানুষ অর্থে পড়লে, শব্দটা কোথায় বসেছে সেদিকে তাকালে হয়তো একটু সান্ত্বনা মেলে। মৃতদের বাক্য থেকে বাদ দেওয়া হয়নি। জীবিতদের থেকে তাঁরা মাত্র একটা 'ও' দূরে, আল্লাহর দান নিয়ে করা সেই একই প্রশ্নের ভেতরে। কবরে বিশেষ কোনো মানুষ কী অবস্থায় আছেন, আয়াত সে ব্যাপারে কিছু বলে না, আমাদেরও তা থেকে কিছু ধরে নেওয়া ঠিক নয়। আয়াত শুধু বলে, যে মাটি তাঁদের ধরে রেখেছে, তা আল্লাহরই বানানো।"
          },
          {
            "en": "Nor does the verse tell anyone to stop missing the person. Some have no grave to visit: their dead were never found, were lost at sea, were cremated, or lie in a far country. The verse passes no verdict on them, and none of them is outside the count of 19:94. What the living can still do is pray. It is again our own observation that 59:10 fits here, where believers ask forgiveness for themselves and for their brothers who went before them in faith. That prayer, like this verse, puts those who are here and those who have gone into one sentence.",
            "bn": "প্রিয় মানুষটার জন্য মন কাঁদা বন্ধ করতে হবে, এমন কথাও আয়াত কাউকে বলে না। কারও আবার যাওয়ার মতো কোনো কবরই নেই: তাঁদের প্রিয়জনকে আর খুঁজে পাওয়া যায়নি, কেউ সাগরে হারিয়ে গেছেন, কাউকে দাহ করা হয়েছে, কেউ শুয়ে আছেন দূরের কোনো দেশে। আয়াত তাঁদের ব্যাপারে কোনো রায় দেয় না, আর তাঁদের কেউ ১৯:৯৪ আয়াতের গোনার বাইরেও নন। জীবিতরা এখনো যা করতে পারে তা হলো দোয়া। এখানে ৫৯:১০ আয়াতটি যে মানায়, এটাও আমাদের নিজেদের পর্যবেক্ষণ। সেখানে মুমিনরা ক্ষমা চায় নিজেদের জন্য, আর সেই ভাইদের জন্য যাঁরা ঈমান নিয়ে আগে চলে গেছেন। এ আয়াতের মতো সেই দোয়াও যারা আছে আর যারা চলে গেছে তাদের একটি বাক্যে রাখে।"
          },
          {
            "en": "So the two words come back to the reader. Today I am in the first of them. I eat what the earth brings up and sleep under a roof made from it, and the people I should thank or make peace with are mostly still in that word with me. Some day I will be in the second. The passage around the verse was spoken to people who thought the second word was the last. It answers that He who made the earth gather us can bring us out of it again.",
            "bn": "শব্দ দুটি তাই শেষে পাঠকের কাছেই ফেরে। আজ আমি আছি প্রথমটিতে। মাটি যা ফলায় তা খাই, মাটি দিয়ে গড়া ছাদের নিচে ঘুমাই। যাঁদের ধন্যবাদ দেওয়ার কথা, যাঁদের সঙ্গে মিটমাট করার কথা, তাঁদের বেশির ভাগই এখনো আমার সঙ্গে এই শব্দেই আছেন। একদিন আমি থাকব দ্বিতীয়টিতে। আয়াতের আশপাশের কথাগুলো বলা হয়েছিল এমন লোকদের, যারা ভাবত দ্বিতীয় শব্দটাই শেষ। জবাব আসে, যিনি পৃথিবীকে দিয়ে আমাদের জড়ো করান, তিনি সেখান থেকে আবার আমাদের বের করেও আনতে পারেন।"
          }
        ]
      }
    ]
  },
  "77:27": {
    "sections": [
      {
        "h": {
          "en": "Two Gifts Laid on the Ground",
          "bn": "মাটির উপর আরও দুই দান"
        },
        "p": [
          {
            "en": "Wa ja'alna fiha rawasiya shamikhatin wa asqaynakum ma'an furata: and We placed in it lofty, firm ones, and gave you sweet water to drink. The verse is seven Arabic words in two clauses joined by and, with Allah speaking as We in both. The pronoun fiha, in it, points back to the earth; at-Tabari and al-Qurtubi both supply the word, fi al-ard. The ground has just been named in 77:25 and 77:26, a question treated in its own place, and this verse sets two further gifts on it.",
            "bn": "ওয়া জাআলনা ফীহা রাওয়াসিয়া শামিখাতিওঁ ওয়া আসকাইনাকুম মাআন ফুরাতা: আর আমি তাতে স্থাপন করেছি অনড় সুউচ্চ পর্বতমালা, আর তোমাদের পান করিয়েছি মিঠা পানি। আরবিতে আয়াতটি সাতটি শব্দের। দুটি অংশ, মাঝখানে একটি 'আর', আর দুই অংশেই আল্লাহ কথা বলছেন 'আমি' বলে। ফীহা মানে তাতে, আর এই 'তা' হলো পৃথিবী। তাবারী ও কুরতুবী দুজনেই শব্দটা জুড়ে দেন: ফিল আরদ, পৃথিবীতে। মাটির কথা এসেছে ঠিক আগে, ৭৭:২৫ ও ৭৭:২৬ আয়াতে। সে প্রশ্নের আলোচনা তার নিজের জায়গায়। এ আয়াত সেই মাটির উপর আরও দুটি দান রাখে।"
          },
          {
            "en": "The Muyassar reads 77:25 to 77:27 as a single question. Have We not made this earth you live on hold the living on its back and the dead in its belly, and placed in it firm, high mountains so that it does not shake with you, and given you sweet water, easy to swallow? Then 77:28 brings the refrain: woe that Day to the deniers. The passage moves as 77:20 to 77:24 did, from what the listener can see to the warning. This article follows the two gifts, then the line after them.",
            "bn": "মুয়াসসার ৭৭:২৫ থেকে ৭৭:২৭ পর্যন্ত পুরোটাকে একটি প্রশ্ন হিসেবে পড়ে। যে পৃথিবীতে তোমরা বাস করো, আমি কি তাকে এমন করিনি যে তার পিঠে থাকে জীবিতরা আর পেটে মৃতরা? তাতে কি বসাইনি উঁচু অনড় পাহাড়, যাতে তা তোমাদের নিয়ে দুলে না ওঠে? আর তোমাদের কি পান করাইনি মিঠা, সহজে গলা দিয়ে নামে এমন পানি? এরপর ৭৭:২৮ আয়াতে আসে সেই ধুয়া: সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। ৭৭:২০ থেকে ৭৭:২৪ আয়াতেও ধারা ছিল এমনই। শ্রোতা যা চোখে দেখে, সেখান থেকে সতর্কবাণীতে। এ লেখা দান দুটির পিছু নেবে, তারপর তাদের পরের লাইনটির।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm Ones With No Noun",
          "bn": "নামহীন অনড়েরা"
        },
        "p": [
          {
            "en": "The verse names the gift with two describing words and no noun: rawasi, firm ones, and shamikhat, lofty ones. The commentators supply the noun, and all of them supply the same one. Qatada, in a report at-Tabari carries, says only ya'ni al-jibal, he means the mountains. Al-Qurtubi writes the same words and then defines the first: al-rawasi al-thawabit, the rawasi are the firm, fixed ones. At-Tabari, in his own paraphrase, writes jibalan thabitatin fiha, mountains standing fixed in it. The Muyassar has jibalan thawabit, and al-Baghawi simply jibalan, mountains.",
            "bn": "আয়াতে দানটির পরিচয় দুটি বিশেষণে, কোনো বিশেষ্য নেই: রাওয়াসি মানে অনড়েরা, আর শামিখাত মানে সুউচ্চেরা। বিশেষ্যটা জুড়ে দেন তাফসীরকারেরা, আর সবাই একই শব্দ জোড়েন। তাবারী কাতাদার একটি বর্ণনা আনেন, তাতে শুধু এটুকু: ইয়া'নী আল-জিবাল, অর্থাৎ পাহাড়। কুরতুবীও একই কথা লেখেন, তারপর প্রথম শব্দের সংজ্ঞা দেন: আর-রাওয়াসি আছ-ছাওয়াবিত, রাওয়াসি হলো যেগুলো স্থির ও অটল। তাবারী নিজের ভাষায় লেখেন: জিবালান ছাবিতাতিন ফীহা, পৃথিবীতে গেঁথে থাকা পাহাড়। মুয়াসসার লেখে জিবালান ছাওয়াবিত, আর বাগাভী শুধু জিবালান, পাহাড়।"
          },
          {
            "en": "As-Sa'di reads the word the other way round. For him the rawasi are jibalan tursi al-ard, mountains that anchor the earth, li-alla tamida bi-ahliha, so that it does not sway with its people, and he adds fa-thabbataha Allah, so Allah made it steady. Ibn Kathir writes al-jibal rasa biha al-ard, the mountains by which He made the earth firm, li-alla tamida wa tadtarib, so that it does not sway and shake. On at-Tabari's and al-Qurtubi's gloss the mountains are fixed; on as-Sa'di's and Ibn Kathir's they fix the earth.",
            "bn": "সা'দী শব্দটা পড়েন উল্টো দিক থেকে। তাঁর কাছে রাওয়াসি হলো জিবালান তুরসিল আরদ, যে পাহাড় পৃথিবীকে নোঙর করে রাখে, লি-আল্লা তামীদা বি-আহলিহা, যাতে তা বাসিন্দাদের নিয়ে দুলে না যায়। সঙ্গে যোগ করেন: ফা-ছাব্বাতাহাল্লাহ, এভাবে আল্লাহ তাকে স্থির করেছেন। ইবন কাসীর লেখেন: আল-জিবাল রাসা বিহাল আরদ, যে পাহাড় দিয়ে তিনি পৃথিবীকে অটল করেছেন, লি-আল্লা তামীদা ওয়া তাদতারিব, যাতে তা না দোলে, না কাঁপে। তাবারী আর কুরতুবীর ব্যাখ্যায় পাহাড় নিজে অটল। সা'দী আর ইবন কাসীরের ব্যাখ্যায় পাহাড় পৃথিবীকে অটল রাখে।"
          },
          {
            "en": "The two glosses do not compete; the word bears both. What matters is where the purpose clause appears. Three of the sources for this verse give it: Ibn Kathir, as-Sa'di and the Muyassar, whose wording is li-alla tadtariba bikum, so that it does not shake with you. At-Tabari, al-Qurtubi and al-Baghawi give no purpose here at all. None of the seven says how the steadying works, and this article adds nothing to what they say. The fuller treatment of mountains as what holds the earth still is read at 50:7 and 31:10.",
            "bn": "দুই ব্যাখ্যার মধ্যে কোনো বিরোধ নেই, শব্দটা দুটো অর্থই বহন করে। দেখার বিষয় হলো, উদ্দেশ্যের কথাটা কোথায় আছে। এ আয়াতের তিনটি উৎস তা বলে: ইবন কাসীর, সা'দী আর মুয়াসসার। মুয়াসসারের ভাষা: লি-আল্লা তাদতারিবা বিকুম, যাতে তা তোমাদের নিয়ে কেঁপে না ওঠে। তাবারী, কুরতুবী আর বাগাভী এখানে কোনো উদ্দেশ্যের কথাই বলেন না। স্থির রাখার কাজটা কীভাবে ঘটে, সাতটি উৎসের কোনোটিই তা বলে না, আর এ লেখাও তাদের কথার বাইরে কিছু যোগ করে না। পাহাড় যে পৃথিবীকে স্থির রাখে, সে আলোচনা বিস্তারিত পড়া যাবে ৫০:৭ ও ৩১:১০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "How High Is Shamikh?",
          "bn": "শামিখ কতটা উঁচু?"
        },
        "p": [
          {
            "en": "The second word draws more glosses than the first. At-Tabari gives a pair, badhikhatin shahiqatin, towering and soaring. By a chain ending in Ibn 'Abbas he brings: jibalan mushrifatin, mountains that look down over what lies around them. Al-Baghawi and the Muyassar both write 'aliyat, high. Al-Qurtubi writes al-tiwal, the tall ones. As-Sa'di alone gives two dimensions, al-tiwal al-'irad, tall and broad.",
            "bn": "প্রথম শব্দের চেয়ে দ্বিতীয় শব্দের ব্যাখ্যা বেশি। তাবারী দেন একজোড়া শব্দ: বাযিখাতিন শাহিকাতিন, আকাশছোঁয়া, সুউচ্চ। ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো এক সূত্রে তিনি আনেন: জিবালান মুশরিফাতিন, এমন পাহাড় যা চারপাশের সবকিছুর উপর দিয়ে তাকিয়ে থাকে। বাগাভী ও মুয়াসসার দুজনেই লেখেন আলিয়াত, উঁচু। কুরতুবী লেখেন আত-তিওয়াল, দীর্ঘ। শুধু সা'দী দুটো মাপ দেন: আত-তিওয়াল আল-ইরাদ, লম্বা ও চওড়া।"
          },
          {
            "en": "Al-Qurtubi then gives the word's everyday use: wa minhu yuqalu shamakha bi-anfihi idha rafa'ahu kibran, from it people say that a man shamakha with his nose when he raises it in pride. He draws no lesson from it, and none is claimed for him. A reader may still notice what the verse sets beside that usage. The mountain's height was placed there; ja'alna, We placed, is the verb that governs it. A man who raises his nose has nothing of that kind to point to, since nothing in him was set up by his own hand.",
            "bn": "এরপর কুরতুবী শব্দটির দৈনন্দিন ব্যবহার দেখান: ওয়া মিনহু ইউকালু শামাখা বি-আনফিহী ইযা রাফাআহু কিবরান। অর্থাৎ কেউ অহংকারে নাক উঁচু করলে বলা হয়, সে শামাখা করেছে। কুরতুবী এ থেকে কোনো শিক্ষা টানেন না, তাঁর নামে কোনো শিক্ষা দাবিও করা হচ্ছে না। তবু পাঠক খেয়াল করতে পারেন, আয়াত ওই ব্যবহারের পাশে কী রাখছে। পাহাড়ের উচ্চতা বসিয়ে দেওয়া হয়েছে। যে ক্রিয়ার অধীনে এটা এসেছে, তা হলো জাআলনা, আমি স্থাপন করেছি। নাক উঁচু করা মানুষের হাতে এমন কিছু নেই যা দেখিয়ে সে গর্ব করতে পারে, কারণ তার ভেতরের কোনো কিছুই সে নিজের হাতে বসায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sweet, Clear, Easy to Swallow",
          "bn": "মিঠা, স্বচ্ছ, সহজে গেলা যায়"
        },
        "p": [
          {
            "en": "Then the second gift: wa asqaynakum ma'an furata, and We gave you sweet water to drink. On furat the early readers agree on a single word. At-Tabari glosses it 'adhban, sweet, and backs the gloss with three reports, from Ibn 'Abbas, from Mujahid and from Qatada, each saying 'adhban. He adds that the people of interpretation said the like. Ibn Kathir and as-Sa'di both write 'adhban zulalan, sweet and clear. The Muyassar writes 'adhban sa'ighan, sweet and easy to swallow, and al-Baghawi keeps to the single word 'adhban.",
            "bn": "এরপর দ্বিতীয় দান: ওয়া আসকাইনাকুম মাআন ফুরাতা, আর তোমাদের পান করিয়েছি মিঠা পানি। ফুরাত শব্দের অর্থে পূর্বসূরিরা এক শব্দে একমত। তাবারী এর ব্যাখ্যা করেন আযবান, মিঠা। নিজের ব্যাখ্যার পক্ষে তিনি আনেন তিনটি বর্ণনা: ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা থেকে, প্রত্যেকেই বলেছেন আযবান। সঙ্গে বলেন, তাফসীরবিদেরা এমনটাই বলেছেন। ইবন কাসীর ও সা'দী দুজনেই লেখেন আযবান যুলালান, মিঠা ও স্বচ্ছ। মুয়াসসার লেখে আযবান সাইগান, মিঠা আর সহজে গলা দিয়ে নামে। বাগাভী থাকেন এক শব্দেই: আযবান।"
          },
          {
            "en": "Al-Qurtubi looks at the verb as well as the noun. He glosses asqaynakum as ja'alna lakum suqyan, We made for you a supply to drink from, and defines furat as the sweet water that is drunk and with which crops are watered. On his reading the gift is not a single cup handed over but a standing provision, reaching the field as well as the mouth. He then sums up the verse in a single line: khalaqna al-jibal wa anzalna al-ma' al-furat, We created the mountains and sent down the sweet water.",
            "bn": "কুরতুবী শুধু বিশেষ্য নয়, ক্রিয়াটার দিকেও তাকান। আসকাইনাকুম-এর অর্থ তিনি করেন জাআলনা লাকুম সুকইয়ান, তোমাদের জন্য পান করার ব্যবস্থা করে দিয়েছি। আর ফুরাতের সংজ্ঞা দেন: সেই মিঠা পানি, যা মানুষ পান করে আর যা দিয়ে ফসলে সেচ দেওয়া হয়। তাঁর পাঠে দানটা এক গ্লাস পানি হাতে তুলে দেওয়া নয়। এ এক স্থায়ী ব্যবস্থা, যা মুখ পর্যন্ত পৌঁছায়, ক্ষেত পর্যন্তও। তারপর এক লাইনে তিনি পুরো আয়াতের সারকথা বলেন: খালাকনাল জিবালা ওয়া আনযালনাল মাআল ফুরাত, আমি পাহাড় সৃষ্টি করেছি আর মিঠা পানি নাযিল করেছি।"
          },
          {
            "en": "Where does the water come from? Ibn Kathir names two sources in a single clause: min al-sahab aw mimma anba'ahu min 'uyun al-ard, from the clouds, or from what He made gush out of the springs of the earth. As-Sa'di, after his gloss, quotes 56:68 to 56:70: have you seen the water you drink, did you bring it down from the rain-clouds or are We the ones who bring it down? If We willed, We could make it bitter; so why do you not give thanks? That passage is read at 56:69 and is not retold here.",
            "bn": "পানি আসে কোথা থেকে? ইবন কাসীর এক বাক্যে দুটি উৎসের নাম বলেন: মিনাস সাহাব আও মিম্মা আনবাআহু মিন উয়ূনিল আরদ, মেঘ থেকে, অথবা মাটির ঝরনা থেকে যা তিনি উৎসারিত করেছেন। সা'দী নিজের ব্যাখ্যার পর উদ্ধৃত করেন ৫৬:৬৮ থেকে ৫৬:৭০ আয়াত: যে পানি তোমরা পান করো, তা কি তোমরা মেঘ থেকে নামিয়েছ, নাকি আমিই নামাই? চাইলে আমি তা লোনা-তিতা করে দিতে পারতাম, তবু কেন তোমরা শোকর করো না? ওই আয়াতগুলোর আলোচনা আছে ৫৬:৬৯ আয়াতে, এখানে তা আর বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Shared With a River",
          "bn": "যে শব্দ একটি নদীরও নাম"
        },
        "p": [
          {
            "en": "Furat is also the name of a river, the Euphrates, and both at-Tabari and al-Qurtubi bring reports that touch it. At-Tabari, after his gloss, relays a report from Ibn 'Abbas by a chain through 'Ikrima: from four rivers, Sayhan, Jayhan, the Nile and the Euphrates; every water the son of Adam drinks is from these rivers, and they come out from under a rock near Bayt al-Maqdis. It is a Companion's statement as at-Tabari carries it, not words of the Prophet ﷺ. At-Tabari gives it no grading and does not adopt it; his own gloss stays 'adhban.",
            "bn": "ফুরাত একটি নদীরও নাম, ইউফ্রেটিস। তাবারী ও কুরতুবী দুজনেই এ নিয়ে কিছু বর্ণনা আনেন। তাবারী নিজের ব্যাখ্যার পর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা উল্লেখ করেন: পানি আসে চারটি নদী থেকে, সাইহান, জাইহান, নীল আর ফুরাত। আদমসন্তান যে পানিই পান করে, তা এই নদীগুলোরই। আর নদীগুলো বের হয় বাইতুল মাকদিসের কাছে একটি পাথরের নিচ থেকে। তাবারী যেভাবে এনেছেন, তাতে এটা একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। তাবারী এর কোনো মান নির্ধারণ করেন না, গ্রহণও করেন না। তাঁর নিজের ব্যাখ্যা আযবান, মিঠা, সেখানেই থাকে।"
          },
          {
            "en": "Al-Qurtubi brings two items. The first is a saying of Abu Hurayra, introduced only with in some hadith, that names rivers of Paradise in the earth; he gives no collection and no chain, so it is noted and not used. The second he cites to Sahih Muslim, and it is confirmed there (Muslim 2839): Abu Huraira reported Allah's Messenger (ﷺ) as saying: Saihan, Jaihan, Euphrates and Nile are all among the rivers of Paradise. Muslim placed it in his Sahih. The same narration is read at 26:57.",
            "bn": "কুরতুবী দুটি জিনিস আনেন। প্রথমটি আবু হুরায়রা (রাঃ)-এর একটি উক্তি, যা তিনি শুধু 'কোনো এক হাদীসে' বলে শুরু করেন। তাতে পৃথিবীতে জান্নাতের কিছু নদীর নাম আছে। কুরতুবী কোনো গ্রন্থ বা সনদের নাম দেন না, তাই এখানে কেবল উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। দ্বিতীয়টির সূত্র তিনি দেন সহীহ মুসলিম, আর সেখানে তা পাওয়া যায় (মুসলিম ২৮৩৯): আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: সাইহান, জাইহান, ফুরাত ও নীল, প্রতিটিই জান্নাতের নদীগুলোর একটি। মুসলিম এটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। একই হাদীস পড়া যাবে ২৬:৫৭ আয়াতে।"
          },
          {
            "en": "What does the hadith add to this verse? Only what al-Qurtubi uses it for: the water the verse calls furat shares its name with a river the Prophet ﷺ counted among the rivers of Paradise. The hadith does not explain the verse's word, and none of the commentators reads ma'an furata as meaning that river alone. The verse speaks of every sweet water given to drink; the river is one water among them.",
            "bn": "এ হাদীস আয়াতে কী যোগ করে? কুরতুবী যে কাজে এটা ব্যবহার করেছেন, শুধু সেটুকু। আয়াত যে পানিকে ফুরাত বলছে, সেই নাম এমন এক নদীরও, যাকে নবী ﷺ জান্নাতের নদীগুলোর মধ্যে গুনেছেন। হাদীসটি আয়াতের শব্দের ব্যাখ্যা নয়। কোনো তাফসীরকারই মাআন ফুরাতা বলতে কেবল ওই নদীকে বোঝেননি। আয়াতের কথা সব মিঠা পানির, যা মানুষকে পান করানো হয়েছে। নদীটা তার মধ্যে একটি মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater Wonders Than the Raising",
          "bn": "পুনরুত্থানের চেয়েও বড় বিস্ময়"
        },
        "p": [
          {
            "en": "Why set mountains and water in a surah about the Day of Decision? Al-Qurtubi answers in one sentence, right after his summary of the verse: wa hadhihi al-umur a'jabu min al-ba'th, and these matters are more wondrous than the resurrection. Al-Baghawi, commenting on 77:28, gives the same thought to Muqatil: wa hadha kulluhu a'jabu min al-ba'th, and all of this is more wondrous than the resurrection. Muqatil's kulluhu, all of it, reads most naturally as gathering what came since the last refrain: the ground, the mountains and the water.",
            "bn": "কিয়ামতের ফয়সালার দিন নিয়ে যে সূরা, তাতে পাহাড় আর পানির কথা কেন? কুরতুবী উত্তর দেন এক বাক্যে, আয়াতের সারকথা বলার ঠিক পরেই: ওয়া হাযিহিল উমূরু আ'জাবু মিনাল বা'ছ, আর এ বিষয়গুলো পুনরুত্থানের চেয়েও বেশি বিস্ময়কর। বাগাভী ৭৭:২৮ আয়াতের আলোচনায় একই কথা আনেন মুকাতিলের নামে: ওয়া হাযা কুল্লুহু আ'জাবু মিনাল বা'ছ, এসবই পুনরুত্থানের চেয়ে বেশি বিস্ময়কর। মুকাতিলের 'কুল্লুহু', এসবই, শব্দটিকে স্বাভাবিকভাবে পড়া যায় আগের ধুয়ার পর থেকে যা এসেছে তার সমষ্টি হিসেবে: মাটি, পাহাড় আর পানি।"
          },
          {
            "en": "Neither of them spells out the reasoning, but the shape of it is plain from the sentence. The listener who doubted that the dead would rise had never doubted the mountain on his horizon or the water in his cup. Both are larger works, by this reading, than the one he denied. The verse does not argue the point; it shows him what he already accepts and lets the comparison do its work. That is why the refrain can follow at once, without a word of argument in between.",
            "bn": "দুজনের কেউই যুক্তিটা খুলে বলেননি, তবে বাক্যের গড়ন থেকেই তা পরিষ্কার। যে শ্রোতা মৃতদের আবার জীবিত হওয়ায় সন্দেহ করত, সে কখনো দিগন্তের পাহাড় বা হাতের পানির পাত্র নিয়ে সন্দেহ করেনি। এই ব্যাখ্যা অনুযায়ী দুটোই সেই কাজের চেয়ে বড়, যা সে অস্বীকার করছিল। আয়াত তর্কে নামে না। সে যা আগে থেকেই মেনে নিয়েছে, শুধু সেটাই চোখের সামনে রাখে, আর তুলনাটা নিজের কাজ নিজেই করে। তাই মাঝখানে যুক্তির একটি কথাও না বলে সঙ্গে সঙ্গে ধুয়াটা আসতে পারে।"
          },
          {
            "en": "Ibn Kathir frames the same step differently. On 77:28 he writes: ay waylun li-man ta'ammala hadhihi al-makhluqat al-dallah 'ala 'azamati khaliqiha thumma ba'da hadha yastamirru 'ala takdhibihi wa kufrih, woe to whoever reflects on these created things that point to the greatness of their Creator, and then after this persists in his denial and disbelief. For him the mountains and the water are evidence, dallah, pointing beyond themselves. The woe falls on the one who has looked and still turns away.",
            "bn": "ইবন কাসীর একই ধাপটা দেখান অন্যভাবে। ৭৭:২৮ আয়াতে তিনি লেখেন: আই ওয়াইলুন লি-মান তাআম্মালা হাযিহিল মাখলূকাতিদ দাল্লাতি আলা আযামাতি খালিকিহা, ছুম্মা বা'দা হাযা ইয়াসতামিররু আলা তাকযীবিহী ওয়া কুফরিহ। অর্থাৎ দুর্ভোগ তার জন্য, যে এই সৃষ্টিগুলো নিয়ে ভাবে, যা স্রষ্টার মহত্ত্বের দিকে ইশারা করে, তারপরও মিথ্যারোপ আর কুফরিতে অটল থাকে। তাঁর কাছে পাহাড় আর পানি প্রমাণ, দাল্লাহ, যা নিজেদের ছাড়িয়ে অন্য কিছুর দিকে দেখায়। দুর্ভোগ নামে তার উপর, যে দেখেছে, তবু মুখ ফিরিয়ে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Woe Measured to the Denial",
          "bn": "অস্বীকারের মাপে দুর্ভোগ"
        },
        "p": [
          {
            "en": "The refrain that follows, 77:28, is the same three words the surah has already used: waylun yawma'idhin lil-mukadhdhibin, woe that Day to the deniers. Here the commentators tie it to what has just been shown. At-Tabari: woe that Day to those who deny these favours that I bestowed on you from My creation, disbelieving in them. As-Sa'di: woe to them despite the favours Allah showed them, which He alone grants and with which He singled them out, and they met them with denial. On both readings the denial named here is the denial of a gift.",
            "bn": "পরের আয়াত ৭৭:২৮ সেই তিনটি শব্দের ধুয়া, যা সূরায় আগেও এসেছে: ওয়াইলুঁই ইয়াওমাইযিল লিল মুকাযযিবীন, সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। এখানে তাফসীরকারেরা একে সদ্য দেখানো জিনিসগুলোর সঙ্গে বাঁধেন। তাবারী বলেন: সেদিন দুর্ভোগ তাদের, যারা আমার সৃষ্টি থেকে তোমাদের দেওয়া এই নিয়ামতগুলো অস্বীকার করে, এগুলোর প্রতি কুফরি করে। সা'দী বলেন: আল্লাহ তাদের যে নিয়ামত দেখিয়েছেন, যা তিনি একাই দেন আর বিশেষ করে তাদেরই দিয়েছেন, তার জবাবে তারা দিয়েছে মিথ্যারোপ। দুই ব্যাখ্যাতেই এখানকার অস্বীকার মানে দানকে অস্বীকার।"
          },
          {
            "en": "So the passage carries two emphases, and the sources leave them side by side. At-Tabari and as-Sa'di put the weight on ingratitude: the gift was met with denial. Al-Qurtubi and Muqatil put it on proof: the gift is greater than the Return, so denying the Return makes no sense. Ibn Kathir sits close to the second, with the created things as evidence. None of them rejects the other's emphasis, and this article does not choose between them.",
            "bn": "তাহলে এ অংশে জোর পড়ে দুই জায়গায়, আর উৎসগুলো দুটোকে পাশাপাশি রেখে দেয়। তাবারী ও সা'দী জোর দেন অকৃতজ্ঞতায়: দানের জবাবে এসেছে অস্বীকার। কুরতুবী ও মুকাতিল জোর দেন প্রমাণে: দানটা পুনরুত্থানের চেয়েও বড়, তাই পুনরুত্থান অস্বীকারের কোনো যুক্তি নেই। ইবন কাসীর দ্বিতীয়টির কাছাকাছি, তাঁর কাছে সৃষ্টিগুলো প্রমাণ। কেউই অন্যের জোরকে নাকচ করেন না, আর এ লেখাও তাঁদের মধ্যে কোনো একটিকে বেছে নেয় না।"
          },
          {
            "en": "Al-Qurtubi's note on the refrain explains why it returns. He says it is repeated at each sign because the woe is divided among the deniers according to their denial: whoever denies one thing has a punishment beyond his denial of another, and some denials are graver, so each receives woe in that measure, which is His word jaza'an wifaqa, a fitting recompense (78:26). He also relays, without chain or collection, that wayl is a valley in Jahannam, with a report raised to the Prophet ﷺ; it is not graded there, and nothing here rests on it.",
            "bn": "ধুয়াটা কেন বারবার ফিরে আসে, কুরতুবী তার ব্যাখ্যা দেন। তাঁর মতে প্রতিটি নিদর্শনের পর এটা আসে, কারণ দুর্ভোগ মিথ্যারোপকারীদের মধ্যে ভাগ করা হয় তাদের অস্বীকারের মাপে। যে এক জিনিস অস্বীকার করে, অন্য জিনিস অস্বীকারের শাস্তির বাইরে তার জন্য আলাদা শাস্তি আছে। আর কোনো কোনো অস্বীকার বেশি গুরুতর। তাই প্রত্যেকে দুর্ভোগ পায় সেই মাপে। এটাই আল্লাহর বাণী জাযাআঁও ওয়িফাকা, যথাযথ প্রতিফল (৭৮:২৬)। কুরতুবী সনদ বা গ্রন্থের নাম ছাড়া এ কথাও আনেন যে ওয়াইল জাহান্নামের একটি উপত্যকা, সঙ্গে নবী ﷺ-এর দিকে সম্পৃক্ত একটি বর্ণনা। সেখানে এর কোনো মান বলা নেই, আর এখানে এর উপর কিছুই দাঁড় করানো হয়নি।"
          },
          {
            "en": "The refrain describes the deniers as the text describes them, on that Day, and it licenses nothing against any living person or community. No reader is handed a list on which to place a neighbour. The verse before it has just reminded every listener of water drunk and ground stood on, and the question the woe leaves behind is about the reader's own response to those gifts, not about anyone else's.",
            "bn": "ধুয়াটি মিথ্যারোপকারীদের বর্ণনা দেয় যেভাবে আয়াত দিয়েছে, সেই দিনের প্রেক্ষাপটে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো অনুমতি দেয় না। কোনো পাঠকের হাতে এমন তালিকা দেওয়া হয়নি, যাতে সে প্রতিবেশীর নাম বসাবে। ঠিক আগের আয়াত প্রত্যেক শ্রোতাকে মনে করিয়ে দিয়েছে কোন পানি সে পান করে, কোন মাটিতে দাঁড়িয়ে থাকে। দুর্ভোগের কথা যে প্রশ্ন রেখে যায়, তা পাঠকের নিজের জবাব নিয়ে, অন্য কারও নয়।"
          }
        ]
      }
    ]
  },
  "77:31-32": {
    "sections": [
      {
        "h": {
          "en": "Marched Towards a Shadow",
          "bn": "ছায়ার দিকে হাঁকিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Two commands frame these verses. In 77:29 the deniers are told intaliqu: set off towards what you used to call a lie. In 77:30 the order comes again, this time with a destination: a shadow of three branches. Al-Muyassar spells out the scene. On the Day of Resurrection the disbelievers are told to go on to the punishment of Jahannam they denied in the world, and to take shade in the smoke of Jahannam, from which three pieces branch off. Verse 31 then says what kind of shade it is.",
            "bn": "এ আয়াতগুলোর আগে আছে দুটি হুকুম, সেগুলোই প্রেক্ষাপট তৈরি করে। ৭৭:২৯ আয়াতে অস্বীকারকারীদের বলা হয়, ইনতালিকূ: চলো সেই জিনিসের দিকে, যাকে তোমরা মিথ্যা বলতে। ৭৭:৩০ আয়াতে একই হুকুম আবার আসে, এবার গন্তব্যসহ: তিন শাখাওয়ালা এক ছায়া। মুয়াসসার দৃশ্যটা খুলে বলে। কিয়ামতের দিন কাফিরদের বলা হবে, দুনিয়ায় যে জাহান্নামের আযাবকে তোমরা অস্বীকার করতে, সেদিকে চলো। চলো, জাহান্নামের ধোঁয়ার নিচে ছায়া নাও, যা থেকে তিনটি টুকরো বেরিয়ে আলাদা হয়ে গেছে। সে ছায়া কেমন, ৩১ নম্বর আয়াত তা জানিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir names it the same way: the shade of the smoke that faces the flame. The English abridgement of his tafsir gives the picture of a flame rising and climbing with smoke, which by its severity and force splits into three columns. The two verses studied here describe that shade and then the Fire behind it: la zalilin wa la yughni mina l-lahab, no shading and no help against the flame; then innaha tarmi bi-shararin ka-l-qasr, it throws sparks like al-qasr. What al-qasr means divides the commentators more than anything else here.",
            "bn": "ইবন কাসীরও একে একই নাম দেন: আগুনের শিখার মুখোমুখি থাকা ধোঁয়ার ছায়া। তাঁর তাফসীরের ইংরেজি সংক্ষেপে ছবিটা এমন: আগুনের শিখা ধোঁয়া নিয়ে উপরে উঠছে, আর প্রচণ্ডতা ও জোরের কারণে তিনটি স্তম্ভে ভাগ হয়ে যাচ্ছে। এখানে আলোচ্য দুটি আয়াত প্রথমে সেই ছায়ার বর্ণনা দেয়, তারপর তার পেছনের আগুনের। লা যালীলিন ওয়া লা ইউগনী মিনাল লাহাব: ছায়াও দেয় না, শিখা থেকেও বাঁচায় না। তারপর ইন্নাহা তারমী বিশারারিন কালকাসর: সে আগুন কাসরের মতো স্ফুলিঙ্গ ছুড়ে মারে। এই কাসর মানে কী, তা নিয়েই তাফসীরকারদের মতভেদ সবচেয়ে বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Shade in Name Only",
          "bn": "নামেই শুধু ছায়া"
        },
        "p": [
          {
            "en": "At-Tabari reads la zalil as: it does not shade them from the Fire's heat, and wa la yughni mina l-lahab as: it does not shelter them from its flame. Al-Qurtubi says it is not like the shade that guards against the heat of the sun, and it repels nothing of the flame of Jahannam. He defines lahab as what rises above a fire when it blazes, red, yellow and green. Al-Baghawi cites al-Kalbi: it does not turn the flame of Jahannam away from you. When they seek its shade, it keeps none of the heat off them.",
            "bn": "তাবারী লা যালীলের অর্থ করেন: আগুনের তাপ থেকে তা তাদের ছায়া দেয় না। আর ওয়া লা ইউগনী মিনাল লাহাবের অর্থ: তার শিখা থেকে তাদের আড়াল করে না। কুরতুবী বলেন, রোদের তাপ থেকে বাঁচানো ছায়ার মতো এটা নয়, জাহান্নামের শিখার কিছুই তা ঠেকায় না। লাহাবের সংজ্ঞাও তিনি দেন: আগুন দাউ দাউ করে জ্বলে উঠলে তার উপরে যা ওঠে, লাল, হলুদ আর সবুজ। বাগাভী কালবীর কথা আনেন: সে ছায়া জাহান্নামের শিখাকে তোমাদের থেকে ফেরাবে না। মানে, তারা সেই ছায়ার নিচে আশ্রয় নিলেও শিখার তাপ একটুও সরবে না।"
          },
          {
            "en": "As-Sa'di takes the words past heat alone. La zalil, he says, means there is no rest in that shade and no calm; and it does not help whoever stays in it against the flame, because the flame has already surrounded him, right and left and from every side. He sets beside it 39:16, canopies of fire above them and canopies beneath, and 7:41, a bed of Jahannam with coverings over them. Ibn Kathir's phrase is shorter still: the smoke is not shading in itself. The word that promises cover is the thing that fails.",
            "bn": "সা'দী কথাটাকে শুধু তাপের মধ্যে আটকে রাখেন না। তাঁর মতে লা যালীল মানে সেই ছায়ায় কোনো আরাম নেই, কোনো স্থিরতাও নেই। আর যে সেখানে থাকে, শিখা থেকে তা তাকে বাঁচায় না, কারণ শিখা আগেই তাকে ডানে, বামে, সব দিক থেকে ঘিরে ফেলেছে। পাশে তিনি রাখেন ৩৯:১৬ আয়াত: তাদের উপরে আগুনের আচ্ছাদন, নিচেও আচ্ছাদন। আর ৭:৪১ আয়াত: জাহান্নামের বিছানা, উপরে জাহান্নামেরই চাদর। ইবন কাসীরের কথা আরও ছোট: ধোঁয়াটা নিজেই কোনো ছায়া দেয় না। যে শব্দ আড়ালের আশা জাগায়, ঠিক সেটাই এখানে ব্যর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Three Branches Are",
          "bn": "তিন শাখা আসলে কী"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers what was said about the three branches, most of it under the words it was said. Ad-Dahhak named them: dari', zaqqum and ghislin. Another view: flame, then sparks, then smoke, the three states that mark a fire at its fiercest. Another: a neck of fire comes out and splits three ways. Light stands over the heads of the believers, smoke over the hypocrites, and pure flame over the disbelievers. These are reports he records, not a picture the verse itself spells out.",
            "bn": "তিন শাখা নিয়ে যা বলা হয়েছে, কুরতুবী তা এক জায়গায় জড়ো করেন। বেশির ভাগই আসে 'বলা হয়েছে' কথাটি দিয়ে। দাহহাক তিনটির নাম বলেছেন: দারী', যাক্কুম আর গিসলীন। আরেক মত: আগে শিখা, তারপর স্ফুলিঙ্গ, তারপর ধোঁয়া। আগুন যখন সবচেয়ে প্রচণ্ড, তখন তার এই তিন অবস্থাই চোখে পড়ে। আরেক মত: আগুন থেকে একটা গলার মতো অংশ বেরিয়ে তিন ভাগ হয়ে যায়। আলো থাকে মুমিনদের মাথার উপর, ধোঁয়া মুনাফিকদের উপর, আর খাঁটি শিখা কাফিরদের উপর। এগুলো তাঁর উদ্ধৃত বর্ণনা। আয়াত নিজে এ ছবি খুলে বলে না।"
          },
          {
            "en": "Two more follow. It is the suradiq, a tongue of fire that encloses them and then branches into three, shading them until their reckoning is over. Or it is the shade of yahmum, which al-Qurtubi links to 56:43 and 56:44: a shade of yahmum, neither cool nor kind. He does not choose among them. The smoke reading is what al-Muyassar and Ibn Kathir carry, and Ibn Kathir explains the three columns by the flame's force. The others stand as he left them, as views reported and not settled.",
            "bn": "আরও দুটি মত আছে। এক, এটা সুরাদিক: আগুনের এক জিহ্বা, যা তাদের ঘিরে ফেলে, তারপর তিনটি শাখায় ভাগ হয়ে হিসাব শেষ না হওয়া পর্যন্ত তাদের উপর ছায়া ফেলে রাখে। দুই, এটা ইয়াহমূমের ছায়া। কুরতুবী একে জোড়েন ৫৬:৪৩ ও ৫৬:৪৪ আয়াতের সঙ্গে: ইয়াহমূমের ছায়া, যা ঠান্ডাও নয়, আরামদায়কও নয়। এগুলোর কোনোটিকে তিনি বেছে নেন না। ধোঁয়ার ব্যাখ্যাটা মুয়াসসার আর ইবন কাসীরের, আর তিন স্তম্ভের কারণ হিসেবে ইবন কাসীর শিখার প্রচণ্ডতার কথা বলেন। বাকিগুলো তিনি যেমন রেখেছেন, তেমনই থাকুক: বর্ণিত মত, মীমাংসিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sparks Flung Every Way",
          "bn": "চারদিকে ছিটকে পড়া স্ফুলিঙ্গ"
        },
        "p": [
          {
            "en": "Innaha, it: al-Baghawi and at-Tabari both say the pronoun is Jahannam. Sharar, al-Qurtubi explains, is whatever flies off a fire in every direction, and its singular is shararah. He traces the word to sharartu th-thawb, said when you spread a garment out in the sun to dry, an image of something spread and scattered. As-Sa'di reads the size of the sparks as a sign of the size of the Fire itself. They show, he says, its vastness and horror, and how ugly it is to look upon.",
            "bn": "ইন্নাহা, অর্থাৎ সে: বাগাভী আর তাবারী দুজনেই বলেন, এ সর্বনাম জাহান্নামের দিকে ফিরেছে। কুরতুবী বলেন, শারার হলো আগুন থেকে চারদিকে যা ছিটকে যায়, তার একবচন শারারাহ। শব্দটার মূল তিনি খুঁজে পান শারারতুস সাওব কথাটিতে। কাপড় শুকাতে রোদে মেলে দিলে আরবরা এভাবে বলে। মানে, মেলে দেওয়া আর ছড়িয়ে দেওয়ার ছবি। সা'দী স্ফুলিঙ্গের আকার থেকে আগুনের আকার বুঝে নেন। তাঁর মতে এগুলো জানিয়ে দেয় জাহান্নাম কত বিশাল, কত ভয়ংকর, আর দেখতে কত কুৎসিত।"
          },
          {
            "en": "At-Tabari pauses on a point of grammar. Sharar is plural, yet the comparison is ka-l-qasr, singular. He records two explanations. The singular may stand for the plural to keep the verse endings in step, as in 54:45, where dubur serves for backs. Or the meaning may be like the size of a palace, the likeness lying in a quality and not in the thing, as in 33:19, eyes rolling like a man fainting at death. Al-Muyassar's paraphrase follows the second: each spark like a towering building in size and height.",
            "bn": "তাবারী এখানে একটু ব্যাকরণের দিকে তাকান। শারার বহুবচন, অথচ তুলনা করা হয়েছে কালকাসর দিয়ে, যা একবচন। এর দুটি ব্যাখ্যা তিনি উল্লেখ করেন। এক, আয়াতের শেষগুলোর মিল রাখতে একবচন দিয়ে বহুবচন বোঝানো হয়েছে, যেমন ৫৪:৪৫ আয়াতে দুবুর শব্দটি সবার পিঠ বোঝায়। দুই, অর্থটা হলো প্রাসাদের আকারের মতো। তুলনা এখানে বস্তুর সঙ্গে নয়, তার গুণের সঙ্গে, যেমন ৩৩:১৯ আয়াতে মৃত্যুর ঘোরে অচেতন মানুষের মতো চোখ ঘোরানোর তুলনা। মুয়াসসারের ব্যাখ্যা দ্বিতীয়টিরই পথ ধরে: প্রতিটি স্ফুলিঙ্গ আকারে আর উচ্চতায় সুউচ্চ দালানের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Palace or Winter Logs",
          "bn": "প্রাসাদ, নাকি শীতের কাঠ"
        },
        "p": [
          {
            "en": "At-Tabari reports that those who read al-qasr with a still sad differed over its meaning. One group took it as the singular of qusur, palaces. He gives this from Ibn Abbas through Ali ibn Abi Talhah, like the great palace, and from al-Qurazi, who said that a wall surrounds Jahannam, and what flies out beyond it is the size of a palace and the colour of tar. Ibn Mas'ud's gloss, in al-Baghawi and Ibn Kathir, is: like fortresses.",
            "bn": "তাবারী জানান, যাঁরা কাসর শব্দের সোয়াদে সাকিন দিয়ে পড়েছেন, অর্থ নিয়ে তাঁদের মধ্যেই মতভেদ হয়েছে। একটি দলের মতে এটা কুসূর অর্থাৎ প্রাসাদের একবচন। এ মত তিনি আনেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে: বিশাল প্রাসাদের মতো। কুরাযী থেকেও আনেন। তিনি বলতেন, জাহান্নামের চারপাশে এক প্রাচীর আছে। প্রাচীরের ওপারে যা ছিটকে যায়, তা আকারে প্রাসাদের মতো, রঙে আলকাতরার মতো। বাগাভী আর ইবন কাসীরে ইবন মাসউদ (রাঃ)-এর ব্যাখ্যা: দুর্গের মতো।"
          },
          {
            "en": "The other group took it as thick timber, like palm trunks. At-Tabari gives this from Ibn Abbas through Abd al-Rahman ibn Abis: wood we stored for winter, three cubits long, more or less, and we called it al-qasr. Mujahid has bundles of trees; Qatadah, the bases of trees and palms; ad-Dahhak, the bases of great trees. Ibn Kathir lists Ibn Abbas, Mujahid, Qatadah and Zayd ibn Aslam for tree trunks, and al-Baghawi adds Sa'id ibn Jubayr beside ad-Dahhak. In at-Tabari's chains, Ibn Abbas stands on both sides.",
            "bn": "অন্য দলের মতে এটা মোটা কাঠ, খেজুর গাছের গুঁড়ির মতো। তাবারী এ মত আনেন আবদুর রহমান ইবন আবিসের সূত্রে ইবন আব্বাস (রাঃ) থেকে: শীতের জন্য আমরা কাঠ জমিয়ে রাখতাম, ৩ হাত লম্বা, কমবেশি, আর তাকে কাসর বলতাম। মুজাহিদের মতে গাছের আঁটি, কাতাদার মতে গাছ আর খেজুর গাছের গোড়া, দাহহাকের মতে বড় বড় গাছের গোড়া। ইবন কাসীর গাছের গুঁড়ির মতটি দেন ইবন আব্বাস, মুজাহিদ, কাতাদা আর যায়দ ইবন আসলামের নামে। বাগাভী দাহহাকের পাশে সাঈদ ইবন জুবাইরকে যোগ করেন। তাবারীর সনদগুলোতে ইবন আব্বাস (রাঃ) দুই দিকেই আছেন।"
          },
          {
            "en": "On which is right, the commentators part ways. At-Tabari prefers the palace. The next verse compares the sparks to camels, he argues, and the Arabs liken camels to built palaces; he quotes al-Akhtal describing a she-camel as a Roman tower raised with plaster, brick and stone. Al-Qurtubi, after returning to Ibn Abbas's account of the cut wood, closes: this is the soundest of what has been said about it, and Allah knows best. Two careful readers reach two conclusions, and this article keeps both.",
            "bn": "কোনটা ঠিক, এখানে এসে তাফসীরকারেরা আলাদা পথ নেন। তাবারী প্রাসাদের অর্থকেই অগ্রাধিকার দেন। তাঁর যুক্তি, পরের আয়াতে স্ফুলিঙ্গকে উটের সঙ্গে তুলনা করা হয়েছে, আর আরবরা উটকে নির্মিত প্রাসাদের সঙ্গে তুলনা করে। প্রমাণে তিনি আখতালের কবিতা আনেন, যেখানে এক উটনীকে চুন, ইট আর পাথরে গাঁথা রোমান মিনারের মতো বলা হয়েছে। কুরতুবী আবার ইবন আব্বাস (রাঃ)-এর কাটা কাঠের কথায় ফিরে গিয়ে শেষ করেন: এ বিষয়ে যা বলা হয়েছে, তার মধ্যে এটাই সবচেয়ে সঠিক, আল্লাহই ভালো জানেন। দুই যত্নশীল তাফসীরকার দুই সিদ্ধান্তে পৌঁছেছেন। এ লেখা দুটিকেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With an Open Sad",
          "bn": "সোয়াদে যবর দিয়ে পড়া"
        },
        "p": [
          {
            "en": "There is also a question of how the word was voiced. At-Tabari says the readers of the great cities read ka-l-qasr with the sad unvoweled, and that Ibn Abbas is reported to have read ka-l-qasar, with qaf and sad both opened. Al-Baghawi attributes the qasar reading to Ali and Ibn Abbas, meaning the necks of palm trees. Al-Qurtubi gives it to Ibn Abbas, Mujahid, Humayd and as-Sulami with the same meaning, and adds Qatadah's sense of it: the necks of camels.",
            "bn": "শব্দটা কীভাবে উচ্চারিত হবে, সে প্রশ্নও আছে। তাবারী বলেন, বড় বড় শহরের কারীরা কালকাসর পড়েছেন সোয়াদে সাকিন দিয়ে। আর ইবন আব্বাস (রাঃ) থেকে বর্ণিত আছে, তিনি পড়তেন কালকাসার, কাফ আর সোয়াদ দুটোতেই যবর দিয়ে। বাগাভী কাসার পাঠটি আলী (রাঃ) ও ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন, যার অর্থ খেজুর গাছের গলা। কুরতুবী একই অর্থে পাঠটির কথা বলেন ইবন আব্বাস, মুজাহিদ, হুমাইদ আর সুলামীর নামে। সঙ্গে কাতাদার ব্যাখ্যাও আনেন: উটের গলা।"
          },
          {
            "en": "Al-Qurtubi also records Sa'id ibn Jubayr reading qisar, with a kasrah on the qaf, as another plural of qasrah. He names the still sad the reading of the generality. At-Tabari, after laying out the readings, judges the sounder reading to be that of the readers of the cities, the still sad, and the sounder meaning to be the palace. The variant voicings are reported from early readers; they widen the picture of the sparks but do not overturn the reading he and al-Qurtubi call the common reading.",
            "bn": "কুরতুবী আরও জানান, সাঈদ ইবন জুবাইর পড়েছেন কিসার, কাফে যের দিয়ে, যা কাসরাহ শব্দেরই আরেক বহুবচন। সোয়াদে সাকিনের পাঠকে তিনি বলেন সাধারণের পাঠ। তাবারী সব পাঠ সাজিয়ে রায় দেন: শহরের কারীরা যেভাবে পড়েন, সোয়াদে সাকিন দিয়ে, সেটাই বেশি সঠিক পাঠ। আর অর্থের দিক থেকে প্রাসাদই বেশি সঠিক। ভিন্ন উচ্চারণগুলো আগের যুগের কারীদের থেকে বর্ণিত। স্ফুলিঙ্গের ছবিটা এতে আরও প্রশস্ত হয়, কিন্তু তাবারী আর কুরতুবী যে পাঠকে প্রচলিত বলেন, তা উল্টে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wood Laid By for Winter",
          "bn": "শীতের জন্য তুলে রাখা কাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ibn Kathir both attach to this verse a report from al-Bukhari, and it appears there as Bukhari 4932. Abd al-Rahman ibn Abis said he heard Ibn Abbas on \"It throws sparks like al-qasr\": \"We used to raise wood in lengths of three cubits or less, and put it away for the winter, and we called it al-qasar.\" Al-Bukhari placed it in his Sahih. It is Ibn Abbas explaining a word from memory of his people's usage, not a saying of the Prophet ﷺ.",
            "bn": "কুরতুবী আর ইবন কাসীর দুজনেই এ আয়াতের সঙ্গে বুখারীর একটি বর্ণনা জুড়ে দেন। বুখারীতে তা আছে ৪৯৩২ নম্বরে। আবদুর রহমান ইবন আবিস বলেন, তিনি ইবন আব্বাস (রাঃ)-কে 'সে আগুন কাসরের মতো স্ফুলিঙ্গ ছুড়ে মারে' আয়াত সম্পর্কে বলতে শুনেছেন: \"আমরা ৩ হাত বা তার চেয়ে ছোট মাপে কাঠ কেটে তুলে রাখতাম, শীতের জন্য রেখে দিতাম, আর তাকে কাসার বলতাম।\" বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। তবে এটা নবী ﷺ-এর বাণী নয়। নিজের লোকেরা শব্দটা কীভাবে ব্যবহার করত, সেই স্মৃতি থেকে ইবন আব্বাস (রাঃ) একটা শব্দের ব্যাখ্যা দিচ্ছেন।"
          },
          {
            "en": "Al-Qurtubi draws a ruling from it. Under the heading mas'alah he says the verse is evidence that storing firewood and charcoal is permitted, though they are not food, since they belong to a person's welfare and needs. Good sense, he argues, buys them outside the time of need, when they are cheaper and easier to find. He compares it with the Prophet ﷺ storing provision when it was plentiful. A verse about the sparks of the Fire thus yields, through one Companion's memory, a small lesson in foresight.",
            "bn": "কুরতুবী এ থেকে একটা মাসআলাও বের করেন। তাঁর মতে আয়াতটি প্রমাণ করে, জ্বালানি কাঠ আর কয়লা জমিয়ে রাখা জায়েয, যদিও তা খাবার নয়। কারণ এগুলো মানুষের প্রয়োজন আর সুবিধার জিনিস। বুদ্ধির দাবি হলো, দরকারের সময়ের আগেই তা জোগাড় করা, যখন দাম কম আর পাওয়াও সহজ। তিনি এর তুলনা দেন নবী ﷺ-এর সঙ্গে, যিনি খাবার সহজলভ্য থাকার সময় তা জমিয়ে রাখতেন। এভাবে জাহান্নামের স্ফুলিঙ্গের আয়াত থেকে, এক সাহাবীর স্মৃতির পথ ধরে, দূরদর্শিতার ছোট্ট একটা শিক্ষা বেরিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels Dark and Yellow",
          "bn": "হলদেটে কালো উটের সারি"
        },
        "p": [
          {
            "en": "The next verse, 77:33, finishes the picture: ka-annahu jimalatun sufr, as if they were sufr camels. Al-Muyassar renders it black camels whose colour leans towards yellow. As-Sa'di says the same and draws from it that the Fire is dark, its flame, embers and sparks black and hideous to see. Ibn Kathir names Mujahid, al-Hasan, Qatadah and ad-Dahhak for black camels and notes that Ibn Jarir favoured it. Ma'arif al-Qur'an keeps yellow, picturing castle-sized sparks breaking into smaller pieces like yellowish camels, and notes that some rendered sufr as black.",
            "bn": "পরের আয়াত, ৭৭:৩৩, ছবিটা পূর্ণ করে: কাআন্নাহু জিমালাতুন সুফর, যেন সেগুলো সুফর রঙের উট। মুয়াসসার এর অর্থ করে কালো উট, যার রং হলুদের দিকে ঝোঁকা। সা'দীও তাই বলেন। তা থেকে তিনি বুঝে নেন, জাহান্নামের আগুন অন্ধকার। তার শিখা, অঙ্গার আর স্ফুলিঙ্গ সবই কালো, দেখতে বীভৎস। ইবন কাসীর কালো উটের মতটি দেন মুজাহিদ, হাসান, কাতাদা আর দাহহাকের নামে, আর জানান যে ইবন জারীর এটাকেই অগ্রাধিকার দিয়েছেন। মাআরিফুল কুরআন হলুদ অর্থটাই রাখে। তার ছবিতে প্রাসাদের মতো বড় স্ফুলিঙ্গ ভেঙে ছোট ছোট টুকরো হয়, যেন হলদেটে উট। সঙ্গে জানায়, কেউ কেউ সুফরের অর্থ করেছেন কালো।"
          },
          {
            "en": "Ibn Kathir also reports from Ibn Abbas, Mujahid and Sa'id ibn Jubayr that jimalat here are the ropes of ships, and al-Qurtubi says al-Bukhari records it: ship ropes bundled until they are as thick as men's waists. Al-Qurtubi adds that Ibn Abbas read jumalat, with a dammah. Among the seven readings he records that Hafs, Hamzah and al-Kisa'i read jimalah, and the rest jimalat. That verse deserves its own study; here it shows how the commentators pictured the sparks once they had flown.",
            "bn": "ইবন কাসীর আরও জানান, ইবন আব্বাস, মুজাহিদ আর সাঈদ ইবন জুবাইরের মতে এখানে জিমালাত মানে জাহাজের রশি। কুরতুবী বলেন, বুখারীও এটা উল্লেখ করেছেন: জাহাজের রশি একসঙ্গে বাঁধা হয়, যতক্ষণ না তা মানুষের কোমরের মতো মোটা হয়। কুরতুবী আরও বলেন, ইবন আব্বাস (রাঃ) পড়তেন জুমালাত, জীমে পেশ দিয়ে। সাতটি কিরাআতের মধ্যে হাফস, হামযা আর কিসাঈ পড়েছেন জিমালাহ, বাকিরা জিমালাত। সে আয়াতের আলাদা আলোচনা দরকার। এখানে তা শুধু দেখায়, স্ফুলিঙ্গ উড়ে যাওয়ার পর তাফসীরকারেরা সেগুলোকে কেমন কল্পনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shade Worth Seeking",
          "bn": "যে ছায়া খোঁজার মতো"
        },
        "p": [
          {
            "en": "These verses describe what will be said to the deniers on the Day of Resurrection, al-mukadhdhibin of the refrain in 77:28 and 77:34, and the fate is theirs as the text describes it. They license nothing against any living person or community. No reader is given the right to point at a neighbour and assign them the smoke. The warning reaches whoever recites it first, and the question it leaves concerns the reader's own denials, not someone else's.",
            "bn": "আয়াতগুলো বলে, কিয়ামতের দিন অস্বীকারকারীদের কী বলা হবে। এরা সেই মুকাযযিবীন, যাদের কথা ৭৭:২৮ ও ৭৭:৩৪ আয়াতের বারবার ফিরে আসা বাক্যে আছে। পরিণতিটা তাদেরই, ঠিক যেভাবে আয়াত বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে ওই ধোঁয়ার ভাগীদার বানানোর অধিকার কোনো পাঠকের নেই। সতর্কবাণী সবার আগে পৌঁছায় যে পড়ছে তার কাছে। প্রশ্নটা তাই নিজের অস্বীকার নিয়ে, অন্যের নয়।"
          },
          {
            "en": "Al-Qurtubi, on verse 31, sets the opposite scene beside it. While the deniers are sent to the shadow of three branches, the friends of Allah will be in the shade of His Throne, or wherever of shade He wills, until the reckoning is finished; then each group is sent to its abode in the Garden or the Fire. As-Sa'di closes his note on verse 32 with a prayer: we ask Allah for safety from it. That prayer is the right reply to these verses, and the shade worth seeking is the one only He can give.",
            "bn": "কুরতুবী ৩১ নম্বর আয়াতের আলোচনায় এর বিপরীত দৃশ্যটাও পাশে রাখেন। অস্বীকারকারীদের যখন তিনটি শাখার ছায়ার দিকে পাঠানো হবে, আল্লাহর ওলীরা তখন থাকবেন তাঁর আরশের ছায়ায়, কিংবা তিনি যেখানে চান সেই ছায়ায়, হিসাব শেষ হওয়া পর্যন্ত। তারপর প্রত্যেক দলকে পাঠানো হবে নিজ ঠিকানায়, জান্নাতে বা জাহান্নামে। সা'দী ৩২ নম্বর আয়াতের আলোচনা শেষ করেন একটি দোয়া দিয়ে: আমরা আল্লাহর কাছে তা থেকে নিরাপত্তা চাই। এ আয়াতগুলোর সঠিক জবাব এই দোয়াই। আর খোঁজার মতো ছায়া সেটাই, যা কেবল তিনিই দিতে পারেন।"
          }
        ]
      }
    ]
  },
  "77:33": {
    "sections": [
      {
        "h": {
          "en": "Size First, Then Colour",
          "bn": "আগে আকার, পরে রং"
        },
        "p": [
          {
            "en": "Ka-annahu jimalatun sufr: as if they were sufr camels. In Arabic the verse is three words, and it finishes the sentence begun in 77:32, where the Fire throws sparks like al-qasr. Al-Qurtubi treats the two verses as one comparison drawn in two strokes. Under a view he records, that al-qasr is a mountain, he says the sparks were first likened to al-qasr in their size, and then likened in their colour to the sufr camels. The first verse gives bulk; this one adds colour and, in some readings, movement.",
            "bn": "কাআন্নাহু জিমালাতুন সুফর: যেন সেগুলো সুফর উট। আরবিতে আয়াতটি মাত্র তিনটি শব্দ। ৭৭:৩২ আয়াতে যে বাক্য শুরু হয়েছিল, এখানে এসে তা শেষ হয়। সেখানে বলা হয়েছে, আগুন কাসরের মতো স্ফুলিঙ্গ ছোড়ে। কুরতুবী দুই আয়াতকে পড়েন একই উপমার দুই টান হিসেবে। কাসর মানে পাহাড়, এমন একটি মত উল্লেখ করে তিনি বলেন: স্ফুলিঙ্গকে আগে আকারে কাসরের সঙ্গে তুলনা করা হয়েছে, তারপর রঙে সুফর উটের সঙ্গে। আগের আয়াত দেয় বিশালতা। এ আয়াত তাতে যোগ করে রং, আর কোনো কোনো ব্যাখ্যায় গতিও।"
          },
          {
            "en": "Al-Baghawi notes a point of grammar. Ka-annahu, as if it, uses a singular pronoun, though it points back to the sparks of 77:32. He says the pronoun is returned to the word, al-lafz: it follows the form of sharar rather than the many sparks it names. The study of 77:31 and 77:32 on this site has already summarised the main glosses of this verse. This article takes up what that study left aside: at-Tabari's chains and his choice, the dispute over the first vowel, and the argument over the colour.",
            "bn": "বাগাভী একটি ব্যাকরণের দিক দেখান। কাআন্নাহু, অর্থাৎ যেন তা। সর্বনামটি একবচন, অথচ তা ফিরছে ৭৭:৩২ আয়াতের স্ফুলিঙ্গগুলোর দিকে। তাঁর ব্যাখ্যা হলো, সর্বনাম ফিরেছে শব্দের দিকে, যাকে বলে আল-লাফজ। অর্থাৎ অনেকগুলো স্ফুলিঙ্গ নয়, শারার শব্দের গঠন দেখেই সর্বনাম এসেছে। এই সাইটে ৭৭:৩১ ও ৭৭:৩২ আয়াতের আলোচনায় এ আয়াতের প্রধান ব্যাখ্যাগুলোর সারকথা আগেই এসেছে। এ লেখা হাতে নিচ্ছে সেখানে যা বাকি ছিল: তাবারীর সনদ আর তাঁর বাছাই, প্রথম অক্ষরের স্বরচিহ্ন নিয়ে মতভেদ, আর রং নিয়ে বিতর্ক।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels the Hearers Had Seen",
          "bn": "শ্রোতাদের চোখে দেখা উট"
        },
        "p": [
          {
            "en": "At-Tabari sets out three explanations and gives chains for each. The first is camels. Through Dawud ibn Abi Hind, al-Hasan said: al-aynuq as-sud, the black she-camels. Qatadah is reported three times, twice through Sa'id and once through Ma'mar. Through Ma'mar the words are nuq sud, black she-camels; through Sa'id they are fuller: like the black she-camels which you have seen. Through Khusayf, Mujahid said simply: they are camels. These names carry the camel side in his list.",
            "bn": "তাবারী তিনটি ব্যাখ্যা সাজিয়েছেন, প্রতিটির সঙ্গে সনদ দিয়ে। প্রথমটি উট। দাউদ ইবন আবী হিন্দের সূত্রে হাসান বলেন: আল-আয়নুক আস-সূদ, কালো উটনীর দল। কাতাদা থেকে বর্ণনা এসেছে তিনবার, দুবার সাঈদের সূত্রে, একবার মা'মারের সূত্রে। মা'মারের বর্ণনায় আছে নূক সূদ, কালো উটনী। সাঈদের বর্ণনায় কথাটা আরেকটু পূর্ণ: তোমরা যে কালো উটনীগুলো দেখেছ, সেগুলোর মতো। খুসাইফের সূত্রে মুজাহিদ ছোট্ট করে বলেন: এগুলো উট। তাবারীর তালিকায় উটের পক্ষ দাঁড়িয়ে আছে এই নামগুলোর উপর।"
          },
          {
            "en": "Qatadah's phrase deserves a second look. Alladhi ra'aytum, which you have seen: he points the hearers to animals they knew with their own eyes. On his gloss, a warning about the unseen is drawn with something already familiar, so the listener need not imagine a new thing, only remember an old one. The likeness brings the Fire nearer without making it ordinary. A sight they had met many times becomes, through three words, a reminder of what lies ahead for those who deny.",
            "bn": "কাতাদার কথাটা আরেকবার পড়ার মতো। আল্লাযী রাআইতুম, যা তোমরা দেখেছ। তিনি শ্রোতাদের নজর ফেরান এমন প্রাণীর দিকে, যা তারা নিজের চোখে চিনত। তাঁর ব্যাখ্যায় অদেখা জগতের সতর্কবাণী আঁকা হয়েছে চেনা জিনিস দিয়ে। শ্রোতাকে নতুন কিছু কল্পনা করতে হয় না, শুধু পুরোনো একটা দৃশ্য মনে আনতে হয়। এই উপমা আগুনকে কাছে টেনে আনে, কিন্তু সাধারণ বানিয়ে দেয় না। বহুবার দেখা একটি দৃশ্য তিনটি শব্দে হয়ে ওঠে মিথ্যারোপকারীদের সামনের পরিণতির স্মারক।"
          }
        ]
      },
      {
        "h": {
          "en": "Ropes, Bridges and Copper",
          "bn": "রশি, সেতু আর তামা"
        },
        "p": [
          {
            "en": "The second explanation, at-Tabari says, is qulus as-sufun, the thick ropes of ships, to which the sparks were likened. He gives it from Ibn Abbas by several routes. In one, the yellow jimalat are ship ropes that are gathered and used to make the ships fast. Through Abd al-Rahman ibn Abis, Ibn Abbas, asked about the phrase, spoke of ropes bundled one on another until they are like the middles of men. Through Sulayman ibn Abdullah the words are shorter: ropes of the ships of the sea.",
            "bn": "দ্বিতীয় ব্যাখ্যা, তাবারী বলেন, কুলূস আস-সুফুন: জাহাজের মোটা রশি, যার সঙ্গে স্ফুলিঙ্গের তুলনা করা হয়েছে। এটি তিনি ইবন আব্বাস (রাঃ) থেকে কয়েকটি সূত্রে এনেছেন। একটিতে আছে, হলুদ জিমালাত হলো জাহাজের সেই রশি, যা জড়ো করে জাহাজ বেঁধে রাখা হয়। আবদুর রহমান ইবন আবিসের সূত্রে আছে, ইবন আব্বাস (রাঃ)-কে শব্দটি সম্পর্কে জিজ্ঞেস করা হলে তিনি এমন রশির কথা বলেন, যা একটার উপর আরেকটা জড়িয়ে মানুষের কোমরের মতো মোটা হয়ে যায়। সুলাইমান ইবন আবদুল্লাহর সূত্রে কথাটা আরও ছোট: সমুদ্রগামী জাহাজের রশি।"
          },
          {
            "en": "Others carry the same side in a different setting. Sa'id ibn Jubayr is reported, through Hilal ibn Khabbab, as saying qulus al-jisr, the ropes of the bridge, and through Abu Bishr simply: the ropes. Mujahid, through Ibn Abi Najih, says hibal al-jusur, the ropes of the bridges. So Mujahid appears on two sides of at-Tabari's list: camels through Khusayf, the ropes of bridges through Ibn Abi Najih. The difference lies in the routes, and at-Tabari sets both down.",
            "bn": "একই পক্ষ অন্যরা বহন করেন ভিন্ন প্রেক্ষাপটে। হিলাল ইবন খাব্বাবের সূত্রে সাঈদ ইবন জুবাইর বলেন কুলূস আল-জিসর, সেতুর রশি। আবু বিশরের সূত্রে তাঁর কথা শুধু এটুকু: রশি। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন হিবাল আল-জুসূর, সেতুগুলোর রশি। ফলে তাবারীর তালিকায় মুজাহিদ আছেন দুই পক্ষেই: খুসাইফের সূত্রে উট, ইবন আবী নাজীহের সূত্রে সেতুর রশি। পার্থক্যটা সূত্রের, আর তাবারী দুটোই লিখে রেখেছেন।"
          },
          {
            "en": "The third explanation is the shortest. Through Ali, from Ibn Abbas, at-Tabari gives qita' an-nuhas, pieces of copper. So Ibn Abbas, too, stands on two sides, ropes and copper, by different routes. Each gloss pictures the sparks differently: dark animals moving together, heavy coils of rope, or lumps of metal. In the reports as at-Tabari gives them, no narrator argues against the others. The choosing is his own, and he gives his reasons for it.",
            "bn": "তৃতীয় ব্যাখ্যাটি সবচেয়ে ছোট। আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তাবারী আনেন কিতা আন-নুহাস, তামার টুকরো। অর্থাৎ ভিন্ন ভিন্ন সূত্রে ইবন আব্বাস (রাঃ)-ও দুই পক্ষে আছেন, রশি আর তামা। প্রতিটি ব্যাখ্যা স্ফুলিঙ্গের আলাদা ছবি আঁকে: একসঙ্গে চলা কালো প্রাণী, মোটা রশির পাক, কিংবা ধাতুর দলা। তাবারী যেভাবে বর্ণনাগুলো সাজিয়েছেন, তাতে কোনো বর্ণনাকারী অন্যদের খণ্ডন করেননি। বাছাইটা তাবারীর নিজের, আর কেন বাছলেন, সে কারণও তিনি জানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why at-Tabari Chose Camels",
          "bn": "তাবারী কেন উট বেছে নিলেন"
        },
        "p": [
          {
            "en": "His words are: the most fitting of the views to be right, in my judgement, is the view of those who said the yellow jimalat meant black camels. He gives two reasons. That is what is known from the speech of the Arabs. And jimalat is the plural of jimal, camels, in the way rijal, men, gives rijalat, and buyut, houses, gives buyutat. On this reading the word is a camel word in its very shape, formed by a pattern the language already uses for other words.",
            "bn": "তাবারীর ভাষায়: আমার বিবেচনায় সঠিকতার সবচেয়ে কাছের মত সেটাই, যা বলে হলুদ জিমালাত মানে কালো উট। এর পক্ষে তিনি দুটি কারণ দেন। এক, আরবদের কথাবার্তায় এ অর্থই পরিচিত। দুই, জিমালাত হলো জিমাল, অর্থাৎ উটের বহুবচন, ঠিক যেমন রিজাল, মানুষ, থেকে হয় রিজালাত, আর বুয়ূত, ঘর, থেকে হয় বুয়ূতাত। এই পাঠে শব্দটার গঠনেই উট রয়ে গেছে। ভাষা অন্য শব্দের বেলায় যে ছাঁচ ব্যবহার করে, এটাও সেই ছাঁচে গড়া।"
          },
          {
            "en": "Al-Qurtubi records the same grammar from al-Farra': jimalat may be the plural of jimal, as one says rajul, rijal and rijalat. After the rope reports he adds a note on the word itself: what is known in Arabic for a thick rope is jummal, with a doubled mim, and he points back to his discussion in al-A'raf. In his account the rope sense goes with reading the jim with a dammah, which brings the discussion to the dispute over how the word is voiced.",
            "bn": "কুরতুবী একই ব্যাকরণ আনেন ফাররা থেকে: জিমালাত হতে পারে জিমালের বহুবচন, যেমন বলা হয় রাজুল, রিজাল, রিজালাত। রশির বর্ণনাগুলোর পর তিনি শব্দটা নিয়ে একটা টীকা যোগ করেন। আরবিতে মোটা রশির পরিচিত শব্দ হলো জুম্মাল, মীমে তাশদীদ দিয়ে। এ বিষয়ে সূরা আ'রাফে তাঁর আগের আলোচনার দিকে তিনি ইঙ্গিত করেন। তাঁর বর্ণনায় রশির অর্থ জুড়ে আছে জীমে পেশ দিয়ে পড়ার সঙ্গে। এখান থেকেই আসে শব্দটা কীভাবে উচ্চারিত হবে, সেই মতভেদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Kasrah or Dammah on the Jim",
          "bn": "জীমে যের, নাকি পেশ"
        },
        "p": [
          {
            "en": "At-Tabari reports that the generality of the readers of Madinah and Basrah, with some Kufans, read jimalatin, with a kasrah on the jim and with the ta, as the plural of jimal; it may also, he adds, be meant as the plural of jimalah. The generality of the Kufan readers read jimalah, with a kasrah, as the plural of jamal, the way hijarah is the plural of hajar, a stone, and dhikarah of dhakar. Ibn Abbas is reported to have read jumalat, with a dammah, as if from al-mujmal, a thing gathered together.",
            "bn": "তাবারী জানান, মদীনা ও বসরার সাধারণ কারীরা এবং কুফার কিছু কারী পড়েছেন জিমালাতিন, জীমে যের আর শেষে তা দিয়ে, জিমালের বহুবচন হিসেবে। তিনি যোগ করেন, একে জিমালাহর বহুবচন হিসেবেও ধরা যায়। কুফার সাধারণ কারীরা পড়েছেন জিমালাহ, জীমে যের দিয়ে, জামালের বহুবচন হিসেবে, যেভাবে হাজার, অর্থাৎ পাথর, থেকে হয় হিজারাহ, আর যাকার থেকে যিকারাহ। ইবন আব্বাস (রাঃ) থেকে বর্ণিত, তিনি পড়তেন জুমালাত, জীমে পেশ দিয়ে, যেন শব্দটা এসেছে আল-মুজমাল থেকে, অর্থাৎ একত্র করা জিনিস।"
          },
          {
            "en": "His verdict has two parts. The reader may choose either of the two kasrah readings, with the ta, or with the ha that becomes ta when the word is joined to what follows, because both are the known readings among the readers of the cities. The dammah he will not allow, because the authoritative body of readers agree against it. Al-Baghawi, by contrast, records without objection that Ya'qub read the word with a dammah, meaning the great things gathered together.",
            "bn": "তাবারীর রায় দুই ভাগে। পাঠক জীমে যেরের দুটি পাঠের যেকোনোটা বেছে নিতে পারেন: শেষে তা দিয়ে, অথবা এমন হা দিয়ে, যা পরের শব্দের সঙ্গে মিলিয়ে পড়লে তা হয়ে যায়। কারণ শহরগুলোর কারীদের মধ্যে এ দুটিই পরিচিত পাঠ। কিন্তু পেশের পাঠ তিনি অনুমোদন করেন না, কারণ প্রামাণ্য কারীরা একযোগে এর বিপক্ষে। বাগাভী অবশ্য কোনো আপত্তি ছাড়াই উল্লেখ করেন যে ইয়াকূব জীমে পেশ দিয়ে পড়েছেন, আর তার অর্থ একত্র করা বিশাল বস্তুগুলো।"
          },
          {
            "en": "Al-Qurtubi gives a longer list. Besides Ibn Abbas, he names Mujahid and Humayd for jumalat, the thick ropes, and Ya'qub, Ibn Abi Ishaq, Isa and al-Jahdari for jumalah in the singular, the great thing gathered piece to piece. So at-Tabari rejects the dammah outright, while al-Qurtubi and al-Baghawi record it with names and a meaning and do not reject it. This article reports both positions and settles neither.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা। ইবন আব্বাস (রাঃ) ছাড়াও তিনি জুমালাত পাঠের জন্য মুজাহিদ ও হুমাইদের নাম নেন, যার অর্থ মোটা রশি। আর একবচনে জুমালাহ পাঠের জন্য নাম নেন ইয়াকূব, ইবন আবী ইসহাক, ঈসা ও জাহদারীর, যার অর্থ টুকরো টুকরো জুড়ে তৈরি বিশাল বস্তু। তাহলে তাবারী পেশের পাঠ সরাসরি নাকচ করেন, আর কুরতুবী ও বাগাভী নাম ও অর্থসহ তা উল্লেখ করেন, নাকচ করেন না। এ লেখা দুই অবস্থানই তুলে ধরছে, কোনোটির পক্ষে রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yellow, or Black With a Cast",
          "bn": "হলুদ, নাকি হলদে আভার কালো"
        },
        "p": [
          {
            "en": "Then there is sufr. Al-Baghawi first gives it its plain sense: the plural of asfar, yellow, meaning the colour of fire. Then, under the words it is said, he gives the other sense, black, and supports it with what he calls a hadith about the colour of Hell's sparks. He names no collection and gives no grading, so this article does not quote it or build on it. His second support is usage: the Arabs call black camels sufr because a touch of yellow mixes with their black, as white gazelles are called udm because a dullness lies over their white.",
            "bn": "এরপর সুফর শব্দ। বাগাভী প্রথমে দেন এর সরল অর্থ: আসফারের বহুবচন, হলুদ, অর্থাৎ আগুনের রং। তারপর 'বলা হয়' কথাটি দিয়ে আনেন অন্য অর্থ, কালো। এর পক্ষে তিনি জাহান্নামের স্ফুলিঙ্গের রং নিয়ে একটি বর্ণনার কথা বলেন, যাকে তিনি হাদীস বলেছেন। কিন্তু কোনো গ্রন্থের নাম বা মান তিনি জানাননি, তাই এ লেখা তা উদ্ধৃত করছে না, তার উপর কিছু দাঁড় করাচ্ছেও না। তাঁর আরেকটি যুক্তি ভাষার ব্যবহার। আরবরা কালো উটকে সুফর বলে, কারণ তার কালোর মধ্যে খানিকটা হলুদ মিশে থাকে। যেমন সাদা হরিণকে বলা হয় উদম, কারণ তার সাদার উপর একটা ম্লান আভা থাকে।"
          },
          {
            "en": "Al-Qurtubi argues for black from poetry. He quotes a poet on his own horses and riding camels: hunna sufrun awladuha ka-z-zabib, they are sufr, their young like raisins, and explains: that is, they are black. He gives the same reason as al-Baghawi, the yellow mixed into the black, and adds a picture. Sparks, when they fly up and fall with something of the fire's colour still in them, look more like black camels than like anything else, because of the yellow that mixes into the camels' black.",
            "bn": "কুরতুবী কালো অর্থের পক্ষে কবিতা আনেন। এক কবি নিজের ঘোড়া আর সওয়ারি উটের বর্ণনায় বলেছেন: হুন্না সুফরুন আওলাদুহা কায-যাবীব, ওরা সুফর, ওদের বাচ্চাগুলো কিশমিশের মতো। কুরতুবীর ব্যাখ্যা: অর্থাৎ ওরা কালো। কারণ হিসেবে তিনি বাগাভীর মতোই কালোর মধ্যে মেশানো হলুদের কথা বলেন, আর একটি ছবি যোগ করেন। স্ফুলিঙ্গ যখন উড়ে উঠে নিচে পড়ে, তখনো তাতে আগুনের রঙের কিছুটা লেগে থাকে। সেই অবস্থায় তা সবচেয়ে বেশি মেলে কালো উটের সঙ্গে, কারণ উটের কালো গায়েও হলুদের আভা মিশে থাকে।"
          },
          {
            "en": "He also cites a line from Imran ibn Hittan: she called them at the top of her voice, and threw at them the like of yellow camels, nazza'atan li-sh-shawa, stripping away the skin, the very words the Qur'an uses of the Fire in 70:16. The line is given here only as evidence of how poetry used the phrase. Neither al-Baghawi nor al-Qurtubi treats the colour as closed, and the next section shows al-Qurtubi keeping a sharp objection to the argument he has just made.",
            "bn": "তিনি ইমরান ইবন হিত্তানের একটি পঙক্তিও উদ্ধৃত করেন: সে উঁচু গলায় তাদের ডাকল, আর তাদের দিকে ছুড়ল হলুদ উটের মতো কিছু, নাযযাআতান লিশ-শাওয়া, যা চামড়া খুলে নেয়। শেষ শব্দগুলো হুবহু সেই কথা, যা কুরআন ৭০:১৬ আয়াতে আগুন সম্পর্কে বলেছে। পঙক্তিটি এখানে আনা হলো শুধু এটুকু দেখাতে যে কবিতায় শব্দবন্ধটি কীভাবে ব্যবহৃত হতো। বাগাভী বা কুরতুবী কেউই রঙের প্রশ্নটা মীমাংসিত বলে ধরেননি। পরের অংশে দেখা যাবে, সদ্য দেওয়া যুক্তির বিরুদ্ধেই এক কড়া আপত্তি কুরতুবী রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Objection al-Qurtubi Keeps",
          "bn": "কুরতুবীর রেখে দেওয়া আপত্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that at-Tirmidhi weakened this view; he names him only so, with no further detail. In the words al-Qurtubi quotes, the view is impossible in the language: that a thing touched by a small admixture should be named wholly after that admixture. He wonders at whoever said it, when Allah Himself said jimalatun sufr, and says nothing of the kind is known in the language. It strikes at the reasoning al-Qurtubi and al-Baghawi share.",
            "bn": "কুরতুবী জানান, তিরমিযী এই মতকে দুর্বল বলেছেন। নামটা তিনি এটুকুই দেন, আর কোনো পরিচয় দেন না। কুরতুবী তাঁর যে কথা উদ্ধৃত করেন, তাতে আছে: ভাষার দিক থেকে এ মত অসম্ভব। কোনো জিনিসে সামান্য কিছু মিশে থাকলে গোটা জিনিসটাকে সেই মিশ্রণের নামে ডাকা হবে, এমন হয় না। যে এ কথা বলেছে, তার ব্যাপারে তিনি বিস্ময় প্রকাশ করেন, যখন আল্লাহ নিজে বলেছেন জিমালাতুন সুফর। তাঁর মতে ভাষায় এমন কিছুর নজির জানা নেই। আপত্তিটা সরাসরি আঘাত করে উপরে কুরতুবী ও বাগাভীর অভিন্ন যুক্তিতে।"
          },
          {
            "en": "He then gives his own account. Fire, he says, was created from light, so it is a shining fire. When Allah created Jahannam, the place of the fire, He filled that place with it and sent His power and His wrath into it, and it turned black, blacker than fire and than every black thing. On the Day of Resurrection, when Jahannam is brought to the place of standing, it throws its sparks at the people gathered there, angry at Allah's anger, and the sparks are black because they come from a black fire.",
            "bn": "এরপর তিনি নিজের ব্যাখ্যা দেন। তাঁর কথায়, আগুন সৃষ্টি হয়েছে নূর থেকে, তাই তা উজ্জ্বল আগুন। আল্লাহ যখন জাহান্নাম সৃষ্টি করলেন, যা আগুনের স্থান, তখন সেই স্থান ওই আগুনে ভরে দিলেন এবং তাতে নিজের প্রতাপ ও ক্রোধ পাঠালেন। তাতে আগুন কালো হয়ে গেল, আগুনের চেয়ে এবং যেকোনো কালো জিনিসের চেয়েও বেশি কালো। কিয়ামতের দিন জাহান্নামকে যখন হাশরের ময়দানে আনা হবে, তখন আল্লাহর ক্রোধের সঙ্গে ক্রুদ্ধ হয়ে সে সমবেত মানুষের দিকে স্ফুলিঙ্গ ছুড়বে। স্ফুলিঙ্গগুলো কালো, কারণ সেগুলো আসে কালো আগুন থেকে।"
          },
          {
            "en": "In his account these sparks are thrown at the enemies and do not reach the people of tawhid, who stand inside a pavilion of mercy, the clouds in which the Lord comes. They see the throwing, and Allah removes that power and wrath from it in their sight, so that they see it yellow and know they are in His mercy, not His wrath. This is one scholar's explanation, carried by al-Qurtubi. This article reports it and does not adopt it.",
            "bn": "তাঁর বর্ণনায় এই স্ফুলিঙ্গ ছোড়া হয় শত্রুদের দিকে। তাওহীদের অনুসারীদের কাছে তা পৌঁছায় না, কারণ তাঁরা রহমতের এক তাঁবুর ভেতরে থাকেন। তাঁর ভাষায় সেটা সেই মেঘমালা, যার মধ্যে রব আগমন করবেন। তাঁরা ছোড়াটা দেখেন, আর আল্লাহ তাঁদের চোখে সেই প্রতাপ ও ক্রোধ সরিয়ে নেন, ফলে তাঁরা তা হলুদ দেখেন। এভাবে তাঁরা বুঝতে পারেন যে তাঁরা আল্লাহর রহমতের মধ্যে আছেন, তাঁর ক্রোধের মধ্যে নয়। এটি একজন আলিমের ব্যাখ্যা, কুরতুবী যা বহন করেছেন। এ লেখা তা উল্লেখ করছে, গ্রহণ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Swift, and One After Another",
          "bn": "দ্রুত, আর একের পর এক"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes with two more reasons for the camel image, both under the words it was said. The sparks were likened to camels for the speed of their going. Or for the way they follow one another. Neither reason is tied to a name, and he does not choose between them. Taken together, the verse gives the sparks a size, a colour and a motion, and the commentators differ on each.",
            "bn": "শেষে কুরতুবী উটের উপমার আরও দুটি কারণ উল্লেখ করেন, দুটিই 'বলা হয়' কথা দিয়ে। এক, স্ফুলিঙ্গকে উটের সঙ্গে তুলনা করা হয়েছে চলার গতির কারণে। দুই, একটার পর আরেকটা আসার কারণে। কোনো কারণের সঙ্গে কারও নাম জোড়া নেই, আর তিনি এদের মধ্যে কোনোটাকে বেছেও নেন না। আগের সব কথা মিলিয়ে আয়াতটি স্ফুলিঙ্গকে দেয় আকার, রং আর গতি, আর এই তিনটির প্রতিটি নিয়েই তাফসীরকারদের মধ্যে মতভেদ আছে।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith of the Prophet ﷺ to it. The report in al-Bukhari that al-Qurtubi and Ibn Kathir cite is Ibn Abbas explaining the word as ship ropes; it is a Companion's explanation, discussed with the previous verses, and not a saying of the Prophet ﷺ. The report al-Baghawi cites on the colour of the sparks is mentioned above only. What is said here rests on the Qur'an's own words and on how the commentators read them.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী ও ইবন কাসীর বুখারীর যে বর্ণনা আনেন, তাতে ইবন আব্বাস (রাঃ) শব্দটিকে জাহাজের রশি বলে ব্যাখ্যা করেছেন। সেটা একজন সাহাবীর ব্যাখ্যা, আগের আয়াতগুলোর আলোচনায় এসেছে, নবী ﷺ-এর বাণী নয়। স্ফুলিঙ্গের রং নিয়ে বাগাভী যে বর্ণনার কথা বলেন, তা উপরে শুধু উল্লেখ করা হয়েছে। এখানে যা বলা হলো, তা দাঁড়িয়ে আছে কুরআনের নিজের শব্দ আর তাফসীরকারদের পাঠের উপর।"
          },
          {
            "en": "The sparks are thrown at those the next verse names: woe that Day to the deniers, in 77:34, followed in 77:35 and 77:36 by a Day on which they do not speak and are given no leave to make excuses. The verse describes their fate as the text describes it and licenses nothing against any living person or community. The image of dark camels on the move is not held up for pointing at others. It is held up so that the reader, seeing it, asks Allah for safety from the Fire while there is still time.",
            "bn": "স্ফুলিঙ্গ ছোড়া হয় তাদের দিকে, পরের আয়াত যাদের নাম নেয়: সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য, ৭৭:৩৪ আয়াতে। তারপর ৭৭:৩৫ ও ৭৭:৩৬ আয়াতে আসে এমন এক দিনের কথা, যেদিন তারা কথা বলবে না, আর ওজর পেশের অনুমতিও পাবে না। আয়াতটি তাদের পরিণতি বর্ণনা করে ঠিক ততটুকু, যতটুকু পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। ছুটে চলা কালো উটের ছবি অন্যের দিকে আঙুল তোলার জন্য নয়। ছবিটা তুলে ধরা হয়েছে, যাতে পাঠক তা দেখে সময় থাকতেই আল্লাহর কাছে আগুন থেকে নিরাপত্তা চান।"
          }
        ]
      }
    ]
  },
  "77:36": {
    "sections": [
      {
        "h": {
          "en": "No Leave for an Excuse",
          "bn": "ওজরের অনুমতিও নেই"
        },
        "p": [
          {
            "en": "Wa la yu'dhanu lahum fa-ya'tadhirun: nor will it be permitted for them to make an excuse. The verse is four Arabic words, and it does not stand alone. It finishes a sentence that 77:35 begins: this is a day on which they will not speak. That verse has no page of its own; here it is enough to say that it takes away speech. This verse then takes away the kind of speech a person caught in the wrong wants most, the chance to explain himself.",
            "bn": "ওয়া লা ইউ'যানু লাহুম ফা-ইয়া'তাযিরূন: তাদের কোনো ওজর পেশ করারও অনুমতি দেওয়া হবে না। আরবিতে চারটি শব্দ, তবে আয়াতটি একা দাঁড়িয়ে নেই। ৭৭:৩৫ যে বাক্য শুরু করেছে, এটি তা শেষ করে: এ এমন দিন, যেদিন তারা কথা বলবে না। সে আয়াতের আলাদা পাতা নেই। এখানে এটুকু বলাই যথেষ্ট যে, সেটি কথা বলার ক্ষমতা কেড়ে নেয়। আর এ আয়াত কেড়ে নেয় সেই কথাটুকু, অন্যায়ে ধরা পড়া মানুষ যা সবচেয়ে বেশি চায়: নিজের পক্ষে কিছু বুঝিয়ে বলার সুযোগ।"
          },
          {
            "en": "Right after it comes 77:37, the refrain heard throughout the surah: woe that day to the deniers. And right after that, 77:38 names the scene: this is the Day of Decision, on which the deniers stand gathered with the peoples before them. This page stays with the four words in between. It asks three questions of the commentators consulted: why no leave is given, what the excuse would have been, and why the last verb of the verse carries the ending it does.",
            "bn": "ঠিক পরেই আসে ৭৭:৩৭, গোটা সূরায় বারবার ফিরে আসা সেই ধুয়া: সেদিন দুর্ভোগ মিথ্যা প্রতিপন্নকারীদের জন্য। তারপর ৭৭:৩৮ দৃশ্যটির নাম বলে দেয়: এ ফয়সালার দিন, যেদিন মিথ্যা প্রতিপন্নকারীরা আগের জাতিগুলোর সঙ্গে একত্র হয়ে দাঁড়াবে। এ পাতা মাঝখানের ওই চারটি শব্দ নিয়েই থাকবে। যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কাছে এখানে তিনটি প্রশ্ন: অনুমতি কেন দেওয়া হবে না, ওজরটা কী হতে পারত, আর আয়াতের শেষ ক্রিয়াটির শেষে যে রূপ, তা কেন।"
          },
          {
            "en": "The first verb, yu'dhanu, is passive: leave will not be given, and the verse does not name the giver, though the surah leaves no doubt whose Day it is. Ibn Kathir's gloss supplies what the leave is for, with one added word, fihi, in it, meaning in speaking. So the leave in question is leave to speak, and the excuse is the speech it would have allowed. The verse keeps permission and excuse together in four words; the commentators below look at each in turn.",
            "bn": "প্রথম ক্রিয়া ইউ'যানু কর্মবাচ্যে: অনুমতি দেওয়া হবে না। কে অনুমতি দেবেন, আয়াত তাঁর নাম বলে না, যদিও দিনটি কার, সে বিষয়ে সূরা কোনো সন্দেহ রাখেনি। অনুমতিটা কীসের, ইবন কাসীর তা জানিয়ে দেন একটি বাড়তি শব্দে: ফীহি, অর্থাৎ কথা বলায়। তাহলে এখানে অনুমতি মানে কথা বলার অনুমতি, আর ওজর হলো সেই কথা, যা অনুমতি পেলে বলা যেত। আয়াত চারটি শব্দে অনুমতি আর ওজরকে একসঙ্গে রেখেছে। সামনে মুফাসসিররা দুটিকে আলাদা করে দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Unable First, Then Unpermitted",
          "bn": "আগে অক্ষম, তারপর অনুমতিহীন"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic text on this verse opens with two separate denials. La yaqdiruna 'ala al-kalam: they are not able to speak. Wa la yu'dhanu lahum fihi li-ya'tadhiru: and they are not given leave to speak so that they might excuse themselves. The first denial is about power, the second about permission. Either one alone would be enough to close a mouth. Read with 77:35, as he reads it, the passage closes it twice: the tongue cannot, and the door is not opened.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি তাফসীর শুরু হয় দুটি আলাদা 'না' দিয়ে। লা ইয়াকদিরূনা 'আলাল কালাম: তারা কথা বলতে সক্ষম হবে না। ওয়া লা ইউ'যানু লাহুম ফীহি লি-ইয়া'তাযিরূ: আর ওজর পেশ করার জন্য কথা বলার অনুমতিও তাদের দেওয়া হবে না। প্রথম 'না' ক্ষমতার, দ্বিতীয়টি অনুমতির। মুখ বন্ধ করতে এর যেকোনো একটিই যথেষ্ট। কিন্তু তিনি যেভাবে ৭৭:৩৫-এর সঙ্গে মিলিয়ে পড়েন, তাতে মুখ বন্ধ হয় দুবার। জিহ্বা পারে না, আর দরজাও খোলা হয় না।"
          },
          {
            "en": "Then he gives the reason, opening with bal, rather: qad qamat 'alayhim al-hujja, the proof has already been established against them. His next clause is taken from the Qur'an itself: wa waqa'a al-qawlu 'alayhim bima zalamu fa-hum la yantiqun, and the word has fallen upon them for the wrong they did, so they do not speak. That is 27:85, word for word. In his account the silence is not a gag placed over a strong case. The case has been heard, the proof stands on the other side, and nothing is left for an excuse to answer.",
            "bn": "এরপর তিনি কারণ বলেন, শুরু করেন 'বাল' দিয়ে, অর্থাৎ বরং: কাদ কামাত 'আলাইহিমুল হুজ্জাহ, তাদের বিরুদ্ধে প্রমাণ আগেই প্রতিষ্ঠিত হয়ে গেছে। তাঁর পরের বাক্যাংশটি সরাসরি কুরআন থেকে নেওয়া: ওয়া ওয়াকা'আল কাওলু 'আলাইহিম বিমা যালামূ ফাহুম লা ইয়ানতিকূন, তাদের জুলুমের কারণে তাদের উপর কথা সত্য হয়ে গেল, ফলে তারা কিছুই বলতে পারবে না। হুবহু এ শব্দগুলোই ২৭:৮৫ আয়াতে আছে। তাঁর বর্ণনায় এ নীরবতা এমন নয় যে বলার মতো জোরালো যুক্তি ছিল, অথচ জোর করে মুখ বন্ধ করে দেওয়া হলো। মামলার শুনানি শেষ, প্রমাণ দাঁড়িয়ে আছে বিপক্ষে। ওজর দিয়ে জবাব দেওয়ার মতো কিছুই আর বাকি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left to Plead",
          "bn": "বলার মতো ওজরই নেই"
        },
        "p": [
          {
            "en": "The Muyassar explains 77:35 and 77:36 together, and puts the reason at the very end of its sentence. This is the Day of Resurrection, on which the deniers do not speak bi-kalamin yanfa'uhum, with any speech that benefits them, and there is no leave for them to speak and so excuse themselves, li-annahu la 'udhra lahum: because they have no excuse. Two things stand out. The silence is qualified, so that what is missing is useful speech. And the leave is not withheld from an excuse waiting to be heard. There is no excuse to hear.",
            "bn": "মুয়াসসার ৭৭:৩৫ ও ৭৭:৩৬ একসঙ্গে ব্যাখ্যা করে, আর কারণটা রাখে বাক্যের একেবারে শেষে। এ কিয়ামতের দিন, যেদিন মিথ্যা প্রতিপন্নকারীরা এমন কোনো কথা বলবে না যা তাদের উপকারে আসে। কথা বলার অনুমতিও তাদের থাকবে না যে তারা ওজর পেশ করবে, কারণ লি-আন্নাহূ লা 'উযরা লাহুম: তাদের কোনো ওজরই নেই। দুটি জিনিস চোখে পড়ে। নীরবতার একটা সীমা টানা হয়েছে: যা নেই তা হলো কাজের কথা। আর অনুমতি আটকে রাখা হয়নি এমন কোনো ওজর থেকে, যা শোনার অপেক্ষায় আছে। শোনার মতো ওজরই নেই।"
          },
          {
            "en": "Al-Baghawi brings a short saying of al-Junayd that names the reason in moral terms: la 'udhra li-man a'rada 'an mun'imihi wa kafara bi-ayadihi wa ni'amihi, there is no excuse for one who turned away from his Benefactor and denied His gifts and His favours. The saying does not speak of fire or courts. It speaks of a debt. A person who has lived on someone's generosity and turned his back on the giver has nothing to say when they meet. Al-Junayd's line places the missing excuse in what was done in the world, long before the Day.",
            "bn": "বাগাভী জুনাইদের একটি ছোট্ট কথা আনেন, যা কারণটাকে বলে চরিত্রের ভাষায়: লা 'উযরা লিমান আ'রাদা 'আন মুন'ইমিহী ওয়া কাফারা বি-আয়াদীহি ওয়া নি'আমিহী। যে তার নিয়ামতদাতা থেকে মুখ ফিরিয়ে নিয়েছে আর তাঁর দান ও অনুগ্রহ অস্বীকার করেছে, তার কোনো ওজর নেই। কথাটায় আগুন বা বিচারের আসরের উল্লেখ নেই। আছে ঋণের কথা। যে মানুষ কারও দয়ায় বেঁচে থেকে দাতার দিকেই পিঠ ফিরিয়েছে, দেখা হলে তার বলার কিছু থাকে না। জুনাইদের কথায় ওজর না থাকার কারণটা খুঁজে পাওয়া যায় দুনিয়ার আমলে, সেই দিন আসার অনেক আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Offered, Yet Not Received",
          "bn": "পেশ হলেও কবুল নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse from a different side. La tuqbalu ma'dhiratuhum, wa law i'tadharu: their excuse will not be accepted, even if they do make excuses. He then cites 30:57: so on that day their excuse will not benefit those who did wrong, nor will they be asked to make amends. Where the Muyassar says there is no excuse, and Ibn Kathir says they can neither speak nor are given leave, as-Sa'di allows for an excuse being spoken and says it would not be taken.",
            "bn": "সা'দী আয়াতটি পড়েন অন্য দিক থেকে। লা তুকবালু মা'যিরাতুহুম, ওয়া লাও ই'তাযারূ: তারা ওজর পেশ করলেও তাদের ওজর কবুল করা হবে না। এরপর তিনি ৩০:৫৭ উদ্ধৃত করেন: সেদিন জালিমদের ওজর কোনো কাজে আসবে না, আর তাদের কাছে সন্তুষ্টি অর্জনের সুযোগও চাওয়া হবে না। মুয়াসসার বলে, কোনো ওজরই নেই। ইবন কাসীর বলেন, তারা কথা বলতেও পারবে না, অনুমতিও পাবে না। আর সা'দী ধরে নেন, ওজর হয়তো মুখে আসবে, কিন্তু তা গ্রহণ করা হবে না।"
          },
          {
            "en": "These are three angles on one verse, and the texts do not set them against each other. One looks at the speaker who cannot, one at the excuse that does not exist, one at the hearing that will not accept. Each fits the verse's four words. The Qur'an speaks of the excuse on that Day in other places too: in 40:52, a day on which their excuse will not benefit the wrongdoers, and in 66:7, where those who disbelieved are told, make no excuses today; you are only being repaid for what you used to do.",
            "bn": "একই আয়াতের দিকে তিনটি ভিন্ন জায়গা থেকে তাকানো, আর তাফসীরগুলো এদের পরস্পরের বিরুদ্ধে দাঁড় করায় না। একজন দেখেন বক্তাকে, যে বলতে পারে না। আরেকটি দেখে ওজরকে, যার অস্তিত্বই নেই। তৃতীয়জন দেখেন শ্রোতার আসনকে, যেখানে ওজর কবুল হবে না। আয়াতের চারটি শব্দে তিনটিই খাটে। সেদিনের ওজরের কথা কুরআন অন্য জায়গাতেও বলেছে। ৪০:৫২ আয়াতে: সেদিন জালিমদের ওজর কোনো উপকারে আসবে না। আর ৬৬:৭ আয়াতে কুফরকারীদের বলা হবে: আজ ওজর পেশ কোরো না, তোমরা যা করতে, শুধু তারই প্রতিফল তোমাদের দেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Nun Stays On",
          "bn": "শেষের নূন কেন রইল"
        },
        "p": [
          {
            "en": "The last word of the verse is fa-ya'tadhirun, and its final nun shows the verb in the raf'. At-Tabari raises the question himself: why was the raf' chosen over the nasb, wa qablahu jahd, when a negation comes before it? His first answer is grammatical. The verb is in the raf' 'atfan, joined by coordination to wa la yu'dhanu. Al-Baghawi says the same in a phrase: raf', coordinated on yu'dhanu. Two commentators, then, read the fa as joining the second verb to the first, and both keep the negation's verb, yu'dhanu, as the anchor.",
            "bn": "আয়াতের শেষ শব্দ ফা-ইয়া'তাযিরূন। শেষের নূনটি বলে দেয়, ক্রিয়াটি রাফ অবস্থায় আছে। প্রশ্নটা তাবারী নিজেই তোলেন: আগে একটি নেতিবাচক শব্দ থাকা সত্ত্বেও, ওয়া কাবলাহূ জাহদ, নাসব না নিয়ে রাফ কেন বেছে নেওয়া হলো? তাঁর প্রথম জবাব ব্যাকরণের। ক্রিয়াটি রাফ পেয়েছে 'আতফ হিসেবে, অর্থাৎ ওয়া লা ইউ'যানু-র সঙ্গে সংযুক্ত হয়ে। বাগাভীও সংক্ষেপে একই কথা বলেন: রাফ, ইউ'যানু-র উপর 'আতফ। তাহলে দুজন মুফাসসিরই 'ফা'-কে দেখছেন দ্বিতীয় ক্রিয়াটিকে প্রথমটির সঙ্গে জুড়ে দেওয়ার শব্দ হিসেবে। আর দুজনের কাছেই নোঙর হলো না-বাচক ক্রিয়াটি, ইউ'যানু।"
          },
          {
            "en": "His second answer is about sound. The raf' was preferred, he says, li-annahu ra'su ayatin, because the word is a verse-end, paired with the verse-ends before it. Yet he does not call the nasb wrong. Had it come in the nasb, it would have been allowed, as in 35:36, la yuqda 'alayhim fa-yamutu, death is not decreed for them so that they might die, where the verb after the fa drops its nun. Both are allowed, he says, the raf' and the nasb, as with 2:245, fa-yuda'ifahu lahu, which was read in both cases.",
            "bn": "তাঁর দ্বিতীয় জবাব ধ্বনির। তিনি বলেন, রাফ বেছে নেওয়া হয়েছে লি-আন্নাহূ রা'সু আয়াহ, কারণ শব্দটি আয়াতের শেষ শব্দ, আর আগের আয়াতগুলোর শেষ শব্দের সঙ্গে তার মিল রাখা হয়েছে। তবু নাসবকে তিনি ভুল বলেন না। নাসব হলেও তা বৈধ হতো, যেমন ৩৫:৩৬ আয়াতে: লা ইউকদা 'আলাইহিম ফা-ইয়ামূতূ, তাদের মৃত্যুর ফয়সালা করা হবে না যে তারা মরে যাবে। সেখানে 'ফা'-এর পরের ক্রিয়াটির নূন ঝরে গেছে। তাবারী বলেন, রাফ ও নাসব দুটোই বৈধ, যেমন ২:২৪৫ আয়াতের ফা-ইউদা'ইফাহূ লাহূ, যা দুইভাবেই পড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Farra' and the Rhyme",
          "bn": "ফাররা ও আয়াতের অন্ত্যমিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the same case from the grammarian al-Farra'. The fa, al-Farra' says, is nasaq, coordination, joined to yu'dhanu, and this was allowed because the ends of the speech here are in nun. Had the verse said fa-ya'tadhiru, without the nun, lam yuwafiq al-ayat: it would not have matched the verses. He too cites 35:36 with the nasb, and 2:245 with both the nasb and the raf', and he closes with three words: wa kulluhu sawab, and all of it is correct. In the text fetched for this verse, al-Qurtubi relays the passage and adds no comment of his own.",
            "bn": "কুরতুবী একই আলোচনা আনেন ব্যাকরণবিদ ফাররা থেকে। ফাররা বলেন, এখানে 'ফা' হলো নাসাক, অর্থাৎ সংযোজক, ইউ'যানু-র সঙ্গে যুক্ত। এমনটা বৈধ হয়েছে, কারণ এখানে কথার শেষগুলো নূনে। আয়াতে যদি নূন ছাড়া ফা-ইয়া'তাযিরূ বলা হতো, লাম ইউওয়াফিকিল আয়াত: তাহলে আশপাশের আয়াতগুলোর সঙ্গে মিলত না। তিনিও নাসবের উদাহরণ হিসেবে ৩৫:৩৬ আনেন, আর ২:২৪৫ আনেন নাসব ও রাফ দুই পাঠের উদাহরণ হিসেবে। শেষে তিনটি শব্দে কথা শেষ করেন: ওয়া কুল্লুহূ সাওয়াব, সবগুলোই সঠিক। এ আয়াতের জন্য কুরতুবীর যে লেখা আনা হয়েছে, তাতে তিনি কথাগুলো উদ্ধৃত করেই থেমেছেন, নিজের কোনো মন্তব্য যোগ করেননি।"
          },
          {
            "en": "Do the two endings change the sense? The grammarians consulted here do not say so. They argue from coordination and from the verse-ends, and both call either form permissible. The paraphrases do not take the question up either. Ibn Kathir writes li-ya'tadhiru, so that they might excuse themselves, which states a purpose. The Muyassar keeps the verse's own fa-ya'tadhirun and adds its reason, because they have no excuse. This page leaves the point as the sources leave it: the leave is withheld, and the excuse does not come.",
            "bn": "দুই রূপে কি অর্থ বদলায়? এখানে যে ব্যাকরণবিদদের দেখা হয়েছে, তাঁরা তেমন কিছু বলেন না। তাঁদের যুক্তি সংযোজন আর আয়াতের শেষ নিয়ে, আর দুজনেই দুই রূপকে বৈধ বলেন। তাফসীরের ব্যাখ্যাগুলোও প্রশ্নটা তোলে না। ইবন কাসীর লেখেন লি-ইয়া'তাযিরূ, যাতে তারা ওজর পেশ করতে পারে, যা উদ্দেশ্য বোঝায়। মুয়াসসার আয়াতের নিজের ফা-ইয়া'তাযিরূন-ই রাখে, আর কারণ জুড়ে দেয়: তাদের কোনো ওজর নেই। সূত্রগুলো বিষয়টি যেখানে রেখেছে, এ পাতাও সেখানেই রাখছে: অনুমতি মিলবে না, ওজরও আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Scene Among Several",
          "bn": "অনেক দৃশ্যের একটি"
        },
        "p": [
          {
            "en": "Elsewhere the Qur'an does let the deniers speak on that Day, and the page on 77:38 sets out how the commentators reconcile the two. Here Ibn Kathir's own frame is enough. The courts of the Resurrection, he says, are states, and the Lord tells of this state at one time and of that state at another, to show how severe that Day's terrors and upheavals are. Then he adds a sentence about the surah's shape: wa li-hadha, for this reason, after every section of this speech He says, woe that day to the deniers.",
            "bn": "কুরআনের অন্য জায়গায় সেদিন মিথ্যা প্রতিপন্নকারীদের কথা বলতে দেখা যায়। দুই বর্ণনা মুফাসসিররা কীভাবে মেলান, তা ৭৭:৩৮-এর পাতায় আছে। এখানে ইবন কাসীরের নিজের কাঠামোটুকুই যথেষ্ট। তিনি বলেন, কিয়ামতের ময়দানের অবস্থা একেক সময় একেক রকম। রব কখনো এই অবস্থার খবর দেন, কখনো ওই অবস্থার, যাতে বোঝা যায় সেদিনের বিভীষিকা আর কম্পন কত ভয়ংকর। তারপর সূরার গড়ন নিয়ে তিনি একটি বাক্য যোগ করেন: ওয়া লি-হাযা, এ কারণেই এ বক্তব্যের প্রতিটি অংশের পর তিনি বলেন, সেদিন দুর্ভোগ মিথ্যা প্রতিপন্নকারীদের জন্য।"
          },
          {
            "en": "So 77:37 is not a new thought. It is the seal on this scene, as the refrain seals each scene before it. The verse's verb also appears in 16:84: thumma la yu'dhanu lilladhina kafaru wa la hum yusta'tabun, then no leave will be given to those who disbelieved, nor will they be asked to make amends. Its closing words are the same as those of 30:57, the verse as-Sa'di cites. And the root of ya'tadhirun is the root of 'udhr, excuse, which the surah used in 77:6: the reminder was cast as an excuse or a warning. That echo is explained on the page for 77:5.",
            "bn": "তাই ৭৭:৩৭ কোনো নতুন ভাবনা নয়। এ দৃশ্যের উপর সেটি সিলমোহর, যেমন আগের প্রতিটি দৃশ্যের উপর এই ধুয়া সিলমোহর হয়ে এসেছে। এ আয়াতের ক্রিয়াটি ১৬:৮৪ আয়াতেও আছে: সুম্মা লা ইউ'যানু লিল্লাযীনা কাফারূ ওয়া লা হুম ইউসতা'তাবূন, তারপর কুফরকারীদের অনুমতি দেওয়া হবে না, আর তাদের কাছে সন্তুষ্টি অর্জনের সুযোগও চাওয়া হবে না। এর শেষের শব্দগুলো হুবহু ৩০:৫৭-এর শেষ শব্দ, যে আয়াত সা'দী উদ্ধৃত করেছেন। আর ইয়া'তাযিরূন যে ধাতু থেকে, 'উযর, অর্থাৎ ওজর, শব্দটিও সেই ধাতুর। সূরাটি ৭৭:৬ আয়াতে শব্দটি ব্যবহার করেছে: উপদেশ পৌঁছে দেওয়া হয়েছে ওজর হিসেবে, অথবা সতর্কবাণী হিসেবে। এ প্রতিধ্বনির ব্যাখ্যা ৭৭:৫-এর পাতায় আছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes the deniers on the Day of Resurrection as the text describes them, and the judgement there belongs to Allah alone. It licenses nothing against any living person or community, and it makes no reader the judge of whose excuse will be refused. None of the commentators consulted attaches a hadith to this verse, and none gives an occasion of revelation for it. The people the surah has in view throughout are the ones its refrain names, al-mukadhdhibin, those who called the Day a lie.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কিয়ামতের দিনে মিথ্যা প্রতিপন্নকারীদের যে অবস্থা কুরআন বর্ণনা করেছে, আয়াতটি ঠিক ততটুকুই বলে, আর সেখানে ফয়সালা একমাত্র আল্লাহর। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কার ওজর কবুল হবে না, তার বিচারক কোনো পাঠককে বানায় না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটি এর নাযিলের কোনো উপলক্ষও বলেনি। গোটা সূরা যাদের কথা বলছে, তাদের নাম এর ধুয়াতেই আছে: আল-মুকাযযিবীন, যারা সেই দিনকে মিথ্যা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Spending the Leave We Have",
          "bn": "হাতে থাকা সুযোগের ব্যবহার"
        },
        "p": [
          {
            "en": "Every excuse a person makes in this life is made with leave. The listener lets us speak; time lets us explain. The verse describes a place where that leave has ended, and the commentators give its reason from several sides: the proof already stands, no excuse is left, or an excuse offered would not be taken. Al-Junayd's line moves the matter back into the present. The excuse is lost, in his words, by turning away from the Benefactor and denying His gifts, and that turning happens here, day by day.",
            "bn": "এ জীবনে মানুষ যত ওজর দেয়, সবই দেয় অনুমতি পেয়ে। শ্রোতা আমাদের কথা বলতে দেন, সময় আমাদের বুঝিয়ে বলার সুযোগ দেয়। আয়াতটি এমন এক জায়গার কথা বলে, যেখানে সেই অনুমতি ফুরিয়ে গেছে। মুফাসসিররা এর কারণ বলেন কয়েক দিক থেকে: প্রমাণ আগেই দাঁড়িয়ে গেছে, ওজর আর বাকি নেই, কিংবা পেশ করলেও তা কবুল হবে না। জুনাইদের কথা বিষয়টাকে টেনে আনে বর্তমানে। তাঁর ভাষায় ওজর হারিয়ে যায় নিয়ামতদাতা থেকে মুখ ফিরিয়ে আর তাঁর দান অস্বীকার করে। আর সেই মুখ ফেরানো ঘটে এখানেই, দিনের পর দিন।"
          },
          {
            "en": "That makes the verse a question about how the leave is used now. An excuse can be spent defending a wrong, or an admission can be spent repairing it. The first leaves the wrong where it was; the second still has time to change something. A reader who finds himself quick with reasons and slow with apologies has been shown, by these four words, where that habit ends. The safer course is to say the hard words now, to people and to Allah, while speaking is still allowed and an honest admission is still heard.",
            "bn": "তাই আয়াতটি আসলে একটা প্রশ্ন: এখনকার সুযোগ আমরা কীভাবে খরচ করছি। ওজর খরচ করা যায় অন্যায়ের পক্ষে সাফাই গাইতে, আবার স্বীকারোক্তি খরচ করা যায় সেই অন্যায় মেরামতে। প্রথমটি অন্যায়কে যেখানে ছিল সেখানেই রেখে দেয়। দ্বিতীয়টির হাতে এখনো কিছু বদলানোর সময় আছে। যে পাঠক দেখেন, যুক্তি দিতে তিনি চটপটে আর মাফ চাইতে ধীর, এ চারটি শব্দ তাঁকে দেখিয়ে দিল সে অভ্যাস কোথায় গিয়ে শেষ হয়। নিরাপদ পথ হলো কঠিন কথাগুলো এখনই বলে ফেলা, মানুষের কাছে আর আল্লাহর কাছে, যতক্ষণ কথা বলার অনুমতি আছে আর সৎ স্বীকারোক্তি শোনা হয়।"
          }
        ]
      }
    ]
  },
  "77:38": {
    "sections": [
      {
        "h": {
          "en": "The Day Spoken Of as Here",
          "bn": "দিনটি এখন চোখের সামনে"
        },
        "p": [
          {
            "en": "Hadha yawmu al-fasl; jama'nakum wa-l-awwalin: this is the Day of Decision; We have gathered you and the former peoples. The verse is five Arabic words in two clauses. The first points at the day with hadha, this, as though it is already in view. The second reports a gathering as something done. The name al-fasl has been explained where the surah first gives it, in 77:13 and 77:14, and is not taken up again here. This article stays with who is gathered, and with the dare of 77:39.",
            "bn": "হাযা ইয়াওমুল ফাসল, জামা'নাকুম ওয়াল আওয়ালীন: এটাই ফয়সালার দিন, আমি একত্র করেছি তোমাদের আর আগের লোকদের। আরবিতে পাঁচটি শব্দ, দুটি অংশ। প্রথম অংশ হাযা, অর্থাৎ এই, বলে দিনটির দিকে ইশারা করে, যেন দিনটা চোখের সামনেই আছে। দ্বিতীয় অংশ জমায়েতের খবর দেয় ঘটে যাওয়া কাজের মতো করে। আল-ফাসল নামের ব্যাখ্যা সূরা আগেই দিয়েছে, যেখানে নামটি প্রথম আসে, ৭৭:১৩ ও ৭৭:১৪ আয়াতে। এখানে আর সে আলোচনায় ফেরা হবে না। এ লেখার বিষয় কাদের জমায়েত করা হলো, আর ৭৭:৩৯ আয়াতের চ্যালেঞ্জ।"
          },
          {
            "en": "Who is speaking, and to whom? Ibn Kathir calls the verse an address from the Creator to His servants. At-Tabari says Allah says it to these deniers of the resurrection on the day they are raised. Al-Qurtubi supplies an unspoken verb: and it will be said to them. All three place the words on the day itself, spoken to people already standing in it. So the past tense of jama'nakum is not a forecast. It describes a gathering to those already brought to it.",
            "bn": "কে বলছেন, কাকে বলছেন? ইবন কাসীর বলেন, এ হলো স্রষ্টার পক্ষ থেকে তাঁর বান্দাদের প্রতি সম্বোধন। তাবারী বলেন, পুনরুত্থান অস্বীকারকারীদের যেদিন ওঠানো হবে, সেদিন আল্লাহ তাদের এ কথা বলবেন। কুরতুবী একটা অনুক্ত ক্রিয়া জুড়ে দেন: আর তাদের বলা হবে। তিনজনই কথাগুলোকে বসান সেই দিনের ভেতরেই, যারা ইতিমধ্যে সেখানে দাঁড়িয়ে আছে তাদের উদ্দেশে। তাই জামা'নাকুম শব্দের অতীত রূপ কোনো ভবিষ্যদ্বাণী নয়। এ হলো সেই লোকদের কাছে জমায়েতের বর্ণনা, যাদের আগেই সেখানে এনে হাজির করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Silent at One Station",
          "bn": "এক পর্বের নীরবতা"
        },
        "p": [
          {
            "en": "The verse arrives straight after a hard silence. In 77:35 and 77:36: this is a day on which they will not speak, nor will they be permitted to make excuses. Then 77:37 repeats the refrain, woe that day to the deniers. At-Tabari raises the obvious question himself. How can it say they will not speak, when Allah reports them saying, our Lord, bring us out of it (23:107), and our Lord, You caused us to die twice and gave us life twice (40:11)? His answer is short: that holds in some of the day's conditions and not in others.",
            "bn": "আয়াতটি আসে কঠিন এক নীরবতার ঠিক পরে। ৭৭:৩৫ ও ৭৭:৩৬ আয়াতে বলা হয়েছে, এ এমন দিন যেদিন তারা কথা বলবে না, ওজর পেশের অনুমতিও তাদের দেওয়া হবে না। তারপর ৭৭:৩৭ আয়াতে ফিরে আসে সেই বাক্য: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। স্বাভাবিক প্রশ্নটা তাবারী নিজেই তোলেন। আল্লাহ তো জানিয়েছেন, তারা বলবে: হে আমাদের রব, আমাদের এখান থেকে বের করুন (২৩:১০৭)। আরও বলবে: হে আমাদের রব, আপনি আমাদের দুবার মৃত্যু দিয়েছেন, দুবার জীবন দিয়েছেন (৪০:১১)। তাহলে তারা কথা বলবে না, এ কথা কীভাবে? তাঁর জবাব সংক্ষিপ্ত: সেদিনের কিছু অবস্থায় এমন হবে, সব অবস্থায় নয়।"
          },
          {
            "en": "His proof is from the language: the Arabs attach the word day to a verb only when they mean an hour of that day, as in I came the day your brother visited you. Al-Qurtubi speaks of the Day's stations and appointed times, this being one in which they are silent. He also carries a report from 'Ikrima from Ibn 'Abbas, who was asked about this verse beside 20:108, you hear nothing but a whisper. Ibn 'Abbas recited 22:47, a day with your Lord is as a thousand years, and said each measure of those days has its own colour.",
            "bn": "এর পক্ষে তিনি ভাষা থেকে প্রমাণ দেন। আরবরা দিন শব্দটিকে কোনো ক্রিয়ার সঙ্গে জোড়ে কেবল তখন, যখন সেই দিনের একটা সময় বোঝাতে চায়। যেমন তারা বলে, তোমার ভাই যেদিন তোমার কাছে এল, সেদিন আমি এসেছিলাম। কুরতুবী বলেন, কিয়ামতের দিনের অনেকগুলো স্থান ও নির্ধারিত সময় আছে, আর এটি তার একটি, যখন তারা কথা বলবে না। তিনি ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আনেন। তাঁকে এ আয়াত আর ২০:১০৮ আয়াত নিয়ে প্রশ্ন করা হয়েছিল, যেখানে আছে: তুমি মৃদু আওয়াজ ছাড়া কিছুই শুনবে না। জবাবে তিনি ২২:৪৭ আয়াত পড়েন, তোমার রবের কাছে একটি দিন তোমাদের গণনার হাজার বছরের মতো। তারপর বলেন, সেই দিনগুলোর প্রতিটি পর্বের রং আলাদা।"
          },
          {
            "en": "Al-Qurtubi adds the view of al-Hasan: they will not speak with an argument, even though they speak. Ibn Kathir describes the courts of that day as passing in stages, the Lord telling of one stage here and another there, to show its terrors. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, also speaks of stages on the plain of gathering. The texts take the matter that far, and no further here. What matters for 77:38 is the order: the deniers are first left without words, and then told where they are standing, and with whom.",
            "bn": "কুরতুবী হাসানের মতও আনেন: তারা কথা বললেও এমন কোনো যুক্তি দিয়ে বলবে না যা কাজে আসে। ইবন কাসীরের বর্ণনায় সেদিনের বিচারপর্ব চলবে ধাপে ধাপে। রব কোথাও একটি ধাপের খবর দেন, কোথাও আরেকটির, সেদিনের ভয়াবহতা দেখানোর জন্য। মাআরিফুল কুরআনও রূহুল মাআনীর বরাতে হাশরের ময়দানের নানা ধাপের কথা বলে। গ্রন্থগুলো বিষয়টিকে এ পর্যন্তই নিয়ে যায়, এখানেও এর বেশি নয়। ৭৭:৩৮ আয়াতের জন্য জরুরি হলো ক্রমটা। অস্বীকারকারীদের আগে নির্বাক করে দেওয়া হয়। তারপর জানানো হয় তারা কোথায় দাঁড়িয়ে, আর কাদের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the You Are",
          "bn": "এই তোমরা কারা"
        },
        "p": [
          {
            "en": "Jama'nakum, We have gathered you: who is you? At-Tabari's answer is in his opening words, these deniers of the resurrection. The Muyassar names them as a group: O company of the disbelievers of this community, the umma to which Muhammad ﷺ was sent. Al-Baghawi says the same in three words, the deniers of this umma. Al-Qurtubi carries a report from ad-Dahhak from Ibn 'Abbas: He gathered those who denied Muhammad and those who denied the prophets before him. In these glosses, then, the you is the people who heard this message and rejected it.",
            "bn": "জামা'নাকুম, আমি তোমাদের একত্র করেছি। এই তোমরা কারা? তাবারীর জবাব তাঁর শুরুর কথাতেই আছে: পুনরুত্থান অস্বীকারকারী এই লোকেরা। মুয়াসসার তাদের একটা দল হিসেবে চিহ্নিত করে: হে এই উম্মতের কাফিরেরা, অর্থাৎ যে উম্মতের কাছে মুহাম্মাদ ﷺ প্রেরিত হয়েছিলেন। বাগাভী তিনটি শব্দে একই কথা বলেন: এই উম্মতের অস্বীকারকারীরা। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন: যারা মুহাম্মাদকে অস্বীকার করেছিল আর যারা তাঁর আগের নবীদের অস্বীকার করেছিল, তিনি তাদের একত্র করলেন। এসব ব্যাখ্যায় তাহলে তোমরা মানে সেই লোকেরা, যারা এ বাণী শুনেছিল এবং প্রত্যাখ্যান করেছিল।"
          },
          {
            "en": "The surah itself points the same way. The refrain that frames this verse, in 77:37 and again in 77:40, is woe that day to the deniers, and at-Tabari opens his comment on 77:35 with the same people, these deniers of Allah's reward and punishment. Ibn Kathir frames the verse more widely. For him it is an address from the Creator to His servants, and he says Allah gathers all of them by His power on one plain. The texts leave the difference as it is: the narrower glosses name who is rebuked, Ibn Kathir the gathering that holds everyone.",
            "bn": "সূরার নিজের গঠনও একই দিকে ইঙ্গিত করে। এ আয়াতের দুপাশে, ৭৭:৩৭ ও ৭৭:৪০ আয়াতে, একই বাক্য: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। আর ৭৭:৩৫ আয়াতের ব্যাখ্যা তাবারী শুরু করেন এই লোকদের দিয়েই, যারা আল্লাহর পুরস্কার ও শাস্তি অস্বীকার করে। ইবন কাসীর আয়াতটিকে দেখেন আরও বড় পরিসরে। তাঁর কাছে এটি বান্দাদের প্রতি স্রষ্টার সম্বোধন। তিনি বলেন, আল্লাহ নিজের কুদরতে তাদের সবাইকে এক ময়দানে জড়ো করেন। গ্রন্থগুলো পার্থক্যটা যেমন আছে তেমনই রেখে দেয়। সংকীর্ণ ব্যাখ্যাগুলো বলে কাদের তিরস্কার করা হচ্ছে, আর ইবন কাসীর বর্ণনা করেন এমন এক জমায়েত, যাতে সবাই আছে।"
          },
          {
            "en": "What defines the group in these glosses? Not a city or a tribe: the Muyassar says the disbelievers of this community, and al-Baghawi says its deniers. Ibn 'Abbas, in al-Qurtubi's report, says those who denied Muhammad. The category is drawn by what a person did with the message, not by where or when he was born. A reader of this umma is therefore not addressed by the rebuke merely by belonging to it, and is not safe from it merely by belonging either.",
            "bn": "এসব ব্যাখ্যায় দলটা চেনা যায় কী দিয়ে? শহর বা গোত্র দিয়ে নয়। মুয়াসসার বলে এই উম্মতের কাফিরেরা, আর বাগাভী বলেন এর অস্বীকারকারীরা। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, যারা মুহাম্মাদকে অস্বীকার করেছিল। দলটা চিহ্নিত হচ্ছে বাণীর সঙ্গে মানুষটি কী আচরণ করেছে তা দিয়ে, কোথায় বা কবে জন্মেছে তা দিয়ে নয়। তাই এই উম্মতের কোনো পাঠক শুধু এর সদস্য বলেই এ তিরস্কারের লক্ষ্য হন না। আবার শুধু সদস্য বলেই এ থেকে নিরাপদও নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Went Before",
          "bn": "যারা আগে চলে গেছে"
        },
        "p": [
          {
            "en": "Wa-l-awwalin, and the former peoples: who are they? At-Tabari glosses the gathering as being between you and all who were before you of the destroyed nations. Al-Baghawi says the former ones who denied their prophets. The Muyassar says the former disbelievers of the past nations. Ibn 'Abbas, in al-Qurtubi's report, says those who denied the prophets before Muhammad. None of these makes al-awwalin simply everyone who lived earlier. In each gloss the former peoples are the earlier deniers, the nations who met their own messengers as the deniers of this umma met theirs.",
            "bn": "ওয়াল আওয়ালীন, আর আগের লোকেরা। তারা কারা? তাবারী জমায়েতের ব্যাখ্যা দেন এভাবে: তোমাদের আর তোমাদের আগের সব ধ্বংসপ্রাপ্ত জাতির মধ্যে জমায়েত। বাগাভী বলেন, আগের সেই লোকেরা যারা নিজেদের নবীদের অস্বীকার করেছিল। মুয়াসসার বলে, অতীত জাতিগুলোর আগের কাফিরেরা। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, যারা মুহাম্মাদের আগের নবীদের অস্বীকার করেছিল। এদের কেউই আওয়ালীন বলতে আগে জন্মানো সব মানুষকে বোঝান না। প্রতিটি ব্যাখ্যায় আগের লোকেরা মানে আগের অস্বীকারকারীরা। তারা সেই জাতি, যারা নিজেদের রাসূলের সঙ্গে তেমনই আচরণ করেছিল, যেমন এই উম্মতের অস্বীকারকারীরা করেছিল তাদের রাসূলের সঙ্গে।"
          },
          {
            "en": "The word has been heard before in this surah. In 77:16, a-lam nuhliki al-awwalin: did We not destroy the former peoples? Then 77:17: then We make the later ones follow them, and 77:18: thus do We deal with the criminals. The same al-awwalin who were named there as destroyed are named here as gathered. At-Tabari's phrase for them in this verse, the destroyed nations, lets the two verses meet. The first listeners knew those peoples as stories of ruined towns. In 77:38 the stories are no longer told to them. They are standing beside them.",
            "bn": "শব্দটি এ সূরায় আগেও এসেছে। ৭৭:১৬ আয়াতে: আমি কি আগের লোকদের ধ্বংস করিনি? তারপর ৭৭:১৭: এরপর পরের লোকদেরও তাদের পেছনে পাঠাব। আর ৭৭:১৮: অপরাধীদের সঙ্গে আমি এমনই করে থাকি। যে আওয়ালীনের কথা সেখানে ধ্বংসপ্রাপ্ত হিসেবে এসেছে, এখানে তাদের কথা আসছে জমায়েত হওয়া মানুষ হিসেবে। এ আয়াতে তাবারী তাদের বলেছেন ধ্বংসপ্রাপ্ত জাতি, আর এই শব্দেই দুই আয়াত মিলে যায়। প্রথম শ্রোতারা ওই জাতিগুলোকে চিনত বিরান জনপদের কাহিনি হিসেবে। ৭৭:৩৮ আয়াতে সেই কাহিনি আর তাদের শোনানো হচ্ছে না। তারা এখন ওই লোকদের পাশেই দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Plain for Every Age",
          "bn": "সব যুগের এক ময়দান"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the gathering in one sentence with three pictures. Allah gathers them by His power fi sa'idin wahid, on one plain; the caller makes them hear; and the sight reaches through them. One ground, so no generation has a separate place. One voice, so no one stands too far back to be summoned. One gaze that takes in every one of them, so no one is hidden behind a crowd. Centuries of people who never met now stand within the same view.",
            "bn": "ইবন কাসীর এক বাক্যে জমায়েতের তিনটি ছবি আঁকেন। আল্লাহ নিজের কুদরতে তাদের জড়ো করেন ফী সাঈদিন ওয়াহিদ, এক ময়দানে। আহ্বানকারী তাদের সবাইকে নিজের ডাক শোনায়। আর দৃষ্টি তাদের সবাইকে ভেদ করে পৌঁছে যায়। মাটি একটাই, তাই কোনো প্রজন্মের আলাদা জায়গা নেই। ডাক একটাই, তাই এত পেছনে কেউ নেই যে ডাক শুনবে না। দৃষ্টি একটাই, যা প্রত্যেককে দেখে, তাই ভিড়ের আড়ালে কেউ লুকাতে পারে না। শত শত বছরের যে মানুষেরা কখনো একে অপরকে দেখেনি, তারা এখন একই দৃষ্টির ভেতরে দাঁড়িয়ে।"
          },
          {
            "en": "Those words also appear in a long hadith of intercession in Sahih al-Bukhari (4712), narrated by Abu Hurayra, in which the Prophet ﷺ said: \"The people, the first and the last, will be gathered on one plain; the caller will make them hear, and the sight will reach through them.\" No tafsir consulted for this verse attaches it to the verse, so it stands here as a general report about the Day. The Qur'an says the same in its own words in 56:49 and 56:50: the former and the later will be gathered to the appointed time of a known day.",
            "bn": "এই কথাগুলো সহীহ বুখারীর (৪৭১২) শাফাআতের এক দীর্ঘ হাদিসেও আছে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"আগের ও পরের সব মানুষকে এক ময়দানে জড়ো করা হবে। আহ্বানকারী তাদের ডাক শোনাবে, আর দৃষ্টি তাদের সবার কাছে পৌঁছে যাবে।\" এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বর্ণনাটিকে আয়াতের সঙ্গে যুক্ত করেনি। তাই এখানে এটি এসেছে সেদিন সম্পর্কে একটি সাধারণ বর্ণনা হিসেবে। কুরআন নিজের ভাষায় একই কথা বলেছে ৫৬:৪৯ ও ৫৬:৫০ আয়াতে: আগের ও পরের সবাইকে একত্র করা হবে এক নির্দিষ্ট দিনের নির্ধারিত সময়ে।"
          },
          {
            "en": "At-Tabari adds what the gathering means for those who denied it. We have gathered you, he says, for your appointment that We used to promise you in the world, the gathering of you with all who came before you; and then a short sentence: fa-qad waffayna lakum bi-dhalik, so We have kept that promise to you. The resurrection was the very thing these people called impossible. The first fact they are told on its day is that it has been done as it was said. The past tense of the verse carries that weight.",
            "bn": "অস্বীকারকারীদের জন্য এ জমায়েতের মানে কী, তাবারী তা যোগ করেন। তিনি বলেন, আমি তোমাদের জমায়েত করেছি তোমাদের সেই নির্ধারিত সময়ের জন্য, যার ওয়াদা দুনিয়াতে তোমাদের দিয়ে আসছিলাম, অর্থাৎ তোমাদের আর তোমাদের আগের সবার একসঙ্গে জমায়েত। তারপর ছোট্ট একটি বাক্য: ফাকাদ ওয়াফফাইনা লাকুম বিযালিক, সে ওয়াদা আমি তোমাদের কাছে পূরণ করেছি। পুনরুত্থানকেই এরা অসম্ভব বলত। সেদিন তাদের প্রথম যে খবর দেওয়া হয়, তা হলো, যেমন বলা হয়েছিল ঠিক তেমনই ঘটে গেছে। আয়াতের অতীতকাল সেই ভারটুকু বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dare No One Takes Up",
          "bn": "যে চ্যালেঞ্জ কেউ নেয় না"
        },
        "p": [
          {
            "en": "The gathering is followed at once by 77:39: fa-in kana lakum kaydun fa-kidun, so if you have a plan, then plan against Me. At-Tabari reads it as: if you have some stratagem for escaping His punishment today, use it. The Muyassar adds, and rescue yourselves from Allah's seizing and His retribution. Al-Baghawi reports Muqatil: if you have a stratagem, devise it for yourselves. As-Sa'di explains the plan as power to get out of My dominion, then says they have no power and no authority, and cites 55:33, the dare to pass beyond the regions of the heavens and the earth.",
            "bn": "জমায়েতের পরপরই আসে ৭৭:৩৯: ফাইন কানা লাকুম কাইদুন ফাকীদূন, তোমাদের কোনো কৌশল থাকলে আমার বিরুদ্ধে খাটাও। তাবারীর ব্যাখ্যা: আজ তাঁর শাস্তি থেকে বাঁচার কোনো ফন্দি থাকলে তা কাজে লাগাও। মুয়াসসার যোগ করে: আর আল্লাহর পাকড়াও ও প্রতিশোধ থেকে নিজেদের উদ্ধার করো। বাগাভী মুকাতিলের কথা আনেন: কোনো ফন্দি থাকলে নিজেদের জন্য তা খাটাও। সা'দীর ব্যাখ্যায় কৌশল মানে আমার রাজত্ব থেকে বেরিয়ে যাওয়ার ক্ষমতা। তারপর তিনি বলেন, তাদের কোনো ক্ষমতা নেই, কোনো জোরও নেই। সঙ্গে আনেন ৫৫:৩৩, যেখানে আসমান ও জমিনের সীমানা পেরিয়ে যাওয়ার চ্যালেঞ্জ।"
          },
          {
            "en": "Al-Qurtubi keeps several readings side by side without choosing. The first matches the others: a stratagem for escaping ruin, and you will find none. Then, from ad-Dahhak from Ibn 'Abbas: if you are able to wage war, wage it against Me; in the world you fought Muhammad ﷺ and fought Me, so fight Me today. Another view: in the world you went on in disobedience, and now you can neither do it nor defend yourselves. A last view makes the words the Prophet's ﷺ own, like the words of Hud (AS) in 11:55: so plot against me all together.",
            "bn": "কুরতুবী কয়েকটি ব্যাখ্যা পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। প্রথমটি অন্যদের মতোই: ধ্বংস থেকে বাঁচার ফন্দি, যা তোমরা পাবে না। তারপর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা: যুদ্ধ করার সামর্থ্য থাকলে আমার বিরুদ্ধে করো। দুনিয়াতে তোমরা মুহাম্মাদ ﷺ-এর বিরুদ্ধে লড়েছ, আমার বিরুদ্ধে লড়েছ, আজ আমার সঙ্গে লড়ে দেখাও। আরেকটি মত: দুনিয়াতে তোমরা নাফরমানি করে চলেছিলে, আজ তা করার সাধ্যও নেই, নিজেদের রক্ষার সাধ্যও নেই। শেষ মতে কথাগুলো নবী ﷺ-এর নিজের, ১১:৫৫ আয়াতে হুদ (আঃ)-এর কথার মতো: তোমরা সবাই মিলে আমার বিরুদ্ধে ফন্দি আঁটো।"
          },
          {
            "en": "Ibn Kathir calls it a serious threat and a harsh warning: if you can save yourselves from My seizing, then do so, but you cannot. He cites 11:57, you will not harm Him at all, and a hadith which Sahih Muslim (2577) records from Abu Dharr (RA), in which the Prophet ﷺ relates from his Lord that His servants will never be able to harm Him, nor to benefit Him. Its wording is in the reflection on 41:46. Set after 77:38, the dare lands on a full assembly. Every plotter of every generation stands on one plain, and not one plan is put forward.",
            "bn": "ইবন কাসীর একে বলেন কঠিন হুমকি ও কড়া সতর্কবাণী: আমার পাকড়াও থেকে নিজেদের বাঁচাতে পারলে বাঁচাও, কিন্তু তোমরা পারবে না। তিনি আনেন ১১:৫৭, তোমরা তাঁর কোনোই ক্ষতি করতে পারবে না। আরও আনেন একটি হাদিস, যা সহীহ মুসলিম (২৫৭৭) আবু যর (রাঃ) থেকে বর্ণনা করেছে। নবী ﷺ তাঁর রবের পক্ষ থেকে জানান, বান্দারা কখনো তাঁর ক্ষতি করতে পারবে না, উপকারও করতে পারবে না। এর ভাষ্য আছে ৪১:৪৬ আয়াতের আলোচনায়। ৭৭:৩৮ আয়াতের পরে চ্যালেঞ্জটা পড়ে পূর্ণ এক সমাবেশের উপর। সব প্রজন্মের সব ষড়যন্ত্রকারী এক ময়দানে দাঁড়িয়ে, অথচ একটি কৌশলও কেউ সামনে আনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Without a Target",
          "bn": "কারও দিকে আঙুল নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The commentators identify the you with the deniers of this umma and the former peoples with earlier nations who denied their prophets, and the verse describes them as the text describes them, on a day when Allah alone decides. It licenses nothing against any living person or community, and it makes no reader a judge of who will stand in which company. No tafsir consulted here attaches a hadith to 77:38 itself, and none gives an occasion of revelation for it; the two narrations above are cited as general reports.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারেরা তোমরা বলতে বোঝান এই উম্মতের অস্বীকারকারীদের, আর আগের লোকেরা বলতে সেই জাতিগুলোকে, যারা নিজেদের নবীদের অস্বীকার করেছিল। আয়াত তাদের বর্ণনা দেয় ঠিক ততটুকু, যতটুকু পাঠে আছে, আর সেদিন ফয়সালা করবেন একমাত্র আল্লাহ। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কে কোন দলে দাঁড়াবে, সে বিচারের ভারও কোনো পাঠককে দেয় না। এখানে দেখা কোনো তাফসীর ৭৭:৩৮ আয়াতের সঙ্গে সরাসরি কোনো হাদিস যুক্ত করেনি, নাজিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। ওপরের বর্ণনা দুটি এসেছে সাধারণ বর্ণনা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing With the Generations",
          "bn": "সব প্রজন্মের সারিতে"
        },
        "p": [
          {
            "en": "The verse turns history into company. The peoples whose ruins a reader passes over in other surahs are not finished with; they are waiting on the same plain, and the reader will stand there too. Which of them a person is gathered among is not fixed by birth, as the glosses showed. It is settled by what each one did with the message that reached him. That question can still be answered, today, while the speaking and the excuses of this world are still allowed.",
            "bn": "এ আয়াতে ইতিহাস আর দূরের কাহিনি থাকে না, পাশের সঙ্গী হয়ে যায়। অন্য সূরায় যেসব জাতির ধ্বংসাবশেষের কথা পাঠক পেরিয়ে যান, তাদের অধ্যায় শেষ হয়নি। তারা একই ময়দানে অপেক্ষায়, আর পাঠককেও সেখানে দাঁড়াতে হবে। কে কাদের মধ্যে জমায়েত হবে, তা জন্ম দিয়ে ঠিক হয় না, ব্যাখ্যাগুলো সেটাই দেখিয়েছে। ঠিক হয় তার কাছে পৌঁছানো বাণী নিয়ে সে কী করেছে তা দিয়ে। এ প্রশ্নের জবাব এখনো দেওয়া যায়, আজই, যখন দুনিয়াতে কথা বলা আর ওজর পেশ করা এখনো চলে।"
          },
          {
            "en": "The dare of 77:39 turns back on the reader as well. Every plan made in this life against what Allah has commanded, every quiet arrangement to put off obedience, is a kayd of a small kind. On that day it will be asked for in the open, and it will have nothing to offer. The safer course is to bring the plans out now and lay them down, and to spend the time that remains preparing deeds, since words may not be allowed there.",
            "bn": "৭৭:৩৯ আয়াতের চ্যালেঞ্জ পাঠকের দিকেও ফিরে আসে। আল্লাহর হুকুমের বিপরীতে দুনিয়ার জীবনে আঁটা প্রতিটি পরিকল্পনা, আনুগত্য পিছিয়ে দেওয়ার প্রতিটি চুপচাপ বন্দোবস্ত, ছোট মাপের এক কাইদ। সেদিন প্রকাশ্যে তা হাজির করতে বলা হবে, আর তার দেওয়ার মতো কিছুই থাকবে না। নিরাপদ পথ হলো এখনই সেসব ফন্দি সামনে এনে নামিয়ে রাখা। আর বাকি সময়টা আমলের প্রস্তুতিতে ব্যয় করা, কারণ সেখানে হয়তো কথার অনুমতিই মিলবে না।"
          }
        ]
      }
    ]
  },
  "77:41": {
    "sections": [
      {
        "h": {
          "en": "The Turn After the Dare",
          "bn": "চ্যালেঞ্জের পরেই মোড়"
        },
        "p": [
          {
            "en": "Inna l-muttaqina fi zilalin wa 'uyun: indeed, the God-conscious are amid shades and springs. Five Arabic words, and they arrive without warning. Just before them, 77:38 names the Day of Decision, on which this generation is gathered with the peoples before it; 77:39 dares the deniers to use any plan they have against Allah; and 77:40 answers with the refrain, woe that day to the deniers. Then, with no connecting word, the scene changes, and for the first time in the surah the people of reward are shown.",
            "bn": "ইন্নাল মুত্তাকীনা ফী যিলালিন ওয়া উয়ূন: নিশ্চয়ই মুত্তাকীরা থাকবে ছায়া আর ঝর্ণার মাঝে। আরবিতে মাত্র পাঁচটি শব্দ, আর তারা আসে কোনো আগাম ইঙ্গিত ছাড়াই। ঠিক আগে ৭৭:৩৮ আয়াত ঘোষণা করেছে ফয়সালার দিনের কথা, যেদিন এ প্রজন্মকে আগের জাতিগুলোর সঙ্গে একত্র করা হবে। ৭৭:৩৯ আয়াত অস্বীকারকারীদের চ্যালেঞ্জ দিয়েছে: কোনো কৌশল থাকলে আল্লাহর বিরুদ্ধে খাটাও। ৭৭:৪০ আয়াত জবাব দিয়েছে সেই পরিচিত পুনরাবৃত্তি দিয়ে: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। তারপর কোনো সংযোগ-শব্দ ছাড়াই দৃশ্য বদলে যায়। সূরায় এই প্রথম পুরস্কারপ্রাপ্তদের দেখানো হলো।"
          },
          {
            "en": "Al-Qurtubi opens his note on the verse with one framing sentence: Allah informs of what the God-conscious will come to ghadan, tomorrow. The word is his, and it brings the Day of Decision as close as the morning after. The verse also carries the surah's only use of the word al-muttaqin. Ten times al-Mursalat says woe that day to the deniers, from 77:15 to 77:49, and this verse sits between the seventh and the eighth. The deniers are named over and over; the God-conscious are named once, here.",
            "bn": "কুরতুবী এ আয়াতের আলোচনা শুরু করেন একটি বাক্যে: মুত্তাকীরা গাদান, অর্থাৎ আগামীকাল কোথায় গিয়ে পৌঁছবে, আল্লাহ তা জানাচ্ছেন। 'আগামীকাল' শব্দটা তাঁর নিজের। এতে ফয়সালার দিন যেন রাত পোহালেই সকালের মতো কাছে চলে আসে। এ আয়াতেই সূরা মুরসালাতে আল-মুত্তাকীন শব্দটি একবারমাত্র এসেছে। সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য, এ বাক্য সূরায় দশটি জায়গায় এসেছে, ৭৭:১৫ থেকে ৭৭:৪৯ পর্যন্ত। আমাদের আয়াতটি বসেছে সপ্তম আর অষ্টমটির মাঝখানে। অস্বীকারকারীদের নাম এসেছে বারবার, মুত্তাকীদের নাম একবার, এখানেই।"
          },
          {
            "en": "Read in order, the placement is a mercy of its own; this is the article's reading, not a commentator's. Forty verses of oaths, ruined nations, an origin in weak water and a Fire whose sparks fly like al-qasr have made the listener afraid, and fear left alone can harden into despair. The surah does not leave it alone. Before the next woe, it shows the other road and where it ends. The warning is not the last word the listener hears; the shade is held out while the listener can still choose it.",
            "bn": "ক্রম ধরে পড়লে এই বসানোটাই এক রহমত। এটা এ লেখার নিজস্ব পাঠ, কোনো তাফসীরকারের কথা নয়। চল্লিশ আয়াত জুড়ে শপথ, ধ্বংস হওয়া জাতি, তুচ্ছ পানি থেকে মানুষের শুরু, আর এমন আগুন, যার স্ফুলিঙ্গ ছোটে আল-কাসরের মতো, এসব শুনে শ্রোতা ভয় পেয়েছে। ভয়কে একা ফেলে রাখলে তা জমে হতাশা হয়ে যেতে পারে। সূরাটি তাকে একা ফেলে রাখে না। পরের দুর্ভোগের ঘোষণার আগেই দেখিয়ে দেয় অন্য পথটি, আর সে পথ কোথায় গিয়ে শেষ হয়। সতর্কবাণী শ্রোতার কানে শেষ কথা নয়। ছায়াটি সামনে রাখা হয়েছে এমন সময়ে, যখন শ্রোতা এখনো তা বেছে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root, Two Shades",
          "bn": "এক ধাতু, দুই ছায়া"
        },
        "p": [
          {
            "en": "The contrast the commentators draw is with 77:30 and 77:31. There the deniers are told: intaliqu ila zillin dhi thalathi shu'ab, la zalilin wa la yughni mina l-lahab, set off towards a shade of three branches, neither shading nor of any use against the flame. At-Tabari makes the link in so many words. The God-conscious, he says, are in shades that truly shade, zilal zalilah, at a time when the disbelievers in Allah are in a shade of three branches that neither shades nor avails against the flame.",
            "bn": "তাফসীরকারেরা যে তুলনা টানেন, তা ৭৭:৩০ ও ৭৭:৩১ আয়াতের সঙ্গে। সেখানে অস্বীকারকারীদের বলা হয়েছে: ইনতালিকূ ইলা যিল্লিন যী সালাসি শুআব, লা যালীলিন ওয়ালা ইউগনী মিনাল লাহাব। অর্থাৎ চলো তিনটি শাখায় ভাগ হওয়া এক ছায়ার দিকে, যা না ছায়া দেয়, না শিখা থেকে কোনো কাজে আসে। তাবারী সম্পর্কটা সরাসরি বলে দেন। তাঁর ভাষায়, মুত্তাকীরা থাকবে এমন ছায়ায়, যা সত্যিই ছায়া দেয়, যিলাল যালীলা। আর সে সময় আল্লাহকে অস্বীকারকারীরা থাকবে তিনটি শাখার সেই ছায়ায়, যা ছায়াও দেয় না, শিখা থেকেও বাঁচায় না।"
          },
          {
            "en": "Al-Qurtubi makes the same pairing and says what the shades are: the shades of trees and the shades of palaces, in place of the shade in the three branches. Ibn Kathir draws his contrast in other words. The God-conscious, he says, will be in gardens and springs, unlike what the wretched are in, a shade of yahmum, which he explains as black and foul-smelling smoke. Yahmum is the word of 56:43, where the people of the left are given a shade of black smoke, neither cool nor kind.",
            "bn": "কুরতুবীও একই জোড়া মিলিয়েছেন, আর বলে দিয়েছেন ছায়াগুলো কিসের: গাছের ছায়া আর প্রাসাদের ছায়া, তিনটি শাখার ছায়ার বদলে। ইবন কাসীর তুলনাটা টানেন অন্য শব্দে। তাঁর মতে মুত্তাকীরা থাকবে বাগান আর ঝর্ণার মাঝে, হতভাগারা যেখানে আছে তার একেবারে উল্টো অবস্থায়। হতভাগাদের ভাগে ইয়াহমূমের ছায়া, আর ইয়াহমূমের ব্যাখ্যা তিনি দেন কালো, দুর্গন্ধময় ধোঁয়া বলে। ইয়াহমূম শব্দটি এসেছে ৫৬:৪৩ আয়াতে। সেখানে বাম দিকের লোকদের দেওয়া হয়েছে কালো ধোঁয়ার ছায়া, যা শীতলও নয়, আরামদায়কও নয়।"
          },
          {
            "en": "Two details in the wording sharpen the contrast, and both are this article's own observation rather than a commentator's. The deniers are sent to one zill, a single shade; the God-conscious are in zilal, shades in the plural. And the adjective that 77:31 denies to the Fire's shade, zalil, is the very word at-Tabari reaches for to describe the shades of 77:41. What the counterfeit lacked by name, the true shade has. The surah shows the imitation first, so that the real thing can be known when it comes.",
            "bn": "শব্দের দুটি খুঁটিনাটি তুলনাটাকে আরও ধারালো করে। দুটিই এ লেখার নিজস্ব পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। অস্বীকারকারীদের পাঠানো হয় একটিমাত্র যিল্ল, এক ছায়ার দিকে। মুত্তাকীরা থাকে যিলালে, বহুবচনের ছায়ায়। আর ৭৭:৩১ আয়াত আগুনের ছায়াকে যে গুণ থেকে বঞ্চিত বলেছে, সেই যালীল শব্দটিই তাবারী বেছে নিয়েছেন ৭৭:৪১ আয়াতের ছায়াগুলোর বর্ণনায়। নকল ছায়ায় যা ছিল না বলে নাম ধরে বলা হয়েছে, আসল ছায়ায় ঠিক সেটাই আছে। সূরাটি আগে নকলটা দেখায়, যাতে আসলটা এলে চিনে নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept From Heat and Cold",
          "bn": "রোদ আর শীত থেকে আড়াল"
        },
        "p": [
          {
            "en": "At-Tabari's gloss does not stop at the word shade. The God-conscious, he says, are in shades that shade and in a kinn kanin, a covering well sheltered, where no harm reaches them from heat or from cold. Shade in his reading is more than a refuge from the noon sun; it is shelter from whatever the weather could bring. The Qur'an says something close in 76:13, where the people of the Garden see there neither burning sun nor bitter cold. At-Tabari does not cite that verse here; the link is this article's.",
            "bn": "তাবারীর ব্যাখ্যা শুধু ছায়া শব্দে থেমে থাকে না। তিনি বলেন, মুত্তাকীরা থাকবে এমন ছায়ায় যা ছায়া দেয়, আর কিন্নিন কানীনে, অর্থাৎ ভালোভাবে ঢাকা এক আশ্রয়ে। সেখানে গরম বা ঠান্ডা, কোনোটারই কষ্ট তাদের ছুঁতে পারবে না। তাঁর পাঠে ছায়া কেবল দুপুরের রোদ থেকে বাঁচার জায়গা নয়। আবহাওয়া যা কিছু কষ্ট আনতে পারে, সবকিছু থেকেই আশ্রয়। ৭৬:১৩ আয়াতেও কুরআন কাছাকাছি কথা বলে: জান্নাতবাসীরা সেখানে না দেখবে প্রখর রোদ, না কনকনে শীত। তাবারী এখানে সে আয়াত উল্লেখ করেননি। সংযোগটা এ লেখার নিজের।"
          },
          {
            "en": "The other commentators look at where the shade comes from. Al-Baghawi says zilal is the plural of zill, and means the shades of trees. Al-Muyassar speaks of the shades of al-ashjar al-wari'ah, trees spreading wide and full, beside springs of running water. As-Sa'di says the shades come from the great number of trees of many kinds, bright and lovely to see. Set beside Ibn Kathir's smoke, and the pairing is this article's own, the difference is plain: one shade is grown by living trees, the other rises off a fire.",
            "bn": "বাকি তাফসীরকারেরা দেখেন ছায়াটা আসছে কোথা থেকে। বাগাভী বলেন, যিলাল হলো যিল্লের বহুবচন, আর এর মানে গাছের ছায়া। মুয়াসসারে আছে আল-আশজার আল-ওয়ারিয়ার ছায়া, অর্থাৎ ডালপালা ছড়ানো ঘন গাছের ছায়া, পাশে বয়ে চলা পানির ঝর্ণা। সা'দী বলেন, নানা জাতের অজস্র গাছ থেকেই এ ছায়া, যে গাছগুলো উজ্জ্বল আর দেখতে মনোরম। এবার ইবন কাসীরের বলা ধোঁয়ার পাশে রাখুন। এই জোড়া মেলানোটা এ লেখার নিজের। পার্থক্যটা তখন স্পষ্ট: একটি ছায়া জন্মায় জীবন্ত গাছ থেকে, অন্যটা ওঠে আগুন থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shade of Trees and Palaces",
          "bn": "গাছের ছায়া, প্রাসাদের ছায়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi's gloss names two sources of shade, trees and palaces, and then points to Surah Ya Sin: hum wa azwajuhum fi zilalin 'ala l-ara'iki muttaki'un, they and their spouses are in shades, reclining on couches (36:56). The same plural, zilal, stands in both verses. In Ya Sin it surrounds rest and company; in al-Mursalat it answers a shade that failed. Ibn Kathir, for his part, retells the verse with jannat, gardens, where the Arabic has zilal, so that his paraphrase speaks of the God-conscious in gardens and springs.",
            "bn": "কুরতুবীর ব্যাখ্যায় ছায়ার দুটি উৎসের নাম আছে, গাছ আর প্রাসাদ। তারপর তিনি সূরা ইয়াসীনের দিকে ইশারা করেন: হুম ওয়া আযওয়াজুহুম ফী যিলালিন আলাল আরাইকি মুত্তাকিঊন, তারা ও তাদের স্ত্রীরা ছায়ায় থাকবে, আসনে হেলান দিয়ে (৩৬:৫৬)। দুই আয়াতেই একই বহুবচন, যিলাল। ইয়াসীনে সে ছায়া ঘিরে আছে বিশ্রাম আর সঙ্গকে। মুরসালাতে সে ছায়া এসেছে ব্যর্থ এক ছায়ার জবাব হয়ে। ইবন কাসীর আবার আয়াতটা নিজের ভাষায় বলতে গিয়ে যিলালের জায়গায় এনেছেন জান্নাত, অর্থাৎ বাগান। তাঁর ভাষ্যে তাই মুত্তাকীরা থাকে বাগান আর ঝর্ণার মাঝে।"
          },
          {
            "en": "That paraphrase echoes the Qur'an's own wording elsewhere, and noticing it is this article's step. In 15:45 and 51:15 the sentence reads inna l-muttaqina fi jannatin wa 'uyun, the same as 77:41 but for one word. Here, a few verses after the deniers were marched to a shade, the word is shades. Al-Qurtubi also records a variant: the generality of readers read zilal, while al-A'raj, az-Zuhri and Talhah read zulal, the plural of zullah, which he says means in the Garden. He adds no more, and neither reading changes the promise.",
            "bn": "ইবন কাসীরের এ ভাষ্য কুরআনেরই অন্য জায়গার শব্দের প্রতিধ্বনি। এটা খেয়াল করা এ লেখার নিজের কাজ। ১৫:৪৫ ও ৫১:১৫ আয়াতে বাক্যটি হলো ইন্নাল মুত্তাকীনা ফী জান্নাতিন ওয়া উয়ূন। ৭৭:৪১ আয়াতের সঙ্গে তফাত শুধু একটি শব্দে। এখানে, অস্বীকারকারীদের এক ছায়ার দিকে হাঁকিয়ে নেওয়ার কয়েক আয়াত পরেই, শব্দটি হয়েছে ছায়াসমূহ। কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন। অধিকাংশ কারী পড়েন যিলাল। আরাজ, যুহরী ও তালহা পড়েন যুলাল, যুল্লার বহুবচন, আর তাঁর মতে এর মানে জান্নাতে। এর বেশি তিনি কিছু বলেননি। কোনো কিরাআতেই প্রতিশ্রুতি বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Where the Flame Was",
          "bn": "শিখার জায়গায় বয়ে চলা পানি"
        },
        "p": [
          {
            "en": "Then 'uyun, springs. At-Tabari explains them as rivers running among the trees of their gardens. Al-Muyassar has springs of running water, and al-Baghawi says simply: water. As-Sa'di names some of them: springs running with salsabil, with rahiq and with others. Both names belong to the Qur'an's own picture of the Garden. 76:18 speaks of a spring there called salsabil, and 83:25 says the righteous are given to drink of a rahiq that is sealed. His gloss lets those verses fill out this single word.",
            "bn": "তারপর উয়ূন, ঝর্ণাসমূহ। তাবারী এর ব্যাখ্যা দেন: তাদের বাগানের গাছপালার ফাঁকে ফাঁকে বয়ে চলা নদী। মুয়াসসারে আছে বয়ে চলা পানির ঝর্ণা। বাগাভী শুধু বলেন: পানি। সা'দী কয়েকটির নামও বলেন: সালসাবীল, রাহীক ও আরও নানা কিছুর ধারা বয়ে চলা ঝর্ণা। দুটি নামই এসেছে কুরআনের নিজের আঁকা জান্নাতের ছবি থেকে। ৭৬:১৮ আয়াতে আছে সেখানকার এক ঝর্ণার কথা, যার নাম সালসাবীল। আর ৮৩:২৫ আয়াত বলে, নেককারদের পান করানো হবে মোহর করা রাহীক। সা'দীর ব্যাখ্যায় ওই আয়াতগুলো এসে এই এক শব্দকে ভরে তোলে।"
          },
          {
            "en": "Placed against 77:31, the water answers the flame; that pairing is this article's own. The deniers' shade avails nothing against the lahab, and in 77:32 the Fire throws sparks. Those under the true shade have water running beside them. The next verses complete the welcome: wa fawakiha mimma yashtahun, and fruits of whatever they desire (77:42), then 77:43, eat and drink with ease for what you used to do. Al-Muyassar sums the scene up: they enjoy fruit their souls desire, and are told to eat and drink with ease because of the good they put forward in the world.",
            "bn": "৭৭:৩১ আয়াতের পাশে রাখলে এই পানি যেন শিখার জবাব। জোড়াটা এ লেখার নিজের মেলানো। অস্বীকারকারীদের ছায়া লাহাব, অর্থাৎ শিখার বিরুদ্ধে কোনো কাজে আসে না, আর ৭৭:৩২ আয়াতে আগুন স্ফুলিঙ্গ ছোড়ে। আসল ছায়ার নিচে যারা, তাদের পাশ দিয়ে বয়ে যায় পানি। পরের আয়াতগুলো অভ্যর্থনা পূর্ণ করে: ওয়া ফাওয়াকিহা মিম্মা ইয়াশতাহূন, আর তাদের মন যা চায় সেই ফলমূল (৭৭:৪২)। তারপর ৭৭:৪৩: তোমরা যা করতে, তার বিনিময়ে তৃপ্তির সঙ্গে খাও আর পান করো। মুয়াসসার দৃশ্যটা গুছিয়ে বলে: মনের চাওয়া ফলমূল তারা উপভোগ করবে, আর দুনিয়ায় আগে পাঠানো নেক আমলের কারণে তাদের বলা হবে তৃপ্তি নিয়ে খাও, পান করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Against Denial",
          "bn": "অস্বীকার থেকে বেঁচে থাকা"
        },
        "p": [
          {
            "en": "Who are al-muttaqin? The article on 77:44 sets out how each commentator defines them, and that ground need not be walked again. One thread matters here. As-Sa'di describes them as those who guarded against takdhib, denial, and were marked by tasdiq, affirming the truth, in their words, their actions and their deeds. The refrain on either side of this verse condemns al-mukadhdhibin, the deniers, from the same root as takdhib. His gloss names the God-conscious by the very thing they refused to become.",
            "bn": "আল-মুত্তাকীন কারা? ৭৭:৪৪ আয়াতের আলোচনায় প্রত্যেক তাফসীরকারের সংজ্ঞা সাজানো আছে, সে পথে আবার হাঁটার দরকার নেই। এখানে একটি সূত্রই জরুরি। সা'দী তাদের বর্ণনা দেন এভাবে: যারা তাকযীব, অর্থাৎ অস্বীকার থেকে বেঁচে থেকেছে, আর যাদের কথা, কাজ ও আমলে ছিল তাসদীক, অর্থাৎ সত্যকে মেনে নেওয়ার ছাপ। এ আয়াতের দুই পাশের পুনরাবৃত্ত বাক্য দুর্ভোগ ঘোষণা করে আল-মুকাযযিবীনের জন্য, যে শব্দ তাকযীবেরই ধাতু থেকে। সা'দীর ব্যাখ্যা তাই মুত্তাকীদের চেনায় সেই জিনিস দিয়ে, যা হতে তারা অস্বীকার করেছে।"
          },
          {
            "en": "At-Tabari and al-Muyassar add a place to the definition: fi d-dunya, in the world. At-Tabari speaks of those who guarded against Allah's punishment by carrying out His obligations in the world and keeping away from disobeying Him; al-Muyassar, of those who feared their Lord in the world. The guarding happens here, and the shade is found there. The Qur'an draws a like line in 13:35, a link this article makes: the Garden promised to the God-conscious has lasting fruit, and its shade, and the end of the disbelievers is the Fire.",
            "bn": "তাবারী ও মুয়াসসার সংজ্ঞায় একটি জায়গার কথা যোগ করেন: ফিদ দুনইয়া, দুনিয়াতে। তাবারী বলেন তাদের কথা, যারা দুনিয়াতে আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁর শাস্তি থেকে বেঁচেছে। মুয়াসসার বলে, যারা দুনিয়াতে তাদের রবকে ভয় করেছে। বেঁচে থাকার কাজটা হয় এখানে, ছায়া মেলে সেখানে। ১৩:৩৫ আয়াতেও কুরআন এমন রেখা টানে, আর সংযোগটা এ লেখার করা। মুত্তাকীদের যে জান্নাতের ওয়াদা দেওয়া হয়েছে, তার ফল চিরস্থায়ী, তার ছায়াও। আর কাফিরদের পরিণাম আগুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Seating Plan",
          "bn": "কে কোথায় বসবে, তার তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The deniers of 77:30 and 77:31 are described as the text describes them, on the Day it describes, and the passage licenses nothing against any living person or community. It hands no reader the right to decide who will sit under the shade and who will be marched to the smoke. The God-conscious are not a group anyone joins by name or loses by birth. As-Sa'di and at-Tabari define them by what they affirmed and what they did, and the weighing of that belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৭৭:৩০ ও ৭৭:৩১ আয়াতের অস্বীকারকারীদের বর্ণনা ততটুকুই, যতটুকু কুরআন দিয়েছে, আর সেই দিনের, যে দিনের কথা কুরআন বলেছে। এ আয়াতগুলো কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। কে ছায়ার নিচে বসবে আর কাকে ধোঁয়ার দিকে হাঁকিয়ে নেওয়া হবে, তা ঠিক করার অধিকার কোনো পাঠককে দেওয়া হয়নি। মুত্তাকী হওয়া যায় না নামের জোরে, আর জন্মের কারণে তা হারায়ও না। সা'দী ও তাবারী তাদের চেনান তারা কী মেনেছে আর কী করেছে তা দিয়ে। আর তার ওজন করার মালিক একমাত্র আল্লাহ।"
          },
          {
            "en": "Nor is the verse a badge. Hope in it is something to walk towards, not something to sit on; whoever feels sure of the shade has stopped seeking it. On narrations, plainly: none of the commentaries consulted for this verse attaches a hadith to it, so this article quotes none rather than borrowing one from another verse. What the verse gives is enough on its own terms: a promise from Allah, placed exactly where a listener shaken by the warnings around it will hear it, and in time to act on it.",
            "bn": "আয়াতটি কোনো তকমাও নয়। এখানকার আশা এমন জিনিস, যার দিকে হাঁটতে হয়, যার উপর বসে থাকা যায় না। যে ছায়া পাকা ধরে নিয়েছে, সে আসলে তা খোঁজা ছেড়ে দিয়েছে। হাদীসের ব্যাপারে সোজা কথা: এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তাই অন্য আয়াত থেকে একটি ধার করে আনার বদলে এ লেখা কোনো হাদীসই উদ্ধৃত করছে না। আয়াতটি যা দেয়, তা নিজেই যথেষ্ট: আল্লাহর এক প্রতিশ্রুতি, যা রাখা হয়েছে ঠিক সেখানে, যেখানে চারপাশের সতর্কবাণীতে কেঁপে ওঠা শ্রোতা তা শুনবে, আর শুনবে কাজ করার সময় থাকতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Planting Shade Before Noon",
          "bn": "দুপুরের আগেই ছায়ার গাছ লাগানো"
        },
        "p": [
          {
            "en": "The commentators give the verse a practical edge. If, as al-Muyassar says, the welcome comes because of the good put forward in the world, then the shade is prepared before it is needed. As-Sa'di's three words for affirming the truth, in words, actions and deeds, make a simple test for a week. In words: saying the true thing when a convenient denial would be easier. In actions: one obligation, perhaps a prayer often rushed, given its full time. In deeds: one forbidden habit finally left, which is how at-Tabari describes guarding against punishment.",
            "bn": "তাফসীরকারদের কথায় আয়াতটির একটা ব্যবহারিক দিকও খুলে যায়। মুয়াসসার যেমন বলে, অভ্যর্থনাটা আসে দুনিয়ায় আগে পাঠানো নেক আমলের কারণে। তাহলে ছায়াটা তৈরি হয় দরকার পড়ার আগেই। সত্য মেনে নেওয়ার জন্য সা'দীর তিনটি শব্দ, কথা, কাজ ও আমল, দিয়ে এক সপ্তাহের সহজ পরীক্ষা বানানো যায়। কথায়: সুবিধাজনক অস্বীকারের বদলে সত্য কথাটা বলা। কাজে: কোনো একটা ফরজ, ধরুন যে নামাজ প্রায়ই তাড়াহুড়োয় সারা হয়, তাকে পুরো সময় দেওয়া। আমলে: কোনো একটা হারাম অভ্যাস শেষমেশ ছেড়ে দেওয়া। তাবারী শাস্তি থেকে বেঁচে থাকার বর্ণনা তো এভাবেই দেন।"
          },
          {
            "en": "The verse can also be carried into ordinary heat. Someone waiting in the sun, walking a long road or working through a summer afternoon can remember that the shade promised here does not fail and its water keeps running, and ask Allah for it in their own words. The surah supplies the contrast itself: the shade the deniers are sent to keeps off nothing, and the shade of the God-conscious keeps off heat and cold alike, as at-Tabari reads it. This is a reflection drawn from the verse, not a practice reported from the early generations.",
            "bn": "আয়াতটিকে প্রতিদিনের গরমের মধ্যেও সঙ্গে নেওয়া যায়। রোদে দাঁড়িয়ে অপেক্ষা করছেন, লম্বা পথ হাঁটছেন, বা গ্রীষ্মের দুপুরে কাজ করে যাচ্ছেন, এমন কেউ মনে করতে পারেন: এখানে যে ছায়ার ওয়াদা, তা কখনো সরে যায় না, তার পানি বয়েই চলে। তারপর নিজের ভাষায় আল্লাহর কাছে তা চাইতে পারেন। তুলনাটা সূরাই জুগিয়ে দেয়। অস্বীকারকারীদের যে ছায়ায় পাঠানো হয়, তা কিছুই আটকায় না। আর তাবারীর পাঠে মুত্তাকীদের ছায়া গরম ও ঠান্ডা দুটোই আটকায়। এটা আয়াত থেকে নেওয়া একটি ভাবনা, পূর্বসূরিদের কাছ থেকে বর্ণিত কোনো আমল নয়।"
          },
          {
            "en": "Above all, the verse is placed to keep hope alive. It comes after the dare and before the next woe, so that no listener leaves the passage having heard only the threat. Whoever hears al-Mursalat and feels the weight of its warnings has not been shut out; the same surah names the shade in the next breath. The way there is the one the commentators describe, guarding against denial and keeping what Allah commands, and nothing in the verse closes that way to anyone who begins on it today.",
            "bn": "সবচেয়ে বড় কথা, আয়াতটি বসানো হয়েছে আশাকে বাঁচিয়ে রাখতে। চ্যালেঞ্জের পরে আর পরের দুর্ভোগের ঘোষণার আগে এর জায়গা। ফলে কোনো শ্রোতা শুধু হুমকি শুনে অংশটা শেষ করে না। যে সূরা মুরসালাত শুনে তার সতর্কবাণীর ভার অনুভব করছে, তার জন্য দরজা বন্ধ হয়নি। একই সূরা পরের নিঃশ্বাসেই ছায়ার নাম নেয়। সেখানে যাওয়ার পথ সেটাই, যা তাফসীরকারেরা বলেছেন: অস্বীকার থেকে বেঁচে থাকা আর আল্লাহর হুকুম মেনে চলা। আজ যে এ পথে পা রাখে, আয়াতের কোনো কথাই তার জন্য পথটা বন্ধ করে না।"
          }
        ]
      }
    ]
  },
  "77:44": {
    "sections": [
      {
        "h": {
          "en": "Four Words Between Two Woes",
          "bn": "দুই দুর্ভোগের মাঝে চার শব্দ"
        },
        "p": [
          {
            "en": "Inna kadhalika najzi al-muhsinin: indeed, thus do We reward the doers of good. The verse is four words long, and it stands between two identical lines. At 77:40 the refrain says woe that day to the deniers, and at 77:45 it says it again. Before the turn, the deniers have been shown on the Day of Decision, gathered with the peoples before them and dared at 77:39 to use any plan they have. Then the scene changes, and for three verses the God-fearing are shown in their place.",
            "bn": "ইন্না কাযালিকা নাজযিল মুহসিনীন: নিশ্চয়ই এভাবেই আমি সৎকর্মশীলদের প্রতিদান দিই। আয়াতটি মাত্র চারটি শব্দের, আর তার দুই পাশে হুবহু একই বাক্য। ৭৭:৪০ আয়াতে বলা হয়েছে, সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য, ৭৭:৪৫ আয়াতে আবার সেই কথা। এর আগে মিথ্যারোপকারীদের দেখানো হয়েছে ফয়সালার দিনে। আগের জাতিগুলোর সঙ্গে তাদের একত্র করা হয়েছে, আর ৭৭:৩৯ আয়াতে চ্যালেঞ্জ দেওয়া হয়েছে: কোনো কৌশল থাকলে খাটাও দেখি। তারপর দৃশ্য বদলায়। পরের তিনটি আয়াতে সামনে আসেন মুত্তাকীরা, তাঁদের নিজেদের ঠিকানায়।"
          },
          {
            "en": "As-Sa'di names the turn in one clause: having mentioned the punishment of the deniers, He mentioned the reward of the muhsinin. So before the word appears in 77:44, he has already used it for the God-fearing of 77:41. Ibn Kathir, on 77:41, sets their shades and springs against what the wretched are in, a shade of yahmum, which he explains as black and foul smoke. Al-Qurtubi, on the same verse, says these shades stand in place of the shade of three branches that the deniers were sent to at 77:30.",
            "bn": "মোড়টা সা'দী এক বাক্যে ধরিয়ে দেন: মিথ্যারোপকারীদের শাস্তির কথা বলার পর আল্লাহ মুহসিনদের প্রতিদানের কথা বললেন। অর্থাৎ ৭৭:৪৪ আয়াতে শব্দটি আসার আগেই তিনি ৭৭:৪১ আয়াতের মুত্তাকীদের মুহসিন বলে ডেকেছেন। ইবন কাসীর ৭৭:৪১ আয়াতে তাঁদের ছায়া আর ঝর্ণাকে দাঁড় করান হতভাগাদের অবস্থার বিপরীতে। ওরা থাকবে ইয়াহমুমের ছায়ায়, যার ব্যাখ্যা তিনি দেন কালো, দুর্গন্ধময় ধোঁয়া। কুরতুবী একই আয়াতে বলেন, এই ছায়াগুলো তিনটি শাখাওয়ালা সেই ছায়ার বদলে, যার দিকে ৭৭:৩০ আয়াতে মিথ্যারোপকারীদের পাঠানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kadhalika Points Back To",
          "bn": "কাযালিকা কোন দিকে ইশারা করে"
        },
        "p": [
          {
            "en": "Kadhalika is ka, like, joined to dhalika, that: like that. The word points backwards, and the commentators say to what. At-Tabari paraphrases: as We have rewarded these God-fearing ones with the reward We described, for their obedience to Us in the world, so do We reward the people of ihsan. The Muyassar renders it with the like of that great reward. So the that is everything in 77:41 to 77:43: shades, running springs, fruit of whatever they desire, and the words eat and drink with ease.",
            "bn": "কাযালিকা শব্দটি দুই ভাগে গড়া: কা মানে মতো, যালিকা মানে ওটা। মানে, ওটার মতো। শব্দটা পেছনের দিকে ইশারা করে, আর কিসের দিকে, তা তাফসীরকারেরা বলে দেন। তাবারীর ভাষায়: দুনিয়াতে আমার আনুগত্যের জন্য এই মুত্তাকীদের যেমন বর্ণিত প্রতিদান দিয়েছি, তেমনি প্রতিদান দিই ইহসানওয়ালাদের। মুয়াসসার বলে, সেই মহান প্রতিদানের মতো প্রতিদান দিয়ে। তাহলে ওটা মানে ৭৭:৪১ থেকে ৭৭:৪৩ আয়াতের সবকিছু: ছায়া, বয়ে চলা ঝর্ণা, মন যা চায় সেই ফল, আর তৃপ্তির সঙ্গে খাও ও পান কর, এই আহ্বান।"
          },
          {
            "en": "Najzi comes from j-z-y, to repay or requite, and at-Tabari pairs it with nuthibu, We give recompense. His paraphrase moves from a past tense, as We rewarded these, to a present one, so do We reward, which makes the verse a statement of how Allah deals and not a report about one group. Ibn Kathir reads it the same way: a fresh statement, meaning this is Our recompense for whoever does deeds well. The sentence opens with inna, indeed, and the speaker is the divine We.",
            "bn": "নাজযী এসেছে জ-য-ই ধাতু থেকে, যার অর্থ প্রতিদান দেওয়া, বিনিময় শোধ করা। তাবারী এর পাশে বসান নুসীবু, আমি সওয়াব দিই। তাঁর ব্যাখ্যা অতীতকাল থেকে বর্তমানকালে সরে আসে: এদের যেমন প্রতিদান দিয়েছি, তেমনি প্রতিদান দিই। ফলে আয়াতটি শুধু একটি দলের খবর থাকে না, হয়ে ওঠে আল্লাহর রীতির ঘোষণা: তিনি এভাবেই প্রতিদান দেন। ইবন কাসীরও একইভাবে পড়েন। তাঁর মতে এটি নতুন করে দেওয়া একটি খবর, যার মানে: যে সুন্দরভাবে আমল করে, তার জন্য এটাই আমার প্রতিদান। বাক্যের শুরু ইন্না, অর্থাৎ নিশ্চয়ই দিয়ে, আর বক্তা স্বয়ং আল্লাহ, যিনি এখানে মর্যাদার বহুবচনে কথা বলছেন।"
          },
          {
            "en": "Al-muhsinin are those who practise ihsan, from the root h-s-n, goodness and beauty. As-Sa'di's wording shows the two directions the word can face: ahsana fi, to do well in something, and ahsana ila, to do good to someone. He uses both, of the worship of Allah and of Allah's servants. And the verse changes the name. The people called al-muttaqin in 77:41 are called al-muhsinin here, and at-Tabari's paraphrase joins the two: as We rewarded these God-fearing, so We reward the people of ihsan.",
            "bn": "মুহসিনীন মানে যারা ইহসান করে। ধাতু হ-স-ন, যার মধ্যে আছে ভালো আর সুন্দর দুটো অর্থই। সা'দীর বাক্যে শব্দটির দুটি দিক স্পষ্ট হয়: আহসানা ফী, কোনো কাজ সুন্দর করে করা, আর আহসানা ইলা, কারও প্রতি ভালো ব্যবহার করা। তিনি দুটোই ব্যবহার করেছেন, আল্লাহর ইবাদতের বেলায় এবং আল্লাহর বান্দাদের বেলায়। লক্ষ করার মতো আরেকটি বিষয়, আয়াতে নাম বদলে গেছে। ৭৭:৪১ আয়াতে যারা মুত্তাকীন, এখানে তারাই মুহসিনীন। তাবারীর ব্যাখ্যা দুটোকে জুড়ে দেয়: এই মুত্তাকীদের যেমন দিয়েছি, তেমনি দিই ইহসানওয়ালাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings of al-Muhsinin",
          "bn": "মুহসিন কারা: পাঁচটি ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari defines them by obedience and worship: the people of ihsan in their obedience to Us and their worship of Us in the world. The Muyassar is close to him: the people of ihsan in their deeds and their obedience to Us. On 77:41 the Muyassar has already said who the God-fearing are: those who feared their Lord in the world and guarded against His punishment by following His commands and avoiding what He forbade. In both readings, the doer of good is the obedient servant.",
            "bn": "তাবারী মুহসিনদের চেনান আনুগত্য আর ইবাদত দিয়ে: দুনিয়াতে যারা আমার আনুগত্যে ও আমার ইবাদতে ইহসান করেছে। মুয়াসসারের কথাও কাছাকাছি: যারা নিজেদের আমলে ও আমার আনুগত্যে ইহসান করেছে। ৭৭:৪১ আয়াতে মুয়াসসার আগেই বলে দিয়েছে মুত্তাকী কারা। তারা দুনিয়াতে নিজের রবকে ভয় করেছে, তাঁর আদেশ মেনে আর নিষেধ এড়িয়ে চলে তাঁর শাস্তি থেকে আত্মরক্ষা করেছে। দুই ব্যাখ্যাতেই মুহসিন মানে অনুগত বান্দা।"
          },
          {
            "en": "Al-Qurtubi brings belief into the definition: We reward those who did well in their affirmation of Muhammad ﷺ and in their deeds in the world. Ibn Kathir keeps it short: whoever does deeds well. On 77:41 he describes the God-fearing as servants who worshipped Allah by carrying out the obligations and leaving the forbidden. Each gloss names something the others take for granted. Al-Qurtubi makes explicit that faith in the Messenger ﷺ comes first, and Ibn Kathir that the measure is how the deed is done.",
            "bn": "কুরতুবী সংজ্ঞায় ঈমানকে সামনে আনেন: যারা মুহাম্মাদ ﷺ-কে সত্য বলে মেনে নেওয়ায় এবং দুনিয়ার আমলে ইহসান করেছে, আমি তাদের প্রতিদান দিই। ইবন কাসীর সংক্ষেপে বলেন: যে সুন্দরভাবে আমল করেছে। ৭৭:৪১ আয়াতে তিনি মুত্তাকীদের পরিচয় দেন এমন বান্দা হিসেবে, যারা ফরজ আদায় করে আর হারাম ছেড়ে আল্লাহর ইবাদত করেছে। প্রতিটি ব্যাখ্যা এমন কিছুর নাম নেয়, যা অন্যরা ধরে নিয়েছেন। কুরতুবী খুলে বলেন, রাসূল ﷺ-এর প্রতি ঈমান আগে। ইবন কাসীর বলেন, মাপকাঠি হলো আমলটা কেমন করে করা হলো।"
          },
          {
            "en": "As-Sa'di widens the circle. On 77:41 he describes the God-fearing as those who guarded against denial and were marked by affirming the truth in their words, their actions and their deeds, which they could only be by doing the obligations and leaving the forbidden. On 77:43 he adds: and so is everyone who did well in the worship of Allah and did good to the servants of Allah. These are differences of emphasis rather than a dispute; no commentator here excludes what another includes.",
            "bn": "সা'দী পরিধিটা বড় করেন। ৭৭:৪১ আয়াতে তিনি মুত্তাকীদের বর্ণনা দেন এভাবে: যারা মিথ্যারোপ থেকে বেঁচে থেকেছে, কথায়, কাজে ও আমলে সত্যকে মেনে নেওয়া যাদের পরিচয়। আর ফরজ আদায় ও হারাম বর্জন ছাড়া কেউ এমন হতে পারে না। ৭৭:৪৩ আয়াতে তিনি যোগ করেন: যে-ই আল্লাহর ইবাদতে ইহসান করেছে আর আল্লাহর বান্দাদের প্রতি সদাচরণ করেছে, তার বেলাতেও তাই। এগুলো জোর দেওয়ার পার্থক্য, মতবিরোধ নয়। এখানে কোনো তাফসীরকার অন্যজনের অন্তর্ভুক্ত করা বিষয়কে বাদ দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds, Kindness, Nothing Lost",
          "bn": "আমল, অনুগ্রহ, কিছুই হারায় না"
        },
        "p": [
          {
            "en": "The welcome in 77:43 ends with bima kuntum ta'malun, for what you used to do. At-Tabari explains: it will be said to them, this is a recompense for the obedience to Allah you used to do in the world, and your striving in what brought you near to Him. Al-Baghawi says the same in a few words: in the world, by obedience to Me. As-Sa'di is the most direct: your deeds are the cause that brings you to this lasting bliss.",
            "bn": "৭৭:৪৩ আয়াতের সম্ভাষণ শেষ হয় বিমা কুনতুম তা'মালূন দিয়ে, তোমরা যা করতে তার বিনিময়ে। তাবারী ব্যাখ্যা করেন: তাদের বলা হবে, দুনিয়াতে আল্লাহর যে আনুগত্য তোমরা করতে, আর যে কাজ তোমাদের তাঁর কাছে নিয়ে যেত তাতে যে চেষ্টা করতে, এ তারই প্রতিদান। বাগাভী একই কথা বলেন অল্প কথায়: দুনিয়াতে, আমার আনুগত্যের মাধ্যমে। সা'দী সবচেয়ে সরাসরি: তোমাদের আমলই সেই কারণ, যা তোমাদের এই চিরস্থায়ী নিয়ামতে পৌঁছে দিয়েছে।"
          },
          {
            "en": "At-Tabari closes his comment on 77:44 with a promise: for their ihsan, We do not let their reward be lost in the hereafter. Ibn Kathir adds a note on 77:43 that changes its tone: these words are said to them by way of ihsan towards them, out of kindness. The same word now runs both ways, the servants' good doing and the kindness with which they are addressed. The commentaries consulted for these verses do not take up the larger question of mercy and deeds, and this article does not settle it on their behalf.",
            "bn": "৭৭:৪৪ আয়াতে তাবারী তাঁর ব্যাখ্যা শেষ করেন একটি প্রতিশ্রুতি দিয়ে: তাদের ইহসানের প্রতিদান আমি আখিরাতে নষ্ট হতে দিই না। ইবন কাসীর ৭৭:৪৩ আয়াতে একটি কথা যোগ করেন, যা পুরো বাক্যের সুর বদলে দেয়: তাদের প্রতি অনুগ্রহ করেই কথাগুলো বলা হবে। আরবিতে তিনি এখানেও ইহসান শব্দই ব্যবহার করেছেন। ফলে শব্দটি দুই দিকে চলে: বান্দার সুন্দর আমল, আর যে দয়ার সঙ্গে তাদের সম্বোধন করা হয়। এ আয়াতগুলোর যে তাফসীর আমরা পড়েছি, সেগুলো রহমত আর আমলের সম্পর্কের বড় প্রশ্নে যায়নি। তাই তাদের হয়ে এ লেখাও সে প্রশ্নের মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Refrain That Answers It",
          "bn": "যে বাক্য এর জবাবে আসে"
        },
        "p": [
          {
            "en": "Straight after the promise, 77:45 repeats: woe that day to the deniers. As-Sa'di reads the two verses together and draws one line from them: if the deniers had no share of this woe except missing this bliss, that alone would be enough deprivation and loss. Then 77:46 turns the same verb on them: eat and enjoy yourselves a little, you are criminals. Ibn Kathir calls it a command of threat and warning. One group is told to eat with ease; the other, to eat for a little while.",
            "bn": "প্রতিশ্রুতির ঠিক পরেই ৭৭:৪৫ আয়াত আবার বলে: সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। সা'দী দুই আয়াত একসঙ্গে পড়েন এবং একটি কথা বের করে আনেন: এই দুর্ভোগে তাদের আর কিছু না থাকলেও শুধু এই নিয়ামত হাতছাড়া হওয়াটাই বঞ্চনা আর ক্ষতি হিসেবে যথেষ্ট। এরপর ৭৭:৪৬ আয়াত একই ক্রিয়া তাদের দিকে ঘুরিয়ে দেয়: অল্প কিছুকাল খেয়ে নাও, ভোগ করে নাও, তোমরা তো অপরাধী। ইবন কাসীর একে বলেন হুমকি ও ভীতি প্রদর্শনের আদেশ। এক দলকে বলা হয় তৃপ্তির সঙ্গে খেতে, অন্য দলকে অল্প কিছুকাল।"
          },
          {
            "en": "The deniers in these verses are described as the text describes them, on the Day it describes; the passage licenses nothing against any living person or community, and gives nobody the right to name who is a denier and who a doer of good. Its warning is addressed to the listener's own heart. On hadith, plainly: none of the commentaries consulted for this verse attaches a narration to it, so this article quotes none rather than borrowing from elsewhere.",
            "bn": "এই আয়াতগুলোতে মিথ্যারোপকারীদের বর্ণনা ততটুকুই, যতটুকু কুরআন দিয়েছে, আর তা সেই দিনের কথা, যে দিনের কথা কুরআন বলছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ অংশ কোনো কিছুর অনুমতি দেয় না। কে মিথ্যারোপকারী আর কে মুহসিন, সে রায় দেওয়ার অধিকারও কাউকে দেয় না। এর সতর্কবাণী শ্রোতার নিজের অন্তরের জন্য। হাদিসের ব্যাপারে সোজা কথা: এই আয়াতের যেসব তাফসীর আমরা পড়েছি, তার কোনোটিই এর সঙ্গে কোনো বর্ণনা যুক্ত করেনি। তাই অন্য জায়গা থেকে ধার করে না এনে এ লেখায় কোনো হাদিস উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words Elsewhere",
          "bn": "একই বাক্য অন্য সূরায়"
        },
        "p": [
          {
            "en": "The same four Arabic words close 37:80, 37:121 and 37:131, each time after peace is invoked on a prophet: on Nuh (AS) in 37:79, on Musa and Harun (AS) in 37:120, on Ilyas (AS) in 37:130. In 37:105 they follow the call to Ibrahim (AS) that he has fulfilled the vision. There what comes before it is a good mention left among later generations and peace upon a prophet; here it is a garden. The words stay the same while the gift changes.",
            "bn": "হুবহু এই চারটি আরবি শব্দ দিয়ে শেষ হয় ৩৭:৮০, ৩৭:১২১ ও ৩৭:১৩১ আয়াত, প্রতিবার কোনো নবীর উপর সালামের পর। ৩৭:৭৯ আয়াতে নূহ (আঃ)-এর উপর, ৩৭:১২০ আয়াতে মূসা ও হারূন (আঃ)-এর উপর, ৩৭:১৩০ আয়াতে ইলইয়াস (আঃ)-এর উপর। ৩৭:১০৫ আয়াতে ইবরাহীম (আঃ)-কে ডেকে জানানো হয়, তিনি স্বপ্নকে সত্যে পরিণত করেছেন, আর তার পরেই আসে এ বাক্য। সেখানে এর আগে আছে পরবর্তী প্রজন্মের মাঝে সুনাম রেখে যাওয়া আর নবীর উপর সালাম, এখানে জান্নাত। বাক্য একই থাকে, দানের রূপ বদলায়।"
          },
          {
            "en": "In 12:22 and 28:14, when Yusuf and then Musa (AS) reach full strength, Allah gives each of them judgement and knowledge, and says: thus do We reward the doers of good. 55:60 asks the question that sums up the theme: is the reward of ihsan anything but ihsan? And 9:120 and 18:30 state the promise at-Tabari draws from this verse, that Allah does not let the reward of those who do good be lost. 52:19 repeats the welcome of 77:43 word for word.",
            "bn": "১২:২২ ও ২৮:১৪ আয়াতে ইউসুফ (আঃ) আর পরে মূসা (আঃ) যখন পূর্ণ যৌবনে পৌঁছান, আল্লাহ তাঁদের প্রত্যেককে প্রজ্ঞা ও জ্ঞান দেন, আর বলেন: এভাবেই আমি সৎকর্মশীলদের প্রতিদান দিই। ৫৫:৬০ আয়াত পুরো বিষয়টি এক প্রশ্নে বেঁধে দেয়: ইহসানের প্রতিদান ইহসান ছাড়া আর কী হতে পারে? ৯:১২০ ও ১৮:৩০ আয়াতে সেই প্রতিশ্রুতি, যা তাবারী এই আয়াত থেকে বের করেন: যারা ভালো কাজ করে, আল্লাহ তাদের প্রতিদান নষ্ট করেন না। আর ৫২:১৯ আয়াত ৭৭:৪৩ আয়াতের সম্ভাষণটি হুবহু ফিরিয়ে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Just Doing, Doing Well",
          "bn": "শুধু করা নয়, সুন্দর করে করা"
        },
        "p": [
          {
            "en": "The glosses give a practical test. At-Tabari and the Muyassar speak of ihsan in obedience and worship, which asks how a prayer is prayed, not only whether. One prayer a day, chosen in advance, can be given unhurried time: wudu done slowly, the recitation understood, the sitting after it kept for a few minutes of remembrance. Ibn Kathir and as-Sa'di tie the God-fearing to doing the obligations and leaving the forbidden, so the week also needs one thing quietly given up.",
            "bn": "তাফসীরগুলো থেকে একটা বাস্তব পরীক্ষা পাওয়া যায়। তাবারী আর মুয়াসসার আনুগত্য ও ইবাদতে ইহসানের কথা বলেন। প্রশ্ন তাই শুধু নামাজ পড়লাম কি না, তা নয়, কেমন করে পড়লাম। দিনের একটি নামাজ আগে থেকে বেছে নিয়ে তাকে তাড়াহুড়ো ছাড়া সময় দেওয়া যায়: ধীরে অজু, বুঝে বুঝে তিলাওয়াত, সালামের পর কয়েক মিনিট বসে জিকির। ইবন কাসীর ও সা'দী মুত্তাকীদের পরিচয় বেঁধেছেন ফরজ আদায় আর হারাম বর্জনের সঙ্গে। তাই সপ্তাহে অন্তত একটা জিনিস চুপচাপ ছেড়ে দেওয়াও দরকার।"
          },
          {
            "en": "As-Sa'di's second direction, doing good to the servants of Allah, turns the test outward. It might mean paying a worker before he asks, answering a parent's call with patience, or doing a dull task at work as carefully as if someone were checking it. Al-Qurtubi's gloss puts affirmation of the Messenger ﷺ at the root, so the same week can include reading one of his sayings and acting on it. These are not a checklist; they sketch the life the verse calls ihsan.",
            "bn": "সা'দীর দ্বিতীয় দিক, আল্লাহর বান্দাদের প্রতি সদাচরণ, পরীক্ষাটাকে বাইরের দিকে ঘুরিয়ে দেয়। হতে পারে চাওয়ার আগেই কর্মচারীর পাওনা মিটিয়ে দেওয়া, ধৈর্যের সঙ্গে মা-বাবার ডাকে সাড়া দেওয়া, কিংবা অফিসের একঘেয়ে কাজটা এমন যত্নে করা যেন কেউ খুঁটিয়ে দেখছে। কুরতুবীর ব্যাখ্যায় গোড়ায় আছে রাসূল ﷺ-কে সত্য বলে মেনে নেওয়া। তাই এই সপ্তাহে তাঁর একটি হাদিস পড়ে সে অনুযায়ী আমল করাও এর অংশ হতে পারে। এগুলো কোনো তালিকা নয়। আয়াত যাকে ইহসান বলছে, এগুলো সেই জীবনের কয়েকটি রেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Among Them",
          "bn": "তাদের দলে থাকার মিনতি"
        },
        "p": [
          {
            "en": "This is a short supplication composed in the vocabulary of 77:41 to 77:44, not a narrated du'a: Allahumma-j'alna min al-muttaqin al-muhsinin, wa a'inna 'ala ihsani 'ibadatika wal-ihsani ila 'ibadik. O Allah, place us among the God-fearing, the doers of good, and help us to do well in Your worship and to do good to Your servants. Let us hear on that Day: eat and drink with ease, and do not let any good we did be lost.",
            "bn": "নিচের দু'আটি ৭৭:৪১ থেকে ৭৭:৪৪ আয়াতের শব্দ দিয়ে সাজানো একটি ছোট মিনতি, কোনো বর্ণিত দু'আ নয়: আল্লাহুম্মাজ'আলনা মিনাল মুত্তাকীনাল মুহসিনীন, ওয়া আ'ইন্না 'আলা ইহসানি 'ইবাদাতিকা ওয়াল ইহসানি ইলা 'ইবাদিক। হে আল্লাহ, আমাদের মুত্তাকী ও মুহসিনদের দলে রাখুন। আপনার ইবাদত সুন্দর করে করতে আর আপনার বান্দাদের সঙ্গে ভালো ব্যবহার করতে আমাদের সাহায্য করুন। সেদিন আমাদের শুনতে দিন, তৃপ্তির সঙ্গে খাও আর পান কর। আর আমাদের কোনো ভালো কাজ নষ্ট হতে দেবেন না।"
          },
          {
            "en": "The du'a borrows its words from the verses rather than adding to them. It asks for the two names the passage gives the same people, and for both directions of ihsan that as-Sa'di names. Its last line leans on the promise at-Tabari reads in 77:44, that the reward of those who do good is not lost. It can be said after any prayer, and it is best said by someone who has just tried, that day, to do one thing well.",
            "bn": "দু'আটি আয়াতের শব্দই ধার নিয়েছে, নতুন কিছু জোড়েনি। একই মানুষদের এই অংশ যে দুটি নাম দিয়েছে, দু'আয় সেই দুটিই চাওয়া হয়েছে। সা'দী ইহসানের যে দুই দিকের কথা বলেন, দুটোই আছে। শেষ লাইনটি দাঁড়িয়ে আছে সেই প্রতিশ্রুতির উপর, যা তাবারী ৭৭:৪৪ আয়াতে পড়েন: ভালো কাজ যারা করে, তাদের প্রতিদান নষ্ট হয় না। যেকোনো নামাজের পর এটি পড়া যায়। আর সবচেয়ে মানায় তার মুখে, যে সেদিন অন্তত একটা কাজ সুন্দর করে করার চেষ্টা করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Before the Welcome",
          "bn": "সম্ভাষণের আগে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "Which of my daily acts of worship do I complete correctly but without care, and what would it take to do just one of them well tomorrow? When I think of the people around me, who would say I have done good to them, and who would pause before answering? Does guarding against wrong in my life come together with doing good, or have I settled for avoiding sins while leaving good undone?",
            "bn": "প্রতিদিনের কোন ইবাদতটা আমি নিয়ম মেনে শেষ করি, কিন্তু যত্ন ছাড়া? কাল অন্তত একটাকে সুন্দর করে করতে হলে কী লাগবে? আশপাশের মানুষগুলোর কথা ভাবলে কারা বলবে আমি তাদের সঙ্গে ভালো ব্যবহার করেছি, আর কারা উত্তর দেওয়ার আগে থমকে যাবে? আমার জীবনে অন্যায় থেকে বেঁচে থাকা কি ভালো কাজের সঙ্গে হাত ধরে চলে? নাকি গুনাহ এড়িয়েই আমি সন্তুষ্ট, আর ভালো কাজগুলো করাই হয় না?"
          },
          {
            "en": "If the words eat and drink with ease were spoken to me, what would I hope they referred to in my life? Which small good have I left undone because I assumed nobody would notice it, when 9:120 says the reward of those who do good is not lost? And when I hear the woe of 77:45, do I first think of others, or do I let it ask about me?",
            "bn": "তৃপ্তির সঙ্গে খাও আর পান কর, এই কথা যদি আমাকে বলা হয়, আমার জীবনের কোন কাজগুলোর দিকে তা ইশারা করুক বলে আমি আশা করি? কেউ টের পাবে না ভেবে কোন ছোট ভালো কাজটা আমি করিনি, অথচ ৯:১২০ আয়াত বলছে, ভালো কাজ যারা করে তাদের প্রতিদান নষ্ট হয় না? আর ৭৭:৪৫ আয়াতের দুর্ভোগের কথা শুনলে আমার মনে আগে অন্যদের কথা আসে, নাকি প্রশ্নটা আমি নিজের দিকে ফেরাই?"
          }
        ]
      }
    ]
  },
  "77:46": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Feast",
          "bn": "ভোজের পরে পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Kulu wa tamatta'u qalilan innakum mujrimun: eat and enjoy yourselves a little; indeed, you are criminals. These are five Arabic words, and they come straight after the eighth of the surah's ten refrains, woe that day to the deniers, in 77:45. The verses before that refrain showed the God-conscious among shades, springs and fruit. Now the address swings back to the other party, and the ninth refrain follows at once in 77:47, so the verse stands boxed between two woes.",
            "bn": "কুলূ ওয়া তামাত্তাউ কালীলান ইন্নাকুম মুজরিমূন: খাও আর অল্প কিছুদিন ভোগ করে নাও, তোমরা তো অপরাধী। আরবিতে মাত্র পাঁচটি শব্দ। এর ঠিক আগে ৭৭:৪৫ আয়াতে আসে সূরার দশটি ধুয়ার অষ্টমটি: সেদিন দুর্ভোগ মিথ্যারোপকারীদের জন্য। সেই ধুয়ার আগের আয়াতগুলো মুত্তাকীদের দেখিয়েছে ছায়া, ঝর্ণা আর ফলের মাঝে। এবার কথা আবার ফিরে যায় অপর দলের দিকে। পরক্ষণেই ৭৭:৪৭ আয়াতে আসে নবম ধুয়া। ফলে আয়াতটি দাঁড়িয়ে আছে দুই দুর্ভোগের মাঝখানে।"
          },
          {
            "en": "The first word is the same command the God-conscious heard in 77:43: kulu, eat. There it was paired with drink and with hani'an, with ease, and it closed on a reason, for what you used to do. Here it is paired with tamatta'u, take your enjoyment, and with qalilan, a little, and it closes on a different reason: you are criminals. Setting the two verses side by side like this is the article's own reading, not a commentator's. The reward itself belongs to 77:41 to 77:44.",
            "bn": "প্রথম শব্দটি সেই একই আদেশ, যা ৭৭:৪৩ আয়াতে মুত্তাকীরা শুনেছিল: কুলূ, খাও। সেখানে এর সঙ্গে ছিল পান করার কথা আর হানীআন, তৃপ্তির সঙ্গে। শেষে ছিল কারণ: তোমরা যা করতে তার বিনিময়ে। এখানে এর সঙ্গী তামাত্তাউ, ভোগ করে নাও, আর কালীলান, অল্প। শেষের কারণটিও আলাদা: তোমরা তো অপরাধী। দুই আয়াত এভাবে পাশাপাশি রাখা এ লেখারই পাঠ, কোনো তাফসীরকারের নয়। পুরস্কারের বিবরণ ৭৭:৪১ থেকে ৭৭:৪৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Command in Form, Threat in Force",
          "bn": "রূপে আদেশ, ভেতরে হুমকি"
        },
        "p": [
          {
            "en": "Read alone, an order to eat sounds like an invitation. Five of the commentators fetched for this verse name it a threat instead. At-Tabari opens his note by saying that Allah speaks here tahaddudan wa wa'idan, as a threat and a warning from Him to those who deny the Resurrection. Ibn Kathir, in the abridged English of his commentary, calls it an address to the deniers of the Day of Judgement, commanding them with a command of threat and intimidation. Al-Qurtubi's words are wa'id wa tahdid, warning and menace, and as-Sa'di uses the same pair in the other order.",
            "bn": "আলাদা করে পড়লে খাওয়ার আদেশকে দাওয়াত বলেই মনে হয়। এ আয়াতের জন্য সংগৃহীত তাফসীরকারদের পাঁচজন একে স্পষ্ট ভাষায় হুমকি বলেছেন। তাবারী তাঁর আলোচনা শুরু করেন এই বলে যে আল্লাহ এখানে কথা বলছেন তাহাদ্দুদান ওয়া ওয়াঈদান, অর্থাৎ পুনরুত্থান অস্বীকারকারীদের প্রতি তাঁর পক্ষ থেকে হুমকি ও সতর্কবাণী হিসেবে। ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি রূপ বলে, সম্বোধনটি বিচারদিবস অস্বীকারকারীদের প্রতি, আর তাদের দেওয়া আদেশটি হুমকি ও ভয় দেখানোর আদেশ। কুরতুবীর ভাষায় ওয়াঈদ ওয়া তাহদীদ, সতর্কবাণী ও হুমকি। সা'দীও এই দুই শব্দই ব্যবহার করেন, শুধু উল্টো ক্রমে।"
          },
          {
            "en": "Al-Muyassar puts the same judgement into a narrative frame: then Allah threatened the disbelievers, saying. So the form is a command and the force is a warning, and none of the fetched texts reads it as a licence. What follows is this article's reflection, not a commentator's. Nothing is taken from the deniers in the verse. Their food stays on the table and their days keep coming. The only things added are a measure, qalilan, a little, and a name for them, mujrimun. The weight lies in what is left unsaid about afterwards.",
            "bn": "মুয়াসসার একই কথা বলে ঘটনার ধারায়: তারপর আল্লাহ কাফিরদের হুমকি দিলেন, বললেন। রূপে আদেশ, ভেতরে সতর্কবাণী। সংগৃহীত কোনো তাফসীর একে অনুমতি হিসেবে পড়েনি। এর পরের কথাগুলো এ লেখার নিজস্ব ভাবনা, কোনো তাফসীরকারের নয়। আয়াতে অস্বীকারকারীদের কাছ থেকে কিছুই কেড়ে নেওয়া হয়নি। খাবার রয়ে গেছে, দিনও আসছে একের পর এক। নতুন যোগ হয়েছে শুধু একটা মাপ, কালীলান, অল্প। আর যোগ হয়েছে তাদের একটা নাম, মুজরিমূন। এরপর কী আসবে, তা না বলে রাখাতেই কথাটার ভার।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom the Words Turn",
          "bn": "কথার মুখ কাদের দিকে"
        },
        "p": [
          {
            "en": "The verse names no addressee, and the commentators supply one, each in his own words. At-Tabari says those who deny the Resurrection, and then brings a report with his chain through Yunus and Ibn Wahb from Ibn Zayd, who said of this verse: the people of kufr are meant by it. Ibn Kathir's abridged English says the deniers of the Day of Judgement. As-Sa'di says simply al-mukadhdhibin, the deniers, which is the very word of the refrain on either side of the verse.",
            "bn": "আয়াতে সম্বোধিতদের নাম নেই। তাফসীরকারেরা নিজ নিজ ভাষায় তা পূরণ করেন। তাবারী বলেন, যারা পুনরুত্থান অস্বীকার করে। তারপর নিজের সনদে ইউনুস ও ইবন ওয়াহবের সূত্রে তিনি ইবন যায়দের একটি উক্তি আনেন। এ আয়াত সম্পর্কে ইবন যায়দ বলেছেন: এর দ্বারা কুফরের লোকদের বোঝানো হয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপে আছে, বিচারদিবস অস্বীকারকারীরা। সা'দী সোজাসুজি বলেন আল-মুকাযযিবীন, মিথ্যারোপকারীরা। আয়াতের আগে ও পরে যে ধুয়া, তাতে ঠিক এই শব্দটিই আছে।"
          },
          {
            "en": "Two commentators narrow it further. Al-Baghawi writes: then He said to the disbelievers of Makkah, and he adds fi al-dunya, in this world, to the eating. Ma'arif al-Qur'an, citing Abu Hayyan, says the verse addresses the disbelievers through the Prophet ﷺ: they may eat and drink and enjoy themselves in this world, but the span is short, and after it there will be nothing for them but punishment. Taken together, the readings agree that the hearers are those who rejected the Day the surah has been describing.",
            "bn": "দুজন তাফসীরকার পরিধিটা আরও নির্দিষ্ট করেন। বাগাভী লেখেন: তারপর তিনি মক্কার কাফিরদের বললেন। খাওয়ার সঙ্গে তিনি জুড়ে দেন ফিদ-দুনইয়া, এই দুনিয়ায়। মাআরিফুল কুরআন আবু হাইয়ানের বরাতে বলে, আয়াতটি নবী ﷺ-এর মাধ্যমে কাফিরদের সম্বোধন করছে। দুনিয়ায় তারা খেতে, পান করতে, মজা করতে পারে, কিন্তু সময়টা অল্প। তারপর তাদের জন্য শাস্তি ছাড়া আর কিছুই থাকবে না। সব মিলিয়ে পাঠগুলো একমত: শ্রোতা তারা, যারা সূরায় বর্ণিত সেই দিনকে অস্বীকার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thread Back to the Deniers",
          "bn": "অস্বীকারকারীদের প্রসঙ্গে ফেরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a point of structure. He says the verse is mardud, referred back, to what came before the mention of the God-conscious. In the surah's order, that earlier passage runs up to the woe of 77:40. He then parses the words as a hal, describing the state of al-mukadhdhibin: the woe is fixed for them in the very state in which it is said to them, eat and enjoy a little. On his reading the threat and the woe belong to one sentence, joined across the verses of shade and fruit.",
            "bn": "কুরতুবী গঠনের দিক থেকে একটি কথা যোগ করেন। তাঁর মতে আয়াতটি মারদূদ, অর্থাৎ ফিরে গিয়ে যুক্ত হয়েছে মুত্তাকীদের উল্লেখের আগের অংশের সঙ্গে। সূরার ক্রমে সেই অংশ শেষ হয় ৭৭:৪০ আয়াতের দুর্ভোগে। তারপর তিনি শব্দগুলোকে হাল হিসেবে ব্যাখ্যা করেন, যা আল-মুকাযযিবীনের অবস্থা জানায়। মানে, তাদের জন্য দুর্ভোগ স্থির হয়ে আছে ঠিক সেই অবস্থায়, যখন তাদের বলা হচ্ছে: খাও আর অল্প কিছুদিন ভোগ করে নাও। তাঁর পাঠে হুমকি আর দুর্ভোগ একই বাক্যের অংশ, মাঝখানের ছায়া আর ফলের আয়াতগুলো পেরিয়ে জোড়া।"
          },
          {
            "en": "This is a grammatical view, and it should be held as his. Al-Qurtubi does not say when the words are spoken; his point is that the woe and the command describe the same people in the same state. Ibn Kathir's Arabic gloss places the enjoyment before the Fire: a little, near and short span, and then you will be driven to the Fire of Jahannam already mentioned. The article does not merge the two. One explains how the sentence hangs together; the other explains what the little leads to.",
            "bn": "এটি একটি ব্যাকরণগত মত, আর তাঁর মত হিসেবেই একে ধরা উচিত। কথাগুলো কখন বলা হচ্ছে, কুরতুবী তা বলেন না। তাঁর বক্তব্য শুধু এটুকু: দুর্ভোগ আর আদেশ একই লোকদের, একই অবস্থার বর্ণনা। ইবন কাসীরের আরবি ব্যাখ্যা ভোগকে রাখে আগুনের আগে: অল্প, কাছের, ছোট একটি সময়, তারপর তোমাদের হাঁকিয়ে নেওয়া হবে জাহান্নামের সেই আগুনের দিকে, যার কথা আগে এসেছে। এ লেখা দুটিকে মিশিয়ে ফেলে না। একটি বোঝায় বাক্যটি কীভাবে গাঁথা, অন্যটি বোঝায় এই অল্পের শেষ কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long Is a Little?",
          "bn": "অল্প মানে কতটুকু?"
        },
        "p": [
          {
            "en": "Qalilan, a little, is the word the commentators dwell on most. Ibn Kathir's Arabic gloss gives three adjectives for one period: qalila, qariba, qasira, little, near and short. His abridged English renders them short, small and brief. Al-Muyassar gives it as zamanan qalilan, a little time, and Ma'arif al-Qur'an, through Abu Hayyan, as a span that is short. For all of them the little is first a measure of time. The enjoyment has an end, and the end is close.",
            "bn": "কালীলান, অল্প, এই শব্দটির ওপরই তাফসীরকারেরা সবচেয়ে বেশি থামেন। ইবন কাসীরের আরবি ব্যাখ্যায় একটি সময়ের জন্য তিনটি বিশেষণ: কালীলা, কারীবা, কাসীরা, অর্থাৎ অল্প, কাছের, ছোট। তাঁর সংক্ষিপ্ত ইংরেজি রূপেও কাছাকাছি তিনটি শব্দ। মুয়াসসার বলে যামানান কালীলান, অল্প সময়। মাআরিফুল কুরআন আবু হাইয়ানের বরাতে বলে, সময়টা ছোট। সবার কাছেই এই অল্প প্রথমত সময়ের মাপ। ভোগের একটা শেষ আছে, আর সেই শেষ কাছেই।"
          },
          {
            "en": "At-Tabari turns the measure inward. He glosses the two verbs separately: eat in the remainder of your terms, and enjoy yourselves in the remainder of your lives. The word he uses both times is baqiyya, what is left over. On his reading the little is not a life seen whole from outside. It is whatever is still to come for those addressed, counted from the moment they hear the words. However long that remainder looks to the one living it, it is a remainder, and remainders run out.",
            "bn": "তাবারী মাপটাকে ভেতরের দিকে ঘুরিয়ে দেন। তিনি দুই ক্রিয়ার ব্যাখ্যা দেন আলাদা করে: তোমাদের বাকি মেয়াদে খাও, আর তোমাদের বাকি জীবনে ভোগ করে নাও। দুবারই তাঁর শব্দ বাকিয়্যা, যা অবশিষ্ট আছে। তাঁর পাঠে অল্প মানে বাইরে থেকে দেখা পুরো একটা জীবন নয়। কথাটা শোনার মুহূর্ত থেকে সম্বোধিতদের জীবনের যেটুকু এখনো বাকি, সেটুকুই। যে বেঁচে আছে, তার কাছে সেই বাকি অংশ যত লম্বাই মনে হোক, তা অবশিষ্টই। আর অবশিষ্ট জিনিস একদিন ফুরায়।"
          },
          {
            "en": "As-Sa'di measures the little by what lasts after it. Even if the deniers ate and drank in this world and enjoyed its pleasures, he writes, and were heedless of the deeds that bring a servant near, they are criminals who deserve what criminals deserve: the pleasures will be cut off from them, and the consequences will remain on them. Al-Muyassar names the pleasures in the same spirit, as the delights of the world and its desires, which it calls fani, perishing. The meal ends; the account does not.",
            "bn": "সা'দী অল্পকে মাপেন এর পরে যা টিকে থাকে তা দিয়ে। তিনি লেখেন, অস্বীকারকারীরা দুনিয়ায় খেলেও, পান করলেও, ভোগবিলাসে মজে থাকলেও, আর আল্লাহর নৈকট্য এনে দেয় এমন আমল থেকে গাফিল থাকলেও, তারা অপরাধী। অপরাধীর যা প্রাপ্য, তাদেরও তা-ই প্রাপ্য। ভোগ তাদের থেকে কেটে যাবে, আর দায় রয়ে যাবে তাদের ঘাড়ে। মুয়াসসারও একই সুরে ভোগের নাম নেয়: দুনিয়ার স্বাদ আর তার কামনা, যাকে সে বলে ফানী, ক্ষণস্থায়ী। খাওয়া শেষ হয়, হিসাব শেষ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes Them Mujrimun",
          "bn": "কেন তাদের নাম মুজরিম"
        },
        "p": [
          {
            "en": "The verse ends on innakum mujrimun, indeed you are criminals, and here the commentators give different grounds. Al-Qurtubi's first gloss is a single word: kafirun, disbelievers. Then, with qila, it has been said, he reports a wider reading: people earning deeds that will harm them in the Hereafter, of shirk and of sins. Al-Muyassar and al-Baghawi tie the word to shirk. Al-Muyassar says you are criminals by your associating partners with Allah; al-Baghawi says associators with Allah, Mighty and Majestic, deserving of the punishment.",
            "bn": "আয়াত শেষ হয় ইন্নাকুম মুজরিমূন দিয়ে, তোমরা তো অপরাধী। এখানে তাফসীরকারেরা ভিন্ন ভিন্ন কারণ দেখান। কুরতুবীর প্রথম ব্যাখ্যা এক শব্দের: কাফিরূন, কাফির। তারপর কীলা, বলা হয়েছে, দিয়ে তিনি আরও ব্যাপক একটি পাঠ আনেন: যারা এমন কাজ কামাই করছে, যা আখিরাতে তাদের ক্ষতি করবে, যেমন শিরক ও গুনাহ। মুয়াসসার ও বাগাভী শব্দটিকে শিরকের সঙ্গে জোড়েন। মুয়াসসার বলে, আল্লাহর সঙ্গে শরিক করার কারণে তোমরা অপরাধী। বাগাভী বলেন, মহান আল্লাহর সঙ্গে শরিককারী, শাস্তির যোগ্য।"
          },
          {
            "en": "At-Tabari reads the word through history. For him innakum mujrimun means that the way of those before you is laid down for you too: the criminals of the bygone nations, who were given the enjoyment of their lives until their written terms arrived, and then Allah took retribution on them for their disbelief and for denying their messengers. The enjoyment, on this reading, is no sign of safety. It is the first half of a pattern the earlier nations completed. The surah named that pattern in 77:16 to 77:18, closing on al-mujrimin; this article only points there.",
            "bn": "তাবারী শব্দটিকে পড়েন ইতিহাসের আলোয়। তাঁর মতে ইন্নাকুম মুজরিমূন মানে, তোমাদের আগের লোকদের রীতি তোমাদের বেলায়ও চলবে। তারা ছিল বিগত জাতিগুলোর অপরাধীরা। লেখা মেয়াদ পূর্ণ হওয়া পর্যন্ত তাদের জীবন ভোগ করতে দেওয়া হয়েছিল। তারপর তাদের কুফর আর রাসূলদের মিথ্যা বলার কারণে আল্লাহ তাদের থেকে প্রতিশোধ নিলেন। এ পাঠে ভোগ নিরাপত্তার লক্ষণ নয়। এ এক ধারার প্রথম অর্ধেক, যা আগের জাতিগুলো পুরোটা পার করে গেছে। সূরা সেই ধারার কথা বলেছে ৭৭:১৬ থেকে ৭৭:১৮ আয়াতে, শেষ করেছে আল-মুজরিমীন শব্দে। এখানে শুধু সেদিকে ইঙ্গিত।"
          },
          {
            "en": "The readings differ in how widely they draw the word, and this article does not rank them. Al-Qurtubi's main gloss is disbelief, with sins added only under qila; al-Muyassar and al-Baghawi name shirk; at-Tabari names the pattern of the ruined nations. As-Sa'di adds the inner side, heedlessness of the deeds that bring a servant near. In his sentence the eating is conceded with an even if. The charge rests on denial and heedlessness, not on food, which the God-conscious were also told to eat.",
            "bn": "শব্দটিকে কে কতটা ব্যাপক অর্থে নেন, তাতে পাঠগুলো আলাদা। এ লেখা এগুলোর কোনোটিকে এগিয়ে রাখে না। কুরতুবীর মূল ব্যাখ্যা কুফর, গুনাহের কথা এসেছে শুধু কীলা দিয়ে। মুয়াসসার ও বাগাভী শিরকের নাম নেন। তাবারী দেখান ধ্বংস হয়ে যাওয়া জাতিগুলোর ধারা। সা'দী যোগ করেন ভেতরের দিকটা: আল্লাহর নৈকট্য এনে দেওয়া আমল থেকে গাফিলতি। তাঁর বাক্যে খাওয়াকে মেনে নেওয়া হয়েছে 'যদিও' দিয়ে। অভিযোগ অস্বীকার আর গাফিলতির, খাবারের নয়। খেতে তো মুত্তাকীদেরও বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Brief Enjoyment, Then Return",
          "bn": "ক্ষণিকের ভোগ, তারপর ফেরা"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English, sets two passages beside this verse. The first is 31:24: We let them enjoy a little, then We will force them to a harsh punishment. The second is 10:69 and 10:70: those who invent a lie against Allah will not succeed; a brief enjoyment in this world, then to Us is their return, then We will make them taste the severe punishment for their disbelief. Both carry the two steps the commentators found here: an enjoyment with a limit, and what follows it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপে এ আয়াতের পাশে দুটি অংশ রাখা হয়েছে। প্রথমটি ৩১:২৪: আমি তাদের অল্প কিছুদিন ভোগ করতে দিই, তারপর তাদের বাধ্য করব কঠিন শাস্তির দিকে যেতে। দ্বিতীয়টি ১০:৬৯ ও ১০:৭০: যারা আল্লাহর নামে মিথ্যা রচনা করে, তারা সফল হবে না। দুনিয়ায় সামান্য ভোগ, তারপর আমার কাছেই তাদের ফেরা, তারপর তাদের কুফরের কারণে আমি তাদের কঠিন শাস্তির স্বাদ দেব। দুটিতেই সেই দুই ধাপ, যা তাফসীরকারেরা এখানে দেখেছেন: সীমিত ভোগ, আর তার পরে যা আসে।"
          },
          {
            "en": "A detail is visible in the Arabic of those verses, and noting it is this article's observation. 31:24 has numatti'uhum qalilan, We let them enjoy a little, from the root of tamatta'u and with the same qalilan, and 10:70 opens on mata', enjoyment, from that root again. The verses after this one, 77:47 to 77:50, carry the ninth refrain, the refusal to bow, and the closing question about what they will believe after this. They have their own discussion and are only pointed to here.",
            "bn": "ওই আয়াতগুলোর আরবিতে একটি জিনিস চোখে পড়ে, আর সেটি এ লেখার পর্যবেক্ষণ। ৩১:২৪ আয়াতে আছে নুমাত্তিউহুম কালীলান, আমি তাদের অল্প ভোগ করতে দিই। শব্দটি তামাত্তাউ-এর ধাতু থেকেই, সঙ্গে সেই একই কালীলান। আর ১০:৭০ আয়াত শুরু হয় মাতাউন দিয়ে, ভোগ, আবারও সেই ধাতু। এ আয়াতের পরের আয়াতগুলো, ৭৭:৪৭ থেকে ৭৭:৫০, বহন করে নবম ধুয়া, রুকু করতে অস্বীকৃতি, আর শেষ প্রশ্ন: এরপর তারা কোন কথায় ঈমান আনবে? সেগুলোর আলোচনা আলাদা, এখানে শুধু ইঙ্গিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Aimed at the Neighbour",
          "bn": "প্রতিবেশীর দিকে নয়"
        },
        "p": [
          {
            "en": "This verse describes what the text describes: those who denied the Day, told in the voice of a threat that their time is short and that they are mujrimun. It names a condition, not a people living now, and it licenses nothing against any person or community today. It gives no one the right to look at a neighbour's meal, a nation's wealth or any way of life and call it the eat and enjoy a little of this verse. Who is a denier at the end is Allah's judgement, not the reader's.",
            "bn": "এ আয়াত বর্ণনা করে ঠিক সেটুকুই, যা এর ভাষ্য বর্ণনা করে: যারা সেই দিনকে অস্বীকার করেছে, হুমকির সুরে তাদের বলা হচ্ছে যে সময় অল্প আর তারা অপরাধী। আয়াতটি একটি অবস্থার কথা বলে, আজকের কোনো জনগোষ্ঠীর নাম নেয় না। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিবেশীর খাবার, কোনো জাতির সম্পদ বা কোনো জীবনধারা দেখিয়ে একে এ আয়াতের 'খাও আর অল্প ভোগ করে নাও' বলার অধিকারও কারও নেই। শেষ বিচারে কে অস্বীকারকারী, তা আল্লাহর ফয়সালা, পাঠকের নয়।"
          },
          {
            "en": "Turned inward, which is this article's application rather than a commentator's, the verse asks something of the reader. As-Sa'di's phrase, heedless of the deeds that bring a servant near, names a drift that can begin long before any open denial. Food, comfort and the ordinary run of days can fill a life until nothing is left over for the purpose they were given to serve. The God-conscious in 77:43 eat as well. What differs is the reason attached at the end, and every reader is writing one.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি পাঠকের কাছে কিছু চায়। এ প্রয়োগ এ লেখার, কোনো তাফসীরকারের নয়। সা'দীর কথাটি, নৈকট্য এনে দেওয়া আমল থেকে গাফিল থাকা, এমন এক ধীর সরে যাওয়ার নাম, যা প্রকাশ্য অস্বীকারের অনেক আগেই শুরু হতে পারে। খাবার, আরাম আর রোজকার দিন একটা জীবনকে এমনভাবে ভরে ফেলতে পারে যে, এগুলো যে উদ্দেশ্যে দেওয়া, তার জন্য আর জায়গা থাকে না। ৭৭:৪৩ আয়াতে মুত্তাকীরাও খায়। তফাত শেষে জুড়ে দেওয়া কারণে, আর প্রত্যেক পাঠক নিজের কারণটা নিজেই লিখে চলেছেন।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none. What the verse leaves the reader is a measure. However long the remainder at-Tabari spoke of may seem, it is still a remainder, and it can still be spent well. The deniers were told to eat and enjoy. The one who hears it now can eat and give thanks, enjoy and remember, and turn back to Allah while the little is still in hand.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। আয়াতটি পাঠকের হাতে রেখে যায় একটা মাপ। তাবারী যে অবশিষ্ট সময়ের কথা বলেছেন, তা যত লম্বাই মনে হোক, অবশিষ্টই। আর সেটুকু এখনো ভালো কাজে খরচ করা যায়। অস্বীকারকারীদের বলা হয়েছিল খাও আর ভোগ করো। আজ যিনি কথাটা শুনছেন, তিনি খেতে পারেন শুকরিয়ার সঙ্গে, উপভোগ করতে পারেন জিকিরের সঙ্গে। আর এই অল্পটুকু হাতে থাকতে থাকতেই ফিরে আসতে পারেন আল্লাহর দিকে।"
          }
        ]
      }
    ]
  },
  "77:48": {
    "sections": [
      {
        "h": {
          "en": "Told to Bow, Still Standing",
          "bn": "রুকুর ডাক, তবু দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Wa-idha qila lahumu irka'u la yarka'un: and when it is said to them, bow, they do not bow. The verse is six Arabic words, and its last two are one verb set against itself, the command irka'u and its refusal la yarka'un. It follows straight on from 77:46, where the deniers are told to eat and enjoy themselves a little because they are criminals, and from the refrain of 77:47. Then the address changes. A moment ago they were spoken to directly; here they are spoken about.",
            "bn": "ওয়া ইযা কীলা লাহুমুরকাঊ লা ইয়ারকাঊন: আর যখন তাদের বলা হয়, রুকু করো, তারা রুকু করে না। আয়াতটি আরবিতে ছয়টি শব্দের। শেষের দুটি আসলে একই ক্রিয়া, একবার আদেশ হয়ে, একবার অস্বীকার হয়ে: ইরকাঊ, আর লা ইয়ারকাঊন। ঠিক আগে ৭৭:৪৬ আয়াতে অস্বীকারকারীদের বলা হয়েছে, অল্প কিছুদিন খেয়ে নাও, ভোগ করে নাও, তোমরা তো অপরাধী। তারপর ৭৭:৪৭-এর ধুয়া। এরপরেই সম্বোধনের ধরন বদলে যায়। একটু আগেও কথা বলা হচ্ছিল সরাসরি তাদের সঙ্গে, এখন বলা হচ্ছে তাদের সম্পর্কে।"
          },
          {
            "en": "Two details in the wording are worth noticing before the commentators speak. Qila is passive, it is said, and the verse does not name who says it. And the refusal is in the present tense, la yarka'un, they do not bow, which reads as what they do whenever the call comes rather than a single lapse. At-Tabari keeps the verse tied to its neighbours. When it is said to these criminals, he paraphrases, the ones who deny Allah's threat, bow, they do not bow. The readings begin with the word for bowing itself.",
            "bn": "তাফসীরকারদের কথায় যাওয়ার আগে শব্দচয়নের দুটি দিক খেয়াল করার মতো। কীলা কর্মবাচ্য, অর্থাৎ বলা হয়। কে বলে, আয়াত তা জানায় না। আর অস্বীকারটা বর্তমান কালে: লা ইয়ারকাঊন, তারা রুকু করে না। পড়লে মনে হয়, এটা একবারের ভুল নয়, ডাক এলেই তারা এমন করে। তাবারী আয়াতটিকে আশপাশের আয়াতের সঙ্গে বেঁধে রাখেন। তাঁর ব্যাখ্যায়: আল্লাহর সতর্কবাণী অস্বীকারকারী এই অপরাধীদের যখন বলা হয় রুকু করো, তারা রুকু করে না। ব্যাখ্যার মতভেদ শুরু হয় রুকু শব্দটি থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer, or Bending to Truth",
          "bn": "নামাজ, নাকি সত্যের সামনে নত হওয়া"
        },
        "p": [
          {
            "en": "Most of the commentaries fetched for this verse read irka'u as pray. At-Tabari reports it from Mujahid in a single word: salli, pray. Al-Baghawi glosses the pair the same way, pray, and they do not pray, and al-Qurtubi gives that reading first, naming Mujahid. The Muyassar widens it a little: pray to Allah and humble yourselves before Him, and they neither humble themselves nor pray, but persist in their arrogance. Ibn Kathir names the setting: when these ignorant disbelievers are told to be among those who pray with the congregation, they refuse and hold themselves above it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগ ইরকাঊ-র অর্থ করে: নামাজ পড়ো। তাবারী মুজাহিদ থেকে এক শব্দে এ অর্থ আনেন: সাল্লূ, নামাজ পড়ো। বাগাভীও শব্দজোড়ার ব্যাখ্যা একইভাবে দেন: নামাজ পড়ো, আর তারা নামাজ পড়ে না। কুরতুবীও মুজাহিদের নাম নিয়ে এ ব্যাখ্যাই সবার আগে আনেন। মুয়াসসার অর্থটা একটু ছড়িয়ে দেয়: আল্লাহর জন্য নামাজ পড়ো, তাঁর সামনে বিনীত হও। তারা বিনীতও হয় না, নামাজও পড়ে না, বরং অহংকারে অটল থাকে। ইবন কাসীর প্রেক্ষাপটটা বলে দেন: এই অজ্ঞ কাফিরদের যখন জামাআতের সঙ্গে নামাজিদের দলে শামিল হতে বলা হয়, তারা সরে থাকে, নিজেদের তার ঊর্ধ্বে মনে করে।"
          },
          {
            "en": "As-Sa'di counts the refusal among their crimes. They were commanded to pray, which he calls the noblest of acts of worship, and told to bow, and they refused. Then he asks two questions and leaves them hanging: what crime is above this, and what denial exceeds it? On this reading one part of the prayer stands for the whole of it. Ma'arif al-Qur'an says so in as many words: ruku' is a part of the prayer, but here it refers to the whole prayer.",
            "bn": "সা'দী এই অস্বীকারকে তাদের অপরাধের তালিকায় রাখেন। তাদের নামাজের আদেশ দেওয়া হয়েছিল, যাকে তিনি সব ইবাদতের মধ্যে শ্রেষ্ঠ বলেন। বলা হয়েছিল, রুকু করো, আর তারা মানেনি। এরপর তিনি দুটি প্রশ্ন রেখে দেন, জবাব দেন না: এর চেয়ে বড় অপরাধ আর কী? এর চেয়ে বেশি অস্বীকার আর কোনটা? এই ব্যাখ্যায় নামাজের একটি অংশ গোটা নামাজের হয়ে দাঁড়িয়েছে। মাআরিফুল কুরআন কথাটা খোলাখুলিই বলে: রুকু নামাজের একটি অংশ, কিন্তু এখানে তা দিয়ে পুরো নামাজ বোঝানো হয়েছে।"
          },
          {
            "en": "Ma'arif, citing Ruh al-Ma'ani, gives the other reading and calls it the view of most commentators: ruku' in its first sense, to bow down and submit, so that they refused to submit to the divine commands. The Arabic commentaries fetched here put the prayer first. Al-Qurtubi records the wider reading under an unnamed it was said: when told to humble themselves to the truth, they do not. The verse then covers prayer and more, and prayer is named because it is the root of the laws after tawhid. A last it was said makes it the command to believe, since prayer is not valid without faith.",
            "bn": "মাআরিফুল কুরআন রূহুল মাআনীর বরাতে অন্য ব্যাখ্যাটিও আনে, আর বলে এটাই অধিকাংশ তাফসীরকারের মত: রুকু শব্দের মূল অর্থে, অর্থাৎ ঝুঁকে পড়া ও আত্মসমর্পণ করা। মানে, আল্লাহর আদেশের সামনে নত হতে তারা অস্বীকার করেছিল। তবে এখানে দেখা আরবি তাফসীরগুলো নামাজের অর্থটাই আগে আনে। কুরতুবী বিস্তৃত অর্থটি আনেন কারও নাম না নিয়ে, 'বলা হয়েছে' দিয়ে: তাদের যখন বলা হয় সত্যের সামনে বিনীত হও, তারা বিনীত হয় না। তখন আয়াতটি নামাজের সঙ্গে আরও অনেক কিছু জুড়ে নেয়। আর নামাজের নাম আলাদা করে আসার কারণ, তাওহীদের পর শরীআতের বিধানগুলোর মূল নামাজ। শেষ আরেকটি মতে আদেশটা ঈমান আনার, কারণ ঈমান ছাড়া নামাজ শুদ্ধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "This World or That Day",
          "bn": "দুনিয়ায়, নাকি কিয়ামতে"
        },
        "p": [
          {
            "en": "At-Tabari records a real disagreement about when the words are said. Some said it will be in the Hereafter, when they are called to prostrate and cannot. He gives this from Ibn Abbas: they will be called on the Day of Resurrection to prostrate and will be unable to, because they did not prostrate to Allah in the world. Al-Baghawi and al-Qurtubi also relay this reading from Ibn Abbas, that the words are said to them in the Hereafter, when they are called to prostration and cannot.",
            "bn": "কথাটা কখন বলা হয়, এ নিয়ে তাবারী একটি সত্যিকারের মতভেদ লিপিবদ্ধ করেন। কারও মতে, এ কথা বলা হবে আখিরাতে, যখন তাদের সিজদার দিকে ডাকা হবে আর তারা পারবে না। তাবারী মতটি আনেন ইবন আব্বাস (রাঃ) থেকে: কিয়ামতের দিন তাদের সিজদার দিকে ডাকা হবে, কিন্তু তারা সিজদা করতে পারবে না, কারণ দুনিয়ায় তারা আল্লাহকে সিজদা করত না। বাগাভী আর কুরতুবীও ইবন আব্বাস (রাঃ) থেকে এই ব্যাখ্যা আনেন: আখিরাতে যখন তাদের সিজদার দিকে ডাকা হবে, তখনই এ কথা বলা হবে, আর তারা পারবে না।"
          },
          {
            "en": "Others said it was said to them in this world, and at-Tabari gives that view from Qatada. Al-Qurtubi sets the two side by side in their shortest form: Ibn Abbas, this is said to them in the Hereafter; Qatada, this is in the world. At-Tabari also lists, as a saying of its own, that bowing in this place means the prayer, and he gives it from Mujahid. On every one of these views the command is real: it reaches the deniers, and they turn it down.",
            "bn": "অন্যদের মতে কথাটা তাদের বলা হয়েছিল দুনিয়াতেই। তাবারী এ মত আনেন কাতাদা থেকে। কুরতুবী দুটি মত পাশাপাশি রাখেন একেবারে সংক্ষেপে। ইবন আব্বাস (রাঃ) বলেন, এ কথা তাদের বলা হবে আখিরাতে। কাতাদা বলেন, এটা দুনিয়ার ব্যাপার। তাবারী আলাদা একটি মত হিসেবে এটাও রাখেন যে এখানে রুকু মানে নামাজ, আর তা আনেন মুজাহিদ থেকে। যে মতই ধরা হোক, আদেশটা সত্যিকারের। তা অস্বীকারকারীদের কাছে পৌঁছায়, আর তারা তা ফিরিয়ে দেয়।"
          },
          {
            "en": "Then at-Tabari gives his own preference, and it does not pick one of the two times. The most fitting thing to say, he writes, is that this is news from Allah about these criminal people: they opposed Him in His command and His prohibition, not doing what He commanded and not refraining from what He forbade. For him, then, the refused bow sums up a whole life of refusal. The verse names one posture, and at-Tabari reads in it every command they would not carry out.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান, আর তাতে তিনি দুই সময়ের কোনোটিকেই বেছে নেন না। তিনি লেখেন, সবচেয়ে সংগত কথা হলো: এটা এই অপরাধী লোকদের সম্পর্কে আল্লাহর দেওয়া খবর। তারা আল্লাহর আদেশ-নিষেধে তাঁর বিরোধিতা করত। তাঁর আদেশ মানত না, তাঁর নিষেধ থেকেও বিরত থাকত না। তাই তাবারীর কাছে রুকু না করাটা গোটা জীবনের নাফরমানির সারকথা। আয়াত একটিমাত্র ভঙ্গির নাম নেয়, আর তাবারী তাতে পড়েন সেই সব আদেশ, যা তারা পালন করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Can a Command Reach There?",
          "bn": "সেখানে কি আদেশ চলে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi then brings in Ibn al-Arabi, who first takes the verse as proof that bowing is obligatory and a pillar of the prayer, on which, he says, there is consensus. He then answers those who placed the verse on the Day of Resurrection. That Day, he argues, is not an abode of obligation, where a command could be given whose refusal brings woe and punishment. They are called to prostrate there, he says, as a disclosure of how people stood in the world.",
            "bn": "এরপর কুরতুবী ইবনুল আরাবীর কথা আনেন। তিনি প্রথমে আয়াতটিকে দলিল হিসেবে নেন যে রুকু ফরজ, নামাজের রুকন। তাঁর ভাষায়, এ বিষয়ে ইজমা হয়ে গেছে। তারপর তিনি তাদের জবাব দেন, যারা আয়াতটিকে কিয়ামতের দিনের সঙ্গে জুড়েছেন। তাঁর যুক্তি, সেদিন তো দায়িত্ব পালনের জগৎ নয়, যেখানে এমন আদেশ দেওয়া যায় যা না মানলে দুর্ভোগ আর শাস্তি আসে। সেখানে সিজদার দিকে ডাকা হবে মানুষের দুনিয়ার অবস্থা খুলে দেখানোর জন্য।"
          },
          {
            "en": "He continues: whoever used to prostrate for Allah is enabled to prostrate, and whoever prostrated for show, for others, finds his back become a single plate. The scene he describes is that of 68:42 and 68:43: a Day when they are called to prostration and cannot, their eyes downcast and humiliation covering them, though they used to be called to prostrate while they were sound. Ibn Abbas's report in at-Tabari had already joined the two times: they cannot prostrate then because they did not prostrate to Allah in the world.",
            "bn": "তিনি আরও বলেন: যে আল্লাহর জন্য সিজদা করত, তাকে সিজদা করার সামর্থ্য দেওয়া হবে। আর যে অন্যকে দেখানোর জন্য সিজদা করত, তার পিঠ জোড়াহীন পাতের মতো শক্ত হয়ে যাবে। তিনি যে দৃশ্যের কথা বলছেন, তা ৬৮:৪২ ও ৬৮:৪৩ আয়াতের দৃশ্য। সেদিন তাদের সিজদার দিকে ডাকা হবে, তারা পারবে না। তাদের চোখ থাকবে নত, লাঞ্ছনা তাদের ঢেকে ফেলবে। অথচ সুস্থ থাকার সময়ও তাদের সিজদার দিকে ডাকা হতো। তাবারীতে ইবন আব্বাস (রাঃ)-এর বর্ণনা আগেই দুই সময়কে জুড়ে দিয়েছে: সেদিন তারা সিজদা করতে পারবে না, কারণ দুনিয়ায় তারা আল্লাহকে সিজদা করত না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Muqatil Said of Thaqif",
          "bn": "সাকীফ নিয়ে মুকাতিলের বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from Muqatil that the verse came down about Thaqif, who refused the prayer, and that in Muqatil's account they objected to bending as a disgrace for them. Al-Qurtubi gives it without a chain. Muqatil's account then carries words of the Prophet ﷺ about bowing and prostration. They are not confirmed in any hadith collection read for this article and carry no grading here, so they are mentioned and not quoted, and nothing in this article rests on them.",
            "bn": "কুরতুবী মুকাতিল থেকে বর্ণনা করেন যে আয়াতটি নাজিল হয়েছিল সাকীফ গোত্রকে নিয়ে, যারা নামাজ পড়তে অস্বীকার করেছিল। মুকাতিলের বর্ণনায়, তারা আপত্তি তুলেছিল যে ঝুঁকে পড়া তাদের জন্য অপমানের। কুরতুবী এটি কোনো সনদ ছাড়াই আনেন। মুকাতিলের বর্ণনায় এরপর রুকু ও সিজদা প্রসঙ্গে নবী ﷺ-এর কিছু কথাও আছে। এ লেখার জন্য দেখা কোনো হাদীসগ্রন্থে সেগুলোর সমর্থন মেলেনি, এখানে সেগুলোর কোনো মানও নির্ণীত নেই। তাই সেগুলোর শুধু উল্লেখ রইল, উদ্ধৃতি নয়। এ লেখার কোনো কথা সেগুলোর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The report sits beside a question of placement. In his opening to the surah, al-Qurtubi says it is Meccan in the view of al-Hasan, Ikrima, Ata and Jabir, while Ibn Abbas and Qatada excepted one verse from that, this one, which they counted Madinan. He also relays from Ibn Abbas the Hereafter reading above, and leaves the two reports from him as they are. This article treats the Thaqif report as relayed, not established, and reads the verse where it stands in the surah, among the warnings to the deniers.",
            "bn": "এই বর্ণনার পাশে আছে আয়াতের অবস্থান নিয়ে একটি প্রশ্ন। সূরার শুরুতে কুরতুবী বলেন, হাসান, ইকরিমা, আতা ও জাবিরের মতে সূরাটি মাক্কী। তবে ইবন আব্বাস (রাঃ) ও কাতাদা এর থেকে একটি আয়াত আলাদা করেন, এই আয়াতটিই, যা তাঁদের মতে মাদানী। আবার ইবন আব্বাস (রাঃ) থেকেই কুরতুবী ওপরের আখিরাতের ব্যাখ্যাটিও আনেন, আর তাঁর এই দুটি বর্ণনা যেমন আছে তেমনই রেখে দেন। এ লেখা সাকীফের বর্ণনাকে বর্ণিত কথা হিসেবেই দেখে, প্রতিষ্ঠিত সত্য হিসেবে নয়। আয়াতটিকে পড়ে সূরার ভেতরে তার নিজের জায়গায়, অস্বীকারকারীদের প্রতি সতর্কবাণীগুলোর মাঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prostration Made for Show",
          "bn": "লোক দেখানো সিজদার পরিণাম"
        },
        "p": [
          {
            "en": "No commentary read for this verse attaches a sound hadith to it, and this article borrows none to fill the gap. There is, though, a narration whose words describe the scene of 68:42, and it is set here only as background to the Hereafter reading, not as an explanation of 77:48. Al-Bukhari includes it in his Sahih; it is number 4919 in the Dar-us-Salam numbering, and its gist is given below.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি, আর ফাঁক ভরাতে এ লেখাও অন্য জায়গা থেকে হাদীস ধার করছে না। তবে একটি বর্ণনা আছে, যার ভাষা ৬৮:৪২ আয়াতের দৃশ্যের কথা বলে। এখানে তা আনা হলো কেবল আখিরাতের ব্যাখ্যাটির পটভূমি হিসেবে, ৭৭:৪৮ আয়াতের ব্যাখ্যা হিসেবে নয়। ইমাম বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। দারুস সালামের ক্রমে এটি ৪৯১৯ নম্বর হাদীস, আর নিচে তার সারকথা দেওয়া হলো।"
          },
          {
            "en": "In it Abu Sa'id (RA) says he heard the Prophet ﷺ speak of every believing man and woman prostrating to our Lord, and of those left behind, who had prostrated in this world to be seen and well spoken of, and whose backs turn rigid when they try. The reflection on 68:43 gives the published wording. Ibn al-Arabi's phrase in al-Qurtubi, a back become a single plate, uses the hadith's own Arabic words, tabaqan wahidan.",
            "bn": "এতে আবু সাঈদ (রাঃ) জানান, তিনি নবী ﷺ-কে বলতে শুনেছেন সব মুমিন পুরুষ ও নারীর কথা, যারা আমাদের রবকে সিজদা করবে। আর বলতে শুনেছেন তাদের কথা, যারা পেছনে পড়ে থাকবে। দুনিয়ায় তারা সিজদা করত লোক দেখানো আর সুনামের জন্য, সেখানে সিজদা করতে গেলে তাদের পিঠ শক্ত হয়ে যাবে। হাদীসটির পুরো ভাষ্য আছে ৬৮:৪৩ আয়াতের তাদাব্বুরে। কুরতুবীতে ইবনুল আরাবী পিঠ এক পাত হয়ে যাওয়ার যে কথা বলেন, তাতে তিনি এই হাদীসেরই আরবি শব্দ ব্যবহার করেছেন: তাবাকান ওয়াহিদা।"
          },
          {
            "en": "The narration's own focus falls on people who did prostrate in the world, but for show and for reputation. That turns this passage's warning inward. The deniers of 77:48 refused to bow when they were told to; the narration warns that a prostration made for an audience can also fail on that Day. So for a reader who does pray, the verse leaves a second question beside the first: not only whether I bow, but for whom.",
            "bn": "বর্ণনাটির নজর তাদের দিকে, যারা দুনিয়ায় সিজদা ঠিকই করত, তবে লোক দেখানো আর সুনামের জন্য। এতে এই আয়াতগুলোর সতর্কবাণী নিজের দিকে ফিরে আসে। ৭৭:৪৮-এর অস্বীকারকারীরা রুকুর ডাক পেয়েও রুকু করেনি। আর হাদীসটি সতর্ক করে, মানুষকে দেখানোর জন্য করা সিজদাও সেদিন কাজে না-ও আসতে পারে। তাই যিনি নামাজ পড়েন, আয়াতটি তাঁর সামনেও প্রথম প্রশ্নের পাশে আরেকটি প্রশ্ন রেখে যায়: আমি নত হই কি না, শুধু তা-ই নয়, কার জন্য নত হই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boy Tells Malik to Bow",
          "bn": "বালকের কথায় মালিকের রুকু"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays an anecdote, introduced with it is mentioned and given with no chain. Malik entered the mosque after the afternoon prayer. He did not hold that one should pray at that hour, so he sat down without praying. A boy said to him: Shaykh, stand and bow. He stood up and prayed, and did not argue with the boy from the view he held. When he was asked about it, he said: I feared I would be among those who, when told to bow, do not bow.",
            "bn": "কুরতুবী একটি ঘটনা আনেন 'উল্লেখ আছে' বলে, কোনো সনদ ছাড়া। ইমাম মালিক আসরের নামাজের পর মসজিদে ঢুকলেন। ওই সময়ে নামাজ পড়ার পক্ষে তিনি ছিলেন না, তাই নামাজ না পড়েই বসে পড়লেন। এক বালক তাঁকে বলল: শায়খ, উঠুন, রুকু করুন। তিনি উঠে নামাজ পড়লেন, নিজের মত দিয়ে বালকের সঙ্গে তর্ক করলেন না। পরে এ নিয়ে জিজ্ঞেস করা হলে বললেন: ভয় হলো, আমি না আবার তাদের দলে পড়ে যাই, যাদের রুকু করতে বলা হলে রুকু করে না।"
          },
          {
            "en": "The story is worth keeping because Malik was not refusing anything out of pride. He had a reason, held as a matter of scholarship, and he set it aside for the moment rather than answer the word irka'u with a no. Read that way, the verse reaches past the deniers it describes to anyone with a ready argument for not bending. Qatada's line under the verse, in at-Tabari, points the same way more briefly: hold to bowing well, for the prayer has a standing with Allah.",
            "bn": "ঘটনাটি মনে রাখার মতো, কারণ মালিক অহংকার থেকে কিছু অস্বীকার করছিলেন না। তাঁর কারণ ছিল, আর তা ছিল ইলমের ভিত্তিতে নেওয়া মত। তবু ইরকাঊ শব্দের জবাবে 'না' বলার বদলে সে মুহূর্তে তিনি মতটি পাশে সরিয়ে রাখলেন। এভাবে পড়লে আয়াতটি তার বর্ণিত অস্বীকারকারীদের ছাড়িয়ে পৌঁছে যায় এমন যে কারও কাছে, যার হাতে নত না হওয়ার পক্ষে যুক্তি তৈরি থাকে। তাবারীতে আয়াতটির নিচে কাতাদার কথাও আরও সংক্ষেপে একই দিকে ইশারা করে: সুন্দর করে রুকু করাকে আঁকড়ে ধরো, কারণ আল্লাহর কাছে নামাজের বিশেষ মর্যাদা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tenth Woe, the Last Question",
          "bn": "দশম দুর্ভোগ, শেষ প্রশ্ন"
        },
        "p": [
          {
            "en": "Then 77:49: woe that day to the deniers. It is the tenth time the line sounds in this surah, which first gave it at 77:15, and it is the last. Ibn Kathir passes straight from the refusal to the refrain: they refuse the prayer and turn from it in arrogance, and thus, he writes, Allah says: woe that day to the deniers. In this verse the woe does not follow a denial spoken in words. It follows a back that would not bend.",
            "bn": "এরপর ৭৭:৪৯: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। এ সূরায় কথাটি এ নিয়ে দশমবার এল। প্রথম এসেছিল ৭৭:১৫ আয়াতে, আর এখানেই শেষবার। ইবন কাসীর অস্বীকার থেকে সোজা ধুয়ায় চলে যান: তারা নামাজ ফিরিয়ে দেয়, অহংকারে মুখ ঘুরিয়ে নেয়, আর তাই, তিনি লেখেন, আল্লাহ বলেন: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। এ আয়াতে দুর্ভোগ মুখে উচ্চারিত কোনো অস্বীকারের পরে আসে না। আসে এমন এক পিঠের পরে, যা বাঁকতে রাজি হয়নি।"
          },
          {
            "en": "Then the surah closes with a question, 77:50: in what speech after it will they believe? Ibn Kathir explains: if they do not believe in this Qur'an, then what talk will they believe in? He sets beside it 45:6, which asks in what speech after Allah and His signs they will believe. The same closing words, fa-bi-ayyi hadithin ba'dahu yu'minun, also end 7:185, after a call to look into the dominion of the heavens and the earth, and the thought that their term may already have drawn near.",
            "bn": "তারপর সূরা শেষ হয় একটি প্রশ্নে, ৭৭:৫০: এরপর আর কোন কথায় তারা ঈমান আনবে? ইবন কাসীর ব্যাখ্যা করেন: তারা যদি এই কুরআনে ঈমান না আনে, তবে আর কোন কথায় আনবে? এর পাশে তিনি রাখেন ৪৫:৬, যেখানে প্রশ্ন: আল্লাহ ও তাঁর আয়াতের পর আর কোন কথায় তারা ঈমান আনবে? হুবহু একই শেষ শব্দগুলো, ফাবিআইয়ি হাদীসিম বা'দাহূ ইউ'মিনূন, ৭:১৮৫ আয়াতেরও সমাপ্তি। সেখানে আগে আছে আসমান ও জমিনের রাজত্বের দিকে তাকানোর আহ্বান, আর এই ভাবনা যে তাদের নির্ধারিত সময় হয়তো ঘনিয়ে এসেছে।"
          },
          {
            "en": "The people described here are described as the text describes them: the deniers of this surah, on the Day it portrays. The verse licenses nothing against any living person or community, and gives no one the right to point at a neighbour who misses a prayer and place him among them. Its question is turned on the reader. Malik heard it in a boy's voice and stood up. The call to bow still comes five times a day, and the verse asks what my back does when it hears it.",
            "bn": "এখানে যাদের কথা বলা হয়েছে, তাদের বর্ণনা ঠিক ততটুকুই, যতটুকু আয়াত দেয়: এ সূরার অস্বীকারকারীরা, সূরা যে দিনের ছবি আঁকে সেই দিনে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো অনুমতি দেয় না। নামাজ ছুটে যাওয়া কোনো প্রতিবেশীর দিকে আঙুল তুলে তাকে তাদের দলে ফেলার অধিকারও কাউকে দেয় না। এর প্রশ্নটা পাঠকের নিজের দিকে ফেরানো। মালিক তা শুনেছিলেন এক বালকের কণ্ঠে, আর উঠে দাঁড়িয়েছিলেন। রুকুর ডাক আজও দিনে পাঁচবার আসে। আয়াত জানতে চায়, সে ডাক শুনে আমার পিঠ কী করে।"
          }
        ]
      }
    ]
  },
  "77:50": {
    "sections": [
      {
        "h": {
          "en": "Four Words to Close a Surah",
          "bn": "চার শব্দে সূরার সমাপ্তি"
        },
        "p": [
          {
            "en": "Fa-bi-ayyi hadithin ba'dahu yu'minun: then in what speech after it will they believe? These four Arabic words are the last of Surat al-Mursalat. The verse comes straight after 77:49, the tenth and final sounding of the refrain, woe that Day to the deniers, and two verses after 77:48, where the deniers are told to bow and do not. The refrain is not explained again here, and 77:48 has its own article. What this verse adds is a change of mode. After a long run of oaths, scenes and warnings, the surah stops describing and asks.",
            "bn": "ফাবিআইয়ি হাদীসিম বা'দাহূ ইউ'মিনূন: তাহলে এরপর আর কোন কথায় তারা ঈমান আনবে? আরবিতে চারটি শব্দ, আর এগুলোই সূরা মুরসালাতের শেষ শব্দ। আয়াতটি আসে ঠিক ৭৭:৪৯-এর পরে, যেখানে ধুয়াটি দশম ও শেষবারের মতো বাজে: সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য। তার দুই আয়াত আগে ৭৭:৪৮, যেখানে অস্বীকারকারীদের রুকু করতে বলা হয়, আর তারা করে না। ধুয়াটির ব্যাখ্যা এখানে আবার করা হবে না, আর ৭৭:৪৮-এর আলাদা প্রবন্ধ আছে। এ আয়াত নতুন যা আনে তা হলো ধরনের বদল। শপথ, দৃশ্য আর সতর্কবাণীর দীর্ঘ ধারার পর সূরাটি বর্ণনা থামিয়ে প্রশ্ন করে।"
          },
          {
            "en": "Look at the shape of the question before the commentators speak. The fa at its front ties it to everything before: given all that has been said, then. Bi-ayyi hadithin asks which speech, without naming a single candidate, and leaves the listener to look for one. Ba'dahu, after it, carries a pronoun whose noun the verse does not state. Yu'minun, they believe, is an imperfect verb, so the question looks ahead to what they will do, not only back at what they did. No answer follows, because the surah ends here.",
            "bn": "তাফসীরকারদের কথায় যাওয়ার আগে প্রশ্নটার গড়নটা দেখা যাক। শুরুর ফা অক্ষরটি একে আগের সব কথার সঙ্গে বেঁধে দেয়, যেন বলা হচ্ছে: এত কিছু বলার পর তাহলে? বিআইয়ি হাদীসিন জানতে চায়, কোন কথায়, অথচ কোনো একটি বিকল্পের নামও নেয় না। খোঁজার ভার শ্রোতার উপর ছেড়ে দেয়। বা'দাহূ মানে তার পরে, এতে একটি সর্বনাম আছে, কিন্তু সর্বনামটি কাকে বোঝায় আয়াত তা নিজে বলে না। ইউ'মিনূন ক্রিয়াটি এমন রূপে এসেছে যা এখন আর সামনে দুটোই বোঝায়। তাই প্রশ্নটা শুধু পেছনে তাকায় না, সামনেও তাকায়: এরপর তারা কী করবে। কোনো উত্তর আসে না, কারণ সূরা এখানেই শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Behind Ba'dahu",
          "bn": "বা'দাহূর পেছনের কিতাব"
        },
        "p": [
          {
            "en": "Every commentary fetched for this verse supplies the missing noun in the same way: the pronoun points to the Qur'an. Al-Baghawi says it in the fewest words: after it, meaning after the Qur'an, they believe, if they did not believe in it. Ibn Kathir puts the same sense as a condition: if they do not believe in this Qur'an, then in what speech will they believe? At-Tabari's paraphrase reads after this Qur'an, and al-Muyassar and Ma'arif al-Qur'an say the same. On what the pronoun refers to, there is no disagreement among them.",
            "bn": "এ আয়াতের জন্য যত তাফসীর আনা হয়েছে, সবগুলো উহ্য বিশেষ্যটা একইভাবে পূরণ করে: সর্বনামটি কুরআনকে বোঝায়। বাগাভী বলেন সবচেয়ে কম কথায়: তার পরে মানে কুরআনের পরে, যদি তারা কুরআনে ঈমান না আনে। ইবন কাসীর একই অর্থ বলেন শর্তের আকারে: তারা যদি এই কুরআনে ঈমান না আনে, তবে আর কোন কথায় আনবে? তাবারীর ব্যাখ্যায়ও আছে, এই কুরআনের পরে। মুয়াসসার আর মাআরিফুল কুরআনও একই কথা বলে। সর্বনামটি কাকে বোঝায়, এ নিয়ে তাঁদের মধ্যে কোনো মতভেদ নেই।"
          },
          {
            "en": "Where they differ is in what they say about that Book, and each gives a different reason it should have been enough. Al-Qurtubi calls the Qur'an al-mu'jiz, the miracle, and the proof of the Messenger's truthfulness ﷺ: if they will not accept that as true, what will they accept? Al-Muyassar describes it as the Book that makes everything clear, plain in its wisdom, its rulings and its reports, and inimitable in its words and its meanings. Ma'arif calls it the last Book of Allah, lucid in its message and convincing in its arguments, and reads the question as an expression of disappointment in them.",
            "bn": "পার্থক্য দেখা যায় সেই কিতাবের পরিচয় দেওয়ায়। কেন এটুকুই যথেষ্ট হওয়ার কথা ছিল, প্রত্যেকে তার আলাদা কারণ দেখান। কুরতুবী কুরআনকে বলেন আল-মু'জিয, অর্থাৎ মুজিযা, আর রাসূল ﷺ-এর সত্যবাদিতার প্রমাণ। এটাকেই যদি তারা সত্য বলে না মানে, তবে আর কী মানবে? মুয়াসসারের বর্ণনায় এটি সেই কিতাব, যা সব কিছু খুলে বলে। এর হিকমত, এর বিধান আর এর খবর সবই স্পষ্ট, আর শব্দে ও অর্থে এর মতো কিছু আনা অসম্ভব। মাআরিফুল কুরআন একে বলে আল্লাহর শেষ কিতাব, যার বার্তা প্রাঞ্জল আর যুক্তি অকাট্য। তার মতে প্রশ্নটি তাদের ব্যাপারে হতাশারই প্রকাশ।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hadith Is Taken to Mean",
          "bn": "হাদীস শব্দের নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The noun in the question is hadith, speech or a report, and the commentators gloss it in slightly different directions. Ibn Kathir's Arabic turns it into kalam: in what words will they believe? Al-Muyassar doubles it as kitab wa kalam, what book and what speech, which keeps a comparison between scriptures in view. Al-Qurtubi widens it to shay', anything at all: then in what thing will they find the truth? At-Tabari keeps the noun as it is and explains only the verb, glossing yu'minun as tusaddiqun: they believe, in the sense of accepting a thing as true.",
            "bn": "প্রশ্নের বিশেষ্যটি হাদীস, অর্থাৎ কথা বা খবর। তাফসীরকারেরা একে একটু ভিন্ন ভিন্ন দিকে ব্যাখ্যা করেন। ইবন কাসীর আরবিতে একে বলেন কালাম: কোন বাণীতে তারা ঈমান আনবে? মুয়াসসার একে দুটি শব্দে বলে, কিতাব ওয়া কালাম, কোন কিতাব আর কোন বাণী। এতে আসমানি কিতাবগুলোর তুলনার দিকটা চোখে থাকে। কুরতুবী একে আরও বড় করে বলেন শাই', যে কোনো জিনিস: তাহলে আর কিসে তারা সত্য খুঁজে পাবে? তাবারী বিশেষ্যটি যেমন আছে তেমনই রাখেন, ব্যাখ্যা করেন শুধু ক্রিয়াটি। তাঁর মতে ইউ'মিনূন মানে তুসাদ্দিকূন, অর্থাৎ কোনো কিছুকে সত্য বলে মেনে নেওয়া।"
          },
          {
            "en": "The word has a history inside the Qur'an itself. In 39:23 Allah calls what He sent down ahsan al-hadith, the best speech, and names it a Book. In 52:34 the deniers are challenged to bring a hadith like it, if they are truthful. Read beside those two verses, this question sets the same word on both sides of a comparison: this hadith, which no one has matched, against any other hadith they might choose instead. The verse lists no rivals. It leaves the field empty and lets the listener notice that it is empty.",
            "bn": "শব্দটির একটা ইতিহাস কুরআনের ভেতরেই আছে। ৩৯:২৩ আয়াতে আল্লাহ তাঁর নাযিল করা বাণীকে বলেছেন আহসানুল হাদীস, সর্বোত্তম কথা, আর একে কিতাব বলে পরিচয় দিয়েছেন। ৫২:৩৪ আয়াতে অস্বীকারকারীদের চ্যালেঞ্জ দেওয়া হয়েছে: সত্যবাদী হলে এর মতো একটি হাদীস নিয়ে আসুক। এই দুই আয়াতের পাশে রেখে পড়লে দেখা যায়, আমাদের আয়াতের প্রশ্নে একই শব্দ তুলনার দুই পাল্লায় বসে আছে। এক পাল্লায় এই হাদীস, যার সমান কেউ আনতে পারেনি। অন্য পাল্লায় তারা এর বদলে যা-ই বেছে নিক। আয়াত কোনো প্রতিদ্বন্দ্বীর নাম নেয় না। মাঠটা ফাঁকা রেখে দেয়, আর শ্রোতা নিজেই টের পায় যে মাঠে কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari's Argument From the Unseen",
          "bn": "অদেখা খবর নিয়ে তাবারীর যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari's comment is the longest fetched for this verse, and it turns the question into an argument. He paraphrases the verse as an address to the deniers themselves: in what speech after this Qur'an will you believe, O people, you who denied it despite the clarity of its proof and the soundness of its evidences that it is the truth from Allah? Two phrases carry the weight: wuduh burhanihi, the clarity of its proof, and sihhat dala'ilihi, the soundness of its evidences. The fault he names is denial in the face of evidence, not a lack of evidence.",
            "bn": "এ আয়াতের যত তাফসীর আনা হয়েছে, তার মধ্যে তাবারীর আলোচনাই সবচেয়ে দীর্ঘ। প্রশ্নটাকে যুক্তিতে রূপ দেন তিনিই। আয়াতের ব্যাখ্যা তিনি করেন অস্বীকারকারীদের সরাসরি সম্বোধন করে: হে লোকেরা, এই কুরআনের পরে আর কোন কথায় তোমরা ঈমান আনবে? অথচ এর প্রমাণ স্পষ্ট, এর দলিল নির্ভুল যে এটি আল্লাহর কাছ থেকে আসা সত্য, তবু তোমরা একে মিথ্যা বলেছ। দুটি কথার উপর ভার: উদূহু বুরহানিহী, এর প্রমাণের স্পষ্টতা, আর সিহ্হাতু দালাইলিহী, এর দলিলের বিশুদ্ধতা। তিনি যে দোষ ধরেন তা প্রমাণের অভাব নয়। প্রমাণ সামনে থাকতেও অস্বীকার করা।"
          },
          {
            "en": "Then he explains why the question has no answer. Allah, he says, was telling them that if they did not accept as true the reports He gave them in this Qur'an, despite the soundness of its arguments, they could never acknowledge the truth of any report about something they had not witnessed or seen for themselves. And if they did accept anything hidden from them because a proof stood for it, the same was binding on them in the reports of this Qur'an. He ends the comment with wallahu a'lam, and Allah knows best.",
            "bn": "এরপর তিনি দেখান, প্রশ্নটার কোনো উত্তর কেন নেই। তাঁর ভাষায়, আল্লাহ তাদের জানিয়ে দিচ্ছিলেন: এই কুরআনে যে খবরগুলো তিনি দিয়েছেন, তার দলিল নির্ভুল হওয়া সত্ত্বেও তারা যদি সেগুলোকে সত্য বলে না মানে, তবে যা তারা নিজের চোখে দেখেনি, প্রত্যক্ষ করেনি, এমন কোনো বিষয়ের কোনো খবরই তারা সত্য বলে স্বীকার করতে পারবে না। আর অদেখা কোনো কিছুকে যদি তারা মেনে নেয়, কারণ তার পক্ষে প্রমাণ দাঁড়িয়েছে, তবে কুরআনের খবরের বেলাতেও একই কথা তাদের উপর বর্তায়। আলোচনাটি তিনি শেষ করেন ওয়াল্লাহু আ'লাম বলে, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The force of this is that it does not ask the deniers to lower their standard. It asks them to keep one standard. An ordinary illustration, ours and not his: a great deal of what anyone holds true rests on reports of things never seen, places never visited, events before one's birth, people one will never meet. At-Tabari's point is that such acceptance rests on some proof, and the Qur'an's reports come with proofs of their own. To refuse them while accepting the rest is not caution. It is two measures, and the question shows that plainly.",
            "bn": "এ যুক্তির জোর এখানে যে, এটি অস্বীকারকারীদের মানদণ্ড নামাতে বলে না। বলে একটাই মানদণ্ড রাখতে। একটা সাধারণ উদাহরণ নেওয়া যাক, যা আমাদের, তাঁর নয়। যে কেউ যা সত্য বলে জানে, তার অনেকখানিই না-দেখা জিনিসের খবরের উপর দাঁড়িয়ে: যে দেশে কখনো যাওয়া হয়নি, জন্মের আগের ঘটনা, এমন মানুষ যাদের সঙ্গে কোনো দিন দেখা হবে না। তাবারীর কথা হলো, এভাবে মেনে নেওয়ার পেছনে কোনো না কোনো প্রমাণ থাকে, আর কুরআনের খবরের সঙ্গে তার নিজের প্রমাণ আছে। বাকি সব মেনে কেবল এগুলো ফিরিয়ে দেওয়া সতর্কতা নয়। এ হলো দুই রকম মাপ, আর প্রশ্নটি তা খোলাখুলি দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Past the Light, Only Darkness",
          "bn": "আলোর ওপারে শুধু অন্ধকার"
        },
        "p": [
          {
            "en": "As-Sa'di answers the question by testing the alternatives it leaves open. Will they believe, he asks, in al-batil, falsehood, which is just what its name says, a thing on which not even a doubtful argument can stand, let alone a proof? Or in the speech of every lying polytheist, every fabricator speaking plain falsehood? His answer is that nothing lies beyond the Qur'an but these. After the clear light there is only the depths of darkness, and after the truth whose truthfulness evidence and proofs have established, there is only open lying and plain falsehood.",
            "bn": "সা'দী প্রশ্নটার জবাব দেন, প্রশ্ন যে বিকল্পগুলো খোলা রাখে সেগুলো যাচাই করে। তিনি জানতে চান, তারা কি ঈমান আনবে বাতিলে, যা নামেই অসার, যার পক্ষে প্রমাণ তো দূরের কথা, একটা সংশয়ও দাঁড়াতে পারে না? নাকি প্রত্যেক মিথ্যাবাদী মুশরিকের কথায়, যে খোলাখুলি বানোয়াট কথা বলে? তাঁর উত্তর, কুরআনের পরে এগুলো ছাড়া আর কিছু নেই। উজ্জ্বল আলোর পরে আছে কেবল ঘন অন্ধকার। যে সত্যের সত্যতা দলিল-প্রমাণে প্রতিষ্ঠিত, তার পরে আছে কেবল নির্জলা মিথ্যা আর স্পষ্ট অপবাদ।"
          },
          {
            "en": "He adds that such falsehood suits only those who match it. Then he speaks in the language of grief: ruin to them, how blind they are; alas for them, how great their loss and their wretchedness. And he closes his commentary on the surah by asking Allah for pardon and wellbeing, al-'afw wa-l-'afiya, in the plural: we ask. That last line matters for how the verse is read. A commentator who has just described the deniers' blindness does not stand above it. He turns at once to ask protection, for himself and his readers alike.",
            "bn": "তিনি যোগ করেন, এমন মিথ্যা মানায় শুধু তাদেরকেই, যারা এর উপযুক্ত। তারপর তাঁর কথায় আক্ষেপ ঝরে পড়ে: ধ্বংস তাদের জন্য, কী অন্ধ তারা! আফসোস তাদের জন্য, কী বিরাট তাদের ক্ষতি, কী গভীর তাদের দুর্ভাগ্য! সূরার তাফসীর তিনি শেষ করেন আল্লাহর কাছে ক্ষমা ও নিরাপত্তা চেয়ে, আল-আফওয়া ওয়াল-আফিয়া। চাওয়াটা বহুবচনে: আমরা চাই। আয়াতটি কীভাবে পড়া হবে, তার জন্য এই শেষ লাইনটা গুরুত্বপূর্ণ। যে তাফসীরকার এইমাত্র অস্বীকারকারীদের অন্ধত্বের বর্ণনা দিলেন, তিনি নিজেকে তার ঊর্ধ্বে রাখেন না। সঙ্গে সঙ্গে নিজের আর পাঠকের জন্য আশ্রয় চান।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Woes, Then the Question",
          "bn": "দশ দুর্ভোগের পরে প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi uses this last verse to look back over the whole surah. The refrain, woe that Day to the deniers, was repeated, he says, to repeat the warning and the threat. Then he records a second view, introduced with it was said: that it is not repetition at all, because each time something different is meant. It is as if one thing were mentioned, then woe to whoever denies this, then another thing, and woe to whoever denies this, and so on to the end. His fuller account, on 77:19, is set out in the article on 77:16.",
            "bn": "এই শেষ আয়াতে এসে কুরতুবী গোটা সূরার দিকে ফিরে তাকান। তিনি বলেন, ধুয়াটি, সেদিন দুর্ভোগ অস্বীকারকারীদের জন্য, বারবার এসেছে ভয় দেখানো আর হুঁশিয়ারি বারবার দেওয়ার জন্য। তারপর 'বলা হয়েছে' দিয়ে আরেকটি মত আনেন: এটা আসলে পুনরাবৃত্তিই নয়, কারণ প্রতিবার আলাদা জিনিস উদ্দেশ্য। যেন একটা বিষয় উল্লেখ করে বলা হলো, যে এটা অস্বীকার করে তার জন্য দুর্ভোগ। তারপর আরেকটা বিষয়, আবার, যে এটা অস্বীকার করে তার জন্য দুর্ভোগ। এভাবে শেষ পর্যন্ত। ৭৭:১৯ আয়াতে তাঁর বিস্তারিত ব্যাখ্যা ৭৭:১৬-এর প্রবন্ধে আছে।"
          },
          {
            "en": "Read the second way, the ten woes are ten separate charges, each fastened to what had just been described, and this verse follows the last of them with a single question. Ibn Kathir sets 45:6 beside it, and the same closing words also end 7:185; the article on 77:48 already places those verses together, so this one only points to them. Al-Qurtubi and Ibn Kathir both close their commentary on the surah here, with praise of Allah. The last thing al-Mursalat leaves in the ear is not a woe but a question about faith.",
            "bn": "দ্বিতীয় মতে পড়লে দশটি দুর্ভোগ দশটি আলাদা অভিযোগ, প্রতিটি জুড়ে আছে ঠিক আগে বর্ণিত বিষয়ের সঙ্গে। আর শেষটির পরে এ আয়াত আনে একটিমাত্র প্রশ্ন। ইবন কাসীর এর পাশে রাখেন ৪৫:৬। হুবহু একই শেষ শব্দগুলো দিয়ে শেষ হয় ৭:১৮৫ আয়াতও। এই আয়াতগুলোকে একসঙ্গে রাখার কাজ ৭৭:৪৮-এর প্রবন্ধ আগেই করেছে, তাই এখানে শুধু সেদিকে ইশারা করা হলো। কুরতুবী ও ইবন কাসীর দুজনেই সূরার তাফসীর এখানে শেষ করেন আল্লাহর প্রশংসা দিয়ে। মুরসালাত কানে শেষ যে কথাটি রেখে যায় তা দুর্ভোগের ঘোষণা নয়, ঈমান নিয়ে একটি প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply at the Verse's End",
          "bn": "আয়াতের শেষে জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir relays one report on this verse, from Ibn Abi Hatim, about what a reciter should say on reaching it. Its chain runs through Isma'il ibn Umayya, who says he heard a Bedouin, left unnamed, relate it from Abu Hurayra (RA). Ibn Kathir notes that the same report came earlier, under Surat al-Qiyama. He gives it no grading. The words it raises to the Prophet ﷺ are not confirmed in his relay in any text read for this article, so they are not quoted or paraphrased here, and nothing in this article rests on them.",
            "bn": "এ আয়াত প্রসঙ্গে ইবন কাসীর একটি বর্ণনা আনেন ইবন আবী হাতিম থেকে। বিষয়: তিলাওয়াতকারী এ আয়াতে পৌঁছে কী বলবে। এর সনদ গেছে ইসমাঈল ইবন উমাইয়ার মাধ্যমে। তিনি বলেন, এক বেদুইনকে তিনি আবু হুরায়রা (রাঃ) থেকে এটি বর্ণনা করতে শুনেছেন, আর সেই বেদুইনের নাম বলা হয়নি। ইবন কাসীর জানান, একই বর্ণনা আগে সূরা কিয়ামাহর তাফসীরেও এসেছে। তিনি এর কোনো মান উল্লেখ করেন না। নবী ﷺ-এর নামে যে কথা এতে আছে, এ প্রবন্ধের জন্য আনা কোনো পাঠে তাঁর বর্ণনা থেকে তা নিশ্চিত হয়নি। তাই সে কথা এখানে উদ্ধৃত করা বা নিজের ভাষায় বলা হলো না, আর এ প্রবন্ধের কিছুই এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Abu Dawud carries a report on the same topic, number 887 in the Dar-us-Salam numbering, covering the endings of at-Tin, al-Qiyama and this surah. It comes through the same Isma'il and the same unnamed Bedouin, and Isma'il adds that he went back to the man to check his memory of it. The text consulted shows no grading from Abu Dawud, and the report is mentioned here, not quoted. No commentary read for this verse attaches a sound hadith to it, and this article borrows none to fill the gap.",
            "bn": "একই বিষয়ে আবু দাউদেও একটি বর্ণনা আছে, দারুস সালামের নম্বর অনুযায়ী ৮৮৭। তাতে সূরা তীন, সূরা কিয়ামাহ আর এই সূরার শেষ নিয়ে কথা আছে। এটিও এসেছে সেই ইসমাঈল আর সেই নামহীন বেদুইনের মাধ্যমে। ইসমাঈল জানান, লোকটির মনে ঠিকঠাক আছে কি না যাচাই করতে তিনি আবার তার কাছে গিয়েছিলেন। যে পাঠটি দেখা হয়েছে, তাতে আবু দাউদের দেওয়া কোনো মান নেই। তাই বর্ণনাটির কেবল উল্লেখ করা হলো, উদ্ধৃত করা হলো না। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। শূন্যস্থান ভরাতে এ প্রবন্ধও বাইরে থেকে কোনো হাদীস ধার করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an refers to a narration on this reply without naming its source, and then states a rule: the reply is to be said outside the prayer or in voluntary prayer, and avoided in the obligatory and Sunnah prayers. It adds that the narrations are clear on this point. None of the texts read for this article shows that ruling, so it is reported here as Ma'arif's statement and left there. What can be said without any narration is simpler: the verse itself asks a question, and a question is put in order to be answered.",
            "bn": "মাআরিফুল কুরআন এই জবাব নিয়ে একটি বর্ণনার কথা বলে, তবে উৎসের নাম দেয় না। তারপর একটি বিধান জানায়: জবাবটি বলতে হবে নামাজের বাইরে, অথবা নফল নামাজে। ফরজ ও সুন্নত নামাজে তা থেকে বিরত থাকতে হবে। সঙ্গে বলে, এ বিষয়ে বর্ণনাগুলো স্পষ্ট। এ প্রবন্ধের জন্য আনা কোনো পাঠে এই বিধান পাওয়া যায়নি। তাই একে মাআরিফুল কুরআনের বক্তব্য হিসেবেই জানানো হলো, এর বেশি কিছু নয়। কোনো বর্ণনা ছাড়াই যা বলা যায় তা আরও সহজ: আয়াত নিজেই একটি প্রশ্ন করে, আর প্রশ্ন করা হয় উত্তর পাওয়ার জন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering in the Day's Work",
          "bn": "দিনের কাজে প্রশ্নের উত্তর"
        },
        "p": [
          {
            "en": "The people asked about in this verse are the deniers of this surah, those who heard the Qur'an, refused it, and would not bow when they were told to. The verse describes them as the text describes them and licenses nothing against any living person or community. It gives no one the right to single out a neighbour, a colleague or a people and declare that nothing will ever reach them. At-Tabari's argument, after all, is addressed to people who can still weigh it; an argument is offered to those who might yet be persuaded.",
            "bn": "এ আয়াতে যাদের নিয়ে প্রশ্ন, তারা এই সূরার অস্বীকারকারীরা। তারা কুরআন শুনেছে, ফিরিয়ে দিয়েছে, আর রুকু করতে বলা হলে রুকু করেনি। আয়াত তাদের বর্ণনা দেয় ঠিক ততটুকু, যতটুকু পাঠ নিজে দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো অনুমতি দেয় না। কোনো প্রতিবেশী, সহকর্মী বা কোনো জাতিকে আলাদা করে দাগিয়ে দেওয়ার, তাদের কাছে আর কিছুই পৌঁছাবে না বলে রায় দেওয়ার অধিকারও কাউকে দেয় না। তাবারীর যুক্তিও তো তাদের উদ্দেশে, যারা এখনো তা ওজন করে দেখতে পারে। যুক্তি দেওয়া হয় তাকেই, যে হয়তো এখনো মেনে নেবে।"
          },
          {
            "en": "For a reader who already believes, the question still has work to do. Al-Muyassar's description, a Book plain in its rulings and its reports, can be turned into a test: which of its rulings do I follow, and which of its reports shape what I expect of tomorrow? As-Sa'di's line, that past the clear light there is only darkness, also measures the hours: time given to other speech is time not given to this one. The surah ends asking in what speech, after this, they will believe. The honest answer is given in the reader's day.",
            "bn": "যে পাঠক আগে থেকেই বিশ্বাসী, তার জন্যও প্রশ্নটার কাজ শেষ হয়ে যায়নি। মুয়াসসারের বর্ণনা, এমন কিতাব যার বিধান ও খবর স্পষ্ট, একে একটা পরীক্ষায় বদলে নেওয়া যায়। এর কোন বিধান আমি মেনে চলি? এর কোন খবর আগামী দিন নিয়ে আমার প্রত্যাশা গড়ে দেয়? সা'দীর কথা, উজ্জ্বল আলোর ওপারে শুধু অন্ধকার, দিনের ঘণ্টাগুলোও মেপে দেয়। অন্য কথায় যে সময় দিই, সে সময় এই কথা পায় না। সূরা শেষ হয় এই প্রশ্নে: এরপর আর কোন কথায় তারা ঈমান আনবে? সৎ উত্তরটা দেওয়া হয় পাঠকের নিজের দিনযাপনে।"
          }
        ]
      }
    ]
  }
});
