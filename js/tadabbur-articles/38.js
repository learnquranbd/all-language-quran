/**
 * Tadabbur long-form articles — surah 38.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "38:1": {
    "sections": [
      {
        "h": {
          "en": "A Letter, Then a Sworn Book",
          "bn": "একটি হরফ, তারপর কিতাবের কসম"
        },
        "p": [
          {
            "en": "The surah opens with four Arabic words: Sad, a single letter; wa-l-Qur'ani, and by the Qur'an; and dhi dh-dhikr, possessing the dhikr. Al-Qurtubi notes that the surah is Makkan by the word of all, and that the waw here is the waw of oath. Allah swore by the Qur'an, he says, to draw attention to the greatness of its worth, for in it is the clarification of everything, a healing for what is in the breasts, and a miracle of the Prophet ﷺ. The verse then ends before saying what is sworn to, and the commentators discuss that silence.",
            "bn": "সূরাটি খোলে চারটি আরবি শব্দে: স্বাদ, একটিমাত্র হরফ; ওয়াল কুরআন, কুরআনের কসম; আর যিয-যিকর, জিকিরের অধিকারী। কুরতুবী জানান, সবার মতেই সূরাটি মাক্কী, আর এখানকার ওয়াও হলো কসমের ওয়াও। তাঁর মতে আল্লাহ কুরআনের কসম খেয়েছেন এর মর্যাদা কত বড়, সেদিকে মনোযোগ টানতে। কারণ এতে আছে সব কিছুর বিবরণ, অন্তরের রোগের শিফা, আর নবী ﷺ-এর মুজিযা। কসম খেয়ে কোন কথাটি বলা হচ্ছে, তা আসার আগেই আয়াত থেমে যায়। এই নীরবতা নিয়ে মুফাসসিররা আলোচনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Answers to One Letter",
          "bn": "এক হরফের পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the people of interpretation differed over Sad, and he gives five positions with their chains. Al-Hasan al-Basri took it from musadat, facing or confronting, and read it as a command. As-Suddi said it is one of the letters. Ibn 'Abbas (RA), through 'Ali ibn Abi Talha, said it is an oath Allah swore, and one of His names. Qatada said it is one of the names of the Qur'an, by which Allah swore. Ad-Dahhak said it means: Allah has spoken truly.",
            "bn": "তাবারী শুরুতেই বলেন, স্বাদ নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। তারপর সনদসহ পাঁচটি মত আনেন। হাসান বসরী একে মুসাদাত থেকে নিয়েছেন, যার মানে মুখোমুখি হওয়া, আর পড়েছেন আদেশ হিসেবে। সুদ্দী বলেন, এটি হরফগুলোর একটি। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, এটি আল্লাহর একটি কসম, আর তাঁর নামগুলোরও একটি। কাতাদা বলেন, এটি কুরআনের একটি নাম, যার কসম আল্লাহ খেয়েছেন। দাহহাকের মতে এর অর্থ: আল্লাহ সত্য বলেছেন।"
          },
          {
            "en": "Al-Baghawi adds two more. It may be the name of the surah, as with the other letters that open surahs. And Muhammad ibn Ka'b al-Qurazi said Sad is the key to the name as-Samad and to Sadiq al-wa'd, true to His promise. Al-Baghawi also relays from Ibn 'Abbas, as a report, that it means Muhammad ﷺ has spoken truly. Al-Qurtubi gives Mujahid's view that it is simply the opening of the surah, and a view that it belongs to what Allah has kept to His own knowledge.",
            "bn": "বাগাভী আরও দুটি মত যোগ করেন। এটি হতে পারে সূরার নাম, সূরার শুরুর অন্য হরফগুলোর মতোই। আর মুহাম্মাদ ইবন কা'ব কুরাযী বলেন, স্বাদ হলো আস-সামাদ নামের চাবি, আর সাদিকুল ওয়া'দ, অর্থাৎ ওয়াদায় সত্যবাদী, তারও চাবি। ইবন আব্বাস থেকে একটি বর্ণনা হিসেবে বাগাভী আরও আনেন: এর অর্থ মুহাম্মাদ ﷺ সত্য বলেছেন। কুরতুবী আনেন মুজাহিদের মত, এটি কেবল সূরার সূচনা। আরেকটি মতও তিনি দেন: এর জ্ঞান আল্লাহ নিজের কাছেই রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi also relays that Ibn 'Abbas and Jabir ibn 'Abd Allah (RA), asked about Sad, said: we do not know what it is. He lists, without chains, reports making Sad the name of a sea; nothing is built on them here. Ibn Kathir, discussing the opening letters in general, quotes a scholar's summary: these letters were not sent down in vain; if something is sound from the Prophet, protected from error, we hold to it, and otherwise we stop where we stop and say, we believe in it, all is from our Lord.",
            "bn": "কুরতুবী এটাও জানান, ইবন আব্বাস ও জাবির ইবন আবদুল্লাহ (রাঃ)-কে স্বাদ সম্পর্কে জিজ্ঞেস করা হলে তাঁরা বলেছিলেন: আমরা জানি না এটি কী। স্বাদকে এক সাগরের নাম বলে এমন কিছু বর্ণনাও তিনি সনদ ছাড়া উল্লেখ করেন। এ লেখা সেগুলোর উপর কিছু দাঁড় করায় না। ইবন কাসীর সূরার শুরুর হরফগুলো নিয়ে তাঁর সাধারণ আলোচনায় এক আলিমের সারকথা উদ্ধৃত করেন। এ হরফগুলো অনর্থক নাযিল হয়নি। নিষ্পাপ নবীর কাছ থেকে কিছু সহীহভাবে এলে আমরা তা ধরব। নইলে যেখানে থামার, সেখানেই থামব, আর বলব: আমরা ঈমান আনলাম, সবই আমাদের রবের পক্ষ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Your Deeds Against It",
          "bn": "আমলকে এর সামনে দাঁড় করান"
        },
        "p": [
          {
            "en": "Al-Hasan's reading deserves a closer look. At-Tabari explains it: from sadaytu fulanan, I faced so-and-so, so the word becomes a command, and whoever takes this meaning reads the dal with a kasra. Through Qatada, al-Hasan said: converse with the Qur'an. Through 'Amr ibn 'Ubayd: confront the Qur'an with your deeds. And 'Abd al-Wahhab, relaying from Sa'id from Qatada, glosses it: present it to your deeds, and see where your deeds stand in relation to the Qur'an.",
            "bn": "হাসান বসরীর পাঠটা একটু কাছ থেকে দেখা দরকার। তাবারী বুঝিয়ে বলেন: সাদাইতু ফুলানান মানে আমি অমুকের মুখোমুখি হলাম। তাই স্বাদি একটি আদেশ, আর যে এ অর্থ নেয়, সে দাল-এ যের দিয়ে পড়ে। কাতাদার সূত্রে হাসান বলেছেন: কুরআনের সঙ্গে কথোপকথন করো। আমর ইবন উবায়দের সূত্রে: নিজের আমল দিয়ে কুরআনের মুখোমুখি হও। আর সাঈদ থেকে কাতাদার সূত্রে বর্ণনাকারী আবদুল ওয়াহহাব এর ব্যাখ্যা দেন: কুরআনকে তোমার আমলের সামনে রাখো, তারপর দেখো কুরআনের তুলনায় তোমার আমল কোথায় দাঁড়িয়ে।"
          },
          {
            "en": "Al-Qurtubi names those who read the word with a kasra on the dal and no tanwin: Ubayy ibn Ka'b, al-Hasan, Ibn Abi Ishaq and Nasr ibn 'Asim. In one account the word comes from sada yusadi, to face someone, and from the same root comes as-sada, the echo that answers a voice in empty places. The sense is then: meet the Qur'an with your deeds and match them to it, act on its commands and stop at what it forbids. He also gives from al-Hasan a second sense: recite it, and set yourself to reading it.",
            "bn": "যারা দাল-এ যের দিয়ে, তানবীন ছাড়া স্বাদি পড়েছেন, কুরতুবী তাঁদের নাম দেন: উবাই ইবন কা'ব, হাসান, ইবন আবী ইসহাক ও নাসর ইবন আসিম। এক ব্যাখ্যায় শব্দটি এসেছে সাদা-ইউসাদী ক্রিয়া থেকে, মানে মুখোমুখি হওয়া। একই মূল থেকে আসে আস-সাদা, অর্থাৎ প্রতিধ্বনি, ফাঁকা জায়গায় যে আওয়াজ কণ্ঠের জবাব দেয়। তখন অর্থ দাঁড়ায়: নিজের আমল নিয়ে কুরআনের সামনে দাঁড়াও, আমলকে এর সঙ্গে মিলিয়ে নাও। এর আদেশ মানো, এর নিষেধে থেমে যাও। হাসান থেকে কুরতুবী দ্বিতীয় একটি অর্থও আনেন: কুরআন তিলাওয়াত করো, এর পাঠে নিজেকে লাগিয়ে দাও।"
          },
          {
            "en": "At-Tabari does not adopt this reading. The correct reading, he says, has the dal silent, as widely read by the reciters of the cities, and the letter is one of the letters of the alphabet. So the command is not the received text, yet the thought al-Hasan drew from it does not depend on that reading. As-Sa'di reaches it from the recited verse: since the Qur'an is so described, people must receive it with faith and set about drawing from it what reminds them.",
            "bn": "তাবারী এ পাঠ গ্রহণ করেন না। তাঁর মতে সঠিক পাঠ দাল-এ সাকিন দিয়ে, শহরগুলোর কারীদের মধ্যে যে পাঠ ব্যাপকভাবে চালু। আর হরফটি বর্ণমালার হরফগুলোরই একটি। আদেশের অর্থটা তাই প্রচলিত পাঠের অংশ নয়। তবু হাসান এ থেকে যে ভাবনা নিয়েছিলেন, তা ওই পাঠের উপর নির্ভর করে না। সা'দী সেখানে পৌঁছান তিলাওয়াতের পাঠ থেকেই। কুরআনের গুণ যখন এমন, তখন মানুষের কর্তব্য ঈমান ও বিশ্বাস নিয়ে একে গ্রহণ করা, আর এর ভেতর থেকে উপদেশ বের করে আনার কাজে লেগে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour, Clarity, or Reminding",
          "bn": "মর্যাদা, স্পষ্টতা, নাকি উপদেশ"
        },
        "p": [
          {
            "en": "Then dhi dh-dhikr, and at-Tabari records a second disagreement. Some said it means possessing honour: Sa'id ibn Jubayr, Abu Husayn, Abu Salih, as-Suddi, and Ibn 'Abbas (RA) through Sa'id ibn Jubayr. Others said it means possessing reminding, by which Allah reminds you. Ad-Dahhak said: in it is your reminder, and he set beside it 21:10, We have sent down to you a Book in which is your dhikr. Qatada said: that is, what is mentioned in it.",
            "bn": "এরপর যিয-যিকর, আর তাবারী এখানে দ্বিতীয় মতভেদটি তুলে আনেন। কারও মতে এর অর্থ মর্যাদার অধিকারী। এ মত সাঈদ ইবন জুবায়র, আবু হুসাইন, আবু সালিহ ও সুদ্দীর, আর সাঈদ ইবন জুবায়রের সূত্রে ইবন আব্বাস (রাঃ)-এরও। অন্যদের মতে এর অর্থ উপদেশের অধিকারী, যা দিয়ে আল্লাহ তোমাদের উপদেশ দেন। দাহহাক বলেন: এতে আছে তোমাদের জন্য উপদেশ। পাশে তিনি রাখেন ২১:১০, আমি তোমাদের প্রতি এমন কিতাব নাযিল করেছি যাতে আছে তোমাদের জিকির। কাতাদা বলেন: অর্থাৎ এতে যা উল্লেখ করা হয়েছে।"
          },
          {
            "en": "At-Tabari chooses reminding, and gives his reason from the next verse. Allah followed the oath with rather, those who disbelieve are in pride and dissension, so it is clear that He was telling of the Qur'an that He sent it down as a reminder to His servants, and that the disbelievers stand off from believing in it in pride and dissension. Ibn Kathir records ad-Dahhak and Qatada for reminding, notes at-Tabari's choice, lists the names for honour, glossed as standing and rank, and says there is no contradiction between the two views.",
            "bn": "তাবারী উপদেশের অর্থটাই বেছে নেন, আর কারণ দেখান পরের আয়াত থেকে। কসমের পরেই আল্লাহ বলেছেন: বরং কাফিররা অহংকার আর বিরোধিতায় ডুবে আছে। এতে বোঝা যায়, তিনি কুরআন সম্পর্কে জানাচ্ছিলেন যে তিনি এটি নাযিল করেছেন বান্দাদের উপদেশ দিতে, আর কাফিররা অহংকার ও বিরোধিতার কারণে এর উপর ঈমান আনা থেকে দূরে সরে আছে। ইবন কাসীর উপদেশের পক্ষে দাহহাক ও কাতাদার নাম আনেন, তাবারীর পছন্দের কথাও জানান। মর্যাদার পক্ষের নামগুলোও তিনি দেন, আর মর্যাদার অর্থ করেন অবস্থান ও মর্তবা। তাঁর কথা, দুই মতের মধ্যে কোনো বিরোধ নেই।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi bring a third sense: Ibn 'Abbas and Muqatil said it means possessing clarity, dhi l-bayan. Both give ad-Dahhak for honour, not reminding; al-Baghawi supports it with 43:44, it is a dhikr for you and for your people. In al-Qurtubi, ad-Dahhak's honour is this: whoever believes in it, it is an honour for him in both worlds, and he cites 21:10, reading fihi dhikrukum as your honour. So one proof-verse is read two ways, and two names carry more than one reading: ad-Dahhak for reminding and honour, Ibn 'Abbas for honour and clarity.",
            "bn": "বাগাভী ও কুরতুবী তৃতীয় একটি অর্থ আনেন। ইবন আব্বাস ও মুকাতিলের মতে যিয-যিকর মানে স্পষ্টতার অধিকারী, যিল-বায়ান। দুজনেই দাহহাকের নাম দেন মর্যাদার পক্ষে, উপদেশের পক্ষে নয়। বাগাভী এর দলিল দেন ৪৩:৪৪ থেকে: এটি তোমার ও তোমার কওমের জন্য জিকির। কুরতুবীর বর্ণনায় দাহহাকের মর্যাদার অর্থ এই: যে এর উপর ঈমান আনে, দুনিয়া ও আখিরাতে এটি তার মর্যাদা। দলিল হিসেবে তিনিও আনেন সেই ২১:১০, আর ফীহি যিকরুকুম পড়েন তোমাদের মর্যাদা অর্থে। একই আয়াত তাই দুইভাবে পড়া হলো। দুটি নামের সঙ্গেও একাধিক অর্থ জুড়ে গেল: দাহহাকের সঙ্গে উপদেশ ও মর্যাদা, ইবন আব্বাসের সঙ্গে মর্যাদা ও স্পষ্টতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever the Servants Need",
          "bn": "বান্দার যা কিছু দরকার"
        },
        "p": [
          {
            "en": "As-Sa'di joins the two main senses and then spells out the reminding. Dhi dh-dhikr means possessing great worth and honour, and reminding the servants of everything they need of knowledge: knowledge of Allah's names, attributes and acts; of His legal rulings; and of the rulings of the return and the recompense. So it reminds them in the roots of their religion and in its branches. The Muyassar keeps it short: the Qur'an that contains a reminder to people of what they are heedless of.",
            "bn": "সা'দী প্রধান দুই অর্থকে এক করেন, তারপর উপদেশের দিকটা খুলে বলেন। যিয-যিকর মানে মহা মর্যাদা ও সম্মানের অধিকারী। আবার বান্দাদের যত জ্ঞান দরকার, সবকিছুর কথা মনে করিয়ে দেয়। আল্লাহর নাম, গুণ ও কাজের জ্ঞান। তাঁর শরীয়তের বিধানের জ্ঞান। আর আখিরাতে ফেরা ও প্রতিদানের বিধানের জ্ঞান। দ্বীনের মূল বিষয়ে যেমন, শাখা-প্রশাখাতেও তেমনি এ কিতাব তাদের মনে করিয়ে দেয়। মুয়াসসার কথাটা ছোট করে বলে: এমন কুরআন, যা মানুষকে সেসব কথা মনে করিয়ে দেয়, যা থেকে তারা গাফিল।"
          },
          {
            "en": "Al-Qurtubi lists further glosses: that it contains mention of what is needed of the religion; that it contains mention of Allah's names and His glorification; that it is possessed of admonition. He adds that the Qur'an is noble in itself, for its inimitability and for containing what nothing else contains. Ibn Kathir's own gloss is close to as-Sa'di's: the Qur'an that holds what is a reminder for the servants and a benefit to them in this life and the next.",
            "bn": "কুরতুবী আরও কিছু ব্যাখ্যা দেন। এতে আছে দ্বীনের প্রয়োজনীয় বিষয়ের উল্লেখ। এতে আছে আল্লাহর নাম ও তাঁর মহিমার বর্ণনা। এটি নসীহতে ভরা। তিনি যোগ করেন, কুরআন নিজেই মর্যাদাপূর্ণ, কারণ এর মতো কিছু আনা অসম্ভব, আর এতে এমন কিছু আছে যা আর কোথাও নেই। ইবন কাসীরের নিজের ব্যাখ্যা সা'দীর কাছাকাছি: এমন কুরআন, যাতে আছে বান্দাদের জন্য উপদেশ, আর দুনিয়া ও আখিরাতে তাদের উপকার।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Awaiting Its Answer",
          "bn": "কসমের জবাব কোথায়"
        },
        "p": [
          {
            "en": "An oath in Arabic normally leads to its answer, the thing sworn to. Here none follows in words. Al-Qurtubi says the answer is omitted, then records the ways it was understood. The first view makes Sad itself the answer, meaning it is true, as in the phrase truly, by Allah. He gives this from Ibn al-Anbari, and says ath-Tha'labi relates its sense from al-Farra'. Al-Baghawi has al-Farra' for it too, and a related view that the answer had already come: Allah swore by the Qur'an that Muhammad ﷺ had spoken truly.",
            "bn": "আরবিতে কসমের পরে সাধারণত তার জবাব আসে, অর্থাৎ যে কথার উপর কসম। এখানে সরাসরি তেমন কিছু আসেনি। কুরতুবী বলেন, জবাবটা উহ্য। তারপর তিনি এর বিভিন্ন ব্যাখ্যা তুলে ধরেন। এক মতে স্বাদ নিজেই জবাব। এর অর্থ, এটা সত্য, যেমন বলা হয়: সত্যি, আল্লাহর কসম। এ মত তিনি আনেন ইবনুল আম্বারী থেকে, আর বলেন সা'লাবী এর মর্ম ফাররা থেকে বর্ণনা করেছেন। বাগাভীও এ মতের জন্য ফাররার নাম দেন। কাছাকাছি আরেকটি মতও তিনি আনেন: জবাব আগেই এসে গেছে, আল্লাহ কুরআনের কসম খেয়ে বলেছেন যে মুহাম্মাদ ﷺ সত্য বলেছেন।"
          },
          {
            "en": "A second view places the answer at 38:2. At-Tabari, on that verse, relays Qatada: here the oath falls. Some grammarians explained that rather points to the disbelievers' denial and so stands in for the answer, as though it were said: Sad, the matter is not as you claimed; rather you are in pride and dissension. At-Tabari calls Qatada's view correct, and Ibn Kathir records both the view and that choice. Al-Qurtubi gives this placement from al-Qutabi, but relays Qatada differently: the answer is omitted, its sense being, you will surely be raised.",
            "bn": "দ্বিতীয় মতে জবাব ৩৮:২-এ। সে আয়াতের তাফসীরে তাবারী কাতাদার কথা আনেন: কসম এখানেই এসে পড়েছে। কিছু ব্যাকরণবিদ ব্যাখ্যা দেন, 'বরং' শব্দটি কাফিরদের অস্বীকারের দিকে ইশারা করে, তাই জবাবের কাজ এ শব্দই সেরে দেয়। যেন বলা হলো: স্বাদ, তোমরা যা বলছ ব্যাপারটা তেমন নয়, বরং তোমরা অহংকার আর বিরোধিতায় আছ। তাবারী কাতাদার মতকেই সঠিক বলেন। ইবন কাসীরও মতটি আর তাবারীর এই পছন্দ দুটোই উল্লেখ করেন। কুরতুবী এ অবস্থান আনেন কুতাইবী থেকে। কিন্তু কাতাদার কথা তিনি বর্ণনা করেন অন্যভাবে: জবাব উহ্য, আর তার অর্থ, তোমাদের অবশ্যই আবার ওঠানো হবে।"
          },
          {
            "en": "So two reports of Qatada stand side by side, and both are left as reported. Other answers sit further away: 38:3, how many a generation We destroyed, with the la of oath dropped, which al-Mahdawi, in al-Qurtubi, calls al-Farra''s view; 38:14, from al-Akhfash; 38:64, from al-Kisa'i; and 38:54. Ibn al-Anbari called 38:14 ugly, since so many stories come between oath and answer, and 38:64 uglier. Ibn Kathir calls 38:64 very far, notes that at-Tabari weakened it, and closes with a last view: the answer is what the whole surah contains.",
            "bn": "কাতাদা থেকে তাই দুটি বর্ণনা পাশাপাশি রইল, আর দুটোই যেভাবে এসেছে সেভাবেই রাখা হলো। অন্য মতগুলো জবাব খোঁজে আরও দূরে। কারও মতে ৩৮:৩, আমি কত প্রজন্মকে ধ্বংস করেছি, যেখানে কসমের লাম বাদ পড়েছে। কুরতুবীর বর্ণনায় মাহদাভী একে ফাররার মত বলেছেন। আখফাশের মতে জবাব ৩৮:১৪, কিসাঈর মতে ৩৮:৬৪, আরেক মতে ৩৮:৫৪। ইবনুল আম্বারী ৩৮:১৪-কে অসুন্দর বলেছেন, কারণ কসম আর জবাবের মাঝে বহু কাহিনি এসে গেছে, আর ৩৮:৬৪-কে বলেছেন আরও অসুন্দর। ইবন কাসীর ৩৮:৬৪-কে অনেক দূরের মত বলেন, জানান তাবারী একে দুর্বল বলেছেন। শেষে তিনি আনেন আরেকটি মত: পুরো সূরা যা ধারণ করে, সেটাই জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn By and Sworn For",
          "bn": "যার কসম, তারই কথা"
        },
        "p": [
          {
            "en": "As-Sa'di takes a different line. There is no need here, he says, to mention what is sworn to, because the thing sworn by and the thing sworn about are in truth the same: this Qur'an, so loftily described. If the Qur'an is like this, the servants' need of it is above every need. Ibn Kathir makes a related observation in his general discussion: every surah opening with these letters goes on to defend the Qur'an and show its greatness, and here the defence begins with the very next word.",
            "bn": "সা'দী আলাদা পথ ধরেন। তাঁর মতে এখানে কসমের জবাব উল্লেখের দরকারই নেই। কারণ আসলে যার কসম খাওয়া হলো আর যে কথার উপর কসম, দুটো একই জিনিস: এই কুরআন, এত উঁচু গুণে যার পরিচয়। কুরআন যখন এমন, তখন স্পষ্ট হয়ে যায় যে বান্দাদের সব প্রয়োজনের উপরে এর প্রয়োজন। ইবন কাসীর তাঁর সাধারণ আলোচনায় কাছাকাছি একটি পর্যবেক্ষণ দেন। যে সূরাই এ হরফগুলো দিয়ে শুরু হয়েছে, তাতে কুরআনের পক্ষে কথা আর এর মহত্ত্বের বর্ণনা আসবেই। এখানে সে কথা শুরু হয়ে যায় ঠিক পরের শব্দ থেকেই।"
          },
          {
            "en": "The oath was first heard by an audience. At-Tirmidhi records from Ibn 'Abbas (RA) the occasion: Abu Talib's illness, the complaint of Quraysh, and the call to say there is no god but Allah. The passage revealed about them, he says, ran from this verse to 38:7, and he grades the hadith hasan sahih; it is told in full under 38:4. At-Tabari, on 38:2, says those who disbelieve are the idolaters of Quraysh, in partisan zeal and hostility, though not for lack of knowing that he was neither sorcerer nor liar.",
            "bn": "এ শপথ প্রথমবার যারা শুনেছিল, তাদের একটা প্রেক্ষাপট আছে। তিরমিযী ইবন আব্বাস (রাঃ) থেকে সে ঘটনা বর্ণনা করেছেন। আবু তালিব অসুস্থ, কুরাইশের অভিযোগ, আর লা ইলাহা ইল্লাল্লাহ বলার আহ্বান। তিনি জানান, তাদের ব্যাপারে নাযিল হয়েছিল এ আয়াত থেকে ৩৮:৭ পর্যন্ত। হাদীসটিকে তিনি হাসান সহীহ বলেছেন। পুরো ঘটনা ৩৮:৪-এর আলোচনায় আছে। ৩৮:২-এর তাফসীরে তাবারী বলেন, কাফির বলতে কুরাইশের মুশরিকদের বোঝানো হয়েছে। তারা গোত্রীয় জেদ আর শত্রুতায় আটকে ছিল, অথচ তিনি যে জাদুকর বা মিথ্যুক নন, এ জ্ঞান তাদের অজানা ছিল না।"
          },
          {
            "en": "This needs saying plainly. The verse and the one after it describe what the text describes: a particular audience who heard this Book and turned from it in pride. They license nothing against any living person or community. No reader may take 38:2 and pin it on a neighbour, a rival or a people. The verse turns the reader's eye to the Book first, and the one question it leaves open for each of us is how we ourselves receive it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াত আর পরের আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে: নির্দিষ্ট একদল শ্রোতা, যারা এ কিতাব শুনে অহংকারে মুখ ফিরিয়ে নিয়েছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। ৩৮:২ তুলে নিয়ে প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। আয়াত পাঠকের চোখ আগে কিতাবের দিকে ফেরায়। আমাদের প্রত্যেকের জন্য সে একটি প্রশ্নই খোলা রাখে: আমি নিজে এ কিতাবকে কীভাবে গ্রহণ করছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading in Order to Remember",
          "bn": "মনে রাখার জন্য পড়া"
        },
        "p": [
          {
            "en": "Gather what the sources give, and the verse asks two things of a reader. The first is humility before what is not known: the surah opens with a single letter on which the most learned of the early generations reported views, or said, we do not know. Reciting it without pretending to have settled it honours the Book. The second is to let the Book's dhikr work. Whether the word means honour, clarity or reminding, each reading points to something the reader is meant to receive and carry.",
            "bn": "উৎসগুলো যা দেয়, তা একসঙ্গে করলে আয়াতটি পাঠকের কাছে দুটি জিনিস চায়। প্রথমটি হলো, যা জানা নেই তার সামনে বিনয়। সূরা শুরু হয় একটিমাত্র হরফে। প্রথম যুগের সবচেয়ে জ্ঞানী মানুষেরা এ নিয়ে নানা মত বর্ণনা করেছেন, কেউ আবার বলেছেন, আমরা জানি না। মীমাংসা হয়ে গেছে এমন ভান না করে হরফটি তিলাওয়াত করাও কিতাবকে সম্মান করার অংশ। দ্বিতীয়টি হলো, কিতাবের জিকিরকে কাজ করতে দেওয়া। শব্দটির অর্থ মর্যাদা হোক, স্পষ্টতা হোক বা উপদেশ, প্রতিটি অর্থই এমন কিছুর দিকে ইশারা করে, যা পাঠককে গ্রহণ করতে হবে, বয়ে নিয়ে চলতে হবে।"
          },
          {
            "en": "At-Tabari read dhikr as reminding because of the verse that follows, and that pairing is the warning. The same Book that reminds can be heard by people who stay in pride and dissension. So the measure al-Hasan gave is worth keeping, even on the received reading: set your deeds against the Qur'an and see where they stand. As-Sa'di's need above every need is not met by owning a copy or finishing a recitation. It is met when what is recited reminds, and the reminder is acted upon.",
            "bn": "পরের আয়াতের কারণেই তাবারী জিকিরের অর্থ করেছেন উপদেশ, আর এই জোড়ের মধ্যেই সতর্কবাণী। যে কিতাব উপদেশ দেয়, সেই কিতাবই এমন লোকেরাও শোনে, যারা অহংকার আর বিরোধিতায় আটকে থাকে। তাই হাসানের দেওয়া মাপকাঠিটা রেখে দেওয়ার মতো, প্রচলিত পাঠ মেনে নিয়েও: নিজের আমলকে কুরআনের সামনে রাখুন, তারপর দেখুন সেগুলো কোথায় দাঁড়ায়। সা'দী যে প্রয়োজনকে সব প্রয়োজনের উপরে রেখেছেন, তা ঘরে একটি মুসহাফ রাখলে বা খতম শেষ করলেই মেটে না। মেটে তখন, যখন তিলাওয়াত মনে করিয়ে দেয়, আর মনে পড়া কথার উপর আমল হয়।"
          }
        ]
      }
    ]
  },
  "38:2": {
    "sections": [
      {
        "h": {
          "en": "A Turn After the Oath",
          "bn": "কসমের পরেই মোড়"
        },
        "p": [
          {
            "en": "Bal alladhina kafaru fi 'izzatin wa shiqaq: rather, those who disbelieve are in pride and dissension. The verse is six Arabic words, and it arrives in the middle of a thought. The verse before it swore by the Qur'an, full of reminder, and stopped without saying what the oath was for. Where that answer lies, and why at-Tabari prefers to find it here, is set out in the article on 38:1. This page stays with the words of the verse itself.",
            "bn": "বালিল্লাযীনা কাফারূ ফী ইজ্জাতিওঁ ওয়া শিকাক: বরং যারা কুফরি করেছে, তারা আছে অহংকার আর বিরোধিতার মধ্যে। আরবিতে আয়াতটি ৬ শব্দের, আর তা এসেছে একটা কথার মাঝখানে। আগের আয়াতে উপদেশভরা কুরআনের কসম করা হয়েছে, কিন্তু কসমটা কীসের জন্য তা বলা হয়নি। সেই জবাব কোথায়, আর তাবারী কেন এই আয়াতেই তা খুঁজে পান, সে আলোচনা আছে ৩৮:১ আয়াতের লেখায়। এখানে আমরা থাকব এই আয়াতের নিজের শব্দগুলো নিয়ে।"
          },
          {
            "en": "The turn is bal, rather. Al-Qurtubi, in his note on 38:1, gives al-Qutabi's account of it: the word negates a matter that came before and affirms another. Al-Baghawi, who writes the name al-Qutaybi, has him say that bal is for setting a statement right and denying a different one. The entry then gives the sense: Allah swore by Sad and the Qur'an that those who disbelieved among the people of Makkah are in this state. It does not show whether that sentence is still al-Qutaybi's. Al-Baghawi also relays, without a name, a view that the order is reversed: first this statement, then the oath.",
            "bn": "মোড়টা আসে 'বাল' শব্দে, মানে বরং। ৩৮:১ আয়াতের আলোচনায় কুরতুবী এ বিষয়ে কুতাবীর কথা আনেন: শব্দটি আগের একটা বিষয় নাকচ করে, আর অন্য একটা বিষয় সাব্যস্ত করে। বাগাভী নামটি লেখেন কুতাইবী। এ আয়াতে তাঁর বরাতে তিনি বলেন, 'বাল' আসে একটা কথা শুধরে দিতে আর অন্য একটা কথা অস্বীকার করতে। এরপর বাগাভীর আলোচনায় অর্থটা আসে এভাবে: আল্লাহ সোয়াদ ও কুরআনের কসম করে বলছেন, মক্কাবাসীর মধ্যে যারা কুফরি করেছে তারা এই অবস্থায় আছে। এই কথাটাও কুতাইবীর কি না, সেখান থেকে তা বোঝা যায় না। বাগাভী কারও নাম না নিয়ে আরেকটি মতও জানান: এখানে ক্রম উল্টে আছে, আগে এই কথা, তারপর কসম।"
          }
        ]
      },
      {
        "h": {
          "en": "Not for Lack of Knowing",
          "bn": "না জানার কারণে নয়"
        },
        "p": [
          {
            "en": "If bal sets something aside, what is it? At-Tabari answers in his paraphrase. The idolaters of Quraysh were in partisan heat, in breach with Muhammad ﷺ and hostile to him, and what ailed them was not that they did not know he was neither a sorcerer nor a liar. Al-Qurtubi, on 38:1, words a possible answer to the oath in much the same way: the matter is not as they say, that you are a sorcerer and a liar, for they know you for truthfulness and trustworthiness; rather, they are too proud to accept the truth.",
            "bn": "'বরং' যদি কিছু একটা সরিয়ে দেয়, তবে কী সরায়? তাবারীর ব্যাখ্যায় তার জবাব আছে। কুরাইশের মুশরিকরা ছিল দলীয় জেদে, মুহাম্মাদ ﷺ-এর সঙ্গে বিচ্ছেদ আর শত্রুতায়। তিনি যে জাদুকরও নন, মিথ্যাবাদীও নন, তা তাদের অজানা ছিল, সমস্যা এটা নয়। ৩৮:১ আয়াতে কসমের একটি সম্ভাব্য জবাব কুরতুবী প্রায় এভাবেই সাজান: তারা যে বলে আপনি জাদুকর, মিথ্যাবাদী, ব্যাপার তা নয়; কারণ তারা আপনাকে সত্যবাদী ও আমানতদার বলেই চেনে। বরং সত্য মেনে নিতে তাদের অহংকারে বাধে।"
          },
          {
            "en": "At-Tabari uses this frame elsewhere too. On 50:2 the real cause is wonder that a warner came from among them; on 38:8 it is doubt about the revelation; here it is pride and breach. Each time, ignorance of the Prophet's honesty is ruled out first. What 38:2 adds is not a further argument. It is a posture, and the surah names it before it quotes a single word of theirs.",
            "bn": "এই ছাঁচ তাবারী অন্য জায়গাতেও ব্যবহার করেন। ৫০:২ আয়াতে আসল কারণ বিস্ময়, তাদেরই মধ্য থেকে একজন সতর্ককারী এলেন বলে। ৩৮:৮ আয়াতে তা ওহী নিয়ে সন্দেহ। আর এখানে অহংকার ও বিচ্ছেদ। প্রতিবারই তিনি আগে বাদ দেন এই সম্ভাবনা যে নবীজি ﷺ-এর সততা তাদের জানা ছিল না। পাশাপাশি রাখলে দেখা যায়, ৩৮:২ অস্বীকারকারীদের নতুন কোনো যুক্তি যোগ করে না। এটি তাদের ভঙ্গিটা দেখায়, আর সূরা সেই ভঙ্গির নাম বলে দেয় তাদের একটা কথাও উদ্ধৃত করার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride by Several Names",
          "bn": "এক অহংকারের নানা নাম"
        },
        "p": [
          {
            "en": "'Izza can be a fine word, so it matters which 'izza this is. Qatada glosses it as hamiyya, partisan heat, and at-Tabari uses the same word. In al-Baghawi it is the hamiyya of the age of ignorance, with arrogance towards the truth. Ibn Kathir pairs arrogance, istikbar, with hamiyya. Al-Qurtubi has takabbur, arrogance, and imtina', refusing to accept the truth, and as-Sa'di too speaks of holding back from faith in the Qur'an.",
            "bn": "ইজ্জত শব্দটা ভালো অর্থেও আসে, তাই এখানে কোন ইজ্জতের কথা, তা জানা দরকার। কাতাদা এর অর্থ করেন হামিয়্যা, মানে নিজের পক্ষ নিয়ে গরম হয়ে ওঠা, আর তাবারীও এই শব্দই নেন। বাগাভীর আলোচনায় এ হলো জাহেলি যুগের হামিয়্যা, সঙ্গে সত্যের সামনে অহংকার। ইবন কাসীর হামিয়্যার পাশে রাখেন ইসতিকবার, অর্থাৎ বড়াই। কুরতুবী বলেন তাকাব্বুর, অহংকার, আর ইমতিনা, সত্য মানতে না চাওয়া। সা'দীও বলেন কুরআনে ঈমান আনা থেকে নিজেকে সরিয়ে রাখার কথা।"
          },
          {
            "en": "Al-Qurtubi goes on to what 'izza means among the Arabs: winning and overpowering. He supports it with a line of Jarir in which the verb means to overcome, with a proverb, and with the complaint in 38:23 of a man overpowered in speech. The proverb and the complaint are treated in the article on 38:23. He also sets 2:206 here, the man whom 'izza seizes when he is told to fear Allah, and the article on that verse stays with him. In this sense pride is more than a feeling about oneself. It wants to win.",
            "bn": "এরপর কুরতুবী বলেন, আরবদের কাছে ইজ্জত মানে জেতা আর কাবু করা। প্রমাণ হিসেবে আনেন জারীরের একটি পঙ্‌ক্তি, যেখানে ক্রিয়াটির অর্থ পরাস্ত করা। আনেন একটি প্রবাদ, আর ৩৮:২৩ আয়াতে সেই লোকের নালিশ, যাকে কথায় হারিয়ে দেওয়া হয়েছিল। প্রবাদ ও নালিশের আলোচনা আছে ৩৮:২৩ আয়াতের লেখায়। তিনি ২:২০৬ আয়াতও এখানে আনেন। সেখানে একজনকে বলা হয় আল্লাহকে ভয় করো, আর ইজ্জত তাকে পেয়ে বসে। তার কথা আছে সেই আয়াতের লেখায়। এই অর্থে অহংকার শুধু নিজেকে নিয়ে একটা অনুভূতি নয়। সে জিততে চায়।"
          },
          {
            "en": "Mujahid explains the phrase with a single word from the same root, mu'azzin. At-Tabari and al-Baghawi both relay it, and neither adds a gloss. Heard beside al-Qurtubi's sense of winning, it suggests people pressing for the upper hand, though that link is this page's own. Taken so, the word describes a question that has quietly changed. It is no longer whether what was recited is true. It is who will come out on top if anyone admits it.",
            "bn": "মুজাহিদ কথাটা বোঝান একই মূলের মাত্র একটা শব্দে: মুআয্যীন। তাবারী ও বাগাভী দুজনেই তা বর্ণনা করেন, কিন্তু কেউ এর আলাদা ব্যাখ্যা দেন না। কুরতুবীর বলা 'জেতা' অর্থের পাশে রাখলে মনে হয়, এরা এমন লোক যারা উপরে থাকার জন্য জোর খাটাচ্ছে। তবে এই যোগসূত্র এ লেখার নিজের। এভাবে নিলে বোঝা যায়, প্রশ্নটাই চুপচাপ বদলে গেছে। যা তিলাওয়াত হলো তা সত্য কি না, সে প্রশ্ন আর নেই। এখন প্রশ্ন, কেউ তা মেনে নিলে কার জিত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "This Side and That Side",
          "bn": "এ এক পাশে, ও আরেক পাশে"
        },
        "p": [
          {
            "en": "Shiqaq is the second noun. Al-Qurtubi explains it as showing opposition and separation, and takes it from shiqq, a side: as though this party is on a side and that party on a side. He says he has dealt with it fully in al-Baqarah. There, on 2:137, he adds a derivation that some gave, from doing what is hard on someone, as though each party is eager for whatever will be hard on the other. The first derivation describes a distance. The other describes an effort, the wish to make things difficult.",
            "bn": "পরের শব্দটি শিকাক। কুরতুবীর ব্যাখ্যায় এর মানে বিরোধ আর আলাদা হওয়া প্রকাশ করা। শব্দটি এসেছে শিক্ক থেকে, মানে পাশ, যেন এ এক পাশে, আর ও আরেক পাশে। তিনি জানান, সূরা বাকারায় এ নিয়ে পুরো আলোচনা করেছেন। সেখানে ২:১৩৭ আয়াতে তিনি কারও কারও দেওয়া আরেকটি উৎসের কথাও বলেন: কারও জন্য যা কষ্টকর তা করা, যেন প্রত্যেক পক্ষ খুঁজে বেড়ায় কোন কাজটা অন্য পক্ষের জন্য কঠিন হবে। প্রথম উৎসে আছে দূরত্ব। অন্যটিতে আছে চেষ্টা, কারও পথ কঠিন করে তোলার ইচ্ছা।"
          },
          {
            "en": "At-Tabari preserves a small exchange. Ibn Wahb reports that Ibn Zayd said of this verse: they show enmity to Allah's command, His messengers and His Book, and they set themselves against them; that is 'izza and shiqaq. Ibn Wahb said to him, shiqaq is disagreement, and he answered, yes. Qatada's word is firaq, parting. Al-Baghawi's entry has disagreement and enmity. Ibn Kathir gives a chain of nouns, each about the Qur'an: going against it, resisting it stubbornly, and parting from it.",
            "bn": "তাবারী একটা ছোট্ট কথোপকথন ধরে রেখেছেন। ইবন ওয়াহব জানান, ইবন যায়দ এ আয়াত নিয়ে বলেছেন: তারা আল্লাহর নির্দেশ, তাঁর রাসূলগণ ও তাঁর কিতাবের সঙ্গে শত্রুতা করে, আর এসবের বিরুদ্ধে দাঁড়ায়; এটাই ইজ্জত ও শিকাক। ইবন ওয়াহব তাঁকে বললেন, শিকাক মানে মতবিরোধ। তিনি বললেন, হ্যাঁ। কাতাদার শব্দ ফিরাক, মানে বিচ্ছেদ। বাগাভীর আলোচনায় আছে মতবিরোধ ও শত্রুতা। ইবন কাসীর পরপর কয়েকটি শব্দ দেন, সবই কুরআনকে ঘিরে: তার বিরোধিতা, তার সামনে একগুঁয়েমি, আর তা থেকে আলাদা হয়ে যাওয়া।"
          },
          {
            "en": "As-Sa'di shows the word at work. It is contending and quarrelling in order to reject the Qur'an and make it void, and in finding fault with the Prophet ﷺ who brought it. His description is narrower than disagreement alone. People can differ and still listen to each other. The quarrel he describes has its end fixed before it starts: the message is to be brought down, and the man who carries it is to be brought down with it.",
            "bn": "সা'দী দেখান, শিকাক কাজ করে কীভাবে। এ হলো কুরআনকে প্রত্যাখ্যান করতে আর বাতিল প্রমাণ করতে ঝগড়া-বিবাদ করা, আর যিনি তা নিয়ে এসেছেন তাঁর দোষ ধরা। শুধু মতের অমিলের চেয়ে তাঁর বর্ণনা আরও নির্দিষ্ট। মানুষের মধ্যে অমিল থাকতে পারে, তবু তারা একে অন্যের কথা শোনে। সা'দীর বলা ঝগড়ায় শেষটা শুরুর আগেই ঠিক করা: বাণীকে নামাতে হবে, আর সেই সঙ্গে নামাতে হবে বাণীর বাহককেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Proud Toward What, Exactly",
          "bn": "অহংকারটা কীসের সামনে"
        },
        "p": [
          {
            "en": "The verse does not name what these people were too proud for, or whom they opposed. It says only that they are in pride and in dissension. The commentators supply the object, and not all in the same place. For Ibn Kathir it is the Qur'an itself. For at-Tabari the breach and the hostility are with Muhammad ﷺ. Al-Baghawi's entry divides the pair, with arrogance towards the truth and dissension towards the Prophet ﷺ. Ibn Zayd's list is the widest: the command of Allah, His messengers and His Book.",
            "bn": "কোন জিনিসের সামনে তাদের অহংকার, বা কার সঙ্গে তাদের বিরোধ, আয়াত তা বলেনি। শুধু বলেছে, তারা অহংকার আর বিরোধিতার মধ্যে আছে। মুফাসসিররা সেই জায়গা পূরণ করেন, তবে সবাই এক জিনিস দিয়ে নয়। ইবন কাসীরের কাছে তা খোদ কুরআন। তাবারীর কাছে বিচ্ছেদ ও শত্রুতা মুহাম্মাদ ﷺ-এর সঙ্গে। বাগাভীর আলোচনায় জোড়াটা ভাগ হয়ে যায়: অহংকার সত্যের সামনে, আর বিরোধ নবীজি ﷺ-এর সঙ্গে। ইবন যায়দের তালিকা সবচেয়ে বড়: আল্লাহর নির্দেশ, তাঁর রাসূলগণ ও তাঁর কিতাব।"
          },
          {
            "en": "As-Sa'di brings them together: those who disbelieved in the Qur'an and in the One who sent it down refused it, and they found fault with the one who brought it. No commentator read here presents these as rival readings. Side by side they show how such a quarrel can travel, and this is a reflection rather than a gloss. Someone may begin by resenting the messenger and end up shut to the message. Someone else may dislike the message first and then turn on its bearer.",
            "bn": "সা'দী সবগুলোকে এক জায়গায় আনেন: যারা কুরআনকে আর যিনি তা নাযিল করেছেন তাঁকে অস্বীকার করেছে, তারা এটি মানেনি, আর যিনি তা নিয়ে এসেছেন তাঁরও দোষ ধরেছে। এখানে পড়া কোনো মুফাসসির এগুলোকে পরস্পরবিরোধী মত হিসেবে দেখাননি। পাশাপাশি রাখলে দেখা যায়, এমন ঝগড়া কীভাবে এক জায়গা থেকে আরেক জায়গায় গড়ায়। এটা অবশ্য তাফসীর নয়, একটা ভাবনা। কেউ হয়তো শুরু করে বাহকের উপর বিরক্তি দিয়ে, শেষে বাণীর জন্যও মন বন্ধ করে ফেলে। আবার কারও আগে বাণীটাই ভালো লাগে না, পরে সে বাহকের পেছনে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reminder Was Not Lacking",
          "bn": "উপদেশে কোনো কমতি ছিল না"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as the explanation of a failure. In this Qur'an, he says, there is a reminder for whoever takes a reminder and a lesson for whoever takes a lesson; the disbelievers did not benefit from it only because they were in pride and dissension. As-Sa'di begins from guidance: Allah guided to it those whom He guided, and those who disbelieved in it refused. In both accounts the same Book reaches its hearers, and what differs is how it is met.",
            "bn": "ইবন কাসীরের কাছে এ আয়াত একটা না-পাওয়ার ব্যাখ্যা। তিনি বলেন, এই কুরআনে উপদেশ আছে তার জন্য যে উপদেশ নেয়, শিক্ষা আছে তার জন্য যে শিক্ষা নেয়। কাফিররা যে এ থেকে উপকার পায়নি, তার কারণ একটাই: তারা ছিল অহংকার আর বিরোধিতায়। সা'দী শুরু করেন হিদায়াত দিয়ে: আল্লাহ যাদের হিদায়াত দিলেন তারা এর দিশা পেল, আর যারা একে অস্বীকার করল তারা মানল না। দুই বর্ণনাতেই শ্রোতাদের কাছে পৌঁছায় একই কিতাব, তফাত হয় তাকে গ্রহণ করার ধরনে।"
          },
          {
            "en": "So the order of the opening verses teaches something. The surah first says what the Qur'an is, and only then what stands in the way of it. It does not say that the reminder was unclear, or that it came from too far off. After that the refusal is heard speaking: the charge against the messenger in 38:4, the leading men urging each other to hold to their gods in 38:6, the objection to his rank in 38:8. Each has its own article. Read after 38:2, they sound like pride and dissension finding their voice.",
            "bn": "তাই সূরার শুরুর আয়াতগুলোর ক্রমেও শেখার আছে। সূরা আগে বলে কুরআন কী, তারপর বলে তার পথে কোন জিনিস বাধা হয়ে দাঁড়ায়। উপদেশটা অস্পষ্ট ছিল, কিংবা অনেক দূরের কোনো জায়গা থেকে এসেছিল, এমন কথা সূরা বলে না। এরপর শোনা যায় প্রত্যাখ্যানের নিজের মুখের কথা: ৩৮:৪ আয়াতে রাসূলের বিরুদ্ধে অভিযোগ, ৩৮:৬ আয়াতে নেতাদের একে অন্যকে নিজেদের উপাস্য আঁকড়ে থাকতে বলা, ৩৮:৮ আয়াতে তাঁর মর্যাদা নিয়ে আপত্তি। প্রতিটির আলাদা লেখা আছে। ৩৮:২ আয়াতের পরে পড়লে মনে হয়, অহংকার আর বিরোধিতাই এবার মুখ খুলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Might Followed Through the Surah",
          "bn": "সূরাজুড়ে ইজ্জতের খোঁজ"
        },
        "p": [
          {
            "en": "The root of 'izza comes back in this surah. Linking 38:2 to the four verses below is this page's own observation, though al-Qurtubi cites 38:23 here for the word's sense. In 38:9 the deniers are asked whether they hold the treasuries of the mercy of your Lord, al-'Aziz, the Mighty. In 38:23 a man complains that he was overpowered in speech. In 38:66 the Lord of the heavens and the earth is al-'Aziz again, and with that name comes al-Ghaffar, the Ever-Forgiving. In 38:82 Iblis swears by Allah's might, and the article there gives Qatada's remark that he knew he had none himself.",
            "bn": "ইজ্জত শব্দের মূলটা এ সূরায় বারবার ফিরে আসে। নিচের চারটি আয়াতের সঙ্গে ৩৮:২ আয়াতের যোগসূত্র এ লেখার নিজের, যদিও শব্দটার অর্থ বোঝাতে কুরতুবী এখানে ৩৮:২৩ আয়াত এনেছেন। ৩৮:৯ আয়াতে অস্বীকারকারীদের প্রশ্ন করা হয়, আপনার রবের রহমতের ভান্ডার কি তাদের কাছে? সেই রব আল-আযীয, পরাক্রমশালী। ৩৮:২৩ আয়াতে একজন নালিশ করে যে তাকে কথায় কাবু করা হয়েছে। ৩৮:৬৬ আয়াতে আসমান ও জমিনের রব আবার আল-আযীয, আর এই নামের সঙ্গে আসে আল-গাফফার, পরম ক্ষমাশীল। ৩৮:৮২ আয়াতে ইবলীস কসম করে আল্লাহর ইজ্জতের। সেখানকার লেখায় আছে কাতাদার মন্তব্য: সে জানত, তার নিজের কোনো ইজ্জত নেই।"
          },
          {
            "en": "Beside those verses, the 'izza of 38:2 looks like something claimed and not owned. Other surahs say so directly: in 35:10 all might belongs to Allah, and in 63:8 it belongs to Allah, His Messenger and the believers. A narration not attached to this verse, Sahih Muslim 2620, warns whoever contends with Allah over might and grandeur; its wording is in the article on 10:78. So honour is not what is being blamed. The fault lies in guarding it by turning away what is true.",
            "bn": "ওই আয়াতগুলোর পাশে ৩৮:২ আয়াতের ইজ্জতকে মনে হয় দাবি করা জিনিস, নিজের জিনিস নয়। অন্য সূরায় কথাটা সোজাসুজি আছে: ৩৫:১০ আয়াতে সব ইজ্জত আল্লাহর, আর ৬৩:৮ আয়াতে ইজ্জত আল্লাহর, তাঁর রাসূলের ও মুমিনদের। সহীহ মুসলিমের ২৬২০ নম্বর হাদীস এ আয়াতের সঙ্গে যুক্ত নয়। তাতে সতর্ক করা হয়েছে তাকে, যে ইজ্জত ও বড়ত্ব নিয়ে আল্লাহর সঙ্গে টানাটানি করে। এর ভাষ্য আছে ১০:৭৮ আয়াতের লেখায়। তাই দোষটা সম্মানের নয়। দোষ হলো সত্যকে ফিরিয়ে দিয়ে সেই সম্মান আগলে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Given in Time",
          "bn": "সময় থাকতেই সাবধানবাণী"
        },
        "p": [
          {
            "en": "The next verse answers this pride with history: how many a generation Allah destroyed before them, and they called out when it was no longer a time for escape. Al-Qurtubi's gloss there is pointed. Those generations, he says, were people harder to assail than these. Ibn Kathir says that Allah frightened them with what He destroyed the earlier nations for: going against the messengers and denying the Books. His word for that, mukhalafa, is the first he used for shiqaq here.",
            "bn": "এই অহংকারের জবাব পরের আয়াত দেয় ইতিহাস দিয়ে: এদের আগে আল্লাহ কত প্রজন্মকে ধ্বংস করেছেন, তারা তখন আর্তনাদ করেছিল, কিন্তু সেটা আর পালানোর সময় ছিল না। সেখানে কুরতুবীর কথাটা বেশ ধারালো। তিনি বলেন, সেই প্রজন্মগুলোকে কাবু করা ছিল এদের চেয়েও কঠিন। ইবন কাসীর বলেন, আগের জাতিগুলো কেন ধ্বংস হয়েছিল তা দিয়ে আল্লাহ এদের ভয় দেখালেন: রাসূলদের বিরোধিতা আর কিতাব অস্বীকার করা। বিরোধিতা বোঝাতে তাঁর শব্দ মুখালাফা, আর এখানে শিকাকের অর্থেও তিনি প্রথমে এই শব্দই দেন।"
          },
          {
            "en": "As-Sa'di comes back to the pair of words by name. Having told how relief did not come to those peoples, he writes: so let these beware of continuing in their pride and dissension, lest what struck those strike them. The word to notice is continuing. A person is told not to go on with something only while stopping is still possible. On his reading, then, 38:2 tells where these people stood when it came down, and 38:3 gives them a reason to move, with the time to do it.",
            "bn": "সা'দী এই জোড়া শব্দের কাছে ফিরে আসেন নাম ধরেই। ওই জাতিগুলোর বিপদ যে কাটেনি, সে কথা বলে তিনি লেখেন: তাই এরা যেন নিজেদের অহংকার ও বিরোধিতায় লেগে থাকা থেকে সাবধান হয়, নইলে তাদের উপর যা এসেছিল তা এদের উপরও আসবে। খেয়াল করার মতো কথা হলো 'লেগে থাকা'। কোনো কিছু চালিয়ে যেতে মানা করা হয় তখনই, যখন থামার সুযোগ আছে। তাঁর এই ব্যাখ্যায় ৩৮:২ জানায়, আয়াত নাযিলের সময় তারা কোথায় দাঁড়িয়ে ছিল। আর ৩৮:৩ তাদের সরে আসার কারণ দেয়, সময়ও দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Pride Is Mine",
          "bn": "অহংকারটা যদি আমার হয়"
        },
        "p": [
          {
            "en": "At-Tabari names the people of this verse as the idolaters of Quraysh. Ma'arif al-Qur'an ties the surah's opening to the visit their chiefs paid Abu Talib in his illness, told under 38:4; no commentary read here brings a hadith on the words of 38:2 themselves. This needs saying plainly. The verse describes what the text describes, and it licenses nothing against any living person or community. No one may call a neighbour arrogant on the strength of it, or treat an honest question as dissension.",
            "bn": "তাবারীর মতে এ আয়াতের লোকেরা কুরাইশের মুশরিক। আবু তালিবের অসুখের সময় তাদের নেতারা তাঁর কাছে গিয়েছিল। মাআরিফুল কুরআন সূরার শুরুটাকে সেই ঘটনার সঙ্গে মেলায়, যার বিবরণ আছে ৩৮:৪ আয়াতের লেখায়। এখানে পড়া কোনো তাফসীর ৩৮:২ আয়াতের কথাগুলো নিয়ে আলাদা কোনো হাদীস আনে না। একটা কথা পরিষ্কার বলা দরকার। আয়াতে যাদের কথা আছে, বর্ণনাটা তাদেরই, আর আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর জোরে কেউ প্রতিবেশীকে অহংকারী বলতে পারে না, কারও সৎ প্রশ্নকেও বিরোধিতা বলে ধরে নিতে পারে না।"
          },
          {
            "en": "What the verse can do is help us look at ourselves. A correction reaches us at home or at work. It is sound, but it comes from the wrong person, or in front of others. First we feel that our standing is in danger. Then we take a side, and then we defend the side. An hour later we are still arguing over something we knew to be true in the first minute, and by then we are talking about the other person's faults.",
            "bn": "এ আয়াত আমাদের সাহায্য করতে পারে নিজেদের দিকে তাকাতে। ঘরে বা কাজের জায়গায় কেউ একটা ভুল ধরিয়ে দিল। কথাটা ঠিক, কিন্তু বলল এমন কেউ যার মুখে শুনতে চাইনি, কিংবা বলল সবার সামনে। প্রথমে মনে হয়, মান-সম্মান গেল। তারপর আমরা একটা পক্ষ নিই, তারপর সেই পক্ষ বাঁচাতে নামি। এক ঘণ্টা পরেও তর্ক চলছে এমন কিছু নিয়ে, যা প্রথম মিনিটেই সত্য বলে জানতাম। আর ততক্ষণে কথা চলে গেছে ওই মানুষটার দোষের দিকে।"
          },
          {
            "en": "The commentators' glosses can be turned into questions. Am I refusing this because it is false, or because accepting it would feel like losing? Have I left the matter itself and begun finding fault with whoever raised it? If the point is true, say, you are right, while it is still a small thing to say. And ask Allah for a heart that would rather be corrected than win.",
            "bn": "মুফাসসিরদের ব্যাখ্যাগুলোকে নিজের জন্য প্রশ্ন বানানো যায়। আমি কি এটা মানছি না কথাটা ভুল বলে, নাকি মানলে হেরে গেছি মনে হবে বলে? আসল বিষয় ছেড়ে আমি কি এখন যে কথাটা তুলেছে তার দোষ খুঁজছি? কথাটা সত্য হলে 'আপনার কথাই ঠিক', এটুকু বলে ফেলুন, যতক্ষণ বলাটা সহজ আছে। আর আল্লাহর কাছে এমন একটা মন চান, যে মন জেতার চেয়ে শুধরে যাওয়াকে বেশি ভালোবাসে।"
          }
        ]
      }
    ]
  },
  "38:3": {
    "sections": [
      {
        "h": {
          "en": "Pride Answered With a Count",
          "bn": "অহংকারের জবাবে এক হিসাব"
        },
        "p": [
          {
            "en": "Kam ahlakna min qablihim min qarnin fa-nadaw wa-lata hina manas: how many a generation We destroyed before them, and they called out, and it was no time for escape. In ten Arabic words the verse gives a count, a cry and an hour. The verse before it left the deniers in pride and dissension. This one does not argue with them. In it, Ibn Kathir says, Allah frightens them with the end of the nations before them. The reason he gives for that end is in the article on 38:2; this page stays with the cry.",
            "bn": "কাম আহলাকনা মিন কাবলিহিম মিন কারনিন ফানাদাও ওয়ালাতা হীনা মানাস: এদের আগে আমি কত প্রজন্মকে ধ্বংস করেছি, তখন তারা ডেকেছিল, অথচ তা পালানোর সময় ছিল না। আরবিতে ১০টি শব্দ, তার মধ্যে একটা হিসাব, একটা আর্তনাদ আর একটা সময়। আগের আয়াতে অস্বীকারকারীদের দেখা গেছে অহংকার আর বিরোধিতায়। এ আয়াত তাদের সঙ্গে তর্কে যায় না। ইবন কাসীর বলেন, আগের জাতিগুলোর পরিণতির কথা তুলে আল্লাহ এখানে তাদের ভয় দেখাচ্ছেন। সেই পরিণতির যে কারণ তিনি বলেন, তা আছে ৩৮:২ আয়াতের লেখায়। এ লেখা থাকছে ডাকটা নিয়ে।"
          },
          {
            "en": "Kam leaves the count open. At-Tabari paraphrases it with one word, many, and al-Qurtubi calls it a word for expressing a large number. Before them, at-Tabari explains, means before these idolaters of Quraysh who denied Allah's Messenger Muhammad ﷺ in the truth he brought them. How the verse sits in the opening of the surah was also discussed. Some took it as the answer to the oath, a view told under 38:1, and some as a parenthesis before the next verse, told under 38:4.",
            "bn": "'কাম' শব্দটি হিসাবটা খোলা রেখে দেয়। তাবারী এক কথায় এর অর্থ করেন: অনেক। কুরতুবী বলেন, এ শব্দ আসে সংখ্যার আধিক্য বোঝাতে। 'এদের আগে' মানে কাদের আগে? তাবারীর ব্যাখ্যায় কুরাইশের এই মুশরিকদের আগে, যারা আল্লাহর রাসূল মুহাম্মাদ ﷺ-এর আনা সত্যকে মিথ্যা বলেছিল। সূরার শুরুতে আয়াতটি কীভাবে বসেছে, তা নিয়েও আলোচনা হয়েছে। কেউ একে কসমের জবাব ধরেছেন, সে মত আছে ৩৮:১ আয়াতের লেখায়। কেউ ধরেছেন পরের আয়াতের আগে মাঝখানের একটা কথা হিসেবে, তা আছে ৩৮:৪ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Defended, Still Reached",
          "bn": "বেশি সুরক্ষিত, তবু রেহাই নেই"
        },
        "p": [
          {
            "en": "Who were the generations? At-Tabari describes them by their conduct: the nations who came before these and took their path in denying their messengers. Ibn Kathir has a denying nation, and al-Baghawi the nations that have passed. Al-Qurtubi's remark that they were better protected than these is taken up under 38:2. Whatever made Quraysh feel safe, others had possessed more of it, and when the hour came it did not turn into a way out.",
            "bn": "এই প্রজন্মগুলো কারা? তাবারী তাদের চেনান কাজ দিয়ে: এদের আগেকার সেই জাতিগুলো, যারা নিজেদের রাসূলদের মিথ্যা বলে এদের মতো একই পথে হেঁটেছিল। ইবন কাসীর বলেন মিথ্যারোপকারী জাতি, আর বাগাভী বলেন গত হয়ে যাওয়া জাতিগুলো। কুরতুবীর মন্তব্য, তারা ছিল এদের চেয়েও বেশি সুরক্ষিত। সে কথার আলোচনা আছে ৩৮:২ আয়াতের লেখায়। যে জিনিসের জোরে কুরাইশ নিজেদের নিরাপদ ভাবত, অন্যদের তা আরও বেশি ছিল। কিন্তু সময় যখন এল, তা দিয়ে বেরোনোর পথ খোলেনি।"
          },
          {
            "en": "The verse names no people, and none of the commentaries read here supplies a name for these generations at this point. The surah gives its own list a little later, in 38:12 and 38:13, and the articles there stay with it. This needs saying plainly. The verse describes what the text describes, peoples of the past who denied their messengers, and it licenses nothing against any living person or community. No one may read a flood, a war or a neighbour's loss today as this verse coming true on them.",
            "bn": "আয়াতে কোনো জাতির নাম নেই। এখানে পড়া কোনো তাফসীরও এ জায়গায় এই প্রজন্মগুলোর নাম বলে না। সূরা নিজেই একটু পরে একটা তালিকা দেয়, ৩৮:১২ ও ৩৮:১৩ আয়াতে, তার আলোচনা আছে সেখানকার লেখায়। একটা কথা পরিষ্কার বলা দরকার। আয়াতটি বলছে অতীতের কিছু জাতির কথা, যারা নিজেদের রাসূলদের মিথ্যা বলেছিল। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এখনকার কোনো বন্যা, যুদ্ধ বা প্রতিবেশীর ক্ষতি দেখে কেউ বলতে পারে না যে এ আয়াত তাদের উপর ফলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry Without Its Words",
          "bn": "ডাক আছে, কথাগুলো নেই"
        },
        "p": [
          {
            "en": "Fa-nadaw: and they called out. The verse does not say whom they called or what they said. Al-Qurtubi explains nida' as raising the voice, so the first thing reported is the loudness. At-Tabari then fills in the scene. They cried aloud to their Lord, clamoured, and begged Him for help by repenting to Him, at the moment when Allah's might came down on them and they saw His punishment with their own eyes, running from His penalty and fleeing the pain of it.",
            "bn": "ফানাদাও: তখন তারা ডেকে উঠল। কাকে ডাকল, কী বলে ডাকল, আয়াত তা বলে না। কুরতুবী বলেন, নিদা মানে গলা চড়ানো। তাই সবার আগে যা জানা গেল, তা হলো ডাকটা ছিল জোরালো। এরপর তাবারী দৃশ্যটা ভরে তোলেন। তারা রবের কাছে চিৎকার করে উঠল, শোরগোল তুলল, তওবা করে তাঁর সাহায্য চাইল। তখন আল্লাহর শাস্তি তাদের উপর নেমে এসেছে, নিজের চোখে তারা তাঁর আযাব দেখছে। সেই শাস্তি আর তার যন্ত্রণা থেকেই তারা পালাতে চাইছিল।"
          },
          {
            "en": "Several early voices hear repentance in the cry. Al-Hasan, in al-Qurtubi, says they called out in repentance when it was not the time of repentance, nor a time when deeds are of use. Qatada, in at-Tabari, says they wanted to repent once they had seen Allah's punishment, and it was not accepted from them. Muhammad ibn Ka'b, in Ibn Kathir, is more specific. They called out the oneness of Allah when the world had turned away from them, and reached for repentance when the world had turned away.",
            "bn": "প্রথম যুগের কয়েকজন এই ডাকের মধ্যে তওবা শুনতে পান। কুরতুবীর বর্ণনায় হাসান বলেন, তারা তওবার কথা বলে ডেকেছিল, অথচ তখন তওবার সময় ছিল না, আমল কাজে লাগার সময়ও না। তাবারীর বর্ণনায় কাতাদা বলেন, আল্লাহর আযাব চোখে দেখার পর তারা তওবা করতে চেয়েছিল, কিন্তু তাদের কাছ থেকে তা কবুল হয়নি। ইবন কাসীরের বর্ণনায় মুহাম্মাদ ইবন কাব আরও নির্দিষ্ট করে বলেন। দুনিয়া যখন তাদের দিক থেকে মুখ ফিরিয়ে নিয়েছে, তখন তারা তাওহীদের ডাক দিল, তখনই তওবার আশ্রয় খুঁজল।"
          },
          {
            "en": "Others hear a call for help. Al-Baghawi says they sought aid when the punishment descended, and as-Sa'di that they called and pleaded for it to be turned away from them. Al-Qurtubi and the Muyassar put both in one line, help and repentance. No one here sets these up as rival readings, yet they are not the same wish. One wants the pain to stop. The other wants to go back to Allah. A frightened person can shout both in one breath without knowing which of them is meant.",
            "bn": "অন্যরা এতে শোনেন সাহায্যের আবেদন। বাগাভী বলেন, আযাব নামার সময় তারা সাহায্য চেয়েছিল। সা'দী বলেন, তারা ডেকেছিল আর মিনতি করেছিল যেন আযাবটা তাদের উপর থেকে সরিয়ে দেওয়া হয়। কুরতুবী ও মুয়াসসার দুটোকে এক সঙ্গেই রাখেন: সাহায্য, আবার তওবাও। এখানে কেউ এগুলোকে পরস্পরবিরোধী মত হিসেবে দেখাননি, তবু চাওয়া দুটো এক নয়। একটায় মানুষ চায় কষ্টটা থামুক। আরেকটায় সে ফিরে যেতে চায় আল্লাহর কাছে। ভয় পাওয়া মানুষ এক নিঃশ্বাসে দুটোই চিৎকার করে বলতে পারে, কোনটা তার মনের কথা তা না বুঝেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Word for Not Now",
          "bn": "ছোট্ট শব্দে 'এখন আর নয়'"
        },
        "p": [
          {
            "en": "Wa-lata is a small word, and the verse turns on it. Its sense here is simply not. Al-Baghawi says it has that meaning in the speech of the people of Yemen. Ibn Kathir explains it as the la of denial with a ta added, as Arabs also add one to the words for then and many a. At-Tabari notes that la takes this form only with words of time. The grammarians' long debate over where to pause on it is left to them.",
            "bn": "ওয়ালাতা ছোট্ট একটা শব্দ, কিন্তু আয়াতের মোড়টা ঘোরে এর উপরেই। এখানে এর সোজা অর্থ: নয়। বাগাভী বলেন, ইয়ামানের মানুষের ভাষায় শব্দটি এই অর্থেই চলে। ইবন কাসীরের ব্যাখ্যায় এটি না-বোধক 'লা', যার সঙ্গে একটা 'তা' যোগ হয়েছে। আরবরা 'তারপর' আর 'কত যে' বোঝানোর শব্দেও এভাবে 'তা' জুড়ে দেয়। তাবারী জানান, 'লা' এই রূপ নেয় শুধু সময়বাচক শব্দের সঙ্গে। কোথায় থামতে হবে, তা নিয়ে ভাষাবিদদের লম্বা আলোচনা তাঁদের জন্যই থাকল।"
          },
          {
            "en": "So what is being denied is an hour. Ibn Kathir closes his note with exactly that: the time is not a time of fleeing or of going away. Al-Jurjani, quoted by al-Qurtubi, ties the two halves of the sentence together. They called out at an hour when there was no deliverance and no slipping past. Heard this way, the verse does not say that nobody called, or that the call was too quiet. It grants the cry in full. Then it tells you what the clock said.",
            "bn": "তাহলে নাকচ হচ্ছে একটা সময়। ইবন কাসীর ঠিক এই কথা দিয়েই আলোচনা শেষ করেন: সময়টা পালানোর সময় নয়, সরে যাওয়ার সময়ও নয়। কুরতুবীর উদ্ধৃতিতে জুরজানী বাক্যের দুই অংশকে এক সুতায় বাঁধেন। তারা ডেকেছিল এমন এক মুহূর্তে, যখন না ছিল মুক্তি, না ছিল ফসকে বেরিয়ে যাওয়ার উপায়। এভাবে শুনলে আয়াত বলছে না যে কেউ ডাকেনি, কিংবা ডাকটা খুব আস্তে ছিল। ডাকটা আয়াত পুরোপুরি মেনে নেয়। তারপর জানিয়ে দেয়, তখন বেলা কতটা গড়িয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Running Nor Asking",
          "bn": "দৌড়েও নয়, চেয়েও নয়"
        },
        "p": [
          {
            "en": "And manas, the thing there was no time for? At-Tabari derives it from naws, which in the speech of the Arabs is drawing back, and explains it as a place to flee to. Al-Baghawi sums the phrase up as neither strength nor flight. Al-Qurtubi lists drawing back, fleeing and being released, and settles on this: they called out seeking release at a time when there was no release for them. As-Sa'di likewise writes that it was no time of release from what they had fallen into, and that there was no relief from what had struck them.",
            "bn": "আর মানাস, যার সময় তখন ছিল না, সেটা কী? তাবারী শব্দটিকে আনেন 'নাওস' থেকে, আরবদের ভাষায় যার মানে পিছিয়ে যাওয়া। মানাসের অর্থ তিনি করেন পালানোর জায়গা। বাগাভী পুরো কথাটার সার দেন এভাবে: না শক্তি, না পলায়ন। কুরতুবী বলেন পিছিয়ে যাওয়া, পালানো আর ছাড়া পাওয়ার কথা। তারপর বলেন, তারা ছাড়া পেতে ডেকেছিল এমন সময়ে, যখন তাদের ছাড়া পাওয়ার উপায় নেই। সা'দীও লেখেন, যে বিপদে তারা পড়েছিল তা থেকে ছাড়া পাওয়ার সময় সেটা ছিল না, আর যা তাদের উপর এসে পড়েছিল তা থেকে কোনো স্বস্তিও ছিল না।"
          },
          {
            "en": "Two reports, given without a chain in the commentaries read here, make manas itself the shout. Al-Kalbi, in al-Qurtubi, has hard-pressed fighters cry it to each other, meaning flee, and cry it again when the punishment came; al-Baghawi relays the like from Ibn 'Abbas (RA) about the disbelievers of Makkah at Badr. Al-Qushayri, also in al-Qurtubi, finds it far-fetched that every destroyed generation said that word, and nothing here is built on it.",
            "bn": "দুটি বর্ণনায় মানাস শব্দটাই ছিল চিৎকার, তবে এখানে পড়া তাফসীরে এগুলোর কোনো সনদ দেওয়া নেই। কুরতুবীর উদ্ধৃতিতে কালবী বলেন, যুদ্ধে কোণঠাসা হলে তারা একে অন্যকে এ শব্দে ডাকত, মানে পালাও, আর আযাব এলেও তা-ই বলেছিল; বাগাভী ইবন আব্বাস (রাঃ) থেকে বদরে মক্কার কাফিরদের নিয়ে কাছাকাছি কথা আনেন। কুরতুবীরই উদ্ধৃতিতে কুশায়রীর আপত্তি: ধ্বংস হওয়া প্রতিটি প্রজন্মই এ শব্দ বলত, এমন কথা মেনে নেওয়া কঠিন। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The early glosses fall into two groups. Some shut the way of the feet. At-Tamimi asked Ibn 'Abbas (RA) about the phrase, and in at-Tabari the answer is that it was no time for leaping away or for flight. Ad-Dahhak too says flight, and Ibn Zayd speaks of a place of rescue. Others shut the way of the voice. Through 'Ali ibn Abi Talha, Ibn 'Abbas says it was no time for being helped, and Zayd ibn Aslam says there is no calling out when it is not the time for calling. Ibn Kathir's wording of at-Tamimi's report has both, calling and flight.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো দুই ভাগে পড়ে। কিছু ব্যাখ্যা পায়ের পথ বন্ধ করে। তামীমী কথাটা নিয়ে ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করেছিলেন। তাবারীর বর্ণনায় উত্তরটা হলো, সেটা লাফিয়ে সরে যাওয়ার সময় ছিল না, পালানোরও না। দাহহাকও বলেন পালানোর কথা, আর ইবন যায়দ বলেন বেঁচে যাওয়ার আশ্রয়ের কথা। অন্য কিছু ব্যাখ্যা বন্ধ করে গলার পথ। আলী ইবন আবি তালহার সূত্রে ইবন আব্বাস বলেন, সেটা সাহায্য পাওয়ার সময় ছিল না। যায়দ ইবন আসলাম বলেন, ডাকার সময় না হলে কোনো ডাক নেই। তামীমীর বর্ণনাটি ইবন কাসীর যে ভাষায় আনেন, তাতে ডাকা আর পালানো দুটোই আছে।"
          },
          {
            "en": "As-Suddi puts the two side by side: when the punishment came down on them, they could neither go back to repentance nor flee from the punishment. Mujahid, in Ibn Kathir's wording, does the same with two nouns, neither fleeing nor being answered. At-Tabari gives the reason. The word of punishment had already come due upon them, so they repented when repentance would not help, and asked to be let off at an hour when nobody is. The grouping into feet and voice is this article's own. The glosses belong to the names beside them.",
            "bn": "সুদ্দী দুটোকে পাশাপাশি আনেন: আযাব যখন তাদের উপর নেমে এল, তখন তারা না পারল তওবায় ফিরতে, না পারল আযাব থেকে পালাতে। ইবন কাসীরের বর্ণনায় মুজাহিদও দুই শব্দে তা-ই বলেন: না পালানো, না সাড়া পাওয়া। কারণটা দেন তাবারী। আযাবের ফয়সালা তাদের উপর আগেই অবধারিত হয়ে গেছে। তাই তারা তওবা করল এমন সময়ে, যখন তওবা কাজে আসে না। রেহাই চাইল এমন সময়ে, যখন রেহাই দেওয়া হয় না। পা আর গলা, এই ভাগটা এ লেখার নিজের। ব্যাখ্যাগুলো যাঁদের নামে বলা হয়েছে, তাঁদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Their Words Are Heard",
          "bn": "যেখানে সেই কথাগুলো শোনা যায়"
        },
        "p": [
          {
            "en": "Ibn Kathir sets 21:12 and 21:13 beside this verse, where a town's people sense Allah's might and run, and are told not to run. That scene shows the feet, as this verse gives the voice, and its details are in the articles on 21:11 and 21:14. As for hadith, none of the commentaries read here attaches a saying of the Prophet ﷺ to the meaning of 38:3.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে রাখেন ২১:১২ ও ২১:১৩ আয়াত। সেখানে এক জনপদের মানুষ আল্লাহর শাস্তি টের পেয়ে দৌড়াতে থাকে, আর তাদের বলা হয় না দৌড়াতে। ওই দৃশ্যে আছে পা, আর এখানে গলা। সেখানকার খুঁটিনাটি আছে ২১:১১ ও ২১:১৪ আয়াতের লেখায়। হাদীসের কথা বললে, এখানে পড়া কোনো তাফসীর ৩৮:৩ আয়াতের অর্থের সঙ্গে নবীজি ﷺ-এর কোনো বাণী যুক্ত করে না।"
          },
          {
            "en": "Two other places, linked here by this article and not by the commentaries on 38:3, let the words be heard. In 40:84 nations facing Allah's might declare that they believe in Him alone, and 40:85 says it did not benefit them. In 10:90 Pharaoh speaks as the water closes over him, and 10:91 replies: now? Those stories are told under 40:85 and 10:90. The people of Yunus (AS), in 10:98, are the town whose faith did benefit it, and why is discussed there. Beside all of these, 38:3 is the barest. It keeps the sound and leaves out the sentence.",
            "bn": "আরও দুটি জায়গায় কথাগুলো শোনা যায়। যোগসূত্রটা এ লেখার, ৩৮:৩ আয়াতের তাফসীরগুলোর নয়। ৪০:৮৪ আয়াতে কিছু জাতি আল্লাহর শাস্তির মুখে বলে ওঠে, তারা এক আল্লাহর উপর ঈমান আনল। ৪০:৮৫ জানায়, তাতে তাদের লাভ হয়নি। ১০:৯০ আয়াতে পানি যখন ফেরাউনকে গ্রাস করছে, তখন সে কথা বলে, আর ১০:৯১ জবাব দেয়: এখন? এ দুই ঘটনা আছে ৪০:৮৫ ও ১০:৯০ আয়াতের লেখায়। ১০:৯৮ আয়াতে আছে ইউনুস (আঃ)-এর কওম, যাদের ঈমান কাজে এসেছিল। কেন, সে আলোচনা সেখানেই। এগুলোর পাশে ৩৮:৩ সবচেয়ে সংক্ষিপ্ত। আওয়াজটা সে রেখে দেয়, কথাগুলো বাদ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Voice, Used Early",
          "bn": "একই গলা, সময় থাকতে"
        },
        "p": [
          {
            "en": "The article on 38:2 tells how as-Sa'di heard in this verse a warning to its first listeners, given while they could still heed it. The Muyassar's wording leans on the hour as well. It was not, it says, a time for repentance to be accepted, nor a time for flight and release. So the question the verse leaves with a reader is not how loudly those nations called. It is what an ordinary, quiet hour is being used for.",
            "bn": "সা'দী কীভাবে এ আয়াতে প্রথম শ্রোতাদের জন্য সতর্কবাণী শুনেছেন, যা দেওয়া হয়েছিল মেনে চলার সময় থাকতেই, তা আছে ৩৮:২ আয়াতের লেখায়। মুয়াসসারের কথাতেও জোরটা পড়ে সময়ের উপর। তাতে আছে, সেটা তওবা কবুলের সময় ছিল না, পালানো বা ছাড়া পাওয়ার সময়ও না। তাই ওই জাতিগুলো কত জোরে ডেকেছিল, আয়াত পাঠকের সামনে সে প্রশ্ন রাখে না। প্রশ্নটা হলো, একটা সাধারণ, শান্ত সময় কী কাজে লাগছে।"
          },
          {
            "en": "It also asks for care with others. The verse speaks of nations upon whom, in at-Tabari's words, the word of punishment had come due, and only Allah knows that of anyone. So it gives no one the right to say of another person's cry, in an earthquake, a hospital corridor or a sinking boat, that it came too late. What we can do for someone in distress is help, and call on Allah beside them.",
            "bn": "অন্যদের ব্যাপারেও আয়াতটি আমাদের সাবধান হতে শেখায়। আয়াতে সেই জাতিগুলোর কথা, তাবারীর ভাষায় যাদের উপর আযাবের ফয়সালা অবধারিত হয়ে গিয়েছিল। কার বেলায় তা হয়েছে, জানেন শুধু আল্লাহ। তাই ভূমিকম্পে, হাসপাতালের বারান্দায় বা ডুবন্ত নৌকায় কারও আর্তনাদ শুনে সেটা দেরিতে এসেছে বলার অধিকার এ আয়াত কাউকে দেয় না। বিপন্ন মানুষের জন্য আমরা যা পারি তা হলো সাহায্য করা, আর তার পাশে দাঁড়িয়ে আল্লাহকে ডাকা।"
          },
          {
            "en": "For ourselves, the two wishes inside that cry can be separated while things are quiet. Ask for help with what hurts, and ask, as a request of its own, to be brought back. Neither needs a raised voice. The article on 38:5 dwells on the One who hears every need at once. So choose an ordinary hour today, one with nothing falling, and say the sentence you would shout if something were. Then take one step in the direction it points, while there is still ground to walk on.",
            "bn": "নিজেদের বেলায়, ওই আর্তনাদের ভেতরের দুই চাওয়াকে শান্ত সময়ে আলাদা করে নেওয়া যায়। যা কষ্ট দিচ্ছে তার জন্য সাহায্য চান। আর আলাদা করে চান, আল্লাহ যেন আপনাকে তাঁর দিকে ফিরিয়ে নেন। কোনোটার জন্যই গলা চড়াতে হয় না। যিনি একসঙ্গে সবার প্রয়োজন শোনেন, তাঁর কথা আছে ৩৮:৫ আয়াতের লেখায়। তাই আজ একটা সাধারণ মুহূর্ত বেছে নিন, যখন কিছুই ভেঙে পড়ছে না। বিপদে পড়লে যে কথাটা চিৎকার করে বলতেন, এখনই তা বলে ফেলুন। তারপর কথাটা যেদিকে ডাকে, সেদিকে এক পা এগিয়ে যান, পায়ের নিচে মাটি থাকতে থাকতে।"
          }
        ]
      }
    ]
  },
  "38:4": {
    "sections": [
      {
        "h": {
          "en": "Ten Words, Two Movements",
          "bn": "দশ শব্দ, দুই ধাপ"
        },
        "p": [
          {
            "en": "The verse has ten Arabic words and moves in two steps. Wa-'ajibu an ja'ahum mundhirun minhum: and they wondered that a warner had come to them from among themselves. Then wa-qala al-kafiruna hadha sahirun kadhdhab: and the disbelievers said, this is a magician, a liar. The first clause reports an inner reaction, the second a spoken charge. It follows 38:2, where those who disbelieve are in pride and dissension, and 38:3, on the generations destroyed before them; those two verses are left here to their own place.",
            "bn": "আয়াতটিতে আরবি শব্দ দশটি, আর তা এগোয় দুই ধাপে। ওয়া আজিবূ আন জাআহুম মুনযিরুম মিনহুম: আর তারা বিস্মিত হলো যে তাদের কাছে তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছে। তারপর ওয়া কালাল কাফিরূনা হাযা সাহিরুন কাযযাব: আর কাফিররা বলল, এ তো এক জাদুকর, মিথ্যাবাদী। প্রথম অংশে মনের একটা প্রতিক্রিয়া, দ্বিতীয় অংশে মুখে উচ্চারিত অভিযোগ। আয়াতটি এসেছে ৩৮:২-এর পরে, যেখানে কাফিরদের আত্মম্ভরিতা আর বিরোধিতার কথা, এবং ৩৮:৩-এর পরে, যেখানে আগের ধ্বংস হওয়া জনপদের কথা। ওই দুই আয়াতের আলোচনা যার যার জায়গাতেই থাকল।"
          },
          {
            "en": "Who are 'they'? Al-Baghawi answers directly: the disbelievers whom Allah mentioned in His words, rather those who disbelieve, that is, in 38:2. Al-Qurtubi records two ways of joining the verse to what precedes it. In one, it continues 38:2: they are in pride and dissension, and they wondered, with 38:3 standing between as a parenthesis. In the other, it is a fresh start, meaning: and part of their ignorance is that they made a show of wonder that a warner had come to them from among themselves.",
            "bn": "এখানে 'তারা' কারা? বাগাভী সরাসরি উত্তর দেন: সেই কাফিররা, যাদের কথা আল্লাহ বলেছেন 'বরং যারা কুফরি করেছে' কথাটিতে, অর্থাৎ ৩৮:২ আয়াতে। আগের আয়াতের সঙ্গে এ আয়াতকে কীভাবে জোড়া যায়, কুরতুবী তার দুটি পথ উল্লেখ করেন। একটি মতে আয়াতটি ৩৮:২-এরই ধারাবাহিকতা: তারা আত্মম্ভরিতা ও বিরোধিতায় আছে, আর তারা বিস্মিত হলো। মাঝখানের ৩৮:৩ তখন কথার ফাঁকে বসানো আলাদা একটা বাক্য। অন্য মতে এখান থেকে নতুন কথা শুরু, যার অর্থ: তাদের অজ্ঞতারই একটা দিক হলো, তাদেরই মধ্য থেকে সতর্ককারী আসায় তারা বিস্ময় দেখাল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Angel From the Sky",
          "bn": "আকাশ থেকে ফেরেশতা নয়"
        },
        "p": [
          {
            "en": "At-Tabari names the people and the cause of their surprise. These polytheists of Quraysh, he says, wondered that a warner had come to them from among themselves, warning them of Allah's might for their disbelief in Him, and that no angel had come to them from the sky with it. Their expectation, in his reading, was of a messenger from heaven; what arrived was a man of their own. He adds that the people of interpretation said the same, and cites Qatada, through his chain, naming the warner as Muhammad ﷺ.",
            "bn": "কারা বিস্মিত হয়েছিল আর কেন, তাবারী দুটোই বলে দেন। কুরাইশের এই মুশরিকরা অবাক হয়েছিল, কারণ তাদের কুফরির জন্য আল্লাহর পাকড়াও সম্পর্কে সতর্ক করতে যিনি এলেন, তিনি তাদেরই একজন। আকাশ থেকে কোনো ফেরেশতা এ বার্তা নিয়ে আসেনি। তাবারীর ব্যাখ্যায় তাদের প্রত্যাশা ছিল আসমানি কোনো দূত, অথচ এলেন তাদের নিজেদেরই একজন মানুষ। তিনি জানান, তাফসীরের আলেমগণও এমনটাই বলেছেন। এরপর নিজের সনদে কাতাদার কথা আনেন: সতর্ককারী হলেন মুহাম্মাদ ﷺ।"
          },
          {
            "en": "Ibn Kathir frames the verse as Allah telling of the idolaters' wonder that the Messenger sent to them was a human being. He explains minhum as a human being like themselves, and sets beside it 10:2: is it a wonder for people that We revealed to a man from among them, warn the people? That verse ends, as this one does, with the disbelievers' charge, there in the words indeed this is a clear magician. The two verses carry the same surprise and meet it with the same accusation.",
            "bn": "ইবন কাসীরের ব্যাখ্যায় আয়াতটি আল্লাহর দেওয়া এক খবর: মুশরিকরা অবাক হয়েছিল, কারণ তাদের কাছে পাঠানো রাসূল একজন মানুষ। মিনহুম শব্দের অর্থ তিনি করেন, তাদেরই মতো একজন মানুষ। পাশে রাখেন ১০:২ আয়াত: মানুষের কাছে কি এটা আশ্চর্যের বিষয় যে আমি তাদেরই একজনের কাছে ওহি পাঠিয়েছি, মানুষকে সতর্ক করো? সে আয়াতও এ আয়াতের মতোই শেষ হয় কাফিরদের অভিযোগ দিয়ে। সেখানে তাদের কথা: এ তো নিশ্চয়ই এক স্পষ্ট জাদুকর। দুই আয়াতেই একই বিস্ময়, আর জবাবে একই অভিযোগ।"
          },
          {
            "en": "The Muyassar, which treats 38:4 together with the next verse, states the surprise plainly: these disbelievers wondered that Allah sent to them a human being from among themselves, to call them to Allah and to make them fear His punishment. The sources consulted here agree on what startled them. It was not a strange message from far away, but a known man carrying it. As-Sa'di, as the next section shows, goes further and calls theirs a wonder at something that was no cause for wonder at all.",
            "bn": "মুয়াসসার ৩৮:৪ আয়াতকে পরের আয়াতের সঙ্গে মিলিয়ে ব্যাখ্যা করে, আর বিস্ময়ের কথাটা সোজাসুজি বলে: এই কাফিররা অবাক হয়েছিল যে আল্লাহ তাদের কাছে তাদেরই মধ্য থেকে একজন মানুষকে পাঠিয়েছেন, যিনি তাদের আল্লাহর দিকে ডাকবেন আর তাঁর শাস্তির ভয় দেখাবেন। এখানে যেসব উৎস দেখা হয়েছে, সবগুলো এ বিষয়ে একমত। দূর থেকে আসা কোনো অদ্ভুত বার্তা তাদের চমকে দেয়নি। চমকে দিয়েছিল চেনা একজন মানুষ, যিনি সে বার্তা বয়ে এনেছেন। পরের অংশে দেখা যাবে, সা'দী আরও এক ধাপ এগিয়ে বলেন: যেখানে বিস্ময়ের কিছুই ছিল না, তারা সেখানেই বিস্মিত হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy Turned Upside Down",
          "bn": "উল্টে দেওয়া রহমত"
        },
        "p": [
          {
            "en": "As-Sa'di reads the surprise against its object. These deniers, he says, wondered at a matter that was no place for wonder: that a warner had come to them from among themselves. He then gives the reasons it was a gift. Being one of them, the warner made it possible for them to learn from him and to know him as he truly was. And because he was of their own people, tribal pride, an-nakhwa al-qawmiyya, would not hold them back from following him. All of this, as-Sa'di concludes, obliged them to gratitude and full submission.",
            "bn": "সা'দী দেখেন, তারা আসলে কী নিয়ে অবাক হয়েছিল। তাঁর কথায়, এই অস্বীকারকারীরা এমন এক বিষয়ে অবাক হয়েছিল, যা মোটেও অবাক হওয়ার জায়গা নয়: তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছেন। কেন এটা ছিল নিয়ামত, তিনি তার কারণও বলেন। সতর্ককারী তাদেরই একজন বলে তাঁর কাছ থেকে শেখা সহজ, আর তাঁকে সত্যিকারভাবে চেনাও সম্ভব। আবার তিনি তাদের নিজেদের কওমের লোক, তাই গোত্রীয় অহমিকা, আন-নাখওয়াতুল কওমিয়্যা, তাঁকে অনুসরণ করার পথে বাধা হওয়ার কথা নয়। সা'দীর উপসংহার: এসব কারণে তাদের উচিত ছিল শোকর আদায় করা আর পুরোপুরি আনুগত্য করা।"
          },
          {
            "en": "Then comes his key phrase: but they reversed the matter, 'akasu al-qadiyya. What should have drawn them in became their objection. Their wonder, he says, was a wonder of denial, ta'ajjub inkar, not of honest curiosity, and out of their disbelief and wrongdoing they said: this is a magician, a liar. In his reading the verse moves from a feeling to a verdict, and the verdict is theirs. He gives it no weight; he presents it as what disbelief and wrongdoing produced.",
            "bn": "এরপর আসে তাঁর মূল কথাটি: কিন্তু তারা বিষয়টাকে উল্টে দিল, আকাসুল কাদিয়্যা। যা তাদের কাছে টানার কথা ছিল, সেটাই হয়ে গেল তাদের আপত্তি। সা'দী বলেন, তাদের বিস্ময় ছিল অস্বীকারের বিস্ময়, তাআজ্জুবু ইনকার। সরল কৌতূহল সেখানে ছিল না। নিজেদের কুফরি আর জুলুম থেকেই তারা বলল: এ তো এক জাদুকর, মিথ্যাবাদী। তাঁর ব্যাখ্যায় আয়াতটি একটা অনুভূতি থেকে একটা রায়ে গিয়ে পৌঁছায়, আর রায়টা তাদের নিজেদের দেওয়া। সা'দী সে রায়কে কোনো গুরুত্ব দেন না। তিনি দেখান, কুফরি আর জুলুম থেকে এর জন্ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Glossing the Two Charges",
          "bn": "দুই অভিযোগের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses both words. A sahir, a magician, is a person who brings embellished speech, al-kalam al-mumawwah, with which he deceives people. He adds a second explanation, introduced with it is said and not tied to a named authority: a person who by his magic separates a father from his son and a man from his wife. Kadhdhab, a liar, he explains as lying in the claim of prophethood. These glosses explain what the accusers meant by their words. They describe the accusation, not the person accused.",
            "bn": "কুরতুবী দুটো শব্দেরই ব্যাখ্যা দেন। সাহির, অর্থাৎ জাদুকর, হলো সে, যে চাকচিক্যময় কথা আনে, আল-কালামুল মুমাওয়াহ, আর তা দিয়ে মানুষকে ধোঁকা দেয়। এর সঙ্গে তিনি আরেকটি ব্যাখ্যা জুড়ে দেন 'বলা হয়' কথাটি দিয়ে, কোনো নির্দিষ্ট আলেমের নাম না নিয়ে: যে জাদুর জোরে বাবা আর ছেলের মধ্যে, স্বামী আর স্ত্রীর মধ্যে বিচ্ছেদ ঘটায়। কাযযাব, অর্থাৎ মিথ্যাবাদী, তাঁর ব্যাখ্যায় নবুওয়াতের দাবিতে মিথ্যা বলা। এসব ব্যাখ্যা জানায়, অভিযোগকারীরা তাদের কথায় কী বোঝাতে চেয়েছিল। এগুলো অভিযোগের বর্ণনা, অভিযুক্তের নয়।"
          },
          {
            "en": "The Muyassar gives the charge a slightly different shape. They said, it reports, that he is not a messenger at all; rather he is lying in what he says, and a magician to his people, sahir li-qawmihi. Its wording ties the alleged magic to his own community. Al-Qurtubi's two glosses differ from each other in a similar way: the first places the supposed sorcery in deceptive speech, the second in households pulled apart. All three are reports of what the accusers meant, gathered by the commentators who record them.",
            "bn": "মুয়াসসার অভিযোগটাকে একটু অন্যভাবে সাজায়। তাদের কথা ছিল, সে কোনো রাসূলই নয়। বরং সে নিজের কথায় মিথ্যাবাদী, আর নিজের কওমের জন্য এক জাদুকর, সাহিরুন লি-কাওমিহি। এ ভাষায় কথিত জাদুটা জুড়ে যায় তাঁর নিজের কওমের সঙ্গে। কুরতুবীর দুই ব্যাখ্যার মধ্যেও এমন একটা পার্থক্য আছে। প্রথমটিতে কথিত জাদু চাকচিক্যময় কথায়, দ্বিতীয়টিতে ভেঙে যাওয়া সংসারে। তিনটিই আসলে অভিযোগকারীরা কী বোঝাতে চেয়েছিল, তার বিবরণ। তাফসীরকারেরা সেগুলো সংগ্রহ করে লিখে রেখেছেন।"
          },
          {
            "en": "Who is meant by this one? The verse says only hadha. At-Tabari explains: those who denied the oneness of Allah said this, meaning Muhammad ﷺ, is a magician and a liar. He supports it with two earlier reports: Qatada, on the first clause, saying the warner is Muhammad ﷺ, and as-Suddi, on the words sahirun kadhdhab, saying the same. Al-Baghawi calls the warner a messenger from among themselves. The translation's bracketed gloss naming the Prophet ﷺ rests, in the sources consulted here, on at-Tabari and the authorities he cites.",
            "bn": "'এ' বলতে কাকে বোঝানো হয়েছে? আয়াতে শুধু আছে হাযা। তাবারী ব্যাখ্যা করেন: যারা আল্লাহর একত্ব অস্বীকার করত, তারা বলেছিল, এ, অর্থাৎ মুহাম্মাদ ﷺ, এক জাদুকর ও মিথ্যাবাদী। এর সমর্থনে তিনি আগেই দুটি বর্ণনা এনেছেন। প্রথম অংশ সম্পর্কে কাতাদা বলেন, সতর্ককারী হলেন মুহাম্মাদ ﷺ। সাহিরুন কাযযাব শব্দ দুটি সম্পর্কে সুদ্দীও একই কথা বলেন। বাগাভী সতর্ককারীকে বলেন তাদের নিজেদের মধ্য থেকে আসা একজন রাসূল। অনুবাদে বন্ধনীর ভেতরে নবী ﷺ-এর নাম বসানো আছে। এখানে দেখা উৎসগুলোর মধ্যে এর ভিত্তি তাবারী আর তাঁর উদ্ধৃত আলেমদের বক্তব্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Room for One Beside Abu Talib",
          "bn": "আবু তালিবের পাশের আসন"
        },
        "p": [
          {
            "en": "The commentators tie the surah's opening to an occasion. Ibn Kathir, in the English abridgement, reports it through Ibn Jarir from Ibn 'Abbas (RA), and says Ahmad and an-Nasa'i recorded something similar, with a verdict from at-Tirmidhi. At-Tirmidhi's wording, number 3232 in his Jami', reads in full: Ibn 'Abbas said: Abu Talib fell ill, and Quraysh came to him, and the Prophet ﷺ came to him. Beside Abu Talib there was room for one man to sit, and Abu Jahl stood up to keep him from it. They complained about him to Abu Talib, who said: My nephew, what do you want from your people?",
            "bn": "তাফসীরকারেরা সূরার শুরুটাকে একটা ঘটনার সঙ্গে যুক্ত করেন। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে ঘটনাটি এসেছে ইবন জারীরের সূত্রে, ইবন আব্বাস (রাঃ) থেকে। ইবন কাসীর জানান, আহমাদ ও নাসাঈও প্রায় একই রকম বর্ণনা করেছেন, আর তিরমিযীর দেওয়া মানও উল্লেখ করেন। তিরমিযীর জামি'-তে ৩২৩২ নম্বরে বর্ণনাটি পুরোটা এরকম: ইবন আব্বাস বলেন, আবু তালিব অসুস্থ হলেন। কুরাইশরা তাঁর কাছে এল, নবী ﷺ-ও এলেন। আবু তালিবের পাশে একজন মানুষ বসার মতো জায়গা ছিল। আবু জাহল উঠে দাঁড়াল, যাতে তিনি সেখানে বসতে না পারেন। তারা আবু তালিবের কাছে তাঁর নামে নালিশ করল। আবু তালিব বললেন: ভাতিজা, তুমি তোমার কওমের কাছে কী চাও?"
          },
          {
            "en": "He said: I want one word from them, by which the Arabs will submit to them and the non-Arabs will pay them the jizya. He said: One word? He said: One word. He said: O uncle, let them say: there is no god but Allah. They said: One god? We have not heard of this in the latest religion; this is nothing but a fabrication. He said: So the Qur'an was revealed about them: Sad, by the Qur'an full of reminder; rather those who disbelieve are in pride and dissension, up to: we have not heard of this in the latest religion; this is nothing but a fabrication.",
            "bn": "তিনি বললেন: আমি তাদের কাছে একটিমাত্র কথা চাই, যার বদৌলতে আরবরা তাদের অনুগত হবে আর অনারবরা তাদের জিযয়া দেবে। আবু তালিব বললেন: একটিমাত্র কথা? তিনি বললেন: একটিমাত্র কথা। তিনি বললেন: চাচা, তারা বলুক, লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই। তারা বলল: এক ইলাহ? সর্বশেষ ধর্মমতে আমরা এমন কথা শুনিনি, এ তো মনগড়া কথা ছাড়া কিছু নয়। তিনি বলেন: তখন তাদের সম্পর্কে কুরআন নাজিল হলো: সোয়াদ, উপদেশপূর্ণ কুরআনের শপথ, বরং যারা কুফরি করেছে তারা আত্মম্ভরিতা ও বিরোধিতায় লিপ্ত, এখান থেকে এ কথা পর্যন্ত: সর্বশেষ ধর্মমতে আমরা এমন কথা শুনিনি, এ তো মনগড়া কথা ছাড়া কিছু নয়।"
          },
          {
            "en": "At the end of the narration on the page consulted here, at-Tirmidhi says: this hadith is hasan sahih. The English abridgement of Ibn Kathir reports his verdict as hasan; the grading given here is the one on the Tirmidhi page itself. In at-Tirmidhi's wording the revelation runs from 38:1 to 38:7, and so includes this verse. Ibn Kathir's report through Ibn Jarir carries it to the words they have not yet tasted My punishment, in 38:8. Ma'arif al-Qur'an, citing Ibn Kathir, tells the same occasion and names Abu Jahl among the chiefs present.",
            "bn": "এখানে দেখা পৃষ্ঠায় বর্ণনার শেষে তিরমিযী বলেন: এ হাদিস হাসান সহীহ। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে তাঁর মন্তব্য এসেছে শুধু হাসান বলে। এখানে মানটা নেওয়া হয়েছে তিরমিযীর পৃষ্ঠা থেকেই। তিরমিযীর বর্ণনায় নাজিল হওয়া অংশটা ৩৮:১ থেকে ৩৮:৭ পর্যন্ত, কাজেই এ আয়াতও তার ভেতরে। ইবন জারীরের সূত্রে ইবন কাসীরের বর্ণনায় অংশটা আরও এগিয়ে যায় 'তারা এখনো আমার শাস্তির স্বাদ পায়নি' কথাটি পর্যন্ত, অর্থাৎ ৩৮:৮ আয়াত পর্যন্ত। মাআরিফুল কুরআন ইবন কাসীরের বরাতে একই ঘটনা বলে, আর উপস্থিত নেতাদের মধ্যে আবু জাহলের নাম উল্লেখ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gods Received From the Fathers",
          "bn": "বাপ-দাদার কাছ থেকে পাওয়া উপাস্য"
        },
        "p": [
          {
            "en": "Why should a call to worship Allah alone have struck them as so strange? Ibn Kathir reads 38:4 together with the question that follows in 38:5, has he made the gods into a single God? He explains that they rejected this and were astonished at the idea of leaving shirk, because they had received the worship of idols from their fathers and their hearts had drunk it in. When the Messenger ﷺ called them to strip that from their hearts and to single Allah out in His oneness, they found it enormous, and wondered at it.",
            "bn": "শুধু আল্লাহর ইবাদতের ডাক তাদের কাছে এত অদ্ভুত লাগল কেন? ইবন কাসীর ৩৮:৪ আয়াতকে পড়েন ৩৮:৫ আয়াতের প্রশ্নটির সঙ্গে মিলিয়ে: সে কি সব ইলাহকে এক ইলাহ বানিয়ে ফেলেছে? তাঁর ব্যাখ্যা, তারা এ কথা মানতে পারেনি, শিরক ছাড়ার কথায় হতবাক হয়েছিল। কারণ মূর্তিপূজা তারা পেয়েছিল বাপ-দাদার কাছ থেকে, আর তা তাদের অন্তরে মিশে গিয়েছিল। রাসূল ﷺ যখন তাদের ডাকলেন অন্তর থেকে সেটা ঝেড়ে ফেলতে আর আল্লাহকে এক ও একক বলে মানতে, তাদের কাছে ব্যাপারটা বিরাট মনে হলো, আর তারা বিস্মিত হলো।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its account of the meeting with Abu Talib, adds a remark on what the complaint was about. The chiefs said the Prophet ﷺ spoke ill of their objects of worship. The truth of the matter, it says, was that he said nothing more about the idols than that they were insensate and lifeless, that they had not created them or provided for them, and that nothing able to benefit or harm them was in their control. By that account, what the chiefs called insult was a plain statement of what the idols could not do.",
            "bn": "আবু তালিবের কাছে সেই বৈঠকের বিবরণ দিতে গিয়ে মাআরিফুল কুরআন জানায়, নালিশটা আসলে কী নিয়ে ছিল। নেতারা বলেছিল, নবী ﷺ তাদের উপাস্যদের নিন্দা করেন। মাআরিফুল কুরআনের মতে আসল কথা হলো, মূর্তিগুলো সম্পর্কে তিনি শুধু এটুকুই বলেছিলেন: সেগুলো অনুভূতিহীন, প্রাণহীন। সেগুলো তাদের সৃষ্টি করেনি, রিজিকও দেয় না, আর তাদের উপকার বা ক্ষতি করার কোনো ক্ষমতা সেগুলোর হাতে নেই। এ বিবরণ অনুযায়ী, নেতারা যাকে অপমান বলছিল, তা ছিল মূর্তিগুলো কী পারে না তার সাদামাটা বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Words, Not a Verdict",
          "bn": "তাদের কথা, কোনো রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports the reaction of a particular group, the polytheists of Quraysh whom at-Tabari names, to the Prophet ﷺ in his own time. It speaks only of what it names, and it licenses nothing against any living person or community. It is not a verdict on any people today, nor on anyone who has not yet accepted the message, nor on the descendants of those who said it. Ibn Kathir's text includes words of censure against those deniers; this article reports his explanation and does not repeat them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি নির্দিষ্ট দলের প্রতিক্রিয়ার খবর দেয়: নবী ﷺ-এর নিজের যুগে কুরাইশের সেই মুশরিকরা, তাবারী যাদের নাম নেন। আয়াতে যতটুকু আছে, কথা ততটুকুই। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ থেকে মেলে না। আজকের কোনো জাতির উপর এটা কোনো রায় নয়। যারা এখনো বার্তাটি গ্রহণ করেনি, তাদের উপরও নয়। যারা কথাগুলো বলেছিল, তাদের বংশধরদের উপরও নয়। ইবন কাসীরের লেখায় ওই অস্বীকারকারীদের প্রতি নিন্দার কিছু শব্দ আছে। এ লেখা তাঁর ব্যাখ্যাটুকু জানায়, সে শব্দগুলো আর উদ্ধৃত করে না।"
          },
          {
            "en": "Nor does the verse lend any weight to the slander it quotes. Magician and liar are the disbelievers' words, introduced by wa-qala al-kafiruna, and al-Qurtubi's glosses explain what they meant by them, not what was true. The verse should not be turned around and used to call others magicians or liars because they bring an unwelcome message or because they disagree. The people in this verse reached for a label when they had no answer; repeating their method in another cause would only repeat their error.",
            "bn": "আয়াতটি অপবাদটা উদ্ধৃত করেছে ঠিকই, কিন্তু তাতে অপবাদের পক্ষে কোনো সমর্থন নেই। জাদুকর আর মিথ্যাবাদী কাফিরদের মুখের কথা, যার শুরু ওয়া কালাল কাফিরূনা দিয়ে। কুরতুবীর ব্যাখ্যা জানায়, এ কথায় তারা কী বোঝাতে চেয়েছিল, কথাটা সত্য ছিল কি না তা নয়। কেউ অপ্রিয় কোনো বার্তা আনলে বা দ্বিমত করলে, আয়াতটিকে উল্টো ঘুরিয়ে তাকে জাদুকর বা মিথ্যাবাদী বলার কাজে লাগানো ঠিক নয়। এ আয়াতের লোকেরা জবাব না পেয়ে একটা তকমার আশ্রয় নিয়েছিল। অন্য কোনো উদ্দেশ্যে সেই একই পথ ধরলে তাদের ভুলটাই আবার করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Truth Wears a Familiar Face",
          "bn": "সত্য যখন চেনা মুখে আসে"
        },
        "p": [
          {
            "en": "What remains for the reader is the reversal as-Sa'di names. The very things that should have opened them to the warning, that the warner was near, known and of their own people, became the grounds of their refusal. The pattern is worth noticing in ourselves. It is often easier to accept a hard truth from a distant authority than from a brother, a colleague or a neighbour, and this verse, read slowly, warns against that habit as much as it records an old refusal.",
            "bn": "পাঠকের জন্য থেকে যায় সা'দীর দেখানো সেই উল্টে দেওয়ার কথা। সতর্ককারী কাছের মানুষ, চেনা মানুষ, তাদের নিজেদের কওমের লোক। এসব কারণে সতর্কবাণীর দিকে তাদের মন খুলে যাওয়ার কথা ছিল। অথচ ঠিক এগুলোই হয়ে গেল প্রত্যাখ্যানের কারণ। এ ধরনটা নিজেদের মধ্যেও খেয়াল করার মতো। দূরের কোনো বড় ব্যক্তির মুখে কঠিন সত্য মেনে নেওয়া অনেক সময় সহজ লাগে। ভাই, সহকর্মী বা প্রতিবেশীর মুখে সেটা মানা কঠিন। ধীরে পড়লে এ আয়াত পুরোনো এক প্রত্যাখ্যানের খবর যেমন দেয়, তেমনি এ অভ্যাস সম্পর্কে সতর্কও করে।"
          },
          {
            "en": "The verse also shows how quickly a feeling hardens into a charge. Wonder came first, then two words that closed the matter without engaging it. A reader can put two questions to themselves. When a reminder comes from someone ordinary, do I listen to what is said? And when a call unsettles what I inherited, do I examine the inheritance, or reach, as they did, for a label? The ten words of this verse leave those questions with whoever reads them, and expect an honest answer.",
            "bn": "একটা অনুভূতি কত দ্রুত অভিযোগে পরিণত হয়, আয়াতটি তাও দেখায়। প্রথমে এল বিস্ময়, তারপর দুটি শব্দ, যা বিষয়টার ভেতরে না ঢুকেই আলোচনা শেষ করে দিল। পাঠক নিজেকে দুটি প্রশ্ন করতে পারেন। খুব সাধারণ কারও কাছ থেকে কোনো উপদেশ এলে আমি কি কথাটা মন দিয়ে শুনি? আর কোনো ডাক যখন উত্তরাধিকারসূত্রে পাওয়া কিছুকে নাড়া দেয়, আমি কি সেই উত্তরাধিকার যাচাই করি, নাকি তাদের মতো একটা তকমার দিকে হাত বাড়াই? এ আয়াতের দশটি শব্দ প্রশ্নগুলো পাঠকের হাতেই রেখে যায়, আর সৎ উত্তরের অপেক্ষা করে।"
          }
        ]
      }
    ]
  },
  "38:5": {
    "sections": [
      {
        "h": {
          "en": "Four Words, Then Four More",
          "bn": "চার শব্দ, তারপর আরও চার"
        },
        "p": [
          {
            "en": "A-ja'ala al-alihata ilahan wahida: has he made the gods one God? Inna hadha la-shay'un 'ujab: this is indeed a strange thing. The verse has eight Arabic words, four for the question and four for the verdict on it. At-Tabari says who is talking: the same disbelievers who had just said that Muhammad ﷺ was a magician and a liar. So the speech that opened in 38:4 runs on here, and all of this verse, question and verdict alike, is their speech, which the Qur'an is quoting.",
            "bn": "আজাআলাল আলিহাতা ইলাহাও ওয়াহিদা: সে কি সব উপাস্যকে একটিমাত্র উপাস্য বানিয়ে ফেলল? ইন্না হাযা লাশাইউন উজাব: এ তো বড় আজব ব্যাপার। আরবিতে শব্দ আটটি, চারটিতে প্রশ্ন আর চারটিতে সেই প্রশ্নের উপর রায়। কথাটা কারা বলছে, তাবারী তা জানিয়ে দেন: একটু আগে যে কাফিরেরা মুহাম্মাদ ﷺ-কে যাদুকর ও মিথ্যুক বলেছিল, তারাই। ৩৮:৪-এ শুরু হওয়া কথাটা তাই এখানেও চলছে। এ আয়াতের প্রশ্ন আর রায় দুটোই তাদের মুখের কথা, কুরআন তা উদ্ধৃত করছে।"
          },
          {
            "en": "In 38:4 they wondered at the man, that a warner should come from among themselves. Here the wonder moves to what he said. As-Sa'di introduces the question as the offence they held against him: how can he forbid taking partners and rivals, and command that worship be kept purely for Allah alone? What counted as the crime, in their eyes, was the call itself. That leaves the question this reflection stays with: what exactly, in that call, did they find so hard to believe?",
            "bn": "৩৮:৪-এ তাদের বিস্ময় ছিল মানুষটিকে নিয়ে: সতর্ককারী কেন তাদেরই একজন? এখানে বিস্ময় সরে আসে তাঁর কথার দিকে। সা'দী প্রশ্নটিকে তুলে ধরেন এভাবে যে তাদের কাছে এটাই ছিল তাঁর অপরাধ: শরিক আর সমকক্ষ বানাতে তিনি নিষেধ করেন কীভাবে, আর কীভাবে আদেশ দেন যে ইবাদত হবে খাঁটি, শুধু এক আল্লাহর জন্য? যে ডাক তিনি দিলেন, তাদের চোখে সেই ডাকটাই দোষ। তাহলে প্রশ্ন দাঁড়ায়, সে ডাকের ঠিক কোন কথাটা তাদের এত অবিশ্বাস্য লাগল? এ লেখা সেই প্রশ্ন ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb With Two Objects",
          "bn": "এক ক্রিয়া, দুই কর্ম"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that ja'ala takes two objects here, and he gives the sense with another verb, sayyara: has he turned the gods into one God? The Muyassar words it the same way: how does he turn the many gods into one? The grammar carries an assumption with it. Before many things can be turned into one, the many have to be there. Their question takes it for granted that the gods are real, and that he has somehow pressed them together.",
            "bn": "কুরতুবী দেখিয়ে দেন, জাআলা ক্রিয়াটি এখানে দুটি কর্ম নিয়েছে। অর্থটা তিনি বলেন আরেকটি ক্রিয়া দিয়ে, সাইয়ারা: সে কি উপাস্যগুলোকে এক উপাস্যে পরিণত করল? মুয়াসসারের ভাষাও তা-ই: এত উপাস্যকে সে কীভাবে এক উপাস্য বানায়? বাক্যের এই গড়নের ভেতরে একটা ধারণা লুকিয়ে আছে। অনেককে এক বানাতে হলে আগে অনেক থাকতে হয়। তাদের প্রশ্ন ধরেই নিয়েছে যে উপাস্যগুলো সত্যি, আর তিনি কোনোভাবে সেগুলোকে চেপে এক করে ফেলেছেন।"
          },
          {
            "en": "That picture is theirs, and it was never his ﷺ. The call was that there is no god but Allah. It does not gather the idols into one; it denies that they were gods at all. When Ibn Kathir restates the question he puts it in those terms: does he claim that the One who is worshipped is only One, with no god but Him? The Qur'an states it plainly elsewhere: your God is one God (16:22), and there is no god except Allah, the One (38:65). This verse quotes their wording without adopting it.",
            "bn": "ছবিটা তাদের বানানো, নবী ﷺ কখনো এমন বলেননি। তাঁর ডাক ছিল: আল্লাহ ছাড়া কোনো ইলাহ নেই। এ কথা মূর্তিগুলোকে জুড়ে এক করে না। বরং বলে, ওগুলো কোনোকালেই ইলাহ ছিল না। ইবন কাসীর প্রশ্নটা নতুন করে বলার সময় এভাবেই বলেন: সে কি দাবি করছে যে মাবুদ কেবল একজন, তিনি ছাড়া কোনো ইলাহ নেই? কুরআন অন্য জায়গায় কথাটা সোজাসুজি বলে: তোমাদের ইলাহ এক ইলাহ (১৬:২২), আর এক আল্লাহ ছাড়া কোনো ইলাহ নেই (৩৮:৬৫)। এ আয়াত তাদের কথা শুধু উদ্ধৃত করে, মেনে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "So Many Voices, One Hearer",
          "bn": "এত কণ্ঠ, শ্রোতা একজন"
        },
        "p": [
          {
            "en": "One account of the strangeness comes from Qatada, through at-Tabari's chain. The idolaters, he says, wondered at being called to Allah alone, and said: one God hears the needs of us all! We have not heard of this in the last religion. The second half is what they go on to say in the surah itself, at 38:7. The first half is Qatada's explanation of what lay under the word strange. On his reading the difficulty was one of hearing: so many people with so many needs, and only One to hear them.",
            "bn": "তাদের কাছে কথাটা এত অদ্ভুত লাগল কেন, তার একটা ব্যাখ্যা আসে কাতাদা থেকে, তাবারীর সনদে। তিনি বলেন, মুশরিকদের এক আল্লাহর দিকে ডাকা হলো, এতেই তারা অবাক হলো। তারা বলল: আমাদের সবার প্রয়োজনের কথা শুনবেন একজন ইলাহ! শেষ ধর্মে তো এমন কথা শুনিনি। কথাটার দ্বিতীয় অংশ সূরাতেই আছে, একটু পরে, ৩৮:৭-এ। প্রথম অংশটা কাতাদার ব্যাখ্যা, 'আজব' শব্দের তলায় কী ছিল তার খোঁজ। তাঁর ব্যাখ্যায় সমস্যাটা শোনা নিয়ে: এত মানুষ, এত প্রয়োজন, আর শুনবেন মাত্র একজন।"
          },
          {
            "en": "At-Tabari's own paraphrase has the same shape and adds a second thing. Has Muhammad made all the objects of worship into one, he has them say, who hears the call of all of us together, and knows the worship of every worshipper among us who worships him? Hearing is joined by knowing. The doubt reaches past whether a voice arrives, to whether the One it reaches can tell each worshipper from the rest. Taken together, the two glosses suggest people who pictured any god as limited in reach. That inference is ours, not the commentators'.",
            "bn": "তাবারীর নিজের ভাষ্যও একই ধাঁচের, তবে তাতে আরেকটা কথা যোগ হয়। তিনি তাদের মুখে বসান: মুহাম্মাদ কি সব উপাস্যকে এমন একজন বানিয়ে ফেললেন, যিনি আমাদের সবার ডাক একসঙ্গে শোনেন, আর আমাদের মধ্যে যে-ই তাঁর ইবাদত করে তার ইবাদতের খবর রাখেন? শোনার সঙ্গে এখানে জুড়ে গেল জানা। সন্দেহটা শুধু ডাক পৌঁছায় কি না তা নিয়ে নয়। যাঁর কাছে পৌঁছায়, তিনি কি একজন ইবাদতকারীকে আরেকজন থেকে আলাদা করে চেনেন? দুটি ব্যাখ্যা মিলিয়ে পড়লে মনে হয়, যেকোনো উপাস্যের নাগাল তাদের কল্পনায় ছিল সীমিত। এ সিদ্ধান্ত অবশ্য এ লেখার, তাফসীরকারদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Enough for All Creation",
          "bn": "সব সৃষ্টির জন্য কি একজনই যথেষ্ট"
        },
        "p": [
          {
            "en": "A second account is about sufficiency. Al-Baghawi has them ask: how can one God suffice all of creation? Al-Qurtubi has nearly the same words, inside a report he introduces only with it is said. The verb in both is yasa', to be wide enough for something, to have room for it. The doubt here is broader than hearing. It asks whether One could be enough for so many, whatever they needed from Him, or whether some of them would be left outside.",
            "bn": "দ্বিতীয় ব্যাখ্যাটা যথেষ্ট হওয়া নিয়ে। বাগাভীর বর্ণনায় তারা প্রশ্ন করে: একজন ইলাহ গোটা সৃষ্টির জন্য কুলাবেন কীভাবে? কুরতুবীর কাছেও প্রায় একই কথা আছে, তবে এমন এক বর্ণনার ভেতরে, যার শুরুতে তিনি শুধু 'বলা হয়' লেখেন। দুই জায়গাতেই ক্রিয়াটি ইয়াসাউ, অর্থাৎ কোনো কিছুর জন্য যথেষ্ট প্রশস্ত হওয়া, তাকে জায়গা দিতে পারা। সন্দেহটা এখানে শোনার চেয়েও বড়। এত সৃষ্টির যার যা দরকার, একজন কি সবার জন্য যথেষ্ট হবেন? নাকি কেউ কেউ বাইরে পড়ে থাকবে?"
          },
          {
            "en": "Other commentators place the strangeness elsewhere. For as-Sa'di it lies in the command: partners forbidden, and worship kept for Allah alone. For Ibn Kathir it lies in the claim that the One worshipped is only One, and in being asked to give up what they had received from their fathers, which the reflection on 38:4 sets out. So one question has several answers: His hearing, His sufficiency, the demand for undivided worship, the break with the fathers. The commentators read here do not argue with one another over these, and this reflection does not choose between them.",
            "bn": "অন্য তাফসীরকারেরা অদ্ভুত লাগার কারণটা দেখেন অন্য জায়গায়। সা'দীর কাছে সেটা আদেশের ভেতরে: শরিক বানানো নিষেধ, ইবাদত শুধু আল্লাহর জন্য। ইবন কাসীরের কাছে সেটা এই দাবিতে যে মাবুদ কেবল একজন, আর বাপ-দাদার কাছ থেকে পাওয়া জিনিস ছেড়ে দেওয়ার ডাকে। সে কথা ৩৮:৪-এর আলোচনায় বিস্তারিত আছে। তাই এক প্রশ্নের জবাব দাঁড়াল কয়েকটি: তাঁর শোনা, তাঁর যথেষ্ট হওয়া, অবিভক্ত ইবাদতের দাবি, বাপ-দাদার পথ থেকে সরে আসা। এখানে পড়া তাফসীরগুলো এ নিয়ে একে অন্যের সঙ্গে তর্কে যায় না। এ লেখাও কোনো একটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Past the Limit of Wonder",
          "bn": "বিস্ময়ের সীমা পেরিয়ে"
        },
        "p": [
          {
            "en": "The verdict rests on its last word, 'ujab, a form that appears nowhere else in the Qur'an. Is it stronger than the ordinary 'ajib? At-Tabari and the Muyassar simply explain it as 'ajib, strange. Al-Baghawi says 'ajab and 'ujab are one, as people say karim and kuram for generous, kabir and kubar for great, tawil and tuwal for tall, 'arid and 'urad for wide. Al-Jawhari, quoted by al-Qurtubi, treats them alike as well: 'ajib is a matter people wonder at, and so is 'ujab.",
            "bn": "রায়টা দাঁড়িয়ে আছে শেষ শব্দের উপর: উজাব। এই রূপে শব্দটি কুরআনে আর কোথাও নেই। সাধারণ 'আজীব'-এর চেয়ে এর জোর কি বেশি? তাবারী আর মুয়াসসার সোজাসুজি এর অর্থ করেন আজীব, অদ্ভুত। বাগাভীর মতে আজাব আর উজাব একই। যেমন লোকে উদার বোঝাতে বলে কারীম ও কুরাম, বড় বোঝাতে কাবীর ও কুবার, লম্বা বোঝাতে তাবীল ও তুওয়াল, চওড়া বোঝাতে আরীদ ও উরাদ। কুরতুবী জাওহারীর কথাও আনেন, তিনিও দুটোকে এক করে দেখেন: যে ব্যাপারে মানুষ অবাক হয় তা আজীব, উজাবও তা-ই।"
          },
          {
            "en": "Al-Khalil, also in al-Qurtubi, draws a line between them. 'Ajib is wonder; 'ujab is what has gone past the limit of wonder. His comparison is with height: tawil is something with length in it, tuwal something that has passed the limit of length. On his reading they were not just surprised by the message; they put it beyond anything surprise could cover. Al-Qurtubi himself counts the forms as equal, then reports this distinction, and adds from Muqatil that 'ujab belongs to the speech of Azd Shanu'a. The deniers' plainer word, 'ajib, is treated at 50:2.",
            "bn": "কুরতুবীর কাছেই আছে খলীলের কথা, যিনি দুটোর মধ্যে রেখা টানেন। আজীব মানে বিস্ময়ের ব্যাপার, আর উজাব হলো যা বিস্ময়ের সীমা ছাড়িয়ে গেছে। তাঁর তুলনাটা উচ্চতা দিয়ে: তাবীল যার মধ্যে দৈর্ঘ্য আছে, তুওয়াল যা দৈর্ঘ্যের সীমা পার হয়ে গেছে। এই ব্যাখ্যায় বার্তাটা শুনে তারা শুধু অবাক হয়নি, একে রেখেছে সব বিস্ময়ের ওপারে। কুরতুবী নিজে রূপগুলোকে সমান ধরেন, তারপর এই পার্থক্যের কথা জানান। মুকাতিল থেকে তিনি আরও আনেন, উজাব আযদ শানূআ গোত্রের ভাষার শব্দ। কাফিরদের মুখের সাদামাটা 'আজীব' শব্দটির আলোচনা আছে ৫০:২-এ।"
          },
          {
            "en": "As-Sa'di fills in what they meant: the message was to be wondered at because, to them, it was false and unsound. He is explaining their judgement, and it is not his own. Look at what that judgement leaves out. Nowhere in the verse do they say why One could not hear everyone, or why One would not be enough. They ask a question, and before anyone can reply they have ruled on it. Strangeness is a report about the listener, about what he is used to. It settles nothing about whether the thing is true.",
            "bn": "তারা কী বোঝাতে চেয়েছিল, সা'দী তা খুলে বলেন: তাদের কাছে বার্তাটা মিথ্যা আর অসার, তাই এত আজব। এখানে তিনি তাদের রায় ব্যাখ্যা করছেন, এ তাঁর নিজের রায় নয়। সে রায়ে কোন কথাটা নেই, সেটা খেয়াল করার মতো। একজন কেন সবার কথা শুনতে পারবেন না, কেন তিনি যথেষ্ট হবেন না, আয়াতের কোথাও তারা তা বলে না। প্রশ্ন তোলে, আর কেউ জবাব দেওয়ার আগেই রায় দিয়ে বসে। কোনো কথা অদ্ভুত লাগলে তা থেকে জানা যায় শ্রোতা কিসে অভ্যস্ত। কথাটা সত্য কি না, তার ফয়সালা তাতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Promised, One Refused",
          "bn": "দশটির কথা দিয়ে একটিতেই আপত্তি"
        },
        "p": [
          {
            "en": "Two settings are reported for these words. The first is the sickbed of Abu Talib, told at 38:4 in the wording at-Tirmidhi preserves. At-Tabari's version, from Ibn 'Abbas (RA) through Sa'id ibn Jubayr, has a detail which that wording lacks. Hearing that one word is wanted of them, the chiefs answer that they will give it, and ten. Then they ask what it is. When they hear it they rise in alarm, shaking out their clothes, with the words of this verse on their lips. At-Tabari gives the chain and no grading.",
            "bn": "এ কথাগুলোর দুটি প্রেক্ষাপট বর্ণিত হয়েছে। প্রথমটি আবু তালিবের রোগশয্যা, ৩৮:৪-এ তা তিরমিযীর ভাষায় বলা আছে। তাবারীর বর্ণনাটি আসে সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে। তাতে এমন একটা খুঁটিনাটি আছে, যা তিরমিযীর ভাষায় নেই। তাদের কাছে একটি কথা চাওয়া হচ্ছে শুনে সরদারেরা বলে, একটি কেন, দশটি দেব। তারপর জানতে চায় কথাটা কী। শোনার পর ঘাবড়ে গিয়ে কাপড় ঝাড়তে ঝাড়তে তারা উঠে দাঁড়ায়, মুখে এই আয়াতের কথা। তাবারী সনদ দেন, কোনো মান উল্লেখ করেন না।"
          },
          {
            "en": "The second setting comes after 'Umar ibn al-Khattab (RA) accepted Islam, which weighed heavily on Quraysh. Al-Baghawi opens his comment with it: al-Walid ibn al-Mughirah, the eldest of twenty-five chiefs, sends them to Abu Talib to judge between them and his nephew. Al-Qurtubi has a shorter form, under it is said. Neither gives a chain or a grading, so the words this report places on the Prophet's ﷺ lips are not repeated here. In both tellings Abu Jahl promises the one word, and ten more like it, before he knows what it is.",
            "bn": "দ্বিতীয় প্রেক্ষাপট উমর ইবন খাত্তাব (রাঃ)-এর ইসলাম গ্রহণের পরের, যা কুরাইশের কাছে খুব ভারী ঠেকেছিল। বাগাভী এ ঘটনা দিয়েই তাঁর আলোচনা শুরু করেন। পঁচিশজন সরদারের মধ্যে সবচেয়ে বয়স্ক ওয়ালীদ ইবন মুগীরা তাদের আবু তালিবের কাছে যেতে বলে, যেন তিনি তাদের আর তাঁর ভাতিজার মধ্যে ফয়সালা করে দেন। কুরতুবী আরও সংক্ষেপে কথাটা আনেন, 'বলা হয়' দিয়ে। দুজনের কেউই সনদ বা মান দেন না। তাই এ বর্ণনায় নবী ﷺ-এর মুখে যে কথা এসেছে, তা এখানে তোলা হলো না। দুই বর্ণনাতেই আবু জাহল না জেনেই কথা দিয়ে বসে: সেই একটি কথা তো দেবেই, সঙ্গে দেবে অমন আরও দশটি।"
          },
          {
            "en": "What the chiefs ask for in that second report is worth noticing. Stop mentioning our gods, they say, and we will leave you with your God. Ma'arif al-Qur'an, telling of the sickbed, has them make a similar offer: he may worship any god he likes, so long as he says nothing against theirs. On these accounts they were ready to let him keep his God. The Qur'an says that such people, asked who created the heavens and the earth, would answer Allah (31:25). The word they could not accept was one, and 17:46 follows that same refusal.",
            "bn": "দ্বিতীয় বর্ণনায় সরদারেরা নিজেরা কী চাইছে, তা খেয়াল করার মতো। তারা বলে, আমাদের উপাস্যদের কথা তোলা বন্ধ করুন, আমরাও আপনাকে আপনার ইলাহ নিয়ে থাকতে দেব। রোগশয্যার ঘটনা বলতে গিয়ে মাআরিফুল কুরআনও তাদের এমন এক প্রস্তাবের কথা জানায়: তিনি যাঁর ইচ্ছা ইবাদত করুন, শুধু তাদের উপাস্যদের বিরুদ্ধে কিছু না বললেই হলো। এসব বিবরণে তাঁর ইলাহকে মেনে নিতে তাদের বাধেনি। কুরআন বলছে, আসমান-জমিন কে সৃষ্টি করেছেন জিজ্ঞেস করলে এমন লোকেরাও বলবে, আল্লাহ (৩১:২৫)। তাদের বাধল একটা শব্দে: এক। ১৭:৪৬-এর আলোচনায় সেই একই আপত্তির কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "If Everyone Asked at Once",
          "bn": "সবাই যদি একসঙ্গে চায়"
        },
        "p": [
          {
            "en": "None of the commentators read here answers the chiefs' doubt with a hadith. One sound narration, not attached to this verse, can be set beside it. In Sahih Muslim (2577), within a longer narration from Abu Dharr (RA), the Prophet ﷺ relates from Allah that if all His servants, from the first to the last, human and jinn, stood in one place and asked of Him, and He gave each of them what was asked, it would take no more from what He has than a needle takes from the sea it is dipped in. At-Tirmidhi's wording of Abu Dharr's narration, which has a similar line, is given at 36:82.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটি সরদারদের সন্দেহের জবাবে হাদীস আনে না। তবে একটি সহীহ বর্ণনা পাশে রাখা যায়, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ মুসলিমে (২৫৭৭) আবু যর (রাঃ)-এর এক দীর্ঘ বর্ণনার ভেতরে নবী ﷺ আল্লাহর পক্ষ থেকে জানান, প্রথম থেকে শেষ পর্যন্ত তাঁর সব বান্দা, মানুষ ও জিন, যদি এক জায়গায় দাঁড়িয়ে তাঁর কাছে চায়, আর তিনি প্রত্যেককে তার চাওয়া জিনিস দিয়ে দেন, তবু তাঁর কাছে যা আছে তা থেকে কমবে ততটুকুই, সুঁই ডোবালে সাগর থেকে যতটুকু কমে। আবু যরের বর্ণনাটি তিরমিযীর ভাষায় আছে ৩৬:৮২-এ, সেখানেও এমন একটি কথা আছে।"
          },
          {
            "en": "The scene is close to what the commentators say the chiefs found so strange: everyone asking at once, and One who hears them all and is enough for them all. No request is lost among the others, and what He has does not run short. The Qur'an brings the same truth close as well. One woman's complaint was heard by Allah (58:1), and when His servants ask about Him, He is near and answers the caller's call (2:186).",
            "bn": "তাফসীরকারদের কথা অনুযায়ী সরদারদের যা এত আজব লেগেছিল, দৃশ্যটা তার খুব কাছাকাছি। সবাই একসঙ্গে চাইছে, আর একজনই সবার কথা শুনছেন, একজনই সবার জন্য যথেষ্ট। ভিড়ের মধ্যে কারও চাওয়া হারায় না, আল্লাহর কাছে যা আছে তাতেও টান পড়ে না। কুরআন একই সত্যকে খুব কাছেও নিয়ে আসে। একজন নারীর অভিযোগ আল্লাহ শুনেছেন (৫৮:১)। আর বান্দারা যখন তাঁর কথা জিজ্ঞেস করে, তিনি তো কাছেই, যে ডাকে তার ডাকে সাড়া দেন (২:১৮৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on What They Doubted",
          "bn": "তাদের সন্দেহ, আমাদের ভরসা"
        },
        "p": [
          {
            "en": "The speakers in this verse are the chiefs of Quraysh in the Prophet's ﷺ own time. It reports what they said, and it licenses nothing against any living person or community. It is no label for someone who finds belief difficult, or who asks an honest question about it. Ibn Kathir's words of censure against those men are left out here, as they were at 38:4. What a reader can carry away is a check on the way we ask.",
            "bn": "এ আয়াতে কথা বলছে নবী ﷺ-এর সময়কার কুরাইশ সরদারেরা। আয়াতটি তাদের কথা জানায়, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। ঈমান আনতে যার কষ্ট হচ্ছে, কিংবা যে মন থেকে জানতে চেয়ে প্রশ্ন করছে, তার গায়ে সেঁটে দেওয়ার তকমাও এ আয়াত নয়। সেই লোকদের সম্পর্কে ইবন কাসীরের কড়া কথাগুলো ৩৮:৪-এর মতো এখানেও বাদ রাখা হলো। পাঠক এখান থেকে যা নিয়ে যেতে পারেন, তা হলো নিজের চাওয়াটা একবার যাচাই করে দেখা।"
          },
          {
            "en": "The tongue can say there is no god but Allah while old habits of asking stay as they were. One person holds back a small need, as if He had greater matters to attend to. Another makes du'a feeling like a single voice lost among millions. A third keeps some person or possession in reserve, in case asking Him should not be enough. These are not the chiefs' disbelief, and nobody should call them that. They are places where the heart has yet to catch up with what it already affirms.",
            "bn": "মুখে লা ইলাহা ইল্লাল্লাহ বলেও চাওয়ার পুরোনো অভ্যাসগুলো রয়ে যেতে পারে। কেউ ছোট একটা প্রয়োজনের কথা চেপে যান, যেন আল্লাহর সামনে আরও বড় বড় কাজ পড়ে আছে। কেউ দোয়া করেন, আর মনে হয় লাখো কণ্ঠের ভিড়ে তাঁর গলাটা হারিয়ে যাচ্ছে। কেউ আবার কোনো মানুষ বা সম্পদকে হাতে রেখে দেন, শুধু তাঁর কাছে চাওয়া যদি যথেষ্ট না হয়। এগুলো সরদারদের কুফর নয়, কারও তা বলাও উচিত নয়। মুখ যা মেনে নিয়েছে, মন এখনো সেখানে পুরোপুরি পৌঁছায়নি, এটুকুই।"
          },
          {
            "en": "What seemed to them too much for one God is what a believer leans on every day. He hears us all, so no one has to wait for another to finish. He knows each worshipper, so no one needs an introduction. He is enough for all creation, so an answer given to one takes nothing from the next. The chiefs promised ten words before they knew the one. The reader already knows it, and can say it tonight, there is no god but Allah, and then bring Him the need itself, however small it looks.",
            "bn": "একজন ইলাহের পক্ষে যা তাদের কাছে অসম্ভব মনে হয়েছিল, মুমিন প্রতিদিন তার উপরই ভর দেয়। তিনি সবার কথা শোনেন, তাই কারও শেষ হওয়ার অপেক্ষায় কাউকে বসে থাকতে হয় না। প্রত্যেক ইবাদতকারীকে তিনি চেনেন, তাই কারও পরিচয় দেওয়ার দরকার পড়ে না। গোটা সৃষ্টির জন্য তিনি যথেষ্ট, তাই একজনকে দিলে আরেকজনের ভাগে কম পড়ে না। সরদারেরা একটি কথা কী তা না জেনেই দশটির কথা দিয়েছিল। পাঠক সেই একটি কথা আগে থেকেই জানেন। আজ রাতেই তিনি বলতে পারেন, আল্লাহ ছাড়া কোনো ইলাহ নেই। তারপর নিজের প্রয়োজনটা তাঁর সামনে রাখতে পারেন, যত ছোটই মনে হোক।"
          }
        ]
      }
    ]
  },
  "38:6": {
    "sections": [
      {
        "h": {
          "en": "Twelve Words, Then a Walkout",
          "bn": "বারোটি শব্দ, তারপর প্রস্থান"
        },
        "p": [
          {
            "en": "Wa-ntalaqa al-mala'u minhum ani mshu wa-sbiru 'ala alihatikum, inna hadha la-shay'un yurad: and the chiefs among them went off: walk on, and be patient over your gods; this is indeed something intended. The verse is twelve Arabic words long and has three parts: a departure, an instruction passed between the departing men, and a verdict on the call they were leaving behind. It follows straight on from the question in 38:5, has he made the gods one God? Indeed this is a strange thing, and their speech runs on into 38:7.",
            "bn": "ওয়ানতালাকাল মালাউ মিনহুম আনিমশূ ওয়াসবিরূ আলা আলিহাতিকুম, ইন্না হাযা লাশাইউন ইউরাদ: তাদের প্রধানেরা চলে গেল এই বলে, চলতে থাকো, আর তোমাদের উপাস্যদের নিয়ে অটল থাকো, নিশ্চয় এর পেছনে কোনো উদ্দেশ্য আছে। আয়াতটি আরবিতে বারোটি শব্দের, আর তাতে তিনটি অংশ। প্রথমে প্রস্থান, তারপর চলে যাওয়া লোকদের নিজেদের মধ্যে একটি নির্দেশ, শেষে যে দাওয়াত পেছনে ফেলে যাচ্ছে তার সম্পর্কে একটি রায়। ঠিক আগের আয়াত ৩৮:৫-এ তাদের প্রশ্ন ছিল: সে কি সব উপাস্যকে এক ইলাহ বানিয়ে ফেলেছে? এ তো ভারি আশ্চর্য ব্যাপার! তাদের এই কথা গড়িয়ে চলে ৩৮:৭ পর্যন্ত।"
          },
          {
            "en": "The surah has been building towards this moment. In 38:4 they wondered that a warner had come from among themselves and called him a magician and a liar; in 38:5 they were astonished that the gods should be made one. Here they stop speaking about him and start speaking to each other. The method changes with the audience. Name-calling gives way to a plan for holding the line and to a claim about what lies behind the message. The reply follows from 38:8, and 38:9 asks whether they hold the treasuries of your Lord's mercy.",
            "bn": "সূরাটি ধাপে ধাপে এই মুহূর্তের দিকে এগিয়েছে। ৩৮:৪-এ তারা অবাক হয়েছিল যে তাদেরই মধ্য থেকে একজন সতর্ককারী এসেছেন, আর তাঁকে বলেছিল যাদুকর, মিথ্যুক। ৩৮:৫-এ তারা বিস্মিত হয়েছিল সব উপাস্যকে এক করে দেওয়ার কথা শুনে। এখানে তারা তাঁকে নিয়ে কথা থামিয়ে নিজেরা নিজেদের সঙ্গে কথা বলছে। শ্রোতা বদলেছে, তাই কৌশলও বদলেছে। গালমন্দের জায়গা নিয়েছে টিকে থাকার একটা পরিকল্পনা, আর বার্তার পেছনে কী আছে তা নিয়ে একটা দাবি। জবাব আসে ৩৮:৮ থেকে, আর ৩৮:৯ প্রশ্ন তোলে, তোমার রবের রহমতের ভান্ডার কি তাদের হাতে?"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs Whose Word Was Taken",
          "bn": "যাদের কথা লোকে মানত"
        },
        "p": [
          {
            "en": "Who are al-mala'? The commentators agree on the class and differ only in how they draw it. Al-Qurtubi gives a single word, al-ashraf, the nobles. At-Tabari makes it particular: the nobles of these disbelievers of Quraysh, the ones who had said, has he made the gods one God? Ibn Kathir lists four terms: their masters, their leaders, their heads and their great ones. The Muyassar pairs two of them, the heads of the people and its elders, and says they went off inciting their people to stay in shirk and to be patient over the many gods.",
            "bn": "আল-মালা কারা? শ্রেণিটা নিয়ে তাফসীরকারেরা একমত, তফাত শুধু বর্ণনার ধরনে। কুরতুবী একটি শব্দেই বলেন: আল-আশরাফ, অভিজাতেরা। তাবারী নির্দিষ্ট করে দেন: কুরাইশের এই কাফিরদের অভিজাতেরা, যারা বলেছিল, সে কি সব উপাস্যকে এক ইলাহ বানিয়ে ফেলেছে? ইবন কাসীর চারটি শব্দ পরপর সাজান: তাদের নেতা, পরিচালক, প্রধান আর বড়রা। মুয়াসসার এর দুটি নেয়, সম্প্রদায়ের প্রধান ও মুরুব্বিরা। তার ভাষায় এরা চলে গেল নিজেদের লোকদের উসকে দিতে দিতে, যেন তারা শিরকে টিকে থাকে আর বহু উপাস্যের পূজায় অটল থাকে।"
          },
          {
            "en": "As-Sa'di defines them by influence rather than birth: they are those whose word is accepted, and he has them go off urging their people to hold fast to the shirk they were on. That is the weight of the verse: those who walked away were not ordinary listeners, and others took their lead. At-Tabari adds that one man is said, dhukira, to have spoken the words: 'Uqba ibn Abi Mu'ayt. His one report for it comes from Mujahid through Ibn Bashshar; Mujahid names 'Uqba on the words and the chiefs among them went off.",
            "bn": "সা'দী এদের চিনিয়ে দেন বংশ দিয়ে নয়, প্রভাব দিয়ে: এরা সেই লোক, যাদের কথা মানা হয়। তাঁর বর্ণনায় এরা চলে যায় নিজেদের লোকদের তাগাদা দিতে দিতে, যেন তারা যে শিরকে আছে তা শক্ত করে ধরে রাখে। আয়াতের ভার এখানেই। যারা উঠে গেল, তারা সাধারণ শ্রোতা ছিল না, অন্যরা তাদের দেখেই পথ চলত। তাবারী যোগ করেন, 'যুকিরা', অর্থাৎ বলা হয়ে থাকে, কথাটি বলেছিল একজন লোক: উকবা ইবন আবী মুআইত। এর পক্ষে তিনি একটিমাত্র বর্ণনা আনেন, ইবন বাশশারের সূত্রে মুজাহিদ থেকে। তাতে 'আর তাদের প্রধানেরা চলে গেল' কথাটির ব্যাখ্যায় মুজাহিদ উকবার নাম বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving Abu Talib's Gathering",
          "bn": "আবু তালিবের মজলিস ছেড়ে"
        },
        "p": [
          {
            "en": "Intalaqa, al-Qurtubi explains, is going off quickly. He has these disbelievers leave the Messenger's presence saying to each other, walk on: keep to what you were on, do not enter his religion, and be patient over your gods. Al-Baghawi places the departure: they went off from the gathering in which they had been sitting at Abu Talib's. Ma'arif al-Qur'an reads the verse as pointing to the event it has just described: once they heard the call to pure monotheism, tawhid, they left the meeting. Al-Qurtubi also records, under it is said, that the walking refers to their going to Abu Talib in his illness.",
            "bn": "কুরতুবী বলেন, ইনতালাকা মানে দ্রুত চলে যাওয়া। তাঁর বর্ণনায় এই কাফিরেরা রাসূলের কাছ থেকে উঠে যায় আর একে অন্যকে বলে, চলতে থাকো। অর্থাৎ যার উপর ছিলে তাতেই থাকো, তার দীনে ঢুকো না, আর নিজেদের উপাস্যদের নিয়ে অটল থাকো। বাগাভী জায়গাটা বলে দেন: আবু তালিবের কাছে যে মজলিসে তারা বসে ছিল, সেখান থেকে তারা উঠে গেল। মাআরিফুল কুরআনের মতে আয়াতটি সেই ঘটনার দিকে ইঙ্গিত করে, যা সে আগেই বলেছে: খাঁটি তাওহীদের ডাক শোনামাত্র তারা মজলিস ছেড়ে চলে গেল। কুরতুবী 'বলা হয়' বলে আরেকটি মতও আনেন: হাঁটার কথাটা দিয়ে বোঝানো হয়েছে অসুস্থ আবু তালিবের কাছে তাদের যাওয়া।"
          },
          {
            "en": "The occasion itself, the visit to the ailing Abu Talib and the one word the Prophet ﷺ asked of them, is set out at 38:4 with at-Tirmidhi's narration, number 3232, which he grades hasan sahih; there the revelation runs from 38:1 to 38:7, this verse included. It is not retold here, and two other tellings are only noted. Ibn Kathir gives one from as-Suddi, related, he says, by Ibn Abi Hatim and Ibn Jarir. It names Abu Jahl, al-'As ibn Wa'il, al-Aswad ibn al-Muttalib and al-Aswad ibn 'Abd Yaghuth among the elders of Quraysh, and ends with the men leaving in anger.",
            "bn": "ঘটনাটি নিজে, অর্থাৎ অসুস্থ আবু তালিবের কাছে যাওয়া আর নবী ﷺ তাদের কাছে যে একটি কথা চেয়েছিলেন, তার বিবরণ আছে ৩৮:৪-এ, তিরমিযীর ৩২৩২ নম্বর বর্ণনাসহ। তিরমিযী একে হাসান সহীহ বলেছেন। সেখানে নাযিলের অংশটা ৩৮:১ থেকে ৩৮:৭ পর্যন্ত, কাজেই এ আয়াতও তার ভেতরে। এখানে কাহিনিটা আবার বলা হচ্ছে না, আর তাফসীরকারদের আনা অন্য দুটি বিবরণের শুধু উল্লেখ থাকছে। ইবন কাসীর সুদ্দী থেকে একটি বিবরণ দেন, তাঁর কথায় যা ইবন আবী হাতিম ও ইবন জারীর বর্ণনা করেছেন। তাতে কুরাইশের মুরুব্বিদের মধ্যে আবু জাহল, আস ইবন ওয়াইল, আসওয়াদ ইবন মুত্তালিব ও আসওয়াদ ইবন আবদ ইয়াগূসের নাম আছে। শেষে লোকগুলো রেগে উঠে চলে যায়।"
          },
          {
            "en": "As-Suddi was not a Companion, and no grading accompanies his account in the text consulted here, so the words it gives to the Prophet ﷺ are not quoted. Ibn Kathir notes that Ibn Jarir's version adds a closing scene between the Prophet ﷺ and his uncle and links 28:56 with it; that belongs to 28:56 and is not taken further here. Al-Qurtubi gives a list from Muhammad ibn Ishaq's account: Abu Jahl ibn Hisham, Shayba and 'Utba the sons of Rabi'a, Umayya ibn Khalaf, al-'As ibn Wa'il and Abu Mu'ayt. The two lists differ, and neither is weighed here.",
            "bn": "সুদ্দী সাহাবী ছিলেন না, আর এখানে যে পাঠ দেখা হয়েছে তাতে তাঁর বিবরণের সঙ্গে কোনো মান-নির্ণয় নেই। তাই সে বিবরণে নবী ﷺ-এর মুখে যে কথা দেওয়া হয়েছে, তা এখানে উদ্ধৃত হচ্ছে না। ইবন কাসীর জানান, ইবন জারীরের পাঠে নবী ﷺ ও তাঁর চাচার মধ্যে শেষ একটি দৃশ্য যোগ হয়েছে, আর তার সঙ্গে ২৮:৫৬ আয়াতকে জোড়া হয়েছে। সে আলোচনা ২৮:৫৬-এর, এখানে তা আর টানা হচ্ছে না। কুরতুবী আবার মুহাম্মাদ ইবন ইসহাকের বিবরণ থেকে একটি নামের তালিকা দেন: আবু জাহল ইবন হিশাম, রাবীআর দুই ছেলে শাইবা ও উতবা, উমাইয়া ইবন খালাফ, আস ইবন ওয়াইল আর আবু মুআইত। দুই তালিকায় নাম মেলে না, আর কোনোটিকেই এখানে প্রাধান্য দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Particle, Three Readings",
          "bn": "এক 'আন', তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The small word an, before imshu, draws grammatical comment, and the readings change who is speaking to whom. At-Tabari takes an as standing in the accusative, attached to the verb they went off, as though it were said: they went off walking, and carrying on in your religion. His paraphrase has the nobles go off with the words go on, and be patient over your religion and the worship of your gods. He adds, under the reserved formula dhukira, it is reported, that 'Abdullah's reading has: and the chiefs among them went off walking, be patient over your gods.",
            "bn": "ইমশূর আগের ছোট্ট শব্দ 'আন' নিয়ে ব্যাকরণের আলোচনা আছে, আর ব্যাখ্যাভেদে বদলে যায় কে কাকে কথাটা বলছে। তাবারীর মতে 'আন' এখানে নসবের অবস্থানে, 'তারা চলে গেল' ক্রিয়াটির সঙ্গে যুক্ত। যেন বলা হয়েছে: তারা চলে গেল হেঁটে হেঁটে, তোমাদের ধর্মে চলতে চলতে। তাঁর ভাষ্যে অভিজাতেরা চলে যায় এই কথা বলে: এগিয়ে চলো, নিজেদের ধর্ম আর উপাস্যদের ইবাদতে অটল থাকো। তিনি সতর্ক শব্দ 'যুকিরা', অর্থাৎ বলা হয়ে থাকে, দিয়ে আরও জানান যে আবদুল্লাহর পাঠে আছে: আর তাদের প্রধানেরা চলে গেল হাঁটতে হাঁটতে, তোমাদের উপাস্যদের নিয়ে অটল থাকো।"
          },
          {
            "en": "That wording is not the recited text; at-Tabari sets it beside his gloss, where its yamshuna, walking, matches his they went off walking. Al-Qurtubi gives three views. In the first, an is accusative and the sense is bi-an imshu, with the words walk on. In the second, an means ay, that is, so walk on explains their going off; this, he says, describes their departure, not words they actually spoke. In the third, the nobles told the common people: walk on, and be patient over your gods, meaning over worshipping them. The sources leave all three standing.",
            "bn": "এই শব্দগুচ্ছ তিলাওয়াতের পাঠ নয়। তাবারী একে রাখেন নিজের ব্যাখ্যার পাশে, কারণ এর 'ইয়ামশূন', হাঁটতে হাঁটতে, তাঁর 'তারা হেঁটে চলে গেল' কথাটির সঙ্গে মেলে। কুরতুবী তিনটি মত সাজান। প্রথম মতে 'আন' নসবের অবস্থানে, অর্থ 'বিআনিমশূ', অর্থাৎ চলতে থাকো এই কথা বলে। দ্বিতীয় মতে 'আন' এখানে 'আই'-এর অর্থে, যার মানে 'অর্থাৎ'। তখন 'চলতে থাকো' তাদের চলে যাওয়ারই ব্যাখ্যা। কুরতুবী বলেন, এ ব্যাখ্যা তাদের প্রস্থানের বর্ণনা, তারা হুবহু এ কথা উচ্চারণ করেছিল এমন দাবি নয়। তৃতীয় মতে অভিজাতেরা চলে গিয়ে সাধারণ লোকদের বলল: চলতে থাকো, তোমাদের উপাস্যদের ইবাদতে অটল থাকো। তাফসীরগুলো তিনটিকেই পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Pointed the Wrong Way",
          "bn": "উল্টো দিকে তাক করা ধৈর্য"
        },
        "p": [
          {
            "en": "Wa-sbiru 'ala alihatikum: be patient over your gods. Ibn Kathir explains imshu as persist in your religion, and the patience as do not respond to what Muhammad ﷺ calls you to of tawhid. As-Sa'di draws the command out further: continue on them, and struggle with yourselves to stay patient over them and their worship; let no one turn you back from them, and let no one bar you from worshipping them. Al-Baghawi's gloss is shorter: stand firm on the worship of your gods. In all three the patience is turned towards holding on, not towards bearing a hardship.",
            "bn": "ওয়াসবিরূ আলা আলিহাতিকুম: তোমাদের উপাস্যদের নিয়ে অটল থাকো। ইবন কাসীর ইমশূর অর্থ করেন, নিজেদের ধর্মে লেগে থাকো। আর ধৈর্যের অর্থ করেন, মুহাম্মাদ ﷺ যে তাওহীদের দিকে ডাকছেন তাতে সাড়া দিয়ো না। সা'দী আদেশটা আরও খুলে বলেন: এগুলোর উপরই থেকে যাও, এগুলো আর এগুলোর ইবাদতে টিকে থাকতে নিজের মনের সঙ্গে লড়াই করো। কেউ যেন তোমাদের সেখান থেকে ফেরাতে না পারে, কেউ যেন ইবাদতে বাধা দিতে না পারে। বাগাভীর ব্যাখ্যা ছোট: উপাস্যদের ইবাদতে দৃঢ় থাকো। তিনজনের কথাতেই এ ধৈর্য কষ্ট সহ্য করার জন্য নয়, আঁকড়ে থাকার জন্য।"
          },
          {
            "en": "That is worth a pause. Sabr is among the qualities the Qur'an praises most, and here the word is in the mouths of men urging one another to hold out against a call to worship Allah alone. As-Sa'di's phrase, struggle with yourselves, pictures the holding out as an effort. Patience is not suspect; it takes its worth from what it holds on to. Steadfastness in what is false is still steadfastness, and those who share it may admire it. The verse leaves the question of what one's own patience is being spent on.",
            "bn": "এখানে একটু থামা দরকার। কুরআন যেসব গুণের সবচেয়ে বেশি প্রশংসা করে, সবর তার একটি। অথচ এখানে একই শব্দ এমন লোকদের মুখে, যারা এক আল্লাহর ইবাদতের ডাকের বিরুদ্ধে টিকে থাকতে একে অন্যকে তাগাদা দিচ্ছে। সা'দীর 'নিজের মনের সঙ্গে লড়াই করো' কথাটি দেখায়, এই টিকে থাকাও ছিল খাটুনির কাজ। শিক্ষাটা এই নয় যে ধৈর্য সন্দেহের জিনিস। শিক্ষা হলো, ধৈর্যের দাম ঠিক হয় সে কী আঁকড়ে আছে তা দিয়ে। মিথ্যার উপর অবিচল থাকাও অবিচলতা, আর যারা সে মিথ্যায় শরিক, তারা তার তারিফও করতে পারে। আয়াতটি প্রশ্ন রেখে যায়: আমার নিজের ধৈর্য কিসের পেছনে খরচ হচ্ছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Intended by Whom, Against Whom",
          "bn": "কার উদ্দেশ্য, কার বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Inna hadha la-shay'un yurad: indeed, this is something intended. The phrase is open, and the commentators fill it in four ways. The reading given most often takes it as a charge against the caller. At-Tabari: this saying that Muhammad says and calls us to, there is no god but Allah, is something Muhammad wants from us, seeking by it to rise above us and to have us as his followers in it, and we will not answer him. Ibn Kathir quotes Ibn Jarir to the same effect. The Muyassar calls it a contrived thing, shay' mudabbar, aimed at leadership and mastery.",
            "bn": "ইন্না হাযা লাশাইউন ইউরাদ: নিশ্চয় এর পেছনে কোনো উদ্দেশ্য আছে। কথাটা খোলা, আর তাফসীরকারেরা চারটি ভিন্ন উপায়ে এর শূন্যস্থান পূরণ করেন। সবচেয়ে বেশি যে ব্যাখ্যা আসে, তাতে এটি দাওয়াতদাতার বিরুদ্ধে একটি অভিযোগ। তাবারীর ভাষায়: লা ইলাহা ইল্লাল্লাহর যে কথা মুহাম্মাদ বলেন আর আমাদের সেদিকে ডাকেন, তা দিয়ে তিনি আমাদের কাছে কিছু চান। তিনি চান আমাদের উপরে উঠতে, আমাদের তাঁর অনুসারী বানাতে, আর আমরা তাঁর ডাকে সাড়া দেব না। ইবন কাসীর ইবন জারীরকে উদ্ধৃত করে একই কথা বলেন। মুয়াসসার একে বলে 'শাইউন মুদাব্বার', আগে থেকে সাজানো ব্যাপার, যার লক্ষ্য নেতৃত্ব আর কর্তৃত্ব।"
          },
          {
            "en": "As-Sa'di reads yurad as yuqsad, aimed at: in their claim the call carried an intention that was not good, namely that Muhammad called you only so that he might be head among you, revered and followed. Al-Qurtubi gives this view too, under it is said, and calls the phrase a word of warning: Muhammad wants submission to himself so that he may rise over us and rule us as he pleases, so beware of obeying him. Al-Baghawi has a close variant, also under it is said: something intended through Muhammad, that he should become king over us.",
            "bn": "সা'দী ইউরাদের অর্থ করেন ইউকসাদ, অর্থাৎ যার পেছনে লক্ষ্য আছে। তাদের দাবি ছিল, এ দাওয়াতের পেছনে আছে এমন নিয়ত ও উদ্দেশ্য, যা ভালো নয়। মুহাম্মাদ তোমাদের যেদিকে ডাকছেন, তা শুধু এজন্য যে তিনি তোমাদের সরদার হবেন, তোমাদের কাছে সম্মান পাবেন, তোমরা তাঁর পেছনে চলবে। কুরতুবীও 'বলা হয়' বলে এ মত আনেন, আর কথাটাকে বলেন সতর্কবার্তা: মুহাম্মাদ চান লোকে তাঁর বশ মানুক, যাতে তিনি আমাদের উপরে উঠে ইচ্ছেমতো আমাদের উপর হুকুম চালাতে পারেন, কাজেই তাঁর কথা মানা থেকে সাবধান। বাগাভীর কাছে এর কাছাকাছি একটি মত আছে, সেটিও 'বলা হয়' দিয়ে: মুহাম্মাদকে ঘিরে একটা উদ্দেশ্য আছে, তিনি আমাদের উপর রাজা হবেন।"
          },
          {
            "en": "Two other readings move the phrase away from a motive pinned on the Prophet ﷺ. Al-Qurtubi's first explanation: something intended for the people of the earth, the passing of some people's blessings and reversals coming down on them; al-Baghawi has it under it is said. Al-Qurtubi also cites Muqatil: when 'Umar (RA) accepted Islam and Islam grew strong through him, that weighed on Quraysh, and they said 'Umar's Islam, adding to Islam's strength, was something intended. Al-Baghawi gives this unnamed, as an intent against us. It sets the words after 'Umar's Islam, the Abu Talib reports at the sickbed; both commentators carry both settings unreconciled.",
            "bn": "বাকি দুটি ব্যাখ্যা কথাটাকে নবী ﷺ-এর উপর চাপানো কোনো মতলব থেকে সরিয়ে নেয়। কুরতুবীর প্রথম ব্যাখ্যা: এ এমন কিছু, যা পৃথিবীর মানুষের জন্য নির্ধারিত, কিছু মানুষের নিয়ামত চলে যাবে, তাদের উপর অবস্থার পালাবদল নেমে আসবে। বাগাভীও 'বলা হয়' বলে একই কথা আনেন। কুরতুবী মুকাতিলের কথাও আনেন: উমর (রাঃ) যখন ইসলাম গ্রহণ করলেন আর তাঁর কারণে ইসলাম শক্তিশালী হলো, কুরাইশের কাছে তা অসহ্য ঠেকল। তারা বলল, ইসলামের শক্তি বাড়ানো উমরের এই ইসলাম গ্রহণের পেছনে কোনো উদ্দেশ্য আছে। বাগাভী এটি কারও নাম ছাড়াই আনেন, আমাদের বিরুদ্ধে একটা উদ্দেশ্য হিসেবে। এ বর্ণনা কথাটিকে রাখে উমরের ইসলাম গ্রহণের পরে, আর আবু তালিবের বর্ণনাগুলো রাখে তাঁর রোগশয্যার পাশে। দুই তাফসীরকারই দুটি প্রেক্ষাপট পাশাপাশি রাখেন, মিলিয়ে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Answer the Saying, Not the Heart",
          "bn": "জবাব কথার, নিয়তের নয়"
        },
        "p": [
          {
            "en": "As-Sa'di does not leave the charge as a mere report. He calls it a shubha, a specious doubt, that passes only with the foolish, and he gives the reason. Whoever calls to a saying, whether true or not, does not have his saying answered by attacking his intention; his intention and his deed belong to him. A saying is answered only by meeting it with what refutes and undoes it: arguments and proofs. In this verse the chiefs offer no such proof against the word they had been asked to say. They speak instead about the man who brought it.",
            "bn": "সা'দী অভিযোগটাকে শুধু বিবরণ হিসেবে রেখে দেন না। তিনি একে বলেন শুবহা, ঠুনকো সংশয়, যা কেবল নির্বোধদের কাছেই চলে। কারণটাও তিনি বলেন। কেউ যদি কোনো কথার দিকে ডাকে, কথাটা সত্য হোক বা না হোক, তার নিয়তে খোঁচা দিয়ে সে কথার জবাব হয় না। তার নিয়ত আর তার আমল তার নিজের। কথার জবাব হয় কেবল এমন দলিল-প্রমাণ সামনে এনে, যা কথাটাকে বাতিল করে, অসার প্রমাণ করে। এ আয়াতে প্রধানেরা যে কথাটা বলতে বলা হয়েছিল তার বিরুদ্ধে এমন কোনো প্রমাণ আনে না। তারা কথা বলে কথাটার বাহককে নিয়ে।"
          },
          {
            "en": "This is a different move from the ones in the neighbouring verses. At 38:4 the answer was a label, magician and liar. At 38:8 it will be rank: has the reminder been sent down to him, out of all of us? Here it is suspicion of motive, and as-Sa'di's point is that a guess about motive decides nothing about whether a call is right. A sound argument does not become unsound because the one making it might be suspected of wanting something, and a weak one is not rescued by the speaker's good name. Each is tested on its own ground.",
            "bn": "পাশের আয়াতগুলোর কৌশল থেকে এ কৌশল আলাদা। ৩৮:৪-এ জবাব ছিল একটা তকমা: যাদুকর, মিথ্যুক। ৩৮:৮-এ জবাব হবে মর্যাদা নিয়ে: আমাদের সবার মধ্যে কি তার উপরই উপদেশবাণী নাযিল হলো? আর এখানে জবাব হলো নিয়ত নিয়ে সন্দেহ। সা'দীর কথা হলো, নিয়ত নিয়ে আন্দাজ দিয়ে ঠিক হয় না দাওয়াতটা সঠিক কি না। মজবুত যুক্তি দুর্বল হয়ে যায় না এজন্য যে বক্তার কোনো স্বার্থ আছে বলে সন্দেহ করা যায়। আবার দুর্বল যুক্তি বক্তার সুনামের জোরে বেঁচে যায় না। প্রতিটি কথা যাচাই হয় তার নিজের জমিনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs Then, a Mirror Now",
          "bn": "সেদিনের সরদার, আজকের আয়না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes particular men, the chiefs of Quraysh in the Prophet's ﷺ own time, and what they said as they left. It licenses nothing against any person or community living now, nor against the descendants of those men. Nor should its words be turned into a weapon: branding present-day opponents as people who impute motives, as these chiefs did, would itself be a judgement about hearts, the very move the verse exposes. Ibn Kathir's English text includes words of censure against those deniers; as at 38:4, they are not repeated here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু মানুষের কথা বলে: নবী ﷺ-এর নিজের যুগের কুরাইশ সরদারেরা, আর চলে যাওয়ার সময় তারা যা বলেছিল। আজ বেঁচে থাকা কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, ওই লোকদের বংশধরদের বিরুদ্ধেও না। এর কথাগুলোকে অস্ত্র বানানোও ঠিক নয়। আজকের প্রতিপক্ষের গায়ে 'এরাও ওই সরদারদের মতো নিয়ত নিয়ে খোঁটা দেয়' বলে তকমা লাগানো নিজেই হবে মানুষের মনের বিচার, ঠিক সেই চাল যা আয়াতটি ধরিয়ে দেয়। ইবন কাসীরের ইংরেজি পাঠে ওই অস্বীকারকারীদের প্রতি নিন্দার কিছু শব্দ আছে। ৩৮:৪-এর মতো এখানেও সেগুলো উদ্ধৃত হচ্ছে না।"
          },
          {
            "en": "What the verse offers the reader is a mirror. When a reminder unsettles something I inherited or enjoy, the quickest defence is to ask what the person reminding me is after, and to stop there. The chiefs needed one sentence to do it, and they had an audience that took their word. The harder course is the one as-Sa'di names: set the saying beside the evidence and see whether it stands. The instruction they gave one another, walk on and be patient, can be checked the same way. Patience is worth exactly what it is holding on to.",
            "bn": "পাঠকের জন্য আয়াতটি একটি আয়না। কোনো উপদেশ যখন আমার উত্তরাধিকারে পাওয়া বা ভালো লাগার কোনো কিছুতে নাড়া দেয়, সবচেয়ে সহজ আত্মরক্ষা হলো জিজ্ঞেস করা, যে মনে করিয়ে দিচ্ছে সে আসলে কী চায়, আর সেখানেই থেমে যাওয়া। সরদারদের এর জন্য এক বাক্যই যথেষ্ট ছিল, আর তাদের কথা মেনে নেওয়ার মতো শ্রোতাও ছিল। কঠিন পথটা সেটাই, যার কথা সা'দী বলেন: কথাটাকে প্রমাণের পাশে রেখে দেখা, সেটা টেকে কি না। তারা একে অন্যকে যে নির্দেশ দিয়েছিল, চলতে থাকো আর অটল থাকো, সেটাকেও একইভাবে যাচাই করা যায়। ধৈর্যের দাম ঠিক ততটুকু, যতটুকু দাম তার আঁকড়ে থাকা জিনিসের।"
          }
        ]
      }
    ]
  },
  "38:8": {
    "sections": [
      {
        "h": {
          "en": "Fifteen Words, Three Turns",
          "bn": "পনেরো শব্দ, তিন বাঁক"
        },
        "p": [
          {
            "en": "The verse has fifteen Arabic words and turns three times. First a question: a'unzila 'alayhi adh-dhikru min baynina, has the reminder been sent down to him from among us? Then the voice changes. Bal hum fi shakkin min dhikri: rather, they are in doubt about My reminder. Then a second bal: lamma yadhuqu 'adhab, rather, they have not yet tasted My punishment. The question belongs to the deniers; the two answers belong to Allah, and neither answer stops to argue with the question.",
            "bn": "আয়াতে আরবি শব্দ পনেরোটি, আর মোড় ঘোরে তিনবার। প্রথমে একটি প্রশ্ন: আউনযিলা আলাইহিয যিকরু মিম বাইনিনা, আমাদের মধ্যে থেকে তার উপরেই কি উপদেশবাণী নাজিল হলো? তারপর কণ্ঠ বদলে যায়। বাল হুম ফী শাক্কিম মিন যিকরী: বরং তারা আমার উপদেশবাণী নিয়েই সন্দেহে আছে। তারপর আরেকটি ‘বাল’: লাম্মা ইয়াযূকূ আযাব, বরং তারা এখনো আমার শাস্তির স্বাদ পায়নি। প্রশ্নটা অস্বীকারকারীদের। জবাব দুটি আল্লাহর। আর কোনো জবাবই প্রশ্নটার সঙ্গে তর্কে নামে না।"
          },
          {
            "en": "In the flow of the passage the question continues what the chiefs, al-mala', said as they walked out in 38:6 and 38:7. At-Tabari names the speakers as the polytheists of Quraysh; al-Baghawi says it is the people of Makkah. The verses after it, 38:9 and 38:10, press the answer further with questions about the treasures of mercy and the dominion of the heavens, and are left to their own place.",
            "bn": "অনুচ্ছেদের ধারায় প্রশ্নটি প্রধানদের, অর্থাৎ আল-মালা-র, সেই কথারই জের, যা ৩৮:৬ ও ৩৮:৭ আয়াতে তারা উঠে যেতে যেতে বলেছিল। তাবারী বক্তাদের চিহ্নিত করেন কুরাইশের মুশরিক বলে, আর বাগাভী বলেন মক্কাবাসী। পরের দুই আয়াত, ৩৮:৯ ও ৩৮:১০, রহমতের ভান্ডার আর আসমানের রাজত্ব নিয়ে প্রশ্ন তুলে জবাবটা আরও এগিয়ে নেয়। সেগুলোর আলোচনা তাদের নিজের জায়গায়।"
          },
          {
            "en": "One word joins the halves. The deniers speak of adh-dhikr as a thing sent down to someone else; Allah answers with dhikri, My reminder, and claims it as His own. The surah opened in 38:1 with an oath by the Qur'an dhi adh-dhikr, full of reminder, and the word now returns in the mouths of those who refuse it. The last word, 'adhab, carries the sense of My punishment, as al-Qurtubi glosses it, 'adhabi.",
            "bn": "দুই অংশকে জুড়ে রেখেছে একটি শব্দ। অস্বীকারকারীরা আয-যিকরের কথা বলে এমনভাবে, যেন তা অন্য কারও উপর নামানো কোনো জিনিস। আল্লাহ জবাব দেন ‘যিকরী’ বলে, আমার উপদেশবাণী, আর বাণীটা যে তাঁর, সে দাবি নিজেই করেন। সূরার শুরুতে, ৩৮:১ আয়াতে, শপথ ছিল উপদেশে ভরা কুরআনের নামে। সেই শব্দ এখন ফিরে আসে তাদের মুখে, যারা তা প্রত্যাখ্যান করছে। শেষ শব্দ ‘আযাব’-এর অর্থ ‘আমার শাস্তি’, কুরতুবী যেমন ব্যাখ্যায় লিখেছেন ‘আযাবী’।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Eldest, Not the Noblest",
          "bn": "বয়সে বড় নন, বংশে উঁচু নন"
        },
        "p": [
          {
            "en": "Al-Qurtubi classes the question as istifham inkar, a question asked in order to deny. Adh-dhikr here, he says, is the Qur'an, and what they denied was that he should be singled out for revelation from among them. Ibn Kathir uses a verb of distance: yastab'iduna, they thought it far-fetched that he, out of all of them, should be singled out by the Qur'an being sent down to him. The Muyassar puts the same question in plain words: is Muhammad singled out by the descent of the Qur'an upon him, instead of us?",
            "bn": "কুরতুবী প্রশ্নটিকে বলেন ‘ইসতিফহাম ইনকার’, অর্থাৎ অস্বীকার করার জন্যই করা প্রশ্ন। তাঁর মতে এখানে আয-যিকর মানে কুরআন। তারা মানতে পারেনি যে তাদের সবার মধ্যে থেকে ওহির জন্য বেছে নেওয়া হবে শুধু তাঁকেই। ইবন কাসীর এখানে দূরত্বের একটি ক্রিয়া ব্যবহার করেন: ইয়াসতাবইদূন। অর্থাৎ তাদের কাছে ব্যাপারটা অসম্ভব ঠেকেছিল যে এত মানুষের মধ্যে কেবল তাঁর উপর কুরআন নাজিল হবে। মুয়াসসার একই প্রশ্ন সাদা কথায় বলে: আমাদের বাদ দিয়ে কি মুহাম্মাদকেই কুরআন নাজিলের জন্য বেছে নেওয়া হলো?"
          },
          {
            "en": "On what was the objection resting? At-Tabari has them say: was the reminder sent down to Muhammad from among us, when he is not nobler than us in lineage, laysa bi-ashrafa minna hasaban? Al-Baghawi gives the people of Makkah two measures: he is not the eldest of us, laysa bi-akbarina, nor the noblest. As-Sa'di frames it as a question of merit: what is it that has made him better than us, so that the reminder comes down on him and not on us, and Allah singles him out with it?",
            "bn": "আপত্তিটা দাঁড়িয়ে ছিল কিসের উপর? তাবারীর বর্ণনায় তারা বলছে: আমাদের মধ্যে থেকে মুহাম্মাদের উপরেই কি যিকর নাজিল হলো? অথচ বংশমর্যাদায় তিনি আমাদের চেয়ে উঁচু নন, ‘লাইসা বি-আশরাফা মিন্না হাসাবান’। বাগাভী মক্কাবাসীর মুখে দুটি মাপকাঠি দেন: তিনি আমাদের মধ্যে বয়সে সবচেয়ে বড় নন, ‘লাইসা বি-আকবারিনা’, আবার সবচেয়ে অভিজাতও নন। সা'দী ব্যাপারটাকে দেখেন যোগ্যতার প্রশ্ন হিসেবে: কোন জিনিস তাঁকে আমাদের উপর শ্রেষ্ঠত্ব দিল যে যিকর আমাদের বাদ দিয়ে তাঁর উপর নামবে, আর আল্লাহ তাঁকেই এর জন্য বেছে নেবেন?"
          },
          {
            "en": "Lineage, age, standing: the deniers measure the one chosen by the scales their society used to rank men. The complaint has also shifted. In 38:5 they objected to what was said, the gods made into one God; here they object to the one it was given to. So the next clause does not defend his lineage or his age. It moves from the man to the message, and from what they claimed to what, in Allah's words, they actually felt.",
            "bn": "বংশ, বয়স, সামাজিক মর্যাদা। যাঁকে বেছে নেওয়া হয়েছে, অস্বীকারকারীরা তাঁকে মাপছে সেই দাঁড়িপাল্লায়, যা দিয়ে তাদের সমাজ মানুষের মান ঠিক করত। নালিশের নিশানাও বদলে গেছে। ৩৮:৫ আয়াতে আপত্তি ছিল কথাটা নিয়ে, সব ইলাহকে একটিমাত্র ইলাহ বানানো নিয়ে। এখানে আপত্তি সেই মানুষটিকে নিয়ে, যাঁকে বাণীটা দেওয়া হলো। তাই পরের বাক্য তাঁর বংশ বা বয়সের পক্ষে সাফাই দেয় না। আলোচনা সে সরিয়ে নেয় মানুষ থেকে বাণীর দিকে, তাদের মুখের দাবি থেকে আল্লাহর ভাষায় তাদের মনের আসল অবস্থার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Great Man of the Two Towns",
          "bn": "দুই জনপদের কোনো বড় মানুষ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside another where the same objection is voiced. In 43:31 they say: why was this Qur'an not sent down upon a great man of the two towns? He then quotes Allah's answer from 43:32: is it they who apportion the mercy of your Lord? It is We who have apportioned their livelihood among them in the life of this world, and raised some of them above others in degrees. Their saying, Ibn Kathir concludes, pointed to their ignorance and little understanding, jahlihim wa qillati 'aqlihim.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন আরেকটি আয়াতের পাশে, যেখানে একই আপত্তি উঠেছে। ৪৩:৩১ আয়াতে তারা বলে: এ কুরআন দুই জনপদের কোনো বড় মানুষের উপর নাজিল হলো না কেন? এরপর তিনি ৪৩:৩২ থেকে আল্লাহর জবাব উদ্ধৃত করেন: তারাই কি তোমার রবের রহমত ভাগ করে? দুনিয়ার জীবনে তাদের জীবিকা তো আমিই তাদের মধ্যে বণ্টন করেছি, আর মর্যাদায় কাউকে কারও উপরে তুলেছি। ইবন কাসীরের উপসংহার: তাদের এ কথা প্রমাণ করে তাদের অজ্ঞতা আর বুদ্ধির স্বল্পতা, ‘জাহলিহিম ওয়া কিল্লাতি আকলিহিম’।"
          },
          {
            "en": "In the same passage the English abridgement of Ibn Kathir recalls an older people. The people of Salih (AS) said: has the reminder been cast upon him from among us? Rather, he is an insolent liar. The reply came: tomorrow they will know who is the insolent liar (54:25 and 54:26). Their a'ulqiya adh-dhikru 'alayhi min baynina stands almost word for word beside this verse's a'unzila 'alayhi adh-dhikru min baynina. The objection, on this reading, is not new to Makkah; it is the shape that refusal has taken before.",
            "bn": "একই আলোচনায় ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ আরও আগের এক জাতির কথা মনে করিয়ে দেয়। সালিহ (আঃ)-এর জাতি বলেছিল: আমাদের মধ্যে থেকে তার উপরেই কি যিকর নামানো হলো? বরং সে এক দাম্ভিক মিথ্যাবাদী। জবাব এসেছিল: কাল তারা জানবে, দাম্ভিক মিথ্যাবাদী আসলে কে (৫৪:২৫ ও ৫৪:২৬)। তাদের ‘আউলকিয়ায যিকরু আলাইহি মিম বাইনিনা’ আর এ আয়াতের ‘আউনযিলা আলাইহিয যিকরু মিম বাইনিনা’ প্রায় হুবহু এক। এ পাঠে আপত্তিটা মক্কায় নতুন কিছু নয়। প্রত্যাখ্যান আগেও ঠিক এই চেহারা নিয়েছিল।"
          },
          {
            "en": "One caution on a word sometimes brought to this verse. The abridgement, moving on to 38:9, cites 4:54 as a parallel to that verse: or do they envy people for what Allah has given them of His bounty? None of the commentators read here on 38:8 itself uses the word envy. As-Sa'di instead calls the objection a shubha, a specious argument: where in it is any proof against what the Messenger said, when every messenger is a man Allah favoured with His message?",
            "bn": "একটি শব্দ নিয়ে সাবধানতা দরকার, যা কখনো কখনো এ আয়াতে টেনে আনা হয়। সংক্ষিপ্ত সংস্করণটি পরের আয়াত ৩৮:৯-এর আলোচনায় গিয়ে সেই আয়াতের সমান্তরাল হিসেবে ৪:৫৪ উদ্ধৃত করে: নাকি আল্লাহ নিজ অনুগ্রহে মানুষকে যা দিয়েছেন, তার জন্য তারা হিংসা করে? কিন্তু এখানে ৩৮:৮-এর উপর যে মুফাসসিরদের পড়া হয়েছে, তাঁদের কেউ হিংসা শব্দটি ব্যবহার করেননি। সা'দী বরং আপত্তিটিকে বলেন ‘শুবহা’, ভ্রান্ত খটকা। রাসূলের কথার বিরুদ্ধে এতে প্রমাণ কোথায়, যখন প্রত্যেক রাসূলই এমন মানুষ, যাঁকে আল্লাহ রিসালাত দিয়ে অনুগ্রহ করেছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Known as Truthful, Yet Doubted",
          "bn": "সত্যবাদী জেনেও সন্দেহ"
        },
        "p": [
          {
            "en": "Bal hum fi shakkin min dhikri. At-Tabari reads the clause as setting aside the reason they gave. What ails these polytheists, he says, is not that they lack knowledge that Muhammad is truthful; they are in doubt about Our revelation to him and this Qur'an, whether it is from Us. Al-Qurtubi says nearly the same, addressing the Prophet ﷺ: they knew you had never ceased to be truthful among them, and doubted only whether what I sent down to you is from Me.",
            "bn": "বাল হুম ফী শাক্কিম মিন যিকরী। তাবারী বাক্যটিকে পড়েন এভাবে যে, তারা যে কারণ দেখিয়েছিল, আয়াত তা সরিয়ে রাখছে। তিনি বলেন, এই মুশরিকদের সমস্যা এ নয় যে মুহাম্মাদ সত্যবাদী, তা তারা জানে না। বরং তাঁর প্রতি আমার ওহি আর এই কুরআন আমার পক্ষ থেকে কি না, তা নিয়েই তারা সন্দেহে আছে। কুরতুবী প্রায় একই কথা বলেন, সম্বোধন করেন নবী ﷺ-কে: তারা জানত, তাদের মধ্যে তুমি বরাবরই সত্যবাদী ছিলে। তাদের সন্দেহ ছিল শুধু এটুকু, তোমার উপর যা নাজিল করেছি তা আমার কাছ থেকে কি না।"
          },
          {
            "en": "The commentators agree on what dhikri means. At-Tabari and al-Qurtubi gloss it as My revelation, and al-Qurtubi names it the Qur'an; al-Baghawi has My revelation and what I sent down. The Muyassar widens the object a little: they are in uncertainty, rayb, about My revelation to you, O Messenger, and My sending you. On at-Tabari's and al-Qurtubi's reading, the deniers spoke as if the problem were the man, but his honesty was known to them; what they would not grant was the message's source.",
            "bn": "এখানে ‘যিকরী’ শব্দের অর্থ নিয়ে মুফাসসিররা একমত। তাবারী ও কুরতুবী এর ব্যাখ্যা করেন ‘আমার ওহি’ বলে, আর কুরতুবী নাম ধরে বলেন, এ হলো কুরআন। বাগাভীর ভাষায়: আমার ওহি আর আমি যা নাজিল করেছি। মুয়াসসার সন্দেহের বিষয়টা একটু বড় করে দেখে: হে রাসূল, তোমার প্রতি আমার ওহি আর তোমাকে আমার পাঠানো, এ দুটো নিয়েই তারা সংশয়ে, ‘রাইব’-এ আছে। তাবারী ও কুরতুবীর পাঠে অস্বীকারকারীরা কথা বলেছিল এমনভাবে, যেন সমস্যা মানুষটাকে নিয়ে। অথচ তাঁর সততা তাদের জানা ছিল। তারা মানতে রাজি ছিল না কেবল বাণীর উৎস।"
          }
        ]
      },
      {
        "h": {
          "en": "A Doubt Settled Into",
          "bn": "যে সন্দেহে তারা থিতু হলো"
        },
        "p": [
          {
            "en": "As-Sa'di reads the clause as Allah telling where their sayings came from. Nothing they said could refute what the Messenger brought, so Allah disclosed its source: they are in doubt about My reminder, with neither knowledge nor clear evidence. He then traces a sequence. They fell into doubt and were content with it, irtadaw bihi. The plain truth came, and they resolved to stay in their doubt. So they spoke to push the truth away, not from evidence, but as a kind of fabrication, al-i'tifak.",
            "bn": "সা'দী বাক্যটিকে পড়েন এভাবে: তাদের কথাগুলো কোথা থেকে আসছে, আল্লাহ তা জানিয়ে দিচ্ছেন। রাসূল যা এনেছেন, তা খণ্ডনের যোগ্য কিছুই তাদের কথায় ছিল না। তাই আল্লাহ উৎসটা খুলে দেখালেন: তারা আমার যিকর নিয়ে সন্দেহে আছে, তাদের কাছে না আছে জ্ঞান, না আছে স্পষ্ট প্রমাণ। এরপর তিনি একটা ধারাবাহিকতা দেখান। তারা সন্দেহে পড়ল, আর তাতেই সন্তুষ্ট রইল, ‘ইরতাদাও বিহি’। স্পষ্ট সত্য তাদের কাছে এল, তবু তারা সন্দেহেই অটল থাকার পণ করল। তাই সত্যকে ঠেকাতে যা বলার বলল। কোনো প্রমাণের ভিত্তিতে নয়, বানোয়াট কথা হিসেবে, যাকে তিনি বলেন ‘আল-ই'তিফাক’।"
          },
          {
            "en": "From this as-Sa'di draws a rule. Whoever speaks from doubt and obstinacy has a word that is not accepted and does not damage the truth in the slightest; blame falls on him by the mere fact of speaking. His emphasis differs from at-Tabari's. At-Tabari locates the doubt in one place, the source of the revelation. As-Sa'di dwells on how the doubt was held: accepted, settled into, then used as a ground for speaking against the truth. The two readings sit side by side.",
            "bn": "এখান থেকে সা'দী একটি নীতি টানেন। সন্দেহ আর হঠকারিতা নিয়ে যে কথা বলে, তার কথা গ্রহণযোগ্য নয়। সত্যের গায়ে তা সামান্য আঁচড়ও কাটতে পারে না, বরং শুধু এমন কথা বলার কারণেই নিন্দা তার ঘাড়ে চাপে। তাবারীর সঙ্গে তাঁর জোর দেওয়ার জায়গা আলাদা। তাবারী সন্দেহটাকে একটি জায়গায় চিহ্নিত করেন: ওহির উৎস। সা'দীর মনোযোগ সন্দেহটা তারা কীভাবে লালন করেছে তার উপর। তারা তা মেনে নিয়েছে, তাতে থিতু হয়েছে, তারপর সেটাকেই সত্যের বিরুদ্ধে কথা বলার ভিত্তি বানিয়েছে। দুই পাঠ পাশাপাশি চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bold Because Still Untouched",
          "bn": "ছোঁয়া লাগেনি বলেই দুঃসাহস"
        },
        "p": [
          {
            "en": "The second bal turns from the cause to the time. Al-Qurtubi notes the grammar: lamma here has the sense of lam, not, with an added ma, as in 'amma qalil and fa-bima naqdihim mithaqahum. Ibn Kathir supplies the time frame: they say this only because, up to the time of their saying it, they had not tasted Allah's punishment and His vengeance. The translation's not yet carries that sense: the tasting has not come, and the clause does not promise that it never will.",
            "bn": "দ্বিতীয় ‘বাল’ কারণ থেকে ঘুরে যায় সময়ের দিকে। কুরতুবী ব্যাকরণের দিকটা দেখান: এখানে ‘লাম্মা’ মানে ‘লাম’, অর্থাৎ ‘না’, সঙ্গে একটি বাড়তি ‘মা’ যুক্ত, যেমন ‘আম্মা কালীল’ আর ‘ফাবিমা নাকদিহিম মীসাকাহুম’-এ। ইবন কাসীর যোগ করেন সময়ের সীমা। তারা এ কথা বলছে শুধু এ কারণে যে, কথাটা বলার সময় পর্যন্ত তারা আল্লাহর শাস্তি আর প্রতিশোধের স্বাদ পায়নি। অনুবাদের ‘এখনো’ শব্দটিও একই অর্থ বহন করে। স্বাদ এখনো আসেনি। কিন্তু কখনো আসবে না, এমন কোনো আশ্বাস বাক্যটি দেয় না।"
          },
          {
            "en": "Why should the absence of punishment make men speak so freely? Al-Qurtubi answers: they were deluded by the length of the respite, ightarru bi-tuli al-imhal. As-Sa'di says they spoke these words and dared to because they were given enjoyment in this world and nothing of Allah's punishment had touched them. The Muyassar and al-Baghawi state the counterfactual in a line each: had they tasted His punishment, they would not have dared to say what they said, or, in al-Baghawi's words, they would not have said this.",
            "bn": "শাস্তি না আসা মানুষকে এত বেপরোয়া করে তোলে কেন? কুরতুবীর জবাব: দীর্ঘ অবকাশ তাদের ধোঁকায় ফেলেছিল, ‘ইগতাররূ বিতূলিল ইমহাল’। সা'দী বলেন, তারা এসব কথা বলার দুঃসাহস দেখিয়েছিল, কারণ দুনিয়ায় তাদের ভোগের সামগ্রী দেওয়া হয়েছিল, আর আল্লাহর শাস্তির কিছুই তাদের গায়ে লাগেনি। মুয়াসসার আর বাগাভী এক লাইনে করে একই শর্তের কথা বলেন: তাঁর শাস্তির স্বাদ পেলে তারা যা বলেছে, তা বলার সাহস পেত না। বাগাভীর ভাষায়, এ কথা তারা বলতই না।"
          },
          {
            "en": "At-Tabari and al-Qurtubi add what the tasting would bring, and why too late. At-Tabari: Our might has not yet come down on them; had they tasted the evil end of denying Muhammad and doubting the Qur'an, they would have known for certain the truth of what they deny, when that knowledge could no longer benefit them. Al-Qurtubi: the doubt would leave them, but faith does not benefit then. Ibn Kathir: they will learn the outcome of their words on the day they are thrust into the fire of Jahannam.",
            "bn": "স্বাদ পেলে কী হতো, আর কেন তখন দেরি হয়ে যেত, তাবারী ও কুরতুবী তা যোগ করেন। তাবারী বলেন, আমার পাকড়াও এখনো তাদের উপর নামেনি। মুহাম্মাদকে মিথ্যা বলা আর কুরআন নিয়ে সন্দেহ করার মন্দ পরিণাম চাখলে যা অস্বীকার করছে, তার সত্যতা তারা নিশ্চিতভাবেই জানত। কিন্তু তখন সে জ্ঞান কোনো কাজে আসত না। কুরতুবীর কথায়: সন্দেহ তখন কেটে যেত, কিন্তু সে সময়ের ঈমান কোনো উপকার দেয় না। ইবন কাসীর বলেন, যেদিন তাদের ঠেলে জাহান্নামের আগুনে নেওয়া হবে, সেদিন নিজেদের কথার পরিণতি তারা জানবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Narration Stops",
          "bn": "বর্ণনা যেখানে থামে"
        },
        "p": [
          {
            "en": "The commentators tie the surah's opening to an occasion, set out with the article on 38:4 and only outlined here. Ibn Kathir, in the English abridgement, reports through Ibn Jarir from Ibn 'Abbas (RA) that when Abu Talib fell ill, men of Quraysh, Abu Jahl among them, came to complain of the Prophet ﷺ, and that he asked them for one word: la ilaha illa Allah. In that report the passage revealed about them ends with the words they have not yet tasted My punishment, the close of this verse.",
            "bn": "মুফাসসিররা সূরার শুরুটাকে একটি প্রেক্ষাপটের সঙ্গে যুক্ত করেন। বিস্তারিত বিবরণ আছে ৩৮:৪-এর প্রবন্ধে, এখানে শুধু রূপরেখা। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ইবন জারীরের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে: আবু তালিব অসুস্থ হলে আবু জাহলসহ কুরাইশের কিছু লোক নবী ﷺ-এর বিরুদ্ধে নালিশ নিয়ে আসে। তিনি তাদের কাছে চেয়েছিলেন একটিমাত্র কথা: লা ইলাহা ইল্লাল্লাহ। সে বর্ণনায় তাদের ব্যাপারে নাজিল হওয়া অংশটি শেষ হয়েছে ‘তারা এখনো আমার শাস্তির স্বাদ পায়নি’ কথায়, অর্থাৎ এ আয়াতের শেষে।"
          },
          {
            "en": "At-Tirmidhi records the narration from Ibn 'Abbas (RA) in his Jami', number 3232, and says of it: this hadith is hasan sahih. In his wording the revelation runs from Sad, by the Qur'an full of reminder, to this is nothing but a fabrication, that is, 38:1 to 38:7. His wording thus stops a verse short of 38:8; the report through Ibn Jarir carries the occasion to its end. No other hadith attached to 38:8 appears in the sources read for it.",
            "bn": "তিরমিযী তাঁর জামি'-তে ৩২৩২ নম্বরে ইবন আব্বাস (রাঃ) থেকে বর্ণনাটি এনেছেন, আর এ সম্পর্কে বলেছেন: হাদীসটি হাসান সহীহ। তাঁর বর্ণনার ভাষায় নাজিলের অংশ শুরু ‘সোয়াদ, উপদেশে ভরা কুরআনের শপথ’ থেকে, আর শেষ ‘এ তো বানানো কথা ছাড়া কিছু নয়’ পর্যন্ত, অর্থাৎ ৩৮:১ থেকে ৩৮:৭। তিরমিযীর ভাষ্য তাই ৩৮:৮-এর আগেই থেমে যায়। প্রেক্ষাপটকে এ আয়াতের শেষ পর্যন্ত টেনে আনে ইবন জারীরের সূত্রের বর্ণনাটি। এ আয়াতের জন্য পড়া সূত্রগুলোতে ৩৮:৮-এর সঙ্গে যুক্ত আর কোনো হাদীস পাওয়া যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Respite Is Not a Verdict",
          "bn": "অবকাশ মানেই রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports the words of a particular group, the chiefs of Quraysh in the Prophet's ﷺ own time, and Allah's answer to them. It describes what it describes and licenses nothing against any living person or community: not their descendants, not anyone yet to accept the message, not anyone who questions it today. Nor may a reader pronounce on another person's hidden doubt. Allah told what was in those men; no reader has been told what is in anyone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর নিজের সময়ের একটি নির্দিষ্ট দলের, কুরাইশ প্রধানদের কথা জানায়, আর জানায় তাদের প্রতি আল্লাহর জবাব। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কোনো অনুমতি দেয় না। না তাদের বংশধরদের বিরুদ্ধে, না যারা এখনো বাণী গ্রহণ করেনি তাদের বিরুদ্ধে, না আজ যারা প্রশ্ন তোলে তাদের বিরুদ্ধে। অন্যের মনের গোপন সন্দেহ নিয়ে রায় দেওয়ার অনুমতিও পাঠকের নেই। ওই লোকদের ভেতরে কী ছিল, আল্লাহ তা জানিয়েছেন। অন্য কারও ভেতরে কী আছে, তা কোনো পাঠককে জানানো হয়নি।"
          },
          {
            "en": "The pattern the commentators trace is old and close at hand. The chiefs weighed the message by the standing of the man who brought it, found him short by their scales of lineage and age, and stopped there. A reader can catch the same reflex in a family, a mosque or an office, when a reminder comes from someone younger, newer or poorer and is set aside before it is heard. As-Sa'di's question still applies: where, in an objection about the bearer, is any proof against what he bears?",
            "bn": "মুফাসসিররা যে ধরনটা দেখান, তা পুরোনো, আবার খুব কাছেরও। প্রধানরা বাণীকে মেপেছিল তার বাহকের মর্যাদা দিয়ে। বংশ আর বয়সের নিজেদের দাঁড়িপাল্লায় তাঁকে খাটো পেয়ে সেখানেই থেমে গিয়েছিল। একই অভ্যাস পাঠক ধরতে পারেন পরিবারে, মসজিদে বা অফিসে। বয়সে ছোট, নতুন বা গরিব কারও কাছ থেকে উপদেশ এলে শোনার আগেই তা সরিয়ে রাখা হয়। সা'দীর প্রশ্নটা এখনো খাটে: বাহককে নিয়ে আপত্তির মধ্যে সে যা বয়ে এনেছে তার বিরুদ্ধে প্রমাণ কোথায়?"
          },
          {
            "en": "The last clause speaks to anyone living at ease with an unexamined doubt. The respite al-Qurtubi names is real, but a respite is not an acquittal. At-Tabari and al-Qurtubi both describe a certainty that arrives only with the punishment, when it no longer helps. The verse leaves its reader a better order of things: to settle a doubt now, by looking honestly at the reminder itself, rather than later, by tasting what comes of having ignored it.",
            "bn": "শেষ বাক্যটি কথা বলে তাদের সঙ্গে, যারা যাচাই না করা কোনো সন্দেহ নিয়ে নিশ্চিন্তে দিন কাটাচ্ছে। কুরতুবী যে অবকাশের কথা বলেন, তা বাস্তব। কিন্তু অবকাশ মানে খালাস নয়। তাবারী ও কুরতুবী দুজনেই এমন এক নিশ্চয়তার বর্ণনা দেন, যা আসে শুধু শাস্তির সঙ্গে, যখন তা আর কোনো কাজে লাগে না। আয়াত পাঠকের সামনে রেখে যায় ভালো পথটা। সন্দেহের নিষ্পত্তি করুন এখনই, খোলা মনে খোদ উপদেশবাণীর দিকে তাকিয়ে। পরে উপেক্ষার পরিণাম চেখে নয়।"
          }
        ]
      }
    ]
  },
  "38:9": {
    "sections": [
      {
        "h": {
          "en": "Seven Words, Asked Back",
          "bn": "সাত শব্দে পাল্টা প্রশ্ন"
        },
        "p": [
          {
            "en": "Am 'indahum khaza'inu rahmati rabbika al-'Azizi al-Wahhab: or do they have the treasuries of the mercy of your Lord, the Mighty, the Bestower? The verse is seven Arabic words long. It follows straight on from the question the deniers asked in 38:8, has the reminder been sent down to him from among us?, and it answers with a question of its own. It does not defend the man they doubted. It asks who holds what they presumed to hand out.",
            "bn": "আম ইনদাহুম খাযাইনু রাহমাতি রাব্বিকাল আযীযিল ওয়াহহাব: নাকি তাদের কাছে আছে তোমার রবের রহমতের ভান্ডার, যিনি মহাপরাক্রমশালী, মহাদাতা? আরবিতে আয়াতটি সাতটি শব্দের। ঠিক আগের আয়াত ৩৮:৮-এ অস্বীকারকারীরা প্রশ্ন তুলেছিল, আমাদের মধ্য থেকে তার উপরেই কি উপদেশবাণী নাযিল হলো? এ আয়াত সে প্রশ্নের জবাব দেয় পাল্টা প্রশ্ন করে। যাঁকে নিয়ে তাদের সন্দেহ, তাঁর পক্ষে এখানে কোনো সাফাই নেই। প্রশ্নটা বরং এই: যা তারা নিজেদের মর্জিমতো বণ্টন করতে চায়, তার ভান্ডার কার হাতে?"
          },
          {
            "en": "At-Tabari spells out who is meant and who is addressed. His paraphrase runs: do these polytheists, who deny Allah's revelation to Muhammad, have the treasuries of your Lord's mercy, O Muhammad? The deniers are spoken of from a distance, 'indahum, with them; the Prophet ﷺ is spoken to directly, rabbika, your Lord. The question is about them but said to him, and at-Tabari ends it on what the Prophet ﷺ had been given.",
            "bn": "কার কথা হচ্ছে আর কাকে বলা হচ্ছে, তাবারী তা খুলে বলেন। তাঁর ব্যাখ্যায় প্রশ্নটা এমন: মুহাম্মাদের প্রতি আল্লাহর ওহী যারা অস্বীকার করে, সেই মুশরিকদের কাছে কি তোমার রবের রহমতের ভান্ডার আছে, হে মুহাম্মাদ? অস্বীকারকারীদের কথা এসেছে দূর থেকে বলার ঢঙে: ইনদাহুম, তাদের কাছে। আর নবী ﷺ-কে ডাকা হয়েছে সরাসরি: রাব্বিকা, তোমার রব। প্রশ্ন তাদের নিয়ে, কিন্তু বলা হচ্ছে তাঁকে। আর তাবারী ব্যাখ্যাটি শেষ করেন নবী ﷺ-কে যা দেওয়া হয়েছিল, সে কথায়।"
          },
          {
            "en": "Ibn Kathir names the tone in a word: Allah says this munkiran 'alayhim, denouncing them. The next verse, 38:10, presses from a wider side, asking whether the dominion of the heavens and the earth is theirs and daring them to climb up through the means; it is only pointed to here. The verses after it, 38:11 and 38:12, have their own article.",
            "bn": "ইবন কাসীর এক শব্দে সুরটা ধরিয়ে দেন: আল্লাহ এ কথা বলছেন মুনকিরান আলাইহিম, তাদের নিন্দা জানিয়ে। পরের আয়াত ৩৮:১০ আরও বড় পরিসর থেকে চাপ দেয়। সেখানে প্রশ্ন, আসমান ও জমিনের রাজত্ব কি তাদের? তাহলে তারা উপায়-উপকরণ বেয়ে উপরে উঠে দেখাক। সে আয়াতের দিকে এখানে শুধু ইঙ্গিত করা হলো। তার পরের ৩৮:১১ ও ৩৮:১২ আয়াতের আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked in Order to Rebuke",
          "bn": "তিরস্কারের জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse opens with am. Al-Baghawi glosses it with the plain form of a question, a-'indahum, do they have? Al-Qurtubi says more. Am, he writes, can carry the sense of taqri', rebuke, when the speech is joined to speech before it. His example is the opening of Surah as-Sajda: Alif Lam Mim; the sending down of the Book, no doubt in it, from the Lord of the worlds; or do they say, he forged it? (32:1 to 32:3)",
            "bn": "আয়াতের শুরু 'আম' দিয়ে। বাগাভী এর ব্যাখ্যা দেন সাধারণ প্রশ্নের রূপে: আ-ইনদাহুম, তাদের কাছে কি আছে? কুরতুবী আরেকটু বলেন। তাঁর মতে, কথাটা আগের কথার সঙ্গে জুড়ে থাকলে 'আম' তাকরী', অর্থাৎ ভর্ৎসনার অর্থ বহন করতে পারে। উদাহরণ হিসেবে তিনি আনেন সূরা সাজদার শুরু: আলিফ লাম মীম। এ কিতাবের অবতরণ জগতসমূহের রবের পক্ষ থেকে, এতে কোনো সন্দেহ নেই। নাকি তারা বলে, সে এটা বানিয়ে নিয়েছে? (৩২:১ থেকে ৩২:৩)"
          },
          {
            "en": "On that reading the question asks for no information; joined to what the deniers had just said, it rebukes it. Al-Qurtubi also relays, with qila, it has been said, a paraphrase of the sense: or do they have this, so that they could keep from Muhammad ﷺ the prophethood with which Allah favoured him? They spoke as if they could judge who was fit for the reminder; the question asks what they held that gave them that right.",
            "bn": "এ পাঠে প্রশ্নটা কোনো তথ্য জানতে চায় না। অস্বীকারকারীরা সবে যা বলেছে, তার সঙ্গে জুড়ে গিয়ে প্রশ্নটা সে কথাকে ভর্ৎসনা করে। কুরতুবী 'কীলা', অর্থাৎ বলা হয়েছে, বলে আরেকটি ব্যাখ্যাও আনেন: নাকি তাদের হাতে এটা আছে, যাতে আল্লাহ মুহাম্মাদ ﷺ-কে যে নবুওয়াত দিয়ে অনুগ্রহ করেছেন, তা থেকে তাঁকে তারা বঞ্চিত করতে পারে? তারা কথা বলছিল যেন উপদেশবাণী পাওয়ার যোগ্য কে, তা বিচারের ভার তাদের। প্রশ্নটা জানতে চায়, কী হাতে থাকায় তারা এ অধিকার পেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Treasuries Opened by Keys",
          "bn": "চাবিতে খোলে ভান্ডার"
        },
        "p": [
          {
            "en": "Khaza'in is a plural: not one treasury but treasuries. Two commentators reach for another picture to explain it. At-Tabari writes ya'ni mafatih rahmati rabbika, that is, the keys of your Lord's mercy. Al-Baghawi uses the same word for a narrower gift: mafatih an-nubuwwa, the keys of prophethood, which they would hand to whomever they wished. On this gloss the question is less about what is stored than about who is allowed to open it.",
            "bn": "খাযাইন বহুবচন: একটি ভান্ডার নয়, অনেক ভান্ডার। দুজন মুফাসসির এর ব্যাখ্যায় অন্য একটা ছবি আনেন। তাবারী লেখেন, ইয়া'নী মাফাতীহা রাহমাতি রাব্বিকা, অর্থাৎ তোমার রবের রহমতের চাবি। বাগাভী একই শব্দ ব্যবহার করেন আরও নির্দিষ্ট এক দানের বেলায়: মাফাতীহুন নুবুওয়াহ, নবুওয়াতের চাবি, যা তারা যাকে খুশি তাকে দিত। এ ব্যাখ্যায় ভান্ডারে কী জমা আছে, প্রশ্নটা ততটা সে নিয়ে নয়। আসল প্রশ্ন, তা খোলার অনুমতি কার।"
          },
          {
            "en": "Others keep the picture of stores and sharpen the verb. The Muyassar asks: am hum yamlikuna khaza'ina fadli rabbik, or do they own the treasuries of your Lord's bounty? As-Sa'di gives the answer: wa laysa dhalika bi-aydihim, and that is not in their hands. Three phrasings stand together: the verse's 'indahum, with them; the Muyassar's yamlikuna, they own; as-Sa'di's bi-aydihim, in their hands. Each is about possession, and each expects the answer no.",
            "bn": "অন্যরা ভান্ডারের ছবিটাই রাখেন, তবে ক্রিয়াটা আরও ধারালো করেন। মুয়াসসার প্রশ্ন করে: আম হুম ইয়ামলিকূনা খাযাইনা ফাদলি রাব্বিক, নাকি তোমার রবের অনুগ্রহের ভান্ডারের মালিক তারা? সা'দী উত্তরটা দিয়ে দেন: ওয়া লাইসা যালিকা বিআইদীহিম, ওটা তাদের হাতে নয়। তিনটি শব্দ তাই পাশাপাশি দাঁড়ায়। আয়াতের ইনদাহুম, তাদের কাছে; মুয়াসসারের ইয়ামলিকূনা, তারা মালিক; সা'দীর বিআইদীহিম, তাদের হাতে। প্রতিটিই মালিকানার প্রশ্ন, আর প্রতিটির প্রত্যাশিত উত্তর একটাই: না।"
          }
        ]
      },
      {
        "h": {
          "en": "Prophethood, Bounty, or Both",
          "bn": "নবুওয়াত, অনুগ্রহ, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Which mercy is meant? At-Tabari reads it through the name that closes the verse. Al-Wahhab, he says, gives to whom He wills of His creation what He wills of mulk, sultan and nubuwwa: kingship, authority and prophethood. Then he says what the deniers would do with the keys: fa-yamna'uka ya Muhammad, so that they could withhold from you, O Muhammad, the honour, al-karama, that Allah favoured you with, and the message, ar-risala, by which He preferred you.",
            "bn": "কোন রহমতের কথা বলা হচ্ছে? তাবারী একে পড়েন আয়াতের শেষ নামটির আলোয়। তাঁর ভাষায় আল-ওয়াহহাব নিজ সৃষ্টির মধ্যে যাকে চান, তাকে দেন যা চান: মুলক, সুলতান ও নুবুওয়াত, অর্থাৎ রাজত্ব, ক্ষমতা ও নবুওয়াত। তারপর তিনি বলেন, চাবি হাতে পেলে অস্বীকারকারীরা কী করত: ফা-ইয়ামনাঊকা ইয়া মুহাম্মাদ। হে মুহাম্মাদ, আল্লাহ তোমাকে যে মর্যাদা, আল-কারামা, দিয়ে অনুগ্রহ করেছেন, আর যে রিসালাত দিয়ে তোমাকে শ্রেষ্ঠত্ব দিয়েছেন, তা থেকে তারা তোমাকে বঞ্চিত করত।"
          },
          {
            "en": "Al-Baghawi narrows the word. He glosses rahma here as ni'ma, a blessing, and then names the blessing: the keys of prophethood. Al-Qurtubi's relayed paraphrase also names prophethood. The Muyassar goes the other way and widens it. Its treasuries are of your Lord's fadl, His bounty, and the Bestower gives what He wills min rizqihi wa fadlih, of His provision and His bounty. As-Sa'di calls it fadluhu wa rahmatuh, His favour and His mercy.",
            "bn": "বাগাভী শব্দটাকে সংকীর্ণ করেন। তিনি এখানে রাহমার ব্যাখ্যা দেন নি'মা, নিয়ামত, তারপর সে নিয়ামতের নামও বলেন: নবুওয়াতের চাবি। কুরতুবীর উদ্ধৃত ব্যাখ্যাতেও নবুওয়াতের কথাই আছে। মুয়াসসার উল্টো দিকে গিয়ে শব্দটাকে প্রশস্ত করে। তার ভাষায় ভান্ডার হলো তোমার রবের ফাদলের, অর্থাৎ অনুগ্রহের, আর মহাদাতা যা চান দেন মিন রিযকিহী ওয়া ফাদলিহী, তাঁর রিযিক ও অনুগ্রহ থেকে। সা'দী একে বলেন ফাদলুহূ ওয়া রাহমাতুহূ, তাঁর অনুগ্রহ ও তাঁর রহমত।"
          },
          {
            "en": "The readings form a range more than a dispute. The question in 38:8 was about the reminder coming down on him, so the narrower reading, prophethood, meets it directly. At-Tabari sets prophethood among kingship and authority; the Muyassar opens the word to provision and bounty. Either way, the stores are not with the deniers, and who receives the gift is not theirs to decide.",
            "bn": "এসব ব্যাখ্যা পরস্পরবিরোধী নয়, বরং একই অর্থের ছোট-বড় পরিসর। ৩৮:৮-এর প্রশ্ন ছিল তাঁর উপর উপদেশবাণী নাযিল হওয়া নিয়ে, তাই সংকীর্ণ ব্যাখ্যাটি, অর্থাৎ নবুওয়াত, সরাসরি সে প্রশ্নের জবাব হয়। তাবারী নবুওয়াতকে রাখেন রাজত্ব ও ক্ষমতার পাশে। মুয়াসসার শব্দটাকে খুলে দেয় রিযিক ও অনুগ্রহের দিকে। যে অর্থই নেওয়া হোক, ভান্ডার অস্বীকারকারীদের কাছে নেই, আর দান কে পাবে তা ঠিক করার ভারও তাদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not in Their Hands",
          "bn": "তাদের হাতে নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as answering a claim hidden in their words. If they had the treasuries, he says, fa-yu'tuna minha man sha'u wa yamna'una minha man sha'u: they would give from them to whomever they wished and withhold from whomever they wished. He finds that claim in what they had just said: has the reminder been sent down on him from among us?",
            "bn": "সা'দীর পাঠে আয়াতটি তাদের কথার ভেতরে লুকোনো এক দাবির জবাব। তিনি বলেন, ভান্ডার তাদের হাতে থাকলে ফা-ইউ'তূনা মিনহা মান শাঊ ওয়া ইয়ামনাঊনা মিনহা মান শাঊ: যাকে খুশি তা থেকে দিত, যাকে খুশি বঞ্চিত করত। এ দাবি তিনি খুঁজে পান তাদের সদ্য বলা কথায়: আমাদের মধ্য থেকে তার উপরেই কি উপদেশবাণী নাযিল হলো?"
          },
          {
            "en": "Then comes his verdict: hadha fadluhu ta'ala wa rahmatuh, wa laysa dhalika bi-aydihim hatta yatahajjaru 'ala Allah. This is His favour and His mercy, and it is not in their hands, so that they could fence Allah in. The phrase is pointed. Those who would choose who receives revelation were, in his words, trying to put a fence around the giving of the very Lord whom the verse names al-Wahhab.",
            "bn": "এরপর তাঁর রায়: হাযা ফাদলুহূ তাআলা ওয়া রাহমাতুহূ, ওয়া লাইসা যালিকা বিআইদীহিম হাত্তা ইয়াতাহাজ্জারূ আলাল্লাহ। এ তাঁর অনুগ্রহ, তাঁর রহমত। এটা তাদের হাতে নয় যে তারা আল্লাহকে বেড়া দিয়ে ঘিরে রাখবে। কথাটা তীক্ষ্ণ। ওহী কে পাবে, তা যারা নিজেরা বাছাই করতে চেয়েছিল, সা'দীর ভাষায় তারা বেড়া দিতে চাইছিল সেই রবের দানের চারপাশে, আয়াত যাঁকে আল-ওয়াহহাব নামে ডাকে।"
          },
          {
            "en": "Al-Qurtubi relays a second link, further back. It has been said, he reports, that this verse is joined to 38:4, they wondered that a warner had come to them from among themselves. The meaning then is that Allah sends whom He wills, li-anna khaza'in as-samawati wal-ard lahu, because the treasuries of the heavens and the earth are His. As-Sa'di's link runs to the objection just before, this one to the wonder five verses back; both reach the same claim.",
            "bn": "কুরতুবী আরও পেছনের আরেকটি যোগসূত্র উদ্ধৃত করেন। তিনি জানান, বলা হয়েছে যে এ আয়াত যুক্ত ৩৮:৪-এর সঙ্গে: তারা বিস্মিত হলো যে তাদের মধ্য থেকেই একজন সতর্ককারী তাদের কাছে এসেছে। তখন অর্থ দাঁড়ায়, আল্লাহ যাকে চান রাসূল করে পাঠান, লি-আন্না খাযাইনাস সামাওয়াতি ওয়াল আরদি লাহূ, কারণ আসমান ও জমিনের ভান্ডার তাঁরই। সা'দীর যোগসূত্র ঠিক আগের আপত্তির সঙ্গে, আর এটি পাঁচ আয়াত আগের বিস্ময়ের সঙ্গে। দুটোই পৌঁছায় একই সিদ্ধান্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty, and Giving at Will",
          "bn": "পরাক্রমশালী, ইচ্ছামতো দাতা"
        },
        "p": [
          {
            "en": "The two names at the end describe rabbika, your Lord. For al-'Aziz, at-Tabari has al-'aziz fi sultanih, mighty in His authority, and the Muyassar uses the same words. Al-Baghawi has al-'aziz fi mulkih, mighty in His dominion. Ibn Kathir gives his own phrase, alladhi la yuram janabuh, He whose side is not assailed, rendered in the English abridgement as whose might cannot be overcome.",
            "bn": "শেষের দুটি নাম রাব্বিকা, তোমার রবের পরিচয়। আল-আযীযের ব্যাখ্যায় তাবারী বলেন আল-আযীযু ফী সুলতানিহী, নিজের কর্তৃত্বে পরাক্রমশালী। মুয়াসসারও হুবহু একই কথা বলে। বাগাভী বলেন আল-আযীযু ফী মুলকিহী, নিজের রাজত্বে পরাক্রমশালী। ইবন কাসীর দেন নিজের একটি বাক্য: আল্লাযী লা ইউরামু জানাবুহূ, যাঁর দিকে কেউ হাত বাড়াতে পারে না। ইংরেজি সংক্ষিপ্ত সংস্করণে এর অনুবাদ: সেই মহাপরাক্রমশালী, যাঁর শক্তিকে কেউ হারাতে পারে না।"
          },
          {
            "en": "For al-Wahhab the glosses share a single shape. Ibn Kathir: alladhi yu'ti ma yuridu li-man yurid, who gives what He wants to whom He wants. At-Tabari: who bestows on whom He wills of His creation what He wills. The Muyassar adds the matter of the gift: of His provision and His bounty. Al-Baghawi names the gift itself: al-Wahhab, wahaba an-nubuwwa li-Muhammad ﷺ, He gifted prophethood to Muhammad ﷺ.",
            "bn": "আল-ওয়াহহাবের ব্যাখ্যাগুলো প্রায় একই ছাঁচে ঢালা। ইবন কাসীর: আল্লাযী ইউ'তী মা ইউরীদু লিমান ইউরীদ, যিনি যাকে চান, যা চান দেন। তাবারী: নিজ সৃষ্টির মধ্যে যাকে চান, যা চান দান করেন। মুয়াসসার দানের ধরনটাও বলে দেয়: তাঁর রিযিক ও অনুগ্রহ থেকে। আর বাগাভী দানটির নামই বলে দেন: আল-ওয়াহহাব, ওয়াহাবান নুবুওয়াতা লি-মুহাম্মাদ ﷺ, তিনি মুহাম্মাদ ﷺ-কে নবুওয়াত দান করেছেন।"
          },
          {
            "en": "Read with these glosses, the names answer the deniers twice: al-'Aziz, that no one can force the stores or bar them; al-Wahhab, that the giving is His to decide. The second name returns later in this surah. In 38:35 Sulayman (AS) asks his Lord for forgiveness, then for a kingdom, and ends, innaka anta al-Wahhab, You are the Bestower. The deniers spoke as if the keys were theirs; a prophet asks Him who holds them.",
            "bn": "এ ব্যাখ্যাগুলোর আলোয় নাম দুটি অস্বীকারকারীদের দুবার জবাব দেয়। আল-আযীয বলে, কেউ জোর করে ভান্ডার খুলতে বা আটকে দিতে পারে না। আল-ওয়াহহাব বলে, দান করার সিদ্ধান্ত তাঁরই। দ্বিতীয় নামটি এই সূরাতেই পরে আবার আসে। ৩৮:৩৫ আয়াতে সুলাইমান (আঃ) রবের কাছে আগে মাগফিরাত চান, তারপর রাজত্ব, আর শেষ করেন এই বলে: ইন্নাকা আনতাল ওয়াহহাব, নিশ্চয়ই আপনিই মহাদাতা। অস্বীকারকারীরা কথা বলেছিল যেন চাবি তাদের হাতে। আর একজন নবী চেয়ে নেন তাঁর কাছে, চাবি যাঁর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even a Date-Stone's Skin",
          "bn": "খেজুর বিচির পর্দাটুকুও নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir introduces the verse with a long sentence. Allah makes clear, he says, that He is al-mutasarrif fi mulkih, who disposes of His dominion and does what He wills: who gives whom He wills what He wills, honours and humbles whom He wills, guides and sends astray whom He wills, sends down the Ruh by His command on whom He wills of His servants, and seals the heart of whom He wills, so that none can guide him after Allah.",
            "bn": "ইবন কাসীর আয়াতটির ভূমিকা টানেন দীর্ঘ এক বাক্যে। তিনি বলেন, আল্লাহ স্পষ্ট করে দিচ্ছেন যে তিনিই আল-মুতাসাররিফু ফী মুলকিহী, নিজের রাজত্ব যিনি নিজেই চালান, যা চান তা-ই করেন। যাকে চান, যা চান দেন। যাকে চান সম্মান দেন, যাকে চান অপদস্থ করেন। যাকে চান হিদায়াত দেন, যাকে চান পথভ্রষ্ট করেন। নিজ আদেশে বান্দাদের মধ্যে যার উপর চান রূহ নাযিল করেন। যার অন্তরে চান মোহর মেরে দেন, তখন আল্লাহর পরে আর কেউ তাকে হিদায়াত দিতে পারে না।"
          },
          {
            "en": "Against that he sets the servants. They own nothing of the matter, la yamlikuna shay'an min al-amr, and have no share in disposing of His dominion, not even mithqal dharra, a speck's weight, nor a qitmir, which the English abridgement renders as the thin membrane over a date stone. The abridgement also explains the Ruh as Jibril. That, Ibn Kathir says, is why the question is put. People who own not a date-stone's skin had spoken as if revelation were theirs to assign.",
            "bn": "এর বিপরীতে তিনি রাখেন বান্দাদের। কোনো বিষয়ের মালিকানা তাদের নেই, লা ইয়ামলিকূনা শাইআন মিনাল আমর। তাঁর রাজত্ব পরিচালনায় তাদের কোনো অংশ নেই, মিসকালা যাররাহ, এক কণা পরিমাণও না। কিতমীরেরও মালিক তারা নয়, যার অনুবাদ ইংরেজি সংক্ষিপ্ত সংস্করণে খেজুর বিচির উপরের পাতলা আবরণ। সংস্করণটি রূহের ব্যাখ্যায় জিবরীলের নাম বলে। ইবন কাসীর বলেন, এ কারণেই প্রশ্নটা তোলা হয়েছে। খেজুর বিচির পর্দাটুকুরও মালিক যারা নয়, তারা কথা বলছিল যেন ওহী কাকে দেওয়া হবে, তা ঠিক করার ভার তাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "If They Held the Keys",
          "bn": "চাবি যদি তাদের হাতে থাকত"
        },
        "p": [
          {
            "en": "Ibn Kathir calls the verse similar to 4:53 to 4:55: or have they a share of the dominion? Then they would not give people even a naqir, a speck on the back of a date stone. Or do they envy people for what Allah has given them of His bounty? One caution belongs here. Envy is the word of 4:54, which Ibn Kathir sets beside this verse; 38:9 itself does not use it, and none of the commentators read for 38:9 names envy as the deniers' motive.",
            "bn": "ইবন কাসীর আয়াতটিকে ৪:৫৩ থেকে ৪:৫৫ আয়াতের সদৃশ বলেন: রাজত্বে কি তাদের কোনো অংশ আছে? তাহলে তো তারা মানুষকে এক নাকীরও দিত না, খেজুর বিচির পিঠের ছোট্ট দাগটুকুও না। নাকি আল্লাহ নিজ অনুগ্রহে মানুষকে যা দিয়েছেন, তার জন্য তারা মানুষকে হিংসা করে? এখানে একটা সতর্কতা দরকার। হিংসা শব্দটা ৪:৫৪ আয়াতের, যে আয়াতকে ইবন কাসীর এর পাশে রেখেছেন। ৩৮:৯ নিজে এ শব্দ ব্যবহার করেনি, আর ৩৮:৯-এর জন্য পড়া মুফাসসিরদের কেউ হিংসাকে অস্বীকারকারীদের উদ্দেশ্য বলেননি।"
          },
          {
            "en": "His other parallel is closer still in wording. In 17:100 the Prophet ﷺ is told to say: if you owned the treasuries of my Lord's mercy, you would hold back for fear of spending, and man is ever stingy. Khaza'ina rahmati rabbi there, khaza'inu rahmati rabbika here: the phrase is nearly the same. The English abridgement glosses mercy in that verse as wealth.",
            "bn": "তাঁর অন্য সদৃশ আয়াতটি শব্দের দিক থেকে আরও কাছের। ১৭:১০০ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: আমার রবের রহমতের ভান্ডারের মালিক যদি তোমরা হতে, তবে খরচ হয়ে যাওয়ার ভয়ে হাত গুটিয়ে রাখতে, আর মানুষ বড়ই কৃপণ। সেখানে খাযাইনা রাহমাতি রাব্বী, এখানে খাযাইনু রাহমাতি রাব্বিকা: কথাটা প্রায় হুবহু এক। ইংরেজি সংক্ষিপ্ত সংস্করণ সে আয়াতে রহমতের ব্যাখ্যা দিয়েছে সম্পদ।"
          },
          {
            "en": "Al-Baghawi offers one parallel of his own, 43:32, is it they who apportion your Lord's mercy?, where he too reads mercy as prophethood. That verse was taken up with 38:8, as were the people of Salih (AS) in 54:25 and 54:26, whom Ibn Kathir recalls last; neither is retold here. No hadith attached to this verse appears in the sources read for it.",
            "bn": "বাগাভী নিজের একটি সদৃশ আয়াত আনেন, ৪৩:৩২: তোমার রবের রহমত কি তারাই বণ্টন করে? সেখানেও তিনি রহমত বলতে নবুওয়াত বোঝেন। সে আয়াতের আলোচনা হয়েছে ৩৮:৮-এর সঙ্গে। ইবন কাসীর এখানে শেষে যাদের কথা স্মরণ করেন, ৫৪:২৫ ও ৫৪:২৬ আয়াতে সালিহ (আঃ)-এর কওম, তাদের কথাও সেখানে এসেছে। তাই এখানে আর পুনরাবৃত্তি নয়। যে সূত্রগুলো পড়া হয়েছে, তাতে এ আয়াতের সঙ্গে যুক্ত কোনো হাদীস পাওয়া যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Keys None of Us Hold",
          "bn": "যে চাবি কারও হাতে নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers the deniers of Makkah in the Prophet's ﷺ own time, who objected that the reminder had come to him and not to them. It describes what it describes and licenses nothing against any living person or community: not their descendants, not anyone who has yet to accept the message, not anyone who questions it today. No reader holds the treasuries either, so no reader may cast someone else in the deniers' role.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জবাব দিচ্ছে নবী ﷺ-এর সমকালীন মক্কার অস্বীকারকারীদের, যারা আপত্তি তুলেছিল, উপদেশবাণী তাদের কাছে না এসে তাঁর কাছে কেন এল। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। তাদের বংশধরদের বিরুদ্ধে নয়, যারা এখনো এ বাণী গ্রহণ করেনি তাদের বিরুদ্ধে নয়, আজ যারা এ নিয়ে প্রশ্ন তোলে তাদের বিরুদ্ধেও নয়। ভান্ডার কোনো পাঠকের হাতেও নেই, তাই অন্য কাউকে সেই অস্বীকারকারীদের জায়গায় বসানোর অধিকারও কারও নেই।"
          },
          {
            "en": "As-Sa'di's phrase reaches past Makkah. Fencing in what is Allah's to give is not a chieftain's fault alone. Anyone can decide in advance that guidance is not for that kind of person, that a sinner or a newcomer does not deserve a hearing, that a gift went to the wrong hands. Each such verdict speaks from a store the speaker does not own, and the verse asks each the same question: is it with you?",
            "bn": "সা'দীর কথাটা মক্কা ছাড়িয়ে যায়। আল্লাহর দানকে বেড়া দিয়ে আটকানোর দোষ শুধু গোত্রপতিদের নয়। যে কেউ আগেভাগে ঠিক করে ফেলতে পারে, হিদায়াত ওই ধরনের মানুষের জন্য নয়। গুনাহগার বা নতুন আসা লোকের কথা শোনার দরকার নেই। অমুককে যা দেওয়া হয়েছে, তা ভুল হাতে গেছে। এমন প্রতিটি রায় আসে এমন এক ভান্ডার থেকে, যার মালিক রায়দাতা নিজে নন। আয়াত প্রত্যেককে একই প্রশ্ন করে: ভান্ডার কি আপনার কাছে?"
          },
          {
            "en": "The names also turn the reader the other way. If the stores are His and He is al-Wahhab, then whatever a person has been given, of faith, knowledge, means or standing, came out of His stores, not out of the person's own. A reader may leave this verse with two habits: to be glad when Allah gives to another, and to ask of Him, as Sulayman (AS) did, by the name al-Wahhab.",
            "bn": "নাম দুটি পাঠককে উল্টো দিকেও ফেরায়। ভান্ডার যদি তাঁর হয়, আর তিনিই আল-ওয়াহহাব হন, তবে ঈমান, ইলম, সম্পদ বা সম্মান, কারও হাতে যা-ই এসেছে, এসেছে তাঁর ভান্ডার থেকে, নিজের ভান্ডার থেকে নয়। এ আয়াত থেকে পাঠক দুটি অভ্যাস নিয়ে যেতে পারেন। আল্লাহ অন্যকে দিলে খুশি হওয়া। আর সুলাইমান (আঃ)-এর মতো তাঁকে আল-ওয়াহহাব নামে ডেকে তাঁর কাছেই চাওয়া।"
          }
        ]
      }
    ]
  },
  "38:11-12": {
    "sections": [
      {
        "h": {
          "en": "A Host, Named in Six Words",
          "bn": "ছয় শব্দে এক বাহিনী"
        },
        "p": [
          {
            "en": "Jundun mā hunālika mahzūmun mina l-aḥzāb. The verse is six Arabic words long, and the verse after it, 38:12, is eight. Together they answer the Makkan chiefs of Surah Ṣād's opening: the leaders who called the oneness of God a strange thing in 38:5, and who asked in 38:8 why the Reminder should come down on him, of all of them. Just before, 38:9 and 38:10 asked whether they hold the treasuries of their Lord's mercy, or the dominion of the heavens and the earth, and dared them to climb up through the means if they did.",
            "bn": "জুনদুম মা হুনালিকা মাহযূমুম মিনাল আহযাব। আরবিতে আয়াতটি মাত্র ছয়টি শব্দের, আর পরের আয়াত ৩৮:১২ আটটি শব্দের। দুটো মিলে জবাব দিচ্ছে মক্কার সেই সরদারদের, যাদের কথায় সূরা সোয়াদের শুরুটা ভরা। ৩৮:৫ আয়াতে তারাই এক ইলাহের কথাকে আজব ব্যাপার বলেছিল। ৩৮:৮ আয়াতে তারাই প্রশ্ন তুলেছিল, আমাদের সবার মধ্যে কেবল তার উপরেই কি বাণী নামল? ঠিক আগে ৩৮:৯ ও ৩৮:১০ আয়াত তাদের জিজ্ঞেস করেছে: রবের রহমতের ভান্ডার কি তোমাদের হাতে? আসমান-জমিনের রাজত্ব কি তোমাদের? তাহলে উপায়-উপকরণ বেয়ে উপরে উঠে দেখাও।"
          },
          {
            "en": "The grammar is compact, and the commentators unpack it the same way. Al-Qurtubi reads jund as the predicate of an omitted subject: they are a host. At-Tabari, al-Qurtubi and al-Baghawi all treat the small word mā as ṣila, a connective that adds weight without adding a new meaning. At-Tabari then rebuilds the sentence in plain order: they are a host from the confederates, defeated there. Hunālika, there, belongs with defeated; mina l-aḥzāb, from the confederates, belongs with host. What remains is a gathered army, named in advance for how it will end.",
            "bn": "বাক্যটা ঠাসা, আর তাফসীরকারেরা তা খোলেন একইভাবে। কুরতুবীর মতে জুনদ শব্দের আগে একটা কর্তা উহ্য আছে, অর্থাৎ পুরো কথাটা: তারা এক বাহিনী। তাবারী, কুরতুবী ও বাগাভী তিনজনই ছোট্ট শব্দ মা-কে সিলা ধরেন। অর্থাৎ শব্দটা নতুন কোনো অর্থ আনে না, কথায় জোর আনে। তাবারী তারপর বাক্যটা সোজা ক্রমে সাজিয়ে দেন: তারা আহযাবের অন্তর্ভুক্ত এক বাহিনী, সেখানে পরাজিত। হুনালিকা, মানে সেখানে, যুক্ত পরাজিত শব্দের সঙ্গে। মিনাল আহযাব, মানে দলগুলোর মধ্য থেকে, যুক্ত বাহিনী শব্দের সঙ্গে। বাকি থাকে জড়ো হওয়া এক সেনাদল, যার পরিণতি আগেভাগেই বলে দেওয়া আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cracked Like a Waterskin",
          "bn": "মশকের মতো ফেটে যাওয়া"
        },
        "p": [
          {
            "en": "Mahzūm means defeated, but al-Qurtubi lets the word show its edges. He glosses it as subdued and humbled, people whose argument has been cut off, because they can never reach the point of saying of anything, this is ours. Then he gives the root a picture from daily life: tahazzamat al-qirba, the waterskin cracked open, and hazamtu al-jaysh, I broke the army. Al-Baghawi keeps to a single word, maghlūb, overcome. Between them the defeat has two layers: a claim that breaks and a force that breaks.",
            "bn": "মাহযূম মানে পরাজিত। তবে কুরতুবী শব্দটার ভেতরের স্তরগুলো দেখিয়ে দেন। তাঁর ব্যাখ্যায় মাহযূম হলো দমিত, লাঞ্ছিত, যাদের যুক্তি ফুরিয়ে গেছে। কারণ কোনো কিছুর বেলায় তারা কখনো বলতে পারবে না, এটা আমাদের। তারপর তিনি ধাতুটার একটা রোজকার ছবি দেন। আরবরা বলে তাহাযযামাতিল কিরবা, অর্থাৎ পানির মশক ফেটে গেছে। আবার বলে হাযামতুল জাইশ, অর্থাৎ আমি সেনাদল ভেঙে দিয়েছি। বাগাভী একটি শব্দেই থামেন: মাগলূব, পরাভূত। দুজনের কথা মেলালে পরাজয়ের দুটি স্তর দাঁড়ায়। দাবিটা ভাঙে, শক্তিটাও ভাঙে।"
          },
          {
            "en": "Two readings tie the word tightly to the dare in 38:10. Al-Qurtubi reports al-Farra' as saying the meaning is a host overcome, held back from climbing to heaven, and at-Tabari records that some scholars of Arabic took it the same way. Al-Qurtubi also reports al-Qutabi: they are a host fighting for these gods, and defeated, unable to call on their gods for anything, or to claim for themselves any share of the treasuries of Allah's mercy named in 38:9, or of the dominion of the heavens and the earth.",
            "bn": "আরও দুটি ব্যাখ্যা শব্দটাকে ৩৮:১০ আয়াতের চ্যালেঞ্জের সঙ্গে শক্ত করে বেঁধে দেয়। কুরতুবী ফাররার কথা উদ্ধৃত করেন: অর্থ হলো পরাভূত এক বাহিনী, আসমানে ওঠা থেকে যাদের আটকে দেওয়া হয়েছে। তাবারীও লিখেছেন, আরবি ভাষার কোনো কোনো পণ্ডিত আয়াতটা এভাবেই বুঝেছেন। কুরতুবী কুতাবীর মতও আনেন। তাঁর মতে এরা এই দেবতাদের পক্ষের এক বাহিনী, আর তারা পরাজিত। নিজেদের দেবতাদের কাছে তারা কিছুই চাইতে পারে না। ৩৮:৯ আয়াতে যে রহমতের ভান্ডারের কথা এসেছে, তার কোনো অংশ বা আসমান-জমিনের রাজত্বের কোনো ভাগ নিজেদের জন্য দাবি করার সাধ্যও তাদের নেই।"
          },
          {
            "en": "As-Sa'di reads 38:10 and 38:11 as a single movement. If they owned the heavens and the earth, he says, let them climb the means to heaven and cut off the mercy from the Messenger of Allah, though they are the most helpless of Allah's creation. Or is their real aim to form parties and raise troops, helping each other to support falsehood and abandon the truth? That is what is happening, he says, and it will not succeed: their striving fails, and their host is defeated.",
            "bn": "সা'দী ৩৮:১০ ও ৩৮:১১ আয়াতকে এক টানা কথা হিসেবে পড়েন। তিনি বলেন, আসমান-জমিন যদি সত্যিই তাদের মালিকানায় থাকে, তবে তারা আসমানে পৌঁছানোর উপায় বেয়ে উঠুক আর রাসূলুল্লাহর কাছ থেকে রহমত কেটে দিক। অথচ তারা তো আল্লাহর সৃষ্টির মধ্যে সবচেয়ে অক্ষম। নাকি তাদের আসল মতলব দল পাকানো, সৈন্য জড়ো করা, আর বাতিলকে জেতাতে ও হককে হারাতে একে অপরের হাত ধরা? সা'দী বলেন, বাস্তবে এটাই ঘটছে। কিন্তু এ মতলব পূরণ হবে না। তাদের চেষ্টা ব্যর্থ, তাদের বাহিনী পরাজিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Promised in Makkah, Seen at Badr",
          "bn": "মক্কায় প্রতিশ্রুতি, বদরে পূরণ"
        },
        "p": [
          {
            "en": "Where is hunālika, there? At-Tabari answers directly: at Badr. He quotes Qatada: Allah promised him, while he was still in Makkah, that He would defeat a host of the idolaters, and the fulfilment of it came on the day of Badr. Al-Qurtubi and al-Baghawi carry the same report from Qatada. Al-Qurtubi adds that hunālika points to Badr as the place where they banded together to fight Muhammad ﷺ. Al-Baghawi has it point to Badr and to the places where they fell. The promise was given in Makkah, before the field.",
            "bn": "হুনালিকা, অর্থাৎ সেখানে। কিন্তু কোথায়? তাবারী সরাসরি বলেন: বদরে। তিনি কাতাদার কথা উদ্ধৃত করেন। আল্লাহ তাঁকে মক্কায় থাকা অবস্থাতেই কথা দিয়েছিলেন যে মুশরিকদের এক বাহিনীকে তিনি পরাজিত করবেন। সে কথার বাস্তব রূপ দেখা গেল বদরের দিন। কুরতুবী ও বাগাভীও কাতাদার এই বর্ণনা এনেছেন। কুরতুবী যোগ করেন, হুনালিকা বদরের দিকে ইঙ্গিত করে, যেখানে তারা মুহাম্মাদ ﷺ-এর বিরুদ্ধে লড়তে দল বেঁধেছিল। বাগাভীর মতে ইঙ্গিতটা বদর আর সেখানে তাদের লুটিয়ে পড়ার জায়গাগুলোর দিকে। প্রতিশ্রুতিটা এসেছিল মক্কাতেই, রণক্ষেত্রের আগে।"
          },
          {
            "en": "Ibn Kathir reads the verse beside 54:44 to 54:46: or do they say, we are a gathering that will prevail? The gathering will be routed, and they will turn their backs. He notes that this took place on the day of Badr, then completes the quotation: rather, the Hour is their appointment, and the Hour is more calamitous and more bitter. Badr is the fulfilment the commentators name, yet the passage Ibn Kathir quotes does not stop there; it points past the battlefield to the Hour.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন ৫৪:৪৪ থেকে ৫৪:৪৬ আয়াতের পাশে রেখে। নাকি তারা বলে, আমরা এমন দল যারা জয়ী হবেই? এ দল শিগগিরই পরাজিত হবে, আর তারা পিঠ দেখিয়ে পালাবে। তিনি বলেন, বদরের দিন ঠিক তা-ই ঘটেছিল। তারপর তিনি উদ্ধৃতির বাকিটা শেষ করেন: বরং কিয়ামতই তাদের নির্ধারিত সময়, আর কিয়ামত আরও ভয়াবহ, আরও তিক্ত। তাফসীরকারেরা বদরকেই এ প্রতিশ্রুতির পূরণ বলেন। তবে ইবন কাসীর যে আয়াতগুলো উদ্ধৃত করেন, সেগুলো সেখানে থামে না। রণক্ষেত্র পেরিয়ে সেগুলো কিয়ামতের দিকে ইশারা করে।"
          },
          {
            "en": "Al-Qurtubi does not stop at Badr. He records, as something that has been said, that the confederates meant are those who came to Madinah and banded together against the Prophet ﷺ, the armies he had already discussed under Surah al-Aḥzāb. He records another reading too: al-aḥzāb are the past generations of disbelievers, and these Makkans are a host on their path. He illustrates that sense of min from 2:249, where whoever does not taste the river's water is minnī, of me, meaning on my way. All three readings stay in his text.",
            "bn": "কুরতুবী বদরে এসে থেমে যান না। 'বলা হয়েছে' বলে তিনি আরেকটি মত লেখেন: এখানে আহযাব মানে সেই দলগুলো, যারা মদীনায় এসে নবী ﷺ-এর বিরুদ্ধে জোট বেঁধেছিল। সূরা আহযাবের আলোচনায় তিনি তাদের কথা আগেই বলেছেন। তিনি আরও একটি ব্যাখ্যা আনেন। আহযাব মানে আগের যুগের কাফির প্রজন্মগুলো, আর মক্কার এই লোকেরা তাদেরই পথের এক বাহিনী। মিন শব্দের এই অর্থ বোঝাতে তিনি ২:২৪৯ আয়াত টানেন। সেখানে বলা হয়েছে, যে নদীর পানি চেখে দেখবে না, সে মিন্নী, আমার লোক, অর্থাৎ আমার পথের। তিনটি ব্যাখ্যাই তাঁর লেখায় পাশাপাশি থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Confederates They Were",
          "bn": "কাদের দলের লোক তারা"
        },
        "p": [
          {
            "en": "Who, then, are al-aḥzāb, the parties? At-Tabari's answer is sweeping: the parties of Iblis and his followers who passed before them, whom Allah destroyed for their sins. Mujahid, in at-Tabari's chain, divides the phrase: Quraysh are of the aḥzāb, and the aḥzāb are the generations that have passed. Al-Baghawi says the host is Quraysh, counted among the armies, and that the confederates are the earlier generations who banded and gathered against the prophets in denial, and were overpowered and destroyed.",
            "bn": "তাহলে আল-আহযাব, অর্থাৎ দলগুলো, কারা? তাবারীর উত্তর ব্যাপক: ইবলীস আর তার অনুসারীদের দলগুলো, যারা এদের আগে গত হয়েছে, আর গুনাহের কারণে আল্লাহ যাদের ধ্বংস করেছেন। তাবারীর সনদে মুজাহিদ বাক্যাংশটা ভাগ করে বলেন: কুরাইশ আহযাবের অন্তর্ভুক্ত, আর আহযাব হলো অতীতের প্রজন্মগুলো। বাগাভী বলেন, বাহিনী বলতে কুরাইশ, যাদের গণ্য করা হয়েছে সেনাদলগুলোর একটি হিসেবে। আর দলগুলো হলো আগের প্রজন্মগুলো, যারা নবীদের মিথ্যা বলতে জোট বেঁধেছিল ও জড়ো হয়েছিল, তারপর পরাভূত ও ধ্বংস হয়েছিল।"
          },
          {
            "en": "The surah supplies its own gloss shortly after. Having named the peoples who came before, 38:13 closes: those are the aḥzāb. Al-Muyassar, explaining 38:11 to 38:14 together, calls them the nations that formed parties on disbelief and denial and gathered upon it, and says the Makkan host is a defeated host, as those parties were defeated before. On that reading a ḥizb is more than an army in the field. It is any band whose members agree to hold a denial together and to stand by it as a group.",
            "bn": "সূরাটি নিজেই একটু পরে এ শব্দের ব্যাখ্যা দিয়ে দেয়। আগের জাতিগুলোর নাম বলার পর ৩৮:১৩ আয়াত শেষ হয়: এরাই আহযাব। মুয়াসসার ৩৮:১১ থেকে ৩৮:১৪ আয়াত একসঙ্গে ব্যাখ্যা করে বলেন, এরা সেই জাতিগুলো, যারা কুফর আর অস্বীকারের উপর দল বেঁধেছিল এবং তার উপর জোট করেছিল। তিনি বলেন, আগের দলগুলো যেমন হেরেছে, মক্কার এই বাহিনীও তেমনি এক পরাজিত বাহিনী। এ ব্যাখ্যায় হিযব মানে শুধু ময়দানের সেনাদল নয়। যে দলের লোকেরা মিলেমিশে একটা অস্বীকারকে আঁকড়ে ধরে আর দল হিসেবে তার পক্ষে দাঁড়ায়, সেটাও হিযব।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Peoples Before Them",
          "bn": "তাদের আগে তিন জাতি"
        },
        "p": [
          {
            "en": "Kadhdhabat qablahum: before them, they denied. At-Tabari names who the them are: the idolaters of Quraysh, those who said, has he made the gods a single God? Before them, he says, the people of Nūḥ (AS), ʿĀd and Pharaoh of the pegs denied their messengers. As-Sa'di identifies ʿĀd as the people of Hūd (AS). Ibn Kathir keeps his note brief: Allah is telling of these past generations, and of the punishment and vengeance that came upon them for opposing the messengers, and their stories have already been told at length in many places.",
            "bn": "কাযযাবাত কাবলাহুম: তাদের আগেও মিথ্যা বলেছিল। এখানে তাদের বলতে কারা, তাবারী তা জানিয়ে দেন। কুরাইশের সেই মুশরিকরা, যারা বলেছিল, সে কি সব ইলাহকে মিলিয়ে একজন ইলাহ বানিয়ে ফেলেছে? তাবারী বলেন, এদের আগে নূহ (আঃ)-এর জাতি, ‘আদ আর খুঁটিওয়ালা ফেরাউন নিজ নিজ রাসূলকে মিথ্যা বলেছিল। সা'দী জানান, ‘আদ হলো হূদ (আঃ)-এর জাতি। ইবন কাসীরের টীকা ছোট। আল্লাহ এখানে অতীতের এই প্রজন্মগুলোর খবর দিচ্ছেন। রাসূলদের বিরোধিতার কারণে তাদের উপর কী শাস্তি আর প্রতিশোধ নেমেছিল, তা বলছেন। তিনি যোগ করেন, তাদের কাহিনি আগেই বহু জায়গায় বিস্তারিত এসেছে।"
          },
          {
            "en": "Al-Qurtubi pauses on a detail of form. Qawm, people, is joined here to a feminine verb, kadhdhabat. The grammarians, he says, hold two views: that qawm can take either gender, or that it is masculine in form and takes the feminine only when the sense falls on the clan or the tribe, so that the meaning governs the word. He also states why the list is here: it is mentioned as consolation and comfort for the Prophet ﷺ, because these were peoples stronger than the Makkans, and they were destroyed.",
            "bn": "কুরতুবী গঠনের একটা খুঁটিনাটিতে থামেন। কওম, মানে জাতি, শব্দটির সঙ্গে এখানে স্ত্রীলিঙ্গের ক্রিয়া কাযযাবাত এসেছে। তিনি বলেন, ব্যাকরণবিদদের এ নিয়ে দুটি মত। প্রথম মত, কওম শব্দে পুংলিঙ্গ ও স্ত্রীলিঙ্গ দুটোই চলে। দ্বিতীয় মত, শব্দটা গঠনে পুংলিঙ্গ। অর্থ যখন গোষ্ঠী বা গোত্রের দিকে যায়, কেবল তখন স্ত্রীলিঙ্গ নেয়, কারণ সেখানে অর্থই শব্দকে চালায়। তালিকাটা কেন এল, তাও তিনি বলেন। নবী ﷺ-কে সান্ত্বনা ও প্রবোধ দিতে এর উল্লেখ। এরা ছিল মক্কাবাসীর চেয়ে শক্তিশালী জাতি, তবু ধ্বংস হয়েছে।"
          },
          {
            "en": "The roll call continues past 38:12. Then 38:13 adds Thamūd, the people of Lūṭ (AS) and the companions of the thicket, and 38:14 says each of them denied the messengers, so the penalty was due. Al-Muyassar names the companions of the thicket as the people of Shuʿayb (AS). Whether they and Madyan were the same nation is a dispute the commentators record, laid out at 26:178 and not settled here. Ibn Kathir, on 38:13, says those peoples were greater and stronger, with more wealth and children, and none of it protected them.",
            "bn": "নামের তালিকা ৩৮:১২ আয়াতে শেষ হয় না। ৩৮:১৩ আয়াতে যুক্ত হয় সামূদ, লূত (আঃ)-এর জাতি আর আইকাবাসী। তারপর ৩৮:১৪ আয়াত বলে, এদের প্রত্যেকেই রাসূলদের মিথ্যা বলেছিল, ফলে শাস্তি অবধারিত হয়েছিল। মুয়াসসার আইকাবাসীকে শুআইব (আঃ)-এর জাতি বলে চিহ্নিত করেন। তারা আর মাদইয়ান একই জাতি কি না, এ নিয়ে তাফসীরকারদের মতভেদ আছে। সে আলোচনা ২৬:১৭৮ আয়াতের প্রবন্ধে এসেছে, এখানে তার মীমাংসা করা হচ্ছে না। ৩৮:১৩ আয়াতের আলোচনায় ইবন কাসীর বলেন, সেই জাতিগুলো ছিল আরও বড়, আরও শক্তিশালী, তাদের ধন আর সন্তানও বেশি ছিল। তবু কিছুই তাদের রক্ষা করতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pharaoh of the Pegs",
          "bn": "খুঁটিওয়ালা ফেরাউন"
        },
        "p": [
          {
            "en": "Dhū l-awtād, owner of the pegs, is where the commentators spread out most widely. A watad is a peg or stake, and at-Tabari opens by saying plainly that the scholars differ over why Pharaoh was given this name. He lists three positions. From Ibn ʿAbbas, through Saʿid ibn Jubayr, and from Qatada: he had stakes and ropes, and playgrounds on which games were staged for him. From as-Suddi and ar-Rabīʿ ibn Anas: he tortured people with stakes. From ad-Dahhak: it means owner of buildings, since buildings are called awtād.",
            "bn": "যুল আওতাদ, অর্থাৎ খুঁটির মালিক। এই শব্দবন্ধে এসে তাফসীরকারদের মত সবচেয়ে বেশি ছড়িয়ে পড়ে। ওয়াতাদ মানে খুঁটি বা গোঁজ। তাবারী শুরুতেই খোলাখুলি বলেন, ফেরাউনকে কেন এ নামে ডাকা হলো, তা নিয়ে আলেমদের মতভেদ আছে। তিনি তিনটি মত আনেন। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) আর কাতাদা বলেন: তার ছিল খুঁটি, দড়ি আর খেলার মাঠ, যেখানে তার সামনে খেলা দেখানো হতো। সুদ্দী ও রবী ইবন আনাস বলেন: সে খুঁটি দিয়ে মানুষকে শাস্তি দিত। দাহহাক বলেন: এর অর্থ দালানকোঠার মালিক, কারণ দালানকেও আওতাদ বলা হয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi widen the field. Ibn ʿAbbas is also reported as meaning a firmly built structure, joined in al-Baghawi by Muhammad ibn Kaʿb. Ad-Dahhak is also reported as saying strength and force. Al-Baghawi brings ʿAṭiyya, in a narration from Ibn ʿAbbas: owner of soldiers and great multitudes, called pegs because they strengthened his rule as a peg strengthens a thing, and because of the many tents they pitched and pegged down on their marches. As-Sa'di takes this line: great armies and fearsome might. Al-Muyassar says the possessor of great power.",
            "bn": "কুরতুবী ও বাগাভী তালিকাটা আরও বড় করেন। ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনায় অর্থ মজবুত করে বানানো ইমারত। বাগাভীর বর্ণনায় এ মতে তাঁর সঙ্গে আছেন মুহাম্মাদ ইবন কা'ব। দাহহাক থেকে আরেকটি বর্ণনায় অর্থ শক্তি আর দাপট। বাগাভী আতিয়্যার সূত্রে ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা আনেন: অর্থ বিপুল সৈন্য আর লোকবলের মালিক। সৈন্যদের খুঁটি বলা হয়েছে, কারণ খুঁটি যেমন জিনিসকে শক্ত করে ধরে রাখে, তারাও তার রাজত্বকে তেমনি শক্ত রাখত। আরেক কারণ, অভিযানে তারা অসংখ্য তাঁবু খাটাত আর খুঁটি পুঁতত। সা'দী এ মতই নেন: বিশাল বাহিনী আর ভয়ংকর শক্তি। মুয়াসসার বলেন, বিপুল ক্ষমতার অধিকারী।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn Qutayba and al-Baghawi quotes al-Qutaybi in the same words: the Arabs say, they live in might with firm pegs, meaning lasting and strong, since a tent stands only on its pegs; both cite al-Aswad ibn Yaʿfur's line on life in the shade of a kingdom firm of pegs. The torture reports, from al-Kalbi, Muqatil, Mujahid and as-Suddi, describe victims stretched out between stakes. Ma'arif al-Qur'an lists the views, notes that Maulana Thanavi translated by the stability of his rule, and closes: Allah knows best.",
            "bn": "কুরতুবী ইবন কুতায়বার কথা আর বাগাভী কুতাইবীর কথা একই ভাষায় উদ্ধৃত করেন: আরবরা বলে, তারা আছে খুঁটি-গাড়া মর্যাদায়, অর্থাৎ স্থায়ী ও মজবুত অবস্থায়। কারণ তাঁবু দাঁড়িয়ে থাকে খুঁটির জোরেই। দুজনেই আসওয়াদ ইবন ইয়া'ফুরের কবিতার সেই চরণ আনেন, যেখানে খুঁটি-গাড়া রাজত্বের ছায়ায় সুখের জীবনের কথা আছে। কালবী, মুকাতিল, মুজাহিদ ও সুদ্দীর বর্ণনায় আছে নির্যাতনের কথা: মানুষকে খুঁটির মাঝে টান টান করে বেঁধে রাখা হতো। মাআরিফুল কুরআন মতগুলো তুলে ধরে জানায়, মাওলানা থানভী অনুবাদে রাজত্বের স্থিতির অর্থ নিয়েছেন। শেষে বলে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort, and No Licence",
          "bn": "সান্ত্বনা আছে, ছাড়পত্র নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both read the list in 38:12 as consolation for the Prophet ﷺ. Of 38:11, al-Qurtubi says outright that it is comfort for him: do not let their might and their defiance grieve you, for I will rout their gathering and strip away their might. As-Sa'di reads the same lines as a warning to the deniers, that Allah may do with them what He did with nations before them, who were greater in strength and in banding together on falsehood.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ৩৮:১২ আয়াতের তালিকাকে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে পড়েন। ৩৮:১১ আয়াত সম্পর্কে কুরতুবী স্পষ্টই বলেন, এ তাঁর জন্য প্রবোধ: তাদের দাপট আর বিরোধিতা যেন আপনাকে দুঃখ না দেয়; তাদের জোট আমি ভেঙে দেব, তাদের দাপট কেড়ে নেব। সা'দী একই আয়াতগুলোকে অস্বীকারকারীদের প্রতি সতর্কবাণী হিসেবে পড়েন। আগের জাতিগুলোর সঙ্গে আল্লাহ যা করেছেন, তাদের সঙ্গেও তা করতে পারেন। অথচ সেই জাতিগুলো শক্তিতে আর বাতিলের পক্ষে জোট বাঁধায় ছিল আরও বড়।"
          },
          {
            "en": "These verses speak only of what they name: particular peoples who denied particular messengers, and a particular host of Makkan chiefs promised defeat at the time of revelation. They license nothing against any living person or community. They name no present-day nation, faith group or rival, and no reader may take the word aḥzāb and stamp it on people they happen to oppose. None of the tafsir consulted attaches a hadith to either verse, so none is reported here, and beyond Qatada's note on timing, no occasion of revelation is given.",
            "bn": "এই আয়াত দুটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে। নির্দিষ্ট কিছু জাতি, যারা নির্দিষ্ট রাসূলদের মিথ্যা বলেছিল। আর মক্কার সরদারদের নির্দিষ্ট এক বাহিনী, নাজিলের সময় যাদের পরাজয়ের খবর দেওয়া হয়েছিল। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত দুটি কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো জাতি, ধর্মগোষ্ঠী বা প্রতিপক্ষের নাম এখানে নেই। যাদের সঙ্গে আপনার বিরোধ, তাদের গায়ে আহযাব শব্দের ছাপ মেরে দেওয়ার অধিকার কোনো পাঠকের নেই। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ দুই আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে হাদিস আনা হয়নি। সময় নিয়ে কাতাদার মন্তব্য ছাড়া শানে নুযূলেরও কোনো বর্ণনা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pegs That Did Not Hold",
          "bn": "যে খুঁটি টেকেনি"
        },
        "p": [
          {
            "en": "The passage sets strength against strength. The Makkan chiefs had the strength of a crowd: go on, they told each other in 38:6, and hold patiently to your gods. Pharaoh had the strength of pegs, whatever the pegs were: a rule anchored like a tent, buildings, armies, instruments of pain. The verses do not deny that this strength was real. Al-Qurtubi and Ibn Kathir both say the earlier peoples were stronger than those being addressed. What the verses deny is that any of it lasts once it is set against a messenger.",
            "bn": "অংশটি শক্তির মুখোমুখি শক্তিকে দাঁড় করিয়েছে। মক্কার সরদারদের শক্তি ছিল দলের শক্তি। ৩৮:৬ আয়াতে তারা একে অপরকে বলেছিল, চলো, নিজেদের দেবতাদের আঁকড়ে থাকো। ফেরাউনের শক্তি ছিল খুঁটির শক্তি, সে খুঁটি যা-ই হোক। তাঁবুর মতো গেঁথে রাখা রাজত্ব, দালানকোঠা, সেনাদল কিংবা নির্যাতনের যন্ত্র। আয়াতগুলো এ শক্তিকে মিথ্যা বলে না। কুরতুবী ও ইবন কাসীর দুজনেই বলেন, আগের জাতিগুলো এই শ্রোতাদের চেয়ে বেশি শক্তিশালী ছিল। আয়াতগুলোর আসল কথা অন্যখানে: রাসূলের বিরুদ্ধে দাঁড়ালে এর কিছুই টেকে না।"
          },
          {
            "en": "For a reader today the mirror turns inward. Everyone drives some pegs: a reputation, a circle of allies, savings, a position held long enough to feel permanent. None of these is blameworthy in itself. The question the verses leave is what the pegs are holding up, and against what. As-Sa'di's phrase, banding together to support falsehood and abandon the truth, describes a temptation far smaller and closer than an army: a circle that agrees to dismiss a fair word because of who spoke it. That is a party anyone can decline to join.",
            "bn": "আজকের পাঠকের জন্য আয়নাটা ঘুরে যায় নিজের দিকে। প্রত্যেকেই কিছু না কিছু খুঁটি পোঁতে। সুনাম, পাশে থাকা লোকজন, জমানো টাকা, এত দিন ধরে আঁকড়ে রাখা পদ যে সেটাকে চিরস্থায়ী মনে হয়। এর কোনোটাই নিজে দোষের নয়। আয়াত দুটি যে প্রশ্ন রেখে যায় তা হলো, এই খুঁটিগুলো কী ধরে রেখেছে, আর কিসের বিরুদ্ধে। সা'দীর কথা, বাতিলকে জেতাতে আর হককে হারাতে জোট বাঁধা, এমন এক প্রলোভনের ছবি যা সেনাদলের চেয়ে অনেক ছোট আর অনেক কাছের। কোনো ন্যায্য কথা কে বলেছে, শুধু সেটা দেখে সবাই মিলে তা উড়িয়ে দেওয়া। এমন দলে না ভেড়ার স্বাধীনতা সবার আছে।"
          }
        ]
      }
    ]
  },
  "38:13": {
    "sections": [
      {
        "h": {
          "en": "Seven Words Close the Roll",
          "bn": "সাত শব্দে তালিকার সমাপ্তি"
        },
        "p": [
          {
            "en": "Wa-thamudu wa-qawmu lutin wa-ashabu l-aykati, ula'ika l-ahzab: and Thamud, and the people of Lut, and the companions of the thicket; those are the parties. The verse is seven Arabic words long. It finishes a list that 38:12 began with kadhdhabat qablahum, before them there denied: the people of Nuh (AS), 'Ad, and Pharaoh of the stakes. Here three more names are added, and the list closes on two words that gather all six. Then 38:14 gives the verdict: each of them denied the messengers, so My penalty was due.",
            "bn": "ওয়া সামূদু ওয়া কাওমু লূতিন ওয়া আসহাবুল আইকাহ, উলাইকাল আহযাব: আর সামূদ, লূতের জাতি ও ঝোপবনের অধিবাসীরা; ওরাই ছিল দলবদ্ধ বাহিনী। আরবিতে আয়াতটি সাতটি শব্দের। ৩৮:১২ আয়াত একটা তালিকা শুরু করেছিল কাযযাবাত কাবলাহুম দিয়ে, অর্থাৎ তাদের আগেও মিথ্যা বলেছিল নূহ (আঃ)-এর জাতি, ‘আদ আর খুঁটির অধিপতি ফেরাউন। এখানে যোগ হলো আরও তিনটি নাম, আর তালিকা শেষ হলো দুটি শব্দে, যা ছয়টি জাতিকেই এক জায়গায় জড়ো করে। এরপর ৩৮:১৪ রায় শোনায়: এদের প্রত্যেকেই রসূলদের মিথ্যা বলেছিল, তাই আমার শাস্তি অবধারিত হলো।"
          },
          {
            "en": "The list answers the Makkan chiefs of the surah's opening, and 38:11 had already called them a host, defeated there, one of the ahzab. The word now returns. The article on 38:11 and 38:12 deals with that verse and with Pharaoh's stakes; this one stays with the three new names and the two closing words. Across the two verses the six are named in different ways: two by the prophet sent to them, Nuh and Lut (AS); two by a tribal name, 'Ad and Thamud; one by its ruler; and one by a place, the thicket.",
            "bn": "তালিকাটি সূরার শুরুর মক্কার সর্দারদের জবাব। ৩৮:১১ আয়াত আগেই তাদের বলেছে এক বাহিনী, যা সেখানেই পরাজিত হবে, আহযাবেরই একটি দল। শব্দটি এখানে আবার ফিরে এল। ৩৮:১১ ও ৩৮:১২ নিয়ে যে প্রবন্ধ, সেখানে ওই আয়াত আর ফেরাউনের খুঁটির আলোচনা আছে। এ প্রবন্ধ থাকবে নতুন তিনটি নাম আর শেষের দুটি শব্দ নিয়ে। খেয়াল করুন, দুই আয়াতে ছয়টি জাতির পরিচয় এসেছে চার রকমভাবে। দুটি জাতি পরিচিত তাদের কাছে পাঠানো নবীর নামে, নূহ ও লূত (আঃ)। দুটি গোত্রের নামে, ‘আদ ও সামূদ। একটি তার শাসকের নামে। আর একটি একটা জায়গার নামে, ঝোপবন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names Needing No Story",
          "bn": "গল্প ছাড়াই দুটি নাম"
        },
        "p": [
          {
            "en": "As-Sa'di glosses Thamud in two words: qawm Salih, the people of Salih (AS). The Qur'an introduces them so in 7:73: and to Thamud, their brother Salih. The people of Lut (AS) receive no gloss at all in the commentaries read for this verse; they are named by the prophet sent to them, as in 7:80, where Lut speaks to his people. At-Tabari passes over both in a single sentence: he has already given the reports of all of these earlier in his book. Ibn Kathir, in the English abridgment, says the same of the Qur'an: their stories have been told in detail in numerous places.",
            "bn": "সা'দী সামূদের পরিচয় দেন দুই শব্দে: কাওমু সালিহ, সালিহ (আঃ)-এর জাতি। কুরআনও ৭:৭৩ আয়াতে তাদের এভাবেই পরিচয় করায়: আর সামূদের কাছে তাদের ভাই সালিহকে। লূত (আঃ)-এর জাতির জন্য এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিতেই আলাদা ব্যাখ্যা নেই। তাদের নাম এসেছে তাদের কাছে পাঠানো নবীর নামে, যেমন ৭:৮০ আয়াতে লূত নিজের জাতিকে সম্বোধন করেন। তাবারী দুটোকেই এক বাক্যে পার হয়ে যান। তাঁর কথা, এদের সবার খবর তিনি নিজের কিতাবে আগেই বলে এসেছেন। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত রূপ কুরআন সম্পর্কে একই কথা বলে: তাদের কাহিনি বহু জায়গায় বিস্তারিত এসেছে।"
          },
          {
            "en": "So the verse tells no story; it names. A hearer who knows the Qur'an catches each name and supplies what it carries, and the commentators leave him to do so. The grouping is not new either. In 11:89 Shu'ayb (AS) warns his own people that what struck the people of Nuh, of Hud or of Salih could strike them too, and adds: and the people of Lut are not far from you. In 50:12 to 50:14 a longer roll call includes Thamud, the brethren of Lut and the companions of the thicket, and ends, much as 38:14 does, with each of them denying the messengers.",
            "bn": "তাই আয়াতটি কোনো কাহিনি বলে না, শুধু নাম নেয়। কুরআন জানা শ্রোতা প্রতিটি নাম শুনেই বুঝে নেন তার পেছনে কী আছে, আর তাফসীরকারেরা সে কাজটা তাঁর উপরই ছেড়ে দেন। এই নামগুলো একসঙ্গে আসাও নতুন নয়। ১১:৮৯ আয়াতে শুআইব (আঃ) নিজের জাতিকে সতর্ক করেন: নূহ, হূদ বা সালিহের জাতির উপর যা এসেছিল, তোমাদের উপরও তা আসতে পারে। তারপর যোগ করেন: আর লূতের জাতি তো তোমাদের থেকে দূরে নয়। ৫০:১২ থেকে ৫০:১৪ আয়াতে আরও লম্বা এক তালিকায় আছে সামূদ, লূতের ভাইয়েরা আর ঝোপবনের অধিবাসীরা। সে তালিকাও শেষ হয় প্রায় ৩৮:১৪ আয়াতের মতো করে: এদের প্রত্যেকে রসূলদের মিথ্যা বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dove Weeping in Thickets",
          "bn": "ঝোপের ডালে ঘুঘুর কান্না"
        },
        "p": [
          {
            "en": "At-Tabari glosses ashab al-ayka as ashab al-ghayda, the people of the thicket, and as-Suddi, in his chain, says the same. He then gives a definition from Abu 'Amr ibn al-'Ala', which reached him, he says, through Ma'mar ibn al-Muthanna: al-ayka is a haraja, a dense stand of nab' and sidr trees, the intertwined part of it. He supports the sense with a line of verse: is it at the weeping of a dove in an ayka that your tears spill over the back of the mahmil? The mahmil, he explains, is the sword-belt. The people of interpretation, he adds, said much as he did.",
            "bn": "তাবারী আসহাবুল আইকার অর্থ করেন আসহাবুল গাইদাহ, ঘন ঝোপবনের অধিবাসী। নিজের সনদে সুদ্দীও একই কথা বলেন। তারপর তাবারী আবু আমর ইবনুল আলার একটি সংজ্ঞা আনেন, যা তাঁর ভাষায় তাঁর কাছে পৌঁছেছে মা'মার ইবনুল মুসান্নার মাধ্যমে: আইকা হলো হারাজা, নাব' আর সিদর গাছের ঘন ঝাড়, যার ডালপালা একটার সঙ্গে আরেকটা জড়িয়ে আছে। অর্থটির সমর্থনে তিনি এক কবির পঙ্‌ক্তি আনেন: আইকার ডালে এক ঘুঘুর কান্না শুনেই কি তোমার চোখের পানি মাহমিলের উপর ঝরে পড়ছে? মাহমিল, তিনি বুঝিয়ে দেন, তলোয়ার ঝোলানোর ফিতা। তাফসীরবিদেরাও প্রায় এ কথাই বলেছেন, যোগ করেন তাবারী।"
          },
          {
            "en": "Qatada, through at-Tabari, says they were people of trees, and most of their trees were the dawm. As-Sa'di reads al-ayka as trees and gardens closely intertwined; al-Muyassar, explaining 38:11 to 38:14 together, says trees and orchards. Both add that they are the people of Shu'ayb (AS). Whether that people and Madyan were one nation is a question the commentators dispute; it is set out in the articles on 15:78, 26:178 and 26:188, and none of the texts read for this verse takes it further. The glosses agree on one picture: dense growth, shaded and tangled.",
            "bn": "তাবারীর সূত্রে কাতাদা বলেন, তারা ছিল গাছপালার মানুষ, আর তাদের বেশির ভাগ গাছ ছিল দাওম। সা'দী আইকার অর্থ করেন ঘন হয়ে জড়িয়ে থাকা গাছ আর বাগান। ৩৮:১১ থেকে ৩৮:১৪ একসঙ্গে ব্যাখ্যা করতে গিয়ে মুয়াসসার বলে গাছপালা আর ফলের বাগান। দুজনেই যোগ করেন, এরা শুআইব (আঃ)-এর জাতি। এরা আর মাদইয়ান একই জাতি কি না, তা নিয়ে তাফসীরকারদের মতভেদ আছে। ১৫:৭৮, ২৬:১৭৮ ও ২৬:১৮৮ আয়াতের প্রবন্ধে সে আলোচনা এসেছে, আর এ আয়াতের জন্য পড়া কোনো লেখা তার বেশি কিছু বলে না। সব ব্যাখ্যা মিলে একটাই ছবি দাঁড়ায়: ঘন, ছায়াঢাকা, জট পাকানো সবুজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Laykata, or al-Aykati",
          "bn": "লাইকাতা, নাকি আল-আইকাতি"
        },
        "p": [
          {
            "en": "The word itself is recited in two ways. Al-Qurtubi reports that Nafi', Ibn Kathir and Ibn 'Amir read Laykata, with a fatha on the lam and on the final ta', and without the hamza; the remaining readers pronounced the hamza and put a kasra on the ta', al-aykati. The Ibn Kathir here is the reciter, not the commentator of the same name quoted elsewhere in this article. Al-Qurtubi adds that the matter was dealt with earlier, under Surah ash-Shu'ara, and does not repeat it. The Arabic printed with this verse carries the hamza and the kasra, the second of the two readings.",
            "bn": "শব্দটি নিজেই দুইভাবে তিলাওয়াত হয়। কুরতুবী জানান, নাফি', ইবন কাসীর ও ইবন আমির পড়েছেন লাইকাতা: লামে যবর, শেষের তা-তেও যবর, আর হামযা ছাড়া। বাকি কারিরা হামযা উচ্চারণ করেছেন এবং তা-তে যের দিয়েছেন: আল-আইকাতি। এখানে ইবন কাসীর মানে কারি ইবন কাসীর, এ প্রবন্ধের অন্য জায়গায় উদ্ধৃত একই নামের মুফাসসির নন। কুরতুবী আরও বলেন, বিষয়টি আগে সূরা আশ-শুআরায় আলোচিত হয়েছে, তাই এখানে আর দোহরান না। এ আয়াতের সঙ্গে ছাপা আরবি পাঠে হামযা ও যের দুটোই আছে, অর্থাৎ দ্বিতীয় পাঠটি।"
          },
          {
            "en": "The written form deserves a look as well. In the Arabic text of this verse, as in 26:176, the word is spelt without the alif before the lam: لْـَٔيْكَةِ. In 15:78 and 50:14 the same phrase is written with it: ٱلْأَيْكَةِ. The text shows the difference in spelling; the commentaries read for this verse do not explain it, and no explanation is offered here. Whichever way it is recited, the people meant are the same: the companions of the thicket, whom as-Sa'di and al-Muyassar both name as the people of Shu'ayb (AS).",
            "bn": "লেখার রূপটিও একবার দেখে নেওয়া দরকার। এ আয়াতের আরবি পাঠে, ২৬:১৭৬ আয়াতের মতোই, শব্দটি লামের আগে আলিফ ছাড়া লেখা: لْـَٔيْكَةِ। অথচ ১৫:৭৮ ও ৫০:১৪ আয়াতে একই শব্দবন্ধ লেখা আলিফসহ: ٱلْأَيْكَةِ। বানানের এই পার্থক্য পাঠেই চোখে পড়ে। কিন্তু এ আয়াতের জন্য পড়া তাফসীরগুলো এর কোনো কারণ বলে না, তাই এখানেও কোনো কারণ দেওয়া হলো না। যেভাবেই পড়া হোক, উদ্দেশ্য একই জাতি: ঝোপবনের অধিবাসীরা, সা'দী ও মুয়াসসার দুজনেই যাদের বলেছেন শুআইব (আঃ)-এর জাতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Parties in the Full Sense",
          "bn": "পুরো অর্থেই দলবদ্ধ"
        },
        "p": [
          {
            "en": "Ula'ika l-ahzab: those are the parties. Ma'arif al-Qur'an records two explanations. In the first, the sentence describes the word groups in 38:11: these are the groups, the confederates, that the earlier verse pointed to, and Maulana Thanavi, it says, followed this explanation. In the second, which it credits to other commentators and closes with al-Qurtubi's name, the sense is that these were the groups that were really strong, not the people of Makkah. The people of Nuh, 'Ad, Thamud and others like them held real power, and beside them the Makkan idolaters were nothing.",
            "bn": "উলাইকাল আহযাব: ওরাই ছিল দলবদ্ধ বাহিনী। মাআরিফুল কুরআন এর দুটি ব্যাখ্যা লিখে রাখে। প্রথম ব্যাখ্যায় বাক্যটি ৩৮:১১ আয়াতের আহযাব শব্দের বিবরণ: আগের আয়াত যে দল বা জোটের দিকে ইঙ্গিত করেছিল, এরাই তারা। মাআরিফুল কুরআন জানায়, মাওলানা থানভী এই ব্যাখ্যাই গ্রহণ করেছেন। দ্বিতীয় ব্যাখ্যাটি সে অন্য তাফসীরকারদের নামে আনে, শেষে কুরতুবীর নাম দিয়ে। এ ব্যাখ্যায় অর্থ দাঁড়ায়, আসলে শক্তিশালী দল ছিল এরাই, মক্কার এই লোকেরা নয়। সত্যিকারের শক্তি আর ক্ষমতা ছিল নূহের জাতি, ‘আদ, সামূদ ও তাদের মতো জাতিগুলোর হাতে। তাদের পাশে মক্কার মুশরিকরা কিছুই নয়।"
          },
          {
            "en": "Al-Qurtubi's own wording, in the text read for this verse, takes the second line. Ula'ika l-ahzab, he says, means they are the ones described by strength and great numbers, ka-qawlika fulanun huwa r-rajul: as when you say, so-and-so is the man. The comparison carries the point. That sentence does not merely pick a person out; it says he has the full measure of what a man should be. On this reading the two words are less a label than a verdict on scale: if any people deserved the name of parties, it was these.",
            "bn": "এ আয়াতের জন্য পড়া কুরতুবীর নিজের লেখা দ্বিতীয় পথটাই ধরে। তিনি বলেন, উলাইকাল আহযাব মানে শক্তি আর সংখ্যার বিশেষণ যাদের প্রাপ্য, তারা এরাই। উদাহরণ দেন: কা-কাওলিকা ফুলানুন হুওয়ার রাজুল, যেমন আপনি বলেন, অমুকই তো আসল পুরুষ। তুলনাটাই কথাটা বুঝিয়ে দেয়। ওই বাক্য কেবল একজন মানুষকে চিনিয়ে দেয় না, বলে যে পুরুষের যা গুণ থাকা উচিত, তার পুরোটাই তার আছে। এ পাঠে দুটি শব্দ নিছক কোনো তকমা নয়, বরং মাপের রায়। দলবদ্ধ বাহিনী নামটা কারও প্রাপ্য হয়ে থাকলে, তা এদেরই।"
          },
          {
            "en": "Ibn Kathir reads the words in the same way and spells out the contrast: they were more numerous than you and stronger, with more wealth and more children, and none of it defended them in the least from the punishment of Allah when the command of your Lord came. That leads him straight on to 38:14. Ma'arif al-Qur'an sets its two explanations side by side without choosing between them, and they are left so here: one ties the word back to the host of 38:11, the other ranks the past peoples above the present ones in strength.",
            "bn": "ইবন কাসীরও শব্দ দুটো একইভাবে পড়েন এবং তুলনাটা খুলে বলেন: তারা তোমাদের চেয়ে সংখ্যায় বেশি ছিল, শক্তিতে প্রবল ছিল, ধনসম্পদ আর সন্তানও ছিল বেশি। কিন্তু তোমার রবের হুকুম যখন এল, এর কিছুই আল্লাহর শাস্তি থেকে তাদের এতটুকু রক্ষা করেনি। এখান থেকেই তিনি সোজা চলে যান ৩৮:১৪ আয়াতে। মাআরিফুল কুরআন নিজের দুটি ব্যাখ্যা পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না। এখানেও সেভাবেই রাখা হলো। একটি শব্দটিকে ৩৮:১১ আয়াতের বাহিনীর সঙ্গে জুড়ে দেয়, অন্যটি শক্তিতে অতীতের জাতিগুলোকে বর্তমানের চেয়ে উপরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Banded on One Refusal",
          "bn": "এক অস্বীকারে জোটবদ্ধ"
        },
        "p": [
          {
            "en": "At-Tabari's gloss joins the two halves of the passage. These, Allah says, are the gathered companies, the parties banded together on disobedience to Allah and disbelief in Him; and among them, O Muhammad, are the idolaters of your own people, who are being led along their road. Al-Baghawi says the same in fewer words: those who banded together against the prophets, and so He made known that the idolaters of Quraysh are one party of these parties. In both glosses the Makkans stand inside the list, not beside it.",
            "bn": "তাবারীর ব্যাখ্যা অনুচ্ছেদের দুই অংশকে জুড়ে দেয়। আল্লাহ বলছেন, এরা সেই জমায়েত হওয়া দলগুলো, আল্লাহর নাফরমানি আর তাঁর সঙ্গে কুফরির উপর যারা জোট বেঁধেছিল। আর হে মুহাম্মাদ, এদেরই মধ্যে আছে তোমার নিজের জাতির মুশরিকরা, যাদের ওই একই পথে চালিয়ে নেওয়া হচ্ছে। বাগাভী একই কথা বলেন আরও কম শব্দে: যারা নবীদের বিরুদ্ধে জোট বেঁধেছিল। এভাবে আল্লাহ জানিয়ে দিলেন, কুরাইশের মুশরিকরা এই দলগুলোরই একটি দল। দুই ব্যাখ্যাতেই মক্কাবাসীরা তালিকার পাশে দাঁড়িয়ে নেই, তালিকার ভেতরেই আছে।"
          },
          {
            "en": "This is where the readings of the previous section differ in emphasis. For at-Tabari and al-Baghawi, ula'ika l-ahzab draws a line from the past to the present: the hearers belong to the same company. For al-Qurtubi and Ibn Kathir it measures a distance: the past peoples were stronger than the hearers had ever been. Each route ends in a warning, though they reach it differently. The commentators do not argue the point against one another in these texts, and both are recorded here as they give them.",
            "bn": "আগের অংশের পাঠগুলোর জোর এখানে এসে আলাদা হয়ে যায়। তাবারী ও বাগাভীর কাছে উলাইকাল আহযাব অতীত থেকে বর্তমান পর্যন্ত একটা রেখা টানে: শ্রোতারাও সেই একই দলের লোক। কুরতুবী ও ইবন কাসীরের কাছে কথাটা দূরত্ব মাপে: অতীতের জাতিগুলো শ্রোতাদের চেয়ে অনেক বেশি শক্তিশালী ছিল। দুই পথই শেষে সতর্কবাণীতে পৌঁছায়, তবে ভিন্ন ভিন্ন রাস্তায়। এসব লেখায় তাফসীরকারেরা এ নিয়ে একে অপরের সঙ্গে তর্ক করেন না। তাঁরা যেভাবে বলেছেন, দুটো মতই এখানে সেভাবে রাখা হলো।"
          },
          {
            "en": "As-Sa'di and al-Muyassar name what held each party together. As-Sa'di: they gathered with their strength, their numbers and their equipment, bi-quwwatihim wa-'adadihim wa-'udadihim, to push back the truth, and it availed them nothing. The last two words differ by a single vowel: 'adad is a count of heads, 'udad is gear. Al-Muyassar: nations that formed parties on disbelief and denial and gathered upon it. A hizb in these glosses is defined neither by where it lived nor by what it was called, but by what its members agreed to refuse.",
            "bn": "প্রতিটি দলকে কী একসঙ্গে বেঁধে রেখেছিল, সা'দী ও মুয়াসসার তা বলে দেন। সা'দীর ভাষায়, তারা নিজেদের শক্তি, লোকবল আর সাজসরঞ্জাম নিয়ে জোট বেঁধেছিল সত্যকে ঠেলে সরাতে: বি-কুওয়াতিহিম ওয়া আদাদিহিম ওয়া উদাদিহিম। কিন্তু তা তাদের কোনো কাজে আসেনি। শেষের দুটি শব্দে তফাত শুধু একটি স্বরচিহ্নের। আদাদ মানে মাথা গোনা সংখ্যা, উদাদ মানে সরঞ্জাম। মুয়াসসারের ভাষায়, এরা সেই জাতিগুলো, যারা কুফর ও মিথ্যারোপের উপর দল পাকিয়েছিল আর তাতেই একজোট হয়েছিল। এসব ব্যাখ্যায় একটি হিযবের পরিচয় তার বাসস্থান বা নামে নয়। পরিচয় হলো, তার লোকেরা মিলে কোন জিনিস অস্বীকার করার পণ করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Names That Point Nowhere Today",
          "bn": "নামগুলো আজ কারও দিকে নয়"
        },
        "p": [
          {
            "en": "None of the tafsir consulted for this verse attaches a hadith to it, so none is reported here, and none of them gives an occasion of revelation for it. The verse sits inside a reply to the Makkan chiefs, and that placement is what the commentators work from. At-Tabari and al-Baghawi name the hearers, the idolaters of Quraysh and of the Prophet's own people ﷺ. Beyond that the texts read here give no setting, and none is supplied.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটি এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উল্লেখ করা হলো না। কোনোটি এর শানে নুযূলও বলেনি। আয়াতটি মক্কার সর্দারদের দেওয়া এক জবাবের ভেতরে বসানো, আর তাফসীরকারেরা কাজ করেন এই অবস্থান থেকেই। তাবারী ও বাগাভী শ্রোতাদের পরিচয় দেন: কুরাইশের মুশরিকরা, নবী ﷺ-এর নিজের জাতির লোকেরা। এর বাইরে এখানে পড়া লেখাগুলো কোনো প্রেক্ষাপট দেয় না, তাই নিজের থেকে কিছু জোড়াও হলো না।"
          },
          {
            "en": "The verse speaks of particular peoples of the past: Thamud, the people of Lut (AS) and the companions of the thicket, alongside the people of Nuh (AS), 'Ad and Pharaoh. It describes what the text describes, their denial and what came of it, and it licenses nothing against any living person or community. It names no present-day people, tribe, land or town, and no reader may identify these nations with anyone alive, or with those who live today where someone imagines their dwellings once stood. Nor does the word ahzab hand anyone a label for the people they happen to oppose.",
            "bn": "আয়াতটি অতীতের কয়েকটি নির্দিষ্ট জাতির কথা বলে: সামূদ, লূত (আঃ)-এর জাতি আর ঝোপবনের অধিবাসীরা, তাদের সঙ্গে নূহ (আঃ)-এর জাতি, ‘আদ ও ফেরাউন। কুরআন যা বর্ণনা করে, আয়াতটি ঠিক তা-ই বর্ণনা করে: তাদের অস্বীকার আর তার পরিণাম। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আজকের কোনো জাতি, গোত্র, দেশ বা শহরের নাম এতে নেই। এই জাতিগুলোকে কোনো জীবিত মানুষের সঙ্গে মিলিয়ে দেওয়ার অধিকার কোনো পাঠকের নেই। কারও ধারণায় যেখানে একসময় তাদের বসতি ছিল, আজ সেখানে যারা থাকে, তাদের সঙ্গেও নয়। আহযাব শব্দটাও কাউকে এমন তকমা দেয় না, যা সে নিজের বিরোধীদের গায়ে সেঁটে দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Count and Gear, Weighed",
          "bn": "লোকবল আর সরঞ্জাম, পাল্লায়"
        },
        "p": [
          {
            "en": "What follows is reflection, the reader's and not the commentators'. As-Sa'di's three words, strength, numbers and gear, describe more than ancient armies. Most people meet the pull of a party in a smaller form: a circle of friends, a family line, a workplace, an online crowd that has already decided what it thinks of a certain truth and of the people who carry it. The weight of being many is real. It makes refusal feel safe, and it makes agreement feel like proof.",
            "bn": "এরপর যা আসছে তা পাঠকের নিজের ভাবনা, তাফসীরকারদের কথা নয়। সা'দীর তিনটি শব্দ, শক্তি, লোকবল আর সরঞ্জাম, শুধু প্রাচীন বাহিনীর বর্ণনা নয়। দলের টান বেশির ভাগ মানুষ টের পান আরও ছোট আকারে: বন্ধুদের একটা আসর, একটা বংশ, একটা কর্মস্থল, কিংবা অনলাইনের এমন ভিড়, যে আগেই ঠিক করে ফেলেছে কোনো এক সত্য আর তার বাহকদের সম্পর্কে কী ভাববে। দলে ভারী হওয়ার ভারটা সত্যি। এতে অস্বীকার নিরাপদ মনে হয়, আর সবাই একমত হলেই সেটাকে প্রমাণ মনে হয়।"
          },
          {
            "en": "The verse unsettles both feelings. Ibn Kathir's line, that more wealth and more children did not defend them at all, does not condemn wealth or children; it says what they cannot do. A crowd can shelter a person from embarrassment, but not from the outcome of what he chose. So the question this verse leaves is personal. When my own circle closes ranks against a fair word, do I weigh the word, or do I count the people standing around me?",
            "bn": "আয়াতটি এই দুই অনুভূতিকেই নাড়িয়ে দেয়। ইবন কাসীরের কথা, বেশি সম্পদ আর বেশি সন্তান তাদের মোটেও রক্ষা করেনি, সম্পদ বা সন্তানের নিন্দা নয়। কথাটা বলে, এগুলো কী করতে পারে না। ভিড় মানুষকে লজ্জা থেকে আড়াল করতে পারে, কিন্তু নিজের বেছে নেওয়া পথের পরিণাম থেকে পারে না। তাই আয়াতটি যে প্রশ্ন রেখে যায়, তা একান্ত ব্যক্তিগত। আমার নিজের গণ্ডি যখন কোনো ন্যায্য কথার বিরুদ্ধে কাতার বাঁধে, আমি কি কথাটা ওজন করি, নাকি চারপাশে দাঁড়ানো মানুষগুলো গুনি?"
          },
          {
            "en": "Being in a party is something a person keeps choosing. At-Tabari describes the Makkans as being led along the road of those before them, yet a few verses later, 38:17 turns to the Prophet ﷺ, telling him to be patient over what they say and to remember Dawud (AS), a servant who kept turning back to Allah. Turning back is the other movement the surah holds up. The parties in this verse are named because they held to their refusal together, and any reader can decline to walk the road they took.",
            "bn": "কোনো দলে থাকা মানুষ প্রতিদিন নতুন করে বেছে নেয়। তাবারী বলেন, মক্কাবাসীদের আগের লোকদের পথেই চালিয়ে নেওয়া হচ্ছে। অথচ কয়েক আয়াত পরেই ৩৮:১৭ নবী ﷺ-এর দিকে ফেরে। তাঁকে বলা হয়, ওরা যা বলে তাতে ধৈর্য ধরুন, আর আমার বান্দা দাঊদ (আঃ)-কে স্মরণ করুন, যিনি বারবার আল্লাহর দিকে ফিরে আসতেন। ফিরে আসা, সূরাটি এই উল্টো চলাটাও সামনে তুলে ধরে। এ আয়াতের দলগুলোর নাম এসেছে, কারণ তারা একসঙ্গে নিজেদের অস্বীকার আঁকড়ে ছিল। তারা যে পথে হেঁটেছিল, সে পথে না হাঁটার স্বাধীনতা প্রত্যেক পাঠকের আছে।"
          }
        ]
      }
    ]
  },
  "38:15": {
    "sections": [
      {
        "h": {
          "en": "After Six Peoples, These",
          "bn": "ছয় জাতির পরে এরা"
        },
        "p": [
          {
            "en": "Wa-ma yanzuru ha'ula'i illa sayhatan wahidatan ma laha min fawaq: and these await nothing but a single cry, which has no fawaq. The verse follows a roll of six peoples who denied their messengers, a roll that 38:14 closes with the words 'so My punishment was due'. Each of those peoples was taken in its turn. The verse now turns from them to 'these', whoever the word points to, and names what is left waiting on their horizon: one cry, and a closing word that the commentators read in more than one way.",
            "bn": "ওয়ামা ইয়ানযুরু হা-উলা-ই ইল্লা সাইহাতান ওয়াহিদাতান মা লাহা মিন ফাওয়াক: আর এরা অপেক্ষা করছে কেবল একটিমাত্র বিকট আওয়াজের, যার কোনো ফাওয়াক নেই। আয়াতটির আগে এসেছে ছয়টি জাতির তালিকা, যারা নিজেদের রসূলদের অস্বীকার করেছিল। ৩৮:১৪ আয়াত সেই তালিকা শেষ করে এই কথায়: ফলে আমার শাস্তি অবধারিত হলো। ওই জাতিগুলো একে একে পাকড়াও হয়েছে। এবার আয়াত তাদের ছেড়ে তাকায় 'এদের' দিকে, শব্দটা যাদেরই বোঝাক। এদের সামনে কী অপেক্ষা করছে, তা-ও জানিয়ে দেয়: একটিমাত্র আওয়াজ, আর শেষে এমন এক শব্দ, যার অর্থ তাফসীরকারেরা একাধিকভাবে করেছেন।"
          },
          {
            "en": "Al-Qurtubi starts with the verb. Yanzuru here has the sense of yantaziru, to wait for, and he supports it with 57:13, where the hypocrites call to the believers, unzuruna naqtabis min nurikum: wait for us, so that we may take some of your light. Al-Baghawi and the Muyassar gloss the verb the same way, and as-Sa'di turns it into a command: then let them wait. So the verse is not describing what these people look at. It names what they are waiting on, whether they know it or not.",
            "bn": "কুরতুবী শুরু করেন ক্রিয়াপদটি দিয়ে। এখানে ইয়ানযুরু মানে ইয়ানতাযিরু, অর্থাৎ অপেক্ষা করা। প্রমাণ হিসেবে তিনি আনেন ৫৭:১৩ আয়াত, যেখানে মুনাফিকরা মুমিনদের ডেকে বলবে, উনযুরূনা নাকতাবিস মিন নূরিকুম: আমাদের জন্য একটু অপেক্ষা করো, তোমাদের আলো থেকে কিছুটা নিয়ে নিই। বাগাভী ও মুয়াসসারও ক্রিয়াটির একই ব্যাখ্যা দেন। আর সা'দী কথাটাকে আদেশের রূপ দেন: তাহলে তারা অপেক্ষা করুক। কাজেই আয়াতটি এরা কী দেখছে তার বর্ণনা নয়। এরা কিসের অপেক্ষায় আছে, জানুক বা না জানুক, আয়াত সেটাই বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Meant by These",
          "bn": "এরা বলতে কারা"
        },
        "p": [
          {
            "en": "At-Tabari names 'these' as the polytheists of Quraysh, and al-Qurtubi and al-Baghawi as the disbelievers of Makkah. At-Tabari then lists, among the reports that agree with him, a narration from Qatada whose wording is wider: ha'ula'i, 'meaning the umma of Muhammad'. He files it as agreement and does not explain how the two fit, and we leave them side by side. Either way, the address has moved from the past to the present, from peoples already taken to people still listening.",
            "bn": "তাবারীর মতে 'এরা' হলো কুরাইশের মুশরিকরা। কুরতুবী ও বাগাভী বলেন, মক্কার কাফিররা। এরপর তাবারী তাঁর মতের সমর্থক বর্ণনাগুলোর মধ্যে কাতাদার একটি বর্ণনা আনেন, যার ভাষা আরও প্রশস্ত: হা-উলা-ই, 'অর্থাৎ মুহাম্মাদের উম্মত'। তিনি বর্ণনাটিকে সমর্থন হিসেবেই রেখেছেন, দুটি কীভাবে মেলে তা খুলে বলেননি। আমরাও দুটিকে পাশাপাশি রেখে দিচ্ছি। যেভাবেই পড়া হোক, কথার মুখ ঘুরে গেছে অতীত থেকে বর্তমানে। যে জাতিগুলো পাকড়াও হয়ে গেছে, তাদের থেকে এখনো যারা শুনছে তাদের দিকে।"
          },
          {
            "en": "Al-Qurtubi sets out three ways of hearing the verse in time. His own gloss comes first: the disbelievers of Makkah, after what struck them at Badr, have nothing left to wait for but the cry of the Resurrection. The second he gives with 'it is said': their living now await only the cry that is the blowing in the Sur, as in 36:49 and 36:50, where people await one cry that seizes them while they dispute, and they cannot even make a bequest. He calls this a report of how near the Resurrection and death are.",
            "bn": "কুরতুবী সময়ের দিক থেকে আয়াতটি বোঝার তিনটি ধারা তুলে ধরেন। প্রথমটি তাঁর নিজের ব্যাখ্যা: বদরে যে আঘাত এসেছিল, তারপর মক্কার কাফিরদের সামনে কিয়ামতের আওয়াজ ছাড়া অপেক্ষার আর কিছু বাকি নেই। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে: তাদের মধ্যে এখন যারা বেঁচে আছে, তারা অপেক্ষা করছে কেবল সেই আওয়াজের, যা শিঙ্গায় ফুঁ। এর সঙ্গে তিনি মেলান ৩৬:৪৯ ও ৩৬:৫০ আয়াত। সেখানে মানুষ একটি আওয়াজের অপেক্ষায়, যা তাদের পাকড়াও করবে ঝগড়ায় ব্যস্ত অবস্থায়, আর তারা ওসিয়ত করারও সুযোগ পাবে না। কুরতুবী বলেন, এ হলো কিয়ামত ও মৃত্যু কত কাছে, তার খবর।"
          },
          {
            "en": "The third view, also under 'it is said', looks forward: the disbelievers at the end of this umma who hold to their religion await only one cry, the blowing. Al-Qurtubi refutes neither of the last two, and this article settles none of the three. What they share is the shape of the verse. Six peoples were taken one after another, each by its own punishment; for 'these', the verse names no further list, only a single cry. Who exactly stands under the word is a question the commentators leave open.",
            "bn": "তৃতীয় মতটিও 'বলা হয়' দিয়ে, আর এর চোখ ভবিষ্যতের দিকে: এই উম্মতের শেষ দিকের কাফিররা, যারা তাদের ধর্ম আঁকড়ে থাকবে, তারাও অপেক্ষা করছে কেবল একটি আওয়াজের, শিঙ্গার ফুঁয়ের। শেষ দুটি মতের কোনোটিই কুরতুবী খণ্ডন করেননি। এ লেখাও তিনটির কোনোটির পক্ষে রায় দিচ্ছে না। তিনটির মধ্যে মিল আয়াতের গড়নে। ছয়টি জাতি পাকড়াও হয়েছে একের পর এক, প্রত্যেকে নিজ নিজ শাস্তিতে। 'এদের' বেলায় আয়াত আর কোনো তালিকা দেয় না, দেয় কেবল একটি আওয়াজের কথা। শব্দটার নিচে ঠিক কারা পড়ে, সে প্রশ্ন তাফসীরকারেরা খোলা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Trumpet Blast or Destroying Punishment",
          "bn": "শিঙ্গার ফুঁ, নাকি ধ্বংসের আযাব"
        },
        "p": [
          {
            "en": "Most of the commentators read here take the cry to be the Trumpet. At-Tabari calls it the first blowing in the Sur. Al-Baghawi says it is the blowing of the Sur, and al-Qurtubi the blowing of the Resurrection. Ibn Kathir is more specific: this is the blast of terror, which Allah commands Israfil to prolong, so that no one among the people of the heavens and the earth remains unterrified except those Allah excepts. Ma'arif al-Qur'an, drawing on al-Qurtubi, also speaks of the Sur blown by Israfil.",
            "bn": "এখানে যাঁদের তাফসীর পড়া হয়েছে, তাঁদের বেশিরভাগের মতে এই আওয়াজ শিঙ্গার ফুঁ। তাবারী বলেন, শিঙ্গায় প্রথম ফুঁ। বাগাভী বলেন শিঙ্গার ফুঁ, আর কুরতুবী বলেন কিয়ামতের ফুঁ। ইবন কাসীর আরও নির্দিষ্ট করে বলেন: এটি ভীতির ফুঁ। আল্লাহ ইসরাফীল (আঃ)-কে তা দীর্ঘ করার আদেশ দেবেন। তখন আসমান ও জমিনের বাসিন্দাদের কেউ আতঙ্ক থেকে রেহাই পাবে না, কেবল আল্লাহ যাদের বাদ রাখেন তারা ছাড়া। মাআরিফুল কুরআনও কুরতুবীর বরাতে ইসরাফীল (আঃ)-এর শিঙ্গায় ফুঁ দেওয়ার কথা বলে।"
          },
          {
            "en": "At-Tabari records a different reading from Ibn Zayd: the cry in this place is the punishment. On that account these polytheists await only a punishment that destroys them, one they will not come round from as a man who has fainted, or a sick man, comes round. The Muyassar keeps the word blowing but ties it to the punishment falling on them if they remain on their shirk, and as-Sa'di says the cry would destroy and uproot them if they persisted. Across these readings the cry stays single and final; they differ on whether it is the Hour's blast or a destroying punishment.",
            "bn": "তাবারী ইবন যায়দের একটি ভিন্ন মতও উল্লেখ করেন। সেই মতে এখানে আওয়াজ মানে আযাব। তখন অর্থ দাঁড়ায়: এই মুশরিকরা অপেক্ষা করছে কেবল এমন এক আযাবের, যা তাদের ধ্বংস করে দেবে। বেহুঁশ মানুষ বা রোগী যেভাবে হুঁশ ফিরে পায়, এ থেকে তারা সেভাবে আর হুঁশ ফিরে পাবে না। মুয়াসসার 'ফুঁ' শব্দটাই রাখে, তবে একে জুড়ে দেয় আযাব নেমে আসার সঙ্গে, যদি তারা শিরকের উপর অটল থাকে। সা'দীও বলেন, যে অবস্থায় আছে তাতে অটল থাকলে এই আওয়াজ তাদের ধ্বংস করবে, সমূলে উপড়ে ফেলবে। সব মতেই আওয়াজ একটিই, আর তা চূড়ান্ত। মতভেদ কেবল এ নিয়ে যে এটা কিয়ামতের ফুঁ, নাকি ধ্বংসের আযাব।"
          },
          {
            "en": "Ibn Kathir explains the waiting through the Hour: they await only the Hour, that it should come upon them suddenly, and its signs have already come, meaning it has drawn near and close. Al-Qurtubi adds, with no chain, a saying of 'Abdullah ibn 'Amr: there has never been a cry in the sky except from Allah's anger at the people of the earth. It reaches us as a Companion's word relayed by al-Qurtubi, not as a report from the Prophet ﷺ, and it is given here as his saying and nothing more.",
            "bn": "ইবন কাসীর অপেক্ষাটা ব্যাখ্যা করেন কিয়ামত দিয়ে: তারা অপেক্ষা করছে কেবল কিয়ামতের, যা তাদের উপর আসবে আচমকা। আর তার আলামত তো এসেই গেছে, অর্থাৎ তা ঘনিয়ে এসেছে, একেবারে কাছে চলে এসেছে। কুরতুবী কোনো সনদ ছাড়া আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি উক্তি যোগ করেন: আকাশে যখনই কোনো আওয়াজ হয়েছে, তা হয়েছে জমিনের বাসিন্দাদের উপর আল্লাহর ক্রোধ থেকে। কথাটা আমাদের কাছে পৌঁছেছে কুরতুবীর বরাতে একজন সাহাবীর উক্তি হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। এখানে একে তাঁর উক্তি হিসেবেই রাখা হলো, এর বেশি কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Return, No Respite",
          "bn": "ফেরানো নেই, অবকাশও নেই"
        },
        "p": [
          {
            "en": "Then the closing words, ma laha min fawaq. At-Tabari's own gloss is that the cry has no fiqa, meaning no slackening and no break. He then reports that the interpreters differed, and his first group read the phrase as no reversal and no return. Ibn 'Abbas, by one chain, says 'no repetition', tardad; by another, 'no coming back', raj'a. Mujahid says 'no return', and Qatada says the Hour has no return and no reversal. Al-Qurtubi also carries Ibn 'Abbas's 'no repetition'.",
            "bn": "এরপর আয়াতের শেষ কথাগুলো: মা লাহা মিন ফাওয়াক। তাবারীর নিজের ব্যাখ্যা হলো, সেই আওয়াজের কোনো ফীকা নেই, অর্থাৎ তাতে কোনো ঢিলেমি নেই, কোনো ছেদ নেই। তারপর তিনি জানান, ব্যাখ্যাকারীরা এখানে ভিন্নমত পোষণ করেছেন। তাঁর বর্ণিত প্রথম দলের মতে অর্থ: এর পিছু ফেরা নেই, ফিরে আসাও নেই। ইবন আব্বাস (রাঃ) একটি সনদে বলেন, 'তারদাদ' নেই, মানে পুনরাবৃত্তি নেই। আরেক সনদে বলেন, 'রাজআ' নেই, মানে ফিরে আসা নেই। মুজাহিদ বলেন, ফেরা নেই। কাতাদা বলেন, কিয়ামতের কোনো ফেরা নেই, পিছু হটাও নেই। কুরতুবীও ইবন আব্বাস (রাঃ)-এর 'পুনরাবৃত্তি নেই' কথাটি এনেছেন।"
          },
          {
            "en": "The same early names do not always arrive with the same word. Al-Qurtubi has Mujahid say 'it has no return', as at-Tabari does, but al-Baghawi reports Mujahid as saying nazra, a respite. Al-Qurtubi gives Qatada's word as mathnawiyya, where at-Tabari's Qatada speaks of return and reversal, and al-Baghawi pairs Qatada with Ibn 'Abbas on 'no return'. Al-Baghawi has ad-Dahhak say mathnawiyya too, and explains it as averting and turning back. Ibn Kathir relays the same word from Malik, from Zayd ibn Aslam: it has no mathnawiyya.",
            "bn": "একই প্রাচীন নামগুলো সব সময় একই শব্দ নিয়ে আসে না। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, এর কোনো ফেরা নেই, তাবারীতেও তাই। কিন্তু বাগাভীর বর্ণনায় মুজাহিদের শব্দ 'নাযরা', মানে অবকাশ। কুরতুবী কাতাদার শব্দ দেন 'মাছনাওয়িয়্যা', অথচ তাবারীর বর্ণনায় কাতাদা বলেন ফেরা আর পিছু হটার কথা। বাগাভী আবার কাতাদাকে ইবন আব্বাস (রাঃ)-এর সঙ্গে রাখেন 'ফেরা নেই' অর্থে। বাগাভীর বর্ণনায় দাহহাকও বলেন 'মাছনাওয়িয়্যা', আর বাগাভী শব্দটির ব্যাখ্যা দেন: সরিয়ে দেওয়া ও ফিরিয়ে দেওয়া। ইবন কাসীর এই শব্দটিই আনেন মালিক থেকে, তিনি যায়দ ইবন আসলাম থেকে: এর কোনো মাছনাওয়িয়্যা নেই।"
          },
          {
            "en": "At-Tabari's second group turns the phrase from the cry to the people. As-Suddi says there will be for them after it no recovery, and no return to the world. Al-Qurtubi relays as-Suddi more briefly: it has no ifaqa, no coming round. Al-Baghawi states the meaning in his own words: that cry is the appointed time of their punishment, and when it comes it will not be turned back or averted. Al-Qurtubi's own verdict, marked 'I say', is that the intended meaning is that the cry is drawn out, with no break in it.",
            "bn": "তাবারীর বর্ণিত দ্বিতীয় দল কথাটিকে আওয়াজ থেকে সরিয়ে মানুষের দিকে নিয়ে যায়। সুদ্দী বলেন, এরপর তাদের আর হুঁশ ফেরা নেই, দুনিয়ায় ফিরে আসাও নেই। কুরতুবী সুদ্দীর কথা আরও সংক্ষেপে আনেন: এর কোনো 'ইফাকা' নেই, অর্থাৎ হুঁশ ফেরার সুযোগ নেই। বাগাভী নিজের ভাষায় অর্থটা বলেন: সেই আওয়াজই তাদের আযাবের নির্ধারিত সময়। যখন তা আসবে, তাকে ফেরানো যাবে না, সরানোও যাবে না। কুরতুবীর নিজের রায় আসে 'আমি বলি' দিয়ে: উদ্দিষ্ট অর্থ হলো, আওয়াজটি টানা চলতে থাকবে, তাতে কোনো ছেদ পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fawaq and Fuwaq Weighed",
          "bn": "ফাওয়াক, নাকি ফুওয়াক"
        },
        "p": [
          {
            "en": "The word itself is read two ways. At-Tabari reports fawaq, with an open first vowel, from most of the readers of Madina and Basra and some of Kufa, and fuwaq, with u, from most of the Kufans. Al-Baghawi and al-Qurtubi name Hamza and al-Kisa'i for fuwaq and the other readers for fawaq. Al-Baghawi adds that the two are simply dialects: the open vowel is the speech of Quraysh, the u that of Tamim. So far the difference lies in sound and tribe, not yet in meaning.",
            "bn": "শব্দটি দুইভাবে পড়া হয়। তাবারী জানান, মদীনা ও বসরার বেশিরভাগ কারী আর কুফার কিছু কারী পড়েন 'ফাওয়াক', প্রথম অক্ষরে যবর দিয়ে। আর কুফার বেশিরভাগ কারী পড়েন 'ফুওয়াক', পেশ দিয়ে। বাগাভী ও কুরতুবী নাম ধরে বলেন, হামযা ও কিসাঈ পড়েন ফুওয়াক, বাকিরা ফাওয়াক। বাগাভী আরও বলেন, দুটো আসলে দুই গোত্রের উচ্চারণ: যবর কুরাইশের, পেশ তামীমের। এ পর্যন্ত পার্থক্যটা উচ্চারণ আর গোত্রের, অর্থের নয়।"
          },
          {
            "en": "Some linguists did separate the two. Al-Baghawi reports al-Farra' and Abu 'Ubayda as saying that fawaq means rest and recovery, as a sick man recovers from his illness, while fuwaq is the interval between two milkings, so that the punishment will not grant them even that much time. Al-Qurtubi names the same two 'and others', but glosses fuwaq as waiting. At-Tabari reports the split from some Basran grammarians, and from some Kufans that the meaning is one. His verdict is that they are two dialects of one meaning, since he found no early authority who separated them, and either reading is correct.",
            "bn": "কিছু ভাষাবিদ অবশ্য দুটোর অর্থ আলাদা করেছেন। বাগাভী ফাররা ও আবু উবাইদার বরাতে বলেন: ফাওয়াক মানে বিশ্রাম আর সেরে ওঠা, যেমন রোগী অসুখ থেকে সেরে ওঠে। আর ফুওয়াক হলো দুই দোহনের মাঝের সময়। অর্থাৎ আযাব তাদের এতটুকু সময়ও দেবে না। কুরতুবীও এই দুজনের নাম নেন, সঙ্গে 'আরও অনেকে', তবে ফুওয়াকের অর্থ দেন অপেক্ষা। তাবারী জানান, বসরার কিছু ব্যাকরণবিদ অর্থ আলাদা করেছেন, আর কুফার কিছু ব্যাকরণবিদ বলেছেন অর্থ একই। তাঁর রায়: দুটো একই অর্থের দুই ভাষারূপ, কারণ পূর্বসূরিদের কাউকে তিনি দুটোর অর্থে পার্থক্য করতে দেখেননি। কাজেই যে পাঠেই পড়া হোক, তা সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Two Milkings",
          "bn": "দুই দোহনের মাঝখানে"
        },
        "p": [
          {
            "en": "Behind both readings stands a picture from the herd. Al-Qurtubi quotes al-Jawhari: fawaq and fuwaq are the time between two milkings, because the she-camel is milked, then left a short while for her young to suckle so that the milk comes down, then milked again. So one says of a short visit that he stayed only a fawaq. At-Tabari roots the word in afaqat an-naqa: the young suckles, then leaves its mother until some milk comes down, and what gathers in the udder is called the fiqa. He cites a line of al-A'sha in which the fiqa gathers in an udder.",
            "bn": "দুই পাঠের পেছনেই আছে পশুপালনের একটি ছবি। কুরতুবী জাওহারীর কথা উদ্ধৃত করেন: ফাওয়াক ও ফুওয়াক হলো দুই দোহনের মাঝের সময়। উটনীকে একবার দোহন করা হয়, তারপর অল্প কিছুক্ষণ ছেড়ে রাখা হয়, যাতে বাচ্চা দুধ খায় আর দুধ নেমে আসে। তারপর আবার দোহন করা হয়। তাই কেউ অল্পক্ষণ কোথাও থাকলে বলা হয়, সে এক ফাওয়াকের বেশি থাকেনি। তাবারী শব্দটির মূল খোঁজেন 'আফাকাতিন নাকা' কথায়: বাচ্চা দুধ খেয়ে মাকে ছেড়ে দেয়, যতক্ষণ না আবার কিছু দুধ নামে। ওলানে যা জমে, তার নাম ফীকা। সাক্ষী হিসেবে তিনি আ'শার একটি পঙক্তি আনেন, যেখানে ওলানে ফীকা জমে ওঠে।"
          },
          {
            "en": "Al-Baghawi notes that some found one idea under both senses: return. Milk returns to the udder between two milkings, and a sick man's recovery is his return to health. Seen that way, the readings sit close together. The cry leaves room for nothing to come back: no pause for anything to gather again, no coming round for the one struck, no return to the world, no turning the sound away. Ma'arif al-Qur'an, following al-Qurtubi, gives fawaq both the milking sense and the sense of comfort, and concludes that the Sur will be so continuous that it has no pause.",
            "bn": "বাগাভী জানান, কেউ কেউ দুই অর্থের নিচে একটিই ভাব খুঁজে পেয়েছেন: ফিরে আসা। দুই দোহনের মাঝে দুধ ওলানে ফিরে আসে, আর রোগীর সেরে ওঠা মানে সুস্থতায় ফিরে আসা। এভাবে দেখলে পাঠগুলো একে অন্যের কাছাকাছি চলে আসে। সেই আওয়াজ কোনো কিছু ফিরে আসার ফাঁক রাখে না। আবার কিছু জমে ওঠার বিরতি নেই, আঘাত পাওয়া মানুষের হুঁশ ফেরা নেই, দুনিয়ায় ফেরা নেই, আওয়াজটিকে ফিরিয়ে দেওয়ারও উপায় নেই। মাআরিফুল কুরআন কুরতুবীর বরাতে ফাওয়াকের দুটো অর্থই দেয়, দোহনের বিরতি আর স্বস্তি। তারপর বলে, শিঙ্গার ফুঁ এমন টানা হবে যে তাতে কোনো বিরতি থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Unquoted Report, Undated Hour",
          "bn": "উদ্ধৃতিহীন বর্ণনা, তারিখহীন কিয়ামত"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. At-Tabari, with his own chain, and al-Qurtubi, who says 'Ali ibn Ma'bad and others transmitted it, both relay a long report from Abu Hurayra about the Sur that names this verse. At-Tabari's chain includes a man of the Ansar who is left unnamed, and neither commentator places the report in one of the six well-known collections or grades it. It is mentioned here as their report, and nothing in this article is built on it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাবারী নিজের সনদে, আর কুরতুবী 'আলী ইবন মা'বাদ ও অন্যরা বর্ণনা করেছেন' বলে, আবু হুরায়রা (রাঃ) থেকে শিঙ্গা সম্পর্কে একটি দীর্ঘ বর্ণনা আনেন, যাতে এই আয়াতের উল্লেখ আছে। তাবারীর সনদে আনসারের এক ব্যক্তি আছেন, যাঁর নাম বলা হয়নি। দুই তাফসীরকারের কেউই বর্ণনাটিকে ছয়টি প্রসিদ্ধ হাদীসগ্রন্থের কোনোটিতে দেখাননি, এর মানও নির্ধারণ করেননি। তাই এখানে এটি কেবল তাঁদের বর্ণনা হিসেবে উল্লেখ করা হলো। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Two limits follow from the text itself. The verse describes what it describes: the deniers it addresses, and the peoples before them who were taken. It licenses nothing against any living person or community, and gives no one the right to name who today is waiting for that cry. Nor does it set a date. Ibn Kathir's remark that the Hour's signs have already come is his comment on its nearness; it is no warrant for reading present-day events as signs or for counting down to the Hour. The verse names the cry, not its time.",
            "bn": "আয়াতের ভাষা থেকেই দুটি সীমা বেরিয়ে আসে। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: যাদের সম্বোধন করা হয়েছে সেই অস্বীকারকারীরা, আর তাদের আগের পাকড়াও হওয়া জাতিগুলো। আজকের কোনো মানুষ বা কোনো গোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কারা সেই আওয়াজের অপেক্ষায়, নাম ধরে তা বলার অধিকারও কাউকে দেয় না। আয়াতটি কোনো তারিখও দেয় না। আলামত এসে গেছে, ইবন কাসীরের এ কথা কিয়ামতের নৈকট্য নিয়ে তাঁর মন্তব্য। এ দিয়ে আজকের ঘটনাকে আলামত বলে পড়া বা কিয়ামতের দিন গোনার কোনো ভিত্তি মেলে না। আয়াত আওয়াজের কথা বলে, তার সময়ের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Interval Still Given",
          "bn": "হাতে থাকা বিরতিটুকু"
        },
        "p": [
          {
            "en": "Read in its place, the verse is a hinge. Before it, 38:14 closes the roll of six peoples: each denied the messengers, so the punishment was due. After it, 38:16 reports the deniers asking for their share to be hastened before the Day of Account, a request that belongs to its own verse, and 38:17 turns to the Prophet ﷺ with the command to be patient. Between them, this verse turns from what happened to those peoples to what lies ahead for 'these', and says it in a few words: one cry, with no fawaq.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটি দুই অংশের জোড়ার মতো। আগে ৩৮:১৪ আয়াত ছয়টি জাতির তালিকা শেষ করে: তারা প্রত্যেকে রসূলদের অস্বীকার করেছিল, ফলে শাস্তি অবধারিত হয়েছিল। পরে ৩৮:১৬ আয়াতে আসে অস্বীকারকারীদের দাবি, হিসাবের দিনের আগেই তাদের প্রাপ্য তাড়াতাড়ি দিয়ে দেওয়া হোক। সে দাবির আলোচনা তার নিজের আয়াতে। ৩৮:১৭ আয়াত নবী ﷺ-কে ধৈর্য ধরার আদেশ দেয়। এ দুইয়ের মাঝখানে এই আয়াত ওই জাতিগুলোর পরিণতি থেকে চোখ ফেরায় 'এদের' সামনের দিকে, আর তা বলে অল্প কথায়: একটিমাত্র আওয়াজ, যার কোনো ফাওয়াক নেই।"
          },
          {
            "en": "Al-Qurtubi, explaining the plural afawiq, quotes a line of Ibn Hammam as-Saluli: they blamed the world to us while suckling it, afawiq, again and again, until not even its smallest teat would yield. The line is a witness for the word, not a comment on this verse, yet it sits well beside it. A person can draw on the world in intervals, coming back each time something gathers again. The cry ends the intervals. Until then each one is still given: a time to hear the reminder, to set right what can still be set right, and to turn back to Allah.",
            "bn": "কুরতুবী বহুবচন 'আফাওয়ীক' বোঝাতে ইবন হাম্মাম সালূলীর একটি পঙক্তি আনেন: তারা আমাদের কাছে দুনিয়ার নিন্দা করে, অথচ নিজেরা বারবার, আফাওয়ীক, তার দুধ টেনে খায়, যতক্ষণ না তার ছোট্ট বাড়তি বাঁটটাও শুকিয়ে যায়। পঙক্তিটি শব্দের সাক্ষী হিসেবে আনা, এ আয়াতের ব্যাখ্যা হিসেবে নয়। তবু আয়াতের পাশে এটি বেশ মানায়। মানুষ দুনিয়া থেকে নেয় বিরতি দিয়ে দিয়ে, কিছু জমলেই আবার ফিরে আসে। সেই আওয়াজ এই বিরতিগুলোর ইতি টানবে। তার আগ পর্যন্ত প্রতিটি বিরতি এখনো হাতে: উপদেশ শোনার সময়, যা এখনো শোধরানো যায় তা শোধরানোর সময়, আল্লাহর দিকে ফিরে আসার সময়।"
          }
        ]
      }
    ]
  },
  "38:17": {
    "sections": [
      {
        "h": {
          "en": "Eleven Words After a Taunt",
          "bn": "এক বিদ্রূপের পরে এগারো শব্দ"
        },
        "p": [
          {
            "en": "In 38:16 the deniers make a joke of the warning: our Lord, hasten for us our share before the Day of Account. Ibn Kathir says they spoke in mockery, holding the thing far-fetched. The next verse does not answer them. It turns to the Prophet ﷺ: isbir 'ala ma yaquluna wa-dhkur 'abdana Dawuda dha l-ayd, innahu awwab; be patient over what they say, and remember Our servant Dawud, the possessor of strength; indeed, he kept turning back. In Arabic it is eleven words.",
            "bn": "৩৮:১৬ আয়াতে অস্বীকারকারীরা সতর্কবাণীটাকে ঠাট্টা বানিয়ে ফেলে: হে আমাদের রব, হিসাবের দিনের আগেই আমাদের পাওনাটা তাড়াতাড়ি দিয়ে দিন। ইবন কাসীর বলেন, কথাটা ছিল বিদ্রূপ, যেন এমন কিছু ঘটতেই পারে না। পরের আয়াত তাদের জবাব দেয় না। ফেরে নবী ﷺ-এর দিকে: ইসবির আলা মা ইয়াকূলূনা ওয়াযকুর আবদানা দাঊদা যাল আইদ, ইন্নাহূ আওয়াব। ওরা যা বলে তাতে সবর করুন, আর স্মরণ করুন আমার বান্দা দাঊদকে, যিনি ছিলেন শক্তির অধিকারী; তিনি বারবার ফিরে আসতেন। আরবিতে মোট ১১টি শব্দ।"
          },
          {
            "en": "Two commands stand side by side, be patient and remember, and then a short portrait: a servant, strong, returning. The mountains and birds that glorified with Dawud (AS), his kingdom and judgement, and the iron made soft for him belong to 38:18, 38:20 and 34:10, which have their own reflections. This one asks why, while people are mocking him, is the Prophet ﷺ asked to think of Dawud?",
            "bn": "দুটি হুকুম পাশাপাশি: সবর করুন, স্মরণ করুন। তারপর ছোট্ট এক পরিচয়: একজন বান্দা, শক্তিমান, বারবার ফিরে আসা মানুষ। দাঊদ (আঃ)-এর সঙ্গে পাহাড় আর পাখির তাসবীহ, তাঁর রাজত্ব ও বিচার, তাঁর হাতে নরম হওয়া লোহা, এসবের কথা আছে ৩৮:১৮, ৩৮:২০ ও ৩৪:১০ আয়াতের আলোচনায়। এখানে প্রশ্ন একটাই। লোকে যখন নবী ﷺ-কে নিয়ে ঠাট্টা করছে, ঠিক তখন তাঁকে দাঊদের কথা মনে করতে বলা হলো কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "The Upper Hand Comes Later",
          "bn": "বিজয় আসবে, তবে পরে"
        },
        "p": [
          {
            "en": "At-Tabari fills out the first command: be patient, Muhammad, over the things you dislike hearing from the idolaters of your people. Then he gives the reason, speaking as from Allah: We test you with hardships as We tested the rest of Our messengers before you, and then We give height and victory to you over those who denied you, as was Our way with the messengers before. Among those messengers he names Ayyub and Dawud (AS). So Dawud enters his comment as one of the tested.",
            "bn": "প্রথম হুকুমটা তাবারী খুলে বলেন: হে মুহাম্মাদ, আপনার কওমের মুশরিকরা আপনাকে যেসব অপছন্দের কথা শোনায়, তাতে সবর করুন। এরপর কারণটা তিনি বলেন আল্লাহর পক্ষ থেকে বলার ভঙ্গিতে: আগের সব রাসূলকে যেমন পরীক্ষা করেছি, আপনাকেও তেমনি কষ্ট দিয়ে পরীক্ষা করছি। তারপর যারা আপনাকে অস্বীকার করেছে, তাদের উপর আপনাকে উঁচু করব, বিজয় দেব। আগের রাসূলদের বেলায়ও এটাই ছিল আমার নিয়ম। সেই রাসূলদের মধ্যে তিনি নাম নেন আইয়ুব ও দাঊদ (আঃ)-এর। অর্থাৎ তাঁর তাফসীরে দাঊদ আসেন পরীক্ষা দেওয়া মানুষদের একজন হয়ে।"
          },
          {
            "en": "Ibn Kathir hears a command and good news together: patience with their harm, and for that patience the good outcome, help and triumph. As-Sa'di weighs the words themselves. Be patient as the messengers before you were, he says, for what they say does no harm to the truth, and they cannot harm you in anything; they harm only themselves. The Muyassar ends its comment by naming the purpose: in this there is consolation for the Messenger ﷺ.",
            "bn": "ইবন কাসীর এখানে হুকুম আর সুসংবাদ একসঙ্গে শোনেন: ওদের দেওয়া কষ্টে সবর করুন, আর সেই সবরের জন্য আছে শুভ পরিণাম, সাহায্য আর বিজয়। সা'দী ওজন করেন কথাগুলোকেই। তিনি বলেন, আপনার আগের রাসূলরা যেমন সবর করেছেন, তেমনি সবর করুন। ওদের কথায় সত্যের কোনো ক্ষতি হয় না, আপনারও ওরা কিছুই করতে পারবে না; ক্ষতি করছে শুধু নিজেদের। মুয়াসসার শেষে উদ্দেশ্যটা বলে দেয়: এতে রাসূল ﷺ-এর জন্য আছে সান্ত্বনা।"
          },
          {
            "en": "Al-Qurtubi says the command came because they mocked him, and that it was abrogated by the verse of the sword. The other commentaries read here do not raise that on this verse; the reflections on 20:130 and 50:39, where nearly the same words return, set out the views, and no verdict is given here. The mockers meant are those of the Prophet's ﷺ own time. The verse describes what they said to him and licenses nothing against any living person or community.",
            "bn": "কুরতুবী বলেন, ওরা বিদ্রূপ করেছিল বলেই এ হুকুম এসেছিল, আর তরবারির আয়াত দিয়ে তা রহিত হয়েছে। এখানে পড়া অন্য তাফসীরগুলো এ আয়াতে সে প্রসঙ্গ তোলে না। প্রায় একই শব্দ ফিরে আসে ২০:১৩০ ও ৫০:৩৯ আয়াতে, মতগুলো সেখানকার আলোচনায় সাজানো আছে; এখানে কোনো রায় দেওয়া হলো না। বিদ্রূপকারী বলতে নবী ﷺ-এর নিজের যুগের লোকেরাই উদ্দেশ্য। ওরা তাঁকে কী বলত, আয়াত সেটুকুই জানায়। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why a Prophet's Story Now",
          "bn": "এখানে একজন নবীর কথা কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi follows the thread of the surah. It has told of the deniers, their opposition and the generations destroyed before them, and the Prophet ﷺ is told to bear their harm and is consoled by all of it. Then it takes up Dawud and the stories of the prophets, so that he may find comfort in the patience of those among them who were patient. He adds another comfort: to know that in the Hereafter he has many times what Dawud and the other prophets were given.",
            "bn": "কুরতুবী সূরার সুতোটা ধরে এগোন। এতক্ষণ বলা হয়েছে অস্বীকারকারীদের কথা, তাদের বিরোধিতা আর তাদের আগে ধ্বংস হওয়া প্রজন্মগুলোর কথা। এরপর নবী ﷺ-কে তাদের দেওয়া কষ্টে সবর করতে বলা হলো, আর এই সব কথা দিয়েই তাঁকে সান্ত্বনা দেওয়া হলো। তারপর শুরু হলো দাঊদ ও অন্য নবীদের কাহিনি, যেন তাঁদের মধ্যে যাঁরা সবর করেছেন তাঁদের সবরে তিনি সান্ত্বনা পান। কুরতুবী আরেকটি সান্ত্বনার কথাও বলেন: দাঊদ ও অন্য নবীরা যা পেয়েছেন, আখিরাতে তাঁর জন্য আছে তার বহুগুণ, এটা তিনি যেন জানেন।"
          },
          {
            "en": "He also records a reading opened with 'it is said': be patient over their words, and tell them the stories of the prophets, so that these may be a proof that your prophethood is true. On this reading the remembering faces outward, and the account of Dawud (AS) becomes evidence set before the mockers. On the first it faces inward, to the Prophet's ﷺ own heart. Al-Qurtubi gives both and does not choose between them.",
            "bn": "'বলা হয়' দিয়ে তিনি আরেকটি ব্যাখ্যাও আনেন: ওদের কথায় সবর করুন, আর ওদের নবীদের কাহিনি শোনান, যেন তা আপনার নবুওয়াতের সত্যতার প্রমাণ হয়। এভাবে পড়লে স্মরণের মুখ বাইরের দিকে। দাঊদ (আঃ)-এর কাহিনি তখন বিদ্রূপকারীদের সামনে রাখা এক দলিল। আর আগের ব্যাখ্যায় স্মরণের মুখ ভেতরের দিকে, নবী ﷺ-এর নিজের অন্তরে। কুরতুবী দুটোই লিখে রাখেন, কোনোটি বেছে নেন না।"
          },
          {
            "en": "As-Sa'di finds a third link. Having ordered His Messenger ﷺ to be patient with his people, Allah orders him to seek help for that patience in worshipping Allah alone, and to call to mind the state of the worshippers. As-Sa'di sets 20:130 beside it, where patience over what they say is followed at once by glorifying the Lord before sunrise and before sunset. Here, in the same place, stands a person: Dawud (AS), whom he counts among the greatest of worshippers.",
            "bn": "সা'দী পান তৃতীয় এক যোগসূত্র। আল্লাহ তাঁর রাসূল ﷺ-কে কওমের ব্যাপারে সবর করতে বললেন। সঙ্গে বললেন, সেই সবরের জন্য সাহায্য নিন এক আল্লাহর ইবাদত থেকে, আর মনে করুন ইবাদতকারীদের অবস্থা। পাশে তিনি রাখেন ২০:১৩০ আয়াত। সেখানে ওদের কথায় সবরের পরপরই আসে সূর্য ওঠার আগে আর ডোবার আগে রবের তাসবীহ। এখানে ঠিক সেই জায়গায় আছেন একজন মানুষ: দাঊদ (আঃ), সা'দীর চোখে যিনি সবচেয়ে বড় ইবাদতকারীদের একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Servant Before Strong or King",
          "bn": "শক্তি আর রাজত্বের আগে বান্দা"
        },
        "p": [
          {
            "en": "Before the strength, and three verses before the kingdom, comes a title: 'abdana, Our servant. Al-Qurtubi says the word makes his honour plain by this joining; to be called Allah's own servant is the distinction. Ibn Kathir introduces him as Allah's servant and messenger. The surah will say 'abdana again of Ayyub (AS) in 38:41, and speaks of Ibrahim, Ishaq and Ya'qub (AS) in the same way in 38:45. A king is being described, and the first thing said is whose he is.",
            "bn": "শক্তির কথা আসার আগে, রাজত্বের কথা আসারও তিনটি আয়াত আগে, আসে একটি পরিচয়: আবদানা, আমার বান্দা। কুরতুবী বলেন, নিজের সঙ্গে এভাবে জুড়ে দিয়ে আল্লাহ তাঁর মর্যাদা প্রকাশ করেছেন। আল্লাহর নিজের বান্দা বলে ডাক পাওয়াটাই সম্মান। ইবন কাসীর তাঁর পরিচয় দেন আল্লাহর বান্দা ও রাসূল বলে। সূরাটি ৩৮:৪১ আয়াতে আইয়ুব (আঃ)-কেও আবদানা বলবে, আর ৩৮:৪৫ আয়াতে একইভাবে বলবে ইবরাহীম, ইসহাক ও ইয়াকূব (আঃ)-এর কথা। কথা হচ্ছে একজন বাদশাহকে নিয়ে, অথচ প্রথমেই জানানো হলো তিনি কার।"
          },
          {
            "en": "The order is the verse's own, though this remark on it is ours. The Prophet ﷺ is not asked to recall a throne that silenced its enemies. He is asked to recall a servant, then a strength, then a habit of returning; the firm kingdom waits until 38:20. For someone with mockers around him and no kingdom, that is a portrait already within reach: belonging to Allah, and coming back to Him.",
            "bn": "এই ক্রম আয়াতের নিজের, তবে তা নিয়ে এই মন্তব্যটুকু আমাদের। নবী ﷺ-কে এমন কোনো সিংহাসনের কথা মনে করতে বলা হয়নি যা শত্রুর মুখ বন্ধ করে দিয়েছিল। মনে করতে বলা হয়েছে একজন বান্দাকে, তারপর একটি শক্তিকে, তারপর বারবার ফিরে আসার এক অভ্যাসকে। মজবুত রাজত্বের কথা আসবে ৩৮:২০ আয়াতে। যাঁর চারপাশে বিদ্রূপকারী, হাতে কোনো রাজত্ব নেই, তাঁর কাছে এ ছবি দূরের কিছু নয়: আল্লাহর বান্দা হওয়া, আর আল্লাহর কাছেই ফিরে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Ayd, and Strength for What",
          "bn": "আল-আইদ: কীসের জন্য এই শক্তি"
        },
        "p": [
          {
            "en": "Al-ayd means strength; on that the commentaries read here agree. Al-Qurtubi gives its family: al-ayd and al-ad are two forms of one word, as al-'ayb and al-'ab are, and a strong man is called ayyid. Ibn Zayd, in at-Tabari, recites 51:47 for it, the sky built bi-aydin, with strength, which has its own reflection. Where they part is over what the strength of Dawud (AS) was for.",
            "bn": "আল-আইদ মানে শক্তি, এতে এখানে পড়া সব তাফসীর একমত। কুরতুবী শব্দটার পরিবার চিনিয়ে দেন। আল-আইদ আর আল-আদ একই শব্দের দুই রূপ, যেমন আল-আইব আর আল-আব; আর শক্তিশালী মানুষকে বলা হয় আইয়িদ। তাবারীর বর্ণনায় ইবন যায়দ এর জন্য তিলাওয়াত করেন ৫১:৪৭ আয়াত, যেখানে আকাশ বানানোর কথা আছে বিআইদিন, মানে শক্তি দিয়ে। সে আয়াতের আলাদা আলোচনা আছে। মত আলাদা হয় এই প্রশ্নে: দাঊদ (আঃ)-এর শক্তিটা ছিল কীসের জন্য?"
          },
          {
            "en": "At-Tabari joins two things: strength and mighty force for Allah's sake, and patience in obeying Him. Then he relays the early voices. Ibn 'Abbas (RA) says simply, possessor of strength. Mujahid and as-Suddi say strength in obeying Allah; Ibn Zayd, strength in worshipping Him; Qatada, that he was given strength in worship and understanding of Islam. Al-Baghawi reports strength in worship from Ibn 'Abbas himself, and al-Qurtubi says the same, adding that he was strong in supplication.",
            "bn": "তাবারী দুটি জিনিস একসঙ্গে রাখেন: আল্লাহর জন্য শক্তি ও প্রবল পরাক্রম, আর তাঁর আনুগত্যে সবর। এরপর তিনি আগের যুগের কথাগুলো আনেন। ইবন আব্বাস (রাঃ) শুধু বলেন, শক্তির অধিকারী। মুজাহিদ ও সুদ্দী বলেন, আল্লাহর আনুগত্যে শক্তি। ইবন যায়দ বলেন, আল্লাহর ইবাদতে শক্তি। কাতাদা বলেন, তাঁকে দেওয়া হয়েছিল ইবাদতের শক্তি আর ইসলামের বুঝ। বাগাভী ইবাদতের শক্তির কথাটা ইবন আব্বাস থেকেই আনেন। কুরতুবীও তা-ই বলেন, সঙ্গে যোগ করেন যে তিনি দোয়ায়ও ছিলেন শক্তিমান।"
          },
          {
            "en": "Others turn it differently. Ibn Kathir: strength in knowledge and in action. The Muyassar: strength against Allah's enemies, with patience in obeying Him. Al-Baghawi also records, under 'it is said', strength in rule. As-Sa'di: great strength for the worship of Allah, in his body and in his heart. Ma'arif al-Qur'an says nearly all commentators understood the courage and strength he showed in worship, and that this is why the verse goes straight on to his turning to Allah.",
            "bn": "অন্যরা কথাটা ঘোরান অন্যদিকে। ইবন কাসীর বলেন, ইলম ও আমলের শক্তি। মুয়াসসার বলে, আল্লাহর শত্রুদের বিরুদ্ধে শক্তি, সঙ্গে আল্লাহর আনুগত্যে সবর। বাগাভী 'বলা হয়' দিয়ে রাজত্বের শক্তির কথাও লেখেন। সা'দী বলেন, আল্লাহর ইবাদতের জন্য বিরাট শক্তি, দেহে আর অন্তরে। মাআরিফুল কুরআন জানায়, প্রায় সব তাফসীরকার এর অর্থ বুঝেছেন ইবাদতে তাঁর দেখানো সাহস ও শক্তি। আর সে কারণেই আয়াতটি এর পরপরই চলে যায় আল্লাহর দিকে তাঁর ফেরার কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Companion Sent to Dawud's Fast",
          "bn": "দাঊদের রোজার দিকে এক সাহাবী"
        },
        "p": [
          {
            "en": "How did that strength look on an ordinary day? The commentators answer with a hadith. Ibn Kathir and Ma'arif al-Qur'an cite it from the two Sahihs, and al-Baghawi through his own chain: the prayer and the fast dearest to Allah are those of Dawud (AS). The reflection on 34:13 gives al-Bukhari's wording (1131). A sister narration, which they do not cite here, keeps the talk in which 'Abdullah ibn 'Amr (RA) was pointed to that fast.",
            "bn": "সাধারণ একটা দিনে সেই শক্তি কেমন দেখাত? তাফসীরকারেরা জবাব দেন হাদীস দিয়ে। ইবন কাসীর ও মাআরিফুল কুরআন দুই সহীহ গ্রন্থের বরাতে, আর বাগাভী নিজের সনদে আনেন: আল্লাহর কাছে সবচেয়ে প্রিয় নামাজ ও রোজা দাঊদ (আঃ)-এর নামাজ ও রোজা। বুখারীর ভাষ্যটি (১১৩১) আছে ৩৪:১৩ আয়াতের আলোচনায়। এর কাছাকাছি আরেকটি বর্ণনা তাঁরা এখানে আনেননি। আবদুল্লাহ ইবন আমর (রাঃ)-কে কীভাবে সেই রোজার পথ দেখানো হলো, সেই কথাবার্তা আছে তাতে।"
          },
          {
            "en": "Sahih al-Bukhari (3419): \"The Prophet (ﷺ) said to me, 'I have been informed that you pray all the nights and observe fast all the days; is this true?' I replied, 'Yes.' He said, 'If you do so, your eyes will become weak and you will get bored. So fast three days a month, for this will be the fasting of a whole year, or equal to the fasting of a whole year.' I said, 'I find myself able to fast more.' He said, 'Then fast like the fasting of (the Prophet) David who used to fast on alternate days and would not flee on facing the enemy.'\"",
            "bn": "সহীহ বুখারী (৩৪১৯): \"নবী ﷺ আমাকে বললেন, 'আমাকে কি জানানো হয়নি যে তুমি রাতভর নামাজ পড়ো আর রোজা রেখেই চলো?' আমি বললাম, 'হ্যাঁ।' তিনি বললেন, 'এমন করলে তোমার চোখ বসে যাবে, শরীর-মন ক্লান্ত হয়ে পড়বে। প্রতি মাসে তিনটি রোজা রাখো। সেটাই সারা বছরের রোজা, অথবা সারা বছরের রোজার মতো।' আমি বললাম, 'আমি তো নিজের মধ্যে শক্তি পাই।' তিনি বললেন, 'তাহলে দাঊদ আলাইহিস সালামের রোজা রাখো। তিনি এক দিন রোজা রাখতেন, এক দিন রাখতেন না, আর শত্রুর মুখোমুখি হলে পালাতেন না।'\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Where 'Abdullah says he is able to do more, the Arabic has a narrator, Mis'ar, supply the word he meant: quwwa, strength, the word the commentators use to explain al-ayd. So a man with strength to spare is sent to Dawud (AS), who also, the answer adds, would not flee from the enemy; al-Qurtubi and Ibn Kathir mention that under this verse too. The link through the word quwwa is ours, not theirs.",
            "bn": "আবদুল্লাহ (রাঃ) যেখানে আরও বেশি পারার কথা বলেন, আরবিতে সেখানে মিসআর নামের এক বর্ণনাকারী তাঁর বোঝাতে চাওয়া শব্দটি বসিয়ে দেন: কুওয়াহ, শক্তি। আল-আইদ বোঝাতে তাফসীরকারেরা ঠিক এই শব্দটিই ব্যবহার করেন। যাঁর হাতে বাড়তি শক্তি আছে, তাঁকে পাঠানো হলো দাঊদ (আঃ)-এর পথে। জবাবে আরও আছে, দাঊদ শত্রুর সামনে থেকে পালাতেন না। এ আয়াতের আলোচনায় কুরতুবী ও ইবন কাসীরও কথাটি আনেন। তবে কুওয়াহ শব্দ ধরে যোগসূত্রটা আমাদের, তাঁদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Harder Than Fasting Every Day",
          "bn": "রোজ রোজা রাখার চেয়েও কঠিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi calls this fast on alternate days the hardest and the best. Ma'arif al-Qur'an explains the hardness. Someone who fasts all the time grows used to it, and after a while it is no longer so hard; with a day left out in between, the difficulty continues. Its second reason is about other people: whoever fasts this way can join worship to what he owes himself, his family and those he knows.",
            "bn": "এক দিন রোজা রেখে পরের দিন না রাখা, কুরতুবীর কথায় এটাই সবচেয়ে কঠিন আর সবচেয়ে উত্তম রোজা। কঠিন কেন, মাআরিফুল কুরআন তা বুঝিয়ে বলে। যে সারাক্ষণ রোজা রাখে, সে অভ্যস্ত হয়ে যায়; কিছুদিন পর তা আর অত কঠিন লাগে না। মাঝে এক দিন করে বাদ গেলে কষ্টটা থেকেই যায়। দ্বিতীয় কারণটা অন্য মানুষদের নিয়ে। এভাবে যে রোজা রাখে, সে ইবাদতের সঙ্গে নিজের হক, পরিবারের হক আর চেনা মানুষদের হকও আদায় করতে পারে।"
          },
          {
            "en": "So, as we read it, the strength in view is not the strength of doing the most. In a neighbouring narration, al-Bukhari (3418), 'Abdullah (RA) says he can do more even than this, and the Prophet ﷺ tells him there is nothing better. In the one quoted above, the first offer was only three days a month, and the reason was the wear of going without rest.",
            "bn": "তাই আমরা যেমন বুঝি, এখানে যে শক্তির কথা, তা সবচেয়ে বেশি করার শক্তি নয়। বুখারীর পাশের একটি বর্ণনায় (৩৪১৮) আবদুল্লাহ (রাঃ) বলেন, তিনি এর চেয়েও বেশি পারেন। নবী ﷺ জানিয়ে দেন, এর চেয়ে উত্তম কিছু নেই। উপরের হাদীসে প্রথমে বলা হয়েছিল মাসে মাত্র তিনটি রোজার কথা, আর কারণ ছিল বিশ্রামহীন চলার ক্লান্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Praise in Awwab",
          "bn": "আওয়াব শব্দে লুকোনো প্রশংসা"
        },
        "p": [
          {
            "en": "The verse ends, innahu awwab. At-Tabari explains that Dawud (AS) kept turning back to what pleases Allah, away from what He dislikes; the Arabs say aba of a man who comes back to his family, an image the reflection on 17:25 follows. Ibn Kathir: he turned to Allah in all his affairs. As-Sa'di fills the turning with love and devotion, fear and hope, and much pleading. Qatada says obedient and much in prayer; as-Suddi, glorifying Allah, and Ibn Jubayr the same, calling it a word of Abyssinian speech.",
            "bn": "আয়াত শেষ হয় ইন্নাহূ আওয়াব দিয়ে। তাবারী বলেন, আল্লাহ যা অপছন্দ করেন তা থেকে দূরে সরে দাঊদ (আঃ) বারবার ফিরতেন তাঁর সন্তুষ্টির দিকে। কেউ পরিবারের কাছে ফিরে এলে আরবরা বলে 'আবা'; ছবিটা বিস্তারিত আছে ১৭:২৫ আয়াতের আলোচনায়। ইবন কাসীর বলেন, সব ব্যাপারেই তিনি আল্লাহর দিকে ফিরতেন। সা'দী সেই ফেরাকে ভরে দেন ভালোবাসা ও ইবাদত, ভয় ও আশা, আর অনেক কাকুতি-মিনতি দিয়ে। কাতাদা বলেন, অনুগত আর অনেক নামাজ আদায়কারী। সুদ্দী বলেন, তাসবীহ পাঠকারী। ইবন জুবাইরও তা-ই বলেন, তাঁর মতে শব্দটি হাবশার ভাষার।"
          },
          {
            "en": "Ad-Dahhak, in al-Qurtubi, and the Muyassar gloss the word as tawwab, much given to repentance; the Muyassar adds, often returning to what pleases Allah. This is praise, and no commentary read here ties a story to it. Al-Qurtubi sets beside it the Prophet's ﷺ own seeking of forgiveness a hundred times a day; the reflection on 40:55 has Muslim's wording. The surah says innahu awwab again of Sulayman (AS) in 38:30 and Ayyub (AS) in 38:44, right after calling each an excellent servant. Al-Qurtubi concludes that Dawud, returning to Allah's obedience and pleasure in every matter, is worthy of being followed.",
            "bn": "কুরতুবীর বর্ণনায় দাহহাক, আর মুয়াসসারও, শব্দটির অর্থ বলেন তাওয়াব, যিনি অনেক তওবা করেন। মুয়াসসার যোগ করে, যা আল্লাহকে সন্তুষ্ট করে বারবার তার দিকে ফেরা। এটি প্রশংসা, আর এখানে পড়া কোনো তাফসীর এর সঙ্গে কোনো ঘটনা জুড়ে দেয় না। কুরতুবী পাশে রাখেন নবী ﷺ-এর নিজের আমল, দিনে এক শ বার ইস্তিগফার; মুসলিমের ভাষ্যটি আছে ৪০:৫৫ আয়াতের আলোচনায়। এ সূরা ইন্নাহূ আওয়াব আবার বলে ৩৮:৩০ আয়াতে সুলাইমান (আঃ)-কে আর ৩৮:৪৪ আয়াতে আইয়ুব (আঃ)-কে, দুজনকেই চমৎকার বান্দা বলার ঠিক পরে। কুরতুবীর শেষ কথা: দাঊদ সব ব্যাপারে আল্লাহর আনুগত্য ও সন্তুষ্টির দিকে ফিরতেন, তাই তিনি অনুসরণ করার যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Sentence Keeps Replaying",
          "bn": "একটা কথাই যখন মাথায় ঘোরে"
        },
        "p": [
          {
            "en": "Most of us know the evening when someone's words will not leave the mind. The verse offers two movements for it. The first is to bear it without letting it choose what we do next; as-Sa'di's point helps, that such words do not damage what is true. The second is to change whom we are thinking about: to put the speaker down for a while and remember a servant of Allah who stayed at his worship.",
            "bn": "কারও বলা কথা মন থেকে সরছে না, এমন সন্ধ্যা আমাদের প্রায় সবারই চেনা। আয়াতটি তার জন্য দুটি পদক্ষেপ দেয়। প্রথমটি সবর: কথাটা সয়ে নেওয়া, কিন্তু আমরা এরপর কী করব তা সেই কথার হাতে ছেড়ে না দেওয়া। সা'দীর কথাটা এখানে কাজে লাগে, এমন কথায় সত্যের কোনো ক্ষতি হয় না। দ্বিতীয়টি হলো কার কথা ভাবছি তা বদলে ফেলা। যে বলেছে তাকে কিছুক্ষণের জন্য সরিয়ে রেখে মনে করা আল্লাহর এমন এক বান্দাকে, যিনি নিজের ইবাদতে অটল ছিলেন।"
          },
          {
            "en": "Then ask what your own strength is for, whether it is health, learning, a position or a steady temper. Choose one act of worship small enough to keep for months, as three days a month were offered before anything harder, and leave room in it for sleep and for the people who have a claim on you. When you miss it, come back; the last word of the verse is about returning. None of this has to wait for the talk to stop.",
            "bn": "তারপর নিজেকে জিজ্ঞেস করুন, আপনার শক্তিটা কীসের জন্য। হতে পারে তা স্বাস্থ্য, ইলম, পদ কিংবা ঠান্ডা মেজাজ। এমন একটি ইবাদত বেছে নিন, যা মাসের পর মাস ধরে রাখা যায়; কঠিন কিছুর আগে তো মাসে তিনটি রোজার কথাই বলা হয়েছিল। তাতে ঘুমের জায়গা রাখুন, যাদের হক আপনার উপর আছে তাদের জায়গাও রাখুন। কোনো দিন ছুটে গেলে ফিরে আসুন; আয়াতের শেষ শব্দটাই তো ফিরে আসার। লোকের কথা কবে থামবে, এসবের কোনোটিই সেই অপেক্ষায় বসে থাকে না।"
          }
        ]
      }
    ]
  },
  "38:18": {
    "sections": [
      {
        "h": {
          "en": "Remember Our Servant Dawud",
          "bn": "আমার বান্দা দাঊদকে স্মরণ"
        },
        "p": [
          {
            "en": "The verse arrives as part of a command. In 38:16 the deniers mock, asking that their share of punishment be hastened before the Day of Account. In 38:17 the Prophet ﷺ is told: be patient over what they say, and remember Our servant Dawud, the possessor of strength; he was one who kept turning back. Then comes the first thing said about that servant, in seven Arabic words: inna sakhkharna al-jibala ma'ahu yusabbihna bil-'ashiyyi wal-ishraq, Indeed, We subjected the mountains with him, glorifying in the late afternoon and after sunrise.",
            "bn": "আয়াতটি এসেছে একটি আদেশের অংশ হয়ে। ৩৮:১৬ আয়াতে অস্বীকারকারীরা ঠাট্টা করে বলে, হিসাবের দিনের আগেই আমাদের পাওনা শাস্তি তাড়াতাড়ি দিয়ে দিন। ৩৮:১৭ আয়াতে নবী ﷺ-কে বলা হয়: ওরা যা বলে তাতে সবর করুন, আর আমার বান্দা দাঊদকে স্মরণ করুন। তিনি ছিলেন শক্তির অধিকারী, বারবার আল্লাহর দিকে ফিরে আসা মানুষ। এরপর সেই বান্দা সম্পর্কে প্রথম কথাটি আসে সাতটি আরবি শব্দে: ইন্না সাখখারনাল জিবালা মাআহু ইউসাব্বিহনা বিল-আশিয়্যি ওয়াল-ইশরাক। অর্থাৎ, আমি পর্বতমালাকে তাঁর সঙ্গে অধীন করে দিয়েছিলাম, তারা পড়ন্ত বেলায় আর সূর্য ওঠার পর তাসবীহ পড়ত।"
          },
          {
            "en": "As-Sa'di reads the link between the two verses directly: it was from the intensity of Dawud's turning to his Lord and his worship that God subjected the mountains with him, glorifying with the praise of their Lord. Al-Qurtubi notes the grammar: yusabbihna stands as a circumstantial clause, so the mountains were subjected in the very state of glorifying. He adds that God is here naming what He gave Dawud (AS) as proof and miracle. At-Tabari keeps to the plain sense, with Qatadah: the mountains glorified with Dawud whenever he glorified, late and early.",
            "bn": "দুই আয়াতের যোগসূত্রটা সা'দী সরাসরি ধরিয়ে দেন। দাঊদ রবের দিকে এত গভীরভাবে ফিরতেন আর এত ইবাদত করতেন, তারই ফলে আল্লাহ পাহাড়গুলোকে তাঁর সঙ্গে অধীন করে দেন। পাহাড়েরা তাঁর সঙ্গে নিজেদের রবের প্রশংসাসহ তাসবীহ পড়ত। কুরতুবী ব্যাকরণের দিকটা দেখান। ইউসাব্বিহনা এখানে অবস্থাবাচক বাক্য, মানে পাহাড়কে অধীন করা হয়েছিল তাসবীহরত অবস্থাতেই। তিনি আরও বলেন, আল্লাহ এখানে দাঊদ (আঃ)-কে দেওয়া প্রমাণ ও মুজিযার কথা উল্লেখ করছেন। তাবারী কাতাদার সূত্রে সরল অর্থেই থাকেন: দাঊদ যখনই তাসবীহ পড়তেন, সকাল-বিকাল পাহাড়ও তাঁর সঙ্গে তাসবীহ পড়ত।"
          },
          {
            "en": "Some of this ground is already covered. The article on 21:79, where the same subjection is told with the birds, sets out as-Sa'di on Dawud's voice, Ibn Kathir on the Zabur he chanted, and Ma'arif al-Qur'an on the miracle. Ibn Kathir here cites 34:10, O mountains, echo with him, and al-Baghawi cites 21:79. This article stays with what 38:18 adds: the nature of the glorifying, and the two times the verse names.",
            "bn": "এর কিছু কথা আগেই বলা হয়ে গেছে। ২১:৭৯ আয়াতে একই অধীনতার কথা এসেছে পাখিসহ। সেখানকার প্রবন্ধে আছে দাঊদের কণ্ঠ নিয়ে সা'দীর কথা, তাঁর যাবূর পাঠ নিয়ে ইবন কাসীরের কথা, আর মুজিযা নিয়ে মাআরিফুল কুরআনের ব্যাখ্যা। ইবন কাসীর এখানে ৩৪:১০ আয়াত উদ্ধৃত করেন: হে পর্বতমালা, তাঁর সঙ্গে তাসবীহ পড়ো। বাগাভী উদ্ধৃত করেন ২১:৭৯ আয়াত। এ প্রবন্ধে থাকবে শুধু ৩৮:১৮ আয়াতের নতুন কথাটুকু: তাসবীহের ধরন, আর আয়াতে উল্লেখ করা দুটি সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech, Echo, or Pointing Sign",
          "bn": "কথা, প্রতিধ্বনি, না ইঙ্গিত"
        },
        "p": [
          {
            "en": "What was the mountains' glorifying? Al-Qurtubi gathers the answers, and they do not agree. Muqatil says that whenever Dawud remembered God, the mountains remembered with him, and that Dawud understood their glorifying. Ibn Abbas, in al-Qurtubi's report, takes yusabbihna to mean they prayed. Al-Qurtubi adds a condition worth keeping: this is only a miracle if people saw it and recognised it. On these readings the mountains truly glorified, in a way Dawud (AS) could follow.",
            "bn": "পাহাড়ের তাসবীহ আসলে কী ছিল? কুরতুবী উত্তরগুলো এক জায়গায় জড়ো করেন, আর সেগুলো এক রকম নয়। মুকাতিল বলেন, দাঊদ যখনই আল্লাহর জিকির করতেন, পাহাড়ও তাঁর সঙ্গে জিকির করত, আর দাঊদ পাহাড়ের তাসবীহ বুঝতেন। কুরতুবীর বর্ণনায় ইবন আব্বাস ইউসাব্বিহনা শব্দের অর্থ করেন: তারা সালাত আদায় করত। কুরতুবী এর সঙ্গে একটা শর্ত জুড়ে দেন, যা মনে রাখার মতো: মানুষ দেখলে আর চিনতে পারলে তবেই এটা মুজিযা। এসব ব্যাখ্যা অনুযায়ী পাহাড় সত্যিই তাসবীহ পড়ত, আর দাঊদ (আঃ) তা বুঝতে পারতেন।"
          },
          {
            "en": "Two other readings in the same passage take tasbih differently. Muhammad ibn Ishaq says Dawud was given such beauty of voice that it rang out finely in the mountains, while the birds listened to it and sounded along with him; that, he says, is the glorifying of the mountains and the birds. A second view, introduced only with it is said, holds that God subjected the mountains to travel with him, and that this was their glorifying, because they point to God being far above any likeness to created things.",
            "bn": "একই আলোচনায় আরও দুটি ব্যাখ্যা তাসবীহকে অন্যভাবে বোঝে। মুহাম্মাদ ইবন ইসহাক বলেন, দাঊদকে এমন সুন্দর কণ্ঠ দেওয়া হয়েছিল যে পাহাড়ে তার মধুর প্রতিধ্বনি উঠত। পাখিরা কান পেতে সেই সৌন্দর্য শুনত আর তাঁর সঙ্গে সুর মেলাত। তাঁর মতে এটাই পাহাড় আর পাখির তাসবীহ। দ্বিতীয় মতটি কুরতুবী আনেন শুধু 'বলা হয়' বলে। এ মতে আল্লাহ পাহাড়গুলোকে তাঁর সঙ্গে চলার জন্য অধীন করে দিয়েছিলেন, আর সেটাই ছিল তাদের তাসবীহ। কারণ পাহাড় নিজেই ইঙ্গিত করে যে আল্লাহ সৃষ্টির সব সাদৃশ্য থেকে পবিত্র।"
          },
          {
            "en": "Al-Qurtubi then states his own position. Referring to his discussion at 17:44, there is nothing but glorifies His praise, but you do not understand their glorifying, he calls it a glorifying of speech on the soundest of the views. Ibn Kathir describes the lofty mountains answering Dawud, repeating after him and glorifying in his train, without sorting the readings. Ibn Ishaq's echo and the unnamed view's pointing sign stand on the other side. Both sides accept what the verse itself states: We subjected.",
            "bn": "এরপর কুরতুবী নিজের মত জানান। ১৭:৪৪ আয়াতে বলা হয়েছে: এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ পড়ে না, কিন্তু তোমরা তাদের তাসবীহ বোঝো না। সেখানকার আলোচনার দিকে ইঙ্গিত করে তিনি বলেন, সবচেয়ে সঠিক মত অনুযায়ী এটা মুখের কথায় তাসবীহ। ইবন কাসীর বর্ণনা করেন, সুউচ্চ পাহাড়গুলো দাঊদের ডাকে সাড়া দিত, তাঁর সঙ্গে সুর ফেরাত আর তাঁর পেছনে পেছনে তাসবীহ পড়ত। তবে মতগুলোর মধ্যে তিনি বাছাই করেন না। বিপরীত দিকে আছে ইবন ইসহাকের প্রতিধ্বনির ব্যাখ্যা আর নামহীন মতটির ইঙ্গিতের ব্যাখ্যা। আয়াত নিজে যা বলে, তা দুই পক্ষই মানে: আমি অধীন করে দিয়েছিলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Birds That Would Not Fly On",
          "bn": "যে পাখি আর উড়ে যেত না"
        },
        "p": [
          {
            "en": "The birds belong to the next verse, 38:19, wa-t-tayra mahshuratan, and the birds, gathered. Two of the commentaries consulted here read the verses as one scene and describe them already. Ibn Kathir says the birds glorified with Dawud's glorifying and repeated with his repeating: a bird flying past, hearing him chant the Zabur, could not go on, but halted in the air and glorified with him. The English abridgement, reaching 38:19, glosses gathered as hovering in the air. Al-Muyassar puts it as a second subjection: the birds were made gathered with him, glorifying and obeying, following his lead.",
            "bn": "পাখির কথা আসলে পরের আয়াতে, ৩৮:১৯: ওয়াত-তায়রা মাহশূরাহ, আর পাখিরাও, সমবেত অবস্থায়। এখানে আনা তাফসীরগুলোর মধ্যে দুটি দুই আয়াতকে একটি দৃশ্য হিসেবে পড়ে আর পাখির কথা আগেই বলে দেয়। ইবন কাসীর বলেন, পাখিরা দাঊদের তাসবীহর সঙ্গে তাসবীহ পড়ত, তাঁর সুরের সঙ্গে সুর ফেরাত। উড়ে যেতে যেতে কোনো পাখি তাঁর যাবূর পাঠ শুনলে আর এগোতে পারত না, শূন্যে থেমে তাঁর সঙ্গে তাসবীহ পড়ত। এর ইংরেজি সংক্ষেপ ৩৮:১৯ আয়াতে পৌঁছে সমবেত শব্দের অর্থ করে: শূন্যে ভেসে থাকা অবস্থায়। মুয়াসসার একে দেখে দ্বিতীয় অধীনতা হিসেবে। পাখিদেরও তাঁর সঙ্গে জড়ো করে দেওয়া হয়েছিল, তারা তাসবীহ পড়ত আর তাঁকে অনুসরণ করে আনুগত্য করত।"
          },
          {
            "en": "Ibn Ishaq's account, in al-Qurtubi, keeps the birds but changes the cause: they listened to the beauty of Dawud's voice and sounded along with him, so that the voice is what draws them. At-Tabari, as-Sa'di and al-Baghawi, in what each says on 38:18, do not discuss the birds at all. So the halted, hovering birds are Ibn Kathir's and the Muyassar's picture, and the listening birds are Ibn Ishaq's.",
            "bn": "কুরতুবীর বর্ণনায় ইবন ইসহাকও পাখিদের রাখেন, তবে কারণটা বদলে দেন। দাঊদের কণ্ঠের সৌন্দর্য শুনে পাখিরা কান পাতত আর তাঁর সঙ্গে সুর মেলাত। তাঁর বর্ণনায় কণ্ঠই তাদের টেনে আনে। ৩৮:১৮ আয়াতে তাবারী, সা'দী আর বাগাভী পাখি নিয়ে কিছুই বলেন না। তাই শূন্যে থেমে ভেসে থাকা পাখির ছবিটা ইবন কাসীর আর মুয়াসসারের। আর কান পেতে শোনা পাখির ছবিটা ইবন ইসহাকের।"
          }
        ]
      },
      {
        "h": {
          "en": "Late Afternoon, Then Full Light",
          "bn": "পড়ন্ত বেলা, তারপর পূর্ণ আলো"
        },
        "p": [
          {
            "en": "The verse closes on two times, bil-'ashiyyi wal-ishraq. At-Tabari defines them: al-'ashiyy runs from the time of 'Asr until night, and al-ishraq is in the morning, at the forenoon hour. He adds Ibn Zayd, for whom it is when the sun has risen and grown bright. Al-Qurtubi draws the distinction out of the verb: sharaqat is said when the sun rises, ashraqat when it shines. Al-ishraq is therefore the whitening of the sun after its rising, not the moment it first appears.",
            "bn": "আয়াতটি শেষ হয় দুটি সময়ের নামে: বিল-আশিয়্যি ওয়াল-ইশরাক। তাবারী দুটির সংজ্ঞা দেন। আল-আশিয়্যু আসরের সময় থেকে রাত পর্যন্ত, আর আল-ইশরাক সকালে, দুহার সময়ে। সঙ্গে আনেন ইবন যায়দের কথা: সূর্য উঠে যখন উজ্জ্বল হয়ে যায়। কুরতুবী ক্রিয়াপদ থেকে পার্থক্যটা বের করেন। সূর্য উঠলে আরবরা বলে শারাকাত, আর আলো ছড়ালে বলে আশরাকাত। তাই আল-ইশরাক মানে সূর্য ওঠার পর তার সাদা হয়ে ওঠা, প্রথম দেখা দেওয়ার মুহূর্তটি নয়।"
          },
          {
            "en": "The others say it more briefly. Al-Baghawi gives al-Kalbi's morning and evening, and defines al-ishraq as the sun rising until its light is complete. As-Sa'di and al-Muyassar say the beginning of the day and its end; Ibn Kathir says at sunrise and at the close of the day. Al-Qurtubi adds that Dawud (AS) used to glorify after his prayer at sunrise and at sunset. Ma'arif al-Qur'an stretches al-'ashiyy wider, from after Zuhr up to the next morning, so where the late hour begins differs: at-Tabari says 'Asr, Ma'arif says after Zuhr.",
            "bn": "অন্যরা আরও সংক্ষেপে বলেন। বাগাভী কালবীর কথা আনেন: সকাল আর সন্ধ্যা। আল-ইশরাকের অর্থ করেন সূর্য ওঠা থেকে তার আলো পূর্ণ হওয়া পর্যন্ত। সা'দী আর মুয়াসসার বলেন দিনের শুরু আর দিনের শেষ। ইবন কাসীর বলেন সূর্যোদয়ের সময় আর দিনের শেষভাগে। কুরতুবী যোগ করেন, দাঊদ (আঃ) সূর্য ওঠার সময় আর ডোবার সময় সালাতের পর তাসবীহ পড়তেন। মাআরিফুল কুরআন আল-আশিয়্যুকে আরও বিস্তৃত করে, যোহরের পর থেকে পরদিন সকাল পর্যন্ত। তাই পড়ন্ত বেলা কোথা থেকে শুরু, তাতে মতভেদ আছে। তাবারীর মতে আসর থেকে, মাআরিফের মতে যোহরের পর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Abbas Finds a Prayer",
          "bn": "ইবন আব্বাস খুঁজে পেলেন এক সালাত"
        },
        "p": [
          {
            "en": "The word al-ishraq led a Companion to a prayer. At-Tabari reports, with Ibn Kathir after him, that Ibn Abbas (RA) heard Umm Hani's account of the Prophet ﷺ praying the duha, eight rak'ahs, on the day Makkah was conquered, and said: I had thought this hour had a prayer; God says, glorifying in the late afternoon and after sunrise. In a second chain, Abdullah ibn al-Harith ibn Nawfal says Ibn Abbas did not pray the duha, so he took him to Umm Hani to hear it from her.",
            "bn": "আল-ইশরাক শব্দ থেকেই একজন সাহাবী একটি সালাতের খোঁজ পেয়েছিলেন। তাবারী বর্ণনা করেন, আর ইবন কাসীরও তাঁর সূত্রে আনেন: ইবন আব্বাস (রাঃ) উম্মু হানীর বর্ণনা শুনলেন যে মক্কা বিজয়ের দিন নবী ﷺ দুহার ৮ রাকআত সালাত পড়েছিলেন। তখন তিনি বললেন, আমার ধারণা ছিল এই সময়ের একটা সালাত আছে। আল্লাহ তো বলেন: পড়ন্ত বেলায় আর সূর্য ওঠার পর তারা তাসবীহ পড়ত। আরেক সনদে আবদুল্লাহ ইবনুল হারিস ইবন নাওফাল বলেন, ইবন আব্বাস দুহা পড়তেন না। তাই তিনি তাঁকে উম্মু হানীর কাছে নিয়ে গেলেন, যাতে তাঁর মুখ থেকেই শোনেন।"
          },
          {
            "en": "She told it in detail: the Prophet ﷺ came into her house on the day of the conquest, had water poured into a bowl and a cloth held up between them, bathed, sprinkled a corner of the house, and prayed eight rak'ahs of the duha, their standing, bowing, prostration and sitting all alike. Ibn Abbas went out saying: I have read what lies between the two boards and never knew the duha prayer until now. He recited the verse, and afterwards called it the prayer of al-ishraq.",
            "bn": "উম্মু হানী পুরো ঘটনা বললেন। বিজয়ের দিন নবী ﷺ তাঁর ঘরে এলেন। একটা পাত্রে পানি ঢালতে আর তাঁদের মাঝে একটা কাপড় টাঙাতে বললেন, তারপর গোসল করলেন। ঘরের এক কোণে পানি ছিটিয়ে দুহার ৮ রাকআত সালাত পড়লেন। তার কিয়াম, রুকু, সিজদা আর বসা সবই ছিল সমান। ইবন আব্বাস বেরিয়ে এসে বলছিলেন, দুই মলাটের মাঝে যা আছে সব পড়েছি, অথচ দুহার সালাত আজকের আগে চিনিনি। তারপর আয়াতটি তিলাওয়াত করলেন, আর এরপর থেকে একে ইশরাকের সালাত বলতেন।"
          },
          {
            "en": "Al-Qurtubi, through Ikrimah, has Ibn Abbas say something sat in his mind about the duha until he found it in the Qur'an, and he began to pray it. Al-Baghawi says plainly that Ibn Abbas explained al-ishraq as the duha prayer. A fuller version, in which the Prophet ﷺ himself tells Umm Hani, this is the prayer of al-ishraq, comes in al-Baghawi through his own chain and in al-Qurtubi only as it is reported. Neither grades it, so it is not leaned on here. The link from verse to prayer is Ibn Abbas's reading.",
            "bn": "কুরতুবী ইকরিমার সূত্রে আনেন, ইবন আব্বাস বলেছিলেন, দুহা নিয়ে আমার মনে খটকা ছিল, শেষে কুরআনেই তা পেলাম। এরপর তিনি দুহা পড়তে শুরু করেন। বাগাভী সোজাসুজি বলেন, ইবন আব্বাস আল-ইশরাকের ব্যাখ্যা করেছেন দুহার সালাত দিয়ে। আরেকটি বর্ণনায় নবী ﷺ নিজেই উম্মু হানীকে বলেন: এটা ইশরাকের সালাত। বাগাভী তা আনেন নিজের সনদে, কুরতুবী আনেন শুধু 'বর্ণিত আছে' বলে। দুজনের কেউই এর মান উল্লেখ করেননি, তাই এখানে এর ওপর ভর দেওয়া হচ্ছে না। আয়াত আর সালাতের মধ্যে যোগসূত্রটা ইবন আব্বাসের নিজের বুঝ।"
          }
        ]
      },
      {
        "h": {
          "en": "Umm Hani and the Penitent",
          "bn": "উম্মু হানী ও আওয়াবীন"
        },
        "p": [
          {
            "en": "The core of Umm Hani's report is in Sahih al-Bukhari (1176), from Abd al-Rahman ibn Abi Layla: \"Only Um Hani narrated to me that she had seen the Prophet (ﷺ) offering the Duha prayer. She said, 'On the day of the conquest of Mecca, the Prophet (ﷺ) entered my house, took a bath and offered eight rak'at (of Duha prayers). I had never seen the Prophet (ﷺ) offering such a light prayer but he performed bowing and prostrations perfectly.'\" The wording does not mention the verse; the tie is Ibn Abbas's.",
            "bn": "উম্মু হানীর বর্ণনার মূল অংশ আছে সহীহ বুখারীতে (১১৭৬), আবদুর রহমান ইবন আবী লায়লার সূত্রে: \"উম্মু হানী ছাড়া আর কেউ আমাদের বলেননি যে তিনি নবী ﷺ-কে দুহার সালাত পড়তে দেখেছেন। তিনি বলেন, মক্কা বিজয়ের দিন নবী ﷺ আমার ঘরে এলেন, গোসল করলেন আর ৮ রাকআত (দুহার) সালাত পড়লেন। এর চেয়ে হালকা সালাত তাঁকে কখনো পড়তে দেখিনি, তবে রুকু আর সিজদা তিনি পূর্ণভাবে আদায় করছিলেন।\" এ বর্ণনায় আয়াতের উল্লেখ নেই। আয়াতের সঙ্গে যোগটা ইবন আব্বাসের।"
          },
          {
            "en": "Al-Qurtubi, discussing the duha under this verse, brings a narration from Sahih Muslim (748), from Zayd ibn Arqam: \"Zaid b. Arqam, on seeing some people praying in the forenoon, said: They well know that prayer at another time than this is more excellent, for Allah's Messenger (ﷺ) said: The prayer of those who are penitent is observed when your weaned camels feel the heat of the sun.\" The penitent are al-awwabin, from the same root as awwab, the word 38:17 uses for Dawud.",
            "bn": "এই আয়াতের আলোচনায় দুহা প্রসঙ্গে কুরতুবী সহীহ মুসলিম (৭৪৮) থেকে যায়দ ইবন আরকামের বর্ণনা আনেন: \"যায়দ ইবন আরকাম কিছু লোককে দুহার সময় সালাত পড়তে দেখে বললেন, তারা ভালো করেই জানে যে এই সময়ের চেয়ে অন্য সময়ে সালাত উত্তম। কারণ রাসূলুল্লাহ ﷺ বলেছেন: আওয়াবীনের সালাত তখন, যখন উটের দুধ-ছাড়ানো বাচ্চারা রোদের তাপে পা পোড়ায়।\" আওয়াবীন মানে বারবার আল্লাহর দিকে ফিরে আসা মানুষেরা। শব্দটি এসেছে আওয়াব শব্দের ধাতু থেকেই। ৩৮:১৭ আয়াতে দাঊদের পরিচয় দিতে এই আওয়াব শব্দটিই এসেছে।"
          },
          {
            "en": "Al-Qurtubi draws the timing out of it. The duha is a recommended voluntary prayer, not to be prayed until the sun has whitened and risen clear, just as 'Asr is not delayed until the sun yellows. Citing Ibn al-'Arabi, he places the young camels' heat in the middle stretch between sunrise and noon, and warns that whoever rushes it earlier for the sake of work prays in a forbidden time. Both narrations stand in the two Sahihs as collected. Neither speaks of mountains or of Dawud (AS).",
            "bn": "কুরতুবী এ থেকে সময়ের হিসাব বের করেন। দুহা মুস্তাহাব নফল সালাত। সূর্য সাদা হয়ে পরিষ্কারভাবে ওপরে না ওঠা পর্যন্ত তা পড়া উচিত নয়, যেমন সূর্য হলুদ হয়ে গেলে আসর পড়া হয় না। ইবনুল আরাবীর কথা টেনে তিনি বলেন, উটের বাচ্চার পা পোড়ানোর সময়টা সূর্যোদয় আর দুপুরের মাঝামাঝি। তিনি সতর্ক করেন, কাজের তাড়ায় যে আগেভাগে পড়ে নেয়, সে নিষিদ্ধ সময়ে পড়ে। দুটি বর্ণনাই দুই সহীহ গ্রন্থে সংকলিত। কোনোটিতেই পাহাড় বা দাঊদ (আঃ)-এর কথা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise That Keeps Company",
          "bn": "সঙ্গী নিয়ে জিকির"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an asks a sharp question: the verse presents the mountains' glorifying as a blessing particular to Dawud (AS), so what did it give him? Its first answer is that it revealed a miracle at his hands. It then reports Maulana Thanavi's finer answer: the glorifying of the mountains and birds created in Dawud a special taste for the remembrance of God, the kind that gives initiative, courage and verve in worship. Remembrance done together, Thanavi adds, has another gain: its blessing reflects from each participant onto the others.",
            "bn": "মাআরিফুল কুরআন একটা সূক্ষ্ম প্রশ্ন তোলে। আয়াত পাহাড়ের তাসবীহকে দাঊদ (আঃ)-এর জন্য বিশেষ নিয়ামত হিসেবে দেখায়। তাহলে এতে তিনি কী পেলেন? প্রথম উত্তর, এর মাধ্যমে তাঁর হাতে মুজিযা প্রকাশ পেল। এরপর মাআরিফ মাওলানা থানভীর আরও সূক্ষ্ম উত্তর আনে। পাহাড় আর পাখির তাসবীহ দাঊদের মনে আল্লাহর জিকিরের এক বিশেষ স্বাদ তৈরি করেছিল। এমন স্বাদ ইবাদতে উদ্যম, সাহস আর প্রাণ এনে দেয়। থানভী আরও বলেন, সম্মিলিত জিকিরের আরেকটা লাভ আছে। এর বরকত একজনের থেকে আরেকজনের ওপর প্রতিফলিত হয়।"
          },
          {
            "en": "Thanavi goes one step further, and Ma'arif marks it as his. He describes a method of remembrance known among the Sufis, in which the one remembering imagines the whole universe remembering God with him, and he says its basis is deduced from this verse. That is a teacher's inference for spiritual training, reported from his Masa'il al-Suluk, not something the verse states. What the verse states is the company: a servant glorifying, and creation glorifying alongside him, by God's subjecting.",
            "bn": "থানভী আরও এক ধাপ এগোন, আর মাআরিফ স্পষ্ট করে দেয় যে কথাটা তাঁর। তিনি সূফিদের মধ্যে প্রচলিত জিকিরের এক পদ্ধতির কথা বলেন। জিকিরকারী কল্পনা করেন যে গোটা বিশ্বজগৎ তাঁর সঙ্গে আল্লাহর জিকির করছে। থানভীর মতে এ পদ্ধতির ভিত্তি এই আয়াত থেকেই নেওয়া। তবে এটা আত্মশুদ্ধির তালিমের জন্য একজন শিক্ষকের নিজস্ব উপলব্ধি, তাঁর মাসাইলুস সুলূক গ্রন্থ থেকে নেওয়া। আয়াত নিজে এ কথা বলে না। আয়াত বলে শুধু সঙ্গের কথা: একজন বান্দা তাসবীহ পড়ছেন, আর আল্লাহর অধীন করে দেওয়ায় সৃষ্টিও তাঁর পাশে তাসবীহ পড়ছে।"
          },
          {
            "en": "Set beside 38:17, the company has a further edge. The Prophet ﷺ is hearing mockery and is told to be patient and to remember Dawud, a servant remembered for what answered his praise, not for what people said of him; as-Sa'di ties the gift to the intensity of his turning and his worship. The verse does not promise the reader mountains. It shows that praise kept at its hours, by a servant who keeps returning, is less lonely than it feels on a hard day.",
            "bn": "৩৮:১৭ আয়াতের পাশে রাখলে এই সঙ্গের আরেকটা মানে খোলে। নবী ﷺ ঠাট্টা শুনছেন, আর তাঁকে বলা হচ্ছে সবর করতে আর দাঊদকে স্মরণ করতে। দাঊদকে মনে রাখা হয় তাঁর তাসবীহের জবাব দেওয়া পাহাড়ের জন্য, লোকে তাঁকে কী বলত তার জন্য নয়। সা'দীর মতে এই দানের কারণ রবের দিকে তাঁর গভীরভাবে ফিরে আসা আর তাঁর ইবাদত। আয়াত পাঠককে পাহাড়ের প্রতিশ্রুতি দেয় না। দেখায় এটুকু: যে বান্দা বারবার ফিরে আসে আর নির্দিষ্ট সময়ে প্রশংসা ধরে রাখে, কঠিন দিনে তার জিকির যতটা নিঃসঙ্গ মনে হয়, ততটা নিঃসঙ্গ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Hours Worth Keeping",
          "bn": "যে দুটি সময় ধরে রাখার মতো"
        },
        "p": [
          {
            "en": "The verse names hours, and the commentators read them into a believer's day. Al-Qurtubi has Dawud (AS) glorifying after his prayer at sunrise and at sunset; Ibn Abbas finds in al-ishraq the duha. Ma'arif al-Qur'an notes that scholars allow any even number of rak'ahs from two to twelve, that keeping a fixed routine is better, and that four is better still, since four was the Prophet's ﷺ usual practice. The late afternoon and the brightening morning can become a reader's two appointments with glorifying.",
            "bn": "আয়াতটি সময়ের নাম নেয়, আর তাফসীরকারেরা সেই সময়গুলোকে মুমিনের দিনের ভেতরে বসিয়ে দেন। কুরতুবীর বর্ণনায় দাঊদ (আঃ) সূর্য ওঠার সময় আর ডোবার সময় সালাতের পর তাসবীহ পড়তেন। ইবন আব্বাস আল-ইশরাকের মধ্যে খুঁজে পান দুহা। মাআরিফুল কুরআন জানায়, আলেমদের মতে ২ থেকে ১২ পর্যন্ত যেকোনো জোড় সংখ্যায় রাকআত পড়া যায়। তবে একটা নির্দিষ্ট নিয়ম ধরে রাখা ভালো, আর ৪ রাকআত হলে আরও ভালো, কারণ নবী ﷺ সাধারণত ৪ রাকআত পড়তেন। পড়ন্ত বেলা আর আলো ছড়ানো সকাল তাই পাঠকের জন্যও তাসবীহর দুটি বাঁধা সময় হয়ে উঠতে পারে।"
          },
          {
            "en": "Whether the mountains glorified in words Dawud understood, or by an echo of his voice, or by pointing to their Maker, the commentators differ, and the difference is left standing. None of them disputes the verb God uses of Himself, We subjected. The reader is not asked to hear the hills, but to do what the Prophet ﷺ was told in 38:17: be patient with what people say and remember Dawud, whose remembrance points to two hours worth keeping.",
            "bn": "পাহাড় কি এমন কথায় তাসবীহ পড়ত যা দাঊদ বুঝতেন, নাকি তাঁর কণ্ঠের প্রতিধ্বনিতে, নাকি নিজের স্রষ্টার দিকে ইঙ্গিত করে? এ নিয়ে তাফসীরকারদের মতভেদ আছে, আর সেই মতভেদ এখানে যেমন আছে তেমনই রাখা হলো। তবে আল্লাহ নিজের সম্পর্কে যে ক্রিয়া ব্যবহার করেছেন, আমি অধীন করে দিয়েছিলাম, তা নিয়ে কারও আপত্তি নেই। পাঠককে পাহাড়ের আওয়াজ শুনতে বলা হচ্ছে না। বলা হচ্ছে ৩৮:১৭ আয়াতে নবী ﷺ-কে যা বলা হয়েছিল, তা-ই করতে: লোকে যা বলে তাতে সবর করুন আর দাঊদকে স্মরণ করুন। সেই স্মরণই দেখিয়ে দেয় ধরে রাখার মতো দুটি সময়।"
          }
        ]
      }
    ]
  },
  "38:20": {
    "sections": [
      {
        "h": {
          "en": "Two Favours in Six Words",
          "bn": "ছয় শব্দে দুই অনুগ্রহ"
        },
        "p": [
          {
            "en": "Wa-shadadna mulkahu wa-ataynahu al-hikmata wa-fasla al-khitab: and We made his kingdom firm, and gave him wisdom and decisive speech. Six Arabic words close the list of what Allah gave Dawud (AS) in this passage. In 38:17 the Prophet ﷺ was told to be patient over what the deniers said and to remember Dawud, a servant of strength who kept turning back to his Lord; 38:18 and 38:19 set the mountains and the birds glorifying with him. This verse turns from that worship to his rule.",
            "bn": "ওয়া শাদাদনা মুলকাহু ওয়া আতাইনাহুল হিকমাতা ওয়া ফাসলাল খিতাব: আমি তাঁর রাজত্ব মজবুত করেছিলাম, আর তাঁকে দিয়েছিলাম হিকমাত ও ফয়সালাকারী কথা। এই অংশে দাঊদ (আঃ)-কে আল্লাহ যা যা দিয়েছেন, তার তালিকা শেষ হয় এই ছয়টি আরবি শব্দে। ৩৮:১৭ আয়াতে নবী ﷺ-কে বলা হয়েছিল, অস্বীকারকারীদের কথায় সবর করুন আর দাঊদকে স্মরণ করুন। তিনি ছিলেন শক্তিমান বান্দা, বারবার রবের দিকে ফিরে আসতেন। ৩৮:১৮ ও ৩৮:১৯ আয়াতে পাহাড় আর পাখিরা তাঁর সঙ্গে তাসবীহ পড়ে। এবার আয়াতটি ইবাদত থেকে চোখ ফেরায় তাঁর শাসনের দিকে।"
          },
          {
            "en": "As-Sa'di reads the verse as two favours. First Allah mentions His favour on Dawud through a great kingdom, then His favour through knowledge. The two verbs carry the division: shadadna, We made firm, for the kingdom; ataynahu, We gave him, for wisdom and fasl al-khitab. The gift of judging is not left in the abstract. The very next verses, 38:21 to 38:24, bring two litigants over the wall of his prayer chamber asking for a ruling. That scene has its own article and is only pointed to here.",
            "bn": "সা'দী আয়াতটিকে দুই অনুগ্রহ হিসেবে পড়েন। আগে আল্লাহ উল্লেখ করেন বিশাল রাজত্ব দিয়ে দাঊদের প্রতি অনুগ্রহের কথা, তারপর ইলম দিয়ে অনুগ্রহের কথা। দুটি ক্রিয়াপদেই ভাগটা ধরা আছে। শাদাদনা, মজবুত করেছিলাম: রাজত্বের জন্য। আতাইনাহু, দিয়েছিলাম: হিকমাত আর ফাসলুল খিতাবের জন্য। বিচারের এই যোগ্যতা শুধু তত্ত্বে থেকে যায়নি। ঠিক পরের আয়াতগুলোতে, ৩৮:২১ থেকে ৩৮:২৪ পর্যন্ত, দুই বিবদমান পক্ষ ইবাদতখানার দেয়াল টপকে এসে রায় চায়। সে দৃশ্য নিয়ে আলাদা প্রবন্ধ আছে, এখানে শুধু তার দিকে ইশারা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Held His Rule Firm",
          "bn": "রাজত্ব মজবুত হলো কীসে"
        },
        "p": [
          {
            "en": "Shadda means to bind tight or to make strong. Al-Qurtubi glosses the verb as We strengthened it until it stood firm, then lists three readings, each under 'it was said': by awe, with fear of him cast into hearts; by a large army; and by divine support and victory. He records that the last is the choice of Ibn al-'Arabi, and gives the reason in a line: a great army gathered round someone who is not granted victory and help is of no use.",
            "bn": "শাদ্দা মানে শক্ত করে বাঁধা, মজবুত করা। কুরতুবী ক্রিয়াটির অর্থ করেন: আমি তা শক্তিশালী করলাম, যতক্ষণ না তা স্থির হয়ে দাঁড়াল। তারপর 'বলা হয়েছে' বলে তিনটি মত আনেন। এক, প্রভাব আর ভীতি দিয়ে, মানুষের অন্তরে তাঁর ভয় ঢেলে দিয়ে। দুই, বিপুল সৈন্যবাহিনী দিয়ে। তিন, আল্লাহর সাহায্য আর বিজয় দিয়ে। কুরতুবী জানান, শেষ মতটি ইবনুল আরাবীর পছন্দ। কারণটাও তিনি এক লাইনে দেন: যাকে বিজয় ও সাহায্য দেওয়া হয়নি, তার চারপাশে বিরাট বাহিনী জমা হলেও কোনো কাজে আসে না।"
          },
          {
            "en": "The others place the strength in different things. Al-Baghawi says: We strengthened it with guards and soldiers. As-Sa'di says Allah strengthened it by the means He gave him, and by many men and much equipment. The Muyassar names awe, strength and victory together. Ibn Kathir reads it as a complete kingdom with all that kings need, and relays from Mujahid, through Ibn Abi Najih, that Dawud was the most powerful in authority of all the people of this world.",
            "bn": "অন্যরা এই শক্তির উৎস খোঁজেন ভিন্ন ভিন্ন জায়গায়। বাগাভী বলেন: প্রহরী আর সৈন্য দিয়ে আমি তা মজবুত করেছিলাম। সা'দীর মতে আল্লাহ তা মজবুত করেছেন তাঁকে দেওয়া নানা উপায়-উপকরণ দিয়ে, আর বিপুল লোকবল ও সাজসরঞ্জাম দিয়ে। মুয়াসসার একসঙ্গে তিনটির নাম করে: প্রভাব, শক্তি আর বিজয়। ইবন কাসীর একে পড়েন পূর্ণাঙ্গ রাজত্ব হিসেবে, রাজাদের যা কিছু দরকার তার সবসহ। ইবন আবী নাজীহের সূত্রে তিনি মুজাহিদের কথা আনেন: দুনিয়ার সব মানুষের মধ্যে দাঊদ ক্ষমতায় ছিলেন সবচেয়ে প্রবল।"
          },
          {
            "en": "Several commentators also relay reports of how many guards watched over him: 4,000 each day and night in as-Suddi's report, and thirty-three, thirty-six or forty thousand a night from others. The figures do not agree, none is traced to the Prophet ﷺ, and the verse names no number. They belong with the reports about earlier peoples, and nothing here is built on them. What the verse states is enough: the firmness of his rule was Allah's doing, not his own.",
            "bn": "কয়েকজন তাফসীরকার কতজন প্রহরী তাঁকে পাহারা দিত, সে বিষয়েও বর্ণনা আনেন। সুদ্দীর বর্ণনায় প্রতিদিন-রাতে ৪,০০০। অন্যদের বর্ণনায় প্রতি রাতে তেত্রিশ, ছত্রিশ বা চল্লিশ হাজার। সংখ্যাগুলো মেলে না, কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায় না, আর আয়াতে কোনো সংখ্যার উল্লেখ নেই। এগুলো আগের জাতিগুলো সম্পর্কে প্রচলিত বর্ণনার দলে পড়ে, এখানে এর উপর কিছুই দাঁড় করানো হয়নি। আয়াত যা বলে তা-ই যথেষ্ট: তাঁর শাসনের দৃঢ়তা আল্লাহরই কাজ, তাঁর নিজের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Will Not Narrow It",
          "bn": "তাবারী অর্থ সংকুচিত করেন না"
        },
        "p": [
          {
            "en": "At-Tabari sets out the disagreement as a disagreement. Some said the kingdom was strengthened with troops and men, and he cites as-Suddi's report of the guards. Others said it was strengthened by the awe people came to feel for Dawud (AS) because of a judgement he gave. For the second view he relays a long narration through 'Ikrimah from Ibn 'Abbas about a dispute among the Israelites over cattle, in which the claimant had no proof. Ibn Kathir and al-Baghawi carry it too. None of the three grades it, and it is not retold here.",
            "bn": "তাবারী মতভেদটাকে মতভেদ হিসেবেই সাজান। কেউ বলেছেন, রাজত্ব মজবুত হয়েছিল সৈন্য আর লোকজন দিয়ে। এর পক্ষে তিনি সুদ্দীর প্রহরী-সংক্রান্ত বর্ণনা আনেন। অন্যরা বলেছেন, মজবুত হয়েছিল দাঊদ (আঃ)-এর প্রতি মানুষের মনে জন্মানো সমীহ দিয়ে, যার উৎস ছিল তাঁর দেওয়া একটি রায়। দ্বিতীয় মতের পক্ষে তিনি ইকরিমার সূত্রে ইবন আব্বাস থেকে লম্বা একটি বর্ণনা আনেন: বনী ইসরাঈলের মধ্যে গরু নিয়ে এক বিবাদ, যেখানে দাবিদারের হাতে কোনো প্রমাণ ছিল না। ইবন কাসীর ও বাগাভীও এটি এনেছেন। তিনজনের কেউই এর মান উল্লেখ করেননি, আর এখানে কাহিনিটি বলা হলো না।"
          },
          {
            "en": "Then at-Tabari gives his own judgement. Allah has told us that He made the kingdom firm, and has not limited that to men and soldiers without awe, or to awe without soldiers. It may have been some of these or all of them, and no report that must be accepted restricts the word. So he will not prefer any account over the word of Allah itself. It is a model of restraint: where the text is wide and no sound report narrows it, the commentator leaves it wide.",
            "bn": "তারপর তাবারী নিজের রায় দেন। আল্লাহ জানিয়েছেন যে তিনি রাজত্ব মজবুত করেছেন। সমীহ বাদ দিয়ে শুধু সৈন্য, কিংবা সৈন্য বাদ দিয়ে শুধু সমীহ, এভাবে তিনি তা সীমিত করেননি। এর কয়েকটি দিয়ে হতে পারে, সবগুলো দিয়েও হতে পারে। মেনে নিতেই হবে এমন কোনো বর্ণনা শব্দটিকে এক অর্থে বেঁধে দেয়নি। তাই আল্লাহর নিজের কথার উপরে তিনি কোনো ভাষ্যকে স্থান দেন না। সংযমের এ এক নমুনা। আয়াত যেখানে প্রশস্ত আর সহীহ বর্ণনা তাকে সংকুচিত করেনি, তাফসীরকার সেখানে তাকে প্রশস্তই রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wisdom: Prophethood or Insight",
          "bn": "হিকমাত: নবুওয়াত, নাকি অন্তর্দৃষ্টি"
        },
        "p": [
          {
            "en": "Wa-ataynahu al-hikmah: and We gave him wisdom. At-Tabari records two views here and settles neither, saying he has explained the word elsewhere. As-Suddi said it means prophethood; Qatadah said the sunnah, the right way of practice. Ibn Kathir relays Qatadah differently, as the Book of Allah and following what is in it. Al-Qurtubi adds Abu al-'Aliyah, for whom it is knowledge of the Book of Allah, and Shurayh, for whom it is knowledge and understanding of the law.",
            "bn": "ওয়া আতাইনাহুল হিকমাহ: আর আমি তাঁকে হিকমাত দিয়েছিলাম। তাবারী এখানে দুটি মত আনেন, কোনোটিকে বেছে নেন না। বলেন, শব্দটির অর্থ তিনি অন্য জায়গায় বুঝিয়ে দিয়েছেন। সুদ্দী বলেছেন, এর অর্থ নবুওয়াত। কাতাদা বলেছেন সুন্নাহ, মানে আমলের সঠিক পথ। ইবন কাসীর কাতাদার কথাটা আনেন অন্যভাবে: আল্লাহর কিতাব আর তাতে যা আছে তার অনুসরণ। কুরতুবী আরও দুটি মত যোগ করেন। আবুল আলিয়ার মতে এটি আল্লাহর কিতাবের ইলম, আর শুরাইহের মতে ইলম ও ফিকহ।"
          },
          {
            "en": "Mujahid is reported with several glosses. In Ibn Kathir he says understanding, reason and sharpness of mind; on other occasions, wisdom with justice, and being right. Al-Qurtubi gives his gloss as justice. Al-Baghawi joins two meanings, prophethood and hitting the mark in affairs, and as-Sa'di likewise says prophethood and great knowledge. The Muyassar says prophethood. Ma'arif al-Qur'an takes the plain sense first, reason, insight and vision, and notes that some elders said prophethood. One word, filled from two sides: the office given, and the understanding that serves it.",
            "bn": "মুজাহিদ থেকে একাধিক ব্যাখ্যা এসেছে। ইবন কাসীরের বর্ণনায় তিনি বলেন: বুঝ, বিবেক আর তীক্ষ্ণ বুদ্ধি। অন্য সময় বলেছেন হিকমাত ও ন্যায়, আবার বলেছেন সঠিকতা। কুরতুবী তাঁর ব্যাখ্যা দেন ন্যায় হিসেবে। বাগাভী দুটি অর্থ জোড়া দেন: নবুওয়াত, আর কাজকর্মে ঠিক জায়গায় পৌঁছানো। সা'দীও তেমনই বলেন: নবুওয়াত আর বিশাল ইলম। মুয়াসসার বলে নবুওয়াত। মাআরিফুল কুরআন প্রথমে সহজ অর্থটা নেয়, বুদ্ধি, অন্তর্দৃষ্টি আর দূরদৃষ্টি। তারপর জানায়, কোনো কোনো পূর্বসূরি একে নবুওয়াত বলেছেন। শব্দ একটিই, ভরাট হয় দুই দিক থেকে: দেওয়া দায়িত্ব, আর সে দায়িত্ব পালনের বুঝ।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech That Cuts a Quarrel",
          "bn": "যে কথায় বিবাদ কাটে"
        },
        "p": [
          {
            "en": "Fasl al-khitab is the phrase the commentators linger over. At-Tabari takes it apart: fasl is cutting, and khitab is address, one person speaking to another. Every reading that follows is a way of bringing talk to its end. The first group takes it as knowledge of judging. At-Tabari relays from Ibn 'Abbas that Dawud (AS) was given understanding; from Mujahid, hitting the right judgement and understanding it; from as-Suddi, knowledge of judging; and from Abu 'Abd ar-Rahman, simply judging.",
            "bn": "ফাসলুল খিতাব, এই শব্দবন্ধেই তাফসীরকারেরা সবচেয়ে বেশি থামেন। তাবারী একে ভেঙে দেখান। ফাসল মানে কেটে দেওয়া, আর খিতাব মানে সম্বোধন, একজনের সঙ্গে আরেকজনের কথা বলা। পরের সব ব্যাখ্যাই আসলে কথাকে তার শেষ মাথায় পৌঁছে দেওয়ার কোনো না কোনো উপায়। প্রথম দলটি একে বিচারের ইলম ধরে। তাবারী ইবন আব্বাস থেকে আনেন: তাঁকে বুঝ দেওয়া হয়েছিল। মুজাহিদ থেকে: সঠিক রায়ে পৌঁছানো আর তা বোঝা। সুদ্দী থেকে: বিচারের ইলম। আর আবু আব্দুর রহমান থেকে, এক শব্দে: বিচার।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, spells out the scene: the disputes people brought to him, settled with understanding of speech, correct judgement and proofs. Al-Baghawi and al-Qurtubi add Ibn Mas'ud, al-Hasan, al-Kalbi and Muqatil to this group. A second line, from Ibn 'Abbas in al-Baghawi and al-Qurtubi, reads it as clarity of speech. Al-Qurtubi records two more under 'it was said': the statement that divides truth from falsehood, and concision, putting much meaning into few words.",
            "bn": "তাবারীর বর্ণনায় ইবন যাইদ দৃশ্যটা খুলে বলেন। মানুষ যেসব বিবাদ নিয়ে তাঁর কাছে আসত, সেগুলো তিনি মিটিয়ে দিতেন কথার বুঝ, সঠিক রায় আর প্রমাণ দিয়ে। বাগাভী ও কুরতুবী এই দলে যোগ করেন ইবন মাসঊদ, হাসান, কালবী ও মুকাতিলকে। দ্বিতীয় ধারাটি এসেছে ইবন আব্বাস থেকে, বাগাভী ও কুরতুবীর বর্ণনায়: কথার স্পষ্টতা। কুরতুবী 'বলা হয়েছে' বলে আরও দুটি মত আনেন। এক, এমন বক্তব্য যা হক আর বাতিলকে আলাদা করে দেয়। দুই, সংক্ষেপ, অর্থাৎ অল্প শব্দে অনেক অর্থ ধরে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof From the One Who Claims",
          "bn": "প্রমাণ আনবে দাবিদার"
        },
        "p": [
          {
            "en": "The most specific reading ties the phrase to a rule of procedure. Al-Baghawi and al-Qurtubi relay from 'Ali ibn Abi Talib (RA): it is that proof is on the claimant and the oath on the one who denies. Al-Baghawi gives the reason in the same line: by it the litigants' talk is cut off and settled. At-Tabari relays the same from Shurayh through several chains, as two witnesses or an oath, and from ash-Sha'bi and Qatadah. Al-Baghawi adds Ubayy ibn Ka'b, Mujahid and 'Ata'.",
            "bn": "সবচেয়ে নির্দিষ্ট ব্যাখ্যাটি শব্দবন্ধকে বিচারের একটি নিয়মের সঙ্গে বেঁধে দেয়। বাগাভী ও কুরতুবী আলী ইবন আবী তালিব (রাঃ) থেকে আনেন: প্রমাণ দাবিদারের উপর, আর কসম অস্বীকারকারীর উপর। বাগাভী একই লাইনে কারণটাও বলেন: এ নিয়মেই বিবদমান দুই পক্ষের কথা কাটা পড়ে, মীমাংসা হয়ে যায়। তাবারী একই কথা শুরাইহ থেকে কয়েকটি সূত্রে আনেন, দুজন সাক্ষী অথবা কসম। শা'বী আর কাতাদা থেকেও আনেন। বাগাভী এর সঙ্গে উবাই ইবন কা'ব, মুজাহিদ ও আতার নাম যোগ করেন।"
          },
          {
            "en": "Ibn Kathir relays Qatadah's fuller statement: two witnesses required of the claimant, or the oath of the person claimed against, is the fasl al-khitab by which the prophets and messengers judged, and it is the judging of this ummah until the Day of Resurrection. Al-Qurtubi finds the readings close in meaning, and says that 'Ali's statement gathers them, since judging turns on it. The reading he leaves outside is Abu Musa's, which comes below.",
            "bn": "ইবন কাসীর কাতাদার পূর্ণ বক্তব্যটি আনেন। দাবিদারকে দুজন সাক্ষী হাজির করতে হবে, নইলে যার বিরুদ্ধে দাবি সে কসম করবে: এটাই সেই ফাসলুল খিতাব, যা দিয়ে নবী-রাসূলেরা বিচার করেছেন। আর কিয়ামত পর্যন্ত এটাই এই উম্মতের বিচারের ধারা। কুরতুবীর মতে এসব ব্যাখ্যার অর্থ কাছাকাছি, আর আলী (রাঃ)-এর কথাটি সবগুলোকে এক জায়গায় ধরে রাখে, কারণ বিচারের পুরো কাজ এর উপরই ঘোরে। বাইরে থাকে শুধু আবু মূসার মত, যার কথা সামনে আসছে।"
          },
          {
            "en": "A general narration, which none of the commentators fetched here attaches to this verse, states the second half of the rule. In Sahih Muslim 1711, Ibn 'Abbas reported the Messenger of Allah ﷺ as saying: \"If the people were given according to their claims, they would claim the lives of persons and their properties, but the oath must be taken by the defendant.\" Set beside 'Ali's statement, the rule is complete. A bare claim moves nothing: the one who claims brings proof, and the one who denies answers on oath.",
            "bn": "একটি সাধারণ হাদীস নিয়মটির দ্বিতীয় অংশ মুখে বলে দেয়, যদিও এখানে পড়া কোনো তাফসীরকার একে এ আয়াতের সঙ্গে জোড়েননি। সহীহ মুসলিম ১৭১১-তে ইবন আব্বাস (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"মানুষকে যদি শুধু তাদের দাবির ভিত্তিতে দিয়ে দেওয়া হতো, তবে লোকেরা অন্যদের জান ও মাল দাবি করে বসত। কিন্তু কসম তার উপর, যার বিরুদ্ধে দাবি করা হয়েছে।\" আলী (রাঃ)-এর কথার পাশে রাখলে নিয়মটা পূর্ণ হয়। শুধু দাবিতে কিছুই নড়ে না। দাবিদার প্রমাণ আনবে, আর অস্বীকারকারী জবাব দেবে কসম করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Amma Ba'd Began",
          "bn": "আম্মা বা'দ-এর সূচনা"
        },
        "p": [
          {
            "en": "A different reading takes khitab as a speech or sermon. At-Tabari relays from ash-Sha'bi that fasl al-khitab is a man's saying amma ba'd, 'as for what follows'. Ibn Kathir relays, through Ibn Abi Hatim with its chain, a statement of Abu Musa al-Ash'ari (RA): the first to say amma ba'd was Dawud (AS), and that is fasl al-khitab. Al-Baghawi, reporting ash-Sha'bi, describes the usage: it is what a person says after praising Allah, when he wants to move on to other speech.",
            "bn": "আরেকটি ব্যাখ্যা খিতাবকে ধরে ভাষণ বা খুতবা হিসেবে। তাবারী শা'বী থেকে আনেন: ফাসলুল খিতাব হলো মানুষের আম্মা বা'দ বলা, যার মানে 'অতঃপর'। ইবন কাসীর ইবন আবী হাতিমের সূত্রে, সনদসহ, আবু মূসা আশআরী (রাঃ)-এর একটি উক্তি আনেন: সর্বপ্রথম আম্মা বা'দ বলেছিলেন দাঊদ (আঃ), আর সেটাই ফাসলুল খিতাব। বাগাভী শা'বীর বর্ণনায় ব্যবহারটা বুঝিয়ে দেন। আল্লাহর হামদ ও প্রশংসার পর কেউ যখন অন্য কথায় যেতে চায়, তখন সে এটা বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an reports the same: Dawud (AS) was a great orator and the first to say amma ba'd after praise and salah in his sermons. Al-Qurtubi adds a careful caveat. Even if it is sound that Dawud said it, he did not say it in Arabic in this arrangement, but in his own language. The phrase marks a seam in a speech: the opening praise is finished, and the matter itself begins. A speaker who knows where that seam lies does not wander.",
            "bn": "মাআরিফুল কুরআনও একই কথা জানায়। দাঊদ (আঃ) ছিলেন বড় বক্তা, আর ধর্মীয় ভাষণে হামদ ও সালাতের পর তিনিই প্রথম আম্মা বা'দ বলতে শুরু করেন। কুরতুবী এখানে সাবধানী একটি কথা যোগ করেন। দাঊদ কথাটা বলেছিলেন, এটা সহীহ হলেও তিনি তা এই আরবি গঠনে বলেননি, বলেছিলেন নিজের ভাষায়। শব্দটা ভাষণের একটা জোড় চিনিয়ে দেয়। শুরুর প্রশংসা শেষ, এবার আসল কথা। জোড়টা কোথায়, যে বক্তা তা জানেন, তিনি এদিক-ওদিক ঘুরে বেড়ান না।"
          },
          {
            "en": "Ibn al-'Arabi, in al-Qurtubi, is cool towards the reading that takes the phrase as concision. That gift, he says, belongs to the Arabs rather than to others, and to Muhammad ﷺ above the Arabs, as the Prophet ﷺ made clear in speaking of jawami' al-kalim. Sahih Muslim 523 records it as the first of six things in which he was given superiority over the other prophets: words that are concise yet comprehensive in meaning.",
            "bn": "যাঁরা শব্দবন্ধকে সংক্ষেপ অর্থে নিয়েছেন, কুরতুবীর বর্ণনায় ইবনুল আরাবী তাঁদের মতে খুব একটা সায় দেন না। তাঁর কথায়, এ গুণ অন্যদের চেয়ে আরবদের, আর আরবদের চেয়েও বেশি মুহাম্মাদ ﷺ-এর। জাওয়ামিউল কালিমের কথা বলে নবী ﷺ নিজেই তা স্পষ্ট করেছেন। সহীহ মুসলিম ৫২৩ একে সেই ছয়টি বিষয়ের প্রথমটি হিসেবে রেখেছে, যেগুলোতে তাঁকে অন্য নবীদের উপর শ্রেষ্ঠত্ব দেওয়া হয়েছে: এমন কথা, যা শব্দে সংক্ষিপ্ত অথচ অর্থে ব্যাপক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Phrase Kept as Wide",
          "bn": "শব্দবন্ধটা প্রশস্তই থাক"
        },
        "p": [
          {
            "en": "At-Tabari closes with his own weighing. Fasl is cutting and khitab is address. A judge cuts the address between two parties with a correct ruling; he cuts it too by requiring proof of the claimant and an oath of the one who denies; and a speaker cuts his own address with amma ba'd between one matter and the next. All of this fits the outward words. Nothing in the verse points to one of them, and no confirmed report from the Prophet ﷺ settles it.",
            "bn": "শেষে তাবারী নিজের বিচার দেন। ফাসল মানে কাটা, খিতাব মানে সম্বোধন। বিচারক সঠিক রায় দিয়ে দুই পক্ষের কথা কেটে দেন। দাবিদারের কাছে প্রমাণ আর অস্বীকারকারীর কাছে কসম চেয়েও তিনি কথা কাটেন। আর বক্তা এক প্রসঙ্গ শেষ করে আরেক প্রসঙ্গে যাওয়ার সময় আম্মা বা'দ বলে নিজের ভাষণ কাটেন। আয়াতের বাহ্যিক শব্দে এর সবই খাটে। আয়াতে কোনো একটির দিকে ইঙ্গিত নেই, আর নবী ﷺ থেকে প্রমাণিত কোনো বর্ণনাও বিষয়টি নির্দিষ্ট করে দেয়নি।"
          },
          {
            "en": "So, at-Tabari says, the statement should be kept general, as Allah kept it: Dawud (AS) was given fasl al-khitab in judging, in conversation and in sermons. Ibn Kathir arrives at the same place through Mujahid's wording, decisiveness in speech and in judgement, which he says covers all of it, is what is meant, and is what Ibn Jarir chose. The Muyassar's single line agrees. Ma'arif al-Qur'an says the words leave ample room for both meanings, oratory and judging, and that both are meant.",
            "bn": "তাই তাবারী বলেন, আল্লাহ কথাটা যেমন ব্যাপক রেখেছেন, তেমনই ব্যাপক রাখা উচিত। দাঊদ (আঃ)-কে ফাসলুল খিতাব দেওয়া হয়েছিল বিচারে, কথোপকথনে আর ভাষণে। ইবন কাসীরও একই জায়গায় পৌঁছান মুজাহিদের কথা ধরে: কথায় আর বিচারে মীমাংসার যোগ্যতা। তিনি বলেন, এতে সব মতই ঢুকে যায়, এটাই উদ্দেশ্য, আর ইবন জারীর এটাই বেছে নিয়েছেন। মুয়াসসারের এক লাইনও এর সঙ্গে মেলে। মাআরিফুল কুরআন বলে, কুরআনের শব্দে বাগ্মিতা আর বিচার, দুই অর্থেরই যথেষ্ট জায়গা আছে, আর দুটোই উদ্দেশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Judging, a Knowledge of Its Own",
          "bn": "বিচার, আলাদা এক ইলম"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a point from Ibn al-'Arabi that sharpens the gift. Knowledge of judging, he says, is a kind of knowledge on its own, distinct from knowing the rulings and the lawful and unlawful. A man may see clearly the rulings on acts and know what is halal and haram, and still be unable to settle a case. He illustrates it with a report of 'Ali (RA) deciding a tangled case in Yemen, and a story of Abu Hanifah finding six faults in one verdict. Both come as 'it is narrated', without grading, and are not retold here.",
            "bn": "কুরতুবী ইবনুল আরাবীর একটি কথা আনেন, যাতে এই দানটা আরও স্পষ্ট হয়। তাঁর মতে বিচারের ইলম নিজেই এক স্বতন্ত্র বিদ্যা। বিধান জানা আর হালাল-হারাম চেনা থেকে এটা আলাদা। কেউ কাজকর্মের বিধান ভালো বোঝে, হালাল-হারাম জানে, তবু একটা মামলার নিষ্পত্তি করতে পারে না, এমন হয়। উদাহরণ হিসেবে তিনি আনেন ইয়েমেনে আলী (রাঃ)-এর একটি জটিল মামলা মীমাংসার বর্ণনা, আর আবু হানীফা এক রায়ে ছয়টি ভুল ধরেছিলেন, এমন একটি কাহিনি। দুটোই এসেছে 'বর্ণিত আছে' বলে, মানের উল্লেখ ছাড়া। এখানে সেগুলো বলা হলো না।"
          },
          {
            "en": "The verse hands the reader an order to keep. Strength came first, then the understanding to use it, and the scene in 38:21 to 38:24 tests that understanding at once; 38:26 later puts the duty into words, judge between people with truth. Few readers will rule a kingdom, but many settle quarrels between children, colleagues or neighbours. The rule the commentators drew from this verse travels to that small seat: ask the one who claims for proof, let the one who denies answer, and speak so that the matter ends.",
            "bn": "আয়াতটি পাঠকের হাতে একটা ক্রম তুলে দেয়। আগে শক্তি, তারপর সে শক্তি ব্যবহারের বুঝ। আর ৩৮:২১ থেকে ৩৮:২৪ আয়াতের দৃশ্যে সেই বুঝের পরীক্ষা হয় সঙ্গে সঙ্গেই। পরে ৩৮:২৬ আয়াত দায়িত্বটা স্পষ্ট ভাষায় বলে দেয়: মানুষের মধ্যে হক দিয়ে বিচার করুন। খুব কম পাঠকই রাজ্য চালাবেন, কিন্তু অনেকেই সন্তান, সহকর্মী বা প্রতিবেশীদের ঝগড়া মেটান। তাফসীরকারেরা এ আয়াত থেকে যে নিয়ম টেনেছেন, তা সেই ছোট আসনেও খাটে। দাবিদারের কাছে প্রমাণ চান, অস্বীকারকারীকে জবাব দিতে দিন, আর এমনভাবে কথা বলুন যাতে বিষয়টা মিটে যায়।"
          }
        ]
      }
    ]
  },
  "38:22": {
    "sections": [
      {
        "h": {
          "en": "Two Whens, One Entrance",
          "bn": "দুই 'যখন', এক প্রবেশ"
        },
        "p": [
          {
            "en": "Idh dakhalu 'ala Dawuda: when they entered upon Dawud (AS). The verse runs to 23 Arabic words and completes the sentence that 38:21 opened with the news of the litigants who climbed over into the mihrab. It holds the entry, the alarm, the reassurance and the request; the case itself follows in 38:23 and the verdict in 38:24. Across the two verses the word idh, when, appears twice, and the commentators pause to ask why a single scene needs two of them.",
            "bn": "ইয দাখালূ আলা দাঊদ: যখন তারা দাঊদ (আঃ)-এর কাছে প্রবেশ করল। আরবিতে আয়াতটি ২৩ শব্দের। ৩৮:২১ আয়াত যে বাক্য শুরু করেছিল প্রাচীর টপকে মিহরাবে নামা বিবাদীদের খবর দিয়ে, এ আয়াত সেটি শেষ করে। এখানে আছে প্রবেশ, ভয়, আশ্বাস আর আবেদন। মামলার বিবরণ আসে ৩৮:২৩ আয়াতে, রায় ৩৮:২৪ আয়াতে। দুই আয়াত মিলিয়ে 'ইয' মানে 'যখন' শব্দটি এসেছে দুবার। একটি দৃশ্যের জন্য দুটি 'যখন' কেন লাগল, মুফাসসিরগণ সেখানে থেমে প্রশ্নটা তোলেন।"
          },
          {
            "en": "At-Tabari reports one grammarian's answer. The two may mean the same thing, as when you say, I struck you when you came in on me, when you dared, so that the coming in is itself the daring. Or one of them may carry the sense of lamma, which ties two events in order, as in I gave to him when he asked, where the asking comes first. Al-Qurtubi gives a plainer reason, that there are two actions, names al-Farra' for the lamma reading, and adds a view that the second idh, with what follows it, explains the first.",
            "bn": "তাবারী একজন আরবি ব্যাকরণবিদের জবাব উল্লেখ করেন। দুটির অর্থ একই হতে পারে। যেমন কেউ বলে: তাকে মেরেছি যখন সে আমার কাছে ঢুকল, যখন সে দুঃসাহস দেখাল। এখানে ঢোকাটাই দুঃসাহস। আবার একটিকে 'লাম্মা' অর্থে নেওয়া যায়, যা দুটি ঘটনাকে আগে-পরে বাঁধে। যেমন: সে চাইলে আমি তাকে দিলাম, এখানে চাওয়াটা আগে। কুরতুবী সহজ কারণ দেন: কাজ দুটি, তাই 'ইয'ও দুটি। লাম্মা-ব্যাখ্যাটি তিনি ফাররার নামে উল্লেখ করেন। আরেকটি মতও তিনি আনেন: দ্বিতীয় 'ইয' তার পরের অংশসহ প্রথমটিকে ব্যাখ্যা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Over the Wall, Not the Door",
          "bn": "দরজা দিয়ে নয়, দেয়াল টপকে"
        },
        "p": [
          {
            "en": "Fa-fazi'a minhum: and he was alarmed by them. At-Tabari raises the obvious question, why fear two people who had only come with a dispute, and answers that they came in on him by a way other than the door that served as the entrance, and entering like that startled him. He adds, as something said, that they came by night, outside the time when he sat to hear people's cases. As-Sa'di likewise says they did not come in through a door, so when they appeared that way he was alarmed and afraid.",
            "bn": "ফাফাযিআ মিনহুম: আর তিনি তাদের দেখে ভয় পেয়ে গেলেন। তাবারী স্বাভাবিক প্রশ্নটাই তোলেন: দুজন লোক তো শুধু একটা বিবাদ নিয়ে এসেছিল, তাদের দেখে ভয় কেন? তাঁর জবাব, তারা ঢুকেছিল প্রবেশের জন্য রাখা দরজা দিয়ে নয়, অন্য পথে। এভাবে ঢোকাটাই তাঁকে চমকে দিয়েছিল। 'বলা হয়' বলে তিনি আরও আনেন যে তারা এসেছিল রাতে, মানুষের মামলা শোনার নির্ধারিত সময়ের বাইরে। সা'দীও বলেন, তারা দরজা দিয়ে ঢোকেনি। তাই ওভাবে সামনে আসতেই তিনি চমকে উঠলেন, ভয় পেলেন।"
          },
          {
            "en": "Al-Baghawi says they burst in on him in his mihrab without his permission, and that he asked them, what brought you in to me? Ibn Kathir explains the alarm from the place. Dawud (AS) was in his mihrab, the noblest part of his house, and had ordered that no one come in that day; he was aware of nothing until two figures had climbed over into it. Al-Qurtubi gathers the reasons into one list: night, outside the hours for litigants; no permission; and the wall in place of the door.",
            "bn": "বাগাভী বলেন, তারা অনুমতি ছাড়াই তাঁর মিহরাবে হুড়মুড় করে ঢুকে পড়েছিল, আর তিনি জিজ্ঞেস করেছিলেন: কী তোমাদের আমার কাছে ঢোকাল? ইবন কাসীর ভয়ের কারণ খোঁজেন জায়গাটার মধ্যে। দাঊদ (আঃ) ছিলেন তাঁর মিহরাবে, ঘরের সবচেয়ে সম্মানিত অংশে। সেদিন কেউ যেন না ঢোকে, এমন হুকুমও দিয়ে রেখেছিলেন। হঠাৎ দেখেন দুজন লোক দেয়াল টপকে ভেতরে এসে গেছে। কুরতুবী কারণগুলো একটি তালিকায় জড়ো করেন: রাত, বিবাদীদের আসার সময়ের বাইরে; অনুমতি ছাড়া; আর দরজার বদলে দেয়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Prophet Feels Fear",
          "bn": "নবীর মনেও যখন ভয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks the question directly. Dawud (AS) was a prophet; prophethood had strengthened him, revelation had settled his heart, he trusted the rank Allah had given him, and he was of the utmost courage. Why, then, was he alarmed? His answer is that this was the way of the prophets before him: they did not feel safe from being killed or harmed, and it was these that he feared. He points to Musa and Harun (AS), who said, we fear that he may hasten against us or transgress (20:45), and to Allah's reply, do not fear (20:46).",
            "bn": "কুরতুবী প্রশ্নটা সরাসরি করেন। দাঊদ (আঃ) ছিলেন নবী। নবুওয়াত তাঁকে শক্ত করেছিল, ওহি তাঁর মনকে স্থির করেছিল, আল্লাহর দেওয়া মর্যাদার উপর তাঁর ভরসা ছিল, আর সাহসে তিনি ছিলেন সবার উপরে। তবু ভয় পেলেন কেন? কুরতুবীর জবাব: তাঁর আগের নবীদের পথও এই ছিল। নিহত হওয়া বা কষ্ট পাওয়া থেকে তাঁরা নিজেদের নিরাপদ ভাবতেন না। দাঊদ (আঃ)-এর ভয়ও ছিল এসবেরই। তিনি দেখান মূসা ও হারূন (আঃ)-এর কথা: আমরা ভয় করি, সে আমাদের উপর চড়াও হবে বা সীমা ছাড়াবে (২০:৪৫)। আর আল্লাহর জবাব: তোমরা ভয় করো না (২০:৪৬)।"
          },
          {
            "en": "He adds the messengers' words to Lut (AS), do not fear (29:33), and notes that the two who came to Dawud said the same. Ma'arif al-Qur'an then meets an objection from 33:39, which praises those who fear none but Allah. Following al-Raghib al-Isfahani's al-Mufradat, it separates khawf, fear of being hurt by what causes pain, from khashya, the awe one feels before someone great and majestic. Prophets hold khashya for no one but Allah, it says, while natural fear of harm does not conflict with their rank; what is wrong is letting fear take over and abandoning one's duties.",
            "bn": "এরপর তিনি আনেন লূত (আঃ)-কে বলা দূতদের কথা: ভয় করবেন না (২৯:৩৩)। আর বলেন, দাঊদ (আঃ)-এর কাছে আসা দুজনও ঠিক এ কথাই বলেছিল। মাআরিফুল কুরআন এখানে ৩৩:৩৯ আয়াত থেকে একটি আপত্তির জবাব দেয়। সে আয়াত তাঁদের প্রশংসা করে, যাঁরা আল্লাহ ছাড়া কাউকে ভয় করেন না। রাগিব ইসফাহানীর আল-মুফরাদাত অনুসরণ করে মাআরিফ দুই ভয়কে আলাদা করে। খাওফ হলো কষ্টদায়ক কিছু থেকে আঘাত পাওয়ার ভয়। খাশইয়া হলো মহান, প্রতাপশালী কারও সামনে ভীতিমেশানো সম্ভ্রম। নবীরা আল্লাহ ছাড়া কারও খাশইয়া রাখেন না। কিন্তু ক্ষতির স্বাভাবিক ভয় তাঁদের মর্যাদার পরিপন্থী নয়। দোষ হলো ভয়কে মন দখল করতে দেওয়া আর দায়িত্ব ছেড়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Men or Angels in the Mihrab",
          "bn": "মিহরাবে মানুষ, না ফেরেশতা"
        },
        "p": [
          {
            "en": "Many books of tafsir hang a long story on this scene. Ibn Kathir says most of it is taken from the isra'iliyyat, that nothing in it is established from the Prophet ﷺ that must be followed, and that the one raised report, relayed by Ibn Abi Hatim, has no sound chain; the article on 38:24 gives his counsel. This one leaves the story untold, and none of the tafsirs read for this verse attaches a sound hadith to it. What the commentators do weigh on the verse's own words is who the visitors were.",
            "bn": "অনেক তাফসীরের বই এ দৃশ্যের সঙ্গে একটা লম্বা কাহিনি জুড়ে দেয়। ইবন কাসীর বলেন, এর বেশির ভাগই ইসরাঈলিয়্যাত থেকে নেওয়া, এতে নবী ﷺ থেকে এমন কিছু প্রমাণিত নেই যা মানতে হবে। আর ইবন আবী হাতিম যে একটি মারফূ বর্ণনা আনেন, তার সনদ সহীহ নয়। তাঁর পরামর্শ ৩৮:২৪ আয়াতের প্রবন্ধে আছে। এ প্রবন্ধ সে কাহিনি বলবে না। এ আয়াতের জন্য পড়া কোনো তাফসীরও এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। আয়াতের নিজের শব্দের উপর দাঁড়িয়ে মুফাসসিরগণ যা বিচার করেন, তা হলো আগন্তুকেরা কারা ছিল।"
          },
          {
            "en": "Al-Qurtubi lists the answers without forcing them together. They were two humans, said an-Naqqash. They were two angels, said a group, and some named them as Jibril and Mika'il. Others said two angels in the form of men. Ath-Tha'labi reports, as something said, that they were two brothers of the Children of Israel, of one father and mother, yet he calls the angel reading the better one, and al-Qurtubi says most of the people of interpretation hold it. Ibn Ishaq, also in al-Qurtubi, says Allah sent two angels to put a dispute to him as a parable.",
            "bn": "কুরতুবী মতগুলো পাশাপাশি সাজান, জোর করে মেলান না। নাক্কাশ বলেন, তারা ছিল দুজন মানুষ। একদল বলেন, দুজন ফেরেশতা। কেউ কেউ নামও বলেন: জিবরীল ও মীকাঈল। অন্যরা বলেন, মানুষের রূপে দুজন ফেরেশতা। সা'লাবী 'বলা হয়' বলে আনেন যে তারা ছিল বনী ইসরাঈলের দুই ভাই, একই বাবা-মায়ের সন্তান। তবে তিনি ফেরেশতা-মতটিকেই উত্তম বলেন, আর কুরতুবী বলেন, অধিকাংশ তাফসীরবিদ এ মতের পক্ষে। ইবন ইসহাকের কথাও কুরতুবীতে আছে: আল্লাহ দুজন ফেরেশতা পাঠিয়েছিলেন, যারা দৃষ্টান্ত হিসেবে তাঁর সামনে একটি বিবাদ পেশ করবে।"
          },
          {
            "en": "The other mufassirs leave the question where the verse leaves it. At-Tabari calls them simply the two litigants, al-Muyassar the two disputants, and Ibn Kathir two figures who had climbed into the mihrab. Al-Baghawi's wording assumes angels, since he goes on to ask how angels could speak of wrongdoing. The verse says khasm, litigants, and adds nothing about their nature. Those who see men and those who see angels both stand on named authority, and the difference stays open.",
            "bn": "বাকি মুফাসসিরগণ প্রশ্নটাকে সেখানেই রাখেন, যেখানে আয়াত রেখেছে। তাবারী তাদের শুধু বলেন বিবাদের দুই পক্ষ, মুয়াসসার বলে দুই বিবদমান, আর ইবন কাসীর বলেন দুজন লোক, যারা দেয়াল টপকে মিহরাবে ঢুকেছিল। বাগাভীর ভাষ্য ধরে নেয় তারা ফেরেশতা, কারণ এরপরই তিনি প্রশ্ন তোলেন, ফেরেশতারা জুলুমের কথা বলে কীভাবে। আয়াত শুধু বলে 'খাসম', মানে বিবাদী, তাদের স্বরূপ নিয়ে আর কিছু বলে না। যাঁরা মানুষ দেখেন আর যাঁরা ফেরেশতা দেখেন, দুই দলের পেছনেই নামধারী আলেম আছেন। মতভেদটা খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Suppose Two Litigants Came",
          "bn": "ধরুন, দুই বিবাদী এল"
        },
        "p": [
          {
            "en": "If the visitors were angels, a difficulty follows. They say, one of us has wronged the other, yet angels do not wrong anyone and do not lie. Al-Baghawi answers that the sentence means: what would you say of two litigants, one of whom wronged the other? It belongs, he says, to ma'arid al-kalam, indirect speech that frames a case without asserting a real wrong by either speaker. Al-Qurtubi gives the same answer in his own words: a supposition must be understood, as though they said, suppose we were two litigants, one of whom wronged the other.",
            "bn": "আগন্তুকেরা যদি ফেরেশতা হন, একটা প্রশ্ন ওঠে। তাঁরা বলছেন, আমাদের একজন অন্যজনের উপর জুলুম করেছে। অথচ ফেরেশতারা কারও উপর জুলুম করেন না, মিথ্যাও বলেন না। বাগাভীর জবাব: বাক্যটির অর্থ হলো, এমন দুই বিবাদী সম্পর্কে আপনি কী বলবেন, যাদের একজন অন্যজনের উপর জুলুম করেছে? তাঁর ভাষায় এটি 'মাআরীদুল কালাম', ঘুরিয়ে বলা কথা। এতে একটা মামলার ছবি দাঁড় করানো হয়, বক্তাদের কারও আসল জুলুম দাবি করা হয় না। কুরতুবী নিজের ভাষায় একই জবাব দেন: এখানে একটা অনুমান উহ্য আছে, যেন তাঁরা বললেন, ধরুন আমরা দুই বিবাদী, যাদের একজন অন্যজনের উপর জুলুম করেছে।"
          },
          {
            "en": "Al-Qurtubi then quotes al-Mawardi, who is firmer still: they were two angels, neither litigants nor wrongdoers, and no lie could come from them; the sense of their words is, what would you say if two litigants came to you and said, one of us has wronged the other? Al-Qurtubi applies the same reading to the account of the ewes in 38:23, which has the form of a report but is meant as a supposed case. On the reading that the visitors were men, no such question arises, since a real quarrel is being brought.",
            "bn": "এরপর কুরতুবী মাওয়ার্দীর কথা আনেন, যিনি আরও দৃঢ়। তাঁর মতে তাঁরা ছিলেন দুজন ফেরেশতা, সত্যিকারের বিবাদী বা জালিম নন, আর তাঁদের থেকে মিথ্যা আসতেই পারে না। তাঁদের কথার মর্ম হলো: যদি দুই বিবাদী আপনার কাছে এসে বলে, আমাদের একজন অন্যজনের উপর জুলুম করেছে, আপনি কী বলবেন? ৩৮:২৩ আয়াতের দুম্বার বিবরণেও কুরতুবী একই ব্যাখ্যা খাটান। কথাটা খবরের আকারে, কিন্তু উদ্দেশ্য একটা কল্পিত মামলা পেশ করা। আর যাঁরা বলেন আগন্তুকেরা মানুষ ছিল, তাঁদের মতে এ প্রশ্ন ওঠেই না, কারণ তখন সত্যিকারের একটা ঝগড়াই বিচারের জন্য আনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "We, Left Unsaid",
          "bn": "না-বলা 'আমরা'"
        },
        "p": [
          {
            "en": "Khasmani, two litigants, stands without its subject. At-Tabari explains that a word has been dropped because the rest of the speech makes it plain: we are two litigants. Arabs, he says, leave unsaid the pronoun of the speaker and of the one addressed, since both are present and the hearer knows who is meant. He quotes lines of poetry, and among his examples are the Prophet's ﷺ words a'ibuna ta'ibuna, returning, repenting (our translation), where we is likewise understood.",
            "bn": "খাসমান, মানে দুই বিবাদী, শব্দটি এসেছে কর্তা ছাড়া। তাবারী বলেন, একটা শব্দ বাদ পড়েছে, কারণ বাকি কথাই তা বুঝিয়ে দেয়: আমরা দুই বিবাদী। আরবরা বক্তা আর যাকে বলা হচ্ছে, তাদের সর্বনাম প্রায়ই মুখে আনে না। দুজনেই সামনে উপস্থিত, শ্রোতা জানেন কার কথা হচ্ছে। তিনি কবিতার কয়েকটি পঙ্‌ক্তি উদ্ধৃত করেন। তাঁর উদাহরণের মধ্যে আছে নবী ﷺ-এর কথা: আয়িবূনা তায়িবূনা, ফিরছি, তওবা করছি (আমাদের অনুবাদ)। এখানেও 'আমরা' উহ্য।"
          },
          {
            "en": "Those words are not tied to this verse, but they are recorded in Sahih al-Bukhari 1797, where Ibn 'Umar (RA) narrates the Prophet's ﷺ remembrance on returning from a campaign, Hajj or 'Umra. Al-Qurtubi meets a second puzzle: the visitors climbed in the plural, tasawwaru, yet speak as a pair. Al-Khalil says two may be spoken of as a plural, as two people say, we did. Al-Kisa'i says the plural served the narration, and the dual came when the two spoke for themselves. Az-Zajjaj reads simply, we are two litigants.",
            "bn": "এ কথাগুলো এই আয়াতের সঙ্গে যুক্ত নয়। তবে সহীহ বুখারী ১৭৯৭-এ এগুলো আছে, যেখানে ইবন উমর (রাঃ) বর্ণনা করেন, যুদ্ধ, হজ বা উমরা থেকে ফেরার সময় নবী ﷺ কী জিকির করতেন। কুরতুবী আরেকটি ধাঁধার জবাব দেন। আগন্তুকেরা প্রাচীর টপকাল বহুবচনে, 'তাসাওওয়ারূ', অথচ কথা বলল দ্বিবচনে। খলীল বলেন, দুজনকেও বহুবচনে বলা যায়, যেমন দুজন মানুষ বলে, আমরা করেছি। কিসাঈ বলেন, বর্ণনার অংশে বহুবচন ছিল, আর দুজন যখন নিজেদের কথা নিজেরা বলল, তখন এল দ্বিবচন। যাজ্জাজ সোজাসুজি পড়েন: আমরা দুই বিবাদী।"
          },
          {
            "en": "Then the verb for the wrong. At-Tabari glosses bagha ba'duna 'ala ba'd as one of us overstepped against his fellow without right. Al-Qurtubi defines baghy as transgression and leaving what is due, and shows its range: a wound is said to bagha when its pain grows beyond measure and spreads. The litigants describe their quarrel as a crossing of limits, and in the next breath they ask the judge not to cross a limit himself.",
            "bn": "এরপর জুলুম বোঝাতে যে ক্রিয়া এসেছে। 'বাগা বা'দুনা আলা বা'দ' তাবারীর ব্যাখ্যায়: আমাদের একজন তার সঙ্গীর উপর অন্যায়ভাবে সীমা লঙ্ঘন করেছে। কুরতুবী 'বাগই'-এর সংজ্ঞা দেন সীমালঙ্ঘন আর প্রাপ্য হক থেকে সরে যাওয়া। শব্দটির পরিধিও দেখান: ক্ষতের ব্যথা মাত্রা ছাড়িয়ে ছড়িয়ে পড়লে আরবরা বলে, ক্ষতটি 'বাগা' করেছে। বিবাদীরা নিজেদের ঝগড়াকে বর্ণনা করছে সীমা পেরোনো বলে। আর পরের নিঃশ্বাসেই বিচারককে বলছে তিনি নিজে যেন সীমা না পেরোন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing Out the Intruders",
          "bn": "অনুপ্রবেশকারীদের কথা শোনা"
        },
        "p": [
          {
            "en": "The visitors had climbed a wall, come without leave, and startled a king in his mihrab. Ibn al-'Arabi, quoted by al-Qurtubi, asks why Dawud (AS) did not order them out or discipline them, and offers four possible answers. First, we do not know how his law dealt with screening and permission; even in our own law, he notes, these matters were at first left open until Allah made them clear. Second, if such rules did apply, the sudden alarm may have taken his attention from them.",
            "bn": "আগন্তুকেরা দেয়াল টপকেছে, অনুমতি ছাড়া ঢুকেছে, মিহরাবে এক বাদশাহকে চমকে দিয়েছে। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী প্রশ্ন করেন: দাঊদ (আঃ) তাদের বের করে দিতে বললেন না কেন, শাসন করলেন না কেন? তিনি চারটি সম্ভাব্য জবাব দেন। প্রথমত, তাঁর শরীয়তে পর্দা আর অনুমতির বিধান কেমন ছিল, আমরা জানি না। আমাদের শরীয়তেও শুরুতে এসব বিধান খোলা ছিল, পরে আল্লাহ স্পষ্ট করে দিয়েছেন। দ্বিতীয়ত, এমন বিধান থাকলেও আকস্মিক ভয় হয়তো তাঁর মনোযোগ সেদিক থেকে সরিয়ে দিয়েছিল।"
          },
          {
            "en": "Third, he wished to hear in full what they had come to say, to learn how the matter ended, and to judge whether their intrusion could be borne and whether they had an excuse. Fourth, he may have been in a mosque, where nobody needs permission because no one is barred. Al-Qurtubi adds a fifth answer from al-Qushayri: the two said that since the gatekeepers would not let them in, they reached him by climbing, fearing the quarrel between them would grow worse. Dawud (AS) accepted their excuse and listened to them.",
            "bn": "তৃতীয়ত, তারা যা বলতে এসেছে তা তিনি পুরোটা শুনতে চেয়েছিলেন। ব্যাপারটা কোথায় গিয়ে দাঁড়ায় জানতে চেয়েছিলেন, আর বুঝতে চেয়েছিলেন, এমন অনুপ্রবেশ সহ্য করা যায় কি না, তাদের কোনো ওজর আছে কি না। চতুর্থত, তিনি হয়তো মসজিদে ছিলেন, যেখানে কাউকে অনুমতি নিতে হয় না, কারণ সেখানে কারও জন্য বাধা নেই। কুরতুবী কুশাইরী থেকে পঞ্চম জবাব যোগ করেন। দুজন বলেছিল: পাহারাদাররা আমাদের ঢুকতে দেয়নি, তাই প্রাচীর বেয়ে এসেছি, ভয় ছিল আমাদের ঝগড়া আরও বেড়ে যাবে। দাঊদ (আঃ) তাদের ওজর মেনে নিলেন, মন দিয়ে তাদের কথা শুনলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the practical lesson. When someone does something irregular, do not rebuke him on the spot; first hear what he has to say, to learn whether he had a reason. It also notes the boldness of la tushtit: strangers who came late and over a wall began by telling a prophet to be just. Dawud (AS), it says, bore it patiently and answered nothing harsh. As-Sa'di sees the same restraint: since their aim was plainly the truth, he did not take offence at their admonition and did not reproach them.",
            "bn": "মাআরিফুল কুরআন এখান থেকে কাজের শিক্ষা নেয়। কেউ হঠাৎ নিয়মবিরুদ্ধ কিছু করলে তখনই ধমক দেবেন না। আগে তার কথা শুনুন, জানুন তার কোনো কারণ ছিল কি না। মাআরিফ 'ওয়ালা তুশতিত' কথাটার দুঃসাহসও লক্ষ করে। অচেনা লোক, এসেছে দেরিতে, দেয়াল টপকে, আর শুরুতেই এক নবীকে ইনসাফের উপদেশ দিচ্ছে! মাআরিফ বলে, দাঊদ (আঃ) সবর করলেন, কোনো কড়া কথা বললেন না। সা'দীও একই সংযম দেখেন। তাদের উদ্দেশ্য যে স্পষ্টতই হক, তা জানা ছিল। তাই তিনি তাদের উপদেশে বিরক্ত হননি, তাদের তিরস্কারও করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Drift Far",
          "bn": "হক থেকে দূরে নয়"
        },
        "p": [
          {
            "en": "Fa-hkum baynana bi-l-haqq: judge between us with truth, which at-Tabari glosses as with justice. Then wa la tushtit, which he explains as do not be unjust, and do not go too far in your ruling by leaning with one of us against the other. The early glosses he reports turn the word several ways: Qatada, do not lean; as-Suddi, do not act unjustly; Ibn Zayd, do not depart from the truth. Al-Qurtubi adds al-Akhfash: do not be excessive.",
            "bn": "ফাহকুম বাইনানা বিলহাক্ক: আমাদের মাঝে হক অনুযায়ী বিচার করুন। তাবারীর ব্যাখ্যায়, ইনসাফের সঙ্গে। তারপর 'ওয়ালা তুশতিত'। তাবারী এর মানে করেন: অবিচার করবেন না, আমাদের একজনের দিকে ঝুঁকে অন্যজনের বিপক্ষে রায়ে বাড়াবাড়ি করবেন না। তিনি পূর্বসূরিদের যে ব্যাখ্যাগুলো আনেন, তাতে শব্দটি নানা দিকে মোড় নেয়। কাতাদা বলেন, ঝুঁকবেন না। সুদ্দী বলেন, অন্যায় করবেন না। ইবন যায়দ বলেন, হক থেকে সরে যাবেন না। কুরতুবী যোগ করেন আখফাশের ব্যাখ্যা: মাত্রা ছাড়াবেন না।"
          },
          {
            "en": "The root is distance, al-Baghawi and al-Qurtubi agree: shattat ad-dar, the house lay far off. Al-Baghawi defines the word as passing beyond the limit, and al-Qurtubi quotes Abu 'Amr: shatat is going beyond the measure in anything. He finds the same word in 18:14, laqad qulna idhan shatata, which he explains as unjust speech, far from the truth. The request, then, is that the ruling not drift from where the truth stands.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই বলেন, শব্দটির মূলে আছে দূরত্ব: 'শাত্তাতিদ দার', বাড়িটা দূরে সরে গেল। বাগাভী এর সংজ্ঞা দেন সীমা পেরিয়ে যাওয়া। কুরতুবী আবূ আমরের কথা আনেন: যেকোনো ব্যাপারে মাপ ছাড়িয়ে যাওয়াই 'শাতাত'। একই শব্দ তিনি পান ১৮:১৪ আয়াতে, 'লাকাদ কুলনা ইযান শাতাতা', আর এর ব্যাখ্যা দেন অন্যায় কথা, হক থেকে দূরে। তাহলে আবেদনটা হলো, রায় যেন হক যেখানে দাঁড়িয়ে আছে সেখান থেকে সরে না যায়।"
          },
          {
            "en": "Wa-hdina ila sawa' as-sirat: and guide us to the level of the path. At-Tabari reads it as the direct course of the straight road. Qatada said, to its justice and its good; as-Suddi, to just judgment; Ibn Zayd, to the truth that is the truth. Ibn Ishaq relays from Wahb ibn Munabbih, through some people of knowledge: carry us on the truth and do not take us aside from it. Both parties make this request together, so each asks to be guided, whichever way the ruling falls.",
            "bn": "ওয়াহদিনা ইলা সাওয়াইস সিরাত: আর আমাদের পথের মাঝবরাবর চালান। তাবারী পড়েন: সোজা রাস্তার সরল গতিপথে আমাদের পৌঁছে দিন। কাতাদা বলেন, এর ইনসাফ আর কল্যাণের দিকে। সুদ্দী বলেন, ন্যায্য রায়ের দিকে। ইবন যায়দ বলেন, সেই হকের দিকে, যা আসলেই হক। ইবন ইসহাক কয়েকজন আলেমের মাধ্যমে ওয়াহব ইবন মুনাব্বিহ থেকে আনেন: আমাদের হকের উপর চালান, তা থেকে অন্য দিকে নিয়ে যাবেন না। আবেদনটা দুই পক্ষ একসঙ্গে করছে। তাই রায় যার পক্ষেই যাক, দুজনেই চাইছে সঠিক পথ।"
          }
        ]
      }
    ]
  },
  "38:23": {
    "sections": [
      {
        "h": {
          "en": "Five Steps to a Complaint",
          "bn": "পাঁচ ধাপে এক নালিশ"
        },
        "p": [
          {
            "en": "Inna hadha akhi lahu tis'un wa tis'una na'jatan wa liya na'jatun wahida: this is my brother; he has ninety-nine ewes and I have one ewe. Then: fa-qala akfilniha wa 'azzani fi l-khitab, so he said, put it in my care, and he overpowered me in speech. In fifteen Arabic words one of the two litigants of 38:22 lays his case before Dawud (AS). 38:21 and 38:22 brought the pair in and gave their request for a true judgement; the answer comes in 38:24.",
            "bn": "ইন্না হাযা আখী লাহূ তিস'উঁও ওয়া তিস'ঊনা না'জাতাঁও ওয়া লিয়া না'জাতুঁও ওয়াহিদাহ: এ আমার ভাই, তার আছে নিরানব্বইটা দুম্বী, আর আমার আছে একটা। তারপর: ফাকালা আকফিলনীহা ওয়া 'আযযানী ফিল খিতাব, সে বলল, ওটা আমার জিম্মায় দিয়ে দাও, আর কথায় সে আমাকে হারিয়ে দিল। ৩৮:২২ আয়াতের দুই বিবাদীর একজন পনেরোটি আরবি শব্দে দাঊদ (আঃ)-এর সামনে নিজের মামলা তুলে ধরে। দুজনের আসা আর হক বিচারের আবেদন ছিল ৩৮:২১ ও ৩৮:২২ আয়াতে, জবাব আসে ৩৮:২৪ আয়াতে।"
          },
          {
            "en": "The complaint moves in five short steps: who the man is to me, what he owns, what I own, what he said, and how the talk ended. The Muyassar retells it almost as briefly: this brother of mine has ninety-nine ewes and I have only one; he coveted it, said give it to me, and beat me with his argument. One verb there is the commentary's own: tami'a, he coveted. The verse goes straight from the counting to the asking and leaves the listener to see what lies between.",
            "bn": "নালিশটা এগোয় ছোট ছোট পাঁচ ধাপে: লোকটা আমার কে, তার কী আছে, আমার কী আছে, সে কী বলল, আর কথাবার্তার শেষে কী দাঁড়াল। মুয়াসসার প্রায় ততটাই অল্প কথায় সারে: আমার এই ভাইয়ের নিরানব্বইটা দুম্বী, আমার কাছে একটা ছাড়া আর নেই; সে ওটার লোভ করল, বলল ওটা আমাকে দাও, আর যুক্তি দিয়ে আমাকে হারিয়ে দিল। এর মধ্যে একটা শব্দ তাফসীরের নিজের যোগ করা: তামি'আ, সে লোভ করল। আয়াত হিসাব থেকে সোজা চাওয়ায় চলে যায়, মাঝখানে কী ছিল তা শ্রোতাকে বুঝে নিতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Brother Comes Before the Grievance",
          "bn": "অভিযোগের আগে ভাই বলে ডাকা"
        },
        "p": [
          {
            "en": "The first thing he says about the man who wronged him is that he is his brother. In what sense? At-Tabari says on my religion, and relays the same from Wahb ibn Munabbih; al-Baghawi has on my religion and my way. Al-Qurtubi also gives on my religion, then adds, as something said, my companion. As-Sa'di does not choose: the brotherhood may be of religion, of lineage or of friendship. The verse names the tie and does not say which kind it was, so the readings stand side by side.",
            "bn": "যে তার উপর অন্যায় করেছে, তার সম্পর্কে প্রথম কথাটাই হলো: সে আমার ভাই। কোন অর্থে ভাই? তাবারী বলেন, আমার দীনের উপর আছে এমন ভাই, আর ওয়াহব ইবন মুনাব্বিহ থেকেও একই কথা আনেন। বাগাভীর ভাষায়, আমার দীন ও আমার পথের উপর। কুরতুবীও দীনের কথা বলেন, তারপর 'বলা হয়' বলে যোগ করেন: আমার সঙ্গী। সা'দী কোনো একটা বেছে নেন না। তাঁর মতে এ ভ্রাতৃত্ব দীনের হতে পারে, বংশের হতে পারে, বন্ধুত্বেরও হতে পারে। আয়াত সম্পর্কটার নাম নেয়, ধরনটা বলে না। তাই মতগুলো পাশাপাশিই থাকে।"
          },
          {
            "en": "As-Sa'di explains what the word is doing there. Brotherhood is stated, he says, because it calls for no wronging, so that a wrong from a brother is graver than the same from anyone else. Heard that way, akhi is already part of the complaint. The speaker is not softening his charge with it, nor does he take the name back because of what was done to him. He says brother, and then he says what the brother did. Someone hurt by a relative or a friend may recognise both halves of that sentence.",
            "bn": "শব্দটা এখানে কেন এল, সা'দী তা বুঝিয়ে দেন। ভ্রাতৃত্বের দাবিই হলো কেউ কারও উপর বাড়াবাড়ি করবে না, তাই ভাইয়ের হাতের জুলুম অন্য যে কারও জুলুমের চেয়ে গুরুতর। এভাবে শুনলে 'আখী' নিজেই নালিশের অংশ হয়ে যায়। বক্তা এ শব্দ দিয়ে অভিযোগ হালকা করছে না, আবার যা ঘটেছে তার জন্য ডাকটা ফিরিয়েও নিচ্ছে না। আগে বলছে ভাই, তারপর বলছে ভাই কী করেছে। আত্মীয় বা বন্ধুর কাছে যিনি কষ্ট পেয়েছেন, তিনি হয়তো কথাটার দুই অর্ধেকই চিনতে পারবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Count on Either Side",
          "bn": "দুই পাশের হিসাব"
        },
        "p": [
          {
            "en": "Then the count. The verse sets two figures side by side: tis'un wa tis'un, ninety-nine, and wahida, one. Both halves are built alike, lahu, he has, and wa liya, and I have, so the listener hears one measure laid against the other. The Muyassar makes the second half sound barer still: I have nothing but a single ewe. The speaker does not plead that he is poor. He gives two numbers and leaves the judge to hear the distance between them.",
            "bn": "এবার হিসাব। আয়াত দুটি সংখ্যা পাশাপাশি রাখে: তিস'উন ওয়া তিস'ঊন, নিরানব্বই, আর ওয়াহিদাহ, একটা। দুই অংশের গড়ন একই: লাহূ, তার আছে, আর ওয়া লিয়া, আর আমার আছে। শ্রোতা যেন এক মাপের পাশে আরেক মাপ শোনে। মুয়াসসারের ভাষায় দ্বিতীয় অংশটা আরও খালি শোনায়: আমার কাছে একটা ছাড়া আর নেই। বক্তা বলে না যে সে গরিব। সে দুটি সংখ্যা দেয়, মাঝের ফারাকটা বিচারককে শুনে নিতে দেয়।"
          },
          {
            "en": "The large flock itself is not blamed. The complaint never says that the ninety-nine were wrongly gained, and it makes no case against owning much. What it sets beside plenty is a demand for the single ewe the other man had. Read plainly, the trouble begins before anything is said, when the owner of ninety-nine looks past his own flock at the one that belongs to someone else. That is a reader's remark on the order of the words, though the Muyassar's he coveted stands at the same point.",
            "bn": "বড় পালটাকে এখানে দোষ দেওয়া হয়নি। নিরানব্বইটা অন্যায় পথে এসেছে, নালিশে এমন কথা নেই। বেশি সম্পদ থাকার বিরুদ্ধেও এটা কোনো যুক্তি নয়। প্রাচুর্যের পাশে রাখা হয়েছে শুধু একটা দাবি: অন্য মানুষটার যে একটামাত্র দুম্বী, সেটাও চাই। সোজাভাবে পড়লে গোলমালটা শুরু হয় কিছু বলার আগেই, যখন নিরানব্বইটার মালিক নিজের গোটা পাল পেরিয়ে অন্যের একটার দিকে তাকায়। শব্দের ক্রম দেখে এ কথা পাঠকের নিজের, তবে মুয়াসসারের 'সে লোভ করল' ঠিক এই জায়গাতেই বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soft Word for Taking",
          "bn": "কেড়ে নেওয়ার নরম ভাষা"
        },
        "p": [
          {
            "en": "Fa-qala akfilniha. The commentators give the demand in everyday words. Ibn 'Abbas (RA), in al-Baghawi and al-Qurtubi: give it to me. The Muyassar has the same. Abu l-'Aliya, in al-Qurtubi: join it to me so that I take charge of it. Ibn Kaysan, also there: make it my kifl, my share. As-Sa'di: leave it to me, and let it be in my keeping. All of them hear the same demand; the shade differs, a giving, a joining, a share or a guardianship.",
            "bn": "ফাকালা আকফিলনীহা। তাফসীরকারেরা এ দাবিকে আটপৌরে ভাষায় বুঝিয়ে দেন। বাগাভী ও কুরতুবীতে ইবন আব্বাস (রাঃ)-এর অর্থ: ওটা আমাকে দাও। মুয়াসসারেও একই কথা। কুরতুবীতে আবুল আলিয়ার অর্থ: আমার সঙ্গে জুড়ে দাও, যাতে আমি ওটার ভার নিই। সেখানেই ইবন কাইসান: ওটাকে আমার কিফল, আমার ভাগ বানিয়ে দাও। সা'দী: ওটা আমার জন্য ছেড়ে দাও, আমার জিম্মায় থাকুক। সবাই একই দাবি শোনেন, তফাত শুধু রঙে: দেওয়া, জোড়া, ভাগ, নাকি দেখভাল।"
          },
          {
            "en": "The last shade, guardianship, belongs to this root elsewhere in the Qur'an too, for taking a child into care: in 3:37 Zakariyya (AS) is given charge of Maryam, and in 28:12 a household is suggested that would look after the infant Musa (AS). Such a charge costs whoever carries it. Yet the owner of ninety-nine puts his demand in the language of care, as though the single ewe would be better off in his flock. These remarks are a reader's, not the commentators'. But most of us know the sentence: let me look after that for you.",
            "bn": "শেষ অর্থটা, দেখভাল, কুরআনের অন্য জায়গায়ও এই ধাতুতে আছে, শিশুর ভার নেওয়া বোঝাতে। ৩:৩৭ আয়াতে মারইয়ামের ভার দেওয়া হয় যাকারিয়া (আঃ)-কে। ২৮:১২ আয়াতে এমন এক পরিবারের কথা বলা হয়, যারা শিশু মূসা (আঃ)-এর দেখাশোনা করবে। এমন ভার যে নেয়, খরচের বোঝা সে-ই বয়। অথচ নিরানব্বইটার মালিক তার দাবি সাজায় যত্নের ভাষায়, যেন একলা দুম্বীটা তার পালেই বেশি ভালো থাকবে। এ কথাগুলো পাঠকের ভাবনা, তাফসীরকারদের নয়। তবে বাক্যটা আমরা অনেকেই চিনি: ওটা আমার কাছে দাও, আমি দেখে রাখব।"
          }
        ]
      },
      {
        "h": {
          "en": "Clearer, Stronger, More in Number",
          "bn": "কথায়, জোরে আর দলে ভারী"
        },
        "p": [
          {
            "en": "Wa 'azzani fi l-khitab. Ibn Kathir explains the verb: 'azza, ya'uzzu is said of one who overpowers and prevails, so the phrase means he defeated me. Al-Qurtubi gives the noun, 'izza, strength and the upper hand, and quotes a poet on a sandgrouse overpowered by a snare, who spent the night tugging at it with her wing already caught. He adds a proverb, man 'azza bazza: whoever prevails, plunders. The word 'izza returns in 2:206, where al-Qurtubi cites this very complaint; the reflection on that verse follows the word further.",
            "bn": "ওয়া 'আযযানী ফিল খিতাব। শব্দটা ইবন কাসীর বুঝিয়ে দেন: 'আযযা, ইয়া'উযযু বলা হয় তখন, যখন কেউ চেপে বসে আর জিতে যায়। তাই অর্থ দাঁড়ায়, সে আমাকে হারিয়ে দিল। এ থেকেই আসে 'ইযযাহ, কুরতুবীর ভাষায় শক্তি আর প্রাধান্য। তিনি এক কবির কথা আনেন: কাতা নামের এক মরুপাখি ফাঁদের কাছে হেরে গেছে, ডানা আটকে আছে, তবু সারা রাত সে ফাঁদ টেনে চলেছে। একটা প্রবাদও আনেন, মান 'আযযা বাযযা: যে জেতে, সে লুটে নেয়। 'ইযযাহ শব্দটা ফিরে আসে ২:২০৬ আয়াতে, সেখানে কুরতুবী এই নালিশটাই উদ্ধৃত করেন। শব্দটির বাকি আলোচনা সেই আয়াতের প্রবন্ধে।"
          },
          {
            "en": "How did he prevail? The early answers in at-Tabari count the ways. Ibn 'Abbas (RA): if I call and he calls, his side is the larger, and if I strike and he strikes, he is the stronger. Ad-Dahhak names three: if he speaks he is clearer than I am, if he strikes he is stronger, if he calls he has more. Qatada says he wronged me and overpowered me. Ibn Zayd says he overpowered me, and that khitab is simply speech. In these glosses the weaker man is outdone in words, in force and in numbers.",
            "bn": "কীভাবে হারাল? তাবারীতে প্রথম যুগের জবাবগুলো একে একে পথগুলো দেখায়। ইবন আব্বাস (রাঃ): আমি ডাকলে আর সে ডাকলে তার দলই বড় হয়, আমি আঘাত করলে আর সে আঘাত করলে তার জোরই বেশি হয়। দাহহাক বলেন তিনটি কথা: মুখ খুললে সে আমার চেয়ে স্পষ্ট বলে, হাত তুললে সে আমার চেয়ে শক্ত, ডাক দিলে তার লোক আমার চেয়ে বেশি। কাতাদা বলেন, সে আমার উপর জুলুম করেছে, আমাকে দাবিয়ে দিয়েছে। ইবন যাইদ বলেন, সে আমাকে দাবিয়ে দিয়েছে, আর খিতাব মানে স্রেফ কথা। এসব ব্যাখ্যায় দুর্বল মানুষটা হারে কথায়, জোরে আর সংখ্যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "By Eloquence or by Power",
          "bn": "কথার জোর, না ক্ষমতার জোর"
        },
        "p": [
          {
            "en": "The verse says he won fi l-khitab, in the talking. Why did he win? Ibn al-'Arabi, quoted by al-Qurtubi, reports two explanations. One is that he won by his eloquence. The other is that he won by his power, because once he had asked, the other could not go against him. On that view the argument was over before it began. The verse gives the result and names no reason, so both explanations are left standing. Neither of them says that the right was his.",
            "bn": "আয়াত বলে সে জিতেছে ফিল খিতাব, কথাবার্তায়। কেন জিতল? কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী দুটি ব্যাখ্যা জানান। একটা হলো, সে জিতেছে বলার দক্ষতায়। অন্যটা হলো, সে জিতেছে ক্ষমতায়, কারণ সে চাওয়ার পর তার কথার বাইরে যাওয়ার সাধ্য অন্যজনের ছিল না। এই মতে তর্ক শুরুর আগেই শেষ। আয়াত ফলটা জানায়, কারণ বলে না, তাই দুটি ব্যাখ্যাই থাকল। হক যে তার ছিল, এ কথা কোনোটাই বলে না।"
          },
          {
            "en": "As-Sa'di describes the method more than the strength: he beat me in speech, and kept on at me until he got it, or nearly did. No blow is mentioned in the verse, and no theft. There is a demand, and a conversation at the end of which one of them has nothing left to say. He reports that defeat himself, and still brings the matter to a judge. Why mere asking could be called wrongdoing is taken up in the reflection on 38:24.",
            "bn": "সা'দী জোরের চেয়ে কায়দাটা বেশি দেখান: কথায় সে আমাকে হারাল, আর আমার পিছু ছাড়ল না, যতক্ষণ না জিনিসটা পেয়ে গেল, কিংবা প্রায় পেয়েই গেল। আয়াতে কোনো মারধরের কথা নেই, চুরির কথাও নেই। আছে একটা দাবি, আর এমন এক কথোপকথন যার শেষে একজনের আর বলার কিছু থাকে না। সেই হারের কথা সে নিজেই জানায়, তবু বিষয়টা বিচারকের কাছে আনে। শুধু চাওয়াটাকে কেন জুলুম বলা যায়, সে আলোচনা ৩৮:২৪ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Real Quarrel or a Question",
          "bn": "আসল ঝগড়া, নাকি সাজানো প্রশ্ন"
        },
        "p": [
          {
            "en": "Did this quarrel happen? Some commentators take the speech as a case put forward to be answered. An-Nahhas and al-Muzani, both in al-Qurtubi, say it was spoken in the manner of a question, and al-Muzani adds that the visitors were not really litigants and that none of them owned ninety-nine ewes. The reflection on 38:22 sets this beside the question of who the visitors were. Either way the wrong described is the same, and so is what the listener is asked to weigh.",
            "bn": "ঝগড়াটা কি সত্যিই ঘটেছিল? কোনো কোনো তাফসীরকার কথাটাকে ধরেন জবাব পাওয়ার জন্য তুলে ধরা এক মামলা হিসেবে। কুরতুবীতে নাহহাস ও মুযানী দুজনেই বলেন, কথাটা বলা হয়েছে প্রশ্নের ঢঙে। মুযানী যোগ করেন, আগন্তুকেরা আসলে বিবাদী ছিলেন না, তাঁদের কারও নিরানব্বইটা দুম্বীও ছিল না। তাঁরা কারা ছিলেন, সে প্রশ্নের পাশে রেখে ৩৮:২২ আয়াতের প্রবন্ধ এটা খুলে বলে। যেভাবেই পড়া হোক, অন্যায়ের ছবিটা একই, শ্রোতাকে যা ভেবে দেখতে বলা হচ্ছে তাও একই।"
          },
          {
            "en": "Some books hang a story on the ewes; Ibn Kathir says that most of it is taken from the isra'iliyyat and that no hadith which must be followed is established in it from the Prophet ﷺ, and his counsel is given at 38:24. This reflection keeps to what the verse itself says: two litigants, a flock of ninety-nine, a single ewe and a conversation. None of the commentaries read here attaches a sound hadith to the complaint.",
            "bn": "কিছু বই দুম্বীগুলোর সঙ্গে একটা কাহিনি জুড়ে দেয়; ইবন কাসীর বলেন, এর বেশির ভাগই ইসরাঈলিয়্যাত থেকে নেওয়া, নবী ﷺ থেকে মানতে হবে এমন কোনো হাদীস এতে প্রমাণিত নেই, আর তাঁর পরামর্শ আছে ৩৮:২৪ আয়াতের প্রবন্ধে। এই প্রবন্ধ আয়াতের নিজের কথাতেই থাকে: দুই বিবাদী, নিরানব্বইটার এক পাল, একলা একটা দুম্বী, আর একটা কথোপকথন। এখানে পড়া তাফসীরগুলোর কোনোটাই এ নালিশের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Out-Argued, Not in the Wrong",
          "bn": "জিতলেই হক নিজের হয় না"
        },
        "p": [
          {
            "en": "The complaint keeps apart two things easily confused: winning the talk and being right. In 38:24 the verdict goes to the one beaten in speech. A general narration, not attached to this verse, says as much from the judge's seat. In Sahih al-Bukhari 7169, from Umm Salamah (RA), the Prophet ﷺ tells those who bring him disputes that he is human and rules on what he hears, that one may put his case better than another, and that whoever is given something of his brother's right should not take it, for it is a piece of the Fire. The reflection on 47:29 quotes it whole; see also 4:109.",
            "bn": "দুটি কথা সহজেই গুলিয়ে যায়: তর্কে জেতা আর হকের উপর থাকা। নালিশটা কথা দুটিকে আলাদা রাখে। ৩৮:২৪ আয়াতে রায় যায় তারই পক্ষে, যে কথায় হেরেছিল। একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, বিচারকের আসন থেকে একই কথা বলে। সহীহ বুখারীর ৭১৬৯ নম্বর হাদীসে উম্মে সালামা (রাঃ) জানান, বিবাদ নিয়ে যারা আসে, নবী ﷺ তাদের বলেন তিনি একজন মানুষ, রায় দেন শোনা কথার উপর, আর কেউ অন্যজনের চেয়ে ভালো করে নিজের কথা সাজাতে পারে। ভাইয়ের হক থেকে যাকে কিছু দেওয়া হয়, সে যেন তা না নেয়, কারণ ওটা আগুনের একটা টুকরা। পুরো পাঠ আছে ৪৭:২৯ আয়াতের প্রবন্ধে। আরও দেখুন ৪:১০৯।"
          },
          {
            "en": "Nearer by there is another echo. In 38:20 Dawud (AS) is given fasl al-khitab, the speech that settles a matter. Here someone comes to him beaten fi l-khitab, in speech. The same noun stands in both places: speech can close a dispute with justice, and it can close the mouth of whoever has fewer words. The pairing is this reflection's own observation, not a commentator's, but it suits the passage. The one who was out-argued has brought his case to a prophet given decisive speech, and 38:26 charges that prophet to judge between people with truth.",
            "bn": "কাছেই আরেকটা প্রতিধ্বনি আছে। ৩৮:২০ আয়াতে দাঊদ (আঃ)-কে দেওয়া হয় ফাসলাল খিতাব, যে কথা বিবাদের মীমাংসা করে দেয়। আর এখানে একজন তাঁর কাছে আসে ফিল খিতাব, কথায় হেরে গিয়ে। দুই জায়গায় একই শব্দ। কথা ইনসাফের সঙ্গে বিবাদ মেটাতে পারে, আবার যার কথার পুঁজি কম, তার মুখ বন্ধও করে দিতে পারে। এই মিলটা এ প্রবন্ধের নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের কথা নয়। তবে প্রসঙ্গের সঙ্গে তা খাপ খায়। তর্কে হেরে যাওয়া মানুষ নালিশ এনেছে এমন এক নবীর কাছে, যাঁকে মীমাংসার কথা দেওয়া হয়েছে। আর ৩৮:২৬ আয়াত তাঁকে মানুষের মাঝে হক মতো বিচারের দায়িত্ব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When I Hold the Ninety-Nine",
          "bn": "নিরানব্বইটা যখন আমার হাতে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what one litigant said about another. It licenses nothing against any living person or community: not against those who own much, not against those who speak well, and not against the neighbour, partner or relative with whom someone is in dispute today. Nor does it say that whoever loses an argument must be in the right. A complaint is one side's account, and the reflection on 38:24 takes up hearing the other side too.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। একজন বিবাদী অন্যজন সম্পর্কে যা বলেছে, আয়াত তা-ই জানায়। এর ভিত্তিতে আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি মেলে না। যার অনেক আছে তার বিরুদ্ধে নয়, যে গুছিয়ে কথা বলে তার বিরুদ্ধে নয়, আজ যে প্রতিবেশী, অংশীদার বা আত্মীয়ের সঙ্গে কারও বিবাদ চলছে, তার বিরুদ্ধেও নয়। তর্কে যে হারে সে-ই হকের উপর আছে, এমন কথাও আয়াত বলে না। নালিশ মানে এক পক্ষের বয়ান। অন্য পক্ষের কথাও শোনার আলোচনা আছে ৩৮:২৪ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "What the verse does offer is a way to check oneself. Most of us are the brother with one ewe in some rooms and the brother with ninety-nine in others: at home, at work, over a family plot or a shared wall. In the second kind of room the questions are simple. Did the other person agree, or run out of answers? Would the answer have been the same if I had no power to help or harm? Did I go on asking after the first no? And the thing I won: is it mine?",
            "bn": "আয়াত যা দেয়, তা নিজেকে যাচাই করার একটা উপায়। আমরা বেশির ভাগ মানুষ কোথাও একটা দুম্বীওয়ালা ভাই, আবার কোথাও নিরানব্বইটার মালিক: ঘরে, কর্মস্থলে, পৈতৃক জমি বা দুই বাড়ির মাঝের দেয়াল নিয়ে। দ্বিতীয় জায়গায় দাঁড়ালে প্রশ্নগুলো সোজা। অন্যজন কি রাজি হয়েছিল, নাকি তার জবাব ফুরিয়ে গিয়েছিল? তার উপকার বা ক্ষতি করার ক্ষমতা আমার না থাকলেও কি সে একই জবাব দিত? প্রথমবার না শোনার পরও কি আমি চেয়েই গেছি? আর যা জিতে এনেছি, তা কি আসলেই আমার?"
          },
          {
            "en": "Whoever stands in the first kind of room can learn from how the complaint is made. The speaker still says brother. He gives the numbers, the other man's words and his own defeat, adds no insult, and takes the matter to someone fit to judge it. He admits that he lost the argument without treating that as proof that he had no case. A person who cannot find the words in time has not lost the right by it.",
            "bn": "যে প্রথম জায়গায় দাঁড়িয়ে, সে শিখতে পারে নালিশটা কীভাবে করা হলো। বক্তা তখনো বলছে ভাই। সে সংখ্যা জানায়, অন্যজনের কথাটা জানায়, নিজের হারটাও জানায়। কোনো গালি জোড়ে না, আর বিষয়টা নিয়ে যায় বিচারের যোগ্য একজনের কাছে। তর্কে যে হেরেছে, তা সে মেনে নেয়, কিন্তু সেটাকে নিজের দাবি ভুল হওয়ার প্রমাণ ধরে না। সময়মতো কথা খুঁজে না পেলেই কারও হক চলে যায় না।"
          }
        ]
      }
    ]
  },
  "38:24": {
    "sections": [
      {
        "h": {
          "en": "One Ewe Against Ninety-Nine",
          "bn": "নিরানব্বইয়ের পাশে একটি দুম্বী"
        },
        "p": [
          {
            "en": "Qala laqad zalamaka bi-su'ali na'jatika ila ni'ajihi: he said, he has certainly wronged you by asking for your ewe, to add it to his ewes. At thirty-two words this is the longest verse of the passage, and it moves in three steps: a verdict on one case, a rule about people who share, and Dawud (AS) turning to his Lord. The case came in 38:22 and 38:23: ninety-nine ewes against one, and a demand pressed until the weaker man lost the argument.",
            "bn": "কালা লাকাদ যালামাকা বিসুআলি না'জাতিকা ইলা নি'আজিহ: সে বলল, তোমার দুম্বীটা নিজের দুম্বীগুলোর সঙ্গে মিলিয়ে নিতে চেয়ে সে নিশ্চয়ই তোমার উপর যুলম করেছে। বত্রিশ শব্দের এ আয়াত গোটা অংশের দীর্ঘতম, আর এর চলন তিনটি ধাপে। প্রথমে একটি মামলার রায়, তারপর যারা একসঙ্গে ভাগ করে ভোগ করে তাদের নিয়ে একটি সাধারণ কথা, শেষে দাঊদ (আঃ)-এর রবের দিকে ফেরা। মামলাটা এসেছে ৩৮:২২ ও ৩৮:২৩ আয়াতে: একদিকে নিরানব্বইটা দুম্বী, অন্যদিকে একটা, আর এমন জোরালো দাবি যে দুর্বল লোকটা তর্কে হেরে গেছে।"
          },
          {
            "en": "At-Tabari pauses on the grammar of bi-su'ali na'jatika: the verbal noun is joined straight to its object and the asker's pronoun is dropped, so the sense is by his asking for your ewe. He compares min du'a'i al-khayr in 41:49, praying for good. Al-Qurtubi agrees. Al-Baghawi supplies the purpose: he asked for your ewe to join it to his own. The Muyassar names the wrongdoer as the complainant's brother.",
            "bn": "বিসুআলি না'জাতিকা কথাটার ব্যাকরণে তাবারী একটু থামেন। ক্রিয়াবাচক বিশেষ্যটি সরাসরি তার কর্মের সঙ্গে জুড়ে গেছে, যে চাইছে তার সর্বনামটি বাদ পড়েছে। অর্থ তাই দাঁড়ায়: তোমার দুম্বীটা তার চেয়ে নেওয়ার মাধ্যমে। তুলনা হিসেবে তিনি আনেন ৪১:৪৯ আয়াতের মিন দু'আইল খাইর, অর্থাৎ কল্যাণ চেয়ে দোয়া। কুরতুবীও একমত। বাগাভী উদ্দেশ্যটা পূরণ করে দেন: সে তোমার দুম্বী চেয়েছে নিজের পালে মিলিয়ে নিতে। মুয়াসসার যুলমকারীকে চিহ্নিত করে অভিযোগকারীর ভাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Other Party Spoke",
          "bn": "অপর পক্ষ মুখ খোলার আগে"
        },
        "p": [
          {
            "en": "Read on its surface, the verdict follows a hearing of one side only, and the commentators ask how. Al-Qushayri, quoted by al-Qurtubi, grants that the wording is difficult and gives three ways to take it. Dawud (AS) may have spoken after turning to the other litigant and hearing him admit it. Or he meant, he has wronged you if the matter is as you say, which calmed the complainant until his opponent could be asked. Or the law of his people may have let a judge rely on the claimant when the accused stayed silent and denied nothing.",
            "bn": "বাহ্যিকভাবে পড়লে মনে হয়, রায়টা এসেছে কেবল একটি পক্ষের কথা শুনে। তাফসীরকারেরা তাই প্রশ্ন তোলেন, এটা কীভাবে হলো। কুরতুবীর উদ্ধৃতিতে কুশায়রী মেনে নেন, কথাটি বোঝা কঠিন। তারপর তিনি তিনটি ব্যাখ্যা দেন। হয়তো দাঊদ (আঃ) অপর পক্ষের দিকে ফিরে তার স্বীকারোক্তি শুনে তবেই কথাটা বলেছিলেন। অথবা তাঁর কথার অর্থ ছিল, ব্যাপারটা তুমি যেমন বলছ তেমন হলে সে তোমার উপর যুলম করেছে। এতে অভিযোগকারী শান্ত থাকল, অপরজনকে জিজ্ঞেস করার সুযোগও রইল। অথবা তাঁর জাতির শরীয়তে হয়তো নিয়ম ছিল, অভিযুক্ত চুপ থাকলে ও কিছু অস্বীকার না করলে বিচারক দাবিদারের কথার উপর নির্ভর করতে পারেন।"
          },
          {
            "en": "Ibn al-'Arabi, also in al-Qurtubi, rejects the premise itself. Ruling after hearing one party, he says, is allowed in no religion, so a step must be understood: one party claimed, the other conceded, and then came the ruling. Al-Baghawi gives two answers: he has wronged you if the matter is as you say, or Dawud spoke after the other admitted it. As-Sa'di says the earlier verses show the complaint was simply the fact, so the other had no need to speak.",
            "bn": "ইবনুল আরাবী এই ধারণাটাই মানেন না, তাঁর কথাও আছে কুরতুবীতে। তিনি বলেন, এক পক্ষের কথা শুনে রায় দেওয়া কোনো শরীয়তেই বৈধ নয়। কাজেই বাক্যের ভেতরে একটা না-বলা ধাপ ধরে নিতে হবে: একজন দাবি করেছে, অন্যজন মেনে নিয়েছে, তারপরই রায়। বাগাভী দুটি জবাব দেন। হয় অর্থ হলো, ব্যাপারটা তুমি যেমন বলছ তেমন হলে সে তোমার উপর যুলম করেছে। নয়তো দাঊদ কথাটা বলেছেন অপরজন স্বীকার করার পর। সা'দী বলেন, আগের আয়াতগুলো থেকেই স্পষ্ট যে অভিযোগটা ছিল নিছক বাস্তব ঘটনা। তাই অপরজনের কিছু বলার দরকার ছিল না।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out both sides. Some elders, it reports, held that this was the slip for which forgiveness was sought; other commentators said the full proceedings are simply not narrated, as reported judgments often omit the defendant's answer. It adds that this was perhaps no court sitting, so Dawud (AS) answered as a mufti, who answers the question as it is put to him. These are readings held by named scholars, and the verse carries them side by side.",
            "bn": "মাআরিফুল কুরআন দুই দিকই তুলে ধরে। সেখানে আছে, কিছু বুজুর্গের মতে এটাই ছিল সেই বিচ্যুতি, যার জন্য ক্ষমা চাওয়া হয়েছিল। অন্য তাফসীরকারেরা বলেছেন, মামলার পুরো বিবরণ এখানে আসেনি, যেমন রায়ের বিবরণে প্রায়ই বিবাদীর জবাব বাদ পড়ে। মাআরিফুল কুরআন আরও বলে, সেটা হয়তো আদালতের বৈঠক ছিল না, তাই দাঊদ (আঃ) জবাব দিয়েছিলেন মুফতি হিসেবে, আর মুফতি প্রশ্ন যেভাবে আসে সেভাবেই জবাব দেন। এগুলো নির্দিষ্ট আলিমদের মত, আর আয়াতটি সবগুলোকে পাশাপাশি বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Flocks Kept Under One Herder",
          "bn": "এক রাখালের হাতে কয়েকটি পাল"
        },
        "p": [
          {
            "en": "Wa inna kathiran mina al-khulata'i la-yabghi ba'duhum 'ala ba'd: and many who mix their holdings overreach against one another. Al-Qurtubi gives two senses of khulata', companions or partners, then calls partners a stretch: most scholars, he says, mean men who keep their separate flocks together under one herder, one bucket and one fold. At-Tabari and al-Baghawi do gloss it as partners. On yabghi, the Muyassar adds that one wrongs the other by taking his due and not dealing fairly from his own side.",
            "bn": "ওয়া ইন্না কাসীরাম মিনাল খুলাতাই লাইয়াবগী বা'দুহুম আলা বা'দ: যারা নিজেদের সম্পদ একসঙ্গে মিলিয়ে রাখে, তাদের অনেকেই একে অন্যের উপর বাড়াবাড়ি করে। কুরতুবী খুলাতা শব্দের দুটি অর্থ দেন: সঙ্গী, অথবা অংশীদার। তারপর বলেন, অংশীদার অর্থটা একটু দূরের। অধিকাংশ আলিমের কাছে এর মানে, যারা নিজ নিজ পাল এক রাখাল, এক বালতি আর এক খোঁয়াড়ে একসঙ্গে রাখে। তাবারী ও বাগাভী অবশ্য অর্থ করেন অংশীদার। ইয়াবগী প্রসঙ্গে মুয়াসসার যোগ করে, একজন অন্যজনের হক কেড়ে নিয়ে আর নিজের দিক থেকে ইনসাফ না করে তার উপর যুলম করে।"
          },
          {
            "en": "As-Sa'di explains why the rule holds: wrongdoing is a trait of the self, and the faith and righteous deeds that believers carry hold them back from it. Ma'arif al-Qur'an draws a practical warning from the clause. Rights are easily compromised between partners: one of them treats something as ordinary and goes ahead with it, and in reality it becomes a cause of sin. Partnership in dealings, it says, needs great caution.",
            "bn": "নিয়মটা কেন খাটে, সা'দী তা বুঝিয়ে দেন: যুলম মানুষের নফসের স্বভাব, আর মুমিনদের সঙ্গে থাকা ঈমান ও নেক আমলই তাদের এ থেকে ফিরিয়ে রাখে। মাআরিফুল কুরআন এখান থেকে একটা বাস্তব সতর্কবাণী বের করে। অংশীদারদের মধ্যে পারস্পরিক হক খুব সহজেই নষ্ট হয়। একজন কোনো কাজকে মামুলি ভেবে করে ফেলে, অথচ আসলে তা গুনাহর কারণ হয়ে দাঁড়ায়। তাই লেনদেনে অংশীদারি খুব সাবধানে চালাতে হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an also asks why a mere request is called wrongdoing, since asking is no crime. The request had the shape of asking, it answers, but the pressure behind it made it a taking by force. Whoever asks so that the other has no way out, by rank, presence or numbers, has usurped what he receives, even if it looks like a gift. It applies this to collectors for madrasas and mosques: only what is given willingly and cheerfully is lawful for them.",
            "bn": "মাআরিফুল কুরআন আরেকটি প্রশ্নও তোলে: কিছু চাওয়া তো অপরাধ নয়, তবে নিছক চাওয়াকে যুলম বলা হলো কেন? জবাব হলো, বাইরে থেকে সেটা অনুরোধ, কিন্তু পেছনের চাপ তাকে জোর করে কেড়ে নেওয়ায় পরিণত করেছিল। পদমর্যাদা, ব্যক্তিত্বের প্রভাব বা দল বেঁধে গিয়ে কেউ যদি এমনভাবে চায় যে অন্যজনের দেওয়া ছাড়া উপায় থাকে না, তবে উপহারের মতো দেখালেও সে আসলে জবরদখল করল। মাদরাসা আর মসজিদের চাঁদা যাঁরা তোলেন, তাঁদের বেলায়ও কথাটা খাটে: খুশিমনে স্বেচ্ছায় যা দেওয়া হয়, কেবল সেটুকুই তাঁদের জন্য হালাল।"
          }
        ]
      },
      {
        "h": {
          "en": "And How Few They Are",
          "bn": "আর তারা কতই না অল্প"
        },
        "p": [
          {
            "en": "Illa alladhina amanu wa 'amilu as-salihati wa qalilun ma hum: except those who believe and do righteous deeds, and few are they. At-Tabari weighs two views of ma: an added particle, few are they, or a noun, few are those you find. He relays Ibn Abbas (RA), through 'Ali ibn Abi Talha, as reading it few are those who are so, and Ibn Zayd: few are those who do not transgress. Al-Qurtubi and al-Baghawi take ma as added.",
            "bn": "ইল্লাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ওয়া কালীলুম মা হুম: তবে যারা ঈমান আনে আর নেক আমল করে, আর তারা অল্প। ছোট্ট মা শব্দটি নিয়ে তাবারী দুটি মত তুলনা করেন। এটা হতে পারে বাড়তি অব্যয়: আর তারা অল্প। আবার হতে পারে বিশেষ্য: আর এমন লোক তুমি অল্পই পাবে। আলী ইবন আবী তালহার সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর পাঠ আনেন: যারা এমন, তারা অল্প। আর ইবন যায়দ সোজা বলেন: যারা সীমালঙ্ঘন করে না, তারা অল্প। কুরতুবী ও বাগাভী মা-কে বাড়তি অব্যয় ধরেন।"
          },
          {
            "en": "As-Sa'di sets the clause beside 34:13, and few of My servants are grateful. Al-Qurtubi relays, without a chain, that 'Umar (RA) heard a man pray: O Allah, make me one of Your few servants. Asked what he meant, the man cited this verse, and 'Umar said of himself: everyone has more understanding than you, 'Umar. The number is a description, not a reason to give up: if those who keep from overreaching are few, the call is to be among them.",
            "bn": "সা'দী এ অংশটিকে রাখেন ৩৪:১৩ আয়াতের পাশে: আমার বান্দাদের মধ্যে কৃতজ্ঞ অল্পই। কুরতুবী কোনো সনদ ছাড়া একটি ঘটনা উল্লেখ করেন। উমর (রাঃ) শুনলেন, এক লোক দোয়া করছে: হে আল্লাহ, আমাকে তোমার অল্পসংখ্যক বান্দাদের একজন বানাও। কী বোঝাতে চাইছে জিজ্ঞেস করলে লোকটি এই আয়াতের কথা বলল। তখন উমর নিজেকে উদ্দেশ করে বললেন: সব মানুষই তোমার চেয়ে বেশি বোঝে, হে উমর! সংখ্যার কথাটা এখানে বর্ণনা, হাল ছেড়ে দেওয়ার কারণ নয়। বাড়াবাড়ি থেকে যারা বিরত থাকে তারা যদি অল্প হয়, তবে ডাকটা হলো তাদের দলে ভিড়ে যাওয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "Zanna Here Means Knowing",
          "bn": "যান্না এখানে জানা অর্থে"
        },
        "p": [
          {
            "en": "Wa zanna Dawudu annama fatannahu: and Dawud knew that We had only tried him. Zanna usually means to suppose, but here the commentators read it as certainty. At-Tabari glosses it 'alima, he knew, as does Qatada, and adds that the Arabs often use zann for knowledge that is not gained by sight. Al-Qurtubi gives ayqana, he was certain, from Abu 'Amr and al-Farra'. Al-Baghawi joins both senses, and the Muyassar has ayqana.",
            "bn": "ওয়া যান্না দাঊদু আন্নামা ফাতান্নাহ: আর দাঊদ বুঝল যে আমি তো তাকে পরীক্ষাই করেছি। যান্না শব্দের সাধারণ অর্থ ধারণা করা, কিন্তু তাফসীরকারেরা এখানে একে নিশ্চিত জানা অর্থে পড়েন। তাবারী অর্থ করেন আলিমা, অর্থাৎ সে জানল, কাতাদাও তা-ই বলেন। তাবারী যোগ করেন, চোখে দেখা থেকে আসেনি এমন জ্ঞান বোঝাতে আরবরা প্রায়ই যান্ন শব্দ ব্যবহার করে। কুরতুবী আবু আমর ও ফাররা থেকে অর্থ দেন আইকানা, সে নিশ্চিত হলো। বাগাভী দুটি অর্থই একসঙ্গে বলেন, আর মুয়াসসারেও আছে আইকানা।"
          },
          {
            "en": "Ibn Kathir and at-Tabari gloss fatannahu, from Ibn Abbas through 'Ali ibn Abi Talha, as ikhtabarnahu, We tested him. Al-Qurtubi records the readings. The common reading doubles the nun alone. 'Umar (RA) is reported to have read fattannahu, doubling both letters for emphasis. Qatada, 'Ubayd ibn 'Umayr and Ibn as-Samayfa' read fatanahu, with neither doubled, so that the two who came in are the ones who tried him.",
            "bn": "ফাতান্নাহ শব্দের অর্থ ইবন কাসীর ও তাবারী দেন ইবন আব্বাস (রাঃ) থেকে, আলী ইবন আবী তালহার সূত্রে: ইখতাবারনাহ, আমি তাকে যাচাই করেছি। কুরতুবী শব্দটির কিরাআতগুলো লিপিবদ্ধ করেন। প্রচলিত কিরাআতে কেবল নূন দ্বিত্ব। উমর (রাঃ) পড়েছিলেন বলে বর্ণিত আছে ফাত্তান্নাহ, জোর বোঝাতে দুটো অক্ষরই দ্বিত্ব। আর কাতাদা, উবাইদ ইবন উমাইর ও ইবনুস সামাইফা পড়েছেন ফাতানাহ, কোনোটিই দ্বিত্ব নয়। তখন কর্তা হয়ে যায় ভেতরে আসা সেই দুজন: তারাই তাঁকে পরীক্ষা করল।"
          },
          {
            "en": "What showed him it was a test? The Muyassar answers briefly: We tried him with this dispute. As-Sa'di says Allah arranged the case for him so that he would become alert. Ma'arif al-Qur'an points to the pair's strange conduct: such haste that they climbed the wall, then a defendant who sat silent and accepted the claim, though anyone who agreed had no need of a verdict. Some narrations, it notes, have them smile at each other and vanish; it adds, Allah knows best.",
            "bn": "পরীক্ষাটা যে পরীক্ষা, তিনি তা বুঝলেন কীভাবে? মুয়াসসার সংক্ষেপে জবাব দেয়: এই বিবাদ দিয়েই আমি তাকে পরীক্ষা করেছি। সা'দী বলেন, আল্লাহ মামলাটা তাঁর সামনে সাজিয়েছিলেন, যাতে তিনি সজাগ হন। মাআরিফুল কুরআন দৃষ্টি দেয় দুজনের অদ্ভুত আচরণে। এত তাড়া ছিল যে তারা দেয়াল টপকে ঢুকেছে। আবার বিবাদী চুপ করে বসে দাবিটা মেনে নিয়েছে, অথচ যে মেনেই নেয় তার রায় চাইতে আসার কোনো কারণই থাকে না। মাআরিফুল কুরআন আরও বলে, কিছু বর্ণনায় আছে তারা একে অন্যের দিকে তাকিয়ে হেসে অদৃশ্য হয়ে যায়। সঙ্গে যোগ করে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories Ibn Kathir Leaves Untold",
          "bn": "যে কাহিনি ইবন কাসীর বলেন না"
        },
        "p": [
          {
            "en": "Some books of tafsir tell a long story here, and Ibn Kathir names its source: most of it is taken from the isra'iliyyat, reports that came from the People of the Book, and nothing in it is established from the Prophet ﷺ that must be followed. The one hadith, narrated by Ibn Abi Hatim, has no sound chain, he says: it comes through Yazid ar-Raqashi from Anas, and Yazid, though righteous, is weak in hadith according to the imams.",
            "bn": "কিছু তাফসীরগ্রন্থ এখানে লম্বা একটি কাহিনি বলে, আর ইবন কাসীর তার উৎস চিহ্নিত করে দেন। তিনি বলেন, এর বেশির ভাগই ইসরাঈলিয়্যাত থেকে নেওয়া, অর্থাৎ আহলে কিতাবের কাছ থেকে আসা বর্ণনা। নবী ﷺ থেকে এ বিষয়ে এমন কিছু প্রমাণিত নয়, যা মানতে হবে। ইবন আবী হাতিম যে একটি হাদীস বর্ণনা করেছেন, তার সনদ সহীহ নয়। কারণ সেটা এসেছে ইয়াযীদ আর-রাকাশীর মাধ্যমে আনাস (রাঃ) থেকে। ইমামদের কাছে ইয়াযীদ নেককার মানুষ হলেও হাদীসের ক্ষেত্রে দুর্বল।"
          },
          {
            "en": "His counsel: it is better to keep to reciting the passage and to return its knowledge to Allah, for the Qur'an is true and what it contains is true. Al-Qurtubi is as firm: many reports have come about Dawud (AS) in this matter, most of them not sound and without connected chains, and no one should venture on them until their soundness is known. He quotes Ibn al-'Arabi calling their gravest claim false beyond doubt. This article does not retell them.",
            "bn": "এরপর তাঁর পরামর্শ: ভালো হলো অংশটুকু তিলাওয়াত করেই থেমে যাওয়া আর এর জ্ঞান আল্লাহর কাছে সোপর্দ করা, কারণ কুরআন সত্য, আর এতে যা আছে তা-ও সত্য। কুরতুবীও সমান দৃঢ়। তিনি বলেন, এ বিষয়ে দাঊদ (আঃ)-কে নিয়ে অনেক বর্ণনা ও কাহিনি এসেছে, যার বেশির ভাগই সহীহ নয়, সনদও অবিচ্ছিন্ন নয়। সেগুলোর বিশুদ্ধতা জানার আগে কারও সেদিকে পা বাড়ানো উচিত নয়। তিনি ইবনুল আরাবীর কথা উদ্ধৃত করেন, যিনি এসব বর্ণনার সবচেয়ে গুরুতর দাবিটিকে নিঃসন্দেহে বাতিল বলেছেন। এই লেখাও কাহিনিগুলো বলছে না।"
          },
          {
            "en": "At-Tabari and al-Baghawi, it must be said, do gather such reports, and one of them, from Wahb ibn Munabbih, itself marks parts of its telling with the words as the People of the Book claim. What the verse gives is enough to ponder: a trial recognised, forgiveness asked, a prostration and a return. At 38:25, Ibn Kathir explains the forgiven that as whatever came from him, adding a saying: the good deeds of the righteous are the misdeeds of those brought near.",
            "bn": "সোজাসুজি বলে রাখা দরকার, তাবারী ও বাগাভী এমন বর্ণনা জমা করেছেন। তার একটি, ওয়াহব ইবন মুনাব্বিহ থেকে, নিজেই তার কিছু অংশে চিহ্ন দিয়ে রেখেছে এই বলে: যেমনটা আহলে কিতাব দাবি করে। ভাবনার জন্য আয়াত যা দেয়, তা-ই যথেষ্ট: পরীক্ষা চিনে নেওয়া, ক্ষমা চাওয়া, সিজদা আর ফিরে আসা। ৩৮:২৫ আয়াতে যে বিষয়টি ক্ষমা করা হলো, ইবন কাসীর তার ব্যাখ্যা দেন: তাঁর কাছ থেকে যা প্রকাশ পেয়েছিল। সঙ্গে একটি প্রচলিত কথাও যোগ করেন: নেককারদের যা নেকি, নৈকট্যপ্রাপ্তদের জন্য তা-ও ত্রুটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fell Down Bowing, Then Returned",
          "bn": "রুকু অবস্থায় লুটিয়ে পড়া"
        },
        "p": [
          {
            "en": "Fa-staghfara rabbahu wa kharra raki'an wa anab: so he asked his Lord's forgiveness, fell down bowing and turned back. At-Tabari glosses kharra raki'an as he fell prostrate to Allah. Al-Qurtubi quotes Ibn al-'Arabi: the scholars do not differ that bowing here means prostration, since both are a bending; al-Baghawi gives the same reason. Al-Husayn ibn al-Fadl, asked whether one who bows can be said to fall, said no: he fell after bowing. Ibn Kathir allows that he bowed first, then prostrated.",
            "bn": "ফাসতাগফারা রাব্বাহু ওয়া খাররা রাকি'আঁও ওয়া আনাব: তখন সে তার রবের কাছে ক্ষমা চাইল, রুকু অবস্থায় লুটিয়ে পড়ল আর ফিরে এল। তাবারী খাররা রাকি'আন-এর অর্থ করেন: আল্লাহর উদ্দেশে সিজদায় লুটিয়ে পড়ল। কুরতুবী ইবনুল আরাবীর কথা আনেন: এখানে রুকু মানে সিজদা, এ নিয়ে আলিমদের কোনো মতভেদ নেই, কারণ দুটোতেই শরীর ঝোঁকে। বাগাভীও একই কারণ দেখান। হুসাইন ইবনুল ফাদলকে জিজ্ঞেস করা হয়েছিল, রুকুরত মানুষকে কি লুটিয়ে পড়া বলা যায়? তিনি বললেন, না। অর্থ হলো রুকুর পর তিনি লুটিয়ে পড়লেন। ইবন কাসীর সম্ভাবনা রাখেন যে তিনি আগে রুকু করেন, পরে সিজদা।"
          },
          {
            "en": "Anaba is the last word. At-Tabari: he returned to what pleases his Lord. As-Sa'di: he turned to Allah with sincere repentance and worship, having sought forgiveness, in his words, for what had come from him. The Muyassar calls the prostration a drawing near to Allah, followed by turning back to Him in repentance. The order of the four verbs is worth noticing: knowing comes first, then asking, then the body going down, and only then the return.",
            "bn": "শেষ শব্দটি আনাব। তাবারীর মতে, তিনি ফিরে গেলেন রবের সন্তুষ্টির দিকে। সা'দী বলেন, খাঁটি তওবা আর ইবাদত নিয়ে তিনি আল্লাহর দিকে ফিরলেন, আর এর আগে ইস্তিগফার করলেন, তাঁর ভাষায়, নিজের কাছ থেকে যা প্রকাশ পেয়েছিল তার জন্য। মুয়াসসার সিজদাটিকে বলে আল্লাহর নৈকট্যের জন্য সিজদা, তারপর তওবা করে তাঁর দিকে ফেরা। চারটি ক্রিয়ার ক্রম খেয়াল করার মতো। প্রথমে বোঝা, তারপর চাওয়া, তারপর শরীর নুইয়ে পড়া, আর সবশেষে ফিরে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prostration Ibn Abbas Saw",
          "bn": "ইবন আব্বাস (রাঃ) যে সিজদা দেখেছেন"
        },
        "p": [
          {
            "en": "The verse carries a mark of prostration in the mushaf. In Sahih al-Bukhari 1069, Ibn Abbas (RA) said: \"Sad is not one of the compulsory prostrations, but I saw the Prophet ﷺ prostrating in it.\" In Sahih al-Bukhari 4807, al-'Awwam said: \"I asked Mujahid about the prostration in Sad. He said: I asked Ibn Abbas, from where do you prostrate? He said: Do you not recite, and among his offspring, Dawud and Sulayman, and those are the ones whom Allah guided, so follow their guidance? Dawud was among those your Prophet ﷺ was commanded to follow, so the Messenger of Allah ﷺ prostrated in it.\"",
            "bn": "মুসহাফে এ আয়াতে সিজদার চিহ্ন আছে। সহীহ বুখারী ১০৬৯-এ ইবন আব্বাস (রাঃ) বলেন: \"সোয়াদ বাধ্যতামূলক সিজদাগুলোর একটি নয়, তবে আমি নবী ﷺ-কে এতে সিজদা করতে দেখেছি।\" সহীহ বুখারী ৪৮০৭-এ আওয়াম বলেন: \"আমি মুজাহিদকে সোয়াদের সিজদা সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, আমি ইবন আব্বাসকে জিজ্ঞেস করেছিলাম, আপনি কোথা থেকে এ সিজদা করেন? তিনি বললেন, তুমি কি পড়ো না, আর তার বংশধরদের মধ্যে দাঊদ ও সুলাইমান, এবং এরাই তারা যাদের আল্লাহ হিদায়াত দিয়েছেন, কাজেই তুমি তাদের পথ অনুসরণ করো? দাঊদ ছিলেন তাঁদের একজন, যাঁদের অনুসরণ করতে তোমাদের নবী ﷺ আদিষ্ট ছিলেন। তাই আল্লাহর রাসূল ﷺ এতে সিজদা করেছেন।\""
          },
          {
            "en": "Ibn Abbas's answer ties the reader's prostration to Dawud (AS) through 6:84 and 6:90. Ibn Kathir notes that the imams differ over the standing of this prostration; that belongs to the books of law, and no ruling is given here. On the story itself, no commentator read for this verse attaches a sound hadith, as Ibn Kathir says outright. What reaches the reader soundly is the prostration, not a tale.",
            "bn": "ইবন আব্বাস (রাঃ)-এর জবাব পাঠকের সিজদাকে ৬:৮৪ ও ৬:৯০ আয়াতের মাধ্যমে দাঊদ (আঃ)-এর সঙ্গে জুড়ে দেয়। ইবন কাসীর জানান, এ সিজদার মর্যাদা নিয়ে ইমামদের মধ্যে মতভেদ আছে। সে প্রশ্নের জায়গা ফিকহের কিতাব, আর এ লেখা কোনো ফতোয়া দিচ্ছে না। কাহিনির ব্যাপারে, এ আয়াতের জন্য পড়া কোনো তাফসীরকারই কোনো সহীহ হাদীস যুক্ত করেননি, ইবন কাসীর তা স্পষ্ট ভাষায়ই বলেছেন। পাঠকের কাছে বিশুদ্ধ সূত্রে যা পৌঁছেছে তা একটি সিজদা, কোনো কাহিনি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hear the Second Man Too",
          "bn": "দ্বিতীয় জনের কথাও শুনুন"
        },
        "p": [
          {
            "en": "A general narration, not tied to this verse, puts the lesson into words. In Jami' at-Tirmidhi 1331, 'Ali (RA) narrated: \"The Messenger of Allah ﷺ said to me: When two men bring their case to you, do not judge for the first until you hear what the other says; then you will know how to judge.\" 'Ali said: \"I remained a judge after that.\" At-Tirmidhi graded it hasan. Al-Qurtubi cites a similar wording in his discussion of this verse.",
            "bn": "একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, শুনানির শিক্ষাটা ভাষায় ধরে রেখেছে। জামে তিরমিযী ১৩৩১-এ আলী (রাঃ) বর্ণনা করেন: \"আল্লাহর রাসূল ﷺ আমাকে বললেন: দুজন লোক তোমার কাছে বিচার চাইলে দ্বিতীয়জনের কথা না শোনা পর্যন্ত প্রথমজনের পক্ষে রায় দিয়ো না। তখন তুমি বুঝতে পারবে কীভাবে বিচার করতে হয়।\" আলী বলেন: \"এরপর থেকে আমি বিচারকই থেকে গেছি।\" তিরমিযী একে হাসান বলেছেন। কুরতুবীও এ আয়াতের আলোচনায় কাছাকাছি শব্দে কথাটি এনেছেন।"
          },
          {
            "en": "This needs saying plainly. The partner who overreached is a figure in a case brought before Dawud (AS); the verse describes what it describes, and it licenses nothing against any living person or community. It gives no ground to suspect every partner, or to treat someone as guilty because another complained first. Its own exception still stands: those who believe and do good do not overreach. The questions it leaves are the reader's own: do I take more than my share, and does my judging ever turn me back to my Lord?",
            "bn": "আরও একটি কথা সোজাসুজি বলা দরকার। যে অংশীদার বাড়াবাড়ি করেছিল, সে দাঊদ (আঃ)-এর সামনে আনা এক মামলার চরিত্র। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে, এর ভিত্তিতে আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। প্রত্যেক অংশীদারকে সন্দেহ করার, কিংবা অন্যজন আগে নালিশ করেছে বলে কাউকে দোষী ধরে নেওয়ার কোনো ভিত্তিও এখানে নেই। আয়াতের নিজের ব্যতিক্রমটাও রয়ে গেছে: যারা ঈমান আনে আর নেক আমল করে, তারা বাড়াবাড়ি করে না। যে প্রশ্নগুলো এটি রেখে যায়, তা কেবল পাঠকের নিজের জন্য। আমি কি নিজের ভাগের বেশি নিই? আর আমার বিচার করা কি কখনো আমাকে রবের দিকে ফিরিয়ে আনে?"
          }
        ]
      }
    ]
  },
  "38:26": {
    "sections": [
      {
        "h": {
          "en": "Called by Name, Then Charged",
          "bn": "নাম ধরে ডাক, তারপর দায়িত্ব"
        },
        "p": [
          {
            "en": "Ya Dawudu: O Dawud. The verse is thirty Arabic words and opens with a direct address, which at-Tabari fills out as: and We said to Dawud. It comes after a run of praise. In 38:20 Allah says He strengthened his kingdom and gave him wisdom and decisive speech, and 38:25 closes with nearness to Him and a good place of return. The charge comes only then, to a man already honoured.",
            "bn": "ইয়া দাঊদু: হে দাঊদ। আয়াতটি আরবিতে ত্রিশ শব্দের, আর শুরু হয়েছে সরাসরি সম্বোধনে। তাবারী এর আগে উহ্য কথাটা খুলে বলেন: আর আমি দাঊদকে বললাম। এর আগে একটানা প্রশংসা চলেছে। ৩৮:২০ আয়াতে আল্লাহ বলেন, তিনি তাঁর রাজত্ব মজবুত করেছিলেন, আর তাঁকে দিয়েছিলেন হিকমত ও মীমাংসাকারী বক্তব্য। ৩৮:২৫ আয়াত শেষ হয় আল্লাহর নৈকট্য আর উত্তম প্রত্যাবর্তনস্থলের কথায়। দায়িত্বের কথা আসে এরপরই, এমন একজন মানুষের কাছে, যাঁকে আগেই সম্মানিত করা হয়েছে।"
          },
          {
            "en": "The verse moves in four steps. A fact: We have made you a khalifah on earth. A command: so judge between people with truth. A prohibition with its reason: do not follow desire, lest it lead you astray from Allah's way. Then a warning that reaches past Dawud (AS): those who stray from Allah's way will have a severe punishment, because they forgot the Day of Account. The fa, so, at the head of fa-hkum ties the duty to the appointment.",
            "bn": "আয়াতটি চারটি ধাপে এগোয়। প্রথমে একটি বাস্তবতা: আমি তোমাকে পৃথিবীতে খলীফা বানিয়েছি। তারপর হুকুম: কাজেই মানুষের মাঝে সত্য দিয়ে বিচার করো। তারপর নিষেধ, সঙ্গে তার কারণ: প্রবৃত্তির অনুসরণ করো না, নইলে তা তোমাকে আল্লাহর পথ থেকে সরিয়ে দেবে। শেষে আসে এক সতর্কবাণী, যা দাঊদ (আঃ)-কে ছাড়িয়ে সবার কাছে পৌঁছায়: যারা আল্লাহর পথ থেকে সরে যায়, হিসাবের দিনকে ভুলে যাওয়ার কারণে তাদের জন্য আছে কঠিন আযাব। ফাহকুম শব্দের শুরুর ফা অক্ষরটি, যার অর্থ কাজেই, দায়িত্বকে নিয়োগের সঙ্গে বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Successor to Whom, by Whose Command",
          "bn": "কার উত্তরসূরি, কার আদেশে"
        },
        "p": [
          {
            "en": "At-Tabari reads khalifah as succession: We made you a successor on earth after those of Our messengers who came before you, a judge among its people. Al-Qurtubi widens the line of predecessors: We gave you rule so that you would command the right and forbid the wrong, and so succeed the prophets and righteous leaders before you. At-Tabari also relays from as-Suddi a shorter gloss, that Allah gave him kingship on earth, and the Muyassar joins both glosses: We made you a successor and gave you rule there.",
            "bn": "তাবারী খলীফা শব্দটিকে উত্তরাধিকার অর্থে নেন: তোমার আগে আমার যে রাসূলরা এসেছিলেন, তাঁদের পরে আমি তোমাকে পৃথিবীতে উত্তরসূরি বানিয়েছি, সেখানকার মানুষের বিচারক হিসেবে। কুরতুবী পূর্বসূরিদের তালিকা আরেকটু বড় করেন: আমি তোমাকে রাজত্ব দিয়েছি, যাতে তুমি সৎকাজের আদেশ দাও আর অসৎকাজে নিষেধ করো, আর এভাবে তোমার আগের নবী ও নেককার নেতাদের স্থলাভিষিক্ত হও। তাবারী সুদ্দী থেকে আরও সংক্ষিপ্ত এক ব্যাখ্যা আনেন: আল্লাহ তাঁকে পৃথিবীতে রাজত্ব দিয়েছিলেন। মুয়াসসার দুই ব্যাখ্যাকে মিলিয়ে বলে: আমি তোমাকে উত্তরসূরি বানিয়েছি, আর সেখানে রাজত্ব দিয়েছি।"
          },
          {
            "en": "Others stress the authority behind the role rather than the line of those before. Al-Baghawi glosses khalifah as the person who manages the affairs of the servants by Our command. As-Sa'di explains it as the person through whom religious and worldly rulings are carried out on earth. Ma'arif al-Qur'an renders the word Our khalifah, listing caliph, deputy, successor and vicegerent as its range, and refers the reader back to its discussion of the word under al-Baqarah. On every reading the title is a trust handed down, not a rank owned.",
            "bn": "অন্যরা জোর দেন পূর্বসূরিদের ধারার চেয়ে এই পদের পেছনের কর্তৃত্বের উপর। বাগাভীর ব্যাখ্যায় খলীফা সেই ব্যক্তি, যিনি আমার আদেশে বান্দাদের কাজকর্ম পরিচালনা করেন। সা'দী বলেন, খলীফা সেই, যার মাধ্যমে পৃথিবীতে দ্বীনি ও দুনিয়াবি ফয়সালা কার্যকর হয়। মাআরিফুল কুরআন শব্দটির অর্থ করে আমার খলীফা। এর অর্থের পরিধিতে রাখে খলীফা, প্রতিনিধি, উত্তরসূরি ও স্থলাভিষিক্তকে, আর পাঠককে পাঠিয়ে দেয় সূরা বাকারায় শব্দটির আলোচনার দিকে। যে ব্যাখ্যাই ধরা হোক, উপাধিটা হাতে তুলে দেওয়া এক আমানত, নিজের মালিকানার কোনো পদমর্যাদা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Needs Knowledge and Power",
          "bn": "সত্যের জন্য চাই জ্ঞান ও সামর্থ্য"
        },
        "p": [
          {
            "en": "Fa-hkum bayna an-nasi bil-haqq: so judge between people with truth. At-Tabari glosses it as with justice and fairness, as does the Muyassar; al-Qurtubi, al-Baghawi and as-Sa'di say with justice. Al-Qurtubi adds that the imperative is a command of obligation. He calls the verse the root of the law of judging and sets beside it 5:49, judge between them by what Allah has sent down, 4:105, that you may judge between people by what Allah has shown you, and 5:8, be upright for Allah, witnesses in justice.",
            "bn": "ফাহকুম বাইনান নাসি বিল হাক্ক: কাজেই মানুষের মাঝে সত্য দিয়ে বিচার করো। তাবারী এর অর্থ করেন ন্যায় ও ইনসাফের সঙ্গে, মুয়াসসারও তাই। কুরতুবী, বাগাভী ও সা'দী বলেন, ন্যায়ের সঙ্গে। কুরতুবী যোগ করেন, এই আদেশ ওয়াজিব অর্থে। তিনি আয়াতটিকে বিচারব্যবস্থার মূল ভিত্তি বলেন, আর এর পাশে রাখেন তিনটি আয়াত। ৫:৪৯: আল্লাহ যা নাযিল করেছেন তা দিয়ে তাদের মাঝে বিচার করো। ৪:১০৫: যাতে আল্লাহ তোমাকে যা দেখিয়েছেন তা দিয়ে মানুষের মাঝে বিচার করো। আর ৫:৮: আল্লাহর জন্য অটল থাকো, ন্যায়ের সাক্ষী হয়ে।"
          },
          {
            "en": "As-Sa'di asks what such justice takes, and answers in one sentence: it cannot be done except with knowledge of what is required, knowledge of what actually happened, and the power to carry the right into effect. A judge who knows the rule but not the facts judges a case that never happened. One who knows the facts but not the rule guesses. One who knows both but cannot act leaves the wronged where they were. The command to judge with truth quietly asks for all three.",
            "bn": "এমন ন্যায়বিচারের জন্য কী লাগে, সা'দী সে প্রশ্ন তোলেন, আর একটি বাক্যে উত্তর দেন: যা ওয়াজিব তার জ্ঞান, আসলে কী ঘটেছে তার জ্ঞান, আর হককে কার্যকর করার সামর্থ্য, এ তিনটি ছাড়া তা সম্ভব নয়। যে বিচারক বিধান জানেন কিন্তু ঘটনা জানেন না, তিনি এমন মামলার রায় দেন যা আসলে ঘটেইনি। যিনি ঘটনা জানেন কিন্তু বিধান জানেন না, তিনি আন্দাজে চলেন। আর যিনি দুটোই জানেন কিন্তু কার্যকর করতে পারেন না, তাঁর কাছে মজলুম যেখানে ছিল সেখানেই থেকে যায়। সত্য দিয়ে বিচারের হুকুম নিঃশব্দে এই তিনটিই চায়।"
          },
          {
            "en": "Al-Qurtubi draws a further ruling from the verse, stating it plainly: the verse bars a judge from ruling on his private knowledge alone. His reason is the same danger the verse names. If judges could rule on what they say they know, any of them who wished to protect a friend or ruin an enemy would simply claim to know. He relays that Abu Bakr said he would not take a man for a prescribed penalty he saw himself until someone else testified to it.",
            "bn": "কুরতুবী আয়াত থেকে আরেকটি বিধান বের করেন, স্পষ্ট ভাষায়: এ আয়াতের কারণে বিচারক শুধু নিজের ব্যক্তিগত জানা দিয়ে রায় দিতে পারবেন না। কারণটা সেই বিপদই, যার কথা আয়াত বলছে। বিচারকরা যদি নিজেদের দাবি করা জ্ঞান দিয়ে রায় দিতে পারতেন, তবে কেউ বন্ধুকে বাঁচাতে বা শত্রুকে ধ্বংস করতে চাইলে শুধু বলে দিতেন, আমি জানি। তিনি বর্ণনা করেন, আবু বকর (রাঃ) বলেছিলেন: কাউকে আল্লাহর নির্ধারিত কোনো দণ্ডযোগ্য অপরাধে নিজের চোখে দেখলেও আমি তাকে ধরব না, যতক্ষণ না আমি ছাড়া অন্য কেউ সাক্ষ্য দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Quiet Pull on a Verdict",
          "bn": "রায়ের উপর নিঃশব্দ টান"
        },
        "p": [
          {
            "en": "Wa-la tattabi'i al-hawa: and do not follow desire. At-Tabari ties it to judging: do not prefer your own inclination over truth and justice when deciding between them, and so swerve. Al-Qurtubi defines the desire meant as that which goes against Allah's command. Then fa-yudillaka, lest it lead you astray: at-Tabari explains that following desire would bend you from the road Allah made for the people of faith. Al-Qurtubi calls that road the way to Paradise; the Muyassar calls it Allah's religion and law.",
            "bn": "ওয়া লা তাত্তাবি'ইল হাওয়া: আর প্রবৃত্তির অনুসরণ করো না। তাবারী একে বিচারের সঙ্গে বেঁধে দেন: তাদের মাঝে ফয়সালা করতে গিয়ে নিজের ঝোঁককে হক ও ন্যায়ের উপর প্রাধান্য দিয়ো না, তাতে তুমি সঠিক পথ থেকে সরে যাবে। কুরতুবী বলেন, এখানে সেই প্রবৃত্তির কথা, যা আল্লাহর আদেশের বিরুদ্ধে যায়। তারপর ফাইউদিল্লাকা, নইলে তা তোমাকে পথভ্রষ্ট করবে। তাবারীর ব্যাখ্যায়, প্রবৃত্তির অনুসরণ তোমাকে সেই পথ থেকে বাঁকিয়ে দেবে, যা আল্লাহ ঈমানদারদের জন্য বানিয়েছেন। কুরতুবী সেই পথকে বলেন জান্নাতের পথ। মুয়াসসার বলে আল্লাহর দ্বীন ও শরীয়ত।"
          },
          {
            "en": "As-Sa'di names what the pull looks like: leaning towards one party out of kinship, friendship or affection, or out of dislike for the other. Al-Qurtubi draws nearly the same list from the verse: a judge may not incline to either litigant for kinship, hope of some benefit, companionship, friendship or any other cause of leaning. Most of what the two lists name is not open corruption. It is a bias that can sit in an honest heart, unnoticed by its owner.",
            "bn": "বাস্তবে এই টান দেখতে কেমন, সা'দী তা নাম ধরে বলেন: আত্মীয়তা, বন্ধুত্ব বা ভালোবাসার কারণে একটি পক্ষের দিকে ঝুঁকে পড়া, কিংবা অন্য পক্ষের প্রতি বিদ্বেষের কারণে। কুরতুবীও আয়াত থেকে প্রায় একই তালিকা বের করেন: আত্মীয়তা, কোনো সুবিধার আশা, সাহচর্য, বন্ধুত্ব বা ঝোঁক তৈরি করে এমন অন্য কোনো কারণে বিচারক দুই পক্ষের কারও দিকে হেলতে পারেন না। দুই তালিকার বেশির ভাগই খোলাখুলি দুর্নীতি নয়। এ এমন পক্ষপাত, যা একজন সৎ মানুষের মনেও বাসা বাঁধতে পারে, আর সে নিজে টেরও পায় না।"
          },
          {
            "en": "Al-Qurtubi then relays two reports about Umar ibn al-Khattab, without chains. From Layth: two litigants came before Umar and he sent them away, then again, and only on their third coming did he decide. Asked why, he said he had found in himself for one of them something he did not find for the other, and waited until it had gone. From ash-Sha'bi: Umar and Ubayy had a dispute and went to Zayd ibn Thabit, who offered Umar his cushion. Umar said: this is your first injustice; seat me and him alike.",
            "bn": "এরপর কুরতুবী উমর ইবনুল খাত্তাব (রাঃ) সম্পর্কে দুটি বর্ণনা আনেন, সনদ ছাড়া। লাইস থেকে: দুই বিবদমান ব্যক্তি উমর (রাঃ)-এর কাছে এলে তিনি তাদের ফিরিয়ে দেন, আবারও ফিরিয়ে দেন, তৃতীয়বার আসার পর ফয়সালা করেন। কারণ জানতে চাইলে বলেন, একজনের জন্য মনের ভেতর এমন কিছু টের পেয়েছিলাম যা অন্যজনের জন্য পাইনি, তাই সেটা চলে যাওয়া পর্যন্ত অপেক্ষা করেছি। শা'বী থেকে: উমর ও উবাই (রাঃ)-এর মধ্যে বিরোধ হলে তাঁরা যায়দ ইবন সাবিত (রাঃ)-এর কাছে যান। যায়দ উমরকে নিজের গদির দিকে ইশারা করেন। উমর বলেন: এটাই তোমার প্রথম অবিচার। আমাকে আর তাঁকে একই জায়গায় বসাও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Forgotten, and When",
          "bn": "কী ভুলে গেল, আর কবে"
        },
        "p": [
          {
            "en": "The verse ends: those who stray from Allah's way will have a severe punishment, bima nasu yawma al-hisab. At-Tabari explains the straying as swerving from the truth Allah laid down for His servants and told them to act on; as-Sa'di adds, especially the deliberate among them. The last clause divides the commentators, because yawm al-hisab, the Day of Account, can attach either to the punishment or to what was forgotten.",
            "bn": "আয়াতের শেষ: যারা আল্লাহর পথ থেকে সরে যায় তাদের জন্য আছে কঠিন আযাব, বিমা নাসূ ইয়াওমাল হিসাব। তাবারী পথ থেকে সরে যাওয়ার ব্যাখ্যা দেন এভাবে: আল্লাহ বান্দাদের জন্য যে হক নির্ধারণ করেছেন আর যার উপর আমল করতে বলেছেন, তা থেকে হেলে পড়া। সা'দী জুড়ে দেন: বিশেষ করে তাদের মধ্যে যারা জেনেশুনে করে। শেষ অংশ নিয়ে মুফাসসিররা ভাগ হয়ে যান। কারণ ইয়াওমুল হিসাব, অর্থাৎ হিসাবের দিন, কথাটা আযাবের সঙ্গেও যুক্ত হতে পারে, আবার যা ভুলে যাওয়া হয়েছে তার সঙ্গেও।"
          },
          {
            "en": "Ikrimah, cited by at-Tabari, Ibn Kathir and al-Baghawi, calls it a case of moving a phrase forward: they will have a severe punishment on the Day of Account for what they forgot. At-Tabari follows this, saying the Day of Account belongs with the severe punishment, and that what they forgot was Allah's command, meaning they abandoned judging with justice and obeying Him. Al-Baghawi attributes the same reordering to as-Suddi as well, with the same sense of abandoning just judgement.",
            "bn": "তাবারী, ইবন কাসীর ও বাগাভী ইকরিমা থেকে উদ্ধৃত করেন, এখানে শব্দ আগে-পিছে করা হয়েছে। অর্থ দাঁড়ায়: তারা যা ভুলে গেছে তার কারণে হিসাবের দিন তাদের জন্য কঠিন আযাব। তাবারী এ মতই নেন। তিনি বলেন, হিসাবের দিন কথাটা কঠিন আযাবের সঙ্গে যুক্ত। আর তারা ভুলে গিয়েছিল আল্লাহর আদেশ, অর্থাৎ ন্যায়বিচার আর আল্লাহর আনুগত্য ছেড়ে দিয়েছিল। বাগাভী এই আগে-পিছের ব্যাখ্যা সুদ্দীর নামেও উল্লেখ করেন, একই অর্থে: ন্যায়বিচার ছেড়ে দেওয়া।"
          },
          {
            "en": "Ibn Kathir weighs it differently. He relays from as-Suddi that the punishment is for neglecting to work for the Day of Account, so that the Day itself is what was forgotten, and he says this reading runs closer to the apparent sense of the verse. Al-Baghawi adds that they abandoned faith in the Day, and az-Zajjaj that they abandoned working for it. Al-Qurtubi keeps both: they gave up believing in it, or acting for it, and so became like those who forget.",
            "bn": "ইবন কাসীর ভিন্নভাবে বিচার করেন। তিনি সুদ্দী থেকে আনেন, আযাব হবে হিসাবের দিনের জন্য যে আমল করার কথা ছিল তা অবহেলা করার কারণে। তাহলে ভুলে যাওয়া জিনিসটা হলো হিসাবের দিন নিজেই। ইবন কাসীর বলেন, এই ব্যাখ্যা আয়াতের বাহ্যিক অর্থের সঙ্গে বেশি মেলে। বাগাভী আরও বলেন: তারা হিসাবের দিনের উপর ঈমান ছেড়ে দিয়েছিল। যাজ্জাজের ব্যাখ্যাও আনেন: তারা সেদিনের জন্য আমল ছেড়ে দিয়েছিল। কুরতুবী দুটোই রাখেন: তারা সেদিনের উপর ঈমান ছেড়েছে, অথবা সেদিনের জন্য আমল ছেড়েছে, ফলে ভুলে যাওয়া লোকের মতো হয়ে গেছে।"
          },
          {
            "en": "Both readings agree that the forgetting is a leaving, not a slip of memory: at-Tabari, al-Baghawi and al-Qurtubi all gloss nasu as taraku, they left. As-Sa'di draws the thread back to the judge: had they remembered the Day, and had fear of it settled in their hearts, they would not have leaned with the desire that tempts. On his reading the remedy for desire sits in the same verse as the warning: a judge who keeps the reckoning in view has less room to be pulled.",
            "bn": "দুই ব্যাখ্যাই একমত যে এখানে ভুলে যাওয়া মানে ছেড়ে দেওয়া, স্মৃতির ভুল নয়। তাবারী, বাগাভী ও কুরতুবী সবাই নাসূ শব্দের অর্থ করেন তারাকূ, অর্থাৎ ছেড়ে দিয়েছে। সা'দী সুতোটা আবার বিচারকের কাছে ফিরিয়ে আনেন: তারা যদি সেদিনকে মনে রাখত, আর তার ভয় অন্তরে বসে যেত, তবে ফিতনায় ফেলা প্রবৃত্তির সঙ্গে ঝুঁকে পড়ত না। তাঁর ব্যাখ্যায় প্রবৃত্তির চিকিৎসা আর সতর্কবাণী একই আয়াতে রাখা। যে বিচারক হিসাবের দিনকে চোখের সামনে রাখেন, তাঁকে টেনে নেওয়ার জায়গা কমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Even a Prophet-King Is Told",
          "bn": "নবী-রাজাকেও বলে দেওয়া হলো"
        },
        "p": [
          {
            "en": "A prohibition addressed to a prophet is a command, not an accusation. The verse does not say that Dawud (AS) had followed desire; it tells him what his office requires, much as 33:1 opens, O Prophet, fear Allah. Al-Qurtubi records two views on when it was said, without choosing: when Allah honoured him with prophethood, or after Allah turned to him and forgave him, as 38:25 records. Either way the text sets it right after Allah's word that Dawud has nearness to Him and a good place of return.",
            "bn": "কোনো নবীকে উদ্দেশ করে দেওয়া নিষেধাজ্ঞা হুকুম, অভিযোগ নয়। আয়াত বলছে না যে দাঊদ (আঃ) প্রবৃত্তির অনুসরণ করেছিলেন। তাঁর পদ কী দাবি করে, আয়াত তা বলে দিচ্ছে, যেমন ৩৩:১ আয়াত শুরু হয়: হে নবী, আল্লাহকে ভয় করুন। কখন এ কথা বলা হয়েছিল, তা নিয়ে কুরতুবী দুটি মত উল্লেখ করেন, কোনোটি বেছে নেন না। এক মতে, আল্লাহ যখন তাঁকে নবুওয়াত দিয়ে সম্মানিত করেন। আরেক মতে, আল্লাহ তাঁর দিকে ফিরে তাঁকে ক্ষমা করার পরে, যার কথা ৩৮:২৫ আয়াতে আছে। যেভাবেই হোক, কুরআন এ কথা রেখেছে আল্লাহর সেই ঘোষণার ঠিক পরে, যে তাঁর কাছে দাঊদের জন্য আছে নৈকট্য আর উত্তম প্রত্যাবর্তনস্থল।"
          },
          {
            "en": "Ibn Kathir reads the verse as counsel from Allah to those entrusted with authority: that they judge between people by the truth He sent down and not turn from it. The Muyassar closes with almost the same sentence. Ibn Kathir then relays, through Ibn Abi Hatim, a conversation between the Umayyad caliph al-Walid ibn Abd al-Malik and Ibrahim Abu Zur'ah, a man who had read the earlier scripture. Al-Walid asked whether a caliph is called to account. Abu Zur'ah asked leave to speak and was granted safety.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন যাদের হাতে কর্তৃত্ব দেওয়া হয়েছে তাদের প্রতি আল্লাহর উপদেশ হিসেবে: তারা যেন আল্লাহর নাযিল করা হক দিয়ে মানুষের মাঝে বিচার করে, তা থেকে সরে না যায়। মুয়াসসারও প্রায় একই বাক্যে শেষ করে। এরপর ইবন কাসীর ইবন আবী হাতিমের সূত্রে একটি কথোপকথন আনেন। উমাইয়া খলীফা ওয়ালীদ ইবন আবদুল মালিক কথা বলছিলেন ইবরাহীম আবু যুর'আর সঙ্গে, যিনি আগের কিতাবও পড়েছিলেন। ওয়ালীদ জানতে চাইলেন, খলীফার কি হিসাব নেওয়া হবে? আবু যুর'আ কথা বলার অনুমতি চাইলেন, আর তাঁকে নিরাপত্তা দেওয়া হলো।"
          },
          {
            "en": "He said: O Commander of the Believers, are you more honoured by Allah, or Dawud? Allah gave him prophethood and khilafah together, then warned him in His Book, and he recited this verse. If the man who held both offices, praised in the verses just before, was told that desire would lead him astray and that forgetting the reckoning brings punishment, no lesser holder of any office is beyond the question al-Walid asked.",
            "bn": "তিনি বললেন: হে আমীরুল মুমিনীন, আল্লাহর কাছে আপনি বেশি সম্মানিত, নাকি দাঊদ? আল্লাহ তাঁকে নবুওয়াত আর খিলাফত দুটোই একসঙ্গে দিয়েছিলেন, তারপর নিজের কিতাবে তাঁকে সতর্ক করেছেন। এ বলে তিনি এই আয়াত তিলাওয়াত করলেন। যাঁর হাতে দুটো পদই ছিল, ঠিক আগের আয়াতগুলোতে যাঁর প্রশংসা, তাঁকেও যদি বলা হয় প্রবৃত্তি তাঁকে পথভ্রষ্ট করবে, আর হিসাব ভুলে গেলে আছে আযাব, তবে তাঁর চেয়ে ছোট কোনো পদের মালিকই ওয়ালীদের সেই প্রশ্নের বাইরে নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pulpits of Light for the Just",
          "bn": "ন্যায়পরায়ণদের জন্য নূরের মিম্বার"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a sound hadith to it. A general narration on justice can stand beside it, though not tied to the verse. Muslim (1827) records from Abdullah ibn Amr that the Prophet ﷺ said: \"Those who act justly will be with Allah on pulpits of light, at the right hand of the Most Merciful, Mighty and Majestic, and both His hands are right; those who are just in their judgement, with their families, and in whatever they are given charge of.\" (our translation)",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবু ন্যায়বিচার নিয়ে একটি সাধারণ বর্ণনা এর পাশে রাখা যায়, এই কথা মনে রেখে যে এটি আয়াতের সঙ্গে সরাসরি যুক্ত নয়। মুসলিম (১৮২৭) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"ন্যায়পরায়ণরা আল্লাহর কাছে নূরের মিম্বারে থাকবে, পরম দয়াময়, মহিমান্বিত ও মহান আল্লাহর ডান দিকে, আর তাঁর দুই হাতই ডান হাত। তারা সেই লোক, যারা নিজেদের বিচারে, নিজেদের পরিবারে আর যে দায়িত্ব তাদের দেওয়া হয় তাতে ন্যায় করে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith widens the circle the verse draws around Dawud (AS). Justice there is in judgement, but also in one's family and in whatever one is put in charge of. Ma'arif al-Qur'an makes a related point from the verse itself: when anyone is to be placed in a position of public or private responsibility, the first thing to look for is fear of Allah, concern for the life to come, and character, because no law, however well made, can hold back a self that desire rules.",
            "bn": "আয়াতটি দাঊদ (আঃ)-কে ঘিরে যে বৃত্ত আঁকে, হাদীসটি তা আরও বড় করে দেয়। ন্যায় শুধু বিচারের আসনে নয়, পরিবারেও, আর যেকোনো দায়িত্বে যা কারও হাতে তুলে দেওয়া হয়। মাআরিফুল কুরআন আয়াত থেকেই কাছাকাছি একটি কথা বলে। সরকারি হোক বা ব্যক্তিগত, কাউকে কোনো দায়িত্বের পদে বসানোর সময় প্রথমে দেখতে হবে তার অন্তরে আল্লাহর ভয় আছে কি না, আখিরাতের চিন্তা আছে কি না, আর তার চরিত্র কেমন। কারণ আইন যত ভালোই হোক, প্রবৃত্তি যে মনের রাজা, তাকে কোনো আইন আটকে রাখতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Small Seat of Judgement",
          "bn": "বিচারের প্রতিটি ছোট আসন"
        },
        "p": [
          {
            "en": "Most readers will never sit on a bench, yet nearly everyone judges. A mother settles a fight between two children, one of them her favourite. A manager decides whose report is right, and one author once crossed him. A teacher marks two papers and knows whose family is whose. As-Sa'di's three needs hold at that size too: know what is owed, find out what actually happened, then act on it. His list of pulls is the list a parent or manager should check first.",
            "bn": "বেশির ভাগ পাঠক কখনো বিচারকের আসনে বসবেন না, তবু প্রায় সবাই কোনো না কোনো বিচার করেন। মা দুই সন্তানের ঝগড়া মেটান, আর তাদের একজন তাঁর বেশি আদরের। ম্যানেজার ঠিক করেন কার রিপোর্ট সঠিক, আর রিপোর্টের একজন লেখক একবার তাঁর সঙ্গে ঝামেলা করেছিলেন। শিক্ষক দুটি খাতা দেখেন, আর জানেন কে কোন পরিবারের। সা'দীর তিনটি শর্ত এই ছোট পরিসরেও খাটে: কী পাওনা তা জানুন, আসলে কী ঘটেছে তা খুঁজে বের করুন, তারপর সে অনুযায়ী কাজ করুন। তাঁর টানের তালিকাটাই একজন বাবা-মা বা ম্যানেজারের আগে মিলিয়ে দেখা উচিত।"
          },
          {
            "en": "Umar's habit in al-Qurtubi's report gives a practical step: when you feel the pull, wait until it has gone before you decide. And the verse supplies the reason to bother, the Day of Account, when every decision is weighed. What the verse does not do is hand anyone a verdict on others. It does not name any present-day ruler, judge or official, and it licenses no one to brand a living person among those who stray. It is a mirror held up to whoever holds any authority, beginning with the reader.",
            "bn": "কুরতুবীর বর্ণনায় উমর (রাঃ)-এর অভ্যাস থেকে একটা কাজের পরামর্শ মেলে: মনে টান টের পেলে সেটা চলে যাওয়া পর্যন্ত অপেক্ষা করুন, তারপর সিদ্ধান্ত নিন। আর এত কষ্ট কেন, আয়াতই তার কারণ বলে দেয়: হিসাবের দিন, যেদিন প্রতিটি সিদ্ধান্ত মাপা হবে। তবে আয়াতটি কাউকে অন্যদের উপর রায় দেওয়ার হাতিয়ার দেয় না। আজকের কোনো শাসক, বিচারক বা কর্মকর্তার নাম এতে নেই। কোনো জীবিত মানুষকে পথভ্রষ্টদের দলে ফেলে দেওয়ার অনুমতিও এ আয়াত কাউকে দেয় না। যার হাতেই কোনো কর্তৃত্ব আছে, এ আয়াত তার সামনে ধরা এক আয়না, আর সে আয়নায় প্রথমে তাকানোর কথা পাঠকের নিজেরই।"
          }
        ]
      }
    ]
  },
  "38:28": {
    "sections": [
      {
        "h": {
          "en": "Thirteen Words, Two Questions",
          "bn": "তেরো শব্দে দুটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Am naj'alu alladhina amanu wa 'amilu s-salihati ka-l-mufsidina fi l-ard, am naj'alu l-muttaqina ka-l-fujjar: or should We treat those who believe and do righteous deeds like the corrupters in the land? Or should We treat the God-fearing like the wicked? Thirteen Arabic words hold two questions, and both open with the same two words, am naj'alu, or shall We make. The speaker is Allah and the verb is His. What is asked about is not how people rank each other but how He will deal with them.",
            "bn": "আম নাজআলুল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি কাল মুফসিদীনা ফিল আরদি, আম নাজআলুল মুত্তাকীনা কাল ফুজ্জার: যারা ঈমান এনেছে ও সৎকাজ করেছে, তাদের কি আমি দুনিয়ায় বিপর্যয় সৃষ্টিকারীদের মতো করে দেব? নাকি মুত্তাকীদের করে দেব পাপাচারীদের মতো? আরবিতে মাত্র ১৩টি শব্দ, তার ভেতরে দুটি প্রশ্ন। দুটোই শুরু হয়েছে একই দুটি শব্দে: আম নাজআলু, নাকি আমি করে দেব। কথা বলছেন আল্লাহ, ক্রিয়াটিও তাঁর। মানুষ একে অপরকে কোন আসনে বসায়, প্রশ্ন তা নিয়ে নয়। প্রশ্ন হলো, তিনি নিজে তাদের সঙ্গে কেমন আচরণ করবেন।"
          },
          {
            "en": "Al-Qurtubi introduces the verse with thumma wabbakhahum, then He rebuked them, so for him the questions are reproach, not enquiry. He also explains the particle. The mim of am, he says, is sila, a connective, and the sense is a-naj'alu, shall We make, with the plain interrogative. At-Tabari's paraphrase begins with that same a-naj'alu, and so does the Muyassar's. In all three commentators the verse is a question; al-Qurtubi alone names its tone, and the tone he names is rebuke.",
            "bn": "কুরতুবী আয়াতটির সূচনা করেন এই কথায়: সুম্মা ওয়াব্বাখাহুম, তারপর তিনি তাদের ভর্ৎসনা করলেন। তাঁর কাছে তাই প্রশ্ন দুটি কিছু জানতে চাওয়ার জন্য নয়, তিরস্কারের জন্য। 'আম' শব্দটির ব্যাখ্যাও তিনি দেন। তাঁর মতে এর মীম অক্ষরটি সিলা, অর্থাৎ বাড়তি সংযোজক। আসল অর্থ দাঁড়ায় আ-নাজআলু, আমি কি করে দেব, সাধারণ প্রশ্নের রূপে। তাবারীর ব্যাখ্যাও শুরু হয় ঠিক এই আ-নাজআলু দিয়ে, মুয়াসসারেরটাও। তিনজনের কাছেই আয়াতটি প্রশ্ন। তবে এর সুর কী, তা আলাদা করে বলেছেন কেবল কুরতুবী, আর সেই সুর ভর্ৎসনার।"
          },
          {
            "en": "The two questions are built alike, but they are not one question said twice. In the first pair each side is known by what it does: believing and doing righteous deeds, against spreading corruption in the land. The second pair is given single names, al-muttaqin and al-fujjar, the God-fearing and the wicked. None of the commentaries fetched for this verse remarks on the arrangement, so it is noted here simply as the wording. How the commentators define each of the four names is set out in the sections below.",
            "bn": "দুটি প্রশ্নের গড়ন এক রকম, তবু একই প্রশ্ন দুবার বলা হয়নি। প্রথম জোড়ায় দুই পক্ষকে চেনা যায় তাদের কাজে: একদিকে ঈমান আনা আর সৎকাজ করা, অন্যদিকে দুনিয়ায় বিপর্যয় ছড়ানো। দ্বিতীয় জোড়া এসেছে এক শব্দের নামে: আল-মুত্তাকীন আর আল-ফুজ্জার, আল্লাহভীরু আর পাপাচারী। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এই বিন্যাস নিয়ে কিছু বলেনি, তাই এখানে শব্দগুলো শুধু যেমন আছে তেমন দেখানো হলো। চারটি নামের প্রত্যেকটি তাফসীরকারেরা কীভাবে ব্যাখ্যা করেছেন, তা আসছে পরের অংশগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between the Judge and the Book",
          "bn": "বিচারক আর কিতাবের মাঝখানে"
        },
        "p": [
          {
            "en": "The verse stands inside the story of Dawud (AS). The phrase those who believe and do righteous deeds has already been heard in 38:24, in the scene of the two disputants: many partners wrong each other, except those who believe and do righteous deeds, and how few they are. In 38:26 Dawud is told to judge between people with truth and not to follow desire, and that verse closes on those who stray from Allah's way for having forgotten the Day of Account. Then 38:27 says the heaven, the earth and what lies between them were not created aimlessly.",
            "bn": "আয়াতটি দাঊদ (আঃ)-এর কাহিনির ভেতরে। 'যারা ঈমান এনেছে ও সৎকাজ করেছে' কথাটা পাঠক আগেই শুনেছেন ৩৮:২৪ আয়াতে, দুই বিবাদীর ঘটনায়: শরীকদের অনেকেই একে অপরের উপর যুলম করে, তবে যারা ঈমান এনেছে ও সৎকাজ করেছে তারা ছাড়া, আর তারা কতই না কম। ৩৮:২৬ আয়াতে দাঊদ (আঃ)-কে বলা হয় মানুষের মাঝে সত্য দিয়ে বিচার করতে, প্রবৃত্তির পেছনে না চলতে। সে আয়াত শেষ হয় তাদের কথায়, যারা হিসাবের দিনকে ভুলে গিয়ে আল্লাহর পথ থেকে সরে যায়। এরপর ৩৮:২৭ বলে, আকাশ, পৃথিবী আর এ দুয়ের মাঝে যা আছে, কিছুই অনর্থক সৃষ্টি হয়নি।"
          },
          {
            "en": "In that order the passage moves from a human ruler charged to judge with truth, to the purpose of creation, to this verse, which asks how Allah Himself will deal with two kinds of people. 38:29 follows with the blessed Book sent down to be pondered, and 38:30 returns to the story with Sulayman (AS). The article on 38:29 has already traced Ibn Kathir's argument from these verses to a coming realm of recompense, and it is not repeated here. This article stays with the wording of 38:28.",
            "bn": "এই ক্রমে পড়লে অংশটি এগোয় এভাবে: প্রথমে একজন মানুষ-শাসক, যাঁকে সত্য দিয়ে বিচারের দায়িত্ব দেওয়া হয়েছে; তারপর সৃষ্টির উদ্দেশ্য; তারপর এই আয়াত, যা জানতে চায় আল্লাহ নিজে দুই ধরনের মানুষের সঙ্গে কেমন আচরণ করবেন। এরপর ৩৮:২৯ আয়াতে আসে সেই বরকতময় কিতাবের কথা, যা নাযিল হয়েছে গভীরভাবে ভাবার জন্য। ৩৮:৩০ আয়াতে কাহিনি আবার ফেরে সুলাইমান (আঃ)-কে নিয়ে। এসব আয়াত থেকে ইবন কাসীর যে যুক্তি টেনে প্রতিদানের আরেক জগতের কথা বলেন, ৩৮:২৯-এর প্রবন্ধে তা আগেই এসেছে, এখানে আর ফেরানো হলো না। এ প্রবন্ধ থাকবে ৩৮:২৮-এর শব্দগুলোর সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Written Out",
          "bn": "যে উত্তর লিখে দেওয়া হলো"
        },
        "p": [
          {
            "en": "A question like this carries its answer, and the commentators write it out. Ibn Kathir: la naf'alu dhalika, We do not do that, and they are not equal before Allah. Al-Baghawi ends his note with nearly the same words: la naj'alu dhalika, We do not make it so. The Muyassar: fa-la yastawuna 'inda Allah, they are not equal before Allah; rather Allah rewards the believers who fear Him and punishes the corrupters, whom it calls al-ashqiya', the wretched. Ma'arif al-Qur'an puts it shortly: this can never be.",
            "bn": "এমন প্রশ্নের ভেতরেই উত্তর থাকে, আর তাফসীরকারেরা সেই উত্তর লিখে দিয়েছেন। ইবন কাসীর বলেন: লা নাফআলু যালিকা, আমি তা করি না; আল্লাহর কাছে তারা সমান নয়। বাগাভী তাঁর ব্যাখ্যা শেষ করেন প্রায় একই কথায়: লা নাজআলু যালিকা, আমি তেমন করি না। মুয়াসসার বলে: ফালা ইয়াসতাওয়ূনা ইনদাল্লাহ, আল্লাহর কাছে তারা সমান নয়। বরং আল্লাহ তাঁকে ভয় করে চলা মুমিনদের প্রতিদান দেন আর শাস্তি দেন বিপর্যয়কারীদের, যাদের মুয়াসসার বলে আল-আশকিয়া, হতভাগার দল। মাআরিফুল কুরআন কথাটা বলে সংক্ষেপে: এ কখনো হতে পারে না।"
          },
          {
            "en": "As-Sa'di frames the verse by the thought it is meant to stop. Let no one ignorant of Allah's wisdom suppose, he writes, that Allah would make the two equal in His judgement; then, paraphrasing the verse in Allah's own voice, he says such a thing is not fitting to Our wisdom and Our judgement. The Muyassar uses the same pair of nouns: this equalising is not fitting to the hikma of Allah and to His hukm. The two words are built on the same letters, h-k-m: hikma is wisdom, and hukm is judgement.",
            "bn": "সা'দী আয়াতটিকে দেখেন একটি ভুল ধারণা ঠেকানোর দিক থেকে। তিনি লেখেন: আল্লাহর হিকমত সম্পর্কে অজ্ঞ কেউ যেন এমন ধারণা না করে যে আল্লাহ তাঁর বিচারে এ দুই দলকে সমান করে দেবেন। তারপর আল্লাহর জবানিতেই আয়াতের মর্ম তুলে ধরে বলেন: এটা আমার হিকমত ও আমার হুকুমের উপযুক্ত নয়। মুয়াসসারও একই জোড়া শব্দ ব্যবহার করে: এমন সমতা আল্লাহর হিকমত ও তাঁর হুকুমের সঙ্গে মানায় না। শব্দ দুটি একই অক্ষর হা-কাফ-মীম থেকে গড়া। হিকমত মানে প্রজ্ঞা, আর হুকুম মানে বিচার বা ফয়সালা।"
          },
          {
            "en": "Neither as-Sa'di nor the Muyassar separates the two nouns further, and nothing here is built on the difference. What as-Sa'di and al-Qurtubi make plain, each in a word, is that the supposition is not a neutral opinion. As-Sa'di's name for the one who holds it is al-jahil bi-hikmat Allah, the one ignorant of Allah's wisdom, and al-Qurtubi's word for the verse's tone is rebuke. One names where the thought comes from, the other how the verse meets it. The verse corrects the thought by asking it aloud, and leaves the listener to hear the answer.",
            "bn": "দুই শব্দের পার্থক্য সা'দী বা মুয়াসসার কেউই আর খুলে বলেননি, তাই এখানেও তার উপর কিছু দাঁড় করানো হলো না। তবে সা'দী আর কুরতুবী, দুজনেই এক শব্দে পরিষ্কার করে দেন যে এমন ধারণা নিরীহ কোনো মত নয়। যে এ ধারণা পোষণ করে, সা'দী তাকে বলেন আল-জাহিল বিহিকমাতিল্লাহ, আল্লাহর হিকমত সম্পর্কে অজ্ঞ। আর কুরতুবী আয়াতের সুরকে বলেন ভর্ৎসনা। একজন দেখান ধারণাটা কোথা থেকে আসে, অন্যজন দেখান আয়াত কীভাবে তার মোকাবিলা করে। আয়াতটি ধারণাটাকে প্রশ্নের আকারে জোরে উচ্চারণ করেই শুধরে দেয়, আর উত্তরটা শুনে নেওয়ার ভার ছেড়ে দেয় শ্রোতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Affirming, Doing, Refraining",
          "bn": "মেনে নেওয়া, আমল, বিরত থাকা"
        },
        "p": [
          {
            "en": "At-Tabari glosses all four names, and his glosses for the first pair can be read clause against clause. Those who believe and do righteous deeds are those who affirmed the truth of Allah and His Messenger, acted on what Allah commanded and stopped at what He forbade. The corrupters in the land are those who associate partners with Allah, disobey Him and oppose His command and His prohibition. Set side by side, affirmation faces shirk, acting on the command faces disobedience, and stopping at the prohibition faces opposing it.",
            "bn": "চারটি নামেরই ব্যাখ্যা দিয়েছেন তাবারী, আর প্রথম জোড়ার ব্যাখ্যা দুটি পাশাপাশি রাখলে অংশ ধরে ধরে মিলিয়ে পড়া যায়। যারা ঈমান এনেছে ও সৎকাজ করেছে, তারা সেই লোক যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে, আল্লাহর আদেশ মতো আমল করেছে আর তাঁর নিষেধের সামনে থেমেছে। দুনিয়ায় বিপর্যয় সৃষ্টিকারী তারা, যারা আল্লাহর সঙ্গে শরিক করে, তাঁর নাফরমানি করে আর তাঁর আদেশ-নিষেধের বিরোধিতা করে। মিলিয়ে দেখলে সত্য বলে মানার মুখোমুখি দাঁড়ায় শিরক, আদেশ পালনের মুখোমুখি নাফরমানি, আর নিষেধে থেমে যাওয়ার মুখোমুখি নিষেধের বিরোধিতা।"
          },
          {
            "en": "Two things stand out in his wording. Belief, for at-Tabari, is not assent alone: the believing side is defined by what it did and by what it left undone. And the first item in his account of corruption in the land is associating partners with Allah; disobedience and opposition come after it. Read in that order, his list begins with a person's stance toward Allah and only then reaches conduct. The Muyassar keeps the first pair in the verse's own words and saves its gloss for the second.",
            "bn": "তাঁর ভাষা থেকে দুটি কথা চোখে পড়ে। তাবারীর কাছে ঈমান শুধু মনে মেনে নেওয়া নয়। ঈমানদার পক্ষকে তিনি চিনিয়েছেন তারা কী করেছে আর কী ছেড়ে দিয়েছে, তা দিয়ে। আবার দুনিয়ায় বিপর্যয়ের যে বিবরণ তিনি দেন, তার শুরুতেই আল্লাহর সঙ্গে শরিক করা; নাফরমানি আর বিরোধিতা আসে তার পরে। এই ক্রমে পড়লে তালিকাটা শুরু হয় আল্লাহর প্রতি মানুষের অবস্থান দিয়ে, তারপর পৌঁছায় তার আচরণে। মুয়াসসার প্রথম জোড়াকে আয়াতের নিজের শব্দেই রেখে দেয়, তার ব্যাখ্যা তুলে রাখে দ্বিতীয় জোড়ার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Obeying Him, Watching Him",
          "bn": "আনুগত্য আর সজাগ মন"
        },
        "p": [
          {
            "en": "For the second pair at-Tabari's gloss turns inward. The muttaqin are those who guarded against Allah by obeying Him, and raqabuhu, kept watch toward Him, so that they were wary of disobeying Him. The order in his sentence is obedience, then watchfulness, then wariness of sin. The fujjar, he says, are the disbelievers, al-muntahikin hurumat Allah, those who violate the sanctities of Allah, what He has made inviolable. His two glosses thus set those who guard themselves against those who violate.",
            "bn": "দ্বিতীয় জোড়ায় এসে তাবারীর ব্যাখ্যা ভেতরের দিকে মোড় নেয়। মুত্তাকী তারা, যারা আনুগত্যের মাধ্যমে আল্লাহকে ভয় করে চলেছে, আর রাকাবূহু, তাঁর ব্যাপারে সজাগ থেকেছে, ফলে তাঁর নাফরমানি থেকে সাবধান থেকেছে। তাঁর বাক্যের ক্রম এমন: প্রথমে আনুগত্য, তারপর সজাগ থাকা, তারপর গুনাহ থেকে সাবধানতা। আর ফুজ্জার, তাবারী বলেন, হলো কাফিররা, আল-মুনতাহিকীনা হুরুমাতিল্লাহ, যারা আল্লাহর মর্যাদাপূর্ণ সীমাগুলো লঙ্ঘন করে, যা তিনি অলঙ্ঘনীয় করেছেন। এভাবে তাঁর দুই ব্যাখ্যায় একদিকে আত্মরক্ষা, অন্যদিকে সীমা ভাঙা।"
          },
          {
            "en": "The Muyassar adds a noun to each side so that the second pair cannot be misread: ahl at-taqwa al-mu'minin, the people of taqwa who are believers, against ashab al-fujur al-kafirin, the people of wickedness who are disbelievers. Al-Baghawi's gloss is shorter still: the believers like the disbelievers. In at-Tabari, the Muyassar and al-Baghawi alike, the fujjar of this verse are disbelievers. None of them glosses the word here as a believer who has sinned, and the sections that follow keep to that.",
            "bn": "দ্বিতীয় জোড়া যেন ভুল বোঝা না যায়, সে জন্য মুয়াসসার দুই পক্ষের সঙ্গে একটি করে শব্দ জুড়ে দেয়: আহলুত তাকওয়া আল-মুমিনীন, তাকওয়ার অধিকারী মুমিনরা; আর আসহাবুল ফুজূর আল-কাফিরীন, পাপাচারে লিপ্ত কাফিররা। বাগাভীর ব্যাখ্যা আরও ছোট: মুমিনদের কাফিরদের মতো করা। তাবারী, মুয়াসসার আর বাগাভী, তিনজনের কাছেই এ আয়াতের ফুজ্জার মানে কাফির। এখানে কেউই শব্দটির ব্যাখ্যা দেননি গুনাহে জড়িয়ে পড়া কোনো মুমিন হিসেবে, আর পরের অংশগুলোও সে কথাই মেনে চলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions, or All Who Fear",
          "bn": "সাহাবীরা, নাকি সব মুত্তাকী"
        },
        "p": [
          {
            "en": "On whom the second question names, al-Qurtubi reports two views. Ibn 'Abbas (RA), he says, read it as: shall We make the Companions of Muhammad ﷺ like the disbelievers? The other view, introduced with qila, it is said, takes the verse as general: the God-fearing among the Muslims on one side, the wicked who are disbelievers on the other. Al-Qurtubi calls the general reading ahsan, the better, and gives a reason: it answers those who denied the resurrection and made the end of the obedient and the disobedient one and the same.",
            "bn": "দ্বিতীয় প্রশ্নে কাদের কথা বলা হয়েছে, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। তিনি জানান, ইবন আব্বাস (রাঃ) এর অর্থ করেছেন এভাবে: আমি কি মুহাম্মাদ ﷺ-এর সাহাবীদের কাফিরদের মতো করে দেব? অন্য মতটি তিনি আনেন কীলা, অর্থাৎ 'বলা হয়' শব্দ দিয়ে। এ মতে আয়াতটি ব্যাপক: একদিকে মুসলিমদের মধ্যে যারা মুত্তাকী, অন্যদিকে কাফির পাপাচারীরা। কুরতুবী এই ব্যাপক অর্থকে বলেন আহসান, অপেক্ষাকৃত উত্তম। কারণও দেন: এ অর্থ তাদের জবাব, যারা পুনরুত্থান অস্বীকার করত এবং আনুগত্যকারী ও নাফরমানের পরিণতিকে একই বলে ধরে নিত।"
          },
          {
            "en": "Al-Baghawi carries the Companions reading too, but with no name attached: qila, it is said, by the muttaqin He meant the Companions of Muhammad ﷺ. His own gloss before it is the general reading, the believers like the disbelievers. So the narrower reading reaches al-Qurtubi with Ibn 'Abbas's name and al-Baghawi without it, and al-Qurtubi himself prefers the wider. Both readings are kept here as the commentators give them, and this article does not choose between them.",
            "bn": "সাহাবীদের অর্থটি বাগাভীতেও আছে, তবে কারও নাম ছাড়া: কীলা, বলা হয়, মুত্তাকী বলতে এখানে মুহাম্মাদ ﷺ-এর সাহাবীদের বোঝানো হয়েছে। তার আগে তাঁর নিজের ব্যাখ্যাটি ব্যাপক অর্থের: মুমিনদের কাফিরদের মতো করা। ফলে সংকীর্ণ অর্থটি কুরতুবীর কাছে পৌঁছেছে ইবন আব্বাস (রাঃ)-এর নামসহ, বাগাভীর কাছে নাম ছাড়া, আর কুরতুবী নিজে বেছে নেন ব্যাপক অর্থটি। তাফসীরকারেরা যেভাবে দিয়েছেন, দুটি অর্থই এখানে সেভাবে রাখা হলো। এ প্রবন্ধ এদের কোনোটির পক্ষ নিচ্ছে না।"
          },
          {
            "en": "Al-Baghawi also relays an occasion of revelation from Muqatil: a claim the disbelievers of Quraysh made to the believers about their own share of good in the Hereafter. It comes from Muqatil alone, with no chain or collection given, and no other commentary fetched for this verse mentions it, so it is recorded here as a report and nothing is built on it. None of the commentaries fetched for this verse attaches a hadith to it either. What the verse means is drawn here from its wording and the glosses above.",
            "bn": "বাগাভী মুকাতিলের সূত্রে আয়াত নাযিলের একটি প্রেক্ষাপটও উল্লেখ করেন: আখিরাতে নিজেদের কল্যাণের ভাগ নিয়ে কুরাইশের কাফিরদের একটি দাবি, যা তারা মুমিনদের সামনে করেছিল। বর্ণনাটি কেবল মুকাতিলের, কোনো সনদ বা হাদীসগ্রন্থের উল্লেখ সেখানে নেই। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীরেও এর উল্লেখ নেই। তাই এটি শুধু একটি বর্ণনা হিসেবে এখানে রাখা হলো, এর উপর কিছু গড়া হলো না। সংগৃহীত তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে কোনো হাদীসও যুক্ত করেনি। আয়াতের অর্থ তাই এখানে নেওয়া হয়েছে এর শব্দ আর উপরের ব্যাখ্যাগুলো থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Thoughts the Verse Refuses",
          "bn": "দুটি ধারণার জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi finds a second target in the first question. He reports a group who held that the corrupter could be like the righteous, or even of higher rank, and he reads shall We make those who believe and do righteous deeds like the corrupters as a reply to them. He names the group; this article keeps only the claim. Beside his note on those who denied the resurrection, that gives two thoughts the verse answers in his reading: that the end of the obedient and the disobedient is one, and that the corrupter may stand level with the righteous or above.",
            "bn": "প্রথম প্রশ্নে কুরতুবী আরেকটি লক্ষ্যও দেখতে পান। তিনি একদল লোকের কথা বলেন, যারা মনে করত বিপর্যয় সৃষ্টিকারী সৎকর্মশীলের সমান হতে পারে, এমনকি তার চেয়ে উঁচু মর্যাদারও হতে পারে। 'যারা ঈমান এনেছে ও সৎকাজ করেছে, তাদের কি বিপর্যয়কারীদের মতো করব', এই প্রশ্নকে তিনি তাদের জবাব হিসেবে পড়েন। দলটির নাম তিনি বলেছেন; এ প্রবন্ধ শুধু তাদের দাবিটুকু রাখছে। পুনরুত্থান অস্বীকারকারীদের নিয়ে তাঁর কথাটা পাশে রাখলে কুরতুবীর পাঠে আয়াতটি দুটি ধারণার জবাব দেয়: আনুগত্যকারী আর নাফরমানের পরিণতি একই, আর বিপর্যয়কারী সৎকর্মশীলের সমান বা তার উপরেও দাঁড়াতে পারে।"
          },
          {
            "en": "The two thoughts differ. The first erases the difference after death; the second erases it in rank. Neither needs a school to hold it, and both can live quietly in a habit: the sense that a wrong hidden well enough will never be weighed, or that faith once professed is enough whatever one goes on to do. Against the first stands at-Tabari's taqwa, obedience kept by watching Allah and wary of what He forbids. Against the second stands the verse's own joining of belief with righteous deeds.",
            "bn": "দুই ধারণা আলাদা। প্রথমটি পার্থক্য মুছে দেয় মৃত্যুর পরে, দ্বিতীয়টি মুছে দেয় মর্যাদায়। কোনোটির জন্যই কোনো মতবাদের দরকার হয় না। দুটোই চুপচাপ বাসা বাঁধতে পারে অভ্যাসের ভেতরে। একটা হলো এই অনুভূতি যে ভালো করে লুকানো অন্যায় কখনো ওজন হবে না। আরেকটা হলো এই ভাবনা যে একবার মুখে ঈমানের কথা বললেই যথেষ্ট, পরে যা-ই করি না কেন। প্রথমটির বিপরীতে দাঁড়ায় তাবারীর তাকওয়া: আল্লাহর ব্যাপারে সজাগ থেকে করা আনুগত্য, যা তাঁর নিষেধ থেকে সাবধান থাকে। দ্বিতীয়টির বিপরীতে দাঁড়ায় আয়াতের নিজের কথা, যেখানে ঈমানের সঙ্গে জুড়ে আছে সৎকাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Names for Kinds, Not Neighbours",
          "bn": "শ্রেণির নাম, প্রতিবেশীর রায় নয়"
        },
        "p": [
          {
            "en": "The corrupters in the land and the wicked are named in this verse as kinds of people, and the commentators fetched for it define them as kinds: those who associate partners with Allah, disobey Him and oppose His command; the disbelievers who violate His sanctities. The verse describes what the text describes. It licenses nothing against any living person or community: no one is given leave by it to brand a neighbour a mufsid, a corrupter, or to count a colleague among the fujjar. The question is Allah's, and so is the treatment it asks about.",
            "bn": "এ আয়াতে দুনিয়ায় বিপর্যয় সৃষ্টিকারী আর পাপাচারী, দুটিই মানুষের শ্রেণির নাম। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোও এদের ব্যাখ্যা দিয়েছে শ্রেণি হিসেবেই: যারা আল্লাহর সঙ্গে শরিক করে, তাঁর নাফরমানি করে ও তাঁর আদেশের বিরোধিতা করে; আর সেই কাফিররা, যারা তাঁর মর্যাদাপূর্ণ সীমা লঙ্ঘন করে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। প্রতিবেশীকে মুফসিদ, অর্থাৎ বিপর্যয়কারী বলা বা সহকর্মীকে ফুজ্জারের দলে ফেলার ছাড়পত্রও এখানে নেই। প্রশ্নটা আল্লাহর, আর যে আচরণের কথা প্রশ্নে আছে, তা-ও তাঁরই।"
          },
          {
            "en": "Where the verse does reach the reader, it reaches him from inside. Its question is how Allah will deal with each kind, and the one person whose kind a reader can examine is himself. The God-fearing in at-Tabari's gloss are known by obedience, by keeping watch toward Allah and by wariness of disobeying Him, and none of these can be measured from across a street. A reader who uses the verse to sort others has turned its question around, away from the person it was facing.",
            "bn": "আয়াতটি পাঠকের কাছে পৌঁছায় ভেতর দিয়ে। এর প্রশ্ন হলো, আল্লাহ প্রত্যেক শ্রেণির সঙ্গে কেমন আচরণ করবেন। আর পাঠক যার শ্রেণি সত্যিই যাচাই করতে পারেন, সে একমাত্র মানুষ তিনি নিজে। তাবারীর ব্যাখ্যায় মুত্তাকীকে চেনা যায় আনুগত্যে, আল্লাহর ব্যাপারে সজাগ থাকায় আর তাঁর নাফরমানি থেকে সাবধানতায়। রাস্তার ওপার থেকে এর কোনোটাই মাপা যায় না। যে পাঠক অন্যদের ভাগ করতে আয়াতটি কাজে লাগান, তিনি প্রশ্নের মুখ ঘুরিয়ে দিয়েছেন। প্রশ্নটা যার দিকে তাকিয়ে ছিল, তার দিক থেকে সরে গেছে অন্যের দিকে।"
          },
          {
            "en": "What the verse gives such a reader is steadiness. Believing and doing right in places no one sees can feel like effort that counts for nothing, since the honest and the careless seem to pass the same kind of days. The verse answers that feeling with a question whose answer Ibn Kathir and the Muyassar spell out in the same words: they are not equal before Allah. As-Sa'di's warning applies here too. To suppose otherwise is not realism about the world; the one who supposes it is, in his words, ignorant of Allah's wisdom.",
            "bn": "এমন পাঠককে আয়াতটি দেয় স্থিরতা। লোকচক্ষুর আড়ালে ঈমান ধরে রাখা আর ঠিক কাজ করে যাওয়াকে কখনো কখনো মনে হয় বৃথা খাটুনি, কারণ সৎ আর বেপরোয়া মানুষের দিন তো একই রকম কাটে বলে মনে হয়। আয়াত এ অনুভূতির জবাব দেয় এমন এক প্রশ্নে, যার উত্তর ইবন কাসীর আর মুয়াসসার একই কথায় লিখে দিয়েছেন: আল্লাহর কাছে তারা সমান নয়। সা'দীর সতর্কবাণীও এখানে খাটে। অন্য কিছু ভাবা দুনিয়াকে বাস্তব চোখে দেখা নয়। যে এমন ভাবে, তাঁর ভাষায় সে আল্লাহর হিকমত সম্পর্কে অজ্ঞ।"
          }
        ]
      }
    ]
  },
  "38:29": {
    "sections": [
      {
        "h": {
          "en": "A Book Named Mid-Story",
          "bn": "কাহিনির মাঝে কিতাবের কথা"
        },
        "p": [
          {
            "en": "Kitabun anzalnahu ilayka mubarakun li-yaddabbaru ayatihi wa li-yatadhakkara ulu-l-albab: a Book We have sent down to you, blessed, that they may ponder its verses and that those of understanding may take heed. The verse opens on an indefinite noun with no subject stated. At-Tabari supplies it: and this Qur'an is a Book We have sent down to you, O Muhammad. The Muyassar reads it the same way: this that is revealed to you, O Messenger, is a blessed Book. In nine Arabic words the sender, the one addressed and the purpose are all named.",
            "bn": "কিতাবুন আনযালনাহু ইলাইকা মুবারাকুল লিইয়াদ্দাব্বারূ আয়াতিহী ওয়া লিইয়াতাযাক্কারা উলুল আলবাব: এক কিতাব, যা আমি তোমার কাছে নাজিল করেছি, বরকতময়, যাতে তারা এর আয়াতগুলো নিয়ে ভাবে আর বোধসম্পন্নরা উপদেশ নেয়। আয়াতের শুরুতে একটি অনির্দিষ্ট বিশেষ্য, কিন্তু কিসের কথা বলা হচ্ছে তা উহ্য। তাবারী সেটা পূরণ করে দেন: আর এই কুরআন এক কিতাব, হে মুহাম্মাদ, যা আমি তোমার কাছে নাজিল করেছি। মুয়াসসারও একই পথে পড়ে: হে রাসূল, তোমার কাছে যা ওহি করা হয়েছে, তা এক বরকতময় কিতাব। আরবি নয়টি শব্দেই প্রেরক, যাঁকে বলা হচ্ছে তিনি, আর উদ্দেশ্য, তিনটিরই নাম এসে গেছে।"
          },
          {
            "en": "Placement gives the verse its weight. Surah Sad has been telling the story of Dawud (AS): the two disputants in 38:23 and 38:24, his forgiveness in 38:25, and the charge in 38:26 to judge between people with truth and not follow desire. Then come two verses on creation and justice, then this verse, and 38:30 resumes the story: to Dawud We gave Sulayman (AS), an excellent servant, ever turning back. Nearby verses already read here: 38:18 on Dawud's glorification evening and morning, 38:34 on the trial of Sulayman, 38:37 on the builders and divers placed under his command.",
            "bn": "আয়াতটির ভার বোঝা যায় এর অবস্থান থেকে। সূরা সোয়াদ এতক্ষণ দাঊদ (আঃ)-এর কাহিনি বলছিল: ৩৮:২৩ ও ৩৮:২৪ আয়াতে বিবাদী দুজন, ৩৮:২৫ আয়াতে তাঁর ক্ষমা পাওয়া, আর ৩৮:২৬ আয়াতে নির্দেশ: মানুষের মধ্যে হক দিয়ে বিচার করো, প্রবৃত্তির পেছনে চলো না। এরপর সৃষ্টি আর ইনসাফ নিয়ে দুটি আয়াত, তারপর এই আয়াত। ৩৮:৩০ আবার কাহিনিতে ফেরে: দাঊদকে আমি দিলাম সুলাইমান (আঃ)-কে, কত উত্তম বান্দা, বারবার ফিরে আসেন রবের দিকে। কাছের যে আয়াতগুলো এখানে আগেই পড়া হয়েছে: ৩৮:১৮ আয়াতে সন্ধ্যা-সকালে দাঊদের তাসবীহ, ৩৮:৩৪ আয়াতে সুলাইমানের পরীক্ষা, ৩৮:৩৭ আয়াতে তাঁর অধীনে রাখা নির্মাতা আর ডুবুরিরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Creation Not Made in Vain",
          "bn": "অনর্থক নয় এই সৃষ্টি"
        },
        "p": [
          {
            "en": "38:27 states that the heaven, the earth and what is between them were not created batilan, aimlessly, and calls the contrary the assumption of those who disbelieve, with woe to them from the Fire. 38:28 asks whether those who believe and do righteous deeds will be treated like corrupters in the land, or the God-fearing like the wicked. Ibn Kathir, in the abridged English that covers 38:27 to 38:29, explains the first as the view of people who do not think the resurrection and the return will happen, and the second as His refusal, out of justice and wisdom, to treat the two alike.",
            "bn": "৩৮:২৭ আয়াত জানায়, আসমান, জমিন আর এ দুয়ের মাঝে যা আছে, কিছুই বাতিলান, অর্থাৎ অনর্থক সৃষ্টি হয়নি। উল্টো ধারণাটিকে আয়াতটি বলে কাফিরদের ধারণা, আর তাদের জন্য আগুনের দুর্ভোগের ঘোষণা দেয়। ৩৮:২৮ আয়াতের প্রশ্ন: যারা ঈমান আনে আর নেক আমল করে, তাদের কি জমিনে ফাসাদকারীদের মতো গণ্য করা হবে? মুত্তাকীদের কি পাপাচারীদের মতো? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য ৩৮:২৭, ৩৮:২৮ ও ৩৮:২৯ একসঙ্গে আলোচনা করে। প্রথম আয়াতের ধারণাকে তিনি বলেন তাদের ধারণা, যারা পুনরুত্থান আর প্রত্যাবর্তনে বিশ্বাস করে না। দ্বিতীয়টিকে বলেন আল্লাহর অস্বীকৃতি: নিজের ইনসাফ আর হিকমতের কারণে তিনি দুই দলকে এক করে দেখেন না।"
          },
          {
            "en": "From that refusal Ibn Kathir draws an argument. Evildoers are seen prospering in wealth, children and luxury until they die in that state, and oppressed believers die in grief and distress; so there must be another realm where the oppressed receive their right. Then he introduces our verse with the words: the Qur'an teaches sound aims based on a rational way of thinking. Ma'arif al-Qur'an, on 38:28, adds that the difference between believer and disbeliever concerns the rulings of the Hereafter, and that in this world a disbeliever may well have more comfort than a believer.",
            "bn": "এই অস্বীকৃতি থেকে ইবন কাসীর একটি যুক্তি দাঁড় করান। দেখা যায়, অন্যায়কারীরা ধন, সন্তান আর বিলাসে ফুলে-ফেঁপে ওঠে, আর সেই অবস্থাতেই মারা যায়। আবার মজলুম মুমিন দুঃখ আর কষ্ট নিয়ে দুনিয়া ছাড়ে। তাহলে এমন আরেক জগৎ থাকতেই হবে, যেখানে মজলুম তার হক ফিরে পাবে। এরপর তিনি আমাদের আয়াতটি আনেন এই কথা বলে: কুরআন সুস্থ চিন্তার ওপর দাঁড়ানো সঠিক লক্ষ্য শেখায়। মাআরিফুল কুরআন ৩৮:২৮ আয়াতের আলোচনায় যোগ করে, মুমিন আর কাফিরের এই পার্থক্য আখিরাতের বিধানের বেলায়। দুনিয়াতে একজন কাফির মুমিনের চেয়ে বেশি আরামে থাকতেই পারে।"
          },
          {
            "en": "Ma'arif goes on to say that the verse gives no ground for denying a disbeliever equal worldly rights: non-Muslim minorities living in an Islamic state under mutual pledges are to receive all human rights, equal to those of Muslims. That fits the plain rule this article keeps. 38:27 describes a belief and announces where it ends; it describes what the text describes and licenses nothing against any living person or community. The reader's work with it is inward: to ask whether he himself lives as though the world had no purpose.",
            "bn": "মাআরিফ আরও বলে, এ আয়াত থেকে কাফিরকে দুনিয়াবি সমান অধিকার থেকে বঞ্চিত করার কোনো যুক্তি মেলে না। পারস্পরিক চুক্তির অধীনে ইসলামী রাষ্ট্রে বসবাসকারী অমুসলিম সংখ্যালঘুরা মুসলিমদের সমান সব মানবাধিকার পাবে। এই প্রবন্ধ যে সোজা নিয়মটি মেনে চলে, কথাটি তার সঙ্গে মেলে। ৩৮:২৭ আয়াত একটি ধারণার বর্ণনা দেয় আর তার পরিণতি জানায়। পাঠ যা বর্ণনা করে, আয়াত তা-ই বর্ণনা করে, কিন্তু আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পাঠকের কাজ এখানে নিজের ভেতরে: আমি নিজে কি এমনভাবে বাঁচছি, যেন এ জগতের কোনো উদ্দেশ্য নেই?"
          }
        ]
      },
      {
        "h": {
          "en": "Much Good, Lasting Benefit",
          "bn": "অঢেল কল্যাণ, অফুরান উপকার"
        },
        "p": [
          {
            "en": "Mubarak, blessed, follows anzalnahu ilayka and describes the Book itself. Al-Baghawi glosses it briefly: much in its good and its benefit. As-Sa'di unfolds the same word at length. In it, he says, is abundant good and plentiful knowledge, every guidance out of misguidance, a cure for disease, and a light by which one sees in the darkness. It holds every ruling that those under obligation need, and conclusive proofs for every matter sought, so that it is, in his phrase, the greatest Book to reach the world since Allah brought the world into being.",
            "bn": "আনযালনাহু ইলাইকার পরে আসে মুবারাক, বরকতময়। শব্দটি কিতাবেরই বিশেষণ। বাগাভী অল্প কথায় এর ব্যাখ্যা দেন: যার কল্যাণ আর উপকার অনেক। সা'দী একই শব্দ খুলে বলেন বিস্তারে। তাঁর ভাষায়, এতে আছে অঢেল কল্যাণ আর প্রচুর জ্ঞান। আছে গোমরাহি থেকে বেরোনোর সব হিদায়াত, রোগের শিফা, আর এমন নূর, যার আলোয় অন্ধকারে পথ দেখা যায়। শরীয়তের দায় যাদের ওপর, তাদের প্রয়োজনীয় প্রতিটি বিধান এতে আছে। আছে প্রতিটি কাঙ্ক্ষিত বিষয়ের অকাট্য দলিল। ফলে তাঁর কথায়, আল্লাহ জগৎ সৃষ্টির পর থেকে জগতের কাছে আসা কিতাবগুলোর মধ্যে এটিই সবচেয়ে মহান।"
          },
          {
            "en": "As-Sa'di then ties the blessing to the next phrase. Its blessing and its good are reached, he writes, by pondering it, by contemplating its meanings, and by returning one's thought to them time after time. The order of the verse supports him: blessed, so that they may ponder. On his reading the blessing is not gathered by owning a copy or hearing it in the background. It is drawn out by a reader who stops, considers and comes back. That is a reason to carry one verse through the day rather than finish a page and close it.",
            "bn": "এরপর সা'দী বরকতকে জুড়ে দেন পরের কথাটির সঙ্গে। তিনি লেখেন, এর বরকত আর কল্যাণ পাওয়া যায় এ নিয়ে তাদাব্বুর করে, এর অর্থগুলো নিয়ে ভেবে, আর বারবার সেই ভাবনায় ফিরে গিয়ে। আয়াতের শব্দের ক্রমও তাঁর পক্ষে: বরকতময়, যাতে তারা ভাবে। তাঁর পাঠে বরকত জমা হয় না শুধু একটি কপি ঘরে রাখলে, কিংবা পেছনে তিলাওয়াত বাজতে থাকলে। বরকত বের করে আনেন সেই পাঠক, যিনি থামেন, ভাবেন, আবার ফিরে আসেন। তাই এক পৃষ্ঠা শেষ করে মুসহাফ বন্ধ করে দেওয়ার চেয়ে একটি আয়াত সারাদিন সঙ্গে রাখা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Thought That Ends in Deeds",
          "bn": "যে ভাবনা আমলে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Li-yaddabbaru is, as al-Qurtubi notes, li-yatadabbaru with the ta merged into the dal. The verse sets this pondering as the purpose of the sending down, and as-Sa'di says so outright: this is the wisdom of its revelation, that people ponder its verses, draw out their knowledge, and contemplate their secrets and their wisdoms. Al-Baghawi pairs the word with tafakkur: that they ponder its verses and reflect on them. The Muyassar also uses reflection, and then adds a second verb: and that they act on its guidance and what it points to.",
            "bn": "কুরতুবী জানান, লিইয়াদ্দাব্বারূ আসলে লিইয়াতাদাব্বারূ। তা বর্ণটি দালের মধ্যে মিশে গেছে। আয়াত এই তাদাব্বুরকেই নাজিলের উদ্দেশ্য বানিয়েছে। সা'দী সেটা সরাসরি বলেন: কিতাব নাজিলের হিকমত এই যে মানুষ এর আয়াত নিয়ে ভাববে, তা থেকে জ্ঞান বের করবে, এর রহস্য আর হিকমতগুলো নিয়ে চিন্তা করবে। বাগাভী শব্দটির পাশে রাখেন তাফাক্কুর: যাতে তারা এর আয়াতগুলো নিয়ে ভাবে আর চিন্তা করে। মুয়াসসারও চিন্তার কথা বলে, তারপর আরেকটি ক্রিয়া যোগ করে: আর যাতে তারা এর হিদায়াত আর নির্দেশনা অনুযায়ী আমল করে।"
          },
          {
            "en": "At-Tabari names the object of pondering more precisely. They are to ponder the proofs of Allah that the Book contains and the laws He laid down in it, and then take admonition and act on it. His sentence moves in three steps: thought, admonition, deed. Pondering in his gloss is not curiosity about a text. It is the first stage of a change, and it is unfinished until it reaches conduct. On this reading ayatihi, its verses, are not only lines to be understood but arguments to be answered and commands to be carried out.",
            "bn": "কী নিয়ে ভাবতে হবে, তাবারী তা আরও নির্দিষ্ট করে বলেন। কিতাবে আল্লাহর যে দলিল-প্রমাণ আছে, আর তিনি এতে যে বিধান দিয়েছেন, সেগুলো নিয়ে তারা ভাববে। তারপর উপদেশ নেবে আর সে অনুযায়ী আমল করবে। তাঁর বাক্যটি এগোয় তিনটি ধাপে: ভাবনা, উপদেশ, আমল। তাঁর ব্যাখ্যায় তাদাব্বুর কোনো লেখা নিয়ে নিছক কৌতূহল নয়। এটি বদলে যাওয়ার প্রথম ধাপ, আর আচরণে না পৌঁছানো পর্যন্ত তা অসম্পূর্ণ। এই পাঠে আয়াতিহী, অর্থাৎ এর আয়াতগুলো, শুধু বোঝার মতো কিছু বাক্য নয়। এগুলো এমন দলিল, যার জবাব দিতে হয়, আর এমন হুকুম, যা পালন করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "They Ponder, or You Ponder",
          "bn": "তারা ভাববে, নাকি তোমরা"
        },
        "p": [
          {
            "en": "At-Tabari records a difference among the reciters. Most of them read li-yaddabbaru, with ya: so that those to whom you were sent among your people, O Muhammad, may ponder this Qur'an. Abu Ja'far and 'Asim, he reports, read li-tadabbaru, with ta: so that you, O Muhammad, and your followers may ponder it. He does not prefer one over the other. Both, he says, are well-known readings, each sound in meaning, and whichever of them a reciter uses, he is correct. The common reading speaks about those he was sent to; the second speaks directly to him and his followers.",
            "bn": "তাবারী কারীদের মধ্যে একটি মতভেদ উল্লেখ করেন। অধিকাংশ কারী পড়েছেন লিইয়াদ্দাব্বারূ, ইয়া দিয়ে। অর্থ: হে মুহাম্মাদ, তোমার কওমের যাদের কাছে তোমাকে পাঠিয়েছি, তারা যেন এই কুরআন নিয়ে ভাবে। তাবারীর বর্ণনায় আবু জা'ফর আর আসিম পড়েছেন লিতাদাব্বারূ, তা দিয়ে। অর্থ: হে মুহাম্মাদ, তুমি আর তোমার অনুসারীরা যেন এ নিয়ে ভাবো। তিনি একটিকে অন্যটির ওপর প্রাধান্য দেন না। তাঁর মতে দুটিই প্রসিদ্ধ কিরাআত, দুটির অর্থই সঠিক, আর কারী যেটি দিয়েই পড়ুন, ঠিকই পড়লেন। প্রচলিত পাঠে আয়াত কথা বলে তাদের সম্পর্কে, যাদের কাছে তিনি প্রেরিত। দ্বিতীয় পাঠে সম্বোধন সরাসরি তাঁকে আর তাঁর অনুসারীদের।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give the second reading under other names. Al-Baghawi attributes li-tadabbaru, with a single ta and a light dal, to Abu Ja'far. Al-Qurtubi attributes it to Abu Hanifa and Shayba, calls it the reading of 'Ali (RA), and explains the form as li-tatadabbaru with one of the two ta letters dropped for ease. The reports differ in whom they name, and this article keeps each as given. On at-Tabari's account the two readings place the duty on both sides: on the people the Prophet ﷺ was sent to, and on him and those who followed him.",
            "bn": "কুরতুবী আর বাগাভী দ্বিতীয় কিরাআতটি আনেন অন্য নামে। বাগাভী বলেন, এক তা আর হালকা দাল দিয়ে লিতাদাব্বারূ পড়েছেন আবু জা'ফর। কুরতুবী এটিকে যুক্ত করেন আবু হানীফা আর শাইবার সঙ্গে, আর বলেন এটি আলী (রাঃ)-এর কিরাআত। শব্দরূপটিও তিনি খুলে বলেন: মূলে ছিল লিতাতাদাব্বারূ, উচ্চারণ সহজ করতে দুটি তা-র একটি বাদ পড়েছে। কার নাম আসে, এ নিয়ে বর্ণনাগুলো আলাদা। এই প্রবন্ধ প্রতিটিকে যেভাবে এসেছে সেভাবেই রাখে। তাবারীর ব্যাখ্যা ধরলে দুই কিরাআত মিলে দায়িত্বটা দুই দিকেই রাখে: যাদের কাছে নবী ﷺ প্রেরিত হয়েছিলেন তাদের ওপর, আর তাঁর ও তাঁর অনুসারীদের ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Letters Kept, Limits Lost",
          "bn": "হরফ মুখস্থ, সীমা বিস্মৃত"
        },
        "p": [
          {
            "en": "Ibn Kathir, in his Arabic tafsir, quotes al-Hasan al-Basri on this verse, by way of Ibn Abi Hatim: By Allah, pondering it is not memorising its letters while neglecting its limits, until one of them says, I have read the whole Qur'an, and the Qur'an is not seen in him, neither in his character nor in his deeds. The oath shows how strongly al-Hasan felt it. His target is not memorisation itself. It is memorisation that leaves the limits the Book sets untouched, so that a person carries the words and none of their effect.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে এ আয়াতের আলোচনায় ইবন আবী হাতিমের সূত্রে হাসান বসরীর কথা আনেন: আল্লাহর কসম, এর হরফগুলো মুখস্থ করে এর সীমাগুলো নষ্ট করা তাদাব্বুর নয়। এমনকি তাদের একজন বলে, আমি পুরো কুরআন পড়ে ফেলেছি, অথচ তার চরিত্রে বা আমলে কুরআনের কোনো ছাপ দেখা যায় না। কসম খেয়ে বলা থেকেই বোঝা যায়, কথাটা হাসানের কাছে কত ভারী ছিল। তাঁর আপত্তি মুখস্থ করা নিয়ে নয়। আপত্তি এমন মুখস্থ নিয়ে, যা কিতাবের বেঁধে দেওয়া সীমাগুলো ছুঁয়েও দেখে না। তখন মানুষ শব্দ বয়ে বেড়ায়, কিন্তু তার কোনো প্রভাব বয় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi carry a shorter saying of al-Hasan: the pondering of His verses is following them. Set beside the first, it makes his position plain. For him the sign that a verse has been pondered is that it is followed, and a reader may finish the whole Book and still not have done what this verse asks. His test is easy to apply at the end of a day: which verse I read this morning shows anywhere in what I did? None of the fetched commentaries on this verse attaches a hadith to it, so this article quotes none.",
            "bn": "কুরতুবী আর বাগাভী হাসানের আরও ছোট একটি উক্তি আনেন: তাঁর আয়াত নিয়ে তাদাব্বুর মানে সেগুলোর অনুসরণ। প্রথম উক্তির পাশে রাখলে তাঁর অবস্থান পরিষ্কার হয়ে যায়। তাঁর কাছে কোনো আয়াত নিয়ে তাদাব্বুর হয়েছে কি না, তার প্রমাণ হলো সেটি মেনে চলা। ফলে কেউ পুরো কিতাব খতম করেও এ আয়াতের দাবি পূরণ না করে থাকতে পারেন। দিনের শেষে এই পরীক্ষা নেওয়া সহজ: সকালে যে আয়াত পড়েছিলাম, আজকের কোনো কাজে কি তার ছাপ আছে? এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ প্রবন্ধেও কোনো হাদীস উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Reading Over Haste",
          "bn": "তাড়াহুড়ার চেয়ে ধীর তিলাওয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws two rulings from the verse. It is evidence, he says, that knowing the meanings of the Qur'an is obligatory, and evidence that tartil, measured recitation, is better than hadhdh, rapid reading, since pondering cannot properly take place in a rushed reading. He refers the reader to a fuller treatment in his book at-Tadhkar. His point is practical. Pondering has a pace of its own, and a reading that outruns the meanings cannot reach them, however many pages it covers.",
            "bn": "কুরতুবী আয়াত থেকে দুটি বিধান বের করেন। তাঁর মতে এটি দলিল যে কুরআনের অর্থ জানা ওয়াজিব। আবার এটি দলিল যে তারতীল, অর্থাৎ ধীরে থেমে থেমে পড়া, হায্য বা দ্রুত পড়ার চেয়ে উত্তম। কারণ তাড়াহুড়া করে পড়লে তাদাব্বুর ঠিকমতো হয় না। এ নিয়ে বিস্তারিত আলোচনার জন্য তিনি পাঠককে নিজের বই আত-তিযকারের দিকে পাঠান। কথাটা একেবারে কাজের। তাদাব্বুরের নিজস্ব একটা গতি আছে। যে তিলাওয়াত অর্থের আগে আগে ছুটে চলে, সে যত পৃষ্ঠাই পার হোক, অর্থের নাগাল পায় না।"
          },
          {
            "en": "As-Sa'di reaches the same place by his own route. The verse, he says, urges the pondering of the Qur'an and shows that it is among the best of deeds, and that a reading which includes pondering is better than swift recitation by which this aim is not achieved. Neither commentator forbids a long sitting or a completed reading of the whole. Both rank a slower reading that understands above a faster one that does not. For a reader with ten minutes, the verse's counsel is to spend them on fewer verses, understood.",
            "bn": "সা'দী নিজের পথে হেঁটে একই জায়গায় পৌঁছান। তিনি বলেন, আয়াতটি কুরআন নিয়ে তাদাব্বুরে উৎসাহ দেয়, আর দেখায় যে এটি শ্রেষ্ঠ আমলগুলোর একটি। আরও দেখায়, যে তিলাওয়াতে তাদাব্বুর আছে, তা এমন দ্রুত তিলাওয়াতের চেয়ে উত্তম, যাতে এই উদ্দেশ্য পূরণ হয় না। দুজনের কেউই লম্বা সময় বসে পড়তে বা পুরো কুরআন খতম করতে নিষেধ করেন না। দুজনেই বুঝে বুঝে ধীরে পড়াকে না বুঝে দ্রুত পড়ার ওপরে রাখেন। কারও হাতে ১০ মিনিট থাকলে আয়াতের পরামর্শ হলো: কম আয়াত পড়ুন, কিন্তু বুঝে পড়ুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heed Measured by the Mind",
          "bn": "বোধ যত, উপদেশ তত"
        },
        "p": [
          {
            "en": "Wa li-yatadhakkara ulu-l-albab: and that those of understanding may take heed. Ibn Kathir explains albab as the plural of lubb, which is the intellect, and the abridged English renders the phrase as those possessed of wisdom and reason. Al-Qurtubi adds that lubb is also given the plural alubb, citing a line of verse he attributes to Abu Talib and another of al-Kumayt. At-Tabari, after his own gloss, reports from as-Suddi: people of intellect among mankind. The Muyassar specifies people of sound minds, and as-Sa'di people of sound intellect.",
            "bn": "ওয়া লিইয়াতাযাক্কারা উলুল আলবাব: আর যাতে বোধসম্পন্নরা উপদেশ নেয়। ইবন কাসীর বলেন, আলবাব হলো লুব্বের বহুবচন, আর লুব্ব মানে আকল, বুদ্ধি। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটির অর্থ করা হয়েছে প্রজ্ঞা আর বিবেকের অধিকারী মানুষ। কুরতুবী যোগ করেন, লুব্বের আরেকটি বহুবচন আলুব্ব। প্রমাণ হিসেবে তিনি একটি পঙক্তি আনেন, যা তাঁর মতে আবু তালিবের, আর আরেকটি আনেন কুমাইতের। তাবারী নিজের ব্যাখ্যার পর সুদ্দী থেকে বর্ণনা করেন: মানুষের মধ্যে যারা বুদ্ধিমান। মুয়াসসার বলে সুস্থ বুদ্ধির মানুষ, আর সা'দীও বলেন সঠিক বুদ্ধির অধিকারীরা।"
          },
          {
            "en": "The verb is glossed in several directions. Al-Baghawi: that they take admonition. At-Tabari: that people of intellect take lesson from the signs in this Book, desist from the misguidance they persist in, and arrive at the right guidance and the way of truth it points them to. The Muyassar: that they remember what Allah has charged them with. As-Sa'di: by pondering the verses they recall every knowledge and every aim, which shows, he says, that a person's heed and benefit from this Book come in the measure of his intellect.",
            "bn": "ক্রিয়াটির ব্যাখ্যা এসেছে কয়েক দিক থেকে। বাগাভী: যাতে তারা নসিহত গ্রহণ করে। তাবারী: যাতে বুদ্ধিমানেরা এ কিতাবের আয়াত থেকে শিক্ষা নেয়, যে গোমরাহিতে তারা অটল হয়ে আছে তা থেকে ফিরে আসে, আর কিতাব যে হিদায়াত ও সঠিক পথ দেখায়, সেখানে পৌঁছে যায়। মুয়াসসার: যাতে আল্লাহ তাদের ওপর যে দায়িত্ব দিয়েছেন, তা তারা স্মরণ করে। সা'দী: আয়াত নিয়ে তাদাব্বুরের ফলে তারা প্রতিটি জ্ঞান আর প্রতিটি লক্ষ্য স্মরণে আনে। তাঁর মতে এ থেকে বোঝা যায়, এই কিতাব থেকে মানুষ যতটা উপদেশ আর উপকার পায়, তা তার বুদ্ধির মাপ অনুযায়ী।"
          },
          {
            "en": "As-Sa'di's last remark gives the verse its shape. Pondering is set as the purpose for everyone it reaches; taking heed is named for those of understanding, and the yield grows with the mind that brings itself to the verse. The blessing of 38:29 is not rationed. What a reader takes from it depends on what he brings: attention, slowness, and the will to let a verse change something. Choose one verse tonight, read it more than once, and ask what it asks of you tomorrow.",
            "bn": "সা'দীর শেষ কথাটিই আয়াতের গড়নটা ধরিয়ে দেয়। তাদাব্বুরকে বলা হয়েছে সবার জন্য উদ্দেশ্য, যার কাছেই কিতাব পৌঁছায়। কিন্তু উপদেশ নেওয়ার কথা বলা হয়েছে বোধসম্পন্নদের নামে, আর যে মন নিয়ে কেউ আয়াতের কাছে আসে, ফলও বাড়ে সেই মাপে। ৩৮:২৯ আয়াতের বরকত মেপে মেপে বিলানো হয় না। পাঠক কী পাবেন, তা নির্ভর করে তিনি কী নিয়ে আসেন তার ওপর: মনোযোগ, ধীরতা, আর একটি আয়াতকে নিজের ভেতরে কিছু বদলাতে দেওয়ার ইচ্ছা। আজ রাতে একটি আয়াত বেছে নিন, একাধিকবার পড়ুন, আর জিজ্ঞেস করুন, কাল এটি আপনার কাছে কী চায়।"
          }
        ]
      }
    ]
  },
  "38:32": {
    "sections": [
      {
        "h": {
          "en": "Eleven Words in His Own Voice",
          "bn": "নিজের মুখে এগারোটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-qala inni ahbabtu hubba l-khayri an dhikri rabbi hatta tawarat bil-hijab: and he said, I loved the love of good things over the remembrance of my Lord, until it was hidden by the veil. Every word of it is Sulayman (AS) speaking about himself. In 38:30 Allah calls him ni'ma l-abd, an excellent servant, innahu awwab, truly he turns back often. In 38:31 fine horses are shown to him bil-ashiyy, in the later part of the day.",
            "bn": "ফাকালা ইন্নী আহবাবতু হুব্বাল খাইরি আন যিকরি রাব্বী হাত্তা তাওয়ারাত বিলহিজাব: তিনি বললেন, আমি আমার রবের জিকিরের চেয়ে ভালো জিনিসের ভালোবাসাকে বেশি ভালোবেসেছি, শেষে তা পর্দার আড়ালে চলে গেল। এর প্রতিটি শব্দই নিজের সম্পর্কে সুলাইমান (আঃ)-এর নিজের কথা। ৩৮:৩০ আয়াতে আল্লাহ তাঁকে বলেছেন নি'মাল আবদ, কত উত্তম বান্দা, ইন্নাহু আওওয়াব, তিনি বারবার ফিরে আসেন। ৩৮:৩১ আয়াতে দিনের শেষভাগে, বিলআশিয়্যি, উৎকৃষ্ট ঘোড়াগুলো তাঁর সামনে হাজির করা হয়।"
          },
          {
            "en": "At-Tabari says something is left unsaid here because the plain sense of the passage carries it: he was taken up with the horses and away from the prayer until it had passed, and then he spoke. That is at-Tabari's reading of the gap; others fill it differently, as the sections below show. What the order of the verses does settle is that the praise comes first. Before he says a word about himself, the speaker has been introduced as excellent and as one who keeps returning.",
            "bn": "তাবারী বলেন, এখানে একটা কথা উহ্য, কারণ আয়াতের বাহ্যিক অর্থই তা বুঝিয়ে দেয়: ঘোড়ায় মগ্ন থেকে তিনি নামাজ থেকে সরে ছিলেন, শেষে নামাজের সময় পেরিয়ে গেল, তারপর তিনি এ কথা বললেন। ফাঁকটা এভাবে পূরণ করা তাবারীর নিজের পাঠ। অন্যরা তা ভিন্নভাবে পূরণ করেছেন, নিচের অংশগুলোতে তা আসবে। তবে আয়াতের ক্রম একটা বিষয় নিশ্চিত করে: প্রশংসা এসেছে আগে। নিজের সম্পর্কে একটি কথা বলার আগেই বক্তার পরিচয় হয়ে গেছে উত্তম বান্দা আর বারবার ফেরা মানুষ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Preferred, or Sat Back",
          "bn": "আগে রাখা, নাকি পিছিয়ে বসা"
        },
        "p": [
          {
            "en": "The first phrase is unusual: ahbabtu hubba, literally I loved the love of. Al-Qurtubi records two ways of parsing it. Al-Farra' makes hubb the object of the verb and gives the sense as athartu hubba l-khayr, I preferred the love of good things. Others take hubb as a verbal noun tied to its object: I loved good things with a love, and it distracted me from the remembrance of my Lord. Al-Baghawi opens with the same gloss as al-Farra', athartu, I preferred.",
            "bn": "প্রথম বাক্যাংশটা একটু অস্বাভাবিক: আহবাবতু হুব্বা, শব্দে শব্দে, আমি ভালোবাসাকে ভালোবেসেছি। কুরতুবী এর দুই রকম ব্যাকরণগত বিশ্লেষণ উল্লেখ করেন। ফাররার মতে হুব্ব ক্রিয়ার কর্ম, আর অর্থ দাঁড়ায় আছারতু হুব্বাল খাইর, অর্থাৎ ভালো জিনিসের ভালোবাসাকে আমি অগ্রাধিকার দিয়েছি। অন্যরা হুব্বকে ধরেন ক্রিয়াবাচক বিশেষ্য, যা তার কর্মের সঙ্গে যুক্ত। তখন অর্থ: আমি ভালো জিনিসকে খুব ভালোবেসেছি, আর সেই ভালোবাসা আমাকে রবের জিকির থেকে অন্যমনস্ক করেছে। বাগাভীও ফাররার মতো একই ব্যাখ্যা দিয়ে শুরু করেন: আছারতু, আমি অগ্রাধিকার দিয়েছি।"
          },
          {
            "en": "As-Sa'di explains the gloss: ahbabtu has been made to carry the meaning of athartu, so that to love, here, is to put first, and an dhikri rabbi means over the remembrance of my Lord, ahead of it. Al-Qurtubi adds a rarer sense: said of a camel, ahabba means it knelt and stayed behind, and Abu Zayd and Tha'lab use muhibb for a camel too sick or spent to move. Read that way, the sense is qa'adtu, I sat back from the remembrance of my Lord.",
            "bn": "সা'দী ব্যাখ্যাটা খুলে বলেন: আহবাবতু ক্রিয়ার ভেতরে আছারতু-র অর্থ ঢুকিয়ে দেওয়া হয়েছে। এখানে ভালোবাসা মানে আগে রাখা, আর আন যিকরি রাব্বী মানে রবের জিকিরের উপরে, তার আগে। কুরতুবী আরেকটি কম প্রচলিত অর্থও আনেন। উটের বেলায় আহাব্বা মানে উট বসে পড়ল আর পিছিয়ে রইল। আবূ যায়দ ও সা'লাব মুহিব্ব বলেন সেই উটকে, যে অসুখে বা ক্লান্তিতে আর নড়তে পারে না। এ পাঠে অর্থ দাঁড়ায় কাআদতু, আমি রবের জিকির থেকে পিছিয়ে বসে রইলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Good That Runs on Hooves",
          "bn": "খুরে ভর করে ছোটা কল্যাণ"
        },
        "p": [
          {
            "en": "Al-khayr ordinarily means good, or wealth. Here al-Qurtubi and al-Baghawi both say it means the horses. Al-Qurtubi cites al-Farra': khayr and khayl are one word in the speech of the Arabs, because the language lets r and l stand in for each other, as in khataltu and khatartu, both meaning I deceived him. Al-Baghawi gives the same interchange with the same example. Al-Qurtubi also records that horses may be called khayr simply for the many benefits they bring.",
            "bn": "আলখাইর সাধারণত মানে কল্যাণ, কিংবা ধনসম্পদ। কুরতুবী ও বাগাভী দুজনই বলেন, এখানে এর অর্থ ঘোড়া। কুরতুবী ফাররার কথা উদ্ধৃত করেন: আরবদের ভাষায় খাইর আর খাইল একই শব্দ। কারণ এ ভাষায় র আর ল একটা আরেকটার জায়গা নিতে পারে, যেমন খাতালতু আর খাতারতু, দুটোরই মানে আমি তাকে ধোঁকা দিয়েছি। বাগাভীও একই উদাহরণ দিয়ে এই বদলের কথা বলেন। কুরতুবী আরও উল্লেখ করেন, ঘোড়ার মধ্যে অনেক উপকার আছে বলেও একে খাইর বলা হয়ে থাকতে পারে।"
          },
          {
            "en": "Both also point to a hadith for the name. Al-Qurtubi relays it through an-Nahhas, and al-Baghawi alludes to it. Al-Bukhari records it from Abdullah ibn Umar (Hadith 2849): Allah's Messenger ﷺ said, \"Good will remain (as a permanent quality) in the foreheads of horses till the Day of Resurrection.\" The narration is not about this verse and was not said to explain it; the commentators use it only to show why horses could be called khayr. Al-Baghawi names the good it means: reward, and the spoils of war.",
            "bn": "নামের পক্ষে দুজনই একটি হাদীসের দিকে ইঙ্গিত করেন। কুরতুবী তা আনেন নাহহাসের সূত্রে, বাগাভী তার দিকে ইশারা করেন। বুখারী তা আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণনা করেছেন (হাদীস ২৮৪৯): আল্লাহর রাসূল ﷺ বলেছেন, \"ঘোড়ার কপালে কিয়ামত পর্যন্ত কল্যাণ বাঁধা থাকবে।\" এ বর্ণনা এই আয়াত সম্পর্কে নয়, আয়াতের ব্যাখ্যায় বলাও হয়নি। তাফসীরকারেরা এটি আনেন শুধু এটুকু দেখাতে যে ঘোড়াকে কেন খাইর বলা যায়। বাগাভী সেই কল্যাণের নামও বলেন: সওয়াব, আর যুদ্ধলব্ধ সম্পদ।"
          },
          {
            "en": "Others read al-khayr more widely. At-Tabari glosses it as wealth and horses, or the good of wealth, and relays from as-Suddi one report saying horses and one saying wealth. Al-Baghawi cites Muqatil: wealth, meaning the horses that were shown to him. As-Sa'di joins the two: wealth in general, and here the horses. The Muyassar says the love of wealth. On every reading, the word Sulayman (AS) chooses for what he loved is good.",
            "bn": "কেউ কেউ আলখাইরকে আরও বিস্তৃত অর্থে নেন। তাবারী এর ব্যাখ্যা করেন সম্পদ ও ঘোড়া, অথবা সম্পদের কল্যাণ। সুদ্দী থেকে তিনি দুটি বর্ণনা আনেন, একটিতে ঘোড়া, অন্যটিতে সম্পদ। বাগাভী মুকাতিলের কথা আনেন: সম্পদ, অর্থাৎ তাঁর সামনে হাজির করা ঘোড়াগুলো। সা'দী দুটোকে মিলিয়ে দেন: সাধারণভাবে সম্পদ, আর এখানে উদ্দেশ্য ঘোড়া। মুয়াসসার বলে সম্পদের ভালোবাসা। যে পাঠই নিন, সুলাইমান (আঃ) যা ভালোবেসেছিলেন তার জন্য তাঁর বেছে নেওয়া শব্দটি হলো কল্যাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Remembrance Named Asr",
          "bn": "যে জিকিরের নাম আসর"
        },
        "p": [
          {
            "en": "An dhikri rabbi: away from, or over, the remembrance of my Lord. At-Tabari reads it as: I loved good things until I became forgetful of the remembrance of my Lord and of performing what He made obligatory, and he adds that this is said to have been the Asr prayer. He names Qatada and as-Suddi, each explaining the phrase as the Asr prayer. Al-Baghawi agrees: the prayer, and it was Asr.",
            "bn": "আন যিকরি রাব্বী: আমার রবের জিকির থেকে সরে, কিংবা জিকিরের উপরে। তাবারী এর অর্থ করেন: আমি ভালো জিনিসকে এতটা ভালোবেসেছি যে রবের জিকির আর তাঁর ফরজ আদায়ের কথা ভুলে গেছি। তিনি যোগ করেন, বলা হয় এটা ছিল আসরের নামাজ। এরপর তিনি কাতাদা ও সুদ্দীর নাম আনেন, দুজনই অংশটার অর্থ করেছেন আসরের নামাজ। বাগাভীও একমত: নামাজ, আর তা ছিল আসর।"
          },
          {
            "en": "At-Tabari also relays, with its chain, a report from Ali ibn Abi Talib: asked about the middle prayer, he said it is Asr, and that it is the prayer by which Sulayman ibn Dawud was tried. This is Ali's own statement, not a saying of the Prophet ﷺ. The phrase the middle prayer comes from 2:238, where the believers are told to guard the prayers and the middle prayer.",
            "bn": "তাবারী সনদসহ আলী ইবন আবী তালিব (রাঃ)-এর একটি বর্ণনাও আনেন। মধ্যবর্তী নামাজ সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, তা আসর, আর এটাই সেই নামাজ যা দিয়ে সুলাইমান ইবন দাঊদকে পরীক্ষা করা হয়েছিল। কথাটা আলী (রাঃ)-এর নিজের, নবী ﷺ-এর বাণী নয়। মধ্যবর্তী নামাজ শব্দবন্ধটি এসেছে ২:২৩৮ আয়াত থেকে, যেখানে মুমিনদের বলা হয়েছে নামাজগুলোর, বিশেষ করে মধ্যবর্তী নামাজের হেফাজত করতে।"
          },
          {
            "en": "Not everyone took an obligatory prayer to be meant. In his commentary on the next verse, al-Qurtubi quotes al-Qushayri, who relays under the words it is said a view that at that time there was neither a Zuhr nor an Asr prayer, and that what he had been kept from was a voluntary prayer. The same view adds that Sulayman (AS) was a man of such awe that no one reminded him of it, and that those around him assumed the delay was permitted.",
            "bn": "ফরজ নামাজই উদ্দেশ্য, সবাই তা মানেননি। পরের আয়াতের তাফসীরে কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন। কুশাইরী 'বলা হয়' বলে একটি মত আনেন: সে যুগে জোহর বা আসরের নামাজ ছিল না, আর যা থেকে তিনি সরে ছিলেন তা ছিল নফল নামাজ। একই মতে আরও আছে, সুলাইমান (আঃ) এমন গাম্ভীর্যপূর্ণ মানুষ ছিলেন যে কেউ তাঁকে মনে করিয়ে দেয়নি। আশপাশের লোকেরা ধরে নিয়েছিল, দেরি করা জায়েয।"
          }
        ]
      },
      {
        "h": {
          "en": "Sun or Steeds Behind the Veil",
          "bn": "পর্দার আড়ালে সূর্য, নাকি ঘোড়া"
        },
        "p": [
          {
            "en": "Hatta tawarat bil-hijab: until it was hidden by the veil. The verb is feminine and its subject is not named. At-Tabari, al-Baghawi and the Muyassar take it to be the sun: it set. Al-Qurtubi agrees, and explains that Arabic may point with a pronoun to something not yet mentioned. He cites ala zahriha in 35:45, meaning the earth; balaghati l-hulqum in 56:83, meaning the soul; and innaha tarmi bi-shararin in 77:32, though the Fire had not been named.",
            "bn": "হাত্তা তাওয়ারাত বিলহিজাব: শেষে তা পর্দার আড়ালে লুকিয়ে গেল। ক্রিয়াটি স্ত্রীলিঙ্গ, কর্তার নাম নেই। তাবারী, বাগাভী ও মুয়াসসার কর্তা ধরেন সূর্যকে, অর্থাৎ সূর্য ডুবে গেল। কুরতুবীও তাই বলেন। তাঁর ব্যাখ্যা, আরবি ভাষায় আগে উল্লেখ না করা জিনিসের দিকেও সর্বনাম দিয়ে ইশারা করা যায়। উদাহরণ তিনি কুরআন থেকেই দেন: ৩৫:৪৫ আয়াতে আলা যাহরিহা, অর্থাৎ পৃথিবীর পিঠে। ৫৬:৮৩ আয়াতে বালাগাতিল হুলকূম, অর্থাৎ প্রাণ কণ্ঠনালিতে পৌঁছাল। আর ৭৭:৩২ আয়াতে ইন্নাহা তারমী বিশারারিন, অথচ আগুনের নাম তখনো আসেনি।"
          },
          {
            "en": "Az-Zajjaj, in al-Qurtubi's account, allows such a pronoun only when the thing itself, or a pointer to it, has already come up. Here the pointer is bil-ashiyy in 38:31, which al-Qurtubi defines as the time after the sun passes its height. The veil, he says, is the night, called a veil because it covers what is in it. On this reading the verse closes at sunset, with the day's light gone.",
            "bn": "কুরতুবীর বর্ণনায় যাজ্জাজ এমন সর্বনাম তখনই মেনে নেন, যখন জিনিসটা নিজে বা তার দিকে কোনো ইঙ্গিত আগে এসে গেছে। এখানে ইঙ্গিতটা ৩৮:৩১ আয়াতের বিলআশিয়্যি। কুরতুবী আশিয়্যির সংজ্ঞা দেন: সূর্য মাথার উপর থেকে হেলে পড়ার পরের সময়। পর্দা, তাঁর কথায়, রাত। রাতকে পর্দা বলা হয় কারণ তার ভেতরে যা থাকে রাত তা ঢেকে রাখে। এ পাঠে আয়াত শেষ হয় সূর্যাস্তে, দিনের আলো ফুরিয়ে যাওয়ার মুহূর্তে।"
          },
          {
            "en": "Al-Qurtubi then gives the other reading, under the words it is said: tawarat refers to the horses. Sulayman (AS) had a circular course for racing them, and they ran until they passed out of his sight; the reason given is that the sun has not been mentioned. Al-Qurtubi also records from an-Nahhas that Sulayman (AS) was at prayer when captured horses were brought to be shown to him; he gestured with his hand, because he was praying, until the stable walls hid them.",
            "bn": "এরপর কুরতুবী 'বলা হয়' বলে অন্য পাঠটি আনেন: তাওয়ারাত-এর কর্তা ঘোড়াগুলো। সুলাইমান (আঃ)-এর ঘোড়দৌড়ের একটা গোলাকার ময়দান ছিল। ঘোড়াগুলো দৌড়াতে দৌড়াতে তাঁর চোখের আড়ালে চলে যায়। যুক্তি হলো, সূর্যের উল্লেখ তো আগে আসেনি। কুরতুবী নাহহাস থেকে আরেকটি বর্ণনাও আনেন। সুলাইমান (আঃ) তখন নামাজে ছিলেন, এমন সময় যুদ্ধে পাওয়া ঘোড়াগুলো তাঁর সামনে হাজির করার জন্য আনা হলো। নামাজে ছিলেন বলে তিনি হাত দিয়ে ইশারা করলেন, আর শেষে আস্তাবলের দেয়াল ঘোড়াগুলোকে আড়াল করে দিল।"
          },
          {
            "en": "That report goes on at the start of al-Qurtubi's commentary on 38:33: when he finished his prayer, he said, bring them back to me. On this reading no prayer was missed at all. The two readings stand side by side in the sources, and this article does not choose between them. Ma'arif al-Qur'an adds that al-Alusi rejected a story of the sun being returned for him, as not established from the Qur'an or the Hadith.",
            "bn": "বর্ণনাটি এগিয়েছে ৩৮:৩৩ আয়াতের তাফসীরের শুরুতে, কুরতুবীর কাছেই: নামাজ শেষ করে তিনি বললেন, ওগুলো আমার কাছে ফিরিয়ে আনো। এ পাঠে কোনো নামাজই ছুটে যায়নি। দুটি পাঠ উৎসগুলোতে পাশাপাশি আছে, আর এ লেখা কোনোটিকে বেছে নিচ্ছে না। মাআরিফুল কুরআন আরও জানায়, তাঁর জন্য সূর্য ফিরিয়ে আনার একটি কাহিনি আলূসী নাকচ করেছেন, কারণ তা কুরআন বা হাদীস থেকে প্রমাণিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgetting, Not Turning Away",
          "bn": "ভুলে যাওয়া, মুখ ফেরানো নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reports that a number of the early generations and the commentators said Sulayman (AS) was so taken up with the horses being shown to him that the time of Asr passed. He then gives his own firm judgement: it was not left deliberately, but through forgetting. The verse itself gives only the words of Sulayman (AS) about himself, and a reader should not turn them into a charge of wilful neglect, which neither the verse nor these commentators make.",
            "bn": "ইবন কাসীর জানান, সালাফ ও তাফসীরকারদের একাধিক জন বলেছেন, সুলাইমান (আঃ) সামনে হাজির করা ঘোড়াগুলো দেখায় এতটা মগ্ন ছিলেন যে আসরের সময় পেরিয়ে যায়। এরপর তিনি নিজের দৃঢ় সিদ্ধান্ত জানান: নামাজ ইচ্ছা করে ছাড়া হয়নি, ছুটেছে ভুলে যাওয়ার কারণে। আয়াত নিজে শুধু নিজের সম্পর্কে সুলাইমান (আঃ)-এর কথাগুলো দেয়। সেই কথাকে ইচ্ছাকৃত অবহেলার অভিযোগে পরিণত করা পাঠকের উচিত নয়। এমন অভিযোগ আয়াতও করেনি, এই তাফসীরকারেরাও করেননি।"
          },
          {
            "en": "For a parallel Ibn Kathir turns to the day of al-Khandaq, established, he says, in the two Sahihs through several routes. Al-Bukhari records from Jabir ibn Abdullah (Hadith 596) that Umar came after sunset, cursing the disbelievers of Quraysh, and said he had barely prayed Asr as the sun was about to set. The Prophet ﷺ said, \"By Allah! I, too, have not prayed.\" They went to Buthan and made ablution, and he prayed Asr after the sun had set, then Maghrib.",
            "bn": "তুলনার জন্য ইবন কাসীর খন্দকের দিনের কথা আনেন, যা তাঁর ভাষায় দুই সহীহ গ্রন্থে একাধিক সূত্রে প্রমাণিত। বুখারী জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেছেন (হাদীস ৫৯৬): সূর্য ডোবার পর উমর (রাঃ) কুরাইশ কাফিরদের গালমন্দ করতে করতে এলেন। বললেন, সূর্য প্রায় ডুবে যাচ্ছিল, তখন কোনোমতে আসর পড়েছেন। নবী ﷺ বললেন, \"আল্লাহর কসম! আমিও তো পড়িনি।\" তাঁরা বুতহানের দিকে গেলেন, ওযু করলেন। তিনি সূর্য ডোবার পর আসর পড়লেন, তারপর মাগরিব।"
          },
          {
            "en": "Ibn Kathir raises another possibility: that their law allowed prayer to be delayed for the needs of war, horses being kept for fighting. Some scholars, he says, held that such delay was once legislated and later replaced by the prayer of fear; others, a view he reports from Makhul and al-Awza'i, allowed it in the thick of combat, as at the conquest of Tustar. Of these, Ibn Kathir calls the first closer, giving as his reason what follows in 38:33.",
            "bn": "ইবন কাসীর আরেকটি সম্ভাবনার কথাও বলেন: হয়তো তাঁদের শরীয়তে যুদ্ধের প্রয়োজনে নামাজ পিছিয়ে দেওয়া জায়েয ছিল, কারণ ঘোড়া রাখা হয় লড়াইয়ের জন্য। তাঁর কথায়, কিছু আলেম বলেছেন এমন বিলম্ব একসময় বিধিসম্মত ছিল, পরে সালাতুল খাওফ তার জায়গা নেয়। আর কেউ কেউ তা জায়েয ধরেছেন তুমুল লড়াইয়ের মুহূর্তে, যেমন তুসতার বিজয়ের সময়। এ মত তিনি মাকহূল ও আওযাঈ থেকে উল্লেখ করেন। এগুলোর মধ্যে ইবন কাসীর প্রথমটিকে বেশি কাছাকাছি বলেন, আর কারণ হিসেবে দেখান ৩৮:৩৩-এর ঘটনা।"
          },
          {
            "en": "As-Sa'di reads the sentence as spoken in regret over what had passed, as drawing near to Allah through the very thing that had occupied him, and as putting the love of Allah ahead of every other love. Ma'arif al-Qur'an likewise says Sulayman (AS) counted the episode a lapse of his own and made amends for it. Both describe how he himself weighed the moment.",
            "bn": "সা'দীর পাঠে বাক্যটি বলা হয়েছে যা ঘটে গেছে তার জন্য অনুতাপ থেকে। যে জিনিস তাঁকে ব্যস্ত রেখেছিল, সেটা দিয়েই আল্লাহর নৈকট্য খোঁজা, আর অন্য সব ভালোবাসার আগে আল্লাহর ভালোবাসাকে রাখা। মাআরিফুল কুরআনও বলে, সুলাইমান (আঃ) ঘটনাটিকে নিজের একটি বিচ্যুতি গণ্য করে তার প্রতিকার করেছিলেন। দুটি ব্যাখ্যাই দেখায়, তিনি নিজে মুহূর্তটিকে কীভাবে মেপেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Legs and Necks, Read Twice",
          "bn": "পা আর গলা, দুই পাঠে"
        },
        "p": [
          {
            "en": "The next verse, 38:33, has him ask for the horses back and set about mas-han bil-suqi wal-a'naq, wiping or striking at their legs and necks. Ibn Kathir reports al-Hasan al-Basri and Qatada saying he had them slaughtered, and as-Suddi saying their necks and hamstrings were struck with swords. Through Ali ibn Abi Talha he reports Ibn Abbas saying that he stroked the horses' manes and legs, and notes that this is the reading at-Tabari chose.",
            "bn": "পরের আয়াত ৩৮:৩৩ বলে, তিনি ঘোড়াগুলো ফেরত চাইলেন, তারপর মাসহান বিসসূকি ওয়ালআ'নাক শুরু করলেন, অর্থাৎ পা আর গলায় হাত বুলানো, কিংবা আঘাত করা। ইবন কাসীর জানান, হাসান বসরী ও কাতাদা বলেছেন তিনি ঘোড়াগুলো জবাই করার নির্দেশ দেন, আর সুদ্দী বলেছেন তলোয়ার দিয়ে সেগুলোর গলা ও পায়ের রগে আঘাত করা হয়। আলী ইবন আবী তালহার সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: তিনি ঘোড়াগুলোর কেশর আর পায়ে হাত বুলাতে লাগলেন। ইবন কাসীর জানান, তাবারী এই পাঠটিই বেছে নিয়েছেন।"
          },
          {
            "en": "At-Tabari's reason, as Ibn Kathir gives it: Sulayman (AS) would not torment an animal by hamstringing it, or destroy his own property, when the horses had done no wrong. Ibn Kathir answers that their law may have allowed it, done in anger for Allah's sake. The Muyassar calls it an act of nearness to Allah, sacrificing horses being lawful in his law. The disagreement belongs to 38:33 and is left there, with both names and no verdict.",
            "bn": "ইবন কাসীরের বর্ণনায় তাবারীর যুক্তি: ঘোড়াগুলোর তো কোনো দোষ ছিল না, তাই সুলাইমান (আঃ) পায়ের রগ কেটে কোনো প্রাণীকে কষ্ট দেবেন না, নিজের সম্পদও নষ্ট করবেন না। ইবন কাসীরের জবাব: হয়তো তাঁদের শরীয়তে এমন কাজ জায়েয ছিল, আর তা ছিল আল্লাহর জন্য ক্রোধ থেকে। মুয়াসসার বলে, কাজটা ছিল আল্লাহর নৈকট্যের জন্য, কারণ তাঁর শরীয়তে ঘোড়া কুরবানি করা বৈধ ছিল। মতভেদটা ৩৮:৩৩ আয়াতের বিষয়। দুই নামসহ সেটা সেখানেই রইল, এখানে কোনো রায় নেই।"
          },
          {
            "en": "This needs saying plainly. These verses describe what one prophet did, as the commentators read it, under a law that was his. Nothing in them licenses cruelty to animals, or harming any creature to punish oneself. Ma'arif al-Qur'an itself insists that a penalty one sets on oneself must be lawful in itself and that wasting property without valid reason is not permissible; it reports that discerning Sufis such as ash-Sha'rani disapproved when ash-Shibli burned his clothes in that spirit.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারদের পাঠ অনুযায়ী এ আয়াতগুলো একজন নবীর কাজের বর্ণনা, তাঁর নিজের শরীয়তের অধীনে। প্রাণীর প্রতি নিষ্ঠুরতার কোনো অনুমতি এখানে নেই, নিজেকে শাস্তি দিতে কোনো প্রাণীর ক্ষতি করারও না। মাআরিফুল কুরআন নিজেই জোর দিয়ে বলে, নিজের উপর চাপানো শাস্তি নিজে হালাল হতে হবে, আর সঙ্গত কারণ ছাড়া সম্পদ নষ্ট করা জায়েয নয়। সেখানে আরও আছে, শিবলী এ মনোভাব থেকে নিজের কাপড় পুড়িয়ে ফেলেছিলেন, আর শা'রানীর মতো বিচক্ষণ সুফিরা তা সমর্থন করেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an draws one more lesson: inspecting horses kept for jihad was worship in its own right, yet that hour belonged to the prayer, just as after the call to Jumu'ah one should not stay busy with anything but preparing for it, even recitation. A sound narration, not attached to this verse, shows the same care. Al-Bukhari records from Aisha (Hadith 373) that the Prophet ﷺ looked at a garment's markings during prayer, then said, \"Take this Khamisa of mine to Abu Jahm and get me his Inbijaniya (a woolen garment without marks) as it (the Khamisa) has diverted my attention from the prayer.\"",
            "bn": "মাআরিফুল কুরআন আরেকটি শিক্ষা টানে। জিহাদের জন্য রাখা ঘোড়া পরিদর্শন নিজেই ইবাদত ছিল, কিন্তু সময়টা ছিল নামাজের। তেমনি জুমার আজানের পর জুমার প্রস্তুতি ছাড়া অন্য কিছুতে ব্যস্ত থাকা ঠিক নয়, তা কুরআন তিলাওয়াত হলেও। একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, একই সতর্কতা দেখায়। বুখারী আয়িশা (রাঃ) থেকে বর্ণনা করেছেন (হাদীস ৩৭৩): নামাজের মধ্যে নবী ﷺ একটি চাদরের নকশার দিকে তাকিয়েছিলেন। পরে তিনি বললেন, \"আমার এই খামীসাটি আবূ জাহমের কাছে নিয়ে যাও, আর আমাকে আবূ জাহমের আম্বিজানিয়্যাটি (নকশাবিহীন পশমি চাদর) এনে দাও, কারণ এটি এইমাত্র আমাকে নামাজ থেকে অন্যমনস্ক করেছে।\""
          }
        ]
      }
    ]
  },
  "38:34": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After the Horses",
          "bn": "ঘোড়ার দৃশ্যের পরে নয়টি শব্দ"
        },
        "p": [
          {
            "en": "The verse comes straight after the scene of the horses in 38:31 to 38:33. Sulayman (AS) has just been named in 38:30 an excellent servant, one who turns back often, awwab. Now, in nine Arabic words, the Qur'an gives three facts. Wa-laqad fatanna Sulayman: and We certainly tried Sulayman. Wa-alqayna ala kursiyyihi jasadan: and We placed upon his chair a body. Thumma anab: then he turned back. Then 38:35, in fifteen words, gives his own prayer, for forgiveness and for a kingdom.",
            "bn": "আয়াতটি আসে ৩৮:৩১ থেকে ৩৮:৩৩ আয়াতের ঘোড়ার দৃশ্যের ঠিক পরে। এর আগেই ৩৮:৩০ আয়াতে সুলাইমান (আঃ)-কে বলা হয়েছে উত্তম বান্দা, বারবার আল্লাহর দিকে ফিরে আসা মানুষ, আউওয়াব। এবার আরবি মাত্র নয়টি শব্দে কুরআন তিনটি কথা জানায়। ওয়া লাকাদ ফাতান্না সুলাইমান: আমি সুলাইমানকে অবশ্যই পরীক্ষা করেছি। ওয়া আলকাইনা আলা কুরসিয়্যিহী জাসাদান: আর তাঁর আসনের উপর রেখেছি একটি দেহ। সুম্মা আনাব: তারপর তিনি ফিরে এলেন। এরপর ৩৮:৩৫ আয়াতের পনেরোটি শব্দে আসে তাঁর নিজের দোয়া, মাগফিরাতের জন্য আর এক রাজত্বের জন্য।"
          },
          {
            "en": "What the verse leaves out is just as plain. It does not say what the body was, how its placing tried him, or how long the trial lasted. Ma'arif al-Qur'an makes this its starting point: those details are not in the Qur'an and are not proven from any sahih hadith, and it reads Ibn Kathir as inclining to leave the ambiguous where the Qur'an left it. What follows names each reading with its source and marks where the reports outrun the verse.",
            "bn": "আয়াত কী বলেনি, সেটাও সমান স্পষ্ট। দেহটি কী ছিল, তা রাখায় কীভাবে পরীক্ষা হলো, পরীক্ষা কতদিন চলল, এর কিছুই এখানে নেই। মাআরিফুল কুরআন এখান থেকেই শুরু করে। তার কথা হলো, এসব খুঁটিনাটি কুরআনে নেই, কোনো সহীহ হাদিস দিয়েও প্রমাণিত নয়। মাআরিফুল কুরআনের বিচারে ইবন কাসীরও এদিকেই ঝুঁকেছেন: কুরআন যা অস্পষ্ট রেখেছে, তা অস্পষ্টই থাক। সামনে প্রতিটি মত আসবে তার উৎসের নামসহ, আর কোথায় বর্ণনাগুলো আয়াতের সীমা ছাড়িয়ে গেছে, তাও দেখানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatanna, a Test by Loss",
          "bn": "ফাতান্না: হারানোর পরীক্ষা"
        },
        "p": [
          {
            "en": "Every commentator begins with the verb. At-Tabari glosses fatanna as ibtalayna, We put him to trial. Ibn Kathir names the form the trial took: We tested him by taking the kingdom from him once. Al-Baghawi and as-Sa'di say the same: a test by the loss of his kingdom. Al-Qurtubi gives two verbs for fatanna, ibtalayna wa-aqabna, We tried him and We punished him, and relays from az-Zamakhshari, as a report, that the trial came after twenty years of rule and was followed by twenty more.",
            "bn": "সব তাফসীরকার শুরু করেন ক্রিয়াটি দিয়ে। তাবারী ফাতান্নার অর্থ করেন ইবতালাইনা, আমি তাঁকে পরীক্ষায় ফেলেছি। পরীক্ষাটা কেমন ছিল, ইবন কাসীর তা বলে দেন: একবার তাঁর রাজত্ব কেড়ে নিয়ে আমি তাঁকে যাচাই করেছি। বাগাভী ও সা'দীও একই কথা বলেন: রাজত্ব হারানোর মধ্য দিয়ে পরীক্ষা। কুরতুবী ফাতান্নার জন্য দুটি ক্রিয়া দেন, ইবতালাইনা ওয়া আকাবনা: আমি পরীক্ষা করেছি এবং শাস্তি দিয়েছি। তিনি যামাখশারীর বরাতে একটি বর্ণনাও আনেন: ২০ বছর রাজত্বের পর পরীক্ষা আসে, আর তার পরে তিনি রাজত্ব করেন আরও ২০ বছর।"
          },
          {
            "en": "Why the trial came, the verse does not say. As-Sa'di gives a cause in his own words: a shortfall that human nature brings with it. Al-Qurtubi gathers further causes, each carried by a single early narrator. From Ibn Abbas through Sa'id ibn Jubayr: in one dispute he wished the verdict would go his wife's family's way, though he judged it by the truth. From Sa'id ibn al-Musayyab: he withdrew from judging for three days. Al-Qurtubi gives these without a chain to the Prophet ﷺ and without a grading, and closes the list with wa-llahu a'lam.",
            "bn": "পরীক্ষা কেন এল, আয়াত তা বলে না। সা'দী নিজের ভাষায় একটি কারণ দেন: মানুষের স্বভাবের সঙ্গে জড়িয়ে থাকা কোনো ঘাটতি। কুরতুবী আরও কয়েকটি কারণ জড়ো করেন, প্রতিটি প্রথম যুগের একজন করে বর্ণনাকারীর সূত্রে। সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে: এক মামলায় তিনি মনে মনে চেয়েছিলেন রায়টা স্ত্রীর পরিবারের পক্ষে যাক, যদিও রায় দিয়েছিলেন হক অনুযায়ীই। সাঈদ ইবনুল মুসাইয়্যিব থেকে: তিনি ৩ দিন বিচারের কাজ থেকে আড়ালে ছিলেন। কুরতুবী এগুলো আনেন নবী ﷺ পর্যন্ত কোনো সনদ ছাড়া, কোনো মান নির্ধারণ ছাড়াই, আর তালিকা শেষ করেন ওয়াল্লাহু আ'লাম বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Devil Wearing His Likeness",
          "bn": "তাঁর চেহারা ধরা এক শয়তান"
        },
        "p": [
          {
            "en": "The reading most of the sources record is that the body was a devil. At-Tabari takes it in his own voice: a devil who took on the likeness of a man, named in the reports as Sakhr, or Asif, or Asir, or Habqiq, and he says the people of interpretation held the like. He gives it from Ibn Abbas, that it was Sakhr the jinni who took form on the chair as a body; from al-Hasan, simply a devil; from Mujahid, a devil called Asir, and in another chain Asif. Ibn Kathir names Ibn Abbas, Mujahid, Sa'id ibn Jubayr, al-Hasan and Qatadah for the same reading.",
            "bn": "বেশির ভাগ উৎসে যে মত পাওয়া যায় তা হলো, দেহটি ছিল এক শয়তান। তাবারী নিজেও এ মত গ্রহণ করেন: এক শয়তান, যে মানুষের রূপ ধরেছিল। বর্ণনায় তার নাম কোথাও সাখর, কোথাও আসাফ, আসির, কিংবা হাবকীক। তাবারী বলেন, তাফসীরবিদরাও এমনটাই বলেছেন। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: সে ছিল সাখর নামের জিন, যে আসনের উপর দেহের রূপ ধরেছিল। হাসান থেকে: শুধু এক শয়তান। মুজাহিদ থেকে: আসির নামের এক শয়তান, আরেক সনদে আসাফ। ইবন কাসীর এ মতের পক্ষে নাম নেন ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর, হাসান ও কাতাদার।"
          },
          {
            "en": "As-Sa'di keeps it short and sober: a devil whom Allah decreed should sit on the chair of his kingdom and act in that kingdom for the length of the trial. Al-Qurtubi introduces it as the view of most of the people of tafsir, and al-Baghawi, after reporting several others, calls it the most widely held of the sayings. Read this way, the body is a body in appearance only, and the trial is the loss of the seat to an impostor for a time.",
            "bn": "সা'দী কথাটা বলেন সংক্ষেপে, সংযত ভাষায়: এক শয়তান, আল্লাহ যার ভাগ্যে লিখে রেখেছিলেন যে সে তাঁর রাজত্বের আসনে বসবে আর পরীক্ষার পুরো সময়টা রাজ্য চালাবে। কুরতুবীর ভাষায় এটি অধিকাংশ তাফসীরবিদের মত। বাগাভী আরও কয়েকটি মত বর্ণনা করার পর বলেন, এটিই সবচেয়ে প্রসিদ্ধ। এভাবে পড়লে দেহটি দেহ শুধু চেহারায়, আর পরীক্ষাটা হলো কিছুদিনের জন্য এক ভুয়া দখলদারের হাতে আসন হারানো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Child, a Scribe, a Sickness",
          "bn": "সন্তান, লেখক, নাকি অসুখ"
        },
        "p": [
          {
            "en": "A second reading ties the body to a child. The Muyassar adopts it: the body was half of a child, born after his oath about his wives in which in sha Allah went unsaid, the event told in the hadith below. Al-Baghawi gives the same as a report introduced by it was said, adding that the midwife brought it and laid it on his chair. Al-Qurtubi relays from an-Naqqash and others a half-formed child the midwife set there.",
            "bn": "দ্বিতীয় একটি মত দেহটিকে এক সন্তানের সঙ্গে যুক্ত করে। মুয়াসসার এ ব্যাখ্যাই গ্রহণ করেছে: দেহটি ছিল একটি শিশুর অর্ধেক। স্ত্রীদের নিয়ে তিনি এক কসম করেছিলেন, তাতে ইনশাআল্লাহ বলা হয়নি, আর এ শিশুর জন্ম তার পরে। ঘটনাটি নিচের হাদিসে আছে। বাগাভীও একই কথা আনেন 'বলা হয়' দিয়ে, সঙ্গে যোগ করেন যে ধাত্রী শিশুটিকে এনে তাঁর আসনে রেখেছিল। কুরতুবী নাক্কাশ ও অন্যদের বরাতে আনেন অপূর্ণ গড়নের এক শিশুর কথা, যাকে ধাত্রী সেখানে রেখে দিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi records two more. One, whose sense he credits to ash-Sha'bi, is of a son born to him whom he hid in the clouds, borne by the wind, for fear the devils would harm the child, until it fell dead upon the chair. The other names Asif ibn Barkhiya, his scribe, who took his place for fourteen days while Sulayman (AS) went away to his Lord; al-Baghawi carries this one too, as found in some narrations. Neither comes with a chain in the texts consulted for this verse, and neither commentator grades them.",
            "bn": "কুরতুবী আরও দুটি মত লিখে রাখেন। একটির মর্ম তিনি শা'বীর বলে উল্লেখ করেন: তাঁর এক ছেলে জন্মেছিল। শয়তানরা ক্ষতি করবে, এই ভয়ে তিনি তাকে মেঘের মধ্যে লুকিয়ে রাখেন, বাতাস তাকে বয়ে বেড়াত। শেষে শিশুটি মৃত অবস্থায় তাঁর আসনে এসে পড়ে। অন্যটিতে নাম আসে তাঁর লেখক আসাফ ইবন বারখিয়ার। সুলাইমান (আঃ) যখন তাঁর রবের দিকে চলে গিয়েছিলেন, তখন চৌদ্দ দিন আসাফ তাঁর জায়গায় ছিলেন। বাগাভীও এটি আনেন, কিছু বর্ণনায় পাওয়া যায় বলে। এ আয়াতের জন্য সংগৃহীত লেখাগুলোতে এর কোনোটিরই সনদ নেই, আর দুই তাফসীরকারের কেউই এগুলোর মান বলেননি।"
          },
          {
            "en": "The last reading makes the body Sulayman (AS) himself. Al-Qurtubi gives it as it was said: he fell so gravely ill that he became a mere body, as a wasted patient is called a body thrown down. Ma'arif al-Qur'an credits this to ar-Razi and others, and judges it conjecture with little fit to the Qur'an's words and no support from any hadith. No source consulted here makes the body an image; an image appears only among the reported causes, in Wahb ibn Munabbih's account carried by al-Baghawi and al-Qurtubi. The texts leave the body unnamed, and so does this article.",
            "bn": "শেষ মতে দেহটি স্বয়ং সুলাইমান (আঃ)। কুরতুবী একে আনেন 'বলা হয়' দিয়ে: তিনি এত কঠিন অসুখে পড়েছিলেন যে কেবল দেহটুকুই রয়ে গিয়েছিল, যেমন শুকিয়ে যাওয়া রোগীকে বলা হয়, যেন পড়ে থাকা এক দেহ। মাআরিফুল কুরআন এ মত রাযী ও আরও কয়েকজনের নামে উল্লেখ করে, আর একে বলে নিছক অনুমান, কুরআনের শব্দের সঙ্গে যার মিল কম, কোনো হাদিসেও যার সমর্থন নেই। সংগৃহীত কোনো উৎসই দেহটিকে মূর্তি বা ছবি বলেনি। ছবির কথা আসে কেবল পরীক্ষার কারণের বর্ণনায়, ওয়াহব ইবন মুনাব্বিহের সেই বিবরণে, যা বাগাভী ও কুরতুবী আনেন। দেহটি কী, লেখাগুলো তা খোলা রেখেছে, এ লেখাও খোলাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ring Stories, Weighed",
          "bn": "আংটির কাহিনি, পাল্লায় মাপা"
        },
        "p": [
          {
            "en": "The devil reading travels with a long story. Sulayman's kingdom lay in his ring, which he set aside before entering the privy. In most versions a devil in his form took it from the wife who held it and sat forty days on his seat, while Sulayman (AS) wandered unrecognised until he found the ring in the belly of a fish. At-Tabari carries versions from Qatadah, as-Suddi and Mujahid; al-Baghawi a longer version from Wahb through Ibn Ishaq. They reach back to the Successors, none reaches the Prophet ﷺ in the texts consulted here, and at-Tabari and al-Baghawi relay them without a grading.",
            "bn": "শয়তানের মতের সঙ্গে জুড়ে আছে এক দীর্ঘ কাহিনি। সুলাইমান (আঃ)-এর রাজত্ব ছিল তাঁর আংটিতে, আর শৌচাগারে ঢোকার আগে তিনি আংটিটা খুলে রাখতেন। বেশির ভাগ বিবরণে আছে, আংটি রাখা থাকত এক স্ত্রীর কাছে। সুলাইমানের রূপ ধরে এক শয়তান তাঁর কাছ থেকে সেটি নিয়ে নেয়, আর চল্লিশ দিন তাঁর আসনে বসে থাকে। এদিকে সুলাইমান (আঃ) অচেনা হয়ে ঘুরে বেড়ান, শেষে এক মাছের পেটে আংটি ফিরে পান। তাবারী এর নানা রূপ আনেন কাতাদা, সুদ্দী ও মুজাহিদ থেকে, বাগাভী আরও দীর্ঘ এক বিবরণ আনেন ইবন ইসহাকের মাধ্যমে ওয়াহব থেকে। এগুলো তাবেয়ীদের পর্যন্ত গিয়ে থামে। সংগৃহীত লেখায় কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায়নি, আর তাবারী ও বাগাভী এগুলো আনেন মান না বলেই।"
          },
          {
            "en": "Ibn Kathir does grade them. After setting out the versions he writes that all of this is from the Isra'iliyyat. Of Ibn Abi Hatim's report from Ibn Abbas he says the chain to Ibn Abbas is strong, but that Ibn Abbas, if it is authentic from him, evidently took it from the People of the Book, among whom a party do not believe Sulayman (AS) was a prophet and so lie about him. Hence, he says, its objectionable elements, the gravest being the mention of his wives; the well-known position is that Allah shielded them from that jinni, in honour of His prophet.",
            "bn": "ইবন কাসীর অবশ্য এগুলোর মান বলে দেন। সব বিবরণ সাজিয়ে দেওয়ার পর তিনি লেখেন, এর সবই ইসরাঈলিয়্যাত। ইবন আব্বাস (রাঃ) থেকে ইবন আবী হাতিমের বর্ণনাটি সম্পর্কে তিনি বলেন, ইবন আব্বাস পর্যন্ত সনদ মজবুত। তবে বর্ণনাটি যদি সত্যিই ইবন আব্বাসের হয়, তাহলে বোঝাই যায় তিনি এটি নিয়েছেন আহলে কিতাবের কাছ থেকে। তাদের এক দল সুলাইমান (আঃ)-কে নবী বলেই মানে না, তাই তাঁর নামে মিথ্যা বলে। ইবন কাসীর বলেন, এ কারণেই এতে আপত্তিকর কথা ঢুকেছে, যার মধ্যে সবচেয়ে গুরুতর তাঁর স্ত্রীদের প্রসঙ্গ। প্রসিদ্ধ মত হলো, নবীর সম্মানে আল্লাহ তাঁদের ওই জিনের নাগাল থেকে রক্ষা করেছিলেন।"
          },
          {
            "en": "Al-Qurtubi notes that this view has been judged weak, because a devil cannot take the form of prophets, and because it is impossible that a prophet's subjects would follow a devil while thinking him their prophet. Al-Baghawi quotes al-Hasan: Allah would not give a devil power over his wives. Ma'arif al-Qur'an concludes that calling such stories the tafsir of this verse is not correct by any standard. Ibn Kathir's remark is about where certain reports came from; it licenses nothing against any living person or community, and this article takes from it only care with sources.",
            "bn": "কুরতুবী জানান, এ মতকে দুর্বল বলা হয়েছে দুই কারণে। শয়তান নবীদের রূপ ধরতে পারে না, আর একজন নবীর প্রজারা শয়তানকে নিজেদের নবী ভেবে তার পেছনে চলবে, এটা অসম্ভব। বাগাভী হাসানের কথা উদ্ধৃত করেন: আল্লাহ কোনো শয়তানকে তাঁর স্ত্রীদের উপর ক্ষমতা দেবেন না। মাআরিফুল কুরআনের সিদ্ধান্ত, এ ধরনের কাহিনিকে এ আয়াতের তাফসীর বলা কোনো বিচারেই ঠিক নয়। ইবন কাসীরের মন্তব্য কিছু বর্ণনার উৎস নিয়ে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই, আর এ লেখা এখান থেকে নেয় কেবল উৎস যাচাইয়ের সতর্কতা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sound Report, Placed or Apart",
          "bn": "সহীহ হাদিসটির জায়গা কোথায়"
        },
        "p": [
          {
            "en": "Al-Bukhari, no. 6639, from Abu Hurayrah (RA): Allah's Messenger ﷺ said: “(The Prophet) Solomon once said, 'Tonight I will sleep with ninety women, each of whom will bring forth a (would-be) cavalier who will fight in Allah's Cause.' On this, his companion said to him, 'Say: Allah willing!' But he did not say Allah willing. Solomon then slept with all the women, but none of them became pregnant but one woman who later delivered a halfman. By Him in Whose Hand Muhammad's soul is, if he (Solomon) had said, 'Allah willing' (all his wives would have brought forth boys) and they would have fought in Allah's Cause as cavaliers.”",
            "bn": "বুখারী (হাদিস ৬৬৩৯) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: “সুলাইমান বললেন, আজ রাতে আমি নব্বইজন স্ত্রীর কাছে যাব, তাদের প্রত্যেকে একজন করে অশ্বারোহী জন্ম দেবে, যে আল্লাহর পথে জিহাদ করবে। তাঁর সঙ্গী তাঁকে বললেন, ইনশাআল্লাহ বলুন। কিন্তু তিনি ইনশাআল্লাহ বললেন না। তারপর তিনি সবার কাছে গেলেন, কিন্তু একজন ছাড়া কেউ গর্ভধারণ করল না, আর সে জন্ম দিল অর্ধেক মানুষ। যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর কসম, তিনি যদি ইনশাআল্লাহ বলতেন, তবে তারা সবাই অশ্বারোহী হয়ে আল্লাহর পথে জিহাদ করত।”"
          },
          {
            "en": "The narration is sound by al-Bukhari's inclusion of it; where it belongs is the disagreement. The Muyassar reads the verse through it, al-Baghawi brings it here with his own chain running through al-Bukhari, and al-Qurtubi cites it from al-Bukhari and Muslim under this verse. Ma'arif al-Qur'an holds that it is a separate event: no narration of it shows the Prophet ﷺ giving it as the explanation of this verse, and al-Bukhari placed it under jihad, the prophets and oaths, not in his tafsir of Surah Sad. The hadith itself does not mention the verse. Both positions stand here as the sources give them.",
            "bn": "বুখারী এটি নিজের সংকলনে রেখেছেন বলেই বর্ণনাটি সহীহ। বিতর্ক শুধু এর জায়গা নিয়ে। মুয়াসসার আয়াতটি পড়ে এ হাদিসের আলোয়। বাগাভী এটি এখানে আনেন নিজের সনদে, যা বুখারীর মধ্য দিয়ে গেছে। কুরতুবী এ আয়াতের আলোচনায় এটি উদ্ধৃত করেন বুখারী ও মুসলিমের বরাতে। মাআরিফুল কুরআনের মতে এটি আলাদা এক ঘটনা। এর কোনো বর্ণনায় দেখা যায় না যে নবী ﷺ একে এ আয়াতের ব্যাখ্যা হিসেবে বলেছেন। বুখারীও এটি রেখেছেন জিহাদ, নবীগণ ও কসমের অধ্যায়ে, সূরা সাদের তাফসীরে নয়। হাদিসের নিজের ভাষায় আয়াতটির উল্লেখ নেই। দুই অবস্থানই এখানে রইল, উৎস যেভাবে দিয়েছে ঠিক সেভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Back to What",
          "bn": "ফিরলেন কোন দিকে"
        },
        "p": [
          {
            "en": "Thumma anab, then he turned back, is read two ways. At-Tabari: Sulayman returned to his kingdom after it had passed from him, and he quotes Qatadah, he came forward. Ibn Kathir: he returned to his kingdom, his authority and his majesty. Al-Baghawi: he returned to his kingdom after forty days. Al-Qurtubi reads it otherwise: he returned to Allah and repented. As-Sa'di says the same, that Sulayman returned to Allah Most High and repented, and the Muyassar too: he returned to his Lord and repented. The first reads a restored throne, the second a restored nearness.",
            "bn": "সুম্মা আনাব, তারপর তিনি ফিরলেন। এই ফেরার দুই রকম পাঠ আছে। তাবারী বলেন, রাজত্ব হাতছাড়া হওয়ার পর সুলাইমান তাঁর রাজত্বে ফিরে এলেন, আর কাতাদা থেকে আনেন: তিনি আবার এগিয়ে এলেন। ইবন কাসীরের ভাষায়, তিনি ফিরে গেলেন তাঁর রাজত্ব, ক্ষমতা আর মর্যাদায়। বাগাভী বলেন, চল্লিশ দিন পর তিনি রাজত্বে ফিরলেন। কুরতুবী পড়েন অন্যভাবে: তিনি আল্লাহর দিকে ফিরলেন এবং তওবা করলেন। সা'দীও তাই বলেন, সুলাইমান মহান আল্লাহর দিকে ফিরলেন ও তওবা করলেন। মুয়াসসারও বলে, তিনি রবের দিকে ফিরলেন, তওবা করলেন। এক পক্ষ দেখে ফিরে পাওয়া সিংহাসন, অন্য পক্ষ ফিরে পাওয়া নৈকট্য।"
          },
          {
            "en": "The next verse lets us hear the turning in his own words: qala rabbi-ghfir li, he said, My Lord, forgive me, and only then the request for a kingdom. Ma'arif al-Qur'an puts its weight here: after the trial his eagerness to return to Allah came out stronger than before, and the Qur'an tells the event to invite every person to turn to Allah in distress. The passage had already called him awwab in 38:30. The hadith in which the Prophet ﷺ recalls this prayer and releases a jinni he had caught is taken up at 34:12.",
            "bn": "পরের আয়াতেই তাঁর নিজের মুখে শোনা যায় এই ফেরা কেমন ছিল। কালা রাব্বিগফির লী: তিনি বললেন, হে আমার রব, আমাকে ক্ষমা করুন। রাজত্ব চেয়েছেন তার পরে। মাআরিফুল কুরআন জোর দেয় এখানেই। পরীক্ষার পর আল্লাহর দিকে ফেরার আকুলতা তাঁর মধ্যে আগের চেয়ে প্রবল হয়ে উঠেছিল। কুরআন ঘটনাটি শুনিয়েছে, যাতে প্রত্যেক মানুষ বিপদে আল্লাহর দিকে ফেরে। ৩৮:৩০ আয়াত আগেই তাঁকে আউওয়াব বলেছে। যে হাদিসে নবী ﷺ এই দোয়ার কথা মনে করে ধরে ফেলা এক জিনকে ছেড়ে দেন, তার আলোচনা আছে ৩৪:১২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat Held on Trust",
          "bn": "আমানতের আসন"
        },
        "p": [
          {
            "en": "The Qur'an guards this prophet's name elsewhere too. In 2:102 it clears him in three words, wa ma kafara Sulayman, Sulayman did not disbelieve. Here it praises him in 38:30 before the trial and promises him nearness and a good return after it, in 38:40. Between those two ends it tells the trial in nine words and stops. The commentators who pressed past that stop gave us the reports above; those who weighed them, Ibn Kathir most sharply, sent the reader back to what the Qur'an itself says.",
            "bn": "এই নবীর নাম কুরআন অন্যত্রও রক্ষা করে। ২:১০২ আয়াতে তিনটি শব্দে তাঁকে দায়মুক্ত করে: ওয়া মা কাফারা সুলাইমান, সুলাইমান কুফরি করেননি। এখানেও পরীক্ষার আগে ৩৮:৩০ আয়াতে তাঁর প্রশংসা, আর পরে ৩৮:৪০ আয়াতে নৈকট্য ও উত্তম প্রত্যাবর্তনের প্রতিশ্রুতি। এই দুই প্রান্তের মাঝে কুরআন পরীক্ষাটা বলেছে নয়টি শব্দে, তারপর থেমেছে। যাঁরা সেই থামার জায়গা পেরিয়ে গেছেন, তাঁদের কাছ থেকেই এসেছে ওপরের বর্ণনাগুলো। আর যাঁরা সেগুলো মেপে দেখেছেন, বিশেষ করে ইবন কাসীর, তাঁরা পাঠককে ফিরিয়ে দিয়েছেন কুরআনের নিজের কথায়।"
          },
          {
            "en": "The shape of the verse fits lives that hold no kingdom. A seat that seemed fixed can be occupied by something else for a time: a role taken over, a reputation borrowed, a body that no longer answers. The verse does not say the seat was lost for good, and it does not linger on the loss. It moves at once to thumma anab. What it asks of the reader is not how the trial happened but where the person tried turned when it came.",
            "bn": "রাজত্ব নেই এমন জীবনেও আয়াতের কাঠামোটা খাটে। যে আসনকে অটল মনে হয়েছিল, কিছুদিনের জন্য অন্য কিছু তা দখল করে নিতে পারে। হতে পারে অন্যের হাতে চলে যাওয়া দায়িত্ব, ধার করা সুনাম, কিংবা এমন শরীর যা আর কথা শোনে না। আয়াত বলে না আসনটা চিরদিনের জন্য হারিয়ে গেছে, ক্ষতির কথা ধরে বসেও থাকে না। সোজা চলে যায় সুম্মা আনাবে। পাঠকের কাছে আয়াতের প্রশ্ন এটা নয় যে পরীক্ষা কীভাবে ঘটল। প্রশ্ন হলো, পরীক্ষা যখন এল, যাঁকে পরীক্ষা করা হলো তিনি কোন দিকে ফিরলেন।"
          },
          {
            "en": "The order of his prayer is the practical lesson. Before asking for anything to be returned or enlarged, he asked to be forgiven, and the gift came after: the wind, the builders, a kingdom given without account, in 38:36 to 38:39. That is not a formula for getting back what was lost. It is a way of standing before Allah when something is taken: call Him Lord, ask His forgiveness, then ask. Whether the throne comes back is His to decide; the return to Him is the part the verse places in our hands.",
            "bn": "তাঁর দোয়ার ক্রমটাই হাতে-কলমে শিক্ষা। কিছু ফেরত চাওয়ার বা বাড়িয়ে চাওয়ার আগে তিনি ক্ষমা চেয়েছেন, আর দান এসেছে তার পরে: ৩৮:৩৬ থেকে ৩৮:৩৯ আয়াতে বাতাস, নির্মাতারা, হিসাবহীন রাজত্ব। হারানো জিনিস ফেরত পাওয়ার কোনো মন্ত্র এটা নয়। এটা বরং কিছু কেড়ে নেওয়া হলে আল্লাহর সামনে দাঁড়ানোর ধরন: তাঁকে রব বলে ডাকা, তাঁর কাছে মাগফিরাত চাওয়া, তারপর চাওয়া। সিংহাসন ফিরবে কি না, সে ফয়সালা তাঁর। তাঁর দিকে ফেরাটুকু আয়াত রেখেছে আমাদের হাতে।"
          }
        ]
      }
    ]
  },
  "38:35": {
    "sections": [
      {
        "h": {
          "en": "A Call, Two Requests, a Name",
          "bn": "এক ডাক, দুই চাওয়া, এক নাম"
        },
        "p": [
          {
            "en": "Qala rabbi-ghfir li wa-hab li mulkan la yanbaghi li-ahadin min ba'di, innaka anta l-Wahhab: he said, My Lord, forgive me and grant me a kingdom that will not belong to anyone after me; You are the Bestower. The Arabic runs to fifteen words, and all but the first are the words of Sulayman (AS) himself. The prayer has a call, two requests and a closing name: rabbi, my Lord; ighfir li, forgive me; hab li, grant me; and innaka anta l-Wahhab, which gives the ground for asking at all.",
            "bn": "কালা রব্বিগফির লী ওয়া হাব লী মুলকাল লা ইয়ানবাগী লিআহাদিম মিম বা'দী, ইন্নাকা আনতাল ওয়াহহাব: তিনি বললেন, হে আমার রব, আমাকে ক্ষমা করো, আর আমাকে এমন রাজত্ব দাও যা আমার পরে আর কারও হবে না; তুমিই তো মহাদাতা। আরবিতে আয়াতটি পনেরো শব্দের। প্রথম শব্দটি বাদ দিলে বাকি সবই সুলাইমান (আঃ)-এর নিজের মুখের কথা। দোয়াটির গড়নে আছে একটি ডাক, দুটি চাওয়া, আর শেষে একটি নাম। রব্বি, হে আমার রব; ইগফির লী, আমাকে মাফ করো; হাব লী, আমাকে দান করো; আর ইন্নাকা আনতাল ওয়াহহাব, যা বলে দেয় কেন চাওয়া যায়।"
          },
          {
            "en": "The verse before told of a trial on his throne and closed on thumma anab, then he turned back; that trial, and the order of forgiveness before request, are taken up at 38:34. This verse is the turning in his own voice. What follows is the answer: the wind in 38:36, the devils in 38:37 and 38:38, a gift without account in 38:39. This reflection stays with the prayer itself: what its central clause means, why it was asked, and whether asking for power can be right.",
            "bn": "আগের আয়াতে ছিল তাঁর সিংহাসনে এক পরীক্ষার কথা, আর তা শেষ হয়েছিল সুম্মা আনাব দিয়ে: তারপর তিনি ফিরে এলেন। সেই পরীক্ষা, আর কিছু চাওয়ার আগে মাফ চাওয়ার ক্রম, ৩৮:৩৪ আয়াতের আলোচনায় এসেছে। এ আয়াত সেই ফিরে আসারই কথা, তাঁর নিজের কণ্ঠে। পরের আয়াতগুলো তার জবাব: ৩৮:৩৬ আয়াতে বাতাস, ৩৮:৩৭ ও ৩৮:৩৮ আয়াতে শয়তানরা, ৩৮:৩৯ আয়াতে হিসাবহীন দান। এখানে আলোচনা থাকবে দোয়াটিকে ঘিরেই। এর মূল বাক্যের অর্থ কী, তিনি কেন এটা চাইলেন, আর ক্ষমতা চাওয়া আদৌ ঠিক কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered Between Me and You",
          "bn": "গোপনে ঢেকে রাখার মিনতি"
        },
        "p": [
          {
            "en": "Rabbi ighfir li. At-Tabari introduces the words by saying that Sulayman spoke raghiban ila rabbihi, turning in longing to his Lord, and he renders the plea: my Lord, cover for me the sin I committed, between me and You, and do not punish me for it. Al-Qurtubi and the Muyassar gloss it more briefly, ighfir li dhanbi, forgive me my sin. These are their glosses of his own prayer. The verse itself names no fault, and this reflection adds no verdict to theirs.",
            "bn": "রব্বিগফির লী। তাবারী কথাটির শুরুতেই বলেন, সুলাইমান (আঃ) এ কথা বলেছিলেন রাগিবান ইলা রব্বিহী, অর্থাৎ গভীর আকুলতা নিয়ে রবের দিকে মুখ ফিরিয়ে। মিনতিটির অর্থ তিনি করেন এভাবে: হে আমার রব, আমার আর তোমার মাঝে আমি যে গুনাহ করেছি তা ঢেকে দাও, এর জন্য আমাকে শাস্তি দিয়ো না। কুরতুবী ও মুয়াসসার আরও ছোট করে বলেন: ইগফির লী যানবী, আমার গুনাহ মাফ করো। এগুলো তাঁর নিজের দোয়ার ব্যাখ্যা, তাঁদের ভাষায়। আয়াত নিজে কোনো ত্রুটির নাম নেয় না, আর এ আলোচনাও তাঁদের কথার ওপর নিজের কোনো রায় জুড়ে দেয় না।"
          },
          {
            "en": "At-Tabari's word for forgiving here is satr, covering, and his phrase between me and You keeps the matter where the prayer puts it, between a servant and his Lord. He then glosses the request that follows in the same breath: a kingdom that nobody will strip from me, as the devil stripped it from me before this. That gloss carries his view of the trial in 38:34, which is weighed there and not reopened here.",
            "bn": "মাফ চাওয়ার অর্থ করতে গিয়ে তাবারী এখানে যে শব্দ বেছে নেন, তা সাতর, মানে ঢেকে দেওয়া। আর 'আমার আর তোমার মাঝে' কথাটি ব্যাপারটাকে সেখানেই রাখে, দোয়া যেখানে রেখেছে: বান্দা আর তার রবের মাঝখানে। এরপর একই নিঃশ্বাসে আসা চাওয়াটিরও ব্যাখ্যা দেন তিনি: এমন রাজত্ব, যা কেউ আমার কাছ থেকে কেড়ে নেবে না, যেমন এর আগে শয়তান তা কেড়ে নিয়েছিল। এ ব্যাখ্যার পেছনে আছে ৩৮:৩৪ আয়াতের পরীক্ষা নিয়ে তাঁর মত। সেটি সেখানেই যাচাই হয়েছে, এখানে আবার খোলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Poet's Line on Yanbaghi",
          "bn": "ইয়ানবাগী নিয়ে কবির পঙক্তি"
        },
        "p": [
          {
            "en": "Everything turns on la yanbaghi li-ahadin min ba'di. In ordinary use yanbaghi says that something is fitting or proper; read that way, the clause asks for a kingdom that would not befit anyone after him. At-Tabari reports that some of the scholars of Arabic took the verb otherwise here, as an la yakuna li-ahadin min ba'di, that it should not be anyone's after me. As a witness they cited a verse by the poet Ibn Ahmar, which ends: la yanbaghi duna-ha sahlun wa-la jabal.",
            "bn": "সব কিছু ঘুরছে লা ইয়ানবাগী লিআহাদিম মিম বা'দী বাক্যটিকে ঘিরে। সাধারণ ব্যবহারে ইয়ানবাগী মানে কোনো কিছু মানানসই বা সংগত হওয়া। সে অর্থে পড়লে চাওয়াটা দাঁড়ায় এমন রাজত্ব, যা তাঁর পরে আর কারও জন্য শোভা পায় না। তাবারী জানান, আরবি ভাষার কিছু পণ্ডিত এখানে ক্রিয়াটিকে অন্যভাবে নিয়েছেন: আল্লা ইয়াকূনা লিআহাদিম মিম বা'দী, অর্থাৎ আমার পরে তা যেন আর কারও না হয়। সাক্ষী হিসেবে তাঁরা কবি ইবন আহমারের একটি পঙক্তি আনেন, যার শেষ অংশ: লা ইয়ানবাগী দূনাহা সাহলুন ওয়া লা জাবাল।"
          },
          {
            "en": "At-Tabari explains the line: there is no plain and no mountain above it more secure than it. In the poem, yanbaghi says that no such thing exists, not that it would be improper. Read the same way, Sulayman asks for a kingdom that will be no one's after him. Al-Baghawi gives the same short gloss from Muqatil and Ibn Kaysan: la yakunu li-ahadin min ba'di, it will not be anyone's after me. This is the first of three readings that the commentators set out.",
            "bn": "তাবারী পঙক্তিটির ব্যাখ্যা দেন: এর ওপরে এর চেয়ে সুরক্ষিত কোনো সমভূমিও নেই, কোনো পাহাড়ও নেই। কবিতায় ইয়ানবাগী বলছে, তেমন কিছুর অস্তিত্বই নেই; বেমানান হবে, এমন কথা বলছে না। একইভাবে পড়লে সুলাইমান (আঃ) চাইছেন এমন রাজত্ব, যা তাঁর পরে আর কারও হবে না। বাগাভী মুকাতিল ও ইবন কাইসান থেকে ঠিক এই ছোট ব্যাখ্যাটিই আনেন: লা ইয়াকূনু লিআহাদিম মিম বা'দী, আমার পরে তা আর কারও হবে না। তাফসীরকারেরা যে তিনটি পাঠ পাশাপাশি রাখেন, এটি তার প্রথমটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Like for Nobody Again",
          "bn": "এর জুড়ি আর কারও হবে না"
        },
        "p": [
          {
            "en": "The Muyassar writes this reading out in full: grant me a great kingdom, special to me, whose like will not be for anyone of humankind after me. Ibn Kathir calls it the sound view. Sulayman, he says, asked Allah for a kingdom whose like no human after him would have; this is the apparent sense of the verse's context; and sound hadiths came with it by several routes from the Messenger of Allah ﷺ. Two of those he quotes are given in these reflections: the 'ifrit report at 34:12 and Abu ad-Darda's report from Sahih Muslim at 38:37.",
            "bn": "মুয়াসসার এ পাঠটি পুরো খুলে লেখেন: আমাকে এমন বিশাল ও বিশেষ রাজত্ব দাও, যার মতো রাজত্ব আমার পরে মানুষের মধ্যে আর কারও হবে না। ইবন কাসীর একেই সঠিক মত বলেন। তাঁর কথায়, সুলাইমান (আঃ) আল্লাহর কাছে এমন রাজত্ব চেয়েছিলেন, যার জুড়ি তাঁর পরে কোনো মানুষের থাকবে না। আয়াতের প্রসঙ্গের বাহ্যিক অর্থও এটাই, আর রাসূলুল্লাহ ﷺ থেকে একাধিক সূত্রে আসা সহীহ হাদীসও এ অর্থের পক্ষে। তিনি যেসব হাদীস উদ্ধৃত করেন, তার দুটি এ সংকলনেই আছে: ইফরীতের বর্ণনাটি ৩৪:১২ আয়াতের আলোচনায়, আর সহীহ মুসলিম থেকে আবুদ দারদা (রাঃ)-এর বর্ণনাটি ৩৮:৩৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Muqatil ibn Hayyan, in al-Baghawi, adds a point about what was being asked. Sulayman already had kingship, he says; by a kingdom that would be no one's after him he meant the subjection of the winds, the birds and the devils, with what comes after the prayer as the proof. The verses that follow do name the wind, in 38:36, and the builders and divers among the devils, in 38:37.",
            "bn": "বাগাভীর বর্ণনায় মুকাতিল ইবন হাইয়ান চাওয়ার বিষয়টি নিয়ে আরেকটি কথা যোগ করেন। তাঁর মতে রাজত্ব সুলাইমান (আঃ)-এর হাতে আগে থেকেই ছিল। 'আমার পরে আর কারও হবে না' বলে তিনি বোঝাতে চেয়েছেন বাতাস, পাখি আর শয়তানদের বশ করে দেওয়া। প্রমাণ হিসেবে মুকাতিল দেখান দোয়ার পরে যা এসেছে সেদিকে। পরের আয়াতগুলোতে সত্যিই নাম এসেছে বাতাসের, ৩৮:৩৬ আয়াতে, আর শয়তানদের মধ্যকার নির্মাতা ও ডুবুরিদের, ৩৮:৩৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Stripped From Him Again",
          "bn": "আর যেন কেড়ে নেওয়া না হয়"
        },
        "p": [
          {
            "en": "A second reading hears in the clause a plea for security rather than a claim to be unmatched. At-Tabari quotes Qatada: a kingdom of which I will not be stripped as I was stripped of it. This is at-Tabari's own reading too, and he says the people of interpretation said the like. Al-Baghawi gives it from 'Ata' ibn Abi Rabah in fuller form: grant me a kingdom You will not strip from me at the end of my life and give to someone else, as You took it from me in what has passed of my life.",
            "bn": "দ্বিতীয় পাঠ বাক্যটির মধ্যে অতুলনীয় হওয়ার দাবি নয়, বরং নিরাপত্তার মিনতি শোনে। তাবারী কাতাদার কথা উদ্ধৃত করেন: এমন রাজত্ব, যা আমার কাছ থেকে কেড়ে নেওয়া হবে না, যেমন একবার কেড়ে নেওয়া হয়েছিল। এটি তাবারীর নিজেরও পাঠ, আর তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। বাগাভী কথাটি আতা ইবন আবী রাবাহ থেকে আরও বিস্তারিত আনেন: আমাকে এমন রাজত্ব দাও, যা জীবনের শেষ ভাগে তুমি আমার কাছ থেকে কেড়ে নিয়ে অন্য কাউকে দেবে না, যেমন জীবনের পেরিয়ে আসা সময়ে তা নিয়ে নিয়েছিলে।"
          },
          {
            "en": "Ibn Kathir records this view under qala ba'duhum, some said: no one is fit to strip it from me, as happened in the matter of the body cast on his throne, and the prayer does not bar the kingdom to people after him. He then calls the first reading the sound view. Here the commentators part ways. At-Tabari, Qatada and 'Ata' hear a prayer against loss; Muqatil, Ibn Kaysan, the Muyassar and Ibn Kathir hear a prayer for a kingdom without equal after him. Both readings stand here as they give them.",
            "bn": "ইবন কাসীর এ মতটি আনেন কালা বা'দুহুম, অর্থাৎ 'কেউ কেউ বলেছেন' বলে: আমার কাছ থেকে তা কেড়ে নেওয়া কারও জন্য সংগত নয়, যেমনটা ঘটেছিল সিংহাসনে রাখা দেহের ঘটনায়; পরের মানুষদের জন্য রাজত্বটা নিষিদ্ধ করা এ দোয়ার উদ্দেশ্য নয়। এরপর তিনি প্রথম পাঠটিকেই সঠিক বলেন। এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারী, কাতাদা ও আতা দোয়াটিতে শোনেন হারানোর ভয় থেকে আশ্রয় চাওয়া। মুকাতিল, ইবন কাইসান, মুয়াসসার ও ইবন কাসীর শোনেন তাঁর পরে তুলনাহীন এক রাজত্বের প্রার্থনা। দুটি পাঠই এখানে থাকছে, তাঁরা যেভাবে বলেছেন সেভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bar on the Asking",
          "bn": "বাধা চাওয়ায়, দানে নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a third reading. La yanbaghi li-ahadin min ba'di means, he says, that anyone should ask for it. It is as if Sulayman asked that the asking be barred after him, so that nobody's hope would fasten on such a kingdom; he did not ask that the answering be barred. A further reading, that min ba'di means other than me, in his own time, is noted from Ma'arif al-Qur'an at 38:37.",
            "bn": "কুরতুবী আনেন তৃতীয় পাঠ। তাঁর মতে লা ইয়ানবাগী লিআহাদিম মিম বা'দী মানে, আমার পরে কেউ যেন এটা না চায়। যেন সুলাইমান (আঃ) চেয়েছিলেন, তাঁর পরে এমন রাজত্ব চাওয়ার পথটাই বন্ধ থাকুক, যাতে কারও আশা এর সঙ্গে জড়িয়ে না যায়। তিনি দোয়া কবুল হওয়ার পথ বন্ধ করতে চাননি। আরেকটি পাঠও আছে, মিম বা'দী মানে আমি ছাড়া অন্য কেউ, তাঁর নিজের সময়ে। মাআরিফুল কুরআন থেকে সেটি ৩৮:৩৭ আয়াতের আলোচনায় এসেছে।"
          },
          {
            "en": "Why ask for such a thing at all? Al-Baghawi relays two answers, each as qila, it is said: that it might be a sign of his prophethood, a proof of his message and a miracle; or that it might mark the acceptance of his repentance, since Allah answered his prayer, returned his kingdom to him and added to it. Al-Qurtubi relays another, also as qila: that Sulayman's standing and honour with Allah might be plain throughout the creation of the heavens and the earth.",
            "bn": "কিন্তু এমন জিনিস চাওয়াই বা কেন? বাগাভী দুটি উত্তর আনেন, দুটিই কীলা, অর্থাৎ 'বলা হয়' বলে। এক, যাতে তা তাঁর নবুওয়াতের নিদর্শন হয়, রিসালাতের প্রমাণ হয়, মুজিযা হয়। দুই, যাতে তা তাঁর তওবা কবুলের আলামত হয়, কারণ আল্লাহ তাঁর দোয়া কবুল করেছেন, রাজত্ব ফিরিয়ে দিয়েছেন, আরও বাড়িয়েও দিয়েছেন। কুরতুবী আরেকটি কারণ আনেন, সেটিও কীলা বলে: যাতে আল্লাহর কাছে সুলাইমান (আঃ)-এর মর্যাদা ও সম্মান আসমান-জমিনের গোটা সৃষ্টির সামনে স্পষ্ট হয়ে ওঠে।"
          },
          {
            "en": "The prophets, al-Qurtubi explains, vie with each other in their place with Him, and each loves to have some distinction that shows it. He reads the Prophet's restraint in the 'ifrit report in that light: having remembered his brother Sulayman's prayer, he let the jinni go, as though unwilling to share a distinction granted to Sulayman alone. He ends the passage with wa-llahu a'lam, and Allah knows best.",
            "bn": "কুরতুবী ব্যাখ্যা করেন, আল্লাহর কাছে নিজের অবস্থান নিয়ে নবীদের মধ্যে এক ধরনের প্রতিযোগিতা আছে। প্রত্যেকেই চান এমন কোনো বিশেষত্ব, যা দেখে বোঝা যায় তাঁর কাছে তাঁর স্থান কোথায়। ইফরীতের বর্ণনায় নবী ﷺ-এর সংযমকে তিনি এ আলোয় পড়েন: ভাই সুলাইমান (আঃ)-এর দোয়া মনে পড়তেই তিনি জিনটিকে ছেড়ে দেন, যেন যে বিশেষত্ব কেবল সুলাইমান (আঃ)-কে দেওয়া হয়েছে, তাতে ভাগ বসাতে চাননি। অনুচ্ছেদটি তিনি শেষ করেন ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন, বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dominion Sought for Allah",
          "bn": "আল্লাহর জন্যই রাজত্ব চাওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises the obvious objection himself. How could Sulayman bring himself to ask for the world, when Allah dispraises it, dislikes it and holds it of little worth? The scholars, he answers, take the request as being for the discharge of Allah's rights: governing His dominion, ordering the ranks of His creation, upholding His hudud, keeping His ordinances, honouring His rites, making His worship manifest and holding to obedience to Him. Hasha Sulayman, he adds: far be it from Sulayman that his asking was a seeking of the world for itself.",
            "bn": "আপত্তিটা কুরতুবী নিজেই তোলেন। আল্লাহ দুনিয়ার নিন্দা করেছেন, একে অপছন্দ করেন, তাঁর কাছে এর কোনো মূল্য নেই। তাহলে সুলাইমান (আঃ) দুনিয়া চাইতে গেলেন কীভাবে? তাঁর জবাব, আলেমরা এ চাওয়াকে আল্লাহর হক আদায়ের অর্থে নেন। তাঁর রাজ্য পরিচালনা, তাঁর সৃষ্টির স্তর বিন্যাস, তাঁর হুদূদ কায়েম, তাঁর বিধিবিধান রক্ষা, তাঁর নিদর্শনগুলোর সম্মান, তাঁর ইবাদত প্রকাশ্যে প্রতিষ্ঠা আর তাঁর আনুগত্যে অটল থাকা। তারপর তিনি বলেন, হাশা সুলাইমান: সুলাইমান (আঃ)-এর চাওয়া নিছক দুনিয়ার জন্য দুনিয়া চাওয়া হবে, এমনটা হতেই পারে না।"
          },
          {
            "en": "He and the prophets, al-Qurtubi goes on, are the most abstinent of Allah's creation towards the world. Sulayman asked for its dominion for Allah, as Nuh (AS) asked for its ruin and destruction for Allah; both were praised, and both were answered. Al-Qurtubi then relays, as qila, two further views: that the request came by Allah's command, in a form Allah knew only Sulayman could keep in hand; or that he meant only a great kingdom and said it in these words. He says fihi nazar, it is open to question, and that the first is sounder.",
            "bn": "কুরতুবী আরও বলেন, তিনি ও অন্য নবীরা দুনিয়ার ব্যাপারে আল্লাহর সৃষ্টির মধ্যে সবচেয়ে নির্লোভ। সুলাইমান (আঃ) দুনিয়ার রাজত্ব চেয়েছিলেন আল্লাহর জন্য, যেমন নূহ (আঃ) দুনিয়ার ধ্বংস চেয়েছিলেন আল্লাহরই জন্য। দুজনেই প্রশংসিত, দুজনের দোয়াই কবুল হয়েছে। এরপর কুরতুবী কীলা বলে আরও দুটি মত আনেন। এক, চাওয়াটা ছিল আল্লাহর আদেশে, এমন রূপে যা আল্লাহ জানতেন কেবল সুলাইমান (আঃ)-ই সামলাতে পারবেন। দুই, তিনি আসলে শুধু একটা বিশাল রাজত্ব বোঝাতে চেয়েছিলেন, বলেছেন এই শব্দে। কুরতুবী বলেন, ফীহি নাযার, এতে আপত্তির জায়গা আছে, আর প্রথমটিই বেশি সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "When Office May Be Asked",
          "bn": "পদ চাওয়া কখন জায়েয"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an takes up the same question under its own heading on praying for office and power. No prayer of the prophets, it says, is made without Allah's will and permission, and Sulayman made this one by that permission. His aim was not power as such but the drive to carry out divine law and make the truth prevail, and Allah knew he would use the power for those ends. Common people, Ma'arif adds, are forbidden in hadith from seeking power on their own initiative; it names no collection, and none is quoted here.",
            "bn": "মাআরিফুল কুরআন একই প্রশ্ন তোলে আলাদা একটি শিরোনামে: পদ ও ক্ষমতার জন্য দোয়া। সেখানে বলা হয়েছে, নবীদের কোনো দোয়াই আল্লাহর ইচ্ছা ও অনুমতি ছাড়া হয় না, আর সুলাইমান (আঃ) এ দোয়াও করেছিলেন সেই অনুমতিতেই। তাঁর লক্ষ্য নিছক ক্ষমতা ছিল না। লক্ষ্য ছিল আল্লাহর বিধান কার্যকর করার তাগিদ আর সত্যকে বিজয়ী দেখার আকাঙ্ক্ষা। আল্লাহ জানতেন, ক্ষমতা পেলে তিনি এসব কাজেই তা লাগাবেন। মাআরিফ আরও বলে, সাধারণ মানুষকে হাদীসে নিজ উদ্যোগে ক্ষমতা চাইতে নিষেধ করা হয়েছে। তবে কোন সংকলনের হাদীস, তা বলা হয়নি, আর এখানেও কোনো হাদীস উদ্ধৃত হচ্ছে না।"
          },
          {
            "en": "The reason Ma'arif gives is that such seeking is usually tainted by the wish for influence, money and property. Where a person is certain of being free of these desires, and wants only to see the truth prevail with no hunger for power hidden in the heart, praying for authority is permissible; Ma'arif cites Ruh al-Ma'ani, among others, for this. The verse and these commentaries speak of a prophet's prayer, made by leave, and are no programme for any present-day party or government. What they hand the reader is a test of motive.",
            "bn": "মাআরিফের দেওয়া কারণ: এমন চাওয়ায় সাধারণত প্রভাব, টাকা আর সম্পত্তির লোভ মিশে যায়। কেউ যদি নিশ্চিত হন যে এসব কামনা থেকে তিনি মুক্ত, মনের কোনো কোণে ক্ষমতার ক্ষুধা লুকিয়ে নেই, শুধু সত্যকে বিজয়ী দেখতে চান, তাহলে তাঁর জন্য কর্তৃত্ব চেয়ে দোয়া করা জায়েয। এ কথার জন্য মাআরিফ রূহুল মাআনীসহ অন্যান্য গ্রন্থের বরাত দেয়। আয়াত আর এ ব্যাখ্যাগুলো একজন নবীর দোয়ার কথা বলে, যা অনুমতি নিয়ে করা। আজকের কোনো দল বা সরকারের কর্মসূচি এখানে নেই। পাঠকের হাতে এগুলো তুলে দেয় নিয়ত যাচাইয়ের এক কষ্টিপাথর।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking the One Who Bestows",
          "bn": "যিনি দান করেন, তাঁর কাছে চাওয়া"
        },
        "p": [
          {
            "en": "The commentators also bring a report of what Sulayman (AS) asked for. Ibn Majah (1408) records from 'Abdullah ibn 'Amr (RA) that the Prophet ﷺ said: “When Sulaiman bin Dawud finished building Baitil-Maqdis, he asked Allah for three things: judgment that was in harmony with His judgment, a dominion that no one after him would have, and that no one should come to this mosque, intending only to pray there, but he would emerge free of sin as the day his mother bore him.” The Prophet (ﷺ) said: “Two prayers were granted, and I hope that the third was also granted.”",
            "bn": "সুলাইমান (আঃ) কী কী চেয়েছিলেন, সে বিষয়ে তাফসীরকারেরা একটি বর্ণনাও আনেন। ইবন মাজাহ (১৪০৮) আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: “সুলাইমান ইবন দাঊদ বাইতুল মাকদিস নির্মাণ শেষ করে আল্লাহর কাছে তিনটি জিনিস চাইলেন: এমন বিচার, যা তাঁর বিচারের সঙ্গে মিলে যায়; এমন রাজত্ব, যা তাঁর পরে আর কারও হবে না; আর যে কেউ শুধু নামায পড়ার উদ্দেশ্যে এই মসজিদে আসবে, সে যেন গুনাহ থেকে এমনভাবে বেরিয়ে যায়, যেমন ছিল তার মা তাকে জন্ম দেওয়ার দিন।” নবী ﷺ বললেন: “দুটি তো তাঁকে দেওয়া হয়েছে, আর আশা করি তৃতীয়টিও দেওয়া হয়েছে।” (আমাদের অনুবাদ)"
          },
          {
            "en": "Ibn Majah gives it no grading of his own, and an-Nasa'i (693) has it in close wording, likewise ungraded by him. Ibn Kathir cites it first inside a longer narration from Imam Ahmad and notes that these two carry this part. He also relays a report from Salih ibn Mismar, not traced to the Prophet ﷺ, about what Sulayman (AS) asked after Dawud's (AS) death, and from Ahmad a report from Salama ibn al-Akwa' on how the Prophet ﷺ opened his supplications. Those are only mentioned here.",
            "bn": "ইবন মাজাহ নিজে বর্ণনাটির কোনো মান উল্লেখ করেননি। নাসাঈ (৬৯৩)-তেও কাছাকাছি শব্দে এটি আছে, তিনিও কোনো মান বলেননি। ইবন কাসীর প্রথমে এটি আনেন ইমাম আহমাদের একটি দীর্ঘ বর্ণনার ভেতর থেকে, তারপর জানান যে এই অংশটুকু ওই দুজন বর্ণনা করেছেন। তিনি সালিহ ইবন মিসমারের একটি বর্ণনাও আনেন, যা নবী ﷺ পর্যন্ত পৌঁছায় না; বিষয় দাঊদ (আঃ)-এর মৃত্যুর পর সুলাইমান (আঃ) কী চেয়েছিলেন। আর আহমাদ থেকে আনেন সালামা ইবনুল আকওয়া (রাঃ)-এর একটি বর্ণনা, নবী ﷺ কীভাবে দোয়া শুরু করতেন সে বিষয়ে। এগুলোর কেবল উল্লেখই থাকছে এখানে।"
          },
          {
            "en": "The verse itself ends on a name, not a gift. At-Tabari: You bestow what You will on whom You will; in Your hand are the treasuries of all things. The Muyassar: abundant in generosity and giving. Hab li, grant me, and al-Wahhab share the root w-h-b, and so does the passage's opening in 38:30: wa-wahabna li-Dawuda Sulayman, to Dawud We gave Sulayman. Sulayman (AS), who asks for a gift here, had himself been given as one. Ask largely, then; and before ending with innaka anta l-Wahhab, put to your own request the question al-Qurtubi put to his, and answer it honestly.",
            "bn": "আয়াত নিজে শেষ হয় একটি নামে, কোনো দানে নয়। তাবারী: তুমি যা চাও, যাকে চাও, দান করো; সব কিছুর ভান্ডার তোমার হাতে। মুয়াসসার: অফুরন্ত বদান্যতা ও দানের মালিক। হাব লী, আমাকে দাও, আর আল-ওয়াহহাব, দুটিরই মূল ধাতু ও-হ-ব। এ অংশের শুরুতেও ৩৮:৩০ আয়াতে একই ধাতু: ওয়া ওয়াহাবনা লিদাঊদা সুলাইমান, দাঊদকে আমি দান করেছিলাম সুলাইমান। যিনি দান চাইছেন, তিনি নিজেও ছিলেন দাঊদ (আঃ)-এর প্রতি আল্লাহর দান। তাই বড় করে চান। তবে ইন্নাকা আনতাল ওয়াহহাব বলে দোয়া শেষ করার আগে, সুলাইমান (আঃ)-এর চাওয়া নিয়ে কুরতুবী যে প্রশ্ন তুলেছিলেন, সেটি নিজের চাওয়ার সামনে রাখুন, আর সৎভাবে তার উত্তর দিন।"
          }
        ]
      }
    ]
  },
  "38:37": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Wind",
          "bn": "বাতাসের পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-sh-shayatina kulla banna'in wa-ghawwas: and the devils, every builder and diver. The verse is four Arabic words long and has no verb of its own. Its verb sits in the verse before: fa-sakhkharna lahu ar-riha, so We subjected to him the wind (38:36). At-Tabari, al-Qurtubi and al-Baghawi each restore it in the same words, wa-sakhkharna lahu ash-shayatin, and We subjected to him the devils. The devils are a second object of that one verb, so the wind and the devils stand inside a single sentence of gift.",
            "bn": "ওয়াশ-শায়াতীনা কুল্লা বান্নাইন ওয়া গাওয়াস: আর শয়তানদেরকেও, প্রত্যেক নির্মাতা ও ডুবুরিকে। আরবিতে আয়াতটি মাত্র চারটি শব্দের, এর নিজের কোনো ক্রিয়া নেই। ক্রিয়াটা আছে আগের আয়াতে: ফাসাখখারনা লাহুর রীহা, অতঃপর আমি বাতাসকে তাঁর অধীন করে দিলাম (৩৮:৩৬)। তাবারী, কুরতুবী ও বাগাভী তিনজনই সেই ক্রিয়াটা একই ভাষায় ফিরিয়ে আনেন: ওয়া সাখখারনা লাহুশ শায়াতীন, আর শয়তানদেরও তাঁর অধীন করে দিলাম। অর্থাৎ একই ক্রিয়া বাতাসের পর শয়তানদের উপরও খাটে। তাই বাতাস আর শয়তান দুটোই দানের একই বাক্যের ভেতরে।"
          },
          {
            "en": "Al-Qurtubi adds a note on the next phrase. Kulla banna'in, every builder, is a badal, a substitute that restates the devils by naming their work: every builder among them, so they built for him whatever he wished. The verse names only two trades, building and diving, and 38:38 then adds a third group, others bound together in fetters. Al-Qurtubi also remarks, in his first line on the verse, that the devils had been subjected to no one before Sulayman (AS). The gift, in his reading, began with this prophet.",
            "bn": "পরের অংশ নিয়ে কুরতুবী একটা ব্যাকরণগত কথা যোগ করেন। কুল্লা বান্নাইন, প্রত্যেক নির্মাতা, এখানে বাদাল। মানে শয়তানদের কথাই আবার বলা হচ্ছে, এবার তাদের কাজের নাম ধরে: তাদের মধ্যকার প্রত্যেক নির্মাতা, যারা তাঁর ইচ্ছেমতো সবকিছু বানিয়ে দিত। আয়াত দুটি পেশার নাম নেয়, নির্মাণ আর ডুব। এরপর ৩৮:৩৮ আয়াত তৃতীয় একটা দল যোগ করে: আরও কিছু, যারা শিকলে একসঙ্গে বাঁধা। আয়াতের আলোচনার প্রথম লাইনেই কুরতুবী বলেন, সুলাইমান (আঃ)-এর আগে আর কারও অধীনে শয়তানদের দেওয়া হয়নি। তাঁর পাঠে এ দানের শুরু এই নবী থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Raising What Hands Could Not",
          "bn": "মানুষের সাধ্যের বাইরের নির্মাণ"
        },
        "p": [
          {
            "en": "Ibn Kathir divides the subjected devils into two groups. Some were put to work on immense buildings: maharib, tamathil, basins like reservoirs and cauldrons fixed in place, and other arduous labour that human beings were not able to do. It is the same list 34:13 gives, and the reflection on that verse has already walked through it item by item, so it is not repeated here. What Ibn Kathir adds on this verse is the measure of the work: it lay beyond human strength.",
            "bn": "ইবন কাসীর বশীভূত শয়তানদের দুই দলে ভাগ করেন। একদলকে লাগানো হয়েছিল বিশাল সব নির্মাণে: মিহরাব, প্রতিমূর্তি, হাউজের মতো বড় বড় পাত্র, এক জায়গায় গেড়ে বসানো ডেগ, আর এমন সব কঠিন কাজে যা মানুষের পক্ষে করা সম্ভব ছিল না। এই তালিকা ৩৪:১৩ আয়াতের। সেই আয়াতের আলোচনায় প্রতিটি জিনিস ধরে ধরে কথা হয়ে গেছে, তাই এখানে আর তা দোহরানো হলো না। এ আয়াতে ইবন কাসীর নতুন যা দেন তা কাজের মাপ: এ কাজ মানুষের শক্তির বাইরে ছিল।"
          },
          {
            "en": "At-Tabari arranges the same crews a little differently. He gives the builders the maharib and the tamathil, the divers the ornaments drawn from the seas, and assigns the basins and cauldrons to others who hewed them out, with the defiant ones bound in shackles. He then cites Qatada through his chain: they made for him whatever he wished of maharib and tamathil, and the divers brought ornaments up out of the sea. Al-Baghawi likewise keeps the builders to maharib and tamathil, built for him as he wished.",
            "bn": "তাবারী একই দলগুলোকে একটু অন্যভাবে সাজান। নির্মাতাদের ভাগে দেন মিহরাব আর প্রতিমূর্তি, ডুবুরিদের ভাগে সাগর থেকে তোলা অলংকার। আর বড় পাত্র ও ডেগ খোদাই করার কাজ দেন অন্য একদলকে। উদ্ধত যারা, তারা শিকলে বাঁধা। এরপর তিনি নিজের সনদে কাতাদার কথা আনেন: তারা তাঁর ইচ্ছেমতো মিহরাব ও প্রতিমূর্তি বানাত, আর ডুবুরিরা সাগর থেকে অলংকার তুলে আনত। বাগাভীও নির্মাতাদের কাজ মিহরাব ও প্রতিমূর্তিতেই রাখেন, যা তারা তাঁর ইচ্ছেমতো গড়ে দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Pearls From Below the Waves",
          "bn": "ঢেউয়ের নিচ থেকে মুক্তা"
        },
        "p": [
          {
            "en": "Ghawwas, the diver, is glossed by every commentator consulted for this verse in nearly the same terms. At-Tabari and Qatada speak of ornaments brought out of the sea. Ibn Kathir widens it: pearls, jewels and precious things found nowhere but there. As-Sa'di pairs pearls with ornaments. The Muyassar says only that some of them were divers in the seas. Al-Qurtubi and al-Baghawi add the same historical remark in almost the same words: Sulayman (AS) was the first for whom pearls were brought up out of the sea.",
            "bn": "গাওয়াস মানে ডুবুরি। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, সবাই শব্দটা প্রায় একই ভাষায় ব্যাখ্যা করেন। তাবারী ও কাতাদা বলেন সাগর থেকে তোলা অলংকারের কথা। ইবন কাসীর পরিধিটা বাড়ান: মুক্তা, রত্ন আর এমন সব দামি জিনিস, যা সাগর ছাড়া আর কোথাও মেলে না। সা'দী মুক্তার সঙ্গে অলংকারের কথা বলেন। মুয়াসসার শুধু এটুকু বলে যে তাদের কেউ কেউ ছিল সাগরের ডুবুরি। কুরতুবী আর বাগাভী প্রায় একই শব্দে একটা ঐতিহাসিক তথ্য যোগ করেন: সুলাইমান (আঃ)-ই প্রথম ব্যক্তি, যাঁর জন্য সাগর থেকে মুক্তা তোলা হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi also brings a witness from Arabic poetry for the builders. He quotes lines of an-Nabigha adh-Dhubyani, in which God tells Sulayman to rise over the land and hold it back from folly, to subdue the jinn, for He has given them leave to build Tadmur with slabs and columns. Al-Qurtubi sets the lines down without comment, and they are not evidence for the verse's meaning. What they do show is that Sulayman and his jinn builders were already a theme of the poetry the commentator thought worth quoting.",
            "bn": "নির্মাতাদের প্রসঙ্গে কুরতুবী আরবি কবিতা থেকেও একটা সাক্ষ্য আনেন। নাবিগা যুবইয়ানীর কয়েকটি পঙ্‌ক্তি তিনি উদ্ধৃত করেন। সেখানে আল্লাহ সুলাইমানকে বলছেন: ওঠো, দেশের হাল ধরো, তাকে বিভ্রান্তি থেকে আটকে রাখো, জিনদের বশে আনো। আমি তাদের অনুমতি দিয়েছি, তারা পাথরের পাত আর স্তম্ভ দিয়ে তাদমুর গড়বে। কুরতুবী কোনো মন্তব্য ছাড়াই পঙ্‌ক্তিগুলো রেখে দেন। আয়াতের অর্থের প্রমাণ এগুলো নয়। তবে এগুলো দেখায়, সুলাইমান আর তাঁর জিন নির্মাতারা আগে থেকেই কবিতার বিষয় ছিলেন, আর সে কবিতাকে তাফসীরকার উদ্ধৃত করার মতো মনে করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Beings the Word Names",
          "bn": "শব্দটা কাদের নাম"
        },
        "p": [
          {
            "en": "Who were these shayatin? The commentaries consulted for this verse that name their kind call them jinn. Ma'arif al-Qur'an speaks of Sulayman's command over the genre of the jinn. Maududi, in Tafhim al-Qur'an as given on quranx, writes that the satans imply the jinns. The Tanwir al-Miqbas, attributed to Ibn Abbas, calls them the unruly devils, and the Muyassar and as-Sa'di simply speak of the devils subjected to him. None of the commentaries consulted for this verse, these or the others above, reads the word as human beings.",
            "bn": "এই শয়তানেরা কারা? এ আয়াতের জন্য দেখা তাফসীরগুলোর মধ্যে যেগুলো তাদের জাতের কথা বলেছে, সবগুলোই তাদের জিন বলেছে। মাআরিফুল কুরআন বলে সুলাইমান (আঃ)-কে জিন জাতির উপর কর্তৃত্ব দেওয়ার কথা। কুরানএক্স-এ দেওয়া তাফহীমুল কুরআনে মওদূদী লেখেন, শয়তান বলতে এখানে জিনদের বোঝানো হয়েছে। ইবন আব্বাসের নামে প্রচলিত তানবীরুল মিকবাস তাদের বলে অবাধ্য শয়তান। মুয়াসসার আর সা'দী সোজাসুজি বলেন, শয়তানদের তাঁর অধীন করা হয়েছিল। এগুলো হোক বা আগে উল্লেখ করা অন্যগুলো, এ আয়াতের জন্য দেখা কোনো তাফসীরই শব্দটাকে মানুষ অর্থে নেয়নি।"
          },
          {
            "en": "The next verse adds wa-akharina muqarranina fi al-asfad, and others bound together in fetters, and here the commentators give different reasons. At-Tabari and the Muyassar call them the marada, the defiant ones among the devils. Ibn Kathir offers two causes: they had rebelled and refused to work, or their work was bad and they were wrongdoers. As-Sa'di says that whoever of them disobeyed, Sulayman bound in fetters. Maududi adds that the fetters need not have been iron like a human prisoner's; they were held so that they could neither escape nor do further mischief.",
            "bn": "পরের আয়াত যোগ করে: ওয়া আখারীনা মুকাররানীনা ফিল আসফাদ, আর অন্যদেরও, যারা শিকলে একসঙ্গে বাঁধা। এদের বাঁধার কারণ নিয়ে তাফসীরকারেরা ভিন্ন ভিন্ন কথা বলেন। তাবারী আর মুয়াসসার এদের বলেন মারাদা, শয়তানদের মধ্যে যারা উদ্ধত। ইবন কাসীর দুটি কারণের কথা বলেন: হয় তারা বিদ্রোহ করে কাজ করতে অস্বীকার করেছিল, নয়তো তাদের কাজ ছিল খারাপ আর তারা ছিল জালিম। সা'দীর ভাষায়, তাদের মধ্যে যে-ই সুলাইমানের অবাধ্য হতো, তিনি তাকে শিকলে বাঁধতেন। মওদূদী যোগ করেন, সে শিকল মানুষ বন্দির মতো লোহার হতেই হবে এমন নয়। তাদের এমনভাবে আটকে রাখা হয়েছিল যে পালাতেও পারত না, নতুন কোনো অনিষ্টও করতে পারত না।"
          },
          {
            "en": "Since this turns to wrongdoers bound in punishment, one thing must be said plainly. The verse speaks only of what it names, devils subjected to a prophet and the defiant among them restrained, and it licenses nothing against any living person or community. It gives no one leave to call a neighbour a devil, to bind anyone in Sulayman's name, or to claim for himself an authority that Allah gave to one prophet and, as the next sections show, to no one else.",
            "bn": "কথা যেহেতু শাস্তিতে বাঁধা জালিমদের দিকে গেল, একটা বিষয় পরিষ্কার করে বলা দরকার। আয়াত শুধু তা-ই বর্ণনা করে যা কুরআনের বাণীতে আছে: একজন নবীর অধীন করে দেওয়া শয়তান, আর তাদের মধ্যে উদ্ধতদের আটকে রাখা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীকে শয়তান বলে ডাকা, সুলাইমানের নামে কাউকে বেঁধে রাখা, কিংবা আল্লাহ যে কর্তৃত্ব একজন নবীকে দিয়েছেন তা নিজের বলে দাবি করা, কোনোটারই অনুমতি এখানে নেই। পরের অংশগুলো দেখাবে, সে কর্তৃত্ব আর কাউকে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer, or an Exchange",
          "bn": "দোয়ার জবাব, নাকি বিনিময়"
        },
        "p": [
          {
            "en": "Why this gift, and why here? The verses run in order: the trial in 38:34, the prayer for forgiveness and a kingdom in 38:35, then the wind in 38:36 and the devils here. As-Sa'di reads the sequence as a prayer answered. Allah responded to him, forgave him, returned his kingdom to him and added to it a dominion that nobody after him attained. That dominion, as-Sa'di names it, was the subjection of the devils, building whatever he wanted and diving into the sea for pearls and ornaments.",
            "bn": "দানটা কেন, আর এখানেই কেন? আয়াতগুলো ধারাবাহিক: ৩৮:৩৪ আয়াতে পরীক্ষা, ৩৮:৩৫ আয়াতে মাগফিরাত আর রাজত্ব চেয়ে দোয়া, তারপর ৩৮:৩৬ আয়াতে বাতাস, আর এখানে শয়তানেরা। সা'দী এই ক্রমকে পড়েন কবুল হওয়া দোয়া হিসেবে। আল্লাহ তাঁর ডাকে সাড়া দিলেন, তাঁকে মাফ করলেন, তাঁর রাজত্ব ফিরিয়ে দিলেন। সঙ্গে যোগ করলেন এমন এক রাজত্ব, যা তাঁর পরে আর কেউ পায়নি। সা'দী সে রাজত্বের নামও বলে দেন: শয়তানদের বশীভূত করা। তারা তাঁর ইচ্ছেমতো নির্মাণ করত, আর সাগরে ডুব দিয়ে মুক্তা ও অলংকার তুলে আনত।"
          },
          {
            "en": "At-Tabari frames the same gift as an exchange. Allah gave Sulayman power over the devils, he says, in place of the trial sent to him through one of them, the one cast upon his throne. That reading carries at-Tabari's view of the body in 38:34, which is disputed on that verse: Maududi rejects as Talmudic in origin the story in which a devil sat on Sulayman's throne. The two are left here as they stand. Ibn Kathir reports a parallel for the wind from al-Hasan al-Basri: in place of the horses, Allah gave Sulayman something better and swifter.",
            "bn": "তাবারী একই দানকে দেখেন বিনিময় হিসেবে। তাঁর কথায়, শয়তানদেরই একজনের মাধ্যমে সুলাইমান (আঃ)-কে পরীক্ষা করা হয়েছিল, যাকে তাঁর সিংহাসনে ফেলে রাখা হয়েছিল। তার বদলে আল্লাহ তাঁকে শয়তানদের উপর ক্ষমতা দিলেন। এ পাঠের পেছনে আছে ৩৮:৩৪ আয়াতের দেহ নিয়ে তাবারীর মত, আর সে আয়াতে মতটা বিতর্কিত। এক শয়তান সুলাইমানের সিংহাসনে বসেছিল, এই কাহিনিকে মওদূদী তালমুদ থেকে আসা বলে প্রত্যাখ্যান করেন। দুটি মতই এখানে যেমন আছে তেমন রইল। বাতাসের বেলায় ইবন কাসীর হাসান বসরী থেকে একই ধরনের কথা আনেন: ঘোড়াগুলোর বদলে আল্লাহ সুলাইমানকে দিলেন আরও ভালো, আরও দ্রুতগামী কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "None Before Him, None After",
          "bn": "তাঁর আগেও না, পরেও না"
        },
        "p": [
          {
            "en": "Al-Qurtubi says of the devils that they were subjected to nobody before Sulayman. As-Sa'di says the dominion was something nobody attained after him. Between them the two commentators close this verse at both ends. Ma'arif al-Qur'an, commenting on 38:35 to 38:37 together, gives the reason: the subjection of the wind and command over the jinn were exclusive traits of his kingdom, and no kingdom that followed had them. The devils in this verse are the clearest sign of what made his rule unlike any other.",
            "bn": "কুরতুবী বলেন, সুলাইমান (আঃ)-এর আগে আর কারও অধীনে শয়তানদের দেওয়া হয়নি। সা'দী বলেন, এ রাজত্ব তাঁর পরে আর কেউ পায়নি। দুজনের কথা মেলালে আয়াতটার দুই দিকই বন্ধ: আগেও কেউ পায়নি, পরেও না। মাআরিফুল কুরআন ৩৮:৩৫ থেকে ৩৮:৩৭ পর্যন্ত একসঙ্গে আলোচনা করে কারণটা বলে দেয়: বাতাসকে বশ করা আর জিনদের উপর হুকুম চালানো ছিল তাঁর রাজত্বের একান্ত বৈশিষ্ট্য। পরের কোনো রাজত্বে এ দুটো ছিল না। তাঁর শাসন কেন আর সবার থেকে আলাদা, তার সবচেয়ে স্পষ্ট চিহ্ন এ আয়াতের শয়তানেরাই।"
          },
          {
            "en": "Ma'arif records a disagreement on the prayer behind it. Some commentators took min ba'di, after me, to mean other than me, so that Sulayman asked only that nobody in his own time hold such a kingdom, and Maulana Thanavi translated it that way. Most commentators, it says, take the plain sense: let nobody even after me have a kingdom as great. Ma'arif adds that people who claim to command one or a few jinn through occult exercises do not contradict this, since nothing they do compares with what Allah gave Sulayman.",
            "bn": "এর পেছনের দোয়া নিয়ে মাআরিফুল কুরআন একটা মতভেদ উল্লেখ করে। কিছু তাফসীরকার মিন বা'দী, আমার পরে, কথাটাকে পড়েছেন আমি ছাড়া অর্থে। তাহলে সুলাইমান (আঃ) শুধু এটুকু চেয়েছিলেন যে তাঁর নিজের যুগে আর কেউ এমন রাজত্ব না পাক। মাওলানা থানভী অনুবাদও করেছেন সেভাবে। তবে মাআরিফের ভাষায় অধিকাংশ তাফসীরকার সরল অর্থটাই নেন: আমার পরেও কেউ যেন এত বড় রাজত্ব না পায়। মাআরিফ আরও বলে, যারা গোপন আমলের জোরে একটা বা অল্প কয়েকটা জিন বশ করার দাবি করে, তাদের কাজ এর বিরোধী নয়। আল্লাহ সুলাইমানকে যা দিয়েছিলেন, তার সঙ্গে এর কোনো তুলনাই চলে না।"
          },
          {
            "en": "Ibn Kathir carries the point into the Prophet's own life. The narration of the ifrit that the Prophet ﷺ let go out of regard for this prayer has already been told in the reflection on 34:12. Beside it Ibn Kathir sets a second report, from Abu ad-Darda (RA) in Sahih Muslim (542). The Companions heard the Prophet ﷺ in prayer seeking refuge and cursing, and saw him stretch out his hand as though taking hold of something. When he had finished, they asked him what it was.",
            "bn": "ইবন কাসীর কথাটাকে নবী ﷺ-এর নিজের জীবনে নিয়ে যান। যে ইফরিতকে নবী ﷺ এই দোয়ার সম্মানে ছেড়ে দিয়েছিলেন, তার বর্ণনা ৩৪:১২ আয়াতের আলোচনায় এসে গেছে। তার পাশে ইবন কাসীর আরেকটা বর্ণনা রাখেন, সহীহ মুসলিমে (৫৪২) আবুদ দারদা (রাঃ) থেকে। সাহাবিরা শুনলেন, নামাজের মধ্যে নবী ﷺ আশ্রয় চাইছেন, লানত দিচ্ছেন। দেখলেন, তিনি হাত বাড়িয়ে দিয়েছেন, যেন কিছু ধরতে চাইছেন। নামাজ শেষ হলে তাঁরা জিজ্ঞেস করলেন, ব্যাপারটা কী ছিল।"
          },
          {
            "en": "He replied: “Allah's enemy Iblis came with a flame of fire to put it in my face, so I said three times: I seek refuge in Allah from thee. Then I said three times: I curse thee with Allah's full curse. But he did not retreat (on any one of these) three occasions. Thereafter I meant to seize him. I swear by Allah that had it not been for the supplication of our brother Sulaiman he would have been bound, and made an object of sport for the children of Medina.”",
            "bn": "তিনি বললেন: “আল্লাহর দুশমন ইবলিস আগুনের এক শিখা নিয়ে এসেছিল আমার মুখে ছুড়ে দিতে। আমি তিনবার বললাম: তোমার থেকে আল্লাহর আশ্রয় চাই। তারপর তিনবার বললাম: আল্লাহর পূর্ণ লানত তোমার উপর। তবু তিনবারের একটা বারেও সে পিছু হটল না। তখন আমি তাকে ধরতে চাইলাম। আল্লাহর কসম, আমাদের ভাই সুলাইমানের দোয়া না থাকলে সে বাঁধা অবস্থায় সকাল করত, আর মদীনার শিশুরা তাকে নিয়ে খেলত।”"
          },
          {
            "en": "The report stands in Muslim's Sahih, and that inclusion is its grading. Ibn Kathir attaches it to the prayer of 38:35 rather than to this verse alone, yet it bears directly here. The binding of a devil, which 38:38 shows Sulayman doing by gift, is the very thing the Prophet ﷺ held back from, out of regard for what his brother had asked and been given. The restraint is part of the lesson: a gift that belongs to one servant is not taken up by another, however able.",
            "bn": "বর্ণনাটি মুসলিমের সহীহ গ্রন্থে আছে, আর সেখানে স্থান পাওয়াটাই এর মান। ইবন কাসীর একে জুড়েছেন ৩৮:৩৫ আয়াতের দোয়ার সঙ্গে, শুধু এ আয়াতের সঙ্গে নয়। তবু এ আয়াতের সঙ্গেও এর সরাসরি যোগ আছে। ৩৮:৩৮ আয়াত দেখায়, সুলাইমান (আঃ) দান হিসেবে পাওয়া ক্ষমতায় শয়তানদের বেঁধে রাখতেন। ঠিক সেই কাজ থেকেই নবী ﷺ বিরত থাকলেন, কারণ তাঁর ভাই তা চেয়েছিলেন এবং পেয়েছিলেন। এই সংযমও শিক্ষার অংশ। একজন বান্দার জন্য নির্দিষ্ট দান অন্য কেউ হাতে তুলে নেয় না, সে যত সক্ষমই হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Placed Under Command",
          "bn": "হুকুমের অধীনে রাখা শক্তি"
        },
        "p": [
          {
            "en": "Step back from the commentary and look at what the verse sets side by side. The strongest workers in the passage are called shayatin, devils, and here they lay stones and dive for pearls. The verse gives no account of how they were brought to it. It gives only the verb carried over from 38:36, We subjected, and leaves the reader with a plain fact: no creature is too strong or too proud to be put to work when Allah wills it.",
            "bn": "তাফসীর থেকে একটু সরে এসে দেখুন, আয়াত কী কী পাশাপাশি রেখেছে। এ অংশের সবচেয়ে শক্তিশালী কর্মীদের নাম শয়তান। আর এখানে তারা পাথর গাঁথছে, মুক্তার খোঁজে ডুব দিচ্ছে। কীভাবে তাদের এ কাজে আনা হলো, আয়াত তার কোনো বিবরণ দেয় না। শুধু ৩৮:৩৬ আয়াত থেকে টেনে আনা ক্রিয়াটা দেয়: আমি বশীভূত করে দিলাম। পাঠকের হাতে থাকে একটা সোজা সত্য। আল্লাহ চাইলে কোনো সৃষ্টিই এত শক্তিশালী বা এত উদ্ধত নয় যে তাকে কাজে লাগানো যায় না।"
          },
          {
            "en": "The verses that follow keep the gift from turning into a boast. Hadha ata'una, this is Our gift (38:39): the Muyassar glosses it as this great kingdom and special subjection being Allah's gift to Sulayman, to give from or withhold, with no reckoning on him. Then 38:40 closes the passage not with the size of the kingdom but with nearness to Allah and a good return. The devils' labour is the instrument; the nearness is where the verses come to rest.",
            "bn": "পরের আয়াতগুলো এই দানকে অহংকারের বিষয় হতে দেয় না। হাযা আতাউনা, এ আমার দান (৩৮:৩৯)। মুয়াসসারের ব্যাখ্যায়: এই বিশাল রাজত্ব আর বিশেষ এই অধীনতা, সবই সুলাইমানের প্রতি আল্লাহর দান। তা থেকে তিনি যাকে খুশি দেবেন, যাকে খুশি দেবেন না, এর জন্য তাঁকে কোনো হিসাব দিতে হবে না। তারপর ৩৮:৪০ আয়াত অংশটা শেষ করে রাজত্বের বিশালতা দিয়ে নয়, আল্লাহর নৈকট্য আর উত্তম প্রত্যাবর্তনস্থল দিয়ে। শয়তানদের শ্রম এখানে উপায় মাত্র। আয়াতগুলো এসে থামে সেই নৈকট্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Building and Diving in Our Days",
          "bn": "আমাদের দিনের নির্মাণ ও ডুব"
        },
        "p": [
          {
            "en": "No reader will command jinn, and the verse invites nobody to try. But the two crafts it names can serve as a mirror for ordinary work. Some work is building: it rises in public, others can stand inside it, and it is judged by what it holds up. Some work is diving: it goes where nobody watches, and its worth lies in what it brings back to the surface, something precious that nobody knew was down there.",
            "bn": "কোনো পাঠক জিনদের উপর হুকুম চালাবেন না, আর আয়াতও কাউকে সে চেষ্টা করতে ডাকে না। তবে যে দুটি পেশার নাম আয়াতে এসেছে, সাধারণ কাজের জন্য সে দুটো আয়নার মতো। কিছু কাজ নির্মাণের মতো। সবার সামনে তা মাথা তোলে, অন্যরা তার ভেতরে আশ্রয় নেয়, আর তার বিচার হয় সে কী ধরে রাখে তা দিয়ে। কিছু কাজ ডুবের মতো। তা যায় এমন জায়গায়, যেখানে কেউ দেখে না। তার দাম সে উপরে কী তুলে আনে তাতে, এমন কোনো দামি জিনিস, যা নিচে আছে বলে কেউ জানতই না।"
          },
          {
            "en": "Both kinds are given, and both are held for a while. The question the verse leaves is not whether a person's labour is grand or hidden, but under whose command it runs. A builder who forgets the Giver builds for himself; a diver who forgets Him hoards what he brings up. Sulayman's passage, from the prayer of 38:35 to the nearness of 38:40, shows the other way: the widest power a man was ever given, held as a gift under command.",
            "bn": "দুই ধরনের কাজই দান, আর দুটোই কিছুদিনের জন্য হাতে রাখা। আয়াত যে প্রশ্ন রেখে যায় তা এই নয় যে কারও শ্রম জমকালো না লুকানো। প্রশ্ন হলো, সে শ্রম কার হুকুমে চলে। যে নির্মাতা দাতাকে ভুলে যায়, সে গড়ে নিজের জন্য। যে ডুবুরি তাঁকে ভুলে যায়, সে যা তুলে আনে তা জমিয়ে রাখে। ৩৮:৩৫ আয়াতের দোয়া থেকে ৩৮:৪০ আয়াতের নৈকট্য পর্যন্ত সুলাইমান (আঃ)-এর অংশটুকু অন্য পথটা দেখায়। কোনো মানুষকে দেওয়া সবচেয়ে বিস্তৃত ক্ষমতা ছিল তাঁর হাতে, আর তিনি তা ধরে রেখেছিলেন দান হিসেবে, হুকুমের অধীনে।"
          }
        ]
      }
    ]
  },
  "38:39": {
    "sections": [
      {
        "h": {
          "en": "Seven Words That Name a Gift",
          "bn": "সাত শব্দে দানের নাম"
        },
        "p": [
          {
            "en": "Hadha 'ata'una fa-mnun aw amsik bi-ghayri hisab: this is Our gift, so grant or withhold, without account. In Arabic the verse is seven words. It closes a run that began with the trial of Sulayman (AS) in 38:34 and his prayer in 38:35, for forgiveness and for a kingdom fit for no one after him. The wind follows in 38:36, the builders and divers among the devils in 38:37, and others bound in fetters in 38:38. This verse gathers all of it into one word, hadha, this.",
            "bn": "হাযা আতাউনা ফামনুন আও আমসিক বিগাইরি হিসাব: এ আমার দান, অতএব দাও বা রেখে দাও, কোনো হিসাব ছাড়াই। আরবিতে আয়াতটি সাতটি শব্দের। এর আগে একটা ধারাবাহিক বর্ণনা চলেছে। শুরু ৩৮:৩৪-এ সুলাইমান (আঃ)-এর পরীক্ষা দিয়ে, তারপর ৩৮:৩৫-এ তাঁর দোয়া। সেখানে তিনি ক্ষমা চান, আর এমন রাজত্ব চান যা তাঁর পরে আর কারও জন্য শোভা পায় না। ৩৮:৩৬-এ আসে বাতাস, ৩৮:৩৭-এ শয়তানদের মধ্যকার নির্মাতা ও ডুবুরিরা, ৩৮:৩৮-এ শিকলে বাঁধা আরও একদল। এ আয়াত সবকিছু ধরে ফেলে একটি শব্দে: হাযা, এই।"
          },
          {
            "en": "Who is speaking, and to whom? Al-Baghawi supplies the unspoken frame: qulna lahu, We said to him, this is Our gift. As-Sa'di supplies the same words and adds a phrase of his own, fa-qarra bihi 'aynan: so let your eye be cooled by it, be glad of it. The verse is Allah's address to His prophet once the gift has been given. It has three parts: a gift named and claimed by the Giver, a command in two verbs, and a closing phrase about reckoning that the commentators read in more than one way.",
            "bn": "কে বলছেন, কাকে বলছেন? বাগাভী না-বলা অংশটা জুড়ে দেন: কুলনা লাহু, আমি তাকে বললাম, এ আমার দান। সা'দীও একই কথা জোড়েন, সঙ্গে দেন নিজের একটি বাক্যাংশ: ফাকাররা বিহি আইনান, এতে তোমার চোখ জুড়াক, এ নিয়ে খুশি থাকো। তাহলে দান দেওয়া হয়ে যাওয়ার পর এ হলো নবীর প্রতি আল্লাহর সম্বোধন। এর তিনটি অংশ। প্রথমে দানের নাম, যাকে দাতা নিজের দান বলে ঘোষণা করেন। তারপর দুই ক্রিয়ার একটি আদেশ। শেষে হিসাব নিয়ে একটি বাক্যাংশ, যা তাফসীরকারেরা একাধিকভাবে বুঝেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Gift the Word Points To",
          "bn": "ইশারা কোন দানের দিকে"
        },
        "p": [
          {
            "en": "At-Tabari opens by recording that the authorities of interpretation differed over what hadha points to, and which gift 'ata'una means. Some said it is the kingdom Allah gave him. Qatada reports al-Hasan: the kingdom We gave you, so give what you will and withhold what you will. Ad-Dahhak says only: hadha mulkuna, this is Our kingdom. Al-Qurtubi takes the same line in his first sentence on the verse, that the pointing is to the kingdom, and credits it to al-Hasan, ad-Dahhak and others.",
            "bn": "তাবারী শুরুতেই জানান, হাযা কোন দিকে ইশারা করছে আর আতাউনা বলতে কোন দান বোঝানো হয়েছে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। কেউ বলেছেন, এ হলো আল্লাহর দেওয়া রাজত্ব। কাতাদা হাসান থেকে বর্ণনা করেন: যে রাজত্ব তোমাকে দিয়েছি, তা থেকে যা ইচ্ছা দাও, যা ইচ্ছা আটকে রাখো। দাহহাক শুধু বলেন: হাযা মুলকুনা, এ আমার রাজত্ব। কুরতুবীও আয়াতের প্রথম বাক্যেই একই পথ ধরেন। তাঁর কথায় ইশারাটা রাজত্বের দিকে, আর মতটি তিনি হাসান, দাহহাক ও অন্যদের নামে উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir reads it the same way and ties it to the prayer: this that We have given you of the complete kingdom and perfect authority, as you asked Us. Others in at-Tabari's account read hadha as the subjected devils. On their view, he says, the sentence means: this that We gave you, every builder and diver among the devils and others besides, is Our gift. He cites Qatada for it. Coming straight after 38:37 and 38:38, where the builders, the divers and the bound were just named, this reading is easy to follow.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন এবং একে দোয়ার সঙ্গে যুক্ত করেন: পূর্ণ রাজত্ব আর পরিপূর্ণ ক্ষমতা, যা তোমাকে দিয়েছি, যেমন তুমি চেয়েছিলে। তাবারীর বর্ণনায় আরেক দল হাযা বলতে বুঝেছেন বশীভূত শয়তানদের। তাঁদের মতে বাক্যের অর্থ দাঁড়ায়: শয়তানদের মধ্যকার প্রত্যেক নির্মাতা ও ডুবুরি, আর অন্য যা কিছু তোমাকে দিয়েছি, তা আমার দান। এ মতের পক্ষে তিনি কাতাদার উল্লেখ করেন। ৩৮:৩৭ ও ৩৮:৩৮ আয়াতে নির্মাতা, ডুবুরি আর শিকলে বাঁধাদের কথা এইমাত্র এসেছে। ঠিক তার পরে আসায় পাঠটা সহজেই বোঝা যায়।"
          },
          {
            "en": "Then at-Tabari chooses. The soundest view to him is that of al-Hasan and ad-Dahhak, that the gift is the kingdom, and his reason is the order of the verses: Allah mentioned it straight after Sulayman's request for a kingdom fit for no one after him. He had subjected to him what He subjected to no other child of Adam, the wind and the devils. So the sentence means: this kingdom We gave you, and Our subjecting to you what We subjected, is Our gift, what you asked Us to grant. His choice folds the devils into the kingdom instead of setting them against it.",
            "bn": "এরপর তাবারী নিজের মত বেছে নেন। তাঁর কাছে সবচেয়ে সঠিক হাসান ও দাহহাকের মত, অর্থাৎ দানটা হলো রাজত্ব। কারণ হিসেবে তিনি দেখান আয়াতের ক্রম। সুলাইমান (আঃ) চেয়েছিলেন এমন রাজত্ব, যা তাঁর পরে আর কারও জন্য শোভা পায় না, আর আল্লাহ ঠিক তার পরেই এ কথা বলেছেন। আদমসন্তানদের আর কারও বশে যা দেননি, তা তিনি তাঁর বশে দিয়েছিলেন: বাতাস আর শয়তানদের। তাই অর্থ দাঁড়ায়: যে রাজত্ব দিয়েছি আর যা কিছু তোমার বশে এনেছি, এ আমার দান, যা তুমি চেয়েছিলে। তাবারীর বাছাই তাই শয়তানদের রাজত্বের বিপরীতে দাঁড় করায় না, রাজত্বের ভেতরেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving, or Setting Free",
          "bn": "দান করা, নাকি ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "The command fa-mnun aw amsik divides the commentators along the same line. One group reads it as giving: give from the kingdom to whom you will and withhold from whom you will. At-Tabari cites it from al-Hasan through Qatada, from ad-Dahhak, from Mujahid, and from 'Ikrima: give or hold back, there is no reckoning on you. Ibn Kathir has: give to whom you will and deny whom you will. As-Sa'di and al-Baghawi read it the same way, and al-Baghawi defines al-mann as doing good to another.",
            "bn": "ফামনুন আও আমসিক, এই আদেশ নিয়েও তাফসীরকারেরা একই রেখায় দুই ভাগ। এক দল একে দান অর্থে পড়েন: রাজত্ব থেকে যাকে ইচ্ছা দাও, যাকে ইচ্ছা দিয়ো না। তাবারী এ মত আনেন কাতাদার সূত্রে হাসান থেকে, দাহহাক থেকে, মুজাহিদ থেকে আর ইকরিমা থেকে। ইকরিমার কথা: দাও বা রেখে দাও, তোমার উপর কোনো হিসাব নেই। ইবন কাসীর বলেন: যাকে ইচ্ছা দাও, যাকে ইচ্ছা বঞ্চিত করো। সা'দী ও বাগাভীও একইভাবে পড়েন। বাগাভী আল-মান্নের সংজ্ঞা দেন অন্যের প্রতি ইহসান, অর্থাৎ উপকার করা।"
          },
          {
            "en": "The other group reads it of the devils. Qatada, in at-Tabari: these devils, confine whom you will of them in your bonds and your punishment, or release whom you will and so earn a favour with him. Ibn 'Abbas (RA), in a report at-Tabari carries through a family chain: free whom you will of the jinn and keep whom you will. As-Suddi: you favour whom you will of them and set him free, and keep whom you will and put him to work, with no reckoning on you. Al-Baghawi relays the same from Muqatil, and al-Qurtubi from Qatada and as-Suddi.",
            "bn": "অন্য দল একে শয়তানদের ব্যাপারে পড়েন। তাবারীতে কাতাদার কথা: এই শয়তানদের মধ্যে যাকে ইচ্ছা তোমার শিকলে আর শাস্তিতে আটকে রাখো, যাকে ইচ্ছা ছেড়ে দাও, তাতে তার উপর তোমার একটা অনুগ্রহ থাকবে। ইবন আব্বাস (রাঃ) থেকে তাবারী একটি পারিবারিক সনদে আনেন: জিনদের মধ্যে যাকে ইচ্ছা মুক্ত করো, যাকে ইচ্ছা রেখে দাও। সুদ্দীর কথা: যাকে ইচ্ছা অনুগ্রহ করে মুক্তি দেবে, যাকে ইচ্ছা রেখে কাজে লাগাবে, এতে তোমার কোনো হিসাব নেই। বাগাভী একই কথা আনেন মুকাতিল থেকে, আর কুরতুবী কাতাদা ও সুদ্দী থেকে।"
          },
          {
            "en": "Al-Qurtubi adds a note on the verb's shape. For those who take it from al-minna, a favour bestowed, the verb is manna 'alayhi, he did him a favour, and its root is doubled; put into the command form, the two letters nun come apart, and so the verse says umnun. On either reading the two verbs keep their pairing: an open hand that gives or releases, set beside amsik, hold back. Neither side treats the holding back as a fault. In al-Baghawi's words, there is no blame on him in what he gave or in what he held.",
            "bn": "কুরতুবী ক্রিয়ার গঠন নিয়ে একটি টীকা দেন। যাঁরা একে আল-মিন্নাহ, অর্থাৎ অনুগ্রহ থেকে নেন, তাঁদের কাছে মূল ক্রিয়া মান্না আলাইহি, সে তার প্রতি অনুগ্রহ করল। এর ধাতুতে নূন দুবার আছে। আদেশের রূপে আনলে দুই নূন আলাদা হয়ে যায়, তাই আয়াতে এসেছে উমনুন। যে পাঠই নেওয়া হোক, দুই ক্রিয়ার জোড়া অটুট থাকে। একদিকে খোলা হাত, যা দেয় বা ছেড়ে দেয়, পাশে আমসিক, ধরে রাখো। কোনো পক্ষই ধরে রাখাকে দোষ বলে না। বাগাভীর ভাষায়, যা দিয়েছে আর যা রেখেছে, কোনোটাতেই তার উপর দোষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Heard in Another Order",
          "bn": "অন্য ক্রমে শোনা বাক্য"
        },
        "p": [
          {
            "en": "At-Tabari records one more way of hearing the sentence. Some said it is of the kind called al-muqaddam wal-mu'akhkhar, words brought forward and words put back, so that the sense runs: this is Our gift without reckoning, so grant or withhold. Bi-ghayri hisab then describes the gift, not the granting. He notes that this order is reported as the reading of 'Abdullah: hadha fa-mnun aw amsik 'ata'una bi-ghayri hisab. It is a reported reading set beside the recited text, and it does not replace it.",
            "bn": "তাবারী বাক্যটি শোনার আরও একটি ধরন উল্লেখ করেন। কেউ কেউ বলেছেন, এটা আল-মুকাদ্দাম ওয়াল-মুআখখার শ্রেণির, অর্থাৎ কিছু শব্দ আগে আর কিছু পরে সরিয়ে অর্থ বুঝতে হয়। তখন অর্থ দাঁড়ায়: এ আমার হিসাবহীন দান, অতএব দাও বা রেখে দাও। বিগাইরি হিসাব তখন দানের বিশেষণ, দেওয়ার নয়। তাবারী জানান, এই ক্রম আবদুল্লাহর কিরাআত হিসেবে বর্ণিত: হাযা ফামনুন আও আমসিক আতাউনা বিগাইরি হিসাব। এটা পঠিত মূল পাঠের পাশে বর্ণিত একটি কিরাআত, মূল পাঠের জায়গা নেয় না।"
          },
          {
            "en": "The phrase bi-ghayri hisab had several glosses of its own. At-Tabari cites some of the Basran scholars of Arabic for two senses: without recompense or reward, or without minna and without qilla, words for a favour held over someone and for scantiness. Then he gives his own judgment. The right meaning, he says, is that given by the authorities of interpretation: Sulayman is not called to account for what he gives of that kingdom and authority. He calls it right because those authorities agree on it, and he rests his choice on that agreement.",
            "bn": "বিগাইরি হিসাব কথাটিরও একাধিক ব্যাখ্যা আছে। তাবারী বসরার কয়েকজন আরবি ভাষাবিদের নামে দুটি অর্থ উল্লেখ করেন। এক, প্রতিদান বা পুরস্কার ছাড়া। দুই, মিন্নাহ আর কিল্লাহ ছাড়া, অর্থাৎ কারও উপর চাপিয়ে রাখা অনুগ্রহ ছাড়া, আর কমতি ছাড়া। তারপর তিনি নিজের রায় দেন। তাঁর মতে সঠিক অর্থ সেটাই, যা তাফসীরবিদেরা দিয়েছেন: সেই রাজত্ব ও ক্ষমতা থেকে সুলাইমান (আঃ) যা দেবেন, তার জন্য তাঁকে হিসাব দিতে হবে না। একে সঠিক বলার কারণ, তাফসীরের নির্ভরযোগ্য আলেমরা এ ব্যাপারে একমত। তাবারী তাঁর বাছাই দাঁড় করান এই ঐকমত্যের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Blessing but One, Owed",
          "bn": "একটি ছাড়া সব নিয়ামতে দায়"
        },
        "p": [
          {
            "en": "Al-Hasan put the point most sharply. Al-Qurtubi relays it: Allah has given no one a blessing without a tabi'a in it, a liability still to answer for, except Sulayman (AS), for Allah says, this is Our gift, so grant or withhold without account. Al-Baghawi gives the same saying with its consequence spelled out: if he gave, he was rewarded, and if he did not give, no liability fell on him. In at-Tabari's chain from al-Hasan the same pair of words appears: there is on you neither tabi'a nor hisab.",
            "bn": "হাসান কথাটা সবচেয়ে তীক্ষ্ণভাবে বলেছেন। কুরতুবী তা বর্ণনা করেন: আল্লাহ কাউকে এমন কোনো নিয়ামত দেননি যাতে তাবিআহ নেই, অর্থাৎ পরে জবাব দেওয়ার মতো দায় নেই, শুধু সুলাইমান (আঃ) ছাড়া। কারণ আল্লাহ বলেছেন: এ আমার দান, অতএব দাও বা রেখে দাও, কোনো হিসাব ছাড়াই। বাগাভী একই উক্তি আনেন, তার ফলসহ: তিনি দিলে সওয়াব পেতেন, আর না দিলে তাঁর উপর কোনো দায় পড়ত না। তাবারীতে হাসান থেকে আসা সনদেও একই দুটি শব্দ পাওয়া যায়: তোমার উপর তাবিআহও নেই, হিসাবও নেই।"
          },
          {
            "en": "Ad-Dahhak, in at-Tabari, gives the request behind the verse: Sulayman asked for a hani' kingdom, pleasant and untroubled, for which he would not be called to account on the Day of Resurrection, and he was told that in what he gave and what he held back there was no blame on him. As-Sa'di gives the reason for the freedom, and his reason matters: no blame and no reckoning, because Allah knew the perfection of his justice and the excellence of his judgments. The latitude rests on what Allah knew of the man.",
            "bn": "তাবারীতে দাহহাক আয়াতের পেছনের চাওয়াটা বলেন। সুলাইমান (আঃ) চেয়েছিলেন হানী রাজত্ব, এমন স্বস্তির রাজত্ব যার জন্য কিয়ামতের দিন হিসাব দিতে হবে না। তাঁকে বলা হলো: যা দিয়েছ আর যা রেখেছ, কোনোটাতেই তোমার দোষ নেই। এই স্বাধীনতার কারণ দেন সা'দী, আর তাঁর কারণটাই আসল কথা। কোনো দোষও নেই, হিসাবও নেই, কারণ আল্লাহ জানতেন তাঁর ন্যায়বিচার কত পূর্ণ আর তাঁর ফয়সালা কত সুন্দর। ছাড়টা দাঁড়িয়ে আছে মানুষটি সম্পর্কে আল্লাহর জ্ঞানের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Not His in This World Only",
          "bn": "শুধু দুনিয়ার জন্য নয়"
        },
        "p": [
          {
            "en": "As-Sa'di follows the verse with a warning against a misreading: do not suppose this was Sulayman's in this world and not in the next; in the Hereafter he has great good. Ibn Kathir makes the same move. Having told what He gave Sulayman in this world, Allah points out that he will also have a great share with Him on the Day of Resurrection, and Ibn Kathir reads 38:40 as that pointer. In both commentators, the gift without account and the promise that follows it belong together.",
            "bn": "সা'দী আয়াতের পরেই একটি ভুল বোঝা থেকে সাবধান করেন: মনে করো না এ সবকিছু সুলাইমান (আঃ)-এর কেবল দুনিয়ার জন্য, আখিরাতের জন্য নয়। বরং আখিরাতে তাঁর জন্য আছে বিরাট কল্যাণ। ইবন কাসীরও একই দিকে যান। দুনিয়ায় সুলাইমান (আঃ)-কে কী দিয়েছেন, তা বলার পর আল্লাহ জানিয়ে দেন যে কিয়ামতের দিন তাঁর কাছে সুলাইমানের বড় অংশ আছে। ইবন কাসীর ৩৮:৪০ আয়াতকে সেই ইঙ্গিত হিসেবেই পড়েন। দুই তাফসীরকারের কাছেই হিসাবহীন দান আর তার পরের প্রতিশ্রুতি একসঙ্গে চলে।"
          },
          {
            "en": "Al-Qurtubi, writing on 38:35, uses al-Hasan's saying to answer a report about when Sulayman (AS) enters Paradise, which he traces to the author of al-Qut. He calls it a hadith with no basis and argues from the verses themselves: Allah's gift here carries no liability, since it comes by way of grace, and 38:40 promises him nearness and a good return. The report is mentioned here only as one that al-Qurtubi rejects, and its content is not repeated or relied on.",
            "bn": "কুরতুবী ৩৮:৩৫-এর আলোচনায় হাসানের উক্তি দিয়ে একটি বর্ণনার জবাব দেন। বর্ণনাটি সুলাইমান (আঃ) কখন জান্নাতে প্রবেশ করবেন সে সম্পর্কে, আর কুরতুবী একে 'আল-কূত' গ্রন্থের লেখকের বরাতে উল্লেখ করেন। তিনি একে ভিত্তিহীন হাদীস বলেন, আর যুক্তি দেন আয়াত থেকেই। এখানে আল্লাহর দানে কোনো দায় নেই, কারণ তা এসেছে অনুগ্রহ হিসেবে। আর ৩৮:৪০ তাঁকে নৈকট্য ও উত্তম প্রত্যাবর্তনের প্রতিশ্রুতি দেয়। বর্ণনাটি এখানে শুধু কুরতুবীর প্রত্যাখ্যাত বর্ণনা হিসেবে উল্লেখ করা হলো। এর বিষয়বস্তু পুনরাবৃত্তি করা হলো না, এর উপর নির্ভরও করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to One Prophet Alone",
          "bn": "কেবল একজন নবীকে বলা"
        },
        "p": [
          {
            "en": "Ibn Kathir's gloss is strong: whatever you do is permitted to you; judge as you will, and it is right. It has to be read for whom it was said. The Muyassar's gloss ends on laka ya Sulayman, yours, O Sulayman. The address is to one prophet, after a prayer for a kingdom that would suit no one after him, and as-Sa'di grounds the freedom in Allah's knowledge of that prophet's justice. No ruler, official or head of a household today can claim that knowledge about himself.",
            "bn": "ইবন কাসীরের ব্যাখ্যা জোরালো: তুমি যা-ই করো, তোমার জন্য তা বৈধ; যেভাবে ইচ্ছা ফয়সালা করো, তা-ই সঠিক। কথাটা কাকে বলা হয়েছে, তা মাথায় রেখে পড়তে হবে। মুয়াসসারের ব্যাখ্যা শেষ হয় লাকা ইয়া সুলাইমান দিয়ে: এ তোমার জন্য, হে সুলাইমান। সম্বোধন একজন নবীর প্রতি, এমন দোয়ার পরে, যেখানে তিনি চেয়েছিলেন তাঁর পরে আর কারও জন্য শোভা পায় না এমন রাজত্ব। আর সা'দী এ স্বাধীনতার ভিত্তি রাখেন সেই নবীর ন্যায়বিচার সম্পর্কে আল্লাহর জ্ঞানের উপর। আজকের কোনো শাসক, কর্মকর্তা বা পরিবারের কর্তা নিজের সম্পর্কে সে জ্ঞানের দাবি করতে পারে না।"
          },
          {
            "en": "So this must be said plainly. The verse grants an unaccounted hand to Sulayman (AS) alone, by Allah's word, and licenses no ruler or person today to give or withhold as if no one will ask. The reflection on 38:26 has already set Dawud's charge, judge between people with truth, beside such power. The devils freed or kept in bonds are described only as the text describes them, subjected to one prophet; the verse licenses nothing against any living person or community.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। হিসাবহীন হাতের অনুমতি আল্লাহর কথায় দেওয়া হয়েছে কেবল সুলাইমান (আঃ)-কে। আজকের কোনো শাসক বা কোনো মানুষকে এ আয়াত এমনভাবে দেওয়ার বা আটকে রাখার অনুমতি দেয় না, যেন কেউ জিজ্ঞেস করবে না। ৩৮:২৬ আয়াতের আলোচনায় আগেই দেখা গেছে, এমন ক্ষমতার পাশে দাউদ (আঃ)-কে বলা হয়েছিল মানুষের মধ্যে সত্য দিয়ে ফয়সালা করতে। আর যে শয়তানদের মুক্ত করা বা শিকলে রাখার কথা এসেছে, আয়াত কেবল তাদের কথাই বলে, যারা একজন নবীর বশে ছিল। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked How We Gave",
          "bn": "কীভাবে দিলাম, সে প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse says hadha 'ata'una before it says anything about Sulayman's freedom. Before the kingdom is his to use, it is Allah's to name as a gift. That order holds for every reader. What anyone holds, a wage, a house, a voice in other people's affairs, comes under the same first word. What does not carry over is the last phrase. The latitude of bi-ghayri hisab was spoken to one prophet; for everyone else, al-Hasan's saying stands, and every blessing comes with something to answer for.",
            "bn": "সুলাইমান (আঃ)-এর স্বাধীনতার কথা বলার আগে আয়াত বলে: হাযা আতাউনা, এ আমার দান। রাজত্ব তাঁর ব্যবহারের জিনিস হওয়ার আগে তা আল্লাহর দান, আর আল্লাহই তা বলে দেন। এই ক্রম প্রত্যেক পাঠকের বেলায় খাটে। যার হাতে যা আছে, বেতন, বাড়ি, অন্যের ব্যাপারে কিছু বলার অধিকার, সবই পড়ে সেই প্রথম কথার আওতায়। যা খাটে না, তা শেষ বাক্যাংশ। বিগাইরি হিসাবের ছাড় দেওয়া হয়েছিল একজন নবীকে। বাকি সবার জন্য হাসানের কথাই খাটে: প্রতিটি নিয়ামতের সঙ্গে জবাবদিহির কিছু থাকে।"
          },
          {
            "en": "The verb carries a second lesson. Read from al-minna, a favour, as al-Qurtubi explains it, fa-mnun shares its root with al-mann in 2:264: do not invalidate your charities with reminders or injury. Sulayman was told to bestow favour; the believers are told not to spoil their giving by holding it over others. Giving and holding back are both choices made with what was given, and for us both are asked about. The question is whether we give as people who received, and hold back as people who will be asked.",
            "bn": "ক্রিয়াটি আরেকটি শিক্ষাও বহন করে। কুরতুবীর ব্যাখ্যামতো আল-মিন্নাহ, অর্থাৎ অনুগ্রহ থেকে পড়লে ফামনুন আর ২:২৬৪ আয়াতের আল-মান্ন একই ধাতুর। সেখানে বলা হয়েছে: খোঁটা দিয়ে আর কষ্ট দিয়ে তোমাদের দান-সদকা নষ্ট করো না। সুলাইমান (আঃ)-কে বলা হলো অনুগ্রহ করতে, আর মুমিনদের বলা হলো দান করে খোঁটা দিয়ে তা নষ্ট না করতে। দেওয়া আর না দেওয়া, দুটোই পাওয়া জিনিস নিয়ে নেওয়া সিদ্ধান্ত, আর আমাদের দুটোরই জবাব দিতে হবে। প্রশ্ন হলো, আমরা কি দিই পাওয়া মানুষের মতো, আর আটকে রাখি এমন মানুষের মতো, যাকে জিজ্ঞেস করা হবে?"
          }
        ]
      }
    ]
  },
  "38:41": {
    "sections": [
      {
        "h": {
          "en": "From a Kingdom to a Sickbed",
          "bn": "রাজত্ব থেকে রোগশয্যায়"
        },
        "p": [
          {
            "en": "Wa-dhkur 'abdana Ayyub: and remember Our servant Ayyub. The verses before it close the account of Sulayman (AS), given the wind, the builders and a gift without account, and promised nearness and a good return in 38:40. Then, with no bridge, comes a servant who has lost his health. At-Tabari reads the command as spoken to the Prophet Muhammad ﷺ: remember also, O Muhammad, Our servant Ayyub. The call fills this verse, and 38:42 to 38:44 carry the answer.",
            "bn": "ওয়াযকুর আবদানা আইয়ুব: আর স্মরণ করো আমার বান্দা আইয়ুবকে। আগের আয়াতগুলোয় শেষ হয়েছে সুলাইমান (আঃ)-এর কথা। বাতাস, নির্মাতা জিন আর এমন দান তিনি পেয়েছিলেন, যা ইচ্ছেমতো দেওয়া বা রেখে দেওয়ার কোনো হিসাব নেই। ৩৮:৪০ আয়াতে তাঁকে নৈকট্য আর উত্তম ঠিকানার কথা দেওয়া হয়েছে। তারপর কোনো ভূমিকা ছাড়াই আসেন এমন এক বান্দা, যাঁর স্বাস্থ্য চলে গেছে। তাবারীর মতে আদেশটি নবী মুহাম্মাদ ﷺ-কে করা: হে মুহাম্মাদ, আমার বান্দা আইয়ুবকেও স্মরণ করো। ডাকটা এই আয়াতে, আর তার জবাব ৩৮:৪২ থেকে ৩৮:৪৪ আয়াতে।"
          },
          {
            "en": "Why place him here? Al-Qurtubi calls the command an instruction to the Prophet ﷺ to follow these men in patience over what is hard to bear. Ma'arif al-Qur'an says the event is brought in to comfort the Prophet ﷺ and move him to patience. As-Sa'di reads wa-dhkur as: mention him in this Book of remembrance with the finest mention, and praise him with the finest praise. So the verse begins with honour: he is 'abdana, Our servant, before a word is said about his pain.",
            "bn": "তাঁকে এখানে আনা হলো কেন? কুরতুবী বলেন, আদেশটি নবী ﷺ-এর প্রতি নির্দেশ, যেন কষ্টের মুখে ধৈর্যে তিনি এঁদের পথ ধরেন। মাআরিফুল কুরআন বলে, ঘটনাটি আনা হয়েছে নবী ﷺ-কে সান্ত্বনা দিতে আর ধৈর্যে উৎসাহ দিতে। সা'দী ওয়াযকুরের অর্থ করেন এভাবে: উপদেশে ভরা এই কিতাবে তাঁর কথা বলো সবচেয়ে সুন্দরভাবে, তাঁর প্রশংসা করো সবচেয়ে সুন্দর প্রশংসায়। তাই আয়াতের শুরুটাই এক সম্মান। কষ্টের কথা ওঠার আগেই তাঁকে ডাকা হয়েছে আবদানা নামে, আমার বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call for Rescue",
          "bn": "উদ্ধারের জন্য ডাক"
        },
        "p": [
          {
            "en": "Idh nada rabbahu: when he called to his Lord. At-Tabari explains the verb with one added word, mustaghithan: calling on Him for rescue from the trial that had come down on him. As-Sa'di approaches it from the other side. Harm struck Ayyub (AS) and he bore it patiently, taking refuge with no one but Him. He called on Him in supplication, and to Him, not to anyone else, he made his complaint.",
            "bn": "ইয নাদা রব্বাহু: যখন সে তার রবকে ডাকল। তাবারী ক্রিয়াটির ব্যাখ্যায় একটি শব্দ জুড়ে দেন, মুস্তাগীসান: যে বিপদ তাঁর উপর নেমেছিল, তা থেকে উদ্ধার চেয়ে ডাকা। সা'দী একই কথায় পৌঁছান অন্য দিক থেকে। কষ্ট এসেছিল, আর আইয়ুব (আঃ) সবর করেছিলেন। রব ছাড়া আর কারও আশ্রয় তিনি নেননি। দোয়া করে তিনি তাঁকেই ডেকেছেন, আর নালিশ যা ছিল, তা জানিয়েছেন তাঁকেই, অন্য কাউকে নয়।"
          },
          {
            "en": "Al-Qurtubi records a reading of 'Isa ibn 'Umar, inni with a kasra, which turns the words into direct speech: he said, I have been touched. The common reading, anni, reports what the call contained. The same call appears in other words in Surah al-Anbiya': anni massaniya ad-durru wa-anta arhamu ar-rahimin, harm has touched me, and You are the most merciful of those who show mercy (21:83). Ibn Kathir quotes both. That call and its answer are treated under 21:84.",
            "bn": "কুরতুবী ঈসা ইবন উমারের একটি কিরাআত উল্লেখ করেন: ইন্নী, হামযায় যের দিয়ে। এতে কথাটা হয়ে যায় সরাসরি উক্তি: তিনি বললেন, আমাকে ছুঁয়েছে। প্রচলিত কিরাআত আন্নী, যাতে ডাকের ভেতরে কী ছিল, তার খবর দেওয়া হয়। সূরা আম্বিয়াতে একই ডাক এসেছে অন্য শব্দে: আন্নী মাসসানিয়াদ দুররু ওয়া আনতা আরহামুর রাহিমীন, কষ্ট আমাকে ছুঁয়েছে, আর তুমি দয়ালুদের মধ্যে সবচেয়ে বড় দয়ালু (২১:৮৩)। ইবন কাসীর দুটি আয়াতই উদ্ধৃত করেন। সেই ডাক আর তার জবাবের আলোচনা আছে ২১:৮৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nusb, Nusub or Nasab",
          "bn": "নুসব, নুসুব না নাসাব"
        },
        "p": [
          {
            "en": "Bi-nusbin wa-'adhab: with hardship and torment. At-Tabari records that the readers of the great cities read nusb, the second letter unvoweled, except Abu Ja'far, who read nusub, and from whom nasab is also reported. Al-Baghawi gives nusub to Abu Ja'far and nasab to Ya'qub, and says the meaning of them all is one. Al-Qurtubi, through an-Nahhas, corrects al-Farra' on who read what, and assigns nasab to 'Asim al-Jahdari and Ya'qub al-Hadrami. For most grammarians, he adds, the forms share one meaning.",
            "bn": "বিনুসবিউ ওয়া আযাব: কষ্ট আর যন্ত্রণা দিয়ে। তাবারী জানান, বড় বড় শহরের কারীরা পড়েছেন নুসব, দ্বিতীয় হরফে সাকিন দিয়ে। ব্যতিক্রম শুধু আবু জা'ফার। তিনি পড়েছেন নুসুব, আর তাঁর থেকে নাসাবও বর্ণিত আছে। বাগাভী নুসুবকে আবু জা'ফারের আর নাসাবকে ইয়াকুবের কিরাআত বলেন, আর জানান, সবগুলোর অর্থ এক। কে কী পড়েছেন, তা নিয়ে কুরতুবী নাহহাসের সূত্রে ফাররার ভুল শুধরে দেন। কুরতুবীর হিসাবে নাসাব হলো আসিম আল-জাহদারী আর ইয়াকুব আল-হাদরামীর কিরাআত। তিনি যোগ করেন, বেশির ভাগ ব্যাকরণবিদের মতে রূপগুলোর অর্থ একই।"
          },
          {
            "en": "What does the word mean? Al-Qurtubi relays Abu 'Ubayda and others: one form means evil and affliction, the other fatigue and exhaustion. At-Tabari cites a Basran scholar of Arabic for whom the word belongs to torment, since the Arabs say ansabani, he tormented me and wore me down. An-Nabigha's line is a witness: leave me, Umayma, to a wearying care, and to a night I endure whose stars are slow. So the word joins weariness to pain, and the verse pairs it with 'adhab, torment.",
            "bn": "শব্দটির মানে কী? কুরতুবী আবু উবাইদা ও অন্যদের কথা আনেন: একটি রূপের মানে অনিষ্ট ও বিপদ, অন্য রূপের মানে ক্লান্তি ও অবসাদ। তাবারী বসরার এক আরবি ভাষাবিদের মত উদ্ধৃত করেন। তাঁর মতে শব্দটি যন্ত্রণারই শব্দ, কারণ আরবরা বলে আনসাবানী, অর্থাৎ সে আমাকে যন্ত্রণা দিয়েছে, কষ্টে জর্জরিত করেছে। সাক্ষী হিসেবে আসে নাবিগার পঙক্তি: উমাইমা, আমাকে ছেড়ে দাও ক্লান্তিকর দুশ্চিন্তার হাতে, আর এমন রাতের হাতে, যার তারাগুলো নড়তেই চায় না। শব্দটিতে তাই অবসাদ আর ব্যথা একসঙ্গে মেশানো। আয়াত তার পাশে বসিয়েছে আযাব, যন্ত্রণা।"
          }
        ]
      },
      {
        "h": {
          "en": "Body, Wealth, or Both",
          "bn": "দেহ, সম্পদ, না দুটোই"
        },
        "p": [
          {
            "en": "Does each noun name a different loss? Al-Baghawi reports from Qatadah and Muqatil that the nusb was in the body and the 'adhab in wealth. Ibn Kathir gives a similar split under the words it was said: hardship in my body, and torment in my wealth and children. Al-Qurtubi reports the reading too, that the nusb is what struck his body and the 'adhab what struck his wealth, and then judges it: wa-fihi bu'd, there is remoteness in it. He does not say why.",
            "bn": "দুটি শব্দ কি দুটি আলাদা ক্ষতির নাম? বাগাভী কাতাদা ও মুকাতিল থেকে বর্ণনা করেন: নুসব ছিল দেহে, আর আযাব সম্পদে। ইবন কাসীর 'বলা হয়' কথাটি দিয়ে প্রায় একই ভাগ আনেন: কষ্ট আমার দেহে, আর যন্ত্রণা আমার সম্পদ ও সন্তানে। কুরতুবীও মতটি উল্লেখ করেন, নুসব হলো দেহের বিপদ আর আযাব সম্পদের, তারপর রায় দেন: ওয়া ফীহি বু'দ, এতে দূরত্ব আছে। কেন দূর, তা তিনি বলেননি।"
          },
          {
            "en": "Al-Muyassar keeps the words together: Shaytan brought on me fatigue and hardship, and pain in my body, my wealth and my family. As-Sa'di likewise reads the pair as one description, a matter hard, wearying and tormenting, in body, family and wealth. So the commentators agree on how far the trial reached, and differ only on whether the two nouns divide it between them.",
            "bn": "মুয়াসসার শব্দ দুটিকে আলাদা করে না: শয়তান আমার উপর এনেছে ক্লান্তি আর কষ্ট, আর আমার দেহে, সম্পদে ও পরিবারে ব্যথা। সা'দীও জোড়াটিকে একটাই বর্ণনা হিসেবে পড়েন: এমন এক অবস্থা, যা কঠিন, ক্লান্তিকর আর যন্ত্রণাদায়ক। তারপর তিনি দেহের কথাও বলেন, পরিবার আর সম্পদ হারানোর কথাও। তাই পরীক্ষা কতদূর ছড়িয়েছিল, তাতে তাফসীরকারেরা একমত। মতভেদ শুধু এ নিয়ে যে শব্দ দুটি সেটাকে নিজেদের মধ্যে ভাগ করে নিয়েছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Not Named to Him",
          "bn": "মন্দ তাঁর নামে নয়"
        },
        "p": [
          {
            "en": "Why does Ayyub (AS) name Shaytan and not his Lord? Al-Qurtubi gives the answer through Ibn al-'Arabi. Every act, good and evil, has one Creator, Allah, with no partner in creating it. Yet evil is not ascribed to Him in speech, even though it exists by His creating. That, Ibn al-'Arabi writes, is a courtesy in which we have been schooled, and a way of praising Him that we have been taught.",
            "bn": "আইয়ুব (আঃ) রবের নাম না নিয়ে শয়তানের নাম নিলেন কেন? কুরতুবী উত্তর দেন ইবনুল আরাবীর কথায়। ভালো-মন্দ সব কাজের স্রষ্টা একজনই, আল্লাহ। সৃষ্টিতে তাঁর কোনো শরিক নেই। তবু মুখে মন্দকে তাঁর দিকে জোড়া হয় না, যদিও তা অস্তিত্বে আসে তাঁরই সৃষ্টিতে। ইবনুল আরাবীর ভাষায়, এ এক আদব, যা আমাদের শেখানো হয়েছে, আর তাঁর প্রশংসার এক ধরন, যা আমাদের জানানো হয়েছে।"
          },
          {
            "en": "Ibn al-'Arabi gathers three witnesses. Ibrahim (AS): wa-idha maridtu fa-huwa yashfin, and when I fall ill, it is He who heals me (26:80); the illness is spoken of as his own, the healing as his Lord's. The young man with Musa (AS): none made me forget it but Shaytan (18:63). And words the Prophet ﷺ used in remembering his Lord: wa-sh-sharru laysa ilayk, and evil is not to You. Each time, the speaker knows that Allah decrees everything, and still chooses where to place the harm in his sentence.",
            "bn": "ইবনুল আরাবী তিনটি সাক্ষী আনেন। ইবরাহীম (আঃ): ওয়া ইযা মারিদতু ফাহুয়া ইয়াশফীন, আর আমি যখন অসুস্থ হই, তিনিই আমাকে আরোগ্য দেন (২৬:৮০)। অসুখটাকে তিনি বলেছেন নিজের, আরোগ্যকে রবের। মূসা (আঃ)-এর সঙ্গী যুবক: শয়তানই আমাকে তা ভুলিয়ে দিয়েছে (১৮:৬৩)। আর রবের জিকিরে নবী ﷺ-এর মুখের কথা: ওয়াশ শাররু লাইসা ইলাইক, মন্দ তোমার দিকে নয়। প্রতিবারই বক্তা জানেন, সবকিছু আল্লাহর ফয়সালায় ঘটে। তবু বাক্যের ভেতরে কষ্টটা কোথায় বসাবেন, তা তিনি ভেবে ঠিক করেন।"
          },
          {
            "en": "That last line can be checked. Muslim records it in his Sahih, no. 771, from 'Ali ibn Abi Talib (RA), as one line of a longer supplication the Prophet ﷺ said when he stood for prayer: labbayka wa-sa'dayka, wal-khayru kulluhu fi yadayka, wa-sh-sharru laysa ilayk, here I am at Your service, and all good is in Your hands, and evil is not to You. Beside this verse, the rule is whole: good is named as His, and harm is not hung on Him.",
            "bn": "শেষ কথাটি যাচাই করা যায়। মুসলিম তাঁর সহীহে, ৭৭১ নম্বরে, আলী ইবন আবী তালিব (রাঃ) থেকে এটি বর্ণনা করেছেন। নামাযে দাঁড়িয়ে নবী ﷺ যে দীর্ঘ দোয়া পড়তেন, এটি তার একটি অংশ: লাব্বাইকা ওয়া সা'দাইকা, ওয়াল খাইরু কুল্লুহু ফী ইয়াদাইকা, ওয়াশ শাররু লাইসা ইলাইক। অর্থাৎ, আমি হাজির, তোমার সেবায় প্রস্তুত, সব কল্যাণ তোমার হাতে, আর মন্দ তোমার দিকে নয়। এ আয়াতের পাশে রাখলে নিয়মটা পুরো হয়: ভালোকে বলা হয় তাঁর, আর মন্দকে তাঁর দিকে জোড়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far Shaytan Reached",
          "bn": "শয়তানের হাত কতদূর"
        },
        "p": [
          {
            "en": "On what Shaytan actually did, the commentators differ. As-Sa'di takes the words at their surface: Shaytan was given power over his body and blew into it until it broke out in sores, the matter grew hard on him, and his family and wealth perished too. Al-Qurtubi records a narrower reading, which he cites from an-Nahhas: massaniya ash-shaytan means only what reached him of Shaytan's whispering, nothing more, and Allah knows best. One reading gives Shaytan a hand in the illness; the other confines him to the heart's unrest.",
            "bn": "শয়তান আসলে কী করেছিল, তা নিয়ে তাফসীরকারদের মত আলাদা। সা'দী শব্দগুলো বাহ্যিক অর্থে নেন: শয়তানকে তাঁর দেহের উপর ক্ষমতা দেওয়া হয়েছিল। সে তাতে ফুঁ দেয়, দেহে ঘা দেখা দেয়, অবস্থা কঠিন হয়ে ওঠে, আর তাঁর পরিবার ও সম্পদও ধ্বংস হয়। কুরতুবী নাহহাসের সূত্রে এর চেয়ে সংকীর্ণ একটি মত আনেন: মাসসানিয়াশ শাইতান মানে শয়তানের ওয়াসওয়াসা থেকে তাঁর যা পৌঁছেছিল, কেবল সেটুকুই, আর আল্লাহই ভালো জানেন। এক মতে অসুখে শয়তানের হাত আছে। অন্য মতে তার নাগাল শুধু মনের অস্থিরতা পর্যন্ত।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out the same dispute. Some early commentators said Shaytan, envying him, was given power over his body, wealth and children, and caused the disease. Discerning commentators, it reports, rejected this: by the plain statement of the Qur'an Shaytan has no power over the prophets, so he could not have caused the disease. Others said Shaytan planted doubts and scruples in his heart during the illness, which pained him all the more.",
            "bn": "মাআরিফুল কুরআনও একই মতভেদ তুলে ধরে। পূর্বসূরি কিছু তাফসীরকার বলেছেন, শয়তানের প্রভাবেই রোগটা এসেছিল। শয়তান তাঁকে হিংসা করেছিল, আর তাকে তাঁর দেহ, সম্পদ ও সন্তানের উপর ক্ষমতা দেওয়া হয়েছিল। মাআরিফ জানায়, সূক্ষ্মদর্শী তাফসীরকারেরা এ কথা মানেননি। কুরআনের স্পষ্ট ঘোষণা অনুযায়ী নবীদের উপর শয়তানের কোনো ক্ষমতা নেই, কাজেই এ রোগ সে ঘটাতে পারে না। আরেক দলের মতে, অসুখের দিনগুলোয় শয়তান তাঁর মনে নানা সন্দেহ আর দুশ্চিন্তা ঢেলে দিত, তাতে কষ্ট আরও বাড়ত।"
          },
          {
            "en": "Ibn al-'Arabi, in al-Qurtubi, calls the story of the blowing more remote still. Allah, he says, is able to create all of it without Shaytan having any share in it, so that the accursed never gains the comfort of power over the prophets in their wealth, families and persons. Ma'arif al-Qur'an prefers another explanation, tied to the oath of 38:44 and treated there. The disagreement stands; the verse settles only that Ayyub (AS) told his Lord of Shaytan's touch.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী ফুঁ দেওয়ার কাহিনিকে আরও দূরের বলেন। তাঁর কথা, শয়তানের কোনো ভূমিকা ছাড়াই আল্লাহ এর সবকিছু সৃষ্টি করতে সক্ষম, যাতে নবীদের সম্পদ, পরিবার আর প্রাণের উপর ক্ষমতা পেয়ে অভিশপ্তের চোখ জুড়াতে না পারে। মাআরিফুল কুরআন আরেকটি ব্যাখ্যাকে প্রাধান্য দেয়, যা ৩৮:৪৪ আয়াতের শপথের সঙ্গে জড়িত, আর তার আলোচনা সেখানেই আছে। মতভেদটা থেকেই যায়। আয়াত শুধু এটুকু নিশ্চিত করে যে আইয়ুব (আঃ) শয়তানের ছোঁয়ার কথা তাঁর রবকেই জানিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Stories the Verse Leaves Out",
          "bn": "যে কাহিনি আয়াতে নেই"
        },
        "p": [
          {
            "en": "Around these few words the commentaries carry long tales. Al-Qurtubi relays, as what the commentators said, an account of Iblis standing in the seventh heaven, asking leave to test Ayyub (AS), and ruining his wealth, his household and his body in turn. He adds reports that trace the trial to some failing of his. Ibn Kathir gives his own long account of the losses, and of a wife who stayed by him out of her faith.",
            "bn": "এই অল্প কটি শব্দ ঘিরে তাফসীরের বইয়ে দীর্ঘ কাহিনি জমেছে। কুরতুবী 'তাফসীরকারেরা বলেছেন' বলে একটি বিবরণ আনেন। তাতে ইবলীস সপ্তম আসমানে দাঁড়িয়ে আইয়ুব (আঃ)-কে পরীক্ষা করার অনুমতি চায়, তারপর একে একে তাঁর সম্পদ, পরিবার আর দেহ বরবাদ করে। কুরতুবী এমন বর্ণনাও আনেন, যা পরীক্ষার কারণ খোঁজে তাঁর কোনো ত্রুটিতে। ইবন কাসীর নিজেও সব হারানোর লম্বা বিবরণ দেন, আর বলেন এক স্ত্রীর কথা, যিনি ঈমানের টানে তাঁর পাশে থেকে গেছেন।"
          },
          {
            "en": "Ibn al-'Arabi, quoted by al-Qurtubi, rejects the heavenly scene outright: Iblis was sent down under a curse, and Allah, he argues, would not converse with him as the story claims. He answers each alleged failing in turn and holds the prophet clear of them. His verdict: nothing is sound about Ayyub (AS) except what Allah tells in two verses, 21:83 and this one, and nothing sound from the Prophet ﷺ except one narration, of golden locusts falling on him as he bathed, which al-Bukhari records and which this collection treats under 21:84.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী আসমানের দৃশ্যটা পুরোপুরি নাকচ করেন। ইবলীসকে অভিশাপ দিয়ে নামিয়ে দেওয়া হয়েছে, আর কাহিনিতে যেভাবে বলা হয়েছে, আল্লাহ তার সঙ্গে সেভাবে কথা বলেন না। যে ত্রুটিগুলোর কথা বলা হয়, তিনি একটি একটি করে তার জবাব দেন এবং নবীকে সেসব থেকে মুক্ত রাখেন। তাঁর সিদ্ধান্ত: আইয়ুব (আঃ) সম্পর্কে সহীহ কিছু নেই, আল্লাহ দুটি আয়াতে যা জানিয়েছেন তা ছাড়া, ২১:৮৩ আর এই আয়াত। আর নবী ﷺ থেকে সহীহ আছে কেবল একটি বর্ণনা: গোসলের সময় তাঁর উপর সোনার পঙ্গপাল ঝরে পড়ার কথা। বুখারী তা বর্ণনা করেছেন, আর এই সংকলনে তার আলোচনা আছে ২১:৮৪ আয়াতে।"
          },
          {
            "en": "The Isra'iliyyat, Ibn al-'Arabi goes on, are not accepted by the scholars, and he advises the reader to leave their lines alone. Al-Qurtubi then brings a saying of Ibn 'Abbas (RA), which al-Bukhari records (7363). It reminds Muslims that their own Book is the latest to come from Allah, that they read it pure, and that the knowledge it brought them is enough. Ma'arif al-Qur'an adds that neither the Qur'an nor any hadith describes the nature of the illness, and that discerning commentators do not accept the reports that claim to describe it.",
            "bn": "ইবনুল আরাবী আরও বলেন, আলেমরা ইসরাঈলী বর্ণনা গ্রহণ করেননি, তাই সেসব লেখা পাশ কাটিয়ে যাও। এরপর কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর একটি কথা, যা বুখারী বর্ণনা করেছেন (৭৩৬৩)। তাতে মুসলিমদের মনে করিয়ে দেওয়া হয়, তাদের নিজেদের কিতাবই আল্লাহর কাছ থেকে আসা সবচেয়ে নতুন, তারা তা পড়ে খাঁটি অবস্থায়, আর এ কিতাব যে জ্ঞান এনেছে তা-ই তাদের জন্য যথেষ্ট। মাআরিফুল কুরআন যোগ করে, রোগটা কী ছিল, কুরআনও তা বলেনি, কোনো হাদীসও নয়। আর যে বর্ণনাগুলো তার বিবরণ দিতে চায়, সূক্ষ্মদর্শী তাফসীরকারেরা সেগুলো গ্রহণ করেননি।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Jarir and Ibn Abi Hatim, a report from Anas (RA) raised to the Prophet ﷺ about the length of the trial and how it ended. No source consulted here grades it, and the article builds nothing on it. None of the commentaries read for this verse attaches a sound hadith to it or gives it an occasion of revelation.",
            "bn": "ইবন কাসীর ইবন জারীর ও ইবন আবী হাতিমের সূত্রে আনাস (রাঃ)-এর একটি বর্ণনাও আনেন, যা নবী ﷺ-এর দিকে সম্পৃক্ত। বিষয় পরীক্ষার মেয়াদ আর তার সমাপ্তি। এখানে দেখা কোনো সূত্রে তার মান যাচাইয়ের উল্লেখ নেই, তাই এ লেখা তার উপর কিছুই দাঁড় করায় না। যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি, শানে নুযূলও দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Telling the Pain to Allah",
          "bn": "কষ্টের কথা আল্লাহকে বলা"
        },
        "p": [
          {
            "en": "What does the verse ask of its listener? First, a direction for complaint. Ayyub (AS) names his pain plainly; he does not pretend it away. But he names it to his Lord. As-Sa'di's phrase is exact: to Him, not to anyone else, he complained. Telling Allah of a hardship is not a failure of patience. The next verse answers the call, and 38:44 closes with inna wajadnahu sabiran, We found him patient. The patience Allah praised had this call inside it.",
            "bn": "আয়াতটি শ্রোতার কাছে কী চায়? প্রথমত, নালিশের ঠিকানা। আইয়ুব (আঃ) কষ্টের কথা সোজাসুজি বলেন, না-থাকার ভান করেন না। কিন্তু বলেন রবকে। সা'দীর কথাটা মাপা: তাঁকেই, অন্য কাউকে নয়, তিনি নালিশ জানিয়েছেন। আল্লাহকে বিপদের কথা বলা সবরের ঘাটতি নয়। পরের আয়াতেই ডাকের জবাব আসে, আর ৩৮:৪৪ আয়াত শেষ হয় ইন্না ওয়াজাদনাহু সাবিরা দিয়ে, আমি তাকে পেয়েছি ধৈর্যশীল। আল্লাহ যে সবরের প্রশংসা করেছেন, এই ডাক তারই ভেতরের অংশ।"
          },
          {
            "en": "Second, the courtesy of the tongue. In pain, people say things about Allah they would not say in health. The verse shows a prophet at the end of his strength still choosing his words: the harm named, Shaytan named, and nothing said that hangs the harm on his Lord. Third, restraint about what is not told. The Qur'an gives the call, the cause he named and the relief; the verse loses nothing when the long tales are set aside.",
            "bn": "দ্বিতীয়ত, জিহ্বার আদব। কষ্টে পড়ে মানুষ আল্লাহ সম্পর্কে এমন কথা বলে ফেলে, যা সুস্থ অবস্থায় বলত না। আয়াতে দেখা যায়, শক্তির শেষ সীমায় দাঁড়িয়েও একজন নবী শব্দ বেছে নিচ্ছেন। কষ্টের নাম আছে, শয়তানের নাম আছে, কিন্তু কষ্টকে রবের দিকে জোড়ার মতো একটি কথাও নেই। তৃতীয়ত, যা বলা হয়নি, তা নিয়ে সংযম। কুরআন দিয়েছে ডাকটা, তিনি যে কারণের নাম নিয়েছেন সেটা, আর পরের মুক্তি। লম্বা কাহিনিগুলো সরিয়ে রাখলেও আয়াতের কিছুই হারায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on the Sick",
          "bn": "অসুস্থের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse tells what one prophet said of his own trial, to his own Lord. It licenses nothing against any living person. It gives no one warrant to tell a sick or bereaved person that Shaytan has seized them, or that their illness punishes a hidden sin, and none to accuse a neighbour of bringing harm on another through the unseen. Ayyub (AS) spoke about himself, and he spoke to Allah; he passed no judgement on anyone else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন নবীর কথা জানায়, যা তিনি নিজের পরীক্ষা নিয়ে নিজের রবকে বলেছিলেন। কোনো জীবিত মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অসুস্থ বা স্বজনহারা কাউকে এ কথা বলার অধিকার এটি কাউকে দেয় না যে তাকে শয়তানে ধরেছে, কিংবা তার অসুখ কোনো গোপন গুনাহর সাজা। কোনো প্রতিবেশীর ঘাড়ে এই অভিযোগ চাপানোরও অনুমতি দেয় না যে সে অদৃশ্যের পথে কারও ক্ষতি করেছে। আইয়ুব (আঃ) বলেছিলেন নিজের কথা, আর বলেছিলেন আল্লাহকে। অন্য কারও উপর তিনি কোনো রায় দেননি।"
          },
          {
            "en": "Nor does a long illness mark anyone as far from Allah. The man this verse describes is called 'abdana, Our servant, in its opening words, and three verses later he is found patient and named an excellent servant. Whoever is ill or grieving today can take the shape of his call: tell Allah the truth of the pain, keep the tongue courteous toward Him, and leave the reasons for the trial with Him, since He alone knows them.",
            "bn": "দীর্ঘ অসুখও কাউকে আল্লাহ থেকে দূরের মানুষ বানায় না। এ আয়াত যাঁর কথা বলে, প্রথম শব্দেই তাঁকে ডাকা হয়েছে আবদানা, আমার বান্দা। তিনটি আয়াত পরে তাঁকে পাওয়া গেছে ধৈর্যশীল, নাম দেওয়া হয়েছে উত্তম বান্দা। আজ যিনি অসুস্থ বা শোকে আছেন, তিনি এই ডাকের ধরনটা নিতে পারেন। কষ্টের সত্যিটা আল্লাহকে বলুন, তাঁর ব্যাপারে মুখের আদব রাখুন, আর পরীক্ষার কারণ তাঁর হাতেই ছেড়ে দিন, কারণ তা কেবল তিনিই জানেন।"
          }
        ]
      }
    ]
  },
  "38:44": {
    "sections": [
      {
        "h": {
          "en": "An Oath After the Healing",
          "bn": "সুস্থতার পরে বাকি এক কসম"
        },
        "p": [
          {
            "en": "This verse is the last of four that Surah Sad gives to Ayyub (AS). In 38:41 he calls to his Lord that Shaytan has touched him with hardship and torment. In 38:42 he is told to strike the ground with his foot, and water appears for washing and for drinking. In 38:43 his family is given back to him with as many again, a mercy and a reminder for people of understanding. Then 38:44, fourteen Arabic words, closes the story not on the healing but on an oath.",
            "bn": "সূরা সাদ আইয়ুব (আঃ)-এর কথা বলেছে চারটি আয়াতে, এটি তার শেষটি। ৩৮:৪১ আয়াতে তিনি রবকে ডেকে বলেন, শয়তান তাঁকে কষ্ট আর যন্ত্রণায় ফেলেছে। ৩৮:৪২ আয়াতে তাঁকে বলা হয় পা দিয়ে মাটিতে আঘাত করতে, আর বেরিয়ে আসে গোসলের ও পান করার পানি। ৩৮:৪৩ আয়াতে পরিবার ফিরে পান, সঙ্গে তাদের সমান আরও, রহমত হিসেবে আর বোধসম্পন্নদের জন্য উপদেশ হিসেবে। তারপর ৩৮:৪৪, আরবিতে ১৪টি শব্দ। গল্পটা এখানে সুস্থতায় শেষ হয় না, শেষ হয় একটা কসমে।"
          },
          {
            "en": "The words fall into three parts. A command: wa-khudh bi-yadika dighthan fa-drib bihi wa-la tahnath, take in your hand a bundle, strike with it, and do not break your oath. A finding: inna wajadnahu sabiran, We found him patient. And praise: ni'ma al-'abd, innahu awwab, an excellent servant, truly he was ever turning back. Surah al-Anbiya tells the same rescue in 21:83 and 21:84, and the reflection here on 21:87 places it in that chain of answered calls. Only Surah Sad keeps the bundle.",
            "bn": "শব্দগুলো তিনটি ভাগে সাজানো। প্রথমে আদেশ: ওয়া খুয বিয়াদিকা দিগসান ফাদরিব বিহি ওয়া লা তাহনাস, হাতে এক আঁটি নাও, তা দিয়ে আঘাত কর, কসম ভেঙো না। তারপর আল্লাহর সাক্ষ্য: ইন্না ওয়াজাদনাহু সাবিরা, আমি তাঁকে ধৈর্যশীল পেয়েছি। শেষে প্রশংসা: নি'মাল আবদ, ইন্নাহু আওয়াব, কত উত্তম বান্দা, তিনি বারবার ফিরে আসতেন। সূরা আম্বিয়া একই উদ্ধারের কথা বলে ২১:৮৩ ও ২১:৮৪ আয়াতে। এখানে ২১:৮৭ আয়াতের আলোচনা সেটিকে সাড়া পাওয়া ডাকগুলোর ধারায় রেখেছে। তবে আঁটির কথা আছে শুধু সূরা সাদে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Handful of Stalks",
          "bn": "এক মুঠো ডাঁটা"
        },
        "p": [
          {
            "en": "At-Tabari defines a dighth as whatever is gathered together of a thing, like a bundle of fresh fodder, or a handful of tree twigs, grass or date stalks, anything that stands on a stem. He supports it with a line of Awf ibn al-Khari': below me a sturdy mare I have tied, and thrown to her a dighth of sweet fresh grass. Al-Baghawi gives the same core, a handful of tree twigs or grass. The Muyassar and as-Sa'di both say a bundle of shamarikh, the slender stalks of a cluster.",
            "bn": "তাবারীর সংজ্ঞায় দিগস হলো কোনো কিছুর একসঙ্গে জড়ো করা গোছা: যেমন তাজা ঘাসের আঁটি, কিংবা গাছের ডাল, ঘাস বা খেজুরের ডাঁটার এক মুঠো, মানে ডাঁটার উপর দাঁড়ানো যে-কোনো কিছু। প্রমাণ হিসেবে তিনি আনেন আওফ ইবনুল খারি'র কবিতার একটি চরণ: আমার নিচে বেঁধে রেখেছি এক তাগড়া ঘোটকী, আর তার সামনে ছুড়ে দিয়েছি সুগন্ধি তাজা ঘাসের এক দিগস। বাগাভীও মূল কথা একই বলেন: গাছের ডাল বা ঘাসের এক মুঠো। মুয়াসসার আর সা'দী দুজনেই বলেন, শামারীখের আঁটি, অর্থাৎ ছড়ার সরু ডাঁটার গোছা।"
          },
          {
            "en": "On what the bundle was made of, the early reports diverge. At-Tabari carries three from Ibn Abbas (RA): through one chain, simply a bundle; through another, a bundle of fresh plants matching the number he had sworn; and through Mujahid, al-athl, the tamarisk. Al-Qurtubi has from Ibn Abbas a different picture, the ithkal of the date palm, the whole fruit stalk with its branching shamarikh. At-Tabari adds Ata': fresh sticks; ad-Dahhak: fresh branches of trees; and Ibn Zayd: a single bundle of pasture grass.",
            "bn": "আঁটিটা কিসের ছিল, সে প্রশ্নে পূর্বসূরিদের বর্ণনা ভিন্ন ভিন্ন। তাবারী ইবন আব্বাস (রাঃ) থেকে তিনটি বর্ণনা আনেন। এক সূত্রে শুধু আঁটি। আরেক সূত্রে তাজা উদ্ভিদের আঁটি, কসমে যত সংখ্যা ছিল তত। আর মুজাহিদের সূত্রে আল-আসল, অর্থাৎ ঝাউগাছ। কুরতুবী ইবন আব্বাস থেকে আনেন ভিন্ন ছবি: খেজুরগাছের ইসকাল, শাখা-প্রশাখাসহ গোটা কাঁদির ডাঁটা। তাবারী আরও আনেন আতার কথা: তাজা কাঠি। দাহহাক বলেন গাছের তাজা ডাল, আর ইবন যায়দ বলেন চারণভূমির ঘাসের একটিমাত্র আঁটি।"
          },
          {
            "en": "Al-Qurtubi adds two more. Under the words it was said, a fistful of grass mixed fresh with dry. And from Ibn Shihab, introduced with the verb za'ama, he claimed, that the bundle was thumam, a kind of grass. So the commentators name tamarisk, palm stalk, pasture grass and thumam, and none of them settles the matter for the others. What they share matters more than where they part: many slender things held in a single hand, never a heavy rod. Every reading keeps the instrument light.",
            "bn": "কুরতুবী আরও দুটি মত যোগ করেন। 'বলা হয়' বলে আনেন: তাজা আর শুকনো মেশানো এক মুঠো ঘাস। আর ইবন শিহাব থেকে আনেন, 'যা'আমা' অর্থাৎ 'তাঁর ধারণা' শব্দ জুড়ে দিয়ে, যে আঁটিটা ছিল সুমাম নামের এক রকম ঘাস। তাহলে তাফসীরকারেরা বলছেন ঝাউ, খেজুরের ডাঁটা, চারণের ঘাস, সুমাম। এর কোনোটিই বাকিগুলোকে বাদ দিয়ে প্রশ্নটার মীমাংসা করে না। তবে যেখানে সবাই একমত, সেটাই বেশি জরুরি: এক হাতে ধরা অনেকগুলো সরু জিনিস, কখনোই ভারী লাঠি নয়। সব মতেই উপকরণটা হালকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ninety-Nine Stalks or More",
          "bn": "নিরানব্বই ডাঁটা, নাকি আরও"
        },
        "p": [
          {
            "en": "How many stalks were in the hand? Qatadah, in at-Tabari, is exact: he was ordered to take a branch bearing 99 thin rods, the stem itself making up the hundred, and he struck her a single blow. Qatadah closes with a sentence worth keeping: so the prophet of Allah fulfilled his oath, Allah lightened it for His servant woman, and Allah is Merciful. Ibn Zayd counts differently: a bundle of grass holding more than a hundred stems, struck once, and that counts as a hundred strikes.",
            "bn": "হাতে কয়টি ডাঁটা ছিল? তাবারীর বর্ণনায় কাতাদা একেবারে নির্দিষ্ট করে বলেন: তাঁকে আদেশ দেওয়া হলো এমন এক ডাল নিতে, যাতে ৯৯টি সরু কাঠি, আর মূল ডালটি মিলে পুরো একশো। তা দিয়ে তিনি স্ত্রীকে একবার আঘাত করলেন। কাতাদা শেষ করেন মনে রাখার মতো এক বাক্যে: আল্লাহর নবী কসম পূর্ণ করলেন, আল্লাহ তাঁর বান্দীর জন্য তা হালকা করে দিলেন, আর আল্লাহ দয়ালু। ইবন যায়দ গোনেন অন্যভাবে: ঘাসের একটি আঁটি, যাতে একশোর বেশি ডাঁটা। একবার আঘাত, আর সেটাই একশো আঘাত গণ্য হয়।"
          },
          {
            "en": "Ad-Dahhak, and Ibn Abbas through the second of at-Tabari's chains, tie the count to the oath itself: as many stalks as he had sworn blows. The later commentators fix the figure at a hundred. Ibn Kathir has a shimrakh holding a hundred rods; as-Sa'di, a hundred shamarikh; al-Baghawi, a hundred small sticks; al-Qurtubi, shamarikh about a hundred in number. The count varies by a stalk or two; the single blow is common to every account. The oath, by most of them, was a hundred lashes; al-Baghawi says a hundred strokes of the whip.",
            "bn": "দাহহাক, আর তাবারীর দ্বিতীয় সূত্রে ইবন আব্বাস, সংখ্যাটা বেঁধে দেন কসমের সঙ্গেই: কসমে যত আঘাতের কথা ছিল, ডাঁটাও তত। পরের তাফসীরকারেরা সংখ্যাটা একশোতে স্থির করেন। ইবন কাসীরের কথায় একশো কাঠিওয়ালা শিমরাখ। সা'দীর কথায় একশো শামারীখ। বাগাভী বলেন একশো ছোট কাঠি, আর কুরতুবী বলেন প্রায় একশো শামারীখ। সংখ্যা এক-দুটি ডাঁটায় এদিক-সেদিক হয়। কিন্তু আঘাত যে একবারই, সেটা সব বর্ণনায় একই। বেশিরভাগের মতে কসমটা ছিল একশো বেত্রাঘাতের। বাগাভী বলেন চাবুকের একশো আঘাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Reasons Behind the Vow",
          "bn": "কসমের পেছনের চার বর্ণনা"
        },
        "p": [
          {
            "en": "The Qur'an does not say why the oath was sworn. Al-Qurtubi gathers four reports. The first he relates from Ibn Abbas: Iblis met her in the form of a physician and offered to treat Ayyub on condition that, once cured, he would say: you healed me. She agreed and put it to her husband, who swore to strike her and said: woe to you, that was Shaytan. The second, from Sa'id ibn al-Musayyib: she brought him more bread than usual, and he feared she had come by it dishonestly.",
            "bn": "কসমটা কেন করা হয়েছিল, কুরআন তা বলেনি। কুরতুবী চারটি বর্ণনা জড়ো করেন। প্রথমটি ইবন আব্বাস থেকে: ইবলীস চিকিৎসকের বেশে তাঁর স্ত্রীর সামনে আসে। প্রস্তাব দেয়, আইয়ুবের চিকিৎসা করবে, শর্ত একটাই: সেরে উঠলে তিনি বলবেন, তুমিই আমাকে সারিয়েছ। স্ত্রী রাজি হয়ে স্বামীকে কথাটা বলেন। তিনি তাঁকে মারার কসম করেন আর বলেন: আফসোস তোমার জন্য, ও তো শয়তান। দ্বিতীয়টি সাঈদ ইবনুল মুসাইয়িব থেকে: স্ত্রী একদিন রোজকার চেয়ে বেশি রুটি নিয়ে আসেন, আর তিনি আশঙ্কা করেন রুটিটা অসৎ পথে আসেনি তো।"
          },
          {
            "en": "The third is from Yahya ibn Sallam and others: Shaytan tempted her to have Ayyub slaughter a young goat as an offering to him, with the promise that he would recover. The fourth al-Qurtubi gives under the words it was said: finding nothing else to bring him, she sold her locks of hair for two loaves. Ibn Kathir keeps only this last account, as a braid sold for bread, also with it was said, and adds: it was said, for other reasons. Qatadah, in at-Tabari, says she put something to him that Iblis had urged on her, driven by distress.",
            "bn": "তৃতীয়টি ইয়াহইয়া ইবন সাল্লাম ও অন্যদের থেকে: শয়তান তাঁকে প্ররোচনা দেয়, আইয়ুব যেন তার উদ্দেশে একটি ছাগলছানা জবাই করেন, তাহলেই তিনি সেরে উঠবেন। চতুর্থটি কুরতুবী আনেন 'বলা হয়' বলে: স্বামীর জন্য আনার মতো আর কিছু না পেয়ে তিনি নিজের চুলের গোছা বেচে দুটি রুটি কেনেন। ইবন কাসীর শুধু এই শেষ বর্ণনাটি রাখেন, বেণি বেচে রুটি, সেটাও 'বলা হয়' দিয়ে। সঙ্গে যোগ করেন: আরও বলা হয়, অন্য কোনো কারণে। তাবারীর বর্ণনায় কাতাদা বলেন, কষ্টে দিশেহারা হয়ে তিনি স্বামীর কাছে এমন এক প্রস্তাব তোলেন, যা ইবলীস তাঁকে করতে প্ররোচিত করেছিল।"
          },
          {
            "en": "None of these accounts comes in the commentaries consulted here with a grading or with a chain traced to the Prophet ﷺ; they are reports and sayings, and the article holds them as such. The commentators who summarise speak more plainly about her. The Muyassar says he was angered with her over a small matter during his illness, and that she was a righteous woman. As-Sa'di calls her righteous and good to him. Ma'arif al-Qur'an says she had done nothing to deserve the strokes. The verse leaves the cause unspoken.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তাতে এসব বর্ণনার কোনোটির সঙ্গে মান নির্ণয় নেই, নবী ﷺ পর্যন্ত পৌঁছানো সনদও নেই। এগুলো বর্ণনা আর উক্তি, এখানেও সেভাবেই রাখা হলো। যাঁরা সংক্ষেপে তাফসীর করেছেন, তাঁরা স্ত্রীর ব্যাপারে আরও স্পষ্ট। মুয়াসসার বলে, অসুস্থতার সময় সামান্য এক বিষয়ে তিনি স্ত্রীর উপর রাগ করেছিলেন, আর তিনি ছিলেন নেককার নারী। সা'দী তাঁকে বলেন নেককার, স্বামীর প্রতি সদয়। মাআরিফুল কুরআন বলে, এই আঘাত পাওয়ার মতো কিছুই তিনি করেননি। কারণটা আয়াত নিজে বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Out for Both",
          "bn": "দুজনের জন্যই বেরোনোর পথ"
        },
        "p": [
          {
            "en": "Ibn Kathir frames the verse as a question of repayment. When Allah had healed him, how could her complete service, her mercy, compassion and kindness be met with a beating? So Allah gave him a ruling: take a shimrakh with a hundred rods and strike her once, and his oath was fulfilled, he came out of breaking it, and he kept his vow. Then Ibn Kathir names the pattern, citing 65:2 and 65:3: whoever is mindful of Allah, He makes for him a way out.",
            "bn": "ইবন কাসীর আয়াতটিকে দেখেন প্রতিদানের প্রশ্ন হিসেবে। আল্লাহ যখন তাঁকে সারিয়ে তুললেন, তখন স্ত্রীর এত পূর্ণ সেবা, এত দয়া, মমতা আর সদাচরণের জবাব কি মার দিয়ে দেওয়া যায়? তাই আল্লাহ তাঁকে ফয়সালা জানিয়ে দিলেন: একশো কাঠিওয়ালা একটি শিমরাখ নাও, তা দিয়ে একবার আঘাত কর। এতে কসম পূর্ণ হলো, ভঙ্গের দায় থেকে তিনি বেরিয়ে এলেন, মানতও রক্ষা হলো। তারপর ইবন কাসীর ৬৫:২ ও ৬৫:৩ আয়াত টেনে নিয়মটা বলে দেন: যে আল্লাহকে ভয় করে, তিনি তার জন্য বেরোনোর পথ করে দেন।"
          },
          {
            "en": "The Muyassar puts it in a single line: Allah had mercy on her, and on him, by this ruling. As-Sa'di says the same, in the same order. The mercy runs both ways. The wife is spared the pain of a hundred blows, and Ayyub (AS) is spared the breaking of an oath sworn by Allah. Ma'arif al-Qur'an, drawing on Bayan al-Qur'an, adds that Allah Himself showed him how to fulfil the oath in a token form, because she had cared for him so well.",
            "bn": "মুয়াসসার পুরো কথাটা বলে এক লাইনে: এই ফয়সালা দিয়ে আল্লাহ স্ত্রীর প্রতিও দয়া করলেন, তাঁর প্রতিও। সা'দীও একই কথা বলেন, একই ক্রমে। দয়া এখানে দুদিকেই গেছে। স্ত্রী রেহাই পেলেন একশো আঘাতের যন্ত্রণা থেকে, আর আইয়ুব (আঃ) রেহাই পেলেন আল্লাহর নামে করা কসম ভাঙা থেকে। মাআরিফুল কুরআন, বায়ানুল কুরআনের বরাতে, যোগ করে: স্ত্রী তাঁর এত ভালো সেবা করেছিলেন বলেই আল্লাহ নিজে তাঁকে প্রতীকী উপায়ে কসম পূর্ণ করার পথ দেখিয়ে দিলেন।"
          },
          {
            "en": "Al-Qurtubi draws a legal ruling from the verse: that a husband may strike his wife by way of discipline. He fences it in the same breath. Allah ordered the bundle, he writes, so that Ayyub would not strike beyond the limit of discipline, since a husband has no right to go past that limit, and he quotes the Prophet's words, strike them in a way that is not severe, referring the reader back to Surah an-Nisa. The ruling is his, and it is reported here as his.",
            "bn": "কুরতুবী আয়াত থেকে একটি ফিকহি বিধান বের করেন: শাসনের উদ্দেশ্যে স্বামী স্ত্রীকে প্রহার করতে পারে। সঙ্গে সঙ্গেই তিনি এর সীমা টেনে দেন। তিনি লেখেন, আল্লাহ আঁটির আদেশ দিয়েছিলেন যাতে আইয়ুব শাসনের সীমা ছাড়িয়ে আঘাত না করেন, কারণ সেই সীমা পার হওয়ার অধিকার স্বামীর নেই। এরপর তিনি নবী ﷺ-এর কথা উদ্ধৃত করেন: তাদের এমনভাবে প্রহার কর যা কঠোর নয়, আর পাঠককে সূরা নিসার আলোচনায় ফিরে যেতে বলেন। বিধানটা তাঁর, এখানে তাঁর নামেই উল্লেখ করা হলো।"
          },
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a single oath, in a prophet's household, answered by Allah with a lightening. It licenses nothing against any living woman, and offers no cover to anyone who would hurt a spouse. Ibn Kathir, as-Sa'di, the Muyassar and Ma'arif al-Qur'an all read it as the sparing of a wife they praise. Whoever reaches for this bundle to excuse harm has taken a verse about softening a blow and used it to strike harder.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক নবীর ঘরে একটিমাত্র কসম, যার জবাবে আল্লাহ বোঝা হালকা করে দিলেন। আজকের কোনো নারীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। জীবনসঙ্গীকে কষ্ট দিতে চায় এমন কারও আড়ালও এ আয়াত নয়। ইবন কাসীর, সা'দী, মুয়াসসার আর মাআরিফুল কুরআন সবাই একে পড়েছেন এমন এক স্ত্রীর রেহাই হিসেবে, যাঁর তাঁরা প্রশংসা করেছেন। কষ্ট দেওয়াকে বৈধ দেখাতে কেউ যদি এই আঁটি টেনে আনে, তবে আঘাত নরম করার আয়াতকে সে আরও জোরে আঘাতের হাতিয়ার বানিয়ে ফেলল।"
          }
        ]
      },
      {
        "h": {
          "en": "For Ayyub Alone, or Everyone",
          "bn": "শুধু আইয়ুবের জন্য, নাকি সবার"
        },
        "p": [
          {
            "en": "Ad-Dahhak, in at-Tabari, says it is known among people today as the oath of Ayyub, and whoever takes it does well. Al-Qurtubi sets out the dispute. Mujahid held it general; al-Qushayri, particular to Ayyub. Ata' is reported both ways, and once, asked whether it is acted on today, replied that the Qur'an was revealed only to be acted on. Malik held that a man who swore a hundred blows and gathered them into a single strike has not fulfilled his oath; ash-Shafi'i held that a strike like the one in the verse suffices.",
            "bn": "তাবারীর বর্ণনায় দাহহাক বলেন, আজও মানুষের মধ্যে এটি আইয়ুবের কসম নামে পরিচিত, যে এটা গ্রহণ করে সে ভালো করে। কুরতুবী মতভেদটা খুলে বলেন। মুজাহিদের মতে বিধানটা সবার জন্য, কুশাইরীর মতে শুধু আইয়ুবের জন্য। আতা থেকে দুই রকম কথাই বর্ণিত। একবার তাঁকে জিজ্ঞেস করা হয়, আজ কি এর উপর আমল হয়? তিনি বলেন, কুরআন তো নাজিলই হয়েছে আমলের জন্য। মালিকের মত: কেউ একশো আঘাতের কসম করে সবগুলো একটিমাত্র আঘাতে সারলে কসম পূর্ণ হয় না। শাফিঈর মতে আয়াতে যেমন আঘাতের কথা আছে, তেমন আঘাতই যথেষ্ট।"
          },
          {
            "en": "Ma'arif al-Qur'an gives Abu Hanifah's ruling as the same, with two conditions from Ibn al-Humam: every stick must touch the body, and some pain must be felt. Ibn Kathir reports that many jurists built rulings on oaths from the verse, while another group refused: it is not established that expiation was part of Ayyub's law, which is why he was given this concession, and this ummah has expiation instead. Al-Qurtubi rejects the claim that expiation was absent then, citing a report from Ibn Shihab, which he gives without a grading.",
            "bn": "মাআরিফুল কুরআন জানায়, আবু হানিফার মতও একই, তবে ইবনুল হুমামের দুটি শর্তসহ: প্রতিটি কাঠি শরীর ছুঁতে হবে, আর কিছুটা ব্যথা লাগতে হবে। ইবন কাসীর বলেন, অনেক ফকীহ এ আয়াত থেকে কসমের নানা মাসআলা বের করেছেন। আরেক দল তা মানেননি। তাঁদের যুক্তি, আইয়ুবের শরীয়তে কাফফারা ছিল বলে প্রমাণিত নয়, সে কারণেই তাঁকে এই ছাড় দেওয়া হয়েছিল। আর এই উম্মতকে আল্লাহ কাফফারা দিয়েছেন। কুরতুবী মানেন না যে তখন কাফফারা ছিল না। প্রমাণ হিসেবে তিনি ইবন শিহাব থেকে একটি বর্ণনা আনেন, কোনো মান নির্ণয় ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hundred Twigs for a Wasted Man",
          "bn": "শুকিয়ে যাওয়া রোগীর জন্য একশো ডাঁটা"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that ash-Shafi'i argued from a hadith whose chain has been spoken about, and gives it from the Sunan of Abu Dawud, where it stands as no. 4472. Abu Umamah ibn Sahl ibn Hunayf relates from Ansari Companions that a man among them, wasted by illness to skin on bone, had unlawful relations with a slave-girl who visited him, and his people told the Prophet ﷺ that carrying him would break his bones. It ends: \"So the Messenger of Allah (ﷺ) commanded them to take one hundred twigs and strike him once.\"",
            "bn": "কুরতুবী জানান, শাফিঈ একটি হাদিস দিয়ে দলীল দিয়েছিলেন, যার সনদ নিয়ে আপত্তি উঠেছে। তিনি হাদিসটি আনেন আবু দাউদের সুনান থেকে, যেখানে এর নম্বর ৪৪৭২। আবু উমামা ইবন সাহল ইবন হুনাইফ কয়েকজন আনসারি সাহাবি থেকে বর্ণনা করেন: তাঁদের এক লোক অসুখে শুকিয়ে হাড্ডিসার হয়ে গিয়েছিল। তাকে দেখতে আসা এক দাসীর সঙ্গে সে অবৈধ মিলনে লিপ্ত হয়। তার গোত্রের লোকেরা নবী ﷺ-কে জানায়, তাকে বয়ে আনলে তার হাড় ভেঙে যাবে। হাদিসের শেষে আছে: \"তখন রাসূলুল্লাহ ﷺ তাদের আদেশ দিলেন, একশো ডাঁটা নিয়ে তাকে একটিমাত্র আঘাত করতে।\""
          },
          {
            "en": "The page consulted for it shows no grading, so al-Qurtubi's caution is the weight it carries here. Ma'arif al-Qur'an draws a wider principle from the verse: a lawful way around a harm, a hilah, is permitted, since Ayyub (AS) was shown such a way so that an innocent wife would not suffer. It fences this at once. Such a way out is forbidden when it voids someone's right or keeps the substance of what is plainly haram. Its example is wealth passed between spouses before the year closes so that zakah never falls due.",
            "bn": "হাদিসটির যে পৃষ্ঠা দেখা হয়েছে, তাতে কোনো মান নির্ণয় নেই। তাই এখানে এর ওজন ততটুকুই, যতটুকু কুরতুবীর সতর্কতা দেয়। মাআরিফুল কুরআন আয়াত থেকে আরও বড় এক নীতি টানে: ক্ষতি এড়াতে শরীয়তসম্মত কৌশল, অর্থাৎ হীলা, জায়েজ। কারণ আইয়ুব (আঃ)-কে এমন পথ দেখানো হয়েছিল যাতে নির্দোষ স্ত্রী কষ্ট না পান। সঙ্গে সঙ্গেই সে সীমাও টানে। এমন কৌশল হারাম, যদি তা কারও হক নষ্ট করে, বা স্পষ্ট হারামের আসল রূপটা বজায় রাখে। উদাহরণ দেয়: বছর শেষ হওয়ার আগে স্বামী-স্ত্রীর মধ্যে সম্পদ হাতবদল, যাতে জাকাত কখনো ফরজই না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Found Patient, Ever Returning",
          "bn": "ধৈর্যশীল, বারবার ফিরে আসা বান্দা"
        },
        "p": [
          {
            "en": "Then the verse turns from the bundle to the man. At-Tabari: We found Ayyub patient under trial, and the trial did not carry him out of obedience into disobedience. Awwab, he says, is the servant who comes to the obedience of Allah and keeps returning to what pleases Him. As-Sa'di calls him the servant who completed the ranks of servanthood in ease and in hardship, and reads awwab as much turning to Allah in needs of faith and of this world, with much remembrance, supplication and love.",
            "bn": "এরপর আয়াত আঁটি থেকে চোখ ফেরায় মানুষটির দিকে। তাবারী বলেন: আমি আইয়ুবকে বিপদে ধৈর্যশীল পেয়েছি, বিপদ তাঁকে আল্লাহর আনুগত্য থেকে বের করে নাফরমানিতে নিয়ে যায়নি। তাঁর ব্যাখ্যায় আওয়াব সেই বান্দা, যে আল্লাহর আনুগত্যের দিকে এগিয়ে আসে আর বারবার ফেরে তাঁর সন্তুষ্টির দিকে। সা'দী বলেন, তিনি সুখে-দুঃখে, সচ্ছলতায়-কষ্টে বন্দেগির সব স্তর পূর্ণ করেছিলেন। আওয়াব মানে দ্বীন আর দুনিয়ার সব প্রয়োজনে বেশি বেশি আল্লাহর দিকে ফেরা, বেশি জিকির, বেশি দোয়া, গভীর ভালোবাসা।"
          },
          {
            "en": "Al-Qurtubi relates that Sufyan was asked about two servants, one tried and patient, the other blessed and grateful. He said they are equal, because Allah praised both with the same words, ni'ma al-'abd innahu awwab: Ayyub here, Sulayman (AS) in 38:30. Al-Qurtubi adds that Ayyub was among the wealthy prophets before his trial and after it, and came out of it as he went in, his state and his speech unchanged. The bundle in the verse closes in praise of a servant who kept his word and kept returning.",
            "bn": "কুরতুবী বর্ণনা করেন, সুফিয়ানকে দুই বান্দা সম্পর্কে জিজ্ঞেস করা হয়েছিল। একজন বিপদে পড়ে সবর করেছেন, অন্যজন নিয়ামত পেয়ে শোকর করেছেন। তিনি বলেন, দুজন সমান। কারণ আল্লাহ দুজনের প্রশংসা করেছেন একই কথায়, নি'মাল আবদ, ইন্নাহু আওয়াব: এখানে আইয়ুবের বেলায়, আর ৩৮:৩০ আয়াতে সুলাইমান (আঃ)-এর বেলায়। কুরতুবী যোগ করেন, আইয়ুব পরীক্ষার আগেও ধনী নবীদের একজন ছিলেন, পরেও। যেমন অবস্থায় পরীক্ষায় ঢুকেছিলেন, তেমন অবস্থায়ই বেরিয়ে এলেন, তাঁর হাল আর কথা কিছুই বদলায়নি। আঁটির আয়াত তাই শেষ হয় এমন এক বান্দার প্রশংসায়, যিনি কথা রেখেছেন আর বারবার ফিরে এসেছেন।"
          }
        ]
      }
    ]
  },
  "38:45": {
    "sections": [
      {
        "h": {
          "en": "Three Generations, One Command",
          "bn": "তিন প্রজন্ম, একটি হুকুম"
        },
        "p": [
          {
            "en": "Wa-dhkur 'ibadana Ibrahima wa-Ishaqa wa-Ya'quba uli l-aydi wa-l-absar: and remember Our servants Ibrahim, Ishaq and Ya'qub, possessors of hands and of sight. In Arabic it is eight words. The story of Ayyub (AS) has just closed at 38:44 with the praise ni'ma l-'abd, an excellent servant, and the surah now turns from one servant to three. The same command, wa-dhkur, opened that story at 38:41, where Ayyub is called 'abdana, Our servant. Here the word is plural, at least in the reading most people know; a second reading is weighed below.",
            "bn": "ওয়াযকুর ইবাদানা ইবরাহীমা ওয়া ইসহাকা ওয়া ইয়াকুবা উলিল আইদী ওয়াল আবসার: আর স্মরণ করো আমার বান্দা ইবরাহীম, ইসহাক ও ইয়াকুবকে, যাঁরা ছিলেন হাত ও দৃষ্টির অধিকারী। আরবিতে আয়াতটি আটটি শব্দের। এর ঠিক আগে ৩৮:৪৪ আয়াতে আইয়ুব (আঃ)-এর কাহিনি শেষ হয়েছে নি'মাল আবদ, কত উত্তম বান্দা, এই প্রশংসা দিয়ে। এবার সূরা একজন বান্দা থেকে তিনজনের দিকে ফেরে। ওয়াযকুর, স্মরণ করো, এই একই হুকুম দিয়ে ৩৮:৪১ আয়াতে সে কাহিনি শুরু হয়েছিল, আর সেখানে আইয়ুবকে বলা হয়েছে আবদানা, আমার বান্দা। এখানে শব্দটি বহুবচন, অন্তত বেশির ভাগ মানুষ যে পাঠ চেনে তাতে। আরেকটি পাঠও আছে, সেটা নিচে আলোচনা করা হবে।"
          },
          {
            "en": "Who is told to remember? The Muyassar answers: you, O Messenger; remember Our servants and Our prophets. Ibn Kathir opens by saying that Allah is telling of the virtues of His servants the messengers and of His prophets who worship Him. As-Sa'di spells out the line of descent: Ibrahim the Khalil, his son Ishaq, and his son's son Ya'qub. He describes them as servants who made their worship sincerely Allah's, to be given a fine remembrance. So the verse holds three generations of one house, father, son and grandson, under a single description.",
            "bn": "স্মরণ করতে বলা হচ্ছে কাকে? মুয়াসসারের জবাব: হে রাসূল, আপনাকে; আমার বান্দা ও নবীদের স্মরণ করুন। ইবন কাসীর শুরুতেই বলেন, আল্লাহ এখানে তাঁর রাসূল বান্দাদের আর ইবাদতগুজার নবীদের মর্যাদার খবর দিচ্ছেন। সাদী বংশধারাটা খুলে বলেন: খলীল ইবরাহীম, তাঁর পুত্র ইসহাক, আর পুত্রের পুত্র ইয়াকুব। তাঁর বর্ণনায় এঁরা সেই বান্দা, যাঁরা ইবাদত খাঁটিভাবে আল্লাহর জন্য করেছিলেন, তাই তাঁদের সুন্দরভাবে স্মরণ করার কথা। ফলে আয়াতটি একই পরিবারের তিনটি প্রজন্মকে, বাবা, ছেলে আর নাতিকে, এক বর্ণনার নিচে জড়ো করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Abdana or 'Ibadana",
          "bn": "আবদানা, নাকি ইবাদানা"
        },
        "p": [
          {
            "en": "At-Tabari records a difference over how this word is read. The readers of the great cities generally read 'ibadana, Our servants, in the plural. Ibn Kathir is the exception: it is reported of him that he read 'abdana, Our servant, in the singular. This is the Qur'an reader of that name, whose reading at-Tabari and al-Baghawi report, not the commentator Ibn Kathir quoted elsewhere in this study. At-Tabari explains what the singular does: it seems to direct the sentence toward Ishaq and Ya'qub being Ibrahim's offspring, who are mentioned after him.",
            "bn": "শব্দটি কীভাবে পড়া হবে, তা নিয়ে মতভেদের কথা তাবারী লিখে রেখেছেন। বড় বড় শহরের কারীরা সাধারণত পড়েছেন ইবাদানা, আমার বান্দারা, বহুবচনে। ব্যতিক্রম ইবন কাসীর। তাঁর সম্পর্কে বর্ণিত আছে যে তিনি পড়তেন আবদানা, আমার বান্দা, একবচনে। ইনি সেই নামের কারী, তাবারী ও বাগাভী যাঁর পাঠ উল্লেখ করেছেন। এই আলোচনায় অন্যত্র যে মুফাসসির ইবন কাসীরের কথা আসে, তিনি নন। একবচন পাঠে কী দাঁড়ায়, তাবারী তা বুঝিয়ে দেন: কথাটা যেন এদিকে ইঙ্গিত করে যে ইসহাক ও ইয়াকুব ইবরাহীমের বংশধর, তাঁর পরে তাঁদের নাম এসেছে।"
          },
          {
            "en": "The singular has an early voice behind it. At-Tabari gives a chain from Ibn 'Uyayna, from 'Amr, from 'Ata', who heard Ibn 'Abbas (RA) recite wa-dhkur 'abdana Ibrahim and then say: He mentioned only Ibrahim, and then his offspring were mentioned after him. Al-Qurtubi gives the reading through the same chain, Ibn 'Uyayna from 'Amr from 'Ata', and says that Ibn 'Abbas read it this way with a sound chain. He adds that it is also the reading of Mujahid, Humayd, Ibn Muhaysin and Ibn Kathir.",
            "bn": "একবচন পাঠের পেছনে প্রথম যুগের সাক্ষ্য আছে। তাবারী একটি সনদ দেন ইবন উয়াইনা থেকে, তিনি আমর থেকে, তিনি আতা থেকে। আতা শুনেছেন, ইবন আব্বাস (রাঃ) পড়ছেন ওয়াযকুর আবদানা ইবরাহীম, তারপর বলছেন: তিনি শুধু ইবরাহীমের কথা বলেছেন, তারপর তাঁর পরে তাঁর সন্তানদের কথা এসেছে। কুরতুবীও পাঠটি আনেন একই সনদে, ইবন উয়াইনা, আমর ও আতার সূত্রে, আর বলেন, ইবন আব্বাস এভাবে পড়েছেন সহীহ সনদে। তিনি যোগ করেন, এটি মুজাহিদ, হুমাইদ, ইবন মুহাইসিন ও ইবন কাসীরেরও পাঠ।"
          },
          {
            "en": "The plural has the larger body behind it. At-Tabari holds it to be the correct reading, with Ibrahim, Ishaq and Ya'qub standing as a clarification of the servants, a naming of who they are, because the authoritative body of readers agree on it. Al-Qurtubi calls the plural the clearer of the two and says it was the choice of Abu 'Ubayd and Abu Hatim. Al-Baghawi simply sets them side by side: Ibn Kathir read the singular, and the others the plural. Neither reading takes anyone out of the verse; the difference lies in how the names attach to the word before them.",
            "bn": "বহুবচনের পেছনে আছেন বেশির ভাগ কারী। তাবারী এটাকেই সঠিক পাঠ মনে করেন। এতে ইবরাহীম, ইসহাক ও ইয়াকুব বান্দাদের পরিচয় খুলে বলে, তারা কারা সেটা নাম ধরে জানায়। কারণ হিসেবে তিনি বলেন, নির্ভরযোগ্য কারীরা এ পাঠে একমত। কুরতুবী বহুবচনকে দুটির মধ্যে বেশি স্পষ্ট বলেন, আর জানান এটি আবু উবাইদ ও আবু হাতিমের পছন্দ। বাগাভী শুধু দুটি পাশাপাশি রাখেন: ইবন কাসীর একবচনে পড়েছেন, অন্যরা বহুবচনে। কোনো পাঠই কাউকে আয়াত থেকে বাদ দেয় না। তফাত শুধু এখানে যে নামগুলো আগের শব্দটির সঙ্গে কীভাবে জুড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Zayd Alone, or All Three",
          "bn": "শুধু যায়দ, নাকি তিনজনই"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out the grammar. On the singular reading, Ibrahim is a badal, a noun standing in apposition to 'abdana, and Ishaq and Ya'qub are joined to it by 'and'. On the plural reading, Ibrahim and the names after him all stand in apposition to 'ibadana. He then quotes an-Nahhas, who shows the difference with an ordinary sentence. Say, I saw our companions, Zayd, 'Amr and Khalid, and all three are the companions. Say, I saw our companion Zayd, and 'Amr and Khalid, and Zayd alone is the companion.",
            "bn": "কুরতুবী ব্যাকরণটা খুলে বলেন। একবচন পাঠে ইবরাহীম হলেন বদল, অর্থাৎ আবদানা শব্দের জায়গায় বসা নাম, আর ইসহাক ও ইয়াকুব 'এবং' দিয়ে তার সঙ্গে যুক্ত। বহুবচন পাঠে ইবরাহীম আর তাঁর পরের সব নামই ইবাদানা শব্দের বদল। এরপর তিনি নাহহাসের কথা উদ্ধৃত করেন, যিনি তফাতটা দেখান রোজকার একটি বাক্য দিয়ে। যদি বলেন, আমি আমাদের সাথীদের দেখলাম, যায়দ, আমর ও খালিদকে, তবে তিনজনই সাথী। আর যদি বলেন, আমি আমাদের সাথী যায়দকে দেখলাম, আর আমর ও খালিদকে, তবে সাথী শুধু যায়দ।"
          },
          {
            "en": "In the second sentence, an-Nahhas explains, 'Amr and Khalid are joined to our companion without being placed inside the companionship, unless some other evidence places them there. Then he adds the point that settles the matter for this verse: it is already known that Ishaq and Ya'qub are included in servanthood. So the singular reading does not deny that the son and the grandson were Allah's servants. It only lets the word 'abdana fall on Ibrahim, with the other two named beside him.",
            "bn": "নাহহাস বুঝিয়ে দেন, দ্বিতীয় বাক্যে আমর ও খালিদ 'আমাদের সাথী'র সঙ্গে জুড়েছে ঠিকই, কিন্তু সাথী হওয়ার মধ্যে ঢোকেনি, যদি না অন্য কোনো প্রমাণ তাদের সেখানে ঢোকায়। তারপর তিনি এমন কথা যোগ করেন, যা এ আয়াতের প্রশ্নটা মিটিয়ে দেয়: ইসহাক ও ইয়াকুব যে বান্দা হওয়ার মর্যাদায় শামিল, তা আগে থেকেই জানা। তাই একবচন পাঠ এ কথা অস্বীকার করে না যে ছেলে ও নাতি আল্লাহর বান্দা ছিলেন। এ পাঠে শুধু আবদানা শব্দটা পড়ে ইবরাহীমের উপর, আর বাকি দুজনের নাম আসে তাঁর পাশে।"
          },
          {
            "en": "Al-Qurtubi records one further use made of this verse. Those who hold that the son Ibrahim was commanded to sacrifice was Ishaq, not Isma'il, cited it as evidence, and he says that this is the correct view, as he set out in his book al-I'lam bi-mawlid an-nabi. He gives no argument for it here, and this study adds none. Which son it was is a real disagreement among the scholars. It is set out with both sides at 37:102, 37:107 and 37:112, and it is left there unsettled.",
            "bn": "কুরতুবী এ আয়াতের আরও একটি ব্যবহারের কথা লিখে রাখেন। যাঁরা মনে করেন, ইবরাহীম (আঃ) যে ছেলেকে কুরবানি করার আদেশ পেয়েছিলেন তিনি ইসহাক, ইসমাঈল নন, তাঁরা এ আয়াতকে দলিল হিসেবে পেশ করেছেন। কুরতুবী বলেন, এটাই সঠিক মত, যেমন তিনি তাঁর আল-ই'লাম বি-মাওলিদিন নাবী গ্রন্থে আলোচনা করেছেন। এখানে তিনি এর পক্ষে কোনো যুক্তি দেননি, এই আলোচনাও কোনো যুক্তি যোগ করছে না। ছেলেটি কে ছিলেন, তা নিয়ে আলেমদের মধ্যে সত্যিকারের মতভেদ আছে। দুই পক্ষের কথাসহ বিষয়টি ৩৭:১০২, ৩৭:১০৭ ও ৩৭:১১২ আয়াতের আলোচনায় তুলে ধরা হয়েছে, আর সেখানে প্রশ্নটি খোলাই রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand That Seizes",
          "bn": "যে হাতে ধরা হয়"
        },
        "p": [
          {
            "en": "Uli l-aydi wa-l-absar: literally, owners of hands and of eyes, as Ma'arif al-Qur'an renders the phrase before explaining it. At-Tabari gives his own reading first. By the hands, he says, strength is meant: they were people of strength in worshipping Allah and obeying Him. By the eyes is meant the sight of hearts, that is, minds that see the truth. Then he raises the objection a reader might put to him. Aydi is the plural of yad, a limb of the body, and absar the plural of basar, the eye's sight: what has either to do with strength or with minds?",
            "bn": "উলিল আইদী ওয়াল আবসার: শব্দে শব্দে, হাত ও চোখের মালিক। মাআরিফুল কুরআন ব্যাখ্যার আগে বাক্যাংশটির এই আক্ষরিক অর্থই দেয়। তাবারী আগে নিজের ব্যাখ্যা বলেন। তাঁর মতে হাত বলে বোঝানো হয়েছে শক্তি: তাঁরা ছিলেন আল্লাহর ইবাদত ও আনুগত্যে শক্তিমান। আর চোখ বলে বোঝানো হয়েছে অন্তরের দৃষ্টি, অর্থাৎ এমন বুদ্ধি যা সত্যকে দেখে। এরপর তিনি একটি আপত্তি তোলেন, যা পাঠকের মনে আসতে পারে। আইদী তো ইয়াদের বহুবচন, আর ইয়াদ শরীরের একটা অঙ্গ। আবসারও বাসারের বহুবচন, মানে চোখের দেখা। তাহলে শক্তি বা বুদ্ধির সঙ্গে এদের সম্পর্ক কী?"
          },
          {
            "en": "His answer is that the phrase is a figure. With the hand comes seizing, al-batsh, and by seizing the strength of a strong man is known, so a strong man is called dhu yad, one who has a hand. As for basar, what is meant is the sight of the heart, by which knowledge of things is reached; so a man who knows a thing well is called basir bihi, one who sees it. In this reading the hands are where a servant's strength shows itself, and the eyes stand for the understanding that guides it.",
            "bn": "তাঁর জবাব, এটা উপমা। হাত দিয়েই মানুষ জোরে আঁকড়ে ধরে, আরবিতে আল-বাতশ। আর এই আঁকড়ে ধরা দিয়েই শক্তিমানের শক্তি চেনা যায়। তাই শক্তিমানকে বলা হয় যু ইয়াদ, অর্থাৎ হাত আছে এমন একজন। আর বাসার বলে বোঝানো হয়েছে অন্তরের দৃষ্টি, যা দিয়ে জিনিসপত্রের জ্ঞান অর্জিত হয়। সেজন্য কোনো বিষয় ভালো জানে এমন লোককে বলা হয় বাসীরুন বিহি, সে বিষয়টা দেখতে পায়। এই ব্যাখ্যায় হাত সেই জায়গা যেখানে বান্দার শক্তি প্রকাশ পায়, আর চোখ সেই বোঝাপড়া, যা শক্তিকে পথ দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength in Allah's Affair",
          "bn": "আল্লাহর কাজে শক্তি"
        },
        "p": [
          {
            "en": "At-Tabari then names the early voices who read it as he did. Through 'Ali ibn Abi Talha, Ibn 'Abbas says the aydi are strength and worship, and the absar understanding in the religion. Through a second chain, from Muhammad ibn Sa'd and his forebears, Ibn 'Abbas says they were favoured with strength and worship. Mansur says simply: strength. Mujahid, by several chains, says strength in Allah's affair, or strength in obeying Allah; for the absar he says minds, or sight in the truth. Ibn Kathir carries the 'Ali ibn Abi Talha report in a shorter form: strength, and understanding in the religion.",
            "bn": "এরপর তাবারী প্রথম যুগের সেই কণ্ঠগুলোর নাম বলেন, যাঁরা তাঁর মতোই বুঝেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, আইদী মানে শক্তি ও ইবাদত, আর আবসার মানে দ্বীনের গভীর বুঝ। মুহাম্মাদ ইবন সা'দ ও তাঁর পূর্বপুরুষদের আরেক সনদে ইবন আব্বাস বলেন, শক্তি ও ইবাদত দিয়ে তাঁদের শ্রেষ্ঠত্ব দেওয়া হয়েছিল। মানসূর সংক্ষেপে বলেন: শক্তি। মুজাহিদ কয়েকটি সনদে বলেন, আল্লাহর কাজে শক্তি, কিংবা আল্লাহর আনুগত্যে শক্তি। আবসারের অর্থ তিনি বলেন বুদ্ধি, কিংবা সত্যের ব্যাপারে দৃষ্টি। ইবন কাসীর আলী ইবন আবী তালহার বর্ণনাটি আনেন একটু ছোট আকারে: শক্তি, আর দ্বীনের বুঝ।"
          },
          {
            "en": "Qatada, in both at-Tabari and Ibn Kathir, says they were given strength in worship and insight in the religion; al-Baghawi gives the same words from Qatada and Mujahid together. As-Suddi says the hands are strength in obeying Allah, and the eyes are sight with their minds in their religion. Al-Baghawi has Ibn 'Abbas say strength in obedience to Allah, and sight in knowing Allah, that is, insight in the religion. The Muyassar gathers all of this into one line: they were people of strength in obedience to Allah and of insight in His religion.",
            "bn": "কাতাদা, তাবারী ও ইবন কাসীর দুজনের কাছেই, বলেন: তাঁদের দেওয়া হয়েছিল ইবাদতে শক্তি আর দ্বীনে অন্তর্দৃষ্টি। বাগাভী একই কথা কাতাদা ও মুজাহিদ দুজনের নামে একসাথে আনেন। সুদ্দী বলেন, হাত মানে আল্লাহর আনুগত্যে শক্তি, আর চোখ মানে নিজেদের দ্বীনের ব্যাপারে বুদ্ধি দিয়ে দেখা। বাগাভীর বর্ণনায় ইবন আব্বাস বলেন, আল্লাহর আনুগত্যে শক্তি, আর আল্লাহকে চেনার ব্যাপারে দৃষ্টি, অর্থাৎ দ্বীনের অন্তর্দৃষ্টি। মুয়াসসার সবটা এক লাইনে গুছিয়ে দেয়: তাঁরা ছিলেন আল্লাহর আনুগত্যে শক্তিমান, আর তাঁর দ্বীনের ব্যাপারে অন্তর্দৃষ্টির অধিকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands as Favours Received",
          "bn": "হাত মানে পাওয়া অনুগ্রহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes an-Nahhas on how far the two words are agreed. On the absar there is agreement: they mean insight in the religion and in knowledge. On the aydi there is disagreement. The people of tafsir, an-Nahhas says, take them as strength in the religion. A group takes aydi as the plural of yad in its other sense, a favour: so these are people of favours, those on whom Allah bestowed His favour. A further view, introduced with it is said, makes them people of favours and of doing good, because they did good and sent good ahead.",
            "bn": "দুটি শব্দের অর্থে কতটা মিল, সে বিষয়ে কুরতুবী নাহহাসের কথা উদ্ধৃত করেন। আবসার নিয়ে সবাই একমত: এর মানে দ্বীন ও জ্ঞানের ব্যাপারে অন্তর্দৃষ্টি। আইদী নিয়ে মতভেদ আছে। নাহহাস বলেন, তাফসীরবিদরা এর অর্থ করেন দ্বীনের ব্যাপারে শক্তি। একদল আইদীকে ধরেন ইয়াদের অন্য অর্থের বহুবচন হিসেবে, আর সে অর্থ হলো অনুগ্রহ। তাহলে তাঁরা অনুগ্রহপ্রাপ্ত মানুষ, আল্লাহ যাঁদের উপর অনুগ্রহ করেছেন। 'বলা হয়' দিয়ে আনা আরেকটি মতে তাঁরা অনুগ্রহ ও সৎকর্মের মানুষ, কারণ তাঁরা ভালো কাজ করেছেন আর কল্যাণ আগেই পাঠিয়ে রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi's text closes that last view with the words: this is at-Tabari's choice. The at-Tabari text read for this verse puts it differently. It leads with strength as the meaning, and only afterwards adds, as something that may be meant, that the phrase could mean owners of hands with Allah through righteous deeds. Allah made the good deeds they did in this world hands for them with Him, likening them to the favour one man holds with another. Both books are reported here as they read, and at-Tabari's own order puts strength first.",
            "bn": "কুরতুবীর লেখায় শেষ মতটির পরে আছে: এটাই তাবারীর পছন্দ। অথচ এ আয়াতের জন্য পড়া তাবারীর লেখায় কথাটা অন্যভাবে আছে। তিনি শুরুতেই অর্থ বলেন শক্তি। তারপর 'হতে পারে' বলে আরেকটি সম্ভাবনা যোগ করেন: আল্লাহর কাছে সৎকর্মের মাধ্যমে হাতের মালিক। দুনিয়াতে তাঁরা যে নেক আমল করেছেন, আল্লাহ সেগুলোকে তাঁর কাছে তাঁদের জন্য হাত বানিয়ে দিয়েছেন। একজন মানুষের কাছে অন্য মানুষের যে অনুগ্রহ জমা থাকে, আমলকে তিনি তার সঙ্গে তুলনা করেছেন। এখানে দুটি বইয়ের কথাই যেমন আছে তেমন তুলে ধরা হলো। আর তাবারীর নিজের ক্রমে শক্তিই আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Ayd, With the Ya' Dropped",
          "bn": "ইয়া ছাড়া উলিল আইদ"
        },
        "p": [
          {
            "en": "Some read the word without its final ya'. At-Tabari says it is mentioned of 'Abdullah that he read uli l-ayd. That, he says, may come from ta'yid, strengthening, or it may be the same word aydi with the ya' dropped, as in yawma yunadi l-munad at 50:41, where al-munadi loses its final ya'. Al-Qurtubi names al-A'mash, 'Abd al-Warith, al-Hasan and 'Isa ath-Thaqafi as reading uli l-ayd without the ya', both when joining and when pausing, with the meaning: owners of strength in obedience to Allah.",
            "bn": "কেউ কেউ শব্দটি শেষের ইয়া ছাড়া পড়েছেন। তাবারী বলেন, আবদুল্লাহ সম্পর্কে উল্লেখ আছে যে তিনি পড়তেন উলিল আইদ। তাবারীর মতে এটা তা'য়ীদ, অর্থাৎ শক্তি জোগানো থেকে আসতে পারে। আবার হতে পারে শব্দটা আইদীই, শুধু ইয়াটি ফেলে দেওয়া হয়েছে। যেমন ৫০:৪১ আয়াতে ইয়াওমা ইউনাদিল মুনাদ, সেখানে আল-মুনাদী শব্দের শেষের ইয়া পড়ে গেছে। কুরতুবী জানান, আ'মাশ, আবদুল ওয়ারিস, হাসান ও ঈসা আস-সাকাফী উলিল আইদ পড়েছেন ইয়া ছাড়া, মিলিয়ে পড়ার সময়ও, থামার সময়ও। তাঁদের পাঠে অর্থ: আল্লাহর আনুগত্যে শক্তির অধিকারী।"
          },
          {
            "en": "He adds that it may also carry the same meaning as the majority's reading, the ya' dropped only to lighten the word. Either way the sense of strength survives. The form is not new to this surah: at 38:17 Dawud (AS) is called dha l-ayd, in the same shape. The commentaries read for this verse do not link the two, so the match is only noted here as wording. What all these readings share is plain: whether the word means hands or strength, the praise is for power put to work for Allah.",
            "bn": "কুরতুবী যোগ করেন, এর অর্থ বেশির ভাগ কারীর পাঠের মতোও হতে পারে, শব্দটা হালকা করতে শুধু ইয়া বাদ পড়েছে। যেভাবেই পড়া হোক, শক্তির অর্থটা থেকে যায়। এই রূপটি সূরায় নতুনও নয়। ৩৮:১৭ আয়াতে দাউদ (আঃ)-কে বলা হয়েছে যাল আইদ, ঠিক এই আকারেই। তবে এ আয়াতের জন্য পড়া তাফসীরগুলো দুটিকে মেলায়নি, তাই মিলটা এখানে শুধু শব্দের মিল হিসেবেই উল্লেখ করা হলো। সব পাঠের অভিন্ন কথাটা পরিষ্কার: শব্দের অর্থ হাতই হোক বা শক্তি, প্রশংসাটা আল্লাহর কাজে লাগানো সামর্থ্যের।"
          }
        ]
      },
      {
        "h": {
          "en": "Limbs Spent in Obedience",
          "bn": "আনুগত্যে খরচ হওয়া অঙ্গ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads four things into the two words: righteous deeds, beneficial knowledge, strength in worship and penetrating insight. As-Sa'di folds them into two: Allah described them with beneficial knowledge and much righteous deed. The pairing runs through every reading above, with the hands standing for deeds and the strength to do them, and the eyes for knowledge and the insight to use it. Ma'arif al-Qur'an says that they devoted their physical and their intellectual energies to remaining obedient to Allah.",
            "bn": "ইবন কাসীর দুটি শব্দের ভেতরে চারটি জিনিস পড়েন: নেক আমল, উপকারী জ্ঞান, ইবাদতে শক্তি আর তীক্ষ্ণ অন্তর্দৃষ্টি। সাদী সেগুলোকে দুটিতে গুটিয়ে আনেন: আল্লাহ তাঁদের গুণ বর্ণনা করেছেন উপকারী জ্ঞান আর প্রচুর নেক আমল দিয়ে। উপরের সব ব্যাখ্যাতেই এই জোড়টা আছে। হাত মানে আমল আর তা করার শক্তি, চোখ মানে জ্ঞান আর তা কাজে লাগানোর অন্তর্দৃষ্টি। মাআরিফুল কুরআন বলে, তাঁরা শরীর ও বুদ্ধির সব শক্তি আল্লাহর আনুগত্যে টিকে থাকার কাজে লাগিয়েছিলেন।"
          },
          {
            "en": "Ma'arif then draws a hint from this, in strong words that are its own. The real end use of the body's parts, it says, is that they be spent in obedience to the divine commands, and as for a part of the body not used in it, its existence and its non-existence are equal. The next verses, 38:46 and 38:47, say what set these three apart, and are left to their own studies. No hadith in the commentaries read for this verse attaches to it.",
            "bn": "মাআরিফুল কুরআন এখান থেকে একটি ইঙ্গিত বের করে, আর কথাগুলো কড়া, তার নিজের। তার ভাষায়, মানুষের অঙ্গপ্রত্যঙ্গের আসল ব্যবহার হলো আল্লাহর হুকুম মানার কাজে সেগুলো খরচ করা। আর শরীরের যে অঙ্গ এ কাজে লাগে না, সেটা থাকা আর না থাকা সমান। পরের দুই আয়াত, ৩৮:৪৬ ও ৩৮:৪৭, বলে দেয় এই তিনজনকে কোন জিনিস আলাদা করেছিল। সেগুলোর আলোচনা তাদের নিজস্ব জায়গার জন্য রেখে দেওয়া হলো। এ আয়াতের জন্য পড়া তাফসীরগুলোতে আয়াতটির সঙ্গে যুক্ত কোনো হাদীস নেই।"
          },
          {
            "en": "The verse leaves a measure that needs no prophet's rank to use. Hands and eyes are given to everyone; the question is what they are put to. Does the strength of the body reach prayer, fasting and the service of others? Are the eyes, and the mind behind them, turned toward understanding the religion? Strength without insight goes astray, and insight without strength stands still. Three generations are remembered here for holding both, and that is the remembrance this verse asks us to keep.",
            "bn": "আয়াতটি এমন এক মাপকাঠি রেখে যায়, যা ব্যবহার করতে নবীর মর্যাদা লাগে না। হাত আর চোখ সবাইকেই দেওয়া হয়েছে। প্রশ্ন হলো, সেগুলো কোন কাজে লাগছে। শরীরের শক্তি কি নামাজ, রোজা আর মানুষের খেদমত পর্যন্ত পৌঁছায়? চোখ, আর চোখের পেছনের বুদ্ধি, কি দ্বীন বোঝার দিকে ফেরানো? অন্তর্দৃষ্টি ছাড়া শক্তি পথ হারায়, আর শক্তি ছাড়া অন্তর্দৃষ্টি এক জায়গায় দাঁড়িয়ে থাকে। তিনটি প্রজন্মকে এখানে স্মরণ করা হয়েছে দুটোই ধরে রাখার জন্য। আয়াতটি আমাদের কাছে সেই স্মরণটাই চায়।"
          }
        ]
      }
    ]
  },
  "38:48": {
    "sections": [
      {
        "h": {
          "en": "Eight Words, Three Names",
          "bn": "আটটি শব্দ, তিনটি নাম"
        },
        "p": [
          {
            "en": "The verse is eight Arabic words long: wa-dhkur Isma'ila wa-l-Yasa'a wa-Dha l-Kifl, wa-kullun mina l-akhyar. And remember Isma'il, al-Yasa' and Dhul-Kifl; and each of them is among the best. The imperative has sounded several times already in this surah: at 38:17 for Dawud (AS), at 38:41 for Ayyub (AS), and at 38:45 for Ibrahim, Ishaq and Ya'qub (AS), whom 38:47 places among the chosen and the best. Now three more names follow, and no story is attached to any of them.",
            "bn": "আয়াতটি আরবিতে আটটি শব্দের: ওয়াযকুর ইসমাঈলা ওয়াল ইয়াসাআ ওয়া যাল কিফল, ওয়া কুল্লুম মিনাল আখইয়ার। স্মরণ করো ইসমাঈল, আল-ইয়াসা আর যুলকিফলকে, তাঁদের প্রত্যেকেই উত্তমদের অন্তর্ভুক্ত। এই সূরায় 'স্মরণ করো' হুকুমটা আগেও কয়েকবার এসেছে। ৩৮:১৭ আয়াতে দাউদ (আঃ)-এর জন্য, ৩৮:৪১ আয়াতে আইয়ুব (আঃ)-এর জন্য, আর ৩৮:৪৫ আয়াতে ইবরাহীম, ইসহাক ও ইয়াকূব (আঃ)-এর জন্য। ৩৮:৪৭ আয়াত তাঁদের গণ্য করেছে বাছাই করা উত্তমদের মধ্যে। এবার আসে আরও তিনটি নাম, আর কারও সঙ্গেই কোনো কাহিনি জোড়া নেই।"
          },
          {
            "en": "At-Tabari names who is addressed and why. Remember, O Muhammad, Isma'il, al-Yasa' and Dhul-Kifl, and how they acquitted themselves in obedience to Allah; take them as your example, and follow their way in patience over what reaches you for Allah's sake and in carrying His message through. The Muyassar asks that they be remembered with the finest mention, and as-Sa'di adds the finest praise. Read this way, the verse is less a history lesson than support given to a messenger under pressure.",
            "bn": "কাকে বলা হচ্ছে আর কেন, তাবারী তা স্পষ্ট করেন। হে মুহাম্মাদ, ইসমাঈল, আল-ইয়াসা আর যুলকিফলকে স্মরণ করো। মনে করো আল্লাহর আনুগত্যে তাঁরা কীভাবে নিজেদের পরীক্ষায় উতরে গেছেন। তাঁদের আদর্শ হিসেবে নাও। আল্লাহর পথে যে কষ্ট তোমার উপর আসে তাতে সবর করতে আর তাঁর বার্তা পৌঁছে দিতে তাঁদের পথেই চলো। মুয়াসসার বলে, তাঁদের স্মরণ করতে হবে সবচেয়ে সুন্দর উল্লেখে। সা'দী তার সঙ্গে যোগ করেন সবচেয়ে সুন্দর প্রশংসা। এভাবে পড়লে আয়াতটি ইতিহাসের পাঠ যতটা, তার চেয়ে বেশি চাপের মুখে থাকা এক রাসূলের জন্য সান্ত্বনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Isma'il, Son of the Khalil",
          "bn": "খলীলের পুত্র ইসমাঈল"
        },
        "p": [
          {
            "en": "Neither at-Tabari nor Ibn Kathir stops at 38:48 to say who the three are. Ibn Kathir says their stories were given in full in Surat al-Anbiya' and need not be repeated; at-Tabari says he has already set out their accounts earlier in his book. Both point to 21:85, where Isma'il, Idris and Dhul-Kifl are named together. There Ibn Kathir says the Isma'il meant is the son of Ibrahim al-Khalil (AS). At-Tabari agrees and calls him sadiq al-wa'd, true to his promise, the Qur'an's own words for him in 19:54.",
            "bn": "তিনজন কে, তা বলতে তাবারী বা ইবন কাসীর কেউই ৩৮:৪৮ আয়াতে থামেননি। ইবন কাসীর বলেন, সূরা আল-আম্বিয়ায় তাঁদের কাহিনি বিস্তারিত বলা হয়ে গেছে, এখানে আবার বলার দরকার নেই। তাবারীও বলেন, তাঁর গ্রন্থের আগের অংশে তিনি তাঁদের বৃত্তান্ত দিয়ে এসেছেন। দুজনেই দেখিয়ে দেন ২১:৮৫ আয়াত, যেখানে ইসমাঈল, ইদরীস আর যুলকিফল একসঙ্গে এসেছেন। সেখানে ইবন কাসীর বলেন, এই ইসমাঈল হলেন খলীল ইবরাহীম (আঃ)-এর পুত্র। তাবারীও তা-ই বলেন, আর তাঁকে ডাকেন সাদিকুল ওয়াদ নামে, অর্থাৎ ওয়াদা রক্ষাকারী। ১৯:৫৪ আয়াতে কুরআন নিজেই তাঁর সম্পর্কে এ কথা বলেছে।"
          },
          {
            "en": "A feature of the arrangement is worth noticing, without building anything on it. 38:45 names Ibrahim (AS) with Ishaq and Ya'qub, his son and his grandson. Isma'il, his other son, is not in that verse; he comes three verses later, beside al-Yasa' and Dhul-Kifl. None of the commentators read for this verse explains the grouping, so no reason is offered here. Elsewhere the Qur'an names him right after his father, as in 4:163, and among the seventeen names of 6:84 to 6:87, which place the prophets rather than tell their stories.",
            "bn": "সাজানোর ধরনে একটা জিনিস চোখে পড়ে, যদিও তার উপর কিছু দাঁড় করানো ঠিক হবে না। ৩৮:৪৫ আয়াতে ইবরাহীম (আঃ)-এর সঙ্গে আছেন ইসহাক ও ইয়াকূব, তাঁর পুত্র আর পৌত্র। তাঁর অন্য পুত্র ইসমাঈল (আঃ) সেই আয়াতে নেই। তিনি এসেছেন তিনটি আয়াত পরে, আল-ইয়াসা আর যুলকিফলের পাশে। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এই বিন্যাসের কারণ ব্যাখ্যা করেনি। তাই এখানেও কোনো কারণ দাঁড় করানো হচ্ছে না। কুরআনের অন্য জায়গায় তাঁর নাম এসেছে পিতার ঠিক পরেই, যেমন ৪:১৬৩ আয়াতে। আবার ৬:৮৪ থেকে ৬:৮৭ আয়াতের সতেরোটি নামের মধ্যেও তিনি আছেন, যেখানে নবীদের কাহিনি নয়, তাঁদের স্থান দেখানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Yasa', Named Only Twice",
          "bn": "মাত্র দুবার আসা আল-ইয়াসা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an calls al-Yasa' (AS) one of the prophets of Bani Isra'il and notes that the Qur'an names him in only two places, 6:86 and here, with no details in either; his name simply stands in a list. Historical chronicles, it says, make him a cousin of Ilyas (AS) and his deputy, who lived in his company and was made a prophet after him. It points to the Bible, the First Book of Kings, chapter 19, and the Second, chapter 2, where he appears as Elisha son of Safit.",
            "bn": "মাআরিফুল কুরআন আল-ইয়াসা (আঃ)-কে বনী ইসরাঈলের নবীদের একজন বলে। সে আরও জানায়, কুরআনে তাঁর নাম এসেছে মাত্র দুই জায়গায়, ৬:৮৬ আয়াতে আর এখানে। কোথাও বিস্তারিত কিছু নেই, শুধু নবীদের তালিকায় তাঁর নামটা আছে। মাআরিফুল কুরআনের ভাষায়, ইতিহাসের বিবরণগুলো বলে তিনি ইলিয়াস (আঃ)-এর জ্ঞাতি ভাই ও তাঁর প্রতিনিধি ছিলেন। তাঁর সাহচর্যে থেকেছেন, আর তাঁর পরে নবুওয়াত পেয়েছেন। বাইবেলের রাজাবলির প্রথম খণ্ডের ১৯তম অধ্যায় আর দ্বিতীয় খণ্ডের ২য় অধ্যায়ের কথাও সে উল্লেখ করে। সেখানে তাঁর নাম সাফিতের পুত্র ইলীশা।"
          },
          {
            "en": "At-Tabari, at 6:86, gives his lineage as al-Yasa' ibn Akhtub ibn al-'Ajuz and records a difference in reading his name. Most readers of the Hijaz and Iraq read wa-l-Yasa', with one light lam. A group of Kufan readers read wa-l-Laysa', with a doubled lam, saying it sounds more like a foreign name. At-Tabari prefers the single lam, because the reporters agree that this is the known form of his name, and a foreign name is spoken as it was given. Ilyas (AS), the cousin named in those chronicles, has his own story at 37:123.",
            "bn": "তাবারী ৬:৮৬ আয়াতের আলোচনায় তাঁর বংশধারা দেন: আল-ইয়াসা ইবন আখতূব ইবন আল-আজূয। তাঁর নাম পড়ার ক্ষেত্রে এক ভিন্নতাও তিনি লিখে রাখেন। হিজায আর ইরাকের অধিকাংশ কারী পড়েন ওয়াল ইয়াসাআ, একটিমাত্র লামে, হালকা করে। কূফার একদল কারী পড়েন ওয়াল লাইসাআ, দুই লামে, তাশদীদ দিয়ে। তাঁদের যুক্তি, এভাবে পড়লে নামটা অনারব নামের মতো শোনায়। তাবারী এক লামের পাঠকেই সঠিক মনে করেন। কারণ, বর্ণনাকারীরা একমত যে তাঁর পরিচিত নাম এটাই, আর অনারব নাম যেভাবে রাখা হয়েছে সেভাবেই উচ্চারণ করতে হয়। ইতিহাসের বিবরণে যাঁকে তাঁর জ্ঞাতি ভাই বলা হয়েছে, সেই ইলিয়াস (আঃ)-এর কাহিনি আছে ৩৭:১২৩ আয়াত থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man of the Kifl",
          "bn": "কিফলের মানুষটি"
        },
        "p": [
          {
            "en": "At-Tabari's only note on the words of 38:48 concerns the name. Al-kifl, he says, means in the speech of the Arabs al-hazz and al-jadd: a portion, a share of good fortune. At 21:85 he explains how the man came by it. Dhul-Kifl was someone who took on a task on another's behalf, either a prophet's or one of the righteous kings', and carried it out after him. Allah praised how faithfully he kept what he had pledged, and counted him among His servants commended for patience in obeying Him.",
            "bn": "৩৮:৪৮ আয়াতের শব্দ নিয়ে তাবারীর একমাত্র মন্তব্য নামটি ঘিরে। তিনি বলেন, আরবদের ভাষায় আল-কিফল মানে আল-হায্‌য ও আল-জাদ্দ, অর্থাৎ ভাগ, সৌভাগ্যের অংশ। মানুষটি নামটা কীভাবে পেলেন, তা তিনি ব্যাখ্যা করেন ২১:৮৫ আয়াতে। যুলকিফল এমন একজন, যিনি অন্যের পক্ষ থেকে একটা কাজের দায় নিয়েছিলেন। সেই অন্যজন হয় কোনো নবী, নয়তো নেককার কোনো বাদশাহ। তাঁর পরে তিনি সেই কাজ পুরো করেছেন। যে দায় নিয়েছিলেন তা তিনি কত বিশ্বস্তভাবে রক্ষা করেছেন, আল্লাহ তার প্রশংসা করেছেন। আর আনুগত্যে সবরের জন্য প্রশংসিত বান্দাদের মধ্যে তাঁকে গণ্য করেছেন।"
          },
          {
            "en": "The best-known account comes from Mujahid, carried by at-Tabari and by Ibn Kathir. When al-Yasa' grew old, he wanted to appoint a successor in his own lifetime and watch how he governed. He gathered the people: who will accept three conditions, to fast by day, stand in prayer by night, and never grow angry? A man the eye looked down on stood and said, I will. He was sent away that day; the next day the question came again, the people kept silent, and the same man stood. Al-Yasa' appointed him.",
            "bn": "সবচেয়ে প্রসিদ্ধ বর্ণনাটি মুজাহিদের, তাবারী আর ইবন কাসীর দুজনেই তা এনেছেন। আল-ইয়াসা (আঃ) বৃদ্ধ হলে ভাবলেন, নিজের জীবদ্দশাতেই একজন স্থলাভিষিক্ত ঠিক করবেন, দেখবেন সে কেমন চালায়। তিনি লোকদের জড়ো করে বললেন, কে তিনটি শর্ত মেনে নেবে? দিনে রোজা রাখবে, রাতে নামাজে দাঁড়াবে, আর কখনো রাগ করবে না। এমন এক লোক উঠে দাঁড়াল যাকে দেখে কেউ গুরুত্ব দেয় না। সে বলল, আমি। সেদিন তাকে ফিরিয়ে দেওয়া হলো। পরদিন আবার একই প্রশ্ন, লোকেরা চুপ, আর সেই মানুষটিই আবার দাঁড়াল। আল-ইয়াসা তাকেই নিযুক্ত করলেন।"
          },
          {
            "en": "In Ibn Kathir's fuller version Iblis then took up the challenge himself. He came as a poor old man claiming to have been wronged, always at the one hour the judge rested, day after day, and at last slipped in through a window to provoke him. The judge recognised him, and Iblis admitted he had done it all to make him angry. So Allah named him Dhul-Kifl, because he took on a charge and fulfilled it. Ibn Kathir adds a shorter version from Ibn 'Abbas, of a dying judge of Bani Isra'il, and closes: Allah knows best.",
            "bn": "ইবন কাসীরের বিস্তারিত বর্ণনায় এরপর ইবলীস নিজেই চ্যালেঞ্জটা নেয়। সে আসে এক গরিব বুড়োর বেশে, অভিযোগ নিয়ে যে তার উপর জুলুম হয়েছে। আসে ঠিক সেই সময়ে, যখন বিচারক দিনের একমাত্র বিশ্রাম নেন। দিনের পর দিন এভাবে চলে, শেষে সে জানালা দিয়ে ঢুকে পড়ে তাঁকে রাগাতে। বিচারক তাকে চিনে ফেলেন, আর ইবলীস স্বীকার করে, এত সব সে করেছে শুধু তাঁকে রাগানোর জন্য। তাই আল্লাহ তাঁর নাম রাখলেন যুলকিফল, কারণ তিনি একটি দায় নিয়েছিলেন আর তা পুরো করেছিলেন। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে একটি ছোট বর্ণনাও আনেন। তাতে আছে বনী ইসরাঈলের এক মৃত্যুপথযাত্রী বিচারকের কথা। শেষে তিনি লেখেন: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Prophet, or Righteous Servant",
          "bn": "নবী, নাকি নেককার বান্দা"
        },
        "p": [
          {
            "en": "Whether Dhul-Kifl was a prophet is a real disagreement, and the commentators keep it as one. Ibn Kathir, at 21:85, says the apparent sense of the context is that he was joined with the prophets only because he was one. Others, he reports, said he was a righteous man, a just king and a fair judge, and Ibn Jarir suspended judgement; Allah knows best. At-Tabari's own definition indeed leaves the door open: a man who took on a duty for a prophet or for a king.",
            "bn": "যুলকিফল নবী ছিলেন কি না, এ নিয়ে সত্যিকারের মতভেদ আছে, আর তাফসীরকারেরা তা মতভেদ হিসেবেই রেখেছেন। ইবন কাসীর ২১:৮৫ আয়াতে বলেন, প্রসঙ্গ থেকে বাহ্যত বোঝা যায়, নবী ছিলেন বলেই তাঁকে নবীদের সঙ্গে জুড়ে দেওয়া হয়েছে। তিনি এটাও জানান, অন্যরা বলেছেন তিনি ছিলেন একজন নেককার মানুষ, ন্যায়পরায়ণ বাদশাহ ও সুবিচারক। আর ইবন জারীর এ বিষয়ে কোনো রায় দেননি। আল্লাহই ভালো জানেন। তাবারীর নিজের সংজ্ঞাও আসলে প্রশ্নটা খোলা রাখে: এমন একজন, যিনি কোনো নবী বা কোনো বাদশাহর হয়ে দায়িত্ব নিয়েছিলেন।"
          },
          {
            "en": "On the side of a righteous man who was not a prophet stand several early voices. Mujahid, in at-Tabari, says: a righteous man, not a prophet, who pledged to his people's prophet to manage their affairs and judge between them justly. Abu Musa al-Ash'ari is reported saying from the minbar that Dhul-Kifl was not a prophet but a righteous man who took over another's hundred daily prayers; Ibn Kathir notes that Ibn Jarir's route for this, through Qatada, is disconnected. Al-Qurtubi states that the majority hold he was not a prophet.",
            "bn": "নবী নন, একজন নেককার মানুষ, এ মতের পক্ষে আছেন আগের যুগের কয়েকজন। তাবারীর বর্ণনায় মুজাহিদ বলেন: একজন নেককার মানুষ, নবী নন। তিনি নিজের কওমের নবীর কাছে দায় নিয়েছিলেন, কওমের দেখাশোনা করবেন আর তাদের মধ্যে ন্যায়বিচার করবেন। আবু মূসা আশআরী (রাঃ) মিম্বারে দাঁড়িয়ে বলেছেন বলে বর্ণিত আছে: যুলকিফল নবী ছিলেন না, ছিলেন একজন নেককার মানুষ। আরেকজন প্রতিদিন একশো নামাজ পড়তেন, তাঁর সেই আমলের দায়িত্ব তিনি নিজের কাঁধে নিয়েছিলেন। ইবন কাসীর জানান, ইবন জারীর কাতাদার মাধ্যমে যে সনদে এটি এনেছেন, তা বিচ্ছিন্ন। কুরতুবী বলেন, অধিকাংশ আলেমের মত হলো তিনি নবী ছিলেন না।"
          },
          {
            "en": "On the other side, al-Qurtubi reports al-Hasan saying he was a prophet before Ilyas (AS), and another saying he was Zakariya (AS), named for his guardianship of Maryam. As-Sa'di, at 38:48 itself, calls the three these prophets, and al-Qurtubi there glosses al-akhyar as those chosen for prophethood, though at 21:85 he gives the majority the other way. The study of 4:163 records Ibn Kathir noting that several scholars of tafsir count Dhul-Kifl among the named prophets. The verse calls him among the best, and there it stops.",
            "bn": "অন্য পক্ষে কুরতুবী হাসান বসরীর মত আনেন: যুলকিফল ছিলেন ইলিয়াস (আঃ)-এর আগের একজন নবী। আরেকজনের মতে তিনি আসলে যাকারিয়া (আঃ), মারইয়ামের দায়িত্ব নেওয়ার কারণেই এই নাম। সা'দী খোদ ৩৮:৪৮ আয়াতেই তিনজনকে বলেন 'এই নবীগণ'। কুরতুবীও এ আয়াতে আল-আখইয়ারের অর্থ করেন: নবুওয়াতের জন্য বাছাই করা মানুষেরা। অথচ ২১:৮৫ আয়াতে তিনিই জানান, অধিকাংশের মত উল্টো। ৪:১৬৩ আয়াতের আলোচনায় উল্লেখ আছে, ইবন কাসীরের ভাষ্যমতে বেশ কয়েকজন তাফসীরবিদ যুলকিফলকে কুরআনে নাম আসা নবীদের মধ্যে গণ্য করেন। আয়াতটি তাঁকে উত্তমদের একজন বলে, আর সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report About al-Kifl",
          "bn": "আল-কিফলের এক বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi, at 21:85, attaches a narration and gives at-Tirmidhi's wording. In the Jami' of at-Tirmidhi, number 2496, Ibn 'Umar says he heard the Prophet ﷺ tell it not once or twice but more than seven times. In summary: a man of Bani Isra'il called al-Kifl held back from no sin. He paid a woman sixty dinars to lie with her; she trembled and wept, saying she had never done this and only need had driven her. He left her the money, swore never to disobey Allah again, and died that night. In the morning his door read: Allah has forgiven al-Kifl.",
            "bn": "কুরতুবী ২১:৮৫ আয়াতের তাফসীরে একটি বর্ণনা এনেছেন, আর তিরমিযীর শব্দগুলোই উদ্ধৃত করেছেন। জামে তিরমিযীর ২৪৯৬ নম্বর হাদিসে ইবন উমর (রাঃ) বলেন, নবী ﷺ-কে তিনি এ ঘটনা একবার-দুবার নয়, ৭ বারেরও বেশি বলতে শুনেছেন। ঘটনাটা সংক্ষেপে এই। বনী ইসরাঈলের আল-কিফল নামের এক লোক কোনো গুনাহ থেকেই নিজেকে সামলাত না। এক মহিলাকে সে ষাট দিনার দিল তার সঙ্গে ব্যভিচারের জন্য। মহিলা কাঁপতে কাঁপতে কেঁদে ফেলল। বলল, এ কাজ সে আগে কখনো করেনি, শুধু অভাবে পড়ে এসেছে। লোকটি টাকাটা তাকেই রেখে দিল, আর কসম খেল, আর কখনো আল্লাহর নাফরমানি করবে না। সেই রাতেই লোকটি মারা গেল। সকালে তার দরজায় লেখা পাওয়া গেল: আল্লাহ আল-কিফলকে ক্ষমা করে দিয়েছেন।"
          },
          {
            "en": "At-Tirmidhi grades it himself: hadha hadithun hasan, this is a hasan hadith. He adds that several narrators from al-A'mash traced it to the Prophet ﷺ while some did not. Ibn Kathir gives it from Imam Ahmad and calls it a gharib hadith with a gharib chain. He points out that the wording is al-Kifl, without the Dhu, and says another man may be meant. His text also states that none of the six books carries it, though at-Tirmidhi's Jami' does, at the number above. Al-Qurtubi places it under Dhul-Kifl as it stands.",
            "bn": "তিরমিযী নিজেই এর মান বলে দেন: হাযা হাদিসুন হাসান, এটি হাসান হাদিস। তিনি আরও জানান, আ'মাশ থেকে কয়েকজন বর্ণনাকারী এটিকে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন, আবার কেউ কেউ পৌঁছাননি। ইবন কাসীর এটি আনেন ইমাম আহমাদের সূত্রে, আর বলেন হাদিসটি গরীব, এর সনদও গরীব। তিনি লক্ষ করেন, শব্দটা আল-কিফল, সামনে 'যু' নেই। তাঁর মতে হয়তো অন্য কোনো মানুষের কথা বলা হয়েছে। তাঁর লেখায় এটাও আছে যে ছয়টি প্রধান হাদিস গ্রন্থের কোনোটিতে এটি নেই। অথচ জামে তিরমিযীতে তা আছে, ওপরের নম্বরেই। কুরতুবী অবশ্য এটিকে যেমন আছে তেমনই যুলকিফলের আলোচনায় রেখেছেন।"
          },
          {
            "en": "So no hadith attaches to 38:48 itself, and this one may not concern the man the verse names. Whoever al-Kifl was, the narration tells of one man and one woman in one story. It speaks only of what it names and licenses no judgement against any living person. Nor does this study use it to describe someone the Qur'an counts among the best. What survives the uncertainty is the narration's own ending: a door of forgiveness that stayed open until the last night of a man's life.",
            "bn": "তাহলে ৩৮:৪৮ আয়াতের সঙ্গে সরাসরি কোনো হাদিস যুক্ত নেই। আর এই বর্ণনাটিও হয়তো আয়াতে যাঁর নাম এসেছে, তাঁকে নিয়ে নয়। আল-কিফল যে-ই হোন, বর্ণনাটি একটিমাত্র ঘটনায় একজন পুরুষ আর একজন নারীর কথা বলে। বর্ণনাটি যা বলে, তার বেশি কিছু নয়। আজকের কোনো জীবিত মানুষের বিরুদ্ধে রায় দেওয়ার অনুমতি এতে নেই। কুরআন যাঁকে উত্তমদের একজন বলে গণ্য করেছে, তাঁর পরিচয় দিতে এ লেখাও বর্ণনাটিকে কাজে লাগায়নি। এত অনিশ্চয়তার পরেও যা টিকে থাকে, তা বর্ণনার নিজের শেষটুকু: মাগফিরাতের দরজা একজন মানুষের জীবনের শেষ রাত পর্যন্ত খোলা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen, Then Called Patient",
          "bn": "বাছাই করা, আবার সবরকারী"
        },
        "p": [
          {
            "en": "What does al-akhyar mean? The Muyassar and as-Sa'di give nearly the same sentence: those whom Allah chose out of His creation, and for whom He chose the most complete states and qualities. As-Sa'di spells the qualities out: deeds, character, praiseworthy traits and sound habits. The word reaches back to 38:47, where Ibrahim, Ishaq and Ya'qub (AS) are al-mustafayn al-akhyar, which Ibn Kathir's abridgement renders as elected and chosen, the best. The second group of names is given the closing word of the first group's praise.",
            "bn": "আল-আখইয়ার মানে কী? মুয়াসসার আর সা'দী প্রায় একই কথা বলেন: যাঁদের আল্লাহ তাঁর সৃষ্টির মধ্য থেকে বাছাই করেছেন, আর যাঁদের জন্য সবচেয়ে পূর্ণ অবস্থা ও গুণ বেছে দিয়েছেন। সা'দী গুণগুলো খুলে বলেন: আমল, আখলাক, প্রশংসনীয় স্বভাব আর সঠিক অভ্যাস। শব্দটা ফিরে যায় ৩৮:৪৭ আয়াতে, যেখানে ইবরাহীম, ইসহাক ও ইয়াকূব (আঃ)-কে বলা হয়েছে আল-মুস্তাফাইনাল আখইয়ার। ইবন কাসীরের সংক্ষিপ্ত তাফসীর এর অর্থ করে: নির্বাচিত ও বাছাই করা, সর্বোত্তম। প্রথম দলের প্রশংসার শেষ শব্দটিই দেওয়া হলো দ্বিতীয় দলকে।"
          },
          {
            "en": "21:85 describes Isma'il, Idris and Dhul-Kifl differently: kullun mina s-sabirin, each was among the patient. As-Sa'di explains there that patience is holding the self back from what it naturally leans toward, and that it has three kinds: patience in obeying Allah, patience in keeping away from disobeying Him, and patience with His painful decrees. No servant earns the full name, he says, until he gives all three their due. Read beside each other, the two verses suggest that being among the best and being among the patient belong together.",
            "bn": "২১:৮৫ আয়াত ইসমাঈল, ইদরীস আর যুলকিফলকে বলে অন্যভাবে: কুল্লুম মিনাস সাবিরীন, প্রত্যেকেই ছিলেন সবরকারীদের অন্তর্ভুক্ত। সেখানে সা'দী বুঝিয়ে দেন, সবর মানে মন স্বভাবত যেদিকে ঝোঁকে, সেদিক থেকে তাকে আটকে রাখা। সবর তিন রকম। আল্লাহর আনুগত্যে সবর, তাঁর নাফরমানি থেকে দূরে থাকায় সবর, আর তাঁর দেওয়া কষ্টদায়ক তাকদীরে সবর। তিনি বলেন, এই তিনটির হক আদায় না করা পর্যন্ত কোনো বান্দা পূর্ণ সবরকারী নামের যোগ্য হয় না। দুটি আয়াত পাশাপাশি পড়লে মনে হয়, উত্তমদের একজন হওয়া আর সবরকারীদের একজন হওয়া একসঙ্গেই চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pledge Kept to the End",
          "bn": "শেষ পর্যন্ত রাখা কথা"
        },
        "p": [
          {
            "en": "At-Tabari's reading gives the verse a use: remember them in order to follow them. Whatever the answer on Dhul-Kifl's rank, the early accounts agree on one thing about him. He accepted a responsibility and kept it, including its hardest clause, not to grow angry when provoked. Most of us have taken on something of the kind: a promise to a parent, care of an orphan, a role in a masjid committee, a debt to repay. The verse asks whether we are still carrying it, or have set it down quietly.",
            "bn": "তাবারীর ব্যাখ্যা আয়াতটিকে কাজের জিনিস বানিয়ে দেয়: তাঁদের স্মরণ করো, যেন তাঁদের অনুসরণ করতে পারো। যুলকিফলের মর্যাদা নিয়ে উত্তর যা-ই হোক, পুরোনো বর্ণনাগুলো তাঁর সম্পর্কে একটা ব্যাপারে একমত। তিনি একটা দায়িত্ব নিয়েছিলেন আর তা রক্ষা করেছিলেন, এমনকি তার সবচেয়ে কঠিন শর্তটাও: উসকানির মুখেও রাগ না করা। আমরা অনেকেই এমন কিছু কাঁধে নিয়েছি। মা-বাবাকে দেওয়া কথা, কোনো এতিমের দেখাশোনা, মসজিদ কমিটির কোনো দায়িত্ব, শোধ করার মতো কোনো ঋণ। আয়াতটি জিজ্ঞেস করে, সেই বোঝা কি এখনো বইছি, নাকি চুপচাপ নামিয়ে রেখেছি?"
          },
          {
            "en": "The next verse opens hadha dhikr, this is a reminder, and as-Suddi, in Ibn Kathir's abridgement, says the reminder is the Qur'an. These three received one line in it, and the line was enough to place them among the best. Few of us will be remembered at greater length. The question the verse leaves is not how much will be said about us, but whether what is said will be true. A reader need not settle the dispute over Dhul-Kifl to take that home.",
            "bn": "পরের আয়াত শুরু হয় হাযা যিকর দিয়ে: এ এক উপদেশ। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে সুদ্দী বলেন, এই উপদেশ মানে কুরআন। কুরআনে এই তিনজন পেয়েছেন একটি লাইন, আর সেই এক লাইনই তাঁদের উত্তমদের কাতারে বসিয়ে দিয়েছে। আমাদের বেশির ভাগকে কেউ এর চেয়ে বেশি কথায় মনে রাখবে না। আয়াতটি তাই একটা প্রশ্ন রেখে যায়। আমাদের নিয়ে কত কথা বলা হবে, সেটা আসল নয়। আসল হলো, যা বলা হবে তা সত্যি হবে কি না। যুলকিফলকে নিয়ে মতভেদের মীমাংসা না করেও পাঠক এ শিক্ষাটুকু সঙ্গে নিতে পারেন।"
          }
        ]
      }
    ]
  },
  "38:50": {
    "sections": [
      {
        "h": {
          "en": "The Good Return, Named",
          "bn": "উত্তম প্রত্যাবর্তনের নাম"
        },
        "p": [
          {
            "en": "Surah Sad has spent its middle naming servants of Allah, from Dawud and Sulayman to Ayyub, then Ibrahim, Ishaq and Ya'qub, then Isma'il, al-Yasa' and Dhu l-Kifl. Then 38:49 closes the list: hadha dhikr, this is a reminder, and for the mindful there is a good place of return, husna ma'ab. The next verse says what that return is, in five Arabic words: jannati 'adnin mufattahatan lahumu l-abwab, Gardens of 'Adn, whose doors are opened for them.",
            "bn": "সূরা সাদ তার মাঝের অংশজুড়ে আল্লাহর বান্দাদের নাম নিয়েছে। প্রথমে দাউদ ও সুলাইমান, তারপর আইয়ুব, তারপর ইবরাহীম, ইসহাক ও ইয়াকুব, শেষে ইসমাঈল, আল-ইয়াসা ও যুল-কিফল (আঃ)। তারপর ৩৮:৪৯ তালিকাটি শেষ করে: হাযা যিকর, এ এক উপদেশ। আর মুত্তাকীদের জন্য আছে উত্তম প্রত্যাবর্তনের স্থান, হুসনা মাআব। সেই প্রত্যাবর্তন আসলে কী, পরের আয়াত তা বলে দেয় আরবির মাত্র পাঁচ শব্দে: জান্নাতি আদনিন মুফাত্তাহাতান লাহুমুল আবওয়াব। আদনের জান্নাত, যার দরজাগুলো তাদের জন্য খোলা।"
          },
          {
            "en": "The commentators agree on how the two verses join. Ibn Kathir glosses ma'ab as the place one goes back to and ends up at, then says Allah explained it with His words, Gardens of 'Adn. At-Tabari calls the phrase an explanation of the good return and a rendering of it. As-Sa'di says Allah explained it and set it out in detail. So 38:50 is not a new topic; it is the content of a promise just made, and 38:51 and 38:52 go on to fill it in.",
            "bn": "দুই আয়াত কীভাবে জোড়া লাগে, সে ব্যাপারে তাফসীরকারেরা একমত। ইবন কাসীর মাআব শব্দের অর্থ করেন সেই জায়গা, যেখানে মানুষ ফিরে যায় আর শেষ পর্যন্ত গিয়ে ঠেকে। তারপর বলেন, আল্লাহ নিজেই তার ব্যাখ্যা দিয়েছেন আদনের জান্নাত বলে। তাবারীর ভাষায় কথাটি উত্তম প্রত্যাবর্তনের ব্যাখ্যা, তারই অনুবাদ। সাদীও বলেন, আল্লাহ বিষয়টি খুলে বলেছেন, বিস্তারিত করেছেন। কাজেই ৩৮:৫০ নতুন কোনো প্রসঙ্গ নয়। সদ্য দেওয়া একটি প্রতিশ্রুতির ভেতরের কথা এটি, আর ৩৮:৫১ ও ৩৮:৫২ তা আরও ভরিয়ে তোলে।"
          },
          {
            "en": "Al-Muyassar reads 38:49 to 38:51 as a single sentence: this Qur'an is a reminder and an honour for you, O Messenger, and for your people, and for those who fear Allah and obey Him there is a good destination with Us, in Gardens of staying whose doors are opened for them, reclining, asking for fruit and drink. The reclining, the fruit and the companions of 38:51 and 38:52 are treated in this site's article on 38:53. This article stays with the five words.",
            "bn": "মুয়াসসার ৩৮:৪৯ থেকে ৩৮:৫১ পর্যন্ত এক বাক্যে পড়ে। হে রাসূল, এ কুরআন আপনার ও আপনার কওমের জন্য উপদেশ ও মর্যাদা। আর যারা আল্লাহকে ভয় করে ও তাঁর আনুগত্য করে, তাদের জন্য আমার কাছে আছে উত্তম ঠিকানা। থাকার জন্য বানানো জান্নাত, যার দরজা তাদের জন্য খোলা, যেখানে তারা হেলান দিয়ে বসে ফলমূল আর পানীয় চাইবে। ৩৮:৫১ ও ৩৮:৫২ আয়াতের হেলান দেওয়া, ফলমূল আর সঙ্গিনীদের কথা এই সাইটের ৩৮:৫৩ আয়াতের প্রবন্ধে আলোচিত হয়েছে। এ প্রবন্ধ থাকবে ওই পাঁচ শব্দের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "'Adn, Where One Stays",
          "bn": "আদন, যেখানে থেকে যাওয়া"
        },
        "p": [
          {
            "en": "The first word after Gardens is 'adn, and the commentators fetched here all give it one sense. Al-Qurtubi gives it from the language: al-'adn means staying, and the Arabs say 'adana bi-l-makan when someone settles in a place and remains. At-Tabari renders the phrase basatin iqama, orchards of staying, and says he has already set out the word's evidence and the differences over it earlier in his book, so he does not repeat them here. Ibn Kathir and al-Muyassar also say jannat iqama.",
            "bn": "জান্নাত শব্দের পরের শব্দটি আদন। এখানে যেসব তাফসীর দেখা হয়েছে, সবগুলোই এর একটাই অর্থ দেয়। কুরতুবী অর্থটি আনেন ভাষা থেকে: আদন মানে থেকে যাওয়া। কেউ কোনো জায়গায় ঠাঁই নিয়ে স্থির হলে আরবরা বলে, আদানা বিল-মাকান। তাবারী কথাটির অনুবাদ করেন বাসাতীনু ইকামা, থাকার বাগান। তিনি জানান, শব্দটির প্রমাণ আর তা নিয়ে মতভেদ তিনি তাঁর গ্রন্থের আগের অংশে বলে এসেছেন, তাই এখানে আর পুনরাবৃত্তি করছেন না। ইবন কাসীর ও মুয়াসসারও বলেন জান্নাতু ইকামা, থাকার জান্নাত।"
          },
          {
            "en": "As-Sa'di draws out what staying means for the one who stays. These are Gardens whose owner seeks no exchange for them, because of how complete they are and how full their bliss; and the people in them neither leave nor are made to leave. Two fears end there at once: the fear of growing tired of a place, and the fear of being sent away from it. The abridged English Ibn Kathir puts the word in one adjective: eternal gardens.",
            "bn": "যে থাকবে, তার জন্য থেকে যাওয়ার মানে কী, সাদী তা খুলে বলেন। এ এমন জান্নাত, যার মালিক এর বদলে অন্য কিছু চাইবে না, কারণ তা পরিপূর্ণ আর এর নিয়ামত পুরোপুরি পূর্ণ। আর সেখানকার মানুষ নিজেরাও বেরিয়ে যাবে না, তাদের বের করেও দেওয়া হবে না। দুটি ভয় সেখানে একসঙ্গে শেষ হয়ে যায়। একটি হলো জায়গার প্রতি বিরক্ত হয়ে পড়ার ভয়, অন্যটি সেখান থেকে বিদায় করে দেওয়ার ভয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শব্দটিকে ধরেছে একটি বিশেষণে: চিরস্থায়ী বাগান।"
          },
          {
            "en": "That matters for the doors. A door opened on a house you will soon leave is a courtesy. A door opened on a home you will never leave, and never wish to, is a welcome without an end. The verse puts the two words side by side, staying and opened, so the reader hears both at once: the place is permanent, and the entry into it is already made easy.",
            "bn": "দরজার প্রসঙ্গে এর গুরুত্ব আছে। যে ঘর থেকে শিগগিরই চলে যেতে হবে, তার খোলা দরজা কেবল ভদ্রতা। আর যে ঘর থেকে কখনো যেতে হবে না, যেতে মনও চাইবে না, তার খোলা দরজা এমন এক অভ্যর্থনা, যার শেষ নেই। আয়াতটি থাকা আর খোলা, এই দুই কথা পাশাপাশি রেখেছে। পাঠক তাই দুটো একসঙ্গে শোনে: জায়গাটি স্থায়ী, আর সেখানে ঢোকার পথ আগেই সহজ করে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Palace Called 'Adn, Relayed",
          "bn": "আদন নামের প্রাসাদের বর্ণনা"
        },
        "p": [
          {
            "en": "Three of the commentaries relay a report that 'Adn is also the name of a palace in the Garden, kept for the prophets, the truthful and the martyrs, and they relay it differently. Ibn Kathir carries it through Ibn Abi Hatim, with a chain to 'Abd Allah ibn 'Amr that raises it to the Prophet ﷺ. That chain could not be checked against a hadith collection for this article, so its wording is not quoted here. Al-Qurtubi gives a similar text as a saying of 'Abd Allah ibn 'Umar.",
            "bn": "তিনটি তাফসীর একটি বর্ণনা উল্লেখ করে যে আদন জান্নাতের এক প্রাসাদেরও নাম, যা নবী, সিদ্দীক আর শহীদদের জন্য। তবে তিনজন তা আনেন তিনভাবে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে বর্ণনাটি আনেন, যার সনদ আব্দুল্লাহ ইবন আমর (রাঃ) হয়ে নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। এই লেখার জন্য সেই সনদ কোনো হাদীস সংকলনে মিলিয়ে দেখা যায়নি, তাই এর শব্দ এখানে উদ্ধৃত করা হলো না। কুরতুবী প্রায় একই কথা আনেন আব্দুল্লাহ ইবন উমর (রাঃ)-এর উক্তি হিসেবে।"
          },
          {
            "en": "At-Tabari has it through Qatada as a question and answer: 'Umar asked Ka'b what 'Adn is, and Ka'b said, Commander of the Believers, palaces of gold in the Garden where the prophets, the truthful, the martyrs and the just leaders live. So the same picture comes as a saying of the Prophet ﷺ in one book, a Companion's saying in another, and Ka'b's answer in a third. None of the three commentators grades it, so it is given here as what they relay, and nothing is built on it.",
            "bn": "তাবারী কাতাদার সূত্রে এটি আনেন প্রশ্নোত্তরের আকারে। উমর (রাঃ) কাবকে জিজ্ঞেস করলেন, আদন কী? কাব বললেন, হে আমীরুল মুমিনীন, জান্নাতে সোনার তৈরি কিছু প্রাসাদ, যেখানে থাকবেন নবীগণ, সিদ্দীকগণ, শহীদগণ আর ন্যায়পরায়ণ নেতারা। একই ছবি তাহলে এক কিতাবে এসেছে নবী ﷺ-এর বাণী হিসেবে, আরেকটিতে সাহাবীর উক্তি হিসেবে, তৃতীয়টিতে কাবের জবাব হিসেবে। তিনজন তাফসীরকারের কেউই এর মান নির্ণয় করেননি। তাই এখানে এটি শুধু তাঁদের বর্ণনা হিসেবেই রাখা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "What the verse itself says is plainer. Its pronoun, lahum, for them, points back to al-muttaqin in 38:49, the mindful, and al-Muyassar names them as the people of fear of Allah and obedience to Him. Whatever rank the palace report describes, the doors of this verse are promised to everyone the verse before calls mindful. That is the hope it hands the reader, and the commentators fetched here do not narrow it.",
            "bn": "আয়াতটি নিজে যা বলে, তা আরও সরল। এর সর্বনাম লাহুম, তাদের জন্য, ফিরে যায় ৩৮:৪৯ আয়াতের আল-মুত্তাকীনের দিকে। মুয়াসসার তাদের পরিচয় দেয়: যারা আল্লাহকে ভয় করে আর তাঁর আনুগত্য করে। প্রাসাদের বর্ণনা যে মর্যাদার কথাই বলুক, এ আয়াতের দরজাগুলোর প্রতিশ্রুতি তাদের সবার জন্য, আগের আয়াত যাদের মুত্তাকী বলেছে। পাঠকের হাতে আয়াতটি এই আশাই তুলে দেয়, আর এখানে দেখা কোনো তাফসীর তা সংকুচিত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Doors That Meet the Arrival",
          "bn": "আগমনের সঙ্গে খোলা দরজা"
        },
        "p": [
          {
            "en": "On the plain sense the commentators speak with one voice. Ibn Kathir says that when they come to the Gardens, their doors are opened for them, and the abridged English keeps the same line: when they come to them, their gates will open for them. Al-Baghawi's whole comment on the verse is a single clause, its doors are opened for them, and al-Muyassar says the same. No one arriving is described standing outside a closed gate; the opening is part of the arrival itself.",
            "bn": "সরল অর্থের ব্যাপারে তাফসীরকারেরা এক সুরে কথা বলেন। ইবন কাসীর বলেন, তারা যখন জান্নাতে আসবে, তখন তাদের জন্য এর দরজাগুলো খুলে দেওয়া হবে। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: তারা যখন পৌঁছাবে, দরজা তাদের জন্য খুলে যাবে। আয়াতটির উপর বাগাভীর পুরো মন্তব্য মাত্র এক বাক্য: এর দরজাগুলো তাদের জন্য খোলা। মুয়াসসারও তা-ই বলে। কেউ পৌঁছে বন্ধ ফটকের বাইরে দাঁড়িয়ে আছে, এমন ছবি কোথাও নেই। দরজা খোলাটাই পৌঁছানোর অংশ।"
          },
          {
            "en": "Al-Qurtubi adds the grammar. Mufattahatan is a hal, a word describing the state in which the Gardens are found, and al-abwab is in the nominative because it stands in place of a doer who is not named. The verb is passive: the verse says the doors are opened and does not say who opens them. That silence is where the commentators go next, and they fill it in different ways.",
            "bn": "কুরতুবী এর সঙ্গে ব্যাকরণ যোগ করেন। মুফাত্তাহাতান শব্দটি হাল, অর্থাৎ এমন শব্দ যা বলে দেয় জান্নাতগুলো কোন অবস্থায় পাওয়া যাবে। আর আল-আবওয়াব পেশযুক্ত, কারণ তা এমন এক কর্তার জায়গায় বসেছে, যার নাম নেওয়া হয়নি। ক্রিয়াটি কর্মবাচ্যের: দরজাগুলো খোলা হয়েছে, এটুকুই আয়াত বলে, কে খুলেছে তা বলে না। এই নীরবতার দিকেই তাফসীরকারেরা এরপর যান, আর তাঁরা তা ভরেন একাধিক উপায়ে।"
          },
          {
            "en": "As-Sa'di reads the small word lahum closely: the doors are opened li-ajlihim, for their sake. And he widens what is opened. They are the doors of its dwellings and homes, abwab manaziliha wa-masakiniha, not only an outer gate. On his reading the welcome does not end at the entrance; every door inside, to every home the believer is given, stands open on his account.",
            "bn": "সাদী ছোট্ট শব্দ লাহুম খুঁটিয়ে পড়েন: দরজাগুলো খোলা হয় লি-আজলিহিম, তাদেরই খাতিরে। আর কী খোলা হয়, সেটাও তিনি বড় করে দেখেন। এ দরজা শুধু বাইরের ফটক নয়, জান্নাতের ঘরবাড়ি আর বাসস্থানের দরজা, আবওয়াবু মানাযিলিহা ওয়া মাসাকিনিহা। তাঁর পাঠে অভ্যর্থনা প্রবেশপথেই শেষ হয় না। ভেতরের প্রতিটি দরজা, মুমিনকে দেওয়া প্রতিটি ঘরের দরজা, তার জন্যই খোলা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened by Command, Not Touch",
          "bn": "হুকুমে খোলে, ছোঁয়ায় নয়"
        },
        "p": [
          {
            "en": "At-Tabari raises the obvious objection himself: what information does mufattahatan lahumu l-abwab add, that it needed saying? His answer is that Allah is telling us its doors are opened for them without their dwellers opening them, with no effort of hand or limb, but by command. He supports it with a report from al-Hasan on this phrase: doors that are spoken to, open, close.",
            "bn": "স্বাভাবিক প্রশ্নটা তাবারী নিজেই তোলেন: মুফাত্তাহাতান লাহুমুল আবওয়াব কথাটি নতুন কী খবর দেয় যে তা বলতে হলো? তাঁর জবাব: আল্লাহ জানাচ্ছেন, এর দরজাগুলো তাদের জন্য খোলা হবে বাসিন্দাদের নিজেদের খোলা ছাড়াই। হাত বা কোনো অঙ্গের পরিশ্রম লাগবে না, খুলবে হুকুমে। নিজের কথার সমর্থনে তিনি এই বাক্যাংশ নিয়ে হাসানের একটি উক্তি আনেন: এমন দরজা, যাদের সঙ্গে কথা বলা হয়: খুলে যাও, বন্ধ হও।"
          },
          {
            "en": "Al-Qurtubi finds the same point in the shape of the word. Allah said mufattaha and not maftuha, he writes, because the doors are opened for them by command, not by touching, bi-l-amr la bi-l-mass, and he cites al-Hasan in fuller form: it is told, open, and it opens; close, and it closes. Then, under the word qila, it has been said, he records a second reading: the angels open the doors for them. He states both and does not choose between them.",
            "bn": "কুরতুবী একই কথা খুঁজে পান শব্দের গড়নে। তিনি লেখেন, আল্লাহ মাফতূহা না বলে মুফাত্তাহা বলেছেন, কারণ দরজা তাদের জন্য খোলে হুকুমে, ছোঁয়ায় নয়, বিল-আমরি লা বিল-মাস্স। হাসানের উক্তিটি তিনি আনেন আরও পূর্ণ রূপে: দরজাকে বলা হয় খুলে যাও, অমনি খুলে যায়। বলা হয় বন্ধ হও, অমনি বন্ধ হয়। তারপর কীলা, বলা হয়েছে, শব্দ দিয়ে তিনি দ্বিতীয় একটি মত উল্লেখ করেন: ফেরেশতারা তাদের জন্য দরজা খুলে দেন। দুটো মতই তিনি রেখেছেন, কোনোটিকে বেছে নেননি।"
          },
          {
            "en": "So two pictures stand side by side: doors that open at a word, and angels who open them. As-Sa'di's gloss sits comfortably with either. The dwellers, he says, do not need to open the doors themselves; rather they are makhdumun, people who are served. Whether the opening comes by command or by the hands of angels, the believer who once laboured in this world is now the one for whom things are done. That is honour, and it is given, not earned at the door.",
            "bn": "দুটি ছবি তাহলে পাশাপাশি দাঁড়ায়। একটিতে দরজা এক কথায় খুলে যায়, অন্যটিতে ফেরেশতারা তা খুলে দেন। সাদীর ব্যাখ্যা দুটোর সঙ্গেই মিলে যায়। তিনি বলেন, বাসিন্দাদের নিজেদের দরজা খুলতে হবে না, বরং তারা মাখদূম, অন্যরা তাদের সেবা করবে। খোলা হুকুমেই হোক বা ফেরেশতাদের হাতে, দুনিয়ায় যে মুমিন খেটে খেয়েছে, সেখানে তার কাজ অন্যেরা করে দেবে। এ সম্মান দান হিসেবে আসে, দরজায় দাঁড়িয়ে উপার্জন করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Article Meaning Its",
          "bn": "আল- মানে তার"
        },
        "p": [
          {
            "en": "The verse says al-abwab, the doors, where one might expect abwabuha, its doors. Ibn Kathir explains that the article here carries the sense of the possessive, as if it said mufattahatan lahum abwabuha. At-Tabari says the same: the al was put in place of the possessive, as in fa-inna l-jannata hiya l-ma'wa, 79:41, meaning it is his refuge, and he adds lines of poetry that use the article that way. Al-Qurtubi reports al-Farra' glossing it as its doors, and az-Zajjaj as the doors of it.",
            "bn": "আয়াতে আছে আল-আবওয়াব, দরজাগুলো। অথচ আশা করা যেত আবওয়াবুহা, এর দরজাগুলো। ইবন কাসীর ব্যাখ্যা করেন, এখানে আল- শব্দাংশটি সম্বন্ধের অর্থ বহন করছে, যেন বলা হয়েছে মুফাত্তাহাতান লাহুম আবওয়াবুহা। তাবারীও একই কথা বলেন: সম্বন্ধের বদলে আল- বসানো হয়েছে, যেমন ৭৯:৪১ আয়াতে ফাইন্নাল জান্নাতা হিয়াল মাওয়া, অর্থাৎ জান্নাতই তার আশ্রয়। এ ব্যবহারের সমর্থনে তিনি কয়েক পঙক্তি কবিতাও আনেন। কুরতুবী জানান, ফাররা এর অর্থ করেছেন এর দরজাগুলো, আর যাজ্জাজ বলেছেন তার দরজাগুলো।"
          },
          {
            "en": "At-Tabari adds that had al-abwab come in the accusative it would not have been an error; mufattaha would then attach in form to the Gardens while meaning the doors. Al-Qurtubi likewise reports that al-Farra' allowed the accusative, citing with Sibawayh a line of an-Nabigha. Neither presents this as a recited reading; it is a statement of what the language permits. Both analyses keep the same picture: the doors belong to the Gardens, and they are opened for the mindful.",
            "bn": "তাবারী আরও বলেন, আল-আবওয়াব যদি যবরযুক্ত হয়ে আসত, তাতেও ভুল হতো না। তখন মুফাত্তাহা শব্দটি গঠনে যুক্ত হতো জান্নাতের সঙ্গে, যদিও অর্থে বোঝাত দরজাগুলোকেই। কুরতুবীও জানান, ফাররা যবরের রূপটিকে বৈধ বলেছেন, আর সমর্থনে তিনি ও সীবাওয়াইহ নাবিগার একটি পঙক্তি এনেছেন। তাঁদের কেউই একে তিলাওয়াতের কোনো কিরাআত বলে উপস্থাপন করেননি। ভাষা কী অনুমতি দেয়, কথাটি শুধু সে বিষয়ে। দুই বিশ্লেষণেই ছবিটি এক থাকে: দরজাগুলো জান্নাতের, আর তা খোলা হয় মুত্তাকীদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Gates in the Sahihs",
          "bn": "দুই সহীহ গ্রন্থে আট দরজা"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his comment with one sentence: many hadiths have come, by numerous routes, on the eight gates of the Garden. He quotes none of them under this verse, so the two below are general narrations about the gates, not reports attached to 38:50. In Sahih al-Bukhari, 3257, Sahl ibn Sa'd reports that the Prophet ﷺ said: \"Paradise has eight gates, and one of them is called Ar-Raiyan through which none will enter but those who observe fasting.\"",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন এক বাক্যে: জান্নাতের আট দরজা নিয়ে বহু হাদীস এসেছে, নানা সূত্রে। এ আয়াতের অধীনে তিনি সেগুলোর কোনোটি উদ্ধৃত করেননি। তাই নিচের দুটি বর্ণনা দরজা নিয়ে সাধারণ হাদীস, ৩৮:৫০ আয়াতের সঙ্গে যুক্ত বর্ণনা নয়। সহীহ বুখারীতে (৩২৫৭) সাহল ইবন সাদ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"জান্নাতে আটটি দরজা আছে। তার একটির নাম রাইয়ান, রোযাদার ছাড়া আর কেউ তা দিয়ে প্রবেশ করবে না।\""
          },
          {
            "en": "In Sahih Muslim, 234, 'Uqba ibn 'Amir reports 'Umar relating the Prophet's words ﷺ: \"If anyone amongst you performs the ablution, and then completes the ablution well and then says: I testify that there is no god but Allah and that Muhammad is the servant of Allah and His Messenger, the eight gates of Paradise would be opened for him and he may enter by whichever of them he wishes.\" The verse says the doors are opened; this narration names a daily act after which they are opened.",
            "bn": "সহীহ মুসলিমে (২৩৪) উকবা ইবন আমির (রাঃ) বর্ণনা করেন, উমর (রাঃ) নবী ﷺ-এর এই বাণী শোনালেন: \"তোমাদের মধ্যে যে কেউ অযু করে, আর অযু পূর্ণ ও সুন্দরভাবে সম্পন্ন করে, তারপর বলে: আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া কোনো ইলাহ নেই, আর মুহাম্মাদ আল্লাহর বান্দা ও তাঁর রাসূল, তার জন্য জান্নাতের আটটি দরজাই খুলে দেওয়া হয়। যেটি দিয়ে ইচ্ছা সে প্রবেশ করবে।\" আয়াত বলে, দরজাগুলো খোলা। আর এ হাদীস এমন এক দৈনন্দিন আমলের কথা বলে, যার পরে সেগুলো খুলে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home With Nothing to Lock",
          "bn": "যে ঘরে তালার দরকার নেই"
        },
        "p": [
          {
            "en": "As-Sa'di draws one more meaning from the open doors: this, he says, is also a proof of complete security, al-aman at-tamm, for there is nothing in the Gardens of 'Adn on whose account their doors would need to be shut. In this world a door is closed against cold, against thieves, against someone unwelcome. A home whose doors never need closing is a home where none of those exist. The verse gives that security in a single word, and leaves the reader to feel its weight.",
            "bn": "খোলা দরজা থেকে সাদী আরও একটি অর্থ বের করেন। তিনি বলেন, এ পূর্ণ নিরাপত্তারও প্রমাণ, আল-আমানুত তাম্ম। কারণ আদনের জান্নাতে এমন কিছুই নেই, যার জন্য এর দরজা বন্ধ করতে হবে। দুনিয়ায় দরজা বন্ধ করা হয় শীত ঠেকাতে, চোর ঠেকাতে, অনাহূত কাউকে দূরে রাখতে। যে ঘরের দরজা কখনো বন্ধ করতে হয় না, সেখানে এর কোনোটিই নেই। আয়াতটি সেই নিরাপত্তা দিয়েছে মাত্র এক শব্দে, আর তার ভার অনুভব করার দায়িত্ব রেখে দিয়েছে পাঠকের উপর।"
          },
          {
            "en": "Notice who the doors are opened for. The verses just before praise servants who were tested: Ayyub, of whom 38:44 says, We found him patient, an excellent servant, one who kept turning back. The promise in 38:49 is to al-muttaqin, the mindful, not to the flawless. And the two narrations above name ordinary acts, a day of fasting, an ablution done well and a testimony spoken after it. The doors are not a reward kept for a distant few. They are held open for anyone who keeps walking toward them.",
            "bn": "খেয়াল করুন, দরজা কাদের জন্য খোলা। ঠিক আগের আয়াতগুলো প্রশংসা করে পরীক্ষিত বান্দাদের। যেমন আইয়ুব (আঃ), যাঁর সম্পর্কে ৩৮:৪৪ বলে: আমি তাঁকে ধৈর্যশীল পেয়েছি, কত উত্তম বান্দা, বারবার ফিরে আসা মানুষ। ৩৮:৪৯ আয়াতের প্রতিশ্রুতি আল-মুত্তাকীনের জন্য, নিখুঁত মানুষদের জন্য নয়। আর উপরের দুটি হাদীস সাধারণ আমলের কথা বলে: রোযার একটি দিন, সুন্দর করে করা অযু, তার পরে উচ্চারিত সাক্ষ্য। এ দরজা দূরের অল্প কিছু মানুষের জন্য তুলে রাখা পুরস্কার নয়। যে তার দিকে হেঁটে চলে, তার জন্যই তা খুলে রাখা।"
          },
          {
            "en": "So the verse is best read with hope and with steps. Hope, because the Gardens of staying have their doors opened, and whoever reaches them will not knock. Steps, because the narrations tie the opening to what a person does today, the next fast, the next ablution and the testimony after it, and the verses before add the turning back after a fault. A reader who closes this page can make wudu' with care, say the testimony, and walk on.",
            "bn": "তাই আয়াতটি পড়ার সবচেয়ে ভালো উপায় আশা আর পদক্ষেপ দুটো একসঙ্গে নিয়ে। আশা, কারণ থাকার জান্নাতের দরজা খুলে রাখা, সেখানে যে পৌঁছাবে তাকে কড়া নাড়তে হবে না। পদক্ষেপ, কারণ হাদীসগুলো দরজা খোলাকে বেঁধে দেয় আজকের আমলের সঙ্গে: পরের রোযা, পরের অযু আর তার পরের সাক্ষ্য। আগের আয়াতগুলো এর সঙ্গে যোগ করে ভুলের পর আবার আল্লাহর দিকে ফিরে আসা। এ লেখা পড়া শেষ করে পাঠক এখনই যত্ন করে অযু করতে পারেন, সাক্ষ্যটি উচ্চারণ করতে পারেন, আর পথ চলতে পারেন।"
          }
        ]
      }
    ]
  },
  "38:53": {
    "sections": [
      {
        "h": {
          "en": "Five Words Turn to the Listener",
          "bn": "পাঁচ শব্দে শ্রোতার দিকে ফেরা"
        },
        "p": [
          {
            "en": "Surah Sad has just named its prophets, and 38:49 marks the turn: this is a reminder, and for the mindful there is a good place of return. Then 38:50 to 38:52 describe it: Gardens of 'Adn with their doors opened, people reclining and calling for abundant fruit and drink, and companions who restrain their glances, of equal age. Those three verses use sixteen Arabic words. Then comes 38:53, in five: hadha ma tu'aduna li-yawmi l-hisab, this is what you are promised for the Day of Reckoning.",
            "bn": "সূরা সাদ এইমাত্র নবীদের নাম শেষ করেছে, আর ৩৮:৪৯ আয়াতে মোড় ঘোরে: এ এক স্মরণ, আর মুত্তাকীদের জন্য আছে উত্তম ফেরার ঠিকানা। এরপর ৩৮:৫০ থেকে ৩৮:৫২ আয়াতে সেই ঠিকানার বর্ণনা। আদনের বাগান, দরজাগুলো খুলে দেওয়া। সেখানে তারা হেলান দিয়ে বসে প্রচুর ফল আর পানীয় চেয়ে নেয়। পাশে থাকে সংযত দৃষ্টির সমবয়সী সঙ্গিনীরা। এ তিনটি আয়াতে আরবি শব্দ মোট ষোলোটি। তারপর আসে ৩৮:৫৩, মাত্র পাঁচ শব্দে: হাযা মা তূআদূনা লিয়াওমিল হিসাব। এ-ই তা, হিসাবের দিনের জন্য তোমাদের যার প্রতিশ্রুতি দেওয়া হচ্ছে।"
          },
          {
            "en": "What changes in those five words is the person. Verse 49 speaks of the mindful from outside: for them there is a good return. Verse 53 says you. Al-Jalalayn, read on quranx for this verse, names the move: a shift in the address from the third person to the second. A description that was a report about others becomes a sentence spoken to someone. As-Sa'di and al-Muyassar both write the addressee into their gloss as a direct call, ayyuha l-muttaqun, O you who are mindful of Allah.",
            "bn": "এই পাঁচ শব্দে বদলে যায় কাকে বলা হচ্ছে। ৪৯ নম্বর আয়াত মুত্তাকীদের কথা বলে বাইরে থেকে: তাদের জন্য আছে উত্তম ফেরার জায়গা। ৫৩ নম্বর আয়াত বলে, তোমরা। quranx-এ পড়া জালালাইন এ আয়াতে মোড়টার নামও বলে দেন: সম্বোধন 'তারা' থেকে সরে এসেছে 'তোমরা'-তে। অন্যদের নিয়ে দেওয়া খবর তখন হয়ে যায় কারও মুখোমুখি বলা কথা। সা'দী আর মুয়াসসার দুজনেই ব্যাখ্যার ভেতরে শ্রোতাকে সরাসরি ডেকে নেন: আইয়্যুহাল মুত্তাকূন, হে আল্লাহভীরুরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Description, Bliss, Recompense, Honour",
          "bn": "বিবরণ, নিয়ামত, প্রতিদান, সম্মান"
        },
        "p": [
          {
            "en": "The verse opens with hadha, this, and the commentators name what it points at in different words. Ibn Kathir: this, which We have mentioned of the description of the Garden that He promised His mindful servants, to which they come after they are raised and stand up from their graves and are kept safe from the Fire. Al-Muyassar: this bliss, al-na'im. Al-Qurtubi: this recompense, al-jaza', that you were promised. As-Sa'di keeps the verse's own words and adds only the reason: a recompense for your righteous deeds.",
            "bn": "আয়াত শুরু হয় হাযা দিয়ে, অর্থাৎ এটা। এই 'এটা' কিসের দিকে ইশারা, তাফসীরকারেরা ভিন্ন ভিন্ন শব্দে বলেন। ইবন কাসীরের ভাষায়: জান্নাতের যে বিবরণ আমরা দিলাম, যার প্রতিশ্রুতি তিনি মুত্তাকী বান্দাদের দিয়েছেন। কবর থেকে উঠে দাঁড়ানোর পর আর জাহান্নাম থেকে রেহাই পাওয়ার পর তারা সেখানে পৌঁছাবে। মুয়াসসার বলেন: এই নিয়ামত। কুরতুবী বলেন: এই প্রতিদান, যার ওয়াদা তোমাদের দেওয়া হয়েছিল। সা'দী আয়াতের শব্দগুলো রেখে শুধু কারণটা যোগ করেন: তোমাদের নেক আমলের প্রতিদান।"
          },
          {
            "en": "At-Tabari words it as a promise already running: this is what Allah promises you in this world, you who believe in Him, of the honour, al-karama, for whoever of you He admits to the Garden in the Hereafter. Laid side by side, the four words do different work. Description points back at the picture in 38:50 to 38:52. Bliss names how it is lived. Recompense ties it to deeds, and honour to the One who gives it. None of the commentators consulted here argues against another here; each picks up a different side of one word.",
            "bn": "তাবারী কথাটা বলেন চলমান এক প্রতিশ্রুতি হিসেবে: হে আল্লাহর প্রতি ঈমানদারেরা, তোমাদের মধ্যে যাকে তিনি আখিরাতে জান্নাতে প্রবেশ করাবেন, তার জন্য যে সম্মানের ওয়াদা তিনি দুনিয়াতেই তোমাদের দিচ্ছেন, এ-ই সেই সম্মান। তাবারীর শব্দ আল-কারামা। চারটি শব্দ পাশাপাশি রাখলে প্রত্যেকটির কাজ আলাদা দেখা যায়। বিবরণ ফিরে তাকায় ৩৮:৫০ থেকে ৩৮:৫২ আয়াতের ছবির দিকে। নিয়ামত বলে সেখানকার জীবন কেমন। প্রতিদান তাকে বাঁধে আমলের সঙ্গে, আর সম্মান বাঁধে দাতার সঙ্গে। এখানে কোনো তাফসীরকার অন্যের বিরোধিতা করেন না। একই শব্দের ভিন্ন ভিন্ন দিক তুলে ধরেন মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken There, or Told Here",
          "bn": "ওখানে বলা, নাকি এখানে জানানো"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse doubts where the Garden itself lies. Ibn Kathir places the arrival after the resurrection and the rescue from the Fire, at-Tabari places the entry in the Hereafter, and al-Muyassar names the Day as the Day of Resurrection. The real difference among them is narrower and more interesting: at what moment the sentence is spoken. Is it said to people already inside the Garden, or to people still in this world who have only heard it described?",
            "bn": "এ আয়াতের জন্য যত তাফসীর পড়া হয়েছে, তার কোনোটিই জান্নাত কোথায়, তা নিয়ে সন্দেহ তোলে না। ইবন কাসীর সেখানে পৌঁছানোকে রাখেন পুনরুত্থান আর জাহান্নাম থেকে মুক্তির পরে। তাবারী প্রবেশের সময় বলেন আখিরাত। মুয়াসসার দিনটির নাম বলেন কিয়ামতের দিন। তাঁদের আসল পার্থক্য আরও সূক্ষ্ম, আর বেশি ভাবনার খোরাক দেয়: কথাটা বলা হচ্ছে কোন মুহূর্তে? যারা জান্নাতে ঢুকে গেছে তাদের বলা হচ্ছে, নাকি যারা এখনো দুনিয়ায়, শুধু বর্ণনা শুনেছে, তাদের?"
          },
          {
            "en": "Tanwir al-Miqbas, the commentary attributed to Ibn Abbas and read on quranx, opens its gloss with Allah will say to them: you were promised this in the life of the world, for the Day of Reckoning. On that reading the verse is spoken in the Garden, to people looking at what was described. Al-Baghawi, explaining the common reading, glosses it as an instruction: say to the believers, this is what you are promised. On his gloss the sentence is something to be told to believers. Both are kept here, with neither preferred.",
            "bn": "তানবীরুল মিকবাস তাফসীরটি ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত, আর এটিও পড়া হয়েছে quranx-এ। এর ব্যাখ্যার শুরুটা এমন: আল্লাহ তাদের বলবেন, দুনিয়ার জীবনে হিসাবের দিনের জন্য তোমাদের এরই প্রতিশ্রুতি দেওয়া হয়েছিল। এ পাঠে আয়াতটি বলা হচ্ছে জান্নাতের ভেতরে, তাদের উদ্দেশে, যারা বর্ণিত জিনিসগুলো চোখের সামনে দেখছে। বাগাভী প্রচলিত কিরাআতের ব্যাখ্যায় একে নির্দেশ হিসেবে পড়েন: মুমিনদের বলুন, এ-ই তোমাদের প্রতিশ্রুতি। তাঁর ব্যাখ্যায় কথাটা মুমিনদের জানিয়ে দেওয়ার বিষয়। দুটি পাঠই এখানে রাখা হলো, কোনোটিকে প্রাধান্য না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as They, Read as You",
          "bn": "এক পাঠে তারা, অন্য পাঠে তোমরা"
        },
        "p": [
          {
            "en": "The shift to you is itself a matter of reading. Al-Qurtubi reports that the general reading is with ta, tu'aduna, you are promised, addressed to the believers. Ibn Kathir the reciter, Ibn Muhaysin, Abu Amr and Ya'qub read it with ya, yu'aduna, they are promised, as a report. He adds that this was the reading of as-Sulami and the choice of Abu Ubayd and Abu Hatim, because 38:49, for the mindful there is a good return, is itself a report, and the ya reading keeps the same voice.",
            "bn": "'তোমরা'-র দিকে এই মোড় নিজেই কিরাআতের প্রশ্ন। কুরতুবী জানান, সাধারণ কিরাআত তা দিয়ে: তূআদূনা, তোমাদের প্রতিশ্রুতি দেওয়া হচ্ছে। এতে মুমিনদের সরাসরি সম্বোধন করা হয়। কারী ইবন কাসীর, ইবন মুহাইসিন, আবু আমর ও ইয়াকুব পড়েছেন ইয়া দিয়ে: ইউআদূনা, তাদের প্রতিশ্রুতি দেওয়া হচ্ছে। এটা খবর দেওয়ার ভঙ্গি। কুরতুবী আরও বলেন, এটা ছিল সুলামীর কিরাআত, আর আবু উবাইদ ও আবু হাতিম এটাই বেছে নিয়েছেন। কারণ ৩৮:৪৯ আয়াতও (মুত্তাকীদের জন্য আছে উত্তম ফেরার জায়গা) খবর দেওয়ার ভঙ্গিতে বলা, আর ইয়া-র পাঠ সেই একই সুর ধরে রাখে।"
          },
          {
            "en": "Al-Baghawi gives a narrower list. Ibn Kathir reads ya here and also in Surah Qaf; Abu Amr agrees with him here only; the rest read ta in both places. The Qaf verse is 50:32, hadha ma tu'aduna li-kulli awwabin hafiz: this is what you are promised, for everyone who often turns back and is watchful. The same three opening words appear there, even the same li-, for; what follows it differs. In Qaf the promise is for a kind of person; in Sad it is for a Day. Read together, they name who and when.",
            "bn": "বাগাভীর তালিকা ছোট। ইবন কাসীর এখানে ইয়া দিয়ে পড়েন, সূরা কাফেও তাই। আবু আমর তাঁর সঙ্গে একমত শুধু এখানে। বাকিরা দুই জায়গাতেই পড়েন তা দিয়ে। সূরা কাফের সেই আয়াত ৫০:৩২: হাযা মা তূআদূনা লিকুল্লি আওয়াবিন হাফীজ। এ-ই তোমাদের প্রতিশ্রুতি, প্রত্যেক এমন লোকের জন্য, যে বারবার ফিরে আসে আর সজাগ থাকে। শুরুর তিনটি শব্দ হুবহু এক, এমনকি 'জন্য' অর্থের লি-ও এক। তার পরের অংশটুকু আলাদা। কাফে প্রতিশ্রুতি এক ধরনের মানুষের জন্য, সাদে একটি দিনের জন্য। দুটো মিলিয়ে পড়লে জানা যায় কার জন্য, আর কখন।"
          }
        ]
      },
      {
        "h": {
          "en": "On the Day, or Toward It",
          "bn": "সেই দিনে, নাকি সেই দিনের দিকে"
        },
        "p": [
          {
            "en": "The last two words, li-yawmi l-hisab, carry a small particle that the commentators explain in two ways. Al-Qurtubi and al-Baghawi both gloss it as fi yawmi l-hisab, on the Day of Reckoning: the promise is received on that Day. Al-Qurtubi supports the sense with a line of the poet al-A'sha in which li-zamani s-su' means in an evil time. On this gloss the li- marks a time, and the verse says when the promised thing will be handed over.",
            "bn": "শেষ দুটি শব্দ, লিয়াওমিল হিসাব। এর শুরুতে ছোট্ট একটা 'লি', আর তাফসীরকারেরা তা দুইভাবে বোঝান। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন ফী ইয়াওমিল হিসাব, অর্থাৎ হিসাবের দিনে। প্রতিশ্রুত জিনিস হাতে আসবে সেই দিনেই। কুরতুবী এ অর্থের পক্ষে কবি আ'শার একটি পঙক্তি আনেন, যেখানে লিযামানিস সূ মানে দুঃসময়ে। এ ব্যাখ্যায় 'লি' সময় বোঝায়। আয়াতটি তখন জানায়, প্রতিশ্রুত জিনিসটি কখন তুলে দেওয়া হবে।"
          },
          {
            "en": "At-Tabari, through as-Suddi, records a different emphasis: it is in this world, for the Day of Resurrection. Here the li- looks forward. The promise is made now and is aimed at that Day, the way a sum is set aside for a known date. Tanwir al-Miqbas joins the two halves: promised in the life of the world, for the Day of Reckoning, on the Day of Judgement. The texts consulted here do not argue the point against each other, but they put the weight in different places, and both are kept.",
            "bn": "তাবারী সুদ্দীর সূত্রে ভিন্ন এক ঝোঁক তুলে আনেন: এটা দুনিয়াতে, কিয়ামতের দিনের জন্য। এখানে 'লি' সামনের দিকে তাকায়। প্রতিশ্রুতি দেওয়া হচ্ছে এখনই, আর তার লক্ষ্য সেই দিন। নির্দিষ্ট তারিখের জন্য যেমন কেউ টাকা আলাদা করে রাখে। তানবীরুল মিকবাস দুটি দিক একসঙ্গে জোড়ে: দুনিয়ার জীবনে প্রতিশ্রুতি, হিসাবের দিনের জন্য, অর্থাৎ বিচারের দিনে। পড়া তাফসীরগুলো এ নিয়ে একে অন্যের সঙ্গে তর্ক করে না। তবে জোর দেয় ভিন্ন জায়গায়, আর দুটি ঝোঁকই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Called by Its Accounting",
          "bn": "হিসাবের নামে যে দিনের পরিচয়"
        },
        "p": [
          {
            "en": "Al-Muyassar and as-Suddi both call it the Day of Resurrection, yet the verse itself calls it yawm al-hisab, the Day of Reckoning, and that choice of name shapes the promise. The Garden of 38:50 to 38:52 is not set out as a prize that falls to whoever happens to be near it. Ibn Kathir has the mindful reach it only after being raised from their graves and kept safe from the Fire. Between this world and the open doors stands an account, and the verse names the Day by that account.",
            "bn": "মুয়াসসার ও সুদ্দী দুজনেই দিনটিকে বলেন কিয়ামতের দিন। কিন্তু আয়াত নিজে তার নাম দেয় ইয়াওমুল হিসাব, হিসাবের দিন, আর এই নামটাই প্রতিশ্রুতির চেহারা ঠিক করে দেয়। ৩৮:৫০ থেকে ৩৮:৫২ আয়াতের জান্নাত এমন কোনো পুরস্কার নয়, যা কাছে থাকলেই কারও ভাগে পড়ে যায়। ইবন কাসীরের বর্ণনায় মুত্তাকীরা সেখানে পৌঁছায় কবর থেকে উঠে আর জাহান্নাম থেকে রেহাই পেয়ে, তার পরে। দুনিয়া আর খোলা দরজার মাঝে দাঁড়িয়ে আছে একটা হিসাব, আর আয়াত দিনটির নাম রেখেছে সেই হিসাব দিয়েই।"
          },
          {
            "en": "As-Sa'di says outright what the name implies: this is a recompense for your righteous deeds. Al-Qurtubi's word, al-jaza', says the same from the other side. A promise tied to a reckoning works differently from a promise tied to a date alone. It invites the one who hears it to look at the account while it can still be written in. Whichever moment the sentence is set in, the reader meets it now, in the recited text, while the account is still open.",
            "bn": "নামের ভেতরে যা লুকিয়ে আছে, সা'দী তা খোলাখুলি বলেন: এটা তোমাদের নেক আমলের প্রতিদান। কুরতুবীর শব্দ আল-জাযা, অর্থাৎ প্রতিদান, অন্য দিক থেকে একই কথা বলে। শুধু তারিখের সঙ্গে বাঁধা প্রতিশ্রুতি আর হিসাবের সঙ্গে বাঁধা প্রতিশ্রুতি এক রকম কাজ করে না। দ্বিতীয়টি শ্রোতাকে ডাকে নিজের খাতার দিকে তাকাতে, যতক্ষণ সেখানে কিছু লেখার সুযোগ আছে। কথাটা যে মুহূর্তেই বলা হোক, পাঠক তা শুনছেন এখন, তিলাওয়াতের ভেতরে, যখন খাতা এখনো খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Gates, Couches and Companions",
          "bn": "দরজা, আসন আর সঙ্গিনী"
        },
        "p": [
          {
            "en": "Since hadha gathers up the picture before it, the commentaries on that group of verses belong here. Ibn Kathir, in the abridged English on 38:49 to 38:54, says the gates open for them when they come; reclining, it was said, means sitting cross-legged on chairs beneath canopies; and whatever fruit they ask for they find, prepared as they wanted it. Maududi, in Tafhim al-Qur'an on the same verses, gives three senses for the opened doors: free movement throughout, gates that open of themselves at the wish to enter, and keepers who open them on sight.",
            "bn": "হাযা যেহেতু আগের ছবিটা গুটিয়ে আনে, সেই আয়াতগুলোর তাফসীরও এখানে প্রাসঙ্গিক। ৩৮:৪৯ থেকে ৩৮:৫৪ আয়াত নিয়ে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, তারা পৌঁছালেই দরজাগুলো তাদের জন্য খুলে যাবে। কারও কারও মতে হেলান দিয়ে বসা মানে শামিয়ানার নিচে কুরসিতে আসনপিঁড়ি হয়ে বসা। আর যে ফল তারা চাইবে, তা-ই পাবে, ঠিক যেমনটি চেয়েছে তেমন করে তৈরি। একই আয়াতগুলোর আলোচনায় মওদূদী তাফহীমুল কুরআনে খোলা দরজার তিনটি অর্থ দেন: জান্নাতে অবাধে চলাফেরা, ঢোকার ইচ্ছা হলেই আপনা থেকে দরজা খুলে যাওয়া, আর দেখামাত্র রক্ষীদের দরজা খুলে দেওয়া।"
          },
          {
            "en": "For the third sense Maududi points to 39:73, where the mindful arrive, its gates are opened, and its keepers greet them with peace. On atrab in 38:52, of equal age, Ibn Kathir gives the reading that they are all the same age and names Ibn Abbas, Mujahid, Sa'id ibn Jubayr, Muhammad ibn Ka'b and as-Suddi for it. Maududi and Ma'arif al-Qur'an, the latter on 38:52 within its group, each allow two senses: equal in age among themselves, or equal in age to their husbands. Only the first is given by Ibn Kathir.",
            "bn": "তৃতীয় অর্থের পক্ষে মওদূদী দেখান ৩৯:৭৩ আয়াত। সেখানে মুত্তাকীরা পৌঁছালে দরজা খুলে দেওয়া হয়, আর রক্ষীরা সালাম দিয়ে তাদের স্বাগত জানায়। ৩৮:৫২ আয়াতের আতরাব (সমবয়সী) শব্দের ব্যাখ্যায় ইবন কাসীর বলেন, তারা সবাই এক বয়সের। এ মতের জন্য তিনি ইবন আব্বাস (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর, মুহাম্মাদ ইবন কা'ব ও সুদ্দীর নাম নেন। মাআরিফুল কুরআন ৩৮:৫২ আয়াতের আলোচনা করেছে তার আয়াতগুচ্ছের ভেতরে। মওদূদী ও মাআরিফুল কুরআন দুজনেই দুটি অর্থের সুযোগ রাখেন: নিজেদের মধ্যে সমবয়সী, অথবা স্বামীদের সমবয়সী। ইবন কাসীর দেন শুধু প্রথমটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Times, This",
          "bn": "ছয়বার, এটা"
        },
        "p": [
          {
            "en": "The pointer does not stop at 38:53. The next verse, 38:54, begins inna hadha: indeed, this is Our provision; it has no running out. Al-Muyassar runs the two verses together into a single sentence: this bliss is what you are promised, O mindful ones, on the Day of Resurrection; it is Our provision for you, with no ending and no break. Ibn Kathir sets 38:54 beside 16:96, 11:108, 84:25 and 13:35. The unbroken gift has its own articles on this site at 11:108 and 16:96 to 16:97, and is not repeated here.",
            "bn": "ইশারাটা ৩৮:৫৩-তে থামে না। পরের আয়াত ৩৮:৫৪ শুরু হয় ইন্না হাযা দিয়ে: নিশ্চয়ই এটা আমাদের দেওয়া রিযিক, যা কখনো ফুরায় না। মুয়াসসার দুটি আয়াতকে এক বাক্যে গেঁথে দেন। হে মুত্তাকীরা, কিয়ামতের দিন তোমাদের যার প্রতিশ্রুতি দেওয়া হচ্ছে, এ-ই সেই নিয়ামত। এটা তোমাদের জন্য আমাদের রিযিক, যার না আছে শেষ, না আছে ছেদ। ইবন কাসীর ৩৮:৫৪ আয়াতকে মিলিয়ে দেখান ১৬:৯৬, ১১:১০৮, ৮৪:২৫ ও ১৩:৩৫ আয়াতের সঙ্গে। কখনো শেষ না হওয়া দানের কথা এই সাইটে ১১:১০৮ এবং ১৬:৯৬ ও ১৬:৯৭ আয়াতের নিজস্ব প্রবন্ধে আছে, এখানে তার পুনরাবৃত্তি করা হলো না।"
          },
          {
            "en": "Then 38:55 opens with hadha once more, and turns: this, and for the transgressors there is an evil return; 38:56 names it Hell, where they burn. Counting in the Arabic of 38:49 to 38:59, the word hadha stands in six verses: 38:49, 38:53, 38:54, 38:55, 38:57 and 38:59. The same small word that held up the Garden is now held up to the Fire. These verses speak only of what they name of the transgressors in the Hereafter. They name no living person or community, and license no judgement against anyone.",
            "bn": "এরপর ৩৮:৫৫ আবারও হাযা দিয়ে শুরু হয়, আর মোড় ঘোরে: এ তো হলো। আর সীমালঙ্ঘনকারীদের জন্য আছে নিকৃষ্ট ফেরার জায়গা। ৩৮:৫৬ আয়াত তার নাম বলে জাহান্নাম, যেখানে তারা জ্বলবে। ৩৮:৪৯ থেকে ৩৮:৫৯ আয়াতের আরবি গুনলে হাযা শব্দটি পাওয়া যায় ছয়টি আয়াতে: ৩৮:৪৯, ৩৮:৫৩, ৩৮:৫৪, ৩৮:৫৫, ৩৮:৫৭ ও ৩৮:৫৯। যে ছোট্ট শব্দ জান্নাতের দিকে আঙুল তুলেছিল, সেটাই এখন আঙুল তোলে আগুনের দিকে। আখিরাতে সীমালঙ্ঘনকারীদের সম্পর্কে আয়াতগুলো যা বলে, শুধু তা-ই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম এখানে নেই, কারও বিরুদ্ধে রায় দেওয়ার অনুমতিও এ আয়াতগুলো দেয় না।"
          },
          {
            "en": "Two absences belong in this account. None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here; a narration about the Garden in general would not be a narration about this verse. And no source consulted here gives an occasion of revelation for 38:53. What the commentators do give is enough: a promise, a reading that says you or they, a particle that says on or toward, and a Day named for its accounts. Together they show a verse that says little and directs a great deal.",
            "bn": "এ আলোচনায় দুটি অনুপস্থিতির কথাও বলা দরকার। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। জান্নাত নিয়ে সাধারণ কোনো বর্ণনা এ আয়াতের বর্ণনা হয়ে যায় না। আর পড়া কোনো সূত্রে ৩৮:৫৩ আয়াত নাজিলের উপলক্ষও নেই। তাফসীরকারেরা যা দিয়েছেন, তা-ই যথেষ্ট। একটি প্রতিশ্রুতি, 'তোমরা' না 'তারা' সেই কিরাআতের প্রশ্ন, 'দিনে' না 'দিনের দিকে' সেই 'লি'-র প্রশ্ন, আর হিসাবের নামে পরিচিত একটি দিন। সব মিলিয়ে আয়াতটি বলে অল্প, কিন্তু দিক দেখায় অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding a Promise Before Its Day",
          "bn": "দিন আসার আগে প্রতিশ্রুতি হাতে"
        },
        "p": [
          {
            "en": "A promise known in advance changes how the waiting is spent. At-Tabari's gloss puts the promise in this world and its keeping in the next, and the believer lives in the space between. The verse gives that space a shape. Its object is a Garden already described down to the fruit and the couches, so the hope has something to hold. Its date is a Day of Reckoning, so the hope cannot sit idle. Longing that never reaches the account has misread the name of the Day.",
            "bn": "আগে থেকে জানা প্রতিশ্রুতি অপেক্ষার ধরন বদলে দেয়। তাবারীর ব্যাখ্যায় প্রতিশ্রুতি দেওয়া হয় দুনিয়াতে, আর তা পূরণ হয় আখিরাতে। মুমিন বাঁচে এই দুইয়ের মাঝখানে। আয়াত সেই মাঝখানটাকে একটা চেহারা দেয়। প্রতিশ্রুত জিনিসটির বর্ণনা ফল আর আসন পর্যন্ত দেওয়া আছে, তাই আশার ধরার মতো কিছু আছে। আর তারিখটা হিসাবের দিন, তাই আশা হাত গুটিয়ে বসে থাকতে পারে না। যে আকাঙ্ক্ষা কখনো নিজের হিসাবের খাতা পর্যন্ত পৌঁছায় না, সে দিনটির নামই ভুল পড়েছে।"
          },
          {
            "en": "In practice that means reading the Garden verses slowly enough to hear the you in them, and then asking what is in the account today. It means treating each righteous deed as as-Sa'di frames the promise, a thing that will be recompensed, and each wrong as something that will be asked about. It means letting 50:32 finish the thought, since the same promise there is for everyone who often turns back. The Day is fixed. What the reader brings to it is still being written.",
            "bn": "বাস্তবে এর মানে, জান্নাতের আয়াতগুলো এমন ধীরে পড়া, যাতে তার ভেতরের 'তোমরা' কানে আসে। তারপর নিজেকে জিজ্ঞেস করা, আজ আমার খাতায় কী আছে। সা'দী প্রতিশ্রুতিকে যেভাবে দেখেন, প্রতিটি নেক আমলকে সেভাবে দেখা, এমন কিছু হিসেবে যার প্রতিদান মিলবে। আর প্রতিটি অন্যায়কে দেখা এমন কিছু হিসেবে, যার জবাব দিতে হবে। ৫০:৩২ আয়াতকে কথাটা শেষ করতে দেওয়া, কারণ সেখানে একই প্রতিশ্রুতি প্রত্যেক এমন মানুষের জন্য, যে বারবার ফিরে আসে। দিনটি ঠিক হয়ে আছে। পাঠক সেদিন কী নিয়ে যাবেন, তা এখনো লেখা হচ্ছে।"
          }
        ]
      }
    ]
  },
  "38:57": {
    "sections": [
      {
        "h": {
          "en": "Two Drinks After the Resting Place",
          "bn": "নিকৃষ্ট বিছানার পর দুই পানীয়"
        },
        "p": [
          {
            "en": "Hadha fal-yadhuquhu hamimun wa ghassaq: this, so let them taste it, boiling water and ghassaq. The verse has four Arabic words. It comes straight after 38:55 and 38:56, which turn from the Garden to the transgressors, at-taghin, and name their place of return: Hell, where they burn, and a wretched resting place it is. Then 38:58 adds other things of its kind, in pairs. Those three verses are context here; this article stays with the four words, the two drinks they name and what the commentators say each one is.",
            "bn": "হাযা ফালইয়াযূকূহু হামীমুন ওয়া গাসসাক: এই, তাহলে তারা এর স্বাদ নিক, ফুটন্ত পানি আর গাসসাক। আয়াতে আরবি শব্দ মাত্র চারটি। এর ঠিক আগে ৩৮:৫৫ ও ৩৮:৫৬ আয়াত জান্নাত থেকে মুখ ফিরিয়েছে সীমালঙ্ঘনকারীদের দিকে, যাদের বলা হয়েছে আত-তাগীন। সেখানে তাদের ফেরার জায়গার নামও এসেছে: জাহান্নাম, যেখানে তারা জ্বলবে, আর কত নিকৃষ্ট সেই বিছানা! পরে ৩৮:৫৮ আয়াত যোগ করে একই ধরনের আরও নানা জিনিস, জোড়ায় জোড়ায়। এই তিনটি আয়াত এখানে শুধু প্রেক্ষাপট। এ লেখা থাকবে চারটি শব্দ নিয়েই: কোন দুই পানীয়ের নাম তারা নেয়, আর মুফাসসিরগণ সেগুলোকে কী বলে ব্যাখ্যা করেন।"
          },
          {
            "en": "What does this point to? As-Sa'di says it points to that resting place: this severe punishment, with its disgrace, exposure and exemplary penalty. Al-Baghawi and al-Muyassar both say simply: this punishment. The same pointer runs through the surrounding verses, first holding up the Garden and then the Fire; the article on 38:53 counts it and is not repeated here. What matters for this verse is that the word gathers up what 38:56 has just named and sets it before the listener, before the two drinks are given their names.",
            "bn": "এই বলতে কীসের দিকে ইশারা? সা'দী বলেন, সেই বিছানার দিকেই। অর্থাৎ এই কঠিন শাস্তি, সঙ্গে লাঞ্ছনা, অপমান আর দৃষ্টান্তমূলক সাজা। বাগাভী ও মুয়াসসার দুজনেই সংক্ষেপে বলেন: এই শাস্তি। একই ইশারা আশপাশের আয়াতগুলোতে বারবার আসে, প্রথমে জান্নাতকে দেখিয়ে, পরে জাহান্নামকে। ৩৮:৫৩ আয়াতের লেখায় সেই গণনা আছে, এখানে আর দোহরানো হলো না। এই আয়াতের বেলায় আসল কথা হলো, ৩৮:৫৬ আয়াত এইমাত্র যার নাম নিয়েছে, শব্দটি তা গুছিয়ে শ্রোতার সামনে রাখে। তারপরই আসে দুই পানীয়ের নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Pauses",
          "bn": "বাক্য কোথায় থামে"
        },
        "p": [
          {
            "en": "The order of the words has drawn the grammarians. At-Tabari reads the sense as: this is hamim and ghassaq, so let them taste it. The command, he says, is placed early while its meaning comes last. He allows a second reading too: this, so let them taste it, is complete, and then a fresh sentence begins, hamim and ghassaq, meaning of it is hamim and of it is ghassaq. Al-Baghawi reports the first reading from al-Farra'. Al-Qurtubi reports the second, of it this and of it that, as al-Farra''s view.",
            "bn": "শব্দগুলোর বিন্যাস ব্যাকরণবিদদের নজর কেড়েছে। তাবারী অর্থটা পড়েন এভাবে: এই হলো হামীম আর গাসসাক, কাজেই তারা এর স্বাদ নিক। তাঁর মতে আদেশটা আগে বসেছে, অথচ অর্থের দিক থেকে তার জায়গা শেষে। দ্বিতীয় এক পাঠও তিনি মেনে নেন। সেখানে \"এই, তাহলে তারা এর স্বাদ নিক\" নিজেই পূর্ণ বাক্য। তারপর নতুন করে শুরু: হামীম আর গাসসাক, মানে এর কিছু হামীম, কিছু গাসসাক। বাগাভী প্রথম পাঠটি আনেন ফাররার নামে। আর কুরতুবী দ্বিতীয়টিকে, অর্থাৎ এর কিছু এটা কিছু ওটা, ফাররার মত হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi sets out the options. This can stand as the subject with let them taste it as its predicate, the fa entering because of the alerting force in this; then the reader pauses at fal-yadhuquhu and reads hamim as this is hamim. An-Nahhas, he reports, allows the matter is this. Or this can be the object of an unstated verb that the command explains, as in the phrase Zayd, strike him. Al-Qurtubi calls that reading preferable, again with the pause after the command and hamim and ghassaq read as the matter is hamim and ghassaq.",
            "bn": "কুরতুবী সম্ভাবনাগুলো সাজিয়ে দেখান। এই শব্দটি উদ্দেশ্য হতে পারে, আর \"তারা এর স্বাদ নিক\" তার বিধেয়। ফা অক্ষরটি এসেছে এই শব্দের ভেতরের সতর্ক করার সুরের কারণে। তখন ফালইয়াযূকূহু-তে থেমে হামীম পড়তে হয় \"এ হলো হামীম\" অর্থে। কুরতুবী জানান, নাহহাস \"ব্যাপারটা এই\" অর্থও অনুমোদন করেন। আবার এই শব্দটি উহ্য এক ক্রিয়ার কর্মও হতে পারে, যার ব্যাখ্যা দেয় পরের আদেশটি। যেমন বলা হয়, যায়দকে, মারো তাকে। কুরতুবীর মতে এই পাঠই উত্তম। এখানেও আদেশের পরে থামতে হয়, আর হামীম ও গাসসাকের অর্থ দাঁড়ায়: ব্যাপারটা হলো হামীম আর গাসসাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Water at the End of Heat",
          "bn": "উত্তাপের শেষ সীমার পানি"
        },
        "p": [
          {
            "en": "The first drink raises little dispute. Ibn Kathir defines hamim as the hot thing whose heat has reached its end. At-Tabari says it has been boiled until its heat reached its end, and gives the same gloss from as-Suddi. Al-Baghawi calls it hot water whose heat has reached its end. As-Sa'di says it is hot water whose heat has grown intense, which they drink and which cuts through their bowels; the Qur'an itself says of those given boiling water to drink, in 47:15, that it tears their bowels apart.",
            "bn": "প্রথম পানীয় নিয়ে মতভেদ সামান্য। ইবন কাসীর হামীমের সংজ্ঞা দেন: এমন গরম জিনিস, যার তাপ শেষ সীমায় পৌঁছে গেছে। তাবারী বলেন, একে ফোটানো হয়েছে যতক্ষণ না তাপ চূড়ান্তে পৌঁছায়, আর সুদ্দী থেকেও একই ব্যাখ্যা আনেন। বাগাভীর ভাষায়, এ এমন গরম পানি, যার তাপ শেষ সীমা ছুঁয়েছে। সা'দী বলেন, এ গরম পানি, যার তাপ তীব্র হয়ে উঠেছে। তারা তা পান করবে, আর তা তাদের নাড়িভুঁড়ি কেটে দেবে। কুরআন নিজেও ৪৭:১৫ আয়াতে ফুটন্ত পানি পান করানো লোকদের কথা বলে: তা তাদের নাড়িভুঁড়ি ছিন্নভিন্ন করে দেবে।"
          },
          {
            "en": "One early voice reads hamim differently. Ibn Zayd, in at-Tabari and again in al-Qurtubi, says the hamim is the tears of their own eyes, gathered in pools of the Fire and given to them to drink. The other commentators keep to boiling water. The two readings do not exclude each other, but the commentaries do not reconcile them either, and this article leaves them side by side. The pair hamim and ghassaq appears once more in the Qur'an, in 78:25, after 78:24 says they will taste there neither coolness nor drink.",
            "bn": "প্রথম যুগের একজন হামীমকে অন্যভাবে পড়েন। তাবারীতে এবং আবার কুরতুবীতে ইবন যাইদের কথা আছে: হামীম হলো তাদের নিজেদের চোখের পানি, জাহান্নামের হাউজে জমা করে তাদেরই পান করানো হবে। অন্য মুফাসসিরগণ ফুটন্ত পানির অর্থেই থাকেন। দুটি ব্যাখ্যা একে অপরকে বাতিল করে না। তবে তাফসীরগুলো এদের মিলিয়েও দেয়নি, তাই এ লেখা দুটিকে পাশাপাশি রেখে দিল। হামীম আর গাসসাকের এই জোড়া কুরআনে আরেকবার এসেছে, ৭৮:২৫ আয়াতে। তার আগে ৭৮:২৪ আয়াত বলে, সেখানে তারা কোনো শীতলতা বা পানীয়ের স্বাদ পাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghassaq or Ghasaq",
          "bn": "গাসসাক, নাকি গাসাক"
        },
        "p": [
          {
            "en": "The second word is recited two ways. Al-Baghawi says Hamza, al-Kisa'i and Hafs read ghassaq with a doubled s, and the others read it light, ghasaq. Al-Qurtubi gives the light reading to the people of Madina, Basra and some of Kufa, and the doubled reading to Yahya ibn Waththab, al-A'mash, Hamza and al-Kisa'i. At-Tabari assigns the light reading to most reciters of the Hijaz and Basra, some Kufans and Sham, who took it as a coined noun, and the doubled reading to most Kufans, who took it from ghasaqa, to flow.",
            "bn": "দ্বিতীয় শব্দটির দুই রকম কিরাআত আছে। বাগাভী বলেন, হামযা, কিসাঈ ও হাফস পড়েন গাসসাক, অর্থাৎ স-কে দ্বিত্ব করে। বাকিরা পড়েন হালকা করে: গাসাক। কুরতুবীর বর্ণনায় হালকা পাঠ মদিনা, বসরা ও কুফার কিছু লোকের। আর দ্বিত্বের পাঠ ইয়াহইয়া ইবন ওয়াসসাব, আ'মাশ, হামযা ও কিসাঈর। তাবারী হালকা পাঠটি দেন হিজায ও বসরার অধিকাংশ কারী, কুফার কিছু কারী এবং শামের কারীদের নামে, যাঁরা একে স্বতন্ত্র নাম হিসেবে নিয়েছেন। দ্বিত্বের পাঠ তাঁর মতে কুফার অধিকাংশ কারীর, যাঁরা একে নিয়েছেন গাসাকা ধাতু থেকে, যার মানে গড়িয়ে পড়া।"
          },
          {
            "en": "Does the spelling change the sense? Al-Qurtubi reports al-Akhfash: two dialect forms with one meaning. Others, he says, separate them: the light form is a noun like 'adhab, and the doubled form is an intensive, like darrab, one who strikes much. At-Tabari judges both to be readings of learned reciters, so whoever recites either is right, though he finds the doubled form more complete because it is the one known in speech. Al-Qurtubi notes that if the word means what flows, the doubled form is the one to choose, on the pattern of sayyal, much-flowing.",
            "bn": "বানান বদলালে কি অর্থ বদলায়? কুরতুবী আখফাশের মত আনেন: এ দুটি একই অর্থের দুই আঞ্চলিক রূপ। আবার কেউ কেউ, তিনি বলেন, দুটিকে আলাদা করেন। তাঁদের মতে হালকা রূপটি আযাবের মতো একটি নাম, আর দ্বিত্বের রূপটি আধিক্য বোঝায়, যেমন দাররাব মানে যে খুব মারে। তাবারীর রায়, দুটিই বিজ্ঞ কারীদের পাঠ, তাই যে-কোনোটি পড়লেই পাঠক সঠিক। তবু তাঁর কাছে দ্বিত্বের রূপটি বেশি পূর্ণ, কারণ কথাবার্তায় এটাই প্রচলিত। কুরতুবী বলেন, শব্দটির অর্থ যদি হয় যা গড়িয়ে পড়ে, তবে দ্বিত্বের রূপই বেশি মানানসই, সাইয়াল শব্দের ধাঁচে, যার মানে প্রচুর প্রবাহিত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Flows From the Dwellers",
          "bn": "অধিবাসীদের দেহ থেকে যা ঝরে"
        },
        "p": [
          {
            "en": "The meaning at-Tabari lists first is the discharge of the people of the Fire. At-Tabari opens his list with it: what flows from their skins, of pus and blood. From Qatada he reports: we used to be told that ghassaq is what flows from between his skin and his flesh. Ibrahim says it is what flows from their bodies and falls from their skins, and Ibn Zayd that it is the pus gathered from their skins in pools, given to them to drink. As-Suddi, in at-Tabari and al-Qurtubi, makes it the tears flowing from their eyes, drunk with the hamim.",
            "bn": "তাবারী প্রথমে যে অর্থটি আনেন তা হলো জাহান্নামবাসীদের দেহ থেকে ঝরা তরল। তাবারী তাঁর তালিকা এ দিয়েই শুরু করেন: তাদের চামড়া থেকে যে পুঁজ আর রক্ত গড়িয়ে পড়ে। কাতাদা থেকে তিনি বর্ণনা করেন: আমাদের বলা হতো, গাসসাক হলো চামড়া আর মাংসের ফাঁক থেকে যা ঝরে। ইবরাহীমের মতে, তাদের দেহ থেকে যা গড়িয়ে পড়ে আর চামড়া থেকে যা খসে যায়, তা-ই গাসসাক। ইবন যাইদ বলেন, তাদের চামড়া থেকে বেরোনো পুঁজ হাউজে জমা করে তাদেরই পান করানো হবে। তাবারী ও কুরতুবী সুদ্দীর মত আনেন: চোখ থেকে ঝরা অশ্রু, যা হামীমের সঙ্গে পান করানো হবে।"
          },
          {
            "en": "Two more voices belong to this meaning. At-Tabari narrates from 'Abd Allah ibn 'Amr (RA) that he asked what ghassaq is and answered: thick pus; were a drop of it poured out in the west, the people of the east would be filled with its stench. Al-Qurtubi carries the same, and adds Muhammad ibn Ka'b: it is what is wrung from the people of the Fire. Al-Muyassar keeps this sense alone, discharge flowing from their bodies, and as-Sa'di calls it the most loathsome of drinks, of pus and discharge, bitter to taste and foul in smell.",
            "bn": "এই অর্থের পক্ষে আরও দুটি মত আছে। তাবারী আবদুল্লাহ ইবন আমর (রাঃ) থেকে আনেন: তিনি জিজ্ঞেস করলেন, গাসসাক কী? তারপর নিজেই জবাব দিলেন, ঘন পুঁজ। তার এক ফোঁটা পশ্চিমে ঢেলে দিলে পূর্বের মানুষ দুর্গন্ধে অতিষ্ঠ হয়ে যেত। কুরতুবীও একই কথা আনেন, সঙ্গে মুহাম্মাদ ইবন কা'বের মত: জাহান্নামবাসীদের দেহ নিংড়ে যা বেরোয়। মুয়াসসার কেবল এই অর্থটিই রাখে: তাদের দেহ থেকে গড়িয়ে পড়া পুঁজ। আর সা'দী একে বলেন সবচেয়ে ঘৃণ্য পানীয়, পুঁজ আর ক্ষরণে তৈরি, স্বাদে তিক্ত, গন্ধে জঘন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Cold Past Bearing, and Stench",
          "bn": "অসহ্য শীত, আর দুর্গন্ধ"
        },
        "p": [
          {
            "en": "A second meaning runs the other way. Al-Baghawi reports Ibn Abbas (RA): it is the zamharir, the bitter cold, which burns them with its cold as the Fire burns them with its heat; al-Qurtubi's text of the same report has it frighten them with its cold. Mujahid and Muqatil, in both, say it is cold that has reached its limit, al-Qurtubi adding snow. At-Tabari reports Mujahid: a cold that cannot be borne. Ibn Kathir takes this side outright: ghassaq is the opposite of hamim, the cold that cannot be endured for the severity of its painful chill.",
            "bn": "দ্বিতীয় অর্থ চলে উল্টো দিকে। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এ হলো যামহারীর, তীব্র ঠান্ডা, যা তার শীতলতা দিয়ে তাদের পোড়াবে, যেমন আগুন পোড়ায় তার তাপ দিয়ে। কুরতুবীর পাঠে একই বর্ণনায় আছে, শীত দিয়ে তা তাদের ভয় দেখাবে। দুজনের কাছেই মুজাহিদ ও মুকাতিলের মত: এমন ঠান্ডা, যা চরমে পৌঁছেছে। কুরতুবী এর সঙ্গে বরফের কথা যোগ করেন। তাবারী মুজাহিদ থেকে আনেন: এমন শীত, যা সহ্য করা যায় না। ইবন কাসীর সরাসরি এই পক্ষ নেন। তাঁর কথায়, গাসসাক হামীমের বিপরীত, এমন ঠান্ডা যার যন্ত্রণাদায়ক তীব্রতা সহ্য করা যায় না।"
          },
          {
            "en": "A third meaning is smell. Ad-Dahhak, in at-Tabari, says it is said to be the coldest cold, while others say it is the most rank of stenches. At-Tabari also reports 'Abd Allah ibn Buraydah: ghassaq is the stinking, and it is a Tukhari word; al-Baghawi has it was said: the stinking, in the tongue of the Turks. Ka'b, in at-Tabari and al-Qurtubi, calls ghassaq a spring in Hell into which flows the venom of every venomous creature, snake or scorpion. And al-Qurtubi notes, as it was said, a derivation from darkness: ghasaq is the first darkness of night, the word of 17:78.",
            "bn": "তৃতীয় অর্থ গন্ধের। তাবারীতে দাহহাক বলেন, বলা হয় এ হলো সবচেয়ে কঠিন ঠান্ডা, আবার কেউ বলেন, না, এ হলো সবচেয়ে উৎকট দুর্গন্ধ। তাবারী আবদুল্লাহ ইবন বুরায়দার কথাও আনেন: গাসসাক মানে দুর্গন্ধময়, আর শব্দটি তুখারি ভাষার। বাগাভী 'বলা হয়' কথাটি জুড়ে লেখেন: তুর্কিদের ভাষায় এর অর্থ দুর্গন্ধময়। তাবারী ও কুরতুবীতে কা'বের মত আছে: গাসসাক জাহান্নামের এক ঝরনা, যেখানে সাপ, বিচ্ছুসহ প্রতিটি বিষধর প্রাণীর বিষ এসে জমা হয়। আর কুরতুবী 'বলা হয়' বলে অন্ধকার থেকে আসা এক ব্যুৎপত্তির কথাও জানান। গাসাক হলো রাতের প্রথম আঁধার, ১৭:৭৮ আয়াতের সেই শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Sense the Scholars Weigh",
          "bn": "কোন অর্থ কে বেছে নেন"
        },
        "p": [
          {
            "en": "Here the commentators genuinely differ. At-Tabari holds the most correct view to be that ghassaq is the pus that flows from them, because that is the dominant sense of ghusuq, though he grants the other view a sound aspect. Ibn Kathir names the opposite: intense, unbearable cold. Al-Qurtubi judges Muhammad ibn Ka'b's reading closest to the language, since Arabic says ghasaqa al-jurh when a wound runs with yellow fluid; yet he also cites a line of verse where ghasiq means cold, and notes that night is called ghasiq because it is colder than day.",
            "bn": "এখানে মুফাসসিরদের মধ্যে সত্যিকারের মতভেদ আছে। তাবারীর মতে সবচেয়ে সঠিক কথা হলো, গাসসাক তাদের দেহ থেকে ঝরা পুঁজ। কারণ গুসূক শব্দের প্রধান অর্থ এটাই। তবে অন্য মতটিরও যুক্তিসংগত দিক আছে, তা তিনি মেনে নেন। ইবন কাসীর ঠিক উল্টোটা বলেন: তীব্র, অসহ্য ঠান্ডা। কুরতুবীর বিচারে মুহাম্মাদ ইবন কা'বের ব্যাখ্যাই ভাষার সবচেয়ে কাছাকাছি। ক্ষত থেকে হলদে পানি বেরোলে আরবরা বলে গাসাকাল জুরহ। আবার তিনি এক কবিতার চরণও আনেন, যেখানে গাসিক মানে ঠান্ডা। আর বলেন, রাতকে গাসিক বলা হয়, কারণ রাত দিনের চেয়ে ঠান্ডা।"
          },
          {
            "en": "Al-Qurtubi closes by allowing two derivations at once: ghassaq may flow and also be black and dark, so that the sense of flowing and the sense of darkness both hold, and Allah knows best. Ibn Kathir's choice of cold fits how he reads the next verse, 38:58, other things of its kind, in pairs: a thing and its opposite, and others he reports give intense cold beside intense heat. Al-Hasan al-Basri, whom he reports, says only: different kinds of punishment, and al-Muyassar says kinds and varieties. This article keeps the meanings side by side, as the sources do, and chooses none.",
            "bn": "শেষে কুরতুবী একসঙ্গে দুটি ব্যুৎপত্তিই মেনে নেন। গাসসাক গড়িয়েও পড়তে পারে, আবার কালো ও অন্ধকারও হতে পারে। তাতে গড়িয়ে পড়ার অর্থ আর আঁধারের অর্থ দুটিই টেকে, আর আল্লাহই ভালো জানেন। ইবন কাসীরের ঠান্ডার অর্থ বেছে নেওয়া মিলে যায় পরের আয়াত ৩৮:৫৮ নিয়ে তাঁর ব্যাখ্যার সঙ্গে। সেখানে একই ধরনের আরও নানা জিনিস জোড়ায় জোড়ায়, অর্থাৎ একটি জিনিস ও তার বিপরীত। অন্যদের যে মত তিনি আনেন, তাতে তীব্র শীতের পাশে আছে তীব্র উত্তাপ। তিনি হাসান বাসরীর যে কথা আনেন, তাতে আছে শুধু: নানা রকম শাস্তি। মুয়াসসারও বলে, নানা ধরন ও প্রকার। সূত্রগুলোর মতো এ লেখাও অর্থগুলো পাশাপাশি রাখল, কোনোটিকে বেছে নিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bucket, and a Weak Link",
          "bn": "এক বালতি, আর দুর্বল এক সূত্র"
        },
        "p": [
          {
            "en": "One narration traced to the Prophet ﷺ mentions ghassaq by name. At-Tabari gives it from Abu Sa'id al-Khudri (RA), and al-Qurtubi cites it from at-Tirmidhi. At-Tirmidhi records it (2584), in a group of three reports carried by one chain: \"If a bucket of Ghassaq were poured out in the world, the people of the world would rot.\" Of that chain at-Tirmidhi says that he knows the hadith only through Rishdin ibn Sa'd, and that Rishdin has been criticised for his memory. Al-Qurtubi adds that the report fits the first derivation, of flowing.",
            "bn": "নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনায় গাসসাকের নাম সরাসরি এসেছে। তাবারী এটি আনেন আবু সাঈদ খুদরী (রাঃ) থেকে, আর কুরতুবী উদ্ধৃত করেন তিরমিযী থেকে। তিরমিযী (২৫৮৪) এটি বর্ণনা করেছেন একই সনদের তিনটি বর্ণনার একটি হিসেবে: \"যদি গাসসাকের এক বালতি দুনিয়াতে ঢেলে দেওয়া হতো, তবে দুনিয়ার মানুষ দুর্গন্ধে পচে যেত।\" এই সনদ সম্পর্কে তিরমিযী নিজেই বলেন, রিশদীন ইবন সা'দের সূত্র ছাড়া তিনি হাদিসটি জানেন না, আর স্মৃতিশক্তির কারণে রিশদীনের সমালোচনা হয়েছে। কুরতুবী যোগ করেন, বর্ণনাটি প্রথম ব্যুৎপত্তি, অর্থাৎ গড়িয়ে পড়ার অর্থের সঙ্গেই বেশি মেলে।"
          },
          {
            "en": "So the collector himself has placed a reservation on this report, and it is given here with that reservation, not as the ground of any reading. At-Tabari's route reaches Abu Sa'id through Ibn Wahb, 'Amr ibn al-Harith and Darraj, and no fetched source grades it. None of the commentaries consulted for this verse attaches to it a hadith that its collector graded sound. The meanings above rest on the language and on the early commentators named, not on this narration. Nor do the fetched sources give an occasion of revelation for 38:57; the verse is read in its place, within the description of 38:55 to 38:58.",
            "bn": "অর্থাৎ সংকলক নিজেই এই বর্ণনার উপর আপত্তির কথা রেখে গেছেন। এখানেও তা সেই আপত্তিসহ উল্লেখ করা হলো, কোনো ব্যাখ্যার ভিত্তি হিসেবে নয়। তাবারীর সনদ ইবন ওয়াহব, আমর ইবনুল হারিস ও দাররাজ হয়ে আবু সাঈদ (রাঃ) পর্যন্ত পৌঁছেছে, আর সংগৃহীত কোনো সূত্র সেই সনদের মান বলেনি। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে এমন হাদিস যুক্ত করেনি, যাকে সংকলক সহীহ বলেছেন। উপরের অর্থগুলো দাঁড়িয়ে আছে ভাষা আর নাম-উল্লেখ করা প্রথম যুগের মুফাসসিরদের উপর, এই বর্ণনার উপর নয়। সংগৃহীত সূত্রগুলোতে ৩৮:৫৭ আয়াতের কোনো শানে নুযূলও নেই। তাই আয়াতটি পড়া হলো তার নিজের জায়গায়, ৩৮:৫৫ থেকে ৩৮:৫৮ পর্যন্ত চলা বর্ণনার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Now, Not Tasted Then",
          "bn": "এখন শোনা, যাতে চাখতে না হয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: the drink of at-taghin, the transgressors named in 38:55, in the Hereafter. It licenses nothing against any living person or community, and gives no one a right to say who will drink it. The commentators' details are reported above only as far as they go, and this article adds nothing to them. The purpose of such a verse is not to linger over suffering. It is a warning, given in this world, to people who can still hear it and still change course.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: আখিরাতে আত-তাগীনের পানীয়, যাদের কথা ৩৮:৫৫ আয়াতে এসেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কে এ পানীয় পান করবে, তা বলে দেওয়ার অধিকারও কাউকে দেয় না। মুফাসসিরদের দেওয়া বিবরণ উপরে ততটুকুই এসেছে, যতটুকু তাঁরা বলেছেন। এ লেখা তাতে কিছু যোগ করেনি। এমন আয়াতের উদ্দেশ্য কষ্টের ছবিতে ডুবে থাকা নয়। এ এক সতর্কবাণী, দুনিয়াতেই দেওয়া, এমন মানুষদের জন্য যারা এখনো শুনতে পারে, এখনো পথ বদলাতে পারে।"
          },
          {
            "en": "The passage itself points that way. A few verses on, in 38:65, the Messenger ﷺ is told to say: I am only a warner; and 38:66 closes the sentence by naming Allah al-'Aziz al-Ghaffar, the Exalted in Might, the Perpetual Forgiver. The warning and the forgiveness stand in the same breath. For the reader the lesson is not fear for its own sake but turning back today: leaving the wrong one already knows is wrong, asking Allah's forgiveness, and taking up the drink He offers in the Garden of 38:51 by the deeds that lead there.",
            "bn": "আয়াতগুলোর ধারাও সেদিকেই ইশারা করে। কয়েক আয়াত পরে ৩৮:৬৫ আয়াতে রাসূল ﷺ-কে বলতে বলা হয়েছে: আমি তো কেবল একজন সতর্ককারী। আর ৩৮:৬৬ আয়াত সেই কথা শেষ করে আল্লাহর দুটি নাম দিয়ে: আল-আযীয, মহাপরাক্রমশালী, আল-গাফফার, বারবার ক্ষমাকারী। সতর্কবাণী আর ক্ষমা একই নিঃশ্বাসে এসেছে। পাঠকের শিক্ষা তাই ভয়ের জন্য ভয় নয়, আজই ফিরে আসা। যে অন্যায়কে অন্যায় বলে জানি তা ছেড়ে দেওয়া, আল্লাহর কাছে মাগফিরাত চাওয়া। আর ৩৮:৫১ আয়াতে জান্নাতের যে পানীয়ের কথা এসেছে, সেখানে পৌঁছে দেওয়া আমলের পথ ধরা।"
          }
        ]
      }
    ]
  },
  "38:59": {
    "sections": [
      {
        "h": {
          "en": "Ten Words at the Fire's Door",
          "bn": "আগুনের দরজায় দশটি শব্দ"
        },
        "p": [
          {
            "en": "Hadha fawjun muqtahimun ma'akum, la marhaban bihim, innahum salu an-nar: this is a crowd rushing in with you; no welcome for them; they will burn in the Fire. The verse is ten Arabic words in three clauses. The verses before it have described where the transgressors end: in 38:55 an evil place of return, in 38:56 Hell and a wretched resting place, in 38:57 and 38:58 its drink and other torments of the same kind. With this verse the passage turns from what is endured to what is said, and voices are heard inside the Fire.",
            "bn": "হাযা ফাওজুম মুকতাহিমুম মা'আকুম, লা মারহাবাম বিহিম, ইন্নাহুম সালুন নার: এই তো এক দল তোমাদের সঙ্গে ঢুকে পড়ছে; ওদের জন্য কোনো স্বাগত নেই; ওরা আগুনে জ্বলবে। আরবিতে আয়াতটি দশটি শব্দের, তিনটি খণ্ডে ভাগ করা। আগের আয়াতগুলো জানিয়েছে সীমালঙ্ঘনকারীদের শেষ ঠিকানা কোথায়। ৩৮:৫৫ আয়াতে নিকৃষ্ট প্রত্যাবর্তনস্থল, ৩৮:৫৬ আয়াতে জাহান্নাম ও তার মন্দ বিছানা, ৩৮:৫৭ ও ৩৮:৫৮ আয়াতে সেখানকার পানীয় আর একই ধরনের আরও শাস্তি। এবার আলোচনা সরে আসে সহ্য করার কথা থেকে বলার কথায়। আগুনের ভেতর থেকে প্রথমবার কণ্ঠস্বর শোনা যায়।"
          },
          {
            "en": "The Qur'an names the scene itself a few verses later. In 38:64 it calls all of this takhasum ahl an-nar, the quarrelling of the people of the Fire, and says that it is true. So this verse is the first line of a quarrel, and what follows it belongs to the same exchange: the reply in 38:60, the appeal in 38:61, the search for missing men in 38:62 and 38:63. This article stays with the opening line: who speaks it, what its words mean, and why the welcome is refused.",
            "bn": "দৃশ্যটির নাম কুরআন নিজেই দিয়েছে কয়েক আয়াত পরে। ৩৮:৬৪ আয়াতে এর সবটাকে বলা হয়েছে তাখাসুমু আহলিন নার, জাহান্নামবাসীদের বাগবিতণ্ডা, আর জানানো হয়েছে যে এ কথা সত্য। তাহলে এ আয়াত এক ঝগড়ার প্রথম লাইন। এর পরে যা আসে, সবই সেই একই কথা-কাটাকাটির অংশ: ৩৮:৬০ আয়াতে পাল্টা জবাব, ৩৮:৬১ আয়াতে রবের কাছে আবেদন, ৩৮:৬২ ও ৩৮:৬৩ আয়াতে হারিয়ে যাওয়া লোকদের খোঁজ। এই লেখা থাকবে শুধু শুরুর লাইনটির সঙ্গে। কথাটা কে বলছে, শব্দগুলোর অর্থ কী, আর স্বাগত কেন ফিরিয়ে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Crowd That Throws Itself In",
          "bn": "যে দল নিজেকে ছুড়ে দেয়"
        },
        "p": [
          {
            "en": "Fawj is a crowd or company. Al-Qurtubi glosses it simply as al-jama'a, a group. Al-Baghawi is more vivid: al-fawj is al-qati' min an-nas, a drove of people, and its plural is afwaj. At-Tabari gives firqa wa jama'a, a party and a group, and reads the clause as addressed to the transgressors named in 38:55: this is a company entering the Fire with you, you who transgressed. He explains the scene as one of the disbelieving nations entering after another nation.",
            "bn": "ফাওজ মানে দল বা ভিড়। কুরতুবী সংক্ষেপে বলেন, আল-জামা'আ, অর্থাৎ একদল মানুষ। বাগাভীর ব্যাখ্যা আরও জীবন্ত। তাঁর মতে ফাওজ হলো আল-কাতী'উ মিনান নাস, মানুষের এক পাল, আর এর বহুবচন আফওয়াজ। তাবারী অর্থ দেন ফিরকা ও জামা'আ, একটি দল, একটি গোষ্ঠী। তিনি খণ্ডটিকে পড়েন ৩৮:৫৫ আয়াতের সীমালঙ্ঘনকারীদের প্রসঙ্গে: হে সীমালঙ্ঘনকারীরা, এই এক দল তোমাদের সঙ্গে আগুনে ঢুকছে। দৃশ্যটি তাঁর ব্যাখ্যায় এমন: কাফির জাতিগুলোর একটির পর আরেকটি জাতি সেখানে প্রবেশ করছে।"
          },
          {
            "en": "Muqtahim is the participle of iqtahama. Al-Baghawi defines iqtiham as entering into a thing by throwing oneself into it, and glosses the clause as entering the Fire just as you entered it. Al-Qurtubi gives the plainer dakhil, an entrant, and Ibn Kathir in his Arabic tafsir also writes dakhil ma'akum, entering with you. On al-Baghawi's definition the picture is not of a slow procession through a gate. It is of people pitched in headlong, with no pause at the threshold.",
            "bn": "মুকতাহিম শব্দটি ইকতাহামা ক্রিয়া থেকে। বাগাভী ইকতিহামের সংজ্ঞা দেন এভাবে: নিজেকে ছুড়ে দিয়ে কোনো কিছুর ভেতরে ঢুকে পড়া। আর খণ্ডটির অর্থ করেন, তোমরা যেমন আগুনে ঢুকেছ, ওরাও তেমনি ঢুকছে। কুরতুবী সহজ শব্দ ব্যবহার করেন, দাখিল, অর্থাৎ প্রবেশকারী। ইবন কাসীরও তাঁর আরবি তাফসীরে লেখেন দাখিলুন মা'আকুম, তোমাদের সঙ্গে প্রবেশ করছে। বাগাভীর সংজ্ঞা ধরলে ছবিটা দরজা দিয়ে ধীরে ধীরে ঢোকা কোনো মিছিলের নয়। মানুষগুলো হুমড়ি খেয়ে ভেতরে পড়ছে, চৌকাঠে এক মুহূর্তও থামার সুযোগ নেই।"
          },
          {
            "en": "Al-Baghawi then relays from al-Kalbi why they throw themselves in: they are beaten with maqami' until they cast themselves into the Fire out of fear of those maces. Al-Kalbi's explanation stands in al-Baghawi's text with no chain, and it is a commentator's reading, not a narration from the Prophet ﷺ. The word maqami' is itself Qur'anic. In 22:21 the Qur'an says of the people of the Fire, wa lahum maqami'u min hadid: and for them are maces of iron.",
            "bn": "এরপর বাগাভী কালবীর বরাতে জানান, তারা নিজেদের কেন ছুড়ে দেয়। তাদের মাকামি' দিয়ে পেটানো হবে, আর সেই মুগুরের ভয়ে তারা নিজেরাই আগুনে ঝাঁপিয়ে পড়বে। বাগাভীর লেখায় কালবীর এ ব্যাখ্যার সঙ্গে কোনো সনদ নেই। এটি একজন মুফাসসিরের ব্যাখ্যা, নবী ﷺ থেকে বর্ণিত কোনো হাদীস নয়। তবে মাকামি' শব্দটি কুরআনেরই। ২২:২১ আয়াতে জাহান্নামবাসীদের সম্পর্কে বলা হয়েছে, ওয়া লাহুম মাকামি'উ মিন হাদীদ: আর তাদের জন্য আছে লোহার মুগুর।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers, Leaders, or Earlier Arrivals",
          "bn": "প্রহরী, নেতা, নাকি আগে আসা দল"
        },
        "p": [
          {
            "en": "Who says these words is a question the commentators answer differently, and the difference is worth keeping as it stands. Al-Qurtubi and al-Baghawi both relay from Ibn 'Abbas (RA) that the leaders enter the Fire first and their followers after them. Then the keepers of the Fire say to the leaders: hadha fawj, meaning the followers, a company entering the Fire with you. On this report the first clause is the angels' announcement, and the leaders answer it: la marhaban bihim, no welcome for them, meaning the followers.",
            "bn": "কথাগুলো কে বলছে, এ প্রশ্নের উত্তর মুফাসসিরগণ ভিন্ন ভিন্ন দিয়েছেন। মতভেদটা যেমন আছে তেমনই রাখা দরকার। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: নেতারা আগে আগুনে ঢুকবে, তাদের পরে ঢুকবে অনুসারীরা। তখন জাহান্নামের প্রহরীরা নেতাদের বলবে, হাযা ফাওজ, অর্থাৎ এই অনুসারীরা, এক দল যারা তোমাদের সঙ্গে আগুনে ঢুকছে। এই বর্ণনা অনুযায়ী প্রথম খণ্ডটি ফেরেশতাদের ঘোষণা। নেতারা তার জবাবে বলবে, লা মারহাবাম বিহিম, ওদের জন্য কোনো স্বাগত নেই। ওদের বলতে অনুসারীদের বোঝানো হয়েছে।"
          },
          {
            "en": "Ibn Kathir, in his Arabic tafsir, hears the whole verse as the people of the Fire speaking to one another. The party that entered first says it when the party after it comes forward with the keepers: this is a company entering with you, no welcome for them. As-Sa'di puts the words in the inmates' mouths too. As they arrive at the Fire one after another, he says, they revile each other, and some say this to the others. Al-Muyassar gives the same scene, with one group announcing the newcomers and the others answering.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে পুরো আয়াতটিকে জাহান্নামবাসীদের পারস্পরিক কথা হিসেবে পড়েন। যে দল আগে ঢুকেছে, পরের দলটি যখন প্রহরীদের সঙ্গে এগিয়ে আসে, তখন তারা বলে: এই এক দল তোমাদের সঙ্গে ঢুকছে, ওদের জন্য কোনো স্বাগত নেই। সা'দীও কথাগুলো জাহান্নামবাসীদের মুখেই রাখেন। তাঁর ভাষায়, একের পর এক আগুনের কাছে পৌঁছানোর সময় তারা একে অপরকে গালমন্দ করে, আর একদল অন্যদলকে এ কথা বলে। মুয়াসসারও একই দৃশ্য আঁকে। সেখানে একদল নতুন আগতদের কথা জানায়, আর অন্যরা জবাব দেয়।"
          },
          {
            "en": "So the first clause has two speakers in the sources: the keepers addressing the leaders, in the report from Ibn 'Abbas, or the inmates already inside, in Ibn Kathir's Arabic, as-Sa'di and al-Muyassar. The abridged English version of Ibn Kathir gives the words to the keepers, but his Arabic text gives them to the earlier party. At-Tabari names no speaker for that clause and says only what Allah means by it. The second clause, no welcome for them, is in every fetched Arabic commentary spoken by those already in the Fire.",
            "bn": "তাহলে সূত্রগুলোতে প্রথম খণ্ডের বক্তা দুই রকম। ইবন আব্বাস (রাঃ)-এর বর্ণনায় প্রহরীরা নেতাদের উদ্দেশে বলছে। ইবন কাসীরের আরবি পাঠ, সা'দী আর মুয়াসসারে বলছে আগে থেকে ভেতরে থাকা লোকেরা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাগুলো প্রহরীদের মুখে দিয়েছে, কিন্তু তাঁর আরবি মূল পাঠে বক্তা আগে ঢোকা দলটি। তাবারী এই খণ্ডের কোনো বক্তার নাম বলেন না, শুধু জানান আল্লাহ এ দিয়ে কী বোঝাতে চেয়েছেন। আর দ্বিতীয় খণ্ড, ওদের জন্য কোনো স্বাগত নেই, সংগৃহীত প্রতিটি আরবি তাফসীরেই আগে থেকে আগুনে থাকা লোকদের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Voices Run Together",
          "bn": "দুই কণ্ঠ জুড়ে এক বাক্য"
        },
        "p": [
          {
            "en": "At-Tabari's reading turns on how the verse is stitched. La marhaban bihim, he says, is a report from Allah of what the transgressors who entered the Fire before this crowd say to the crowd rushing in on them. But the speech is joined, so that it reads as if it were one saying. His example is 7:110, where, he says, the words of Pharaoh run on from the words of his council without a break. He also sets beside it Allah's report about the people of the Fire in 7:38: every time a nation enters, it curses its sister.",
            "bn": "তাবারীর ব্যাখ্যার মূল কথা হলো, আয়াতটি কীভাবে জোড়া লাগানো। তিনি বলেন, লা মারহাবাম বিহিম আল্লাহর দেওয়া এক সংবাদ। এই দলের আগে যে সীমালঙ্ঘনকারীরা আগুনে ঢুকেছিল, হুড়মুড় করে ঢুকে পড়া দলটিকে তারা কী বলবে, সেটাই এখানে জানানো হয়েছে। কিন্তু কথাগুলো জোড়া লেগে গেছে, ফলে মনে হয় যেন একজনেরই কথা। উদাহরণ হিসেবে তিনি আনেন ৭:১১০ আয়াত। তাঁর মতে সেখানে ফেরাউনের কথা তার পারিষদবর্গের কথার সঙ্গে কোনো বিরতি ছাড়াই মিশে গেছে। পাশাপাশি তিনি উল্লেখ করেন ৭:৩৮ আয়াতে জাহান্নামবাসীদের সম্পর্কে আল্লাহর সংবাদ: যখনই কোনো জাতি প্রবেশ করবে, সে তার সহোদর জাতিকে অভিশাপ দেবে।"
          },
          {
            "en": "Al-Qurtubi asks the same question of the last clause, innahum salu an-nar. He records two views, both introduced with qila, it has been said. On one, it is still the leaders speaking: they will burn in the Fire as we have burned in it. On the other, it is the angels' speech, joined to their opening words, this is a company rushing in with you. He does not choose between them, and neither does this article. The verse carries no 'they said' to mark where one voice ends and the next begins.",
            "bn": "শেষ খণ্ড, ইন্নাহুম সালুন নার, নিয়েও কুরতুবী একই প্রশ্ন তোলেন। তিনি দুটি মত উল্লেখ করেন, দুটোই কীলা, অর্থাৎ বলা হয়েছে, শব্দ দিয়ে শুরু। এক মতে এখানেও নেতারাই বলছে: আমরা যেমন আগুনে জ্বলেছি, ওরাও তেমনি জ্বলবে। অন্য মতে এটি ফেরেশতাদের কথা, যা তাদের শুরুর কথা, এই এক দল তোমাদের সঙ্গে ঢুকছে, তার সঙ্গেই যুক্ত। কুরতুবী এর কোনোটিকে বেছে নেন না, এই লেখাও নেবে না। আয়াতে 'তারা বলল' জাতীয় কোনো শব্দ নেই, যা দেখিয়ে দেবে এক কণ্ঠ কোথায় থামল আর অন্যটি কোথায় শুরু হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Marhaban, a Wish for Room",
          "bn": "মারহাবা মানে জায়গা দেওয়ার দোয়া"
        },
        "p": [
          {
            "en": "La marhaban bihim is built on the root r-h-b, which carries the sense of width. Al-Qurtubi says it plainly: ar-rahb is spaciousness, and from it comes rahbat al-masjid, the open court of a mosque. So marhaban, at its root, wishes a newcomer room. To say la marhaban is to wish the opposite. Abu 'Ubayda, as al-Qurtubi relays him, explains that the Arabs say la marhaban bik, meaning may the earth not be spacious for you, and may it not open out.",
            "bn": "লা মারহাবাম বিহিম কথাটির মূলে আছে র-হ-ব ধাতু, যার ভেতরে আছে প্রশস্ততার অর্থ। কুরতুবী সোজা কথায় বলেন, আর-রাহব মানে প্রশস্ততা, আর এ থেকেই এসেছে রাহবাতুল মাসজিদ, মসজিদের খোলা চত্বর। তাহলে মূল অর্থে মারহাবা হলো আগন্তুকের জন্য জায়গার দোয়া। লা মারহাবা বলা মানে ঠিক উল্টোটা কামনা করা। কুরতুবী আবু উবাইদার বরাতে জানান, আরবরা বলে লা মারহাবান বিকা। এর অর্থ, জমিন তোমার জন্য প্রশস্ত না হোক, তোমার জন্য খুলে না যাক।"
          },
          {
            "en": "At-Tabari glosses the phrase as may their entrances not be wide for them, and cites a half-line of Abu al-Aswad that uses the same expression. Al-Qurtubi and al-Muyassar make it concrete: may their dwellings in the Fire not be wide. Al-Qurtubi adds a note of grammar. Marhaban stands in the accusative because it is in the mode of a supplication, here a wish turned against someone. He quotes a line of an-Nabigha: no welcome to tomorrow, nor greeting to it, if the parting of loved ones is tomorrow.",
            "bn": "তাবারী শব্দবন্ধটির অর্থ করেন, ওদের প্রবেশপথ ওদের জন্য প্রশস্ত না হোক। একই কথা আছে এমন আবুল আসওয়াদের একটি আধা-পঙক্তিও তিনি উদ্ধৃত করেন। কুরতুবী ও মুয়াসসার অর্থটাকে আরও স্পষ্ট করেন: আগুনের ভেতরে ওদের থাকার জায়গা প্রশস্ত না হোক। কুরতুবী একটি ব্যাকরণগত দিকও দেখান। মারহাবা শব্দটি নাসব অবস্থায় আছে, কারণ এটি দোয়ার ধাঁচে বলা, যদিও এখানে দোয়াটা কারও বিরুদ্ধে। তিনি নাবিগার একটি পঙক্তি আনেন: আগামীকালের জন্য কোনো মারহাবা নেই, কোনো অভ্যর্থনাও নেই, যদি প্রিয়জনদের বিচ্ছেদ আগামীকালই হয়।"
          },
          {
            "en": "Put together, the phrase is a greeting refused. The word that should give a newcomer room is spoken with a negative before it, in a place where no room is left to give. In the report from Ibn 'Abbas (RA) it is spoken by leaders to their own followers. Ibn Kathir says of this exchange that instead of greeting each other with peace, the people of the Fire curse each other, call each other liars and disown each other. The welcome that is withheld is the first sign of that.",
            "bn": "সব মিলিয়ে কথাটা এক ফিরিয়ে দেওয়া অভিবাদন। যে শব্দ আগন্তুকের জন্য জায়গা করে দেওয়ার কথা, তার আগে বসানো হয়েছে না-বোধক শব্দ। আর বলা হচ্ছে এমন জায়গায়, যেখানে দেওয়ার মতো কোনো জায়গাই আর অবশিষ্ট নেই। ইবন আব্বাস (রাঃ)-এর বর্ণনায় কথাটা নেতারা বলছে তাদের নিজেদেরই অনুসারীদের। ইবন কাসীর এই কথোপকথন সম্পর্কে বলেন, সালাম বিনিময়ের বদলে জাহান্নামবাসীরা একে অপরকে অভিশাপ দেবে, একে অপরকে মিথ্যুক বলবে, একে অপরকে অস্বীকার করবে। স্বাগত না জানানোই তার প্রথম লক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Burning as the Others Burned",
          "bn": "যেভাবে আগেরা জ্বলেছে"
        },
        "p": [
          {
            "en": "The third clause, innahum salu an-nar, gives the reason for the refusal. Salu is a plural participle from the same root as yaslawnaha in 38:56: to be exposed to the Fire and burn in it. Ibn Kathir's gloss is short: because they are of the people of Hell. Al-Baghawi reads it as entering it as we entered. Al-Muyassar puts it most sharply: they are suffering the heat of the Fire as we have suffered it. The newcomers bring nothing with them. They are only more of the same burning.",
            "bn": "তৃতীয় খণ্ড, ইন্নাহুম সালুন নার, স্বাগত না জানানোর কারণ বলে দেয়। সালু বহুবচনের একটি কৃদন্ত শব্দ। এর ধাতু আর ৩৮:৫৬ আয়াতের ইয়াসলাওনাহা শব্দের ধাতু একই, যার অর্থ আগুনের মুখোমুখি হয়ে তাতে জ্বলা। ইবন কাসীরের ব্যাখ্যা ছোট: কারণ ওরাও জাহান্নামের অধিবাসী। বাগাভী অর্থ করেন, আমরা যেমন ঢুকেছি, ওরাও তেমনি ঢুকছে। মুয়াসসার কথাটা সবচেয়ে তীক্ষ্ণ করে বলে: আমরা যেমন আগুনের তাপ সয়েছি, ওরাও তেমনি সইছে। নতুন যারা আসছে, তারা সঙ্গে করে কিছুই আনেনি। তারা কেবল একই আগুনে জ্বলা আরও কিছু মানুষ।"
          },
          {
            "en": "That reason says something about the bonds the verse breaks. Whatever these people shared before, whether a cause, a leader or a habit of mockery, it gives them nothing to offer one another now. Ibn Kathir, as quoted above, sees cursing and disowning where greetings of peace should be. The Qur'an states the same reversal as a general rule in 43:67: close friends on that Day will be enemies to one another, except the righteous. This verse shows that rule at its first moment, at the door.",
            "bn": "এই কারণটি আয়াতে ভেঙে পড়া বন্ধনগুলো সম্পর্কেও কিছু বলে। দুনিয়ায় এরা যা-ই ভাগাভাগি করে থাকুক, কোনো আদর্শ, কোনো নেতা কিংবা ঠাট্টা-বিদ্রুপের অভ্যাস, আজ তা দিয়ে একে অপরকে দেওয়ার মতো কিছুই তাদের নেই। ইবন কাসীর, যেমন আগে বলা হলো, সালামের জায়গায় দেখেন অভিশাপ আর অস্বীকার। কুরআন এই উল্টে যাওয়াকে একটি সাধারণ নিয়ম হিসেবে বলেছে ৪৩:৬৭ আয়াতে: সেদিন ঘনিষ্ঠ বন্ধুরাও একে অপরের শত্রু হয়ে যাবে, মুত্তাকীরা ছাড়া। এ আয়াত দেখায় সেই নিয়মের একেবারে প্রথম মুহূর্ত, দরজার মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply, and Its Echoes",
          "bn": "পাল্টা জবাব ও তার প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "The next verse answers it, and it is close enough to need only a pointer. In 38:60 the newcomers turn the words back: rather you, no welcome for you; it was you who brought this upon us. Ibn Kathir explains their complaint as, you called us to what led us to this fate. In 38:61 they appeal past their leaders to their Lord, asking that whoever brought this on them be given a double punishment in the Fire. Both verses belong to the quarrel that 38:64 names, and each deserves its own reading.",
            "bn": "পরের আয়াতটি এ আয়াতেরই জবাব, এত কাছের যে শুধু ইঙ্গিত দিলেই চলে। ৩৮:৬০ আয়াতে নবাগতরা কথাটা ফিরিয়ে দেয়: বরং তোমরাই, তোমাদের জন্যও কোনো স্বাগত নেই, তোমরাই তো আমাদের জন্য এটা এগিয়ে এনেছ। ইবন কাসীর তাদের অভিযোগের ব্যাখ্যা দেন এভাবে: তোমরা আমাদের এমন কিছুর দিকে ডেকেছিলে, যা আমাদের এই পরিণতিতে নিয়ে এসেছে। ৩৮:৬১ আয়াতে তারা নেতাদের ডিঙিয়ে সরাসরি রবের কাছে আবেদন করে, যে এটা আমাদের জন্য এনেছে, আগুনে তার শাস্তি দ্বিগুণ করে দাও। দুটো আয়াতই ৩৮:৬৪ আয়াতে উল্লিখিত সেই বাগবিতণ্ডার অংশ, আর প্রত্যেকটির আলাদা পাঠ প্রাপ্য।"
          },
          {
            "en": "Other passages show the same scene from other angles, and each is read in its own place. In 7:38 every nation that enters curses its sister, the last ask for the first to be given a double punishment, and Allah answers that for each there is double. In 34:31 those who were looked down on say to the arrogant, had it not been for you, we would have been believers. In 37:30 the leaders answer that they had no authority over their followers, who were themselves a transgressing people. In none of them does anyone accept the blame.",
            "bn": "আরও কিছু আয়াত একই দৃশ্য দেখায় ভিন্ন ভিন্ন দিক থেকে, আর প্রত্যেকটির পাঠ তার নিজের জায়গায়। ৭:৩৮ আয়াতে প্রতিটি জাতি ঢুকেই তার সহোদর জাতিকে অভিশাপ দেয়, পরের দল আগের দলের জন্য দ্বিগুণ শাস্তি চায়, আর আল্লাহ জবাব দেন, প্রত্যেকের জন্যই দ্বিগুণ। ৩৪:৩১ আয়াতে যাদের দুর্বল করে রাখা হয়েছিল, তারা দাম্ভিকদের বলে, তোমরা না থাকলে আমরা মুমিন হতাম। ৩৭:৩০ আয়াতে নেতারা জবাব দেয়, তোমাদের উপর আমাদের কোনো কর্তৃত্ব ছিল না, তোমরা নিজেরাই ছিলে সীমালঙ্ঘনকারী জাতি। এর কোনোটিতেই কেউ দোষ নিজের কাঁধে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Name Placed in the Fire",
          "bn": "আগুনে কারও নাম বসানো নয়"
        },
        "p": [
          {
            "en": "This verse describes a scene in the Hereafter, as the text and its commentators describe it, and nothing more. It names no person and no community, and it places no living person or group in the Fire. The report from Ibn 'Abbas (RA) speaks of leaders and followers; at-Tabari speaks of disbelieving nations entering one after another. Neither gives a reader licence to point at anyone alive today and assign them a place in this crowd. Judgment on that Day belongs to Allah alone, and the verse is told as a warning to its listener.",
            "bn": "এ আয়াত আখিরাতের একটি দৃশ্য বর্ণনা করে, আয়াতের পাঠ আর মুফাসসিরগণ যেভাবে বর্ণনা করেছেন ঠিক সেভাবে, এর বেশি কিছু নয়। আয়াতটি কোনো ব্যক্তি বা সম্প্রদায়ের নাম নেয় না। আজ বেঁচে থাকা কোনো মানুষ বা গোষ্ঠীকে আগুনে বসিয়ে দেয় না। ইবন আব্বাস (রাঃ)-এর বর্ণনায় আছে নেতা আর অনুসারীদের কথা, তাবারীর ব্যাখ্যায় আছে একের পর এক কাফির জাতির প্রবেশের কথা। এর কোনোটিই পাঠককে এই অনুমতি দেয় না যে আজকের কোনো জীবিত মানুষের দিকে আঙুল তুলে তাকে এই ভিড়ে জায়গা দেবে। সেদিনের বিচার একমাত্র আল্লাহর, আর আয়াতটি বলা হয়েছে শ্রোতাকে সতর্ক করার জন্য।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives a cause of revelation, so the verse is read in its place within the passage from 38:55 to 38:64. The one report the commentators bring, from Ibn 'Abbas (RA), appears in al-Qurtubi and al-Baghawi without a chain, as an explanation of the scene. It is given here as their report of his reading, and nothing in this article is built on it beyond who says which words.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি। তাই আয়াতটি পড়া হয়েছে ৩৮:৫৫ থেকে ৩৮:৬৪ পর্যন্ত অংশের ভেতরে তার নিজের জায়গায় রেখে। মুফাসসিরগণ যে একটিমাত্র বর্ণনা আনেন, ইবন আব্বাস (রাঃ)-এর, তা কুরতুবী ও বাগাভীতে এসেছে কোনো সনদ ছাড়া, দৃশ্যটির ব্যাখ্যা হিসেবে। এখানে তা রাখা হয়েছে তাঁর মত সম্পর্কে তাঁদের বর্ণনা হিসেবেই। কোন কথা কে বলছে, এটুকু ছাড়া এই লেখার আর কিছুই এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "What the verse leaves its listener with is a question about company. The crowd that rushes in did not arrive there alone. It followed, cheered or was led, and at the end those it followed would not make room for it. The lesson is not to find that crowd among your neighbours. It is to look at what your own friendships and loyalties rest on, and to choose leaders and companions you would be glad to stand beside on that Day, while the choice is still open.",
            "bn": "আয়াতটি শ্রোতার হাতে শেষ পর্যন্ত যে প্রশ্ন রেখে যায়, তা সঙ্গ নিয়ে। যে দল হুড়মুড় করে ঢুকে পড়ে, তারা একা সেখানে পৌঁছায়নি। তারা কারও পেছনে চলেছে, কারও জন্য গলা ফাটিয়েছে, কিংবা কেউ তাদের টেনে নিয়ে গেছে। আর শেষে যাদের পেছনে চলেছে, তারাই তাদের জন্য একটু জায়গা ছাড়েনি। শিক্ষাটা প্রতিবেশীদের মধ্যে সেই ভিড় খুঁজে বের করা নয়। শিক্ষা হলো নিজের বন্ধুত্ব আর আনুগত্য কীসের উপর দাঁড়িয়ে আছে, তা দেখে নেওয়া। আর এখনো যখন বেছে নেওয়ার সুযোগ আছে, এমন নেতা ও সঙ্গী বেছে নেওয়া, সেদিন যাদের পাশে দাঁড়াতে পারলে আপনি খুশি হবেন।"
          }
        ]
      }
    ]
  },
  "38:62": {
    "sections": [
      {
        "h": {
          "en": "Ten Words After the Quarrel",
          "bn": "ঝগড়ার পরে দশটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-qalu ma lana la nara rijalan kunna na'udduhum min al-ashrar: and they will say, why do we not see men whom we used to count among the worst? The verse is ten Arabic words long, and each of them belongs to the speakers. Allah reports their sentence and adds no comment of His own inside it. The next verse, 38:63, carries the second half of their question, and 38:64 then names the whole exchange as truth: the disputing of the people of the Fire.",
            "bn": "ওয়া কালূ মা লানা লা নারা রিজালান কুন্না না'উদ্দুহুম মিনাল আশরার: আর তারা বলবে, ব্যাপার কী, যাদের আমরা সবচেয়ে খারাপদের দলে গুনতাম, সেই লোকদের তো দেখছি না? আয়াতটি আরবিতে দশটি শব্দের, আর প্রতিটি শব্দই বক্তাদের মুখের। আল্লাহ তাদের কথাটা হুবহু জানিয়ে দেন, ভেতরে নিজের কোনো মন্তব্য জোড়েন না। তাদের প্রশ্নের বাকি অর্ধেক আছে পরের আয়াতে, ৩৮:৬৩-তে। তারপর ৩৮:৬৪ পুরো কথোপকথনকে বলে সত্য: জাহান্নামিদের পরস্পর বিবাদ।"
          },
          {
            "en": "The question comes straight after a quarrel. In 38:59 a crowd is announced as bursting in, with no welcome for them. In 38:60 the newcomers throw the words back: no welcome for you, it was you who brought this on us. In 38:61 they ask their Lord to double the punishment of whoever led them there. For three verses leaders and followers have done nothing but curse each other. Here, for the first time, they stop looking at one another and notice who is not there at all.",
            "bn": "প্রশ্নটা আসে একটা ঝগড়ার ঠিক পরে। ৩৮:৫৯ আয়াতে ঘোষণা হয়, একদল লোক হুড়মুড় করে ঢুকছে, তাদের জন্য কোনো অভ্যর্থনা নেই। ৩৮:৬০ আয়াতে নবাগতরা কথাটা ফিরিয়ে দেয়: তোমাদের জন্যও অভ্যর্থনা নেই, তোমরাই তো আমাদের এ পরিণতি এনে দিয়েছ। ৩৮:৬১ আয়াতে তারা রবের কাছে চায়, যে তাদের এখানে টেনে এনেছে তার শাস্তি যেন দ্বিগুণ হয়। তিনটি আয়াত ধরে নেতা আর অনুসারীরা শুধু একে অন্যকে অভিশাপ দিয়েছে। এখানে এসে প্রথমবার তারা পরস্পরের দিক থেকে চোখ ফেরায়। খেয়াল করে, কারা এখানে একেবারেই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Asks in the Fire",
          "bn": "আগুনের ভেতরে প্রশ্নকারী কারা"
        },
        "p": [
          {
            "en": "The verse says only: and they said. At-Tabari makes the subject at-taghun, the tyrants whose description runs through these verses, and adds, with the careful phrase fima dhukira, as has been mentioned, that they were Abu Jahl, al-Walid ibn al-Mughira and men like them. Al-Qurtubi says the speakers are akabir al-mushrikin, the great men among the idolaters. Al-Baghawi calls them sanadid Quraysh, the chiefs of Quraysh, and notes that they say it while they are in the Fire.",
            "bn": "আয়াতে শুধু আছে: আর তারা বলল। তাবারী কর্তা ধরেন আত-তাগূনকে, অর্থাৎ সেই সীমালঙ্ঘনকারীদের, যাদের বর্ণনা এই আয়াতগুলো জুড়ে চলছে। তারপর সাবধানী শব্দ ফীমা যুকিরা, অর্থাৎ যেমনটা বর্ণিত আছে, জুড়ে দিয়ে বলেন, এরা আবু জাহল, ওয়ালীদ ইবনুল মুগীরা ও তাদের মতো লোকেরা। কুরতুবী বলেন, বক্তারা আকাবিরুল মুশরিকীন, মুশরিকদের বড় বড় নেতা। বাগাভী তাদের বলেন সানাদীদু কুরাইশ, কুরাইশের সর্দাররা, আর উল্লেখ করেন যে কথাটা তারা বলছে আগুনের ভেতরে থেকে।"
          },
          {
            "en": "Others leave the speakers unnamed. As-Sa'di says only that they speak while they are in the Fire, and calls them the people of the Fire. The Muyassar, which explains 38:62 and 38:63 together, keeps the word the tyrants and names nobody. Ibn Kathir opens with a general statement: this is a report about the disbelievers in the Fire, who find that certain men are missing. The verse itself gives no names, so the identification rests entirely on the reports the commentators bring.",
            "bn": "অন্যরা বক্তাদের নাম নেন না। সা'দী শুধু বলেন, তারা কথা বলছে আগুনের ভেতরে থেকে, আর তাদের বলেন জাহান্নামের অধিবাসী। মুয়াসসার ৩৮:৬২ ও ৩৮:৬৩ একসঙ্গে ব্যাখ্যা করে। সেখানেও শব্দটা সীমালঙ্ঘনকারীরা, কারও নাম নেই। ইবন কাসীর শুরু করেন একটা সাধারণ কথা দিয়ে: এ হলো আগুনের ভেতরের কাফিরদের খবর, যারা দেখে কিছু মানুষ সেখানে নেই। আয়াত নিজে কোনো নাম বলে না। তাই এরা কারা, তা জানতে পুরোপুরি নির্ভর করতে হয় তাফসীরকারদের আনা বর্ণনার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Men They Looked For",
          "bn": "যাদের তারা খুঁজছিল"
        },
        "p": [
          {
            "en": "On who the missing men are, the commentaries consulted for this verse agree in substance: they are believers. At-Tabari says the speakers meant, as is mentioned, Suhayb, Khabbab, Bilal and Salman. He then gives two reports from Mujahid through Layth. In the first, Mujahid names Abu Jahl and al-Walid ibn al-Mughira as the speakers and Suhayb, Ammar and Khabbab as the men they used to count among the wicked. In the second, the speakers simply ask: where is Salman, where is Khabbab, where is Bilal?",
            "bn": "যাদের দেখা যাচ্ছে না, তারা কারা? এ প্রশ্নে এই আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো মূল কথায় একমত: তারা মুমিন। তাবারী বলেন, বর্ণনা অনুযায়ী বক্তারা বোঝাচ্ছিল সুহাইব, খাব্বাব, বিলাল ও সালমানকে। এরপর তিনি লাইসের সূত্রে মুজাহিদ থেকে দুটি বর্ণনা আনেন। প্রথমটিতে মুজাহিদ বক্তা হিসেবে আবু জাহল ও ওয়ালীদ ইবনুল মুগীরার নাম বলেন। আর যাদের তারা খারাপ বলে গুনত, তাদের মধ্যে বলেন সুহাইব, আম্মার ও খাব্বাবের কথা। দ্বিতীয়টিতে বক্তারা সোজা জিজ্ঞেস করে: সালমান কোথায়? খাব্বাব কোথায়? বিলাল কোথায়?"
          },
          {
            "en": "Al-Qurtubi gives the same identification under the name of Ibn Abbas: they mean the companions of Muhammad ﷺ. Then Abu Jahl is made to say: where is Bilal, where is Suhayb, where is Ammar? Those are in al-Firdaws. Al-Baghawi says the speakers mean fuqara' al-mu'minin, the poor among the believers, and lists Ammar, Khabbab, Suhayb, Bilal and Salman, adding may Allah be pleased with them. As-Sa'di gives no names at all and says only: and they are the believers.",
            "bn": "কুরতুবী একই শনাক্তকরণ আনেন ইবন আব্বাসের নামে: তারা বোঝাচ্ছে মুহাম্মাদ ﷺ-এর সাহাবিদের। তারপর আবু জাহলের মুখে কথা আসে: বিলাল কোথায়? সুহাইব কোথায়? আম্মার কোথায়? ওরা তো ফিরদাউসে। বাগাভী বলেন, বক্তারা বোঝাচ্ছে ফুকারাউল মুমিনীন, অর্থাৎ গরিব মুমিনদের। তিনি নাম ধরে বলেন আম্মার, খাব্বাব, সুহাইব, বিলাল ও সালমান (রাঃ)-এর কথা। সা'দী কোনো নামই নেন না। তিনি শুধু বলেন: আর তারা হলো মুমিনরা।"
          },
          {
            "en": "None of the six Arabic commentaries consulted here names any other group. The lists differ only in which companions they include: Bilal, Suhayb and Ammar recur, while Khabbab and Salman appear in at-Tabari and al-Baghawi. Al-Baghawi's word poor names what the lists share. These were men without wealth or rank in Makkah, the opposite of the chiefs who now look around for them. The verse calls them simply rijal, men, and the commentators fill the word with faces the first listeners would have known.",
            "bn": "এখানে দেখা ছয়টি আরবি তাফসীরের কোনোটিই অন্য কোনো দলের নাম বলে না। পার্থক্য শুধু তালিকায় কোন কোন সাহাবি আছেন তা নিয়ে। বিলাল, সুহাইব ও আম্মার ঘুরেফিরে আসেন। খাব্বাব ও সালমান আছেন তাবারী ও বাগাভীর তালিকায়। তালিকাগুলোর মিল কোথায়, বাগাভীর গরিব শব্দটাই তা বলে দেয়। মক্কায় এদের না ছিল সম্পদ, না পদমর্যাদা। যে সর্দাররা এখন চারদিকে তাদের খুঁজছে, এরা ছিলেন ঠিক তাদের উল্টো। আয়াত তাঁদের বলে শুধু রিজাল, কিছু মানুষ। তাফসীরকারেরা শব্দটায় বসিয়ে দেন এমন সব চেহারা, যাদের প্রথম শ্রোতারা চিনতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Jahl, or Every Denier",
          "bn": "আবু জাহল, নাকি প্রত্যেক অস্বীকারকারী"
        },
        "p": [
          {
            "en": "Where the commentators part is on how far the words reach. At-Tabari, al-Qurtubi and al-Baghawi tie them to particular people: named leaders of Quraysh asking after named companions. At-Tabari adds that the people of interpretation said the same, and supports it with the reports from Mujahid. On this reading the verse records in advance a conversation between men who had faced each other in Makkah, and the speakers are opponents whom the first listeners knew by sight.",
            "bn": "তাফসীরকারদের পথ আলাদা হয় একটা জায়গায়: কথাগুলো কতদূর পর্যন্ত গড়ায়। তাবারী, কুরতুবী ও বাগাভী এগুলোকে বাঁধেন নির্দিষ্ট মানুষের সঙ্গে। কুরাইশের নাম-জানা নেতারা খোঁজ করছে নাম-জানা সাহাবিদের। তাবারী যোগ করেন, তাফসীরবিদরাও এমনই বলেছেন, আর প্রমাণ হিসেবে আনেন মুজাহিদের বর্ণনাগুলো। এই পাঠে আয়াতটি আগেভাগেই জানিয়ে দেয় এমন মানুষদের কথোপকথন, যারা মক্কায় মুখোমুখি দাঁড়িয়েছিল। বক্তারা তখন এমন বিরোধী, যাদের প্রথম শ্রোতারা চোখে দেখে চিনতেন।"
          },
          {
            "en": "Ibn Kathir quotes Mujahid too: this is the saying of Abu Jahl, what is the matter with me that I do not see Bilal and Ammar and Suhayb and so-and-so. Then he adds his own judgment: wa-hadha mathal duriba, this is an example given, and otherwise this is the state of all the disbelievers. They believe the believers will enter the Fire, and when they enter it themselves they look for them and do not find them. As-Sa'di's wording is general from the start. Both readings are kept here; the sources do not settle between them.",
            "bn": "ইবন কাসীরও মুজাহিদকে উদ্ধৃত করেন: এ হলো আবু জাহলের কথা, সে বলবে, কী হলো, বিলাল, আম্মার, সুহাইব আর অমুক অমুককে দেখছি না কেন? তারপর তিনি নিজের মত যোগ করেন: ওয়া হাযা মাসালুন দুরিবা, এটা একটা দৃষ্টান্ত মাত্র। নইলে সব কাফিরের অবস্থাই এমন। তারা বিশ্বাস করে মুমিনরা জাহান্নামে যাবে। নিজেরা যখন সেখানে ঢোকে, তখন তাদের খোঁজে, কিন্তু পায় না। সা'দীর ভাষা শুরু থেকেই সাধারণ। এখানে দুটি পাঠই রাখা হলো, কারণ উৎসগুলো এর মীমাংসা করে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Given in Advance",
          "bn": "আগেভাগে দেওয়া রায়"
        },
        "p": [
          {
            "en": "Kunna na'udduhum: we used to count them. The verb describes a habit in the past, and the counting is entirely the speakers' own. At-Tabari glosses it as: we used to count them, in the world, among our wicked ones. As-Sa'di turns the verb into a claim: kunna naz'umu, we used to allege that they were among the wicked who deserve the punishment of the Fire. On his reading the speakers had done more than despise these men. They had already assigned them a place in the Hereafter.",
            "bn": "কুন্না না'উদ্দুহুম: আমরা তাদের গুনতাম। ক্রিয়াটা অতীতের একটা অভ্যাসের কথা বলে, আর গোনাটা পুরোপুরি বক্তাদের নিজেদের। তাবারীর ব্যাখ্যায়: দুনিয়াতে আমরা তাদের আমাদের মন্দ লোকদের মধ্যে গুনতাম। সা'দী ক্রিয়াটাকে দাবির রূপ দেন: কুন্না নায'উমু, আমরা দাবি করতাম যে তারা সেই খারাপদের দলে, যারা জাহান্নামের শাস্তির উপযুক্ত। তাঁর পাঠে বক্তারা শুধু এই লোকদের তুচ্ছ করেনি। আখিরাতে তাদের জায়গা কোথায় হবে, তা-ও আগেভাগে ঠিক করে রেখেছিল।"
          },
          {
            "en": "The Muyassar adds a second word beside al-ashrar: al-ashqiya', the wretched, those bound for misery. Ibn Kathir says the same from the other side: the disbelievers believed that the believers would enter the Fire. So the error the verse exposes is a specific one. One group sat in judgment on another, ranked its members by standing and wealth, and then pronounced on their final end. The scene in the Fire is where that pronouncement meets what actually happened, and the speakers are the ones left to notice.",
            "bn": "মুয়াসসার আল-আশরার শব্দের পাশে আরেকটা শব্দ বসায়: আল-আশকিয়া, হতভাগারা, যাদের কপালে দুর্ভোগ লেখা। ইবন কাসীর একই কথা বলেন উল্টো দিক থেকে: কাফিররা বিশ্বাস করত মুমিনরা জাহান্নামে যাবে। তাহলে আয়াত যে ভুলটা খুলে দেখায়, তা নির্দিষ্ট। একদল মানুষ আরেক দলের বিচারে বসেছিল। মর্যাদা আর সম্পদ দিয়ে তাদের মাপ নিয়েছিল। তারপর তাদের শেষ পরিণতি নিয়েও রায় দিয়ে দিয়েছিল। আগুনের ভেতরের দৃশ্যে সেই রায় বাস্তবের মুখোমুখি হয়। আর ব্যাপারটা টের পায় বক্তারাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes That Swerved Away",
          "bn": "দৃষ্টি কি ভুল দিকে গেল"
        },
        "p": [
          {
            "en": "The question does not end in 38:62. In 38:63 the speakers offer themselves two explanations: did we take them as a laughing-stock, or have our eyes swerved away from them? The Muyassar, explaining both verses together, reads the alternatives as: was our contempt for them and our mockery of them a mistake, or are they here with us in the Fire and our eyes have simply not fallen on them? Al-Baghawi bridges to the next verse in one clause: then they recalled that they used to mock these men.",
            "bn": "প্রশ্নটা ৩৮:৬২-তে শেষ হয় না। ৩৮:৬৩ আয়াতে বক্তারা নিজেরাই দুটি সম্ভাব্য কারণ দাঁড় করায়: আমরা কি তাদের নিয়ে অযথা ঠাট্টা করতাম, নাকি আমাদের চোখ তাদের দিক থেকে সরে গেছে? মুয়াসসার দুই আয়াত একসঙ্গে ব্যাখ্যা করে বিকল্প দুটিকে এভাবে পড়ে: তাদের তুচ্ছ করা আর তাদের নিয়ে উপহাস করা কি আমাদের ভুল ছিল? নাকি তারা আমাদের সঙ্গে আগুনেই আছে, শুধু আমাদের চোখে পড়ছে না? বাগাভী একটি বাক্যে পরের আয়াতের সঙ্গে যোগসূত্র টানেন: তারপর তাদের মনে পড়ল, এদের নিয়ে তারা ঠাট্টা করত।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, calls the second option wishful thinking: they try to console themselves that the men are somewhere in Hell, unseen. Then, he says, they find out that the believers are in the lofty levels of Paradise, and he points to 7:44, where the people of the Garden call out to the people of the Fire that they have found their Lord's promise true. Al-Qurtubi's Abu Jahl already knows the answer to his own question when he asks it: those are in al-Firdaws.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দ্বিতীয় বিকল্পটাকে বলে মনগড়া আশা। তারা নিজেদের সান্ত্বনা দিতে চায়, লোকগুলো হয়তো জাহান্নামেরই কোথাও আছে, শুধু দেখা যাচ্ছে না। তিনি বলেন, এরপর তারা জানতে পারবে মুমিনরা আছেন জান্নাতের উঁচু স্তরে। এখানে তিনি ৭:৪৪ আয়াতের দিকে ইশারা করেন, যেখানে জান্নাতবাসীরা জাহান্নামিদের ডেকে বলে, আমাদের রব যে ওয়াদা করেছিলেন, আমরা তা সত্য পেয়েছি। কুরতুবীর বর্ণনায় আবু জাহল প্রশ্ন করার সময়ই উত্তরটা জানে: ওরা তো ফিরদাউসে।"
          },
          {
            "en": "Al-Qurtubi then breaks off with a remark of his own: how strange the case of Abu Jahl, poor man. His son Ikrima accepted Islam, and his daughter Juwayriya, and his mother, and his brother, while he himself disbelieved. He closes with a line of verse about a light that lit the earth from east to west while the spot where the speaker's own foot stood stayed dark. The light had reached his own house, and he was the one who did not see it.",
            "bn": "এরপর কুরতুবী নিজের একটা মন্তব্যে থামেন: আবু জাহলের ব্যাপারটা কী আশ্চর্য, বেচারা! তার ছেলে ইকরিমা ইসলাম গ্রহণ করল, মেয়ে জুওয়াইরিয়াও। তার মা ইসলাম গ্রহণ করলেন, ভাইও। আর সে নিজে কুফরিতেই থেকে গেল। কুরতুবী শেষ করেন একটা কবিতার চরণ দিয়ে। এক আলো পূর্ব থেকে পশ্চিম পর্যন্ত পৃথিবী আলোকিত করেছে, অথচ কবির নিজের পা যেখানে, সে জায়গাটা অন্ধকারই রয়ে গেছে। আলো তার নিজের ঘর পর্যন্ত পৌঁছেছিল। দেখতে পায়নি শুধু সে নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Seat in the Fire's Gallery",
          "bn": "রায় দেওয়ার আসন আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: people already in the Fire, speaking after judgment, about men from their own past. It licenses nothing against any living person or community. The names the commentators attach belong to particular figures of the Prophet's time, and al-Qurtubi's own remark shows how little anyone can infer from family or tribe, since the household of the man he names came to Islam. No reader is given a seat in that scene, to look around and decide who is missing.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু সেটুকুই বলে, যা তাতে আছে: বিচার শেষে আগুনে থাকা কিছু মানুষ নিজেদের অতীতের কিছু লোককে নিয়ে কথা বলছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। তাফসীরকারেরা যেসব নাম জুড়েছেন, সেগুলো নবী ﷺ-এর যুগের নির্দিষ্ট কিছু মানুষের। কুরতুবীর নিজের মন্তব্যই দেখায়, বংশ বা গোত্র দেখে কিছু আন্দাজ করা কত অসার। যার নাম তিনি নেন, তার ঘরের লোকেরাই ইসলাম গ্রহণ করেছিল। কোনো পাঠককে সেই দৃশ্যে আসন দেওয়া হয়নি যে তিনি চারপাশে তাকিয়ে ঠিক করবেন, কে নেই।"
          },
          {
            "en": "Reading the verse that way would carry its own irony. The whole charge against the speakers is that they counted other people among the wicked, with certainty, in a matter that was never theirs to settle. To read this and then count some group in our own day among the people of the Fire repeats the mistake the verse records. No commentary consulted for this verse attaches a hadith to it, so none is cited here, and the sources consulted give no occasion of revelation for it.",
            "bn": "আয়াতটাকে ওভাবে পড়লে তাতেই একটা পরিহাস তৈরি হয়। বক্তাদের বিরুদ্ধে পুরো অভিযোগটাই তো এই: তারা নিশ্চিত হয়ে অন্যদের খারাপদের দলে গুনেছিল, অথচ সে ফয়সালা কখনোই তাদের হাতে ছিল না। এ আয়াত পড়ে আজকের কোনো দলকে জাহান্নামিদের মধ্যে গোনা মানে আয়াতে বর্ণিত সেই ভুলেরই পুনরাবৃত্তি। এই আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। দেখা উৎসগুলোতে এর কোনো শানে নুযূলও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Do I Count Low",
          "bn": "আমি কাদের নিচু ভাবি"
        },
        "p": [
          {
            "en": "The verse can be read as a warning about mockery, and the next verse names mockery outright. But its sharpest word is the verb of counting. Most people never mock anyone in public. Many rank others in private: by income, by family, by the work they do, by how they dress or pray, by the faults that happen to be visible. The speakers in the Fire were not unsure about these men. They were certain, and their certainty is exactly what the scene overturns.",
            "bn": "আয়াতটাকে উপহাসের বিরুদ্ধে সতর্কবাণী হিসেবে পড়া যায়, আর পরের আয়াত উপহাসের নাম সরাসরিই নেয়। তবু এর সবচেয়ে ধারালো শব্দ হলো গোনার ক্রিয়াটি। বেশির ভাগ মানুষ প্রকাশ্যে কাউকে ঠাট্টা করে না। কিন্তু মনে মনে অনেকেই অন্যদের মাপে। আয় দেখে, বংশ দেখে, পেশা দেখে, পোশাক বা নামাজের ধরন দেখে, চোখে পড়া দোষ দেখে। আগুনের ভেতরের বক্তারা এই লোকদের ব্যাপারে দ্বিধায় ছিল না। তারা ছিল নিশ্চিত। আর এই দৃশ্য উল্টে দেয় ঠিক সেই নিশ্চয়তাকেই।"
          },
          {
            "en": "A reader who takes the verse seriously can turn it on himself. Whom have I quietly filed among the worst? On what evidence, and how much of it did I actually see? If the people I count as low were honoured in the end, would my ranking have cost them anything, or only me? Al-Baghawi's phrase for the missing men, the poor among the believers, is a reminder that the people a society overlooks are not overlooked by Allah.",
            "bn": "যে পাঠক আয়াতটিকে গুরুত্ব দিয়ে পড়েন, তিনি প্রশ্নটা নিজের দিকে ফেরাতে পারেন। কাকে আমি চুপচাপ সবচেয়ে খারাপদের তালিকায় তুলে রেখেছি? কোন প্রমাণে? তার কতটুকু আমি নিজের চোখে দেখেছি? যাদের আমি নিচু ভাবি, শেষে যদি তারাই সম্মানিত হন, তবে আমার হিসাবে তাদের কী ক্ষতি হলো? ক্ষতিটা কি শুধু আমারই নয়? হারিয়ে যাওয়া লোকদের বাগাভী বলেন গরিব মুমিন। কথাটা মনে করিয়ে দেয়, সমাজ যাদের চোখে দেখে না, আল্লাহর দৃষ্টি থেকে তারা হারিয়ে যায় না।"
          },
          {
            "en": "The surah does not leave the reader in the Fire. Two verses later, 38:65 turns to the Prophet ﷺ: say, I am only a warner, and there is no god except Allah, the One, the Prevailing. The warner's task is to warn, not to sort people into their final places, and the verse that follows the quarrel puts the final count where it belongs. The question in 38:62 was asked too late by those who asked it. Read now, it can still change how I count.",
            "bn": "সূরাটি পাঠককে আগুনের ভেতরে রেখে যায় না। দুই আয়াত পরে ৩৮:৬৫ নবী ﷺ-কে বলে: বলুন, আমি তো কেবল একজন সতর্ককারী, আর এক ও অপ্রতিরোধ্য আল্লাহ ছাড়া কোনো ইলাহ নেই। সতর্ককারীর কাজ সতর্ক করা, মানুষকে তাদের শেষ ঠিকানায় ভাগ করে দেওয়া নয়। ঝগড়ার পরের আয়াতগুলো শেষ হিসাবটাকে রেখে দেয় তার আসল জায়গায়। ৩৮:৬২ আয়াতের প্রশ্নটা যারা করেছিল, তাদের জন্য তা এসেছিল অনেক দেরিতে। আজ পড়লে প্রশ্নটা এখনো আমার গোনার ধরন বদলে দিতে পারে।"
          }
        ]
      }
    ]
  },
  "38:63": {
    "sections": [
      {
        "h": {
          "en": "Two Guesses in Six Words",
          "bn": "ছয় শব্দে দুই অনুমান"
        },
        "p": [
          {
            "en": "A-ttakhadhnahum sikhriyyan am zaghat 'anhum al-absar: did we take them as a laughing-stock, or have our eyes swerved away from them? Six Arabic words finish a question that began in 38:62, where people in the Fire ask why they cannot see men they used to count among the worst. Who is speaking there and who is missing is taken up under that verse and is not retold here. This verse holds only the two explanations the speakers offer themselves, and the readings and grammar that shape them.",
            "bn": "আ-ত্তাখাযনাহুম সিখরিয়্যান আম যাগাত আনহুমুল আবসার: আমরা কি তাদের ঠাট্টার পাত্র বানিয়েছিলাম, নাকি আমাদের চোখ তাদের থেকে সরে গেছে? আরবিতে ছয়টি শব্দ। এগুলো সেই প্রশ্নের শেষাংশ, যার শুরু ৩৮:৬২ আয়াতে। সেখানে আগুনের বাসিন্দারা জানতে চায়, যাদের তারা সবচেয়ে খারাপদের দলে গুনত, সেই লোকদের কেন দেখা যাচ্ছে না। কারা বলছে আর কারা নেই, সে আলোচনা ওই আয়াতের অধীনে হয়েছে, এখানে আর ফিরিয়ে আনা হলো না। এ আয়াতে আছে কেবল দুটি ব্যাখ্যা, যা বক্তারা নিজেদের মনকে দেয়। সঙ্গে আছে কিরাআত আর ব্যাকরণের সেই প্রশ্নগুলো, যা এ দুটির চেহারা বদলে দেয়।"
          },
          {
            "en": "The two halves are joined by am, or, and they face different ways. Ibn Kathir glosses the first with a short phrase, ay fi'd-dunya, meaning in the world: the laughing happened there. On most of the readings below, the second describes the scene in which the speakers now stand, searching faces in the Fire. The very next verse, 38:64, steps outside the scene and calls all of it truth: the disputing of the people of the Fire. These six words are the last this passage gives the speakers to say.",
            "bn": "দুই অংশকে জুড়েছে 'আম', অর্থাৎ নাকি, আর দুটির মুখ দুই দিকে। প্রথম অংশের ব্যাখ্যায় ইবন কাসীর ছোট্ট একটি কথা বলেন: আই ফিদ-দুনইয়া, মানে দুনিয়াতে। ঠাট্টা হয়েছিল সেখানেই। নিচের বেশির ভাগ ব্যাখ্যায় দ্বিতীয় অংশটি বর্তমানের দৃশ্য, যেখানে বক্তারা আগুনের ভেতর দাঁড়িয়ে চেনা মুখ খুঁজছে। ঠিক পরের আয়াত, ৩৮:৬৪, দৃশ্যের বাইরে থেকে পুরোটাকে বলে সত্য: জাহান্নামিদের পারস্পরিক বিবাদ। এ অংশে বক্তাদের মুখে দেওয়া শেষ কথা এই ছয়টি শব্দই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hamza Sounded or Joined",
          "bn": "হামযা উচ্চারিত, না মিলিত"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that the readers differed over the first word. Most readers of Madina and Sham, with some of Kufa, pronounced a-ttakhadhnahum with the hamza sounded and opened, as a question. Most readers of Kufa and Basra, with some of Makka, joined it to the word before, so that the line runs min al-ashrari-ttakhadhnahum, as a statement. On that reading the clause stops asking and starts describing: men we used to count among the worst, whom we had taken as a laughing-stock.",
            "bn": "তাবারী শুরুতেই জানান, প্রথম শব্দটির পাঠে কারীদের মধ্যে মতভেদ আছে। মদীনা ও শামের অধিকাংশ কারী এবং কুফার কেউ কেউ পড়েছেন আ-ত্তাখাযনাহুম, হামযা উচ্চারণ করে, যবর দিয়ে, প্রশ্ন হিসেবে। কুফা ও বসরার অধিকাংশ কারী এবং মক্কার কেউ কেউ শব্দটিকে আগের শব্দের সঙ্গে মিলিয়ে পড়েছেন: মিনাল আশরারিত্তাখাযনাহুম। এভাবে পড়লে এটি আর প্রশ্ন থাকে না, হয়ে যায় বিবৃতি। বাক্যাংশটি তখন কিছু জিজ্ঞেস করে না, লোকগুলোর বর্ণনা দেয়: যাদের আমরা সবচেয়ে খারাপদের দলে গুনতাম, যাদের আমরা ঠাট্টার পাত্র বানিয়েছিলাম।"
          },
          {
            "en": "Al-Qurtubi names the readers. Joining it: Ibn Kathir of Makka, the reader and not the commentator, with al-A'mash, Abu 'Amr, Hamza and al-Kisa'i. Reading the question: Abu Ja'far, Shayba, Nafi', 'Asim and Ibn 'Amir. Al-Baghawi gives the joined reading to the people of Basra, Hamza and al-Kisa'i, who start the word with an i-sound when they begin a recitation there, and the question to everyone else, so his list leaves the Makkan reader on the question side. The text printed above carries the question hamza.",
            "bn": "কুরতুবী কারীদের নাম ধরে বলেন। মিলিয়ে পড়েছেন মক্কার ইবন কাসীর (ইনি কারী, তাফসীরকার ইবন কাসীর নন), সঙ্গে আ'মাশ, আবু আমর, হামযা ও কিসাঈ। প্রশ্ন হিসেবে পড়েছেন আবু জাফর, শায়বা, নাফি', আসিম ও ইবন আমির। বাগাভী মিলিয়ে পড়ার কিরাআত দেন বসরাবাসী, হামযা ও কিসাঈকে। এঁরা এ শব্দ দিয়ে তিলাওয়াত শুরু করলে আলিফে যের দেন। বাকি সবার পাঠ তাঁর মতে প্রশ্নবোধক। ফলে তাঁর তালিকায় মক্কার কারী পড়েন প্রশ্নের দলে। ওপরে ছাপা পাঠে প্রশ্নের হামযাটি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question After a Question",
          "bn": "প্রশ্নের পিঠে প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari prefers the joined reading, as a statement, and gives his reason: a question has already been asked just before it, in ma lana la nara, why do we not see. After that, a statement fits better. He still grants the question reading a sense that can be understood. As he says he has shown earlier, when a question carries wonder and rebuke, the Arabs sometimes put it as a question and sometimes bring it out as a statement. On his account, then, both readings can carry the same rebuke.",
            "bn": "তাবারী মিলিয়ে পড়া বিবৃতির পাঠটিকেই বেছে নেন, কারণও বলেন। ঠিক আগেই একটি প্রশ্ন এসে গেছে: মা লানা লা নারা, আমরা কেন দেখছি না? তার পরে বিবৃতিই বেশি মানায়। তবু প্রশ্নের পাঠকেও তিনি বোধগম্য অর্থ দেন। তাঁর ভাষায়, আগেই তিনি দেখিয়েছেন যে বিস্ময় আর ভর্ৎসনার প্রশ্নকে আরবরা কখনো প্রশ্নের আকারে বলে, কখনো বিবৃতির আকারে। তাঁর হিসাবে তাই দুই পাঠেই একই ভর্ৎসনা থাকতে পারে।"
          },
          {
            "en": "Al-Baghawi reports that ahl al-ma'ani, the scholars of meaning, also prefer the joined reading, because the speakers knew they had taken those men as a laughing-stock, so a real question does not fit. Those who read the question answer that it follows the wording, not the meaning, so as to balance the am that comes next. Al-Farra', quoted by both al-Baghawi and al-Qurtubi, calls it the kind of question whose meaning is rebuke and wonder. On that view it is asked by people who already know the answer.",
            "bn": "বাগাভী জানান, আহলুল মাআনী, অর্থাৎ যাঁরা শব্দের অর্থ ও বাক্যের মর্ম নিয়ে কাজ করেন, তাঁরাও মিলিয়ে পড়াকেই অগ্রাধিকার দেন। কারণ বক্তারা জানত, ওই লোকদের তারা ঠাট্টার পাত্র বানিয়েছিল। কাজেই সত্যিকারের প্রশ্ন এখানে খাপ খায় না। প্রশ্নের পাঠ যাঁরা পড়েন, তাঁদের জবাব: এ প্রশ্ন শব্দের গড়ন মেনে, অর্থ মেনে নয়, যাতে পরের 'আম'-এর সঙ্গে ভারসাম্য থাকে। বাগাভী ও কুরতুবী দুজনেই ফাররার কথা আনেন: এ সেই প্রশ্ন, যার অর্থ ভর্ৎসনা ও বিস্ময়। এ মত অনুযায়ী প্রশ্নকারীরা উত্তরটা আগে থেকেই জানে।"
          },
          {
            "en": "The choice also moves the pause. Al-Qurtubi explains that those who join the word do not stop at al-ashrar, since ittakhadhnahum is then a hal, a clause describing the men's state. An-Nahhas and as-Sijistani called it an adjective of rijal, men; Ibn al-Anbari called that an error, since an adjective, he said, is neither past nor future. Those who read the question stop at al-ashrar. Then am changes too: with the question, it weighs two options against each other; without it, al-Qurtubi and al-Baghawi both say it means bal, rather.",
            "bn": "পাঠ বদলালে থামার জায়গাও বদলায়। কুরতুবী বলেন, যাঁরা মিলিয়ে পড়েন তাঁরা আল-আশরারে থামেন না, কারণ তখন ইত্তাখাযনাহুম একটি হাল, অর্থাৎ লোকগুলোর অবস্থা বর্ণনা করা বাক্যাংশ। নাহহাস ও সিজিস্তানী একে বলেছেন রিজাল (পুরুষেরা) শব্দের বিশেষণ। ইবনুল আনবারী এটাকে ভুল বলেছেন, কারণ তাঁর মতে বিশেষণ অতীতও হয় না, ভবিষ্যৎও না। প্রশ্নের পাঠে আল-আশরারে থামতে হয়। তখন 'আম'-ও বদলে যায়। প্রশ্ন থাকলে এটি দুটি সম্ভাবনাকে পাশাপাশি রেখে মাপে। প্রশ্ন না থাকলে কুরতুবী ও বাগাভী দুজনেই বলেন, এর অর্থ 'বাল', বরং।"
          }
        ]
      },
      {
        "h": {
          "en": "Laughter, or Forced Labour",
          "bn": "ঠাট্টা, নাকি জোর খাটানো"
        },
        "p": [
          {
            "en": "The second word is also read two ways. Al-Qurtubi lists those who read sukhriyyan, with a damma: Abu Ja'far, Nafi', Shayba, al-Mufaddal, Hubayra, Yahya, al-A'mash, Hamza and al-Kisa'i. The rest read sikhriyyan, with a kasra, as printed above. He then quotes Abu 'Ubayda on the difference: whoever reads the kasra takes the word from hazu', mockery, and whoever reads the damma takes it from taskhir, pressing someone into service. In his list, 'Asim stands with the kasra. So the vowel decides whether the men had been a joke to the speakers or a tool in their hands.",
            "bn": "দ্বিতীয় শব্দটিও দুইভাবে পড়া হয়। কুরতুবী জানান, সীনে পেশ দিয়ে সুখরিয়্যান পড়েছেন আবু জাফর, নাফি', শায়বা, মুফাদ্দাল, হুবায়রা, ইয়াহইয়া, আ'মাশ, হামযা ও কিসাঈ। বাকিরা পড়েছেন যের দিয়ে সিখরিয়্যান, যেমনটা ওপরে ছাপা আছে। পার্থক্যটা তিনি বোঝান আবু উবায়দার কথায়: যে যের দিয়ে পড়ে, সে শব্দটি নেয় হুযু, অর্থাৎ ঠাট্টা থেকে। আর যে পেশ দিয়ে পড়ে, সে নেয় তাসখীর থেকে, মানে কাউকে জোর করে কাজে খাটানো। তাঁর তালিকা অনুযায়ী আসিম যেরের দলে। অর্থাৎ স্বরচিহ্নই ঠিক করে দেয়, লোকগুলো বক্তাদের কাছে ছিল হাসির খোরাক, নাকি খাটানোর হাতিয়ার।"
          },
          {
            "en": "At-Tabari reports the same distinction from a Basran scholar of Arabic whom he does not name. With the kasra, the word means mockery, laughing at someone. With the damma, it comes from sukhra, forced labour: they pressed those men into service, yastaskhirunahum, which is glossed in the same breath as yastadhillunahum, they kept them low. On the damma reading the charge inside the clause grows. The men had been worked and humbled, not only laughed at, and the speakers are now looking for the very people they had used.",
            "bn": "তাবারীও একই পার্থক্য তুলে ধরেন বসরার এক আরবিভাষাবিদের বরাতে, যাঁর নাম তিনি বলেননি। যের দিয়ে পড়লে অর্থ ঠাট্টা, কাউকে নিয়ে হাসাহাসি। পেশ দিয়ে পড়লে শব্দটি এসেছে সুখরা থেকে, অর্থাৎ জোর করে খাটানো। তারা ওই লোকদের খাটাত, ইয়াসতাসখিরূনাহুম, আর সঙ্গে সঙ্গেই তার ব্যাখ্যা: ইয়াসতাযিল্লূনাহুম, তাদের হেয় করে রাখত। পেশের পাঠে তাই বাক্যাংশের অভিযোগ ভারী হয়। লোকগুলোকে শুধু হাসির খোরাক বানানো হয়নি, খাটানো হয়েছে, নিচু করে রাখা হয়েছে। আর বক্তারা এখন খুঁজছে ঠিক সেই মানুষদেরই, যাদের তারা কাজে লাগিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Missed, Mistaken or Unseen",
          "bn": "হারানো, ভুল, না অদেখা"
        },
        "p": [
          {
            "en": "At-Tabari then gives the early glosses. Mujahid, through Ibn Abi Najih, explains the first half with a single word, akhta'nahum, we got them wrong, and the second as: or have our eyes swerved, so that we do not see them? Through Layth, Mujahid's gloss is shorter still: are they in the Fire, and we do not know their place? Al-Qurtubi gives Mujahid's wording as: we took them as a laughing-stock in the world and so we erred, or our eyes swerved from them and we did not know their place.",
            "bn": "এরপর তাবারী আগের যুগের ব্যাখ্যাগুলো আনেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ প্রথম অংশ বোঝান একটিমাত্র শব্দে: আখতা'নাহুম, তাদের ব্যাপারে আমরা ভুল করেছি। আর দ্বিতীয় অংশ: নাকি আমাদের চোখ সরে গেছে, তাই তাদের দেখছি না? লাইসের সূত্রে মুজাহিদের ব্যাখ্যা আরও ছোট: তারা কি আগুনেই আছে, আর আমরা তাদের জায়গা চিনছি না? কুরতুবী মুজাহিদের কথা আনেন এভাবে: দুনিয়ায় তাদের ঠাট্টার পাত্র বানিয়ে আমরা ভুল করেছি, নাকি আমাদের চোখ সরে গেছে, তাই তাদের জায়গা জানতে পারিনি।"
          },
          {
            "en": "Ad-Dahhak, also in at-Tabari, says these were people who used to mock Muhammad ﷺ and his companions. He and his companions were taken to the Garden and the mockers to the Fire, where they ask whether their eyes have swerved, so that they cannot tell where those men are. Qatada says they missed the people of the Garden: had they taken them as a laughing-stock in the world, or have the eyes swerved while those men are with them in the Fire? Al-Baghawi glosses zaghat as malat, turned aside, and records the view that the men are in the Fire but screened from sight.",
            "bn": "তাবারীতে দাহহাকের কথাও আছে। এরা ছিল এমন লোক, যারা মুহাম্মাদ ﷺ ও তাঁর সাহাবিদের নিয়ে ঠাট্টা করত। তাঁকে ও তাঁর সাহাবিদের নিয়ে যাওয়া হলো জান্নাতে, আর এদের আগুনে। সেখানে তারা বলে, আমাদের চোখ কি সরে গেছে, তাই জানি না তারা কোথায়? কাতাদা বলেন, তারা জান্নাতবাসীদের খুঁজে পায়নি। দুনিয়ায় কি তাদের ঠাট্টার পাত্র বানিয়েছিল, নাকি চোখ সরে গেছে, অথচ তারা সঙ্গেই আগুনে আছে? বাগাভী 'যাগাত'-এর অর্থ দেন মালাত, হেলে গেছে, পাশে সরে গেছে। তিনি এ মতও উল্লেখ করেন যে লোকগুলো আগুনেই আছে, কেবল চোখের আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Looked Past in the World",
          "bn": "দুনিয়াতেই চোখ এড়িয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Two other voices move the swerving eyes out of the Fire and back into the world. Al-Qurtubi quotes al-Hasan: kullu dhalika qad fa'alu, they did all of that. They took those men as a laughing-stock, and their eyes swerved away from them in the world, looking down on them. On this reading the am no longer separates two guesses about the present moment. Both halves describe the past, set side by side, and the speakers are confessing a pair of old habits rather than weighing where the missing men might be.",
            "bn": "আরও দুজনের ব্যাখ্যায় চোখ সরে যাওয়ার ঘটনা আগুন থেকে ফিরে যায় দুনিয়ায়। কুরতুবী হাসানের উক্তি আনেন: কুল্লু যালিকা কাদ ফাআলূ, এর সবই তারা করেছে। তারা ওই লোকদের ঠাট্টার পাত্র বানিয়েছিল, আবার দুনিয়াতেই তুচ্ছ জ্ঞান করে তাদের দিক থেকে চোখ ফিরিয়ে রেখেছিল। এ ব্যাখ্যায় 'আম' বর্তমান মুহূর্ত নিয়ে দুটি অনুমানকে আলাদা করে না। দুই অংশই অতীতের কথা, পাশাপাশি বসানো। বক্তারা তখন হারানো লোকদের সম্ভাব্য জায়গা মাপছে না, নিজেদের পুরোনো দুই অভ্যাসের কথা স্বীকার করছে।"
          },
          {
            "en": "Al-Baghawi gives a similar line from Ibn Kaysan: or were they better than us, and we did not know? Our eyes used to swerve from them in the world, and we did not count them as anything. Read this way, the swerving was not a failure of sight inside the Fire. It was a habit formed long before, of looking past certain people as if they were not there, and the laughter in the first half sits naturally beside it. The sources keep the reading in the world and the reading in the Fire side by side.",
            "bn": "বাগাভী একই ধাঁচের কথা আনেন ইবন কায়সান থেকে: নাকি তারা আমাদের চেয়ে ভালো ছিল, আর আমরা জানতাম না? দুনিয়ায় আমাদের চোখ তাদের এড়িয়ে যেত, আমরা তাদের কিছুই গণ্য করতাম না। এভাবে পড়লে চোখ সরে যাওয়া মানে আগুনের ভেতরে দেখতে না পাওয়া নয়। এ অনেক আগের এক অভ্যাস, কিছু মানুষের দিকে এমনভাবে তাকানো, যেন তারা সেখানে নেই-ই। প্রথম অংশের ঠাট্টাও স্বাভাবিকভাবেই বসে আছে তার পাশে। দুনিয়ার ব্যাখ্যা আর আগুনের ব্যাখ্যা, দুটোই সূত্রগুলোতে পাশাপাশি রাখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dye That Took Hold",
          "bn": "অন্তরে বসে যাওয়া রং"
        },
        "p": [
          {
            "en": "As-Sa'di frames their not seeing as a choice between two matters. Either we were mistaken in counting them among the wicked, and they were in fact among the good, our talk about them only mockery and ridicule. And this, he says, is what actually happened. He supports it with Allah's words to the people of the Fire in 23:109 and 23:110: a party of My servants used to say, our Lord, we have believed, so forgive us and have mercy on us, but you took them as a laughing-stock. The word there is sikhriyyan again.",
            "bn": "সা'দী তাদের দেখতে না পাওয়াকে দুটি সম্ভাবনার মাঝে রাখেন। হয় তাদের খারাপদের দলে গোনায় আমরা ভুল করেছি, আসলে তারা ভালোদের দলে, আর তাদের নিয়ে আমাদের কথাবার্তা ছিল নিছক ঠাট্টা-বিদ্রূপ। তিনি বলেন, বাস্তবে এটাই ঘটেছে। প্রমাণ হিসেবে আনেন জাহান্নামিদের উদ্দেশে আল্লাহর বাণী, ২৩:১০৯ ও ২৩:১১০: আমার বান্দাদের একদল বলত, হে আমাদের রব, আমরা ঈমান এনেছি, আমাদের ক্ষমা করো, আমাদের প্রতি দয়া করো; কিন্তু তোমরা তাদের ঠাট্টার পাত্র বানিয়েছিলে। সেখানেও শব্দটি সেই সিখরিয়্যান।"
          },
          {
            "en": "The second matter is that their eyes have missed them: the men are being punished alongside them, only unseen. His own phrase is tajawazathum absaruna, our eyes passed over them. As-Sa'di then offers two ways to account for their saying so. It may be what is truly in their hearts. The beliefs they held in the world, and how often they had consigned the people of faith to the Fire, took hold of their hearts and became a dye on them, a sibgha. They entered the Fire in that state, and said what they said.",
            "bn": "দ্বিতীয় সম্ভাবনা: আমাদের চোখ তাদের এড়িয়ে গেছে, তারা আমাদের সঙ্গেই শাস্তি পাচ্ছে, শুধু চোখে পড়ছে না। তাঁর নিজের ভাষায়: তাজাওয়াযাতহুম আবসারুনা, আমাদের চোখ তাদের পেরিয়ে চলে গেছে। এমন কথা তারা কেন বলবে, তার দুটি ব্যাখ্যা দেন সা'দী। হতে পারে, এটাই তাদের মনের আসল বিশ্বাস। দুনিয়ায় যে আকীদা তারা পোষণ করত, আর ঈমানদারদের তারা যতবার জাহান্নামি বলে রায় দিয়েছে, সেসব তাদের অন্তরে গেঁথে গিয়ে রঙের মতো বসে গিয়েছিল। আরবিতে শব্দটি সিবগা। সেই অবস্থাতেই তারা আগুনে ঢুকেছে, আর যা বলার তা-ই বলেছে।"
          },
          {
            "en": "Or, he says, their words are tamwih, a false gloss: as they dressed things up in the world, they dress them up even in the Fire. That, in his reading, is why the people of al-A'raf say to the people of the Fire in 7:49: are these the ones you swore Allah would not reach with mercy? Ibn Kathir treats the same guess as a comfort they cannot have: yusallun anfusahum bil-muhal, they console themselves with the impossible. Then they learn the men are in the high ranks, and he points to 7:44 to 7:49.",
            "bn": "অথবা, তিনি বলেন, এ কথা তামবীহ, অর্থাৎ মিথ্যাকে সাজিয়ে সত্যের মতো দেখানো। দুনিয়ায় যেমন তারা সাজিয়ে কথা বলত, আগুনে গিয়েও তেমনি বলছে। তাঁর মতে এ কারণেই ৭:৪৯ আয়াতে আ'রাফবাসীরা জাহান্নামিদের বলে: এরাই কি তারা, যাদের সম্পর্কে তোমরা কসম খেয়ে বলতে, আল্লাহ এদের কাছে রহমত পৌঁছাবেন না? ইবন কাসীর একই অনুমানকে দেখেন এমন সান্ত্বনা হিসেবে, যা পাওয়ার নয়: ইউসাল্লূনা আনফুসাহুম বিল-মুহাল, অসম্ভব দিয়ে তারা নিজেদের প্রবোধ দেয়। তারপর তারা জানতে পারে, ওই লোকেরা উঁচু মর্যাদায় আছে। এখানে তিনি ৭:৪৪ থেকে ৭:৪৯ আয়াতের দিকে ইঙ্গিত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Answer, Given Now",
          "bn": "প্রথম উত্তরটা এখনই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what people already in the Fire say, as the verse itself names them, after judgment has been given. It sorts no one into the Fire, and gives no reader leave to look at a living person or community and guess who will be present or missing on that Day. The scene is told so that it can be heard in time, not so that anyone can be placed inside it. None of the commentaries fetched for this verse attaches a hadith to it, so none is cited here, and none of them gives an occasion of revelation for it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় তাদের কথা, যারা বিচার শেষে আগুনে পৌঁছে গেছে, যেভাবে আয়াত নিজেই তাদের পরিচয় দেয়। এটি কাউকে আগুনের দলে ভাগ করে দেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের দিকে তাকিয়ে সেদিন কে থাকবে আর কে থাকবে না, তা আন্দাজ করার অনুমতিও কোনো পাঠককে দেয় না। দৃশ্যটা শোনানো হয়েছে যাতে সময় থাকতে শোনা যায়, কাউকে তার ভেতরে বসিয়ে দেওয়ার জন্য নয়। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। শানে নুযূলও কেউ উল্লেখ করেননি।"
          },
          {
            "en": "Read side by side, the commentators leave a quiet lesson. On as-Sa'di's account, the first guess, we were wrong about them, was the true one, yet the speakers set a second beside it. On al-Hasan's and Ibn Kaysan's, their eyes had been sliding past those men long before. Both point back to the world, where looking again can still change something. A reader can give the first answer while it helps: I was wrong about him; I laughed where I should have looked. Then 38:64 closes the scene, and 38:65 turns to the warner.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি পড়লে একটা নীরব শিক্ষা মেলে। সা'দীর হিসাবে প্রথম অনুমানটাই সত্য ছিল, তাদের ব্যাপারে আমরা ভুল করেছি। তবু বক্তারা তার পাশে আরেকটা অনুমান বসিয়ে দিয়েছে। হাসান আর ইবন কায়সানের মতে তাদের চোখ বহু আগে থেকেই ওই লোকদের এড়িয়ে যেত। দুটি কথাই দেখিয়ে দেয় দুনিয়ার দিকে, যেখানে নতুন করে তাকালে এখনো কিছু বদলায়। পাঠক প্রথম উত্তরটা দিতে পারেন এখনই, যখন তাতে কাজ হয়: তার ব্যাপারে আমি ভুল করেছিলাম, যেখানে তাকানো উচিত ছিল সেখানে হেসেছি। তারপর ৩৮:৬৪ দৃশ্যটা শেষ করে, আর ৩৮:৬৫ ফেরে সতর্ককারীর দিকে।"
          }
        ]
      }
    ]
  },
  "38:65": {
    "sections": [
      {
        "h": {
          "en": "Eleven Words After the Quarrel",
          "bn": "বাগবিতণ্ডার পরে এগারোটি শব্দ"
        },
        "p": [
          {
            "en": "The verse has eleven Arabic words and two clauses. Qul innama ana mundhir: say, I am only a warner. Then wa ma min ilahin illa Allahu al-Wahidu al-Qahhar: and there is no god except Allah, the One, the Subduer. It comes straight after 38:64, which closes the scene of the people of the Fire blaming one another with the words: that is truth, the quarrelling of the people of the Fire. The camera, so to speak, leaves the Fire and returns to the Prophet ﷺ and his listeners.",
            "bn": "আয়াতে আরবি শব্দ ১১টি, বাক্যাংশ দুটি। কুল ইন্নামা আনা মুনযির: বলুন, আমি তো কেবল একজন সতর্ককারী। তারপর ওয়া মা মিন ইলাহিন ইল্লাল্লাহুল ওয়াহিদুল কাহহার: আর আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক, পরাক্রান্ত। আয়াতটি আসে ঠিক ৩৮:৬৪-এর পরে। সেখানে জাহান্নামবাসীদের পরস্পরকে দোষারোপের দৃশ্য শেষ হয় এই কথায়: জাহান্নামবাসীদের এই বাগবিতণ্ডা নিশ্চিত সত্য। দৃশ্যটা তখন আগুন ছেড়ে ফিরে আসে নবী ﷺ আর তাঁর শ্রোতাদের কাছে।"
          },
          {
            "en": "Ma'arif al-Qur'an, which treats this verse together with the next three, gives the turn a place in the surah's plan. The real objective of the surah, it says, was to affirm the prophethood of the Prophet ﷺ and answer what the disbelievers said. The stories of earlier prophets comforted him and gave the deniers a lesson; then the end of the believers and of the disbelievers was set side by side. In the concluding part, it says, the text reverts to the main purpose, with the necessary arguments and a compassionate invitation to believe.",
            "bn": "মাআরিফুল কুরআন এ আয়াতকে পরের তিনটি আয়াতের সঙ্গে একসঙ্গে আলোচনা করে, আর সূরার নকশায় এই মোড়ের জায়গা দেখিয়ে দেয়। তার মতে সূরার আসল লক্ষ্য ছিল নবী ﷺ-এর নবুওয়াত প্রতিষ্ঠা করা এবং কাফিরদের কথার জবাব দেওয়া। আগের নবীদের কাহিনি তাঁকে সান্ত্বনা দিয়েছে, অস্বীকারকারীদের দিয়েছে শিক্ষা। এরপর পাশাপাশি রাখা হয়েছে মুমিন আর কাফিরের পরিণাম। শেষ অংশে, মাআরিফুল কুরআন বলে, কুরআন আবার ফিরে আসে মূল লক্ষ্যে। সঙ্গে থাকে প্রয়োজনীয় যুক্তি আর ঈমানের দিকে মমতাভরা আহ্বান।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Those Who Denied",
          "bn": "যারা অস্বীকার করেছিল তাদের উদ্দেশে"
        },
        "p": [
          {
            "en": "The verse opens with a command, qul, say, and the commentators fill in who was to hear it. At-Tabari has Allah tell His Prophet: say, O Muhammad, to the polytheists of your people, and then has the warner address them directly, I am a warner to you, O company of Quraysh. Al-Baghawi says the same in fewer words: say, O Muhammad, to the polytheists of Makkah. The Muyassar keeps it general: say, O Messenger, to your people.",
            "bn": "আয়াত শুরু হয় একটি আদেশ দিয়ে, কুল, বলুন। কারা শুনবে, তাফসীরকারেরা তা খুলে বলেন। তাবারীর বর্ণনায় আল্লাহ তাঁর নবীকে বলছেন: হে মুহাম্মাদ, আপনার কওমের মুশরিকদের বলুন। তারপর সতর্ককারী সরাসরি তাদের সম্বোধন করেন: হে কুরাইশ সম্প্রদায়, আমি তোমাদের জন্য সতর্ককারী। বাগাভী একই কথা বলেন আরও সংক্ষেপে: হে মুহাম্মাদ, মক্কার মুশরিকদের বলুন। মুয়াসসার কথাটা সাধারণ রাখে: হে রাসূল, আপনার কওমকে বলুন।"
          },
          {
            "en": "Ibn Kathir describes the hearers by what they did: those who disbelieved in Allah, associated others with Him and denied His Messenger. As-Sa'di adds a circumstance. Say this, he writes, to these deniers if they demand from you what is not yours and not in your hand. On his reading the sentence is an answer to a pressure: people asked the Prophet ﷺ for things only Allah could give, and the reply marks out what his office held and what it did not.",
            "bn": "ইবন কাসীর শ্রোতাদের পরিচয় দেন তাদের কাজ দিয়ে: যারা আল্লাহকে অস্বীকার করেছে, তাঁর সঙ্গে শরিক করেছে, আর তাঁর রাসূলকে মিথ্যা বলেছে। সা'দী একটা প্রেক্ষাপট যোগ করেন। তিনি লেখেন, এই অস্বীকারকারীরা যদি আপনার কাছে এমন কিছু চায় যা আপনার নয়, আপনার হাতেও নেই, তখন এ কথা বলুন। তাঁর পাঠে বাক্যটি এক চাপের জবাব। লোকেরা নবী ﷺ-এর কাছে এমন জিনিস চাইত যা কেবল আল্লাহই দিতে পারেন। উত্তরটা স্পষ্ট করে দেয়, তাঁর দায়িত্বে কী ছিল আর কী ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Innama Holds Back",
          "bn": "ইন্নামা শব্দের সীমারেখা"
        },
        "p": [
          {
            "en": "Innama narrows: only, nothing more than. The commentators hear two edges in it. Ibn Kathir's paraphrase turns it against the deniers' talk: I am a warner, I am not as you claim. He does not say here what they claimed. The surah has already recorded it at 38:4, where the disbelievers call him a magician and a liar; that verse, and their wonder that a warner came from among themselves, has its own article, and the material is not repeated here.",
            "bn": "ইন্নামা শব্দটি সীমা টানে: কেবল, এর বেশি কিছু নয়। তাফসীরকারেরা এর মধ্যে দুটি দিক শোনেন। ইবন কাসীরের ব্যাখ্যায় শব্দটি অস্বীকারকারীদের কথার জবাব: আমি একজন সতর্ককারী, তোমরা যেমন দাবি করো তেমন নই। তাদের দাবিটা কী, তিনি এখানে বলেন না। সূরা নিজেই তা ৩৮:৪ আয়াতে লিখে রেখেছে: সেখানে কাফিররা তাঁকে জাদুকর ও মিথ্যাবাদী বলে। সেই আয়াত নিয়ে, আর নিজেদের মধ্য থেকেই সতর্ককারী আসায় তাদের বিস্ময় নিয়ে, আলাদা প্রবন্ধ আছে। তাই সে আলোচনা এখানে আর ফিরিয়ে আনা হলো না।"
          },
          {
            "en": "As-Sa'di hears the other edge, the limit of the role. I am only a warner, he paraphrases: this is the end of what I have, and as for the matter, it belongs to Allah. Then he fills the role in: but I command you and forbid you, I urge you to good and restrain you from evil. Whoever is guided, it is for himself, and whoever strays, it is against himself. On this reading innama is no shrug. It names a real task and refuses a false one.",
            "bn": "সা'দী শোনেন অন্য দিকটা, দায়িত্বের সীমা। তাঁর ব্যাখ্যায় কথাটা এমন: আমার কাছে যা আছে তা এটুকুই, আর বিষয়ের ফয়সালা আল্লাহর হাতে। তারপর তিনি দায়িত্বটা ভরে দেন: তবে আমি তোমাদের আদেশ করি, নিষেধ করি, ভালোর দিকে উৎসাহ দিই, মন্দ থেকে ফেরাই। যে হিদায়াত পায়, নিজের জন্যই পায়। যে পথ হারায়, তার দায় তার নিজের উপর। এ পাঠে ইন্নামা দায় এড়ানোর শব্দ নয়। একটি সত্যিকারের দায়িত্বের নাম দেয়, আর একটি মিথ্যা দাবি ফিরিয়ে দেয়।"
          },
          {
            "en": "The surah returns to the same title five verses later. In 38:70 the Prophet ﷺ is again given words to say: it has not been revealed to me except that I am a clear warner, nadhirun mubin. The two verses frame a short passage, with 38:67 to 38:69 between them about great news from which the hearers turn away and an assembly on high of which he had no knowledge but by revelation. Ibn Kathir's English abridgement, which reads these verses as one passage, glosses that knowledge as coming only through revelation.",
            "bn": "পাঁচ আয়াত পরে সূরা আবার একই উপাধিতে ফেরে। ৩৮:৭০ আয়াতে নবী ﷺ-কে আবার বলার কথা দেওয়া হয়: আমার কাছে কেবল এই ওহি আসে যে আমি একজন স্পষ্ট সতর্ককারী, নাযীরুম মুবীন। এ দুটি আয়াত একটি ছোট অংশকে দুই দিক থেকে ঘিরে রাখে। মাঝে ৩৮:৬৭ থেকে ৩৮:৬৯ আয়াতে আছে এক মহাসংবাদের কথা, শ্রোতারা যা থেকে মুখ ফিরিয়ে নেয়। আর আছে ঊর্ধ্বজগতের এক সভার কথা, ওহি ছাড়া যার কোনো জ্ঞান তাঁর ছিল না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াতগুলো একসঙ্গে পড়ে, আর বলে যে সেই জ্ঞান এসেছে শুধু ওহির মাধ্যমে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning That Points to Repentance",
          "bn": "যে সতর্কবাণী তওবার পথ দেখায়"
        },
        "p": [
          {
            "en": "What does a mundhir do? Al-Baghawi and al-Qurtubi both gloss the word as mukhawwif, one who makes people afraid. Al-Qurtubi completes the phrase: one who makes them fear the punishment of Allah, for whoever disobeys Him, and he notes that the word has been explained earlier. The Muyassar names the cause: I am a warner to you of Allah's punishment, lest it fall upon you, because of your disbelief in Him. In each gloss the fear has an object, and the object is a consequence, not a mood.",
            "bn": "মুনযির কী করেন? বাগাভী আর কুরতুবী দুজনেই শব্দটির অর্থ করেন মুখাওয়িফ, যিনি ভয় দেখান। কুরতুবী বাক্যটা পূর্ণ করেন: যে আল্লাহর নাফরমানি করে, তাকে যিনি আল্লাহর শাস্তির ভয় দেখান। তিনি এ-ও জানিয়ে দেন যে শব্দটির ব্যাখ্যা আগেই এসেছে। মুয়াসসার কারণটা বলে দেয়: আমি তোমাদের আল্লাহর শাস্তি সম্পর্কে সতর্ক করছি, তোমাদের কুফরির কারণে তা যেন তোমাদের উপর নেমে না আসে। প্রতিটি ব্যাখ্যায় ভয়ের একটা নির্দিষ্ট বিষয় আছে। সেটা কোনো মেজাজ নয়, কাজের পরিণাম।"
          },
          {
            "en": "At-Tabari carries the warning one step further. I am a warner to you, he paraphrases, ahead of a severe punishment; I warn you of Allah's punishment and His anger, lest it descend on you for your disbelief in Him. So beware of it, and get ahead of its arrival with repentance, bi't-tawba. The warning in his reading is not a verdict already passed. It is given while the outcome can still be changed, and it names the way to change it.",
            "bn": "তাবারী সতর্কবাণীকে আরও এক ধাপ এগিয়ে নেন। তাঁর ব্যাখ্যায় কথাটা এমন: কঠিন শাস্তি আসার আগে আমি তোমাদের সতর্ককারী। তোমাদের কুফরির কারণে আল্লাহর শাস্তি আর তাঁর ক্রোধ যেন তোমাদের উপর নেমে না আসে, সে বিষয়ে আমি সাবধান করছি। কাজেই সাবধান হও, আর তা আসার আগেই তওবা করে নাও। তাঁর পাঠে সতর্কবাণী আগেভাগে ঘোষিত রায় নয়। তা আসে এমন সময়ে, যখন পরিণাম এখনো বদলানো যায়। সঙ্গে বদলানোর পথটাও বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Ilah Means",
          "bn": "ইলাহ বলতে কী বোঝায়"
        },
        "p": [
          {
            "en": "The second clause denies every god but one, and the commentators begin by saying what ilah means. Al-Qurtubi gives a single word: ma'bud, one who is worshipped. As-Sa'di sharpens it: no one is taken as a god and worshipped rightfully except Allah. The Muyassar says the same in its own words: there is no god deserving of worship except Allah alone. The denial, then, is not that people worship nothing else. It is that nothing else has a right to that worship.",
            "bn": "দ্বিতীয় বাক্যাংশ একজন ছাড়া সব ইলাহকে অস্বীকার করে। তাফসীরকারেরা শুরু করেন ইলাহ শব্দের অর্থ দিয়ে। কুরতুবী একটি শব্দেই বলেন: মা'বুদ, যার ইবাদত করা হয়। সা'দী আরও স্পষ্ট করেন: ন্যায্যভাবে ইলাহ হিসেবে গ্রহণ ও ইবাদতের যোগ্য আল্লাহ ছাড়া কেউ নেই। মুয়াসসার নিজের ভাষায় একই কথা বলে: একমাত্র আল্লাহ ছাড়া ইবাদতের হকদার কোনো ইলাহ নেই। সুতরাং অস্বীকারটা এ নয় যে মানুষ আর কিছুর ইবাদত করে না। কথা হলো, সেই ইবাদতের অধিকার আর কারও নেই।"
          },
          {
            "en": "At-Tabari defines the word by two rights at once: an object of worship for whom worship is fitting, and to whom lordship, rububiyya, properly belongs. He then describes Allah as the One to whom everything submits and whom every creature worships. He ends the passage with a contrast: this One, whose attributes are these, is the God beside whom there is no god, not that which owns nothing, and neither harms nor benefits. He does not name the idols; the contrast describes them.",
            "bn": "তাবারী শব্দটির সংজ্ঞা দেন একসঙ্গে দুটি অধিকার দিয়ে: এমন মা'বুদ, যাঁর জন্য ইবাদত শোভা পায়, আর রুবুবিয়্যাত বা প্রভুত্ব যাঁর প্রাপ্য। এরপর তিনি আল্লাহর বর্ণনা দেন: সবকিছু যাঁর কাছে নত হয়, প্রতিটি সৃষ্টি যাঁর ইবাদত করে। আলোচনার শেষে তিনি একটা তুলনা টানেন। যাঁর গুণ এমন, তিনিই সেই ইলাহ যিনি ছাড়া আর কোনো ইলাহ নেই। সে নয়, যার কিছুরই মালিকানা নেই, যে ক্ষতিও করতে পারে না, উপকারও না। মূর্তিগুলোর নাম তিনি নেন না। তুলনাটাই তাদের পরিচয় দিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The One, the Subduer",
          "bn": "এক, সর্বজয়ী"
        },
        "p": [
          {
            "en": "The verse closes on two names, al-Wahid and al-Qahhar. For al-Wahid, the One, the glosses run from short to full. Al-Qurtubi: the One who has no partner. At-Tabari: the One for whom it is not fitting to have a partner in His dominion, nor a consort. The Muyassar widens it to everything about Him: He is alone in His greatness, His names, His attributes and His acts. Oneness here is not only a count. It is that nothing shares what is His.",
            "bn": "আয়াত শেষ হয় দুটি নামে, আল-ওয়াহিদ ও আল-কাহহার। আল-ওয়াহিদ, অর্থাৎ এক। এর ব্যাখ্যাগুলো সংক্ষিপ্ত থেকে ক্রমে পূর্ণ হয়েছে। কুরতুবী বলেন: যাঁর কোনো শরিক নেই। তাবারী বলেন: তাঁর রাজত্বে কোনো শরিক থাকা তাঁর জন্য শোভা পায় না, কোনো সঙ্গিনী থাকাও না। মুয়াসসার কথাটা ছড়িয়ে দেয় তাঁর সবকিছুতে: তিনি তাঁর মহত্ত্বে, তাঁর নামে, তাঁর গুণে এবং তাঁর কাজে একক। এখানে একত্ব শুধু সংখ্যার হিসাব নয়। তাঁর যা, তাতে আর কেউ ভাগ বসায় না।"
          },
          {
            "en": "Al-Qahhar is glossed with its own verb, qahara. Ibn Kathir explains it in one line: He alone has subdued everything and overcome it, qahara kulla shay'in wa ghalabahu. The Muyassar uses nearly the same words: the Subduer who has subdued everything and overcome it. At-Tabari ties the name to power: the Subduer of everything below Him, by His might. The English abridgement of Ibn Kathir renders the name the Irresistible and paraphrases it as having subjugated and controlled everything.",
            "bn": "আল-কাহহার নামের ব্যাখ্যা আসে তারই ক্রিয়া কাহারা দিয়ে। ইবন কাসীর এক লাইনে ব্যাখ্যা দেন: তিনি একাই সবকিছুকে পরাভূত করেছেন এবং সবকিছুর উপর বিজয়ী হয়েছেন, কাহারা কুল্লা শাইয়িন ওয়া গালাবাহু। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে: সেই পরাক্রান্ত, যিনি সবকিছুকে দমন করেছেন ও সবকিছুর উপর জয়ী হয়েছেন। তাবারী নামটিকে জুড়ে দেন ক্ষমতার সঙ্গে: নিজের কুদরতে তিনি তাঁর নিচের সবকিছুর উপর পরাক্রান্ত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ নামটির অনুবাদ করে the Irresistible, অর্থাৎ যাঁকে কেউ ঠেকাতে পারে না, আর বলে যে তিনি সবকিছুকে বশীভূত ও নিয়ন্ত্রণ করেছেন।"
          },
          {
            "en": "The next verse, 38:66, continues the sentence the Prophet ﷺ is told to say: Lord of the heavens and the earth and whatever is between them, the Mighty, the Forgiving. At-Tabari reads straight across the verse break, glossing Lord as Owner of the heavens and the earth and the creation between them. Ibn Kathir's abridgement adds, on al-'Aziz al-Ghaffar, that He is Oft-Forgiving as well as Almighty. The verse that names the Subduer is followed at once by one that names the Forgiver.",
            "bn": "পরের আয়াত, ৩৮:৬৬, নবী ﷺ-কে যে বাক্য বলতে বলা হয়েছে সেটিই চালিয়ে যায়: আকাশ, পৃথিবী আর দুয়ের মাঝে যা কিছু আছে তার রব, মহাপরাক্রমশালী, পরম ক্ষমাশীল। তাবারী আয়াতের সীমা পেরিয়ে একটানা পড়েন। রব শব্দের অর্থ করেন আকাশ, পৃথিবী আর এ দুয়ের মাঝের সৃষ্টির মালিক। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ আল-আযীযুল গাফফার প্রসঙ্গে যোগ করে: তিনি মহাপরাক্রমশালী, আবার পরম ক্ষমাশীলও। যে আয়াত পরাক্রান্তের নাম নেয়, তার পরের আয়াতই নাম নেয় ক্ষমাশীলের।"
          }
        ]
      },
      {
        "h": {
          "en": "Argument, Description or Prophethood",
          "bn": "যুক্তি, বর্ণনা, নাকি নবুওয়াত"
        },
        "p": [
          {
            "en": "On the role of the two names the sources do not read alike. As-Sa'di treats them as an argument. Al-Wahid al-Qahhar, he writes, is an affirmation of Allah's divinity by a decisive proof, burhan qati': His oneness and His subduing of everything. Subduing is inseparable from oneness, he explains, so there can never be two subduers equal in their subduing. On his reading the names do not merely describe the one God; they show why there cannot be another.",
            "bn": "দুটি নামের ভূমিকা নিয়ে উৎসগুলো একভাবে পড়ে না। সা'দী এগুলোকে যুক্তি হিসেবে দেখেন। তিনি লেখেন, আল-ওয়াহিদুল কাহহার নাম দুটি এক অকাট্য প্রমাণ, বুরহান কাতি', দিয়ে আল্লাহর উলূহিয়্যাত প্রতিষ্ঠা করে। সেই প্রমাণ হলো তাঁর একত্ব, আর সবকিছুর উপর তাঁর পরাক্রম। তাঁর ব্যাখ্যা: পরাক্রম একত্ব থেকে আলাদা হয় না। তাই সমান পরাক্রমের দুজন পরাক্রান্ত কখনো থাকতে পারে না। তাঁর পাঠে নাম দুটি শুধু একমাত্র আল্লাহর বর্ণনা দেয় না, আরেকজন যে থাকতেই পারে না, তা-ও দেখিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir and the Muyassar gloss the same names as description: who He is, the One who has subdued everything. In the text consulted, neither frames them as a proof. At-Tabari reads them as part of a portrait that runs on into 38:66 and ends in his contrast with what can neither harm nor benefit. Ma'arif al-Qur'an, reading the passage as a whole, places its weight elsewhere: on the confirmation of the Prophet's prophethood, which it calls the surah's main purpose, presented along with the necessary arguments.",
            "bn": "ইবন কাসীর ও মুয়াসসার একই নাম দুটিকে ব্যাখ্যা করেন বর্ণনা হিসেবে: তিনি কে, সেই এক, যিনি সবকিছুকে পরাভূত করেছেন। যে পাঠ আনা হয়েছে, তাতে তাঁদের কেউই এগুলোকে প্রমাণ হিসেবে দাঁড় করান না। তাবারীর কাছে নাম দুটি এক ছবির অংশ। সেই ছবি ৩৮:৬৬ পর্যন্ত গড়ায়, আর শেষ হয় তাঁর সেই তুলনায়: যা ক্ষতিও করতে পারে না, উপকারও না, তার সঙ্গে আল্লাহর তুলনা। মাআরিফুল কুরআন অংশটিকে একসঙ্গে পড়ে, আর ভার রাখে অন্য জায়গায়। তার মতে মূল কথা নবী ﷺ-এর নবুওয়াতের সত্যতা, যাকে সে সূরার প্রধান উদ্দেশ্য বলে। সঙ্গে থাকে প্রয়োজনীয় যুক্তি।"
          },
          {
            "en": "The sources consulted agree on what the clause says; they differ on what it is doing. For as-Sa'di it argues, for Ibn Kathir and the Muyassar it describes, and for Ma'arif al-Qur'an it serves the surah's case for the messenger. At-Tabari, for his part, joins the warning to Quraysh with the portrait and the contrast, without calling the names a proof. The article takes no side between these readings.",
            "bn": "যে উৎসগুলো আনা হয়েছে, বাক্যাংশটি কী বলছে তা নিয়ে সবাই একমত। পার্থক্য হলো, বাক্যাংশটি কী কাজ করছে তা নিয়ে। সা'দীর কাছে এটি যুক্তি দেয়। ইবন কাসীর ও মুয়াসসারের কাছে বর্ণনা দেয়। মাআরিফুল কুরআনের কাছে রাসূলের পক্ষে সূরার দাবিকে এগিয়ে নেয়। তাবারী কুরাইশের প্রতি সতর্কবাণীকে মিলিয়ে দেন সেই ছবি আর তুলনার সঙ্গে, তবে নাম দুটিকে প্রমাণ বলেন না। এ প্রবন্ধ এই পাঠগুলোর কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing the Warner Today",
          "bn": "আজকের পাঠকের কানে সতর্কবাণী"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith or an occasion of revelation to it, so none is given here. A word is also needed on the hearers. The verse addresses, through the Prophet ﷺ, the polytheists of his own people whom at-Tabari and al-Baghawi name. It speaks only of what it names, and it licenses nothing against any living person or community. The warning was handed over as speech, to be said plainly and left with the listener, as as-Sa'di's whoever is guided, it is for himself makes clear.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস বা নাজিলের প্রেক্ষাপট জুড়ে দেয়নি, তাই এখানেও কিছু দেওয়া হলো না। শ্রোতাদের নিয়েও একটা কথা বলা দরকার। নবী ﷺ-এর মাধ্যমে আয়াতটি সম্বোধন করে তাঁর নিজের কওমের মুশরিকদের, তাবারী ও বাগাভী যাদের কথা স্পষ্ট করে বলেন। আয়াত কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। সতর্কবাণী তুলে দেওয়া হয়েছিল কথা হিসেবে: তা স্পষ্ট করে বলা হবে, তারপর শ্রোতার হাতে ছেড়ে দেওয়া হবে। সা'দীর কথাটাই তা পরিষ্কার করে দেয়: যে হিদায়াত পায়, সে নিজের জন্যই পায়।"
          },
          {
            "en": "For a reader now, the first clause sets a measure for anyone who passes on a reminder. As-Sa'di's reading gives the role its two sides: say it, command and forbid, urge and restrain, and leave the outcome where it belongs. A person who reminds others is not answerable for their hearts. At-Tabari's reading gives the listener's side: a warning heard in time is an invitation to repent before the matter is settled. Both readings treat the warning as a mercy delivered while it can still be acted on.",
            "bn": "আজকের পাঠকের জন্য প্রথম বাক্যাংশ একটা মাপকাঠি ঠিক করে দেয়, যিনিই অন্যকে উপদেশ দেন তাঁর জন্য। সা'দীর পাঠে দায়িত্বের দুটি দিক: কথাটা বলুন, আদেশ ও নিষেধ করুন, উৎসাহ দিন ও বিরত রাখুন, আর পরিণাম রেখে দিন যাঁর হাতে তা আছে তাঁর কাছে। যিনি মনে করিয়ে দেন, অন্যের অন্তরের জবাবদিহি তাঁর নয়। তাবারীর পাঠ দেখায় শ্রোতার দিক। সময় থাকতে শোনা সতর্কবাণী আসলে ফয়সালা হয়ে যাওয়ার আগে তওবার ডাক। দুই পাঠেই সতর্কবাণী এক রহমত, যা পৌঁছায় এমন সময়ে, যখন এখনো তার উপর আমল করা যায়।"
          },
          {
            "en": "The second clause turns the question inward. If there is no god but the One who has subdued everything, then whatever else holds my fear, my hope or my obedience owns nothing in the end, in at-Tabari's phrase, neither harming nor benefiting. The names that follow in 38:66 keep the balance: the Subduer is also the Forgiver. Read that way, the verse asks two things of the reader. Is the warning heard while there is still time? And which god, in the daily choices that show it, is actually being served?",
            "bn": "দ্বিতীয় বাক্যাংশ প্রশ্নটা ভেতরের দিকে ফেরায়। সবকিছুকে যিনি পরাভূত করেছেন, সেই একমাত্র সত্তা ছাড়া যদি আর কোনো ইলাহ না থাকে, তবে আমার ভয়, আশা বা আনুগত্য আর যা কিছু দখল করে আছে, শেষ পর্যন্ত তার হাতে কিছুই নেই। তাবারীর ভাষায়, সে ক্ষতিও করতে পারে না, উপকারও না। ৩৮:৬৬ আয়াতের নামগুলো ভারসাম্য ধরে রাখে: যিনি পরাক্রান্ত, তিনিই ক্ষমাশীল। এভাবে পড়লে আয়াত পাঠকের কাছে দুটি কথা জানতে চায়। সময় থাকতে কি সতর্কবাণী শোনা হচ্ছে? আর প্রতিদিনের সিদ্ধান্তে যে ইলাহর পরিচয় ফুটে ওঠে, বাস্তবে ইবাদত হচ্ছে কার?"
          }
        ]
      }
    ]
  },
  "38:67-68": {
    "sections": [
      {
        "h": {
          "en": "Seven Words Over a Verse Break",
          "bn": "আয়াতের ভাঁজে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "The card holds two short verses that read as one sentence. 38:67 has four Arabic words: qul huwa naba'un 'azim, say, it is great news. 38:68 has three: antum 'anhu mu'ridun, you are turning away from it. The first gives the Prophet ﷺ words to speak and names what he brings; the second turns to the hearers and says what they are doing with it. The second cannot stand alone, since its pronoun, 'anhu, from it, reaches back to the news.",
            "bn": "কার্ডে দুটি ছোট আয়াত, পড়লে মনে হয় একটাই বাক্য। ৩৮:৬৭ আয়াতে চারটি আরবি শব্দ: কুল হুওয়া নাবাউন আযীম, বলুন, এ এক মহা সংবাদ। ৩৮:৬৮ আয়াতে তিনটি: আনতুম আনহু মু'রিদূন, তোমরা তা থেকে মুখ ফিরিয়ে আছ। প্রথম আয়াত নবী ﷺ-এর মুখে কথা তুলে দেয় আর তিনি কী নিয়ে এসেছেন তার নাম বলে। দ্বিতীয়টি শ্রোতাদের দিকে ফিরে জানায়, সেই জিনিসের সঙ্গে তারা কী করছে। দ্বিতীয় আয়াত একা দাঁড়াতে পারে না। এর আনহু, অর্থাৎ তা থেকে, শব্দটি পেছনে ফিরে সংবাদটিকেই ধরে।"
          },
          {
            "en": "The pair sits inside a short frame. In 38:65 the Prophet ﷺ is told to say that he is only a warner and that there is no god but Allah, the One, the Subduer, and 38:66 finishes that sentence with the Lord of the heavens and the earth. In 38:70 the role is named again: I am only a clear warner. The article on 38:65 treats the warner, the divine names and the surah's plan, so this one keeps to the two verses between, and to the question they leave open: which news?",
            "bn": "জোড়াটি একটা ছোট কাঠামোর ভেতরে বসানো। ৩৮:৬৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়, তিনি কেবল একজন সতর্ককারী, আর এক ও পরাক্রমশালী আল্লাহ ছাড়া কোনো ইলাহ নেই। ৩৮:৬৬ আয়াত সেই বাক্য শেষ করে আসমান-জমিনের রবের পরিচয় দিয়ে। আবার ৩৮:৭০ আয়াতে একই ভূমিকার কথা: আমি কেবল একজন স্পষ্ট সতর্ককারী। সতর্ককারী, আল্লাহর নামগুলো আর সূরার পরিকল্পনা নিয়ে ৩৮:৬৫ আয়াতের প্রবন্ধে আলোচনা হয়েছে। তাই এ প্রবন্ধ থাকছে শুধু মাঝের দুই আয়াত আর তাদের রেখে যাওয়া প্রশ্নটি নিয়ে: কোন সংবাদ?"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer to 'Invented'",
          "bn": "'বানানো কথা'-র জবাব"
        },
        "p": [
          {
            "en": "Qul, say, opens the verse, and at-Tabari names the hearers precisely. Say, O Muhammad, he paraphrases, to your people who deny you in what you brought them from Allah of this Qur'an, the ones who say of it: this is nothing but a fabrication, in hadha illa ikhtilaq. Those words are theirs, recorded early in the surah at 38:7: we have not heard of this in the latest religion; this is nothing but invention. At-Tabari reads 38:67 against that sentence. They called it made up; the Prophet ﷺ is told to call it great news.",
            "bn": "আয়াত শুরু হয় কুল, বলুন দিয়ে। শ্রোতা কারা, তাবারী তা স্পষ্ট করে বলেন। তাঁর ভাষ্যে: হে মুহাম্মাদ, আপনার সেই কওমকে বলুন, যারা আল্লাহর কাছ থেকে আনা এই কুরআনের ব্যাপারে আপনাকে মিথ্যা বলে, আর এর সম্পর্কে বলে: ইন হাযা ইল্লা ইখতিলাক, এ তো বানানো কথা ছাড়া কিছু নয়। কথাটা তাদেরই, সূরার শুরুতে ৩৮:৭ আয়াতে লেখা আছে: আগের ধর্মমতে আমরা এমন কথা শুনিনি, এ তো মনগড়া ছাড়া কিছু নয়। তাবারী ৩৮:৬৭ পড়েন সেই বাক্যের জবাব হিসেবে। তারা একে বলেছিল বানানো। নবী ﷺ-কে বলতে বলা হলো, এ এক মহা সংবাদ।"
          },
          {
            "en": "As-Sa'di describes not the hearers but the manner of the saying. Say it to them, he writes, making them afraid and warning them, rousing them and cautioning them: mukhawwifan, muhadhdhiran, munhidan, mundhiran. Three of the four words are words of warning, but munhid is a word for stirring someone up to act. On his reading the sentence is not only an alarm; it is meant to get the hearers moving. That fits what he goes on to say of the news: it calls for the most serious attention, and it must not be neglected.",
            "bn": "সা'দী শ্রোতার চেয়ে বেশি বলেন বলার ধরন নিয়ে। তাদের বলুন, তিনি লেখেন, ভয় দেখিয়ে, সাবধান করে, জাগিয়ে তুলে আর সতর্ক করে: মুখাওয়িফান, মুহাযযিরান, মুনহিদান, মুনযিরান। চারটির তিনটিই সতর্কতার শব্দ। কিন্তু মুনহিদ মানে এমন কেউ, যে মানুষকে উঠে কাজে নামতে উসকে দেয়। তাঁর পাঠে বাক্যটি তাই শুধু বিপদের ঘণ্টা নয়, শ্রোতাকে নড়িয়ে দেওয়ার ডাকও। সংবাদ নিয়ে তিনি পরে যা বলেন, তার সঙ্গে এটা মেলে: এর প্রতি সবচেয়ে গভীর মনোযোগ দরকার, একে অবহেলা করা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Called News",
          "bn": "যে কিতাবের নাম সংবাদ"
        },
        "p": [
          {
            "en": "The reading with the most names behind it takes huwa, it, to be the Qur'an. At-Tabari states it as his own: this Qur'an is a great piece of news, khabar 'azim, and he adds that the people of interpretation said the same. He then gives chains for it. Through Ibn Abi Najih he reaches Mujahid, who said of the two verses: the Qur'an. Through Asbat he reaches as-Suddi, who said the same single word. Ibn Kathir, in the Arabic text, names Mujahid, Shurayh the judge and as-Suddi together as holding that the great news is the Qur'an.",
            "bn": "যে পাঠের পেছনে সবচেয়ে বেশি নাম, তাতে হুওয়া, অর্থাৎ 'এ', মানে কুরআন। তাবারী একে নিজের মত হিসেবেই বলেন: এই কুরআন এক মহা খবর, খাবারুন আযীম। সঙ্গে জানান, তাফসীরের আলেমরাও তা-ই বলেছেন। তারপর সনদ দেন। ইবন আবী নাজীহের সূত্রে পৌঁছান মুজাহিদ পর্যন্ত, যিনি এই দুই আয়াত সম্পর্কে বলেছেন: কুরআন। আসবাতের সূত্রে পৌঁছান সুদ্দী পর্যন্ত, তিনিও বলেছেন ওই একটি শব্দ। আরবি ইবন কাসীরে মুজাহিদ, বিচারক শুরাইহ আর সুদ্দীর নাম একসঙ্গে এসেছে, তাঁদের মতে মহা সংবাদ মানে কুরআন।"
          },
          {
            "en": "Al-Baghawi puts this reading first and gives it to Ibn Abbas (RA), Mujahid and Qatada. Al-Qurtubi reports it under the same three names, in a fuller phrase: the Qur'an which I bring you as news is news of great weight, khabar jalil. The Muyassar, which gives one reading only, takes the same line and adds a quality: this Qur'an is news great in benefit, 'azim an-naf'. Al-Qurtubi records that quality too, as a separate opinion introduced with it is said: great in its benefit, 'azim al-manfa'a.",
            "bn": "বাগাভী এই পাঠকেই প্রথমে রাখেন, আর তা ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদার নামে বলেন। কুরতুবীও এই তিনটি নামেই এটি আনেন, একটু খুলে: যে কুরআনের খবর আমি তোমাদের দিচ্ছি, তা গুরুভার এক খবর, খাবারুন জালীল। মুয়াসসার এখানে একটি পাঠই দেয়, আর সেটাও এই। সঙ্গে একটা গুণ যোগ করে: এই কুরআন এমন খবর, যার উপকার বিরাট, আযীমুন নাফ'। কুরতুবীও এই গুণের কথা আনেন, তবে আলাদা মত হিসেবে, 'বলা হয়' দিয়ে শুরু করে: উপকারে বিরাট, আযীমুল মানফাআ।"
          }
        ]
      },
      {
        "h": {
          "en": "Shurayh Recites It in Court",
          "bn": "বিচারের আসরে শুরাইহের তিলাওয়াত"
        },
        "p": [
          {
            "en": "At-Tabari keeps one report that shows the verse in use. Through Hushaym, Hisham and Ibn Sirin it reaches Shurayh, the judge. A man said to him: do you judge against me by the naba'? Shurayh answered: is the Qur'an not a naba'? He recited qul huwa naba'un 'azim, and then he ruled against the man. The text consulted does not say what the dispute was, nor why the man objected to being judged by news. It records only the exchange and the ruling, and nothing is added to it here.",
            "bn": "আয়াতটি বাস্তবে কীভাবে কাজে লেগেছিল, তার একটি বর্ণনা তাবারী রেখেছেন। হুশাইম, হিশাম ও ইবন সীরীনের সূত্রে বর্ণনাটি পৌঁছায় বিচারক শুরাইহ পর্যন্ত। এক লোক তাঁকে বলল: আপনি কি নাবা দিয়ে আমার বিরুদ্ধে রায় দেবেন? শুরাইহ জবাব দিলেন: কুরআন কি নাবা নয়? তারপর তিলাওয়াত করলেন কুল হুওয়া নাবাউন আযীম, আর লোকটির বিরুদ্ধে রায় দিলেন। বিবাদটা কী নিয়ে ছিল, খবর দিয়ে বিচার হওয়ায় লোকটির আপত্তি কেন, সংগৃহীত লেখায় তা নেই। আছে শুধু কথোপকথন আর রায়। এখানেও তাই এর বেশি কিছু যোগ করা হলো না।"
          },
          {
            "en": "What the report does show is how Shurayh heard the verse. For him the word naba' in 38:67 was a name for the Qur'an, plain enough to answer an objection before a judge. It is a report about Shurayh, whom Ibn Kathir calls al-qadi, carried by at-Tabari with its chain. It is not a hadith of the Prophet ﷺ, and at-Tabari gives it no grading in the passage consulted. It stands here as evidence of a reading, not as a ruling drawn from the verse.",
            "bn": "বর্ণনাটি আসলে দেখায়, শুরাইহ আয়াতটিকে কীভাবে বুঝতেন। তাঁর কাছে ৩৮:৬৭ আয়াতের নাবা শব্দটি কুরআনেরই আরেক নাম, আর এতটাই স্পষ্ট যে বিচারকের সামনে ওঠা আপত্তির জবাবও এ দিয়েই হয়ে যায়। বর্ণনাটি শুরাইহকে নিয়ে, ইবন কাসীর যাঁকে আল-কাযী বলেছেন। তাবারী এটি সনদসহ এনেছেন। এটি নবী ﷺ-এর হাদিস নয়, আর সংগৃহীত অংশে তাবারী এর মান নিয়েও কিছু বলেননি। এখানে বর্ণনাটি রাখা হয়েছে আয়াতটি কীভাবে পড়া হতো তার সাক্ষী হিসেবে, আয়াত থেকে কোনো বিধান বের করার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoning as the Great News",
          "bn": "সংবাদটি যখন হিসাবের দিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with a different reading. Say to them, he paraphrases, that what I warn you of, the reckoning, the reward and the punishment, is news great in measure, so it is not fitting to take it lightly. He adds that this is the meaning Qatada gave, and he sets a parallel beside it: 'amma yatasa'alun, 'an an-naba' al-'azim, about what are they asking one another? About the great news (78:1 and 78:2). The phrase there is the same two words, naba' and 'azim, this time with the definite article.",
            "bn": "কুরতুবী শুরু করেন অন্য এক পাঠ দিয়ে। তাঁর ভাষ্যে: তাদের বলুন, যে বিষয়ে আমি তোমাদের সতর্ক করছি, অর্থাৎ হিসাব, পুরস্কার আর শাস্তি, তা মর্যাদায় বিরাট এক খবর। তাই একে হালকাভাবে নেওয়া সাজে না। তিনি জানান, অর্থটি কাতাদার। পাশে রাখেন একটি মিলের আয়াত: আম্মা ইয়াতাসাআলূন, আনিন নাবাইল আযীম, তারা পরস্পরকে কী নিয়ে জিজ্ঞেস করছে? সেই মহা সংবাদ নিয়ে (৭৮:১ ও ৭৮:২)। সেখানেও একই দুটি শব্দ, নাবা আর আযীম, এবার নির্দিষ্টবাচক আল সহ।"
          },
          {
            "en": "As-Sa'di reads the same way. The news, for him, is what I have told you of: the resurrection, the raising and the recompense for deeds, al-ba'th wa-n-nushur wa-l-jaza'. It is great news that calls for the most intense concern, and it must not be neglected. Al-Baghawi records this as the second opinion, under it is said: the news means the Resurrection, al-qiyama, and he cites the same parallel from 78:1 and 78:2. The two readings thus meet at one verse of Surat an-Naba', which al-Qurtubi and al-Baghawi both bring in.",
            "bn": "সা'দীও একইভাবে পড়েন। তাঁর কাছে সংবাদ হলো যা আমি তোমাদের জানিয়েছি: পুনরুত্থান, কবর থেকে ওঠানো আর আমলের প্রতিদান, আল-বা'স ওয়ান নুশূর ওয়াল জাযা। এ এমন মহা খবর, যার প্রতি সবচেয়ে তীব্র মনোযোগ দরকার, একে অবহেলা করা চলে না। বাগাভী এটিকে দ্বিতীয় মত হিসেবে আনেন, 'বলা হয়' দিয়ে: সংবাদ মানে কিয়ামত। সঙ্গে তিনিও উদ্ধৃত করেন ৭৮:১ ও ৭৮:২ আয়াত। কুরতুবী আর বাগাভী দুজনেই সূরা নাবার সেই আয়াত টেনে আনেন, ফলে দুই পাঠের দেখা হয় একই জায়গায়।"
          },
          {
            "en": "One detail is worth recording rather than smoothing. In al-Qurtubi's text Qatada stands on both sides: the reckoning reading is given as his meaning, and his name also appears with Ibn Abbas (RA) and Mujahid behind the Qur'an reading. Al-Baghawi lists Qatada only with the Qur'an. The sources consulted do not reconcile the two attributions, and this article does not try to. It reports al-Qurtubi as he stands.",
            "bn": "একটা খুঁটিনাটি বিষয় ঘষেমেজে মিলিয়ে না দিয়ে যেমন আছে তেমনই লিখে রাখা দরকার। কুরতুবীর লেখায় কাতাদা দুই দিকেই আছেন। হিসাবের পাঠটিকে কুরতুবী কাতাদার অর্থ বলে উল্লেখ করেন, আবার কুরআনের পাঠের পেছনেও ইবন আব্বাস (রাঃ) ও মুজাহিদের সঙ্গে তাঁর নাম রাখেন। বাগাভী কাতাদার নাম রাখেন শুধু কুরআনের পাঠে। সংগৃহীত উৎসগুলো এই দুই উদ্ধৃতির মধ্যে মিল ঘটায়নি, এই প্রবন্ধও সে চেষ্টা করছে না। কুরতুবী যেমন বলেছেন, তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "That a Messenger Was Sent",
          "bn": "রাসূল পাঠানোই যখন খবর"
        },
        "p": [
          {
            "en": "Ibn Kathir's own gloss takes a third line. Qul huwa naba'un 'azim, he writes, means a great piece of news and a weighty matter, sha'n baligh: Allah's sending me to you, irsal Allah ta'ala iyyaya ilaykum. The abridged English Ibn Kathir carries the same sense: something very important, which is that Allah has sent me to you. Only after his own gloss does he report the Qur'an reading from Mujahid, Shurayh and as-Suddi. On his reading the news is the fact of prophethood: that a messenger stands in front of them at all.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা তৃতীয় পথ ধরে। তিনি লেখেন, কুল হুওয়া নাবাউন আযীম মানে বিরাট খবর আর গুরুতর ব্যাপার, শা'নুন বালিগ। খবরটা হলো: আল্লাহ তাআলা আমাকে তোমাদের কাছে পাঠিয়েছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই অর্থ: অত্যন্ত গুরুত্বপূর্ণ একটা বিষয়, আর তা হলো আল্লাহ আমাকে তোমাদের কাছে পাঠিয়েছেন। নিজের ব্যাখ্যা দেওয়ার পরেই কেবল তিনি মুজাহিদ, শুরাইহ ও সুদ্দীর কাছ থেকে কুরআনের পাঠটি আনেন। তাঁর পাঠে সংবাদ হলো নবুওয়াত নিজেই: একজন রাসূল যে তাদের সামনে দাঁড়িয়ে আছেন, খবর সেটাই।"
          },
          {
            "en": "So the sources consulted give three answers to one question. The news is the Qur'an for at-Tabari, the Muyassar and al-Baghawi's first opinion, with Mujahid, as-Suddi, Shurayh, Ibn Abbas (RA) and Qatada named behind it. It is the reckoning and the Resurrection for al-Qurtubi's first reading, for as-Sa'di and for al-Baghawi's second, with Qatada named. It is the sending of the Messenger for Ibn Kathir's own gloss. None of the texts consulted for these verses makes the declaration of oneness in 38:65 the news, so that reading is not given here.",
            "bn": "সংগৃহীত উৎসগুলো তাহলে একই প্রশ্নের তিনটি উত্তর দেয়। তাবারী, মুয়াসসার আর বাগাভীর প্রথম মতে সংবাদ হলো কুরআন। এর পেছনে নাম আছে মুজাহিদ, সুদ্দী, শুরাইহ, ইবন আব্বাস (রাঃ) ও কাতাদার। কুরতুবীর প্রথম পাঠ, সা'দী আর বাগাভীর দ্বিতীয় মতে সংবাদ হলো হিসাব আর কিয়ামত, এখানে নাম আছে কাতাদার। ইবন কাসীরের নিজের ব্যাখ্যায় সংবাদ হলো রাসূলকে পাঠানো। এই দুই আয়াতের সংগৃহীত কোনো লেখাই ৩৮:৬৫ আয়াতের তাওহিদের ঘোষণাকে সংবাদ বলে ধরেনি। তাই সে পাঠ এখানে আনা হলো না।"
          },
          {
            "en": "The disagreement is kept, not settled. At-Tabari ties his reading to the deniers' word at 38:7, and al-Qurtubi and al-Baghawi tie the reckoning reading to 78:1 and 78:2. Ibn Kathir's line sits beside the frame of 38:65 and 38:70, where the Prophet ﷺ names himself a warner. Each reading is held by named authorities, and none of the sources consulted here declares the others wrong. Whichever the reader holds, the verse's own word for it does not change: 'azim, great, too large to be left aside.",
            "bn": "মতভেদটা মীমাংসা না করে রেখে দেওয়া হলো। তাবারী তাঁর পাঠ জোড়েন ৩৮:৭ আয়াতে অস্বীকারকারীদের কথার সঙ্গে। কুরতুবী ও বাগাভী হিসাবের পাঠ জোড়েন ৭৮:১ ও ৭৮:২ আয়াতের সঙ্গে। ইবন কাসীরের পাঠ বসে ৩৮:৬৫ ও ৩৮:৭০ আয়াতের কাঠামোর পাশে, যেখানে নবী ﷺ নিজেকে সতর্ককারী বলেন। প্রতিটি পাঠের পেছনে পরিচিত আলেমদের নাম আছে, আর সংগৃহীত কোনো উৎস অন্যগুলোকে ভুল বলেনি। পাঠক যে পাঠই নিন, আয়াতের নিজের শব্দটি বদলায় না: আযীম, বিরাট, পাশে সরিয়ে রাখার মতো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away, Not Refuted",
          "bn": "খণ্ডন নয়, শুধু মুখ ফেরানো"
        },
        "p": [
          {
            "en": "Then 38:68: antum 'anhu mu'ridun, you, from it, are turning away. The commentators gloss the last word in different measures. Ibn Kathir gives one word, ghafilun, heedless, and the abridged English renders it: you neglect it. At-Tabari gives a fuller account: you are turning away from it, munsarifun, not acting on it, and not believing what it holds of Allah's proofs and His signs. The Muyassar joins the two: heedless of it and turning from it, not acting on it.",
            "bn": "এরপর ৩৮:৬৮: আনতুম আনহু মু'রিদূন, তোমরা তা থেকে মুখ ফিরিয়ে আছ। শেষ শব্দটির ব্যাখ্যা তাফসীরকারেরা দেন ভিন্ন ভিন্ন মাপে। ইবন কাসীর দেন একটিমাত্র শব্দ, গাফিলূন, উদাসীন। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে এর অর্থ: তোমরা একে অবহেলা করছ। তাবারীর ব্যাখ্যা আরও বিস্তারিত: তোমরা এ থেকে সরে যাচ্ছ, মুনসারিফূন। এর উপর আমল করছ না, আর এতে আল্লাহর যত প্রমাণ ও নিদর্শন আছে, তাও বিশ্বাস করছ না। মুয়াসসার দুটি ব্যাখ্যাকে মেলায়: এ ব্যাপারে উদাসীন, এ থেকে মুখ ফিরিয়ে আছে, এর উপর আমল নেই।"
          },
          {
            "en": "None of these glosses describes an answer. In the texts consulted the hearers are not said to have argued the news down; they are said to have looked away from it, or not acted on it, or not believed it. As-Sa'di puts it as a picture: you turn away from it as though there were before you no reckoning, no punishment and no reward. On his reading turning away is a way of living, carried on as if the news had never been given.",
            "bn": "এর কোনো ব্যাখ্যাতেই জবাবের কথা নেই। সংগৃহীত লেখায় শ্রোতারা যুক্তি দিয়ে সংবাদটা খণ্ডন করেছিল, এমন বলা হয়নি। বলা হয়েছে, তারা এদিক থেকে চোখ সরিয়ে নিয়েছিল, কিংবা আমল করেনি, কিংবা বিশ্বাস করেনি। সা'দী একটা ছবি আঁকেন: তোমরা এমনভাবে মুখ ফিরিয়ে আছ, যেন সামনে কোনো হিসাব নেই, শাস্তি নেই, পুরস্কারও নেই। তাঁর পাঠে মুখ ফেরানো একটা জীবনযাপনের ধরন, যেন খবরটা কখনো দেওয়াই হয়নি।"
          },
          {
            "en": "As-Sa'di then carries the sentence across the next verse break. If you doubt my word, he has the Prophet ﷺ say, I will tell you of things I had no knowledge of and never studied in a book, and telling them as they were, without addition or loss, is the greatest witness to my truthfulness. The abridged English Ibn Kathir makes the same link: were it not for revelation, how could he have known of the dispute on high? That account begins at 38:69 and runs into the story of Adam (AS) and Iblis, whose lines at 38:76 and 38:78 have their own articles.",
            "bn": "সা'দী এরপর বাক্যটিকে পরের আয়াতে টেনে নেন। তাঁর ভাষ্যে নবী ﷺ বলছেন: আমার কথায় যদি সন্দেহ থাকে, তবে আমি তোমাদের এমন সব খবর দেব, যা আমি জানতাম না, কোনো কিতাবে পড়িওনি। কিছু না বাড়িয়ে, না কমিয়ে হুবহু সেগুলো বলে দেওয়াই আমার সত্যবাদিতার সবচেয়ে বড় সাক্ষী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই যোগসূত্র টানে: ওহি না এলে ঊর্ধ্বজগতের বিতর্কের কথা তিনি জানতেন কীভাবে? সে বর্ণনা শুরু ৩৮:৬৯ আয়াতে, তারপর আদম (আঃ) ও ইবলীসের কাহিনি। সেই কাহিনির ৩৮:৭৬ ও ৩৮:৭৮ আয়াত নিয়ে আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Facing the News Today",
          "bn": "আজকের পাঠকের সামনে খবরটি"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for these two verses attaches a hadith of the Prophet ﷺ or an occasion of revelation to them, so none is given here; the report about Shurayh above concerns a judge's use of the verse and is not a hadith. A word is also owed about the hearers. At-Tabari names them as the Prophet's own people who denied him. The verses speak of those hearers alone, and they license nothing against any living person or community.",
            "bn": "এই দুই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতেই নবী ﷺ-এর হাদিস বা নাজিলের প্রেক্ষাপট যুক্ত নেই, তাই এখানে কিছুই দেওয়া হলো না। ওপরে শুরাইহের যে বর্ণনা, তা এক বিচারকের আয়াত ব্যবহারের ঘটনা, হাদিস নয়। শ্রোতাদের নিয়েও একটা কথা বলা দরকার। তাবারী তাদের চিনিয়েছেন নবী ﷺ-এর নিজের কওম হিসেবে, যারা তাঁকে অস্বীকার করেছিল। আয়াত দুটি কেবল সেই শ্রোতাদের কথাই বলে। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "For a reader now, the three readings put one question in three forms. If the news is the Qur'an, it lies open, and turning away from it needs no argument, only leaving it shut. If the news is the reckoning, as-Sa'di's picture can fit anyone who lives as though no account were waiting. If the news is the sending of a messenger, the message he brought still stands, and what is asked of the hearer is that it be heard.",
            "bn": "আজকের পাঠকের জন্য তিনটি পাঠ আসলে একটাই প্রশ্ন, তিন চেহারায়। সংবাদ যদি কুরআন হয়, তবে তা খোলা পড়ে আছে। এ থেকে মুখ ফেরাতে কোনো যুক্তি লাগে না, বন্ধ করে রাখাই যথেষ্ট। সংবাদ যদি হিসাবের দিন হয়, তবে সা'দীর আঁকা ছবি খাটে যে কারও বেলায়, যে এমনভাবে বাঁচে যেন কোনো হিসাব অপেক্ষা করছে না। আর সংবাদ যদি রাসূলকে পাঠানো হয়, তবে তাঁর আনা বার্তা আজও আছে, শ্রোতার কাছে চাওয়া একটাই: শোনা।"
          },
          {
            "en": "The glosses on mu'ridun also give a test that does not depend on which reading one holds. At-Tabari's turning away has three marks: turning from it, not acting on it, not believing it. Ibn Kathir's has one: heedlessness. A person can hold the news to be true and still be heedless of it. The Muyassar's phrase, not acting on it, is the plainest measure of all, and the verse's own adjective sets the scale. News that is 'azim is not something a hearer can safely walk past.",
            "bn": "মু'রিদূন শব্দের ব্যাখ্যাগুলো এমন এক মাপকাঠিও দেয়, যা কোন পাঠ ধরলেন তার উপর নির্ভর করে না। তাবারীর বর্ণনায় মুখ ফেরানোর তিনটি চিহ্ন: সরে যাওয়া, আমল না করা, বিশ্বাস না করা। ইবন কাসীরের বর্ণনায় একটি: উদাসীনতা। খবরটা সত্য বলে মেনেও মানুষ তা থেকে উদাসীন থাকতে পারে। মুয়াসসারের কথাটি, এর উপর আমল নেই, সবচেয়ে সোজা মাপ। আর মাপের মাত্রা ঠিক করে দেয় আয়াতের নিজের বিশেষণ। যে খবর আযীম, তার পাশ কাটিয়ে নিশ্চিন্তে হেঁটে যাওয়া যায় না।"
          }
        ]
      }
    ]
  },
  "38:71": {
    "sections": [
      {
        "h": {
          "en": "The Warner Turns to a Scene",
          "bn": "সতর্ককারী এবার দৃশ্যে যান"
        },
        "p": [
          {
            "en": "Idh qala rabbuka lil-mala'ikati inni khaliqun basharan min tin: when your Lord said to the angels, I am creating a human being from clay. Nine words open the last story of Surah Sad. Just before them, in 38:65 to 38:70, the Prophet ﷺ is told to say that he is only a warner, that what he brings is great news from which his hearers turn away, and that he had no knowledge of the exalted assembly when they disputed. The verse that follows takes the listener into that assembly.",
            "bn": "ইয ক্বালা রাব্বুকা লিল-মালাইকাতি ইন্নী খালিকুন বাশারাম মিন তীন: স্মরণ কর, যখন তোমার রব ফেরেশতাদের বললেন, আমি কাদামাটি থেকে মানুষ সৃষ্টি করতে যাচ্ছি। নয়টি শব্দে সূরা সোয়াদের শেষ কাহিনির শুরু। ঠিক আগে, ৩৮:৬৫ থেকে ৩৮:৭০ আয়াতে, নবী ﷺ-কে বলতে বলা হয়েছে: তিনি কেবল একজন সতর্ককারী। তিনি যা এনেছেন তা এক মহা সংবাদ, অথচ শ্রোতারা তা থেকে মুখ ফিরিয়ে নিচ্ছে। আর ঊর্ধ্বজগতের সভায় যখন বাদানুবাদ চলছিল, তার কোনো জ্ঞান তাঁর ছিল না। পরের এই আয়াত শ্রোতাকে নিয়ে যায় সেই সভার ভেতরে।"
          },
          {
            "en": "The verse does not name the human being it announces. At-Tabari supplies the name in a clause, saying that by this Allah means the creation of Adam (AS), and al-Baghawi glosses the verse in two words: meaning Adam. Ibn Kathir places the passage among its tellings. Allah, he says, mentions this story in al-Baqara, at the opening of al-A'raf, in al-Hijr, al-Isra' and al-Kahf, and here. Each telling has its own neighbours, and in Sad the neighbour is a Prophet saying he had no knowledge of it.",
            "bn": "যে মানুষের ঘোষণা দেওয়া হচ্ছে, আয়াত তাঁর নাম বলে না। তাবারী নামটা জুড়ে দেন ছোট্ট এক বাক্যে: এর দ্বারা আল্লাহ বোঝাচ্ছেন আদম (আঃ)-এর সৃষ্টি। বাগাভী পুরো আয়াতের ব্যাখ্যা সারেন দুই শব্দে: অর্থাৎ আদম। ইবন কাসীর মনে করিয়ে দেন, এ কাহিনি কুরআনে বারবার এসেছে। তাঁর তালিকায় আছে সূরা বাকারা, সূরা আ'রাফের শুরু, হিজর, ইসরা, কাহফ, আর এই সূরা। প্রতিবারই কাহিনির আশপাশে থাকে আলাদা প্রসঙ্গ। সোয়াদে সেই প্রসঙ্গ হলো এমন এক নবী, যিনি নিজেই বলছেন এ বিষয়ে তাঁর কোনো জ্ঞান ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hung on the Hour of Disputing",
          "bn": "বাদানুবাদের মুহূর্তে বাঁধা"
        },
        "p": [
          {
            "en": "The first word, idh, when, needs something to hang on. At-Tabari hangs it on the idh of 38:69. Idh qala rabbuka, he writes, continues idh yakhtasimun, when they were disputing, and he rewrites the whole as a single sentence: I had no knowledge of the exalted assembly when they were disputing, at the time your Lord said, O Muhammad, to the angels: I am creating a human being from clay. On his reading, the announcement in this verse marks the moment of the dispute.",
            "bn": "প্রথম শব্দ ইয, অর্থাৎ যখন। এ শব্দকে কোনো কিছুর সঙ্গে জুড়তে হয়। তাবারী একে জুড়েছেন ৩৮:৬৯ আয়াতের ইয-এর সঙ্গে। তাঁর মতে ইয ক্বালা রাব্বুকা হলো ইয ইয়াখতাসিমূন, অর্থাৎ যখন তারা বাদানুবাদ করছিল, তারই ধারাবাহিকতা। তিনি গোটা কথাটা একটিমাত্র বাক্যে সাজিয়ে দেন: ঊর্ধ্বজগতের সভা যখন বাদানুবাদ করছিল, তার কোনো জ্ঞান আমার ছিল না, সেই সময়, হে মুহাম্মাদ, যখন তোমার রব ফেরেশতাদের বললেন, আমি কাদামাটি থেকে মানুষ সৃষ্টি করতে যাচ্ছি। তাঁর পাঠে এ আয়াতের ঘোষণাই বাদানুবাদের মুহূর্ত চিহ্নিত করে।"
          },
          {
            "en": "Al-Qurtubi gives the same connection first, in nearly the same words. Then he records a second parse, introduced with it is said. On that view idh qala stands in apposition to idh yakhtasimun, a badal that restates it, and the verb yakhtasimun attaches to a word left unspoken. The sense becomes: I had no knowledge of the speech of the exalted assembly at the time of their disputing. The two parses differ over how the grammar is built, and both tie the time of the dispute to this announcement.",
            "bn": "কুরতুবীও প্রথমে প্রায় একই ভাষায় এই সংযোগের কথা বলেন। তারপর 'বলা হয়' বলে দ্বিতীয় এক ব্যাকরণগত বিশ্লেষণ আনেন। সে মতে ইয ক্বালা হলো ইয ইয়াখতাসিমূন-এর বদল, অর্থাৎ একই সময়কে নতুন করে বলা। আর ইয়াখতাসিমূন ক্রিয়াটি যুক্ত এমন এক শব্দের সঙ্গে, যা উহ্য রাখা হয়েছে। তখন অর্থ দাঁড়ায়: বাদানুবাদের সময় ঊর্ধ্বজগতের সভার কথাবার্তার কোনো জ্ঞান আমার ছিল না। দুই বিশ্লেষণের তফাত বাক্যের গঠন নিয়ে। তবে দুটোই বাদানুবাদের সময়কে এই ঘোষণার সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "As-Sa'di keeps it short. Then, he says, Allah mentioned the dispute of the exalted assembly, and said: when your Lord said to the angels. For him this verse simply begins the account of that dispute. Al-Baghawi and Ibn Kathir, in the text read for this verse, do not discuss the link at all. What the dispute itself consisted of is a question for 38:69. The commentary read for this verse does not set it out beyond this link in time, and this article does not fill the gap from elsewhere.",
            "bn": "সা'দী কথাটা সংক্ষেপে সারেন। তিনি বলেন, এরপর আল্লাহ ঊর্ধ্বজগতের সভার বাদানুবাদের কথা উল্লেখ করলেন এবং বললেন: যখন তোমার রব ফেরেশতাদের বললেন। তাঁর কাছে এ আয়াত সেই বাদানুবাদের বিবরণের সূচনা মাত্র। এ আয়াতে পড়া বাগাভী ও ইবন কাসীরের তাফসীরে এ সংযোগের কোনো আলোচনাই নেই। বাদানুবাদটা আসলে কী নিয়ে ছিল, সে প্রশ্ন ৩৮:৬৯ আয়াতের। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, সেগুলো সময়ের এই সংযোগের বাইরে বিষয়টা খুলে বলে না। এ প্রবন্ধও অন্য কোথাও থেকে এনে সেই ফাঁক পূরণ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene He Did Not Witness",
          "bn": "যে দৃশ্য তিনি দেখেননি"
        },
        "p": [
          {
            "en": "Rabbuka, your Lord: the address is to the Prophet ﷺ. At-Tabari makes it explicit in his paraphrase, your Lord, O Muhammad, and the Muyassar opens its gloss with an instruction: mention to them, O Messenger, when your Lord said to the angels. The Prophet ﷺ is to tell his people the scene. Yet in 38:69 and 38:70 he has just said, in his own voice, that he had no knowledge of the exalted assembly, and that nothing is revealed to him except that he is a clear warner.",
            "bn": "রাব্বুকা, তোমার রব: সম্বোধন নবী ﷺ-এর প্রতি। তাবারী তাঁর ব্যাখ্যায় তা খুলে বলেন: তোমার রব, হে মুহাম্মাদ। মুয়াসসার তার ব্যাখ্যা শুরু করে একটি নির্দেশ দিয়ে: হে রাসূল, তাদের কাছে সেই সময়ের কথা বলুন, যখন আপনার রব ফেরেশতাদের বলেছিলেন। অর্থাৎ নবী ﷺ নিজের কওমকে দৃশ্যটা শোনাবেন। অথচ ৩৮:৬৯ ও ৩৮:৭০ আয়াতে তিনি এইমাত্র নিজের মুখে বলেছেন, ঊর্ধ্বজগতের সভার কোনো জ্ঞান তাঁর ছিল না। তাঁর কাছে শুধু এটুকুই ওহী করা হয় যে তিনি একজন স্পষ্ট সতর্ককারী।"
          },
          {
            "en": "Put side by side, the verses show how the account reaches him. He was not present in the assembly, and he claims no knowledge of it of his own. What he tells comes to him from his Lord, and he passes it on as a warner. That is the shape the surah itself gives to the story. It arrives inside a disclaimer, so that the listener receives it as revelation, and not as a report from someone who stood and watched. The commentaries read here keep to that shape: they explain the scene's grammar and address, and add no description of the assembly.",
            "bn": "আয়াতগুলো পাশাপাশি রাখলে বোঝা যায় কাহিনিটা তাঁর কাছে কীভাবে পৌঁছেছে। সেই সভায় তিনি উপস্থিত ছিলেন না। নিজের পক্ষ থেকে এর কোনো জ্ঞানও তিনি দাবি করেন না। তিনি যা বলছেন, তা এসেছে তাঁর রবের কাছ থেকে, আর তিনি তা পৌঁছে দিচ্ছেন সতর্ককারী হিসেবে। সূরা নিজেই কাহিনিকে এই কাঠামো দিয়েছে। কাহিনি আসছে এক অস্বীকারোক্তির ভেতর দিয়ে, যাতে শ্রোতা একে ওহী হিসেবেই গ্রহণ করে। কেউ দাঁড়িয়ে দেখে এসে বর্ণনা দিচ্ছে, এভাবে নয়। এখানে পড়া তাফসীরগুলোও সেই কাঠামোর ভেতরে থাকে। তারা দৃশ্যের ব্যাকরণ আর সম্বোধন ব্যাখ্যা করে, সভার কোনো বিবরণ যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Envy at Two Doors",
          "bn": "দুই দরজায় একই হিংসা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, citing the Tafsir Kabir, reads one more purpose into the placement. The account, it says, does more than allude to the exchange between Allah and the angels mentioned just before. It turns attention to the way Iblis refused to prostrate to Adam (AS) out of envy and arrogance. In much the same way, it says, the idolaters of Arabia would not accept the Prophet's counsel, out of envy and arrogance, and so they were heading for the fate that Iblis met.",
            "bn": "মাআরিফুল কুরআন তাফসীরে কাবীরের বরাতে কাহিনিটা এখানে আনার আরও একটি উদ্দেশ্য দেখায়। তার মতে, কাহিনিটা শুধু আগের আয়াতে উল্লিখিত আল্লাহ ও ফেরেশতাদের কথোপকথনের দিকেই ইঙ্গিত করে না। এটি দৃষ্টি টেনে নেয় সেই দিকে, যেভাবে ইবলীস হিংসা আর অহংকারের কারণে আদম (আঃ)-কে সেজদা করতে অস্বীকার করেছিল। মাআরিফুল কুরআন বলে, আরবের মুশরিকরাও ঠিক তেমনি হিংসা আর অহংকারের কারণে নবী ﷺ-এর উপদেশ মানতে রাজি ছিল না। তাই তারা এগোচ্ছিল সেই পরিণতির দিকে, যা ইবলীসের হয়েছিল।"
          },
          {
            "en": "That reading needs a boundary drawn around it. The verses describe Iblis, and the commentary describes the Prophet's opponents in Mecca who rejected him. Neither licenses anything against any living person or community, and no reader is given the right to assign anyone Iblis's end. What the parallel offers is a test turned inward: whether a truth is ever refused because of who brought it, and whether pride, rather than doubt, is the real reason. The word the Qur'an uses for Iblis in 38:74 is istakbara, he grew arrogant, and that is what a reader is asked to look for in himself.",
            "bn": "এ ব্যাখ্যার চারপাশে একটা সীমারেখা টেনে রাখা দরকার। আয়াতগুলো ইবলীসের বর্ণনা দেয়। আর তাফসীরটা বলে মক্কার সেই বিরোধীদের কথা, যারা নবী ﷺ-কে প্রত্যাখ্যান করেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এর কোনোটিই কিছুর অনুমতি দেয় না। কারও জন্য ইবলীসের পরিণতি নির্ধারণ করার অধিকারও কোনো পাঠককে দেওয়া হয়নি। এই তুলনা বরং নিজের দিকে ফেরানো এক পরীক্ষা। কোনো সত্য কি কখনো শুধু এ কারণে ফিরিয়ে দিয়েছি যে কে সেটা এনেছে? আর আসল কারণটা কি সংশয়, নাকি অহংকার? ৩৮:৭৪ আয়াতে ইবলীস সম্পর্কে কুরআনের শব্দ ইসতাকবারা, সে অহংকার করল। পাঠককে খুঁজতে বলা হচ্ছে ঠিক এটাই, নিজের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Informed First, Commanded Ahead",
          "bn": "আগে জানানো, আদেশও আগেভাগে"
        },
        "p": [
          {
            "en": "As-Sa'di describes the words to the angels as spoken by way of informing, 'ala wajh al-ikhbar. Ibn Kathir says the same at more length. Allah let the angels know, before Adam (AS) was created, that He would create a human being, and He put the command to them in advance: when He had finished creating and proportioning him, they were to prostrate to him. The instruction comes before the creature exists, so the angels hear their part before the moment for it arrives.",
            "bn": "সা'দী বলেন, ফেরেশতাদের উদ্দেশে এ কথা বলা হয়েছিল সংবাদ দেওয়ার ধরনে, আলা ওয়াজহিল ইখবার। ইবন কাসীর একই কথা আরেকটু বিস্তারে বলেন। আদম (আঃ)-কে সৃষ্টি করার আগেই আল্লাহ ফেরেশতাদের জানিয়ে দিলেন যে তিনি একজন মানুষ সৃষ্টি করবেন। আদেশটাও তিনি আগেভাগে দিয়ে রাখলেন: তাকে সৃষ্টি করা ও সুঠাম করে গড়া শেষ হলে তারা যেন তাকে সেজদা করে। সৃষ্টির অস্তিত্বের আগেই নির্দেশ এসে গেল। ফলে সময় আসার আগেই ফেরেশতারা জেনে গেল তাদের করণীয় কী।"
          },
          {
            "en": "Ibn Kathir gives the prostration four aims: honour, esteem and respect for Adam, and obedience to the command of Allah. The Muyassar, whose gloss runs on into 38:72, is careful about its kind. It was a prostration of greeting and honour, it says, not a prostration of worship, because worship belongs to Allah alone, and it adds that the law of Islam has forbidden prostration as a greeting. The breathing of the spirit in 38:72 is treated at 32:9 and is not retold here.",
            "bn": "ইবন কাসীর সেজদার চারটি উদ্দেশ্য বলেন: আদমের প্রতি সম্মান, মর্যাদা ও শ্রদ্ধা, আর আল্লাহর আদেশ পালন। মুয়াসসারের ব্যাখ্যা ৩৮:৭২ আয়াত পর্যন্ত গড়িয়েছে, আর সেজদার ধরন নিয়ে সে সতর্ক। তার ভাষায়, এ ছিল অভিবাদন ও সম্মানের সেজদা, ইবাদতের সেজদা নয়। কারণ ইবাদত কেবল আল্লাহর জন্যই। সঙ্গে সে যোগ করে, ইসলামের শরীয়তে অভিবাদনের সেজদা হারাম করা হয়েছে। ৩৮:৭২ আয়াতে রূহ ফুঁকে দেওয়ার যে কথা, তার আলোচনা আছে ৩২:৯ আয়াতে। এখানে তা আর বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tin Here, Other Words Elsewhere",
          "bn": "এখানে তীন, অন্যত্র অন্য শব্দ"
        },
        "p": [
          {
            "en": "The material is named in one word, tin, clay. As-Sa'di's gloss is brief: that is, its material is from clay. Ibn Kathir, retelling this scene, does not repeat tin. He has Allah tell the angels that He would create a human being min salsalin min hama'in masnun, from ringing clay of altered mud, which is the wording of 15:28. He tells the announcement of this surah in the words of another, and so his retelling joins the two wordings in a single announcement.",
            "bn": "উপাদানের নাম এসেছে একটি শব্দে: তীন, অর্থাৎ কাদামাটি। সা'দীর ব্যাখ্যা ছোট: অর্থাৎ তার উপাদান কাদামাটি থেকে। ইবন কাসীর দৃশ্যটা নতুন করে বলতে গিয়ে তীন শব্দটা আর বলেন না। তাঁর বর্ণনায় আল্লাহ ফেরেশতাদের জানান, তিনি মানুষ সৃষ্টি করবেন মিন সালসালিম মিন হামাইম মাসনূন থেকে, অর্থাৎ পরিবর্তিত কালো কাদার ঠনঠনে মাটি থেকে। এ ভাষা ১৫:২৮ আয়াতের। এই সূরার ঘোষণা তিনি শোনান আরেক সূরার শব্দে। ফলে তাঁর বর্ণনায় দুই ভাষ্য মিলে যায় একটিমাত্র ঘোষণায়।"
          },
          {
            "en": "The Qur'an names the material with more than one word. Adam is created min turab, from dust, in 3:59; the human being from salsal like pottery in 55:14, and from an extract of clay in 23:12. Al-Qurtubi, on 15:26, sets several of these words in an order he credits to the majority: first dust, then wetted into clay, then left until it changed into altered mud, then dried into ringing clay. On that order, tin is one stage of a single material. The sequence is set out in full under 15:26.",
            "bn": "কুরআন এই উপাদানকে একাধিক শব্দে উল্লেখ করেছে। ৩:৫৯ আয়াতে আদমকে সৃষ্টি করা হয়েছে মিন তুরাব, মাটি বা ধুলা থেকে। ৫৫:১৪ আয়াতে মানুষকে পোড়ামাটির মতো ঠনঠনে মাটি থেকে, আর ২৩:১২ আয়াতে কাদামাটির নির্যাস থেকে। কুরতুবী ১৫:২৬ আয়াতের আলোচনায় এর কয়েকটি শব্দকে ধারাবাহিক ক্রমে সাজান, আর এ ক্রমকে বলেন অধিকাংশের মত। প্রথমে ধুলা। তারপর পানিতে ভিজে কাদা। তারপর ফেলে রাখায় বদলে গিয়ে পরিবর্তিত কালো কাদা। শেষে শুকিয়ে ঠনঠনে মাটি। এ ক্রম ধরলে তীন একই উপাদানের একটি ধাপ। পুরো ক্রমের আলোচনা আছে ১৫:২৬ আয়াতে।"
          },
          {
            "en": "One more thing in this passage is plain from the text itself. The word Allah uses in the announcement is the word Iblis uses in his refusal. You created me from fire, he says in 38:76, and created him min tin. He says the same in 7:12, and in 17:61 he asks whether he should prostrate to one You created as clay. The material named openly by the Creator becomes, in another mouth, a reason for contempt. The verse does not argue with him here; it simply names the clay first, in Allah's own words.",
            "bn": "এ অংশে আরেকটি বিষয় আয়াতের শব্দ থেকেই স্পষ্ট। ঘোষণায় আল্লাহ যে শব্দ ব্যবহার করেছেন, অস্বীকারের সময় ইবলীসও সেই শব্দই ব্যবহার করে। ৩৮:৭৬ আয়াতে সে বলে: আপনি আমাকে আগুন থেকে সৃষ্টি করেছেন, আর তাকে সৃষ্টি করেছেন মিন তীন, কাদামাটি থেকে। ৭:১২ আয়াতেও সে একই কথা বলে। আর ১৭:৬১ আয়াতে সে প্রশ্ন তোলে, যাকে আপনি কাদামাটি দিয়ে বানিয়েছেন, আমি কি তাকে সেজদা করব? স্রষ্টা যে উপাদানের নাম খোলাখুলি বলেছেন, অন্য এক মুখে সেটাই হয়ে গেল তাচ্ছিল্যের কারণ। এখানে আয়াত তার সঙ্গে তর্কে যায় না। শুধু আল্লাহর নিজের কথায় আগেই মাটির নামটা বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shape Left Standing",
          "bn": "রেখে দেওয়া এক অবয়ব"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. A general narration in Sahih Muslim (2611), which none of them ties to this verse, speaks of the shaped clay. Anas reports that the Messenger of Allah ﷺ said: When Allah gave Adam his form in the Garden, He left him for as long as Allah willed to leave him. Iblis began to go around him, looking at what he was, and when he saw that he was hollow, he knew that he had been created a creature without self-control.",
            "bn": "এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। সহীহ মুসলিমে (২৬১১) একটি সাধারণ বর্ণনা আছে, যা তাঁদের কেউ এ আয়াতের সঙ্গে জোড়েননি। এতে গড়ে তোলা মাটির অবয়বের কথা আছে। আনাস (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহ যখন জান্নাতে আদমকে আকৃতি দিলেন, তখন যতদিন আল্লাহ চাইলেন, ততদিন তাকে রেখে দিলেন। ইবলীস তার চারপাশে ঘুরে ঘুরে দেখতে লাগল সে কী। যখন দেখল সে ভেতরে ফাঁপা, তখন বুঝে নিল, তাকে এমন সৃষ্টি হিসেবে বানানো হয়েছে, যে নিজেকে সামলে রাখতে পারে না।"
          },
          {
            "en": "Muslim records it in his Sahih with two chains. The hadith speaks of a form left for a time and of Iblis looking it over; it says nothing about the spirit or the prostration, and this article adds nothing to it. The Arabic word for the creature's state is la yatamalak, one who cannot hold himself in check. Set beside 38:71, the report shows the clay creature as needy from within, not self-sufficient, seen first by the one who would refuse to honour it.",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে দুটি সনদে হাদীসটি এনেছেন। হাদীসে আছে কিছুকাল রেখে দেওয়া এক অবয়বের কথা, আর ইবলীসের তা খুঁটিয়ে দেখার কথা। রূহ বা সেজদা নিয়ে এখানে কিছু বলা হয়নি, এ প্রবন্ধও তাতে কিছু যোগ করছে না। সৃষ্টির অবস্থা বোঝাতে আরবি শব্দ এসেছে লা ইয়াতামালাক, এমন একজন, যে নিজেকে সংযত রাখতে পারে না। ৩৮:৭১ আয়াতের পাশে রাখলে বর্ণনাটি দেখায়, মাটির এই সৃষ্টি ভেতর থেকেই মুখাপেক্ষী, নিজে নিজে স্বয়ংসম্পূর্ণ নয়। আর তাকে প্রথম খুঁটিয়ে দেখেছিল সেই, যে পরে তাকে সম্মান জানাতে অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Clay and the Honour",
          "bn": "মাটি আর মর্যাদা একসঙ্গে"
        },
        "p": [
          {
            "en": "Read whole, the verse holds two things together. The human being is announced by his material, and the material is ordinary: clay, earth wetted with water. Yet the announcement is made by Allah Himself to the angels, and in Ibn Kathir's account the command to honour this creature was given before he was made. Whatever rank the human being has does not come from the clay. It comes from Him who spoke of him before he existed.",
            "bn": "পুরো আয়াত একসঙ্গে পড়লে দুটি সত্য পাশাপাশি দেখা যায়। মানুষের ঘোষণা এসেছে তার উপাদানের নাম দিয়ে, আর উপাদানটা অতি সাধারণ: কাদামাটি, পানিতে ভেজা মাটি। অথচ ঘোষণাটা দিচ্ছেন স্বয়ং আল্লাহ, ফেরেশতাদের সামনে। ইবন কাসীরের বর্ণনা অনুযায়ী, এই সৃষ্টিকে সম্মান জানানোর আদেশ এসেছিল তাকে বানানোর আগেই। মানুষের যে মর্যাদা, তা মাটি থেকে আসেনি। এসেছে তাঁর কাছ থেকে, যিনি তার অস্তিত্বের আগেই তার কথা বলেছিলেন।"
          },
          {
            "en": "That double fact cuts against two errors. One is to despise a person for what he is made of, or where he comes from, which is the error Iblis voiced in 38:76. The other is to forget the clay in oneself and claim a worth that was given, not earned. The Prophet ﷺ in 38:69 and 38:70 shows a third thing in how he speaks: he says plainly what he does not know, and tells only what his Lord has told him.",
            "bn": "এই দ্বিমুখী সত্য দুটি ভুলের বিরুদ্ধে দাঁড়ায়। একটি ভুল হলো কাউকে তার উপাদান বা উৎসের কারণে তুচ্ছ ভাবা। ৩৮:৭৬ আয়াতে ইবলীস ঠিক এ কথাই মুখে এনেছিল। আরেকটি ভুল হলো নিজের ভেতরের মাটিকে ভুলে যাওয়া, আর যে মর্যাদা দান হিসেবে পাওয়া, তাকে নিজের অর্জন বলে দাবি করা। ৩৮:৬৯ ও ৩৮:৭০ আয়াতে নবী ﷺ তাঁর কথার ধরনে তৃতীয় এক শিক্ষা দেন। যা জানেন না, তা তিনি সোজাসুজি বলে দেন। আর শোনান শুধু ততটুকু, যতটুকু তাঁর রব তাঁকে জানিয়েছেন।"
          },
          {
            "en": "So the verse asks for a small, steady practice. Speak about the unseen only from what Allah has revealed. Measure no one by their material or their family. Clay is what we share with every other person; the honour is what Allah chose to give. And when pride rises, the kind that once refused a clear command because of a comparison, remember the first word said to the angels about you, before any honour was spoken: clay.",
            "bn": "তাই আয়াতটি চায় ছোট কিন্তু নিয়মিত এক অভ্যাস। গায়েবের ব্যাপারে কথা বলুন শুধু আল্লাহ যা নাযিল করেছেন তা থেকে। কাউকে তার উপাদান বা বংশ দিয়ে মাপবেন না। মাটি আমাদের সবার মধ্যে সাধারণ, আর মর্যাদা হলো তা, যা আল্লাহ নিজে দান করেছেন। আর যখন ভেতরে অহংকার মাথা তোলে, সেই অহংকার যা একদিন এক তুলনার জোরে স্পষ্ট আদেশ ফিরিয়ে দিয়েছিল, তখন মনে করুন, কোনো সম্মানের কথা বলার আগে ফেরেশতাদের কাছে আপনার সম্পর্কে প্রথম কোন শব্দটি বলা হয়েছিল: কাদামাটি।"
          }
        ]
      }
    ]
  },
  "38:74": {
    "sections": [
      {
        "h": {
          "en": "Every Angel, Save One",
          "bn": "সব ফেরেশতা, একজন বাদে"
        },
        "p": [
          {
            "en": "Illa Iblisa stakbara wa-kana mina l-kafirin: except Iblis; he was arrogant and was of the disbelievers. Six Arabic words, and they lean on the verse before. In 38:73 the angels prostrated, kulluhum ajma'un, all of them, every one. The emphasis is doubled, and then a single exception breaks it. The scene opened in 38:71 and 38:72, where Allah announces a human being from clay and commands the prostration once he is formed and given spirit. Those verses are not retold here.",
            "bn": "ইল্লা ইবলীসা স্তাকবারা ওয়া কানা মিনাল কাফিরীন: ইবলীস ছাড়া; সে অহংকার করল, আর সে ছিল কাফিরদের একজন। আরবিতে ছয়টি শব্দ, আর এগুলো ভর দিয়ে আছে আগের আয়াতের উপর। ৩৮:৭৩ আয়াতে ফেরেশতারা সাজদা করেছিল, কুল্লুহুম আজমাঊন, তাদের সবাই, একজনও বাদ না পড়ে। জোর দেওয়া হয়েছে দুবার, তারপর একটিমাত্র ব্যতিক্রম সেই জোরটা ভেঙে দেয়। দৃশ্যের শুরু ৩৮:৭১ ও ৩৮:৭২ আয়াতে। সেখানে আল্লাহ কাদামাটি থেকে মানুষ সৃষ্টির ঘোষণা দেন, আর বলে দেন, তাকে গড়ে রূহ ফুঁকে দেওয়ার পর সাজদায় পড়ে যেতে হবে। ওই আয়াতগুলোর কথা এখানে আর বলা হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir, in the Arabic text read for this verse, notes that Allah tells this story in al-Baqarah, at the opening of al-A'raf, in al-Hijr, al-Isra', al-Kahf and here. The close of the sentence changes from one telling to another. In 2:34 he refused, was arrogant and was of the disbelievers; Sad keeps the last two and leaves the refusal unsaid. Al-Hijr uses the same line as 38:73 for the angels and then ends: he refused to be with those who prostrated (15:31). In 7:11 he simply was not among them.",
            "bn": "এই আয়াতের জন্য পড়া আরবি তাফসীরে ইবন কাসীর মনে করিয়ে দেন, আল্লাহ এ কাহিনি বলেছেন সূরা বাকারায়, সূরা আ'রাফের শুরুতে, সূরা হিজর, ইসরা ও কাহফে, আর এখানে। প্রতিবারের বর্ণনায় বাক্যের শেষটা বদলে যায়। ২:৩৪ আয়াতে সে অস্বীকার করল, অহংকার করল, আর ছিল কাফিরদের একজন। সূরা সাদ শেষ দুটি কথা রেখেছে, অস্বীকারের কথাটা আলাদা করে বলেনি। সূরা হিজর ফেরেশতাদের বেলায় ৩৮:৭৩-এর হুবহু বাক্যটাই এনেছে, তারপর শেষ করেছে এভাবে: সে সাজদাকারীদের সঙ্গে থাকতে অস্বীকার করল (১৫:৩১)। আর ৭:১১ আয়াতে শুধু বলা হয়েছে, সে তাদের মধ্যে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Excepted, Yet Not of Them",
          "bn": "ব্যতিক্রম, তবু তাদের কেউ নয়"
        },
        "p": [
          {
            "en": "If Iblis is excepted from the angels, was he one of them? Ibn Kathir answers in the text read for this verse: wa-lam yakun minhum jinsan, kana mina l-jinn, he was not of them by kind; he was of the jinn. On that reading the command reached him along with them, and he is set apart from those who obeyed it. Other commentators held other positions. They are set out in the article on 18:50, where the Qur'an itself says he was of the jinn, and noted at 17:61; they are pointed to here, not retold.",
            "bn": "ফেরেশতাদের থেকে যদি ইবলীসকে আলাদা করা হয়, তাহলে কি সে তাদেরই একজন ছিল? এই আয়াতের জন্য পড়া তাফসীরে ইবন কাসীরের জবাব: ওয়া লাম ইয়াকুন মিনহুম জিনসান, কানা মিনাল জিন্ন। জাতের দিক থেকে সে তাদের কেউ ছিল না, সে ছিল জিনদের একজন। এই পাঠে হুকুমটা তাদের সঙ্গে তার কাছেও পৌঁছেছিল, আর যারা হুকুম মেনেছে তাদের থেকে তাকে আলাদা করা হয়েছে। অন্য তাফসীরকারদের ভিন্ন মতও আছে। সেগুলো বিস্তারিত আছে ১৮:৫০ আয়াতের প্রবন্ধে, যেখানে কুরআন নিজেই বলেছে সে জিনদের একজন। ১৭:৬১ আয়াতের প্রবন্ধেও প্রসঙ্গটা এসেছে। এখানে শুধু সেদিকে ইশারা করা হল, আবার বলা হল না।"
          },
          {
            "en": "Ibn Kathir adds a phrase about what happened inside him: fa-khanahu tab'uhu wa-jibillatuhu ahwaja ma kana ilayh, his nature and his make-up betrayed him at the very moment he most needed them. What he was made of failed him exactly when obedience was asked. Ibn Kathir does not offer it as an excuse. The same sentence calls the refusal a quarrel with his Lord, a breach of Allah's command and disbelief, as set out below.",
            "bn": "ইবন কাসীর তার ভেতরের অবস্থা নিয়ে একটা কথা যোগ করেন: ফা খানাহু তাব'উহু ওয়া জিবিল্লাতুহু আহওয়াজা মা কানা ইলাইহি। যে মুহূর্তে তার স্বভাব আর গড়নের সবচেয়ে বেশি দরকার ছিল, ঠিক তখনই সেগুলো তার সঙ্গে বিশ্বাসঘাতকতা করল। আনুগত্য যখন চাওয়া হল, তখনই তার নিজের উপাদান তাকে ডুবিয়ে দিল। তবে ইবন কাসীর এটাকে অজুহাত হিসেবে দাঁড় করান না। একই বাক্যে তিনি এই অস্বীকারকে বলেন রবের সঙ্গে বিবাদ, আল্লাহর হুকুমের বিরোধিতা আর কুফর। দ্বিতীয় ক্রিয়াটি নিয়ে নিচের অংশে সে কথা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Great a Thing to Bow",
          "bn": "মাথা নোয়ানো তার কাছে বড় ঠেকল"
        },
        "p": [
          {
            "en": "Istakbara comes from the root k-b-r, greatness. At-Tabari glosses it briefly: he did not prostrate; istakbara 'ani s-sujudi lahu ta'azzuman wa-takabburan, he held himself above prostrating to him, out of self-exaltation and arrogance. The Muyassar's sentence is close: he did not prostrate, anafatan wa-takabburan, out of disdain and arrogance. Neither gloss mentions an argument, and the verse gives none at this point. The reason Iblis offers comes two verses later, in 38:76, and its article weighs it.",
            "bn": "ইসতাকবারা শব্দের মূল ক-ব-র, যার অর্থ বড়ত্ব। তাবারী সংক্ষেপে এর ব্যাখ্যা দেন: সে সাজদা করল না; ইসতাকবারা আনিস সুজূদি লাহু তা'আযযুমান ওয়া তাকাব্বুরান। অর্থাৎ নিজেকে বড় ভেবে আর দম্ভভরে সে আদম (আঃ)-কে সাজদা করার ঊর্ধ্বে নিজেকে রাখল। মুয়াসসারের বাক্যও কাছাকাছি: সে সাজদা করল না, আনাফাতান ওয়া তাকাব্বুরান, তুচ্ছ জ্ঞান করে আর অহংকারে। কোনো ব্যাখ্যাতেই যুক্তির কথা নেই, আয়াতও এখানে কোনো যুক্তি দেয় না। ইবলীস যে কারণ দেখায়, তা আসে দুই আয়াত পরে, ৩৮:৭৬ আয়াতে, আর সেই আয়াতের প্রবন্ধে তার বিচার হয়েছে।"
          },
          {
            "en": "As-Sa'di gives the arrogance two directions in a handful of words: istakbara 'an amri rabbihi, wa-stakbara 'ala Adam. He was too proud for his Lord's command, and he was proud over Adam. One preposition faces upward, the other faces across. The pride that would not take an order from above was the same pride that looked down on the one standing beside him. In as-Sa'di's phrasing, the refusal was never only about Adam. It was first a refusal of the One who gave the command.",
            "bn": "সা'দী অল্প কয়েকটি শব্দে এই অহংকারের দুটি দিক দেখান: ইসতাকবারা আন আমরি রাব্বিহি, ওয়াসতাকবারা আলা আদম। রবের হুকুমের বেলায় সে নিজেকে বড় ভাবল, আর আদমের উপরেও নিজেকে বড় ভাবল। একটা অব্যয় উপরের দিকে তাকায়, অন্যটা পাশের দিকে। যে অহংকার উপরের হুকুম মানতে রাজি হয়নি, সেই একই অহংকার পাশে দাঁড়ানো জনকে নিচু চোখে দেখেছে। সা'দীর ভাষায় অস্বীকারটা কখনোই শুধু আদমকে নিয়ে ছিল না। আগে তা ছিল হুকুমদাতাকেই অস্বীকার।"
          },
          {
            "en": "Al-Qurtubi's note on this verse sends the reader back to his long discussion of 2:34, where the same clause stands. There he defines al-istikbar as al-isti'zam, counting a thing too great. It was as though Iblis disliked the prostration as beneath his own due and thought it too much to give Adam (AS), so that leaving it was tasfih, treating Allah's command and His wisdom as foolish. In the same place al-Qurtubi relays a short saying of Qatada: the beginning of sins was kibr, pride.",
            "bn": "এই আয়াতে কুরতুবীর টীকা পাঠককে ফেরত পাঠায় ২:৩৪ আয়াতে তাঁর দীর্ঘ আলোচনায়, যেখানে হুবহু এই বাক্যাংশটাই আছে। সেখানে তিনি আল-ইসতিকবারের সংজ্ঞা দেন আল-ইসতি'যাম, অর্থাৎ কোনো কিছুকে খুব বড় মনে করা। যেন ইবলীস সাজদাকে নিজের মর্যাদার চেয়ে নিচু কাজ ভেবে অপছন্দ করল, আর আদমকে তা দেওয়া তার কাছে অনেক বেশি মনে হল। ফলে সাজদা না করাটা হয়ে দাঁড়াল তাসফীহ, আল্লাহর হুকুম আর তাঁর হিকমতকে নির্বুদ্ধিতা বলে ধরে নেওয়া। একই জায়গায় কুরতুবী কাতাদার একটি ছোট উক্তি আনেন: গুনাহের শুরু হয়েছিল কিবর, অর্থাৎ অহংকার দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing, or Not Willing",
          "bn": "না জেনে, নাকি জেনেশুনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's own short note on 38:74 goes one step further. Anifa mina s-sujudi lahu jahlan bi-anna s-sujuda lahu ta'atun li-llah: he disdained prostrating to Adam, not knowing that prostrating to him was obedience to Allah. Then comes the principle: wa-l-anafatu min ta'ati llahi stikbaran kufr, disdain for obeying Allah, out of arrogance, is disbelief. Wa-li-dhalika kana mina l-kafirin bi-stikbarihi 'an amri llah: and that is why he was of the disbelievers, through his arrogance toward Allah's command.",
            "bn": "৩৮:৭৪ আয়াতে কুরতুবীর নিজের ছোট টীকাটা আরেক ধাপ এগিয়ে যায়: আনিফা মিনাস সুজূদি লাহু জাহলান বিআন্নাস সুজূদা লাহু তা'আতুন লিল্লাহ। আদমকে সাজদা করা যে আসলে আল্লাহরই আনুগত্য, তা না বুঝে সে সাজদাকে তুচ্ছ জ্ঞান করল। তারপর তিনি মূলনীতিটা বলেন: অহংকারবশত আল্লাহর আনুগত্যকে তুচ্ছ জ্ঞান করা কুফর। ওয়া লিযালিকা কানা মিনাল কাফিরীনা বিসতিকবারিহী আন আমরিল্লাহ। এ কারণেই আল্লাহর হুকুমের সামনে অহংকার করে সে কাফিরদের একজন হল।"
          },
          {
            "en": "On 2:34 al-Qurtubi shows that jahl, ignorance, was not the only answer. He records two views among the scholars on whether Iblis disbelieved jahlan, out of ignorance, or 'inadan, out of stubborn defiance, and says there is no disagreement that he knew Allah before his disbelief. Those who say ignorance hold that his knowledge was taken from him when he disbelieved. Those who say defiance hold that he disbelieved with his knowledge still in him.",
            "bn": "২:৩৪ আয়াতের আলোচনায় কুরতুবী দেখান, জাহল বা অজ্ঞতাই একমাত্র জবাব নয়। ইবলীস কি জাহলান, অর্থাৎ না জেনে কুফরি করেছিল, নাকি ইনাদান, অর্থাৎ জেনেশুনে জেদ করে, এ নিয়ে আলেমদের দুটি মত তিনি উল্লেখ করেন। সঙ্গে এটাও বলেন যে কুফরির আগে সে আল্লাহকে চিনত, এতে কোনো মতভেদ নেই। যাঁরা অজ্ঞতার কথা বলেন, তাঁদের মতে কুফরির মুহূর্তে তার জ্ঞান কেড়ে নেওয়া হয়েছিল। আর যাঁরা জেদের কথা বলেন, তাঁদের মতে জ্ঞান ভেতরে থাকা অবস্থাতেই সে কুফরি করেছিল।"
          },
          {
            "en": "He then quotes Ibn 'Atiyya: disbelief out of defiance while knowledge remains is unlikely, but to him it is possible, not impossible, given Allah's forsaking of whom He wills. Al-Qurtubi lays the two views side by side there and does not settle them, and this article leaves them as he left them. In the same passage he records a further difference: one view holds that Iblis was the first to disbelieve, another that disbelievers came before him, the jinn who lived on the earth.",
            "bn": "এরপর তিনি ইবন আতিয়্যার কথা আনেন। জ্ঞান থাকা অবস্থায় জেদ থেকে কুফরি করা দূরের কথা মনে হয়, তবে তাঁর মতে তা অসম্ভব নয়, কারণ আল্লাহ যাকে চান তাকে তার নিজের হাতে ছেড়ে দেন। কুরতুবী সেখানে দুটি মত পাশাপাশি রেখেছেন, কোনোটার পক্ষে রায় দেননি। এ প্রবন্ধও সেভাবেই রেখে দিল। একই আলোচনায় তিনি আরেকটি মতভেদের কথা বলেন। এক মতে ইবলীসই প্রথম কুফরি করেছিল। অন্য মতে তার আগেও কাফির ছিল, তারা পৃথিবীতে বাস করা জিনেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Was He, or Did He Become",
          "bn": "আগেই ছিল, নাকি হয়ে গেল"
        },
        "p": [
          {
            "en": "Then the second verb: wa-kana mina l-kafirin. Kana usually means was. The English and Bengali renderings used here both give became. Both readings are on record. Al-Qurtubi, on 2:34, gives the first under qila, it is said: kana here means sara, became. His evidence is 11:43, fa-kana mina l-mughraqin, said of the son of Nuh (AS), and he was among the drowned, that is, he became one of them. He adds a line of poetry about sand grouse whose eggs kanat firakhan, had become chicks.",
            "bn": "এবার দ্বিতীয় ক্রিয়া: ওয়া কানা মিনাল কাফিরীন। কানা শব্দের সাধারণ অর্থ ছিল। এখানে ব্যবহৃত ইংরেজি আর বাংলা দুই অনুবাদেই অর্থ করা হয়েছে, হয়ে গেল। দুটি পাঠই তাফসীরে আছে। ২:৩৪ আয়াতে কুরতুবী প্রথমটা আনেন কীলা, অর্থাৎ 'বলা হয়' দিয়ে: এখানে কানা মানে সারা, হয়ে গেল। প্রমাণ হিসেবে তিনি আনেন ১১:৪৩ আয়াত, নূহ (আঃ)-এর ছেলের কথা: ফাকানা মিনাল মুগরাকীন। অর্থাৎ সে ডুবে যাওয়াদের একজন হয়ে গেল। সঙ্গে একটি কবিতার চরণও আনেন, যেখানে মরুপাখির ডিমগুলো কানাত ফিরাখান, ছানা হয়ে গিয়েছিল।"
          },
          {
            "en": "Ibn Furak rejected that reading. Kana here in the sense of sara, he said, is a mistake that the principles refute. The majority of interpreters, al-Qurtubi goes on, take the sense to be that it was in Allah's knowledge that Iblis would disbelieve. Their reason: the true disbeliever and the true believer are those whom Allah knows will reach their end as such, al-muwafat. On this view the verse speaks of where Iblis would finally arrive.",
            "bn": "ইবন ফূরাক এই পাঠ মানেননি। তাঁর কথায়, এখানে কানাকে সারা অর্থে নেওয়া ভুল, মূলনীতিই তা খণ্ডন করে। কুরতুবী আরও বলেন, অধিকাংশ তাফসীরকারের মতে অর্থ হল: ইবলীস যে কুফরি করবে, তা আল্লাহর জ্ঞানে ছিল। তাঁদের যুক্তি: প্রকৃত কাফির আর প্রকৃত মুমিন তারাই, আল্লাহ জানেন যারা শেষ পর্যন্ত সেই অবস্থাতেই পৌঁছাবে। এর নাম আল-মুওয়াফাত, শেষ অবস্থায় গিয়ে পৌঁছানো। এই মতে আয়াতটি বলছে ইবলীস শেষ পর্যন্ত কোথায় গিয়ে দাঁড়াবে।"
          },
          {
            "en": "That majority reading is the one the commentaries on 38:74 itself give. At-Tabari relays it from Ibn Abbas (RA), through Abu Kurayb and Abu Bakr: kana fi 'ilmi llahi mina l-kafirin, he was, in Allah's knowledge, of the disbelievers. The Muyassar ends its sentence with the same phrase, fi 'ilmi llahi ta'ala, and as-Sa'di closes his short gloss with it too. On this reading kana keeps its everyday sense, was, and what it reports is not a change in Iblis but what Allah had known all along.",
            "bn": "৩৮:৭৪ আয়াতের তাফসীরগুলো এই অধিকাংশের মতটাই দেয়। তাবারী আবূ কুরাইব ও আবূ বকরের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: কানা ফী ইলমিল্লাহি মিনাল কাফিরীন। অর্থাৎ আল্লাহর জ্ঞানে সে কাফিরদের একজন ছিল। মুয়াসসারের বাক্যও শেষ হয় একই কথায়, ফী ইলমিল্লাহি তা'আলা। সা'দীও তাঁর ছোট ব্যাখ্যা এ কথা দিয়েই শেষ করেন। এই পাঠে কানা তার রোজকার অর্থ, ছিল, ধরে রাখে। আয়াত তখন ইবলীসের কোনো পরিবর্তনের খবর দেয় না, দেয় সেই কথার খবর যা আল্লাহ আগে থেকেই জানতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Cause and Foreknowledge Together",
          "bn": "কারণ আর পূর্বজ্ঞান একসঙ্গে"
        },
        "p": [
          {
            "en": "At-Tabari does not choose between the cause and the knowledge; he writes both into one sentence. Wa-kana bi-ta'azzumihi dhalika wa-takabburihi 'ala rabbihi wa-ma'siyatihi amrahu mimman kafara fi 'ilmi llahi s-sabiq: through that self-exaltation, his arrogance toward his Lord and his disobedience of His command, he was of those who disbelieved in Allah's prior knowledge. The disbelief, he adds, was denying His lordship and refusing the obedient submission owed to Him.",
            "bn": "কারণ আর জ্ঞানের মধ্যে তাবারী কোনোটা বেছে নেন না, দুটোকেই এক বাক্যে লেখেন: ওয়া কানা বিতা'আযযুমিহী যালিকা ওয়া তাকাব্বুরিহী আলা রাব্বিহী ওয়া মা'সিয়াতিহী আমরাহু মিম্মান কাফারা ফী ইলমিল্লাহিস সাবিক। নিজেকে বড় ভাবা, রবের সামনে অহংকার আর তাঁর হুকুম অমান্য করা, এসবের মধ্য দিয়ে সে তাদের একজন ছিল, আল্লাহর আগের জ্ঞানে যারা কুফরি করেছে। তারপর তিনি বলেন সেই কুফরি কী ছিল। ইবলীস আল্লাহর রুবূবিয়াত অস্বীকার করল। আর আনুগত্যে মাথা নোয়ানোর যে স্বীকৃতি তার দেওয়ার কথা ছিল, তা প্রত্যাখ্যান করল।"
          },
          {
            "en": "Others on this verse put the weight on the cause. Ibn Kathir's sentence ends wa-kafara bi-dhalik, and by that he disbelieved. Al-Qurtubi's note says he was of the disbelievers bi-stikbarihi, through his arrogance. Ma'arif al-Qur'an, citing the Tafsir Kabir on the passage from 38:71 to 38:74, names envy and arrogance as what kept Iblis from prostrating. So the commentaries give two emphases: what the refusal made of him, and what Allah already knew. At-Tabari holds both; the others lean one way or the other.",
            "bn": "এই আয়াতের অন্য তাফসীরকারেরা জোর দেন কারণের উপর। ইবন কাসীরের বাক্য শেষ হয় ওয়া কাফারা বিযালিকা দিয়ে, আর এর দ্বারাই সে কুফরি করল। কুরতুবীর টীকা বলে, বিসতিকবারিহী, নিজের অহংকারের কারণে সে কাফিরদের একজন হল। মাআরিফুল কুরআন ৩৮:৭১ থেকে ৩৮:৭৪ আয়াতের আলোচনায় তাফসীরে কাবীরের বরাতে বলে, হিংসা আর অহংকারই ইবলীসকে সাজদা থেকে আটকে রেখেছিল। তাহলে তাফসীরে জোর পড়েছে দুই জায়গায়। একটা হল অস্বীকার তাকে কী বানাল, অন্যটা হল আল্লাহ আগে থেকেই কী জানতেন। তাবারী দুটোই ধরে রাখেন, অন্যরা এক দিকে একটু বেশি ঝোঁকেন।"
          },
          {
            "en": "A reader may ask how foreknowledge sits with choice. The commentaries read for this verse do not take that question up, and this article does not answer it on their behalf. What every reading shares is plainer: istakbara has Iblis as its subject. No commentator consulted here places the arrogance anywhere but in him, or names the prior knowledge as the reason he refused.",
            "bn": "পাঠকের মনে প্রশ্ন জাগতে পারে, আল্লাহর আগের জ্ঞানের সঙ্গে বান্দার বেছে নেওয়ার সম্পর্ক তাহলে কী? এই আয়াতের জন্য পড়া তাফসীরগুলো এখানে সে প্রশ্নে যায়নি, আর এ প্রবন্ধও তাদের হয়ে তার জবাব দিচ্ছে না। তবে সব পাঠে যে কথাটা এক, তা আরও সহজ: ইসতাকবারা ক্রিয়ার কর্তা ইবলীস নিজে। এখানে দেখা কোনো তাফসীরকার অহংকারটাকে তার বাইরে কোথাও রাখেননি, আর কেউই আগের জ্ঞানকে তার অস্বীকারের কারণ বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Weighed at the Close",
          "bn": "আমলের বিচার শেষটায়"
        },
        "p": [
          {
            "en": "None of the commentaries read for 38:74 attaches a hadith to it, and none gives an occasion of revelation. Al-Qurtubi, though, in the discussion of 2:34 to which his note here points, backs the majority reading of kana with a sound narration. This is correct, he writes, because of the words of the Prophet ﷺ in Sahih al-Bukhari: wa-innama l-a'malu bi-l-khawatim, and deeds are only by their endings. The link to the clause is al-Qurtubi's, made on 2:34; the commentaries on this verse do not make it.",
            "bn": "৩৮:৭৪ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, শানে নুযূলও দেয়নি। তবে এখানকার টীকায় কুরতুবী যে ২:৩৪ আয়াতের আলোচনার দিকে ইশারা করেছেন, সেখানে তিনি কানা শব্দের অধিকাংশের পাঠকে একটি সহীহ বর্ণনা দিয়ে মজবুত করেন। তিনি লেখেন, এটাই সঠিক, কারণ সহীহ বুখারীতে নবী ﷺ বলেছেন: ওয়া ইন্নামাল আ'মালু বিল খাওয়াতীম, আমল তো শেষ অবস্থা দিয়েই বিচার হয়। বাক্যাংশটির সঙ্গে এই যোগসূত্র কুরতুবীর, ২:৩৪ আয়াতে টানা। এই আয়াতের তাফসীরগুলো তা করেনি।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (6607) from Sahl ibn Sa'd. In one campaign a man fought harder for the Muslims than anyone, yet the Prophet ﷺ said that whoever wished to see a man of the people of the Fire should look at him. Later, wounded, the man hurried his own death with his sword. Then the Prophet ﷺ said: Truly the servant does the deeds of the people of the Fire while he is of the people of the Garden, and does the deeds of the people of the Garden while he is of the people of the Fire; and deeds are only by their endings.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৬৬০৭) সাহল ইবন সা'দ (রাঃ) থেকে এটি বর্ণনা করেছেন। এক অভিযানে এক লোক মুসলিমদের পক্ষে সবার চেয়ে বেশি লড়াই করছিল। অথচ নবী ﷺ বললেন, কেউ জাহান্নামি লোক দেখতে চাইলে যেন একে দেখে। পরে আহত হয়ে লোকটা নিজের তলোয়ার দিয়ে মৃত্যু ত্বরান্বিত করল। তখন নবী ﷺ বললেন: বান্দা জাহান্নামিদের আমল করে, অথচ সে জান্নাতিদের একজন। আবার জান্নাতিদের আমল করে, অথচ সে জাহান্নামিদের একজন। আমল তো শেষ অবস্থা দিয়েই বিচার হয়।"
          },
          {
            "en": "Under istakbara on 2:34, al-Qurtubi also cites the narration that defines pride. Muslim records it in his Sahih (91) from 'Abdullah ibn Mas'ud (RA), that the Prophet ﷺ said: No one will enter the Garden who has in his heart the weight of a speck of pride. A man said: a man likes his garment to be fine and his sandals fine. He said: Allah is beautiful and loves beauty. Pride is batar al-haqq wa-ghamt an-nas, rejecting the truth and looking down on people. The article on 15:33 also sets it out.",
            "bn": "২:৩৪ আয়াতে ইসতাকবারা প্রসঙ্গে কুরতুবী অহংকারের সংজ্ঞা দেওয়া হাদীসটিও আনেন। মুসলিম তাঁর সহীহ গ্রন্থে (৯১) আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: যার অন্তরে অণু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। এক ব্যক্তি বলল, মানুষ তো চায় তার কাপড় সুন্দর হোক, তার জুতা সুন্দর হোক। তিনি বললেন: আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হল বাতারুল হাক্ক ওয়া গামতুন নাস, সত্যকে প্রত্যাখ্যান করা আর মানুষকে তুচ্ছ করা। ১৫:৩৩ আয়াতের প্রবন্ধেও হাদীসটি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Label to Pin on Anyone",
          "bn": "কারও গায়ে সাঁটার তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one named being, Iblis, and what it says of him is Allah's own verdict. It licenses nothing against any living person or community. Ma'arif al-Qur'an, citing the Tafsir Kabir, likens the envy and arrogance of the Arabian polytheists who rejected the Prophet ﷺ to his, a reading the article on 38:71 already discusses. That comparison describes people of the past. It gives no one the right to call an opponent Iblis, or to number anyone among the disbelievers.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন নির্দিষ্ট সত্তার কথা বলে, সে ইবলীস। তার সম্পর্কে যা বলা হয়েছে, তা আল্লাহর নিজের রায়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। মাআরিফুল কুরআন তাফসীরে কাবীরের বরাতে নবী ﷺ-কে প্রত্যাখ্যানকারী আরবের মুশরিকদের হিংসা আর অহংকারকে ইবলীসের সঙ্গে তুলনা করেছে। ৩৮:৭১ আয়াতের প্রবন্ধে সে পাঠ নিয়ে আলোচনা হয়ে গেছে। তুলনাটা অতীতের এক দলের বর্ণনা। এর জোরে কেউ প্রতিপক্ষকে ইবলীস বলার বা কাউকে কাফিরদের দলে গোনার অধিকার পায় না।"
          },
          {
            "en": "The commentaries point the other way, toward oneself. If the decisive fact is an ending that only Allah knows, no one can claim it for another. Al-Qurtubi says as much on 2:34, in a passage on people credited with wonders: no one can be certain that a given man will die a believer, and the man himself cannot be certain either. So the verse asks each reader to keep watch over the heart. Bow where Allah commands, notice the moment a command feels beneath you, and ask Him for a good ending.",
            "bn": "তাফসীরগুলো বরং উল্টো দিকে, নিজের দিকে আঙুল তোলে। আসল কথা যদি হয় সেই শেষ পরিণতি, যা কেবল আল্লাহ জানেন, তাহলে অন্যের হয়ে তা দাবি করার সাধ্য কারও নেই। কারামত বা অলৌকিক ঘটনা যাদের হাতে ঘটে বলে শোনা যায়, তাদের নিয়ে ২:৩৪ আয়াতের আলোচনায় কুরতুবী এ কথাই বলেন। কোনো লোক ঈমান নিয়ে মারা যাবে কি না, কেউ নিশ্চিত হতে পারে না, এমনকি লোকটা নিজেও না। তাই আয়াতটি নিজের অন্তরের উপর পাহারা বসাতে বলে। আল্লাহ যেখানে হুকুম দেন সেখানে নত হোন। কোনো হুকুম নিজের মর্যাদার চেয়ে নিচু মনে হলে সেই মুহূর্তটা চিনে নিন। আর তাঁর কাছে ভালো শেষের দোয়া করুন।"
          }
        ]
      }
    ]
  },
  "38:76": {
    "sections": [
      {
        "h": {
          "en": "A Reply in Two Halves",
          "bn": "দুই ভাগে গড়া এক জবাব"
        },
        "p": [
          {
            "en": "The scene opens at 38:71, where Allah tells the angels that He is about to create a human being from clay, and at 38:72 tells them to fall down in prostration once He has proportioned him and breathed into him. At 38:73 the angels prostrate, all of them together. At 38:74 Iblis alone does not, and the verse says he was arrogant and was of the disbelievers. Then 38:75 asks him directly what prevented him from prostrating to him whom Allah created with His hands. This verse is his answer.",
            "bn": "দৃশ্যটা শুরু হয় ৩৮:৭১ আয়াতে। আল্লাহ ফেরেশতাদের জানান, তিনি মাটি থেকে মানুষ সৃষ্টি করতে যাচ্ছেন। ৩৮:৭২ আয়াতে বলেন, তাকে ঠিকঠাক গড়ে তার ভেতরে রূহ ফুঁকে দিলে তোমরা তার সামনে সাজদায় পড়ে যেও। ৩৮:৭৩ আয়াতে ফেরেশতারা সবাই একসঙ্গে সাজদা করে। ৩৮:৭৪ আয়াতে শুধু ইবলীস করে না। আয়াত বলে, সে অহংকার করল আর কাফিরদের দলে চলে গেল। এরপর ৩৮:৭৫ আয়াতে সরাসরি প্রশ্ন আসে: যাকে আল্লাহ নিজ হাতে সৃষ্টি করেছেন, তাকে সাজদা করতে কিসে তাকে বাধা দিল? এই আয়াত সেই প্রশ্নের জবাব।"
          },
          {
            "en": "The reply has ten Arabic words. After qala, he said, come three for the claim, ana khayrun minhu, I am better than him, and six for the reason, in two matching halves: khalaqtani min narin, You created me from fire, wa-khalaqtahu min tinin, and You created him from clay. The same reply stands word for word at 7:12, and Ibn Kathir lists the places the story is told: al-Baqarah, al-A'raf, al-Hijr, al-Isra', al-Kahf and here. The reflection at 15:33 followed the motive behind Iblis's refusal. This one stays with his argument, and with what the commentators answer to it.",
            "bn": "জবাবটা আরবিতে দশটি শব্দের। কালা, সে বলল, তার পরে তিনটি শব্দে দাবি: আনা খাইরুম মিনহু, আমি তার চেয়ে উত্তম। বাকি ছয়টি শব্দে কারণ, দুই সমান ভাগে: খালাকতানী মিন নার, আপনি আমাকে আগুন থেকে সৃষ্টি করেছেন, ওয়া খালাকতাহু মিন তীন, আর তাকে সৃষ্টি করেছেন মাটি থেকে। হুবহু একই জবাব আছে ৭:১২ আয়াতে। ইবন কাসীর জানান, কাহিনিটা এসেছে আল-বাকারা, আল-আরাফ, আল-হিজর, আল-ইসরা ও আল-কাহফে, আর এখানে। ১৫:৩৩ আয়াতের আলোচনায় ইবলীসের অস্বীকারের পেছনের মনোভাব খোঁজা হয়েছে। এখানে নজর তার যুক্তির দিকে, আর সে যুক্তির জবাবে তাফসীরকারেরা কী বলেন সেদিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Choice He Was Offered",
          "bn": "দেওয়া দুই পথের কোনোটিই নয়"
        },
        "p": [
          {
            "en": "The question at 38:75 ends with two possibilities: a-stakbarta am kunta mina l-'alin, were you arrogant, or were you among the high ones? At-Tabari hears the reply as declining both. He paraphrases Iblis: I did not prostrate to the one You commanded me to prostrate to because I am better than him. I did not do it out of arrogance towards You, nor because I was among the high ones, but because I am nobler than him. In Iblis's own telling, the refusal was neither pride nor rank. It was simply the truth about worth.",
            "bn": "৩৮:৭৫ আয়াতের প্রশ্ন শেষ হয় দুটি সম্ভাবনা দিয়ে: আসতাকবারতা আম কুনতা মিনাল আলীন, তুমি কি অহংকার করলে, নাকি তুমি উঁচুদের একজন ছিলে? তাবারীর পাঠে ইবলীসের জবাব দুটোই নাকচ করে। তিনি ইবলীসের কথাটা নিজের ভাষায় খুলে বলেন: যাকে সাজদা করতে আপনি হুকুম দিয়েছিলেন, তাকে আমি সাজদা করিনি, কারণ আমি তার চেয়ে উত্তম। আপনার উপর অহংকার করে সাজদা থেকে বিরত থাকিনি, উঁচুদের একজন ছিলাম বলেও নয়। বিরত থেকেছি এজন্য যে আমি তার চেয়ে মর্যাদায় বড়। ইবলীসের নিজের বয়ানে তাই এটা অহংকারও নয়, পদমর্যাদাও নয়। তার দাবি, এ শুধু কার মূল্য বেশি, সেই সত্যি কথা।"
          },
          {
            "en": "Yet the passage has given its verdict before he speaks. At 38:74 the Qur'an says of him istakbara, he was arrogant. At-Tabari himself, in the same comment, says that what destroyed Iblis was his istikbar, his arrogance in refusing to prostrate to Adam (AS), resting on his claim to be better. So the reader holds two descriptions of one act. Iblis's is a statement about materials. The Qur'an's is a single word. Pride, the passage suggests, seldom introduces itself by its own name.",
            "bn": "অথচ সে মুখ খোলার আগেই রায়টা দেওয়া হয়ে গেছে। ৩৮:৭৪ আয়াতে কুরআন তার সম্পর্কে বলেছে ইসতাকবারা, সে অহংকার করল। তাবারীও একই আলোচনায় বলেন, ইবলীসকে ধ্বংস করেছে তার ইসতিকবার, অর্থাৎ অহংকারভরে আদম (আঃ)-কে সাজদা করতে অস্বীকার। আর সেই অহংকারের ভিত ছিল নিজেকে উত্তম বলে দাবি করা। পাঠকের সামনে তাই একই কাজের দুটি বর্ণনা। ইবলীসেরটা উপাদান নিয়ে একটা বক্তব্য। কুরআনেরটা একটিমাত্র শব্দ। অহংকার নিজের আসল নাম নিয়ে খুব কমই সামনে আসে, আয়াতগুলো যেন সেটাই দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than, Said Short",
          "bn": "খাইর শব্দে লুকানো তুলনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the word khayr. He quotes al-Farra': some Arabs say ana akhyaru minhu and ashar minhu, I am better than him and worse than him, and that fuller form is the original; it was shortened because the words are used so often. So khayrun minhu is a true comparative, better than him, not merely good. The Muyassar puts the claim in the plainer comparative afdalu minhu, more excellent than him, and Ibn Kathir reports it as a claim, idda'a, that he was better than Adam.",
            "bn": "কুরতুবী খাইর শব্দটায় একটু থামেন। তিনি ফাররার কথা আনেন: কিছু আরব বলে আনা আখইয়ারু মিনহু, আশাররু মিনহু, অর্থাৎ আমি তার চেয়ে ভালো, তার চেয়ে মন্দ। এই পূর্ণ রূপটাই আসল। বেশি ব্যবহারের ফলে ছোট হয়ে গেছে। তাই খাইরুম মিনহু আসলে তুলনার শব্দ, শুধু ভালো নয়, তার চেয়ে ভালো। মুয়াসসার দাবিটা লেখেন আরও সাদা তুলনাবাচক শব্দে, আফদালু মিনহু, তার চেয়ে শ্রেষ্ঠ। আর ইবন কাসীর এটাকে দাবি হিসেবেই উল্লেখ করেন: সে দাবি করল, সে আদমের চেয়ে উত্তম।"
          },
          {
            "en": "A comparative needs a second term, and here the second term is Adam. Iblis's account of himself cannot stand without someone placed beneath him. The commentators also note to whom the words are spoken. Ibn Kathir says he disputed with his Lord about Adam, khasama rabbahu fihi. The Muyassar and as-Sa'di both introduce the reply with mu'aridan li-rabbihi, setting himself against his Lord, and as-Sa'di adds wa-munaqidan, contradicting Him. The argument is about two creatures, but it is addressed to their Maker.",
            "bn": "তুলনার জন্য দ্বিতীয় একজন লাগে। এখানে সেই দ্বিতীয়জন আদম (আঃ)। কাউকে নিচে না রাখলে ইবলীসের নিজের পরিচয়টাই দাঁড়ায় না। কথাগুলো কাকে বলা হচ্ছে, তাফসীরকারেরা সেটাও খেয়াল করেন। ইবন কাসীর বলেন, আদমকে নিয়ে সে তার রবের সঙ্গে বিবাদ করল, খাসামা রাব্বাহু ফীহ। মুয়াসসার আর সা'দী দুজনেই জবাবটার আগে লেখেন মুআরিদান লি-রাব্বিহী, নিজের রবের বিরুদ্ধে দাঁড়িয়ে। সা'দী যোগ করেন ওয়া মুনাকিদান, তাঁর কথার উল্টো বলে। তর্কটা দুই সৃষ্টিকে নিয়ে, কিন্তু তা ছোড়া হয়েছে তাদের স্রষ্টার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "In His Claim, Fire Wins",
          "bn": "তার দাবিতে আগুনই বড়"
        },
        "p": [
          {
            "en": "The verse names the two materials and leaves the step between them unsaid. The commentators supply it, and each marks it as Iblis's reasoning, not theirs. At-Tabari has him say: You created me from fire and him from clay, and fire eats clay and burns it, so fire is better than clay. The Muyassar ends the same way: and fire is better than clay. Ibn Kathir writes that fire is better than clay fi za'mihi, in his claim. That phrase keeps the premise inside the speaker's mouth, and this article keeps it there too.",
            "bn": "আয়াত দুটি উপাদানের নাম বলে, কিন্তু মাঝের ধাপটা মুখে আনে না। তাফসীরকারেরা সেটা পূরণ করেন, আর প্রত্যেকে স্পষ্ট করে দেন যে যুক্তিটা ইবলীসের, তাঁদের নয়। তাবারীর বর্ণনায় ইবলীস বলছে: আপনি আমাকে আগুন থেকে আর তাকে মাটি থেকে বানিয়েছেন। আগুন মাটিকে খেয়ে ফেলে, পুড়িয়ে দেয়, অতএব আগুন মাটির চেয়ে ভালো। মুয়াসসারও একই কথায় শেষ করেন: আর আগুন মাটির চেয়ে উত্তম। ইবন কাসীর লেখেন, আগুন মাটির চেয়ে ভালো, ফী যা'মিহী, অর্থাৎ তার দাবিমতে। এই ছোট কথাটা যুক্তিটাকে বক্তার মুখেই আটকে রাখে। এই লেখাও সেটাকে সেখানেই রাখছে।"
          },
          {
            "en": "Ibn Kathir then gives his verdict: wa-qad akhta'a fi dhalik, he erred in that, went against the command of Allah, and by it disbelieved. Al-Baghawi, on this verse, only repeats its words. The reflection at 15:33 traced how such reasoning slides from a fact about material to a claim about worth, and left the rebuttal for another verse, since none of the commentaries there offered it. On 38:76 two of them do. Al-Qurtubi and as-Sa'di both take the premise apart, but they go about it in two different ways.",
            "bn": "এরপর ইবন কাসীর রায় দেন: ওয়া কাদ আখতাআ ফী যালিক, এতে সে ভুল করেছে, আল্লাহর হুকুমের বিরোধিতা করেছে, আর এর মাধ্যমে কুফরি করেছে। বাগাভী এ আয়াতে শুধু আয়াতের শব্দগুলোই আবার বলেন। ১৫:৩৩ আয়াতের আলোচনায় দেখানো হয়েছিল, এমন যুক্তি কীভাবে উপাদানের তথ্য থেকে পিছলে মূল্যের দাবিতে গিয়ে ঠেকে। তবে সেখানকার কোনো তাফসীরে খণ্ডন ছিল না বলে জবাবটা অন্য আয়াতের জন্য রাখা হয়েছিল। ৩৮:৭৬ আয়াতে দুজন তাফসীরকার সে জবাব দেন। কুরতুবী আর সা'দী দুজনেই যুক্তিটার ভিত ভাঙেন, তবে দুজনের পথ আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Kind, or Clay Above",
          "bn": "সব উপাদান এক, নাকি মাটিই উপরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's answer is short. Iblis preferred fire to clay, he says, and this was ignorance on his part, jahl, because al-jawahir mutajanisa, the substances are of one kind. Fa-qasa fa-akhta'a l-qiyas: he reasoned by analogy and got the analogy wrong. On this reading the flaw sits at the root. If created substances share one nature, no material carries a rank of its own, and the step from what a thing is made of to what it is worth had no ground to stand on. Al-Qurtubi refers the reader to his fuller treatment in al-A'raf, which this article does not draw on.",
            "bn": "কুরতুবীর জবাব সংক্ষিপ্ত। তিনি বলেন, ইবলীস আগুনকে মাটির উপরে স্থান দিল, আর এটা ছিল তার জাহল, অজ্ঞতা। কারণ আল-জাওয়াহিরু মুতাজানিসা, সব উপাদান মূলে একই জাতের। ফাকাসা ফাআখতাআল কিয়াস: সে কিয়াস করল, আর কিয়াসেই ভুল করল। এই পাঠে গলদটা একেবারে গোড়ায়। সৃষ্ট উপাদানগুলো যদি একই প্রকৃতির হয়, তবে কোনো উপাদানের নিজস্ব কোনো মর্যাদা নেই। কিসের তৈরি তা দেখে কে কত দামি, সে সিদ্ধান্তে যাওয়ার মাটিই তখন থাকে না। কুরতুবী বিস্তারিত আলোচনার জন্য পাঠককে সূরা আল-আরাফে পাঠান। এই লেখা সেখান থেকে কিছু নেয়নি।"
          },
          {
            "en": "As-Sa'di calls it qiyas fasid, a corrupt analogy, and answers it on its own terms. The element of fire, he writes, is the matter of evil and corruption, of rising up, recklessness and lightness. The element of clay is the matter of steadiness and humility, and it brings forth every kind of tree and plant. Clay overcomes fire and puts it out. Fire needs some material to keep it alive, while clay stands by itself. If the two are to be ranked at all, on his account the ranking runs the other way.",
            "bn": "সা'দী একে বলেন কিয়াস ফাসিদ, নষ্ট কিয়াস, আর তিনি জবাব দেন ইবলীসের নিজের মাপকাঠিতেই। তাঁর ভাষায়, আগুনের উপাদান মন্দ ও ফাসাদের উৎস, উপরে ওঠার ঝোঁক, হঠকারিতা আর হালকামির উৎস। মাটির উপাদান স্থিরতা ও বিনয়ের উৎস। নানা রকম গাছ আর উদ্ভিদ মাটি থেকেই বের হয়। মাটি আগুনকে হারিয়ে দেয়, নিভিয়ে দেয়। আগুন টিকে থাকতে অন্য কোনো জ্বালানি চায়, অথচ মাটি নিজেই নিজের উপর দাঁড়িয়ে থাকে। দুটির মধ্যে উঁচু-নিচু করতেই হলে, সা'দীর হিসাবে পাল্লা ঝোঁকে উল্টো দিকে।"
          },
          {
            "en": "The two answers are not the same, and they are worth keeping apart. Al-Qurtubi denies that the substances can be ranked at all. As-Sa'di grants that they differ, and argues that clay comes out the nobler. One removes the ladder; the other turns it upside down. This article takes no side between their methods. On the verdict they agree: the analogy fails. And the reader can see what both answers share. An argument built on what one is made of could not stand up to careful reasoning, and it had been raised against a command.",
            "bn": "দুটি জবাব এক নয়, আর এদের আলাদা করে রাখাই ভালো। কুরতুবী বলেন, উপাদানের মধ্যে উঁচু-নিচু করাই যায় না। সা'দী মেনে নেন যে উপাদানগুলো আলাদা, তারপর দেখান যে মাটিই বেশি মর্যাদার। একজন সিঁড়িটাই সরিয়ে দেন, অন্যজন সিঁড়িটা উল্টে দেন। এদের পদ্ধতির মধ্যে এই লেখা কোনো পক্ষ নিচ্ছে না। রায়ের বেলায় দুজন একমত: কিয়াসটা টেকে না। আর দুই জবাবের মিলটাও পাঠকের চোখে পড়ে। কে কিসের তৈরি, তার উপর দাঁড় করানো যুক্তি সতর্ক বিচারের সামনে টেকেনি। অথচ সেই যুক্তিই তোলা হয়েছিল একটা হুকুমের বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Elder and His Pupils",
          "bn": "গুরু আর তার শাগরেদেরা"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a sentence that turns the verse outward. Fa-hadha qiyasu shaykhi l-qawm: this is the analogy of the elder of the company, with which he opposed al-amr ash-shifahi, the command Allah spoke to him directly, and its utter falsity has now become plain. Then he asks: so what do you think of the analogies of the pupils, who opposed the truth with analogies of their own? All of them, he says, are greater in falsity and corruption than this.",
            "bn": "সা'দী শেষ করেন এমন এক বাক্যে, যা আয়াতটাকে বাইরের দিকে ঘুরিয়ে দেয়। ফাহাযা কিয়াসু শাইখিল কওম: এ হলো দলের গুরুর কিয়াস। এই কিয়াস দিয়ে সে আল-আমরুশ শিফাহীর বিরোধিতা করেছিল, অর্থাৎ আল্লাহ তাকে সরাসরি মুখে যে হুকুম দিয়েছিলেন তার। আর এর চরম অসারতা এখন স্পষ্ট। তারপর তিনি প্রশ্ন করেন: তাহলে সেই শাগরেদদের কিয়াসের কী অবস্থা, যারা নিজেদের কিয়াস দিয়ে হকের বিরোধিতা করেছে? তাঁর মতে সেগুলোর সবই এই কিয়াসের চেয়েও বেশি অসার, বেশি নষ্ট।"
          },
          {
            "en": "His target is not reasoning as such, nor analogy as a tool. The fault he names is reasoning aimed against a command. The contrast he draws is pointed: the elder heard the order with no intermediary and still answered it with an argument, and the pupils' arguments, he says, are weaker still. The question his sentence leaves with the reader is not whether to think, but where the thinking is pointed. Is it trying to understand what Allah has said, or trying to find a way around it?",
            "bn": "তাঁর আপত্তি চিন্তা করা নিয়ে নয়, কিয়াস নামের পদ্ধতি নিয়েও নয়। তিনি দোষ ধরেন সেই যুক্তির, যা হুকুমের বিরুদ্ধে তাক করা। তুলনাটা ধারালো। গুরু হুকুম শুনেছিল কোনো মাধ্যম ছাড়াই, তবু জবাব দিয়েছিল যুক্তি দিয়ে। আর সা'দী বলেন, শাগরেদদের যুক্তি তার চেয়েও দুর্বল। তাঁর বাক্য পাঠকের হাতে যে প্রশ্ন রেখে যায়, তা চিন্তা করা উচিত কিনা সেটা নয়। প্রশ্ন হলো চিন্তাটা কোন দিকে তাক করা। আল্লাহ যা বলেছেন তা বোঝার দিকে, নাকি তা এড়িয়ে যাওয়ার রাস্তা খোঁজার দিকে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Man From Among Us",
          "bn": "আমাদেরই মধ্যকার একজন"
        },
        "p": [
          {
            "en": "At-Tabari reads the scene as aimed at its first hearers. This, he says, is taqri', a rebuke from Allah to the polytheists who disbelieved in Muhammad ﷺ and refused to follow him and what he brought from Allah, too proud to become the followers of a man from among themselves. He cites their own words: a-unzila 'alayhi dh-dhikru min baynina, has the Reminder been sent down to him out of all of us? (38:8), and hal hadha illa basharun mithlukum, is this anything but a human being like you? (21:3).",
            "bn": "তাবারী দৃশ্যটাকে পড়েন এর প্রথম শ্রোতাদের দিকে তাক করা কথা হিসেবে। তাঁর মতে এটা তাকরী, আল্লাহর পক্ষ থেকে সেই মুশরিকদের প্রতি ধমক, যারা মুহাম্মাদ ﷺ-কে অস্বীকার করেছিল। তারা তাঁর আনুগত্য করতে আর আল্লাহর কাছ থেকে তিনি যা এনেছেন তা মানতে রাজি হয়নি। নিজেদেরই একজন মানুষের অনুসারী হতে তাদের অহংকারে বেধেছিল। তাবারী তাদের নিজেদের কথা তুলে আনেন: আউনযিলা আলাইহিয যিকরু মিম বাইনিনা, আমাদের সবার মধ্যে কেবল তার উপরই কি উপদেশবাণী নাজিল হলো? (৩৮:৮)। আর হাল হাযা ইল্লা বাশারুম মিসলুকুম, এ তো তোমাদেরই মতো একজন মানুষ, এর বেশি কী? (২১:৩)।"
          },
          {
            "en": "So, at-Tabari goes on, Allah told them how Iblis was destroyed by his arrogance at prostrating to Adam, through his claim to be better, until he became an accursed devil and Allah's curse fell due on him. The story warned them that their own arrogance towards Muhammad ﷺ, and their denial of him out of envy and self-importance, could earn them the curse and wrath that Iblis earned. The surah opened with that very objection at 38:8. Near its close, the oldest instance of it is told.",
            "bn": "তাবারী বলে চলেন, তাই আল্লাহ তাদের শোনালেন ইবলীসের কাহিনি। নিজেকে উত্তম দাবি করে আদম (আঃ)-কে সাজদা করতে অহংকার দেখিয়ে সে কীভাবে ধ্বংস হলো, শেষে বিতাড়িত শয়তানে পরিণত হলো, আর তার উপর আল্লাহর লানত অবধারিত হলো। কাহিনিটা ছিল তাদের জন্য সতর্কবার্তা। হিংসা আর বড়ত্বের বশে মুহাম্মাদ ﷺ-এর প্রতি তাদের অহংকার আর তাঁকে অস্বীকার তাদেরও সেই লানত ও ক্রোধের যোগ্য করে তুলতে পারে, যার যোগ্য হয়েছিল ইবলীস। সূরাটা শুরুই হয়েছিল ৩৮:৮ আয়াতের ঠিক এই আপত্তি দিয়ে। শেষের দিকে এসে শোনানো হলো সেই আপত্তির সবচেয়ে পুরোনো নজির।"
          },
          {
            "en": "This needs saying plainly. The verse reports what Iblis said, and at-Tabari's reading describes the deniers named in his comment. Neither licenses anything against any living person or community. Neither gives anyone the right to call an opponent Iblis, or to treat any people, family or group as carrying his nature. The warning in at-Tabari's reading in fact runs inward. It is addressed to whoever hears the truth from someone and turns it away because the bearer seems no greater than himself, and that is a question to put to oneself first.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় ইবলীস কী বলেছিল, আর তাবারীর পাঠ বর্ণনা করে তাঁর আলোচনায় যাদের কথা এসেছে সেই অস্বীকারকারীদের। এর কোনোটিই কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। প্রতিপক্ষকে ইবলীস বলে ডাকার, কিংবা কোনো জাতি, পরিবার বা গোষ্ঠীর মধ্যে তার স্বভাব আছে বলে ধরে নেওয়ার অধিকারও কাউকে দেয় না। তাবারীর পাঠে সতর্কবার্তার মুখ আসলে ভেতরের দিকে। কেউ যখন অন্য কারও মুখে সত্য শোনে, আর বক্তাকে নিজের চেয়ে বড় মনে হয় না বলে তা ফিরিয়ে দেয়, কথাটা তারই জন্য। প্রশ্নটা তাই আগে নিজেকেই করতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ranked by What Was Given",
          "bn": "পাওয়া জিনিসে নিজের দাম"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, so none is quoted here; the general narrations on pride and on what the jinn and Adam were created from are set out, with their sources, at 15:33 and 18:50. What followed the reply is summed up by Ibn Kathir: Allah drove Iblis from His mercy and named him Iblis to make known that he had ablasa, been left in despair, of mercy. The words spoken to him belong to 38:77 and 38:78, and are left for those verses.",
            "bn": "এ আয়াতের সংগৃহীত কোনো তাফসীরেই এর সঙ্গে কোনো হাদিস জুড়ে দেওয়া নেই, তাই এখানেও কোনো হাদিস আনা হলো না। অহংকার নিয়ে, আর জিন ও আদম (আঃ) কিসের তৈরি তা নিয়ে সাধারণ বর্ণনাগুলো সূত্রসহ এসেছে ১৫:৩৩ ও ১৮:৫০ আয়াতের আলোচনায়। জবাবের পরে কী ঘটল, ইবন কাসীর তা সংক্ষেপে বলেন: আল্লাহ তাকে নিজের রহমত থেকে দূর করে দিলেন। তার নাম রাখলেন ইবলীস, এটা জানিয়ে দিতে যে সে রহমত থেকে আবলাসা, নিরাশ হয়ে গেছে। তাকে যা বলা হয়েছিল তা আছে ৩৮:৭৭ ও ৩৮:৭৮ আয়াতে, সে আলোচনা ওই আয়াতগুলোর জন্য রইল।"
          },
          {
            "en": "Look once more at what the reason is made of. Both halves begin with khalaqta, You created. The whole of Iblis's case for himself rests on what Allah did. Neither fire nor clay was chosen or earned by the creature made from it. He took what he had been given and presented it as merit, and then set it against the Giver's own command. That is the pattern worth watching for in oneself: ranking oneself by intelligence, lineage, eloquence, even knowledge of religion, all of which were received before they were ever used.",
            "bn": "কারণটা কী দিয়ে গড়া, আরেকবার দেখুন। দুই ভাগই শুরু হয়েছে খালাকতা দিয়ে, আপনি সৃষ্টি করেছেন। নিজের পক্ষে ইবলীসের পুরো যুক্তি দাঁড়িয়ে আছে আল্লাহর কাজের উপর। আগুন হোক বা মাটি, যে যা দিয়ে তৈরি, সে তা নিজে বেছে নেয়নি, অর্জনও করেনি। যা সে পেয়েছিল, সেটাকেই নিজের কৃতিত্ব বলে দেখাল। তারপর সেটাকেই দাঁড় করাল দাতার নিজের হুকুমের বিরুদ্ধে। নিজের মধ্যে এই ধাঁচটাই খেয়াল রাখার মতো: বুদ্ধি, বংশ, কথার জোর, এমনকি দ্বীনের জ্ঞান দিয়েও নিজেকে বড় ভাবা। অথচ এর সবই কাজে লাগানোর আগেই পাওয়া।"
          },
          {
            "en": "A few turns follow from the verse. When something right is asked of me, I can answer the request before I measure whoever asked. When I catch myself thinking, in whatever words, I am better than him, I can check whether the reason I give is something I was handed. When an argument arrives too easily to excuse me from a plain duty, I can remember as-Sa'di's question about the pupils. And when the truth reaches me through someone I had placed beneath me, I can take it as the truth.",
            "bn": "আয়াতটি থেকে নিজের জন্য কয়েকটা শিক্ষা নেওয়া যায়। কেউ কোনো ন্যায্য কাজের কথা বললে, কে বলছে তা মাপার আগে কথাটায় সাড়া দিতে পারি। যে ভাষাতেই হোক, মনে মনে যখন ভাবি আমি ওর চেয়ে ভালো, তখন যাচাই করতে পারি, যে কারণ দেখাচ্ছি তা আসলে আমাকে দেওয়া কিছু কিনা। কোনো সোজা দায়িত্ব থেকে রেহাই পেতে যুক্তি যখন খুব সহজে হাজির হয়, তখন শাগরেদদের নিয়ে সা'দীর প্রশ্নটা মনে করতে পারি। আর যাকে মনে মনে নিচে রেখেছিলাম, তার মুখ দিয়ে সত্য এলে সেটাকে সত্য হিসেবেই নিতে পারি।"
          }
        ]
      }
    ]
  },
  "38:78": {
    "sections": [
      {
        "h": {
          "en": "A Second Line to the Sentence",
          "bn": "রায়ের সঙ্গে দ্বিতীয় বাক্য"
        },
        "p": [
          {
            "en": "Six words in Arabic: wa-inna 'alayka la'nati ila yawmi d-din, and indeed upon you is My curse until the Day of Recompense. They follow directly on 38:77, where Iblis is told to get out, for he is rajim, driven away. The order matters. First he is removed from a place; then something is placed on him. 38:76 has already given his reason for refusing to prostrate, I am better than him, and that reply was read closely in the article on 38:76. It is not reopened here. This verse is about what was said back.",
            "bn": "আরবিতে ছয়টি শব্দ: ওয়া ইন্না আলাইকা লা'নাতী ইলা ইয়াওমিদ দীন। আর নিশ্চয়ই বিচার দিবস পর্যন্ত তোমার উপর আমার লানত। আয়াতটি আসে ৩৮:৭৭-এর ঠিক পরে। সেখানে ইবলীসকে বলা হয়েছে বেরিয়ে যেতে, কারণ সে রাজীম, বিতাড়িত। ক্রমটা খেয়াল করার মতো। প্রথমে তাকে এক জায়গা থেকে সরানো হলো, তারপর তার উপর কিছু চাপানো হলো। সাজদা না করার কারণ সে ৩৮:৭৬-এ বলে ফেলেছে: আমি তার চেয়ে উত্তম। সে জবাব ৩৮:৭৬-এর প্রবন্ধে খুঁটিয়ে পড়া হয়েছে, এখানে আর খোলা হচ্ছে না। এ আয়াতের বিষয় হলো তার জবাবে কী বলা হলো।"
          },
          {
            "en": "Inna opens with emphasis, so the line is a settled statement, not a threat that might be withdrawn. 'Alayka, upon you, makes the curse something that rests on him. La'nati joins the curse to the speaker: not a curse, but My curse. And ila yawmi d-din gives it a horizon, a Day named by what happens on it, the Day of Recompense. The commentators consulted for this verse gloss the last two of these, the curse and its Day, and they do not all read the Day the same way.",
            "bn": "ইন্না দিয়ে শুরু হয় জোর দিয়ে। তাই বাক্যটা পাকা ঘোষণা, ফিরিয়ে নেওয়া যায় এমন হুমকি নয়। আলাইকা মানে তোমার উপর। লানত তার উপর চেপে বসে। লা'নাতী শব্দে লানত জুড়ে গেছে বক্তার সঙ্গে। কোনো এক লানত নয়, আমার লানত। আর ইলা ইয়াওমিদ দীন তাকে একটা সীমারেখা দেয়, এমন এক দিন, যার নাম সেদিনের ঘটনা থেকেই: প্রতিদানের দিন। এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, সেগুলো শেষ দুটি বিষয়ের ব্যাখ্যা দেয়: লানত আর তার দিন। আর সেই দিনটিকে সবাই একভাবে পড়েননি।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Garden, From Mercy",
          "bn": "জান্নাতের বাইরে, রহমতের বাইরে"
        },
        "p": [
          {
            "en": "What is la'na? None of the commentators consulted for this verse leaves it as a bare word of abuse. Each turns it into a distance. At-Tabari paraphrases the clause: wa-inna laka tardi mina l-janna, upon you is My driving you out of the Garden. As-Sa'di gives two nouns, tardi wa-ib'adi, My driving away and My putting at a distance. The Muyassar uses the same pair in a sentence covering both verses: Allah said to him, leave the Garden, for you are stoned with words, driven off and cursed, and upon you is My driving away and distancing until the Day of Resurrection.",
            "bn": "লানত কী? এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই একে নিছক গালির শব্দ হিসেবে রেখে দেয়নি। প্রত্যেকেই একে দূরত্ব হিসেবে পড়েছেন। তাবারী বাক্যটি নিজের ভাষায় বলেন: তোমার জন্য রইল জান্নাত থেকে আমার বের করে দেওয়া। সা'দী দুটি শব্দ দেন: তারদী ওয়া ইব'আদী, আমার তাড়িয়ে দেওয়া আর দূরে সরিয়ে দেওয়া। মুয়াসসারও একই জোড়া ব্যবহার করে, আর দুই আয়াতকে এক বাক্যে ধরে: আল্লাহ তাকে বললেন, জান্নাত থেকে বেরিয়ে যাও, তুমি কথার পাথরে আহত, বিতাড়িত, লানতপ্রাপ্ত। কিয়ামত পর্যন্ত তোমার উপর রইল আমার তাড়িয়ে দেওয়া আর দূরে সরানো।"
          },
          {
            "en": "Al-Qurtubi uses the same pair and then says what the distance is from: tardi wa-ib'adi min rahmati, My driving you away and distancing you from My mercy. Here is a small difference worth keeping. At-Tabari names a place, the Garden. Al-Qurtubi names a relation, mercy. The two readings do not contradict each other, since one can be driven from a place and from a favour at once. But they point the reader in different directions. One describes where Iblis can no longer be; the other describes what he no longer has.",
            "bn": "কুরতুবীও একই জোড়া শব্দ নেন, তারপর বলে দেন দূরত্বটা কিসের থেকে: তারদী ওয়া ইব'আদী মিন রাহমাতী, আমার রহমত থেকে তোমাকে তাড়িয়ে দেওয়া আর দূরে সরানো। এখানে ছোট একটা পার্থক্য আছে, যা মনে রাখার মতো। তাবারী বলেন এক জায়গার কথা, জান্নাত। কুরতুবী বলেন এক সম্পর্কের কথা, রহমত। দুই পাঠ পরস্পরবিরোধী নয়। কাউকে একই সঙ্গে জায়গা থেকেও তাড়ানো যায়, অনুগ্রহ থেকেও। তবে দুটি পাঠ পাঠককে দুই দিকে তাকাতে বলে। একটি বলে ইবলীস কোথায় আর থাকতে পারবে না। অন্যটি বলে সে কী হারিয়েছে।"
          },
          {
            "en": "The Muyassar's sentence, consulted for this verse, also explains rajim, the last word of 38:77: marjumun bi-l-qawl, stoned with words. On that reading the stoning is a matter of speech, and the next verse supplies the speech. Al-Baghawi, in the text consulted for 38:78, only repeats the verse without comment, so he is not drawn on here.",
            "bn": "এ আয়াতের জন্য পাওয়া মুয়াসসারের বাক্যে ৩৮:৭৭-এর শেষ শব্দ রাজীমেরও ব্যাখ্যা আছে: মারজূমুন বিল কাওল, কথার পাথরে আহত। এ পাঠে পাথর ছোড়াটা কথার মাধ্যমে, আর সেই কথাটাই আসে পরের আয়াতে। বাগাভীর যে লেখা ৩৮:৭৮-এর জন্য পাওয়া গেছে, তাতে তিনি শুধু আয়াতটি উদ্ধৃত করেছেন, কোনো মন্তব্য নেই। তাই এখানে তাঁর উপর ভর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Does Until Mean It Ends",
          "bn": "পর্যন্ত মানে কি শেষ"
        },
        "p": [
          {
            "en": "Ila yawmi d-din, until the Day of Recompense. A reader may ask whether until sets an end point: is the curse lifted when that Day comes? First, which Day is meant. At-Tabari explains it as the day of the servants' recompense and their reckoning. The Muyassar names it the Day of Resurrection. Both point to the same event under different names, one by what is done on it, the other by what begins it. The question is what the word until does with that Day, and here the commentators consulted here part ways.",
            "bn": "ইলা ইয়াওমিদ দীন, প্রতিদান দিবস পর্যন্ত। পাঠকের মনে প্রশ্ন জাগতে পারে, পর্যন্ত শব্দটা কি কোনো শেষসীমা বেঁধে দেয়? সেদিন এলে কি লানত উঠে যাবে? আগে দেখা যাক দিনটা কোনটা। তাবারী বলেন, বান্দাদের প্রতিদান আর হিসাবের দিন। মুয়াসসার বলে কিয়ামতের দিন। দুজনেই একই ঘটনার কথা বলছেন, দুই নামে। একটি নাম সেদিনের কাজ থেকে, অন্যটি সেদিনের শুরু থেকে। আসল প্রশ্ন হলো, পর্যন্ত শব্দটা সেই দিনের সঙ্গে কী করে। এখানে তাফসীরকারদের পথ আলাদা হয়ে যায়।"
          },
          {
            "en": "As-Sa'di answers in two words: ila yawmi d-din, ay da'iman abadan, that is, always and forever. On his reading the phrase is not a term that runs out. Al-Qurtubi reads the limit as real, but not as relief. The phrase, he writes, is ta'rif bi-israrihi 'ala l-kufr, a notice that Iblis will persist in disbelief, li-anna l-la'na munqati'un hina'idhin, because the cursing is cut off at that point.",
            "bn": "সা'দী জবাব দেন দুই শব্দে: দাইমান আবাদান, সবসময়, চিরকাল। তাঁর পাঠে এ বাক্যাংশ এমন কোনো মেয়াদ নয়, যা ফুরিয়ে যায়। কুরতুবী সীমাটাকে বাস্তব হিসেবেই পড়েন, কিন্তু মুক্তি হিসেবে নয়। তিনি লেখেন, বাক্যাংশটি ইবলীসের কুফরিতে অটল থাকার ঘোষণা। কারণ সে সময়ে লানত করা থেমে যায়।"
          },
          {
            "en": "Then al-Qurtubi finishes the thought: thumma bi-dukhulihi n-nar yazharu tahqiqu l-la'n, then, with his entering the Fire, the reality of the curse becomes plain. On his account the curse is spoken until the Day; after it, the curse no longer needs to be spoken, because it has become what happens. As-Sa'di folds the whole span into a single word, forever. Al-Qurtubi divides it into a curse that is pronounced and a curse that is carried out. Neither of them reads until as release, and this article does not choose between their two routes.",
            "bn": "তারপর কুরতুবী কথাটা শেষ করেন: এরপর জাহান্নামে প্রবেশের মাধ্যমে লানতের বাস্তবতা প্রকাশ পায়। তাঁর ব্যাখ্যায় সেই দিন পর্যন্ত লানত উচ্চারিত হতে থাকে। তারপর আর তা উচ্চারণের দরকার থাকে না, কারণ লানত তখন ঘটে যাওয়া বাস্তবতা। সা'দী পুরো সময়টাকে এক শব্দে বেঁধেছেন: চিরকাল। কুরতুবী তাকে দুই ভাগে ভাগ করেছেন: উচ্চারিত লানত আর কার্যকর লানত। তাঁদের কেউই পর্যন্ত শব্দকে মুক্তি হিসেবে পড়েননি। কোন পথটা ঠিক, এ প্রবন্ধ তা বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "My Curse, and The Curse",
          "bn": "আমার লানত, আর সেই লানত"
        },
        "p": [
          {
            "en": "The same exchange is told in al-Hijr, and there the line runs: wa-inna 'alayka l-la'nata ila yawmi d-din, upon you is the curse until the Day of Recompense (15:35). Every word matches except one. Al-Hijr has al-la'na, the curse, with the definite article. Sad has la'nati, My curse, with the speaker's own pronoun. The verses around the line also run close. 15:34 and 38:77 are word for word the same order to leave, ending on rajim. The difference sits only in how the curse is named.",
            "bn": "একই কথোপকথন সূরা হিজরেও আছে। সেখানে বাক্যটি এমন: ওয়া ইন্না আলাইকাল লা'নাতা ইলা ইয়াওমিদ দীন, প্রতিদান দিবস পর্যন্ত তোমার উপর রইল লানত (১৫:৩৫)। একটি শব্দ ছাড়া সব শব্দ মিলে যায়। হিজরে আছে আল-লা'না, নির্দিষ্টবাচক আল সহ, সেই লানত। সূরা সাদে আছে লা'নাতী, বক্তার নিজের সর্বনাম জুড়ে, আমার লানত। আশেপাশের আয়াতও খুব কাছাকাছি। ১৫:৩৪ আর ৩৮:৭৭ হুবহু একই আদেশ, বেরিয়ে যাও, শেষ হয় রাজীম শব্দে। পার্থক্য কেবল লানতের নামে।"
          },
          {
            "en": "None of the commentators consulted for 38:78 remarks on the change, so no reason for it is given here. What the reader can note, without going further, is what each wording says on its face. The curse in al-Hijr is the curse, known and complete. In Sad it is Allah's own, joined to Allah, who speaks it. Of the rebellious devil named in 4:117, the Qur'an says it in the plainest form: la'anahu llah, Allah has cursed him (4:118). Whoever reads the phrase, there is no doubt about whose curse it is.",
            "bn": "৩৮:৭৮-এর যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই এই বদল নিয়ে কিছু বলেনি। তাই এখানে এর কোনো কারণ দেখানো হচ্ছে না। তবে আর না এগিয়েও পাঠক এটুকু লক্ষ করতে পারেন, প্রতিটি শব্দ বাহ্যত কী বলে। হিজরের লানত হলো সেই লানত, পরিচিত ও পূর্ণ। সাদে লানতটা আল্লাহর নিজের: যিনি কথাটি বলছেন, লানত জুড়ে আছে তাঁরই সঙ্গে। ৪:১১৭ আয়াতে যে বিদ্রোহী শয়তানের কথা আছে, তার সম্পর্কে কুরআন সবচেয়ে সোজা ভাষায় বলেছে: লা'আনাহুল্লাহ, আল্লাহ তাকে লানত করেছেন (৪:১১৮)। যেভাবেই পড়া হোক, লানতটা কার, তা নিয়ে কোনো সন্দেহ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Driven From Four Places",
          "bn": "চার জায়গা থেকে বিতাড়িত"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic text consulted for this verse, tells the whole scene in one paragraph, and when he reaches the sentence on Iblis he piles up its consequences. Allah put him far off, ab'adahu. He humbled his pride, arghama anfahu, an Arabic idiom that pictures a nose pressed into the dust. And He drove him away from four things at once: from the door of His mercy, from the place of His intimacy, from the presence of His holiness, and from heaven itself, sending him down to earth blamed and rejected, madhmuman madhuran.",
            "bn": "ইবন কাসীর এ আয়াতের সংগৃহীত আরবি লেখায় পুরো ঘটনাটা একটি অনুচ্ছেদেই বলে ফেলেন। ইবলীসের উপর রায়ের জায়গায় এসে তিনি একের পর এক পরিণতি সাজিয়ে দেন। আল্লাহ তাকে দূরে সরিয়ে দিলেন। তার নাক ধুলোয় ঘষে দিলেন, আরবিতে যা অহংকার চূর্ণ করার বাগধারা। আর তাকে একসঙ্গে চারটি জায়গা থেকে তাড়ালেন: তাঁর রহমতের দরজা থেকে, তাঁর ঘনিষ্ঠতার জায়গা থেকে, তাঁর পবিত্র সান্নিধ্য থেকে, আর আসমান থেকে। তাকে নামিয়ে দিলেন পৃথিবীতে, নিন্দিত আর বিতাড়িত অবস্থায়।"
          },
          {
            "en": "In the same sentence Ibn Kathir explains the name. Allah called him Iblis, he writes, i'laman lahu bi-annahu qad ablasa mina r-rahma, as notice to him that he had been cut off in despair from mercy. The abridged English version of Ibn Kathir, consulted for the group of verses from 38:71 to 38:80, renders it: there was no hope for him of mercy. On this account the name itself carries the curse. Each time it is spoken, it says what al-Qurtubi's gloss says in plain words: driven away from mercy.",
            "bn": "একই বাক্যে ইবন কাসীর নামটার ব্যাখ্যা দেন। তিনি লেখেন, আল্লাহ তার নাম রাখলেন ইবলীস, তাকে জানিয়ে দিতে যে সে রহমত থেকে নিরাশ হয়ে গেছে। ৩৮:৭১ থেকে ৩৮:৮০ আয়াতগুচ্ছের জন্য সংগ্রহ করা ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটা এভাবে বলে: তার জন্য রহমতের কোনো আশা রইল না। এ ব্যাখ্যায় নামটাই লানত বহন করে। যতবার নামটি উচ্চারিত হয়, ততবারই তা সেই কথা বলে, যা কুরতুবী সরল ভাষায় বলেছেন: রহমত থেকে বিতাড়িত।"
          },
          {
            "en": "Ibn Kathir is also plain about the cause. Iblis claimed he was better than Adam (AS) because fire is better than clay, fi za'mihi, in his claim. Wa-qad akhta'a fi dhalika wa-khalafa amra llah, and he erred in that, went against the command of Allah, wa-kafara bi-dhalika, and by it disbelieved. The curse in this verse, then, is not arbitrary. It answers a refusal made knowingly, in the face of a direct command, and defended with an argument. What the curse names is the end of that road.",
            "bn": "কারণ নিয়েও ইবন কাসীর স্পষ্ট। ইবলীস দাবি করেছিল সে আদম (আঃ)-এর চেয়ে উত্তম, কারণ আগুন মাটির চেয়ে উত্তম। ইবন কাসীর যোগ করেন, এটা তার নিজের ধারণায়। তারপর লেখেন, সে এতে ভুল করল, আল্লাহর আদেশের বিরোধিতা করল, আর এর মাধ্যমে কুফরি করল। কাজেই এ আয়াতের লানত খেয়ালখুশির কিছু নয়। ইবলীস জেনেশুনে অস্বীকার করেছিল, সরাসরি আদেশের মুখে দাঁড়িয়ে, তারপর যুক্তি দিয়ে সেই অস্বীকারের পক্ষও নিয়েছিল। লানত তারই জবাব, সেই পথের শেষ মাথার নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursed, Yet Left Time",
          "bn": "লানতের পরও সময় পেল"
        },
        "p": [
          {
            "en": "The next verses surprise a first-time reader. The one just cursed asks, in 38:79, for respite until the Day they are raised, and in 38:80 and 38:81 he is granted it until the Day of the known time. That request and its wording across the surahs were read in the article on 15:36, where the exchange runs in the same words. Here only one point from Ibn Kathir needs adding, because it touches the curse directly: the curse and the respite were given together, and the respite did not soften the curse.",
            "bn": "পরের আয়াতগুলো প্রথমবার পড়া পাঠককে অবাক করে। যাকে এইমাত্র লানত করা হলো, সে ৩৮:৭৯-এ পুনরুত্থান দিবস পর্যন্ত সময় চায়। ৩৮:৮০ ও ৩৮:৮১-তে তাকে সময় দেওয়া হয় সেই দিন পর্যন্ত, যার সময় নির্ধারিত। সেই আবেদন আর বিভিন্ন সূরায় তার শব্দের পার্থক্য ১৫:৩৬-এর প্রবন্ধে পড়া হয়েছে, যেখানে কথোপকথন একই ভাষায় চলে। এখানে ইবন কাসীরের শুধু একটা কথা যোগ করা দরকার, কারণ তা সরাসরি লানতের সঙ্গে জড়িত। লানত আর অবকাশ একসঙ্গে এসেছে, আর অবকাশ লানতকে হালকা করেনি।"
          },
          {
            "en": "Ibn Kathir writes that Allah granted the respite as al-Halim alladhi la ya'jalu 'ala man 'asahu, the Forbearing, who does not hurry against whoever disobeys Him. Then he adds what Iblis did with it: once he felt safe from destruction until the Day of Resurrection, he rebelled and overstepped, and said, by Your might, I will surely lead them all astray, except Your sincere servants among them (38:82 and 38:83). Ibn Kathir sets beside this 17:62, where Iblis promises to bring Adam's descendants under his control except for a few.",
            "bn": "ইবন কাসীর লেখেন, আল্লাহ অবকাশ দিলেন হালীম হিসেবে, যিনি অবাধ্যের বিরুদ্ধে তাড়াহুড়া করেন না। তারপর যোগ করেন ইবলীস সেই অবকাশ দিয়ে কী করল। কিয়ামত পর্যন্ত ধ্বংস থেকে নিরাপদ বোধ করার পর সে বিদ্রোহী হলো, সীমা ছাড়াল। বলল, আপনার ইজ্জতের কসম, আমি তাদের সবাইকে পথভ্রষ্ট করব, তাদের মধ্যে আপনার একনিষ্ঠ বান্দাদের ছাড়া (৩৮:৮২ ও ৩৮:৮৩)। ইবন কাসীর এর পাশে রাখেন ১৭:৬২, যেখানে ইবলীস কথা দেয়, অল্প কিছু লোক ছাড়া আদমের বংশধরদের সে বশে আনবে।"
          },
          {
            "en": "The same commentary then gives the answer to that boast from the Qur'an itself: inna 'ibadi laysa laka 'alayhim sultan, as for My servants, you have no authority over them, and your Lord is enough as a guardian (17:65). The scene in Sad closes the same way. In 38:85 Allah says He will fill Hell with Iblis and with those of them who follow him, all together. The curse of 38:78 is on one being. What the following verses add is that it is a road others can choose to walk behind him.",
            "bn": "একই তাফসীর তারপর কুরআন থেকেই সেই দম্ভের জবাব দেয়: আমার বান্দাদের উপর তোমার কোনো ক্ষমতা নেই, আর অভিভাবক হিসেবে তোমার রবই যথেষ্ট (১৭:৬৫)। সূরা সাদের দৃশ্যটাও শেষ হয় একইভাবে। ৩৮:৮৫-তে আল্লাহ বলেন, তিনি জাহান্নাম ভরবেন ইবলীসকে দিয়ে আর তাদের মধ্যে যারা তার অনুসরণ করবে তাদের সবাইকে দিয়ে। ৩৮:৭৮-এর লানত একজনের উপর। পরের আয়াতগুলো জানিয়ে দেয়, এটা এমন এক পথ, যে পথে অন্যরাও চাইলে তার পেছনে হাঁটতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse Not Handed On",
          "bn": "যে লানত হাতে তুলে দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none gives an occasion of revelation. So no narration is offered here. Ma'arif al-Qur'an, consulted for the block of verses from 38:75 to 38:84, discusses only the words with My hands in 38:75, and is not drawn on for this verse. What the sources give is enough.",
            "bn": "এ আয়াতের সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদিস জোড়েনি, শানে নুযূলও বলেনি। তাই এখানে কোনো বর্ণনা আনা হচ্ছে না। মাআরিফুল কুরআনের যে অংশ ৩৮:৭৫ থেকে ৩৮:৮৪ আয়াতগুচ্ছের জন্য নেওয়া হয়েছে, তাতে আলোচনা শুধু ৩৮:৭৫-এর নিজ হাতে কথাটি নিয়ে। তাই এ আয়াতের জন্য তার উপর ভর করা হয়নি। উৎসগুলো যা দেয়, তা-ই যথেষ্ট।"
          },
          {
            "en": "A further point needs saying plainly. This verse records a curse spoken by Allah on a single named being, Iblis, for a refusal the Qur'an itself describes. It speaks only of what it names, and it licenses nothing against any living person or community. It does not hand believers a word to throw at a rival, a sinner, a sect or a people. The judgment of who ends where belongs to Allah. The reader's share of this verse is to fear the road, not to assign it to others.",
            "bn": "আরেকটা কথা সোজাসুজি বলা দরকার। এ আয়াতে আল্লাহ লানত করছেন একজন নির্দিষ্ট সত্তাকে, ইবলীসকে, তার সেই অস্বীকারের জন্য, যার বর্ণনা কুরআন নিজেই দিয়েছে। আয়াতটি কেবল তা-ই বলে, যা এর পাঠে আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। প্রতিপক্ষ, গুনাহগার, কোনো দল বা কোনো জাতির দিকে ছুড়ে মারার জন্য মুমিনের হাতে এ শব্দ তুলে দেওয়া হয়নি। কে কোথায় গিয়ে পৌঁছাবে, সে ফয়সালা আল্লাহর। এ আয়াত থেকে পাঠকের ভাগে পড়ে পথটাকে ভয় করা, অন্যের নামে সে পথ লিখে দেওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge From the One Driven Out",
          "bn": "বিতাড়িতের কাছ থেকে আশ্রয়"
        },
        "p": [
          {
            "en": "Every recitation begins with a reminder of this scene. In 16:98 the Qur'an says: when you recite the Qur'an, seek refuge in Allah from ash-shaytan ar-rajim, the accursed devil. Rajim is the word of 38:77, the sentence to which this verse is the second line. So each time a believer says it, they name him who was put out, and turn for safety to Allah, who put him out. In 38:79 Iblis asked only for time. The reciter asks for what that request left out: protection.",
            "bn": "প্রতিটি তিলাওয়াত শুরু হয় এই দৃশ্যের স্মরণ দিয়ে। ১৬:৯৮-এ কুরআন বলছে: যখন কুরআন পড়বেন, বিতাড়িত শয়তান থেকে আল্লাহর আশ্রয় চাইবেন। রাজীম সেই শব্দ, যা ৩৮:৭৭-এ এসেছে, আর এ আয়াত সেই রায়েরই দ্বিতীয় বাক্য। তাই মুমিন যখনই কথাটা বলেন, তিনি সেই সত্তার নাম নেন যাকে বের করে দেওয়া হয়েছিল। আর নিরাপত্তার জন্য ফেরেন তাঁর দিকে, যিনি তাকে বের করেছিলেন। ৩৮:৭৯-এ ইবলীস চেয়েছিল শুধু সময়। পাঠক চান সেই জিনিস, যা ওই আবেদনে ছিল না: আশ্রয়।"
          },
          {
            "en": "The road to the curse began with a sentence most people have said in some form: I am better than him. The verse does not ask the reader to fear Iblis's fate as something distant. It asks them to notice where pride starts to argue with a command, and to stop there. The distance named in 38:78 is the end of that argument. Nearness to mercy is kept the other way: by bowing when told to bow.",
            "bn": "লানতের পথ শুরু হয়েছিল এমন এক বাক্য দিয়ে, যা কোনো না কোনো রূপে বেশিরভাগ মানুষই বলেছে: আমি তার চেয়ে উত্তম। আয়াতটি পাঠককে ইবলীসের পরিণতিকে দূরের কিছু ভেবে ভয় করতে বলে না। বলে খেয়াল করতে, অহংকার কোথায় আদেশের সঙ্গে তর্ক শুরু করে, আর ঠিক সেখানেই থেমে যেতে। ৩৮:৭৮-এ যে দূরত্বের কথা, তা সেই তর্কেরই শেষ পরিণতি। রহমতের নৈকট্য রক্ষা হয় উল্টো পথে: মাথা নত করতে বলা হলে মাথা নত করে।"
          }
        ]
      }
    ]
  },
  "38:79": {
    "sections": [
      {
        "h": {
          "en": "A Plea Under Sentence",
          "bn": "দণ্ডের মুখে এক আর্জি"
        },
        "p": [
          {
            "en": "Qala rabbi fa-anzirni ila yawmi yub'athun: he said, my Lord, then grant me respite until the Day they are raised. The verse is six words in Arabic. Before it, in 38:77 and 38:78, Iblis is ordered out and cursed until the Day of Recompense; the articles on those verses cover the expulsion and the curse. After it, in 38:80 and 38:81, comes the reply. This verse is the plea in between.",
            "bn": "কালা রব্বি ফাআনযিরনী ইলা ইয়াওমি ইউবআসূন: সে বলল, হে আমার রব, তাহলে পুনরুত্থানের দিন পর্যন্ত আমাকে অবকাশ দিন। আরবিতে আয়াতটি ছয়টি শব্দের। ঠিক আগে, ৩৮:৭৭ ও ৩৮:৭৮ আয়াতে, ইবলিসকে বেরিয়ে যেতে বলা হয়েছে আর বিচার দিবস পর্যন্ত তার উপর অভিশাপ ঘোষণা করা হয়েছে। বহিষ্কার আর অভিশাপের আলোচনা ওই দুই আয়াতের প্রবন্ধে আছে। ঠিক পরে, ৩৮:৮০ ও ৩৮:৮১ আয়াতে, আসে উত্তর। মাঝখানের আর্জিটুকুই এ আয়াত।"
          },
          {
            "en": "The same exchange appears briefly in 7:14 and 7:15, and in 15:36 to 15:38 in nearly the same words; those passages are cited here only as parallels. The commentaries fetched for this verse are short. At-Tabari, al-Qurtubi, as-Sa'di and the Muyassar give it a line or two each, and al-Baghawi quotes it without comment. Where a commentator points back to his fuller remarks on a parallel, this article follows him there and says so.",
            "bn": "একই কথোপকথন সংক্ষেপে আছে ৭:১৪ ও ৭:১৫ আয়াতে, আর প্রায় হুবহু এই শব্দে ১৫:৩৬ থেকে ১৫:৩৮ আয়াতে। সেগুলো এখানে কেবল সমান্তরাল আয়াত হিসেবে উল্লেখ করা হলো। এ আয়াতের জন্য আনা তাফসীরগুলো ছোট। তাবারী, কুরতুবী, সা'দী আর মুয়াসসার এক-দুই লাইনে কথা সেরেছেন, আর বাগাভী ব্যাখ্যা ছাড়াই শুধু আয়াতটি উদ্ধৃত করেছেন। কোনো মুফাসসির সমান্তরাল আয়াতে দেওয়া নিজের বিস্তারিত আলোচনার দিকে ইঙ্গিত করলে এ প্রবন্ধ সেখানে গেছে, আর তা জানিয়েই গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Postpone Me, Do Not Destroy Me",
          "bn": "পিছিয়ে দিন, ধ্বংস করবেন না"
        },
        "p": [
          {
            "en": "At-Tabari reads the fa, then, as tying the request to what had just happened. In his paraphrase Iblis says to his Lord: my Lord, since You have cursed me and driven me out of Your Garden, then grant me respite. On 15:36 his paraphrase has out of the heavens; here, on Sad, it is min jannatika, from Your Garden. Either way the plea rests on the punishment. In the verse itself Iblis neither disputes the sentence nor asks for it to be lifted. He takes it as settled and asks for something else.",
            "bn": "তাবারী 'ফা', অর্থাৎ 'তাহলে', শব্দটিকে পড়েন এইমাত্র ঘটে যাওয়া ঘটনার সঙ্গে আর্জির যোগসূত্র হিসেবে। তাঁর ভাষ্যে ইবলিস তার রবকে বলছে: হে আমার রব, যেহেতু আপনি আমাকে অভিশাপ দিয়েছেন আর আপনার জান্নাত থেকে বের করে দিয়েছেন, তাহলে আমাকে অবকাশ দিন। ১৫:৩৬ আয়াতে তাঁর ভাষ্যে আছে আসমান থেকে বের করার কথা। এখানে, সূরা সোয়াদে, আছে 'মিন জান্নাতিকা', আপনার জান্নাত থেকে। যেভাবেই বলা হোক, আর্জির ভিত্তি সেই শাস্তি। আয়াতে ইবলিস দণ্ড নিয়ে তর্কও করে না, তা তুলে নিতেও বলে না। দণ্ডকে মেনে নিয়ে সে চায় অন্য কিছু।"
          },
          {
            "en": "Then at-Tabari glosses the verb itself: fa-akhkhirni fi l-ajal wa-la tuhlikni, put back my term and do not destroy me. The Muyassar says nearly the same: delay my appointed end and do not destroy me until the time You raise creation from their graves. Both read the plea as being about the length of a life. In his comment on 7:14, at-Tabari adds that inzar in the speech of the Arabs means ta'khir, deferral, and gives the usage anzartuhu bi-haqqi 'alayh: I gave him time on what he owed me.",
            "bn": "এরপর তাবারী ক্রিয়াটির অর্থ খুলে বলেন: 'ফাআখখিরনী ফিল আজাল ওয়া লা তুহলিকনী', আমার মেয়াদ পিছিয়ে দিন, আমাকে ধ্বংস করবেন না। মুয়াসসারের কথাও প্রায় এক: আমার নির্ধারিত সময় পিছিয়ে দিন, আর যখন আপনি সৃষ্টিকে কবর থেকে ওঠাবেন, তার আগে আমাকে ধ্বংস করবেন না। দুজনের কাছেই আর্জিটা আয়ুর দৈর্ঘ্য নিয়ে। ৭:১৪ আয়াতের আলোচনায় তাবারী যোগ করেন, আরবদের ভাষায় 'ইনযার' মানে 'তাখীর', অর্থাৎ পিছিয়ে দেওয়া। উদাহরণও দেন: 'আনযারতুহু বিহাক্কী আলাইহি', তার কাছে আমার যে পাওনা, তা আদায়ে আমি তাকে সময় দিলাম।"
          },
          {
            "en": "The example at-Tabari chooses comes from ordinary dealings: a creditor allowing a debtor more time. The word sets back the day a thing falls due; it does not cancel what is due. That is the word Iblis uses of his own life. In so many words he does not ask to be spared an end. He asks for the end to be put back, and the verses that follow show how far.",
            "bn": "তাবারীর উদাহরণটা দৈনন্দিন লেনদেনের: পাওনাদার দেনাদারকে শোধের সময় বাড়িয়ে দেয়। এই শব্দ পাওনার দিনটা পিছিয়ে দেয়, পাওনা মাফ করে না। নিজের জীবনের বেলায় ইবলিস এই শব্দটাই বেছে নেয়। সরাসরি কথায় সে শেষ থেকে রেহাই চায় না, চায় শেষটা পিছিয়ে যাক। কতদূর পেছাল, সামনের আয়াতগুলো তা দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day With No Death After",
          "bn": "যে দিনের পরে মৃত্যু নেই"
        },
        "p": [
          {
            "en": "Why name that day in particular? Al-Qurtubi answers in a single line on this verse: arada al-mal'unu alla yamuta fa-lam yujab ila dhalik, the accursed wanted not to die, and that was not granted him. On 7:14 he sets out the reasoning. Iblis asked for respite and delay until the Day of Raising and Reckoning; talaba alla yamut, he sought not to die, because after the Day of Raising there is no death. To ask to last until that Day is to ask to step past death altogether.",
            "bn": "ঠিক ওই দিনটাই কেন? কুরতুবী এ আয়াতে এক লাইনে উত্তর দেন: 'আরাদাল মালঊনু আল্লা ইয়ামূতা ফালাম ইউজাব ইলা যালিক', অভিশপ্তটা চেয়েছিল যেন তার মৃত্যু না হয়, কিন্তু সে আর্জি মঞ্জুর হয়নি। ৭:১৪ আয়াতে তিনি যুক্তিটা খুলে বলেন। ইবলিস পুনরুত্থান ও হিসাবের দিন পর্যন্ত অবকাশ আর বিলম্ব চেয়েছিল। 'তালাবা আল্লা ইয়ামূত', সে চেয়েছিল মৃত্যু যেন না আসে, কারণ পুনরুত্থানের দিনের পরে আর মৃত্যু নেই। ওই দিন পর্যন্ত টিকে থাকতে চাওয়া মানে মৃত্যুকেই পুরোপুরি ডিঙিয়ে যেতে চাওয়া।"
          },
          {
            "en": "At-Tabari, on 7:14, says the same more sharply. He calls the request another of Iblis's foul ignorances: he asked for something he knew no creature of Allah can reach. Had he been given the respite he asked for, he would have been given immortality, since there is no death after the Raising. The answer instead ran to the day Allah had written for him death and perishing, because nothing remains unperishing except our Lord, the Living who does not die.",
            "bn": "৭:১৪ আয়াতে তাবারী একই কথা বলেন আরও কড়া ভাষায়। তাঁর মতে এই আর্জি ইবলিসের জঘন্য মূর্খতাগুলোর আরেকটি: সে এমন জিনিস চেয়েছিল, যা আল্লাহর কোনো সৃষ্টির নাগালে নেই বলে সে নিজেই জানত। চাওয়া অবকাশ পুরোটা পেলে সে পেয়ে যেত অমরত্ব, কারণ পুনরুত্থানের পরে মৃত্যু নেই। কিন্তু উত্তর গেল সেই দিন পর্যন্ত, যেদিন আল্লাহ তার জন্য মৃত্যু আর বিনাশ লিখে রেখেছেন। কেননা আমাদের রব, চিরঞ্জীব যিনি কখনো মরবেন না, তিনি ছাড়া বিনাশহীন কিছুই নেই।"
          },
          {
            "en": "He then cites kullu nafsin dha'iqatu l-mawt, every soul shall taste death (3:185), and lets that verse close the question. Read with these two commentators, the plea sounds like a request for a little delay, yet the day it names would have carried Iblis beyond death. As al-Qurtubi's comment on this verse records, that part of the plea was refused outright.",
            "bn": "এরপর তাবারী উদ্ধৃত করেন 'কুল্লু নাফসিন যাইকাতুল মাওত', প্রত্যেক প্রাণকে মৃত্যুর স্বাদ নিতে হবে (৩:১৮৫), আর প্রশ্নের মীমাংসা এই আয়াতের হাতেই ছেড়ে দেন। এই দুই মুফাসসিরের চোখে পড়লে আর্জিটা শুনতে সামান্য বিলম্বের মতো, অথচ যে দিনের নাম সে নিল, সেটা মঞ্জুর হলে ইবলিস মৃত্যুর ওপারে চলে যেত। এ আয়াতে কুরতুবীর মন্তব্য যেমন জানায়, আর্জির এই অংশটা সোজাসুজি নাকচ হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Raising Did He Name?",
          "bn": "কাদের পুনরুত্থানের দিন?"
        },
        "p": [
          {
            "en": "The verb yub'athun, they are raised, has a subject the verse never names. Al-Qurtubi notices this in his comment on the parallel at 7:14 and 7:15. No mention has come before, he writes, of those who are to be raised; but the story concerns Adam and his offspring, so the context shows that they are the ones meant. The same holds in Sad. From 38:71 the passage is about a human being made from clay, and the pronoun reaches back to him and to his line.",
            "bn": "'ইউবআসূন', তাদেরকে ওঠানো হবে। কাদেরকে, আয়াত তা বলে না। সমান্তরাল আয়াত ৭:১৪ ও ৭:১৫-এর আলোচনায় কুরতুবী বিষয়টা লক্ষ করেছেন। তিনি লেখেন, কাদের ওঠানো হবে, তাদের কথা আগে কোথাও আসেনি। তবে কাহিনিটা আদম (আঃ) আর তাঁর সন্তানদের নিয়ে, তাই প্রসঙ্গই বলে দেয় যে তারাই উদ্দেশ্য। সূরা সোয়াদেও একই কথা খাটে। ৩৮:৭১ থেকে পুরো অংশটা মাটি থেকে বানানো এক মানুষকে নিয়ে, আর সর্বনামটা ফিরে যায় তাঁর ও তাঁর বংশধরদের দিকে।"
          },
          {
            "en": "At-Tabari's paraphrase widens the word to all creation: the day You raise Your creation from their graves, and the Muyassar uses the same broad term, al-khalq. The readings do not collide; the day is the same, and the question is only whom the pronoun points to. Still, al-Qurtubi's reading brings something out. Iblis, just expelled because of Adam, marks the end of his request by the rising of Adam's children, as though the clock he wants runs on them.",
            "bn": "তাবারীর ভাষ্যে শব্দটা গোটা সৃষ্টিকে ধরে: যেদিন আপনি আপনার সৃষ্টিকে কবর থেকে ওঠাবেন। মুয়াসসারও একই ব্যাপক শব্দ নেয়, 'আল-খালক'। এসব পড়ায় কোনো সংঘাত নেই। দিন একই, প্রশ্ন শুধু সর্বনামটা কার দিকে ইশারা করছে। তবু কুরতুবীর পড়া একটা জিনিস সামনে আনে। আদমের কারণেই ইবলিস সবে বিতাড়িত হয়েছে, আর নিজের আর্জির শেষ সীমা সে বাঁধছে আদমের সন্তানদের ওঠার দিন দিয়ে, যেন যে ঘড়িটা সে চায়, তা চলে তাদেরই হিসাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enmity Asking for Room",
          "bn": "শত্রুতা চায় আরও সময়"
        },
        "p": [
          {
            "en": "As-Sa'di on this verse gives the motive rather than the meaning. Iblis asked, he writes, li-shiddati 'adawatihi li-Adama wa-dhurriyyatih, out of the intensity of his enmity for Adam and his offspring, li-yatamakkana min ighwa'i man qaddara Allahu an yughwiyah: so that he could manage to lead astray those whom Allah had decreed he would lead astray. On this reading the request was not for rest, and not for a chance to put things right. It was for room to work.",
            "bn": "সা'দী এ আয়াতে অর্থের চেয়ে উদ্দেশ্যের কথা বলেন। তিনি লেখেন, ইবলিস অবকাশ চেয়েছিল 'লিশিদ্দাতি আদাওয়াতিহী লিআদামা ওয়া যুররিয়্যাতিহ', আদম (আঃ) ও তাঁর সন্তানদের প্রতি তীব্র শত্রুতা থেকে। আর চেয়েছিল 'লিইয়াতামাক্কানা মিন ইগওয়াই মান কাদ্দারাল্লাহু আন ইউগউইয়াহ', যাদেরকে সে বিপথে নেবে বলে আল্লাহ তাকদীরে রেখেছেন, তাদের বিপথে নেওয়ার সুযোগ যেন সে পায়। এই পড়ায় আর্জিটা বিশ্রামের জন্য নয়, ভুল শুধরে নেওয়ার সুযোগের জন্যও নয়। সে চেয়েছিল কাজ করার জায়গা।"
          },
          {
            "en": "Two things in as-Sa'di's clause matter. The first is the aim of the enmity: it passes Adam and reaches his descendants, which fits the day Iblis chose to name. The second is the limit built into the same sentence. Iblis does not get to mislead whomever he pleases; he reaches only those Allah has decreed. What he says he will do with the time, in 38:82 and 38:83, is the subject of the article on 38:82 and is not retold here.",
            "bn": "সা'দীর বাক্যে দুটি জিনিস গুরুত্বপূর্ণ। প্রথমটি শত্রুতার নিশানা। তা আদম (আঃ)-কে পেরিয়ে পৌঁছায় তাঁর বংশধরদের পর্যন্ত, আর ইবলিস যে দিনের নাম নিয়েছে, তার সঙ্গে এটা মেলে। দ্বিতীয়টি একই বাক্যে বসানো সীমা। ইবলিস যাকে খুশি তাকে বিপথে নিতে পারে না। তার নাগাল কেবল তাদের পর্যন্ত, যাদের কথা আল্লাহ তাকদীরে রেখেছেন। সময় পেয়ে সে কী করবে বলে ঘোষণা দিল, তা ৩৮:৮২ ও ৩৮:৮৩ আয়াতের বিষয়। ৩৮:৮২-এর প্রবন্ধে তার আলোচনা আছে, এখানে আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked One Day, Given Another",
          "bn": "চাওয়া এক দিন, পাওয়া আরেক দিন"
        },
        "p": [
          {
            "en": "The answer comes in 38:80 and 38:81: you are among those given respite, until the Day of the known time. Was that the day he asked for? Most of the commentaries fetched say it was not. The Muyassar glosses the known time as the day of the first blast, when the creatures die. Al-Baghawi, on 38:81, says it in three words: wa-huwa n-nafkhatu l-ula, and it is the first blast. Al-Qurtubi, on 38:80 and 38:81, calls it the day on which creation dies.",
            "bn": "উত্তর আসে ৩৮:৮০ ও ৩৮:৮১ আয়াতে: তুমি অবকাশপ্রাপ্তদের একজন, নির্ধারিত সময়ের দিন পর্যন্ত। সে যে দিন চেয়েছিল, এটা কি সেই দিন? এ আয়াতের জন্য আনা তাফসীরগুলোর বেশির ভাগ বলে, না। মুয়াসসারের ব্যাখ্যায় নির্ধারিত সময় হলো প্রথম ফুঁৎকারের দিন, যখন সব সৃষ্টি মারা যাবে। ৩৮:৮১ আয়াতে বাগাভী তিনটি শব্দে বলেন: 'ওয়া হুয়ান নাফখাতুল ঊলা', আর তা হলো প্রথম ফুঁৎকার। ৩৮:৮০ ও ৩৮:৮১ আয়াতে কুরতুবী একে বলেন সেই দিন, যেদিন সৃষ্টি মারা যাবে।"
          },
          {
            "en": "At-Tabari, on 38:80, calls it the time Allah set as the term of Iblis's destruction, and notes that he has explained it earlier, the people of knowledge differing over it. There, on 7:15, he relays from as-Suddi: He did not reprieve him until the Day of Raising, but until the Day of the known time, when the first blast is blown on the Horn and all in the heavens and the earth swoon and die. At-Tabari's own paraphrase follows the same line.",
            "bn": "৩৮:৮০ আয়াতে তাবারী একে বলেন সেই সময়, যা আল্লাহ ইবলিসের ধ্বংসের মেয়াদ হিসেবে ঠিক করেছেন। সঙ্গে জানান, বিষয়টা তিনি আগেই ব্যাখ্যা করেছেন, আর এ নিয়ে আলেমদের মতভেদ আছে। সেখানে, ৭:১৫ আয়াতে, তিনি সুদ্দী থেকে বর্ণনা আনেন: আল্লাহ তাকে পুনরুত্থানের দিন পর্যন্ত অবকাশ দেননি, দিয়েছেন নির্ধারিত সময়ের দিন পর্যন্ত। সেদিন শিঙায় প্রথম ফুঁৎকার দেওয়া হবে, আর আসমান ও জমিনে যারা আছে, সবাই বেহুঁশ হয়ে মারা যাবে। তাবারীর নিজের ব্যাখ্যাও একই পথে চলে।"
          },
          {
            "en": "Al-Qurtubi, on 7:15, gives this view from Ibn Abbas (RA), as-Suddi and others, and adds what lay behind it. Iblis had asked for respite until the second blast, when people stand before the Lord of the worlds, and Allah refused him that. On this side, then, there are two blasts and two days. Iblis named the later, the day of rising after which no one dies; he was given the earlier, the day on which everyone dies, himself included.",
            "bn": "৭:১৫ আয়াতে কুরতুবী এই মত আনেন ইবন আব্বাস (রাঃ), সুদ্দী ও অন্যদের সূত্রে, আর এর পেছনের কথাটাও যোগ করেন। ইবলিস অবকাশ চেয়েছিল দ্বিতীয় ফুঁৎকার পর্যন্ত, যখন মানুষ জগতসমূহের রবের সামনে দাঁড়াবে। আল্লাহ তা দিতে অস্বীকার করলেন। এই পক্ষের হিসাবে তাহলে দুটি ফুঁৎকার, দুটি দিন। ইবলিস নাম নিয়েছিল পরের দিনটির, যেদিন ওঠার পরে আর কেউ মরে না। সে পেল আগের দিনটি, যেদিন সবাই মরে, সে নিজেও।"
          },
          {
            "en": "Ibn Kathir, in his summary on this verse, does not draw that line. He writes that Iblis asked for respite until the Day of Raising and the Forbearing One granted it, and that once Iblis felt safe from destruction until the Day of Resurrection he rebelled. Al-Qurtubi, on 15:38, adds a further view under it is said: the known time is a time Allah has kept to Himself, unknown to Iblis. This article does not choose between these positions.",
            "bn": "এ আয়াতের সারসংক্ষেপে ইবন কাসীর এই ভাগটা টানেন না। তিনি লেখেন, ইবলিস পুনরুত্থানের দিন পর্যন্ত অবকাশ চেয়েছিল, আর পরম সহনশীল আল্লাহ তাকে অবকাশ দিলেন। তারপর কিয়ামত পর্যন্ত ধ্বংস থেকে নিরাপদ বোধ করে সে বিদ্রোহ করল। ১৫:৩৮ আয়াতে কুরতুবী 'বলা হয়' দিয়ে আরও একটি মত আনেন: নির্ধারিত সময়ের জ্ঞান আল্লাহ নিজের কাছেই রেখেছেন, ইবলিস তা জানে না। এ প্রবন্ধ এসব অবস্থানের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered by Wisdom, Not Favour",
          "bn": "অনুগ্রহে নয়, হিকমতের দাবিতে"
        },
        "p": [
          {
            "en": "Why answer such a plea at all? As-Sa'di, on 38:80, says Allah spoke mujiban li-da'watihi haythu qtadat hikmatuhu dhalik: answering his plea, since His wisdom required it. On 38:81 he gives that wisdom a shape. The known time, he writes, is when the offspring is complete and the test is finished. On his reading Iblis lasts as long as there are children of Adam to be tested, and no longer. The grant serves the test; it is not a reward for the one who asked.",
            "bn": "এমন আর্জিতে সাড়াই বা দেওয়া হলো কেন? ৩৮:৮০ আয়াতে সা'দী বলেন, আল্লাহ কথাটা বলেছেন 'মুজীবান লিদা'ওয়াতিহী হাইসুকতাদাত হিকমাতুহূ যালিক', তার আর্জিতে সাড়া দিয়ে, কারণ তাঁর হিকমত তা-ই দাবি করেছিল। ৩৮:৮১ আয়াতে তিনি সেই হিকমতের একটা রূপও দেখান। নির্ধারিত সময়, তাঁর ভাষায়, যখন বংশধারা পূর্ণ হবে আর পরীক্ষা শেষ হবে। এই পড়ায় আদমের সন্তানদের পরীক্ষা যতদিন চলবে, ইবলিস ততদিনই থাকবে, এক দিনও বেশি নয়। দানটা পরীক্ষার কাজে লাগে। যে চেয়েছে, তার পুরস্কার নয়।"
          },
          {
            "en": "Al-Qurtubi, on 38:80, puts the weight elsewhere: he was deferred until the known time, fa-ukhkhira tahawunan bihi, deferred out of disregard for him. On this reading the delay says nothing about Iblis's standing. At-Tabari, on 7:15, takes any sense of distinction out of the phrase among those given respite. It covers, he says, everyone whose soul Allah has not taken before that day, those upon whom the Hour arrives.",
            "bn": "৩৮:৮০ আয়াতে কুরতুবী জোর দেন অন্য জায়গায়: তাকে নির্ধারিত সময় পর্যন্ত পিছিয়ে দেওয়া হলো, 'ফাউখখিরা তাহাউনান বিহী', তাকে তুচ্ছ গণ্য করে পিছিয়ে দেওয়া হলো। এই পড়ায় বিলম্ব ইবলিসের মর্যাদার কোনো কথা বলে না। ৭:১৫ আয়াতে তাবারী 'অবকাশপ্রাপ্তদের একজন' কথাটা থেকে বিশেষত্বের ভাবটুকুও সরিয়ে দেন। তিনি বলেন, এর ভেতরে পড়ে সবাই, যাদের প্রাণ আল্লাহ ওই দিনের আগে নেননি, যাদের ওপর কিয়ামত এসে পড়বে।"
          },
          {
            "en": "To be among the reprieved, on at-Tabari's reading, is to share a category with others, not to receive a rank. Al-Qurtubi, on 15:38, also records two views on how Allah addressed Iblis at all. One is that He spoke to him through the tongue of a messenger. The other is that He spoke to him to make the threat heavier, not as honour or as drawing him near. Al-Qurtubi gives both without settling between them, and this article leaves them as he does.",
            "bn": "তাবারীর পড়ায় অবকাশপ্রাপ্তদের দলে থাকা মানে অন্যদের সঙ্গে এক শ্রেণিতে পড়া, আলাদা কোনো পদ পাওয়া নয়। ১৫:৩৮ আয়াতে কুরতুবী আরও একটি বিষয়ে দুটি মত আনেন: আল্লাহ ইবলিসের সঙ্গে কথাই বা বললেন কীভাবে? এক মতে, তিনি কথা বলেছেন কোনো রাসূলের মুখ দিয়ে। আরেক মতে, তিনি কথা বলেছেন হুমকিকে আরও কঠিন করার জন্য, সম্মান বা নৈকট্য দেওয়ার জন্য নয়। কুরতুবী কোনোটির পক্ষে রায় দেন না। এ প্রবন্ধও দুটিকে সেভাবেই রেখে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hours Already in Hand",
          "bn": "যে সময় এখন হাতে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and none is quoted here. The verse reports what Iblis asked and what he was given. It licenses nothing against any living person or community. No one is to be called his likeness, and no one's long life, long success or long run of wrongdoing is to be read as proof that they have been reprieved as he was. That judgement belongs to Allah alone.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস এর সঙ্গে জোড়েনি, তাই এখানেও কোনো হাদীস আনা হলো না। আয়াতটি জানায় ইবলিস কী চেয়েছিল আর কী পেয়েছিল, এর বেশি কিছু নয়। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে ইবলিসের মতো বলে দাগানো চলবে না। কারও লম্বা হায়াত, দীর্ঘ সাফল্য, এমনকি দীর্ঘদিন অন্যায় করে পার পেয়ে যাওয়াকেও এই প্রমাণ ধরা চলবে না যে সে-ও ইবলিসের মতো অবকাশ পেয়েছে। সে বিচার কেবল আল্লাহর।"
          },
          {
            "en": "The question the verse leaves turns inward. Asking for time is not itself the fault; the fault lay in what Iblis wanted the time for, and in what he did not ask. He did not ask to be forgiven. He asked to be postponed, and as-Sa'di names the purpose: to mislead. Every reader also lives on deferred time, most of it never requested, and on as-Sa'di's reading each person's share of it is part of the test.",
            "bn": "আয়াতটি যে প্রশ্ন রেখে যায়, তা ভেতরের দিকে ফেরে। সময় চাওয়াটাই দোষ নয়। দোষ ছিল, ইবলিস সময় দিয়ে কী করতে চেয়েছিল, আর কী সে চায়নি। সে মাফ চায়নি, চেয়েছে শুধু পিছিয়ে দেওয়া, আর সা'দী উদ্দেশ্যটা বলে দেন: বিপথে নেওয়া। প্রত্যেক পাঠকও বেঁচে আছে পিছিয়ে দেওয়া সময়ের উপর, যার বেশির ভাগ সে কখনো চায়ওনি। সা'দীর পড়ায় প্রত্যেকের ভাগে পড়া সময় সেই পরীক্ষারই অংশ।"
          },
          {
            "en": "So the plea can be read as a mirror. Iblis said my Lord and used the word only to ask for delay. A believer can say the same word and ask for what Iblis would not: forgiveness, a return, and time spent well. Every soul shall taste death; the end is fixed, and its day is not known to us. What remains open is how the hours already in hand are spent.",
            "bn": "তাই আর্জিটা পড়া যায় আয়না হিসেবে। ইবলিস 'আমার রব' বলেছিল, তবু সে ডাক কাজে লাগিয়েছিল কেবল বিলম্ব চাইতে। একজন মুমিন একই শব্দে ডেকে চাইতে পারে সেটাই, যা ইবলিস চায়নি: মাফ, ফিরে আসার সুযোগ, আর এমন সময় যা ভালো কাজে কাটে। প্রত্যেক প্রাণকে মৃত্যুর স্বাদ নিতে হবে। শেষটা ঠিক করা আছে, শুধু দিনটা আমাদের জানা নেই। খোলা আছে কেবল এই প্রশ্ন: যে সময় এখন হাতে, তা কীভাবে খরচ হচ্ছে।"
          }
        ]
      }
    ]
  },
  "38:82": {
    "sections": [
      {
        "h": {
          "en": "Reprieved, Then Sworn",
          "bn": "অবকাশ পেয়েই কসম"
        },
        "p": [
          {
            "en": "Qala fa-bi-'izzatika la-ughwiyannahum ajma'in: he said, then by Your might, I will surely mislead them all. In Arabic the verse is four words, and it follows straight on from the reprieve. In 38:79 Iblis asked for time until the Day the dead are raised, and in 38:80 and 38:81 he was granted respite until the day of the time well-known. The scene that led here, his refusal to bow and his expulsion, is treated in the articles on 38:76 and 38:78. This verse is about the vow alone.",
            "bn": "কালা ফাবিইজ্জাতিকা লাউগবিয়ান্নাহুম আজমাঈন: সে বলল, তাহলে আপনার ইজ্জতের কসম, আমি অবশ্যই তাদের সবাইকে পথভ্রষ্ট করব। আরবিতে আয়াতটিতে চারটি শব্দ, আর এটি এসেছে অবকাশ মঞ্জুর হওয়ার ঠিক পরে। ৩৮:৭৯ আয়াতে ইবলিস সময় চেয়েছিল সেদিন পর্যন্ত, যেদিন মৃতদের ওঠানো হবে। ৩৮:৮০ ও ৩৮:৮১ আয়াতে তাকে নির্ধারিত সময়ের দিন পর্যন্ত অবকাশ দেওয়া হলো। যে দৃশ্য থেকে এ পর্যন্ত আসা, অর্থাৎ সিজদায় তার অস্বীকৃতি আর বিতাড়ন, তার আলোচনা আছে ৩৮:৭৬ ও ৩৮:৭৮ আয়াতের প্রবন্ধে। এ আয়াতের বিষয় শুধু তার শপথ।"
          },
          {
            "en": "As-Sa'di's note ties the opening fa, then, to what had just been granted. Once Iblis knew that he had been reprieved, he says, he declared openly to his Lord, out of his own malice, a fierce enmity towards his Lord and towards Adam (AS) and his offspring. Ibn Kathir describes the same turn. Allah, al-Halim, who does not hasten against the one who disobeys Him, granted the respite; and once Iblis felt safe from destruction until the Day of Resurrection, tamarrada wa tagha: he rebelled and overstepped all bounds.",
            "bn": "শুরুর 'ফা', অর্থাৎ 'তাহলে' শব্দটিকে সা'দী জুড়ে দেন সদ্য মঞ্জুর হওয়া অবকাশের সঙ্গে। তাঁর কথায়, ইবলিস যখন জানল যে তাকে অবকাশ দেওয়া হয়েছে, তখন নিজের খবিস স্বভাব থেকে সে প্রকাশ্যে রবের সামনে তীব্র শত্রুতা ঘোষণা করল: তার রবের বিরুদ্ধে, আদম (আঃ) ও তাঁর বংশধরদের বিরুদ্ধে। ইবন কাসীরও একই মোড়ের কথা বলেন। আল্লাহ হালীম, অবাধ্যকে শাস্তি দিতে তাড়াহুড়া করেন না, তাই অবকাশ দিলেন। আর কিয়ামত পর্যন্ত ধ্বংস থেকে নিরাপদ বোধ করতেই ইবলিস 'তামাররাদা ওয়া তাগা': সে বিদ্রোহী হলো, সীমা ছাড়িয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Oath, or Asking for Help",
          "bn": "কসম, নাকি সাহায্য চাওয়া"
        },
        "p": [
          {
            "en": "Bi-'izzatika joins bi, by, to 'izza, might, and the suffix for You. Al-Qurtubi reads it as an oath. When Allah had driven Iblis out because of Adam, he says, Iblis halafa bi-'izzati Allah, swore by the might of Allah, that he would lead the children of Adam astray. The Muyassar takes it the same way and widens the oath with a second word: by Your might, O Lord, and Your greatness, I will surely lead the children of Adam astray, all of them.",
            "bn": "বিইজ্জাতিকা শব্দে আছে 'বি' অব্যয়, অর্থাৎ দ্বারা বা নামে, তার সঙ্গে 'ইজ্জা' অর্থাৎ ক্ষমতা ও মর্যাদা, আর শেষে 'আপনার'। কুরতুবী একে কসম হিসেবে পড়েন। তাঁর ভাষায়, আদম (আঃ)-এর কারণে আল্লাহ যখন ইবলিসকে তাড়িয়ে দিলেন, তখন সে 'হালাফা বিইজ্জাতিল্লাহ', আল্লাহর ইজ্জতের কসম খেল যে আদম সন্তানদের সে পথভ্রষ্ট করবে। মুয়াসসারও একই অর্থ নেয়, আর কসমের সঙ্গে জুড়ে দেয় আরেকটি শব্দ: হে রব, আপনার ইজ্জত ও আপনার মহত্ত্বের কসম, আমি আদম সন্তানদের সবাইকে অবশ্যই পথভ্রষ্ট করব।"
          },
          {
            "en": "As-Sa'di keeps two readings open. On this verse he says the bi may be the bi of an oath: Iblis swore by Allah's might to mislead them all. In his note on 38:83 he offers a second possibility, the bi of isti'ana, seeking help. On that reading Iblis knew he was helpless in every respect, and that he leads no one astray except by the will of Allah, so he appealed to Allah's might for help in misleading Adam's offspring. As-Sa'di adds one plain line: and he is truly the enemy of Allah.",
            "bn": "সা'দী দুটি পাঠই খোলা রাখেন। এ আয়াতে তিনি বলেন, এই 'বি' কসমের 'বি' হতে পারে: ইবলিস আল্লাহর ইজ্জতের কসম খেয়েছে যে সবাইকে সে পথভ্রষ্ট করবে। ৩৮:৮৩ আয়াতের আলোচনায় তিনি দ্বিতীয় সম্ভাবনা তোলেন: এটা ইসতিআনার 'বি', অর্থাৎ সাহায্য চাওয়ার। এ পাঠে ইবলিস জানত, সে সব দিক থেকেই অক্ষম, আর আল্লাহর ইচ্ছা ছাড়া একজনকেও সে পথভ্রষ্ট করতে পারে না। তাই আদম (আঃ)-এর বংশধরদের বিপথে নিতে সে আল্লাহর ইজ্জতের কাছেই সাহায্য চাইল। সা'দী জুড়ে দেন এক সোজা বাক্য: আর সে সত্যিই আল্লাহর দুশমন।"
          },
          {
            "en": "The difference is kept here as a difference. Al-Qurtubi and the Muyassar read an oath; as-Sa'di allows both an oath and an appeal for help, and does not choose. Ibn Kathir quotes the words without glossing the bi, and al-Baghawi gives only the text of the verse. Yet the two readings meet at a single point. Whether Iblis is swearing or asking, the might he names is Allah's. Neither reading leaves him any strength of his own to put behind his vow.",
            "bn": "মতভেদটা এখানে মতভেদ হিসেবেই রাখা হলো। কুরতুবী ও মুয়াসসার পড়েন কসম। সা'দী কসম ও সাহায্য প্রার্থনা, দুটিরই সুযোগ রাখেন, কোনোটিকে বেছে নেন না। ইবন কাসীর শব্দগুলো উদ্ধৃত করেন, 'বি'-এর ব্যাখ্যা দেন না। বাগাভী শুধু আয়াতের পাঠটুকু দেন। তবু দুই পাঠ একই বিন্দুতে এসে মেলে। ইবলিস কসম খাক বা সাহায্য চাক, যে ইজ্জতের নাম সে নিচ্ছে তা আল্লাহর। কোনো পাঠেই তার নিজের এমন কোনো শক্তি থাকে না, যার উপর ভর দিয়ে সে শপথ করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Might He Did Not Own",
          "bn": "যে ইজ্জত তার নিজের নয়"
        },
        "p": [
          {
            "en": "At-Tabari's entry on this verse is a single report. Through his chain he relays Qatada on the words by Your might: 'alima 'aduwwu Allahi annahu laysat lahu 'izza. The enemy of Allah knew that he had no might. Qatada says no more, and nothing is added for him here. Read plainly, his remark explains the choice of oath. A being with might of his own might have sworn by it. Iblis reached for the only might there is.",
            "bn": "এ আয়াতে তাবারীর আলোচনা মাত্র একটি বর্ণনা। নিজের সূত্রে তিনি 'আপনার ইজ্জতের কসম' কথাটির উপর কাতাদার মন্তব্য উদ্ধৃত করেন: 'আলিমা আদুওউল্লাহি আন্নাহু লাইসাত লাহু ইজ্জা'। আল্লাহর দুশমন জানত, তার নিজের কোনো ইজ্জত নেই। কাতাদা এর বেশি কিছু বলেননি, এখানেও তাঁর হয়ে কিছু যোগ করা হচ্ছে না। সোজাভাবে পড়লে মন্তব্যটি বুঝিয়ে দেয়, কসমের জন্য সে এ শব্দই কেন বেছে নিল। যার নিজের ক্ষমতা আছে, সে হয়তো নিজের ক্ষমতারই কসম খেত। ইবলিস হাত বাড়াল সেই একমাত্র ইজ্জতের দিকে, যা সত্যিই আছে।"
          },
          {
            "en": "The Qur'an says the same thing in its own voice in 35:10: whoever wants might, then to Allah belongs all might. The vow in Surah Sad is phrased differently from its parallels. In 7:16 and 15:39 Iblis ties his threat to bima aghwaytani, because You have put me in error, and the article on 7:17 takes up those words. Here he ties it to Allah's might instead. Each telling records his defiance, and in this one the defiance has to borrow its strength from the One it defies.",
            "bn": "কুরআন নিজের ভাষায় একই কথা বলে ৩৫:১০ আয়াতে: যে ইজ্জত চায়, সে জেনে রাখুক, সমস্ত ইজ্জত আল্লাহরই। সূরা সাদে শপথের ভাষা অন্য জায়গার চেয়ে আলাদা। ৭:১৬ ও ১৫:৩৯ আয়াতে ইবলিস তার হুমকি জুড়েছে 'বিমা আগওয়াইতানী' কথার সঙ্গে, অর্থাৎ যেহেতু আপনি আমাকে বিপথে ফেলেছেন। এ শব্দগুলোর আলোচনা আছে ৭:১৭ আয়াতের প্রবন্ধে। এখানে সে হুমকি জুড়েছে আল্লাহর ইজ্জতের সঙ্গে। প্রতিটি বর্ণনাতেই তার বিদ্রোহ লেখা আছে। কিন্তু এখানে বিদ্রোহকে শক্তি ধার করতে হয় তাঁরই কাছ থেকে, যাঁর বিরুদ্ধে সে বিদ্রোহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Desires Adorned, Doubts Sown",
          "bn": "সাজানো কামনা, ছড়ানো সংশয়"
        },
        "p": [
          {
            "en": "La-ughwiyannahum, I will surely mislead them, is the vow itself. Al-Qurtubi glosses it in two steps. First its meaning: la-astad'iyannahum ila al-ma'asi, I will surely call them to acts of disobedience. Then its method: Iblis swore to lead the children of Adam astray bi-tazyini al-shahawat wa idkhali al-shubha 'alayhim, by making their desires look beautiful and by bringing doubt in upon them. The Muyassar's paraphrase uses a plainer verb, la-udillanna, I will surely lead astray, and names the object as the children of Adam.",
            "bn": "লাউগবিয়ান্নাহুম, আমি অবশ্যই তাদের পথভ্রষ্ট করব, এটাই আসল শপথ। কুরতুবী এর ব্যাখ্যা দেন দুই ধাপে। প্রথমে অর্থ: 'লাআসতাদইয়ান্নাহুম ইলাল মাআসী', আমি অবশ্যই তাদের গুনাহের দিকে ডাকব। তারপর পদ্ধতি: ইবলিস কসম খেয়েছিল আদম সন্তানদের বিপথে নেবে 'বিতাযয়ীনিশ শাহাওয়াত ওয়া ইদখালিশ শুবহা আলাইহিম', অর্থাৎ তাদের কামনাগুলোকে সুন্দর করে দেখিয়ে আর তাদের মনে সংশয় ঢুকিয়ে দিয়ে। মুয়াসসার আরও সহজ ক্রিয়া ব্যবহার করে, 'লাউদিল্লান্না', আমি অবশ্যই পথভ্রষ্ট করব, আর কাদের, তা-ও বলে দেয়: আদম সন্তানদের।"
          },
          {
            "en": "Al-Qurtubi's two means work on two different parts of a person. A desire made beautiful works on what someone wants; a doubt brought in works on what someone believes. On 15:39, where Iblis vows to make things look attractive to them on the earth, al-Qurtubi adds that this adorning comes either through the doing of sins or through keeping people busy with the world's adornment until they neglect obedience. The second is the quieter: nothing forbidden need be done, only the good left undone.",
            "bn": "কুরতুবীর বলা দুটি উপায় মানুষের দুই জায়গায় কাজ করে। সুন্দর করে দেখানো কামনা কাজ করে মানুষ যা চায় তার উপর। ঢুকিয়ে দেওয়া সংশয় কাজ করে মানুষ যা বিশ্বাস করে তার উপর। ১৫:৩৯ আয়াতে ইবলিস শপথ করে, পৃথিবীতে সে তাদের সামনে সবকিছু চাকচিক্যময় করে তুলবে। সেখানে কুরতুবী যোগ করেন, এই সাজানো হয় গুনাহের কাজ করিয়ে, নয়তো দুনিয়ার চাকচিক্যে এমন ব্যস্ত রেখে যে আনুগত্যের কাজ পড়ে থাকে। দ্বিতীয়টা বেশি নিঃশব্দ। কোনো হারাম কাজ করার দরকার পড়ে না, নেক কাজটা শুধু না-করা থেকে যায়।"
          },
          {
            "en": "Knowing the routes is a kind of protection, because it tells the reader where to keep watch. When something Allah has forbidden begins to look lovely, or a good deed keeps being put off for something shinier, the first means is at work. When a doubt about the faith arrives and is left to settle in silence, the second is. Neither is a reason for alarm; both are a reason to notice early, while turning away is still easy.",
            "bn": "পথগুলো চেনা থাকাও এক রকম সুরক্ষা, কারণ তাতে জানা যায় পাহারা কোথায় দিতে হবে। আল্লাহ যা নিষেধ করেছেন, তা যখন মনোরম লাগতে শুরু করে, কিংবা আরও চকচকে কিছুর জন্য কোনো নেক কাজ বারবার পিছিয়ে যায়, তখন কাজ করছে প্রথম উপায়। দ্বীন নিয়ে কোনো সংশয় এসে যখন চুপচাপ মনে জমতে থাকে, তখন দ্বিতীয়টা। কোনোটাই আতঙ্কের কারণ নয়। দুটোই আগেভাগে টের পাওয়ার কারণ, যখন মুখ ফিরিয়ে নেওয়া এখনো সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Further Than a Whisper",
          "bn": "কুমন্ত্রণার বেশি নয়"
        },
        "p": [
          {
            "en": "The vow ends on ajma'in, all of them, and on its face it leaves no one out. The commentators do not let the word stand alone. Al-Qurtubi follows his gloss with a limit drawn from Iblis's own knowledge: wa qad 'alima annahu la yasilu illa ila al-waswasa. He knew he could reach no further than whispering. And he corrupts, al-Qurtubi adds, only the one who would not have been upright even without the whisper. On this account the whisper is an invitation, never a grip.",
            "bn": "শপথ শেষ হয় 'আজমাঈন' শব্দে, অর্থাৎ তাদের সবাই। বাহ্যত কেউই বাদ পড়ে না। কিন্তু তাফসীরকারেরা শব্দটাকে একা দাঁড়াতে দেন না। কুরতুবী তাঁর ব্যাখ্যার পরপরই ইবলিসের নিজের জানা থেকে একটা সীমা টেনে দেন: 'ওয়া কাদ আলিমা আন্নাহু লা ইয়াসিলু ইল্লা ইলাল ওয়াসওয়াসা'। সে জানত, ওয়াসওয়াসা বা কুমন্ত্রণার বেশি সে পৌঁছাতে পারবে না। কুরতুবী আরও বলেন, সে কেবল তাকেই নষ্ট করে, যে কুমন্ত্রণা না পেলেও সৎ পথে থাকত না। এ ব্যাখ্যায় কুমন্ত্রণা কেবল ডাক, কখনো কারও উপর জোর খাটানো নয়।"
          },
          {
            "en": "The next verse says the same from Iblis's side. At-Tabari, on 38:83, puts the exception in his mouth: except whoever You have made sincere for Your worship and protected from my misleading, so that You gave me no way to him, for I am not able to lead him astray. As-Sa'di says that Iblis knew Allah would guard them from his scheming. So the ajma'in of the vow is a boast his own next words take back; the article on 38:85 follows the word into Allah's oath.",
            "bn": "পরের আয়াত একই কথা বলে ইবলিসের দিক থেকে। ৩৮:৮৩ আয়াতে তাবারী ব্যতিক্রমটা তার মুখেই তুলে দেন: তবে যাদের আপনি আপনার ইবাদতের জন্য খাঁটি করে নিয়েছেন আর আমার বিপথে নেওয়া থেকে রক্ষা করেছেন, তারা বাদ। তাদের কাছে পৌঁছানোর কোনো পথ আপনি আমাকে দেননি, তাদের পথভ্রষ্ট করার সাধ্য আমার নেই। সা'দী বলেন, ইবলিস জানত আল্লাহ তাদের তার চক্রান্ত থেকে হেফাজত করবেন। ফলে শপথের 'আজমাঈন' এক বড়াই, যা তার নিজের পরের কথাই ফিরিয়ে নেয়। আল্লাহর শপথে শব্দটির ফিরে আসা নিয়ে আলোচনা আছে ৩৮:৮৫ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Out of His Reach",
          "bn": "যাদের নাগাল সে পায় না"
        },
        "p": [
          {
            "en": "The exception in 38:83, illa 'ibadaka minhumu al-mukhlasin, except Your sincere servants among them, belongs to the next verse, and the two readings of its last word are set out in the article on 15:40. Here it matters for what it says about the vow. Al-Qurtubi glosses it: those whom You have made sincere for Your worship, wa 'asamtahum minni, and kept safe from me. The Muyassar, reading the two verses as a single sentence, says the same, and adds: so that You gave me no way to them.",
            "bn": "৩৮:৮৩ আয়াতের ব্যতিক্রম, 'ইল্লা ইবাদাকা মিনহুমুল মুখলাসীন', অর্থাৎ তাদের মধ্যে আপনার একনিষ্ঠ বান্দারা ছাড়া, পরের আয়াতের অংশ। এর শেষ শব্দের দুই রকম পাঠের আলোচনা আছে ১৫:৪০ আয়াতের প্রবন্ধে। এখানে দেখার বিষয়, শপথ সম্পর্কে এটা কী বলে। কুরতুবীর ব্যাখ্যা: যাদের আপনি আপনার ইবাদতের জন্য খাঁটি করে নিয়েছেন, 'ওয়া আসামতাহুম মিন্নী', আর আমার কাছ থেকে রক্ষা করেছেন। মুয়াসসার দুই আয়াতকে একটি বাক্য ধরে একই কথা বলে, আর যোগ করে: তাদের কাছে পৌঁছানোর কোনো পথ আপনি আমাকে দেননি।"
          },
          {
            "en": "Ibn Kathir sets the vow beside 17:62, where Iblis says he will bring Adam's descendants under his sway except a few. Those few, he says, are the ones excepted in another verse, 17:65: as for My servants, you have no authority over them, and your Lord suffices as a Guardian. Akhlastahum, You made them sincere; 'asamtahum, You kept them safe. On these readings sincerity is the protection, and the One who gives it is Allah. So it is something to ask Him for, and not only something to work at.",
            "bn": "ইবন কাসীর শপথটিকে রাখেন ১৭:৬২ আয়াতের পাশে। সেখানে ইবলিস বলে, অল্প কয়েকজন ছাড়া আদম (আঃ)-এর বংশধরদের সে বশে নিয়ে নেবে। তাঁর মতে এই অল্প কয়েকজনই তারা, যাদের বাদ রাখা হয়েছে আরেক আয়াতে, ১৭:৬৫: আমার বান্দাদের উপর তোমার কোনো আধিপত্য নেই, আর অভিভাবক হিসেবে তোমার রবই যথেষ্ট। 'আখলাসতাহুম', আপনি তাদের খাঁটি করেছেন। 'আসামতাহুম', আপনি তাদের রক্ষা করেছেন। এ ব্যাখ্যায় ইখলাসই সুরক্ষা, আর সেটা দেন একমাত্র আল্লাহ। তাই ইখলাস শুধু চেষ্টা করে অর্জনের জিনিস নয়, তাঁর কাছে চেয়ে নেওয়ারও জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refuge the Prophet Sought",
          "bn": "নবী ﷺ যে আশ্রয় চাইতেন"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for 38:82 and 38:83 attaches a sound hadith to them, and none gives an occasion of revelation. Al-Qurtubi's note on 38:83 refers back to Surah al-Hijr. There, on 15:39, he relays through Ibn Lahi'a and Darraj Abu as-Samh a report from Abu Sa'id al-Khudri: Iblis swears by Allah's might and majesty to keep misleading the children of Adam while their souls are in their bodies, and the Lord swears to keep forgiving them while they ask His forgiveness. Al-Qurtubi gives it no grading, it was not confirmed here in a hadith collection, and nothing in this article rests on it.",
            "bn": "৩৮:৮২ ও ৩৮:৮৩ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি, শানে নুযূলও বলেনি। ৩৮:৮৩ আয়াতে কুরতুবী পাঠককে ফিরিয়ে দেন সূরা হিজরের দিকে। সেখানে ১৫:৩৯ আয়াতে তিনি ইবন লাহিআ ও দাররাজ আবুস সামহের সূত্রে আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা আনেন। তাতে ইবলিস আল্লাহর ইজ্জত ও জালালের কসম খায়, আদম সন্তানদের দেহে যতক্ষণ প্রাণ থাকবে ততক্ষণ সে তাদের বিপথে নিতে থাকবে। আর রব কসম খেয়ে বলেন, যতক্ষণ তারা ক্ষমা চাইবে ততক্ষণ তিনি ক্ষমা করতে থাকবেন। কুরতুবী এর কোনো মান উল্লেখ করেননি, কোনো হাদীস সংকলনে এখানে এটি যাচাই করা যায়নি, তাই এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "One sound narration, not attached to this verse, places the same word 'izza in the opposite prayer. Sahih Muslim (2717) records from Ibn 'Abbas that the Messenger of Allah ﷺ used to say: O Allah, to You I have submitted, in You I have believed, upon You I have relied, to You I have turned, and by You I have contended. O Allah, I seek refuge in Your might, there is no god but You, from Your leading me astray. You are the Ever-Living who does not die, while jinn and men die. Al-Bukhari (7383) records a shorter wording from the same Companion.",
            "bn": "একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, ঠিক উল্টো এক দোয়ায় এই 'ইজ্জা' শব্দটিই ব্যবহার করে। সহীহ মুসলিম (২৭১৭) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে, আল্লাহর রাসূল ﷺ বলতেন: হে আল্লাহ, আপনার কাছেই আমি আত্মসমর্পণ করেছি, আপনার উপরই ঈমান এনেছি, আপনার উপরই ভরসা করেছি, আপনার দিকেই ফিরেছি, আর আপনার সাহায্যেই বিরোধীদের মোকাবিলা করেছি। হে আল্লাহ, আমি আপনার ইজ্জতের আশ্রয় চাই, আপনি ছাড়া কোনো ইলাহ নেই, আপনি যেন আমাকে পথভ্রষ্ট না করেন। আপনি চিরঞ্জীব, যিনি মরেন না, আর জিন ও মানুষ মরে যায়। বুখারী (৭৩৮৩) একই সাহাবী থেকে এর সংক্ষিপ্ত রূপ বর্ণনা করেছেন।"
          },
          {
            "en": "Set beside the vow, the prayer answers it closely. Iblis named Allah's might to mislead; the Prophet ﷺ named the same might to be kept from being misled, an tudillani, from the root the Muyassar uses for Iblis's la-udillanna. The prayer asks Allah, not anyone else, to keep guidance safe, which fits as-Sa'di's remark that Iblis leads no one astray except by the will of Allah. The refuge is placed exactly where the threat claimed its strength.",
            "bn": "শপথের পাশে রাখলে দোয়াটিকে তার খুব কাছের জবাব বলে মনে হয়। ইবলিস আল্লাহর ইজ্জতের নাম নিয়েছিল পথভ্রষ্ট করার জন্য। নবী ﷺ সেই ইজ্জতেরই নাম নিলেন পথভ্রষ্ট হওয়া থেকে বাঁচতে: 'আন তুদিল্লানী'। এ শব্দের মূল আর মুয়াসসার ইবলিসের শপথ বোঝাতে যে 'লাউদিল্লান্না' ব্যবহার করে, তার মূল একই। দোয়াটি হেদায়েত টিকিয়ে রাখার আবেদন জানায় আল্লাহর কাছেই, আর কারও কাছে নয়। এটা সা'দীর সেই কথার সঙ্গে মেলে যে আল্লাহর ইচ্ছা ছাড়া ইবলিস কাউকে বিপথে নিতে পারে না। হুমকি যেখান থেকে শক্তি দাবি করেছিল, আশ্রয়টাও ঠিক সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincerity, Asked For Daily",
          "bn": "প্রতিদিন চেয়ে নেওয়া ইখলাস"
        },
        "p": [
          {
            "en": "As-Sa'di does not end his note on Iblis. Having said that Iblis may have sought help from Allah's might to mislead, he turns the same words into a prayer. We, our Lord, he writes, are the helpless and the falling short, the offspring of the one You honoured. So we seek help by Your great might, Your power and Your mercy that reaches every creature, that You help us in fighting him and keep us safe from his evil. We think well of You, that You will answer, and we believe Your promise in 40:60: call upon Me, I will answer you.",
            "bn": "সা'দী তাঁর আলোচনা ইবলিসে এসে থামান না। ইবলিস হয়তো বিপথে নেওয়ার জন্য আল্লাহর ইজ্জতের সাহায্য চেয়েছিল, এ কথা বলার পর তিনি একই শব্দগুলোকে দোয়ায় বদলে দেন। তিনি লেখেন: হে আমাদের রব, আমরা অক্ষম, ত্রুটিতে ভরা। আপনি যাকে সম্মান দিয়েছেন, আমরা তাঁরই বংশধর। তাই আপনার মহান ইজ্জত, আপনার কুদরত আর প্রতিটি সৃষ্টিকে ঘিরে থাকা আপনার রহমতের উসিলায় সাহায্য চাই: তার বিরুদ্ধে লড়াইয়ে আমাদের সাহায্য করুন, তার অনিষ্ট থেকে নিরাপদ রাখুন। আমরা আপনার প্রতি সুধারণা রাখি যে আপনি সাড়া দেবেন, আর ৪০:৬০ আয়াতে দেওয়া আপনার ওয়াদায় ঈমান রাখি: আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব।"
          },
          {
            "en": "This needs saying plainly. The verse reports a vow made by Iblis about the children of Adam. It describes what it describes and licenses nothing against any living person or community. It hands no reader the right to point at a neighbour and say, there is one he has misled, or to count anyone among the sincere servants and others outside them. Al-Qurtubi's gloss on the exception puts the making sincere and the keeping safe in Allah's hands, and the knowledge of who is kept belongs there too.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আদম সন্তানদের নিয়ে ইবলিসের একটি শপথের বর্ণনা দেয়। যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশীর দিকে আঙুল তুলে 'ওকে সে বিপথে নিয়েছে' বলার অধিকার এটা কোনো পাঠককে দেয় না। কে একনিষ্ঠ বান্দাদের মধ্যে আছে আর কে নেই, সে হিসাব করার অধিকারও দেয় না। ব্যতিক্রমের ব্যাখ্যায় কুরতুবী খাঁটি করা আর রক্ষা করা, দুটোই রেখেছেন আল্লাহর হাতে। কে রক্ষা পেল, সে জ্ঞানও তাঁরই।"
          },
          {
            "en": "What the verse leaves the reader is hope with its eyes open. The threat is real, but on al-Qurtubi's reading it reaches no further than a whisper, and on every gloss of the next verse it stops at sincerity. So the work is close at hand: to ask before a deed whom it is for, to take a doubt to someone who knows, and to say the Prophet's words of refuge in Allah's might. And when a whisper has had its way, the door of return is still open.",
            "bn": "এ আয়াত পাঠকের হাতে তুলে দেয় চোখ খোলা রাখা এক আশা। হুমকিটা সত্যি, কিন্তু কুরতুবীর ব্যাখ্যায় তা কুমন্ত্রণার বেশি পৌঁছায় না। আর পরের আয়াতের প্রতিটি ব্যাখ্যায় তা থেমে যায় ইখলাসের সামনে। তাই কাজটা হাতের কাছেই। কোনো আমলের আগে নিজেকে জিজ্ঞেস করা, এটা কার জন্য। কোনো সংশয় এলে জানেন এমন কারও কাছে নিয়ে যাওয়া। আর আল্লাহর ইজ্জতে আশ্রয় চেয়ে নবী ﷺ যে কথাগুলো বলতেন, সেগুলো বলা। কোনো কুমন্ত্রণা যদি জিতেও যায়, ফিরে আসার দরজা তখনো খোলা।"
          }
        ]
      }
    ]
  },
  "38:85": {
    "sections": [
      {
        "h": {
          "en": "An Oath Answering a Vow",
          "bn": "শপথের জবাবে শপথ"
        },
        "p": [
          {
            "en": "This verse is the last thing Allah says to Iblis in the scene of Surah Sad that tells of Adam's creation and Iblis's refusal. Iblis had asked for a reprieve until the Day the dead are raised, and in 38:80 and 38:81 he was granted it, until the day of the time well-known. Then, in 38:82, he swore: by Your might, I will surely mislead them all. In 38:83 he made one exception, Your sincere servants among them. In 38:84 Allah answers with an oath of His own, and 38:85 is what that oath swears to.",
            "bn": "সূরা সাদের যে দৃশ্যে আদম (আঃ)-এর সৃষ্টি আর ইবলীসের অস্বীকারের কথা এসেছে, সেখানে ইবলীসের উদ্দেশে আল্লাহর শেষ কথা এই আয়াত। ইবলীস পুনরুত্থানের দিন পর্যন্ত অবকাশ চেয়েছিল। ৩৮:৮০ ও ৩৮:৮১ আয়াতে তাকে অবকাশ দেওয়া হলো, সেই দিন পর্যন্ত যার সময় নির্ধারিত। তারপর ৩৮:৮২ আয়াতে সে কসম খেল: আপনার ইজ্জতের কসম, আমি তাদের সবাইকে অবশ্যই পথভ্রষ্ট করব। ৩৮:৮৩ আয়াতে একটিমাত্র ব্যতিক্রম রাখল: তাদের মধ্যে আপনার একনিষ্ঠ বান্দারা। ৩৮:৮৪ আয়াতে আল্লাহ জবাব দিলেন নিজের এক কসমে। আর সেই কসম যে কথার উপর, সেটাই ৩৮:৮৫।"
          },
          {
            "en": "In Arabic the verse is seven words: la-amla'anna jahannama minka wa-mimman tabi'aka minhum ajma'in. I will surely fill Hell with you, and with those of them who follow you, all together. The verb amla'a, to fill, opens with the lam that answers an oath, and al-Qurtubi notes that la-amla'anna is meant as the thing sworn. The Muyassar reads 38:84 and 38:85 as one sentence: Allah said, the truth is from Me, and I say nothing but the truth; I will fill Hell with you and your offspring, and with those who follow you of the children of Adam, all together.",
            "bn": "আরবিতে আয়াতটিতে সাতটি শব্দ: লাআমলাআন্না জাহান্নামা মিনকা ওয়া মিম্মান তাবিআকা মিনহুম আজমাঈন। তোমাকে দিয়ে আর তাদের মধ্যে যারা তোমার অনুসরণ করে তাদের দিয়ে, সবাইকে মিলিয়ে, আমি অবশ্যই জাহান্নাম ভরে দেব। আমলাআ মানে পূর্ণ করা। ক্রিয়াটির শুরুতে আছে সেই লাম, যা কসমের জবাবে আসে। কুরতুবী বলেন, লাআমলাআন্না কথাটিই কসমের বিষয়বস্তু। মুয়াসসার ৩৮:৮৪ ও ৩৮:৮৫ আয়াতকে একটি বাক্য হিসেবে পড়ে: আল্লাহ বললেন, সত্য আমার পক্ষ থেকে, আর আমি সত্য ছাড়া কিছু বলি না। তোমাকে, তোমার বংশধরদের আর আদম সন্তানদের মধ্যে যারা তোমার অনুসরণ করে তাদের সবাইকে দিয়ে আমি জাহান্নাম ভরব।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn by the Truth",
          "bn": "সত্যের নামে কসম"
        },
        "p": [
          {
            "en": "The oath that leads into this verse is fa-l-haqqu wa-l-haqqa aqul, and its first word was read two ways. At-Tabari reports that Mujahid read al-haqqu with the ending u, and explained it: Allah says, I am the Truth, and the truth I say. In another report from him: the truth is from Me, and I say the truth. The general run of readers in Madina and Basra, with some in Mecca and Kufa, read both words with a. At-Tabari also reports from as-Suddi that it is an oath Allah swore, and Ibn Kathir cites as-Suddi to the same effect.",
            "bn": "এ আয়াতের আগে যে কসম, তা হলো ফালহাক্কু ওয়ালহাক্কা আকূল। এর প্রথম শব্দটি দুইভাবে পড়া হয়েছে। তাবারী জানান, মুজাহিদ আলহাক্কু পড়েছেন শেষে উ দিয়ে, আর ব্যাখ্যা করেছেন এভাবে: আল্লাহ বলছেন, আমিই সত্য, আর আমি সত্যই বলি। তাঁর থেকে আরেক বর্ণনায়: সত্য আমার পক্ষ থেকে, আর আমি সত্য বলি। মদীনা ও বসরার সাধারণ কারীরা, সঙ্গে মক্কা ও কুফার কেউ কেউ, দুটি শব্দই পড়েছেন আ দিয়ে। তাবারী সুদ্দী থেকেও বর্ণনা করেন যে এটি আল্লাহর করা এক কসম। ইবন কাসীরও সুদ্দীর একই কথা উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi each record the view that the first al-haqq is itself the oath: by the Truth, who is Allah, so that He swears by Himself. Al-Baghawi adds a view that the second al-haqq repeats the oath. As-Sa'di, on 38:84, gives the shortest gloss of all: the truth is My attribute, and the truth is My word. At-Tabari, after laying out the grammar, judges both readings of the first word widely spread in the cities and sound in meaning, so that whichever a reciter follows, he is right. On the second word, he says, there is no disagreement.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই একটি মত উল্লেখ করেন: প্রথম আলহাক্কই আসল কসম। অর্থাৎ সত্যের কসম, আর সেই সত্য স্বয়ং আল্লাহ। তিনি নিজের নামেই কসম করছেন। বাগাভী আরেকটি মতও আনেন: দ্বিতীয় আলহাক্কা শব্দটি কসমেরই পুনরাবৃত্তি। সা'দী ৩৮:৮৪ আয়াতে সবচেয়ে ছোট ব্যাখ্যা দেন: সত্য আমার গুণ, আর সত্য আমার কথা। তাবারী ব্যাকরণের আলোচনা শেষে রায় দেন, প্রথম শব্দের দুটি পাঠই বিভিন্ন শহরে ব্যাপকভাবে প্রচলিত, আর দুটির অর্থই সঠিক। তাই কারী যেটাই পড়ুন, ঠিক পড়েছেন। দ্বিতীয় শব্দ নিয়ে, তাঁর ভাষায়, কোনো মতভেদ নেই।"
          },
          {
            "en": "Each reading binds 38:85 in its own way. At-Tabari gives one in which the sense runs: the truth is that I will fill Hell with you. On the reading with a, he weighs taking it as truly, I will fill Hell, against taking it as a call to hold to the truth, and prefers the first, because the passage is Allah's address to Iblis about what He will do with him and with those who follow him. Al-Qurtubi notes the grammarians who object to the truly reading. On every reading given, the filling of Hell is a word Allah has bound Himself to.",
            "bn": "প্রতিটি পাঠই ৩৮:৮৫-কে নিজের মতো করে কসমের সঙ্গে বাঁধে। তাবারী এক পাঠে অর্থ দেখান এভাবে: সত্য কথা এই যে আমি তোমাকে দিয়ে জাহান্নাম ভরব। আ দিয়ে পড়ার বেলায় তিনি দুটি অর্থ পাশাপাশি রাখেন। একটি হলো, সত্যি সত্যি আমি জাহান্নাম ভরব। অন্যটি, সত্যকে আঁকড়ে ধরো। তিনি প্রথমটিকেই বেশি মানানসই বলেন, কারণ পুরো কথাটা ইবলীসকে লক্ষ্য করে আল্লাহর বলা, তিনি তার সঙ্গে আর তার অনুসারীদের সঙ্গে কী করবেন সে বিষয়ে। কুরতুবী জানান, কিছু ব্যাকরণবিদ ওই সত্যি সত্যি অর্থে আপত্তি তুলেছেন। যে পাঠই ধরা হোক, জাহান্নাম ভরার কথাটি আল্লাহ নিজের উপর অবধারিত করে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Minka: Iblis, and His Offspring",
          "bn": "মিনকা: ইবলীস ও তার বংশধর"
        },
        "p": [
          {
            "en": "Minka, with you, is spoken to Iblis. The commentators give the word two widths. At-Tabari keeps it to him: Allah says to Iblis, I will fill Hell with you. Al-Qurtubi widens it: with you means from yourself and your offspring. The Muyassar reads it the same way, from you and from your offspring. Ibn Kathir does not gloss the word, and al-Baghawi gives only the verse. The difference is kept here as each commentator gives it: at-Tabari names Iblis alone, while al-Qurtubi and the Muyassar include those born of him.",
            "bn": "মিনকা, অর্থাৎ তোমাকে দিয়ে। কথাটা ইবলীসকে বলা। তাফসীরকারেরা শব্দটির পরিধি দুইভাবে দেখেন। তাবারী একে ইবলীসেই সীমিত রাখেন: আল্লাহ ইবলীসকে বলছেন, তোমাকে দিয়ে জাহান্নাম ভরব। কুরতুবী পরিধি বাড়ান। তাঁর মতে তোমাকে দিয়ে মানে তুমি নিজে আর তোমার বংশধর। মুয়াসসারও একইভাবে পড়ে: তোমাকে আর তোমার বংশধরদের দিয়ে। ইবন কাসীর শব্দটির আলাদা ব্যাখ্যা দেননি, আর বাগাভী শুধু আয়াতটি উল্লেখ করেছেন। পার্থক্যটা এখানে যার যার ভাষায়ই রাখা হলো। তাবারী শুধু ইবলীসের নাম নেন, আর কুরতুবী ও মুয়াসসার তার বংশধরদেরও এর মধ্যে ধরেন।"
          },
          {
            "en": "What was said to Iblis earlier in this scene is not rebuilt here. The article on 38:78 follows the curse laid on him until the Day of Judgment and what the commentators say it meant: distance from the Garden, or from mercy. This verse adds where Iblis, once put out, will finally be. He asked for time in 38:79 and was given it; the same speech that granted the time ends by naming what lies at the end of it. The reprieve was real, and so is the oath that follows it.",
            "bn": "এ দৃশ্যে ইবলীসকে আগে যা বলা হয়েছে, এখানে তার পুনরাবৃত্তি করা হবে না। ৩৮:৭৮ আয়াতের প্রবন্ধে আছে বিচার দিবস পর্যন্ত তার উপর লানতের কথা, আর তাফসীরকারদের মতে সেই লানতের মানে কী: জান্নাত থেকে দূরে সরানো, নাকি রহমত থেকে। এ আয়াত যোগ করে, বিতাড়িত সেই সত্তার শেষ ঠিকানা কোথায়। ৩৮:৭৯ আয়াতে সে সময় চেয়েছিল, পেয়েছেও। যে কথোপকথনে তাকে সময় দেওয়া হলো, সেই কথোপকথনই শেষ হলো সময়ের শেষে কী আছে তা জানিয়ে। অবকাশটা সত্য ছিল, তার পরের কসমটাও সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Those of Them Who Follow",
          "bn": "তাদের মধ্যে যারা পিছু নেয়"
        },
        "p": [
          {
            "en": "The second group is wa-mimman tabi'aka minhum: and with those of them who follow you. Every commentator consulted for this verse who glosses them says the same thing. At-Tabari: those who follow you of the children of Adam. Al-Qurtubi: of the children of Adam, all of them. The Muyassar: whoever follows you of the children of Adam. The pronoun reaches back to 38:82 and 38:83, where Iblis said I will mislead them, and spoke of Your sincere servants among them. The them of his vow and the them of Allah's oath are the same people.",
            "bn": "দ্বিতীয় দলটি হলো ওয়া মিম্মান তাবিআকা মিনহুম: আর তাদের মধ্যে যারা তোমার অনুসরণ করে। এ আয়াতের সংগৃহীত তাফসীরগুলোর মধ্যে যেগুলো এদের পরিচয় ব্যাখ্যা করেছে, সবগুলোই একই কথা বলে। তাবারী: আদম সন্তানদের মধ্যে যারা তোমার অনুসরণ করে। কুরতুবী: আদম সন্তানদের মধ্য থেকে, সবাই। মুয়াসসার: আদম সন্তানদের মধ্যে যে-ই তোমার পিছু নেয়। সর্বনামটি ফিরে যায় ৩৮:৮২ ও ৩৮:৮৩ আয়াতে, যেখানে ইবলীস বলেছিল, আমি তাদের পথভ্রষ্ট করব, আর বলেছিল তাদের মধ্যে আপনার একনিষ্ঠ বান্দাদের কথা। ইবলীসের কসমে যারা, আল্লাহর কসমেও তারাই।"
          },
          {
            "en": "Does minhum, of them, mean all of mankind? None of the commentators consulted reads it so. Each keeps the qualifier, those who follow you, and none drops it to make the whole of humankind the subject. The phrase picks out a part of them, marked by an act. And 38:83 has already set another part outside Iblis's reach, in his own admission: Your sincere servants among them. So the verse divides people by what they do, not by who they are. Some follow him, and some he cannot take.",
            "bn": "মিনহুম, তাদের মধ্য থেকে, এর মানে কি গোটা মানবজাতি? সংগৃহীত কোনো তাফসীর এভাবে পড়েনি। প্রত্যেকে শর্তটা ধরে রেখেছেন: যারা তোমার অনুসরণ করে। কেউ শর্তটা বাদ দিয়ে সব মানুষকে এর আওতায় আনেননি। কথাটা তাদের একটা অংশকে আলাদা করে, আর সেই অংশের পরিচয় একটা কাজে। অন্য একটা অংশকে ৩৮:৮৩ আয়াত আগেই ইবলীসের নাগালের বাইরে রেখেছে, তাও তার নিজের স্বীকারোক্তিতে: তাদের মধ্যে আপনার একনিষ্ঠ বান্দারা। তাই আয়াতটি মানুষকে ভাগ করে কাজ দিয়ে, পরিচয় দিয়ে নয়। কেউ তার পিছু নেয়, আর কাউকে সে নাগালে পায় না।"
          },
          {
            "en": "The verse ends on ajma'in, all together, and Iblis's vow in 38:82 ended on the same word. He claimed them all, each of them, for misleading. The oath hands the word back to him, and fastens it to a different group: himself and those who went with him. In at-Tabari's paraphrase, all together closes the whole phrase, you and those who follow you of the children of Adam. The all of the vow was a boast about everyone he would try. The all of the oath gathers only those who followed, along with him whom they followed.",
            "bn": "আয়াতটি শেষ হয় আজমাঈন শব্দে, অর্থাৎ সবাই একসঙ্গে। ৩৮:৮২ আয়াতে ইবলীসের কসমও শেষ হয়েছিল এই শব্দে। সে সবাইকে, প্রত্যেককে পথভ্রষ্ট করার দাবি করেছিল। আল্লাহর কসম শব্দটা তাকেই ফিরিয়ে দেয়, তবে জুড়ে দেয় অন্য এক দলের সঙ্গে: সে নিজে আর যারা তার সঙ্গে গেছে। তাবারীর ব্যাখ্যায় আজমাঈন গোটা কথাটার সমাপ্তি: তুমি আর আদম সন্তানদের মধ্যে যারা তোমার অনুসরণ করে, সবাই। ইবলীসের মুখে সবাই ছিল দম্ভ: যাদেরই সে ফুসলাতে চাইবে, তাদের সবাই। আল্লাহর কসমে সবাই একত্র করে কেবল তাদের, যারা পিছু নিয়েছে, আর যার পিছু নিয়েছে তাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir's Two Companion Verses",
          "bn": "ইবন কাসীরের দেখানো দুই আয়াত"
        },
        "p": [
          {
            "en": "After reporting the readings, Ibn Kathir says this verse is like two others. The first is 32:13: but the word from Me has come true, I will surely fill Hell with jinn and men all together. The same verb, la-amla'anna, and the same closing word, ajma'in, stand there. The second is 17:63, where Allah says to Iblis: go, and whoever of them follows you, Hell is the recompense of you all, an ample recompense. There too the group is named by following: faman tabi'aka minhum, whoever of them follows you.",
            "bn": "পাঠভেদের কথা জানিয়ে ইবন কাসীর বলেন, এ আয়াত আরও দুটি আয়াতের মতো। প্রথমটি ৩২:১৩: কিন্তু আমার পক্ষ থেকে কথা সত্য হয়ে গেছে, আমি অবশ্যই জিন ও মানুষ সবাইকে দিয়ে জাহান্নাম ভরব। সেখানেও একই ক্রিয়া লাআমলাআন্না, শেষেও একই শব্দ আজমাঈন। দ্বিতীয়টি ১৭:৬৩, যেখানে আল্লাহ ইবলীসকে বলছেন: যাও, তাদের মধ্যে যে তোমার অনুসরণ করবে, জাহান্নামই তোমাদের সবার প্রতিফল, পরিপূর্ণ প্রতিফল। সেখানেও দলটির পরিচয় অনুসরণ দিয়ে: ফামান তাবিআকা মিনহুম, তাদের মধ্যে যে তোমার পিছু নেয়।"
          },
          {
            "en": "Read side by side, the three verses show one pattern. In 32:13 Hell is filled from jinn and men; here Iblis is named, and the men are described by what they do. In 17:63 and here, the same verb, tabi'a, to follow, draws the line. Neither verse says that Iblis drags anyone. He calls, and the recompense attaches to the one who answers the call by following. That is a sobering reading, and an open one too, for following is something a living person can stop doing.",
            "bn": "তিনটি আয়াত পাশাপাশি রাখলে একটি ধারা চোখে পড়ে। ৩২:১৩ আয়াতে জাহান্নাম ভরে জিন ও মানুষ দিয়ে। এখানে নাম আছে ইবলীসের, আর মানুষের পরিচয় তাদের কাজে। ১৭:৬৩ আয়াতে আর এখানে একই ক্রিয়া, তাবিআ, অর্থাৎ অনুসরণ করা, সীমারেখা টানে। কোনো আয়াতেই বলা নেই যে ইবলীস কাউকে টেনে নিয়ে যায়। সে ডাকে। প্রতিফল তার উপর বর্তায়, যে সেই ডাকে সাড়া দিয়ে পিছু নেয়। কথাটা ভয় জাগায়, আবার আশাও রাখে। কারণ অনুসরণ এমন জিনিস, জীবিত মানুষ চাইলে তা থামাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Fill, and No One Wronged",
          "bn": "পূর্ণ হবে, জুলুম হবে না"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none gives an occasion of revelation, so no narration is offered here. What the commentators do give is the frame. At-Tabari calls the passage Allah's address to Iblis about what He will do with him and with those who follow him, and the Muyassar's paraphrase opens with Allah's own words: the truth is from Me, and I say nothing but the truth. The oath, then, concerns a deed, following, and it is sworn by the One whose word is truth.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, শানে নুযূলও উল্লেখ করেনি। তাই এখানে কোনো বর্ণনা আনা হলো না। তাফসীরকারেরা যা দেন, তা হলো কথাটার কাঠামো। তাবারী বলেন, পুরো কথাটা ইবলীসকে লক্ষ্য করে আল্লাহর বলা, তিনি তার সঙ্গে আর তার অনুসারীদের সঙ্গে কী করবেন সে বিষয়ে। মুয়াসসারের ব্যাখ্যা শুরু হয় আল্লাহর নিজের কথায়: সত্য আমার পক্ষ থেকে, আর আমি সত্য ছাড়া কিছু বলি না। অর্থাৎ কসমটা একটা কাজকে ঘিরে, আর সেই কাজ অনুসরণ। কসম করছেন তিনি, যাঁর কথাই সত্য।"
          },
          {
            "en": "The Qur'an lets the devil confirm that condition himself. In 14:22, once the matter has been decided, ash-shaytan says: I had no authority over you, except that I called you and you answered me; so do not blame me, but blame yourselves. The answering was theirs. And 18:49, describing the record of deeds laid open, ends: and your Lord wrongs no one. Set beside 38:85, these verses speak from two sides. Hell is filled with those who followed, and in the reckoning no one is wronged.",
            "bn": "শর্তটা কুরআন শয়তানের নিজের মুখেই স্বীকার করিয়ে নেয়। ১৪:২২ আয়াতে, ফয়সালা হয়ে যাওয়ার পর শয়তান বলবে: তোমাদের উপর আমার কোনো ক্ষমতা ছিল না। আমি শুধু তোমাদের ডেকেছিলাম, আর তোমরা আমার ডাকে সাড়া দিয়েছিলে। কাজেই আমাকে দোষ দিয়ো না, নিজেদের দোষ দাও। সাড়া দেওয়াটা ছিল তাদের নিজেদের। আর ১৮:৪৯ আয়াত আমলনামা খুলে রাখার দৃশ্য বর্ণনা করে শেষ হয় এ কথায়: তোমার রব কারও প্রতি জুলুম করেন না। ৩৮:৮৫-এর পাশে রাখলে আয়াত দুটি দুই দিক থেকে একই কথা বলে। জাহান্নাম ভরবে তাদের দিয়ে, যারা পিছু নিয়েছে। আর হিসাবের দিন কারও প্রতি জুলুম হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath, Not a List",
          "bn": "কসম, নামের তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse records Allah's oath about Iblis and about a group described only by what its members do: those who follow him. It speaks only of what it names, and it licenses nothing against any living person or community. It names no nation, sect, family or individual among humankind, and it hands the reader no list. Who, at the end, followed Iblis and who turned back is known to Allah alone. This article assigns that end to no one, and no reader is given the right to assign it either.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ইবলীস সম্পর্কে আর এমন একটি দল সম্পর্কে আল্লাহর কসম তুলে ধরে, যাদের পরিচয় শুধু তাদের কাজে: যারা তার অনুসরণ করে। আয়াতটি যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। মানুষের মধ্যে কোনো জাতি, ফিরকা, পরিবার বা ব্যক্তির নাম এতে নেই, পাঠকের হাতে কোনো তালিকাও এটি তুলে দেয় না। শেষ পর্যন্ত কে ইবলীসের পিছু নিয়েছে আর কে ফিরে এসেছে, তা জানেন শুধু আল্লাহ। এ প্রবন্ধ কারও উপর সেই পরিণতি চাপায় না, আর কোনো পাঠককেও তা চাপানোর অধিকার দেওয়া হয়নি।"
          },
          {
            "en": "The article on 38:78 makes the same point about the curse on Iblis, and it holds here with more force, because this verse speaks of human beings too. A person alive today may be going along with Iblis in one thing and turn from it tomorrow. The exception in 38:83 shows that his reach stops somewhere, by his own words. To use 38:85 as a sentence on a neighbour, a rival or a people is to claim a knowledge the verse keeps with Allah, and to forget that the oath was spoken to Iblis, not handed to us.",
            "bn": "৩৮:৭৮ আয়াতের প্রবন্ধেও ইবলীসের উপর লানত প্রসঙ্গে একই কথা বলা হয়েছে। এখানে কথাটা আরও জোরালো, কারণ এ আয়াতে মানুষের কথাও আছে। আজ যে মানুষ কোনো এক ব্যাপারে ইবলীসের সঙ্গে চলছে, কাল সে ফিরেও আসতে পারে। ৩৮:৮৩ আয়াতের ব্যতিক্রম দেখায়, তার নাগাল এক জায়গায় গিয়ে থেমে যায়, আর সেটা তার নিজের মুখের কথা। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির বিরুদ্ধে রায় হিসেবে ৩৮:৮৫ ব্যবহার করা মানে এমন জ্ঞানের দাবি করা, যা আয়াতটি আল্লাহর কাছেই রেখেছে। তা ছাড়া ভুলে যাওয়া হয় যে কসমটা বলা হয়েছিল ইবলীসকে, আমাদের হাতে তুলে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Steps Am I In?",
          "bn": "আমি কার পায়ের ছাপে?"
        },
        "p": [
          {
            "en": "The verse turns on one verb, tabi'aka, followed you. Following is rarely announced. It is a habit of saying yes: to the suggestion that flatters, to the shortcut that harms someone, to the pride that in 38:76 refused to bow. Iblis's vow in 38:82 was to mislead; the oath in 38:85 settles where that misleading ends for those who go along with it. So the reader's question is not who else is following him. It is where, in my own days, I have gone along, and whether I have noticed.",
            "bn": "আয়াতটি ঘুরছে একটি ক্রিয়াকে কেন্দ্র করে: তাবিআকা, তোমার অনুসরণ করেছে। অনুসরণ সাধারণত ঘোষণা দিয়ে আসে না। এ এক হ্যাঁ বলার অভ্যাস। যে পরামর্শ অহংকারে সুড়সুড়ি দেয় তাতে হ্যাঁ, যে শর্টকাট কারও ক্ষতি করে তাতে হ্যাঁ, ৩৮:৭৬ আয়াতে যে অহংকার সিজদা করতে রাজি হয়নি তাতে হ্যাঁ। ৩৮:৮২ আয়াতে ইবলীসের কসম ছিল পথভ্রষ্ট করার। ৩৮:৮৫ আয়াতের কসম জানিয়ে দেয়, যারা তার সঙ্গে গা ভাসায়, সেই পথ তাদের কোথায় শেষ হয়। তাই পাঠকের প্রশ্ন এই নয় যে আর কে তার পিছু নিচ্ছে। প্রশ্ন হলো, আমার নিজের দিনগুলোতে আমি কোথায় গা ভাসিয়েছি, আর তা টের পেয়েছি কি না।"
          },
          {
            "en": "The exception in 38:83 is the open door. Iblis himself conceded that he could not take Allah's sincere servants among them. The way out of the group this verse names is to be among those servants, and to stop following the moment the wrong voice is recognised, while there is still time to stop. The oath is a warning spoken in truth, and the One who swore it says only the truth. Read rightly, it is also a direction: away from the one who swore to mislead, towards the One who swore by the truth.",
            "bn": "৩৮:৮৩ আয়াতের ব্যতিক্রমটাই আশার পথ খোলা রাখে। ইবলীস নিজেই মেনে নিয়েছে, আল্লাহর একনিষ্ঠ বান্দাদের সে কবজা করতে পারবে না। এ আয়াত যে দলের কথা বলছে, তা থেকে বেরিয়ে আসার পথ হলো ওই বান্দাদের একজন হওয়া। আর ভুল কণ্ঠস্বর চিনতে পারামাত্র তার পিছু নেওয়া ছেড়ে দেওয়া, থামার সময় থাকতে থাকতেই। এই কসম এক সত্য সতর্কবাণী, আর যিনি কসম করেছেন তিনি সত্য ছাড়া কিছু বলেন না। ঠিকভাবে পড়লে এটা পথও দেখায়: যে পথভ্রষ্ট করার কসম খেয়েছে, তার কাছ থেকে সরে আসা, আর যিনি সত্যের নামে কসম করেছেন, তাঁর দিকে ফেরা।"
          }
        ]
      }
    ]
  },
  "38:86": {
    "sections": [
      {
        "h": {
          "en": "Ten Words, Two Denials",
          "bn": "দশ শব্দে দুটি 'না'"
        },
        "p": [
          {
            "en": "The scene of Adam and Iblis has just closed on Allah's oath in 38:84 and 38:85. Now the address turns, and a single word does the turning: qul, say. Three verses of this surah open with that command: 38:65, 38:67 and 38:86. The first two have the Prophet ﷺ call himself a warner and speak of great news. The third lets him speak about himself once more before the surah ends. What he is told to say is no claim to rank. He names two things he does not do.",
            "bn": "আদম (আঃ) ও ইবলীসের দৃশ্য এইমাত্র শেষ হয়েছে, ৩৮:৮৪ ও ৩৮:৮৫ আয়াতে আল্লাহর কসম দিয়ে। এবার কথার মোড় ঘোরে, আর ঘোরায় একটিমাত্র শব্দ: কুল, বলুন। এ সূরার তিনটি আয়াত এই আদেশ দিয়ে শুরু: ৩৮:৬৫, ৩৮:৬৭ ও ৩৮:৮৬। প্রথম দুটিতে নবী ﷺ নিজেকে বলেন সতর্ককারী, আর জানান এক মহা সংবাদের কথা। তৃতীয়টিতে সূরা শেষ হওয়ার আগে তিনি আরেকবার নিজের কথা বলেন। যা বলতে বলা হলো, তাতে মর্যাদার কোনো দাবি নেই। তিনি শুধু জানিয়ে দেন, কোন দুটি কাজ তিনি করেন না।"
          },
          {
            "en": "In Arabic the verse is ten words: qul ma as'alukum 'alayhi min ajrin wa-ma ana mina l-mutakallifin. Say: I ask you no wage for it, nor am I among the mutakallifin. Each half is a denial that begins with ma, not. The first half concerns what he wants from his hearers, and the answer is nothing. The second concerns where his words come from, and the answer is: not from himself. Anyone weighing a speaker asks those same two questions. What does he want from me? Is he making this up? The verse answers both.",
            "bn": "আরবিতে আয়াতটিতে দশটি শব্দ: কুল মা আসআলুকুম আলাইহি মিন আজরিন ওয়া মা আনা মিনাল মুতাকাল্লিফীন। বলুন: এর জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না, আর আমি মুতাকাল্লিফদের কেউ নই। দুই ভাগেই অস্বীকার, দুটিরই শুরু মা, অর্থাৎ 'না' দিয়ে। প্রথম ভাগ বলে, শ্রোতাদের কাছে তিনি কী চান। উত্তর: কিছুই না। দ্বিতীয় ভাগ বলে, তাঁর কথাগুলো কোথা থেকে আসে। উত্তর: নিজের থেকে নয়। কারও কথা যাচাই করতে গেলে মানুষ এ দুটো প্রশ্নই করে। লোকটা আমার কাছে কী চায়? কথাটা কি সে বানিয়ে বলছে? আয়াতটি দুটিরই জবাব দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word It Covers",
          "bn": "'এর জন্য' মানে কিসের জন্য"
        },
        "p": [
          {
            "en": "No wage for what? 'Alayhi, for it, has no noun beside it in the verse, so the commentators supply one. At-Tabari says: for this Reminder, the Qur'an that I have brought you from Allah. Al-Qurtubi's first answer is the conveying of the revelation, and he remarks that the pronoun stands for something not mentioned. Then he passes on a second view with the words it is said: it goes back to the deniers' question in 38:8, has the Reminder been sent down to him out of all of us? That second view comes close to at-Tabari's.",
            "bn": "কিসের জন্য পারিশ্রমিক চান না? আলাইহি, অর্থাৎ 'এর জন্য', কথাটার পাশে আয়াতে কোনো বিশেষ্য নেই। তাফসীরকারেরা সেটি পূরণ করে দেন। তাবারী বলেন: এই যিকরের জন্য, অর্থাৎ যে কুরআন আমি আল্লাহর কাছ থেকে তোমাদের কাছে এনেছি। কুরতুবীর প্রথম উত্তর: ওহী পৌঁছে দেওয়ার জন্য। তিনি বলেন, সর্বনামটি এমন কিছুকে বোঝাচ্ছে যার নাম এখানে নেওয়া হয়নি। তারপর 'বলা হয়' বলে তিনি দ্বিতীয় একটি মত আনেন: এটি ফিরে যায় ৩৮:৮ আয়াতে অস্বীকারকারীদের প্রশ্নের দিকে, আমাদের সবাইকে রেখে তার উপরই কি যিকর নাযিল হলো? এই দ্বিতীয় মতটি তাবারীর কথার কাছাকাছি।"
          },
          {
            "en": "The others name the work and not the text. Al-Baghawi: for conveying the message. Ibn Kathir: for this conveying and this sincere counsel. As-Sa'di: for my calling you. The Muyassar: for calling you and guiding you. So some hear the Book itself in the pronoun and others hear the labour of delivering it, and none of them argues against the rest. The difference is recorded here without a choice between them. On either reading the hearers owe nothing, neither for the words they were given nor for the effort of bringing those words to them.",
            "bn": "বাকিরা কিতাবের নয়, কাজের নাম নেন। বাগাভী: রিসালাত পৌঁছে দেওয়ার জন্য। ইবন কাসীর: এই পৌঁছে দেওয়া আর এই নসীহতের জন্য। সা'দী: তোমাদের আমি যে ডাকছি তার জন্য। মুয়াসসার: তোমাদের দাওয়াত ও হিদায়াতের জন্য। অর্থাৎ কেউ সর্বনামটিতে শোনেন কিতাবের কথা, কেউ শোনেন তা পৌঁছানোর পরিশ্রমের কথা। কেউ কারও কথা খণ্ডন করেননি। পার্থক্যটা এখানে তুলে ধরা হলো, কোনো একটিকে বেছে নেওয়া হলো না। যেভাবেই পড়ুন, শ্রোতাদের কোনো দেনা নেই। যে কথা তারা পেল তার জন্যও না, সে কথা তাদের কাছে আনার কষ্টের জন্যও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing From This World's Goods",
          "bn": "দুনিয়ার কোনো সম্পদই নয়"
        },
        "p": [
          {
            "en": "Ajr is a wage. Al-Qurtubi and al-Baghawi both explain it here as ju'l, a payment set for a task. At-Tabari uses two broader words, thawab and jaza', reward and recompense, so more than coins is ruled out. He also quotes Ibn Zayd, who words the Prophet's ﷺ meaning this way: I do not ask you a wage for the Qur'an, that you should give me something. Ibn Kathir adds where such a wage would have come from: 'arad al-hayat ad-dunya, the passing goods of the life of this world. Nothing his people own is being asked for.",
            "bn": "আজর মানে পারিশ্রমিক। কুরতুবী ও বাগাভী দুজনেই এখানে এর ব্যাখ্যা দেন জু'ল শব্দে, কোনো কাজের জন্য ঠিক করা মজুরি। তাবারী আনেন আরও চওড়া দুটি শব্দ, সাওয়াব ও জাযা, পুরস্কার ও প্রতিদান। তাই শুধু টাকাপয়সা নয়, তার চেয়ে বেশি কিছু এতে নাকচ হয়ে যায়। তিনি ইবন যায়দের কথাও আনেন। ইবন যায়দ নবী ﷺ-এর কথার মর্ম বলেন এভাবে: কুরআনের জন্য আমি তোমাদের কাছে মজুরি চাই না যে তোমরা আমাকে কিছু দেবে। এমন মজুরি কোথা থেকে আসত, ইবন কাসীর তা যোগ করেন: আরাদুল হায়াতিদ দুনিয়া, দুনিয়ার জীবনের ক্ষণিকের সম্পদ। তাঁর কওমের মালিকানার কিছুই চাওয়া হচ্ছে না।"
          },
          {
            "en": "Refusing their payment does not leave the work without an aim. Ibn Kathir completes the thought: by this I seek only the Face of Allah and the home of the Hereafter. Other messengers refuse a wage in similar words, and the reflections on 26:109 and 34:47 follow that theme, while the reflection on 12:104 shows how the refusal answers suspicion. What 38:86 adds is the clause joined to it. None of the commentaries read here draws from this verse a ruling on paying people who teach, so this page draws none either.",
            "bn": "তাদের কাছ থেকে মজুরি না নেওয়ার মানে এ নয় যে কাজটির কোনো লক্ষ্য নেই। ইবন কাসীর কথাটা পূর্ণ করেন: এর মাধ্যমে আমি চাই কেবল আল্লাহর চেহারা আর আখিরাতের ঘর। অন্য রাসূলেরাও কাছাকাছি ভাষায় পারিশ্রমিক ফিরিয়ে দিয়েছেন। ২৬:১০৯ ও ৩৪:৪৭ আয়াতের লেখায় সে প্রসঙ্গ আছে, আর ১২:১০৪ আয়াতের লেখায় আছে, পারিশ্রমিক না চাওয়া কীভাবে সন্দেহের জবাব হয়ে যায়। ৩৮:৮৬ যা নতুন যোগ করে, তা হলো এর সঙ্গের বাক্যাংশটি। যাঁরা দ্বীন শেখান তাঁদের পারিশ্রমিক দেওয়া নিয়ে এখানে পড়া কোনো তাফসীর এ আয়াত থেকে বিধান বের করেনি। তাই এ লেখাতেও কোনো বিধান টানা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man He Says He Isn't",
          "bn": "তিনি যেমন মানুষ নন"
        },
        "p": [
          {
            "en": "Mutakallifin is the word that marks this verse out. The commentators explain it by what such a person does. At-Tabari: someone who takes it on himself to conjecture and to fabricate. Al-Baghawi: those who make up the Qur'an from themselves; and he widens this into a rule, that whoever says a thing purely from himself has practised takalluf in it. Al-Qurtubi: I do not take on, nor guess at, what I was not commanded. As-Sa'di: I do not claim something that is not mine, nor follow what I have no knowledge of.",
            "bn": "মুতাকাল্লিফীন শব্দটিই এ আয়াতকে আলাদা করে দেয়। এমন লোক কী করে, তা দিয়েই তাফসীরকারেরা শব্দটি বোঝান। তাবারী: যে নিজে থেকে আন্দাজে কথা গড়ে আর মিথ্যা রচনা করে। বাগাভী: যারা নিজের পক্ষ থেকে কুরআন বানিয়ে বলে। তারপর তিনি কথাটাকে সাধারণ নিয়মে নিয়ে যান: যে কেউ নিছক নিজের পক্ষ থেকে কিছু বলে, সে তাতে তাকাল্লুফ করল। কুরতুবী: আমাকে যার আদেশ দেওয়া হয়নি, তা আমি নিজের ঘাড়ে নিই না, আন্দাজেও বলি না। সা'দী: যা আমার নয় তা আমি দাবি করি না, আর যে বিষয়ে আমার ইলম নেই তার পেছনে চলি না।"
          },
          {
            "en": "These glosses lean on different sides of one word: invention in at-Tabari and al-Baghawi, going past one's orders in al-Qurtubi, claiming without right or knowledge in as-Sa'di. Ma'arif al-Qur'an brings it nearest to daily life. It hears the Prophet ﷺ saying that he is not falsely pretending to have knowledge and wisdom, and concludes that pretension and feigned formality are blameworthy.",
            "bn": "একই শব্দের আলাদা আলাদা দিকে এঁদের ঝোঁক। তাবারী ও বাগাভীর জোর বানিয়ে বলার উপর, কুরতুবীর জোর আদেশের সীমা ছাড়িয়ে যাওয়ার উপর, আর সা'দীর জোর হক বা ইলম ছাড়া দাবি করার উপর। মাআরিফুল কুরআন কথাটাকে রোজকার জীবনের সবচেয়ে কাছে আনে। সেখানে নবী ﷺ-এর কথার মানে: তিনি জ্ঞান ও প্রজ্ঞার মিথ্যা ভান করছেন না। সেখান থেকে সিদ্ধান্ত আসে, ভান আর লোক দেখানো কৃত্রিমতা নিন্দনীয়।"
          },
          {
            "en": "The Qur'an uses the same root in seven other verses, each time as a verb for charging someone with a duty, and each time with a limit. Allah charges no soul beyond its capacity, says 2:286; 4:84 tells the Prophet ﷺ that he is charged only with himself. Only in 38:86 does the root name a kind of person. Read beside those verses, and this is an observation from the wording alone, the mutakallif shoulders a load that Allah never placed on him.",
            "bn": "একই ধাতু কুরআনের আরও সাতটি আয়াতে এসেছে। প্রতিবারই ক্রিয়া হিসেবে, অর্থ কাউকে দায়িত্ব দেওয়া, আর প্রতিবারই সঙ্গে আছে একটা সীমা। ২:২৮৬ বলে, আল্লাহ কাউকে তার সাধ্যের বাইরে দায়িত্ব দেন না। ৪:৮৪ নবী ﷺ-কে বলে, আপনার উপর দায়িত্ব কেবল আপনার নিজের। শুধু ৩৮:৮৬ আয়াতেই ধাতুটি এক ধরনের মানুষের নাম হয়েছে। ওই আয়াতগুলোর পাশে রেখে পড়লে মনে হয়, মুতাকাল্লিফ সে-ই, যে এমন বোঝা কাঁধে তোলে যা আল্লাহ তার উপর রাখেননি। এটি কেবল শব্দের ব্যবহার থেকে করা পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reply Across the Surah",
          "bn": "সূরার শুরুর কথার জবাব শেষে"
        },
        "p": [
          {
            "en": "At-Tabari ties the verse to what the deniers had been saying. He begins by naming those addressed: the polytheists of your people, who say to you, has the Reminder been sent down to him out of all of us? Those are the words of 38:8. On the second half he explains that the Prophet ﷺ is no inventor, so that they might say: this is only a lie he has forged, or, this is only a fabrication. Those words match 25:4 and 38:7. In his reading, the end of the surah answers its beginning.",
            "bn": "অস্বীকারকারীরা এতদিন যা বলছিল, তাবারী আয়াতটিকে তার সঙ্গে জুড়ে দেন। কাদের বলা হচ্ছে, শুরুতেই তিনি তা জানান: তোমার কওমের সেই মুশরিকরা, যারা তোমাকে বলে, আমাদের সবাইকে রেখে তার উপরই কি যিকর নাযিল হলো? এ হলো ৩৮:৮ আয়াতের কথা। দ্বিতীয় ভাগে তিনি বোঝান, নবী ﷺ এমন কেউ নন যিনি বানিয়ে বলেন, যাতে তারা বলতে পারে: এ তো তার রচিত মিথ্যা, কিংবা, এ তো মনগড়া কথা। কথাগুলো মেলে ২৫:৪ ও ৩৮:৭ আয়াতের সঙ্গে। তাঁর পাঠে সূরার শেষটা শুরুর জবাব দেয়।"
          },
          {
            "en": "Placed side by side, the complaints and the denials meet. The question in 38:8 was about the man: why him? The charge in 38:7 was about the message: it is made up. The reply neither boasts nor insults. It says, I want nothing of yours, and I did not invent this. At-Tabari's words describe particular hearers in the Prophet's ﷺ own time. The verse answers what they said, and it licenses nothing against any living person or community. Nor does it appoint its reader to decide who is a pretender. None of the commentaries read here gives an occasion of revelation for it.",
            "bn": "পাশাপাশি রাখলে অভিযোগ আর অস্বীকার মুখোমুখি দাঁড়ায়। ৩৮:৮ আয়াতের প্রশ্ন ছিল মানুষটিকে নিয়ে: সে কেন? ৩৮:৭ আয়াতের অভিযোগ ছিল বার্তাটি নিয়ে: এ বানানো। জবাবে বড়াই নেই, গালিও নেই। আছে শুধু এটুকু: তোমাদের কিছু আমি চাই না, আর এ আমি বানাইনি। তাবারীর কথায় আছে নবী ﷺ-এর নিজের সময়ের নির্দিষ্ট কিছু শ্রোতার বর্ণনা। আয়াতটি তাদের কথার জবাব দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আশপাশের কে ভান করছে, সেই রায় দেওয়ার ভারও এ আয়াত পাঠককে দেয় না। আয়াতটি কোন ঘটনায় নাযিল হয়েছে, এখানে পড়া কোনো তাফসীর তা বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Adding Nothing, Dropping Nothing",
          "bn": "বাড়ানোও নয়, কমানোও নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the second clause an exact shape. I do not add to what Allah sent me with, he has the Prophet ﷺ say, nor do I wish to add to it; what I was commanded I have delivered, neither adding to it nor taking anything from it. The other glosses guard mostly against invention. This one guards two edges together. A message can be changed by a line put in, and it can be changed as surely by a line left out because it is hard to say. The verse, read this way, denies both.",
            "bn": "দ্বিতীয় অংশটিকে ইবন কাসীর একেবারে মাপা একটা রূপ দেন। তাঁর ভাষায় নবী ﷺ বলছেন: আল্লাহ আমাকে যা দিয়ে পাঠিয়েছেন তার উপর আমি কিছু বাড়াই না, বাড়াতে চাইও না। আমাকে যা আদেশ করা হয়েছে তা-ই পৌঁছে দিয়েছি, তাতে কিছু যোগ করি না, তা থেকে কিছু কমাইও না। অন্য ব্যাখ্যাগুলো মূলত পাহারা দেয় বানিয়ে বলার দিকটা। এ ব্যাখ্যা পাহারা দেয় দুই দিক একসঙ্গে। বাড়তি একটা লাইন ঢুকিয়ে দিলে বার্তা বদলে যায়। আবার বলা কঠিন বলে একটা লাইন বাদ দিলেও ঠিক ততটাই বদলায়। এভাবে পড়লে আয়াতটি দুটিকেই নাকচ করে।"
          },
          {
            "en": "What stands where invention might have stood? The Muyassar and as-Sa'di answer alike: I follow what is revealed to me. The Prophet ﷺ gives nearly the same reply in 10:15, when he is asked for a different Qur'an or an altered one, and the reflection on 10:15 tells that exchange. In 38:86 no request is quoted; the clause simply describes him. The reflection on 5:67 takes up the other edge, that he held nothing back. On this reading a faithful carrier is known by how little of himself he has slipped into what he carries.",
            "bn": "বানিয়ে বলার জায়গায় তাহলে কী আছে? মুয়াসসার ও সা'দীর উত্তর একই: আমার কাছে যা ওহী করা হয়, আমি তারই অনুসরণ করি। ১০:১৫ আয়াতে নবী ﷺ-এর কাছে অন্য কুরআন বা বদলানো কুরআন চাওয়া হলে তিনি প্রায় একই জবাব দেন। সেই কথোপকথন আছে ১০:১৫ আয়াতের লেখায়। ৩৮:৮৬ আয়াতে কারও কোনো দাবির উল্লেখ নেই, বাক্যটি শুধু তাঁর পরিচয় দেয়। অন্য দিকটি, অর্থাৎ তিনি যে কিছুই চেপে রাখেননি, আছে ৫:৬৭ আয়াতের লেখায়। এ ব্যাখ্যায় বিশ্বস্ত বাহককে চেনা যায় এক জিনিস দেখে: যা সে বয়ে আনছে, তাতে নিজের কিছু সে কত কম মিশিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing, Said Aloud",
          "bn": "মুখ ফুটে 'জানি না' বলা"
        },
        "p": [
          {
            "en": "Al-Baghawi and Ibn Kathir bring a Companion's use of this verse. In Sahih al-Bukhari (4809) Masruq comes upon 'Abdullah bin Mas'ud, whose longer report opens: \"O people! If somebody knows something, he can say it, but if he does not know it, he should say, \"Allah knows better,' for it is a sign of having knowledge to say about something which one does not know, 'Allah knows better.' Allah said to His Prophet: 'Say (O Muhammad ! ) No wage do I ask of You for this (Qur'an) nor am I one of the pretenders (a person who pretends things which do not exist).'\"",
            "bn": "এ আয়াত একজন সাহাবী কীভাবে কাজে লাগিয়েছেন, বাগাভী ও ইবন কাসীর দুজনেই তা আনেন। সহীহ বুখারীতে (৪৮০৯) বর্ণনাটি মাসরূকের। তিনি আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কাছে গেলেন। তাঁর দীর্ঘ বর্ণনাটি শুরু হয় এভাবে: \"হে লোকসকল! যে কোনো কিছু জানে, সে তা বলুক। আর যে জানে না, সে বলুক: আল্লাহই ভালো জানেন। কারণ যা জানা নেই সে সম্পর্কে 'আল্লাহই ভালো জানেন' বলাও ইলমের অংশ। আল্লাহ তাঁর নবী ﷺ-কে বলেছেন: বলুন, এর জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না, আর আমি মুতাকাল্লিফদের কেউ নই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Those words are only the opening. The report goes on to the famine of Quraysh and the smoke; the reflection on 44:10 tells that part, along with the talk that prompted it. What belongs here is the reasoning. Ibn Mas'ud (RA) takes a sentence the Prophet ﷺ was told to say about revelation and lets it govern anyone's answer to any question. In al-Qurtubi's version, also through Masruq, he uses the verse's own verb: whoever is asked about what he does not know should say I do not know, and should not practise takalluf, for his saying I do not know is knowledge.",
            "bn": "এটুকু কেবল শুরুর অংশ। বর্ণনাটি এরপর চলে যায় কুরাইশের দুর্ভিক্ষ আর ধোঁয়ার প্রসঙ্গে। সেই অংশ, আর যে কথাবার্তা থেকে এর শুরু, দুটিই আছে ৪৪:১০ আয়াতের লেখায়। এখানে দেখার বিষয় তাঁর যুক্তি। ওহী সম্পর্কে নবী ﷺ-কে যে কথা বলতে বলা হয়েছিল, ইবন মাসউদ (রাঃ) তা দিয়ে যে কারও যেকোনো প্রশ্নের উত্তর দেওয়ার আদব ঠিক করে দেন। কুরতুবীর আনা বর্ণনাটিও মাসরূকের সূত্রে। সেখানে তিনি আয়াতের ক্রিয়াটিই ব্যবহার করেন: যাকে এমন কিছু জিজ্ঞেস করা হয় যা সে জানে না, সে বলুক আমি জানি না, তাকাল্লুফ না করুক। কারণ তার 'জানি না' বলাটাও ইলম।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Tell Us, Cistern Owner",
          "bn": "হাউজের মালিক, আমাদের বলো না"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a story about asking. He cites it from the Muwatta', from Yahya ibn 'Abd ar-Rahman ibn Hatib. 'Umar ibn al-Khattab (RA) set out with a party of riders, 'Amr ibn al-'As (RA) among them, and they came to a cistern. 'Amr asked its owner whether wild beasts came there to drink. 'Umar told the owner not to inform them: we come to water where the beasts have been, he said in gist, and they come where we have been. Al-Qurtubi gives no grading, and for the rulings on water he points back to Surah al-Furqan.",
            "bn": "কুরতুবী প্রশ্ন করা নিয়ে একটি ঘটনা যোগ করেন। তিনি এটি আনেন মুয়াত্তা থেকে, ইয়াহইয়া ইবন আবদুর রহমান ইবন হাতিবের বর্ণনায়। উমর ইবনুল খাত্তাব (রাঃ) একদল আরোহীর সঙ্গে বের হলেন, তাঁদের মধ্যে আমর ইবনুল আস (রাঃ)-ও ছিলেন। তাঁরা এক হাউজের কাছে পৌঁছালেন। আমর (রাঃ) মালিককে জিজ্ঞেস করলেন, এখানে কি হিংস্র জন্তু পানি খেতে আসে? উমর (রাঃ) মালিককে বললেন, আমাদের জানিও না। তাঁর কথার মর্ম: জন্তুরা যেখানে এসেছে আমরাও সেখানে পানি নিতে আসি, আর আমরা যেখানে এসেছি তারাও সেখানে আসে। কুরতুবী এর কোনো মান বলেননি। পানির বিধানের জন্য তিনি সূরা ফুরকানের আলোচনা দেখতে বলেন।"
          },
          {
            "en": "Al-Qurtubi places the story under this verse, and so brings asking, as well as answering, into its lesson. His text blames no one. 'Umar (RA) seems only to spare the travellers a detail they had not been told to hunt for. He once called a question of his own takalluf, as the reflection on 80:31 tells. Al-Qurtubi also brings two reports raised to the Prophet ﷺ here, one on the signs of a person given to takalluf and one on a similar question at a watering place. He grades neither, so their content is left out.",
            "bn": "কুরতুবী ঘটনাটি এ আয়াতের নিচে রাখেন, আর তাতে উত্তর দেওয়ার পাশাপাশি প্রশ্ন করার আদবও এর শিক্ষায় চলে আসে। তাঁর লেখায় কাউকে দোষ দেওয়া হয়নি। যে খুঁটিনাটি খুঁজে বের করতে মুসাফিরদের বলা হয়নি, উমর (রাঃ) শুধু তা থেকে তাঁদের রেহাই দেন বলেই মনে হয়। একবার নিজের এক প্রশ্নকেও তিনি তাকাল্লুফ বলেছিলেন, ৮০:৩১ আয়াতের লেখায় তা আছে। কুরতুবী এখানে নবী ﷺ-এর দিকে সম্পর্কিত আরও দুটি বর্ণনা আনেন। একটি তাকাল্লুফকারীর আলামত নিয়ে, অন্যটি পানির জায়গায় এমনই এক প্রশ্ন নিয়ে। কোনোটিরই মান তিনি বলেননি, তাই সেগুলোর কথা এখানে তোলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Did I Add Myself",
          "bn": "আমি নিজে কী জুড়ে দিলাম"
        },
        "p": [
          {
            "en": "The verse describes the Prophet ﷺ, and nothing is revealed to us as it was to him. Yet Ibn Mas'ud (RA) shows that its second clause can be carried into our own speech. Someone asks what a verse means and we half remember. A message arrives with a saying in it and no source. A friend wants a ruling and is looking at us. Each time a confident sentence is easy to produce, and the honest one is short: I do not know, Allah knows best.",
            "bn": "আয়াতটি নবী ﷺ-এর পরিচয়। তাঁর কাছে যেমন ওহী আসত, আমাদের কাছে তা আসে না। তবু ইবন মাসউদ (রাঃ) দেখিয়ে দেন, এর দ্বিতীয় অংশটি আমাদের কথাবার্তাতেও আনা যায়। কেউ একটা আয়াতের মানে জানতে চাইল, আমাদের আধেক মনে আছে। ফোনে একটা বার্তা এল, তাতে একটা বাণী আছে, সূত্র নেই। বন্ধু মাসআলা জানতে চেয়ে মুখের দিকে তাকিয়ে আছে। প্রতিবারই জোর গলায় কিছু একটা বলে ফেলা সহজ। আর সৎ উত্তরটা ছোট: আমি জানি না, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The first clause can be carried too. Not every wage is money; being thanked, being quoted and being thought learned can all become a kind of pay. The pull to add a little colour often comes from there, so the two halves of the verse support each other: a person who wants nothing from the listener has less reason to embroider. Before passing on a word about Allah's religion, two small checks are worth making. What am I hoping to get for this? And which part of it did I supply myself?",
            "bn": "প্রথম অংশটিও সঙ্গে নেওয়া যায়। সব মজুরি টাকায় হয় না। লোকে ধন্যবাদ দিক, আমার কথা অন্যকে শোনাক, আমাকে আলেম ভাবুক, এগুলোও একরকম পাওনা হয়ে উঠতে পারে। কথায় একটু রং চড়ানোর টান অনেক সময় সেখান থেকেই আসে। তাই আয়াতের দুই অংশ একে অন্যকে ধরে রাখে: শ্রোতার কাছে যার কিছু চাওয়ার নেই, বাড়িয়ে বলার কারণও তার কম। আল্লাহর দ্বীনের কোনো কথা অন্যকে জানানোর আগে নিজেকে দুটো প্রশ্ন করা ভালো। এর বদলে আমি কী পাওয়ার আশা করছি? আর এর কোন অংশটা আমার নিজের জুড়ে দেওয়া?"
          }
        ]
      }
    ]
  },
  "38:87": {
    "sections": [
      {
        "h": {
          "en": "Five Words Before the Last",
          "bn": "শেষ আয়াতের আগের পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Surah Sad is almost done. Iblis has vowed to mislead, and Allah has answered him with an oath of His own (38:82 to 38:85). Then the address turns back to the Prophet's listeners. 38:86 opens with qul, say: I ask you no wage for it, and I am not of the pretenders. Then comes 38:87, five Arabic words: in huwa illa dhikrun lil-'alamin, it is nothing but a reminder for the worlds. After it stands only 38:88, and the surah ends.",
            "bn": "সূরা সাদ শেষের মুখে। ইবলীস পথভ্রষ্ট করার কসম খেয়েছে, আর আল্লাহ নিজের কসম দিয়ে তার জবাব দিয়েছেন (৩৮:৮২ থেকে ৩৮:৮৫)। এবার কথা ফিরে আসে নবী ﷺ-এর শ্রোতাদের দিকে। ৩৮:৮৬ শুরু হয় কুল, অর্থাৎ বলুন, দিয়ে: এর বদলে আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না, আর আমি ভান করার লোকদের কেউ নই। তারপর ৩৮:৮৭, আরবিতে পাঁচটি শব্দ: ইন হুয়া ইল্লা যিকরুল লিল আলামীন। এ তো বিশ্বজগতের জন্য উপদেশ ছাড়া আর কিছু নয়। এর পরে কেবল ৩৮:৮৮, তারপরই সূরা শেষ।"
          },
          {
            "en": "At-Tabari keeps the verse inside that command. Allah, he writes, is saying to His Prophet ﷺ: say to these polytheists of your people, in huwa, meaning this Qur'an is nothing, illa dhikr, except a reminding from Allah. He and al-Baghawi both gloss the opening in as ma, not, so the sentence first denies and then excepts. Every other description is shut out, and a single description is kept: the Qur'an is a reminder. The verse is the Prophet's speech, spoken at Allah's command.",
            "bn": "তাবারী আয়াতটিকে ওই আদেশের ভেতরেই রাখেন। তাঁর ব্যাখ্যায় আল্লাহ তাঁর নবী ﷺ-কে বলছেন: তোমার কওমের এই মুশরিকদের বলো, ইন হুয়া, মানে এ কুরআন আর কিছুই নয়, ইল্লা যিকর, আল্লাহর পক্ষ থেকে মনে করিয়ে দেওয়া ছাড়া। তাবারী ও বাগাভী দুজনেই শুরুর ইন শব্দকে মা অর্থে নেন, অর্থাৎ 'নয়'। তাই বাক্যটি আগে অস্বীকার করে, তারপর ব্যতিক্রম টানে। বাকি সব পরিচয় বাদ পড়ে যায়, টিকে থাকে শুধু একটি: কুরআন উপদেশ। কথাটি নবী ﷺ-এর মুখের, তবে বলা হয়েছে আল্লাহর আদেশে।"
          },
          {
            "en": "A reader of the whole surah may notice that the same frame appeared near its start, in other mouths. In 38:7 the deniers said of what they had heard: in hadha illa khtilaq, this is nothing but a fabrication. Near the close, at Allah's command, comes in huwa illa dhikr, it is nothing but a reminder. The two sentences share their shape and differ in their verdict. This is an observation on the text itself; none of the commentators fetched for this verse draws the line.",
            "bn": "পুরো সূরা যিনি পড়েছেন, তিনি হয়তো খেয়াল করবেন, একই কাঠামো সূরার শুরুর দিকেও এসেছিল, অন্য লোকের মুখে। ৩৮:৭ আয়াতে অস্বীকারকারীরা যা শুনেছিল তা নিয়ে বলেছিল: ইন হাযা ইল্লাখতিলাক, এ তো বানানো কথা ছাড়া আর কিছু নয়। আর শেষের দিকে আল্লাহর আদেশে আসে: ইন হুয়া ইল্লা যিকর, এ তো উপদেশ ছাড়া কিছু নয়। দুটি বাক্যের গড়ন এক, রায় সম্পূর্ণ উল্টো। এটি আয়াতের পাঠ থেকেই করা পর্যবেক্ষণ। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাদের কেউ এ দুটিকে পাশাপাশি রাখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Commentator Names the Qur'an",
          "bn": "সব তাফসীরে একই উত্তর: কুরআন"
        },
        "p": [
          {
            "en": "Huwa, it, has no noun of its own in the verse, and the commentators supply it without dispute. At-Tabari: this Qur'an. Ibn Kathir: the Qur'an is a reminder for all who are held accountable. Al-Qurtubi and al-Baghawi each add ya'ni al-Qur'an, he means the Qur'an. The Muyassar words it as at-Tabari does: this Qur'an is nothing but a reminding. As-Sa'di widens the phrase a little: hadha l-wahy wa-l-Qur'an, this revelation and the Qur'an. No alternative appears in any text fetched for this verse.",
            "bn": "হুয়া, অর্থাৎ 'এ', সর্বনামটির নিজের কোনো বিশেষ্য আয়াতে নেই। তাফসীরকারেরা কোনো মতভেদ ছাড়াই সেটি পূরণ করে দেন। তাবারী বলেন: এ কুরআন। ইবন কাসীর বলেন: কুরআন সেই সবার জন্য উপদেশ, যাদের কাছে হিসাব নেওয়া হবে। কুরতুবী ও বাগাভী দুজনেই যোগ করেন ইয়া'নিল কুরআন, অর্থাৎ এখানে কুরআন বোঝানো হয়েছে। মুয়াসসারের ভাষা তাবারীর মতোই: এ কুরআন মনে করিয়ে দেওয়া ছাড়া কিছু নয়। সা'দী কথাটা একটু বড় করে বলেন: হাযাল ওয়াহয়ু ওয়াল কুরআন, এই ওহী ও কুরআন। এ আয়াতের জন্য আনা কোনো তাফসীরেই ভিন্ন কোনো উত্তর নেই।"
          },
          {
            "en": "That agreement stands out in this surah. Its first verse divides the commentators over a single letter and over what dhi dh-dhikr means, and the great news of 38:67 is read three ways: as the Qur'an, as the reckoning, and as the sending of the Messenger. Here, at the close, none of them hesitates. The deniers had their own name for what they heard, and the surah recorded it. Its last description of the Qur'an is the Qur'an's own, and every commentator fetched reads that description in the same way.",
            "bn": "এ সূরায় এমন ঐকমত্য চোখে পড়ার মতো। প্রথম আয়াতেই তাফসীরকারেরা একটিমাত্র হরফ নিয়ে ভিন্ন ভিন্ন কথা বলেছেন, যিয যিকর মানে কী তা নিয়েও। ৩৮:৬৭ আয়াতের মহা সংবাদকে কেউ বুঝেছেন কুরআন, কেউ হিসাবের দিন, কেউ রাসূল প্রেরণ, এই তিনটি অর্থে। অথচ এখানে, সূরার শেষে, কেউ দ্বিধা করেননি। অস্বীকারকারীরা যা শুনেছিল তার একটা নাম তারা নিজেরাই দিয়েছিল, সূরা সেটাও লিখে রেখেছে। কিন্তু কুরআনের শেষ পরিচয়টি কুরআনের নিজের দেওয়া, আর যত তাফসীর দেখা হয়েছে সবাই তা একইভাবে পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reminding Sent From Allah",
          "bn": "আল্লাহর পাঠানো স্মরণ"
        },
        "p": [
          {
            "en": "Dhikr itself receives several glosses, and they sit together rather than compete. At-Tabari reads it as tadhkir min Allah, a reminding from Allah, using the verbal noun of the act itself: something Allah does for His listeners. Al-Baghawi gives maw'iza, admonition. The Muyassar and as-Sa'di both say what the reminder is for: by it they recall what benefits them, in the interests of their religion and of their world. All of these words, tadhkir, dhikr and the verb yatadhakkarun, come from the same root.",
            "bn": "যিকর শব্দটির ব্যাখ্যা কয়েক রকম, তবে সেগুলো একটি আরেকটির প্রতিদ্বন্দ্বী নয়, পাশাপাশি চলে। তাবারী একে পড়েন তাযকীরুম মিনাল্লাহ, আল্লাহর পক্ষ থেকে মনে করিয়ে দেওয়া। তিনি কাজটির ক্রিয়াবাচক বিশেষ্যই বেছে নেন, অর্থাৎ এটা আল্লাহ নিজে তাঁর শ্রোতাদের জন্য করছেন। বাগাভী বলেন মাওইযা, নসীহত। মুয়াসসার ও সা'দী দুজনেই বলেন উপদেশটা কীসের জন্য: এ দিয়ে তারা মনে করে নেয় কী তাদের উপকারে আসে, দ্বীনের কল্যাণে আর দুনিয়ার কল্যাণে। তাযকীর, যিকর, ইয়াতাযাক্কারূন, এ সবই একই ধাতু থেকে আসা।"
          },
          {
            "en": "Their gloss deserves a slow reading. It does not confine the reminder to the next life. It names the interests of religion and of this world together, and as-Sa'di adds kull: everything that benefits them. A reader who keeps the Qur'an for the prayer and runs the rest of life by other lights has narrowed what these two commentators say it covers. If that is so, the reminder has something to say about how a person earns, speaks at home and decides in private, since benefit and harm are found there too.",
            "bn": "তাঁদের এই ব্যাখ্যা ধীরে পড়ার মতো। উপদেশকে তাঁরা শুধু আখিরাতের মধ্যে আটকে রাখেননি। দ্বীনের কল্যাণ আর দুনিয়ার কল্যাণ, দুটোর কথাই একসঙ্গে বলেছেন। সা'দী আরও যোগ করেছেন কুল্ল শব্দটি: যা কিছু তাদের উপকারে আসে, তার সবই। কেউ যদি কুরআনকে নামাজের জন্য রেখে দেন আর জীবনের বাকিটা চালান অন্য কোনো আলোয়, তবে এই দুই তাফসীরকার কুরআনের যে পরিসরের কথা বলেছেন, তিনি তা ছোট করে ফেলেছেন। তা-ই যদি হয়, তবে মানুষ কীভাবে রোজগার করে, ঘরে কীভাবে কথা বলে, একা কী সিদ্ধান্ত নেয়, এসব নিয়েও উপদেশের কিছু বলার আছে। কারণ উপকার আর ক্ষতি সেখানেও ঘটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reminded in Order to Rescue",
          "bn": "উদ্ধারের জন্যই মনে করানো"
        },
        "p": [
          {
            "en": "At-Tabari ends his short comment with a clause the others do not have. Dhakkarahum rabbuhum iradata stinqadhi man amana bihi minhum mina l-halaka: their Lord reminded them, wanting to rescue from ruin those of them who believe in it. The reminding is addressed to all, the jinn and men, but the rescue he names reaches a narrower circle: those of them who believe. In his reading the reminder is given with a purpose, and the purpose is rescue. Halaka is ruin, and istinqadh is pulling someone clear of it.",
            "bn": "তাবারী তাঁর ছোট্ট ব্যাখ্যা শেষ করেন এমন একটি বাক্যাংশ দিয়ে, যা অন্যদের লেখায় নেই। যাক্কারাহুম রাব্বুহুম ইরাদাতাসতিনকাযি মান আমানা বিহী মিনহুম মিনাল হালাকা। অর্থাৎ তাদের রব তাদের মনে করিয়ে দিয়েছেন, এই চেয়ে যে তাদের মধ্যে যারা এতে ঈমান আনবে, তাদের তিনি ধ্বংস থেকে উদ্ধার করবেন। মনে করিয়ে দেওয়া হয়েছে সবাইকে, জিন ও মানুষ সকলকে। কিন্তু তাবারী যে উদ্ধারের কথা বলেন, তা পৌঁছায় ছোট একটি গণ্ডিতে: তাদের মধ্যে যারা ঈমান আনে। তাঁর ব্যাখ্যায় উপদেশের পেছনে একটা উদ্দেশ্য আছে, আর সেই উদ্দেশ্য হলো উদ্ধার। হালাকা মানে ধ্বংস, আর ইসতিনকায মানে সেখান থেকে টেনে বের করে আনা।"
          },
          {
            "en": "As-Sa'di describes the same reminder by its two outcomes. For those who act on it, it becomes sharaf wa-rif'a, honour and rising; and it is iqamat hujja, the establishing of a proof, against the obstinate. Set beside at-Tabari's clause, the picture holds together: the reminder is offered to everyone, and what it becomes depends on the hearer. For whoever believes and acts, it is rescue and honour. For whoever hears it and refuses, the same words remain as the proof that they were told.",
            "bn": "সা'দী একই উপদেশকে দেখেন তার দুই পরিণতি দিয়ে। যারা এর ওপর আমল করে, তাদের জন্য এটি হয়ে ওঠে শারাফ ওয়া রিফআ, সম্মান ও উচ্চতা। আর যারা গোঁ ধরে অস্বীকার করে, তাদের বিরুদ্ধে এটি ইকামাতু হুজ্জা, প্রমাণ দাঁড় করানো। তাবারীর বাক্যাংশের পাশে রাখলে ছবিটা মিলে যায়। উপদেশ সবার সামনেই রাখা হয়েছে, কিন্তু তা কী হয়ে দাঁড়াবে, সেটা নির্ভর করে শ্রোতার ওপর। যে ঈমান আনে ও আমল করে, তার জন্য এ উদ্ধার আর সম্মান। আর যে শুনেও ফিরিয়ে দেয়, তার বেলায় এই একই কথাগুলো সাক্ষী হয়ে থাকে যে তাকে জানানো হয়েছিল।"
          },
          {
            "en": "At-Tabari names the first hearers plainly: the polytheists of the Prophet's own people. That describes who stood before him in Makka when these words were said. It names an audience in history, and it licenses nothing against any living person or community. Those same hearers were offered the reminder as a rescue, and the commentators read lil-'alamin as reaching far beyond them. The verse places no reader outside the offer, and it gives no reader the right to place someone else there.",
            "bn": "তাবারী প্রথম শ্রোতাদের পরিষ্কার নাম দেন: নবী ﷺ-এর নিজের কওমের মুশরিকরা। এ কথা শুধু জানায়, এ বাণী যখন উচ্চারিত হয়, তখন মক্কায় তাঁর সামনে কারা ছিল। এটি ইতিহাসের একটি শ্রোতাদলের বর্ণনা। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ওই শ্রোতাদের সামনেও উপদেশটা রাখা হয়েছিল উদ্ধারের প্রস্তাব হিসেবে। আর তাফসীরকারেরা লিল আলামীন পড়েছেন তাদের ছাড়িয়ে বহু দূর পর্যন্ত। আয়াতটি কোনো পাঠককে এই প্রস্তাবের বাইরে রাখে না, আর অন্য কাউকে বাইরে ঠেলে দেওয়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Jinn and Men, or All Creation",
          "bn": "জিন ও মানুষ, নাকি গোটা সৃষ্টি"
        },
        "p": [
          {
            "en": "Lil-'alamin, for the worlds, is the second word the commentators stop at. Ibn Kathir explains it as all the mukallafin, those held accountable, among men and jinn, and says this was the view of Ibn 'Abbas (RA). He then gives the report through Ibn Abi Hatim: from his father, from Abu Ghassan Malik ibn Isma'il, from Qays, from 'Ata' ibn as-Sa'ib, from Sa'id ibn Jubayr, from Ibn 'Abbas, who said of lil-'alamin: al-jinn wa-l-ins, the jinn and mankind. Ibn Kathir gives no grading for this chain.",
            "bn": "লিল আলামীন, বিশ্বজগতের জন্য, এ শব্দেও তাফসীরকারেরা থেমেছেন। ইবন কাসীর এর ব্যাখ্যা দেন: মানুষ ও জিনের মধ্যে সমস্ত মুকাল্লাফ, অর্থাৎ যাদের কাছে হিসাব নেওয়া হবে। তিনি বলেন, এটি ইবন আব্বাস (রাঃ)-এর মত। তারপর ইবন আবী হাতিমের সূত্রে বর্ণনাটি আনেন: তাঁর পিতা থেকে, আবু গাসসান মালিক ইবন ইসমাঈল থেকে, কায়স থেকে, আতা ইবনুস সায়িব থেকে, সাঈদ ইবন জুবাইর থেকে, ইবন আব্বাস থেকে। লিল আলামীন সম্পর্কে ইবন আব্বাস বলেছেন: আল জিন্নু ওয়াল ইনস, জিন ও মানুষ। এই সনদের কোনো মান ইবন কাসীর উল্লেখ করেননি।"
          },
          {
            "en": "At-Tabari, al-Qurtubi and the Muyassar read the word the same way: of the jinn and men. Al-Baghawi words it differently: lil-khalqi ajma'in, for all of creation. Ibn Kathir's term mukallafin ties the reminder to accountability; al-Baghawi's phrase ties it to creation as a whole. Both readings are recorded here as the commentators give them, without a choice between them, and nothing is added to either list that the texts do not name. Beyond Ibn 'Abbas's word, no fetched source attaches a hadith to 38:87.",
            "bn": "তাবারী, কুরতুবী ও মুয়াসসার শব্দটি একইভাবে পড়েন: জিন ও মানুষের জন্য। বাগাভীর ভাষা আলাদা: লিল খালকি আজমাঈন, সমগ্র সৃষ্টির জন্য। ইবন কাসীরের মুকাল্লাফ শব্দ উপদেশকে জুড়ে দেয় জবাবদিহির সঙ্গে। আর বাগাভীর কথা একে জুড়ে দেয় পুরো সৃষ্টির সঙ্গে। দুটি পাঠই এখানে রাখা হলো তাফসীরকারেরা যেভাবে দিয়েছেন সেভাবে, কোনোটিকে বেছে না নিয়ে। দুই তালিকার কোনোটিতেই এমন কিছু যোগ করা হয়নি, যা মূল লেখায় নেই। ইবন আব্বাস (রাঃ)-এর এই কথার বাইরে, যেসব উৎস দেখা হয়েছে তার কোনোটিই ৩৮:৮৭ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond the First Listeners",
          "bn": "প্রথম শ্রোতাদের ছাড়িয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir says this verse is like two others. The first is 6:19, where the Prophet ﷺ is told to say that this Qur'an was revealed to him that I may warn you thereby and whomever it reaches. The second is 11:17: whoever of the factions disbelieves in it, the Fire is his promised destination. Both have their own articles in this module, and the detail belongs there. Who falls under the warning of 11:17 is Allah's judgment, and this verse hands that judgment to no reader.",
            "bn": "ইবন কাসীর বলেন, এ আয়াত আরও দুটি আয়াতের মতো। প্রথমটি ৬:১৯, যেখানে নবী ﷺ-কে বলতে বলা হয়েছে, এ কুরআন আমার কাছে ওহী করা হয়েছে, যাতে এর মাধ্যমে আমি তোমাদের সতর্ক করি, আর যার কাছে এটি পৌঁছাবে তাকেও। দ্বিতীয়টি ১১:১৭: দলগুলোর মধ্যে যে এটি অস্বীকার করবে, জাহান্নামই তার প্রতিশ্রুত ঠিকানা। দুটি আয়াত নিয়েই এ মডিউলে আলাদা লেখা আছে, বিস্তারিত সেখানে। ১১:১৭ আয়াতের সতর্কবাণীর আওতায় কে পড়বে, সে ফয়সালা আল্লাহর। এ আয়াত সেই ফয়সালা কোনো পাঠকের হাতে তুলে দেয় না।"
          },
          {
            "en": "Read beside lil-'alamin, the two verses speak of reach. The words were first said to the Prophet's own people in a single city, yet if the Qur'an is a reminder for the worlds, it was also said for whoever it would reach later, in any land and in any language. The copy a person holds today is the same reminder that was recited in Makka, with nothing taken from its claim. Distance in time from the first audience does not turn anyone into a bystander.",
            "bn": "লিল আলামীনের পাশে রাখলে এই দুই আয়াত পৌঁছে যাওয়ার কথাই বলে। কথাগুলো প্রথম বলা হয়েছিল একটি শহরে, নবী ﷺ-এর নিজের কওমকে। কিন্তু কুরআন যদি বিশ্বজগতের জন্য উপদেশ হয়, তবে তা বলা হয়েছে পরে যার কাছেই পৌঁছাবে তার জন্যও, যে দেশে আর যে ভাষাতেই হোক। আজ কারও হাতে যে কুরআন, তা মক্কায় তিলাওয়াত হওয়া সেই একই উপদেশ, এর দাবি থেকে কিছুই কমেনি। প্রথম শ্রোতাদের থেকে সময়ের দূরত্ব কাউকে নিছক দর্শক বানিয়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Its Oath to Its Close",
          "bn": "কসম দিয়ে শুরু, উপদেশে শেষ"
        },
        "p": [
          {
            "en": "As-Sa'di steps back from the verse to the whole surah. This great surah, he writes, holds the wise reminder and the great news; it sets out proofs against whoever denied the Qur'an, opposed it and denied him who brought it; and it tells of Allah's sincere servants and of the recompense of the God-fearing and the transgressors. For this reason, he says, Allah swore at its beginning that the Qur'an is dhu dh-dhikr, possessed of the reminder, and described it at its end as dhikr lil-'alamin.",
            "bn": "সা'দী এ আয়াত থেকে একটু সরে গিয়ে পুরো সূরার দিকে তাকান। তিনি লেখেন, এই মহান সূরায় আছে প্রজ্ঞাময় উপদেশ আর মহা সংবাদ। যারা কুরআনকে মিথ্যা বলেছে, এর বিরোধিতা করেছে আর এর বাহককে মিথ্যাবাদী বলেছে, তাদের বিরুদ্ধে এতে আছে প্রমাণ ও দলীল। আছে আল্লাহর একনিষ্ঠ বান্দাদের খবর, মুত্তাকীদের প্রতিদান আর সীমালঙ্ঘনকারীদের পরিণতির কথা। এ কারণেই, তাঁর ভাষায়, আল্লাহ সূরার শুরুতে কসম করেছেন যে কুরআন যুয যিকর, উপদেশে ভরা। আর শেষে একে বলেছেন যিকরুল লিল আলামীন।"
          },
          {
            "en": "Between the two ends, he adds, the reminding is frequent, and he quotes four phrases without giving their places. Three are Sad's own: wa-dhkur 'abdana, and remember Our servant, at 38:17 for Dawud (AS) and at 38:41 for Ayyub (AS); wa-dhkur 'ibadana, and remember Our servants, at 38:45; and hadha dhikr, this is a reminder, at 38:49. The fourth, rahmatan min 'indina wa-dhikra, is the wording of 21:84 in Surah al-Anbiya'. Sad's own phrase about Ayyub (AS), at 38:43, is rahmatan minna wa-dhikra li-uli l-albab: a mercy from Us and a reminder for those of understanding.",
            "bn": "তিনি আরও বলেন, এই দুই প্রান্তের মাঝে উপদেশের কথা এসেছে বারবার। উদাহরণ হিসেবে চারটি বাক্যাংশ তিনি উদ্ধৃত করেন, তবে কোনোটির আয়াত নম্বর দেননি। তিনটি সূরা সাদেরই: ওয়াযকুর আবদানা, আমার বান্দাকে স্মরণ করো, যা দাঊদ (আঃ)-এর বেলায় ৩৮:১৭ আয়াতে আর আইয়ুব (আঃ)-এর বেলায় ৩৮:৪১ আয়াতে এসেছে। ওয়াযকুর ইবাদানা, আমার বান্দাদের স্মরণ করো, ৩৮:৪৫ আয়াতে। আর হাযা যিকর, এ এক উপদেশ, ৩৮:৪৯ আয়াতে। চতুর্থটি, রাহমাতাম মিন ইনদিনা ওয়া যিকরা, আসলে সূরা আম্বিয়ার ২১:৮৪ আয়াতের শব্দ। আইয়ুব (আঃ) প্রসঙ্গে সূরা সাদের নিজের শব্দ ৩৮:৪৩ আয়াতে: রাহমাতাম মিন্না ওয়া যিকরা লি উলিল আলবাব, আমার পক্ষ থেকে রহমত আর বোধসম্পন্ন লোকদের জন্য উপদেশ।"
          },
          {
            "en": "The surah's own text carries the thread further than his list. In 38:8 the deniers ask whether the dhikr has been sent down to him, of all of them, and the verse answers that they are in doubt about My dhikr. In 38:29 the Book is sent down so that people reflect on its verses and those of understanding take heed. As-Sa'di does not cite these two; they are noted here from the text itself. The dispute over dhi dh-dhikr in the first verse is set out in this module's 38:1 article and is not repeated here.",
            "bn": "সূরার নিজের পাঠ এ সুতোকে তাঁর তালিকার চেয়েও দূরে নিয়ে যায়। ৩৮:৮ আয়াতে অস্বীকারকারীরা প্রশ্ন তোলে, আমাদের সবাইকে বাদ দিয়ে তার ওপরই কি যিকর নাযিল হলো? আর আয়াতই জবাব দেয়, আসলে তারা আমার যিকর নিয়েই সন্দেহে আছে। ৩৮:২৯ আয়াতে কিতাব নাযিল হয় যাতে মানুষ এর আয়াত নিয়ে চিন্তা করে, আর বোধসম্পন্ন লোকেরা উপদেশ নেয়। সা'দী এই দুটি আয়াত উল্লেখ করেননি। এখানে এগুলো আনা হয়েছে সরাসরি আয়াতের পাঠ থেকে। প্রথম আয়াতের যিয যিকর নিয়ে মতভেদ এ মডিউলের ৩৮:১ আয়াতের লেখায় বিস্তারিত আছে, এখানে আর তা বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways of Forgetting",
          "bn": "গাফিলতির ভুল, ছেড়ে দেওয়ার ভুল"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment with a prayer of his own: Allahumma 'allimna minhu ma jahilna, wa-dhakkirna minhu ma nasina, nisyana ghafla wa-nisyana tark. O Allah, teach us from it what we do not know, and remind us from it of what we have forgotten, the forgetting of heedlessness and the forgetting of leaving off. The prayer asks the same Book for two gifts: knowledge where there was ignorance, and reminding where there was forgetting. It suits a verse that has just called the Book a reminder.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন নিজের একটি দোয়া দিয়ে: আল্লাহুম্মা আল্লিমনা মিনহু মা জাহিলনা, ওয়া যাক্কিরনা মিনহু মা নাসীনা, নিসইয়ানা গাফলাতিন ওয়া নিসইয়ানা তারক। হে আল্লাহ, এ থেকে আমাদের শেখান যা আমরা জানি না, আর এ থেকে মনে করিয়ে দিন যা আমরা ভুলে গেছি, গাফিলতির ভুল আর ছেড়ে দেওয়ার ভুল। একই কিতাবের কাছে এ দোয়া দুটি জিনিস চায়: যেখানে অজ্ঞতা, সেখানে জ্ঞান, আর যেখানে ভুলে যাওয়া, সেখানে মনে করিয়ে দেওয়া। যে আয়াত এইমাত্র কিতাবকে উপদেশ বলল, তার শেষে এ দোয়া ঠিক মানিয়ে যায়।"
          },
          {
            "en": "The two kinds of forgetting he names are worth holding apart. Nisyan ghafla, as the words suggest, is the forgetting of a mind that has drifted: the reminder is simply absent from it. Nisyan tark is the forgetting of leaving a thing off, where the knowledge may still be there but is no longer acted on. The second is harder to notice, because it can feel like knowing. A reader can recite a verse fluently and still have forgotten it in this second sense, and the prayer asks to be reminded of both.",
            "bn": "তিনি যে দুই রকম ভুলে যাওয়ার কথা বলেছেন, সে দুটিকে আলাদা করে দেখা দরকার। নিসইয়ানু গাফলা, শব্দ থেকেই বোঝা যায়, অন্যমনস্ক মনের ভুল। উপদেশটা তখন মনে থাকেই না। নিসইয়ানু তারক হলো কোনো কিছু ছেড়ে দেওয়ার ভুল। জ্ঞানটা হয়তো তখনও আছে, কিন্তু সে অনুযায়ী আর আমল হয় না। দ্বিতীয়টা ধরা কঠিন, কারণ একে জানার মতোই মনে হয়। কেউ একটি আয়াত অনায়াসে তিলাওয়াত করতে পারেন, অথচ এই দ্বিতীয় অর্থে তা ভুলে বসে আছেন। দোয়াটি দুই রকম ভুল থেকেই মনে করিয়ে দেওয়ার প্রার্থনা।"
          },
          {
            "en": "The next verse, 38:88, closes the surah: and you will surely know its news after a while. After death, said Qatada; on the Day of Resurrection, said 'Ikrima; and Ibn Kathir sees no contradiction, since whoever dies comes under the rulings of that Day. Until then the reminder asks nothing for itself, for 38:86 has already said there is no wage. What it asks is to be heard as a reminder and acted on, the condition on which at-Tabari's rescue and as-Sa'di's honour both rest.",
            "bn": "পরের আয়াত, ৩৮:৮৮, সূরাটি শেষ করে: কিছুকাল পরেই এর সংবাদ তোমরা অবশ্যই জানতে পারবে। কাতাদা বলেছেন, মৃত্যুর পরে। ইকরিমা বলেছেন, কিয়ামতের দিন। আর ইবন কাসীর এতে কোনো বিরোধ দেখেন না, কারণ যে মারা যায়, সে সেই দিনের বিধানের আওতায় চলে আসে। ততক্ষণ উপদেশ নিজের জন্য কিছু চায় না। ৩৮:৮৬ আয়াত আগেই বলে দিয়েছে, কোনো পারিশ্রমিক নেই। সে শুধু চায়, তাকে উপদেশ হিসেবে শোনা হোক আর তার ওপর আমল হোক। তাবারীর বলা উদ্ধার আর সা'দীর বলা সম্মান, দুটোই এই শর্তের ওপর দাঁড়িয়ে।"
          }
        ]
      }
    ]
  }
});
