/**
 * Tadabbur long-form articles — surah 89.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "89:1": {
    "sections": [
      {
        "h": {
          "en": "Daybreak Opens the Surah",
          "bn": "ভোর দিয়ে সূরার শুরু"
        },
        "p": [
          {
            "en": "Wal-fajr: and by the dawn. The surah's first verse is one Arabic word, and it begins a chain. Al-Qurtubi counts five oaths in the opening verses: the dawn, ten nights, the even, the odd, and the night as it moves on. The Muyassar folds them into one sentence: Allah swore by the time of dawn, the first ten nights of Dhul-Hijjah, every even and single thing, and the night travelling with its darkness, then asked whether these oaths are not enough for a person of sense.",
            "bn": "ওয়াল ফাজর: ঊষার শপথ। সূরার প্রথম আয়াত মাত্র একটি আরবি শব্দ, আর এখান থেকেই শুরু হয় শপথের এক মালা। কুরতুবী শুরুর আয়াতগুলোতে পাঁচটি শপথ গোনেন: ঊষা, দশটি রাত, জোড়, বেজোড়, আর চলে যেতে থাকা রাত। মুয়াসসার সবগুলোকে এক বাক্যে বেঁধে দেয়। আল্লাহ শপথ করেছেন ফজরের সময়ের, জিলহজের প্রথম দশ রাতের, প্রতিটি জোড় ও বেজোড়ের, আর আঁধার নিয়ে বয়ে চলা রাতের। তারপর প্রশ্ন রেখেছেন, বোধসম্পন্ন মানুষের জন্য এই শপথগুলো কি যথেষ্ট নয়?"
          },
          {
            "en": "As-Sa'di explains why the dawn heads the list. It ends the night and opens the day, and in the night turning away and the day coming on are signs of the completeness of Allah's power, and that He alone arranges every affair and alone deserves worship. Ibn Kathir opens the surah with a report relayed from an-Nasa'i, on the length of a congregational prayer, that names this surah. I could not confirm it in a hadith collection, so it is only mentioned.",
            "bn": "তালিকার মাথায় ঊষা কেন, সা'দী তা বুঝিয়ে দেন। ঊষা রাতের শেষ প্রান্ত আর দিনের সামনের ভাগ। রাত পিঠ ফিরিয়ে চলে যায়, দিন এগিয়ে আসে, আর এই পালাবদলে আছে এমন নিদর্শন, যা আল্লাহর পূর্ণ ক্ষমতার দিকে ইশারা করে। ইশারা করে এদিকেও যে সব কাজের ব্যবস্থাপক তিনি একাই, আর ইবাদত কেবল তাঁরই প্রাপ্য। ইবন কাসীর সূরাটির শুরুতে নাসাঈ থেকে একটি বর্ণনা আনেন। বিষয় জামাতের নামাজে ইমাম কতটা লম্বা করবেন, আর সেখানে এ সূরার নাম এসেছে। কোনো হাদিসগ্রন্থে আমি এটি মিলিয়ে দেখতে পারিনি, তাই এখানে শুধু উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Morning, or One",
          "bn": "প্রতিটি সকাল, নাকি একটি"
        },
        "p": [
          {
            "en": "The commentators agree on the word and differ on its reach. Ibn Kathir calls the dawn well known: it is the morning, as 'Ali, Ibn 'Abbas, Mujahid, 'Ikrimah and as-Suddi said. Al-Qurtubi describes it as the darkness bursting open onto the day, every day, naming 'Ali, Ibn az-Zubayr and Ibn 'Abbas (RA), and Ma'arif al-Qur'an likewise calls the word general: any dawn, the daily change that turns a person towards Allah's power.",
            "bn": "শব্দটির অর্থে তাফসীরকারেরা একমত, তবে তার পরিধি নিয়ে মত ভিন্ন। ইবন কাসীর বলেন, ফজর তো জানা কথা, অর্থ সকাল। এ মতের জন্য তিনি নাম নেন আলী (রাঃ), ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা ও সুদ্দীর। কুরতুবীর ব্যাখ্যায় ফজর হলো রোজকার সেই মুহূর্ত, যখন আঁধার ফেটে দিন বেরিয়ে আসে। এখানে তিনি আলী, ইবনুয যুবাইর ও ইবন আব্বাসের নাম নেন। মাআরিফুল কুরআনও শব্দটিকে সাধারণ বলে, যেকোনো ভোরই এর অর্থ। প্রতিদিনের এই বড় পরিবর্তন মানুষের মনকে আল্লাহর ক্ষমতার দিকে ফেরায়।"
          },
          {
            "en": "Other early readers fixed it to one day. Ibn Kathir reports from Masruq, Mujahid and Muhammad ibn Ka'b that the dawn of the Day of Sacrifice is meant in particular, as the close of the ten nights. Al-Qurtubi reports from Qatadah the dawn of the first day of Muharram, the dawn from which the year bursts open, and al-Baghawi reports the same from Qatadah. Ad-Dahhak, in both al-Qurtubi and al-Baghawi, said the dawn of Dhul-Hijjah, because the ten nights are joined to it.",
            "bn": "প্রথম যুগের আরও কয়েকজন একে একটি নির্দিষ্ট দিনে বেঁধেছেন। ইবন কাসীর মাসরুক, মুজাহিদ ও মুহাম্মাদ ইবন কা'ব থেকে বর্ণনা করেন, বিশেষভাবে কুরবানির দিনের ভোর বোঝানো হয়েছে, যা দশটি রাতের সমাপ্তি। কুরতুবী কাতাদা থেকে আনেন মুহাররমের প্রথম দিনের ভোর, যে ভোর থেকে বছর ফুটে বের হয়। বাগাভীও কাতাদা থেকে একই কথা বর্ণনা করেন। কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই দাহহাক বলেছেন জিলহজের ভোর। কারণ দশ রাত এর সঙ্গে জোড়া লাগানো।"
          },
          {
            "en": "A third group read it as worship. At-Tabari reports, through a chain to Ibn 'Abbas, that it means the Fajr prayer; al-Baghawi reports the same from Ibn 'Abbas through 'Atiyyah, and Ibn Kathir names 'Ikrimah for the prayer offered at that hour. A fourth reading widens it: at-Tabari has Ibn 'Abbas saying the dawn is the daytime, and al-Qurtubi explains that the whole day is named after its first part. At-Tabari lists these views and, in the text fetched for this verse, gives no preference among them.",
            "bn": "তৃতীয় একদল ফজরকে দেখেছেন ইবাদত হিসেবে। তাবারী এক সনদে ইবন আব্বাস থেকে বর্ণনা করেন, এর অর্থ ফজরের নামাজ। বাগাভীও আতিয়্যার সূত্রে ইবন আব্বাস থেকে একই কথা আনেন, আর ইবন কাসীর ওই সময়ে আদায় করা নামাজের মতের জন্য ইকরিমার নাম নেন। চতুর্থ একটি মত অর্থটা আরও ছড়িয়ে দেয়। তাবারীর বর্ণনায় ইবন আব্বাস বলেছেন, ফজর মানে দিন। কুরতুবী ব্যাখ্যা করেন, গোটা দিনকে তার শুরুর অংশের নামে ডাকা হয়েছে। এই আয়াতের যে পাঠ আমার সামনে আছে, তাতে তাবারী মতগুলো সাজিয়ে দেন, কোনোটিকে প্রাধান্য দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day With No Eve",
          "bn": "যে দিনের আগে রাত নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the reasoning behind the Day of Sacrifice reading, in a report from Ibn Jurayj through 'Ata' from Ibn 'Abbas. Allah gave every day a night before it except the Day of Sacrifice, which has no night of its own before it or after it, because the Day of 'Arafah has two nights: the one before it and the one after it. Whoever reaches the standing place in the night after 'Arafah has caught the Hajj, until the dawn of the Day of Sacrifice rises. Al-Qurtubi adds that this is Mujahid's view.",
            "bn": "কুরবানির দিনের ভোরের মতটির পেছনের যুক্তি কুরতুবী দেন ইবন জুরাইজের একটি বর্ণনায়, যা আতা হয়ে ইবন আব্বাস পর্যন্ত গেছে। আল্লাহ প্রতিটি দিনের আগে একটি রাত রেখেছেন, শুধু কুরবানির দিন ছাড়া। ওই দিনের আগে বা পরে তার নিজের কোনো রাত নেই। কারণ আরাফার দিনের রাত দুটি, একটি আগে, একটি পরে। আরাফার পরের রাতে যে অবস্থানস্থলে পৌঁছে যায়, সে হজ পেয়ে যায়, আর এ সুযোগ থাকে কুরবানির দিনের ভোর ফোটা পর্যন্ত। কুরতুবী যোগ করেন, এটাই মুজাহিদের মত।"
          },
          {
            "en": "Ma'arif al-Qur'an carries the same argument, naming al-Qurtubi, and draws the conclusion that the dawn of that day holds a special place among all the days of the year. As-Sa'di stays with the daily dawn and adds a second reason for swearing by it: a prayer of great merit falls at that time, one held in high honour, and it is fitting that Allah should swear by it.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর নাম নিয়ে একই যুক্তি তুলে ধরে, আর সিদ্ধান্ত টানে যে বছরের সব দিনের মধ্যে ওই দিনের ভোরের আলাদা মর্যাদা আছে। সা'দী থাকেন রোজকার ভোরের সঙ্গেই, আর এর শপথের পেছনে দ্বিতীয় একটি কারণ যোগ করেন। ওই সময়ে আদায় হয় এক মহা ফজিলতের নামাজ, যাকে বড় সম্মানের চোখে দেখা হয়। এমন জিনিসের শপথ আল্লাহ করবেন, সেটাই মানানসই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Nights Without a Name",
          "bn": "নামহীন দশ রাত"
        },
        "p": [
          {
            "en": "The second oath, wa-layalin 'ashr, and by ten nights, does not say which ten. At-Tabari reports the first ten of Dhul-Hijjah from Ibn 'Abbas through several chains, from Ibn az-Zubayr (from the start of the month to the Day of Sacrifice), and from Masruq, 'Ikrimah, Mujahid, Qatadah and ad-Dahhak. He then gives his verdict: the correct view is the ten of al-Adha, because the authorities among the interpreters agree on it. Ibn Kathir calls this first view correct, and the Muyassar adopts it without comment.",
            "bn": "দ্বিতীয় শপথ, ওয়া লায়ালিন আশর, দশটি রাতের শপথ। কোন দশটি, তা আয়াত বলে না। তাবারী জিলহজের প্রথম দশের মতটি আনেন ইবন আব্বাস থেকে কয়েকটি সনদে, ইবনুয যুবাইর থেকে (মাসের শুরু থেকে কুরবানির দিন পর্যন্ত), আর মাসরুক, ইকরিমা, মুজাহিদ, কাতাদা ও দাহহাক থেকে। তারপর রায় দেন: সঠিক মত হলো কুরবানির দশ, কারণ তাফসীরের নির্ভরযোগ্য আলেমরা এতে একমত। ইবন কাসীরও এই প্রথম মতকেই সঠিক বলেন, আর মুয়াসসার কোনো মন্তব্য ছাড়াই এটা গ্রহণ করে।"
          },
          {
            "en": "Other readings are on record. Ibn Kathir reports through Abu Zabyan from Ibn 'Abbas that the first ten of Ramadan are meant; al-Qurtubi gives the last ten of Ramadan from Ibn 'Abbas and ad-Dahhak. Al-Baghawi too reports ten nights of Ramadan from both men. At-Tabari has Ibn Zayd naming the first of Dhul-Hijjah and also the opening ten of Muharram, and al-Baghawi gives the Muharram view to Yaman ibn Rabab, with 'Ashura as its tenth. As-Sa'di holds that the ten are either those of Ramadan or those of Dhul-Hijjah.",
            "bn": "আরও কয়েকটি মত বর্ণিত আছে। ইবন কাসীর আবু যাবইয়ানের সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন, এখানে রমজানের প্রথম দশটি রাত বোঝানো হয়েছে। কুরতুবী রমজানের শেষ দশের কথা আনেন ইবন আব্বাস ও দাহহাকের নামে। বাগাভীও এ দুজনের কাছ থেকে রমজানের দশ রাতের কথা আনেন। তাবারীর বর্ণনায় ইবন যায়দ জিলহজের প্রথম দশের কথা বলেন, আবার মুহাররমের শুরুর দশের কথাও বলেন। বাগাভী মুহাররমের মতটি দেন ইয়ামান ইবন রাবাবের নামে, যার দশম দিন আশুরা। সা'দীর মতে দশ রাত হয় রমজানের, নয়তো জিলহজের।"
          },
          {
            "en": "As-Sa'di gives a reason for each: the ten nights of Ramadan hold Laylat al-Qadr, better than a thousand months, and the days of Dhul-Hijjah hold the standing at 'Arafah and much of the Hajj. Masruq, in at-Tabari and al-Qurtubi, links the ten to the ten nights by which Musa's (AS) appointment was completed in 7:142. Al-Qurtubi also notes the grammar: the ten are left indefinite, without the article, to mark their distinction, because the definite form would not carry the sense of excellence that the indefinite gives.",
            "bn": "প্রতিটি মতের পক্ষে সা'দী একটি করে কারণ দেখান। রমজানের দশটি রাতের ভেতর আছে লাইলাতুল কদর, যা হাজার মাসের চেয়ে উত্তম। আর জিলহজের দিনগুলোতে আছে আরাফায় অবস্থান আর হজের অনেক আমল। তাবারী ও কুরতুবী দুজনের বর্ণনাতেই মাসরুক এই দশকে মিলিয়েছেন সেই দশ রাতের সঙ্গে, যা দিয়ে ৭:১৪২ আয়াতে মূসা (আঃ)-এর নির্ধারিত সময় পূর্ণ করা হয়েছিল। কুরতুবী ব্যাকরণের দিকেও দৃষ্টি দেন। দশ রাতকে আলিফ-লাম ছাড়া অনির্দিষ্ট রাখা হয়েছে তাদের বিশেষ মর্যাদা বোঝাতে। নির্দিষ্ট রূপে বললে অনির্দিষ্ট রূপের ভেতরের সেই শ্রেষ্ঠত্বের ভাব আসত না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Narrations Can Carry",
          "bn": "বর্ণনা কতটা বইতে পারে"
        },
        "p": [
          {
            "en": "Under the ten nights Ibn Kathir cites a narration of Ibn 'Abbas, attributing it to al-Bukhari. Al-Bukhari records it (no. 969), and only its gist is given here. The Prophet ﷺ said that no good deeds done on other days are better than those done on these. He was asked whether even jihad was not, and he excepted only the man who puts himself and his property at risk and brings neither back. The reflection on 22:28 gives the wording in full. At-Tirmidhi records it too (no. 757), in other words, and grades it hasan sahih gharib.",
            "bn": "দশটি রাতের আলোচনায় ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন এবং সেটিকে বুখারীর বলে উল্লেখ করেন। বুখারী এটি এনেছেন (নং ৯৬৯)। এখানে শুধু এর সারকথা রইল। নবী ﷺ বলেছেন, অন্য কোনো দিনের নেক আমল এই দিনগুলোর আমলের চেয়ে উত্তম নয়। তাঁকে জিজ্ঞেস করা হলো, জিহাদও কি নয়? তিনি আলাদা রাখলেন শুধু সেই মানুষকে, যে নিজের জান ও মাল ঝুঁকিতে ফেলে বের হয়, আর কোনোটিই ফিরিয়ে আনে না। পুরো ভাষ্য আছে ২২:২৮ আয়াতের আলোচনায়। তিরমিযীও এটি অন্য শব্দে এনেছেন (নং ৭৫৭) এবং একে হাসান সহীহ গরীব বলেছেন।"
          },
          {
            "en": "Two cautions belong beside it. The narration never mentions this verse; it is a general narration on the merit of certain days, and it is Ibn Kathir who, taking them as Dhul-Hijjah's ten, sets it beside the oath. He also relays, from Ahmad and an-Nasa'i, a report through Jabir (RA), raised to the Prophet ﷺ, that matches the ten, the even and the odd to particular days. He finds its narrators acceptable but its being raised to the Prophet ﷺ objectionable. It is mentioned here, not used.",
            "bn": "এর পাশে দুটি সতর্কতা রাখা দরকার। বর্ণনাটি এই আয়াতের নাম নেয় না। এটি বিশেষ কিছু দিনের ফজিলত নিয়ে একটি সাধারণ বর্ণনা। দিনগুলোকে জিলহজের দশ দিন ধরে একে শপথের পাশে বসিয়েছেন ইবন কাসীর। ইবন কাসীর আহমাদ ও নাসাঈ থেকে জাবির (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো আরেকটি বর্ণনাও আনেন। তাতে দশ, জোড় ও বেজোড়কে নির্দিষ্ট কয়েকটি দিনের সঙ্গে মেলানো হয়েছে। তিনি বলেন, এর বর্ণনাকারীরা চলনসই, তবে তাঁর বিবেচনায় একে নবী ﷺ-এর কথা বলে চালানোয় আপত্তি আছে। তাই এখানে শুধু উল্লেখ রইল, ব্যবহার নয়।"
          },
          {
            "en": "The same holds for a report through 'Imran ibn Husayn (RA), raised to the Prophet ﷺ, on the even and the odd, which Ibn Kathir relays from Ahmad and at-Tirmidhi. At-Tirmidhi records it (no. 3342) and grades it gharib; Ibn Kathir judges it more likely to be 'Imran's own words. It too is only mentioned here, and the reflection on 89:3-4 says more about it. So the explanation of these oaths rests here on neither report. It rests on the record of the Companions and their students, set out below with their names attached.",
            "bn": "একই কথা খাটে ইমরান ইবন হুসাইন (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো আরেকটি বর্ণনার বেলায়, যার বিষয় জোড় ও বেজোড়। ইবন কাসীর এটি আহমাদ ও তিরমিযী থেকে আনেন। তিরমিযী এটি এনেছেন (নং ৩৩৪২) এবং একে গরীব বলেছেন। ইবন কাসীরের বিচারে এটি ইমরানের নিজের কথা হওয়াই বেশি সম্ভব। এটিরও এখানে শুধু উল্লেখ রইল। এ নিয়ে আরও কথা আছে ৮৯:৩ ও ৮৯:৪ আয়াতের আলোচনায়। তাই এই শপথগুলোর ব্যাখ্যা এখানে দুই বর্ণনার কোনোটির উপর দাঁড়ায় না। দাঁড়ায় সাহাবি ও তাঁদের শিষ্যদের রেখে যাওয়া মতামতের উপর, যা পরের অংশগুলোতে নামসহ সাজানো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Pair and Every Single",
          "bn": "প্রতিটি জোড়, প্রতিটি একক"
        },
        "p": [
          {
            "en": "Wash-shaf'i wal-watr: and by the even and the odd; al-Qurtubi defines shaf' as two and watr as single. At-Tabari reports from Ibn 'Abbas, through several chains, and from 'Ikrimah that the odd is the Day of 'Arafah and the even the Day of Sacrifice; al-Qurtubi explains that these are the ninth and the tenth. 'Ata', in a report Ibn Kathir relays, made the even the Day of 'Arafah and the odd the night of al-Adha. Ibn az-Zubayr read the pair through 2:203: leaving after two days is the even, staying on is the odd.",
            "bn": "ওয়াশ শাফয়ি ওয়াল ওয়াতর: জোড় ও বেজোড়ের শপথ। কুরতুবী বলেন, শাফ মানে দুই, আর ওয়াতর মানে একক। তাবারী কয়েকটি সনদে ইবন আব্বাস থেকে এবং ইকরিমা থেকে বর্ণনা করেন: বেজোড় আরাফার দিন, জোড় কুরবানির দিন। কারণটা দেন কুরতুবী। দশের মধ্যে আরাফা নবম দিন, আর কুরবানির দিন দশম। ইবন কাসীর আতার যে বর্ণনা আনেন, তাতে উল্টো কথা: জোড় আরাফার দিন, বেজোড় কুরবানির রাত। ইবনুয যুবাইর জোড়-বেজোড়কে পড়েছেন ২:২০৩ আয়াতের আলোয়। দুই দিনে তাড়াতাড়ি ফিরে যাওয়া জোড়, আর থেকে যাওয়া বেজোড়।"
          },
          {
            "en": "Others widened the oath to all creation. Mujahid, in Ibn Kathir's report, said everything Allah created is a pair: sky and earth, land and sea, jinn and humans, sun and moon. Ibn Kathir ties this to 51:49, so that people learn the Creator of the pairs is One; in another report from Mujahid, Allah is the odd and His creation the even. Al-Hasan said it is number itself, part even and part odd. Abu al-'Aliyah and ar-Rabi' ibn Anas said it is the prayer: some prayers even, Maghrib odd.",
            "bn": "কেউ কেউ শপথটিকে গোটা সৃষ্টিজগৎ পর্যন্ত ছড়িয়ে দিয়েছেন। ইবন কাসীরের বর্ণনায় মুজাহিদ বলেছেন, আল্লাহর সৃষ্টি সবকিছুই জোড়া জোড়া: আসমান ও জমিন, স্থল ও সাগর, জিন ও মানুষ, সূর্য ও চাঁদ। ইবন কাসীর একে মেলান ৫১:৪৯ আয়াতের সঙ্গে, যাতে মানুষ বোঝে, জোড়াগুলোর স্রষ্টা একজনই। মুজাহিদের আরেক বর্ণনায় আল্লাহ বেজোড়, আর তাঁর সৃষ্টি জোড়। হাসান বসরীর মতে এর অর্থ সংখ্যা নিজেই, যার কিছু জোড়, কিছু বেজোড়। আবুল আলিয়া ও রাবী ইবন আনাস বলেছেন, এর অর্থ নামাজ। কিছু নামাজ জোড়, আর মাগরিব বেজোড়।"
          },
          {
            "en": "At-Tabari closes the question with a ruling of method. Allah swore by the even and the odd and did not single out one kind of either, by any report or by reason, so every even and every odd falls within His oath. Near this verse both Ibn Kathir and al-Qurtubi cite a general narration that does not mention it. Al-Bukhari's wording (no. 6410), from Abu Hurayrah (RA): \"Allah has ninety-nine names, one hundred less one; no one preserves them but he enters Paradise; and He is witr and loves the witr.\" (our translation)",
            "bn": "তাবারী প্রশ্নটির ইতি টানেন একটি পদ্ধতিগত রায় দিয়ে। আল্লাহ জোড় ও বেজোড়ের শপথ করেছেন, কিন্তু কোনো বর্ণনা বা যুক্তি দিয়ে এর কোনো একটি প্রকারকে আলাদা করেননি। তাই প্রতিটি জোড় আর প্রতিটি বেজোড়ই তাঁর শপথের ভেতরে পড়ে। এই আয়াতের কাছাকাছি ইবন কাসীর ও কুরতুবী দুজনেই একটি সাধারণ বর্ণনা আনেন, যা এই আয়াতের নাম নেয় না। আবু হুরায়রা (রাঃ) থেকে বুখারীর শব্দ (নং ৬৪১০): \"আল্লাহর নিরানব্বইটি নাম আছে, এক কম একশ। যে-ই এগুলো সংরক্ষণ করবে, সে জান্নাতে যাবে। আর তিনি বেজোড়, বেজোড়কে ভালোবাসেন।\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "The Night on Its Journey",
          "bn": "পথ চলা রাত"
        },
        "p": [
          {
            "en": "Wal-layli idha yasr: and by the night when it travels. At-Tabari explains the verb from sara, to journey by night: the night when it moves on and goes. He reports this from Ibn 'Abbas (when it goes), from Ibn az-Zubayr (until one part of it takes away another), and from Mujahid, Abu al-'Aliyah, Qatadah and Ibn Zayd (when it moves along). Al-Qurtubi, though, reports from Qatadah and Abu al-'Aliyah that it means the night when it comes and approaches, and al-Baghawi has the same from Qatadah. The direction of the journey is itself in dispute.",
            "bn": "ওয়াল লাইলি ইযা ইয়াসর: আর রাতের শপথ, যখন তা চলতে থাকে। তাবারী ক্রিয়াটি ব্যাখ্যা করেন সারা ধাতু থেকে, যার অর্থ রাতে পথ চলা। অর্থাৎ রাত যখন এগিয়ে চলে বিদায় নেয়। এ মত তিনি আনেন ইবন আব্বাস থেকে (যখন চলে যায়), ইবনুয যুবাইর থেকে (যখন তার এক অংশ আরেক অংশকে সরিয়ে নিয়ে যায়), আর মুজাহিদ, আবুল আলিয়া, কাতাদা ও ইবন যায়দ থেকে (যখন চলতে থাকে)। কিন্তু কুরতুবী কাতাদা ও আবুল আলিয়া থেকে বর্ণনা করেন, অর্থ হলো রাত যখন আসে, এগিয়ে আসে। বাগাভীও কাতাদা থেকে একই কথা আনেন। রাতের এই যাত্রা কোন দিকে, সেটাই তাই মতভেদের বিষয়।"
          },
          {
            "en": "Ibn Kathir weighs the two. The verb can mean that the night goes, as Ibn 'Abbas said; it can also mean that it comes on, and that may suit the passage better, because the dawn is the day arriving and the night leaving, so this would be an oath by the night arriving and the day leaving, as in 81:17 and 81:18. 'Ikrimah, in at-Tabari and Ibn Kathir, took it as the night of Jam', the night at Muzdalifah. Al-Qurtubi holds that night in general is meant and calls that the most apparent reading.",
            "bn": "ইবন কাসীর দুই অর্থ পাশাপাশি রেখে বিচার করেন। ক্রিয়াটির অর্থ হতে পারে রাত চলে যাওয়া, যেমন ইবন আব্বাস বলেছেন। আবার হতে পারে রাত এগিয়ে আসা, আর এটা হয়তো প্রসঙ্গের সঙ্গে বেশি মানায়। কারণ ফজর মানে দিনের আগমন আর রাতের প্রস্থান। তাহলে এটি হবে রাতের আগমন আর দিনের প্রস্থানের শপথ, যেমন ৮১:১৭ ও ৮১:১৮ আয়াতে। তাবারী ও ইবন কাসীরের বর্ণনায় ইকরিমা একে ধরেছেন জাম'-এর রাত, অর্থাৎ মুযদালিফার রাত। কুরতুবীর মতে এখানে সাধারণভাবে যেকোনো রাত বোঝানো হয়েছে, আর এটাকেই তিনি সবচেয়ে স্পষ্ট অর্থ বলেন।"
          },
          {
            "en": "As-Sa'di reads the verse as a mercy. It is the time when the night flows and lets its darkness down over Allah's servants, so that they become still, rest and settle, a mercy from Him and a wisdom. At-Tabari prefers to recite the word without its final ya, as it is written, to keep the verse endings matched on ra.",
            "bn": "সা'দী আয়াতটিকে পড়েন রহমত হিসেবে। এ সেই সময়, যখন রাত বয়ে চলে আর বান্দাদের উপর আঁধারের পর্দা নামিয়ে দেয়। তারা তখন স্থির হয়, বিশ্রাম নেয়, শান্তি পায়। এ তাঁর পক্ষ থেকে রহমত, আর তাঁর হিকমত। তাবারী শব্দটি শেষের ইয়া ছাড়া পড়াই বেশি পছন্দ করেন, যেমনটা লেখা আছে, যাতে আয়াতগুলোর শেষ রা অক্ষরে মিলে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough for One Who Holds Back",
          "bn": "সংযমী বুদ্ধির জন্য যথেষ্ট"
        },
        "p": [
          {
            "en": "Hal fi dhalika qasamun li-dhi hijr: is there in that an oath for a person of hijr? Ibn Kathir, al-Baghawi and al-Qurtubi explain hijr as intellect, from a root meaning to prevent, because it holds a person back from what does not befit him. At-Tabari reads the question as saying these oaths suffice for whoever understands his Lord, and as-Sa'di answers it: yes, part of it is enough for anyone with a heart. Ibn Kathir adds that the oaths are by times of worship and by worship itself.",
            "bn": "হাল ফী যালিকা কাসামুল লিযী হিজর: এতে কি হিজরওয়ালার জন্য শপথ নেই? ইবন কাসীর, বাগাভী ও কুরতুবী বলেন, হিজর মানে বুদ্ধি। শব্দের মূল অর্থ বাধা দেওয়া, কারণ বুদ্ধি মানুষকে বেমানান কাজ থেকে আটকে রাখে। তাবারীর মতে প্রশ্নটি আসলে জানিয়ে দেয়, যে নিজের রবকে বোঝে, তার জন্য এই শপথগুলোই যথেষ্ট। সা'দী প্রশ্নের জবাবও দেন: হ্যাঁ, যার অন্তর আছে, তার জন্য এর কিছু অংশই যথেষ্ট। ইবন কাসীর যোগ করেন, এই শপথগুলো ইবাদতের সময়ের, আর খোদ ইবাদতের।"
          },
          {
            "en": "What the oaths swear to is itself disputed. Al-Qurtubi says the answer is left unstated, in the sense of \"He will surely punish\", indicated by 89:6 to 89:13, and he relays Ibn al-Anbari's view that it is 89:14, that your Lord is ever watchful; al-Baghawi names 89:14 outright. As-Sa'di holds that what is sworn by is itself the matter sworn to. The verses that follow recall 'Ad, Thamud and Pharaoh; they describe what the text describes, and license nothing against any living person or community.",
            "bn": "শপথগুলো কোন কথার উপর, তা নিয়েও মতভেদ আছে। কুরতুবী বলেন, জবাবটি উহ্য রাখা হয়েছে। তার ভাব হলো, \"তিনি অবশ্যই শাস্তি দেবেন\", আর এর ইঙ্গিত দেয় ৮৯:৬ থেকে ৮৯:১৩ আয়াত। পাশাপাশি তিনি ইবনুল আনবারীর মত জানান যে জবাব হলো ৮৯:১৪, তোমার রব অবশ্যই সতর্ক দৃষ্টি রাখেন। বাগাভী সরাসরি ৮৯:১৪-কেই জবাব বলেন। সা'দীর মতে যার শপথ করা হয়েছে, সেটাই শপথের বিষয়। পরের আয়াতগুলো আদ, সামূদ ও ফিরআউনের কথা স্মরণ করায়। আয়াতগুলো কেবল ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          }
        ]
      }
    ]
  },
  "89:2": {
    "sections": [
      {
        "h": {
          "en": "One Oath Without an Article",
          "bn": "যে শপথে নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "Wa-layalin 'ashr: and by ten nights. The verse is two Arabic words, a plural and a number, and there it stops. The surah has just sworn by the dawn, and it will go on to swear by the even, the odd and the night. In Arabic each of those carries the article: the dawn, the even, the odd, the night. This oath alone goes without it. No month is named, no place, no event. The listener is told how many nights, and is left to ask which ten, and why they deserve an oath.",
            "bn": "ওয়া লায়ালিন আশর: আর দশটি রাতের শপথ। আয়াতে আরবি শব্দ মাত্র দুটি, একটি বহুবচন আর একটি সংখ্যা। কথা এখানেই শেষ। সূরাটি এইমাত্র ঊষার শপথ করেছে, সামনে করবে জোড়, বেজোড় আর রাতের শপথ। আরবিতে ওগুলোর প্রতিটির আগে আলিফ-লাম আছে, অর্থাৎ নির্দিষ্ট করে বলা। শুধু এই শপথে তা নেই। কোনো মাসের নাম নেই, জায়গার নাম নেই, ঘটনার নাম নেই। শ্রোতা জানলেন রাত কয়টি। কোন দশটি, আর কেনই বা সেগুলো শপথের যোগ্য, সে প্রশ্ন তাঁর মনে রয়ে গেল।"
          },
          {
            "en": "Al-Qurtubi reads the missing article as an honour. These nights, he says, have a merit that belongs to no others, and so they alone, among the things sworn by, were left indefinite. The reflection on 89:1 gives that remark in brief, along with the main answers to the question: the first ten of Dhul-Hijjah, which has the most names behind it, the first or the last ten of Ramadan, and the first ten of Muharram. Here we look at how those answers were handed down, and at what each finds in its nights.",
            "bn": "আলিফ-লাম না থাকাকে কুরতুবী দেখেন সম্মান হিসেবে। তাঁর কথায়, এই রাতগুলোর এমন মর্যাদা আছে যা অন্য কোনো রাতের নেই। তাই যেসবের শপথ করা হয়েছে, তার মধ্যে কেবল এগুলোই অনির্দিষ্ট রাখা হয়েছে। ৮৯:১ আয়াতের আলোচনায় কথাটি সংক্ষেপে আছে, সঙ্গে আছে মূল উত্তরগুলোও: জিলহজের প্রথম দশটি রাত, যার পক্ষে নাম সবচেয়ে বেশি; রমজানের প্রথম বা শেষ দশ; আর মুহাররমের প্রথম দশ। এখানে আমরা দেখব উত্তরগুলো কীভাবে আমাদের হাতে এসেছে, আর কোন উত্তর তার দশ রাতে কী খুঁজে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Several Answers Under One Name",
          "bn": "এক নামে কয়েক উত্তর"
        },
        "p": [
          {
            "en": "Ibn 'Abbas (RA) stands under more than one answer. At-Tabari brings the Dhul-Hijjah view from him by several chains, and one of them ends with a further clause, \"and it is said\", that places the ten at the start of the year, in Muharram. Ibn Kathir reports from him, through Abu Zabyan, the first ten of Ramadan. Al-Qurtubi gives him the last ten of Ramadan and, in another report, the first ten of Muharram. Put side by side, that is every answer on the list. Those who relay them do not say how they fit together.",
            "bn": "ইবন আব্বাস (রাঃ)-এর নামে একাধিক উত্তর পাওয়া যায়। তাবারী কয়েকটি সনদে তাঁর কাছ থেকে জিলহজের মতটি আনেন। তার একটির শেষে বাড়তি একটু কথা আছে, 'আর বলা হয়', যেখানে দশটি রাতকে বসানো হয়েছে বছরের শুরুতে, মুহাররমে। ইবন কাসীর আবু যাবইয়ানের সূত্রে তাঁর থেকে আনেন রমজানের প্রথম দশ। কুরতুবী তাঁর নামে দেন রমজানের শেষ দশ, আর অন্য এক বর্ণনায় মুহাররমের প্রথম দশ। পাশাপাশি রাখলে তালিকার সব উত্তরই তাঁর নামে এসে যায়। এগুলো একসঙ্গে মেলে কীভাবে, বর্ণনাকারী তাফসীরকারেরা তা বলেননি।"
          },
          {
            "en": "Ad-Dahhak is in the same position. At-Tabari has him say the ten of al-Adha; al-Baghawi lists him with the Dhul-Hijjah group, then adds that Abu Rawq reported from him ten nights of Ramadan, which al-Qurtubi gives as the last ten. Ibn Zayd, in a single report in at-Tabari, gives the first of Dhul-Hijjah and also the ten that open Muharram. The reflection on 89:3 and 89:4 meets the same pattern over the even and the odd. Our own remark is only this: a famous name beside an answer tells us who was heard saying it, and does not by itself close the question.",
            "bn": "দাহহাকের বেলাতেও তাই। তাবারীর বর্ণনায় তিনি বলেন কুরবানির দশ। বাগাভী তাঁকে জিলহজের দলে রাখেন, তারপর জানান, আবু রাওক তাঁর থেকে রমজানের দশটি রাতের কথাও বর্ণনা করেছেন। কুরতুবীর ভাষ্যে তা রমজানের শেষ দশ। ইবন যায়দ তাবারীর একই বর্ণনায় জিলহজের শুরুর কথা বলেন, আবার মুহাররমের প্রথম দশটি রাতের কথাও বলেন। ৮৯:৩ ও ৮৯:৪ আয়াতের আলোচনায় জোড়-বেজোড় নিয়েও একই ছবি দেখা যায়। আমাদের নিজেদের কথা শুধু এটুকু: কোনো উত্তরের পাশে বিখ্যাত নাম থাকলে জানা যায় কথাটি কার মুখে শোনা গেছে। শুধু তাতেই প্রশ্নের মীমাংসা হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari on His Own Page",
          "bn": "তাবারীর নিজের পাতায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi lists at-Tabari, beside Yaman and a report from Ibn 'Abbas (RA), among those who hold that the ten are the first of Muharram. The text of at-Tabari read here records the Muharram answer, and then says that the correct view in his judgement is the ten of al-Adha. Al-Qurtubi does not say where he found the other statement, and we do not know. We set the two texts side by side, as the books have them, and leave the difference there.",
            "bn": "যাঁদের মতে দশটি রাত মানে মুহাররমের প্রথম দশ, কুরতুবী তাঁদের মধ্যে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা ও ইয়ামানের পাশে তাবারীর নামও রাখেন। তাবারীর যে পাঠ এখানে পড়া হয়েছে, তাতে মুহাররমের উত্তরটি তিনি তুলে ধরেন, তারপর লেখেন, তাঁর বিবেচনায় সঠিক মত হলো কুরবানির দশ। কুরতুবী অন্য কথাটি কোথায় পেয়েছেন, তা তিনি বলেননি। আমাদেরও জানা নেই। বইয়ে যেমন আছে, দুটি পাঠ আমরা তেমনই পাশাপাশি রাখলাম। পার্থক্যটুকু সেভাবেই রইল।"
          },
          {
            "en": "Ibn Kathir has a note on the same view. He writes that at-Tabari passed it on without tying it to anyone. In the text read here it comes in two places: under that unnamed \"and it is said\", at the end of a report from Ibn 'Abbas (RA), and again from Ibn Zayd by name. We cannot say what copy each scholar had before him, so we only report what each page holds. For a reader the gain is a habit: when one book sums up another, open the other as well if you can. That holds for the summary you are reading now.",
            "bn": "একই মত নিয়ে ইবন কাসীরেরও একটি মন্তব্য আছে। তিনি লেখেন, তাবারী মতটি কারও নামে না দিয়েই উল্লেখ করেছেন। এখানে পড়া পাঠে মতটি আছে দুই জায়গায়: ইবন আব্বাস (রাঃ)-এর একটি বর্ণনার শেষে নামহীন সেই 'আর বলা হয়' কথায়, আবার ইবন যায়দের নামে। কোন আলেমের সামনে কোন অনুলিপি ছিল, তা আমরা বলতে পারি না। তাই কোন পাতায় কী আছে, শুধু সেটুকুই জানাই। পাঠকের লাভ একটি অভ্যাস: এক বই যখন আরেক বইয়ের সারকথা বলে, তখন পারলে অন্য বইটিও খুলে দেখা। আপনি এখন যে সারকথা পড়ছেন, তার বেলাতেও কথাটি খাটে।"
          },
          {
            "en": "At-Tabari rests his verdict on two things. The first is that the authorities among the interpreters agree on it; he says so just after recording Ibn Zayd's second answer, which evidently did not undo that agreement for him. The second is a report through Jabir (RA), raised to the Prophet ﷺ, on the meaning of these verses. At-Tabari gives it no grading, and neither do al-Qurtubi and Ma'arif al-Qur'an, who relay it too. Ibn Kathir's reservation about a longer wording from Jabir (RA) is told in the reflection on 89:1. We mention it and build nothing on it.",
            "bn": "তাবারী তাঁর রায় দাঁড় করান দুটি জিনিসের উপর। প্রথমটি হলো, তাফসীরের নির্ভরযোগ্য আলেমরা এতে একমত। কথাটি তিনি বলেন ইবন যায়দের দ্বিতীয় উত্তরটি উল্লেখ করার ঠিক পরেই। বোঝা যায়, তাঁর চোখে ওই উত্তর এই ঐকমত্য ভাঙেনি। দ্বিতীয়টি জাবির (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা, বিষয় এই আয়াতগুলোর অর্থ। তাবারী এর কোনো মান বলেননি। কুরতুবী ও মাআরিফুল কুরআনও এটি আনে, তারাও মান বলে না। জাবির (রাঃ)-এর সূত্রে আরও লম্বা একটি ভাষ্য নিয়ে ইবন কাসীরের আপত্তি আছে ৮৯:১ আয়াতের আলোচনায়। এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Tenth Night Counts",
          "bn": "দশম রাতটি কেন গোনা হয়"
        },
        "p": [
          {
            "en": "A small sum hides inside the Dhul-Hijjah answer. Ibn Kathir explains the ten nights as the first ten of that month, and supports this with a hadith that speaks of days. But the tenth day is the Day of Sacrifice, and by then the Day of 'Arafah has passed. Does the night between them still belong? Al-Qurtubi's comment meets the point. The nights are ten on this view, because the night of the Day of Sacrifice is included: Allah singled it out by making it a time of standing for whoever did not reach the standing on the Day of 'Arafah.",
            "bn": "জিলহজের উত্তরটির ভেতরে ছোট একটা হিসাব লুকিয়ে আছে। ইবন কাসীর দশ রাতের ব্যাখ্যা করেন এ মাসের প্রথম দশ বলে, আর এর পক্ষে এমন একটি হাদীস আনেন যাতে দিনের কথা আছে। কিন্তু দশম দিন হলো কুরবানির দিন, ততক্ষণে আরাফার দিন পেরিয়ে গেছে। মাঝের রাতটি কি তবু দশের মধ্যে পড়ে? কুরতুবীর কথায় এর জবাব মেলে। তিনি বলেন, এই মতে রাত দশটিই, কারণ কুরবানির দিনের রাতও এর ভেতরে আছে। আল্লাহ এ রাতকে আলাদা মর্যাদা দিয়েছেন। আরাফার দিনে যে অবস্থান করতে পারেনি, তার জন্য এ রাতকেই তিনি অবস্থানের সময় করেছেন।"
          },
          {
            "en": "So the latecomer has a place in the count. A pilgrim held up on the road until the day has gone may still stand at 'Arafah in the night that follows. A hadith with the same teaching, in which the Prophet ﷺ had it called out to the people, is quoted in the reflection on 2:198. Why the verse speaks of nights at all, when much of the worship falls by day, these comments do not say; the reflection on 2:51 tells how dates were reckoned by nights. It is our own remark, and a hopeful one: the last of the ten is a mercy to those who arrive late.",
            "bn": "অর্থাৎ যে দেরিতে পৌঁছায়, এই হিসাবে তারও জায়গা আছে। পথে আটকে গিয়ে যে হাজি দিনটা ধরতে পারেননি, তিনি পরের রাতে আরাফায় দাঁড়াতে পারেন। একই শিক্ষার একটি হাদীস আছে, যেখানে নবী ﷺ লোক দিয়ে কথাটি ঘোষণা করিয়েছিলেন। সেটি উদ্ধৃত হয়েছে ২:১৯৮ আয়াতের আলোচনায়। ইবাদতের অনেকটাই তো দিনে, তবু আয়াত রাতের কথা কেন বলে? এই তাফসীরগুলো তা বলে না। রাত ধরে তারিখ গোনার কথা আছে ২:৫১ আয়াতের আলোচনায়। আমাদের নিজেদের একটা আশার কথা এখানে যোগ করি: দশটি রাতের শেষটি দেরিতে আসা মানুষের জন্য রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ten That Completed Forty",
          "bn": "যে দশে চল্লিশ পূর্ণ হলো"
        },
        "p": [
          {
            "en": "Some early voices tied these nights to Musa (AS). Masruq, in at-Tabari, says the ten of Dhul-Hijjah are the ones Allah promised Musa, and al-Qurtubi has him point to the words of 7:142, and We completed them with ten. At-Tabari reports the same from Mujahid: they are the ten of Musa, which Allah completed for him. Ma'arif al-Qur'an gives it from Ibn 'Abbas (RA) as well. How ten nights came to be added to thirty is told in the reflection on 7:142. In the commentaries read here, none of these sayings is raised to the Prophet ﷺ.",
            "bn": "প্রাচীনদের কেউ কেউ এই রাতগুলোকে মূসা (আঃ)-এর সঙ্গে জুড়েছেন। তাবারীর বর্ণনায় মাসরুক বলেন, জিলহজের দশই সেই দশ, যার ওয়াদা আল্লাহ মূসাকে দিয়েছিলেন। কুরতুবীর বর্ণনায় তিনি ৭:১৪২ আয়াতের কথার দিকে ইশারা করেন: আর আমি তা পূর্ণ করলাম দশ দিয়ে। তাবারী মুজাহিদ থেকেও একই কথা আনেন: এ হলো মূসার দশ, যা আল্লাহ তাঁর জন্য পূর্ণ করেছিলেন। মাআরিফুল কুরআন কথাটি ইবন আব্বাস (রাঃ) থেকেও দেয়। ত্রিশের সঙ্গে দশটি রাত কীভাবে যোগ হলো, তা আছে ৭:১৪২ আয়াতের আলোচনায়। এখানে পড়া তাফসীরগুলোতে এর কোনো উক্তিই নবী ﷺ পর্যন্ত পৌঁছায় না।"
          },
          {
            "en": "If the link holds, the oath looks back to a servant who was kept waiting for his Lord, whose wait was lengthened before it was completed. The same two men also give the nights a rank. Mujahid, in at-Tabari, says that no deed in any night of the year is better than one done in the ten nights. Masruq calls them the best days of the year. These are sayings of early commentators, not hadith. They show how the oath was heard: as praise of a time, and as a reason to work in it.",
            "bn": "এই যোগসূত্র ঠিক হলে শপথটি আমাদের নিয়ে যায় এমন এক বান্দার কাছে, যিনি তাঁর রবের সাক্ষাতের অপেক্ষায় ছিলেন। সে অপেক্ষা পূর্ণ হওয়ার আগে আরও লম্বা হয়েছিল। মাসরুক ও মুজাহিদ, এই দুজন রাতগুলোর মর্যাদার কথাও বলেন। তাবারীর বর্ণনায় মুজাহিদ বলেন, বছরের কোনো রাতের আমলই এই দশটি রাতের আমলের চেয়ে উত্তম নয়। মাসরুক এগুলোকে বলেন বছরের সেরা দিন। এসব প্রাচীন তাফসীরকারদের উক্তি, হাদীস নয়। শপথটি তাঁরা কীভাবে শুনেছিলেন, এতে তা বোঝা যায়: একটি সময়ের প্রশংসা হিসেবে, আবার সে সময়ে আমল করার তাগিদ হিসেবেও।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Weighs Two Seasons",
          "bn": "সা'দীর চোখে দুই মৌসুম"
        },
        "p": [
          {
            "en": "As-Sa'di leaves two answers open, Ramadan's ten and Dhul-Hijjah's. The reflection on 89:1 gives the centre of his reasoning: the Night of Decree in the one, the standing at 'Arafah in the other. His comment here says a little more. Ramadan's ten are honoured in their daylight too, for in those days falls the fasting of the end of Ramadan, and that fast is one of the pillars of Islam. So in his account a season does not rest on its nights alone. Prayer in the dark and fasting by day both belong to its worth.",
            "bn": "সা'দী দুটি উত্তরই খোলা রাখেন, রমজানের দশ আর জিলহজের দশ। তাঁর যুক্তির মূল কথাটি আছে ৮৯:১ আয়াতের আলোচনায়: একটিতে আছে লাইলাতুল কদর, অন্যটিতে আরাফায় অবস্থান। এ আয়াতে এসে তিনি আরেকটু বলেন। রমজানের এই দশটি দিনও সম্মানিত, কারণ তখন রাখা হয় রমজানের শেষ দিকের রোজা, আর সেই রোজা ইসলামের একটি রুকন। তাঁর বর্ণনায় তাই মৌসুমের মর্যাদা শুধু রাতের উপর দাঁড়িয়ে নেই। আঁধারে যে নামায পড়া হয় আর দিনভর যে রোজা রাখা হয়, দুটিই সেই মর্যাদার অংশ।"
          },
          {
            "en": "Of Dhul-Hijjah's ten he says that many of the acts of Hajj and 'Umrah fall in them, and that at 'Arafah Allah forgives His servants with a forgiveness that grieves Satan. He goes on to speak of how Satan is humbled that day, without naming a source, so we only mention it. A hadith from Sahih Muslim on the servants set free on the Day of 'Arafah is quoted in the reflection on 85:3. His closing words take in both seasons at once: these are honoured things, and they deserve that Allah should swear by them.",
            "bn": "জিলহজের দশটি দিন নিয়ে তিনি বলেন, হজ ও উমরার অনেক আমল এ সময়েই পড়ে। আর আরাফায় আল্লাহ বান্দাদের এমন মাগফিরাত দেন, যাতে শয়তান দুঃখ পায়। সেদিন শয়তান কতটা ছোট হয়ে যায়, সে কথাও তিনি বলেন। তবে কোনো উৎসের নাম করেন না, তাই এখানে শুধু উল্লেখ রইল। আরাফার দিনে মুক্তি পাওয়া বান্দাদের নিয়ে সহীহ মুসলিমের একটি হাদীস উদ্ধৃত আছে ৮৫:৩ আয়াতের আলোচনায়। সা'দীর শেষ কথাটি দুই মৌসুমকেই জড়িয়ে নেয়: এসব সম্মানিত জিনিস, আল্লাহ এগুলোর শপথ করবেন, এরা তার যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Month Falls Short",
          "bn": "কম হয় না কোনো মাসই"
        },
        "p": [
          {
            "en": "One hadith sets these two months side by side, though none of the commentaries read here brings it to this verse. Al-Bukhari (1912) records from Abu Bakrah (RA) that the Prophet ﷺ said: \"The two months of `Id i.e. Ramadan and Dhul-Hijja, do not decrease (in superiority).\" The words in brackets belong to the published English; the Arabic says only that the two do not fall short. This is a general narration. It speaks of whole months, names no ten nights, and cannot tell us which ten the oath intends.",
            "bn": "একটি হাদীস এই দুই মাসকে পাশাপাশি রাখে, যদিও এখানে পড়া কোনো তাফসীর সেটিকে এ আয়াতের আলোচনায় আনেনি। বুখারী (১৯১২) আবু বাকরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"দুটি মাস কম হয় না, ঈদের দুই মাস: রমজান ও জিলহজ।\" (আমাদের অনুবাদ) প্রকাশিত ইংরেজি অনুবাদে বন্ধনীর ভেতরে মর্যাদার কথা যোগ করা আছে। আরবিতে শুধু এটুকু আছে যে মাস দুটি কম হয় না। এটি সাধারণ একটি বর্ণনা। এতে পুরো মাসের কথা আছে, দশ রাতের কথা নেই। শপথ কোন দশটি রাতের, তা এ থেকে জানা যায় না।"
          },
          {
            "en": "What does it mean that they do not fall short? At-Tirmidhi records the hadith too (692), calls it hasan, and passes on two explanations. Ahmad said the two are not both short in one year: if one of them is, the other is full. Ishaq said that a month of twenty-nine days is still complete, with nothing lacking, and on his reading both could be short in the same year. We settle nothing between them. Our own remark, for anyone unsure which season the oath means: both are months of 'Id, and neither deserves neglect.",
            "bn": "কম হয় না মানে কী? তিরমিযীও হাদীসটি এনেছেন (৬৯২), একে হাসান বলেছেন, আর দুটি ব্যাখ্যা তুলে ধরেছেন। আহমাদ বলেন, এক বছরে দুটি মাসই কম হয় না। একটি কম হলে অন্যটি পূর্ণ হয়। ইসহাক বলেন, মাস ঊনত্রিশ দিনের হলেও তা পূর্ণই, তাতে কোনো ঘাটতি নেই। তাঁর ব্যাখ্যা ধরলে একই বছরে দুটি মাসেই দিন কম হতে পারে। আমরা এর কোনোটিকে চূড়ান্ত বলছি না। শপথটি কোন মৌসুমের, তা নিয়ে যিনি নিশ্চিত নন, তাঁর জন্য আমাদের নিজেদের একটি কথা: দুটিই ঈদের মাস, কোনোটিই অবহেলার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Promises With a Weak Chain",
          "bn": "দুর্বল সনদে বড় ওয়াদা"
        },
        "p": [
          {
            "en": "Because these nights are loved, large promises gather around them. Ma'arif al-Qur'an relays one about the worth of each day's fast and each night's worship, and says plainly that at-Tirmidhi and Ibn Majah transmit it with a weak chain. At-Tirmidhi himself (758) calls it gharib and notes that Yahya ibn Sa'id had spoken about the memory of one of its narrators. Ibn Majah (1728) records it without comment. So we leave its promise unrepeated. Nobody is poorer for that: al-Bukhari's hadith (969) on good deeds in the ten days is quoted whole in the reflection on 22:28.",
            "bn": "এই রাতগুলো মানুষের প্রিয়, তাই এদের ঘিরে বড় বড় সওয়াবের কথাও জমে ওঠে। প্রতিদিনের রোজা আর প্রতি রাতের ইবাদতের দাম নিয়ে এমন একটি বর্ণনা মাআরিফুল কুরআন আনে, আর সোজাসুজি জানায়, তিরমিযী ও ইবন মাজাহ এটি দুর্বল সনদে বর্ণনা করেছেন। তিরমিযী নিজে (৭৫৮) একে গরীব বলেছেন, আর জানিয়েছেন, এর এক বর্ণনাকারীর স্মৃতিশক্তি নিয়ে ইয়াহইয়া ইবন সাঈদ কথা তুলেছিলেন। ইবন মাজাহ (১৭২৮) কোনো মন্তব্য করেননি। তাই সেই সওয়াবের কথা আমরা এখানে বললাম না। এতে কারও কিছু কমে না। দশটি দিনের নেক আমল নিয়ে বুখারীর হাদীসটি (৯৬৯) ২২:২৮ আয়াতের আলোচনায় পুরোটাই আছে।"
          },
          {
            "en": "None of the commentaries read here gives an occasion of revelation for this verse either. At-Tabari, Ibn Kathir and the Muyassar settle on the first ten of Dhul-Hijjah; other answers come from respected early readers; as-Sa'di keeps two seasons in view; and the verse itself names none. The raised report through Jabir (RA) stands in these books without its collector's grading. A reader can lean towards one view and still speak softly about the rest.",
            "bn": "এ আয়াত নাযিলের কোনো উপলক্ষও এখানে পড়া তাফসীরগুলোতে নেই। তাবারী, ইবন কাসীর ও মুয়াসসার জিলহজের প্রথম দশটি রাতেই স্থির হন। অন্য উত্তরগুলোও এসেছে প্রাচীন যুগের সম্মানিত মানুষদের কাছ থেকে। সা'দী দুটি মৌসুমই চোখের সামনে রাখেন। আর আয়াত নিজে কোনোটির নাম বলে না। জাবির (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো বর্ণনাটিও এসব বইয়ে এসেছে সংকলকের দেওয়া কোনো মান ছাড়া। পাঠক একটি মতের দিকে ঝুঁকতে পারেন, আবার বাকিগুলো নিয়েও নরম ভাষায় কথা বলতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nights That Come Round Again",
          "bn": "যে রাতগুলো আবার ফিরবে"
        },
        "p": [
          {
            "en": "What follows is this article's own reading and not tafsir. Whichever ten are meant, they belong to the calendar, and the calendar turns. 'Ad and Thamud, who enter the surah a few verses later, are behind us. Dhul-Hijjah, Ramadan and Muharram come round again, and whoever Allah keeps alive will meet them. An oath by time puts a question about time. Allah has sworn by ten nights; what do I usually do with ten of mine? Many of us could not say.",
            "bn": "এবার যা বলছি, তা এই লেখার নিজের ভাবনা, তাফসীর নয়। যে দশ রাতই বোঝানো হোক, সেগুলো পঞ্জিকার রাত, আর পঞ্জিকা ঘোরে। কয়েক আয়াত পরেই সূরায় আসে আদ ও সামুদ, তারা অতীত। কিন্তু জিলহজ, রমজান, মুহাররম আবার ফিরে আসে। আল্লাহ যাকে বাঁচিয়ে রাখবেন, সে আবার এদের দেখা পাবে। সময়ের শপথ সময় নিয়েই প্রশ্ন তোলে। আল্লাহ দশটি রাতের শপথ করেছেন। আমার দশটি রাত সাধারণত কীভাবে কাটে? আমাদের অনেকেই তা বলতে পারব না।"
          },
          {
            "en": "The reply can be small. Two quiet rak'ahs, a page of the Qur'an, a gift nobody sees, a quarrel ended before the night is out. Someone who is ill, or up with a child, or on a late shift can still remember Allah in a few words. The missing name may even help us: since the verse does not say which ten, we can honour every season the early readers thought of. And if the best part of one has already slipped past, think of the tenth night, still open to the pilgrim who came late.",
            "bn": "জবাবটা ছোট হলেও চলে। নিরিবিলি দুই রাকাত নামায, কুরআনের একটি পাতা, কারও চোখে না পড়া একটু দান, রাত ফুরানোর আগে মিটিয়ে ফেলা একটা ঝগড়া। যিনি অসুস্থ, বা বাচ্চা নিয়ে রাত জাগছেন, বা রাতের ডিউটিতে আছেন, তিনিও দু-এক কথায় আল্লাহর জিকির করতে পারেন। নাম না থাকাটা হয়তো আমাদের উপকারেই আসে। আয়াত যখন বলেনি কোন দশটি, তখন প্রাচীনেরা যত মৌসুমের কথা ভেবেছেন, সবগুলোরই কদর করা যায়। আর কোনো মৌসুমের সেরা সময়টা যদি ইতিমধ্যে হাতছাড়া হয়ে গিয়ে থাকে, তবে দশম রাতটির কথা ভাবুন। দেরিতে পৌঁছানো হাজির জন্য সে রাত তখনো খোলা।"
          }
        ]
      }
    ]
  },
  "89:3-4": {
    "sections": [
      {
        "h": {
          "en": "Three Oaths in Five Words",
          "bn": "পাঁচ শব্দে তিন শপথ"
        },
        "p": [
          {
            "en": "Wash-shaf'i wal-watr, wal-layli idha yasr: and by the even and the odd, and by the night when it travels. The first of these verses has two Arabic words and the second has three, and between them they hold three oaths. Al-Qurtubi calls the night the fifth oath, after the dawn, the ten nights, the even and the odd. The dawn and the ten nights belong to the reflection on 89:1; here we stay with the last three.",
            "bn": "ওয়াশ শাফয়ি ওয়াল ওয়াতর, ওয়াল লাইলি ইযা ইয়াসর: জোড় ও বেজোড়ের শপথ, আর রাতের শপথ, যখন তা পথ চলে। প্রথম আয়াতে দুটি আরবি শব্দ, দ্বিতীয়টিতে তিনটি। এটুকুর ভেতরেই তিনটি শপথ। কুরতুবী রাতকে বলেন পঞ্চম শপথ। তার আগে গেছে ঊষা, দশটি রাত, জোড় আর বেজোড়। ঊষা ও দশ রাতের কথা আছে ৮৯:১ আয়াতের আলোচনায়। এখানে থাকছে শেষের তিনটি।"
          },
          {
            "en": "None of the three comes with an explanation. Ma'arif al-Qur'an says so directly about the first two: the Qur'an has not specified what the even and the odd refer to, and so the commentators gave them different interpretations. The reflection on 89:1 tells the best-known answers in brief. Here we look at what it leaves out, as a selection from a long list. Each reading keeps the name it was reported under, and none is put forward here as the right one.",
            "bn": "তিনটির একটিরও ব্যাখ্যা সঙ্গে দেওয়া নেই। প্রথম দুটি নিয়ে মাআরিফুল কুরআন কথাটা সোজাসুজি বলে: জোড় আর বেজোড় কী, কুরআন তা ঠিক করে দেয়নি, তাই তাফসীরকারেরা নানা ব্যাখ্যা দিয়েছেন। সবচেয়ে পরিচিত উত্তরগুলো সংক্ষেপে আছে ৮৯:১ আয়াতের আলোচনায়। সেখানে যা বলা হয়নি, লম্বা তালিকা থেকে তার কয়েকটি এখানে বেছে নেওয়া হলো। যে মত যাঁর নামে বর্ণিত, তাঁর নামেই থাকছে। কোনোটিকেই এখানে একমাত্র সঠিক বলে দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "On the Pilgrim's Calendar",
          "bn": "হজযাত্রীর দিনপঞ্জিতে"
        },
        "p": [
          {
            "en": "A first family of readings finds the even and the odd in the days of Hajj. The reflection on 89:1 gives the one reported from Ibn 'Abbas (RA) and 'Ikrimah, with 'Arafah as the odd and the Day of Sacrifice as the even. At-Tabari reports the same from ad-Dahhak, who also gave a reason for the oath: Allah swore by these days for the merit He knows them to have above others. Al-Qurtubi adds that an-Nahhas chose this reading.",
            "bn": "প্রথম একগুচ্ছ মত জোড় ও বেজোড়কে খুঁজে পায় হজের দিনগুলোতে। ইবন আব্বাস (রাঃ) ও ইকরিমা থেকে বর্ণিত মতটি আছে ৮৯:১ আয়াতের আলোচনায়: আরাফার দিন বেজোড়, কুরবানির দিন জোড়। তাবারী দাহহাক থেকেও একই কথা আনেন। শপথ কেন, দাহহাক সে কারণও বলেন। অন্য দিনের তুলনায় এ দিনগুলোর যে ফজিলত, আল্লাহ তা জানেন, তাই এগুলোর শপথ করেছেন। কুরতুবী যোগ করেন, নাহহাস এ মতটিই বেছে নিয়েছেন।"
          },
          {
            "en": "A second reading moves a few days on, to Mina. The reflection on 89:1 notes that Ibn az-Zubayr (RA) drew it from 2:203; in the report Ibn Kathir relays, he was addressing the people when a man stood up and asked. Another report there has him name the middle of the days of tashriq as the even and the last of them as the odd. In al-Qurtubi his even is the eleventh and the twelfth, and his odd the thirteenth. Ibn Zayd, in at-Tabari, cites 2:203 as well: two days after the Day of Sacrifice, then the day of the last departure.",
            "bn": "দ্বিতীয় মতটি আরও কয়েক দিন এগিয়ে মিনায় গিয়ে থামে। ইবনুয যুবাইর (রাঃ) মতটি নিয়েছেন ২:২০৩ আয়াত থেকে, সে কথা আছে ৮৯:১ আয়াতের আলোচনায়। ইবন কাসীরের আনা বর্ণনায় দেখা যায়, তিনি তখন মানুষের সামনে ভাষণ দিচ্ছিলেন, আর একজন দাঁড়িয়ে প্রশ্নটি করেছিল। সেখানকার আরেক বর্ণনায় তিনি বলেন, তাশরীকের দিনগুলোর মাঝেরটি জোড়, আর শেষেরটি বেজোড়। কুরতুবীর বর্ণনায় তাঁর জোড় হলো এগারো ও বারো তারিখ, বেজোড় তেরো তারিখ। তাবারীর বর্ণনায় ইবন যায়দও ২:২০৩ আয়াতই আনেন: কুরবানির পরের দুই দিন, তারপর শেষ বিদায়ের দিন।"
          },
          {
            "en": "Two reports through Jabir (RA), both raised to the Prophet ﷺ, also touch these days. The reflection on 89:1 takes up the first, relayed by way of Ahmad and an-Nasa'i, and gives Ibn Kathir's reservation about it. The second is at-Tabari's, and Ibn Kathir points out that its wording is at odds with the first. No grading by a collector comes with either in the commentaries read here, so they are mentioned for their topic only.",
            "bn": "এই দিনগুলো নিয়ে জাবির (রাঃ)-এর সূত্রে দুটি বর্ণনাও আছে, দুটিই নবী ﷺ পর্যন্ত পৌঁছানো। প্রথমটি আসে আহমাদ ও নাসাঈর পথে। সেটির কথা, আর তা নিয়ে ইবন কাসীরের আপত্তি, আছে ৮৯:১ আয়াতের আলোচনায়। দ্বিতীয়টি তাবারীর। ইবন কাসীর ধরিয়ে দেন, এর কথা প্রথমটির সঙ্গে মেলে না। এখানে পড়া তাফসীরগুলোতে কোনোটির সঙ্গেই সংকলকের নিজের দেওয়া মান উল্লেখ নেই। তাই শুধু বিষয়টুকুর উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rak'ahs, Even and Odd",
          "bn": "জোড় রাকাত, বেজোড় রাকাত"
        },
        "p": [
          {
            "en": "A third reading looks at worship that comes round every day. 'Imran ibn Husayn (RA), in at-Tabari, said it is the obligatory prayer, which holds both even and odd. Ar-Rabi' ibn Anas, also in at-Tabari, found both inside Maghrib alone, its two rak'ahs the even and its third the odd. Al-Baghawi has a report from Ibn 'Abbas (RA) that names the morning prayer as the even and Maghrib as the odd. Ibn Kathir's account of Abu al-'Aliyah, ar-Rabi' and others calls Maghrib the witr of the daytime, and counts as odd the witr prayer that ends the night's tahajjud.",
            "bn": "তৃতীয় মতটি তাকায় রোজকার ইবাদতের দিকে। তাবারীর বর্ণনায় ইমরান ইবন হুসাইন (রাঃ) বলেছেন, এর অর্থ ফরজ নামাজ, যার মধ্যে জোড়ও আছে, বেজোড়ও আছে। তাবারীর বর্ণনাতেই রাবী ইবন আনাস দুটোই পেয়েছেন এক মাগরিবের ভেতরে। তার দুই রাকাত জোড়, আর তৃতীয় রাকাত বেজোড়। বাগাভী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, যেখানে ভোরের নামাজ জোড় আর মাগরিব বেজোড়। আবুল আলিয়া, রাবী ও আরও কয়েকজনের মত ইবন কাসীর যেভাবে তুলে ধরেন, তাতে মাগরিব হলো দিনের বিতর। রাতের তাহাজ্জুদের শেষে যে বিতর নামাজ, সেটিও সেখানে বেজোড়ের মধ্যে পড়ে।"
          },
          {
            "en": "A narration raised to the Prophet ﷺ through 'Imran takes up the same question. At-Tirmidhi records it (no. 3342) and grades it gharib, saying he knows it only from Qatadah's narration; its chain includes a man of Basra who is not named. For that reason it is mentioned here and not quoted, and nothing rests on it. The reflection on 89:1 gives Ibn Kathir's judgement on whose words they are.",
            "bn": "একই প্রশ্ন নিয়ে ইমরান (রাঃ)-এর সূত্রে একটি বর্ণনা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। তিরমিযী এটি এনেছেন (নং ৩৩৪২) এবং একে গরীব বলেছেন। তাঁর কথায়, কাতাদার বর্ণনা ছাড়া অন্য কোনো পথে এটি তাঁর জানা নেই। এর সনদে বসরার একজন মানুষ আছেন, যাঁর নাম বলা হয়নি। তাই এখানে শুধু উল্লেখ রইল, উদ্ধৃতি নয়, আর এর উপর কিছু দাঁড় করানোও হলো না। কথাটি আসলে কার, সে ব্যাপারে ইবন কাসীরের বিচার আছে ৮৯:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "One narration shows even and odd meeting in the night prayer, though it does not mention this verse. Muslim records (no. 749) from Ibn 'Umar (RA) that a person asked the Messenger of Allah ﷺ about it, and he said: \"Prayer during the night should consist of pairs of rak'ahs, but if one of you fears morning is near, he should pray one rak'ah which will make his prayer an odd number for him.\" No commentary read here attaches it to these oaths; it stands beside them as a general narration.",
            "bn": "রাতের নামাজে জোড় আর বেজোড় কীভাবে এসে মেলে, একটি হাদিসে তা দেখা যায়, যদিও সেখানে এ আয়াতের উল্লেখ নেই। মুসলিম (নং ৭৪৯) ইবন উমর (রাঃ) থেকে বর্ণনা করেন, এক ব্যক্তি রাসূলুল্লাহ ﷺ-কে রাতের নামাজের কথা জিজ্ঞেস করলে তিনি বললেন, \"রাতের নামাজ দুই রাকাত দুই রাকাত করে। তবে তোমাদের কেউ যদি ভোর হয়ে যাওয়ার আশঙ্কা করে, সে এক রাকাত পড়ে নেবে। এ রাকাত তার নামাজকে বেজোড় করে দেবে।\" এখানে পড়া কোনো তাফসীর এটিকে এই শপথগুলোর সঙ্গে জোড়েনি। এটি পাশে রাখা একটি সাধারণ বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Has No Pair",
          "bn": "যাঁর কোনো জোড়া নেই"
        },
        "p": [
          {
            "en": "A fourth reading leaves the calendar behind and takes in everything. The even is creation, and the odd is Allah. Al-Baghawi reports this from Abu Sa'id al-Khudri (RA) and 'Atiyyah al-'Awfi, with a verse beside it: and We created you in pairs (78:8). Abu Salih, in at-Tabari, said that Allah created every thing in pairs, and that Allah is odd, One, the Everlasting Refuge. For the same view al-Qurtubi names Muhammad ibn Sirin, Masruq and Qatadah.",
            "bn": "চতুর্থ মতটি দিনপঞ্জি ছেড়ে সবকিছুকে নিজের ভেতরে টেনে নেয়। জোড় হলো সৃষ্টি, আর বেজোড় আল্লাহ। বাগাভী এটি বর্ণনা করেন আবু সাঈদ খুদরী (রাঃ) ও আতিয়্যা আল-আওফী থেকে, আর পাশে রাখেন এই আয়াত: আমি তোমাদের সৃষ্টি করেছি জোড়ায় জোড়ায় (৭৮:৮)। তাবারীর বর্ণনায় আবু সালিহ বলেছেন, আল্লাহ প্রতিটি জিনিস জোড়ায় সৃষ্টি করেছেন, আর তিনি নিজে বেজোড়, এক, অমুখাপেক্ষী। একই মতের জন্য কুরতুবী নাম নেন মুহাম্মাদ ইবন সীরীন, মাসরুক ও কাতাদার।"
          },
          {
            "en": "Al-Qurtubi lists the pairs these early voices had in mind: disbelief and faith, misery and happiness, guidance and error, light and darkness, heat and cold, summer and winter. For the odd he cites the opening of Surah al-Ikhlas, 112:1 and 112:2. Ma'arif al-Qur'an draws the contrast in one line: as against all these pairs, Allah is the only One, the odd that has no pair. Everything on that list comes with a counterpart; He has none.",
            "bn": "কোন কোন জোড়ার কথা তাঁদের মনে ছিল, কুরতুবী তার তালিকা দেন: কুফর ও ঈমান, দুর্ভাগ্য ও সৌভাগ্য, হেদায়েত ও গোমরাহি, আলো ও আঁধার, গরম ও ঠান্ডা, গ্রীষ্ম ও শীত। আর বেজোড়ের জন্য আনেন সূরা ইখলাসের শুরু, ১১২:১ ও ১১২:২। মাআরিফুল কুরআন তফাতটা এক কথায় বলে দেয়: এত জোড়ার বিপরীতে আল্লাহই একমাত্র একক সত্তা, যাঁর কোনো জোড়া নেই। তালিকার প্রতিটি জিনিসের একটি জুড়ি আছে, তাঁর কোনো জুড়ি নেই।"
          },
          {
            "en": "Abu Bakr al-Warraq, quoted by al-Baghawi and al-Qurtubi, looked at the pairs inside a person. The even is the way created qualities come with their opposites: honour and humiliation, power and weakness, knowledge and ignorance. The odd is the way Allah's attributes stand alone: might without humiliation, power without weakness, knowledge without ignorance, life without death. On this reading the even is something each of us can feel from within. The reflection on 89:1 quotes the narration that Allah is witr and loves the witr.",
            "bn": "আবু বকর আল-ওয়াররাকের কথা বাগাভী ও কুরতুবী দুজনেই এনেছেন। তিনি তাকিয়েছেন মানুষের ভেতরের জোড়াগুলোর দিকে। সৃষ্টির গুণ আসে তার উল্টোটাকে সঙ্গে নিয়ে: সম্মান ও অপমান, ক্ষমতা ও অক্ষমতা, জ্ঞান ও অজ্ঞতা। এটাই জোড়। আর আল্লাহর গুণ একা, তার কোনো উল্টো পিঠ নেই: অপমানহীন সম্মান, অক্ষমতাহীন ক্ষমতা, অজ্ঞতাহীন জ্ঞান, মৃত্যুহীন জীবন। এটাই বেজোড়। এভাবে পড়লে জোড়ের মানে আমরা প্রত্যেকে নিজের ভেতরেই টের পাই। আল্লাহ বেজোড় এবং বেজোড়কে ভালোবাসেন, এই হাদিসটি উদ্ধৃত আছে ৮৯:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Authorities With Several Answers",
          "bn": "একই নামে একাধিক উত্তর"
        },
        "p": [
          {
            "en": "It would be neat if each authority held a single view, but the record is not so neat. Ibn 'Abbas (RA) is reported with several: the two days of Hajj, the two prayers, and the saying that Allah is the odd and you are the even. At-Tabari has ad-Dahhak on 'Arafah and the Sacrifice, while al-Qurtubi has him say that the even is the ten days of Dhul-Hijjah and the odd the three days of Mina. Al-Qurtubi gives 'Ata' the same view; the reflection on 89:1 has a different report from him.",
            "bn": "প্রত্যেকের একটি করেই মত থাকলে ব্যাপারটা গোছানো হতো, কিন্তু বর্ণনাগুলো অত গোছানো নয়। ইবন আব্বাস (রাঃ)-এর নামেই আছে কয়েকটি: হজের দুই দিন, দুই নামাজ, আর এই কথা যে আল্লাহ বেজোড়, তোমরা জোড়। তাবারীর কাছে দাহহাকের মত আরাফা ও কুরবানির দিন। অথচ কুরতুবীর কাছে তাঁরই কথা, জোড় হলো জিলহজের দশটি দিন, আর বেজোড় মিনার তিনটি দিন। কুরতুবী আতার নামেও এই একই মত দেন। আতার ভিন্ন একটি বর্ণনা আছে ৮৯:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Muqatil ibn Hayyan offers yet another view, in al-Baghawi and al-Qurtubi: the even is the days and nights, and the odd is the day that has no night after it, the Day of Resurrection. Ibn Kathir ends his own list by noting that at-Tabari did not commit himself to any of these sayings. At-Tabari's reason for leaving the oath wide is in the reflection on 89:1.",
            "bn": "বাগাভী ও কুরতুবী মুকাতিল ইবন হাইয়ানের আরেকটি মত আনেন। জোড় হলো দিন ও রাত, আর বেজোড় সেই দিন যার পরে আর কোনো রাত নেই, অর্থাৎ কিয়ামতের দিন। ইবন কাসীর নিজের তালিকা শেষ করেন এ কথা জানিয়ে যে তাবারী এসব মতের কোনোটিকেই চূড়ান্ত বলেননি। শপথটিকে তাবারী কেন খোলা রাখেন, সে যুক্তি আছে ৮৯:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Traveller Is the Night",
          "bn": "পথিক যখন রাত নিজেই"
        },
        "p": [
          {
            "en": "Then comes the night, idha yasr. Ma'arif al-Qur'an takes the verb from sara, to walk or travel by night. How does a night travel? Most commentators, al-Qurtubi says, took it to mean that it moves on and goes, and al-Baghawi compares 74:33, the night when it departs. Most of those who write on the Qur'an's meanings, al-Qutabi and al-Akhfash among them, said the night is travelled in, as Arabs speak of a sleeping night and a fasting day. Al-Qurtubi compares 34:33, the plotting of night and day.",
            "bn": "এরপর আসে রাত, ইযা ইয়াসর। মাআরিফুল কুরআন ক্রিয়াটিকে নেয় সারা থেকে, যার অর্থ রাতে হাঁটা বা সফর করা। কিন্তু রাত নিজে পথ চলে কীভাবে? কুরতুবী বলেন, বেশির ভাগ তাফসীরকারের কাছে এর মানে রাত এগিয়ে চলে আর বিদায় নেয়। বাগাভী এর সঙ্গে মেলান ৭৪:৩৩ আয়াতকে, যেখানে রাতের ফিরে যাওয়ার কথা আছে। কুরআনের শব্দার্থ নিয়ে যাঁরা লেখেন, তাঁদের বেশির ভাগের মতে রাতের ভেতরে পথ চলা হয়। কুতাবী ও আখফাশ এই দলে। আরবরা যেমন বলে ঘুমন্ত রাত, রোজাদার দিন। কুরতুবী তুলনা দেন ৩৪:৩৩ আয়াতের, যেখানে আছে রাত ও দিনের চক্রান্তের কথা।"
          },
          {
            "en": "Whether it is going or coming is disputed too, and the reflection on 89:1 sets out both sides. So is the question of which night. 'Ikrimah's answer, the night of Muzdalifah, is given there; al-Qurtubi reports it from al-Kalbi, Mujahid and Muhammad ibn Ka'b as well, with the reason that people gather on that night to obey Allah. A view with no name attached says Laylat al-Qadr, because mercy travels through it and reward is increased in it. Al-Baghawi reports from Qatadah that every night is meant.",
            "bn": "রাত যাচ্ছে নাকি আসছে, তা নিয়েও মতভেদ আছে। দুই পক্ষের কথা ৮৯:১ আয়াতের আলোচনায় সাজানো। কোন রাত, সে প্রশ্নেও মত এক নয়। ইকরিমার উত্তর মুযদালিফার রাত, সে কথাও ওখানে আছে। কুরতুবী একই মত আনেন কালবী, মুজাহিদ ও মুহাম্মাদ ইবন কা'ব থেকেও। কারণটাও বলেন: সে রাতে মানুষ আল্লাহর আনুগত্যে একত্র হয়। আরেকটি মত লাইলাতুল কদরের পক্ষে, তবে তাতে কারও নাম নেই। কারণ হিসেবে বলা হয়, সে রাতে রহমত বয়ে চলে আর সওয়াব বাড়ে। বাগাভী কাতাদা থেকে আনেন, প্রতিটি রাতই উদ্দেশ্য।"
          },
          {
            "en": "Al-Qurtubi notices a step from the particular to the general: having sworn by ten nights, Allah now swears by night as such. He prefers that wide sense, and the reflection on 89:1 records it beside as-Sa'di's words on the rest and mercy the night brings. Read this way, the oath covers even the ordinary hours in which a tired person is at last allowed to stop.",
            "bn": "কুরতুবীর চোখে পড়ে বিশেষ থেকে সাধারণের দিকে এক পা এগোনো। দশটি রাতের শপথের পর আল্লাহ এবার শপথ করেন সাধারণভাবে রাতেরই। এই ব্যাপক অর্থটিই তাঁর পছন্দ। সে কথা আছে ৮৯:১ আয়াতের আলোচনায়, রাতের বিশ্রাম ও রহমত নিয়ে সা'দীর কথার পাশেই। এভাবে পড়লে দিনশেষে ক্লান্ত মানুষ যে সাধারণ সময়টুকুতে অবশেষে একটু থামতে পারে, শপথ তারও।"
          }
        ]
      },
      {
        "h": {
          "en": "How Reciters Voice the Oaths",
          "bn": "কারিদের মুখে এই শপথ"
        },
        "p": [
          {
            "en": "The word for odd in 89:3 is recited in two ways. Al-Baghawi says Hamzah and al-Kisa'i read it with a kasrah on the waw, al-witr, and the others with a fathah, al-watr; al-Qurtubi adds Khalaf to those who read the kasrah. He calls them two dialect forms with one meaning. At-Tabari's verdict is that both are widespread and well-known recitations in the great cities, and two famous forms among the Arabs, so whichever of them a reciter uses, he is right.",
            "bn": "৮৯:৩ আয়াতে বেজোড় বোঝানোর শব্দটি পড়া হয় দুইভাবে। বাগাভী বলেন, হামযা ও কিসাঈ ওয়াও হরফে যের দিয়ে পড়েন, আল-উইতর। বাকিরা পড়েন যবর দিয়ে, আল-ওয়াতর। যের দিয়ে যাঁরা পড়েন, কুরতুবী তাঁদের সঙ্গে খালাফের নামও যোগ করেন। তাঁর কথায় এ দুটি একই অর্থের দুই আঞ্চলিক রূপ। তাবারীর রায়, দুটি কিরাতই বড় শহরগুলোর কারিদের মধ্যে সুপরিচিত ও বহুল প্রচলিত, আর আরবদের কাছে দুটি রূপই বিখ্যাত। তাই কারি যেটিই পড়ুন, ঠিক পড়েন।"
          },
          {
            "en": "The verb of 89:4 would in full be yasri, with a long ending, but it is written without its last letter, ya. In al-Qurtubi's account, Ya'qub and Ibn Kathir (the reciter, not the commentator) keep the ya whether they stop or read on. Nafi' and Abu 'Amr keep it when reading on and drop it when stopping. The reciters of Syria and Kufa drop it in both. Al-Kisa'i once read with it when continuing, then went back to dropping it, because the word ends a verse.",
            "bn": "৮৯:৪ আয়াতের ক্রিয়াটির পুরো রূপ ইয়াসরী, শেষে লম্বা ঈ-ধ্বনি। কিন্তু শেষের ইয়া হরফটি এখানে লেখা হয়নি। কুরতুবীর বিবরণে ইয়াকুব ও ইবন কাসীর থামলেও ইয়া পড়েন, না থামলেও পড়েন। এই ইবন কাসীর কিরাতের ইমাম, তাফসীরকার নন। নাফি ও আবু আমর মিলিয়ে পড়ার সময় ইয়া রাখেন, থামলে ছেড়ে দেন। সিরিয়া ও কুফার কারিরা দুই অবস্থাতেই ছেড়ে দেন। কিসাঈ একসময় মিলিয়ে পড়ার সময় ইয়া রাখতেন। পরে ছেড়ে দেওয়ার দিকেই ফেরেন, কারণ শব্দটি আয়াতের শেষে।"
          },
          {
            "en": "Why drop it? The reflection on 89:1 gives at-Tabari's reason, the matching of the verse endings, and al-Qurtubi has the same from al-Khalil. Al-Farra' said the Arabs may drop a ya and let the kasrah before it suffice. Al-Baghawi gives the case for keeping it: the ya is part of the verb itself, and a verb does not lose it at a stop. Both ways are recited, and each has its argument.",
            "bn": "হরফটা বাদ পড়ে কেন? তাবারীর দেওয়া কারণ, আয়াতগুলোর শেষ যেন মেলে, আছে ৮৯:১ আয়াতের আলোচনায়। কুরতুবী খলীল থেকেও একই কথা আনেন। ফাররা বলেন, আরবরা কখনো ইয়া ফেলে দিয়ে আগের যেরটুকুকেই যথেষ্ট মনে করে। রেখে দেওয়ার পক্ষের যুক্তি দেন বাগাভী: ইয়া ক্রিয়াটির নিজের হরফ, আর থামলেও ক্রিয়া থেকে তা বাদ যায় না। দুভাবেই তিলাওয়াত হয়, দুটির পক্ষেই যুক্তি আছে।"
          },
          {
            "en": "Al-Qurtubi also tells how a man named al-Mu'arrij put the question to al-Akhfash, who refused to answer until he had slept at the door of his house for a year. He did so, and then heard the reason: the night does not travel, it is travelled in. A verb turned aside from its own direction, he said, is given less than its full ending. On his account the missing letter has to do with meaning, not only with sound.",
            "bn": "কুরতুবী একটি ঘটনাও শোনান। মুআররিজ নামের একজন প্রশ্নটি করেছিলেন আখফাশকে। আখফাশ বললেন, এক বছর তাঁর বাড়ির দরজায় রাত না কাটালে তিনি জবাব দেবেন না। মুআররিজ তা-ই করলেন, তারপর কারণটা শুনলেন: রাত নিজে পথ চলে না, রাতের ভেতরে পথ চলা হয়। আখফাশের কথায়, ক্রিয়াটিকে তার নিজের দিক থেকে ঘুরিয়ে দেওয়া হয়েছে, আর এভাবে ঘোরানো ক্রিয়া তার পুরো শেষটুকু পায় না। তাঁর হিসাবে হারানো হরফটির সম্পর্ক শুধু ধ্বনির সঙ্গে নয়, অর্থের সঙ্গেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn By for Their Wonder",
          "bn": "বিস্ময়ের কারণেই যার শপথ"
        },
        "p": [
          {
            "en": "Why would Allah swear by things He made? At this verse al-Qurtubi sorts such oaths into three. Allah may swear by His names and attributes, because of His knowledge; by His acts, because of His power, as in 92:3; and by the things He has made, because of the wonders of His making, as in 91:1, 91:5 and 86:1. He says this beside the view that the even and the odd are creation itself. The rule for our own oaths is in the reflection on 37:3.",
            "bn": "আল্লাহ নিজের সৃষ্টির শপথ করেন কেন? এ আয়াতের আলোচনায় কুরতুবী আল্লাহর শপথকে তিনটি ভাগে সাজান। তিনি শপথ করেন তাঁর নাম ও গুণের, তাঁর জ্ঞানের কারণে। শপথ করেন তাঁর কাজের, তাঁর ক্ষমতার কারণে, যেমন ৯২:৩ আয়াতে। আর শপথ করেন নিজের গড়া জিনিসের, সেই গড়ার বিস্ময়ের কারণে, যেমন ৯১:১, ৯১:৫ ও ৮৬:১ আয়াতে। জোড় ও বেজোড় মানে খোদ সৃষ্টি, এই মতের পাশেই তিনি কথাটি বলেন। আমাদের নিজেদের শপথের নিয়ম আছে ৩৭:৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "The rest is this article's own reflection, not a commentator's. Read together, the two verses could describe any evening. Things come to us in twos, ease and strain, meeting and parting, and the night carries both away without asking which we preferred. The next verse, 89:5, asks whether there is an oath in this for a person of sense. One modest way to answer is to stand up while the night is still moving, pray in twos, and close with the witr.",
            "bn": "বাকি কথাটুকু কোনো তাফসীরকারের নয়, এই লেখার নিজের ভাবনা। আয়াত দুটি একসঙ্গে পড়লে মনে হয়, যেকোনো সন্ধ্যার কথাই বলা হচ্ছে। আমাদের কাছে সব আসে জোড়ায়: স্বস্তি ও চাপ, দেখা ও বিদায়। কোনটা আমাদের পছন্দ ছিল, রাত তা জিজ্ঞেস করে না, দুটোকেই নিয়ে চলে যায়। পরের আয়াত ৮৯:৫ জানতে চায়, বোধসম্পন্ন মানুষের জন্য এতে কি শপথ আছে? সাদাসিধে একটি জবাব হতে পারে এমন: রাত ফুরানোর আগেই উঠে দাঁড়ানো, দুই রাকাত করে নামাজ পড়া, আর শেষে বিতর পড়া।"
          }
        ]
      }
    ]
  },
  "89:5": {
    "sections": [
      {
        "h": {
          "en": "The Oaths Pause for You",
          "bn": "শপথ থামে শ্রোতার কাছে"
        },
        "p": [
          {
            "en": "Hal fi dhalika qasamun li-dhi hijr: is there in that an oath for a person of hijr? The verse is six Arabic words, and it swears by nothing new. The dawn, the ten nights, the even and the odd, and the night as it travels have all been named; their meanings are told at 89:1, 89:2, 89:3 and 89:4. Here the surah stops counting and looks at the person who has been listening.",
            "bn": "হাল ফী যালিকা কাসামুল লিযী হিজর: এর মধ্যে কি হিজরওয়ালা মানুষের জন্য কোনো শপথ আছে? আয়াতটি ছয়টি আরবি শব্দের, আর এতে নতুন কিছুর শপথ নেই। ভোর, দশটি রাত, জোড় ও বেজোড়, পথ চলা রাত, সবার নাম আগেই এসে গেছে। সেগুলোর অর্থ বলা আছে ৮৯:১, ৮৯:২, ৮৯:৩ ও ৮৯:৪ আয়াতের আলোচনায়। এবার সূরা গোনা থামিয়ে তাকায় সেই মানুষটির দিকে, যে এতক্ষণ শুনছিল।"
          },
          {
            "en": "The small word dhalika, that, gathers the whole list into one. At-Tabari paraphrases it as what I have sworn by of these matters, al-Baghawi as what I have mentioned, and as-Sa'di as what has been mentioned. So the question is not about any one of the oaths. It asks about all of them together, and it leaves the listener to weigh the sum. No occasion of revelation is given for this verse in the commentaries read here, so its place at the end of the oaths is the context we have.",
            "bn": "ছোট্ট শব্দ যালিকা, অর্থাৎ 'তা', পুরো তালিকাটাকে এক মুঠোয় আনে। তাবারীর ভাষায় এর মানে, এসব বিষয়ের মধ্যে আমি যার শপথ করলাম। বাগাভী বলেন, আমি যা উল্লেখ করলাম। সা'দী বলেন, যা উল্লেখ করা হলো। কাজেই প্রশ্নটি কোনো একটি শপথ নিয়ে নয়। প্রশ্ন সবগুলো মিলিয়ে, আর যোগফল মেপে দেখার ভার শ্রোতার উপর। এখানে পড়া তাফসীরগুলোতে আয়াতটি নাযিল হওয়ার কোনো উপলক্ষ পাওয়া যায় না। তাই শপথগুলোর শেষে এর অবস্থানই আমাদের হাতে থাকা প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking What Is Already Known",
          "bn": "জানা কথার প্রশ্ন"
        },
        "p": [
          {
            "en": "Hal normally opens a question, and the commentators ask what kind of question this is. Al-Qurtubi sets out three readings. Muqatil said that hal stands here in the place of inna, so the sense is: indeed in that is an oath for a person of hijr. Others kept hal as a true question whose purpose is to make the listener admit something, as you might say to a person, did I not do you a favour, when you have in fact done it.",
            "bn": "হাল সাধারণত প্রশ্নের শুরুতে বসে। এ কেমন প্রশ্ন, তাফসীরকারেরা সেটাই খোঁজেন। কুরতুবী তিনটি পাঠ সাজিয়ে দেন। মুকাতিল বলেছেন, হাল এখানে বসেছে ইন্না-র জায়গায়। তাহলে অর্থ হয়: নিশ্চয়ই এর মধ্যে হিজরওয়ালার জন্য শপথ আছে। অন্যরা একে আসল প্রশ্নই ধরেছেন, তবে উদ্দেশ্য শ্রোতার মুখ থেকে স্বীকৃতি আদায় করা। যেমন কারও উপকার করার পর তাকে বলা হয়, আমি কি তোমার উপকার করিনি?"
          },
          {
            "en": "The third reading is that the words are there for emphasis, to press home both what was sworn by and what was sworn to; the meaning is then, yes indeed, in that is enough for a person of hijr. At-Tabari does not argue the grammar on this verse. He first words it as a question, is there in what I have sworn by something sufficient, and then says what is meant by it is a statement: in this oath there is enough.",
            "bn": "তৃতীয় পাঠে কথাটি এসেছে জোর দেওয়ার জন্য, যার শপথ করা হলো আর যে বিষয়ে করা হলো, দুটোকেই মনে গেঁথে দিতে। তখন অর্থ দাঁড়ায়: হ্যাঁ, অবশ্যই এর মধ্যে হিজরওয়ালার জন্য যথেষ্ট কিছু আছে। তাবারী এ আয়াতে ব্যাকরণের তর্কে যান না। প্রথমে তিনি কথাটা প্রশ্নের মতো করেই বলেন, আমি যার শপথ করলাম তাতে কি যথেষ্ট কিছু আছে? তারপর জানান, এর উদ্দেশ্য আসলে একটি বিবৃতি: এই শপথে যথেষ্ট আছে।"
          },
          {
            "en": "As-Sa'di simply answers aloud: yes, a part of that is enough, for whoever has a heart or gives ear while he is present. Those closing words are the language of 50:37, where the same kind of listener is described. Ma'arif al-Qur'an explains the choice of form by its effect. The sentence is put as a question, it says, to wake a person from slumber, and the intelligent are invited in a special style to think and reflect.",
            "bn": "সা'দী সরাসরি জবাবটাই দিয়ে দেন: হ্যাঁ, এর কিছুটাই যথেষ্ট, যার অন্তর আছে বা যে মন হাজির রেখে কান পেতে শোনে তার জন্য। শেষের কথাগুলো ৫০:৩৭ আয়াতের ভাষা, সেখানেও এমন শ্রোতারই বর্ণনা। প্রশ্নের রূপ কেন বেছে নেওয়া হলো, মাআরিফুল কুরআন তা বোঝায় এর প্রভাব দিয়ে। মানুষকে ঘুম থেকে জাগাতেই কথাটা প্রশ্নের আকারে এসেছে, আর বুদ্ধিমানকে বিশেষ এক ভঙ্গিতে ডাকা হয়েছে ভেবে দেখার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "No Heavier Oath Needed",
          "bn": "আরও ভারী শপথ লাগে না"
        },
        "p": [
          {
            "en": "Qasam is the ordinary word for an oath, yet the commentators gloss it here by what an oath is for. Al-Baghawi explains it as something that satisfies and suffices in the way of swearing. The Muyassar asks, is there not in these oaths enough to convince a person of mind? At-Tabari adds a comparison: whoever understands from his Lord finds enough in this oath, without needing one that is weightier in the swearing.",
            "bn": "কাসাম মানে শপথ, খুব সাধারণ শব্দ। তবু এখানে তাফসীরকারেরা শব্দটির অর্থ করেন শপথ যে কাজে লাগে, তা দিয়ে। বাগাভীর ব্যাখ্যায় এর মানে এমন কিছু, যা শপথ হিসেবে মনকে তৃপ্ত করে এবং যথেষ্ট হয়। মুয়াসসার প্রশ্ন রাখে, এসব শপথে কি বুদ্ধিমান মানুষের আশ্বস্ত হওয়ার মতো কিছু নেই? তাবারী একটি তুলনা যোগ করেন। যে তার রবের কথা বোঝে, তার জন্য এই শপথই যথেষ্ট, এর চেয়ে ভারী কোনো শপথের দরকার পড়ে না।"
          },
          {
            "en": "The noun qasam appears in only one other verse of the Qur'an, 56:76, after the oath by the setting places of the stars: and indeed it is a mighty oath, if you only knew. Set side by side, which is this article's own step, the two verses each tie an oath to the one who hears it. There its greatness is joined to knowing. Here its sufficiency is joined to hijr. The oath does not change; what the hearer brings to it does.",
            "bn": "কাসাম বিশেষ্যটি কুরআনে আর মাত্র একটি আয়াতে আছে, ৫৬:৭৬। সেখানে নক্ষত্রের অস্ত যাওয়ার স্থানের শপথের পর বলা হয়েছে, নিশ্চয়ই এ এক মহা শপথ, যদি তোমরা জানতে। দুটি আয়াত পাশাপাশি রাখা এই লেখার নিজের কাজ। রাখলে দেখা যায়, দুই জায়গাতেই শপথ জুড়ে আছে শ্রোতার সঙ্গে। ওখানে শপথের বড়ত্ব বাঁধা জানার সঙ্গে, এখানে তার যথেষ্ট হওয়া বাঁধা হিজরের সঙ্গে। শপথ একই থাকে। বদলায় শ্রোতা সঙ্গে করে যা আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Early Readers Glossed Hijr",
          "bn": "হিজর বোঝাতে সালাফের নানা শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari gathers the early glosses on li-dhi hijr, and they come as a cluster of near neighbours. From Ibn 'Abbas (RA) he has five reports, which between them give nuha, the good sense that forbids (20:54 treats that word), 'aql, intellect, lubb, the inner core of the mind, and hija, discernment. From Mujahid he has 'aql, ra'y, sound judgement, and lubb or nuha. Qatada said hija in one report, and in another hija, 'aql and lubb together.",
            "bn": "লিযী হিজর নিয়ে প্রথম যুগের ব্যাখ্যাগুলো তাবারী এক জায়গায় জড়ো করেন। শব্দগুলো যেন একে অপরের কাছের প্রতিবেশী। ইবন আব্বাস (রাঃ) থেকে তিনি পাঁচটি বর্ণনা আনেন। সেগুলো মিলিয়ে পাওয়া যায় নুহা, অর্থাৎ যে সুবুদ্ধি নিষেধ করে (শব্দটির আলোচনা ২০:৫৪ আয়াতে); আকল বা বুদ্ধি; লুব্ব, মনের ভেতরের সার; আর হিজা বা বিচারবোধ। মুজাহিদ থেকে আসে আকল, রায় অর্থাৎ সঠিক বিবেচনা, আর লুব্ব অথবা নুহা। কাতাদার একটি বর্ণনায় শুধু হিজা, আরেকটিতে হিজা, আকল ও লুব্ব একসঙ্গে।"
          },
          {
            "en": "Two voices lean elsewhere. Al-Hasan, in at-Tabari's report through Abu Raja' and in al-Qurtubi, said one who has hilm, forbearance, though at-Tabari also has lubb from him through Ma'mar. Abu Malik, in al-Qurtubi, said one who has sitr, a covering, from people. Al-Qurtubi presents intellect as the view of the commentators at large and sets these two beside it as departures. Then he quotes al-Farra', who brings them all home: intellect, forbearance and covering all come back to one meaning, the mind.",
            "bn": "দুটি কণ্ঠ একটু অন্য দিকে ঝোঁকে। হাসান বলেছেন, যার হিলম বা সহনশীলতা আছে। আবু রাজার সূত্রে তাবারী এ কথা এনেছেন, কুরতুবীও এনেছেন। তবে মা'মারের সূত্রে তাবারী তাঁর কাছ থেকে লুব্ব শব্দটিও বর্ণনা করেন। কুরতুবীর বর্ণনায় আবু মালিক বলেছেন, মানুষের কাছ থেকে যার সিতর বা আবরণ আছে। কুরতুবীর মতে সাধারণভাবে তাফসীরকারেরা বুদ্ধির কথাই বলেছেন, আর এ দুজনের কথা তিনি আনেন তার পাশে ভিন্ন মত হিসেবে। এরপর ফাররার কথা আনেন, যিনি সবগুলোকে এক ঘরে ফেরান: বুদ্ধি, সহনশীলতা, আবরণ, সব মিলে একই অর্থ, আর তা হলো বুদ্ধি।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, glossed the word as intellect and then recited two phrases the Qur'an uses elsewhere, for a people who reason and those endowed with understanding. 'Aql and lubb, he added, are one thing, except that Arab speech keeps them as separate words. His method is simple and worth borrowing: when a rare word stops you, let the more familiar words of the same Book stand beside it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ শব্দটির অর্থ করেন বুদ্ধি। তারপর কুরআনের অন্য জায়গার দুটি কথা তিলাওয়াত করেন: যে সম্প্রদায় বুদ্ধি খাটায় তাদের জন্য, আর বোধসম্পন্ন মানুষের জন্য। তিনি যোগ করেন, আকল আর লুব্ব একই জিনিস, কেবল আরবদের কথায় শব্দ দুটি আলাদা। তাঁর পদ্ধতিটা সহজ, শেখার মতোও। কোনো বিরল শব্দে আটকে গেলে একই কিতাবের চেনা শব্দগুলোকে তার পাশে এনে দাঁড় করান।"
          }
        ]
      },
      {
        "h": {
          "en": "Master of One's Own Self",
          "bn": "নিজের উপর যার দখল"
        },
        "p": [
          {
            "en": "Why should the mind be called hijr at all? The root, say al-Qurtubi and al-Baghawi, means to prevent. Al-Baghawi writes that intellect is called so because it bars its owner from what is not lawful and not fitting. Ibn Kathir says it keeps a person from taking up deeds and words that do not befit him. As we read these glosses, a mind is known by a gate it can close, and the gate stands in front of its owner, not in front of other people.",
            "bn": "বুদ্ধির নাম হিজর হলো কেন? কুরতুবী ও বাগাভী বলেন, ধাতুটির মূল অর্থ বাধা দেওয়া। বাগাভী লেখেন, বুদ্ধিকে এ নামে ডাকা হয় কারণ যা হালাল নয়, যা উচিত নয়, তা থেকে সে নিজের মালিককে আটকে রাখে। ইবন কাসীর বলেন, যেসব কাজ ও কথা মানুষকে মানায় না, সেগুলোতে জড়াতে বুদ্ধি তাকে বাধা দেয়। এসব ব্যাখ্যা পড়ে আমাদের মনে হয়, বুদ্ধির পরিচয় একটা ফটকে, যা সে বন্ধ করতে পারে। আর সে ফটক দাঁড়িয়ে আছে তার মালিকের সামনে, অন্য মানুষের সামনে নয়।"
          },
          {
            "en": "At-Tabari, and al-Farra' in al-Qurtubi, come at it from common speech. It is said of a man, they report, that he is dhu hijr when he masters his own self, overpowers it and keeps it in hand. So the phrase, as we hear it, praises something won inside a person. Cleverness that outwits others is not what it describes. Al-Farra' thought the usage was as if taken from hajartu 'ala r-rajul, I placed a restriction on the man, and here the restrained and the restrainer are the same person.",
            "bn": "তাবারী, আর কুরতুবীর বর্ণনায় ফাররা, আসেন মানুষের মুখের ভাষা থেকে। তাঁরা জানান, কেউ যখন নিজের নফসের মালিক হয়, তাকে বশে আনে ও নিয়ন্ত্রণে রাখে, তাকে বলা হয় যূ হিজর। কাজেই আমাদের কানে কথাটা প্রশংসা করে মানুষের ভেতরে জেতা এক জয়ের। অন্যকে হারিয়ে দেওয়া চালাকির বর্ণনা এটা নয়। ফাররার মনে হয়েছে, ব্যবহারটি যেন এসেছে হাজারতু আলার রাজুল থেকে, মানে লোকটির উপর আমি নিষেধ বসালাম। এখানে যে বাধা দেয় আর যাকে বাধা দেওয়া হয়, দুজন একই মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone, Room, Judge and Wall",
          "bn": "পাথর, কামরা, কাজি ও দেয়াল"
        },
        "p": [
          {
            "en": "The same root runs through ordinary things, and the commentators walk past several of them. Al-Qurtubi mentions the stone, hajar, which resists by its hardness; the room, hujra, which shields what is inside it; and the judge's hajr, by which someone is held back from acting freely. Ibn Kathir adds the Hijr beside the Ka'bah, because it keeps the one circling from pressing against the wall on its Syrian side. All of these, he says, are of one kind and close in meaning.",
            "bn": "একই ধাতু ছড়িয়ে আছে চেনা নানা জিনিসে, আর তাফসীরকারেরা তার কয়েকটির পাশ দিয়ে হেঁটে যান। কুরতুবী বলেন পাথরের কথা, হাজার, যা নিজের কাঠিন্যে বাধা দেয়। কামরার কথা, হুজরা, যা ভেতরের জিনিসকে আগলে রাখে। আর কাজির হাজর, যা কাউকে ইচ্ছেমতো কাজ করা থেকে আটকে রাখে। ইবন কাসীর যোগ করেন কা'বার পাশের হিজরের কথা, কারণ তাওয়াফকারীকে তা শামের দিকের দেয়াল ঘেঁষতে দেয় না। তাঁর মতে এ সবই এক জাতের, অর্থও কাছাকাছি।"
          },
          {
            "en": "The form hijr itself stands in five verses of the Qur'an. In 6:138 it is a ban people invented over cattle and crops; in 15:80 it is the name of a place; in 25:22 and 25:53 it is a barrier. Each has its own article. The comparison is ours: only in 89:5 is the word something a person possesses, and only here do the commentaries read it as the mind. What is elsewhere a wall, a ban or a town is here a quality carried within.",
            "bn": "হিজর শব্দটি এই রূপে কুরআনের পাঁচটি আয়াতে আছে। ৬:১৩৮ আয়াতে তা গবাদি পশু আর ফসলের উপর মানুষের বানানো নিষেধ। ১৫:৮০ আয়াতে একটি জায়গার নাম। ২৫:২২ ও ২৫:৫৩ আয়াতে এক আড়াল। প্রতিটির আলাদা আলোচনা আছে। তুলনাটা আমাদের নিজেদের: শুধু ৮৯:৫ আয়াতেই হিজর এমন কিছু, যা মানুষের নিজের থাকে, আর শুধু এখানেই তাফসীরে এর অর্থ বুদ্ধি। অন্য জায়গায় যা দেয়াল, নিষেধ বা জনপদ, এখানে তা মানুষের ভেতরে বয়ে চলা এক গুণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Does the Oath Land?",
          "bn": "শপথ গিয়ে থামে কোথায়?"
        },
        "p": [
          {
            "en": "An oath is sworn to something, and the commentators do not agree on what completes this one. On Muqatil's reading, in al-Qurtubi, our verse itself stands in the place of the answer. Having given the readings of hal as a question and as emphasis, al-Qurtubi says the answer is then 89:14, your Lord is ever at the lookout, or else something left unspoken. Al-Baghawi, on this verse, names 89:14 alone. The articles on 89:1 and 89:12 follow the dispute further.",
            "bn": "শপথ করা হয় কোনো একটা কথার উপর। এ শপথ কোন কথায় পূর্ণ হলো, তাতে তাফসীরকারেরা একমত নন। কুরতুবীর আনা মুকাতিলের পাঠে আমাদের আয়াতটিই জবাবের জায়গায় বসেছে। হাল-কে প্রশ্ন আর জোর হিসেবে নেওয়ার পাঠ দুটি জানিয়ে কুরতুবী বলেন, তখন জবাব হলো ৮৯:১৪, আপনার রব অবশ্যই ঘাঁটিতে নজর রাখছেন। অথবা জবাবটি উহ্য। বাগাভী এ আয়াতের আলোচনায় শুধু ৮৯:১৪-এর কথাই বলেন। ৮৯:১ ও ৮৯:১২ আয়াতের আলোচনা এই মতভেদ নিয়ে আরও এগিয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an holds that the subject is implied and not stated. When a person considers the majesty of Allah and the greatness of the things sworn by, it says, it is confirmed that everyone must give account of his deeds, and that reward and punishment in the Hereafter are sure. On that view, we might add, the unsaid part is exactly what the mind is asked to supply. The surah then recalls 'Ad, Thamud and Pharaoh, and those accounts belong to 89:6, 89:7 and 89:9.",
            "bn": "মাআরিফুল কুরআনের মতে শপথের বিষয়টি উহ্য, খুলে বলা হয়নি। মানুষ যখন আল্লাহর মহিমা আর যেসব জিনিসের শপথ করা হলো সেগুলোর বড়ত্ব নিয়ে ভাবে, তখন নিশ্চিত হয় যে প্রত্যেককে নিজের আমলের হিসাব দিতে হবে, আর আখিরাতে পুরস্কার ও শাস্তি অবধারিত। আমরা যোগ করতে পারি, এ মত ধরলে না-বলা অংশটুকু পূরণ করার ভারই পড়ে বুদ্ধির উপর। এরপর সূরা আদ, সামূদ ও ফেরাউনের কথা মনে করায়। সে বিবরণ আছে ৮৯:৬, ৮৯:৭ ও ৮৯:৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir looks back at the oaths themselves. This oath, he writes, is by the times of worship and by worship itself, Hajj and prayer and other acts of drawing near, offered by servants who are mindful, obedient, fearful of Him and humble before Him. Put next to his gloss on hijr, a pattern appears, though the joining is ours: the people of these hours are people who have learned to hold themselves, from sleep at dawn and from haste at night.",
            "bn": "ইবন কাসীর ফিরে তাকান শপথগুলোর দিকেই। তিনি লেখেন, এই শপথ ইবাদতের সময়ের, আর খোদ ইবাদতের: হজ, নামায ও নৈকট্যের অন্য সব আমলের। সেসব আমল করেন আল্লাহর মুত্তাকি ও অনুগত বান্দারা, যাঁরা তাঁকে ভয় করেন, তাঁর সামনে বিনয়ী থাকেন। হিজর নিয়ে তাঁর ব্যাখ্যার পাশে এ কথা রাখলে একটা মিল চোখে পড়ে, যদিও জোড়াটা আমরাই দিচ্ছি। এই সময়গুলোর মানুষ নিজেকে সামলাতে শিখেছে, ভোরে ঘুম থেকে, রাতে তাড়াহুড়ো থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Traits Allah Loves",
          "bn": "আল্লাহর প্রিয় দুটি স্বভাব"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. One narration in Sahih Muslim (17), general and not about 89:5, meets al-Hasan's gloss, since it praises hilm by name. Within the reports of Ibn 'Abbas (RA) on the delegation of 'Abd al-Qays, one narrator adds that the Messenger of Allah ﷺ said to al-Ashajj (RA) of that tribe: \"Indeed, in you are two traits that Allah loves: forbearance and deliberateness\" (our translation). This is one sentence of a longer hadith, and only that sentence is given here. The published English has 'insight' where the Arabic word is hilm.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। তবে সহীহ মুসলিমের (১৭) একটি বর্ণনা হাসানের ব্যাখ্যার সঙ্গে মেলে, কারণ তাতে হিলমের নাম ধরেই প্রশংসা আছে। বর্ণনাটি সাধারণ, ৮৯:৫ নিয়ে নয়। আবদুল কায়স গোত্রের প্রতিনিধিদল নিয়ে ইবন আব্বাস (রাঃ)-এর বর্ণনাগুলোর মধ্যে এক বর্ণনাকারী যোগ করেন, রাসূলুল্লাহ ﷺ সেই গোত্রের আশাজ্জ (রাঃ)-কে বলেছিলেন: \"নিশ্চয়ই তোমার মধ্যে এমন দুটি স্বভাব আছে, যা আল্লাহ ভালোবাসেন: সহনশীলতা ও ধীরস্থিরতা\" (আমাদের অনুবাদ)। এটি দীর্ঘ এক হাদীসের একটি বাক্য, এখানে শুধু সেটুকুই দেওয়া হলো। প্রকাশিত ইংরেজি অনুবাদে হিলম শব্দের জায়গায় আছে 'insight', অর্থাৎ অন্তর্দৃষ্টি।"
          },
          {
            "en": "Two other narrations stand close by, and neither is tied to this verse either. In Sahih Muslim (432) the Prophet ﷺ asks that people of nuha, the very word Ibn 'Abbas (RA) used for hijr, be nearest him in the prayer; 37:1 gives the wording. In Sahih al-Bukhari (6114) he places real strength in mastering oneself when angry, and 23:96 quotes it. Both, as we read them, describe a sense that shows in the body: in where a person stands, and in what an angry hand does not do.",
            "bn": "কাছাকাছি আরও দুটি বর্ণনা আছে, সেগুলোও এ আয়াতের সঙ্গে বাঁধা নয়। সহীহ মুসলিমে (৪৩২) নবী ﷺ চান, নামাযে তাঁর সবচেয়ে কাছে থাকুক নুহার অধিকারীরা। হিজর বোঝাতে ইবন আব্বাস (রাঃ) ঠিক এই নুহা শব্দটিই ব্যবহার করেছেন। হাদীসটির ভাষা আছে ৩৭:১ আয়াতের আলোচনায়। সহীহ বুখারীতে (৬১১৪) তিনি আসল শক্তি দেখান রাগের সময় নিজেকে বশে রাখার মধ্যে, ২৩:৯৬ আয়াতের আলোচনায় তা উদ্ধৃত। আমাদের পাঠে দুটিতেই বুদ্ধি ধরা পড়ে শরীরে: কে কোথায় দাঁড়ায়, আর রাগের হাত কী করা থেকে থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Title to Grow Into",
          "bn": "যে পরিচয় অর্জন করতে হয়"
        },
        "p": [
          {
            "en": "The verse names a listener by what he has, and it calls nobody senseless. It would be a poor use of it to point at someone who is unconvinced and say that he has no hijr. That person's mind is not ours to measure, and the verse licenses nothing against any living person or community. Nor does it weigh a child, or anyone living with an intellectual disability, dementia or mental illness; nothing said here about reason makes any of them lesser. The question is put to me, and I can answer it only for myself.",
            "bn": "আয়াতটি শ্রোতাকে চেনায় তার যা আছে তা দিয়ে, কাউকে নির্বোধ বলে না। যে এখনো আশ্বস্ত হয়নি, তার দিকে আঙুল তুলে তার হিজর নেই বলা এ আয়াতের ভুল ব্যবহার। তার বুদ্ধি মাপার ভার আমাদের নয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও আয়াতটি দেয় না। কোনো শিশুকে, কিংবা বুদ্ধিপ্রতিবন্ধিতা, স্মৃতিভ্রংশ বা মানসিক অসুস্থতা নিয়ে বেঁচে থাকা কাউকে এ আয়াত মাপে না। বুদ্ধি নিয়ে এখানে বলা কোনো কথাই তাঁদের কাউকে ছোট করে না। প্রশ্নটা আমার কাছে, আর জবাব আমি কেবল নিজের হয়েই দিতে পারি।"
          },
          {
            "en": "If hijr is the power to hold back, it can be practised. Leave a harsh reply unsent until morning. Put down the thing that is not lawful while the hand still wants it. Let one dawn and one night this week be what the surah says they are, things great enough to be sworn by, and give each of them a prayer. As-Sa'di said that a part of these oaths is enough. Then one of them, taken seriously today, is a fair place to begin.",
            "bn": "হিজর যদি নিজেকে আটকে রাখার শক্তি হয়, তবে তার চর্চা করা যায়। কড়া জবাবটা সকাল পর্যন্ত না পাঠিয়ে রেখে দিন। যা হালাল নয়, হাত চাইলেও তা নামিয়ে রাখুন। এ সপ্তাহের একটি ভোর আর একটি রাতকে সেই মর্যাদা দিন, যা সূরা দিয়েছে: এত বড় জিনিস যে তার শপথ করা যায়। দুটির জন্যই একটু নামায রাখুন। সা'দী বলেছেন, এসব শপথের কিছুটাই যথেষ্ট। তাহলে আজ এর একটিকে মন দিয়ে নেওয়াই শুরু করার ভালো জায়গা।"
          }
        ]
      }
    ]
  },
  "89:6-7": {
    "sections": [
      {
        "h": {
          "en": "Seeing With the Heart's Eye",
          "bn": "অন্তরের চোখে দেখা"
        },
        "p": [
          {
            "en": "Alam tara kayfa fa'ala rabbuka bi-'Ad, Irama dhati al-'imad: have you not seen how your Lord dealt with 'Ad, Iram of the pillars? The two verses hold nine Arabic words, six and then three. They come straight after the oaths and the question of 89:5. Ibn Kathir explains the turn: having mentioned people of worship and obedience, Allah now mentions 'Ad, who were rebellious, insolent and tyrannical, outside His obedience, deniers of His messengers and rejecters of His books.",
            "bn": "আলাম তারা কাইফা ফা‘আলা রাব্বুকা বি‘আদ, ইরামা যাতিল ‘ইমাদ: তুমি কি দেখোনি, তোমার রব ‘আদের সঙ্গে কী করেছিলেন, স্তম্ভওয়ালা ইরামের সঙ্গে? দুই আয়াতে মোট নয়টি আরবি শব্দ, প্রথমটিতে ছয়টি, পরেরটিতে তিনটি। শপথগুলো আর ৮৯:৫ আয়াতের প্রশ্নের ঠিক পরেই এদের স্থান। এই মোড় ঘোরার কারণ ইবন কাসীর ব্যাখ্যা করেন। ইবাদত আর আনুগত্যের মানুষদের কথা বলার পর আল্লাহ এবার ‘আদের কথা আনেন। তারা ছিল বিদ্রোহী, উদ্ধত আর জালিম। তারা চলত তাঁর আনুগত্যের বাইরে, তাঁর রাসূলদের মিথ্যাবাদী বলত, তাঁর কিতাবগুলো অস্বীকার করত।"
          },
          {
            "en": "Who is asked to see, and with what? At-Tabari reads it as said to the Prophet ﷺ: have you not looked, Muhammad, with the eye of your heart? As-Sa'di says the same, with your heart and your insight. Al-Qurtubi calls it seeing of the heart, addressed to the Prophet ﷺ with a general intent, and notes that the story of 'Ad was well known to the first hearers, since 'Ad had lived in the lands of the Arabs. Al-Baghawi gives al-Farra': have you not been told? and az-Zajjaj: have you not known? The sense, he says, is wonder.",
            "bn": "কাকে দেখতে বলা হচ্ছে, আর কী দিয়ে? তাবারীর পাঠে কথাটা নবী ﷺ-কে বলা: হে মুহাম্মাদ, তুমি কি অন্তরের চোখে তাকিয়ে দেখোনি? সাদীও একই কথা বলেন, অন্তর আর অন্তর্দৃষ্টি দিয়ে দেখা। কুরতুবী একে অন্তরের দেখা বলেন। সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য সবাই। তিনি আরও বলেন, ‘আদের ঘটনা প্রথম শ্রোতাদের কাছে সুপরিচিত ছিল, কারণ ‘আদ আরবদের দেশেই বাস করত। বাগাভী ফাররার মত আনেন: তোমাকে কি জানানো হয়নি? আর যাজ্জাজের মত: তুমি কি জানো না? তাঁর মতে এখানে ভাবটা বিস্ময়ের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earlier of Two 'Ads",
          "bn": "দুই ‘আদের আগের দল"
        },
        "p": [
          {
            "en": "Ibn Kathir identifies them as the first 'Ad, descendants of 'Ad son of Iram son of 'Aws son of Sam son of Nuh, as Ibn Ishaq said. They are the people to whom Allah sent His messenger Hud (AS). They denied and opposed him, so Allah saved him and those who believed with him, and destroyed the rest with a furious wind. Ibn Kathir quotes 69:7 and 69:8 for it, and adds that Allah told their story in several places so that believers would take a lesson from their fall.",
            "bn": "ইবন কাসীর বলেন, এরা প্রথম ‘আদ। ইবন ইসহাকের বর্ণনায় এদের বংশ: ‘আদ, ইরামের পুত্র, ইরাম আওসের পুত্র, আওস সামের পুত্র, সাম নূহের পুত্র। এরাই সেই জাতি, যাদের কাছে আল্লাহ তাঁর রাসূল হূদ (আঃ)-কে পাঠিয়েছিলেন। তারা তাঁকে মিথ্যাবাদী বলল, তাঁর বিরোধিতা করল। আল্লাহ তাঁকে আর তাঁর সঙ্গে ঈমান আনা লোকদের বাঁচালেন, বাকিদের ধ্বংস করলেন প্রচণ্ড ঝড়ো বাতাসে। এর প্রমাণে ইবন কাসীর ৬৯:৭ আর ৬৯:৮ আয়াত উদ্ধৃত করেন। তিনি আরও বলেন, কুরআনে আল্লাহ একাধিক জায়গায় তাদের কাহিনি বলেছেন, যাতে মুমিনেরা তাদের পতন থেকে শিক্ষা নেয়।"
          },
          {
            "en": "Why add Iram at all? Ma'arif al-Qur'an says Iram marks out which of two 'Ads is meant: the earlier, called 'Ad al-Ula, the first 'Ad, in 53:50. Al-Qurtubi gives the same picture as one view: there were two 'Ads, the first of them Iram, named after their ancestor, and those after them called the later 'Ad. On this account, the name ties the people to a known line.",
            "bn": "ইরাম নামটা যোগ হলো কেন? মাআরিফুল কুরআন বলে, দুই ‘আদের মধ্যে কোনটির কথা হচ্ছে, ইরাম তা আলাদা করে দেয়। এরা আগের দল, ৫৩:৫০ আয়াতে যাদের বলা হয়েছে ‘আদ আল-উলা, প্রথম ‘আদ। কুরতুবীও একটি মত হিসেবে একই ছবি দেন। ‘আদ ছিল দুটি, প্রথমটি ইরাম, তাদের পূর্বপুরুষের নামে ডাকা। পরে যারা এল, তাদের বলা হলো পরবর্তী ‘আদ। এ ব্যাখ্যায় ইরাম নামটি জাতিটিকে এক চেনা বংশধারার সঙ্গে বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ancestor, Tribe, or Town",
          "bn": "পূর্বপুরুষ, গোত্র, নাকি শহর"
        },
        "p": [
          {
            "en": "What was Iram? Some made it a person. Ibn Ishaq, in Ibn Kathir and at-Tabari, gives the line 'Ad son of Iram, which makes Iram 'Ad's father. Al-Qurtubi reports the same from Ibn Abbas through 'Ata', and also reports from Ibn Ishaq that Iram was Sam son of Nuh. Al-Baghawi has Ibn Ishaq calling Iram 'Ad's grandfather. Al-Kalbi, in al-Baghawi, makes Iram the man in whom the lines of 'Ad and Thamud meet: people used to say 'Ad Iram and Thamud Iram. The order differs by source.",
            "bn": "ইরাম কী ছিল? কেউ একে মানুষের নাম ধরেছেন। ইবন কাসীর ও তাবারীতে ইবন ইসহাকের দেওয়া বংশধারা: ‘আদ ইবন ইরাম, অর্থাৎ ইরাম ‘আদের পিতা। কুরতুবী আতার সূত্রে ইবন আব্বাস থেকেও একই কথা আনেন, আবার ইবন ইসহাক থেকে এ-ও আনেন যে ইরাম হলেন নূহের পুত্র সাম। বাগাভীর বর্ণনায় ইবন ইসহাক ইরামকে ‘আদের দাদা বলেছেন। বাগাভীতে কালবীর মত, ইরামের কাছে এসে ‘আদ আর সামূদের বংশধারা মিলেছে। লোকে বলত, ‘আদ ইরাম, সামূদ ইরাম। বংশতালিকার ক্রম একেক সূত্রে একেক রকম।"
          },
          {
            "en": "Others made it a people. Qatadah, in at-Tabari: we used to be told that Iram was a tribe of 'Ad, the royal house of 'Ad. Ibn Kathir quotes Qatadah and as-Suddi for the royal house and calls it a good, strong view. At-Tabari judges a tribe of 'Ad the likeliest meaning, as Qatadah said, and Allah knows best. Al-Muyassar reads the tribe of Iram, and as-Sa'di the well-known tribe in Yemen. Mujahid called Iram a nation, and in another report, the ancient one; al-Qurtubi adds a third report from him, the strong.",
            "bn": "অন্যরা একে একটি জাতি ধরেছেন। তাবারীতে কাতাদার কথা: আমাদের বলা হতো, ইরাম ‘আদের একটি গোত্র, ‘আদের রাজবংশ। ইবন কাসীর রাজবংশের কথাটা কাতাদা ও সুদ্দী থেকে এনে একে ভালো ও মজবুত মত বলেন। তাবারীর বিচারে সবচেয়ে সম্ভাব্য অর্থ ‘আদের একটি গোত্র, যেমন কাতাদা বলেছেন, আর আল্লাহই ভালো জানেন। মুয়াসসার পড়ে ইরাম গোত্র, সাদী বলেন ইয়েমেনের সুপরিচিত গোত্র। মুজাহিদ ইরামকে বলেছেন একটি উম্মত, আরেক বর্ণনায় প্রাচীন জাতি। কুরতুবী তাঁর থেকে তৃতীয় একটি বর্ণনা আনেন: শক্তিশালী।"
          },
          {
            "en": "A third group made Iram a city. Al-Maqburi, in at-Tabari, said Damascus, as did Sa'id ibn al-Musayyib and 'Ikrimah in al-Baghawi; al-Qurtubi adds Khalid ar-Rab'i and a report through Ibn Wahb and Ashhab from Malik. Ibn al-'Arabi, quoted by al-Qurtubi, chose Damascus. Muhammad ibn Ka'b al-Qurazi said Alexandria, in all three. A last view reads Iram as a word, not a name: Ibn Abbas and ad-Dahhak, in reports at-Tabari carries, take it as the destroyed, as one says arama banu fulan, such a clan perished.",
            "bn": "তৃতীয় একদল ইরামকে শহর বলেছেন। তাবারীতে মাকবুরীর মত, দামেস্ক। বাগাভীতে সাঈদ ইবনুল মুসাইয়িব ও ইকরিমারও একই মত। কুরতুবী এর সঙ্গে যোগ করেন খালিদ আর-রাব‘ঈ আর ইবন ওয়াহব ও আশহাবের সূত্রে মালিক থেকে একটি বর্ণনা। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবীও দামেস্ককেই বেছে নেন। মুহাম্মাদ ইবন কা‘ব কুরাযী বলেছেন আলেকজান্দ্রিয়া, তিনটি তাফসীরেই তা আছে। শেষ একটি মতে ইরাম কোনো নাম নয়, একটি শব্দ। তাবারীর আনা বর্ণনায় ইবন আব্বাস ও দাহহাক এর অর্থ করেন ধ্বংসপ্রাপ্ত। যেমন বলা হয়, আরামা বানু ফুলান, অমুক গোত্র ধ্বংস হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Left Without Tanwin",
          "bn": "তানবীন ছাড়া একটি নাম"
        },
        "p": [
          {
            "en": "Grammar carries part of the argument. Al-Qurtubi gives the reading of the generality as bi-'Adin, with tanwin on 'Ad, followed by Irama, left undeclined. On that reading Iram is the tribe's name and 'Ad their father's, and Iram stands as badal or 'atf bayan for 'Ad. Al-Hasan and Abu al-'Aliyah read bi-'Adi Irama, in construct; then Iram is their mother's name or their town's, meaning 'Ad, the people of Iram. Ibn Kathir calls Iram 'atf bayan, a further identification, and Ma'arif al-Qur'an allows either 'atf bayan or badal.",
            "bn": "যুক্তির একটা অংশ বহন করে ব্যাকরণ। কুরতুবী বলেন, অধিকাংশের পাঠ বি‘আদিন, ‘আদ শব্দে তানবীনসহ, তারপর ইরামা, যা পূর্ণ বিভক্তি নেয় না। এ পাঠে ইরাম গোত্রের নাম, ‘আদ তাদের পিতার নাম, আর ইরাম ‘আদের বদল কিংবা আতফে বায়ান। হাসান ও আবুল আলিয়া পড়েছেন বি‘আদি ইরামা, সম্বন্ধপদ করে। তখন ইরাম তাদের মায়ের নাম, কিংবা তাদের শহরের নাম। অর্থ দাঁড়ায়, ইরামবাসী ‘আদ। ইবন কাসীর ইরামকে বলেন আতফে বায়ান, পরিচয়টা আরও স্পষ্ট করার জন্য। মাআরিফুল কুরআন আতফে বায়ান বা বদল, দুটিই সম্ভব বলে।"
          },
          {
            "en": "At-Tabari uses the missing tanwin to decide. Had Iram meant the ancient, as reported from Mujahid, it would carry tanwin, so he calls that view meaningless. Had Iram been a town or 'Ad's ancestor, he says, the reading would put 'Ad in construct with it, as Arabs say 'Amr of Zubayd or A'sha of Hamdan. The readers, in his account, agreed on neither construct nor tanwin, and that points to a tribe. Al-Qurtubi, though, records al-Hasan and Abu al-'Aliyah reading the construct. Two accounts of the readings stand here side by side.",
            "bn": "তাবারী তানবীন না থাকাকেই মীমাংসার ভিত্তি করেন। মুজাহিদ থেকে বর্ণিত অর্থ, প্রাচীন, যদি উদ্দেশ্য হতো, তবে শব্দটিতে তানবীন থাকত। তাই এ মতকে তিনি অর্থহীন বলেন। তাঁর মতে ইরাম যদি শহর বা ‘আদের পূর্বপুরুষ হতো, তবে পাঠে ‘আদকে তার সঙ্গে সম্বন্ধপদ করা হতো, যেমন আরবরা বলে যুবাইদের আমর বা হামদানের আ‘শা। তাঁর বর্ণনায় কারীগণ সম্বন্ধপদ না করা আর তানবীন না দেওয়ায় একমত, আর এটাই গোত্রের দিকে ইঙ্গিত করে। অথচ কুরতুবী হাসান ও আবুল আলিয়ার সম্বন্ধপদের পাঠ উল্লেখ করেছেন। পাঠ নিয়ে দুজনের দুই বিবরণ এখানে পাশাপাশি রইল।"
          },
          {
            "en": "Al-Qurtubi lists further readings: Arama with two fathas, again from al-Hasan; Irm with a still ra; Iram in construct with dhat al-'imad; and Aram with a fatha on the hamza, from Mujahid, ad-Dahhak and Qatadah, Mujahid likening them to the aram, the landmarks. Ibn Kathir, for his part, says the city view does not hold together if Iram is badal or 'atf bayan, since the point is the destruction of the tribe called 'Ad, not news of a city or region.",
            "bn": "কুরতুবী আরও কয়েকটি পাঠের তালিকা দেন। হাসান থেকেই আরামা, দুই যবরসহ। রা-তে সাকিন দিয়ে ইরম। যাতিল ‘ইমাদের সঙ্গে ইরামের সম্বন্ধপদ। আর হামযায় যবর দিয়ে আরাম, মুজাহিদ, দাহহাক ও কাতাদা থেকে। মুজাহিদ এ পাঠে তাদের তুলনা করেছেন আরাম, অর্থাৎ পথচিহ্নের সঙ্গে। ইবন কাসীর অন্যদিকে বলেন, ইরাম যদি বদল বা আতফে বায়ান হয়, তবে শহরের মত খাপ খায় না। কারণ বক্তব্য হলো ‘আদ নামের গোত্রের ধ্বংস, কোনো শহর বা অঞ্চলের খবর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Poles, Stature, or Columns",
          "bn": "খুঁটি, দেহ, নাকি স্তম্ভ"
        },
        "p": [
          {
            "en": "Dhat al-'imad, of the pillars, drew as many readings. Mujahid, in at-Tabari: people of poles who did not stay put. Qatadah: we were told they were people of poles, not settling, always moving. Ibn Kathir says they lived in tents of hair raised on strong poles. Al-Qurtubi gives Qatadah at more length: people of tents and poles who moved their dwellings in search of the rains and the grazing, then returned to their homes.",
            "bn": "যাতিল ‘ইমাদ, স্তম্ভওয়ালা, এ শব্দেও ব্যাখ্যা অনেক। তাবারীতে মুজাহিদ বলেন, তারা ছিল খুঁটির মানুষ, এক জায়গায় থিতু হতো না। কাতাদা বলেন, আমাদের জানানো হয়েছে, তারা খুঁটির মানুষ ছিল, স্থায়ী বসতি গড়ত না, ঘুরে বেড়াত। ইবন কাসীর বলেন, তারা থাকত পশমের তাঁবুতে, যা মজবুত খুঁটির উপর দাঁড় করানো হতো। কুরতুবী কাতাদার কথা আরও বিস্তারে দেন। তারা তাঁবু আর খুঁটির মানুষ, বৃষ্টি আর চারণভূমির খোঁজে ঘরবাড়ি নিয়ে সরে যেত, পরে আবার নিজেদের বসতিতে ফিরত।"
          },
          {
            "en": "Others read height. Ibn Abbas, in at-Tabari: their tallness was like pillars. Mujahid, in another report there, says they had bodies up in the sky. Abu 'Ubaydah, in al-Qurtubi, notes that Arabs call a tall man mu'ammad. Ma'arif al-Qur'an takes this reading: they were very tall in stature. Others read buildings. Ibn Zayd, in at-Tabari, says 'Ad, the people of Hud (AS), built it while they were in al-Ahqaf, which he places in Hadramawt. Al-Muyassar speaks of buildings raised on columns. Ad-Dahhak read strength and hardness, and as-Sa'di intense strength, insolence and tyranny.",
            "bn": "অন্যরা অর্থ করেছেন উচ্চতা। তাবারীতে ইবন আব্বাস বলেন, তাদের দৈর্ঘ্য ছিল স্তম্ভের মতো। সেখানেই আরেক বর্ণনায় মুজাহিদ বলেন, তাদের দেহ উঠে গিয়েছিল আকাশের দিকে। কুরতুবীতে আবু উবায়দা জানান, আরবরা লম্বা মানুষকে বলে মু‘আম্মাদ। মাআরিফুল কুরআন এ অর্থই নেয়: তারা ছিল খুব দীর্ঘদেহী। কেউ আবার অর্থ করেছেন দালান। তাবারীতে ইবন যায়দ বলেন, হূদ (আঃ)-এর জাতি ‘আদ তা নির্মাণ করেছিল আহকাফে থাকার সময়। আহকাফকে তিনি হাদরামাওতে বলে উল্লেখ করেন। মুয়াসসার বলে স্তম্ভের উপর দাঁড় করানো উঁচু দালানের কথা। দাহহাক অর্থ করেছেন শক্তি ও কাঠিন্য, আর সাদী প্রচণ্ড শক্তি, ঔদ্ধত্য আর স্বেচ্ছাচার।"
          },
          {
            "en": "At-Tabari chooses the tent-poles. In Arabic speech, he says, 'imad is known as the wood of tents and the posts that bear a building, and no building of theirs on columns is known by a sound report. Ibn Kathir notes that Ibn Jarir chose the first and rejected the height reading, and says he was right. Ma'arif and al-Muyassar read otherwise. Ibn Kathir closes on a point that holds either way: buildings, nomads' tent-poles, weapons or height, 'Ad were a tribe and a nation.",
            "bn": "তাবারী বেছে নেন তাঁবুর খুঁটির অর্থ। তাঁর কথা, আরবদের ভাষায় ‘ইমাদ বলতে বোঝায় তাঁবুর কাঠ আর দালান যে খুঁটির উপর দাঁড়ায়। তাদের কোনো স্তম্ভওয়ালা দালানের কথা কোনো সহীহ খবরে জানা যায় না। ইবন কাসীর জানান, ইবন জারীর প্রথম অর্থটি নিয়েছেন, উচ্চতার অর্থ নাকচ করেছেন, আর তিনি ঠিকই করেছেন। মাআরিফ ও মুয়াসসার অবশ্য ভিন্ন অর্থ নেয়। ইবন কাসীর শেষ করেন এমন এক কথায়, যা সব অর্থেই খাটে। স্তম্ভ মানে দালান হোক, যাযাবরের তাঁবুর খুঁটি হোক, অস্ত্র হোক বা উচ্চতা, ‘আদ ছিল একটি গোত্র, একটি উম্মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Tall Tales, Weighed and Set Aside",
          "bn": "অতিরঞ্জিত কাহিনি: যাচাই করে বাদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi carries reports of their height that climb fast: hundreds of cubits under Ibn Abbas's name through 'Ata', seventy in another report from him, and twelve from Qatadah, which al-Qurtubi introduces with the word claimed. The text gives no chain for any of them. Ibn al-'Arabi, quoted by al-Qurtubi, calls the seventy-cubit report false, because it is in the Sahih that Allah created Adam sixty cubits tall and that creation has kept decreasing since. The report is in Sahih al-Bukhari (3326), a general narration not attached to this verse. It reads as follows.",
            "bn": "কুরতুবী তাদের উচ্চতা নিয়ে এমন সব বর্ণনা আনেন, যা দ্রুত বাড়তে থাকে। আতার সূত্রে ইবন আব্বাসের নামে কয়েকশো হাত, তাঁর থেকে আরেক বর্ণনায় সত্তর হাত, আর কাতাদা থেকে ১২ হাত, যা কুরতুবী শুরু করেন ‘দাবি করেছেন’ শব্দে। এগুলোর কোনোটির সনদ লেখায় নেই। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী সত্তর হাতের বর্ণনাকে বাতিল বলেন। কারণ সহীহতে আছে, আল্লাহ আদমকে ষাট হাত লম্বা করে সৃষ্টি করেছেন, আর তারপর থেকে সৃষ্টি ছোট হয়েই চলেছে। বর্ণনাটি সহীহ বুখারীতে আছে (৩৩২৬)। এটি একটি সাধারণ হাদিস, এ আয়াতের সঙ্গে যুক্ত নয়। এর পাঠ নিচে।"
          },
          {
            "en": "Narrated Abu Huraira: The Prophet (ﷺ) said, \"Allah created Adam, making him 60 cubits tall. When He created him, He said to him, \"Go and greet that group of angels, and listen to their reply, for it will be your greeting (salutation) and the greeting (salutations of your offspring.\" So, Adam said (to the angels), As-Salamu Alaikum (i.e. Peace be upon you). The angels said, \"As-salamu Alaika wa Rahmatu-l-lahi\" (i.e. Peace and Allah's Mercy be upon you). Thus the angels added to Adam's salutation the expression, 'Wa Rahmatu-l-lahi,' Any person who will enter Paradise will resemble Adam (in appearance and figure). People have been decreasing in stature since Adam's creation.",
            "bn": "আবু হুরায়রা (রাঃ) থেকে বর্ণিত: নবী ﷺ বলেছেন, “আল্লাহ আদমকে সৃষ্টি করলেন, তাঁর উচ্চতা ছিল ৬০ হাত। সৃষ্টি করে তাঁকে বললেন, যাও, ফেরেশতাদের ওই দলটিকে সালাম দাও, আর শোনো তারা কী জবাব দেয়। সেটাই হবে তোমার অভিবাদন, আর তোমার বংশধরদের অভিবাদন। আদম (ফেরেশতাদের) বললেন, আসসালামু আলাইকুম (অর্থাৎ আপনাদের উপর শান্তি)। ফেরেশতারা বললেন, আসসালামু আলাইকা ওয়া রাহমাতুল্লাহ (অর্থাৎ আপনার উপর শান্তি ও আল্লাহর রহমত)। এভাবে ফেরেশতারা আদমের সালামে ‘ওয়া রাহমাতুল্লাহ’ কথাটি যোগ করলেন। যে-ই জান্নাতে প্রবেশ করবে, সে আকৃতি ও গড়নে আদমের মতো হবে। আদমের সৃষ্টির পর থেকে মানুষের উচ্চতা কমেই চলেছে।”"
          },
          {
            "en": "Ma'arif al-Qur'an says the Qur'an left out their measurement as unnecessary, that Israelite traditions tell incredible things about their stature, and that the figure reported from Ibn Abbas and Muqatil also seems drawn from them. Ma'arif reports that some made Iram a paradise built by Shaddad son of 'Ad, and al-Qurtubi carries such accounts with no chain. Ibn Kathir warns against them explicitly, so that nobody is taken in: a city of gold and silver is a fable of the Israelites, and the tale of a Bedouin who came upon it has no sound chain.",
            "bn": "মাআরিফুল কুরআন বলে, তাদের মাপজোখ কুরআন বাদ রেখেছে, কারণ তার প্রয়োজন ছিল না। ইসরাঈলী বর্ণনাগুলো তাদের দৈহিক গড়ন নিয়ে অবিশ্বাস্য সব কথা বলে। ইবন আব্বাস ও মুকাতিল থেকে বর্ণিত মাপটিও সেখান থেকেই নেওয়া বলে মনে হয়। মাআরিফ জানায়, কেউ কেউ ইরামকে বলেছেন ‘আদের পুত্র শাদ্দাদের গড়া এক বেহেশত। কুরতুবী এমন বিবরণ আনেন কোনো সনদ ছাড়াই। কেউ যেন ধোঁকা না খায়, তাই ইবন কাসীর স্পষ্ট করে এসব থেকে সাবধান করেন। সোনা-রুপার শহরের বর্ণনা ইসরাঈলীদের কল্পকাহিনি, আর এক বেদুঈনের সেই শহরে গিয়ে পড়ার গল্পের সনদ সহীহ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour Turned Into Boast",
          "bn": "নিয়ামত যখন অহংকার"
        },
        "p": [
          {
            "en": "Ibn Kathir says they were the strongest people of their time in build and the mightiest in force. That, he says, is why Hud (AS) reminded them of the favour and directed them to spend it in obedience to the Lord who created them, and he cites 7:69: remember when He made you successors after the people of Nuh and increased you in stature. He sets beside it 41:15: as for 'Ad, they were arrogant in the land without right and said, who is mightier than us in strength?",
            "bn": "ইবন কাসীর বলেন, নিজেদের যুগে গড়নে তারা ছিল সবচেয়ে মজবুত, শক্তিতে সবচেয়ে প্রবল। এ কারণেই হূদ (আঃ) তাদের এই নিয়ামতের কথা মনে করিয়ে দেন, আর বলেন, যে রব তাদের সৃষ্টি করেছেন, তাঁর আনুগত্যে এ শক্তি খরচ করতে। প্রমাণে তিনি ৭:৬৯ আয়াত আনেন: স্মরণ করো, তিনি তোমাদের নূহের জাতির পর উত্তরসূরি বানিয়েছেন, আর দৈহিক গড়নে তোমাদের বাড়িয়ে দিয়েছেন। তার পাশে রাখেন ৪১:১৫ আয়াত: ‘আদ পৃথিবীতে অন্যায়ভাবে অহংকার করেছিল, বলেছিল, শক্তিতে আমাদের চেয়ে প্রবল কে?"
          },
          {
            "en": "Al-Qurtubi cites the same line of 41:15 for ad-Dahhak's reading of the pillars as strength. Al-Baghawi names the purpose: the verse makes the people of Makkah fear, for it tells how He destroyed those who lived longer and were stronger than they. The module's article on 7:69 reads the favour as an argument Hud (AS) made; these two verses show where the refusal ended. The gift was real, and so was the reminder. What turned it into ruin was the boast that nothing could match them.",
            "bn": "স্তম্ভকে শক্তি অর্থে নেওয়ার পক্ষে দাহহাকের দলিল হিসেবে কুরতুবী ৪১:১৫ আয়াতের এই অংশটিই আনেন। বাগাভী উদ্দেশ্যটা খুলে বলেন। আয়াতটি মক্কাবাসীকে ভয় দেখায়, কারণ এতে আছে, যারা তাদের চেয়ে বেশি দিন বাঁচত আর বেশি শক্তিশালী ছিল, তাদের তিনি কীভাবে ধ্বংস করেছিলেন। এই মডিউলে ৭:৬৯ আয়াতের প্রবন্ধ নিয়ামতকে দেখে হূদ (আঃ)-এর যুক্তি হিসেবে। এ দুই আয়াত দেখায়, প্রত্যাখ্যানের শেষ কোথায় গিয়ে ঠেকল। দানটা সত্যি ছিল, মনে করিয়ে দেওয়াও সত্যি। সর্বনাশ ডেকে আনল এই অহংকার যে, তাদের সমকক্ষ কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Heirs Named Today",
          "bn": "আজকের কাউকে উত্তরসূরি বলা চলে না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verses speak only of what they name: a people of the past named 'Ad, called by the name Iram, and what their Lord did with them. They license nothing against any living person or community. They give nobody standing to name a tribe, a nation or a town of today as Iram or as the heirs of 'Ad or to treat any place as cursed. Where Iram stood is among the questions the commentators answered differently, and this article leaves it with them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত দুটি শুধু সেটুকুই বলে, যা কুরআনে আছে: অতীতের এক জাতি, যার নাম ‘আদ, যাদের ইরাম নামে ডাকা হয়েছে, আর তাদের রব তাদের সঙ্গে কী করেছিলেন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো গোত্র, জাতি বা শহরকে ইরাম কিংবা ‘আদের উত্তরসূরি বলে দাগানোর অধিকার কাউকে দেয় না। কোনো জায়গাকে অভিশপ্ত ভাবারও না। ইরাম কোথায় ছিল, তার উত্তর তাফসীরকারেরা ভিন্ন ভিন্ন দিয়েছেন। এ প্রবন্ধ প্রশ্নটা তাঁদের কাছেই রেখে দেয়।"
          },
          {
            "en": "What the verses leave the reader is the question itself: have you not seen? A reader who has the health, the skill or the walls that his own age admires can ask it of himself. Do I treat what I have been given as proof that nothing can reach me? Have I been reminded of a favour and answered with a boast? Those who ask that honestly have seen what the verses asked them to see.",
            "bn": "আয়াত দুটি পাঠকের হাতে রেখে যায় প্রশ্নটাই: তুমি কি দেখোনি? যাঁর আছে স্বাস্থ্য, দক্ষতা কিংবা এমন দেয়াল, যা নিজের যুগের লোকেরা তারিফ করে, তিনি প্রশ্নটা নিজেকেই করতে পারেন। আমাকে যা দেওয়া হয়েছে, তা দেখে কি আমি ভাবি, কিছুই আমাকে ছুঁতে পারবে না? নিয়ামতের কথা মনে করিয়ে দেওয়া হলে আমি কি অহংকার দিয়ে জবাব দিয়েছি? যিনি সৎভাবে এ প্রশ্ন করেন, আয়াত দুটি যা দেখতে বলেছে, তিনি তা দেখেছেন।"
          }
        ]
      }
    ]
  },
  "89:8": {
    "sections": [
      {
        "h": {
          "en": "Six Words of Description",
          "bn": "ছয় শব্দের এক বর্ণনা"
        },
        "p": [
          {
            "en": "Allati lam yukhlaq mithluha fil-bilad: the like of which was never created in the lands. The verse is six Arabic words and no sentence of its own. It hangs on the question opened at 89:6, have you not seen how your Lord dealt with 'Ad, and it follows the name Iram in 89:7. Al-Muyassar joins these verses into a single question: how did your Lord deal with the people of 'Ad, whose like was not created in the lands for greatness of body and strength in force?",
            "bn": "আল্লাতী লাম ইউখলাক মিসলুহা ফিল বিলাদ: যার মতো আর কিছু দেশে দেশে সৃষ্টি করা হয়নি। আয়াতটি ছয়টি আরবি শব্দের, আর একা দাঁড়ানো কোনো বাক্য নয়। ৮৯:৬ আয়াতে যে প্রশ্ন শুরু হয়েছে, তুমি কি দেখোনি তোমার রব ‘আদের সঙ্গে কী করেছিলেন, এ কথা তারই অংশ। এর ঠিক আগে ৮৯:৭ আয়াতে এসেছে ইরাম নামটি। মুয়াসসার আয়াতগুলো জুড়ে একটি প্রশ্ন বানায়: ‘আদ জাতির সঙ্গে তোমার রব কী করেছিলেন, দেহের বিশালতা আর শক্তির দাপটে যাদের মতো কাউকে দেশে দেশে সৃষ্টি করা হয়নি?"
          },
          {
            "en": "Who Iram was, and what its pillars were, is told in the article on 89:6 and 89:7, and Thamud and Pharaoh come next in the article on 89:9. This article stays with the line between them. Its whole difficulty sits in one small ending, the -ha of mithluha, its like. Something was without equal in the lands. The commentators had to decide what that something was, and their answers lead to very different pictures: a people, a set of pillars, or a city.",
            "bn": "ইরাম কারা, আর তাদের স্তম্ভই বা কী, সে আলোচনা আছে ৮৯:৬ ও ৮৯:৭ আয়াতের প্রবন্ধে। সামূদ আর ফেরাউনের কথা আছে পরের প্রবন্ধে, ৮৯:৯ আয়াতে। এ প্রবন্ধ থাকছে মাঝের লাইনটি নিয়ে। পুরো জটিলতা জমে আছে ছোট্ট এক সর্বনামে: মিসলুহা শব্দের শেষের ‘হা’, অর্থাৎ ‘তার’ মতো। দেশে দেশে কিছু একটার জুড়ি ছিল না। সেটা কী, মুফাসসিরদের তা ঠিক করতে হয়েছে। তাঁদের উত্তরে ছবিও পাল্টে যায়: কোথাও এক জাতি, কোথাও সারি সারি স্তম্ভ, কোথাও এক শহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Like? Three Answers",
          "bn": "কার মতো? তিনটি উত্তর"
        },
        "p": [
          {
            "en": "The first answer is the people. At-Tabari says it means the like of 'Ad, and the pronoun goes back to 'Ad; it may also go back to Iram, he adds, since he has already shown that Iram is a tribe. Al-Qurtubi returns it to the tribe, and gives the sense from al-Hasan and others. He calls this the more apparent view and says most hold it. Ibn Kathir names Qatadah and Ibn Jarir for it. As-Sa'di writes simply, the like of 'Ad, and al-Baghawi, the like of that tribe.",
            "bn": "প্রথম উত্তর: জাতিটি। তাবারী বলেন, অর্থ হলো ‘আদের মতো, সর্বনামটি ফিরেছে ‘আদের দিকে। ইরামের দিকেও ফিরতে পারে, কারণ ইরাম যে একটি গোত্র, তা তিনি আগেই দেখিয়েছেন। কুরতুবী সর্বনামটিকে ফেরান গোত্রের দিকে, আর হাসান ও অন্যদের থেকে এর অর্থ আনেন। তাঁর মতে এটিই বেশি স্পষ্ট, অধিকাংশের মতও এটিই। এ মতের পক্ষে ইবন কাসীর নাম নেন কাতাদা ও ইবন জারীরের। সা'দী সংক্ষেপে লেখেন, ‘আদের মতো। বাগাভী লেখেন, সেই গোত্রের মতো।"
          },
          {
            "en": "The second answer is the pillars. Ibn Zayd, whom Ibn Kathir and at-Tabari both name for it, took the pronoun back to the 'imad of the verse before. Ibn Kathir gives the reason, their height, and his words: they built pillars in al-Ahqaf, the like of which was not created in the lands. Al-Qurtubi carries the same idea without a name, under it is said: nothing was created like the buildings of 'Ad that were known for their pillars.",
            "bn": "দ্বিতীয় উত্তর: স্তম্ভ। এ মতে ইবন কাসীর ও তাবারী দুজনেই নাম নেন ইবন যায়দের। তিনি সর্বনামটিকে ফেরান আগের আয়াতের ‘ইমাদ শব্দের দিকে। ইবন কাসীরের ভাষায় কারণটা হলো স্তম্ভগুলোর উচ্চতা। ইবন যায়দ বলেন, তারা আহকাফে এমন স্তম্ভ বানিয়েছিল, যার মতো কিছু দেশে দেশে সৃষ্টি করা হয়নি। একই ভাবনা কুরতুবী আনেন কারও নাম ছাড়া, ‘বলা হয়’ বলে: ‘আদের যে দালানগুলো স্তম্ভের জন্য পরিচিত ছিল, তার মতো কিছু সৃষ্টি করা হয়নি।"
          },
          {
            "en": "The third is a city. Al-Qurtubi reports it with it is said, and explains what its holders must supply: how your Lord dealt with the city of 'Ad, Iram, or with 'Ad, the owner of Iram. He adds that Ibn al-'Arabi chose Damascus because, in his view, no city in the lands is like it. He praised its waters and good things, and allowed that Alexandria has wonders, its lighthouse above all; yet Alexandria has equals, he said, and Damascus has none.",
            "bn": "তৃতীয় উত্তর: একটি শহর। কুরতুবী এটিও আনেন ‘বলা হয়’ বলে। যাঁরা এ মত নেন, তাঁদের বাক্যে কিছু কথা উহ্য ধরতে হয়, সেটাও তিনি দেখান: তোমার রব কী করেছিলেন ‘আদের শহর ইরামের সঙ্গে, কিংবা ইরামের মালিক ‘আদের সঙ্গে। তিনি জানান, ইবনুল আরাবী বেছে নিয়েছেন দামেশক, কারণ তাঁর চোখে দেশে দেশে এর মতো শহর আর নেই। তিনি সেখানকার পানি আর প্রাচুর্যের তারিফ করেন। আলেকজান্দ্রিয়ায় যে বিস্ময় আছে, বিশেষ করে তার বাতিঘর, তাও মানেন। তবে তাঁর কথা, আলেকজান্দ্রিয়ার জুড়ি আছে, দামেশকের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument From Gender",
          "bn": "স্ত্রীবাচক শব্দের দলিল"
        },
        "p": [
          {
            "en": "At-Tabari does not leave these side by side. Of the pillars he says this is a view with no basis, and his proof is grammar. 'Imad is singular and masculine, while allati belongs to the feminine, and a masculine noun is not described with allati. Had the words described the pillars, he says, the verse would have read alladhi lam yukhlaq mithluhu, with the masculine form in both places. The feminine fits a tribe, and that is where he places it.",
            "bn": "তাবারী মতগুলোকে পাশাপাশি রেখে দেন না। স্তম্ভের মতটি নিয়ে তিনি বলেন, এ কথার কোনো ভিত্তি নেই। তাঁর দলিল ব্যাকরণ। ‘ইমাদ একবচন ও পুরুষবাচক, অথচ আল্লাতী আসে স্ত্রীবাচক শব্দের জন্য। পুরুষবাচক শব্দের বর্ণনা আল্লাতী দিয়ে হয় না। কথাটা স্তম্ভের বর্ণনা হলে, তিনি বলেন, আয়াতে থাকত আল্লাযী লাম ইউখলাক মিসলুহু, দুই জায়গাতেই পুরুষবাচক রূপ। স্ত্রীবাচক রূপটি গোত্রের সঙ্গে মেলে, আর তিনি একে সেখানেই বসান।"
          },
          {
            "en": "Al-Qurtubi, when he reports the pillars reading, adds a short remark that touches this very point: on this view, he says, 'imad is the plural of 'amad. He does not mention at-Tabari's objection, and he does not say his remark answers it. Still, a reader can see the word counted differently: a singular masculine noun for at-Tabari, a plural in the view al-Qurtubi is reporting. Al-Qurtubi himself stays with the tribe.",
            "bn": "স্তম্ভের মতটি বর্ণনা করতে গিয়ে কুরতুবী ছোট একটি মন্তব্য জোড়েন, যা ঠিক এ জায়গাটিই ছুঁয়ে যায়। তাঁর কথা, এ মত অনুযায়ী ‘ইমাদ হলো ‘আমাদ শব্দের বহুবচন। তাবারীর আপত্তির কথা তিনি তোলেন না, নিজের মন্তব্যকে তার জবাবও বলেন না। তবু পাঠক দেখতে পান, শব্দটিকে গোনা হচ্ছে দুভাবে। তাবারীর কাছে এটি একবচন পুরুষবাচক শব্দ। কুরতুবী যে মতটি বর্ণনা করছেন, সেখানে এটি বহুবচন। কুরতুবী নিজে অবশ্য গোত্রের মতেই থাকেন।"
          },
          {
            "en": "Against Damascus and Alexandria at-Tabari turns from grammar to the ground itself. Allah has described the country of 'Ad in His Book, he says, and he quotes 46:21, where their brother warned his people in al-Ahqaf. Ahqaf is the plural of hiqf, sand that bends and curves. Neither Alexandria nor Damascus is a land of sands, he writes; that is rather ash-Shihr, in the country of Hadramawt, and what lies near it. The article on 46:21 says more about those dunes.",
            "bn": "দামেশক ও আলেকজান্দ্রিয়ার বিপক্ষে তাবারী ব্যাকরণ ছেড়ে মাটির দিকে তাকান। তিনি বলেন, ‘আদের দেশ কেমন ছিল, আল্লাহ নিজেই তাঁর কিতাবে তা জানিয়েছেন। তারপর আনেন ৪৬:২১ আয়াত, যেখানে তাদের ভাই আহকাফে নিজ জাতিকে সতর্ক করেছিলেন। আহকাফ হলো হিকফ শব্দের বহুবচন, মানে বাঁকানো, মোড় নেওয়া বালু। আলেকজান্দ্রিয়া বা দামেশক কোনোটাই বালুর দেশ নয়। বালুর দেশ হলো হাদরামাওত এলাকার শিহর আর তার আশপাশ। সেই বালিয়াড়ির কথা আরও আছে ৪৬:২১ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Created, Not Constructed",
          "bn": "গড়া নয়, সৃষ্টি করা"
        },
        "p": [
          {
            "en": "Ibn Kathir reaches the same side by another road. He calls the view that returns the pronoun to the tribe the correct one, and the view of Ibn Zayd and those who went his way weak. His reason is the verb. Had pillars been meant, he says, the verse would have said allati lam yu'mal mithluha, the like of which was not made. What it says is lam yukhlaq, was not created. At-Tabari looked at the gender of the words, and Ibn Kathir at the choice between two verbs.",
            "bn": "ইবন কাসীর একই মতে পৌঁছান অন্য পথে। সর্বনাম গোত্রের দিকে ফেরে, এ মতকেই তিনি সঠিক বলেন। ইবন যায়দ ও তাঁর পথের লোকদের মতকে বলেন দুর্বল। তাঁর যুক্তি ক্রিয়াপদে। স্তম্ভ বোঝানো হলে, তিনি বলেন, আয়াতে থাকত আল্লাতী লাম ইউ‘মাল মিসলুহা, যার মতো কিছু বানানো হয়নি। অথচ আছে লাম ইউখলাক, সৃষ্টি করা হয়নি। তাবারী দেখেছেন শব্দ পুরুষবাচক নাকি স্ত্রীবাচক, আর ইবন কাসীর দেখেছেন দুই ক্রিয়ার মধ্যে কোনটি বেছে নেওয়া হয়েছে।"
          },
          {
            "en": "He then widens the point. Whatever the 'imad were, he says, 'Ad were a tribe and a nation, named in the Qur'an in several places and paired with Thamud, as they are here. What is meant is news of the destruction of the tribe called 'Ad and of the force Allah brought down on them, which is not turned back. It is not news of a city or a region. So he also questions at-Tabari's willingness to allow that Iram might be a town.",
            "bn": "এরপর তিনি কথাটা আরও বড় করে দেখান। ‘ইমাদের অর্থ যা-ই হোক, ‘আদ ছিল একটি গোত্র, একটি উম্মত। কুরআনে একাধিক জায়গায় তাদের কথা আছে, আর এখানকার মতোই সামূদের সঙ্গে জোড়া বেঁধে। তাঁর মতে এখানে খবর দেওয়া হচ্ছে ‘আদ নামের গোত্রের ধ্বংসের, আর আল্লাহর সেই শাস্তির, যা ফেরানো যায় না। কোনো শহর বা অঞ্চলের খবর এটি নয়। ইরাম কোনো জনপদও হতে পারে, তাবারী এ সম্ভাবনা খোলা রেখেছিলেন। ইবন কাসীর তাতেও আপত্তি তোলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Unmatched in What, and When?",
          "bn": "কিসে অতুলনীয়, কোন যুগে"
        },
        "p": [
          {
            "en": "In what were they without equal? At-Tabari answers with three nouns: in size, in force and in might. Al-Qurtubi's list, from al-Hasan and others, is strength, hardness, greatness of body and tallness of stature. Al-Baghawi says height and strength, and adds that these are the people who said, who is stronger than us? That boast, and Allah's reply to it, belong to the article on 41:15. Ma'arif al-Qur'an says the Qur'an made it clear that this nation was the tallest and the strongest in physical stature.",
            "bn": "কোন দিক থেকে তাদের সমান কেউ ছিল না? তাবারীর উত্তর তিনটি শব্দে: বিশালতায়, দাপটে আর শক্তিতে। হাসান ও অন্যদের থেকে কুরতুবী যে তালিকা দেন, তাতে আছে শক্তি, কঠোরতা, দেহের বিশালতা আর দীর্ঘ গড়ন। বাগাভী বলেন উচ্চতা ও শক্তির কথা। সঙ্গে জানান, এরাই সেই লোক যারা বলেছিল, শক্তিতে আমাদের চেয়ে প্রবল কে? সেই অহংকার আর আল্লাহর জবাব নিয়ে আলোচনা আছে ৪১:১৫ আয়াতের প্রবন্ধে। মাআরিফুল কুরআনের কথা, কুরআন স্পষ্ট করে দিয়েছে যে দৈহিক গড়নে এ জাতিই ছিল সবচেয়ে দীর্ঘ, সবচেয়ে শক্তিশালী।"
          },
          {
            "en": "How far does in the lands reach? Ibn Kathir limits it by time: the like of that tribe was not created in the lands, meaning in their own age. As-Sa'di opens it by place: in all the lands. Neither comments on the other's limit, and the two can stand together, since one speaks of when and the other of where. Ma'arif writes more broadly still, of a people stronger and more powerful than any other nations. This article leaves each as stated.",
            "bn": "‘দেশে দেশে’ কথাটা কত দূর পর্যন্ত যায়? ইবন কাসীর এর সীমা টানেন সময় দিয়ে: সেই গোত্রের মতো কাউকে দেশে দেশে সৃষ্টি করা হয়নি, অর্থাৎ তাদের নিজেদের যুগে। সা'দী একে মেলে ধরেন জায়গার দিক থেকে: সব দেশে। একজন অন্যজনের সীমা নিয়ে কিছু বলেননি। দুটি কথা একসঙ্গে চলতেও পারে, কারণ একজন বলছেন কখন, আরেকজন কোথায়। মাআরিফ আরও ব্যাপক ভাষায় লেখে, তারা অন্য যেকোনো জাতির চেয়ে শক্তিশালী ও ক্ষমতাবান ছিল। এ প্রবন্ধ প্রত্যেকের কথা তাঁর নিজের ভাষাতেই রেখে দিচ্ছে।"
          },
          {
            "en": "Numbers came later. At-Tabari relays from Qatadah that it was mentioned that they were twelve cubits tall, and al-Baghawi has the same figure from Muqatil. Ma'arif says that six yards, or 18 feet, is reported from Ibn Abbas (RA) and Muqatil, and that this too seems to come from Israelite reports. The Qur'an, it notes, gave no exact measurement because none was needed. The verse says without equal and stops. Whoever adds a figure is adding it on someone else's word.",
            "bn": "মাপের হিসাব এসেছে আলাদা পথে। তাবারী কাতাদা থেকে আনেন, উল্লেখ করা হয়েছে যে তারা ১২ হাত লম্বা ছিল। বাগাভীতে একই মাপ আছে মুকাতিল থেকে। মাআরিফ জানায়, ইবন আব্বাস (রাঃ) ও মুকাতিল থেকে ৬ গজ বা ১৮ ফুটের কথা বর্ণিত হয়েছে, আর এটিও ইসরাঈলী বর্ণনা থেকে নেওয়া বলে মনে হয়। মাআরিফের কথা, কুরআন সঠিক মাপ দেয়নি, কারণ তার দরকার ছিল না। আয়াত বলে, তাদের জুড়ি ছিল না, তারপর থেমে যায়। এর সঙ্গে যে মাপ জোড়ে, সে তা জোড়ে অন্য কারও কথার উপর ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold Bricks and Guarded Hoards",
          "bn": "সোনার ইট আর আগলানো ধন"
        },
        "p": [
          {
            "en": "Around the city reading a story grew. Al-Qurtubi, with it is reported, and al-Baghawi, with it is said, tell of Shaddad son of 'Ad, who built a place to rival Paradise and was destroyed before he reached it. Ma'arif repeats it from al-Qurtubi, and says most commentators prefer the reading in which the verse speaks of the nation. Al-Qurtubi and Ibn Kathir also mention writings said to be in Shaddad's own voice. None of this is presented as the Prophet's ﷺ word, and its details are left out here.",
            "bn": "শহরের মতটিকে ঘিরে এক কাহিনি গড়ে উঠেছে। কুরতুবী ‘বর্ণিত আছে’ আর বাগাভী ‘বলা হয়’ বলে শোনান ‘আদের পুত্র শাদ্দাদের কথা। সে জান্নাতের সঙ্গে পাল্লা দিতে এক জায়গা বানিয়েছিল, আর সেখানে পৌঁছানোর আগেই ধ্বংস হয়ে যায়। মাআরিফ কুরতুবী থেকে এটি আনে। সঙ্গে জানায়, অধিকাংশ মুফাসসির সেই ব্যাখ্যাই পছন্দ করেন, যেখানে আয়াত জাতিটির কথা বলে। কুরতুবী ও ইবন কাসীর এমন কিছু লেখার কথাও বলেন, যা নাকি শাদ্দাদের নিজের জবানিতে। এর কোনোটিই নবী ﷺ-এর কথা হিসেবে আসেনি। খুঁটিনাটি তাই এখানে বাদ রইল।"
          },
          {
            "en": "Ibn Kathir weighs the golden city and rejects it. He says he raises the matter so that readers are not deceived by what a number of commentators mention here, a city of gold and silver brick that moves from land to land, and he counts it all among fables taken from Israelite lore. As for the desert Arab said to have walked into it while looking for his camels, the story itself has people going back with him and seeing nothing. Ibn Kathir says its untruth is certain.",
            "bn": "সোনার শহরের কাহিনি ইবন কাসীর যাচাই করেন, তারপর নাকচ করেন। তিনি বলেন, কথাটা তুলছেন যাতে এ আয়াতে একদল মুফাসসিরের বর্ণনায় কেউ ধোঁকা না খায়। সে বর্ণনায় আছে সোনা-রুপার ইটে গড়া এক শহর, যা এক দেশ থেকে আরেক দেশে সরে বেড়ায়। তাঁর মতে এর পুরোটাই ইসরাঈলী কল্পকাহিনি। আবার বলা হয়, এক বেদুঈন হারানো উট খুঁজতে গিয়ে সেখানে ঢুকে পড়েছিল। কাহিনিতেই আছে, লোকজন তার সঙ্গে ফিরে গিয়ে কিছুই দেখতে পায়নি। ইবন কাসীর বলেন, এটি যে সত্য নয়, তা নিশ্চিত।"
          },
          {
            "en": "Then he turns to his own readers' purses. The tale, he says, is close to what many ignorant, greedy and scheming people claim: hoards under the earth, heaps of gold and jewels, with barriers that keep anyone from reaching them. By this they trick the rich, the weak and the foolish out of their money, spending it on incenses and drugs. Buried treasure does exist, he grants, and whoever finds some can carry it off. The guarded kind they describe is a lie. A commentary on 'Ad ends up protecting someone's savings.",
            "bn": "এরপর তিনি তাকান নিজের পাঠকদের পকেটের দিকে। তিনি বলেন, এ কাহিনি অনেক মূর্খ, লোভী আর ফন্দিবাজ লোকের দাবির কাছাকাছি। তারা বলে, মাটির নিচে সোনা আর মণিমুক্তার স্তূপ আছে, কিন্তু সেখানে পৌঁছাতে বাধা দেয় নানা পাহারা। এই কথা বলে তারা ধনী, দুর্বল আর সরল লোকদের টাকা হাতিয়ে নেয়, ধূপ-ধুনো আর ওষুধপত্রের নামে তা উড়িয়ে দেয়। মাটির নিচে গুপ্তধন সত্যিই আছে, তিনি মানেন। কেউ পেলে তা তুলেও নিতে পারে। কিন্তু পাহারা দেওয়া ধনের যে বর্ণনা তারা দেয়, তা মিথ্যা। ‘আদের তাফসীর এভাবে কারও জমানো টাকাও বাঁচিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Maker Inside the Verb",
          "bn": "ক্রিয়ার ভেতরে স্রষ্টার কথা"
        },
        "p": [
          {
            "en": "As-Sa'di explains this verse by another. After the like of 'Ad, in all the lands, he quotes what their prophet Hud (AS) said to them in 7:69: remember when He made you successors after the people of Nuh and increased you in stature, so remember the favours of Allah, that you may succeed. The word translated stature there is khalq, creation, from the same root as yukhlaq here. What 89:8 states as a fact about them, Hud (AS) had once told them to their faces as a favour to be remembered.",
            "bn": "সা'দী এ আয়াতের ব্যাখ্যা করেন আরেক আয়াত দিয়ে। ‘সব দেশে ‘আদের মতো’, এটুকু বলেই তিনি আনেন ৭:৬৯ আয়াত, যেখানে তাদের নবী হূদ (আঃ) তাদের বলছেন: স্মরণ করো, তিনি তোমাদের নূহের জাতির পরে উত্তরসূরি বানিয়েছেন, আর গড়নে তোমাদের বাড়িয়ে দিয়েছেন। তাই আল্লাহর নিয়ামতগুলো স্মরণ করো, যাতে তোমরা সফল হও। সেখানে গড়ন বোঝাতে এসেছে খালক শব্দটি, মানে সৃষ্টি। এখানকার ইউখলাকও একই ধাতুর। ৮৯:৮ আয়াত তাদের সম্পর্কে যা জানাচ্ছে, হূদ (আঃ) একদিন সেটাই তাদের সামনে বলেছিলেন নিয়ামত হিসেবে, মনে রাখার জন্য।"
          },
          {
            "en": "What follows is this article's own reading. The verb is passive, was not created, and a passive leaves its doer unnamed. Here the reader needs no telling. So the line that lifts 'Ad above other peoples also places them among created things. Their frame was a thing done to them, not a thing they did. That may be why the description can be so generous without flattering anyone: the more astonishing the body, the more it says about its Maker.",
            "bn": "এবার যা বলা হচ্ছে, তা এ প্রবন্ধের নিজস্ব পাঠ। ক্রিয়াটি কর্মবাচ্যে: সৃষ্টি করা হয়নি। কে সৃষ্টি করেন, তা বলা নেই, বলার দরকারও পড়ে না। ফলে যে লাইন ‘আদকে অন্য জাতিদের উপরে তুলে ধরে, সেই লাইনই তাদের সৃষ্ট জিনিসের কাতারে বসিয়ে দেয়। তাদের গড়ন তাদের নিজেদের কীর্তি ছিল না, ছিল তাদের পাওয়া দান। হয়তো এ কারণেই বর্ণনাটি এত উদার, অথচ কারও তোষামোদ নয়। দেহ যত বিস্ময়কর, তা তত বেশি বলে তার স্রষ্টার কথা।"
          },
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse. Ibn Kathir relays from Ibn Abi Hatim a report raised to the Prophet ﷺ about the strength of a man of Iram; one link in its chain is unnamed and Ibn Kathir gives it no grading, so it is only mentioned. A general narration, not attached to this verse, speaks to being unmatched. In Sahih al-Bukhari (6501), Anas (RA) tells of the Prophet's ﷺ camel that no other could outrun, until one did. What he ﷺ then said is quoted in the article on 11:44.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস জোড়েনি। ইবন কাসীর ইবন আবী হাতিম থেকে নবী ﷺ-এর নামে একটি বর্ণনা আনেন, ইরামের এক লোকের শক্তি নিয়ে। সনদের এক জায়গায় বর্ণনাকারীর নাম নেই, ইবন কাসীর কোনো মানও বলেননি। তাই এখানে শুধু উল্লেখটুকুই থাকল। একটি সাধারণ হাদিস, যা এ আয়াতের সঙ্গে যুক্ত নয়, অপরাজেয় থাকার প্রসঙ্গে কথা বলে। সহীহ বুখারীতে (৬৫০১) আনাস (রাঃ) নবী ﷺ-এর এক উটনীর কথা বলেন, যাকে দৌড়ে কেউ হারাতে পারত না, শেষে একদিন একটি উট হারিয়ে দিল। তখন তিনি ﷺ কী বলেছিলেন, তার উদ্ধৃতি আছে ১১:৪৪ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Pedigree",
          "bn": "এ বর্ণনা, বংশগৌরব নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a people of the past called 'Ad, and the build and strength they were given. It licenses nothing against any living person or community. It gives nobody grounds to call a nation or a town of today the heirs of 'Ad, or to hold any people's height, build or strength against them. Nor does it rank living peoples by their bodies. Its words are about 'Ad, and 'Ad are gone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে, যা এর শব্দে আছে: অতীতের এক জাতি, নাম ‘আদ, আর তাদের দেওয়া গড়ন ও শক্তি। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো জাতি বা শহরকে ‘আদের উত্তরসূরি বলার সুযোগ এতে নেই। কারও উচ্চতা, গড়ন বা শক্তিকে তার দোষ বানানোর সুযোগও নেই। দেহের বিচারে আজকের জাতিগুলোর উঁচু-নিচুও এ আয়াত ঠিক করে না। এর কথা ‘আদকে নিয়ে, আর ‘আদ আজ নেই।"
          },
          {
            "en": "What stays with the reader is smaller and closer. Most of us are without equal somewhere: the best cook in the family, the quickest in the office, the one whose memory never fails. The verse allows that such things are real. It asks only that the sentence be finished: created so, by Someone, for a while. Say that much over the gift you are proudest of, and then ask what it has been used for this week.",
            "bn": "পাঠকের জন্য যা থেকে যায়, তা আরও ছোট, আরও কাছের। আমরা অনেকেই কোথাও না কোথাও অতুলনীয়। কেউ পরিবারের সেরা রাঁধুনি, কেউ অফিসে সবার চেয়ে চটপটে, কারও স্মৃতি কখনো ধোঁকা দেয় না। এসব যে সত্যি, আয়াত তা মানতে বাধা দেয় না। শুধু চায়, কথাটা শেষ পর্যন্ত বলা হোক: এমন করে সৃষ্টি করা হয়েছে, একজন করেছেন, অল্প কিছু দিনের জন্য। যে গুণ নিয়ে আপনার সবচেয়ে বেশি গর্ব, তার উপর এটুকু বলে দেখুন। তারপর ভাবুন, এ সপ্তাহে সেটা কোন কাজে লেগেছে।"
          }
        ]
      }
    ]
  },
  "89:9": {
    "sections": [
      {
        "h": {
          "en": "Two Names After 'Ad",
          "bn": "‘আদের পরে আরও দুই নাম"
        },
        "p": [
          {
            "en": "Wa-thamuda lladhina jabu s-sakhra bil-wad: and Thamud, who cut through the rock in the valley. The verse is five Arabic words, and it leans on the question of 89:6: have you not seen how your Lord dealt with 'Ad? Al-Muyassar repeats the whole question to make it plain: and how did He deal with Thamud, the people of Salih (AS), who cut the rock in the valley and took houses from it?",
            "bn": "ওয়া সামূদাল্লাযীনা জাবুস সাখরা বিলওয়াদ: আর সামূদ, যারা উপত্যকায় পাথর কেটে ভেদ করেছিল। আয়াতটি আরবিতে পাঁচ শব্দের। এটি দাঁড়িয়ে আছে ৮৯:৬ আয়াতের প্রশ্নের উপর: তুমি কি দেখোনি তোমার রব ‘আদের সঙ্গে কী করেছেন? মুয়াসসার পুরো প্রশ্নটাই আবার তোলেন, যাতে কথাটা পরিষ্কার হয়: আর তিনি কী করেছিলেন সালেহ (আঃ)-এর কওম সামূদের সঙ্গে, যারা উপত্যকায় পাথর কেটে তা থেকে ঘর বানিয়েছিল?"
          },
          {
            "en": "The next verse, three words long, completes the line: wa-fir'awna dhi l-awtad, and Pharaoh, owner of the stakes. At-Tabari carries the same question onto it: have you not seen what your Lord also did with Pharaoh, master of the stakes? This article takes both verses. The article on 89:6 and 89:7 has already dealt with 'Ad and Iram, and what follows in 89:11 to 89:14, the transgression, the scourge and the Lord who watches, is left to its own article.",
            "bn": "পরের আয়াতটি তিনটি শব্দের, আর তাতেই তালিকা পূর্ণ হয়: ওয়া ফিরআওনা যিল আওতাদ, আর কীলকওয়ালা ফেরাউন। তাবারী একই প্রশ্ন এ আয়াতেও টেনে আনেন: তুমি কি দেখোনি, তোমার রব কীলকের মালিক ফেরাউনের সঙ্গেও কী করেছেন? এ লেখা দুটি আয়াতই আলোচনা করে। ‘আদ ও ইরামের কথা ৮৯:৬ ও ৮৯:৭ আয়াতের লেখায় আগেই এসেছে। আর ৮৯:১১ থেকে ৮৯:১৪ আয়াতে সীমালঙ্ঘন, শাস্তির চাবুক আর সদা সজাগ রবের যে কথা আছে, তা তার নিজের লেখার জন্য রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb for Crossing and Cutting",
          "bn": "পাড়ি দেওয়া ও কাটার এক ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari glosses jabu as kharaqu: they pierced the rock, went into it, and took it as houses. He grounds the verb in ordinary Arab speech. Of a man who goes into open desert and crosses it, the Arabs say jaba l-falata, and at-Tabari cites a line of an-Nabigha about a rider cutting through the dark of night, jawwab al-falat, a crosser of the wastes. Yajubu, he explains, means to enter and to cut across. One verb names both a journey through empty land and a passage cut into stone.",
            "bn": "তাবারী জাবু শব্দের ব্যাখ্যা দেন খারাকু দিয়ে: তারা পাথর ফুঁড়ে ভেতরে ঢুকেছিল আর সেটাকেই ঘর বানিয়েছিল। ক্রিয়াটির ভিত্তি তিনি দেখান আরবদের রোজকার ভাষায়। কেউ খোলা মরুভূমিতে ঢুকে তা পার হয়ে গেলে আরবরা বলে, জাবাল ফালাতা। তাবারী নাবিগার একটি পঙক্তি উদ্ধৃত করেন, যেখানে রাতের আঁধার চিরে এক সওয়ার এগিয়ে আসে: জাওয়াবুল ফালাত, বিরান প্রান্তর পাড়ি দেওয়ার অভ্যস্ত। তাঁর ব্যাখ্যায় ইয়াজুবু মানে ঢোকা এবং এপার থেকে ওপারে কেটে যাওয়া। ফলে একই ক্রিয়া বোঝায় জনশূন্য প্রান্তর পার হওয়ার সফর, আবার পাথরের বুকে কেটে তৈরি করা পথও।"
          },
          {
            "en": "Ibn Kathir's gloss is that they cut the rock in the valley, and he gathers relatives of the word. People who cut through leopard skins are called mujtabi n-nimar; one says ijtaba th-thawb of opening a garment; and the jayb, a garment's opening, comes from the same root. Al-Qurtubi agrees that jabu means qata'u, they cut, and that a jayb is so called because it is cut. He adds a poet who thanked Ibn az-Zubayr for sixty wasqs: no she-camel before his had carried sixty wasqs, or jabat, crossed a land with them.",
            "bn": "ইবন কাসীরের ব্যাখ্যা: তারা উপত্যকায় পাথর কাটত। এরপর তিনি শব্দটির আত্মীয়দের এক জায়গায় আনেন। চিতাবাঘের চামড়া কেটে ফুঁড়ে নেওয়া লোকদের বলা হয় মুজতাবিন নিমার। কাপড় খোলা অর্থে বলা হয় ইজতাবাস সাওব। জামার গলার ফাঁক, অর্থাৎ জায়বও এসেছে একই মূল থেকে। কুরতুবীও বলেন, জাবু মানে কাতাউ, তারা কেটেছিল, আর জামার জায়বকে জায়ব বলা হয় কারণ তা কাটা হয়। তিনি এক কবির কথা আনেন, যিনি ইবনুয যুবায়রের দেওয়া ষাট ওয়াসকের জন্য কৃতজ্ঞতা জানিয়েছিলেন। কবি বলেন, এর আগে কোনো উটনী ষাট ওয়াসক বয়ে নেয়নি, তা নিয়ে কোনো দেশ জাবাত, অর্থাৎ পাড়িও দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwellings Bored Into Mountains",
          "bn": "পাহাড় ফুঁড়ে বানানো ঘর"
        },
        "p": [
          {
            "en": "At-Tabari gives the early voices with their chains. Ibn Abbas, in one route: they pierced it. In another: Thamud, the people of Salih (AS), used to carve houses out of the mountains. Mujahid: they cut through the mountains and made them houses. Qatadah: they cut through it and carved it into houses, and in Ma'mar's route from him, they bored through the rock. Ad-Dahhak: they split the stones. Ibn Zayd: they struck houses and dwellings into the rock of the mountains until they had homes there.",
            "bn": "তাবারী প্রথম যুগের বক্তব্যগুলো সনদসহ আনেন। ইবন আব্বাস (রাঃ) একটি সূত্রে বলেন: তারা পাথর ফুঁড়েছিল। আরেক সূত্রে: সামূদ ছিল সালেহ (আঃ)-এর কওম, তারা পাহাড় কেটে ঘর বানাত। মুজাহিদ বলেন: তারা পাহাড় কেটে ঘর বানিয়েছিল। কাতাদা বলেন: তারা পাথর কেটে খোদাই করে ঘর বানিয়েছিল। মা‘মারের সূত্রে তাঁর কথা: তারা পাথরে সুড়ঙ্গ করেছিল। দাহহাক বলেন: তারা পাথর চিরেছিল। ইবন যায়দ বলেন: তারা পাহাড়ের পাথরে ঘর আর বসতি কেটে বসিয়েছিল, শেষে সেখানে তাদের আবাস গড়ে উঠেছিল।"
          },
          {
            "en": "Ibn Kathir names the same five, Ibn Abbas, Mujahid, Qatadah, ad-Dahhak and Ibn Zayd, for the sense that they carved and pierced the rock. Three of them then set a companion verse beside this one. At-Tabari and al-Qurtubi quote 15:82, they used to carve houses out of the mountains, feeling secure; Ibn Kathir quotes 26:149, and you carve houses out of the mountains with skill. As-Sa'di and al-Qurtubi both name what made it possible: they carved the rocks by their own strength and took them as dwellings.",
            "bn": "ইবন কাসীর ওই পাঁচজনেরই নাম নেন, ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, দাহহাক ও ইবন যায়দ। তাঁদের সবার কথা একই: তারা পাথর খোদাই করে ফুঁড়েছিল। এরপর তিনজন মুফাসসির এর পাশে আরেকটি আয়াত রাখেন। তাবারী ও কুরতুবী আনেন ১৫:৮২: তারা নিশ্চিন্তে পাহাড় কেটে ঘর বানাত। ইবন কাসীর আনেন ২৬:১৪৯: তোমরা দক্ষতার সঙ্গে পাহাড় কেটে ঘর বানাও। কাজটা কীভাবে সম্ভব হলো, সা'দী ও কুরতুবী দুজনেই তা বলে দেন: তারা নিজেদের শক্তির জোরে পাথর খোদাই করে তাকে বসতঘর বানিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Valley, and Who Named It",
          "bn": "কোন উপত্যকা, কার বরাতে"
        },
        "p": [
          {
            "en": "Bil-wad: in the valley. Which valley? Ibn Kathir and al-Qurtubi both report from Muhammad ibn Ishaq that it was Wadi al-Qura, and Ibn Kathir gives Ibn Ishaq's fuller line: they were Arabs, and their home was in Wadi al-Qura. As-Sa'di and al-Baghawi gloss the word as Wadi al-Qura without naming who said it. So in these texts the identification goes back to Ibn Ishaq by name, and the later commentators carry it forward, some without the name.",
            "bn": "বিলওয়াদ: উপত্যকায়। কোন উপত্যকা? ইবন কাসীর ও কুরতুবী দুজনেই মুহাম্মাদ ইবন ইসহাকের বরাতে বলেন, সেটি ওয়াদিল কুরা। ইবন কাসীর ইবন ইসহাকের পুরো কথাটা আনেন: তারা ছিল আরব, আর তাদের বসতি ছিল ওয়াদিল কুরায়। সা'দী ও বাগাভীও শব্দটির ব্যাখ্যা দেন ওয়াদিল কুরা বলে, তবে কার কথা তা উল্লেখ করেন না। অর্থাৎ এসব গ্রন্থে জায়গাটির পরিচয় নাম ধরে গিয়ে ঠেকে ইবন ইসহাকে। পরের মুফাসসিরেরা সেই কথাই বহন করে এনেছেন, কেউ কেউ তাঁর নাম ছাড়াই।"
          },
          {
            "en": "Al-Qurtubi keeps a second view beside it, introduced with it is said: the valley is the low ground between mountains, in which they bored houses, dwellings and cisterns. He then defines the word itself. Any opening between mountains or hills that serves as a path and outlet for floodwater is a wadi. Under this reading the verse points to the shape of the land they worked, more than to a name on a map.",
            "bn": "কুরতুবী এর পাশে আরেকটি মত রাখেন, 'বলা হয়' কথাটি দিয়ে: উপত্যকা মানে পাহাড়ের মাঝখানের নিচু জমি, যেখানে তারা ঘর, বসতি আর পানির হাউজ কেটে বানিয়েছিল। তারপর তিনি শব্দটির সংজ্ঞা দেন। পাহাড় বা টিলার মাঝের যে ফাঁক দিয়ে বন্যার পানি চলাচলের পথ ও নির্গমন হয়, তাকেই ওয়াদি বলে। এ ব্যাখ্যায় আয়াত কোনো নির্দিষ্ট নামের চেয়ে বেশি দেখায় তাদের কাজের জমির গড়ন।"
          },
          {
            "en": "Al-Baghawi notes a point of recitation in the same word. Ibn Kathir and Ya'qub, in his list of readers, keep the final ya of al-wadi whether the reciter joins or pauses. Warsh keeps it only when joining. The rest drop it in both, in step with the verse endings. The reader Ibn Kathir named here is a different man from the commentator quoted elsewhere in this article. The written form is bil-wad, and in his account every reader but those two pronounces it so at the pause.",
            "bn": "বাগাভী একই শব্দে তিলাওয়াতের একটি বিষয় জানান। তাঁর কারীদের তালিকায় ইবন কাসীর ও ইয়াকূব আলওয়াদি শব্দের শেষের ইয়া মিলিয়ে পড়ার সময়ও রাখেন, থামার সময়ও রাখেন। ওয়ারশ রাখেন কেবল মিলিয়ে পড়ার সময়। বাকিরা দুই অবস্থাতেই তা বাদ দেন, যাতে আয়াতের শেষগুলোর সঙ্গে মিল থাকে। এখানে যে কারী ইবন কাসীরের নাম এসেছে, তিনি এ লেখায় উদ্ধৃত তাফসীরকার ইবন কাসীর নন, ভিন্ন মানুষ। লিখিত রূপ বিলওয়াদ। তাঁর বর্ণনায় ওই দুজন ছাড়া সব কারী থামার সময় এভাবেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Troops, Stakes, or Canopies",
          "bn": "সৈন্য, খুঁটি, নাকি চাঁদোয়া"
        },
        "p": [
          {
            "en": "Dhi l-awtad: owner of the awtad. Ma'arif al-Qur'an explains that awtad is the plural of watad, a peg, stake or nail. What the name refers to is a real disagreement, and at-Tabari opens it in those terms: the people of interpretation differed. The first reading makes the stakes his armies. Ibn Abbas, in at-Tabari and in Ibn Kathir, who names the route through al-Awfi, says they were the troops who made his command firm. Al-Qurtubi gives this first, from Ibn Abbas: the troops, camps and armies that strengthened his kingdom.",
            "bn": "যিল আওতাদ: আওতাদের মালিক। মাআরিফুল কুরআন বুঝিয়ে দেয়, আওতাদ হলো ওয়াতাদের বহুবচন, যার মানে গোঁজ, খুঁটি বা পেরেক। নামটি দিয়ে কী বোঝানো হয়েছে, তা নিয়ে সত্যিকারের মতভেদ আছে। তাবারী আলোচনা শুরুই করেন এ কথায়: তাফসীরকারেরা এতে ভিন্নমত পোষণ করেছেন। প্রথম মতে কীলক মানে তার সৈন্যবাহিনী। তাবারী ও ইবন কাসীরে ইবন আব্বাস (রাঃ) বলেন (ইবন কাসীর সূত্রটিকে আওফীর বলে উল্লেখ করেন), এরা সেই সৈন্য, যারা তার হুকুম মজবুত করত। কুরতুবীও ইবন আব্বাস (রাঃ)-এর বরাতে এ মতই প্রথমে আনেন: সৈন্য, ছাউনি আর বাহিনী, যারা তার রাজত্বকে শক্ত করেছিল।"
          },
          {
            "en": "As-Sa'di takes the same reading and explains the image: the troops who fixed his kingdom in place, as stakes fix whatever is meant to be held down. Al-Muyassar agrees: Pharaoh, king of Egypt, owner of the troops who made his rule firm and strengthened his command. The second reading makes the stakes literal, driven into people. Mujahid says he used to stake people down. Sa'id ibn Jubayr, in at-Tabari, describes a man pinned by each hand and foot. Ibn Kathir adds al-Hasan and as-Suddi to this group, and al-Baghawi gives it as the reason for the name.",
            "bn": "সা'দীও এ মত নেন এবং উপমাটা খুলে বলেন: যে সৈন্যরা তার রাজত্বকে জায়গামতো গেঁথে রেখেছিল, ঠিক যেমন খুঁটি গেঁথে রাখে যা আটকে রাখার দরকার। মুয়াসসারও একমত: মিসরের রাজা ফেরাউন, যার সৈন্যরা তার রাজত্ব মজবুত করেছিল আর তার হুকুমকে শক্তি দিয়েছিল। দ্বিতীয় মতে খুঁটিগুলো আক্ষরিক, মানুষের দেহে গাঁথা। মুজাহিদ বলেন, সে মানুষকে খুঁটিতে গেঁথে রাখত। তাবারীতে সাঈদ ইবন জুবায়র এমন এক মানুষের বিবরণ দেন, যার প্রতিটি হাত আর পা খুঁটিতে আটকানো। ইবন কাসীর এ দলে হাসান ও সুদ্দীকেও যোগ করেন। আর বাগাভী নামটির কারণ হিসেবে এ মতই দেন।"
          },
          {
            "en": "The same chain from Ibn Abbas that gives the armies also carries an it is said: Pharaoh drove iron stakes into people's hands and feet and hung them from them. Ma'arif al-Qur'an says the majority of commentators hold the torture reading. A third reading is Qatadah's, which he introduces with it was mentioned to us: canopies and play-grounds of stakes and ropes, under which games were played for him. In Ma'mar's route Qatadah calls it a building. At-Tabari also has, from Sa'id ibn Jubayr through an unnamed man, towers on which he tortured people.",
            "bn": "যে সূত্রে ইবন আব্বাস (রাঃ) থেকে সৈন্যবাহিনীর মত এসেছে, তাতেই 'বলা হয়' দিয়ে আরেকটি কথা আছে: ফেরাউন মানুষের হাতে-পায়ে লোহার খুঁটি গেঁথে তাদের ঝুলিয়ে রাখত। মাআরিফুল কুরআন বলে, অধিকাংশ তাফসীরকার নির্যাতনের মতটিই গ্রহণ করেছেন। তৃতীয় মতটি কাতাদার, যা তিনি শুরু করেন 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। তাঁর মতে খুঁটি আর রশি দিয়ে বানানো চাঁদোয়া ও খেলার জায়গা, যার নিচে ফেরাউনের জন্য খেলা দেখানো হতো। মা‘মারের সূত্রে কাতাদা একে বলেছেন দালান। তাবারী এক অনামা ব্যক্তির মাধ্যমে সাঈদ ইবন জুবায়র থেকে আরও আনেন: তার কিছু মিনার ছিল, যার উপর সে মানুষকে শাস্তি দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Weighs the Word",
          "bn": "শব্দটি মাপেন তাবারী"
        },
        "p": [
          {
            "en": "At-Tabari then states his own preference. The nearest to correct, he says, is that the verse means stakes that are driven in, whether of wood or of iron, because that is the known sense of awtad. Pharaoh is described by them for one of two reasons: either he tortured people with them, as Abu Rafi' and Sa'id ibn Jubayr said, or games were played for him with them. He settles the word but does not choose between torture and amusement.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে সঠিকের সবচেয়ে কাছের কথা হলো, এখানে বোঝানো হয়েছে মাটিতে গাঁথা খুঁটি, কাঠের হোক বা লোহার। কারণ আওতাদ শব্দের পরিচিত অর্থ এটাই। ফেরাউনকে এ বিশেষণ দেওয়ার কারণ দুটির একটি। হয় সে এগুলো দিয়ে মানুষকে শাস্তি দিত, যেমন আবু রাফি' ও সাঈদ ইবন জুবায়র বলেছেন। নয়তো এগুলো দিয়ে তার জন্য খেলা দেখানো হতো। শব্দের অর্থ তিনি স্থির করেন, কিন্তু নির্যাতন আর বিনোদনের মধ্যে কোনোটাকে বেছে নেন না।"
          },
          {
            "en": "So the commentators part ways. As-Sa'di and al-Muyassar hear a figure for power: men who held a kingdom down the way pegs hold a tent. At-Tabari keeps the literal word, and many early voices hear iron in flesh. This article keeps that disagreement as it stands. It does notice that every reading names Pharaoh by what held others in place, whether soldiers or stakes. Thamud are named for the rock they opened, Pharaoh for the things he fastened down.",
            "bn": "এভাবে মুফাসসিরদের পথ আলাদা হয়ে যায়। সা'দী ও মুয়াসসার এখানে ক্ষমতার উপমা শোনেন: এমন লোকজন, যারা রাজত্বকে চেপে ধরে রেখেছিল, যেমন খুঁটি তাঁবু ধরে রাখে। তাবারী শব্দটির আক্ষরিক অর্থ ধরে রাখেন। আর প্রথম যুগের অনেকে শোনেন মানুষের শরীরে গাঁথা লোহার কথা। এ লেখা মতভেদটা যেমন আছে তেমনই রেখে দিল। তবে একটা বিষয় চোখে পড়ে। প্রতিটি মতেই ফেরাউনের পরিচয় এসেছে এমন কিছু দিয়ে, যা অন্যকে আটকে রাখত, তা সৈন্য হোক বা খুঁটি। সামূদের পরিচয় তাদের খোলা পাথরে, ফেরাউনের পরিচয় তার আটকে রাখা জিনিসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Kept at Their Weight",
          "bn": "বর্ণনা, যার যতটুকু ওজন"
        },
        "p": [
          {
            "en": "Several narratives gather around the stakes. Abu Rafi', through Thabit al-Bunani, in at-Tabari and Ibn Kathir: Pharaoh drove four stakes for his wife, then laid a great millstone on her back until she died. As-Suddi, in Ibn Kathir, and Abd ar-Rahman ibn Zayd, in al-Qurtubi, describe a man bound to stakes by each limb and a huge rock let fall on him; Ibn Zayd adds that the rock was raised with pulleys. These come from early figures. None is words of the Prophet ﷺ, and none of the fetched texts grades them.",
            "bn": "খুঁটিগুলোকে ঘিরে কয়েকটি কাহিনি জমেছে। তাবারী ও ইবন কাসীরে সাবিত আল-বুনানীর মাধ্যমে আবু রাফি' বলেন: ফেরাউন তার স্ত্রীর জন্য চারটি খুঁটি পুঁতেছিল, তারপর তাঁর পিঠে বিশাল এক জাঁতা চাপিয়ে দেয়, শেষে তিনি মারা যান। ইবন কাসীরে সুদ্দী আর কুরতুবীতে আবদুর রহমান ইবন যায়দ এক মানুষের বিবরণ দেন, যার প্রতিটি হাত-পা খুঁটিতে বাঁধা, আর তার উপর ফেলে দেওয়া হয় বিরাট পাথর। ইবন যায়দ যোগ করেন, পাথরটা কপিকল দিয়ে উপরে তোলা হতো। এসব প্রথম যুগের ব্যক্তিদের কথা। এর কোনোটিই নবী ﷺ-এর বাণী নয়, আর যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতে এগুলোর মান নির্ণয় করা হয়নি।"
          },
          {
            "en": "Al-Qurtubi says Pharaoh did this to his wife Asiya and to the woman who combed his daughter's hair, and refers back to his discussion at the end of at-Tahrim. Al-Baghawi relays a long narrative, through his own chain to Ibn Abbas, of that hairdresser and then of Asiya, each stretched between four stakes. Ma'arif al-Qur'an mentions a lengthy story about his wife, citing al-Mazhari. Al-Baghawi gives no grading, and the narrative is not raised to the Prophet ﷺ. This article does not retell its details and builds nothing on them.",
            "bn": "কুরতুবী বলেন, ফেরাউন এ কাজ করেছিল তার স্ত্রী আসিয়ার সঙ্গে, আর তার মেয়ের চুল আঁচড়ে দেওয়া মহিলার সঙ্গে। এ বিষয়ে তিনি সূরা তাহরীমের শেষের আলোচনার দিকে ইশারা করেন। বাগাভী নিজের সনদে ইবন আব্বাস (রাঃ) পর্যন্ত একটি দীর্ঘ কাহিনি আনেন। তাতে প্রথমে সেই কেশবিন্যাসকারিণী, পরে আসিয়া, দুজনকেই চারটি খুঁটির মাঝে টান করে বাঁধা হয়। মাআরিফুল কুরআন মাযহারীর বরাতে তার স্ত্রীকে নিয়ে এক দীর্ঘ কাহিনির কথা বলে। বাগাভী কোনো মান উল্লেখ করেন না, আর কাহিনিটি নবী ﷺ পর্যন্ত পৌঁছানো নয়। এ লেখা এর খুঁটিনাটি আবার বলল না, এর উপর কিছু দাঁড়ও করাল না।"
          },
          {
            "en": "Firmer ground lies in the Qur'an itself. Al-Baghawi closes the narrative with a prayer that the Qur'an gives, at 66:11, to the wife of Pharaoh: my Lord, build for me a house near You in Paradise, and save me from Pharaoh and his deeds, and save me from the wrongdoing people. That verse is the part of the story no one needs a chain for. Whatever the stakes were, a believing woman inside his own house asked to be saved from his deeds.",
            "bn": "কুরআনের ভেতরেই আছে আরও শক্ত জমি। বাগাভী কাহিনিটি শেষ করেন একটি দোয়া দিয়ে, যা কুরআন ৬৬:১১ আয়াতে ফেরাউনের স্ত্রীর মুখে দিয়েছে: হে আমার রব, আপনার কাছে জান্নাতে আমার জন্য একটি ঘর বানিয়ে দিন, আমাকে ফেরাউন ও তার কাজকর্ম থেকে মুক্তি দিন, আর জালিম কওম থেকে আমাকে রক্ষা করুন। কাহিনির এ অংশের জন্য কারও সনদ লাগে না। খুঁটি যা-ই হোক, তার নিজের ঘরের এক ঈমানদার নারী তার কাজকর্ম থেকে মুক্তি চেয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Past Punished Places",
          "bn": "শাস্তির জায়গা পেরোনোর আদব"
        },
        "p": [
          {
            "en": "No fetched tafsir attaches a sound hadith to either verse. Al-Qurtubi relays a report through Abu al-Ashhab from Abu Nadra about the Prophet ﷺ at the valley of Thamud during the Tabuk campaign. The chain as he gives it stops at Abu Nadra, and he gives it no grading, so it is mentioned here and not quoted. The Prophet's passage through those dwellings on the march to Tabuk is told, from al-Bukhari and Muslim, in the articles on 7:74 and 26:142.",
            "bn": "যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এ দুই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। কুরতুবী আবুল আশহাবের মাধ্যমে আবু নাদরা থেকে একটি বর্ণনা আনেন, যা তাবুক অভিযানে সামূদের উপত্যকায় নবী ﷺ-এর উপস্থিতি নিয়ে। তিনি যেভাবে দিয়েছেন, সনদ থেমে গেছে আবু নাদরায়, আর তিনি এর কোনো মান উল্লেখ করেননি। তাই এখানে কেবল উল্লেখ রইল, উদ্ধৃতি নয়। তাবুকের পথে ওই বসতিগুলো পেরোনোর ঘটনা বুখারী ও মুসলিমের বরাতে বলা হয়েছে ৭:৭৪ ও ২৬:১৪২ আয়াতের লেখায়।"
          },
          {
            "en": "One general narration, not attached to this verse, states the rule in a line. Al-Bukhari records in his Sahih, number 433, from Abdullah ibn Umar, that the Messenger of Allah ﷺ said: do not enter upon these people who were punished unless you are weeping; if you are not weeping, do not enter upon them, so that what befell them does not befall you. This wording does not name the place. It sets the manner of passing such ruins: with tears, and not as sightseers.",
            "bn": "একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, নিয়মটা এক লাইনে বলে দেয়। বুখারী তাঁর সহীহ গ্রন্থে ৪৩৩ নম্বরে আবদুল্লাহ ইবন উমার (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: শাস্তিপ্রাপ্ত এই লোকদের কাছে কাঁদতে কাঁদতে ছাড়া প্রবেশ কোরো না। যদি কাঁদতে না পারো, তবে তাদের কাছে প্রবেশ কোরো না, যাতে তাদের উপর যা এসেছিল তা তোমাদের উপর না আসে। এ শব্দগুলোতে জায়গার নাম নেই। এতে কেবল ঠিক হয়ে যায় এমন ধ্বংসাবশেষ পেরোনোর আদব: চোখে পানি নিয়ে, দর্শনার্থীর কৌতূহল নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Carved Rock, No Living Heirs",
          "bn": "খোদাই করা পাথর, জীবিত উত্তরসূরি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. These two verses describe what the text describes: a people of the past named Thamud, a ruler of the past called Pharaoh, and what their Lord did with them. They license nothing against any living person or community. They give nobody standing to name a state, a nation, a tribe or a town of today as Thamud or as Pharaoh's heirs, or to treat its people as condemned.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ দুই আয়াত কেবল সেটুকুই বলে, যা আয়াতে আছে: অতীতের এক জাতি সামূদ, অতীতের এক শাসক ফেরাউন, আর তাদের রব তাদের সঙ্গে যা করেছেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো রাষ্ট্র, জাতি, গোত্র বা শহরকে সামূদ বা ফেরাউনের উত্তরসূরি বলার, কিংবা সেখানকার মানুষকে অভিশপ্ত গণ্য করার অধিকার এ আয়াত কাউকে দেয় না।"
          },
          {
            "en": "The question that governs both verses is still the one in 89:6: have you not seen? Thamud had the skill to open mountains, and Pharaoh had the means to hold whole peoples in place. In these verses neither is mentioned for a single good use of what it had. What I make with my hands, and the people or rules I use to keep things in place, will they stand after me as a gift, or as stakes?",
            "bn": "দুই আয়াতের উপর যে প্রশ্ন, তা এখনো ৮৯:৬ আয়াতেরটাই: তুমি কি দেখোনি? সামূদের ছিল পাহাড় খুলে ফেলার দক্ষতা, ফেরাউনের ছিল গোটা জনগোষ্ঠীকে চেপে ধরে রাখার উপায়। এ দুই আয়াতে হাতে থাকা জিনিসের একটিও ভালো ব্যবহারের জন্য কারও উল্লেখ নেই। পাঠক তাই নিজেকে জিজ্ঞেস করতে পারেন। নিজের হাতে যা গড়ছি, আর যে মানুষ বা নিয়ম দিয়ে সব কিছু জায়গামতো ধরে রাখছি, আমার পরে তা কি উপহার হয়ে দাঁড়াবে, নাকি কীলক হয়ে?"
          }
        ]
      }
    ]
  },
  "89:12": {
    "sections": [
      {
        "h": {
          "en": "The Last Line of a Roll-Call",
          "bn": "নামের তালিকার শেষ বাক্য"
        },
        "p": [
          {
            "en": "Fa-aktharu fiha al-fasad: and they increased corruption in it. Three Arabic words complete a sentence that began in 89:11, where those who transgressed in the lands are gathered under one description. Before that, from 89:6, the surah has named three peoples: 'Ad of Iram with its pillars, Thamud who cut the rock in the valley, and Pharaoh of the stakes. After it, 89:13 gives their outcome and 89:14 a sentence of warning, and from 89:15 the surah turns to the human being who reads honour and disgrace off his own provision.",
            "bn": "ফাআকসারূ ফীহাল ফাসাদ: আর তারা সেখানে বিপর্যয় বাড়িয়ে তুলেছিল। আরবিতে মাত্র তিনটি শব্দ, আর এ তিন শব্দেই শেষ হয় ৮৯:১১ আয়াতে শুরু হওয়া বাক্যটি। সেখানে দেশে দেশে সীমালঙ্ঘনকারীদের একটি বর্ণনার নিচে জড়ো করা হয়েছে। তার আগে ৮৯:৬ থেকে সূরাটি তিনটি জাতির নাম নিয়েছে: স্তম্ভের অধিকারী ইরামের ‘আদ, উপত্যকায় পাথর কাটা সামূদ, আর কীলকের অধিপতি ফেরাউন। পরে ৮৯:১৩ জানায় তাদের পরিণাম, ৮৯:১৪ শোনায় এক সতর্কবাণী। আর ৮৯:১৫ থেকে সূরা ফিরে তাকায় সেই মানুষের দিকে, যে নিজের রিযক দেখে সম্মান আর অপমানের হিসাব কষে।"
          },
          {
            "en": "Who are the people described? At-Tabari names them: 'Ad, Thamud, and Pharaoh with his soldiers; as-Sa'di adds those who followed them. Al-Qurtubi weighs the grammar of alladhina, the relative word that opens 89:11. The best reading in his view takes it as accusative of censure, naming people in order to blame them. It may also stand as the predicate of an implied they are, or as a description joined to the three names before it. None of the sources fetched for this passage reports an occasion of revelation for it.",
            "bn": "বর্ণনাটা কাদের? তাবারী নাম ধরে বলেন: ‘আদ, সামূদ, আর ফেরাউন ও তার সৈন্যদল। সা'দী যোগ করেন, যারা তাদের অনুসরণ করেছিল তারাও। ৮৯:১১ আয়াত শুরু হয়েছে আল্লাযীনা শব্দে, কুরতুবী এর ব্যাকরণ যাচাই করেন। তাঁর মতে সবচেয়ে ভালো পাঠ হলো, শব্দটি নিন্দাসূচক কর্মকারকে আছে, অর্থাৎ দোষ ধরার জন্যই নাম নেওয়া। আবার উহ্য 'তারাই' শব্দের বিধেয় হিসেবেও পড়া যায়, কিংবা আগের তিনটি নামের বিশেষণ হিসেবেও। এ অংশের জন্য যে উৎসগুলো দেখা হয়েছে, তার কোনোটিতে নাযিলের কোনো উপলক্ষ বর্ণিত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Overstepping, Then Piling Up",
          "bn": "আগে সীমা পেরোনো, তারপর স্তূপ"
        },
        "p": [
          {
            "en": "The verse is joined to the verse before it by fa, and so. At-Tabari explains tagha in 89:11 as going beyond what their Lord had made lawful for them, and defying Him towards the disbelief He had forbidden. Al-Qurtubi has them rebel, grow insolent and pass all measure in injustice and aggression. As-Sa'di ties the two verses together: they transgressed in the lands of Allah and harmed His servants in their religion and their worldly life, and that, he says, is why the verse goes on to their corruption.",
            "bn": "আয়াতটি আগের আয়াতের সঙ্গে জোড়া লেগেছে ফা দিয়ে, যার অর্থ: আর তাই। ৮৯:১১ আয়াতের তাগা শব্দের ব্যাখ্যায় তাবারী বলেন, রব যা তাদের জন্য বৈধ করেছিলেন তারা তার সীমা ছাড়িয়েছিল, আর তাঁর অবাধ্য হয়ে এগিয়েছিল সেই কুফরির দিকে যা তিনি নিষেধ করেছিলেন। কুরতুবীর ভাষায় তারা বিদ্রোহী হয়েছিল, ঔদ্ধত্য দেখিয়েছিল, যুলুম আর আগ্রাসনে মাত্রা ছাড়িয়েছিল। সা'দী দুই আয়াতকে এক সুতোয় গাঁথেন। তারা আল্লাহর দেশে সীমালঙ্ঘন করেছিল, তাঁর বান্দাদের দ্বীন ও দুনিয়া দুটোতেই কষ্ট দিয়েছিল। তাঁর কথায়, এ কারণেই আয়াত এরপর তাদের বিপর্যয়ের কথা বলে।"
          },
          {
            "en": "Aktharu means they made much of it, they multiplied it. Fiha, in it, points back to al-bilad, the lands of 89:11, and at-Tabari spells it out as in the lands. The sequence the verses lay out is plain to read: an overstepping of limits, then its spread, then in 89:13 a verb that opens with the same fa, fa-sabba, so He poured. Al-Muyassar draws the thread in a single line: those who were despotic and did wrong in Allah's lands increased corruption in them by their wrongdoing.",
            "bn": "আকসারূ মানে তারা সেটাকে অনেক করে তুলেছিল, বাড়িয়েই চলেছিল। ফীহা, অর্থাৎ সেখানে, শব্দটি ফিরে যায় ৮৯:১১ আয়াতের আল-বিলাদ বা দেশগুলোর দিকে। তাবারী খুলেই বলেন: দেশগুলোতে। আয়াতগুলোর ধারা পড়লেই বোঝা যায়। প্রথমে সীমা পেরোনো, তারপর তা ছড়িয়ে পড়া, তারপর ৮৯:১৩ আয়াতে এমন এক ক্রিয়া যা শুরু হয় সেই একই ফা দিয়ে: ফাসাব্বা, অতঃপর তিনি ঢেলে দিলেন। মুয়াসসার পুরো সুতোটা এক বাক্যে টেনে আনে: যারা আল্লাহর দেশে স্বেচ্ছাচারী হয়েছিল আর যুলুম করেছিল, তারা নিজেদের যুলুম দিয়ে সেখানে বিপর্যয় বাড়িয়ে তুলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins, Injury, or Both",
          "bn": "গুনাহ, জুলুম, নাকি দুটোই"
        },
        "p": [
          {
            "en": "What was the corruption? The commentators answer from different sides. At-Tabari reads it as disobedience: they multiplied sins in the lands and took up what Allah had forbidden them. Ibn Kathir looks at those on the receiving end: they ran amok in the land with corruption and with harm to people. Al-Qurtubi names it in two words, al-jawr wa-l-adha, injustice and hurt. Al-Baghawi, on 89:11, puts both sides into his gloss of the transgression: they worked sins in the land and acted as tyrants.",
            "bn": "বিপর্যয়টা আসলে কী ছিল? তাফসীরকারেরা উত্তর দেন ভিন্ন ভিন্ন দিক থেকে। তাবারী একে দেখেন নাফরমানি হিসেবে: তারা দেশে দেশে গুনাহ বাড়িয়েছিল, আল্লাহ যা হারাম করেছিলেন তাতে জড়িয়েছিল। ইবন কাসীরের চোখ যায় যাদের উপর আঘাত পড়েছিল তাদের দিকে: তারা বিপর্যয় ছড়িয়ে আর মানুষকে কষ্ট দিয়ে দেশে তাণ্ডব চালিয়েছিল। কুরতুবী দুই শব্দে নাম দেন: আল-জাওর ওয়াল-আযা, অবিচার আর পীড়ন। ৮৯:১১ আয়াতের সীমালঙ্ঘনের ব্যাখ্যায় বাগাভী দুটো দিকই রাখেন: তারা দেশে গুনাহর কাজ করেছিল আর স্বৈরাচারী হয়ে উঠেছিল।"
          },
          {
            "en": "As-Sa'di gives the widest reading. Corruption, he says, is acting on disbelief and its branches, every kind of sin; and beyond that they strove to fight the messengers and to turn people away from the path of Allah. These are differences of emphasis, not a dispute. One commentator looks at the offence against Allah, another at the damage done to His servants, and as-Sa'di holds both together. The verse itself lists no particular deeds: the commentators supply the kinds, and the verses before it supply the names.",
            "bn": "সবচেয়ে বিস্তৃত পাঠ সা'দীর। তাঁর মতে বিপর্যয় হলো কুফর আর তার শাখা-প্রশাখা অনুযায়ী চলা, সব রকমের গুনাহ। তার উপর তারা রাসূলদের বিরুদ্ধে লড়াই করেছিল, মানুষকে আল্লাহর পথ থেকে ফিরিয়ে রাখার চেষ্টা করেছিল। এগুলো জোর দেওয়ার পার্থক্য, বিরোধ নয়। একজন তাকান আল্লাহর হকের দিকে, আরেকজন তাঁর বান্দাদের যে ক্ষতি হয়েছে তার দিকে। সা'দী দুটোকে একসঙ্গে ধরে রাখেন। আয়াত নিজে কোনো নির্দিষ্ট কাজের তালিকা দেয় না। কাজের ধরনগুলো জোগান তাফসীরকারেরা, আর নামগুলো জোগায় আগের আয়াতগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Why a Whip Was Named",
          "bn": "চাবুকের নাম কেন এল"
        },
        "p": [
          {
            "en": "The next verse answers: fa-sabba 'alayhim rabbuka sawta 'adhab, so your Lord poured upon them a whip of punishment. Al-Qurtubi glosses sabba as emptied out and cast down upon them. Why a whip, when no whip fell? At-Tabari answers directly. Their punishments came as afflictions: a wind that destroyed them, a quake that crushed them, a drowning that ended them, without any blow from whip or stick. But flogging was among the most painful punishments known to the people this Qur'an first addressed, and the phrase became a proverb for any severe punishment.",
            "bn": "পরের আয়াত জবাব দেয়: ফাসাব্বা আলাইহিম রাব্বুকা সাওতা আযাব, অতঃপর তোমার রব তাদের উপর শাস্তির চাবুক ঢেলে দিলেন। কুরতুবী সাব্বা শব্দের অর্থ করেন: খালি করে ঢেলে দেওয়া, উপরে ছুড়ে ফেলা। কোনো চাবুক তো পড়েনি, তবু চাবুক কেন? তাবারী সরাসরি উত্তর দেন। তাদের শাস্তি এসেছিল নানা বিপদ হয়ে। কখনো ধ্বংস করে দেওয়া বাতাস, কখনো চূর্ণ করে দেওয়া ভূকম্পন, কখনো ডুবিয়ে শেষ করে দেওয়া পানি। চাবুক বা লাঠির একটি আঘাতও ছিল না। তবে কুরআন প্রথম যাদের সম্বোধন করেছিল, তাদের কাছে বেত্রাঘাত ছিল সবচেয়ে কষ্টের শাস্তিগুলোর একটি। তাই কথাটা হয়ে দাঁড়াল যেকোনো কঠিন শাস্তির প্রবাদ।"
          },
          {
            "en": "Al-Qurtubi gathers several glosses. A whip of punishment is a portion of punishment. Or it is its intensity, because for the Arabs the whip was the utmost of what one could be punished with; al-Farra' calls it a word they used for every kind of punishment. Or it comes from sata, to mix, a punishment that mingles with flesh and blood. Qatada, in al-Qurtubi, says that everything Allah punished with is a whip of punishment; in al-Baghawi he calls it a kind of punishment poured upon them.",
            "bn": "কুরতুবী কয়েকটি ব্যাখ্যা একসঙ্গে আনেন। শাস্তির চাবুক মানে শাস্তির একটি ভাগ। অথবা তার তীব্রতা, কারণ আরবদের কাছে চাবুকই ছিল শাস্তির চূড়ান্ত রূপ। ফাররা বলেন, শাস্তির যেকোনো ধরনের বেলায় আরবরা কথাটা বলত। আবার শব্দটি আসতে পারে সাতা থেকে, যার অর্থ মিশিয়ে ফেলা। তখন অর্থ দাঁড়ায় এমন শাস্তি, যা রক্ত-মাংসের সঙ্গে মিশে যায়। কুরতুবীর বর্ণনায় কাতাদা বলেন, আল্লাহ যা দিয়েই শাস্তি দিয়েছেন, সবই শাস্তির চাবুক। বাগাভীর বর্ণনায় তিনি একে বলেন শাস্তির এক ধরন, যা তাদের উপর ঢেলে দেওয়া হয়েছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a picture: as lashes fall across different parts of a body, these nations suffered different kinds of punishment. Al-Qurtubi relays that al-Hasan, on reaching this verse, would say that Allah has many whips and seized them with one of them. Mujahid, in at-Tabari, keeps it plain: it is what they were punished with. The image comes from the hearers' own world; what stands behind it is the end that each of these peoples met.",
            "bn": "মাআরিফুল কুরআন একটি ছবি যোগ করে। চাবুকের ঘা যেমন শরীরের নানা জায়গায় পড়ে, তেমনি এ জাতিগুলোর উপর নেমেছিল নানা রকমের শাস্তি। কুরতুবী বর্ণনা করেন, হাসান এ আয়াতে পৌঁছে বলতেন, আল্লাহর কাছে অনেক চাবুক আছে, তার একটি দিয়ে তিনি তাদের পাকড়াও করেছেন। তাবারীর বর্ণনায় মুজাহিদ সোজা কথায় বলেন: যা দিয়ে তাদের শাস্তি দেওয়া হয়েছিল, সেটাই। ছবিটা নেওয়া শ্রোতাদের নিজেদের জগৎ থেকে। তার পেছনে আছে সেই পরিণতি, যা এ জাতিগুলোর প্রত্যেকে ভোগ করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Lookout on the Road",
          "bn": "পথের ধারে পাহারার ঘাঁটি"
        },
        "p": [
          {
            "en": "Then a sentence that stands apart from the story: inna rabbaka la-bil-mirsad, indeed your Lord is at the lookout. Ma'arif al-Qur'an traces mirsad to rasada, to lie in wait or keep watch: a place of observation, used especially for a pass where travellers must go by someone waiting for them. Ibn 'Abbas, in at-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi, gives a short gloss: He hears and sees. Al-Hasan and 'Ikrima, in al-Qurtubi and al-Baghawi, say He watches each person's deeds in order to repay them. Ibn Kathir adds that He repays each by his striving, in this world and the next, and is free of all injustice.",
            "bn": "তারপর এমন এক বাক্য, যা কাহিনি থেকে আলাদা হয়ে দাঁড়ায়: ইন্না রাব্বাকা লাবিল মিরসাদ, নিশ্চয়ই তোমার রব ঘাঁটিতে নজর রাখছেন। মাআরিফুল কুরআন মিরসাদ শব্দকে নিয়ে যায় রাসাদা ধাতুতে, যার অর্থ ওত পেতে থাকা বা পাহারা দেওয়া। মিরসাদ তাই পর্যবেক্ষণের জায়গা। বিশেষ করে বলা হয় এমন গিরিপথকে, যেখান দিয়ে পথিককে যেতেই হয় আর সেখানে কেউ তার অপেক্ষায় থাকে। তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী সবাই ইবন আব্বাস (রাঃ)-এর ছোট্ট ব্যাখ্যা আনেন: তিনি শোনেন ও দেখেন। কুরতুবী ও বাগাভীর বর্ণনায় হাসান ও ইকরিমা বলেন, তিনি প্রত্যেকের আমলের উপর নজর রাখেন, যাতে তার প্রতিদান দিতে পারেন। ইবন কাসীর যোগ করেন, দুনিয়া ও আখিরাতে তিনি প্রত্যেককে তার চেষ্টা অনুযায়ী প্রতিদান দেন, আর তিনি সব রকমের যুলুম থেকে পবিত্র।"
          },
          {
            "en": "A second reading takes mirsad as the road itself. Al-Qurtubi gives it as it is said: He is on the path of His servants and no one gets past Him, and notes that mirsad and marsad mean the path. Al-Baghawi names holders: al-Kalbi, that the servants' path runs by Him and no one escapes Him; Muqatil, that people's passage is by Him. As-Suddi read it as Allah setting the Fire in wait on their road. Al-Baghawi then joins the readings: nothing of the servants' deeds escapes Him, just as nothing escapes anyone who keeps watch.",
            "bn": "দ্বিতীয় পাঠে মিরসাদ মানে পথটাই। কুরতুবী একে 'বলা হয়' দিয়ে আনেন: তিনি বান্দাদের পথের উপর আছেন, কেউ তাঁকে এড়িয়ে যেতে পারে না। তিনি এ-ও জানান যে মিরসাদ আর মারসাদ দুটোরই অর্থ পথ। বাগাভী মত অনুযায়ী নাম বলেন। কালবীর মতে বান্দাদের পথ তাঁর পাশ দিয়েই গেছে, কেউ তাঁকে ফাঁকি দিতে পারে না। মুকাতিলের মতে মানুষের যাতায়াত তাঁরই সামনে দিয়ে। সুদ্দী বুঝেছেন, আল্লাহ তাদের পথে আগুনকে ওত পেতে রেখেছেন। তারপর বাগাভী দুই পাঠকে মিলিয়ে দেন: বান্দাদের কোনো আমলই তাঁকে এড়ায় না, যেমন পাহারায় বসা কাউকে কিছুই এড়াতে পারে না।"
          },
          {
            "en": "Is this sentence also the answer to the oaths that open the surah? Here the commentators differ. Al-Qurtubi, on 89:5, reports Muqatil's view that the word hal there stands in place of inna, so that 89:5 itself carries the answer. Others take 89:5 as a question that confirms; on that reading, he says, the answer is inna rabbaka la-bil-mirsad, or else an answer left unstated. Ma'arif al-Qur'an mentions that some commentators make 89:14 the subject of the oaths, while its own note on 89:5 treats the subject as implied: that everyone will give account of his deeds.",
            "bn": "এ বাক্যই কি সূরার শুরুর শপথগুলোর জবাব? এখানে তাফসীরকারেরা একমত নন। কুরতুবী ৮৯:৫ আয়াতের আলোচনায় মুকাতিলের মত জানান। সেখানে হাল শব্দটি ইন্না অর্থাৎ 'নিশ্চয়ই'-এর জায়গায় বসেছে, ফলে ৮৯:৫ নিজেই শপথের জবাব। অন্যরা ৮৯:৫-কে দেখেন সমর্থন আদায়ের প্রশ্ন হিসেবে। কুরতুবী বলেন, সে পাঠে জবাব হলো ইন্না রাব্বাকা লাবিল মিরসাদ, নয়তো এমন এক জবাব যা উহ্য রাখা হয়েছে। মাআরিফুল কুরআন উল্লেখ করে, কোনো কোনো তাফসীরকার ৮৯:১৪-কে শপথের বিষয় ধরেন। তবে ৮৯:৫ আয়াতে তার নিজের ব্যাখ্যায় বিষয়টি উহ্য: প্রত্যেককে নিজের আমলের হিসাব দিতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Before the Seizure",
          "bn": "পাকড়াওয়ের আগে অবকাশ"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this passage attaches a sound hadith to 89:12, or to the two verses after it. On 89:14 Ibn Kathir relays from Ibn Abi Hatim a report attributed to the Prophet ﷺ through Mu'adh, and himself calls it very gharib, with doubt about its chain and its soundness; it is mentioned here only, and nothing is built on it. At-Tabari, al-Qurtubi and Ibn Kathir also relay reports from Companions and later figures about bridges over Hell, and those stay with the commentators.",
            "bn": "এ অংশের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৮৯:১২ বা পরের দুই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। ৮৯:১৪ আয়াতে ইবন কাসীর ইবন আবী হাতিম থেকে মুআয (রাঃ)-এর সূত্রে নবী ﷺ-এর নামে বর্ণিত একটি রেওয়ায়েত আনেন। তিনি নিজেই একে খুবই গরীব বলেন, এর সনদ ও বিশুদ্ধতা দুটো নিয়েই সংশয় প্রকাশ করেন। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছুই দাঁড় করানো হয়নি। তাবারী, কুরতুবী ও ইবন কাসীর সাহাবি ও পরবর্তীদের থেকে জাহান্নামের উপরের সেতু নিয়ে কিছু বর্ণনাও আনেন। সেগুলো তাফসীরকারদের কাছেই থাকুক।"
          },
          {
            "en": "As-Sa'di and al-Muyassar read 89:14 as a warning to whoever disobeys: Allah gives him a little respite, then seizes him with the seizure of the Mighty, the Able. A general narration, which none of these commentators attaches to this verse, makes the same point. It stands in al-Bukhari's Sahih, number 4686, from Abu Musa (RA). The Prophet ﷺ said that the oppressor is given time, and that Allah's hold on him, once it comes, is not loosened. He then recited 11:102. Its wording is in the reflection on 11:20.",
            "bn": "সা'দী ও মুয়াসসার ৮৯:১৪ আয়াতকে পড়েন অবাধ্যদের প্রতি সতর্কবাণী হিসেবে। আল্লাহ তাকে অল্প কিছু অবকাশ দেন, তারপর মহাপরাক্রমশালী, সর্বশক্তিমানের পাকড়াওয়ে ধরেন। একই কথা বলে একটি সাধারণ হাদীস, যদিও এ তাফসীরকারদের কেউ সেটিকে এ আয়াতের সঙ্গে জোড়েননি। হাদীসটি সহীহ বুখারীতে আছে, নম্বর ৪৬৮৬, আবু মূসা (রাঃ) থেকে। নবী ﷺ বলেছেন, যালিমকে সময় দেওয়া হয়, কিন্তু আল্লাহর ধরা একবার এলে তা আর আলগা হয় না। এরপর তিনি ১১:১০২ আয়াত তিলাওয়াত করেন। ভাষ্যটি আছে ১১:২০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Exaltation and Corruption, Paired Again",
          "bn": "ঔদ্ধত্য আর বিপর্যয়, আবারও জোড়ায়"
        },
        "p": [
          {
            "en": "Several verses keep company with this one. 28:4 says of Pharaoh that he exalted himself in the land and that he was one of the corrupters, the same two steps as 89:11 and 89:12, told of one man. 28:83 promises the home of the Hereafter to those who seek neither exaltation in the earth nor corruption, so the pair becomes a description of the saved. 29:40 tells how each was seized for his sin, by a storm of stones, a blast, the swallowing earth and drowning, close to how at-Tabari unpacks the whip.",
            "bn": "কয়েকটি আয়াত এ আয়াতের পাশে এসে দাঁড়ায়। ২৮:৪ আয়াত ফেরাউন সম্পর্কে বলে, সে দেশে উদ্ধত হয়ে উঠেছিল এবং সে ছিল ফাসাদ সৃষ্টিকারীদের একজন। ৮৯:১১ ও ৮৯:১২ আয়াতের সেই দুই ধাপই, এবার একজন মানুষের গল্পে। ২৮:৮৩ আয়াত আখিরাতের ঘরের প্রতিশ্রুতি দেয় তাদের, যারা পৃথিবীতে ঔদ্ধত্যও চায় না, বিপর্যয়ও না। জোড়াটি সেখানে হয়ে যায় মুক্তিপ্রাপ্তদের পরিচয়। ২৯:৪০ আয়াত জানায়, প্রত্যেককে তার গুনাহর কারণে পাকড়াও করা হয়েছিল: পাথরের ঝড়ে, বিকট আওয়াজে, ভূগর্ভে ধসিয়ে আর ডুবিয়ে। তাবারী চাবুকের ব্যাখ্যা যেভাবে খুলেছেন, তার সঙ্গে এর মিল আছে।"
          },
          {
            "en": "54:42, said of the people of Pharaoh, speaks of them being seized with the seizure of the Mighty, the Able, the very phrase al-Muyassar and as-Sa'di use on 89:14. And 30:41 widens the frame: corruption has appeared on land and sea because of what people's hands have earned, so that they may taste some of what they did and perhaps return. That last clause is the door these verses leave open for the reader, who is still alive and still able to turn back.",
            "bn": "৫৪:৪২ আয়াত ফেরাউনের লোকদের প্রসঙ্গে বলে, তাদের পাকড়াও করা হয়েছিল মহাপরাক্রমশালী, সর্বশক্তিমানের পাকড়াওয়ে। ৮৯:১৪ আয়াতের ব্যাখ্যায় মুয়াসসার ও সা'দী ঠিক এই কথাটিই ব্যবহার করেন। আর ৩০:৪১ আয়াত চোখের সামনে আরও বড় ছবি মেলে ধরে: মানুষের হাতের কামাইয়ের কারণে জলে-স্থলে বিপর্যয় ছড়িয়ে পড়েছে, যাতে তারা নিজেদের কিছু কাজের স্বাদ পায় আর হয়তো ফিরে আসে। শেষ কথাটাই সেই দরজা, যা এ আয়াতগুলো পাঠকের জন্য খোলা রাখে। পাঠক এখনো বেঁচে আছেন, এখনো ফিরতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Story, Not Our Verdict",
          "bn": "তাদের কাহিনি, আমাদের রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verses describe what the text describes: 'Ad, Thamud and Pharaoh, peoples the Qur'an names, their overstepping and their end. They license nothing against any living person or community. They give no one standing to name a state, a nation or a group of today as the heirs of Pharaoh or as the corrupters of this verse, or to read a disaster that strikes any people as Allah's whip upon them. That verdict was Allah's, over peoples whose record He Himself recited.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো শুধু সেটুকুই বলে, যা কুরআনে আছে: ‘আদ, সামূদ আর ফেরাউন, যাদের নাম কুরআন নিজে নিয়েছে, তাদের সীমালঙ্ঘন আর তাদের পরিণতি। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো রাষ্ট্র, জাতি বা দলকে ফেরাউনের উত্তরসূরি কিংবা এ আয়াতের ফাসাদকারী বলে দাগানোর অধিকার কাউকে দেয় না। কোনো জনপদে বিপদ এলে সেটাকে তাদের উপর আল্লাহর চাবুক বলে রায় দেওয়ার অধিকারও না। সে রায় ছিল আল্লাহর, সেই জাতিগুলোর উপর, যাদের ইতিহাস তিনি নিজেই শুনিয়েছেন।"
          },
          {
            "en": "So the verse turns back on the reader. Aktharu describes harm that was made much of, added to. In an ordinary week that can be a small dishonesty in an account, a harsh word repeated at home until it is the tone of the house, a rumour forwarded because it was easy. The answer the verse suggests runs the other way: name the limit, stop adding to the harm, and repair what has already spread, before a respite is mistaken for permission.",
            "bn": "তাই আয়াতের মুখ ঘুরে যায় পাঠকের দিকে। আকসারূ শব্দে আছে এমন ক্ষতি, যাকে বাড়িয়ে তোলা হয়েছে, একটার উপর আরেকটা চাপানো হয়েছে। সাধারণ একটা সপ্তাহে তা হতে পারে হিসাবের খাতায় ছোট্ট একটা অসততা। হতে পারে ঘরে বারবার বলা কড়া কথা, যা একসময় পুরো সংসারের সুর হয়ে যায়। হতে পারে সহজ ছিল বলে কোনো গুজব আরেকজনকে পাঠিয়ে দেওয়া। আয়াত যে পথ দেখায় তা উল্টো দিকে। সীমাটার নাম দিন, ক্ষতিতে আর কিছু যোগ করবেন না, আর যা ছড়িয়ে গেছে তা মেরামত করুন। অবকাশকে অনুমতি ভেবে ভুল করার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer to Stop Adding",
          "bn": "আর না বাড়ানোর দোয়া"
        },
        "p": [
          {
            "en": "The Qur'an records a prayer in this very vocabulary. Lut (AS), facing his people, said in 29:30: rabbi-nsurni 'ala al-qawmi al-mufsidin, my Lord, support me against the people who spread corruption. Beside it, a supplication in the verse's own words, composed here and not taken from the Sunnah: O Allah, do not let me be among those who overstep and add to corruption; let me not mistake Your respite for Your neglect; and make me among those who put right what they have spoiled.",
            "bn": "কুরআন ঠিক এই শব্দভাণ্ডারেই একটি দোয়া সংরক্ষণ করেছে। লূত (আঃ) নিজের জাতির মুখোমুখি দাঁড়িয়ে ২৯:৩০ আয়াতে বলেছিলেন: রব্বিনসুরনী আলাল কাওমিল মুফসিদীন, হে আমার রব, ফাসাদ সৃষ্টিকারী জাতির বিরুদ্ধে আমাকে সাহায্য করুন। তার পাশে আয়াতের নিজের শব্দ দিয়ে একটি দোয়া, যা এখানে রচিত, সুন্নাহ থেকে নেওয়া নয়: হে আল্লাহ, যারা সীমা ছাড়ায় আর বিপর্যয় বাড়ায়, আমাকে তাদের দলে রাখবেন না। আপনার অবকাশকে আপনার উদাসীনতা ভাবার ভুল থেকে আমাকে বাঁচান। আর যা নষ্ট করেছি, তা মেরামত করে যারা, আমাকে তাদের একজন করুন।"
          },
          {
            "en": "Questions to carry from these three words. Which limit have I crossed so often that I no longer feel it? Whose life carries the cost of a habit I have stopped calling a fault? When the wrong I hear about is far away, do I look as hard at the harm within my own reach? And if my Lord is truly at the lookout on every road, which road would I walk differently tomorrow, and what would I go back to put right?",
            "bn": "এই তিনটি শব্দ থেকে সঙ্গে নেওয়ার মতো কিছু প্রশ্ন। কোন সীমা এতবার পেরিয়েছি যে এখন আর টেরই পাই না? আমার কোন অভ্যাসকে আর দোষ বলি না, অথচ তার দাম চুকাচ্ছে অন্য কারও জীবন? দূরের অন্যায়ের খবর শুনলে যতটা মন দিই, নিজের নাগালের ক্ষতির দিকে কি ততটাই তাকাই? আর আমার রব যদি সত্যিই প্রতিটি পথে পাহারায় থাকেন, তবে কাল কোন পথে অন্যভাবে হাঁটব? কোন জিনিস মেরামত করতে আবার ফিরে যাব?"
          }
        ]
      }
    ]
  },
  "89:14": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Whip",
          "bn": "চাবুকের পরে তিন শব্দ"
        },
        "p": [
          {
            "en": "Inna rabbaka la-bil-mirsad: indeed your Lord is at the lookout. Three Arabic words close the account of 'Ad, Thamud and Pharaoh, and they come straight after the whip of 89:13. The same words, your Lord, stand in both verses: the One who poured out the punishment is the One who keeps watch. The reflection on 89:12 already treats the word mirsad, its root, and the readings of it as a road or a place of watching. This article does not repeat them, and turns to what the commentaries add on this verse itself.",
            "bn": "ইন্না রাব্বাকা লাবিল মিরসাদ: নিশ্চয়ই তোমার রব ঘাঁটিতে ওত পেতে আছেন। আরবি তিনটি শব্দে আদ, সামূদ আর ফেরাউনের বিবরণ শেষ হয়, আর তা আসে ঠিক ৮৯:১৩ আয়াতের চাবুকের পরেই। দুই আয়াতেই একই সম্বোধন, তোমার রব। যিনি শাস্তি ঢেলে দিলেন, পাহারাও তিনিই দিচ্ছেন। মিরসাদ শব্দ, তার ধাতু, আর একে পথ বা পাহারার জায়গা হিসেবে পড়ার মতগুলো ৮৯:১২ আয়াতের আলোচনায় এসে গেছে। এখানে সেগুলোর পুনরাবৃত্তি নেই। এ লেখা দেখবে, এই আয়াতেই তাফসীরগুলো নতুন কী যোগ করে।"
          },
          {
            "en": "At-Tabari opens with his own reading, and it is addressed to the Prophet ﷺ. Your Lord, O Muhammad, he paraphrases, is at the lookout for these peoples whose stories I have told you, and for their like among the people of disbelief. He watches them by their deeds in this world and in the next, on the bridges of Hell, so that He may cast them into it in heaps when they arrive there on the Day of Resurrection. On his reading the watch spans both lives and ends at a crossing.",
            "bn": "তাবারী শুরু করেন নিজের ব্যাখ্যা দিয়ে, আর সে ব্যাখ্যায় সম্বোধন নবী ﷺ-কে। তাঁর ভাষায় কথাটা এমন: হে মুহাম্মাদ, যাদের কাহিনি আমি তোমাকে শোনালাম, আর কুফরের পথে তাদের মতো যারা, তোমার রব তাদের জন্য ঘাঁটিতে ওত পেতে আছেন। দুনিয়াতেও তিনি তাদের আমল দেখে রাখছেন, আখিরাতেও, জাহান্নামের সাঁকোগুলোর উপর। কিয়ামতের দিন তারা সেখানে পৌঁছালে তিনি তাদের স্তূপ করে তাতে ফেলবেন। তাবারীর পাঠে এ পাহারা দুই জীবন জুড়ে, আর তার শেষ এক পারাপারের মুখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing, or Lying in Wait",
          "bn": "দেখা, নাকি ওত পেতে থাকা"
        },
        "p": [
          {
            "en": "Then at-Tabari says plainly that the people of interpretation differed over the phrase. Some took la-bil-mirsad to mean that He is where He sees and hears, and for this he gives Ibn 'Abbas (RA), through his chain, in two words: He sees and hears. Others said it means He keeps a lookout for the people of wrong. The difference is real. The first reading speaks of a knowledge that misses nothing; the second speaks of a reckoning lying in wait for those who do injustice.",
            "bn": "এরপর তাবারী সোজাসুজি জানান, এ বাক্যের ব্যাখ্যায় মুফাসসিরদের মধ্যে মতভেদ আছে। একদল বলেন, লাবিল মিরসাদ মানে তিনি এমন জায়গায় আছেন যেখান থেকে দেখেন ও শোনেন। এ মতের পক্ষে তিনি নিজের সনদে ইবন আব্বাস (রাঃ)-এর দুই শব্দের ব্যাখ্যা আনেন: তিনি দেখেন ও শোনেন। আরেক দল বলেন, এর মানে তিনি জালিমদের জন্য ঘাঁটি পেতে আছেন। পার্থক্যটা আসল। প্রথম মতে কথা এমন জ্ঞানের, যার চোখ এড়িয়ে কিছু যায় না। দ্বিতীয় মতে কথা এমন হিসাবের, যা জুলুমকারীদের জন্য অপেক্ষা করছে।"
          },
          {
            "en": "For the second reading at-Tabari cites a report from ad-Dahhak, through Juwaybir, describing a scene on the Day of Resurrection in which no one who has wronged another passes on. It is a Successor's report that carries words ascribed to Allah, and at-Tabari gives it no grading, so it is mentioned here only, not quoted, and nothing is built on it. He lists the two readings side by side and does not weigh them in this passage. His last report is from al-Hasan: a lookout over the deeds of the children of Adam.",
            "bn": "দ্বিতীয় মতের পক্ষে তাবারী জুওয়াইবিরের সূত্রে দাহহাকের একটি বর্ণনা আনেন। তাতে কিয়ামতের দিনের এমন এক দৃশ্যের কথা আছে, যেখানে অন্যের উপর জুলুম করে কেউ পার পায় না। এটি একজন তাবিঈর বর্ণনা, তাতে আল্লাহর দিকে সম্পর্কিত কথা আছে, আর তাবারী এর কোনো মান উল্লেখ করেননি। তাই এখানে শুধু উল্লেখ করা হলো, উদ্ধৃতি দেওয়া হলো না, এর উপর কিছু দাঁড় করানোও হলো না। এই আলোচনায় তাবারী দুই মত পাশাপাশি রাখেন, কোনোটিকে অগ্রাধিকার দেন না। তাঁর শেষ বর্ণনা হাসানের: আদম সন্তানের আমলের উপর এক পাহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Words, Whispers and Secrets",
          "bn": "কথা, কানাকানি আর গোপন কাজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports the same words of Ibn 'Abbas, hears and sees, and adds a judgement of his own: this is a good saying. He hears their words and their secret talk, and He sees, that is, He knows their deeds and their secrets, and so He repays each according to his deed. The gloss widens the verse from the tyrants of the passage to every speaker and every hidden act. Nothing said under the breath and nothing done behind a closed door falls outside it.",
            "bn": "কুরতুবীও ইবন আব্বাস (রাঃ)-এর সেই কথা আনেন, তিনি শোনেন ও দেখেন। তারপর নিজের মত জুড়ে দেন: এটি উত্তম ব্যাখ্যা। তিনি তাদের কথাও শোনেন, কানাকানিও শোনেন। আর দেখেন মানে, তাদের আমল ও গোপন বিষয় তিনি জানেন, তাই প্রত্যেককে তার আমল অনুযায়ী প্রতিদান দেন। এ ব্যাখ্যায় আয়াতটি আর শুধু ওই জালিমদের মধ্যে আটকে থাকে না, পৌঁছে যায় প্রত্যেক বক্তা আর প্রত্যেক গোপন কাজ পর্যন্ত। ফিসফিস করে বলা কথা কিংবা বন্ধ দরজার আড়ালে করা কাজ, কিছুই এর বাইরে নয়।"
          },
          {
            "en": "Ibn Kathir explains the same words of Ibn 'Abbas: He watches His creation in what they do. Then he looks ahead. All creatures will be presented to Him, and He will judge among them by His justice and give each what he deserves. Al-Baghawi records a further reading under it was said: creation returns to His judgment and His command, and to Him is their final destination. On these glosses the lookout is less a place on a road than the end that every road reaches.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ)-এর ওই কথার ব্যাখ্যা দেন এভাবে: সৃষ্টি যা করে, তিনি তার উপর নজর রাখেন। তারপর তিনি সামনের দিকে তাকান। সব সৃষ্টিকে তাঁর সামনে হাজির করা হবে, তিনি ন্যায়বিচারে তাদের মীমাংসা করবেন, আর যার যা প্রাপ্য তাকে তা-ই দেবেন। বাগাভী 'বলা হয়েছে' বলে আরেকটি মত আনেন: সৃষ্টির প্রত্যাবর্তন তাঁরই বিচার ও আদেশের দিকে, আর শেষ গন্তব্যও তাঁরই কাছে। এসব ব্যাখ্যায় ঘাঁটিটা কোনো এক পথের এক জায়গা কম, বরং সেই শেষ বিন্দু, যেখানে সব পথ গিয়ে মেলে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the practical conclusion. Allah is ever watching and observing their movements and activities, so no one should think he could escape His punishment, since all are under His authority and power and He may administer it whenever He wills. Read together, the commentators move from hearing to seeing to judging: first a word, then a deed, then a verdict that no one can step around.",
            "bn": "মাআরিফুল কুরআন এখান থেকে কাজের কথাটা বের করে আনে। আল্লাহ সারাক্ষণ তাদের চলাফেরা আর কাজকর্ম দেখছেন। কাজেই কেউ যেন না ভাবে যে তাঁর শাস্তি এড়িয়ে যেতে পারবে। সবাই তাঁর কর্তৃত্ব ও ক্ষমতার অধীন, আর তিনি যখন চান শাস্তি দিতে পারেন। মুফাসসিরদের কথা একসঙ্গে পড়লে একটা ধারা চোখে পড়ে: শোনা, তারপর দেখা, তারপর বিচার। আগে কথা, তারপর আমল, শেষে এমন রায়, যা পাশ কাটিয়ে যাওয়ার উপায় কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bridges Named in the Reports",
          "bn": "বর্ণনায় সাঁকোর কথা"
        },
        "p": [
          {
            "en": "Several commentators relay reports that picture the lookout as crossings over Hell. In the commentaries read for this verse none of them is attributed to the Prophet ﷺ; each belongs to the person it is told from, and their numbers differ. At-Tabari gives 'Amr ibn Qays, who says it reached him that Hell has three bridges: one with the trust on it, which says, Lord, this one was trustworthy, Lord, this one betrayed; one with kinship, which says, this one joined, this one cut; and one on which is the Lord.",
            "bn": "কয়েকজন মুফাসসির এমন কিছু বর্ণনা আনেন, যেখানে এই ঘাঁটিকে দেখানো হয়েছে জাহান্নামের উপরের পারাপার হিসেবে। এ আয়াতের জন্য পড়া তাফসীরগুলোতে এর কোনোটিই নবী ﷺ-এর দিকে সম্পর্কিত নয়। প্রতিটি বর্ণনা যার কাছ থেকে এসেছে তারই কথা, আর সাঁকোর সংখ্যাও এক নয়। তাবারী আমর ইবন কায়সের কথা আনেন। তিনি বলেন, তাঁর কাছে খবর পৌঁছেছে যে জাহান্নামের উপর তিনটি সাঁকো। একটিতে আমানত, যা বলে: হে রব, এ লোক আমানতদার, হে রব, এ লোক খেয়ানতকারী। আরেকটিতে আত্মীয়তা, যা বলে: এ সম্পর্ক রেখেছে, এ ছিন্ন করেছে। আর একটির উপর রব।"
          },
          {
            "en": "At-Tabari also gives Sufyan with three bridges. In his text the first holds mercy; al-Qurtubi, quoting ath-Thawri, gives kinship in its place, beside trust and the Lord. Al-Qurtubi relays, through ad-Dahhak from Ibn 'Abbas, a report of seven bridges. A person is asked at each in turn about faith, prayer, zakat, the fast of Ramadan, Hajj and 'Umra, and the ties of kinship, and at the last about wrongs done to others, while a caller summons anyone owed a wrong to come and take his due.",
            "bn": "তাবারী সুফইয়ানের সূত্রেও তিনটি সাঁকোর কথা আনেন। তাঁর পাঠে প্রথম সাঁকোয় রহমত। কুরতুবী সাওরীর যে বক্তব্য উদ্ধৃত করেন, সেখানে রহমতের জায়গায় আত্মীয়তা, সঙ্গে আমানত আর রব। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে সাতটি সাঁকোর একটি বর্ণনাও আনেন। প্রতিটিতে মানুষকে পালাক্রমে জিজ্ঞেস করা হবে ঈমান, নামাজ, যাকাত, রমজানের রোজা, হজ ও উমরা, আর আত্মীয়তার সম্পর্ক নিয়ে। শেষ সাঁকোয় প্রশ্ন অন্যের উপর করা জুলুম নিয়ে। তখন একজন ঘোষক ডাকবে: যার কোনো পাওনা জুলুম আছে, সে এসে তার হক বুঝে নিক।"
          },
          {
            "en": "Ibn Kathir relays from Ibn Abi Hatim a sermon of Ayfa' ibn 'Abd al-Kala'i, who spoke of seven bridges with the Sirat over them. At the first the creatures are held, with the words of 37:24, stop them, they are to be questioned, and asked about prayer; at the second about the trust, how they fulfilled or betrayed it; at the third about kinship, which pleads that whoever joins it be joined and whoever cuts it be cut. Ibn Kathir notes that Ibn Abi Hatim gave the report this far and did not complete it.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে আয়ফা ইবন আব্দ আল-কালাঈর একটি ওয়াজ আনেন। তিনি সাতটি সাঁকোর কথা বলেছিলেন, যেগুলোর উপর দিয়ে গেছে সিরাত। প্রথম সাঁকোয় সৃষ্টিকে আটকানো হবে, ৩৭:২৪ আয়াতের ভাষায়: তাদের থামাও, তাদের জিজ্ঞাসা করা হবে। সেখানে প্রশ্ন নামাজ নিয়ে। দ্বিতীয়টিতে আমানত নিয়ে, তারা তা কীভাবে আদায় করেছে বা খেয়ানত করেছে। তৃতীয়টিতে আত্মীয়তা নিয়ে, আর আত্মীয়তা তখন মিনতি করবে: যে আমাকে জুড়ে রেখেছে তাকে জুড়ে দাও, যে ছিন্ন করেছে তাকে ছিন্ন করো। ইবন কাসীর জানান, ইবন আবী হাতিম বর্ণনাটি এ পর্যন্তই এনেছেন, পুরোটা দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Held at Their Owners' Word",
          "bn": "যার কথা, তারই কাছে রাখা"
        },
        "p": [
          {
            "en": "What can these reports carry? They share a picture: the reckoning is a crossing, and what is asked about there reaches far beyond the deeds of 'Ad and Pharaoh. Yet they disagree on the number of bridges, on their order and on what stands on each, and in the commentaries read none is the Prophet's ﷺ own word. They are kept here as their owners' words, not as a map of the Hereafter. Where they meet, on trust, kinship and wrongs, sound narrations speak too, and the next sections turn to those.",
            "bn": "এসব বর্ণনা কতটা ভার বইতে পারে? একটা ছবিতে তারা একমত: হিসাব মানে এক পারাপার, আর সেখানে যা জিজ্ঞেস করা হবে, তা আদ আর ফেরাউনের কাজের সীমা ছাড়িয়ে অনেক দূর যায়। তবু সাঁকোর সংখ্যা, তাদের ক্রম, কোনটির উপর কী থাকবে, এসব নিয়ে তারা একমত নয়। পড়া তাফসীরগুলোতে এর কোনোটিই নবী ﷺ-এর নিজের কথা নয়। তাই এখানে এগুলো যার যার কথা হিসেবেই রইল, আখিরাতের মানচিত্র হিসেবে নয়। আমানত, আত্মীয়তা আর জুলুম, যেখানে বর্ণনাগুলো মেলে, সেখানে সহীহ হাদীসও কথা বলে। পরের অংশগুলো সেদিকে যাবে।"
          },
          {
            "en": "One phrase needs care. 'Amr ibn Qays and Sufyan speak of a bridge on which is the Lord. Al-Qurtubi, after Sufyan's version, glosses it in his own voice: that is, His wisdom, His will and His command, and Allah knows best. This article reports that gloss as his, and takes no side in questions about the divine attributes. The words of the reports remain their narrators', and the verse itself says only what it says: your Lord is at the lookout.",
            "bn": "একটি কথায় সাবধান থাকা দরকার। আমর ইবন কায়স আর সুফইয়ান এমন এক সাঁকোর কথা বলেন, যার উপর রব। সুফইয়ানের বর্ণনার পর কুরতুবী নিজের পক্ষ থেকে ব্যাখ্যা দেন: অর্থাৎ তাঁর হিকমত, তাঁর ইচ্ছা ও তাঁর আদেশ, আর আল্লাহই ভালো জানেন। এ লেখা ব্যাখ্যাটি কুরতুবীর বলেই উল্লেখ করছে। আল্লাহর গুণাবলি নিয়ে কোনো বিতর্কে পক্ষ নিচ্ছে না। বর্ণনার ভাষা বর্ণনাকারীদেরই। আর আয়াত নিজে যা বলে, শুধু সেটুকুই: তোমার রব ঘাঁটিতে ওত পেতে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bridge Where Wrongs Are Settled",
          "bn": "যে সাঁকোয় জুলুমের হিসাব মেটে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. The one narration raised to the Prophet ﷺ that Ibn Kathir relays here, through Mu'adh (RA), he himself calls very gharib; Ibn Abi Hatim, who transmits it, says two of its narrators are unknown and its chain to Mu'adh is broken. It is discussed under 89:12 and only mentioned here. A sound general narration, which no commentator here attaches to this verse, speaks to the theme of wrongs that do not slip past.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। মুআয (রাঃ)-এর সূত্রে নবী ﷺ-এর দিকে সম্পর্কিত যে একটি বর্ণনা ইবন কাসীর এখানে আনেন, তিনি নিজেই সেটিকে অত্যন্ত গরীব বলেছেন। বর্ণনাকারী ইবন আবী হাতিম জানান, এর দুজন রাবী অজ্ঞাত, আর মুআয পর্যন্ত সনদ বিচ্ছিন্ন। ৮৯:১২ আয়াতের আলোচনায় এর কথা এসেছে, এখানে শুধু উল্লেখ। তবে একটি সহীহ সাধারণ হাদীস আছে, যা এখানকার কোনো মুফাসসির এ আয়াতের সঙ্গে যুক্ত করেননি। জুলুম যে পার পায় না, সে কথাই তাতে আছে।"
          },
          {
            "en": "Al-Bukhari records from Abu Sa'id al-Khudri (RA) that the Messenger of Allah ﷺ said: When the believers pass safely over (the bridge across) Hell, they will be stopped at a bridge in between Hell and Paradise where they will retaliate upon each other for the injustices done among them in the world, and when they get purified of all their sins, they will be admitted into Paradise. By Him in Whose Hands the life of Muhammad is everybody will recognize his dwelling in Paradise better than he recognizes his dwelling in this world. It is in al-Bukhari's Sahih, number 2440.",
            "bn": "বুখারী আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: মুমিনরা যখন জাহান্নাম থেকে নিস্তার পাবে, তখন তাদের জান্নাত ও জাহান্নামের মাঝখানে এক সাঁকোয় আটকে রাখা হবে। দুনিয়াতে তাদের মধ্যে যেসব জুলুম ঘটেছিল, সেখানে তারা একে অন্যের কাছ থেকে তার বদলা নেবে। যখন তারা পরিচ্ছন্ন ও পরিশুদ্ধ হবে, তখন তাদের জান্নাতে প্রবেশের অনুমতি দেওয়া হবে। যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর শপথ, দুনিয়ায় নিজের ঘর সে যতটা চিনত, জান্নাতে নিজের বাসস্থান তার চেয়েও ভালো চিনবে। হাদীসটি সহীহ বুখারীতে, নম্বর ২৪৪০।"
          },
          {
            "en": "The narration concerns believers, and it does not explain this verse. What it shows, in sound wording, is that wrongs between people are not simply dropped, even for those who have already crossed. The last bridge in the report al-Qurtubi relays, and the second reading in at-Tabari, look at the same thing from the commentators' side. The practical point lies close at hand: a debt, a slander or a harsh word owed to someone is better settled in this world, while settling it is still in our hands.",
            "bn": "হাদীসটি মুমিনদের নিয়ে, আর এটি এ আয়াতের ব্যাখ্যা নয়। তবে সহীহ ভাষায় এটুকু দেখায় যে মানুষের মধ্যকার জুলুম এমনি এমনি মাফ হয়ে যায় না, যারা পার হয়ে গেছে তাদের বেলাতেও না। কুরতুবীর আনা বর্ণনার শেষ সাঁকো আর তাবারীর উল্লেখ করা দ্বিতীয় মত, মুফাসসিরদের দিক থেকে একই বিষয়ের দিকে তাকায়। কাজের কথাটা হাতের কাছেই। কারও কাছে ঋণ, কারও নামে অপবাদ, কাউকে বলা কটু কথা, এসবের হিসাব দুনিয়াতেই মিটিয়ে ফেলা ভালো, যতক্ষণ তা আমাদের হাতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tie That Pleads",
          "bn": "আত্মীয়তার আকুতি"
        },
        "p": [
          {
            "en": "Kinship stands on a bridge in every one of these reports, in Sufyan's only as al-Qurtubi gives it, and in Ayfa''s sermon it speaks, asking that whoever joins it be joined and whoever cuts it be cut. That is a Successor's sermon. A sound narration, not attached to this verse by any commentator here, gives words close to it from the Prophet ﷺ. Muslim records from 'A'isha (RA) that the Messenger of Allah ﷺ said: The tie of kinship is suspended to the Throne and says: He who unites me Allah would unite him and he who severed me Allah would sever him. It is in Muslim's Sahih, number 2555.",
            "bn": "এই সবকটি বর্ণনাতেই কোনো এক সাঁকোয় আত্মীয়তা আছে, সুফইয়ানের বর্ণনায় অবশ্য শুধু কুরতুবীর পাঠে। আয়ফার ওয়াজে আত্মীয়তা নিজেই কথা বলে, মিনতি করে যে তাকে যে জুড়ে রাখে তাকে যেন জুড়ে দেওয়া হয়, আর যে ছিন্ন করে তাকে যেন ছিন্ন করা হয়। সেটি একজন তাবিঈর ওয়াজ। একটি সহীহ হাদীসে নবী ﷺ থেকে কাছাকাছি কথা এসেছে, যদিও এখানকার কোনো মুফাসসির সেটিকে এ আয়াতের সঙ্গে যুক্ত করেননি। মুসলিম আয়েশা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আত্মীয়তা আরশের সঙ্গে ঝুলে আছে, আর বলে, যে আমাকে জুড়ে রাখে আল্লাহ তাকে জুড়ে রাখবেন, যে আমাকে ছিন্ন করে আল্লাহ তাকে ছিন্ন করবেন। হাদীসটি সহীহ মুসলিমে, নম্বর ২৫৫৫।"
          },
          {
            "en": "Trust and kinship are the two things on which 'Amr ibn Qays's report and Sufyan's, in al-Qurtubi's text, agree. Neither is a ritual act; both are what passes between people. The lookout of this verse, then, watches more than a pharaoh's armies. It watches the money held for someone else, the secret kept or spread, the sister not called for a year, the uncle quietly left off the guest list. Those are roads every reader walks this week, and each of them runs past the lookout.",
            "bn": "আমর ইবন কায়সের বর্ণনা আর কুরতুবীর পাঠে সুফইয়ানের বর্ণনা, দুটোই দুটি বিষয়ে একমত: আমানত আর আত্মীয়তা। কোনোটিই আনুষ্ঠানিক ইবাদত নয়, দুটোই মানুষে মানুষে লেনদেনের ব্যাপার। তাহলে এ আয়াতের পাহারা শুধু ফেরাউনের সেনাবাহিনীর উপর নয়। অন্যের রেখে যাওয়া টাকা, রাখা বা ফাঁস করে দেওয়া গোপন কথা, এক বছর ধরে ফোন না করা বোন, দাওয়াতের তালিকা থেকে চুপচাপ বাদ পড়া চাচা, সবকিছুর উপরেই সে পাহারা। এসব পথে প্রত্যেক পাঠক এ সপ্তাহেই হাঁটেন, আর প্রতিটি পথই যায় সেই ঘাঁটির সামনে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lookout Is His, Not Ours",
          "bn": "পাহারা তাঁর, আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: 'Ad, Thamud and Pharaoh, and in at-Tabari's words their like among the people of disbelief, whose stories the Qur'an itself told. It licenses nothing against any living person or community. It gives no one standing to declare a neighbour, a nation or a ruler of today to be the ones being watched for, or to read a disaster that strikes others as this verse fulfilled. Allah is at the lookout; the reader is not.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেটুকুই বর্ণনা করে, যা তার ভাষায় আছে: আদ, সামূদ আর ফেরাউন, আর তাবারীর ভাষায় কুফরের পথে তাদের মতো যারা, যাদের কাহিনি কুরআন নিজেই শুনিয়েছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কোনো প্রতিবেশী, জাতি বা আজকের কোনো শাসককে এর লক্ষ্য বলে ঘোষণা করার অধিকার কাউকে দেয় না। অন্যের উপর নেমে আসা বিপদকে এ আয়াতের বাস্তবায়ন বলে পড়ারও অধিকার দেয় না। ঘাঁটিতে আছেন আল্লাহ, পাঠক নয়।"
          },
          {
            "en": "Al-Qurtubi tells of two people who spoke this verse. A Bedouin, asked where his Lord was, answered with it: at the lookout. And 'Amr ibn 'Ubayd recited the surah before the caliph al-Mansur and, on reaching this verse, added: O Abu Ja'far. Al-Qurtubi quotes az-Zamakhshari, who reads the address as a pointed warning and praises it. These are anecdotes, kept as al-Qurtubi tells them. They are not a pattern for confronting anyone today, and the verse is read here for the self.",
            "bn": "কুরতুবী দুজন মানুষের কথা বলেন, যারা এ আয়াত মুখে এনেছিলেন। এক বেদুইনকে জিজ্ঞেস করা হয়েছিল, তোমার রব কোথায়? তিনি এ আয়াতের ভাষাতেই উত্তর দিয়েছিলেন: ঘাঁটিতে। আর আমর ইবন উবাইদ খলিফা মানসূরের সামনে সূরাটি পড়ছিলেন, এ আয়াতে পৌঁছে যোগ করেছিলেন: হে আবু জাফর। কুরতুবী যামাখশারীর মন্তব্য উদ্ধৃত করেন, যিনি এ সম্বোধনকে ইঙ্গিতপূর্ণ সতর্কবাণী হিসেবে পড়েন আর তার প্রশংসা করেন। এগুলো ঘটনা, কুরতুবী যেভাবে বলেছেন সেভাবেই রাখা হলো। আজ কারও মুখোমুখি হওয়ার নমুনা এগুলো নয়। এখানে আয়াতটি পড়া হচ্ছে নিজের জন্য।"
          },
          {
            "en": "Read for the self, the verse asks something modest. The verses after it, 89:15 and 89:16, turn to a person who takes ease and hardship as his Lord's verdict on him, and they are left for their own pages. Until the crossing, each day is a road that runs past Him who hears and sees. Keep the trust you were handed, reach again for the relative you let drop, and return what you owe to others while returning it is still easy.",
            "bn": "নিজের জন্য পড়লে আয়াতটি খুব বড় কিছু চায় না। পরের দুই আয়াত, ৮৯:১৫ ও ৮৯:১৬, এমন মানুষের কথা বলে, যে সচ্ছলতা আর অভাবকে নিজের ব্যাপারে রবের রায় বলে ধরে নেয়। সে আলোচনা তাদের নিজস্ব পাতার জন্য রইল। পারাপারের দিন পর্যন্ত প্রতিটি দিন এমন এক পথ, যা যায় সেই সত্তার সামনে দিয়ে, যিনি শোনেন ও দেখেন। যে আমানত হাতে পেয়েছেন তা রক্ষা করুন। যে আত্মীয়কে হাতছাড়া করেছেন, আবার তার দিকে হাত বাড়ান। অন্যের যা পাওনা, ফিরিয়ে দিন, যতক্ষণ ফিরিয়ে দেওয়া সহজ।"
          }
        ]
      }
    ]
  },
  "89:16": {
    "sections": [
      {
        "h": {
          "en": "Ten Words Answering Plenty",
          "bn": "প্রাচুর্যের জবাবে দশ শব্দ"
        },
        "p": [
          {
            "en": "Wa-amma idha ma btalahu fa-qadara 'alayhi rizqahu fa-yaqulu rabbi ahanan: but when He tests him and restricts his provision, he says, \"My Lord has humiliated me.\" Ten Arabic words, and the second half of a pair. 89:15 opened with fa-amma al-insan: as for man, when his Lord tests him and is generous to him and favours him, he says, \"My Lord has honoured me.\" This verse answers it line for line: the same verb of testing, the same \"he says\", the same opening word, rabbi.",
            "bn": "ওয়া আম্মা ইযা মাবতালাহু ফাকাদারা আলাইহি রিযকাহু ফাইয়াকূলু রাব্বী আহানান: আর যখন তিনি তাকে পরীক্ষা করেন এবং তার রিযক সংকুচিত করেন, তখন সে বলে, 'আমার রব আমাকে লাঞ্ছিত করেছেন।' আরবিতে দশটি শব্দ, আর এটি একটি জোড়ার দ্বিতীয় অর্ধেক। ৮৯:১৫ শুরু হয়েছিল ফাআম্মাল ইনসান দিয়ে: মানুষ এমন যে, তার রব যখন তাকে পরীক্ষা করেন, সম্মান ও অনুগ্রহ দেন, তখন সে বলে, 'আমার রব আমাকে সম্মানিত করেছেন।' এ আয়াত তার জবাব দেয় লাইনে লাইনে মিলিয়ে। সেই একই পরীক্ষার ক্রিয়া, সেই একই 'সে বলে', কথার শুরুতে সেই একই শব্দ, রাব্বী।"
          },
          {
            "en": "What changes is the content of the test and the word at the end. In 89:15 the Lord is named, rabbuhu, his Lord; here the subject of ibtalahu stays in the pronoun, already known from the verse before. Ibn Kathir reads the two as mirror images: likewise on the other side, when He tests him, tries him and narrows his provision, he believes that this is a humiliation for him from Allah.",
            "bn": "বদলায় দুটি জিনিস: পরীক্ষার বিষয় আর শেষের শব্দটি। ৮৯:১৫ আয়াতে রবের নাম স্পষ্ট, রাব্বুহু, তার রব। এখানে ইবতালাহু ক্রিয়ার কর্তা সর্বনামেই থেকে যান, কারণ আগের আয়াত থেকেই তিনি জানা। ইবন কাসীর দুটিকে পড়েন একে অন্যের প্রতিচ্ছবি হিসেবে। তাঁর ভাষায়, অন্য দিকেও একই কথা: আল্লাহ যখন তাকে পরীক্ষা করেন, যাচাই করেন আর রিযক সংকুচিত করেন, সে বিশ্বাস করে বসে যে এটা আল্লাহর পক্ষ থেকে তার অপমান।"
          },
          {
            "en": "The pairing makes a quiet but firm point. The man of 89:15 and the man of 89:16 are the same man, and both of his sentences are about himself. Plenty, to him, meant honour; scarcity meant contempt. Yet the Qur'an named both conditions with one word, a test, before he opened his mouth. His mistake is not that he speaks. It is that he turns an examination into a verdict.",
            "bn": "এই জোড়া এক নিঃশব্দ কিন্তু দৃঢ় কথা বলে যায়। ৮৯:১৫-এর মানুষ আর ৮৯:১৬-এর মানুষ একই লোক, আর তার দুটি বাক্যই নিজেকে নিয়ে। তার কাছে প্রাচুর্য মানে সম্মান, অভাব মানে অবজ্ঞা। অথচ সে মুখ খোলার আগেই কুরআন দুটো অবস্থাকেই এক নামে ডেকেছে: পরীক্ষা। তার ভুল কথা বলায় নয়। ভুল হলো, পরীক্ষাকে সে রায় বানিয়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, and Nothing Over",
          "bn": "যতটুকু লাগে, তার বেশি নয়"
        },
        "p": [
          {
            "en": "Fa-qadara 'alayhi rizqahu. At-Tabari explains: He narrowed his provision and stinted it, so his wealth did not grow and he was not given room. He then cites Ibn Zayd, who glosses qadara in one word: dayyaqahu, He narrowed it. Al-Baghawi gives the same sense. In this light reading, the verb does not say that the provision was cut off. It says that it was measured.",
            "bn": "ফাকাদারা আলাইহি রিযকাহু। তাবারী ব্যাখ্যা করেন: তিনি তার রিযক সংকীর্ণ করলেন, কমিয়ে দিলেন। ফলে তার সম্পদ বাড়ল না, তাকে প্রশস্ততাও দেওয়া হলো না। এরপর তিনি ইবন যায়দের কথা আনেন, যিনি কাদারা শব্দের ব্যাখ্যা দেন এক শব্দে: দাইয়াকাহু, তিনি তা সংকীর্ণ করলেন। বাগাভীও একই অর্থ দেন। হালকা উচ্চারণের এ পাঠে ক্রিয়াটি বলে না যে রিযক বন্ধ করে দেওয়া হয়েছে। বলে, রিযক মেপে দেওয়া হয়েছে।"
          },
          {
            "en": "Al-Qurtubi makes the measuring exact: He narrowed his provision to the measure of al-bulgha, bare sufficiency, enough to get by on. As-Sa'di draws the same picture from the man's side: his provision is narrowed, so that he comes to measure out his food, with nothing of it left over. Neither of them describes starvation. They describe a household where every portion is counted and nothing is spare, which is the life many readers actually live.",
            "bn": "কুরতুবী মাপটা একেবারে নির্দিষ্ট করে দেন: আল্লাহ তার রিযক সংকুচিত করলেন আল-বুলগা পরিমাণে, অর্থাৎ কোনোমতে চলে যাওয়ার মতো যতটুকু লাগে। সা'দী একই ছবি আঁকেন মানুষটির দিক থেকে। তার রিযক এমন সংকীর্ণ হয় যে সে নিজের খাবার মেপে মেপে খায়, কিছুই উদ্বৃত্ত থাকে না। দুজনের কেউই অনাহারের কথা বলছেন না। তাঁরা বলছেন এমন এক সংসারের কথা, যেখানে প্রতিটি লোকমা গোনা, বাড়তি কিছু নেই। অনেক পাঠকের জীবন আসলে এমনই।"
          },
          {
            "en": "That matters for the complaint. The man in this verse has not been left with nothing; he has enough, measured. Al-Baghawi records one further sense under qila, it is said: qadara as qattara, to stint, giving him the measure of what suffices him. Even that reported reading keeps sufficiency inside the verb. What he calls humiliation is, on these readings, a life without margin, not a life without bread.",
            "bn": "অভিযোগের বেলায় এ কথাটা গুরুত্বপূর্ণ। এ আয়াতের মানুষটিকে শূন্য হাতে ফেলে রাখা হয়নি। তার যা লাগে তা আছে, মেপে দেওয়া। বাগাভী 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে আরও একটি অর্থ উল্লেখ করেন: কাদারা মানে কাত্তারা, কম করে দেওয়া, আর তাকে ততটুকু দেওয়া যতটুকুতে তার চলে যায়। এই বর্ণিত অর্থেও ক্রিয়ার ভেতরে যথেষ্টতা থেকে যায়। এসব ব্যাখ্যা অনুযায়ী, যাকে সে লাঞ্ছনা বলছে, তা আসলে টানাটানির জীবন, রুটিহীন জীবন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shadda on the Dal",
          "bn": "দালের উপর তাশদীদ"
        },
        "p": [
          {
            "en": "Readers differed on the verb. At-Tabari reports that the general readers of the garrison cities read it light, fa-qadara, in the sense of stinting, except Abu Ja'far the reader, who read it with a shadda, fa-qaddara. Al-Qurtubi names Ibn 'Amir as the reader of the shadda and calls the two forms two dialects. Al-Baghawi names both Abu Ja'far and Ibn 'Amir for the shadda, the rest light, and also calls them two dialects.",
            "bn": "এই ক্রিয়ার পাঠে কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, বড় বড় শহরের সাধারণ কারীরা একে হালকা পড়েছেন, ফাকাদারা, কম করে দেওয়ার অর্থে। ব্যতিক্রম কারী আবু জা'ফর, তিনি পড়েছেন তাশদীদসহ, ফাকাদ্দারা। কুরতুবী তাশদীদের কারী হিসেবে ইবন আমিরের নাম বলেন, আর দুই রূপকে বলেন দুই আঞ্চলিক ভাষা। বাগাভী তাশদীদের জন্য আবু জা'ফর ও ইবন আমির দুজনেরই নাম নেন, বাকিরা পড়েছেন হালকা। তিনিও একে দুই আঞ্চলিক ভাষা বলেন।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both relay a remark of Abu 'Amr ibn al-'Ala'. At-Tabari introduces it with \"it was mentioned from\"; al-Qurtubi states it as Abu 'Amr's saying. The doubled qaddara, Abu 'Amr says, means that He gives him what suffices him, and had He done that to him, he would not have said, my Lord has humiliated me. His point concerns the complaint itself: someone given exactly enough has no fair ground for it.",
            "bn": "তাবারী ও কুরতুবী দুজনেই আবু আমর ইবনুল আলার একটি মন্তব্য উদ্ধৃত করেন। তাবারী সেটি আনেন 'তাঁর থেকে উল্লেখ করা হয়েছে' বলে, আর কুরতুবী সরাসরি আবু আমরের উক্তি হিসেবে। আবু আমর বলেন, তাশদীদসহ কাদ্দারা মানে আল্লাহ তাকে ততটুকু দেন যতটুকু তার জন্য যথেষ্ট। আর তিনি যদি তার সঙ্গে এমন করতেন, তবে সে বলত না যে আমার রব আমাকে লাঞ্ছিত করেছেন। তাঁর কথার লক্ষ্য অভিযোগটাই। যাকে ঠিক যতটুকু দরকার ততটুকু দেওয়া হয়েছে, অভিযোগের ন্যায্য কারণ তার নেই।"
          },
          {
            "en": "Both scholars choose the light reading, for different reasons. At-Tabari says the right reading with us is the light one, because the authoritative readers agree on it. Al-Qurtubi gives a Qur'anic reason: the light form is preferred because of the words wa-man qudira 'alayhi rizquhu in 65:7, where the same light verb appears. He also records how readers treated the final ya' of akramani and ahanani: some keep it, others drop it, and he notes that the practice is not to depart from the written mushaf.",
            "bn": "দুজনেই হালকা পাঠকে বেছে নেন, তবে কারণ আলাদা। তাবারী বলেন, আমাদের মতে সঠিক পাঠ হালকাটি, কারণ প্রামাণ্য কারীগণ এ পাঠে একমত। কুরতুবী কারণ দেন কুরআন থেকে। হালকা রূপ বেছে নেওয়া হয় ৬৫:৭ আয়াতের ওয়া মান কুদিরা আলাইহি রিযকুহু কথার কারণে, যেখানে একই হালকা ক্রিয়া এসেছে। আকরামানি ও আহানানি শব্দের শেষের ইয়া কারীরা কীভাবে পড়েছেন, কুরতুবী তা-ও লিখে রাখেন। কেউ ইয়াটি রাখেন, কেউ বাদ দেন। আর তিনি মনে করিয়ে দেন, লিখিত মুসহাফের বিরোধিতা না করাই নিয়ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Disgrace by Whose Scale?",
          "bn": "লাঞ্ছনা, কার মাপকাঠিতে?"
        },
        "p": [
          {
            "en": "Rabbi ahanan: my Lord has humiliated me. At-Tabari and al-Baghawi both gloss it as He has abased me with poverty. Al-Qurtubi: He has dealt me contempt. Ibn Kathir says the man believes the narrowing is a humiliation from Allah. The Muyassar adds a verb worth noticing: he supposes that it comes from his own lowliness before Allah, and so he says it. On that reading the sentence rests on a guess.",
            "bn": "রাব্বী আহানান: আমার রব আমাকে লাঞ্ছিত করেছেন। তাবারী আর বাগাভী দুজনেই এর অর্থ করেন, দারিদ্র্য দিয়ে তিনি আমাকে হেয় করেছেন। কুরতুবীর ভাষায়, তিনি আমাকে অবজ্ঞা দিয়েছেন। ইবন কাসীর বলেন, মানুষটা বিশ্বাস করে যে এই সংকোচন আল্লাহর পক্ষ থেকে তার অপমান। মুয়াসসার একটি ক্রিয়া যোগ করে, যা খেয়াল করার মতো: সে ধারণা করে যে আল্লাহর কাছে তার মূল্যহীনতার কারণেই এমন হয়েছে, তাই সে কথাটা বলে। এ ব্যাখ্যায় বাক্যটির ভিত্তি নিছক অনুমান।"
          },
          {
            "en": "Al-Qurtubi names the scale behind the guess. This, he says, describes the disbeliever who does not believe in the resurrection: for him, honour and disgrace lie in a large or a small share of this world. Al-Baghawi says the same in fewer words, adding wealth to the share. For the believer, al-Qurtubi goes on, honour is Allah's granting him obedience and success towards a share in the Hereafter.",
            "bn": "এই অনুমানের পেছনে কোন মাপকাঠি কাজ করে, কুরতুবী তা স্পষ্ট বলে দেন। তাঁর মতে এটি সেই কাফিরের বর্ণনা, যে পুনরুত্থানে বিশ্বাস করে না। তার কাছে সম্মান আর লাঞ্ছনা নির্ভর করে দুনিয়ার ভাগ বেশি না কম, তার উপর। বাগাভী একই কথা বলেন আরও সংক্ষেপে, ভাগের সঙ্গে সম্পদের কথাও জুড়ে দিয়ে। কুরতুবী আরও বলেন, মুমিনের কাছে সম্মান হলো আল্লাহ তাকে আনুগত্য ও তাওফীক দেন, যা আখিরাতের ভাগের দিকে নিয়ে যায়।"
          },
          {
            "en": "Seen this way, the complaint is a sum done in the wrong unit. If the only thing that counts is the size of one's share now, a small share must mean small worth. The verse lets the man say it in full, and leaves the reader to notice that he has spoken of his Lord twice, in two moods, and both times only about what was in his hand.",
            "bn": "এভাবে দেখলে অভিযোগটা যেন ভুল একক দিয়ে কষা একটা অঙ্ক। এখনকার ভাগের আকারই যদি একমাত্র হিসাব হয়, তবে ছোট ভাগ মানেই ছোট মূল্য। আয়াতটি মানুষটিকে তার কথা পুরোটা বলতে দেয়। তারপর পাঠককে খেয়াল করতে দেয় যে সে তার রবের কথা বলেছে দুবার, দুই মেজাজে। আর দুবারই তার কথা শুধু হাতে কী আছে তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Behind the Sentence",
          "bn": "বাক্যের পেছনের মানুষ"
        },
        "p": [
          {
            "en": "Who says this? Al-Qurtubi and al-Baghawi answer first: the disbeliever. Then al-Qurtubi adds a line of his own, marked qultu, I say. Both verses, he writes, describe every disbeliever, and many Muslims think that what Allah gave them is for their honour and merit with Him; in their ignorance some may say, had I not deserved this, Allah would not have given it to me. Likewise, he says, if their provision is stinted, they think it shows their lowliness before Allah.",
            "bn": "কথাটা কে বলে? কুরতুবী আর বাগাভী প্রথমে জবাব দেন: কাফির। এরপর কুরতুবী 'কুলতু', অর্থাৎ 'আমি বলি' চিহ্ন দিয়ে নিজের একটি কথা যোগ করেন। তিনি লেখেন, দুটি আয়াতই প্রত্যেক কাফিরের বর্ণনা। আর বহু মুসলমানও মনে করে, আল্লাহ তাদের যা দিয়েছেন তা তাঁর কাছে তাদের সম্মান ও মর্যাদার কারণে। অজ্ঞতাবশত কেউ কেউ বলেও বসে, আমি এর যোগ্য না হলে আল্লাহ আমাকে এটা দিতেন না। তিনি বলেন, একইভাবে রিযক কমে গেলে তারা ভাবে, এটা আল্লাহর কাছে তাদের মূল্যহীনতার প্রমাণ।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 89:15 and 89:16 together, reaches the same place. The word man, it says, primarily refers to an unbelieving man, but in its general sense may include a Muslim who has the same thought. When provision is curtailed, such people regard it as a curse from Allah and complain that He dishonours them while they deserved honour. It calls it regrettable that many Muslims now fall into similar ideas. Neither source lets a Muslim reader stand outside the verse.",
            "bn": "মাআরিফুল কুরআন ৮৯:১৫ ও ৮৯:১৬ একসঙ্গে আলোচনা করে একই জায়গায় পৌঁছায়। সেখানে বলা হয়েছে, 'মানুষ' শব্দে মূলত অবিশ্বাসী মানুষ বোঝানো হয়েছে। তবে ব্যাপক অর্থে এমন মুসলমানও এর আওতায় আসতে পারে, যার চিন্তা ঠিক একই রকম। রিযক কমে গেলে এরা একে আল্লাহর অভিশাপ ধরে নেয়, আর অভিযোগ করে যে সম্মানের যোগ্য হয়েও তিনি তাদের অসম্মান করছেন। মাআরিফ দুঃখ প্রকাশ করে বলে, আজকাল বহু মুসলমানও এমন ধারণায় পড়ে যায়। দুটি উৎসের কোনোটিই মুসলিম পাঠককে আয়াতের বাইরে দাঁড়াতে দেয় না।"
          },
          {
            "en": "Al-Baghawi also relays, from al-Kalbi and Muqatil, that the verse came down about Umayya ibn Khalaf al-Jumahi. That is the word of two early exegetes, not a confirmed occasion of revelation, and no other fetched source carries it. The verse itself names only al-insan, man. It licenses no verdict on any living person who is poor or who complains, and no judgement on anyone's faith. Its address is to the reader.",
            "bn": "বাগাভী কালবী ও মুকাতিল থেকে আরও বর্ণনা করেন যে আয়াতটি নাযিল হয়েছিল উমাইয়া ইবন খালাফ আল-জুমাহী সম্পর্কে। এটা দুজন প্রাচীন মুফাসসিরের কথা, প্রমাণিত শানে নুযূল নয়। আমাদের সংগ্রহ করা অন্য কোনো উৎসে কথাটি নেই। আয়াত নিজে শুধু আল-ইনসান, মানুষের কথা বলে। এ আয়াত কোনো জীবিত দরিদ্র মানুষ বা অভিযোগকারী সম্পর্কে রায় দেওয়ার অনুমতি দেয় না, কারও ঈমান নিয়েও ফয়সালার অনুমতি দেয় না। আয়াত যাকে সম্বোধন করছে, সে পাঠক নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Never Entered the Count",
          "bn": "যা হিসাবেই ঢোকেনি"
        },
        "p": [
          {
            "en": "At-Tabari adds a clause that turns the verse into an account book. The man says, He has abased me with poverty, and he did not thank Allah for what He had granted him in the soundness of his limbs, and the well-being He had provided in his body. On at-Tabari's reading the complaint is incomplete rather than merely mistaken. A whole column was left out of the sum: everything that was not money.",
            "bn": "তাবারী এমন একটি বাক্য যোগ করেন, যাতে আয়াতটি হয়ে ওঠে হিসাবের খাতা। লোকটা বলে, দারিদ্র্য দিয়ে তিনি আমাকে হেয় করেছেন। অথচ আল্লাহ তাকে যে সুস্থ সবল অঙ্গপ্রত্যঙ্গ দিয়েছেন, শরীরে যে সুস্থতা দিয়েছেন, তার জন্য সে আল্লাহর শোকর করেনি। তাবারীর ব্যাখ্যায় অভিযোগটা শুধু ভুল নয়, অসম্পূর্ণ। যোগফল থেকে আস্ত একটা কলাম বাদ পড়ে গেছে: টাকা ছাড়া আর যা কিছু আছে, সবই।"
          },
          {
            "en": "Then at-Tabari cites Qatadah on the whole verse: ma asra'a kufr ibn Adam, how quick is the kufr of the son of Adam! Qatadah does not gloss the word, and it is left here as he said it. Placed directly after at-Tabari's own clause about thanks left unsaid, the saying sits beside an ingratitude that took only one withheld thing to appear.",
            "bn": "এরপর তাবারী পুরো আয়াত প্রসঙ্গে কাতাদার একটি উক্তি আনেন: মা আসরাআ কুফরা ইবনি আদাম, আদমসন্তানের কুফর কত দ্রুত! কাতাদা শব্দটির ব্যাখ্যা দেননি, তাই এখানেও তাঁর বলা রূপেই রাখা হলো। তবে উক্তিটি বসেছে তাবারীর নিজের সেই বাক্যের ঠিক পরে, যেখানে না-করা শোকরের কথা আছে। ফলে উক্তিটি দাঁড়ায় এমন এক অকৃতজ্ঞতার পাশে, যা প্রকাশ পেতে কেবল একটি জিনিস আটকে যাওয়াই যথেষ্ট ছিল।"
          },
          {
            "en": "This is the verse's most practical edge. A narrowed income is visible, counted and felt every day. Sound hands, sight, sleep and a body that works sit outside the reckoning, because they cost nothing and have always been there. At-Tabari's list is short and physical. It asks whoever complains to count the things he would not sell for the money he lacks.",
            "bn": "আয়াতের সবচেয়ে বাস্তব শিক্ষাটা এখানেই। কমে যাওয়া আয় চোখে পড়ে, প্রতিদিন গোনা হয়, প্রতিদিন টের পাওয়া যায়। কিন্তু সুস্থ হাত, দৃষ্টিশক্তি, ঘুম আর সচল শরীর থেকে যায় হিসাবের বাইরে। এগুলোর জন্য কোনো দাম দিতে হয়নি, আর এগুলো সবসময়ই ছিল। তাবারীর তালিকা ছোট, আর শরীরের জিনিস দিয়ে গড়া। যে অভিযোগ করে, তালিকাটি তাকে বলে সেই জিনিসগুলো গুনতে, যা সে তার না-থাকা টাকার বিনিময়েও বেচত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Ma'arif Points To",
          "bn": "মাআরিফ যে দুটি বর্ণনা দেখায়"
        },
        "p": [
          {
            "en": "No tafsir read here attaches a sound hadith to this verse itself. Ma'arif, citing Mazhari, points to two general narrations on wealth and poverty. The first it gives to Muslim from 'Abdullah ibn 'Umar; the text read, Sahih Muslim 2979a, has it from 'Abdullah ibn 'Amr ibn al-'As. Three men told him they had nothing. He offered them help, or patience, for he had heard Allah's Messenger ﷺ say: \"The destitute amongst the emigrants would precede the rich emigrants by forty years in getting into Paradise on the Day of Resurrection.\"",
            "bn": "আমাদের সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করেনি। মাআরিফ মাযহারীর বরাতে সম্পদ ও দারিদ্র্য নিয়ে দুটি সাধারণ বর্ণনার দিকে ইঙ্গিত করে। প্রথমটি সে মুসলিমের বরাতে আবদুল্লাহ ইবন উমার (রাঃ)-এর নামে দেয়। কিন্তু আমাদের দেখা পাঠে, সহীহ মুসলিম ২৯৭৯ক-তে, বর্ণনাটি আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) থেকে। তিনজন লোক এসে তাঁকে বলল, তাদের কাছে কিছুই নেই। তিনি তাদের সাহায্যের প্রস্তাব দিলেন, নয়তো ধৈর্যের। কারণ তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: \"মুহাজিরদের মধ্যে যারা দরিদ্র, কিয়ামতের দিন তারা ধনীদের চেয়ে চল্লিশ বছর আগে জান্নাতে পৌঁছে যাবে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The narration ends with the three men's answer: \"We then, show patience and do not ask for anything.\" It is not attached to 89:16, and it speaks of a particular group, the emigrants. Its bearing here is narrow but real: in a sound report, poverty borne with patience is not counted as disgrace. The second narration Ma'arif cites, on how Allah treats a servant He loves in worldly things, is in at-Tirmidhi (2036) from Qatadah ibn an-Nu'man; at-Tirmidhi grades it hasan gharib, so it is only mentioned here.",
            "bn": "বর্ণনাটি শেষ হয় ওই তিনজনের জবাবে: \"তাহলে আমরা ধৈর্য ধরব, কিছুই চাইব না।\" (আমাদের অনুবাদ) হাদীসটি ৮৯:১৬ আয়াতের সঙ্গে যুক্ত নয়, আর এর কথা একটি নির্দিষ্ট দলকে নিয়ে, মুহাজিরদের। এখানে এর প্রাসঙ্গিকতা সীমিত, তবে বাস্তব: একটি সহীহ বর্ণনায় ধৈর্য নিয়ে সয়ে যাওয়া দারিদ্র্যকে লাঞ্ছনা গণ্য করা হয়নি। মাআরিফের দ্বিতীয় বর্ণনাটি দুনিয়ার বিষয়ে আল্লাহ তাঁর প্রিয় বান্দার সঙ্গে কেমন আচরণ করেন, সে প্রসঙ্গে। এটি তিরমিযীতে (২০৩৬) কাতাদা ইবন নু'মান (রাঃ) থেকে বর্ণিত। তিরমিযী একে হাসান গারীব বলেছেন, তাই এখানে কেবল উল্লেখ করা হলো।"
          },
          {
            "en": "Ma'arif also makes the point with history, in its own words: Pharaoh claimed godhead and never suffered from a headache, while some prophets were sawn in two by their enemies. That is Ma'arif's illustration, not a report this article traces. Ibn Kathir, for his part, sets 23:55 and 23:56 beside these verses, on wealth and sons that people take for good things hastened to them.",
            "bn": "মাআরিফ ইতিহাস দিয়েও কথাটা বোঝায়, তার নিজের ভাষায়: ফেরাউন নিজেকে ইলাহ দাবি করেছিল, অথচ তার কখনো মাথাব্যথাও হয়নি। আর কোনো কোনো নবীকে (আঃ) শত্রুরা করাত দিয়ে চিরে দুই টুকরো করেছিল। এ দৃষ্টান্ত মাআরিফের, এমন কোনো বর্ণনা নয় যার সূত্র এ লেখায় যাচাই করা হয়েছে। ইবন কাসীর তাঁর দিক থেকে এ আয়াতগুলোর পাশে রাখেন ২৩:৫৫ ও ২৩:৫৬, যেখানে মানুষ নিজের সম্পদ ও সন্তানকে তাড়াতাড়ি পৌঁছে দেওয়া কল্যাণ বলে ভুল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading a Lean Season Rightly",
          "bn": "টানাটানির দিন ঠিকভাবে পড়া"
        },
        "p": [
          {
            "en": "Put together, the fetched commentators give the reader three things to hold when provision narrows. The verse calls it a test, with the same word it used for plenty. The narrowing they describe is to sufficiency, measured, rather than to nothing. And what the man calls humiliation is his own reading, on a scale al-Qurtubi assigns to those who deny the resurrection: worth measured by one's share of the world.",
            "bn": "সংগ্রহ করা তাফসীরগুলো একসঙ্গে রাখলে রিযক কমে যাওয়ার সময় ধরে রাখার মতো তিনটি কথা পাওয়া যায়। প্রথমত, আয়াত একে পরীক্ষা বলছে, প্রাচুর্যের বেলায় যে শব্দ ব্যবহার করেছিল সেই একই শব্দে। দ্বিতীয়ত, মুফাসসিররা যে সংকোচনের কথা বলেন তা মেপে দেওয়া যথেষ্টতা, শূন্যতা নয়। তৃতীয়ত, লোকটা যাকে লাঞ্ছনা বলছে তা তার নিজের পড়া। আর সে পড়ার মাপকাঠিকে কুরতুবী বলেন পুনরুত্থান অস্বীকারকারীদের মাপকাঠি, যেখানে মূল্য মাপা হয় দুনিয়ার ভাগ দিয়ে।"
          },
          {
            "en": "None of this makes poverty pleasant or tells anyone to stop working, seeking or asking for help. In the report above, 'Abdullah ibn 'Amr offered the three men a share and a word with the ruler before he mentioned patience. What the verse takes away is one sentence: my Lord has humiliated me. A lean month can be borne, worked through and prayed about without that sentence ever being said.",
            "bn": "এর কোনো কিছুই দারিদ্র্যকে সুখকর বানায় না। কাউকে কাজ, চেষ্টা বা সাহায্য চাওয়া থামাতেও বলে না। ওপরের বর্ণনায় আবদুল্লাহ ইবন আমর (রাঃ) ধৈর্যের কথা তোলার আগে তিনজনকে নিজের কাছ থেকে কিছু দেওয়ার আর শাসকের কাছে তাদের কথা তোলার প্রস্তাব দিয়েছিলেন। আয়াত কেবল একটি বাক্য কেড়ে নেয়: আমার রব আমাকে লাঞ্ছিত করেছেন। টানাটানির একটা মাস সহ্য করা যায়, পরিশ্রম করে পার করা যায়, দোয়ায় রাখা যায়। এর কোনোটার জন্যই সে বাক্য মুখে আনতে হয় না।"
          },
          {
            "en": "The ayah stops at the man's words, and the next verse begins with kalla. Before reaching it, a reader can try at-Tabari's exercise: name what Allah has given that cost nothing, the limbs, the health, the days still ahead. Then the question changes, from why He gave me so little to what He is asking of me with what He did give.",
            "bn": "আয়াতটি থামে লোকটার কথাতেই, আর পরের আয়াত শুরু হয় কাল্লা দিয়ে। সেখানে পৌঁছানোর আগে পাঠক তাবারীর অনুশীলনটা করে দেখতে পারেন। আল্লাহ বিনা দামে যা দিয়েছেন, তার নাম নিন: হাত-পা, সুস্থতা, সামনের দিনগুলো। তখন প্রশ্নটাই বদলে যায়। 'তিনি আমাকে এত কম দিলেন কেন' থেকে প্রশ্ন দাঁড়ায়, 'যা দিয়েছেন তা দিয়ে তিনি আমার কাছে কী চান?'"
          }
        ]
      }
    ]
  },
  "89:17": {
    "sections": [
      {
        "h": {
          "en": "Honour Received, Honour Withheld",
          "bn": "সম্মান পাওয়া, সম্মান না দেওয়া"
        },
        "p": [
          {
            "en": "Kalla, bal la tukrimuna al-yatim: no! Rather, you do not honour the orphan. The verse is five words in Arabic, and its verb is not new to the passage. It is akrama, to honour, from the root k-r-m. In 89:15 the Lord of man tests him and honours him, fa-akramahu, and the man says, my Lord has honoured me. There the honour came to him. Here the same verb returns with \"not\" in front of it, and asks about honour that should have gone out from him, to a child.",
            "bn": "কাল্লা, বাল লা তুকরিমূনাল ইয়াতীম: না! বরং তোমরা ইয়াতীমকে সম্মান কর না। আরবিতে আয়াতটি পাঁচটি শব্দের, আর এর ক্রিয়াটি এ অংশে নতুন নয়। এটি আকরামা, সম্মান করা, ধাতু ক-র-ম। ৮৯:১৫ আয়াতে রব মানুষকে পরীক্ষা করেন, তাকে সম্মান দেন, ফাআকরামাহু। তখন সে বলে, আমার রব আমাকে সম্মানিত করেছেন। সেখানে কথা ছিল নিজের কাছে আসা সম্মান নিয়ে। এখানে সেই ক্রিয়াই ফিরে এল, সামনে 'না' নিয়ে। এবার জিজ্ঞাসা সেই সম্মান নিয়ে, যা তার কাছ থেকে একটি শিশুর কাছে যাওয়ার কথা ছিল।"
          },
          {
            "en": "Ibn 'Ashur explains the turn through the small word bal, rather. It moves the speech to a new subject, he says, and the new subject stands face to face with the old. These people imagined that their wealth and easy living were Allah's way of honouring them. So Allah alerts them: if He did honour them, they did not honour His servants. They were miserly with the favour, kept their surplus from people in need, and went on seeking more than they needed.",
            "bn": "কথার এই মোড় ইবন আশূর বুঝিয়ে দেন ছোট্ট শব্দ 'বাল', অর্থাৎ 'বরং' দিয়ে। তিনি বলেন, শব্দটি আলোচনাকে নতুন বিষয়ে নিয়ে যায়, আর নতুন বিষয়টি দাঁড়ায় পুরোনোটির ঠিক মুখোমুখি। এ লোকেরা ভাবত, তাদের ধনসম্পদ আর সচ্ছল জীবন মানে আল্লাহ তাদের সম্মান দিচ্ছেন। আল্লাহ তাই তাদের সজাগ করেন: তিনি যদি তাদের সম্মান দিয়েও থাকেন, তারা তো তাঁর বান্দাদের সম্মান দেয়নি। নিয়ামত নিয়ে কৃপণতা করেছে, বাড়তি সম্পদ থেকে অভাবীদের বঞ্চিত করেছে, আর যা তাদের লাগে না তা-ও আরও চেয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the No Is Aimed",
          "bn": "এই 'না' কীসের জবাব"
        },
        "p": [
          {
            "en": "What does kalla refuse? At-Tabari opens by saying that the interpreters differed. Some, and he names Qatada, say that it denies a cause: nobody is honoured because his wealth is much, or disgraced because it is little. Others say that it denies a habit: the man praised his Lord for favours but not for poverty, and complained when he was in need. He should have praised Him in both states, they say. Al-Qurtubi also reports this second view, from al-Farra'.",
            "bn": "'কাল্লা' কী নাকচ করে? তাবারী শুরুতেই জানান, মুফাসসিরদের মধ্যে এ নিয়ে মতভেদ আছে। একদল, যাঁদের মধ্যে তিনি কাতাদার নাম নেন, বলেন যে এখানে একটি কারণ নাকচ হয়েছে: সম্পদ বেশি বলে কেউ সম্মানিত হয় না, কম বলে লাঞ্ছিতও হয় না। অন্যরা বলেন, নাকচ হয়েছে একটি অভ্যাস। মানুষটি নিয়ামত পেলে রবের প্রশংসা করত, দারিদ্র্যে করত না, অভাব এলে অভিযোগ তুলত। তাঁরা বলেন, দুই অবস্থাতেই তার উচিত ছিল রবের প্রশংসা করা। দ্বিতীয় এ মত কুরতুবীও আনেন, ফাররার সূত্রে।"
          },
          {
            "en": "At-Tabari prefers the first view, and his evidence is the rest of this very verse. The words about the orphan, and the verses after them, show why a person is disgraced: for not honouring the orphan, and for the other things listed. Once the cause of disgrace is stated, he argues, the cause of honour is clear as well. In his reading, then, the orphan is the proof of what the No meant.",
            "bn": "তাবারী প্রথম মতটি বেছে নেন, আর তাঁর দলিল এ আয়াতেরই বাকি অংশ। ইয়াতীমের কথা আর তার পরের আয়াতগুলো দেখিয়ে দেয়, মানুষ লাঞ্ছিত হয় কীসে: ইয়াতীমকে সম্মান না করায়, আর তালিকার বাকি কাজগুলোর কারণে। তাঁর যুক্তি হলো, লাঞ্ছনার কারণ বলে দেওয়া হলে সম্মানের কারণও পরিষ্কার হয়ে যায়। তাই তাঁর পাঠে, 'না' বলতে কী বোঝানো হলো, ইয়াতীমের কথাই তার প্রমাণ।"
          },
          {
            "en": "A puzzle remains, because 89:15 itself says that his Lord honoured him. Ar-Razi asks how the man can then be blamed for saying so. The No, he suggests, may belong only to the words \"my Lord has humiliated me\"; or, if it covers both sayings, the man is blamed for thinking that he had earned the honour, among other reasons. Ibn 'Ashur holds that it covers both. It strikes at taking a gift as a sign that Allah is pleased, and a shortage as a sign that He means to disgrace. These answers are left here with those who gave them.",
            "bn": "একটা খটকা থেকে যায়, কারণ ৮৯:১৫ আয়াত নিজেই বলছে যে রব তাকে সম্মান দিয়েছেন। রাযী তাই জিজ্ঞেস করেন, সে কথা মুখে বলায় মানুষটির দোষ হয় কীভাবে? তাঁর প্রস্তাব, এই 'না' হয়তো শুধু 'আমার রব আমাকে লাঞ্ছিত করেছেন' কথাটির জবাব। আর যদি দুটি কথারই জবাব হয়, তবে দোষ এই যে সে ভেবেছিল সম্মানটা তার পাওনা ছিল। এর সঙ্গে তিনি আরও কারণ দেন। ইবন আশূরের মতে জবাবটি দুটি কথারই। নিয়ামতকে আল্লাহর সন্তুষ্টির আলামত ভাবা, আর অভাবকে তাঁর লাঞ্ছিত করতে চাওয়ার আলামত ভাবা, আঘাত পড়েছে এখানেই। যাঁর যে উত্তর, এখানে তা তাঁর নামেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict in a Purse",
          "bn": "টাকার থলিতে রায় লেখা নেই"
        },
        "p": [
          {
            "en": "Several commentaries say where honour does lie. Qatada, in at-Tabari, places it in obeying Allah and places disgrace in disobeying Him, and the Muyassar says the same. Al-Baghawi spells out what follows: Allah may widen the provision of a disbeliever, and not to honour him, and may narrow the provision of a believer, and not because he is lowly. Al-Qurtubi also cites a report of divine speech on this subject, but names no collection or chain for it, so it is only mentioned here.",
            "bn": "সম্মান তবে কোথায়, কয়েকটি তাফসীর তা বলে দেয়। তাবারীর বর্ণনায় কাতাদা সম্মান রাখেন আল্লাহর আনুগত্যে, আর লাঞ্ছনা রাখেন তাঁর অবাধ্যতায়। মুয়াসসারও তা-ই বলে। এর ফল কী দাঁড়ায়, বাগাভী তা খুলে বলেন: আল্লাহ কাফিরের রিযক বাড়িয়ে দিতে পারেন, তাকে সম্মান দিতে নয়। আবার মুমিনের রিযক কমিয়ে দিতে পারেন, সে তুচ্ছ বলে নয়। এ বিষয়ে আল্লাহর বাণী হিসেবে একটি বর্ণনাও কুরতুবী আনেন। তবে তিনি কোনো কিতাব বা সনদের নাম দেননি, তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "At-Tabari's argument needs this beside it. He says that people were disgraced because they did not honour the orphan. He does not say that whoever is poor must have wronged an orphan, and the view he prefers rules that out, since it cuts disgrace loose from the size of a person's wealth. As-Sa'di calls both plenty and want a test, to see who meets them with thanks and patience. So nobody's empty purse can be read backwards as evidence against them, whether a neighbour's or the reader's own.",
            "bn": "তাবারীর যুক্তি পড়ার সময় কথাটি মনে রাখা দরকার। তিনি বলেছেন, ইয়াতীমকে সম্মান না করায় মানুষ লাঞ্ছিত হয়েছে। তিনি বলেননি যে গরিব মাত্রই কোনো ইয়াতীমের উপর জুলুম করেছে। বরং তাঁর পছন্দের মতটিই সে পথ বন্ধ করে দেয়, কারণ সেখানে সম্পদের কমবেশির সঙ্গে লাঞ্ছনার কোনো যোগ নেই। সা'দী প্রাচুর্য আর অভাব দুটিকেই পরীক্ষা বলেন, যাতে দেখা যায় কে শোকর আর সবর দিয়ে তার সামনে দাঁড়ায়। তাই কারও খালি থলি দেখে উল্টো হিসাব কষে তাকে দোষী বলা চলে না। প্রতিবেশীর বেলায় নয়, একই কারণে নিজের বেলায়ও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Complaint Turned Around",
          "bn": "অভিযোগ ফিরে এল অভিযোগকারীর দিকে"
        },
        "p": [
          {
            "en": "As-Sa'di gives another reason why a child appears at this point. When a servant's concern stops at what he wants for himself, he says, that is a weakness of aspiration. This is why Allah blamed them for not caring about the condition of people in need. His remark fits the two sayings before it. In both of them, as this article reads them, the speaker is the whole subject. The orphan is the first other human being to be named since he began to talk.",
            "bn": "ঠিক এখানে এসে একটি শিশুর কথা কেন, সা'দী তার আরেকটি কারণ দেন। তিনি বলেন, বান্দার ভাবনা যদি শুধু নিজের চাওয়াতেই থেমে যায়, তবে সেটা হিম্মতের দুর্বলতা। এ জন্যই অভাবী মানুষের হালের খোঁজ না রাখায় আল্লাহ তাদের তিরস্কার করেছেন। আগের দুটি উক্তির সঙ্গে কথাটি মিলে যায়। এ লেখার পাঠে দুই জায়গাতেই বক্তা শুধু নিজেকে নিয়েই আছে। সে মুখ খোলার পর প্রথম যে অন্য মানুষটির নাম এল, সে এই ইয়াতীম।"
          },
          {
            "en": "Then as-Sa'di writes a sharp line: you do not honour him, rather you humiliate him. His verb is tuhinunahu, from the same verb that the man of 89:16 used when he complained, ahanan, He has humiliated me. As-Sa'di does not remark on the echo; the observation is this article's. Whoever says he has been humiliated may have someone within his own reach whom he is humiliating. As-Sa'di reads such treatment as a sign that there is no mercy in the heart and no desire for good.",
            "bn": "এরপর সা'দী একটি ধারালো বাক্য লেখেন: তোমরা তাকে সম্মান কর না, বরং তাকে লাঞ্ছিত কর। তাঁর শব্দটি তুহীনূনাহু। ৮৯:১৬ আয়াতের মানুষটি অভিযোগ করেছিল এ ক্রিয়া দিয়েই: আহানান, তিনি আমাকে লাঞ্ছিত করেছেন। সা'দী নিজে এ মিলের কথা তোলেননি, লক্ষ করেছে এ লেখা। যে বলছে তাকে লাঞ্ছিত করা হয়েছে, তার নিজের নাগালেই হয়তো এমন কেউ আছে, যাকে সে লাঞ্ছিত করছে। এমন আচরণকে সা'দী দেখেন অন্তরে দয়া না থাকার আর কল্যাণের আগ্রহ না থাকার চিহ্ন হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than a Full Plate",
          "bn": "ভরা থালার চেয়েও বেশি"
        },
        "p": [
          {
            "en": "Why say \"honour\" and not \"feed\" or \"pay\"? Ma'arif al-Qur'an, treating 89:17 and 89:18 together, takes this up. The basic charge, it says, is that they deprive orphans of their rights and do not spend on them what is due. Yet the expression used is that they do not honour them, probably to show that handing over the money is not enough. Orphans must also be honoured and treated kindly. Guardians should not look down on the children in their care, or treat them differently from their own.",
            "bn": "'খাওয়াও না' বা 'পাওনা দাও না' না বলে 'সম্মান কর না' কেন? মাআরিফুল কুরআন ৮৯:১৭ ও ৮৯:১৮ একসঙ্গে আলোচনা করতে গিয়ে প্রশ্নটি ধরে। সেখানে বলা হয়েছে, মূল অভিযোগ হলো তারা ইয়াতীমের হক মেরে দেয়, তাদের পেছনে যা খরচ করার কথা তা করে না। তবু শব্দ এসেছে 'সম্মান কর না'। সম্ভবত এটা বোঝাতে যে টাকা বুঝিয়ে দেওয়াই যথেষ্ট নয়, ইয়াতীমকে সম্মান আর সদয় আচরণও দিতে হবে। অভিভাবক যেন তার দায়িত্বে থাকা শিশুকে ছোট করে না দেখে, নিজের সন্তান আর তার মধ্যে ফারাক না করে।"
          },
          {
            "en": "Ibn 'Ashur fills the word with content. Honouring the orphan is meeting his need and treating him well, for a child who has lost his provider is likely to be in want, and people were seizing the wealth that fathers left to their young children. He adds kindness, and gives a reason that looks inside the child. An orphan is likely to be broken-hearted, because he feels the loss of the person whose love he could lean on without fear. As-Sa'di also says that the orphan needs to have his heart mended.",
            "bn": "শব্দটির ভেতরে কী আছে, ইবন আশূর তা খুলে দেখান। ইয়াতীমকে সম্মান করা মানে তার অভাব মেটানো, তার সঙ্গে ভালো ব্যবহার করা। কারণ যার ভরণপোষণের মানুষটি চলে গেছে, তার অভাবে পড়ারই কথা। তার উপর বাবারা ছোট সন্তানদের জন্য যে সম্পদ রেখে যেতেন, লোকে তা দখল করে নিত। এর সঙ্গে তিনি যোগ করেন স্নেহের আচরণ, আর তার কারণ খোঁজেন শিশুটির মনের ভেতরে। ইয়াতীমের মন ভাঙা থাকারই কথা, কারণ একজন মানুষ, যার ভালোবাসার জোরে সে নির্ভয়ে আবদার করতে পারত, সে আজ নেই। সা'দীও বলেন, ইয়াতীমের ভাঙা মন জোড়া লাগানো দরকার।"
          },
          {
            "en": "Al-Baghawi glosses the words as you do not do good to him, or, it is said, you do not give him his right. Al-Qurtubi keeps to property: pushing the orphan from his right and eating his wealth, a side told in the reflections on 89:19 and 4:10. Ar-Razi ties three ways of failing the orphan to the verses that follow: no kindness to him (89:18), his inheritance withheld and eaten (89:19), his wealth taken and added to one's own (89:20). Ibn Kathir hears a command in the rebuke: honour the orphan.",
            "bn": "বাগাভী কথাটি বোঝান এভাবে: তোমরা তার সঙ্গে সদাচরণ কর না। আবার বলা হয়েছে, তাকে তার হক দাও না। কুরতুবী থাকেন সম্পদের কথায়: ইয়াতীমকে তার হক থেকে সরিয়ে দেওয়া আর তার মাল খেয়ে ফেলা। সে দিকটি আছে ৮৯:১৯ ও ৪:১০ আয়াতের আলোচনায়। রাযী ইয়াতীমকে সম্মান না করার তিনটি ধরন জুড়ে দেন পরের আয়াতগুলোর সঙ্গে: তার সঙ্গে সদাচরণ না করা (৮৯:১৮), তার মিরাস আটকে রেখে খেয়ে ফেলা (৮৯:১৯), আর তার মাল নিয়ে নিজের মালের সঙ্গে মিলিয়ে ফেলা (৮৯:২০)। ইবন কাসীর এ তিরস্কারের ভেতরে একটি আদেশ শোনেন: ইয়াতীমকে সম্মান কর।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Them, or About Them",
          "bn": "তাদেরকে বলা, নাকি তাদের কথা"
        },
        "p": [
          {
            "en": "The verb is recited in two ways. Al-Qurtubi names Abu 'Amr and Ya'qub for yukrimun, they do not honour, and says that the rest read tukrimun, you do not honour. Al-Baghawi gives the ya to the people of Basra. At-Tabari, commenting on 89:18, also reports the ya from Basra for all the verbs of this passage. He calls three of the readings he lists there well known in the cities and sound in meaning, so whoever recites any of them is right.",
            "bn": "ক্রিয়াটি পড়া হয় দুইভাবে। ইউকরিমূন, 'তারা সম্মান করে না', এ পাঠে কুরতুবী নাম নেন আবু আমর ও ইয়াকূবের। তিনি জানান, বাকিরা পড়েন তুকরিমূন, 'তোমরা সম্মান কর না'। বাগাভী ইয়া দিয়ে পড়ার কথা বলেন বসরাবাসীর নামে। তাবারী ৮৯:১৮ আয়াতের ব্যাখ্যায় এ অংশের সব কটি ক্রিয়াতেই বসরার ইয়া-পাঠের কথা জানান। সেখানে তালিকা করা কিরাআতগুলোর তিনটি নিয়ে তিনি বলেন, এগুলো বিভিন্ন শহরে সুপরিচিত, অর্থেও সঠিক। যে যেটিই পড়ুক, সে ঠিক পড়েছে।"
          },
          {
            "en": "Each form has its own force. With \"you\", al-Qurtubi hears rebuke and reproach spoken directly to them. Ibn 'Ashur says that the speech turns here from the \"he\" of 89:15 to face them with blame, which strikes harder than blame given in absence. With \"they\", al-Qurtubi explains, the verb goes back to man in 89:15, a singular word that stands for the whole kind and so takes a plural. Ibn 'Ashur hears in it Allah informing the Prophet ﷺ and the Muslims, and laying bare what these people kept inside. Neither form is chosen here.",
            "bn": "দুটি রূপের জোর দুই রকম। 'তোমরা' পাঠে কুরতুবী শোনেন সামনাসামনি ধমক আর তিরস্কার। ইবন আশূর বলেন, ৮৯:১৫ আয়াতের 'সে' থেকে কথা এখানে 'তোমরা'-তে ঘুরেছে তাদের মুখোমুখি তিরস্কার করতে। আড়ালে দোষ দেওয়ার চেয়ে মুখের উপর দোষ দেওয়া বেশি বেঁধে। 'তারা' পাঠ নিয়ে কুরতুবীর ব্যাখ্যা হলো, ক্রিয়াটি ফিরে যায় ৮৯:১৫ আয়াতের 'মানুষ' শব্দের দিকে। শব্দটি একবচন, কিন্তু বোঝায় গোটা মানবজাতিকে, তাই বহুবচন এসেছে। ইবন আশূর এ পাঠে শোনেন, আল্লাহ নবী ﷺ ও মুসলমানদের জানিয়ে দিচ্ছেন, আর এ লোকদের ভেতরের কথা ফাঁস করে দিচ্ছেন। এখানে কোনো রূপকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Orphan Muqatil Names",
          "bn": "মুকাতিল যে ইয়াতীমের নাম বলেন"
        },
        "p": [
          {
            "en": "Muqatil puts a name to the child. Al-Baghawi and ar-Razi relay from him that Qudamah ibn Maz'un (RA) was an orphan in the care of Umayya ibn Khalaf, who used to push him away from his right. Al-Qurtubi has Muqatil say that the verse came down about him. None of them gives a chain back to anyone who was present, so it is kept as Muqatil's word, and not as an established occasion of revelation. The verse itself says only the orphan, and Ibn 'Ashur takes that as orphans in general.",
            "bn": "মুকাতিল শিশুটির একটি নাম দেন। বাগাভী ও রাযী তাঁর সূত্রে জানান, কুদামা ইবন মাযঊন (রাঃ) ইয়াতীম অবস্থায় উমাইয়া ইবন খালাফের তত্ত্বাবধানে ছিলেন, আর সে তাঁকে তাঁর হক থেকে সরিয়ে দিত। কুরতুবীর বর্ণনায় মুকাতিল বলেন, আয়াতটি তাঁকে নিয়েই নাযিল হয়েছে। ঘটনার সময় উপস্থিত ছিলেন এমন কারও পর্যন্ত সনদ তাঁদের কেউই দেননি। তাই একে মুকাতিলের কথা হিসেবেই রাখা হলো, প্রমাণিত শানে নুযূল হিসেবে নয়। আয়াত নিজে শুধু 'ইয়াতীম' বলে, আর ইবন আশূর তাতে সব ইয়াতীমকেই বোঝেন।"
          },
          {
            "en": "Who stands accused? Ma'arif al-Qur'an says that the unbelievers are being warned about their traits. Ibn 'Atiyyah adds that the rebuke uses the general word man because some believers, too, may fall into something of this attitude. Either way, the verse describes what the text describes, and it licenses nothing against any living person or community. Its first question is about the reader's own conduct.",
            "bn": "অভিযোগটা কার বিরুদ্ধে? মাআরিফুল কুরআন বলে, এখানে কাফিরদের তাদের স্বভাব নিয়ে সতর্ক করা হচ্ছে। ইবন আতিয়্যা যোগ করেন, তিরস্কারে 'মানুষ' এই সাধারণ শব্দ এসেছে, কারণ কোনো কোনো মুমিনও এ মনোভাবের কিছুটায় পড়ে যেতে পারে। যেভাবেই দেখা হোক, আয়াত শুধু তা-ই বর্ণনা করে যা তার কথায় আছে। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর প্রথম প্রশ্ন পাঠকের নিজের আচরণ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Ibn Kathir Sets Here",
          "bn": "ইবন কাসীর এখানে যে হাদীস আনেন"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the command to honour the orphan with a narration from Sunan Abu Dawud (5150), from Sahl ibn Sa'd (RA). In it the Prophet ﷺ tells how near to him in Paradise the person who takes charge of an orphan will be, and shows it with two fingers. Abu Dawud adds no grading of his own, but al-Bukhari has the same narration from Sahl in his Sahih (5304), and its wording is given in the reflection on 6:152. Ibn Kathir brings it to explain the verse, not as the reason it came down.",
            "bn": "ইয়াতীমকে সম্মান করার আদেশের পক্ষে ইবন কাসীর সুনান আবু দাউদ (৫১৫০) থেকে সাহল ইবন সা'দ (রাঃ)-এর একটি হাদীস আনেন। সেখানে নবী ﷺ বলেন, যে ইয়াতীমের দায়িত্ব নেয় সে জান্নাতে তাঁর কত কাছে থাকবে, আর দুটি আঙুল দিয়ে তা দেখিয়ে দেন। আবু দাউদ নিজে কোনো মান উল্লেখ করেননি। তবে সাহল (রাঃ) থেকে একই হাদীস বুখারী তাঁর সহীহ গ্রন্থে (৫৩০৪) এনেছেন, আর তার ভাষ্য দেওয়া আছে ৬:১৫২ আয়াতের আলোচনায়। ইবন কাসীর হাদীসটি এনেছেন আয়াত বোঝাতে, নাযিলের কারণ হিসেবে নয়।"
          },
          {
            "en": "Before it he places another report, through 'Abdullah ibn al-Mubarak from Abu Hurayrah (RA), about homes in which an orphan lives. Ibn Majah also has it (3679), through Ibn al-Mubarak, and gives no grading, so its wording is left out and nothing rests on it. The narration from Sahl (RA) is enough to show that this rebuke has a hopeful side, open to anyone who takes up an orphan's care.",
            "bn": "এর আগে তিনি আরেকটি বর্ণনা আনেন, আবদুল্লাহ ইবনুল মুবারকের সূত্রে আবু হুরায়রা (রাঃ) থেকে। তার বিষয় এমন ঘর, যেখানে ইয়াতীম থাকে। ইবন মাজাহও (৩৬৭৯) ইবনুল মুবারকের সূত্রেই এটি এনেছেন, কোনো মান উল্লেখ করেননি। তাই ভাষ্য না দিয়ে শুধু উল্লেখ করা হলো, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। সাহল (রাঃ)-এর হাদীসটিই দেখিয়ে দেয়, এ তিরস্কারের একটি আশার দিকও আছে। ইয়াতীমের দায়িত্ব যে-ই কাঁধে নেয়, তার জন্য তা খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Were That Child",
          "bn": "আপনিই যদি ছিলেন সেই ইয়াতীম"
        },
        "p": [
          {
            "en": "What follows is this article's own word. Perhaps you grew up without a father, and remember being fed and still feeling in the way. This verse does not ask what you did to cause it. It sets the fault with those who withheld honour, and honour, not charity, is its name for what you were owed. Nor did your loss say anything about your rank with Allah. As Qatada and others above read it, the very passage that mentions you has just refused to measure anyone by what he was given or denied.",
            "bn": "এবারের কথাগুলো এ লেখার নিজের। আপনি হয়তো বাবা ছাড়া বড় হয়েছেন। হয়তো মনে আছে, খাবার জুটেছে, তবু মনে হয়েছে আপনি কারও পথের কাঁটা। এ আয়াত জিজ্ঞেস করে না, আপনি কী করেছিলেন যে এমন হলো। দোষটা সে রাখে তাদের কাঁধে, যারা সম্মান দেয়নি। আর আপনার যা পাওনা ছিল, তার নাম দেয় সম্মান, দয়ার দান নয়। আপনার হারানোটা আল্লাহর কাছে আপনার মর্যাদা নিয়েও কিছু বলেনি। কাতাদা ও উপরের আরও কয়েকজনের পাঠে, যে আয়াতগুলোতে আপনার কথা আছে, সেগুলোই তো এইমাত্র কাউকে পাওয়া বা না-পাওয়া দিয়ে মাপতে অস্বীকার করেছে।"
          },
          {
            "en": "And perhaps you are the one raising such a child, short of sleep and of money. The verse blames people who withhold honour, not people who give it and grow tired. A sharp word on a hard evening can be followed by an apology, and apologising to a child is itself a way of honouring him. Nor must you carry it alone. The next verse, 89:18, faults people for not urging one another to feed the poor, and those around you can share this work too.",
            "bn": "আবার এমনও হতে পারে, তেমন একটি শিশুকে আপনিই লালন করছেন, ঘুম কম, টাকাও কম। আয়াতটি দোষ দেয় তাদের, যারা সম্মান আটকে রাখে। যারা দিতে দিতে ক্লান্ত হয়, তাদের নয়। কঠিন এক সন্ধ্যায় মুখ ফসকে কড়া কথা বেরিয়ে গেলে পরে মাফ চাওয়া যায়, আর শিশুর কাছে মাফ চাওয়াও তাকে সম্মান করারই এক ধরন। সব একা বইতে হবে, এমন কথা এখানে নেই। মিসকীনকে খাওয়াতে একে অপরকে উৎসাহ না দেওয়াকে পরের আয়াত ৮৯:১৮ দোষ হিসেবেই ধরে। আপনার আশপাশের মানুষও এ কাজে হাত লাগাতে পারে।"
          },
          {
            "en": "For everyone else the verse leaves a small, exact question. Honour shows in things a receipt never records: using the child's name, asking what he thinks, keeping his father's memory kindly, telling him plainly what belongs to him, seating him where the other children sit. None of this needs wealth. In the plenty of 89:15 or in the narrowness of 89:16, a person could have honoured an orphan that same day.",
            "bn": "বাকি সবার জন্য আয়াতটি রেখে যায় ছোট অথচ সুনির্দিষ্ট এক প্রশ্ন। সম্মান ধরা পড়ে এমন সব কাজে, যা কোনো রসিদে লেখা থাকে না। শিশুটিকে নাম ধরে ডাকা, তার মতটা জানতে চাওয়া, তার বাবার কথা মমতা নিয়ে মনে রাখা, কোনটা তার নিজের তা পরিষ্কার জানিয়ে দেওয়া, অন্য বাচ্চারা যেখানে বসে তাকেও সেখানে বসানো। এর কোনোটিতেই সম্পদ লাগে না। ৮৯:১৫ আয়াতের প্রাচুর্যে হোক বা ৮৯:১৬ আয়াতের টানাটানিতে, মানুষ সেদিনই কোনো ইয়াতীমকে সম্মান দিতে পারত।"
          }
        ]
      }
    ]
  },
  "89:18": {
    "sections": [
      {
        "h": {
          "en": "Five Words After a Refusal",
          "bn": "এক প্রত্যাখ্যানের পরে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Wa la tahaddun 'ala ta'am al-miskin: and you do not urge each other to feed the poor. The verse has 5 Arabic words. Wa-la is and not. Tahaddun is a present-tense verb of the sixth form, addressed to a group of men, from the root h-d-d; the commentators gloss it as urging. 'Ala marks what the urging should be towards. Ta'am comes from the root t-'-m, and al-miskin from the root s-k-n, the poor or needy person. The last two words are joined, so that the phrase reads the ta'am of the poor.",
            "bn": "ওয়া লা তাহাদ্দূনা আলা তাআমিল মিসকীন: আর তোমরা অভাবীকে খাওয়ানোর জন্য পরস্পরকে উৎসাহ দাও না। আয়াতে আরবি শব্দ ৫টি। ওয়া লা মানে আর না। তাহাদ্দূন বর্তমান কালের ক্রিয়া, ষষ্ঠ রূপের, একদল পুরুষকে সামনাসামনি বলা। এর ধাতু হ-দ-দ (ح ض ض), আর তাফসীরকারেরা এর অর্থ করেন উৎসাহ দেওয়া, তাগিদ দেওয়া। আলা বোঝায় তাগিদটা কীসের দিকে। তাআম এসেছে ত-আ-ম (ط ع م) ধাতু থেকে, আর আল-মিসকীন স-ক-ন (س ك ن) ধাতু থেকে, মানে গরিব বা অভাবী মানুষ। শেষ দুটি শব্দ জোড়া লাগানো, তাই পুরো কথাটা দাঁড়ায় মিসকীনের তাআম।"
          },
          {
            "en": "The verse does not stand alone. 89:15 and 89:16 give a man's two readings of his own fortune: when his Lord tests him with honour and favour, he says my Lord has honoured me; when He tests him by measuring out his provision, he says my Lord has humiliated me. 89:17 answers with kalla, no, and then bal, rather: you do not honour the orphan. This verse follows on a single wa, and. It is the second item in that answer, and the list runs on into 89:19 and 89:20, which have entries of their own.",
            "bn": "আয়াতটি একা দাঁড়িয়ে নেই। ৮৯:১৫ ও ৮৯:১৬ আয়াতে এক মানুষ নিজের ভাগ্যকে দুইভাবে পড়ে। রব যখন তাকে সম্মান আর নিয়ামত দিয়ে পরীক্ষা করেন, সে বলে, আমার রব আমাকে সম্মানিত করেছেন। আর যখন রিযক মেপে দিয়ে পরীক্ষা করেন, সে বলে, আমার রব আমাকে লাঞ্ছিত করেছেন। ৮৯:১৭ জবাব দেয় কাল্লা দিয়ে, মানে কক্ষনো না, তারপর বাল, বরং: তোমরা ইয়াতীমকে সম্মান কর না। এ আয়াত আসে শুধু একটি ওয়া, আর, দিয়ে জুড়ে। এটি সেই জবাবের দ্বিতীয় দফা। তালিকাটা এগিয়ে যায় ৮৯:১৯ ও ৮৯:২০ আয়াতে, যাদের আলাদা আলোচনা এখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the No Corrects",
          "bn": "কাল্লা যে ভুল ভাঙায়"
        },
        "p": [
          {
            "en": "The commentators read this verse through the no that comes before it. The Muyassar, which treats 89:18 together with 89:19 and 89:20, begins there: the matter is not as this man supposes; rather, honour is by obedience to Allah and disgrace by disobeying Him. Then it lists the charges; for this verse, some of you do not urge others to feed the poor. Ibn Kathir, in the abridged English, makes the same correction from the other side: Allah gives wealth to those He loves and to those He does not love, and withholds it from both.",
            "bn": "তাফসীরকারেরা আয়াতটি পড়েন আগের কাল্লার আলোয়। মুয়াসসার ৮৯:১৮ আয়াতকে ৮৯:১৯ ও ৮৯:২০ আয়াতের সঙ্গে একসঙ্গে ব্যাখ্যা করে, আর শুরু করে সেখান থেকেই। ব্যাপারটা এই মানুষ যেমন ভাবছে তেমন নয়। সম্মান আসে আল্লাহর আনুগত্যে, লাঞ্ছনা আসে তাঁর নাফরমানিতে। এরপর মুয়াসসার অভিযোগগুলো গুনে যায়, এ আয়াতের বেলায়: তোমাদের কেউ অন্যকে মিসকীনকে খাওয়াতে উৎসাহ দেয় না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একই ভুল ভাঙায় অন্য দিক থেকে। আল্লাহ যাদের ভালোবাসেন তাদেরও সম্পদ দেন, যাদের ভালোবাসেন না তাদেরও দেন। আবার দুই দলের কাছ থেকেই তা আটকেও রাখেন।"
          },
          {
            "en": "The point, in Ibn Kathir's words, is that Allah should be obeyed in either circumstance: the wealthy should thank Allah, and the poor should be patient. Ma'arif al-Qur'an, commenting on 89:17 and this verse together, says the passage is apparently a rebuff to those who think wealth is an honour and poverty a dishonour. The verse does not tell anyone how rich they are. It points at what was done, or left unsaid, with what they had, which for the Muyassar is where honour and disgrace are actually decided.",
            "bn": "ইবন কাসীরের ভাষায় আসল কথা হলো, দুই অবস্থাতেই আল্লাহর আনুগত্য করতে হবে। ধনী হলে শুকরিয়া আদায় করবে, গরিব হলে সবর করবে। মাআরিফুল কুরআন ৮৯:১৭ আর এ আয়াত একসঙ্গে আলোচনা করে বলে, যারা ভাবে সম্পদ মানেই সম্মান আর দারিদ্র্য মানেই অপমান, এ অংশ বাহ্যত তাদের প্রতি এক ধমক। কে কত ধনী, আয়াত সে হিসাব দেয় না। আয়াতের আঙুল সেদিকে, যা হাতে ছিল তা দিয়ে কী করা হয়েছে, বা কোন কথাটা বলা হয়নি। মুয়াসসারের মতে সম্মান আর লাঞ্ছনার আসল ফয়সালা হয় সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Urging That Passes Between People",
          "bn": "মানুষে মানুষে চলা তাগিদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives two glosses. The first is plain: they do not command their households to feed a poor man who comes to them. The second explains the form. The Kufans, he says, read tahaddun with fatha on the ta and the ha, and with the alif: that is, some of them urge others. Its root form is tatahaddun, and one of the two ta sounds was dropped because the speech points to it. He adds that this reading was the choice of Abu 'Ubayd, and he defines al-hadd, the urging, as al-hathth, prompting.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটা সাদামাটা: তারা নিজেদের পরিবারের লোকদের হুকুম করে না, যে মিসকীন তাদের কাছে আসে তাকে খাওয়াতে। দ্বিতীয়টা শব্দের গড়ন নিয়ে। তিনি বলেন, কুফার কারীরা তাহাদ্দূন পড়েছেন তা আর হা-তে যবর দিয়ে, মাঝে আলিফ রেখে, যার মানে তাদের একজন আরেকজনকে তাগিদ দেয়। শব্দটার আদি রূপ তাতাহাদ্দূন। দুটি তা-এর একটি বাদ পড়েছে, কারণ কথার ধারাই সেটা বুঝিয়ে দেয়। তিনি যোগ করেন, এই কিরাআত আবু উবাইদের পছন্দ। আর আল-হাদ্দ, অর্থাৎ তাগিদ, তাঁর সংজ্ঞায় আল-হাছছ, মানে উসকে দেওয়া।"
          },
          {
            "en": "The others divide between two verbs. Al-Baghawi first glosses the verse as you do not command his feeding, then notes the reading tahaddun, which he attributes to Abu Ja'far and the people of Kufa, meaning that some of you do not urge others to it. As-Sa'di keeps only the mutual sense: some of you do not urge others. Ibn Kathir's Arabic joins both: they do not command doing good to the poor and the needy, and do not urge each other to it. Urging and commanding sit side by side in the sources.",
            "bn": "বাকিরা দুটি ক্রিয়ার মাঝে ভাগ হয়ে যান। বাগাভী প্রথমে ব্যাখ্যা করেন: তোমরা তাকে খাওয়ানোর হুকুম কর না। তারপর তাহাদ্দূন কিরাআতের উল্লেখ করেন, যা তিনি আবু জা'ফর ও কুফাবাসীদের দিকে সম্বন্ধ করেন, যার অর্থ তোমাদের কেউ অন্যকে এর তাগিদ দেয় না। সা'দী শুধু পারস্পরিক অর্থটাই রাখেন: তোমাদের কেউ অন্যকে উৎসাহ দেয় না। ইবন কাসীরের আরবি পাঠে দুটোই একসঙ্গে আছে। তারা গরিব-মিসকীনের প্রতি সদাচরণের হুকুম করে না, আর এ ব্যাপারে একে অপরকে তাগিদও দেয় না। সূত্রগুলোতে তাগিদ আর হুকুম পাশাপাশি বসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Readers of the Cities",
          "bn": "নগরে নগরে কারীদের পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari begins by saying that the readers differed over this word, and he sets out where. Abu Ja'far among the people of Medina, and most of the readers of Kufa, read tahaddun, with the ta opened by fatha and the alif kept, in the sense that some of you do not urge others to feed the poor. Some readers of Mecca and most of the readers of Medina read tahuddun, with the ta opened and the alif dropped, in the sense that you do not command the feeding of the poor.",
            "bn": "তাবারী শুরুতেই বলেন, এ শব্দের পাঠ নিয়ে কারীদের মধ্যে মতভেদ আছে, তারপর খুলে দেখান কোথায়। মদীনাবাসীদের মধ্যে আবু জা'ফর আর কুফার অধিকাংশ কারী পড়েছেন তাহাদ্দূন। তা-তে যবর, মাঝে আলিফ বহাল। অর্থ: তোমাদের কেউ অন্যকে মিসকীনকে খাওয়াতে তাগিদ দেয় না। মক্কার কিছু কারী আর মদীনার অধিকাংশ কারী পড়েছেন তাহুদ্দূন। তা-তে যবর, আলিফ বাদ। অর্থ: তোমরা মিসকীনকে খাওয়ানোর হুকুম কর না।"
          },
          {
            "en": "Most of the readers of Basra read yahuddun, with ya and without the alif. That turns the address into a report: it is the men who said my Lord has honoured me and my Lord has humiliated me who do not honour the orphan and do not urge the feeding of the poor. Last, he records that it has been mentioned of some that they read tuhaddun, with the ta given damma and the alif kept, in the sense of wa la tuhafizun, roughly you do not keep guard.",
            "bn": "বসরার অধিকাংশ কারী পড়েছেন ইয়াহুদ্দূন, ইয়া দিয়ে, আলিফ ছাড়া। তাতে সম্বোধনটা বদলে হয়ে যায় অন্যের সম্পর্কে খবর। যারা বলেছিল আমার রব আমাকে সম্মানিত করেছেন, আমার রব আমাকে লাঞ্ছিত করেছেন, তারাই ইয়াতীমকে সম্মান করে না, মিসকীনকে খাওয়ানোর তাগিদ দেয় না। সবশেষে তিনি উল্লেখ করেন, কারও কারও সম্পর্কে বলা হয়েছে যে তাঁরা পড়েছেন তুহাদ্দূন। তা-তে পেশ, আলিফ বহাল, আর অর্থ ওয়া লা তুহাফিযূন, মোটামুটি: তোমরা পাহারা দাও না।"
          },
          {
            "en": "Al-Qurtubi also reports a reading tuhaddun, with damma on the ta, and gives it a chain of names: Ibrahim, ash-Shayzari from al-Kisa'i, and as-Sulami. At-Tabari then states his own verdict. These are known readings among the readers of the cities, he says; the three readings are sound in meaning, and whichever of them the reader recites, he is correct. So al-Qurtubi records that Abu 'Ubayd chose the Kufan reading, while at-Tabari declines to prefer any of the three. Neither is chosen here.",
            "bn": "কুরতুবীও তুহাদ্দূন পাঠের উল্লেখ করেন, তা-তে পেশ দিয়ে, আর এর সঙ্গে কয়েকটি নাম জুড়ে দেন: ইবরাহীম, কিসাঈ থেকে শাইযারী, আর সুলামী। এরপর তাবারী নিজের রায় দেন। তাঁর ভাষায়, এগুলো বিভিন্ন নগরের কারীদের কাছে পরিচিত কিরাআত। তিনটি কিরাআতের অর্থই সঠিক, পাঠক যেটাই পড়ুন, ঠিক পড়েছেন। তাহলে দাঁড়াল এই: কুরতুবী জানান, আবু উবাইদ কুফার পাঠটি বেছে নিয়েছিলেন, আর তাবারী তিনটির কোনোটিকেই অন্যটির উপর প্রাধান্য দেন না। এখানে কোনোটিকেই বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "From Food to Feeding",
          "bn": "খাবার থেকে খাওয়ানো"
        },
        "p": [
          {
            "en": "The verse's noun is ta'am, and five of the Arabic commentaries consulted for it put it'am, feeding, in its place: at-Tabari in explaining tahuddun, al-Qurtubi, al-Baghawi, as-Sa'di and the Muyassar. Ma'arif al-Qur'an's English has to feed the needy. In these glosses the phrase names an act done for a poor person, the feeding, rather than the food itself. As-Sa'di also widens the people meant: al-mahawij min al-masakin wal-fuqara, those in need among the poor and the destitute.",
            "bn": "আয়াতের বিশেষ্যটি তাআম। অথচ এ আয়াতের জন্য আনা আরবি তাফসীরগুলোর ৫টি তার জায়গায় বসায় ইতআম, মানে খাওয়ানো: তাহুদ্দূন পাঠ ব্যাখ্যায় তাবারী, তারপর কুরতুবী, বাগাভী, সা'দী আর মুয়াসসার। মাআরিফুল কুরআনের ইংরেজিতেও আছে অভাবীকে খাওয়ানোর কথা। এসব ব্যাখ্যায় কথাটা খাবারের নাম নয়, অভাবী মানুষের জন্য করা একটা কাজের নাম: খাওয়ানো। সা'দী কাদের কথা, সেটাও বিস্তৃত করেন: আল-মাহাউইজ মিনাল মাসাকীন ওয়াল ফুকারা, মানে মিসকীন আর ফকীরদের মধ্যে যারা অভাবগ্রস্ত।"
          },
          {
            "en": "Al-Qurtubi's first gloss draws the circle small and close. Those at fault do not command ahlihim, their own households, to feed a miskin who comes to them. The poor man is at the door, and the instruction that was never given would have been given at home. Ibn Kathir's Arabic draws it wider: they do not command al-ihsan, doing good, to the poor and the needy. His abridged English says the same, that they do not command that the poor and the needy be treated with kindness.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যা বৃত্তটা ছোট আর কাছের করে আঁকে। দোষীরা নিজেদের আহল, মানে ঘরের লোকদের হুকুম করে না, যে মিসকীন তাদের কাছে আসে তাকে খাওয়াতে। গরিব মানুষটি দাঁড়িয়ে আছে দরজায়, আর যে নির্দেশটা কখনো দেওয়া হয়নি, তা দেওয়ার কথা ছিল ঘরের ভেতরেই। ইবন কাসীরের আরবি পাঠ বৃত্তটা বড় করে: তারা গরিব আর মিসকীনদের প্রতি ইহসান, মানে সদাচরণের হুকুম করে না। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: গরিব-মিসকীনের সঙ্গে সদয় আচরণ করতে তারা হুকুম করে না।"
          },
          {
            "en": "These are differences of reach rather than contradictions, and they are worth keeping apart. Al-Qurtubi pictures a householder and a caller at the door. As-Sa'di pictures people who fail to prompt each other. Ibn Kathir widens the object from food to kindness. Each reading is set out here under its author's name. The commentators do not rank them against each other, and neither does this article.",
            "bn": "এগুলো পরস্পরবিরোধী কথা নয়, পরিধির পার্থক্য। তবু আলাদা করে রাখা দরকার। কুরতুবীর ছবিতে আছেন এক গৃহকর্তা আর দরজায় আসা এক অভাবী। সা'দীর ছবিতে এমন মানুষজন, যারা একে অপরকে তাগিদ দেয় না। ইবন কাসীর বিষয়টা খাবার থেকে সদাচরণ পর্যন্ত বাড়িয়ে নেন। প্রতিটি ব্যাখ্যা এখানে তার লেখকের নামেই রাখা হলো। তাফসীরকারেরা এগুলোর মধ্যে কোনটা আগে কোনটা পরে, সে ক্রম ঠিক করেন না, এই লেখাও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Urging Dries Up",
          "bn": "তাগিদ কেন শুকিয়ে যায়"
        },
        "p": [
          {
            "en": "As-Sa'di is the only commentator here who names a cause. Some of you do not urge others to feed the needy, he says, and that is because of shuhh, tight-fistedness, over this world, and the love of it, intense and settled firmly in the hearts. Offered as this article's reading of his gloss: the silence is not mere forgetfulness. A person who holds tightly to what he has finds it hard to tell another to loosen his grip. The love of wealth has a verse of its own at 89:20, and is left to it.",
            "bn": "এখানে কারণের কথা বলেন কেবল সা'দী। তাঁর ভাষায়, তোমাদের কেউ অন্যকে অভাবীকে খাওয়াতে তাগিদ দেয় না, কারণ দুনিয়ার ব্যাপারে আছে শুহ্হ, মানে কৃপণতা, আর দুনিয়ার প্রতি এমন তীব্র ভালোবাসা, যা অন্তরে শক্ত করে গেড়ে বসেছে। এই লেখার নিজের পাঠ হিসেবে বলা যায়: চুপ থাকাটা নিছক ভুলে যাওয়া নয়। যে নিজের জিনিস শক্ত মুঠিতে ধরে রাখে, অন্যকে মুঠি আলগা করতে বলা তার পক্ষে কঠিন। সম্পদের প্রতি ভালোবাসার জন্য আলাদা আয়াত আছে, ৮৯:২০। সে আলোচনা সেখানেই থাকুক।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this the second evil trait of the unbelievers in the passage, and draws a rule from the way the verse condemns it: the style, it says, indicates that it is an obligation of the affluent to spend on the poor and indigent from their own wealth. Then it turns to those without means. Obviously, it says, the poor are unable to spend owing to lack of means, but they should at least encourage others to feed the needy. On this reading the verb of the verse leaves nobody outside it.",
            "bn": "মাআরিফুল কুরআন একে এ অংশে বর্ণিত অবিশ্বাসীদের দ্বিতীয় মন্দ স্বভাব বলে। আর আয়াত যে ভঙ্গিতে এর নিন্দা করে, তা থেকে একটা বিধান টানে। তার মতে এই ভঙ্গি বলে দেয়, নিজের সম্পদ থেকে গরিব-অভাবীদের জন্য খরচ করা সচ্ছলদের উপর দায়িত্ব। এরপর সে ফেরে যাদের সামর্থ্য নেই তাদের দিকে। স্পষ্টতই গরিবেরা অর্থের অভাবে খরচ করতে পারে না, সে বলে, কিন্তু অন্তত অন্যদের অভাবীকে খাওয়াতে উৎসাহ দেওয়া তাদের উচিত। এই পাঠে আয়াতের ক্রিয়াটি কাউকে বাইরে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside a Line in al-Ma'un",
          "bn": "সূরা মাউনের এক লাইনের পাশে"
        },
        "p": [
          {
            "en": "Ibn Kathir, commenting on 107:3, sets this verse beside it. There the surah describes the man who denies the Recompense, and 107:3 reads wa la yahuddu 'ala ta'am al-miskin, and he does not urge the feeding of the poor. Ibn Kathir cites 89:17 and 89:18 as its parallel and then defines the miskin there: the poor man who has nothing to sustain him and suffice his needs. The module's entry on 107:1 takes up that surah.",
            "bn": "ইবন কাসীর ১০৭:৩ আয়াতের ব্যাখ্যায় এ আয়াতটিকে তার পাশে রাখেন। সেখানে সূরাটি বলছে প্রতিদান দিবস অস্বীকারকারী লোকের কথা। ১০৭:৩ আয়াতে আছে ওয়া লা ইয়াহুদ্দু আলা তাআমিল মিসকীন: আর সে মিসকীনকে খাওয়াতে তাগিদ দেয় না। ইবন কাসীর এর সমান্তরাল হিসেবে ৮৯:১৭ ও ৮৯:১৮ উদ্ধৃত করেন, তারপর সেখানে মিসকীনের সংজ্ঞা দেন: সেই গরিব, যার নিজেকে টিকিয়ে রাখার মতো, প্রয়োজন মেটানোর মতো কিছুই নেই। সূরাটি নিয়ে আলোচনা আছে এই মডিউলের ১০৭:১ অংশে।"
          },
          {
            "en": "Both verses have 5 Arabic words, and four of them are the same. The difference is the verb. In 107:3 it is yahuddu, the simple first form, singular and in the third person, said about one man. Here it is tahaddun, the sixth form, plural and addressed directly. Read side by side, as this article's own observation, the first describes a man who does not urge; the second describes a group in which nobody urges anybody. The failure in 89:18 belongs to the circle, and not only to each person in it.",
            "bn": "দুই আয়াতেই আরবি শব্দ ৫টি, তার চারটিই হুবহু এক। পার্থক্য শুধু ক্রিয়ায়। ১০৭:৩ আয়াতে তা ইয়াহুদ্দু, প্রথম রূপের সরল ক্রিয়া, একবচন, একজন মানুষের সম্পর্কে বলা। এখানে তাহাদ্দূন, ষষ্ঠ রূপ, বহুবচন, সরাসরি সম্বোধন। পাশাপাশি রেখে পড়লে, এই লেখার নিজের পর্যবেক্ষণে, প্রথমটি এমন এক লোকের ছবি, যে তাগিদ দেয় না। দ্বিতীয়টি এমন এক দলের ছবি, যেখানে কেউ কাউকে তাগিদ দেয় না। ৮৯:১৮ আয়াতের ব্যর্থতা তাই গোটা বৃত্তের, শুধু তার প্রত্যেক সদস্যের আলাদা আলাদা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Charge Stops",
          "bn": "অভিযোগের সীমানা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse charges the people the passage addresses, those who read their fortune as their worth; Ma'arif al-Qur'an names them as the unbelievers, and the Muyassar speaks to them directly as you. It speaks only of what it names, and it licenses nothing against any living person or community. It names no group a reader may point at today, and it gives nobody a way of judging whether a neighbour's giving is enough or whether a family's wealth is clean.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতের অভিযোগ সেই লোকদের বিরুদ্ধে, যাদের এ অংশ সম্বোধন করছে, যারা নিজের ভাগ্যকেই নিজের মর্যাদা ভেবেছিল। মাআরিফুল কুরআন তাদের অবিশ্বাসী বলে চিহ্নিত করে, আর মুয়াসসার তাদের সরাসরি তোমরা বলে সম্বোধন করে। আয়াতটি ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের কোনো দলকে আঙুল তুলে দেখানোর মতো নামও এতে নেই। প্রতিবেশীর দান যথেষ্ট কি না, কোনো পরিবারের সম্পদ হালাল কি না, সে রায় দেওয়ার উপায়ও কাউকে দেয় না।"
          },
          {
            "en": "No tafsir consulted for this verse attaches a hadith to it. The single narration in Ibn Kathir's grouped passage, on the guardian of the orphan, belongs to 89:17, so this article quotes none. The commentators' own correction also cuts against using the verse as a verdict on others: wealth, on Ibn Kathir's account, is given to those Allah loves and to those He does not, so it proves nothing about anyone's standing. The only person this article turns the verse towards is its reader.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের একসঙ্গে ব্যাখ্যা করা অংশে একটিমাত্র বর্ণনা আছে, ইয়াতীমের অভিভাবক নিয়ে, তবে সেটি ৮৯:১৭ আয়াতের। তাই এই লেখা কোনো হাদিস উদ্ধৃত করছে না। অন্যের উপর রায় দিতে আয়াতটি ব্যবহারের বিরুদ্ধে তাফসীরকারদের নিজেদের সংশোধনীও দাঁড়ায়। ইবন কাসীরের বর্ণনায়, আল্লাহ যাদের ভালোবাসেন তাদেরও সম্পদ দেন, যাদের ভালোবাসেন না তাদেরও। তাই সম্পদ কারও মর্যাদার প্রমাণ নয়। এই লেখা আয়াতটিকে ফেরায় কেবল পাঠকের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation, Plainly Labelled",
          "bn": "এক আহ্বান, নিজের পাঠ বলে চিহ্নিত"
        },
        "p": [
          {
            "en": "What follows is this article's own reading, not a ruling the commentators give. The verse faults a silence. Al-Qurtubi's householder fails to give an instruction at home; as-Sa'di's people fail to prompt each other; and Ma'arif al-Qur'an asks even the poor, who cannot spend, to encourage others. In each, the weight falls on what was not said. That makes the verse a question every reader can put to himself without accusing anybody else: in my house and among my friends, is feeding the hungry ever spoken of, and by whom?",
            "bn": "এরপর যা বলা হচ্ছে, তা এই লেখার নিজের পাঠ, তাফসীরকারদের দেওয়া কোনো বিধান নয়। আয়াতটি এক নীরবতাকে দোষ দেয়। কুরতুবীর গৃহকর্তা ঘরে নির্দেশটা দেন না। সা'দীর মানুষজন একে অপরকে তাগিদ দেয় না। আর মাআরিফুল কুরআন এমনকি খরচ করতে অক্ষম গরিবকেও বলে অন্যদের উৎসাহ দিতে। সবখানেই ভার পড়ছে না-বলা কথার উপর। ফলে আয়াতটি এমন এক প্রশ্ন হয়ে ওঠে, যা যেকোনো পাঠক অন্য কাউকে দোষ না দিয়ে নিজেকেই করতে পারেন: আমার ঘরে, বন্ধুদের মাঝে ক্ষুধার্তকে খাওয়ানোর কথা কি কখনো ওঠে? উঠলে কে তোলে?"
          },
          {
            "en": "The urging is open to every reader. Some readers can give, and can ask others to give with them. Some cannot give much, and can still name the need to someone who can, which is what Ma'arif al-Qur'an asks of them. The passage moves on from here to inheritance and the love of wealth in 89:19 and 89:20. This verse's own share is smaller and nearer: the sentence that nobody in the room said.",
            "bn": "তাগিদ দেওয়ার সুযোগ প্রত্যেক পাঠকের আছে। কেউ নিজে দিতে পারেন, অন্যদেরও সঙ্গে নিয়ে দিতে বলতে পারেন। কেউ বেশি দিতে পারেন না, তবু যার সামর্থ্য আছে, তাকে প্রয়োজনের কথাটা জানাতে পারেন। মাআরিফুল কুরআন তাদের কাছে ঠিক এটুকুই চায়। এখান থেকে অংশটি এগিয়ে যায় উত্তরাধিকার আর সম্পদপ্রীতির দিকে, ৮৯:১৯ ও ৮৯:২০ আয়াতে। এ আয়াতের নিজের ভাগ ছোট, আর কাছের: ঘরের কেউ যে কথাটা মুখে আনেনি।"
          }
        ]
      }
    ]
  },
  "89:19": {
    "sections": [
      {
        "h": {
          "en": "Wealth Someone Left Behind",
          "bn": "কারও রেখে যাওয়া সম্পদ"
        },
        "p": [
          {
            "en": "Wa ta'kuluna at-turatha aklan lamma: and you devour the inheritance with a devouring that is lamm. The verse is four words in the Arabic, and its second half bends back on the verb: you eat, an eating. It is the third charge in the answer that began with no at 89:17. The first two, the orphan left unhonoured and the poor whom nobody urges others to feed (89:18), name things left undone. The third names something that is being done, and done with appetite.",
            "bn": "ওয়া তা'কুলূনাত তুরাসা আকলাল লাম্মা: আর তোমরা মিরাস খেয়ে ফেল, 'লাম্ম' খাওয়ায়। আরবিতে আয়াতটিতে শব্দ চারটি। শেষ অংশে খাওয়ার কথাটাই আবার ফিরে আসে: তোমরা খাও, এমন এক খাওয়া। ৮৯:১৭ আয়াতে 'না' দিয়ে যে জবাব শুরু হয়েছিল, এটি তার তৃতীয় অভিযোগ। প্রথম দুটিতে ছিল না-করা কাজের কথা: ইয়াতীমকে সম্মান না করা, আর মিসকিনকে খাওয়াতে একে অন্যকে তাগিদ না দেওয়া (৮৯:১৮)। এবারের কাজটি করা হচ্ছে, আর করা হচ্ছে লোভের সঙ্গে।"
          },
          {
            "en": "At-turath is the inheritance, al-mirath; at-Tabari, al-Baghawi and Ibn Kathir all gloss it with that one word, and as-Sa'di says it is the wealth that is left behind. Al-Qurtubi explains its shape: it was wurath, from the verb for inheriting, and a ta' was put in place of the waw, as in several other words. The article on 12:73 meets the same change in the word of an oath. So what lies on the table in this verse is not a stranger's goods. It belonged to someone who has died, and it was on its way to those left behind.",
            "bn": "তুরাস মানে মিরাস। তাবারী, বাগাভী আর ইবন কাসীর তিনজনই এই এক শব্দে অর্থ করেছেন। সা'দী বলেন, পেছনে রেখে যাওয়া সম্পদ। শব্দটার গড়ন বুঝিয়ে দেন কুরতুবী: আসলে ছিল ওয়ুরাস, মিরাস পাওয়ার ক্রিয়া থেকে। পরে ওয়াওয়ের জায়গায় তা বসেছে, যেমন আরও কয়েকটি শব্দে হয়েছে। ১২:৭৩ আয়াতের লেখায় একই বদল দেখা যায় এক কসমের শব্দে। তাহলে এ আয়াতে দস্তরখানে যা রাখা, তা অচেনা কারও জিনিস নয়। তার মালিক মারা গেছেন, আর তা যাচ্ছিল তাঁর রেখে যাওয়া মানুষদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Left on the Table",
          "bn": "দস্তরখানে কিছুই বাকি নেই"
        },
        "p": [
          {
            "en": "What kind of eating is lamm? At-Tabari answers with a meal. You eat the inheritance, O people, he writes, with a hard eating that leaves nothing of it. He takes this from an expression of the Arabs, lamamtu ma 'ala al-khiwan, said by someone who has eaten what was on the table and come to the end of all of it. Al-Baghawi passes on the same expression. As-Sa'di needs no table to say much the same: you eat it swiftly, leaving none of it behind.",
            "bn": "লাম্ম খাওয়াটা কেমন? তাবারী উত্তর দেন খাবারের এক ছবি দিয়ে। তিনি লেখেন, হে মানুষ, তোমরা মিরাস খাও প্রচণ্ড খাওয়ায়, তার কিছুই বাকি রাখ না। আরবেরা বলত, লামামতু মা আলাল খিওয়ান। দস্তরখানে যা ছিল সবটুকু খেয়ে শেষ করলে এ কথা বলা হতো। তাবারীর মতে আয়াতের শব্দটা সেখান থেকেই নেওয়া। বাগাভীও এ কথাটি এনেছেন। সা'দী দস্তরখানের ছবি ছাড়াই প্রায় একই কথা বলেন: তোমরা তা দ্রুত সাবাড় কর, কিছুই অবশিষ্ট রাখ না।"
          },
          {
            "en": "The early explanations that at-Tabari gathers run close together without being identical. Some hear force: Ibn 'Abbas (RA) in one report, Qatada and ad-Dahhak all say shadid, intense, and al-Qurtubi gives that word from as-Suddi as well. Others hear the manner of swallowing: Ibn 'Abbas (RA) in a second report says saff, gulping down, and Mujahid says that lamm is saff and adds a few words, the rolling up of everything. The Muyassar's own wording is the first, an intense eating. None of these is preferred here.",
            "bn": "তাবারী প্রথম যুগের যেসব ব্যাখ্যা জড়ো করেছেন, সেগুলো কাছাকাছি, তবে হুবহু এক নয়। কেউ শোনেন তীব্রতা। একটি বর্ণনায় ইবন আব্বাস (রাঃ), আর কাতাদা ও দাহহাক বলেন 'শাদীদ', প্রচণ্ড। কুরতুবী সুদ্দী থেকেও এ শব্দটি এনেছেন। কারও কানে বাজে গেলার ধরন। অন্য এক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন 'সাফফ', গোগ্রাসে গেলা। মুজাহিদও বলেন লাম্ম মানে সাফফ, সঙ্গে যোগ করেন: সবকিছু গুটিয়ে নেওয়া। মুয়াসসারের নিজের ভাষা প্রথমটির মতো, প্রচণ্ড খাওয়া। এখানে কোনোটিকে অন্যটির উপরে রাখা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Also Mends",
          "bn": "যে শব্দ জোড়াও দেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes down to the root. In the speech of the Arabs, he says, lamm is at its base gathering: lamamtu ash-shay', I gathered the thing. From it comes a prayer for someone whose life has come apart, lamma Allahu sha'thahu, may Allah gather what has scattered of his affairs. From it too comes a compliment to a house, that it is lamuma, because it gathers people, cares for them and brings them together. He also quotes al-Layth, for whom lamm is a strong gathering.",
            "bn": "কুরতুবী শব্দটার গোড়ায় যান। তিনি বলেন, আরবদের কথায় লাম্মের মূল অর্থ জড়ো করা। লামামতুশ শাই মানে, জিনিসটা আমি জড়ো করলাম। যার জীবন এলোমেলো হয়ে গেছে, তার জন্য এ শব্দেই দোয়া করা হয়: লাম্মাল্লাহু শা'সাহু, আল্লাহ তার ছড়িয়ে পড়া সব বিষয় গুছিয়ে দিন। এ শব্দে ঘরের প্রশংসাও হয়: ঘরটি 'লামূমা', কারণ সে ঘর মানুষকে কাছে টানে, তাদের যত্ন নেয়, এক জায়গায় মেলায়। লায়সের কথাও তিনি আনেন, যাঁর মতে লাম্ম হলো জোরের সঙ্গে জড়ো করা।"
          },
          {
            "en": "He also brings a line he gives to an-Nabigha: you will not keep a brother whom you do not gather in, dishevelled as he is, for which of men is without flaw? (our translation). As this article reads it, then, the word carries no blame of its own. One verb can describe holding on to a brother with all his faults, and it can describe sweeping a whole estate onto one plate. Both can be in the room on the day an inheritance is opened. The blame in the verse comes from what is gathered, and from whom.",
            "bn": "নাবিগার নামে একটি কবিতার লাইনও তিনি আনেন: যে ভাইকে তার উশকোখুশকো অবস্থাতেই তুমি কাছে টেনে নাও না, তাকে তুমি ধরে রাখতে পারবে না; নিখুঁত মানুষ আর কে আছে? (আমাদের অনুবাদ)। তাই এ লেখার পাঠে, শব্দটা নিজে কোনো দোষ বয়ে আনে না। একই ক্রিয়ায় দোষত্রুটিসহ এক ভাইকে আগলে রাখাও বোঝায়, আবার গোটা মিরাস নিজের পাতে টেনে নেওয়াও বোঝায়। মিরাস ভাগের দিন একই ঘরে দুটোই থাকতে পারে। আয়াতে দোষটা আসে কী জড়ো করা হচ্ছে আর কার কাছ থেকে, সেখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Portion and His Companion's",
          "bn": "নিজের ভাগ, সঙ্গীর ভাগও"
        },
        "p": [
          {
            "en": "Gathering opens the way to the next reading, which looks less at the manner of eating than at whose food it was. Al-Hasan says of the verse: his share and his companion's share. Bakr ibn 'Abdullah says that lamm is overstepping in inheritance, a man eating his own inheritance and that of others. Al-Baghawi explains the intense eating the same way: a man eats his own share and the share of someone else. The Muyassar names the second half, the rights of others in the inheritance. On this reading two portions go into a single mouthful, and nothing on the plate shows where the first ended.",
            "bn": "জড়ো করার এই অর্থ থেকে পরের ব্যাখ্যাটা বোঝা সহজ হয়। এখানে প্রশ্ন খাওয়ার ধরন নিয়ে ততটা নয়, যতটা খাবারটা কার তা নিয়ে। হাসান আয়াতটি নিয়ে বলেন: নিজের ভাগ আর সঙ্গীর ভাগ। বাকর ইবন আবদুল্লাহ বলেন, লাম্ম হলো মিরাসে সীমা ছাড়ানো: নিজের মিরাস খাওয়া, অন্যেরটাও খাওয়া। বাগাভীও প্রচণ্ড খাওয়াকে এভাবেই বোঝান: নিজের ভাগের সঙ্গে অন্যের ভাগ খাওয়া। মুয়াসসার বলে দ্বিতীয় অংশটার কথা, মিরাসে অন্যদের হক। এ পাঠে দুটি ভাগ এক লোকমায় মিশে যায়, কোনটা কোথায় শেষ হয়েছিল তা আর চেনার উপায় থাকে না।"
          },
          {
            "en": "Two more voices turn to a question that was never asked. Ibn Zayd describes someone who eats everything he finds and does not ask about it, eating what is his and what is his companion's, not knowing whether it is lawful or unlawful. Ibn Kathir's gloss is wider: from whatever side it came to them, lawful or unlawful. Beside al-Hasan the difference is small but real. For al-Hasan the fault lies in a second share taken along with the first; for Ibn Zayd it begins earlier, in not caring to find out. This article leaves the readings side by side.",
            "bn": "আরও দুজনের কথা যায় এমন এক প্রশ্নের দিকে, যা কেউ করেনি। ইবন যায়দ বলেন সেই লোকের কথা, যে সামনে যা পায় সবই খায়, কিছু জিজ্ঞেস করে না। নিজেরটা খায়, সঙ্গীরটাও খায়, হালাল না হারাম তা জানেও না। ইবন কাসীরের ব্যাখ্যা আরও ছড়ানো: যেদিক থেকেই তাদের হাতে আসুক, হালাল হোক বা হারাম। হাসানের কথার পাশে রাখলে তফাতটা ছোট, তবে সত্যিকারের। হাসানের কাছে দোষ হলো নিজের ভাগের সঙ্গে আরেকটি ভাগ নেওয়া। ইবন যায়দের কাছে দোষের শুরু আরও আগে, জানতে না চাওয়ায়। এ লেখা ব্যাখ্যাগুলোকে পাশাপাশিই রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Shares That Had an Owner",
          "bn": "যে ভাগের মালিক ছিল"
        },
        "p": [
          {
            "en": "Whose shares were these? Al-Qurtubi's first answer takes the reader two verses back: the inheritance here is the inheritance of orphans. Read so, the child who is not honoured in 89:17 may be the very child whose property is eaten in 89:19. Al-Baghawi and Ibn Zayd describe a custom: people then gave no inheritance to women or to children, and ate their portion. Ibn Zayd then recited part of 4:127, on orphan girls who are not given what is written for them, and on children treated as weak. Ma'arif al-Qur'an names orphans, widows and people who are absent.",
            "bn": "এ ভাগগুলো ছিল কার? কুরতুবীর প্রথম উত্তর পাঠককে দুই আয়াত পেছনে নিয়ে যায়: এখানে মিরাস মানে ইয়াতীমদের মিরাস। এভাবে পড়লে ৮৯:১৭ আয়াতে যে শিশু সম্মান পায়নি, ৮৯:১৯ আয়াতে হয়তো তারই সম্পদ খাওয়া হচ্ছে। বাগাভী আর ইবন যায়দ এক প্রথার কথা বলেন: তখনকার লোকেরা নারী আর শিশুদের মিরাস দিত না, তাদের অংশ নিজেরাই খেয়ে ফেলত। ইবন যায়দ এরপর ৪:১২৭ আয়াতের অংশ পড়েন। সেখানে আছে সেই ইয়াতীম মেয়েদের কথা, যাদের জন্য লেখা হক তাদের দেওয়া হয় না, আর দুর্বল করে রাখা শিশুদের কথা। মাআরিফুল কুরআন নাম নেয় ইয়াতীম, বিধবা আর অনুপস্থিত মানুষের।"
          },
          {
            "en": "The custom has articles of its own. The one on 4:7 shows how the Qur'an ended it, the one on 4:127 takes up the orphan girl's right, and the one on 107:2 gives the slogan by which fighters alone were called heirs. The warning about eating orphans' wealth is at 4:10, and the shares themselves are at 4:11 and 4:12. What 89:19 shows is the other end of the act. Where 4:7 speaks up for the person who was shut out, this verse turns to the person who ate, and says it to their face: you devour.",
            "bn": "এ প্রথার কথা অন্য লেখায় আছে। ৪:৭ আয়াতের লেখা দেখায় কুরআন কীভাবে এর ইতি টেনেছে। ৪:১২৭ আয়াতের লেখা ধরে ইয়াতীম মেয়ের হকের কথা। আর ১০৭:২ আয়াতের লেখায় আছে সেই স্লোগান, যা দিয়ে শুধু যোদ্ধাদের ওয়ারিশ বলা হতো। ইয়াতীমের সম্পদ খাওয়ার সতর্কবাণী ৪:১০ আয়াতে, আর কার কোন অংশ তা ৪:১১ ও ৪:১২ আয়াতে। ৮৯:১৯ দেখায় একই ঘটনার অন্য প্রান্ত। ৪:৭ কথা বলে তার পক্ষে, যাকে বাইরে রাখা হয়েছিল। এ আয়াত ফেরে যে খেয়েছে তার দিকে, আর মুখের উপর বলে দেয়: তোমরা খেয়ে ফেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two More Readings From al-Qurtubi",
          "bn": "কুরতুবীর আরও দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further explanations that the other commentaries read here do not have. The first he introduces only with 'it is said': they eat what the dead person gathered by wrongdoing, and do so knowing it, so that the eating sweeps together its unlawful and its lawful. On this reading the fault is not in how the estate was divided. The wrong is older than the division and came down with the wealth. What an heir in that position ought to do is a question for a scholar who knows the case, and this article does not answer it.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা দেন, যা এখানে পড়া অন্য তাফসীরগুলোতে নেই। প্রথমটি তিনি আনেন শুধু 'বলা হয়' বলে: মৃত ব্যক্তি জুলুম করে যা জমিয়েছিল, তারা জেনেশুনেই তা খায়, ফলে সে খাওয়ায় হারাম আর হালাল একসঙ্গে জড়ো হয়ে যায়। এ পাঠে দোষ মিরাস কীভাবে ভাগ হলো তাতে নয়। অন্যায়টা ভাগেরও আগের, সম্পদের সঙ্গে নেমে এসেছে। এমন অবস্থায় পড়া ওয়ারিশের কী করা উচিত, সে প্রশ্ন এমন আলেমের কাছে, যিনি ঘটনাটা জানেন। এ লেখা তার উত্তর দেয় না।"
          },
          {
            "en": "The second concerns an heir whose share may be entirely his own. The blame can also fall, al-Qurtubi says, on the heir who came into wealth easily, without his forehead sweating for it, and who then spends it wastefully, eating widely of all the foods, drinks and fruits he fancies, as idle heirs do. Here the eating is nearly literal. This reading can reach a person who has wronged no other heir at all. As this article would put it, someone worked for that money, and it is being used as though nobody had.",
            "bn": "দ্বিতীয়টি এমন ওয়ারিশকে নিয়ে, যার ভাগটা হয়তো পুরোপুরি তারই। কুরতুবী বলেন, নিন্দা সেই ওয়ারিশের উপরও আসতে পারে, যে কপালের ঘাম না ঝরিয়ে সহজে সম্পদ পেয়ে গেছে, তারপর তা অপচয় করে। যত খাবার, পানীয় আর ফল মন চায় সব নিয়ে সে ঢালাও খায়, যেমন অকর্মণ্য ওয়ারিশেরা করে। এখানে খাওয়া কথাটা প্রায় আক্ষরিক। এ ব্যাখ্যা এমন মানুষকেও ছুঁতে পারে, যে অন্য কোনো ওয়ারিশের হক মারেনি। এ লেখার ভাষায় বললে, ওই টাকার পেছনে কারও খাটুনি ছিল, অথচ তা খরচ হচ্ছে এমনভাবে যেন কারও ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Name Inheritance at All?",
          "bn": "এত কিছু থাকতে মিরাস কেন?"
        },
        "p": [
          {
            "en": "Wealth can be taken wrongly in many ways, and Ma'arif al-Qur'an offers a reason why this one is named. Mixing lawful and forbidden wealth is not permitted in any transaction, it says. Inheritance is mentioned in particular probably because keeping a greedy eye on it, and running after it, is proof of how greedy for wealth a person has become; it likens that stare to a beast of prey's. An honourable and noble person, it says, would not look at the wealth of the deceased with greedy eyes. The word probably is Ma'arif's own, and it is kept here.",
            "bn": "অন্যায়ভাবে সম্পদ নেওয়ার পথ অনেক। এর মধ্যে মিরাসের নাম কেন এল, মাআরিফুল কুরআন তার একটা কারণ বলে। সে বলে, হালাল আর হারাম সম্পদ মেশানো কোনো লেনদেনেই জায়েজ নয়। তবু আলাদা করে মিরাসের কথা এসেছে সম্ভবত এ জন্য যে, মিরাসের দিকে লোভের চোখে তাকিয়ে থাকা আর তার পেছনে ছোটা দেখিয়ে দেয় মানুষটা সম্পদের জন্য কতটা লোভী। সেই চাউনিকে মাআরিফ তুলনা করে শিকারি জন্তুর সঙ্গে। তার কথায়, সম্মানিত ও মহৎ মানুষ মৃত ব্যক্তির সম্পদের দিকে লোভের চোখে তাকায় না। 'সম্ভবত' কথাটা মাআরিফের নিজের, এখানে তা রেখে দেওয়া হলো।"
          },
          {
            "en": "Who is being spoken to? At-Tabari writes O people, while Ma'arif counts this as the third evil trait of the unbelievers; the article on 89:20 sets out that difference. On any reading, the verse describes a way of taking, as the text describes it, and it licenses nothing against any living person, family or community, Arab or other. No reader may lift the words out and fix them on a brother, an aunt or a cousin. None of the commentaries read here attaches a hadith to this verse, so none is quoted.",
            "bn": "কথাটা বলা হচ্ছে কাকে? তাবারী লেখেন, হে মানুষ। মাআরিফ একে গোনে অবিশ্বাসীদের তৃতীয় মন্দ স্বভাব হিসেবে। ৮৯:২০ আয়াতের লেখায় এ তফাত খুলে বলা আছে। যেভাবেই পড়া হোক, আয়াতটি বর্ণনা করে সম্পদ নেওয়ার একটা ধরন, যেমনটা তার শব্দে আছে। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে, আরব হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না। শব্দগুলো তুলে এনে কোনো ভাই, ফুফু বা চাচাতো ভাইয়ের গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Were Left Out",
          "bn": "বঞ্চিত মানুষটি যদি আপনি হন"
        },
        "p": [
          {
            "en": "Someone may be reading this verse from the other side of the table: told nothing, or told too late, or told that asking would shame the family. What follows is this article's own word and not a commentator's. Look at where the sentence points. Its verb is addressed to whoever eats. Nothing in it blames the person whose share was eaten, asks what they did to deserve it, or calls the loss a sign of anything about them. The hurt is real, and the verse has set the wrong down where it belongs.",
            "bn": "কেউ হয়তো এ আয়াত পড়ছেন দস্তরখানের অন্য পাশে বসে। তাঁকে কিছু জানানো হয়নি, বা জানানো হয়েছে অনেক দেরিতে, অথবা বলা হয়েছে, চাইলে পরিবারের মানসম্মান যাবে। এরপরের কথাগুলো এ লেখার নিজের, কোনো তাফসীরকারের নয়। খেয়াল করুন, বাক্যটা কার দিকে মুখ করে আছে। ক্রিয়াটি বলা হয়েছে যে খায় তাকে। যার ভাগ খাওয়া হলো, আয়াতের কোথাও তাকে দোষ দেওয়া হয়নি। সে কী করেছিল যে এমন হলো, সে প্রশ্নও নেই। এ ক্ষতিকে তার সম্পর্কে কোনো কিছুর আলামতও বলা হয়নি। কষ্টটা সত্যি, আর অন্যায়টা যার, আয়াত তা তার কাছেই রেখেছে।"
          },
          {
            "en": "Nor is it greed to ask for what is yours. 4:7 calls the share of men and of women nasiban mafruda, an obligatory share, be it little or much. What Allah has made obligatory is not a favour for a relative to grant, and wanting it is not the love of wealth that 89:20 blames. You may ask for it. You may ask someone you trust to speak for you, and you may take it to a scholar or a judge. How any particular estate should be settled is for those who can see its details; this page gives no ruling on a real case.",
            "bn": "নিজের প্রাপ্য চাওয়া লোভ নয়। ৪:৭ আয়াত পুরুষের অংশকে, নারীর অংশকেও বলে নাসীবাম মাফরূদা, ফরজ করা অংশ, পরিমাণ অল্প হোক বা বেশি। আল্লাহ যা ফরজ করেছেন, তা কোনো আত্মীয়ের দয়ার দান নয়। তা চাওয়া মানে সেই সম্পদপ্রেমও নয়, ৮৯:২০ আয়াত যার নিন্দা করে। আপনি তা চাইতে পারেন। ভরসার কাউকে বলতে পারেন আপনার হয়ে কথা বলতে, আলেম বা বিচারকের কাছেও যেতে পারেন। কোন মিরাসের ফয়সালা কীভাবে হবে, তা বলবেন তাঁরা, যাঁরা সব খুঁটিনাটি দেখতে পান। এ পাতা বাস্তব কোনো ঘটনার রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the First Mouthful",
          "bn": "হাত বাড়ানোর আগের প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse can also be read by whoever sits at the head of the table, with the keys, the papers and the account numbers in hand. This too is the article's own reading. Al-Hasan's words suggest a first question: have the two shares been told apart? Ibn Zayd's suggest a second: has anyone asked? Both are easiest before the first mouthful, while the estate is still whole and everyone with a claim can be named, including the child, the widow and the relative who lives far away.",
            "bn": "দস্তরখানের মাথায় যিনি বসে আছেন, চাবি, কাগজপত্র আর হিসাবের নম্বর যাঁর হাতে, আয়াতটি তিনিও পড়তে পারেন। এটাও এ লেখার নিজের পাঠ। হাসানের কথা থেকে উঠে আসে প্রথম প্রশ্ন: ভাগ দুটি কি আলাদা করা হয়েছে? ইবন যায়দের কথা থেকে ওঠে দ্বিতীয়টি: কেউ কি জিজ্ঞেস করেছে? প্রথম লোকমার আগেই দুটো প্রশ্ন করা সবচেয়ে সহজ। তখনো সম্পদ অক্ষত, আর যাদের হক আছে তাদের সবার নাম বলা যায়, শিশুটির, বিধবার, দূরে থাকা আত্মীয়েরও।"
          },
          {
            "en": "At-Tabari's image can stay with the reader too, though what is drawn from it here is again the article's own. A cleared table looks the same whether one person ate or everyone did, and only those who sat around it know. But this verse is spoken to the eaters, and to be told you devour is to learn that the One speaking has seen the table. 89:20 goes on to name the love behind the appetite, and 89:21 turns to the Day when the earth is pounded flat. While a person lives, a share swallowed along with one's own can still be counted out and handed back.",
            "bn": "তাবারীর ছবিটাও পাঠকের সঙ্গে থেকে যেতে পারে, তবে তা থেকে এখানে যা বলা হচ্ছে তা আবারও এ লেখার নিজের কথা। একজন খেয়েছে না সবাই খেয়েছে, খালি দস্তরখান দেখে তা বোঝা যায় না। জানে শুধু যারা চারপাশে বসেছিল। কিন্তু এ আয়াত বলা হচ্ছে যারা খেয়েছে তাদেরই। 'তোমরা খেয়ে ফেল' শোনার মানে এটাও জেনে যাওয়া যে, যিনি বলছেন তিনি দস্তরখানটা দেখেছেন। এরপর ৮৯:২০ আয়াত নাম নেয় এই ক্ষুধার পেছনের ভালোবাসার, আর ৮৯:২১ আয়াত ফেরে সেই দিনের দিকে, যেদিন পৃথিবীকে গুঁড়িয়ে সমান করা হবে। মানুষ যতদিন বেঁচে আছে, নিজের ভাগের সঙ্গে গিলে ফেলা অন্যের ভাগ গুনে ফিরিয়ে দেওয়ার সুযোগ থাকে।"
          }
        ]
      }
    ]
  },
  "89:20": {
    "sections": [
      {
        "h": {
          "en": "The Last Charge Is a Love",
          "bn": "শেষ অভিযোগটি এক ভালোবাসা"
        },
        "p": [
          {
            "en": "Wa tuhibbuna al-mala hubban jamma: and you love wealth with a love that is jamm. The verse is four words in the Arabic, and its verb and the noun after the object come from one root, you love and a love. It closes a short run of charges. Just before it, 89:15 and 89:16 report the claim of man: when his Lord is generous to him he says, my Lord has honoured me, and when his provision is restricted he says, my Lord has humiliated me. Then 89:17 opens with kalla, no, and the charges begin.",
            "bn": "ওয়া তুহিব্বূনাল মালা হুব্বান জাম্মা: আর তোমরা সম্পদকে ভালোবাস 'জাম্ম' ভালোবাসায়। আরবিতে আয়াতটি মাত্র চারটি শব্দ। ক্রিয়াপদ আর কর্মের পরের বিশেষ্যটি একই ধাতু থেকে এসেছে: ভালোবাস, ভালোবাসায়। ছোট্ট এক অভিযোগের ধারা এ আয়াতে এসে থামে। ঠিক আগে ৮৯:১৫ ও ৮৯:১৬ আয়াত মানুষের দাবিটা তুলে ধরে। রব তাকে দান করলে সে বলে, আমার রব আমাকে সম্মান দিয়েছেন। রিযক সংকুচিত হলে বলে, আমার রব আমাকে অপমান করেছেন। তারপর ৮৯:১৭ আয়াত শুরু হয় 'কাল্লা' দিয়ে, অর্থাৎ না, আর অভিযোগগুলো আসতে থাকে।"
          },
          {
            "en": "The charges run through three verses: you do not honour the orphan, you do not urge one another to feed the poor, and you devour inheritance with a greedy devouring. Those verses, 89:17 to 89:19, have their own treatment and are named here only as the setting. The Muyassar reads 89:18 to 89:20 as one passage and first answers the man's assumption: honour lies in obedience to Allah, and humiliation in disobedience to Him. Where the earlier charges name things done or left undone, this last one names a love.",
            "bn": "অভিযোগগুলো ছড়িয়ে আছে তিনটি আয়াতে: তোমরা ইয়াতীমকে সম্মান কর না, মিসকিনকে খাওয়াতে পরস্পরকে উৎসাহ দাও না, আর মিরাসের সম্পদ লোভে গোগ্রাসে খাও। ৮৯:১৭ থেকে ৮৯:১৯ পর্যন্ত এই আয়াতগুলোর আলোচনা আলাদা, এখানে শুধু প্রেক্ষাপট হিসেবে নাম আসছে। মুয়াসসার ৮৯:১৮ থেকে ৮৯:২০ পর্যন্ত একটি অংশ হিসেবে পড়ে, আর শুরুতেই মানুষের ধারণার জবাব দেয়: সম্মান আল্লাহর আনুগত্যে, অপমান তাঁর নাফরমানিতে। আগের অভিযোগগুলো বলে কী করা হয়েছে আর কী করা হয়নি। শেষেরটি বলে এক ভালোবাসার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Gathering in a Basin",
          "bn": "হাউজে জমে ওঠা পানি"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse: you love the gathering of wealth and its acquisition, O people, with a love that is much and intense. He takes jamm from a phrase of the Arabs, qad jamma al-ma'u fi al-hawd, said of water when it has collected in a basin. As a witness he quotes a line of Zuhayr ibn Abi Sulma about a company that comes down to water whose jimam, its gathered pools, are blue. A footnote in the printed text explains jimam as what has gathered and grown much, and the blue as clarity, because no one had come to that water before them to stir it.",
            "bn": "তাবারী নিজের ভাষায় আয়াতটির ব্যাখ্যা দেন: হে মানুষ, তোমরা সম্পদ জমানো আর তা নিজের করে রাখাকে ভালোবাস, অনেক বেশি ও তীব্র ভালোবাসায়। 'জাম্ম' শব্দটি তিনি নেন আরবদের এক কথা থেকে: কাদ জাম্মাল মাউ ফিল হাওদ, অর্থাৎ হাউজে পানি জমে উঠেছে। সাক্ষী হিসেবে তিনি যুহাইর ইবন আবী সুলমার একটি পঙক্তি আনেন। সেখানে একদল লোক এমন পানির ধারে নামে, যার জমে থাকা জলাশয়গুলো নীল। ছাপা সংস্করণের এক টীকা বলে, 'জিমাম' মানে যা জমে জমে বেড়ে উঠেছে। আর নীল রং পানির স্বচ্ছতার কারণে, কেননা তাদের আগে কেউ সে পানিতে নামেনি, কেউ তা ঘোলা করেনি।"
          },
          {
            "en": "Al-Qurtubi gives the same picture in more detail. Jamm is much; one says jamma al-shay'u yajimmu jumuman, and of water, that it jamma in the basin when it collected and grew much. A related noun names the place where water gathers. Al-jamum is a well with plenty of water, and jumum, read with the vowel u, is said of water that grows much and collects in a well after what was in it has been drawn out. Al-Baghawi keeps to the short form: one says jamma al-ma'u fi al-hawd when the water grew much and collected.",
            "bn": "কুরতুবী একই ছবি আরও খুঁটিয়ে আঁকেন। জাম্ম মানে অনেক। বলা হয় জাম্মাশ শাইউ ইয়াজিম্মু জুমূমান, আর পানির বেলায় বলা হয়, হাউজে পানি 'জাম্মা' করেছে, যখন তা জমে বেড়ে ওঠে। এই ধাতুর আরেকটি শব্দ বোঝায় সেই জায়গা, যেখানে পানি এসে জমে। 'জামূম' হলো প্রচুর পানির কূপ। আর পেশ দিয়ে পড়া 'জুমূম' বলা হয় তখন, যখন কূপ থেকে পানি তুলে নেওয়ার পর আবার তাতে পানি বেড়ে জমে ওঠে। বাগাভী ছোট করে বলেন: হাউজে পানি বেড়ে জমে উঠলে বলা হয় জাম্মাল মাউ ফিল হাওদ।"
          },
          {
            "en": "Al-Qurtubi also quotes a line of poetry, ascribed in his editor's brackets to Abu Khirash al-Hudhali: in taghfir allahumma taghfir jamma, wa ayyu 'abdin laka la alamma. If You forgive, O Allah, You forgive abundantly, and what servant of Yours has not fallen into some slight fault? There the same word praises the abundance of Allah's forgiveness. This article draws one observation from that: the word jamm carries no blame of itself. Any blame in the verse comes from what the abundance attaches to, a point Ma'arif al-Qur'an makes outright, as a later section shows.",
            "bn": "কুরতুবী একটি কবিতার পঙক্তিও উদ্ধৃত করেন। সম্পাদকের বন্ধনীতে তা আবু খিরাশ হুযালীর বলে উল্লেখ আছে: ইন তাগফির আল্লাহুম্মা তাগফির জাম্মা, ওয়া আইয়ু আবদিন লাকা লা আলাম্মা। হে আল্লাহ, আপনি ক্ষমা করলে অঢেল ক্ষমা করেন, আর আপনার এমন কোন বান্দা আছে, যে ছোটখাটো ভুলে জড়ায়নি? সেখানে এই একই শব্দ আল্লাহর ক্ষমার প্রাচুর্যের প্রশংসা করছে। এ লেখা সেখান থেকে একটি কথা টানে: 'জাম্ম' শব্দে নিজে থেকে কোনো নিন্দা নেই। আয়াতে যে নিন্দা, তা আসে প্রাচুর্যটা কিসের সঙ্গে জুড়েছে তা থেকে। মাআরিফুল কুরআন কথাটা সরাসরি বলে, পরের এক অংশে তা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Much, or Intense?",
          "bn": "অনেক, নাকি তীব্র?"
        },
        "p": [
          {
            "en": "At-Tabari then lists the early glosses with their chains, and they fall along two lines. One line is intensity. Ibn 'Abbas, in one chain, says shadid, intense; Qatada says a love that is intense; Ibn Zayd says al-jamm is al-shadid. The other line is quantity. Mujahid says al-jamm is al-kathir, much, while Ibn 'Abbas in a second chain, and ad-Dahhak, both say that they love the abundance of wealth, which moves the muchness from the love onto the wealth. At-Tabari's own gloss holds both together, kathiran shadidan, and he says the people of interpretation spoke likewise.",
            "bn": "এরপর তাবারী সনদসহ প্রথম যুগের ব্যাখ্যাগুলো তুলে ধরেন। সেগুলো দুটি ধারায় ভাগ হয়ে যায়। একটি ধারা তীব্রতার। একটি সনদে ইবন আব্বাস (রাঃ) বলেন, শাদীদ, অর্থাৎ তীব্র। কাতাদা বলেন, তীব্র ভালোবাসা। ইবন যায়দ বলেন, আল-জাম্ম মানে আশ-শাদীদ। অন্য ধারাটি পরিমাণের। মুজাহিদ বলেন, আল-জাম্ম মানে আল-কাসীর, অনেক। আর আরেক সনদে ইবন আব্বাস (রাঃ) এবং দাহহাক দুজনেই বলেন, তারা সম্পদের প্রাচুর্য ভালোবাসে। এতে 'অনেক' কথাটা ভালোবাসা থেকে সরে গিয়ে বসে সম্পদের গায়ে। তাবারীর নিজের ব্যাখ্যা দুটোকে একসঙ্গে ধরে রাখে: কাসীরান শাদীদান। তিনি বলেন, তাফসীরবিদেরাও এমনই বলেছেন।"
          },
          {
            "en": "The later commentators carry the same pair. Al-Qurtubi and al-Baghawi both say kathir, much, and as-Sa'di says kathiran shadidan, much and intense, as at-Tabari did. Ibn Kathir's Arabic, as consulted, says kathir and then records that some added fahish, gross or immoderate. The abridged English edition renders that clause differently: This increases some of them in their wickedness. The Muyassar says mufrit, excessive, and Ma'arif al-Qur'an says the word jamm means excessive. This article sets the glosses side by side and does not choose among them.",
            "bn": "পরের যুগের তাফসীরকারেরাও এই জোড়াটাই বহন করেন। কুরতুবী ও বাগাভী দুজনেই বলেন কাসীর, অনেক। সা'দী তাবারীর মতোই বলেন কাসীরান শাদীদান, অনেক ও তীব্র। ইবন কাসীরের আরবি পাঠে আছে কাসীর, তারপর লেখা: কেউ কেউ যোগ করেছেন 'ফাহিশ', অর্থাৎ বেহিসাব, মাত্রাছাড়া। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে বাক্যটি এসেছে অন্যভাবে: এটি তাদের কারও কারও দুষ্কর্ম বাড়িয়ে দেয়। মুয়াসসার বলে মুফরিত, সীমাছাড়া। মাআরিফুল কুরআন বলে, জাম্ম মানে অতিরিক্ত। এ লেখা ব্যাখ্যাগুলো পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Love Fastens On",
          "bn": "ভালোবাসা আঁকড়ে ধরে কী"
        },
        "p": [
          {
            "en": "The commentators also differ slightly on what exactly is loved. The verse says al-mal, wealth. At-Tabari reads it as the gathering of wealth and its acquisition. Al-Baghawi says the same and adds a second verb: you love gathering wealth and are infatuated with it, tula'una bihi. Ibn 'Abbas in one report, and ad-Dahhak, speak of loving the abundance of wealth. So the object is read three ways in the sources: wealth itself, the act of amassing it, and the sheer amount of it. Here too the readings stand together, and none is set above the others.",
            "bn": "ভালোবাসার বিষয়টা ঠিক কী, তা নিয়েও তাফসীরকারদের কথায় সামান্য তফাত আছে। আয়াতে আছে 'আল-মাল', সম্পদ। তাবারী একে পড়েন সম্পদ জমানো আর নিজের করে রাখা হিসেবে। বাগাভীও তাই বলেন, সঙ্গে জোড়েন আরেকটি ক্রিয়া: তোমরা সম্পদ জমানো ভালোবাস আর তাতে মোহগ্রস্ত হয়ে থাক, তূলাঊনা বিহী। একটি বর্ণনায় ইবন আব্বাস (রাঃ), আর দাহহাকও, সম্পদের প্রাচুর্য ভালোবাসার কথা বলেন। ফলে উৎসগুলোতে বিষয়টা তিনটি দিক থেকে পড়া হয়েছে: সম্পদ নিজে, তা জমানোর কাজ, আর তার নিছক পরিমাণ। এখানেও পাঠগুলো পাশাপাশি থাকে, কোনোটিকে অন্যটির উপরে তোলা হয় না।"
          },
          {
            "en": "Al-Qurtubi adds a short phrase that widens the circle: kathiran, halalahu wa haramahu, much, its lawful and its unlawful. In his gloss the love takes in both kinds of wealth. The neighbouring verse, 89:19, speaks of devouring inheritance, and the abridged English Ibn Kathir says on that verse, however they can get it, whether lawful or forbidden. That clause belongs to 89:19 and is mentioned only to show the setting. On this verse, the lawful-and-unlawful phrase is al-Qurtubi's, and none of the other commentaries consulted for it repeats the point.",
            "bn": "কুরতুবী ছোট্ট একটি কথা যোগ করে পরিধিটা বাড়িয়ে দেন: কাসীরান, হালালাহু ওয়া হারামাহু, অর্থাৎ অনেক, তার হালালও, তার হারামও। তাঁর ব্যাখ্যায় ভালোবাসাটা দুই ধরনের সম্পদকেই জড়িয়ে নেয়। পাশের আয়াত ৮৯:১৯ মিরাস গিলে খাওয়ার কথা বলে। সেই আয়াতের আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে: যেভাবে পারে সেভাবেই, হালাল হোক বা হারাম। কথাটা ৮৯:১৯ আয়াতের, এখানে শুধু প্রেক্ষাপট দেখাতে আনা হলো। এই আয়াতের বেলায় হালাল-হারামের কথাটি কুরতুবীর। এ আয়াতের জন্য সংগৃহীত অন্য কোনো তাফসীরে তা আর আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Rebuke Faces",
          "bn": "তিরস্কার কাদের মুখোমুখি"
        },
        "p": [
          {
            "en": "The verse speaks to a you in the plural, and the commentators give that you different breadth. At-Tabari's gloss addresses it to ayyuha al-nas, O people, which reads the charge as spoken to people at large. Ma'arif al-Qur'an calls the verse the fourth evil trait of the unbelievers and says they have an insatiable love for wealth. The abridged English Ibn Kathir heads the passage that begins at 89:17 From the Evil that the Servant does regarding Wealth, and the Muyassar simply carries its you on from the man of the preceding verses. The difference is kept here as a difference.",
            "bn": "আয়াতের সম্বোধন বহুবচনে, 'তোমরা'। এই 'তোমরা' কতটা বিস্তৃত, তাফসীরকারেরা তা ভিন্নভাবে দেখেন। তাবারীর ব্যাখ্যায় সম্বোধন 'আইয়ুহান নাস', হে মানুষ। তাতে অভিযোগটা সাধারণভাবে মানুষের প্রতি। মাআরিফুল কুরআন আয়াতটিকে বলে কাফিরদের চতুর্থ মন্দ স্বভাব, আর বলে, সম্পদের প্রতি তাদের ভালোবাসা কখনো মেটে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৮৯:১৭ থেকে শুরু হওয়া অংশের শিরোনাম দেয়: সম্পদ নিয়ে বান্দা যে মন্দ কাজ করে। মুয়াসসার আগের আয়াতগুলোর মানুষটির কথা থেকে সোজা 'তোমরা'-তে চলে যায়। মতভেদটা এখানে মতভেদ হিসেবেই রইল।"
          },
          {
            "en": "The shape of the passage itself is plain from the text. In 89:15 and 89:16 the subject is al-insan, man, spoken of in the third person: he says, my Lord has honoured me. From 89:17 the verbs turn to the second person plural, you do not honour, and this verse keeps that address. The commentaries consulted here do not explain the turn, and this article does not supply a reason of its own. It notes only that a rebuke which was about someone becomes, in these verses, a rebuke spoken to someone's face.",
            "bn": "অংশটির গড়ন পাঠ থেকেই স্পষ্ট। ৮৯:১৫ ও ৮৯:১৬ আয়াতে কথা হচ্ছে মানুষকে নিয়ে, তার সম্পর্কে: সে বলে, আমার রব আমাকে সম্মান দিয়েছেন। ৮৯:১৭ থেকে ক্রিয়াগুলো সরাসরি সামনের লোকদের দিকে ঘুরে যায়: তোমরা সম্মান কর না। এ আয়াতও সেই সম্বোধন ধরে রাখে। সংগৃহীত তাফসীরগুলো এই মোড় ঘোরার কারণ ব্যাখ্যা করেনি, এ লেখাও নিজে থেকে কোনো কারণ বসায় না। শুধু এটুকু লক্ষ করে যে, যে তিরস্কার ছিল কারও সম্পর্কে, এই আয়াতগুলোতে তা উচ্চারিত হয় কারও মুখের ওপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fault Lies in Measure",
          "bn": "দোষ মাপে, বস্তুতে নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the line most clearly. The word excessive, it says, indicates that love of wealth in itself, in a sober sense, is a natural instinct of man, and that has not been condemned here; what is denounced is the excessive or insatiable love of wealth. The Muyassar's mufrit points the same way, since it names a love that has passed its bound. Ibn Kathir, in the abridged English passage he groups with this verse, says that Allah gives wealth to those He loves and to those He does not love, and withholds it from both alike.",
            "bn": "রেখাটা সবচেয়ে স্পষ্ট করে টানে মাআরিফুল কুরআন। তার কথায়, 'অতিরিক্ত' শব্দটিই বুঝিয়ে দেয় যে সংযত অর্থে সম্পদের প্রতি ভালোবাসা মানুষের স্বভাবজাত, এখানে তার নিন্দা করা হয়নি। নিন্দা হয়েছে সম্পদের প্রতি মাত্রাছাড়া, কখনো না মেটা ভালোবাসার। মুয়াসসারের 'মুফরিত' শব্দও একই দিকে ইশারা করে, কারণ তা এমন ভালোবাসার নাম, যা সীমা পেরিয়ে গেছে। ইবন কাসীর এ আয়াতের সঙ্গে জুড়ে রাখা সংক্ষিপ্ত ইংরেজি অংশে বলেন, আল্লাহ যাদের ভালোবাসেন তাদেরও সম্পদ দেন, যাদের ভালোবাসেন না তাদেরও দেন। আবার দুই দলের কাছ থেকেই তা আটকেও রাখেন।"
          },
          {
            "en": "This verse speaks only of what it names: a love of wealth that the commentators call much, intense or excessive, set in a passage about people who left the orphan and the poor without their due. It licenses nothing against any living person or community, and it passes no sentence on wealth or on the people who have it. Nothing here names a group alive today, and no reader is entitled to fit the verse onto a neighbour, a class or a nation. Ibn Kathir's own conclusion keeps the matter personal: the wealthy should thank Allah, and the poor should be patient.",
            "bn": "আয়াতটি তা-ই বর্ণনা করে, যা পাঠে আছে: সম্পদের এমন ভালোবাসা, যাকে তাফসীরকারেরা বলেছেন অনেক, তীব্র বা মাত্রাছাড়া। আর তা এসেছে এমন এক অংশে, যেখানে কিছু মানুষ ইয়াতীম ও মিসকিনকে তাদের প্রাপ্য দেয়নি। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। সম্পদ বা সম্পদশালীদের বিরুদ্ধেও কোনো রায় দেয় না। আজকের কোনো দলের নাম এখানে নেই, আর প্রতিবেশী, কোনো শ্রেণি বা কোনো জাতির গায়ে আয়াতটি সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। ইবন কাসীরের নিজের সিদ্ধান্তও কথাটাকে ব্যক্তির ভেতরেই রাখে: ধনী আল্লাহর শোকর করবে, গরিব সবর করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di's Companion Verses",
          "bn": "সা'দীর জোড়া আয়াত"
        },
        "p": [
          {
            "en": "As-Sa'di glosses jamm as much and intense and then adds that this is like His words: rather you prefer the life of this world, while the Hereafter is better and more lasting, at 87:16 and 87:17; and no, rather you love the immediate and leave the Hereafter, at 75:20 and 75:21. The second pair uses the same verb, tuhibbuna, you love, with a different object, al-'ajilah, the immediate. Both pairs have their own articles in this module, on 87:14 to 87:17 and on 75:20, and they are not retold here.",
            "bn": "সা'দী 'জাম্ম'-এর অর্থ করেন অনেক ও তীব্র, তারপর বলেন, এটি আল্লাহর এই বাণীর মতো: বরং তোমরা দুনিয়ার জীবনকে বেছে নাও, অথচ আখিরাত উত্তম ও স্থায়ী (৮৭:১৬ ও ৮৭:১৭)। আরও: কক্ষনো না, বরং তোমরা নগদকে ভালোবাস আর আখিরাতকে ছেড়ে দাও (৭৫:২০ ও ৭৫:২১)। দ্বিতীয় জোড়ায় একই ক্রিয়া, তুহিব্বূনা, তোমরা ভালোবাস। শুধু ভালোবাসার বিষয়টা আলাদা: আল-আজিলা, যা নগদ, হাতের কাছে। দুটি জোড়া নিয়েই এ বিভাগে আলাদা লেখা আছে, ৮৭:১৪ থেকে ৮৭:১৭ এবং ৭৫:২০ আয়াতের ওপর। সেগুলো এখানে আবার বলা হলো না।"
          },
          {
            "en": "No commentary consulted here on this verse attaches a hadith to it. Ibn Kathir's grouped passage does bring a narration from Abu Dawud, but it concerns the guardian of the orphan in 89:17, so it is left to that verse. What comes after is also left for later. Verse 89:21 opens with kalla once more, and Ma'arif al-Qur'an says that after describing these evil traits the passage returns to the main theme of the surah, the punishment of the Hereafter, beginning with the end of the world. The scenes that follow belong to their own verses.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি। ইবন কাসীরের একসঙ্গে রাখা অংশে আবু দাউদের একটি বর্ণনা আছে বটে, তবে তা ৮৯:১৭ আয়াতের ইয়াতীমের অভিভাবক নিয়ে, তাই সেটি সেই আয়াতের জন্য রইল। পরে যা আসছে, তাও পরের জন্য রাখা হলো। ৮৯:২১ আয়াত আবার শুরু হয় 'কাল্লা' দিয়ে। মাআরিফুল কুরআন বলে, এই মন্দ স্বভাবগুলোর বর্ণনার পর অংশটি ফিরে যায় সূরার মূল বিষয়ে, আখিরাতের শাস্তিতে, আর শুরু করে দুনিয়ার সমাপ্তি দিয়ে। পরের দৃশ্যগুলো যার যার আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "This Article's Own Reading",
          "bn": "এ লেখার নিজের পাঠ"
        },
        "p": [
          {
            "en": "What follows is this article's own reading, not a claim of any commentator. The image the commentators give for jamm is water collecting in a basin, and a well that fills again soon after it has been drawn. Read against that image, the verse can be held up as a mirror. Is there something in me that gathers and has no outlet, so that whatever comes in mostly stays? And when some of it goes out in giving, does the wish to have it rise again at once to fill the space, the way a full well recovers its level?",
            "bn": "এখান থেকে যা আসছে, তা এ লেখার নিজের পাঠ, কোনো তাফসীরকারের দাবি নয়। 'জাম্ম'-এর জন্য তাফসীরকারেরা যে ছবি দেন, তা হাউজে জমে ওঠা পানির, আর এমন কূপের, যা সেঁচে নেওয়ার পর অল্পক্ষণেই আবার ভরে যায়। সেই ছবির পাশে রাখলে আয়াতটি আয়নার মতো সামনে ধরা যায়। আমার ভেতরে কি এমন কিছু আছে, যা শুধু জমায়, বেরোনোর কোনো পথ নেই, ফলে যা আসে তার প্রায় সবই থেকে যায়? আর দানের পথে কিছু বেরিয়ে গেলে কি তা আবার পাওয়ার ইচ্ছা সঙ্গে সঙ্গে উঠে এসে খালি জায়গাটা ভরে দেয়, যেমন ভরা কূপের পানি আবার আগের উচ্চতায় উঠে আসে?"
          },
          {
            "en": "The same reading turns back to 89:15 and 89:16, where a man measured his honour by what he was given. Taking the Muyassar's line that honour lies in obedience to Allah, the question for the reader is not how much sits in the basin, but what the love of it has kept from reaching the orphan, the poor and the heir nearby. Ma'arif al-Qur'an leaves room for an ordinary, sober love of wealth, and condemns only its excess. The reader can ask, honestly and in private, on which side of that line the heart stands today.",
            "bn": "এই পাঠ আবার ফিরে যায় ৮৯:১৫ ও ৮৯:১৬ আয়াতে, যেখানে এক মানুষ নিজের সম্মান মেপেছিল কী পেয়েছে তা দিয়ে। মুয়াসসারের কথা ধরলে সম্মান আল্লাহর আনুগত্যে। তাহলে পাঠকের প্রশ্ন এই নয় যে হাউজে কতটা জমেছে। প্রশ্ন হলো, সেই ভালোবাসা কাছের ইয়াতীম, মিসকিন আর উত্তরাধিকারীর কাছে কী পৌঁছাতে দেয়নি। মাআরিফুল কুরআন সম্পদের প্রতি সাধারণ, সংযত ভালোবাসার জায়গা রেখেছে, নিন্দা করেছে শুধু তার বাড়াবাড়ির। আপনি নিজেকে সৎভাবে, নিভৃতে জিজ্ঞেস করতে পারেন, আজ আপনার মন সেই রেখার কোন পাশে দাঁড়িয়ে।"
          }
        ]
      }
    ]
  },
  "89:21": {
    "sections": [
      {
        "h": {
          "en": "The Second Kalla of Al-Fajr",
          "bn": "সূরা ফাজরের দ্বিতীয় কাল্লা"
        },
        "p": [
          {
            "en": "Kalla, idha dukkati al-ardu dakkan dakka: no! When the earth is pounded, a pounding, a pounding. The verse is six words in the Arabic, and it opens with the same particle that opened 89:17. There, kalla answered the man of 89:15 and 89:16, who read honour into plenty and humiliation into a narrowed provision, and four charges followed it: the orphan not honoured, the poor not fed, the inheritance devoured, and wealth loved with a love that is jamm. Here the particle returns once those charges are complete, and what follows it is not a fifth charge but a scene.",
            "bn": "কাল্লা, ইযা দুক্কাতিল আরদু দাক্কান দাক্কা: না! যখন জমিনকে চূর্ণ করা হবে, চূর্ণের পর চূর্ণ। আরবীতে আয়াতটি ছয়টি শব্দের। শুরু হয়েছে সেই অব্যয় দিয়েই, যা দিয়ে ৮৯:১৭ শুরু হয়েছিল। সেখানে কাল্লা জবাব দিয়েছিল ৮৯:১৫ ও ৮৯:১৬-এর সেই মানুষকে, যে প্রাচুর্যে সম্মান দেখে আর রিযক সংকুচিত হলে দেখে লাঞ্ছনা। তারপর এসেছিল চারটি অভিযোগ: ইয়াতীমকে সম্মান না করা, মিসকিনকে খাবার না দেওয়া, মীরাস গিলে খাওয়া, আর সম্পদকে জাম্ম ভালোবাসায় ভালোবাসা। অভিযোগগুলো শেষ হতেই অব্যয়টি ফিরে এসেছে। কিন্তু এবার তার পরে পঞ্চম কোনো অভিযোগ নেই, আছে একটি দৃশ্য।"
          },
          {
            "en": "Ma'arif al-Qur'an marks the turn. After describing the evil traits of the unbelievers, it says, the passage reverts to the main theme that the surah stressed in its opening with five oaths, the punishment of the Hereafter, and it first mentions the process of the end of the world before the establishment of the Day of Resurrection. Two features of the wording stand out on the page. The verb dukkat is passive: the earth is pounded, and the verse does not name who pounds it. And the sentence that idha, when, opens does not close within this verse; the reader is carried on into the next.",
            "bn": "মাআরিফুল কুরআন এই মোড়টা ধরিয়ে দেয়। তার ভাষায়, কাফেরদের মন্দ স্বভাবগুলো বলা শেষ হলে আলোচনা ফিরে যায় মূল বিষয়ে। সূরার শুরুতে পাঁচটি কসম দিয়ে সেই বিষয়ের উপরই জোর দেওয়া হয়েছিল: আখিরাতের শাস্তি। আর কিয়ামত কায়েম হওয়ার আগে সেখানে প্রথমে আসে দুনিয়া শেষ হওয়ার প্রক্রিয়া। শব্দচয়নে দুটি জিনিস চোখে পড়ে। দুক্কাত ক্রিয়াটি কর্মবাচ্যে: জমিনকে চূর্ণ করা হবে, কিন্তু কে করবেন, আয়াত তা বলে না। আর ইযা, অর্থাৎ যখন, দিয়ে যে বাক্য শুরু, তা এই আয়াতে শেষ হয় না। পাঠককে টেনে নিয়ে যায় পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not So, or Truly So",
          "bn": "এমন নয়, নাকি সত্যিই"
        },
        "p": [
          {
            "en": "The commentators give kalla two senses here. At-Tabari explains it as ma hakadha yanbaghi an yakuna al-amr: not so ought the matter to be. Al-Qurtubi and al-Baghawi open with the same words, and the Muyassar turns them toward the listeners: not so ought your state to be. Read this way, kalla is a refusal, and it looks back at what came before it. At-Tabari also relays, through Harmala ibn 'Imran, a sharper line from 'Umar the freedman of Ghufra: when you hear Allah say kalla, He is saying, you lied.",
            "bn": "এখানে কাল্লার দুটি অর্থ তাফসীরকারেরা দেন। তাবারী ব্যাখ্যা করেন: মা হাকাযা ইয়ামবাগী আঁই ইয়াকূনাল আমর, অর্থাৎ ব্যাপারটা এমন হওয়া উচিত নয়। কুরতুবী আর বাগাভীও শুরু করেন ঠিক এই কথা দিয়ে। মুয়াসসার কথাটা ঘুরিয়ে দেয় শ্রোতাদের দিকে: তোমাদের অবস্থা এমন হওয়া উচিত নয়। এভাবে পড়লে কাল্লা একটা প্রত্যাখ্যান, যার দৃষ্টি পেছনের কথাগুলোর দিকে। তাবারী হারমালা ইবন ইমরানের সূত্রে গুফরার মুক্ত দাস উমরের আরও কড়া একটি কথাও আনেন: আল্লাহকে কাল্লা বলতে শুনলে বুঝবে, তিনি বলছেন, তুমি মিথ্যা বলেছ।"
          },
          {
            "en": "Ibn Kathir reads it differently. In the Arabic of his tafsir, kalla here means haqqan, truly, and the abridged English renders it the same way: Nay, meaning, truly. On this reading the particle leans forward, confirming what comes next rather than answering what went before, and Ibn Kathir introduces the verse as Allah informing of what will happen on the Day of Judgement of the great horrors. Both senses are held by careful commentators on this very verse. The article records the two and does not choose between them; the reader can hear the word both ways.",
            "bn": "ইবন কাসীর পড়েন অন্যভাবে। তাঁর আরবী তাফসীরে এখানে কাল্লার অর্থ হাক্কান, অর্থাৎ সত্যিই। সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: কাল্লা, মানে সত্যিই। এই পাঠে অব্যয়টির ঝোঁক সামনের দিকে। পেছনের কথার জবাব দেওয়ার চেয়ে সে বরং পরের কথাটাকে পাকা করে। ইবন কাসীর আয়াতটির ভূমিকাও দেন এভাবে: কিয়ামতের দিন যে ভয়াবহ বিপদগুলো ঘটবে, আল্লাহ তার খবর দিচ্ছেন। দুটি অর্থই এই আয়াতেই যত্নশীল তাফসীরকারদের কাছে পাওয়া যায়। এই লেখা দুটোই লিখে রাখে, কোনোটিকে বেছে নেয় না। পাঠক শব্দটিকে দুই কানেই শুনতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Aims for One Refusal",
          "bn": "এক প্রত্যাখ্যানের তিন লক্ষ্য"
        },
        "p": [
          {
            "en": "Those who read kalla as a refusal still differ over what it refuses. Al-Qurtubi is direct: it is a rebuttal of their bending over the world, inkibabihim 'ala ad-dunya, and of their gathering it, because whoever does that will regret it on the day the earth is pounded, and the regret will not help. On his reading the target is the posture itself, a person bent over what he collects, and the pounding of the earth is set against that very gathering.",
            "bn": "যাঁরা কাল্লাকে প্রত্যাখ্যান হিসেবে পড়েন, তাঁরাও একমত নন যে কোন জিনিসটা প্রত্যাখ্যাত। কুরতুবী সরাসরি বলেন: এটা দুনিয়ার উপর তাদের ঝুঁকে পড়া, ইনকিবাবিহিম আলাদ দুনইয়া, আর দুনিয়া জমানোর প্রতিবাদ। কারণ যে এমন করে, জমিন যেদিন চূর্ণ করা হবে সেদিন সে আফসোস করবে, আর সেই আফসোস কোনো কাজে আসবে না। তাঁর পাঠে লক্ষ্য হলো ভঙ্গিটাই: মানুষ নিজের সংগ্রহের উপর ঝুঁকে আছে। আর জমিন চূর্ণ হওয়ার কথা আসে ঠিক সেই জমানোর বিপরীতে।"
          },
          {
            "en": "As-Sa'di places the weight on a false assumption of permanence. Kalla, he says: what you have loved of wealth, and competed over of pleasures, will not last for you; rather, ahead of you is a mighty day and an immense terror. Al-Baghawi, after giving the not-so sense, relays a third angle from Muqatil: they do not do what they were ordered to do concerning the orphan and the feeding of the poor. Here the refusal points back past the love of wealth to the duties left undone in 89:17 and 89:18.",
            "bn": "সা'দী জোর দেন একটা ভুল ধারণার উপর: যা আছে তা চিরকাল থাকবে। তিনি বলেন, কাল্লা: সম্পদের যা কিছু তোমরা ভালোবেসেছ, ভোগের যা কিছু নিয়ে পাল্লা দিয়েছ, তা তোমাদের জন্য টিকে থাকবে না। বরং তোমাদের সামনে এক মহা দিবস, এক প্রচণ্ড বিভীষিকা। বাগাভী 'এমন হওয়া উচিত নয়' অর্থটি দেওয়ার পর মুকাতিলের সূত্রে তৃতীয় একটি দিক আনেন: ইয়াতীম আর মিসকিনকে খাওয়ানোর ব্যাপারে তাদের যা আদেশ করা হয়েছিল, তারা তা করে না। এখানে প্রত্যাখ্যানের আঙুল সম্পদপ্রেম পেরিয়ে চলে যায় ৮৯:১৭ ও ৮৯:১৮-এর অবহেলিত দায়িত্বের দিকে।"
          },
          {
            "en": "So three commentators give three aims: the gathering itself in al-Qurtubi, the illusion that it lasts in as-Sa'di, and the neglected orphan and poor in Muqatil's line. They do not contradict each other outright, yet each puts the weight in a different place, and none of them says the others are wrong. The article leaves each reading with the commentator who gave it and does not rank them.",
            "bn": "তাহলে তিনজনের কাছে তিনটি লক্ষ্য। কুরতুবীর কাছে জমানোটাই, সা'দীর কাছে তা টিকে থাকার ভ্রম, আর মুকাতিলের কথায় অবহেলিত ইয়াতীম ও মিসকিন। এরা একে অন্যকে সরাসরি খণ্ডন করে না। তবু প্রত্যেকে ভার রাখেন আলাদা জায়গায়, আর কেউই অন্যদের ভুল বলেন না। এই লেখা প্রতিটি পাঠকে তার বক্তার কাছেই রেখে দেয়, কোনোটিকে উপরে বা নিচে বসায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shaken, Crushed, Pressed Flat",
          "bn": "কম্পন, চূর্ণ, সমতল"
        },
        "p": [
          {
            "en": "At-Tabari explains dukkat as rujjat wa zulzilat zalzala: the earth is shaken and quaked with a quaking, and moved movement after movement. He adds that the people of interpretation said much the same, and gives Ibn 'Abbas through the chain of 'Ali ibn Abi Talha, in one word: its moving. The Muyassar puts the quake and its effect together: the earth is quaked, and part of it breaks part. For these readers the first image is motion, the ground that people built on and walked on as if it were fixed, set trembling.",
            "bn": "তাবারী দুক্কাতের ব্যাখ্যা দেন রুজ্জাত ওয়া যুলযিলাত যালযালা: জমিনকে ঝাঁকানো হবে, প্রবল কম্পনে কাঁপানো হবে, নাড়ার পর আবার নাড়া হবে। তিনি জানান, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন। প্রমাণ হিসেবে আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর এক শব্দের ব্যাখ্যা আনেন: তার নড়াচড়া। মুয়াসসার কম্পন আর তার ফল একসঙ্গে বলে: জমিন কেঁপে উঠবে, তার এক অংশ আরেক অংশকে ভেঙে দেবে। এঁদের কাছে প্রথম ছবিটা গতির। যে মাটির উপর মানুষ ঘর তুলেছে, হেঁটেছে, যাকে অনড় ভেবেছে, সেটাই কাঁপতে থাকবে।"
          },
          {
            "en": "Al-Qurtubi starts from the root: ad-dakk is breaking and pounding, al-kasr wa-d-daqq. He then sets two grammarians side by side. Az-Zajjaj says the earth is quaked so that part of it crushes part. Al-Mubarrad says it is pressed down and its height is gone, and he points to Arabic usage: a she-camel with no hump is called naqa dakka'. Al-Qurtubi adds that the Arabs say dakka al-shay' for a thing demolished, and cites a line of verse for it. One grammarian hears crushing; the other hears flattening.",
            "bn": "কুরতুবী শুরু করেন শব্দমূল থেকে: আদ-দাক্ক মানে ভাঙা আর পিষে ফেলা, আল-কাসর ওয়াদ-দাক্ক। তারপর পাশাপাশি রাখেন দুই ব্যাকরণবিদকে। যাজ্জাজ বলেন, জমিন এমন কাঁপবে যে তার এক অংশ আরেক অংশকে গুঁড়িয়ে দেবে। মুবাররাদ বলেন, জমিনকে চেপে বসিয়ে দেওয়া হবে, তার উচ্চতা আর থাকবে না। প্রমাণ দেন আরবদের ভাষা থেকে: যে উটনীর কুঁজ নেই, তাকে বলে নাকা দাক্কা। কুরতুবী আরও বলেন, কোনো কিছু ধসে পড়লে আরবরা বলে দাক্কাশ শাই, আর এর পক্ষে একটি কবিতার চরণও আনেন। এক ব্যাকরণবিদ শোনেন গুঁড়িয়ে যাওয়া, অন্যজন শোনেন সমান হয়ে যাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the literal sense as to pound or crush a thing into bits and pieces, and says the verse refers to the earthquakes that will crush the mountains and grind them to dust, so that the world is dissolved. Al-Qurtubi also notes that he has already discussed the word in Surat al-A'raf and Surat al-Haqqa. In those surahs it occurs at 7:143 and 69:14, and a reader who wants the fuller treatment of the root can follow it there.",
            "bn": "মাআরিফুল কুরআনের মতে শব্দটির আক্ষরিক অর্থ কোনো জিনিসকে পিষে টুকরো টুকরো করা। তার ব্যাখ্যায় আয়াতটি সেই ভূমিকম্পগুলোর কথা বলছে, যা পাহাড়কে চূর্ণ করে ধুলো বানিয়ে দেবে, আর এভাবে দুনিয়া বিলীন হয়ে যাবে। কুরতুবী এটাও জানান যে শব্দটি নিয়ে তিনি আগেই সূরা আরাফ আর সূরা হাক্কায় আলোচনা করেছেন। ওই দুই সূরায় শব্দটি এসেছে ৭:১৪৩ ও ৬৯:১৪ আয়াতে। শব্দমূলের পূর্ণ আলোচনা যিনি চান, তিনি সেখানে খুঁজে নিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains, Houses, a Stretched Hide",
          "bn": "পাহাড়, প্রাসাদ, টানটান চামড়া"
        },
        "p": [
          {
            "en": "What, then, is levelled? Al-Qurtubi records two answers, each introduced as it was said. In one, the earth's mountains and raised places are pounded until they are even. In the other, the earth becomes level as it is spread out, so that its houses, its palaces, its mountains and all its buildings are gone; from this sense, he says, the dukkan, a flat platform, takes its name, for the way it lies level. Al-Baghawi gives a single sweep: everything on the earth's back is broken, mountain, building and tree, until nothing remains on it.",
            "bn": "তাহলে সমান হবে কী? কুরতুবী দুটি উত্তর লিখে রাখেন, দুটোই 'বলা হয়েছে' বলে। একটিতে জমিনের পাহাড় আর উঁচু জায়গাগুলো চূর্ণ হয়ে সমান হয়ে যাবে। অন্যটিতে জমিন বিছানোর মতো সমতল হয়ে যাবে, ফলে তার ঘরবাড়ি, প্রাসাদ, পাহাড় আর সব স্থাপনা মিলিয়ে যাবে। তিনি বলেন, এই অর্থ থেকেই দুক্কান নামটি এসেছে, অর্থাৎ চাতাল, কারণ তা বিছানো আর সমান। বাগাভী এক টানে বলেন: জমিনের পিঠে যা আছে, পাহাড়, দালান, গাছ, সবই ভেঙে পড়বে, তার উপর আর কিছুই অবশিষ্ট থাকবে না।"
          },
          {
            "en": "Al-Qurtubi closes with a definition: ad-dakk is bringing the raised part of the earth down to the flat. That, he says, is the meaning of the words of Ibn Mas'ud and Ibn 'Abbas, that the earth will be stretched as a hide is stretched. He gives the saying without a chain. Ibn Kathir describes the same levelling from the side of the people on it: the earth is trodden and smoothed, the mountains are made even, and the creatures rise from their graves for their Lord.",
            "bn": "কুরতুবী শেষ করেন একটি সংজ্ঞা দিয়ে: আদ-দাক্ক মানে জমিনের উঁচু অংশকে নামিয়ে সমতলে মিশিয়ে দেওয়া। তাঁর মতে ইবন মাসঊদ ও ইবন আব্বাস (রাঃ)-এর কথার অর্থ এটাই: জমিনকে টেনে বিছানো হবে, যেমন চামড়া টেনে বিছানো হয়। কথাটি তিনি সনদ ছাড়া আনেন। ইবন কাসীর একই সমতলের বর্ণনা দেন তার উপরের মানুষের দিক থেকে: জমিনকে মাড়িয়ে মসৃণ করা হবে, পাহাড়গুলো সমান করে দেওয়া হবে, আর সৃষ্টিজগৎ কবর থেকে উঠে দাঁড়াবে তাদের রবের সামনে।"
          },
          {
            "en": "As-Sa'di gathers it into one phrase. The earth, the mountains and all that is on them are pounded until they are made qa'an safsafan, la 'iwaja fiha wa la amt: a level, empty plain with no curve in it and no rise. His wording draws on the description of the mountains in 20:106 and 20:107. Nothing that stood above the ground, by any of these readings, is left standing above it.",
            "bn": "সা'দী সবটা একটি বাক্যে গুছিয়ে দেন। জমিন, পাহাড় আর তাদের উপর যা কিছু আছে, সব চূর্ণ করে বানানো হবে কা'আন সাফসাফা, লা ইওয়াজা ফীহা ওয়া লা আমত: শূন্য সমতল ময়দান, যেখানে কোনো বাঁক নেই, কোনো উঁচু-নিচু নেই। তাঁর শব্দগুলো নেওয়া ২০:১০৬ ও ২০:১০৭ আয়াতে পাহাড়ের বর্ণনা থেকে। এর কোনো পাঠেই মাটির উপরে যা মাথা তুলে দাঁড়িয়ে ছিল, তার কিছুই আর দাঁড়িয়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Pounding Is Doubled",
          "bn": "চূর্ণ কেন দুবার"
        },
        "p": [
          {
            "en": "The verse does not stop at dakkan; it says dakkan dakka, a pounding, a pounding. Al-Qurtubi explains the doubling as marratan ba'da marra, time after time: the earth is quaked, part of it breaks part, and everything on its back is broken. Al-Baghawi uses the same phrase, time after time. At-Tabari's gloss carries the repetition inside it without commenting on the doubled word: moved movement after movement. For these three the doubling is a matter of blows, one striking after another until nothing is left upright.",
            "bn": "আয়াতটি দাক্কান বলে থামে না, বলে দাক্কান দাক্কা: চূর্ণের পর চূর্ণ। কুরতুবী এই দ্বিরুক্তির ব্যাখ্যা দেন মাররাতান বা'দা মাররা, অর্থাৎ বারবার: জমিন কাঁপবে, তার এক অংশ আরেক অংশকে ভাঙবে, আর তার পিঠের সবকিছু ভেঙে পড়বে। বাগাভীও একই কথা বলেন, বারবার। তাবারী দ্বিরুক্ত শব্দটি নিয়ে আলাদা মন্তব্য করেন না, তবে তাঁর ব্যাখ্যার ভেতরেই পুনরাবৃত্তি আছে: নাড়ার পর আবার নাড়া। এই তিনজনের কাছে দ্বিরুক্তি মানে আঘাতের পর আঘাত, যতক্ষণ না কিছুই আর খাড়া থাকে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the doubling as a sequence. Dakkan is repeated, it says, to show that there will be a series of earthquakes before the dissolution of the world, and it calls this the first stage of Resurrection; when it ends, the second stage begins. Ibn Kathir's gloss, by contrast, places the levelling and the rising of the creatures from their graves in a single sentence. The commentators give the repetition these different shapes, and the article does not settle which the verse intends.",
            "bn": "মাআরিফুল কুরআন দ্বিরুক্তিকে পড়ে ধারাবাহিকতা হিসেবে। তার ভাষায়, দাক্কান শব্দটি দুবার এসেছে এটা বোঝাতে যে দুনিয়া বিলীন হওয়ার আগে একের পর এক ভূমিকম্প হবে। একে সে বলে কিয়ামতের প্রথম পর্যায়। এই পর্যায় শেষ হলে শুরু হবে দ্বিতীয় পর্যায়। অন্যদিকে ইবন কাসীরের ব্যাখ্যায় জমিন সমান হওয়া আর কবর থেকে সৃষ্টিজগতের উঠে আসা একই বাক্যে এসেছে। পুনরাবৃত্তিকে তাফসীরকারেরা এভাবে ভিন্ন ভিন্ন রূপ দেন। আয়াতের উদ্দেশ্য কোনটি, এই লেখা তার মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day When Regret Arrives",
          "bn": "আফসোস আসার দিন"
        },
        "p": [
          {
            "en": "Several commentators read the pounding as the opening of a scene of regret. At-Tabari says that after kalla, Allah tells of their remorse over their evil deeds in the world and their anguish over what had gone before, at a time when remorse will not help them, and he introduces this verse with those words. Al-Baghawi frames it the same way, and al-Qurtubi's line has already been met: whoever bends over the world will regret it on that day. The Muyassar carries the sentence straight on into 89:22, with your Lord coming and the angels in rows.",
            "bn": "কয়েকজন তাফসীরকার চূর্ণ হওয়ার কথাকে আফসোসের এক দৃশ্যের সূচনা হিসেবে পড়েন। তাবারী বলেন, কাল্লার পর আল্লাহ খবর দিচ্ছেন দুনিয়ায় করা মন্দ কাজের জন্য তাদের অনুশোচনার, আর আগে যা হয়ে গেছে তার জন্য তাদের হাহাকারের, এমন সময়ে যখন অনুশোচনা আর কোনো কাজে আসবে না। এই কথা দিয়েই তিনি আয়াতটির ভূমিকা দেন। বাগাভীও একইভাবে সাজান। কুরতুবীর কথা আগেই এসেছে: দুনিয়ার উপর যে ঝুঁকে থাকে, সেদিন সে আফসোস করবে। মুয়াসসার বাক্যটিকে সোজা নিয়ে যায় ৮৯:২২-এ, যেখানে আপনার রব আসবেন আর ফেরেশতারা আসবে সারিবদ্ধ হয়ে।"
          },
          {
            "en": "That scene belongs to the verses that follow, and the article on 89:23 already tells it, so it is only pointed to here. None of the commentaries consulted for this verse attaches a hadith to it. Ibn Kathir's grouped English passage does carry narrations, but they concern 89:22 onward, and they are left with those verses. What this verse gives on its own is the ground giving way, and a sentence that does not end until the remembering of 89:23 has come.",
            "bn": "সেই দৃশ্য পরের আয়াতগুলোর অংশ। ৮৯:২৩-এর লেখায় তা আগেই বলা হয়েছে, তাই এখানে শুধু ইঙ্গিত করা হলো। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। ইবন কাসীরের ইংরেজি দলবদ্ধ অংশে কিছু বর্ণনা আছে ঠিকই, কিন্তু সেগুলো ৮৯:২২ থেকে পরের আয়াতগুলো নিয়ে, তাই সেগুলো সেখানেই থাকল। এই আয়াত নিজে যা দেয় তা হলো পায়ের নিচের মাটি সরে যাওয়া, আর এমন এক বাক্য, যা ৮৯:২৩-এর স্মরণ না আসা পর্যন্ত শেষ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Under the Gathering",
          "bn": "সঞ্চয়ের নিচের মাটি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The kalla answers the habits that 89:17 to 89:20 describe, love of wealth and neglect of the orphan and the poor, and the verse announces what the text announces: an earth pounded flat and a day of regret. It licenses nothing against any living person or community. It names no one today, and it gives no one a right to point at a neighbour's house or savings and count him among those whom the kalla answers. The commentators aim it at habits, not at a people.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কাল্লা জবাব দেয় ৮৯:১৭ থেকে ৮৯:২০ পর্যন্ত বর্ণিত অভ্যাসগুলোর: সম্পদপ্রেম, আর ইয়াতীম ও মিসকিনের প্রতি অবহেলা। আয়াত যা ঘোষণা করে, তা-ই ঘোষণা করে: চূর্ণ হয়ে সমান হওয়া জমিন আর আফসোসের এক দিন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এটি আজ কারও নাম নেয় না। প্রতিবেশীর বাড়ি বা সঞ্চয়ের দিকে আঙুল তুলে তাকে কাল্লার লক্ষ্য বলার অধিকারও কাউকে দেয় না। তাফসীরকারেরা একে তাক করেন অভ্যাসের দিকে, কোনো জাতির দিকে নয়।"
          },
          {
            "en": "What follows is this article's own reading, not a claim of any commentator. The verse sets two things side by side that are rarely seen together: what a person gathers, and the ground it is gathered on. Mountains, houses, palaces and trees are all named in the commentaries as levelled, and every store of wealth rests on them somewhere. The question it leaves is less how much I hold than what that holding has kept from the orphan and the poor nearby. That question can still be answered before the ground moves.",
            "bn": "এরপরের কথাগুলো এই লেখার নিজস্ব পাঠ, কোনো তাফসীরকারের দাবি নয়। আয়াতটি পাশাপাশি রাখে দুটি জিনিস, যাদের আমরা কমই একসঙ্গে দেখি: মানুষ যা জমায়, আর যে মাটির উপর জমায়। তাফসীরগুলোতে পাহাড়, ঘরবাড়ি, প্রাসাদ আর গাছ, সবই সমান হয়ে যাওয়ার তালিকায় আছে। আর প্রতিটি সঞ্চয় এর কোনো না কোনোটির উপরেই রাখা। তাই আয়াত যে প্রশ্ন রেখে যায়, তা এই নয় যে আমার কাছে কতটা আছে। প্রশ্ন হলো, এই ধরে রাখা কাছের ইয়াতীম আর মিসকিনের কাছ থেকে কী আটকে রেখেছে। মাটি নড়ে ওঠার আগে এই প্রশ্নের জবাব এখনো দেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "89:23": {
    "sections": [
      {
        "h": {
          "en": "Hell, Brought Into View",
          "bn": "চোখের সামনে আনা জাহান্নাম"
        },
        "p": [
          {
            "en": "Wa-ji'a yawma'idhin bi-jahannam: and Hell is brought, that Day. The verse is the third line of a scene that opens in 89:21, where the earth is pounded flat, pounding upon pounding, and continues in 89:22 with the coming of your Lord and the angels rank upon rank. With kalla, which Ibn Kathir's English abridgement glosses as truly, the surah turns from the man who misread wealth and want to the Day on which such readings are answered. This verse stands at the centre of that turn.",
            "bn": "ওয়া জী'আ ইয়াওমাইযিন বিজাহান্নাম: আর সেদিন জাহান্নামকে আনা হবে। একটি দৃশ্যের তৃতীয় লাইন এই আয়াত। দৃশ্যের শুরু ৮৯:২১ আয়াতে, যেখানে পৃথিবীকে চূর্ণ করে সমান করে দেওয়া হয়, আঘাতের পর আঘাতে। তারপর ৮৯:২২ আয়াতে আসে তোমার রবের আগমন, আর ফেরেশতারা দাঁড়ায় সারির পর সারি। ৮৯:২১-এর শুরুতে কাল্লা শব্দটি আছে, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যার অর্থ করে নিশ্চয়ই। এখান থেকে সম্পদ আর অভাবের ভুল ব্যাখ্যা করা মানুষটির কথা ছেড়ে সূরা এবার সেই দিনের দিকে ফেরে, যেদিন এসব ব্যাখ্যার জবাব মিলবে। এই মোড়ের ঠিক মাঝখানে দাঁড়িয়ে আছে আয়াতটি।"
          },
          {
            "en": "The verb ji'a is passive: Hell is brought, and the verse does not name who brings it. At-Tabari supplies the agent in his paraphrase: Allah brought Hell that Day. The word yawma'idhin, that Day, then comes twice in the verse's nine Arabic words, once for Hell's arrival and once for man's remembering. Al-Baghawi ties the second to the first in a short gloss: that Day means the day Hell is brought. The remembering is set beside the sight of the Fire, not before it.",
            "bn": "জী'আ ক্রিয়াটি কর্মবাচ্য। জাহান্নামকে আনা হবে, কিন্তু কে আনবেন আয়াত তা বলে না। তাবারী নিজের ব্যাখ্যায় কর্তাটি জুড়ে দেন: সেদিন আল্লাহ জাহান্নামকে আনবেন। আয়াতের নয়টি আরবি শব্দের মধ্যে ইয়াওমাইযিন, অর্থাৎ সেদিন, এসেছে দুবার। একবার জাহান্নাম আসার কথায়, আরেকবার মানুষের মনে পড়ার কথায়। বাগাভী ছোট্ট এক ব্যাখ্যায় দ্বিতীয়টিকে প্রথমটির সঙ্গে বেঁধে দেন: সেদিন মানে যেদিন জাহান্নামকে আনা হবে। মানুষের মনে পড়াটা তাই আগুন দেখার আগে নয়, দেখার পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Lord Comes: Four Readings",
          "bn": "রবের আগমন: চার রকম পাঠ"
        },
        "p": [
          {
            "en": "The verse before speaks of a coming: wa-ja'a rabbuka wa-l-malaku saffan saffan, and your Lord comes, and the angels, rank upon rank. The commentators fetched for this page read that clause in more than one way, and this article reports them rather than choosing. At-Tabari restates it plainly: when your Lord comes, O Muhammad, and His angels, rank after rank. As-Sa'di writes that Allah comes to judge between His servants in shadows of cloud, and that the angels of each heaven come as one rank, surrounding the creatures beneath them, ranks of humility before the Compelling King.",
            "bn": "আগের আয়াতে এক আগমনের কথা: ওয়া জা'আ রাব্বুকা ওয়াল মালাকু সাফ্ফান সাফ্ফা, আর তোমার রব আসবেন, আর ফেরেশতারা সারির পর সারি। এ পাতার জন্য যে তাফসীরগুলো আনা হয়েছে, সেগুলো এই বাক্যটি একাধিকভাবে পড়ে। এই লেখা কোনো একটিকে বেছে নেয় না, সবগুলোই তুলে ধরে। তাবারী সোজাসুজি আবার বলেন: হে মুহাম্মাদ, যখন তোমার রব আসবেন আর তাঁর ফেরেশতারা আসবে সারির পর সারি। সা'দী লেখেন, আল্লাহ মেঘের ছায়ায় আসবেন বান্দাদের মধ্যে ফয়সালা করতে। প্রতিটি আসমানের ফেরেশতারা আসবে এক এক সারি হয়ে, নিচের সৃষ্টিকে ঘিরে রাখবে। মহাপরাক্রমশালী বাদশাহর সামনে এগুলো বিনয় আর নত হওয়ার সারি।"
          },
          {
            "en": "Ibn Kathir's Arabic sets the coming after the first and greatest intercession, which he says he explained under Surat al-Isra', and then writes: the Lord comes for the judgement between His creatures as He wills, and the angels come before Him in ranks. Al-Qurtubi and al-Baghawi relay a different reading from al-Hasan: His command and His decree came. Al-Qurtubi calls this a case of an omitted first term in the phrase. Al-Baghawi sets beside it a single word from al-Kalbi: He descends.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে এই আগমনকে রাখেন প্রথম ও সবচেয়ে বড় শাফাআতের পরে। সেই শাফাআতের ব্যাখ্যা তিনি সূরা ইসরায় দিয়েছেন বলে উল্লেখ করেন। তারপর লেখেন: রব সৃষ্টির মধ্যে ফয়সালা করতে আসবেন যেভাবে তিনি চান, আর ফেরেশতারা তাঁর সামনে আসবে সারি বেঁধে। কুরতুবী ও বাগাভী হাসান থেকে ভিন্ন এক পাঠ বর্ণনা করেন: তাঁর আদেশ ও তাঁর ফয়সালা এসেছে। কুরতুবীর মতে এখানে বাক্যের প্রথম অংশটি উহ্য রাখা হয়েছে। বাগাভী এর পাশে কালবীর একটিমাত্র কথা রাখেন: তিনি নেমে আসবেন।"
          },
          {
            "en": "Al-Qurtubi lists more. Some said the Lord came to them with tremendous signs, the coming of the signs counted as His coming to magnify their weight; others, that doubts vanish that Day and knowledge becomes compelled. He ends with a group he calls the people of allusion, who say His power appeared and prevailed, and the passage goes on that Allah is not described as moving from place to place. These are the positions the fetched texts hold. The article sets them side by side and settles nothing between them; the verse's own weight falls on what follows.",
            "bn": "কুরতুবী আরও কয়েকটি মত আনেন। কেউ বলেছেন, রব তাদের কাছে বিরাট সব নিদর্শন নিয়ে আসবেন। নিদর্শনগুলোর গুরুত্ব বোঝাতে সেগুলোর আগমনকেই তাঁর আগমন বলা হয়েছে। আবার কেউ বলেছেন, সেদিন সব সংশয় দূর হয়ে যাবে, জ্ঞান হয়ে যাবে অনিবার্য। শেষে তিনি আনেন একদলের কথা, যাদের তিনি বলেন আহলুল ইশারা। তাদের মতে, তাঁর কুদরত প্রকাশ পাবে আর সব কিছু ছেয়ে ফেলবে। বর্ণনাটি আরও বলে, আল্লাহকে এক জায়গা থেকে আরেক জায়গায় সরে যাওয়ার গুণে বর্ণনা করা হয় না। আনা তাফসীরগুলোতে এই মতগুলোই আছে। এ লেখা সেগুলো পাশাপাশি রাখে, কোনোটির পক্ষে রায় দেয় না। আয়াতের নিজের জোর পড়েছে পরের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy Thousand Bridles",
          "bn": "সত্তর হাজার লাগাম"
        },
        "p": [
          {
            "en": "How is Hell brought? Ibn Kathir in both his Arabic and the English abridgement, and al-Qurtubi, cite a report that Muslim placed in his Sahih. In Muslim's wording, 'Abdullah ibn Mas'ud reported the Messenger of Allah ﷺ as saying: \"Hell would be brought on that day (the Day of Judgment) with seventy thousand bridles, and seventy thousand angels dragging each bridle\" (Sahih Muslim 2842). The narration answers the passive verb of the verse: it names the angels as the ones who drag it, bridle by bridle.",
            "bn": "জাহান্নামকে আনা হবে কীভাবে? ইবন কাসীর তাঁর আরবি তাফসীরে ও সংক্ষিপ্ত ইংরেজি সংস্করণে, আর কুরতুবী, তিনজনই এমন একটি বর্ণনা আনেন যা মুসলিম তাঁর সহীহ গ্রন্থে রেখেছেন। মুসলিমের ভাষায়, আবদুল্লাহ ইবন মাসঊদ (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"সেদিন জাহান্নামকে আনা হবে, তার থাকবে সত্তর হাজার লাগাম, আর প্রতিটি লাগামের সঙ্গে থাকবে সত্তর হাজার ফেরেশতা, তারা তাকে টেনে আনবে।\" (সহীহ মুসলিম ২৮৪২)। আয়াতের কর্মবাচ্য ক্রিয়ার একটা উত্তর মেলে এখানে। বর্ণনাটি জানিয়ে দেয়, লাগামে লাগামে তাকে টেনে আনবে ফেরেশতারা।"
          },
          {
            "en": "Ibn Kathir adds a note on how it travelled. At-Tirmidhi recorded it through the same chain, and also through Sufyan ath-Thawri as Ibn Mas'ud's own saying, without raising it to the Prophet ﷺ; Ibn Jarir, he says, has it that way too. At-Tabari's tafsir bears this out. He gives it from Ibn Mas'ud as Ibn Mas'ud's words: it is brought, led by seventy thousand reins, with seventy thousand angels at each rein. He gives it again from Abu Wa'il in nearly the same words. Muslim's chain raises it, and his wording is the one quoted here.",
            "bn": "বর্ণনাটি কীভাবে পৌঁছেছে, সে বিষয়ে ইবন কাসীর একটি কথা যোগ করেন। তিরমিযী এটি একই সনদে বর্ণনা করেছেন। আবার সুফিয়ান সাওরীর সূত্রে এটিকে ইবন মাসঊদ (রাঃ)-এর নিজের কথা হিসেবেও এনেছেন, নবী ﷺ পর্যন্ত পৌঁছাননি। ইবন কাসীর বলেন, ইবন জারীরও এভাবেই এনেছেন। তাবারীর তাফসীর তা মিলিয়ে দেয়। তিনি এটি ইবন মাসঊদ (রাঃ)-এর নিজের কথা হিসেবে আনেন: সত্তর হাজার লাগামে টেনে তাকে আনা হবে, প্রতিটি লাগামে সত্তর হাজার ফেরেশতা। আবু ওয়াইল থেকেও প্রায় একই কথা তিনি আবার আনেন। মুসলিমের সনদ এটিকে নবী ﷺ পর্যন্ত পৌঁছায়। এখানে তাঁর ভাষাটিই উদ্ধৃত হয়েছে।"
          },
          {
            "en": "The other commentators add detail, none of it raised to the Prophet ﷺ. Qatadah, in at-Tabari, says it is brought bridled. As-Sa'di says the angels lead it with chains. Al-Qurtubi and al-Baghawi give, from Ibn Mas'ud and Muqatil, that it comes raging and roaring until it is set up to the left of the Throne. Al-Qurtubi also relays, without a chain or a grading, a longer account from Abu Sa'id al-Khudri and 'Ali about how the Prophet ﷺ received this verse. It is mentioned here and nothing is built on it.",
            "bn": "বাকি তাফসীরকারেরা আরও কিছু খুঁটিনাটি যোগ করেন, তবে তার কোনোটিই নবী ﷺ পর্যন্ত পৌঁছানো কথা নয়। তাবারীর বর্ণনায় কাতাদা বলেন, তাকে লাগাম পরিয়ে আনা হবে। সা'দী বলেন, ফেরেশতারা তাকে শিকল দিয়ে টেনে আনবে। কুরতুবী ও বাগাভী ইবন মাসঊদ (রাঃ) ও মুকাতিল থেকে আনেন, সে আসবে ক্রোধে ফুঁসতে ফুঁসতে, গর্জন করতে করতে, শেষে তাকে আরশের বাঁ দিকে স্থাপন করা হবে। কুরতুবী আবু সাঈদ খুদরী (রাঃ) ও আলী (রাঃ) থেকে আরেকটি দীর্ঘ বর্ণনাও আনেন, নবী ﷺ এই আয়াত কীভাবে গ্রহণ করেছিলেন সে বিষয়ে। কিন্তু তিনি এর সনদ বা মান কিছুই দেননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Remembers Then",
          "bn": "কী মনে পড়ে তখন"
        },
        "p": [
          {
            "en": "Yawma'idhin yatadhakkaru al-insan: that Day man remembers. The commentators differ on what he remembers. Ibn Kathir says his deeds, what he sent ahead in the early part of his life and the late. At-Tabari says his neglect, in the world, of obeying Allah and of the good deeds that would have brought him near to Him. As-Sa'di says what he sent ahead of good and of evil. Ma'arif al-Qur'an takes tadhakkur here to mean realising: the truth he had set aside now dawns on him.",
            "bn": "ইয়াওমাইযিন ইয়াতাযাক্কারুল ইনসান: সেদিন মানুষের মনে পড়বে। কী মনে পড়বে, তা নিয়ে তাফসীরকারদের কথায় ভিন্নতা আছে। ইবন কাসীর বলেন, তার আমল, জীবনের শুরুতে আর শেষে সে যা আগে পাঠিয়েছে। তাবারী বলেন, দুনিয়ায় আল্লাহর আনুগত্যে তার অবহেলা, আর যে নেক আমল তাকে আল্লাহর কাছে নিয়ে যেত, তাতে তার ঢিলেমি। সা'দী বলেন, ভালো-মন্দ যা কিছু সে আগে পাঠিয়েছে। মাআরিফুল কুরআন এখানে তাযাক্কুর শব্দের অর্থ ধরে উপলব্ধি করা। যে সত্যকে সে এতদিন সরিয়ে রেখেছিল, এখন তা তার কাছে স্পষ্ট হয়ে ওঠে।"
          },
          {
            "en": "A second line of comment reads the verb as more than memory. Al-Muyassar, al-Qurtubi and al-Baghawi all gloss it with two verbs: he takes the warning, and he repents. Who is meant? Al-Muyassar and al-Baghawi name the disbeliever. Al-Qurtubi gives two possibilities: the disbeliever, or the person whose chief concern was this world. Ma'arif speaks of the unbelievers coming to see the errors of their ways. In the verse itself the word stays general, al-insan, man; the narrowing is the commentators' reading, and it is reported here as theirs.",
            "bn": "তাফসীরের আরেকটি ধারা এই ক্রিয়াকে শুধু স্মৃতি হিসেবে পড়ে না। মুয়াসসার, কুরতুবী ও বাগাভী তিনজনই এর ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে: সে উপদেশ গ্রহণ করবে আর তওবা করবে। কার কথা বলা হচ্ছে? মুয়াসসার ও বাগাভী বলেন, কাফির। কুরতুবী দুটি সম্ভাবনা রাখেন: কাফির, অথবা দুনিয়াই ছিল যার প্রধান চিন্তা। মাআরিফুল কুরআন বলে, কাফিররা তখন নিজেদের পথের ভুল দেখতে পাবে। আয়াতে কিন্তু শব্দটি সাধারণ, আল ইনসান, মানুষ। অর্থকে এভাবে সীমিত করা তাফসীরকারদের পাঠ, আর এখানে তা তাঁদের কথা হিসেবেই বলা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "From Where, Then, the Benefit?",
          "bn": "তখন লাভ আসবে কোথা থেকে"
        },
        "p": [
          {
            "en": "Then wa-anna lahu adh-dhikra, three Arabic words that end in a question: and how, for him, the remembrance? Ibn Kathir gives the sense: how will remembering benefit him then? At-Tabari: from what quarter is the reminding his? He cites Ibn 'Abbas glossing it simply as and how for him. As-Sa'di answers the question in his gloss: its time has passed and its season is gone. Al-Muyassar gives the reason in a clause: he neglected taking warning and repenting in the world, and their time has slipped away.",
            "bn": "তারপর ওয়া আন্না লাহুয যিকরা, তিনটি আরবি শব্দ, শেষ হয় এক প্রশ্নে: তখন মনে পড়া তার কী কাজে আসবে? ইবন কাসীর অর্থটা বলে দেন: তখন মনে পড়া তার কী উপকারে আসবে? তাবারী বলেন: উপদেশ তার কাছে আসবে কোন পথে? তিনি ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন সংক্ষেপে: আর তার জন্য কীভাবে? সা'দী নিজের ব্যাখ্যাতেই প্রশ্নের জবাব দেন: এর সময় পেরিয়ে গেছে, এর মৌসুম চলে গেছে। মুয়াসসার এক বাক্যে কারণটা বলেন: দুনিয়ায় সে উপদেশ নেওয়া আর তওবা করায় অবহেলা করেছে, আর এখন সে দুটির সময় হাতছাড়া হয়ে গেছে।"
          },
          {
            "en": "Al-Qurtubi notices a tension in the wording. The verse says he remembers, then asks how the remembrance can be his. He relays az-Zamakhshari's answer: a word must be understood as dropped, the benefit of the remembrance, or the two clauses would contradict each other. So al-Qurtubi gives two glosses: from where would taking warning and repenting be his, when he neglected them in the world; and from where the benefit of remembering. Al-Baghawi relays az-Zajjaj in a sharper line: he shows repentance, and from where would repentance be his?",
            "bn": "কুরতুবী আয়াতের শব্দে একটা টান লক্ষ করেন। আয়াত বলছে তার মনে পড়বে, আবার প্রশ্ন করছে মনে পড়া তার কীভাবে হবে। এর জবাবে তিনি যামাখশারীর কথা আনেন: এখানে একটি শব্দ উহ্য ধরতে হবে, মনে পড়ার উপকার। নইলে দুই অংশ পরস্পরবিরোধী হয়ে যায়। তাই কুরতুবী দুটি ব্যাখ্যা দেন। দুনিয়ায় যে উপদেশ আর তওবায় অবহেলা করেছে, এখন তা তার জুটবে কোথা থেকে? অথবা, মনে পড়ার উপকার সে পাবে কোথা থেকে? বাগাভী যাজ্জাজের আরও ধারালো এক বাক্য আনেন: সে তওবার কথা মুখে আনবে, কিন্তু তওবা তার জুটবে কোথা থেকে?"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line the others share. It is in this present world that faith and good deeds benefit people; the Hereafter is the place only for reckoning and recompense. The remembering of 89:23, then, is real and it is complete. What it lacks is a place to act. That is the verse's quiet pressure on whoever reads it now: the same remembering, done today, still has somewhere to go, a deed to mend, a debt to pay.",
            "bn": "অন্যরা যে সীমারেখা মেনে চলেন, মাআরিফুল কুরআন তা স্পষ্ট করে টানে। ঈমান আর নেক আমল মানুষের উপকারে আসে এই দুনিয়াতেই। আখিরাত কেবল হিসাব আর প্রতিদানের জায়গা। তাহলে ৮৯:২৩ আয়াতের সেই মনে পড়া সত্যি, আর পুরোপুরিই। শুধু কাজে লাগানোর জায়গাটা আর নেই। যে আজ আয়াতটি পড়ছে, তার উপর এখানেই আয়াতের নীরব চাপ। আজ যদি ঠিক এভাবেই মনে পড়ে, তার যাওয়ার জায়গা এখনো আছে। শোধরানোর মতো কোনো আমল, শোধ করার মতো কোনো ঋণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wish for the Lasting Life",
          "bn": "চিরস্থায়ী জীবনের জন্য আফসোস"
        },
        "p": [
          {
            "en": "The next verse gives the remembering a voice: yaqulu ya laytani qaddamtu li-hayati, he will say, would that I had sent ahead for my life. At-Tabari reads it as the anguish of the son of Adam on the Day of Resurrection at his neglect of good deeds in the world: would that I had sent ahead, for this life of mine after which there is no death, what would save me from Allah's anger. Mujahid, in at-Tabari, glosses my life in a single word: the Hereafter. Qatadah says that there is the long life.",
            "bn": "পরের আয়াতে এই মনে পড়া মুখের ভাষা পায়: ইয়াকূলু ইয়া লাইতানী কাদ্দামতু লিহায়াতী, সে বলবে, হায়, আমার জীবনের জন্য যদি কিছু আগে পাঠাতাম! তাবারী একে পড়েন কিয়ামতের দিন আদম সন্তানের হাহাকার হিসেবে। দুনিয়ায় নেক আমলে সে অবহেলা করেছিল। এখন বলছে, আমার এই জীবনের জন্য, যার পরে আর মৃত্যু নেই, এমন কিছু যদি আগে পাঠাতাম, যা আমাকে আল্লাহর গজব থেকে বাঁচাত! তাবারীর বর্ণনায় মুজাহিদ আমার জীবন কথাটির ব্যাখ্যা দেন এক শব্দে: আখিরাত। কাতাদা বলেন, আসল দীর্ঘ জীবন তো সেখানেই।"
          },
          {
            "en": "Al-Qurtubi offers other readings of the small word li. One takes it as in: in my life. Another keeps it as for: for a life with no death in it. A third notes that the life of the people of the Fire is no pleasant life at all, so the wish means: would that I had sent ahead good for my rescue from the Fire. As-Sa'di draws a lesson from the verse: the life worth striving for, in its root and its completion, is the life in the abode of permanence.",
            "bn": "লি, ছোট্ট এই অব্যয়টির আরও কয়েকটি পাঠ দেন কুরতুবী। এক মতে এর অর্থ মধ্যে: আমার জীবনের মধ্যে। আরেক মতে এর অর্থ জন্য: এমন জীবনের জন্য, যাতে মৃত্যু নেই। তৃতীয় মতটি বলে, জাহান্নামিদের জীবন আসলে কোনো সুখের জীবনই নয়। তাই আফসোসের অর্থ দাঁড়ায়: জাহান্নাম থেকে বাঁচার জন্য যদি কিছু ভালো কাজ আগে পাঠাতাম! সা'দী আয়াত থেকে একটি শিক্ষা বের করেন। যে জীবনের জন্য চেষ্টা করা উচিত, তার মূলে এবং তার পূর্ণতায়, তা হলো চিরস্থায়ী আবাসের জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "Active or Passive at 89:25",
          "bn": "৮৯:২৫-এ দুই কিরাআত"
        },
        "p": [
          {
            "en": "Then 89:25 and 89:26: fa-yawma'idhin la yu'adhdhibu 'adhabahu ahad, wa la yuthiqu wathaqahu ahad. Here the readings differ, and the meaning moves with them. At-Tabari reports that the readers of the cities read both verbs with a kasrah, yu'adhdhibu and yuthiqu, in the active voice, while al-Kisa'i read them with a fathah, yu'adhdhabu and yuthaqu, in the passive. Al-Baghawi names al-Kisa'i and Ya'qub for the fathah. Both are canonical readings of the Qur'an, and each yields its own sense.",
            "bn": "এরপর ৮৯:২৫ ও ৮৯:২৬: ফাইয়াওমাইযিল লা ইউআযযিবু আযাবাহু আহাদ, ওয়া লা ইউসিকু ওয়াসাকাহু আহাদ। এখানে কিরাআত ভিন্ন, আর কিরাআতের সঙ্গে অর্থও বদলায়। তাবারী জানান, বিভিন্ন শহরের কারীরা দুটি ক্রিয়াই পড়েছেন যের দিয়ে, ইউআযযিবু আর ইউসিকু, কর্তৃবাচ্যে। আর কিসাঈ পড়েছেন যবর দিয়ে, ইউআযযাবু আর ইউসাকু, কর্মবাচ্যে। বাগাভী যবরের পাঠে কিসাঈর সঙ্গে ইয়াকুবের নামও বলেন। দুটিই কুরআনের স্বীকৃত কিরাআত, আর প্রতিটি থেকে আসে নিজস্ব অর্থ।"
          },
          {
            "en": "On the active reading, the pronoun in his punishment returns to Allah. Al-Qurtubi gives this as the view of Ibn 'Abbas and al-Hasan: none punishes as Allah punishes, and none binds as He binds. Al-Hasan, in at-Tabari, says why the comparison is made: Allah knew there is punishment and binding in this world, so He said that no one in the world punishes as He will punish. Ibn Kathir's Arabic: none is more severe in punishing than Allah in punishing whoever disobeyed Him. As-Sa'di adds that they are yoked together in chains of fire.",
            "bn": "কর্তৃবাচ্যের পাঠে আযাবাহু, তাঁর শাস্তি, এই সর্বনাম ফেরে আল্লাহর দিকে। কুরতুবী একে ইবন আব্বাস (রাঃ) ও হাসানের মত বলে উল্লেখ করেন: আল্লাহ যেমন শাস্তি দেন, তেমন শাস্তি কেউ দিতে পারে না। তিনি যেমন বাঁধেন, তেমন বাঁধতেও কেউ পারে না। তুলনাটা কেন, তাবারীর বর্ণনায় হাসান তা বলেন। আল্লাহ জানতেন, দুনিয়াতেও শাস্তি আছে, বাঁধন আছে। তাই তিনি বললেন, দুনিয়ার কেউ তাঁর মতো শাস্তি দিতে পারে না। ইবন কাসীরের আরবি তাফসীরে আছে, যে আল্লাহর নাফরমানি করেছে, তাকে আল্লাহ যে শাস্তি দেবেন, তার চেয়ে কঠিন শাস্তি কারও নেই। সা'দী যোগ করেন, তাদের আগুনের শিকলে একসঙ্গে বেঁধে রাখা হবে।"
          },
          {
            "en": "On the passive reading the sense turns to the one punished: no one is punished as he is punished that Day, no one bound as he is bound. Al-Qurtubi notes that Abu 'Ubayd and Abu Hatim chose this reading, the pronoun then referring to the disbeliever. At-Tabari, for his part, preferred the reading of the city readers. Al-Qurtubi also relays Abu 'Ali's remark that even on the majority reading the pronoun may be the disbeliever's, with ahad meaning the angels who carry out the punishment. Read either way, the two verses say this punishment has no equal.",
            "bn": "কর্মবাচ্যের পাঠে অর্থ ঘুরে যায় শাস্তিপ্রাপ্ত লোকটির দিকে: সেদিন তাকে যেমন শাস্তি দেওয়া হবে, তেমন শাস্তি আর কাউকে দেওয়া হবে না। তাকে যেমন বাঁধা হবে, তেমন বাঁধা হবে না আর কাউকে। কুরতুবী জানান, আবু উবাইদ ও আবু হাতিম এই পাঠটি বেছে নিয়েছিলেন। তখন সর্বনামটি ফেরে কাফিরের দিকে। তাবারী অবশ্য শহরের কারীদের পাঠটিকেই অগ্রাধিকার দিয়েছেন। কুরতুবী আবু আলীর একটি মন্তব্যও আনেন। তাঁর মতে অধিকাংশের পাঠেও সর্বনামটি কাফিরের দিকে ফিরতে পারে, তখন আহাদ মানে শাস্তি দেওয়ার দায়িত্বে থাকা ফেরেশতারা। যেভাবেই পড়া হোক, আয়াত দুটি বলে, এই শাস্তির কোনো তুলনা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering While It Still Counts",
          "bn": "যখন মনে পড়ার দাম আছে"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this page gives an established occasion of revelation for these verses, so they are read in their place: the close of a warning that began with the man who took wealth for honour and want for disgrace. Muslim's report of the seventy thousand bridles is the one sound narration the tafsirs attach here, and it describes Hell's arrival, not the remembering. Everything else about the remembering comes from the verse itself and from the commentators named above.",
            "bn": "এ পাতার জন্য আনা তাফসীরগুলোর কোনোটিই এই আয়াতগুলোর প্রতিষ্ঠিত কোনো শানে নুযূল দেয় না। তাই আয়াতগুলো পড়তে হয় তাদের নিজের জায়গায় রেখে। এগুলো এক সতর্কবাণীর সমাপ্তি, যার শুরু সেই মানুষটিকে দিয়ে, যে সম্পদকে সম্মান আর অভাবকে অপমান ভেবেছিল। সত্তর হাজার লাগামের বর্ণনাটি, যা মুসলিম এনেছেন, এখানে তাফসীরগুলোর আনা একমাত্র সহীহ বর্ণনা। আর সেটি জাহান্নামের আগমনের কথা বলে, মনে পড়ার কথা নয়। মনে পড়া নিয়ে বাকি সব কথা এসেছে আয়াত থেকে, আর উপরে যাঁদের নাম এসেছে সেই তাফসীরকারদের কাছ থেকে।"
          },
          {
            "en": "The verses describe what the text describes. Some commentators name the disbeliever, or a person whose concern was this world; that reading licenses nothing against any living person or community, and places no reader in the Fire. Its pressure points inward. The man of 89:23 remembers everything at the moment remembering can do nothing. The reader of 89:23 still stands where remembering can become repentance, a good deed sent ahead, a wrong put right. That is the whole distance between him and us, and it is measured in time.",
            "bn": "আয়াতগুলো যা বলে, শুধু তা-ই বলে। কোনো কোনো তাফসীরকার এখানে কাফিরের কথা বলেন, অথবা দুনিয়াই ছিল যার প্রধান চিন্তা তার কথা। এই পাঠ আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না, আর কোনো পাঠককে জাহান্নামে বসিয়েও দেয় না। এর চাপ ভেতরের দিকে। ৮৯:২৩ আয়াতের মানুষটির সব কিছু মনে পড়ে ঠিক তখন, যখন মনে পড়ায় আর কিছু হয় না। আর যে আজ আয়াতটি পড়ছে, সে এখনো এমন জায়গায় দাঁড়িয়ে, যেখানে মনে পড়া হয়ে উঠতে পারে তওবা, আগে পাঠানো কোনো নেক আমল, শুধরে নেওয়া কোনো অন্যায়। তার আর আমাদের মাঝে পুরো দূরত্ব এটুকুই, আর তা মাপা হয় সময়ে।"
          }
        ]
      }
    ]
  },
  "89:27-30": {
    "sections": [
      {
        "h": {
          "en": "After the Man Who Wished",
          "bn": "আফসোসকারীর পরেই এই ডাক"
        },
        "p": [
          {
            "en": "Ya ayyatuha an-nafsu al-mutma'innah, irji'i ila rabbiki radiyatan mardiyyah, fa-dkhuli fi 'ibadi, wa-dkhuli jannati: O soul at rest, return to your Lord, well-pleased and well-pleasing; enter among My servants, and enter My Garden. The four verses close al-Fajr straight after 89:23 to 89:26, where Hell is brought near, man remembers too late and wishes he had sent ahead for his life, and none punishes or binds as Allah does. Ibn Kathir's English abridgement says that part concerns the criminals and wrongdoers.",
            "bn": "ইয়া আইয়্যাতুহান নাফসুল মুতমাইন্নাহ, ইরজিঈ ইলা রাব্বিকি রাদিয়াতাম মারদিয়্যাহ, ফাদখুলী ফী ইবাদী, ওয়াদখুলী জান্নাতী: হে প্রশান্ত আত্মা, তোমার রবের দিকে ফিরে এসো সন্তুষ্ট হয়ে, সন্তোষভাজন হয়ে; আমার বান্দাদের মধ্যে শামিল হও, আর আমার জান্নাতে প্রবেশ করো। চারটি আয়াতে সূরা ফজর শেষ হয়। ঠিক আগে ৮৯:২৩ থেকে ৮৯:২৬ আয়াতের দৃশ্য: জাহান্নামকে কাছে আনা হয়েছে, মানুষ বড় দেরিতে উপলব্ধি করছে, আফসোস করছে, হায়, নিজের জীবনের জন্য যদি কিছু আগে পাঠাতাম! আর সেদিন আল্লাহর মতো শাস্তি কেউ দেবে না, তাঁর মতো বাঁধবেও না। ইবন কাসীরের ইংরেজি সংক্ষেপ বলে, এ অংশ অপরাধী ও জালিমদের নিয়ে।"
          },
          {
            "en": "Al-Qurtubi names the turn: having described the one whose concern was this world, who suspected Allah both in enriching him and in making him poor, the surah now describes the one whose soul rests in Allah, submits to His command and relies on Him. As-Sa'di frames it alike. Verses 89:23 to 89:26 describe what the text describes and license nothing against any living person or community. The surah's lines on 'Ad (89:6 and 89:7), on urging the poor's feeding (89:18) and on loving wealth (89:20) have pages of their own.",
            "bn": "মোড়টা কুরতুবী চিনিয়ে দেন। দুনিয়াই যার একমাত্র চিন্তা, যে আল্লাহ সচ্ছলতা দিলেও তাঁকে সন্দেহ করে, অভাব দিলেও, তার কথা বলার পর সূরা এবার বলছে সেই মানুষের কথা, যার মন আল্লাহতে স্থির হয়েছে, যে তাঁর হুকুম মেনে নিয়েছে, তাঁর উপর ভরসা রেখেছে। সা'দীও কথাটা এভাবেই সাজান। ৮৯:২৩ থেকে ৮৯:২৬ আয়াত কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াতগুলো দেয় না। আদ জাতি (৮৯:৬ ও ৮৯:৭), গরিবকে খাওয়াতে উৎসাহ দেওয়া (৮৯:১৮) আর সম্পদের প্রতি ভালোবাসা (৮৯:২০) নিয়ে এ সূরার আয়াতগুলোর আলাদা পাতা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled on a Promise",
          "bn": "প্রতিশ্রুতিতে স্থির মন"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the verse reports what the angels say to Allah's friends on the Day of Resurrection. He defines al-mutma'innah as the soul that came to rest in Allah's promise of honour in the Hereafter, given to the people of faith in this world, and so believed it. Those he lists near that reading: Ibn 'Abbas, the believing soul; Qatadah, the believer whose soul rested in what Allah promised; Qatadah with al-Hasan, at rest in what Allah said and believing it.",
            "bn": "তাবারী শুরুতেই বলেন, আয়াতটি কিয়ামতের দিন আল্লাহর বন্ধুদের প্রতি ফেরেশতাদের কথার খবর দিচ্ছে। তাঁর ব্যাখ্যায় মুতমাইন্নাহ সেই আত্মা, যে আল্লাহর প্রতিশ্রুতিতে নিশ্চিন্ত হয়েছে। দুনিয়াতেই আল্লাহ ঈমানদারদের কথা দিয়েছিলেন আখিরাতে সম্মানের, আর এই আত্মা সে কথা সত্য বলে মেনেছে। এর কাছাকাছি যাঁরা বলেছেন, তাবারী তাঁদের নাম দেন। ইবন আব্বাস (রাঃ): বিশ্বাসী আত্মা। কাতাদা: সেই মুমিন, আল্লাহর ওয়াদায় যার মন স্থির হয়েছে। কাতাদা ও হাসান একসঙ্গে: আল্লাহ যা বলেছেন তাতে নিশ্চিন্ত, আর তা সত্য বলে মেনে নেওয়া আত্মা।"
          },
          {
            "en": "Others, at-Tabari says, took it as the soul certain that Allah is its Lord and yielding to whatever He does with it. Mujahid, through a string of chains, says it became certain that Allah is its Lord and steadied its heart for His command and obedience; one chain adds the turning, humbled soul. Ibn Kathir's Arabic gives three words: still, firm, and turning along with the truth. As-Sa'di: at rest in the remembrance of Allah, settled in His love, its eye cooled by Allah.",
            "bn": "তাবারী জানান, অন্যরা বুঝেছেন অন্যভাবে: যে আত্মা নিশ্চিত জানে আল্লাহই তার রব, আর তিনি তার সঙ্গে যা-ই করুন, মেনে নেয়। একাধিক সূত্রে মুজাহিদের কথা আসে: সে নিশ্চিত হয়েছে যে আল্লাহই তার রব, আর তাঁর হুকুম ও আনুগত্যের জন্য নিজের মনকে শক্ত করে বেঁধেছে। একটি সূত্রে যোগ হয়েছে: আল্লাহমুখী, বিনয়ে নত আত্মা। ইবন কাসীর আরবিতে তিনটি শব্দে বলেন: শান্ত, অটল, আর হকের সঙ্গে সঙ্গে ঘোরে এমন। সা'দীর কথায়: আল্লাহর জিকিরে নিশ্চিন্ত, তাঁর ভালোবাসায় থিতু, আল্লাহকে পেয়ে যার চোখ জুড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Secure, Content, Sincere",
          "bn": "নিরাপদ, রাজি, একনিষ্ঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi widen the list. Al-Qurtubi gives Ibn 'Abbas twice, at rest in Allah's reward and the believing soul; both give al-Hasan, believing and certain. Pleased with Allah's decree is Mujahid's in al-Qurtubi, who adds that it knew what missed it would never have struck it, and 'Atiyyah's in al-Baghawi. Secure from Allah's punishment is Muqatil's in al-Qurtubi and al-Kalbi's in al-Baghawi; at-Tabari and al-Qurtubi report Ubayy ibn Ka'b's reading, the secure, settled soul.",
            "bn": "কুরতুবী ও বাগাভী তালিকাটা আরও বড় করেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে দুটি কথা আনেন: আল্লাহর প্রতিদানে নিশ্চিন্ত আত্মা, আর মুমিন আত্মা। হাসানের কথা দুজনেই দেন: ঈমানদার, দৃঢ় বিশ্বাসী। আল্লাহর ফয়সালায় রাজি আত্মা, এ ব্যাখ্যা কুরতুবীতে মুজাহিদের, বাগাভীতে আতিয়্যার। কুরতুবীর মুজাহিদ আরও বলেন, সে জানত যা তাকে এড়িয়ে গেছে তা তাকে পাওয়ার ছিল না। আল্লাহর আজাব থেকে নিরাপদ আত্মা, এ কথা কুরতুবীতে মুকাতিলের, বাগাভীতে কালবীর। তাবারী ও কুরতুবী দুজনেই উবাই ইবন কা'ব (রাঃ)-এর কিরাআত উল্লেখ করেন: নিরাপদ, প্রশান্ত আত্মা।"
          },
          {
            "en": "Some, in both al-Qurtubi and al-Baghawi, read it as at rest in the remembrance of Allah and cite 13:28, which has its own deep page. Al-Muyassar joins remembrance and faith; Ma'arif al-Qur'an speaks of a soul made calm by remembrance and obedience, restless when it leaves them. Al-Qurtubi adds Ibn Kaysan: the sincere soul. He then reports from Buraydah that Hamzah's soul is meant, and answers that the sound view is that the verse is general, for every sincere, obedient believer.",
            "bn": "কুরতুবী ও বাগাভী দুজনের কাছেই আরেকটি মত আছে: আল্লাহর জিকিরে নিশ্চিন্ত আত্মা। প্রমাণ হিসেবে তাঁরা ১৩:২৮ আয়াত আনেন, যার আলাদা বিস্তারিত পাতা আছে। মুয়াসসার জিকির আর ঈমানকে একসঙ্গে ধরে। মাআরিফুল কুরআনের ভাষায়, জিকির ও আনুগত্যে এ আত্মা শান্ত হয়, আর তা ছেড়ে দিলে অস্থির হয়ে পড়ে। কুরতুবী ইবন কাইসানের মতও আনেন: একনিষ্ঠ আত্মা। এরপর তিনি বুরাইদা (রাঃ) থেকে বর্ণনা দেন যে এখানে হামজা (রাঃ)-এর আত্মার কথা বলা হয়েছে। জবাবে নিজেই বলেন, সঠিক কথা হলো আয়াতটি সাধারণ, প্রত্যেক একনিষ্ঠ, অনুগত মুমিনের আত্মার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Moments for One Address",
          "bn": "এক ডাক, তিন মুহূর্ত"
        },
        "p": [
          {
            "en": "When is this said? The commentators genuinely differ, and the sources keep the difference. One view puts it at death. At-Tabari reports, as something said, that these are the angel's words to the servant as his soul leaves, bringing news of his Lord's pleasure. Abu Salih divides the verses: return to your Lord is at death, enter among My servants is on the Day of Resurrection. At-Tabari and al-Baghawi carry both halves of his words; al-Qurtubi carries the first.",
            "bn": "কথাগুলো বলা হবে কখন? এ নিয়ে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে, আর সূত্রগুলো সেই মতভেদ ধরে রেখেছে। একটি মতে, মৃত্যুর সময়। তাবারী 'বলা হয়েছে' বলে উল্লেখ করেন যে এগুলো ফেরেশতার কথা, বান্দার প্রাণ বের হওয়ার মুহূর্তে, রবের সন্তুষ্টির সুসংবাদ দিয়ে। আবু সালিহ আয়াতগুলো ভাগ করে দেন। 'তোমার রবের দিকে ফিরে এসো' মৃত্যুর সময়, আর 'আমার বান্দাদের মধ্যে শামিল হও' কিয়ামতের দিন। তাবারী ও বাগাভী তাঁর কথার দুই অংশই আনেন, কুরতুবী আনেন প্রথম অংশ।"
          },
          {
            "en": "A second view puts it at the Resurrection, when souls are returned to bodies. At-Tabari gives it from Ibn 'Abbas, ad-Dahhak and 'Ikrimah, and judges it the sounder of the two views because of the words that follow, enter among My servants and enter My Garden. A Kufan grammarian he cites places it when the believers receive their records in their right hands. Ma'arif al-Qur'an reports some who place it after the reckoning is over, arguing from the context.",
            "bn": "দ্বিতীয় মতে, পুনরুত্থানের দিন, যখন রুহগুলো দেহে ফিরিয়ে দেওয়া হবে। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ), দাহহাক ও ইকরিমা থেকে। দুই মতের মধ্যে তিনি এটিকেই বেশি সঠিক বলেন, কারণ পরের কথাগুলো: আমার বান্দাদের মধ্যে শামিল হও, আমার জান্নাতে প্রবেশ করো। তিনি কুফার এক ব্যাকরণবিদের কথাও আনেন, যাঁর মতে মুমিনদের আমলনামা ডান হাতে দেওয়ার সময় এ কথা বলা হবে। মাআরিফুল কুরআন জানায়, কেউ কেউ বলেন হিসাব শেষ হওয়ার পর, আর তাঁরা যুক্তি দেন আয়াতের প্রসঙ্গ থেকে।"
          },
          {
            "en": "A third view keeps more than one moment. At-Tabari reports Usamah ibn Zayd from his father that the soul is given the good news of Paradise at death, on the Day of Gathering and at the raising; al-Qurtubi gives the same three from Ibn Zayd. Ibn Kathir says it is said at death and on the Day of Resurrection, as angels bring the believer good news at both; as-Sa'di agrees. Ma'arif calls the time unclear. This article picks none of these views.",
            "bn": "তৃতীয় মত একাধিক মুহূর্তকে একসঙ্গে রাখে। তাবারী উসামা ইবন যায়দ থেকে তাঁর বাবার কথা আনেন: এ আত্মাকে জান্নাতের সুসংবাদ দেওয়া হয় মৃত্যুর সময়, সমবেত হওয়ার দিনে, আর পুনরুত্থানের সময়। কুরতুবী একই তিনটি মুহূর্তের কথা আনেন ইবন যায়দ থেকে। ইবন কাসীর বলেন, কথাটা বলা হয় মৃত্যুর সময়, আবার কিয়ামতের দিনেও, যেমন দুই সময়েই ফেরেশতারা মুমিনকে সুসংবাদ দেন। সা'দীও একই কথা বলেন। মাআরিফুল কুরআন বলে, সময়টা স্পষ্ট নয়। এ লেখা এর কোনো মতকেই বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "To the Lord, or the Body",
          "bn": "রবের কাছে, না দেহে"
        },
        "p": [
          {
            "en": "The dispute shapes irji'i ila rabbiki too. Those who place the address at the raising read rabbiki as your companion, the body: al-Qurtubi gives it from Ibn 'Abbas, 'Ikrimah and 'Ata' and says at-Tabari chose it; al-Baghawi adds ad-Dahhak. Allah then commands the spirits back into the bodies. Ibn Kathir calls this strange and prefers the apparent sense, back to Allah's judgement and standing before Him, citing 6:62, they are returned to Allah, their true Master, and 40:43, our return is to Allah.",
            "bn": "ইরজিঈ ইলা রাব্বিকি, এ কথার অর্থও সেই মতভেদে বাঁধা। যাঁরা ডাকটাকে পুনরুত্থানের সময় ধরেন, তাঁরা রাব্বিকি পড়েন 'তোমার সঙ্গী', অর্থাৎ দেহ। কুরতুবী এ ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ), ইকরিমা ও আতা থেকে, আর বলেন তাবারী এটিই গ্রহণ করেছেন। বাগাভী দাহহাকের নামও যোগ করেন। এ ব্যাখ্যায় আল্লাহ রুহগুলোকে দেহে ফিরে যেতে হুকুম দেন। ইবন কাসীর একে অপরিচিত মত বলেন। তাঁর মতে বাহ্যিক অর্থই ঠিক: আল্লাহর ফয়সালা আর তাঁর সামনে দাঁড়ানোর দিকে ফেরা। দলিল হিসেবে আনেন ৬:৬২, তারপর তাদের ফিরিয়ে দেওয়া হয় আল্লাহর কাছে, তাদের প্রকৃত মালিকের কাছে; আর ৪০:৪৩, আমাদের ফেরা আল্লাহরই কাছে।"
          },
          {
            "en": "Abu Salih, in al-Qurtubi: return to Allah, and this is at death. Al-Hasan, in al-Qurtubi and al-Baghawi: return to your Lord's reward and honour. Ibn Kathir's Arabic: to His nearness, His reward and what He prepared for His servants in His Garden. As-Sa'di dwells on the word Lord, the One who raised you with His blessing until you became one of His friends. Ma'arif al-Qur'an reads return as showing that the soul's first place was with its Lord, in 'Illiyyin.",
            "bn": "কুরতুবীতে আবু সালিহের কথা: আল্লাহর দিকে ফিরে এসো, আর এটা মৃত্যুর সময়। কুরতুবী ও বাগাভীতে হাসানের কথা: তোমার রবের প্রতিদান ও সম্মানের দিকে ফিরে এসো। ইবন কাসীর আরবিতে বলেন: তাঁর সান্নিধ্যে, তাঁর প্রতিদানের দিকে, আর জান্নাতে বান্দাদের জন্য তিনি যা প্রস্তুত রেখেছেন তার দিকে। সা'দী থামেন 'রব' শব্দে। তিনি সেই রব, যিনি নিজের নিয়ামত দিয়ে তোমাকে লালন করেছেন, এত অনুগ্রহ করেছেন যে তুমি তাঁর বন্ধুদের একজন হয়ে গেছ। মাআরিফুল কুরআন 'ফিরে এসো' কথাটি থেকে বোঝে, আত্মার প্রথম ঠিকানা ছিল তার রবের কাছে, ইল্লিয়্যীনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleased, and Pleasing to Him",
          "bn": "রাজি, আর তাঁরও প্রিয়"
        },
        "p": [
          {
            "en": "Radiyatan mardiyyah sets two forms of one root side by side. Ibn Kathir: pleased within itself, and pleasing, meaning it is pleased with Allah, He is pleased with it, and He has made it content. As-Sa'di: pleased with Allah and with the reward He honoured it with, while Allah is pleased with it. Al-Baghawi: pleased with the reward, and approved. Al-Muyassar says much the same. Ma'arif al-Qur'an moves it into this life: pleasure with Allah's decrees and commands is a sign that He is pleased.",
            "bn": "রাদিয়াতাম মারদিয়্যাহ: একই ধাতুর দুটি রূপ পাশাপাশি। ইবন কাসীর বলেন, রাদিয়াহ মানে নিজের ভেতরে সন্তুষ্ট, আর মারদিয়্যাহ মানে সে আল্লাহর উপর রাজি, আল্লাহ তার উপর রাজি, আর তিনি তাকে খুশি করে দিয়েছেন। সা'দীর কথায়, সে আল্লাহর উপর রাজি, তিনি যে প্রতিদান দিয়ে তাকে সম্মানিত করেছেন তাতেও রাজি, আর আল্লাহও তার উপর রাজি। বাগাভী বলেন, প্রতিদানে খুশি, আর তাঁর কাছে পছন্দনীয়। মুয়াসসারও প্রায় একই কথা বলে। মাআরিফুল কুরআন কথাটাকে এই জীবনে টেনে আনে: আল্লাহর ফয়সালা ও বিধানে বান্দার রাজি থাকা এই নিদর্শন যে আল্লাহ তার উপর রাজি।"
          },
          {
            "en": "Al-Baghawi reports al-Hasan: when Allah wills to take the soul, it rests in Allah, pleased with Him, and He with it. He then reports from 'Abd Allah ibn 'Amr, where al-Qurtubi names 'Amr ibn al-'As, that two angels come to the dying believer with a gift from Paradise and say: come out, O soul at rest, to rest and fragrance, and your Lord is pleased with you. Both give it as a Companion's words, not the Prophet's ﷺ. Al-Qurtubi's wording puts the verse's two adjectives into the angels' mouths.",
            "bn": "বাগাভী হাসানের কথা আনেন: আল্লাহ যখন এ আত্মাকে তুলে নিতে চান, সে আল্লাহতে নিশ্চিন্ত হয়, তাঁর উপর রাজি হয়, আর তিনিও তার উপর রাজি। এরপর তিনি আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা দেন, যেখানে কুরতুবী নাম বলেন আমর ইবনুল আস (রাঃ)। মুমিনের মৃত্যুর সময় দুজন ফেরেশতা জান্নাতের এক উপহার নিয়ে আসেন আর বলেন: হে প্রশান্ত আত্মা, বেরিয়ে এসো আরাম আর সুগন্ধির দিকে, তোমার রব তোমার উপর রাজি। দুই কিতাবেই এটি একজন সাহাবির কথা, নবী ﷺ-এর নয়। কুরতুবীর বর্ণনায় আয়াতের ওই দুটি বিশেষণই ফেরেশতাদের মুখে উঠে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Among Many, or Into One",
          "bn": "বহুজনের দলে, না এক দেহে"
        },
        "p": [
          {
            "en": "Fa-dkhuli fi 'ibadi. Qatadah, in at-Tabari, says among My righteous servants, and at-Tabari adopts that. Ibn Kathir: into their ranks. Al-Muyassar: into the number of Allah's righteous servants, and with them into My Garden. Al-Qurtubi cites 29:9, We will surely admit them among the righteous; al-Baghawi cites Sulayman's (AS) prayer in 27:19, admit me by Your mercy among Your righteous servants. Lighter glosses: into My obedience (Muhammad ibn Muzahim, in at-Tabari), and into My party (al-Akhfash, in al-Qurtubi).",
            "bn": "ফাদখুলী ফী ইবাদী। তাবারীতে কাতাদা বলেন: আমার নেক বান্দাদের মধ্যে। তাবারী নিজেও এ অর্থ নেন। ইবন কাসীর বলেন: তাদের দলভুক্ত হয়ে। মুয়াসসারের কথায়: আল্লাহর নেক বান্দাদের সারিতে, আর তাদের সঙ্গে আমার জান্নাতে। কুরতুবী আনেন ২৯:৯, আমি অবশ্যই তাদের নেককারদের মধ্যে দাখিল করব। বাগাভী আনেন ২৭:১৯ আয়াতে সুলাইমান (আঃ)-এর দোয়া: তোমার রহমতে আমাকে তোমার নেক বান্দাদের মধ্যে দাখিল করো। হালকা আরও দুটি ব্যাখ্যা আছে। তাবারীতে মুহাম্মাদ ইবন মুযাহিম বলেন, আমার আনুগত্যে। কুরতুবীতে আখফাশ বলেন, আমার দলে।"
          },
          {
            "en": "There is a genuine difference of reading. At-Tabari reports that some early readers had fi 'abdi, singular, into My servant: Ibn 'Abbas, and a report through Abu ash-Shaykh al-Huna'i. Al-Kalbi takes it as the spirit returning into the body. Al-Qurtubi adds that Ibn Mas'ud read fi jasadi 'abdi, into My servant's body, and glosses the verse as into the bodies of My servants. At-Tabari rules that the right reading is fi 'ibadi, because the authoritative reciters agree on it. This article adds no ruling of its own.",
            "bn": "এখানে কিরাআতের সত্যিকারের একটি পার্থক্য আছে। তাবারী জানান, পূর্বসূরিদের কেউ কেউ পড়তেন ফী আবদী, একবচনে, অর্থাৎ আমার বান্দার মধ্যে। এ পাঠ এসেছে ইবন আব্বাস (রাঃ) থেকে, আর আবুশ শাইখ আল-হুনাঈর সূত্রে এক বর্ণনায়। কালবী এর অর্থ নেন: রুহ দেহে ফিরে যাচ্ছে। কুরতুবী যোগ করেন, ইবন মাসউদ (রাঃ) পড়তেন ফী জাসাদি আবদী, আমার বান্দার দেহে। সে ভিত্তিতে কুরতুবী আয়াতের ব্যাখ্যা দেন: আমার বান্দাদের দেহে। তাবারীর রায়, সঠিক কিরাআত ফী ইবাদী, কারণ প্রামাণ্য কারীগণ এতে একমত। এ লেখা নিজের কোনো রায় যোগ করছে না।"
          },
          {
            "en": "Wa-dkhuli jannati: and enter My Garden. Al-Qurtubi adds one word, with them; Muhammad ibn Muzahim glosses it as My mercy. Ma'arif al-Qur'an dwells on the possessive: Allah calls the Garden His own, a great honour, marking it as the place of His pleasure and not of comfort alone. Ma'arif reads the order as company before place, the fold of the righteous and then the Garden with them, and cites Yusuf's (AS) prayer in 12:101, join me to the righteous.",
            "bn": "ওয়াদখুলী জান্নাতী: আর আমার জান্নাতে প্রবেশ করো। কুরতুবী শুধু একটি শব্দ যোগ করেন: তাদের সঙ্গে। মুহাম্মাদ ইবন মুযাহিম এর ব্যাখ্যা দেন: আমার রহমতে। মাআরিফুল কুরআন থামে 'আমার' শব্দটিতে। আল্লাহ জান্নাতকে নিজের বলে উল্লেখ করেছেন, এ এক বিরাট সম্মান। এতে বোঝা যায়, জান্নাত শুধু চিরস্থায়ী আরামের জায়গা নয়, আল্লাহর সন্তুষ্টির জায়গা। মাআরিফ হুকুম দুটির ক্রম থেকে বোঝে, আগে সঙ্গ, পরে ঠিকানা: আগে নেককারদের দলে, তারপর তাদের সঙ্গে জান্নাতে। সঙ্গে আনে ১২:১০১ আয়াতে ইউসুফ (আঃ)-এর দোয়া: আমাকে নেককারদের সঙ্গে মিলিয়ে দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "White Silk at the Deathbed",
          "bn": "মৃত্যুশয্যায় সাদা রেশম"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, for the view that the address comes at death, points to a long narration of Abu Hurairah in Ahmad's Musnad, an-Nasa'i and Ibn Majah. An-Nasa'i's wording, number 1833 in his Sunan, reads in the published English: \"When the believer is dying, the angels of mercy come to him with white silk and [say]: 'Come out content and with the pleasure of Allah upon you to the mercy of Allah, fragrance and a Lord Who is not angry'; So it comes out like the best fragrance of musk.",
            "bn": "মৃত্যুর সময় এ ডাক আসে, এ মতের পক্ষে মাআরিফুল কুরআন আবু হুরায়রা (রাঃ)-এর একটি দীর্ঘ বর্ণনার কথা বলে, যা আছে আহমাদের মুসনাদ, নাসাঈ ও ইবন মাজাহয়। নাসাঈর সুনানে ১৮৩৩ নম্বরে এর ভাষা এই: \"মুমিনের মৃত্যু ঘনিয়ে এলে রহমতের ফেরেশতারা সাদা রেশমি কাপড় নিয়ে তার কাছে আসে আর বলে: 'বেরিয়ে এসো, সন্তুষ্ট হয়ে, তোমার উপর সন্তুষ্টি নিয়ে, আল্লাহর রহমত আর সুগন্ধির দিকে, এমন রবের দিকে যিনি রাগান্বিত নন।' তখন সে বেরিয়ে আসে মিশকের সবচেয়ে উৎকৃষ্ট সুগন্ধির মতো।"
          },
          {
            "en": "They pass him from one to another until they bring him to the gate of heaven, where they say: 'How good is this fragrance that has come to you from the Earth!' Then the souls of the believers come to him and they rejoice more over him than any one of you rejoices when his absent loved one comes to him. They ask him: 'What happened to so-and-so, what happened to so-and-so?' They say: 'Let him be, for he was in the hardship of the world.' When he says, 'Did he not come here?' They say: 'He was taken to the pit (of Hell).'",
            "bn": "ফেরেশতারা একে অন্যের হাতে তাকে তুলে দেয়, শেষে আসমানের দরজায় নিয়ে আসে। সেখানে বলা হয়: 'জমিন থেকে তোমাদের কাছে আসা এ সুগন্ধ কত মনোরম!' তারপর তাকে মুমিনদের রুহগুলোর কাছে আনা হয়। তোমাদের কোনো একজন দূরে থাকা প্রিয়জন ফিরে এলে যতটা খুশি হয়, তারা তাকে পেয়ে তার চেয়েও বেশি খুশি হয়। তারা জানতে চায়: 'অমুকের কী হলো? অমুকের কী হলো?' অন্যরা বলে: 'ওকে একটু থাকতে দাও, সে দুনিয়ার দুঃখের মধ্যে ছিল।' সে যখন বলে, 'সে কি তোমাদের কাছে আসেনি?' তারা বলে: 'তাকে নিয়ে যাওয়া হয়েছে তার ঠিকানা হাবিয়ায় (জাহান্নামে)।'"
          },
          {
            "en": "[And when the disbeliever is dying, the angels of punishment come to him with sackcloth and say:] 'Come out discontent, subject of Divine wrath, to the punishment of Allah, the Mighty and Sublime'; So it comes out like the foulest stench of a corpse. They bring him to the gates of the Earth, where they say: 'How foul is this stench!' Then they bring him to the souls of the disbelievers.\" The bracketed clause is in the Arabic but missing from the published English. An-Nasa'i records it with no grading of his own. Its Arabic command, ukhruji radiyatan mardiyyan 'anki, echoes 89:28.",
            "bn": "[আর কাফিরের মৃত্যু ঘনিয়ে এলে আজাবের ফেরেশতারা চটের কাপড় নিয়ে তার কাছে আসে আর বলে:] 'বেরিয়ে এসো, অসন্তুষ্ট হয়ে, তোমার উপর অসন্তোষ নিয়ে, মহান পরাক্রমশালী আল্লাহর আজাবের দিকে।' তখন সে বেরিয়ে আসে পচা লাশের সবচেয়ে বিকট দুর্গন্ধের মতো। তারা তাকে জমিনের দরজায় নিয়ে যায়, সেখানে বলা হয়: 'এ দুর্গন্ধ কত বিকট!' শেষে তাকে কাফিরদের রুহগুলোর কাছে নিয়ে যাওয়া হয়।\" বন্ধনীর অংশটি আরবিতে আছে, প্রকাশিত ইংরেজি পাঠে বাদ পড়েছে। নাসাঈ বর্ণনাটির কোনো মান নিজে উল্লেখ করেননি। এর আরবি হুকুম, উখরুজী রাদিয়াতান মারদিয়্যান আনকি, ৮৯:২৮ আয়াতেরই প্রতিধ্বনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Souls, an Open Door",
          "bn": "নাম-জানা আত্মা, খোলা দরজা"
        },
        "p": [
          {
            "en": "The tafsirs also name whom the verses concern, and they disagree. Ibn Kathir gives ad-Dahhak from Ibn 'Abbas: 'Uthman ibn 'Affan, which al-Qurtubi ties to his endowing the well of Rumah; and Buraydah: Hamzah. Al-Qurtubi adds, as something said, Khubayb ibn 'Adi. In Ibn Kathir, Sa'id ibn Jubayr recited the verse before the Prophet ﷺ; Abu Bakr said how fine it is, and was told the angel will say it to him at death. Ibn Kathir calls this mursal hasan; at-Tabari has it too, al-Qurtubi through Sa'id ibn Zayd. This article picks none of these reports.",
            "bn": "আয়াতগুলো কাকে নিয়ে, সে বিষয়ে তাফসীরগুলোতে কয়েকটি নাম আসে, আর সেগুলো এক নয়। ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: উসমান ইবন আফফান (রাঃ)। কুরতুবী একে জুড়ে দেন রুমা কূপ ওয়াকফ করার ঘটনার সঙ্গে। বুরাইদা (রাঃ) থেকে আসে হামজা (রাঃ)-এর নাম। কুরতুবী 'বলা হয়' বলে যোগ করেন খুবাইব ইবন আদী (রাঃ)-কে। ইবন কাসীরে সাঈদ ইবন জুবাইর নবী ﷺ-এর সামনে আয়াতটি পড়েন। আবু বকর (রাঃ) বলেন, কী সুন্দর! তাঁকে বলা হয়, মৃত্যুর সময় ফেরেশতা তোমাকে এ কথা বলবে। ইবন কাসীর একে মুরসাল হাসান বলেন। তাবারীতেও এটি আছে, কুরতুবীতে সাঈদ ইবন যায়দের সূত্রে। এ লেখা এর কোনো বর্ণনাকেই বেছে নিচ্ছে না।"
          },
          {
            "en": "This article's own reading: set beside 89:24, the passage has two voices. One man says, would that I had sent ahead for my life; the other soul is told, return. The glosses gathered here describe that second soul by what it had done in this world: believed the promise, grew certain of its Lord, accepted His decree, kept His remembrance. Whatever the moment of the address, every reading the commentators give has the soul formed before it is called. That much a living reader can work on.",
            "bn": "এবার এ লেখার নিজের পাঠ। ৮৯:২৪ আয়াতের পাশে রাখলে পুরো অংশে দুটি কণ্ঠ শোনা যায়। একজন বলে, হায়, নিজের জীবনের জন্য যদি কিছু আগে পাঠাতাম! আরেক আত্মাকে বলা হয়, ফিরে এসো। এখানে জড়ো করা ব্যাখ্যাগুলো এই দ্বিতীয় আত্মার পরিচয় দেয় দুনিয়ায় সে যা করেছে তা দিয়ে: প্রতিশ্রুতিকে সত্য মেনেছে, রবের ব্যাপারে নিশ্চিত হয়েছে, তাঁর ফয়সালায় রাজি থেকেছে, তাঁর জিকির ধরে রেখেছে। ডাকটা যে মুহূর্তেই আসুক, তাফসীরকারদের প্রতিটি পাঠে আত্মাটি গড়ে ওঠে ডাক আসার আগেই। জীবিত পাঠকের হাতে কাজ করার জিনিস এটুকুই।"
          }
        ]
      }
    ]
  }
});
