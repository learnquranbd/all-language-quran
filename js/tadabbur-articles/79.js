/**
 * Tadabbur long-form articles — surah 79.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "79:1": {
    "sections": [
      {
        "h": {
          "en": "Two Words Opening a Surah",
          "bn": "দুই শব্দে সূরার দরজা খোলা"
        },
        "p": [
          {
            "en": "Wa-n-nazi'ati gharqa: by those who pull out, drawing deep. The verse is two Arabic words, and Surah an-Nazi'at takes its name from the first of them. At-Tabari opens his comment with the question this article follows: our Lord swore by an-nazi'at, and the people of interpretation differed over them, what they are and what it is that they pull out.",
            "bn": "ওয়ান নাযিআতি গারকা: শপথ তাদের, যারা টেনে বের করে, গভীর থেকে টেনে। আয়াতটি মাত্র দুটি আরবি শব্দ, আর প্রথম শব্দ থেকেই সূরা আন-নাযিআতের নাম। তাবারী তাঁর আলোচনা শুরু করেন সেই প্রশ্ন দিয়ে, যা ধরে এই লেখা এগোবে। আমাদের রব নাযিআতের শপথ করেছেন। তাফসীরকারেরা মতভেদ করেছেন, এরা কারা, আর এরা টেনে বের করে কী।"
          },
          {
            "en": "At-Tabari, al-Qurtubi, as-Sa'di, al-Muyassar and Ma'arif al-Qur'an all name it an oath, and it does not stand alone. Verses 79:2 to 79:5 bring four more of the same build: an-nashitat, as-sabihat, as-sabiqat and al-mudabbirat. The abridged English Ibn Kathir heads the passage Swearing by Five Characteristics that the Day of Judgement will occur, and Ma'arif al-Qur'an speaks of five qualities of the angels tied to the drawing out of the soul. Each of the following oaths has its own verse; this article stays with the first.",
            "bn": "তাবারী, কুরতুবী, সা'দী, মুয়াসসার আর মাআরিফুল কুরআন সবাই একে শপথ বলেছেন। তবে শপথটি একা দাঁড়িয়ে নেই। ৭৯:২ থেকে ৭৯:৫ আয়াতে একই গড়নের আরও চারটি শপথ আসে: আন-নাশিতাত, আস-সাবিহাত, আস-সাবিকাত আর আল-মুদাব্বিরাত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে অংশটির শিরোনাম: বিচারের দিন যে আসবেই, তার উপর পাঁচটি বৈশিষ্ট্যের শপথ। মাআরিফুল কুরআন বলে ফেরেশতাদের পাঁচটি গুণের কথা, যেগুলো রূহ বের করার সঙ্গে জড়িত। পরের শপথগুলোর প্রতিটির নিজস্ব আয়াত আছে। এই লেখা প্রথমটিতেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Who Draw Souls Out",
          "bn": "রূহ টেনে আনা ফেরেশতারা"
        },
        "p": [
          {
            "en": "The reading most commentators put first is the angels. Ibn Kathir lists Ibn Mas'ud, Ibn Abbas, Masruq, Sa'id ibn Jubayr, Abu Salih, Abu ad-Duha and as-Suddi for it: an-nazi'at are the angels, meaning when they pull out the souls of the children of Adam. At-Tabari gives the chains. Through Masruq from Abdullah: the angels. Masruq himself used to say the same. From Ibn Abbas: when his soul is pulled out. And in another chain from Ibn Abbas: it pulls out the souls.",
            "bn": "বেশিরভাগ তাফসীরকার যে ব্যাখ্যা আগে রাখেন, তা হলো ফেরেশতা। ইবন কাসীর এ মতের পক্ষে নাম দেন ইবন মাসউদ (রাঃ), ইবন আব্বাস (রাঃ), মাসরূক, সাঈদ ইবন জুবাইর, আবু সালিহ, আবুদ দুহা ও সুদ্দীর। তাঁদের কথা: নাযিআত মানে ফেরেশতারা, যখন তাঁরা আদমসন্তানদের রূহ টেনে বের করেন। তাবারী সনদসহ বর্ণনাগুলো আনেন। মাসরূকের মাধ্যমে আবদুল্লাহ থেকে: ফেরেশতারা। মাসরূক নিজেও তাই বলতেন। ইবন আব্বাস (রাঃ) থেকে: যখন তার রূহ টেনে নেওয়া হয়। আরেক সনদে ইবন আব্বাস (রাঃ) থেকে: রূহগুলো টেনে বের করে।"
          },
          {
            "en": "Whose souls, though? Here the commentators part. Al-Qurtubi defines an-nazi'at as the angels who pull out the souls of the disbelievers, and credits that to Ali; then he adds that Ibn Mas'ud, Ibn Abbas, Masruq and Mujahid said: the angels who pull out the souls of the children of Adam. Al-Baghawi says the angels who pull the disbelievers' souls from their bodies. Al-Muyassar has angels who pull out the disbelievers' souls with a severe pulling, and Ma'arif al-Qur'an speaks of the angels of punishment drawing out the souls of the infidels harshly.",
            "bn": "কিন্তু কাদের রূহ? এখানে তাফসীরকারদের পথ আলাদা হয়। কুরতুবী নাযিআতের অর্থ বলেন, যে ফেরেশতারা কাফেরদের রূহ টেনে বের করেন, আর এ মত তিনি আলী (রাঃ)-এর বলে উল্লেখ করেন। তারপর যোগ করেন, ইবন মাসউদ (রাঃ), ইবন আব্বাস (রাঃ), মাসরূক ও মুজাহিদ বলেছেন: যে ফেরেশতারা আদমসন্তানদের রূহ টেনে বের করেন। বাগাভীর ভাষায়, ফেরেশতারা কাফেরদের রূহ তাদের দেহ থেকে টেনে বের করেন। মুয়াসসার বলে, ফেরেশতারা কাফেরদের রূহ কঠোরভাবে টেনে বের করেন। মাআরিফুল কুরআন বলে আজাবের ফেরেশতাদের কথা, যাঁরা কাফেরদের রূহ কঠিনভাবে টেনে আনেন।"
          },
          {
            "en": "Ibn Kathir, citing Ibn Abbas, reads the verse together with the next: some people's souls are taken with violence, so that the soul sinks deep in the pulling, and some are taken with ease, as though they were simply untied, and that easier taking is 79:2. As-Sa'di keeps the line general and names no group: the angels who pull out the souls with force and go deep in the pulling until the soul comes out, and then it is repaid for its deeds.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর বরাতে আয়াতটিকে পরের আয়াতের সঙ্গে মিলিয়ে পড়েন। কিছু মানুষের রূহ নেওয়া হয় জোর করে, টানের মধ্যে রূহ যেন তলিয়ে যায়। আর কিছু মানুষের রূহ নেওয়া হয় সহজে, যেন বাঁধন খুলে দেওয়া হলো। এই সহজ কবজের কথাই ৭৯:২ আয়াতে। সা'দী কোনো দলের নাম না নিয়ে কথাটা সাধারণ রাখেন: যে ফেরেশতারা শক্তি দিয়ে রূহ টেনে বের করেন, রূহ বেরিয়ে না আসা পর্যন্ত টানে গভীরে যান, তারপর সে নিজের আমলের প্রতিদান পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, Stars and Drawn Bows",
          "bn": "মৃত্যু, তারা আর টানা ধনুক"
        },
        "p": [
          {
            "en": "Other early voices heard something else in the word. Mujahid said: death. At-Tabari gives it through three chains and frames it as death that pulls out the souls; Ibn Kathir and al-Baghawi report the same from him. As-Suddi, in at-Tabari, al-Qurtubi and al-Baghawi, said an-nazi'at is the soul itself when it sinks in the chest. Ibn Kathir, as seen above, lists as-Suddi among those who said angels, and al-Qurtubi lists Mujahid with them too, so the sources place both men on more than a single side.",
            "bn": "প্রথম যুগের আরও কয়েকজন শব্দটিতে অন্য কিছু শুনেছেন। মুজাহিদ বলেছেন: মৃত্যু। তাবারী কথাটি তিনটি সনদে আনেন, আর ব্যাখ্যা দেন: সেই মৃত্যু, যা রূহ টেনে বের করে। ইবন কাসীর ও বাগাভীও তাঁর থেকে একই কথা বর্ণনা করেন। তাবারী, কুরতুবী ও বাগাভীতে সুদ্দী বলেন, নাযিআত হলো খোদ রূহ, যখন তা বুকের ভেতর তলিয়ে যায়। অথচ আগেই দেখা গেছে, ইবন কাসীর সুদ্দীকে ফেরেশতা-মতের লোকদের মধ্যে গোনেন। কুরতুবীও মুজাহিদকে সেই দলে রাখেন। ফলে উৎসগুলোতে দুজনের নামই একাধিক মতের পাশে পাওয়া যায়।"
          },
          {
            "en": "Al-Hasan and Qatada said: the stars. At-Tabari explains, stars that pass from horizon to horizon, and al-Baghawi adds Ibn Kaysan and the gloss that they rise and then set. Al-Qurtubi gives the language behind it: the Arabs say naza'a ilayhi, he went off to it, and naza'at al-khayl, the horses ran. On this reading gharqa means that the stars sink and vanish, then rise from another horizon, a sense he credits to Abu Ubayda, Ibn Kaysan and al-Akhfash.",
            "bn": "হাসান ও কাতাদা বলেছেন: তারা। তাবারী ব্যাখ্যা করেন, যে তারাগুলো এক দিগন্ত থেকে আরেক দিগন্তে চলে যায়। বাগাভী এ দলে ইবন কাইসানের নাম যোগ করেন এবং বলেন, তারা উদিত হয়, তারপর অস্ত যায়। কুরতুবী এর পেছনের ভাষাটা দেখান। আরবরা বলে নাযাআ ইলাইহি, অর্থাৎ সে সেদিকে চলে গেল। আবার বলে নাযাআতিল খাইল, অর্থাৎ ঘোড়াগুলো ছুটল। এ ব্যাখ্যায় গারকা মানে তারাগুলো ডুবে যায়, অদৃশ্য হয়, তারপর অন্য দিগন্তে উদিত হয়। এ অর্থ তিনি আবু উবাইদা, ইবন কাইসান ও আখফাশের বলে উল্লেখ করেন।"
          },
          {
            "en": "Ata said: the bows, which pull with the arrow; Ibn Kathir adds, bows in battle, and al-Qurtubi and al-Baghawi add Ikrima. Some said: the raiders who shoot. Al-Qurtubi treats that as the bows reading itself, since an oath by bows means those who draw them, and he compares 100:1, wal-adiyati dabha. He also reports from Yahya ibn Sallam that they are wild animals pulling away from pasture in flight. Ibn Kathir has a last report from Ibn Abbas through Ibn Abi Hatim: an-nazi'at are the disbelievers' souls, pulled out, then released, then drowned in the Fire.",
            "bn": "আতা বলেছেন: ধনুক, যা তীর নিয়ে টান দেয়। ইবন কাসীর যোগ করেন, যুদ্ধের ধনুক। কুরতুবী ও বাগাভী এ মতে ইকরিমার নামও আনেন। কেউ কেউ বলেছেন: তীর ছোড়া যোদ্ধারা। কুরতুবীর মতে এটা ধনুকের ব্যাখ্যাই, কারণ ধনুকের শপথ মানে যারা ধনুক টানে তাদের শপথ। তুলনা হিসেবে তিনি আনেন ১০০:১, ওয়াল আদিয়াতি দাবহা। ইয়াহইয়া ইবন সাল্লাম থেকে তিনি আরও বর্ণনা করেন, এরা বুনো জন্তু, যারা চারণভূমি ছেড়ে পালায়। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ) থেকে শেষ একটি বর্ণনা আনেন: নাযিআত হলো কাফেরদের রূহ, যা টেনে বের করা হয়, তারপর ছেড়ে দেওয়া হয়, তারপর আগুনে ডুবিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Readings Differently",
          "bn": "মতগুলো ওজন করার দুই ধরন"
        },
        "p": [
          {
            "en": "Having listed these, Ibn Kathir gives his judgement in a short line: the sound view is the first, and most hold it. The first, for him, is the angels who pull out the souls. At-Tabari, who reports the same views with their chains, settles it another way. The correct thing to say, in his view, is that Allah swore by an-nazi'at gharqa and did not single out one puller rather than another, so every puller that draws deep falls within His oath, whether angel, death, star, bow or anything else.",
            "bn": "এসব মত উল্লেখ করার পর ইবন কাসীর ছোট্ট এক বাক্যে রায় দেন: সঠিক হলো প্রথম মতটি, আর অধিকাংশ আলেম সেটাই গ্রহণ করেছেন। তাঁর কাছে প্রথম মত মানে সেই ফেরেশতারা, যাঁরা রূহ টেনে বের করেন। তাবারী একই মতগুলো সনদসহ আনেন, কিন্তু মীমাংসা করেন অন্যভাবে। তাঁর মতে সঠিক কথা হলো, আল্লাহ নাযিআতি গারকার শপথ করেছেন, কিন্তু যা টেনে বের করে এমন কোনো একটিকে আলাদা করে বেছে নেননি। তাই গভীরে টান দেয় এমন সবকিছুই তাঁর শপথের ভেতরে পড়ে, তা ফেরেশতা হোক, মৃত্যু হোক, তারা হোক, ধনুক হোক বা অন্য কিছু।"
          },
          {
            "en": "These are two different methods. Ibn Kathir weighs the reports and sides with the majority; at-Tabari keeps the word as wide as Allah left it. Al-Qurtubi, between them, points to the thread that runs through every reading: the ighraq, the intensity in pulling, he says, holds in all the lines of interpretation. The disagreement is real and old, and this article keeps it as the commentators left it, choosing none of the readings over the others.",
            "bn": "এ দুটি আলাদা পদ্ধতি। ইবন কাসীর বর্ণনাগুলো মেপে দেখেন এবং অধিকাংশের পক্ষে থাকেন। তাবারী শব্দটিকে ততটাই প্রশস্ত রাখেন, যতটা আল্লাহ রেখেছেন। দুজনের মাঝখানে কুরতুবী এমন এক সুতা দেখান, যা সব ব্যাখ্যার ভেতর দিয়ে গেছে। তাঁর ভাষায়, ইগরাক, অর্থাৎ টানের তীব্রতা, সব ব্যাখ্যাতেই বহাল থাকে। মতভেদটা সত্যিকারের এবং পুরোনো। তাফসীরকারেরা যেভাবে রেখে গেছেন, এই লেখা সেভাবেই রাখছে। কোনো একটি ব্যাখ্যাকে অন্যগুলোর উপরে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bowstring Pulled to the Arrowhead",
          "bn": "তীরের ফলা পর্যন্ত ছিলা টানা"
        },
        "p": [
          {
            "en": "The second word, gharqa, gets its own explanation. Al-Baghawi says al-gharq is a noun set in the place of al-ighraq, so the sense is: by those who pull out, an ighraq, and the ighraq meant is going to the limit in drawing. At-Tabari gives the same picture: the meaning is ighraq, as the archer draws deep in the bow. Al-Qurtubi spells out the archer's ighraq: he reaches the farthest extent of the draw until it comes to the arrowhead. The Arabs say aghraqa fi al-qaws, he took the bow to its full draw.",
            "bn": "দ্বিতীয় শব্দ গারকা নিয়ে আলাদা ব্যাখ্যা আছে। বাগাভী বলেন, আল-গারক এমন এক বিশেষ্য, যা আল-ইগরাকের জায়গায় বসানো। তাহলে অর্থ দাঁড়ায়: শপথ তাদের, যারা টেনে বের করে পূর্ণ ইগরাকে। আর ইগরাক মানে টানার শেষ সীমা পর্যন্ত যাওয়া। তাবারীও একই ছবি দেন: অর্থ ইগরাক, যেমন তীরন্দাজ ধনুকে গভীর টান দেয়। কুরতুবী তীরন্দাজের ইগরাক খুলে বলেন। সে টানের শেষ সীমায় পৌঁছায়, ছিলা টেনে আনে তীরের ফলা পর্যন্ত। আরবরা বলে আগরাকা ফিল কাওস, অর্থাৎ সে ধনুক পুরোপুরি টেনেছে।"
          },
          {
            "en": "Al-Qurtubi widens the word further. Al-istighraq, from the same family, means taking in a thing completely, and the inner skin of an egg is called ghirqi'. His last line on the verse is that gharqa means going far in the pulling. Ma'arif al-Qur'an makes the same point in English: naz' means to draw vigorously, and gharqan is a corroborative used in the sense of ighraq, to exert oneself to the utmost in a thing, and it cites the idiom aghraqa an-nazi'u fi al-qaws, he drew the bow with great vigour.",
            "bn": "কুরতুবী শব্দটিকে আরও প্রশস্ত করেন। একই পরিবারের শব্দ আল-ইসতিগরাক মানে কোনো কিছুকে পুরোপুরি ধারণ করা। ডিমের ভেতরের পাতলা আবরণকে বলা হয় গিরকি'। আয়াত নিয়ে তাঁর শেষ কথা: গারকা মানে টানে বহু দূর যাওয়া। মাআরিফুল কুরআন ইংরেজিতে একই কথা বলে। নায মানে জোরে টানা। গারকান তাগিদসূচক শব্দ, ইগরাকের অর্থে ব্যবহৃত, যার মানে কোনো কাজে সর্বশক্তি ঢেলে দেওয়া। সেখানে প্রবাদটিও আছে: আগরাকান নাযিউ ফিল কাওস, সে প্রবল শক্তিতে ধনুক টানল।"
          },
          {
            "en": "The same letters also carry the sense of drowning, and several sources keep that picture in view. In Ibn Kathir's line from Ibn Abbas, a soul taken with violence sinks deep in its pulling. Muqatil, in al-Baghawi, says the soul comes out like a man drowning in water. Al-Qurtubi reports, with it is said, that the disbeliever sees himself at the moment of the pulling as though he were drowning. The archer's full draw and the drowning man are two images held by the one word.",
            "bn": "একই অক্ষরগুলোতে ডুবে যাওয়ার অর্থও আছে, আর কয়েকটি সূত্র সেই ছবিও সামনে রাখে। ইবন আব্বাস (রাঃ) থেকে ইবন কাসীরের বর্ণনায়, জোর করে নেওয়া রূহ টানের মধ্যে তলিয়ে যায়। বাগাভীতে মুকাতিল বলেন, রূহ বের হয় পানিতে ডুবন্ত মানুষের মতো। কুরতুবী 'বলা হয়' কথাটি দিয়ে বর্ণনা করেন, টানের মুহূর্তে কাফের নিজেকে দেখে যেন সে ডুবে যাচ্ছে। তীরন্দাজের পূর্ণ টান আর ডুবন্ত মানুষ, একই শব্দের ভেতরে দুটি ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports on the Taking",
          "bn": "রূহ কবজের বিবরণে যা আসে"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both carry a description from Ibn Mas'ud. In al-Qurtubi's wording, he meant the disbelievers' souls, which the angel of death pulls out of their bodies from beneath every hair, from beneath the nails and the roots of the feet, a pulling like a skewer drawn out of wet wool; he sinks it back, that is, returns it into their bodies, then pulls it out again, and this is his work with the disbelievers. Al-Qurtubi adds that Ibn Abbas said the same. Al-Baghawi gives it with the angel of death and his helpers.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন মাসউদ (রাঃ) থেকে একটি বিবরণ আনেন। কুরতুবীর ভাষায়, তিনি বুঝিয়েছেন কাফেরদের রূহ। মৃত্যুর ফেরেশতা তাদের দেহ থেকে সেই রূহ টেনে বের করেন প্রতিটি চুলের নিচ থেকে, নখের নিচ থেকে, পায়ের গোড়া থেকে। টানটা এমন, যেমন ভেজা পশম থেকে লোহার শিক টেনে বের করা হয়। তারপর রূহটা আবার দেহে ফিরিয়ে দেন, তারপর আবার টেনে বের করেন। কাফেরদের সঙ্গে এটাই তাঁর কাজ। কুরতুবী যোগ করেন, ইবন আব্বাস (রাঃ)-ও একই কথা বলেছেন। বাগাভী বিবরণটি আনেন মৃত্যুর ফেরেশতা ও তাঁর সহকারীদের কথা বলে।"
          },
          {
            "en": "Muqatil, in al-Baghawi, says the angel of death and his helpers pull out the disbelievers' souls as a skewer with many prongs is pulled from soaked wool. Sa'id ibn Jubayr, in at-Tabari, says: their souls were pulled out, then drowned, then cast into the Fire; al-Qurtubi's version of the same saying adds, then burned, before the casting. Ma'arif al-Qur'an adds that the pain meant here is spiritual. Those around a dying person may not sense it, and an infidel's soul often appears to slip out easily, yet that ease is only what onlookers perceive.",
            "bn": "বাগাভীতে মুকাতিল বলেন, মৃত্যুর ফেরেশতা ও তাঁর সহকারীরা কাফেরদের রূহ টেনে বের করেন, যেমন বহু কাঁটাওয়ালা শিক ভেজা পশম থেকে টেনে আনা হয়। তাবারীতে সাঈদ ইবন জুবাইর বলেন: তাদের রূহ টেনে বের করা হলো, তারপর ডুবিয়ে দেওয়া হলো, তারপর আগুনে নিক্ষেপ করা হলো। কুরতুবীর বর্ণনায় একই উক্তিতে নিক্ষেপের আগে আছে, তারপর পোড়ানো হলো। মাআরিফুল কুরআন যোগ করে, এখানকার কষ্টটা আত্মিক। মরণাপন্ন মানুষের আশপাশের লোকেরা তা টের নাও পেতে পারে। কাফেরের রূহ অনেক সময় বাইরে থেকে সহজে বেরিয়ে যেতে দেখা যায়, অথচ সেই সহজতা কেবল দর্শকের চোখে।"
          },
          {
            "en": "Ma'arif al-Qur'an then asks who can perceive that pain, and answers that we know of it only because Allah has informed us in this verse. That is also the limit of this section. None of the commentaries consulted for the verse attaches a hadith of the Prophet ﷺ to it; the descriptions above reach us as the words of Companions and later commentators, as the tafsirs report them. This article therefore quotes no narration on the angel of death or the taking of the soul, and adds no detail to the scene beyond what these sources give.",
            "bn": "মাআরিফুল কুরআন এরপর প্রশ্ন তোলে, সেই কষ্ট কে টের পাবে? জবাবও দেয়: আমরা তা জানি শুধু এজন্য যে আল্লাহ এই আয়াতে আমাদের জানিয়েছেন। এই অংশের সীমাও এখানেই। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে নবী ﷺ-এর কোনো হাদিস জোড়েনি। ওপরের বিবরণগুলো আমাদের কাছে এসেছে সাহাবি ও পরবর্তী তাফসীরকারদের কথা হিসেবে, তাফসীরগুলো যেভাবে বর্ণনা করেছে। তাই মৃত্যুর ফেরেশতা বা রূহ কবজ নিয়ে এই লেখা কোনো বর্ণনা উদ্ধৃত করছে না। এই সূত্রগুলো যা দিয়েছে, তার বাইরে দৃশ্যে কোনো খুঁটিনাটিও যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Oath Affirms",
          "bn": "শপথ যে কথা পাকা করে"
        },
        "p": [
          {
            "en": "An oath is sworn for something, and here that something is not spoken. Ma'arif al-Qur'an says the subject of the oath has been left out because the context supplies it, and the purport is to affirm that the Resurrection is certain. Al-Qurtubi says the same in one clause: He swore by these things that the Resurrection is true. Al-Muyassar writes the answer out: creation will surely be raised and brought to account, on the Day described in 79:6 and the verse after it. Ma'arif adds that the Resurrection starts with each person's death, which it calls a partial Day of Doom.",
            "bn": "শপথ করা হয় কোনো কথার জন্য, আর এখানে সেই কথাটা মুখে বলা হয়নি। মাআরিফুল কুরআন বলে, শপথের বিষয়বস্তু উহ্য রাখা হয়েছে, কারণ প্রসঙ্গ থেকেই তা বোঝা যায়। উদ্দেশ্য হলো কিয়ামত যে নিশ্চিত, তা পাকা করা। কুরতুবী এক বাক্যে একই কথা বলেন: আল্লাহ এসব জিনিসের শপথ করেছেন এ কথার উপর যে কিয়ামত সত্য। মুয়াসসার জবাবটা লিখে দেয়: সৃষ্টিকে অবশ্যই ওঠানো হবে, হিসাব নেওয়া হবে, সেই দিনে, যার বর্ণনা ৭৯:৬ আর তার পরের আয়াতে। মাআরিফুল কুরআন যোগ করে, কিয়ামত শুরু হয় প্রত্যেক মানুষের মৃত্যু দিয়ে। প্রত্যেকের মৃত্যু যেন তার নিজের ছোট কিয়ামত।"
          },
          {
            "en": "As-Sa'di leaves the question open between two possibilities. The thing sworn to may be the recompense and the raising, since the states of the Resurrection follow straight after. Or the thing sworn by and the thing sworn to may be the same: Allah swore about the angels themselves, because belief in them is among the six pillars of faith, and because their acts here include the recompense they carry out at death, before it and after it. Al-Muyassar adds a note of its own: a created being may not swear by anything other than its Creator, and whoever does so has committed shirk.",
            "bn": "সা'দী প্রশ্নটি দুটি সম্ভাবনার মধ্যে খোলা রাখেন। হতে পারে শপথের বিষয় প্রতিদান আর পুনরুত্থান, কারণ ঠিক পরেই কিয়ামতের অবস্থার বর্ণনা আসে। আবার হতে পারে, যার শপথ আর যে কথার শপথ, দুটো একই। অর্থাৎ আল্লাহ ফেরেশতাদের বিষয়েই শপথ করেছেন, কারণ তাঁদের প্রতি ঈমান ঈমানের ছয়টি রুকনের একটি। তা ছাড়া এখানে তাঁদের যে কাজের কথা, তার মধ্যে আছে সেই প্রতিদান, যা তাঁরা মৃত্যুর সময়, তার আগে ও পরে কার্যকর করেন। মুয়াসসার নিজের পক্ষ থেকে একটি কথা যোগ করে: সৃষ্টির জন্য স্রষ্টা ছাড়া অন্য কিছুর নামে শপথ করা জায়েয নয়, কেউ করলে সে শিরক করল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pull Turned Inward",
          "bn": "টানটা নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "Several commentators read this first oath as the taking of the disbelievers' souls. The verse speaks only of what it names, a drawing out at death that is known only by revelation, and it licenses nothing against any living person or community. It gives nobody the right to read another person's death, to decide from a hard or an easy end where a soul now stands, or to apply these reports to someone they dislike. Ma'arif al-Qur'an has already said that onlookers cannot see what the dying feel; the verse leaves that knowledge with Allah.",
            "bn": "কয়েকজন তাফসীরকার এই প্রথম শপথকে কাফেরদের রূহ কবজের কথা হিসেবে পড়েছেন। আয়াতটি শুধু সেটুকুই বলে, যা তার ভাষায় আছে: মৃত্যুর সময় রূহ টেনে বের করা, যা জানা যায় কেবল ওহি থেকে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কারও মৃত্যু দেখে তার অবস্থা বুঝে ফেলার অধিকার এ আয়াত কাউকে দেয় না। মৃত্যু কঠিন হলো না সহজ, তা দেখে কোনো রূহ এখন কোথায় আছে, সেই ফয়সালা করার অধিকারও দেয় না। অপছন্দের কারও গায়ে এসব বর্ণনা লাগানোর অধিকারও নয়। মাআরিফুল কুরআন আগেই বলেছে, মৃত্যুপথযাত্রী যা অনুভব করে, পাশের লোকেরা তা দেখতে পায় না। সেই জ্ঞান আয়াতটি আল্লাহর কাছেই রেখে দেয়।"
          },
          {
            "en": "What the verse does give the reader is a picture to turn inward. The surah opens on a pull taken to its full extent, whether the commentator saw an angel, death, a star or a bow. The four oaths that follow in 79:2 to 79:5 continue the series. For the reader, the first oath is a reminder that the leaving will come, and a question about what we are still holding too tightly.",
            "bn": "পাঠকের হাতে আয়াতটি তুলে দেয় একটা ছবি, যা নিজের দিকে ফিরিয়ে দেখার মতো। সূরা শুরু হয় এমন এক টান দিয়ে, যা শেষ সীমা পর্যন্ত যায়। তাফসীরকার তাতে ফেরেশতা দেখুন, মৃত্যু দেখুন, তারা দেখুন বা ধনুক। ৭৯:২ থেকে ৭৯:৫ আয়াতের চারটি শপথ এই ধারা এগিয়ে নেয়। পাঠককে প্রথম শপথটি মনে করিয়ে দেয়, বিদায় আসবেই। সেই সঙ্গে একটা প্রশ্নও রাখে: কোন জিনিস আমরা এখনো বড্ড শক্ত করে আঁকড়ে ধরে আছি?"
          }
        ]
      }
    ]
  },
  "79:2": {
    "sections": [
      {
        "h": {
          "en": "Rope Hidden in a Verb",
          "bn": "ক্রিয়ার ভেতরে দড়ির টান"
        },
        "p": [
          {
            "en": "Wa-n-nashitati nashta: and by those who loosen, with a gentle loosening. That is the sense several commentators put first. Like the oath before it, the verse is two words, the second from the same root as the first. How the five oaths run together, and what they affirm, is told in the article on 79:1. This one follows a single verb, nashata. In the usage the commentators quote it can mean to tie, to untie, to pull, or to move off briskly, and each answer about who is meant rests on one of those senses.",
            "bn": "ওয়ান নাশিতাতি নাশতা: শপথ তাদের, যারা আলতো করে বাঁধন খোলে। কয়েকজন তাফসীরকার এই অর্থটাই আগে রেখেছেন। আগের শপথের মতো এ আয়াতও মাত্র দুটি শব্দের, দ্বিতীয়টি এসেছে প্রথমটিরই ধাতু থেকে। পাঁচটি শপথ কীভাবে একসঙ্গে চলে আর কোন কথা পাকা করে, তা আছে ৭৯:১ আয়াতের লেখায়। এই লেখা চলবে একটিমাত্র ক্রিয়া ধরে: নাশাতা। তাফসীরকারেরা যে আরবি ব্যবহার তুলে ধরেন, তাতে এর মানে হতে পারে বাঁধা, খোলা, টানা, আবার চটপট বেরিয়ে পড়াও। এরা কারা, সেই প্রশ্নের একেকটি জবাব দাঁড়িয়ে আছে একেকটি অর্থের উপর।"
          },
          {
            "en": "Al-Farra', whose remark at-Tabari, al-Qurtubi and al-Baghawi all carry, noticed a difficulty. What he had heard from the Arabs for untying was a longer form, unshita, as in their saying, as though loosed from a tether. The shorter verb, the one in this verse, he knew as tying. In the wording at-Tabari and al-Qurtubi give, if you tie the rope on a camel's foreleg you have done nasht, and if you undo it you have done inshat. Heard strictly that way, a nashit is the one who ties the rope, not the one who frees it.",
            "bn": "ফাররা এখানে একটা খটকা ধরেছিলেন। তাঁর কথাটা তাবারী, কুরতুবী ও বাগাভী তিনজনই এনেছেন। আরবদের মুখে বাঁধন খোলার জন্য তিনি শুনেছেন একটু লম্বা রূপটি, উনশিতা। যেমন তারা বলে, যেন দড়ির বাঁধন থেকে ছাড়া পেল। আর আয়াতের ছোট রূপটি তিনি চিনতেন বাঁধা অর্থে। তাবারী ও কুরতুবীর ভাষ্যে, উটের সামনের পায়ে দড়ি বাঁধলে সেটা নাশত, আর দড়ি খুলে দিলে সেটা ইনশাত। কথাটা হুবহু ধরলে নাশিত সে-ই, যে দড়ি বাঁধে। যে খোলে, সে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Knot Made to Open",
          "bn": "খোলার জন্যই বাঁধা গেরো"
        },
        "p": [
          {
            "en": "Abu Zayd heard the pair much as al-Farra' did, but he names the knot. Nashattu al-habl, he says, means I tied the rope with an unshutah, and anshattuhu means I undid it. Al-Qurtubi explains the unshutah as a knot that comes undone easily when it is pulled, like the knot in a drawstring: in English, a slip knot. He connects its name with nasht in the sense of a quick pull. Tying, pulling and undoing therefore meet in one short length of cord, fastened in such a way that a tug will free it.",
            "bn": "আবু যায়দও জোড়াটা প্রায় একইভাবে শুনেছেন, তবে তিনি গেরোটার নাম বলে দেন। নাশাততুল হাবলা মানে দড়িতে উনশূতা দিয়ে গেরো দিলাম, আর আনশাততুহু মানে সেটা খুলে দিলাম। কুরতুবী বুঝিয়ে দেন, উনশূতা এমন গেরো, যা টান দিলে সহজেই খুলে যায়, যেমন পাজামার ফিতার গেরো। বাংলায় আমরা একে বলি ফসকা গেরো। নামটাকে তিনি মেলান নাশতের সঙ্গে, যার এক অর্থ চট করে টান দেওয়া। তাহলে বাঁধা, টানা আর খোলা, তিনটিই এসে মেলে এক টুকরো দড়িতে। গেরোটা দেওয়াই হয় এমনভাবে, যাতে টান পড়লে খোলে।"
          },
          {
            "en": "That leaves room for the reading of angels who untie. After al-Layth's examples al-Qurtubi relays that, as it is said, nashata is also used in the sense of anshata, two ways of speaking with one meaning. On that basis, he adds, the saying of Ibn Abbas (RA) that he placed first holds good. Al-Baghawi brings al-Khalil, who joins the senses in another way: nasht and inshat are both your drawing a thing towards yourself until it comes loose. On his account the pull is what opens the knot.",
            "bn": "এতে বাঁধন খোলা ফেরেশতাদের ব্যাখ্যার জন্যও জায়গা থাকে। লাইসের উদাহরণগুলোর পর কুরতুবী জানান, এমনও বলা হয় যে নাশাতা আর আনশাতা একই অর্থে চলে, দুই রকম বলার ধরন মাত্র। তিনি যোগ করেন, এই হিসাবে ইবন আব্বাস (রাঃ)-এর যে কথা তিনি সবার আগে এনেছেন, তা ঠিক দাঁড়ায়। বাগাভী আনেন খলীলের কথা, যিনি অর্থগুলোকে মেলান আরেকভাবে: নাশত আর ইনশাত দুটোই হলো কোনো জিনিস নিজের দিকে টানা, যতক্ষণ না তা খুলে আসে। তাঁর হিসাবে টানটাই গেরো খোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "As a Tether Is Loosed",
          "bn": "উটের পায়ের দড়ি খোলার মতো"
        },
        "p": [
          {
            "en": "That saying, in al-Qurtubi's wording, is that the angels loosen the believer's soul and take it, as the tether is loosed from a camel's foreleg when it is undone. At-Tabari gives the same explanation as the view of some, and the chain he brings for it from Ibn Abbas has him say only: the angels. Al-Baghawi dwells on the manner. They undo it with a gentle undoing, he writes, as a tether is undone gently from the camel. Al-Muyassar says that they take the believers' souls with briskness and gentleness.",
            "bn": "কুরতুবীর ভাষায় সেই কথাটি হলো: ফেরেশতারা মুমিনের রূহের বাঁধন খুলে তা গ্রহণ করেন, যেমন উটের সামনের পা থেকে দড়ি খুলে নেওয়া হয়। তাবারী একই ব্যাখ্যা আনেন একদল তাফসীরকারের মত হিসেবে। এর পক্ষে ইবন আব্বাস (রাঃ) থেকে যে সনদ তিনি দেন, তাতে তাঁর কথা শুধু এটুকু: ফেরেশতারা। বাগাভী জোর দেন ধরনটার উপর। তাঁরা খোলেন কোমলভাবে, উটের পা থেকে দড়ি যেমন আস্তে করে খোলা হয়। মুয়াসসার বলে, তাঁরা মুমিনদের রূহ কবজ করেন তৎপরতা আর কোমলতার সঙ্গে।"
          },
          {
            "en": "Ma'arif al-Qur'an chooses another picture for the same act: untying the knot of something that holds water or air, so that it may be released easily. It calls this a metaphor for drawing out the souls of the believers gently. Al-Baghawi also recalls a phrase from the hadith, as if loosed from a tether, and quotes no more than that. Very close words in Sahih al-Bukhari (2276) describe a man, bitten or stung, who got up cured, an event told in the article on 17:82; they are about relief, not about this verse.",
            "bn": "মাআরিফুল কুরআন একই কাজের জন্য আরেকটা ছবি বেছে নেয়: পানি বা বাতাস ভরা কোনো কিছুর মুখের গেরো খুলে দেওয়া, যাতে ভেতরের জিনিস সহজে বেরিয়ে আসে। সেখানে বলা হয়েছে, মুমিনের রূহ কোমলভাবে বের করে আনার এটা রূপক। বাগাভী হাদিসের একটা টুকরো কথাও মনে করিয়ে দেন, যেন বাঁধন থেকে ছাড়া পেল। এর বেশি তিনি উদ্ধৃত করেননি। সহীহ বুখারীতে (২২৭৬) খুব কাছাকাছি কথা আছে দংশনের শিকার এক মানুষের বেলায়, যে সেরে উঠে দাঁড়িয়েছিল। সেই ঘটনা ১৭:৮২ আয়াতের লেখায় বলা আছে। কথাটা স্বস্তি পাওয়ার, এ আয়াত নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soul Eager to Leave",
          "bn": "বেরোতে উৎসুক এক রূহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both carry a second saying from Ibn Abbas, and in it the ones named are not angels at all. They are the souls of the believers, which at the time of death are lively and eager to come out. The reason given is that Paradise is shown to the believer before he dies. Al-Baghawi puts it that the soul is eager because of the honour it sees. The loosening is no longer something done to the soul; the soul itself is ready to go. This article adds nothing to that scene.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে আরেকটি কথা কুরতুবী ও বাগাভী দুজনেই এনেছেন, আর তাতে ফেরেশতাদের কথাই নেই। এরা মুমিনদের রূহ, মৃত্যুর সময় যারা বেরিয়ে আসতে চনমনে, উৎসুক। কারণ হিসেবে বলা হয়েছে: মৃত্যুর আগে মুমিনকে জান্নাত দেখানো হয়। বাগাভীর ভাষায়, যে সম্মান সে দেখে, তার জন্যই এই ব্যাকুলতা। বাঁধন খোলা তখন আর রূহের উপর করা কোনো কাজ থাকে না, রূহ নিজেই যেতে তৈরি। দৃশ্যটা নিয়ে এই লেখা এর বেশি কিছু যোগ করছে না।"
          },
          {
            "en": "A further saying of Ibn Abbas, in al-Qurtubi, returns to the angels but not to the deathbed. They are called nashitat for their briskness, nashat: they go and come with Allah's command wherever it may be. So one Companion is reported with the loosing of a tether, with a soul glad to leave, and with messengers quick about their errand. Al-Qurtubi sets these down one after another, with the words from him also, and does not say that one of them cancels the rest.",
            "bn": "কুরতুবীতে ইবন আব্বাস (রাঃ)-এর আরও একটি কথা আবার ফেরেশতাদের কাছে ফেরে, তবে মৃত্যুশয্যার পাশে নয়। তাঁদের নাশিতাত বলা হয়েছে তাঁদের নাশাত, অর্থাৎ তৎপরতার জন্য। আল্লাহর হুকুম যেখানেই হোক, তা নিয়ে তাঁরা যান আর আসেন। তাহলে একই সাহাবীর নামে পাওয়া যায় উটের বাঁধন খোলার ছবি, যেতে উৎসুক এক রূহের ছবি, আবার হুকুম পালনে চটপটে দূতদের ছবিও। কুরতুবী 'তাঁর থেকে আরও বর্ণিত' বলে কথাগুলো পরপর রাখেন। একটি অন্যগুলোকে বাতিল করে, এমন কথা বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn Up Like a Bucket",
          "bn": "কুয়ার বালতির মতো টেনে তোলা"
        },
        "p": [
          {
            "en": "Others heard pulling in the verb, and heard it as hard. It is reported from Ali (RA), in al-Baghawi and al-Qurtubi, and in al-Qurtubi from Ibn Abbas too, that these are angels who draw out the souls of the disbelievers with distress and grief. The usage behind it is the well: nashattu ad-dalw, I drew up the bucket. As-Suddi, in at-Tabari, al-Qurtubi and al-Baghawi, spoke of the soul as it is drawn up from the feet, and he does not say whose soul.",
            "bn": "অন্যরা ক্রিয়াটিতে শুনেছেন টান, আর সে টান কঠিন। বাগাভী ও কুরতুবীতে আলী (রাঃ) থেকে, আর কুরতুবীতে ইবন আব্বাস (রাঃ) থেকেও বর্ণিত আছে: এরা সেই ফেরেশতা, যাঁরা কাফেরদের রূহ টেনে বের করেন যন্ত্রণা আর বিষাদের মধ্যে। এর পেছনের ব্যবহারটা কুয়ার: নাশাততুদ দালওয়া, বালতি টেনে তুললাম। তাবারী, কুরতুবী ও বাগাভীতে সুদ্দী বলেছেন রূহের কথা, যখন তাকে পায়ের দিক থেকে টেনে তোলা হয়। কার রূহ, তা তিনি বলেননি।"
          },
          {
            "en": "The same root knows an easy pull and a long one. Al-Qurtubi quotes al-Asma'i on wells: a bi'r anshat is a shallow one, whose bucket comes out in a single pull, while a bi'r nashut is one whose bucket does not come out until it has been pulled many times. Set side by side, the two wells suggest that the root alone does not settle how hard the drawing is. A reader has to notice which usage each commentator is leaning on.",
            "bn": "একই ধাতু সহজ টানও চেনে, লম্বা টানও চেনে। কুয়া নিয়ে কুরতুবী আসমাঈর কথা আনেন। বি'র আনশাত হলো অগভীর কুয়া, যার বালতি এক টানেই উঠে আসে। আর বি'র নাশূত হলো এমন কুয়া, যার বালতি বারবার না টানলে ওঠে না। দুটি কুয়া পাশাপাশি রাখলে মনে হয়, টানটা কত কঠিন, তা শুধু ধাতু দিয়ে ঠিক হয় না। কোন তাফসীরকার কোন ব্যবহারের উপর ভর করছেন, পাঠককে তাই সেটা খেয়াল রাখতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Souls Are Meant",
          "bn": "কাদের রূহের কথা"
        },
        "p": [
          {
            "en": "Here the commentators truly part. Al-Qurtubi closes his comment with two views that he leaves unnamed. On the first, 79:1 is for the disbelievers and 79:2 for the believers, because naz' is to pull with force and nasht is to pull with gentleness. On the second, both verses are about the disbelievers, and the two after them are about the believers as they part from this world. Al-Muyassar and Ma'arif al-Qur'an follow the first division, and al-Baghawi opens with it.",
            "bn": "আসল মতভেদটা এখানে। কুরতুবী আলোচনা শেষ করেন দুটি মত দিয়ে, কার মত তা না বলেই। প্রথম মতে ৭৯:১ কাফেরদের জন্য আর ৭৯:২ মুমিনদের জন্য, কারণ নায মানে জোরে টানা আর নাশত মানে কোমলভাবে টানা। দ্বিতীয় মতে দুটি আয়াতই কাফেরদের নিয়ে, আর দুনিয়া ছেড়ে যাওয়ার সময়ের মুমিনদের কথা আছে তার পরের দুই আয়াতে। মুয়াসসার ও মাআরিফুল কুরআন প্রথম ভাগটিই ধরেছে, বাগাভীও সেটি দিয়েই শুরু করেন।"
          },
          {
            "en": "As-Sa'di leaves two doors open in a single line. These are angels too, who draw the souls out with strength and briskness; or else the pulling of 79:1 is for the souls of the believers and the nasht of this verse for the souls of the disbelievers, the reverse of the first division above. He does not choose, and neither does this article. The difference shows how little the two words themselves say about whose soul is in view: the verse names no group.",
            "bn": "সা'দী এক বাক্যেই দুটি পথ খোলা রাখেন। এরাও ফেরেশতা, যাঁরা রূহগুলো টেনে নেন শক্তি আর তৎপরতা দিয়ে। অথবা ৭৯:১ আয়াতের টান মুমিনদের রূহের জন্য, আর এ আয়াতের নাশত কাফেরদের রূহের জন্য। উপরের প্রথম ভাগটির এটা ঠিক উল্টো। তিনি কোনো একটি বেছে নেননি, এই লেখাও নিচ্ছে না। মতভেদটা দেখিয়ে দেয়, কার রূহের কথা হচ্ছে সে বিষয়ে শব্দ দুটি নিজে কত কম বলে। আয়াতে কোনো দলের নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars, Lassos, Restless Worries",
          "bn": "তারা, ফাঁসদড়ি আর দুশ্চিন্তা"
        },
        "p": [
          {
            "en": "Some early voices named only death itself, and others looked elsewhere entirely. Mujahid said: death, which looses a person's soul. Qatada said: the stars, going from horizon to horizon, and al-Qurtubi adds al-Hasan and al-Akhfash. Ata and Ikrima said: lassos. Abu Ubayda, and Ata in another report, said: wild animals as they pass from land to land. Al-Baghawi supplies the usage behind several of these: the Arabs say nashata of someone who leaves a town in haste for another.",
            "bn": "প্রথম যুগের কেউ কেউ শুধু মৃত্যুর নাম করেছেন, কেউ তাকিয়েছেন একেবারে অন্য দিকে। মুজাহিদ বলেছেন: মৃত্যু, যা মানুষের রূহের বাঁধন খোলে। কাতাদা বলেছেন: তারা, যেগুলো এক দিগন্ত থেকে আরেক দিগন্তে যায়। কুরতুবী এ দলে হাসান ও আখফাশের নামও যোগ করেন। আতা ও ইকরিমা বলেছেন: জন্তু ধরার ফাঁসদড়ি। আবু উবাইদা, আর আরেক বর্ণনায় আতাও, বলেছেন: বুনো জন্তু, যখন তারা এক এলাকা থেকে আরেক এলাকায় যায়। এর কয়েকটির পেছনের ব্যবহারটা বাগাভী দেখিয়ে দেন: কেউ তাড়াহুড়া করে এক শহর থেকে আরেক শহরে রওনা দিলে আরবরা বলে নাশাতা।"
          },
          {
            "en": "At-Tabari gathers them under a broader definition: an-nashitat are those that go from place to place. Allah swore by all of them, he says, and singled out none, so angels, death, stars, lassos and wild cattle are all included, unless a proof that must be accepted shows that some are meant and not others. He even brings in worries, which drive a person about, and quotes Himyan ibn Quhafah: 'My worries have come to drive me here and there, now to Sham, now to Wasit' (our translation).",
            "bn": "তাবারী সবগুলোকে জড়ো করেন আরও চওড়া এক সংজ্ঞার নিচে: নাশিতাত মানে যা এক জায়গা থেকে আরেক জায়গায় যায়। তাঁর কথায়, আল্লাহ এদের সবারই শপথ করেছেন, কাউকে আলাদা করে বেছে নেননি। তাই ফেরেশতা, মৃত্যু, তারা, ফাঁসদড়ি, বুনো গরু সবই এর ভেতরে। ব্যতিক্রম হবে কেবল তখন, যখন মেনে নিতেই হবে এমন কোনো প্রমাণ দেখাবে যে এদের কিছু উদ্দেশ্য, কিছু নয়। তিনি দুশ্চিন্তার কথাও আনেন, যা মানুষকে ছুটিয়ে বেড়ায়। উদ্ধৃত করেন হিমইয়ান ইবন কুহাফার কবিতা: 'আমার দুশ্চিন্তাগুলো আমাকে এদিক-ওদিক ছুটিয়ে মারছে, কখনো শামে, কখনো ওয়াসিতে' (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Room Cannot See",
          "bn": "ঘরের মানুষ যা দেখে না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an adds a remark that many families will need. The smoothness in this verse, it says, is of the spirit and not of the physical experience. Sometimes the death of a righteous believer is delayed, and this should not be suspected to mean that he is suffering, although to the eye it may seem so. What comes before the believer's soul at that time, in its account, is reward, blessing and welcome news. Its remark on the opposite case, the end that only looks easy, is in the article on 79:1.",
            "bn": "মাআরিফুল কুরআন এখানে এমন একটি কথা যোগ করে, যা অনেক পরিবারের দরকার হবে। এ আয়াতের সহজতা রূহের, দেহের উপর দিয়ে যা যায় তার নয়। কখনো কখনো নেককার মুমিনের মৃত্যু হতে দেরি হয়। চোখে তেমন মনে হলেও তা থেকে সন্দেহ করা ঠিক নয় যে তিনি কষ্ট পাচ্ছেন। সেখানকার বর্ণনায়, সে সময় মুমিনের রূহের সামনে আসে প্রতিদান, নেয়ামত আর সুসংবাদ। উল্টো দিকের কথাটা, অর্থাৎ যে মৃত্যু শুধু দেখতে সহজ, আছে ৭৯:১ আয়াতের লেখায়।"
          },
          {
            "en": "What follows is this article's own reflection, not a commentator's. Anyone who has sat through a long night beside a parent knows how heavy the slowness can feel. On this reading, what was seen from the bedside was the body's part, and the verse speaks of a part that could not be seen. The length of those hours is not evidence against the person who was loved, and nobody needs to carry it as if it were. How it went with any particular soul is still something we are not told. We can ask mercy for them and leave the rest with Allah.",
            "bn": "এর পরের কথাগুলো এ লেখার নিজস্ব ভাবনা, কোনো তাফসীরকারের নয়। মা বা বাবার শয্যার পাশে যিনি লম্বা রাত জেগেছেন, তিনি জানেন সেই ধীরতা বুকে কত ভারী হয়ে চাপে। এই ব্যাখ্যা ধরলে, পাশে বসে যা দেখা গেছে তা দেহের দিকটা। আয়াত বলছে আরেক দিকের কথা, যা চোখে দেখা যায়নি। ওই সময়টা কত লম্বা ছিল, তা প্রিয় মানুষটির বিপক্ষে কোনো প্রমাণ নয়। প্রমাণ ভেবে সেই বোঝা বয়ে বেড়ানোরও দরকার নেই। তবে নির্দিষ্ট কোনো রূহের সঙ্গে কী হয়েছে, তা আমাদের জানানো হয়নি। আমরা তাঁর জন্য রহমত চাইতে পারি, আর বাকিটা আল্লাহর হাতে ছেড়ে দিতে পারি।"
          },
          {
            "en": "So the verse describes only what its words describe, a loosing or a drawing out that belongs to the unseen, and it licenses nothing against any living person or community. Nobody may read another's end from how he died, whether the death was slow or sudden, quiet or troubled, and nobody may pin any of these readings on a person they dislike. None of the commentaries read here attaches to the verse a hadith of the Prophet ﷺ about the taking of souls, and so none is quoted.",
            "bn": "আয়াত তাই শুধু সেটুকুই বর্ণনা করে, যা তার শব্দে আছে: বাঁধন খোলা বা টেনে নেওয়া, যা গায়েবের বিষয়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কে কীভাবে মারা গেলেন তা দেখে তাঁর পরিণতি পড়ে ফেলার অধিকার কারও নেই, মৃত্যুটা ধীরে হোক বা হঠাৎ, শান্ত হোক বা অস্থির। অপছন্দের কারও গায়ে এসব ব্যাখ্যার কোনোটি লাগিয়ে দেওয়ার অধিকারও নেই। এখানে পড়া তাফসীরগুলোর কোনোটিই রূহ কবজ নিয়ে নবী ﷺ-এর কোনো হাদিস এ আয়াতের সঙ্গে জোড়েনি। তাই কোনো হাদিস উদ্ধৃতও হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Firmly Tied, Ready to Open",
          "bn": "শক্ত বাঁধন, খুলতেও তৈরি"
        },
        "p": [
          {
            "en": "The slip knot is worth keeping in mind after the grammar is forgotten. It holds all day, and it opens when the right end is pulled, because it was tied that way from the start. A life can be tied like that: love for those close to us, honest work, a home cared for, all held well, and none of it knotted so tightly that leaving would have to tear it. This closing section is the article's own reflection, not a commentator's reading of the verse.",
            "bn": "শব্দের আলোচনা ভুলে গেলেও ফসকা গেরোর ছবিটা মনে রাখার মতো। সারা দিন সে ধরে রাখে, আবার ঠিক মাথাটায় টান পড়লে খুলে যায়। কারণ শুরু থেকেই সেভাবে বাঁধা। জীবনও এভাবে বাঁধা যায়। আপনজনের জন্য ভালোবাসা, সৎ রোজগার, যত্নে গড়া ঘর, সবই ভালো করে ধরা থাকবে। কিন্তু কোনোটির গেরো এত আঁটসাঁট হবে না যে যাওয়ার সময় ছিঁড়তে হয়। এই শেষ অংশটা এ লেখার নিজস্ব ভাবনা, আয়াতের কোনো তাফসীর নয়।"
          },
          {
            "en": "It is also work for ordinary days rather than for the last one. A debt written down and paid, a trust returned, a quarrel ended, a pardon asked for: each of these loosens something now, by our own hand. The oaths go on from here, to those that swim in 79:3 and, at the end of the series, to those who arrange a matter in 79:5. The reader can stay a little longer with this one and ask which knot to begin with.",
            "bn": "এ কাজ শেষ দিনের জন্য তুলে রাখার নয়, রোজকার দিনের। দেনা লিখে রেখে শোধ করা, কারও আমানত ফিরিয়ে দেওয়া, একটা ঝগড়া মেটানো, কারও কাছে মাফ চাওয়া। এর প্রতিটিতে নিজের হাতেই একটা করে গেরো আলগা হয়, আজই। শপথগুলো এখান থেকে এগিয়ে যায়। ৭৯:৩ আয়াতে আসে সাঁতারুরা, আর ধারাটির শেষে ৭৯:৫ আয়াতে আসে যারা কাজের ব্যবস্থা করে। পাঠক চাইলে এই শপথটির কাছে আরেকটু থেকে যেতে পারেন, আর নিজেকে জিজ্ঞেস করতে পারেন: কোন গেরোটা দিয়ে শুরু করব?"
          }
        ]
      }
    ]
  },
  "79:3": {
    "sections": [
      {
        "h": {
          "en": "A Third Oath, a New Verb",
          "bn": "তৃতীয় শপথ, নতুন ক্রিয়া"
        },
        "p": [
          {
            "en": "Wa-s-sabihati sabha: and by those that swim, swimming. Like the two oaths before it, the verse is two Arabic words: a plural participle, as-sabihat, followed by a verbal noun from the same root, sabha. At-Tabari restates it in plain words, using a feminine plural: and by those that swim a swimming. Then he states the problem this article follows: the people of interpretation differed over which swimmers Allah, exalted be His praise, swore by.",
            "bn": "ওয়াস-সাবিহাতি সাবহা: শপথ তাদের, যারা সাঁতার কাটে, সাঁতরে চলে। আগের দুটি শপথের মতো এ আয়াতও আরবিতে দুই শব্দের। প্রথমটি বহুবচনের কর্তাবাচক শব্দ, আস-সাবিহাত। তার পরে আসে একই ধাতু থেকে আসা ক্রিয়াবাচক বিশেষ্য, সাবহা। তাবারী আয়াতটি সহজ কথায় আবার বলেন, স্ত্রীলিঙ্গ বহুবচন ব্যবহার করে: আর শপথ তাদের, যারা সাঁতার কাটে। এরপর তিনি সেই প্রশ্নটি তোলেন, যা এ প্রবন্ধের বিষয়: আল্লাহ কোন সাঁতারুদের শপথ করেছেন, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে।"
          },
          {
            "en": "The series itself, five oaths running from 79:1 to 79:5, and the readings of its first word are set out in the article on 79:1 and are not repeated here. What this verse adds is a verb of movement. Pulling out and loosening describe something done to a thing; sabh describes how a thing travels. So the commentators ask two questions of it: who or what is swimming, and what the word is meant to stress, speed or gentleness.",
            "bn": "৭৯:১ থেকে ৭৯:৫ পর্যন্ত পাঁচটি শপথের এই ধারা, আর তার প্রথম শব্দের নানা ব্যাখ্যা ৭৯:১-এর প্রবন্ধে আলোচিত হয়েছে, এখানে তার পুনরাবৃত্তি নেই। এ আয়াত নতুন যা আনে, তা চলার একটি ক্রিয়া। টেনে বের করা আর খুলে নেওয়া, দুটোই কোনো কিছুর উপর করা কাজের কথা। সাবহ বলে, কোনো কিছু কীভাবে চলে। তাই তাফসীরকারেরা শব্দটির কাছে দুটি প্রশ্ন রাখেন: সাঁতার কাটছে কে বা কী, আর শব্দটি কিসের উপর জোর দিচ্ছে, গতির উপর, নাকি কোমলতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fast Horse Called a Swimmer",
          "bn": "দ্রুত ঘোড়ার নাম সাঁতারু"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an starts from the dictionary. The word sabh, it says, literally means to swim or to float, and here it signifies to glide along swiftly, as in the sea where there is no mountain barrier. It adds the picture of a swimmer who swims fast and goes far, or a boatman who moves straight towards his final destination. The stress falls on speed that meets nothing in its way.",
            "bn": "মাআরিফুল কুরআন শুরু করে শব্দের আভিধানিক অর্থ থেকে। তার ভাষায়, সাবহ শব্দের আসল অর্থ সাঁতার কাটা বা ভেসে থাকা। এখানে এর মানে দ্রুত বয়ে চলা, যেমন সাগরে চলা যায়, যেখানে পথে কোনো পাহাড়ের বাধা নেই। সঙ্গে সে আরও দুটি ছবি দেয়: এমন সাঁতারু, যে জোরে সাঁতরায় আর অনেক দূর যায়, কিংবা এমন মাঝি, যে সোজা নিজের শেষ গন্তব্যের দিকে নৌকা চালায়। জোরটা তাই এমন গতির উপর, যার সামনে কোনো বাধা নেই।"
          },
          {
            "en": "Mujahid and Abu Salih, as al-Qurtubi and al-Baghawi report them, give the same stress an Arabic image. As-sabihat are the angels who come down from the sky in haste to carry out Allah's command, as a fine, fleet horse is called sabih, a swimmer, when it runs fast. The likeness is taken from ordinary speech, in which a horse running fast was said to swim.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় মুজাহিদ আর আবু সালিহ একই জোরকে একটি আরবি উপমায় ধরেন। আস-সাবিহাত হলেন সেই ফেরেশতারা, যাঁরা আল্লাহর হুকুম পালন করতে তাড়াতাড়ি আকাশ থেকে নেমে আসেন। ঠিক যেমন ভালো জাতের দ্রুতগামী ঘোড়া জোরে ছুটলে তাকে বলা হয় সাবিহ, অর্থাৎ সাঁতারু। উপমাটা এসেছে রোজকার ভাষা থেকে। সেখানে জোরে ছোটা ঘোড়াকে বলা হতো, সে সাঁতার কাটছে।"
          },
          {
            "en": "At-Tabari reaches the same image by reasoning rather than report. After giving Mujahid's line through Ibn Humayd, in which as-sabihat are the angels, he writes: if what we have mentioned from Ibn Humayd is sound, then Mujahid held that the angels' coming down from the sky is a swimming, as it is said of a fine horse that it is a swimmer when it passes at speed. Report and reasoning, two routes, arrive at the same picture.",
            "bn": "তাবারী একই ছবিতে পৌঁছান বর্ণনা দিয়ে নয়, যুক্তি দিয়ে। ইবন হুমাইদের সূত্রে মুজাহিদের যে উক্তিতে আস-সাবিহাত মানে ফেরেশতা, সেটি উল্লেখ করার পর তিনি লেখেন: ইবন হুমাইদ থেকে আমরা যা বলেছি তা যদি ঠিক হয়, তবে মুজাহিদের মত ছিল, আকাশ থেকে ফেরেশতাদের নেমে আসাটাই সাঁতার। যেমন ভালো ঘোড়া দ্রুত পার হয়ে গেলে বলা হয়, সে তো সাঁতারু। বর্ণনা আর যুক্তি, দুটি পথ, পৌঁছায় একই ছবিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Down at a Command, Up Again",
          "bn": "হুকুমে নামা, আবার ওঠা"
        },
        "p": [
          {
            "en": "The reading most of the sources put first is the angels. Ibn Kathir opens with Ibn Mas'ud: they are the angels, and he adds that the like is reported from Ali, Mujahid, Sa'id ibn Jubayr and Abu Salih. Ma'arif al-Qur'an calls the verse the third quality of the angels. Al-Muyassar, which reads all five oaths of the passage as angels, makes these the angels who swim, and it says how they swim.",
            "bn": "বেশির ভাগ উৎস প্রথমে যে ব্যাখ্যা আনে, তা হলো ফেরেশতা। ইবন কাসীর শুরু করেন ইবন মাসঊদ (রাঃ)-এর কথা দিয়ে: তাঁরা ফেরেশতা। তিনি যোগ করেন, আলী (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর ও আবু সালিহ থেকেও এমনই বর্ণিত আছে। মাআরিফুল কুরআন আয়াতটিকে বলে ফেরেশতাদের তৃতীয় গুণ। মুয়াসসার এ অংশের পাঁচটি শপথকেই ফেরেশতাদের বলে পড়ে। তার মতে এরা সাঁতার কাটা ফেরেশতা, আর কীভাবে সাঁতার কাটেন, তাও সে বলে দেয়।"
          },
          {
            "en": "Here the swimming runs in two directions. Al-Qurtubi reports a second saying of Mujahid: the angels swim in their coming down and their going up. Al-Muyassar has the same: angels who swim in their descent from the sky and their ascent to it. As-Sa'di glosses as-sabihat in a single line as those that go to and fro in the air, rising and descending. On this reading the swimming is the passage between heaven and earth itself.",
            "bn": "এখানে সাঁতার চলে দুই দিকে। কুরতুবী মুজাহিদের আরেকটি উক্তি আনেন: ফেরেশতারা সাঁতার কাটেন নামার সময়ও, ওঠার সময়ও। মুয়াসসারেও একই কথা: যে ফেরেশতারা আকাশ থেকে নামতে আর আকাশে উঠতে সাঁতার কাটেন। সাদী এক লাইনে আস-সাবিহাতের অর্থ দেন: যারা বাতাসে আসা-যাওয়া করে, কখনো ওঠে, কখনো নামে। এ ব্যাখ্যায় আসমান আর জমিনের মাঝের যাতায়াতটাই সাঁতার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Swimmer Careful With Its Load",
          "bn": "বোঝা নিয়ে সাবধানী সাঁতারু"
        },
        "p": [
          {
            "en": "A third line of the angels reading turns the swimming towards souls, and with it the stress moves from speed to gentleness. Al-Qurtubi reports al-Kalbi: they are the angels who take the believers' souls, like one who swims in water, sometimes plunging and sometimes rising. They draw the souls out gently and with ease, and then leave them until they are at rest.",
            "bn": "ফেরেশতা-ব্যাখ্যার তৃতীয় একটি ধারা সাঁতারকে রূহের দিকে ঘুরিয়ে দেয়, আর তাতে জোর সরে যায় গতি থেকে কোমলতায়। কুরতুবী কালবীর কথা আনেন: এরা সেই ফেরেশতা, যাঁরা মুমিনদের রূহ কবজ করেন। ঠিক যেমন কেউ পানিতে সাঁতার কাটে, কখনো ডুব দেয়, কখনো ভেসে ওঠে। তাঁরা রূহগুলো আলতো করে, সহজে বের করে আনেন, তারপর ছেড়ে দেন, যতক্ষণ না সেগুলো শান্ত হয়।"
          },
          {
            "en": "Al-Baghawi puts the same reading first, without naming anyone for it: the angels who take the believers' souls, drawing them out gently and then leaving them to rest, like one who swims with something in the water and is gentle with it. Al-Qurtubi also reports from Ali: they are the angels who swim with the believers' souls. Ma'arif al-Qur'an speaks of the angels of death, who extract human souls and take them quickly towards the sky.",
            "bn": "বাগাভী এ ব্যাখ্যাটিকেই প্রথমে রাখেন, কারও নাম না নিয়ে: এরা সেই ফেরেশতা, যাঁরা মুমিনদের রূহ কবজ করেন। আলতো করে বের করে আনেন, তারপর বিশ্রাম নিতে ছেড়ে দেন। যেমন একজন সাঁতারু কোনো জিনিস নিয়ে পানিতে সাঁতরায়, আর সেটার সঙ্গে নরম আচরণ করে। কুরতুবী আলী (রাঃ) থেকেও বর্ণনা করেন: এরা সেই ফেরেশতা, যাঁরা মুমিনদের রূহ নিয়ে সাঁতার কাটেন। মাআরিফুল কুরআন বলে মৃত্যুর ফেরেশতাদের কথা, যাঁরা মানুষের রূহ বের করে দ্রুত আকাশের দিকে নিয়ে যান।"
          },
          {
            "en": "So one verb carries two stresses in the sources. For Mujahid and Abu Salih, and for Ma'arif al-Qur'an, the point is speed. For al-Kalbi and al-Baghawi it is care, a swimmer who is gentle with what he carries. Al-Muyassar sets the gentle taking on the verse before instead: its angels of 79:2 take the believers' souls with briskness and gentleness, and its swimmers in 79:3 are the angels coming and going.",
            "bn": "এভাবে উৎসগুলোতে একটি ক্রিয়ায় দুই রকম জোর পড়ে। মুজাহিদ, আবু সালিহ আর মাআরিফুল কুরআনের কাছে মূল কথা গতি। কালবী ও বাগাভীর কাছে মূল কথা যত্ন, এমন সাঁতারু, যে যা বয়ে নেয় তার সঙ্গে নরম আচরণ করে। মুয়াসসার আবার কোমলভাবে রূহ নেওয়ার কথাটা রাখে আগের আয়াতে। তার ব্যাখ্যায় ৭৯:২-এর ফেরেশতারা মুমিনদের রূহ নেন চটপটে অথচ নরমভাবে, আর ৭৯:৩-এর সাঁতারুরা হলেন আসা-যাওয়া করা ফেরেশতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, or the Departing Soul",
          "bn": "মৃত্যু, নাকি বিদায়ী রূহ"
        },
        "p": [
          {
            "en": "At-Tabari's first reading leaves the angels altogether: it is death, swimming in the soul of the son of Adam. He gives it from Mujahid through Abu Kurayb, from Waki', from Sufyan, from Ibn Abi Najih, and adds: this is how I found it in my book. Then he gives Mujahid's line again through Ibn Humayd, from Mihran, from Sufyan, from Ibn Abi Najih, and this time the word is the angels. Of that too he says he found it so in his book.",
            "bn": "তাবারীর প্রথম ব্যাখ্যা ফেরেশতাদের পুরোপুরি ছেড়ে যায়: এ হলো মৃত্যু, যা আদম সন্তানের প্রাণের ভেতর সাঁতার কাটে। তিনি এটি মুজাহিদ থেকে আনেন আবু কুরাইব, ওয়াকী, সুফইয়ান ও ইবন আবী নাজীহের সূত্রে, আর যোগ করেন: আমার খাতায় আমি এভাবেই পেয়েছি। তারপর ইবন হুমাইদ, মিহরান, সুফইয়ান ও ইবন আবী নাজীহের সূত্রে মুজাহিদের কথাটা আবার আনেন, আর এবার শব্দটা হলো ফেরেশতা। এটির বেলায়ও তিনি বলেন, খাতায় এভাবেই পেয়েছেন।"
          },
          {
            "en": "He does not choose between his two copies; he only reasons from the second, as seen above. Ibn Kathir and al-Qurtubi both carry the death reading from Mujahid as a separate saying beside his angels reading, al-Qurtubi in the words: death, swimming in the souls of the children of Adam. Mujahid is therefore reported with both readings, and this article leaves the matter where the sources leave it.",
            "bn": "নিজের দুটি কপির মধ্যে তিনি কোনোটিকে বেছে নেন না। ওপরে যেমন দেখা গেছে, তিনি শুধু দ্বিতীয়টি থেকে যুক্তি টানেন। ইবন কাসীর ও কুরতুবী দুজনেই মুজাহিদের ফেরেশতা-ব্যাখ্যার পাশাপাশি আলাদা উক্তি হিসেবে তাঁর মৃত্যু-ব্যাখ্যাও আনেন। কুরতুবীর ভাষায়: মৃত্যু, যা আদম সন্তানদের প্রাণের ভেতর সাঁতার কাটে। তাই মুজাহিদ থেকে দুটি ব্যাখ্যাই বর্ণিত, আর উৎসগুলো বিষয়টি যেখানে রেখেছে, এ প্রবন্ধও সেখানেই রাখছে।"
          },
          {
            "en": "Al-Qurtubi ends his list of named readings with one from Ibn Abbas in which the swimmers are not angels at all but the souls themselves: as-sabihat are the souls of the believers, swimming in longing for the meeting with Allah and His mercy when they leave the body. He gives no chain for it. Here the motion belongs to the one departing, and what drives it is longing rather than a command.",
            "bn": "নাম উল্লেখ করা ব্যাখ্যাগুলোর তালিকা কুরতুবী শেষ করেন ইবন আব্বাস (রাঃ)-এর একটি কথা দিয়ে। সেখানে সাঁতারুরা ফেরেশতা নন, বরং রূহগুলো নিজেই: আস-সাবিহাত হলো মুমিনদের রূহ, যা দেহ থেকে বেরোনোর সময় আল্লাহর সাক্ষাৎ আর তাঁর রহমতের টানে ব্যাকুল হয়ে সাঁতার কাটে। এর কোনো সনদ তিনি দেননি। এখানে চলাটা যে বিদায় নিচ্ছে তার নিজের, আর তাকে চালাচ্ছে কোনো হুকুম নয়, ব্যাকুলতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars, Ships and Raiding Horses",
          "bn": "তারকা, জাহাজ আর যুদ্ধের ঘোড়া"
        },
        "p": [
          {
            "en": "Others took the word out of the unseen and into the visible world. Qatada said: the stars. At-Tabari gives it through two chains, from Sa'id and from Ma'mar, and frames it as the stars swimming in their orbit; Ibn Kathir has the same from Qatada. Al-Qurtubi names Qatada and al-Hasan together and adds the sun and the moon, and al-Baghawi has Qatada with the stars, the sun and the moon. Both cite 21:33: kullun fi falakin yasbahun, each swimming in an orbit.",
            "bn": "অন্যরা শব্দটিকে অদৃশ্য জগৎ থেকে এনে দৃশ্যমান জগতে রেখেছেন। কাতাদা বলেছেন: তারকারাজি। তাবারী এটি আনেন দুটি সূত্রে, সাঈদ ও মা'মারের মাধ্যমে, আর ব্যাখ্যা করেন: তারকা, যা নিজ কক্ষপথে সাঁতার কাটে। ইবন কাসীরও কাতাদা থেকে একই কথা আনেন। কুরতুবী কাতাদা ও হাসানের নাম একসঙ্গে নেন এবং সূর্য ও চাঁদকেও যোগ করেন। বাগাভীতে কাতাদার কথায় আছে তারকা, সূর্য আর চাঁদ। দুজনেই ২১:৩৩ উদ্ধৃত করেন: কুল্লুন ফী ফালাকিন ইয়াসবাহূন, প্রত্যেকে নিজ কক্ষপথে সাঁতার কাটে।"
          },
          {
            "en": "Ata said: the ships. At-Tabari gives it through Waki', from Wasil ibn as-Sa'ib, from Ata, and Ibn Kathir names him in full as Ata ibn Abi Rabah. Al-Qurtubi spells out the image, ships swimming in the water, and al-Baghawi records the same saying. Here the word keeps its plainest sense, since a ship moves through water much as a swimmer does, and the oath would be by something every listener had seen.",
            "bn": "আতা বলেছেন: জাহাজ। তাবারী এটি আনেন ওয়াকী থেকে, তিনি ওয়াসিল ইবনুস সাইব থেকে, তিনি আতা থেকে। ইবন কাসীর তাঁর পুরো নাম দেন, আতা ইবন আবী রাবাহ। কুরতুবী ছবিটা খুলে বলেন: জাহাজ, যা পানিতে সাঁতার কাটে। বাগাভীও একই উক্তি এনেছেন। এখানে শব্দটি তার সবচেয়ে সরল অর্থেই থাকে, কারণ জাহাজ পানির ভেতর দিয়ে অনেকটা সাঁতারুর মতোই চলে। তাহলে শপথটা হতো এমন জিনিসের, যা প্রত্যেক শ্রোতা নিজের চোখে দেখেছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi each add, under it is said, a reading with no name attached: the horses of raiders. Al-Qurtubi supports it from poetry. 'Antara speaks of horses that know when they swim in the pools of death, and Imru' al-Qays calls running horses as-sabihat, raising dust on hard, trampled ground even when tired. The lines show the same usage at-Tabari relied on: in Arabic, a horse at speed is a swimmer.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই 'বলা হয়' কথাটি দিয়ে নামহীন একটি ব্যাখ্যা যোগ করেন: যুদ্ধযাত্রীদের ঘোড়া। কুরতুবী এর পক্ষে কবিতা আনেন। আনতারা এমন ঘোড়ার কথা বলেন, যারা মৃত্যুর জলাশয়ে সাঁতার কাটার সময় সব বোঝে। আর ইমরুল কায়স ছুটন্ত ঘোড়াদের বলেন আস-সাবিহাত, যারা ক্লান্ত অবস্থাতেও শক্ত, পায়ে মাড়ানো মাটিতে ধুলো ওড়ায়। পঙক্তিগুলো দেখায়, তাবারী যে ব্যবহারের উপর ভর করেছেন, তা আরবিতে প্রচলিত ছিল: দ্রুত ছোটা ঘোড়া মানে সাঁতারু।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Swimmer, None Singled Out",
          "bn": "সব সাঁতারু, কেউ বাদ নয়"
        },
        "p": [
          {
            "en": "At-Tabari closes with his ruling. The correct thing to say, in his view, is that Allah swore by as-sabihat sabha of His creation and did not single out some of them rather than others, so the oath takes in every swimmer, for the reason he gave on an-nazi'at. That method, keeping the word as wide as Allah left it, is weighed in the article on 79:1. Ibn Kathir, on this verse, lists the readings and states no preference.",
            "bn": "তাবারী শেষ করেন নিজের সিদ্ধান্ত দিয়ে। তাঁর মতে সঠিক কথা হলো, আল্লাহ তাঁর সৃষ্টির মধ্যে আস-সাবিহাত সাবহার শপথ করেছেন, আর তাদের কাউকে বাদ দিয়ে কাউকে আলাদা করেননি। তাই শপথটি প্রত্যেক সাঁতারুকে ধরে, ঠিক যে কারণে তিনি আন-নাযিআতের বেলায় একই কথা বলেছিলেন। আল্লাহ শব্দটিকে যতটা প্রশস্ত রেখেছেন ততটাই রাখার এই পদ্ধতি নিয়ে আলোচনা আছে ৭৯:১-এর প্রবন্ধে। ইবন কাসীর এ আয়াতে ব্যাখ্যাগুলো তুলে ধরেন, কোনোটিকে প্রাধান্য দেন না।"
          },
          {
            "en": "Al-Muyassar, which reads all the oaths of the passage as angels, adds a caution in its note on them: a created being may not swear by anything other than its Creator. The oath in this verse is Allah's own, sworn by what He made. What it is sworn for is left unspoken, and al-Muyassar's answer, that creation will be raised and brought to account, is discussed with the first oath in the article on 79:1.",
            "bn": "মুয়াসসার এ অংশের সব শপথকেই ফেরেশতাদের বলে পড়ে, আর সেই আলোচনায় একটি সতর্কতা যোগ করে: কোনো সৃষ্টির জন্য তার স্রষ্টা ছাড়া অন্য কিছুর নামে শপথ করা জায়েজ নয়। এ আয়াতের শপথ আল্লাহর নিজের, তাঁরই সৃষ্টির নামে। কিসের জন্য শপথ, তা মুখে বলা হয়নি। মুয়াসসারের জবাব, সৃষ্টিকে অবশ্যই ওঠানো হবে আর হিসাব নেওয়া হবে, প্রথম শপথের সঙ্গে ৭৯:১-এর প্রবন্ধে আলোচিত হয়েছে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and this article quotes none. Everything above reaches us as the words of Companions, their students and later commentators, in the form the tafsirs report them. The descriptions of how souls are taken belong to the unseen, and they are given here as reports, each with the name of whoever said it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে যুক্ত করেনি, আর এ প্রবন্ধও কোনো হাদীস উদ্ধৃত করছে না। ওপরের সবকিছু আমাদের কাছে এসেছে সাহাবী, তাঁদের ছাত্র আর পরের তাফসীরকারদের কথা হিসেবে, তাফসীরগুলো যেভাবে বর্ণনা করেছে সেভাবে। রূহ কীভাবে নেওয়া হয়, সে বর্ণনা গায়েবের বিষয়। তাই এখানে সেগুলো বর্ণনা হিসেবেই এসেছে, প্রত্যেকটি তার বক্তার নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Moving Only Where Sent",
          "bn": "যেদিকে পাঠানো, কেবল সেদিকে"
        },
        "p": [
          {
            "en": "The neighbouring oaths extend the picture. For 79:2, al-Muyassar has angels who take the believers' souls with briskness and gentleness. For 79:4, Ibn Kathir reports from Ali, Masruq, Mujahid, Abu Salih and al-Hasan al-Basri that the racers are the angels, and al-Muyassar has them hasten to carry out Allah's command. For 79:5, al-Hasan, in the same source, says they manage affairs from heaven to earth by their Lord's command. The oaths then lead into 79:6 and 79:7, which have their own articles.",
            "bn": "পাশের শপথগুলো ছবিটাকে আরও বড় করে। ৭৯:২-এর ব্যাপারে মুয়াসসার বলে, এরা সেই ফেরেশতা, যাঁরা মুমিনদের রূহ নেন চটপটে অথচ নরমভাবে। ৭৯:৪-এর ব্যাপারে ইবন কাসীর আলী (রাঃ), মাসরূক, মুজাহিদ, আবু সালিহ ও হাসান বসরী থেকে বর্ণনা করেন, অগ্রগামীরা হলেন ফেরেশতা। মুয়াসসারের ভাষায়, তাঁরা আল্লাহর হুকুম পালনে ছুটে যান। ৭৯:৫-এর ব্যাপারে একই উৎসে হাসান বলেন, তাঁরা রবের হুকুমে আসমান থেকে জমিন পর্যন্ত সব কাজের ব্যবস্থা করেন। এরপর শপথগুলো গিয়ে মেশে ৭৯:৬ ও ৭৯:৭-এ, যাদের নিজস্ব প্রবন্ধ আছে।"
          },
          {
            "en": "Several of these readings concern the taking of souls, gently or swiftly. They describe what the commentators report of the unseen, and they license nothing against any living person or community. They give no one grounds to judge a particular death as gentle or hard, or to decide from the manner of someone's death where that soul now stands. That knowledge belongs to Allah alone, and the verse hands none of it to us.",
            "bn": "এসব ব্যাখ্যার কয়েকটি রূহ নেওয়ার কথা বলে, কোমলভাবে বা দ্রুত। এগুলো গায়েব সম্পর্কে তাফসীরকারদের বর্ণনা মাত্র। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কারও মৃত্যু সহজ হয়েছে নাকি কঠিন, তা নিয়ে রায় দেওয়ার, কিংবা মৃত্যুর ধরন দেখে সেই রূহ এখন কোথায় আছে তা ঠিক করার কোনো ভিত্তি এগুলো কাউকে দেয় না। সে জ্ঞান একমাত্র আল্লাহর, আর আয়াতটি তার কিছুই আমাদের হাতে তুলে দেয় না।"
          },
          {
            "en": "What the verse does give the reader is a picture of obedience in motion. Whether the swimmer is an angel, a star or a ship, it travels quickly and smoothly along the course it was given, and nothing in it pulls the other way. The reader may ask whether their own answer to Allah's commands has that quality, and, with the reading al-Qurtubi gives from Ibn Abbas, what their own soul will be longing for on the day it leaves.",
            "bn": "আয়াতটি পাঠককে যা দেয়, তা চলমান আনুগত্যের এক ছবি। সাঁতারু ফেরেশতা হোক, তারকা হোক বা জাহাজ, সে তাকে দেওয়া পথ ধরে দ্রুত আর মসৃণভাবে চলে। তার ভেতরের কিছুই উল্টো দিকে টানে না। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, আল্লাহর হুকুমে তাঁর নিজের সাড়ায় কি এমন গুণ আছে? আর কুরতুবী ইবন আব্বাস (রাঃ) থেকে যে ব্যাখ্যা এনেছেন, তার আলোয় ভাবতে পারেন, যেদিন তাঁর রূহ বিদায় নেবে, সেদিন সে কিসের জন্য ব্যাকুল থাকবে।"
          }
        ]
      }
    ]
  },
  "79:5": {
    "sections": [
      {
        "h": {
          "en": "From Moving to Arranging",
          "bn": "ছুটে চলা থেকে ব্যবস্থাপনায়"
        },
        "p": [
          {
            "en": "Fa-l-mudabbirati amra: then by those who arrange a matter. The fifth and last oath of the opening is again two Arabic words, a plural participle and the noun amr, a matter or a command. At-Tabari puts it plainly: the angels who arrange what they have been commanded of Allah's affair. Al-Muyassar says much the same at more length: the angels who carry out their Lord's command in what He has entrusted to them of the running of the universe. In both sentences the arranging begins with an order received.",
            "bn": "ফাল-মুদাব্বিরাতি আমরা: তারপর শপথ তাদের, যারা কাজের ব্যবস্থা করে। সূরার শুরুর পঞ্চম ও শেষ শপথ এটি। এ আয়াতও আরবিতে দুই শব্দের: বহুবচনের একটি কর্তাবাচক শব্দ, আর আমর, যার অর্থ কাজ বা হুকুম। তাবারী সহজ করে বলেন: সেই ফেরেশতারা, আল্লাহর কাজের যেটুকুর হুকুম পেয়েছেন, তার ব্যবস্থা করেন। মুয়াসসার প্রায় একই কথা একটু খুলে বলে: সেই ফেরেশতারা, যাঁরা রবের হুকুম কার্যকর করেন, জগতের যেসব কাজের ব্যবস্থাপনা তিনি তাঁদের হাতে দিয়েছেন সেসব ক্ষেত্রে। দুই বাক্যেই ব্যবস্থাপনার শুরু হুকুম পাওয়া থেকে।"
          },
          {
            "en": "The oaths before this one are heard mostly as movement: drawing out in 79:1, loosening in 79:2, swimming in 79:3, racing in 79:4. Here the movement arrives at a piece of work. That is this article's observation, not a commentator's. What the whole series is sworn for is discussed under 79:1, and how the oaths tie to the Day that follows is discussed under 79:6. This page keeps to three questions: who arranges, what they arrange, and whose the arranging really is.",
            "bn": "এর আগের শপথগুলোতে মূলত চলার শব্দ শোনা যায়: ৭৯:১ আয়াতে টেনে বের করা, ৭৯:২ আয়াতে খুলে নেওয়া, ৭৯:৩ আয়াতে সাঁতার, ৭৯:৪ আয়াতে এগিয়ে যাওয়া। এখানে এসে সেই চলা একটা কাজে পৌঁছায়। কথাটা এ প্রবন্ধের নিজের, কোনো তাফসীরকারের নয়। পুরো শপথমালা কিসের জন্য, তা আছে ৭৯:১ আয়াতের আলোচনায়। পরের দিনটির সঙ্গে শপথগুলোর যোগ আছে ৭৯:৬ আয়াতের আলোচনায়। এ পাতা থাকবে তিনটি প্রশ্ন নিয়ে: কারা ব্যবস্থা করে, কিসের ব্যবস্থা করে, আর ব্যবস্থাপনাটা আসলে কার।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Readers Come Together",
          "bn": "যেখানে মতগুলো কাছে আসে"
        },
        "p": [
          {
            "en": "On the earlier oaths the commentators spread out among angels, death, stars, bows and ships. Here they draw close. Ibn Kathir names eight early authorities, Ali (RA), Mujahid, Ata, Abu Salih, al-Hasan, Qatada, ar-Rabi' ibn Anas and as-Suddi, who all said: they are the angels. He adds that they did not differ over this. At-Tabari says the people of interpretation held the same, and gives it from Qatada by two chains. Al-Qurtubi opens with al-Qushayri, who goes as far as to report a consensus that angels are meant.",
            "bn": "আগের শপথগুলোতে তাফসীরকারদের মত ছড়িয়ে গিয়েছিল ফেরেশতা, মৃত্যু, তারকা, ধনুক আর জাহাজের মধ্যে। এখানে এসে তাঁরা কাছাকাছি। ইবন কাসীর প্রথম যুগের আটজনের নাম নেন: আলী (রাঃ), মুজাহিদ, আতা, আবু সালিহ, হাসান, কাতাদা, রাবী ইবন আনাস ও সুদ্দী। সবার কথা একটাই: এঁরা ফেরেশতা। তিনি যোগ করেন, এ নিয়ে তাঁদের মতভেদ হয়নি। তাবারী বলেন, ব্যাখ্যাকারেরাও এ কথাই বলেছেন, আর কাতাদা থেকে দুই সনদে তা আনেন। কুরতুবী শুরু করেন কুশাইরীকে দিয়ে, যিনি এখানে ফেরেশতা উদ্দেশ্য হওয়ার উপর ইজমার কথাই জানান।"
          },
          {
            "en": "Two details belong beside this. Al-Qurtubi follows al-Qushayri at once with al-Mawardi, who counts two views and gives the angels as the view of the majority. And Ibn Kathir remarks that Ibn Jarir, that is at-Tabari, did not settle what is meant in any of these oaths; on this verse he only related that they are angels, neither affirming nor denying it. At-Tabari's own text on this verse opens with the gloss given in the first section, the angels who arrange what they have been commanded, and then brings the reports from Qatada. Both are set down here as they stand, and this article does not rule between them.",
            "bn": "এর পাশে দুটি খুঁটিনাটি রাখা দরকার। কুশাইরীর পরপরই কুরতুবী আনেন মাওয়ার্দীর কথা। মাওয়ার্দী গোনেন দুটি মত, আর ফেরেশতার মতটিকে বলেন অধিকাংশের মত। ওদিকে ইবন কাসীর মন্তব্য করেন, ইবন জারীর, মানে তাবারী, এসব শপথের কোনোটিতেই উদ্দেশ্য কী তা চূড়ান্ত করে বলেননি। এ আয়াতে তিনি কেবল জানিয়েছেন যে এঁরা ফেরেশতা, নিজে সাব্যস্তও করেননি, নাকচও করেননি। এ আয়াতে তাবারীর নিজের লেখা শুরু হয় প্রথম অংশে দেওয়া ব্যাখ্যাটি দিয়ে: সেই ফেরেশতারা, যাঁরা হুকুম পাওয়া কাজের ব্যবস্থা করেন। এরপর আসে কাতাদার বর্ণনাগুলো। দুটি কথাই যেমন আছে তেমন রাখা হলো, এ প্রবন্ধ এর মধ্যে কোনো রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Second View, the Seven Planets",
          "bn": "দ্বিতীয় মত, সাতটি গ্রহ"
        },
        "p": [
          {
            "en": "The other view in al-Mawardi's count is al-kawakib as-sab'a, the seven planets. Khalid ibn Ma'dan related it from Mu'adh ibn Jabal (RA), al-Qurtubi reports, without giving a fuller chain. How could planets arrange anything? He records two answers. One is that they arrange their own rising and setting. The other is that what they arrange is what Allah has decreed in them of the turning of conditions. On either answer the bodies in the sky are not masters of anything: they keep to a course, or they carry a decree.",
            "bn": "মাওয়ার্দীর গোনা অন্য মতটি হলো আল-কাওয়াকিব আস-সাবআ, সাতটি গ্রহ। কুরতুবী জানান, খালিদ ইবন মাদান এটি বর্ণনা করেছেন মুআয ইবন জাবাল (রাঃ) থেকে। পুরো সনদ তিনি দেননি। কিন্তু গ্রহ আবার ব্যবস্থা করবে কী করে? তিনি দুটি জবাব লিখেছেন। এক, তারা ব্যবস্থা করে নিজেদের উদয় আর অস্তের। দুই, অবস্থার যে পালাবদল আল্লাহ তাদের মধ্যে ফয়সালা করে রেখেছেন, সেটাই তাদের ব্যবস্থাপনা। যে জবাবই নিন, আকাশের এই বস্তুগুলো কোনো কিছুর মালিক নয়। তারা হয় নিজের পথে চলে, নয়তো একটা ফয়সালা বয়ে নেয়।"
          },
          {
            "en": "Al-Qushayri also relates this view in his commentary, al-Qurtubi says, with the thought that Allah has tied much of the arranging of the world's affairs to the movements of the stars. The arranging is then ascribed to them although it is from Allah, just as a thing may be called by the name of what lies next to it. So even the reading that gives the word to the planets takes care to say that the act is not theirs. It is a manner of speaking, and al-Qurtubi's passage explains it as one.",
            "bn": "কুরতুবী বলেন, কুশাইরীও নিজের তাফসীরে এ মতটি এনেছেন। সঙ্গে আছে এই ভাবনা: জগতের কাজকর্মের ব্যবস্থাপনার অনেকখানি আল্লাহ তারকাদের চলাচলের সঙ্গে জুড়ে দিয়েছেন। তাই ব্যবস্থাপনার কথাটা তাদের দিকে সম্বন্ধ করা হয়, যদিও তা আল্লাহর পক্ষ থেকেই। পাশের জিনিসের নামে কোনো জিনিসকে যেমন ডাকা হয়, এ-ও তেমনি। অর্থাৎ যে মত শব্দটা গ্রহদের দেয়, সে মতও সাবধানে বলে দেয় যে কাজটা তাদের নয়। এ হলো কথা বলার একটা ধরন, আর কুরতুবীর আলোচনায় সেভাবেই এর ব্যাখ্যা এসেছে।"
          },
          {
            "en": "Nothing here opens a door to horoscopes; that conclusion is this article's own. In 16:12 the stars are subjected, by His command. A general narration in Sahih al-Bukhari (846), not attached to this verse, draws the line for rain: the one who credits it to Allah's bounty and mercy is set against the one who credits it to a star. Its wording is in the article on 10:21. A birth date or a planet's place tells nobody what has been arranged for them.",
            "bn": "এখানে রাশিফলের কোনো দরজা খোলে না। এ সিদ্ধান্ত এ প্রবন্ধের নিজের। ১৬:১২ আয়াতে তারকারা অধীন, তাঁরই হুকুমে। সহীহ বুখারীর (৮৪৬) একটি সাধারণ বর্ণনা বৃষ্টির বেলায় সীমারেখাটা টেনে দেয়, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। সেখানে একদিকে সেই মানুষ, যে বৃষ্টিকে আল্লাহর অনুগ্রহ ও রহমত বলে; অন্যদিকে সে, যে বলে অমুক তারকার কারণে বৃষ্টি হয়েছে। হাদীসটির শব্দ আছে ১০:২১ আয়াতের প্রবন্ধে। কারও জন্য কী ঠিক করা আছে, জন্মতারিখ বা গ্রহের অবস্থান তা বলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing the Lawful and Unlawful",
          "bn": "হালাল-হারাম নিয়ে নেমে আসা"
        },
        "p": [
          {
            "en": "If the arrangers are angels, what is their arranging? Al-Qurtubi's first answer is not about weather at all. It is their coming down with the lawful and the unlawful and the details of it, a view he gives to Ibn Abbas (RA), Qatada and others. He then guards the point: this belongs to Allah, exalted be His praise, but since the angels came down with it they were named for it. On this reading a rule of halal and haram, learned at a kitchen table, is one of the matters the verse has in view.",
            "bn": "ব্যবস্থাকারীরা যদি ফেরেশতা হন, তবে তাঁদের ব্যবস্থাপনাটা কী? কুরতুবীর প্রথম জবাবে ঝড়বৃষ্টির কথা নেই। তা হলো হালাল-হারাম ও তার বিস্তারিত নিয়ে তাঁদের নেমে আসা। এ মত তিনি দেন ইবন আব্বাস (রাঃ), কাতাদা ও আরও অনেকের নামে। তারপর কথাটা আগলে দেন: এ কাজ আসলে মহান আল্লাহর, তবে ফেরেশতারা তা নিয়ে নেমেছেন বলে তাঁদের এ নাম দেওয়া হয়েছে। এ ব্যাখ্যায়, রান্নাঘরে বসে শেখা হালাল-হারামের একটা মাসআলাও এ আয়াতের নজরে থাকা বিষয়গুলোর একটি।"
          },
          {
            "en": "He supports it with two verses that speak the same way. In 26:193 the Trustworthy Spirit came down with it, and in 2:97 he brought it down upon your heart. Al-Qurtubi explains the second: Jibril (AS) brought it down upon the heart of Muhammad ﷺ, and Allah is the One who sent it down. One descent, then, can be told of the messenger who carried it and of the Lord who sent it, with no rivalry between them. The first of the two has its own article, on 26:193.",
            "bn": "এর পক্ষে তিনি এমন দুটি আয়াত আনেন, যেখানে কথার ধরন একই। ২৬:১৯৩ আয়াতে বিশ্বস্ত রূহ তা নিয়ে নেমেছেন, আর ২:৯৭ আয়াতে তিনি তা আপনার হৃদয়ে নামিয়েছেন। দ্বিতীয়টি কুরতুবী বুঝিয়ে দেন: জিবরীল (আঃ) তা মুহাম্মাদ ﷺ-এর হৃদয়ে নামিয়েছেন, আর নাযিল করেছেন আল্লাহই। একই নেমে আসার কথা তাই বাহকের নামেও বলা যায়, আবার যিনি পাঠিয়েছেন সেই রবের নামেও বলা যায়। দুইয়ের মধ্যে কোনো রেষারেষি নেই। দুটির প্রথমটি নিয়ে আলাদা প্রবন্ধ আছে, ২৬:১৯৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wind, Rain and Growing Things",
          "bn": "বাতাস, বৃষ্টি আর যা কিছু বাড়ে"
        },
        "p": [
          {
            "en": "A second answer looks at the ground under us. Ata related from Ibn Abbas (RA), in al-Qurtubi, that the angels were put in charge of arranging the conditions of the earth, in winds, rains and other things. As-Sa'di's list is the longest: Allah has charged them with arranging many of the affairs of the upper world and the lower, among them rains, plants, trees, winds, seas, unborn children, animals, the Garden and the Fire. He says many of the affairs, not all, and he does not say which angel has which.",
            "bn": "দ্বিতীয় জবাব তাকায় আমাদের পায়ের নিচের মাটির দিকে। কুরতুবীতে আতা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, পৃথিবীর অবস্থার ব্যবস্থাপনা ফেরেশতাদের হাতে দেওয়া হয়েছে: বাতাস, বৃষ্টি ও এমন আরও কিছু। সবচেয়ে লম্বা তালিকা সাদীর। উপরের ও নিচের জগতের অনেক কাজের ব্যবস্থাপনা আল্লাহ তাঁদের দিয়েছেন। তার মধ্যে আছে বৃষ্টি, উদ্ভিদ, গাছপালা, বাতাস, সাগর, গর্ভের শিশু, প্রাণীকুল, জান্নাত ও জাহান্নাম। তিনি বলেন অনেক কাজ, সব কাজ নয়। কোন ফেরেশতার ভাগে কোনটি, তা-ও তিনি বলেন না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both add here the saying of Abd ar-Rahman ibn Sabit about four who arrange the world's affairs: Jibril, Mika'il, the angel of death and Israfil. Al-Qurtubi brings the same saying to 32:5, and its list is given in that article. In Mika'il's share one word differs. On 32:5 al-Qurtubi gives him the rain and the water; on this verse both books give him the rain and the plants. It is Ibn Sabit's own saying in both places, and neither book presents it as a hadith.",
            "bn": "আবদুর রহমান ইবন সাবিতের একটি কথা কুরতুবী ও বাগাভী দুজনেই এখানে আনেন। দুনিয়ার কাজের ব্যবস্থা করেন চারজন: জিবরীল, মীকাঈল, মালাকুল মউত ও ইসরাফীল। একই কথা কুরতুবী ৩২:৫ আয়াতেও এনেছেন, আর কার কী কাজ তার তালিকা আছে সেই প্রবন্ধে। মীকাঈলের ভাগে একটা শব্দের ফারাক আছে। ৩২:৫ আয়াতে কুরতুবী তাঁকে দেন বৃষ্টি ও পানি, আর এ আয়াতে দুই কিতাবেই বৃষ্টি ও উদ্ভিদ। দুই জায়গাতেই এটি ইবন সাবিতের নিজের কথা। কোনো কিতাবই একে হাদীস বলে পেশ করেনি।"
          },
          {
            "en": "Al-Baghawi puts one more line first, from Ibn Abbas (RA): they are the angels, put in charge of matters that Allah, Mighty and Majestic, made known to them how to carry out. Al-Qurtubi has nearly the same words with no name attached. The line is short, but it adds something the lists leave out. The angels were given the knowledge along with the charge. Nobody in this picture was handed a task and left to guess at it.",
            "bn": "বাগাভী সবার আগে রাখেন ইবন আব্বাস (রাঃ)-এর একটি কথা: এঁরা ফেরেশতা, যাঁদের এমন সব কাজের ভার দেওয়া হয়েছে, যা কীভাবে করতে হবে মহান আল্লাহ তাঁদের জানিয়ে দিয়েছেন। কুরতুবীতেও প্রায় একই কথা আছে, তবে কারও নাম ছাড়া। বাক্যটা ছোট, কিন্তু তালিকাগুলোতে যা নেই এমন একটা কথা এতে আছে। দায়িত্বের সঙ্গে ফেরেশতারা জ্ঞানটুকুও পেয়েছেন। এ ছবিতে কাউকে কাজ ধরিয়ে দিয়ে আন্দাজের উপর ছেড়ে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel Who Keeps Asking",
          "bn": "যে ফেরেশতা জিজ্ঞেস করতে থাকেন"
        },
        "p": [
          {
            "en": "One item in as-Sa'di's list, unborn children, has a narration in Sahih al-Bukhari (318) that shows such a charge at work: Narrated Anas bin Malik: The Prophet (ﷺ) said, \"At every womb Allah appoints an angel who says, 'O Lord! A drop of semen, O Lord! A clot. O Lord! A little lump of flesh.\" Then if Allah wishes (to complete) its creation, the angel asks, (O Lord!) Will it be a male or female, a wretched or a blessed, and how much will his provision be? And what will his age be?' So all that is written while the child is still in the mother's womb.\"",
            "bn": "সাদীর তালিকার একটি বিষয় গর্ভের শিশু। এমন দায়িত্ব কীভাবে পালিত হয়, সহীহ বুখারীর (৩১৮) একটি বর্ণনায় তা দেখা যায়। আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"আল্লাহ প্রতিটি গর্ভে একজন ফেরেশতা নিযুক্ত করেছেন। তিনি বলেন: হে রব, শুক্রবিন্দু! হে রব, জমাট রক্ত! হে রব, মাংসপিণ্ড! তারপর আল্লাহ যখন তার সৃষ্টি পূর্ণ করতে চান, ফেরেশতা জিজ্ঞেস করেন: ছেলে, না মেয়ে? দুর্ভাগা, না সৌভাগ্যবান? তার রিজিক কতটুকু? তার আয়ু কত? এভাবে মায়ের পেটে থাকতেই তা লেখা হয়ে যায়।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "None of the commentaries read here attaches this narration to the verse, or any other from the standard collections; it is a general one, set here beside as-Sa'di's word. What it shows is an angel with a real charge who settles nothing. At each stage he reports to his Lord, and on every point that matters he asks. The answers are Allah's. What was written for a particular child is known to Him, and the narration gives no one a way to read it in another person's face, body or fortunes.",
            "bn": "এখানে পড়া কোনো তাফসীর এ বর্ণনাকে আয়াতটির সঙ্গে যুক্ত করেনি, প্রসিদ্ধ হাদীসগ্রন্থের অন্য কোনো বর্ণনাকেও নয়। এটি সাধারণ বর্ণনা, সাদীর একটা শব্দের পাশে রাখা হলো। এতে আমরা এমন এক ফেরেশতাকে দেখি, যাঁর দায়িত্ব সত্যিকারের, অথচ ফয়সালা একটাও তাঁর নয়। প্রতিটি ধাপে তিনি রবকে জানান, আর গুরুত্বের প্রতিটি বিষয়ে জিজ্ঞেস করেন। জবাব আল্লাহর। কোন শিশুর জন্য কী লেখা হয়েছে, তা তিনিই জানেন। কারও চেহারা, শরীর বা অবস্থা দেখে সে লেখা পড়ে ফেলার কোনো উপায় এ বর্ণনা কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Prepared After Death",
          "bn": "মৃত্যুর পরের আয়োজন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an keeps this oath with the angels of death and calls the arranging their last task. Those commanded to comfort the deserving souls gather the means of comfort, and those commanded to punish organise the means of that. From this it concludes that the verses show reward and punishment in the grave, or barzakh, with recompense still to come on the Day of Judgment. For the details it refers to a long narration of al-Bara' ibn Azib (RA) from the Musnad of Ahmad, which is only mentioned here.",
            "bn": "মাআরিফুল কুরআন এ শপথকে মৃত্যুর ফেরেশতাদের সঙ্গেই রাখে, আর এই ব্যবস্থাপনাকে বলে তাঁদের শেষ কাজ। যাঁরা যোগ্য রূহকে আরাম দেওয়ার হুকুম পেয়েছেন, তাঁরা আরামের উপকরণ জোগাড় করেন। যাঁরা শাস্তির হুকুম পেয়েছেন, তাঁরা তার আয়োজন করেন। এ থেকে তাফসীরটির সিদ্ধান্ত, আয়াতগুলো কবর বা বরযখের পুরস্কার ও শাস্তির কথা দেখায়, আর কিয়ামতের দিনের প্রতিদান তখনো বাকি থাকে। বিস্তারিতের জন্য সেখানে মুসনাদে আহমাদ থেকে বারা ইবন আযিব (রাঃ)-এর একটি দীর্ঘ বর্ণনার কথা বলা হয়েছে। এখানে তার শুধু উল্লেখ রইল।"
          },
          {
            "en": "This is a narrower field than as-Sa'di's rain and seas, and the two are not rivals: he too ends his list with the Garden and the Fire. The verse itself says only that a matter is arranged. It names no person and no group, and it licenses nothing against any living person or community. No one may say of a neighbour, or of someone already buried, which kind of angel was sent to them. That was arranged by a command we did not hear.",
            "bn": "সাদীর বৃষ্টি আর সাগরের তুলনায় এ ক্ষেত্রটা ছোট, তবে দুটির মধ্যে বিরোধ নেই। তাঁর তালিকাও শেষ হয় জান্নাত ও জাহান্নামে। আয়াত নিজে শুধু বলে, একটা কাজের ব্যবস্থা হয়। কোনো ব্যক্তির নাম নেয় না, কোনো দলেরও না, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী হোক বা কবরে চলে যাওয়া কেউ, তার কাছে কেমন ফেরেশতা পাঠানো হয়েছিল তা বলার অধিকার কারও নেই। সে ব্যবস্থা হয়েছে এমন এক হুকুমে, যা আমরা শুনিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Two Subjects",
          "bn": "এক ক্রিয়া, দুই কর্তা"
        },
        "p": [
          {
            "en": "Al-Hasan, in Ibn Kathir, added a phrase to the common answer: the angels arrange the matter from the heaven to the earth. Ibn Kathir at once supplies what is meant: by the command of their Lord, Mighty and Majestic. A listener may recall 32:5, where the same verb and the same two ends appear, He arranges the matter from the heaven to the earth, and there the One who arranges is Allah. The commentaries read here do not make that comparison at this verse; it is this article's own.",
            "bn": "সবার দেওয়া জবাবের সঙ্গে হাসান একটা কথা যোগ করেন, ইবন কাসীর তা এনেছেন: ফেরেশতারা আসমান থেকে জমিন পর্যন্ত কাজের ব্যবস্থা করেন। সঙ্গে সঙ্গে ইবন কাসীর বুঝিয়ে দেন, এর মানে তাঁদের মহান রবের হুকুমে। শ্রোতার মনে পড়তে পারে ৩২:৫ আয়াতের কথা। সেখানেও একই ক্রিয়া, একই দুই প্রান্ত: তিনি আসমান থেকে জমিন পর্যন্ত কাজের ব্যবস্থা করেন। আর সেখানে ব্যবস্থা করেন আল্লাহ। এখানে পড়া তাফসীরগুলো এ আয়াতে সেই তুলনা টানেনি, তুলনাটা এ প্রবন্ধের।"
          },
          {
            "en": "The two do not compete. Of the same verb in 10:3 Mujahid said that He decrees it alone, as that article reports. The angels here arrange what they were commanded, in at-Tabari's words, and carry out what was entrusted to them, in al-Muyassar's. Nearly every writer read for this verse says something of the kind, each in his own way. So an oath that honours these servants gives no reason to call on them. Whoever needs a matter arranged asks the One whose command they carry out.",
            "bn": "দুইয়ের মধ্যে কোনো টানাটানি নেই। ১০:৩ আয়াতের একই ক্রিয়া নিয়ে মুজাহিদ বলেছিলেন, তিনি একাই ফয়সালা করেন; সে প্রবন্ধে তা আছে। আর এখানে ফেরেশতারা, তাবারীর কথায়, যার হুকুম পেয়েছেন তার ব্যবস্থা করেন। মুয়াসসারের কথায়, তাঁদের হাতে যা দেওয়া হয়েছে তা কার্যকর করেন। এ আয়াতে যাঁদের লেখা পড়া হলো, তাঁদের প্রায় সবাই নিজের মতো করে এমন কথা বলেছেন। তাই যে শপথ এই বান্দাদের সম্মান দেয়, তা তাঁদের কাছে চাওয়ার কারণ হয় না। কোনো কাজের ব্যবস্থা দরকার হলে চাইতে হয় তাঁরই কাছে, যাঁর হুকুম তাঁরা পালন করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Work Done Under Command",
          "bn": "হুকুমের অধীনে কাজ"
        },
        "p": [
          {
            "en": "What follows is this article's own reflection. Most worry is a kind of arranging that never ends: the exam, the visa, the test result, the child who has not called. Some of it is ours to do, and the rest was never in our hands. The verse lets a tired person put that second part down. The world was being looked after last night while they slept, by servants acting on the command of a Lord who does not sleep.",
            "bn": "এরপরের কথাগুলো এ প্রবন্ধের নিজের ভাবনা। দুশ্চিন্তার বেশির ভাগই এমন এক ব্যবস্থাপনা, যার শেষ নেই: পরীক্ষা, ভিসা, রিপোর্টের ফল, যে সন্তান এখনো ফোন করেনি। এর কিছুটা আমাদের করার, বাকিটা কখনোই আমাদের হাতে ছিল না। ক্লান্ত মানুষকে এ আয়াত সেই বাকিটুকু নামিয়ে রাখতে দেয়। গত রাতে সে যখন ঘুমিয়ে ছিল, তখনো জগতের দেখাশোনা চলছিল। তা করছিলেন এমন বান্দারা, যাঁরা চলেন সেই রবের হুকুমে, যাঁর ঘুম নেই।"
          },
          {
            "en": "The first part remains, and here the angels are an example as well as a comfort. They are given a matter, they are taught it, and they carry it out as commanded. A mother dividing a small income, a clerk with a stranger's file, a son settling his late father's debts: each has been handed an amr. It can be done carelessly because no one is watching, or done as a thing entrusted. The question to take away is which matter is on my desk today, and whose command I am doing it under.",
            "bn": "করার অংশটা তবু থেকে যায়, আর সেখানে ফেরেশতারা সান্ত্বনার সঙ্গে আদর্শও। তাঁদের একটা কাজ দেওয়া হয়, শিখিয়ে দেওয়া হয়, আর হুকুমমতো তাঁরা তা পালন করেন। যে মা অল্প আয় ভাগ করে সংসার চালান, যে কেরানির টেবিলে অচেনা মানুষের ফাইল, যে ছেলে মৃত বাবার দেনা শোধ করছে, প্রত্যেকের হাতে একটা আমর এসেছে। কেউ দেখছে না বলে তা হেলাফেলায় করা যায়, আবার আমানত মনে করেও করা যায়। প্রশ্নটা তাই এই: আজ আমার সামনে কোন কাজ, আর তা আমি করছি কার হুকুমে?"
          }
        ]
      }
    ]
  },
  "79:6": {
    "sections": [
      {
        "h": {
          "en": "Three Words, One Shaking",
          "bn": "তিন শব্দে এক কম্পন"
        },
        "p": [
          {
            "en": "Yawma tarjufu ar-rajifa: on the day the quaking one quakes. In Arabic the verse is three words, and two of them share one root, r-j-f, which carries shaking and convulsion. The verb comes first and then a noun built from that same verb, so the thing that shakes is named by its shaking. Five oaths have just been sworn in 79:1 to 79:5, and this is the verse where the surah turns from what it swears by to the day it describes.",
            "bn": "ইয়াওমা তারজুফুর রাজিফা: যেদিন কম্পনকারী কেঁপে উঠবে। আরবিতে আয়াতটি তিনটি শব্দের, আর তার দুটি শব্দ এসেছে একই ধাতু র-জ-ফ থেকে, যার মধ্যে আছে কাঁপুনি আর আলোড়নের অর্থ। আগে ক্রিয়া, তারপর সেই ক্রিয়া থেকেই গড়া একটি বিশেষ্য। ফলে যা কাঁপে, তার নামই হয়ে যায় তার কাঁপুনি। ৭৯:১ থেকে ৭৯:৫ পর্যন্ত পাঁচটি শপথ এইমাত্র শেষ হয়েছে। এই আয়াতে এসে সূরা শপথের বিষয় ছেড়ে সেই দিনের বর্ণনায় ঢোকে।"
          },
          {
            "en": "The next verse, 79:7, completes the picture with a second that follows the first, and the article on that verse gathers the reports that read the pair as two blasts of the Horn, the forty between them, and the night call of the Prophet ﷺ that quotes both verses. None of that is repeated here. This page stays with two narrower questions that the commentators raise about 79:6 itself: what exactly ar-rajifa is, and what the word yawma, on the day, hangs on in the sentence.",
            "bn": "পরের আয়াত ৭৯:৭ ছবিটা সম্পূর্ণ করে: প্রথমটির পেছনে আসে দ্বিতীয়টি। জোড়াটিকে শিঙ্গার দুই ফুঁক হিসেবে পড়ার বর্ণনা, দুইয়ের মাঝের চল্লিশ, আর দুটি আয়াত উদ্ধৃত করে নবী ﷺ-এর রাতের সেই আহ্বান, সবই সে আয়াতের প্রবন্ধে আলোচিত হয়েছে। এখানে সেগুলো আর বলা হবে না। এ লেখা থাকবে ৭৯:৬ নিয়ে তাফসীরকারদের তোলা দুটি সরু প্রশ্নে। রাজিফা আসলে কী? আর ইয়াওমা, অর্থাৎ যেদিন, শব্দটি বাক্যের কোথায় গিয়ে ঝুলে আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Convulsed, and the Convulsed One",
          "bn": "আলোড়িত হওয়া, আর আলোড়িত যে"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the verb and the noun in turn. Tarjufu means tadtaribu: it is convulsed, thrown into commotion. Ar-rajifa means al-mudtariba, the convulsed one. Read this way, the noun names the thing that undergoes the shaking rather than the thing that causes it. The verb in the verse also has no object. The quaking one quakes, and the sentence does not say what else it shakes. That open space is part of why the commentators give more than one answer to what the rajifa is.",
            "bn": "কুরতুবী ক্রিয়া আর বিশেষ্য দুটোরই অর্থ আলাদা করে বলেন। তারজুফু মানে তাদতারিবু: আলোড়িত হয়, অস্থির হয়ে ওঠে। আর রাজিফা মানে আল-মুদতারিবা, যে আলোড়িত। এভাবে পড়লে বিশেষ্যটি সেই জিনিসের নাম, যার উপর কাঁপুনি নামে, কাঁপুনি যে ঘটায় তার নয়। আয়াতের ক্রিয়াটিরও কোনো কর্ম নেই। কম্পনকারী কাঁপে, কিন্তু আর কী কাঁপায়, বাক্য তা বলে না। এই ফাঁকা জায়গার কারণেই রাজিফা কী, সে প্রশ্নে তাফসীরকারেরা একটি নয়, একাধিক উত্তর দেন।"
          },
          {
            "en": "Al-Muyassar's paraphrase uses al-Qurtubi's verb: on the day the earth is convulsed, tadtarib, by the first blast. At-Tabari keeps the root of the verse itself: on the day the earth and the mountains quake, tarjufu, for the first blast. Al-Baghawi brings in two more verbs, yatazalzalu and yataharraku, everything quakes and moves for it. Each sentence describes motion in what had seemed still. Whatever the rajifa turns out to be, the scene opens with the most fixed things a listener knows beginning to move.",
            "bn": "মুয়াসসারের ভাষ্যে কুরতুবীর ক্রিয়াটিই আছে: যেদিন প্রথম ফুঁকে জমিন আলোড়িত হবে, তাদতারিবু। তাবারী আয়াতের নিজের ধাতুটাই রাখেন: যেদিন প্রথম ফুঁকের কারণে জমিন আর পাহাড় কেঁপে উঠবে, তারজুফু। বাগাভী আরও দুটি ক্রিয়া আনেন, ইয়াতাযালযালু আর ইয়াতাহাররাকু: তার জন্য সবকিছু থরথর করে কাঁপে আর নড়ে ওঠে। প্রতিটি বাক্যেই যা স্থির মনে হতো, তাতে গতি নামে। রাজিফা শেষমেশ যা-ই হোক, দৃশ্যের শুরু এখানেই: শ্রোতার চেনা সবচেয়ে অটল জিনিসগুলো নড়তে শুরু করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blast, Ground or Hour",
          "bn": "ফুঁক, জমিন, নাকি কিয়ামত"
        },
        "p": [
          {
            "en": "The largest group of readings ties ar-rajifa to the first blowing of the Horn. At-Tabari's own gloss is that the earth and the mountains quake for the first blast, and he supports it with one report, through Mu'awiya and Ali, from Ibn Abbas (RA), who said of the verse: the first blast. Al-Baghawi is more direct. It means the first blast, for which everything quakes and moves, and from which all creatures die. Al-Muyassar names it the blast of death, nafkhat al-imata.",
            "bn": "সবচেয়ে বড় দলের ব্যাখ্যা রাজিফাকে জুড়ে দেয় শিঙ্গার প্রথম ফুঁকের সঙ্গে। তাবারীর নিজের ব্যাখ্যা হলো, প্রথম ফুঁকের কারণে জমিন আর পাহাড় কেঁপে উঠবে। এর সমর্থনে তিনি একটি বর্ণনা আনেন মুআবিয়া ও আলীর সূত্রে, ইবন আব্বাস (রাঃ) থেকে। আয়াত সম্পর্কে তিনি বলেছেন: প্রথম ফুঁক। বাগাভী আরও সরাসরি বলেন, এর অর্থ প্রথম ফুঁক। তার জন্য সবকিছু থরথর করে কাঁপে ও নড়ে ওঠে, আর তাতেই সব সৃষ্টি মারা যায়। মুয়াসসার এর নাম দেয় নাফখাতুল ইমাতা, মৃত্যুর ফুঁক।"
          },
          {
            "en": "Two other readings name a different thing. Al-Qurtubi reports from Abd ar-Rahman ibn Zayd that the rajifa is the earth itself, while the radifa after it is the Hour. He also gives Mujahid's one-word gloss, az-zalzala, the great quake. As-Sa'di, whose comment on the verse is a single clause, names neither a sound nor the ground but the whole event: it is qiyam as-sa'a, the rising of the Hour. These are not three wordings of one gloss. They answer the question in different ways.",
            "bn": "আরও দুটি ব্যাখ্যা অন্য কিছুর নাম নেয়। কুরতুবী আবদুর রহমান ইবন যায়দ থেকে বর্ণনা করেন, রাজিফা হলো খোদ জমিন, আর তার পেছনে আসা রাদিফা হলো কিয়ামত। তিনি মুজাহিদের এক শব্দের ব্যাখ্যাও দেন: আয-যালযালা, মহাভূমিকম্প। সা'দীর মন্তব্য এই আয়াতে মাত্র এক বাক্যাংশ। তিনি কোনো আওয়াজ বা মাটির নাম নেন না, নেন পুরো ঘটনার: এটি কিয়ামুস সাআ, কিয়ামতের সংঘটন। এগুলো একই ব্যাখ্যার তিনটি ভিন্ন রূপ নয়। প্রশ্নটির উত্তর তারা দেন ভিন্ন ভিন্নভাবে।"
          },
          {
            "en": "The differences are small but real. On at-Tabari's reading the earth shakes, and the blast is its cause; the lam in lil-nafkha, for the blast, marks the reason. On al-Baghawi's, the blast is itself the rajifa, and the shaking of everything follows from it. On Ibn Zayd's, the earth is what is convulsed, which fits al-Qurtubi's gloss of the noun. As-Sa'di speaks of the event as a whole. The texts read here set these side by side, and this page leaves them there.",
            "bn": "পার্থক্যগুলো ছোট, কিন্তু সত্যিকারের। তাবারীর পাঠে কাঁপে জমিন, আর ফুঁক তার কারণ। লিন-নাফখা শব্দের লাম, অর্থাৎ ফুঁকের জন্য, সেই কারণটাই জানায়। বাগাভীর পাঠে ফুঁক নিজেই রাজিফা, আর সবকিছুর কাঁপুনি আসে তার থেকে। ইবন যায়দের পাঠে আলোড়িত হয় জমিন, যা কুরতুবীর দেওয়া বিশেষ্যের অর্থের সঙ্গে মেলে। সা'দী কথা বলেন গোটা ঘটনাটি নিয়ে। এখানে পড়া গ্রন্থগুলো মতগুলোকে পাশাপাশি রাখে, এ লেখাও সেভাবেই রেখে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Yawma Hangs On",
          "bn": "ইয়াওমা কোথায় বাঁধা"
        },
        "p": [
          {
            "en": "The second question is grammatical, and it matters more than it first looks. Yawma, day, stands in the accusative, the case Arabic gives a time at which something happens. A time phrase needs something to attach to: on the day the quaking one quakes, what then? The verse does not finish the thought. So the commentators had to decide where its anchor lies, and al-Qurtubi ties that decision to a larger question, the answer to the five oaths that open the surah.",
            "bn": "দ্বিতীয় প্রশ্নটি ব্যাকরণের, আর প্রথম দেখায় যতটা মনে হয়, তার গুরুত্ব তার চেয়ে বেশি। ইয়াওমা শব্দটি নাসব অবস্থায় আছে। কোনো কাজ যে সময়ে ঘটে, আরবি সেই সময়কে এই রূপেই বসায়। সময়বাচক শব্দকে কোনো একটি ক্রিয়া বা ভাবের সঙ্গে বাঁধা থাকতে হয়: যেদিন কম্পনকারী কাঁপবে, সেদিন কী? আয়াত কথাটা শেষ করে না। তাই তাফসীরকারদের ঠিক করতে হয়েছে, এর নোঙর কোথায়। কুরতুবী এই সিদ্ধান্তকে বাঁধেন আরও বড় এক প্রশ্নের সঙ্গে: সূরার শুরুর পাঁচ শপথের জবাব কী?"
          },
          {
            "en": "The oath's answer is discussed under 79:1. In the passage just before it, al-Qurtubi reports al-Farra' saying the answer is left unspoken because hearers know the meaning, as if He said: you will surely be raised and reckoned. The passage adds that 79:11, the deniers' question about decayed bones, points to it, reading like a reply to their asking whether they would be raised. Al-Muyassar runs that answer straight into this verse: creation will surely be raised and reckoned, on the day the earth is convulsed. On that reading, yawma simply tells when the raising takes place.",
            "bn": "শপথের জবাব নিয়ে আলোচনা আছে ৭৯:১ আয়াতের প্রবন্ধে। ঠিক আগের অংশে কুরতুবী ফাররার কথা আনেন: জবাবটা উহ্য রাখা হয়েছে, কারণ শ্রোতারা অর্থ জানে। যেন বলা হয়েছে, তোমাদের অবশ্যই ওঠানো হবে, অবশ্যই হিসাব নেওয়া হবে। সেখানে আরও বলা হয়েছে, ৭৯:১১ আয়াতে পচা হাড় নিয়ে অস্বীকারকারীদের প্রশ্নই এ জবাবের দিকে ইঙ্গিত করে। আয়াতটি যেন তাদের সেই প্রশ্নের উত্তর: আমাদের কি আবার ওঠানো হবে? মুয়াসসার এই জবাবকে সরাসরি এ আয়াতের সঙ্গে জুড়ে দেয়: সৃষ্টিকে অবশ্যই ওঠানো হবে ও হিসাব নেওয়া হবে, সেদিন যেদিন জমিন আলোড়িত হবে। এই পাঠে ইয়াওমা শুধু বলে দেয়, ওঠানো হবে কবে।"
          },
          {
            "en": "Al-Qurtubi records other places for the answer as well. Some put it in 79:26, surely in that is a lesson for whoever fears, arguing that an oath landing on words stated openly in the surah is more fitting than supplying words that are not there; Ibn al-Anbari, as al-Qurtubi quotes him, calls this ugly, because too much speech stands between oath and answer. Others take it to be 79:15, has the story of Musa reached you, meaning it has reached you. The readings that pass through 79:6 itself come next.",
            "bn": "জবাবের জন্য কুরতুবী আরও কিছু জায়গার কথা বলেন। কেউ কেউ তা রেখেছেন ৭৯:২৬ আয়াতে: নিশ্চয় এতে শিক্ষা আছে তার জন্য যে ভয় করে। তাঁদের যুক্তি, উহ্য কথা ধরে নেওয়ার চেয়ে সূরায় স্পষ্ট বলা কথার উপর শপথ পড়াই বেশি মানানসই। কুরতুবীর উদ্ধৃতিতে ইবনুল আনবারী একে বলেন কুৎসিত, কারণ শপথ আর জবাবের মাঝে কথা অনেক লম্বা হয়ে গেছে। অন্যরা জবাব ধরেছেন ৭৯:১৫, মূসার কাহিনি কি তোমার কাছে পৌঁছেছে, যার অর্থ: পৌঁছেছে। যে মতগুলো খোদ ৭৯:৬ দিয়ে যায়, সেগুলো এরপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dropped Lam, a Moved Oath",
          "bn": "হারানো লাম, সরানো শপথ"
        },
        "p": [
          {
            "en": "Two readings make 79:6 itself the place where the oath lands. The first, which al-Qurtubi introduces with qila, it was said, takes yawma tarjufu ar-rajifa as the answer with a lam dropped: the intended sense is li-yawmi tarjufu, for the day the quaking one quakes. On this reading the oaths are tied directly to that day, and the small particle that would have shown the tie has been left out of the wording. Al-Qurtubi records it without comment of his own.",
            "bn": "দুটি মত বলে, শপথ এসে পড়েছে খোদ ৭৯:৬ আয়াতে। প্রথমটি কুরতুবী আনেন কীলা, অর্থাৎ বলা হয়েছে, কথাটি দিয়ে। এ মতে ইয়াওমা তারজুফুর রাজিফাই জবাব, শুধু একটি লাম বাদ পড়েছে। মূল অর্থ লি-ইয়াওমি তারজুফু, সেই দিনের জন্য যেদিন কম্পনকারী কাঁপবে। এভাবে পড়লে শপথগুলো সরাসরি সেই দিনের সঙ্গে বাঁধা। যে ছোট অব্যয়টি বাঁধনটা দেখিয়ে দিত, শব্দের ভেতর থেকে তা ছেড়ে দেওয়া হয়েছে। কুরতুবী নিজের কোনো মন্তব্য ছাড়াই মতটি লিখে রাখেন।"
          },
          {
            "en": "The second speaks of taqdim wa ta'khir, a fronting and a delay, meaning the parts are understood in a different order from the recited one. Al-Qurtubi gives the sense as: on the day the quaking one quakes and the follower follows, by those who pull out, drowning. As-Sijistani allowed a version of it that reaches further down the surah, as if He had said: then at once they are on the open ground, and by those who pull out. That pairs the oaths with the words of 79:14 instead.",
            "bn": "দ্বিতীয় মতটি তাকদীম ও তাখীরের কথা বলে, অর্থাৎ আগে-পরে করা। তিলাওয়াতের ক্রম একটি, কিন্তু অর্থ বুঝতে হবে অন্য ক্রমে। কুরতুবী অর্থটা এভাবে দেন: যেদিন কম্পনকারী কাঁপবে আর পরবর্তীটি পেছনে আসবে, শপথ তাদের, যারা ডুবে গিয়ে টেনে বের করে। সিজিস্তানী এর এমন এক রূপকে সম্ভব বলেছেন, যা সূরার আরও নিচে পৌঁছে যায়। যেন বলা হয়েছে: অমনি তারা খোলা ময়দানে, আর শপথ তাদের যারা টেনে বের করে। এতে শপথ গিয়ে জোড়া লাগে ৭৯:১৪ আয়াতের কথার সঙ্গে।"
          },
          {
            "en": "Ibn al-Anbari answered as-Sijistani in one line, which al-Qurtubi quotes: this is a mistake, because the fa' cannot open speech. The fa' is the particle that begins 79:14, fa-idha, then at once, and a sentence that starts with then needs something before it. The objection is about the structure of Arabic, not the meaning of the day. Ibn al-Anbari then adds, wa-l-awwal al-wajh, the first is the right way, and the passage as fetched does not make plain which earlier view he means by the first.",
            "bn": "ইবনুল আনবারী এক বাক্যে সিজিস্তানীর জবাব দিয়েছেন, কুরতুবী তা উদ্ধৃত করেন: এটি ভুল, কারণ ফা দিয়ে কথা শুরু হয় না। ৭৯:১৪ আয়াত শুরু হয়েছে এই ফা দিয়েই, ফা-ইযা, অমনি। আর অমনি দিয়ে শুরু হওয়া বাক্যের আগে কিছু একটা থাকা চাই। আপত্তিটা আরবির গঠন নিয়ে, দিনটির অর্থ নিয়ে নয়। এরপর ইবনুল আনবারী যোগ করেন, ওয়াল আওয়ালুল ওয়াজহ: প্রথমটিই সঠিক পথ। তবে প্রথম বলতে আগের কোন মতটি, যে অংশটুকু পড়া হয়েছে তাতে তা পরিষ্কার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn on the Trembling Hearts",
          "bn": "কম্পিত হৃদয়ের উপর শপথ"
        },
        "p": [
          {
            "en": "A further reading, again under qila, moves the weight to 79:8. On it, al-Qurtubi says, the oath fell on this: that the hearts of the people of the Fire tremble and their eyes are humbled. Yawma is then in the accusative because of that meaning, though the oath does not fall on the day itself. Az-Zajjaj spells out the link: hearts trembling on the day it convulses. His gloss simply sets the words of 79:8 in front of the day, qulubun wajifatun yawma tarjufu. In plain words, the day is the time of the trembling, and the trembling is what is sworn to.",
            "bn": "আরেকটি মত, এটিও কীলা দিয়ে আনা, ভারটা সরিয়ে নেয় ৭৯:৮ আয়াতে। কুরতুবী বলেন, এ মতে শপথ পড়েছে এই কথার উপর: জাহান্নামবাসীদের হৃদয় কাঁপবে আর তাদের দৃষ্টি নত হবে। তখন ইয়াওমা নাসব অবস্থায় আসে এই অর্থের কারণে, যদিও শপথ খোদ দিনটির উপর পড়েনি। যাজ্জাজ বাঁধনটা খুলে বলেন: কত হৃদয় কাঁপবে সেদিন, যেদিন সে আলোড়িত হবে। তাঁর ব্যাখ্যা ৭৯:৮ আয়াতের শব্দগুলোকেই দিনের আগে বসিয়ে দেয়: কুলুবুন ওয়াজিফাতুন ইয়াওমা তারজুফু। সোজা কথায়, দিনটি হলো কাঁপুনির সময়। আর শপথ করা হয়েছে সেই কাঁপুনির উপরেই।"
          },
          {
            "en": "Read this way, the verse sets one shaking beside another: the ground convulses in 79:6, and hearts tremble in 79:8, as the translation of that verse puts it. That pairing is this page's observation, not al-Qurtubi's. The reading speaks of the people of the Fire because that is how al-Qurtubi frames it. It describes what these verses describe about that Day, and it licenses nothing against any living person or community. No one alive is shown here as the owner of those hearts.",
            "bn": "এভাবে পড়লে একটি কাঁপুনির পাশে আরেকটি কাঁপুনি এসে দাঁড়ায়। ৭৯:৬ আয়াতে আলোড়িত হয় মাটি, আর ৭৯:৮ আয়াতের অনুবাদ যেমন বলে, সেখানে কাঁপে হৃদয়। এই জোড়া মেলানো এ লেখার নিজের পর্যবেক্ষণ, কুরতুবীর নয়। মতটি জাহান্নামবাসীদের কথা বলে, কারণ কুরতুবী এভাবেই সাজিয়েছেন। সেদিন সম্পর্কে আয়াতগুলো যা বলে, এ মতও কেবল তা-ই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। ওই হৃদয়গুলো কোন জীবিত মানুষের, তা এখানে দেখানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unspoken Command to Remember",
          "bn": "না-বলা আদেশ: স্মরণ করো"
        },
        "p": [
          {
            "en": "The last view al-Qurtubi gives on the grammar is the plainest. Yawma is in the accusative through an implied udhkur, remember. The verse then carries a command whose verb is understood rather than spoken: remember the day the quaking one quakes. This reading needs no link to the oaths at all. In plain words, it lets the verse turn straight to the listener and point at a time. Al-Qurtubi gives it, like the others before it, under qila and without choosing among them.",
            "bn": "ব্যাকরণ নিয়ে কুরতুবীর দেওয়া শেষ মতটি সবচেয়ে সরল। ইয়াওমা নাসব পেয়েছে একটি উহ্য উযকুর, অর্থাৎ স্মরণ করো, ক্রিয়ার কারণে। তখন আয়াতে থাকে এমন এক আদেশ, যার ক্রিয়া বলা হয়নি, বুঝে নিতে হয়: স্মরণ করো সেই দিন, যেদিন কম্পনকারী কাঁপবে। এ পাঠে শপথের সঙ্গে কোনো বাঁধনের দরকারই পড়ে না। সোজা কথায়, আয়াত তখন সরাসরি শ্রোতার দিকে ফিরে একটি সময়ের দিকে আঙুল তোলে। আগের মতগুলোর মতো এটিও কুরতুবী আনেন কীলা দিয়ে, কোনোটিকে বেছে না নিয়ে।"
          },
          {
            "en": "Set side by side, the readings differ on structure and agree on the day. Yawma may be the time of the raising, the thing sworn to by way of a dropped lam, the head of a reordered passage, the time of the hearts' trembling, or the object of an unspoken remember. Each points to the same event. None of them changes what the day is; they differ only in how the sentence carries it. The only verdicts the fetched texts record are Ibn al-Anbari's, against 79:26 and against as-Sijistani. The rest stand as al-Qurtubi left them, said and also said.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, মতগুলো গঠনে আলাদা, দিনটিতে এক। ইয়াওমা হতে পারে ওঠানোর সময়, হারানো লামের পথে শপথের বিষয়, আগে-পরে সাজানো অংশের শুরু, হৃদয় কাঁপার সময়, কিংবা না-বলা স্মরণ করোর কর্ম। সবগুলোই একই ঘটনার দিকে ইশারা করে। দিনটা কী, তা কোনো মতেই বদলায় না। বদলায় শুধু, বাক্য দিনটিকে কীভাবে বহন করছে। পড়া গ্রন্থগুলোতে রায় বলতে কেবল ইবনুল আনবারীর কথা: ৭৯:২৬ মতের বিরুদ্ধে, আর সিজিস্তানীর বিরুদ্ধে। বাকিগুলো কুরতুবী যেভাবে রেখেছেন, সেভাবেই আছে: বলা হয়েছে, আরও বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Ground Moves",
          "bn": "মাটি নড়ে ওঠার আগে"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it alone. The narration that quotes it, the Prophet's ﷺ night call that the rajifa has come, belongs to the pair and is treated under 79:7. What remains is the picture the commentators build out of three words: the earth and the mountains, the most settled things a person knows, set in motion, and every creature, in al-Baghawi's words, dying of the first blast. The verse holds that picture in a single breath. It gives no date and no sign of how near the day is, only the certainty that it comes.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর শুধু এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। যে বর্ণনায় আয়াতটি উদ্ধৃত হয়েছে, রাজিফা এসে গেছে বলে নবী ﷺ-এর রাতের সেই আহ্বান, তা জোড়াটির, আর তার আলোচনা ৭৯:৭ আয়াতে। থেকে যায় তিনটি শব্দ দিয়ে তাফসীরকারদের আঁকা ছবিটি। জমিন আর পাহাড়, মানুষের চেনা সবচেয়ে স্থির জিনিস, নড়ে উঠছে। আর বাগাভীর ভাষায়, প্রথম ফুঁকেই মারা যাচ্ছে সব সৃষ্টি। আয়াত পুরো ছবিটা ধরে রাখে এক নিঃশ্বাসে। কোনো তারিখ দেয় না, দিনটা কত কাছে তারও কোনো আভাস দেয় না। দেয় শুধু এটুকু নিশ্চয়তা যে দিনটা আসবে।"
          },
          {
            "en": "The grammar leaves a practical thought as well. On the last reading the verse is something to be remembered, and remembering is done now, not on the day. The deniers in 79:10 to 79:12 ask whether they will really be returned, and the surah has placed the day before their question. A person who keeps that day in mind does not need the ground to shake in order to take it seriously. The quake will come either way. The remembering is the part still open.",
            "bn": "ব্যাকরণ থেকেও একটা কাজের কথা বেরিয়ে আসে। শেষ মতে আয়াতটি স্মরণ করার জিনিস, আর স্মরণ করতে হয় এখনই, সেদিন নয়। ৭৯:১০ থেকে ৭৯:১২ আয়াতে অস্বীকারকারীরা জানতে চায়, সত্যিই কি তাদের ফিরিয়ে আনা হবে। সূরা তাদের প্রশ্নের আগেই দিনটিকে বসিয়ে রেখেছে। যে মানুষ দিনটিকে মনে রাখে, তাকে গুরুত্ব দিতে মাটি কেঁপে ওঠার অপেক্ষা তার করতে হয় না। কম্পন আসবেই। স্মরণের অংশটুকুই এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "79:7": {
    "sections": [
      {
        "h": {
          "en": "The One That Rides Behind",
          "bn": "যে আসে ঠিক পেছনে"
        },
        "p": [
          {
            "en": "Tatba'uha ar-radifa: there will follow it the one that comes behind. In Arabic the verse is two words, and it completes a scene that 79:6 opened with ar-rajifa. The pronoun ha points back to that first one, so whatever the radifa is, it is named by what it follows. As-Sa'di glosses it in a single line: the other quake, which rides behind it and comes after it. His verb, tardifuha, shares the root r-d-f with the name itself, so his gloss says the word twice: a follower is what follows.",
            "bn": "তাতবাউহার রাদিফাহ: তার পিছু পিছু আসবে পরেরটি। আরবিতে আয়াতটি মাত্র দুই শব্দের। ৭৯:৬ আয়াত আর-রাজিফাহ দিয়ে যে দৃশ্য শুরু করেছিল, এ আয়াত তা পূর্ণ করে। 'হা' সর্বনামটি সেই প্রথমটির দিকেই ফিরে যায়। ফলে রাদিফাহ যা-ই হোক, তার পরিচয় সে কার পেছনে আসে তা দিয়ে। সা'দী এক লাইনে এর ব্যাখ্যা দেন: আরেকটি কম্পন, যা তার পেছনে চড়ে আসে এবং তার পরপরই আসে। তাঁর ব্যবহার করা ক্রিয়া তারদিফুহা, আর নামটি রাদিফাহ, দুটোর ধাতু একই, র-দ-ফ। তাই তাঁর ব্যাখ্যায় শব্দটা দুবার আসে। অনুসারী মানে যে পেছনে আসে।"
          },
          {
            "en": "Ibn Abbas (RA), in the report at-Tabari gives, says the latter follows the first: the rajifa is the first blast and the radifa the last. At-Tabari's own opening gloss is the same in two words, an-nafkha ath-thaniya, the second blast. The Muyassar folds 79:1 to 79:7 into one sentence: creation will surely be raised and reckoned, on the day the earth is shaken by the first blast, the blast of death, which another blast, for bringing to life, follows. On the plainest reading, the verse is the hinge between dying and rising.",
            "bn": "তাবারীর আনা বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, পরেরটি প্রথমটির পেছনে আসে। রাজিফাহ হলো প্রথম ফুঁক, আর রাদিফাহ শেষ ফুঁক। তাবারী নিজেও আয়াতের শুরুতে দুই শব্দে একই কথা বলেন: আন-নাফখাতুস সানিয়াহ, দ্বিতীয় ফুঁক। মুয়াসসার ৭৯:১ থেকে ৭৯:৭ পর্যন্ত এক বাক্যে গেঁথে দেয়। সৃষ্টিকে অবশ্যই ওঠানো হবে, হিসাব নেওয়া হবে। সেদিন প্রথম ফুঁকে, মৃত্যুর ফুঁকে, জমিন কেঁপে উঠবে। তার পেছনে আসবে আরেক ফুঁক, জীবন ফিরিয়ে দেওয়ার জন্য। সবচেয়ে সরল পাঠে আয়াতটি তাই সেই মোড়, যেখানে মৃত্যু থেকে পুনরুত্থানের দিকে ঘুরে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blast That Gives Life",
          "bn": "যে ফুঁকে প্রাণ ফেরে"
        },
        "p": [
          {
            "en": "Ibn Kathir reports Ibn Abbas (RA) saying that these are the two blasts, the first and the second, and adds that Mujahid, al-Hasan, Qatada, ad-Dahhak and more than one other said the same. At-Tabari gives several of them in their own words. Ad-Dahhak: the rajifa is the first blast, the radifa the other one. Qatada calls them two cries, sayhatan: the first kills everything by Allah's leave, and the other gives life to everything by Allah's leave. Al-Qurtubi repeats that line from Ibn Abbas, al-Hasan and Qatada, and explains the two cries as the two blowings.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: এ দুটি হলো দুই ফুঁক, প্রথম আর দ্বিতীয়। তিনি জানান, মুজাহিদ, হাসান, কাতাদা, দাহহাকসহ আরও অনেকে একই কথা বলেছেন। তাবারী তাঁদের কয়েকজনের কথা তাঁদের নিজের ভাষাতেই আনেন। দাহহাক বলেন, রাজিফাহ প্রথম ফুঁক, রাদিফাহ পরের ফুঁক। কাতাদা এ দুটিকে বলেন দুই আওয়াজ, সাইহাতান। প্রথমটি আল্লাহর হুকুমে সবকিছুকে মেরে ফেলবে, আর পরেরটি আল্লাহর হুকুমে সবকিছুকে জীবিত করবে। কুরতুবী ইবন আব্বাস, হাসান ও কাতাদা থেকে একই কথা আবার বলেন। দুই আওয়াজ বলতে যে দুই ফুঁক বোঝানো হয়েছে, তাও খুলে বলেন।"
          },
          {
            "en": "Al-Hasan, as at-Tabari reports him, puts it in two clauses: the first kills the living, and the second gives life to the dead. Then he recited 39:68: and the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead, except whom Allah wills; then it will be blown into another time, and at once they will be standing, looking on. The verse he chose has the same shape as the verse under study, a blowing that strikes down and then another, ukhra, after which people stand.",
            "bn": "তাবারীর বর্ণনায় হাসান কথাটা দুই টুকরায় বলেন। প্রথমটি জীবিতদের মৃত্যু ঘটাবে, দ্বিতীয়টি মৃতদের জীবিত করবে। তারপর তিনি ৩৯:৬৮ আয়াত তিলাওয়াত করেন: শিঙ্গায় ফুঁক দেওয়া হবে, তখন আসমান ও জমিনে যারা আছে সবাই মরে লুটিয়ে পড়বে, তবে আল্লাহ যাদের চান তারা ছাড়া। তারপর আবার ফুঁক দেওয়া হবে, আর সঙ্গে সঙ্গে তারা দাঁড়িয়ে তাকিয়ে থাকবে। তাঁর বেছে নেওয়া আয়াতের গড়নও এ আয়াতের মতো। প্রথমে এক ফুঁক, যা সবাইকে ফেলে দেয়। তারপর আরেকটি, উখরা, যার পরে মানুষ উঠে দাঁড়ায়।"
          },
          {
            "en": "On this reading the follower is not a second calamity piled on the first. The first undoes life; the second restores it, and restores it for a purpose, since the Muyassar's sentence ends in being raised and reckoned. The dread of 79:6 and the return of 79:7 sit two words apart. Whatever a person meets when the second blast sounds, it will be met awake and standing, as 39:68 pictures them, and facing the reckoning that the Muyassar names.",
            "bn": "এ পাঠ অনুযায়ী পেছনের ফুঁকটি প্রথম বিপদের উপর চাপানো আরেকটা বিপদ নয়। প্রথমটি জীবন কেড়ে নেয়, দ্বিতীয়টি তা ফিরিয়ে দেয়। আর ফিরিয়ে দেয় একটা উদ্দেশ্যে, কারণ মুয়াসসারের বাক্য শেষ হয় ওঠানো আর হিসাবের কথায়। ৭৯:৬ আয়াতের আতঙ্ক আর ৭৯:৭ আয়াতের ফিরে আসা, এ দুয়ের দূরত্ব মাত্র দুই শব্দ। দ্বিতীয় ফুঁক বাজলে মানুষ যা-ই সামনে পাক, পাবে জেগে উঠে, দাঁড়ানো অবস্থায়, যেমন ৩৯:৬৮ আয়াত ছবি আঁকে। আর সামনে থাকবে সেই হিসাব, যার কথা মুয়াসসার বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Quaking Earth, Splitting Sky",
          "bn": "কাঁপা জমিন, ফাটা আসমান"
        },
        "p": [
          {
            "en": "At-Tabari then opens a second view with the words wa qala akharun, and others said. Mujahid, through Ibn Abi Najih: on the day the rajifa shakes means the earth and the mountains shake, and that is the zalzala, the great quake. The radifa, he said, is the words: when the sky is split, and they are crushed with a single crushing. His phrase joins two verses, the opening of 84:1 and the close of 69:14, so the follower becomes the sky torn open and the land levelled.",
            "bn": "এরপর তাবারী 'ওয়া কালা আখারূন', অর্থাৎ অন্যরা বলেছেন, এই কথা দিয়ে দ্বিতীয় একটি মত আনেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন, রাজিফাহ কাঁপবে মানে জমিন আর পাহাড় কাঁপবে, আর সেটাই যালযালা, মহাভূকম্পন। আর রাদিফাহ, তাঁর ভাষায়, এই কথাগুলো: যখন আসমান ফেটে যাবে, আর দুটোকে এক আঘাতে চূর্ণ করা হবে। তাঁর বাক্যে দুটি আয়াত জোড়া লেগেছে, ৮৪:১ আয়াতের শুরু আর ৬৯:১৪ আয়াতের শেষাংশ। এ মতে পেছনে যা আসে তা হলো ফেটে যাওয়া আসমান আর মাটির সঙ্গে মিশে যাওয়া জমিন।"
          },
          {
            "en": "Al-Baghawi gives the same view in a fuller sentence: the radifa is when the sky splits, and the earth and the mountains are lifted and crushed with a single crushing. Al-Qurtubi has it too, and adds that this comes after the quake. Ibn Kathir places Mujahid differently. He counts him among those who said the two blasts, then reports from him a comparison: the first is like 73:14, the day the earth and the mountains shake, and the second like 69:14. The texts read here leave the two placements as they stand.",
            "bn": "বাগাভী একই মত আরেকটু খুলে বলেন। রাদিফাহ হলো সেই সময়, যখন আসমান ফেটে যাবে, আর জমিন ও পাহাড় তুলে নিয়ে এক আঘাতে চূর্ণ করা হবে। কুরতুবীও মতটি আনেন, সঙ্গে যোগ করেন যে এটা ঘটবে ভূকম্পনের পরে। ইবন কাসীর অবশ্য মুজাহিদকে রাখেন অন্য জায়গায়। যাঁরা দুই ফুঁকের কথা বলেছেন, তাঁদের মধ্যে তিনি মুজাহিদকেও গোনেন। তারপর তাঁর কাছ থেকে একটি তুলনা আনেন: প্রথমটি ৭৩:১৪ আয়াতের মতো, যেদিন জমিন ও পাহাড় কাঁপবে, আর দ্বিতীয়টি ৬৯:১৪ আয়াতের মতো। এখানে পড়া লেখাগুলো এই দুই অবস্থানের মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Named as the Hour",
          "bn": "নাম যখন কিয়ামত"
        },
        "p": [
          {
            "en": "Two further glosses name the event rather than the sound. Ibn Zayd, in at-Tabari: the rajifa is the earth, and the radifa is as-sa'a, the Hour. 'Ata', in al-Baghawi: the rajifa is the Qiyama, and the radifa is the ba'th, the raising of the dead. Al-Qurtubi records one more under qila, it was said: the rajifa moves the earth, and the radifa is another quake that brings the earths to an end. He closes these glosses with fa-Allahu a'lam, and Allah knows best.",
            "bn": "আরও দুটি ব্যাখ্যা আওয়াজের বদলে ঘটনার নাম ধরে বলে। তাবারীর বর্ণনায় ইবন যায়দ বলেন, রাজিফাহ হলো জমিন, আর রাদিফাহ হলো আস-সাআহ, কিয়ামতের মুহূর্ত। বাগাভীর বর্ণনায় আতা বলেন, রাজিফাহ হলো কিয়ামত, আর রাদিফাহ হলো বা'স, মৃতদের ওঠানো। কুরতুবী 'কীলা', অর্থাৎ বলা হয়েছে, এই কথা দিয়ে আরও একটি মত আনেন। রাজিফাহ জমিনকে নাড়িয়ে দেবে, আর রাদিফাহ হলো আরেক ভূকম্পন, যা জমিনগুলোকে নিঃশেষ করে দেবে। এই ব্যাখ্যাগুলো তিনি শেষ করেন 'ফাল্লাহু আ'লাম' বলে, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "These are kept here as the sources keep them, side by side. At-Tabari opens with the second blast as the meaning, records Mujahid's and Ibn Zayd's views under others said, and passes on to the grammar of the oath without a ruling between them. What every gloss shares is the shape the verse itself gives: one thing, then a second that comes behind it. Whether it is named a blast, a quake, the Hour or the raising, the follower arrives, and each name points to the same Day.",
            "bn": "সূত্রগুলো এসব মত যেভাবে পাশাপাশি রেখেছে, এখানেও সেভাবেই রাখা হলো। তাবারী শুরু করেন দ্বিতীয় ফুঁকের অর্থ দিয়ে। তারপর মুজাহিদ আর ইবন যায়দের মত আনেন 'অন্যরা বলেছেন' শিরোনামে। এরপর শপথের ব্যাকরণে চলে যান, এগুলোর মধ্যে কোনো রায় দেন না। সব ব্যাখ্যায় একটা জিনিস মেলে, আর সেটা আয়াতের নিজেরই গড়ন। প্রথমে একটি ঘটনা, তারপর তার পেছনে আরেকটি। নাম ফুঁক হোক, কম্পন হোক, কিয়ামত হোক বা পুনরুত্থান, পেছনেরটা আসবেই। আর প্রতিটি নাম একই দিনের দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gap Between the Two",
          "bn": "দুই ফুঁকের মাঝের ফাঁক"
        },
        "p": [
          {
            "en": "How long lies between them? Qatada, in at-Tabari, says the Prophet ﷺ used to say bainahuma arba'un, between them forty, and the report adds that his companions said: by Allah, he told us no more than that. Al-Baghawi writes forty years in his own voice, and al-Qurtubi gives forty years as a hadith. The narration with the number in Sahih al-Bukhari, 4935, is discussed under 78:18, with Abu Hurayra's refusal to name the unit, and it is not retold here.",
            "bn": "দুই ফুঁকের মাঝে কতটা সময়? তাবারীর বর্ণনায় কাতাদা বলেন, নবী ﷺ বলতেন, বাইনাহুমা আরবাঊন, দুটোর মাঝে চল্লিশ। বর্ণনায় আরও আছে, তাঁর সাহাবিরা বলেছেন, আল্লাহর কসম, এর বেশি তিনি আমাদের বলেননি। বাগাভী নিজের কথায় লেখেন চল্লিশ বছর। কুরতুবী চল্লিশ বছরের কথা হাদিস হিসেবে আনেন। সংখ্যাসহ সহীহ বুখারীর বর্ণনাটি (নম্বর ৪৯৩৫) ৭৮:১৮ আয়াতের আলোচনায় এসেছে। সেখানে আবু হুরায়রা (রাঃ) চল্লিশ দিন, মাস না বছর, তা বলতে রাজি হননি। এখানে তা আর বলা হচ্ছে না।"
          },
          {
            "en": "At-Tabari also brings a long report from Abu Hurayra that counts three blowings of the Horn, of terror, of swooning and of standing, and applies these verses to the terror of the first. Its chain, as at-Tabari prints it, runs through a man and then a man of the Ansar, two narrators left unnamed, so it is not used here. Qatada's further note, introduced with it was mentioned to us, of a rain sent during the forty, is not relied on here either.",
            "bn": "তাবারী আবু হুরায়রা থেকে আরেকটি দীর্ঘ বর্ণনাও আনেন। তাতে শিঙ্গার তিনটি ফুঁকের কথা আছে: ভয়ের ফুঁক, বেহুঁশ হওয়ার ফুঁক আর দাঁড়িয়ে যাওয়ার ফুঁক। বর্ণনাটি এ আয়াতগুলোকে প্রথম ফুঁকের আতঙ্কের সঙ্গে মেলায়। কিন্তু তাবারী যে সনদ দেন, তাতে আছে 'এক ব্যক্তি', তারপর 'আনসারের এক ব্যক্তি'। দুজন বর্ণনাকারীর কারও নাম নেই। তাই বর্ণনাটি এখানে নেওয়া হলো না। কাতাদার আরেকটি কথা আসে 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে: চল্লিশের মধ্যে বৃষ্টি পাঠানোর কথা। সেটার উপরও এখানে ভর করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Woken by Two Words",
          "bn": "দুই শব্দে জেগে ওঠা"
        },
        "p": [
          {
            "en": "One narration attaches to the verse itself. At-Tabari reports from Ubayy ibn Ka'b (RA) that the Messenger of Allah ﷺ recited 79:6 and 79:7 and said: the rajifa has come, followed by the radifa; death has come with what it holds. Ibn Kathir notes that Ahmad and at-Tirmidhi both record it. In Jami' at-Tirmidhi, number 2457, the English on the page reads in full, beginning with the night:",
            "bn": "একটি বর্ণনা সরাসরি এ আয়াতের সঙ্গেই যুক্ত। তাবারী উবাই ইবন কা'ব (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ ৭৯:৬ ও ৭৯:৭ আয়াত তিলাওয়াত করে বললেন: রাজিফাহ এসে গেছে, তার পেছনে রাদিফাহ। মৃত্যু এসে গেছে, সঙ্গে যা আছে তা নিয়ে। ইবন কাসীর জানান, আহমাদ ও তিরমিযী দুজনেই এটি বর্ণনা করেছেন। জামি' তিরমিযী, নম্বর ২৪৫৭-এ পুরো বর্ণনাটি এরকম, শুরু রাতের কথা দিয়ে:"
          },
          {
            "en": "At-Tufail bin Ubayy bin Ka'b narrated from his father who said: \"When a third of the night had passed, the Messenger of Allah ﷺ stood and said: 'O you people! Remember Allah! Remember Allah! The Rajifah is coming, followed by the Radifah, death and what it brings is coming, death and what it brings is coming!'\" Ubayy said: \"I said: 'O Messenger of Allah! Indeed I say very much Salat for you. How much of my Salat should I make for you?' He said: 'As you wish.'\"",
            "bn": "তুফাইল ইবন উবাই ইবন কা'ব তাঁর পিতা থেকে বর্ণনা করেন। তিনি বলেন: \"রাতের এক-তৃতীয়াংশ পার হলে আল্লাহর রাসূল ﷺ উঠে দাঁড়ালেন এবং বললেন: 'হে লোকসকল! আল্লাহকে স্মরণ করো! আল্লাহকে স্মরণ করো! রাজিফাহ আসছে, তার পেছনে রাদিফাহ। মৃত্যু আসছে, সঙ্গে যা আনে তা নিয়ে। মৃত্যু আসছে, সঙ্গে যা আনে তা নিয়ে!'\" উবাই বলেন: \"আমি বললাম: 'হে আল্লাহর রাসূল! আমি আপনার উপর অনেক দরুদ পড়ি। আমার দোয়ার কতটুকু আপনার জন্য রাখব?' তিনি বললেন: 'যতটুকু তুমি চাও।'\""
          },
          {
            "en": "\"[He said:] I said: 'A fourth?' He said: 'As you wish. But if you add more it would be better for you.' I said: 'Then half?' He said: 'As you wish. And if you add more it would be better [for you].' [He said:] I said: 'Then two-thirds?' He said: 'As you wish, but if you add more it would be better for you.' I said: 'Should I make all of my Salat for you?' He said: 'Then your problems would be solved and your sins would be forgiven.'\" At-Tirmidhi grades it hasan.",
            "bn": "\"আমি বললাম: 'এক-চতুর্থাংশ?' তিনি বললেন: 'যতটুকু তুমি চাও। তবে বাড়ালে তোমার জন্যই ভালো।' আমি বললাম: 'তাহলে অর্ধেক?' তিনি বললেন: 'যতটুকু তুমি চাও। তবে বাড়ালে তোমার জন্যই ভালো।' আমি বললাম: 'তাহলে দুই-তৃতীয়াংশ?' তিনি বললেন: 'যতটুকু তুমি চাও। তবে বাড়ালে তোমার জন্যই ভালো।' আমি বললাম: 'আমার পুরো দোয়াটাই কি আপনার জন্য করে দেব?' তিনি বললেন: 'তাহলে তোমার দুশ্চিন্তা দূর হবে, আর তোমার গুনাহ মাফ করা হবে।'\" তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "The hour differs across the routes. The Arabic of at-Tirmidhi on the page consulted here reads thulutha al-layl, two thirds of the night, though the English beside it says a third; Ibn Kathir, quoting at-Tirmidhi, has a third; al-Qurtubi and al-Baghawi, by other routes, a quarter. The call itself does not change. Ubayy's question, in the Arabic, is about the salat he sends upon the Prophet ﷺ, 'alayka, and how much of his own salat to give to it.",
            "bn": "কোন প্রহরে, তা নিয়ে সূত্রগুলোতে ভিন্নতা আছে। যে পাতা দেখা হয়েছে, তাতে তিরমিযীর আরবি পাঠে আছে সুলুসাল লাইল, রাতের দুই-তৃতীয়াংশ। অথচ পাশের ইংরেজিতে লেখা এক-তৃতীয়াংশ। ইবন কাসীর তিরমিযী থেকে উদ্ধৃত করতে গিয়ে বলেন এক-তৃতীয়াংশ। কুরতুবী আর বাগাভী অন্য সূত্রে বলেন এক-চতুর্থাংশ। ডাকটা কিন্তু সব বর্ণনায় একই। আরবি পাঠে উবাইয়ের প্রশ্নটা নবী ﷺ-এর উপর দরুদ নিয়ে, আলাইকা, অর্থাৎ আপনার উপর। নিজের দোয়ার কতটুকু তিনি সেই দরুদে দেবেন, সেটাই তাঁর জিজ্ঞাসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, With All It Holds",
          "bn": "মৃত্যু, তার সবকিছু নিয়ে"
        },
        "p": [
          {
            "en": "The words of the call reward slow reading. The Prophet ﷺ takes the two nouns of 79:6 and 79:7 and puts them in a sentence of his own, ja'at ar-rajifa, in the past form of the verb, which the English page renders is coming. Then he sets beside it a third clause that belongs to each listener: ja'a al-mawtu bima fih, death has come with what is in it. The verse speaks of the end of all creation. The call carries it to the edge of each sleeper's bed.",
            "bn": "ডাকের কথাগুলো ধীরে পড়লে আরও খোলে। নবী ﷺ ৭৯:৬ আর ৭৯:৭ আয়াতের দুটি বিশেষ্য নিয়ে নিজের একটি বাক্য গড়েন: জাআতির রাজিফাহ। আরবিতে ক্রিয়াটি অতীত রূপে, ইংরেজি পাতায় তার অনুবাদ 'আসছে'। তারপর পাশে বসান তৃতীয় একটি কথা, যা প্রত্যেক শ্রোতার নিজের: জাআল মাওতু বিমা ফীহ, মৃত্যু এসে গেছে, তার ভেতরে যা আছে সব নিয়ে। আয়াতটি গোটা সৃষ্টির শেষের কথা বলে। আর ডাকটি সেই কথাকে নিয়ে আসে প্রতিটি ঘুমন্ত মানুষের বিছানার পাশে।"
          },
          {
            "en": "He made the call at night, with a third, two thirds or a quarter of it gone, by the routes quoted. And he called people to remember Allah, twice, before naming what was coming. That order is worth keeping: the reminder of death comes wrapped in a summons to dhikr, not left to stand as fear alone. In the same report Ubayy then asks how to spend his own prayers, and is told that giving all of them to the salat upon the Prophet ﷺ would answer his worry and bring forgiveness.",
            "bn": "ডাকটা এসেছিল রাতে, সূত্রভেদে রাতের এক-তৃতীয়াংশ, দুই-তৃতীয়াংশ বা এক-চতুর্থাংশ পার হওয়ার পর। আর কী আসছে তা বলার আগে তিনি দুবার আল্লাহকে স্মরণ করতে ডেকেছেন। এই ক্রমটা মনে রাখার মতো। মৃত্যুর কথা এখানে শুধু ভয় হয়ে দাঁড়িয়ে থাকে না, তা আসে জিকিরের ডাকের ভেতরে মোড়ানো হয়ে। একই বর্ণনায় এরপর উবাই জানতে চান, নিজের দোয়া তিনি কীভাবে ভাগ করবেন। জবাব পান, পুরোটাই যদি নবী ﷺ-এর উপর দরুদে দেন, তাহলে তাঁর দুশ্চিন্তা দূর হবে, গুনাহ মাফ হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the First Sounds",
          "bn": "প্রথম ফুঁক বাজার আগে"
        },
        "p": [
          {
            "en": "The verse is two words and holds no command. It does not tell the listener to do anything; it says that the second follows the first. In the plainest reading the sources give, the first ends life and the second returns it for the reckoning the Muyassar names. Every human life is lived before the first. That is the only time in which anything can be prepared, and the verse leaves no room for the second to be missed.",
            "bn": "আয়াতটি দুই শব্দের, তাতে কোনো আদেশ নেই। শ্রোতাকে কিছু করতে বলে না। শুধু জানায়, প্রথমটির পেছনে দ্বিতীয়টি আসে। সূত্রগুলোর সবচেয়ে সরল পাঠে প্রথম ফুঁক জীবন শেষ করে, আর দ্বিতীয়টি তা ফিরিয়ে দেয় সেই হিসাবের জন্য, যার কথা মুয়াসসার বলে। প্রতিটি মানুষের জীবন কাটে প্রথম ফুঁকের আগে। প্রস্তুতি নেওয়ার সময় শুধু এটুকুই। আর দ্বিতীয়টি ফসকে যাওয়ার কোনো ফাঁক আয়াত রাখে না।"
          },
          {
            "en": "The verses after it turn to the people of that day, and they belong to another page. This one asks something simpler: whether the listener believes the follower will follow. The night call shows what that belief looks like in a life. It wakes; it remembers Allah, twice over; it names death as near and not as a far-off event; and then, as Ubayy did, it asks what to do with the time still in hand.",
            "bn": "এর পরের আয়াতগুলো সেদিনের মানুষের কথায় যায়, সেগুলোর আলোচনা আলাদা। এ আয়াত জানতে চায় আরও সহজ একটা কথা। শ্রোতা কি বিশ্বাস করে যে পেছনেরটা আসবেই? রাতের সেই ডাক দেখিয়ে দেয়, জীবনে এ বিশ্বাসের চেহারা কেমন। সে জেগে ওঠে। দুবার করে আল্লাহকে স্মরণ করে। মৃত্যুকে দূরের ঘটনা না ভেবে কাছের বলে চেনে। তারপর উবাইয়ের মতো জিজ্ঞেস করে, হাতে যে সময়টুকু আছে, তা দিয়ে কী করব।"
          }
        ]
      }
    ]
  },
  "79:10": {
    "sections": [
      {
        "h": {
          "en": "Five Words in the Deniers' Mouths",
          "bn": "অস্বীকারকারীদের মুখে পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Yaquluna a-inna la-mardududuna fi al-hafira: they say, will we really be returned to al-hafira? The verse is five Arabic words, and each of them belongs to people being quoted. It follows two verses about a Day: hearts that Day trembling, their eyes cast down. Then the scene turns to what these same people say now. As-Sa'di says the speakers are the disbelievers in this world, speaking by way of denial.",
            "bn": "ইয়াকূলূনা আইন্না লামারদূদূনা ফিল হাফিরাহ: তারা বলে, আমাদের কি সত্যিই আল-হাফিরায় ফিরিয়ে নেওয়া হবে? আয়াতটি আরবিতে পাঁচটি শব্দ, আর প্রতিটি শব্দই এমন লোকদের, যাদের কথা এখানে উদ্ধৃত হচ্ছে। এর ঠিক আগের দুই আয়াতে এক দিনের ছবি: সেদিন হৃদয় কাঁপবে, দৃষ্টি নত থাকবে। তারপরই দৃশ্য ঘুরে যায় এই লোকেরা এখন কী বলে, সেদিকে। সা'দী বলেন, বক্তারা হলো দুনিয়ার কাফিররা, আর কথাটা তারা বলে মিথ্যা প্রতিপন্ন করার জন্য।"
          },
          {
            "en": "At-Tabari names them: those who deny the resurrection, from the idolaters of Quraysh, who answer this way when told that they will be raised after death. Ibn Kathir has the idolaters of Quraysh and whoever says what they said in denying the return. Al-Baghawi keeps it general: those who deny the resurrection. The question is built with a-inna and the emphatic la, a firm statement turned into a question. Al-Qurtubi says they spoke denying and marvelling, and sets their words beside another saying of theirs: will we really be raised as a new creation?",
            "bn": "তাবারী তাদের পরিচয় দেন: কুরাইশের মুশরিকদের মধ্যে যারা পুনরুত্থান অস্বীকার করত, মৃত্যুর পর আবার ওঠানো হবে শুনলে তারা এভাবেই জবাব দিত। ইবন কাসীরের কথায়, কুরাইশের মুশরিকরা এবং ফিরে আসাকে অস্বীকার করতে গিয়ে যারা তাদের মতো কথা বলে। বাগাভী কথাটা সাধারণ রাখেন: পুনরুত্থান অস্বীকারকারীরা। প্রশ্নটা গড়া হয়েছে আইন্না আর জোর দেওয়ার লাম দিয়ে। জোরালো এক দাবিকে যেন প্রশ্ন বানিয়ে ফিরিয়ে দেওয়া হচ্ছে। কুরতুবী বলেন, তারা কথাটা বলেছিল অস্বীকার আর বিস্ময় নিয়ে। পাশে তিনি রাখেন তাদেরই আরেকটি কথা: আমাদের কি সত্যিই নতুন সৃষ্টি হিসেবে ওঠানো হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Back Along One's Own Tracks",
          "bn": "নিজের পায়ের ছাপ ধরে পেছনে"
        },
        "p": [
          {
            "en": "At-Tabari's own explanation comes first: will we be returned to our former state before death, coming back alive as we were before we perished? He takes it from an Arab expression, raja'a fulan 'ala hafiratihi, so-and-so went back on his hafira, meaning he returned the way he came. He cites a line of verse: back to al-hafira, with baldness and grey hair? God forbid such folly and recklessness. Al-Qurtubi gives the line as recited by Ibn al-A'rabi and glosses it: am I to go back to the courting of my youth after I have gone grey and bald?",
            "bn": "তাবারী প্রথমে নিজের ব্যাখ্যা দেন: মৃত্যুর আগে আমরা যে অবস্থায় ছিলাম, আমাদের কি সেখানে ফিরিয়ে নেওয়া হবে, ধ্বংস হওয়ার আগে যেমন জীবিত ছিলাম তেমন? অর্থটা তিনি নেন আরবদের এক কথা থেকে: রাজাআ ফুলানুন আলা হাফিরাতিহি, অমুক তার হাফিরার উপর ফিরে গেল, মানে যে পথে এসেছিল সে পথেই ফিরল। প্রমাণ হিসেবে তিনি এক কবিতার চরণ আনেন: টাক আর পাকা চুল নিয়ে আবার সেই হাফিরায়? এমন নির্বুদ্ধিতা আর চপলতা থেকে আল্লাহর আশ্রয়। কুরতুবী চরণটি ইবনুল আরাবীর আবৃত্তি বলে উল্লেখ করেন এবং ব্যাখ্যা দেন: চুল পেকে মাথায় টাক পড়ার পর আমি কি আবার যৌবনের প্রেম-খেলায় ফিরে যাব?"
          },
          {
            "en": "At-Tabari then gives the early glosses with their chains. Ibn Abbas, in one chain, says al-hafira means life; in another he explains the verse as: shall we live after our death and be raised from this place of ours? Qatada, in two chains, says: shall we be raised as a new creation? A report from Muhammad ibn Qays or Muhammad ibn Ka'b al-Qurazi, the narrator unsure which, says: into life. As-Suddi says the same. At-Tabari adds that the people of interpretation spoke along the lines he gave.",
            "bn": "এরপর তাবারী সনদসহ প্রথম যুগের ব্যাখ্যাগুলো তুলে ধরেন। এক সনদে ইবন আব্বাস (রাঃ) বলেন, আল-হাফিরা মানে জীবন। আরেক সনদে তিনি আয়াতের অর্থ করেন এভাবে: মৃত্যুর পর আমরা কি আবার বাঁচব, আর আমাদের এই জায়গা থেকে কি আমাদের ওঠানো হবে? কাতাদা দুই সনদে বলেন: আমাদের কি নতুন সৃষ্টি হিসেবে ওঠানো হবে? মুহাম্মাদ ইবন কায়স অথবা মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে একটি বর্ণনা আছে, কোনজন তা নিয়ে বর্ণনাকারী নিশ্চিত নন: জীবনে ফেরা। সুদ্দীও একই কথা বলেন। তাবারী যোগ করেন, ব্যাখ্যাকারেরা তাঁর দেওয়া অর্থের কাছাকাছি কথাই বলেছেন।"
          },
          {
            "en": "Al-Baghawi words it as a return to the first condition and the beginning of the matter, so that we become alive after death as we were. Among the Arabs, he says, al-hafira is a name for the start of a thing, its first point. Al-Qurtubi credits Qatada with the same expression and the same sense: he returned from where he came. The Muyassar puts it most simply: will we be returned, after our death, to what we were, living on the earth? The picture underneath is a road, and someone at its end turned back to where it began.",
            "bn": "বাগাভীর ভাষায়, প্রথম অবস্থা আর শুরুর দিকে ফেরা, যাতে মৃত্যুর পর আমরা আগের মতো জীবিত হয়ে উঠি। তিনি বলেন, আরবদের কাছে আল-হাফিরা কোনো কিছুর শুরু, তার প্রথম বিন্দুর নাম। কুরতুবী একই প্রবাদ আর একই অর্থ কাতাদার নামে উল্লেখ করেন: যেখান থেকে এসেছিল, সেখানে ফিরে গেল। মুয়াসসার সবচেয়ে সহজ করে বলে: মৃত্যুর পর আমরা পৃথিবীতে যেমন জীবিত ছিলাম, আমাদের কি তেমন অবস্থায় ফিরিয়ে আনা হবে? সব ব্যাখ্যার নিচে একটা ছবি আছে: একটা পথ, আর পথের শেষে পৌঁছে যাকে আবার শুরুর জায়গায় ফিরিয়ে দেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Payment at the First Word",
          "bn": "প্রথম কথাতেই দাম মেটানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more of the word's uses. There is a proverb, an-naqd 'inda al-hafira, payment at al-hafira, and he reports Ya'qub's explanation of it: at the first word, the moment the bargain is struck. People also say that two parties met and fought 'inda al-hafira, at the very first moment of meeting. In each use al-hafira is the starting point of something. Al-Qurtubi brings the proverb to explain the word, and does not read the verse as being about trade.",
            "bn": "কুরতুবী শব্দটির আরও কিছু ব্যবহার জড়ো করেন। একটি প্রবাদ আছে: আন-নাকদু ইন্দাল হাফিরা, দাম মেটানো হাফিরাতে। ইয়াকুবের ব্যাখ্যা তিনি উল্লেখ করেন: প্রথম কথাতেই, দরদাম মিটে যাওয়ার মুহূর্তে। আরবরা আরও বলে, দুই দল মুখোমুখি হয়ে হাফিরাতেই লড়াই শুরু করল, মানে দেখা হওয়ার প্রথম মুহূর্তেই। প্রতিটি ব্যবহারে আল-হাফিরা কোনো কিছুর সূচনাবিন্দু। প্রবাদটি কুরতুবী আনেন শব্দের অর্থ বোঝাতে। আয়াতটিকে তিনি কেনাবেচার কথা হিসেবে পড়েন না।"
          },
          {
            "en": "He then records, under it is said, that al-hafira is al-'ajila, the life close at hand: will we be returned to this world and become alive as we were? A poet's line is cited for it: I have sworn never to forget you, so know it, until people are returned in al-hafira. And he reports Ibn Abbas: al-hafira, in the speech of the Arabs, is this world. On these glosses the deniers' question is whether the story can loop from its end back to its first page, and they assume it cannot.",
            "bn": "এরপর তিনি 'বলা হয়' কথাটি দিয়ে উল্লেখ করেন, আল-হাফিরা মানে আল-আজিলা, হাতের কাছের এই জীবন: আমাদের কি দুনিয়ায় ফিরিয়ে এনে আগের মতো জীবিত করা হবে? এর পক্ষে এক কবির চরণ আনা হয়: শপথ করেছি তোমাদের কখনো ভুলব না, জেনে রেখো, যতদিন না মানুষকে হাফিরায় ফিরিয়ে আনা হয়। তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: আরবদের ভাষায় আল-হাফিরা মানে দুনিয়া। এসব ব্যাখ্যা ধরলে অস্বীকারকারীদের প্রশ্ন দাঁড়ায় এই: কাহিনির শেষ পাতা থেকে কি আবার প্রথম পাতায় ফেরা যায়? তাদের ধারণা, যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Dug Open for Graves",
          "bn": "কবরের জন্য খোঁড়া মাটি"
        },
        "p": [
          {
            "en": "A second reading takes the word from hafr, digging. At-Tabari reports that others said al-hafira is the dug earth in which their graves were dug. They read the active form with a passive sense, as in min ma'in dafiq, from fluid poured out, in 86:6, where dafiq means poured. He gives Mujahid's words in two chains: the earth; we are raised as a new creation. Al-Qurtubi gives the same reading, hafira in the sense of mahfura, dug, and compares 'ishatin radiya, a pleasing life, where the active form also carries a passive meaning.",
            "bn": "দ্বিতীয় একটি ব্যাখ্যা শব্দটিকে নেয় হাফর, মানে খোঁড়া থেকে। তাবারী জানান, অন্যরা বলেছেন: আল-হাফিরা সেই খোঁড়া মাটি, যেখানে তাদের কবর খোঁড়া হয়েছিল। কর্তৃবাচক রূপকে তারা কর্মবাচক অর্থে পড়েছেন, যেমন ৮৬:৬ আয়াতে মিন মাইন দাফিক, সবেগে নির্গত পানি থেকে, যেখানে দাফিক মানে যা ঢেলে দেওয়া হয়। দুই সনদে তিনি মুজাহিদের কথা আনেন: মাটি; আমাদের নতুন সৃষ্টি হিসেবে ওঠানো হবে। কুরতুবীও এই ব্যাখ্যা দেন: হাফিরা মানে মাহফূরা, খোঁড়া। তুলনা করেন ঈশাতির রাদিয়ার সঙ্গে, সন্তোষজনক জীবন, যেখানেও কর্তৃবাচক রূপ কর্মবাচক অর্থ বহন করে।"
          },
          {
            "en": "In al-Qurtubi the sense becomes: will we be returned alive in our graves? He credits it to Mujahid, al-Khalil and al-Farra'. Ibn Kathir gives only this reading. Al-hafira, he says, is the graves, and he credits that to Mujahid. The deniers thought resurrection far-fetched once they had gone into the graves, after their bodies were torn apart and their bones broken down and rotted. Ibn Kathir's al-hafira is the place a body ends up, where at-Tabari's is the life a person started from.",
            "bn": "কুরতুবীর কাছে অর্থ দাঁড়ায়: আমাদের কি কবরের ভেতরেই আবার জীবিত করা হবে? তিনি এ মত মুজাহিদ, খলীল আর ফাররার নামে উল্লেখ করেন। ইবন কাসীর কেবল এই ব্যাখ্যাটিই দেন। তাঁর কথায় আল-হাফিরা মানে কবর, আর এ কথা তিনি মুজাহিদের নামে বলেন। কবরে চলে যাওয়ার পর, দেহ ছিন্নভিন্ন হয়ে হাড় ভেঙে পচে যাওয়ার পর আবার ওঠানোকে অস্বীকারকারীরা অসম্ভব মনে করত। ইবন কাসীরের আল-হাফিরা তাই দেহের শেষ ঠিকানা। আর তাবারীর আল-হাফিরা সেই জীবন, যেখান থেকে মানুষ যাত্রা শুরু করেছিল।"
          },
          {
            "en": "Two more glosses come under it is said. Al-Qurtubi and al-Baghawi both record that the earth is called hafira because it is where hooves, hawafir, rest; al-Qurtubi notes that the foot is likewise called ard because it stands on the earth. The meaning, in al-Baghawi: will we be returned to the earth and raised as a new creation, walking on it? Al-Qurtubi also records Abu Haywa reading a shorter form of the word, without its alif, and a gloss on that form under it is said: earth gone foul with the bodies of its dead, from an expression for teeth decaying at the root.",
            "bn": "'বলা হয়' কথাটি দিয়ে আরও দুটি ব্যাখ্যা আসে। কুরতুবী ও বাগাভী দুজনেই উল্লেখ করেন, মাটিকে হাফিরা বলা হয় কারণ সেখানে খুর, হাওয়াফির, এসে থামে। কুরতুবী আরও বলেন, একইভাবে পা-কেও আরদ বলা হয়, কারণ তা মাটির উপর থাকে। বাগাভীর ভাষায় অর্থ: আমাদের কি মাটিতে ফিরিয়ে এনে নতুন সৃষ্টি হিসেবে ওঠানো হবে, যাতে আমরা তার উপর হাঁটি? কুরতুবী আবু হাইওয়ার একটি কিরাআতও উল্লেখ করেন, যেখানে শব্দটি আলিফ ছাড়া ছোট রূপে পড়া হয়েছে। সেই রূপের একটি ব্যাখ্যাও তিনি 'বলা হয়' দিয়ে আনেন: মৃতদের দেহে দুর্গন্ধময় হয়ে ওঠা মাটি। এটি এসেছে গোড়া থেকে দাঁত পচে যাওয়ার একটি আরবি কথা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Listed Among the Fire's",
          "bn": "আগুনের নামগুলোর একটি"
        },
        "p": [
          {
            "en": "A third reading is far darker. At-Tabari reports Ibn Zayd: al-hafira is the Fire. Ibn Zayd recited the next verse, that would then be a losing return, and said: how many names it has! It is the Fire, al-Jahim, Saqar, Jahannam, al-Hawiya, al-Hafira, Laza and al-Hutama. Al-Baghawi records Ibn Zayd's view in one line. Al-Qurtubi gives it too and adds that Muqatil and Zayd ibn Aslam said al-hafira is one of the names of the Fire.",
            "bn": "তৃতীয় ব্যাখ্যাটি অনেক বেশি ভয়ের। তাবারী ইবন যায়দের কথা আনেন: আল-হাফিরা মানে জাহান্নামের আগুন। ইবন যায়দ পরের আয়াতটি পড়েন, তাহলে তো সেটা হবে লোকসানের ফেরা, তারপর বলেন: এর কত নাম! আন-নার, আল-জাহীম, সাকার, জাহান্নাম, আল-হাবিয়া, আল-হাফিরা, লাযা আর আল-হুতামা। বাগাভী ইবন যায়দের মতটি এক বাক্যে উল্লেখ করেন। কুরতুবীও এটি আনেন এবং যোগ করেন, মুকাতিল ও যায়দ ইবন আসলাম বলেছেন আল-হাফিরা আগুনের নামগুলোর একটি।"
          },
          {
            "en": "On the next verse, at-Tabari reports Ibn Zayd again: what return could be more of a loss? They were brought to life and then went to the Fire, so it was a return of evil. Read this way, the deniers' own word names where such a return would lead. The commentators do not rank the readings alike. At-Tabari, al-Qurtubi and al-Baghawi lead with the first state; Ibn Kathir gives only the graves; the Fire is recorded from Ibn Zayd and others. This article leaves them side by side.",
            "bn": "পরের আয়াতের আলোচনায় তাবারী আবার ইবন যায়দের কথা আনেন: এর চেয়ে বড় লোকসানের ফেরা আর কী হতে পারে? তাদের জীবিত করা হলো, তারপর তারা গেল আগুনে। ফেরাটা তাই হলো মন্দ ফেরা। এভাবে পড়লে অস্বীকারকারীদের নিজেদের শব্দটিই বলে দেয়, এমন ফেরা কোথায় গিয়ে শেষ হবে। মুফাসসিররা অবশ্য ব্যাখ্যাগুলোকে একই ক্রমে সাজান না। তাবারী, কুরতুবী ও বাগাভী শুরু করেন প্রথম অবস্থা দিয়ে। ইবন কাসীর কেবল কবরের কথা বলেন। আর আগুনের ব্যাখ্যাটি এসেছে ইবন যায়দ ও আরও কয়েকজনের কাছ থেকে। এই লেখা কোনো একটির পক্ষ না নিয়ে সবগুলো পাশাপাশি রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hollow Bones and a Bad Bargain",
          "bn": "ফাঁপা হাড় আর লোকসানের সওদা"
        },
        "p": [
          {
            "en": "The question runs on into 79:11: even when we are nakhira bones? At-Tabari reports that the readers of Madina, the Hijaz and Basra read nakhira, meaning decayed, while the readers of Kufa read nakhira with an alif, meaning hollow, so that the winds whistle through them as they pass. He judged the form without the alif the more eloquent, yet preferred the other, to match the verse endings around it. Ibn Kathir reports Ibn Abbas: it is the bone when it has decayed and the wind enters it.",
            "bn": "প্রশ্নটা গড়িয়ে যায় ৭৯:১১ আয়াতে: আমরা যখন নাখিরা হাড় হয়ে যাব, তখনো? তাবারী জানান, মদীনা, হিজায আর বসরার কারীরা পড়েছেন নাখিরা, মানে পচে যাওয়া। কুফার কারীরা পড়েছেন আলিফসহ নাখিরা, মানে ফাঁপা, যার ভেতর দিয়ে বাতাস বয়ে যাওয়ার সময় শিস কাটে। তাঁর মতে আলিফ ছাড়া রূপটি বেশি বিশুদ্ধ, তবু আশপাশের আয়াতের শেষের সঙ্গে মেলাতে তিনি অন্যটিকেই বেশি পছন্দ করেন। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: এ সেই হাড়, যা পচে গেছে আর যার ভেতরে বাতাস ঢোকে।"
          },
          {
            "en": "Then 79:12: they say, that would then be a losing return. At-Tabari takes it word by word: tilka, that return to life after death; idhan, now; karra, a return; khasira, ghabina, a deal in which a person is cheated. Ibn Kathir reports Muhammad ibn Ka'b: Quraysh said, if Allah brings us to life after we die, we will surely be losers. As-Sa'di says they thought it far-fetched that Allah would raise them after they had become crumbled bones, out of ignorance of His power and boldness against Him. The answer follows in 79:13 and 79:14, treated in its own article.",
            "bn": "তারপর ৭৯:১২: তারা বলে, তাহলে তো সেটা হবে লোকসানের ফেরা। তাবারী প্রতিটি শব্দ খুলে বলেন: তিলকা মানে মৃত্যুর পর জীবিত হয়ে সেই ফেরা; ইযান মানে এখন; কাররা মানে ফেরা; খাসিরা মানে গাবিনা, যে কারবারে মানুষ ঠকে যায়। ইবন কাসীর মুহাম্মাদ ইবন কা'বের কথা আনেন: কুরাইশ বলেছিল, মরার পর আল্লাহ যদি আমাদের জীবিত করেন, তাহলে আমরা নিশ্চয়ই ক্ষতিগ্রস্ত হব। সা'দী বলেন, গুঁড়ো হাড় হয়ে যাওয়ার পর আল্লাহ তাদের ওঠাবেন, এ কথা তারা অসম্ভব ভেবেছিল তাঁর ক্ষমতা সম্পর্কে অজ্ঞতা আর তাঁর বিরুদ্ধে দুঃসাহস থেকে। জবাব আসে ৭৯:১৩ ও ৭৯:১৪ আয়াতে, যার আলোচনা আলাদা লেখায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth Told to Gather",
          "bn": "মাটিকে জড়ো করার আদেশ"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted attaches a hadith of the Prophet ﷺ or a cause of revelation to this verse. A narration in Sahih al-Bukhari, number 3481, not linked to the verse by al-Bukhari or by these commentators, meets the same doubt. In al-Bukhari's wording: Narrated Abu Huraira: The Prophet ﷺ said, \"A man used to do sinful deeds, and when death came to him, he said to his sons, 'After my death, burn me and then crush me, and scatter the powder in the air, for by Allah, if Allah has control over me, He will give me such a punishment as He has never given to anyone else.'",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস বা নাযিলের কোনো প্রেক্ষাপট জোড়ে না। সহীহ বুখারীর ৩৪৮১ নম্বর বর্ণনাটি বুখারী নিজে বা এই মুফাসসিররা আয়াতের সঙ্গে যুক্ত করেননি, তবু একই সংশয়ের মুখোমুখি দাঁড়ায়। বুখারীর ভাষায়: আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"এক লোক গুনাহের কাজ করত। মৃত্যু যখন উপস্থিত হলো, সে ছেলেদের বলল, 'আমি মারা গেলে আমাকে পুড়িয়ে ফেলবে, তারপর পিষে গুঁড়ো করবে, তারপর বাতাসে উড়িয়ে দেবে। আল্লাহর কসম, আল্লাহ যদি আমাকে ধরতে পারেন, তাহলে এমন শাস্তি দেবেন যা আর কাউকে দেননি।'"
          },
          {
            "en": "The narration continues: \"When he died, his sons did accordingly. Allah ordered the earth saying, 'Collect what you hold of his particles.' It did so, and behold! There he was (the man) standing. Allah asked (him), 'What made you do what you did?' He replied, 'O my Lord! I was afraid of You.' So Allah forgave him.\" Another narrator said \"The man said, Fear of You, O Lord!\" The report is in al-Bukhari's Sahih, and the page adds no further grading.",
            "bn": "বর্ণনাটি এগিয়ে চলে: \"সে মারা গেলে তার সঙ্গে তা-ই করা হলো। আল্লাহ মাটিকে আদেশ করলেন, 'তোমার মধ্যে তার যা কিছু আছে, জড়ো করো।' মাটি তা-ই করল, আর দেখা গেল সে দাঁড়িয়ে আছে। আল্লাহ জিজ্ঞেস করলেন, 'কিসে তোমাকে এ কাজ করতে বাধ্য করল?' সে বলল, 'হে আমার রব, আপনার ভয়।' তখন আল্লাহ তাকে ক্ষমা করে দিলেন।\" অন্য এক বর্ণনাকারী বলেছেন, লোকটি বলেছিল: 'হে রব, আপনার ভয়ে।' বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, পৃষ্ঠাটি আলাদা কোনো মান উল্লেখ করেনি।"
          },
          {
            "en": "The deniers in 79:10 and 79:11 ask whether anything can come back from crumbled bones. In this narration a body is burnt, ground and scattered on the wind, and one command to the earth gathers it. The narration says nothing about this verse, and this article builds no ruling on it. It does show, in the Prophet's ﷺ own words as al-Bukhari records them, that how little remains of a body places no limit on its return.",
            "bn": "৭৯:১০ ও ৭৯:১১ আয়াতের অস্বীকারকারীরা জানতে চায়, গুঁড়ো হাড় থেকে কিছু কি ফিরে আসতে পারে? এই বর্ণনায় একটি দেহকে পুড়িয়ে, পিষে বাতাসে ছড়িয়ে দেওয়া হয়েছে, আর মাটির প্রতি একটিমাত্র আদেশে তা আবার জড়ো হয়েছে। বর্ণনাটি এই আয়াত নিয়ে কিছু বলে না, আর এই লেখাও এর উপর কোনো বিধান দাঁড় করাচ্ছে না। তবে বুখারী নবী ﷺ-এর যে কথা লিপিবদ্ধ করেছেন, তা দেখিয়ে দেয়: দেহের কতটুকু অবশিষ্ট আছে, তাতে ফিরে আসার পথে কোনো সীমা তৈরি হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Question, Asked Honestly",
          "bn": "তাদের প্রশ্ন, সৎভাবে করা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what a group of deniers said, people at-Tabari and Ibn Kathir identify as the idolaters of Quraysh, and it describes only what the text describes. It licenses nothing against any living person or community, and gives no one a label to pin on a neighbour, a relative or a stranger who has doubts. The Qur'an quotes their words in order to answer them, and the answer that follows is about Allah's power to bring back, not about the speakers' worth.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একদল অস্বীকারকারীর কথা জানায়, তাবারী ও ইবন কাসীর যাদের কুরাইশের মুশরিক বলে চিহ্নিত করেন। পাঠ যতটুকু বর্ণনা করে, আয়াতটি ততটুকুই বলে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। সংশয়ে থাকা প্রতিবেশী, আত্মীয় বা অচেনা কারও গায়ে লাগানোর কোনো তকমাও এখানে নেই। কুরআন তাদের কথা উদ্ধৃত করেছে জবাব দেওয়ার জন্য, আর পরের জবাবটি আল্লাহর ফিরিয়ে আনার ক্ষমতা নিয়ে, বক্তাদের মূল্য নিয়ে নয়।"
          },
          {
            "en": "The question itself is worth borrowing. In its first sense al-hafira is the road a person came by, the life lived before death. A reader can ask, without scorn, what that road holds: which words, which debts, which kindnesses left half done. The deniers in 79:12 feared the return would be a loss; for a person still on the road, whether it is a loss is not yet settled. That is the mercy hidden inside a mocking question.",
            "bn": "প্রশ্নটা নিজের জন্য ধার নেওয়া যায়। প্রথম অর্থে আল-হাফিরা সেই পথ, যে পথে মানুষ এসেছে, মৃত্যুর আগের সেই জীবন। পাঠক তাচ্ছিল্য ছাড়া নিজেকে জিজ্ঞেস করতে পারেন: এই পথে কী কী পড়ে আছে? কোন কথা, কোন দেনা, কোন অর্ধেক করে রাখা নেক কাজ? ৭৯:১২ আয়াতে অস্বীকারকারীরা ভেবেছিল ফেরাটা হবে লোকসানের। কিন্তু যে এখনো পথের উপর আছে, তার বেলায় লোকসান হবে কি না, সে হিসাব এখনো চূড়ান্ত হয়নি। ঠাট্টার এক প্রশ্নের ভেতরে লুকিয়ে থাকা রহমত এটাই।"
          }
        ]
      }
    ]
  },
  "79:14": {
    "sections": [
      {
        "h": {
          "en": "One Cry, Then the Open Ground",
          "bn": "এক ধমক, তারপর খোলা ময়দান"
        },
        "p": [
          {
            "en": "Fa-idha hum bis-sahira: and then, all at once, they are at the sahira. The verse is three Arabic words: fa-idha, hum, and bis-sahira, a single noun carrying the preposition bi and the definite article. The fa ties it to the verse before, fa-innama hiya zajratun wahida, it is only one cry, and idha marks what happens suddenly. Al-Muyassar reads the two verses as one sentence: it is only a single blast, and then they are alive on the face of the earth, after they had been in its belly.",
            "bn": "ফা-ইযা হুম বিস-সাহিরা: আর তখনই, হঠাৎ, তারা সাহিরায়। আয়াতটি আরবিতে তিনটি শব্দের: ফা-ইযা, হুম আর বিস-সাহিরা। শেষেরটি একটিমাত্র বিশেষ্য, যার সঙ্গে জুড়ে আছে 'বি' অব্যয় আর নির্দিষ্টবাচক 'আল'। 'ফা' আয়াতটিকে বেঁধে দেয় আগের আয়াতের সঙ্গে: ফা-ইন্নামা হিয়া যাজরাতুন ওয়াহিদা, ওটা তো কেবল একটা ধমক। আর 'ইযা' বোঝায় যা হঠাৎ ঘটে যায়। মুয়াসসার দুই আয়াতকে এক বাক্য হিসেবে পড়ে: ওটা কেবল একটা ফুঁক, তারপরই তারা জীবিত হয়ে জমিনের উপরে, অথচ এতদিন ছিল তার পেটের ভেতরে।"
          },
          {
            "en": "The cry answers a question. In 79:10 to 79:12 the Qur'an reports what the deniers say: will we really be returned to our former state, even when we have become rotted bones? That, they say, would be a losing return. Those are their words, reported as theirs. Qatada, in at-Tabari's chain, explains the reply: when the resurrection seemed far away in the people's eyes, Allah said that it is only one cry, and then they are at the sahira, on the top of the earth after being inside it.",
            "bn": "ধমকটা আসলে একটা প্রশ্নের জবাব। ৭৯:১০ থেকে ৭৯:১২ আয়াতে কুরআন অস্বীকারকারীদের কথা তুলে ধরে: আমাদের কি সত্যিই আগের অবস্থায় ফিরিয়ে আনা হবে, পচা-গলা হাড় হয়ে যাওয়ার পরেও? তারা বলে, তাহলে তো সে ফেরা হবে সর্বনাশের ফেরা। কথাগুলো তাদের, কুরআন সেগুলো তাদের কথা হিসেবেই বলেছে। তাবারীর সনদে কাতাদা জবাবটা ব্যাখ্যা করেন। লোকদের চোখে পুনরুত্থান যখন বহু দূরের ব্যাপার মনে হলো, আল্লাহ বললেন, ওটা তো কেবল একটা ধমক, আর তখনই তারা সাহিরায়, অর্থাৎ মাটির ভেতরে থাকার পর মাটির উপরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Pronoun Gathers",
          "bn": "'তারা' বলতে কারা"
        },
        "p": [
          {
            "en": "The commentators differ over who hum, they, are. At-Tabari keeps the pronoun on the speakers of the verses before: these deniers of the resurrection, who marvelled at Allah bringing them back to life after death, out of denial of it, are then at the sahira. Al-Qurtubi widens it: hum means al-khala'iq ajma'un, all created beings together. As-Sa'di says the same: all creatures, on the face of the earth, standing and looking, and Allah gathers them, judges between them with His just ruling, and repays them.",
            "bn": "'হুম', অর্থাৎ 'তারা' বলতে কাদের বোঝানো হয়েছে, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী সর্বনামটিকে রাখেন আগের আয়াতগুলোর বক্তাদের উপর। তাঁর মতে এরা সেই পুনরুত্থান-অস্বীকারকারী, মৃত্যুর পর আল্লাহ তাদের আবার জীবিত করবেন শুনে যারা অবিশ্বাসে অবাক হতো। তারাই তখন সাহিরায়। কুরতুবী পরিধিটা বাড়িয়ে দেন: হুম মানে আল-খালায়িক আজমাউন, সমস্ত সৃষ্টি একসাথে। সা'দীও একই কথা বলেন। সব সৃষ্টি জমিনের উপরে দাঁড়িয়ে তাকিয়ে থাকবে, আল্লাহ তাদের একত্র করবেন, নিজের ন্যায্য বিধানে তাদের মধ্যে ফয়সালা করবেন, আর প্রতিদান দেবেন।"
          },
          {
            "en": "Both readings stand in the sources, and this article takes neither side. Where the verse is read of the deniers, it speaks only of what it names: people who called the return a loss, shown standing at that return in a single moment. It names no people of today, and it licenses nothing against any living person or community. Its reader is not invited to picture others on that ground. The question it puts is whether the reader's own life is ready for a return that will not be slow.",
            "bn": "দুটো পাঠই তাফসীরের সূত্রে আছে, এ লেখা কোনোটির পক্ষ নেয় না। আয়াতটিকে যেখানে অস্বীকারকারীদের কথা হিসেবে পড়া হয়, সেখানে আয়াত শুধু সেটুকুই বলে, যা তার ভাষায় আছে। কিছু লোক ফিরে আসাকে লোকসান বলেছিল, আর এক মুহূর্তে তাদের সেই ফেরার সামনেই দাঁড়িয়ে থাকতে দেখা যায়। আজকের কোনো জাতির নাম এতে নেই। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্যদের ওই ময়দানে কল্পনা করতে পাঠককে ডাকা হয়নি। প্রশ্নটা পাঠকের নিজের কাছে: যে ফেরা ধীরে আসবে না, তার জন্য আপনার জীবন কি তৈরি?"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Ground Is Called Wakeful",
          "bn": "ময়দানের নাম কেন 'জাগ্রত'"
        },
        "p": [
          {
            "en": "Sahira comes from the root s-h-r, which gives sahar, staying awake. At-Tabari says the Arabs call the open desert, al-fala, and the face of the earth sahira, and he thinks they named it so because the sleep and the wakefulness of living things happen on it, so it was described by what it holds. Al-Qurtubi gives the same explanation from al-Farra', and al-Baghawi from some scholars of language. Al-Qurtubi adds a second sense: dhat sahar, a place of wakefulness, because people stay awake there out of fear of it.",
            "bn": "সাহিরা এসেছে স-হ-র ধাতু থেকে, যা থেকে 'সাহার', মানে রাত জেগে থাকা। তাবারী বলেন, আরবরা খোলা মরুভূমি, অর্থাৎ 'ফালা', আর জমিনের উপরিভাগকে সাহিরা বলে। তাঁর ধারণা, নামটা এসেছে এজন্য যে প্রাণীদের ঘুম আর জাগরণ দুটোই ঘটে এর উপরে। যা তার উপরে থাকে, সেই গুণেই তাকে চেনানো হয়েছে। কুরতুবী একই ব্যাখ্যা আনেন ফাররা থেকে, বাগাভী আনেন কয়েকজন ভাষাবিদের নামে। কুরতুবী আরেকটা অর্থও যোগ করেন: 'যাতু সাহার', জেগে থাকার জায়গা, কারণ সেখানে ভয়ে মানুষের ঘুম আসে না।"
          },
          {
            "en": "Al-Qurtubi then gives a third explanation, introduced with it is said: sahira is white, level ground, named for the mirage that runs across it. The Arabs speak of an 'ayn sahira, a waking spring, for one whose water flows, and call the opposite na'ima, sleeping. Or, he adds, the name comes because whoever crosses such ground does not sleep, for fear of perishing. From the dictionary al-Sihah, al-Qurtubi also brings the definition that the sahira is the face of the earth, and sets this verse beside it.",
            "bn": "এরপর কুরতুবী তৃতীয় একটা ব্যাখ্যা দেন, 'বলা হয়' কথাটি দিয়ে শুরু করে। সাহিরা হলো সাদা, সমতল ভূমি। এমন নাম, কারণ তার উপর দিয়ে মরীচিকা বয়ে যায়। আরবরা যে ঝরনার পানি বয়ে চলে, তাকে বলে 'আইনুন সাহিরা', জাগ্রত ঝরনা। উল্টোটাকে বলে 'নায়িমা', ঘুমন্ত। তিনি আরও বলেন, কিংবা নামটা এসেছে এজন্য যে এমন ভূমি যে পার হয়, মরে যাওয়ার ভয়ে সে ঘুমাতে পারে না। 'আস-সিহাহ' অভিধান থেকেও কুরতুবী সংজ্ঞাটা আনেন: সাহিরা হলো জমিনের উপরিভাগ। তার পাশেই তিনি এই আয়াতটি রাখেন।"
          },
          {
            "en": "The meaning was argued from poetry. In at-Tabari's chain through 'Ikrima, Ibn Abbas said the word means on the earth and cited Umayya ibn Abi as-Salt: with us is game of the sea and game of the sahira. Al-Qurtubi says Ibn Abbas and the commentators used Umayya's line as evidence. Both also quote a rider at the battle of Dhu Qar, urging his horse: your end is the dust of the sahira, then you return after it in the hafira, after you were rotting bones, nakhira. The couplet echoes words from 79:10, 79:11 and 79:14 at once.",
            "bn": "শব্দটির অর্থ প্রমাণ করা হয়েছে কবিতা দিয়ে। তাবারীর সনদে ইকরিমার মাধ্যমে ইবন আব্বাস বলেন, শব্দটির মানে জমিনের উপরে। প্রমাণ হিসেবে তিনি উমাইয়া ইবন আবিস-সালতের পঙক্তি আনেন: আমাদের কাছে আছে সাগরের শিকার আর সাহিরার শিকার। কুরতুবী বলেন, ইবন আব্বাস ও তাফসীরকারেরা উমাইয়ার এই পঙক্তিকেই দলিল বানিয়েছেন। দুজনেই যূ-কার যুদ্ধের এক ঘোড়সওয়ারের কথা আনেন, যে নিজের ঘোড়াকে সামনে এগোতে তাড়া দিচ্ছিল: তোমার শেষ ঠিকানা সাহিরার ধুলো, তারপর ফিরবে 'হাফিরা'য়, পচা-গলা হাড় হয়ে যাওয়ার পর, 'নাখিরা'। ৭৯:১০, ৭৯:১১ আর ৭৯:১৪ আয়াতের শব্দের প্রতিধ্বনি একই দুই চরণে একসাথে শোনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Surface, Whole Earth, Level Plain",
          "bn": "উপরিভাগ, গোটা জমিন, সমতল প্রান্তর"
        },
        "p": [
          {
            "en": "Ibn Kathir sorts the early glosses. Ibn Abbas: the sahira is the whole earth, and so said Sa'id ibn Jubayr, Qatada and Abu Salih. 'Ikrima, al-Hasan, ad-Dahhak and Ibn Zayd: the face of the earth. At-Tabari's own wording is zahr al-ard, the back of the earth, and his chains give 'Ikrima, al-Hasan and ad-Dahhak saying the face of the earth, and Ibn Zayd saying the back of the earth, on top of its back. Mujahid gives al-makan al-mustawi, the level place.",
            "bn": "ইবন কাসীর শুরুর দিকের ব্যাখ্যাগুলো সাজিয়ে দেন। ইবন আব্বাস বলেন, সাহিরা মানে গোটা জমিন। সাঈদ ইবন জুবাইর, কাতাদা আর আবু সালিহও তা-ই বলেছেন। ইকরিমা, হাসান, দাহহাক আর ইবন যায়দের মতে জমিনের উপরিভাগ। তাবারীর নিজের শব্দ 'যাহরুল আরদ', জমিনের পিঠ। তাঁর সনদে ইকরিমা, হাসান ও দাহহাক বলেন জমিনের উপরিভাগ, আর ইবন যায়দ বলেন জমিনের পিঠ, পিঠের একেবারে উপরে। মুজাহিদ বলেন 'আল-মাকানুল মুসতাওয়ি', সমতল জায়গা।"
          },
          {
            "en": "Several glosses name a movement as well as a place. Ibn Kathir adds Mujahid's words: they were at its bottom, and they were brought out to its top. Qatada, in at-Tabari, says they are on the highest part of the earth after being in its hollow, and in another chain, that they come out of their graves onto the earth. Al-Qurtubi and al-Baghawi both say they come onto the face of the earth after being inside it. Ma'arif al-Qur'an adds that the earth, re-created at the Resurrection, will be wholly level, with no mountain barriers, buildings or caves.",
            "bn": "কয়েকটি ব্যাখ্যায় শুধু জায়গা নয়, একটা চলাও আছে। ইবন কাসীর মুজাহিদের কথা যোগ করেন: তারা ছিল তার তলায়, তাদের বের করে আনা হলো তার উপরে। তাবারীর বর্ণনায় কাতাদা বলেন, জমিনের পেটের ভেতরে থাকার পর তারা এখন তার সবচেয়ে উঁচু অংশে। আরেক সনদে তিনি বলেন, তারা কবর থেকে বেরিয়ে আসে মাটির উপরে। কুরতুবী ও বাগাভী দুজনেই বলেন, ভেতরে থাকার পর তারা উঠে আসে জমিনের উপরিভাগে। মাআরিফুল কুরআন যোগ করে, পুনরুত্থানের সময় নতুন করে গড়া জমিন হবে পুরোপুরি সমতল। পাহাড়ের বাধা থাকবে না, দালান বা গুহাও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Places Named in the Reports",
          "bn": "বর্ণনায় নাম আসা জায়গাগুলো"
        },
        "p": [
          {
            "en": "Others read sahira as a proper name. At-Tabari reports that some said it is a known, particular place on the earth. 'Uthman ibn Abi al-'Atika placed it in the tract between Jabal Hassan and Jabal Ariha, which Allah stretches out as He wills; al-Qurtubi gives the same and puts it in al-Sham, and Ibn Kathir sums up his view as the land of Bayt al-Maqdis, Jerusalem. Sufyan, whom al-Qurtubi and Ibn Kathir name as ath-Thawri, said a land in al-Sham, and al-Baghawi records it as well.",
            "bn": "কেউ কেউ সাহিরাকে একটা নির্দিষ্ট জায়গার নাম হিসেবে পড়েছেন। তাবারী জানান, কারও মতে এটি জমিনের পরিচিত একটি নির্দিষ্ট স্থান। উসমান ইবন আবিল-আতিকা এর অবস্থান বলেছেন জাবাল হাসসান ও জাবাল আরিহার মাঝের প্রান্তরে, আল্লাহ যেভাবে চান তা বিস্তৃত করে দেন। কুরতুবী একই কথা আনেন এবং জায়গাটিকে শামে বলেন। ইবন কাসীর তাঁর মতকে সংক্ষেপে বলেন বাইতুল মাকদিস, অর্থাৎ জেরুজালেমের ভূমি। সুফিয়ান বলেন শামের একটি ভূমি। কুরতুবী ও ইবন কাসীর তাঁকে সুফিয়ান সাওরী বলে চিনিয়েছেন, আর বাগাভীও মতটি উল্লেখ করেছেন।"
          },
          {
            "en": "Wahb ibn Munabbih, in at-Tabari and Ibn Kathir, said the sahira is a mountain beside Bayt al-Maqdis; al-Qurtubi records him as saying the mountain of Bayt al-Maqdis. A further view takes the word out of this world's map altogether. Qatada, in another report, said it is Jahannam, recorded by at-Tabari, al-Baghawi, Ibn Kathir and al-Qurtubi, who explains: these disbelievers are then in Jahannam. Al-Qurtubi also gives, as it is said, a desert at the edge of Jahannam, where they are halted on the land of the Resurrection, so that their wakefulness lasts.",
            "bn": "তাবারী ও ইবন কাসীরের বর্ণনায় ওয়াহব ইবন মুনাব্বিহ বলেন, সাহিরা বাইতুল মাকদিসের পাশের একটি পাহাড়। কুরতুবী তাঁর কথাটি এনেছেন 'বাইতুল মাকদিসের পাহাড়' হিসেবে। আরেকটি মত শব্দটিকে এই দুনিয়ার মানচিত্রের বাইরেই নিয়ে যায়। কাতাদার আরেক বর্ণনায় সাহিরা মানে জাহান্নাম। তাবারী, বাগাভী, ইবন কাসীর ও কুরতুবী সবাই এটি এনেছেন। কুরতুবী ব্যাখ্যা করেন: অর্থাৎ এই কাফেররা তখন জাহান্নামে। 'বলা হয়' বলে কুরতুবী আরও আনেন, সাহিরা জাহান্নামের কিনারে এক মরুপ্রান্তর, যেখানে কিয়ামতের ভূমিতে তাদের দাঁড় করিয়ে রাখা হবে, তাই জেগে থাকা আর শেষ হবে না।"
          },
          {
            "en": "Ibn Kathir gives a verdict on this list: all of these sayings are gharib, unusual, and the sound view is that it is the earth, its upper face. At-Tabari opens with the face of the earth as his own reading and then lists the others under the words others said, without a separate ruling on each. Note that Qatada appears on both sides: with the whole earth in Ibn Kathir, the top of the earth in at-Tabari, and Jahannam in a third report. This article lays the readings out as the sources do and chooses none.",
            "bn": "এই তালিকা নিয়ে ইবন কাসীর রায় দেন: এ সব কথাই 'গরীব', অর্থাৎ অপরিচিত। সঠিক মত হলো, সাহিরা মানে জমিন, তার উপরের দিক। তাবারী শুরু করেন জমিনের উপরিভাগকে নিজের পাঠ হিসেবে রেখে। তারপর বাকিগুলো আনেন 'অন্যরা বলেছেন' বলে, প্রতিটির উপর আলাদা রায় দেন না। খেয়াল করার মতো, কাতাদার নাম দুই দিকেই আছে। ইবন কাসীরে গোটা জমিন, তাবারীতে জমিনের উপরিভাগ, আর তৃতীয় এক বর্ণনায় জাহান্নাম। সূত্রগুলো যেভাবে সাজিয়েছে, এ লেখাও মতগুলো সেভাবেই রাখে, কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Earth Never Disobeyed On",
          "bn": "যে মাটিতে কখনো নাফরমানি হয়নি"
        },
        "p": [
          {
            "en": "A group of readings looks past this earth to another. Al-Qurtubi records, each under it is said, that the sahira is the white earth; that it is an earth Allah makes new on the Day of Resurrection; and that it is the name of the seventh earth, which Allah brings forward to hold the reckoning of His creatures on it, when the earth is exchanged for another. One of these he attributes: ad-Dahhak, from Ibn Abbas, said it is an earth of silver on which Allah was never once disobeyed, created at that time.",
            "bn": "একদল ব্যাখ্যা এই জমিন ছাড়িয়ে আরেক জমিনের দিকে তাকায়। কুরতুবী প্রতিটি আনেন 'বলা হয়' বলে। সাহিরা হলো সাদা জমিন। কিংবা এমন জমিন, যা আল্লাহ কিয়ামতের দিন নতুন করে গড়বেন। কিংবা সপ্তম জমিনের নাম, যেটিকে আল্লাহ সামনে নিয়ে আসবেন এবং তার উপর সৃষ্টির হিসাব নেবেন, যখন এই জমিন বদলে আরেক জমিন হয়ে যাবে। এর মধ্যে একটি মত তিনি নির্দিষ্ট বক্তার নামে আনেন। দাহহাক ইবন আব্বাস থেকে বলেন, তা রুপার এক জমিন, যার উপর একবারের জন্যও আল্লাহর নাফরমানি হয়নি। আল্লাহ সেটি সৃষ্টি করবেন তখনই।"
          },
          {
            "en": "Ibn Kathir reports ar-Rabi' ibn Anas reading this verse alongside three others: 14:48, the Day the earth is exchanged for another earth, and the heavens, and they come forth before Allah, the One, the Overpowering; 20:105 to 20:107, where the mountains are scattered and the ground left a level plain with no crookedness or rise; and 18:47, where the earth is seen laid bare. Ibn Kathir's bracket names 20:105 and 20:106, though the words he quotes run on into 20:107. The passage then says that this exposed earth is not counted as part of this one.",
            "bn": "ইবন কাসীর জানান, রাবী ইবন আনাস এ আয়াতের সঙ্গে আরও তিনটি আয়াত মিলিয়ে পড়েছেন। ১৪:৪৮: যেদিন এই জমিন বদলে আরেক জমিন হবে, আসমানগুলোও বদলে যাবে, আর সবাই হাজির হবে এক ও পরাক্রমশালী আল্লাহর সামনে। ২০:১০৫ থেকে ২০:১০৭: পাহাড়গুলো উড়িয়ে দেওয়া হবে, ভূমি পড়ে থাকবে সমতল প্রান্তর হয়ে, কোথাও বাঁক বা উঁচু-নিচু থাকবে না। আর ১৮:৪৭: জমিনকে দেখা যাবে একেবারে উন্মুক্ত। ইবন কাসীরের বন্ধনীতে লেখা ২০:১০৫ ও ২০:১০৬, তবে তিনি যে শব্দগুলো উদ্ধৃত করেন তা ২০:১০৭ পর্যন্ত গড়ায়। এরপর অনুচ্ছেদটি বলে, এই উন্মুক্ত জমিন এই দুনিয়ার জমিনের অংশ বলে গণ্য নয়।"
          },
          {
            "en": "It goes on to describe that earth in a phrase that matches ad-Dahhak's report: an earth on which no sin was ever worked and no blood ever shed. Ibn Kathir also brings, through Ibn Abi Hatim's chain to Abu Hazim, the words of the Companion Sahl ibn Sa'd on this verse: a white earth, 'afra', empty, like a loaf of pure bread. In Ibn Kathir that is given as Sahl's own comment, not as the Prophet's words. Whatever the sahira is, these readings agree that it carries no trace of what was done on the old ground.",
            "bn": "অনুচ্ছেদটি এরপর জমিনটির বর্ণনা দেয় এমন কথায়, যা দাহহাকের বর্ণনার সঙ্গে মেলে: এমন জমিন, যার উপর কখনো কোনো গুনাহ করা হয়নি, কখনো রক্ত ঝরানো হয়নি। ইবন কাসীর ইবন আবি হাতিমের সনদে আবু হাযিমের মাধ্যমে সাহাবি সাহল ইবন সা'দ (রাঃ)-এর কথাও আনেন: সাদা, লালচে-সাদা, শূন্য এক জমিন, যেন মিহি আটার রুটি। ইবন কাসীরে এটি সাহলের নিজের ব্যাখ্যা হিসেবে এসেছে, নবীর বাণী হিসেবে নয়। সাহিরা যা-ই হোক, এই ব্যাখ্যাগুলো এক জায়গায় মেলে: পুরনো মাটিতে যা করা হয়েছিল, তার কোনো দাগ ওই ভূমিতে থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith Attached",
          "bn": "কোনো হাদিস জোড়া নেই"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a hadith of the Prophet ﷺ to it directly, and none gives a cause of revelation for it. Where Ibn Kathir describes the white earth, he gives it as Sahl ibn Sa'd's own words, through Ibn Abi Hatim, and this article reports it as Sahl's words and no more. What it adds is one plain detail: on that ground no one has a landmark. Nothing there is anyone's property, boundary or familiar corner.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদিস সরাসরি এ আয়াতের সঙ্গে জোড়েনি। আয়াতটি নাজিলের কোনো প্রেক্ষাপটও কেউ দেয়নি। ইবন কাসীর সাদা ভূমির যে বর্ণনা দেন, তা সাহল ইবন সা'দের নিজের কথা হিসেবে, ইবন আবী হাতিমের সূত্রে। এখানেও তা সাহলের কথা হিসেবেই বলা হলো, তার বেশি কিছু নয়। বর্ণনাটি একটা সাদামাটা খুঁটিনাটি যোগ করে: ওই ভূমিতে কারও জন্য কোনো নিশানা নেই। সেখানে কোনো কিছুই কারও সম্পত্তি, সীমানা বা চেনা কোণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Up Awake",
          "bn": "জেগে উঠে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Put the readings side by side and the verse still says one clear thing. The deniers asked whether a return was possible and called it a loss; the reply is that it takes one cry, and the very next word finds them already there. Whether the sahira is the face of the earth, the whole earth, a level plain, a named place or an earth made new, every gloss in the sources puts people on ground that is open. Al-Muyassar's line holds the contrast: in the belly of the earth, and then on its face.",
            "bn": "সব ব্যাখ্যা পাশাপাশি রাখলেও আয়াতটি একটা কথা পরিষ্কার বলে। অস্বীকারকারীরা জানতে চেয়েছিল ফেরা সম্ভব কি না, আর সেটাকে বলেছিল লোকসান। জবাব হলো, লাগবে একটিমাত্র ধমক, আর পরের শব্দেই দেখা যায় তারা পৌঁছে গেছে। সাহিরা জমিনের উপরিভাগ হোক বা গোটা জমিন, সমতল প্রান্তর হোক বা নির্দিষ্ট কোনো জায়গা, কিংবা নতুন গড়া জমিন, সূত্রের প্রতিটি ব্যাখ্যা মানুষকে দাঁড় করায় খোলা ভূমিতে। মুয়াসসারের বাক্যেই বৈপরীত্যটা ধরা আছে: জমিনের পেটের ভেতরে, তারপর তার পিঠের উপরে।"
          },
          {
            "en": "Several commentators tie the word to wakefulness: a place where people do not sleep out of fear, a desert where waking does not end. The reader can take that as a question for now, while sleep and waking still alternate. A life can be spent awake to markets, plans and quarrels and asleep to the one return that needs no preparation time from Allah's side, only from ours. The verses after this turn to another story, which is left for its own place; this one ends with people standing, awake, on open ground.",
            "bn": "কয়েকজন তাফসীরকার শব্দটিকে জেগে থাকার সঙ্গে জুড়েছেন: এমন জায়গা, যেখানে ভয়ে ঘুম আসে না, এমন মরুপ্রান্তর, যেখানে জেগে থাকা আর শেষ হয় না। পাঠক কথাটাকে এখনকার জন্য প্রশ্ন হিসেবে নিতে পারেন, যখন ঘুম আর জাগরণ এখনো পালা করে আসে। একটা জীবন কেটে যেতে পারে বাজার, পরিকল্পনা আর ঝগড়ায় পুরো সজাগ থেকে, অথচ সেই ফেরার ব্যাপারে ঘুমিয়ে থেকে। আল্লাহর দিক থেকে সে ফেরার জন্য কোনো প্রস্তুতির সময় লাগে না, প্রস্তুতি লাগে শুধু আমাদের দিক থেকে। এর পরের আয়াতগুলো আরেকটি কাহিনিতে যায়, তার আলোচনা তার নিজের জায়গায়। এ আয়াত শেষ হয় খোলা ময়দানে জেগে দাঁড়ানো মানুষ দিয়ে।"
          }
        ]
      }
    ]
  },
  "79:16": {
    "sections": [
      {
        "h": {
          "en": "Six Words Hung on a Question",
          "bn": "এক প্রশ্নে বাঁধা ছয় শব্দ"
        },
        "p": [
          {
            "en": "Idh nadahu rabbuhu bil-wadi l-muqaddasi tuwa: when his Lord called him in the sacred valley of Tuwa. The verse is six Arabic words and does not stand as a sentence on its own. Idh, when, hangs it on the question of 79:15: has the account of Musa (AS) reached you? At-Tabari reads the two as one: has the account of Musa son of 'Imran come to you, O Muhammad, and have you heard his news, at the time his Lord spoke with him in the sacred valley?",
            "bn": "ইয নাদাহু রব্বুহু বিল-ওয়াদিল মুকাদ্দাসি তুয়া: যখন তাঁর রব তাঁকে পবিত্র উপত্যকা তুয়ায় ডাকলেন। আরবিতে আয়াতটি ছয়টি শব্দের, আর একা দাঁড়িয়ে পূর্ণ বাক্য হয় না। শুরুর ইয, মানে যখন, একে বেঁধে দেয় ৭৯:১৫ আয়াতের প্রশ্নের সঙ্গে: মূসা (আঃ)-এর বৃত্তান্ত কি আপনার কাছে পৌঁছেছে? তাবারী দুটি আয়াতকে একটি বাক্য হিসেবে পড়েন। হে মুহাম্মাদ, ইমরানের পুত্র মূসার বৃত্তান্ত কি আপনার কাছে এসেছে? তাঁর খবর কি শুনেছেন, যখন পবিত্র উপত্যকায় তাঁর রব তাঁর সঙ্গে কথা বলেছিলেন?"
          },
          {
            "en": "The surah has just answered the deniers of 79:10 to 79:12 with a single cry and a waking on open ground (79:13 and 79:14). Now it turns to a story. The abridged English Ibn Kathir explains the turn: Allah tells His Messenger ﷺ about Musa, sent to Fir'awn and aided with miracles, and Fir'awn persisted until Allah seized him. Such, he says, is the end of whoever opposes the Prophet ﷺ, which is why the story closes with: in this is a lesson for whoever fears (79:26).",
            "bn": "এর ঠিক আগে সূরাটি ৭৯:১০ থেকে ৭৯:১২ আয়াতের অস্বীকারকারীদের জবাব দিয়েছে একটিমাত্র ধমক আর খোলা ময়দানে জেগে ওঠার কথা বলে (৭৯:১৩ ও ৭৯:১৪)। এবার শুরু হয় একটা কাহিনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই মোড়ের ব্যাখ্যা দেয়। আল্লাহ তাঁর রাসূল ﷺ-কে মূসার কথা জানাচ্ছেন। মূসাকে পাঠানো হয়েছিল ফেরাউনের কাছে, মুজিযা দিয়ে সাহায্য করা হয়েছিল। তবু ফেরাউন অটল রইল, শেষে আল্লাহ তাকে পাকড়াও করলেন। নবী ﷺ-এর বিরোধিতা যে করে, তার পরিণতিও এমন। তাই কাহিনির শেষে আসে: যে ভয় করে, তার জন্য এতে শিক্ষা আছে (৭৯:২৬)।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, gives a related reason: the Makkans' denial of the Hereafter was really a denial of Allah's Messenger, so the story comes before further arguments for the Hereafter, as a warning of where resisting a messenger ends. He also notes that the call is told briefly here and at length elsewhere, pointing to 20:9 to 20:48, 26:10 to 26:17, 27:7 to 27:12 and 28:29 to 28:35. This article stays with the six words.",
            "bn": "তাফহীমুল কুরআনে মাওদূদী কাছাকাছি একটা কারণ দেখান। মক্কাবাসীরা আখিরাত অস্বীকার করত, আর সেটা আসলে ছিল আল্লাহর রাসূলকে অস্বীকার করা। তাই আখিরাতের পক্ষে আরও যুক্তি দেওয়ার আগে এ কাহিনি এসেছে, সতর্ক করে দিতে যে রাসূলের বিরুদ্ধে দাঁড়ানোর পরিণাম কী। তিনি এটাও বলেন, ডাকের ঘটনাটি এখানে সংক্ষেপে এসেছে, বিস্তারিত এসেছে অন্য জায়গায়। তিনি দেখান ২০:৯ থেকে ২০:৪৮, ২৬:১০ থেকে ২৬:১৭, ২৭:৭ থেকে ২৭:১২ আর ২৮:২৯ থেকে ২৮:৩৫। এই লেখা থাকবে শুধু এই ছয়টি শব্দ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Out, Then Spoken With",
          "bn": "ডাক, তারপর কথোপকথন"
        },
        "p": [
          {
            "en": "Nadahu: He called him. The commentators gloss the verb in their own words, and the words are worth setting side by side. Ibn Kathir writes kallamahu nida'an, He spoke to him by way of a call; the abridged English puts it as, He called out speaking to him. Al-Jalalayn keeps the verse's own verb, called out to him, and runs straight on into the next verse with: and He said. None of them stops to describe the call beyond these words, and this article does not either.",
            "bn": "নাদাহু: তিনি তাঁকে ডাকলেন। তাফসীরকারেরা ক্রিয়াটির ব্যাখ্যা দেন নিজ নিজ ভাষায়, আর সেগুলো পাশাপাশি রাখলে কাজে আসে। ইবন কাসীর লেখেন কাল্লামাহু নিদাআন, অর্থাৎ ডাকের মাধ্যমে তিনি তাঁর সঙ্গে কথা বললেন। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা দাঁড়ায়: তিনি ডেকে তাঁর সঙ্গে কথা বললেন। জালালাইন আয়াতের নিজের ক্রিয়াটাই রাখেন, তাঁকে ডাকলেন, তারপর সোজা পরের আয়াতে চলে যান এই বলে: আর তিনি বললেন। এর বাইরে ডাকের বিবরণ দিতে তাঁদের কেউ থামেননি। এই লেখাও থামবে না।"
          },
          {
            "en": "At-Tabari, paraphrasing, does not repeat nada at all. He writes najahu rabbuhu, his Lord spoke with him in private converse, a verb from the root of the Qur'an's own word in 19:52: We called him from the right side of the mount and brought him near, confiding to him. There the calling and the confiding sit in one verse. At-Tustari, on quranx, reads the call in our verse as being so that Musa would be closer to Him. Each of these is that commentator's wording.",
            "bn": "তাবারী নিজের ভাষায় বলতে গিয়ে নাদা শব্দটা আর ব্যবহারই করেননি। তিনি লেখেন নাজাহু রব্বুহু, অর্থাৎ তাঁর রব তাঁর সঙ্গে একান্তে কথা বললেন। ক্রিয়াটি এসেছে সেই ধাতু থেকে, যা থেকে এসেছে ১৯:৫২ আয়াতের শব্দ: আমি তাকে তূর পাহাড়ের ডান দিক থেকে ডাকলাম, আর গোপনে কথা বলার জন্য কাছে টেনে নিলাম। সেখানে ডাকা আর একান্ত কথা, দুটোই একটি আয়াতে। কুরআনএক্স-এ তুসতারীর ব্যাখ্যায় আমাদের আয়াতের ডাক এসেছে মূসা যেন তাঁর আরও কাছে যান, সেজন্য। প্রতিটি কথা সংশ্লিষ্ট তাফসীরকারের নিজের।"
          },
          {
            "en": "As-Sa'di looks at the place through what happened in it. Tuwa, he says, is the spot where Allah spoke to Musa, granted him the favour of the message, and singled him out for revelation and for being chosen. The next verses in Ta-Ha give the same order in the Qur'an's own words: I am your Lord (20:12), then, I have chosen you, so listen to what is revealed (20:13). Before any errand is named, the one called is told who is calling and that he has been chosen.",
            "bn": "সা'দী জায়গাটাকে দেখেন সেখানে কী ঘটেছিল তা দিয়ে। তাঁর ভাষায়, তুয়া সেই জায়গা যেখানে আল্লাহ মূসার সঙ্গে কথা বলেছেন, রিসালাত দিয়ে তাঁকে অনুগ্রহ করেছেন, আর ওহি ও বাছাইয়ের জন্য তাঁকে বিশেষভাবে বেছে নিয়েছেন। সূরা ত্বা-হা কুরআনের নিজের ভাষায় একই ক্রম দেখায়। প্রথমে: আমিই তোমার রব (২০:১২)। তারপর: আমি তোমাকে বেছে নিয়েছি, কাজেই যা ওহি করা হচ্ছে তা শোনো (২০:১৩)। কোনো দায়িত্বের নাম আসার আগেই যাঁকে ডাকা হলো, তাঁকে জানানো হয় কে ডাকছেন, আর তিনি যে বাছাইকৃত।"
          }
        ]
      },
      {
        "h": {
          "en": "Purified, and Blessed",
          "bn": "পাক করা, বরকত দেওয়া"
        },
        "p": [
          {
            "en": "Bil-wadi l-muqaddas: in the valley made holy. The word is a passive form, a valley that has been sanctified. Ibn Kathir glosses it with one word, al-mutahhar, the purified, and the abridged English follows him. At-Tabari gives two: al-mutahhar al-mubarak, purified and blessed. He adds that he set out the scholars' sayings on the word in an earlier place and will not repeat them here. Al-Muyassar uses the same pair, the purified, blessed valley.",
            "bn": "বিল-ওয়াদিল মুকাদ্দাস: পবিত্র করা উপত্যকায়। শব্দটি কর্মবাচ্য রূপের, অর্থাৎ এমন উপত্যকা যাকে পবিত্র করা হয়েছে। ইবন কাসীর এক শব্দে ব্যাখ্যা দেন: আল-মুতাহহার, পাক করা। সংক্ষিপ্ত ইংরেজি সংস্করণও তাঁকেই অনুসরণ করে। তাবারী দেন দুটি শব্দ: আল-মুতাহহার আল-মুবারাক, পাক ও বরকতময়। তিনি জানান, শব্দটি নিয়ে আলেমদের বক্তব্য আগেই এক জায়গায় তুলে ধরেছেন, এখানে আর পুনরাবৃত্তি করবেন না। মুয়াসসারও একই জোড়া ব্যবহার করে: পাক ও বরকতময় উপত্যকা।"
          },
          {
            "en": "Al-Muyassar explains our verse together with the question of 79:15, and then goes straight on to 79:17 to 79:19, the order to go to Fir'awn. The blessing in at-Tabari's gloss also has a Qur'anic echo: in 28:30 the same call is placed in al-buq'a al-mubaraka, the blessed spot, from the tree. This article only notes the shared word; the scene belongs to that verse.",
            "bn": "মুয়াসসার আমাদের আয়াতের ব্যাখ্যা দেয় ৭৯:১৫ আয়াতের প্রশ্নটার সঙ্গে মিলিয়ে, তারপর সোজা চলে যায় ৭৯:১৭ থেকে ৭৯:১৯ আয়াতে, অর্থাৎ ফেরাউনের কাছে যাওয়ার হুকুমে। তাবারীর ব্যাখ্যার বরকতের কথাটির প্রতিধ্বনি কুরআনেও আছে। ২৮:৩০ আয়াতে একই ডাকের জায়গা বলা হয়েছে আল-বুকআতুল মুবারাকা, বরকতময় স্থান, গাছের দিক থেকে। এখানে শুধু শব্দের মিলটুকু দেখানো হলো। দৃশ্যটির আলোচনা সেই আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Say It Is a Name",
          "bn": "অধিকাংশের মতে একটি নাম"
        },
        "p": [
          {
            "en": "Then tuwa, the word the commentators argue over. At-Tabari says plainly that the people of interpretation differ, and lists the first group: those who say it is the valley's name. Mujahid, through Ibn Abi Najih: tuwa is the name of the valley. Ibn Zayd: the name of the muqaddas is Tuwa. Qatada: we used to be told that it was made holy twice, and the valley's name is Tuwa. Ibn Zayd's report quotes the wording of 20:12, innaka bil-wadi l-muqaddasi tuwa, the same three words that close our verse.",
            "bn": "এবার তুয়া, যে শব্দ নিয়ে তাফসীরকারদের মতভেদ। তাবারী সোজাসুজি বলেন, ব্যাখ্যাকারেরা এখানে ভিন্নমত পোষণ করেছেন। প্রথম দলের মতে এটা উপত্যকার নাম। ইবন আবী নাজীহের সূত্রে মুজাহিদ: তুয়া উপত্যকার নাম। ইবন যায়দ: মুকাদ্দাসের নাম তুয়া। কাতাদা: আমাদের বলা হতো, একে দুবার পবিত্র করা হয়েছে, আর উপত্যকার নাম তুয়া। ইবন যায়দের বর্ণনা উদ্ধৃত করে ২০:১২ আয়াতের শব্দ, ইন্নাকা বিল-ওয়াদিল মুকাদ্দাসি তুয়া। আমাদের আয়াতও শেষ হয়েছে ঠিক এই তিনটি শব্দে।"
          },
          {
            "en": "Ibn Kathir takes this side without hesitation: Tuwa is the name of the valley, he writes, according to what is correct, as already given under Ta-Ha. Al-Jalalayn says the same in a short clause. Maududi calls it the general opinion among the commentators. Tanwir al-Miqbas, the commentary carried under Ibn 'Abbas's name, also calls it the valley's name, and adds a reason for it: it was so called because so many prophets passed through it. The meanings that follow are the ones at-Tabari, al-Qurtubi and the others report alongside it.",
            "bn": "ইবন কাসীর দ্বিধা ছাড়াই এ মত নেন। তাঁর ভাষায়, সঠিক কথা হলো তুয়া উপত্যকার নাম, যেমন সূরা ত্বা-হায় আগে বলা হয়েছে। জালালাইন কয়েক শব্দে একই কথা বলেন। মাওদূদী একে তাফসীরকারদের সাধারণ মত বলেছেন। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তাফসীর তানবীরুল মিকবাসও একে উপত্যকার নাম বলে, আর একটা কারণও জুড়ে দেয়: বহু নবী এ পথ দিয়ে গিয়েছেন বলে এর এমন নাম। এর পাশাপাশি তাবারী, কুরতুবী ও অন্যরা আরও যে অর্থগুলো বর্ণনা করেছেন, সেগুলো আসছে এরপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Holy Twice Over",
          "bn": "দুবার পবিত্র করা"
        },
        "p": [
          {
            "en": "Qatada's report already joined the name to a second idea: the valley was made holy twice. At-Tabari gives that idea its own group. Others said, he writes, that the meaning is that the valley was sanctified tuwa, that is, twice, and he refers the reader back to his fuller treatment. He then adds that al-Hasan read the word with a kasra, tiwa, and said that blessing and sanctity were spread in it twice, a report he gives through Hushaym from 'Awf from al-Hasan.",
            "bn": "কাতাদার বর্ণনায় নামের সঙ্গে আরেকটা ভাবনা জুড়ে গিয়েছিল: উপত্যকাটি দুবার পবিত্র করা হয়েছে। তাবারী এ ভাবনাকে আলাদা দল হিসেবে আনেন। তিনি লেখেন, অন্যরা বলেছেন অর্থ হলো উপত্যকাটিকে তুয়া পবিত্র করা হয়েছে, অর্থাৎ দুবার। বিস্তারিত আলোচনার জন্য তিনি পাঠককে আগের জায়গায় ফিরিয়ে দেন। তারপর জানান, হাসান শব্দটি পড়তেন যের দিয়ে, তিওয়া, আর বলতেন এতে বরকত ও পবিত্রতা দুবার ছড়িয়ে দেওয়া হয়েছে। বর্ণনাটি তিনি এনেছেন হুশাইম থেকে, আওফ হয়ে, হাসান পর্যন্ত।"
          },
          {
            "en": "Al-Qurtubi gives the same reading a wider base. Al-Hasan and 'Ikrima read tiwa with a kasra, he says, and it is also narrated from Abu 'Amr, in the sense of made holy time after time. He brings az-Zajjaj's evidence, a line of the poet 'Adi ibn Zayd addressed to one who blames him, where tiwan describes blame that comes again and again. Al-Qurtubi's own gloss on the line is: blame repeated upon me. On this view tuwa describes the holiness, not the place's name.",
            "bn": "কুরতুবী এই পাঠের ভিত্তি আরও চওড়া করে দেখান। তাঁর ভাষায়, হাসান ও ইকরিমা যের দিয়ে তিওয়া পড়েছেন, আবু আমর থেকেও এমন বর্ণিত আছে। অর্থ: বারবার পবিত্র করা। প্রমাণ হিসেবে তিনি আনেন যাজ্জাজের উদ্ধৃতি, কবি আদী ইবন যায়দের একটি পঙ্‌ক্তি। কবি সেখানে তাঁর তিরস্কারকারীকে সম্বোধন করছেন, আর তিওয়ান শব্দে বোঝানো হয়েছে এমন তিরস্কার, যা ফিরে ফিরে আসে। পঙ্‌ক্তিটির ব্যাখ্যায় কুরতুবী নিজে বলেন: আমার উপর বারবার চাপানো তিরস্কার। এ মতে তুয়া জায়গার নাম নয়, পবিত্রতার বিবরণ।"
          },
          {
            "en": "Maududi reports two further meanings beside the name. The first is the meaning just given, blessed and made holy twice, and he gives the two occasions as he has them: first when Allah spoke to Musa there, and again when Musa brought the Children of Israel out of Egypt and into it. The second is that the call came in the night, which he says follows a sense of tuwa in Arabic usage. He reports both without choosing, and no other commentary fetched for this verse mentions the night.",
            "bn": "মাওদূদী নামের পাশাপাশি আরও দুটি অর্থ উল্লেখ করেন। প্রথমটি এটাই, দুবার বরকতময় ও পবিত্র করা। দুটি উপলক্ষ তিনি যেভাবে পেয়েছেন সেভাবে দেন। প্রথমবার যখন আল্লাহ সেখানে মূসার সঙ্গে কথা বলেন। দ্বিতীয়বার যখন মূসা বনী ইসরাঈলকে মিসর থেকে বের করে সেখানে নিয়ে আসেন। দ্বিতীয় অর্থ হলো, ডাকটি এসেছিল রাতে। তাঁর কথায়, আরবি বাকরীতিতে তুয়া শব্দের এক অর্থ থেকে এটা এসেছে। দুটোই তিনি বর্ণনা করেন কোনোটা বেছে না নিয়ে। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীরে রাতের কথা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Tread the Ground Underfoot",
          "bn": "পা দিয়ে মাটি মাড়াও"
        },
        "p": [
          {
            "en": "At-Tabari's second group reads tuwa as a command. Others said, he writes, that the meaning is: tread the ground barefoot. His report is from Mujahid, through Waki' from Sufyan from Ibn Jurayj, on the words innaka bil-wadi l-muqaddasi tuwa: tread the ground with your foot. So Mujahid stands in both of at-Tabari's lists, the name through Ibn Abi Najih and the command through Ibn Jurayj, and at-Tabari sets the two reports down without reconciling them here. Tanwir al-Miqbas also gives the command as a second view: tread, O Musa, on this valley with your feet, because of its goodness and grace.",
            "bn": "তাবারীর দ্বিতীয় দল তুয়াকে পড়ে একটি নির্দেশ হিসেবে। তিনি লেখেন, অন্যরা বলেছেন অর্থ হলো: খালি পায়ে মাটি মাড়াও। এ বর্ণনা মুজাহিদের, ওয়াকী থেকে সুফয়ান হয়ে ইবন জুরাইজের সূত্রে, ইন্নাকা বিল-ওয়াদিল মুকাদ্দাসি তুয়া শব্দগুলোর ব্যাখ্যায়: পা দিয়ে মাটি মাড়াও। ফলে তাবারীর দুই তালিকাতেই মুজাহিদ আছেন। ইবন আবী নাজীহের সূত্রে নামের মত, ইবন জুরাইজের সূত্রে নির্দেশের মত। এখানে তাবারী দুটি বর্ণনা পাশাপাশি রেখেছেন, মেলানোর চেষ্টা করেননি। তানবীরুল মিকবাসও দ্বিতীয় মত হিসেবে নির্দেশটির কথা আনে: হে মূসা, এ উপত্যকার কল্যাণ ও বরকতের কারণে পা দিয়ে একে মাড়াও।"
          },
          {
            "en": "The command reading sits close to the words of 20:12, so remove your sandals, but our verse does not repeat that order, and this article leaves the scene to Ta-Ha. At-Tustari goes in another direction altogether. His comment on the verse turns on tawiyan, hungry and lean: Musa had gone without food, he says, devoting himself to God in worship, and then his Lord called him so that he would be closer to Him. No other commentary fetched for this verse gives that reading, and it is reported here as his.",
            "bn": "নির্দেশের এই ব্যাখ্যা ২০:১২ আয়াতের কথার কাছাকাছি: কাজেই তোমার জুতা খুলে ফেলো। তবে আমাদের আয়াতে সে হুকুমের পুনরাবৃত্তি নেই, আর দৃশ্যটির আলোচনা এ লেখা সূরা ত্বা-হার জন্যই রেখে দিচ্ছে। তুসতারী যান সম্পূর্ণ ভিন্ন দিকে। আয়াতের উপর তাঁর মন্তব্য ঘুরে আসে তাউইয়ান শব্দের দিকে, যার অর্থ ক্ষুধার্ত ও শীর্ণ। তাঁর কথায়, মূসা না খেয়ে থেকে নিজেকে আল্লাহর ইবাদতে সঁপে দিয়েছিলেন, তারপর তাঁর রব তাঁকে ডাকলেন, যেন তিনি আরও কাছে আসেন। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীরে এ ব্যাখ্যা নেই। তাই এখানে এটা শুধু তাঁর মত হিসেবেই এল।"
          }
        ]
      },
      {
        "h": {
          "en": "Tuwa, Tuwan and Tiwa",
          "bn": "তুয়া, তুওয়ান, তিওয়া"
        },
        "p": [
          {
            "en": "The readers differ over the word's form as well. At-Tabari reports that most readers of Madinah and Basrah read tuwa with a damma and without tanwin, not declining it, while some readers of Sham and Kufah read tuwan, with a damma and tanwin. Al-Qurtubi counts three readings. Ibn Muhaysin, Ibn 'Amir and the Kufans read tuwan with tanwin, and Abu 'Ubayd preferred it because the noun is light. The rest read it without tanwin, as a shifted form like 'Umar and Quthum; the third is al-Hasan's tiwa.",
            "bn": "শব্দটির রূপ নিয়েও কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পেশ দিয়ে তানবীন ছাড়া তুয়া পড়েছেন। আর শাম ও কূফার কিছু কারী পড়েছেন পেশ ও তানবীন দিয়ে, তুওয়ান। কুরতুবী তিনটি পাঠ গুনেছেন। ইবন মুহাইসিন, ইবন আমির ও কূফার কারীরা তানবীনসহ তুওয়ান পড়েছেন। আবু উবাইদ শব্দটি হালকা বলে এ পাঠ পছন্দ করেছেন। বাকিরা পড়েছেন তানবীন ছাড়া, উমার ও কুসামের মতো রূপান্তরিত নাম ধরে। তৃতীয় পাঠ হাসানের তিওয়া।"
          },
          {
            "en": "Al-Qurtubi also brings al-Farra', who calls Tuwa a valley and says the form is shifted from Tawin, as 'Umar is from 'Amir. He then adds that some say the damma and the kasra are simply two dialect forms of one word. Al-Jalalayn says only that the name may be read with tanwin, tuwan, or without it. The Arabic printed with this verse carries the tanwin. At-Tabari's text here names no preference, and Abu 'Ubayd's choice is reported as his.",
            "bn": "কুরতুবী ফাররার কথাও আনেন। ফাররা তুয়াকে উপত্যকা বলেন, আর বলেন রূপটি তাউইন থেকে রূপান্তরিত, যেমন উমার এসেছে আমির থেকে। এরপর কুরতুবী যোগ করেন, কেউ কেউ বলেন পেশ আর যের একই শব্দের দুই আঞ্চলিক রূপ মাত্র। জালালাইন শুধু বলেন, নামটি তানবীনসহ তুওয়ান বা তানবীন ছাড়া, দুইভাবেই পড়া যায়। এ আয়াতের সঙ্গে ছাপা আরবি পাঠে তানবীন আছে। এখানে তাবারীর লেখায় কোনো পছন্দের কথা নেই, আর আবু উবাইদের পছন্দ তাঁর নিজের বলেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report Attached Here",
          "bn": "এ আয়াতে কোনো হাদীস নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it: not at-Tabari, al-Qurtubi, Ibn Kathir, as-Sa'di or al-Muyassar, and al-Baghawi's text on 79:16 is the verse itself and nothing more. Nor do they give an occasion of revelation for it; its setting is its place in the surah, after the reply to the deniers. The next verse names Fir'awn as one who transgressed. It describes that ruler as the text describes him, and licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাবারী, কুরতুবী, ইবন কাসীর, সা'দী বা মুয়াসসার, কেউ নয়। আর ৭৯:১৬ আয়াতে বাগাভীর লেখায় আয়াতটুকুই আছে, এর বেশি কিছু নেই। নাযিলের কোনো উপলক্ষও তাঁরা উল্লেখ করেননি। আয়াতটির প্রেক্ষাপট সূরার ভেতরে তার অবস্থান, অস্বীকারকারীদের জবাবের ঠিক পরে। পরের আয়াত ফেরাউনকে বলে একজন সীমালঙ্ঘনকারী। আয়াতটি সেই শাসকের যে বিবরণ দেয়, শুধু সেটুকুই দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ থেকে কোনো অনুমতি মেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed Before Being Sent",
          "bn": "পাঠানোর আগে সম্বোধন"
        },
        "p": [
          {
            "en": "Set the verses in their order and the shape is plain. First the call, in a place the commentators call purified and blessed (79:16). Then the errand, go to Fir'awn (79:17). Then the very words to say to him (79:18 and 79:19), and only then the great sign (79:20). The first thing Musa (AS) receives in this account is not a task. It is his Lord addressing him, and in as-Sa'di's words, the favour of the message and of being chosen.",
            "bn": "আয়াতগুলো ক্রম অনুযায়ী সাজালে গড়নটা পরিষ্কার হয়ে যায়। প্রথমে ডাক, এমন জায়গায় যাকে তাফসীরকারেরা বলেন পাক ও বরকতময় (৭৯:১৬)। তারপর দায়িত্ব: ফেরাউনের কাছে যাও (৭৯:১৭)। তারপর তাকে ঠিক কী বলতে হবে, সেই কথাগুলো (৭৯:১৮ ও ৭৯:১৯)। সবশেষে মহা নিদর্শন (৭৯:২০)। এ বর্ণনায় মূসা (আঃ) প্রথম যা পান, তা কোনো কাজ নয়। তা হলো তাঁর রবের সম্বোধন। সা'দীর ভাষায়, রিসালাতের অনুগ্রহ আর বাছাই হওয়ার মর্যাদা।"
          },
          {
            "en": "A reader can take that order home without settling what tuwa means. Whoever wants to speak for Allah has first to hear what He has said, and the Qur'an is where that hearing happens. The commentators differ over a name, a doubled holiness and a command to tread barefoot; they do not differ that a man was called by his Lord in that valley. The story ends, Ibn Kathir notes, with a lesson for whoever fears (79:26). It starts with someone being spoken to.",
            "bn": "তুয়ার অর্থ মীমাংসা না করেও পাঠক এই ক্রমটা নিজের জীবনে নিয়ে যেতে পারেন। যে আল্লাহর হয়ে কথা বলতে চায়, তাকে আগে শুনতে হবে তিনি কী বলেছেন। আর সেই শোনার জায়গা কুরআন। তাফসীরকারেরা মতভেদ করেছেন একটি নাম নিয়ে, দুবারের পবিত্রতা নিয়ে, খালি পায়ে মাড়ানোর নির্দেশ নিয়ে। কিন্তু সেই উপত্যকায় একজন মানুষকে যে তাঁর রব ডেকেছিলেন, তা নিয়ে তাঁদের কোনো মতভেদ নেই। ইবন কাসীর মনে করিয়ে দেন, কাহিনিটি শেষ হয় এই কথায়: যে ভয় করে, তার জন্য এতে শিক্ষা আছে (৭৯:২৬)। আর শুরু হয় কাউকে সম্বোধন করে কথা বলার মধ্য দিয়ে।"
          }
        ]
      }
    ]
  },
  "79:18": {
    "sections": [
      {
        "h": {
          "en": "An Errand Put as a Question",
          "bn": "প্রশ্নের আকারে পাঠানো বার্তা"
        },
        "p": [
          {
            "en": "Fa-qul hal laka ila an tazakka: then say, is there for you a way to purifying yourself? Six Arabic words carry the first sentence Musa (AS) is told to speak to Fir'awn. The verse before it, 79:17, gave the errand and its reason together: go to Fir'awn, he has transgressed. The fa at the head of our verse ties the speaking to the going. He is given the opening words as well as the errand, and they are a question.",
            "bn": "ফাকুল হাল লাকা ইলা আন তাযাক্কা: তারপর বলো, পবিত্র হওয়ার দিকে তোমার কি কোনো আগ্রহ আছে? ফেরাউনের সামনে মূসা (আঃ)-কে প্রথম যে বাক্যটি বলতে বলা হলো, তা এই ছয়টি আরবি শব্দে। আগের আয়াত, ৭৯:১৭, কাজ আর তার কারণ দুটোই দিয়েছে: ফেরাউনের কাছে যাও, সে সীমা ছাড়িয়েছে। আমাদের আয়াতের শুরুর ফা অক্ষরটি যাওয়ার সঙ্গে বলাকে জুড়ে দেয়। তাঁকে শুধু কাজটাই দেওয়া হয়নি, প্রথম কথাগুলোও দেওয়া হয়েছে। আর সেই কথা একটা প্রশ্ন।"
          },
          {
            "en": "The question does not stand alone. The next verse, 79:19, carries it on: and that I guide you to your Lord, so that you fear. The articles on 79:16, 79:20 and 79:22 already walk through the passage, from the call in the valley to the sign and the turning away, and this article does not retell it. It stays with the six words of the offer, and above all with the verb tazakka, which the commentators explain, and the readers pronounce, in several ways.",
            "bn": "প্রশ্নটা একা দাঁড়িয়ে নেই। পরের আয়াত, ৭৯:১৯, কথাটা টেনে নিয়ে যায়: আর আমি তোমাকে তোমার রবের দিকে পথ দেখাব, যাতে তুমি ভয় কর। উপত্যকার ডাক থেকে নিদর্শন দেখানো আর মুখ ফিরিয়ে নেওয়া পর্যন্ত পুরো ঘটনা ৭৯:১৬, ৭৯:২০ ও ৭৯:২২ আয়াতের লেখাগুলোতে আছে। এখানে তার পুনরাবৃত্তি হবে না। এ লেখা থাকবে প্রস্তাবের এই ছয়টি শব্দের কাছে, বিশেষ করে তাযাক্কা ক্রিয়াটির কাছে। তাফসীরকারেরা এর ব্যাখ্যা দেন একাধিকভাবে, কারীরা এর উচ্চারণও করেন একাধিকভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Question Leaves Unsaid",
          "bn": "প্রশ্নে যা উহ্য থাকে"
        },
        "p": [
          {
            "en": "Word by word the opening runs: hal, a particle of question; laka, for you; ila, towards; an tazakka, that you purify yourself. Put stiffly into English, it asks whether there is, for Fir'awn, anything leading towards purification. The sentence names no verb of wanting or of answering, and each commentator, in glossing it, supplies the missing link in his own words. What they supply shows how each of them heard the tone of the question.",
            "bn": "শব্দ ধরে ধরে দেখলে: হাল, প্রশ্নবোধক অব্যয়; লাকা, তোমার জন্য; ইলা, দিকে; আন তাযাক্কা, যে তুমি নিজেকে পবিত্র করবে। আক্ষরিকভাবে বললে প্রশ্নটা দাঁড়ায়: ফেরাউনের জন্য পবিত্রতার দিকে নিয়ে যাওয়ার মতো কিছু আছে কি? চাওয়া বা সাড়া দেওয়ার কোনো ক্রিয়া বাক্যে নেই। তাফসীরকারেরা ব্যাখ্যা করতে গিয়ে প্রত্যেকে নিজের ভাষায় সেই ফাঁকটা পূরণ করেন। কে কী দিয়ে পূরণ করলেন, তা থেকেই বোঝা যায় প্রশ্নের সুরটা কে কীভাবে শুনেছেন।"
          },
          {
            "en": "Ibn Kathir supplies a verb of answering: will you respond to a path and a way by which you will be purified, and submit, and obey? The abridged English rendering of his work keeps the same shape: will you respond to the path and way that will purify you. Al-Muyassar supplies a verb of wishing: atawaddu, would you like to purify yourself? Both keep the sentence a question, and both leave the decision with the person being asked. Neither turns it into a command.",
            "bn": "ইবন কাসীর এখানে সাড়া দেওয়ার ক্রিয়া বসান: তুমি কি এমন এক পথ ও পদ্ধতিতে সাড়া দেবে, যাতে তুমি পবিত্র হবে, আত্মসমর্পণ করবে আর আনুগত্য করবে? তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই গড়ন: যে পথ তোমাকে পবিত্র করবে, তাতে কি তুমি সাড়া দেবে? মুয়াসসার বসায় ইচ্ছার ক্রিয়া: আতাওয়াদ্দু, তুমি কি নিজেকে পবিত্র করতে চাও? দুজনের কাছেই বাক্যটা প্রশ্নই থাকে, আর সিদ্ধান্তটা থাকে যাকে জিজ্ঞেস করা হচ্ছে তার হাতে। কেউই একে আদেশ বানিয়ে ফেলেননি।"
          },
          {
            "en": "As-Sa'di supplies something else again, a prize. Is there for you, he writes, an interest in a praiseworthy trait and a fine merit, which people of understanding compete for, namely that you purify yourself? On his reading the question does more than ask whether Fir'awn is willing. It holds out something valuable and invites him to want it. The verse's words are spare, and the three glosses fill them in different ways: with an answer, with a wish and with a prize.",
            "bn": "সা'দী আরেক রকম জিনিস বসান, একটা পুরস্কার। তিনি লেখেন: এমন এক প্রশংসনীয় গুণ আর সুন্দর মর্যাদার প্রতি তোমার কি আগ্রহ আছে, যার জন্য বুদ্ধিমানেরা প্রতিযোগিতা করে? আর সেটা হলো নিজেকে পবিত্র করা। তাঁর ব্যাখ্যায় প্রশ্নটা শুধু ফেরাউন রাজি কি না তা জানতে চায় না। একটা মূল্যবান জিনিস সামনে তুলে ধরে, আর সেটা চাইতে তাকে ডাকে। আয়াতের শব্দ অল্প। তিনটি ব্যাখ্যা তা ভরিয়ে তোলে তিনভাবে: সাড়া দিয়ে, ইচ্ছা দিয়ে, আর পুরস্কার দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Washed Clean, Then Adorned",
          "bn": "ধুয়ে সাফ, তারপর সাজানো"
        },
        "p": [
          {
            "en": "What, then, is tazakka? At-Tabari gives the plainest gloss: is there for you a way to cleansing yourself of the filth of kufr, and believing in your Lord? His sentence holds two movements, a removal and a belief. Al-Qurtubi puts it as becoming Muslim: tuslim, so that you are cleansed of sins. In his wording the purity follows from the submission, as a result follows its cause. In at-Tabari's, the cleansing comes first and belief stands beside it.",
            "bn": "তাহলে তাযাক্কা মানে কী? সবচেয়ে সোজা ব্যাখ্যা দেন তাবারী: কুফরের ময়লা থেকে নিজেকে পাক করার আর তোমার রবের প্রতি ঈমান আনার কোনো আগ্রহ কি তোমার আছে? তাঁর বাক্যে দুটি কাজ: একটা ঝেড়ে ফেলা, আরেকটা বিশ্বাস করা। কুরতুবী বলেন মুসলিম হওয়ার কথা: তুসলিম, তুমি ইসলাম গ্রহণ করবে, ফলে গুনাহ থেকে পাক হবে। তাঁর ভাষায় পবিত্রতা আসে আত্মসমর্পণের ফল হয়ে। তাবারীর ভাষায় আগে আসে পাক হওয়া, আর তার পাশে দাঁড়ায় ঈমান।"
          },
          {
            "en": "Al-Baghawi names the filth more exactly: shirk, the joining of partners to Allah. To purify yourself, he writes, is to be cleansed of shirk, that is, to submit and to set things right, tuslim wa tuslih. Ibn Kathir's Arabic pairs submission with obedience instead: tuslim wa tuti'. Both keep submission, and the second word differs, setting right in the first, doing as commanded in the second. Read together, tazakka asks for a change of belief and a change of conduct.",
            "bn": "বাগাভী ময়লাটার নাম আরও নির্দিষ্ট করে বলেন: শিরক, আল্লাহর সঙ্গে শরিক করা। তাঁর ভাষায় নিজেকে পবিত্র করা মানে শিরক থেকে পাক হওয়া, অর্থাৎ তুসলিম ওয়া তুসলিহ, আত্মসমর্পণ করা আর নিজেকে শুধরে নেওয়া। ইবন কাসীরের আরবি তাফসীরে আত্মসমর্পণের সঙ্গী আনুগত্য: তুসলিম ওয়া তুতী'। আত্মসমর্পণ দুজনের কাছেই আছে, পার্থক্য দ্বিতীয় শব্দে। বাগাভীর শব্দ শুধরে নেওয়ার, ইবন কাসীরের শব্দ হুকুম মেনে চলার। দুটো মিলিয়ে পড়লে তাযাক্কা চায় বিশ্বাসের বদল আর আচরণেরও বদল।"
          },
          {
            "en": "As-Sa'di names two stains, kufr and tughyan, disbelief and overstepping. The second shares its root with the verb used of Fir'awn in 79:17, tagha, he has transgressed. The purification he describes is a passage out of both, towards faith and righteous action. Al-Muyassar adds the other half of the picture: rid yourself of defects and adorn yourself with faith. In his gloss purity is not only a washing away but a dressing, the place cleared of faults and then filled.",
            "bn": "সা'দী দুটি দাগের নাম বলেন: কুফর আর তুগইয়ান, অবিশ্বাস আর সীমালঙ্ঘন। ৭৯:১৭ আয়াতে ফেরাউন সম্পর্কে যে ক্রিয়া এসেছে, তাগা, সে সীমা ছাড়িয়েছে, দ্বিতীয় শব্দটি সেই একই ধাতু থেকে। তাঁর বর্ণিত পবিত্রতা হলো এ দুটো থেকে বেরিয়ে ঈমান আর নেক আমলের দিকে যাওয়া। মুয়াসসার ছবির বাকি অর্ধেকটা যোগ করে: নিজেকে ত্রুটি থেকে মুক্ত করো আর ঈমান দিয়ে সাজাও। তার ব্যাখ্যায় পবিত্রতা শুধু ধুয়ে ফেলা নয়, সাজানোও। আগে দোষ সরিয়ে জায়গা খালি করা, তারপর তা ভরে তোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Islam Wherever the Word Appears",
          "bn": "যেখানে শব্দটি, সেখানে ইসলাম"
        },
        "p": [
          {
            "en": "At-Tabari brings a report from Ibn Zayd, through Yunus and Ibn Wahb, that reads the verb by its use across the Book. Hal laka ila an tazakka, Ibn Zayd said, means: to become Muslim. Then he widened it: at-tazakki in the whole of the Qur'an is Islam. He recited three passages to show it. In 20:76, dhalika jaza'u man tazakka, that is the reward of whoever purifies himself, he glossed: whoever became Muslim. In 80:3, la'allahu yazzakka, perhaps he would be purified: he would become Muslim.",
            "bn": "তাবারী ইবন যায়দের একটি বক্তব্য আনেন, ইউনুস ও ইবন ওয়াহবের সূত্রে। এতে ক্রিয়াটিকে পড়া হয়েছে গোটা কিতাবে তার ব্যবহার দেখে। ইবন যায়দ বলেন, হাল লাকা ইলা আন তাযাক্কা মানে: ইসলাম গ্রহণের দিকে। তারপর কথাটা আরও বড় করেন: পুরো কুরআনে তাযাক্কী মানেই ইসলাম। প্রমাণ হিসেবে তিনি তিনটি আয়াত পড়েন। ২০:৭৬ আয়াতে, যালিকা জাযাউ মান তাযাক্কা, এটা তার প্রতিদান যে পবিত্র হলো; তাঁর ব্যাখ্যা: যে মুসলিম হলো। ৮০:৩ আয়াতে, লা'আল্লাহু ইয্যাক্কা, হয়তো সে পবিত্র হতো; অর্থাৎ সে মুসলিম হতো।"
          },
          {
            "en": "The third was 80:7, wa ma 'alayka alla yazzakka, and it is not on you if he is not purified: if he does not become Muslim. Ibn Zayd's rule is a general claim about the Qur'an's usage, and at-Tabari reports it without objection. Here it fits the scene closely. Fir'awn was not being asked to polish his manners while remaining what he was. The offer at the start of the mission was the offer of Islam itself, put in the language of purity.",
            "bn": "তৃতীয়টি ৮০:৭, ওয়ামা আলাইকা আল্লা ইয্যাক্কা, সে পবিত্র না হলে তোমার কোনো দায় নেই; অর্থাৎ সে মুসলিম না হলে। ইবন যায়দের নিয়মটা কুরআনের শব্দ-ব্যবহার নিয়ে একটা সাধারণ দাবি, আর তাবারী কোনো আপত্তি ছাড়াই তা উদ্ধৃত করেন। এখানে দৃশ্যের সঙ্গে তা খুব মিলে যায়। ফেরাউনকে বলা হয়নি, যা আছ তা-ই থেকে শুধু আদবকায়দা একটু ঘষেমেজে নাও। মিশনের শুরুতেই যে প্রস্তাব, তা ছিল খোদ ইসলামের প্রস্তাব, পবিত্রতার ভাষায় বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Bearing Witness to One God",
          "bn": "এক আল্লাহর সাক্ষ্য"
        },
        "p": [
          {
            "en": "Two early reports make the purification more concrete still. At-Tabari gives the first with its chain: from Sa'id ibn 'Abd Allah ibn 'Abd al-Hakam, from Hafs ibn 'Umar al-'Adani, from al-Hakam ibn Aban, from 'Ikrima, on the words of Musa (AS) to Fir'awn. 'Ikrima said the question means: is there for you a way to saying la ilaha illa llah, there is no god but Allah? On his reading the whole purification opens with a single sentence.",
            "bn": "দুটি প্রাচীন বর্ণনা পবিত্রতার কথাটাকে আরও স্পষ্ট করে। প্রথমটি তাবারী আনেন সনদসহ: সাঈদ ইবন আব্দুল্লাহ ইবন আব্দুল হাকাম থেকে, হাফস ইবন উমর আল-আদানী থেকে, আল-হাকাম ইবন আবান থেকে, ইকরিমা থেকে, ফেরাউনের প্রতি মূসা (আঃ)-এর কথা প্রসঙ্গে। ইকরিমা বলেন, প্রশ্নটার মানে: লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই, এ কথা বলার দিকে তোমার কি আগ্রহ আছে? তাঁর ব্যাখ্যায় গোটা পবিত্রতার শুরু একটিমাত্র বাক্যে।"
          },
          {
            "en": "Al-Qurtubi relays a close parallel from Ibn 'Abbas, by way of ad-Dahhak: is there for you a way to bearing witness that there is no god but Allah? Al-Baghawi gives the same words under Ibn 'Abbas's name, with no narrator between them shown. 'Ikrima's report has saying, Ibn 'Abbas's has bearing witness. These are reports from early authorities about what the verse means, not words of the Prophet ﷺ, and they are given here as the commentators give them.",
            "bn": "কুরতুবী প্রায় একই কথা আনেন ইবন আব্বাস (রাঃ) থেকে, দাহহাকের সূত্রে: আল্লাহ ছাড়া কোনো ইলাহ নেই, এ সাক্ষ্য দেওয়ার দিকে তোমার কি আগ্রহ আছে? বাগাভীও একই কথা দেন ইবন আব্বাসের নামে, মাঝখানের কোনো বর্ণনাকারীর নাম ছাড়া। ইকরিমার বর্ণনায় শব্দটা বলা, ইবন আব্বাসের বর্ণনায় সাক্ষ্য দেওয়া। এগুলো আয়াতের অর্থ নিয়ে পূর্বসূরিদের বক্তব্য, নবী ﷺ-এর বাণী নয়। তাফসীরকারেরা যেভাবে দিয়েছেন, এখানে সেভাবেই রাখা হলো।"
          },
          {
            "en": "Set beside the glosses of the last section, these reports do not compete with them. Ibn Zayd says Islam; 'Ikrima and Ibn 'Abbas name the testimony with which Islam begins; at-Tabari speaks of cleansing from kufr and believing; al-Baghawi of cleansing from shirk. The commentators are describing a single change from different sides: the door, the words spoken on its threshold, and the stain left behind on the other side of it.",
            "bn": "আগের অংশের ব্যাখ্যাগুলোর পাশে রাখলে এ বর্ণনাগুলো তাদের সঙ্গে পাল্লা দেয় না। ইবন যায়দ বলেন ইসলাম। ইকরিমা ও ইবন আব্বাস সেই সাক্ষ্যের কথা বলেন, যা দিয়ে ইসলাম শুরু হয়। তাবারী বলেন কুফর থেকে পাক হয়ে ঈমান আনার কথা, বাগাভী শিরক থেকে পাক হওয়ার কথা। তাফসীরকারেরা আসলে একটিমাত্র বদলের কথাই বলছেন, ভিন্ন ভিন্ন দিক থেকে। কেউ দেখান দরজাটা, কেউ দরজার মুখে উচ্চারিত কথা, কেউ দরজার ওপারে ফেলে আসা দাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Tazzakka, With the Zay Doubled",
          "bn": "তাশদীদসহ তায্যাক্কা"
        },
        "p": [
          {
            "en": "The verb is also read in two ways. At-Tabari reports that the general body of Madinan readers read tazzakka, with the zay doubled, while the general body of readers of Kufa and Basra read tazakka, with a single, light zay. Al-Qurtubi names readers instead of cities: Nafi' and Ibn Kathir read the doubled form, and the rest read it light. The Ibn Kathir in his list is a Qur'an reader of that name, not the commentator quoted elsewhere in this article.",
            "bn": "ক্রিয়াটির পাঠও দুই রকম। তাবারী জানান, মদীনার অধিকাংশ কারী পড়েছেন তায্যাক্কা, যা হরফে তাশদীদ দিয়ে। আর কূফা ও বসরার অধিকাংশ কারী পড়েছেন তাযাক্কা, যা হরফ হালকা রেখে, তাশদীদ ছাড়া। কুরতুবী শহরের বদলে কারীদের নাম বলেন: নাফে' ও ইবন কাসীর তাশদীদসহ পড়েছেন, বাকিরা হালকা। তাঁর তালিকার এই ইবন কাসীর একই নামের একজন কারী। এ লেখার অন্য জায়গায় যে তাফসীরকারের কথা এসেছে, তিনি নন।"
          },
          {
            "en": "Al-Baghawi lists the people of the Hijaz and Ya'qub for the doubled reading and the others for the light one. He and al-Qurtubi both explain how the two forms come from a single base. The verb is tatazakka, opening with two ta's. In the doubled reading the second ta is merged into the zay, which is why the zay is doubled; in the light reading that ta is simply dropped. For al-Baghawi both readings then carry one meaning: to be cleansed of shirk.",
            "bn": "বাগাভী তাশদীদের পাঠে রাখেন হিজাযের লোকদের আর ইয়াকুবকে, হালকা পাঠে বাকিদের। দুটি রূপ যে একই মূল থেকে এসেছে, বাগাভী ও কুরতুবী দুজনেই তা বুঝিয়ে দেন। মূল ক্রিয়া তাতাযাক্কা, শুরুতে দুটি তা। তাশদীদের পাঠে দ্বিতীয় তা যা হরফের ভেতরে মিশে যায়, তাই যা দ্বিত্ব পায়। হালকা পাঠে সেই তা সোজা বাদ পড়ে। বাগাভীর কাছে দুটো পাঠের অর্থ একই: শিরক থেকে পাক হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu 'Amr Chooses the Light",
          "bn": "আবু আমরের বেছে নেওয়া পাঠ"
        },
        "p": [
          {
            "en": "Not everyone held that the two readings mean the same. At-Tabari reports, as something related from him, that Abu 'Amr took tazzakka with the doubled zay to mean giving alms, the zakah: tatazakka, with the ta then merged. But Musa (AS) did not call Fir'awn to give alms while he was a disbeliever, Abu 'Amr reasoned; he called him to Islam. So the light tazakka is the sense meant here: to be pure, a believer.",
            "bn": "দুটি পাঠের অর্থ এক, এ কথা সবাই মানেননি। তাবারী জানান, আবু আমর থেকে এমন কথা বর্ণিত আছে: যা হরফে তাশদীদসহ তায্যাক্কা মানে যাকাত দিয়ে সদকা করা, মূল রূপ তাতাযাক্কা, পরে তা মিশে গেছে। আবু আমরের যুক্তি: মূসা (আঃ) কাফির অবস্থায় ফেরাউনকে সদকা দিতে ডাকেননি, ডেকেছিলেন ইসলামের দিকে। তাই এখানে উদ্দেশ্য হালকা তাযাক্কা, অর্থাৎ পবিত্র হওয়া, মুমিন হওয়া।"
          },
          {
            "en": "Al-Qurtubi gives the same argument in Abu 'Amr's own voice and ends with his decision: for this reason we chose the light reading. At-Tabari's paragraph closes with a judgement on language: the light zay is the more eloquent of the two readings in Arabic. Al-Baghawi, as seen above, does not draw Abu 'Amr's line at all, and gives both readings the meaning of cleansing oneself of shirk. Each of these positions is reported here as its holder's own, and none is settled.",
            "bn": "কুরতুবী একই যুক্তি আবু আমরের নিজের মুখে দেন, আর শেষ করেন তাঁর সিদ্ধান্ত দিয়ে: এ কারণেই আমরা হালকা পাঠ বেছে নিয়েছি। তাবারীর অনুচ্ছেদ শেষ হয় ভাষা নিয়ে এক মন্তব্যে: আরবিতে দুটি পাঠের মধ্যে তাশদীদহীন যা-ই বেশি বিশুদ্ধ। বাগাভী, আগেই দেখা গেছে, আবু আমরের এই পার্থক্য টানেন না, দুটো পাঠকেই শিরক থেকে পাক হওয়ার অর্থে নেন। প্রতিটি মত এখানে তার নিজের ধারকের নামেই রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          },
          {
            "en": "Whichever way the verb is read, the debate leaves something worth keeping. Abu 'Amr's argument rests on an order: faith comes before almsgiving, and a man who has not yet believed is first asked for the inner change. Al-Baghawi reaches the same inner change by another road, reading both forms as cleansing from shirk. Neither reading has Musa (AS) open with a demand on Fir'awn's wealth. What is asked of him first lies in his heart.",
            "bn": "ক্রিয়াটি যেভাবেই পড়া হোক, এ বিতর্ক থেকে রাখার মতো একটা কথা পাওয়া যায়। আবু আমরের যুক্তি একটা ক্রমের ওপর দাঁড়ানো: যাকাতের আগে ঈমান। যে এখনো ঈমান আনেনি, তার কাছে আগে চাওয়া হয় ভেতরের বদল। বাগাভী অন্য পথ ধরে একই জায়গায় পৌঁছান, দুটো রূপকেই শিরক থেকে পাক হওয়া বলে পড়ে। কোনো পাঠেই মূসা (আঃ) ফেরাউনের সম্পদের দাবি দিয়ে শুরু করেন না। তার কাছে প্রথম যা চাওয়া হয়, তা তার অন্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration, One Past Ruler",
          "bn": "হাদীস নেই, অতীতের এক শাসক"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse, at-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir, as-Sa'di and al-Muyassar, attaches a hadith of the Prophet ﷺ to it, and none gives an occasion of revelation, so no hadith is cited here. Al-Qurtubi does record a report from Sakhr ibn Juwayriya about the sending of Musa (AS), with no chain and no source named; this article leaves it aside.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর, সা'দী ও মুয়াসসার, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। কুরতুবী মূসা (আঃ)-কে পাঠানো প্রসঙ্গে সাখর ইবন জুওয়াইরিয়ার একটি বর্ণনা উল্লেখ করেন, তবে কোনো সনদ বা উৎসের নাম ছাড়া। এ লেখা সেটা পাশে সরিয়ে রেখেছে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a message carried to one ruler of the past, named in 79:17 as a man who had transgressed. It licenses nothing against any living person, ruler, state or community, and gives no reader the right to cast anyone today as Fir'awn. If anything, the verse points the other way: the man the Qur'an names as having overstepped every bound was offered purification in the very first words sent to him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তার ভাষায় আছে: অতীতের একজন শাসকের কাছে পাঠানো একটি বার্তা, যাকে ৭৯:১৭ আয়াতে সীমালঙ্ঘনকারী বলা হয়েছে। আজকের কোনো জীবিত মানুষ, শাসক, রাষ্ট্র বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে আজ ফেরাউন বানিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। বরং আয়াতটি উল্টো দিকে ইশারা করে। যাকে কুরআন সব সীমা ছাড়ানো লোক বলেছে, তার কাছে পাঠানো একেবারে প্রথম কথাতেই ছিল পবিত্রতার প্রস্তাব।"
          }
        ]
      },
      {
        "h": {
          "en": "An Offer Still Being Made",
          "bn": "প্রস্তাব এখনো খোলা"
        },
        "p": [
          {
            "en": "Return to the shape of the sentence. Fir'awn had transgressed, and the first words sent to him were not a list of his crimes but a question about what he might become. As-Sa'di heard in it a trait the wise compete for, Ibn Kathir a path a man may answer, al-Muyassar a wish he may hold. The question leaves its hearer free to say yes. That freedom is part of the offer's mercy and part of its weight, since 79:21 reports how he used it.",
            "bn": "বাক্যটার গড়নে আবার ফিরে আসি। ফেরাউন সীমা ছাড়িয়েছিল, অথচ তার কাছে পাঠানো প্রথম কথা তার অপরাধের তালিকা নয়। বরং প্রশ্ন, সে কী হয়ে উঠতে পারে তা নিয়ে। সা'দী এতে শুনেছেন এমন গুণের কথা, যার জন্য বুদ্ধিমানেরা পাল্লা দেয়। ইবন কাসীর শুনেছেন এমন পথের কথা, যাতে মানুষ সাড়া দিতে পারে। মুয়াসসার শুনেছে মনের এক চাওয়ার কথা। প্রশ্নটা শ্রোতাকে হ্যাঁ বলার স্বাধীনতা দেয়। এই স্বাধীনতা প্রস্তাবের রহমতও, আবার তার ভারও। সে স্বাধীনতা সে কীভাবে কাজে লাগাল, ৭৯:২১ আয়াত তা জানায়।"
          },
          {
            "en": "For a reader the verse becomes a question about two roles. When I am the one addressed, a reminder or a correction can sound like an accusation, and the self's first wish is to defend. The verse invites hearing it as Musa (AS) was told to frame it: is there for you a way to purity? When I am the one speaking, the same verse asks whether I open with an offer or with a verdict. Ibn Zayd tied the word to Islam itself, and that offer is still being made.",
            "bn": "পাঠকের কাছে আয়াতটি দুই ভূমিকার প্রশ্ন হয়ে ওঠে। যখন আমাকে উদ্দেশ করে বলা হয়, তখন কোনো উপদেশ বা সংশোধন অভিযোগের মতো শোনাতে পারে, আর নফসের প্রথম ইচ্ছা হয় নিজেকে বাঁচানো। আয়াত ডাকে কথাটা সেভাবে শুনতে, যেভাবে মূসা (আঃ)-কে তা বলতে বলা হয়েছিল: পবিত্রতার দিকে তোমার কি আগ্রহ আছে? আর যখন আমি বলছি, তখন একই আয়াত জিজ্ঞেস করে, আমি কি শুরু করি প্রস্তাব দিয়ে, নাকি রায় দিয়ে। ইবন যায়দ শব্দটিকে খোদ ইসলামের সঙ্গে বেঁধেছেন, আর সেই প্রস্তাব আজও দেওয়া হচ্ছে।"
          }
        ]
      }
    ]
  },
  "79:20": {
    "sections": [
      {
        "h": {
          "en": "Proof Follows the Invitation",
          "bn": "দাওয়াতের পরে প্রমাণ"
        },
        "p": [
          {
            "en": "Verse 79:15 opens a story with a question: has the account of Musa (AS) reached you? The abridged English Ibn Kathir reads the whole passage as Allah informing His Messenger ﷺ about Musa, whom He sent to Fir'awn and supported with miracles. In 79:16 to 79:19 the Lord calls Musa in the sacred valley of Tuwa, tells him that Fir'awn has transgressed, and gives him the very words to say: would you purify yourself, and let me guide you to your Lord, so that you fear Him?",
            "bn": "৭৯:১৫ আয়াতে কাহিনিটা শুরু হয় একটি প্রশ্ন দিয়ে: মূসা (আঃ)-এর বৃত্তান্ত কি তোমার কাছে পৌঁছেছে? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর পুরো অংশটাকে পড়ে এভাবে: আল্লাহ তাঁর রাসূল ﷺ-কে মূসার খবর জানাচ্ছেন, যাঁকে তিনি ফেরাউনের কাছে পাঠিয়েছিলেন আর মুজিযা দিয়ে শক্তি জুগিয়েছিলেন। ৭৯:১৬ থেকে ৭৯:১৯ আয়াতে রব পবিত্র তুয়া প্রান্তরে মূসাকে ডাকেন। জানিয়ে দেন, ফেরাউন সীমা ছাড়িয়েছে। তারপর মুখের কথাগুলোও শিখিয়ে দেন: তুমি কি পবিত্র হতে চাও? আমি কি তোমাকে তোমার রবের পথ দেখাব, যাতে তুমি তাঁকে ভয় কর?"
          },
          {
            "en": "Our verse follows in three Arabic words: fa-arahu al-ayata al-kubra, then he showed him the great sign. In the order of the passage the showing comes after the speaking. Ibn Kathir, in the Arabic, makes the link explicit: Musa made apparent to him, along with this true call, a strong proof and a clear evidence of the truth of what he had brought from Allah. The invitation is spoken first, and the sign arrives beside it, as its support rather than its substitute.",
            "bn": "তারপর আসে আমাদের আয়াত, আরবিতে তিনটি শব্দ: ফা-আরাহুল আয়াতাল কুবরা, অতঃপর তিনি তাকে মহানিদর্শন দেখালেন। অংশটার ক্রম খেয়াল করুন। আগে কথা, তারপর দেখানো। আরবি তাফসীরে ইবন কাসীর যোগসূত্রটা স্পষ্ট করে দেন: এই সত্য দাওয়াতের সঙ্গে মূসা তার সামনে তুলে ধরলেন মজবুত প্রমাণ আর পরিষ্কার দলিল, যা দেখায় যে তিনি আল্লাহর কাছ থেকে যা এনেছেন তা সত্য। দাওয়াত আগে উচ্চারিত হয়, নিদর্শন আসে তার পাশে। নিদর্শন দাওয়াতের জায়গা নেয় না, তাকে মজবুত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to See, and What",
          "bn": "দেখানো হলো, কিন্তু কী"
        },
        "p": [
          {
            "en": "Fa-arahu is a verb with its object attached: he showed him. Its root is r-'-y, the root of seeing, so the verse does not say that Fir'awn saw; it says Musa caused him to see. At-Tabari restates the clause with every part named: fa-ara Musa Fir'awna al-ayata al-kubra, Musa showed Fir'awn the great sign. Qatada, in a report at-Tabari carries, says the same thing from the other side: he saw the hand of Musa and his staff.",
            "bn": "ফা-আরাহু হলো কর্মসহ একটি ক্রিয়া: তিনি তাকে দেখালেন। এর ধাতু র-আ-ই, দেখার ধাতু। তাই আয়াত বলছে না যে ফেরাউন দেখল। বলছে, মূসা তাকে দেখালেন। তাবারী বাক্যটা আবার বলেন প্রতিটি অংশের নাম ধরে: ফা-আরা মূসা ফিরআউনাল আয়াতাল কুবরা, মূসা ফেরাউনকে মহানিদর্শন দেখালেন। তাবারীর উদ্ধৃত এক বর্ণনায় কাতাদা একই কথা বলেন উল্টো দিক থেকে: সে মূসার হাত আর তাঁর লাঠি দেখল।"
          },
          {
            "en": "Al-ayata is the sign, and the commentators gloss it with words of evidence. At-Tabari writes al-dalala, the indication, and says what it indicated: that Musa was a messenger whom Allah had sent to him. Al-Qurtubi and al-Muyassar both write al-'alama al-'uzma, the greatest mark, and al-Qurtubi adds wa-hiya al-mu'jiza, and that is the miracle. Ibn Kathir uses two words of argument, hujja and dalil, proof and evidence, both qualified: strong, and clear.",
            "bn": "আল-আয়াতা মানে নিদর্শন। তাফসীরকারেরা এর ব্যাখ্যায় প্রমাণ-বোঝানো শব্দ ব্যবহার করেন। তাবারী লেখেন আদ-দালালা, ইঙ্গিত বা নির্দেশক, আর বলে দেন কীসের নির্দেশক: মূসা এমন এক রাসূল, যাঁকে আল্লাহ তার কাছে পাঠিয়েছেন। কুরতুবী ও মুয়াসসার দুজনেই লেখেন আল-আলামাতুল উজমা, সবচেয়ে বড় চিহ্ন। কুরতুবী যোগ করেন, ওয়া হিয়াল মু'জিযা, আর সেটাই মুজিযা। ইবন কাসীর যুক্তির দুটি শব্দ আনেন, হুজ্জা ও দলিল, প্রমাণ ও সাক্ষ্য। প্রথমটা মজবুত, দ্বিতীয়টা পরিষ্কার।"
          },
          {
            "en": "Al-kubra is a feminine adjective from the root k-b-r, matching the feminine noun it describes. English renderings give great or greatest, and the glosses above keep that height with 'uzma. Together the three words make a short and finished clause: an act, a person on the receiving end, and the thing shown. Who received it is not in doubt, since the passage has already named Fir'awn in 79:17. What exactly was shown is the point where the commentators part.",
            "bn": "আল-কুবরা ক-ব-র ধাতুর বিশেষণ। যে বিশেষ্যের বিশেষণ, সেটি স্ত্রীলিঙ্গ, তাই এটিও স্ত্রীলিঙ্গ। অনুবাদে আসে বড় বা সবচেয়ে বড়, আর ওপরের ব্যাখ্যাগুলো উজমা শব্দে সেই উচ্চতা ধরে রাখে। তিনটি শব্দ মিলে ছোট কিন্তু পূর্ণ এক বাক্য: একটি কাজ, যাকে দেখানো হলো সেই ব্যক্তি, আর যা দেখানো হলো। কাকে দেখানো হলো, তাতে সন্দেহ নেই, কারণ ৭৯:১৭ আয়াতেই ফেরাউনের নাম এসে গেছে। ঠিক কী দেখানো হয়েছিল, সেখানেই তাফসীরকারদের পথ আলাদা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Staff and the Hand Together",
          "bn": "লাঠি আর হাত একসঙ্গে"
        },
        "p": [
          {
            "en": "At-Tabari's own answer names both. That sign, he writes, was the hand of Musa when he drew it out white for the onlookers, and his staff when it turned into a clear serpent, thu'ban mubin. He adds that the people of interpretation said the like, and lists them. Al-Hasan: his hand and his staff. Mujahid, by way of Ibn Abi Najih: his staff and his hand. Qatada, through Sa'id: he saw the hand of Musa and his staff, and they are two signs.",
            "bn": "তাবারী নিজের উত্তরে দুটোরই নাম নেন। তিনি লেখেন, সেই নিদর্শন ছিল মূসার হাত, যখন তিনি তা বের করলেন দর্শকদের চোখে সাদা হয়ে, আর তাঁর লাঠি, যখন তা পরিণত হলো স্পষ্ট অজগরে, সু'বান মুবীন। তিনি জানান, তাফসীরবিদেরাও এমনই বলেছেন, তারপর তাঁদের নাম দেন। হাসান বলেন: তাঁর হাত ও তাঁর লাঠি। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: তাঁর লাঠি ও তাঁর হাত। সাঈদের সূত্রে কাতাদা বলেন: সে মূসার হাত ও লাঠি দেখল, আর এ দুটি দুই নিদর্শন।"
          },
          {
            "en": "Qatada appears a second time, through Ma'mar, with the same pair: his staff and his hand. At-Tabari also shows his working on the chain for al-Hasan's report. He writes that the chain stands so in his book, and that he thinks it actually ran through Nuh ibn Qays. It is a small admission, but it is a source telling you where its own record is unsure. The reading does not hang on that chain, since Mujahid and Qatada give the same pair.",
            "bn": "মা'মারের সূত্রে কাতাদাকে আরেকবার পাওয়া যায়, একই জোড়া নিয়ে: তাঁর লাঠি ও তাঁর হাত। হাসানের বর্ণনার সনদ নিয়েও তাবারী নিজের হিসাব খোলাখুলি দেখান। তিনি লেখেন, সনদটা তাঁর কিতাবে এভাবেই আছে, তবে তাঁর ধারণা, আসলে তা এসেছে নূহ ইবন কায়সের মাধ্যমে। স্বীকারোক্তিটা ছোট। তবু এখানে একটি উৎস নিজেই জানিয়ে দিচ্ছে, তার নথির কোন জায়গায় অনিশ্চয়তা আছে। ব্যাখ্যাটা অবশ্য ওই সনদের উপর ঝুলে নেই, কারণ মুজাহিদ ও কাতাদা একই জোড়ার কথা বলেন।"
          },
          {
            "en": "Two shorter works agree. Al-Baghawi gives a single line: and it is the staff and the white hand. Al-Muyassar writes: the greatest mark, the staff and the hand. So at-Tabari, al-Baghawi and al-Muyassar, with al-Hasan, Mujahid and Qatada behind them, take the great sign as both wonders shown together. It is the reading given most often in the texts consulted for this verse. It is not the only reading, and al-Qurtubi's list shows why it cannot simply be declared the answer.",
            "bn": "দুটি সংক্ষিপ্ত তাফসীরও একমত। বাগাভী এক লাইনে বলেন: আর তা হলো লাঠি ও সাদা হাত। মুয়াসসার লেখে: সবচেয়ে বড় চিহ্ন, লাঠি ও হাত। তাহলে তাবারী, বাগাভী ও মুয়াসসার, আর তাঁদের পেছনে হাসান, মুজাহিদ ও কাতাদা, মহানিদর্শন বলতে বোঝেন একসঙ্গে দেখানো দুটি অলৌকিক ঘটনা। এ আয়াতের জন্য আনা তাফসীরগুলোতে এই ব্যাখ্যাই সবচেয়ে বেশিবার এসেছে। তবে এটাই একমাত্র ব্যাখ্যা নয়। কুরতুবীর তালিকা দেখায়, কেন একে সোজাসুজি চূড়ান্ত উত্তর বলে ঘোষণা করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Other Answers Recorded",
          "bn": "নথিতে থাকা অন্য উত্তর"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more. After defining the sign as the miracle, he records, as it is said, the staff alone. He then gives a report from ad-Dahhak from Ibn 'Abbas: the great sign, he said, is the staff. Ibn Zayd, in at-Tabari's list, answers with al-'asa wa-l-hayya, the staff and the serpent, which names the staff and what it became and does not mention the hand. On these reports the great sign is the staff in its change.",
            "bn": "কুরতুবী আরও কিছু মত জড়ো করেন। নিদর্শনকে মুজিযা বলে সংজ্ঞা দেওয়ার পর তিনি 'বলা হয়' কথাটি দিয়ে আনেন শুধু লাঠির কথা। তারপর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা দেন: মহানিদর্শন হলো লাঠি। তাবারীর তালিকায় ইবন যায়দ উত্তর দেন আল-আসা ওয়াল-হাইয়া, লাঠি ও সাপ। এতে লাঠি আর লাঠি যা হয়ে গেল তার নাম আছে, হাতের উল্লেখ নেই। এই বর্ণনাগুলো অনুযায়ী মহানিদর্শন হলো রূপ বদলে যাওয়া লাঠি।"
          },
          {
            "en": "Al-Qurtubi then records three further views, each introduced only as it is said: that the sign was the white hand, gleaming like the sun; that it was the splitting of the sea; and that al-ayah points to all of his signs and miracles together. He names nobody who held these three, and he does not rank them. Al-Hasan's view, his hand and his staff, also stands in al-Qurtubi's list, so the pair-reading sits there among the rest.",
            "bn": "এরপর কুরতুবী আরও তিনটি মত উল্লেখ করেন, প্রতিটিই শুধু 'বলা হয়' দিয়ে শুরু। প্রথম মত, নিদর্শন ছিল সাদা হাত, যা সূর্যের মতো ঝলমল করত। দ্বিতীয় মত, নিদর্শন ছিল সাগর দুভাগ হওয়া। তৃতীয় মত, আল-আয়াহ শব্দটি তাঁর সব নিদর্শন ও মুজিযার দিকে একসঙ্গে ইঙ্গিত করে। এই তিনটি মত কার, কুরতুবী কারও নাম বলেন না, আর কোনটিকে আগে রাখেন তাও জানান না। হাসানের মত, তাঁর হাত ও তাঁর লাঠি, কুরতুবীর তালিকাতেও আছে। ফলে জোড়ার ব্যাখ্যাটাও সেখানে অন্যগুলোর পাশে জায়গা পেয়েছে।"
          },
          {
            "en": "Ibn Kathir takes a different road and names no object at all. For him the great sign is a strong proof and a clear evidence of the truth of the message, and he leaves it there. This article does the same with the dispute. It reports each reading with its holder, the pair, the staff, the hand, the sea, the whole set, and chooses none of them. The verse itself says only al-ayata al-kubra, and the commentators did not agree on more than that.",
            "bn": "ইবন কাসীর ভিন্ন পথ ধরেন, কোনো বস্তুর নামই নেন না। তাঁর কাছে মহানিদর্শন মানে বার্তার সত্যতার মজবুত প্রমাণ ও পরিষ্কার দলিল। এর বেশি তিনি বলেন না। এ লেখাও বিতর্কটার বেলায় একই কাজ করে। জোড়া, লাঠি, হাত, সাগর, সব নিদর্শন একসঙ্গে, প্রতিটি ব্যাখ্যা তার বক্তার নামসহ জানিয়ে দেয়, কোনোটিকেই বেছে নেয় না। আয়াত নিজে শুধু বলে আল-আয়াতাল কুবরা। এর বেশি কিছুতে তাফসীরকারেরা একমত হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Singular Word for Several",
          "bn": "একবচনে একাধিক নিদর্শন"
        },
        "p": [
          {
            "en": "Qatada's phrase raises a question that the grammar invites. The verse says al-ayah, the sign, in the singular, yet Qatada says of the hand and the staff, wa-huma ayatan, and they are two signs. As-Sa'di meets the tension directly. Al-ayata al-kubra, he writes, means the genus of the great sign, jins al-ayah, and so it does not conflict with there being more than a single sign. On his reading the noun names a kind, and the kind can have several members.",
            "bn": "কাতাদার কথায় একটা প্রশ্ন জাগে, যা ব্যাকরণই সামনে আনে। আয়াতে আল-আয়াহ, নিদর্শন, একবচনে। অথচ হাত ও লাঠি সম্পর্কে কাতাদা বলেন, ওয়া হুমা আয়াতান, আর এ দুটি দুই নিদর্শন। সা'দী সরাসরি এর মীমাংসা করেন। তিনি লেখেন, আল-আয়াতাল কুবরা মানে মহানিদর্শনের শ্রেণি, জিনসুল আয়াহ। তাই নিদর্শন একাধিক হলেও তাতে কোনো বিরোধ নেই। তাঁর ব্যাখ্যায় শব্দটি একটি শ্রেণির নাম, আর সেই শ্রেণিতে কয়েকটি সদস্য থাকতে পারে।"
          },
          {
            "en": "As-Sa'di then quotes, without comment of his own, the words: so he threw his staff, and at once it was a clear serpent; and he drew out his hand, and at once it was white for the onlookers. Those words stand, letter for letter, at 7:107 and 7:108, and again at 26:32 and 26:33. Rather than describe the sign himself, he lets those verses say what it consisted of, and at-Tabari's gloss above uses the same phrases.",
            "bn": "এরপর সা'দী নিজের কোনো মন্তব্য ছাড়াই উদ্ধৃত করেন: অতঃপর তিনি তাঁর লাঠি ফেললেন, আর সঙ্গে সঙ্গে তা হয়ে গেল স্পষ্ট অজগর। আর তিনি তাঁর হাত বের করলেন, আর সঙ্গে সঙ্গে তা দর্শকদের চোখে সাদা। হুবহু এই শব্দগুলো আছে ৭:১০৭ ও ৭:১০৮ আয়াতে, আবার ২৬:৩২ ও ২৬:৩৩ আয়াতে। নিদর্শনটা কেমন ছিল, তা নিজে বর্ণনা না করে তিনি ওই আয়াতগুলোকেই বলতে দেন। ওপরে তাবারীর ব্যাখ্যাতেও একই শব্দবন্ধ এসেছে।"
          },
          {
            "en": "The staff and the hand themselves are treated at length elsewhere in this collection, and this article does not repeat that work. The reflection on 20:22 follows the hand and the words another sign; 27:12 takes up the nine signs and the lists of what they were; 28:32 reads the pair as two proofs for Fir'awn and his chiefs; and 26:34 watches the court rename the sign as magic. Those pages carry the description, and this page stays with the phrase that sums it up.",
            "bn": "লাঠি ও হাত নিয়ে এ সংকলনের অন্য জায়গায় বিস্তারিত আলোচনা আছে, এ লেখা সেটার পুনরাবৃত্তি করে না। ২০:২২ আয়াতের আলোচনা হাত আর 'আরেকটি নিদর্শন' কথাটার পিছু নেয়। ২৭:১২ আয়াতের আলোচনায় আছে নয়টি নিদর্শন আর সেগুলো কী কী, তা নিয়ে নানা তালিকা। ২৮:৩২ আয়াতের আলোচনা জোড়াটাকে পড়ে ফেরাউন ও তার সভাসদদের জন্য দুটি প্রমাণ হিসেবে। আর ২৬:৩৪ আয়াতের আলোচনায় দেখা যায়, দরবার নিদর্শনটাকে জাদু নাম দিচ্ছে। বর্ণনার কাজটা ওই লেখাগুলোর। এ লেখা থাকে সেই শব্দবন্ধের কাছে, যা পুরোটাকে এক কথায় ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith Here, No Verdict",
          "bn": "হাদিস নেই, রায়ও নেই"
        },
        "p": [
          {
            "en": "On the Sunnah the record here is short. None of the tafsirs consulted for this verse attaches a hadith of the Prophet ﷺ to it. The reports at-Tabari and al-Qurtubi carry, from Ibn 'Abbas, al-Hasan, Mujahid, Qatada and Ibn Zayd, are early explanations of a phrase, and they are given here as such, not as narrations from the Prophet ﷺ. No occasion of revelation is given for the verse either; it stands inside a story told in sequence, from 79:15 onward.",
            "bn": "সুন্নাহর দিক থেকে এখানে বলার কথা কম। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি। তাবারী ও কুরতুবী ইবন আব্বাস (রাঃ), হাসান, মুজাহিদ, কাতাদা ও ইবন যায়দ থেকে যে বর্ণনাগুলো এনেছেন, সেগুলো একটা শব্দবন্ধের প্রাচীন ব্যাখ্যা। এখানেও সেগুলো ব্যাখ্যা হিসেবেই রাখা হয়েছে, নবী ﷺ-এর বাণী হিসেবে নয়। আয়াতটির কোনো শানে নুযূলও উল্লেখ নেই। ৭৯:১৫ থেকে ধারাবাহিকভাবে যে কাহিনি চলছে, আয়াতটি তারই অংশ।"
          },
          {
            "en": "Fir'awn is named in this passage as a man who transgressed (79:17), and here he is shown proof. The verse speaks only of what it names: a ruler of a past age, an invitation, and a sign. It licenses nothing against any living person or community, and it gives nobody the standing to cast a present-day ruler, people or opponent as Fir'awn and treat them accordingly. Whatever it teaches about meeting a clear proof, it teaches the reader first.",
            "bn": "এ অংশে ফেরাউনের নাম এসেছে সীমালঙ্ঘনকারী হিসেবে (৭৯:১৭), আর এখানে তাকে প্রমাণ দেখানো হচ্ছে। আয়াতে যা আছে, আয়াত সেটুকুই বলে: অতীত যুগের এক শাসক, একটি দাওয়াত, একটি নিদর্শন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। বর্তমানের কোনো শাসক, জাতি বা প্রতিপক্ষকে ফেরাউন সাজিয়ে তার সঙ্গে সেই আচরণ করার অধিকারও কাউকে দেয় না। স্পষ্ট প্রমাণের সামনে দাঁড়ানো নিয়ে এ আয়াত যা শেখায়, তা আগে পাঠকের নিজের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown, Then Left to Answer",
          "bn": "দেখানো শেষ, জবাব বাকি"
        },
        "p": [
          {
            "en": "Set the commentators' agreement beside their disagreement and a lesson comes into focus. They differ over which wonder the sign was. They do not differ over what it was for. At-Tabari: an indication that Musa (AS) was a messenger sent to him. Ibn Kathir: proof of the truth of what he brought from Allah. Al-Qurtubi: the mark that is the miracle. Whatever its form, the sign served the message spoken in 79:18 and 79:19, and it did not take that message's place.",
            "bn": "তাফসীরকারদের মতভেদ আর ঐকমত্য পাশাপাশি রাখলে একটা শিক্ষা পরিষ্কার হয়ে ওঠে। নিদর্শনটা কোন অলৌকিক ঘটনা ছিল, তা নিয়ে তাঁদের মত আলাদা। কিন্তু নিদর্শনটা কিসের জন্য, তা নিয়ে কোনো মতভেদ নেই। তাবারী বলেন, এটা ছিল এই ইঙ্গিত যে মূসা (আঃ) তার কাছে পাঠানো রাসূল। ইবন কাসীর বলেন, তিনি আল্লাহর কাছ থেকে যা এনেছেন, এটা তার সত্যতার প্রমাণ। কুরতুবী বলেন, এটা সেই চিহ্ন, যাকে মুজিযা বলে। রূপ যা-ই হোক, নিদর্শনটা কাজ করেছে ৭৯:১৮ ও ৭৯:১৯ আয়াতে বলা বার্তার পক্ষে, বার্তার জায়গা নিয়ে নেয়নি।"
          },
          {
            "en": "Notice the order of the passage once more. The words came first: an offer to purify himself, and an offer of guidance to his Lord, so that he would fear Him. Only after that does the verse bring the sign. In this telling Musa (AS) does not open with a wonder meant to overawe a king. He opens with an invitation, and the wonder follows as its witness. Ibn Kathir's phrase, along with this true call, keeps the two together.",
            "bn": "অংশটার ক্রম আরেকবার খেয়াল করুন। আগে এসেছে কথা: নিজেকে পবিত্র করার প্রস্তাব, আর রবের পথ দেখানোর প্রস্তাব, যাতে সে তাঁকে ভয় করে। নিদর্শনের কথা আয়াত তোলে এর পরে গিয়ে। এই বর্ণনায় মূসা (আঃ) রাজাকে ভড়কে দেওয়ার মতো কোনো অলৌকিক কাণ্ড দিয়ে শুরু করেন না। শুরু করেন দাওয়াত দিয়ে, আর অলৌকিক ঘটনা আসে তার সাক্ষী হয়ে। ইবন কাসীরের কথাটা, 'এই সত্য দাওয়াতের সঙ্গে', দুটিকে একসঙ্গে বেঁধে রাখে।"
          },
          {
            "en": "The verb tells the rest. Arahu: he made him see. Showing reaches as far as the eyes, and what the heart does with what it sees is not part of the showing. What Fir'awn did next belongs to 79:21 and its own reflection. This verse stops at the moment of full disclosure, when the great sign has been seen and no reply has yet been given. For a reader that is the moment worth recognising: something clear stands in front of you, and the answer is still yours to give.",
            "bn": "বাকিটা বলে দেয় ক্রিয়াটি। আরাহু: তিনি তাকে দেখালেন। দেখানোর সীমা চোখ পর্যন্ত। যা দেখা হলো, হৃদয় তা নিয়ে কী করবে, সেটা দেখানোর অংশ নয়। এরপর ফেরাউন কী করল, সে কথা ৭৯:২১ আয়াতের, আর তার আলোচনাও সেখানেই। এ আয়াত থেমে যায় সেই মুহূর্তে, যখন সবকিছু পুরোপুরি সামনে চলে এসেছে। মহানিদর্শন দেখা হয়ে গেছে, অথচ জবাব তখনো আসেনি। পাঠকের জন্য এই মুহূর্তটা চিনে রাখার মতো: স্পষ্ট কিছু আপনার সামনে দাঁড়িয়ে আছে, আর জবাব দেওয়ার ভার এখনো আপনারই।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Beside the Great Sign",
          "bn": "মহানিদর্শনের পাশে কয়েকটি প্রশ্ন"
        },
        "p": [
          {
            "en": "A few questions to carry from the verse. What have I already been shown, in revelation, in my own life, in a conscience that keeps pointing the same way, that I still treat as not quite enough? When I ask for more proof, is the proof really lacking, or would acting on it cost me something I do not want to lose? And when I bring a truth to someone else, do I begin as this passage does, with an invitation, or with the argument I hope will win?",
            "bn": "আয়াত থেকে কয়েকটি প্রশ্ন সঙ্গে নেওয়া যায়। ওহিতে, নিজের জীবনে, বারবার একই দিকে ইশারা করা বিবেকে আমাকে ইতিমধ্যে কী দেখানো হয়েছে, অথচ আমি এখনো তাকে যথেষ্ট মনে করি না? আমি যখন আরও প্রমাণ চাই, তখন কি সত্যিই প্রমাণের ঘাটতি থাকে, নাকি সে অনুযায়ী চললে এমন কিছু হারাতে হবে, যা আমি হারাতে চাই না? আর অন্য কাউকে সত্যের কথা বলতে গেলে আমি কি এই অংশের মতো দাওয়াত দিয়ে শুরু করি, নাকি সেই যুক্তি দিয়ে, যেটা দিয়ে জিতব বলে আশা করি?"
          },
          {
            "en": "The last question is about how we read. The commentators consulted here left their disagreement standing, side by side and with names attached, and did not force it into a single answer. When the scholars differ over a detail, can I do the same, holding each view where it was found? The verse gives no supplication of its own, so the asking can be plain: that whatever clear thing I have been shown, I may answer it while I still stand in front of it.",
            "bn": "শেষ প্রশ্নটা আমাদের পড়ার ধরন নিয়ে। এখানে আনা তাফসীরকারেরা নিজেদের মতভেদ নামসহ পাশাপাশি রেখে দিয়েছেন, জোর করে একটিমাত্র উত্তরে নামিয়ে আনেননি। কোনো খুঁটিনাটি নিয়ে আলেমদের মধ্যে মতভেদ হলে আমিও কি তা-ই পারি, প্রতিটি মত যেখানে পেয়েছি, সেখানেই রেখে দিতে? আয়াতে নিজস্ব কোনো দোয়া নেই। তাই চাওয়াটা সরল হতে পারে: যে স্পষ্ট জিনিসই আমাকে দেখানো হোক, তার সামনে দাঁড়িয়ে থাকতে থাকতেই যেন তার জবাব দিতে পারি।"
          }
        ]
      }
    ]
  },
  "79:22": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Denial",
          "bn": "অস্বীকারের পরের তিন শব্দ"
        },
        "p": [
          {
            "en": "Thumma adbara yas'a: then he turned his back, striving. Three Arabic words carry the next step in the account of Musa (AS) and Fir'awn, and the passage has been moving quickly. In 79:17 Musa is sent to a ruler who has transgressed. In 79:18 and 79:19 he is told to offer him purification and guidance to his Lord. In 79:20 he shows him the great sign, and in 79:21 Fir'awn denies and disobeys. This verse records what he did once that refusal had been made.",
            "bn": "সুম্মা আদবারা ইয়াস'আ: তারপর সে পিঠ ফিরিয়ে চলে গেল, চেষ্টায় লেগে। মূসা (আঃ) ও ফেরাউনের কাহিনির পরের ধাপটা এই তিনটি আরবি শব্দে। আগের আয়াতগুলো দ্রুত এগিয়েছে। ৭৯:১৭ আয়াতে মূসাকে পাঠানো হয় এমন এক শাসকের কাছে, যে সীমা ছাড়িয়েছে। ৭৯:১৮ ও ৭৯:১৯ আয়াতে তাঁকে বলা হয় তাকে পবিত্রতার আর রবের পথের দাওয়াত দিতে। ৭৯:২০ আয়াতে তিনি তাকে মহানিদর্শন দেখান, আর ৭৯:২১ আয়াতে ফেরাউন অস্বীকার করে ও অমান্য করে। প্রত্যাখ্যানের পর সে কী করল, এ আয়াত সেটাই জানায়।"
          },
          {
            "en": "The verse opens with thumma, then, where 79:21 had joined its two verbs with a plain and. Two verbs follow. Adbara is built on the root d-b-r, the back: to turn so that the back faces what is being left. Yas'a, from s-'-y, covers both moving quickly and working hard at something. Which of those senses the verse intends is exactly where the commentators part company, and the sections below set out what each of the six consulted here actually wrote.",
            "bn": "আয়াতটি শুরু হয়েছে সুম্মা দিয়ে, যার অর্থ তারপর। অথচ ৭৯:২১ আয়াত তার দুটি ক্রিয়া জুড়েছিল সাধারণ ওয়া, অর্থাৎ ‘এবং’ দিয়ে। এরপর আসে দুটি ক্রিয়া। আদবারা এসেছে দাল-বা-রা ধাতু থেকে, যার মূলে আছে পিঠ। মানে এমনভাবে ঘুরে যাওয়া, যাতে যা ছেড়ে যাচ্ছে তার দিকে পিঠ থাকে। ইয়াস'আ এসেছে সীন-আইন-ইয়া ধাতু থেকে। এর ভেতরে দ্রুত চলা আর কোনো কাজে খেটে যাওয়া, দুটো অর্থই আছে। আয়াতে কোন অর্থটা উদ্দেশ্য, ঠিক সেখানেই তাফসীরকারদের পথ আলাদা হয়েছে। এখানে যে ছয়টি তাফসীর দেখা হয়েছে, সেগুলোর লেখকেরা আসলে কী লিখেছেন, পরের অংশগুলোতে তা-ই সাজানো হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away From the Offer",
          "bn": "দাওয়াত থেকে মুখ ফেরানো"
        },
        "p": [
          {
            "en": "At-Tabari reads adbara as a turning of the will. His gloss: then he turned away, averse to what Musa (AS) had called him to, namely obedience to his Lord, fear of Him and His oneness. The items he names are the substance of the invitation itself. The offer in 79:18 and 79:19 was purification, guidance to his Lord, and the fear that such guidance brings. In at-Tabari's wording, what Fir'awn turned his back on is named as the content of that call.",
            "bn": "তাবারী আদবারা শব্দকে দেখেন ইচ্ছার মোড় ঘোরানো হিসেবে। তাঁর ব্যাখ্যা: তারপর সে মুখ ফিরিয়ে নিল। মূসা (আঃ) তাকে যেদিকে ডেকেছিলেন, রবের আনুগত্য, তাঁর ভয় আর তাঁর একত্ব, সেসব থেকে সে বিমুখ হলো। তাবারী যে বিষয়গুলোর নাম নেন, সেগুলোই দাওয়াতের সারকথা। ৭৯:১৮ ও ৭৯:১৯ আয়াতের প্রস্তাব ছিল পবিত্রতা, রবের দিকে পথনির্দেশ, আর সেই পথনির্দেশ থেকে জন্মানো ভয়। তাবারীর ভাষায় ফেরাউন যার দিকে পিঠ ফেরাল, তা ওই দাওয়াতেরই বিষয়বস্তু।"
          },
          {
            "en": "Three others put it in a single word. Al-Baghawi: he turned and withdrew from faith. Al-Qurtubi: he turned, going back, averse to faith. The Muyassar treats 79:20 to 79:22 as a single group and summarises it in a single run: Musa showed Fir'awn the greatest sign, the staff and the hand; Fir'awn denied Allah's prophet Musa and disobeyed his Lord; then he turned, averse to faith, striving hard against Musa. Where at-Tabari lists what the call contained, these three name it simply as iman.",
            "bn": "বাকি তিনজন কথাটা বলেন এক শব্দে। বাগাভী: সে ঘুরে গেল, ঈমান থেকে সরে গেল। কুরতুবী: সে পিছু ফিরে চলে গেল, ঈমান থেকে বিমুখ হয়ে। মুয়াসসার ৭৯:২০ থেকে ৭৯:২২ পর্যন্ত আয়াতগুলোকে এক দলে রেখে টানা এক বর্ণনায় সারকথা দেয়। মূসা ফেরাউনকে সবচেয়ে বড় নিদর্শন দেখালেন, লাঠি আর হাত। ফেরাউন আল্লাহর নবী মূসাকে মিথ্যা বলল, রবের নাফরমানি করল। তারপর ঈমান থেকে মুখ ফিরিয়ে মূসার বিরোধিতায় খেটে চলল। তাবারী দাওয়াতের ভেতরের বিষয়গুলো গুনে দেখান, আর এই তিনজন সেটাকে এক কথায় বলেন ঈমান।"
          },
          {
            "en": "In these four readings the turning is a direction of the heart rather than a step across a room. That fits the root image of the verb. A person who presents his back to something no longer sees it, however clearly it stood in front of him a moment before. The sign of 79:20 had been seen. The verse does not say it was forgotten or disproved. It says he turned so that it was behind him, and then got busy with something else.",
            "bn": "এই চারটি ব্যাখ্যায় মুখ ফেরানোটা ঘরের এক কোণ থেকে আরেক কোণে হেঁটে যাওয়া নয়, অন্তরের গতিপথ বদলানো। ক্রিয়াটির মূল ছবির সঙ্গে এটা মেলে। কোনো কিছুর দিকে যে পিঠ দেয়, সে আর তা দেখতে পায় না, এক মুহূর্ত আগে তা যত স্পষ্টই সামনে থাকুক। ৭৯:২০ আয়াতের নিদর্শন সে দেখেছিল। আয়াত বলে না যে সে তা ভুলে গেল বা ভুল প্রমাণ করল। আয়াত বলে, সে এমনভাবে ঘুরল যে নিদর্শনটা পেছনে পড়ে রইল, তারপর অন্য কাজে ব্যস্ত হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Running From the Serpent, Some Said",
          "bn": "সাপ দেখে পালানো, এক মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a further view, introduced with qila, it was said, and attributed to no one: adbara yas'a means that he turned back running, fleeing from the serpent. On this reading both verbs are physical. Adbara is a literal turning of the back, and yas'a takes its sense of moving fast. The definite word al-hayya, the serpent, points back to the great sign; the Muyassar names that sign as the staff and the hand, and the sign itself belongs to the reflection on 79:20.",
            "bn": "কুরতুবী আরেকটি মত উল্লেখ করেন ‘কীলা’, অর্থাৎ ‘বলা হয়েছে’ কথাটি দিয়ে, কারও নামে নয়। সে মত অনুযায়ী আদবারা ইয়াস'আ মানে সে সাপের ভয়ে পিছু ফিরে দৌড়ে পালাল। এ ব্যাখ্যায় দুটি ক্রিয়াই শারীরিক। আদবারা আক্ষরিক অর্থে পিঠ ফেরানো, আর ইয়াস'আ নিয়েছে দ্রুত চলার অর্থ। আল-হাইয়া শব্দটি নির্দিষ্ট রূপে এসেছে, তাই তা আগের মহানিদর্শনের দিকে ইঙ্গিত করে। মুয়াসসার সেই নিদর্শনের নাম বলে লাঠি আর হাত। নিদর্শনের আলোচনা ৭৯:২০ আয়াতের নিজস্ব প্রতিফলনে।"
          },
          {
            "en": "It should be weighed as al-Qurtubi presents it. He gives it last, after his main gloss of turning from faith and after a second unnamed view, and he names no one who held it. It stands, then, as a minority view beside the main reading, recorded here and not promoted. One point is clear on either reading: the one who turns and runs is Fir'awn. Musa (AS) is the one calling throughout the passage, and nothing in these readings places any fault on him.",
            "bn": "কুরতুবী যেভাবে মতটা এনেছেন, সেভাবেই এর ওজন ধরা উচিত। তিনি এটি দেন সবার শেষে, ঈমান থেকে মুখ ফেরানোর মূল ব্যাখ্যার পরে, আরেকটি নামহীন মতেরও পরে। কে এ মত পোষণ করতেন, তাঁর নাম তিনি বলেননি। তাই মূল ব্যাখ্যার পাশে এটি এক সংখ্যালঘু মত হিসেবেই থাকে। এখানে তা উল্লেখ করা হলো, বাড়িয়ে তোলা হলো না। তবে যে ব্যাখ্যাই ধরা হোক, একটি কথা পরিষ্কার: যে ঘুরে দৌড়ায়, সে ফেরাউন। গোটা অংশে ডাক দিচ্ছেন মূসা (আঃ), আর এসব ব্যাখ্যার কোনোটিই তাঁর উপর কোনো দোষ চাপায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Busy in Disobedience",
          "bn": "নাফরমানিতে ব্যস্ত থাকা"
        },
        "p": [
          {
            "en": "For the main reading, yas'a is not running but working. At-Tabari's gloss: he works in disobedience to Allah, and in what brings His displeasure upon him. He then adds that the people of interpretation said the like of what he has said, and he names one of them. The striving, on his account, is a whole course of conduct. Fir'awn does not simply withdraw from the call; he throws himself into its opposite, into what his Lord forbids and what draws His anger.",
            "bn": "মূল ব্যাখ্যায় ইয়াস'আ মানে দৌড়ানো নয়, খেটে চলা। তাবারীর ব্যাখ্যা: সে আল্লাহর নাফরমানিতে কাজ করে চলে, আর এমন কাজে, যা তার উপর আল্লাহর অসন্তোষ ডেকে আনে। এরপর তিনি যোগ করেন, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন, আর তাঁদের একজনের নাম উল্লেখ করেন। তাঁর বর্ণনায় এই চেষ্টা এক পুরো আচরণের ধারা। ফেরাউন শুধু দাওয়াত থেকে সরে দাঁড়ায় না। সে ঝাঁপিয়ে পড়ে তার উল্টো দিকে, যা তার রব নিষেধ করেছেন আর যা তাঁর ক্রোধ টেনে আনে, সেদিকে।"
          },
          {
            "en": "That one is Mujahid. At-Tabari gives his comment through two chains: from Muhammad ibn 'Amr, from Abu 'Asim, from 'Isa, and from al-Harith, from al-Hasan, from Warqa', the two meeting at Ibn Abi Najih, who relays it from Mujahid. The comment is very short. On then he turned his back, striving, Mujahid said: he works corruption. One report, two chains to a single student, and a two-word Arabic gloss, ya'malu bil-fasad, which at-Tabari treats as the same sense as his own.",
            "bn": "সেই একজন হলেন মুজাহিদ। তাবারী তাঁর কথাটি আনেন দুটি সনদে। একটি মুহাম্মাদ ইবন আমর থেকে, আবু আসিম হয়ে, ঈসা পর্যন্ত। অন্যটি হারিস থেকে, হাসান হয়ে, ওয়ারকা পর্যন্ত। দুটি সনদ মিলেছে ইবন আবী নাজীহের কাছে, যিনি কথাটি মুজাহিদ থেকে বর্ণনা করেন। কথাটি খুব ছোট। ‘তারপর সে পিঠ ফিরিয়ে চেষ্টায় লাগল’ প্রসঙ্গে মুজাহিদ বলেন: সে ফাসাদের কাজ করে। একটি বর্ণনা, এক ছাত্র পর্যন্ত দুটি সনদ, আর দুই শব্দের আরবি ব্যাখ্যা: ইয়া'মালু বিল-ফাসাদ। তাবারী একে নিজের ব্যাখ্যার সমার্থক বলেই ধরেন।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi use nearly Mujahid's words and add a place: he works corruption in the land. The two glosses, disobedience and corruption, sit close together. One names the deed as it stands before Allah; the other names what the deed does to the earth and the people on it. None of them sets the two against each other, and they are not set against each other here. Between them they describe a man whose refusal became a programme.",
            "bn": "বাগাভী ও কুরতুবী প্রায় মুজাহিদের ভাষাই ব্যবহার করেন, শুধু একটি জায়গার কথা যোগ করেন: সে দেশে ফাসাদের কাজ করে। নাফরমানি আর ফাসাদ, দুই ব্যাখ্যা খুব কাছাকাছি। একটি কাজটাকে দেখে আল্লাহর সামনে তার অবস্থান থেকে। অন্যটি দেখে কাজটা পৃথিবী আর তার মানুষের কী ক্ষতি করে। কোনো তাফসীরকার দুটিকে পরস্পরের বিরুদ্ধে দাঁড় করাননি, এখানেও করা হচ্ছে না। দুটি মিলে এমন এক মানুষের ছবি আঁকে, যার প্রত্যাখ্যান গড়িয়ে গেছে এক পরিকল্পিত কর্মসূচিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aimed at Musa, Aimed at Truth",
          "bn": "নিশানা মূসা, নিশানা হক"
        },
        "p": [
          {
            "en": "Other commentators give the striving a target. The Muyassar, in the summary already quoted, says he turned from faith striving hard in opposing Musa. Al-Qurtubi records, again with it was said and without a name, that he worked to harm Musa, using a word, nikaya, for inflicting damage on an opponent. On these readings the effort that followed the refusal was not spread vaguely over the land. It was pointed at the messenger who had brought the call and the sign.",
            "bn": "কয়েকজন তাফসীরকার এই চেষ্টার একটা নিশানা দেখান। মুয়াসসার আগে উদ্ধৃত সারকথাতেই বলে, সে ঈমান থেকে মুখ ফিরিয়ে মূসার বিরোধিতায় প্রাণপণ খাটতে লাগল। কুরতুবী আবার ‘বলা হয়েছে’ বলে, কারও নাম না নিয়ে, একটি মত আনেন: সে মূসার ক্ষতি করার কাজে লেগে গেল। এখানে শব্দটি নিকায়া, যার অর্থ প্রতিপক্ষকে আঘাত করে ক্ষতিগ্রস্ত করা। এসব ব্যাখ্যায় প্রত্যাখ্যানের পরের পরিশ্রম গোটা দেশে এলোমেলো ছড়িয়ে থাকেনি। তা তাক করা ছিল সেই রাসূলের দিকে, যিনি দাওয়াত আর নিদর্শন নিয়ে এসেছিলেন।"
          },
          {
            "en": "As-Sa'di widens the target from the man to what he carried: he exerts himself in confronting the truth and waging war on it. The word he uses, mubaraza, is the stepping out of a champion to meet an opponent in single combat. Ibn Kathir is the most concrete of all. Yas'a, he says, means meeting the truth with falsehood, and that was his gathering the magicians to confront the dazzling miracles Musa (AS) had brought. The striving, on his account, took the form of a contest staged against the sign.",
            "bn": "সা'দী নিশানাটা মানুষ থেকে সরিয়ে নেন তাঁর বয়ে আনা জিনিসের দিকে: সে হকের মোকাবিলায় আর তার বিরুদ্ধে লড়াইয়ে প্রাণপণ খাটতে লাগল। তাঁর ব্যবহার করা শব্দ মুবারাযা, অর্থাৎ দ্বন্দ্বযুদ্ধে প্রতিপক্ষের মুখোমুখি হতে কোনো বীরের বেরিয়ে আসা। সবচেয়ে নির্দিষ্ট কথা বলেন ইবন কাসীর। তাঁর মতে ইয়াস'আ মানে বাতিল দিয়ে হকের মোকাবিলা করা। আর সেটা ছিল জাদুকরদের জড়ো করা, যাতে তারা মূসা (আঃ)-এর আনা চোখধাঁধানো মুজিযার মোকাবিলা করতে পারে। তাঁর বর্ণনায় এই চেষ্টা নিদর্শনের বিরুদ্ধে সাজানো এক প্রতিযোগিতার রূপ নিয়েছিল।"
          },
          {
            "en": "Set side by side, the readings differ in where they point: disobedience to Allah, corruption in the land, harm to Musa, war on the truth, the magicians. This article leaves them as they stand, each with its name. Ibn Kathir's gathering of the magicians leans into the next verse, 79:23, where Fir'awn gathers and calls out; that verse has its own place. Here it is enough to see that every reading, whatever its target, describes effort, and effort spent against what had just been shown.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, ব্যাখ্যাগুলোর তফাত নিশানায়: আল্লাহর নাফরমানি, দেশে ফাসাদ, মূসার ক্ষতি, হকের বিরুদ্ধে লড়াই, জাদুকরদের জড়ো করা। এ লেখা এগুলোকে যার যার নামসহ যেমন আছে তেমনই রাখছে। ইবন কাসীরের জাদুকর জড়ো করার কথা ঝুঁকে আছে পরের আয়াত ৭৯:২৩-এর দিকে, যেখানে ফেরাউন লোক জড়ো করে ঘোষণা দেয়। সে আয়াতের আলোচনা তার নিজের জায়গায়। এখানে এটুকু দেখাই যথেষ্ট যে নিশানা যা-ই হোক, প্রতিটি ব্যাখ্যা পরিশ্রমের কথা বলে। আর সে পরিশ্রম খরচ হয়েছে সদ্য দেখানো সত্যের বিরুদ্ধেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing It, Refusing It",
          "bn": "জেনেও না মানা"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English rendering, says something on the verse just before this one, 79:21, that helps read the turning. Fir'awn's heart disbelieved, and Musa's call could not move it inwardly or outwardly. His knowing that what Musa brought was the truth did not make him a believer in it, because recognition is the knowledge of the heart, and faith is its action: complying with the truth and submitting to it. That is Ibn Kathir's explanation of one man's case, cited here as his.",
            "bn": "ইবন কাসীর, তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি রূপে, ঠিক আগের আয়াত ৭৯:২১ প্রসঙ্গে এমন একটি কথা বলেন, যা এই মুখ ফেরানো বুঝতে সাহায্য করে। ফেরাউনের অন্তর কুফরি করল, মূসার দাওয়াত তাকে ভেতরে বা বাইরে কোথাও নাড়াতে পারল না। মূসা যা এনেছেন তা যে সত্য, এটা জানা তাকে মুমিন বানায়নি। কারণ চেনা হলো অন্তরের জ্ঞান, আর ঈমান হলো অন্তরের আমল: সত্যকে মেনে নেওয়া আর তার কাছে নত হওয়া। এটি এক ব্যক্তির ঘটনা নিয়ে ইবন কাসীরের ব্যাখ্যা, এখানে তাঁর কথা হিসেবেই উদ্ধৃত।"
          },
          {
            "en": "Placed beside 79:22, the explanation gives the turning a shape. A man who knows and still refuses does not stand still. The verse that follows the refusal shows him at work, and the commentators' glosses fill in the work. This article draws no wider doctrinal conclusion from Ibn Kathir's distinction and takes no side among those who have discussed it. It is enough that, in this account, clear knowledge was present and submission was not, and the gap between them was filled with striving.",
            "bn": "৭৯:২২ আয়াতের পাশে রাখলে এ ব্যাখ্যা মুখ ফেরানোর একটা চেহারা দেয়। যে জানে, তবু মানে না, সে স্থির হয়ে বসে থাকে না। প্রত্যাখ্যানের পরের আয়াত তাকে দেখায় কাজে ব্যস্ত, আর তাফসীরকারদের ব্যাখ্যা বলে দেয় কাজটা কী। ইবন কাসীরের এই পার্থক্য থেকে এ লেখা কোনো বড় আকিদাগত সিদ্ধান্ত টানছে না, যাঁরা এ নিয়ে আলোচনা করেছেন তাঁদের কারও পক্ষও নিচ্ছে না। এটুকুই যথেষ্ট: এই কাহিনিতে স্পষ্ট জ্ঞান ছিল, আত্মসমর্পণ ছিল না। আর দুইয়ের মাঝের ফাঁকটা ভরে উঠেছিল খাটুনিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past King, No Present Verdict",
          "bn": "অতীতের রাজা, আজকের রায় নয়"
        },
        "p": [
          {
            "en": "None of the six commentaries consulted here attaches a hadith to this verse, and none gives an occasion of revelation for it. No sound narration is tied to these three words, so none is cited. What the commentators offer is explanation of the words themselves, and that is what this article has set out. The Muyassar's summary, at-Tabari's report from Mujahid and the brief glosses of the others are the whole of the material, and nothing has been added to it from elsewhere.",
            "bn": "এখানে যে ছয়টি তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। এই তিনটি শব্দের সঙ্গে কোনো সহীহ বর্ণনা যুক্ত নেই, তাই কোনো বর্ণনা উদ্ধৃত করা হলো না। তাফসীরকারেরা যা দিয়েছেন তা শব্দগুলোরই ব্যাখ্যা, আর এ লেখা সেটাই সাজিয়েছে। মুয়াসসারের সারকথা, মুজাহিদ থেকে তাবারীর বর্ণনা আর অন্যদের সংক্ষিপ্ত ব্যাখ্যা, এই হলো পুরো উপকরণ। বাইরে থেকে এতে কিছু যোগ করা হয়নি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one ruler, named in 79:17, who turned from a call and spent himself against it. It licenses nothing against any living person, ruler, state or community, and gives no reader the right to name anyone today Fir'awn and treat them as condemned. The readings above name kinds of conduct, and judgement of who answers to them belongs to Allah. What a reader can take from the verse is a question turned inward.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তার ভাষায় আছে: একজন শাসক, যার নাম এসেছে ৭৯:১৭ আয়াতে, যে এক দাওয়াত থেকে মুখ ফিরিয়ে তার বিরুদ্ধে নিজেকে খাটিয়েছে। আজকের কোনো জীবিত মানুষ, শাসক, রাষ্ট্র বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে আজ ফেরাউন বলে দাগিয়ে দণ্ডিত ধরে নেওয়ার অধিকারও কোনো পাঠককে দেয় না। উপরের ব্যাখ্যাগুলো কিছু আচরণের নাম বলে, আর কে তার জন্য দায়ী, সে বিচার আল্লাহর। পাঠকের জন্য থাকে নিজের দিকে ফেরানো একটি প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Effort Goes Next",
          "bn": "খাটুনি এরপর কোন দিকে"
        },
        "p": [
          {
            "en": "The same verb returns later in the surah. In 79:35 it says that on a coming Day man will remember ma sa'a, what he strove for. That verse has its own reflection, and the link is only noted here. But it frames this one. Everyone strives; the surah's question is toward what. Here the striving of one man is recorded at the moment it changed direction, just after he had been offered purification and shown a sign he could not answer.",
            "bn": "একই ক্রিয়া সূরার পরের দিকে আবার ফিরে আসে। ৭৯:৩৫ আয়াত বলে, আগত এক দিনে মানুষ মনে করবে মা সা'আ, সে কীসের জন্য খেটেছিল। সে আয়াতের আলোচনা তার নিজের জায়গায়, এখানে কেবল যোগসূত্রটা দেখানো হলো। তবে এ যোগসূত্র এই আয়াতকে একটা কাঠামো দেয়। চেষ্টা সবাই করে, সূরার প্রশ্ন হলো কোন দিকে। এখানে এক মানুষের চেষ্টা লেখা হয়েছে ঠিক সেই মুহূর্তে, যখন তার দিক বদলে গেল। তাকে সবে পবিত্রতার দাওয়াত দেওয়া হয়েছে, এমন নিদর্শন দেখানো হয়েছে যার জবাব তার কাছে ছিল না।"
          },
          {
            "en": "Ordinary life has smaller versions of the same turn. Someone points out a fault, and instead of weighing it we start assembling reasons why the person is wrong. A clear duty is put in front of us, and the energy that could have met it goes into explaining it away. The commentators' different targets are useful here: sometimes the effort runs against the truth itself, sometimes against the person who brought it, and sometimes it simply spreads into wrongdoing.",
            "bn": "সাধারণ জীবনেও এমন মোড় ঘোরে, ছোট আকারে। কেউ আমাদের দোষ ধরিয়ে দিল, আর আমরা কথাটা ওজন না করে তিনি যে ভুল, তার কারণ জোগাড় করতে লেগে গেলাম। স্পষ্ট কোনো দায়িত্ব সামনে এল, আর যে শক্তিতে তা পালন করা যেত, সেটা খরচ হলো তাকে এড়ানোর ব্যাখ্যা বানাতে। তাফসীরকারদের ভিন্ন ভিন্ন নিশানা এখানে কাজে আসে। কখনো খাটুনিটা যায় খোদ সত্যের বিরুদ্ধে, কখনো যে সত্যটা এনেছে তার বিরুদ্ধে, আবার কখনো তা সোজা ছড়িয়ে পড়ে গুনাহের কাজে।"
          },
          {
            "en": "The passage itself keeps a door in view. The offer in 79:18, would you purify yourself, was made to the very man who then turned his back, which shows that the call reaches even those who will refuse it. So the questions are simple. What have I turned my back on, and where has my effort gone since? Have I started working against something I already know to be true? And if so, what would it take to turn round and face it again?",
            "bn": "এই অংশ নিজেই একটা দরজা খোলা রাখে। ৭৯:১৮ আয়াতের প্রস্তাব, তুমি কি পবিত্র হতে চাও, দেওয়া হয়েছিল ঠিক সেই মানুষকেই, যে পরে পিঠ ফিরিয়ে চলে গেল। বোঝা যায়, দাওয়াত তার কাছেও পৌঁছায়, যে তা ফিরিয়ে দেবে। তাই প্রশ্নগুলো সরল। আমি কীসের দিকে পিঠ ফিরিয়েছি, আর তারপর আমার খাটুনি কোথায় গেছে? যা সত্য বলে আগেই জানি, তার বিরুদ্ধেই কি কাজ শুরু করে দিয়েছি? যদি করে থাকি, তবে ঘুরে দাঁড়িয়ে আবার তার মুখোমুখি হতে আমার কী লাগবে?"
          }
        ]
      }
    ]
  },
  "79:24": {
    "sections": [
      {
        "h": {
          "en": "Four Words Before a Crowd",
          "bn": "জনতার সামনে চার শব্দ"
        },
        "p": [
          {
            "en": "The account that opened at 79:15 reaches its peak in four Arabic words: fa-qala ana rabbukumu al-a'la, and he said, I am your lord most high. The verses before it move quickly. Musa (AS) asked Pharaoh whether he would purify himself and let him guide him to his Lord (79:18 and 79:19), then showed him the great sign (79:20). Pharaoh denied and disobeyed (79:21), turned his back, striving (79:22), and in 79:23 gathered and called out. This verse gives what he called out.",
            "bn": "৭৯:১৫ আয়াতে যে কাহিনির শুরু, এখানে এসে তা চূড়ায় ওঠে চারটি আরবি শব্দে: ফাকালা আনা রাব্বুকুমুল আ'লা, আর সে বলল, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। আগের আয়াতগুলো দ্রুত এগিয়েছে। মূসা (আঃ) ফেরাউনকে জিজ্ঞেস করেছিলেন, সে কি পবিত্র হতে চায়, তিনি কি তাকে তার রবের পথ দেখাবেন (৭৯:১৮ ও ৭৯:১৯)। তারপর তাকে মহানিদর্শন দেখালেন (৭৯:২০)। ফেরাউন অস্বীকার করল, অমান্য করল (৭৯:২১)। পিঠ ফিরিয়ে তৎপর হলো (৭৯:২২)। তারপর ৭৯:২৩ আয়াতে লোক জড়ো করে ডাক দিল। সেই ডাকে সে কী বলেছিল, এ আয়াত তা-ই জানায়।"
          },
          {
            "en": "Those earlier steps have their own reflections, on 79:18, 79:20 and 79:22, and so does the verse that answers it, 79:25. That reflection already sets out the reports placing this saying forty years after an earlier saying in 28:38, and says plainly what the story does and does not license. None of that is repeated here. This reflection keeps to what is left in the four words: what al-a'la was taken to mean, how the call and the gathering were ordered, and how the crowd received the claim.",
            "bn": "আগের ধাপগুলো নিয়ে আলাদা আলোচনা আছে, ৭৯:১৮, ৭৯:২০ ও ৭৯:২২ আয়াতে। এ আয়াতের জবাব যে আয়াতে, সেই ৭৯:২৫ নিয়েও আছে। সেখানে সেই বর্ণনাগুলো এসেছে, যেগুলো বলে এ কথাটি ২৮:৩৮ আয়াতের আগের কথার চল্লিশ বছর পরে বলা। কাহিনিটি কীসের অনুমতি দেয় আর কীসের দেয় না, তাও সেখানে স্পষ্ট বলা আছে। এখানে সেসবের পুনরাবৃত্তি নেই। এ আলোচনা থাকবে চারটি শব্দের বাকি অংশ নিয়ে: আল-আ'লা বলতে কী বোঝা হয়েছে, ডাক আর জমায়েতের ক্রম কী ছিল, আর জনতা দাবিটা কীভাবে নিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rabbika Offered, Rabbukum Claimed",
          "bn": "রাব্বিকার জবাবে রাব্বুকুম"
        },
        "p": [
          {
            "en": "The wording of the two verses sets the claim against the offer. In 79:19 Musa (AS) says wa-ahdiyaka ila rabbika, and let me guide you to your Lord, with a singular pronoun, spoken to Pharaoh alone. Ibn Kathir, in the abridged English passage covering 79:15 to 79:24, explains it as guidance to the worship of his Lord. Here Pharaoh says rabbukum, your lord, with a plural pronoun, spoken to the crowd. The man offered a Lord above him answered by announcing himself lord over everyone else. The contrast is read from the two verses' wording, not taken from a commentator.",
            "bn": "দুই আয়াতের শব্দই প্রস্তাব আর দাবিকে মুখোমুখি দাঁড় করায়। ৭৯:১৯ আয়াতে মূসা (আঃ) বলেন, ওয়া আহদিয়াকা ইলা রাব্বিকা, আমি তোমাকে তোমার রবের পথ দেখাই। সর্বনামটা একবচন, কথাটা শুধু ফেরাউনকে বলা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠে ৭৯:১৫ থেকে ৭৯:২৪ একসঙ্গে আলোচিত। সেখানে তিনি একে বোঝান রবের ইবাদতের দিকে পথ দেখানো হিসেবে। আর এখানে ফেরাউন বলে রাব্বুকুম, তোমাদের রব। সর্বনাম বহুবচন, কথাটা জনতার উদ্দেশে। যাকে তার উপরের এক রবের দিকে ডাকা হলো, সে জবাবে নিজেকেই সবার রব ঘোষণা করল। এ তুলনা দুই আয়াতের শব্দ থেকে টানা, কোনো তাফসীরকারের কথা নয়।"
          },
          {
            "en": "Al-a'la is an adjective with the definite article, from the root 'ayn-lam-waw, the root of height; with the article the form means highest. The Qur'an pairs the same two words, rabb and al-a'la, for Allah: in 87:1, glorify the name of your Lord most high, and in 92:20, seeking only the face of his Lord most high. The word appears once more in the longer telling of this encounter, at 20:68, where Musa (AS) is told not to fear, for he is the uppermost. This reflection notes where the word stands and draws no commentator's conclusion from it.",
            "bn": "আল-আ'লা বিশেষণ, সঙ্গে নির্দিষ্টবাচক আল। ধাতু আইন-লাম-ওয়াও, যার মূল অর্থ উচ্চতা। আল যুক্ত হলে এ রূপের অর্থ দাঁড়ায় সবচেয়ে উঁচু। কুরআন এই দুটি শব্দ, রব আর আল-আ'লা, একসঙ্গে ব্যবহার করেছে আল্লাহর জন্য। ৮৭:১ আয়াতে: তোমার সর্বোচ্চ রবের নামের তাসবীহ করো। আর ৯২:২০ আয়াতে: কেবল তার সর্বোচ্চ রবের সন্তুষ্টি চেয়ে। এই কাহিনির দীর্ঘতর বর্ণনায় শব্দটা আরেকবার আসে, ২০:৬৮ আয়াতে। সেখানে মূসা (আঃ)-কে বলা হয়, ভয় পেয়ো না, তুমিই সবার উপরে। শব্দটা কোথায় কোথায় এসেছে, এখানে শুধু সেটুকুই দেখানো হলো। এ থেকে কোনো তাফসীরকারের সিদ্ধান্ত টানা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Lord Standing Over Him",
          "bn": "তার মাথার উপরে রব নেই"
        },
        "p": [
          {
            "en": "Most of the commentaries fetched for this verse gloss al-a'la in one direction. Al-Qurtubi: la rabba lakum fawqi, you have no lord above me. Al-Baghawi: fa-la rabba fawqi, so there is no lord above me. The Muyassar, which covers 79:23 to 79:26 in one passage, has him gather the people of his kingdom, call out to them and say: I am your lord, the one above whom there is no lord. In all three the word is read by what it denies. On this reading, al-a'la means the speaker answers to nobody.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগ আল-আ'লাকে একই দিকে ব্যাখ্যা করে। কুরতুবী: লা রাব্বা লাকুম ফাওকী, আমার উপরে তোমাদের কোনো রব নেই। বাগাভী: ফালা রাব্বা ফাওকী, তাই আমার উপরে কোনো রব নেই। মুয়াসসার ৭৯:২৩ থেকে ৭৯:২৬ এক টানে ব্যাখ্যা করে। সেখানে ফেরাউন তার রাজ্যের লোকদের জড়ো করে, তাদের ডেকে বলে: আমি তোমাদের সেই রব, যার উপরে কোনো রব নেই। তিনটি ব্যাখ্যাতেই শব্দটার অর্থ ধরা হয়েছে সে কী অস্বীকার করছে তা দিয়ে। এই পাঠে আল-আ'লা মানে, বক্তা কারও কাছে জবাবদিহি করে না।"
          },
          {
            "en": "At-Tabari turns the gloss the other way. He has Pharaoh say to them: I am your lord most high, alladhi kullu rabbin duni, he beneath whom every lord stands. The first wording says nobody is above him. At-Tabari's speaks of others called lord and ranks them all beneath the speaker, which leads toward the readings in the next section. He does not pause on the point. He follows the gloss with three words of his own, wa-kadhaba al-ahmaq: and the fool lied.",
            "bn": "তাবারী ব্যাখ্যাটা ঘুরিয়ে দেন উল্টো দিক থেকে। তাঁর ভাষায় ফেরাউন তাদের বলে: আমি তোমাদের সর্বোচ্চ রব, আল্লাযী কুল্লু রাব্বিন দূনী, অন্য সব রব যার নিচে। প্রথম ব্যাখ্যা বলে, তার উপরে কেউ নেই। তাবারীর ভাষা আরও কিছু রবের কথা বলে, আর তাদের সবাইকে বক্তার নিচে বসায়। এই কথাই পরের অংশের ব্যাখ্যাগুলোর দিকে নিয়ে যায়। তাবারী এ নিয়ে আলাদা কিছু বলেন না। ব্যাখ্যার পরেই নিজের তিনটি শব্দ জুড়ে দেন, ওয়া কাযাবাল আহমাক: আর মূর্খটা মিথ্যা বলেছে।"
          },
          {
            "en": "He then says that the people of interpretation said the like of what he has said, and under the heading of who said so he gives one report, from Ibn Zayd through Ibn Wahb and Yunus. That report, quoted in a later section, describes the scene, the gathering and the saying, rather than glossing the word al-a'la itself. At-Tabari's gloss of the word rests in his own sentence.",
            "bn": "এরপর তাবারী বলেন, তাফসীরবিদেরাও তাঁর মতোই বলেছেন। কারা বলেছেন, সেই শিরোনামে তিনি একটি বর্ণনা আনেন: ইউনুস, ইবন ওয়াহব হয়ে ইবন যায়দ থেকে। সেই বর্ণনা পরের এক অংশে উদ্ধৃত হবে। তাতে আল-আ'লা শব্দের ব্যাখ্যা নেই, আছে ঘটনার ছবি: জমায়েত আর ঘোষণা। শব্দটার ব্যাখ্যা তাই তাবারীর নিজের বাক্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord of Idols, Lord of Chiefs",
          "bn": "মূর্তির রব, সর্দারদের রব"
        },
        "p": [
          {
            "en": "A second group of readings takes al-a'la as the top of a ladder. Al-Qurtubi gives one from 'Ata': Pharaoh had made small idols for them and commanded them to worship them, and so he said, I am the lord of your idols. Al-Baghawi records a close reading with the words it was said, and without a name: he meant that the idols are lords, and I am your lord and their lord. On both, the people's other objects of worship stay in place, and Pharaoh sets himself one step above them.",
            "bn": "আরেক দল ব্যাখ্যা আল-আ'লাকে দেখে সিঁড়ির সবচেয়ে উঁচু ধাপ হিসেবে। কুরতুবী আতার একটি ব্যাখ্যা আনেন: ফেরাউন তাদের জন্য ছোট ছোট মূর্তি বানিয়ে সেগুলোর ইবাদতের হুকুম দিয়েছিল। তাই সে বলল, আমি তোমাদের মূর্তিগুলোর রব। বাগাভী কাছাকাছি একটি ব্যাখ্যা আনেন 'বলা হয়' কথাটি দিয়ে, কারও নাম ছাড়া: তার কথার অর্থ, মূর্তিগুলো রব, আর আমি তোমাদেরও রব, ওদেরও রব। দুই ব্যাখ্যাতেই লোকদের অন্য উপাস্যগুলো নিজ জায়গায় থেকে যায়। ফেরাউন শুধু নিজেকে বসায় তাদের এক ধাপ উপরে।"
          },
          {
            "en": "Al-Qurtubi adds a different ladder, also under it was said. Pharaoh meant the leaders and the chiefs: he is their lord, and they in turn are the lords of the lowly. Here the lesser lords are not statues but men, the ranks of his realm, each master of those below him, with one man lord over them all. On this reading the word describes a whole order of rank and places the speaker at its summit.",
            "bn": "কুরতুবী আরেকটি সিঁড়ির কথা আনেন, এটিও 'বলা হয়' দিয়ে। ফেরাউনের উদ্দেশ্য ছিল নেতা আর সর্দারেরা: সে তাদের রব, আর তারা আবার নিচুস্তরের লোকদের রব। এখানে ছোট রবেরা মূর্তি নয়, মানুষ। রাজ্যের নানা স্তরের লোক, প্রত্যেকে নিজের নিচের লোকদের মালিক। আর সবার উপরে একজন, যে সবার রব। এ পাঠে শব্দটা গোটা এক মর্যাদার সিঁড়ি তুলে ধরে, আর তার চূড়ায় বসায় বক্তাকে।"
          },
          {
            "en": "These readings are not ranked here. Al-Qurtubi and al-Baghawi each lead with no lord above me and record the other views after it, without a verdict, and none of the commentaries fetched argues a reading down. Each is reported under the name it carries, and the unnamed views as unnamed. What the readings share is the claim of height: whether the lords beneath him were idols, chiefs or none at all, the speaker puts no one above himself.",
            "bn": "এ ব্যাখ্যাগুলোর মধ্যে এখানে কোনোটিকে এগিয়ে রাখা হচ্ছে না। কুরতুবী আর বাগাভী দুজনেই শুরু করেন 'আমার উপরে কোনো রব নেই' দিয়ে, বাকি মতগুলো আনেন পরে, কোনো রায় ছাড়া। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি কোনো ব্যাখ্যাকে খণ্ডন করে না। প্রতিটি মত এখানে এসেছে যার নামে আছে তার নামে। নামহীন মত নামহীনই থেকেছে। সব ব্যাখ্যার মিল এক জায়গায়, উচ্চতার দাবিতে। তার নিচের রবেরা মূর্তি হোক, সর্দার হোক বা কেউ না হোক, বক্তা নিজের উপরে কাউকে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Summons First, or Crowd First",
          "bn": "ডাক আগে, না জমায়েত আগে"
        },
        "p": [
          {
            "en": "The verse before has two verbs, fa-hashara fa-nada: he gathered, and he called out. The commentators picture the scene in different orders. Ibn Zayd, in at-Tabari, tells it this way: he cried out and gathered his people, then called out among them, and when they had assembled he said, I am your lord most high. The Muyassar's sequence is close to the verse's own: he gathered the people of his kingdom, called out to them, and said it. Ibn Kathir's abridged English has him call out among his people.",
            "bn": "আগের আয়াতে দুটি ক্রিয়া, ফাহাশারা ফানাদা: সে জড়ো করল, আর ডাক দিল। ঘটনার ক্রম তাফসীরকারেরা ভিন্ন ভিন্নভাবে সাজান। তাবারীর বর্ণনায় ইবন যায়দ বলেন: সে চিৎকার করে নিজের লোকদের জড়ো করল, তারপর তাদের মধ্যে ঘোষণা দিল। সবাই জড়ো হলে বলল, আমিই তোমাদের সর্বোচ্চ রব। মুয়াসসারের ক্রম আয়াতের নিজের ক্রমের কাছাকাছি: সে রাজ্যের লোকদের জড়ো করল, তাদের ডাকল, তারপর কথাটা বলল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠে আছে, সে নিজের লোকদের মধ্যে ঘোষণা দিল।"
          },
          {
            "en": "Al-Qurtubi glosses fa-nada as he said to them in a loud voice, and runs it straight into the words of this verse, so that the calling out and the claim are one act. He then records, with it was said, a different view: the wording has a fronting and a delay, and the sense is he called out, then gathered, because a call comes before a gathering. On that view the call of 79:23 is the summons that brought the crowd together, and the claim came once it had arrived.",
            "bn": "কুরতুবী ফানাদার ব্যাখ্যা দেন: সে তাদের উঁচু গলায় বলল। তারপর সরাসরি জুড়ে দেন এ আয়াতের কথা। ফলে ডাক দেওয়া আর দাবি করা এখানে একই কাজ। এরপর তিনি 'বলা হয়' দিয়ে ভিন্ন এক মত আনেন। এ বাক্যে আগের শব্দ পরে আর পরের শব্দ আগে এসেছে। অর্থ দাঁড়ায়, সে ডাকল, তারপর জড়ো করল, কারণ ডাক আসে জমায়েতের আগে। এই মতে ৭৯:২৩ আয়াতের ডাকটা ছিল লোক জড়ো করার আহ্বান। জনতা এসে পৌঁছানোর পর এল দাবিটা।"
          },
          {
            "en": "So two pictures are recorded. In one, the proclamation was made to a crowd already assembled, and the call is the claim itself. In the other, the call was the summons, and the gathering followed it. Ibn Zayd's telling holds a cry before the gathering and a call among the people after it. Neither commentator argues against the other, and this reflection leaves both pictures side by side.",
            "bn": "তাহলে দুটি ছবি পাওয়া যায়। একটিতে ঘোষণা হয়েছিল আগে থেকে জড়ো হওয়া জনতার সামনে, আর ডাকটাই ছিল দাবি। অন্যটিতে ডাক ছিল লোক ডাকার আহ্বান, জমায়েত হয়েছে তার পরে। ইবন যায়দের বর্ণনায় দুটোই আছে: জমায়েতের আগে এক চিৎকার, আর পরে লোকদের মধ্যে ঘোষণা। কোনো তাফসীরকার অন্যজনের মত খণ্ডন করেননি। এ আলোচনাও দুটি ছবি পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When He Made Light of Them",
          "bn": "লোকদের হালকা ভাবার ফল"
        },
        "p": [
          {
            "en": "As-Sa'di adds what the other commentaries on this verse leave out: the crowd's answer. After the words I am your lord most high, he writes: fa-adh'anu lahu wa-aqarru bi-batilihi hina istakhaffahum. They yielded to him and acknowledged his falsehood when he made light of them. The verb istakhaffa comes from the root of lightness; to make light of people is to treat them as of little weight, easy to move. In as-Sa'di's sentence the yielding is timed by that verb: it came when he made light of them.",
            "bn": "অন্য তাফসীরগুলো এ আয়াতে যা বলে না, সা'দী তা যোগ করেন: জনতার জবাব। 'আমিই তোমাদের সর্বোচ্চ রব' কথার পরে তিনি লেখেন: ফাআয'আনূ লাহূ ওয়া আকাররূ বিবাতিলিহী হীনাসতাখাফফাহুম। তারা তার কাছে মাথা নোয়াল, তার মিথ্যাকে মেনে নিল, যখন সে তাদের হালকা করে দেখল। ইসতাখাফফা ক্রিয়াটি এসেছে হালকা হওয়ার ধাতু থেকে। কাউকে হালকা করে দেখা মানে তাকে ওজনহীন ভাবা, যাকে সহজেই নাড়ানো যায়। সা'দীর বাক্যে মাথা নোয়ানোর সময়টা বাঁধা এই ক্রিয়ার সঙ্গে: সে যখন তাদের হালকা করে দেখল, তখনই।"
          },
          {
            "en": "The sentence puts part of the story's weight on the listeners. Such a claim needs people willing to accept it, and as-Sa'di records that they did. He does not say they were forced, nor that they believed it in their hearts; he says they submitted and acknowledged a falsehood. It is enough to see that the four words were spoken to a crowd, and that in this commentary the crowd's yielding is part of what happened.",
            "bn": "এ বাক্য কাহিনির ভারের একটা অংশ রাখে শ্রোতাদের কাঁধে। এমন দাবি টিকতে হলে তা মেনে নেওয়ার লোক লাগে। সা'দী জানান, লোকেরা মেনে নিয়েছিল। তিনি বলেন না যে তাদের বাধ্য করা হয়েছিল। এও বলেন না যে তারা মনে মনে বিশ্বাস করেছিল। তিনি শুধু বলেন, তারা মাথা নোয়াল আর এক মিথ্যাকে স্বীকার করে নিল। এটুকু দেখাই যথেষ্ট যে চারটি শব্দের কথাটা বলা হয়েছিল এক জনতার সামনে। আর এই তাফসীরে জনতার মাথা নোয়ানোও ঘটনার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tale, and No Hadith",
          "bn": "এক গল্প, হাদীস নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi also relays, introduced with yurwa, it is narrated, a story in which Iblis appears to Pharaoh, and he names its source as ath-Tha'labi's book al-'Ara'is. No chain is given for it in the text, it is not a hadith of the Prophet ﷺ, and al-Qurtubi passes it on without comment. This reflection builds nothing on it and does not retell it.",
            "bn": "কুরতুবী 'বর্ণিত আছে' বলে একটি গল্পও আনেন, যেখানে ইবলীস ফেরাউনের সামনে হাজির হয়। উৎস হিসেবে তিনি উল্লেখ করেন সা'লাবীর আল-আরাইস গ্রন্থ। লেখায় এর কোনো সনদ নেই। এটি নবী ﷺ-এর হাদীসও নয়। কুরতুবী কোনো মন্তব্য ছাড়াই গল্পটা উল্লেখ করে যান। এ আলোচনা এর উপর কিছু দাঁড় করায় না, গল্পটা আবার বলেও না।"
          },
          {
            "en": "On narration, the answer is short. None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, so this reflection quotes none. No circumstance of revelation is given for it either; its place is the story of Musa (AS) told in 79:15 to 79:26. The reports from Ibn Abbas and Mujahid that date this saying forty years after Pharaoh's words in 28:38 appear in Ibn Kathir here, and they are taken up in the reflection on 79:25.",
            "bn": "হাদীসের প্রশ্নে উত্তর ছোট। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। তাই এখানে কোনো হাদীস উদ্ধৃত হচ্ছে না। আয়াতটি নাযিলের কোনো প্রেক্ষাপটও কেউ উল্লেখ করেননি। এর জায়গা ৭৯:১৫ থেকে ৭৯:২৬ পর্যন্ত মূসা (আঃ)-এর কাহিনির ভেতরে। ইবন আব্বাস (রাঃ) ও মুজাহিদের যে বর্ণনা বলে, ২৮:৩৮ আয়াতে ফেরাউনের কথার চল্লিশ বছর পরে সে এ কথা বলেছিল, তা এখানে ইবন কাসীরে আছে। সে আলোচনা হয়েছে ৭৯:২৫ আয়াতের প্রসঙ্গে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one ruler, Pharaoh, standing before his people and claiming to be their lord most high. It licenses nothing against any living person or community, and gives no reader the right to name anyone today Pharaoh or treat them as already judged. The commentators' words, the fool lied and the crowd that yielded, are about him and his people in that story. What the verse offers a reader now is a question about himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল সেটুকুই, যা এর ভাষায় আছে: একজন শাসক, ফেরাউন, নিজের লোকদের সামনে দাঁড়িয়ে নিজেকে তাদের সর্বোচ্চ রব দাবি করছে। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। আজকের কাউকে ফেরাউন নাম দিয়ে আগেভাগেই দণ্ডিত ধরে নেওয়ার অধিকারও কোনো পাঠককে দেয় না। 'মূর্খটা মিথ্যা বলেছে' কিংবা মাথা নোয়ানো জনতা, তাফসীরকারদের এসব কথা ওই কাহিনির সেই লোক আর তার জনতাকে নিয়ে। আজকের পাঠকের জন্য আয়াতটি রাখে নিজের দিকে তাকানোর একটি প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Above Every Claim",
          "bn": "সব দাবির উপরে যিনি"
        },
        "p": [
          {
            "en": "The reflection the verse invites starts with what every reading shared. Whatever al-a'la meant in Pharaoh's mouth, it meant that no one stood over him. In 87:1 and 92:20 the same pairing, Lord most high, names Allah. The claim was not only false; it put a man where only his Maker stands. A believer is unlikely to say such words aloud. The quieter question is whether some part of one's life runs as if there were no one above it: no one to answer to, no command to stop at.",
            "bn": "আয়াতটি যে ভাবনার দিকে ডাকে, তার শুরু সব ব্যাখ্যার মিলের জায়গা থেকে। ফেরাউনের মুখে আল-আ'লার অর্থ যা-ই হোক, তার মানে ছিল, তার উপরে কেউ নেই। অথচ ৮৭:১ ও ৯২:২০ আয়াতে এই একই জোড়া, সর্বোচ্চ রব, আল্লাহর পরিচয়। দাবিটা শুধু মিথ্যা ছিল না। এক মানুষকে সে বসিয়েছিল সেই জায়গায়, যা কেবল তার স্রষ্টার। কোনো মুমিন হয়তো এমন কথা মুখে আনবেন না। আসল প্রশ্নটা নীরব: জীবনের কোনো অংশ কি এমনভাবে চলে, যেন তার উপরে কেউ নেই? জবাব চাওয়ার কেউ নেই, থামার মতো কোনো হুকুম নেই?"
          },
          {
            "en": "Before any of this, Musa (AS) came with an offer: let me guide you to your Lord, so that you may fear Him. The answer to the offer was a claim to be lord. The reverse is open to anyone who hears the story: to accept the guidance, and to let fear of the One above settle every rank beneath Him, one's own included. Authority over others, at home or at work, then becomes a trust held under Someone, not a height of one's own.",
            "bn": "এ সবের আগে মূসা (আঃ) এসেছিলেন একটি প্রস্তাব নিয়ে: আমি তোমাকে তোমার রবের পথ দেখাই, যাতে তুমি তাঁকে ভয় করো। প্রস্তাবের জবাব এল নিজেকে রব দাবি করে। কাহিনিটি যে শোনে, তার সামনে উল্টো পথটাও খোলা। হিদায়াত গ্রহণ করা, আর উপরের সেই একজনের ভয়কে তাঁর নিচের সব পদমর্যাদার মীমাংসা করতে দেওয়া, নিজের পদসহ। তখন ঘরে হোক বা কাজে, অন্যদের উপর কর্তৃত্ব আর নিজের উচ্চতা থাকে না। তা হয়ে যায় একজনের অধীনে রাখা আমানত।"
          },
          {
            "en": "As-Sa'di's sentence asks something of listeners too. A crowd yielded to a falsehood when it was made light of. Being taken lightly is not only something done to people; it can also be accepted, by not thinking, by preferring ease to weighing a claim. The verse does not ask the reader to hunt for a Pharaoh. It asks whether he gives anyone, himself included, the height that belongs to the Lord most high, and whether he lets himself be moved by voices that claim it.",
            "bn": "সা'দীর বাক্য শ্রোতাদের কাছেও কিছু চায়। এক জনতা মিথ্যার কাছে মাথা নুইয়েছিল, যখন তাদের হালকা করে দেখা হয়েছিল। হালকা করে দেখাটা শুধু মানুষের উপর চাপিয়ে দেওয়া হয় না। মানুষ নিজেও তা মেনে নিতে পারে, না ভেবে, দাবি যাচাইয়ের চেয়ে আরামকে বেছে নিয়ে। আয়াতটি পাঠককে ফেরাউন খুঁজে বেড়াতে বলে না। জিজ্ঞেস করে, সর্বোচ্চ রবের যে উচ্চতা, তা কি তিনি কাউকে দিচ্ছেন, নিজেকেও? আর সেই উচ্চতা দাবি করা গলার টানে কি তিনি নিজেকে নড়তে দিচ্ছেন?"
          }
        ]
      }
    ]
  },
  "79:25": {
    "sections": [
      {
        "h": {
          "en": "Five Words After a Boast",
          "bn": "দম্ভের পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "The story that opened at 79:15 with a question, has the account of Musa (AS) reached you, arrives here at its verdict. Pharaoh was shown the great sign; he denied and disobeyed, turned his back striving, gathered his people and called out, and then he said: I am your lord most high (79:24). The next verse is five Arabic words: fa-akhadhahu llahu nakala al-akhirati wa-l-ula. It opens with fa, and so, setting the seizing directly after the proclamation, with nothing in between.",
            "bn": "৭৯:১৫ আয়াতে কাহিনি শুরু হয়েছিল একটি প্রশ্ন দিয়ে: মূসা (আঃ)-এর বৃত্তান্ত কি আপনার কাছে পৌঁছেছে? এখানে এসে সেই কাহিনি তার রায়ে পৌঁছায়। ফেরাউনকে বড় নিদর্শন দেখানো হলো। সে মিথ্যা বলে উড়িয়ে দিল, অমান্য করল, পিঠ ফিরিয়ে তৎপর হলো, লোকজন জড়ো করে ঘোষণা দিল। তারপর বলল, আমিই তোমাদের সর্বশ্রেষ্ঠ রব (৭৯:২৪)। পরের আয়াতটি আরবিতে পাঁচটি শব্দ: ফাআখাযাহুল্লাহু নাকালাল আখিরাতি ওয়াল উলা। শুরুতেই ফা, অর্থাৎ অতঃপর। ঘোষণার ঠিক পরেই পাকড়াওয়ের কথা, মাঝখানে আর কিছু নেই।"
          },
          {
            "en": "Three things in those five words need reading. Allah is named as the one who seized. The seizing is called nakal, an exemplary punishment. And the pair al-akhira wa-l-ula, the last and the first, is left without a noun to say last and first of what. The translations shown with this verse have already chosen: the English one adds a bracketed transgression, and the Bengali one renders the pair as the Hereafter and this world. The commentators record both choices, and more besides.",
            "bn": "এই পাঁচ শব্দের তিনটি জিনিস মন দিয়ে পড়ার মতো। যিনি পাকড়াও করলেন, তাঁর নাম স্পষ্ট বলা আছে: আল্লাহ। পাকড়াওটার নাম নাকাল, অর্থাৎ দৃষ্টান্তমূলক শাস্তি। আর আল-আখিরা ওয়াল-উলা, শেষটি ও প্রথমটি, এই জোড়ার পরে কোনো বিশেষ্য নেই। কিসের শেষ আর কিসের প্রথম, আয়াত তা বলে না। এই আয়াতের সঙ্গে দেখানো অনুবাদ দুটি আগেই একটা পথ বেছে নিয়েছে। ইংরেজি অনুবাদ বন্ধনীতে সীমালঙ্ঘন শব্দটি যোগ করেছে, আর বাংলা অনুবাদ জোড়াটিকে পড়েছে আখেরাত ও দুনিয়া হিসেবে। তাফসীরকারেরা দুটি পাঠই লিখে রেখেছেন, সঙ্গে আরও কয়েকটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized, and Held Up to Others",
          "bn": "পাকড়াও, অন্যদের সামনে নজির"
        },
        "p": [
          {
            "en": "At-Tabari glosses fa-akhadhahu llahu in two words: fa-'aqabahu llah, so Allah punished him. Ibn Kathir gives the purpose: Allah took retribution on him, a retribution by which He made him a lesson and a deterrent for the defiant like him in this world. The Muyassar repeats nearly the same phrase, that Allah made him a lesson and a deterrent for those like him among the defiant. In both, the seizing is aimed past Pharaoh at whoever hears of it.",
            "bn": "ফাআখাযাহুল্লাহুর ব্যাখ্যা তাবারী দেন দুই শব্দে: ফাআকাবাহুল্লাহ, অর্থাৎ আল্লাহ তাকে শাস্তি দিলেন। উদ্দেশ্যটা বলেন ইবন কাসীর। আল্লাহ তার থেকে এমন প্রতিশোধ নিলেন, যা দিয়ে তাকে দুনিয়ায় তার মতো অবাধ্য লোকদের জন্য শিক্ষা আর সতর্কবার্তা বানিয়ে দিলেন। মুয়াসসারও প্রায় একই কথা বলে: আল্লাহ তাকে তার মতো উদ্ধতদের জন্য শিক্ষা ও সতর্কবার্তা বানিয়েছেন। দুই জায়গাতেই পাকড়াওয়ের লক্ষ্য ফেরাউনকে ছাড়িয়ে আরও দূরে যায়, যে-ই এ কাহিনি শোনে তার কাছে।"
          },
          {
            "en": "Al-Qurtubi defines the word: nakal is a name for what is made an example to others, a punishment for one person so that another takes warning by it. One says nakkala fulan bi-fulan when a man punishes another severely. The word comes from holding back; from it come nukul, drawing back from an oath, and nikl, a shackle. Ma'arif al-Qur'an calls nakal a punishment severe enough to deter others from the same offence. The root itself is treated in the reflection on 2:66.",
            "bn": "কুরতুবী শব্দটির সংজ্ঞা দেন। নাকাল হলো এমন কিছুর নাম, যা অন্যদের জন্য দৃষ্টান্ত বানানো হয়: একজনকে শাস্তি, যাতে আরেকজন তা দেখে সাবধান হয়। আরবরা বলে নাক্কালা ফুলানুন বিফুলান, যখন কেউ কাউকে কঠোর শাস্তি দেয়। শব্দটির মূলে আছে বিরত থাকার অর্থ। এখান থেকেই নুকূল, মানে কসম থেকে পিছিয়ে যাওয়া, আর নিকল, মানে শিকল। মাআরিফুল কুরআনের ভাষায় নাকাল এমন কঠিন শাস্তি, যা অন্যদের একই অপরাধ থেকে ফিরিয়ে রাখে। শব্দমূল নিয়ে কথা আছে ২:৬৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi also asks why nakal stands in the accusative, and records three answers. Az-Zajjaj makes it an emphatic verbal noun: Allah seized him means Allah made an example of him, so nakal takes the place of a verbal noun drawn from the verb's meaning, not its letters. Others say a preposition has dropped: He seized him with the punishment of the last and the first. Al-Farra' reads it as a seizing that was an example, that is, for the sake of example. Each keeps the seizing and the lesson as one act.",
            "bn": "নাকাল শব্দটি কেন নসব অবস্থায়, কুরতুবী সে প্রশ্নও তোলেন এবং তিনটি জবাব লিখে রাখেন। যাজ্জাজের মতে এটি জোর দেওয়ার জন্য আসা মাসদার। আল্লাহ তাকে পাকড়াও করলেন মানে আল্লাহ তাকে দৃষ্টান্ত বানালেন। তাই নাকাল এমন এক মাসদারের জায়গায় বসেছে, যা ক্রিয়ার অর্থ থেকে এসেছে, তার অক্ষর থেকে নয়। কেউ বলেন, এখানে একটি অব্যয় বাদ পড়েছে: তিনি তাকে শেষ ও প্রথমের শাস্তি দিয়ে পাকড়াও করলেন। ফাররার পাঠে এটি এমন পাকড়াও, যা দৃষ্টান্ত হওয়ার জন্যই। তিন ব্যাখ্যাতেই পাকড়াও আর শিক্ষা একই কাজের দুই দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sea, Then the Fire",
          "bn": "আগে সাগর, পরে আগুন"
        },
        "p": [
          {
            "en": "The first reading takes the last and the first as two worlds. At-Tabari records al-Hasan saying simply: this world and the next. Through Qatadah from al-Hasan he records: the punishment of this world and the next, and adds that this is Qatadah's own view. Al-Baghawi gives the same two names and spells it out: Allah punished him and made him an example of the last and the first, in this world by drowning and in the next by the Fire. Al-Qurtubi attributes it to Qatadah and others: the first is that He drowned him, the last the punishment to come.",
            "bn": "প্রথম পাঠে শেষ ও প্রথম মানে দুই জগৎ। তাবারী হাসানের কথা লিখেছেন সংক্ষেপে: দুনিয়া ও আখিরাত। কাতাদার সূত্রে হাসান থেকে তিনি আরও লিখেছেন: দুনিয়া ও আখিরাতের শাস্তি। সঙ্গে জানিয়েছেন, এটি কাতাদার নিজেরও মত। বাগাভী একই দুই নাম উল্লেখ করে কথাটা খুলে বলেন। আল্লাহ তাকে শাস্তি দিলেন এবং শেষ ও প্রথমের দৃষ্টান্ত বানালেন: দুনিয়ায় ডুবিয়ে, আখিরাতে আগুন দিয়ে। কুরতুবী মতটি কাতাদা ও অন্যদের নামে উল্লেখ করেন। প্রথমটি হলো তাকে ডুবিয়ে মারা, আর শেষটি হলো আখিরাতের শাস্তি।"
          },
          {
            "en": "At-Tabari also preserves Ibn Zayd's note that people differed here, and Ibn Zayd's wording of this side: the punishment of this world and of the next, Allah hastening the drowning for him along with the punishment He had prepared for him in the Hereafter. Ma'arif al-Qur'an reads it the same way: the punishment of the akhira is what awaits Pharaoh, and that of the ula is the drowning that destroyed him and his army. The Muyassar and as-Sa'di also speak only of this world and the next.",
            "bn": "ইবন যায়দের একটি মন্তব্যও তাবারী সংরক্ষণ করেছেন: এখানে লোকেরা মতভেদ করেছে। এই পক্ষের কথাটা ইবন যায়দ বলেন এভাবে: দুনিয়ার শাস্তি আর আখিরাতের শাস্তি। আল্লাহ তার জন্য ডুবে মরাটা আগেভাগে দিলেন, আর আখিরাতের শাস্তি তো তার জন্য তৈরি রেখেছেন। মাআরিফুল কুরআনও একইভাবে পড়ে। আখিরার শাস্তি ফেরাউনের সামনে অপেক্ষা করছে, আর উলার শাস্তি হলো সেই ডুবে মরা, যাতে সে ও তার বাহিনী ধ্বংস হলো। মুয়াসসার আর সা'দীও শুধু দুনিয়া ও আখিরাতের কথাই বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sayings, Forty Years Apart",
          "bn": "দুই উক্তি, মাঝে চল্লিশ বছর"
        },
        "p": [
          {
            "en": "The second reading takes the last and the first as two things Pharaoh said. At-Tabari opens his comment with it: the punishment of the last of his two sayings, I am your lord most high, and of the first, I know of no god for you other than me. He adds that the people of interpretation said the like. The first saying is in 28:38, spoken to his chiefs, and al-Baghawi gives that place for it; the last is 79:24, the verse just before this.",
            "bn": "দ্বিতীয় পাঠে শেষ ও প্রথম মানে ফেরাউনের মুখের দুটি কথা। তাবারী তাঁর আলোচনা এ পাঠ দিয়েই শুরু করেন। শাস্তি তার দুই উক্তির শেষটির জন্য, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। আর প্রথমটির জন্য, আমি ছাড়া তোমাদের আর কোনো ইলাহ আছে বলে আমি জানি না। তিনি যোগ করেন, তাফসীরবিদেরাও এমনই বলেছেন। প্রথম কথাটি আছে ২৮:৩৮ আয়াতে, সভাসদদের উদ্দেশে বলা। বাগাভী কথাটির ঠিকানা হিসেবে সূরা কাসাসের ওই আয়াতই দেখান। শেষ কথাটি ৭৯:২৪ আয়াতে, ঠিক এর আগের আয়াতে।"
          },
          {
            "en": "At-Tabari gives the reports behind it. Through one chain Ibn Abbas says: as for the first, it was when he said I know of no god for you other than me, and as for the last, when he said I am your lord most high. He records the same from Mujahid, from ash-Sha'bi and from ad-Dahhak, who adds: so Allah seized him for both his sayings together, and drowned him in the sea. Al-Qurtubi names Ibn Abbas, Mujahid and 'Ikrimah for this reading.",
            "bn": "এর পেছনের বর্ণনাগুলো তাবারী উল্লেখ করেন। এক সনদে ইবন আব্বাস বলেন: প্রথমটি তখন, যখন সে বলেছিল, আমি ছাড়া তোমাদের আর কোনো ইলাহ আছে বলে আমি জানি না। আর শেষটি তখন, যখন বলেছিল, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। একই কথা তিনি লিখেছেন মুজাহিদ, শা'বী আর দাহহাক থেকে। দাহহাক আরও বলেন, আল্লাহ তাকে তার দুটি কথার জন্যই একসঙ্গে পাকড়াও করলেন এবং সাগরে ডুবিয়ে দিলেন। কুরতুবী এই পাঠের জন্য ইবন আব্বাস, মুজাহিদ ও ইকরিমার নাম নেন।"
          },
          {
            "en": "Then the interval. At-Tabari records that there were forty years between the two sayings, through a chain that reaches Ibn Abbas, and again from Mujahid, from ash-Sha'bi and from Khaythamah al-Ju'fi. Another report from Mujahid says Pharaoh remained among his people forty years after saying I am your lord most high. Al-Qurtubi attributes the forty years to Ibn Abbas, al-Baghawi to Mujahid and a group of commentators. Al-Qurtubi draws the sense: He gave him respite at the first, then seized him at the last, punishing him for both sayings.",
            "bn": "এরপর দুই কথার মাঝের সময়। তাবারী লিখেছেন, দুটি উক্তির মাঝে ছিল চল্লিশ বছর। একটি সনদ ইবন আব্বাস পর্যন্ত পৌঁছেছে। একই কথা এসেছে মুজাহিদ, শা'বী ও খায়সামা জু'ফী থেকেও। মুজাহিদের আরেক বর্ণনা বলে, আমিই তোমাদের সর্বশ্রেষ্ঠ রব বলার পরেও ফেরাউন চল্লিশ বছর নিজের লোকদের মধ্যে টিকে ছিল। কুরতুবী চল্লিশ বছরের কথা ইবন আব্বাসের নামে বলেন, বাগাভী বলেন মুজাহিদ ও একদল মুফাসসিরের নামে। অর্থটা কুরতুবী এভাবে টানেন: প্রথমবারে তাকে অবকাশ দিলেন, তারপর শেষবারে পাকড়াও করলেন, শাস্তি দিলেন দুটি কথার জন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial First, or First Deeds",
          "bn": "আগে অস্বীকার, নাকি প্রথম আমল"
        },
        "p": [
          {
            "en": "Two smaller readings sit beside these. Abu Razin, in at-Tabari, says the first is his denial and disobedience and the last is his saying I am your lord most high; then he recited 79:21 to 79:24, he denied and disobeyed, then turned his back striving, gathered and called out, and said I am your lord most high, and concluded: so that is the last word. Al-Qurtubi reports a similar reading from Qatadah too, the last being that saying and the first his denial of Musa (AS).",
            "bn": "এ দুই পাঠের পাশে আরও দুটি ছোট পাঠ আছে। তাবারীর বর্ণনায় আবু রাযীন বলেন, প্রথমটি তার মিথ্যা বলে উড়িয়ে দেওয়া আর অমান্য করা। শেষটি তার কথা, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। তারপর তিনি ৭৯:২১ থেকে ৭৯:২৪ পর্যন্ত তিলাওয়াত করেন: সে মিথ্যা বলল ও অমান্য করল, তারপর পিঠ ফিরিয়ে তৎপর হলো, জড়ো করল ও ঘোষণা দিল, আর বলল, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। শেষে বলেন, এটাই শেষ কথা। কুরতুবী কাতাদা থেকেও এমন একটি পাঠ জানান: শেষটি ওই উক্তি, আর প্রথমটি মূসা (আঃ)-কে মিথ্যা বলা।"
          },
          {
            "en": "The other reading is Mujahid's, through Mansur in at-Tabari: the first of his deeds and the last; in another wording, the first of his acts and the last of them, and elsewhere, his deeds for the last and the first. Al-Qurtubi's text gives Mujahid's words as the punishment of the start of his life and its end. Ibn Kathir lists his two sayings, and his disbelief and disobedience, under the words it was said. Mujahid stands behind more than a single reading, and Qatadah behind two in al-Qurtubi.",
            "bn": "অন্য পাঠটি মুজাহিদের, তাবারীতে মানসূরের সূত্রে: তার আমলের প্রথমটি ও শেষটি। অন্য বর্ণনায় শব্দগুলো তার কাজের প্রথম ও শেষ, আরেক জায়গায় শেষ ও প্রথমের জন্য তার আমল। কুরতুবীর পাঠে মুজাহিদের কথাটি এসেছে এভাবে: তার জীবনের শুরু ও শেষের শাস্তি। ইবন কাসীর তার দুটি উক্তি এবং তার কুফর ও অবাধ্যতা, এই দুই মতই 'বলা হয়' শব্দ দিয়ে উল্লেখ করেন। লক্ষ করার মতো, মুজাহিদের নাম একাধিক পাঠের পেছনে আছে, আর কুরতুবীতে কাতাদার নাম আছে দুটির পেছনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Each Commentator Lands",
          "bn": "কে কোন পাঠে থামেন"
        },
        "p": [
          {
            "en": "The commentators do not settle in the same place. At-Tabari leads with the two sayings, presents that reading as what the people of interpretation said, and records the others under the words others said. Ibn Kathir goes the other way and says so outright: this is the correct meaning of the verse, that the last and the first are this world and the next. After listing the alternatives he closes: the correct reading, in which there is no doubt, is the first.",
            "bn": "তাফসীরকারেরা সবাই এক জায়গায় থামেন না। তাবারী শুরু করেন দুই উক্তির পাঠ দিয়ে, সেটিকে তাফসীরবিদদের মত বলে পেশ করেন, আর বাকিগুলো আনেন 'অন্যরা বলেছেন' বলে। ইবন কাসীর যান উল্টো দিকে, আর তা খোলাখুলিই বলেন। তাঁর মতে আয়াতের সঠিক অর্থ এটাই: শেষ ও প্রথম মানে দুনিয়া ও আখিরাত। অন্য মতগুলো উল্লেখ করার পর তিনি শেষ করেন এই বলে: নিঃসন্দেহে সঠিক হলো প্রথমটিই।"
          },
          {
            "en": "Al-Qurtubi opens with the two sayings under Ibn Abbas, Mujahid and 'Ikrimah, and brings the drowning reading after it with the words it was said. Al-Baghawi puts al-Hasan and Qatadah's reading first and Mujahid's second, without a verdict. As-Sa'di, the Muyassar and Ma'arif al-Qur'an give only the two worlds. Both main readings are attested by name, and the verse's five words carry either. This reflection reports the disagreement as the sources keep it and does not choose between them.",
            "bn": "কুরতুবী শুরু করেন দুই উক্তির পাঠ দিয়ে, ইবন আব্বাস, মুজাহিদ ও ইকরিমার নামে। ডুবে মরার পাঠ আনেন পরে, 'বলা হয়েছে' শব্দ দিয়ে। বাগাভী হাসান ও কাতাদার পাঠ আগে রাখেন, মুজাহিদেরটি পরে, কোনো রায় না দিয়েই। সা'দী, মুয়াসসার ও মাআরিফুল কুরআন শুধু দুই জগতের কথা বলেন। দুটি প্রধান পাঠই নাম ধরে বর্ণিত, আর আয়াতের পাঁচটি শব্দ দুটিকেই ধারণ করতে পারে। মতভেদটা উৎসে যেভাবে আছে, এ লেখা সেভাবেই তুলে ধরে। কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Ibn Kathir Sets Beside It",
          "bn": "ইবন কাসীর পাশে যে আয়াত রাখেন"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his reading with two verses that pair this world and the Day. Of Pharaoh's people, 11:99: they were followed by a curse in this world and on the Day of Resurrection; evil is the gift that is given. And 28:41: We made them leaders who call to the Fire, and on the Day of Resurrection they will not be helped. Both have the same shape as the two-worlds reading, a penalty begun here and completed there.",
            "bn": "ইবন কাসীর নিজের পাঠের পক্ষে দুটি আয়াত আনেন, যেখানে দুনিয়া আর কিয়ামতের দিন পাশাপাশি এসেছে। ফেরাউনের লোকদের সম্পর্কে ১১:৯৯ বলে, এ দুনিয়ায় লানত তাদের পিছু নিয়েছে, কিয়ামতের দিনেও। কত নিকৃষ্ট সেই উপহার, যা তাদের দেওয়া হবে! আর ২৮:৪১ বলে, আমি তাদের এমন নেতা বানিয়েছিলাম, যারা আগুনের দিকে ডাকে, আর কিয়ামতের দিন তাদের কোনো সাহায্য করা হবে না। দুটির গড়নই দুই জগতের পাঠের মতো: শাস্তির শুরু এখানে, পূর্ণতা ওখানে।"
          },
          {
            "en": "These neighbours are already written up, so this reflection points to them by number rather than rebuilding them. The reflection on 28:41 and 28:42 sets out how Qatadah reads that passage as the twin of 11:99. The reflection on 10:92 already cites 79:25 beside the body brought up from the sea, a case made public. The drowning itself is told in the reflection on 26:66. The first saying, in 28:38, needs nothing more here than its place, which al-Baghawi supplies.",
            "bn": "এসব প্রতিবেশী আয়াত নিয়ে আগেই লেখা হয়েছে। তাই এখানে সেগুলো নতুন করে না সাজিয়ে আয়াত নম্বর ধরে দেখিয়ে দেওয়াই যথেষ্ট। কাতাদা কীভাবে ওই অংশকে ১১:৯৯ আয়াতের জোড়া হিসেবে পড়েন, তা আছে ২৮:৪১ ও ২৮:৪২ আয়াতের আলোচনায়। ১০:৯২ আয়াতের আলোচনায় সাগর থেকে তুলে আনা দেহের পাশেই ৭৯:২৫ আয়াতের উল্লেখ আছে, সবার সামনে রাখা এক নজির হিসেবে। ডুবে মরার ঘটনা বলা আছে ২৬:৬৬ আয়াতের আলোচনায়। আর ২৮:৩৮ আয়াতের প্রথম উক্তিটির জন্য এখানে শুধু ঠিকানাই দরকার, যা বাগাভী দিয়েছেন।"
          },
          {
            "en": "On narration, a short and plain answer. None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it, so this reflection quotes none. The reports above, including the forty years, are the words of Companions and Successors as at-Tabari, al-Qurtubi and al-Baghawi transmit them, and they are reported here as theirs. No circumstance of revelation is given for the verse in these sources; its setting is simply its place, closing the story of Musa (AS) that began at 79:15.",
            "bn": "বর্ণনার প্রশ্নে জবাবটা ছোট ও সোজা। এই আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি। তাই এ লেখাতেও কোনো হাদিস উদ্ধৃত হয়নি। ওপরের বর্ণনাগুলো, চল্লিশ বছরের কথাসহ, সাহাবী ও তাবেঈদের কথা, তাবারী, কুরতুবী ও বাগাভী যেভাবে পৌঁছে দিয়েছেন। এখানেও সেগুলো তাঁদের কথা হিসেবেই আনা হলো। এই উৎসগুলোতে আয়াতটি নাজিলের কোনো প্রেক্ষাপট বলা নেই। এর প্রেক্ষাপট হলো এর অবস্থান: ৭৯:১৫ আয়াতে শুরু হওয়া মূসা (আঃ)-এর কাহিনির সমাপ্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Ruler, and No Licence",
          "bn": "এক শাসক, কোনো ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. Pharaoh is named in this story at 79:17, and the verse speaks only of what it names: one ruler, the claims he made, and how Allah seized him. It licenses nothing against any living person or community. It hands no reader the right to call a ruler, a nation or a neighbour Pharaoh and treat them as already sentenced. When Ibn Kathir and the Muyassar speak of a lesson for the defiant like him, they name a kind of conduct, and the judgement of who answers to it belongs to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই কাহিনিতে ফেরাউনের নাম এসেছে ৭৯:১৭ আয়াতে। আয়াতে যা আছে, আয়াত সেটুকুই বলে: একজন শাসক, তার দাবিগুলো, আর আল্লাহ কীভাবে তাকে পাকড়াও করলেন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। কোনো শাসক, জাতি বা প্রতিবেশীকে ফেরাউন বলে দেগে দিয়ে তার রায় আগেই হয়ে গেছে ধরে নেওয়ার অধিকার কোনো পাঠককে এ আয়াত দেয় না। ইবন কাসীর ও মুয়াসসার যখন তার মতো উদ্ধতদের জন্য শিক্ষার কথা বলেন, তখন তাঁরা একটা আচরণের ধরন চিনিয়ে দেন। কে সেই ধরনে পড়ে, তার বিচার আল্লাহর হাতে।"
          },
          {
            "en": "What a reader can carry is inward. The two-sayings reading shows a claim that grew: first I know of no god for you other than me, then I am your lord most high, with years between in which, as al-Qurtubi puts it, he was given respite. A respite is not approval. The honest question is whether any small claim of mine, to be beyond correction or above those around me, is growing in the same direction. The verse that follows names who draws the lesson, and that is for its own reflection.",
            "bn": "পাঠক যা সঙ্গে নিতে পারেন, তা নিজের ভেতরের ব্যাপার। দুই উক্তির পাঠ দেখায়, একটা দাবি কীভাবে বেড়ে ওঠে। আগে, আমি ছাড়া তোমাদের আর কোনো ইলাহ আছে বলে আমি জানি না। পরে, আমিই তোমাদের সর্বশ্রেষ্ঠ রব। মাঝে কেটেছে বহু বছর, যাকে কুরতুবী বলেন অবকাশ। অবকাশ মানে সম্মতি নয়। তাই সত্যিকারের প্রশ্নটা নিজের কাছে: আমার কোনো ছোট দাবি, যেমন আমার ভুল ধরা যাবে না, কিংবা আশপাশের মানুষের চেয়ে আমি ওপরে, একই দিকে বেড়ে উঠছে কি? এ থেকে কে শিক্ষা নেয়, তা বলে পরের আয়াত। সে কথা ওই আয়াতের আলোচনার জন্য তোলা থাক।"
          }
        ]
      }
    ]
  },
  "79:29": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs Over the Sky",
          "bn": "আকাশের উপর দুটি ক্রিয়া"
        },
        "p": [
          {
            "en": "Wa aghtasha laylaha wa akhraja duhaha: and He darkened its night and brought out its forenoon. The verse is four Arabic words, two verbs each followed by a noun, and both nouns end in the same pronoun, -ha, its. Aghtasha is the darkening; akhraja is the bringing out. Laylaha is its night, and duhaha is its forenoon, the risen light of the day. Nothing else is said, and nothing else is needed: one act closes the light and the other opens it.",
            "bn": "ওয়া আগতাশা লাইলাহা ওয়া আখরাজা দুহাহা: আর তিনি তার রাতকে আঁধার করেছেন, আর বের করে এনেছেন তার পূর্বাহ্ণের আলো। আরবিতে আয়াতটিতে শব্দ চারটি। দুটি ক্রিয়া, প্রতিটির পরে একটি করে বিশেষ্য, আর দুটি বিশেষ্যের শেষেই একই সর্বনাম, -হা, অর্থাৎ তার। আগতাশা মানে আঁধার করা, আখরাজা মানে বের করে আনা। লাইলাহা তার রাত, দুহাহা তার দুহা, দিনের উঠে আসা আলো। এর বেশি কিছু বলা হয়নি, দরকারও নেই। একটি কাজ আলো বন্ধ করে, অন্যটি আলো খুলে দেয়।"
          },
          {
            "en": "The verse is the third link in a short chain. At 79:27 the listeners are asked whether they are harder to create or the heaven, and the answer comes at once: He built it. At 79:28 He raised its ceiling and proportioned it. Here at 79:29 the same heaven is given its night and its forenoon. The next verse, 79:30, turns to the earth after that; it has its own entry and is only named here.",
            "bn": "আয়াতটি একটি ছোট শিকলের তৃতীয় কড়া। ৭৯:২৭ আয়াতে শ্রোতাদের প্রশ্ন করা হয়, তোমাদের সৃষ্টি বেশি কঠিন, নাকি আসমানের? সঙ্গে সঙ্গে উত্তর আসে: তিনি তা নির্মাণ করেছেন। ৭৯:২৮ আয়াতে তিনি তার ছাদ উঁচু করেছেন আর তাকে সুবিন্যস্ত করেছেন। এখানে ৭৯:২৯ আয়াতে সেই একই আসমানকে দেওয়া হলো তার রাত আর তার পূর্বাহ্ণ। পরের আয়াত ৭৯:৩০ চলে যায় এরপরের যমীনের কথায়। সেটির আলোচনা আলাদা, এখানে শুধু নামটুকু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Night Belonging to Heaven",
          "bn": "রাত কেন আসমানের"
        },
        "p": [
          {
            "en": "Whose night is it? The tafsirs read the pronoun -ha as the heaven, as-sama', named in 79:27 and built in 79:28. At-Tabari says it outright: He darkened the night of the heaven. Al-Qurtubi and al-Baghawi both say that the verse attaches the night and the forenoon to the heaven. The Muyassar, glossing 79:28 to 79:33 together, keeps the same thread: He raised the heaven above you like a building, darkened its night by the setting of its sun, and brought out its day by its rising.",
            "bn": "রাতটা কার? তাফসীরকারেরা সর্বনাম -হা বুঝেছেন আসমান অর্থে, যার নাম এসেছে ৭৯:২৭ আয়াতে আর যার নির্মাণের কথা ৭৯:২৮ আয়াতে। তাবারী সরাসরি বলেন: তিনি আসমানের রাতকে আঁধার করেছেন। কুরতুবী আর বাগাভী দুজনেই বলেন, আয়াতটি রাত ও পূর্বাহ্ণকে আসমানের সঙ্গে যুক্ত করেছে। মুয়াসসার ৭৯:২৮ থেকে ৭৯:৩৩ আয়াত একসঙ্গে ব্যাখ্যা করে, আর সুতোটা একই রাখে: তিনি আসমানকে তোমাদের উপরে ইমারতের মতো তুলেছেন, সূর্য ডুবিয়ে তার রাতকে আঁধার করেছেন, আর সূর্য উদিত করে তার দিনকে বের করে এনেছেন।"
          },
          {
            "en": "Why should the night belong to the sky? At-Tabari's answer is that night is the setting of the sun, and the sun's setting and rising both happen in the heaven, so the night is attached to the place where it occurs. He compares the Arab phrase nujum al-layl, the stars of the night, which ties the stars to the night because their rising and setting take place in it. Al-Qurtubi gives the same reasoning and the same phrase, adding that the stars belong to the night because they appear by night.",
            "bn": "রাত আসমানের হবে কেন? তাবারীর উত্তর: রাত মানে সূর্যের অস্ত যাওয়া, আর সূর্যের অস্ত যাওয়া ও উদয় হওয়া দুটোই ঘটে আসমানে। তাই যেখানে রাত ঘটে, রাতকে সেখানকার বলেই উল্লেখ করা হয়েছে। তিনি তুলনা টানেন আরবদের একটি কথার সঙ্গে, নুজুমুল লাইল, রাতের তারা। তারার উদয়-অস্ত রাতেই হয়, তাই তারাকে রাতের সঙ্গে জুড়ে বলা হয়। কুরতুবীও একই যুক্তি আর একই কথাটি আনেন, সঙ্গে যোগ করেন যে তারা রাতের, কারণ রাতেই তারা দেখা দেয়।"
          },
          {
            "en": "The forenoon is attached the same way. Al-Qurtubi says the duha is added to the heaven just as the night was, because in the heaven lies the cause of both darkness and light, namely the setting of the sun and its rising. Al-Baghawi gives a slightly different reason in one short clause: both are attached to the heaven because darkness and light alike come down from it. The two agree on the reading and differ only on how they phrase the cause.",
            "bn": "পূর্বাহ্ণকেও আসমানের সঙ্গে জোড়া হয়েছে একইভাবে। কুরতুবী বলেন, রাতকে যেমন আসমানের সঙ্গে যুক্ত করা হয়েছে, দুহাকেও তেমনি। কেননা আঁধার আর আলো, দুটোর কারণই আসমানে: সূর্যের অস্ত যাওয়া আর উদয় হওয়া। বাগাভী ছোট একটি বাক্যে কারণটা একটু অন্যভাবে বলেন: দুটোকেই আসমানের সঙ্গে জোড়া হয়েছে, কারণ আঁধার ও আলো দুটোই আসমান থেকে নামে। পাঠে দুজন একমত, তফাত শুধু কারণটা বলার ভঙ্গিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Shared With Blindness",
          "bn": "অন্ধত্বের সঙ্গে এক ধাতু"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the most on aghtasha itself. It means He made the night dark. It is said ghatisha al-layl, the night grew dark, and aghtashahu Allah, Allah darkened it, just as Arabic has zalima al-layl and azlamahu Allah. He adds that aghtasha can also be said of the night by itself, the night grew dark, while aghtashahu Allah keeps Allah as the doer of the darkening. So the verb in the verse is the form that names Allah as its subject.",
            "bn": "আগতাশা শব্দটি নিয়ে সবচেয়ে বেশি কথা বলেন কুরতুবী। এর অর্থ, তিনি রাতকে অন্ধকার করেছেন। আরবিতে বলা হয় গাতিশাল লাইল, রাত আঁধার হলো, আর আগতাশাহুল্লাহ, আল্লাহ তাকে আঁধার করলেন। ঠিক যেমন বলা হয় জালিমাল লাইল আর আযলামাহুল্লাহ। তিনি আরও বলেন, আগতাশা শব্দটি রাতের নিজের বেলাতেও বলা যায়, রাত নিজেই আঁধার হলো। কিন্তু আগতাশাহুল্লাহ বললে আঁধার করার কাজটা আল্লাহর। আয়াতের ক্রিয়াটি এই দ্বিতীয় রূপের, যেখানে কর্তা আল্লাহ।"
          },
          {
            "en": "The root carries more than night. Al-Qurtubi says al-ghatash and al-ghabash both mean darkness, a pairing al-Baghawi also gives in the same words. A man who is aghtash is blind, or close to it, and a woman ghatsha'. A night can be layla ghatsha', a dark night, and a desert falat ghatsha, an expanse where nobody finds the way. The word, in other words, is not only about the absence of light but about what that absence does to whoever cannot see.",
            "bn": "ধাতুটি শুধু রাতের কথা বলে না। কুরতুবী বলেন, আল-গাতাশ আর আল-গাবাশ দুটোরই অর্থ অন্ধকার। বাগাভীও হুবহু এই জোড়াটি দেন। যে পুরুষ আগতাশ, সে অন্ধ বা প্রায় অন্ধ, আর নারী হলে গাতশা। রাতকে বলা হয় লাইলাতুন গাতশা, আঁধার রাত। আর মরুভূমিকে বলা হয় ফালাতুন গাতশা, এমন প্রান্তর যেখানে কেউ পথ খুঁজে পায় না। শব্দটি তাই শুধু আলো না থাকার কথা বলে না। যে দেখতে পায় না, তার উপর সেই আঁধারের কী প্রভাব, সে কথাও বলে।"
          },
          {
            "en": "To show the word in use, al-Qurtubi quotes two lines by the poet al-A'sha. In the first, a trackless desert is ghatsha at night, and a sound from within it is the poet's only company. In the second, the poet slaughters his she-camel for them late at night while a deep, dark ghatash covers them, and al-Qurtubi explains that the poet means their night, which covered them with its blackness. Both lines use the word for a darkness that closes around people.",
            "bn": "শব্দটির ব্যবহার দেখাতে কুরতুবী কবি আ'শার দুটি পঙক্তি উদ্ধৃত করেন। প্রথমটিতে পথচিহ্নহীন এক মরুভূমি রাতে গাতশা, আর তার ভেতর থেকে আসা একটা শব্দই কবির একমাত্র সঙ্গী। দ্বিতীয়টিতে কবি গভীর রাতে তাদের জন্য নিজের উটনী জবাই করেন, আর তাদের ঢেকে রেখেছে ঘন কালো গাতাশ। কুরতুবী ব্যাখ্যা করেন, কবি এখানে বোঝাচ্ছেন তাদের রাতকে, যা নিজের কালো দিয়ে তাদের ঢেকে দিয়েছিল। দুটি পঙক্তিতেই শব্দটি এমন আঁধারের জন্য, যা মানুষকে চারপাশ থেকে ঘিরে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Gloss, Many Chains",
          "bn": "এক ব্যাখ্যা, বহু সনদ"
        },
        "p": [
          {
            "en": "On the meaning of aghtasha the early authorities speak with one voice, and at-Tabari lines them up. Ibn Abbas, by two separate chains, says: He made its night dark. Mujahid says: He made it dark. Qatada, by two chains, says the same, once with its night and once without. Ad-Dahhak and 'Ikrima both say: He made its night dark. Ibn Zayd gives a single word, the darkness. At-Tabari introduces them with his usual formula: the people of interpretation said what we have said.",
            "bn": "আগতাশার অর্থে প্রথম যুগের ব্যাখ্যাকারেরা এক সুরে কথা বলেন, আর তাবারী তাঁদের সারি বেঁধে হাজির করেন। ইবন আব্বাস (রাঃ) দুটি আলাদা সনদে বলেন: তিনি তার রাতকে আঁধার করেছেন। মুজাহিদ বলেন: আঁধার করেছেন। কাতাদা দুটি সনদে একই কথা বলেন, একবার 'তার রাত' জুড়ে, একবার ছাড়া। দাহহাক আর ইকরিমা দুজনেই বলেন: তার রাতকে আঁধার করেছেন। ইবন যায়দ একটি শব্দেই সারেন: অন্ধকার। তাবারী তাঁদের পরিচয় দেন নিজের চেনা কথায়: আমরা যা বলেছি, ব্যাখ্যাকারেরাও তেমনই বলেছেন।"
          },
          {
            "en": "Ibn Kathir compresses the same picture. He glosses the verse as: He made its night dark, black, pitch black, and its day bright, shining, luminous and clear. Then he reports Ibn Abbas, aghtasha laylaha, He made it dark, and adds that Mujahid, 'Ikrima, Sa'id ibn Jubayr and a large group said the same. As-Sa'di keeps to the same gloss, He made it dark, and al-Baghawi gives the one word azlama, He darkened. On this half of the verse there is no disagreement to report.",
            "bn": "ইবন কাসীর একই ছবিকে সংক্ষেপে আনেন। তাঁর ব্যাখ্যায় আয়াতের অর্থ: তিনি তার রাতকে করেছেন অন্ধকার, কালো, ঘোর কালো, আর তার দিনকে করেছেন উজ্জ্বল, ঝলমলে, আলোকিত ও পরিষ্কার। তারপর তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন, আগতাশা লাইলাহা মানে তিনি তাকে আঁধার করেছেন। সঙ্গে জানান, মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবায়র এবং আরও অনেকে একই কথা বলেছেন। সা'দীও একই অর্থ করেন: তিনি তাকে আঁধার করেছেন। বাগাভী দেন একটি শব্দ, আযলামা, আঁধার করলেন। আয়াতের এই অর্ধেকে কোনো মতভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing Out the Forenoon",
          "bn": "দুহা বের করে আনা"
        },
        "p": [
          {
            "en": "The second half, wa akhraja duhaha, draws a little more variety. At-Tabari's own gloss has three parts: He brought out its light; that is, He made its day appear and showed it; and He lit up its forenoon. His early sources each pick one thread. Mujahid says: He lit it up. Qatada says: He lit up its light. Ad-Dahhak says simply: its day. Ibn Zayd says: the light of the day. Again at-Tabari introduces them as agreeing with him.",
            "bn": "দ্বিতীয় অর্ধেক, ওয়া আখরাজা দুহাহা, নিয়ে ব্যাখ্যায় একটু বেশি বৈচিত্র্য। তাবারীর নিজের ব্যাখ্যার তিনটি অংশ। তিনি তার আলো বের করে এনেছেন। অর্থাৎ তার দিনকে প্রকাশ করেছেন, সামনে এনেছেন। আর তার দুহাকে আলোকিত করেছেন। প্রথম যুগের বর্ণনাকারীরা প্রত্যেকে একটি করে দিক ধরেন। মুজাহিদ বলেন: তাকে আলোকিত করেছেন। কাতাদা বলেন: তার আলোকে উজ্জ্বল করেছেন। দাহহাক শুধু বলেন: তার দিন। ইবন যায়দ বলেন: দিনের আলো। এখানেও তাবারী তাঁদের হাজির করেন নিজের সঙ্গে একমত হিসেবে।"
          },
          {
            "en": "The later commentators gather these into fuller phrases. Ibn Kathir: He lit up its day. Al-Qurtubi: He made its day appear, and its light, and its sun. Al-Baghawi: He made its day and its light appear and showed them. The Muyassar ties it to a cause, saying He brought out its day by the sun's rising. As-Sa'di goes furthest: He made the great light appear in it when He brought the sun. So duha is read as the day, the daylight and the brightness, and al-Qurtubi also names the sun itself.",
            "bn": "পরের যুগের তাফসীরকারেরা এগুলোকে একত্র করে আরও পূর্ণ বাক্যে বলেন। ইবন কাসীর: তিনি তার দিনকে আলোকিত করেছেন। কুরতুবী: তিনি প্রকাশ করেছেন তার দিন, তার আলো আর তার সূর্য। বাগাভী: তিনি তার দিন আর তার আলোকে সামনে এনেছেন, প্রকাশ করেছেন। মুয়াসসার এর সঙ্গে কারণ জুড়ে দেয়: সূর্য উঠিয়ে তিনি তার দিনকে বের করে এনেছেন। সবচেয়ে দূর যান সা'দী: সূর্য আনার সময় তিনি তাতে প্রকাশ করেছেন মহা আলো। দুহা তাই পড়া হয়েছে দিন, দিনের আলো আর উজ্জ্বলতা অর্থে। কুরতুবী এর সঙ্গে স্বয়ং সূর্যের নামও নেন।"
          },
          {
            "en": "These are not rival readings so much as one meaning seen from different sides. No commentator here sets one gloss against another or calls another wrong. The difference is in emphasis: the early narrators speak of light, al-Qurtubi and al-Baghawi of the day made visible, the Muyassar and as-Sa'di of the sun that brings it. Each is reported here as its author gave it, and none is ranked above the rest.",
            "bn": "এগুলো পরস্পরবিরোধী পাঠ নয়, একই অর্থকে ভিন্ন ভিন্ন দিক থেকে দেখা। এখানে কোনো তাফসীরকার এক ব্যাখ্যাকে আরেকটির বিরুদ্ধে দাঁড় করাননি, কাউকে ভুলও বলেননি। তফাত শুধু জোরের জায়গায়। প্রথম যুগের বর্ণনাকারীরা বলেন আলোর কথা। কুরতুবী আর বাগাভী বলেন দৃশ্যমান হয়ে ওঠা দিনের কথা। মুয়াসসার আর সা'দী বলেন সেই সূর্যের কথা, যে দিন নিয়ে আসে। প্রত্যেকের কথা এখানে তাঁর নিজের ভাষ্য হিসেবেই রাখা হলো, কাউকে অন্যদের উপরে স্থান দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkness Over Every Horizon",
          "bn": "সব দিগন্ত জুড়ে আঁধার"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what each act does to the world below. When He darkened the night, he says, the darkness spread over every quarter of the sky, and so the face of the earth went dark. When He brought out the forenoon, He made the great light appear in it as He brought the sun, and people spread out into what serves their religion and their worldly life. Night closes the world; the forenoon opens it again for work and for worship.",
            "bn": "প্রতিটি কাজ নিচের পৃথিবীতে কী ঘটায়, সা'দী তা খুলে দেখান। তিনি বলেন, যখন তিনি রাতকে আঁধার করলেন, আঁধার ছড়িয়ে পড়ল আসমানের সব প্রান্তে, ফলে যমীনের চেহারাও অন্ধকার হয়ে গেল। আর যখন দুহা বের করে আনলেন, সূর্য এনে তাতে প্রকাশ করলেন মহা আলো। তখন মানুষ ছড়িয়ে পড়ল নিজেদের দীন আর দুনিয়ার কাজে। রাত পৃথিবীকে বন্ধ করে দেয়। দুহা তাকে আবার খুলে দেয় কাজের জন্য, ইবাদতের জন্যও।"
          },
          {
            "en": "That is as far as the commentators consulted here go on night and day. They speak of the sun setting and rising in the heaven, of darkness spreading over its quarters, and of light coming down from it. They do not build a theory of the sky out of the verse, and this article does not either. What the verse gives, in their reading, is a sign anyone can watch: the same heaven each evening losing its light and each morning receiving it back, by the act of the One who built it.",
            "bn": "রাত আর দিন নিয়ে যেসব তাফসীর এখানে দেখা হয়েছে, সেগুলোর কথা এ পর্যন্তই। তাঁরা বলেন আসমানে সূর্যের অস্ত ও উদয়ের কথা, তার প্রান্তে প্রান্তে আঁধার ছড়ানোর কথা, আর সেখান থেকে আলো নামার কথা। আয়াত থেকে তাঁরা আকাশ নিয়ে কোনো তত্ত্ব দাঁড় করান না, এ লেখাও করবে না। তাঁদের পাঠে আয়াত দেয় এমন এক নিদর্শন, যা যে কেউ নিজের চোখে দেখতে পারে: একই আসমান প্রতি সন্ধ্যায় আলো হারায়, প্রতি সকালে আবার তা ফিরে পায়। আর এ ঘটে তাঁরই কাজে, যিনি তা নির্মাণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument for the Raising",
          "bn": "পুনরুত্থানের পক্ষে প্রমাণ"
        },
        "p": [
          {
            "en": "Why describe the sky's night and forenoon here at all? The commentators answer from the question in 79:27. The Muyassar paraphrases it as: is your being raised after death harder in your reckoning, O people, or the creation of the heaven? It then runs through the raised ceiling, the darkened night, the day brought out, and the earth with its water, pasture and mountains, and closes with its own bracketed comment: the re-creation of you on the Day of Resurrection is easier for Allah than creating these things, and all of it is easy for Him.",
            "bn": "আকাশের রাত আর দুহার বর্ণনা এখানে কেন? তাফসীরকারেরা উত্তর দেন ৭৯:২৭ আয়াতের প্রশ্ন থেকে। মুয়াসসার প্রশ্নটি এভাবে বলে: হে মানুষ, তোমাদের হিসাবে মৃত্যুর পর তোমাদের আবার ওঠানো বেশি কঠিন, নাকি আসমান সৃষ্টি? এরপর সে একে একে আনে উঁচু ছাদ, আঁধার রাত, বের করে আনা দিন, আর পানি, চারণভূমি ও পাহাড়সহ যমীনের কথা। শেষে বন্ধনীর ভেতরে নিজের মন্তব্য জোড়ে: কিয়ামতের দিন তোমাদের আবার সৃষ্টি করা এসব জিনিস সৃষ্টির চেয়ে আল্লাহর কাছে সহজ, আর সবই তাঁর কাছে সহজ।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement that covers 79:27 to 79:33, heads the passage as a refutation of those who reject the resurrection, and reads 79:27 as meaning that the heaven is harder to create than you. He supports it with two verses. At 40:57: the creation of the heavens and the earth is greater than the creation of mankind. At 36:81: is not He who created the heavens and the earth able to create the like of them? Yes, and He is the Creator, the All-Knowing.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৭৯:২৭ থেকে ৭৯:৩৩ আয়াত একসঙ্গে আলোচনা করে। সেখানে অংশটির শিরোনাম, যারা পুনরুত্থান অস্বীকার করে তাদের খণ্ডন। ৭৯:২৭ আয়াতের অর্থ তিনি করেন এভাবে: তোমাদের চেয়ে আসমান সৃষ্টি বরং বেশি কঠিন। এর সমর্থনে তিনি দুটি আয়াত আনেন। ৪০:৫৭ আয়াতে আছে, আসমান ও যমীনের সৃষ্টি মানুষের সৃষ্টির চেয়ে বড়। আর ৩৬:৮১ আয়াতে, যিনি আসমান ও যমীন সৃষ্টি করেছেন, তিনি কি তাদের মতো আবার সৃষ্টি করতে সক্ষম নন? অবশ্যই, তিনিই মহাস্রষ্টা, সর্বজ্ঞ।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on the passage from 79:25 to 79:34, makes the same link. It recalls the deniers' question in 79:10 and 79:11, whether they will really be brought back once they are decayed bones, and answers that the One who brought the universe into being without pre-existing matter or any instrument plainly has the power to give things existence again after destroying them. Read this way, 79:29 is one strand of the evidence: the night and forenoon of a heaven harder to make than you.",
            "bn": "মাআরিফুল কুরআন ৭৯:২৫ থেকে ৭৯:৩৪ আয়াতের আলোচনায় একই যোগসূত্র টানে। সেখানে মনে করিয়ে দেওয়া হয় ৭৯:১০ ও ৭৯:১১ আয়াতে অস্বীকারকারীদের প্রশ্ন: পচে যাওয়া হাড় হয়ে যাওয়ার পরও কি সত্যিই তাদের ফিরিয়ে আনা হবে? জবাবে বলা হয়, যিনি কোনো পূর্ব উপাদান ও কোনো উপকরণ ছাড়াই মহাবিশ্বকে অস্তিত্বে এনেছেন, ধ্বংসের পর আবার অস্তিত্ব দেওয়ার ক্ষমতা তাঁর অবশ্যই আছে। এভাবে পড়লে ৭৯:২৯ আয়াত সেই প্রমাণেরই একটি সুতো। তোমাদের চেয়ে কঠিন সৃষ্টি এক আসমান, আর তার রাত ও তার দুহা।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Dusk, Each Forenoon",
          "bn": "প্রতিটি সন্ধ্যা, প্রতিটি দুহা"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a hadith to this verse, so none is quoted here. The verse does its work without a narration. It takes the most ordinary events in a human day, the light going and the light returning, and names both as acts of Him who built the sky. The argument in 79:27 then asks the reader to finish the thought: if this is done every day without effort, raising the dead is no harder for Him.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানেও কোনো হাদিস উদ্ধৃত হলো না। হাদিস ছাড়াই আয়াত নিজের কাজ করে যায়। মানুষের দিনের সবচেয়ে সাধারণ দুটি ঘটনা, আলো চলে যাওয়া আর আলো ফিরে আসা, দুটোকেই আয়াত বলে আসমানের নির্মাতার কাজ। তারপর ৭৯:২৭ আয়াতের যুক্তি কথাটা শেষ করার ভার দেয় পাঠকের হাতে: প্রতিদিন এ কাজ যদি অনায়াসে হয়, মৃতকে ওঠানো তাঁর কাছে কঠিন কিছু নয়।"
          },
          {
            "en": "The practical lesson follows from as-Sa'di's line. Night is a covering that the believer did not make, and the forenoon is a light he did not light. Each evening is a moment to recognise whose darkness it is; each forenoon is a moment to go out, as as-Sa'di put it, to what serves religion and worldly life. Someone who watches the sky this way is not merely noting the time. He is reading the same sign the verse set before those who doubted the raising.",
            "bn": "ব্যবহারিক শিক্ষাটা আসে সা'দীর কথা থেকে। রাত এমন এক আবরণ, যা মুমিন নিজে বানায়নি। দুহা এমন আলো, যা সে নিজে জ্বালায়নি। প্রতিটি সন্ধ্যা চিনে নেওয়ার সময়: এই আঁধার কার। প্রতিটি দুহা বেরিয়ে পড়ার সময়, সা'দীর ভাষায় দীন ও দুনিয়ার কল্যাণের কাজে। যে এভাবে আকাশের দিকে তাকায়, সে শুধু সময় দেখে না। পুনরুত্থান নিয়ে যারা সন্দেহ করত, তাদের সামনে আয়াত যে নিদর্শন রেখেছিল, সে সেটাই পড়ে।"
          }
        ]
      }
    ]
  },
  "79:30": {
    "sections": [
      {
        "h": {
          "en": "The Gaze Comes Down to Earth",
          "bn": "আকাশ থেকে চোখ জমিনে"
        },
        "p": [
          {
            "en": "Wa-l-arda ba'da dhalika dahaha: and the earth, after that, He spread it. The verse is four Arabic words. It names the earth first, sets a time, and only then gives the act, one verb with a pronoun that points back to the earth. The three verses before it looked up: the heaven built, its ceiling raised, its night darkened and its forenoon brought out. Here the passage comes down to the ground, and for the next two verses it stays there, with water, pasture and mountains.",
            "bn": "ওয়াল আরদা বা'দা যালিকা দাহাহা: আর জমিন, তারপর তিনি তা বিছিয়ে দিয়েছেন। আয়াতটিতে চারটি আরবি শব্দ। প্রথমে আসে জমিনের নাম, তারপর সময়ের কথা, সবশেষে কাজটা। কাজ বোঝাতে একটি ক্রিয়া, আর তার সঙ্গের সর্বনাম ফিরে যায় জমিনের দিকেই। আগের তিনটি আয়াতের চোখ ছিল উপরে: আকাশ নির্মাণ, তার ছাদ উঁচু করা, তার রাত আঁধার করা, তার সকাল বের করে আনা। এবার কথা নেমে আসে মাটিতে। পরের দুই আয়াতও সেখানেই থাকে, পানি, চারণভূমি আর পাহাড় নিয়ে।"
          },
          {
            "en": "Some of what surrounds this verse is told in other reflections. 79:29 follows the passage as an answer to those who denied the raising, 79:33 asks whom the water and pasture were for, and 41:12 sets out how the creation of earth and heaven is ordered. This reflection keeps to two small words. The first is ba'd, after, which the early authorities did not all read the same way. The second is daha, and what was done to the earth when it was spread.",
            "bn": "এ আয়াতের আশপাশের কিছু কথা অন্য লেখায় বলা আছে। পুনরুত্থান যারা অস্বীকার করত, এ অংশ কীভাবে তাদের জবাব, তা আছে ৭৯:২৯-এর লেখায়। পানি আর চারণভূমি কাদের জন্য, সে কথা ৭৯:৩৩-এর লেখায়। জমিন ও আকাশ সৃষ্টির ক্রম আলোচিত হয়েছে ৪১:১২-এর লেখায়। এ লেখা থাকবে দুটি ছোট শব্দ নিয়ে। প্রথমটি বা'দ, মানে পরে। প্রথম যুগের আলিমরা সবাই একে এক অর্থে পড়েননি। দ্বিতীয়টি দাহা। বিছানোর সময় জমিনের সঙ্গে আসলে কী করা হলো, প্রশ্ন সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb for Laying Things Open",
          "bn": "মেলে ধরার এক ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari defines the verb in a single line: in the speech of the Arabs, dahw is only bast, spreading out, and madd, extending. He records two dialect forms of it: daha, yadhu, dahwan, and dahaytu, adha, dahyan. Al-Qurtubi notes the same pair and sets it beside other verbs that are said in two ways, such as tagha with yatgha or yatghu, and maha with yamhu or yamha. Al-Baghawi is the shortest of all: He spread it, and dahw is spreading.",
            "bn": "তাবারী এক লাইনেই ক্রিয়াটির সংজ্ঞা দেন: আরবদের ভাষায় দাহউ মানে কেবল বাস্ত, বিছানো, আর মাদ্দ, টেনে প্রসারিত করা। এর দুটি রূপ তিনি উল্লেখ করেন, দুই উপভাষার: দাহা, ইয়াদহূ, দাহওয়ান; আর দাহাইতু, আদহা, দাহইয়ান। কুরতুবীও এই জোড়ার কথা বলেন। পাশে রাখেন আরও কিছু ক্রিয়া, যেগুলো দুইভাবে বলা চলে, যেমন তাগা থেকে ইয়াতগা বা ইয়াতগূ, আর মাহা থেকে ইয়ামহূ বা ইয়ামহা। সবচেয়ে সংক্ষেপে বলেন বাগাভী: তিনি তা বিছিয়েছেন, আর দাহউ মানেই বিছানো।"
          },
          {
            "en": "At-Tabari and al-Qurtubi also call the poet Umayya ibn Abi as-Salt as a witness, each with a different line. In the line al-Qurtubi quotes, He scattered the creatures over the earth when He spread it, and they are its dwellers until at-tanadi, the calling out. They bring it as evidence for the verb. This reflection's own observation is about what stands beside the verb: the spreading comes with those who were to live on what was spread, which is where 79:33 takes this passage too.",
            "bn": "তাবারী ও কুরতুবী কবি উমাইয়া ইবন আবিস সালতকেও সাক্ষী মানেন, তবে দুজনের আনা চরণ আলাদা। কুরতুবীর উদ্ধৃত চরণের কথাটা এ রকম: জমিন বিছানোর সময় তিনি তাতে সৃষ্টিকে ছড়িয়ে দিলেন, তারাই এর বাসিন্দা আত-তানাদী পর্যন্ত, মানে সেই ডাকাডাকি পর্যন্ত। চরণটি আনা হয়েছে ক্রিয়ার অর্থের প্রমাণ হিসেবে। ক্রিয়াটির পাশে কী আছে, সেদিকে তাকানোটা এ লেখার নিজের পর্যবেক্ষণ। বিছানোর সঙ্গে এসেছে তাদের কথা, যারা সেই বিছানো জমিনে থাকবে। ৭৯:৩৩-ও এ অংশকে সেদিকেই নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Heaven Was Made",
          "bn": "আকাশ গড়া হওয়ার পরে"
        },
        "p": [
          {
            "en": "On the words ba'da dhalika, after that, at-Tabari says plainly that the interpreters differed. The first group took them as they sound: the earth was spread after the heaven was created. He gives this from Ibn 'Abbas (RA), in an account already told in the reflections on 2:29 and 41:12. The earth was created first but not yet spread, then the heavens were made seven, then the earth was spread. Al-Baghawi repeats it, and as-Sa'di and the Muyassar gloss the words as after the creation of the heaven.",
            "bn": "বা'দা যালিকা, মানে তারপর, এ কথাটির অর্থ নিয়ে তাফসীরকারেরা যে একমত হননি, তাবারী তা সোজাসুজি বলেন। প্রথম দলটি শব্দ দুটি যেমন শোনায় তেমনই নিয়েছে: আকাশ সৃষ্টির পরে জমিন বিছানো হয়েছে। ইবন আব্বাস (রাঃ) থেকে তিনি এ মত আনেন। বর্ণনাটি ২:২৯ আর ৪১:১২-এর লেখায় আগেই বলা হয়েছে। জমিন আগে সৃষ্টি হয়েছে, তবে তখনো বিছানো হয়নি। তারপর সাতটি আকাশ গড়া হলো, তারপর জমিন বিছানো হলো। বাগাভীও এটি উল্লেখ করেন। সা'দী আর মুয়াসসার শব্দ দুটির অর্থ লেখেন, আকাশ সৃষ্টির পরে।"
          },
          {
            "en": "A second report from Ibn 'Abbas (RA), by a different chain, adds a reason for the waiting. The provisions of the earth and its plants, it says, could not be sound except with night and day, so they were set out once the heavens were finished. Then it turns to the listener: have you not heard Him say, He brought out from it its water and its pasture? The link to the verse before is this reflection's own, not the report's: 79:29 speaks of the night and the forenoon, and then this verse turns to the earth.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে অন্য সূত্রে আসা দ্বিতীয় বর্ণনায় এই অপেক্ষার কারণও মেলে। জমিনের জীবিকা আর গাছপালা রাত ও দিন ছাড়া ঠিকমতো হতে পারত না। তাই আকাশের কাজ শেষ হওয়ার পরেই সেগুলোর ব্যবস্থা হলো। তারপর শ্রোতাকে প্রশ্ন করা হয়: আপনি কি শোনেননি, তিনি বলেছেন, তিনি তা থেকে বের করেছেন তার পানি ও চারণভূমি? আগের আয়াতের সঙ্গে যোগটা এ লেখার নিজের, বর্ণনার নয়: ৭৯:২৯-এ আছে রাত আর সকালের কথা, তারপর এ আয়াত ফেরে জমিনের দিকে।"
          },
          {
            "en": "Set side by side, and the comparison is this reflection's own, the two reports do not match in every detail. In the first the earth is created with its provisions, bi-aqwatiha, before the heaven; in the second the provisions are made after it. At-Tabari sets both under the same view and does not remark on the difference. In his own summary Allah created the earth and measured its provisions in it, and brought out its water and pasture when He spread it. What the reports share is the order: the spreading came later.",
            "bn": "পাশাপাশি রাখলে, আর এ তুলনা এ লেখার নিজের, দুটি বর্ণনা সব খুঁটিনাটিতে মেলে না। প্রথমটিতে আকাশের আগেই জমিন সৃষ্টি হয়েছে তার জীবিকাসহ, বিআকওয়াতিহা। দ্বিতীয়টিতে জীবিকার ব্যবস্থা হয়েছে আকাশের পরে। তাবারী দুটিকেই এক মতের নিচে রাখেন, অমিলটা নিয়ে কিছু বলেন না। তাঁর নিজের সারকথায় আল্লাহ জমিন সৃষ্টি করে তাতে জীবিকা মেপে দিয়েছেন, আর বিছানোর সময় বের করে এনেছেন তার পানি ও চারণভূমি। দুটি বর্ণনার মিল ক্রমে: বিছানো হয়েছে পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "And With That, He Spread It",
          "bn": "'তারপর' মানে 'সেই সঙ্গে'"
        },
        "p": [
          {
            "en": "Others read ba'da here as ma'a, with: and the earth, with that, He spread it. At-Tabari gives this from Mujahid and from as-Suddi, with the reasoning of those who held it. In 2:29 Allah says that He created for you all that is on the earth, and then turned to the heaven and made it seven heavens. If everything on the earth was there before that, they said, the earth had been both created and spread by then, and this verse can only mean: along with that.",
            "bn": "অন্যেরা এখানে বা'দা পড়েছেন মাআ অর্থে, মানে সঙ্গে: আর জমিন, সেই সঙ্গে তিনি তা বিছিয়েছেন। তাবারী এ মত আনেন মুজাহিদ ও সুদ্দী থেকে। এ মতের লোকদের যুক্তিটাও তিনি খুলে বলেন। ২:২৯ আয়াতে আল্লাহ বলছেন, জমিনে যা কিছু আছে সব তিনি তোমাদের জন্য সৃষ্টি করেছেন, তারপর আকাশের দিকে মনোনিবেশ করে তাকে সাতটি আকাশ করেছেন। তাঁদের কথা হলো, জমিনের সবকিছু যদি তার আগেই থেকে থাকে, তবে জমিন তখনই সৃষ্টি আর বিছানো দুই-ই হয়ে গেছে। তাই এ আয়াতের অর্থ একটাই হতে পারে: সেই সঙ্গে তিনি তা বিছিয়েছেন।"
          },
          {
            "en": "They had usage on their side too. In 68:13 a man's faults are being listed, and then comes ba'da dhalika zanim, which they read as with all that. The Arabs, they added, say to a man: you are a fool, and after this you are of mean stock, meaning along with this. Al-Qurtubi relays the same verse and a similar saying from some of the people of knowledge, with a line of poetry in which ba'da dhaka is taken as with that. Al-Baghawi mentions the view under the words it is said, with 68:13 alone.",
            "bn": "ভাষার ব্যবহারও তাঁদের পক্ষে ছিল। ৬৮:১৩ আয়াতে একজনের দোষ গোনা হচ্ছে, তারপর আসে বা'দা যালিকা যানীম। তাঁরা একে পড়েন, এত কিছুর সঙ্গে। আরবরা কাউকে বলে, তুমি বোকা, আর এর পরে তুমি নীচ বংশের। এখানেও 'এর পরে' মানে এর সঙ্গে। কুরতুবী কয়েকজন আলিমের বরাতে একই আয়াত আর প্রায় একই কথা আনেন। সঙ্গে দেন কবিতার একটি চরণ, যেখানে বা'দা যাকা-র অর্থ ধরা হয়েছে সেই সঙ্গে। বাগাভী মতটি উল্লেখ করেন 'বলা হয়' কথাটির নিচে, দলিল শুধু ৬৮:১৩।"
          }
        ]
      },
      {
        "h": {
          "en": "When After Can Mean Before",
          "bn": "'পরে' যখন 'আগে' বোঝায়"
        },
        "p": [
          {
            "en": "A third reading goes further and takes ba'd as qabl, before. Al-Qurtubi reports it under the words it is said, with 21:105 as its proof: We wrote in the Zabur min ba'di dh-dhikr, after the Reminder, which on this view means before the Furqan. At-Tabari has the same verse, in the sense of before the Reminder, among the arguments of those who differed from the first group. What the Zabur and the Reminder are is a question of its own, and the reflection on 21:105 takes it up.",
            "bn": "তৃতীয় মত আরও এক ধাপ এগিয়ে বা'দ শব্দকে ধরে কাবল অর্থে, মানে আগে। কুরতুবী 'বলা হয়' বলে এটি উল্লেখ করেন, দলিল ২১:১০৫: আমি যাবূরে লিখেছি মিন বা'দিয যিকর, যিকরের পরে। এ মতে তার অর্থ ফুরকানের আগে। প্রথম দলের সঙ্গে যাঁরা একমত হননি, তাঁদের যুক্তির মধ্যে তাবারীও আয়াতটি আনেন, যিকরের আগে অর্থে। যাবূর আর যিকর বলতে কী বোঝায়, সে আলাদা প্রশ্ন। ২১:১০৫-এর লেখায় তার আলোচনা আছে।"
          },
          {
            "en": "Both then quote a poet of Hudhayl, whom al-Qurtubi names as Abu Khirash. He praised his God after 'Urwa, when Khirash escaped, since some evils are lighter than others. The argument rests on who came first: they claimed, both commentators write, that Khirash escaped before 'Urwa, so the poet's after would really be a before. That verb, za'amu, they claimed, is worth hearing. To this reflection it sounds like distance: neither man vouches for the story in his own voice, and both pass on the evidence as its owners gave it.",
            "bn": "এরপর দুজনেই হুযাইল গোত্রের এক কবির চরণ আনেন। কুরতুবী তাঁর নাম বলেন আবূ খিরাশ। কবি বলছেন, উরওয়ার পরে তিনি তাঁর ইলাহের প্রশংসা করেছেন, যখন খিরাশ রক্ষা পেল, কারণ কোনো কোনো অনিষ্ট অন্য অনিষ্টের চেয়ে হালকা। পুরো যুক্তিটা দাঁড়িয়ে আছে কে আগে, তার উপর। দুই তাফসীরকারই লেখেন, তারা দাবি করেছে খিরাশ রক্ষা পেয়েছিল উরওয়ার আগে। তাহলে কবির 'পরে' আসলে 'আগে'। যাআমূ, তারা দাবি করেছে, শব্দটা খেয়াল করার মতো। এ লেখার কাছে এতে একটু দূরত্বের সুর লাগে: কাহিনির সত্যতার দায় দুজনের কেউ নিজের মুখে নেন না, প্রমাণটা যাদের, তাদের মতো করেই পৌঁছে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Decides on Ba'd",
          "bn": "তাবারী যেভাবে বেছে নিলেন"
        },
        "p": [
          {
            "en": "At-Tabari then chooses. The saying of Ibn 'Abbas (RA), he writes, is closer to what the apparent sense of the revelation points to, because Allah said ba'da dhalika, and the known meaning of ba'd is the opposite of qabl. He does not say that the other usages are impossible. He says which meaning the word is known by. Someone who hears after, and understands after, has heard the verse as he reads it.",
            "bn": "এবার তাবারী বেছে নেন। তিনি লেখেন, ইবন আব্বাস (রাঃ)-এর কথাটিই ওহীর প্রকাশ্য অর্থের বেশি কাছাকাছি। কারণ আল্লাহ বলেছেন বা'দা যালিকা, আর বা'দ শব্দের জানা অর্থ কাবল-এর উল্টো। অন্য ব্যবহারগুলো অসম্ভব, এমন কথা তিনি বলেন না। শব্দটা কোন অর্থে পরিচিত, তিনি সেটুকুই বলেন। যে 'পরে' শুনে 'পরে'ই বোঝে, সে আয়াতটা তাবারীর মতো করেই শুনেছে।"
          },
          {
            "en": "But the second group had raised a difficulty, and he answers it. If after keeps its meaning, must the earth have been created after the heavens? No, he replies. Nothing in Allah's spreading the earth after making the seven heavens, darkening the night and bringing out the forenoon requires that the earth was created after them, because dahw is only spreading. Creating is one act and spreading is another, and the verse names the second. Put in this reflection's words, the puzzle on his account comes from hearing created where the text says spread.",
            "bn": "তবে দ্বিতীয় দল একটা জটিলতা তুলেছিল, তাবারী তার জবাব দেন। 'পরে' যদি নিজের অর্থেই থাকে, তবে কি জমিন আকাশের পরে সৃষ্টি হয়েছে বলতে হবে? তাঁর উত্তর, না। সাতটি আকাশ সুবিন্যস্ত করা, রাত আঁধার করা আর সকাল বের করে আনার পরে আল্লাহ জমিন বিছিয়েছেন। তাতে এ কথা জরুরি হয় না যে জমিনের সৃষ্টিও আকাশের পরে। কারণ দাহউ মানে কেবল বিছানো। সৃষ্টি করা এক কাজ, বিছানো আরেক কাজ, আয়াত বলেছে দ্বিতীয়টির কথা। এ লেখার ভাষায় বললে, তাঁর কথা ধরলে যেখানে লেখা 'বিছিয়েছেন', সেখানে 'সৃষ্টি করেছেন' শুনলেই ধাঁধা তৈরি হয়।"
          },
          {
            "en": "In his reading, as this reflection sees it, the two words protect each other. Ba'd can stay after because daha stays spread. Ibn Kathir holds that the earth was created before the heaven and spread after it, and notes that Ibn Jarir, who is at-Tabari, chose this. Al-Qurtubi says the wording points to an earth after the heaven, and sends the reader back to his full discussion at 2:29. Al-Baghawi glosses the words as after the creation of the heaven, then gives with that under the words it is said, and does not argue for either. No position is added here.",
            "bn": "এ লেখার চোখে, তাঁর পাঠে শব্দ দুটি একে অন্যকে আগলে রাখে। দাহা 'বিছানো' অর্থে থাকে বলেই বা'দ 'পরে' অর্থে থাকতে পারে। ইবন কাসীরের মতেও জমিন সৃষ্টি হয়েছে আকাশের আগে, বিছানো হয়েছে পরে। তিনি জানান, ইবন জারীর, মানে তাবারী, এ মতই বেছে নিয়েছেন। কুরতুবী বলেন, আয়াতের কথা ইঙ্গিত করে জমিন আকাশের পরে, আর পুরো আলোচনার জন্য পাঠককে ফেরত পাঠান ২:২৯-এ। বাগাভী শব্দ দুটির অর্থ লেখেন আকাশ সৃষ্টির পরে, তারপর 'বলা হয়' বলে আনেন সেই সঙ্গে অর্থটি। কোনোটার পক্ষে যুক্তি দেন না। এখানে নতুন কোনো মত যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ploughed, Readied, Filled With Good",
          "bn": "চষা, প্রস্তুত করা, ভরে দেওয়া"
        },
        "p": [
          {
            "en": "What did the spreading consist of? Qatada, as-Suddi and Sufyan, in at-Tabari, stay with a single word: He spread it. Ibn Zayd hears something more physical: He ploughed it and split it. He recites the next verse, on water and pasture, and then the passage at 80:26, where the earth is split and brings forth crops, as far as fruit and fodder, and says that when He split it, He made this grow from it. Last he recites 86:12, the earth that splits.",
            "bn": "এই বিছানোর ভেতরে কী কী ছিল? তাবারীর বর্ণনায় কাতাদা, সুদ্দী ও সুফিয়ান এক কথাতেই থামেন: তিনি তা বিছিয়েছেন। ইবন যায়দ শোনেন আরও হাতে-কলমে কিছু: তিনি তা চষেছেন, চিরেছেন। তিনি পরের আয়াতটি পড়েন, পানি আর চারণভূমির কথা। তারপর পড়েন ৮০:২৬ থেকে, যেখানে জমিন চিরে ফসল ফলানো হয়, ফল আর পশুখাদ্যের কথা পর্যন্ত। বলেন, জমিন চিরে তিনি এসবই তা থেকে ফলিয়েছেন। সবশেষে পড়েন ৮৬:১২, বিদীর্ণ হয় যে জমিন।"
          },
          {
            "en": "Al-Qurtubi relays Ibn Zayd's view and adds two more under the words it is said. The first is sawwaha, He proportioned it, the verb 79:28 uses of the heaven. The second is mahhadaha li-l-aqwat, He made it ready for provisions, after which he remarks that the meaning is close. As-Sa'di explains the verb by its result: He placed in the earth its benefits. The Muyassar joins the two sides: He spread it, placed its benefits in it, and made springs of water burst out in it.",
            "bn": "কুরতুবী ইবন যায়দের মতটি আনেন, সঙ্গে 'বলা হয়' বলে যোগ করেন আরও দুটি। এক, সাওওয়াহা, তিনি তা সুবিন্যস্ত করেছেন। ৭৯:২৮ আয়াতে আকাশের বেলায় এ ক্রিয়াই এসেছে। দুই, মাহহাদাহা লিল-আকওয়াত, তিনি তা জীবিকার জন্য প্রস্তুত করেছেন। এর পরেই তাঁর মন্তব্য, অর্থগুলো কাছাকাছি। সা'দী ক্রিয়াটি বোঝান তার ফল দিয়ে: জমিনের ভেতরে তিনি তার উপকারী জিনিসগুলো রেখে দিয়েছেন। মুয়াসসার দুই দিক মিলিয়ে নেয়: তিনি তা বিছিয়েছেন, তাতে তার উপকার রেখেছেন, আর পানির ঝরনা বইয়ে দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir lets the next verse do the explaining: He brought out from it its water and its pasture, 79:31, is for him the commentary on daha. Spreading the earth, he says, means that Allah brought what was in it from potential into act. He cites Ibn Abi Hatim for a report from Ibn 'Abbas (RA), through Sa'id ibn Jubayr, that lists what the spreading included: water and pasture brought out, rivers opened, and mountains, sands, paths and hills set in it. One short verb, on this account, covers a whole landscape.",
            "bn": "ইবন কাসীর ব্যাখ্যার ভার ছেড়ে দেন পরের আয়াতের উপর। তাঁর কাছে দাহা-র তাফসীর হলো ৭৯:৩১, তিনি তা থেকে বের করেছেন তার পানি ও চারণভূমি। তিনি বলেন, জমিন বিছানোর মানে, তার ভেতরে যা সম্ভাবনা হয়ে ছিল আল্লাহ তা বাস্তবে এনে দিয়েছেন। ইবন আবী হাতিমের বরাতে, সাঈদ ইবন জুবাইরের সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর একটি কথাও আনেন। বিছানোর মধ্যে কী কী ছিল, তার তালিকা সেখানে আছে: পানি ও চারণভূমি বের করা, নদী চিরে দেওয়া, আর পাহাড়, বালি, পথ ও টিলা বসানো। এ বর্ণনায় ছোট একটি ক্রিয়ার ভেতরে গোটা এক ভূদৃশ্য ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The House, and Reports Unquoted",
          "bn": "কাবাঘরের কথা, উদ্ধৃতি ছাড়া"
        },
        "p": [
          {
            "en": "At-Tabari also carries, from Ibn 'Abbas and 'Abdullah ibn 'Amr (RA), reports that the House was made long before the earth, and the earth was spread from it. The figure is two thousand years in his versions and a thousand in al-Qurtubi's. These are words of Companions, not raised to the Prophet ﷺ, and nothing here rests on them. The commentaries read for this verse attach no hadith of the Prophet ﷺ to it and give no occasion for its revelation. They speak of a verb and of provisions, and this reflection stays with that.",
            "bn": "তাবারী ইবন আব্বাস ও আবদুল্লাহ ইবন আমর (রাঃ) থেকে এমন বর্ণনাও আনেন যে, কাবাঘর জমিনের বহু আগে তৈরি হয়েছিল, আর সেখান থেকেই জমিন বিছানো হয়েছে। তাঁর বর্ণনাগুলোতে সময়টা দুই হাজার বছর, কুরতুবীর বর্ণনায় এক হাজার। এসব সাহাবীর কথা, নবী ﷺ পর্যন্ত পৌঁছানো নয়। এ লেখার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, সেগুলো এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। সেগুলোর আলোচনা ক্রিয়াটির অর্থ আর জীবিকা নিয়ে, এ লেখাও সেখানেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Readied Before I Came",
          "bn": "আমি আসার আগেই তৈরি জমিন"
        },
        "p": [
          {
            "en": "The passage speaks to people who were asked, at 79:27, whether they were harder to create or the heaven. The Muyassar words the question this way: is your being raised after death harder in your reckoning, or the creation of the heaven? The spread earth is part of the answer, and the answer is aimed at a denial of the raising. The verse describes what the text describes, and it licenses nothing against any living person or community.",
            "bn": "এ আয়াতগুলো তাদের উদ্দেশে, যাদের ৭৯:২৭ আয়াতে প্রশ্ন করা হয়েছিল, তোমাদের সৃষ্টি কঠিন, না আকাশের? মুয়াসসার প্রশ্নটা বলে এভাবে: মৃত্যুর পর তোমাদের আবার উঠানো কি তোমাদের হিসাবে বেশি কঠিন, নাকি আকাশ সৃষ্টি? বিছানো জমিন সেই জবাবেরই অংশ, আর জবাবটা পুনরুত্থান অস্বীকারের। আয়াত যা বর্ণনা করে, সেটুকুই বর্ণনা করে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই।"
          },
          {
            "en": "For whoever reads it now, the ground itself becomes the reminder. Nobody who walks on it laid it open, placed its benefits in it or made its water burst forth. Carrying as-Sa'di's gloss further, a step that is this reflection's own, a well or a field is a deposit we found, not a thing we began. The fitting answer is thanks, and care for what was readied for others as well. The passage, as read here, leaves the last step to the listener: He who brought out what the earth held can bring back those who are laid in it.",
            "bn": "আজ যে আয়াতটি পড়ে, তার কাছে পায়ের নিচের মাটিই মনে করিয়ে দেওয়ার জন্য যথেষ্ট। এর উপর যারা হাঁটে তাদের কেউ একে মেলে দেয়নি, এর ভেতরে উপকার রাখেনি, পানিও বইয়ে দেয়নি। সা'দীর ব্যাখ্যা আরেকটু এগিয়ে নিলে, আর এ ধাপটা এ লেখার নিজের, একটা কুয়া বা একটা খেত আমাদের পাওয়া আমানত, আমাদের হাতে শুরু হওয়া কিছু নয়। এর মানানসই জবাব শুকরিয়া। আর যা অন্যদের জন্যও তৈরি রাখা হয়েছে, তার যত্ন নেওয়া। এ লেখার পাঠে শেষ ধাপটা আয়াতগুলো শ্রোতার হাতে ছেড়ে দেয়: জমিনের ভেতরে যা ছিল যিনি তা বের করে এনেছেন, তিনি তাতে শুয়ে থাকা মানুষদেরও ফিরিয়ে আনতে পারেন।"
          }
        ]
      }
    ]
  },
  "79:32": {
    "sections": [
      {
        "h": {
          "en": "Two Words Among His Works",
          "bn": "কাজের তালিকায় দুটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-l-jibala arsaha: and the mountains, He set them firm. In Arabic the verse is two words, the shortest in the passage that runs from 79:27 to 79:33. That passage opens with a question put to those who denied the raising, a-antum ashaddu khalqan ami as-sama', are you harder to create, or the heaven? It then lists what Allah did. He built the sky, raised its ceiling, darkened its night, brought out its forenoon, spread the earth, and brought out of it its water and its pasture. This verse adds the last item before the purpose is stated.",
            "bn": "ওয়াল জিবালা আরসাহা: আর পাহাড়গুলো, তিনি সেগুলো দৃঢ় করে গেড়ে দিয়েছেন। আরবিতে আয়াতটি মাত্র দুই শব্দের, ৭৯:২৭ থেকে ৭৯:৩৩ পর্যন্ত অংশে সবচেয়ে ছোট। অংশটি শুরু হয় পুনরুত্থান অস্বীকারকারীদের প্রতি একটি প্রশ্ন দিয়ে: আ-আনতুম আশাদ্দু খালকান আমিস সামা, তোমাদের সৃষ্টি কি বেশি কঠিন, নাকি আকাশের? তারপর আসে আল্লাহর কাজের তালিকা। তিনি আকাশ নির্মাণ করেছেন, তার ছাদ উঁচু করেছেন, তার রাত আঁধার করেছেন, সকাল বের করে এনেছেন। জমিন বিছিয়েছেন, তার ভেতর থেকে পানি আর চারণভূমি বের করেছেন। উদ্দেশ্যের কথা আসার আগে তালিকার শেষ কাজটি যোগ হয় এ আয়াতে।"
          },
          {
            "en": "The next verse, 79:33, says what the whole list was for, and its entry already covers that ground: the provision, the livestock, and as-Sa'di's argument that the Maker of all this must raise the dead and repay them. The entry on 79:29 sets out how the commentators read the passage as an answer to the deniers. This article keeps to what belongs to these two words: how they are read, what the commentators supply in them, what they say the verb means, and the reports some of them place at this verse.",
            "bn": "পরের আয়াত ৭৯:৩৩ বলে দেয় পুরো তালিকাটা কিসের জন্য, আর সে আয়াতের লেখায় এসব কথা আগেই এসেছে: ভোগের সামগ্রী, গৃহপালিত পশু, আর সা'দীর সেই যুক্তি যে এত কিছু যিনি বানিয়েছেন তিনি মৃতদের আবার উঠাবেন ও প্রতিদান দেবেন। তাফসীরকারেরা কীভাবে পুরো অংশটিকে অস্বীকারকারীদের জবাব হিসেবে পড়েন, তা আছে ৭৯:২৯-এর লেখায়। এখানে আলোচনা থাকবে কেবল এই দুই শব্দ নিয়ে। শব্দ দুটি কীভাবে পড়া হয়, তাফসীরকারেরা এর ভেতরে কী উহ্য ধরেন, ক্রিয়াটির অর্থ কী বলেন, আর কেউ কেউ এ আয়াতে কোন বর্ণনাগুলো এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains Named Before the Verb",
          "bn": "ক্রিয়ার আগে পাহাড়ের নাম"
        },
        "p": [
          {
            "en": "Most readers recite wa-l-jibala, with the noun in the accusative. Al-Qurtubi calls this the reading of the generality, qira'at al-'amma, and explains the case ending by a verb left unstated before the noun: wa arsa al-jibala arsaha, and He set the mountains firm, He set them firm. The stated verb then repeats the act with a pronoun. On this account the mountains are the object of a verb from the first word, and the doer is Allah, as He is the doer of every act in the list before it.",
            "bn": "বেশিরভাগ কারী পড়েন ওয়াল জিবালা, বিশেষ্যটি কর্মকারকে। কুরতুবী একে বলেন সাধারণের কিরাআত, কিরাআতুল আম্মা। এই কারকের ব্যাখ্যা তিনি দেন বিশেষ্যের আগে উহ্য একটি ক্রিয়া ধরে: ওয়া আরসাল জিবালা আরসাহা, আর তিনি পাহাড়গুলো গেড়ে দিয়েছেন, সেগুলো গেড়ে দিয়েছেন। পরে উচ্চারিত ক্রিয়াটি একটি সর্বনাম জুড়ে একই কাজের কথা আবার বলে। এ ব্যাখ্যায় প্রথম শব্দ থেকেই পাহাড় হলো কাজের লক্ষ্য, আর কর্তা আল্লাহ। আগের তালিকার প্রতিটি কাজের কর্তাও তিনিই।"
          },
          {
            "en": "Al-Qurtubi then names four who read wa-l-jibalu, in the nominative: al-Hasan, 'Amr ibn Maymun, 'Amr ibn 'Ubayd and Nasr ibn 'Asim. He gives the grammatical reason in two words, 'ala al-ibtida', as the subject of a nominal sentence, so that it runs: and the mountains, He set them firm. He does not say the meaning changes, and in both readings the mountains are what is set firm and Allah sets them. The variation lies in the case ending, and al-Qurtubi reports it without preferring either.",
            "bn": "এরপর কুরতুবী চারজনের নাম দেন, যারা পড়েছেন ওয়াল জিবালু, কর্তৃকারকে: হাসান, আমর ইবন মাইমূন, আমর ইবন উবাইদ আর নাসর ইবন আসিম। ব্যাকরণগত কারণটা তিনি বলেন দুই শব্দে, আলাল ইবতিদা, অর্থাৎ নামবাচক বাক্যের উদ্দেশ্য হিসেবে। তখন দাঁড়ায়: আর পাহাড়গুলো, তিনি সেগুলো গেড়ে দিয়েছেন। অর্থ বদলায় এমন কথা তিনি বলেন না। দুই কিরাআতেই পাহাড়কে দৃঢ় করা হয়েছে, আর দৃঢ় করেছেন আল্লাহ। পার্থক্য কেবল শব্দের শেষ স্বরে, আর কুরতুবী কোনোটিকে প্রাধান্য না দিয়েই দুটি উল্লেখ করেন।"
          },
          {
            "en": "The verse has a twin two verses earlier. In 79:30, wa-l-arda ba'da dhalika dahaha, the earth is named first and the verb follows with a pronoun pointing back to it, just as the mountains are named first here. Between the two stands 79:31, which opens with a verb and no and. Al-Qurtubi raises that missing conjunction under this verse and answers it, reading akhraja as a circumstantial clause with an implied qad, as in 4:90. The question belongs to 79:31 and is only noted here.",
            "bn": "দুই আয়াত আগে এ আয়াতের একটি জোড়া আছে। ৭৯:৩০-এ, ওয়াল আরদা বা'দা যালিকা দাহাহা, আগে জমিনের নাম এসেছে, পরে ক্রিয়া, আর ক্রিয়ার সঙ্গের সর্বনাম ফিরে গেছে জমিনের দিকে। এখানেও ঠিক তেমনি আগে পাহাড়ের নাম। মাঝখানে ৭৯:৩১, যা শুরু হয় ক্রিয়া দিয়ে, আগে কোনো ওয়া ছাড়া। ওয়া কেন নেই, এ প্রশ্ন কুরতুবী তোলেন এ আয়াতের আলোচনাতেই, আর উত্তর দেন এভাবে: আখরাজা হলো অবস্থাবাচক বাক্য, আগে কাদ উহ্য, যেমন ৪:৯০-এ। প্রশ্নটা ৭৯:৩১-এর, এখানে শুধু উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "In It, Though Never Said",
          "bn": "না বলা শব্দ: তার ভেতরে"
        },
        "p": [
          {
            "en": "At-Tabari glosses arsaha with athbataha, He made them firm, and then points to something missing. In the wording, he says, a word has been left out, because the sense of the sentence made stating it unnecessary: fiha, in it. The full meaning is wa-l-jibala arsaha fiha, and the mountains He fixed in it, that is, in the earth. The verse never names the earth again. The listener carries it over from 79:30 and 79:31, where every clause is about the earth, its spreading, its water and its pasture.",
            "bn": "তাবারী আরসাহা-র অর্থ করেন আসবাতাহা, তিনি সেগুলোকে অটল করেছেন। তারপর দেখিয়ে দেন, বাক্যে একটি শব্দ বাদ পড়েছে। কথার ধারা থেকেই তা বোঝা যায় বলে উচ্চারণের দরকার পড়েনি। শব্দটি ফীহা, তার ভেতরে। পুরো অর্থ: ওয়াল জিবালা আরসাহা ফীহা, আর পাহাড়গুলো তিনি তার ভেতরে, মানে জমিনে, গেড়ে দিয়েছেন। আয়াতে জমিনের নাম আর আসেনি। শ্রোতা সেটা সঙ্গে নিয়ে আসেন ৭৯:৩০ আর ৭৯:৩১ থেকে। সেখানে প্রতিটি বাক্যই জমিন নিয়ে: তাকে বিছানো, তার পানি, তার চারণভূমি।"
          },
          {
            "en": "Al-Qurtubi's gloss makes the same word explicit and adds a purpose: athbataha fiha awtadan laha, He fixed them in it as pegs for it. The Muyassar, in its single paraphrase of 79:28 to 79:33, uses the same noun: He fixed the mountains in it as pegs for it. The image is the Qur'an's own. The surah just before this one says in 78:7, wa-l-jibala awtada, and the mountains as pegs. Both commentators bring that word to a verse that does not itself contain it.",
            "bn": "কুরতুবীর ব্যাখ্যায় শব্দটি স্পষ্ট হয়ে আসে, সঙ্গে আসে উদ্দেশ্যও: আসবাতাহা ফীহা আওতাদান লাহা, তিনি সেগুলো তার ভেতরে গেঁথেছেন তার খুঁটি হিসেবে। মুয়াসসার ৭৯:২৮ থেকে ৭৯:৩৩ এক ব্যাখ্যায় বলতে গিয়ে একই শব্দ ব্যবহার করে: তিনি জমিনে পাহাড়গুলো গেঁথে দিয়েছেন তার খুঁটি করে। ছবিটা কুরআনেরই। ঠিক আগের সূরায় ৭৮:৭ আয়াতে আছে, ওয়াল জিবালা আওতাদা, আর পাহাড়গুলোকে খুঁটি। এ আয়াতে শব্দটি নেই, তবু দুই তাফসীরই সেটা এখানে নিয়ে এসেছে।"
          },
          {
            "en": "So two short words carry more than they say. The stated pronoun in arsaha points back to the mountains. The unstated fiha points to the earth. And laha, in the two glosses, says whom the mountains are for. On this reading the mountains are not described for their own sake. They are named as something done to the earth and done for it, in a list whose every item was done by the same Maker.",
            "bn": "ফলে ছোট্ট দুটি শব্দ যতটা বলে, বহন করে তার চেয়ে বেশি। আরসাহা-র উচ্চারিত সর্বনাম ফিরে যায় পাহাড়ের দিকে। উহ্য ফীহা নির্দেশ করে জমিনকে। আর দুই ব্যাখ্যার লাহা বলে দেয় পাহাড় কার জন্য। এভাবে পড়লে পাহাড়ের বর্ণনা পাহাড়ের নিজের খাতিরে আসেনি। জমিনের ওপর করা, জমিনের জন্য করা একটি কাজ হিসেবেই তার নাম এসেছে, এমন এক তালিকায় যার প্রতিটি কাজ একই স্রষ্টার।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled, Fixed, Made Firm",
          "bn": "থিতু, অটল, পাকাপোক্ত"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the verb its fullest gloss among the commentators fetched. He uses three verbs where the verse uses one: qarraraha wa athbataha wa akkadaha fi amakiniha, He settled them, fixed them and made them firm in their places. The English abridgement of his tafsir renders the same line as He settled them, made them firm, and established them in their places. As-Sa'di is briefer: thabbataha fi al-ard, He made them firm in the earth. Al-Baghawi's text on this verse, as fetched, gives the verse's own words and nothing more.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে ক্রিয়াটির সবচেয়ে বিস্তারিত ব্যাখ্যা ইবন কাসীরের। আয়াতে ক্রিয়া একটি, তিনি ব্যবহার করেন তিনটি: কাররারাহা ওয়া আসবাতাহা ওয়া আক্কাদাহা ফী আমাকিনিহা, তিনি সেগুলোকে নিজ নিজ জায়গায় থিতু করেছেন, অটল করেছেন, পাকাপোক্ত করেছেন। তাঁর তাফসীরের ইংরেজি সংক্ষেপেও একই কথা। সা'দী আরও সংক্ষেপে বলেন: সাব্বাতাহা ফিল আরদ, তিনি সেগুলো জমিনে দৃঢ় করে বসিয়েছেন। এ আয়াতে বাগাভীর যে পাঠ পাওয়া গেছে, তাতে শুধু আয়াতের শব্দগুলোই আছে, আর কিছু নেই।"
          },
          {
            "en": "Ibn Kathir does not stop at the verbs. He closes the gloss with four of Allah's names: wa huwa al-Hakim al-'Alim, ar-Ra'uf bi-khalqihi ar-Rahim, and He is the All-Wise, the All-Knowing, the Kind to His creation, the Merciful. He gives no explanation of the choice. Set where he sets them, the names turn a statement about rock into a statement about its Maker: the placing is wise, it is done with knowledge, and it is a kindness to those who live on the ground the mountains hold.",
            "bn": "ইবন কাসীর শুধু ক্রিয়াগুলো বলেই থামেন না। ব্যাখ্যা শেষ করেন আল্লাহর চারটি নাম দিয়ে: ওয়া হুওয়াল হাকীমুল আলীম, আর-রাঊফু বিখালকিহির রাহীম, তিনি প্রজ্ঞাময়, সর্বজ্ঞ, সৃষ্টির প্রতি স্নেহশীল, পরম দয়ালু। নামগুলো কেন বেছে নিলেন, তা তিনি ব্যাখ্যা করেন না। কিন্তু যেখানে তিনি সেগুলো রেখেছেন, সেখানে পাথরের কথা হয়ে যায় পাথরের স্রষ্টার কথা। পাহাড় বসানো প্রজ্ঞার কাজ, জেনে-বুঝে করা কাজ। আর যারা সেই পাহাড়ে আটকে রাখা মাটিতে বাস করে, তাদের প্রতি এ এক অনুগ্রহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured by Those Who Live There",
          "bn": "মাপকাঠি তার বাসিন্দারা"
        },
        "p": [
          {
            "en": "Qatada, in a report at-Tabari carries with its chain through Bishr, Yazid and Sa'id, glosses the verse in a short phrase: athbataha la tamidu bi-ahliha, He made it firm, so that it does not sway with its people. The swaying is the earth's, and the people named are those who live on it. Like the laha of al-Qurtubi and the Muyassar, Qatada's bi-ahliha measures the favour by those it serves. The firmness is described from the side of the ones standing on the ground, not from the side of the rock.",
            "bn": "তাবারী বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদার একটি বক্তব্য এনেছেন, যেখানে তিনি ছোট্ট এক বাক্যে আয়াতের ব্যাখ্যা দেন: আসবাতাহা লা তামীদু বিআহলিহা, তিনি তাকে অটল করেছেন, যাতে তা বাসিন্দাদের নিয়ে দুলে না ওঠে। দোলার কথা জমিনের, আর যাদের কথা বলা হলো তারা জমিনের বাসিন্দা। কুরতুবী আর মুয়াসসারের লাহা-র মতোই কাতাদার বিআহলিহা অনুগ্রহটা মাপে যাদের কাজে লাগে তাদের দিয়ে। স্থিরতার বর্ণনা এসেছে মাটিতে দাঁড়ানো মানুষের দিক থেকে, পাথরের দিক থেকে নয়।"
          },
          {
            "en": "Two other verses state the purpose outright, with the word rawasi, the firm ones, and the phrase an tamida, lest it sway, with you in 16:15 and with them in 21:31. Their entries work through what the commentators say about mayd, swaying, and the grammar of the phrase, and that ground is not repeated here. What 79:32 gives is the verb arsa alone, without the reason, placed in a list of works. The reason is left to the glosses, and the verse that follows names whom the whole list was for.",
            "bn": "অন্য দুটি আয়াত উদ্দেশ্যটা সরাসরি বলে দেয়। সেখানে শব্দ রাওয়াসী, অটল পাহাড়, আর বাক্যাংশ আন তামীদা, যাতে দুলে না ওঠে: ১৬:১৫-এ তোমাদের নিয়ে, ২১:৩১-এ তাদের নিয়ে। মাইদ বা দোলা শব্দ নিয়ে তাফসীরকারেরা কী বলেন, বাক্যাংশটির ব্যাকরণ কী, সে দুই আয়াতের লেখায় তা বিস্তারিত এসেছে, এখানে আর বলা হলো না। ৭৯:৩২ দেয় শুধু আরসা ক্রিয়াটি, কারণ ছাড়াই, কাজের এক তালিকার ভেতরে। কারণটা রইল ব্যাখ্যাকারদের হাতে, আর পরের আয়াত বলে দেয় পুরো তালিকা কাদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Created Before, Spread After",
          "bn": "সৃষ্টি আগে, বিস্তার পরে"
        },
        "p": [
          {
            "en": "This verse stands in the stretch that 79:30 opens with ba'da dhalika, after that. As-Sa'di uses his comment on 79:32 to separate two events. Allah spread the earth, daha, after creating the sky, he says, as these verses state in plain words. The creation of the earth itself came before the sky, and he quotes 41:9 to 41:11 for it: the earth created in two days, then the turning to the sky while it was smoke, and the command to both to come, willingly or unwillingly.",
            "bn": "এ আয়াত সেই অংশের ভেতরে, যা ৭৯:৩০ শুরু করেছে বা'দা যালিকা, তারপর, বলে। সা'দী ৭৯:৩২-এর আলোচনায় দুটি ঘটনাকে আলাদা করেন। তাঁর কথা: আকাশ সৃষ্টির পর আল্লাহ জমিন বিছিয়েছেন, দাহা, এ আয়াতগুলো স্পষ্ট ভাষায় তা-ই বলছে। কিন্তু জমিনের মূল সৃষ্টি হয়েছে আকাশের আগে। এর দলিল হিসেবে তিনি ৪১:৯ থেকে ৪১:১১ উদ্ধৃত করেন: দুই দিনে জমিনের সৃষ্টি, তারপর ধোঁয়ার আকারে থাকা আকাশের দিকে মনোনিবেশ, আর দুটিকেই আদেশ, ইচ্ছায় হোক বা অনিচ্ছায়, চলে এসো।"
          },
          {
            "en": "Ibn Kathir's abridged English, in its comment on 79:30, gives the same order and says it was set out earlier, in Surat Ha Mim as-Sajdah: the earth was created before the heaven but was spread out only after it. He presents this as the meaning of what Ibn 'Abbas and others said, and as the explanation preferred by Ibn Jarir at-Tabari. The question of order has its own full treatment in the entries on 41:10 and 41:11, and this article does not rebuild it. It notes only where this verse stands: inside the list that follows ba'da dhalika.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষেপ ৭৯:৩০-এর আলোচনায় একই ক্রম দেয়, আর বলে এ কথা আগেই এসেছে সূরা হা-মীম আস-সাজদায়: জমিন সৃষ্টি হয়েছে আকাশের আগে, কিন্তু বিছানো হয়েছে আকাশের পরে। এটাকে তিনি ইবন আব্বাস (রাঃ) ও অন্যদের কথার মর্ম বলে উল্লেখ করেন, আর জানান ইবন জারীর তাবারীও এ ব্যাখ্যাই পছন্দ করেছেন। ক্রমের প্রশ্নটি পূর্ণভাবে আলোচিত হয়েছে ৪১:১০ ও ৪১:১১-এর লেখায়, এখানে তা নতুন করে গড়া হলো না। শুধু এটুকু বলা থাকল, এ আয়াতের জায়গা বা'দা যালিকা-র পরের তালিকার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Set Beside It",
          "bn": "পাশে রাখা দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Two commentators bring narrations to this verse. Ibn Kathir relays from Imam Ahmad a narration through Anas ibn Malik (RA), raised to the Prophet ﷺ, on the earth's swaying at its creation and the placing of the mountains. Ibn Kathir gives it no grading here. At-Tirmidhi records it through the same route from Yazid ibn Harun, in Jami' at-Tirmidhi 3369, and calls it gharib, rare, saying he knows it as raised only through this one route. For that reason this article neither quotes nor paraphrases it, and builds nothing on it.",
            "bn": "দুজন তাফসীরকার এ আয়াতে বর্ণনা এনেছেন। ইবন কাসীর ইমাম আহমাদ থেকে আনাস ইবন মালিক (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা উল্লেখ করেন। বিষয়: সৃষ্টির সময় জমিনের দোলা আর পাহাড় বসানো। এখানে ইবন কাসীর এর কোনো মান উল্লেখ করেননি। তিরমিযী ইয়াযীদ ইবন হারূন থেকে একই সূত্রে এটি এনেছেন, জামি আত-তিরমিযী ৩৩৬৯-এ, আর একে বলেছেন গরীব, বিরল। তিনি জানান, নবী ﷺ পর্যন্ত পৌঁছানো অবস্থায় এটি কেবল এই একটি সূত্রেই তাঁর জানা। তাই এ লেখায় বর্ণনাটি উদ্ধৃত করা হয়নি, ভাবার্থও দেওয়া হয়নি, এর ওপর কিছু দাঁড় করানোও হয়নি।"
          },
          {
            "en": "The second is a report from 'Ali ibn Abi Talib (RA), given as his own words and not raised to the Prophet ﷺ. At-Tabari carries it with his chain under this verse, and Ibn Kathir quotes it from him and closes with one word of his own, gharib, rare. It too concerns the earth at its creation and its anchoring. The entry on 16:15 reports the same narration where at-Tabari and others carry it under that verse. Here it is only noted, and nothing in this article rests on it.",
            "bn": "দ্বিতীয়টি আলী ইবন আবী তালিব (রাঃ)-এর একটি বক্তব্য, তাঁর নিজের কথা হিসেবে, নবী ﷺ পর্যন্ত পৌঁছানো নয়। তাবারী নিজের সূত্রসহ এ আয়াতের অধীনে এটি এনেছেন। ইবন কাসীর তাঁর থেকে উদ্ধৃত করে শেষে নিজের একটি শব্দ জুড়ে দেন: গরীব, বিরল। এর বিষয়ও সৃষ্টির সময়ের জমিন আর তাকে স্থির করা। ১৬:১৫-এর লেখায় এই বর্ণনা এসেছে, যেখানে তাবারী ও অন্যরা সে আয়াতের অধীনে এটি এনেছেন। এখানে শুধু উল্লেখ রইল, এ লেখার কোনো কথা এর ওপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it, and none gives an occasion of revelation. That is a correct outcome for a verse like this one, whose meaning does not wait on a narration. Two words in a list of Allah's works are glossed by every commentator who comments at all with the same few verbs, to settle, to fix and to make firm, and, in Qatada's report, with a single purpose: that the ground not sway with the people on it.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। এমন আয়াতের বেলায় এটাই সঠিক ফল, কারণ এর অর্থ কোনো বর্ণনার অপেক্ষায় নেই। আল্লাহর কাজের তালিকায় দুটি শব্দ। যাঁরাই ব্যাখ্যা দিয়েছেন, সবাই দিয়েছেন একই কয়েকটি ক্রিয়ায়: থিতু করা, অটল করা, পাকাপোক্ত করা। আর কাতাদার বক্তব্যে আছে একটিই উদ্দেশ্য: মাটি যেন তার ওপরের মানুষদের নিয়ে দুলে না ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Even What Stays Put Was Put",
          "bn": "যা অনড়, তাকেও বসানো হয়েছে"
        },
        "p": [
          {
            "en": "A mountain is the plainest picture a person has of something that does not move. Travellers steer by it, and towns are named after it. The verse takes that picture and gives it a doer: arsaha, He set them firm. In this sentence the firmness is not the mountain's own property but something done to it. Ibn Kathir's three verbs say the same thing three ways, and each has Allah as its subject. What looks like the most independent thing on the horizon is, in the verse's grammar, an object.",
            "bn": "যা নড়ে না, তার সবচেয়ে সহজ ছবি মানুষের কাছে পাহাড়। পথিক তাকে দেখে পথ চেনে, জনপদের নাম হয় তার নামে। আয়াতটি সেই ছবিটা নিয়ে তার একজন কর্তা দেখিয়ে দেয়: আরসাহা, তিনি সেগুলো গেড়ে দিয়েছেন। এ বাক্যে দৃঢ়তা পাহাড়ের নিজের গুণ নয়, তার ওপর করা একটি কাজ। ইবন কাসীরের তিনটি ক্রিয়া একই কথা তিনভাবে বলে, আর প্রতিটির কর্তা আল্লাহ। দিগন্তে যাকে সবচেয়ে স্বাধীন মনে হয়, আয়াতের ব্যাকরণে সে কাজের লক্ষ্য মাত্র।"
          },
          {
            "en": "That is where the verse meets the reader. Much of what holds a life steady is just as easy to stop noticing: a floor that stays level, a house that stands, a routine that holds, health that has not yet failed. The surah lists such works before people who doubted the raising, and the list says the same about each item: He did it. Whoever has stood on steady ground every day of his life has been living on one of the works in this list, without ever being asked to pay for it.",
            "bn": "এখানেই আয়াতটি পাঠকের কাছে এসে দাঁড়ায়। জীবনকে যা স্থির রাখে, তার অনেক কিছুই এমনভাবে চোখের আড়ালে চলে যায়: সমান থাকা মেঝে, দাঁড়িয়ে থাকা ঘর, ঠিকঠাক চলা দিনের রুটিন, এখনো ভেঙে না পড়া সুস্থতা। পুনরুত্থানে যারা সন্দেহ করত, তাদের সামনে সূরাটি এমন কাজগুলোর তালিকা দেয়, আর প্রতিটির বেলায় একই কথা: তিনিই করেছেন। জীবনের প্রতিটি দিন যে স্থির মাটিতে দাঁড়িয়েছে, সে এ তালিকার একটি কাজের ওপরই বেঁচে আছে, অথচ তার দাম কখনো চাওয়া হয়নি।"
          },
          {
            "en": "The root of arsa, r-s-w, returns ten verses later. In 79:42 they ask the Prophet ﷺ about the Hour, ayyana mursaha, and what that word means there belongs to its own verse. The surah that opened its account of the Day with ar-rajifa, the quaking, in 79:6, and that shows the mountains fixed in 79:32, comes back before it closes to the Hour. Steady ground is given, and given for a while. The verse asks the listener to notice the gift while still standing on it.",
            "bn": "আরসা ক্রিয়ার মূল র-স-ও ফিরে আসে দশটি আয়াত পরে। ৭৯:৪২-এ লোকেরা নবী ﷺ-কে কিয়ামত সম্পর্কে জিজ্ঞেস করে, আইয়ানা মুরসাহা। সেখানে শব্দটির অর্থ কী, তা সে আয়াতেরই আলোচনা। যে সূরা ৭৯:৬-এ আর-রাজিফা, প্রকম্পনকারী, দিয়ে সেই দিনের বর্ণনা শুরু করেছিল, আর ৭৯:৩২-এ দেখিয়েছে পাহাড় গেড়ে দেওয়ার কথা, শেষ হওয়ার আগে সে আবার কিয়ামতের কথায় ফেরে। স্থির মাটি দান, তবে নির্দিষ্ট সময়ের জন্য। আয়াতটি চায়, সেই মাটিতে দাঁড়িয়ে থাকতে থাকতেই শ্রোতা দানটা চিনে নিক।"
          }
        ]
      }
    ]
  },
  "79:33": {
    "sections": [
      {
        "h": {
          "en": "Three Words to Close a List",
          "bn": "তিন শব্দে তালিকার সমাপ্তি"
        },
        "p": [
          {
            "en": "Mata'an lakum wa li-an'amikum: as provision for you and for your livestock. In Arabic the verse is three words, and it has no verb of its own. It hangs on the verbs that came before it. From 79:27 to 79:32 the surah has listed what Allah did: He built the heaven, raised its ceiling and proportioned it, darkened its night and brought out its forenoon, spread the earth after that, brought out of it its water and its pasture, and set the mountains firm. This verse says what all of that was for.",
            "bn": "মাতাআন লাকুম ওয়া লি-আনআমিকুম: তোমাদের ও তোমাদের পশুদের ভোগের সামগ্রী হিসেবে। আরবিতে আয়াতটিতে তিনটি শব্দ, এর নিজের কোনো ক্রিয়া নেই। আগের আয়াতগুলোর ক্রিয়ার সঙ্গেই এর বাঁধন। ৭৯:২৭ থেকে ৭৯:৩২ পর্যন্ত সূরাটি আল্লাহর কাজের একটা তালিকা দিয়েছে। তিনি আকাশ নির্মাণ করেছেন, তার ছাদ উঁচু করে সুবিন্যস্ত করেছেন, তার রাত আঁধার করেছেন আর সকাল বের করে এনেছেন। এরপর জমিন বিছিয়েছেন, তার ভেতর থেকে পানি আর চারণভূমি বের করেছেন, পাহাড় দৃঢ় করে গেড়ে দিয়েছেন। এত কিছু কিসের জন্য, এ আয়াত সেটাই বলে।"
          },
          {
            "en": "Two other entries sit close to this entry. The article on 79:29 follows the night and forenoon and sets out how the commentators read the whole passage as an answer to those who deny the raising; that ground is only named here. The same three words also close a list in Surah 'Abasa, at 80:32, where they follow a harvest of grain, grapes, olives, palms and fruit. This article reports what the commentators say on 79:33 itself, notes the parallel in 80:32 plainly, and keeps to what is distinct.",
            "bn": "এ লেখার কাছাকাছি আরও দুটি লেখা আছে। ৭৯:২৯-এর লেখায় রাত আর সকালের আলোচনা আছে, সঙ্গে আছে তাফসীরকারেরা গোটা অংশটিকে কীভাবে পুনরুত্থান অস্বীকারকারীদের জবাব হিসেবে পড়েছেন। সে আলোচনা এখানে শুধু উল্লেখ করা হলো। এই তিনটি শব্দ হুবহু আরেকটি তালিকার শেষেও আছে, সূরা আবাসার ৮০:৩২ আয়াতে। সেখানে আগে আসে শস্য, আঙুর, জয়তুন, খেজুর আর ফলের এক ফসলের বিবরণ। এ লেখা ৭৯:৩৩ নিয়ে তাফসীরকারদের বক্তব্য তুলে ধরে, ৮০:৩২-এর মিলটা সোজাসুজি উল্লেখ করে, আর যা এখানে আলাদা তার উপরেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Benefit, and for a While",
          "bn": "উপকার, তবে কিছুকালের"
        },
        "p": [
          {
            "en": "What does mata' mean here? The commentators fetched for this verse reach first for one word, manfa'a, benefit. At-Tabari explains that Allah created these things and brought out of the earth its water and its pasture as manfa'atan lana wa mata'an ila hin, a benefit for us and an enjoyment for a while. Al-Qurtubi glosses mata'an lakum as manfa'atan lakum, a benefit for you. The Muyassar, closing its paraphrase of 79:28 to 79:33, says that He created all these blessings as a benefit for you and your livestock.",
            "bn": "এখানে মাতা শব্দের অর্থ কী? এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো প্রথমেই একটি শব্দ ধরে: মানফাআ, অর্থাৎ উপকার। তাবারী বলেন, আল্লাহ এসব সৃষ্টি করেছেন আর জমিন থেকে তার পানি ও চারণভূমি বের করেছেন আমাদের উপকারের জন্য, কিছুকালের ভোগের জন্য। তাঁর ভাষায়: মানফাআতান লানা ওয়া মাতাআন ইলা হীন। কুরতুবী মাতাআন লাকুমের ব্যাখ্যা দেন মানফাআতান লাকুম, তোমাদের উপকার। মুয়াসসার ৭৯:২৮ থেকে ৭৯:৩৩ একসঙ্গে ব্যাখ্যা করে শেষে বলে: তিনি এই সব নিয়ামত সৃষ্টি করেছেন তোমাদের ও তোমাদের পশুদের উপকারের জন্য।"
          },
          {
            "en": "At-Tabari's two words, ila hin, for a while, carry the other half of the meaning. They are the Qur'an's own phrasing elsewhere: when the descent to earth is announced in 2:36 and 7:24, the words are wa lakum fi al-ardi mustaqarrun wa mata'un ila hin, and for you on the earth is a dwelling and an enjoyment for a while. So the same earth that is spread and watered in 79:30 to 79:31 is, in at-Tabari's gloss, a place of benefit that has a limit set on it from the start.",
            "bn": "তাবারীর দুটি শব্দ, ইলা হীন, অর্থাৎ কিছুকাল পর্যন্ত, অর্থের বাকি অর্ধেকটা বহন করে। কথাটা কুরআনেরই ভাষা। ২:৩৬ ও ৭:২৪ আয়াতে জমিনে নেমে যাওয়ার ঘোষণার সময় বলা হয়েছে: ওয়া লাকুম ফিল আরদি মুসতাকাররুন ওয়া মাতাউন ইলা হীন, আর জমিনে তোমাদের জন্য আছে থাকার জায়গা আর কিছুকালের ভোগের সামগ্রী। তাই ৭৯:৩০ ও ৭৯:৩১ আয়াতে যে জমিন বিছানো হলো আর পানি দেওয়া হলো, তাবারীর ব্যাখ্যায় তা উপকারের জায়গা ঠিকই, তবে শুরু থেকেই তার একটা সীমা বেঁধে দেওয়া।"
          },
          {
            "en": "At 80:32, on the identical words, at-Tabari spells the noun out a little further: a benefit you enjoy and draw use from, manfa'atan tatamatta'una biha wa tantafi'un. The pairing of the two verbs, to enjoy and to benefit, is the range of the word as he reads it: neither pleasure alone nor use alone, but both together. Read with his earlier ila hin, it is what a person uses and takes pleasure in during the time he is given, and the verse names both him and his animals as the ones it was prepared for.",
            "bn": "৮০:৩২-এ হুবহু একই শব্দের ব্যাখ্যায় তাবারী বিশেষ্যটি আরেকটু খুলে বলেন: এমন উপকার যা তোমরা উপভোগ কর আর যা থেকে লাভ নাও। তাঁর শব্দ: মানফাআতান তাতামাত্তাঊনা বিহা ওয়া তানতাফিঊন। উপভোগ আর উপকার, এই দুই ক্রিয়া মিলে তাঁর পাঠে শব্দটির পুরো পরিসর। শুধু আনন্দ নয়, শুধু কাজে লাগানোও নয়, দুটো একসঙ্গে। আগের ইলা হীন কথাটির সঙ্গে মিলিয়ে পড়লে, মানুষকে যে সময়টুকু দেওয়া হয়েছে তার মধ্যে সে যা ব্যবহার করে আর যাতে আনন্দ পায়, সেটাই মাতা। আর আয়াতটি জানায়, এর প্রস্তুতি তার জন্য, তার পশুদের জন্যও।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Noun Is Accusative",
          "bn": "শব্দটির শেষে যবর কেন"
        },
        "p": [
          {
            "en": "The word is mata'an, in the accusative, and al-Qurtubi is the one fetched commentator who stops to explain why. His first answer: it is a verbal noun, masdar, but not from the same root as the verb it depends on, min ghayr al-lafz. The reason, he says, is that the meaning of akhraja minha ma'aha wa mar'aha, He brought out of it its water and its pasture, is amta'a bi-dhalik, He gave enjoyment by it. The bringing out of water and pasture is itself an act of providing, so mata'an names that act.",
            "bn": "শব্দটি মাতাআন, যবরযুক্ত। কেন যবর, দেখা তাফসীরগুলোর মধ্যে একমাত্র কুরতুবীই থেমে তা ব্যাখ্যা করেন। তাঁর প্রথম জবাব: এটি মাসদার, অর্থাৎ ক্রিয়াবাচক বিশেষ্য, তবে যে ক্রিয়ার সঙ্গে এর সম্পর্ক তার মূল থেকে নয়। তাঁর পরিভাষায়, মিন গাইরিল লাফয। কারণ হিসেবে তিনি বলেন, আখরাজা মিনহা মাআহা ওয়া মারআহা, অর্থাৎ তিনি তা থেকে পানি ও চারণভূমি বের করেছেন, এ কথার অর্থই হলো আমতাআ বিযালিক, তিনি এ দিয়ে ভোগের ব্যবস্থা করেছেন। পানি আর চারণভূমি বের করে আনাটাই জীবিকা দেওয়া। মাতাআন সেই কাজটিরই নাম।"
          },
          {
            "en": "His second answer is introduced with wa qila, and it is said. On this view the noun is accusative because a preposition has been dropped, and the implied wording is li-tatamatta'u bihi mata'an, so that you may enjoy it, an enjoyment. Al-Qurtubi gives both and does not choose. At 80:32, on the same three words, he gives a different label again: a masdar mu'akkid, a confirming verbal noun, because causing those crops to grow is itself an act of giving enjoyment to every living creature. Each account ties the noun back to the acts before it.",
            "bn": "দ্বিতীয় জবাবটি তিনি আনেন ওয়া কীলা, অর্থাৎ বলা হয়, কথাটি দিয়ে। এ মতে একটি অব্যয় বাদ পড়েছে বলে শব্দটি যবরযুক্ত। পূর্ণ বাক্যটি হতো লি-তাতামাত্তাঊ বিহি মাতাআন, যাতে তোমরা তা উপভোগ করতে পার। কুরতুবী দুটো মতই দেন, কোনোটিকে বেছে নেন না। ৮০:৩২-এ একই তিনটি শব্দের আলোচনায় তিনি আবার অন্য নাম দেন: মাসদার মুআক্কিদ, অর্থাৎ জোর দেওয়ার মাসদার। কারণ সেখানে ফসল উৎপাদন করাটাই সব প্রাণীর ভোগের ব্যবস্থা। তিন ব্যাখ্যাতেই শব্দটি আগের কাজগুলোর সঙ্গে বাঁধা।"
          },
          {
            "en": "The point for the listener is simple and needs no grammar to see. The verse is not a fresh statement with a new subject. It is the purpose and the result of everything listed before it, folded into one noun. Whoever reads 79:30 to 79:32 and stops there has seen the acts; 79:33 asks him to see whom they were done for. None of the other commentators fetched here discusses the case ending, and this article does not add to what al-Qurtubi gives.",
            "bn": "শ্রোতার জন্য কথাটা সহজ, ব্যাকরণ না জেনেও বোঝা যায়। আয়াতটি নতুন কর্তা নিয়ে নতুন কোনো বাক্য নয়। আগের পুরো তালিকার উদ্দেশ্য আর ফল একটি বিশেষ্যের মধ্যে গুটিয়ে আনা হয়েছে। কেউ ৭৯:৩০ থেকে ৭৯:৩২ পড়ে থেমে গেলে কাজগুলো দেখল। ৭৯:৩৩ তাকে দেখতে বলে, সেগুলো কার জন্য করা হয়েছে। দেখা অন্য কোনো তাফসীর শব্দটির যবর নিয়ে আলোচনা করেনি। কুরতুবী যা দেন, এ লেখা তার বাইরে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Provision Reaches",
          "bn": "জীবিকার পরিধি কত দূর"
        },
        "p": [
          {
            "en": "What exactly is the provision? The list just before names only two things brought out of the earth, its water and its pasture. Al-Qurtubi, on 79:31, glosses them as the springs bursting with water and the plants that are grazed, then relays from al-Qutabi that Allah pointed by these two things to everything He brings out of the earth as food and as mata' for people: grass, trees, grain, dates, straw, firewood, clothing, fire and salt. He gives al-Qutabi's reason for the last two: fire comes from wood, and salt comes from water.",
            "bn": "জীবিকাটা আসলে কী? ঠিক আগের তালিকায় জমিন থেকে বের করা মাত্র দুটি জিনিসের নাম আছে: তার পানি আর তার চারণভূমি। ৭৯:৩১-এর আলোচনায় কুরতুবী এ দুটির ব্যাখ্যা দেন পানিতে উপচে পড়া ঝরনা আর পশু চরে এমন উদ্ভিদ বলে। তারপর তিনি কুতাবী থেকে বর্ণনা করেন: এ দুটি জিনিস দিয়ে আল্লাহ ইঙ্গিত করেছেন মানুষের খাদ্য ও মাতা হিসেবে জমিন থেকে যা কিছু বের করেন তার সবকিছুর দিকে। ঘাস, গাছ, শস্য, খেজুর, খড়, জ্বালানি কাঠ, পোশাক, আগুন আর লবণ। শেষ দুটির কারণও তিনি কুতাবীর মুখে দেন: আগুন আসে কাঠ থেকে, লবণ আসে পানি থেকে।"
          },
          {
            "en": "Ibn Kathir widens the circle further, to take in the whole passage about the earth. His gloss on 79:33 reads: He spread the earth, made its springs flow, brought out what was hidden in it, ran its rivers, and made its crops, trees and fruits grow, and He fixed its mountains so that it would be settled with its people and its dwelling would be firm, and all of that as mata' for His creation and for the livestock they need. On this reading the mountains of 79:32 belong to the provision as much as the water does.",
            "bn": "ইবন কাসীর পরিধিটা আরও বাড়িয়ে জমিন নিয়ে গোটা অংশটাকেই এর ভেতরে আনেন। ৭৯:৩৩-এ তাঁর ব্যাখ্যা এই: তিনি জমিন বিছিয়েছেন, তার ঝরনা প্রবাহিত করেছেন, তার ভেতরে লুকানো জিনিস প্রকাশ করেছেন, নদী বইয়ে দিয়েছেন, ফসল, গাছ আর ফল জন্মিয়েছেন। আর পাহাড় দৃঢ় করেছেন, যাতে জমিন তার বাসিন্দাদের নিয়ে স্থির থাকে আর তার ঠিকানা মজবুত হয়। এ সবকিছুই তাঁর সৃষ্টির জন্য আর তাদের প্রয়োজনের পশুদের জন্য মাতা। এ পাঠে ৭৯:৩২-এর পাহাড়ও পানির মতোই জীবিকার অংশ।"
          },
          {
            "en": "The Muyassar goes widest of all, since its single paraphrase runs from 79:28 to 79:33 and ends: He, glorified be He, created all these blessings as a benefit for you and your livestock. In that sentence the raised heaven, the darkened night and the brought-out day stand inside the provision too. At-Tabari, as quoted above, speaks of these things and then names the water and the pasture. The commentators differ in how much of the list they gather under the word, but none of them limits it to the last verse alone.",
            "bn": "মুয়াসসারের পরিধি সবচেয়ে বড়। তার একটিমাত্র ব্যাখ্যা ৭৯:২৮ থেকে ৭৯:৩৩ পর্যন্ত চলে, আর শেষ হয় এভাবে: তিনি, পবিত্র তাঁর সত্তা, এই সব নিয়ামত সৃষ্টি করেছেন তোমাদের ও তোমাদের পশুদের উপকারের জন্য। সে বাক্যে উঁচু আকাশ, আঁধার রাত আর বের করে আনা দিনও জীবিকার ভেতরে পড়ে। তাবারী, আগে যেমন বলা হয়েছে, প্রথমে এসব জিনিসের কথা বলেন, তারপর পানি ও চারণভূমির নাম নেন। তালিকার কতটা এ শব্দের নিচে আসে, তা নিয়ে তাফসীরকারদের বলার ধরন আলাদা। তবে কেউই একে শুধু আগের আয়াতে সীমিত রাখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Animals Named Beside People",
          "bn": "মানুষের পাশে পশুর নাম"
        },
        "p": [
          {
            "en": "The verse does not stop at lakum, for you. It adds wa li-an'amikum, and for your livestock, and the pronoun makes them yours. Al-Qurtubi names them: camels, cattle and sheep. At-Tabari, on the same words at 80:32, says that an'am originally meant camels and was then used for every grazing animal. Ibn Kathir, on 79:33, describes them as the livestock people need, which they eat and ride. Pasture, the second thing brought out of the earth in 79:31, is food for these animals before it reaches anyone else.",
            "bn": "আয়াতটি লাকুম, তোমাদের জন্য, বলে থামেনি। যোগ করেছে ওয়া লি-আনআমিকুম, আর তোমাদের পশুদের জন্য। সর্বনামটিই জানিয়ে দেয়, পশুগুলো তোমাদের। কুরতুবী তাদের নাম বলেন: উট, গরু আর ছাগল-ভেড়া। ৮০:৩২-এ একই শব্দের আলোচনায় তাবারী বলেন, আনআম শব্দের আদি অর্থ উট, পরে চরে খায় এমন সব পশুর বেলায় তা ব্যবহার হতে থাকে। ৭৯:৩৩-এ ইবন কাসীর এদের বর্ণনা দেন মানুষের প্রয়োজনের পশু হিসেবে, যাদের তারা খায় আর যাদের পিঠে চড়ে। ৭৯:৩১-এ জমিন থেকে বের করা দ্বিতীয় জিনিস চারণভূমি, যা অন্য কারও কাছে পৌঁছানোর আগে এই পশুদেরই খাবার।"
          },
          {
            "en": "Here the two surahs differ in a small way worth noticing. At 80:32 the list before the words is mostly human food, and at-Tabari divides it: what people eat is mata' for you, and what the livestock eat is for your livestock; he reports al-Hasan saying, for you the fruit, and for your livestock the grass, and al-Baghawi gives the same split. At 79:33 none of the commentators fetched draws such a line. The water and pasture, the spread earth and the firm mountains are given to people and their animals together.",
            "bn": "এখানে দুই সূরার মধ্যে ছোট্ট একটা পার্থক্য চোখে পড়ার মতো। ৮০:৩২-এর আগের তালিকা মূলত মানুষের খাবারের। তাবারী তা ভাগ করে দেন: মানুষ যা খায় তা তোমাদের মাতা, আর পশুরা যা খায় তা তোমাদের পশুদের জন্য। হাসান থেকে তিনি বর্ণনা করেন: তোমাদের জন্য ফল, তোমাদের পশুদের জন্য ঘাস। বাগাভীও একই ভাগ দেন। ৭৯:৩৩-এ দেখা কোনো তাফসীর এমন ভাগ টানেনি। পানি আর চারণভূমি, বিছানো জমিন আর দৃঢ় পাহাড়, সবই মানুষ আর তাদের পশুদের একসঙ্গে দেওয়া।"
          },
          {
            "en": "As-Sa'di, on 80:32, says that the livestock are those Allah created and made subservient to you. That is the ground for the reflection the card draws: a person's animals are part of what he was given, not only what he owns. The verse puts them in the same short phrase as their owners, with the same preposition, li-, for. Whatever care for animals a reader takes from that, the verse itself states only that the provision was prepared for both.",
            "bn": "৮০:৩২-এ সা'দী বলেন, এই পশুদের আল্লাহ সৃষ্টি করেছেন আর তোমাদের অধীন করে দিয়েছেন। কার্ডের ভাবনাটা এখান থেকেই আসে: মানুষের পশু শুধু তার মালিকানার জিনিস নয়, তাকে দেওয়া দানেরও অংশ। আয়াতটি মালিক আর পশুকে একই ছোট বাক্যাংশে রেখেছে, একই অব্যয় লি দিয়ে, অর্থাৎ জন্য। পাঠক এ থেকে পশুর প্রতি যত্নের যে শিক্ষাই নিন, আয়াত নিজে শুধু এটুকু বলে যে জীবিকাটা দুইয়ের জন্যই প্রস্তুত করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Term Runs Out",
          "bn": "মেয়াদ ফুরানো পর্যন্ত"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his gloss on 79:33 with a time limit. The provision is theirs for the period they need it, in this abode, until the term comes to its end and the appointed time runs out, ila an yantahiya al-amad wa yanqadiya al-ajal. On 80:32 he says it more briefly: a living for you and your livestock in this abode until the Day of Resurrection. His two glosses, like at-Tabari's ila hin, put an end date on the gift.",
            "bn": "ইবন কাসীর ৭৯:৩৩-এর ব্যাখ্যা শেষ করেন একটা সময়সীমা দিয়ে। জীবিকা তাদের হাতে থাকবে যতদিন তাদের প্রয়োজন, এই দুনিয়ার ঘরে, যতক্ষণ না মেয়াদ শেষ হয় আর নির্ধারিত সময় ফুরিয়ে যায়। তাঁর ভাষায়: ইলা আন ইয়ানতাহিয়াল আমাদু ওয়া ইয়ানকাদিয়াল আজাল। ৮০:৩২-এ তিনি আরও সংক্ষেপে বলেন: এই দুনিয়ার ঘরে কিয়ামত পর্যন্ত তোমাদের ও তোমাদের পশুদের জীবনধারণের সামগ্রী। তাবারীর ইলা হীনের মতো তাঁর দুই ব্যাখ্যাও এ দানের একটা শেষ তারিখ বেঁধে দেয়।"
          },
          {
            "en": "The surah then turns at once. The next verse, 79:34, opens: fa-idha ja'ati at-tammatu al-kubra, so when the greatest Overwhelming Event comes; the commentators fetched read it as the Day of Resurrection or the second blowing, an-nafkha ath-thaniya, and it has its own entry. Surah 'Abasa follows the same order: the identical three words at 80:32, then the Deafening Blast at 80:33. On that verse al-Qurtubi gives the reason: having mentioned the matter of livelihood, Allah mentioned the matter of the return, so that people would provision themselves for it with righteous deeds and with spending from what He had favoured them with.",
            "bn": "এরপর সূরাটি সঙ্গে সঙ্গে মোড় নেয়। পরের আয়াত ৭৯:৩৪ শুরু হয় এভাবে: ফা-ইযা জাআতিত তাম্মাতুল কুবরা, অতঃপর যখন মহাবিপর্যয় আসবে। দেখা তাফসীরগুলো একে কিয়ামতের দিন অথবা দ্বিতীয় ফুৎকার, আন-নাফখাতুস সানিয়া, বলে পড়েছে। সে আয়াতের আলাদা লেখা আছে। সূরা আবাসাতেও একই ক্রম। ৮০:৩২-এ হুবহু এই তিনটি শব্দ, তারপর ৮০:৩৩-এ কানফাটা আওয়াজ। সেখানে কুরতুবী কারণটা বলেন: জীবিকার কথা বলার পর আল্লাহ ফিরে যাওয়ার কথা বললেন, যাতে মানুষ নেক আমল দিয়ে আর তাঁর দেওয়া নিয়ামত থেকে খরচ করে সে দিনের জন্য পাথেয় জোগাড় করে।"
          },
          {
            "en": "Al-Qurtubi says this at 80:33, not at 79:34, and none of the commentators fetched on 79:34 spells out the link. It is reported here as his reading of the parallel passage, not as anyone's comment on this passage. What the text of Surah an-Nazi'at shows for itself is the order, and the order is plain enough to read without a commentator: first the provision for a while, the earth spread and watered for people and their animals, and then the Event that brings the while to its end.",
            "bn": "কুরতুবী কথাটা বলেছেন ৮০:৩৩-এ, ৭৯:৩৪-এ নয়। ৭৯:৩৪-এর জন্য দেখা কোনো তাফসীর এই যোগসূত্রটা খুলে বলেনি। তাই এখানে কথাটা আনা হলো সমান্তরাল অংশে তাঁর পাঠ হিসেবে, এ অংশ নিয়ে কারও মন্তব্য হিসেবে নয়। সূরা নাযিআতের পাঠ নিজে যা দেখায় তা হলো ক্রম, আর সে ক্রম বুঝতে কোনো তাফসীর লাগে না। আগে কিছুকালের জীবিকা, মানুষ আর তাদের পশুদের জন্য বিছানো আর পানি দেওয়া জমিন। তারপর সেই মহাঘটনা, যা সেই কিছুকালের ইতি টানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Furnished World as Evidence",
          "bn": "সাজানো দুনিয়াই প্রমাণ"
        },
        "p": [
          {
            "en": "On the 'Abasa words al-Qurtubi adds two things: the passage is a likeness Allah strikes for raising the dead from their graves, as crops grow again after they have withered, and it carries a reminder of His favour. As-Sa'di there draws the duty: whoever looks at these blessings is bound to thank his Lord, strive to turn back to Him, obey Him, and believe what He has told.",
            "bn": "আবাসার এই শব্দগুলোতে কুরতুবী দুটি কথা যোগ করেন। এক, অংশটি একটি উপমা, যা আল্লাহ কবর থেকে মৃতদের উঠানোর জন্য দিয়েছেন, যেমন শুকিয়ে যাওয়ার পর ফসল আবার গজায়। দুই, এতে আছে তাঁর অনুগ্রহের কথা মনে করিয়ে দেওয়া। সেখানে সা'দী দায়িত্বটা বলে দেন: যে এই নিয়ামতগুলোর দিকে তাকায়, তার উপর রবের শোকর করা, তাঁর দিকে ফিরতে চেষ্টা করা, তাঁর আনুগত্য করা আর তাঁর দেওয়া খবর বিশ্বাস করা জরুরি হয়ে যায়।"
          },
          {
            "en": "In an-Nazi'at the argument runs from the sky down. As-Sa'di, closing his comment on the passage at 79:32, says that the One who created the vast heavens with their lights and bodies, and the dense dusty earth with what creatures need, must raise those held accountable and repay them. The Muyassar, Ibn Kathir and Ma'arif al-Qur'an frame it the same way, as the article on 79:29 sets out. No tafsir fetched attaches a hadith to 79:33.",
            "bn": "নাযিআতে যুক্তিটা নামে আকাশ থেকে নিচে। ৭৯:৩২-এ এ অংশের আলোচনা শেষ করতে গিয়ে সা'দী বলেন: যিনি আলো আর জ্যোতিষ্কে ভরা বিশাল আকাশ সৃষ্টি করেছেন, আর সৃষ্টির প্রয়োজনের সব জিনিসসহ ঘন ধূলিময় জমিন বানিয়েছেন, তিনি দায়িত্বপ্রাপ্তদের অবশ্যই আবার উঠাবেন আর তাদের আমলের প্রতিদান দেবেন। মুয়াসসার, ইবন কাসীর আর মাআরিফুল কুরআন একই কাঠামোয় পড়েন, ৭৯:২৯-এর লেখায় তা বলা আছে। দেখা কোনো তাফসীর ৭৯:৩৩-এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "So the three words work in two directions. They look back and tell the listener that sky, earth, water, pasture and mountains were arranged for him and his animals. They look forward to a Day when the arrangement ends. Each drink of water and each grazing flock is a gift with a term, and a sign that the One who furnished the world can bring its people back.",
            "bn": "তাই তিনটি শব্দ দুই দিকে কাজ করে। পেছনে তাকিয়ে শ্রোতাকে জানায়, আকাশ, জমিন, পানি, চারণভূমি আর পাহাড় তার আর তার পশুদের জন্য সাজানো হয়েছে। সামনে তাকিয়ে দেখায় সেই দিন, যেদিন এই আয়োজন শেষ হবে। প্রতি ঢোক পানি, প্রতিটি চরতে থাকা পশুর পাল একটা মেয়াদি দান। আবার একটা নিদর্শনও যে, যিনি দুনিয়াকে এভাবে সাজিয়েছেন, তিনি এর বাসিন্দাদের ফিরিয়ে আনতেও পারেন।"
          }
        ]
      }
    ]
  },
  "79:36": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Remembering",
          "bn": "স্মরণের পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Wa-burrizati al-jahimu li-man yara: and Hellfire is brought out into view for whoever sees. The verse is four Arabic words long, and it closes a short run that opens at 79:34. First comes fa-idha ja'ati at-tammatu al-kubra, when the greatest Overwhelming comes. Then 79:35, the Day man will remember what he strove for. Then this verse. Just before the run, the surah has listed what Allah made as provision for people and their livestock. Now it turns from what was made for them to what will meet them.",
            "bn": "ওয়া বুররিযাতিল জাহীমু লিমান ইয়ারা: আর জাহান্নামকে বের করে সামনে আনা হবে, যে-ই দেখে তার জন্য। আরবিতে আয়াতটি মাত্র চারটি শব্দের। ৭৯:৩৪ থেকে যে ছোট ধারাটি শুরু, এটি তার শেষ আয়াত। প্রথমে আসে ফা ইযা জাআতিত তাম্মাতুল কুবরা: যখন মহাসংকট এসে পড়বে। তারপর ৭৯:৩৫: সেদিন মানুষ মনে করবে কীসের জন্য সে খেটেছিল। তারপর এই আয়াত। এর ঠিক আগে সূরাটি গুনিয়েছে, মানুষ আর তাদের গবাদিপশুর জীবিকা হিসেবে আল্লাহ কী কী বানিয়েছেন। এবার কথা ঘুরে যায়। যা তাদের জন্য বানানো হয়েছিল, তা থেকে সূরা চলে যায় সেই জিনিসে, যা তাদের সামনে এসে দাঁড়াবে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English that treats 79:34 to 79:43 together, says the Overwhelming is the Day of Judgement, citing Ibn Abbas, and that it is so called because it overcomes every matter. He sets 54:46 beside it: the Hour is more grievous and more bitter. On 79:35 he says the son of Adam will reflect on all his deeds, the good and the evil, and he sets 89:23 beside that. On this verse he says Hell will become apparent to the onlookers, and people will see it with their own eyes.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৭৯:৩৪ থেকে ৭৯:৪৩ একসঙ্গে আলোচনা করে। সেখানে তিনি ইবন আব্বাস (রাঃ)-এর বরাতে বলেন, মহাসংকট মানে কিয়ামতের দিন। নামটা এসেছে কারণ সে দিন সবকিছুকে ছাপিয়ে যায়। পাশে তিনি রাখেন ৫৪:৪৬: কিয়ামত আরও ভয়ংকর, আরও তিক্ত। ৭৯:৩৫ প্রসঙ্গে তিনি বলেন, আদমসন্তান তখন তার সব আমলের কথা ভাববে, ভালো-মন্দ দুটোই। সেখানে পাশে রাখেন ৮৯:২৩। আর এই আয়াতে তাঁর কথা: যারা তাকিয়ে আছে, তাদের সামনে জাহান্নাম স্পষ্ট হয়ে উঠবে, মানুষ নিজের চোখে তা দেখবে।"
          },
          {
            "en": "Al-Muyassar reads the three verses as one sentence. When the great Resurrection and the greatest hardship comes, which it identifies as the second blowing of the Horn, each person's every deed is set before him, good and evil, and he remembers it and acknowledges it. Then Jahannam is made manifest to everyone who has sight, seen openly. The order is worth noticing. The record comes first, then the remembering and the admission, and only then the Fire, shown to every eye.",
            "bn": "মুয়াসসার তিনটি আয়াতকে একটি বাক্য হিসেবে পড়ে। যখন মহা কিয়ামত আর সবচেয়ে বড় বিপদ আসবে, যাকে সে শিঙার দ্বিতীয় ফুঁ বলে চিহ্নিত করে, তখন মানুষের সামনে তার প্রতিটি আমল হাজির করা হবে, ভালো আর মন্দ। সে তা মনে করবে এবং স্বীকার করবে। তারপর দৃষ্টিশক্তি আছে এমন প্রত্যেকের সামনে জাহান্নামকে প্রকাশ করা হবে, চোখের সামনে দেখা যাবে। ক্রমটা লক্ষ করার মতো। আগে আমলনামা, তারপর মনে পড়া আর স্বীকার করা, আর সবশেষে আগুন, যা দেখবে প্রতিটি চোখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Out Into the Open Ground",
          "bn": "উন্মুক্ত প্রান্তরে বের করে আনা"
        },
        "p": [
          {
            "en": "Burrizat is a passive verb, and the verse does not say who brings the Fire out. It is feminine, agreeing with al-jahim. The commentators gloss it almost with one voice. At-Tabari has uzhirat, it was made manifest, and adds a short identification: al-jahim is the fire of Allah. Al-Qurtubi has zaharat, it appeared. Al-Muyassar repeats uzhirat. Ibn Kathir's Arabic reads uzhirat lil-nazirin, made manifest to the onlookers, and then fa-ra'aha an-nasu 'iyanan: the people saw it with their own eyes.",
            "bn": "বুররিযাত কর্মবাচ্য ক্রিয়া। আগুনটাকে কে বের করে আনে, আয়াত তা বলে না। ক্রিয়াটি স্ত্রীলিঙ্গ, আল-জাহীম শব্দের সঙ্গে মিল রেখে। তাফসীরকারেরা প্রায় এক সুরে এর অর্থ করেন। তাবারী লেখেন উযহিরাত, অর্থাৎ প্রকাশ করা হলো। সঙ্গে ছোট একটা পরিচয়ও দেন: আল-জাহীম হলো আল্লাহর আগুন। কুরতুবী লেখেন যাহারাত, অর্থাৎ তা প্রকাশ পেল। মুয়াসসারও বলে উযহিরাত। ইবন কাসীরের আরবি ভাষ্যে আছে উযহিরাত লিন-নাযিরীন, দর্শকদের সামনে প্রকাশ করা হলো। তারপর: মানুষ তা নিজের চোখে দেখল।"
          },
          {
            "en": "As-Sa'di draws the fullest picture. Ju'ilat fi al-baraz: it was placed in the open ground, the very word the verb is built from. It is visible to everyone. Qad barazat li-ahliha: it has come out for its own people. Ista'addat li-akhdhihim: it has made itself ready to take them. Muntazira li-amri rabbiha: it is waiting for its Lord's command. In his gloss the Fire is not scenery standing at a distance. It is poised and it obeys, held back only until it is ordered forward.",
            "bn": "সবচেয়ে পূর্ণ ছবিটা আঁকেন সা'দী। জুইলাত ফিল বারায: তাকে রাখা হলো খোলা প্রান্তরে। আল-বারায সেই শব্দ, যা থেকে ক্রিয়াটি গড়া। সবার কাছে তা দৃশ্যমান। কাদ বারাযাত লি-আহলিহা: সে বেরিয়ে এসেছে তার নিজের লোকদের জন্য। ইসতাআদ্দাত লি-আখযিহিম: তাদের ধরার জন্য সে প্রস্তুত। মুনতাযিরাতান লি-আমরি রাব্বিহা: সে অপেক্ষায় আছে তার রবের হুকুমের। সা'দীর ব্যাখ্যায় আগুন দূরে দাঁড়ানো কোনো দৃশ্য নয়। সে তৈরি হয়ে আছে, আর আদেশ মানছে। এগোনোর হুকুম না আসা পর্যন্তই শুধু থেমে আছে।"
          },
          {
            "en": "Al-Baghawi gives a different image, through Muqatil: the covering is lifted from it, and creation looks at it. So there are two pictures. In Muqatil's, something hidden under a cover is uncovered where it stands. In as-Sa'di's, something comes out and takes its place in the open. They do not contradict each other. Both say that what had always been out of sight is now in plain view, and both keep the doer unnamed, as the verse does. At-Tabari's short gloss supplies whose fire it is.",
            "bn": "বাগাভী মুকাতিলের সূত্রে ভিন্ন একটি ছবি দেন: তার উপর থেকে আবরণ সরিয়ে নেওয়া হবে, আর সৃষ্টিকুল তার দিকে তাকাবে। তাহলে ছবি দুটি। মুকাতিলের ছবিতে ঢাকা জিনিস যেখানে আছে সেখানেই খুলে দেওয়া হয়। সা'দীর ছবিতে জিনিসটা বেরিয়ে এসে খোলা জায়গায় দাঁড়ায়। দুটোর মধ্যে বিরোধ নেই। দুটোই বলে, যা চিরকাল চোখের আড়ালে ছিল, তা এখন সবার সামনে। আর দুটোই আয়াতের মতো কর্তার নাম নেয় না। আগুনটা কার, তাবারীর ছোট ব্যাখ্যা তা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Eyes Are Meant",
          "bn": "কোন চোখের কথা বলা হচ্ছে"
        },
        "p": [
          {
            "en": "Li-man yara, for whoever sees. Most of the glosses read the phrase as widely as it sounds. At-Tabari says it is made manifest for whoever sees it, and explains: for the eyes of those who look. Ibn Kathir has the onlookers. Al-Muyassar has li-kulli mubsir, everyone who has sight. Al-Qurtubi relays Ibn Abbas: it is uncovered, and every possessor of sight sees it blazing. On this reading the phrase excludes no one. Whoever has eyes on that Day will see it.",
            "bn": "লিমান ইয়ারা: যে-ই দেখে তার জন্য। বেশির ভাগ ব্যাখ্যা কথাটাকে ততটাই ব্যাপক অর্থে নেয়, যতটা শুনতে লাগে। তাবারী বলেন, যে দেখে তার জন্য তা প্রকাশ করা হবে, আর ব্যাখ্যা করেন: দর্শকদের চোখের সামনে। ইবন কাসীর বলেন দর্শকদের কথা। মুয়াসসার বলে লি-কুল্লি মুবসির: দৃষ্টিশক্তি আছে এমন প্রত্যেকের জন্য। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন: তার আবরণ খুলে দেওয়া হবে, আর যার চোখ আছে সে-ই তাকে দাউদাউ করে জ্বলতে দেখবে। এ ব্যাখ্যায় কেউ বাদ পড়ে না। সেদিন যার চোখ আছে, সে-ই তা দেখবে।"
          },
          {
            "en": "Al-Qurtubi then records two further views, each introduced only with qila, it is said, and with no name attached. In one, the disbeliever is meant, because it is he who sees the Fire together with the kinds of punishment in it. In the other, the believer sees it so that he may know the worth of the blessing he has been given, while the disbeliever is made to burn in it. Al-Qurtubi sets the three side by side.",
            "bn": "এরপর কুরতুবী আরও দুটি মত উল্লেখ করেন। দুটিই শুরু হয় শুধু 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে, কারও নাম ছাড়া। একটি মতে এখানে উদ্দেশ্য কাফির। কারণ সে-ই আগুনকে দেখবে তার ভেতরের নানা রকম আযাবসহ। অন্য মতে মুমিনও তা দেখবে, যাতে সে বুঝতে পারে তাকে যে নিয়ামত দেওয়া হয়েছে তার মূল্য কত। আর কাফিরকে সেই আগুনে জ্বলতে হবে। কুরতুবী তিনটি মত পাশাপাশি রাখেন।"
          },
          {
            "en": "This is a real difference, and it is kept here as a difference. The view carried by Ibn Abbas makes the seeing universal. The second narrows it to the disbeliever. The third includes the believer, but for a different end. Al-Qurtubi does not rank them, and neither does this article. What can be said is narrower. The wording itself, man yara, is general, and it stops at the seeing. What each seer then meets is not told in this verse but in the verses that follow it.",
            "bn": "এটা সত্যিকারের মতভেদ, আর এখানে তা মতভেদ হিসেবেই থাকছে। ইবন আব্বাস (রাঃ)-এর মতে দেখাটা সবার। দ্বিতীয় মত তা কাফিরের মধ্যে সীমিত করে। তৃতীয় মত মুমিনকেও রাখে, তবে ভিন্ন উদ্দেশ্যে। কুরতুবী কোনোটাকে এগিয়ে রাখেন না, এ লেখাও রাখছে না। যা বলা যায় তা আরও সীমিত। শব্দটা নিজে, মান ইয়ারা, ব্যাপক, আর তা থেমে যায় দেখাতেই। যে দেখল, তার ভাগ্যে এরপর কী আছে, তা এ আয়াতে নেই। তা আছে পরের আয়াতগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sight, Two Errands",
          "bn": "একই দেখা, দুই রকম কাজ"
        },
        "p": [
          {
            "en": "On the third view, the same sight does two different kinds of work. For one person, the Fire in view is the start of what he denied. For the other, it is the measure of what he has been spared. The blessing that view speaks of is weighed in full only when its opposite stands in plain sight. Nothing in the verse separates the two seers by what they see. The difference lies in where each of them stands while he is seeing it.",
            "bn": "তৃতীয় মত ধরলে একই দৃশ্য দুই রকম কাজ করে। একজনের জন্য চোখের সামনের আগুন সেই জিনিসের শুরু, যা সে অস্বীকার করেছিল। অন্যজনের জন্য তা মাপকাঠি: কী থেকে তাকে বাঁচানো হলো। ঐ মত যে নিয়ামতের কথা বলে, তার পুরো ওজন বোঝা যায় তখনই, যখন তার উল্টোটা চোখের সামনে দাঁড়িয়ে থাকে। দুই দর্শক কী দেখছে, তা দিয়ে আয়াত তাদের আলাদা করে না। পার্থক্যটা হলো, দেখার সময় কে কোথায় দাঁড়িয়ে আছে।"
          },
          {
            "en": "The same breadth sits in the verse before. Al-insan in 79:35 is unqualified, and Ibn Kathir glosses it as the son of Adam, reflecting on his deeds, good and evil alike. Every human remembers, and on the widest reading every human sees. The run draws no line between people at the moment of remembering or the moment of seeing. The line comes afterwards, at 79:37 and 79:40, and it is drawn by what each person did. It is drawn by conduct, never by name.",
            "bn": "আগের আয়াতেও একই ব্যাপকতা। ৭৯:৩৫-এর আল-ইনসান শব্দে কোনো শর্ত নেই। ইবন কাসীর এর অর্থ করেন আদমসন্তান, যে ভালো-মন্দ সব আমলের কথা ভাববে। প্রত্যেক মানুষ মনে করবে, আর সবচেয়ে ব্যাপক ব্যাখ্যায় প্রত্যেক মানুষ দেখবেও। মনে পড়ার মুহূর্তে বা দেখার মুহূর্তে এ ধারা মানুষের মধ্যে কোনো রেখা টানে না। রেখা আসে পরে, ৭৯:৩৭ আর ৭৯:৪০-এ। আর তা টানা হয় প্রত্যেকে কী করেছে তা দিয়ে। নাম দিয়ে কখনো নয়, আমল দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reading Li-man Tara",
          "bn": "লিমান তারা পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports that Ikrimah and others read li-man tara, with the letter ta' in place of ya'. He gives that reading two meanings. Either it means for whomever the Fire sees, so that al-jahim itself does the looking, or it means for whomever you see, O Muhammad. On the second meaning the address is to the Prophet ﷺ, and what is meant by it is the people. Al-Qurtubi offers both meanings and does not choose between them.",
            "bn": "কুরতুবী জানান, ইকরিমা ও আরও কেউ কেউ পড়েছেন লিমান তারা, ইয়া হরফের জায়গায় তা হরফ দিয়ে। এ পাঠের দুটি অর্থ তিনি দেন। হয় এর মানে: জাহান্নাম যাকে দেখে, তার জন্য। তখন দেখছে আগুন নিজেই। নয়তো এর মানে: হে মুহাম্মাদ, আপনি যাকে দেখেন, তার জন্য। দ্বিতীয় অর্থে সম্বোধন নবী ﷺ-কে, আর উদ্দেশ্য মানুষ। কুরতুবী দুটি অর্থই দেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "The text printed here reads yara, with ya', and the translations follow it. The reading with ta' is given only as al-Qurtubi gives it, with his two meanings and nothing added. His passage also names a reading by Malik ibn Dinar, but in the text as fetched for this verse the wording of that reading is not distinguishable from the standard one, so it is left aside rather than guessed at.",
            "bn": "এখানে ছাপা পাঠে আছে ইয়ারা, ইয়া হরফ দিয়ে, আর অনুবাদগুলো সে পাঠই অনুসরণ করে। তা হরফের পাঠটি এখানে দেওয়া হলো শুধু কুরতুবী যেভাবে দিয়েছেন সেভাবে, তাঁর দুটি অর্থসহ, কিছু যোগ না করে। তাঁর আলোচনায় মালিক ইবন দীনারের একটি পাঠের কথাও আছে। কিন্তু এ আয়াতের জন্য যে লেখা সংগ্রহ করা হয়েছে, তাতে সে পাঠের শব্দ প্রচলিত পাঠ থেকে আলাদা করে চেনা যায় না। তাই অনুমান না করে সেটা বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A When Without Its Then",
          "bn": "যখন আছে, তখন নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi makes a point of grammar that shapes the whole run. The answer to fa-idha ja'ati at-tamma, when the Overwhelming comes, is mahdhuf, left unstated. He supplies its sense: when the Overwhelming comes, the people of the Fire enter the Fire and the people of the Garden enter the Garden. So 79:34 opens a when, 79:35 and 79:36 fill the moment with remembering and seeing, and the then is left for the listener to supply until the following verses spell it out.",
            "bn": "কুরতুবী একটি ব্যাকরণগত কথা বলেন, যা পুরো ধারাটাকে গড়ে দেয়। ফা ইযা জাআতিত তাম্মাহ, যখন মহাসংকট আসবে, এর জবাব মাহযূফ, মানে উহ্য রাখা হয়েছে। তার অর্থ তিনি পূরণ করে দেন: যখন মহাসংকট আসবে, জাহান্নামিরা জাহান্নামে ঢুকবে আর জান্নাতিরা জান্নাতে। তাহলে ৭৯:৩৪ খোলে একটি 'যখন'। ৭৯:৩৫ আর ৭৯:৩৬ সেই মুহূর্তটা ভরে দেয় মনে পড়া আর দেখা দিয়ে। আর 'তখন'টা শ্রোতার মনেই থাকে, যতক্ষণ না পরের আয়াতগুলো তা খুলে বলে।"
          },
          {
            "en": "They do so in two portraits. In 79:37 to 79:39 the one who transgressed and preferred the life of this world finds the Jahim his refuge. In 79:40 and 79:41 the one who feared standing before his Lord and held his self back from desire finds the Garden his refuge. Those verses have their own reflection and are only named here. One detail belongs to this verse: 79:39 uses the same word, al-jahim, so the Fire brought into view in 79:36 is the one named there as a final abode.",
            "bn": "পরের আয়াতগুলো তা খুলে বলে দুটি ছবিতে। ৭৯:৩৭ থেকে ৭৯:৩৯-এ যে সীমা ছাড়িয়েছিল আর দুনিয়ার জীবনকে বেশি দাম দিয়েছিল, জাহীম হয় তার ঠিকানা। ৭৯:৪০ ও ৭৯:৪১-এ যে রবের সামনে দাঁড়ানোকে ভয় করেছিল আর নিজেকে খেয়ালখুশি থেকে বিরত রেখেছিল, জান্নাত হয় তার ঠিকানা। ঐ আয়াতগুলোর নিজস্ব আলোচনা আছে, এখানে শুধু নাম নেওয়া হলো। একটা খুঁটিনাটি অবশ্য এ আয়াতের: ৭৯:৩৯-এ একই শব্দ, আল-জাহীম। অর্থাৎ ৭৯:৩৬-এ যে আগুনকে সামনে আনা হলো, সেখানে তাকেই শেষ ঠিকানা বলা হয়েছে।"
          },
          {
            "en": "The verse's first two words, wa-burrizati al-jahimu, open only one other verse in the Qur'an. In 26:91 the text reads wa-burrizati al-jahimu lil-ghawin, and Hellfire is brought out for the deviators, in a passage that 26:90 opens with the Garden brought near for the God-fearing. There the ones it is brought out for are named by what they became. Here the verse names no one, only whoever sees. That is a difference in the wording of the two verses, and nothing more is built on it here.",
            "bn": "আয়াতের প্রথম দুটি শব্দ, ওয়া বুররিযাতিল জাহীমু, দিয়ে কুরআনে আর মাত্র একটি আয়াত শুরু হয়েছে। ২৬:৯১-এ আছে ওয়া বুররিযাতিল জাহীমু লিল-গাউইন: পথভ্রষ্টদের সামনে জাহান্নামকে বের করে আনা হবে। সে আলোচনার শুরুতে ২৬:৯০-এ জান্নাতকে মুত্তাকীদের কাছে আনা হয়। সেখানে যাদের জন্য আগুন বের করা হয়, তাদের চেনানো হয় তারা কী হয়ে গিয়েছিল তা দিয়ে। এখানে আয়াত কারও নাম নেয় না, বলে শুধু: যে-ই দেখে। দুই আয়াতের শব্দে এটুকুই পার্থক্য, এর উপর এখানে আর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Narration Not Tied Here",
          "bn": "আয়াতে যুক্ত নয় এমন বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. Muslim records in his Sahih (2842) a general narration from Abdullah ibn Mas'ud about Hell on that Day, and no source consulted here ties it to 79:36. In the English of the page consulted, the Messenger of Allah ﷺ said: \"Hell would be brought on that day (the Day of Judgment) with seventy thousand bridles, and seventy thousand angels dragging each bridle.\" Muslim adds no grading of his own beyond placing it in his Sahih.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়ে না। মুসলিম তাঁর সহীহ গ্রন্থে (২৮৪২) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে সেদিনের জাহান্নাম নিয়ে একটি সাধারণ বর্ণনা এনেছেন। এখানে দেখা কোনো সূত্র সেটিকে ৭৯:৩৬-এর সঙ্গে যুক্ত করে না। রাসূলুল্লাহ ﷺ বলেছেন: \"সেদিন জাহান্নামকে আনা হবে, তার থাকবে সত্তর হাজার লাগাম, প্রতিটি লাগামের সঙ্গে থাকবে সত্তর হাজার ফেরেশতা, যারা তাকে টেনে আনবে।\" সহীহ গ্রন্থে রাখার বাইরে মুসলিম নিজে আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Something more needs saying plainly. The verse describes what the text describes: Hellfire made visible on the Day of Judgement to whoever sees. It names no living person and no community, and it licenses nothing against any living person or community. Even the narrowest gloss recorded above, the disbeliever, describes the scene of that Day. It is not a verdict any reader may pass on a neighbour, and the line drawn at 79:37 and 79:40 is drawn by deeds that only Allah weighs.",
            "bn": "আরেকটা কথা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার শব্দে আছে: কিয়ামতের দিন জাহান্নামকে, যে-ই দেখে তার সামনে, প্রকাশ করা। কোনো জীবিত মানুষ বা কোনো জাতির নাম এতে নেই। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। উপরের সবচেয়ে সংকীর্ণ ব্যাখ্যা, অর্থাৎ কাফির, সেটাও সেদিনের দৃশ্যের বর্ণনা। প্রতিবেশীর উপর রায় দেওয়ার কোনো সনদ এটা নয়। ৭৯:৩৭ আর ৭৯:৪০-এ যে রেখা টানা হয়, তা টানা হয় আমল দিয়ে, যার ওজন কেবল আল্লাহই করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Before It Is Shown",
          "bn": "দেখানোর আগেই জানিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir's companion verse to 79:35 ends with a question: on that Day man will remember, but how will the remembrance avail him? In this run the remembering and the seeing arrive together, and both arrive when nothing can be changed. Al-Muyassar's sentence has a person acknowledge his deeds on that Day, after they are set before him. An admission made then is true, and it is late. The verse describes a moment in which knowing has stopped being useful.",
            "bn": "৭৯:৩৫-এর পাশে ইবন কাসীর যে আয়াত রাখেন, তা শেষ হয় একটি প্রশ্নে: সেদিন মানুষ মনে করবে, কিন্তু সে মনে পড়া তার কী কাজে আসবে? এ ধারায় মনে পড়া আর দেখা একসঙ্গে আসে, আর দুটোই আসে এমন সময়, যখন আর কিছু বদলানো যায় না। মুয়াসসারের বাক্যে মানুষ সেদিন তার আমলগুলো স্বীকার করে, সেগুলো সামনে হাজির করার পরে। তখনকার স্বীকারোক্তি সত্য, কিন্তু দেরিতে। আয়াত এমন এক মুহূর্তের ছবি আঁকে, যখন জানাটা আর কোনো কাজে লাগে না।"
          },
          {
            "en": "For the reader the order runs the other way. The Fire is described before it is shown, and deeds can still be chosen before they are remembered. Ma sa'a, what he strove for, is the reckoning's subject in 79:35, and striving is still open today. Ibn Kathir's gloss on 79:45 explains whom the warning is for: whoever fears Allah, fears standing before Him and His threat, will follow the Messenger ﷺ and succeed. The four words of 79:36 are part of that warning.",
            "bn": "পাঠকের বেলায় ক্রমটা উল্টো। আগুন দেখানোর আগেই তার বিবরণ দেওয়া হয়েছে, আর আমলগুলো মনে পড়ার আগে এখনো সেগুলো বেছে নেওয়া যায়। মা সাআ, অর্থাৎ সে কীসের জন্য খেটেছিল, ৭৯:৩৫-এ হিসাবের বিষয় সেটাই। আর খাটার সুযোগ আজও খোলা। ৭৯:৪৫-এর ব্যাখ্যায় ইবন কাসীর জানান সতর্কবাণী কার জন্য: যে আল্লাহকে ভয় করে, তাঁর সামনে দাঁড়ানো আর তাঁর হুঁশিয়ারিকে ভয় করে, সে রাসূল ﷺ-এর অনুসরণ করবে এবং সফল হবে। ৭৯:৩৬-এর চারটি শব্দ সেই সতর্কবাণীরই অংশ।"
          },
          {
            "en": "So the verse asks something simple of whoever hears it now. On that Day the seeing will be the same for every eye, and what will differ is where each person stands. That position is being settled in ordinary days, in what a person chooses to strive for. To take the verse seriously is not to picture the Fire more vividly than the text does. It is to let a scene told in advance change what one works for while that work still counts.",
            "bn": "তাই যে আজ আয়াতটি শুনছে, তার কাছে আয়াতের চাওয়া সহজ। সেদিন দেখাটা প্রতিটি চোখের জন্য একই হবে, পার্থক্য হবে কে কোথায় দাঁড়িয়ে আছে তাতে। সেই জায়গা ঠিক হচ্ছে সাধারণ দিনগুলোতে, মানুষ কীসের পেছনে খাটবে বলে বেছে নেয় তা দিয়ে। আয়াতকে গুরুত্ব দেওয়ার মানে আগুনকে শব্দের চেয়ে বেশি রঙ চড়িয়ে কল্পনা করা নয়। মানে হলো, আগে থেকে জানিয়ে রাখা দৃশ্যটাকে এমনভাবে নেওয়া, যাতে খাটুনি যতদিন কাজে লাগে, ততদিনে কীসের জন্য খাটছি তা বদলে যায়।"
          }
        ]
      }
    ]
  },
  "79:37": {
    "sections": [
      {
        "h": {
          "en": "Three Words Open a Portrait",
          "bn": "তিন শব্দে এক ছবির শুরু"
        },
        "p": [
          {
            "en": "Fa-amma man tagha: so as for the one who transgressed. The verse is three Arabic words long, and it follows straight on from the scene of 79:34 to 79:36. The greatest Overwhelming Calamity arrives, man remembers what he strove for, and the Blaze is brought out for whoever sees. Into that scene the verse brings a single person, drawn with a single verb. The sentence it opens is not finished here: its second act comes in 79:38, he preferred the life of this world, and its answer in 79:39, whose own reflection already treats the shape of the whole condition.",
            "bn": "ফা-আম্মা মান তাগা: তবে যে সীমালঙ্ঘন করেছিল। আয়াতটি মাত্র তিনটি আরবি শব্দের, আর এটি সরাসরি এসেছে ৭৯:৩৪ থেকে ৭৯:৩৬ আয়াতের দৃশ্যের পরে। মহাসংকট এসে পড়ে, মানুষ মনে করে সে কীসের জন্য খেটেছিল, আর যে দেখতে পায় তার সামনে জাহান্নাম খুলে রাখা হয়। সেই দৃশ্যের মাঝখানে আয়াতটি একজন মানুষকে এনে দাঁড় করায়, আর তাকে আঁকে মাত্র একটা ক্রিয়া দিয়ে। যে বাক্য এখানে শুরু হলো, তা এখানেই শেষ নয়। তার দ্বিতীয় কাজটি আসে ৭৯:৩৮ আয়াতে: সে দুনিয়ার জীবনকে প্রাধান্য দিয়েছিল। আর জবাব আসে ৭৯:৩৯ আয়াতে, যার নিজের আলোচনায় পুরো শর্তটির গড়ন নিয়ে কথা হয়ে গেছে।"
          },
          {
            "en": "This article stays with the three words, and above all with the verb. Tagha is in the past tense. Set beside the Day that 79:34 describes, it looks back at a life already lived, and the Bengali translation printed with the verse makes that explicit with a bracket, in the world. The subject is man, whoever: no name, no tribe and no century is attached to him. What he did is given in one word, and almost all of the commentators' work on this verse is the work of unfolding that word and saying how far it reaches.",
            "bn": "এ লেখা থাকবে ওই তিনটি শব্দের সঙ্গে, বিশেষ করে ক্রিয়াটির সঙ্গে। তাগা অতীত কালের ক্রিয়া। ৭৯:৩৪ আয়াত যে দিনের কথা বলে, সেদিনের পাশে রাখলে এটি পেছন ফিরে তাকায় এমন এক জীবনের দিকে, যা যাপন করা হয়ে গেছে। এখানে ছাপা বাংলা অনুবাদ বন্ধনীতে '(দুনিয়ায়)' লিখে কথাটা খোলাসা করে দিয়েছে। কর্তা হলো মান, অর্থাৎ যে-ই হোক। তার সঙ্গে কোনো নাম, গোত্র বা যুগ জুড়ে দেওয়া হয়নি। সে কী করেছিল, তা বলা হয়েছে একটিমাত্র শব্দে। এ আয়াতে তাফসীরকারদের প্রায় সব কাজ ওই শব্দটা খুলে বলা, আর সেটা কতদূর পৌঁছায় তা দেখানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Water, Sight, Scales and Man",
          "bn": "পানি, দৃষ্টি, পাল্লা ও মানুষ"
        },
        "p": [
          {
            "en": "Elsewhere in the Qur'an the same verb reaches things that have no will at all. In 69:11 it is used of water: lamma tagha al-ma', which the English printed here renders when the water overflowed. In 53:17 it is used of sight: ma zagha al-basaru wa ma tagha, the sight did not swerve, nor did it transgress, and the printed English adds [its limit]. In 55:8 it is used of weighing: alla tatghaw fi al-mizan, that you not transgress within the balance. In each of these, something has a measure, and the verb names going past it.",
            "bn": "কুরআনের অন্য জায়গায় একই ক্রিয়া এমন জিনিসের বেলায়ও এসেছে, যাদের কোনো ইচ্ছাশক্তিই নেই। ৬৯:১১ আয়াতে তা পানির কথা: লাম্মা তাগাল মা, এখানে ছাপা অনুবাদে যখন পানি কূল ছাপিয়ে সীমা ছাড়িয়ে গেল। ৫৩:১৭ আয়াতে তা দৃষ্টির কথা: মা যাগাল বাসারু ওয়া মা তাগা, দৃষ্টি বিভ্রান্ত হয়নি, সীমাও ছাড়ায়নি। ৫৫:৮ আয়াতে তা মাপজোখের কথা: আল্লা তাতগাও ফিল মীযান, যাতে তোমরা মানদণ্ডে সীমালঙ্ঘন না করো। প্রতিটি জায়গায় কোনো কিছুর একটা মাপ আছে, আর ক্রিয়াটি বোঝায় সেই মাপ পেরিয়ে যাওয়া।"
          },
          {
            "en": "Applied to a person, the same picture becomes a moral one. 96:6 and 96:7 say that man transgresses because he sees himself self-sufficient, and earlier in this surah, at 79:17, the verb is used of Pharaoh, a verse cited here only by its place. None of the commentaries fetched for 79:37 draws these lines. They are this article's own reading of the printed verse texts, and nothing in them is attributed to a commentator. What the commentators did do on this verse was say which limit the transgressor went past, and how far beyond it he went.",
            "bn": "মানুষের বেলায় এলে একই ছবি নৈতিক রূপ নেয়। ৯৬:৬ ও ৯৬:৭ আয়াত বলে, মানুষ সীমালঙ্ঘন করে, কারণ সে নিজেকে অভাবমুক্ত মনে করে। এ সূরাতেই আগে ৭৯:১৭ আয়াতে ক্রিয়াটি এসেছে ফেরাউনের বেলায়। সে আয়াতের কথা এখানে শুধু জায়গাটা দেখিয়ে রাখা হলো। ৭৯:৩৭ আয়াতের জন্য আনা কোনো তাফসীর এই যোগসূত্রগুলো টানেনি। এগুলো ছাপা আয়াতগুলো থেকে এ লেখার নিজের পাঠ, কোনো তাফসীরকারের নামে কিছু চাপানো হচ্ছে না। তাফসীরকারেরা এ আয়াতে যা করেছেন তা হলো, সীমালঙ্ঘনকারী কোন সীমা পেরিয়েছিল আর কতদূর গিয়েছিল, সেটা বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Insolent, Disobedient, Too Proud",
          "bn": "ঔদ্ধত্য, নাফরমানি, অহংকার"
        },
        "p": [
          {
            "en": "At-Tabari's gloss gives three verbs where the verse has one. Fa-amma man 'ata 'ala rabbihi, as for whoever was insolent towards his Lord; wa 'asahu, and disobeyed Him; wa istakbara 'an 'ibadatihi, and was too proud to worship Him. Every clause is aimed at the Lord. The insolence is towards Him, the disobedience is of Him, and the pride is a refusal of His worship. On at-Tabari's wording, tagha is not excess in the abstract. It is a stance taken against Allah, stated three ways in a single sentence. In his hands the verse's one word becomes a portrait of a servant turned against his Lord.",
            "bn": "আয়াতে ক্রিয়া একটি, তাবারীর ব্যাখ্যায় তিনটি। ফা-আম্মা মান আতা আলা রাব্বিহি: যে তার রবের প্রতি ঔদ্ধত্য দেখিয়েছিল। ওয়া আসাহু: আর তাঁর নাফরমানি করেছিল। ওয়াসতাকবারা আন ইবাদাতিহি: আর অহংকারে তাঁর ইবাদত থেকে দূরে থেকেছিল। প্রতিটি অংশেই কাজটির লক্ষ্য রব। ঔদ্ধত্য তাঁর প্রতি, নাফরমানি তাঁর হুকুমের, আর অহংকার মানে তাঁর ইবাদতকে প্রত্যাখ্যান। তাবারীর কথায় তাগা তাই নিছক বাড়াবাড়ি নয়। এ হলো আল্লাহর বিরুদ্ধে নেওয়া একটা অবস্থান, যা তিনি একই বাক্যে তিনভাবে বলেছেন। আয়াতের একটি শব্দ তাঁর হাতে হয়ে ওঠে রবের বিরুদ্ধে ঘুরে দাঁড়ানো এক বান্দার ছোট্ট ছবি।"
          },
          {
            "en": "He then supports the gloss with one early voice. Through two chains that meet at Ibn Abi Najih, one passing through 'Isa and the other through Warqa', he relays Mujahid on the word tagha: qala 'asa, he said, he disobeyed. Mujahid's gloss is a single word, and it is the middle one of at-Tabari's three verbs. At-Tabari does not set Mujahid against his own reading. He places the single word beside it as support, so that in his entry the core of the transgression is disobedience, with insolence and pride named alongside it.",
            "bn": "এরপর তিনি ব্যাখ্যাটির পক্ষে পূর্বসূরিদের একজনের কথা আনেন। দুটি সনদে, যার একটি ঈসার মাধ্যমে আর অন্যটি ওয়ারকার মাধ্যমে এসে ইবন আবী নাজীহ-এ মিলেছে, তিনি তাগা শব্দ নিয়ে মুজাহিদের কথা বর্ণনা করেন: কালা আসা, তিনি বললেন, নাফরমানি করেছিল। মুজাহিদের ব্যাখ্যা একটিমাত্র শব্দ, আর সেটাই তাবারীর তিনটি ক্রিয়ার মাঝেরটি। তাবারী মুজাহিদকে নিজের পাঠের বিপরীতে দাঁড় করাননি। বরং শব্দটিকে সমর্থন হিসেবে পাশে রেখেছেন। ফলে তাঁর আলোচনায় সীমালঙ্ঘনের মূলে আছে নাফরমানি, আর তার পাশে নাম এসেছে ঔদ্ধত্য ও অহংকারের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boundary Allah Drew",
          "bn": "আল্লাহর টানা সীমারেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes 79:37 and 79:38 together and glosses them with one phrase: ay tajawaza al-hadd fi al-'isyan, meaning he went beyond the limit in disobedience. The key noun is al-hadd, the limit. His phrase keeps Mujahid's disobedience, 'isyan, and adds a measure to it: the transgressor is not simply one who disobeyed, but one whose disobedience went past a line. Al-Qurtubi does not say at this verse where that line runs. His gloss marks only that there is a line, and that the man of this verse crossed it. He adds no separate gloss here for the second act in 79:38, which he quotes beside it.",
            "bn": "কুরতুবী ৭৯:৩৭ ও ৭৯:৩৮ আয়াত একসঙ্গে উদ্ধৃত করে একটিমাত্র বাক্যাংশে ব্যাখ্যা দেন: আই তাজাওয়াযাল হাদ্দা ফিল ইসইয়ান, অর্থাৎ নাফরমানিতে সে সীমা ছাড়িয়ে গিয়েছিল। মূল শব্দ আল-হাদ্দ, সীমা। মুজাহিদের নাফরমানি, ইসইয়ান, তাঁর কথায় রয়ে গেছে, তবে সঙ্গে যোগ হয়েছে একটা মাপ। সীমালঙ্ঘনকারী শুধু নাফরমানি করেনি, তার নাফরমানি একটা রেখা পার হয়ে গেছে। রেখাটা ঠিক কোথায়, কুরতুবী এ আয়াতে তা বলেন না। তাঁর ব্যাখ্যা শুধু জানায় যে রেখা একটা আছে, আর এ আয়াতের মানুষটি তা পার হয়েছে। ৭৯:৩৮ আয়াতের দ্বিতীয় কাজটি তিনি পাশে উদ্ধৃত করেন, কিন্তু এখানে তার আলাদা ব্যাখ্যা দেন না।"
          },
          {
            "en": "As-Sa'di begins from almost the same words, jawaza al-hadd, he went beyond the limit, and then says how: bi-an tajarra'a 'ala al-ma'asi al-kibar, by daring to commit the major sins, wa lam yaqtasir 'ala ma haddahu Allah, and not keeping within what Allah had set as a limit. The verb haddahu shares its root with al-hadd, so in his sentence the limit has an author: it is a boundary Allah drew. His measure is the most specific of the glosses fetched here. It names a kind of deed, major sins, and the attitude behind it, daring.",
            "bn": "সা'দী শুরু করেন প্রায় একই কথায়: জাওয়াযাল হাদ্দ, সে সীমা ছাড়িয়ে গেল। তারপর বলেন কীভাবে: বি-আন তাজাররাআ আলাল মাআসিল কিবার, বড় বড় গুনাহে দুঃসাহস দেখিয়ে, ওয়া লাম ইয়াকতাসির আলা মা হাদ্দাহুল্লাহ, আর আল্লাহ যে সীমা বেঁধে দিয়েছেন তার ভেতরে না থেকে। হাদ্দাহু ক্রিয়া আর আল-হাদ্দ একই ধাতু থেকে। তাই তাঁর বাক্যে সীমার একজন রচয়িতা আছেন: এ সীমারেখা আল্লাহর টানা। এখানে আনা ব্যাখ্যাগুলোর মধ্যে তাঁর মাপটাই সবচেয়ে নির্দিষ্ট। তিনি কাজের ধরন বলেন, কবীরা গুনাহ, আর তার পেছনের মনোভাবও বলেন, দুঃসাহস।"
          },
          {
            "en": "Read together, the two glosses differ in what they count as past the limit. Al-Qurtubi speaks of disobedience in general, 'isyan, and lets the noun hadd carry the measure. As-Sa'di narrows it to al-ma'asi al-kibar, the major sins, and adds the inner attitude, tajarra'a, he dared. Neither text says the other is wrong, and this article does not set one against the other. What they share is the picture of a boundary that was there to be kept, and of a person who stepped past it rather than stopping at it.",
            "bn": "দুটি ব্যাখ্যা একসঙ্গে পড়লে দেখা যায়, কোনটাকে সীমা পেরোনো ধরা হবে, সেখানে দুজনের মাপ আলাদা। কুরতুবী সাধারণভাবে নাফরমানির কথা বলেন, ইসইয়ান, আর মাপের ভারটা ছেড়ে দেন হাদ্দ শব্দের উপর। সা'দী তা সরু করে আনেন আল-মাআসিল কিবার, অর্থাৎ কবীরা গুনাহ পর্যন্ত, আর যোগ করেন ভেতরের মনোভাব: তাজাররাআ, সে দুঃসাহস দেখাল। কোনো লেখাই অন্যটিকে ভুল বলে না, এ লেখাও একটিকে অন্যটির বিপরীতে দাঁড় করাচ্ছে না। দুজনের মিল এই ছবিতে: একটা সীমা ছিল যা মেনে চলার কথা, আর একজন মানুষ সেখানে না থেমে তা পেরিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Disbelief to Major Sins",
          "bn": "কুফর থেকে কবীরা গুনাহ পর্যন্ত"
        },
        "p": [
          {
            "en": "Al-Baghawi's entry places the transgression elsewhere. After quoting the verse he adds two words: fi kufrihi, in his disbelief. On his reading, tagha describes a disbeliever going to excess in disbelief itself. Ibn Kathir's Arabic gloss is three words, ay tamarrada wa 'ata: that is, he rebelled and was insolent, sharing the verb 'ata with at-Tabari. The Bengali commentary Ahsanul Bayaan joins two of the readings in one footnote: he went beyond the limit in disbelief and in disobedience. It holds al-Baghawi's word and Mujahid's word together without choosing between them.",
            "bn": "বাগাভীর ব্যাখ্যা সীমালঙ্ঘনকে রাখে অন্য জায়গায়। আয়াতটি উদ্ধৃত করে তিনি দুটি শব্দ যোগ করেন: ফী কুফরিহি, তার কুফরিতে। তাঁর পাঠে তাগা মানে একজন কাফির কুফরিতেই বাড়াবাড়ি করেছে। ইবন কাসীরের আরবি ব্যাখ্যা তিনটি শব্দের: আই তামাররাদা ওয়া আতা, অর্থাৎ সে বিদ্রোহ করেছিল আর ঔদ্ধত্য দেখিয়েছিল। আতা ক্রিয়াটি তাবারীর ব্যাখ্যাতেও আছে। বাংলা তাফসীর আহসানুল বায়ান একই টীকায় দুটি পাঠকে জুড়ে দেয়: 'কুফরী এবং অবাধ্যতায় সীমা ছাড়িয়ে গেছে।' বাগাভীর শব্দ আর মুজাহিদের শব্দ সেখানে পাশাপাশি থাকে, কোনোটাকে বেছে নেওয়া হয় না।"
          },
          {
            "en": "Set side by side, the glosses name a range rather than a single point. At one end stands al-Baghawi's disbelief. Towards the other stand as-Sa'di's daring of the major sins and al-Qurtubi's disobedience past the limit, with Mujahid's single word, disobeyed, and the insolence and pride of at-Tabari and Ibn Kathir in between. The texts do not argue with one another, and none of them says at this verse whether the portrait reaches a believer who sins gravely. This article reports the range as it stands, takes no side on that question, and settles none of it.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা বিন্দু নয়, একটা বিস্তার চোখে পড়ে। এক প্রান্তে বাগাভীর কুফর। অন্য দিকে সা'দীর কবীরা গুনাহে দুঃসাহস আর কুরতুবীর সীমা ছাড়ানো নাফরমানি। মাঝখানে মুজাহিদের একটিমাত্র শব্দ, নাফরমানি করেছিল, আর তাবারী ও ইবন কাসীরের ঔদ্ধত্য ও অহংকার। লেখাগুলো একে অপরের সঙ্গে তর্ক করে না। আর গুরুতর গুনাহে জড়ানো কোনো মুমিন এ ছবির ভেতরে পড়েন কি না, এ আয়াতে তাঁদের কেউ সে কথা বলেননি। এ লেখা বিস্তারটা যেমন আছে তেমনই জানাল। ওই প্রশ্নে কোনো পক্ষ নিচ্ছে না, আর কোনো মীমাংসাও টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Given Without Chains",
          "bn": "সনদহীন দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a report about whom the verse concerns, introduced with qila, it was said: it came down about an-Nadr and his son al-Harith, and it is general for every disbeliever who preferred the life of this world to the Hereafter. He gives no chain and names no one who said it. It was not confirmed as an established cause of revelation on any page fetched for this verse, so nothing in this article rests on it. The same sentence that names the two men also turns at once away from them, to everyone who fits the description.",
            "bn": "কুরতুবী আয়াতটি কাকে নিয়ে, সে বিষয়ে একটি বর্ণনা আনেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে: এটি নাযিল হয়েছিল নাদর ও তার ছেলে হারিসকে নিয়ে, আর এটি এমন প্রত্যেক কাফিরের জন্য প্রযোজ্য, যে আখিরাতের উপর দুনিয়ার জীবনকে প্রাধান্য দিয়েছে। তিনি কোনো সনদ দেন না, কে বলেছেন তাও জানান না। এ আয়াতের জন্য দেখা কোনো পাতায় একে প্রতিষ্ঠিত শানে নুযূল হিসেবে নিশ্চিত পাওয়া যায়নি। তাই এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। যে বাক্য দুজনের নাম নেয়, সেই বাক্যই সঙ্গে সঙ্গে তাদের ছাড়িয়ে যায় সেই প্রত্যেকের দিকে, যার সঙ্গে বর্ণনাটা মেলে।"
          },
          {
            "en": "He also relays, with ruwiya, it is reported, and again without a chain, a short saying of Yahya ibn Abi Kathir that applies the verb tagha to indulgence at a single meal. It is Yahya's own saying, not a word of the Prophet ﷺ, and al-Qurtubi adds no comment to it. This article notes that al-Qurtubi cites it at this verse and builds nothing on it, neither a ruling nor a reflection. Like the report about the two men, it is left where al-Qurtubi placed it, and the reading of the verse here rests on the glosses set out above.",
            "bn": "রুউইয়া, অর্থাৎ বর্ণিত আছে, এ কথা বলে এবং এবারও কোনো সনদ ছাড়া কুরতুবী ইয়াহইয়া ইবন আবী কাসীরের একটি ছোট উক্তি আনেন, যেখানে তাগা ক্রিয়াটিকে এক বেলার খাবারে বিলাসিতার সঙ্গে জোড়া হয়েছে। এটি ইয়াহইয়ার নিজের কথা, নবী ﷺ-এর বাণী নয়, আর কুরতুবী এর সঙ্গে কোনো মন্তব্যও জোড়েননি। এ লেখা শুধু জানিয়ে রাখছে যে কুরতুবী এ আয়াতে কথাটি এনেছেন। এর উপর কোনো বিধান বা উপদেশ দাঁড় করানো হচ্ছে না। ওই দুজনের বর্ণনার মতো এটিও রইল কুরতুবী যেখানে রেখেছেন সেখানেই। এখানে আয়াতের পাঠ দাঁড়িয়ে আছে উপরের ব্যাখ্যাগুলোর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A State Described, No One Named",
          "bn": "ছবি আছে, নাম নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and this article quotes none. It rests instead on the three words and on the glosses fetched for them. The verse is drawn in the third person and in general terms: man tagha, whoever transgressed. Even where al-Qurtubi relays two names, the same sentence widens to every disbeliever who preferred this world, and the verse itself names no one at all. What it describes is a state and a direction, carried by one past-tense verb and completed by the two verses that follow it, which supply the second act and the end.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। এ লেখা দাঁড়িয়ে আছে আয়াতের তিনটি শব্দ আর সেগুলোর জন্য আনা ব্যাখ্যার উপর। আয়াতটি বলা হয়েছে নাম পুরুষে, সাধারণ ভাষায়: মান তাগা, যে-ই সীমালঙ্ঘন করেছিল। কুরতুবী যেখানে দুজনের নাম আনেন, সেখানেও একই বাক্য ছড়িয়ে যায় দুনিয়াকে প্রাধান্য দেওয়া প্রত্যেক কাফিরের দিকে। আর আয়াত নিজে কারও নাম নেয় না। এ আয়াত বর্ণনা করে একটা অবস্থা আর একটা গতিপথ। তা বহন করে একটিমাত্র অতীত কালের ক্রিয়া, আর পূর্ণ হয় পরের দুটি আয়াতে, যেখানে আসে দ্বিতীয় কাজটি এবং শেষ পরিণতি।"
          },
          {
            "en": "That needs saying plainly. The verse describes what it describes: a transgressor seen from the Day of Reckoning. It names no living person and no community, and it licenses nothing against anyone, neither a verdict on a neighbour's faith nor a label for a group. The commentators place the word at different points, from disbelief to major sins, and that very range is a reason for care. A reader who uses the verse to sort other people has turned a warning addressed to himself into a judgement he was never given the right to pass.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: হিসাবের দিন থেকে দেখা এক সীমালঙ্ঘনকারী। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের নাম এতে নেই। কারও বিরুদ্ধে কোনো কিছুর অনুমতিও এটি দেয় না। প্রতিবেশীর ঈমান নিয়ে রায় দেওয়ার অনুমতি নয়, কোনো দলের গায়ে তকমা লাগানোরও নয়। তাফসীরকারেরা শব্দটাকে রেখেছেন ভিন্ন ভিন্ন জায়গায়, কুফর থেকে কবীরা গুনাহ পর্যন্ত। এই বিস্তার নিজেই সাবধান হওয়ার কারণ। যে পাঠক এ আয়াত দিয়ে অন্যদের ভাগ করে, সে নিজের জন্য আসা সতর্কবাণীকে বানিয়ে ফেলে এমন এক রায়, যা দেওয়ার অধিকার তাকে কখনো দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where My Own Line Runs",
          "bn": "আমার নিজের সীমারেখা কোথায়"
        },
        "p": [
          {
            "en": "Read as a mirror, the glosses hand the reader several questions to put to himself. As-Sa'di speaks of a limit that Allah set and of not stopping at it; at-Tabari speaks of insolence, disobedience and pride towards one's Lord; Mujahid's single word, disobeyed, is the plainest of all. None of these needs a throne or an army. Each can happen in an ordinary week, in what one does with money, speech, time or a command one already knows, and each can be noticed by the one doing it long before anyone else sees it.",
            "bn": "আয়নার মতো করে পড়লে ব্যাখ্যাগুলো পাঠকের হাতে কয়েকটা প্রশ্ন তুলে দেয়, যা তাকে নিজেকেই করতে হবে। সা'দী বলেন আল্লাহর বেঁধে দেওয়া সীমার কথা, আর সেখানে না থামার কথা। তাবারী বলেন রবের প্রতি ঔদ্ধত্য, নাফরমানি আর অহংকারের কথা। মুজাহিদের একটিমাত্র শব্দ, নাফরমানি করেছিল, সবচেয়ে সাদামাটা। এর কোনোটার জন্য সিংহাসন বা সেনাবাহিনী লাগে না। সাধারণ যেকোনো সপ্তাহেই এসব ঘটতে পারে: টাকাপয়সায়, কথায়, সময়ে, কিংবা জানা কোনো হুকুমের বেলায়। আর অন্য কেউ দেখার অনেক আগেই যে করছে সে নিজে তা টের পেতে পারে।"
          },
          {
            "en": "The past tense of tagha also leaves something open for whoever hears it now. It describes a life looked back on from a Day that has not yet come for the reader, so the life he is living is still unfinished and can still change course. The next verse adds the second act, preferring the life of this world, and the one after it names the end. Between the first verb and that end lies every choice still open to the listener, and the verse leaves those choices with him rather than with anyone watching him.",
            "bn": "তাগা ক্রিয়ার অতীত কাল আজকের শ্রোতার জন্য একটা পথও খোলা রাখে। এটি বর্ণনা করে এমন এক জীবন, যার দিকে পেছন ফিরে তাকানো হচ্ছে এমন এক দিন থেকে, যা পাঠকের জন্য এখনো আসেনি। তাই পাঠক যে জীবন যাপন করছে তা এখনো অসমাপ্ত, এখনো তার মোড় ঘোরানো যায়। পরের আয়াত যোগ করে দ্বিতীয় কাজটি, দুনিয়ার জীবনকে প্রাধান্য দেওয়া, আর তার পরেরটি জানায় শেষ পরিণতি। প্রথম ক্রিয়া আর সেই পরিণতির মাঝখানে আছে শ্রোতার সামনে খোলা প্রতিটি সিদ্ধান্ত। আয়াত সেই সিদ্ধান্তগুলো তার হাতেই রেখে যায়, তার দিকে তাকিয়ে থাকা অন্য কারও হাতে নয়।"
          }
        ]
      }
    ]
  },
  "79:39": {
    "sections": [
      {
        "h": {
          "en": "The Answer Fa-Amma Awaited",
          "bn": "ফা-আম্মা যে জবাবের অপেক্ষায়"
        },
        "p": [
          {
            "en": "Fa-inna al-jahima hiya al-ma'wa: then indeed the Blaze, it is the abode. The verse is four Arabic words long, and it is not a sentence that stands on its own. Two verses earlier, fa-amma man tagha, so as for the one who transgressed, opened a condition, and 79:38 added a second act, wa athara al-hayata ad-dunya, and preferred the life of this world. This verse is the answer that condition was waiting for, and its opening fa is the link that ties the answer back to it.",
            "bn": "ফাইন্নাল জাহীমা হিয়াল মা'ওয়া: তবে নিশ্চয়ই জাহীম, সেটাই আবাস। আয়াতটি মাত্র চারটি আরবি শব্দের, আর একা দাঁড়িয়ে থাকা পূর্ণ বাক্য এটি নয়। দুই আয়াত আগে ফাআম্মা মান তাগা, অর্থাৎ যে সীমালঙ্ঘন করেছে, এই কথায় একটা শর্ত খোলা হয়েছিল। ৭৯:৩৮ আয়াত তাতে দ্বিতীয় কাজটি যোগ করে: ওয়া আছারাল হায়াতাদ দুনইয়া, আর সে দুনিয়ার জীবনকে প্রাধান্য দিয়েছে। সেই শর্ত যে জবাবের অপেক্ষায় ছিল, এ আয়াত সেই জবাব। শুরুর ফা অক্ষরটিই জবাবকে শর্তের সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, which treats 79:37 to 79:39 as one passage, counts what comes before this verse as the two marks of the people of the Fire. The first is that, instead of remaining loyal to Allah and His Messenger ﷺ and following their commands, they take the line of rejection and rebellion. The second is that they prefer the life of this world to that of the Hereafter. Those who carry both marks, it says, will have the Blazing Fire, that is Hell, as their abode. The two earlier verses are read here only as the setting.",
            "bn": "মাআরিফুল কুরআন ৭৯:৩৭ থেকে ৭৯:৩৯ পর্যন্ত একটি অংশ হিসেবে আলোচনা করে। এ আয়াতের আগের কথাগুলোকে সে গোনে জাহান্নামবাসীদের দুটি চিহ্ন হিসেবে। প্রথমটি হলো, আল্লাহ ও তাঁর রাসূল ﷺ-এর প্রতি অনুগত থেকে তাঁদের হুকুম মানার বদলে তারা প্রত্যাখ্যান আর বিদ্রোহের পথ ধরে। দ্বিতীয়টি হলো, তারা পরকালের চেয়ে দুনিয়ার জীবনকে বেশি পছন্দ করে। মাআরিফ বলে, যাদের মধ্যে এই দুই চিহ্ন আছে, জ্বলন্ত আগুন অর্থাৎ জাহান্নামই হবে তাদের আবাস। আগের দুই আয়াত এখানে শুধু প্রেক্ষাপট হিসেবে পড়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "An Article Doing a Pronoun's Work",
          "bn": "সর্বনামের জায়গায় আলিফ-লাম"
        },
        "p": [
          {
            "en": "The English printed with the verse here reads Hellfire will be [his] refuge, and the brackets are honest: the Arabic has no separate word for his. It says al-ma'wa, the abode, with the definite article and nothing more. Al-Qurtubi addresses exactly this gap. His whole comment on the verse is two short clauses: ay ma'wahu, meaning his abode; wa-l-alif wa-l-lam badal min al-ha', and the alif and lam stand in place of the ha'. The ha' is the attached pronoun his, and on his reading the article al- is doing that pronoun's work.",
            "bn": "এখানে আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে his শব্দটি বন্ধনীর ভেতরে রাখা হয়েছে, আর বন্ধনীটা সৎ। আরবিতে 'তার' বোঝাতে আলাদা কোনো শব্দ নেই। আছে শুধু আল-মা'ওয়া, নির্দিষ্টবাচক আল সহ 'আবাস', এর বেশি কিছু নয়। কুরতুবী ঠিক এই ফাঁকটার কথাই বলেন। আয়াতের উপর তাঁর পুরো মন্তব্য দুটি ছোট বাক্যাংশ: আই মা'ওয়াহু, অর্থাৎ তার আবাস; ওয়াল আলিফু ওয়াল লামু বাদালুন মিনাল হা, আর আলিফ-লাম এসেছে হা-এর বদলে। এই হা হলো শব্দের সঙ্গে জোড়া সর্বনাম 'তার'। তাঁর পাঠে আল নিজেই সেই সর্বনামের কাজ করছে।"
          },
          {
            "en": "So the definite word is not a general statement that Hell is a refuge for people at large. It points back to one person, the one drawn in 79:37 and 79:38, and says his abode is the Blaze. The Bengali translation printed here supplies tar, his, as al-Qurtubi does. As-Sa'di reaches the same place by another route: right after quoting the verse he adds lahu, for him, before his gloss begins. The two commentators fill the one gap in the wording, each in his own way, and both fill it with the same person.",
            "bn": "তাই নির্দিষ্টবাচক শব্দটি সাধারণভাবে সব মানুষের জন্য জাহান্নামকে আশ্রয় বলছে না। শব্দটি পেছনে ফিরে ইঙ্গিত করে একজনের দিকে, ৭৯:৩৭ ও ৭৯:৩৮ আয়াতে যার ছবি আঁকা হয়েছে। বলছে, তার আবাস জাহীম। এখানে ছাপা বাংলা অনুবাদও কুরতুবীর মতো 'তার' শব্দটি বসিয়ে দিয়েছে: জাহান্নামই হবে তার আবাসস্থল। সা'দী একই জায়গায় পৌঁছান অন্য পথে। আয়াত উদ্ধৃত করেই তিনি ব্যাখ্যার আগে জুড়ে দেন লাহু, অর্থাৎ তার জন্য। শব্দের একটিমাত্র ফাঁক দুই তাফসীরকার নিজ নিজ ভঙ্গিতে পূরণ করেন, আর দুজনেই পূরণ করেন একই মানুষ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwelling, Abode and Destination",
          "bn": "মনজিল, মা'ওয়া, মাসীর"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is the longest of the Arabic ones fetched for this verse, and it still fits in one sentence. He first names the place: nar Allah allati ismuha al-jahim, the Fire of Allah whose name is al-Jahim. The word in the verse is treated as a name, the name of that Fire. Then he unfolds al-ma'wa into three nouns: hiya manziluhu wa ma'wahu, it is his dwelling and his abode, wa masiruhu alladhi yasiru ilayhi yawm al-qiyama, and his destination, which he comes to on the Day of Resurrection.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা আরবি তাফসীরগুলোর মধ্যে তাবারীর ব্যাখ্যাই সবচেয়ে দীর্ঘ, তবু তা একটি বাক্যেই শেষ। প্রথমে তিনি জায়গাটির পরিচয় দেন: নারুল্লাহিল্লাতী ইসমুহাল জাহীম, আল্লাহর সেই আগুন, যার নাম জাহীম। অর্থাৎ আয়াতের শব্দটিকে তিনি নাম হিসেবে পড়েন, সেই আগুনের নাম। তারপর আল-মা'ওয়াকে তিনি খুলে বলেন তিনটি বিশেষ্যে: হিয়া মানযিলুহু ওয়া মা'ওয়াহু, সেটাই তার মনজিল ও তার আবাস; ওয়া মাসীরুহুল্লাযী ইয়াসীরু ইলাইহি ইয়াওমাল কিয়ামাহ, আর তার গন্তব্য, কিয়ামতের দিন যেখানে সে গিয়ে পৌঁছাবে।"
          },
          {
            "en": "The three nouns do not repeat one another. The first two name a place where he stays; the second is the verse's own word, now with the pronoun spelled out, just as al-Qurtubi said it should be read. The third adds movement and time: a place arrived at, and arrived at on a named day. At-Tabari's last phrase also answers a question the verse leaves open, namely when. The verse has no verb and no tense; it says only that the Blaze is the abode. At-Tabari places the arrival on the Day of Resurrection, the Day the surrounding verses describe.",
            "bn": "তিনটি বিশেষ্য একই কথার পুনরাবৃত্তি নয়। প্রথম দুটি এমন জায়গার নাম, যেখানে সে থাকবে। দ্বিতীয়টি আয়াতেরই শব্দ, এবার সর্বনামটা স্পষ্ট করে বলা, ঠিক যেভাবে কুরতুবী পড়তে বলেছিলেন। তৃতীয়টি যোগ করে চলা আর সময়: এমন জায়গা, যেখানে গিয়ে পৌঁছাতে হয়, আর পৌঁছাতে হয় নির্দিষ্ট এক দিনে। তাবারীর শেষ বাক্যাংশ আয়াতের খোলা রাখা একটি প্রশ্নেরও জবাব দেয়: কখন? আয়াতে কোনো ক্রিয়া নেই, কাল নেই। শুধু বলা হয়েছে, জাহীমই আবাস। তাবারী পৌঁছানোর সময় বেঁধে দেন কিয়ামতের দিনে, আশপাশের আয়াতগুলো যে দিনের বর্ণনা দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Residence Tied to a Condition",
          "bn": "অবস্থার সঙ্গে বাঁধা ঠিকানা"
        },
        "p": [
          {
            "en": "As-Sa'di uses two other nouns: al-maqarr wa-l-maskan, the place of settling and the place of living. Then comes the phrase that shapes how the passage is read: li-man hadhihi haluhu, for whoever this is his condition. He does not say for a certain man, or for a certain people. He says for whoever is in this state, the state 79:37 and 79:38 have just drawn. On his wording the verse attaches the abode to a condition, and whoever is in that condition falls under it, without the verse naming any of them.",
            "bn": "সা'দী ব্যবহার করেন আরও দুটি বিশেষ্য: আল-মাকাররু ওয়াল মাসকান, স্থির হয়ে থাকার জায়গা আর বসবাসের জায়গা। তারপর আসে সেই বাক্যাংশ, যা পুরো অংশটি পড়ার ধরন ঠিক করে দেয়: লিমান হাযিহী হালুহু, যার অবস্থা এমন, তার জন্য। তিনি বলেন না, অমুক লোকের জন্য, বা অমুক জাতির জন্য। তিনি বলেন, যে এই অবস্থায় আছে, তার জন্য। অবস্থাটা সেটাই, যার ছবি ৭৯:৩৭ ও ৭৯:৩৮ আয়াত এইমাত্র এঁকেছে। তাঁর ভাষায় আয়াতটি আবাসকে বেঁধে দেয় একটা অবস্থার সঙ্গে। যে সেই অবস্থায় থাকবে, সে-ই এর আওতায় পড়বে, অথচ আয়াত কারও নাম নেয় না।"
          },
          {
            "en": "The Muyassar takes 79:37 to 79:39 in one sentence and words the condition its own way: as for whoever rebelled against Allah's command, tamarrada 'ala amr Allah, and preferred the life of this world to the Hereafter, fa-inna masirahu ila an-nar, then his destination is the Fire. Two things in that sentence are worth noticing. The transgression of tagha is measured against Allah's command, not against some loose idea of excess. And where the verse says al-jahim, the Muyassar says simply an-nar, the Fire, the plain word at-Tabari also used when he named it.",
            "bn": "মুয়াসসার ৭৯:৩৭ থেকে ৭৯:৩৯ পর্যন্ত একটি বাক্যে বলে, আর অবস্থাটা নিজের মতো করে প্রকাশ করে: যে আল্লাহর হুকুমের বিরুদ্ধে বিদ্রোহ করেছে, তামাররাদা আলা আমরিল্লাহ, আর আখিরাতের উপর দুনিয়ার জীবনকে প্রাধান্য দিয়েছে, ফাইন্না মাসীরাহু ইলান নার, তার গন্তব্য আগুন। এ বাক্যে দুটি জিনিস খেয়াল করার মতো। তাগা শব্দের সীমালঙ্ঘন মাপা হয়েছে আল্লাহর হুকুম দিয়ে, বাড়াবাড়ির কোনো ঢিলেঢালা ধারণা দিয়ে নয়। আর আয়াতে যেখানে আল-জাহীম, মুয়াসসার সেখানে সোজা বলে আন-নার, আগুন। তাবারীও জাহীমের পরিচয় দিতে এই সাদামাটা শব্দটিই ব্যবহার করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Zaqqum and Hamim in One Line",
          "bn": "এক বাক্যে যাক্কুম ও হামীম"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic comment is a single sentence, and it is the only one fetched here that says what the abode holds. Fa-inna masirahu ila al-jahim, his destination is the Blaze; wa inna mat'amahu min az-zaqqum, and his food is from Zaqqum; wa mashrabahu min al-hamim, and his drink is from Hamim. The abridged English edition, which treats 79:34 to 79:43 together, keeps the same three parts: his final destination will be Hell, his food will be from the tree of Zaqqum, and his drink will be from Hamim.",
            "bn": "ইবন কাসীরের আরবি মন্তব্য একটিমাত্র বাক্য। এখানে সংগ্রহ করা তাফসীরগুলোর মধ্যে কেবল এটিই বলে, সেই আবাসে কী আছে। ফাইন্না মাসীরাহু ইলাল জাহীম, তার গন্তব্য জাহীম; ওয়া ইন্না মাত'আমাহু মিনায যাক্কুম, তার খাবার যাক্কুম থেকে; ওয়া মাশরাবাহু মিনাল হামীম, আর তার পানীয় হামীম থেকে। ইংরেজি সংক্ষিপ্ত সংস্করণ ৭৯:৩৪ থেকে ৭৯:৪৩ পর্যন্ত একসঙ্গে আলোচনা করে, আর সেখানেও এই তিনটি অংশই আছে: তার শেষ গন্তব্য জাহান্নাম, তার খাবার যাক্কুম গাছ থেকে, আর তার পানীয় হামীম থেকে।"
          },
          {
            "en": "Ibn Kathir gives no verse references for Zaqqum or Hamim at this place, and this article adds none from memory; it reports his sentence as he wrote it. His wording also shows how he hears al-ma'wa. Like at-Tabari and the Muyassar, he renders it with masir, destination, a word that looks towards an end that is reached. Three of the six Arabic texts fetched thus meet on one noun. Al-Baghawi, the sixth, gives no gloss at all here: his entry for the verse repeats its words, fa-inna al-jahima hiya al-ma'wa, and goes no further.",
            "bn": "যাক্কুম বা হামীমের জন্য ইবন কাসীর এখানে কোনো আয়াতের উল্লেখ দেননি, আর এ লেখাও স্মৃতি থেকে কোনো উল্লেখ জুড়ছে না। তাঁর বাক্য যেমন লিখেছেন, তেমনই তুলে ধরা হলো। তাঁর শব্দ থেকে এটাও বোঝা যায়, আল-মা'ওয়াকে তিনি কীভাবে শোনেন। তাবারী ও মুয়াসসারের মতো তিনিও একে বলেন মাসীর, গন্তব্য, এমন শব্দ যার চোখ শেষ ঠিকানার দিকে। ফলে সংগ্রহ করা ছয়টি আরবি তাফসীরের তিনটি একই বিশেষ্যে এসে মেলে। ষষ্ঠটি বাগাভী, এখানে তিনি কোনো ব্যাখ্যাই দেননি। আয়াতের জন্য তাঁর লেখায় শুধু আয়াতটিই আছে, ফাইন্নাল জাহীমা হিয়াল মা'ওয়া, এর বেশি কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Glosses Without a Quarrel",
          "bn": "ছয় ব্যাখ্যা, কোনো বিরোধ নেই"
        },
        "p": [
          {
            "en": "Set side by side, the glosses fetched for this verse do not disagree. Each takes al-jahim as the Fire and al-ma'wa as the place where the transgressor ends up and stays. What differs is the angle of the noun each one reaches for. Al-Qurtubi spells out the missing pronoun. At-Tabari gives a dwelling, an abode and a destination, and dates the arrival. As-Sa'di gives a settling place and a home, and ties them to a condition. The Muyassar and Ibn Kathir give a destination, and Ibn Kathir adds the food and drink.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, এ আয়াতের জন্য সংগ্রহ করা ব্যাখ্যাগুলোর মধ্যে কোনো মতভেদ নেই। সবাই আল-জাহীম বলতে আগুন বোঝেন, আর আল-মা'ওয়া বলতে সেই জায়গা, যেখানে সীমালঙ্ঘনকারী শেষে গিয়ে থেকে যায়। পার্থক্য শুধু এতে যে, কে কোন বিশেষ্য বেছে নিয়েছেন। কুরতুবী না-বলা সর্বনামটা স্পষ্ট করেন। তাবারী দেন মনজিল, আবাস আর গন্তব্য, সঙ্গে পৌঁছানোর দিনটাও। সা'দী দেন স্থির হওয়ার জায়গা আর বাসস্থান, আর সেগুলো বেঁধে দেন একটা অবস্থার সঙ্গে। মুয়াসসার আর ইবন কাসীর বলেন গন্তব্য, আর ইবন কাসীর জুড়ে দেন খাবার ও পানীয়ের কথা।"
          },
          {
            "en": "No commentator here offers a second reading of the verse to be weighed against the first, so none is invented for the sake of balance. The verse is short, and the commentaries are short with it. When the condition has been drawn in full across two verses, the answer needs only four words, and the commentators found nothing in those four words that needed defending or disputing. What they did was name the place, say whose it is, and say when he reaches it. The verse leaves the rest to what came before it.",
            "bn": "এখানে কোনো তাফসীরকার আয়াতের এমন দ্বিতীয় কোনো পাঠ দেননি, যা প্রথমটির বিপরীতে মেপে দেখতে হবে। তাই ভারসাম্যের খাতিরে কোনো মতভেদ বানিয়ে নেওয়া হচ্ছে না। আয়াত ছোট, আর তাফসীরগুলোও তার সঙ্গে ছোট। দুই আয়াত জুড়ে অবস্থাটার পুরো ছবি আঁকা হয়ে গেলে জবাবের জন্য চারটি শব্দই যথেষ্ট। ওই চার শব্দে তাফসীরকারেরা এমন কিছু পাননি, যার পক্ষে যুক্তি দিতে হবে বা যা নিয়ে তর্ক করতে হবে। তাঁরা যা করেছেন তা হলো জায়গাটার নাম বলা, সেটা কার তা বলা, আর সে কখন সেখানে পৌঁছাবে তা বলা। বাকিটা আয়াত ছেড়ে দেয় আগের আয়াতগুলোর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Garden in the Same Frame",
          "bn": "একই কাঠামোয় জান্নাত"
        },
        "p": [
          {
            "en": "Two verses later the same sentence returns with one word changed: fa-inna al-jannata hiya al-ma'wa, then indeed the Garden, it is the abode. That verse has its own reflection and is only pointed to here. Ibn Kathir, in the abridged English, glosses it as his final abode, his destination and his place of return, the spacious Paradise. The frame is identical: fa-inna, the place, hiya, al-ma'wa. Only the noun for the place differs, so the two outcomes are set out in matching words, after two portraits that also match in shape.",
            "bn": "দুই আয়াত পরে একই বাক্য ফিরে আসে, বদলায় শুধু একটি শব্দ: ফাইন্নাল জান্নাতা হিয়াল মা'ওয়া, তবে নিশ্চয়ই জান্নাত, সেটাই আবাস। সে আয়াতের আলাদা আলোচনা আছে, এখানে শুধু তার দিকে ইঙ্গিত করা হলো। ইংরেজি সংক্ষিপ্ত সংস্করণে ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: তার শেষ আবাস, তার গন্তব্য, তার ফেরার জায়গা হবে প্রশস্ত জান্নাত। কাঠামো হুবহু এক: ফাইন্না, তারপর জায়গার নাম, তারপর হিয়া, তারপর আল-মা'ওয়া। আলাদা কেবল জায়গার নামটি। ফলে দুই পরিণতি বলা হয়েছে মিলিয়ে রাখা শব্দে, আর তার আগে আঁকা দুই ছবিও গড়নে মেলানো।"
          },
          {
            "en": "The pronoun hiya, it, standing between the place and the word abode, appears in both verses. No commentary fetched here remarks on it, so nothing about it is attributed. What the reader can notice, as this article's own observation, is what the shared frame does. It puts the two endings into one sentence shape, so that the whole difference falls on what was done: in 79:37 and 79:38 on one side, in 79:40 on the other. The abode is the same word for both. Which place it names follows from the life described before it.",
            "bn": "জায়গার নাম আর 'আবাস' শব্দের মাঝখানে যে সর্বনাম হিয়া, অর্থাৎ 'সেটা', দুই আয়াতেই তা আছে। এখানে সংগ্রহ করা কোনো তাফসীর এ নিয়ে কিছু বলেনি, তাই এ সম্পর্কে কারও নামে কিছু বলা হচ্ছে না। তবে পাঠক নিজেই লক্ষ করতে পারেন, আর এটা এ লেখার নিজস্ব পর্যবেক্ষণ, যে একই কাঠামো কী কাজ করে। দুই পরিণতিকে সে একই বাক্যের ছাঁচে ঢালে। ফলে পুরো পার্থক্যটা গিয়ে পড়ে মানুষটি কী করেছে তার উপর: একদিকে ৭৯:৩৭ ও ৭৯:৩৮, অন্যদিকে ৭৯:৪০। আবাস শব্দটা দুজনের জন্যই এক। কোন জায়গার নাম তাতে বসবে, তা ঠিক করে আগে বর্ণিত জীবনটা।"
          }
        ]
      },
      {
        "h": {
          "en": "A State Named, Nobody Named",
          "bn": "অবস্থার বর্ণনা, কারও নাম নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none reports a cause of revelation for it. The one narration in the long Ibn Kathir passage, the reply given when Jibril asked the Messenger of Allah ﷺ about the time of the Hour, belongs to his comment on 79:42 to 79:44, not to this verse, and it is left in its place. Nothing in this article rests on a report about the verse. It rests on the verse's four words and on the glosses fetched for it.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটিই এর নাযিলের প্রেক্ষাপট বর্ণনা করেনি। ইবন কাসীরের দীর্ঘ অংশে একটিমাত্র বর্ণনা আছে: জিবরীল (আঃ) যখন রাসূলুল্লাহ ﷺ-কে কিয়ামতের সময় সম্পর্কে জিজ্ঞেস করেছিলেন, তখনকার জবাব। সেটা ৭৯:৪২ থেকে ৭৯:৪৪ আয়াতের আলোচনার অংশ, এ আয়াতের নয়, তাই তা সেখানেই রেখে দেওয়া হলো। এ লেখার কোনো কথা আয়াত সম্পর্কিত কোনো বর্ণনার উপর দাঁড়িয়ে নেই। দাঁড়িয়ে আছে আয়াতের চারটি শব্দ আর তার জন্য সংগ্রহ করা ব্যাখ্যাগুলোর উপর।"
          },
          {
            "en": "Something more needs saying plainly. The verse describes a state and its end: one who transgressed and preferred this world, and the Fire as his abode. It names no living person and no community, and it licenses no verdict on anyone. As-Sa'di's own wording points the same way, for whoever this is his condition, and a condition lives in a heart and a record that no onlooker can read in full. The verse is a warning to be heard by the one reading it, not a label to fix on someone else.",
            "bn": "আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি একটা অবস্থা আর তার পরিণতির বর্ণনা দেয়: যে সীমালঙ্ঘন করেছে আর দুনিয়াকে প্রাধান্য দিয়েছে, আগুনই তার আবাস। আয়াত কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের নাম নেয় না, আর কারও উপর কোনো রায় দেওয়ার অনুমতিও দেয় না। সা'দীর নিজের ভাষাও সেদিকেই ইঙ্গিত করে: যার অবস্থা এমন, তার জন্য। অবস্থা থাকে মানুষের অন্তরে আর আমলনামায়, বাইরে থেকে কেউ তা পুরোপুরি পড়তে পারে না। এ আয়াত পাঠকের নিজের কানে শোনার সতর্কবাণী, অন্য কারও গায়ে সেঁটে দেওয়ার তকমা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Road Still Turns",
          "bn": "পথ যখনো ঘোরানো যায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an explains the second mark in practical terms. If such a person were to do a deed that gives comfort and pleasure in this world but punishment in the Hereafter, he would prefer the comfort and pleasure of this life to the pleasure of the next. That describes a choice, and choices are made in ordinary days. The verse's word for the end is an abode, and on at-Tabari's reading it is reached on the Day of Resurrection. Until that Day, what the verse describes is still a direction of travel.",
            "bn": "দ্বিতীয় চিহ্নটিকে মাআরিফুল কুরআন ব্যাখ্যা করে দৈনন্দিন ভাষায়। এমন মানুষের সামনে যদি এমন কোনো কাজ আসে, যা দুনিয়াতে আরাম আর মজা দেয় কিন্তু আখিরাতে শাস্তি ডেকে আনে, সে পরকালের আনন্দের চেয়ে এ জীবনের আরাম আর মজাকেই বেছে নেবে। এ হলো একটা বাছাইয়ের বর্ণনা, আর বাছাই হয় সাধারণ দিনগুলোতেই। আয়াতে পরিণতির নাম আবাস, আর তাবারীর পাঠে সেখানে পৌঁছানো হবে কিয়ামতের দিন। সেই দিন আসার আগ পর্যন্ত আয়াত যা বর্ণনা করছে, তা এখনো চলার একটা দিক মাত্র।"
          },
          {
            "en": "So the verse asks something plain of whoever hears it now. It does not ask him to picture the Fire for its own sake, or to sort other people into the two portraits. It asks him to look at his own trades between the near ease and the later account, and at whether Allah's command or his own wish settles them. The abode in 79:39 and the abode in 79:41 both still lie ahead of every reader. Which of them his choices point towards is the one question the verse leaves with him.",
            "bn": "তাই আজ যে এ আয়াত শোনে, তার কাছে আয়াতের চাওয়া খুব সাদামাটা। আগুনের ছবি শুধু কল্পনা করার জন্য কল্পনা করতে বলে না, অন্যদের দুই ছবির কোনোটায় ভাগ করে বসাতেও বলে না। বলে, নিজের লেনদেনগুলোর দিকে তাকাতে: হাতের কাছের আরাম আর পরের হিসাবের মধ্যে আমি কী বেছে নিই, আর সেই বাছাই ঠিক করে কে, আল্লাহর হুকুম, নাকি আমার নিজের ইচ্ছা। ৭৯:৩৯ আয়াতের আবাস আর ৭৯:৪১ আয়াতের আবাস, দুটোই প্রতিটি পাঠকের সামনে এখনো বাকি। তার বাছাইগুলো কোনটির দিকে মুখ করে আছে, আয়াত এই একটি প্রশ্নই তার হাতে রেখে যায়।"
          }
        ]
      }
    ]
  },
  "79:40": {
    "sections": [
      {
        "h": {
          "en": "Nine Words for the Other Path",
          "bn": "অন্য পথের নয়টি শব্দ"
        },
        "p": [
          {
            "en": "Wa-amma man khafa maqama rabbihi wa naha an-nafsa 'ani-l-hawa: but as for the one who feared the standing of his Lord and forbade the self its desire. The verse is nine Arabic words long and holds two clauses joined by wa, and. The first names a fear; the second names an act of restraint. Neither clause completes the sentence. Wa-amma opens a condition, and its answer comes in 79:41, the verse that follows, which this article leaves to its own place.",
            "bn": "ওয়া আম্মা মান খাফা মাকামা রাব্বিহী ওয়া নাহান নাফসা আনিল হাওয়া: আর যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে এবং নিজের মনকে তার কামনা থেকে বিরত রেখেছে। আরবিতে আয়াতটি নয়টি শব্দের। তাতে দুটি অংশ, মাঝখানে ওয়া, অর্থাৎ এবং। প্রথম অংশে একটি ভয়ের কথা, দ্বিতীয় অংশে নিজেকে থামানোর কথা। কোনো অংশেই বাক্য শেষ হয় না। ওয়া আম্মা দিয়ে একটি শর্ত শুরু হয়েছে, আর তার জবাব আসে পরের আয়াত ৭৯:৪১-এ। সে আয়াতের আলোচনা তার নিজের জায়গার জন্য তোলা রইল।"
          },
          {
            "en": "The opening particle also reaches back. Three verses earlier, fa-amma man tagha, so as for the one who transgressed, began the matching case, and 79:37 and 79:38 together spend six words on two acts: he overstepped, and he preferred the life of this world. Here a single verse spends nine words on two acts of another kind. Ma'arif al-Qur'an marks the pairing as it introduces this verse: the people of Paradise, it says, too have two characteristics.",
            "bn": "শুরুর শব্দটি পেছনের দিকেও হাত বাড়ায়। তিনটি আয়াত আগে ফা আম্মা মান তাগা, অর্থাৎ আর যে সীমা ছাড়িয়েছে, দিয়ে বিপরীত দিকটি শুরু হয়েছিল। ৭৯:৩৭ ও ৭৯:৩৮ মিলে ছয়টি শব্দে দুটি কাজের কথা বলে: সে সীমা ছাড়িয়েছে, আর দুনিয়ার জীবনকে আগে রেখেছে। এখানে একটিমাত্র আয়াত নয়টি শব্দে অন্য ধরনের দুটি কাজের কথা বলে। মাআরিফুল কুরআন এ আয়াতের শুরুতেই জোড়াটা ধরিয়ে দেয়। তার ভাষায়, জান্নাতবাসীদেরও দুটি বৈশিষ্ট্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Standing, and When",
          "bn": "কার দাঁড়ানো, কখন"
        },
        "p": [
          {
            "en": "The commentators consulted here unpack maqam as a standing, and the Muyassar and Ibn Kathir both render it al-qiyam. Whose standing, though, and when? Al-Qurtubi's own gloss takes it as the servant's: he was wary of his standing before his Lord. He then relays three earlier voices. Ar-Rabi' said it is his standing on the Day of Reckoning. Qatada used to say that Allah, Mighty and Majestic, has a standing which the believers have feared, and in that wording the maqam belongs to Allah rather than to the servant.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, সেগুলো মাকাম শব্দটিকে দাঁড়ানো অর্থে খুলে বলে। মুয়াসসার ও ইবন কাসীর দুজনেই এর জায়গায় লেখেন আল-কিয়াম। কিন্তু দাঁড়ানোটা কার, আর কখন? কুরতুবীর নিজের ব্যাখ্যায় দাঁড়ানোটা বান্দার: সে রবের সামনে নিজের দাঁড়ানোর ব্যাপারে সতর্ক ছিল। এরপর তিনি আগের তিনজনের কথা আনেন। রাবী' বলেন, এ হলো হিসাবের দিনে তার দাঁড়ানো। কাতাদা বলতেন, মহান আল্লাহর এক মাকাম আছে, যাকে মুমিনরা ভয় করেছে। এ ভাষ্যে মাকাম আল্লাহর, বান্দার নয়।"
          },
          {
            "en": "Mujahid, also in al-Qurtubi, moves the phrase out of the next world and into the present. It is a person's fear of Allah in this world at the moment of falling into a sin, so that he pulls away from it. Al-Qurtubi then sets beside the verse a parallel, nazir, in 55:46: wa li-man khafa maqama rabbihi jannatan, and for whoever feared the standing of his Lord there are two gardens. The same three words, khafa maqama rabbihi, stand in both verses.",
            "bn": "মুজাহিদের কথাও কুরতুবী এনেছেন, আর তিনি বাক্যটিকে পরকাল থেকে এনে দাঁড় করান এই দুনিয়ায়। তাঁর মতে এ হলো দুনিয়াতেই গুনাহে জড়িয়ে পড়ার মুহূর্তে আল্লাহর ভয়, যার ফলে মানুষ গুনাহটা ছেড়ে সরে আসে। এরপর কুরতুবী আয়াতটির পাশে রাখেন তার এক নজির, ৫৫:৪৬: ওয়া লিমান খাফা মাকামা রাব্বিহী জান্নাতান। যে তার রবের সামনে দাঁড়ানোকে ভয় করে, তার জন্য রয়েছে দুটি বাগান। খাফা মাকামা রাব্বিহী, এই তিনটি শব্দ দুই আয়াতেই হুবহু এক।"
          }
        ]
      },
      {
        "h": {
          "en": "Questioned, Judged, Watched Over",
          "bn": "প্রশ্ন, বিচার আর তত্ত্বাবধান"
        },
        "p": [
          {
            "en": "At-Tabari reads the fear as fear of a question. As for whoever feared Allah's asking him, when he stands before Him on the Day of Resurrection, and so guarded himself against Him by carrying out what He made obligatory and keeping away from disobeying Him. He spells out what the fear produced, duties done and sins avoided. Ibn Kathir's line is shorter and gives the fear two objects: he feared standing before Allah, and he feared Allah's judgement concerning him.",
            "bn": "তাবারী ভয়টিকে পড়েন প্রশ্নের ভয় হিসেবে। তাঁর ভাষায়, এ সেই মানুষ, যে ভয় করেছে কিয়ামতের দিন আল্লাহর সামনে দাঁড়ালে তিনি তাকে জিজ্ঞাসা করবেন। তাই সে তাঁর ফরজ করা কাজগুলো পালন করে আর তাঁর নাফরমানি থেকে দূরে থেকে নিজেকে বাঁচিয়ে চলেছে। ভয় থেকে কী জন্মাল, তাবারী তা খুলে বলেন: দায়িত্ব পালন আর গুনাহ বর্জন। ইবন কাসীরের কথা আরও ছোট, তবে তাতে ভয়ের দুটি বিষয়: সে আল্লাহর সামনে দাঁড়ানোকে ভয় করেছে, আর নিজের ব্যাপারে আল্লাহর ফয়সালাকে ভয় করেছে।"
          },
          {
            "en": "The Muyassar adds a purpose: he feared standing before Allah for the reckoning. Ma'arif al-Qur'an keeps the same picture and puts it in this life: he shudders at the thought of appearing before Allah to account for his deeds on the Day of Reckoning. As-Sa'di words it from the other side. He feared Allah's standing over him, al-qiyam 'alayhi, and His requiting him with justice. In that phrasing the standing is Allah's, over the servant, and not only the servant's, before Allah.",
            "bn": "মুয়াসসার এর সঙ্গে উদ্দেশ্য জুড়ে দেয়: সে হিসাবের জন্য আল্লাহর সামনে দাঁড়ানোকে ভয় করেছে। মাআরিফুল কুরআন একই ছবি রাখে, তবে তাকে বসায় এই জীবনে। হিসাবের দিনে আমলের হিসাব দিতে আল্লাহর সামনে হাজির হওয়ার কথা ভেবেই সে কেঁপে ওঠে। সা'দী কথাটি বলেন উল্টো দিক থেকে। সে ভয় করেছে আল্লাহর তার উপর দাঁড়িয়ে থাকাকে, আল-কিয়াম আলাইহি, আর ন্যায়ের সঙ্গে তাঁর প্রতিদান দেওয়াকে। এ ভাষায় দাঁড়ানোটা আল্লাহর, বান্দার উপর। শুধু আল্লাহর সামনে বান্দার দাঁড়ানো নয়।"
          },
          {
            "en": "So the texts consulted here give three angles without ranking them. One is the servant's standing before his Lord at the reckoning: al-Qurtubi, ar-Rabi', at-Tabari, Ibn Kathir, the Muyassar and Ma'arif. Another is a standing that belongs to Allah: Qatada's maqam, and as-Sa'di's standing over him. A third is the fear that arrives at the moment of sin in this world: Mujahid. None of them is set against the others in the text consulted, and this article does not choose between them.",
            "bn": "তাহলে যে লেখাগুলো দেখা হয়েছে, সেগুলো তিনটি দিক দেখায়, কোনোটিকে ওপরে না তুলে। একটি হলো হিসাবের সময় রবের সামনে বান্দার দাঁড়ানো। এ কথা কুরতুবী, রাবী', তাবারী, ইবন কাসীর, মুয়াসসার ও মাআরিফুল কুরআনের। আরেকটি হলো আল্লাহর নিজের এক দাঁড়ানো: কাতাদার মাকাম, আর সা'দীর 'তার উপর দাঁড়িয়ে থাকা'। তৃতীয়টি দুনিয়াতে গুনাহের মুহূর্তে আসা ভয়, এটি মুজাহিদের কথা। এদের একটিকে অন্যটির বিরুদ্ধে দাঁড় করানো হয়নি। এ লেখাও কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidding One's Own Self",
          "bn": "নিজের মনকে নিষেধ করা"
        },
        "p": [
          {
            "en": "The second clause is wa naha an-nafsa, and he forbade the self. What is forbidden is not another person but the self of the man who feared. At-Tabari explains it in three steps: he forbade his self its desire in what Allah dislikes and is not pleased with from it, then he rebuked it, zajaraha, away from that, and then he went against its desire, towards what his Lord had commanded him. The self is not destroyed in this reading. It is refused, checked and turned.",
            "bn": "দ্বিতীয় অংশ ওয়া নাহান নাফসা, আর সে মনকে নিষেধ করেছে। যাকে নিষেধ করা হচ্ছে, সে অন্য কেউ নয়। সে ভয় করা মানুষটির নিজেরই মন। তাবারী একে তিনটি ধাপে বোঝান। আল্লাহ যা অপছন্দ করেন, যাতে তিনি সন্তুষ্ট নন, সেখানে সে মনকে তার কামনা থেকে নিষেধ করেছে। তারপর ধমক দিয়ে, যাজারাহা, মনকে সেখান থেকে সরিয়েছে। তারপর মনের চাওয়ার উল্টো দিকে হেঁটে গেছে রবের হুকুমের দিকে। এ ব্যাখ্যায় মনকে মেরে ফেলা হয় না। তাকে না বলা হয়, থামানো হয়, আর ঘুরিয়ে দেওয়া হয়।"
          },
          {
            "en": "Ibn Kathir's wording has a homecoming in it: he forbade his self its desire and returned it to obedience to its Master, mawlaha. Al-Qurtubi uses at-Tabari's verb, zajaraha, he restrained it, and names what from: sins and forbidden things. As-Sa'di traces a sequence. The fear left its mark on his heart, so he forbade his self the desire that holds it back from obeying Allah; his desire became a follower of what the Messenger ﷺ brought; and he struggled against the desire and appetite that turn a person away from good.",
            "bn": "ইবন কাসীরের কথায় ঘরে ফেরার একটা ছবি আছে। সে মনকে তার কামনা থেকে নিষেধ করেছে আর তাকে ফিরিয়ে এনেছে তার মালিকের, মাওলাহা, আনুগত্যে। কুরতুবী তাবারীর ক্রিয়াটিই ব্যবহার করেন, যাজারাহা, সে মনকে বিরত রেখেছে। কী থেকে, সেটাও বলেন: গুনাহ আর হারাম থেকে। সা'দী একটা ধারাবাহিকতা দেখান। ভয় তার অন্তরে দাগ কেটেছে। ফলে আল্লাহর আনুগত্যে যে কামনা বাধা হয়ে দাঁড়ায়, সে মনকে তা থেকে নিষেধ করেছে। তার চাওয়া রাসূল ﷺ-এর আনা বিধানের অনুগামী হয়ে গেছে। আর ভালো কাজ থেকে যে কামনা ও লালসা ফিরিয়ে রাখে, সে তার বিরুদ্ধে লড়াই করেছে।"
          },
          {
            "en": "In as-Sa'di's order the fear comes first, works on the heart, and the restraint grows out of it. Ma'arif al-Qur'an reaches a similar point in its own words. The verse, it says, lays down two conditions for reaching the abode, but carefully considered they are one in consequence, because fear of Allah is what causes a person to restrain the self from evil desires. On that reading the two clauses are not two separate achievements. The second is what the first looks like once it is acted on.",
            "bn": "সা'দীর ক্রমে ভয় আসে আগে, অন্তরে কাজ করে, আর তার ভেতর থেকে জন্ম নেয় নিজেকে থামানো। মাআরিফুল কুরআন নিজের ভাষায় কাছাকাছি কথাই বলে। তার মতে আয়াতটি ঠিকানায় পৌঁছানোর দুটি শর্ত দেয়। তবে ভালো করে ভাবলে ফলাফলের দিক থেকে দুটি আসলে একই। কারণ আল্লাহর ভয়ই মানুষকে মন্দ কামনা থেকে নিজেকে সামলাতে বাধ্য করে। এ পাঠে দুটি অংশ আলাদা দুটি অর্জন নয়। প্রথমটি কাজে নামলে যে চেহারা নেয়, সেটাই দ্বিতীয়টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire, Measured by His Command",
          "bn": "কামনার মাপকাঠি তাঁর হুকুম"
        },
        "p": [
          {
            "en": "Al-hawa is desire, and the verse gives it no adjective. The commentators supply what it leaves open. Each text consulted here ties it to what Allah forbids or dislikes. At-Tabari speaks of the self's desire in what Allah dislikes. Al-Baghawi: from the forbidden things it craves. Al-Qurtubi: from sins and forbidden things. The Muyassar puts it in the plural with a qualifier, al-ahwa' al-fasida, the corrupt desires. Ma'arif al-Qur'an inserts a bracket into its rendering: he restrained his self from the [evil] desire.",
            "bn": "আল-হাওয়া মানে কামনা, আর আয়াত এর সঙ্গে কোনো বিশেষণ জোড়ে না। তাফসীরকারেরা জোড়েন। যে লেখাগুলো দেখা হয়েছে, তার প্রত্যেকটি একে বেঁধে দেয় আল্লাহ যা নিষেধ করেন বা অপছন্দ করেন তার সঙ্গে। তাবারী বলেন, আল্লাহর অপছন্দের বিষয়ে মনের কামনা। বাগাভী বলেন, মন যেসব হারাম জিনিস চায়, তা থেকে। কুরতুবী বলেন, গুনাহ আর হারাম থেকে। মুয়াসসার শব্দটিকে বহুবচনে আনে, সঙ্গে বিশেষণ: আল-আহওয়াউল ফাসিদা, নষ্ট কামনাগুলো। মাআরিফুল কুরআন তার অনুবাদে বন্ধনী বসায়: সে মনকে [মন্দ] কামনা থেকে সামলেছে।"
          },
          {
            "en": "As-Sa'di defines the desire by what it does: it holds the self back from obeying Allah, and beside it stands the appetite that bars a person from good. Read together, none of the commentaries consulted here takes the verse as a command to stop wanting altogether. What the self is forbidden is a desire pulling against what Allah commanded. The measure the commentators give is His command, not the strength of the wanting, and the line they draw runs where His command runs.",
            "bn": "সা'দী কামনাকে চেনান তার কাজ দিয়ে। সে মনকে আল্লাহর আনুগত্য থেকে আটকে রাখে, আর তার পাশে থাকে লালসা, যা মানুষকে ভালো কাজ থেকে ফিরিয়ে রাখে। সব কটি তাফসীর একসঙ্গে পড়লে দেখা যায়, কেউই আয়াতটিকে চাওয়া পুরোপুরি বন্ধ করার হুকুম হিসেবে পড়েন না। মনকে নিষেধ করা হয় সেই কামনা থেকে, যা আল্লাহর হুকুমের উল্টো দিকে টানে। তাফসীরকারদের দেওয়া মাপকাঠি তাঁর হুকুম, চাওয়ার তীব্রতা নয়। তাঁরা যে সীমারেখা টানেন, তা চলে তাঁর হুকুম বরাবর।"
          },
          {
            "en": "Al-Qurtubi relays two sayings on the word. Sahl said that leaving desire is the key to Paradise, and cited this very verse. Abdullah ibn Mas'ud (RA) said: you are in a time when truth leads desire, and a time will come when desire leads truth, and we seek refuge in Allah from that time. Al-Qurtubi gives both without a chain of narrators, and they are reported here as his citations of those two men, not as words of the Prophet ﷺ.",
            "bn": "কুরতুবী শব্দটির প্রসঙ্গে দুটি উক্তি আনেন। সাহল বলেছেন, কামনা ছেড়ে দেওয়াই জান্নাতের চাবি, আর প্রমাণ হিসেবে এই আয়াতটিই পড়েছেন। আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেছেন: তোমরা এমন যুগে আছ, যখন সত্য কামনাকে চালায়। আর এমন যুগ আসবে, যখন কামনা সত্যকে চালাবে। সেই যুগ থেকে আমরা আল্লাহর আশ্রয় চাই। কুরতুবী দুটি উক্তিই বর্ণনাসূত্র ছাড়া উল্লেখ করেছেন। তাই এখানে এগুলো ওই দুজনের কথা হিসেবে কুরতুবীর উদ্ধৃতি মাত্র, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Wrong Is Within Reach",
          "bn": "গুনাহ যখন হাতের নাগালে"
        },
        "p": [
          {
            "en": "Several glosses place the verse at one particular moment. Al-Baghawi cites Muqatil: it is the man who intends a sin, then remembers his standing for the reckoning, and leaves it. Al-Qurtubi gives Mujahid's version, fear at the moment of falling into sin so that he desists, and adds from al-Kalbi that it concerns someone who resolved on a sin, had the power to commit it in private, and then left it out of fear of Allah. He notes something similar from Ibn Abbas (RA), and closes: and Allah knows best.",
            "bn": "কয়েকটি ব্যাখ্যা আয়াতটিকে একটি নির্দিষ্ট মুহূর্তে বসায়। বাগাভী মুকাতিলের কথা আনেন: এ সেই মানুষ, যে কোনো গুনাহের ইচ্ছা করে, তারপর হিসাবের জন্য নিজের দাঁড়ানোর কথা মনে করে, আর গুনাহটা ছেড়ে দেয়। কুরতুবী আনেন মুজাহিদের ভাষ্য: গুনাহে জড়ানোর মুহূর্তে ভয়, ফলে সে থেমে যায়। সঙ্গে কালবীর কথা যোগ করেন। এ আয়াত সেই ব্যক্তিকে নিয়ে, যে গুনাহের সংকল্প করেছিল, নির্জনে তা করার সামর্থ্যও ছিল, তবু আল্লাহর ভয়ে ছেড়ে দিয়েছে। ইবন আব্বাস (রাঃ) থেকেও এমন কথা আছে বলে তিনি উল্লেখ করেন, আর শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Qadi Thana'ullah Panipati's Tafsir Mazhari, describes three levels of restraining the self. The first is to avoid false beliefs that conflict with the clear texts. In the middle level a person thinks of committing a sin, remembers that he must account for his deeds before Allah, and abandons the thought; its completion is to keep away from doubtful matters too. The highest, reached through abundant remembrance and sustained struggle, is a self so cleansed that the pull towards evil is gone, and Ma'arif connects it with 15:42.",
            "bn": "মাআরিফুল কুরআন কাযী সানাউল্লাহ পানিপথীর তাফসীরে মাযহারী থেকে মনকে দমনের তিনটি স্তর তুলে ধরে। প্রথম স্তরে মানুষ এমন ভ্রান্ত বিশ্বাস থেকে দূরে থাকে, যা স্পষ্ট দলিল বিরোধী। মাঝের স্তরে মানুষের মনে গুনাহের চিন্তা আসে। তখন তার মনে পড়ে, আল্লাহর সামনে আমলের হিসাব দিতে হবে, আর সে চিন্তাটা ছেড়ে দেয়। এ স্তরের পূর্ণতা হলো সন্দেহজনক বিষয় থেকেও দূরে থাকা। সর্বোচ্চ স্তরে পৌঁছানো যায় বেশি বেশি জিকির আর লাগাতার সাধনায়। তখন মন এমন পরিচ্ছন্ন হয় যে মন্দের দিকে টান আর থাকে না। মাআরিফুল কুরআন এ স্তরকে ১৫:৪২ আয়াতের সঙ্গে যুক্ত করে।"
          },
          {
            "en": "Al-Qurtubi also lists reports on whom the verse came down about, and they do not agree. One, through ad-Dahhak from Ibn Abbas, names Mus'ab ibn Umayr (RA) and his brother; another, again from Ibn Abbas, pairs Mus'ab with a different man; as-Suddi names Abu Bakr (RA). Because the reports conflict and none was confirmed as an established cause of revelation on a page consulted for this verse, the article rests nothing on them and reads the verse by its place, as the answering half of 79:37, 79:38 and 79:39.",
            "bn": "আয়াতটি কাকে নিয়ে নাজিল হয়েছে, সে বিষয়ে কুরতুবী কয়েকটি বর্ণনাও তুলে ধরেন, আর সেগুলো একমত নয়। দাহহাকের সূত্রে ইবন আব্বাস থেকে একটি বর্ণনায় নাম আসে মুসআব ইবন উমাইর (রাঃ) ও তাঁর ভাইয়ের। ইবন আব্বাস থেকেই আরেকটি বর্ণনা মুসআবের পাশে রাখে ভিন্ন আরেকজনকে। সুদ্দী নাম নেন আবু বকর (রাঃ)-এর। বর্ণনাগুলো পরস্পরবিরোধী, আর এ আয়াতের জন্য দেখা কোনো পাতায় এর কোনোটিকে প্রতিষ্ঠিত শানে নুযূল হিসেবে নিশ্চিত করা যায়নি। তাই এ লেখা এগুলোর উপর কিছুই দাঁড় করায় না। আয়াতটিকে পড়ে তার অবস্থান দিয়ে: ৭৯:৩৭, ৭৯:৩৮ ও ৭৯:৩৯-এর জবাবি অর্ধেক হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Portraits on One Day",
          "bn": "এক দিনের দুই ছবি"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the other side briefly. The one who transgressed rebels and behaves arrogantly, and preferring the life of this world means giving it precedence over the matters of his religion and his Hereafter. Set against that, 79:40 says nothing about this person's share of the world; it names only a fear and a restraint. Both portraits open with amma man, both are drawn in two acts, and 79:39 closes the first: fa-inna al-jahima hiya al-ma'wa. The answer to this verse comes in 79:41.",
            "bn": "ইবন কাসীর অন্য দিকটি সংক্ষেপে ব্যাখ্যা করেন। যে সীমা ছাড়িয়েছে, সে বিদ্রোহ করে আর অহংকার দেখায়। আর দুনিয়ার জীবনকে আগে রাখা মানে দ্বীন ও আখিরাতের বিষয়ের উপর তাকে প্রাধান্য দেওয়া। এর বিপরীতে ৭৯:৪০ এই মানুষটির দুনিয়ার ভাগ নিয়ে কিছুই বলে না। বলে শুধু একটি ভয় আর একটি সংযমের কথা। দুটি ছবিই শুরু হয় আম্মা মান দিয়ে, দুটিই আঁকা হয়েছে দুটি কাজে। প্রথম ছবিটি শেষ হয় ৭৯:৩৯-এ: ফা ইন্নাল জাহীমা হিয়াল মা'ওয়া। এ আয়াতের জবাব আসে ৭৯:৪১-এ।"
          },
          {
            "en": "The verses describe two kinds of conduct and two outcomes on a single Day, and they describe them in the third person. The transgressors of 79:37, 79:38 and 79:39 are drawn by what they did; no tribe, family or neighbour is named. The passage speaks only of what it names, and it licenses nothing against any living person or community. Nor does 79:40 hand anyone a way to grade another person's fear or another person's desires. The fear it names sits in a heart that no one else can see.",
            "bn": "আয়াতগুলো একই দিনের দুই রকম আচরণ আর দুই রকম পরিণতির কথা বলে, আর বলে কাউকে সরাসরি সম্বোধন না করে। ৭৯:৩৭, ৭৯:৩৮ ও ৭৯:৩৯-এর সীমালঙ্ঘনকারীদের চেনানো হয়েছে তাদের কাজ দিয়ে। কোনো গোত্র, পরিবার বা প্রতিবেশীর নাম সেখানে নেই। আয়াতগুলোতে যা আছে, তার বাইরে এরা কিছু বলে না, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুরই অনুমতি দেয় না। ৭৯:৪০-ও কাউকে অন্যের ভয় বা অন্যের কামনা মেপে দেখার অধিকার দেয় না। যে ভয়ের কথা এখানে, তা থাকে এমন অন্তরে, যা আর কেউ দেখতে পায় না।"
          },
          {
            "en": "No commentary consulted here attaches a sound hadith to this verse. Ma'arif al-Qur'an, in its discussion of the levels of restraint, cites general narrations, one on keeping away from doubtful matters and one on a person's desire following what the Prophet ﷺ brought. Neither is tied to this verse by the text that cites it. The first is too long to quote whole here and is not clipped; the second was not confirmed in a graded collection; neither is quoted.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয়নি। মাআরিফুল কুরআন সংযমের স্তর আলোচনায় দুটি সাধারণ বর্ণনা আনে। একটি সন্দেহজনক বিষয় থেকে দূরে থাকা নিয়ে, অন্যটি মানুষের কামনা নবী ﷺ-এর আনা বিধানের অনুগামী হওয়া নিয়ে। যে লেখা এগুলো এনেছে, সেখানেও এগুলোকে এ আয়াতের সঙ্গে বাঁধা হয়নি। প্রথমটি এত দীর্ঘ যে এখানে পুরোটা তুলে দেওয়া যায় না, আর কেটে ছোট করেও দেওয়া হয়নি। দ্বিতীয়টি মান নির্ধারিত কোনো হাদিস সংকলনে নিশ্চিত করা যায়নি। তাই কোনোটিই এখানে উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Memory That Comes in Time",
          "bn": "সময়মতো যে কথা মনে পড়ে"
        },
        "p": [
          {
            "en": "The verse does not describe a person without desire. It describes one whose self wanted something and who forbade it, which assumes the wanting was there. Al-Baghawi's wording, the forbidden things it craves, keeps the craving in view. What turns the moment in every gloss gathered here is something remembered at the right time: the standing, the question, the judgement, or Allah's own standing over the servant.",
            "bn": "আয়াতটি কামনাহীন কোনো মানুষের ছবি আঁকে না। আঁকে এমন একজনের ছবি, যার মন কিছু একটা চেয়েছিল, আর সে মনকে নিষেধ করেছিল। অর্থাৎ চাওয়াটা ছিল। বাগাভীর ভাষা, মন যেসব হারাম জিনিস চায়, সেই চাওয়াকে চোখের সামনে রাখে। এখানে জড়ো করা প্রতিটি ব্যাখ্যায় মুহূর্তটার মোড় ঘোরায় ঠিক সময়ে মনে পড়া একটি কথা। কখনো তা দাঁড়ানো, কখনো প্রশ্ন, কখনো ফয়সালা, কখনো বান্দার উপর আল্লাহর নিজের দাঁড়িয়ে থাকা।"
          },
          {
            "en": "For a reader today, the verse asks something that cannot be checked from outside. Each person knows where his own self pulls, in money, in speech, in what is done when nobody is watching, and only he knows whether the thought of standing before his Lord reaches him before the act or after it. The verse holds up a mirror to whoever reads it. It is not a tool for measuring anyone else's desires or struggles, and its sentence is completed by 79:41, the verse that follows.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি এমন কিছু চায়, যা বাইরে থেকে যাচাই করা যায় না। প্রত্যেকে জানে তার মন কোথায় টানে। টাকাপয়সায়, কথাবার্তায়, কিংবা কেউ না দেখলে যা করা হয় তাতে। রবের সামনে দাঁড়ানোর কথা কাজের আগে মনে পড়ে, নাকি পরে, সেটাও শুধু সে নিজেই জানে। আয়াতটি পাঠকের নিজের সামনে আয়না ধরে। অন্য কারও কামনা বা সংগ্রাম মাপার যন্ত্র এটি নয়। আর এর বাক্যটি পূর্ণ হয় পরের আয়াত ৭৯:৪১-এ।"
          }
        ]
      }
    ]
  },
  "79:43": {
    "sections": [
      {
        "h": {
          "en": "A Question Met by a Question",
          "bn": "প্রশ্নের জবাবে প্রশ্ন"
        },
        "p": [
          {
            "en": "Fi-ma anta min dhikraha: in what are you, that you should mention it? The verse is four words long, and the first of them is itself a question. The verse before it, 79:42, reports the asking: they ask you about the Hour, when will be its arrival? The reply gives no date. It answers a question about time with a question about the one being asked, and with that the surah's closing passage turns away from the calendar and towards the person who will have to face the Hour.",
            "bn": "ফীমা আনতা মিন যিকরাহা: এর আলোচনার সঙ্গে তোমার কী সম্পর্ক? আয়াতটি মাত্র চারটি শব্দের, আর তার প্রথম শব্দটাই একটা প্রশ্ন। আগের আয়াত ৭৯:৪২ প্রশ্নটা তুলে ধরে: তারা তোমাকে কিয়ামত সম্পর্কে জিজ্ঞেস করে, কখন তা ঘটবে? জবাবে কোনো তারিখ আসে না। সময় নিয়ে প্রশ্নের উত্তর আসে যাকে জিজ্ঞেস করা হচ্ছে তাঁকে নিয়ে আরেক প্রশ্নে। এখান থেকেই সূরার শেষ অংশ ক্যালেন্ডার ছেড়ে মুখ ফেরায় সেই মানুষের দিকে, যাকে একদিন কিয়ামতের মুখোমুখি হতে হবে।"
          },
          {
            "en": "The verses after it complete the reply. 79:44 says that to your Lord is its finality, its end; 79:45 says that the Messenger is only a warner for whoever fears it; and 79:46, the last verse of the surah, describes how short this life will seem on the day they see it. That last verse has its own article, which covers the askers and the warner's task. This article stays with the four words in the middle: what they say to the Prophet ﷺ, and what they say to anyone who listens.",
            "bn": "পরের আয়াতগুলো জবাবটা পূর্ণ করে। ৭৯:৪৪ বলে, এর শেষ সীমা তোমার রবের কাছে। ৭৯:৪৫ বলে, যে একে ভয় করে রাসূল কেবল তারই সতর্ককারী। আর সূরার শেষ আয়াত ৭৯:৪৬ দেখায়, যেদিন তারা কিয়ামত দেখবে, দুনিয়ার জীবনটা সেদিন কত ছোট মনে হবে। শেষ আয়াতটি নিয়ে আলাদা প্রবন্ধ আছে, প্রশ্নকারীরা কারা আর সতর্ককারীর কাজ কী, সে আলোচনা সেখানেই। এ লেখা থাকবে মাঝের চারটি শব্দ নিয়ে: নবী ﷺ-কে এগুলো কী বলে, আর যে-ই শোনে তাকে কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "In What Thing, Mention of What",
          "bn": "কোন ব্যাপারে, কীসের আলোচনা"
        },
        "p": [
          {
            "en": "The commentators open the interrogative in the same way. At-Tabari paraphrases the verse as fi ayyi shay'in anta, in what thing are you, of mentioning the Hour and searching into its affair. Al-Qurtubi gives the same paraphrase and adds a name: in what thing are you, O Muhammad, of mentioning the Resurrection and asking about it? The question, then, is not where the Prophet ﷺ stands. It asks what share he has in the matter, and what business the matter is of his.",
            "bn": "প্রশ্নবোধক শব্দটা তাফসীরকারেরা একইভাবে খোলেন। তাবারী আয়াতের অর্থ করেন ফী আইয়ি শাইয়িন আনতা: তুমি কোন ব্যাপারে আছ কিয়ামতের আলোচনায় আর তার খোঁজখবরে? কুরতুবীও একই ব্যাখ্যা দেন, সঙ্গে নামটা যোগ করেন: হে মুহাম্মাদ, কিয়ামতের আলোচনা আর সে বিষয়ে প্রশ্নের সঙ্গে তোমার কী সম্পর্ক? তাহলে প্রশ্নটা এই নয় যে নবী ﷺ কোথায় দাঁড়িয়ে। প্রশ্নটা হলো, এ ব্যাপারে তাঁর ভাগ কতটুকু, বিষয়টা আদৌ তাঁর এখতিয়ারের কি না।"
          },
          {
            "en": "Two small words carry the rest. Dhikra, al-Qurtubi notes, has the meaning of dhikr: mention, speaking of a thing. The pronoun at its end has a clear referent in at-Tabari's report from Mujahid, who explains min dhikraha with one word: the Hour. Al-Baghawi then turns the question into a flat statement: you are not in anything of its knowledge or its mention, that is, you do not know it. His two nouns, knowledge and mention, stand side by side, and the readings below turn on both.",
            "bn": "বাকি অর্থ বহন করে ছোট দুটি শব্দ। কুরতুবী জানান, যিকরা মানে যিকর, অর্থাৎ কোনো কিছুর উল্লেখ, তা নিয়ে কথা বলা। শব্দের শেষের সর্বনামটি কাকে বোঝায়, তাবারীর বর্ণিত মুজাহিদের ব্যাখ্যায় তা পরিষ্কার। মিন যিকরাহা বোঝাতে তিনি একটি শব্দই বলেন: কিয়ামত। বাগাভী প্রশ্নটাকে সোজা একটা বিবৃতিতে বদলে দেন: এর জ্ঞানে বা আলোচনায় তোমার কোনো অংশ নেই, অর্থাৎ তুমি তা জানো না। জ্ঞান আর আলোচনা, এ দুটি শব্দ তিনি পাশাপাশি রাখেন। সামনের দুই ব্যাখ্যা এ দুটিকে ঘিরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to the Messenger",
          "bn": "রাসূলকে উদ্দেশ করে বলা"
        },
        "p": [
          {
            "en": "On the first reading the words are addressed to the Prophet ﷺ, about his own mention of the Hour. At-Tabari opens his comment with exactly that: Allah says to His Prophet, in what thing are you of mentioning the Hour. He adds, under the words it has been mentioned, that the Messenger of Allah ﷺ used to mention the Hour often until this verse came down. He then relays two reports with their chains, one ending with 'A'isha (RA) and one with Tariq ibn Shihab, on that same concern with the Hour. He gives no grading for either, and this article builds nothing further on them.",
            "bn": "প্রথম ব্যাখ্যায় কথাগুলো বলা হয়েছে নবী ﷺ-কে, কিয়ামত নিয়ে তাঁর নিজের আলোচনা প্রসঙ্গে। তাবারী তাঁর ব্যাখ্যা শুরুই করেন এ কথায়: আল্লাহ তাঁর নবীকে বলছেন, কিয়ামতের আলোচনায় তুমি কোন ব্যাপারে আছ? এরপর 'উল্লেখ আছে' বলে তিনি জানান, এ আয়াত নাযিল হওয়া পর্যন্ত রাসূলুল্লাহ ﷺ প্রায়ই কিয়ামতের কথা বলতেন। তারপর সনদসহ দুটি বর্ণনা আনেন, একটি আয়েশা (রাঃ) পর্যন্ত, অন্যটি তারিক ইবন শিহাব পর্যন্ত। দুটিই কিয়ামত নিয়ে সেই একই ব্যস্ততার কথা। কোনোটির মান তিনি উল্লেখ করেননি, আর এ লেখা এগুলোর উপর আর কিছু দাঁড় করায় না।"
          },
          {
            "en": "Al-Qurtubi gives this reading first, and states it sharply: it is not for you to ask about it. He links it to a report of az-Zuhri from 'Urwa ibn az-Zubayr, which in his text stops at 'Urwa with no Companion named, on the same frequent asking about the Hour. Then he offers his own picture of the scene, introduced with ka-annahu, as though: when people pressed him with the question, the Prophet ﷺ asked Allah to make its time known to him, and it was said to him, do not ask, for you are not in anything of that.",
            "bn": "কুরতুবী এ ব্যাখ্যাটাই আগে আনেন, আর বলেন বেশ কড়া ভাষায়: এ নিয়ে প্রশ্ন করা তোমার কাজ নয়। এর সঙ্গে তিনি যুক্ত করেন যুহরীর একটি বর্ণনা, উরওয়া ইবনুয যুবাইর থেকে। তাঁর গ্রন্থে বর্ণনাটি উরওয়াতেই থেমে গেছে, কোনো সাহাবীর নাম নেই। বিষয় সেই একই, কিয়ামত নিয়ে বারবার প্রশ্ন। এরপর তিনি দৃশ্যটার নিজস্ব একটা ছবি আঁকেন, কা-আন্নাহু, অর্থাৎ 'যেন' শব্দ দিয়ে। লোকেরা যখন প্রশ্ন নিয়ে তাঁকে চেপে ধরল, নবী ﷺ যেন আল্লাহর কাছে চাইলেন এর সময়টা তাঁকে জানিয়ে দেওয়া হোক। তাঁকে বলা হলো, প্রশ্ন কোরো না, এর কোনো কিছুতেই তোমার অংশ নেই।"
          },
          {
            "en": "Those are al-Qurtubi's words, and they deserve to be read as he frames them. In his account the asking began with others: lamma aktharu 'alayhi, when they pressed him with it. What he pictures is a Messenger carrying his people's question to his Lord, and a reply that the answer is not his to carry. This article reports that picture as al-Qurtubi's and adds no judgement of its own about the Prophet ﷺ. On any reading, the verse settles one thing only: where the knowledge of the Hour lies.",
            "bn": "কথাগুলো কুরতুবীর, আর তিনি যেভাবে সাজিয়েছেন সেভাবেই পড়া উচিত। তাঁর বর্ণনায় প্রশ্নের শুরু অন্যদের দিক থেকে: লাম্মা আকসারূ আলাইহি, যখন তারা তাঁকে বারবার জিজ্ঞেস করছিল। তিনি যে ছবি আঁকেন তাতে রাসূল তাঁর লোকদের প্রশ্নটা নিয়ে যাচ্ছেন নিজের রবের কাছে। জবাব আসে, এ উত্তর বয়ে বেড়ানোর দায় তাঁর নয়। এ লেখা ছবিটাকে কুরতুবীর বলেই উল্লেখ করছে, নবী ﷺ সম্পর্কে নিজের পক্ষ থেকে কোনো মন্তব্য যোগ করছে না। যে ব্যাখ্যাই ধরা হোক, আয়াতটি একটি কথাই চূড়ান্ত করে: কিয়ামতের জ্ঞান কার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or a Reply to the Askers",
          "bn": "নাকি প্রশ্নকারীদের জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at the first reading. Wa-yajuzu, he goes on: it may also be an inkar, a rebuke, aimed at the idolaters for putting the question to him. The sense then runs: in what are you of that, that they should ask you to explain it, when you are not among those who know it? He adds that this meaning is reported from Ibn Abbas (RA). On this reading the question in fi-ma is not turned on the Prophet ﷺ at all. It is turned on the people who keep demanding a date from him.",
            "bn": "কুরতুবী প্রথম ব্যাখ্যাতেই থামেন না। ওয়া ইয়াজূযু, তিনি বলেন, এটা মুশরিকদের প্রতি ইনকারও হতে পারে, অর্থাৎ তাঁকে এ প্রশ্ন করার জন্য তাদের ভর্ৎসনা। তখন অর্থ দাঁড়ায়: এ ব্যাপারে তুমি কে যে তারা তোমার কাছে এর ব্যাখ্যা চাইবে, অথচ তুমি তো এর জ্ঞান রাখো না? তিনি যোগ করেন, এ অর্থ ইবন আব্বাস (রাঃ) থেকে বর্ণিত। এ ব্যাখ্যায় ফীমা-র প্রশ্নটা নবী ﷺ-এর দিকে তাক করা নয়। তাক করা সেই লোকদের দিকে, যারা বারবার তাঁর কাছে তারিখ দাবি করে।"
          },
          {
            "en": "As-Sa'di takes the verse the same way and says so in his first words: fa-ajabahum Allah, so Allah answered them. His gloss turns the question into a question about use: what benefit is there, for you and for them, in mentioning it and knowing the time of its coming? There is no result beneath that, he says. The Muyassar also reads the passage as a reply to the idolaters, who in its words asked mockingly. The article on 79:46 sets out that gloss, so it is not repeated here.",
            "bn": "সা'দীও আয়াতটি এভাবে পড়েন, আর তা বলে দেন প্রথম কথাতেই: ফাআজাবাহুমুল্লাহ, আল্লাহ তাদের জবাব দিলেন। তাঁর ব্যাখ্যায় প্রশ্নটা হয়ে যায় উপকারের প্রশ্ন। এর আলোচনায়, এর আগমনের সময় জানায় তোমার আর তাদের কী লাভ? তিনি বলেন, এর নিচে কোনো ফল নেই। মুয়াসসারও অংশটিকে মুশরিকদের প্রতি জবাব হিসেবে পড়ে, যারা তার ভাষায় প্রশ্ন করেছিল ঠাট্টার ছলে। ৭৯:৪৬-এর প্রবন্ধে সে ব্যাখ্যা আছে, তাই এখানে আর বলা হলো না।"
          },
          {
            "en": "So the commentators divide. At-Tabari reads the words as spoken to the Prophet ﷺ about his own frequent mention of the Hour. Al-Qurtubi sets out that reading first and then allows the second, a rebuke of the askers, with Ibn Abbas behind its meaning. As-Sa'di and the Muyassar read the reply as given to those who asked. Al-Baghawi's short gloss, you do not know it, fits either. This article keeps the division as it stands and does not settle it.",
            "bn": "তাফসীরকারেরা তাহলে দুই ভাগ। তাবারীর মতে কথাগুলো নবী ﷺ-কে বলা, কিয়ামত নিয়ে তাঁর ঘনঘন আলোচনার প্রসঙ্গে। কুরতুবী এ ব্যাখ্যা আগে আনেন, তারপর দ্বিতীয়টিকেও সম্ভব বলেন: প্রশ্নকারীদের ভর্ৎসনা, যার অর্থ ইবন আব্বাস (রাঃ) থেকে বর্ণিত। সা'দী আর মুয়াসসারের মতে জবাবটা প্রশ্নকারীদের উদ্দেশে। বাগাভীর ছোট ব্যাখ্যা, তুমি তা জানো না, দুই পাঠের সঙ্গেই মেলে। এ লেখা মতভেদটা যেমন আছে তেমনই রাখছে, কোনো পক্ষে রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Questioned and the Questioner",
          "bn": "যাকে প্রশ্ন, আর যিনি প্রশ্নকারী"
        },
        "p": [
          {
            "en": "Ibn Kathir reads 79:42 to 79:44 together and draws one conclusion: its knowledge is not with you, nor with anyone of the creation; its return and its reference are to Allah, the One who knows its time exactly. He sets beside it 7:187, where they ask the Prophet ﷺ as though he were well informed about it, and he is told to say that its knowledge is with Allah. Then he adds: for this reason, when Jibril (AS) asked the Messenger of Allah ﷺ about the time of the Hour, he replied that the one asked about it knows no better than the asker.",
            "bn": "ইবন কাসীর ৭৯:৪২ থেকে ৭৯:৪৪ একসঙ্গে পড়েন এবং একটি সিদ্ধান্তে পৌঁছান: এর জ্ঞান তোমার কাছে নেই, সৃষ্টির কারও কাছেই নেই। এর ফিরে যাওয়ার জায়গা আল্লাহ, তিনিই এর নির্দিষ্ট সময় জানেন। পাশে তিনি রাখেন ৭:১৮৭ আয়াত। সেখানে লোকেরা নবী ﷺ-কে এমনভাবে প্রশ্ন করে যেন তিনি এ বিষয়ে ভালো জানেন, আর তাঁকে বলতে বলা হয় যে এর জ্ঞান আল্লাহর কাছে। তারপর তিনি যোগ করেন: এ কারণেই জিবরীল (আঃ) যখন রাসূলুল্লাহ ﷺ-কে কিয়ামতের সময় সম্পর্কে জিজ্ঞেস করলেন, তিনি জবাব দিলেন, যাকে জিজ্ঞেস করা হচ্ছে সে প্রশ্নকারীর চেয়ে বেশি জানে না।"
          },
          {
            "en": "Ibn Kathir quotes the reply without a reference. It stands in Sahih al-Bukhari 50, from Abu Huraira (RA), at the end of an exchange in which the angel first asks about faith, Islam and ihsan. Asked last about the Hour, the Prophet ﷺ answers in a few words: the one asked knows no more than the one asking. He then names some of its portents, and the Hour is counted among five things that only Allah knows. The full wording is quoted in the article on 41:47, so it is not repeated here.",
            "bn": "ইবন কাসীর জবাবটি উদ্ধৃত করেন কোনো সূত্র ছাড়া। হাদিসটি আছে সহীহ বুখারী ৫০-এ, আবু হুরায়রা (রাঃ)-এর বর্ণনায়। সেখানে ফেরেশতা আগে ঈমান, ইসলাম ও ইহসান সম্পর্কে প্রশ্ন করেন, কিয়ামতের প্রশ্ন আসে সবার শেষে। নবী ﷺ অল্প কথায় জবাব দেন: যাকে জিজ্ঞেস করা হচ্ছে, সে প্রশ্নকারীর চেয়ে বেশি জানে না, এ ব্যাপারে দুজনের জ্ঞান একই। এরপর তিনি এর কিছু আলামত উল্লেখ করেন, আর কিয়ামতকে গণ্য করা হয় সেই পাঁচ বিষয়ের মধ্যে, যা আল্লাহ ছাড়া কেউ জানে না। পুরো বর্ণনাটি ৪১:৪৭-এর প্রবন্ধে উদ্ধৃত আছে, তাই এখানে আর তুলে দেওয়া হলো না।"
          },
          {
            "en": "Al-Bukhari's Arabic for that reply matches, word for word, the wording Ibn Kathir gives. The portents belong to the hadith's own subject; no commentary fetched for this verse explains them, so this article leaves them there. What matters here is who stands on each side of the exchange. The questioner is the angel who brought the revelation, and the Messenger who received it is the person questioned. Ma'arif al-Qur'an says the same in a sentence: Allah's wisdom did not pass this knowledge to any angel or prophet.",
            "bn": "জবাবের যে আরবি শব্দ বুখারীতে আছে, ইবন কাসীরের উদ্ধৃতি তার সঙ্গে হুবহু মেলে। আলামতগুলো হাদিসটির নিজস্ব আলোচনার বিষয়। এ আয়াতের জন্য আনা কোনো তাফসীর সেগুলোর ব্যাখ্যা দেয়নি, তাই এ লেখাও সেদিকে যাচ্ছে না। এখানে দেখার বিষয় হলো প্রশ্নোত্তরের দুই পাশে কারা। প্রশ্নকারী সেই ফেরেশতা, যিনি ওহী নিয়ে আসতেন। আর যাঁকে প্রশ্ন করা হলো, তিনি সেই রাসূল যিনি ওহী গ্রহণ করতেন। মাআরিফুল কুরআন কথাটা এক বাক্যে বলে: আল্লাহর হিকমত এ জ্ঞান কোনো ফেরেশতা বা নবীকে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Time Folded Away",
          "bn": "ভাঁজ করে রাখা সময়"
        },
        "p": [
          {
            "en": "As-Sa'di goes further than saying that the time is unknown. He gives a reason. Knowledge of the Hour, he says, holds no maslaha for the servants, no benefit for their religion or their worldly life; the benefit lies rather in its being hidden from them. For that reason Allah tawa, folded away, its knowledge from all of creation, and kept it to Himself alone. On this reading the question when is not only unanswerable. Even if it were answered, the answer would bring nothing useful with it.",
            "bn": "সময়টা অজানা, সা'দী শুধু এটুকু বলে থামেন না। তিনি কারণও দেন। তাঁর ভাষায়, কিয়ামতের সময় জানায় বান্দাদের কোনো মাসলাহাত নেই, দ্বীনেরও কোনো উপকার নেই, দুনিয়ারও না। উপকার বরং তা তাদের কাছে গোপন থাকায়। এ কারণেই আল্লাহ এর জ্ঞান সব সৃষ্টির কাছ থেকে তাওয়া করেছেন, ভাঁজ করে সরিয়ে রেখেছেন, আর নিজের কাছেই রেখে দিয়েছেন। এ ব্যাখ্যায় 'কবে' প্রশ্নটার উত্তর যে নেই তা-ই শুধু নয়। উত্তর মিললেও তাতে কাজের কিছু আসত না।"
          },
          {
            "en": "Why would a hidden time be the benefit? What follows is this article's reflection, not as-Sa'di's words, though it follows the line he draws. A known date invites calculation: a person could reckon how long remains and plan to change in the final stretch. A hidden date leaves every day carrying the same weight. The next verse but one, 79:45, gives the Prophet ﷺ a task in place of a date: to warn whoever fears it. A warning works in the present tense, while a date pushes everything into the future.",
            "bn": "গোপন থাকাটা উপকার হয় কীভাবে? নিচের কথাগুলো এ লেখার নিজের ভাবনা, সা'দীর ভাষ্য নয়, তবে তাঁর টানা রেখা ধরেই। তারিখ জানা থাকলে মানুষ হিসাব কষতে বসে। কত দিন বাকি, তা গুনে সে ঠিক করে নেয় শেষ দিকে গিয়ে বদলাবে। তারিখ গোপন থাকলে প্রতিটি দিনের ভার সমান থাকে। এর দুই আয়াত পরে ৭৯:৪৫ নবী ﷺ-কে তারিখের বদলে একটা দায়িত্ব দেয়: যে কিয়ামতকে ভয় করে তাকে সতর্ক করা। সতর্কবাণী কাজ করে আজকের দিনে, আর তারিখ সবকিছু ঠেলে দেয় ভবিষ্যতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Date, and No Verdict",
          "bn": "তারিখও নেই, রায়ও নেই"
        },
        "p": [
          {
            "en": "The second reading describes people who pressed the Prophet ﷺ for a date, in the Muyassar's words mockingly, while denying the thing they asked about. The verse describes what the text describes: those askers, in that time. It licenses nothing against any living person or community. It gives no one a warrant to call a questioner today a mocker, or to point at a neighbour and place him among the deniers of the Hour. A sincere question about the Hour receives the same answer from this verse: its time is with Allah.",
            "bn": "দ্বিতীয় ব্যাখ্যায় বর্ণনা আছে সেই লোকদের, যারা নবী ﷺ-এর কাছে তারিখ দাবি করত, মুয়াসসারের ভাষায় ঠাট্টার ছলে, অথচ যে বিষয়ে প্রশ্ন সেটাকেই তারা অস্বীকার করত। আয়াত বর্ণনা করে কেবল সেটুকু, যা তার ভাষায় আছে: সে সময়ের সেই প্রশ্নকারীরা। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কেউ প্রশ্ন করলে তাকে ঠাট্টাকারী বলার, কিংবা প্রতিবেশীর দিকে আঙুল তুলে তাকে কিয়ামত-অস্বীকারকারীদের দলে ফেলার কোনো অধিকারও কাউকে দেয় না। আন্তরিক প্রশ্নও এ আয়াত থেকে একই উত্তর পায়: এর সময় আল্লাহর কাছে।"
          },
          {
            "en": "Nor does the first reading license a judgement about the Prophet ﷺ. Its picture of the scene is al-Qurtubi's, in his own framing, and the reports beneath it are ones that at-Tabari and al-Qurtubi relay without a grading. What both readings share is the sense on which every commentator here agrees: the knowledge of the Hour's time is not with the Messenger, nor with any creature. Whoever names a year for the end of the world claims a knowledge that the Messenger ﷺ himself, asked directly, said he did not have.",
            "bn": "প্রথম ব্যাখ্যাও নবী ﷺ সম্পর্কে কোনো রায় দেওয়ার সুযোগ দেয় না। দৃশ্যের ছবিটা কুরতুবীর, তাঁর নিজের সাজানো। আর এর নিচে যে বর্ণনাগুলো, তাবারী ও কুরতুবী সেগুলো এনেছেন মান উল্লেখ না করে। দুই ব্যাখ্যার মিলের জায়গাটা এমন, যাতে এখানকার সব তাফসীরকার একমত: কিয়ামতের সময়ের জ্ঞান রাসূলের কাছে নেই, কোনো সৃষ্টির কাছেই নেই। কাজেই যে দুনিয়ার শেষের জন্য কোনো সাল ঠিক করে দেয়, সে এমন জ্ঞানের দাবি করে, যা সরাসরি জিজ্ঞেস করার পরও রাসূল ﷺ নিজের বলে দাবি করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "From When to How Ready",
          "bn": "কবে থেকে কতটা প্রস্তুত"
        },
        "p": [
          {
            "en": "Read slowly, the four words move the reader's attention. The askers in 79:42 wanted a date. The reply asks about the one being asked, and the verses around it supply a warner instead of a timetable. In the English abridgement of Ibn Kathir, the Messenger is sent to warn people of Allah's punishment, and whoever fears Allah, fears standing before Him and His threat, will follow him and succeed. That fear of standing before Him echoes 79:40, three verses earlier, where it marks the people whose refuge is the Garden.",
            "bn": "ধীরে পড়লে চারটি শব্দের এ আয়াত পাঠকের মনোযোগ অন্যদিকে ঘুরিয়ে দেয়। ৭৯:৪২-এর প্রশ্নকারীরা চেয়েছিল একটা তারিখ। জবাব প্রশ্ন তোলে যাঁকে জিজ্ঞেস করা হচ্ছে তাঁকে নিয়ে, আর আশপাশের আয়াত সময়সূচির বদলে দেয় একজন সতর্ককারী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, রাসূলকে পাঠানো হয়েছে মানুষকে আল্লাহর শাস্তি সম্পর্কে সতর্ক করতে। যে আল্লাহকে ভয় করে, তাঁর সামনে দাঁড়ানো আর তাঁর হুঁশিয়ারিকে ভয় করে, সে তাঁর অনুসরণ করবে এবং সফল হবে। তাঁর সামনে দাঁড়ানোর এ ভয় মনে করিয়ে দেয় তিনটি আয়াত আগের ৭৯:৪০-কে, যেখানে এ ভয়ই জান্নাতবাসীদের চিহ্ন।"
          },
          {
            "en": "So the verse hands back a different question. Not when the Hour will come, which no angel or prophet was told, but what it would find if it came now. That question has an answer, and the answer lies in the reader's own hands today: the prayer not yet made up, the wrong not yet put right, the desire not yet held back. The time stays with Allah. The readiness was never hidden, and it was never anyone else's work to supply on our behalf.",
            "bn": "আয়াতটি তাই হাতে তুলে দেয় অন্য এক প্রশ্ন। কিয়ামত কবে আসবে, তা কোনো ফেরেশতা বা নবীকেও জানানো হয়নি। প্রশ্ন হলো, এখনই এলে তা আমাকে কোন অবস্থায় পাবে। এ প্রশ্নের উত্তর আছে, আর সে উত্তর আজ পাঠকের নিজের হাতেই। যে নামায এখনো কাযা আদায় হয়নি, যে অন্যায়ের এখনো প্রতিকার হয়নি, যে কামনা এখনো সামলানো হয়নি। সময়টা আল্লাহর কাছেই থাকে। কিন্তু প্রস্তুতি কখনো গোপন ছিল না, আর তা অন্য কেউ আমাদের হয়ে করে দেবে, এমনও কখনো ছিল না।"
          }
        ]
      }
    ]
  },
  "79:46": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Last Reply",
          "bn": "সূরার শেষ জবাব"
        },
        "p": [
          {
            "en": "Surah an-Nazi'at closes on this verse, and with it closes an exchange that began four verses earlier. In 79:42 they ask about the Hour: when is its arrival? Al-Muyassar, explaining 79:43 to 79:46 as one passage, names the askers as the idolaters and says they asked mockingly, about the time when the Hour they were being threatened with would fall. Its gloss of the reply is brief: the Messenger has nothing of its knowledge, its return is to Allah, and his task regarding the Hour is to warn whoever fears it.",
            "bn": "সূরা আন-নাযিআত শেষ হয় এই আয়াতে, আর সঙ্গে শেষ হয় এক প্রশ্নোত্তর, যার শুরু চারটি আয়াত আগে। ৭৯:৪২ আয়াতে তারা কিয়ামত সম্পর্কে জানতে চায়: তা কখন ঘটবে? আল-মুয়াসসার ৭৯:৪৩ থেকে ৭৯:৪৬ পর্যন্ত আয়াতগুলোকে একটি অংশ ধরে ব্যাখ্যা করে। তার ভাষ্যে প্রশ্নকারীরা মুশরিক, আর প্রশ্নটা ছিল ঠাট্টার ছলে: যে কিয়ামতের ভয় তাদের দেখানো হচ্ছে, সেটা নামবে কবে? জবাবের ব্যাখ্যাও ছোট। এর জ্ঞানের কিছুই রাসূল ﷺ-এর হাতে নেই, এর ফয়সালা আল্লাহর কাছে। কিয়ামতের ব্যাপারে তাঁর কাজ এটুকুই: যে একে ভয় করে, তাকে সতর্ক করা।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the closing verses the same way. It calls the request a mala fide demand from the disbelievers that the Prophet ﷺ tell them the exact date and time of the Day of Judgement, and answers that this knowledge is Allah's own prerogative: His wisdom did not pass it to any angel or prophet, so the demand is futile. Then the last verse speaks. It does not say when the Hour will come. It says how long the life behind them will seem to the askers once it has come.",
            "bn": "মাআরিফুল কুরআনও শেষ আয়াতগুলো এভাবেই পড়ে। তার ভাষায় এটা ছিল কাফেরদের অসৎ উদ্দেশ্যের দাবি: নবী ﷺ যেন কিয়ামতের সঠিক দিন-তারিখ তাদের জানিয়ে দেন। মাআরিফুল কুরআনের জবাব, এ জ্ঞান একান্তই আল্লাহর এখতিয়ারে। তাঁর হিকমত এ খবর কোনো ফেরেশতা বা নবীকে দেয়নি, তাই দাবিটাই অর্থহীন। এরপর আসে সূরার শেষ আয়াত। কিয়ামত কবে আসবে, আয়াত সে কথা বলে না। বলে, কিয়ামত এসে গেলে পেছনে ফেলে আসা জীবনটা প্রশ্নকারীদের কাছে কত লম্বা মনে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Sees, and What",
          "bn": "কারা দেখবে, কী দেখবে"
        },
        "p": [
          {
            "en": "Kaannahum, as though they. At-Tabari identifies them as these deniers of the Hour, al-Qurtubi as the disbelievers, and al-Baghawi more narrowly as the disbelievers of Quraysh. The pronoun in yarawnaha, they see it, points back to the Hour of 79:42. At-Tabari spells out the moment as the day they see that the Hour has come, with the immensity of its terror; al-Muyassar as the day they see the Hour established; al-Baghawi glosses the seeing as beholding the Day of Resurrection with their own eyes.",
            "bn": "কাআন্নাহুম, যেন তারা। তাবারীর মতে এরা কিয়ামত অস্বীকারকারী সেই লোকেরা। কুরতুবী বলেন কাফেররা, আর বাগাভী আরও নির্দিষ্ট করে বলেন কুরাইশের কাফেররা। ইয়ারাওনাহা, তারা তা দেখবে: এখানে সর্বনামটি ফিরে যায় ৭৯:৪২ আয়াতের কিয়ামতের দিকে। তাবারী মুহূর্তটার ছবি দেন এভাবে: যেদিন তারা দেখবে কিয়ামত এসে গেছে, তার ভয়াবহতার বিশালতা নিয়ে। মুয়াসসার বলে, যেদিন তারা কিয়ামত কায়েম হতে দেখবে। বাগাভী এই দেখাকে ব্যাখ্যা করেন নিজের চোখে কিয়ামতের দিন প্রত্যক্ষ করা হিসেবে।"
          },
          {
            "en": "Ibn Kathir fixes the moment at one particular point in the scene: when they rise from their graves and go out to the place of gathering. Then, he says, they yastaqsirun, they reckon the span of their worldly life short, until it seems to them to have been an evening of a day or a forenoon of a day. The rest of the verse is that reckoning. It is made by people who have just stood up out of the earth, looking back over everything they lived before it.",
            "bn": "ইবন কাসীর মুহূর্তটাকে দৃশ্যের একটি নির্দিষ্ট জায়গায় স্থির করেন: যখন তারা কবর থেকে উঠে হাশরের ময়দানের দিকে যাবে। তখন, তাঁর ভাষায়, তারা ইয়াসতাকসিরূন, দুনিয়ার জীবনের মেয়াদকে খাটো মনে করবে। এতটাই খাটো যে মনে হবে, তা ছিল কোনো দিনের এক সন্ধ্যা কিংবা কোনো দিনের এক পূর্বাহ্ণ। আয়াতের বাকি অংশ সেই হিসাবেরই কথা। হিসাবটা করছে এমন মানুষ, যারা এইমাত্র মাটি ফুঁড়ে উঠে দাঁড়িয়েছে আর পেছন ফিরে দেখছে আগের গোটা জীবনটা।"
          },
          {
            "en": "The verse describes the deniers who asked about the Hour in mockery, and what they will feel on the day they see it. It is a description of them and licenses nothing against any living person or community; it gives no one a warrant to point at a neighbour and assign him to this verse. Al-Muyassar's gloss of 79:45 puts the warning where it lands, on whoever fears the Hour, and that is the seat the passage offers its reader: the place of the one who is warned.",
            "bn": "আয়াতটি সেই অস্বীকারকারীদের বর্ণনা দেয়, যারা ঠাট্টা করে কিয়ামতের কথা জিজ্ঞেস করেছিল, আর বলে কিয়ামত দেখার দিন তাদের কেমন লাগবে। এটা তাদেরই বর্ণনা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে এ আয়াতের লোক বানানোর অধিকারও কাউকে দেয় না। মুয়াসসার ৭৯:৪৫ আয়াতের ব্যাখ্যায় সতর্কবাণীকে রাখে তার আসল ঠিকানায়: যে কিয়ামতকে ভয় করে, তার কাছে। পাঠকের জন্য এ অংশে জায়গা ওই একটাই, সতর্ক হওয়া মানুষের জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Portions of Daylight",
          "bn": "দিনের আলোর দুই ভাগ"
        },
        "p": [
          {
            "en": "'Ashiyyatan aw duhaha: an evening or its forenoon. Ibn Kathir reports from Ibn Abbas (RA), through Juwaybir from ad-Dahhak, exact limits for both words. 'Ashiyyah is what lies between az-zuhr, the time of the midday prayer, and the setting of the sun; duha is what lies between sunrise and the middle of the day. Al-Muyassar adopts the same two limits in its own gloss: they will feel they stayed in the life of this world only from noon to sunset, or from sunrise to midday.",
            "bn": "আশিয়্যাতান আও দুহাহা: এক সন্ধ্যা অথবা তার পূর্বাহ্ণ। ইবন কাসীর জুওয়াইবির থেকে, তিনি দাহহাক থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে দুটি শব্দেরই নির্দিষ্ট সীমা বর্ণনা করেন। আশিয়্যাহ হলো জোহরের সময় থেকে সূর্য ডোবা পর্যন্ত, আর দুহা হলো সূর্য ওঠা থেকে দুপুর পর্যন্ত। মুয়াসসারও নিজের ব্যাখ্যায় এই দুই সীমাই নেয়। তার ভাষায়, তাদের মনে হবে দুনিয়ার জীবনে তারা থেকেছে কেবল জোহর থেকে সূর্যাস্ত পর্যন্ত, অথবা সূর্যোদয় থেকে দুপুর পর্যন্ত।"
          },
          {
            "en": "Read with those limits, the two options are the two halves of one day's light, the afternoon on one side and the morning on the other. Ibn Kathir's paraphrase keeps both tied to a day: an evening of a day, or a forenoon of a day. Al-Qurtubi adds the word qadr, measure: the measure of an evening, or the measure of the forenoon that adjoins that evening. And he states the purpose of the phrase outright: the intent is to make the span of the world small.",
            "bn": "এই সীমা ধরে পড়লে বিকল্প দুটি একই দিনের আলোর দুই অর্ধেক: একদিকে বিকেল, অন্যদিকে সকাল। ইবন কাসীরের ব্যাখ্যাতেও দুটোই দিনের সঙ্গে বাঁধা: কোনো দিনের এক সন্ধ্যা, অথবা কোনো দিনের এক পূর্বাহ্ণ। কুরতুবী যোগ করেন 'কদর' শব্দটি, অর্থাৎ পরিমাণ। এক সন্ধ্যার পরিমাণ, অথবা সেই সন্ধ্যার লাগোয়া পূর্বাহ্ণের পরিমাণ। আর কথাটার উদ্দেশ্যও তিনি খোলাখুলি বলে দেন: দুনিয়ার মেয়াদকে অল্প করে দেখানোই এখানে লক্ষ্য।"
          },
          {
            "en": "Al-Qurtubi also reports, from ad-Dahhak from Ibn Abbas (RA), a reading of the whole phrase that drops the two halves altogether: as though, on the day they see it, they had stayed but a single day. Ibn Kathir's report, through the same ad-Dahhak, divides the day into its halves; al-Qurtubi's report gathers them back into one. The two do not contradict each other. Whether it is called a day or half of one, the years have shrunk to something a person could live through between two meals.",
            "bn": "কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে পুরো কথাটার আরেকটি পাঠও বর্ণনা করেন, যেখানে দুই অর্ধেকের ভাগ নেই: যেদিন তারা তা দেখবে, মনে হবে তারা যেন মাত্র একটি দিন থেকেছে। ইবন কাসীরের বর্ণনা, একই দাহহাকের সূত্রে, দিনটাকে দুই ভাগে ভাগ করে। কুরতুবীর বর্ণনা ভাগ দুটোকে আবার এক দিনে জুড়ে দেয়। দুটোর মধ্যে বিরোধ নেই। এক দিন বলা হোক বা আধা দিন, বছরের পর বছর গুটিয়ে এসে দাঁড়িয়েছে এমন এক সময়ে, যা মানুষ দুই বেলা খাবারের মাঝখানেই পার করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Forenoon Owned by an Evening",
          "bn": "সন্ধ্যার নিজের পূর্বাহ্ণ"
        },
        "p": [
          {
            "en": "The grammar raised a question early. Al-Qurtubi and al-Baghawi both quote the grammarian al-Farra': does an evening have a forenoon? The forenoon belongs to the front of the day. Yet the verse says duhaha, its forenoon, with the pronoun pointing back to the evening. Al-Farra' answers from the speech of the Arabs, who say: I will come to you in the evening or its morning, and I will come to you in the morning or its evening. In al-Qurtubi's report, the forenoon is attached to the evening because both belong to the one day in which the evening falls.",
            "bn": "ব্যাকরণ নিয়ে একটা প্রশ্ন শুরুতেই উঠেছিল। কুরতুবী ও বাগাভী দুজনেই ব্যাকরণবিদ ফাররার কথা উদ্ধৃত করেন: সন্ধ্যার আবার পূর্বাহ্ণ হয় নাকি? পূর্বাহ্ণ তো দিনের শুরুর অংশ। অথচ আয়াত বলছে দুহাহা, তার পূর্বাহ্ণ, আর সর্বনামটি ফিরে যাচ্ছে সন্ধ্যার দিকে। ফাররা জবাব দেন আরবদের মুখের ভাষা থেকে। তারা বলে: তোমার কাছে আসব সন্ধ্যায় বা তার সকালে, আবার বলে: আসব সকালে বা তার সন্ধ্যায়। কুরতুবীর বর্ণনায়, পূর্বাহ্ণকে সন্ধ্যার সঙ্গে জুড়ে দেওয়া হয়েছে, কারণ দুটোই সেই একই দিনের, যে দিনে সন্ধ্যাটি পড়ে।"
          },
          {
            "en": "At-Tabari makes the same argument in his own words. He glosses the phrase as the evening of a day or the forenoon of that same evening, cites the identical Arab expression, and explains that ghadah, morning, is used for the first part of the day and 'ashiyyah for its last. His conclusion is a single sentence: illa 'ashiyyatan aw duhaha means only the end of a day or its beginning. A footnote in the printed text traces the argument and its evidence back to al-Farra''s Ma'ani al-Qur'an.",
            "bn": "তাবারী একই যুক্তি দেন নিজের ভাষায়। তিনি কথাটির ব্যাখ্যা করেন কোনো দিনের সন্ধ্যা, অথবা সেই সন্ধ্যারই পূর্বাহ্ণ হিসেবে। তারপর আরবদের ঠিক ওই কথাটিই উদ্ধৃত করে বুঝিয়ে দেন, গাদাহ বা সকাল বলা হয় দিনের প্রথম অংশকে, আর আশিয়্যাহ বলা হয় শেষ অংশকে। তাঁর উপসংহার এক বাক্যের: ইল্লা আশিয়্যাতান আও দুহাহা মানে কেবল কোনো দিনের শেষভাগ অথবা তার শুরু। ছাপা সংস্করণের এক পাদটীকা যুক্তিটি ও তার প্রমাণ ফাররার মাআনিল কুরআন পর্যন্ত খুঁজে দেখায়।"
          },
          {
            "en": "The evidence is a line of verse which al-Farra' said a man of Banu 'Uqayl recited to him, and which both at-Tabari and al-Qurtubi quote: we fell upon 'Amir in their home at daybreak, on the evening of the new moon or its sirar. Al-Farra' read it as the evening of the new moon, or the sirar of that evening, and judged it a rarer use than the everyday I will come to you in the morning or its evening. The construction was at home in Arabic: one part of a day could be spoken of as belonging to another part of the same day.",
            "bn": "প্রমাণ হিসেবে আছে একটি কবিতার চরণ, যা ফাররার ভাষ্যমতে বনু উকাইলের এক লোক তাঁকে আবৃত্তি করে শুনিয়েছিল। তাবারী ও কুরতুবী দুজনেই চরণটি উদ্ধৃত করেন: আমরা ভোরবেলা আমিরের লোকদের ওপর তাদের ঘরে চড়াও হয়েছিলাম, নতুন চাঁদের সন্ধ্যায় অথবা তার সিরারে। ফাররা এর অর্থ নেন নতুন চাঁদের সন্ধ্যা, অথবা সেই সন্ধ্যার সিরার। তাঁর বিচারে এই প্রয়োগ রোজকার 'আসব সকালে বা তার সন্ধ্যায়' কথাটির চেয়েও বিরল। বোঝা যায়, আরবি ভাষায় এমন গঠন অচেনা ছিল না। একই দিনের এক অংশকে অন্য অংশের 'তার' বলে উল্লেখ করা চলত।"
          }
        ]
      },
      {
        "h": {
          "en": "In the World, or the Grave?",
          "bn": "দুনিয়ায়, নাকি কবরে?"
        },
        "p": [
          {
            "en": "Where did they stay so briefly? Most of the fetched commentaries answer: in the world. At-Tabari writes that they did not stay in the world except the evening of a day; al-Muyassar says in the life of this world; Ibn Kathir speaks of the span of worldly life; al-Qurtubi's first gloss reads lam yalbathu as in their worldly life; al-Baghawi's first gloss is in the world. Qatada's line, carried by both at-Tabari and Ibn Kathir, says the same: the time of the world in the eyes of the people when they beheld the hereafter.",
            "bn": "এত অল্প সময় তারা কোথায় থেকেছিল? হাতে থাকা তাফসীরগুলোর বেশির ভাগের উত্তর: দুনিয়ায়। তাবারী লেখেন, দুনিয়ায় তারা কোনো দিনের এক সন্ধ্যার বেশি থাকেনি। মুয়াসসার বলে দুনিয়ার জীবনে। ইবন কাসীর বলেন দুনিয়ার জীবনের মেয়াদের কথা। কুরতুবীর প্রথম ব্যাখ্যায় লাম ইয়ালবাসূ মানে তাদের দুনিয়ার জীবনে, আর বাগাভীর প্রথম ব্যাখ্যাও দুনিয়ায়। কাতাদার একটি কথা তাবারী ও ইবন কাসীর দুজনেই এনেছেন, সেটাও একই কথা বলে: আখিরাত চোখের সামনে দেখার পর লোকদের চোখে দুনিয়ার সময়টুকু।"
          },
          {
            "en": "A second reading appears in two of the commentaries, each time introduced with qila, it has been said, and with no name attached. Al-Baghawi adds after his first gloss: and it is said, in their graves. Al-Qurtubi gives the reason behind it: they will count their stay in the graves short because of the terror they behold. The Arabic verb lam yalbathu, they did not remain, names no place, which is what leaves room for both. The English and Bengali translations used here both add 'in the world' in brackets, the first reading. Neither commentator weighs the two, and this article does not either.",
            "bn": "দ্বিতীয় একটি পাঠ পাওয়া যায় দুটি তাফসীরে। দুবারই তা আসে 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে, কারও নাম ছাড়া। বাগাভী প্রথম ব্যাখ্যার পরে যোগ করেন: আর বলা হয়, তাদের কবরে। কুরতুবী এর কারণ দেন: যে ভয়াবহতা তারা দেখবে, তার কারণে কবরে কাটানো সময়কে তারা খাটো মনে করবে। আরবি ক্রিয়া লাম ইয়ালবাসূ, তারা থাকেনি, কোনো জায়গার নাম বলে না, তাই দুই পাঠেরই সুযোগ থাকে। এখানে ব্যবহৃত ইংরেজি ও বাংলা দুই অনুবাদই বন্ধনীতে যোগ করেছে 'পৃথিবীতে', যা প্রথম পাঠ। দুই তাফসীরের কেউই একটিকে অন্যটির ওপর প্রাধান্য দেননি, এ লেখাও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes the Years Shrink",
          "bn": "বছরগুলো কেন গুটিয়ে যায়"
        },
        "p": [
          {
            "en": "The commentators also name what does the shrinking, and the word three of them share is hawl, terror. At-Tabari sets the immensity of the Hour's terror beside the moment they see that it has come, and then gives the measure: the evening of a day, or its forenoon. Al-Muyassar names the same cause in so many words: they will feel they stayed so little li-hawl as-sa'ah, because of the terror of the Hour. Al-Qurtubi, explaining the graves reading, uses the same word again: for the terror they behold.",
            "bn": "কিসে এই গুটিয়ে যাওয়া ঘটে, তাফসীরকারেরা সেটাও বলেন, আর তিনজনের ব্যাখ্যায় শব্দ একটাই: হাওল, ভয়াবহতা। তাবারী কিয়ামতের ভয়াবহতার বিশালতাকে রাখেন সেই মুহূর্তের পাশে, যখন তারা দেখবে কিয়ামত এসে গেছে। তারপর দেন মাপটা: কোনো দিনের এক সন্ধ্যা, অথবা তার পূর্বাহ্ণ। মুয়াসসার কারণটা সরাসরি বলে: লি-হাওলিস সাআহ, কিয়ামতের ভয়াবহতার কারণে তাদের মনে হবে এত অল্প সময় থেকেছে। কবরের পাঠ ব্যাখ্যা করতে গিয়ে কুরতুবীও একই শব্দ আনেন: যে ভয়াবহতা তারা দেখবে, তার কারণে।"
          },
          {
            "en": "Qatada's line puts the matter in the eyes of the viewer: the time of the world as it looks to people once they have beheld the hereafter with their own eyes. Nothing in the line says the years were short while they were being lived. It says that when the hereafter is in view, the years are measured against it, and against it they come to an evening. Ibn Kathir's verb says the same from the other side: yastaqsirun, they find the span short, a judgement they themselves make on that day.",
            "bn": "কাতাদার কথাটি বিষয়টাকে রাখে দর্শকের চোখে: আখিরাত নিজের চোখে দেখে ফেলার পর লোকদের কাছে দুনিয়ার সময় কেমন দেখায়, সেই কথা। কথাটি কোথাও বলে না যে বছরগুলো কাটানোর সময়েও ছোট ছিল। বলে, আখিরাত চোখের সামনে এলে বছরগুলো মাপা হয় তার পাশে রেখে, আর তার পাশে সেগুলো এক সন্ধ্যায় এসে ঠেকে। ইবন কাসীরের ক্রিয়াটিও অন্য দিক থেকে একই কথা বলে: ইয়াসতাকসিরূন, তারা মেয়াদটাকে খাটো মনে করে। বিচারটা সেদিন তারা নিজেরাই করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Hour of a Day",
          "bn": "দিনের এক প্রহর"
        },
        "p": [
          {
            "en": "Two of the commentators set one verse beside this one. Al-Qurtubi quotes lam yalbathu illa sa'atan min nahar, they did not stay but an hour of a day, as another statement of the same lessening of the world's span. Al-Baghawi gives the full sentence with its place, al-Ahqaf 35, and calls it a parallel: as though, on the day they see what they are promised, they had not remained except an hour of a day. In 46:35 those words follow a command to the Prophet ﷺ to be patient as the messengers of firm resolve were patient.",
            "bn": "দুজন তাফসীরকার এ আয়াতের পাশে আরেকটি আয়াত রাখেন। কুরতুবী উদ্ধৃত করেন লাম ইয়ালবাসূ ইল্লা সাআতাম মিন নাহার, তারা দিনের এক প্রহরের বেশি থাকেনি। তাঁর কাছে এটা দুনিয়ার মেয়াদকে অল্প করে দেখানোর একই কথার আরেক রূপ। বাগাভী পুরো বাক্যটি দেন সূরা আল-আহকাফের ৩৫ নম্বর আয়াত উল্লেখ করে, আর একে বলেন এ আয়াতের সমতুল্য: যেদিন তারা দেখবে যার ওয়াদা তাদের দেওয়া হয়েছে, মনে হবে তারা যেন দিনের এক প্রহরের বেশি থাকেনি। ৪৬:৩৫ আয়াতে এ কথার আগে নবী ﷺ-কে আদেশ দেওয়া হয়েছে, দৃঢ় সংকল্পের রাসূলগণ যেমন ধৈর্য ধরেছিলেন, তিনিও যেন তেমনি ধৈর্য ধরেন।"
          },
          {
            "en": "The frames are close: kaannahum yawma yarawna, as though, on the day they see. There they see what they were promised; here they see the Hour. There the stay is an hour of a day; here it is an evening or its forenoon. Within an-Nazi'at itself the word duhaha has already been heard once, in 79:29, where Allah darkened the night of the sky He built and brought out its duha. The same word that there named the daylight of creation here measures the whole of a life, looked back on from the Hour.",
            "bn": "দুই আয়াতের কাঠামো খুব কাছাকাছি: কাআন্নাহুম ইয়াওমা ইয়ারাওনা, যেন তারা, যেদিন দেখবে। সেখানে তারা দেখবে যার ওয়াদা দেওয়া হয়েছিল, এখানে দেখবে কিয়ামত। সেখানে থাকার মেয়াদ দিনের এক প্রহর, এখানে এক সন্ধ্যা বা তার পূর্বাহ্ণ। সূরা আন-নাযিআতের ভেতরেই দুহাহা শব্দটি আগে একবার এসেছে, ৭৯:২৯ আয়াতে। সেখানে আল্লাহ তাঁর গড়া আকাশের রাতকে অন্ধকারে ঢেকেছেন আর বের করে এনেছেন তার দুহা, দিনের আলো। যে শব্দ সেখানে সৃষ্টির দিনের আলোর নাম ছিল, এখানে সেটাই হয়ে গেছে গোটা এক জীবনের মাপ, কিয়ামত থেকে পেছন ফিরে দেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Evening Lasts",
          "bn": "সন্ধ্যা থাকতে থাকতেই"
        },
        "p": [
          {
            "en": "None of the fetched commentaries attaches a hadith to this verse, so none is quoted here; the narrations Ma'arif al-Qur'an gives in this stretch belong to its discussion of 79:40. That verse described the one who feared standing before his Lord, and 79:45 names the one the warning serves: whoever fears the Hour. For that reader the verse is not a threat aimed at someone else. It is a way of seeing his own years now, before the day on which everyone will see them so.",
            "bn": "হাতে থাকা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। এ অংশে মাআরিফুল কুরআন যে বর্ণনাগুলো আনে, সেগুলো ৭৯:৪০ আয়াতের আলোচনার। ওই আয়াতে আছে সেই মানুষের কথা, যে রবের সামনে দাঁড়ানোর ভয় করেছিল। আর ৭৯:৪৫ আয়াত বলে দেয় সতর্কবাণী কার কাজে লাগে: যে কিয়ামতকে ভয় করে, তার। এমন পাঠকের কাছে আয়াতটি অন্য কারও দিকে তাক করা হুমকি নয়। এটা আজই নিজের বছরগুলোকে দেখার একটা চোখ, সেদিনের আগে, যেদিন সবাই সেগুলো এভাবেই দেখবে।"
          },
          {
            "en": "The askers wanted a date, and the surah gave none. The reader can put a different question to himself: if the whole of a life can come to seem part of one day, what is this part of it for? None of this makes the day worthless. An afternoon holds real work, and a forenoon is half the daylight. What the verse takes away is the feeling that there will be plenty of time later, and it does so while the evening is still going on and something can still be done in it.",
            "bn": "প্রশ্নকারীরা তারিখ চেয়েছিল, সূরা কোনো তারিখ দেয়নি। পাঠক নিজেকে অন্য একটা প্রশ্ন করতে পারেন: গোটা জীবনটাই যদি একদিন মনে হয় এক দিনের একটা অংশ, তাহলে এই অংশটুকু কিসের জন্য? এতে দিনটা মূল্যহীন হয়ে যায় না। এক বিকেলে অনেক কাজ ধরে, আর পূর্বাহ্ণ তো দিনের আলোর অর্ধেক। আয়াতটি যা কেড়ে নেয়, তা হলো 'পরে অনেক সময় পাওয়া যাবে' এই ধারণা। আর কেড়ে নেয় এমন সময়ে, যখন সন্ধ্যা এখনো চলছে, এখনো তাতে কিছু করা যায়।"
          }
        ]
      }
    ]
  }
});
