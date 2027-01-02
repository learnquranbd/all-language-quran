/**
 * Tadabbur long-form articles — surah 95.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "95:1": {
    "sections": [
      {
        "h": {
          "en": "Two Trees Before a Mountain",
          "bn": "পাহাড়ের আগে দুটি গাছ"
        },
        "p": [
          {
            "en": "Wa-t-tini wa-z-zaytun: by the fig and the olive. Two Arabic words, each opened by the wa of oath, begin Surah at-Tin and the chain of oaths that runs through its first three verses. Ma'arif al-Qur'an counts four things sworn by: two trees, the fig and the olive, then Tur, the mount of Sinai, in 95:2, and the City of Makkah in 95:3. The surah takes its name from the first of them, and this article stays with the two trees.",
            "bn": "ওয়াত্তীনি ওয়াযযাইতূন: শপথ তীন ও যাইতূনের। দুটি আরবি শব্দ, প্রতিটির শুরুতে শপথের ওয়াও। এ দিয়েই সূরা আত-তীন শুরু, আর শুরু হয় শপথের সেই সারি যা প্রথম তিনটি আয়াত জুড়ে চলে। মাআরিফুল কুরআন চারটি শপথের জিনিস গোনে। দুটি গাছ, ডুমুর ও জলপাই। তারপর ৯৫:২ আয়াতে তূর, অর্থাৎ সিনাই পাহাড়, আর ৯৫:৩ আয়াতে মক্কা নগরী। সূরার নাম এসেছে প্রথমটি থেকে। এ লেখা থাকবে ওই দুটি গাছের সঙ্গেই।"
          },
          {
            "en": "Al-Qurtubi records that the surah is Makkan in the view of most, while Ibn 'Abbas and Qatadah said it is Madinan, and that it has eight verses. What the four oaths are sworn upon is answered in 95:4, which has its own article. The question here is narrower and older: when the Qur'an says the fig and the olive, what is meant? The early interpreters did not agree, and at-Tabari opens his comment with that disagreement.",
            "bn": "কুরতুবী জানান, অধিকাংশের মতে সূরাটি মাক্কী, তবে ইবন আব্বাস (রাঃ) ও কাতাদা বলেছেন মাদানী। আয়াত আটটি। চারটি শপথ কোন কথার জন্য, তার জবাব আসে ৯৫:৪ আয়াতে, আর সে আয়াতের আলাদা লেখা আছে। এখানকার প্রশ্ন আরও সরু, আরও পুরোনো। কুরআন যখন বলে তীন ও যাইতূন, তখন কী বোঝায়? প্রথম যুগের ব্যাখ্যাকারেরা এতে একমত হননি। তাবারী তাঁর আলোচনা শুরুই করেন এই মতভেদ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fig That You Eat",
          "bn": "যে ডুমুর আপনি খান"
        },
        "p": [
          {
            "en": "At-Tabari's first group takes the words at face value: the fig that is eaten and the olive that is pressed. Al-Hasan said: this fig of yours that is eaten, and this olive of yours that is pressed. 'Ikrimah, asked about the verse, said: the fig is your fig, and the olive is your olive. Mujahid, in one set of chains, said: the fig that is eaten and the olive that is pressed; in another: the fruit that people eat. Ibrahim said the same, and al-Kalbi: it is what you see.",
            "bn": "তাবারীর প্রথম দল শব্দ দুটিকে সরল অর্থে নেয়: যে তীন খাওয়া হয় আর যে যাইতূন চিপে তেল বের করা হয়। হাসান বলেছেন: তোমাদের এই তীন যা খাওয়া হয়, আর তোমাদের এই যাইতূন যা চিপে নেওয়া হয়। ইকরিমাকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে বলেন: তীন হল তোমাদের তীন, যাইতূন তোমাদের যাইতূন। মুজাহিদ এক গুচ্ছ সনদে বলেছেন: যে তীন খাওয়া হয় আর যে যাইতূন চিপে নেওয়া হয়। আরেক সনদে: যে ফল মানুষ খায়। ইবরাহীমও একই কথা বলেছেন। আর কালবী বলেছেন: যা তোমরা দেখতে পাও, সেটাই।"
          },
          {
            "en": "Al-Qurtubi gives the same reading a longer roll of names: Ibn 'Abbas, al-Hasan, Mujahid, 'Ikrimah, Ibrahim an-Nakha'i, 'Ata' ibn Abi Rabah, Jabir ibn Zayd, Muqatil and al-Kalbi, all saying it is your fig that you eat and your olive from which you press oil. Al-Baghawi's list is nearly the same, without 'Ikrimah and Jabir ibn Zayd. Al-Qurtubi sets 23:20 beside it, the tree that issues from Mount Sinai, growing with oil and a relish for those who eat, as if the olive's own verse elsewhere confirms the plain sense.",
            "bn": "কুরতুবী একই মতের পক্ষে আরও লম্বা নামের তালিকা দেন: ইবন আব্বাস (রাঃ), হাসান, মুজাহিদ, ইকরিমা, ইবরাহীম নাখঈ, আতা ইবন আবী রাবাহ, জাবির ইবন যায়দ, মুকাতিল ও কালবী। তাঁদের সবার কথা: এ তোমাদের সেই তীন যা তোমরা খাও, আর সেই যাইতূন যা থেকে তোমরা তেল নিংড়াও। বাগাভীর তালিকাও প্রায় একই, শুধু ইকরিমা ও জাবির ইবন যায়দের নাম নেই। কুরতুবী এর পাশে রাখেন ২৩:২০ আয়াত, যেখানে সিনাই পাহাড় থেকে বেরোনো এক গাছের কথা আছে, যা তেল আর খাদ্যের ব্যঞ্জন নিয়ে জন্মায়। যেন অন্য জায়গায় জলপাইয়ের নিজের আয়াতই সরল অর্থের সাক্ষী।"
          },
          {
            "en": "The later commentators keep to the same road. As-Sa'di writes that at-tin is the familiar fig, and likewise the olive. The Muyassar calls them two well-known fruits and moves straight on to the mountain and the city. Neither stops to mention the place readings; for both, the oath is on the trees and their fruit, as any reader in any market would take them.",
            "bn": "পরের যুগের তাফসীরকারেরাও এই পথেই চলেন। সা'দী লেখেন, তীন হল পরিচিত ডুমুর, যাইতূনও তেমনি। মুয়াসসার এগুলোকে দুটি সুপরিচিত ফল বলে সোজা চলে যায় পাহাড় আর নগরীর কথায়। দুজনের কেউই স্থানের ব্যাখ্যার উল্লেখ করতে থামেন না। তাঁদের কাছে শপথ গাছ দুটি আর তাদের ফলের, বাজারের যে কোনো পাঠক যেমন বুঝবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mosques, Mountains and Lands",
          "bn": "মসজিদ, পাহাড় আর জনপদ"
        },
        "p": [
          {
            "en": "At-Tabari's second group reads the two words as places. Ka'b said: the fig is the mosque of Damascus, and the olive is Bayt al-Maqdis. Qatadah, in two chains, spoke of mountains: the fig is the mountain on which Damascus stands, the olive the mountain on which Bayt al-Maqdis stands. Ibn Zayd, asked by Ibn Wahb, said: the fig is the mosque of Damascus, the olive the mosque of Iliya'. 'Ikrimah, in a chain through Abu Bakr, said only: they are two mountains.",
            "bn": "তাবারীর দ্বিতীয় দল শব্দ দুটিকে স্থানের নাম হিসেবে পড়ে। কা'ব বলেছেন: তীন হল দামেস্কের মসজিদ, যাইতূন বায়তুল মাকদিস। কাতাদা দুটি সনদে পাহাড়ের কথা বলেছেন: তীন সেই পাহাড় যার উপর দামেস্ক, যাইতূন সেই পাহাড় যার উপর বায়তুল মাকদিস। ইবন ওয়াহব ইবন যায়দকে জিজ্ঞেস করলে তিনি বলেন: তীন দামেস্কের মসজিদ, যাইতূন ঈলিয়ার মসজিদ। আর আবূ বকরের সূত্রে ইকরিমা শুধু বলেছেন: এ দুটি দুই পাহাড়।"
          },
          {
            "en": "'Ikrimah, then, stands in both camps: three chains in at-Tabari give him the fruit, one the two mountains. A third group, through al-'Awfi's chain from Ibn 'Abbas, pairs the fig with the mosque of Nuh (AS) built on al-Judi and the olive with Bayt al-Maqdis. The same report adds, under the words it is said, that the fig, the olive and Tur Sinin are three mosques in Sham, tying the first two oaths to the mountain of 95:2.",
            "bn": "তাহলে ইকরিমা দুই দলেই আছেন। তাবারীর তিনটি সনদে তিনি ফলের কথা বলেন, আর একটিতে দুই পাহাড়ের কথা। তৃতীয় দলটি আওফীর সনদে ইবন আব্বাস (রাঃ) থেকে আনে: তীন হল জূদী পাহাড়ের উপর বানানো নূহ (আঃ)-এর মসজিদ, আর যাইতূন বায়তুল মাকদিস। একই বর্ণনায় 'বলা হয়' কথাটি দিয়ে যোগ করা হয়েছে: তীন, যাইতূন আর তূরে সীনীন শামের তিনটি মসজিদ। এ কথা প্রথম দুই শপথকে ৯৫:২ আয়াতের পাহাড়ের সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "Al-Qurtubi widens the list. Ad-Dahhak said: the fig is al-Masjid al-Haram and the olive al-Masjid al-Aqsa; al-Baghawi, though, reports him as saying they are two mosques in Sham. Muhammad ibn Ka'b said: the mosque of the Companions of the Cave, and the mosque of Iliya'. Al-Farra' heard a man of Sham say the fig is the mountains between Hulwan and Hamadhan, and the olive the mountains of Sham. And it is said: two mountains in Sham, called in Syriac Tur Zayta and Tur Tina, because they grow those trees.",
            "bn": "কুরতুবী তালিকাটা আরও লম্বা করেন। দাহহাক বলেছেন: তীন মসজিদুল হারাম, যাইতূন মসজিদুল আকসা। তবে বাগাভী দাহহাকের কথা আনেন এভাবে: এ দুটি শামের দুই মসজিদ। মুহাম্মাদ ইবন কা'ব বলেছেন: আসহাবে কাহফের মসজিদ আর ঈলিয়ার মসজিদ। ফাররা শামের এক লোককে বলতে শুনেছেন: তীন হল হুলওয়ান থেকে হামাযান পর্যন্ত পাহাড়গুলো, যাইতূন শামের পাহাড়গুলো। আরও বলা হয়: শামের দুটি পাহাড়, সুরিয়ানি ভাষায় যাদের নাম তূরে যাইতা ও তূরে তীনা, কারণ সেখানে ওই দুই গাছ জন্মায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What at-Tabari Himself Chose",
          "bn": "তাবারী নিজে যা বেছে নিলেন"
        },
        "p": [
          {
            "en": "After the chains, at-Tabari gives his own verdict in his usual formula: the correct view in our judgement is the view of those who said the fig is the fig that is eaten, and the olive is the olive from which oil is pressed. His reason is a matter of language. That is what is known among the Arabs, he writes, and no mountain is known that is called Tin, and none that is called Zaytun.",
            "bn": "সনদগুলো শেষ করে তাবারী তাঁর চেনা ভঙ্গিতে নিজের রায় দেন: আমাদের কাছে সঠিক কথা তাঁদের, যাঁরা বলেছেন তীন হল খাওয়ার তীন, আর যাইতূন সেই যাইতূন যা থেকে তেল নিংড়ানো হয়। তাঁর যুক্তি ভাষার। তিনি লেখেন, আরবদের কাছে এটাই পরিচিত অর্থ। তীন নামে কোনো পাহাড় জানা নেই, যাইতূন নামেও নয়।"
          },
          {
            "en": "He then leaves one door ajar. Someone might say that Allah swore by the fig and the olive meaning the places where they grow, and that would be a position one could hold, since Damascus is where figs grow and Bayt al-Maqdis where olives grow. But he adds at once that nothing in the outward wording of the revelation proves it, and nothing from anyone whose word may not be contradicted. So his choice is the fruit; the growing-places reading he records as possible, not as shown.",
            "bn": "তারপর তিনি একটা দরজা সামান্য খোলা রাখেন। কেউ বলতে পারে, আল্লাহ তীন ও যাইতূনের শপথ করেছেন আর তাতে বোঝানো হয়েছে এগুলোর জন্মস্থান। এমন মত রাখা যায়, কারণ দামেস্কে ডুমুর জন্মায়, বায়তুল মাকদিসে জলপাই। কিন্তু সঙ্গে সঙ্গেই তিনি যোগ করেন, এর সপক্ষে ওহির বাহ্যিক শব্দে কোনো প্রমাণ নেই। এমন কারও কথাতেও নেই, যাঁর বিরোধিতা করা চলে না। তাই তাঁর পছন্দ ফল। জন্মস্থানের ব্যাখ্যাকে তিনি সম্ভব বলে রেখে দেন, প্রমাণিত বলে নয়।"
          },
          {
            "en": "This matters because al-Qurtubi reports it differently. After listing Ka'b, Qatadah, 'Ikrimah and Ibn Zayd for the reading Damascus and Bayt al-Maqdis, he adds: this is at-Tabari's choice. At-Tabari's own commentary on this verse says otherwise. When a later book reports an earlier scholar's preference, the earlier scholar's own words decide, and here they choose the eaten fig and the pressed olive. Al-Qurtubi's own verdict, as it happens, lands in the same place.",
            "bn": "কথাটা জরুরি, কারণ কুরতুবী বিষয়টা অন্যভাবে বর্ণনা করেন। দামেস্ক ও বায়তুল মাকদিসের মতের পক্ষে কা'ব, কাতাদা, ইকরিমা ও ইবন যায়দের নাম বলার পর তিনি যোগ করেন: এটাই তাবারীর পছন্দ। অথচ এ আয়াতের তাফসীরে তাবারীর নিজের লেখা উল্টো কথা বলে। পরের কোনো কিতাব আগের কোনো আলেমের পছন্দ বর্ণনা করলে, ফয়সালা দেয় আগের আলেমের নিজের কথা। আর এখানে তাঁর কথা বেছে নেয় খাওয়ার ডুমুর আর নিংড়ানোর জলপাই। মজার ব্যাপার, কুরতুবীর নিজের রায়ও একই জায়গায় গিয়ে থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Leap From the Literal",
          "bn": "আক্ষরিক অর্থ ছেড়ে লাফ নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the place reading its best evidence before he weighs it. He quotes a line by the poet an-Nabigha in which at-Tin is the name of a spot, and grants that the verse could carry an unspoken word, the growing places of the fig and the olive. Then he relays an-Nahhas: there is no proof for that in the outward wording of the revelation, nor from anyone whose word may not be contradicted. The wording closely matches at-Tabari's own caution, quoted above.",
            "bn": "ওজন করার আগে কুরতুবী স্থানের ব্যাখ্যাকে তার সেরা প্রমাণটা দিয়ে দেন। তিনি কবি নাবিগার একটি পঙক্তি উদ্ধৃত করেন, যেখানে তীন একটি জায়গার নাম। মেনে নেন যে আয়াতে একটি শব্দ উহ্য থাকতে পারে: তীন ও যাইতূনের জন্মস্থান। তারপর আনেন নাহহাসের কথা: এর পক্ষে ওহির বাহ্যিক শব্দে কোনো প্রমাণ নেই, এমন কারও কথাতেও নেই যাঁর বিরোধিতা চলে না। শব্দচয়ন প্রায় হুবহু তাবারীর সেই সতর্কতার মতো, যা উপরে এসেছে।"
          },
          {
            "en": "His own verdict follows. The soundest of these views, al-Qurtubi writes, is the first, because it is the literal meaning, and the literal is not left for the figurative except with proof. A plain word keeps its plain sense until something in the text or a binding authority moves it. The place readings are not thrown out; they are simply not allowed to displace the fruit without such a proof.",
            "bn": "এরপর তাঁর নিজের রায়। কুরতুবী লেখেন, এসব মতের মধ্যে সবচেয়ে বিশুদ্ধ প্রথমটি, কারণ সেটাই আসল অর্থ। আর প্রমাণ ছাড়া আসল অর্থ ছেড়ে রূপক অর্থে যাওয়া হয় না। সরল শব্দ তার সরল অর্থেই থাকে, যতক্ষণ না পাঠের ভেতরের কিছু বা মানতে বাধ্য এমন কোনো দলিল তাকে সরায়। স্থানের ব্যাখ্যাগুলো ফেলে দেওয়া হয় না। শুধু এমন প্রমাণ ছাড়া সেগুলোকে ফলের জায়গা নিতে দেওয়া হয় না।"
          },
          {
            "en": "The two readings also meet. Ma'arif al-Qur'an reports that some authorities take the fig and the olive to stand for the lands where these trees predominate, Palestine and Syria, where most of the prophets lived and preached, among them Ibrahim (AS), who was made to migrate from there to Makkah. As-Sa'di keeps the plain fruit yet names the land too: Allah swore by these two trees for the many benefits of tree and fruit, and because their domain is Sham, the place of the prophethood of 'Isa ibn Maryam (AS).",
            "bn": "দুই ব্যাখ্যা একটা জায়গায় মিলেও যায়। মাআরিফুল কুরআন জানায়, কোনো কোনো আলেমের মতে তীন ও যাইতূন সেই দেশের প্রতীক যেখানে এ দুই গাছের প্রাচুর্য, অর্থাৎ ফিলিস্তিন ও সিরিয়া। অধিকাংশ নবী সেখানে বাস করেছেন, দাওয়াত দিয়েছেন। তাঁদের মধ্যে ইবরাহীম (আঃ)ও আছেন, যাঁকে সেখান থেকে হিজরত করিয়ে মক্কায় নেওয়া হয়েছিল। সা'দী সরল ফলের অর্থই রাখেন, তবু দেশের নামও আনেন। তাঁর মতে আল্লাহ এ দুই গাছের শপথ করেছেন গাছ ও ফলের অনেক উপকারের জন্য, আর এজন্য যে এদের রাজত্ব শামে, যা ঈসা ইবন মারইয়াম (আঃ)-এর নবুওয়াতের ভূমি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Leaf, a Lamp, a Meal",
          "bn": "পাতা, প্রদীপ আর আহার"
        },
        "p": [
          {
            "en": "Why these two? Al-Qurtubi gives the fig first. Allah swore by it, he says, because it was the covering of Adam (AS) in the Garden, citing 7:22, where the two of them began to fasten over themselves leaves of the Garden; those leaves, he says, were fig leaves. A second view he gives under it is said: the oath shows the great favour in the fig, fine to look at, good to taste, fragrant, easy to pick, and the size of a mouthful.",
            "bn": "এ দুটিই কেন? কুরতুবী প্রথমে ডুমুরের কথা বলেন। তাঁর মতে আল্লাহ এর শপথ করেছেন, কারণ জান্নাতে এটাই ছিল আদম (আঃ)-এর আবরণ। দলিল ৭:২২ আয়াত, যেখানে দুজনে জান্নাতের পাতা দিয়ে নিজেদের ঢাকতে শুরু করেন। কুরতুবী বলেন, সেই পাতা ছিল ডুমুরের পাতা। 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি মত আনেন: শপথটা ডুমুরের মধ্যে রাখা বড় অনুগ্রহ দেখিয়ে দেয়। দেখতে সুন্দর, খেতে সুস্বাদু, ঘ্রাণে মিষ্টি, পাড়তে সহজ, আকারে এক লোকমা।"
          },
          {
            "en": "Al-Baghawi, also under it is said, explains the choice another way: the fig is a pure fruit with no stone, like the fruits of Paradise. For the olive, al-Qurtubi points to 24:35, the lamp lit from a blessed olive tree. It is the commonest relish of the people of Sham and the Maghrib, he adds: they dip bread in it, cook and light lamps with it, and treat with it ailments of the belly, sores and wounds.",
            "bn": "বাগাভীও 'বলা হয়' কথাটি দিয়ে বাছাইয়ের আরেক ব্যাখ্যা দেন: ডুমুর খাঁটি ফল, এতে কোনো বিচি নেই, ঠিক জান্নাতের ফলের মতো। জলপাইয়ের বেলায় কুরতুবী দেখান ২৪:৩৫ আয়াত, যেখানে প্রদীপ জ্বলে এক বরকতময় যাইতূন গাছ থেকে। তিনি যোগ করেন, শাম ও মাগরিবের মানুষের সবচেয়ে চালু ব্যঞ্জন এটাই। তারা এতে রুটি ডুবিয়ে খায়, এ দিয়ে রান্না করে, প্রদীপ জ্বালায়। পেটের রোগ, ঘা আর জখমের চিকিৎসাও করে এ দিয়ে।"
          },
          {
            "en": "Al-Baghawi says the olive was singled out for its many benefits, a blessed tree whose fruit and oil serve both for dipping bread and for lighting lamps. Ma'arif al-Qur'an: the two trees are named because they carry abundant blessings and advantages, as Tur and Makkah carry theirs. The reasons differ in detail but share a direction: the oath begins with things that feed, heal and give light.",
            "bn": "বাগাভী বলেন, জলপাইকে আলাদা করে বাছা হয়েছে এর অনেক উপকারের জন্য। এটি বরকতময় গাছ, এর ফল আর তেল রুটি ডুবিয়ে খেতেও কাজে লাগে, বাতি জ্বালাতেও। মাআরিফুল কুরআনের কথায়, গাছ দুটির নাম এসেছে কারণ এতে প্রচুর বরকত আর উপকার আছে, যেমন আছে তূর আর মক্কায়। কারণগুলো খুঁটিনাটিতে আলাদা, তবে দিক একটাই। শপথ শুরু হয় এমন জিনিস দিয়ে, যা খাওয়ায়, সারিয়ে তোলে, আলো দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports With and Without Sources",
          "bn": "সূত্রসহ ও সূত্রহীন বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi also relays, with no collection named and no grading, three sayings raised to the Prophet ﷺ: from Abu Dharr about a gift of figs and the fruit's benefits, from Mu'adh about an olive twig as a toothstick, and a command about eating olive oil and anointing with it. They are named here, not quoted, and nothing in this article rests on them. Al-Baghawi says only that hadith came about the olive as a blessed tree, quoting none.",
            "bn": "কুরতুবী নবী ﷺ-এর নামে তিনটি কথাও আনেন, তবে কোনো হাদীসগ্রন্থের নাম বা মান উল্লেখ করেন না। একটি আবূ যর (রাঃ) থেকে, উপহার পাওয়া ডুমুর আর এ ফলের উপকার নিয়ে। একটি মুআয (রাঃ) থেকে, জলপাইয়ের ডাল দিয়ে মিসওয়াক করা নিয়ে। আরেকটি জলপাইয়ের তেল খাওয়া ও গায়ে মাখার আদেশ নিয়ে। এখানে শুধু এগুলোর নাম নেওয়া হল, উদ্ধৃত করা হল না। এ লেখার কিছুই এগুলোর উপর দাঁড়িয়ে নেই। বাগাভী শুধু বলেন, বরকতময় গাছ হিসেবে জলপাই নিয়ে হাদীস এসেছে, তবে কোনোটা উদ্ধৃত করেন না।"
          },
          {
            "en": "No tafsir used here attaches a sound hadith to the meaning of this verse. The sound narration concerns the surah as a whole. In al-Bukhari's Sahih (767), al-Bara' narrated: the Prophet ﷺ was on a journey and recited in one of the first two rak'at of the 'Isha' prayer Wa t-teeni wa z-zaitun. Muslim records it as well (464), in three chains. In one, through Mis'ar, al-Bara' said: I heard the Messenger of Allah ﷺ reciting in the night prayer By the Fig and the Olive, and I have never heard anyone with a sweeter voice than he.",
            "bn": "এখানে ব্যবহৃত কোনো তাফসীর এ আয়াতের অর্থের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। সহীহ বর্ণনাটি পুরো সূরা নিয়ে। সহীহ বুখারীতে (৭৬৭) বারা (রাঃ) বর্ণনা করেছেন: নবী ﷺ এক সফরে ছিলেন, আর ইশার প্রথম দুই রাকাতের একটিতে পড়লেন ওয়াত্তীনি ওয়াযযাইতূন। মুসলিমও এটি এনেছেন (৪৬৪), তিনটি সনদে। মিস'আরের সূত্রে একটিতে বারা (রাঃ) বলেন: আমি আল্লাহর রাসূল ﷺ-কে রাতের নামাজে ওয়াত্তীনি ওয়াযযাইতূন পড়তে শুনেছি, আর তাঁর চেয়ে মধুর কণ্ঠ আমি কারও শুনিনি।"
          },
          {
            "en": "Ibn Kathir opens his commentary on the surah with this narration and says the Group recorded it in their books. Its lesson is modest and solid. The surah that begins with the fig and the olive was among what the Prophet ﷺ recited in the night prayer, even on a journey, and those praying with him heard it. These eight short verses can travel with anyone who learns them, at home or on the road.",
            "bn": "ইবন কাসীর সূরার তাফসীর শুরুই করেন এই বর্ণনা দিয়ে, আর বলেন, প্রধান হাদীস সংকলকদের দল, যাদের বলা হয় জামাআ, নিজেদের কিতাবে এটি এনেছেন। এর শিক্ষা ছোট, কিন্তু মজবুত। যে সূরা তীন ও যাইতূন দিয়ে শুরু, নবী ﷺ সফরের মধ্যেও রাতের নামাজে তা পড়েছেন, আর সঙ্গে নামাজ পড়া মানুষেরা তা শুনেছেন। এই আটটি ছোট আয়াত যে শিখে নেয়, ঘরে হোক বা পথে, আয়াতগুলো তার সঙ্গী হয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Harvest That Owes Its Due",
          "bn": "যে ফসলের হক আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's last question is legal, and he gives it in the words of Ibn al-'Arabi. Because the Creator presents the fig as a favour, and because it is a staple that is stored, Ibn al-'Arabi held that zakat is due on it. Many scholars, he says, avoided saying so openly for fear of the injustice of governors, who took zakat wealth as a fine; the scholars did not want to open for them a way into yet more property.",
            "bn": "কুরতুবীর শেষ প্রশ্নটি ফিকহের, আর তিনি তা আনেন ইবনুল আরাবীর ভাষায়। স্রষ্টা ডুমুরকে অনুগ্রহ হিসেবে তুলে ধরেছেন, আর ডুমুর এমন খাদ্য যা জমিয়ে রাখা যায়। এ দুই কারণে ইবনুল আরাবীর মত, এতে যাকাত ফরজ। তিনি বলেন, অনেক আলেম কথাটা খোলাখুলি বলা এড়িয়ে গেছেন শাসকদের জুলুমের ভয়ে। তারা যাকাতের মাল আদায় করত জরিমানার মতো করে। তাই আলেমরা চাননি আরও সম্পদে হাত দেওয়ার পথ তাদের জন্য খুলে দিতে।"
          },
          {
            "en": "Yet a person, the passage goes on, should give his Lord's blessing its due. It notes that ash-Shafi'i, for this reason and others, said there is no zakat on olives, and closes by calling zakat on both the sound view. That is a disagreement among jurists, and it stays one here; the remark about governors describes the caution of scholars in their own age. For the reader of the verse the thread is simpler: provision carries a right.",
            "bn": "তবু, লেখাটি বলে, মানুষের উচিত রবের নিয়ামতের হক আদায় করা। এতে আরও আছে, এই কারণ ও আরও কিছু কারণে শাফিঈ বলেছেন জলপাইয়ে যাকাত নেই। আর শেষে দুটিতেই যাকাতকে সঠিক মত বলা হয়েছে। এটা ফকীহদের মতভেদ, এখানেও মতভেদ হিসেবেই থাকল। শাসকদের নিয়ে মন্তব্যটি সে যুগের আলেমদের সতর্কতার বর্ণনা। আয়াতের পাঠকের জন্য সুতোটা সহজ: রিজিকের সঙ্গে একটা হকও জুড়ে থাকে।"
          }
        ]
      }
    ]
  },
  "95:2": {
    "sections": [
      {
        "h": {
          "en": "A Mountain Named in Passing",
          "bn": "চলার পথে এক পাহাড়ের নাম"
        },
        "p": [
          {
            "en": "Wa-turi sinin: and by the mount of Sinin. The verse is two Arabic words, with the wa of oath in front. It is the third of the four things sworn by, as the article on 95:1 counts them from Ma'arif al-Qur'an, after the fig and the olive and before the secure city of 95:3. At 95:3 al-Baghawi says of the whole row: all of these are oaths. What they are sworn upon comes in 95:4 and is treated there. Here the questions are smaller. Which mountain is this, and what is Sinin?",
            "bn": "ওয়া তূরি সীনীন: শপথ তূরে সীনীনের। আয়াতটি দুটি আরবি শব্দের, শুরুতে শপথের ওয়াও। শপথের চারটি জিনিসের মধ্যে এ পাহাড় তৃতীয়, মাআরিফুল কুরআনের সেই গণনা আছে ৯৫:১ আয়াতের লেখায়। আগে আছে ডুমুর ও জলপাই, পরে ৯৫:৩ আয়াতের নিরাপদ নগরী। বাগাভী ৯৫:৩ আয়াতের আলোচনায় গোটা সারি নিয়ে বলেন, এগুলো সবই শপথ। কোন কথার উপর এই শপথ, তা আসে ৯৫:৪ আয়াতে, আলোচনাও সেখানে। এখানকার প্রশ্ন দুটি ছোট। পাহাড়টি কোনটি, আর সীনীন মানে কী?"
          },
          {
            "en": "The surah tells no story about it. For that a reader has to go elsewhere. At-Tur is named in ten verses of the Qur'an, this one among them. In 2:63, 2:93 and 4:154 the mount is raised over the Children of Israel at their pledge, though 2:63 has its own debate over which mountain that was. In 19:52 and 20:80 its right side is mentioned, in 28:29 Musa (AS) sees a fire beside it, and 28:46 speaks of the call given there. In 23:20 a tree grows out of it, and 52:1 swears by it. Only this verse says Sinin; 23:20 says Sina'.",
            "bn": "পাহাড়টির কোনো কাহিনি এ সূরা বলে না। তার জন্য পাঠককে যেতে হয় অন্য সূরায়। কুরআনের দশটি আয়াতে তূরের নাম এসেছে, এটি তার একটি। ২:৬৩, ২:৯৩ ও ৪:১৫৪ আয়াতে অঙ্গীকারের সময় বনী ইসরাঈলের উপর তূর তুলে ধরার কথা আছে, যদিও সে পাহাড় কোনটি তা নিয়ে ২:৬৩ আয়াতে আলাদা মতভেদ আছে। ১৯:৫২ ও ২০:৮০ আয়াতে আসে তূরের ডান পাশের কথা। ২৮:২৯ আয়াতে মূসা (আঃ) তার পাশে আগুন দেখেন, আর ২৮:৪৬ আয়াত বলে সেখানকার ডাকের কথা। ২৩:২০ আয়াতে সেখান থেকে এক গাছ জন্মায়, ৫২:১ আয়াতে আছে তার শপথ। সীনীন শব্দটি কেবল এ আয়াতেই। ২৩:২০ আয়াতে আছে সীনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Musa Was Spoken To",
          "bn": "যেখানে মূসা (আঃ) ডাক শুনেছিলেন"
        },
        "p": [
          {
            "en": "Most of the commentaries read here answer with one name: Musa (AS). Ibn Kathir reports from Ka'b al-Ahbar and others that it is the mountain on which Allah spoke to him. Al-Baghawi says the same and refers the reader back to 23:20. The Muyassar, paraphrasing 95:2 to 95:6 together, calls it Tur Sina', on which Allah spoke to Musa directly. In at-Tabari, al-Hasan and Ka'b both say: the mountain of Musa. Al-Qurtubi relays from 'Ikrimah that it is the mountain from which Allah called him.",
            "bn": "এখানে পড়া বেশির ভাগ তাফসীরের জবাবে নাম আসে একটিই: মূসা (আঃ)। ইবন কাসীর কা'ব আল-আহবার ও আরও অনেকের কথা আনেন, এ সেই পাহাড় যার উপর আল্লাহ তাঁর সঙ্গে কথা বলেছিলেন। বাগাভী একই কথা বলে পাঠককে ফেরত পাঠান ২৩:২০ আয়াতের আলোচনায়। মুয়াসসার ৯৫:২ থেকে ৯৫:৬ আয়াতের ভাবার্থ একসঙ্গে দিতে গিয়ে একে বলে তূরে সীনা, যেখানে আল্লাহ মূসা (আঃ)-এর সঙ্গে সরাসরি কথা বলেছেন। তাবারীতে হাসান ও কা'ব দুজনেই বলেন, মূসার পাহাড়। কুরতুবী ইকরিমা থেকে বর্ণনা করেন, এ সেই পাহাড় যেখান থেকে আল্লাহ তাঁকে ডেকেছিলেন।"
          },
          {
            "en": "Around that centre the wording shifts a little. As-Sa'di does not mention the speech; he calls Tur Sina' the place of the prophethood of Musa (AS). Ma'arif al-Qur'an joins the two: Mount Sinai stresses his messengership in particular, where Allah spoke to him. And some early voices speak of a mosque. Qatada says: the mosque of Musa. Ibn Zayd says: the mosque of at-Tur. At-Tabari does not count these as a rival view. He puts them under a single heading, the mountain of Musa ibn 'Imran (AS) and his mosque.",
            "bn": "এই মূল কথাটি ঘিরে ভাষা একটু একটু বদলায়। সা'দী কথোপকথনের উল্লেখ করেন না, তিনি তূরে সীনাকে বলেন মূসা (আঃ)-এর নবুওয়তের স্থান। মাআরিফুল কুরআন দুটিকে এক করে: সিনাই পাহাড় বিশেষভাবে মনে করায় তাঁর রিসালাতের কথা, সেখানেই আল্লাহ তাঁর সঙ্গে কথা বলেছিলেন। আবার প্রথম যুগের কেউ কেউ বলেন মসজিদের কথা। কাতাদা বলেন, মূসার মসজিদ। ইবন যায়দ বলেন, তূরের মসজিদ। তাবারী এগুলোকে আলাদা মত ধরেননি। সব রেখেছেন এক শিরোনামের নিচে: মূসা ইবন ইমরান (আঃ)-এর পাহাড় ও তাঁর মসজিদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Slope That Grows Something",
          "bn": "যে ঢালেই কিছু জন্মায়"
        },
        "p": [
          {
            "en": "At-Tabari does open with a disagreement, though. His second group holds that tur is every mountain that grows plants, a sense the article on 52:1 follows further, and that sinin means good or beautiful. On this reading the verse need not point to one summit. 'Ikrimah is its main voice, and one of his sayings shows the thought: as things grow in the plain, so they grow in the mountain. Since al-Qurtubi also gives him the other answer, his name stands on both sides. Al-Kalbi says it is the mountain that has trees. Several chains from Mujahid in the same place say only: the mountain.",
            "bn": "তবে তাবারী আলোচনা শুরুই করেন মতভেদ দিয়ে। তাঁর দ্বিতীয় দলের মতে, যে পাহাড়ে গাছপালা জন্মায় তা-ই তূর, আর সীনীন মানে সুন্দর বা ভালো। তূরের এ অর্থ নিয়ে আরও কথা আছে ৫২:১ আয়াতের লেখায়। এভাবে পড়লে আয়াতটিকে নির্দিষ্ট কোনো চূড়ার কথা হতেই হবে, এমন নয়। এ মতের প্রধান কণ্ঠ ইকরিমা। তাঁর ভাবনা ধরা পড়ে এক কথায়: সমতলে যেমন জন্মায়, পাহাড়েও তেমনি জন্মায়। কুরতুবী অন্য জবাবটিও তাঁর নামে আনেন, তাই দুই দিকেই তাঁর নাম আছে। কালবী বলেন, এ হলো গাছপালাওয়ালা পাহাড়। একই জায়গায় মুজাহিদের কয়েকটি সনদে আছে শুধু এটুকু: পাহাড়।"
          },
          {
            "en": "Al-Qurtubi adds to this side. Muqatil and al-Kalbi, he reports, said that every mountain with fruit-bearing trees is sinin and sina'. Al-Akhfash took sinin itself to mean trees, with sininiyya for a single one. If so, the oath follows closely on the fig and the olive of 95:1, moving from the fruit to the wooded height. No commentator read here draws that last link, and it is offered only as an observation. The link they do draw is to Musa (AS).",
            "bn": "এ দিকে কুরতুবী আরও কিছু যোগ করেন। তাঁর বর্ণনায় মুকাতিল ও কালবী বলেছেন, ফলের গাছ আছে এমন প্রতিটি পাহাড়ই সীনীন ও সীনা। আখফাশের মতে সীনীন মানেই গাছ, আর একটি গাছ হলে সীনীনিয়্যাহ। তা-ই যদি হয়, তবে এ শপথ ৯৫:১ আয়াতের ডুমুর ও জলপাইয়ের গা ঘেঁষেই আসে, ফল থেকে গাছে ঢাকা উঁচু ভূমিতে। এই শেষ যোগসূত্রটি এখানে পড়া কোনো তাফসীরকার টানেননি, এ কেবল পাঠকের চোখে পড়া এক মিল। তাঁরা যে সূত্র টানেন, তা মূসা (আঃ)-এর সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good, Blessed, or Borrowed",
          "bn": "সুন্দর, বরকতময়, নাকি ভিনদেশি শব্দ"
        },
        "p": [
          {
            "en": "What does sinin mean? One answer is good, or beautiful. 'Ikrimah gives it in at-Tabari and calls the word Abyssinian: of a beautiful thing, he says, they say sina, sina. Al-Qurtubi has the same meaning through 'Ikrimah from Ibn 'Abbas (RA). Another answer is blessed, which both at-Tabari and al-Qurtubi report from Mujahid. Qatada brings the two together. In one chain in at-Tabari he says: a blessed mountain in Sham. In another: a mountain in Sham, blessed and beautiful.",
            "bn": "সীনীন শব্দের অর্থ কী? এক জবাব: সুন্দর বা ভালো। তাবারীতে কথাটি ইকরিমার। তিনি বলেন শব্দটি হাবশি ভাষার, সুন্দর জিনিস দেখলে তারা বলে সীনা সীনা। কুরতুবী একই অর্থ আনেন ইকরিমার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে। আরেক জবাব: বরকতময়। তাবারী ও কুরতুবী দুজনেই এটি বর্ণনা করেন মুজাহিদ থেকে। কাতাদার কথায় দুটি অর্থ এক হয়ে যায়। তাবারীর এক সনদে তিনি বলেন, শামের এক বরকতময় পাহাড়। আরেক সনদে বলেন, শামের এক পাহাড়, বরকতময় ও সুন্দর।"
          },
          {
            "en": "Al-Baghawi gathers his list at 23:20, where he says that the same dispute covers Sina' there and Sinin here. Ad-Dahhak calls the word Nabataean, 'Ikrimah Abyssinian, and an unnamed view Syriac, meaning thick with trees. Others in his list hear a plain name. Mujahid, in a second report, says Sina is the name of particular stones found by the mountain. 'Ikrimah, in a second report, says it is the name of the place where the mountain stands. Ma'arif al-Qur'an, on the same verse, also calls Sinai the name of the area.",
            "bn": "বাগাভী মতগুলো সাজিয়েছেন ২৩:২০ আয়াতে। সেখানে তিনি বলেন, ওখানকার সীনা আর এখানকার সীনীন, দুটি নিয়েই এই মতভেদ। দাহহাক শব্দটিকে বলেন নাবাতী, ইকরিমা বলেন হাবশি। নাম না নেওয়া এক মতে শব্দটি সুরিয়ানি, অর্থ ঘন গাছে ঢাকা। তাঁর তালিকার অন্যরা একে নিছক নাম হিসেবে নেন। মুজাহিদের দ্বিতীয় এক বর্ণনায় সীনা হলো পাহাড়টির কাছে পাওয়া বিশেষ কিছু পাথরের নাম। ইকরিমার দ্বিতীয় এক বর্ণনায় এ হলো সেই জায়গার নাম, যেখানে পাহাড়টি আছে। একই আয়াতের আলোচনায় মাআরিফুল কুরআনও সিনাইকে বলে এলাকার নাম।"
          },
          {
            "en": "So one word is given three languages, and apart from 'Ikrimah's remark these passages quote no evidence for any of them. The older question behind this, whether the Qur'an holds words that are not Arabic, is touched on in the article on 2:63. Here it is enough to notice how the record was kept. Early teachers said what they knew of an unusual word, and later books set their answers side by side, names attached.",
            "bn": "একটি শব্দের জন্য তিনটি ভাষার নাম এল। ইকরিমার ওই মন্তব্যটুকু ছাড়া কোনোটির পক্ষেই এ আলোচনাগুলো প্রমাণ দেয় না। এর পেছনে আছে পুরোনো এক প্রশ্ন: কুরআনে কি আরবি ছাড়া অন্য ভাষার শব্দ আছে? ২:৬৩ আয়াতের লেখায় প্রশ্নটি অল্প কথায় এসেছে। এখানে শুধু খেয়াল করার মতো, কথাগুলো কীভাবে সংরক্ষিত হয়েছে। প্রথম যুগের শিক্ষকেরা এক অচেনা ধরনের শব্দ পেয়ে যা জানতেন বলেছেন। পরের কিতাবগুলো জবাবগুলো পাশাপাশি রেখে দিয়েছে, কার কথা কোনটি সেই নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Tanwin Would Have Shown",
          "bn": "তানবীন থাকলে যা বোঝা যেত"
        },
        "p": [
          {
            "en": "At-Tabari then chooses. The view closest to being right, he writes, is that Tur Sinin is a known mountain. Tur is a mountain with vegetation, and joining it to Sinin tells us which. His argument is from grammar. If Sinin described the mountain, as those say who explain it as beautiful or blessed, then tur would carry tanwin, the n sound that closes an indefinite noun. A thing, he says, is not annexed to its own description unless some reason calls for it.",
            "bn": "এরপর তাবারী নিজের মত বেছে নেন। তিনি লেখেন, সঠিক হওয়ার সবচেয়ে কাছাকাছি কথা হলো, তূরে সীনীন এক পরিচিত পাহাড়। তূর মানে গাছপালাওয়ালা পাহাড়, আর সীনীনের সঙ্গে জুড়ে দেওয়ায় বোঝা যায় কোনটি। তাঁর যুক্তি ব্যাকরণের। যাঁরা সুন্দর বা বরকতময় বলেন, তাঁদের কথামতো সীনীন যদি পাহাড়ের গুণ হতো, তাহলে তূর শব্দে তানবীন থাকত, অর্থাৎ অনির্দিষ্ট শব্দের শেষে যে ন-ধ্বনি আসে। তিনি বলেন, বিশেষ কারণ ছাড়া কোনো জিনিসকে তার নিজের গুণের সঙ্গে এভাবে সম্বন্ধ করা হয় না।"
          },
          {
            "en": "He reasons the same way about Sina' at 23:20, and the article there follows him. Al-Qurtubi brings a related point from Abu 'Ali about the word's shape. Sinin is built on a pattern that repeats its last root letter, the nun. And it does not take full inflection, just as Sina' does not, because it was made the name of a stretch of ground or a land. Had it been made the name of something masculine, it would have been fully inflected. This account too treats Sinin as a name.",
            "bn": "২৩:২০ আয়াতে সীনা নিয়েও তাঁর যুক্তি একই, সেখানকার লেখায় তা আছে। শব্দটির গড়ন নিয়ে কাছাকাছি এক কথা কুরতুবী আনেন আবূ আলী থেকে। সীনীন এমন ছাঁচে গড়া, যেখানে মূলের শেষ হরফ নূন দুবার আসে। আর শব্দটির শেষে সব রকম ই'রাব চলে না, যেমন চলে না সীনা শব্দে। কারণ, এটিকে বানানো হয়েছে এক ভূখণ্ড বা জমিনের নাম। পুরুষবাচক কিছুর নাম বানানো হলে সব ই'রাবই চলত। এ ব্যাখ্যাতেও সীনীন আসলে নাম।"
          },
          {
            "en": "So for at-Tabari and Abu 'Ali the grammar points to a name, while the glosses beautiful and blessed keep their holders. The two sides are closer than they look. At 23:20 at-Tabari calls the mountain blessed in plain words; what he denies is that the word Sina' means blessed. A place can carry a proper name and a blessing at once, and a reader who cannot settle the word loses nothing of the oath.",
            "bn": "তাবারী ও আবূ আলীর কাছে ব্যাকরণ তাহলে দেখায় নামের দিকে, আর সুন্দর ও বরকতময় অর্থ দুটিও থেকে যায় তাদের প্রবক্তাদের সঙ্গে। দুই পক্ষের দূরত্ব যতটা মনে হয় ততটা নয়। ২৩:২০ আয়াতে তাবারী নিজেই পাহাড়টিকে সোজা কথায় বরকতময় বলেন। তাঁর আপত্তি শুধু এটুকুতে যে সীনা শব্দের অর্থ বরকতময়। কোনো জায়গার নিজস্ব নামও থাকতে পারে, বরকতও থাকতে পারে। যে পাঠক শব্দটির ফয়সালা করতে পারেন না, শপথের কিছুই তাঁর হাতছাড়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured for Its Ground",
          "bn": "যে জমিনের জন্য এই সম্মান"
        },
        "p": [
          {
            "en": "Why swear by this mountain? Al-Qurtubi gives his reason directly: because it is in Sham and the Holy Land, and Allah has blessed them both, as He says in 17:1 of al-Masjid al-Aqsa, whose surroundings We have blessed. Qatada too had placed the mountain in Sham. Ma'arif al-Qur'an gives a reason that covers all four oaths. It is the abundant blessing found in the two trees, in Tur and in the City of Makkah alike, and the article on 95:1 sets it beside the other reasons given for the trees.",
            "bn": "এই পাহাড়ের শপথ কেন? কুরতুবী কারণটি সোজাসুজি বলেন। পাহাড়টি শাম ও পবিত্র ভূমিতে, আর আল্লাহ দুটিতেই বরকত দিয়েছেন। প্রমাণ হিসেবে তিনি আনেন ১৭:১ আয়াত, যেখানে মসজিদুল আকসার কথায় আল্লাহ বলেন, যার চারপাশে আমি বরকত দিয়েছি। কাতাদাও পাহাড়টির জায়গা বলেছিলেন শাম। মাআরিফুল কুরআনের দেওয়া কারণে চারটি শপথই এসে যায়। তা হলো অঢেল বরকত, যা আছে গাছ দুটিতে, তূরে আর মক্কা নগরীতে। গাছ দুটির অন্য কারণগুলোর পাশে এটিও আছে ৯৫:১ আয়াতের লেখায়।"
          },
          {
            "en": "Ma'arif al-Qur'an also relates a reading in which the oaths take in the holy places where men inspired by Allah were born and raised as prophets. At 95:3 Ibn Kathir reports something similar from some of the imams, three places and three great messengers, with Sinai in the middle; the article on 95:4 sets it out. Both readings are about where revelation came.",
            "bn": "মাআরিফুল কুরআন আরেকটি ব্যাখ্যাও জানায়। তাতে শপথগুলোর মধ্যে এসে যায় সেসব পবিত্র স্থান, যেখানে আল্লাহর ওহী পাওয়া মানুষেরা জন্মেছেন ও নবী হয়েছেন। ইবন কাসীর ৯৫:৩ আয়াতে কয়েকজন ইমামের কাছাকাছি এক কথা আনেন: তিনটি স্থান, তিনজন মহান রাসূল, মাঝখানে সিনাই। ৯৫:৪ আয়াতের লেখায় তার বিবরণ আছে। দুটি ব্যাখ্যারই বিষয় ওহী কোথায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Traveller Asks Ibn 'Umar",
          "bn": "ইবন উমর (রাঃ)-এর কাছে এক মুসাফির"
        },
        "p": [
          {
            "en": "One report in at-Tabari turns the name into a travel plan. Qaza'ah told Ibn 'Umar (RA) that he wanted to go to Bayt al-Maqdis and Tur Sinin. He answered: \"Do not go to Tur Sinin. You do not want to leave any trace of a prophet without treading on it\" (our translation). This is a Companion's answer to one man, not a saying of the Prophet ﷺ. At-Tabari lists it among the reports for the mountain of Musa (AS), and draws no ruling from it.",
            "bn": "তাবারীর এক বর্ণনায় নামটি এসে পড়ে সফরের কথায়। কাযা'আহ ইবন উমর (রাঃ)-কে জানালেন, তিনি বায়তুল মাকদিস ও তূরে সীনীনে যেতে চান। তিনি জবাব দিলেন: \"তূরে সীনীনে যেয়ো না। কোনো নবীর চিহ্ন তোমরা না মাড়িয়ে ছাড়তে চাও না\" (আমাদের অনুবাদ)। এ একজন সাহাবীর জবাব, একজন মানুষকে বলা। নবী ﷺ-এর বাণী নয়। তাবারী একে রেখেছেন মূসা (আঃ)-এর পাহাড় বলা বর্ণনাগুলোর মধ্যে, আর এ থেকে কোনো হুকুম বের করেননি।"
          },
          {
            "en": "Abu Hurayrah (RA) did make a journey to at-Tur. In Sunan an-Nasa'i (1430), within a long narration about Friday, he says he went out to it, and that Basrah ibn Abi Basrah al-Ghifari (RA) met him afterwards and told him that, had they met before, he would not have gone. Basrah's reason was something he had heard the Prophet ﷺ say about travelling to mosques. The entry in an-Nasa'i carries no grading from him, and it does not say which mountain at-Tur is.",
            "bn": "আবূ হুরায়রা (রাঃ) কিন্তু তূরে গিয়েছিলেন। সুনান নাসাঈতে (১৪৩০) জুমার দিন নিয়ে দীর্ঘ এক বর্ণনার ভেতরে তিনি নিজেই সে কথা বলেন। পরে তাঁর দেখা হয় বাসরাহ ইবন আবী বাসরাহ আল-গিফারী (রাঃ)-এর সঙ্গে। বাসরাহ তাঁকে বলেন, আগে দেখা হলে আপনার আর যাওয়া হতো না। কারণ, মসজিদের উদ্দেশে সফর নিয়ে তিনি নবী ﷺ-এর মুখে এক কথা শুনেছিলেন। নাসাঈ এ বর্ণনায় নিজের কোনো মান উল্লেখ করেননি। তূর বলতে কোন পাহাড়, বর্ণনায় তা-ও বলা নেই।"
          },
          {
            "en": "So the reports read here hold two Companions who spoke against going, and another, Abu Hurayrah (RA), who had gone. They are not the whole of what has been said about such journeys. No commentary read here draws a ruling on travel from 95:2, and this article gives none. Nothing in it is a ground for blaming a Muslim who visits a place out of love. The verse names the mountain in an oath, and then the surah moves on to the city.",
            "bn": "এখানে পড়া বর্ণনায় তাহলে দুই সাহাবী যাওয়ার বিপক্ষে বলেছেন, আর আবূ হুরায়রা (রাঃ) নিজে গিয়েছিলেন। এ ধরনের সফর নিয়ে যত কথা হয়েছে, এটুকুই তার সব নয়। এখানে পড়া কোনো তাফসীর ৯৫:২ আয়াত থেকে সফরের কোনো হুকুম বের করেনি, এ লেখাও কোনো হুকুম দিচ্ছে না। ভালোবেসে কোনো জায়গা দেখতে যাওয়া মুসলিমকে দোষ দেওয়ার কোনো কারণ এ লেখায় নেই। শপথে পাহাড়টির নাম আসে, তারপর সূরা এগিয়ে যায় নগরীর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited Behind 'Umar",
          "bn": "উমর (রাঃ)-এর পেছনে শোনা তিলাওয়াত"
        },
        "p": [
          {
            "en": "'Amr ibn Maymun remembered hearing these oaths in prayer. In at-Tabari he says he prayed Maghrib behind 'Umar ibn al-Khattab (RA), who recited this surah in the first rak'ah; the report quotes it as far as Tur Sinin and adds a gloss, it is a mountain. In al-Qurtubi, who cites Ibn al-Anbari, the prayer is 'Isha, the place is Makkah, and 'Umar (RA) raised his voice in honour of the House. In the second rak'ah he recited Surah al-Fil and Surah Quraysh together.",
            "bn": "আমর ইবন মায়মূনের মনে ছিল, এই শপথগুলো তিনি নামাযে শুনেছেন। তাবারীতে তিনি বলেন, উমর ইবনুল খাত্তাব (রাঃ)-এর পেছনে তিনি মাগরিব পড়েছিলেন। প্রথম রাকাতে উমর (রাঃ) এ সূরা পড়েন। বর্ণনাটি তূরে সীনীন পর্যন্ত উদ্ধৃত করে অর্থ জুড়ে দেয়: এ এক পাহাড়। কুরতুবী ইবনুল আম্বারীর উল্লেখ করে যা আনেন, তাতে নামাযটি এশার, জায়গাটি মক্কা, আর উমর (রাঃ) আওয়াজ উঁচু করেছিলেন বায়তুল্লাহর সম্মানে। দ্বিতীয় রাকাতে তিনি সূরা ফীল ও সূরা কুরাইশ একসঙ্গে পড়েন।"
          },
          {
            "en": "The two versions do not agree on the prayer, and neither book stops to reconcile them, so both stand here as told. No commentary read here gives an occasion of revelation. What the reports share is a scene: 'Umar (RA) leading the prayer, and the oaths of at-Tin heard aloud. In al-Qurtubi's telling he stands in the very city that 95:3 swears by, and recites the mountain's name on the way to it. Two places of revelation meet in one recitation.",
            "bn": "কোন নামায ছিল, তা নিয়ে দুই বর্ণনা মেলে না। কোনো কিতাবই মেলানোর চেষ্টা করে না, তাই দুটিই যেমন আছে তেমনই থাকল। আয়াতটি নাযিলের কোনো উপলক্ষও এসব তাফসীরে নেই। দুই বর্ণনায় মেলে একটি দৃশ্য: উমর (রাঃ) ইমামতি করছেন, আর সূরা তীনের শপথ শোনা যাচ্ছে সশব্দে। কুরতুবীর বর্ণনায় তিনি দাঁড়িয়ে আছেন ঠিক সেই নগরীতে, ৯৫:৩ আয়াতে যার শপথ। সে আয়াতে পৌঁছানোর পথেই মুখে আসে পাহাড়ের নাম। এক তিলাওয়াতে মিলে যায় ওহীর দুই জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place Known by Its Words",
          "bn": "যে জায়গার পরিচয় সেখানকার কথায়"
        },
        "p": [
          {
            "en": "These commentaries hardly speak of the mountain's height. Only an unnamed view, which al-Baghawi lists at 23:20, hears a word for height in the name Sina'. They know the mountain for the speech heard there, for the prophethood given there, for what grows on it, or for the blessing Allah placed in that land. Our own places of memory can be measured the same way. A mosque where someone first prayed with attention, a room where a parent taught the Qur'an: their worth lies in what was received in them, and it stays alive only if it is carried out of the door.",
            "bn": "পাহাড়টির উচ্চতা নিয়ে এসব তাফসীরে প্রায় কিছুই নেই। শুধু ২৩:২০ আয়াতে বাগাভীর আনা নামহীন এক মতে সীনা শব্দে উচ্চতার অর্থ শোনা হয়েছে। তাঁরা একে চেনান সেখানে শোনা কথা দিয়ে, সেখানে পাওয়া নবুওয়ত দিয়ে, তার গাছপালা দিয়ে, কিংবা ওই ভূমিতে আল্লাহর দেওয়া বরকত দিয়ে। আমাদের নিজেদের স্মৃতির জায়গাগুলোও এভাবে মাপা যায়। যে মসজিদে কেউ প্রথম মন দিয়ে নামায পড়েছে, যে ঘরে মা বা বাবা কুরআন শিখিয়েছেন, সেসবের দাম সেখানে যা পাওয়া গেছে তাতেই। আর তা বেঁচে থাকে তখনই, যখন মানুষ সেটা সঙ্গে নিয়ে দরজা পেরোয়।"
          },
          {
            "en": "So a reader can do something small with these two words. Read one of the passages where the mountain's story is told, 28:29 and 28:30 perhaps, then come back to this surah and hear the oath again. The oath gives only a name. The other passages say what happened there, and the name grows heavier each time. Then ask yourself: what has my Lord told me, and what have I done with it since?",
            "bn": "এ দুটি শব্দ নিয়ে পাঠক ছোট এক কাজ করতে পারেন। পাহাড়টির ঘটনা যেখানে বলা আছে, তার কোনো একটি অংশ পড়ুন, যেমন ২৮:২৯ ও ২৮:৩০। তারপর এ সূরায় ফিরে শপথটি আবার শুনুন। শপথে আছে শুধু নাম। সেখানে কী ঘটেছিল তা বলে অন্য আয়াতগুলো, আর প্রতিবার নামটির ওজন বাড়ে। এবার নিজেকে জিজ্ঞেস করুন: আমার রব আমাকে কী বলেছেন, আর তারপর থেকে আমি তা নিয়ে কী করেছি?"
          }
        ]
      }
    ]
  },
  "95:4": {
    "sections": [
      {
        "h": {
          "en": "What Four Oaths Were For",
          "bn": "চারটি শপথ যে কথার জন্য"
        },
        "p": [
          {
            "en": "Laqad khalaqna-l-insana fi ahsani taqwim: We have certainly created the human being in the best of shapings. Six Arabic words, and they are what the opening of Surah at-Tin has been building toward. The surah swears by the fig and the olive in 95:1, by Mount Sinin in 95:2 and by this secure city in 95:3, and only then says what the oaths were sworn upon. Ma'arif al-Qur'an counts four oaths, the fig, the olive, the mountain and the city, and calls this verse their single subject.",
            "bn": "লাকাদ খালাকনাল ইনসানা ফী আহসানি তাকবীম: আমি মানুষকে সৃষ্টি করেছি সবচেয়ে সুন্দর গড়নে। আরবিতে মোট ছয়টি শব্দ, আর সূরা তীনের শুরুটা এগোচ্ছিল এ কথার দিকেই। ৯৫:১ আয়াতে শপথ তীন ও যায়তূনের, ৯৫:২ আয়াতে তূরে সীনীনের, ৯৫:৩ আয়াতে এই নিরাপদ নগরীর। এরপরই জানানো হয়, শপথগুলো কোন কথার ওপর। মাআরিফুল কুরআন এখানে চারটি শপথ গোনে: তীন, যায়তূন, পাহাড় আর নগরী। তার ভাষায়, চারটিরই বিষয় এই একটি আয়াত।"
          },
          {
            "en": "At-Tabari names the verse in the grammarians' term: this is the answer of the oath, jawab al-qasam, so the sentence runs, by the fig and the olive, We created the human being in the best shaping. He supports it with a report from Qatadah: the oath falls here. Ibn Kathir, al-Baghawi and as-Sa'di use the other standard term, al-muqsam 'alayh, the thing sworn upon. The oaths are the preparation, and the verse that follows them carries their weight; the rest of the surah, down to the closing question in 95:8, unfolds from it.",
            "bn": "তাবারী ব্যাকরণের পরিভাষায় আয়াতটির পরিচয় দেন: এটি জাওয়াবুল কাসাম, অর্থাৎ শপথের জবাব। তাহলে বাক্যটা দাঁড়ায় এমন: তীন ও যায়তূনের শপথ, আমি মানুষকে সৃষ্টি করেছি সেরা গড়নে। নিজের কথার পক্ষে তিনি কাতাদার একটি বর্ণনা আনেন: শপথ এসে পড়েছে এখানেই। ইবন কাসীর, বাগাভী ও সা'দী ব্যবহার করেন আরেকটি প্রচলিত পরিভাষা, আল-মুকসাম আলাইহি, যে কথার ওপর শপথ করা হয়েছে। শপথগুলো ভূমিকা মাত্র, তাদের ভার বহন করে এই আয়াত। সূরার বাকি অংশ, ৯৫:৮ আয়াতের শেষ প্রশ্ন পর্যন্ত, এখান থেকেই খুলতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruits, Mosques and Messengers",
          "bn": "ফল, মসজিদ, নাকি নবীদের দেশ"
        },
        "p": [
          {
            "en": "On the fig, Ibn Kathir reports al-'Awfi's narration from Ibn 'Abbas that at-tin is the mosque of Nuh (AS), built upon Mount al-Judi, while Mujahid said: it is this fig that you have. On the olive he reports Ka'b al-Ahbar, Qatadah and Ibn Zayd: it is the mosque of Jerusalem, Bayt al-Maqdis; Mujahid and 'Ikrimah said: it is this olive which you press. The Muyassar takes the plain route and calls them two well-known fruits. Both kinds of reading stand in the record, and the verse is not made to choose.",
            "bn": "তীন প্রসঙ্গে ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর মত আনেন: তীন হলো নূহ (আঃ)-এর মসজিদ, যা জূদী পাহাড়ের ওপর বানানো হয়েছিল। মুজাহিদ বলেন, এ তো তোমাদের চেনা এই ডুমুরই। যায়তূন প্রসঙ্গে তিনি কা'ব আল-আহবার, কাতাদা ও ইবন যায়দের কথা আনেন: এটি বায়তুল মাকদিসের মসজিদ। মুজাহিদ ও ইকরিমা বলেন, এ সেই জলপাই, যা তোমরা পিষে তেল বের করো। মুয়াসসার সোজা পথে হাঁটে: দুটিই সুপরিচিত ফল। দুই ধরনের ব্যাখ্যাই তাফসীরের ভাণ্ডারে আছে। আয়াতকে এর কোনো একটি বেছে নিতে বাধ্য করা হয় না।"
          },
          {
            "en": "The other two oaths are settled. Ka'b al-Ahbar and others say Tur Sinin is the mountain on which Allah spoke to Musa (AS), and the Muyassar says the same. This secure city is Makkah: Ibn Kathir lists Ibn 'Abbas, Mujahid, 'Ikrimah, al-Hasan, Ibrahim an-Nakha'i, Ibn Zayd and Ka'b al-Ahbar for it, then adds that there is no difference of opinion about it. The Muyassar glosses al-amin as secure from every fear, and calls Makkah the place where Islam came down.",
            "bn": "বাকি দুই শপথ নিয়ে মতভেদ নেই। কা'ব আল-আহবারসহ অনেকে বলেন, তূরে সীনীন সেই পাহাড়, যেখানে আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেছিলেন। মুয়াসসারও তা-ই বলে। এই নিরাপদ নগরী হলো মক্কা। ইবন কাসীর এ মতের পক্ষে নাম গোনান ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, হাসান, ইবরাহীম নাখঈ, ইবন যায়দ ও কা'ব আল-আহবারের। তারপর যোগ করেন, এ নিয়ে কোনো মতভেদ নেই। মুয়াসসার আল-আমীন শব্দের অর্থ করে সব ভয় থেকে নিরাপদ, আর মক্কাকে বলে ইসলামের অবতরণস্থল।"
          },
          {
            "en": "Ibn Kathir then reports a reading from some of the imams that binds the oaths together. On this view they name three places, to each of which Allah sent a leading messenger with a great law: the land of the fig and the olive, Jerusalem, where 'Isa ibn Maryam (AS) was sent; Mount Sinai, where Allah spoke to Musa (AS); and Makkah, where Muhammad ﷺ was sent. Its holders cite a passage at the end of the Torah naming the three, and read the order as rising from a noble place to a nobler, then to the noblest of them.",
            "bn": "এরপর ইবন কাসীর কয়েকজন ইমামের এমন একটি ব্যাখ্যা উল্লেখ করেন, যা শপথগুলোকে এক সুতোয় গেঁথে দেয়। তাঁদের মতে এখানে তিনটি স্থানের কথা, আর প্রতিটিতে আল্লাহ পাঠিয়েছেন একজন শীর্ষস্থানীয় রাসূল, বড় শরীয়ত দিয়ে। তীন ও যায়তূনের দেশ বায়তুল মাকদিস, যেখানে পাঠানো হয় ঈসা ইবন মারইয়াম (আঃ)-কে। তূরে সীনা, যেখানে আল্লাহ মূসা (আঃ)-এর সঙ্গে কথা বলেন। আর মক্কা, যেখানে পাঠানো হয় মুহাম্মাদ ﷺ-কে। এ মতের লোকেরা তাওরাতের শেষাংশের একটি অনুচ্ছেদ দেখান, যেখানে তিনটি জায়গার নাম আছে। ক্রমটিকে তাঁরা পড়েন ধাপে ধাপে ওঠা হিসেবে: সম্মানিত স্থান, তারপর আরও সম্মানিত, তারপর সবচেয়ে সম্মানিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Glosses on Taqwim",
          "bn": "তাকবীমের তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Taqwim, Ma'arif al-Qur'an explains, means setting a thing aright, laying its foundation straight, or forming it into a fitting shape in balanced measure. At-Tabari reports that the early interpreters differed over what this best shaping is, and he records three groups. The first says: the most balanced creation and the best form. Ibn 'Abbas, through Abu Razin, said: in the most balanced creation. Ibrahim an-Nakha'i, Abu al-'Aliyah, Mujahid, Qatadah and al-Kalbi said: in the best form, and Mujahid in other chains: the best creation.",
            "bn": "মাআরিফুল কুরআনের ব্যাখ্যায় তাকবীম মানে কোনো কিছুকে ঠিকঠাক করা, তার ভিত সোজা করে গাঁথা, কিংবা পরিমিত মাপে উপযুক্ত আকৃতি দেওয়া। তাবারী জানান, এই সেরা গড়ন আসলে কী, তা নিয়ে প্রথম যুগের ব্যাখ্যাকারদের মধ্যে মতভেদ ছিল। তিনি তিনটি দলের কথা লেখেন। প্রথম দল বলে: সবচেয়ে ভারসাম্যপূর্ণ সৃষ্টি আর সবচেয়ে সুন্দর চেহারা। আবূ রাযীনের সূত্রে ইবন আব্বাস (রাঃ) বলেন, সবচেয়ে ভারসাম্যপূর্ণ সৃষ্টিতে। ইবরাহীম নাখঈ, আবুল আলিয়া, মুজাহিদ, কাতাদা ও কালবী বলেন, সবচেয়ে সুন্দর চেহারায়। অন্য সূত্রে মুজাহিদের কথা: সবচেয়ে সুন্দর সৃষ্টি।"
          },
          {
            "en": "The second group ties the phrase to a stage of life. In their reading Allah created the human being and brought him to the full evenness of his youth, his hardiness and his strength, the best and most balanced state he will ever be in. 'Ikrimah said: the strong, hardy young man. A report from Ibn 'Abbas says: his youth, when he first grows. The third group points to posture. Ibn 'Abbas, through 'Ikrimah, said that Allah created every creature bent over on its face, except the human being.",
            "bn": "দ্বিতীয় দল কথাটিকে জীবনের একটি পর্বের সঙ্গে জুড়ে দেয়। তাদের ব্যাখ্যায়, আল্লাহ মানুষকে সৃষ্টি করে তাকে পৌঁছে দিয়েছেন পূর্ণ যৌবনে, যখন তার শরীর মজবুত আর শক্তি টগবগে। এর চেয়ে সুন্দর ও সুষম অবস্থা তার জীবনে আর আসে না। ইকরিমা বলেন: শক্তিশালী, পোক্ত যুবক। ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনায় আছে: বেড়ে ওঠার শুরুর দিকের যৌবন। তৃতীয় দল তাকায় দেহের ভঙ্গির দিকে। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেন, আল্লাহ সব প্রাণীকে মুখ নিচু করে ঝুঁকে থাকা অবস্থায় সৃষ্টি করেছেন, মানুষ ছাড়া।"
          },
          {
            "en": "At-Tabari's own preference is the first: the best and most balanced form. His reason is grammatical. Ahsani taqwim describes a noun that has been left unsaid, so the full thought is in a shaping, the best of shapings, as if the verse said: We created him in a shaping that is the best shaping. He calls this the most correct of the views, in his usual formula. The youth and the upright posture remain in his record as what their narrators said, each with its chain.",
            "bn": "তাবারী নিজে প্রথম মতটিকেই অগ্রাধিকার দেন: সবচেয়ে সুন্দর ও ভারসাম্যপূর্ণ আকৃতি। তাঁর যুক্তি ব্যাকরণের। আহসানি তাকবীম এমন এক বিশেষ্যের গুণ বলছে, যা বাক্যে উহ্য রাখা হয়েছে। পুরো কথাটা তাই এরকম: এক গড়নে, যা সব গড়নের সেরা। যেন আয়াত বলছে, আমি তাকে এমন গড়নে বানিয়েছি, যা শ্রেষ্ঠ গড়ন। তাঁর চেনা ভঙ্গিতে তিনি একে বলেন মতগুলোর মধ্যে সবচেয়ে সঠিক। যৌবন আর সোজা ভঙ্গির ব্যাখ্যা দুটিও তাঁর সংকলনে থেকে যায়, যাঁরা বলেছেন তাঁদের কথা হিসেবে, প্রতিটি নিজ নিজ সনদসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright, With Hands and Reason",
          "bn": "সোজা দেহ, হাত আর বুদ্ধি"
        },
        "p": [
          {
            "en": "The later commentators spell out what the best shaping contains. Ibn Kathir: Allah created the human being in the best image and shape, upright in stature, with even, well-made limbs. Al-Baghawi: the most balanced stature and the best form, since every animal was created bent toward the ground except the human being, made tall, taking his food with his hand, adorned with reason and discernment. As-Sa'di: complete in creation, proportioned in limb, upright, lacking nothing he needs outwardly or inwardly.",
            "bn": "পরের যুগের মুফাসসিররা খুলে বলেন, এই সেরা গড়নের ভেতরে কী কী আছে। ইবন কাসীর বলেন: আল্লাহ মানুষকে বানিয়েছেন সবচেয়ে সুন্দর চেহারা ও আকৃতিতে, সোজা দাঁড়ানো দেহে, সুষম আর সুগঠিত অঙ্গপ্রত্যঙ্গ দিয়ে। বাগাভীর কথা: সবচেয়ে সুষম কাঠামো আর সুন্দরতম চেহারা। কারণ প্রতিটি প্রাণী মাটির দিকে ঝুঁকে আছে, শুধু মানুষ লম্বা হয়ে দাঁড়ায়, নিজের হাতে খাবার তুলে নেয়, আর তাকে সাজানো হয়েছে বুদ্ধি ও বিচারশক্তি দিয়ে। সা'দী বলেন: পূর্ণাঙ্গ সৃষ্টি, মাপমতো অঙ্গ, সোজা দেহ। বাইরে বা ভেতরে যা দরকার, তার কিছুই তার কম নেই।"
          },
          {
            "en": "Al-Qurtubi says the generality of commentators explain the phrase as his balance and the evenness of his youth, and adds the fluent tongue, and the hand and fingers with which he grasps. He quotes Abu Bakr ibn Tahir: adorned with reason, carrying out the command, guided by discernment. Then Ibn al-'Arabi: Allah has no creation finer than the human being, made living, knowing, able, willing, speaking, hearing, seeing, planning and wise. Ma'arif al-Qur'an sums it up as the best natural powers and qualities, given to no other creature.",
            "bn": "কুরতুবী বলেন, অধিকাংশ মুফাসসির কথাটির ব্যাখ্যা করেছেন মানুষের ভারসাম্য আর যৌবনের পূর্ণতা দিয়ে। তিনি যোগ করেন সাবলীল জিহ্বা, আর হাত ও আঙুল, যা দিয়ে সে আঁকড়ে ধরে। আবূ বকর ইবন তাহিরের কথা তিনি উদ্ধৃত করেন: বুদ্ধিতে সাজানো, আদেশ পালনকারী, বিচারশক্তিতে পথ পাওয়া। তারপর ইবনুল আরাবীর উক্তি: আল্লাহর সৃষ্টিতে মানুষের চেয়ে সুন্দর কিছু নেই। তাকে দেওয়া হয়েছে জীবন, জ্ঞান, সামর্থ্য, ইচ্ছা, বাকশক্তি, শ্রবণ, দৃষ্টি, পরিকল্পনা আর প্রজ্ঞা। মাআরিফুল কুরআনের সারকথা: মানুষকে দেওয়া হয়েছে সেরা স্বভাবগত শক্তি ও গুণ, যা আর কোনো সৃষ্টিকে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "From Head to Feet",
          "bn": "মাথা থেকে পা পর্যন্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the phrase into an inventory. The human being, he writes, is the finest of Allah's creation inwardly and outwardly, in beauty of form and marvel of composition: the head and what it holds, the chest and what it gathers, the belly and what it contains, the hands and what they grip, the feet and what they carry. That, he adds, is why the philosophers called the human being the small world, since everything found in created things is gathered in him.",
            "bn": "কুরতুবী কথাটিকে একটা তালিকায় রূপ দেন। তাঁর ভাষায়, ভেতরে ও বাইরে মানুষই আল্লাহর সেরা সৃষ্টি, চেহারার সৌন্দর্যে আর গঠনের বিস্ময়ে। মাথা, আর তার ভেতরে যা আছে। বুক, আর তাতে যা জমা। পেট, আর তার ভেতরে যা ধরা। দুই হাত, আর তারা যা আঁকড়ে ধরে। দুই পা, আর তারা যা বয়ে নেয়। তিনি যোগ করেন, এ কারণেই দার্শনিকেরা মানুষকে বলেছেন ছোট জগৎ। সৃষ্টিজগতে যা কিছু আছে, সবই তার মধ্যে একত্র হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an, drawing on al-Qurtubi, carries the list further. Every limb can move in many ways; the hands and arms hold, move and lift; the thumb alone is a masterpiece without which nothing could be gripped. Ears, eyes, mouth, teeth and nose are each a wonder, gathered on the head so that each completes the others. The tongue's flexibility, the setting of the teeth and the vocal cords let the same throat roar or sing. The Sufis, it adds, supported the idea of the small world.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর সূত্র ধরে তালিকাটা আরও লম্বা করে। প্রতিটি অঙ্গ নানা দিকে নড়তে পারে। হাত আর বাহু দিয়ে মানুষ ধরে, সরায়, তোলে। শুধু বুড়ো আঙুলটাই সৃষ্টির এক অনন্য নমুনা, এটা না থাকলে কিছুই মুঠোয় ধরা যেত না। কান, চোখ, মুখ, দাঁত, নাক, প্রতিটিই আলাদা বিস্ময়, আর মাথায় এরা এমনভাবে বসানো যে একটি আরেকটিকে পূর্ণ করে। জিহ্বার নমনীয়তা, দাঁতের বিন্যাস আর কণ্ঠনালী মিলে একই গলা গর্জনও করতে পারে, গানও গাইতে পারে। মাআরিফুল কুরআন আরও জানায়, সুফিরাও এই ছোট জগতের ধারণা সমর্থন করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Old Age or the Fire",
          "bn": "বার্ধক্য, নাকি জাহান্নাম"
        },
        "p": [
          {
            "en": "Then comes 95:5: thumma radadnahu asfala safilin, then We return him to the lowest of the low. Ibn Kathir reports two readings, and the disagreement is real. The first is the Fire. Mujahid, Abu al-'Aliyah, al-Hasan, Ibn Zayd and others said it, and Ibn Kathir explains: after this attractiveness and beauty, their destination is the Fire if they disobey Allah and deny the messengers. The Muyassar reads it the same way: We return him to the Fire if he does not obey Allah and follow the messengers.",
            "bn": "এরপর ৯৫:৫ আয়াত: সুম্মা রাদাদনাহু আসফালা সাফিলীন, তারপর আমি তাকে ফিরিয়ে দিই নিচুদের চেয়েও নিচে। ইবন কাসীর এর দুই ব্যাখ্যা দেন, আর মতভেদটা সত্যিকারের। প্রথম ব্যাখ্যায় এটি জাহান্নাম। মুজাহিদ, আবুল আলিয়া, হাসান, ইবন যায়দসহ অনেকে এ কথা বলেছেন। ইবন কাসীর বুঝিয়ে বলেন: এত সৌন্দর্য আর রূপের পরও তাদের শেষ ঠিকানা জাহান্নাম, যদি তারা আল্লাহর নাফরমানি করে আর রাসূলদের মিথ্যা বলে। মুয়াসসারও একই পথে চলে: আল্লাহর আনুগত্য না করলে আর রাসূলদের অনুসরণ না করলে আমি তাকে জাহান্নামে ফিরিয়ে দিই।"
          },
          {
            "en": "The second reading is decrepit old age, reported from Ibn 'Abbas and 'Ikrimah, and Ibn Kathir notes that Ibn Jarir at-Tabari preferred it. The same two names stand behind the youth-and-strength gloss of ahsani taqwim in at-Tabari's record. Read together, their account of the two verses runs from the prime of a person's youth to the frailest point of his old age, the whole arc of a bodily life.",
            "bn": "দ্বিতীয় ব্যাখ্যায় এটি জরাজীর্ণ বার্ধক্য। এ মত বর্ণিত হয়েছে ইবন আব্বাস (রাঃ) ও ইকরিমা থেকে, আর ইবন কাসীর জানান, ইবন জারীর তাবারী এটিকেই অগ্রাধিকার দিয়েছেন। খেয়াল করার মতো ব্যাপার, তাবারীর সংকলনে আহসানি তাকবীমের যৌবন ও শক্তির ব্যাখ্যাও এই দুজনেরই। দুটো মিলিয়ে পড়লে দুই আয়াতে তাঁদের বর্ণনা চলে যৌবনের পূর্ণতা থেকে বার্ধক্যের সবচেয়ে দুর্বল বিন্দু পর্যন্ত, দেহের গোটা জীবনপথ জুড়ে।"
          },
          {
            "en": "Ibn Kathir himself favours the Fire, and gives his reason from 95:6. That verse excepts those who believe and do righteous deeds; if the low place were old age, the believers could not be excepted from it, since some of them also reach the senility of age. He does not record how the holders of the old-age reading answer this. Both readings are kept here as they stand, each with its own authorities, and the verse is read under both without a verdict.",
            "bn": "ইবন কাসীর নিজে জাহান্নামের ব্যাখ্যাকেই বেছে নেন, আর যুক্তি আনেন ৯৫:৬ আয়াত থেকে। সেখানে ঈমানদার ও সৎকর্মশীলদের আলাদা করা হয়েছে। নিচের ঠিকানা যদি বার্ধক্য হতো, তবে মুমিনদের তা থেকে আলাদা করা যেত না, কারণ তাদের কেউ কেউও বার্ধক্যের অক্ষমতায় পৌঁছায়। বার্ধক্যের মতের লোকেরা এর কী জবাব দেন, ইবন কাসীর তা উল্লেখ করেননি। এখানে দুই ব্যাখ্যাই যেমন আছে তেমন রাখা হলো, প্রত্যেকটির পেছনে নিজ নিজ আলেমদের নাম। কোনো রায় না দিয়ে আয়াতটিকে দুই আলোতেই পড়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reward Never Cut Off",
          "bn": "যে প্রতিদান কখনো থামে না"
        },
        "p": [
          {
            "en": "Who is the human being of these verses? Al-Qurtubi records two views. Some said the disbeliever, naming al-Walid ibn al-Mughirah or Kaladah ibn Usayd, on which the passage came down about those who denied the resurrection; others said Adam and his descendants. Either way, 95:6 names the exception: those who believe and do righteous deeds, fa-lahum ajrun ghayru mamnun, for they have a reward uninterrupted. Ibn Kathir explains it as a reward that will not end. The Muyassar calls it immense, not cut off and not diminished.",
            "bn": "এ আয়াতগুলোর মানুষ কে? কুরতুবী দুটি মত উল্লেখ করেন। কেউ বলেছেন কাফির, আর নাম নিয়েছেন ওয়ালীদ ইবন মুগীরা কিংবা কালাদা ইবন উসাইদের। সে হিসেবে অংশটি নাযিল হয়েছে পুনরুত্থান অস্বীকারকারীদের প্রসঙ্গে। অন্যরা বলেছেন আদম (আঃ) ও তাঁর বংশধর। যে মতই ধরা হোক, ৯৫:৬ আয়াত ব্যতিক্রমের নাম বলে দেয়: যারা ঈমান আনে ও সৎকাজ করে, ফালাহুম আজরুন গাইরু মামনূন, তাদের জন্য আছে বিরামহীন প্রতিদান। ইবন কাসীরের ব্যাখ্যায়, এমন প্রতিদান যা কখনো শেষ হবে না। মুয়াসসার বলে, বিশাল প্রতিদান, যা কাটা পড়ে না, কমেও না।"
          },
          {
            "en": "Ibn Kathir compares the pairing with 103:1 to 103:3: by time, the human being is in loss, except those who believe and do righteous deeds. In both, a statement about the whole race is followed by illa and the same two qualities. As-Sa'di supplies the bridge from the best shaping to the fall. Such great blessings, he says, call for gratitude; yet most people turn away from thanking the Giver, busy with amusement and play, content for themselves with the lowest of things and the meanest of manners.",
            "bn": "ইবন কাসীর এই জোড়াটিকে মিলিয়ে দেখান ১০৩:১ থেকে ১০৩:৩ আয়াতের সঙ্গে: সময়ের শপথ, মানুষ ক্ষতির মধ্যে আছে, তারা ছাড়া যারা ঈমান আনে ও সৎকাজ করে। দুই জায়গাতেই গোটা মানবজাতি নিয়ে একটি কথা, তারপর ইল্লা, তারপর সেই একই দুই গুণ। সেরা গড়ন থেকে পতন পর্যন্ত সেতুটা গড়ে দেন সা'দী। তাঁর কথায়, এত বড় নিয়ামতের দাবি হলো শোকর। অথচ বেশির ভাগ মানুষ দাতার শোকর থেকে মুখ ফিরিয়ে খেলাধুলা আর তামাশায় ডুবে থাকে। নিজের জন্য তারা বেছে নেয় সবচেয়ে নিচু বিষয় আর সবচেয়ে হীন চরিত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "A Judge Who Wrongs No One",
          "bn": "যিনি কারও ওপর জুলুম করেন না"
        },
        "p": [
          {
            "en": "The surah closes with two questions. 95:7: fa-ma yukadhdhibuka ba'du bi-d-din, so what makes you deny the Recompense after this? Ibn Kathir takes the address as O son of Adam, and paraphrases: you know the beginning, and you know that He who is able to begin creation is able to repeat it, which is easier; so what makes you deny the final return once you know this? The argument comes straight out of 95:4. He who shaped the human being so well can shape him again.",
            "bn": "সূরা শেষ হয় দুটি প্রশ্নে। ৯৫:৭ আয়াত: ফামা ইউকাযযিবুকা বা'দু বিদ্দীন, এরপরও কিসে তোমাকে প্রতিদান দিবসকে মিথ্যা বলাচ্ছে? ইবন কাসীরের মতে সম্বোধনটা আদমসন্তানের প্রতি। তাঁর ব্যাখ্যা মোটামুটি এমন: শুরুটা তো তুমি জানো। এটাও জানো, যিনি সৃষ্টির সূচনা করতে পারেন, তিনি তা আবার করতেও পারেন, আর সেটা আরও সহজ। এসব জানার পরও শেষ ফিরে যাওয়াকে অস্বীকার করছ কেন? যুক্তিটা সরাসরি আসে ৯৫:৪ আয়াত থেকে। যিনি মানুষকে এত সুন্দর গড়নে বানিয়েছেন, তিনি আবারও বানাতে পারেন।"
          },
          {
            "en": "95:8 answers with a question of its own: alaysa-llahu bi-ahkami-l-hakimin, is not Allah the most just of judges? Ibn Kathir explains: the best of judges, who oppresses no one and wrongs no one, and part of His justice is that He will establish the Judgement and give the wronged their due from whoever wronged them in this life. None of the commentaries used here attaches a hadith on a spoken reply to this verse, so none is quoted. The denier of 95:7, like the disbeliever of al-Qurtubi's first view, is a description in the text, licensing nothing against any living person or community.",
            "bn": "৯৫:৮ আয়াত জবাব দেয় আরেকটি প্রশ্নে: আলাইসাল্লাহু বিআহকামিল হাকিমীন, আল্লাহ কি বিচারকদের মধ্যে শ্রেষ্ঠ বিচারক নন? ইবন কাসীর বলেন: তিনি সেরা বিচারক, কারও ওপর জুলুম বা অবিচার করেন না। তাঁর ইনসাফেরই অংশ যে তিনি বিচার কায়েম করবেন, আর দুনিয়ায় যে যার ওপর জুলুম করেছে, মজলুমকে তার কাছ থেকে প্রাপ্য আদায় করে দেবেন। এখানে ব্যবহৃত কোনো তাফসীর এ আয়াতের মুখে বলা জবাব নিয়ে কোনো হাদীস জুড়ে দেয়নি, তাই কোনো হাদীস উদ্ধৃত করা হলো না। ৯৫:৭ আয়াতের অস্বীকারকারী, কুরতুবীর প্রথম মতের কাফিরের মতোই, পাঠের একটি বর্ণনা মাত্র। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "One narration belongs to the surah as a whole, not to this verse. In al-Bukhari's Sahih (769), al-Bara' said: I heard the Prophet ﷺ reciting wat-tini waz-zaytun in the 'Isha' prayer, and I never heard a sweeter voice or a better way of recitation than that of the Prophet. In al-Bara's Arabic the word is ahsan, the same word as the verse's ahsani taqwim. The surah about the finest of shapings was heard, in his account, in the finest of voices.",
            "bn": "একটি হাদীস গোটা সূরার সঙ্গে সম্পর্কিত, আলাদাভাবে এই আয়াতের সঙ্গে নয়। সহীহ বুখারীতে (৭৬৯) বারা (রাঃ) বলেন: আমি নবী ﷺ-কে ইশার নামাযে ওয়াত্তীনি ওয়াযযাইতূন পড়তে শুনেছি। তাঁর চেয়ে সুন্দর কণ্ঠ বা সুন্দর তিলাওয়াত আমি আর কারও কাছে শুনিনি। বারা (রাঃ)-এর আরবিতে শব্দটি আহসান, আয়াতের আহসানি তাকবীমের সেই একই শব্দ। তাঁর বর্ণনায়, সেরা গড়নের কথা বলা সূরাটি শোনা গিয়েছিল সেরা কণ্ঠে।"
          }
        ]
      }
    ]
  },
  "95:6": {
    "sections": [
      {
        "h": {
          "en": "Singular Word, Plural Meaning",
          "bn": "শব্দে এক, অর্থে অনেক"
        },
        "p": [
          {
            "en": "Illa-lladhina amanu wa 'amilu s-salihati fa-lahum ajrun ghayru mamnun: except those who believe and do righteous deeds, for they will have a reward uninterrupted. The verse runs to nine Arabic words, and what they except depends on 95:5. The two readings of that verse, the Fire and decrepit old age, with Ibn Kathir's objection, are set out in the article on 95:4; the connected and disconnected exception, with at-Tabari's preference, in the article on 95:8. This page takes up what those leave aside: the reports at-Tabari gathers behind each reading, and the words given for ghayru mamnun.",
            "bn": "ইল্লাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ফালাহুম আজরুন গাইরু মামনূন: তবে যারা ঈমান আনে ও নেক আমল করে, তাদের জন্য আছে অবিচ্ছিন্ন প্রতিদান। আয়াতটি নয়টি আরবি শব্দের। এই শব্দগুলো কাকে বাদ রাখছে, তা নির্ভর করে ৯৫:৫ আয়াতের অর্থের ওপর। সে আয়াতের দুই ব্যাখ্যা, জাহান্নাম ও চরম বার্ধক্য, আর ইবন কাসীরের আপত্তি ৯৫:৪ আয়াতের প্রবন্ধে আছে। ব্যতিক্রমটি সংযুক্ত না বিচ্ছিন্ন, আর তাবারী কোনটি বেছে নিয়েছেন, তা আছে ৯৫:৮ আয়াতের প্রবন্ধে। এ লেখা ধরছে বাকি দুটি জিনিস: প্রতিটি ব্যাখ্যার পেছনে তাবারী যে বর্ণনাগুলো জড়ো করেছেন, আর গাইরু মামনূন শব্দের নানা অর্থ।"
          },
          {
            "en": "At-Tabari opens with a point of grammar. Those who believe is plural, yet it is excepted from the -hu of radadnahu, We returned him, a singular pronoun standing for al-insan. Those who take the exception as a true one answer that al-insan is singular in form and plural in meaning, because it names the kind, as in 103:2. That, they say, is also why asfala safilin can join a superlative to a plural. Were one particular man meant, it would not be allowed, just as one does not say of a single person hadha afdalu qa'imina, the best of standing ones, but afdalu qa'imin.",
            "bn": "তাবারী শুরু করেন ব্যাকরণের একটি প্রশ্ন দিয়ে। 'যারা ঈমান আনে' কথাটি বহুবচন। অথচ তাকে বাদ রাখা হচ্ছে রাদাদনাহু, 'আমি তাকে ফিরিয়ে দিলাম', এই ক্রিয়ার একবচন সর্বনাম 'হু' থেকে, যা দাঁড়িয়ে আছে আল-ইনসানের জায়গায়। যাঁরা ব্যতিক্রমটিকে প্রকৃত ব্যতিক্রম ধরেন, তাঁদের জবাব হলো: আল-ইনসান শব্দে একবচন হলেও অর্থে বহুবচন, কারণ তা গোটা মানবজাতির নাম। যেমন ১০৩:২ আয়াতে। তাঁদের মতে এ কারণেই আসফালা সাফিলীন কথায় শ্রেষ্ঠত্বসূচক শব্দটি বহুবচনের সঙ্গে জুড়তে পেরেছে। নির্দিষ্ট একজন মানুষ উদ্দেশ্য হলে তা চলত না। একজনকে নিয়ে কেউ বলে না 'হাযা আফদালু কাইমীনা', দাঁড়ানো লোকদের মধ্যে সেরা। বলে 'আফদালু কাইমিন'।"
          },
          {
            "en": "On this account the verse speaks of humankind, and the exception lifts one part of it out. At-Tabari applies the same grammar to the Fire reading, where the pronoun again stands for a collective. Two of that reading's holders speak briefly. Mujahid's gloss is three words: illa man amana, except whoever believed. Al-Hasan, taking the lowest of the low as the Fire, said the verse is like Surat al-'Asr. Both camps that read the exception as a true one share the grammar; what divides them is where the fall leads.",
            "bn": "এই হিসেবে আয়াতটি গোটা মানবজাতির কথা বলছে, আর ব্যতিক্রম তার একটি অংশকে আলাদা করে নিচ্ছে। জাহান্নামের ব্যাখ্যাতেও তাবারী একই ব্যাকরণ খাটান, সেখানেও সর্বনামটি একটি সমষ্টির প্রতিনিধি। সে ব্যাখ্যার দুজন ধারক খুব অল্প কথায় বলেছেন। মুজাহিদের ব্যাখ্যা মাত্র তিনটি শব্দের: ইল্লা মান আমানা, তবে যে ঈমান এনেছে। হাসান হীনতম স্তর বলতে জাহান্নাম বুঝেছেন, আর বলেছেন, এ আয়াত সূরা আসরের মতো। ব্যতিক্রমকে প্রকৃত ব্যতিক্রম ধরা দুই দলই এই ব্যাকরণে একমত। তাঁদের তফাত শুধু এখানে যে পতনটা কোথায় গিয়ে ঠেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Work Stops, the Wage Runs",
          "bn": "কাজ থামে, মজুরি থামে না"
        },
        "p": [
          {
            "en": "The next group in at-Tabari reads the exception as disconnected: the believers are not spared old age, but something is said about them inside it. Its reports turn on one idea, that the work stops and the wage does not. Ibn 'Abbas, through Dawud and 'Ikrimah, said: any man who used to do a righteous deed while he was strong and young, and then became unable to do it, the reward of that deed runs on for him until he dies. Nothing new is asked of the old man. What he once did is kept going on his behalf.",
            "bn": "তাবারীর পরের দলটি ব্যতিক্রমকে বিচ্ছিন্ন ধরে। মুমিনরা বার্ধক্য থেকে রেহাই পায় না, তবে সেই বার্ধক্যের ভেতরেই তাদের সম্পর্কে আলাদা একটি কথা বলা হয়। এ দলের বর্ণনাগুলোর মূল কথা একটাই: কাজ থেমে যায়, মজুরি থামে না। দাউদ ও ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, যে লোক শক্তিমান যুবক থাকতে কোনো নেক আমল করত, তারপর তা করতে অক্ষম হয়ে পড়ল, মৃত্যু পর্যন্ত সেই আমলের সওয়াব তার জন্য চলতে থাকে। বৃদ্ধের কাছে নতুন কিছু চাওয়া হয় না। একসময় সে যা করত, সেটাই তার হয়ে চালু রাখা হয়।"
          },
          {
            "en": "Ibrahim an-Nakha'i said the same, and at-Tabari brings it by four chains, all through Sufyan from Hammad. In one: when the believer reaches the most decrepit age, there is written for him like the best of what he used to do in his youth and health, and that is His saying, a reward uninterrupted. In Waki's chain: when he reaches an old age in which he is unable to work, what he used to do is written for him. Qatadah, through Ma'mar, said: whoever old age overtook while he was doing good has the like of his reward from when he did it.",
            "bn": "ইবরাহীম নাখঈও একই কথা বলেছেন। তাবারী তা এনেছেন চারটি সনদে, সবগুলোই সুফইয়ান হয়ে হাম্মাদ থেকে। একটিতে আছে: মুমিন যখন চরম বার্ধক্যে পৌঁছে যায়, যৌবন ও সুস্থতায় সে যা করত তার সবচেয়ে ভালোটির মতো আমল তার জন্য লেখা হয়, আর এটাই আল্লাহর বাণী, তাদের জন্য আছে অবিচ্ছিন্ন প্রতিদান। ওয়াকী'র সনদে কথাটি আরও সোজা: বার্ধক্যে যখন সে কাজ করতে অক্ষম হয়ে পড়ে, তখন আগে যা করত তা তার জন্য লেখা হয়। মা'মারের সূত্রে কাতাদা এক বাক্যে বলেছেন: নেক আমল করতে থাকা অবস্থায় যাকে বার্ধক্য পেয়ে বসে, আমল করার দিনগুলোর মতো প্রতিদানই সে পায়।"
          },
          {
            "en": "One word in Ibrahim's first wording deserves a second look: ka-ahsani, like the best. The measure written for the old man is not the weakest of his former work, nor some average of it, but the best of what he did while young and well. At-Tabari's own paraphrase, quoted in the article on 95:8, speaks of a reward like the one they had when strong; Ibrahim's wording names the best of it.",
            "bn": "ইবরাহীমের প্রথম বর্ণনার একটি শব্দ আরেকবার দেখার মতো: কাআহসানি, সবচেয়ে ভালোটির মতো। বৃদ্ধের জন্য যে মাপে লেখা হয়, তা তার আগের আমলের সবচেয়ে দুর্বল অংশ নয়, কোনো গড় হিসাবও নয়। মাপটা হলো যৌবনে ও সুস্থ অবস্থায় সে যা করত তার সেরাটা। ৯৫:৮ আয়াতের প্রবন্ধে তাবারীর নিজের যে ব্যাখ্যা উদ্ধৃত হয়েছে, তাতে আছে শক্তিমান থাকার দিনের মতো প্রতিদানের কথা। ইবরাহীমের ভাষ্যে সেটার সেরা অংশের নাম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Dotage Is Not Charged",
          "bn": "অবুঝ বয়সের দায় নেই"
        },
        "p": [
          {
            "en": "A third group, at-Tabari says, gave the exception a further sense: their good deeds are written for them, and their bad deeds are passed over. Ibn 'Abbas, through Abu Razin, said: they are those whom old age has reached; they are not taken to task for a deed they did in their old age, when they are senile and do not understand. Al-Qurtubi gives the same from Ibn 'Abbas in a shorter form: their good deeds are written for them and their bad deeds wiped away, and these are the ones old age has overtaken.",
            "bn": "তাবারী বলেন, আরেক দল ব্যতিক্রমের আরও একটি অর্থ করেছেন: তাদের নেকি লেখা হয়, আর গুনাহ মাফ করে দেওয়া হয়। আবু রাযীনের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, এরা তারাই যাদের বার্ধক্য পেয়ে বসেছে। বুড়ো হয়ে বোধবুদ্ধি হারানোর পর তারা যা করে, তার জন্য তাদের পাকড়াও করা হয় না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে একই কথা আরও সংক্ষেপে এনেছেন: তাদের নেকি লেখা হয়, গুনাহ মুছে দেওয়া হয়, আর এরা হলো তারা যাদের বার্ধক্য ধরে ফেলেছে।"
          },
          {
            "en": "A longer report from Ibn 'Abbas, on Muhammad ibn Sa'd's family chain, joins both. If a man obeyed Allah through all his youth, then grew old until his mind went, there is written for him the like of the righteous deeds of his youth, and he is not taken to task for anything he did in his old age and the loss of his mind, because he is a believer who obeyed Allah when young. Asked by Abu Raja', 'Ikrimah said: Allah pays him his reward, or his work, in full, and does not take him to task when he is returned to the most decrepit age.",
            "bn": "মুহাম্মাদ ইবন সা'দের পারিবারিক সনদে ইবন আব্বাস (রাঃ) থেকে একটি দীর্ঘ বর্ণনা দুই দিককে একসঙ্গে বেঁধেছে। কেউ যদি গোটা যৌবন আল্লাহর আনুগত্যে কাটায়, তারপর বুড়ো হয়ে তার বুদ্ধি লোপ পায়, তবে যৌবনের নেক আমলের মতো আমল তার জন্য লেখা হয়। বার্ধক্যে ও বুদ্ধি হারানোর পর সে যা করে, তার কোনো কিছুর জন্য তাকে ধরা হয় না, কারণ সে মুমিন, যৌবনে আল্লাহর আনুগত্য করেছে। আবু রাজা ইকরিমাকে আয়াতটির কথা জিজ্ঞেস করলে তিনি বলেন: আল্লাহ তাকে তার প্রতিদান, অথবা তার আমল, পুরোপুরি দিয়ে দেন, আর চরম বার্ধক্যে ফিরিয়ে দেওয়া হলে তাকে পাকড়াও করেন না।"
          },
          {
            "en": "Al-Baghawi relays, without a chain, that Ibn 'Abbas said these were people returned to decrepit old age in the time of the Prophet ﷺ, and that Allah sent down their excuse. At-Tabari has the same report under 95:5, with a family chain, and there the Prophet ﷺ is asked about them when their minds had failed. Neither gives a grading, so it is mentioned here and nothing is built on it. What the reports share is plain enough: a believer is not charged with what he did after he could no longer understand it.",
            "bn": "বাগাভী কোনো সনদ ছাড়া ইবন আব্বাস (রাঃ)-এর এই কথা এনেছেন: নবী ﷺ-এর যুগে কিছু লোক চরম বার্ধক্যে পৌঁছেছিল, আর আল্লাহ তাদের ওজরের কথা নাযিল করেন। তাবারী ৯৫:৫ আয়াতের নিচে এ বর্ণনাটি পারিবারিক এক সনদসহ এনেছেন। সেখানে আছে, তাদের বোধ লোপ পেলে নবী ﷺ-কে তাদের সম্পর্কে জিজ্ঞেস করা হয়েছিল। এর মান কেউ বলেননি। তাই এখানে শুধু তার উল্লেখ থাকল, এর ওপর কিছু দাঁড় করানো হলো না। বর্ণনাগুলোর মিলটা অবশ্য স্পষ্ট: বোঝার ক্ষমতা হারানোর পর মুমিন যা করে, তার দায় তার ওপর চাপানো হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sealed on the Best Deed",
          "bn": "সেরা আমলে শেষ হওয়া"
        },
        "p": [
          {
            "en": "'Ikrimah, in at-Tabari's chain through al-Hakam, moves the weight from the length of a life to its close: the very old man, his old age did not harm him if Allah sealed it for him with the best of what he used to do. Al-Baghawi gives the same saying from 'Ikrimah. The decline of the last years, on this report, does not undo what came before, so long as the record ends on good.",
            "bn": "হাকামের সূত্রে তাবারী ইকরিমার যে কথা এনেছেন, তাতে ভার সরে যায় জীবনের দৈর্ঘ্য থেকে তার সমাপ্তির দিকে: অতি বৃদ্ধ লোকটির বার্ধক্য তার কোনো ক্ষতি করেনি, যদি আল্লাহ তার শেষটা করে দেন সে যা করত তার সেরা আমল দিয়ে। বাগাভীও ইকরিমা থেকে একই কথা এনেছেন। এ বর্ণনা অনুযায়ী শেষ বছরগুলোর ক্ষয় আগের অর্জন মুছে দেয় না, যদি আমলনামার শেষটা ভালোর ওপর হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an asks that the exception not be misunderstood. It does not mean that believers will never reach the weakest years, for the confusion of old age comes to some of them too. The sense, it says, is that the decline of body or mind in those years does them no great harm, because their reward does not run out. At-Tabari records others who say the same: the most decrepit age may come to believer and disbeliever alike, and the good a believer used to do runs on for him. So a fading mind is no mark against anyone's faith, worship or recitation.",
            "bn": "মাআরিফুল কুরআন বলে, এই ব্যতিক্রমকে ভুল বোঝা চলবে না। এর মানে এই নয় যে মুমিন কখনো সবচেয়ে দুর্বল বছরগুলোতে পৌঁছাবে না। বার্ধক্যের বিভ্রান্তি তাদের কারও কারও জীবনেও আসে। আসল অর্থ হলো, সে বয়সে শরীর বা মনের ক্ষয় তাদের বড় কোনো ক্ষতি করে না, কারণ তাদের প্রতিদান ফুরায় না। তাবারীও এমন একদল লোকের কথা আনেন, যাঁরা একই কথা বলেন: চরম বার্ধক্য মুমিন ও কাফির দুজনের জীবনেই আসতে পারে, আর মুমিন আগে যে ভালো কাজ করত, তার সওয়াব চলতে থাকে। তাই স্মৃতি ফিকে হয়ে আসা কারও ঈমান, ইবাদত বা তিলাওয়াতের বিরুদ্ধে কোনো প্রমাণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ill or Travelling, Still Written",
          "bn": "অসুখে বা সফরে, তবুও লেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets beside these reports a saying he introduces only with in a hadith: when the servant travels or falls ill, Allah writes for him the like of what he used to do while resident and healthy. Al-Bukhari records it (2996) from Abu Musa, and its wording is quoted in the article on 4:95. In al-Bukhari's report, Abu Burda cites it to Yazid ibn Abi Kabsha, who kept fasting on their journey, saying he had heard it from Abu Musa several times. It is a general narration, not attached to this verse; al-Qurtubi brings it as a parallel.",
            "bn": "এই বর্ণনাগুলোর পাশে কুরতুবী একটি কথা রাখেন, যার ভূমিকায় তিনি শুধু বলেন 'এক হাদীসে': বান্দা যখন সফর করে বা অসুস্থ হয়, ঘরে থাকা ও সুস্থ অবস্থায় সে যা করত, আল্লাহ তার জন্য তেমনই লেখেন। বুখারী (২৯৯৬) এটি আবু মূসা (রাঃ) থেকে এনেছেন, আর এর শব্দ ৪:৯৫ আয়াতের প্রবন্ধে উদ্ধৃত আছে। বুখারীর বর্ণনায় আবু বুরদা কথাটি শোনান ইয়াযীদ ইবন আবী কাবশাকে, যিনি তাঁদের সফরে রোজা রেখে যাচ্ছিলেন। আবু বুরদা বলেন, আবু মূসা (রাঃ)-কে তিনি বহুবার এ কথা বলতে শুনেছেন। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। কুরতুবী একে এনেছেন সমান্তরাল উদাহরণ হিসেবে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the same line: in senility, when the believer can no longer do righteous deeds, the good he did in health is recorded for him, and it names al-Bukhari's report on the traveller and the sick. It also relays a version about the recording angels, attributed to Anas and to al-Baghawi's Sharh as-Sunnah, which was not confirmed here and is only mentioned. The commentators reason from the short interruption to the long one: a fever or a journey ends, old age does not, and the record is kept running through both.",
            "bn": "মাআরিফুল কুরআনও একই রেখা টানে: বার্ধক্যে মুমিন যখন আর নেক আমল করতে পারে না, সুস্থ অবস্থায় করা আমল তার আমলনামায় লেখা হয়। সেখানে মুসাফির ও অসুস্থ ব্যক্তি নিয়ে বুখারীর বর্ণনারও উল্লেখ আছে। আমল লেখক ফেরেশতাদের নিয়ে একটি ভিন্ন বর্ণনাও এতে আছে, যা আনাস (রাঃ) ও বাগাভীর শারহুস সুন্নাহর নামে দেওয়া। তা এখানে যাচাই করা যায়নি, তাই শুধু উল্লেখ করা হলো। তাফসীরকারেরা ছোট বিরতি থেকে বড় বিরতির দিকে যুক্তি টানেন। জ্বর সেরে যায়, সফর শেষ হয়, বার্ধক্য শেষ হয় না। তবু সব ক্ষেত্রেই আমলনামা চালু থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Undiminished, Uncounted, Unbroken",
          "bn": "কমতি নেই, হিসাব নেই, ছেদ নেই"
        },
        "p": [
          {
            "en": "Then the closing phrase, ajrun ghayru mamnun, where at-Tabari again records a disagreement. Ibn 'Abbas, through 'Ali ibn Abi Talha, said ghayru manqus: not diminished. Mujahid, by three chains, and Ibrahim said ghayru mahsub: not counted, not reckoned up. A third gloss at-Tabari gives only with it has been said: ghayru maqtu', not cut off. Three words, then, for one: a reward nothing is taken from, a reward no one tallies, and a reward that does not stop.",
            "bn": "এরপর শেষ অংশ, আজরুন গাইরু মামনূন। এখানেও তাবারী মতভেদ লিখে রেখেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন গাইরু মানকূস: যা কমানো হয় না। মুজাহিদ তিনটি সনদে, আর ইবরাহীমও বলেছেন গাইরু মাহসূব: যা গোনা হয় না, হিসাব কষা হয় না। তৃতীয় অর্থটি তাবারী আনেন শুধু 'বলা হয়েছে' বলে: গাইরু মাকতূ', যা ছিন্ন হয় না। তাহলে একটি শব্দের তিনটি ব্যাখ্যা: এমন প্রতিদান, যা থেকে কিছু কাটা হয় না; যার হিসাব কেউ গোনে না; আর যা কখনো থামে না।"
          },
          {
            "en": "The third is the one the other commentators adopt, and Ibn Kathir's and the Muyassar's forms of it are given in the article on 95:4. As-Sa'di says not cut off, and so does al-Baghawi, who gives a reason tied to the old-age reading: because there is written for him the like of the good he used to do. Ad-Dahhak, in both al-Qurtubi and al-Baghawi, adds a sense of his own: ajrun bi-ghayri 'amal, a reward without work. Al-Baghawi places it straight after his account of the old man whose deeds have stopped.",
            "bn": "অন্য তাফসীরকারেরা তৃতীয় অর্থটিই নিয়েছেন। ইবন কাসীর ও মুয়াসসার কীভাবে বলেছেন, তা ৯৫:৪ আয়াতের প্রবন্ধে আছে। সা'দী বলেন, ছিন্ন হয় না। বাগাভীও তাই বলেন, আর কারণটা দেন বার্ধক্যের ব্যাখ্যার সঙ্গে মিলিয়ে: কেননা আগে সে যে নেক কাজ করত, তার মতোই তার জন্য লেখা হয়। কুরতুবী ও বাগাভী দুজনেই দাহহাকের একটি নিজস্ব ব্যাখ্যা এনেছেন: আজরুন বিগাইরি আমাল, আমল ছাড়াই প্রতিদান। বাগাভী কথাটি রেখেছেন ঠিক সেই বৃদ্ধের আলোচনার পরেই, যার আমল থেমে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Weakened Thing, a Poet's Line",
          "bn": "দুর্বল জিনিস, কবির পঙক্তি"
        },
        "p": [
          {
            "en": "At-Tabari's own choice is the first: not diminished, just as it was for him in the days of his health and youth. He argues from the language. Mamnun, he holds, comes from the Arabs' word manin, said of a thing when it has grown weak. He adds a line of poetry praising a tribe's generosity: ma fi 'ata'ihimu mannun wa la saraf, in their giving there is no mann and no saraf. He explains it as no lessening and no fault. A reward ghayru mamnun is then one from which nothing has been docked.",
            "bn": "তাবারী নিজে প্রথম অর্থটি বেছে নিয়েছেন: কমানো হয় না, সুস্থতা ও যৌবনের দিনে যেমন ছিল, তেমনই থাকে। তাঁর যুক্তি ভাষা থেকে। তাঁর মতে মামনূন এসেছে আরবদের 'মানীন' শব্দ থেকে, যা বলা হয় কোনো কিছু দুর্বল হয়ে পড়লে। এরপর তিনি এক গোত্রের দানশীলতার প্রশংসায় লেখা একটি পঙক্তি আনেন: মা ফী আতাইহিমু মান্নুন ওয়া লা সারাফ, তাদের দানে কোনো মান্ন নেই, কোনো সারাফও নেই। তাঁর ব্যাখ্যায় এর মানে, তাতে কোনো ঘাটতি নেই, কোনো ত্রুটিও নেই। তাহলে গাইরু মামনূন প্রতিদান হলো সেটি, যা থেকে কিছুই কেটে রাখা হয়নি।"
          },
          {
            "en": "As-Sa'di opens his comment with a word from the same root: illa man manna Allahu 'alayhi, except the one on whom Allah has bestowed the favour of faith, righteous deeds and noble character. In his sentence the favour is Allah's and comes first. Then he describes the reward: not cut off, but pleasures abundant, joys in succession and blessings multiplying, in an eternity that does not pass and a bliss that does not change, its fruit lasting, and its shade, the last words taken from 13:35.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শুরু করেন একই ধাতুর একটি শব্দ দিয়ে: ইল্লা মান মান্নাল্লাহু আলাইহি, তবে সে, যাকে আল্লাহ ঈমান, নেক আমল আর উঁচু চরিত্রের অনুগ্রহ দিয়েছেন। তাঁর বাক্যে অনুগ্রহ আল্লাহর, আর সেটা আসে সবার আগে। এরপর তিনি প্রতিদানের বর্ণনা দেন: তা ছিন্ন হয় না, বরং থাকে অঢেল স্বাদ, একের পর এক আনন্দ আর বেড়েই চলা নিয়ামত। এমন অনন্তকালে, যা ফুরায় না। এমন সুখে, যা বদলায় না। তার ফল চিরস্থায়ী, তার ছায়াও। শেষ কথাগুলো ১৩:৩৫ আয়াত থেকে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Frail but Never Useless",
          "bn": "দুর্বল, তবু অকেজো নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the conclusion for the living: even after reaching old age, a believer never becomes useless. It notes that the verse speaks of a reward rather than naming Paradise, which could signify that the reward begins in this world. In their old age, it says, Allah gathers around such people sincere companions who benefit from them until the last moment of their lives. The righteous in frailty remain productive, where the old and the sick are generally thought to be of no further use.",
            "bn": "মাআরিফুল কুরআন জীবিতদের জন্য সিদ্ধান্তটা টানে: বার্ধক্যে পৌঁছানোর পরও মুমিন কখনো অকেজো হয়ে যায় না। সেখানে বলা হয়েছে, আয়াতটি জান্নাতের নাম না নিয়ে প্রতিদানের কথা বলেছে। এর অর্থ হতে পারে, প্রতিদান শুরু হয় এই দুনিয়াতেই। বার্ধক্যে আল্লাহ এমন মানুষদের চারপাশে আন্তরিক সঙ্গী জড়ো করে দেন, যারা জীবনের শেষ মুহূর্ত পর্যন্ত তাঁদের কাছ থেকে উপকার পায়। সাধারণত বৃদ্ধ ও অসুস্থ মানুষকে আর কোনো কাজের মনে করা হয় না। অথচ দুর্বল অবস্থাতেও নেককার মানুষেরা ফল দিয়ে যান।"
          },
          {
            "en": "This needs saying plainly. The verse describes two outcomes, those returned to the lowest of the low and those excepted, and names no living person in either. It licenses nothing against any living person or community. The reports gathered here also rule out one misuse in particular: treating an aged or confused believer as finished, or their condition as a sign against them. On the old-age reading, such a person is the very one the exception protects. On the Fire reading, the verse speaks of where a life ends, and that judgement is Allah's, not ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি দুটি পরিণতির বর্ণনা দেয়: যাদের হীনতম স্তরে ফিরিয়ে দেওয়া হয়, আর যারা ব্যতিক্রম। কোনো দলেই কোনো জীবিত মানুষের নাম নেই। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এখানে জড়ো করা বর্ণনাগুলো বিশেষ করে একটি অপব্যবহার নাকচ করে: কোনো বৃদ্ধ বা দিশেহারা মুমিনকে শেষ হয়ে যাওয়া মানুষ ভাবা, কিংবা তাঁর অবস্থাকে তাঁর বিরুদ্ধে প্রমাণ বানানো। বার্ধক্যের ব্যাখ্যায় এমন মানুষই সেই ব্যতিক্রমের আশ্রয়ে আছেন। জাহান্নামের ব্যাখ্যায় আয়াতটি বলছে জীবনের শেষ গন্তব্যের কথা, আর সে ফয়সালা আল্লাহর, আমাদের নয়।"
          }
        ]
      }
    ]
  },
  "95:8": {
    "sections": [
      {
        "h": {
          "en": "A Question Built for Yes",
          "bn": "যে প্রশ্নের জবাব হ্যাঁ"
        },
        "p": [
          {
            "en": "Alaysa-llahu bi-ahkami-l-hakimin: is not Allah the most just of judges? Four Arabic words close Surah at-Tin, and they close it with a question rather than a statement. Al-Qurtubi explains how such a question works. When the interrogative alif enters a negation, and the sentence carries the sense of making the hearer stop and acknowledge, the whole becomes an affirmation. The question does not ask for information. It asks for agreement, and the answer it is built to draw out is yes.",
            "bn": "আলাইসাল্লাহু বিআহকামিল হাকিমীন: আল্লাহ কি বিচারকদের মধ্যে শ্রেষ্ঠ বিচারক নন? আরবিতে মাত্র চারটি শব্দ, আর এগুলো দিয়েই সূরা আত-তীন শেষ হয়। শেষটা কোনো ঘোষণা নয়, একটি প্রশ্ন। এমন প্রশ্ন কীভাবে কাজ করে, কুরতুবী তা বুঝিয়ে দেন। প্রশ্নবোধক আলিফ যখন না-বাচক বাক্যের শুরুতে বসে, আর বাক্যের ভেতরে থাকে শ্রোতাকে থামিয়ে স্বীকার করিয়ে নেওয়ার ভাব, তখন পুরো কথাটা হয়ে যায় হ্যাঁ-বাচক। এ প্রশ্ন কিছু জানতে চায় না, সম্মতি চায়। আর যে জবাব টেনে আনার জন্য প্রশ্নটা গড়া, তা হলো হ্যাঁ।"
          },
          {
            "en": "He shows the pattern with a line of Arabic verse: are you not the best of all who ride on mounts, the most open-handed of the worlds? No listener takes that line as doubt about the man it praises; it is praise shaped as a question. The Muyassar writes the answer straight into its own gloss. Is not Allah, who made this Day for deciding between people, the most just of judges in all that He has created? Then one word: bala, yes indeed.",
            "bn": "উদাহরণ হিসেবে তিনি একটি আরবি কবিতার চরণ আনেন: তোমরা কি বাহনে চড়া সবার মধ্যে সেরা নও, জগতের সবচেয়ে দরাজ হাতের মানুষ নও? এ চরণ শুনে কেউ ভাবে না যে প্রশংসিত মানুষটিকে নিয়ে কবির সন্দেহ আছে। এটা প্রশ্নের চেহারায় প্রশংসা। মুয়াসসার জবাবটা নিজের ব্যাখ্যার ভেতরেই লিখে দেয়। যিনি মানুষের মধ্যে ফয়সালার জন্য এই দিনটি নির্ধারণ করেছেন, সেই আল্লাহ কি তাঁর সব সৃষ্টির ব্যাপারে শ্রেষ্ঠ বিচারক নন? তারপর একটি শব্দ: বালা, অবশ্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Exact in Making, Just in Judging",
          "bn": "নিখুঁত গড়নে, ন্যায্য বিচারে"
        },
        "p": [
          {
            "en": "The commentators read ahkam in two directions, toward making and toward judging. Al-Qurtubi gives both readings. The first: the most exact in workmanship of all who judge, in everything He created. The second, introduced with it is said: the most just of judges in deciding by the truth and in fairness among His creatures. The first reading looks back to the best of shapings in 95:4; the second looks forward to a Day of decision.",
            "bn": "আহকাম শব্দটি তাফসীরকারেরা দুই দিকে পড়েন: একদিকে সৃষ্টির নিপুণতা, অন্যদিকে বিচার। কুরতুবী দুটো ব্যাখ্যাই দেন। প্রথমটি: যা কিছু তিনি সৃষ্টি করেছেন, তার নির্মাণে তিনি সবচেয়ে নিখুঁত কারিগর। দ্বিতীয়টি তিনি আনেন 'বলা হয়েছে' দিয়ে: সত্য দিয়ে ফয়সালা করা আর সৃষ্টির মধ্যে ইনসাফ করায় তিনি শ্রেষ্ঠ বিচারক। প্রথম ব্যাখ্যা পেছনে তাকায় ৯৫:৪-এর সুন্দরতম গড়নের দিকে। দ্বিতীয়টি সামনে তাকায় ফয়সালার এক দিনের দিকে।"
          },
          {
            "en": "At-Tabari takes the second path and makes the address personal: is not Allah, O Muhammad, the most just of all who have judged, in His rulings and in settling His decree among His servants? Al-Baghawi compresses it into two words, aqda al-qadin, the most decisive of those who pass judgement. Al-Qurtubi adds that the question presses a point on those disbelievers who acknowledged a Maker without beginning. It asks them to carry what they already grant a step further, to the Judge who is coming.",
            "bn": "তাবারী দ্বিতীয় পথ ধরেন, আর সম্বোধনটা করেন ব্যক্তিগত: হে মুহাম্মাদ, আল্লাহ কি তাঁর বিধানে আর বান্দাদের মধ্যে ফয়সালা চূড়ান্ত করায় সব বিচারকের চেয়ে শ্রেষ্ঠ নন? বাগাভী পুরো কথাটা দুই শব্দে বলেন: আকদাল কাদীন, অর্থাৎ যারা রায় দেয় তাদের মধ্যে সবচেয়ে চূড়ান্ত রায়দাতা। কুরতুবী যোগ করেন, এ প্রশ্ন সেই কাফিরদের উপর যুক্তিটা চাপিয়ে দেয়, যারা অনাদি এক স্রষ্টাকে স্বীকার করত। যা তারা আগেই মানে, প্রশ্নটা তাদের সেখান থেকে এক ধাপ এগিয়ে নিয়ে যায় সেই সত্তার দিকে, যিনি বিচার করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Man or Messenger",
          "bn": "মানুষকে, না রাসূলকে"
        },
        "p": [
          {
            "en": "The verse before it, 95:7, asks fa-ma yukadhdhibuka ba'du bi-d-din, and at-Tabari reports that the early interpreters differed over whom it addresses. One group read it as speech to the human being: what makes you deny, O human, after these proofs? Mansur asked Mujahid whether it meant the Prophet ﷺ, and Mujahid answered: Allah forbid! It means the human being. At-Tabari carries that answer through three chains, and al-Kalbi said the same: I created you in the best shaping, so what makes you deny?",
            "bn": "এর আগের আয়াত ৯৫:৭ জিজ্ঞেস করে: ফামা ইউকাযযিবুকা বা'দু বিদ্দীন। তাবারী জানান, এখানে সম্বোধন কার প্রতি, তা নিয়ে প্রথম যুগের ব্যাখ্যাকারদের মধ্যে মতভেদ ছিল। একদল একে মানুষের প্রতি কথা ধরেছেন: হে মানুষ, এসব প্রমাণের পরও কিসে তোমাকে অস্বীকার করায়? মানসূর মুজাহিদকে জিজ্ঞেস করেছিলেন, এখানে কি নবী ﷺ-কে বোঝানো হয়েছে? মুজাহিদ বললেন: আল্লাহর পানাহ! এখানে মানুষকে বোঝানো হয়েছে। তাবারী এ জবাব তিনটি সনদে আনেন। কালবীও একই কথা বলেছেন: আমি তোমাকে সুন্দরতম গড়নে সৃষ্টি করেছি, তবু কিসে তোমাকে অস্বীকার করায়?"
          },
          {
            "en": "A second group took the words as said to the Prophet ﷺ himself. Qatadah glossed them: be certain, after the clear exposition that has come to you from Allah, that Allah is the most just of judges. A third reading treats ma as meaning who: who can call you a liar, O Muhammad, after this exposition, about the Recompense? At-Tabari names this third reading as the most correct. Al-Qurtubi lays out the same three and credits the third to Qatadah and al-Farra', noting that at-Tabari chose it.",
            "bn": "আরেক দল এ কথাকে স্বয়ং নবী ﷺ-এর প্রতি সম্বোধন ধরেছেন। কাতাদা এর ব্যাখ্যা দিয়েছেন: আল্লাহর কাছ থেকে যে স্পষ্ট বর্ণনা তোমার কাছে এসেছে, তার পর দৃঢ় বিশ্বাস রাখো যে আল্লাহই শ্রেষ্ঠ বিচারক। তৃতীয় একটি পাঠে 'মা' শব্দটি 'কে' অর্থে: হে মুহাম্মাদ, এই বর্ণনার পর প্রতিদানের ব্যাপারে কে তোমাকে মিথ্যাবাদী বলতে পারে? তাবারী এই তৃতীয় পাঠকেই সবচেয়ে সঠিক বলেন। কুরতুবীও এই তিনটি মত তুলে ধরেন। তৃতীয়টিকে তিনি কাতাদা ও ফাররার মত বলে উল্লেখ করেন, আর জানান যে তাবারী এটাই বেছে নিয়েছেন।"
          },
          {
            "en": "Under at-Tabari's choice the Prophet ﷺ is addressed as the man denied, never as a denier; Mujahid, for his part, refused to read the Prophet ﷺ into the words at all. As-Sa'di and al-Baghawi read the address as O human being, and Ibn Kathir as O son of Adam. On 95:8 al-Baghawi relays Muqatil in the same personal register as at-Tabari: is not Allah He who will judge between you, O Muhammad, and those who deny you? The disagreement over the addressee stays open here, each reading with its holders.",
            "bn": "তাবারীর বেছে নেওয়া পাঠে নবী ﷺ-কে সম্বোধন করা হয়েছে এমন মানুষ হিসেবে, যাঁকে অস্বীকার করা হয়। তিনি কখনো অস্বীকারকারী নন। আর মুজাহিদ তো এ কথার মধ্যে নবী ﷺ-কে টেনে আনতেই রাজি হননি। সা'দী ও বাগাভী সম্বোধনটা পড়েন 'হে মানুষ' হিসেবে, আর ইবন কাসীর পড়েন 'হে আদম সন্তান' হিসেবে। ৯৫:৮ আয়াতে বাগাভী মুকাতিলের ব্যাখ্যা আনেন, যা তাবারীর মতোই ব্যক্তিগত: হে মুহাম্মাদ, আল্লাহ কি তোমার আর তোমাকে যারা অস্বীকার করে তাদের মধ্যে ফয়সালা করবেন না? সম্বোধন কার প্রতি, সে প্রশ্ন এখানে খোলাই থাকছে, প্রতিটি পাঠ তার ধারকদের নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Din as Repayment in Kind",
          "bn": "দীন মানে যেমন কর্ম তেমন ফল"
        },
        "p": [
          {
            "en": "The same verse ends bi-d-din, and at-Tabari records a second disagreement over that word. 'Ikrimah said: the reckoning, al-hisab. A report from Ibn 'Abbas glosses it as the judgement of Allah: what makes you deny the judgement of Allah? At-Tabari prefers the first. Din here, he says, is repayment and reckoning, since that is one of its meanings in the speech of the Arabs, as in their saying kama tadinu tudan: as you deal, so you will be dealt with.",
            "bn": "একই আয়াতের শেষ শব্দ বিদ্দীন। এ শব্দ নিয়েও তাবারী আরেকটি মতভেদ লিখে রাখেন। ইকরিমা বলেছেন: হিসাব। ইবন আব্বাস (রাঃ) থেকে বর্ণিত এক ব্যাখ্যায় এর অর্থ আল্লাহর ফয়সালা: আল্লাহর ফয়সালাকে অস্বীকার করতে কিসে তোমাকে প্রলুব্ধ করে? তাবারী প্রথম মতটিকে অগ্রাধিকার দেন। তাঁর মতে এখানে দীন মানে প্রতিদান ও হিসাব, কারণ আরবদের ভাষায় দীন শব্দের এটি একটি অর্থ। যেমন তারা বলে, কামা তাদীনু তুদান: যেমন আচরণ করবে, তেমন আচরণ পাবে।"
          },
          {
            "en": "He adds that he does not know judgement among the meanings of din in their speech, unless what is meant is the command of Allah that He has laid on you, to obey Him in it. Al-Baghawi, al-Qurtubi and as-Sa'di all land near at-Tabari: the reckoning and the recompense for deeds. Read that way, 95:7 asks about a repayment, and 95:8 names who will make it. The surah ends by placing the settling of every account in the hands of the most just of judges.",
            "bn": "তিনি আরও বলেন, আরবদের কথায় দীন শব্দের অর্থ হিসেবে 'ফয়সালা' তাঁর জানা নেই। তবে যদি এর দ্বারা বোঝানো হয় আল্লাহর সেই আদেশ, যা তিনি তোমার উপর দিয়েছেন যেন তুমি তাতে তাঁর আনুগত্য করো, তাহলে সে অর্থ হতে পারে। বাগাভী, কুরতুবী ও সা'দী সবাই তাবারীর কাছাকাছি থাকেন: আমলের হিসাব ও প্রতিদান। এভাবে পড়লে ৯৫:৭ প্রশ্ন তোলে এক প্রতিদান নিয়ে, আর ৯৫:৮ জানিয়ে দেয় সেই প্রতিদান কে দেবেন। সব হিসাব মেটানোর ভার শ্রেষ্ঠ বিচারকের হাতে রেখেই সূরাটি শেষ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument Drawn From Frailty",
          "bn": "দুর্বলতা থেকে টানা যুক্তি"
        },
        "p": [
          {
            "en": "Ba'du, after this, points back to proofs already given, and at-Tabari's sense of what those proofs were shapes his reading of 95:5. He lists two groups on asfala safilin. Ibn 'Abbas, 'Ikrimah, Ibrahim and Qatadah said: the most decrepit stage of life, or in Qatadah's word, al-haram, extreme old age. Abu al-'Aliyah said: in the worst of forms. Mujahid, al-Hasan and Ibn Zayd said: the Fire. At-Tabari prefers the first: the age of those whose minds have gone through senility.",
            "bn": "বা'দু, অর্থাৎ এর পরে, শব্দটি আগেই দেওয়া কিছু প্রমাণের দিকে ইঙ্গিত করে। সেই প্রমাণগুলো কী, তা নিয়ে তাবারীর বোঝাপড়া থেকেই তৈরি হয় ৯৫:৫-এর ব্যাপারে তাঁর পাঠ। আসফালা সাফিলীন নিয়ে তিনি দুটি দল উল্লেখ করেন। ইবন আব্বাস (রাঃ), ইকরিমা, ইবরাহীম ও কাতাদা বলেছেন: জীবনের সবচেয়ে জরাজীর্ণ স্তর। কাতাদার শব্দে: আল-হারাম, চরম বার্ধক্য। আবুল আলিয়া বলেছেন: নিকৃষ্টতম আকৃতিতে। মুজাহিদ, হাসান ও ইবন যায়দ বলেছেন: জাহান্নাম। তাবারী প্রথম মতকে প্রাধান্য দেন: সেই বয়স, যখন বার্ধক্যের ভারে মানুষের বুদ্ধি লোপ পায়।"
          },
          {
            "en": "His reason comes from the closing questions. Allah told of creating the son of Adam and turning him from state to state as an argument against those who denied His power to raise the dead; that is why He says, so what makes you deny after this? And it is impossible, at-Tabari writes, to argue against a people by means of the very thing they deny. A denier of the resurrection does not grant the Fire, but he cannot deny the decline of the body he lives in.",
            "bn": "তাঁর যুক্তি আসে সূরার শেষ প্রশ্নগুলো থেকে। আল্লাহ আদম সন্তানকে সৃষ্টি করা আর তাকে এক অবস্থা থেকে আরেক অবস্থায় ঘোরানোর কথা জানিয়েছেন। উদ্দেশ্য ছিল তাদের বিরুদ্ধে প্রমাণ দাঁড় করানো, যারা মৃত্যুর পর পুনরুত্থানে তাঁর ক্ষমতা অস্বীকার করত। তাই তিনি বলেন: এরপর কিসে তোমাকে অস্বীকার করায়? তাবারী লেখেন, যে জিনিস কোনো সম্প্রদায় নিজেই অস্বীকার করে, তা দিয়ে তাদের বিরুদ্ধে যুক্তি দেওয়া অসম্ভব। পুনরুত্থান অস্বীকারকারী জাহান্নাম মানে না, কিন্তু নিজের শরীরের ক্ষয় সে অস্বীকার করতে পারে না।"
          },
          {
            "en": "Al-Baghawi draws the picture of that decline. His mind diminishes and his body weakens; the low ones of the phrase are the weak, the chronically ill and small children, and the very old man sinks below them all. Al-Qurtubi gives the same reading from ad-Dahhak, al-Kalbi and others: weakness after strength, until he becomes like a child in his first state.",
            "bn": "সেই ক্ষয়ের ছবি আঁকেন বাগাভী। তার বুদ্ধি কমে যায়, শরীর দুর্বল হয়। আয়াতের 'নিচু লোকেরা' হলো দুর্বল, দীর্ঘ রোগে পঙ্গু মানুষ আর ছোট শিশুরা, আর খুব বুড়ো মানুষ তাদের সবার চেয়েও নিচে নেমে যায়। কুরতুবীও দাহহাক, কালবী ও অন্যদের সূত্রে একই ব্যাখ্যা দেন: শক্তির পর দুর্বলতা, এমনকি মানুষ আবার শিশুর প্রথম অবস্থার মতো হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Exception Excepts",
          "bn": "ব্যতিক্রমটা কিসের থেকে"
        },
        "p": [
          {
            "en": "The reading of 95:5 decides the grammar of 95:6, illa-lladhina amanu, except those who believe. Al-Qurtubi states it in a line. On the view that the lowest of the low is the Fire, the exception is connected: the believers are taken out of the very group that is returned there. On the view that it is old age, the exception is disconnected, and illa works like but. The believers are not lifted out of old age; something else is said about them.",
            "bn": "৯৫:৫ কীভাবে পড়া হয়, তার উপরই নির্ভর করে ৯৫:৬-এর ব্যাকরণ: ইল্লাল্লাযীনা আমানূ, তবে যারা ঈমান এনেছে তারা ছাড়া। কুরতুবী কথাটা এক লাইনে বলেন। যারা বলেন সবচেয়ে নিচু স্থান মানে জাহান্নাম, তাদের মতে ব্যতিক্রমটি সংযুক্ত। অর্থাৎ যে দলকে সেখানে ফেরানো হয়, মুমিনদের সেই দল থেকেই বের করে আনা হয়েছে। আর যারা বলেন এর মানে বার্ধক্য, তাদের মতে ব্যতিক্রমটি বিচ্ছিন্ন, আর ইল্লা এখানে 'কিন্তু' অর্থে। মুমিনরা বার্ধক্য থেকে মুক্তি পান না। তাদের সম্পর্কে বলা হয় ভিন্ন এক কথা।"
          },
          {
            "en": "At-Tabari's preferred reading spells out that other thing. We returned him to the most decrepit age, except those who believed and did righteous deeds while they were healthy and young: they have a reward uncut after their old age, like the reward they had for their work when they were strong enough to do it. It also meets the objection Ibn Kathir later raised, that the exception would not fit, since senility reaches some believers too. The exception is not from old age, but from the loss that comes with it.",
            "bn": "সেই ভিন্ন কথাটা তাবারীর পছন্দের পাঠে খুলে বলা আছে। আমি তাকে ফিরিয়ে দিই সবচেয়ে জরাজীর্ণ বয়সে, তবে তারা ছাড়া যারা সুস্থ ও যুবক থাকা অবস্থায় ঈমান এনেছে আর নেক আমল করেছে। বার্ধক্যের পরও তাদের জন্য আছে অবিচ্ছিন্ন প্রতিদান, ঠিক তেমন, যেমনটা তারা পেত শক্তি থাকা অবস্থায় করা আমলের জন্য। পরে ইবন কাসীর আপত্তি তোলেন, বার্ধক্য তো কিছু মুমিনকেও ধরে, তাই এখানে ব্যতিক্রম খাপ খায় না। তাবারীর পাঠে এ আপত্তিরও জবাব মেলে: ব্যতিক্রমটা বার্ধক্য থেকে নয়, বার্ধক্যের সঙ্গে আসা ক্ষতি থেকে।"
          },
          {
            "en": "Al-Baghawi gives the same sense: for the others, minds go and deeds are cut off and no good deed is written for them, but for those who believe, there is written after old age and dotage the like of what they used to do in youth and health. Al-Qurtubi relays from Ibn 'Abbas, through ad-Dahhak, that when a servant prayed, fasted and gave much in his youth and then grew too weak, Allah keeps running for him what he used to do. As-Sa'di and Ibn Kathir read the lowest of the low as the Fire; both readings are kept here, with no verdict between them.",
            "bn": "বাগাভীও একই অর্থ দেন। অন্যদের বুদ্ধি লোপ পায়, আমল বন্ধ হয়ে যায়, তাদের জন্য আর কোনো নেকি লেখা হয় না। কিন্তু যারা ঈমান এনেছে, বার্ধক্য ও বুদ্ধিভ্রংশের পরও তাদের জন্য লেখা হয় ঠিক তেমন আমল, যেমনটা তারা যৌবনে আর সুস্থ অবস্থায় করত। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: কোনো বান্দা যদি যৌবনে বেশি বেশি নামায, রোযা আর সদকা করে থাকে, তারপর দুর্বল হয়ে সেগুলো আর করতে না পারে, তবু আল্লাহ তার জন্য সেই আমলের সওয়াব জারি রাখেন। অন্যদিকে সা'দী ও ইবন কাসীর সবচেয়ে নিচু স্থান বলতে জাহান্নাম বোঝেন। দুটি পাঠই এখানে রাখা হলো, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bedouin Without a Name",
          "bn": "নামহীন এক বেদুইন"
        },
        "p": [
          {
            "en": "At-Tirmidhi's Jami' (3347) carries a reply to this verse. Isma'il ibn Umayyah said: I heard a Bedouin man say: I heard Abu Hurayrah, relating it: whoever recites wat-tini waz-zaytun and recites alaysa-llahu bi-ahkami-l-hakimin, let him say: bala, wa ana 'ala dhalika mina sh-shahidin, yes indeed, and I am one of the witnesses to that. At-Tirmidhi then adds his own remark: this hadith is narrated only with this chain, from this Bedouin from Abu Hurayrah, and he is not named.",
            "bn": "তিরমিযীর জামি'তে (৩৩৪৭) এ আয়াতের একটি জবাবের কথা আছে। ইসমাঈল ইবন উমাইয়া বলেন: আমি এক বেদুইনকে বলতে শুনেছি, আমি আবু হুরায়রা (রাঃ)-কে বর্ণনা করতে শুনেছি: যে ওয়াত্তীনি ওয়াযযাইতূন পড়ে, আর পড়তে পড়তে আলাইসাল্লাহু বিআহকামিল হাকিমীন পর্যন্ত পৌঁছায়, সে যেন বলে: বালা, ওয়া আনা আলা যালিকা মিনাশ শাহিদীন, অবশ্যই, আর আমি এর সাক্ষীদের একজন। এরপর তিরমিযী নিজের মন্তব্য যোগ করেন: এ হাদীস কেবল এই সনদেই বর্ণিত, এই বেদুইনের মাধ্যমে আবু হুরায়রা (রাঃ) থেকে, আর তার নাম উল্লেখ করা হয়নি।"
          },
          {
            "en": "Abu Dawud's Sunan (887) has the same chain through the same unnamed Bedouin, with the words raised plainly to the Messenger of Allah ﷺ, and it goes on to 75:40 at the close of Surah al-Qiyamah, answered with yes, and 77:50 at the close of Surah al-Mursalat, answered with we believe in Allah. Abu Dawud gives no grading there. The link that matters is unnamed, as at-Tirmidhi himself says, and nothing more is claimed for the report here.",
            "bn": "আবু দাউদের সুনানেও (৮৮৭) একই সনদ, একই নামহীন বেদুইনের মাধ্যমে, তবে সেখানে কথাগুলো স্পষ্টভাবে আল্লাহর রাসূল ﷺ-এর বাণী হিসেবে এসেছে। বর্ণনাটি আরও এগিয়ে সূরা আল-কিয়ামাহর শেষে ৭৫:৪০ আর সূরা আল-মুরসালাতের শেষে ৭৭:৫০ আয়াতের কথাও বলে। প্রথমটির জবাব 'অবশ্যই', দ্বিতীয়টির জবাব 'আমরা আল্লাহর উপর ঈমান এনেছি'। আবু দাউদ সেখানে কোনো মান নির্ণয় করেননি। আসল যোগসূত্রটির নাম নেই, তিরমিযী নিজেই তা বলেছেন। তাই এখানে বর্ণনাটির পক্ষে এর বেশি কিছু দাবি করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions Who Answered Aloud",
          "bn": "যে সাহাবীরা মুখে জবাব দিতেন"
        },
        "p": [
          {
            "en": "Ibn Kathir cites the Abu Hurayrah report at this verse, al-Qurtubi notes that at-Tirmidhi narrated it, and at-Tabari mentions the reply from the Prophet ﷺ twice without a connected chain, once with according to what has reached us and once from Qatadah with it was mentioned to us. The Companions' own practice is reported too. At-Tabari reports through Sa'id ibn Jubayr that Ibn 'Abbas, on reciting the verse, would say: subhanaka-llahumma, wa bala, glory be to You, O Allah, and yes indeed.",
            "bn": "ইবন কাসীর এ আয়াতে আবু হুরায়রা (রাঃ)-এর বর্ণনাটি আনেন, কুরতুবী জানান যে তিরমিযী এটি বর্ণনা করেছেন। তাবারী নবী ﷺ থেকে জবাবটির কথা দুবার উল্লেখ করেন, কিন্তু কোনোবারই নবী ﷺ পর্যন্ত যুক্ত সনদ নেই। একবার বলেন 'আমাদের কাছে যা পৌঁছেছে সে অনুযায়ী', আরেকবার কাতাদা থেকে 'আমাদের কাছে উল্লেখ করা হয়েছে'। সাহাবীদের নিজেদের আমলের কথাও বর্ণিত আছে। তাবারী সাঈদ ইবন জুবাইরের সূত্রে জানান, ইবন আব্বাস (রাঃ) আয়াতটি পড়ে বলতেন: সুবহানাকাল্লাহুম্মা, ওয়া বালা, হে আল্লাহ, তুমি পবিত্র, আর অবশ্যই।"
          },
          {
            "en": "Ma'mar said that Qatadah, on reciting it, said: bala, wa ana 'ala dhalika mina sh-shahidin, and the narrator adds: I think he used to raise it to the Prophet ﷺ. Qatadah answered 75:40 with bala, and 77:50 with: I believe in Allah and in what He sent down. Al-Qurtubi reports that Ibn 'Abbas and 'Ali ibn Abi Talib both said bala, wa ana 'ala dhalika mina sh-shahidin, and calls it the preferred practice. Ma'arif al-Qur'an records that the jurists have ruled the words mustahab, recommended.",
            "bn": "মা'মার বলেন, কাতাদা আয়াতটি পড়ে বলতেন: বালা, ওয়া আনা আলা যালিকা মিনাশ শাহিদীন। বর্ণনাকারী যোগ করেন: আমার ধারণা, তিনি কথাটা নবী ﷺ পর্যন্ত পৌঁছাতেন। কাতাদা ৭৫:৪০ আয়াতের জবাবে বলতেন 'বালা', আর ৭৭:৫০ আয়াতের জবাবে বলতেন: আমি আল্লাহর উপর আর তিনি যা নাযিল করেছেন তার উপর ঈমান এনেছি। কুরতুবী জানান, ইবন আব্বাস (রাঃ) ও আলী ইবন আবী তালিব (রাঃ) দুজনেই বলতেন: বালা, ওয়া আনা আলা যালিকা মিনাশ শাহিদীন। তিনি একে পছন্দনীয় আমল বলেন। মাআরিফুল কুরআন জানায়, ফকীহগণ এ কথাগুলো বলাকে মুস্তাহাব বলে রায় দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Creation Not Left to Wander",
          "bn": "সৃষ্টিকে উদ্দেশ্যহীন ছাড়া হয়নি"
        },
        "p": [
          {
            "en": "The Muyassar and as-Sa'di turn the question into another. Would His wisdom leave creation to wander, neither commanded nor forbidden, neither rewarded nor punished? The Muyassar answers: that is not sound and will not be. As-Sa'di reasons from the whole surah: He who created the human being stage after stage, brought him blessings past counting and raised him with fine nurture must return His creatures to an abode that is their settling place and their goal.",
            "bn": "মুয়াসসার ও সা'দী প্রশ্নটাকে আরেকটি প্রশ্নে রূপ দেন। তাঁর প্রজ্ঞা কি সৃষ্টিকে এমনি ছেড়ে দেবে, যেখানে কোনো আদেশ নেই, নিষেধ নেই, পুরস্কার নেই, শাস্তিও নেই? মুয়াসসারের জবাব: তা ঠিক নয়, আর তা হবেও না। সা'দী পুরো সূরা থেকে যুক্তি টানেন। যিনি মানুষকে ধাপে ধাপে সৃষ্টি করেছেন, অগণিত নিয়ামত তার কাছে পৌঁছে দিয়েছেন, সুন্দরভাবে লালন করেছেন, তিনি অবশ্যই তাঁর সৃষ্টিকে এমন এক আবাসে ফিরিয়ে নেবেন, যা তাদের স্থায়ী ঠিকানা আর চূড়ান্ত গন্তব্য।"
          },
          {
            "en": "The denier whom 95:7 and 95:8 confront is a figure the text describes, someone who rejects the Recompense after its proofs. The verses describe what the text describes and license nothing against any living person or community. What they ask of the reader is simpler: to hear the closing question as addressed to oneself, and to answer it as Ibn 'Abbas did, with glory to Allah and a yes.",
            "bn": "৯৫:৭ ও ৯৫:৮ যে অস্বীকারকারীর মুখোমুখি হয়, সে আয়াতে বর্ণিত এক চরিত্র, যে প্রমাণ দেখার পরও প্রতিদান অস্বীকার করে। আয়াত দুটি কেবল সেটুকুই বর্ণনা করে, যা পাঠে আছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। পাঠকের কাছে এদের চাওয়া আরও সহজ: শেষ প্রশ্নটাকে নিজের প্রতি করা প্রশ্ন হিসেবে শোনা, আর ইবন আব্বাস (রাঃ)-এর মতো আল্লাহর পবিত্রতা ঘোষণা করে জবাব দেওয়া: অবশ্যই।"
          }
        ]
      }
    ]
  }
});
