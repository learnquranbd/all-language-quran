/**
 * Tadabbur long-form articles — surah 100.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "100:2": {
    "sections": [
      {
        "h": {
          "en": "The Second Oath of the Run",
          "bn": "ছুটে চলার দ্বিতীয় শপথ"
        },
        "p": [
          {
            "en": "Fa-l-muriyati qadha: then by those that strike out fire, striking. In Arabic it is two words, and it stands between 100:1, the oath by al-'adiyat dabha, the runners that pant, and 100:3, the oath by those that raid at dawn. The particle fa ties it to what came before, so the striking follows the running. Ibn Kathir, in the English abridgement, places the answer to the whole chain of oaths at 100:6, man is ungrateful to his Lord, which he calls the subject of what is sworn about.",
            "bn": "ফাল মূরিয়াতি কাদহা: অতঃপর শপথ তাদের, যারা আঘাত করে আগুন ঠিকরে বের করে। আরবিতে আয়াতটি মাত্র দুই শব্দের। এর আগে ১০০:১, আল-আদিয়াতি দাবহা: হাঁপাতে হাঁপাতে যারা ছোটে, তাদের শপথ। পরে ১০০:৩, ভোরবেলা যারা হামলা চালায়, তাদের শপথ। শুরুর ফা অব্যয়টি আয়াতটিকে আগের কথার সঙ্গে জুড়ে দেয়, তাই দৌড়ের পরেই আসে আঘাত। ইংরেজি সংক্ষেপে ইবন কাসীর শপথের পুরো ধারার জবাব ধরেন ১০০:৬ আয়াতকে: মানুষ তার রবের প্রতি বড়ই অকৃতজ্ঞ। তাঁর ভাষায়, এটিই সেই কথা, যার ওপর শপথ করা হয়েছে।"
          },
          {
            "en": "The shortest commentaries give the plain picture. The Muyassar: horses from the hardness of whose hooves fire is struck, because of how hard they run. As-Sa'di: al-muriyat are those that strike with their hooves the stones they tread on, and qadha means that fire is struck out from the hardness of their hooves and their strength when they run. Kanud in 100:6 has its own article in this module; this article stays with the spark.",
            "bn": "সবচেয়ে সংক্ষিপ্ত তাফসীরগুলো সাদামাটা ছবিটাই দেয়। মুয়াসসার বলে: সেই ঘোড়াগুলো, প্রচণ্ড বেগে ছোটার কারণে যাদের শক্ত খুর থেকে আগুন ঠিকরে বের হয়। সা'দী বলেন: আল-মূরিয়াত হলো তারা, যারা চলার পথে পাথরে খুর দিয়ে আঘাত করে। আর কাদহা মানে, ছোটার সময় খুরের কাঠিন্য আর শক্তির জোরে আগুন ঠিকরে ওঠে। ১০০:৬ আয়াতের কানূদ শব্দ নিয়ে এই মডিউলে আলাদা প্রবন্ধ আছে। এ প্রবন্ধ থাকবে স্ফুলিঙ্গটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Qadh Draws Out",
          "bn": "কাদহ যা টেনে বের করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with the root. The origin of qadh, he says, is istikhraj, drawing something out. Hence qadahtu al-'ayn, said when bad fluid is drawn from an eye, iqtadahtu bi-z-zand for striking fire with the fire-steel, and iqtadahtu al-maraq for ladling out broth. The miqdahah is the tool with which fire is struck, and al-qaddahah is the stone that gives off fire. The verb behind al-muriyat is wara: wara az-zand is said when the fire-steel's fire comes out.",
            "bn": "কুরতুবী শুরু করেন ধাতু থেকে। তাঁর মতে কাদহ শব্দের মূল অর্থ ইসতিখরাজ, অর্থাৎ ভেতর থেকে কিছু টেনে বের করা। তাই চোখ থেকে নষ্ট পানি বের করাকে বলা হয় কাদাহতুল আইন। চকমকি ঠুকে আগুন জ্বালানোকে বলা হয় ইকতাদাহতু বিয যান্দ। হাঁড়ি থেকে ঝোল তুলে নেওয়াকেও বলা হয় ইকতাদাহতুল মারাক। মিকদাহা সেই যন্ত্র, যা দিয়ে আগুন ঠোকা হয়। আর কাদ্দাহা সেই পাথর, যা থেকে আগুন বের হয়। মূরিয়াত শব্দের পেছনের ক্রিয়া ওয়ারা। চকমকি থেকে আগুন বেরিয়ে এলে বলা হয় ওয়ারায যান্দ।"
          },
          {
            "en": "He adds that qadhan takes its accusative from whatever gives dabhan its accusative in the verse before, so the two oaths are cut to one pattern, and that he has dealt with the word already in Surat al-Waqi'ah. At-Tabari's own summary pairs the same two words: Allah swore by al-muriyat that strike out fires, qadhan, by striking. The verse names an action and leaves its doer unnamed; who does the striking is the point on which the commentators part ways.",
            "bn": "কুরতুবী আরও বলেন, আগের আয়াতের দাবহান শব্দ যে কারণে নসব পেয়েছে, কাদহান শব্দও সে কারণেই নসব পেয়েছে। ফলে দুই শপথ একই ছাঁচে গড়া। শব্দটি নিয়ে তিনি আগেই সূরা আল-ওয়াকিআয় আলোচনা করেছেন বলেও জানান। তাবারীর নিজের সারকথাতেও এই দুই শব্দ জোড়া বেঁধে আসে: আল্লাহ শপথ করেছেন সেই মূরিয়াতের, যারা ঠুকে ঠুকে আগুন বের করে। আয়াত কাজটির নাম বলে, কিন্তু কে কাজটি করে তা বলে না। আঘাতটা কে করছে, ঠিক এখানেই তাফসীরকারদের পথ আলাদা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hooves Against the Rock",
          "bn": "পাথরের গায়ে খুরের আঘাত"
        },
        "p": [
          {
            "en": "The first reading at-Tabari records is that these are horses striking fire with their hooves. 'Ikrimah, asked about the verse, answered: they kindled and they struck. Qatadah said: they are the horses, and al-Kalbi added that they strike with their hooves until fire comes out of them. 'Ata' said they kindled fire with their hooves, and ad-Dahhak that they make the stones give fire with their hooves. Al-Baghawi lists 'Ikrimah, 'Ata', ad-Dahhak, Muqatil and al-Kalbi for it, adding: when they travel over stones.",
            "bn": "তাবারী প্রথম যে ব্যাখ্যা উল্লেখ করেন, তা হলো এরা ঘোড়া, যারা খুর দিয়ে আগুন ঠোকে। ইকরিমাকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: তারা আগুন জ্বালাল, তারা ঠুকল। কাতাদা বলেন: এরা ঘোড়া। কালবী যোগ করেন: খুর দিয়ে এমনভাবে ঠোকে যে তা থেকে আগুন বের হয়। আতা বলেন, তারা খুর দিয়ে আগুন জ্বালায়। দাহহাক বলেন, তারা খুর দিয়ে পাথর থেকে আগুন বের করে। বাগাভী এ মতের পক্ষে ইকরিমা, আতা, দাহহাক, মুকাতিল ও কালবীর নাম নেন, সঙ্গে জুড়ে দেন: যখন তারা পাথুরে পথে চলে।"
          },
          {
            "en": "Ibn Kathir's Arabic text describes the clash of their hooves, literally their shoes, against rock, so that fire is struck from it, and notes that most of those he had named said: with their hooves. His English abridgement says the striking of their hooves on the rocks causes sparks of fire to fly from them. Al-Qurtubi gives the horse reading from 'Ikrimah, 'Ata' and ad-Dahhak as well, naming the front of the hoof, and says it is also narrated from Ibn 'Abbas.",
            "bn": "ইবন কাসীরের আরবি পাঠে আছে, পাথরের গায়ে তাদের খুর ঠোকার কথা। খুর বোঝাতে সেখানে যে শব্দ, তার আক্ষরিক অর্থ জুতা। সেই ঠোকাঠুকিতে পাথর থেকে আগুন বের হয়। তিনি এ-ও জানান, আগে যাঁদের নাম তিনি নিয়েছেন, তাঁদের বেশির ভাগ বলেছেন: খুর দিয়ে। তাঁর ইংরেজি সংক্ষেপে আছে, পাথরে খুরের আঘাতে আগুনের স্ফুলিঙ্গ ছিটকে ওঠে। কুরতুবীও ইকরিমা, আতা ও দাহহাকের সূত্রে ঘোড়ার ব্যাখ্যাটি দেন, আর খুরের সামনের অংশের কথা বলেন। তিনি জানান, ইবন আব্বাস (রাঃ) থেকেও এটি বর্ণিত।"
          },
          {
            "en": "Al-Qurtubi keeps a further detail from Muqatil: the Arabs called that fire nar Abi Hubahib. Abu Hubahib, he reports, was an old man of Mudar in the Jahiliyyah, among the stingiest of people. He lit no fire for bread or anything else until eyes were asleep, then lit a small flame that flared and died down, and if anyone woke he put it out, unwilling that anyone should benefit from it. The Arabs likened the hoof-spark to his fire, al-Qurtubi says, because no benefit is had from it.",
            "bn": "কুরতুবী মুকাতিলের কাছ থেকে আরেকটি খুঁটিনাটি তুলে রাখেন। আরবরা ওই আগুনকে বলত নারু আবী হুবাহিব। তাঁর বর্ণনায় আবু হুবাহিব ছিল জাহিলি যুগে মুদার গোত্রের এক বুড়ো, মানুষের মধ্যে সবচেয়ে কৃপণদের একজন। রুটি সেঁকা বা অন্য কোনো কাজে সে আগুন জ্বালাত না, যতক্ষণ না সবার চোখে ঘুম নামত। তারপর ছোট্ট একটা শিখা জ্বালাত, যা একবার জ্বলে উঠে আবার নিভে আসত। কেউ জেগে উঠলে সে তা নিভিয়ে দিত, পাছে অন্য কেউ এর উপকার পায়। কুরতুবী বলেন, খুরের স্ফুলিঙ্গকে আরবরা তার আগুনের সঙ্গে তুলনা করত, কারণ তা থেকে কোনো উপকার মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Horses or Camels of Hajj",
          "bn": "ঘোড়া, নাকি হজের উট"
        },
        "p": [
          {
            "en": "Whether 100:2 belongs to the same runners as 100:1 depends on who those runners are, and on that the early authorities divided. At-Tabari, on 100:1, reports the horse reading from Ibn 'Abbas, Mujahid, 'Ikrimah, 'Ata', Qatadah and ad-Dahhak, and the camel reading from 'Abdullah, that is Ibn Mas'ud, through Ibrahim, from Ibrahim himself, and from 'Ubayd ibn 'Umayr. Al-Qurtubi gives horses from Ibn 'Abbas, Anas, al-Hasan and Mujahid, and camels from 'Ali, with whom, he says, Ibn Mas'ud, 'Ubayd ibn 'Umayr, Muhammad ibn Ka'b and as-Suddi agreed.",
            "bn": "১০০:২ আয়াত কি ১০০:১ আয়াতের সেই একই ছুটন্তদের কথা বলছে? উত্তর নির্ভর করে ছুটন্তরা কারা তার ওপর, আর এ প্রশ্নে পূর্বসূরিরা দুই ভাগ হয়েছিলেন। তাবারী ১০০:১ আয়াতের আলোচনায় ঘোড়ার মত বর্ণনা করেন ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, আতা, কাতাদা ও দাহহাক থেকে। উটের মত বর্ণনা করেন ইবরাহীমের সূত্রে আবদুল্লাহ, অর্থাৎ ইবন মাসউদ (রাঃ) থেকে, ইবরাহীমের নিজের কথা থেকে এবং উবায়দ ইবন উমায়র থেকে। কুরতুবী ঘোড়ার মত দেন ইবন আব্বাস (রাঃ), আনাস (রাঃ), হাসান ও মুজাহিদ থেকে। উটের মত দেন আলী (রাঃ) থেকে, আর বলেন, ইবন মাসউদ (রাঃ), উবায়দ ইবন উমায়র, মুহাম্মাদ ইবন কা'ব ও সুদ্দী তাঁর সঙ্গে একমত।"
          },
          {
            "en": "On this verse the camel reading has its own picture. At-Tabari reports from 'Abdullah: when the camels scatter the pebbles with the pads of their feet, the pebbles strike one another and fire comes out of them. Al-Qurtubi gives Ibn Mas'ud's words as: the camels tread on the pebbles and fire comes out of them. Al-Qurtubi also reports, through Ibn Abi Najih from Mujahid, that Ibn 'Abbas said of the opening oaths: it is in fighting, and it is in Hajj. At-Tabari, on 100:1, gives that route with the first clause from Ibn 'Abbas and the second from Ibn Mas'ud.",
            "bn": "এই আয়াতে উটের ব্যাখ্যার নিজস্ব একটা ছবি আছে। তাবারী আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেন: উট যখন পায়ের তলা দিয়ে নুড়িপাথর ছিটিয়ে দেয়, তখন নুড়িগুলো একটা আরেকটার গায়ে লাগে আর তা থেকে আগুন বের হয়। কুরতুবীর বর্ণনায় ইবন মাসউদ (রাঃ)-এর কথা এমন: উট নুড়ি মাড়িয়ে যায়, আর তা থেকে আগুন বের হয়। কুরতুবী ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে আরও বর্ণনা করেন, প্রথম শপথগুলো সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন: এটা যুদ্ধের ব্যাপারে, আবার হজের ব্যাপারেও। তাবারী ১০০:১ আয়াতে একই সূত্রে কথাটি দুই ভাগে দেন: প্রথম অংশ ইবন আব্বাস (রাঃ)-এর, দ্বিতীয় অংশ ইবন মাসউদ (রাঃ)-এর।"
          },
          {
            "en": "At-Tabari judges the horse reading the sounder of the two on 100:1, because camels do not pant, dabh, and only horses do, and Allah described these runners as running with dabh. He also records from 'Ali, through Abu Salih, a distinction: dabh in horses is their snorting, and in camels it is breath. Ibn Kathir, on 100:1, likewise puts Ibrahim and 'Ubayd ibn 'Umayr with 'Ali, Mujahid and the others named above with Ibn 'Abbas, and notes that Ibn Jarir chose the latter.",
            "bn": "১০০:১ আয়াতে তাবারী ঘোড়ার ব্যাখ্যাকেই দুইয়ের মধ্যে বেশি সঠিক ধরেন। তাঁর যুক্তি, উট দাবহ করে না, অর্থাৎ ছুটতে গিয়ে ওভাবে হাঁপায় না। দাবহ করে ঘোড়া, আর আল্লাহ এই ছুটন্তদের বর্ণনা দিয়েছেন দাবহ সহকারে ছোটা বলে। আবু সালিহের সূত্রে তিনি আলী (রাঃ)-এর একটি পার্থক্যও উল্লেখ করেন: ঘোড়ার দাবহ হলো তার নাক ঝাড়ার মতো শব্দ, আর উটের দাবহ হলো শ্বাস। ইবন কাসীরও ১০০:১ আয়াতে ইবরাহীম ও উবায়দ ইবন উমায়রকে রাখেন আলী (রাঃ)-এর পক্ষে, আর মুজাহিদসহ ওপরে উল্লিখিত অন্যদের রাখেন ইবন আব্বাস (রাঃ)-এর পক্ষে। তিনি জানান, ইবন জারীর বেছে নিয়েছেন শেষোক্ত মত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Beside Zamzam",
          "bn": "যমযমের পাশে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The fullest form of the dispute is a report at-Tabari gives through Yunus, from Ibn Wahb, from Abu Sakhr, from Abu Mu'awiyah al-Bajali, from Sa'id ibn Jubayr, from Ibn 'Abbas. Ibn 'Abbas said he was sitting in the Hijr when a man asked him about al-'adiyat dabha. He answered: the horses when they raid in the path of Allah, then shelter for the night, prepare their food and kindle their fires. The man left him and went to 'Ali, who was under the watering place of Zamzam, and asked him.",
            "bn": "বিবাদটির সবচেয়ে পূর্ণাঙ্গ রূপ পাওয়া যায় তাবারীর একটি বর্ণনায়। সূত্রটি এমন: ইউনুস, ইবন ওয়াহব থেকে, তিনি আবু সাখর থেকে, তিনি আবু মুআবিয়া আল-বাজালী থেকে, তিনি সাঈদ ইবন জুবায়র থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। ইবন আব্বাস (রাঃ) বলেন, তিনি হিজরে বসে ছিলেন, এমন সময় এক লোক এসে আল-আদিয়াতি দাবহা সম্পর্কে জানতে চাইল। তিনি বললেন: সেই ঘোড়াগুলো, যারা আল্লাহর পথে অভিযানে বের হয়, তারপর রাতে আশ্রয় নেয়, লোকেরা খাবার রান্না করে আর আগুন জ্বালায়। লোকটি তাঁর কাছ থেকে উঠে আলী (রাঃ)-এর কাছে গেল। তিনি তখন যমযমের পানি পান করানোর জায়গার নিচে ছিলেন। লোকটি তাঁকেও একই প্রশ্ন করল।"
          },
          {
            "en": "'Ali asked whether he had put the question to anyone before him, and on hearing Ibn 'Abbas's answer sent for him. Standing over him, 'Ali said, in at-Tabari's wording: you give people rulings on what you have no knowledge of. By Allah, the first expedition in Islam was Badr, and we had only two horses with us, a horse for az-Zubayr and a horse for al-Miqdad, so how could it be al-'adiyat dabha? Al-'adiyat dabha are only from 'Arafah to Muzdalifah to Mina. Ibn 'Abbas said: so I withdrew my view and returned to what 'Ali had said.",
            "bn": "আলী (রাঃ) জিজ্ঞেস করলেন, তাঁর আগে আর কাউকে সে প্রশ্নটা করেছে কি না। ইবন আব্বাস (রাঃ)-এর উত্তর শুনে তিনি তাঁকে ডেকে পাঠালেন। তিনি এলে আলী (রাঃ) তাঁর সামনে দাঁড়িয়ে বললেন, তাবারীর ভাষায়: যে বিষয়ে তোমার জ্ঞান নেই, সে বিষয়ে তুমি মানুষকে ফতোয়া দিচ্ছ? আল্লাহর কসম, ইসলামের প্রথম যুদ্ধ ছিল বদর, আর তখন আমাদের সঙ্গে মাত্র দুটি ঘোড়া ছিল, একটি যুবায়র (রাঃ)-এর, একটি মিকদাদ (রাঃ)-এর। তাহলে আল-আদিয়াতি দাবহা ঘোড়া হয় কী করে? আল-আদিয়াতি দাবহা তো আরাফা থেকে মুযদালিফা, মুযদালিফা থেকে মিনা। ইবন আব্বাস (রাঃ) বলেন: তখন আমি আমার মত থেকে সরে এলাম এবং আলী (রাঃ)-এর কথায় ফিরে গেলাম।"
          },
          {
            "en": "Ibn Kathir gives the same report from Ibn Abi Hatim and Ibn Jarir, and adds, by the same chain, words of 'Ali that bear directly on this verse: when they come to rest at Muzdalifah, they kindle the fires. Neither he nor at-Tabari attaches a grading to the report in the texts consulted here, and at-Tabari still preferred horses on 100:1. None of the tafsirs consulted for 100:2 attaches a Prophetic hadith to the verse.",
            "bn": "ইবন কাসীর একই বর্ণনা আনেন ইবন আবী হাতিম ও ইবন জারীরের সূত্রে। একই সনদে তিনি আলী (রাঃ)-এর এমন একটি কথাও যোগ করেন, যা সরাসরি এই আয়াতের সঙ্গে জড়িত: তারা যখন মুযদালিফায় এসে থামে, তখন আগুন জ্বালায়। এখানে যে পাঠগুলো আনা হয়েছে, তাতে ইবন কাসীর বা তাবারী কেউই বর্ণনাটির মান উল্লেখ করেননি। আর তাবারী ১০০:১ আয়াতে তবু ঘোড়ার মতকেই অগ্রাধিকার দিয়েছেন। ১০০:২ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস যুক্ত করেনি।"
          },
          {
            "en": "The texts also keep the dispute in other shapes. Ibn Kathir has a short version in which, after 'Ali's objection that they had no horses at Badr, Ibn 'Abbas replies that it concerned a raiding party that was sent out. Al-Qurtubi gives it through ash-Sha'bi, with Ibn 'Abbas arguing from 100:4, and they raise dust thereby: do they raise it with anything but their hooves, and do camels pant? 'Ali answers with Badr, and al-Qurtubi's text ends with Ibn 'Abbas returning to 'Ali's view.",
            "bn": "পাঠগুলোতে বিবাদটি অন্য রূপেও সংরক্ষিত আছে। ইবন কাসীরের এক সংক্ষিপ্ত বর্ণনায় আলী (রাঃ) আপত্তি তোলেন, বদরের দিন তাঁদের ঘোড়া ছিল না। জবাবে ইবন আব্বাস (রাঃ) বলেন, কথাটা ছিল পাঠানো এক ছোট অভিযানের ব্যাপারে। কুরতুবী বর্ণনাটি আনেন শা'বীর সূত্রে। সেখানে ইবন আব্বাস (রাঃ) যুক্তি দেন ১০০:৪ আয়াত থেকে, তারা তা দিয়ে ধুলো ওড়ায়: খুর ছাড়া আর কী দিয়ে তারা ধুলো ওড়াবে? আর উট কি দাবহ করে? আলী (রাঃ) জবাব দেন বদরের কথা তুলে। কুরতুবীর পাঠ শেষ হয় এভাবে যে ইবন আব্বাস (রাঃ) আলী (রাঃ)-এর মতে ফিরে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Sparks Without Any Hooves",
          "bn": "খুর ছাড়াই যে স্ফুলিঙ্গ"
        },
        "p": [
          {
            "en": "Not every early reading took the sparks literally. At-Tabari reports through two chains that Qatadah said: they stirred up war between them and their enemy. Al-Baghawi gives Qatadah's words as the horses stirring up war and the fire of enmity between their riders. Al-Qurtubi explains this reading with the Arab phrase for a battle at its height, hamiya al-watis, the oven has grown hot, and with 5:64: every time they kindled a fire for war, Allah put it out.",
            "bn": "পূর্বসূরিদের সব ব্যাখ্যা স্ফুলিঙ্গকে আক্ষরিক অর্থে নেয়নি। তাবারী দুটি সূত্রে কাতাদার কথা বর্ণনা করেন: তারা নিজেদের আর শত্রুদের মধ্যে যুদ্ধ উসকে দিয়েছিল। বাগাভীর বর্ণনায় কাতাদার কথা এমন: ঘোড়াগুলো তাদের সওয়ারিদের মধ্যে যুদ্ধ আর শত্রুতার আগুন উসকে দেয়। কুরতুবী এ ব্যাখ্যা বোঝান আরবদের একটি কথা দিয়ে। যুদ্ধ যখন তুঙ্গে ওঠে, তারা বলে হামিয়াল ওয়াতীস, অর্থাৎ চুলা গরম হয়ে গেছে। সঙ্গে আনেন ৫:৬৪ আয়াত: যখনই তারা যুদ্ধের আগুন জ্বালায়, আল্লাহ তা নিভিয়ে দেন।"
          },
          {
            "en": "Another group read the verse as the scheming of men. At-Tabari reports it from Ibn 'Abbas, who said: scheming, and from Mujahid, who said: the scheming of men. Al-Baghawi names Mujahid and Zayd ibn Aslam, glosses the men as men of war, and cites an idiom the Arabs used when a man meant to outwit his companion: by Allah, I will strike for you, then I will kindle for you. Al-Qurtubi records a related saying, that the verse means men's thoughts, which kindle the fire of scheming and deceit.",
            "bn": "আরেক দল আয়াতটিকে মানুষের চক্রান্ত অর্থে নিয়েছেন। তাবারী এটি বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে, তিনি বলেন: চক্রান্ত। আর মুজাহিদ থেকে, তিনি বলেন: মানুষের চক্রান্ত। বাগাভী মুজাহিদ ও যায়দ ইবন আসলামের নাম নেন এবং ব্যাখ্যা করেন, এখানে মানুষ মানে যুদ্ধের লোক। তিনি আরবদের একটি বাগধারাও আনেন। কেউ সঙ্গীকে কৌশলে হারাতে চাইলে বলত: আল্লাহর কসম, তোমার জন্য আমি ঠুকব, তারপর আগুন জ্বালাব। কুরতুবী এর কাছাকাছি আরেকটি মত উল্লেখ করেন: এখানে উদ্দেশ্য মানুষের চিন্তা, যা চক্রান্ত আর প্রতারণার আগুন জ্বালায়।"
          },
          {
            "en": "'Ikrimah gave yet another: they are the tongues. At-Tabari reports it with the words it is said of this verse. Al-Qurtubi expands 'Ikrimah's saying: the tongues of men strike fire by the weight of what they speak, by setting out proofs and evidence, making the truth clear and showing falsehood to be false. Muhammad ibn Ka'b, in al-Baghawi and al-Qurtubi, said it is the fire that is gathered.",
            "bn": "ইকরিমা দিয়েছেন আরেকটি ব্যাখ্যা: এরা জিহ্বা। তাবারী এটি আনেন 'এ আয়াত সম্পর্কে বলা হয়' কথাটি দিয়ে। কুরতুবী ইকরিমার কথাটি আরও খুলে বলেন: মানুষের জিহ্বা আগুন ঠোকে তাদের কথার গুরুত্ব দিয়ে, দলিল-প্রমাণ দাঁড় করিয়ে, সত্যকে স্পষ্ট করে আর মিথ্যাকে বাতিল প্রমাণ করে। বাগাভী ও কুরতুবীর বর্ণনায় মুহাম্মাদ ইবন কা'ব বলেছেন, এ হলো একত্র করা আগুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Literal Sense or Every Spark",
          "bn": "আক্ষরিক অর্থ, নাকি সব স্ফুলিঙ্গ"
        },
        "p": [
          {
            "en": "The commentators who weigh these readings do not weigh them alike. At-Tabari, in his text on this verse, says the soundest view is that Allah swore by al-muriyat that strike out fires: horses do it with their hooves, people with the fire-steel, the tongue, as an illustration, with speech, men, as an illustration, with scheming, and horses stir up war between their people when they meet. Since Allah set no sign that some of these are meant and not others, everything that strikes out fire falls within the oath, by the general sense of the words.",
            "bn": "যাঁরা এসব ব্যাখ্যা যাচাই করেছেন, তাঁরা সবাই একভাবে যাচাই করেননি। তাবারী এই আয়াতের আলোচনায় বলেন, সবচেয়ে সঠিক কথা হলো: আল্লাহ শপথ করেছেন সেই মূরিয়াতের, যারা ঠুকে আগুন বের করে। ঘোড়া তা করে খুর দিয়ে, মানুষ চকমকি দিয়ে। দৃষ্টান্ত হিসেবে বললে জিহ্বা তা করে কথা দিয়ে, মানুষ করে চক্রান্ত দিয়ে। আর যুদ্ধের ময়দানে মুখোমুখি হলে ঘোড়া নিজের লোকদের মধ্যে যুদ্ধ উসকে দেয়। আল্লাহ এমন কোনো ইঙ্গিত রাখেননি যে এর কিছু উদ্দেশ্য আর কিছু নয়। তাই শব্দের বাহ্যিক ব্যাপকতার কারণে, ঠুকে আগুন বের করে এমন সবকিছুই শপথের ভেতরে পড়ে।"
          },
          {
            "en": "Al-Qurtubi takes a different line. After listing the figurative readings he says: these sayings are majaz, figurative, as when it is said that someone strikes the fire-steel of misguidance; the first is the haqiqah, the literal sense, that horses, from the force of their running, strike fire with their hooves. Ibn Kathir's Arabic text reports Ibn Jarir as saying that the correct view is the first, the horses striking with their hooves. That differs from the at-Tabari text consulted for this verse; both stand here as given.",
            "bn": "কুরতুবী অন্য পথ ধরেন। রূপক ব্যাখ্যাগুলো উল্লেখ করার পর তিনি বলেন: এসব কথা মাজায, অর্থাৎ রূপক। যেমন বলা হয়, অমুক গোমরাহির চকমকি ঠুকছে। আর প্রথম কথাটিই হাকীকত, অর্থাৎ আক্ষরিক অর্থ: প্রচণ্ড বেগে ছোটার কারণে ঘোড়া খুর দিয়ে আগুন ঠোকে। ইবন কাসীরের আরবি পাঠে আছে, ইবন জারীর বলেছেন সঠিক হলো প্রথম মত, অর্থাৎ খুর দিয়ে ঠুকে চলা ঘোড়া। এ আয়াতের জন্য আনা তাবারীর পাঠ থেকে এটি ভিন্ন। দুটিই এখানে যেমন পাওয়া গেছে তেমন রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Our Effort Sets Alight",
          "bn": "আমাদের চেষ্টা কী জ্বালায়"
        },
        "p": [
          {
            "en": "If the sparks are hooves on stone, the oath turns on a strength Allah placed in an animal. If they are tongues, al-Qurtubi's account of 'Ikrimah has tongues that set out proofs and make the truth clear; if they are scheming, the same image serves for a fire that harms. A reader need not settle the dispute to ask what his own effort sets alight.",
            "bn": "স্ফুলিঙ্গ যদি পাথরে খুরের আঘাত হয়, তবে শপথের কেন্দ্রে আছে সেই শক্তি, যা আল্লাহ একটি প্রাণীর মধ্যে রেখেছেন। যদি তা জিহ্বা হয়, তবে ইকরিমার কথা কুরতুবী যেভাবে এনেছেন, সেখানে জিহ্বা দলিল দাঁড় করায়, সত্যকে স্পষ্ট করে। আর যদি তা চক্রান্ত হয়, তবে একই ছবি ক্ষতিকর আগুনের কথাও বলে। বিবাদের মীমাংসা না করেও পাঠক নিজেকে জিজ্ঞেস করতে পারেন: আমার চেষ্টা কী জ্বালায়?"
          },
          {
            "en": "Ibn Kathir places the point of the oaths at 100:6, man is ungrateful to his Lord. That verse describes a human failing as the text describes it, and licenses nothing against any living person or community. The readings of war above report how early authorities understood a word; they describe no present conflict and endorse none. What stays with the reader is Muqatil's stingy old man: a fire struck in the dark, and no one warmed by it.",
            "bn": "ইবন কাসীর শপথগুলোর মূল কথা রাখেন ১০০:৬ আয়াতে: মানুষ তার রবের প্রতি বড়ই অকৃতজ্ঞ। আয়াতটি মানুষের একটি দুর্বলতার কথা বলে, ঠিক যতটুকু পাঠ বলে ততটুকুই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। ওপরে যুদ্ধের যে ব্যাখ্যাগুলো এসেছে, সেগুলো কেবল জানায় পূর্বসূরিরা একটি শব্দ কীভাবে বুঝেছিলেন। বর্তমানের কোনো সংঘাতের কথা সেগুলো বলে না, কোনো সংঘাতকে সমর্থনও করে না। পাঠকের মনে যা থেকে যায়, তা মুকাতিলের সেই কৃপণ বুড়োর ছবি: অন্ধকারে ঠোকা এক আগুন, যাতে কেউ উষ্ণতা পেল না।"
          }
        ]
      }
    ]
  },
  "100:4": {
    "sections": [
      {
        "h": {
          "en": "Dust Behind the Dawn Charge",
          "bn": "ভোরের হামলার পেছনে ধুলো"
        },
        "p": [
          {
            "en": "Fa-atharna bihi naq'a: then they raised thereby dust. In Arabic it is three words, the fourth of the five short verses that open Surat al-'Adiyat before its verdict. It follows 100:3, the oath by those that raid at dawn, and is followed by 100:5, then they cut thereby into the midst of a gathering, which repeats the same small word bihi. The particle fa that opens the verse ties it to what came before, so the dust rises after the running, the sparks and the charge.",
            "bn": "ফা-আসারনা বিহী নাক'আ: অতঃপর তারা তাতে ধুলো উড়িয়ে দিল। আরবিতে মাত্র তিনটি শব্দ। সূরা আল-আদিয়াত রায় শোনানোর আগে যে পাঁচটি ছোট আয়াত দিয়ে শুরু হয়, এটি তার চতুর্থ। এর আগে ১০০:৩, ভোরে হামলাকারীদের শপথ। পরে ১০০:৫, অতঃপর তারা তাতে একটি দলের মাঝখানে ঢুকে পড়ল, যেখানে বিহী শব্দটি আবার আসে। আয়াতের শুরুর ফা অব্যয়টি একে আগের কথার সঙ্গে বেঁধে দেয়। তাই ধুলো ওঠে দৌড়, ফুলকি আর হামলার পরে।"
          },
          {
            "en": "At-Tabari restates the verse in one line: they raised up dust in the valley. Naq', he says, is dust, and it is said that it is soil. He adds that the people of interpretation said the same as he did, and lists them. Ibn Kathir's Arabic text glosses the verse as dust at the place where the horses do battle, and his English abridgement as dust at the place of the battle with the horses. The Muyassar keeps to a single clause: they stirred up dust by this running.",
            "bn": "তাবারী পুরো আয়াতকে এক লাইনে বলে দেন: তারা উপত্যকায় ধুলো উড়িয়ে দিল। তাঁর মতে নাক' মানে ধুলো, আর বলা হয়, এর অর্থ মাটি। তিনি জানান, তাফসীরকারেরাও তাঁর মতোই বলেছেন, তারপর তাঁদের নাম ধরে বর্ণনা আনেন। ইবন কাসীরের আরবি পাঠে আয়াতের ব্যাখ্যা: ঘোড়াগুলো যেখানে লড়াই করে, সে জায়গার ধুলো। তাঁর ইংরেজি সংক্ষেপেও একই কথা, যুদ্ধক্ষেত্রে ঘোড়ার তোলা ধুলো। মুয়াসসার থামে একটি বাক্যে: এ দৌড়ের ফলে তারা ধুলো উড়িয়ে দিল।"
          },
          {
            "en": "Each of these glosses answers three small questions the verse leaves open: what bihi, thereby, points back to, what naq' is, and who raises it. The commentators answer them differently, and the sections below take them one at a time, together with the verb athara itself and a variant reading of it. The larger dispute over whether the runners are horses or camels already has its own place in this module, in the article on 100:2, and is only pointed to here.",
            "bn": "এসব ব্যাখ্যা আসলে তিনটি ছোট প্রশ্নের উত্তর, যেগুলো আয়াত খোলা রেখে দিয়েছে। বিহী, অর্থাৎ তাতে, শব্দটি কীসের দিকে ফেরে? নাক' জিনিসটা কী? আর ধুলো ওড়ায় কারা? তাফসীরকারেরা এর উত্তর দেন ভিন্ন ভিন্নভাবে। নিচের অংশগুলো একটি একটি করে প্রশ্ন ধরে এগোবে, সঙ্গে থাকবে আসারা ক্রিয়াটি আর তার একটি ভিন্ন কিরাআত। দৌড়বিদেরা ঘোড়া না উট, সে বড় বিতর্কের জায়গা এ মডিউলে আগেই হয়েছে, ১০০:২ আয়াতের প্রবন্ধে। এখানে শুধু সেদিকে ইশারা করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun Pointing to Ground",
          "bn": "মাটির দিকে ফেরা সর্বনাম"
        },
        "p": [
          {
            "en": "The ha in bihi, at-Tabari says, stands for the name of the place. Allah alluded to it although it had not been mentioned, because it is known that dust is raised only from a place, so the listeners' understanding of the meaning made naming it unnecessary. That is why his own gloss supplies a word: they raised dust in the valley. The verse never says valley; at-Tabari draws it from what any listener would picture on hearing that dust was raised.",
            "bn": "তাবারী বলেন, বিহী শব্দের হা সর্বনামটি একটি স্থানের নামের বদলে বসেছে। স্থানটির কথা আগে কোথাও আসেনি, তবু আল্লাহ সেদিকে ইঙ্গিত করেছেন। কারণ সবাই জানে, ধুলো কোনো না কোনো জায়গা থেকেই ওড়ে। শ্রোতারা অর্থটা বুঝে নেবেন, তাই নাম বলার দরকার পড়েনি। এ কারণেই তাঁর ব্যাখ্যায় একটি শব্দ যোগ হয়েছে: তারা উপত্যকায় ধুলো ওড়াল। আয়াতে উপত্যকা শব্দটি নেই। ধুলো উড়ল শুনলে যে কোনো শ্রোতার চোখে যে ছবি ভাসে, তাবারী সেখান থেকেই শব্দটি এনেছেন।"
          },
          {
            "en": "Al-Baghawi says the same in fewer words: they stirred it up at the place of their going, the pronoun alluding to something not mentioned, because the meaning is understood. Ibn Kathir's Arabic text goes further and reports that all of them said of the verse that it is the place in which, when they come to it, they raise dust, whether in Hajj or in a raid. His wording keeps both pictures of the runners, the pilgrims' mounts and the horses of war, inside a single gloss.",
            "bn": "বাগাভী কথাটা বলেন আরও কম শব্দে: তারা যে জায়গা দিয়ে চলেছে, সেখানে ধুলো ওড়াল। সর্বনামটি এমন কিছুর দিকে ইঙ্গিত করে যার উল্লেখ নেই, কারণ অর্থ বোঝা যায়। ইবন কাসীরের আরবি পাঠ আরও এক ধাপ এগোয়। তিনি জানান, সবাই এ আয়াত সম্পর্কে বলেছেন, এটি সেই জায়গা যেখানে পৌঁছালে তারা ধুলো ওড়ায়, হজে হোক বা অভিযানে। তাঁর এই বাক্য দৌড়বিদদের দুটি ছবিই এক ব্যাখ্যার ভেতরে ধরে রাখে: হাজীদের বাহন আর যুদ্ধের ঘোড়া।"
          },
          {
            "en": "Al-Qurtubi gives this reading first. The allusion in bihi, he says, goes back to the place, or to the spot where the raid falls. When the meaning is known, it is allowed to allude to something that has not been mentioned outright, and he cites as a like case 38:32, hatta tawarat bi-l-hijab, until it was hidden behind the veil. His own gloss of the verse puts it plainly: the horses raise the dust by the force of their running, in the place where they raided.",
            "bn": "কুরতুবীও প্রথমে এ ব্যাখ্যাই আনেন। তাঁর মতে বিহী শব্দের ইঙ্গিত ফেরে স্থানের দিকে, অর্থাৎ যে জায়গায় হামলা হয়। অর্থ জানা থাকলে স্পষ্ট উল্লেখ ছাড়াও কোনো কিছুর দিকে ইঙ্গিত করা চলে। এর একটি নজির হিসেবে তিনি আনেন ৩৮:৩২, হাত্তা তাওয়ারাত বিল-হিজাব, শেষে তা পর্দার আড়ালে চলে গেল। আয়াতের অর্থ তিনি নিজে সোজাসুজি বলেন: ঘোড়াগুলো যে জায়গায় হামলা চালিয়েছে, সেখানে প্রচণ্ড বেগে দৌড়ানোর ফলে ধুলো ওড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised by the Running Itself",
          "bn": "দৌড় নিজেই ধুলো তোলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second reading with the words it is said: fa-atharna bihi means by the running, naq'a. The running, he notes, has already been mentioned, in the surah's first word, al-'adiyat, the runners. On this reading the pronoun has an antecedent after all. It is not a noun the verse has to borrow from the listener's imagination, but the act named at the very start of the surah, and the dust is raised by the run itself.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: ফা-আসারনা বিহী মানে দৌড়ের মাধ্যমে ধুলো ওড়াল। তিনি মনে করিয়ে দেন, দৌড়ের কথা তো আগেই এসেছে, সূরার প্রথম শব্দেই, আল-আদিয়াত, দৌড়বিদেরা। এ ব্যাখ্যায় সর্বনামের পেছনে একটা উল্লিখিত জিনিস পাওয়া যায়। শ্রোতার কল্পনা থেকে কোনো শব্দ ধার করতে হয় না। সূরার একেবারে শুরুতে যে কাজের নাম এসেছে, সর্বনাম ফেরে সেদিকেই। ধুলো ওঠে দৌড় থেকেই।"
          },
          {
            "en": "Two of the shorter commentaries take this line. As-Sa'di glosses bihi as by their running and their raiding, and naq'a as dust. The Muyassar's single sentence reads: they stirred up dust by this running. Neither mentions a place. The texts therefore keep two readings side by side: at-Tabari, al-Baghawi and Ibn Kathir point the pronoun to the place, as-Sa'di and the Muyassar point it to the running, and al-Qurtubi gives both, with the place first.",
            "bn": "ছোট তাফসীরগুলোর দুটি এ পথ ধরেছে। সা'দী বিহী শব্দের ব্যাখ্যা করেন: তাদের দৌড় আর হামলার মাধ্যমে, আর নাক'আ মানে ধুলো। মুয়াসসারের একমাত্র বাক্য: এ দৌড়ের ফলে তারা ধুলো উড়িয়ে দিল। দুজনের কেউই কোনো জায়গার কথা বলেননি। ফলে পাশাপাশি দুটি মত দাঁড়ায়। তাবারী, বাগাভী আর ইবন কাসীর সর্বনামকে ফেরান স্থানের দিকে। সা'দী আর মুয়াসসার ফেরান দৌড়ের দিকে। আর কুরতুবী দুটিই আনেন, স্থানের মতটা আগে।"
          },
          {
            "en": "For a reader the difference is one of focus more than of picture. On the first reading the verse looks at the ground, the valley, the battlefield or the pilgrims' road that gives up its dust. On the second it looks at the runners, whose speed alone is enough to fill the air. Either way, the dust is there only because something ran. This article leaves the choice between the two readings where the commentators left it, with each named for his own.",
            "bn": "পাঠকের কাছে পার্থক্যটা ছবির চেয়ে বেশি দৃষ্টির। প্রথম ব্যাখ্যায় আয়াত তাকায় মাটির দিকে: উপত্যকা, যুদ্ধের ময়দান বা হাজীদের পথ, যেখান থেকে ধুলো ওঠে। দ্বিতীয় ব্যাখ্যায় চোখ দৌড়বিদদের দিকে, যাদের গতিই বাতাস ভরে দেওয়ার জন্য যথেষ্ট। যেভাবেই দেখা হোক, ধুলো আছে কারণ কিছু একটা দৌড়েছে। দুই মতের মধ্যে এ প্রবন্ধ কোনোটি বেছে নেয় না। প্রত্যেক তাফসীরকারের মত তাঁর নামেই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust, Soil or a Road",
          "bn": "ধুলো, মাটি নাকি পথ"
        },
        "p": [
          {
            "en": "What is naq'? For almost every authority in these texts it is dust. At-Tabari reports through Waki' that 'Ata' and Ibn Zayd said: an-naq' is dust. Al-Qurtubi, al-Baghawi, as-Sa'di, the Muyassar and Ibn Kathir gloss it the same way. At-Tabari adds one more gloss with the words it is said: it is soil, turab. Several of the early reports he collects use that word too, saying that the runners raised the soil with their hooves.",
            "bn": "নাক' জিনিসটা কী? এসব পাঠে প্রায় সবার কাছে এর অর্থ ধুলো। তাবারী ওয়াকী'র সূত্রে বর্ণনা করেন, আতা আর ইবন যায়দ বলেছেন: নাক' মানে ধুলো। কুরতুবী, বাগাভী, সা'দী, মুয়াসসার আর ইবন কাসীরও একই অর্থ করেন। তাবারী 'বলা হয়' কথাটি দিয়ে আরেকটি অর্থ যোগ করেন: এ হলো মাটি, তুরাব। তাঁর সংগ্রহ করা আগের যুগের কয়েকটি বর্ণনাতেও এ শব্দ এসেছে, যেখানে বলা হয়েছে দৌড়বিদেরা ক্ষুর দিয়ে মাটি উড়িয়েছে।"
          },
          {
            "en": "Two further readings tie the word to a particular stretch of ground. Al-Qurtubi reports from Muhammad ibn Ka'b al-Qurazi that an-naq' is what lies between Muzdalifah and Mina, a reading that fits the view of the runners as the camels of Hajj. He then records that it is said to be the road of the valley, and comments himself: perhaps this goes back to the dust raised from this place. On that comment, the road reading need not depart from the common reading.",
            "bn": "আরও দুটি ব্যাখ্যা শব্দটিকে নির্দিষ্ট এক টুকরো জমির সঙ্গে জুড়ে দেয়। কুরতুবী মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে বর্ণনা করেন, নাক' হলো মুযদালিফা থেকে মিনা পর্যন্ত মাঝের জায়গা। দৌড়বিদদের হজের উট ধরার মতের সঙ্গে এ ব্যাখ্যা খাপ খায়। এরপর তিনি আনেন, বলা হয়, এটি উপত্যকার পথ। সঙ্গে নিজের মন্তব্য: হয়তো এর মূলেও সে ধুলোই, যা এ জায়গা থেকে ওড়ে। এ মন্তব্য মানলে পথের ব্যাখ্যা সাধারণ অর্থ থেকে খুব দূরে সরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Many Uses",
          "bn": "এক শব্দের বহু ব্যবহার"
        },
        "p": [
          {
            "en": "Al-Qurtubi also opens the dictionary. Citing as-Sihah, he gives naq' as dust, with the plural niqa'. The same word, as-Sihah says, names a place where water is held back, and likewise what collects of it in a well, and al-Qurtubi notes that it occurs in this sense in a narration about a well's water. He gives that narration no chain or grading, and no tafsir here attaches it to this verse. Naq' is also land of pure clay in which water pools.",
            "bn": "কুরতুবী অভিধানও খুলে দেখান। আস-সিহাহ থেকে তিনি আনেন, নাক' মানে ধুলো, বহুবচন নিকা'। আস-সিহাহ বলে, একই শব্দে বোঝায় এমন জায়গা যেখানে পানি আটকে থাকে, তেমনি কূপে জমে থাকা পানিও। কুরতুবী জানান, কূপের পানি নিয়ে একটি বর্ণনায় শব্দটি এ অর্থে এসেছে। সে বর্ণনার কোনো সনদ বা মান তিনি উল্লেখ করেননি, আর এখানকার কোনো তাফসীর তাকে এ আয়াতের সঙ্গে জোড়েনি। নাক' বলতে আরও বোঝায় খাঁটি এঁটেল মাটির জমি, যেখানে পানি জমে থাকে।"
          },
          {
            "en": "Then al-Qurtubi adds, in his own voice, that naq' can also mean raising the voice. He cites a saying of 'Umar about the women who gathered to weep for Khalid ibn al-Walid, in which the word naq' is paired with laqlaqah. Abu 'Ubayd, as al-Qurtubi reports him, took naq' there to mean raising the voice, called this the view of most scholars, and cited a line of Labid in which a cry yanqa', rises, to rally men for war.",
            "bn": "এরপর কুরতুবী নিজের কথা হিসেবে যোগ করেন, নাক' মানে আওয়াজ উঁচু করাও হতে পারে। প্রমাণ হিসেবে তিনি আনেন উমার (রাঃ)-এর একটি কথা। খালিদ ইবন ওয়ালীদ (রাঃ)-এর জন্য নারীরা একত্র হয়ে কাঁদছিলেন, সে প্রসঙ্গে উমার (রাঃ) নাক' শব্দটি লাকলাকা শব্দের পাশাপাশি বলেছিলেন। কুরতুবীর বর্ণনায়, আবু উবাইদ সেখানে নাক' মানে করেছেন আওয়াজ উঁচু করা। তাঁর মতে বেশির ভাগ আলিমের মত এটাই। প্রমাণ হিসেবে তিনি লাবীদের একটি পঙ্‌ক্তি আনেন, যেখানে চিৎকার ইয়ানকা', অর্থাৎ উঁচু হয়, আর লোকেরা যুদ্ধের জন্য জড়ো হয়।"
          },
          {
            "en": "Others read 'Umar's word differently, and al-Qurtubi lists them. Al-Kisa'i took naq' there as the preparing of food at a gathering of mourning; Abu 'Ubayd replied that this mixes it up with naqi'ah, which other scholars define as food prepared on returning from a journey. Some said it meant putting dust on the head, others tearing the collars of garments; the discussion al-Qurtubi relays doubts both. This article keeps to the word and draws no ruling about mourning from it.",
            "bn": "উমার (রাঃ)-এর শব্দটিকে অন্যরা অন্যভাবে বুঝেছেন, কুরতুবী তাঁদের মতও তুলে ধরেন। কিসাঈর মতে সেখানে নাক' মানে শোকের মজলিসে খাবার তৈরি। আবু উবাইদ জবাব দেন, এতে শব্দটিকে নাকী'আর সঙ্গে গুলিয়ে ফেলা হয়েছে। অন্য আলিমদের কাছে নাকী'আ হলো সফর থেকে ফেরার পর তৈরি খাবার। কেউ বলেছেন, এর মানে মাথায় ধুলো দেওয়া। কেউ বলেছেন, জামার গলা ছিঁড়ে ফেলা। কুরতুবী যে আলোচনা আনেন, তাতে দুটি মতকেই সন্দেহের চোখে দেখা হয়েছে। এ প্রবন্ধ শব্দের অর্থেই থামে, শোক নিয়ে কোনো বিধান টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hooves on the Valley Floor",
          "bn": "উপত্যকার মাটিতে ক্ষুরের আঘাত"
        },
        "p": [
          {
            "en": "Who raises the dust? The verse says only they, a plural verb that carries on from the runners of 100:1. Mujahid, at-Tabari reports, said: the horses. 'Ikrimah, in a report, said: they raised the dust, meaning the horses, and when asked about the verse on another occasion: they raised the soil with their hooves. Qatadah, in two of at-Tabari's chains, said: they raised with their hooves the naq' of the soil, and in a third: they raised thereby dust.",
            "bn": "ধুলো ওড়ায় কারা? আয়াত শুধু বলে, তারা। বহুবচনের ক্রিয়াটি ১০০:১ আয়াতের দৌড়বিদদের কথাই টেনে আনে। তাবারীর বর্ণনায় মুজাহিদ বলেছেন: ঘোড়াগুলো। ইকরিমা এক বর্ণনায় বলেছেন: তারা ধুলো উড়িয়েছে, মানে ঘোড়াগুলো। আরেকবার আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে বলেছেন: তারা ক্ষুর দিয়ে মাটি উড়িয়েছে। তাবারীর দুটি সনদে কাতাদা বলেছেন: তারা ক্ষুর দিয়ে মাটির নাক' উড়িয়েছে। তৃতীয় সনদে তাঁর কথা: তারা তাতে ধুলো উড়িয়েছে।"
          },
          {
            "en": "Two reports in at-Tabari name no horses. From 'Abdullah, that is Ibn Mas'ud, through Ibrahim: when they travel, they raise the soil. And from 'Ali, through Sa'id ibn Jubayr from Ibn 'Abbas, who said that 'Ali told him al-'adiyat dabha run from 'Arafah to Muzdalifah and from Muzdalifah to Mina: fa-atharna bihi naq'a is the ground when they tread it with their pads and their hooves. In 'Ali's reading the dust rises under the pilgrims' mounts moving between the stations of Hajj.",
            "bn": "তাবারীর দুটি বর্ণনায় ঘোড়ার নাম নেই। ইবরাহীমের সূত্রে আবদুল্লাহ, অর্থাৎ ইবন মাসঊদ (রাঃ) বলেছেন: তারা যখন চলে, মাটি উড়িয়ে দেয়। আর সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) জানান, আলী (রাঃ) তাঁকে বলেছিলেন, আল-আদিয়াতু দাবহা হলো আরাফা থেকে মুযদালিফা আর মুযদালিফা থেকে মিনার দৌড়। আর ফা-আসারনা বিহী নাক'আ মানে সেই মাটি, যা তারা পায়ের তলা আর ক্ষুর দিয়ে মাড়িয়ে যায়। আলী (রাঃ)-এর ব্যাখ্যায় তাই ধুলো ওঠে হজের স্থানগুলোর মাঝে চলা হাজীদের বাহনের নিচ থেকে।"
          },
          {
            "en": "That dispute, horses or the camels of Hajj, together with 'Ali's objection from Badr, is told in full in the article on 100:2, which also records al-Qurtubi's report of Ibn 'Abbas arguing from this very verse. It is not retold here. Al-Qurtubi's own gloss pictures horses, and he supports it with a line of verse by 'Abdullah ibn Rawahah that speaks of seeing them raise an-naq' from the two sides of Kada'.",
            "bn": "ঘোড়া নাকি হজের উট, এ বিতর্ক আর বদরের কথা তুলে আলী (রাঃ)-এর আপত্তির পুরো কাহিনি আছে ১০০:২ আয়াতের প্রবন্ধে। ইবন আব্বাস (রাঃ) যে এই আয়াত দিয়েই যুক্তি দিয়েছিলেন, কুরতুবীর সে বর্ণনাও সেখানে আছে। তাই এখানে আবার বলা হচ্ছে না। কুরতুবীর নিজের ব্যাখ্যায় ঘোড়ার ছবি। এর সমর্থনে তিনি আবদুল্লাহ ইবন রাওয়াহা (রাঃ)-এর একটি পঙ্‌ক্তি আনেন, যেখানে কাদা'-র দুই পাশ থেকে তাদের নাক' ওড়াতে দেখার কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stirring Up or Leaving Traces",
          "bn": "নাড়া দেওয়া, নাকি চিহ্ন রাখা"
        },
        "p": [
          {
            "en": "The verb has its own point to make. Read as the text has it, atharna comes from athara, al-Qurtubi says, which is used when something is moved or stirred, and he points to 30:9, where earlier peoples wa-atharu al-ard, stirred up the earth, and cultivated it more than those who came after them. Al-Baghawi's and the Muyassar's glosses use a close verb, hayyajna, they roused it, which carries the same sense of disturbing what had settled.",
            "bn": "ক্রিয়াটিরও নিজস্ব কথা আছে। প্রচলিত পাঠে আসারনা এসেছে আসারা থেকে। কুরতুবী বলেন, কোনো কিছু নাড়ানো বা আলোড়িত করা বোঝাতে এ ক্রিয়া ব্যবহার হয়। তিনি দেখান ৩০:৯ আয়াত, যেখানে আগের জাতিগুলো ওয়া আসারুল আরদ, জমিন চষে আলোড়িত করেছিল, আর পরের লোকদের চেয়ে বেশি আবাদ করেছিল। বাগাভী আর মুয়াসসারের ব্যাখ্যায় কাছাকাছি আরেকটি ক্রিয়া, হাইয়াজনা, তারা জাগিয়ে তুলল। থিতিয়ে থাকা কিছুকে নাড়িয়ে দেওয়ার অর্থ তাতেও আছে।"
          },
          {
            "en": "Al-Qurtubi also records a variant reading. Abu Haywah read fa-aththarna, with the middle consonant doubled. On that reading, al-Qurtubi explains, the meaning is that they showed the traces of that, athar being the word for traces. Those who read it without the doubling take it from athara, to stir. The two readings give two sides of the same moment, dust lifted into the air and traces left to be seen, and both keep the runners' passage visible after they have gone.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন। আবু হাইওয়া পড়েছেন ফা-আসসারনা, মাঝের বর্ণে তাশদীদ দিয়ে। কুরতুবীর ব্যাখ্যায়, এ পাঠে অর্থ দাঁড়ায়: তারা তার চিহ্ন দেখিয়ে দিল। আসার শব্দের অর্থই চিহ্ন। আর যাঁরা তাশদীদ ছাড়া পড়েন, তাঁরা একে নেন আসারা থেকে, যার অর্থ নাড়া দেওয়া। দুই পাঠে একই মুহূর্তের দুটি দিক ধরা পড়ে। একদিকে বাতাসে ওঠা ধুলো, অন্যদিকে চোখে পড়ার মতো চিহ্ন। দুটিই দৌড়বিদেরা চলে যাওয়ার পরও তাদের যাওয়ার কথা জানিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Our Running Leaves Behind",
          "bn": "আমাদের দৌড় পেছনে কী রাখে"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a Prophetic hadith to it, and the one narration in al-Qurtubi's word-study concerns the word, not the verse. What the commentators give instead is the verse's place in a chain. Ibn Kathir's English abridgement calls 100:6, man is ungrateful to his Lord, the subject of what is sworn about. The dust of 100:4 is one of the images sworn by before that verdict, and the surah later turns, in 100:9, to the day the graves are overturned.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি। কুরতুবীর শব্দ-আলোচনায় যে একটি বর্ণনা এসেছে, তা শব্দ নিয়ে, আয়াত নিয়ে নয়। তাফসীরকারেরা বরং দেখান, শপথের শিকলে আয়াতটির জায়গা কোথায়। ইবন কাসীরের ইংরেজি সংক্ষেপে ১০০:৬ আয়াত, মানুষ তার রবের প্রতি বড়ই অকৃতজ্ঞ, হলো শপথের মূল বক্তব্য। ১০০:৪ আয়াতের ধুলো সে রায়ের আগে শপথে আনা ছবিগুলোর একটি। পরে ১০০:৯ আয়াতে সূরা চলে যায় সেই দিনের দিকে, যেদিন কবর উল্টে দেওয়া হবে।"
          },
          {
            "en": "Whatever the runners are, their dust is the trace of strength spent towards a goal: horses carrying riders in most of the reports here, or the mounts carrying pilgrims between the stations of Hajj in 'Ali's. A person also runs, at work, in an argument, in the love of wealth that 100:8 calls intense, and something always rises behind the run. The question the verse leaves with its reader is whether that dust will show strength spent in thanks to the Giver of that strength.",
            "bn": "দৌড়বিদেরা যা-ই হোক, তাদের ধুলো কোনো লক্ষ্যের দিকে খরচ হওয়া শক্তির চিহ্ন। এখানকার বেশির ভাগ বর্ণনায় তারা আরোহী বয়ে নেওয়া ঘোড়া, আলী (রাঃ)-এর ব্যাখ্যায় হজের স্থানগুলোর মাঝে হাজী বয়ে নেওয়া বাহন। মানুষও দৌড়ায়: কাজে, তর্কে, আর সম্পদের সেই ভালোবাসায়, যাকে ১০০:৮ আয়াত বলে প্রবল। প্রতিটি দৌড়ের পেছনে কিছু না কিছু ওড়েই। আয়াত পাঠকের হাতে প্রশ্নটা রেখে যায়: সে ধুলো কি দেখাবে, শক্তিদাতার শোকর আদায়ে শক্তি খরচ হয়েছে?"
          }
        ]
      }
    ]
  },
  "100:6": {
    "sections": [
      {
        "h": {
          "en": "Five Oaths Before the Verdict",
          "bn": "রায়ের আগে পাঁচ শপথ"
        },
        "p": [
          {
            "en": "Surah al-'Adiyat swears five times before it says anything: by the runners, panting; by those striking sparks; by the raiders at dawn, stirring up dust; and by those cutting into the midst of a gathering. Ibn Kathir opens his first verse with Allah swearing by the horses when they are made to run in His path, the dabh being the sound a horse makes as it runs. He lists Mujahid, 'Ikrimah, 'Ata', Qatadah and ad-Dahhak with Ibn 'Abbas on the horses.",
            "bn": "সূরা আল-আদিয়াত কোনো কথা বলার আগে পাঁচবার শপথ করে। শপথ সেই দৌড়বাজদের, যারা হাঁপাতে হাঁপাতে ছোটে। শপথ তাদের, যারা আঘাতে স্ফুলিঙ্গ ছোটায়। শপথ ভোরের আক্রমণকারীদের, যারা ধুলো ওড়ায়, আর যারা ঢুকে পড়ে এক দলের মাঝখানে। ইবন কাসীর প্রথম আয়াতের ব্যাখ্যা শুরু করেন এভাবে: আল্লাহ শপথ করছেন সেই ঘোড়াদের, যাদের তাঁর পথে দৌড়ানো হয়। দাবহ হলো দৌড়ানোর সময় ঘোড়ার মুখ থেকে বেরোনো শব্দ। ঘোড়ার মতে ইবন আব্বাস (রাঃ)-এর সঙ্গে তিনি মুজাহিদ, ইকরিমা, আতা, কাতাদা ও দাহহাকের নাম নেন।"
          },
          {
            "en": "'Ali read the same verse as the camels of the pilgrimage. Ibn Kathir carries a report, through Sa'id ibn Jubayr, that a man asked Ibn 'Abbas about al-'adiyat and was told: the horses raiding in the path of Allah. The man took the question to 'Ali at the Zamzam watering place. 'Ali summoned Ibn 'Abbas and said that at Badr, the first battle, there were only two horses, one for az-Zubayr and one for al-Miqdad; al-'adiyat run from 'Arafah to Muzdalifah and from Muzdalifah to Mina. The report ends with Ibn 'Abbas withdrawing his answer.",
            "bn": "আলী (রাঃ) একই আয়াত পড়েছেন হজের উটের অর্থে। সাঈদ ইবন জুবাইরের সূত্রে ইবন কাসীর একটি বর্ণনা আনেন। এক লোক ইবন আব্বাস (রাঃ)-কে আল-আদিয়াত সম্পর্কে জিজ্ঞেস করলে তিনি বলেন: আল্লাহর পথে আক্রমণে ছোটা ঘোড়া। লোকটি প্রশ্নটা নিয়ে গেল যমযমের পানি পান করানোর জায়গায় আলী (রাঃ)-এর কাছে। আলী (রাঃ) ইবন আব্বাস (রাঃ)-কে ডেকে পাঠালেন। বললেন, ইসলামের প্রথম যুদ্ধ বদরে ঘোড়া ছিল মাত্র দুটি, একটি যুবাইরের, একটি মিকদাদের। আল-আদিয়াত ছোটে আরাফা থেকে মুযদালিফা, আর মুযদালিফা থেকে মিনা। বর্ণনার শেষে ইবন আব্বাস (রাঃ) নিজের জবাব ফিরিয়ে নেন।"
          },
          {
            "en": "That is a report as Ibn Kathir carries it. In a shorter version in the same place, 'Ali objects that there were no horses at Badr and Ibn 'Abbas answers that the verse concerned a raiding party that was sent out. Ibn Kathir names Ibrahim and 'Ubayd ibn 'Umayr with 'Ali, and says Ibn Jarir, that is at-Tabari, chose the horses. At-Tabari's own reason: camels do not make the dabh, horses do. Al-Qurtubi calls horses the reading of most commentators. This study reports both readings and chooses neither. The sparks of 100:2 have their own article.",
            "bn": "এটি একটি বর্ণনা, ইবন কাসীর যেভাবে এনেছেন। একই জায়গায় এর ছোট আরেক রূপ আছে। সেখানে আলী (রাঃ) আপত্তি তোলেন, বদরে তো আমাদের ঘোড়া ছিল না। ইবন আব্বাস (রাঃ) জবাব দেন, আয়াতটি পাঠানো এক অভিযাত্রী দলের কথা। আলী (রাঃ)-এর মতের সঙ্গে ইবন কাসীর ইবরাহীম ও উবাইদ ইবন উমাইরের নাম নেন, আর বলেন, ইবন জারীর, অর্থাৎ তাবারী, ঘোড়ার মত বেছে নিয়েছেন। তাবারীর নিজের যুক্তি: উট দাবহ করে না, ঘোড়া করে। কুরতুবীর মতে ঘোড়াই অধিকাংশ মুফাসসিরের ব্যাখ্যা। এই আলোচনা দুটি মতই তুলে ধরে, কোনোটি বেছে নেয় না। ১০০:২ আয়াতের স্ফুলিঙ্গ নিয়ে আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Words That Answer",
          "bn": "শপথের জবাবে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Inna al-insana li-rabbihi la-kanud: indeed man, to his Lord, is kanud. Ibn Kathir calls it the thing sworn upon, and al-Qurtubi the answer to the oath. All that galloping, dust and dawn exists to set up a sentence about the listener. Ibn Kathir gives the sense as: to the blessings of his Lord he is denying and ungrateful. At-Tabari puts it as: man is ungrateful for the blessings of his Lord. The Muyassar says: man is denying of his Lord's blessings.",
            "bn": "ইন্নাল ইনসানা লিরাব্বিহী লাকানূদ: নিশ্চয় মানুষ তার রবের প্রতি কানূদ। ইবন কাসীর একে বলেন সেই বিষয়, যার উপর শপথ করা হয়েছে। কুরতুবী বলেন, এটাই শপথের জবাব। এত দৌড়, এত ধুলো, এত ভোর, সবই শ্রোতাকে নিয়ে একটি বাক্য বলার প্রস্তুতি। ইবন কাসীর অর্থ করেন: রবের নিয়ামতের প্রতি সে অস্বীকারকারী, অকৃতজ্ঞ। তাবারীর ভাষায়: মানুষ তার রবের নিয়ামতের প্রতি অকৃতজ্ঞ। মুয়াসসার বলে: মানুষ রবের নিয়ামত অস্বীকার করে।"
          },
          {
            "en": "The plain gloss has many holders. Ibn Kathir lists thirteen who said al-kanud means al-kafur, the ungrateful: Ibn 'Abbas, Mujahid, Ibrahim an-Nakha'i, Abu al-Jawza', Abu al-'Aliyah, Abu ad-Duha, Sa'id ibn Jubayr, Muhammad ibn Qays, ad-Dahhak, al-Hasan, Qatadah, ar-Rabi' ibn Anas and Ibn Zayd. At-Tabari reports that Ibn Zayd, after glossing the word, recited inna al-insana la-kafur, indeed man is ungrateful, words that close 22:66. Al-Baghawi has Ibn 'Abbas, Mujahid and Qatadah say: ungrateful, denying the blessings of Allah.",
            "bn": "সরল অর্থটির পক্ষে বহু নাম। ইবন কাসীর তেরো জনের নাম দেন, যাঁরা বলেছেন কানূদ মানে কাফূর, অর্থাৎ অকৃতজ্ঞ: ইবন আব্বাস (রাঃ), মুজাহিদ, ইবরাহীম নাখঈ, আবুল জাওযা, আবুল আলিয়া, আবুদ দুহা, সাঈদ ইবন জুবাইর, মুহাম্মাদ ইবন কাইস, দাহহাক, হাসান, কাতাদা, রাবী ইবন আনাস ও ইবন যায়দ। তাবারী জানান, ইবন যায়দ শব্দটির অর্থ বলার পর পড়েছিলেন: ইন্নাল ইনসানা লাকাফূর, নিশ্চয় মানুষ অকৃতজ্ঞ। এ কথাগুলো দিয়েই ২২:৬৬ আয়াত শেষ হয়। বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা বলেন: অকৃতজ্ঞ, আল্লাহর নিয়ামত অস্বীকারকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Land That Grows Nothing",
          "bn": "যে মাটিতে কিছুই জন্মায় না"
        },
        "p": [
          {
            "en": "The word has a picture behind it. At-Tabari writes that al-ard al-kanud is land that grows nothing. Al-Baghawi gives the same land from Abu 'Ubaydah, who glosses kanud as one of little good. At-Tabari also records, as something said, that the tribe of Kindah took its name from cutting off its father. Al-Qurtubi carries the same and links the word to kanada, to cut.",
            "bn": "শব্দটির পেছনে একটা ছবি আছে। তাবারী লেখেন, আল-আরদুল কানূদ মানে সেই জমি, যেখানে কিছুই জন্মায় না। বাগাভী একই জমির কথা আনেন আবু উবাইদার সূত্রে, যিনি কানূদের অর্থ করেন অল্প কল্যাণের মানুষ। তাবারী 'বলা হয়' বলে আরও জানান, কিন্দা গোত্রের এই নাম হয়েছে নিজের পিতাকে ছিন্ন করার কারণে। কুরতুবীও তা আনেন এবং শব্দটিকে জোড়েন কানাদা ক্রিয়ার সঙ্গে, যার অর্থ কেটে ফেলা।"
          },
          {
            "en": "Al-Qurtubi draws the meaning out of that root: one says kanada al-habl when someone cuts a rope, and the kanud is as though he cuts what he ought to keep joined, namely thanks. A blessing arrives and the line that should run back to the Giver is severed. He also gives the verb kanada, yaknudu, kunudan in the sense of denying a blessing, and applies it to a man and to a woman alike. The picture and the definition agree: something comes in, and nothing goes back.",
            "bn": "কুরতুবী এই ধাতু থেকেই অর্থটা বের করেন। রশি কেটে ফেললে আরবরা বলে কানাদাল হাবল। কানূদ যেন সেই মানুষ, যে কেটে দেয় এমন জিনিস যা তার জুড়ে রাখার কথা ছিল, আর সেটা হলো শোকর। নিয়ামত আসে, কিন্তু দাতার দিকে ফিরে যাওয়ার সুতোটা ছিঁড়ে যায়। তিনি আরও বলেন, কানাদা, ইয়াকনুদু, কুনূদান মানে নিয়ামত অস্বীকার করা, আর শব্দটি পুরুষ ও নারী দুজনের বেলাতেই চলে। ছবি আর সংজ্ঞা একই কথা বলে: কিছু ভেতরে আসে, কিছুই ফিরে যায় না।"
          },
          {
            "en": "The tribes used the word differently. Al-Qurtubi reports from Ibn 'Abbas that in the tongue of Kindah and Hadramawt al-kanud means the disobedient, in the tongue of Rabi'ah and Mudar the ungrateful, and in the tongue of Kinanah the miser who treats what he owns badly; he adds that Muqatil said the same. Al-Baghawi gives the first two from al-Kalbi. The tafsirs set these side by side without ranking them, and this study does the same.",
            "bn": "গোত্রভেদে শব্দটির ব্যবহার আলাদা ছিল। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: কিন্দা ও হাদরামাওতের ভাষায় কানূদ মানে নাফরমান, রাবীআ ও মুদারের ভাষায় অকৃতজ্ঞ, আর কিনানার ভাষায় এমন কৃপণ, যে নিজের অধীনের জিনিস ও মানুষের সঙ্গে মন্দ আচরণ করে। তিনি যোগ করেন, মুকাতিলও একই কথা বলেছেন। বাগাভী প্রথম দুটি আনেন কালবীর সূত্রে। তাফসীরগুলো এই অর্থগুলো পাশাপাশি রাখে, কোনোটিকে উপরে তোলে না। এই আলোচনাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting the Wounds, Forgetting Gifts",
          "bn": "আঘাত গোনে, দান ভোলে"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri gave the gloss that every tafsir here repeats. Through at-Tabari's chain he said: he is the ingrate who counts the calamities and forgets the blessings of his Lord. In two other chains at-Tabari has him say lawwam li-rabbihi, constantly blaming his Lord and counting the calamities. Ibn Kathir, al-Baghawi and Ma'arif al-Qur'an carry the counting version. Al-Qurtubi adds that a poet took the line and set it in verse: how long will you complain of calamities and forget the blessings?",
            "bn": "হাসান বসরীর ব্যাখ্যাটি এখানকার প্রায় সব তাফসীরে ঘুরে ঘুরে এসেছে। তাবারীর সনদে তিনি বলেন: সে সেই অকৃতজ্ঞ, যে বিপদগুলো গুনে রাখে আর রবের নিয়ামত ভুলে যায়। আরও দুটি সনদে তাবারী তাঁর কথা আনেন এভাবে: লাওওয়ামুন লিরাব্বিহী, যে রবকে বারবার দোষ দেয়, বিপদ গুনে গুনে। ইবন কাসীর, বাগাভী ও মাআরিফুল কুরআন গোনার কথাটিই আনেন। কুরতুবী জানান, এক কবি কথাটা নিয়ে কবিতা বেঁধেছিলেন: আর কত দিন বিপদের নালিশ করবে আর নিয়ামত ভুলে থাকবে?"
          },
          {
            "en": "Al-Baghawi keeps two sharper versions. 'Ata' said the kanud is the one who does not give alongside his people when a calamity strikes them. Al-Fudayl ibn 'Iyad set the word against its opposite: the kanud is the one whom a single bad turn makes forget many good ones, and the shakur, the grateful, is the one whom a single good turn makes forget many bad ones.",
            "bn": "বাগাভী আরও তীক্ষ্ণ দুটি ব্যাখ্যা রেখেছেন। আতা বলেন, কানূদ সেই মানুষ, যে নিজের লোকদের উপর বিপদ এলে তাদের সঙ্গে মিলে কিছু দেয় না। ফুদাইল ইবন ইয়াদ শব্দটিকে দাঁড় করান তার বিপরীতের পাশে। কানূদ সে, একটিমাত্র মন্দ আচরণ যাকে অনেকগুলো সদাচরণ ভুলিয়ে দেয়। আর শাকূর, অর্থাৎ কৃতজ্ঞ, সে, একটিমাত্র সদাচরণ যাকে অনেকগুলো মন্দ আচরণ ভুলিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi then lists the later voices. Al-Mubarrad: whoever withholds what he owes. Abu Bakr al-Wasiti: whoever spends the blessings of Allah in disobedience to Allah. Abu Bakr al-Warraq: whoever sees the blessing as coming from himself and his helpers. At-Tirmidhi: whoever sees the blessing and does not see its Giver. Ma'arif al-Qur'an gives al-Wasiti's and at-Tirmidhi's beside al-Hasan's. Al-Qurtubi's own verdict is that all these sayings return to one meaning: ingratitude and denial.",
            "bn": "এরপর কুরতুবী পরবর্তী কালের কয়েকটি মত সাজান। মুবাররাদ: যে নিজের দায় আটকে রাখে। আবু বকর ওয়াসিতী: যে আল্লাহর নিয়ামত খরচ করে আল্লাহর নাফরমানিতে। আবু বকর ওয়াররাক: যে নিয়ামতকে দেখে নিজের ও নিজের সহযোগীদের অর্জন হিসেবে। তিরমিযী: যে নিয়ামত দেখে, কিন্তু নিয়ামতদাতাকে দেখে না। মাআরিফুল কুরআন হাসানের কথার পাশে ওয়াসিতী ও তিরমিযীর কথা আনে। কুরতুবীর নিজের রায়: এই সব কথা শেষে একই অর্থে গিয়ে মেলে, অকৃতজ্ঞতা আর অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report About Eating Alone",
          "bn": "একা খাওয়া নিয়ে একটি বর্ণনা"
        },
        "p": [
          {
            "en": "One gloss reaches the verse in the shape of a hadith, and it has to be handled as the tafsirs handle it. At-Tabari and Ibn Abi Hatim narrate, through Ja'far ibn az-Zubayr from al-Qasim from Abu Umamah, that the Prophet ﷺ said of this verse: ungrateful; the one who eats alone, strikes his slave and withholds his gift. Ibn Kathir quotes it and then grades it himself: Ja'far ibn az-Zubayr is matruk, abandoned as a narrator, so this chain is weak.",
            "bn": "একটি ব্যাখ্যা আয়াতের কাছে এসেছে হাদীসের আকারে। তাফসীরগুলো যেভাবে একে সামলেছে, এখানেও সেভাবেই সামলাতে হবে। তাবারী ও ইবন আবী হাতিম জা'ফর ইবন যুবাইর থেকে, তিনি কাসিম থেকে, তিনি আবু উমামা (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ এই আয়াত সম্পর্কে বললেন, অকৃতজ্ঞ, যে একা খায়, নিজের দাসকে মারে আর নিজের দান আটকে রাখে। ইবন কাসীর বর্ণনাটি উদ্ধৃত করে নিজেই তার মান বলে দেন: জা'ফর ইবন যুবাইর মাতরূক, অর্থাৎ বর্ণনাকারী হিসেবে পরিত্যক্ত, তাই এই সনদ দুর্বল।"
          },
          {
            "en": "At-Tabari also carries the same three traits as Abu Umamah's own saying, with he camps alone in place of he eats alone, and Ibn Kathir notes that version as stopping at Abu Umamah. Al-Qurtubi gives the Prophetic wording and a second report from Ibn 'Abbas, who shall I tell you of the worst of you, and says both were brought out by al-Hakim at-Tirmidhi in Nawadir al-Usul. His judgment is conditional: if it is sound, it is the highest thing that can be said.",
            "bn": "তাবারী একই তিনটি স্বভাবের কথা আবু উমামা (রাঃ)-এর নিজের উক্তি হিসেবেও আনেন। সেখানে 'একা খায়'-এর জায়গায় আছে 'একা তাঁবু ফেলে'। ইবন কাসীরও এই রূপটিকে আবু উমামা (রাঃ) পর্যন্ত থেমে যাওয়া বর্ণনা বলে উল্লেখ করেন। কুরতুবী নবী ﷺ-এর নামে বর্ণিত ভাষ্যটি আনেন, সঙ্গে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা: আমি কি তোমাদের সবচেয়ে মন্দ লোকদের কথা বলব না? তিনি জানান, দুটিই হাকীম তিরমিযী তাঁর নাওয়াদিরুল উসূল গ্রন্থে এনেছেন। তাঁর রায় শর্তসাপেক্ষ: যদি সহীহ হয়, তবে এর চেয়ে উঁচু কথা আর নেই।"
          },
          {
            "en": "So the three traits stand here as a gloss carried in the tafsirs, under Ibn Kathir's verdict that its chain to the Prophet ﷺ is weak. None of the fetched tafsirs attaches a hadith from the six collections to this verse, and this study cites none. The plain meaning rests on the gloss kafur, which Ibn Kathir's thirteen names give, and not on this report.",
            "bn": "তাই তিনটি স্বভাবের কথাটি এখানে থাকছে তাফসীরে বর্ণিত একটি ব্যাখ্যা হিসেবে, ইবন কাসীরের এই রায়সহ যে নবী ﷺ পর্যন্ত এর সনদ দুর্বল। যে তাফসীরগুলো এখানে পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে ছয়টি হাদীসগ্রন্থের কোনো হাদীস জোড়েনি। এই আলোচনাও কোনো হাদীস উদ্ধৃত করছে না। আয়াতের সরল অর্থ দাঁড়িয়ে আছে কাফূর অর্থের উপর, যা ইবন কাসীরের তালিকার তেরো জন দিয়েছেন, এই বর্ণনার উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Man the Verse Means",
          "bn": "আয়াতের মানুষ কে"
        },
        "p": [
          {
            "en": "The commentators read al-insan, man, in two ways. Al-Qurtubi reports from Ibn 'Abbas that man here is the disbeliever. Al-Qurtubi himself opens the verse more widely, as man's nature being formed to deny the blessing. As-Sa'di reads it the same broad way: it is the nature and make of man that his soul is not generous with the rights it owes, so it does not pay them in full; its nature is laziness and withholding, in rights of wealth and of the body.",
            "bn": "আল-ইনসান, অর্থাৎ মানুষ শব্দটি তাফসীরকারেরা দুটি ভিন্ন অর্থে পড়েছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এখানে মানুষ মানে কাফির। কুরতুবী নিজে আয়াতটি খোলেন আরও বড় পরিসরে: মানুষের স্বভাবই গড়া হয়েছে নিয়ামত অস্বীকারের উপর। সা'দীর পাঠও তেমনি ব্যাপক। মানুষের স্বভাব ও গড়ন এমন যে, তার উপর যে হক আছে, তা দিতে তার মন উদার হয় না। ফলে সে তা পুরোপুরি আদায় করে না। সম্পদের হক হোক বা শরীরের, তার স্বভাব হলো আলস্য আর আটকে রাখা।"
          },
          {
            "en": "As-Sa'di then closes with an exception: except the person Allah guides, who leaves this description for its opposite, generosity in paying what is owed. As-Sa'di also gives kanud its own turn: withholding of the good that he owes his Lord. The two readings are both in the fetched texts with their holders, and this study does not choose between them. On either reading, these four words describe a trait; they do not name a person.",
            "bn": "এরপর সা'দী একটি ব্যতিক্রম যোগ করেন: তবে আল্লাহ যাকে হেদায়াত দেন, সে এই বৈশিষ্ট্য ছেড়ে উল্টো বৈশিষ্ট্যে চলে যায়, হক আদায়ে উদার হয়। কানূদের অর্থও সা'দী নিজের মতো করে দেন: রবের প্রতি তার যে কল্যাণ দেওয়ার কথা, তা আটকে রাখে যে। দুটি পাঠই পড়া তাফসীরগুলোতে তাদের ধারকদের নামসহ আছে। এই আলোচনা কোনোটিকে বেছে নেয় না। যে পাঠই ধরা হোক, এই চারটি শব্দ একটি স্বভাবের বর্ণনা দেয়, কোনো মানুষের নাম নেয় না।"
          },
          {
            "en": "Two things must be said plainly. Where the verse is read as the disbeliever, it describes what the text describes and licenses nothing against any living person or community; it hands no reader a verdict on anyone's heart. And the readings of war in the oaths report how early authorities understood a word; they describe no present conflict and endorse none. The question the verse leaves is about the hearer's own ledger.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। আয়াতকে যেখানে কাফিরের কথা বলে পড়া হয়েছে, সেখানে আয়াত কেবল তা-ই বর্ণনা করে, যা তার শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কারও অন্তরের উপর রায় দেওয়ার ক্ষমতাও কোনো পাঠককে দেয় না। আর শপথগুলোর যুদ্ধের ব্যাখ্যা কেবল জানায়, আগের যুগের আলিমরা একটি শব্দ কীভাবে বুঝেছিলেন। তা আজকের কোনো সংঘাতের বর্ণনা নয়, কোনোটিকে সমর্থনও নয়। আয়াত যে প্রশ্ন রেখে যায়, তা শ্রোতার নিজের হিসাবের খাতা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Witness, the Wealth, the Graves",
          "bn": "সাক্ষী, সম্পদ আর কবর"
        },
        "p": [
          {
            "en": "100:7 continues: and indeed he is, to that, a witness. Ibn Kathir reports two readings of the pronoun. Qatadah and Sufyan ath-Thawri said: Allah is witness to that. Muhammad ibn Ka'b al-Qurazi took it as man himself, a witness against himself that he is ungrateful, as his words and deeds show; Ibn Kathir compares 9:17, where the idolaters bear witness against themselves to disbelief. The Muyassar takes the second line: by that denial he is acknowledging it. This study keeps both readings.",
            "bn": "১০০:৭ আয়াত বলে: আর নিশ্চয় সে এ বিষয়ে সাক্ষী। এখানে 'সে' কে, তা নিয়ে ইবন কাসীর দুটি মত আনেন। কাতাদা ও সুফিয়ান সাওরী বলেন: আল্লাহ এর সাক্ষী। মুহাম্মাদ ইবন কা'ব কুরাযী একে ধরেছেন মানুষ নিজেই। সে নিজের অকৃতজ্ঞতার সাক্ষী, কারণ তার কথা আর কাজেই তা স্পষ্ট। ইবন কাসীর এর সঙ্গে মিলিয়ে দেখান ৯:১৭ আয়াত, যেখানে মুশরিকরা নিজেদের বিরুদ্ধে কুফরের সাক্ষ্য দেয়। মুয়াসসার দ্বিতীয় পথে চলে: এই অস্বীকারের মধ্য দিয়েই সে তা স্বীকার করছে। এই আলোচনা দুটি মতই রাখে।"
          },
          {
            "en": "100:8 adds: and indeed he is, in love of al-khayr, intense. Ibn Kathir and the Muyassar both take al-khayr, the good, as wealth. Ibn Kathir reports two opinions: that he is intense in his love of wealth, or that love of wealth makes him covetous and stingy; he calls both correct. So the ingrate of 100:6 holds tightly to the very thing he was given. The surah names wealth with the word for good, and the man loves the good while forgetting who gave it.",
            "bn": "১০০:৮ আয়াত যোগ করে: আর নিশ্চয় সে আল-খাইরের ভালোবাসায় প্রবল। ইবন কাসীর ও মুয়াসসার দুজনেই আল-খাইর, অর্থাৎ কল্যাণ শব্দের অর্থ করেন সম্পদ। ইবন কাসীর দুটি মত আনেন। এক, সে সম্পদের ভালোবাসায় প্রবল। দুই, সম্পদের ভালোবাসা তাকে লোভী ও কৃপণ বানিয়েছে। তাঁর মতে দুটিই ঠিক। তাহলে ১০০:৬ আয়াতের অকৃতজ্ঞ মানুষটি ঠিক সেই জিনিসই শক্ত করে আঁকড়ে ধরে, যা তাকে দেওয়া হয়েছিল। সূরা সম্পদকে ডাকে কল্যাণ নামে, আর মানুষটি কল্যাণ ভালোবাসে, অথচ দাতাকে ভোলে।"
          },
          {
            "en": "Then 100:9 to 100:11 turn to the end: does he not know, when what is in the graves is scattered and what is in the breasts is brought out, that their Lord on that Day is fully aware of them? Ibn Kathir explains that the dead in the graves will be brought out, and reports Ibn 'Abbas and others: what was in their souls will be exposed and made plain. Allah knows all they used to do, Ibn Kathir adds, and will repay it, without the slightest injustice.",
            "bn": "তারপর ১০০:৯ থেকে ১০০:১১ আয়াত শেষ দিনের দিকে ফেরে: সে কি জানে না, যখন কবরে যা আছে তা বের করে আনা হবে, আর বুকে যা আছে তা প্রকাশ করা হবে, সেদিন তাদের রব তাদের সম্পর্কে পুরোপুরি অবগত? ইবন কাসীর ব্যাখ্যা করেন, কবরের মৃতদের বের করে আনা হবে। আর ইবন আব্বাস (রাঃ) ও অন্যদের কথা আনেন: তাদের মনে যা ছিল, তা খুলে দেখানো হবে, স্পষ্ট করা হবে। ইবন কাসীর যোগ করেন, তারা যা করত আল্লাহ সবই জানেন। তিনি এর প্রতিদান দেবেন, বিন্দুমাত্র অবিচার না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping the Other List",
          "bn": "অন্য তালিকাটাও রাখা"
        },
        "p": [
          {
            "en": "Al-Hasan's gloss is a description of bookkeeping. The kanud keeps one list, the calamities, and loses the other. Al-Fudayl's contrast shows that the grateful one is not a man without bad days; he has them, and a single kindness outweighs them in his memory. What differs is which list each one carries. A reader can test himself honestly: which list comes to mind first when someone asks how things are going?",
            "bn": "হাসানের ব্যাখ্যা আসলে হিসাব রাখার এক বর্ণনা। কানূদ একটা তালিকা রাখে, বিপদের তালিকা, আর অন্যটা হারিয়ে ফেলে। ফুদাইলের তুলনা দেখায়, কৃতজ্ঞ মানুষের জীবনে খারাপ দিন নেই, ব্যাপারটা তা নয়। খারাপ দিন তারও আসে, কিন্তু তার স্মৃতিতে একটা সদাচরণই সেগুলোর চেয়ে ভারী হয়ে থাকে। পার্থক্য শুধু, কে কোন তালিকা সঙ্গে বয়ে বেড়ায়। পাঠক নিজেকে সৎভাবে যাচাই করতে পারেন: কেউ যখন জিজ্ঞেস করে কেমন চলছে, মনে প্রথম কোন তালিকাটা আসে?"
          },
          {
            "en": "The land that grows nothing and the rope that is cut point to the second half. As-Sa'di speaks of rights of wealth and of the body, and 'Ata' of joining his people in giving when calamity strikes; thanks, on their glosses, is something paid out and not only felt. The verse spoke to its listener as man, and the graves and breasts of 100:9 and 100:10 say when the account is opened. The time to keep both lists, and to pay what is owed, is before that.",
            "bn": "যে জমিতে কিছু জন্মায় না আর যে রশি কেটে ফেলা হয়েছে, দুটি ছবিই দ্বিতীয় অর্ধেকের দিকে ইশারা করে। সা'দী বলেন সম্পদের হক আর শরীরের হকের কথা। আতা বলেন বিপদে নিজের লোকদের সঙ্গে মিলে দেওয়ার কথা। তাঁদের ব্যাখ্যায় শোকর কেবল মনের অনুভূতি নয়, হাত খুলে আদায় করার জিনিস। আয়াত তার শ্রোতাকে ডেকেছে মানুষ বলে। আর ১০০:৯ ও ১০০:১০ আয়াতের কবর আর বুক জানিয়ে দেয়, হিসাবের খাতা কবে খোলা হবে। দুটি তালিকা রাখার আর পাওনা আদায়ের সময় তার আগেই।"
          }
        ]
      }
    ]
  },
  "100:8": {
    "sections": [
      {
        "h": {
          "en": "The Second Charge Against Man",
          "bn": "মানুষের বিরুদ্ধে দ্বিতীয় অভিযোগ"
        },
        "p": [
          {
            "en": "Wa innahu li-hubbi al-khayri la-shadid: and indeed he is, in love of al-khayr, intense. These four Arabic words bring the surah's second charge. The first, in 100:6, was that man is ungrateful to his Lord; this verse says what he holds on to instead. At-Tabari restates it plainly: man is intense in love of wealth. The Muyassar, which glosses 100:6 to 100:8 as one group, closes with the same sentence, and al-Qurtubi, al-Baghawi, as-Sa'di and Ibn Kathir each gloss al-khayr as al-mal, wealth.",
            "bn": "ওয়া ইন্নাহু লি-হুব্বিল খাইরি লা-শাদীদ: আর নিশ্চয় সে আল-খায়রের ভালোবাসায় বড়ই কঠিন। আরবির এই চারটি শব্দে সূরাটি মানুষের বিরুদ্ধে দ্বিতীয় অভিযোগ তুলেছে। প্রথমটি ছিল ১০০:৬ আয়াতে: মানুষ তার রবের প্রতি অকৃতজ্ঞ। এবারের কথা, কৃতজ্ঞতার বদলে সে কী আঁকড়ে থাকে। তাবারী সোজা ভাষায় বলেন: মানুষ সম্পদের ভালোবাসায় বড়ই প্রবল। মুয়াসসার ১০০:৬ থেকে ১০০:৮ পর্যন্ত একই দলে ব্যাখ্যা করেছে, আর শেষ করেছে ঠিক এই বাক্য দিয়ে। কুরতুবী, বাগাভী, সা'দী ও ইবন কাসীর প্রত্যেকেই আল-খায়রের অর্থ করেছেন আল-মাল, অর্থাৎ ধনসম্পদ।"
          },
          {
            "en": "Why should wealth carry the name of the good? Ma'arif al-Qur'an explains that khayr literally means any good thing, and that Arabic usage came to apply it to wealth, as if wealth were the very shape of benefit. The commentators' proof text is 2:180, on bequests: in taraka khayran, if he leaves behind khayr. At-Tabari reports that Ibn Zayd glossed al-khayr here as ad-dunya, this world, and recited that verse. Ibn Wahb, who narrates from him, asked whether khayr there meant wealth. He answered: yes, and what is it but wealth?",
            "bn": "সম্পদের নাম 'ভালো' হলো কেন? মাআরিফুল কুরআন বুঝিয়ে বলে, খায়রের আক্ষরিক অর্থ যেকোনো ভালো জিনিস। আরবি ভাষার প্রচলনে শব্দটি সম্পদের জন্য বসে গেছে, যেন সম্পদই উপকারের মূর্ত রূপ। তাফসীরকারদের দলিল ২:১৮০ আয়াত, অসিয়তের বিধান: ইন তারাকা খাইরান, যদি সে খায়র রেখে যায়। তাবারী জানান, ইবন যায়দ এ আয়াতে আল-খায়রের অর্থ করেছেন আদ-দুনইয়া, এই দুনিয়া, তারপর ওই আয়াতটি পড়েছেন। তাঁর কাছ থেকে বর্ণনাকারী ইবন ওয়াহব জিজ্ঞেস করলেন, সেখানে খায়র মানে কি সম্পদ? তিনি বললেন: হ্যাঁ, সম্পদ ছাড়া আর কী?"
          },
          {
            "en": "Ma'arif al-Qur'an sums up what the oaths have produced so far. Having sworn by the horses, the surah states two things about man: he is ungrateful, a blamer of his Lord who remembers misfortunes and forgets favours, and he is passionate in his love of wealth. Both, it says, are evils by reason and by the Shari'ah, and the surah warns against them. Al-Qurtubi adds a line of poetry by 'Adi in which souls go seeking al-khayr, to show the word used this way in Arabic speech.",
            "bn": "শপথগুলো এ পর্যন্ত কী সামনে এনেছে, মাআরিফুল কুরআন তার সারসংক্ষেপ দেয়। ঘোড়ার শপথ করার পর সূরাটি মানুষ সম্পর্কে দুটি কথা বলে। এক, সে অকৃতজ্ঞ, রবের বিরুদ্ধে অভিযোগকারী, বিপদ মনে রাখে আর অনুগ্রহ ভুলে যায়। দুই, সম্পদের ভালোবাসায় সে প্রবল। মাআরিফুলের ভাষায়, দুটোই যুক্তিতেও মন্দ, শরীয়তেও মন্দ, আর সূরাটি এ দুটি থেকেই সতর্ক করছে। কুরতুবী আদী নামের এক কবির একটি পঙক্তি উদ্ধৃত করেন, যেখানে মানুষের মন আল-খায়রের খোঁজে ছোটে। আরবদের মুখে শব্দটি যে এ অর্থেই চলত, পঙক্তিটি তারই নমুনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Named in the Hearer's Words",
          "bn": "শ্রোতার মুখের নামেই"
        },
        "p": [
          {
            "en": "Ibn Zayd did not stop at the gloss. In at-Tabari's report he goes on: it may be unlawful, but people count it good, so Allah called it good, because people call it good in this world, though it may be foul. He gives a parallel in the other direction. In 3:174 the believers returned with blessing and bounty from Allah, lam yamsashum su', no harm touched them; Ibn Zayd says the harm meant there is fighting in the path of Allah, which is not harm with Allah, but people call it harm.",
            "bn": "ইবন যায়দ শুধু অর্থ বলে থামেননি। তাবারীর বর্ণনায় তিনি আরও বলেন: এ সম্পদ হারামও হতে পারে, কিন্তু মানুষ একে ভালো বলে গণ্য করে। তাই আল্লাহ একে ভালো নামে ডেকেছেন, কারণ দুনিয়াতে মানুষ একে ভালোই বলে, যদিও তা নাপাকও হতে পারে। এরপর তিনি উল্টো দিকের একটি দৃষ্টান্ত দেন। ৩:১৭৪ আয়াতে মুমিনরা আল্লাহর নিয়ামত ও অনুগ্রহ নিয়ে ফিরে এলেন, লাম ইয়ামসাসহুম সূ', কোনো অনিষ্ট তাঁদের স্পর্শ করেনি। ইবন যায়দ বলেন, সেখানে অনিষ্ট মানে আল্লাহর পথে লড়াই। আল্লাহর কাছে তা অনিষ্ট নয়, কিন্তু মানুষ একে অনিষ্টই বলে।"
          },
          {
            "en": "Al-Qurtubi carries the same observation from Ibn Zayd: Allah named wealth good though it may be evil and unlawful, because people count it good, and He named fighting harm, as people name it. On this gloss the word al-khayr is the hearer's own label, and the verse uses it to describe him. Ma'arif al-Qur'an makes the same caution from another side: some wealth draws a person into untold misery, all wealth gained unlawfully will be so in the Hereafter, and even in this world wealth can turn into a burden.",
            "bn": "কুরতুবীও ইবন যায়দ থেকে একই কথা এনেছেন: সম্পদ মন্দ ও হারাম হতে পারে, তবু আল্লাহ একে ভালো নাম দিয়েছেন, কারণ মানুষ একে ভালো মনে করে। আর লড়াইকে অনিষ্ট বলেছেন, যেমন মানুষ বলে থাকে। এই ব্যাখ্যা অনুযায়ী আল-খায়র নামটি শ্রোতার নিজেরই দেওয়া, আর আয়াতটি সেই নাম দিয়েই তাকে চিনিয়ে দিচ্ছে। মাআরিফুল কুরআন অন্য দিক থেকে একই সতর্কতা দেয়। কিছু সম্পদ মানুষকে অশেষ দুর্ভোগে ফেলে। হারাম পথে কামানো সব সম্পদের পরিণাম আখিরাতে এমনই হবে। আর দুনিয়াতেও সম্পদ কখনো কখনো বোঝা হয়ে দাঁড়ায়।"
          },
          {
            "en": "This is worth holding on to before reading further. The verse does not call wealth evil, and it does not call it good in itself. It names the thing as its lover sees it, and then, through the verses that follow, sets that view beside the Day when what is in the graves is brought out. The question the word leaves is not whether wealth is good, but whether the love of it has made a person forget the Giver.",
            "bn": "সামনে এগোনোর আগে কথাটা মনে রাখা ভালো। আয়াতটি সম্পদকে মন্দ বলেনি, আবার নিজে থেকে ভালো বলেও রায় দেয়নি। যে সম্পদ ভালোবাসে, সে যে চোখে দেখে, আয়াত জিনিসটাকে সেই নামেই ডেকেছে। তারপর পরের আয়াতগুলোতে সেই দৃষ্টিকে দাঁড় করিয়েছে সেই দিনের পাশে, যেদিন কবরের ভেতরের সবকিছু বের করে আনা হবে। শব্দটি তাই প্রশ্ন রেখে যায়: সম্পদ ভালো কি না, সেটা আসল কথা নয়। আসল কথা হলো, এর ভালোবাসা কি মানুষকে দাতার কথা ভুলিয়ে দিয়েছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Strong in Love, Tight in Hand",
          "bn": "ভালোবাসায় প্রবল, হাতে কৃপণ"
        },
        "p": [
          {
            "en": "The last word, la-shadid, is where the commentators divide. One reading takes shadid as strong. Al-Qurtubi gives it as his own gloss: strong in his love of wealth. As-Sa'di says: much in love of wealth. At-Tabari reports it from a group, others said: it means strong. Al-Baghawi gives it second, introduced with it was said: he is strong in love of al-khayr, that is, intense in love of wealth. On this reading the verse measures the love itself.",
            "bn": "শেষ শব্দ লা-শাদীদে এসে তাফসীরকারদের পথ দুই ভাগ হয়ে যায়। একটি ব্যাখ্যায় শাদীদ মানে শক্তিশালী, প্রবল। কুরতুবী নিজের ব্যাখ্যা হিসেবে এটাই দেন: সম্পদের ভালোবাসায় সে প্রবল। সা'দী বলেন: সম্পদকে সে খুব বেশি ভালোবাসে। তাবারী এটি একদল থেকে বর্ণনা করেন: অন্যরা বলেছেন, এর অর্থ শক্তিশালী। বাগাভী এটি দ্বিতীয় স্থানে রাখেন, 'বলা হয়েছে' কথাটি দিয়ে: আল-খায়রের ভালোবাসায় সে শক্ত, মানে সম্পদের ভালোবাসায় প্রবল। এই পাঠে আয়াতটি মাপছে ভালোবাসার মাত্রা।"
          },
          {
            "en": "The other reading takes shadid as stingy. At-Tabari reports it from some Basran scholars of Arabic: because of love of al-khayr he is shadid, that is, a miser, for the miser is called shadid and mutashaddid. They cited a line of Tarafah ibn al-'Abd about death choosing among souls and picking out the choicest wealth of the tight-fisted miser. Al-Baghawi puts this reading first: shadid means bakhil, stingy, so that love of wealth makes him a miser. Al-Qurtubi gives it after his own gloss, as it was said, with the same line of Tarafah.",
            "bn": "অন্য ব্যাখ্যায় শাদীদ মানে কৃপণ। তাবারী এটি বসরার কয়েকজন আরবি ভাষাবিদ থেকে বর্ণনা করেন: আল-খায়রের ভালোবাসার কারণে সে শাদীদ, অর্থাৎ কৃপণ। কৃপণকে আরবিতে শাদীদ ও মুতাশাদ্দিদ বলা হয়। তাঁরা প্রমাণ হিসেবে তারাফা ইবনুল আবদের একটি পঙক্তি আনেন। সেখানে মৃত্যু মানুষের প্রাণ বেছে বেছে নেয়, আর হাতটান কৃপণের সবচেয়ে প্রিয় সম্পদটাও তুলে নেয়। বাগাভী এই ব্যাখ্যাকেই প্রথমে রাখেন: শাদীদ মানে বাখীল, কৃপণ, সম্পদের ভালোবাসাই তাকে কৃপণ বানায়। কুরতুবী নিজের ব্যাখ্যার পরে 'বলা হয়েছে' দিয়ে এটি আনেন, সঙ্গে সেই পঙক্তিটিও।"
          },
          {
            "en": "Ibn Kathir sets the two side by side and does not rank them. There are two views, he writes: that he is intense in his love of wealth, and that he is covetous and stingy out of love of wealth. Then he adds: both are correct. So the commentators who name a preference lean different ways, al-Qurtubi and as-Sa'di towards the strength of the love and al-Baghawi towards the miserliness, while Ibn Kathir accepts both. This study keeps each view with its holders.",
            "bn": "ইবন কাসীর দুটোকে পাশাপাশি রাখেন, কোনোটিকে আগে-পিছে করেন না। তিনি লেখেন, এখানে দুটি মত: এক, সম্পদের ভালোবাসায় সে প্রবল। দুই, সম্পদের ভালোবাসা থেকেই সে লোভী ও কৃপণ। তারপর যোগ করেন: দুটোই সঠিক। তাহলে যাঁরা কোনো দিকে ঝোঁক দেখিয়েছেন, তাঁরা দুই দিকে গেছেন। কুরতুবী ও সা'দী ভালোবাসার প্রবলতার দিকে, বাগাভী কৃপণতার দিকে, আর ইবন কাসীর দুটোকেই গ্রহণ করেছেন। এই আলোচনা প্রতিটি মতকে তার ধারকের নামসহ রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Love Was Moved",
          "bn": "ভালোবাসা যেখানে সরে এল"
        },
        "p": [
          {
            "en": "The two readings also read the small word li, before hubb, differently. On the Basran reading at-Tabari reports, li means min ajl, because of: because of love of al-khayr he is stingy. Al-Baghawi spells it out in the same words, that he is a miser for the sake of love of wealth. On the other reading the li simply ties the intensity to its object, so that he is strong in love of al-khayr, and the verse says how much he loves, not what the love does to his hand.",
            "bn": "হুব্বের আগে যে ছোট্ট লি, দুই ব্যাখ্যা সেটাকেও দুইভাবে পড়ে। তাবারীর উদ্ধৃত বসরার ব্যাখ্যায় লি মানে মিন আজলি, কারণে: আল-খায়রের ভালোবাসার কারণে সে কৃপণ। বাগাভীও একই শব্দে খুলে বলেন, সম্পদের ভালোবাসার খাতিরেই সে কৃপণ। অন্য ব্যাখ্যায় লি শুধু প্রবলতাকে তার বিষয়ের সঙ্গে জুড়ে দেয়: আল-খায়রের ভালোবাসায় সে প্রবল। তখন আয়াতটি বলছে সে কতটা ভালোবাসে, ভালোবাসা তার হাতকে কী করে, তা নয়।"
          },
          {
            "en": "Al-Qurtubi names al-Farra' for a point of word order, and at-Tabari gives it from some Kufan grammarians. The plain order would be wa innahu la-shadidu hubbi al-khayr, intense in love of al-khayr. Love was brought forward, so after shadid it was dropped from the end, since it had already been mentioned, and to keep the verse endings. Their parallel is 14:18, ashes on which the wind blows hard fi yawmin 'asif, on a stormy day: storminess belongs to the wind, not the day, as if it said a day stormy of wind.",
            "bn": "শব্দের ক্রম নিয়ে কুরতুবী ফাররার নাম উল্লেখ করেন, আর তাবারী একই কথা আনেন কুফার কয়েকজন ব্যাকরণবিদ থেকে। স্বাভাবিক ক্রম হতো: ওয়া ইন্নাহু লা-শাদীদু হুব্বিল খাইর, আল-খায়রের ভালোবাসায় সে প্রবল। ভালোবাসার কথা আগে চলে এসেছে, তাই শাদীদের পরে শেষ থেকে তা বাদ পড়েছে। একবার তো উল্লেখ হয়েই গেছে, আর আয়াতের শেষের ছন্দও রাখতে হবে। তাঁদের দৃষ্টান্ত ১৪:১৮ আয়াত: ছাই, যার উপর দিয়ে প্রবল বাতাস বয়ে যায়, ফী ইয়াওমিন আসিফ, ঝড়ের দিনে। ঝড়ো হওয়া বাতাসের গুণ, দিনের নয়। যেন বলা হয়েছে: বাতাসে ঝড়ো এক দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun Without Dispute",
          "bn": "যে সর্বনামে মতভেদ নেই"
        },
        "p": [
          {
            "en": "Wa innahu, and indeed he: al-Qurtubi says the he here is man, min ghayr khilaf, without any disagreement. Al-Baghawi and as-Sa'di gloss it the same way, simply, man. Al-Baghawi adds something on 100:11 that reaches back to this verse. When the surah later says their Lord, in the plural, he explains that the pronoun is plural because al-insan is the name of a kind. The he who loves wealth so intensely is the human kind, which is why the surah can turn to them.",
            "bn": "ওয়া ইন্নাহু, আর নিশ্চয় সে: কুরতুবী বলেন, এখানে 'সে' মানে মানুষ, মিন গাইরি খিলাফ, কোনো মতভেদ ছাড়াই। বাগাভী ও সা'দীও সোজাসুজি একই অর্থ করেন: মানুষ। ১০০:১১ আয়াতে বাগাভী এমন একটি কথা যোগ করেন, যা এই আয়াত পর্যন্ত পৌঁছায়। সূরাটি পরে বহুবচনে বলে, তাদের রব। বাগাভী বুঝিয়ে দেন, সর্বনাম বহুবচন কারণ আল-ইনসান গোটা মানবজাতির নাম। সম্পদকে এত তীব্রভাবে যে ভালোবাসে, সে মানবজাতি। তাই সূরাটি একবচন থেকে বহুবচনে যেতে পারে।"
          },
          {
            "en": "The verse just before is a different matter. In 100:7, wa innahu 'ala dhalika la-shahid, the he is disputed: Ibn Kathir reports Qatadah and Sufyan ath-Thawri taking it as Allah, and Muhammad ibn Ka'b al-Qurazi taking it as man, a witness against himself; the Muyassar takes man. The study of 100:6 sets out both, and this one keeps them both without choosing. At-Tabari, who follows Qatadah, draws a consequence for 100:8 that the next paragraph explains.",
            "bn": "ঠিক আগের আয়াতের ব্যাপারটা আলাদা। ১০০:৭ আয়াতে, ওয়া ইন্নাহু আলা যালিকা লা-শাহীদ, 'সে' কে, তা নিয়ে মতভেদ আছে। ইবন কাসীর জানান, কাতাদা ও সুফইয়ান সাওরী এর অর্থ করেছেন আল্লাহ। আর মুহাম্মাদ ইবন কা'ব কুরাযী অর্থ করেছেন মানুষ, যে নিজের বিরুদ্ধে নিজেই সাক্ষী। মুয়াসসারও মানুষ অর্থ নিয়েছে। ১০০:৬ আয়াতের আলোচনায় দুটো মতই এসেছে, আর এখানেও কোনোটিকে বেছে না নিয়ে দুটোই রাখা হলো। কাতাদার অনুসারী তাবারী এ থেকে ১০০:৮ আয়াতের জন্য একটি সিদ্ধান্ত টানেন, পরের অনুচ্ছেদে তা বলা হলো।"
          },
          {
            "en": "At-Tabari gives the passage in its sense order: man is ungrateful to his Lord, and he is intense in love of al-khayr, and Allah is a witness to that. The witness verse, he says, was placed earlier while its meaning comes later, set as an interjection between 100:6 and 100:8. He cites Qatadah: this is among the forward-placed parts of speech, and Allah is witness that man is intense in love of al-khayr. On this reading the love of wealth is not hidden; it happens before a Witness.",
            "bn": "তাবারী অংশটি অর্থের ক্রমে সাজিয়ে দেন: মানুষ তার রবের প্রতি অকৃতজ্ঞ, আল-খায়রের ভালোবাসায় সে প্রবল, আর আল্লাহ এর সাক্ষী। তাঁর মতে সাক্ষীর আয়াতটি আগে বসানো হয়েছে, কিন্তু এর অর্থ পরে আসার। ১০০:৬ ও ১০০:৮ আয়াতের মাঝখানে এটি একটি অন্তর্বর্তী বাক্য। তিনি কাতাদার কথা উদ্ধৃত করেন: এটি বাক্যের আগে-আনা অংশগুলোর একটি, আর আল্লাহ সাক্ষী যে মানুষ আল-খায়রের ভালোবাসায় প্রবল। এই পাঠে সম্পদের ভালোবাসা গোপন কিছু নয়। তা ঘটছে এক সাক্ষীর চোখের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Inside the Boat",
          "bn": "নৌকার ভেতরে পানি"
        },
        "p": [
          {
            "en": "As-Sa'di names what the love costs. His love of wealth, he writes, is what led him to abandon the rights he owed; he put his soul's desire before the right of his Lord, and all this because he confined his sight to this world and grew heedless of the Hereafter. Ma'arif al-Qur'an adds a balance: wealth is the axis of human needs, and the Shari'ah permits earning it and even requires it to the extent of need. What the verse condemns is a love that makes a person neglect obligations, or the love of wealth settling in the heart.",
            "bn": "এই ভালোবাসার দাম কী, সা'দী তা বলে দেন। তাঁর ভাষায়, সম্পদের ভালোবাসাই তাকে নিজের উপর ওয়াজিব হকগুলো ছেড়ে দিতে বাধ্য করেছে। রবের হকের আগে সে নিজের মনের চাহিদাকে বসিয়েছে। আর এসবের মূলে, সে তার দৃষ্টি এই দুনিয়াতেই আটকে রেখেছে, আখিরাত থেকে গাফেল হয়েছে। মাআরিফুল কুরআন এখানে ভারসাম্য যোগ করে। সম্পদ মানুষের প্রয়োজনের কেন্দ্র। শরীয়ত তা উপার্জনের অনুমতি দিয়েছে, এমনকি প্রয়োজন পরিমাণে উপার্জন ফরজও করেছে। আয়াত যার নিন্দা করছে, তা হলো এমন ভালোবাসা যা দায়িত্ব ভুলিয়ে দেয়, অথবা অন্তরে সম্পদের ভালোবাসা জেঁকে বসা।"
          },
          {
            "en": "Ma'arif al-Qur'an pictures the right relation through medicine: a sick person takes it, even undergoes surgery, out of need, without his heart becoming attached to it. So a believer earns wealth as Allah commands, to the extent of need, keeps it, looks after it and spends it where needed, with his heart unattached. It quotes a line of Rumi: water beneath the boat carries it along, and water inside the boat sinks it. Wealth around the heart serves it; wealth that seeps into the heart drowns it.",
            "bn": "সঠিক সম্পর্কটা মাআরিফুল কুরআন বোঝায় ওষুধের উদাহরণ দিয়ে। অসুস্থ মানুষ ওষুধ খায়, দরকার হলে অস্ত্রোপচারও করায়, কিন্তু প্রয়োজনের খাতিরে। ওষুধের প্রতি তার মনে টান জন্মায় না। মুমিনও তেমনি আল্লাহর হুকুম মেনে প্রয়োজন পরিমাণে সম্পদ উপার্জন করবে, জমাবে, দেখাশোনা করবে, দরকারের জায়গায় খরচ করবে, কিন্তু মন তাতে বাঁধা পড়বে না। এখানে রুমীর একটি পঙক্তি উদ্ধৃত হয়েছে: নৌকার নিচের পানি নৌকাকে ভাসিয়ে নেয়, আর নৌকার ভেতরে ঢোকা পানি তাকে ডুবিয়ে দেয়। সম্পদ অন্তরের চারপাশে থাকলে কাজে আসে। অন্তরের ভেতরে ঢুকে পড়লে তাকে ডুবিয়ে মারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Graves Overturned, Breasts Sifted",
          "bn": "কবর ওলটপালট, অন্তর বাছাই"
        },
        "p": [
          {
            "en": "As-Sa'di closes his gloss on this verse by saying that Allah therefore urges him to fear the Day of the threat, and on 100:9 he calls him this deluded man. Does he not know, when bu'thira what is in the graves? At-Tabari glosses it as stirred up, the dead brought out, and notes a report that 'Abdullah's copy read buhitha, searched out; al-Qurtubi gives Abu 'Ubaydah: ba'thartu the goods, I turned their bottom to the top. Wa hussila what is in the breasts: sorted and laid bare, its good and evil, at-Tabari and al-Baghawi say; Ibn 'Abbas said brought out.",
            "bn": "সা'দী এই আয়াতের ব্যাখ্যা শেষ করেন এই বলে যে, এ কারণেই আল্লাহ তাকে প্রতিশ্রুত দিনের ভয় দেখিয়ে সজাগ করছেন। আর ১০০:৯ আয়াতে তাকে বলেন, এই প্রতারিত লোকটি। সে কি জানে না, যখন বু'সিরা, কবরে যা আছে? তাবারী ব্যাখ্যা করেন: খুঁড়ে তোলা হবে, মৃতদের বের করে আনা হবে। তিনি একটি বর্ণনা উল্লেখ করেন যে আবদুল্লাহর মুসহাফে পাঠ ছিল বুহিসা, খুঁজে বের করা হবে। কুরতুবী আবু উবায়দা থেকে আনেন: বা'সারতুল মাতা', মালপত্রের নিচটা উপরে তুলে দিলাম। ওয়া হুসসিলা, অন্তরে যা আছে: তাবারী ও বাগাভী বলেন, তার ভালো-মন্দ বাছাই করে প্রকাশ করা হবে। ইবন আব্বাস বলেছেন: বের করে আনা হবে।"
          },
          {
            "en": "As-Sa'di puts 100:10 most sharply: what lay hidden in the breasts becomes plain, the secret public and the inward outward. Then 100:11: their Lord, that Day, is fully aware of them. Why that Day, when He always knows? Al-Qurtubi answers that He knows them on that Day and on every other, but the meaning is that He recompenses them then. Al-Baghawi relays the same from az-Zajjaj, and as-Sa'di says the Day is singled out because the point is recompense, which arises from Allah's knowledge.",
            "bn": "১০০:১০ আয়াতকে সা'দী সবচেয়ে ধারালোভাবে বলেন: অন্তরে যা লুকানো ছিল তা প্রকাশ হয়ে যাবে, গোপন কথা হবে প্রকাশ্য, ভেতরের জিনিস বাইরে চলে আসবে। তারপর ১০০:১১: সেদিন তাদের রব তাদের সম্পর্কে পুরোপুরি অবহিত। প্রশ্ন জাগে, তিনি তো সবসময়ই জানেন, তবে সেদিনের কথা কেন? কুরতুবীর উত্তর: সেদিনও জানেন, অন্য সব দিনেও জানেন, তবে এখানে অর্থ হলো সেদিন তিনি তাদের প্রতিদান দেবেন। বাগাভী যাজ্জাজ থেকে একই কথা আনেন। সা'দী বলেন, দিনটিকে আলাদা করে বলা হয়েছে, কারণ উদ্দেশ্য প্রতিদান, যা আল্লাহর জ্ঞান থেকেই আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Loving Less, Paying What Is Owed",
          "bn": "টান কমিয়ে পাওনা মিটিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "None of the fetched tafsirs attaches a hadith to this verse, and this study cites none. The verse describes a trait of the human kind; it hands no reader a verdict on anyone else's heart or wallet. Its question is turned on the listener, and the surah has already said why it matters: the thing he calls good, he loves with an intensity that, in as-Sa'di's words, pushes aside the rights he owes, while in at-Tabari's reading a Witness looks on.",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, এই আলোচনাও কোনো হাদীস উদ্ধৃত করছে না। আয়াতটি মানবজাতির একটি স্বভাবের বর্ণনা দেয়। অন্য কারও অন্তর বা টাকার থলি নিয়ে রায় দেওয়ার অনুমতি এটি কোনো পাঠককে দেয় না। এর প্রশ্ন শ্রোতার নিজের দিকে ফেরানো। কেন জরুরি, সূরাটি আগেই বলেছে: যাকে সে ভালো বলে, তাকে এত তীব্রভাবে ভালোবাসে যে, সা'দীর ভাষায়, নিজের উপর থাকা হকগুলোই পেছনে পড়ে যায়। আর তাবারীর পাঠে এক সাক্ষী সবকিছু দেখছেন।"
          },
          {
            "en": "The remedy the commentators point to is not poverty. Ma'arif al-Qur'an allows earning, saving and caring for wealth, and asks only that it stay outside the heart. A reader can test where the water is: when a right falls due, the zakah, a debt, a parent's need, does the hand open, or does the love argue first? The breasts will be sifted on the Day of 100:10. Keeping the love small and the payments on time is work for the days before it.",
            "bn": "তাফসীরকাররা যে প্রতিকারের দিকে ইঙ্গিত করেন, তা দারিদ্র্য নয়। মাআরিফুল কুরআন উপার্জন, সঞ্চয়, সম্পদের দেখভাল সবই অনুমোদন করে। শুধু চায়, সম্পদ যেন অন্তরের বাইরে থাকে। পানি কোথায় ঢুকেছে, পাঠক নিজেই যাচাই করতে পারেন। যখন কোনো হক পরিশোধের সময় আসে, যাকাত, ঋণ, বাবা-মায়ের প্রয়োজন, তখন কি হাত খুলে যায়? নাকি ভালোবাসা আগে তর্ক জুড়ে দেয়? ১০০:১০ আয়াতের দিনে অন্তর বাছাই করা হবে। টান ছোট রাখা আর পাওনা সময়মতো মিটিয়ে দেওয়া, এ কাজ তার আগের দিনগুলোর।"
          }
        ]
      }
    ]
  },
  "100:9": {
    "sections": [
      {
        "h": {
          "en": "Three Verdicts, Then a Question",
          "bn": "তিন রায়ের পর এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The three verses before it are statements, each driven home with inna at the start and la- at the end: man is ungrateful to his Lord, he is himself a witness to it, and he is intense in his love of wealth. Then the mode changes. A-fa-la ya'lamu: does he not, then, know? Ibn Kathir, in the abridged English, marks the turn. Allah now encourages abstinence from worldly things and striving for the Hereafter, and tells what the situation will be after this present condition, and what horrors man will face.",
            "bn": "এর আগের তিনটি আয়াত ঘোষণা, প্রতিটির শুরুতে ইন্না আর শেষে লা- দিয়ে কথাটা পাকা করা হয়েছে। মানুষ তার রবের প্রতি অকৃতজ্ঞ, সে নিজেই এর সাক্ষী, আর সম্পদের ভালোবাসায় সে প্রচণ্ড। এরপর সুর বদলে যায়। আফালা ইয়া'লামু: তবে কি সে জানে না? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই মোড় ঘোরাটা চিহ্নিত করে। আল্লাহ এখন দুনিয়ার প্রতি অনাসক্তি আর আখিরাতের জন্য চেষ্টার দিকে উৎসাহ দিচ্ছেন। এই বর্তমান অবস্থার পরে কী দশা হবে, আর মানুষকে কী কী বিভীষিকার মুখোমুখি হতে হবে, তা-ও জানিয়ে দিচ্ছেন।"
          },
          {
            "en": "As-Sa'di restates the opening words as halla ya'lamu, why does he not know, a form that presses rather than inquires. At-Tabari keeps the question and fills in its subject: does this man, the one of this description, not know? The verse itself is seven Arabic words, and it does not finish its thought. It names a moment, when what is in the graves is scattered, and stops there. The pause does work of its own. The hearer is left holding the moment before he is told what it means.",
            "bn": "সা'দী শুরুর শব্দগুলো নতুন করে বলেন হাল্লা ইয়া'লামু, কেন সে জানে না। এ ধরন প্রশ্ন করার চেয়ে বেশি তাগাদা দেয়। তাবারী প্রশ্নটা রেখেই তার কর্তা বসিয়ে দেন: এই মানুষটি, যার এই বর্ণনা দেওয়া হলো, সে কি জানে না? আয়াতটি আরবিতে মাত্র সাতটি শব্দ, আর নিজের কথা সে শেষ করে না। একটা মুহূর্তের নাম নেয়, যখন কবরে যা আছে তা ওলটপালট করা হবে, তারপর থেমে যায়। এই থেমে যাওয়ারও একটা কাজ আছে। মুহূর্তটার অর্থ জানার আগেই শ্রোতাকে সেটা হাতে নিয়ে দাঁড়িয়ে থাকতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked of Whom, About What",
          "bn": "প্রশ্ন কাকে, কী নিয়ে"
        },
        "p": [
          {
            "en": "The commentators fill the verb's unnamed subject in slightly different words, and the differences are worth hearing. At-Tabari has this man whose description has just been given; al-Baghawi says simply this man; al-Qurtubi widens it to the son of Adam. As-Sa'di is the sharpest: this deluded man, al-mughtarr, a man who has been taken in. Who exactly al-insan is in this surah, every person or the disbeliever, was set out in the study of 100:6 and is not repeated here.",
            "bn": "ক্রিয়ার যে কর্তার নাম আয়াতে নেই, তাফসীরকারেরা তাকে একটু ভিন্ন ভিন্ন শব্দে বসান, আর পার্থক্যগুলো শোনার মতো। তাবারীর কাছে সে এই মানুষ, যার বর্ণনা এইমাত্র দেওয়া হলো। বাগাভী শুধু বলেন, এই মানুষ। কুরতুবী পরিসর বাড়িয়ে বলেন, আদম সন্তান। সবচেয়ে ধারালো সা'দী: এই প্রতারিত লোকটি, আল-মুগতার্র, যে ধোঁকায় পড়ে আছে। এ সূরার আল-ইনসান আসলে কে, প্রত্যেক মানুষ নাকি কাফির, সে আলোচনা ১০০:৬ আয়াতের পাঠে এসেছে। এখানে তা আর দোহরানো হলো না।"
          },
          {
            "en": "The verb's object is left open as well. Does he not know what? The Muyassar supplies it: does man not know what awaits him when Allah brings the dead out of the graves for the reckoning and the recompense? Ma'arif al-Qur'an, in its rendering of the passage, adds the same thing in brackets: does he not then know what will happen. Ibn Kathir's English keeps the bare form, knows he not. The open object leaves room for each hearer to fill in whatever he has been putting off.",
            "bn": "ক্রিয়ার কর্মও খোলা রাখা হয়েছে। সে কী জানে না? মুয়াসসার শূন্যস্থানটা পূরণ করে: আল্লাহ যখন হিসাব আর প্রতিদানের জন্য মৃতদের কবর থেকে বের করবেন, তখন তার জন্য কী অপেক্ষা করছে, মানুষ কি তা জানে না? মাআরিফুল কুরআন অংশটির অনুবাদে বন্ধনীর ভেতরে একই কথা যোগ করে: তবে কি সে জানে না, কী ঘটবে। ইবন কাসীরের ইংরেজি সংস্করণ খালি রূপটাই রাখে: সে কি জানে না। কর্ম খোলা থাকায় প্রত্যেক শ্রোতা সেখানে বসাতে পারে, যে কাজটা সে এতদিন পিছিয়ে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stirred, Overturned and Searched",
          "bn": "নাড়া, উল্টানো, তল্লাশি"
        },
        "p": [
          {
            "en": "Bu'thira is a passive verb, and the commentators unpack it in layers. At-Tabari: what is in the graves is stirred up, the dead in them are brought out, and it is searched. Al-Qurtubi gives three verbs before the result: stirred, overturned and searched, and so what was in them is brought out. Al-Baghawi is shorter: stirred and brought out. Ibn Kathir in Arabic gives only the result, that what is in them of the dead is brought out, and his abridged English says the same.",
            "bn": "বু'সিরা কর্মবাচ্য ক্রিয়া, আর তাফসীরকারেরা একে স্তরে স্তরে খোলেন। তাবারীর ব্যাখ্যা: কবরে যা আছে তা নাড়ানো হবে, ভেতরের মৃতদের বের করা হবে, আর তল্লাশি চালানো হবে। কুরতুবী ফলাফলের আগে তিনটি ক্রিয়া আনেন: নাড়ানো হবে, উল্টানো হবে, খোঁজা হবে, আর এভাবে ভেতরে যা ছিল বের করে আনা হবে। বাগাভী আরও সংক্ষেপে বলেন: নাড়ানো হবে আর বের করা হবে। ইবন কাসীর আরবিতে শুধু ফলটুকু বলেন, ভেতরে যত মৃত আছে বের করে আনা হবে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে।"
          },
          {
            "en": "As-Sa'di and the Muyassar name the one who acts, whom the passive verb leaves unnamed: Allah brings the dead out of their graves. They also name the purpose. As-Sa'di says it is for their gathering and their raising, li-hashrihim wa nushurihim; the Muyassar says it is for the reckoning and the recompense. Al-Qurtubi relays from Muhammad ibn Ka'b a short gloss that ties the verb to its hour: that is when they are raised.",
            "bn": "কর্মবাচ্য ক্রিয়া যাঁর নাম নেয় না, সা'দী আর মুয়াসসার তাঁর নাম স্পষ্ট বলেন: আল্লাহ মৃতদের তাদের কবর থেকে বের করবেন। উদ্দেশ্যও তাঁরা বলে দেন। সা'দীর ভাষায় তা লি-হাশরিহিম ওয়া নুশূরিহিম, তাদের একত্র করা আর পুনরুত্থানের জন্য। মুয়াসসার বলে, হিসাব আর প্রতিদানের জন্য। কুরতুবী মুহাম্মাদ ইবন কা'ব থেকে একটা ছোট ব্যাখ্যা আনেন, যা ক্রিয়াটিকে তার সময়ের সঙ্গে বেঁধে দেয়: এটা তখন, যখন তাদের ওঠানো হবে।"
          },
          {
            "en": "These readings do not compete. They describe one event from different distances: the ground disturbed, the dead brought up, the purpose behind it. Read together, they give the verb its full weight. Nothing in a grave stays where it was laid. What was put there and covered over, so that the living could stop looking at it, is turned up and brought out. The verse asks the man of the three charges to hold that picture in his mind while he still has his wealth in his hands.",
            "bn": "এ ব্যাখ্যাগুলোর মধ্যে কোনো বিরোধ নেই। একই ঘটনাকে এরা দেখে ভিন্ন ভিন্ন দূরত্ব থেকে: মাটি নাড়া খাচ্ছে, মৃতরা উঠে আসছে, আর এর পেছনে আছে একটা উদ্দেশ্য। সব একসঙ্গে পড়লে ক্রিয়াটি তার পুরো ভার পায়। কবরে যা রাখা হয়েছিল, কিছুই আর সেখানে থাকে না। যা মাটিচাপা দেওয়া হয়েছিল, যাতে জীবিতদের আর তাকাতে না হয়, তা উল্টে বের করে আনা হবে। যে লোকের বিরুদ্ধে তিনটি অভিযোগ, আয়াত তাকে বলে ছবিটা মনে ধরে রাখতে, যতক্ষণ সম্পদ এখনো তার হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ba'thara and Bahthara",
          "bn": "বা'সারা আর বাহসারা"
        },
        "p": [
          {
            "en": "At-Tabari says the people of interpretation took bu'thira as buhitha, searched, and gives a chain through Mu'awiya and 'Ali from Ibn 'Abbas glossing the word that way. The report of 'Abdullah's copy and Abu 'Ubayda's image of goods turned bottom to top were already given in the study of 100:8. At-Tabari then adds a point of language that is new here: the Arabs have two forms of this verb, ba'thara and bahthara, and their meaning is one.",
            "bn": "তাবারী বলেন, ব্যাখ্যাকারেরা বু'সিরা শব্দকে বুহিসা, অর্থাৎ তল্লাশি করা হবে, অর্থে বুঝেছেন। মুআবিয়া ও আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি এ অর্থের একটি বর্ণনাও আনেন। আবদুল্লাহর মুসহাফের বর্ণনা আর আবু উবায়দার মালপত্রের নিচটা উপরে তোলার উপমা ১০০:৮ আয়াতের পাঠে আগেই এসেছে। এরপর তাবারী ভাষার একটি কথা যোগ করেন, যা এখানে নতুন। আরবদের মুখে এ ক্রিয়ার দুটি রূপ আছে, বা'সারা আর বাহসারা, আর দুটির অর্থ একই।"
          },
          {
            "en": "Al-Qurtubi carries the second form into recitation. He relays al-Farra', who said he heard some Bedouins of the Banu Asad recite buhthira, with ha in place of 'ayn. Al-Qurtubi adds that al-Mawardi relays this from Ibn Mas'ud, and he closes: the two have the same meaning. The form is reported as heard and recorded; this study takes no position on its standing as a reading, and nothing in the meaning turns on it either way.",
            "bn": "দ্বিতীয় রূপটিকে কুরতুবী তিলাওয়াতের প্রসঙ্গে নিয়ে আসেন। তিনি ফাররার কথা আনেন। ফাররা বলেছেন, বনু আসাদের কিছু বেদুইনকে তিনি আইনের জায়গায় হা দিয়ে বুহসিরা পড়তে শুনেছেন। কুরতুবী যোগ করেন, মাওয়ার্দী এ পাঠ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেছেন। শেষে বলেন: দুটির অর্থ একই। রূপটি শোনা ও লিখে রাখা পাঠ হিসেবে বর্ণিত। কিরাআত হিসেবে এর মর্যাদা নিয়ে এ পাঠ কোনো অবস্থান নেয় না। আর যেভাবেই ধরা হোক, অর্থে কোনো বদল আসে না।"
          },
          {
            "en": "What the variant does is underline one strand of the verb. The form with ha and the gloss buhitha both lean toward searching. The graves are not only emptied but gone through. The verse that follows applies the same thoroughness to the breasts, 100:10, which the study of 100:8 treats. Between them, the two verses leave nowhere for anything to stay hidden, neither in the ground nor in the heart, and the man of the three charges is told so before the Day.",
            "bn": "এ ভিন্ন রূপ ক্রিয়াটির একটি দিককে জোর দিয়ে সামনে আনে। হা-যুক্ত রূপ আর বুহিসা ব্যাখ্যা, দুটোই ঝোঁকে তল্লাশির দিকে। কবর শুধু খালি করা হবে না, ভালো করে খুঁজেও দেখা হবে। পরের আয়াত ১০০:১০ একই খুঁটিনাটি দৃষ্টি ফেলে অন্তরের উপর, যার আলোচনা ১০০:৮ আয়াতের পাঠে আছে। দুই আয়াত মিলে কিছুই লুকিয়ে থাকার জায়গা রাখে না, মাটির নিচেও না, অন্তরের ভেতরেও না। আর তিনটি অভিযোগের সেই লোককে কথাটা জানিয়ে দেওয়া হচ্ছে দিনটি আসার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What, Not Who, Is Raised",
          "bn": "যারা নয়, যা আছে"
        },
        "p": [
          {
            "en": "The verse says ma fi l-qubur, what is in the graves. Elsewhere the Qur'an uses man, those who: wa anna Allaha yab'athu man fi l-qubur, and that Allah will raise those in the graves, 22:7. At-Tabari, al-Baghawi and Ibn Kathir all gloss the ma of this verse as the dead. None of the commentaries fetched for this verse remarks on the choice of word, and this study offers no explanation of its own. The reader can still notice that the verse says what.",
            "bn": "আয়াতে আছে মা ফিল কুবূর, কবরে যা আছে। কুরআনের অন্য জায়গায় এসেছে মান, যারা: ওয়া আন্নাল্লাহা ইয়াব'আসু মান ফিল কুবূর, আর আল্লাহ কবরে যারা আছে তাদের ওঠাবেন, ২২:৭। তাবারী, বাগাভী ও ইবন কাসীর তিনজনই এ আয়াতের মা শব্দকে মৃতদের অর্থে ব্যাখ্যা করেন। এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই শব্দ বাছাই নিয়ে কিছু বলে না। এ পাঠও নিজের দিক থেকে কোনো ব্যাখ্যা দেয় না। তবু পাঠক এটুকু লক্ষ করতে পারেন যে আয়াত বলছে, যা আছে।"
          },
          {
            "en": "The same verb appears in only one other place: wa idha l-quburu bu'thirat, and when the graves are overturned, 82:4. There the very next verse says what follows: a soul will know what it has put forth and kept back, 82:5. Al-'Adiyat asks, does he not know; al-Infitar says, then he will know. And the surah just before this one has the earth bringing out its burdens, 99:2, and people going forth to be shown their deeds, 99:6.",
            "bn": "এই ক্রিয়া কুরআনে আর মাত্র একটি জায়গায় এসেছে: ওয়া ইযাল কুবূরু বু'সিরাত, আর যখন কবরগুলো উল্টে দেওয়া হবে, ৮২:৪। ঠিক পরের আয়াত ৮২:৫ জানায় তারপর কী হবে: প্রত্যেকে জেনে নেবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে এসেছে। সূরা আদিয়াত প্রশ্ন করে, সে কি জানে না? সূরা ইনফিতার বলে, তখন সে জানবে। আর এর ঠিক আগের সূরায় পৃথিবী তার বোঝা বের করে দেয়, ৯৯:২, আর মানুষ বেরিয়ে আসে নিজেদের আমল দেখার জন্য, ৯৯:৬।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, Yet Not Heeded",
          "bn": "জানা আছে, মানা নেই"
        },
        "p": [
          {
            "en": "The question assumes the knowledge is within reach. The man of 100:6 to 100:8 has heard of graves and of a Day; what is missing is that the knowledge has not reached his conduct. As-Sa'di's word for him fits this: al-mughtarr is not someone uninformed but someone taken in. Ma'arif al-Qur'an draws the practical line from the passage. Retribution in the Hereafter, it says, will be meted out to each person in proportion to his deeds, good or bad, since Allah is well aware of them.",
            "bn": "প্রশ্নটা ধরে নেয়, জ্ঞানটা হাতের নাগালেই আছে। ১০০:৬ থেকে ১০০:৮ আয়াতের মানুষটি কবরের কথা শুনেছে, একটা দিনের কথাও শুনেছে। ঘাটতি অন্যখানে: সে জ্ঞান তার আচরণ পর্যন্ত পৌঁছায়নি। সা'দী তাকে যে শব্দে ডাকেন, তা এখানে খাপ খায়। আল-মুগতার্র মানে যে জানে না সে নয়, যে ধোঁকা খেয়েছে সে। মাআরিফুল কুরআন অংশটি থেকে বাস্তব শিক্ষাটা টেনে আনে। আখিরাতে প্রত্যেককে তার আমল অনুযায়ী প্রতিফল দেওয়া হবে, ভালো হোক বা মন্দ, কারণ আল্লাহ সে সম্পর্কে পুরোপুরি অবগত।"
          },
          {
            "en": "Therefore, Ma'arif says, it would be wise for man to abstain from ingratitude, and not to love wealth so violently, or sink so far into worldly riches, that he can no longer separate the good from the bad. That is the bridge from the charges to the graves. Read this way, the graves are not raised for fear's own sake. They are raised to loosen a grip: on the thanks withheld in 100:6 and on the wealth held so hard in 100:8.",
            "bn": "মাআরিফুল কুরআন বলে, তাই মানুষের জন্য বুদ্ধিমানের কাজ হলো অকৃতজ্ঞতা থেকে দূরে থাকা। সম্পদকে এমন উন্মত্তভাবে ভালোবাসা উচিত নয়, দুনিয়ার ধনে এতটা ডুবে যাওয়াও নয়, যাতে ভালো-মন্দ আলাদা করার ক্ষমতাই হারিয়ে যায়। অভিযোগ থেকে কবর পর্যন্ত সেতুটা এখানেই। এভাবে পড়লে কবরের কথা শুধু ভয় দেখানোর জন্য আসেনি। এসেছে মুঠো আলগা করতে। ১০০:৬ আয়াতে যে শোকর আটকে রাখা হয়েছিল, আর ১০০:৮ আয়াতে যে সম্পদ এত শক্ত করে ধরা ছিল, দুটোর উপর থেকেই।"
          },
          {
            "en": "Most believers would answer the verse's question at once: yes, I know. Taken as a reflection, that quick answer is exactly where the surah presses. Knowledge that can be recited at a funeral and set aside by the afternoon has not yet done what knowledge is for. The test the verse leaves is plain and uncomfortable. If I know that the ground will be turned and searched, what has that knowledge changed this week in how I give thanks, and in how I hold what I own?",
            "bn": "বেশিরভাগ মুমিন আয়াতের প্রশ্নের জবাব সঙ্গে সঙ্গেই দেবেন: হ্যাঁ, জানি। চিন্তার জায়গা থেকে দেখলে, সূরা চাপ দেয় ঠিক এই চটজলদি জবাবের উপর। যে জ্ঞান জানাজায় মুখে আওড়ানো যায়, আর বিকেল হতেই একপাশে সরিয়ে রাখা যায়, সে জ্ঞান এখনো তার আসল কাজটা করেনি। আয়াত যে পরীক্ষা রেখে যায়, তা সোজা এবং অস্বস্তিকর। মাটি উল্টে খোঁজা হবে, এ কথা যদি আমি জানি, তবে এ সপ্তাহে আমার শোকরে আর আমার জিনিস ধরে রাখার ধরনে সে জ্ঞান কী বদলেছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Most People, or the Disbeliever",
          "bn": "অধিকাংশ মানুষ, নাকি কাফির"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an pauses on a difficulty. The prophets, the friends of Allah and many of His righteous servants are free of these qualities: they acquire wealth lawfully, are grateful for it and spend it in Allah's way. Why, then, are the faults laid on man in general? Its answer is that most people have them, which does not mean that all do without exception; the upright are excluded from the general statement. Some scholars, it adds, restrict man here to unbelievers.",
            "bn": "মাআরিফুল কুরআন এখানে একটি প্রশ্নে থামে। নবীগণ, আল্লাহর ওলিরা আর তাঁর অনেক নেক বান্দা এসব দোষ থেকে মুক্ত। তাঁরা হালাল পথে সম্পদ উপার্জন করেন, তার জন্য শোকর আদায় করেন, আল্লাহর পথে খরচ করেন। তবে দোষগুলো সাধারণভাবে মানুষের ঘাড়ে চাপানো হলো কেন? জবাব হলো, অধিকাংশ মানুষের মধ্যে এগুলো আছে, তার মানে এই নয় যে ব্যতিক্রম ছাড়া সবার মধ্যে আছে। সৎ লোকেরা এ সাধারণ কথার বাইরে। মাআরিফুল কুরআন আরও বলে, কিছু আলিম এখানে মানুষ শব্দটিকে কাফিরদের মধ্যে সীমিত রাখেন।"
          },
          {
            "en": "On that reading, Ma'arif says, these two qualities are the essential traits of unbelievers, and if they are found in a Muslim, he needs to reflect and be careful. The note keeps both readings, and on either one it turns the charge back toward the reader rather than outward. The fuller question of who al-insan is belongs to the study of 100:6; what this verse adds is that the question about graves is put to the same man.",
            "bn": "সে পাঠ অনুযায়ী, মাআরিফুল কুরআন বলে, এ দুটি দোষ কাফিরদের মৌলিক বৈশিষ্ট্য। আর কোনো মুসলিমের মধ্যে যদি এগুলো পাওয়া যায়, তার উচিত ভেবে দেখা আর সাবধান হওয়া। টীকাটি দুটি পাঠই রাখে, আর দুটির যেকোনোটিতেই অভিযোগের মুখ ঘুরিয়ে দেয় পাঠকের নিজের দিকে, বাইরের কারও দিকে নয়। আল-ইনসান কে, সে বিস্তারিত প্রশ্ন ১০০:৬ আয়াতের পাঠের বিষয়। এ আয়াত শুধু যোগ করে, কবরের প্রশ্নটাও করা হচ্ছে সেই একই মানুষকে।"
          },
          {
            "en": "Two things must be said plainly. Where the verse is read as the disbeliever, it describes what the text describes and licenses nothing against any living person or community; it hands no reader a verdict on anyone's heart or anyone's grave. And none of the commentaries fetched for this verse attaches a hadith to it, so this study cites none, rather than borrow a narration from elsewhere and present it as if it belonged here.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। আয়াতকে যেখানে কাফিরের কথা বলে পড়া হয়েছে, সেখানে আয়াত কেবল তা-ই বর্ণনা করে, যা তার শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কারও অন্তর বা কারও কবর নিয়ে রায় দেওয়ার ক্ষমতাও কোনো পাঠককে দেয় না। আর এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ পাঠও কোনো হাদীস আনে না। অন্য জায়গার কোনো বর্ণনা ধার করে এনে এখানকার বলে দেখানোর চেয়ে সেটাই ঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Ground Is Turned",
          "bn": "মাটি ওল্টানোর আগেই"
        },
        "p": [
          {
            "en": "The surah sets two pictures side by side without comment. In 100:8 a man holds hard to al-khayr, the good, which the commentators on that verse take as wealth. In 100:9 the ground is turned and searched, and what is brought out is the dead. Nothing in the fetched commentaries says what becomes of the wealth, and the verse does not need to. The reader can draw the plain line himself: the thing he held so tightly has no place in the scene at all.",
            "bn": "সূরা কোনো মন্তব্য ছাড়াই দুটি ছবি পাশাপাশি রাখে। ১০০:৮ আয়াতে একজন মানুষ আল-খাইর, অর্থাৎ ভালো জিনিস, শক্ত করে আঁকড়ে আছে। সে আয়াতের তাফসীরকারেরা একে সম্পদ বলে বুঝেছেন। ১০০:৯ আয়াতে মাটি উল্টে খোঁজা হচ্ছে, আর বের করে আনা হচ্ছে মৃতদের। সম্পদের কী হলো, আনা তাফসীরগুলো তা বলে না, আয়াতেরও বলার দরকার পড়ে না। সোজা হিসাবটা পাঠক নিজেই করে নিতে পারেন। যে জিনিস সে এত শক্ত করে ধরে রেখেছিল, এ দৃশ্যে তার কোনো জায়গাই নেই।"
          },
          {
            "en": "So the question need not wait for the Day. It can be asked now, in small and concrete terms. What am I holding that I would not want found when what is in the breasts is brought out? What thanks have I owed and not paid? The overturned graves are a warning and a mercy at once, because the surah tells of them while the ground is still closed. The sentence runs on through 100:10 and 100:11, to the Lord who is fully aware of them that Day.",
            "bn": "তাই প্রশ্নটার জন্য সেই দিনের অপেক্ষা করতে হয় না। এখনই করা যায়, ছোট আর নির্দিষ্ট করে। এমন কী আমি ধরে রেখেছি, অন্তরের সবকিছু বের করে আনার দিন যা পাওয়া যাক বলে চাই না? কোন শোকর আমার পাওনা ছিল, অথচ আদায় করিনি? উল্টে দেওয়া কবরের কথা একসঙ্গে সতর্কবাণী আর রহমত। কারণ সূরা কথাটা জানাচ্ছে মাটি যখন এখনো বন্ধ। বাক্যটি এগিয়ে যায় ১০০:১০ ও ১০০:১১ আয়াতে, সেই রবের কাছে, যিনি সেদিন তাদের সম্পর্কে পুরোপুরি অবহিত।"
          }
        ]
      }
    ]
  }
});
