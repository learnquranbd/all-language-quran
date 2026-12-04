/**
 * Tadabbur long-form articles — surah 105.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "105:1": {
    "sections": [
      {
        "h": {
          "en": "A Question Asking for Yes",
          "bn": "হ্যাঁ শুনতে চাওয়া প্রশ্ন"
        },
        "p": [
          {
            "en": "Alam tara kayfa fa'ala rabbuka bi-ashab al-fil: have you not seen how your Lord dealt with the companions of the elephant? The surah opens with a question, and al-Qurtubi says what kind. The wording is a question, he writes, and the meaning is affirmation: the hearer is not asked for news but brought to admit what he already knows. For tara he gives three glosses: have you not been told; or, as some say, have you not known; while Ibn 'Abbas said, have you not heard.",
            "bn": "আলাম তারা কাইফা ফাআলা রাব্বুকা বিআসহাবিল ফীল: তুমি কি দেখনি, তোমার রব হাতিওয়ালাদের সঙ্গে কেমন আচরণ করেছিলেন? সূরা শুরু হয় একটি প্রশ্ন দিয়ে, আর প্রশ্নটা কোন ধরনের, কুরতুবী তা বলে দেন। শব্দে এটা প্রশ্ন, কিন্তু অর্থে স্বীকার করিয়ে নেওয়া। শ্রোতার কাছে খবর চাওয়া হচ্ছে না, তাকে দিয়ে মানিয়ে নেওয়া হচ্ছে যা সে আগে থেকেই জানে। তারা শব্দের তিনটি ব্যাখ্যা তিনি দেন: তোমাকে কি জানানো হয়নি; কারও মতে, তুমি কি জানো না; আর ইবন আব্বাস (রাঃ) বলেছেন, তুমি কি শোনোনি।"
          },
          {
            "en": "The address, al-Qurtubi goes on, is to the Prophet ﷺ but general, as if the hearers were told: have you not seen what I did to the companions of the elephant? You did see it, and you knew the place of My favour on you, so why do you not believe? At-Tabari takes the seeing inward: have you not looked, Muhammad, with the eye of your heart, and so seen how your Lord dealt with them?",
            "bn": "কুরতুবী আরও বলেন, সম্বোধন নবী ﷺ-কে, কিন্তু কথাটা সবার জন্য। যেন শ্রোতাদের বলা হচ্ছে: হাতিওয়ালাদের সঙ্গে আমি যা করেছি, তোমরা কি দেখনি? তোমরা তো দেখেছ, তোমাদের উপর আমার অনুগ্রহ কোথায়, তাও চিনেছ। তাহলে ঈমান আনছ না কেন? তাবারী দেখাকে নিয়ে যান ভেতরের দিকে: হে মুহাম্মাদ, তুমি কি অন্তরের চোখ দিয়ে তাকাওনি, আর সে চোখে দেখোনি তোমার রব তাদের সঙ্গে কী করেছিলেন?"
          },
          {
            "en": "The shorter commentaries keep to the same line. Al-Muyassar renders the opening as have you not known, O Messenger, and names the companions of the elephant as Abraha the Abyssinian and his army, who wanted to destroy the blessed Ka'ba. As-Sa'di widens what was there to be seen: in what Allah did to them, have you not seen His power and the greatness of His affair, His mercy to His servants, the proofs of His oneness, and the truthfulness of His Messenger Muhammad ﷺ?",
            "bn": "ছোট তাফসীরগুলোও একই পথে চলে। মুয়াসসার শুরুর কথাটার অর্থ করে: হে রাসূল, তুমি কি জানো না? হাতিওয়ালাদের পরিচয়ও দেয়: হাবশি আবরাহা আর তার বাহিনী, যারা বরকতময় কাবা ধ্বংস করতে চেয়েছিল। সা'দী দেখার পরিধি বাড়িয়ে দেন। আল্লাহ তাদের সঙ্গে যা করেছেন, তার মধ্যে কি তুমি দেখোনি তাঁর কুদরত আর মহিমা, বান্দাদের প্রতি তাঁর রহমত, তাঁর একত্বের প্রমাণ, আর তাঁর রাসূল মুহাম্মাদ ﷺ-এর সত্যতা?"
          }
        ]
      },
      {
        "h": {
          "en": "Seen Before He Was Born",
          "bn": "জন্মের আগের ঘটনা, তবু দেখা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the obvious difficulty: the event took place before the Prophet's ﷺ birth, so he did not witness it with his own eyes. Its answer is that the incident was so widely known that it was as if he had seen it, and knowledge that certain is called ru'ya, seeing. Al-Qurtubi relays from 'our scholars' a related point: when the Prophet ﷺ recited this surah, many in Makka had witnessed the event, hence the words, have you not seen.",
            "bn": "মাআরিফুল কুরআন স্পষ্ট প্রশ্নটা তোলে। ঘটনাটি ঘটেছিল নবী ﷺ-এর জন্মের আগে, তাই নিজের চোখে তিনি তা দেখেননি। জবাব হলো, ঘটনাটা এত ব্যাপকভাবে জানা ছিল যে মনে হতো তিনি নিজেই দেখেছেন, আর এমন নিশ্চিত জানাকে বলা হয় রুইয়া, অর্থাৎ দেখা। কুরতুবী 'আমাদের আলেমগণ'-এর বরাতে কাছাকাছি একটা কথা আনেন। নবী ﷺ যখন এ সূরা তিলাওয়াত করেন, মক্কায় তখন অনেকেই ছিলেন যাঁরা ঘটনাটা চোখে দেখেছিলেন। সে কারণেই বলা হয়েছে: তুমি কি দেখনি।"
          },
          {
            "en": "The commentators also relay reports that traces of the event outlived it. Al-Qurtubi gives 'A'isha, young as she was, as saying she saw the elephant's leader and driver blind and asking people for food; Ma'arif, through Ibn Ishaq, adds her sister Asma'. Al-Qurtubi also relays 'Attab ibn Asid, who met the two blind and crippled, and Abu Salih, who saw some of those stones in the house of Umm Hani'. The sources grade none of these reports.",
            "bn": "ঘটনার চিহ্ন যে ঘটনার পরেও টিকে ছিল, তাফসীরকারেরা এমন কিছু বর্ণনাও আনেন। কুরতুবীর বর্ণনায় আয়েশা (রাঃ), অল্প বয়সেই, হাতির পথপ্রদর্শক আর চালককে অন্ধ অবস্থায় মানুষের কাছে খাবার চাইতে দেখেছিলেন। মাআরিফুল কুরআন ইবন ইসহাকের সূত্রে তাঁর বোন আসমা (রাঃ)-এর নামও যোগ করে। কুরতুবী আরও আনেন আত্তাব ইবন আসীদ (রাঃ)-এর কথা, তিনি ওই দুজনকে অন্ধ ও পঙ্গু অবস্থায় পেয়েছিলেন। আর আবু সালিহ উম্মে হানী (রাঃ)-এর ঘরে সেই পাথরের কিছু দেখেছিলেন। সূত্রগুলো এর কোনো বর্ণনারই মান যাচাই করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "How, and Why One Elephant",
          "bn": "কেমন করে, আর হাতি কেন একটি"
        },
        "p": [
          {
            "en": "Kayfa, how, carries weight of its own. Al-Qurtubi notes that it is governed by fa'ala, dealt, and not by alam tara, because it keeps the sense of a question. The verse points the hearer not only to the fact that something happened but to the manner of it, how the Lord dealt with them. On al-fil he adds that the same root yields fil al-ra'y, a man weak in judgement.",
            "bn": "কাইফা, অর্থাৎ কেমন করে, শব্দটার নিজস্ব ভার আছে। কুরতুবী দেখান, এটি আলাম তারা-র অধীন নয়, ফাআলা ক্রিয়ার অধীন, কারণ এর ভেতরে প্রশ্নের অর্থ রয়ে গেছে। আয়াতটি তাই শ্রোতার নজর শুধু কিছু একটা ঘটেছিল, সেদিকে টানে না। টানে ঘটনার ধরনের দিকে: রব তাদের সঙ্গে কেমন আচরণ করেছিলেন। ফীল শব্দ নিয়ে তিনি আরও জানান, একই ধাতু থেকে আসে ফীলুর রা'য়, অর্থাৎ দুর্বল বিচারবুদ্ধির মানুষ।"
          },
          {
            "en": "The verse says the elephant, in the singular, and the reports differ over how many there were. Al-Qurtubi says most hold there was one, while ad-Dahhak said eight. Al-Baghawi gives Muqatil for one, ad-Dahhak for eight and others for twelve besides the greatest, and explains the singular: the army is named after the greatest elephant, or, it is said, the word suits the verse endings. Ibn Kathir names the great elephant Mahmud and reports eight more, or twelve, closing with: and Allah knows best.",
            "bn": "আয়াতে হাতি একবচনে, অথচ হাতি কয়টি ছিল, তা নিয়ে বর্ণনায় মতভেদ আছে। কুরতুবী বলেন, বেশির ভাগের মতে একটি, আর দাহহাক বলেছেন আটটি। বাগাভী মুকাতিলের নামে একটি, দাহহাকের নামে আটটি, আর অন্যদের নামে সবচেয়ে বড়টি বাদে বারোটির কথা আনেন। একবচনের কারণও তিনি বলেন: বাহিনীকে সবচেয়ে বড় হাতিটির নামে ডাকা হয়েছে। কারও মতে, আয়াতগুলোর শেষ অন্ত্যমিলের সঙ্গে শব্দটি মেলে বলে। ইবন কাসীর বড় হাতিটির নাম বলেন মাহমূদ, আরও আটটি বা বারোটির কথা আনেন, আর শেষে বলেন: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Church Built at San'a'",
          "bn": "সানআয় বানানো গির্জা"
        },
        "p": [
          {
            "en": "The story behind the name reaches the commentators from the sira. Al-Baghawi gives it as Muhammad ibn Ishaq related it from some people of knowledge, from Sa'id ibn Jubayr and 'Ikrima, from Ibn 'Abbas, and as al-Waqidi mentioned it. None of the tafsirs consulted here grades it, and what follows is told as their report. Abraha, an Abyssinian commander confirmed by the Najashi as ruler of Yemen, built a church in San'a'. Ibn Kathir says the Arabs called it al-Qalis for its height.",
            "bn": "নামের পেছনের কাহিনি তাফসীরকারদের কাছে এসেছে সীরাত থেকে। বাগাভী বলেন, মুহাম্মাদ ইবন ইসহাক কিছু আলেমের কাছ থেকে, তাঁরা সাঈদ ইবন জুবাইর ও ইকরিমা থেকে, তাঁরা ইবন আব্বাস (রাঃ) থেকে এটি বর্ণনা করেছেন, আর ওয়াকিদীও এর উল্লেখ করেছেন। এখানে দেখা তাফসীরগুলোর কোনোটিই এর মান যাচাই করেনি, তাই নিচের কথাগুলো তাঁদের বর্ণনা হিসেবেই বলা হচ্ছে। হাবশি সেনাপতি আবরাহাকে নাজাশী ইয়ামানের শাসক হিসেবে বহাল রেখেছিলেন। সে সানআয় একটি গির্জা বানায়। ইবন কাসীর বলেন, উঁচু হওয়ার কারণে আরবরা এর নাম দিয়েছিল কুলাইস।"
          },
          {
            "en": "Abraha wrote to the Najashi that he would not rest until he had turned the Arabs' pilgrimage to it. Then someone fouled the church, and who it was is reported differently: al-Baghawi says a man of Banu Malik ibn Kinana, al-Qurtubi a man of an-Nasa'a, Ibn Kathir some of Quraysh, angry for their House. Ibn Kathir also gives Muqatil ibn Sulayman's account of young Qurayshis lighting a fire in it, while al-Qurtubi and al-Baghawi have Muqatil's fire burn a different church, on the coast in the Najashi's land. Either way, Abraha swore to march on the House at Makka and destroy it.",
            "bn": "আবরাহা নাজাশীকে লিখে জানায়, আরবদের হজ এই গির্জার দিকে না ফেরানো পর্যন্ত সে থামবে না। তারপর কেউ একজন গির্জাটা নোংরা করে দেয়। লোকটি কে, তা নিয়ে বর্ণনা ভিন্ন। বাগাভী বলেন বনূ মালিক ইবন কিনানার এক লোক, কুরতুবী বলেন নাসাআ গোষ্ঠীর এক লোক, আর ইবন কাসীর বলেন কুরাইশের কেউ কেউ, নিজেদের ঘরের অপমানে ক্ষুব্ধ হয়ে। ইবন কাসীর মুকাতিল ইবন সুলাইমানের একটি বর্ণনাও আনেন: কুরাইশের কয়েকজন যুবক গির্জার ভেতরে আগুন জ্বালিয়েছিল। কুরতুবী ও বাগাভীতে মুকাতিলের সেই আগুন পোড়ায় অন্য এক গির্জা, নাজাশীর দেশে সমুদ্রতীরে। যেভাবেই হোক, আবরাহা কসম খেল, মক্কার ঘরের দিকে অভিযান চালিয়ে তা ভেঙে ফেলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Resisted, Then Guided In",
          "bn": "প্রথমে বাধা, পরে পথ দেখানো"
        },
        "p": [
          {
            "en": "When the Arabs heard of the march, al-Qurtubi and al-Baghawi report, they held that fighting him was a duty upon them. Dhu Nafr, a noble of Yemen, gathered his people and was defeated and taken captive. In the land of Khath'am, Nufayl ibn Habib fought with his tribes and was defeated too, and saved his life by offering to guide the army. Ibn Kathir says the defeats came about because of what Allah willed of honour and reverence for the House.",
            "bn": "কুরতুবী ও বাগাভী বর্ণনা করেন, অভিযানের খবর শুনে আরবরা তার বিরুদ্ধে লড়াইকে নিজেদের দায়িত্ব বলে ধরল। ইয়ামানের অভিজাত নেতা যু নাফর নিজের লোকজন জড়ো করলেন, কিন্তু হেরে গিয়ে বন্দি হলেন। খাসআমের এলাকায় নুফাইল ইবন হাবীব তাঁর গোত্রগুলো নিয়ে লড়লেন, তিনিও হারলেন। বাহিনীকে পথ দেখানোর প্রস্তাব দিয়ে তিনি প্রাণ বাঁচালেন। ইবন কাসীর বলেন, এই পরাজয়গুলো ঘটেছিল ঘরটির সম্মান ও মর্যাদা নিয়ে আল্লাহর যা ইচ্ছা ছিল, সে কারণেই।"
          },
          {
            "en": "At at-Ta'if, the reports continue, men of Thaqif came out to Abraha. They told him their own house, meaning al-Lat, was not the House he wanted, and sent Abu Righal with him as a guide. Al-Qurtubi and al-Baghawi say Abu Righal died at al-Mughammas, near Makka, and that his is the grave people used to stone. As-Sa'di sums up where things stood: a host from Abyssinia and Yemen that the Arabs could not withstand, and the people of Makka leaving their city in fear for their lives.",
            "bn": "বর্ণনা চলতে থাকে। তায়েফে সাকীফ গোত্রের লোকেরা আবরাহার কাছে বেরিয়ে এল। তারা বলল, তাদের নিজেদের ঘর, মানে লাত, সেই ঘর নয় যা সে খুঁজছে। পথ দেখাতে তারা আবু রিগালকে তার সঙ্গে পাঠাল। কুরতুবী ও বাগাভী বলেন, মক্কার কাছে মুগাম্মাসে আবু রিগাল মারা যায়। লোকেরা যে কবরে পাথর ছুড়ত, সেটা তারই কবর। পরিস্থিতিটা সা'দী এক কথায় গুছিয়ে দেন। হাবশা আর ইয়ামান থেকে এমন এক বাহিনী এসেছিল, যার মোকাবেলা আরবদের সাধ্যে ছিল না, আর মক্কার লোকেরা প্রাণের ভয়ে শহর ছেড়ে বেরিয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord of the Camels",
          "bn": "উটের মালিক, ঘরের মালিক"
        },
        "p": [
          {
            "en": "From al-Mughammas, Abraha's vanguard raided the herds of Makka and took two hundred camels belonging to 'Abd al-Muttalib, the chief of Quraysh. Abraha's envoy, Hunata al-Himyari, told him that Abraha had come to destroy the House, not to fight unless opposed. 'Abd al-Muttalib answered, as al-Qurtubi and Ibn Kathir give it, that they had neither the wish nor the power for war: this was Allah's Sacred House and the House of His friend Ibrahim (AS), and if He kept Abraha from it, it was His House and His sanctuary.",
            "bn": "মুগাম্মাস থেকে আবরাহার অগ্রবর্তী দল মক্কার পশুপাল লুট করে। তার মধ্যে ছিল কুরাইশ সর্দার আবদুল মুত্তালিবের দুইশ উট। আবরাহার দূত হুনাতা আল-হিমইয়ারী তাঁকে জানাল, আবরাহা এসেছে ঘরটা ভাঙতে, বাধা না পেলে লড়াই করতে নয়। কুরতুবী ও ইবন কাসীরের বর্ণনায় আবদুল মুত্তালিব জবাব দেন, যুদ্ধের ইচ্ছাও তাঁদের নেই, সে শক্তিও নেই। এ আল্লাহর পবিত্র ঘর, তাঁর বন্ধু ইবরাহীম (আঃ)-এর ঘর। তিনি যদি আবরাহাকে ঠেকান, তবে সে তো তাঁরই ঘর, তাঁরই হারাম।"
          },
          {
            "en": "Brought before Abraha, he asked only for his camels. Abraha, the reports say, told him through an interpreter that he had admired him on sight and thought less of him now: he spoke of two hundred camels and said nothing of a House that was his religion and his fathers' religion. 'Abd al-Muttalib replied, in the words Ibn Kathir and al-Qurtubi give: I am the lord of the camels, and the House has a Lord who will protect it. Ma'arif's rendering adds: I am not the owner of Allah's House.",
            "bn": "আবরাহার সামনে আনা হলে তিনি শুধু নিজের উটগুলো ফেরত চাইলেন। বর্ণনায় আছে, আবরাহা দোভাষীর মাধ্যমে বলল: প্রথম দেখায় তোমাকে আমার ভালো লেগেছিল, এখন তোমার মূল্য কমে গেল। তুমি দুইশ উটের কথা বলছ, অথচ যে ঘর তোমার আর তোমার বাপ-দাদার দীন, তার ব্যাপারে একটা কথাও বলছ না। ইবন কাসীর ও কুরতুবী আবদুল মুত্তালিবের জবাব আনেন এই ভাষায়: আমি উটের মালিক, আর ঘরের একজন মালিক আছেন, তিনিই তা রক্ষা করবেন। মাআরিফুল কুরআনের ভাষ্যে আরও আছে: আমি আল্লাহর ঘরের মালিক নই।"
          },
          {
            "en": "He then told Quraysh to take to the mountain tops, and took hold of the ring of the Ka'ba's door, praying with a group of Quraysh for help against Abraha and his army. Ibn Kathir, al-Qurtubi and al-Baghawi give lines of verse in his name, asking that their cross and their strength not overcome Yours; they are his words in the report. A reader may notice that the verse uses the very word he relied on: rabbuka, your Lord. What he could only hope for, the surah states as already done.",
            "bn": "তারপর তিনি কুরাইশকে পাহাড়ের চূড়ায় সরে যেতে বললেন। নিজে কাবার দরজার কড়া ধরে কুরাইশের কয়েকজনকে সঙ্গে নিয়ে আবরাহা ও তার বাহিনীর বিরুদ্ধে আল্লাহর সাহায্য চাইলেন। ইবন কাসীর, কুরতুবী ও বাগাভী তাঁর নামে কয়েকটি কবিতার চরণ আনেন, যেখানে তিনি চান, ওদের ক্রুশ আর ওদের শক্তি যেন তোমার শক্তির উপর জয়ী না হয়। এগুলো বর্ণনায় তাঁর নিজের কথা হিসেবেই এসেছে। পাঠক হয়তো খেয়াল করবেন, তিনি যে শব্দের উপর ভরসা করেছিলেন, আয়াতটিও সেই শব্দই ব্যবহার করে: রাব্বুকা, তোমার রব। তিনি যা কেবল আশা করতে পেরেছিলেন, সূরাটি তা ঘটে যাওয়া কথা হিসেবে জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Elephant That Knelt",
          "bn": "যে হাতি বসে পড়ল"
        },
        "p": [
          {
            "en": "In the morning, the reports go on, Abraha readied his army and his elephant, named Mahmud. As they turned it towards Makka, Nufayl ibn Habib, the captive guide, came to its side, took hold of its ear and told it to kneel and go back safely the way it had come, for it was in Allah's sacred land; then he ran up the mountain. The elephant knelt. They struck its head and goaded it with hooked staffs, and still it would not rise.",
            "bn": "বর্ণনা অনুযায়ী, সকালে আবরাহা তার বাহিনী আর মাহমূদ নামের হাতিটিকে প্রস্তুত করল। হাতিটাকে মক্কার দিকে ফেরানো হতেই বন্দি পথপ্রদর্শক নুফাইল ইবন হাবীব তার পাশে এসে দাঁড়ালেন। কান ধরে বললেন: বসে পড়ো, মাহমূদ, যেখান থেকে এসেছ নিরাপদে সেখানে ফিরে যাও, কারণ তুমি আল্লাহর হারাম শহরে আছ। তারপর তিনি দৌড়ে পাহাড়ে উঠে গেলেন। হাতিটি বসে পড়ল। লোকেরা তার মাথায় আঘাত করল, বাঁকা লাঠি দিয়ে খোঁচাল, তবু সে উঠল না।"
          },
          {
            "en": "Then comes the detail the main accounts share. Turned towards Yemen, it rose and hurried; turned towards Syria, and towards the east, it did the same; turned towards Makka, it knelt again. Al-Baghawi adds from al-Waqidi that Mahmud lay down, did not advance on the sanctuary and was spared, while another elephant pressed on and was struck. What followed belongs to the next verses: 105:2 asks whether He did not make their plot go astray, and 105:3, 105:4 and 105:5 tell of the birds and the stones.",
            "bn": "এরপর আসে সেই খুঁটিনাটি, যা মূল বর্ণনাগুলোতে একই রকম। ইয়ামানের দিকে ফেরালে সে উঠে দ্রুত চলতে লাগল। শামের দিকে, পূর্বের দিকে ফেরালেও তাই। আবার মক্কার দিকে ফেরাতেই বসে পড়ল। বাগাভী ওয়াকিদী থেকে যোগ করেন, মাহমূদ শুয়ে পড়েছিল, হারামের দিকে এগোয়নি, তাই বেঁচে গিয়েছিল। আরেকটি হাতি সাহস করে এগিয়েছিল, আর পাথরের আঘাতে পড়েছিল। এর পরের কথা পরের আয়াতগুলোর। ১০৫:২ জিজ্ঞেস করে, তিনি কি তাদের চক্রান্ত ব্যর্থ করে দেননি? আর ১০৫:৩, ১০৫:৪ ও ১০৫:৫ আয়াত বলে পাখি আর পাথরের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Ahead of the Mission",
          "bn": "নবুয়তের আগেই নিদর্শন"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah by calling it one of the favours Allah reminded Quraysh of: He turned away from them the companions of the elephant, who had resolved to pull down the Ka'ba. Then he makes a point of his own. The army were Christians, he says, and their religion was at that time nearer the right state than the idol-worship of Quraysh. But this was irhas, a preparing of the way for the mission of the Messenger of Allah ﷺ, who on the best-known saying was born that very year.",
            "bn": "ইবন কাসীর সূরাটির শুরুতেই বলেন, এটি সেই অনুগ্রহগুলোর একটি, যা আল্লাহ কুরাইশকে মনে করিয়ে দিয়েছেন। কাবা ভেঙে ফেলতে যারা দৃঢ় সংকল্প করেছিল, সেই হাতিওয়ালাদের তিনি কুরাইশের উপর থেকে সরিয়ে দিয়েছিলেন। এরপর তিনি নিজের একটি কথা যোগ করেন। বাহিনীটি ছিল খ্রিস্টান, আর তাদের ধর্ম তখন কুরাইশের মূর্তিপূজার চেয়ে সঠিক অবস্থার বেশি কাছাকাছি ছিল। কিন্তু ঘটনাটা ছিল ইরহাস, অর্থাৎ রাসূলুল্লাহ ﷺ-এর আগমনের জন্য পথ তৈরি। সবচেয়ে প্রসিদ্ধ মত অনুযায়ী, সে বছরই তাঁর জন্ম।"
          },
          {
            "en": "He gives the meaning as though the decree itself were speaking: We did not help you, people of Quraysh, against the Abyssinians because you were better than them, but to guard the Ancient House, which We would honour by sending the unlettered Prophet. Ma'arif explains the term: a mu'jiza follows a prophet's commission, while a wonder that comes before it, announcing him, the scholars of hadith call irhas. Al-Qurtubi's 'our scholars' count the event among his miracles even so, since it confirmed and prepared his affair.",
            "bn": "অর্থটা তিনি তুলে ধরেন এমনভাবে, যেন তাকদীর নিজেই কথা বলছে: হে কুরাইশ, হাবশিদের বিরুদ্ধে তোমাদের সাহায্য করেছি তোমরা তাদের চেয়ে ভালো বলে নয়। করেছি প্রাচীন ঘরটিকে রক্ষা করতে, যাকে আমি উম্মী নবীকে পাঠিয়ে সম্মানিত করব। পরিভাষাটা মাআরিফুল কুরআন ব্যাখ্যা করে। মু'জিযা আসে নবীকে পাঠানোর পরে। পাঠানোর আগেই যে অলৌকিক ঘটনা তাঁর আগমনের খবর দেয়, হাদীসের আলেমগণ তাকে বলেন ইরহাস। তবু কুরতুবীর উদ্ধৃত 'আমাদের আলেমগণ' ঘটনাটিকে নবী ﷺ-এর মু'জিযার মধ্যেই গণ্য করেন, কারণ তা তাঁর ব্যাপারটিকে মজবুত করেছিল, তার পথ তৈরি করেছিল।"
          },
          {
            "en": "The year itself is disputed. Al-Qurtubi and al-Baghawi report Muqatil placing it forty years before the Prophet's ﷺ birth and al-Kalbi twenty-three, al-Qurtubi adding 'Ubayd ibn 'Umayr. Al-Baghawi says most hold it was the year of his birth, and al-Qurtubi calls that correct, citing through al-Mawardi a report attributed to the Prophet ﷺ, with no collection named and no grading; it is mentioned here, not quoted. He also relays Qays ibn Makhrama's report of being born that same year. No tafsir consulted here attaches a sound hadith to this verse.",
            "bn": "সালটা নিয়েই মতভেদ আছে। কুরতুবী ও বাগাভী জানান, মুকাতিলের মতে ঘটনাটি নবী ﷺ-এর জন্মের চল্লিশ বছর আগের, আর কালবীর মতে তেইশ বছর আগের। কালবীর সঙ্গে কুরতুবী উবাইদ ইবন উমাইরের নামও যোগ করেন। বাগাভী বলেন, বেশির ভাগের মতে সেটা তাঁর জন্মের বছর। কুরতুবী এ মতকেই সঠিক বলেন এবং মাওয়ারদীর বরাতে নবী ﷺ-এর নামে একটি বর্ণনা আনেন, কোনো হাদীসগ্রন্থের নাম বা মান ছাড়াই। তাই এখানে শুধু উল্লেখ থাকল, উদ্ধৃতি নয়। কায়স ইবন মাখরামা (রাঃ)-এর বর্ণনাও তিনি আনেন যে তিনিও সে বছরই জন্মেছিলেন। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Army, One Moment",
          "bn": "একটি বাহিনী, একটি সময়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names the companions of the elephant, and the reports name Abraha's army from Abyssinia and Yemen. It describes that army, at that time, and licenses nothing against any living person or community: not against Abyssinians or Ethiopians, not against Christians, and it gives nobody the right to cast a present-day group as a new army of the elephant. Ibn Kathir himself says Quraysh were not helped because they were better than that army, but to guard the House.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি হাতিওয়ালাদের নাম নেয়, আর বর্ণনাগুলো বলে, তারা হাবশা ও ইয়ামান থেকে আসা আবরাহার বাহিনী। আয়াত বর্ণনা করে সেই বাহিনী আর সেই সময়ের কথা। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। হাবশি বা ইথিওপীয়দের বিরুদ্ধে নয়, খ্রিস্টানদের বিরুদ্ধেও নয়। আজকের কোনো দলকে নতুন হাতিওয়ালা বাহিনী বানানোর অধিকারও এ আয়াত কাউকে দেয় না। ইবন কাসীর নিজেই বলেন, কুরাইশকে সাহায্য করা হয়েছিল ওই বাহিনীর চেয়ে তারা ভালো ছিল বলে নয়, ঘরটি রক্ষা করার জন্য।"
          },
          {
            "en": "What, then, does the opening verse ask of a reader? It asks for a yes. Ibn Kathir reads the surah as a favour named to Quraysh, and the next surah opens, in 106:1 and 106:2, by naming Quraysh and their journeys. Al-Qurtubi's paraphrase draws the line from favour to faith: you saw it, you knew My favour, so why do you not believe? The verse does not open with Abraha, the elephant or the march, but with your Lord, and with how He dealt with them.",
            "bn": "তাহলে প্রথম আয়াতটি পাঠকের কাছে কী চায়? চায় একটা হ্যাঁ। ইবন কাসীর সূরাটিকে পড়েন কুরাইশকে মনে করিয়ে দেওয়া এক অনুগ্রহ হিসেবে, আর পরের সূরা শুরুই হয় ১০৬:১ ও ১০৬:২ আয়াতে কুরাইশ আর তাদের সফরের নাম নিয়ে। কুরতুবীর ব্যাখ্যা অনুগ্রহ থেকে ঈমান পর্যন্ত রেখাটা টেনে দেয়: তোমরা দেখেছ, আমার অনুগ্রহ চিনেছ, তবু ঈমান আনছ না কেন? আয়াতটি শুরু করে না আবরাহা, হাতি বা অভিযান দিয়ে। শুরু করে তোমার রবকে দিয়ে, আর তিনি তাদের সঙ্গে কেমন আচরণ করেছিলেন, তা দিয়ে।"
          }
        ]
      }
    ]
  },
  "105:3": {
    "sections": [
      {
        "h": {
          "en": "Birds Sent Against Them",
          "bn": "তাদের বিরুদ্ধে পাঠানো পাখি"
        },
        "p": [
          {
            "en": "Wa-arsala 'alayhim tayran ababil: and He sent against them birds in flocks. The Arabic has four words. Wa-arsala, and He sent; 'alayhim, against them, or upon them; tayran, birds; ababil, in flocks. It is the third verse of Surat al-Fil. Before it, 105:1 asks, have you not considered how your Lord dealt with the companions of the elephant, and 105:2 asks whether He did not make their plot go astray. After it, 105:4 speaks of stones of sijjil and 105:5 of eaten straw; those are separate verses, left to their own entries.",
            "bn": "ওয়া আরসালা আলাইহিম তাইরান আবাবীল: আর তিনি তাদের বিরুদ্ধে পাঠালেন ঝাঁকে ঝাঁকে পাখি। আরবিতে শব্দ চারটি। ওয়া আরসালা, আর তিনি পাঠালেন। আলাইহিম, তাদের বিরুদ্ধে, বা তাদের উপর। তাইরান, পাখি। আবাবীল, ঝাঁকে ঝাঁকে। এটি সূরা আল-ফীলের তৃতীয় আয়াত। এর আগে ১০৫:১ জিজ্ঞেস করে, তুমি কি দেখোনি তোমার রব হাতিওয়ালাদের সঙ্গে কী করলেন? ১০৫:২ জিজ্ঞেস করে, তিনি কি তাদের চক্রান্ত বিপথে পাঠিয়ে দেননি? পরে ১০৫:৪ আয়াতে আছে সিজ্জীলের পাথরের কথা, আর ১০৫:৫ আয়াতে খাওয়া খড়ের কথা। সে দুটি আলাদা আয়াত, তাদের আলোচনা যার যার জায়গায়।"
          },
          {
            "en": "Within the surah, the pronoun in 'alayhim has one place to return to: the companions of the elephant named in 105:1, whose plot 105:2 describes. At-Tabari makes the subject explicit when he restates the verse: wa-arsala 'alayhim rabbuka, and your Lord sent against them, carrying the word your Lord over from the first verse. As-Sa'di and Ibn Kathir begin their lines with Allah sent against them. Al-Muyassar uses another verb, ba'atha, He dispatched, and runs this verse and the next into a single sentence.",
            "bn": "সূরার ভেতরে আলাইহিম শব্দের সর্বনাম কেবল একটি দলকেই বোঝাতে পারে: হাতিওয়ালাদের, ১০৫:১ আয়াতে যাদের কথা এসেছে আর ১০৫:২ আয়াতে যাদের চক্রান্তের বিবরণ। তাবারী আয়াতটি নিজের ভাষায় বলতে গিয়ে কর্তাকে স্পষ্ট করে দেন: ওয়া আরসালা আলাইহিম রাব্বুকা, আর তোমার রব তাদের বিরুদ্ধে পাঠালেন। 'তোমার রব' কথাটা তিনি প্রথম আয়াত থেকে টেনে আনেন। সা'দী আর ইবন কাসীর শুরুই করেন এভাবে: আল্লাহ তাদের বিরুদ্ধে পাঠালেন। মুয়াসসারে ক্রিয়াটি ভিন্ন: বাআসা, তিনি পাঠিয়ে দিলেন। সেখানে এ আয়াত আর পরের আয়াত মিলে একটিই বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Flocks Following One Another",
          "bn": "একের পেছনে আরেক ঝাঁক"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss of ababil is precise: birds scattered, following one another from various directions. He adds that the word is a plural with no singular, and sets it beside two other Arabic plurals of the same kind, shamatit and 'abadid. Then he says that the people of interpretation said much the same as he did, and lists them by name with their chains. The core of his reading is movement in sequence: not one cloud of birds arriving at once, but group after group coming from different sides.",
            "bn": "আবাবীলের অর্থ তাবারী নিজে বেশ নির্দিষ্ট করে দেন: ছড়ানো ছিটানো পাখি, নানা দিক থেকে একের পেছনে আরেকটি আসছে। তিনি যোগ করেন, শব্দটি এমন বহুবচন, যার কোনো একবচন নেই। পাশে রাখেন একই ধরনের আরও দুটি আরবি বহুবচন: শামাতীত আর আবাদীদ। তারপর বলেন, মুফাসসিররাও প্রায় একই কথা বলেছেন, আর সনদসহ তাঁদের নাম একে একে উল্লেখ করেন। তাঁর ব্যাখ্যার মূল কথা ধারাবাহিক আগমন। সব পাখি এক মেঘ হয়ে একসঙ্গে আসেনি, এসেছে নানা দিক থেকে দলের পর দল।"
          },
          {
            "en": "The shorter commentaries say it in fewer words. As-Sa'di gives a single gloss: mutafarriqah, scattered. Al-Muyassar says in groups following one another. Al-Baghawi combines the two, many, scattered, each following the other, and then adds under the words it is said: herds, like camels gathered into herds. He also quotes Abu 'Ubayda: ababil means groups in dispersion, as one says the horses came ababil, from here and from there. The image in each is of numbers arriving in parts, not of a single kind of bird.",
            "bn": "ছোট তাফসীরগুলো একই কথা বলে কম শব্দে। সা'দী একটি শব্দেই অর্থ দেন: মুতাফাররিকা, বিক্ষিপ্ত। মুয়াসসার বলে, দলে দলে, একের পর এক। বাগাভী দুটি অর্থ মেলান: অনেক, বিক্ষিপ্ত, একটি আরেকটির পেছনে। তারপর 'বলা হয়' বলে যোগ করেন: পাল পাল, যেমন উট পালে পালে জড়ো করা হয়। আবূ উবাইদার কথাও তিনি আনেন: আবাবীল মানে ছড়িয়ে থাকা দল। আরবরা বলে, ঘোড়াগুলো এল আবাবীল হয়ে, এদিক থেকে, ওদিক থেকে। প্রতিটি ব্যাখ্যায় ছবিটা একই: সংখ্যায় অনেক, আসছে ভাগে ভাগে। কোনো এক জাতের পাখির ছবি এখানে নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an, in English, puts the point most directly. Ababil, it says, is plural and is said to have no singular; it means birds in flocks, or swarms of birds, and it is not the name of a particular bird. The verse, in other words, tells how the birds came, not what they were. Whatever the commentators later report about kind, colour or origin is carried by narrations about the birds, and the word ababil itself does not settle any of it.",
            "bn": "মাআরিফুল কুরআনের ইংরেজি সংস্করণ কথাটা সবচেয়ে সোজাসুজি বলে। তার ভাষ্যে আবাবীল বহুবচন, আর বলা হয় এর কোনো একবচন নেই। অর্থ ঝাঁকে ঝাঁকে পাখি, বা পাখির দল। কোনো নির্দিষ্ট পাখির নাম নয়। অর্থাৎ আয়াত জানায় পাখিগুলো কীভাবে এসেছিল, কী পাখি ছিল তা নয়। পাখির জাত, রং বা কোথা থেকে এল, এসব নিয়ে তাফসীরকারেরা পরে যা আনেন, তা আসে পাখি নিয়ে নানা বর্ণনা থেকে। আবাবীল শব্দটি নিজে এর কোনোটিরই মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Early Voices, Named One by One",
          "bn": "পূর্বসূরিদের কথা, নাম ধরে ধরে"
        },
        "p": [
          {
            "en": "At-Tabari's list is worth reading slowly, because each early voice chose a slightly different word. From 'Abd Allah ibn Mas'ud, through Zirr, by two chains that both run through Hammad ibn Salama from 'Asim, he reports firaq, companies or divided groups. From Ibn 'Abbas, by two different chains, he reports: those that follow one another. From ad-Dahhak: successive, one in the track of another. From Mujahid, three words together: diverse, successive, gathered. None of these is graded in the text; at-Tabari simply gives each with its chain.",
            "bn": "তাবারীর তালিকা ধীরে পড়ার মতো, কারণ পূর্বসূরিদের প্রত্যেকে একটু আলাদা শব্দ বেছে নিয়েছেন। আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে, যির-এর মাধ্যমে, দুটি সনদে তিনি আনেন ফিরাক, অর্থাৎ ভাগ ভাগ দল। দুটি সনদই হাম্মাদ ইবন সালামা হয়ে আসিম থেকে এসেছে। ইবন আব্বাস (রাঃ) থেকে দুটি ভিন্ন সনদে আনেন: যারা একে অন্যের পেছনে আসে। দাহহাক থেকে: পরপর, একটি আরেকটির পদচিহ্ন ধরে। মুজাহিদ থেকে একসঙ্গে তিনটি শব্দ: নানা রকম, পরপর, জড়ো হওয়া। লেখায় এগুলোর কোনোটির মান নির্ণয় নেই। তাবারী প্রতিটি কথা শুধু তার সনদসহ উল্লেখ করেন।"
          },
          {
            "en": "The list goes on. Al-Hasan and Qatada, the latter by two chains, say simply: many. Sa'id ibn 'Abd al-Rahman ibn Abza says scattered. Ibn Sabit and Abu Salama, in one report, say zumar, troops or bands. Ibn Zayd says the ababil are the varied ones, coming from here and coming from there; they came at them from every place. Ishaq ibn 'Abd Allah ibn al-Harith ibn Nawfal reaches for camels: they are herds, like camels gathered into herds. Number, sequence and spread from every side: all three ideas are in the list.",
            "bn": "তালিকা আরও চলে। হাসান আর কাতাদা বলেন শুধু একটি শব্দ: অনেক। কাতাদার কথাটি এসেছে দুটি সনদে। সাঈদ ইবন আবদুর রহমান ইবন আবযা বলেন: বিক্ষিপ্ত। ইবন সাবিত আর আবূ সালামা একটি বর্ণনায় বলেন: যুমার, অর্থাৎ দল বা বাহিনী। ইবন যাইদ বলেন, আবাবীল হলো নানা রকম পাখি, এদিক থেকে আসে, ওদিক থেকে আসে। সব জায়গা থেকে তারা তাদের উপর এসে পড়েছিল। ইসহাক ইবন আবদুল্লাহ ইবন হারিস ইবন নাওফাল উপমা টানেন উট থেকে: এরা পাল পাল, যেমন উট পালে পালে জড়ো হয়। তালিকায় তিনটি ভাবই আছে: সংখ্যা, ধারাবাহিকতা, আর সবদিক থেকে ছড়িয়ে আসা।"
          },
          {
            "en": "Al-Qurtubi sorts the same material differently. He gives 'Ikrima's word as gathered, assigns successive, one after another, to Ibn 'Abbas and Mujahid, and files Ibn Mas'ud with Ibn Zayd and al-Akhfash under varied and scattered, coming from every side, where at-Tabari's line from Ibn Mas'ud reads firaq. He then quotes an-Nahhas: these sayings agree, and the real sense is great groups. An-Nahhas derives the word from ibil, camels, citing the expression that one man is yu'abbalu over another, meaning made great and numerous over him.",
            "bn": "কুরতুবী একই উপাদান সাজান অন্যভাবে। ইকরিমার শব্দ তিনি দেন: জড়ো হওয়া। 'পরপর, একটির পর একটি' কথাটি তিনি ইবন আব্বাস (রাঃ) ও মুজাহিদের নামে রাখেন। আর ইবন মাসউদ (রাঃ)-কে রাখেন ইবন যাইদ ও আখফাশের সঙ্গে, 'নানা রকম, বিক্ষিপ্ত, সবদিক থেকে আসা' অর্থের দলে। তাবারীর বর্ণনায় অবশ্য ইবন মাসউদ (রাঃ)-এর শব্দ ফিরাক। এরপর কুরতুবী নাহহাসের কথা আনেন: এসব মত আসলে একই কথা বলে, প্রকৃত অর্থ বিশাল বিশাল দল। নাহহাসের মতে শব্দটি এসেছে ইবিল, অর্থাৎ উট থেকে। প্রমাণ হিসেবে তিনি একটি কথা আনেন: অমুককে অমুকের উপর ইউআব্বালু করা হয়, মানে তার উপর বড় আর সংখ্যায় বেশি করে তোলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Searching for a Singular",
          "bn": "একবচনের খোঁজে"
        },
        "p": [
          {
            "en": "The grammarians argued over whether ababil has a singular at all. At-Tabari reports that Abu 'Ubayda Ma'mar ibn al-Muthanna had never seen anyone give it a singular, and that al-Farra' said he had heard nothing from the Arabs on its singular. Yet al-Farra' also relates that Abu Ja'far ar-Ru'asi, whom he calls trustworthy, heard that its singular is ibalah. Al-Kisa'i said he heard the grammarians give ibbawl, on the pattern of 'ijjawl; the text then adds that some grammarians gave yet another form. Al-Baghawi repeats much of this in brief.",
            "bn": "আবাবীলের আদৌ কোনো একবচন আছে কি না, তা নিয়ে ব্যাকরণবিদেরা তর্ক করেছেন। তাবারী জানান, আবূ উবাইদা মা'মার ইবনুল মুসান্না কাউকে এর একবচন দিতে দেখেননি। ফাররা বলেন, এর একবচন নিয়ে আরবদের মুখে তিনি কিছুই শোনেননি। তবু ফাররাই জানান, আবূ জা'ফর রুআসী, যাঁকে তিনি নির্ভরযোগ্য বলেন, শুনেছিলেন এর একবচন ইবালাহ। কিসাঈ বলেন, তিনি ব্যাকরণবিদদের মুখে শুনেছেন ইব্বাওল, ইজ্জাওল শব্দের ওজনে। এরপর লেখায় আছে, কিছু ব্যাকরণবিদ আরও একটি রূপের কথা বলেছেন। বাগাভীও এর অনেকটাই সংক্ষেপে উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi gathers more. Through al-Jawhari he reports al-Akhfash: it is said, your camels came ababil, meaning in divisions, and birds ababil; it carries the sense of great number and is a plural with no singular. Al-Mubarrad gives ibbil, like sikkin. Al-Qurtubi has ar-Ru'asi hearing ibbalah with a doubled b, while al-Farra' relates ibalah without it, and adds that whoever said iybal would be right, as with dinar and dananir. He also quotes lines of Ru'ba ibn al-'Ajjaj, al-A'sha and others using the word. The article chooses no form.",
            "bn": "কুরতুবী আরও বেশি জড়ো করেন। জাওহারীর মাধ্যমে তিনি আখফাশের কথা আনেন: বলা হয়, তোমার উটগুলো এল আবাবীল হয়ে, মানে ভাগে ভাগে। পাখির বেলাতেও বলা হয় তাইরান আবাবীল। শব্দটি আধিক্য বোঝায়, আর এটি এমন বহুবচন যার একবচন নেই। মুবাররাদ বলেন ইব্বীল, সিক্কীন শব্দের মতো। কুরতুবীর বর্ণনায় রুআসী শুনেছিলেন ইব্বালাহ, ব-এ তাশদীদসহ। আর ফাররা আনেন তাশদীদ ছাড়া ইবালাহ। ফাররা আরও বলেন, কেউ ঈবাল বললেও ভুল হতো না, যেমন দীনার থেকে দানানীর। রু'বা ইবনুল আজ্জাজ, আ'শা ও অন্যদের কবিতার চরণও তিনি আনেন, যেখানে শব্দটি এসেছে। কোন রূপটি ঠিক, এ লেখা তা বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sea or Sky?",
          "bn": "সমুদ্র, নাকি আকাশ?"
        },
        "p": [
          {
            "en": "The verse says He sent them; it does not say from where. At-Tabari reports, without naming anyone, that it was mentioned that they were birds brought out of the sea, and that some said they came from the direction of the sea. 'Ikrima, through Hushaym from Husayn, says they came out green, from the sea. 'Ubayd ibn 'Umayr calls them bahriyyah, sea birds. Ibn Kathir's Arabic line has birds from the sea, and al-Baghawi quotes Qatada: birds that came from the direction of the sea, troop upon troop.",
            "bn": "আয়াত বলে, তিনি পাঠালেন। কোথা থেকে, তা বলে না। তাবারী কারও নাম না নিয়ে জানান, উল্লেখ আছে যে পাখিগুলোকে সমুদ্র থেকে বের করে আনা হয়েছিল। কেউ কেউ বলেছেন, সেগুলো এসেছিল সমুদ্রের দিক থেকে। ইকরিমা, হুশাইম হয়ে হুসাইনের সূত্রে, বলেন পাখিগুলো সবুজ রঙে বেরিয়ে এসেছিল সমুদ্র থেকে। উবাইদ ইবন উমাইর এদের বলেন বাহরিয়্যা, সামুদ্রিক পাখি। ইবন কাসীরের আরবি বাক্যেও আছে সমুদ্র থেকে আসা পাখির কথা। আর বাগাভী কাতাদার কথা আনেন: পাখিগুলো এসেছিল সমুদ্রের দিক থেকে, দলের পর দল।"
          },
          {
            "en": "Al-Qurtubi opens differently. His first report is from Sa'id ibn Jubayr: they were birds from the sky, never seen before them, and nothing like them seen after. Ma'arif al-Qur'an, citing Sa'id ibn Jubayr as quoted by al-Qurtubi, adds that the birds were somewhat smaller than a pigeon and had never been seen before; the size is not in the al-Qurtubi text consulted for this verse, so it stands as Ma'arif's. Sea and sky are both carried in the sources. The verse itself names neither, and the article leaves the two side by side.",
            "bn": "কুরতুবী শুরু করেন অন্যভাবে। তাঁর প্রথম বর্ণনা সাঈদ ইবন জুবাইর থেকে: পাখিগুলো এসেছিল আকাশ থেকে, এর আগে এমন পাখি দেখা যায়নি, পরেও তাদের মতো কিছু দেখা যায়নি। মাআরিফুল কুরআন কুরতুবীর উদ্ধৃতি দিয়ে সাঈদ ইবন জুবাইরের নামে বলে, পাখিগুলো কবুতরের চেয়ে কিছুটা ছোট ছিল, আর আগে কখনো দেখা যায়নি। আকারের কথাটি অবশ্য এ আয়াতের জন্য আনা কুরতুবীর লেখায় নেই, তাই সেটি মাআরিফেরই কথা হিসেবে থাকছে। সমুদ্র আর আকাশ, দুটো কথাই সূত্রগুলোতে আছে। আয়াত নিজে কোনোটির নাম নেয় না, আর এ লেখাও দুটি কথাকে পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Colours, Beaks and Claws",
          "bn": "রং, ঠোঁট আর নখর"
        },
        "p": [
          {
            "en": "On what the birds looked like, at-Tabari says plainly that they differed: some said white, others black, others green. From Ibn 'Abbas he reports, through Ibn 'Awn from Muhammad ibn Sirin, by more than one route, that they were birds with kharatim like the beaks of birds and palms like the paws of dogs; one of his routes runs from Ibn 'Awn to Ibn 'Abbas with Ibn Sirin left out. 'Ikrima, by the chain already named, adds heads like the heads of beasts of prey. No grading is given for any of them.",
            "bn": "পাখিগুলো দেখতে কেমন ছিল, এ নিয়ে তাবারী সোজাসুজি বলেন, মতভেদ হয়েছে। কেউ বলেছেন সাদা, কেউ কালো, কেউ সবুজ। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন, ইবন আওন হয়ে মুহাম্মাদ ইবন সীরীনের সূত্রে, একাধিক পথে: সেগুলো ছিল পাখি, যাদের খারাতীম ছিল পাখির ঠোঁটের মতো, আর থাবা ছিল কুকুরের থাবার মতো। তাঁর একটি পথে অবশ্য ইবন সীরীনের নাম নেই, ইবন আওন থেকে সরাসরি ইবন আব্বাস (রাঃ)। ইকরিমা, আগে বলা সনদেই, যোগ করেন: মাথা ছিল হিংস্র পশুর মাথার মতো। এর কোনোটিরই মান নির্ণয় লেখায় দেওয়া নেই।"
          },
          {
            "en": "'Ubayd ibn 'Umayr, through al-A'mash from Abu Sufyan, by three routes in at-Tabari, says they were black sea birds carrying stones in their beaks and claws; al-Qurtubi gives the same words in the name of Muhammad ibn Ka'b. Sa'id ibn Jubayr, through 'Ata' ibn as-Sa'ib, says green birds with yellow beaks, coming and going over them. Al-Baghawi adds ar-Rabi': fangs like the fangs of beasts of prey; and Qatada: each bird carried three stones, two in its feet and one in its beak. The stones themselves are the subject of 105:4.",
            "bn": "উবাইদ ইবন উমাইর, আ'মাশ হয়ে আবূ সুফিয়ানের সূত্রে, তাবারীতে তিনটি পথে বলেন: সেগুলো ছিল কালো সামুদ্রিক পাখি, ঠোঁটে আর নখরে পাথর বহন করছিল। কুরতুবী হুবহু একই কথা আনেন মুহাম্মাদ ইবন কা'বের নামে। সাঈদ ইবন জুবাইর, আতা ইবনুস সাইবের সূত্রে, বলেন: সবুজ পাখি, হলুদ ঠোঁট, তাদের উপর দিয়ে আসা-যাওয়া করছিল। বাগাভী যোগ করেন রবী'র কথা: হিংস্র পশুর মতো দাঁত। আর কাতাদার কথা: প্রতিটি পাখি তিনটি পাথর বহন করছিল, দুটি দুই পায়ে, একটি ঠোঁটে। পাথরের প্রসঙ্গ অবশ্য ১০৫:৪ আয়াতের বিষয়।"
          },
          {
            "en": "Al-Qurtubi reports, without a chain, that 'A'isha said they most resembled swallows, al-khatatif. Ibn Kathir's line says birds like khatatif and balasan. Under it is said, al-Qurtubi adds that they were like bats, red and black; that they were white; and even that they were the 'anqa' of the proverbs. Ma'arif al-Qur'an notes that in Urdu ababil usually refers to swallows, and says swallows are not implied in the verse. That is a claim about the word, not a reply to 'A'isha's comparison, and the two are kept apart here.",
            "bn": "কুরতুবী সনদ ছাড়া আয়েশা (রাঃ)-এর কথা আনেন: পাখিগুলো সবচেয়ে বেশি মিলত খাতাতীফ, অর্থাৎ সোয়ালো পাখির সঙ্গে। ইবন কাসীরের বাক্যে আছে, খাতাতীফ আর বালাসানের মতো পাখি। 'বলা হয়' বলে কুরতুবী আরও আনেন: সেগুলো ছিল বাদুড়ের মতো, লাল ও কালো। আবার বলা হয়, সাদা। এমনকি বলা হয়, প্রবাদের সেই আনকা। মাআরিফুল কুরআন জানায়, উর্দুতে আবাবীল বলতে সাধারণত সোয়ালো পাখি বোঝায়, তবে আয়াতে সোয়ালো উদ্দেশ্য নয়। এ কথা শব্দটি নিয়ে, আয়েশা (রাঃ)-এর তুলনার জবাব নয়। তাই এখানে দুটি কথাকে আলাদা রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports, Chains and Limits",
          "bn": "বর্ণনা, সনদ আর সীমারেখা"
        },
        "p": [
          {
            "en": "Everything said above about the birds' kind, colour, shape and origin comes from reports of Companions and Successors: Ibn 'Abbas, 'A'isha, 'Ikrima, 'Ubayd ibn 'Umayr, Sa'id ibn Jubayr, Qatada and others. At-Tabari gives most of them with chains; al-Qurtubi and al-Baghawi give most without. None of the texts consulted here grades them. They are reported here as what each person said, with the chain where the source gives a chain, not as words of the Prophet ﷺ and not as a settled description of the birds.",
            "bn": "পাখির জাত, রং, গড়ন আর উৎস নিয়ে ওপরে যা এসেছে, তার সবই সাহাবি ও তাবেঈদের বর্ণনা: ইবন আব্বাস (রাঃ), আয়েশা (রাঃ), ইকরিমা, উবাইদ ইবন উমাইর, সাঈদ ইবন জুবাইর, কাতাদা ও অন্যরা। তাবারী বেশিরভাগই সনদসহ আনেন। কুরতুবী আর বাগাভী বেশিরভাগই আনেন সনদ ছাড়া। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এগুলোর মান নির্ণয় করেনি। তাই এখানে এগুলো এসেছে প্রত্যেকের নিজের কথা হিসেবে, সূত্রে সনদ থাকলে সনদসহ। এগুলো নবী ﷺ-এর বাণী নয়, পাখিগুলোর চূড়ান্ত বিবরণও নয়।"
          },
          {
            "en": "No tafsir consulted here attaches a sound hadith to this verse. Al-Qurtubi carries one report attributed to the Prophet ﷺ about these birds, through Juwaybir from ad-Dahhak from Ibn 'Abbas, without naming a collection or giving a grading; it could not be confirmed in a collection, so it is not quoted here. None of the commentaries consulted here gives an occasion of revelation for this verse either. Its context is its place: the third of five verses, after a question about the companions of the elephant and their plot, and before the stones.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি। কুরতুবী এ পাখিদের নিয়ে নবী ﷺ-এর নামে একটি বর্ণনা আনেন, জুওয়াইবির থেকে দাহহাক হয়ে ইবন আব্বাস (রাঃ)-এর সূত্রে। কোন সংকলনে আছে বা মান কী, তা তিনি বলেন না। কোনো সংকলনে বর্ণনাটি খুঁজে নিশ্চিত হওয়া যায়নি, তাই এখানে তা উদ্ধৃত করিনি। আয়াতটির কোনো শানে নুযূলও এ তাফসীরগুলো দেয় না। এর প্রেক্ষাপট বলতে এর অবস্থানটুকুই: পাঁচ আয়াতের তৃতীয়টি, হাতিওয়ালা ও তাদের চক্রান্ত নিয়ে প্রশ্নের পরে, আর পাথরের কথার আগে।"
          },
          {
            "en": "Something else needs saying plainly. The verse speaks only of what it names: the companions of the elephant, whose plot 105:2 says went astray, and the birds sent against them. It licenses nothing against any living person or community. It names no people of today, and it gives nobody the right to cast a present-day group as the army of the elephant or to cast themselves as the birds. Reading it that way would add to the verse exactly what the careful commentators above refused to add.",
            "bn": "আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতে যা আছে, আয়াত শুধু সেটুকুই বলে: হাতিওয়ালারা, ১০৫:২ অনুযায়ী যাদের চক্রান্ত বিপথে গিয়েছিল, আর তাদের বিরুদ্ধে পাঠানো পাখি। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই বৈধতা দেয় না। আজকের কোনো জাতির নাম এতে নেই। আজকের কোনো দলকে হাতিওয়ালাদের বাহিনী বানানোর, কিংবা নিজেকে সেই পাখি ভাবার অধিকারও এ আয়াত কাউকে দেয় না। এভাবে পড়লে আয়াতে ঠিক সেটাই জুড়ে দেওয়া হয়, যা ওপরের সাবধানী তাফসীরকারেরা জুড়তে রাজি হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sender Before the Sent",
          "bn": "প্রেরিতের আগে প্রেরক"
        },
        "p": [
          {
            "en": "Set the sources side by side and a pattern shows. On the four words themselves they hardly differ: the Lord sent, against them, birds, in groups that were many, scattered and following one another. Where they part is everything the verse leaves unsaid: sea or sky, green or black or white, swallows or something never seen before, ibalah or ibbawl or no singular at all. An-Nahhas's remark that the glosses agree, and Ma'arif's that ababil is not the name of a bird, both send the reader back to what the verse actually says.",
            "bn": "সূত্রগুলো পাশাপাশি রাখলে একটা ধরন চোখে পড়ে। চারটি শব্দের অর্থে তাঁদের মধ্যে প্রায় কোনো ফারাক নেই: রব পাঠালেন, তাদের বিরুদ্ধে, পাখি, দলে দলে, সংখ্যায় অনেক, ছড়ানো, একের পর এক। মতভেদ সবটাই সেসব বিষয়ে, যা আয়াত বলেনি: সমুদ্র না আকাশ, সবুজ না কালো না সাদা, সোয়ালো নাকি আগে কখনো না দেখা কিছু, ইবালাহ না ইব্বাওল, নাকি কোনো একবচনই নেই। নাহহাস বলেছেন, সব অর্থ আসলে একই কথা বলে। মাআরিফ বলেছে, আবাবীল কোনো পাখির নাম নয়। দুটো কথাই পাঠককে ফিরিয়ে আনে আয়াতের নিজের কথায়।"
          },
          {
            "en": "That is a discipline worth keeping. The verse puts the weight on the Sender: before it, your Lord in 105:1; within it, the verb arsala, whose subject at-Tabari spells out as your Lord. A plot is named in 105:2, and what answers it is sent. A reader may wonder about colour and shape, but the reports disagree, and none of them is graded in the texts consulted here. What can be held firmly is what the four words say. The rest is better carried as the commentators carried it, with names attached.",
            "bn": "এ সংযম ধরে রাখার মতো। আয়াতের জোর প্রেরকের উপর। আগের আয়াত ১০৫:১-এ আছে 'তোমার রব', আর এ আয়াতে ক্রিয়া আরসালা, যার কর্তাকে তাবারী স্পষ্ট করে বলেন 'তোমার রব'। ১০৫:২ আয়াতে এক চক্রান্তের কথা, আর তার জবাবে কিছু পাঠানো হয়। পাঠকের মনে রং আর গড়ন নিয়ে কৌতূহল জাগতেই পারে। কিন্তু বর্ণনাগুলো একে অন্যের সঙ্গে মেলে না, আর দেখা তাফসীরগুলোতে কোনোটিরই মান নির্ণয় নেই। দৃঢ়ভাবে ধরা যায় শুধু চারটি শব্দের কথাটুকু। বাকিটা বরং সেভাবেই রাখা ভালো, যেভাবে তাফসীরকারেরা রেখেছেন: প্রত্যেক কথার সঙ্গে বক্তার নাম জুড়ে।"
          }
        ]
      }
    ]
  }
});
